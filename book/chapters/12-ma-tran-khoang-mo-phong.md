# Chương 12. Ma trận, khoảng và mô phỏng

Chương này gom ba nhóm bài có chung một tinh thần: **không cần cấu trúc dữ liệu cao siêu, nhưng cần quản lý chỉ số thật cẩn thận**.

- **Ma trận:** xoay, lật, đọc theo đường xoắn ốc. Mấu chốt là tìm công thức biến đổi tọa độ `(i, j)` hoặc tìm biên của vùng đang xử lý.
- **Khoảng (interval):** gộp, chèn, giao các đoạn `[start, end]`. Mấu chốt gần như luôn là **sắp xếp theo điểm đầu**, sau đó một lượt quét là đủ.
- **Mô phỏng:** làm đúng những gì đề mô tả, từng bước một, nhưng tổ chức trạng thái (biên, hướng đi, con trỏ) sao cho ít trường hợp đặc biệt nhất.

## Kiến thức nền

- **Ma trận `m x n`:** ô `(i, j)` là hàng `i`, cột `j`; `matrix[i][j]`. Duyệt theo hàng (row-major) là thứ tự tự nhiên.
- **Biến đổi tọa độ cơ bản trên ma trận vuông `n x n`:**
  - Chuyển vị (lật qua đường chéo chính): `(i, j) → (j, i)`.
  - Lật ngang (đảo mỗi hàng): `(i, j) → (i, n-1-j)`.
  - Lật dọc (đảo thứ tự hàng): `(i, j) → (n-1-i, j)`.
  - Xoay 90° theo chiều kim đồng hồ: `(i, j) → (j, n-1-i)` = chuyển vị rồi lật ngang.
- **Bốn biên co dần:** `top`, `bottom`, `left`, `right` đóng khung phần chưa xử lý; mỗi vòng xử lý viền ngoài rồi co cả bốn biên vào một bước.
- **Khoảng đóng `[a, b]` và `[c, d]` giao nhau** khi và chỉ khi `a ≤ d` và `c ≤ b`. Nếu đã sắp theo điểm đầu (`a ≤ c`), chỉ cần kiểm tra `c ≤ b`.
- **Sắp xếp** tốn O(n log n) và thường là bước đắt nhất của bài khoảng.

## Các mẫu tư duy thường gặp

1. **Phân rã phép biến đổi:** một phép biến đổi khó làm tại chỗ (xoay) có thể viết thành hợp của các phép dễ (chuyển vị + lật), mỗi phép chỉ là hoán đổi từng cặp ô. Ví dụ [48. Rotate Image](#p0048).
2. **Bốn biên co dần:** đọc hoặc ghi ma trận theo vòng xoắn ốc, chú ý vòng cuối chỉ còn một hàng hoặc một cột. Ví dụ [54. Spiral Matrix](#p0054), [59. Spiral Matrix II](#p0059).
3. **Sắp xếp rồi quét:** với tập khoảng lộn xộn, sắp theo điểm đầu để mọi khoảng có thể gộp với khoảng hiện tại đều đứng liền nhau. Ví dụ [56. Merge Intervals](#p0056).
4. **Quét ba pha trên dãy đã sắp:** trước / chồng lấn / sau. Khi dữ liệu đã có thứ tự, đừng sắp lại. Ví dụ [57. Insert Interval](#p0057).
5. **Đánh dấu tại chỗ:** dùng chính ma trận (hàng đầu, cột đầu) làm bộ nhớ phụ. Ví dụ [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073) ở chương 1.

```mermaid
flowchart TD
    P["Bài toán"] --> Q1{"Dữ liệu là ma trận<br/>hay danh sách khoảng?"}
    Q1 -- "Ma trận" --> Q2{"Biến đổi toàn bộ<br/>(xoay, lật)?"}
    Q2 -- "Có" --> T["Viết công thức (i, j) → (i', j')<br/>phân rã thành chuyển vị / lật"]
    Q2 -- "Không" --> Q3{"Đi theo đường đặc biệt<br/>(xoắn ốc, chéo)?"}
    Q3 -- "Có" --> B["Bốn biên co dần<br/>hoặc mảng hướng đi"]
    Q3 -- "Không" --> MK["Mô phỏng / đánh dấu tại chỗ"]
    Q1 -- "Khoảng" --> Q4{"Danh sách đã sắp<br/>và không chồng lấn?"}
    Q4 -- "Có" --> TP["Quét ba pha: trước / chồng lấn / sau<br/>O(n)"]
    Q4 -- "Không" --> SS["Sắp theo điểm đầu,<br/>rồi quét gộp O(n log n)"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 48 | [Rotate Image](#p0048) · [▶ Hoạt hình](../../medium/0048-rotate-image/animation.html) | Trung bình | Transpose, then reverse each row (in place) |
| 54 | [Spiral Matrix](#p0054) · [▶ Hoạt hình](../../medium/0054-spiral-matrix/animation.html) | Trung bình | Walk the outer ring with four shrinking boundaries |
| 56 | [Merge Intervals](#p0056) · [▶ Hoạt hình](../../medium/0056-merge-intervals/animation.html) | Trung bình | Sort by start, then extend or open a new interval in one sweep |
| 57 | [Insert Interval](#p0057) · [▶ Hoạt hình](../../medium/0057-insert-interval/animation.html) | Trung bình | Three-phase linear scan: copy before, absorb overlaps, copy after |
| 59 | [Spiral Matrix II](#p0059) · [▶ Hoạt hình](../../medium/0059-spiral-matrix-ii/animation.html) | Trung bình | Fill ring by ring with four shrinking boundaries |
| 289 | [Game of Life](#p0289) · [▶ Hoạt hình](../../medium/0289-game-of-life/animation.html) | Trung bình | In-place simulation storing the next state in a second bit |
| 352 | [Data Stream as Disjoint Intervals](#p0352) · [▶ Hoạt hình](../../hard/0352-data-stream-as-disjoint-intervals/animation.html) | Khó | Sorted list of disjoint intervals, binary search and merge with neighbours |
| 363 | [Max Sum of Rectangle No Larger Than K](#p0363) · [▶ Hoạt hình](../../hard/0363-max-sum-of-rectangle-no-larger-than-k/animation.html) | Khó | Row band compression + sorted prefix sums with binary search |
| 391 | [Perfect Rectangle](#p0391) · [▶ Hoạt hình](../../hard/0391-perfect-rectangle/animation.html) | Khó | Area sum plus odd-corner set |
| 412 | [Fizz Buzz](#p0412) · [▶ Hoạt hình](../../easy/0412-fizz-buzz/animation.html) | Dễ | Simulation by concatenating labels |
| 419 | [Battleships in a Board](#p0419) · [▶ Hoạt hình](../../medium/0419-battleships-in-a-board/animation.html) | Trung bình | Count ship heads in one pass |
| 495 | [Teemo Attacking](#p0495) · [▶ Hoạt hình](../../easy/0495-teemo-attacking/animation.html) | Dễ | Add the non-overlapping part of each interval |
| 498 | [Diagonal Traverse](#p0498) · [▶ Hoạt hình](../../medium/0498-diagonal-traverse/animation.html) | Trung bình | Walk diagonals by r + c, alternating direction |
| 529 | [Minesweeper](#p0529) · [▶ Hoạt hình](../../medium/0529-minesweeper/animation.html) | Trung bình | BFS flood fill that stops at numbered squares |
| 566 | [Reshape the Matrix](#p0566) · [▶ Hoạt hình](../../easy/0566-reshape-the-matrix/animation.html) | Dễ | Row-major index mapping |
| 661 | [Image Smoother](#p0661) · [▶ Hoạt hình](../../easy/0661-image-smoother/animation.html) | Dễ | Clamp the 3x3 neighbourhood to the grid and average it |
| 674 | [Longest Continuous Increasing Subsequence](#p0674) · [▶ Hoạt hình](../../easy/0674-longest-continuous-increasing-subsequence/animation.html) | Dễ | One pass tracking the length of the current rising run |
| 715 | [Range Module](#p0715) · [▶ Hoạt hình](../../hard/0715-range-module/animation.html) | Khó | Sorted disjoint intervals, merge on add and split on remove |
| 729 | [My Calendar I](#p0729) · [▶ Hoạt hình](../../medium/0729-my-calendar-i/animation.html) | Trung bình | Sorted disjoint intervals, binary search for the neighbours |
| 731 | [My Calendar II](#p0731) · [▶ Hoạt hình](../../medium/0731-my-calendar-ii/animation.html) | Trung bình | Keep bookings and their pairwise overlaps; reject anything touching an overlap |
| 733 | [Flood Fill](#p0733) · [▶ Hoạt hình](../../easy/0733-flood-fill/animation.html) | Dễ | Iterative DFS on the grid |
| 766 | [Toeplitz Matrix](#p0766) · [▶ Hoạt hình](../../easy/0766-toeplitz-matrix/animation.html) | Dễ | Compare each cell with its upper-left neighbour |
| 794 | [Valid Tic-Tac-Toe State](#p0794) · [▶ Hoạt hình](../../medium/0794-valid-tic-tac-toe-state/animation.html) | Trung bình | Check move counts against who has a winning line |
| 806 | [Number of Lines To Write String](#p0806) · [▶ Hoạt hình](../../easy/0806-number-of-lines-to-write-string/animation.html) | Dễ | Greedy line filling simulation |
| 807 | [Max Increase to Keep City Skyline](#p0807) · [▶ Hoạt hình](../../medium/0807-max-increase-to-keep-city-skyline/animation.html) | Trung bình | Row and column maxima |
| 835 | [Image Overlap](#p0835) · [▶ Hoạt hình](../../medium/0835-image-overlap/animation.html) | Trung bình | Count shift vectors between pairs of ones |
| 867 | [Transpose Matrix](#p0867) · [▶ Hoạt hình](../../easy/0867-transpose-matrix/animation.html) | Dễ | Build the n x m result with result[j][i] = matrix[i][j] |
| 874 | [Walking Robot Simulation](#p0874) · [▶ Hoạt hình](../../medium/0874-walking-robot-simulation/animation.html) | Trung bình | Direction-vector simulation with a hash set of obstacles |
| 885 | [Spiral Matrix III](#p0885) · [▶ Hoạt hình](../../medium/0885-spiral-matrix-iii/animation.html) | Trung bình | Simulate the spiral with run lengths 1,1,2,2,3,3,... and keep only in-grid cells |
| 950 | [Reveal Cards In Increasing Order](#p0950) · [▶ Hoạt hình](../../medium/0950-reveal-cards-in-increasing-order/animation.html) | Trung bình | Queue simulation of positions |
| 985 | [Sum of Even Numbers After Queries](#p0985) · [▶ Hoạt hình](../../medium/0985-sum-of-even-numbers-after-queries/animation.html) | Trung bình | Maintain the running even sum, adjusting only the changed element |
| 999 | [Available Captures for Rook](#p0999) · [▶ Hoạt hình](../../easy/0999-available-captures-for-rook/animation.html) | Dễ | Scan the four directions from the rook |
| 1030 | [Matrix Cells in Distance Order](#p1030) · [▶ Hoạt hình](../../easy/1030-matrix-cells-in-distance-order/animation.html) | Dễ | Bucket sort by distance |
| 1041 | [Robot Bounded In Circle](#p1041) · [▶ Hoạt hình](../../medium/1041-robot-bounded-in-circle/animation.html) | Trung bình | Simulate one pass, then check position and heading |
| 1222 | [Queens That Can Attack the King](#p1222) · [▶ Hoạt hình](../../medium/1222-queens-that-can-attack-the-king/animation.html) | Trung bình | Walk the 8 rays out from the king |
| 1260 | [Shift 2D Grid](#p1260) · [▶ Hoạt hình](../../easy/1260-shift-2d-grid/animation.html) | Dễ | Index arithmetic on the flattened grid |
| 1275 | [Find Winner on a Tic Tac Toe Game](#p1275) · [▶ Hoạt hình](../../easy/1275-find-winner-on-a-tic-tac-toe-game/animation.html) | Dễ | Signed line counters (+1 for A, -1 for B) |
| 1329 | [Sort the Matrix Diagonally](#p1329) · [▶ Hoạt hình](../../medium/1329-sort-the-matrix-diagonally/animation.html) | Trung bình | Collect, sort and write back each diagonal |
| 1380 | [Lucky Numbers in a Matrix](#p1380) · [▶ Hoạt hình](../../easy/1380-lucky-numbers-in-a-matrix/animation.html) | Dễ | Row minima and column maxima |
| 1424 | [Diagonal Traverse II](#p1424) · [▶ Hoạt hình](../../medium/1424-diagonal-traverse-ii/animation.html) | Trung bình | Bucket cells by row + col, filling rows from the bottom up |
| 1562 | [Find Latest Group of Size M](#p1562) · [▶ Hoạt hình](../../medium/1562-find-latest-group-of-size-m/animation.html) | Trung bình | Track group lengths at the group ends and a count of size-m groups |
| 1572 | [Matrix Diagonal Sum](#p1572) · [▶ Hoạt hình](../../easy/1572-matrix-diagonal-sum/animation.html) | Dễ | Index arithmetic on both diagonals |
| 1582 | [Special Positions in a Binary Matrix](#p1582) · [▶ Hoạt hình](../../easy/1582-special-positions-in-a-binary-matrix/animation.html) | Dễ | Precomputed row and column counts of ones |
| 1583 | [Count Unhappy Friends](#p1583) · [▶ Hoạt hình](../../medium/1583-count-unhappy-friends/animation.html) | Trung bình | Preference rank table, check friends preferred over the partner |
| 1630 | [Arithmetic Subarrays](#p1630) · [▶ Hoạt hình](../../medium/1630-arithmetic-subarrays/animation.html) | Trung bình | Min, max and a set per query (no sorting) |
| 1674 | [Minimum Moves to Make Array Complementary](#p1674) · [▶ Hoạt hình](../../medium/1674-minimum-moves-to-make-array-complementary/animation.html) | Trung bình | Difference array over every possible target sum |
| 1706 | [Where Will the Ball Fall](#p1706) · [▶ Hoạt hình](../../medium/1706-where-will-the-ball-fall/animation.html) | Trung bình | Simulate each ball row by row, checking the neighbour board |
| 1727 | [Largest Submatrix With Rearrangements](#p1727) · [▶ Hoạt hình](../../medium/1727-largest-submatrix-with-rearrangements/animation.html) | Trung bình | Column heights per row, sorted descending |
| 1732 | [Find the Highest Altitude](#p1732) · [▶ Hoạt hình](../../easy/1732-find-the-highest-altitude/animation.html) | Dễ | Running prefix sum with a maximum |
| 1779 | [Find Nearest Point That Has the Same X or Y Coordinate](#p1779) · [▶ Hoạt hình](../../easy/1779-find-nearest-point-that-has-the-same-x-or-y-coordinate/animation.html) | Dễ | Linear scan keeping the best index |
| 1860 | [Incremental Memory Leak](#p1860) · [▶ Hoạt hình](../../medium/1860-incremental-memory-leak/animation.html) | Trung bình | Simulation |
| 1861 | [Rotating the Box](#p1861) · [▶ Hoạt hình](../../medium/1861-rotating-the-box/animation.html) | Trung bình | Per-row gravity scan while rotating |
| 1878 | [Get Biggest Three Rhombus Sums in a Grid](#p1878) · [▶ Hoạt hình](../../medium/1878-get-biggest-three-rhombus-sums-in-a-grid/animation.html) | Trung bình | Enumerate every rhombus, keep the top three distinct sums |
| 1895 | [Largest Magic Square](#p1895) · [▶ Hoạt hình](../../medium/1895-largest-magic-square/animation.html) | Trung bình | Row and column prefix sums, sizes tried largest first |
| 1914 | [Cyclically Rotating a Grid](#p1914) · [▶ Hoạt hình](../../medium/1914-cyclically-rotating-a-grid/animation.html) | Trung bình | Flatten each layer and shift by k mod its length |
| 1958 | [Check if Move is Legal](#p1958) · [▶ Hoạt hình](../../medium/1958-check-if-move-is-legal/animation.html) | Trung bình | Walk the eight directions from the move |
| 2018 | [Check if Word Can Be Placed In Crossword](#p2018) · [▶ Hoạt hình](../../medium/2018-check-if-word-can-be-placed-in-crossword/animation.html) | Trung bình | Split rows and columns into '#'-bounded runs, match the word both ways |
| 2022 | [Convert 1D Array Into 2D Array](#p2022) · [▶ Hoạt hình](../../easy/2022-convert-1d-array-into-2d-array/animation.html) | Dễ | Size check, then slice row by row (index r * n + c) |
| 2073 | [Time Needed to Buy Tickets](#p2073) · [▶ Hoạt hình](../../easy/2073-time-needed-to-buy-tickets/animation.html) | Dễ | Count each person's purchases before person k finishes, in one pass |
| 2120 | [Execution of All Suffix Instructions Staying in a Grid](#p2120) · [▶ Hoạt hình](../../medium/2120-execution-of-all-suffix-instructions-staying-in-a-grid/animation.html) | Trung bình | Simulate every suffix |
| 2132 | [Stamping the Grid](#p2132) · [▶ Hoạt hình](../../hard/2132-stamping-the-grid/animation.html) | Khó | Greedy placement with 2D prefix sums and a 2D difference array |
| 2161 | [Partition Array According to Given Pivot](#p2161) · [▶ Hoạt hình](../../medium/2161-partition-array-according-to-given-pivot/animation.html) | Trung bình | Stable partition with two write pointers |
| 2164 | [Sort Even and Odd Indices Independently](#p2164) · [▶ Hoạt hình](../../easy/2164-sort-even-and-odd-indices-independently/animation.html) | Dễ | Split by index parity, sort, interleave |
| 2210 | [Count Hills and Valleys in an Array](#p2210) · [▶ Hoạt hình](../../easy/2210-count-hills-and-valleys-in-an-array/animation.html) | Dễ | One pass, comparing each run of equal values with its neighbours |
| 2245 | [Maximum Trailing Zeros in a Cornered Path](#p2245) · [▶ Hoạt hình](../../medium/2245-maximum-trailing-zeros-in-a-cornered-path/animation.html) | Trung bình | Row and column prefix sums of factors 2 and 5; try 4 L-shapes per corner |
| 2257 | [Count Unguarded Cells in the Grid](#p2257) · [▶ Hoạt hình](../../medium/2257-count-unguarded-cells-in-the-grid/animation.html) | Trung bình | Four directional sweeps with a 'currently seeing' flag |
| 2276 | [Count Integers in Intervals](#p2276) · [▶ Hoạt hình](../../hard/2276-count-integers-in-intervals/animation.html) | Khó | Sorted disjoint intervals merged on insert with a running total |
| 2293 | [Min Max Game](#p2293) · [▶ Hoạt hình](../../easy/2293-min-max-game/animation.html) | Dễ | In-place round-by-round simulation |
| 2303 | [Calculate Amount Paid in Taxes](#p2303) · [▶ Hoạt hình](../../easy/2303-calculate-amount-paid-in-taxes/animation.html) | Dễ | Walk the brackets, taxing each slice of income |
| 2319 | [Check if Matrix Is X-Matrix](#p2319) · [▶ Hoạt hình](../../easy/2319-check-if-matrix-is-x-matrix/animation.html) | Dễ | Cell-by-cell diagonal check |
| 2326 | [Spiral Matrix IV](#p2326) · [▶ Hoạt hình](../../medium/2326-spiral-matrix-iv/animation.html) | Trung bình | Spiral simulation with direction turns |
| 2352 | [Equal Row and Column Pairs](#p2352) · [▶ Hoạt hình](../../medium/2352-equal-row-and-column-pairs/animation.html) | Trung bình | Hash rows, look up each column |
| 2365 | [Task Scheduler II](#p2365) · [▶ Hoạt hình](../../medium/2365-task-scheduler-ii/animation.html) | Trung bình | Simulation with a map of next allowed day per task type |
| 2373 | [Largest Local Values in a Matrix](#p2373) · [▶ Hoạt hình](../../easy/2373-largest-local-values-in-a-matrix/animation.html) | Dễ | Scan every 3x3 window |
| 2428 | [Maximum Sum of an Hourglass](#p2428) · [▶ Hoạt hình](../../medium/2428-maximum-sum-of-an-hourglass/animation.html) | Trung bình | Enumerate every 3 x 3 window |
| 2432 | [The Employee That Worked on the Longest Task](#p2432) · [▶ Hoạt hình](../../easy/2432-the-employee-that-worked-on-the-longest-task/animation.html) | Dễ | One pass tracking the previous end time |
| 2460 | [Apply Operations to an Array](#p2460) · [▶ Hoạt hình](../../easy/2460-apply-operations-to-an-array/animation.html) | Dễ | Simulation then stable zero compaction |
| 2465 | [Number of Distinct Averages](#p2465) · [▶ Hoạt hình](../../easy/2465-number-of-distinct-averages/animation.html) | Dễ | Sort, pair ends with two pointers, set of sums |
| 2482 | [Difference Between Ones and Zeros in Row and Column](#p2482) · [▶ Hoạt hình](../../medium/2482-difference-between-ones-and-zeros-in-row-and-column/animation.html) | Trung bình | Precompute row and column counts of ones |
| 2580 | [Count Ways to Group Overlapping Ranges](#p2580) · [▶ Hoạt hình](../../medium/2580-count-ways-to-group-overlapping-ranges/animation.html) | Trung bình | Sort and merge intervals, answer 2^blocks |
| 2660 | [Determine the Winner of a Bowling Game](#p2660) · [▶ Hoạt hình](../../easy/2660-determine-the-winner-of-a-bowling-game/animation.html) | Dễ | Simulation with a look-back of two turns |
| 2717 | [Semi-Ordered Permutation](#p2717) · [▶ Hoạt hình](../../easy/2717-semi-ordered-permutation/animation.html) | Dễ | Find positions of 1 and n; subtract one swap when they cross |
| 2739 | [Total Distance Traveled](#p2739) · [▶ Hoạt hình](../../easy/2739-total-distance-traveled/animation.html) | Dễ | Simulate in steps of five litres |
| 2906 | [Construct Product Matrix](#p2906) · [▶ Hoạt hình](../../medium/2906-construct-product-matrix/animation.html) | Trung bình | Prefix and suffix products over the flattened grid |
| 3402 | [Minimum Operations to Make Columns Strictly Increasing](#p3402) · [▶ Hoạt hình](../../easy/3402-minimum-operations-to-make-columns-strictly-increasing/animation.html) | Dễ | Greedy: raise each cell to just above the one above it |
| 3417 | [Zigzag Grid Traversal With Skip](#p3417) · [▶ Hoạt hình](../../easy/3417-zigzag-grid-traversal-with-skip/animation.html) | Dễ | Simulate the snake order with one global take/skip flag |
| 3433 | [Count Mentions Per User](#p3433) · [▶ Hoạt hình](../../medium/3433-count-mentions-per-user/animation.html) | Trung bình | Sort events, then simulate with online-again times |
| 3446 | [Sort Matrix by Diagonals](#p3446) · [▶ Hoạt hình](../../medium/3446-sort-matrix-by-diagonals/animation.html) | Trung bình | Sort each diagonal |
| 3494 | [Find the Minimum Amount of Time to Brew Potions](#p3494) · [▶ Hoạt hình](../../medium/3494-find-the-minimum-amount-of-time-to-brew-potions/animation.html) | Trung bình | Greedy earliest start with prefix sums |
| 3522 | [Calculate Score After Performing Instructions](#p3522) · [▶ Hoạt hình](../../medium/3522-calculate-score-after-performing-instructions/animation.html) | Trung bình | Simulation with a visited array |
| 3537 | [Fill a Special Grid](#p3537) · [▶ Hoạt hình](../../medium/3537-fill-a-special-grid/animation.html) | Trung bình | Recursive quadrant filling (divide and conquer) |
| 3546 | [Equal Sum Grid Partition I](#p3546) · [▶ Hoạt hình](../../medium/3546-equal-sum-grid-partition-i/animation.html) | Trung bình | Prefix sums over rows and columns |
| 3548 | [Equal Sum Grid Partition II](#p3548) · [▶ Hoạt hình](../../hard/3548-equal-sum-grid-partition-ii/animation.html) | Khó | Prefix sums with value counts and connectivity cases |
| 3567 | [Minimum Absolute Difference in Sliding Submatrix](#p3567) · [▶ Hoạt hình](../../medium/3567-minimum-absolute-difference-in-sliding-submatrix/animation.html) | Trung bình | Brute force each window, sort and compare neighbours |
| 3643 | [Flip Square Submatrix Vertically](#p3643) · [▶ Hoạt hình](../../easy/3643-flip-square-submatrix-vertically/animation.html) | Dễ | Two pointers on rows |
| 3701 | [Compute Alternating Sum](#p3701) · [▶ Hoạt hình](../../easy/3701-compute-alternating-sum/animation.html) | Dễ | Single pass with a sign by index parity |
| 3933 | [Largest Local Values in a Matrix II](#p3933) · [▶ Hoạt hình](../../medium/3933-largest-local-values-in-a-matrix-ii/animation.html) | Trung bình | Per-value 2D prefix sums of larger cells |
| 3964 | [Minimum Lights to Illuminate a Road](#p3964) · [▶ Hoạt hình](../../medium/3964-minimum-lights-to-illuminate-a-road/animation.html) | Trung bình | Difference array plus greedy covering |
| 4020 | [Elevator Requests I](#p4020) · [▶ Hoạt hình](../../easy/4020-elevator-requests-i/animation.html) | Dễ | Simulation |
| 4052 | [Cyclically Shift Rows and Columns](#p4052) · [▶ Hoạt hình](../../easy/4052-cyclically-shift-rows-and-columns/animation.html) | Dễ | Index arithmetic modulo n |
| 4084 | [Last Visited Cell in a Directional Grid](#p4084) · [▶ Hoạt hình](../../medium/4084-last-visited-cell-in-a-directional-grid/animation.html) | Trung bình | Simulation with a visited grid |
| 4116 | [Assign Umbrella on Rainy Days](#p4116) · [▶ Hoạt hình](../../easy/4116-assign-umbrella-on-rainy-days/animation.html) | Dễ | Day-by-day simulation with two counters |
| 4130 | [Time Needed to Receive Candy](#p4130) · [▶ Hoạt hình](../../medium/4130-time-needed-to-receive-candy/animation.html) | Trung bình | Simulate each bag with spill-over between the two queues |
| 4134 | [K-Step Array Simulation](#p4134) · [▶ Hoạt hình](../../easy/4134-k-step-array-simulation/animation.html) | Dễ | Step-by-step simulation with a fresh copy per step |

---

## <a id="p0048"></a>48. Rotate Image

**Độ khó:** Trung bình · **Tag:** Array, Math, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/rotate-image/) · [Lời giải 4 ngôn ngữ](../../medium/0048-rotate-image/) · **[▶ Xem hoạt hình](../../medium/0048-rotate-image/animation.html)**

### Bài toán hỏi gì

Xoay một ma trận vuông `n x n` một góc 90° theo chiều kim đồng hồ, và phải thay đổi **ngay trên ma trận đã cho**, không được tạo ma trận thứ hai.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rotate(matrix: int[][])`

```text
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
→ matrix = [[7, 4, 1], [8, 5, 2], [9, 6, 3]]

matrix = [[5, 1, 9, 11],
          [2, 4, 8, 10],
          [13, 3, 6, 7],
          [15, 14, 12, 16]]
→ matrix = [[15, 13, 2, 5],
            [14, 3, 4, 1],
            [12, 6, 8, 9],
            [16, 7, 10, 11]]

matrix = [[1]]
→ matrix = [[1]]
```

- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Xoay 90° theo chiều kim đồng hồ thì hàng đầu `1, 2, 3` trở thành cột bên phải, còn cột đầu đọc từ dưới lên `7, 4, 1` trở thành hàng đầu. Số 5 ở tâm không đổi chỗ.

### Giới hạn

- `n = matrix.length = matrix[i].length`
- `1 ≤ n ≤ 20`
- `-1000 ≤ matrix[i][j] ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** tạo ma trận mới `res[j][n-1-i] = matrix[i][j]` rồi chép lại. Dễ, nhưng tốn O(n²) bộ nhớ phụ, vi phạm yêu cầu.
- **Bước đầu tiên luôn là viết công thức tọa độ.** Xoay theo chiều kim đồng hồ đưa ô `(i, j)` tới `(j, n-1-i)`: hàng đầu thành cột cuối, cột đầu thành hàng đầu.
- **Câu hỏi then chốt:** làm sao thực hiện phép này tại chỗ? Ghi trực tiếp `(i, j) → (j, n-1-i)` sẽ đè mất giá trị đang ở đích. Nhưng nếu phép biến đổi là **hợp của các phép "hoán đổi từng cặp"**, ta làm được tại chỗ, vì hoán đổi hai ô không làm mất gì.
- Hai phép như vậy:
  1. **Chuyển vị:** `(i, j) → (j, i)` (hoán đổi đối xứng qua đường chéo chính).
  2. **Lật ngang:** `(j, i) → (j, n-1-i)` (đảo ngược từng hàng).
  Ghép lại: `(i, j) → (j, i) → (j, n-1-i)`, đúng phép xoay.
- **Cách khác:** xoay từng nhóm 4 ô theo vòng, từ lớp ngoài vào trong. Cùng số lần di chuyển nhưng chỉ số rối hơn, dễ sai.

### Kiến thức cần có trước

- Mảng hai chiều, hoán đổi hai phần tử.
- Đảo ngược mảng tại chỗ.
- Khái niệm đường chéo chính và phép chuyển vị.

### Ý tưởng và sơ đồ

Với ma trận 3 x 3:

```mermaid
flowchart LR
    A["Ban đầu<br/>1 2 3<br/>4 5 6<br/>7 8 9"] -- "chuyển vị<br/>(i,j) ↔ (j,i)" --> B["1 4 7<br/>2 5 8<br/>3 6 9"]
    B -- "đảo từng hàng" --> C(["7 4 1<br/>8 5 2<br/>9 6 3"])
```

Bảng chọn tổ hợp cho các phép xoay khác:

```mermaid
flowchart TD
    Q{"Muốn xoay thế nào?"} -- "90° thuận chiều kim đồng hồ" --> R1["Chuyển vị, rồi đảo từng hàng"]
    Q -- "90° ngược chiều kim đồng hồ" --> R2["Chuyển vị, rồi đảo thứ tự các hàng"]
    Q -- "180°" --> R3["Đảo thứ tự các hàng,<br/>rồi đảo từng hàng"]
```

Khi chuyển vị, chỉ duyệt các ô **phía trên đường chéo** (`j > i`): nếu duyệt cả ma trận, mỗi cặp bị hoán đổi hai lần và trở về như cũ.

### Các bước giải

1. Với mọi `i` và mọi `j > i`: hoán đổi `matrix[i][j]` với `matrix[j][i]`.
2. Đảo ngược từng hàng tại chỗ.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô di chuyển một số lần không đổi.
- **Bộ nhớ:** O(1) phụ.

### Sau bài này bạn nên biết

- Mẫu **phân rã phép biến đổi**: một phép khó làm tại chỗ có thể là hợp của các phép đối xứng dễ làm tại chỗ.
- Luôn viết công thức tọa độ `(i, j) → (i', j')` trước khi code; kiểm tra bằng ô góc.
- Cạm bẫy: chuyển vị trên toàn ma trận (đổi hai lần thành không đổi), và nhầm thứ tự hai bước khiến xoay sai chiều.
- Cách này chỉ áp dụng cho ma trận vuông; ma trận chữ nhật xoay sẽ đổi kích thước nên không thể tại chỗ.

### Bài nâng cao gợi ý

- [867. Transpose Matrix](#p0867): bước chuyển vị riêng lẻ, cho cả ma trận chữ nhật (cần ma trận mới).
- [1886. Determine Whether Matrix Can Be Obtained By Rotation](05-toan-va-bit.md#p1886): áp dụng phép xoay nhiều lần rồi so sánh.
- [54. Spiral Matrix](#p0054): cũng xử lý ma trận theo từng lớp (vòng) từ ngoài vào trong.
- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): một bài "tại chỗ" khác trên ma trận, dùng hàng và cột đầu làm bộ nhớ đánh dấu.

### Bài liên quan (cùng tag)

- [782. Transform to Chessboard](05-toan-va-bit.md#p0782) (Array, Math, Matrix)
- [840. Magic Squares In Grid](01-mang-va-bang-bam.md#p0840) (Array, Math, Matrix)
- [883. Projection Area of 3D Shapes](05-toan-va-bit.md#p0883) (Array, Math, Matrix)
- [892. Surface Area of 3D Shapes](05-toan-va-bit.md#p0892) (Array, Math, Matrix)
- [1030. Matrix Cells in Distance Order](#p1030) (Array, Math, Matrix)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Math, Matrix)

---

## <a id="p0054"></a>54. Spiral Matrix

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/spiral-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/0054-spiral-matrix/) · **[▶ Xem hoạt hình](../../medium/0054-spiral-matrix/animation.html)**

### Bài toán hỏi gì

Đọc mọi phần tử của ma trận `m x n` theo thứ tự xoắn ốc thuận chiều kim đồng hồ: dọc hàng trên cùng, xuống cạnh phải, ngược lại hàng dưới cùng, lên cạnh trái, rồi lặp lại với vòng bên trong.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `spiralOrder(matrix: int[][]) → int[]`

```text
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
→ [1, 2, 3, 6, 9, 8, 7, 4, 5]

matrix = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
→ [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]

matrix = [[7]]
→ [7]
```

### Giải thích ví dụ

Đi dọc hàng trên được `1, 2, 3`, xuống cạnh phải được `6, 9`, ngược lại hàng dưới được `8, 7`, lên cạnh trái được `4`, cuối cùng vào tâm lấy `5`.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ m, n ≤ 10`
- `-100 ≤ matrix[i][j] ≤ 100`

### Cách nghĩ

- **Cách 1, mô phỏng với hướng đi:** đứng ở một ô, đi theo hướng hiện tại; khi ra khỏi ma trận hoặc gặp ô đã thăm thì rẽ phải. Cần một mảng đánh dấu O(m·n), và điều kiện "đã thăm" làm code dài.
- **Câu hỏi then chốt:** phần chưa đọc có hình dạng gì? Luôn là **một hình chữ nhật** nằm giữa ma trận. Vậy chỉ cần bốn số `top`, `bottom`, `left`, `right` để mô tả nó, không cần đánh dấu từng ô.
- Mỗi vòng đọc **viền** của hình chữ nhật đó bằng bốn đường thẳng, rồi co cả bốn biên vào một bước.
- **Cạm bẫy duy nhất:** vòng cuối có thể chỉ là **một hàng** hoặc **một cột**. Khi đó hai lượt đầu (hàng trên, cột phải) đã đọc hết; hai lượt còn lại (hàng dưới, cột trái) sẽ đọc lại chính các ô đó theo chiều ngược. Nên chỉ chạy hai lượt sau khi khung cao ít nhất 2 hàng **và** rộng ít nhất 2 cột.

### Kiến thức cần có trước

- Duyệt mảng hai chiều với chỉ số hàng, cột.
- Vòng lặp `for` với khoảng tăng và giảm.

### Ý tưởng và sơ đồ

Một vòng trên ma trận 3 x 4:

```
     1   2   3   4
     5   6   7   8
     9  10  11  12
```

```mermaid
flowchart LR
    P1["Lượt 1: hàng top<br/>1 2 3 4"] --> P2["Lượt 2: cột right<br/>8 12"]
    P2 --> P3["Lượt 3: hàng bottom<br/>11 10 9"]
    P3 --> P4["Lượt 4: cột left<br/>5"]
    P4 --> SH["Co biên:<br/>top=1, bottom=1<br/>left=1, right=2"]
    SH --> P5(["Vòng trong chỉ một hàng:<br/>chỉ chạy lượt 1: 6 7"])
```

Kết quả: `1 2 3 4 8 12 11 10 9 5 6 7`. Vòng trong chỉ còn một hàng (`6 7`), nên chỉ lượt "hàng trên" chạy.

Logic một vòng:

```mermaid
flowchart TD
    L{"top ≤ bottom và left ≤ right?"} -- "Không" --> D(["Xong"])
    L -- "Có" --> T["Đọc hàng top: left → right"]
    T --> R["Đọc cột right: top+1 → bottom"]
    R --> Q{"top < bottom và left < right?"}
    Q -- "Có" --> B["Đọc hàng bottom: right-1 → left"]
    B --> LF["Đọc cột left: bottom-1 → top+1"]
    LF --> S["Co cả bốn biên vào 1"]
    Q -- "Không (chỉ một hàng/cột)" --> S
    S --> L
```

### Các bước giải

1. `top = 0`, `bottom = m - 1`, `left = 0`, `right = n - 1`.
2. Trong khi `top ≤ bottom` và `left ≤ right`: đọc bốn lượt như sơ đồ, hai lượt sau có điều kiện; rồi co biên.
3. Trả về danh sách đã đọc.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô đọc đúng một lần.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Mẫu **bốn biên co dần**: mô tả "phần chưa xử lý" bằng vài con số thay vì đánh dấu từng ô.
- Quy ước khoảng cho mỗi lượt đọc phải rõ ràng (ở đây: lượt hàng trên lấy cả hai góc, các lượt sau bỏ góc đã đọc) để không đọc trùng.
- Luôn thử: ma trận một hàng, một cột, `m ≠ n`, và ma trận có vòng cuối là một hàng hoặc một cột.

### Bài nâng cao gợi ý

- [59. Spiral Matrix II](#p0059): cùng đường xoắn ốc nhưng ghi số vào thay vì đọc ra.
- [885. Spiral Matrix III](#p0885): xoắn ốc mở rộng ra ngoài, có thể đi ra khỏi lưới; dùng mảng hướng và độ dài bước tăng dần.
- [2326. Spiral Matrix IV](#p2326): điền ma trận xoắn ốc từ danh sách liên kết.
- [498. Diagonal Traverse](#p0498): một kiểu đường đi đặc biệt khác trên ma trận, đổi hướng ở biên.

### Bài liên quan (cùng tag)

- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)
- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Matrix, Simulation)

---

## <a id="p0056"></a>56. Merge Intervals

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Quicksort · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-intervals/) · [Lời giải 4 ngôn ngữ](../../medium/0056-merge-intervals/) · **[▶ Xem hoạt hình](../../medium/0056-merge-intervals/animation.html)**

### Bài toán hỏi gì

Cho một danh sách khoảng đóng `[start, end]` theo thứ tự bất kỳ. Gộp mọi nhóm khoảng chồng lấn nhau (chạm nhau ở một đầu mút cũng tính là chồng lấn) và trả về các khoảng rời nhau sau khi gộp.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `merge(intervals: int[][]) → int[][]`

```text
intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]
→ [[1, 6], [8, 10], [15, 18]]

intervals = [[1, 4], [4, 5]]
→ [[1, 5]]

intervals = [[4, 7], [1, 4]]
→ [[1, 7]]
```

### Giải thích ví dụ

`[1, 3]` và `[2, 6]` cùng phủ đoạn từ 2 đến 3 nên gộp thành `[1, 6]`. Hai khoảng `[8, 10]` và `[15, 18]` không chạm khoảng nào khác nên giữ nguyên.

### Giới hạn

- `1 ≤ intervals.length ≤ 10⁴`
- `intervals[i].length = 2`
- `0 ≤ start_i ≤ end_i ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** so mọi cặp khoảng, gộp khi chồng lấn, lặp lại tới khi không còn gì để gộp. O(n²) hoặc tệ hơn, và dễ sót vì gộp hai khoảng có thể tạo ra khoảng mới chồng với khoảng thứ ba.
- **Câu hỏi then chốt:** nếu danh sách **đã sắp xếp theo điểm đầu**, một khoảng mới có thể chồng lấn với những khoảng nào trong kết quả đang dựng? Chỉ với **khoảng cuối cùng**. Lý do: mọi nhóm trước đó đều kết thúc trước khi nhóm cuối bắt đầu, mà điểm bắt đầu của nhóm cuối không lớn hơn điểm bắt đầu của khoảng hiện tại.
- Vậy sau khi sắp xếp, một lượt quét là đủ: mỗi khoảng hoặc **nối dài** khoảng cuối, hoặc **mở nhóm mới**.
- Sắp xếp biến bài toán "so mọi cặp" thành "chỉ so với người đứng ngay trước": đây là ý tưởng cốt lõi của hầu hết bài về khoảng.

### Kiến thức cần có trước

- Sắp xếp với khóa tùy chỉnh (theo phần tử đầu).
- Điều kiện hai khoảng đóng giao nhau.
- Thao tác với phần tử cuối của danh sách kết quả.

### Ý tưởng và sơ đồ

Với `[[1, 3], [8, 10], [2, 6], [15, 18]]`, sau khi sắp: `[1,3] [2,6] [8,10] [15,18]`.

```mermaid
flowchart LR
    A["[1,3]<br/>kết quả rỗng: thêm<br/>→ [1,3]"] --> B["[2,6]<br/>2 ≤ 3: nối dài<br/>→ [1,6]"]
    B --> C["[8,10]<br/>8 > 6: nhóm mới<br/>→ [1,6] [8,10]"]
    C --> D(["[15,18]<br/>15 > 10: nhóm mới<br/>→ [1,6] [8,10] [15,18]"])
```

Quyết định tại mỗi khoảng:

```mermaid
flowchart TD
    I["Khoảng [s, e] (đã sắp theo s)"] --> Q{"Kết quả khác rỗng<br/>và s ≤ last.end?"}
    Q -- "Có: chồng lấn" --> X["last.end = max(last.end, e)"]
    Q -- "Không" --> N["Thêm [s, e] làm nhóm mới"]
```

Dùng `max` vì một khoảng có thể nằm **trọn trong** khoảng trước: `[1, 10]` rồi `[2, 3]` phải giữ nguyên `[1, 10]`, không được thu về `[1, 3]`.

### Các bước giải

1. Sắp các khoảng theo điểm đầu.
2. Với mỗi `[start, end]`: nếu chồng lấn khoảng cuối của kết quả thì kéo dài điểm cuối bằng `max`; ngược lại thêm khoảng mới.
3. Trả về kết quả (đã được sắp theo điểm đầu).

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; lượt quét O(n).
- **Bộ nhớ:** O(n) cho kết quả (cộng bộ nhớ của thuật toán sắp xếp).

### Sau bài này bạn nên biết

- Mẫu **sắp xếp rồi quét**: sau khi sắp, mỗi phần tử chỉ cần so với "trạng thái cuối" thay vì với mọi phần tử khác.
- Hai lỗi kinh điển: quên `max` (khoảng lồng nhau) và nhầm `<` với `≤` (khoảng chạm nhau ở đầu mút có tính là chồng lấn hay không, đọc kỹ đề).
- Sắp theo điểm đầu để **gộp**; nhiều bài khác (chọn nhiều khoảng rời nhau nhất) lại sắp theo **điểm cuối**. Hãy hỏi mình cần thứ tự nào.

### Bài nâng cao gợi ý

- [57. Insert Interval](#p0057): danh sách đã sắp sẵn, chỉ chèn một khoảng; làm được trong O(n) không cần sắp.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): xóa ít khoảng nhất để không còn chồng lấn; tham lam sắp theo điểm cuối.
- [452. Minimum Number of Arrows to Burst Balloons](11-tham-lam.md#p0452): cùng họ bài khoảng, sắp theo điểm cuối.
- [986. Interval List Intersections](02-hai-con-tro.md#p0986): giao hai danh sách khoảng đã sắp bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [75. Sort Colors](02-hai-con-tro.md#p0075) (Array, Quicksort, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Quicksort, Sorting)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Array, Quicksort, Sorting)
- [1122. Relative Sort Array](17-sap-xep-heap-chia-de-tri.md#p1122) (Array, Quicksort, Sorting)
- [1913. Maximum Product Difference Between Two Pairs](01-mang-va-bang-bam.md#p1913) (Array, Quicksort, Sorting)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)

---

## <a id="p0057"></a>57. Insert Interval

**Độ khó:** Trung bình · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/insert-interval/) · [Lời giải 4 ngôn ngữ](../../medium/0057-insert-interval/) · **[▶ Xem hoạt hình](../../medium/0057-insert-interval/animation.html)**

### Bài toán hỏi gì

Cho một danh sách khoảng **đã sắp theo điểm đầu và không chồng lấn**, cùng một khoảng mới. Chèn khoảng mới vào và gộp khi cần, sao cho danh sách vẫn được sắp và không còn chồng lấn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `insert(intervals: int[][], newInterval: int[]) → int[][]`

```text
intervals = [[1, 3], [6, 9]], newInterval = [2, 5]
→ [[1, 5], [6, 9]]

intervals = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]]
newInterval = [4, 8]
→ [[1, 2], [3, 10], [12, 16]]

intervals = [], newInterval = [5, 7]
→ [[5, 7]]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, khoảng mới `[4, 8]` chồng lấn với `[3, 5]`, `[6, 7]` và chạm `[8, 10]` tại điểm 8. Bốn khoảng này gộp thành `[3, 10]`; còn `[1, 2]` và `[12, 16]` nằm ngoài nên giữ nguyên.

### Giới hạn

- `0 ≤ intervals.length ≤ 10⁴`
- `intervals[i].length = 2`
- `0 ≤ start_i ≤ end_i ≤ 10⁵`
- `intervals` được sắp xếp tăng dần theo `start_i`
- `newInterval.length = 2`
- `0 ≤ start ≤ end ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thêm khoảng mới vào cuối rồi chạy lại lời giải [56. Merge Intervals](#p0056) (sắp xếp + quét). Đúng, nhưng O(n log n) và lãng phí thông tin "đã sắp sẵn".
- **Câu hỏi then chốt:** so với khoảng mới `[start, end]`, các khoảng cũ phân bố thế nào? Vì danh sách đã sắp và rời nhau, chúng chia thành **ba khối liên tiếp**:
  1. Các khoảng **kết thúc trước `start`**: không bị ảnh hưởng, đứng đầu.
  2. Các khoảng **chồng lấn** với `[start, end]` (chạm cũng tính): tất cả tan vào một khoảng duy nhất có điểm đầu nhỏ nhất và điểm cuối lớn nhất của nhóm.
  3. Các khoảng **bắt đầu sau `end`**: không bị ảnh hưởng, đứng cuối.
- Không thể có khoảng của khối 3 nằm xen giữa khối 1, vì danh sách đã sắp. Nên một lượt đi qua, chuyển pha đúng lúc, là dựng xong kết quả trong O(n).
- Đây là trường hợp "chỉ một khoảng lạ" của bài 56; tận dụng thứ tự có sẵn thay vì sắp lại.

### Kiến thức cần có trước

- [56. Merge Intervals](#p0056): điều kiện chồng lấn và cách gộp hai khoảng.
- Duyệt mảng với một con trỏ dùng chung qua nhiều vòng `while`.

### Ý tưởng và sơ đồ

Với `[[1,2], [3,5], [6,7], [8,10], [12,16]]` và khoảng mới `[4, 8]`:

```mermaid
flowchart LR
    subgraph P1["Pha 1: trước"]
        A["[1,2]<br/>2 < 4: chép"]
    end
    subgraph P2["Pha 2: chồng lấn"]
        B["[3,5] → [3,8]"] --> C["[6,7] → [3,8]"] --> D["[8,10] → [3,10]"]
    end
    subgraph P3["Pha 3: sau"]
        E["[12,16]<br/>12 > 10: chép"]
    end
    A --> B
    D --> M["thêm [3,10]"] --> E
```

Kết quả: `[[1,2], [3,10], [12,16]]`.

```mermaid
stateDiagram-v2
    Truoc: Pha 1 - chép (cur.end < start)
    ChongLan: Pha 2 - gộp (cur.start ≤ end)
    Sau: Pha 3 - chép phần còn lại
    [*] --> Truoc
    Truoc --> Truoc: cur.end < start
    Truoc --> ChongLan: ngược lại
    ChongLan --> ChongLan: cur.start ≤ end, mở rộng [start, end]
    ChongLan --> Sau: thêm [start, end]
    Sau --> [*]
```

Điều kiện ở pha 2 chỉ cần `cur.start ≤ end` vì mọi khoảng tới được pha này đều đã thỏa `cur.end ≥ start`; hai điều kiện cùng nhau đúng là điều kiện chồng lấn.

### Các bước giải

1. Chép các khoảng có `end < start` vào kết quả.
2. Trong khi khoảng hiện tại có `start ≤ end` (của khoảng mới): mở rộng `start = min(...)`, `end = max(...)`.
3. Thêm `[start, end]`.
4. Chép mọi khoảng còn lại.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(n) cho kết quả.

### Sau bài này bạn nên biết

- Khi dữ liệu **đã có thứ tự**, hãy khai thác nó; đừng sắp lại theo phản xạ.
- Mẫu **quét nhiều pha** với một con trỏ chung: mỗi vòng `while` xử lý một khối liên tiếp.
- Các trường hợp góc: danh sách rỗng, khoảng mới nằm trước tất cả, sau tất cả, hoặc nuốt trọn tất cả.
- Nếu cần nhanh hơn để tìm vị trí, có thể dùng tìm kiếm nhị phân cho pha 1, nhưng tổng vẫn O(n) vì phải dựng mảng kết quả.

### Bài nâng cao gợi ý

- [56. Merge Intervals](#p0056): phiên bản tổng quát, dữ liệu chưa sắp.
- [352. Data Stream as Disjoint Intervals](#p0352): chèn liên tục nhiều điểm, cần cấu trúc có thứ tự (cây cân bằng) để mỗi lần chèn nhanh.
- [715. Range Module](#p0715): thêm, xóa, truy vấn khoảng liên tục; mở rộng trực tiếp của ý tưởng ba khối.
- [986. Interval List Intersections](02-hai-con-tro.md#p0986): quét song song hai danh sách khoảng đã sắp.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p0059"></a>59. Spiral Matrix II

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/spiral-matrix-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0059-spiral-matrix-ii/) · **[▶ Xem hoạt hình](../../medium/0059-spiral-matrix-ii/animation.html)**

### Bài toán hỏi gì

Dựng một ma trận `n x n` chứa các số từ `1` tới `n²`, đặt theo thứ tự xoắn ốc thuận chiều kim đồng hồ bắt đầu từ góc trên trái.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `generateMatrix(n: int) → int[][]`

```text
n = 3
→ [[1, 2, 3], [8, 9, 4], [7, 6, 5]]

n = 1
→ [[1]]

n = 2
→ [[1, 2], [4, 3]]
```

### Giải thích ví dụ

Các số từ 1 đến 9 được rải theo đường xoắn ốc: `1, 2, 3` trên hàng đầu, `4, 5` xuống cạnh phải, `6, 7` ngược sang trái ở hàng dưới, `8` đi lên, và `9` nằm ở tâm.

### Giới hạn

- `1 ≤ n ≤ 20`

### Cách nghĩ

- **Nhận ra bài cũ:** đây chính là [54. Spiral Matrix](#p0054) chạy ngược. Bài 54 đi theo đường xoắn ốc và **đọc** giá trị; bài này đi theo cùng đường đó và **ghi** một bộ đếm tăng dần. Thứ tự đi không đổi, chỉ đổi việc làm tại mỗi ô.
- Vậy dùng lại nguyên khung **bốn biên co dần**: `top`, `bottom`, `left`, `right` đóng khung phần chưa điền; mỗi vòng điền viền ngoài bằng bốn lượt thẳng rồi co biên.
- **Đơn giản hơn bài 54 một chút:** vì ma trận vuông, khung luôn vuông, nên điều kiện vòng lặp chỉ cần `top ≤ bottom`. Trường hợp đặc biệt duy nhất là **ô trung tâm** khi `n` lẻ: khung chỉ còn một ô, lượt đầu đã điền nó, phải bỏ qua lượt hàng dưới và cột trái (`top < bottom` sai).
- Cách mô phỏng bằng hướng đi cũng tự nhiên ở bài này: ô "đã thăm" chính là ô khác 0, không cần mảng đánh dấu riêng. Nhưng cách bốn biên vẫn ít điều kiện hơn.

### Kiến thức cần có trước

- [54. Spiral Matrix](#p0054): duyệt xoắn ốc bằng bốn biên.
- Tạo ma trận hai chiều (chú ý trong Python không dùng `[[0] * n] * n` vì các hàng sẽ là cùng một đối tượng).

### Ý tưởng và sơ đồ

Kết quả với `n = 3`; các số đi theo đúng đường xoắn ốc:

```
    1  2  3
    8  9  4
    7  6  5
```

```mermaid
flowchart LR
    V1["Vòng 1, lượt hàng top<br/>ghi 1 2 3"] --> V2["lượt cột right<br/>ghi 4 5"]
    V2 --> V3["lượt hàng bottom<br/>ghi 6 7"]
    V3 --> V4["lượt cột left<br/>ghi 8"]
    V4 --> V5["Co biên: khung 1 x 1 ở giữa"]
    V5 --> V6(["Vòng 2: chỉ lượt hàng top<br/>ghi 9, bỏ hai lượt sau"])
```

Với `n` chẵn, vòng cuối là khung 2 x 2, đủ bốn lượt và không có ô trung tâm riêng.

### Các bước giải

1. Tạo ma trận `n x n` toàn 0; `top = left = 0`, `bottom = right = n - 1`, `value = 1`.
2. Trong khi `top ≤ bottom`:
   - Điền hàng `top` từ `left` tới `right`.
   - Điền cột `right` từ `top + 1` tới `bottom`.
   - Nếu `top < bottom`: điền hàng `bottom` từ `right - 1` về `left`, rồi cột `left` từ `bottom - 1` lên `top + 1`.
   - Co cả bốn biên.
   Mỗi lần ghi dùng `value` rồi tăng nó.
3. Trả về ma trận.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô ghi một lần.
- **Bộ nhớ:** O(1) ngoài ma trận kết quả.

### Sau bài này bạn nên biết

- Nhận ra **"bài ngược"** của một bài đã biết (đọc ↔ ghi, mã hóa ↔ giải mã) giúp tái dùng nguyên khung lời giải.
- Ma trận vuông làm điều kiện biên đơn giản hơn ma trận chữ nhật; vẫn phải xử lý ô trung tâm khi `n` lẻ.
- Kiểm tra nhanh: ô cuối cùng được ghi phải là `n²`; nếu bộ đếm vượt quá, bạn đang ghi trùng.

### Bài nâng cao gợi ý

- [54. Spiral Matrix](#p0054): đọc ma trận chữ nhật theo xoắn ốc, có thêm trường hợp một hàng hoặc một cột.
- [885. Spiral Matrix III](#p0885): xoắn ốc mở rộng từ một điểm bất kỳ, độ dài mỗi cạnh tăng dần.
- [2326. Spiral Matrix IV](#p2326): điền xoắn ốc từ danh sách liên kết, ô thừa điền -1.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)
- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Matrix, Simulation)

---

## <a id="p0289"></a>289. Game of Life

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/game-of-life/) · [Lời giải 4 ngôn ngữ](../../medium/0289-game-of-life/) · **[▶ Xem hoạt hình](../../medium/0289-game-of-life/animation.html)**

### Bài toán hỏi gì

Cho một lưới 0/1 (0 là ô chết, 1 là ô sống), tính trạng thái của **thế hệ kế tiếp** trong trò chơi Game of Life của Conway và ghi đè lên chính lưới đó. Trạng thái mới của mỗi ô phụ thuộc vào trạng thái hiện tại của nó và số ô sống trong tám ô lân cận.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `gameOfLife(board: int[][])`

```text
board = [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]
→ board = [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]]

board = [[1, 1], [1, 0]]
→ board = [[1, 1], [1, 1]]

board = [[1]]
→ board = [[0]]
```

- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Ô sống tiếp tục sống khi có 2 hoặc 3 ô sống lân cận, ô chết sống lại khi có đúng 3. Ô sống ở hàng đầu chỉ có 1 ô sống lân cận là `(1, 2)` nên chết. Ô chết `(1, 0)` có đúng 3 ô sống lân cận là `(0, 1)`, `(2, 0)`, `(2, 1)` nên sống lại, và ô `(3, 1)` cũng sống lại nhờ ba ô sống ở hàng `2`.

### Giới hạn

- `m = board.length`
- `n = board[i].length`
- `1 ≤ m, n ≤ 25`
- `board[i][j]` là `0` hoặc `1`

### Cách nghĩ

- **Cách thẳng thắn:** sao chép lưới, đọc từ bản sao, ghi vào lưới gốc. Đúng, O(mn) bộ nhớ phụ.
- **Vì sao không ghi đè trực tiếp được?** Mọi ô phải cập nhật **đồng thời**. Nếu ghi trạng thái mới cho ô `(0, 0)` ngay, thì khi tính ô `(0, 1)` ta sẽ đếm nhầm trạng thái mới của hàng xóm.
- **Câu hỏi mở khóa:** *"Có thể cất cả trạng thái cũ lẫn mới trong cùng một ô không?"* Ô chỉ cần 1 bit nhưng là cả một số nguyên. Dùng **bit 0** cho trạng thái hiện tại, **bit 1** cho trạng thái kế tiếp. Khi đếm hàng xóm chỉ đọc `cell & 1`, nên phần ta đã ghi vào bit 1 không gây nhiễu.
- Cuối cùng một lượt dịch phải `cell >>= 1` biến trạng thái mới thành trạng thái hiện tại.
- **Rút gọn luật:** thay vì bốn luật rời rạc, chỉ cần một điều kiện: ô sống ở thế hệ sau **khi và chỉ khi** có đúng 3 hàng xóm sống, hoặc đang sống và có đúng 2 hàng xóm sống.
- Đây cùng tinh thần với [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): muốn làm tại chỗ thì tìm "chỗ trống" trong chính dữ liệu để cất thông tin phụ.

### Kiến thức cần có trước

- Duyệt ma trận và tám hướng lân cận, cắt theo biên lưới.
- Phép toán bit cơ bản: `&`, `|`, `>>`.
- Ý tưởng mã hóa thông tin phụ ngay trong ma trận: [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073).

### Ý tưởng và sơ đồ

Hai bit trong mỗi ô cho bốn trạng thái trung gian:

```mermaid
flowchart LR
    A["0 = 00<br/>chết → chết"] --- B["1 = 01<br/>sống → chết"]
    B --- C["2 = 10<br/>chết → sống"]
    C --- D["3 = 11<br/>sống → sống"]
```

Quy trình cho một ô trong lượt 1:

```mermaid
flowchart TD
    S["Ô (i, j)"] --> C["live = tổng (board[r][c] & 1)<br/>của tối đa 8 hàng xóm"]
    C --> Q1{"live == 3?"}
    Q1 -- "Có" --> SET["board[i][j] |= 2"]
    Q1 -- "Không" --> Q2{"live == 2 và<br/>board[i][j] & 1 == 1?"}
    Q2 -- "Có" --> SET
    Q2 -- "Không" --> KEEP["Giữ nguyên (bit 1 = 0: chết ở thế hệ sau)"]
    SET --> N(["Sang ô tiếp theo"])
    KEEP --> N
```

Ví dụ hàng `[1, 1, 1]` (lưới 1×3): hai ô ở mép chỉ có 1 hàng xóm sống nên chết; ô giữa có 2 hàng xóm và đang sống nên sống tiếp. Kết quả `[0, 1, 0]`.

### Các bước giải

1. Với mỗi ô `(i, j)`, đếm `live` bằng cách cộng `board[r][c] & 1` trên các ô trong khung 3×3 quanh nó (trừ chính nó, trong biên lưới).
2. Nếu `live == 3`, hoặc `live == 2` và ô đang sống, đặt bit 1: `board[i][j] |= 2`.
3. Sau khi xong toàn lưới, duyệt lại và gán `board[i][j] >>= 1`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô xem tối đa 8 hàng xóm.
- **Bộ nhớ:** O(1) bộ nhớ phụ.

### Sau bài này bạn nên biết

- Mô phỏng "cập nhật đồng thời" cần tách **đọc trạng thái cũ** và **ghi trạng thái mới**; nếu không có bản sao thì mã hóa cả hai vào cùng một ô.
- Kỹ thuật **trạng thái trung gian** (dùng bit, số âm, hay giá trị đặc biệt như 2, 3) áp dụng được cho nhiều bài ma trận tại chỗ.
- Cẩn thận biên: dùng `max(0, i - 1)` và `min(m, i + 2)` gọn hơn tám câu `if`.
- Nhớ loại trừ chính ô đang xét khi đếm hàng xóm, lỗi rất hay gặp.
- Nếu lưới vô hạn hoặc rất thưa, nên lưu tập các ô sống thay vì cả ma trận.

### Bài nâng cao gợi ý

- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): dùng hàng và cột đầu làm vùng đánh dấu để làm tại chỗ.
- [48. Rotate Image](#p0048): một phép biến đổi ma trận tại chỗ khác, xoay bằng chuyển vị rồi lật.
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): duyệt lân cận trên lưới, nhưng lan truyền bằng DFS/BFS.
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130): đánh dấu tạm các ô bằng một giá trị đặc biệt rồi khôi phục, cùng tinh thần trạng thái trung gian.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)
- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Matrix, Simulation)

---

## <a id="p0352"></a>352. Data Stream as Disjoint Intervals

**Độ khó:** Khó · **Tag:** Hash Table, Binary Search, Union-Find, Design, Data Stream, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/data-stream-as-disjoint-intervals/) · [Lời giải 4 ngôn ngữ](../../hard/0352-data-stream-as-disjoint-intervals/) · **[▶ Xem hoạt hình](../../hard/0352-data-stream-as-disjoint-intervals/animation.html)**

### Bài toán hỏi gì

Thiết kế lớp `SummaryRanges` nhận dần các số nguyên không âm (`addNum`) và, khi được hỏi (`getIntervals`), mô tả mọi số đã nhận dưới dạng danh sách các đoạn `[đầu, cuối]` gồm số liên tiếp, rời nhau và sắp tăng dần.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
SummaryRanges()
addNum(value: int)
getIntervals() → int[][]
```

Ví dụ, các lệnh được gọi lần lượt:

```text
SummaryRanges()
addNum(1)
getIntervals() → [[1, 1]]
addNum(3)
getIntervals() → [[1, 1], [3, 3]]
addNum(7)
getIntervals() → [[1, 1], [3, 3], [7, 7]]
addNum(2)
getIntervals() → [[1, 3], [7, 7]]
addNum(6)
getIntervals() → [[1, 3], [6, 7]]
```

### Giải thích ví dụ

Sau khi nhận `1`, `3`, `7`, ba số rời nhau nên mỗi số là một đoạn riêng. Thêm `2` lấp chỗ trống giữa `1` và `3`, gộp thành đoạn `[1, 3]`. Thêm `6` liền trước `7`, nên đoạn cuối thành `[6, 7]`.

### Giới hạn

- `0 ≤ value ≤ 10⁴`
- Có tối đa `3·10⁴` lệnh gọi `addNum` và `getIntervals`
- Có tối đa `10²` lệnh gọi `getIntervals`

### Cách nghĩ

- **Ngây thơ:** lưu tập các số; mỗi lần hỏi thì sắp xếp rồi gom số liên tiếp. Thêm O(1) nhưng hỏi O(n log n) (hoặc O(miền giá trị) nếu dùng mảng đánh dấu). Tệ khi hỏi nhiều.
- **Đổi góc nhìn:** thay vì tính lại đáp án mỗi lần hỏi, hãy **giữ chính đáp án luôn đúng**: một danh sách đoạn sắp theo đầu, không chồng nhau và **không chạm nhau** (hai đoạn chạm nhau đã được gộp).
- **Câu hỏi mở khóa:** *"Một số mới `v` có thể ảnh hưởng tới những đoạn nào?"* Chỉ hai đoạn: đoạn cuối cùng bắt đầu `<= v` (gọi là L) và đoạn đầu tiên bắt đầu `> v` (gọi là R). Mọi đoạn khác cách `v` ít nhất 2. Tìm R bằng **tìm nhị phân**, L nằm ngay trước.
- Còn lại là phân tích đủ năm trường hợp: đã nằm trong L; nối được cả L và R (gộp làm một); chỉ nối L; chỉ nối R; đứng riêng (chèn `[v, v]`).
- Câu hỏi mở rộng của đề: nhiều lần gộp, ít đoạn phân biệt. Khi đó danh sách đoạn rất ngắn nên cách này rất nhanh. Dùng cây cân bằng (ordered map) sẽ làm thao tác chèn/xóa cũng O(log k); repo dùng mảng để bốn ngôn ngữ cùng một thuật toán.

### Kiến thức cần có trước

- Tìm nhị phân cận trên / cận dưới: [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Bài toán đoạn: [56. Merge Intervals](#p0056), [57. Insert Interval](#p0057), [228. Summary Ranges](01-mang-va-bang-bam.md#p0228).
- Thiết kế cấu trúc dữ liệu duy trì bất biến (xem [146. LRU Cache](15-thiet-ke-cau-truc-du-lieu.md#p0146)).

### Ý tưởng và sơ đồ

Năm trường hợp khi thêm `v`:

```mermaid
flowchart TD
    A["Tìm i: đoạn đầu tiên có đầu > v<br/>L = i - 1, R = i"] --> B{"L tồn tại và cuối L >= v ?"}
    B -- "Có" --> X(["Đã có, không đổi"])
    B -- "Không" --> C{"cuối L = v - 1<br/>và đầu R = v + 1 ?"}
    C -- "Có" --> M["Gộp: cuối L = cuối R<br/>xóa R"]
    C -- "Không" --> D{"cuối L = v - 1 ?"}
    D -- "Có" --> EL["Kéo dài L đến v"]
    D -- "Không" --> E{"đầu R = v + 1 ?"}
    E -- "Có" --> ER["Kéo đầu R về v"]
    E -- "Không" --> N["Chèn [v, v] tại i"]
```

Chạy với chuỗi thêm `1, 3, 7, 2, 6`:

```mermaid
flowchart LR
    A["+1: [1,1]"] --> B["+3: [1,1] [3,3]"]
    B --> C["+7: [1,1] [3,3] [7,7]"]
    C --> D["+2: nối cả hai bên<br/>[1,3] [7,7]"]
    D --> E["+6: nối R<br/>[1,3] [6,7]"]
```

### Các bước giải

1. Giữ danh sách đoạn sắp theo đầu.
2. `addNum(v)`: tìm nhị phân `i` là đoạn đầu tiên có đầu `> v`, `left = i - 1`.
3. Nếu `left` tồn tại và cuối của nó `>= v`: kết thúc.
4. Tính `joinLeft` (cuối `left` = `v - 1`) và `joinRight` (đầu `i` = `v + 1`), áp dụng trường hợp tương ứng: gộp, kéo dài trái, kéo dài phải, hoặc chèn mới.
5. `getIntervals()`: trả về bản sao danh sách.

### Độ phức tạp

- **Thời gian:** `addNum` O(log k) để tìm và O(k) trong trường hợp xấu để chèn/xóa trong mảng; `getIntervals` O(k), với k là số đoạn.
- **Bộ nhớ:** O(k).

### Sau bài này bạn nên biết

- Bài thiết kế thường xoay quanh câu hỏi: **giữ bất biến gì** để thao tác truy vấn trở nên rẻ?
- Với tập đoạn rời nhau đã sắp, một phần tử mới chỉ tương tác với **hai hàng xóm**: tìm nhị phân rồi xét cục bộ.
- Khi liệt kê trường hợp, kiểm tra "đã nằm trong đoạn" **trước tiên**, nếu không số lặp lại sẽ tạo đoạn trùng.
- Trả về **bản sao** để người gọi không làm hỏng trạng thái bên trong.

### Bài nâng cao gợi ý

- [57. Insert Interval](#p0057): chèn một đoạn vào danh sách đoạn đã sắp, cùng tư duy hàng xóm.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): tìm dãy số liên tiếp dài nhất, có thể giải bằng set hoặc union-find.
- [715. Range Module](#p0715): thêm/xóa/truy vấn các đoạn tùy ý, cần ordered map.
- [2276. Count Integers in Intervals](#p2276): thêm đoạn và đếm số nguyên được phủ.

### Bài liên quan (cùng tag)

- [2424. Longest Uploaded Prefix](15-thiet-ke-cau-truc-du-lieu.md#p2424) (Binary Search, Design, Hash Table, Ordered Set, Union-Find)
- [1348. Tweet Counts Per Frequency](15-thiet-ke-cau-truc-du-lieu.md#p1348) (Binary Search, Design, Hash Table, Ordered Set)
- [2034. Stock Price Fluctuation](15-thiet-ke-cau-truc-du-lieu.md#p2034) (Data Stream, Design, Hash Table, Ordered Set)
- [3508. Implement Router](08-tim-kiem-nhi-phan.md#p3508) (Binary Search, Design, Hash Table, Ordered Set)
- [729. My Calendar I](#p0729) (Binary Search, Design, Ordered Set)
- [731. My Calendar II](#p0731) (Binary Search, Design, Ordered Set)

---

## <a id="p0363"></a>363. Max Sum of Rectangle No Larger Than K

**Độ khó:** Khó · **Tag:** Array, Binary Search, Matrix, Prefix Sum, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/) · [Lời giải 4 ngôn ngữ](../../hard/0363-max-sum-of-rectangle-no-larger-than-k/) · **[▶ Xem hoạt hình](../../hard/0363-max-sum-of-rectangle-no-larger-than-k/animation.html)**

### Bài toán hỏi gì

Cho một lưới số nguyên (có thể âm) và một ngưỡng `k`. Trong mọi hình chữ nhật con có cạnh song song với lưới, tìm tổng lớn nhất mà **không vượt quá** `k`. Đề đảm bảo luôn có ít nhất một hình chữ nhật thỏa mãn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSumSubmatrix(matrix: int[][], k: int) → int`

```text
matrix = [[1, 0, 1], [0, -2, 3]], k = 2
→ 2

matrix = [[2, 2, -1]], k = 3
→ 3

matrix = [[5]], k = 5
→ 5
```

### Giải thích ví dụ

Hình chữ nhật gồm hai cột cuối của cả hai hàng, `[[0, 1], [-2, 3]]`, có tổng `0 + 1 - 2 + 3 = 2`. Tổng này đúng bằng ngưỡng `k = 2` nên không thể có tổng hợp lệ nào lớn hơn.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ m, n ≤ 100`
- `-100 ≤ matrix[i][j] ≤ 100`
- `-10⁵ ≤ k ≤ 10⁵`

### Cách nghĩ

- **Vét cạn:** chọn hai hàng và hai cột là O(m²n²) hình chữ nhật; nếu tính tổng bằng mảng tổng tiền tố 2D thì mỗi hình chữ nhật O(1), tổng cộng O(m²n²). Với lưới 100 × 100 đó là 10⁸, chạy được nhưng sát nút, và không cho ta bài học gì mới.
- **Giảm chiều:** cố định **hàng trên** và **hàng dưới**. Cộng dồn từng cột trong dải hàng đó, ta được một mảng một chiều `sums`. Mọi hình chữ nhật nằm trong dải chính là một **đoạn con liên tiếp** của `sums`. Bài 2D biến thành bài 1D: *"đoạn con có tổng lớn nhất nhưng không vượt quá k"*.
- **Vì sao không dùng Kadane?** Kadane ([53. Maximum Subarray](10-quy-hoach-dong.md#p0053)) chọn tham lam "bỏ phần tiền tố âm". Khi có thêm điều kiện `<= k`, một đoạn có tổng lớn hơn có thể bị loại, nên lựa chọn tham lam không còn đúng.
- **Câu hỏi mở khóa:** tổng đoạn `(i, j]` là `P[j] - P[i]` với `P` là tổng tiền tố. Ta muốn `P[j] - P[i] <= k`, tức là `P[i] >= P[j] - k`, và muốn hiệu càng lớn càng tốt, tức `P[i]` **càng nhỏ càng tốt**. Vậy tại mỗi `j`, câu hỏi là: *"trong các tiền tố đã gặp, giá trị nhỏ nhất mà vẫn `>= P[j] - k` là bao nhiêu?"*. Đó là truy vấn **cận dưới (lower bound)** trên một tập **có thứ tự**.
- **Chọn chiều nào để cố định?** Số dải là bình phương của chiều được cố định, nên cố định chiều **ngắn hơn** và quét chiều dài hơn (chuyển vị lưới nếu cần). Đây chính là câu hỏi follow-up của đề khi số hàng lớn hơn nhiều số cột.

### Kiến thức cần có trước

- Tổng tiền tố một chiều và cách tính tổng đoạn bằng hiệu hai tiền tố ([53. Maximum Subarray](10-quy-hoach-dong.md#p0053), [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560)).
- Tìm nhị phân cận dưới trên mảng đã sắp xếp ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)).
- Tập có thứ tự (ordered set): `SortedList` trong Python, `SortedSet` trong C#, hoặc tự duy trì mảng đã sắp xếp.

### Ý tưởng và sơ đồ

Toàn bộ thuật toán là hai lớp: lớp ngoài nén dải hàng thành mảng, lớp trong giải bài 1D có ràng buộc.

```mermaid
flowchart TD
    A["Chọn hàng trên top"] --> B["Chọn hàng dưới bottom >= top"]
    B --> C["sums[c] += matrix[bottom][c]<br/>(dải top..bottom thành mảng 1D)"]
    C --> D["Bài 1D: đoạn con có tổng lớn nhất <= k"]
    D --> E{"best == k?"}
    E -- "Có" --> R(["Trả về k ngay"])
    E -- "Không" --> B
```

Bài 1D với `sums = [2, 2, -1]`, `k = 3`. Tập `seen` giữ các tiền tố đã gặp, luôn được sắp xếp:

```mermaid
flowchart LR
    S["seen = {0}<br/>prefix = 0"] --> X1["x = 2, prefix = 2<br/>cần >= -1: lấy 0<br/>ứng viên 2"]
    X1 --> X2["seen = {0, 2}<br/>x = 2, prefix = 4<br/>cần >= 1: lấy 2<br/>ứng viên 2"]
    X2 --> X3["seen = {0, 2, 4}<br/>x = -1, prefix = 3<br/>cần >= 0: lấy 0<br/>ứng viên 3"]
    X3 --> R(["best = 3"])
```

Ở bước cuối, đoạn tốt nhất là cả mảng `[2, 2, -1]` với tổng 3; Kadane sẽ chọn `[2, 2]` (tổng 4) và rồi không biết phải lùi lại thế nào.

### Các bước giải

1. Nếu số hàng lớn hơn số cột, chuyển vị lưới để dải chạy trên chiều ngắn.
2. Với mỗi `top`, tạo mảng `sums` toàn 0; với mỗi `bottom` từ `top` trở xuống, cộng hàng `bottom` vào `sums`.
3. Với mảng `sums` hiện tại: khởi tạo `seen = [0]`, `prefix = 0`. Với mỗi phần tử `x`: `prefix += x`; tìm nhị phân phần tử đầu tiên `>= prefix - k` trong `seen`; nếu có thì `prefix - giá_trị_đó` là một ứng viên.
4. Chèn `prefix` vào `seen` đúng vị trí để giữ thứ tự.
5. Cập nhật `best`; nếu `best == k` thì dừng sớm vì không thể tốt hơn.

### Độ phức tạp

- **Thời gian:** O(m² · n log n) với tập có thứ tự cân bằng (m là chiều ngắn, n là chiều dài). Lời giải trong repo dùng mảng sắp xếp, chèn tốn O(n), nên trường hợp xấu là O(m² · n²); với lưới 100 × 100 phép chèn là dịch bộ nhớ liền khối nên vẫn rất nhanh.
- **Bộ nhớ:** O(n) cho `sums` và `seen`.

### Sau bài này bạn nên biết

- Mẫu **"cố định hai hàng, nén thành mảng 1D"** biến nhiều bài hình chữ nhật con thành bài đoạn con quen thuộc.
- Khi bài đoạn con có ràng buộc dạng `tổng <= k`, hãy viết tổng đoạn thành **hiệu hai tiền tố** rồi hỏi: *"tiền tố nào trước đây thỏa mãn và tốt nhất?"*. Câu trả lời thường là bảng băm (ràng buộc bằng) hoặc tập có thứ tự (ràng buộc bất đẳng thức).
- Nhớ đưa tiền tố `0` vào tập từ đầu, nếu không sẽ bỏ sót các đoạn bắt đầu từ vị trí đầu tiên.
- Chọn chiều ngắn để bình phương là mẹo tối ưu đơn giản nhưng hay bị quên.

### Bài nâng cao gợi ý

- [85. Maximal Rectangle](07-ngan-xep.md#p0085): hình chữ nhật toàn số 1 lớn nhất, cũng dùng mẹo cố định hàng rồi đưa về bài một chiều (histogram).
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074): cùng khung "nén dải hàng", nhưng ràng buộc là **bằng** nên dùng bảng băm thay cho tập có thứ tự.
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tổng tiền tố 2D, nền tảng cho lời giải vét cạn có kiểm soát.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): bài 1D gốc của mẫu "hiệu hai tiền tố".

### Bài liên quan (cùng tag)

- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Ordered Set, Prefix Sum)
- [731. My Calendar II](#p0731) (Array, Binary Search, Ordered Set, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Binary Search, Matrix, Prefix Sum)
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251) (Array, Binary Search, Ordered Set, Prefix Sum)
- [2713. Maximum Strictly Increasing Cells in a Matrix](14-do-thi-bfs-dfs.md#p2713) (Array, Binary Search, Matrix, Ordered Set)
- [74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074) (Array, Binary Search, Matrix)

---

## <a id="p0391"></a>391. Perfect Rectangle

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Geometry, Sweep Line · [Đề bài trên LeetCode](https://leetcode.com/problems/perfect-rectangle/) · [Lời giải 4 ngôn ngữ](../../hard/0391-perfect-rectangle/) · **[▶ Xem hoạt hình](../../hard/0391-perfect-rectangle/animation.html)**

### Bài toán hỏi gì

Cho một danh sách hình chữ nhật có cạnh song song với trục tọa độ. Hỏi chúng có ghép lại **khít** thành đúng một hình chữ nhật lớn hay không: không có khe hở, không có chỗ chồng lên nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isRectangleCover(rectangles: int[][]) → bool`

```text
rectangles = [[1, 1, 3, 3],
              [3, 1, 4, 2],
              [3, 2, 4, 4],
              [1, 3, 2, 4],
              [2, 3, 3, 4]]
→ true

rectangles = [[1, 1, 2, 3], [1, 3, 2, 4], [3, 1, 4, 2], [3, 2, 4, 4]]
→ false

rectangles = [[1, 1, 3, 3], [3, 1, 4, 2], [1, 3, 2, 4], [2, 2, 4, 4]]
→ false
```

### Giải thích ví dụ

Năm hình có diện tích `4 + 1 + 2 + 1 + 1 = 9`, phủ khít hình vuông `3 × 3` từ `(1, 1)` tới `(4, 4)`. Ở ví dụ thứ hai, dải có `x` từ 2 đến 3 bị bỏ trống. Ở ví dụ thứ ba, hình `[1, 1, 3, 3]` và `[2, 2, 4, 4]` chồng lên nhau ở ô vuông từ `(2, 2)` tới `(3, 3)`.

### Giới hạn

- `1 ≤ rectangles.length ≤ 2·10⁴`
- `rectangles[i].length = 4`
- `-10⁵ ≤ x_i < a_i ≤ 10⁵`
- `-10⁵ ≤ y_i < b_i ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** tô từng ô đơn vị lên lưới rồi kiểm tra mỗi ô được phủ đúng một lần. Tọa độ tới 10⁵ nên lưới có thể có 10¹⁰ ô, không khả thi.
- **Kiểm tra diện tích:** tổng diện tích các hình nhỏ phải bằng diện tích hình bao (bounding box). Điều kiện **cần** nhưng chưa **đủ**: một chỗ chồng nhau có thể "bù" đúng bằng một khe hở.
- **Câu hỏi mở khóa:** *"Trong một phép lát khít, các đỉnh (góc) của hình nhỏ trông như thế nào?"*
  - Một điểm nằm bên trong hình lớn mà là góc của hình nhỏ thì phải được **2 hoặc 4** hình nhỏ chia sẻ (hai hình nằm cạnh nhau, hoặc bốn hình gặp nhau ở một điểm). Nghĩa là nó xuất hiện **số chẵn** lần.
  - Chỉ **bốn góc của hình bao** xuất hiện đúng **một** lần.
- Vậy ta "bật tắt" (toggle) mỗi góc trong một tập hợp: gặp lần lẻ thì thêm, lần chẵn thì bỏ. Cuối cùng tập phải đúng bằng bốn góc của hình bao.
- **Vì sao hai điều kiện là đủ:** nếu có chồng lấn mà diện tích vẫn khớp thì phải có khe hở cùng diện tích; biên của vùng chồng lấn hoặc khe hở luôn tạo ra ít nhất một góc xuất hiện số lẻ lần ngoài bốn góc bao. Kiểm tra góc bắt được trường hợp mà kiểm tra diện tích bỏ sót, và ngược lại (ví dụ hai hình trùng khít nhau có tập góc đúng nhưng diện tích gấp đôi).

### Kiến thức cần có trước

- Diện tích hình chữ nhật, hình bao nhỏ nhất (min/max của tọa độ).
- Tập hợp băm với khóa là cặp tọa độ (tuple, chuỗi `"x,y"`).
- Ý tưởng "chẵn lẻ triệt tiêu" giống XOR ở [136. Single Number](05-toan-va-bit.md#p0136).

### Ý tưởng và sơ đồ

Ví dụ lát khít: hình 2×2 ghép từ hai hình 1×2 trái và phải. Góc giữa cạnh chung xuất hiện hai lần và bị triệt tiêu:

```mermaid
flowchart LR
    A["Hình A: (0,0)-(1,2)<br/>góc: (0,0) (0,2) (1,0) (1,2)"] --> T["Toggle tất cả góc"]
    B["Hình B: (1,0)-(2,2)<br/>góc: (1,0) (1,2) (2,0) (2,2)"] --> T
    T --> S["(1,0) và (1,2) gặp 2 lần → bị bỏ<br/>còn: (0,0) (0,2) (2,0) (2,2)"]
    S --> R(["Đúng bốn góc bao, diện tích 4 = 4 → true"])
```

Quy trình quyết định:

```mermaid
flowchart TD
    S["Duyệt mọi hình: cộng diện tích,<br/>cập nhật hình bao, toggle 4 góc"] --> Q1{"Tổng diện tích = diện tích hình bao?"}
    Q1 -- "Không" --> F(["false"])
    Q1 -- "Có" --> Q2{"Tập góc đúng bằng 4 góc hình bao?"}
    Q2 -- "Không" --> F
    Q2 -- "Có" --> T(["true"])
```

### Các bước giải

1. Duyệt các hình, cập nhật `minX, minY, maxX, maxY`.
2. Cộng diện tích từng hình vào `area` (dùng số nguyên 64 bit).
3. Với mỗi góc trong 4 góc: nếu đã có trong tập thì xóa, chưa có thì thêm.
4. Nếu `area` khác `(maxX - minX) · (maxY - minY)` thì trả về false.
5. Trả về true khi và chỉ khi tập có đúng 4 phần tử và đó là 4 góc của hình bao.

### Độ phức tạp

- **Thời gian:** O(n), mỗi hình xử lý hằng số thao tác trên tập băm.
- **Bộ nhớ:** O(n) cho tập góc.

### Sau bài này bạn nên biết

- Biến một bài hình học "phủ khít" thành hai **bất biến đếm**: tổng diện tích và tính chẵn lẻ của các đỉnh.
- Mẫu **toggle trong tập hợp** là phiên bản "có khóa" của XOR: thứ gì xuất hiện chẵn lần sẽ biến mất.
- Bẫy tràn số: diện tích có thể tới cỡ 4·10¹⁰, phải dùng `long` trong C#.
- Một hướng khác là **quét đường thẳng** (sweep line) với cây khoảng để phát hiện chồng lấn, mạnh hơn nhưng phức tạp hơn nhiều.

### Bài nâng cao gợi ý

- [223. Rectangle Area](05-toan-va-bit.md#p0223): diện tích hợp của hai hình chữ nhật, luyện tính phần giao.
- [836. Rectangle Overlap](05-toan-va-bit.md#p0836): kiểm tra hai hình chữ nhật có chồng lên nhau hay không.
- [850. Rectangle Area II](18-mang-cong-don-va-cay-fenwick.md#p0850): diện tích hợp của nhiều hình, cần nén tọa độ hoặc quét đường thẳng.
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218): quét đường thẳng kết hợp hàng đợi ưu tiên trên các hình chữ nhật.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Geometry, Hash Table, Math)
- [939. Minimum Area Rectangle](05-toan-va-bit.md#p0939) (Array, Geometry, Hash Table, Math)
- [963. Minimum Area Rectangle II](05-toan-va-bit.md#p0963) (Array, Geometry, Hash Table, Math)
- [2249. Count Lattice Points Inside a Circle](05-toan-va-bit.md#p2249) (Array, Geometry, Hash Table, Math)
- [3588. Find Maximum Area of a Triangle](01-mang-va-bang-bam.md#p3588) (Array, Geometry, Hash Table, Math)
- [3623. Count Number of Trapezoids I](05-toan-va-bit.md#p3623) (Array, Geometry, Hash Table, Math)

---

## <a id="p0412"></a>412. Fizz Buzz

**Độ khó:** Dễ · **Tag:** Math, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/fizz-buzz/) · [Lời giải 4 ngôn ngữ](../../easy/0412-fizz-buzz/) · **[▶ Xem hoạt hình](../../easy/0412-fizz-buzz/animation.html)**

### Bài toán hỏi gì

Với mỗi số từ 1 đến `n`, ghi "Fizz" nếu chia hết cho 3, "Buzz" nếu chia hết cho 5, "FizzBuzz" nếu chia hết cho cả hai, còn lại ghi chính số đó dưới dạng chuỗi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `fizzBuzz(n: int) → string[]`

```text
n = 3
→ ["1", "2", "Fizz"]

n = 5
→ ["1", "2", "Fizz", "4", "Buzz"]

n = 15
→ ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"]
```

### Giải thích ví dụ

Ở ví dụ thứ ba, `3`, `6`, `9`, `12` chia hết cho 3 nên thành `"Fizz"`, `5` và `10` chia hết cho 5 nên thành `"Buzz"`, còn `15` chia hết cho cả hai nên thành `"FizzBuzz"`. Các số khác giữ nguyên dưới dạng chuỗi.

### Giới hạn

- `1 ≤ n ≤ 10⁴`

### Cách nghĩ

- **Cách viết thường gặp:** chuỗi `if / else if` với bốn nhánh. Bẫy kinh điển: nếu kiểm tra "chia hết cho 3" **trước** "chia hết cho 15", số 15 sẽ bị gán "Fizz" và không bao giờ tới nhánh "FizzBuzz". Thứ tự các nhánh trở thành chỗ dễ sai.
- **Quan sát:** "FizzBuzz" chính là "Fizz" nối với "Buzz". Các điều kiện **độc lập** với nhau, vậy hãy xây nhãn bằng cách **nối**: chia hết cho 3 thì thêm "Fizz", chia hết cho 5 thì thêm "Buzz". Bội của 15 tự nhiên có cả hai, không cần nhánh riêng.
- Nhãn rỗng nghĩa là không có quy tắc nào khớp, khi đó in số.
- Cách nối còn dễ mở rộng: thêm quy tắc "7 → Bazz" chỉ là thêm một dòng, không phải viết lại tổ hợp các nhánh.

### Kiến thức cần có trước

- Phép chia lấy dư `%`.
- Nối chuỗi, chuyển số thành chuỗi.

### Ý tưởng và sơ đồ

Xây nhãn cho mỗi số:

```mermaid
flowchart TD
    I["Số i"] --> W["word = ''"]
    W --> Q3{"i % 3 == 0?"}
    Q3 -- "Có" --> F["word += 'Fizz'"]
    Q3 -- "Không" --> Q5
    F --> Q5{"i % 5 == 0?"}
    Q5 -- "Có" --> B["word += 'Buzz'"]
    Q5 -- "Không" --> E
    B --> E{"word rỗng?"}
    E -- "Có" --> N(["Ghi str(i)"])
    E -- "Không" --> O(["Ghi word"])
```

Một vài giá trị:

```mermaid
flowchart LR
    A["3 → Fizz"] --> B["5 → Buzz"] --> C["7 → 7"] --> D["15 → Fizz + Buzz = FizzBuzz"]
```

### Các bước giải

1. Với `i` từ 1 đến `n`: tạo `word` rỗng.
2. Nếu `i % 3 == 0` thêm "Fizz"; nếu `i % 5 == 0` thêm "Buzz".
3. Thêm `word` vào kết quả nếu khác rỗng, ngược lại thêm chuỗi của `i`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Khi các điều kiện độc lập và kết quả là **tổ hợp** của chúng, hãy xây kết quả từng phần thay vì liệt kê mọi tổ hợp bằng `if / else`.
- Trong chuỗi `if / else if`, điều kiện **cụ thể hơn** phải đứng trước điều kiện tổng quát hơn.
- Bài dễ nhưng hay dùng để xem bạn viết mã có dễ mở rộng và không lặp lại hay không.

### Bài nâng cao gợi ý

- [1195. Fizz Buzz Multithreaded](https://leetcode.com/problems/fizz-buzz-multithreaded/): cùng quy tắc nhưng in bằng bốn luồng, luyện đồng bộ hóa.
- [728. Self Dividing Numbers](05-toan-va-bit.md#p0728): duyệt một khoảng số và kiểm tra điều kiện chia hết theo từng chữ số.
- [258. Add Digits](05-toan-va-bit.md#p0258): bài số học nhỏ, có lời giải O(1) bằng quan sát phép chia dư.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation, String)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Math, Simulation, String)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Math, Simulation, String)
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592) (Math, Simulation, String)
- [640. Solve the Equation](04-xu-ly-chuoi.md#p0640) (Math, Simulation, String)

---

## <a id="p0419"></a>419. Battleships in a Board

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/battleships-in-a-board/) · [Lời giải 4 ngôn ngữ](../../medium/0419-battleships-in-a-board/) · **[▶ Xem hoạt hình](../../medium/0419-battleships-in-a-board/animation.html)**

### Bài toán hỏi gì

Trên một bàn cờ gồm ô tàu `'X'` và ô nước `'.'`, mỗi chiến hạm là một đoạn thẳng ngang hoặc dọc các ô `'X'`, và hai chiến hạm không bao giờ nằm kề nhau theo cạnh. Đếm số chiến hạm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countBattleships(board: string[][]) → int`

```text
board = [["X", ".", ".", "X"],
         [".", ".", ".", "X"],
         [".", ".", ".", "X"]]
→ 2

board = [["."]]
→ 0

board = [["X"]]
→ 1
```

### Giải thích ví dụ

Ô `X` ở góc trên trái đứng riêng, là chiến hạm dài 1. Ba ô `X` ở cột cuối nối nhau theo chiều dọc, là một chiến hạm dài 3. Vậy có 2 chiến hạm.

### Giới hạn

- `m = board.length`
- `n = board[i].length`
- `1 ≤ m, n ≤ 200`
- `board[i][j]` là `'.'` hoặc `'X'`

### Cách nghĩ

- **Hướng quen thuộc:** đây giống bài đếm đảo [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): gặp ô `'X'` chưa thăm thì tăng đếm và loang DFS đánh dấu cả con tàu. O(mn) thời gian, nhưng cần mảng đánh dấu (hoặc sửa bàn cờ) và ngăn xếp.
- **Đề cho thêm hai đảm bảo mạnh:** tàu là **đoạn thẳng**, và các tàu **không chạm nhau**. Hãy tận dụng chúng.
- **Quan sát then chốt:** mỗi con tàu có đúng một ô "đầu": ô trên cùng bên trái của nó. Ô đầu là ô `'X'` mà ô **phía trên** và ô **bên trái** đều không phải `'X'`. Mọi ô khác của tàu đều có "bạn đồng hành" ngay phía trên (tàu dọc) hoặc ngay bên trái (tàu ngang). Và vì các tàu không chạm nhau, một ô `'X'` ở phía trên hay bên trái chắc chắn thuộc cùng con tàu.
- Vậy **đếm tàu = đếm đầu tàu**: một lượt duyệt, bộ nhớ O(1), không sửa bàn cờ. Đây chính là phần "follow-up" của đề.

### Kiến thức cần có trước

- Duyệt ma trận hai chiều, xử lý biên (hàng 0, cột 0).
- Bài đếm thành phần liên thông trên lưới ([200. Number of Islands](14-do-thi-bfs-dfs.md#p0200)) để so sánh.

### Ý tưởng và sơ đồ

Kiểm tra cho mỗi ô:

```mermaid
flowchart TD
    C["Ô (r, c)"] --> Q1{"Là 'X'?"}
    Q1 -- "Không" --> N["Bỏ qua"]
    Q1 -- "Có" --> Q2{"Ô phía trên là 'X'?"}
    Q2 -- "Có" --> N2["Thân tàu dọc, bỏ qua"]
    Q2 -- "Không" --> Q3{"Ô bên trái là 'X'?"}
    Q3 -- "Có" --> N3["Thân tàu ngang, bỏ qua"]
    Q3 -- "Không" --> H(["Đầu tàu: count++"])
```

Với bàn cờ 3 × 4: hàng 0 là `X . . X`, hàng 1 và 2 là `. . . X`:

```mermaid
flowchart LR
    A["(0,0) X: trên, trái trống<br/>đầu tàu 1"] --> B["(0,3) X: trên, trái trống<br/>đầu tàu 2"]
    B --> C["(1,3) X: phía trên là X<br/>thân tàu"]
    C --> D["(2,3) X: phía trên là X<br/>thân tàu"]
    D --> R(["Kết quả 2"])
```

### Các bước giải

1. `count = 0`.
2. Duyệt mọi ô `(r, c)`. Nếu ô là `'X'`, ô trên (nếu có) không phải `'X'` và ô trái (nếu có) không phải `'X'`, tăng `count`.
3. Trả `count`.

### Độ phức tạp

- **Thời gian:** O(mn), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đếm đối tượng bằng **một đại diện duy nhất** (ô đầu, phần tử nhỏ nhất...) thay vì loang toàn bộ đối tượng.
- Đọc kỹ các đảm bảo của đề: chúng thường mở ra lời giải đơn giản hơn lời giải tổng quát.
- Nếu tàu có thể chạm nhau hoặc có hình dạng bất kỳ, mẹo này sai; khi đó quay về DFS/BFS hoặc Union-Find.

### Bài nâng cao gợi ý

- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): đếm thành phần liên thông tổng quát bằng loang.
- [695. Max Area of Island](14-do-thi-bfs-dfs.md#p0695): loang để đo diện tích từng thành phần.
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463): một lượt duyệt, đếm cạnh dựa vào ô trên và ô trái, cùng tinh thần với bài này.

### Bài liên quan (cùng tag)

- [79. Word Search](09-quay-lui.md#p0079) (Array, Depth-First Search, Matrix)
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130) (Array, Depth-First Search, Matrix)
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200) (Array, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](14-do-thi-bfs-dfs.md#p0417) (Array, Depth-First Search, Matrix)
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463) (Array, Depth-First Search, Matrix)

---

## <a id="p0495"></a>495. Teemo Attacking

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/teemo-attacking/) · [Lời giải 4 ngôn ngữ](../../easy/0495-teemo-attacking/) · **[▶ Xem hoạt hình](../../easy/0495-teemo-attacking/animation.html)**

### Bài toán hỏi gì

Mỗi đòn tấn công tại thời điểm `t` (các thời điểm tăng dần) làm mục tiêu trúng độc trong `duration` giây, và một đòn mới **đặt lại** đồng hồ độc. Tính tổng số giây mục tiêu bị trúng độc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findPoisonedDuration(timeSeries: int[], duration: int) → int`

```text
timeSeries = [1, 4], duration = 2
→ 4

timeSeries = [1, 2], duration = 2
→ 3

timeSeries = [5], duration = 10
→ 10
```

### Giải thích ví dụ

Đòn ở giây 1 gây độc trong các giây 1 và 2, đòn ở giây 4 gây độc trong các giây 4 và 5, tổng 4 giây. Ở ví dụ thứ hai, đòn ở giây 2 đến khi độc cũ chưa hết và tính lại từ đầu, nên chỉ có các giây 1, 2, 3 bị trúng độc.

### Giới hạn

- `1 ≤ timeSeries.length ≤ 10⁴`
- `0 ≤ timeSeries[i], duration ≤ 10⁷`
- `timeSeries` được sắp xếp không giảm

### Cách nghĩ

- **Ngây thơ:** đánh dấu từng giây bị trúng độc vào một tập hợp rồi đếm. Thời gian và `duration` có thể tới 10⁷, nên tốn bộ nhớ và thời gian vô ích.
- **Nhìn theo khoảng:** đòn thứ `i` tạo khoảng `[t[i], t[i] + duration)`. Đáp án là độ dài **hợp** của các khoảng này. Vì các khoảng đã sắp theo điểm đầu và có cùng độ dài, ta không cần thuật toán gộp khoảng tổng quát.
- **Câu hỏi mở khóa:** *đòn `i` đóng góp thêm bao nhiêu giây mà không đòn nào khác đã tính?* Chỉ đòn kế tiếp mới có thể cắt ngang nó. Nếu đòn kế tiếp đến sau ít nhất `duration` giây, đòn `i` được tính trọn; nếu đến sớm hơn, chỉ phần trước đòn kế tiếp là mới. Vậy đóng góp là `min(duration, t[i+1] - t[i])`, và đòn cuối luôn được tính trọn `duration`.

### Kiến thức cần có trước

- Khoảng nửa mở và độ dài hợp các khoảng.
- Duyệt cặp phần tử liền kề trong mảng.

### Ý tưởng và sơ đồ

Với `timeSeries = [1, 2, 3, 10]`, `duration = 3`:

```mermaid
flowchart LR
    A["t=1: đòn kế ở t=2<br/>góp min(3, 1) = 1"] --> B["t=2: đòn kế ở t=3<br/>góp min(3, 1) = 1"]
    B --> C["t=3: đòn kế ở t=10<br/>góp min(3, 7) = 3"]
    C --> D["t=10: đòn cuối<br/>góp 3"]
    D --> R(["Tổng = 1 + 1 + 3 + 3 = 8"])
```

Các giây trúng độc là 1, 2, 3, 4, 5 (từ ba đòn đầu chồng lên nhau) và 10, 11, 12: đúng 8 giây.

### Các bước giải

1. Nếu không có đòn nào, trả về 0.
2. Với mỗi cặp đòn liền kề, cộng `min(duration, t[i+1] - t[i])`.
3. Cộng thêm `duration` cho đòn cuối và trả về.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tính độ dài hợp các khoảng đã sắp xếp: mỗi khoảng chỉ góp **phần không bị khoảng sau che**.
- Đừng mô phỏng từng đơn vị thời gian khi có thể tính theo khoảng.
- Cẩn thận ranh giới: khoảng `[t, t + duration)` có đúng `duration` giây, nên hai đòn cách nhau đúng `duration` không chồng nhau.

### Bài nâng cao gợi ý

- [56. Merge Intervals](#p0056): gộp các khoảng chồng nhau trong trường hợp tổng quát.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): bỏ ít khoảng nhất để không còn chồng lấn, tham lam theo điểm cuối.
- [57. Insert Interval](#p0057): chèn một khoảng mới vào danh sách đã sắp và gộp lại.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Simulation)

---

## <a id="p0498"></a>498. Diagonal Traverse

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/diagonal-traverse/) · [Lời giải 4 ngôn ngữ](../../medium/0498-diagonal-traverse/) · **[▶ Xem hoạt hình](../../medium/0498-diagonal-traverse/animation.html)**

### Bài toán hỏi gì

Đọc mọi ô của ma trận `m × n` theo các **đường chéo phụ** (từ dưới trái lên trên phải), xen kẽ chiều: đường chéo đầu đi lên, đường chéo sau đi xuống, rồi lại đi lên... và trả về một danh sách phẳng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findDiagonalOrder(mat: int[][]) → int[]`

```text
mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
→ [1, 2, 4, 7, 5, 3, 6, 8, 9]

mat = [[1, 2], [3, 4]]
→ [1, 2, 3, 4]

mat = [[7]]
→ [7]
```

### Giải thích ví dụ

Các đường chéo lần lượt là `1`; rồi `2, 4` đi xuống; `7, 5, 3` đi lên; `6, 8` đi xuống; và cuối cùng `9`. Nối lại được `[1, 2, 4, 7, 5, 3, 6, 8, 9]`.

### Giới hạn

- `m = mat.length`
- `n = mat[i].length`
- `1 ≤ m, n ≤ 10⁴`
- `1 ≤ m * n ≤ 10⁴`
- `-10⁵ ≤ mat[i][j] ≤ 10⁵`

### Cách nghĩ

- **Mô phỏng trực tiếp:** đi từng bước theo hướng lên phải hoặc xuống trái, khi chạm biên thì "bật" sang đường chéo kế tiếp. Làm được, nhưng các luật bật ở 4 cạnh và 4 góc rất dễ sai (chạm góc trên phải thì đi xuống hay sang phải?).
- **Câu hỏi mở khóa:** *các ô trên cùng một đường chéo phụ có chung điều gì?* Chúng có cùng **tổng `r + c = d`**. Có đúng `m + n - 1` đường chéo, `d` từ 0 tới `m + n - 2`.
- Thứ tự đọc chỉ phụ thuộc tính chẵn lẻ của `d`: `d` chẵn đọc **lên** (hàng giảm), `d` lẻ đọc **xuống** (hàng tăng).
- Việc còn lại là tìm **khoảng hàng hợp lệ** trên đường chéo `d`: hàng `r` phải thỏa `0 ≤ r < m` và cột `d - r` phải thỏa `0 ≤ d - r < n`. Đi lên thì bắt đầu ở `r = min(d, m - 1)`; đi xuống thì làm đối xứng với cột. Không còn luật bật biên nào.

### Kiến thức cần có trước

- Chỉ số hàng/cột trong ma trận và các bất biến của đường chéo (`r + c` không đổi trên đường chéo phụ, `r - c` không đổi trên đường chéo chính).
- Duyệt ma trận theo thứ tự đặc biệt (xem [54. Spiral Matrix](#p0054)).

### Ý tưởng và sơ đồ

Ma trận 3 × 3 với giá trị 1..9, nhóm theo `d = r + c`:

```mermaid
flowchart LR
    D0["d=0 (lên)<br/>1"] --> D1["d=1 (xuống)<br/>2, 4"]
    D1 --> D2["d=2 (lên)<br/>7, 5, 3"]
    D2 --> D3["d=3 (xuống)<br/>6, 8"]
    D3 --> D4["d=4 (lên)<br/>9"]
    D4 --> R(["1,2,4,7,5,3,6,8,9"])
```

Cách xác định điểm bắt đầu và điểm dừng trên một đường chéo:

```mermaid
flowchart TD
    S["Đường chéo d"] --> Q{"d chẵn?"}
    Q -- "Có: đi lên" --> U["r = min(d, m - 1)<br/>lặp khi r ≥ 0 và d - r < n<br/>lấy mat[r][d - r], r -= 1"]
    Q -- "Không: đi xuống" --> W["c = min(d, n - 1)<br/>lặp khi c ≥ 0 và d - c < m<br/>lấy mat[d - c][c], c -= 1"]
```

### Các bước giải

1. Với `d` từ 0 tới `m + n - 2`:
   1. Nếu `d` chẵn: `r` chạy từ `min(d, m - 1)` giảm dần, khi `r ≥ 0` và `d - r < n`; thêm `mat[r][d - r]`.
   2. Nếu `d` lẻ: `c` chạy từ `min(d, n - 1)` giảm dần, khi `c ≥ 0` và `d - c < m`; thêm `mat[d - c][c]`.
2. Trả về danh sách.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô được đọc đúng một lần.
- **Bộ nhớ:** O(1) ngoài kết quả.

### Sau bài này bạn nên biết

- Đường chéo phụ được nhận diện bằng `r + c`, đường chéo chính bằng `r - c`: biến "đi theo đường chéo" thành "duyệt theo nhóm".
- Thay vì mô phỏng va chạm biên, hãy **tính trực tiếp khoảng hợp lệ** của mỗi nhóm.
- Thử với ma trận một hàng, một cột để bắt lỗi chỉ số.

### Bài nâng cao gợi ý

- [54. Spiral Matrix](#p0054): duyệt xoắn ốc, một kiểu thứ tự đặc biệt khác trên ma trận.
- [1424. Diagonal Traverse II](#p1424): các hàng dài khác nhau, gom theo `r + c` bằng bảng băm hoặc BFS.
- [48. Rotate Image](#p0048): xoay ma trận bằng các phép đối xứng theo đường chéo.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)
- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Matrix, Simulation)

---

## <a id="p0529"></a>529. Minesweeper

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minesweeper/) · [Lời giải 4 ngôn ngữ](../../medium/0529-minesweeper/) · **[▶ Xem hoạt hình](../../medium/0529-minesweeper/animation.html)**

### Bài toán hỏi gì

Cho bàn cờ dò mìn đang chơi dở (`M` là mìn chưa lộ, `E` là ô trống chưa mở, `B` là ô trống đã mở không có mìn xung quanh, chữ số là ô đã mở kèm số mìn kề, `X` là mìn đã lộ) và vị trí một cú nhấp. Trả về bàn cờ sau cú nhấp đó theo luật chơi quen thuộc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `updateBoard(board: string[][], click: int[]) → string[][]`

```text
board = [["E", "E", "E", "E", "E"],
         ["E", "E", "M", "E", "E"],
         ["E", "E", "E", "E", "E"],
         ["E", "E", "E", "E", "E"]]
click = [3, 0]
→ [["B", "1", "E", "1", "B"],
   ["B", "1", "M", "1", "B"],
   ["B", "1", "1", "1", "B"],
   ["B", "B", "B", "B", "B"]]

board = [["B", "1", "E", "1", "B"],
         ["B", "1", "M", "1", "B"],
         ["B", "1", "1", "1", "B"],
         ["B", "B", "B", "B", "B"]]
click = [1, 2]
→ [["B", "1", "E", "1", "B"],
   ["B", "1", "X", "1", "B"],
   ["B", "1", "1", "1", "B"],
   ["B", "B", "B", "B", "B"]]

board = [["M"]], click = [0, 0]
→ [["X"]]
```

### Giải thích ví dụ

Ô được nhấp ở góc dưới trái không kề mìn nên thành `B` và mở lan sang các ô kề. Tám ô bao quanh quả mìn ở hàng 1, cột 2 đều kề đúng một mìn; bảy ô trong số đó được mở và mang số `1`. Riêng ô ngay trên quả mìn vẫn là `E`, vì xung quanh nó chỉ có mìn và các ô số, mà ô số thì không mở lan tiếp.

### Giới hạn

- `m = board.length`
- `n = board[i].length`
- `1 ≤ m, n ≤ 50`
- `board[i][j]` là `'M'`, `'E'`, `'B'` hoặc một chữ số từ `'1'` đến `'8'`
- `click.length = 2`
- `0 ≤ click_r < m`
- `0 ≤ click_c < n`
- `board[click_r][click_c]` là `'M'` hoặc `'E'`

### Cách nghĩ

- **Hai trường hợp ở ô được nhấp:**
  - Ô là mìn: đổi thành `X`, xong.
  - Ô trống chưa mở: phải "mở lan" theo luật.
- **Luật mở lan:** một ô được mở sẽ đếm số mìn trong 8 ô xung quanh.
  - Nếu có mìn: ghi chữ số, và **dừng lan** tại đây.
  - Nếu không có: ghi `B` và mở tiếp mọi ô `E` xung quanh.
- Câu hỏi mở khóa: *"Đây là bài toán gì trên lưới?"* Đó là **loang** (flood fill) với 8 hướng, giống tìm thành phần liên thông ở [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200), chỉ khác ở chỗ các ô có số là **biên** chặn đường loang.
- BFS hay DFS đều được. BFS bằng hàng đợi tránh tràn ngăn xếp đệ quy trên bàn cờ lớn.
- **Tránh thăm lại:** đánh dấu ô là `B` **ngay khi đưa vào hàng đợi**. Khi lấy ra, nếu nó có mìn kề thì ghi đè bằng chữ số. Việc đếm mìn chỉ nhìn ô `M`, nên dấu `B` tạm thời không làm sai kết quả.

### Kiến thức cần có trước

- Duyệt lưới với các hướng lân cận và kiểm tra biên.
- BFS bằng hàng đợi, loang trên lưới: [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130), [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200).

### Ý tưởng và sơ đồ

Xử lý một ô lấy ra từ hàng đợi:

```mermaid
flowchart TD
    C["Nhấp vào (r, c)"] --> M{"Là mìn 'M'?"}
    M -- "Có" --> X(["Đổi thành 'X', trả về"])
    M -- "Không" --> Q["Đánh dấu 'B', đưa vào hàng đợi"]
    Q --> P["Lấy ô (i, j) ra"]
    P --> K{"Đếm mìn trong 8 ô kề"}
    K -- "> 0" --> D["Ghi chữ số, không lan tiếp"]
    K -- "= 0" --> N["Mỗi ô kề còn 'E':<br/>đánh dấu 'B', đưa vào hàng đợi"]
    D --> P
    N --> P
```

Ví dụ nhỏ: nhấp vào góc trái dưới của bàn 4 × 5 có một mìn ở hàng 1, cột 2. Vùng trống lan ra, dừng ở vòng các ô số bao quanh mìn:

```mermaid
flowchart LR
    A["Ô nhấp (3, 0)<br/>0 mìn kề → 'B'"] --> B["Lan ra các ô kề<br/>xa mìn → 'B'"]
    B --> C["Các ô sát mìn<br/>1 mìn kề → '1', dừng"]
    C --> D(["Mìn và ô (0, 2) phía sau<br/>vẫn chưa mở"])
```

### Các bước giải

1. Nếu ô nhấp là `M`, đổi thành `X` và trả về bàn cờ.
2. Ngược lại, đánh dấu ô đó `B` và đưa vào hàng đợi.
3. Lặp khi hàng đợi chưa rỗng: lấy ô ra, đếm `M` trong các ô kề nằm trong bàn cờ.
4. Có mìn: ghi chữ số. Không có mìn: mọi ô kề đang là `E` được đổi thành `B` và đưa vào hàng đợi.
5. Trả về bàn cờ.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô vào hàng đợi tối đa một lần và xét 8 ô kề.
- **Bộ nhớ:** O(m · n) cho hàng đợi trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- **Loang có điều kiện dừng:** mẫu flood fill có thể có "ô biên" vẫn được thăm nhưng không lan tiếp.
- **Đánh dấu khi đưa vào hàng đợi**, không phải khi lấy ra, để mỗi ô vào hàng đợi đúng một lần.
- Duyệt 8 hướng bằng hai vòng lặp `di, dj` trong `[-1, 1]`, bỏ trường hợp `(0, 0)`.
- Đọc kỹ luật: ô số **không** lan, còn ô mìn chưa lộ không bao giờ bị mở bởi việc lan.

### Bài nâng cao gợi ý

- [733. Flood Fill](#p0733): phiên bản loang cơ bản nhất, 4 hướng.
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): đếm thành phần liên thông bằng loang.
- [419. Battleships in a Board](#p0419): một bài khác về đọc và phân tích bàn cờ ký tự.
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130): loang từ biên để quyết định vùng nào bị lật.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](14-do-thi-bfs-dfs.md#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [695. Max Area of Island](14-do-thi-bfs-dfs.md#p0695) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0566"></a>566. Reshape the Matrix

**Độ khó:** Dễ · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/reshape-the-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/0566-reshape-the-matrix/) · **[▶ Xem hoạt hình](../../easy/0566-reshape-the-matrix/animation.html)**

### Bài toán hỏi gì

Cho ma trận `m x n` và kích thước mới `r x c`. Xếp lại các phần tử theo đúng thứ tự đọc từng hàng vào ma trận mới. Nếu số phần tử không khớp (`m·n ≠ r·c`) thì trả về ma trận cũ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `matrixReshape(mat: int[][], r: int, c: int) → int[][]`

```text
mat = [[1, 2], [3, 4]], r = 1, c = 4
→ [[1, 2, 3, 4]]

mat = [[1, 2], [3, 4]], r = 2, c = 4
→ [[1, 2], [3, 4]]

mat = [[1, 2, 3, 4, 5, 6]], r = 3, c = 2
→ [[1, 2], [3, 4], [5, 6]]
```

### Giải thích ví dụ

Ma trận cũ có 4 phần tử, bằng `1 · 4`, nên đổi được. Đọc từng hàng thu được 1, 2, 3, 4, xếp vào một hàng duy nhất thành `[[1, 2, 3, 4]]`. Ở ví dụ thứ hai, kích thước `2 x 4` cần 8 phần tử nên ma trận cũ được giữ nguyên.

### Giới hạn

- `m = mat.length`
- `n = mat[i].length`
- `1 ≤ m, n ≤ 100`
- `-1000 ≤ mat[i][j] ≤ 1000`
- `1 ≤ r, c ≤ 300`

### Cách nghĩ

- **Cách trực quan:** trải phẳng ma trận thành một mảng một chiều, rồi cắt mảng đó thành `r` hàng, mỗi hàng `c` phần tử. Đúng, nhưng tốn thêm một mảng trung gian.
- **Câu hỏi then chốt:** mảng một chiều đó có thật sự cần tồn tại không? Không. Ta chỉ cần biết phần tử **thứ `k`** (đếm theo thứ tự đọc hàng) nằm ở đâu:
  - trong ma trận cũ: hàng `k / n`, cột `k % n`;
  - trong ma trận mới: hàng `k / c`, cột `k % c`.
- Một vòng lặp theo `k` là chép xong. Chỉ số `k` đóng vai trò "mảng phẳng ảo".
- Đây là cùng một phép ánh xạ chỉ số dùng khi tìm nhị phân trên ma trận đã sắp xếp ([74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074)).

### Kiến thức cần có trước

- Ma trận lưu theo hàng (row-major order).
- Phép chia nguyên và chia lấy dư.

### Ý tưởng và sơ đồ

Đổi `[[1, 2, 3, 4, 5, 6]]` (1 x 6) thành 3 x 2:

```mermaid
flowchart LR
    K0["k = 0: (0,0) → (0,0)"] --> K1["k = 1: (0,1) → (0,1)"]
    K1 --> K2["k = 2: (0,2) → (1,0)"]
    K2 --> K3["k = 3: (0,3) → (1,1)"]
    K3 --> K4["k = 4: (0,4) → (2,0)"]
    K4 --> K5["k = 5: (0,5) → (2,1)"]
    K5 --> R(["[[1,2],[3,4],[5,6]]"])
```

Mỗi ô ghi "vị trí cũ → vị trí mới": vị trí cũ tính với `n = 6`, vị trí mới tính với `c = 2`.

### Các bước giải

1. Nếu `m·n ≠ r·c`, trả về `mat`.
2. Tạo ma trận kết quả `r x c`.
3. Với `k` từ 0 đến `m·n - 1`: `result[k / c][k % c] = mat[k / n][k % n]` (chia nguyên).
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi phần tử chép một lần.
- **Bộ nhớ:** O(m·n) cho ma trận kết quả (không tính thêm mảng trung gian nào).

### Sau bài này bạn nên biết

- Ánh xạ **chỉ số phẳng ↔ (hàng, cột)**: `k → (k / số cột, k % số cột)`. Rất hay dùng với ma trận và lưới.
- Kiểm tra điều kiện "không thể" trước tiên để thoát sớm.
- Trong JavaScript phải dùng `Math.floor` cho phép chia nguyên.

### Bài nâng cao gợi ý

- [74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074): tìm nhị phân trên ma trận bằng đúng phép ánh xạ chỉ số này.
- [48. Rotate Image](#p0048): xoay ma trận tại chỗ, luyện tư duy về tọa độ trước và sau biến đổi.
- [54. Spiral Matrix](#p0054): duyệt ma trận theo xoắn ốc, một kiểu thứ tự đọc khác.
- [867. Transpose Matrix](#p0867): chuyển vị, phép biến đổi hình dạng ma trận đơn giản nhất.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)
- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Matrix, Simulation)

---

## <a id="p0661"></a>661. Image Smoother

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/image-smoother/) · [Lời giải 4 ngôn ngữ](../../easy/0661-image-smoother/) · **[▶ Xem hoạt hình](../../easy/0661-image-smoother/animation.html)**

### Bài toán hỏi gì

Làm mịn một ảnh xám: mỗi ô được thay bằng trung bình (làm tròn xuống) của chính nó và các ô kề xung quanh (tối đa 8 ô) còn nằm trong ảnh.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `imageSmoother(img: int[][]) → int[][]`

```text
img = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]
→ [[0, 0, 0], [0, 0, 0], [0, 0, 0]]

img = [[100, 200, 100], [200, 50, 200], [100, 200, 100]]
→ [[137, 141, 137], [141, 138, 141], [137, 141, 137]]

img = [[7]]
→ [[7]]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, ô góc trên trái lấy trung bình 4 ô: `(100 + 200 + 200 + 50) / 4 = 137.5`, làm tròn xuống `137`. Ô giữa cạnh trên có 6 ô, tổng 850, cho `141`. Ô chính giữa có đủ 9 ô, tổng 1250, cho `138`.

### Giới hạn

- `m = img.length`
- `n = img[i].length`
- `1 ≤ m, n ≤ 200`
- `0 ≤ img[i][j] ≤ 255`

### Cách nghĩ

- **Trực tiếp:** với mỗi ô, cộng khối 3 × 3 quanh nó. Mỗi ô tốn tối đa 9 phép cộng, tổng O(m · n), đã là tối ưu về bậc. Khó khăn thật sự nằm ở **biên** và ở **cách cập nhật**.
- **Biên:** thay vì viết `if` cho 8 hướng, hãy **kẹp** (clamp) khoảng hàng thành `[max(0, i-1), min(m-1, i+1)]` và khoảng cột tương tự. Số ô trong khối tự động đúng: 4 ở góc, 6 ở cạnh, 9 ở giữa (ít hơn nếu ảnh chỉ có một hàng hoặc một cột).
- **Cập nhật:** nếu ghi đè trực tiếp lên ảnh gốc, các ô sau sẽ dùng giá trị đã làm mịn của ô trước, sai. Ghi vào **lưới mới** (hoặc mã hoá cả giá trị cũ và mới trong một số nếu muốn O(1) bộ nhớ, vì giá trị chỉ tới 255).
- Khi ảnh lớn và khối lớn (k × k thay vì 3 × 3), nên dùng **tổng tiền tố 2 chiều** để mỗi ô O(1); ở đây khối nhỏ nên không cần.

### Kiến thức cần có trước

- Duyệt mảng hai chiều, chỉ số hàng/cột.
- Chia nguyên làm tròn xuống với số không âm.
- Tuỳ chọn: tổng tiền tố hai chiều ([304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304)).

### Ý tưởng và sơ đồ

Số ô được tính trung bình phụ thuộc vị trí:

```mermaid
flowchart TD
    C["Ô (i, j)"] --> R["Hàng: từ max(0, i-1) đến min(m-1, i+1)"]
    C --> K["Cột: từ max(0, j-1) đến min(n-1, j+1)"]
    R --> S["Cộng các ô trong khối, đếm số ô"]
    K --> S
    S --> O(["out[i][j] = tổng / số ô"])
```

Ví dụ ảnh `[[100, 200, 100], [200, 50, 200], [100, 200, 100]]`:

```mermaid
flowchart LR
    A["Góc (0,0): 4 ô<br/>100+200+200+50 = 550<br/>550 / 4 = 137"] --> B["Cạnh (0,1): 6 ô<br/>850 / 6 = 141"]
    B --> D["Giữa (1,1): 9 ô<br/>1250 / 9 = 138"]
```

### Các bước giải

1. Tạo lưới kết quả cùng kích thước.
2. Với mỗi ô `(i, j)`, duyệt các hàng và cột đã kẹp biên, cộng giá trị và đếm số ô.
3. Ghi `tổng / số ô` (chia nguyên) vào lưới kết quả.
4. Trả về lưới kết quả.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô xét tối đa 9 ô.
- **Bộ nhớ:** O(m · n) cho lưới kết quả, O(1) phụ trợ.

### Sau bài này bạn nên biết

- **Kẹp biên** bằng `max`/`min` gọn và ít lỗi hơn liệt kê từng hướng.
- Bài cập nhật đồng thời cả lưới thì không được ghi đè dữ liệu còn cần đọc: dùng lưới phụ hoặc mã hoá hai trạng thái trong một ô.
- Khi khối lân cận to ra, chuyển sang tổng tiền tố 2 chiều.

### Bài nâng cao gợi ý

- [289. Game of Life](#p0289): cập nhật đồng thời dựa trên 8 ô kề, luyện kỹ thuật mã hoá trạng thái tại chỗ.
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tổng tiền tố 2 chiều, trả lời tổng một hình chữ nhật trong O(1).
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314): tổng khối k × k quanh mỗi ô, đúng chỗ dùng tổng tiền tố.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p0674"></a>674. Longest Continuous Increasing Subsequence

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-continuous-increasing-subsequence/) · [Lời giải 4 ngôn ngữ](../../easy/0674-longest-continuous-increasing-subsequence/) · **[▶ Xem hoạt hình](../../easy/0674-longest-continuous-increasing-subsequence/animation.html)**

### Bài toán hỏi gì

Tìm độ dài của đoạn **liên tiếp** dài nhất trong mảng mà các phần tử tăng ngặt từ trái sang phải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findLengthOfLCIS(nums: int[]) → int`

```text
nums = [1, 3, 5, 4, 7]
→ 3

nums = [2, 2, 2, 2, 2]
→ 1

nums = [5]
→ 1
```

### Giải thích ví dụ

Đoạn đầu `[1, 3, 5]` tăng ngặt và dài 3. Đến số 4 thì bị giảm nên đoạn mới bắt đầu, `[4, 7]` chỉ dài 2. Dãy `1, 3, 5, 7` không được tính vì không liên tiếp.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-10⁹ ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi điểm bắt đầu, đi sang phải cho tới khi dãy hết tăng. Trường hợp xấu (mảng tăng dần) mất O(n²).
- **Quan sát:** một đoạn tăng ngặt chỉ bị **gãy** tại vị trí mà phần tử không lớn hơn phần tử ngay trước nó. Mọi đoạn tăng tối đại nằm giữa hai điểm gãy liên tiếp, và chúng không chồng lên nhau.
- Vậy đi một lượt, giữ `run` = độ dài đoạn tăng **kết thúc tại vị trí hiện tại**: nếu bước đi lên thì `run + 1`, còn không thì bắt đầu lại từ 1. Đây là một DP một chiều rất nhỏ, chỉ cần nhớ giá trị trước.
- Khác với [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): ở đây là **đoạn con liên tiếp**, không phải dãy con được bỏ phần tử, nên không cần xét mọi `j < i`.

### Kiến thức cần có trước

- Duyệt mảng một lượt và so sánh phần tử kề nhau.
- Phân biệt "đoạn con" (subarray, liên tiếp) và "dãy con" (subsequence, có thể bỏ phần tử).

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 5, 4, 7]`:

```mermaid
flowchart LR
    A["1<br/>run = 1"] --> B["3 > 1<br/>run = 2"]
    B --> C["5 > 3<br/>run = 3, best = 3"]
    C --> D["4 ≤ 5: gãy<br/>run = 1"]
    D --> E["7 > 4<br/>run = 2"]
    E --> R(["best = 3"])
```

Quy tắc tại mỗi bước:

```mermaid
flowchart TD
    X["Phần tử nums[i]"] --> Q{"i > 0 và nums[i-1] < nums[i]?"}
    Q -- "Có" --> I["run = run + 1"]
    Q -- "Không" --> S["run = 1"]
    I --> B["best = max(best, run)"]
    S --> B
```

### Các bước giải

1. Đặt `best = 0`, `run = 0`.
2. Duyệt từng phần tử: nếu lớn hơn phần tử trước thì `run += 1`, ngược lại `run = 1`.
3. Cập nhật `best = max(best, run)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"độ dài đoạn kết thúc tại i"**: chỉ phụ thuộc vào vị trí `i - 1`, nên DP rút gọn còn một biến.
- "Tăng ngặt" nghĩa là hai phần tử bằng nhau làm gãy đoạn.
- Đọc kỹ đề để phân biệt đoạn liên tiếp và dãy con; hai bài trông giống nhau nhưng lời giải khác hẳn.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): phiên bản dãy con, cần DP O(n²) hoặc O(n log n).
- [673. Number of Longest Increasing Subsequence](10-quy-hoach-dong.md#p0673): đếm số dãy con tăng dài nhất.
- [978. Longest Turbulent Subarray](03-cua-so-truot.md#p0978): đoạn liên tiếp với điều kiện xen kẽ lên xuống, cùng mẫu "đoạn kết thúc tại i".
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): một bài khác dùng mẫu "kết thúc tại i" (thuật toán Kadane).

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p0715"></a>715. Range Module

**Độ khó:** Khó · **Tag:** Design, Segment Tree, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/range-module/) · [Lời giải 4 ngôn ngữ](../../hard/0715-range-module/) · **[▶ Xem hoạt hình](../../hard/0715-range-module/animation.html)**

### Bài toán hỏi gì

Thiết kế một cấu trúc theo dõi một tập số thực thông qua các khoảng nửa mở `[l, r)`: `addRange` bắt đầu theo dõi cả khoảng, `removeRange` thôi theo dõi cả khoảng, còn `queryRange` hỏi xem **mọi** số trong `[l, r)` có đang được theo dõi hay không.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
RangeModule()
addRange(left: int, right: int)
queryRange(left: int, right: int) → bool
removeRange(left: int, right: int)
```

Ví dụ, các lệnh được gọi lần lượt:

```text
RangeModule()
addRange(10, 20)
removeRange(14, 16)
queryRange(10, 14) → true
queryRange(13, 15) → false
queryRange(16, 17) → true
```

### Giải thích ví dụ

Sau hai lệnh đầu, các khoảng đang theo dõi là `[10, 14)` và `[16, 20)`. `queryRange(10, 14)` nằm trọn trong khoảng đầu nên cho `true`. `queryRange(13, 15)` hỏi cả phần từ 14 đến 15 đã bị bỏ nên cho `false`. `queryRange(16, 17)` cho `true` vì lệnh xóa không đụng đến số 16.

### Giới hạn

- `1 ≤ left < right ≤ 10⁹`
- Có tối đa `10⁴` lệnh gọi `addRange`, `queryRange` và `removeRange`

### Cách nghĩ

- **Ngây thơ:** đánh dấu từng số nguyên trong một mảng hay tập hợp. Toạ độ tới `10^9` và mỗi khoảng có thể dài cả tỉ: không khả thi.
- **Đổi góc nhìn:** tập được theo dõi luôn là **hợp của một số khoảng**. Câu hỏi là: lưu hợp ấy ở dạng nào để ba thao tác đều dễ? Câu trả lời là **dạng chuẩn**: danh sách các khoảng **rời nhau, không chạm nhau**, sắp theo đầu trái. Hai khoảng chạm nhau như `[1, 5)` và `[5, 10)` phải gộp thành `[1, 10)`.
- **Vì sao dạng chuẩn giúp truy vấn:** nếu các khoảng đã gộp hết, thì `[l, r)` được phủ kín **khi và chỉ khi một khoảng duy nhất** phủ nó. Ứng viên duy nhất là khoảng cuối cùng bắt đầu ở `≤ l`. Một lần tìm kiếm nhị phân là đủ.
- **Vì sao dạng chuẩn giúp thêm và xóa:** các khoảng bị `[l, r)` "đụng tới" luôn nằm **liền nhau** trong danh sách đã sắp. Vì các khoảng rời nhau nên cả đầu trái lẫn đầu phải đều tăng dần, và hai lần tìm kiếm nhị phân cho ra biên `i … j-1` của khối đó. Thêm thì thay cả khối bằng một khoảng gộp; xóa thì thay cả khối bằng tối đa hai mẩu thừa ở hai đầu.
- **Chỗ tinh tế:** điều kiện "đụng tới" khác nhau giữa thêm và xóa. Khi thêm, khoảng **chạm** cũng phải gộp (`end >= l`, `start <= r`). Khi xóa, chỉ khoảng **giao thật sự** mới bị cắt (`end > l`, `start < r`).
- Cây phân đoạn động (segment tree) cũng giải được bài này với mọi thao tác O(log C); danh sách khoảng đã sắp đơn giản hơn nhiều và đủ nhanh.

### Kiến thức cần có trước

- Gộp khoảng: [56. Merge Intervals](#p0056) và chèn khoảng: [57. Insert Interval](#p0057).
- Tìm kiếm nhị phân "vị trí đầu tiên thỏa điều kiện" ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)), phân biệt `bisect_left` và `bisect_right`.
- Quy ước khoảng nửa mở `[l, r)`.

### Ý tưởng và sơ đồ

Một chuỗi thao tác và trạng thái danh sách khoảng sau mỗi bước:

```mermaid
flowchart TD
    A["addRange(10, 20)<br/>[10, 20)"] --> B["removeRange(14, 16)<br/>[10, 14) [16, 20)"]
    B --> C["queryRange(10, 14) → true<br/>khoảng [10, 14) phủ kín"]
    C --> D["queryRange(13, 15) → false<br/>số 14 không được theo dõi"]
    D --> E["addRange(12, 17)<br/>gộp cả khối → [10, 20)"]
```

Ba thao tác đều bắt đầu bằng việc tìm một khối liền nhau, chỉ khác điều kiện biên:

```mermaid
flowchart LR
    OP{"Thao tác?"} -- "add [l, r)" --> AD["khối: end >= l và start <= r<br/>thay bằng một khoảng<br/>[min(l, đầu khối), max(r, cuối khối))"]
    OP -- "remove [l, r)" --> RM["khối: end > l và start < r<br/>giữ lại mẩu trái [đầu khối, l)<br/>và mẩu phải [r, cuối khối) nếu có"]
    OP -- "query [l, r)" --> QR["i = khoảng cuối có start <= l<br/>trả ends[i] >= r"]
```

Lời giải giữ hai danh sách song song `starts` và `ends` để tìm kiếm nhị phân trên từng danh sách một cách trực tiếp.

### Các bước giải

1. Giữ `starts`, `ends` đã sắp, mô tả các khoảng rời nhau và không chạm nhau.
2. `addRange(l, r)`: `i` = chỉ số đầu tiên có `end >= l`, `j` = chỉ số đầu tiên có `start > r`. Nếu `i < j`, mở rộng `l = min(l, starts[i])`, `r = max(r, ends[j-1])`. Thay khối `i … j-1` bằng `[l, r)`.
3. `removeRange(l, r)`: `i` = đầu tiên có `end > l`, `j` = đầu tiên có `start >= r`. Nếu khối rỗng thì thôi. Thay khối bằng `[starts[i], l)` (nếu `starts[i] < l`) và `[r, ends[j-1])` (nếu `ends[j-1] > r`).
4. `queryRange(l, r)`: `i` = chỉ số cuối có `start <= l`; trả `i >= 0 và ends[i] >= r`.

### Độ phức tạp

- **Thời gian:** tìm kiếm O(log n); thay một khối trong mảng tốn O(n) trường hợp xấu nhất. Dùng cây cân bằng (ordered map) thì mỗi khoảng bị xóa tốn O(log n), tính khấu hao O(log n) mỗi thao tác, vì mỗi khoảng chỉ được tạo và xóa một lần.
- **Bộ nhớ:** O(n) cho các khoảng.

### Sau bài này bạn nên biết

- **Giữ dữ liệu ở dạng chuẩn** (rời nhau, đã gộp, đã sắp) làm mọi truy vấn đơn giản đi: "phủ kín" trở thành "một khoảng phủ".
- Với tập khoảng rời nhau đã sắp, các khoảng giao với một đoạn cho trước luôn là **một khối liền nhau**, tìm bằng hai lần tìm kiếm nhị phân.
- Phân biệt "chạm" và "giao" với khoảng nửa mở: thêm thì gộp cả khi chạm, xóa thì chỉ cắt khi giao.
- Khi xóa, nhớ giữ lại hai mẩu thừa; quên mẩu bên phải là lỗi hay gặp.

### Bài nâng cao gợi ý

- [352. Data Stream as Disjoint Intervals](#p0352): cũng duy trì tập khoảng rời nhau, thêm từng số một.
- [729. My Calendar I](#p0729): tập khoảng rời nhau, chỉ cần kiểm tra hai hàng xóm khi thêm.
- [699. Falling Squares](18-mang-cong-don-va-cay-fenwick.md#p0699): cập nhật và truy vấn trên các khoảng, hợp với cây phân đoạn có nén toạ độ.
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732): đếm độ chồng lấn lớn nhất, quét đường hoặc cây phân đoạn động.

### Bài liên quan (cùng tag)

- [729. My Calendar I](#p0729) (Design, Ordered Set, Segment Tree)
- [731. My Calendar II](#p0731) (Design, Ordered Set, Segment Tree)
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732) (Design, Ordered Set, Segment Tree)
- [2276. Count Integers in Intervals](#p2276) (Design, Ordered Set, Segment Tree)
- [2424. Longest Uploaded Prefix](15-thiet-ke-cau-truc-du-lieu.md#p2424) (Design, Ordered Set, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Ordered Set, Segment Tree)

---

## <a id="p0729"></a>729. My Calendar I

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Design, Segment Tree, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/my-calendar-i/) · [Lời giải 4 ngôn ngữ](../../medium/0729-my-calendar-i/) · **[▶ Xem hoạt hình](../../medium/0729-my-calendar-i/animation.html)**

### Bài toán hỏi gì

Thiết kế một lịch nhận lần lượt các lượt đặt chỗ dạng nửa mở `[start, end)`. Một lượt chỉ được nhận nếu nó không trùng bất kỳ thời điểm nào với các lượt đã nhận trước đó; `book` trả về có nhận hay không.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MyCalendar()
book(startTime: int, endTime: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MyCalendar()
book(10, 20) → true
book(15, 25) → false
book(20, 30) → true
```

### Giải thích ví dụ

Lượt `[15, 25)` trùng với `[10, 20)` ở phần từ 15 đến 20 nên bị từ chối. Lượt `[20, 30)` được nhận vì `[10, 20)` không bao gồm thời điểm 20, và lượt `[15, 25)` đã bị từ chối nên không chiếm chỗ.

### Giới hạn

- `0 ≤ startTime < endTime ≤ 10⁹`
- Có tối đa `1000` lệnh gọi `book`

### Cách nghĩ

- **Ngây thơ:** so lượt mới với **mọi** lượt đã nhận. Hai khoảng `[a, b)` và `[s, e)` giao nhau khi `a < e` và `s < b`. Mỗi lần O(n), tổng O(n²); với 1000 lượt gọi thì vẫn chạy được, và đây là một lời giải hợp lệ.
- **Câu hỏi giúp làm tốt hơn:** các lượt đã nhận **không bao giờ chồng nhau**. Vậy nếu sắp chúng theo đầu trái thì đầu phải cũng tăng dần. Lượt mới có thể đụng tới ai? Chỉ có **hai hàng xóm**: lượt cuối cùng bắt đầu không muộn hơn `start`, và lượt đầu tiên bắt đầu sau `start`. Mọi lượt xa hơn bên trái còn kết thúc sớm hơn hàng xóm trái; mọi lượt xa hơn bên phải còn bắt đầu muộn hơn hàng xóm phải.
- Vậy chỉ cần **tìm kiếm nhị phân** vị trí chèn rồi so hai lần. Đây là phiên bản thủ công của một "tập có thứ tự" (ordered set / `TreeMap` với `floorKey` và `ceilingKey`).
- **Khoảng nửa mở** làm hai lượt "chạm nhau" như `[10, 20)` và `[20, 30)` là hợp lệ, nên phải dùng so sánh chặt.

### Kiến thức cần có trước

- Điều kiện giao nhau của hai khoảng nửa mở.
- Tìm kiếm nhị phân vị trí chèn ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)), khác biệt giữa `bisect_left` và `bisect_right`.
- Gộp/chèn khoảng: [56. Merge Intervals](#p0056), [57. Insert Interval](#p0057).

### Ý tưởng và sơ đồ

Các lượt đã nhận `[5, 10)`, `[20, 30)`. Lượt mới `[12, 22)`:

```mermaid
flowchart LR
    P["hàng xóm trái<br/>[5, 10)"] --> N["lượt mới<br/>[12, 22)"] --> Q["hàng xóm phải<br/>[20, 30)"]
    P -. "10 <= 12: không giao" .-> N
    Q -. "20 < 22: giao!" .-> N
```

Quy trình quyết định cho một lượt:

```mermaid
flowchart TD
    S["book(s, e)"] --> I["i = số lượt có start <= s<br/>(tìm kiếm nhị phân)"]
    I --> L{"i > 0 và ends[i-1] > s?"}
    L -- "Có" --> F(["false: hàng xóm trái tràn sang"])
    L -- "Không" --> R{"i < n và starts[i] < e?"}
    R -- "Có" --> F2(["false: hàng xóm phải bắt đầu quá sớm"])
    R -- "Không" --> OK(["chèn vào vị trí i, true"])
```

### Các bước giải

1. Giữ hai danh sách song song `starts`, `ends`, sắp theo đầu trái.
2. `book(s, e)`: tìm `i` = số lượt có `start <= s`.
3. Nếu lượt `i - 1` kết thúc sau `s`, hoặc lượt `i` bắt đầu trước `e`, trả `false`.
4. Ngược lại chèn `(s, e)` vào vị trí `i`, trả `true`.

### Độ phức tạp

- **Thời gian:** O(log n) để tìm; chèn vào mảng tốn O(n). Với cây cân bằng (ordered set) thì cả hai đều O(log n).
- **Bộ nhớ:** O(n) cho các lượt đã nhận.

### Sau bài này bạn nên biết

- Với tập khoảng **rời nhau**, thứ tự theo đầu trái cũng là thứ tự theo đầu phải, nên chỉ cần kiểm tra **hai hàng xóm**.
- Điều kiện giao `a < e và s < b` cho khoảng nửa mở; viết nhầm thành `<=` sẽ từ chối các lượt chỉ chạm nhau.
- Nhận ra một bài "thiết kế" thực chất là bài **tập có thứ tự**: các ngôn ngữ có sẵn `TreeMap` (Java), `SortedList` (Python, thư viện ngoài); khi không có, tìm kiếm nhị phân trên mảng đã sắp là đủ dùng.

### Bài nâng cao gợi ý

- [731. My Calendar II](#p0731): cho phép trùng tối đa hai lớp, cần nhớ thêm các đoạn đã bị đặt hai lần.
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732): đếm độ chồng lấn lớn nhất, kỹ thuật quét đường.
- [715. Range Module](#p0715): thêm, xóa và truy vấn trên tập khoảng rời nhau.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): chọn nhiều khoảng rời nhau nhất, tham lam theo đầu phải.

### Bài liên quan (cùng tag)

- [731. My Calendar II](#p0731) (Array, Binary Search, Design, Ordered Set, Segment Tree)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Search, Ordered Set, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Search, Ordered Set, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Ordered Set, Segment Tree)
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732) (Binary Search, Design, Ordered Set, Segment Tree)
- [1157. Online Majority Element In Subarray](18-mang-cong-don-va-cay-fenwick.md#p1157) (Array, Binary Search, Design, Segment Tree)

---

## <a id="p0731"></a>731. My Calendar II

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Design, Segment Tree, Prefix Sum, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/my-calendar-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0731-my-calendar-ii/) · **[▶ Xem hoạt hình](../../medium/0731-my-calendar-ii/animation.html)**

### Bài toán hỏi gì

Giống My Calendar I, nhưng một thời điểm được phép bị đặt **hai** lần. Lượt đặt `[start, end)` chỉ bị từ chối nếu nhận nó sẽ làm một thời điểm nào đó bị đặt ba lần. `book` trả về có nhận hay không.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MyCalendarTwo()
book(startTime: int, endTime: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MyCalendarTwo()
book(10, 20) → true
book(50, 60) → true
book(10, 40) → true
book(5, 15) → false
book(5, 10) → true
book(25, 55) → true
```

### Giải thích ví dụ

Sau ba lượt đầu, khoảng từ 10 đến 20 đã được đặt hai lần. Lượt `[5, 15)` sẽ làm phần từ 10 đến 15 bị đặt ba lần nên bị từ chối. Lượt `[5, 10)` dừng ngay trước đó nên được nhận. Lượt `[25, 55)` chỉ chồng lên `[10, 40)` và `[50, 60)` ở hai phần riêng biệt, mỗi phần thành hai lần, nên cũng được nhận.

### Giới hạn

- `0 ≤ startTime < endTime ≤ 10⁹`
- Có tối đa `1000` lệnh gọi `book`

### Cách nghĩ

- **Ngây thơ:** với mỗi lượt mới, tính độ chồng lấn lớn nhất trong `[start, end)` bằng cách xét mọi lượt cũ, chẳng hạn đếm số lượt phủ tại từng đầu mút. Đúng nhưng tốn O(n²) mỗi lần.
- **Câu hỏi then chốt:** khi nào một thời điểm thành "ba lớp"? Đúng khi lượt mới phủ lên một thời điểm **đã hai lớp**. Vậy không cần đếm độ sâu, chỉ cần biết **những đoạn đang hai lớp** ở đâu.
- **Duy trì hai danh sách:** mọi lượt đã nhận, và các đoạn đã bị đặt hai lần. Lượt mới:
  - giao với một đoạn hai lớp nào đó → từ chối;
  - ngược lại → nhận, và phần giao của nó với **từng** lượt cũ trở thành đoạn hai lớp mới.
- **Vì sao các đoạn hai lớp không bao giờ chồng nhau:** nếu một thời điểm nằm trong hai đoạn hai lớp khác nhau, nó phải được phủ bởi ít nhất ba lượt khác nhau, điều mà bước kiểm tra đã ngăn. Nhờ đó danh sách này luôn có ít hơn 2n đoạn.
- Cách tổng quát hơn là **quét đường** (sweep line) với bản đồ `+1/-1` như ở [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732), hoặc cây phân đoạn có "max + cộng đoạn lười". Với giới hạn 1000 lượt gọi, hai danh sách là gọn nhất.

### Kiến thức cần có trước

- Giao của hai khoảng nửa mở: `[max(a, s), min(b, e))`, khác rỗng khi đầu trái nhỏ hơn đầu phải.
- [729. My Calendar I](#p0729): phiên bản một lớp.

### Ý tưởng và sơ đồ

Mẫu của đề: các lượt `[10, 20)`, `[50, 60)`, `[10, 40)`, `[5, 15)`, `[5, 10)`, `[25, 55)`:

```mermaid
flowchart TD
    A["[10, 20) nhận<br/>hai lớp: (trống)"] --> B["[50, 60) nhận<br/>hai lớp: (trống)"]
    B --> C["[10, 40) nhận<br/>hai lớp: [10, 20)"]
    C --> D["[5, 15) giao [10, 20) hai lớp<br/>từ chối"]
    D --> E["[5, 10) nhận<br/>giao [10, 20) rỗng (chỉ chạm)"]
    E --> F["[25, 55) nhận<br/>hai lớp thêm: [25, 40), [50, 55)"]
```

Quy trình cho một lượt:

```mermaid
flowchart LR
    S["book(s, e)"] --> Q{"giao đoạn<br/>hai lớp nào?"}
    Q -- "Có" --> NO(["false"])
    Q -- "Không" --> ADD["với mỗi lượt cũ [a, b):<br/>thêm [max(a, s), min(b, e))<br/>vào danh sách hai lớp nếu khác rỗng"]
    ADD --> YES(["lưu [s, e), true"])
```

### Các bước giải

1. Giữ `booked` (mọi lượt đã nhận) và `overlaps` (các đoạn hai lớp).
2. `book(s, e)`: nếu có `[a, b)` trong `overlaps` với `a < e` và `s < b`, trả `false`.
3. Với mỗi `[a, b)` trong `booked`, nếu `max(a, s) < min(b, e)` thì thêm đoạn đó vào `overlaps`.
4. Thêm `[s, e)` vào `booked`, trả `true`.

### Độ phức tạp

- **Thời gian:** O(n) mỗi lần gọi, O(n²) tổng cộng.
- **Bộ nhớ:** O(n): `booked` có n lượt, `overlaps` có ít hơn 2n đoạn vì chúng rời nhau.

### Sau bài này bạn nên biết

- Đổi câu hỏi "độ sâu tối đa là bao nhiêu?" thành "có chạm vào vùng đã đủ sâu chưa?": chỉ cần lưu **vùng nguy hiểm**, không cần đếm lại.
- Phải kiểm tra trước, cập nhật sau: nếu thêm phần giao vào `overlaps` trước rồi mới từ chối, dữ liệu sẽ bị bẩn.
- Mẫu này mở rộng kém khi giới hạn là k lớp; khi đó dùng quét đường hoặc cây phân đoạn.

### Bài nâng cao gợi ý

- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732): trả về độ chồng lấn lớn nhất sau mỗi lượt, mọi lượt đều được nhận.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): kiểm tra sức chứa bằng mảng hiệu (difference array), cùng tinh thần quét đường.
- [715. Range Module](#p0715): thao tác thêm/xóa/truy vấn trên tập khoảng rời nhau.
- [699. Falling Squares](18-mang-cong-don-va-cay-fenwick.md#p0699): cập nhật lấy max trên đoạn, hợp với cây phân đoạn.

### Bài liên quan (cùng tag)

- [729. My Calendar I](#p0729) (Array, Binary Search, Design, Ordered Set, Segment Tree)
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732) (Binary Search, Design, Ordered Set, Prefix Sum, Segment Tree)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Search, Ordered Set, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Search, Ordered Set, Segment Tree)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Binary Search, Ordered Set, Prefix Sum)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Ordered Set, Segment Tree)

---

## <a id="p0733"></a>733. Flood Fill

**Độ khó:** Dễ · **Tag:** Array, Depth-First Search, Breadth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/flood-fill/) · [Lời giải 4 ngôn ngữ](../../easy/0733-flood-fill/) · **[▶ Xem hoạt hình](../../easy/0733-flood-fill/animation.html)**

### Bài toán hỏi gì

Cho một ảnh dạng lưới số, một ô bắt đầu và một màu mới. Tô màu mới cho ô bắt đầu và mọi ô nối với nó qua các ô kề trên/dưới/trái/phải có cùng màu ban đầu, giống công cụ "đổ màu" trong phần mềm vẽ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `floodFill(image: int[][], sr: int, sc: int, color: int) → int[][]`

```text
image = [[1, 1, 1], [1, 1, 0], [1, 0, 1]], sr = 1, sc = 1, color = 2
→ [[2, 2, 2], [2, 2, 0], [2, 0, 1]]

image = [[0, 0, 0], [0, 0, 0]], sr = 0, sc = 0, color = 0
→ [[0, 0, 0], [0, 0, 0]]

image = [[5]], sr = 0, sc = 0, color = 7
→ [[7]]
```

### Giải thích ví dụ

Ô bắt đầu ở chính giữa có màu 1. Năm ô màu 1 khác nối được với nó qua các ô kề cạnh nên đều đổi thành 2. Ô góc dưới phải cũng màu 1 nhưng hai ô kề nó đều màu 0, chỉ chạm ô giữa theo đường chéo, nên giữ nguyên.

### Giới hạn

- `m = image.length`
- `n = image[i].length`
- `1 ≤ m, n ≤ 50`
- `0 ≤ image[i][j], color < 2¹⁶`
- `0 ≤ sr < m`
- `0 ≤ sc < n`

### Cách nghĩ

- Đây là bài **duyệt thành phần liên thông trên lưới**: các ô là đỉnh, hai ô kề nhau cùng màu ban đầu thì có cạnh. Cần đi qua đúng thành phần chứa ô bắt đầu.
- DFS hoặc BFS đều được. Điểm tinh tế là **đánh dấu đã thăm**: ta không cần mảng `visited` riêng, vì một ô đã tô màu mới sẽ không còn mang màu ban đầu nữa, nên điều kiện `image[r][c] == start` tự loại nó.
- **Bẫy:** nếu màu mới **bằng** màu ban đầu, việc tô không làm thay đổi gì, và cách "dùng màu làm dấu đã thăm" sẽ quay vòng mãi. Phải trả về ngay trong trường hợp này.
- Nên **tô ngay khi đẩy vào ngăn xếp** (không đợi lúc lấy ra) để một ô không bị đẩy nhiều lần.
- Dùng ngăn xếp tường minh thay cho đệ quy để tránh tràn ngăn xếp gọi hàm trên lưới lớn.

### Kiến thức cần có trước

- Mảng hai chiều, kiểm tra biên.
- DFS/BFS cơ bản ([200. Number of Islands](14-do-thi-bfs-dfs.md#p0200)).

### Ý tưởng và sơ đồ

Lưới 3×3, bắt đầu ở giữa, màu ban đầu 1, màu mới 2:

```mermaid
flowchart TD
    C["(1,1) tô 2"] --> U["(0,1) tô 2"]
    C --> L["(1,0) tô 2"]
    U --> UL["(0,0) tô 2"]
    U --> UR["(0,2) tô 2"]
    L --> D["(2,0) tô 2"]
    C -.-> X["(1,2) = 0: dừng"]
    C -.-> Y["(2,1) = 0: dừng"]
```

Ô (2,2) cũng có màu 1 nhưng bị ngăn cách bởi các ô 0, nên không được tô.

Vòng lặp xử lý:

```mermaid
flowchart TD
    S{"màu ban đầu == màu mới?"} -- "Có" --> R0(["Trả về ảnh"])
    S -- "Không" --> P["Tô ô đầu, đẩy vào ngăn xếp"]
    P --> Q{"Ngăn xếp rỗng?"}
    Q -- "Có" --> R(["Trả về ảnh"])
    Q -- "Không" --> T["Lấy ô (r, c)"]
    T --> N["Với 4 ô kề trong lưới<br/>có màu ban đầu: tô rồi đẩy vào"] --> Q
```

### Các bước giải

1. Lưu `start = image[sr][sc]`; nếu bằng màu mới thì trả về ảnh.
2. Tô ô đầu và đẩy vào ngăn xếp.
3. Lặp: lấy một ô, xét 4 ô kề; ô nào trong lưới và có màu `start` thì tô và đẩy vào.
4. Trả về ảnh khi ngăn xếp rỗng.

### Độ phức tạp

- **Thời gian:** O(rows · cols), mỗi ô được tô và xét tối đa một lần.
- **Bộ nhớ:** O(rows · cols) cho ngăn xếp trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- Khung "duyệt lưới 4 hướng" là nền tảng của rất nhiều bài: đảo, vùng bao, đường đi ngắn nhất trên lưới.
- **Sửa dữ liệu tại chỗ làm dấu đã thăm** tiết kiệm bộ nhớ, nhưng phải chắc dấu đó không trùng trạng thái ban đầu.
- Đánh dấu lúc đẩy vào, không phải lúc lấy ra, để tránh trùng lặp.

### Bài nâng cao gợi ý

- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): lặp flood fill từ mọi ô chưa thăm để đếm thành phần.
- [695. Max Area of Island](14-do-thi-bfs-dfs.md#p0695): flood fill có đếm kích thước thành phần.
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130): flood fill từ biên để tìm vùng không bị bao.
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463): duyệt lưới đếm cạnh tiếp giáp với nước.

### Bài liên quan (cùng tag)

- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [417. Pacific Atlantic Water Flow](14-do-thi-bfs-dfs.md#p0417) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463) (Array, Breadth-First Search, Depth-First Search, Matrix)
- [529. Minesweeper](#p0529) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p0766"></a>766. Toeplitz Matrix

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/toeplitz-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/0766-toeplitz-matrix/) · **[▶ Xem hoạt hình](../../easy/0766-toeplitz-matrix/animation.html)**

### Bài toán hỏi gì

Kiểm tra xem một ma trận có hằng số trên mọi đường chéo chạy từ trên-trái xuống dưới-phải hay không (ma trận Toeplitz).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isToeplitzMatrix(matrix: int[][]) → bool`

```text
matrix = [[1, 2, 3, 4], [5, 1, 2, 3], [9, 5, 1, 2]]
→ true

matrix = [[1, 2], [2, 2]]
→ false

matrix = [[7]]
→ true
```

### Giải thích ví dụ

Mỗi đường chéo chỉ có một giá trị: đường chính là `1, 1, 1`, hai đường phía trên là `2, 2, 2` và `3, 3`, phía dưới là `5, 5`, còn các góc `4` và `9` đứng một mình. Ở ví dụ thứ hai, đường chính là `1, 2`, khác nhau, nên cho `false`.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ m, n ≤ 20`
- `0 ≤ matrix[i][j] ≤ 99`

### Cách nghĩ

- **Cách trực tiếp:** liệt kê từng đường chéo (bắt đầu từ mỗi ô của hàng đầu và cột đầu), đi dọc theo nó và so sánh mọi phần tử với phần tử đầu tiên. Đúng, nhưng phải viết hai vòng khởi đầu và tính toán điểm dừng.
- **Đổi câu hỏi:** "mọi phần tử trên một đường chéo bằng nhau" tương đương với "mỗi phần tử bằng **phần tử liền trước** trên đường chéo của nó". Phần tử liền trước của `(r, c)` chính là ô trên-trái `(r - 1, c - 1)`.
- Vậy chỉ cần một vòng lặp đôi qua mọi ô không nằm ở hàng đầu hoặc cột đầu, so sánh với ô trên-trái. Tính bắc cầu của phép bằng lo phần còn lại.
- **Câu hỏi mở rộng thường gặp:** nếu ma trận quá lớn, mỗi lần chỉ đọc được một hàng thì sao? Phép so sánh chỉ cần hàng ngay trước, nên giữ hai hàng trong bộ nhớ là đủ.

### Kiến thức cần có trước

- Duyệt mảng hai chiều bằng chỉ số hàng và cột.
- Đặc điểm đường chéo chính: các ô trên cùng một đường chéo có cùng hiệu `r - c`.

### Ý tưởng và sơ đồ

Với ma trận
`[[1, 2, 3, 4], [5, 1, 2, 3], [9, 5, 1, 2]]`, mỗi ô ở hàng 2 trở đi chỉ cần nhìn lên trên-trái:

```mermaid
flowchart LR
    A["(0,0) = 1"] --> B["(1,1) = 1"] --> C["(2,2) = 1"]
    D["(0,1) = 2"] --> E["(1,2) = 2"] --> F["(2,3) = 2"]
    G["(1,0) = 5"] --> H["(2,1) = 5"]
```

Mỗi mũi tên là một phép so sánh; mọi phép đều bằng nên ma trận là Toeplitz. Logic kiểm tra:

```mermaid
flowchart TD
    S["Ô (r, c) với r ≥ 1, c ≥ 1"] --> Q{"Bằng ô (r-1, c-1)?"}
    Q -- "Không" --> F(["Trả về false"])
    Q -- "Có" --> N["Sang ô tiếp theo"]
    N --> S
    N -- "Hết ô" --> T(["Trả về true"])
```

### Các bước giải

1. Duyệt `r` từ 1 tới số hàng − 1, `c` từ 1 tới số cột − 1.
2. Nếu `matrix[r][c] != matrix[r - 1][c - 1]` thì trả về sai.
3. Duyệt xong mà không có sai khác thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô được so sánh một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Thuộc tính "toàn bộ nhóm bằng nhau" thường kiểm tra được bằng "mỗi phần tử bằng phần tử liền kề" nhờ tính bắc cầu.
- Các ô trên cùng đường chéo chính có cùng `r - c`; các ô trên cùng đường chéo phụ có cùng `r + c`. Đây là khóa tiện lợi khi cần gom nhóm theo đường chéo.
- Ma trận một hàng hoặc một cột luôn thỏa mãn: vòng lặp không chạy lần nào và trả về đúng.

### Bài nâng cao gợi ý

- [498. Diagonal Traverse](#p0498): duyệt ma trận theo đường chéo, dùng khóa `r + c`.
- [1329. Sort the Matrix Diagonally](#p1329): gom các ô theo khóa `r - c` rồi sắp từng đường chéo.
- [48. Rotate Image](#p0048): xoay ma trận tại chỗ, luyện thao tác chỉ số hai chiều.
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): kiểm tra ràng buộc trên hàng, cột và khối của một lưới.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p0794"></a>794. Valid Tic-Tac-Toe State

**Độ khó:** Trung bình · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-tic-tac-toe-state/) · [Lời giải 4 ngôn ngữ](../../medium/0794-valid-tic-tac-toe-state/) · **[▶ Xem hoạt hình](../../medium/0794-valid-tic-tac-toe-state/animation.html)**

### Bài toán hỏi gì

Cho một bàn cờ caro 3 x 3 gồm `X`, `O` và ô trống. Hỏi thế cờ này có thể xuất hiện trong một ván thật hay không, biết X đi trước, hai bên đi luân phiên, và ván dừng ngay khi có người tạo được một hàng ba.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `validTicTacToe(board: string[]) → bool`

```text
board = ["O  ", "   ", "   "]
→ false

board = ["XOX", " X ", "   "]
→ false

board = ["XOX", "O O", "XOX"]
→ true
```

### Giải thích ví dụ

Bàn cờ chỉ có đúng một quân `O` và chưa có quân `X` nào. Vì X luôn đi trước nên khi O đã đi một nước thì trên bàn phải có sẵn một quân `X`; thế cờ này không thể xảy ra.

### Giới hạn

- `board.length = 3`
- `board[i].length = 3`
- `board[i][j]` là `'X'`, `'O'` hoặc `' '`

### Cách nghĩ

- **Ngây thơ:** sinh mọi ván cờ có thể (chỉ khoảng vài nghìn thế cờ) rồi tra xem bàn cờ có trong đó không. Chạy được vì bàn nhỏ, nhưng không dạy ta điều gì và không mở rộng được.
- **Đổi câu hỏi:** thay vì "có chuỗi nước đi nào dẫn tới đây không?", hãy hỏi "một thế cờ hợp lệ **bắt buộc** phải thỏa những gì?". Đó là tư duy **bất biến**.
- **Bất biến 1, số quân:** X đi trước và luân phiên nên `x = o` (vừa tới lượt X) hoặc `x = o + 1` (vừa tới lượt O).
- **Bất biến 2, X thắng:** nếu X có hàng ba thì nước cuối là của X, nên `x = o + 1`.
- **Bất biến 3, O thắng:** nếu O có hàng ba thì nước cuối là của O, nên `x = o`.
- **Vì sao đủ?** Bất biến 2 và 3 không thể cùng đúng, nên không bao giờ cả hai cùng thắng. Khi chỉ một bên có hàng (có thể hai hàng), các hàng đó luôn chung một ô (hai hàng rời nhau cần 6 quân cùng loại, nhiều hơn số quân một bên có trong ván 3 x 3), nên ô chung có thể là nước đi cuối và trước đó chưa ai thắng. Kiểm tra vét cạn mọi bàn cờ cũng cho kết quả khớp với ba quy tắc.

### Kiến thức cần có trước

- Duyệt mảng hai chiều, kiểm tra 8 đường thắng (3 hàng, 3 cột, 2 đường chéo).
- Tư duy bất biến: tìm điều kiện cần, rồi kiểm tra chúng có đủ không.

### Ý tưởng và sơ đồ

Cây quyết định:

```mermaid
flowchart TD
    S["Đếm x, o"] --> Q1{"o ≤ x ≤ o + 1?"}
    Q1 -- "Không" --> F1(["Sai: số quân vô lý"])
    Q1 -- "Có" --> Q2{"X có hàng ba và x ≠ o + 1?"}
    Q2 -- "Có" --> F2(["Sai: X thắng nhưng<br/>O vẫn đi tiếp"])
    Q2 -- "Không" --> Q3{"O có hàng ba và x ≠ o?"}
    Q3 -- "Có" --> F3(["Sai: O thắng nhưng<br/>X vẫn đi tiếp"])
    Q3 -- "Không" --> T(["Hợp lệ"])
```

Vài ví dụ:

```mermaid
flowchart LR
    A["'O  ' / '   ' / '   '<br/>x = 0, o = 1<br/>O đi trước: sai"] --> B["'XOX' / ' X ' / '   '<br/>x = 3, o = 1<br/>X đi hai lần liền: sai"]
    B --> C["'XXX' / '   ' / 'OOO'<br/>cả hai thắng: sai"]
    C --> D["'XOX' / 'O O' / 'XOX'<br/>x = 4, o = 4, không ai thắng: hợp lệ"]
```

### Các bước giải

1. Đếm số `X` và `O`; nếu không thỏa `o ≤ x ≤ o + 1` thì trả về sai.
2. Kiểm tra 8 đường để biết X có thắng, O có thắng.
3. Nếu X thắng mà `x ≠ o + 1`, hoặc O thắng mà `x ≠ o`, trả về sai; còn lại trả về đúng.

### Độ phức tạp

- **Thời gian:** O(1), bàn cờ cố định 3 x 3.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "trạng thái này có đạt được không?" thường giải bằng **điều kiện cần** dựa trên quy tắc chơi, sau đó lập luận (hoặc kiểm tra vét cạn) rằng chúng đủ.
- Cẩn thận các ca biên: hai đường thắng cùng lúc của một bên (hợp lệ nếu chung một ô), cả hai bên cùng thắng (luôn sai).
- Khi không gian trạng thái nhỏ, vét cạn là cách tốt để **kiểm chứng** lời giải bằng bất biến.

### Bài nâng cao gợi ý

- [1275. Find Winner on a Tic Tac Toe Game](#p1275): cho chuỗi nước đi, xác định người thắng hoặc hòa.
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): kiểm tra tính hợp lệ của bảng Sudoku bằng các ràng buộc hàng, cột, khối.
- [37. Sudoku Solver](09-quay-lui.md#p0037): từ kiểm tra hợp lệ sang tìm lời giải bằng quay lui.
- [909. Snakes and Ladders](14-do-thi-bfs-dfs.md#p0909): mô phỏng luật chơi trên bàn cờ, kết hợp BFS.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p0806"></a>806. Number of Lines To Write String

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-lines-to-write-string/) · [Lời giải 4 ngôn ngữ](../../easy/0806-number-of-lines-to-write-string/) · **[▶ Xem hoạt hình](../../easy/0806-number-of-lines-to-write-string/animation.html)**

### Bài toán hỏi gì

Mỗi chữ cái có một độ rộng (tính bằng điểm ảnh), mỗi dòng chứa tối đa 100 điểm ảnh. Viết chuỗi từ trái sang phải; chữ nào không vừa phần còn lại của dòng thì xuống dòng mới. Trả về số dòng và độ rộng đã dùng ở dòng cuối.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfLines(widths: int[], s: string) → int[]`

```text
widths = [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10]
s = "abcdefghijklmnopqrstuvwxyz"
→ [3, 60]

widths = [4, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10]
s = "bbbcccdddaaa"
→ [2, 4]

widths = [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10]
s = "a"
→ [1, 10]
```

### Giải thích ví dụ

Mỗi chữ rộng 10 điểm ảnh nên một dòng 100 điểm ảnh chứa vừa 10 chữ. 26 chữ cái chiếm hai dòng đầy (20 chữ), dòng thứ ba còn 6 chữ rộng `6 * 10 = 60`, vậy kết quả là `[3, 60]`.

### Giới hạn

- `widths.length = 26`
- `2 ≤ widths[i] ≤ 10`
- `1 ≤ s.length ≤ 1000`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- Đây là bài **mô phỏng tham lam**: luôn nhét chữ vào dòng hiện tại nếu còn vừa. Đề đã cố định quy tắc nên không có lựa chọn nào khác để tối ưu.
- Chỉ cần nhớ hai đại lượng: số dòng đã mở và độ rộng đã dùng ở dòng hiện tại.
- Điểm dễ sai là điều kiện xuống dòng: chữ được phép làm dòng **vừa đúng** 100, nên chỉ xuống dòng khi `used + w > 100`, không phải `>= 100`.
- Bắt đầu với 1 dòng (đề đảm bảo chuỗi khác rỗng).

### Kiến thức cần có trước

- Duyệt chuỗi, tra bảng theo chữ cái `ch - 'a'`.
- Mô phỏng với biến trạng thái.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["lines = 1, used = 0"] --> A["Lấy chữ tiếp theo, độ rộng w"]
    A --> Q{"used + w > 100?"}
    Q -- "Có" --> N["lines += 1<br/>used = 0"] --> P["used += w"]
    Q -- "Không" --> P
    P --> M{"Còn chữ?"}
    M -- "Có" --> A
    M -- "Không" --> R(["Trả về [lines, used]"])
```

Ví dụ mọi chữ rộng 10, chuỗi 26 chữ cái: 10 chữ đầy dòng 1 (vừa đúng 100), 10 chữ đầy dòng 2, 6 chữ còn lại ở dòng 3 dùng 60. Kết quả `[3, 60]`.

### Các bước giải

1. Đặt `lines = 1`, `used = 0`.
2. Với mỗi chữ có độ rộng `w`: nếu `used + w > 100` thì tăng `lines` và đặt `used = 0`.
3. Cộng `w` vào `used`.
4. Trả về `[lines, used]`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt qua chuỗi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài mô phỏng đơn giản vẫn cần cẩn thận với **biên** (`>` hay `>=`): dòng đầy đúng 100 vẫn hợp lệ.
- Thứ tự "kiểm tra rồi mới cộng" giúp chữ không vừa được tính trọn vào dòng mới.
- Kiểu "đóng gói tham lam theo dòng" là bước đầu của các bài trình bày văn bản phức tạp hơn.

### Bài nâng cao gợi ý

- [68. Text Justification](04-xu-ly-chuoi.md#p0068): căn đều văn bản, cũng xếp từ tham lam vào dòng nhưng phải chia khoảng trắng.
- [1105. Filling Bookcase Shelves](10-quy-hoach-dong.md#p1105): xếp sách lên kệ theo thứ tự, lần này tham lam không đủ mà cần DP.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p0807"></a>807. Max Increase to Keep City Skyline

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/max-increase-to-keep-city-skyline/) · [Lời giải 4 ngôn ngữ](../../medium/0807-max-increase-to-keep-city-skyline/) · **[▶ Xem hoạt hình](../../medium/0807-max-increase-to-keep-city-skyline/animation.html)**

### Bài toán hỏi gì

Một lưới vuông cho chiều cao các tòa nhà. Hãy nâng các tòa nhà lên sao cho tổng phần tăng là lớn nhất, nhưng **đường chân trời** nhìn từ bốn phía không đổi (tức là giá trị lớn nhất của mỗi hàng và mỗi cột giữ nguyên).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxIncreaseKeepingSkyline(grid: int[][]) → int`

```text
grid = [[3, 0, 8, 4], [2, 4, 5, 7], [9, 2, 6, 3], [0, 3, 1, 0]]
→ 35

grid = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
→ 0

grid = [[5, 5], [5, 5]]
→ 0
```

### Giải thích ví dụ

Giá trị lớn nhất của các hàng là 8, 7, 9, 3 và của các cột là 9, 4, 8, 7. Mỗi tòa nhà chỉ được cao tới số nhỏ hơn trong hai mức của hàng và cột chứa nó, nên lưới sau khi nâng là `[[8, 4, 8, 7], [7, 4, 7, 7], [9, 4, 8, 7], [3, 3, 3, 3]]`. Phần tăng theo từng hàng là `12 + 7 + 8 + 8 = 35`.

### Giới hạn

- `n = grid.length`
- `n = grid[r].length`
- `2 ≤ n ≤ 50`
- `0 ≤ grid[r][c] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** thử tăng từng tòa nhà một đơn vị, kiểm tra lại đường chân trời, lặp lại. Vừa chậm vừa rối.
- **Dịch đề sang ngôn ngữ toán:** nhìn từ trái/phải thấy **max của từng hàng**; nhìn từ trước/sau thấy **max của từng cột**. Giữ nguyên đường chân trời nghĩa là không hàng nào, cột nào có max mới lớn hơn max cũ.
- **Câu hỏi then chốt:** tòa nhà `(r, c)` được cao tối đa bao nhiêu? Nó không được vượt `rowMax[r]` và không được vượt `colMax[c]`, nên giới hạn là `min(rowMax[r], colMax[c])`.
- **Vì sao tham lam đúng:** nâng một tòa nhà lên đúng giới hạn của nó không làm thay đổi max của hàng hay cột nào, nên không ảnh hưởng giới hạn của tòa khác. Các ô **độc lập** nhau, cứ cho mỗi ô lấy hết phần được phép.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng và theo cột.
- Ý tưởng tóm tắt ma trận bằng thông tin hàng/cột, như trong [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073).

### Ý tưởng và sơ đồ

Với lưới `[[3,0,8,4],[2,4,5,7],[9,2,6,3],[0,3,1,0]]`: `rowMax = [8, 7, 9, 3]`, `colMax = [9, 4, 8, 7]`.

```mermaid
flowchart LR
    G["Lưới chiều cao"] --> RM["rowMax = [8, 7, 9, 3]<br/>(nhìn từ bên)"]
    G --> CM["colMax = [9, 4, 8, 7]<br/>(nhìn từ trước)"]
    RM --> L["Giới hạn ô (r, c) =<br/>min(rowMax[r], colMax[c])"]
    CM --> L
    L --> S(["Tổng (giới hạn - chiều cao) = 35"])
```

Một ô cụ thể, ví dụ `(0, 1)` cao 0:

```mermaid
flowchart TD
    A["Ô (0, 1), cao 0"] --> B["rowMax[0] = 8, colMax[1] = 4"]
    B --> C["Giới hạn min(8, 4) = 4"]
    C --> D(["Tăng được 4"])
```

### Các bước giải

1. Tính `rowMax[r]` cho mọi hàng và `colMax[c]` cho mọi cột.
2. Cộng dồn `min(rowMax[r], colMax[c]) - grid[r][c]` qua mọi ô.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n²), hai lượt duyệt lưới.
- **Bộ nhớ:** O(n) cho hai mảng max.

### Sau bài này bạn nên biết

- Hãy dịch mô tả hình ảnh ("đường chân trời") sang đại lượng cụ thể (max hàng, max cột).
- Khi ràng buộc lên mỗi phần tử chỉ phụ thuộc thông tin **tổng hợp không đổi**, các phần tử độc lập và tham lam từng ô là tối ưu.
- Mẫu "tiền xử lý thống kê theo hàng/cột rồi dùng lại cho mỗi ô" giúp tránh tính lại O(n) cho từng ô.

### Bài nâng cao gợi ý

- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): dùng thông tin hàng/cột để biến đổi ma trận.
- [1380. Lucky Numbers in a Matrix](#p1380): so sánh min của hàng với max của cột.
- [2482. Difference Between Ones and Zeros in Row and Column](#p2482): lại là tiền xử lý thống kê theo hàng và cột cho từng ô.

### Bài liên quan (cùng tag)

- [861. Score After Flipping Matrix](11-tham-lam.md#p0861) (Array, Greedy, Matrix)
- [1253. Reconstruct a 2-Row Binary Matrix](11-tham-lam.md#p1253) (Array, Greedy, Matrix)
- [1536. Minimum Swaps to Arrange a Binary Grid](11-tham-lam.md#p1536) (Array, Greedy, Matrix)
- [1605. Find Valid Matrix Given Row and Column Sums](11-tham-lam.md#p1605) (Array, Greedy, Matrix)
- [1727. Largest Submatrix With Rearrangements](#p1727) (Array, Greedy, Matrix)
- [1975. Maximum Matrix Sum](11-tham-lam.md#p1975) (Array, Greedy, Matrix)

---

## <a id="p0835"></a>835. Image Overlap

**Độ khó:** Trung bình · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/image-overlap/) · [Lời giải 4 ngôn ngữ](../../medium/0835-image-overlap/) · **[▶ Xem hoạt hình](../../medium/0835-image-overlap/animation.html)**

### Bài toán hỏi gì

Cho hai ảnh vuông cùng kích thước gồm 0 và 1. Ta được trượt ảnh thứ nhất lên, xuống, trái, phải bao nhiêu ô cũng được (không xoay, phần trượt ra ngoài bị mất). Tìm số ô nhiều nhất mà cả hai ảnh cùng có 1 sau khi trượt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestOverlap(img1: int[][], img2: int[][]) → int`

```text
img1 = [[1, 1, 0], [0, 1, 0], [0, 1, 0]]
img2 = [[0, 0, 0], [0, 1, 1], [0, 0, 1]]
→ 3

img1 = [[1]], img2 = [[1]]
→ 1

img1 = [[0]], img2 = [[0]]
→ 0
```

### Giải thích ví dụ

Trượt `img1` sang phải 1 ô và xuống 1 ô thì ba số 1 ở `(0, 0)`, `(0, 1)`, `(1, 1)` chuyển tới `(1, 1)`, `(1, 2)`, `(2, 2)`, đúng ba ô có số 1 của `img2`. `img2` chỉ có ba số 1 nên 3 là tối đa.

### Giới hạn

- `n = img1.length = img1[i].length`
- `n = img2.length = img2[i].length`
- `1 ≤ n ≤ 30`
- `img1[i][j]` là `0` hoặc `1`
- `img2[i][j]` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** có `(2n-1)²` cách trượt, mỗi cách so sánh tới `n²` ô: O(n⁴). Với `n ≤ 30` vẫn chạy được (khoảng 3 · 10⁶ phép so sánh), nhưng chi phí không phụ thuộc số ô 1, kể cả khi ảnh gần như trống.
- **Đổi góc nhìn: nhìn từ các ô 1.** Một ô 1 ở `(r1, c1)` của ảnh thứ nhất rơi đúng lên ô 1 ở `(r2, c2)` của ảnh thứ hai khi và chỉ khi độ trượt là `(r2 - r1, c2 - c1)`. Mỗi **cặp** ô 1 vì thế "bỏ phiếu" cho đúng một độ trượt.
- **Câu hỏi then chốt:** độ chồng của một độ trượt là gì? Chính là số cặp ô 1 bỏ phiếu cho nó. Vậy đáp án là số phiếu lớn nhất, một bài **đếm theo khóa** quen thuộc.
- Độ trượt mỗi chiều nằm trong `[-(n-1), n-1]`, nên mã hóa thành một số nguyên `(dr + n) · 2n + (dc + n)` và đếm bằng mảng thay vì bảng băm.

### Kiến thức cần có trước

- Đếm tần suất theo khóa bằng mảng hoặc bảng băm.
- Phép tịnh tiến trên lưới: hiệu tọa độ là vector dịch chuyển.
- Mã hóa cặp số thành một số nguyên.

### Ý tưởng và sơ đồ

Ví dụ: ảnh 1 có ô 1 tại `(0,0), (0,1), (1,1), (2,1)`, ảnh 2 có ô 1 tại `(1,1), (1,2), (2,2)`. Một vài phiếu:

```mermaid
flowchart LR
    A["(0,0) → (1,1)"] --> V1["độ trượt (1,1)"]
    B["(0,1) → (1,2)"] --> V1
    C["(1,1) → (2,2)"] --> V1
    D["(0,0) → (1,2)"] --> V2["độ trượt (1,2)"]
    E["(2,1) → (1,1)"] --> V3["độ trượt (-1,0)"]
    V1 --> R(["(1,1) có 3 phiếu: đáp án 3"])
```

Quy trình tổng:

```mermaid
flowchart TD
    S["Lấy danh sách ô 1 của mỗi ảnh"] --> P["Với mỗi cặp (ô ảnh 1, ô ảnh 2)"]
    P --> K["key = (dr + n)·2n + (dc + n)"]
    K --> C["votes[key]++<br/>cập nhật max"]
    C --> P
    C --> R(["Trả về max (0 nếu không có cặp)"])
```

### Các bước giải

1. Liệt kê tọa độ các ô 1 của mỗi ảnh.
2. Với mọi cặp (một ô của ảnh 1, một ô của ảnh 2), tính `(dr, dc)` và mã hóa thành `key`.
3. Tăng `votes[key]` trong mảng kích thước `(2n)²`, đồng thời giữ giá trị lớn nhất.
4. Trả về giá trị lớn nhất.

### Độ phức tạp

- **Thời gian:** O(A · B) với A, B là số ô 1 của hai ảnh; xấu nhất O(n⁴) nhưng rất nhanh khi ảnh thưa.
- **Bộ nhớ:** O(n²) cho danh sách tọa độ và mảng phiếu.

### Sau bài này bạn nên biết

- "Thử mọi phép biến đổi rồi đếm" thường đảo được thành "mỗi cặp phần tử đóng góp vào đúng một phép biến đổi".
- Hiệu tọa độ là cách tự nhiên để gom các cặp cùng phép tịnh tiến.
- Mã hóa khóa nhiều chiều thành một số nguyên giúp đếm bằng mảng, nhanh và gọn ở mọi ngôn ngữ.

### Bài nâng cao gợi ý

- [149. Max Points on a Line](05-toan-va-bit.md#p0149): gom các cặp điểm theo hệ số góc, cùng ý "đếm theo khóa sinh ra từ cặp".
- [447. Number of Boomerangs](01-mang-va-bang-bam.md#p0447): đếm theo khoảng cách từ mỗi điểm.
- [2013. Detect Squares](15-thiet-ke-cau-truc-du-lieu.md#p2013): đếm hình dựa trên tọa độ điểm đã lưu.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p0867"></a>867. Transpose Matrix

**Độ khó:** Dễ · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/transpose-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/0867-transpose-matrix/) · **[▶ Xem hoạt hình](../../easy/0867-transpose-matrix/animation.html)**

### Bài toán hỏi gì

Trả về ma trận chuyển vị của một ma trận (không nhất thiết vuông): hàng thành cột, cột thành hàng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `transpose(matrix: int[][]) → int[][]`

```text
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
→ [[1, 4, 7], [2, 5, 8], [3, 6, 9]]

matrix = [[1, 2, 3], [4, 5, 6]]
→ [[1, 4], [2, 5], [3, 6]]

matrix = [[5]]
→ [[5]]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, ma trận 2 hàng 3 cột trở thành 3 hàng 2 cột: cột đầu gồm 1 và 4 thành hàng `[1, 4]`, cột hai thành `[2, 5]`, cột ba thành `[3, 6]`.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ m, n ≤ 1000`
- `1 ≤ m * n ≤ 10⁵`
- `-10⁹ ≤ matrix[i][j] ≤ 10⁹`

### Cách nghĩ

- Chuyển vị của ma trận `m x n` là ma trận `n x m` với `result[j][i] = matrix[i][j]`. Không có thuật toán phức tạp, chỉ cần đặt đúng chỉ số.
- **Điểm cần suy nghĩ:** với ma trận vuông, ta quen hoán đổi tại chỗ qua đường chéo chính. Nhưng khi `m ≠ n` thì **kích thước thay đổi**, không thể làm tại chỗ; phải cấp phát ma trận mới có kích thước `n x m`.
- Lỗi thường gặp là tạo kết quả với kích thước `m x n` (giữ nguyên) hoặc đảo nhầm chỉ số trong vòng lặp.

### Kiến thức cần có trước

- Mảng hai chiều và cách cấp phát (mảng răng cưa `int[][]` trong C#).
- Duyệt ma trận theo hàng và cột: [54. Spiral Matrix](#p0054).

### Ý tưởng và sơ đồ

Ma trận `2 x 3` thành `3 x 2`:

```mermaid
flowchart LR
    IN["Đầu vào 2 x 3<br/>hàng 0: 1 2 3<br/>hàng 1: 4 5 6"] -- "cột j thành hàng j" --> OUT["Kết quả 3 x 2<br/>hàng 0: 1 4<br/>hàng 1: 2 5<br/>hàng 2: 3 6"]
```

Mỗi ô di chuyển theo quy tắc:

```mermaid
flowchart TD
    C["Ô (i, j) của đầu vào"] --> D["Ô (j, i) của kết quả"]
    D --> E["Hàng của kết quả = cột của đầu vào"]
```

### Các bước giải

1. Lấy `m = số hàng`, `n = số cột`.
2. Tạo ma trận kết quả `n x m`.
3. Với mọi `i < m`, `j < n`: gán `result[j][i] = matrix[i][j]`.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(m * n), mỗi ô được chép một lần.
- **Bộ nhớ:** O(m * n) cho ma trận kết quả.

### Sau bài này bạn nên biết

- Chuyển vị tại chỗ chỉ dùng được cho ma trận vuông.
- Chuyển vị là một khối xây dựng: xoay ma trận 90 độ = chuyển vị rồi đảo từng hàng ([48. Rotate Image](#p0048)).
- Trong Python, `zip(*matrix)` cho chuyển vị rất gọn, nhưng nên hiểu vòng lặp chỉ số bên dưới.

### Bài nâng cao gợi ý

- [48. Rotate Image](#p0048): xoay ảnh tại chỗ bằng chuyển vị và đảo hàng.
- [566. Reshape the Matrix](#p0566): đổi kích thước ma trận bằng cách ánh xạ chỉ số phẳng.
- [498. Diagonal Traverse](#p0498): duyệt theo đường chéo, luyện tư duy chỉ số `i + j`.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p0874"></a>874. Walking Robot Simulation

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/walking-robot-simulation/) · [Lời giải 4 ngôn ngữ](../../medium/0874-walking-robot-simulation/) · **[▶ Xem hoạt hình](../../medium/0874-walking-robot-simulation/animation.html)**

### Bài toán hỏi gì

Một robot đứng ở gốc tọa độ, quay mặt về hướng bắc, và thực hiện lần lượt các lệnh: rẽ trái, rẽ phải, hoặc đi thẳng một số bước. Có những ô chướng ngại; nếu bước tới bị chặn thì robot đứng yên và bỏ phần còn lại của lệnh đó. Hãy trả về bình phương khoảng cách Euclid lớn nhất từ gốc mà robot từng đạt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `robotSim(commands: int[], obstacles: int[][]) → int`

```text
commands = [4, -1, 3], obstacles = []
→ 25

commands = [4, -1, 4, -2, 4], obstacles = [[2, 4]]
→ 65

commands = [6, -1, -1, 6], obstacles = [[0, 0]]
→ 36
```

### Giải thích ví dụ

Robot đi lên hướng bắc 4 bước tới `(0, 4)`, lệnh `-1` cho nó rẽ phải sang hướng đông, rồi đi 3 bước tới `(3, 4)`. Đây là điểm xa gốc nhất, bình phương khoảng cách là `3 * 3 + 4 * 4 = 25`.

### Giới hạn

- `1 ≤ commands.length ≤ 10⁴`
- `commands[i]` là `-2`, `-1` hoặc một số nguyên trong khoảng `[1, 9]`
- `0 ≤ obstacles.length ≤ 10⁴`
- `-3·10⁴ ≤ x_i, y_i ≤ 3·10⁴`
- Đảm bảo đáp án nhỏ hơn `2³¹`

### Cách nghĩ

- Đây là bài **mô phỏng**: không có mẹo thuật toán sâu, cái khó là mô phỏng gọn gàng và đúng.
- **Hướng đi:** thay vì viết bốn nhánh `if` cho bắc, đông, nam, tây, hãy đánh số hướng `0..3` và dùng hai mảng vector `dx`, `dy`. Rẽ phải là `+1 mod 4`, rẽ trái là `+3 mod 4` (tương đương `-1`).
- **Chướng ngại:** với mỗi bước phải hỏi "ô kế tiếp có bị chặn không?". Duyệt danh sách chướng ngại mỗi lần sẽ là O(số chướng ngại) mỗi bước: quá chậm. Câu hỏi "có nằm trong tập không?" là dấu hiệu dùng **tập băm**.
- Vì mỗi lệnh đi tối đa 9 bước, đi từng ô một là đủ nhanh và đơn giản.
- Khoảng cách lớn nhất chỉ có thể thay đổi khi robot di chuyển, nên kiểm tra sau mỗi lệnh đi.

### Kiến thức cần có trước

- Vector hướng trên lưới và phép quay bằng chỉ số modulo 4.
- Tập băm lưu tọa độ (tuple, hoặc mã hóa cặp số thành một số/chuỗi).

### Ý tưởng và sơ đồ

Bốn hướng xoay vòng theo chiều kim đồng hồ khi rẽ phải:

```mermaid
stateDiagram-v2
    Bac: Bắc (0, +1)
    Dong: Đông (+1, 0)
    Nam: Nam (0, -1)
    Tay: Tây (-1, 0)
    Bac --> Dong: rẽ phải
    Dong --> Nam: rẽ phải
    Nam --> Tay: rẽ phải
    Tay --> Bac: rẽ phải
```

Xử lý một lệnh:

```mermaid
flowchart TD
    C["Lệnh c"] --> T{"c là -2 hay -1?"}
    T -- "-2" --> L["d = (d + 3) mod 4"]
    T -- "-1" --> R["d = (d + 1) mod 4"]
    T -- "số bước" --> S{"Còn bước và ô kế tiếp<br/>không bị chặn?"}
    S -- "Có" --> M["Tiến một ô"] --> S
    S -- "Không" --> B["best = max(best, x² + y²)"]
```

Ví dụ: lệnh `[4, -1, 4, -2, 4]` với chướng ngại ở `(2, 4)`: robot lên `(0, 4)`, rẽ phải, đi đông nhưng bị chặn tại `(1, 4)`, rẽ trái, đi bắc tới `(1, 8)`. Đáp án `1 + 64 = 65`.

### Các bước giải

1. Đưa chướng ngại vào tập băm.
2. `x = y = 0`, `d = 0` (bắc), `best = 0`.
3. Với mỗi lệnh: rẽ nếu là -2/-1; nếu là số bước thì đi từng ô, dừng khi ô kế tiếp bị chặn; cập nhật `best`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(tổng số bước + số chướng ngại), tổng số bước tối đa 9 lần số lệnh.
- **Bộ nhớ:** O(số chướng ngại).

### Sau bài này bạn nên biết

- Mảng vector hướng + chỉ số modulo là cách chuẩn để mô phỏng di chuyển trên lưới.
- Tọa độ làm khóa băm: tuple trong Python/C#, hoặc mã hóa thành một số trong JS (chọn độ lệch đủ lớn để không trùng).
- Bẫy: chướng ngại có thể nằm ngay tại gốc; robot xuất phát ở đó bình thường, chỉ bị chặn nếu quay lại.

### Bài nâng cao gợi ý

- [1041. Robot Bounded In Circle](#p1041): mô phỏng một lượt rồi lập luận về hướng để biết robot có quay vòng không.
- [2069. Walking Robot Simulation II](15-thiet-ke-cau-truc-du-lieu.md#p2069): robot chạy quanh viền lưới, cần rút gọn số bước bằng modulo chu vi.
- [54. Spiral Matrix](#p0054): duyệt xoắn ốc, cũng dùng vector hướng và quay khi gặp "tường".

### Bài liên quan (cùng tag)

- [1275. Find Winner on a Tic Tac Toe Game](#p1275) (Array, Hash Table, Simulation)
- [1562. Find Latest Group of Size M](#p1562) (Array, Hash Table, Simulation)
- [1719. Number Of Ways To Reconstruct A Tree](14-do-thi-bfs-dfs.md#p1719) (Array, Hash Table, Simulation)
- [2043. Simple Bank System](15-thiet-ke-cau-truc-du-lieu.md#p2043) (Array, Hash Table, Simulation)
- [2154. Keep Multiplying Found Values by Two](01-mang-va-bang-bam.md#p2154) (Array, Hash Table, Simulation)
- [2201. Count Artifacts That Can Be Extracted](01-mang-va-bang-bam.md#p2201) (Array, Hash Table, Simulation)

---

## <a id="p0885"></a>885. Spiral Matrix III

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/spiral-matrix-iii/) · [Lời giải 4 ngôn ngữ](../../medium/0885-spiral-matrix-iii/) · **[▶ Xem hoạt hình](../../medium/0885-spiral-matrix-iii/animation.html)**

### Bài toán hỏi gì

Đứng ở một ô cho trước trong lưới `rows × cols`, quay mặt về hướng đông, rồi đi theo hình xoắn ốc **theo chiều kim đồng hồ, loang dần ra ngoài**. Đường đi có thể ra khỏi lưới rồi quay lại. Liệt kê các ô của lưới theo thứ tự lần đầu được ghé tới, cho đến khi đủ mọi ô.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `spiralMatrixIII(rows: int, cols: int, rStart: int, cStart: int) → int[][]`

```text
rows = 1, cols = 4, rStart = 0, cStart = 0
→ [[0, 0], [0, 1], [0, 2], [0, 3]]

rows = 1, cols = 1, rStart = 0, cStart = 0
→ [[0, 0]]

rows = 2, cols = 2, rStart = 1, cStart = 1
→ [[1, 1], [1, 0], [0, 0], [0, 1]]
```

### Giải thích ví dụ

Ở ví dụ thứ ba, từ ô `(1, 1)` bước sang đông là ra ngoài lưới, xuống nam rồi đi về tây vẫn ở ngoài lưới. Khi rẽ lên bắc, đường đi vào lại lưới qua `(1, 0)` rồi `(0, 0)`, sau đó rẽ sang đông tới `(0, 1)`. Các ô được ghi theo đúng thứ tự ghé đó.

### Giới hạn

- `1 ≤ rows, cols ≤ 100`
- `0 ≤ rStart < rows`
- `0 ≤ cStart < cols`

### Cách nghĩ

- **Ngây thơ:** cố gắng "đi xoắn ốc nhưng chỉ trong lưới", tức là phải tính chỗ rẽ, chỗ nhảy cóc khi đường xoắn ốc tạm ra ngoài biên. Rất dễ sai ở các góc và các trường hợp ô xuất phát nằm sát biên.
- **Quan sát then chốt:** một vòng xoắn ốc mở rộng ra ngoài có **nhịp độ dài cố định**: 1 bước đông, 1 bước nam, 2 bước tây, 2 bước bắc, 3 bước đông, 3 bước nam, ... Mỗi độ dài dùng cho **hai lần rẽ** rồi tăng thêm 1.
- **Đổi góc nhìn:** đừng tránh vùng ngoài lưới. Cứ đi trên **mặt phẳng vô hạn**, và chỉ **ghi lại** vị trí nào rơi vào trong lưới. Như thế logic đi chỉ còn là một vòng lặp đều đặn, còn phần "trong hay ngoài" là một phép kiểm tra đơn giản.
- Vì xoắn ốc cứ lớn dần, sớm muộn nó sẽ phủ hết lưới; ta dừng khi đã gom đủ `rows * cols` ô.
- Đây là mẫu **mô phỏng**: chọn một mô hình đơn giản hơn bài toán (mặt phẳng vô hạn) để quy luật lộ ra, rồi lọc kết quả.

### Kiến thức cần có trước

- Duyệt ma trận theo xoắn ốc kiểu cổ điển ([54. Spiral Matrix](#p0054)).
- Biểu diễn hướng đi bằng mảng `(dr, dc)` và phép quay phải `d = (d + 1) % 4`.

### Ý tưởng và sơ đồ

Nhịp độ dài các đoạn thẳng của xoắn ốc:

```mermaid
flowchart LR
    A["Đông 1"] --> B["Nam 1"] --> C["Tây 2"] --> D["Bắc 2"] --> E["Đông 3"] --> F["Nam 3"] --> G["Tây 4"] --> H["..."]
```

Mỗi bước nhỏ trong một đoạn được xử lý giống nhau:

```mermaid
flowchart TD
    S["Bước 1 ô theo hướng hiện tại"] --> Q{"Ô mới nằm trong lưới?"}
    Q -- "Có" --> ADD["Thêm vào kết quả"]
    Q -- "Không" --> SKIP["Bỏ qua, vẫn đi tiếp"]
    ADD --> C{"Đủ rows × cols ô?"}
    SKIP --> C
    C -- "Chưa" --> S
    C -- "Đủ" --> R(["Trả kết quả"])
```

Ví dụ lưới `2 × 2`, bắt đầu ở `(1, 1)`: đông 1 bước ra `(1, 2)` (ngoài, bỏ), nam 1 bước ra `(2, 2)` (ngoài), tây 2 bước qua `(2, 1)`, `(2, 0)` (ngoài), bắc 2 bước qua `(1, 0)` (trong), `(0, 0)` (trong), rồi đông 3 bước qua `(0, 1)` (trong). Kết quả `[[1,1],[1,0],[0,0],[0,1]]`.

### Các bước giải

1. Đưa ô xuất phát vào kết quả; `step = 1`, hướng ban đầu là đông.
2. Lặp khi kết quả chưa đủ `rows * cols` ô:
   - lặp hai lần: đi `step` ô theo hướng hiện tại, thêm những ô nằm trong lưới; sau đó rẽ phải;
   - tăng `step` thêm 1.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(max(rows, cols)²): xoắn ốc phải lan tới góc xa nhất, nên cạnh của nó cỡ `2 * max(rows, cols)`, tổng số bước đi tỉ lệ với bình phương cạnh.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Khi biên làm logic rối, hãy thử **bỏ qua biên trong lúc đi** và chỉ lọc khi ghi nhận.
- Xoắn ốc ra ngoài có nhịp `1, 1, 2, 2, 3, 3, ...`; xoắn ốc thu vào (bài 54) thì ngược lại, độ dài giảm dần theo biên.
- Điều kiện dừng nên dựa trên **số ô đã thu được**, không dựa trên vị trí, để tránh lặp vô hạn hoặc dừng sớm.

### Bài nâng cao gợi ý

- [54. Spiral Matrix](#p0054): xoắn ốc thu vào bên trong ma trận, quản lý bốn biên.
- [59. Spiral Matrix II](#p0059): sinh ma trận xoắn ốc, cùng kỹ thuật biên.
- [2326. Spiral Matrix IV](#p2326): điền danh sách liên kết vào ma trận theo xoắn ốc.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p0950"></a>950. Reveal Cards In Increasing Order

**Độ khó:** Trung bình · **Tag:** Array, Queue, Sorting, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/reveal-cards-in-increasing-order/) · [Lời giải 4 ngôn ngữ](../../medium/0950-reveal-cards-in-increasing-order/) · **[▶ Xem hoạt hình](../../medium/0950-reveal-cards-in-increasing-order/animation.html)**

### Bài toán hỏi gì

Các lá bài được lật theo quy tắc: lật lá trên cùng, rồi chuyển lá trên cùng tiếp theo xuống đáy, lặp lại cho tới hết. Hãy sắp xếp một bộ bài (các giá trị khác nhau) sao cho quy trình này lật ra các lá theo thứ tự tăng dần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `deckRevealedIncreasing(deck: int[]) → int[]`

```text
deck = [17, 13, 11, 2, 3, 5, 7]
→ [2, 13, 3, 11, 5, 17, 7]

deck = [1, 1000]
→ [1, 1000]

deck = [42]
→ [42]
```

### Giải thích ví dụ

Với bộ bài `[2, 13, 3, 11, 5, 17, 7]`: lật 2, chuyển 13 xuống đáy; lật 3, chuyển 11; lật 5, chuyển 17; lật 7, chuyển 13. Còn lại `[11, 17, 13]`: lật 11, chuyển 17, rồi lật 13 và cuối cùng là 17. Thứ tự lật ra đúng là 2, 3, 5, 7, 11, 13, 17.

### Giới hạn

- `1 ≤ deck.length ≤ 1000`
- `1 ≤ deck[i] ≤ 10⁶`
- Các giá trị trong `deck` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị rồi mô phỏng, O(n! · n). Hoặc cố "đi ngược" quy trình một cách mò mẫm.
- **Quan sát then chốt:** quy trình lật **không hề nhìn vào giá trị** lá bài. Với bộ bài có `n` lá, vị trí nào được lật đầu tiên, thứ hai, ... luôn cố định, chỉ phụ thuộc vào `n`.
- Vậy hãy mô phỏng quy trình trên **các vị trí** `0..n-1` thay vì trên lá bài. Vị trí thứ `k` bị lật ra phải chứa lá bài nhỏ thứ `k`.
- Quy trình "lấy ở đầu, chuyển lá kế xuống đáy" chính là thao tác trên **hàng đợi**.
- (Cách khác: đi ngược từ lá lớn nhất, dùng hàng đợi hai đầu để "tháo" quy trình. Cách mô phỏng vị trí dễ nghĩ và dễ đúng hơn.)

### Kiến thức cần có trước

- Hàng đợi (FIFO); trong JS/TS có thể dùng mảng kèm chỉ số đầu để tránh `shift()` tốn O(n).
- Sắp xếp.
- Ý tưởng tách **cấu trúc của quy trình** khỏi **dữ liệu**: mô phỏng trên chỉ số rồi mới đặt dữ liệu vào.

### Ý tưởng và sơ đồ

Với 7 lá, mô phỏng trên hàng đợi vị trí `[0, 1, 2, 3, 4, 5, 6]` cho thứ tự lật vị trí là `0, 2, 4, 6, 3, 1, 5`:

```mermaid
flowchart LR
    Q0["[0,1,2,3,4,5,6]<br/>lật 0, 1 xuống đáy"] --> Q1["[2,3,4,5,6,1]<br/>lật 2, 3 xuống đáy"]
    Q1 --> Q2["[4,5,6,1,3]<br/>lật 4, 5 xuống đáy"]
    Q2 --> Q3["[6,1,3,5]<br/>lật 6, 1 xuống đáy"]
    Q3 --> Q4["[3,5,1]<br/>lật 3, 5 xuống đáy"]
    Q4 --> Q5["[1,5]<br/>lật 1, 5 xuống đáy"]
    Q5 --> Q6["[5]<br/>lật 5"]
```

Đặt các lá đã sắp xếp `[2, 3, 5, 7, 11, 13, 17]` vào các vị trí theo thứ tự đó:

```mermaid
flowchart TD
    S["Thứ tự lật vị trí: 0, 2, 4, 6, 3, 1, 5"] --> A["vị trí 0 = 2, vị trí 2 = 3<br/>vị trí 4 = 5, vị trí 6 = 7"]
    A --> B["vị trí 3 = 11, vị trí 1 = 13<br/>vị trí 5 = 17"]
    B --> R(["Bộ bài: [2, 13, 3, 11, 5, 17, 7]"])
```

### Các bước giải

1. Sắp xếp các lá tăng dần.
2. Đưa các vị trí `0..n-1` vào hàng đợi.
3. Với mỗi lá theo thứ tự tăng: lấy vị trí ở đầu hàng đợi và đặt lá vào đó; nếu hàng đợi còn phần tử, chuyển vị trí ở đầu xuống cuối.
4. Trả về mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, mô phỏng O(n).
- **Bộ nhớ:** O(n) cho hàng đợi và kết quả.

### Sau bài này bạn nên biết

- Khi một quy trình chỉ hoán đổi vị trí mà không so sánh giá trị, hãy **mô phỏng trên chỉ số** để tìm hoán vị, rồi áp dữ liệu vào.
- Hàng đợi là công cụ tự nhiên cho các trò "đếm vòng tròn", "chuyển xuống cuối".
- Trong JS/TS, `Array.prototype.shift()` là O(n); dùng chỉ số đầu hoặc deque để giữ O(1).

### Bài nâng cao gợi ý

- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823): mô phỏng loại bỏ vòng tròn bằng hàng đợi (bài toán Josephus).
- [649. Dota2 Senate](11-tham-lam.md#p0649): hàng đợi mô phỏng các lượt luân phiên.
- [406. Queue Reconstruction by Height](11-tham-lam.md#p0406): dựng lại một thứ tự từ mô tả về vị trí, cần chọn đúng thứ tự xử lý.

### Bài liên quan (cùng tag)

- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Simulation, Sorting)
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700) (Array, Queue, Simulation)
- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823) (Array, Queue, Simulation)
- [2071. Maximum Number of Tasks You Can Assign](08-tim-kiem-nhi-phan.md#p2071) (Array, Queue, Sorting)
- [2073. Time Needed to Buy Tickets](#p2073) (Array, Queue, Simulation)
- [2154. Keep Multiplying Found Values by Two](01-mang-va-bang-bam.md#p2154) (Array, Simulation, Sorting)

---

## <a id="p0985"></a>985. Sum of Even Numbers After Queries

**Độ khó:** Trung bình · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-even-numbers-after-queries/) · [Lời giải 4 ngôn ngữ](../../medium/0985-sum-of-even-numbers-after-queries/) · **[▶ Xem hoạt hình](../../medium/0985-sum-of-even-numbers-after-queries/animation.html)**

### Bài toán hỏi gì

Mỗi truy vấn `[val, index]` cộng `val` vào một phần tử của mảng. Sau mỗi truy vấn, cho biết tổng các phần tử **chẵn** của mảng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumEvenAfterQueries(nums: int[], queries: int[][]) → int[]`

```text
nums = [1, 2, 3, 4], queries = [[1, 0], [-3, 1], [-4, 0], [2, 3]]
→ [8, 6, 2, 4]

nums = [1], queries = [[4, 0]]
→ [0]

nums = [0], queries = [[0, 0], [1, 0], [-1, 0]]
→ [0, 0, 0]
```

### Giải thích ví dụ

Sau truy vấn đầu, mảng là `[2, 2, 3, 4]`, tổng các số chẵn là `2 + 2 + 4 = 8`. Tiếp theo `[2, -1, 3, 4]` cho `2 + 4 = 6`, `[-2, -1, 3, 4]` cho `-2 + 4 = 2`, và `[-2, -1, 3, 6]` cho `-2 + 6 = 4`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- `1 ≤ queries.length ≤ 10⁴`
- `-10⁴ ≤ val_i ≤ 10⁴`
- `0 ≤ index_i < nums.length`

### Cách nghĩ

- **Ngây thơ:** sau mỗi truy vấn, duyệt lại cả mảng để tính tổng số chẵn: O(n) mỗi truy vấn, tổng O(n · q) = 10⁸ trong trường hợp xấu.
- **Câu hỏi đúng:** một truy vấn thay đổi **một** phần tử, vậy tổng số chẵn thay đổi thế nào? Chỉ phần đóng góp của phần tử đó thay đổi; mọi phần tử khác giữ nguyên đóng góp.
- **Cập nhật gia tăng:** giữ biến `even` là tổng hiện tại. Trước khi sửa, nếu giá trị cũ chẵn thì **rút nó ra** khỏi tổng; sau khi sửa, nếu giá trị mới chẵn thì **thêm vào**. Bốn trường hợp (chẵn→chẵn, chẵn→lẻ, lẻ→chẵn, lẻ→lẻ) đều được hai dòng này xử lý, không cần phân nhánh riêng.
- **Bẫy số âm:** kiểm tra chẵn bằng `x % 2 == 0` là an toàn ở mọi ngôn ngữ. Đừng kiểm tra lẻ bằng `x % 2 == 1`: trong JS/TS/C#, `-3 % 2 = -1`.

### Kiến thức cần có trước

- Tư duy "bất biến được duy trì" (invariant): một biến luôn phản ánh đúng trạng thái sau mỗi thao tác.
- Phép chia lấy dư với số âm.

### Ý tưởng và sơ đồ

Một truy vấn chỉ chạm vào đóng góp của đúng một phần tử:

```mermaid
flowchart TD
    Q["Truy vấn [val, idx]"] --> A{"nums[idx] cũ chẵn?"}
    A -- "Có" --> A1["even -= nums[idx]"]
    A -- "Không" --> U
    A1 --> U["nums[idx] += val"]
    U --> B{"nums[idx] mới chẵn?"}
    B -- "Có" --> B1["even += nums[idx]"]
    B -- "Không" --> R
    B1 --> R(["Ghi lại even"])
```

Ví dụ `nums = [1, 2, 3, 4]` (tổng chẵn ban đầu 6), truy vấn `[1,0], [-3,1], [-4,0], [2,3]`:

```mermaid
flowchart LR
    S["[1,2,3,4]<br/>even = 6"] --> Q1["+1 vào ô 0: 1→2<br/>lẻ→chẵn, +2<br/>even = 8"]
    Q1 --> Q2["-3 vào ô 1: 2→-1<br/>chẵn→lẻ, -2<br/>even = 6"]
    Q2 --> Q3["-4 vào ô 0: 2→-2<br/>chẵn→chẵn, -2 rồi +(-2)<br/>even = 2"]
    Q3 --> Q4["+2 vào ô 3: 4→6<br/>chẵn→chẵn, -4 rồi +6<br/>even = 4"]
```

### Các bước giải

1. Sao chép mảng và tính tổng các phần tử chẵn ban đầu.
2. Với mỗi truy vấn: nếu giá trị cũ chẵn thì trừ khỏi tổng; cộng `val`; nếu giá trị mới chẵn thì cộng vào tổng; ghi lại tổng.
3. Trả về danh sách tổng.

### Độ phức tạp

- **Thời gian:** O(n + q): một lượt tính ban đầu và O(1) mỗi truy vấn.
- **Bộ nhớ:** O(n) cho bản sao cộng mảng kết quả.

### Sau bài này bạn nên biết

- Khi mỗi thao tác chỉ sửa một phần nhỏ dữ liệu, hãy **duy trì đáp án gia tăng**: rút đóng góp cũ, thêm đóng góp mới.
- Mẫu "rút ra rồi thêm vào" tránh phải liệt kê mọi tổ hợp trước/sau.
- Kiểm tra tính chẵn lẻ của số âm cẩn thận theo ngôn ngữ.
- Nếu truy vấn hỏi tổng trên **một đoạn** thay vì cả mảng, cần cấu trúc mạnh hơn như Fenwick tree hay segment tree.

### Bài nâng cao gợi ý

- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303): tổng đoạn trên mảng không đổi bằng tổng tiền tố.
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307): vừa sửa phần tử vừa hỏi tổng đoạn, cần Fenwick tree hoặc segment tree.
- [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109): nhiều cập nhật trên đoạn, xử lý bằng mảng hiệu.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [495. Teemo Attacking](#p0495) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)

---

## <a id="p0999"></a>999. Available Captures for Rook

**Độ khó:** Dễ · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/available-captures-for-rook/) · [Lời giải 4 ngôn ngữ](../../easy/0999-available-captures-for-rook/) · **[▶ Xem hoạt hình](../../easy/0999-available-captures-for-rook/animation.html)**

### Bài toán hỏi gì

Trên bàn cờ 8 × 8 có đúng một quân xe trắng `R`, một số tượng trắng `B`, một số tốt đen `p` và ô trống `.`. Đếm số quân tốt mà xe đang tấn công được, tức là tới được theo hàng hoặc cột mà không phải đi qua quân nào khác.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numRookCaptures(board: string[][]) → int`

```text
board = [[".", ".", ".", ".", ".", ".", ".", "."],
         [".", ".", ".", "p", ".", ".", ".", "."],
         [".", ".", ".", "R", ".", ".", ".", "p"],
         [".", ".", ".", ".", ".", ".", ".", "."],
         [".", ".", ".", ".", ".", ".", ".", "."],
         [".", ".", ".", "p", ".", ".", ".", "."],
         [".", ".", ".", ".", ".", ".", ".", "."],
         [".", ".", ".", ".", ".", ".", ".", "."]]
→ 3
```

### Giải thích ví dụ

Xe đứng ở hàng 2, cột 3. Đi lên gặp ngay tốt ở hàng 1, đi xuống gặp tốt ở hàng 5, đi sang phải gặp tốt ở cột 7, và giữa đường không có quân nào chắn. Bên trái không có tốt, nên xe tấn công được 3 quân.

### Giới hạn

- `board.length = 8`
- `board[i].length = 8`
- `board[i][j]` là `'R'`, `'.'`, `'B'` hoặc `'p'`
- Có đúng một ô với `board[i][j] = 'R'`

### Cách nghĩ

- Đây là bài **mô phỏng**: không cần thuật toán phức tạp, chỉ cần mô hình đúng luật.
- **Quan sát:** theo mỗi hướng, tầm của xe dừng ở **quân đầu tiên** gặp phải (hoặc mép bàn cờ). Vậy chỉ có tối đa 4 ô quan trọng: quân đầu tiên theo mỗi hướng. Ăn được khi và chỉ khi quân đó là `p`.
- Một lỗi hay gặp: đếm mọi quân tốt trên cùng hàng/cột với xe, quên rằng quân tượng (hoặc tốt khác) chắn đường. Tốt chắn tốt: chỉ quân tốt gần nhất bị ăn.
- Dùng mảng hướng `(dr, dc)` để viết một vòng lặp thay vì bốn đoạn mã gần giống nhau.

### Kiến thức cần có trước

- Duyệt ma trận hai chiều.
- Kỹ thuật mảng hướng cho lưới (4 hướng).

### Ý tưởng và sơ đồ

Một hàng của bàn cờ chứa xe, đọc từ xe sang phải: `R . B p`. Quân đầu tiên gặp là `B`, nên tốt phía sau an toàn.

```mermaid
flowchart LR
    R["R"] --> E1["."] --> B["B<br/>dừng: không phải tốt"]
    B -. "bị chắn" .-> P["p"]
```

Thủ tục cho một hướng:

```mermaid
flowchart TD
    S["Bắt đầu cạnh xe theo hướng (dr, dc)"] --> Q{"Còn trong bàn cờ?"}
    Q -- "Không" --> Z(["Hướng này: 0"])
    Q -- "Có" --> E{"Ô trống?"}
    E -- "Có" --> M["Đi tiếp một ô"] --> Q
    E -- "Không" --> P{"Là p?"}
    P -- "Có" --> O(["Hướng này: 1"])
    P -- "Không" --> Z
```

### Các bước giải

1. Tìm vị trí xe.
2. Với mỗi hướng trong `(1,0), (-1,0), (0,1), (0,-1)`: bước dần ra xa cho tới khi ra khỏi bàn hoặc gặp quân.
3. Nếu quân gặp là `p`, tăng bộ đếm.
4. Trả bộ đếm (từ 0 tới 4).

### Độ phức tạp

- **Thời gian:** O(n²) để tìm xe và O(n) cho bốn hướng; với bàn cờ 8 × 8 cố định là hằng số.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài mô phỏng đòi hỏi đọc kỹ luật: "tấn công" nghĩa là quân đầu tiên trên đường đi, không phải mọi quân trên hàng.
- Mảng hướng giúp mã ngắn, ít lỗi sao chép; mẫu này dùng lại cho mọi bài lưới.
- Bước ra khỏi xe trước khi kiểm tra, để không coi chính ô của xe là quân chắn.
- Trong C# bàn cờ là `char[][]`, so sánh với `'p'`; trong JS/TS là chuỗi một ký tự.

### Bài nâng cao gợi ý

- [1222. Queens That Can Attack the King](#p1222): cùng ý tưởng quét theo hướng, nhưng 8 hướng và nhìn từ phía vua.
- [51. N-Queens](09-quay-lui.md#p0051): kiểm tra hàng, cột và đường chéo bị tấn công, trong khung quay lui.
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): một bài kiểm tra luật trên bàn 9 × 9, luyện duyệt hàng, cột và khối.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p1030"></a>1030. Matrix Cells in Distance Order

**Độ khó:** Dễ · **Tag:** Array, Math, Geometry, Sorting, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/matrix-cells-in-distance-order/) · [Lời giải 4 ngôn ngữ](../../easy/1030-matrix-cells-in-distance-order/) · **[▶ Xem hoạt hình](../../easy/1030-matrix-cells-in-distance-order/animation.html)**

### Bài toán hỏi gì

Cho một lưới `rows x cols` và một ô tâm `(rCenter, cCenter)`. Hãy liệt kê tất cả các ô của lưới theo thứ tự khoảng cách Manhattan đến ô tâm tăng dần; các ô cách đều nhau có thể đứng theo thứ tự bất kỳ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `allCellsDistOrder(rows: int, cols: int, rCenter: int, cCenter: int) → int[][]`

```text
rows = 1, cols = 2, rCenter = 0, cCenter = 0
→ [[0, 0], [0, 1]]

rows = 2, cols = 2, rCenter = 0, cCenter = 1
→ [[0, 1], [0, 0], [1, 1], [1, 0]]

rows = 2, cols = 3, rCenter = 1, cCenter = 2
→ [[1, 2], [0, 2], [1, 1], [0, 1], [1, 0], [0, 0]]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Ở ví dụ thứ hai, tâm là ô `(0, 1)` với khoảng cách 0. Hai ô `(0, 0)` và `(1, 1)` cùng cách tâm 1 nên đứng tiếp theo, đổi chỗ cho nhau cũng được. Ô `(1, 0)` cách tâm `1 + 1 = 2` nên đứng cuối.

### Giới hạn

- `1 ≤ rows, cols ≤ 100`
- `0 ≤ rCenter < rows`
- `0 ≤ cCenter < cols`

### Cách nghĩ

- **Ngây thơ:** tạo danh sách mọi ô, rồi sắp xếp theo khoảng cách `|r - rCenter| + |c - cCenter|`. Đúng, tốn O(R·C · log(R·C)). Với lưới 100 x 100 thì vẫn ổn, nên đây là lời giải chấp nhận được.
- **Câu hỏi mở khóa:** khóa sắp xếp ở đây là gì? Là một **số nguyên nhỏ**, không bao giờ vượt quá `(rows - 1) + (cols - 1)`. Khi khóa là số nguyên trong một miền hẹp, không cần so sánh: chỉ việc **bỏ từng ô vào "xô" của khoảng cách của nó** rồi đọc các xô từ 0 trở lên. Đó là sắp xếp theo xô (bucket sort), hay sắp xếp đếm.
- **Một cách nhìn khác:** các ô cùng khoảng cách `d` tạo thành một "hình thoi" quanh tâm; BFS từ ô tâm cũng sinh ra đúng thứ tự này theo từng lớp. Nhưng BFS cần hàng đợi và mảng đánh dấu, còn xô thì đơn giản hơn nhiều.
- Vì có nhiều đáp án hợp lệ, bộ kiểm thử không so sánh với một danh sách cố định mà kiểm tra **tính chất**: mỗi ô xuất hiện đúng một lần và khoảng cách không bao giờ giảm.

### Kiến thức cần có trước

- Khoảng cách Manhattan trên lưới.
- Sắp xếp với khóa tùy biến, và ý tưởng sắp xếp đếm / sắp xếp theo xô ([75. Sort Colors](02-hai-con-tro.md#p0075) là ví dụ sắp xếp đếm với ba giá trị).
- Duyệt lưới hai chiều bằng hai vòng lặp lồng nhau.

### Ý tưởng và sơ đồ

Ví dụ lưới `2 x 3`, tâm `(1, 2)`. Khoảng cách lớn nhất là `1 + 2 = 3`, nên cần 4 xô:

```mermaid
flowchart LR
    G["Lưới 2 x 3, tâm (1, 2)"] --> B0["xô 0: (1,2)"]
    G --> B1["xô 1: (0,2), (1,1)"]
    G --> B2["xô 2: (0,1), (1,0)"]
    G --> B3["xô 3: (0,0)"]
    B0 --> R(["Nối xô 0, 1, 2, 3:<br/>(1,2) (0,2) (1,1) (0,1) (1,0) (0,0)"])
    B1 --> R
    B2 --> R
    B3 --> R
```

Vì sao không cần so sánh: vị trí của một ô trong kết quả chỉ phụ thuộc vào **số hiệu xô** của nó. Mọi ô ở xô `d` đều đứng trước mọi ô ở xô `d + 1`, còn trong cùng một xô thì thứ tự không quan trọng.

```mermaid
flowchart TD
    A["Với mỗi ô (r, c)"] --> D["d = |r - rCenter| + |c - cCenter|"]
    D --> P["thêm (r, c) vào buckets[d]"]
    P --> Q{"còn ô?"}
    Q -- "Có" --> A
    Q -- "Không" --> O(["đọc buckets[0], buckets[1], ... theo thứ tự"])
```

### Các bước giải

1. Tạo `rows + cols - 1` xô rỗng.
2. Duyệt mọi ô `(r, c)`, tính `d` và thêm ô vào `buckets[d]`.
3. Nối các xô theo `d` tăng dần và trả về.

### Độ phức tạp

- **Thời gian:** O(rows · cols): mỗi ô được xử lý một lần, số xô nhỏ hơn số ô cộng một.
- **Bộ nhớ:** O(rows · cols) cho các xô và kết quả.

### Sau bài này bạn nên biết

- Khi khóa sắp xếp là **số nguyên trong miền nhỏ**, sắp xếp theo xô cho O(n + miền) thay vì O(n log n).
- Các ô cùng khoảng cách Manhattan đến một điểm nằm trên một hình thoi; BFS trên lưới không vật cản cũng sinh ra các lớp hình thoi này.
- Bài có nhiều đáp án hợp lệ thì phải kiểm tra bằng tính chất, không so sánh chuỗi kết quả: một bài học tốt khi tự viết test.
- Đừng quên ô tâm (khoảng cách 0) và các lưới một hàng / một cột.

### Bài nâng cao gợi ý

- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): lấy k điểm gần nhất; dùng heap hoặc quickselect thay vì sắp xếp toàn bộ.
- [542. 01 Matrix](14-do-thi-bfs-dfs.md#p0542): khoảng cách đến ô 0 gần nhất cho mọi ô, BFS đa nguồn theo lớp.
- [1162. As Far from Land as Possible](14-do-thi-bfs-dfs.md#p1162): cũng là BFS đa nguồn với khoảng cách Manhattan trên lưới.
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): một ứng dụng khác của sắp xếp theo xô, với khóa là tần suất.

### Bài liên quan (cùng tag)

- [883. Projection Area of 3D Shapes](05-toan-va-bit.md#p0883) (Array, Geometry, Math, Matrix)
- [892. Surface Area of 3D Shapes](05-toan-va-bit.md#p0892) (Array, Geometry, Math, Matrix)
- [939. Minimum Area Rectangle](05-toan-va-bit.md#p0939) (Array, Geometry, Math, Sorting)
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Array, Geometry, Math, Sorting)
- [1610. Maximum Number of Visible Points](05-toan-va-bit.md#p1610) (Array, Geometry, Math, Sorting)
- [1878. Get Biggest Three Rhombus Sums in a Grid](#p1878) (Array, Math, Matrix, Sorting)

---

## <a id="p1041"></a>1041. Robot Bounded In Circle

**Độ khó:** Trung bình · **Tag:** Math, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/robot-bounded-in-circle/) · [Lời giải 4 ngôn ngữ](../../medium/1041-robot-bounded-in-circle/) · **[▶ Xem hoạt hình](../../medium/1041-robot-bounded-in-circle/animation.html)**

### Bài toán hỏi gì

Một robot bắt đầu ở gốc tọa độ, quay mặt về hướng bắc, và lặp lại mãi một chuỗi lệnh: `G` đi tới một bước, `L` và `R` quay trái hoặc phải 90 độ. Hỏi robot có luôn ở trong một vùng giới hạn (không đi xa vô tận) hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isRobotBounded(instructions: string) → bool`

```text
instructions = "GGLLGG"
→ true

instructions = "GG"
→ false

instructions = "GL"
→ true
```

### Giải thích ví dụ

Robot đi lên 2 bước tới `(0, 2)`, quay trái hai lần thành hướng nam, rồi đi 2 bước về đúng `(0, 0)`. Lượt sau nó đi xuống `(0, -2)` rồi lại quay về gốc. Nó cứ lặp như vậy và không bao giờ đi xa, nên trả về `true`.

### Giới hạn

- `1 ≤ instructions.length ≤ 100`
- `instructions[i]` là `'G'`, `'L'` hoặc `'R'`

### Cách nghĩ

- **Ngây thơ:** mô phỏng thật nhiều lần và xem robot có đi xa không. Nhưng "nhiều" là bao nhiêu? Không có ngưỡng rõ ràng, nên cần một lập luận.
- **Câu hỏi mở khóa:** sau **một lượt** chạy chuỗi, robot ở vị trí `(x, y)` và quay về một hướng nào đó. Lượt sau sẽ lặp lại đúng độ dịch chuyển đó, nhưng **xoay** theo hướng mới. Vậy cái gì quyết định robot có quay về hay không?
  - Về lại gốc sau một lượt: lặp vòng đó mãi, bị chặn.
  - Vẫn hướng bắc nhưng đã dịch chuyển: mỗi lượt cộng thêm cùng một vectơ, robot trôi ra xa vô tận.
  - Quay hướng khác bắc: các vectơ dịch chuyển bị xoay 90° hoặc 180° mỗi lượt. Sau 4 lượt (hoặc 2 lượt nếu quay hướng nam), tổng bốn vectơ xoay triệt tiêu nhau, robot về gốc.
- Vậy chỉ cần mô phỏng **một lượt** rồi kiểm tra hai điều kiện.

### Kiến thức cần có trước

- Biểu diễn hướng bằng vectơ `(dx, dy)`; quay trái: `(-dy, dx)`, quay phải: `(dy, -dx)`.
- Tổng các vectơ xoay đều quanh một vòng bằng 0.

### Ý tưởng và sơ đồ

Ví dụ `"GL"`: sau một lượt robot ở `(0, 1)`, quay về hướng tây. Bốn lượt vẽ thành một hình vuông và quay về gốc:

```mermaid
flowchart LR
    P0["(0, 0)<br/>hướng bắc"] -- "lượt 1" --> P1["(0, 1)<br/>hướng tây"]
    P1 -- "lượt 2" --> P2["(-1, 1)<br/>hướng nam"]
    P2 -- "lượt 3" --> P3["(-1, 0)<br/>hướng đông"]
    P3 -- "lượt 4" --> P4["(0, 0)<br/>hướng bắc"]
```

Quyết định sau một lượt:

```mermaid
flowchart TD
    S["Mô phỏng chuỗi một lần"] --> O{"Về lại (0, 0)?"}
    O -- "Có" --> T(["Bị chặn"])
    O -- "Không" --> D{"Vẫn hướng bắc?"}
    D -- "Có" --> F(["Trôi ra xa: không bị chặn"])
    D -- "Không" --> T
```

### Các bước giải

1. Đặt `x = y = 0`, hướng `(dx, dy) = (0, 1)`.
2. Duyệt chuỗi: `G` cộng hướng vào vị trí, `L` đổi hướng thành `(-dy, dx)`, `R` đổi thành `(dy, -dx)`.
3. Trả true nếu `(x, y) = (0, 0)` hoặc hướng khác `(0, 1)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt qua chuỗi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với quá trình **lặp vô hạn**, hãy phân tích **một chu kỳ** và xem chu kỳ đó biến đổi trạng thái thế nào.
- Quay bằng phép biến đổi vectơ gọn hơn nhiều so với bảng tra hướng và câu lệnh if dài.
- Đối xứng quay: bốn vectơ xoay 90° liên tiếp luôn có tổng bằng 0; đây là lý do nhiều nhất 4 lượt là đủ.

### Bài nâng cao gợi ý

- [657. Robot Return to Origin](04-xu-ly-chuoi.md#p0657): bài khởi động, chỉ cần kiểm tra vị trí sau một lượt.
- [874. Walking Robot Simulation](#p0874): mô phỏng robot với chướng ngại vật, dùng cùng cách biểu diễn hướng.
- [54. Spiral Matrix](#p0054): duyệt xoắn ốc, luyện thao tác đổi hướng.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation, String)
- [412. Fizz Buzz](#p0412) (Math, Simulation, String)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Math, Simulation, String)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Math, Simulation, String)
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592) (Math, Simulation, String)

---

## <a id="p1222"></a>1222. Queens That Can Attack the King

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/queens-that-can-attack-the-king/) · [Lời giải 4 ngôn ngữ](../../medium/1222-queens-that-can-attack-the-king/) · **[▶ Xem hoạt hình](../../medium/1222-queens-that-can-attack-the-king/animation.html)**

### Bài toán hỏi gì

Trên bàn cờ 8×8 có nhiều quân hậu đen và một quân vua trắng. Liệt kê những quân hậu đang tấn công trực tiếp quân vua: cùng hàng, cùng cột hoặc cùng đường chéo với vua và không bị quân hậu khác chắn giữa. Thứ tự kết quả không quan trọng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `queensAttacktheKing(queens: int[][], king: int[]) → int[][]`

```text
queens = [[0, 1], [1, 0], [4, 0], [0, 4], [3, 3], [2, 4]]
king = [0, 0]
→ [[0, 1], [1, 0], [3, 3]]

queens = [[0, 0], [1, 1], [2, 2], [3, 4], [3, 5], [4, 4], [4, 5]]
king = [3, 3]
→ [[2, 2], [3, 4], [4, 4]]

queens = [[5, 6]], king = [0, 0]
→ []
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Vua ở `(0, 0)`. Hậu `(0, 1)` cùng hàng, `(1, 0)` cùng cột và `(3, 3)` cùng đường chéo, đều không bị chắn. Hậu `(0, 4)` bị `(0, 1)` chắn, hậu `(4, 0)` bị `(1, 0)` chắn, còn `(2, 4)` không cùng đường nào với vua.

### Giới hạn

- `1 ≤ queens.length < 64`
- `queens[i].length = king.length = 2`
- `0 ≤ xQueen_i, yQueen_i, xKing, yKing < 8`
- Các vị trí đã cho đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** với từng quân hậu, kiểm tra nó có thẳng hàng với vua không, rồi kiểm tra mọi quân hậu khác xem có nằm chắn giữa không. Với q quân hậu, mất O(q²), lại phải viết nhiều điều kiện hình học dễ sai.
- **Đổi góc nhìn:** thay vì hỏi "quân hậu này có tới được vua không", hãy đứng **ở vị trí vua** và nhìn ra ngoài. Mọi quân hậu tấn công vua đều nằm trên một trong **8 tia** xuất phát từ vua (4 hướng thẳng, 4 hướng chéo).
- **Quan sát then chốt:** trên mỗi tia, **chỉ quân hậu gần nhất** tấn công được; mọi quân phía sau đều bị nó chắn. Vậy mỗi tia cho tối đa một đáp án, tổng cộng tối đa 8.
- Bàn cờ cố định 8×8 nên mỗi tia đi tối đa 7 bước: mô phỏng trực tiếp là đủ nhanh và rất khó sai.

### Kiến thức cần có trước

- Duyệt lưới theo vectơ hướng `(dr, dc)` và kiểm tra biên.
- Tập hợp (set) hoặc mảng đánh dấu để hỏi "ô này có quân hậu không" trong O(1).
- Cách đi của quân hậu, như trong [51. N-Queens](09-quay-lui.md#p0051) (N-Queens).

### Ý tưởng và sơ đồ

Tám hướng là mọi cặp `(dr, dc)` với `dr, dc ∈ {-1, 0, 1}` trừ `(0, 0)`. Trên mỗi tia, bước từng ô cho đến khi gặp quân hậu hoặc ra khỏi bàn cờ.

Ví dụ: vua ở `(3, 3)`, các quân hậu ở `(0,0) (1,1) (2,2) (3,4) (3,5) (4,4) (4,5)`.

```mermaid
flowchart TD
    K(["Vua (3, 3)"]) --> D1["Chéo trái-trên:<br/>(2,2) có hậu → nhận"]
    K --> D2["Phải: (3,4) có hậu → nhận<br/>(3,5) bị chắn"]
    K --> D3["Chéo phải-dưới:<br/>(4,4) có hậu → nhận"]
    K --> D4["5 tia còn lại:<br/>ra khỏi bàn cờ, không gặp ai"]
    D1 --> N["(1,1), (0,0) phía sau bị chắn"]
```

Kết quả: `[2,2]`, `[3,4]`, `[4,4]`. Lưu ý `(4,5)` không thẳng hàng với vua (lệch 1 hàng, 2 cột) nên không thuộc tia nào.

Quy trình trên một tia:

```mermaid
flowchart TD
    S["Bắt đầu ở ô cạnh vua theo hướng (dr, dc)"] --> B{"Còn trong bàn cờ?"}
    B -- "Không" --> X(["Tia này không có ai"])
    B -- "Có" --> Q{"Ô có quân hậu?"}
    Q -- "Có" --> Y(["Ghi nhận, dừng tia"])
    Q -- "Không" --> M["Bước thêm (dr, dc)"] --> B
```

### Các bước giải

1. Đưa vị trí các quân hậu vào một tập hợp (hoặc mảng boolean 8×8).
2. Với mỗi hướng `(dr, dc)` trong 8 hướng, bắt đầu từ ô kề vua.
3. Khi còn trong bàn cờ: nếu ô có quân hậu thì ghi nhận và dừng tia; nếu không thì đi tiếp.
4. Trả về danh sách đã ghi nhận.

### Độ phức tạp

- **Thời gian:** O(q + 8 · 7): dựng tập hợp, rồi tối đa 7 bước trên mỗi tia.
- **Bộ nhớ:** O(q) cho tập hợp (hoặc O(64) cho mảng đánh dấu).

### Sau bài này bạn nên biết

- **Đảo chiều tìm kiếm:** khi có một mục tiêu và nhiều nguồn, tìm từ mục tiêu ra ngoài thường gọn hơn kiểm tra từng nguồn.
- Viết 8 hướng bằng hai vòng lặp `dr, dc ∈ {-1, 0, 1}` (bỏ `(0, 0)`) tránh phải gõ tay 8 cặp và giảm lỗi.
- Hiệu ứng **chắn** tự nhiên được xử lý bằng việc dừng ở vật cản đầu tiên.

### Bài nâng cao gợi ý

- [999. Available Captures for Rook](#p0999): cùng kỹ thuật đi theo tia từ một quân cờ, chỉ 4 hướng.
- [51. N-Queens](09-quay-lui.md#p0051): đặt n quân hậu không ăn nhau; dùng lại cách kiểm tra hàng, cột, chéo.
- [52. N-Queens II](09-quay-lui.md#p0052): đếm số cách đặt n quân hậu, tối ưu bằng đánh dấu đường chéo.
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): kiểm tra ràng buộc theo hàng, cột, khối trên lưới cố định.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p1260"></a>1260. Shift 2D Grid

**Độ khó:** Dễ · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/shift-2d-grid/) · [Lời giải 4 ngôn ngữ](../../easy/1260-shift-2d-grid/) · **[▶ Xem hoạt hình](../../easy/1260-shift-2d-grid/animation.html)**

### Bài toán hỏi gì

Dịch mọi phần tử của lưới `m x n` lên một bước, lặp lại `k` lần. Một bước dịch đi dọc theo hàng; phần tử cuối hàng sang đầu hàng kế tiếp, phần tử cuối lưới quay về ô đầu tiên. Trả về lưới sau khi dịch.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shiftGrid(grid: int[][], k: int) → int[][]`

```text
grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], k = 1
→ [[9, 1, 2], [3, 4, 5], [6, 7, 8]]

grid = [[3, 8, 1, 9],
        [19, 7, 2, 5],
        [4, 6, 11, 10],
        [12, 0, 21, 13]]
k = 4
→ [[12, 0, 21, 13],
   [3, 8, 1, 9],
   [19, 7, 2, 5],
   [4, 6, 11, 10]]

grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], k = 9
→ [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
```

### Giải thích ví dụ

Mỗi phần tử tiến một ô. Số 3 ở cuối hàng đầu sang đầu hàng hai, số 6 sang đầu hàng ba, còn số 9 ở cuối lưới quay về ô đầu tiên. Lưới thành `[[9, 1, 2], [3, 4, 5], [6, 7, 8]]`.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m ≤ 50`
- `1 ≤ n ≤ 50`
- `-1000 ≤ grid[i][j] ≤ 1000`
- `0 ≤ k ≤ 100`

### Cách nghĩ

- **Ngây thơ:** mô phỏng `k` lần, mỗi lần dịch cả lưới O(m·n). Tổng O(k·m·n), và `k` có thể lớn hơn nhiều so với kích thước lưới.
- **Câu hỏi then chốt:** thứ tự "đi dọc hàng, hết hàng thì xuống đầu hàng sau" chính là thứ tự đọc lưới thành **một mảng phẳng**. Ô `(i, j)` ứng với chỉ số phẳng `p = i·n + j`, và ngược lại `i = p / n`, `j = p % n`.
- Trên mảng phẳng, một bước dịch chỉ là **xoay mảng** sang phải một vị trí. Vậy `k` bước đưa phần tử ở `p` tới `(p + k) mod (m·n)`.
- Dịch `m·n` lần thì lưới quay lại như cũ, nên lấy `k mod (m·n)` trước. Mỗi phần tử được đặt đúng chỗ trong một lần.

### Kiến thức cần có trước

- Chuyển đổi giữa toạ độ 2 chiều và chỉ số phẳng: `p = i·n + j`.
- Xoay mảng và phép modulo ([189. Rotate Array](02-hai-con-tro.md#p0189)).

### Ý tưởng và sơ đồ

Lưới 3 x 3 với `k = 1`: đọc phẳng, xoay, rồi gấp lại.

```mermaid
flowchart LR
    G["Lưới<br/>1 2 3<br/>4 5 6<br/>7 8 9"] --> F["Phẳng<br/>1 2 3 4 5 6 7 8 9"]
    F --> R["Xoay phải 1<br/>9 1 2 3 4 5 6 7 8"]
    R --> B["Gấp lại theo hàng<br/>9 1 2<br/>3 4 5<br/>6 7 8"]
```

Ánh xạ cho từng ô:

```mermaid
flowchart TD
    C["Ô (i, j)"] --> P["p = i·n + j"]
    P --> D["dest = (p + k) mod (m·n)"]
    D --> W["result[dest / n][dest % n] = grid[i][j]"]
```

### Các bước giải

1. `total = m·n`, `k = k mod total`.
2. Tạo lưới kết quả cùng kích thước.
3. Với mỗi ô `(i, j)`: `dest = (i·n + j + k) mod total`, ghi `grid[i][j]` vào `result[dest / n][dest % n]`.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô được đặt một lần.
- **Bộ nhớ:** O(m·n) cho lưới kết quả.

### Sau bài này bạn nên biết

- Lưới đọc theo hàng là một **mảng phẳng trá hình**; nhiều bài lưới trở nên dễ khi nghĩ theo chỉ số phẳng (ví dụ tìm kiếm nhị phân trên ma trận [74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074)).
- Thao tác lặp có chu kỳ: rút gọn số lần bằng modulo trước khi làm.
- Muốn làm tại chỗ với O(1) bộ nhớ: dùng mẹo ba lần đảo ngược trên mảng phẳng như [189. Rotate Array](02-hai-con-tro.md#p0189).

### Bài nâng cao gợi ý

- [189. Rotate Array](02-hai-con-tro.md#p0189): cùng phép xoay trên mảng một chiều, có lời giải tại chỗ.
- [566. Reshape the Matrix](#p0566): dùng đúng ánh xạ chỉ số phẳng để đổi hình dạng ma trận.
- [48. Rotate Image](#p0048): xoay ma trận 90 độ, một kiểu biến đổi lưới khác.
- [74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074): coi ma trận như mảng đã sắp xếp để tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p1275"></a>1275. Find Winner on a Tic Tac Toe Game

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-winner-on-a-tic-tac-toe-game/) · [Lời giải 4 ngôn ngữ](../../easy/1275-find-winner-on-a-tic-tac-toe-game/) · **[▶ Xem hoạt hình](../../easy/1275-find-winner-on-a-tic-tac-toe-game/animation.html)**

### Bài toán hỏi gì

Hai người chơi A và B lần lượt đánh dấu lên bàn cờ caro 3 × 3, A đi trước. Cho danh sách các nước đã đi (luôn hợp lệ), cho biết ai thắng (`"A"` hoặc `"B"`), hay hòa (`"Draw"`, bàn đã kín), hay ván còn dở (`"Pending"`).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `tictactoe(moves: int[][]) → string`

```text
moves = [[0, 0], [2, 0], [1, 1], [2, 1], [2, 2]]
→ "A"

moves = [[0, 0], [1, 1], [0, 1], [0, 2], [1, 0], [2, 0]]
→ "B"

moves = [[0, 0], [1, 1], [2, 0], [1, 0], [1, 2], [2, 1], [0, 1], [0, 2], [2, 2]]
→ "Draw"
```

### Giải thích ví dụ

A đánh các ô `(0, 0)`, `(1, 1)`, `(2, 2)`, đủ ba ô trên một đường chéo nên thắng. B mới chỉ có `(2, 0)` và `(2, 1)`.

### Giới hạn

- `1 ≤ moves.length ≤ 9`
- `moves[i].length = 2`
- `0 ≤ row_i, col_i ≤ 2`
- Không có phần tử lặp lại trong `moves`
- `moves` tuân theo luật chơi cờ caro 3 × 3

### Cách nghĩ

- **Ngây thơ:** dựng bàn cờ 3 × 3, điền hết các nước, rồi kiểm tra 8 đường (3 hàng, 3 cột, 2 đường chéo) cho từng người. Với bàn 3 × 3 thì vậy là đủ nhanh, nhưng cách này không mở rộng tốt cho bàn `n × n` và dễ viết sai khi kiểm tra từng ô.
- **Câu hỏi then chốt:** một đường thuộc về một người khi cả ba ô của nó là của người đó. Có cách nào biết điều này mà không cần nhìn lại ba ô?
- **Mẹo đếm có dấu:** cho mỗi đường một bộ đếm; nước của A cộng `+1`, nước của B cộng `−1` vào mọi đường đi qua ô đó. Một đường đạt `+3` **chỉ khi** cả ba ô là của A, vì một dấu của B kéo tổng xuống và không bao giờ được gỡ ra. Tương tự `−3` cho B.
- Sau mỗi nước chỉ cần xem tối đa 4 bộ đếm: hàng, cột, và hai đường chéo nếu ô nằm trên đó. Ván kết thúc ngay khi có người thắng, nên đường đầu tiên chạm ±3 quyết định kết quả.
- Không ai thắng: đủ 9 nước là hòa, ít hơn là còn dở.

### Kiến thức cần có trước

- Duyệt mảng và xác định chỉ số chẵn/lẻ để biết lượt của ai.
- Nhận biết ô thuộc đường chéo chính (`r == c`) và đường chéo phụ (`r + c == 2`).
- Ý tưởng dùng bộ đếm thay vì lưu toàn bộ trạng thái, như trong [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036).

### Ý tưởng và sơ đồ

Ví dụ các nước `A(0,0), B(2,0), A(1,1), B(2,1), A(2,2)`:

```mermaid
flowchart TD
    M1["A đánh (0,0): rows[0]=1, cols[0]=1, diag=1"] --> M2["B đánh (2,0): rows[2]=-1, cols[0]=0, anti=-1"]
    M2 --> M3["A đánh (1,1): rows[1]=1, cols[1]=1, diag=2, anti=0"]
    M3 --> M4["B đánh (2,1): rows[2]=-2, cols[1]=0"]
    M4 --> M5["A đánh (2,2): rows[2]=-1, cols[2]=1, diag=3"]
    M5 --> W(["diag = 3: A thắng"])
```

Quy trình xử lý một nước đi:

```mermaid
flowchart TD
    A["Nước thứ k tại (r, c)"] --> D["d = +1 nếu k chẵn (A), -1 nếu k lẻ (B)"]
    D --> U["Cộng d vào rows[r], cols[c],<br/>diag nếu r = c, anti nếu r + c = 2"]
    U --> Q{"Một trong các bộ đếm<br/>vừa đổi có |giá trị| = 3?"}
    Q -- "Có" --> W(["Người vừa đi thắng"])
    Q -- "Không" --> N{"Còn nước?"}
    N -- "Còn" --> A
    N -- "Hết" --> F{"Đủ 9 nước?"}
    F -- "Có" --> DR(["Draw"])
    F -- "Không" --> P(["Pending"])
```

### Các bước giải

1. Khởi tạo `rows[3]`, `cols[3]`, `diag`, `anti` bằng 0.
2. Với nước thứ `k` tại `(r, c)`, đặt `d = 1` nếu `k` chẵn, ngược lại `−1`.
3. Cộng `d` vào các bộ đếm của những đường đi qua `(r, c)`.
4. Nếu bộ đếm nào có giá trị tuyệt đối 3, trả về `"A"` khi `d = 1`, `"B"` khi `d = −1`.
5. Hết nước: trả về `"Draw"` nếu có 9 nước, ngược lại `"Pending"`.

### Độ phức tạp

- **Thời gian:** O(m) với m nước đi (tối đa 9); mỗi nước O(1).
- **Bộ nhớ:** O(1), tám bộ đếm. Với bàn `n × n` tổng quát là O(n).

### Sau bài này bạn nên biết

- **Bộ đếm có dấu** (+1/−1) giúp nhận ra một đường "thuần một màu" mà không cần nhìn lại từng ô.
- Mỗi nước chỉ ảnh hưởng tới các đường đi qua nó; chỉ kiểm tra những đường đó.
- Thứ tự kiểm tra: thắng trước, sau đó mới xét hòa. Một nước thứ 9 vẫn có thể là nước thắng.
- Bẫy: ô ở tâm `(1,1)` nằm trên **cả hai** đường chéo, phải cộng vào cả hai.

### Bài nâng cao gợi ý

- [794. Valid Tic-Tac-Toe State](#p0794): ngược lại, cho một bàn cờ và hỏi trạng thái đó có thể đạt được không; cần lý luận về số dấu và người thắng.
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): kiểm tra ràng buộc theo hàng, cột và khối bằng các bộ đếm/tập hợp.
- [37. Sudoku Solver](09-quay-lui.md#p0037): từ kiểm tra chuyển sang giải bằng quay lui với cùng các cấu trúc theo dõi hàng/cột/khối.

### Bài liên quan (cùng tag)

- [2352. Equal Row and Column Pairs](#p2352) (Array, Hash Table, Matrix, Simulation)
- [3242. Design Neighbor Sum Service](15-thiet-ke-cau-truc-du-lieu.md#p3242) (Array, Hash Table, Matrix, Simulation)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)

---

## <a id="p1329"></a>1329. Sort the Matrix Diagonally

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-the-matrix-diagonally/) · [Lời giải 4 ngôn ngữ](../../medium/1329-sort-the-matrix-diagonally/) · **[▶ Xem hoạt hình](../../medium/1329-sort-the-matrix-diagonally/animation.html)**

### Bài toán hỏi gì

Cho một ma trận số nguyên. Sắp xếp tăng dần từng **đường chéo** chạy từ trên trái xuống dưới phải, mỗi đường chéo độc lập với nhau, rồi trả về ma trận.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `diagonalSort(mat: int[][]) → int[][]`

```text
mat = [[3, 3, 1, 1], [2, 2, 1, 2], [1, 1, 1, 2]]
→ [[1, 1, 1, 1], [1, 2, 2, 2], [1, 2, 3, 3]]

mat = [[11, 25, 66, 1, 69, 7],
       [23, 55, 17, 45, 15, 52],
       [75, 31, 36, 44, 58, 8],
       [22, 27, 33, 25, 68, 4],
       [84, 28, 14, 11, 5, 50]]
→ [[5, 17, 4, 1, 52, 7],
   [11, 11, 25, 45, 8, 69],
   [14, 23, 25, 44, 58, 15],
   [22, 27, 31, 36, 50, 66],
   [84, 28, 75, 33, 55, 68]]

mat = [[7]]
→ [[7]]
```

### Giải thích ví dụ

Đường chéo bắt đầu ở góc trên trái là `3, 2, 1`, sắp lại thành `1, 2, 3`. Đường chéo ngay bên phải là `3, 1, 2`, cũng thành `1, 2, 3`. Đường chéo ngay phía dưới là `2, 1`, thành `1, 2`; các đường còn lại đã đúng thứ tự.

### Giới hạn

- `m = mat.length`
- `n = mat[i].length`
- `1 ≤ m, n ≤ 100`
- `1 ≤ mat[i][j] ≤ 100`

### Cách nghĩ

- **Vấn đề thật sự** không nằm ở việc sắp xếp, mà ở việc **duyệt đúng** từng đường chéo.
- **Quan sát 1:** đi dọc một đường chéo thì cả hàng và cột cùng tăng 1, nên hiệu `r - c` không đổi. Mỗi đường chéo ứng với một giá trị `r - c`.
- **Quan sát 2:** mọi đường chéo đều bắt đầu ở **hàng đầu tiên** hoặc **cột đầu tiên**. Vậy có đúng `m + n - 1` đường chéo, và ta biết điểm xuất phát của từng cái.
- Từ đó cách làm rất tự nhiên: với mỗi điểm xuất phát, đi dọc đường chéo để lấy các giá trị ra, sắp xếp, rồi đi lại đúng đường đó để ghi vào.
- Một cách khác là gom các ô theo khóa `r - c` vào bảng băm. Cách đi từ điểm xuất phát gọn hơn và không cần bảng băm.

### Kiến thức cần có trước

- Duyệt ma trận theo chỉ số hàng, cột.
- Sắp xếp một mảng con.
- Nhận ra bất biến `r - c` của đường chéo, gặp trong bài xoay ma trận [48. Rotate Image](#p0048).

### Ý tưởng và sơ đồ

Ma trận 3 × 4, đánh dấu các đường chéo theo `r - c`:

```mermaid
flowchart LR
    subgraph H["Bắt đầu ở hàng 0"]
        A0["(0,0): r-c = 0"]
        A1["(0,1): r-c = -1"]
        A2["(0,2): r-c = -2"]
        A3["(0,3): r-c = -3"]
    end
    subgraph C["Bắt đầu ở cột 0"]
        B1["(1,0): r-c = 1"]
        B2["(2,0): r-c = 2"]
    end
```

Xử lý một đường chéo, ví dụ đường bắt đầu ở `(0, 0)` của ma trận `[[3,3,1,1],[2,2,1,2],[1,1,1,2]]`:

```mermaid
flowchart LR
    R["Đọc (0,0), (1,1), (2,2)<br/>được [3, 2, 1]"] --> S["Sắp xếp<br/>[1, 2, 3]"]
    S --> W["Ghi lại theo đúng thứ tự<br/>(0,0)=1, (1,1)=2, (2,2)=3"]
```

Độ dài đường chéo bắt đầu ở `(r, c)` là `min(m - r, n - c)`.

### Các bước giải

1. Liệt kê điểm xuất phát: `(0, c)` với mọi cột, và `(r, 0)` với `r ≥ 1`.
2. Với mỗi điểm, độ dài `len = min(m - r, n - c)`.
3. Đọc các giá trị `mat[r + k][c + k]`, sắp xếp, ghi lại theo cùng đường.
4. Trả về ma trận.

### Độ phức tạp

- **Thời gian:** O(m · n · log(min(m, n))), mỗi ô được sắp xếp đúng một lần trong một đường chéo dài tối đa `min(m, n)`.
- **Bộ nhớ:** O(min(m, n)) cho một đường chéo tại một thời điểm.

### Sau bài này bạn nên biết

- Đường chéo chính có bất biến `r - c`; đường chéo phụ có bất biến `r + c`. Đây là chìa khóa của mọi bài duyệt chéo.
- Mẫu "lấy ra, xử lý, ghi lại" giúp tách bài toán ma trận phức tạp thành bài toán mảng một chiều quen thuộc.
- Vì giá trị nhỏ (đến 100), có thể thay sắp xếp bằng đếm phân phối để đạt O(m · n).

### Bài nâng cao gợi ý

- [766. Toeplitz Matrix](#p0766): kiểm tra mọi đường chéo có cùng giá trị, cùng cách duyệt theo `r - c`.
- [498. Diagonal Traverse](#p0498): duyệt ma trận theo đường chéo phụ, dùng bất biến `r + c`.
- [48. Rotate Image](#p0048): xoay ma trận tại chỗ, luyện thêm các phép biến đổi chỉ số.

### Bài liên quan (cùng tag)

- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Matrix, Sorting)
- [1030. Matrix Cells in Distance Order](#p1030) (Array, Matrix, Sorting)
- [1337. The K Weakest Rows in a Matrix](17-sap-xep-heap-chia-de-tri.md#p1337) (Array, Matrix, Sorting)
- [1632. Rank Transform of a Matrix](14-do-thi-bfs-dfs.md#p1632) (Array, Matrix, Sorting)
- [1727. Largest Submatrix With Rearrangements](#p1727) (Array, Matrix, Sorting)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Matrix, Sorting)

---

## <a id="p1380"></a>1380. Lucky Numbers in a Matrix

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/lucky-numbers-in-a-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/1380-lucky-numbers-in-a-matrix/) · **[▶ Xem hoạt hình](../../easy/1380-lucky-numbers-in-a-matrix/animation.html)**

### Bài toán hỏi gì

Cho một ma trận gồm các số **khác nhau**. Tìm mọi phần tử vừa là nhỏ nhất trong hàng của nó, vừa là lớn nhất trong cột của nó. Thứ tự kết quả tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `luckyNumbers(matrix: int[][]) → int[]`

```text
matrix = [[3, 7, 8], [9, 11, 13], [15, 16, 17]]
→ [15]

matrix = [[1, 10, 4, 2], [9, 3, 8, 7], [15, 16, 17, 12]]
→ [12]

matrix = [[7, 8], [1, 2]]
→ [7]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Số 15 nhỏ nhất trong hàng `15, 16, 17` và lớn nhất trong cột `3, 9, 15`, nên là số cần tìm. Số nhỏ nhất của hai hàng kia là 3 và 9, đều thua 15 trong cùng cột đó.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ n, m ≤ 50`
- `1 ≤ matrix[i][j] ≤ 10⁵`
- Mọi phần tử trong ma trận đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** với mỗi ô, quét cả hàng và cả cột để kiểm tra. Mỗi ô mất O(m + n), tổng O(m·n·(m + n)). Chạy được với ma trận nhỏ nhưng làm lặp lại rất nhiều.
- **Đặt câu hỏi đúng:** giá trị nhỏ nhất của một hàng không phụ thuộc ta đang xét ô nào. Vậy **tính trước** min mỗi hàng và max mỗi cột, mỗi thứ một lần.
- Một ô may mắn khi giá trị của nó vừa nằm trong tập "min hàng" vừa nằm trong tập "max cột". Vì các giá trị khác nhau, một con số xuất hiện ở cả hai tập thì chắc chắn là **cùng một ô**. Bài toán trở thành **giao của hai tập hợp**.
- Thêm một nhận xét đẹp: có **nhiều nhất một** số may mắn. Giả sử `a` (ô hàng r1, cột c1) và `b` (hàng r2, cột c2) cùng may mắn, gọi `x` là ô (r1, c2). Khi đó `a < x` (a là min hàng r1) và `x < b` (b là max cột c2), nên `a < b`. Đổi vai trò thì `b < a`. Mâu thuẫn. Lời giải không cần dùng điều này, nhưng nó giúp kiểm tra kết quả.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng và theo cột.
- Tập hợp (set) và phép tra cứu O(1).

### Ý tưởng và sơ đồ

Ma trận `[[3,7,8],[9,11,13],[15,16,17]]`:

```mermaid
flowchart LR
    M["Ma trận 3 x 3"] --> R["Min hàng: 3, 9, 15"]
    M --> C["Max cột: 15, 16, 17"]
    R --> I{"Giao hai tập"}
    C --> I
    I --> A(["[15]"])
```

Lập luận vì sao không thể có hai số may mắn, với ô trung gian `x`:

```mermaid
flowchart LR
    A["a: min của hàng r1"] -- "a < x<br/>(cùng hàng r1)" --> X["x tại (r1, c2)"]
    X -- "x < b<br/>(cùng cột c2)" --> B["b: max của cột c2"]
    B -.-> K(["a < b, đối xứng cho b < a<br/>mâu thuẫn"])
```

### Các bước giải

1. Đưa min của từng hàng vào một tập `rowMins`.
2. Với mỗi cột, tính max của cột đó.
3. Nếu max cột nằm trong `rowMins`, thêm nó vào kết quả.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô được đọc hằng số lần.
- **Bộ nhớ:** O(m + n) cho min hàng và max cột.

### Sau bài này bạn nên biết

- Mẫu **tiền xử lý theo hàng / cột**: thông tin chỉ phụ thuộc hàng hoặc cột thì tính một lần, rồi tra cứu cho từng ô.
- Điều kiện "các giá trị khác nhau" cho phép so sánh **giá trị** thay vì **vị trí**. Nếu có giá trị trùng, phải lưu cả chỉ số cột của min hàng.
- Hãy nắm lập luận "nhiều nhất một đáp án" (kiểu điểm yên ngựa): code không cần đến nó, nhưng nó giúp hiểu sâu bài và tự kiểm tra kết quả.

### Bài nâng cao gợi ý

- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): cũng tiền xử lý thông tin theo hàng và cột trước khi sửa ma trận.
- [867. Transpose Matrix](#p0867): luyện thao tác đổi vai trò hàng và cột.
- [54. Spiral Matrix](#p0054): duyệt ma trận theo thứ tự phức tạp hơn, luyện kiểm soát biên.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p1424"></a>1424. Diagonal Traverse II

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/diagonal-traverse-ii/) · [Lời giải 4 ngôn ngữ](../../medium/1424-diagonal-traverse-ii/) · **[▶ Xem hoạt hình](../../medium/1424-diagonal-traverse-ii/animation.html)**

### Bài toán hỏi gì

Cho một mảng hai chiều "răng cưa" (các hàng có thể dài ngắn khác nhau). Liệt kê mọi phần tử theo từng đường chéo ngược, bắt đầu từ góc trên trái; trong mỗi đường chéo, đọc từ ô dưới cùng bên trái lên ô trên cùng bên phải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findDiagonalOrder(nums: int[][]) → int[]`

```text
nums = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
→ [1, 4, 2, 7, 5, 3, 8, 6, 9]

nums = [[1, 2, 3, 4, 5], [6, 7], [8], [9, 10, 11], [12, 13, 14, 15, 16]]
→ [1, 6, 2, 8, 7, 3, 9, 4, 12, 10, 5, 13, 11, 14, 15, 16]

nums = [[5]]
→ [5]
```

### Giải thích ví dụ

Đường chéo đầu chỉ có `1`. Đường tiếp theo đọc từ dưới lên là `4, 2`, rồi `7, 5, 3`, rồi `8, 6`, cuối cùng là `9`. Nối lại được `[1, 4, 2, 7, 5, 3, 8, 6, 9]`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i].length ≤ 10⁵`
- `1 ≤ sum(nums[i].length) ≤ 10⁵`
- `1 ≤ nums[i][j] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi đường chéo `d = 0, 1, 2, ...`, đi từ hàng lớn nhất lên hàng 0 và kiểm tra ô `(i, d - i)` có tồn tại không. Cách này phải duyệt cả một hình chữ nhật bao quanh. Mảng rất "răng cưa" (một hàng dài 10⁵, các hàng khác dài 1) sẽ khiến số ô kiểm tra vượt xa số ô thật, quá chậm.
- **Quan sát:** mọi ô trên cùng một đường chéo ngược có chung **`i + j`**. Và trong một đường chéo, thứ tự đọc là **hàng giảm dần**.
- Vậy chỉ cần chạm vào các ô **thật sự tồn tại**: bỏ mỗi giá trị vào "xô" số `i + j`. Có thể sắp mỗi xô theo hàng, nhưng còn gọn hơn: nếu ta duyệt các hàng **từ dưới lên**, mỗi xô tự nhận giá trị theo đúng thứ tự hàng giảm dần. Không cần sắp xếp.
- Cách khác cũng O(N): BFS từ ô `(0, 0)`, mỗi ô đẩy ô bên dưới (chỉ khi ở cột 0) và ô bên phải. Thứ tự BFS chính là thứ tự đường chéo. Lời giải xô dễ chứng minh đúng hơn.

### Kiến thức cần có trước

- Duyệt mảng hai chiều và tính chất `i + j` không đổi trên đường chéo ngược (`i - j` không đổi trên đường chéo xuôi).
- Sắp xếp theo xô (bucket) thay cho sắp xếp so sánh khi khóa là số nguyên nhỏ.
- Bài nền: [498. Diagonal Traverse](#p0498) với ma trận chữ nhật.

### Ý tưởng và sơ đồ

Với ma trận `[[1,2,3],[4,5,6],[7,8,9]]`, ô `(i, j)` rơi vào xô `i + j`:

```mermaid
flowchart LR
    B0["xô 0<br/>1"] --> B1["xô 1<br/>4, 2"]
    B1 --> B2["xô 2<br/>7, 5, 3"]
    B2 --> B3["xô 3<br/>8, 6"]
    B3 --> B4["xô 4<br/>9"]
    B4 --> R(["1 4 2 7 5 3 8 6 9"])
```

Vì sao duyệt hàng từ dưới lên lại cho đúng thứ tự trong xô:

```mermaid
flowchart TD
    H2["Hàng 2 trước: 7 vào xô 2, 8 vào xô 3, 9 vào xô 4"] --> H1["Hàng 1: 4 vào xô 1, 5 vào xô 2 (sau 7), 6 vào xô 3 (sau 8)"]
    H1 --> H0["Hàng 0: 1 vào xô 0, 2 vào xô 1 (sau 4), 3 vào xô 2 (sau 5)"]
    H0 --> K(["Mỗi xô đã theo hàng giảm dần"])
```

### Các bước giải

1. Tạo danh sách xô rỗng.
2. Với `i` từ hàng cuối lên hàng 0, với mỗi `j` trong hàng đó: thêm `nums[i][j]` vào xô `i + j` (mở rộng danh sách xô nếu cần).
3. Nối các xô theo thứ tự `0, 1, 2, ...` thành kết quả.

### Độ phức tạp

- **Thời gian:** O(N) với `N` là tổng số ô thật sự có.
- **Bộ nhớ:** O(N) cho các xô.

### Sau bài này bạn nên biết

- Đường chéo ngược ⇔ `i + j` cố định; đường chéo xuôi ⇔ `i - j` cố định. Đây là chìa khóa của mọi bài duyệt chéo.
- Khi dữ liệu thưa hoặc răng cưa, **chỉ duyệt phần tử có thật** thay vì duyệt khung bao.
- Chọn thứ tự duyệt khéo léo có thể thay hẳn bước sắp xếp (sắp xếp ổn định "miễn phí").
- Tag "Heap" của bài ám chỉ cách sắp theo `(i + j, -i)`; đúng nhưng tốn O(N log N), không cần thiết.

### Bài nâng cao gợi ý

- [498. Diagonal Traverse](#p0498): ma trận chữ nhật, nhưng đổi chiều đọc xen kẽ giữa các đường chéo.
- [1329. Sort the Matrix Diagonally](#p1329): gom phần tử theo `i - j`, sắp xếp rồi đặt lại.
- [54. Spiral Matrix](#p0054): duyệt xoắn ốc, luyện cách quản lý biên khi duyệt ma trận theo thứ tự đặc biệt.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Heap (Priority Queue), Sorting)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Heap (Priority Queue), Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue), Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Heap (Priority Queue), Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Sorting)
- [502. IPO](11-tham-lam.md#p0502) (Array, Heap (Priority Queue), Sorting)

---

## <a id="p1562"></a>1562. Find Latest Group of Size M

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-latest-group-of-size-m/) · [Lời giải 4 ngôn ngữ](../../medium/1562-find-latest-group-of-size-m/) · **[▶ Xem hoạt hình](../../medium/1562-find-latest-group-of-size-m/animation.html)**

### Bài toán hỏi gì

Một chuỗi nhị phân dài `n` ban đầu toàn số 0. Ở mỗi bước, một vị trí (theo một hoán vị cho trước) được bật thành 1. Tìm **bước cuối cùng** mà sau bước đó vẫn còn một khối 1 liên tiếp (không mở rộng thêm được) có độ dài **đúng bằng `m`**; nếu chưa bao giờ có thì trả về −1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findLatestStep(arr: int[], m: int) → int`

```text
arr = [3, 5, 1, 2, 4], m = 1
→ 4

arr = [3, 1, 5, 4, 2], m = 2
→ -1

arr = [1], m = 1
→ 1
```

### Giải thích ví dụ

Sau từng bước chuỗi lần lượt là `00100`, `00101`, `10101`, `11101`, `11111`. Ở bước 4 vẫn còn số 1 đứng riêng ở cuối, tức một khối dài đúng 1; sang bước 5 mọi số 1 dính thành khối dài 5. Vậy bước cuối cùng thỏa mãn là 4.

### Giới hạn

- `n = arr.length`
- `1 ≤ m ≤ n ≤ 10⁵`
- `1 ≤ arr[i] ≤ n`
- Các số nguyên trong `arr` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** sau mỗi bước quét lại cả chuỗi để đo các khối, tổng O(n²), quá chậm với `n` tới 10⁵.
- **Quan sát cục bộ:** bật vị trí `p` chỉ ảnh hưởng tới **khối bên trái** (kết thúc ở `p − 1`), **khối bên phải** (bắt đầu ở `p + 1`) và chính `p`: ba thứ này gộp thành một khối mới. Các khối khác giữ nguyên.
- **Câu hỏi mở khóa:** làm sao biết ngay độ dài khối kề trái và kề phải? Lưu **độ dài của khối tại hai ô đầu mút của nó**. Ô `p − 1`, nếu là 1, chắc chắn là đầu mút phải của khối bên trái; ô `p + 1` là đầu mút trái của khối bên phải. Các ô ở giữa khối có thể giữ giá trị cũ, nhưng ta không bao giờ đọc chúng nữa (vì chúng đã là 1, không bao giờ bị bật lại).
- **Theo dõi đáp án:** giữ biến đếm số khối đang có độ dài đúng `m`. Khi gộp, hai khối cũ biến mất (trừ đi nếu dài `m`), khối mới xuất hiện (cộng nếu dài `m`). Bước nào biến đếm dương thì bước đó là ứng viên; ta cứ ghi đè, cuối cùng giữ bước muộn nhất.

### Kiến thức cần có trước

- Mảng và chỉ số, kỹ thuật **thêm phần tử đệm** ở hai đầu để khỏi kiểm tra biên.
- Ý tưởng gộp đoạn liên tiếp, giống union-find nhưng đơn giản hơn vì chỉ gộp với hàng xóm kề ([128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128) dùng ý tưởng tương tự với bảng băm).

### Ý tưởng và sơ đồ

Với `arr = [3, 5, 1, 2, 4]`, `m = 1`, mảng `length` có đệm ở vị trí 0 và 6:

```mermaid
flowchart TD
    A["Bước 1, bật 3: trái 0, phải 0<br/>khối [3..3] dài 1, đếm = 1"] --> B["Bước 2, bật 5: khối [5..5] dài 1<br/>đếm = 2"]
    B --> C["Bước 3, bật 1: khối [1..1] dài 1<br/>đếm = 3"]
    C --> D["Bước 4, bật 2: trái 1, phải 1<br/>gộp thành [1..3] dài 3<br/>bỏ hai khối dài 1, đếm = 1"]
    D --> E["Bước 5, bật 4: trái 3, phải 1<br/>gộp thành [1..5] dài 5<br/>bỏ khối dài 1, đếm = 0"]
    E --> R(["Lần cuối đếm > 0 là bước 4"])
```

Mỗi bước là một phép gộp O(1):

```mermaid
flowchart LR
    P["Bật vị trí p"] --> L["left = length[p-1]<br/>right = length[p+1]"]
    L --> S["size = left + right + 1"]
    S --> W["length[p-left] = size<br/>length[p+right] = size"]
    W --> C["đếm -= (left == m) + (right == m)<br/>đếm += (size == m)"]
    C --> Q{"đếm > 0?"}
    Q -- "Có" --> U["ans = bước hiện tại"]
```

### Các bước giải

1. Nếu `m == n`, trả về `n`: chỉ bước cuối mới tạo khối dài `n`.
2. Tạo mảng `length` cỡ `n + 2` toàn 0, `count = 0`, `ans = −1`.
3. Với mỗi bước `i` (đánh số từ 1) và vị trí `p`:
   - đọc `left = length[p − 1]`, `right = length[p + 1]`, tính `size = left + right + 1`;
   - ghi `size` vào `length[p − left]` và `length[p + right]`;
   - cập nhật `count` như sơ đồ; nếu `count > 0` thì `ans = i`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước O(1).
- **Bộ nhớ:** O(n) cho mảng `length`.

### Sau bài này bạn nên biết

- Khi các đoạn chỉ **lớn lên bằng cách gộp với hàng xóm kề**, chỉ cần lưu thông tin ở **hai đầu mút** của mỗi đoạn.
- Duy trì một **bộ đếm điều kiện** (số khối dài `m`) song song với cấu trúc dữ liệu giúp trả lời "điều kiện còn đúng không" trong O(1).
- Có thể nghĩ ngược: xem các bước theo thứ tự đảo như việc **tắt dần** các bit, khi đó bài thành tìm cửa sổ trên mảng "thời điểm bật" (một lời giải khác dùng cửa sổ trượt).
- Bẫy: trường hợp `m == n` và nhớ rằng đáp án là bước **muộn nhất**, không phải sớm nhất.

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): gộp các dãy số liên tiếp bằng thông tin ở đầu mút.
- [352. Data Stream as Disjoint Intervals](#p0352): duy trì các đoạn rời nhau khi số được thêm dần.
- [2382. Maximum Segment Sum After Removals](18-mang-cong-don-va-cay-fenwick.md#p2382): gộp đoạn khi thêm phần tử theo thứ tự ngược, bản khó hơn.
- [1493. Longest Subarray of 1's After Deleting One Element](03-cua-so-truot.md#p1493): một góc nhìn khác về các khối 1 liên tiếp.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Hash Table)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Binary Search, Hash Table)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Hash Table)

---

## <a id="p1572"></a>1572. Matrix Diagonal Sum

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/matrix-diagonal-sum/) · [Lời giải 4 ngôn ngữ](../../easy/1572-matrix-diagonal-sum/) · **[▶ Xem hoạt hình](../../easy/1572-matrix-diagonal-sum/animation.html)**

### Bài toán hỏi gì

Cho một ma trận vuông, tính tổng các phần tử nằm trên hai đường chéo (chéo chính và chéo phụ); ô nằm trên cả hai đường chéo chỉ được tính một lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `diagonalSum(mat: int[][]) → int`

```text
mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
→ 25

mat = [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]]
→ 8

mat = [[5]]
→ 5
```

### Giải thích ví dụ

Chéo chính gồm 1, 5, 9 và chéo phụ gồm 3, 5, 7. Số 5 ở giữa nằm trên cả hai nên chỉ tính một lần: `1 + 5 + 9 + 3 + 7 = 25`.

### Giới hạn

- `n = mat.length = mat[i].length`
- `1 ≤ n ≤ 100`
- `1 ≤ mat[i][j] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** duyệt cả ma trận n x n, kiểm tra từng ô có nằm trên đường chéo không: O(n²). Chạy được nhưng lãng phí.
- **Câu hỏi mở khóa:** ở hàng `i`, đường chéo đi qua **cột nào**? Chéo chính ở cột `i`, chéo phụ ở cột `n - 1 - i`. Vậy mỗi hàng chỉ cần đọc đúng hai ô: O(n).
- **Khi nào hai ô trùng nhau?** Khi `i = n - 1 - i`, tức `i = (n - 1) / 2`. Điều này chỉ xảy ra khi `n` lẻ, ở ô chính giữa. Cộng cả hai rồi trừ ô giữa một lần là xong.

### Kiến thức cần có trước

- Chỉ số hàng/cột trong mảng hai chiều.
- Phép chia nguyên và kiểm tra chẵn lẻ.

### Ý tưởng và sơ đồ

Với ma trận 3x3, các ô được lấy ở mỗi hàng:

```mermaid
flowchart TD
    R0["Hàng 0: cột 0 và cột 2"] --> R1["Hàng 1: cột 1 và cột 1<br/>(trùng nhau, ô giữa)"]
    R1 --> R2["Hàng 2: cột 2 và cột 0"]
    R2 --> F{"n lẻ?"}
    F -- "Có" --> SUB["Trừ mat[1][1] một lần"]
    F -- "Không" --> OUT(["Tổng"])
    SUB --> OUT
```

Với `[[1,2,3],[4,5,6],[7,8,9]]`: cộng `(1+3) + (5+5) + (9+7) = 30`, trừ ô giữa `5`, được `25`.

### Các bước giải

1. Đặt `total = 0`.
2. Với mỗi hàng `i`, cộng `mat[i][i] + mat[i][n - 1 - i]`.
3. Nếu `n` lẻ, trừ `mat[n / 2][n / 2]`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi hàng đọc hai ô.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đường chéo chính có `hàng = cột`, đường chéo phụ có `hàng + cột = n - 1`; nhận dạng đường chéo bằng một đẳng thức chỉ số là mẹo dùng lại liên tục (bài N-Queens, sắp xếp theo đường chéo).
- Mẫu **"cộng rồi trừ phần đếm trùng"** (bao hàm loại trừ ở dạng đơn giản nhất).
- Đừng duyệt cả ma trận khi chỉ cần một tập ô có công thức chỉ số rõ ràng.

### Bài nâng cao gợi ý

- [498. Diagonal Traverse](#p0498): duyệt ma trận theo các đường chéo, dùng nhận xét `hàng + cột` không đổi.
- [1329. Sort the Matrix Diagonally](#p1329): gom ô theo khóa `hàng - cột` để xử lý từng đường chéo.
- [54. Spiral Matrix](#p0054): một kiểu duyệt ma trận theo hình xoắn ốc, luyện kiểm soát chỉ số.
- [51. N-Queens](09-quay-lui.md#p0051): kiểm tra đường chéo bằng `hàng - cột` và `hàng + cột`.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p1582"></a>1582. Special Positions in a Binary Matrix

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/special-positions-in-a-binary-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/1582-special-positions-in-a-binary-matrix/) · **[▶ Xem hoạt hình](../../easy/1582-special-positions-in-a-binary-matrix/animation.html)**

### Bài toán hỏi gì

Cho một ma trận chỉ gồm 0 và 1. Đếm số ô mang giá trị 1 mà là số 1 **duy nhất** trên hàng của nó và cũng là số 1 duy nhất trên cột của nó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numSpecial(mat: int[][]) → int`

```text
mat = [[1, 0, 0], [0, 0, 1], [1, 0, 0]]
→ 1

mat = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
→ 3

mat = [[0]]
→ 0
```

### Giải thích ví dụ

Số 1 ở ô `(1, 2)` là số 1 duy nhất trên hàng 1 và cột 2 nên được tính. Hai số 1 ở `(0, 0)` và `(2, 0)` cùng nằm trên cột 0 nên đều bị loại, còn lại 1 ô.

### Giới hạn

- `m = mat.length`
- `n = mat[i].length`
- `1 ≤ m, n ≤ 100`
- `mat[i][j]` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** với mỗi ô bằng 1, quét lại cả hàng và cả cột để đếm số 1. Mỗi ô tốn O(m + n), tổng O(m · n · (m + n)). Với ma trận 100 × 100 vẫn chạy được, nhưng ta đang lặp lại cùng một phép đếm nhiều lần.
- **Câu hỏi đúng:** điều kiện chỉ cần biết "hàng `i` có bao nhiêu số 1" và "cột `j` có bao nhiêu số 1". Hai con số này **không phụ thuộc vào ô** đang xét, nên tính trước một lần là đủ.
- Đây là mẫu **tiền xử lý thống kê theo hàng/cột**: một lượt để đếm, một lượt để trả lời câu hỏi O(1) cho từng ô.

### Kiến thức cần có trước

- Duyệt mảng hai chiều theo hàng và cột.
- Ý tưởng tính trước (precompute) để tránh đếm lặp, giống cách [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073) ghi nhớ hàng/cột cần xóa.

### Ý tưởng và sơ đồ

Với ma trận

```
1 0 0
0 0 1
1 0 0
```

ta có `rowOnes = [1, 1, 1]`, `colOnes = [2, 0, 1]`.

```mermaid
flowchart TD
    A["Ô (0,0) = 1<br/>rowOnes[0] = 1, colOnes[0] = 2"] -- "cột có 2 số 1" --> X1["không đặc biệt"]
    B["Ô (1,2) = 1<br/>rowOnes[1] = 1, colOnes[2] = 1"] -- "cả hai bằng 1" --> Y["đặc biệt, count = 1"]
    C["Ô (2,0) = 1<br/>rowOnes[2] = 1, colOnes[0] = 2"] -- "cột có 2 số 1" --> X2["không đặc biệt"]
```

Kết quả là 1. Quy tắc kiểm tra cho mỗi ô gói gọn trong một điều kiện:

```mermaid
flowchart LR
    S["Ô (i, j)"] --> Q1{"mat[i][j] == 1?"}
    Q1 -- "Không" --> N(["bỏ qua"])
    Q1 -- "Có" --> Q2{"rowOnes[i] == 1 và<br/>colOnes[j] == 1?"}
    Q2 -- "Có" --> Y(["count++"])
    Q2 -- "Không" --> N
```

### Các bước giải

1. Tạo `rowOnes` (độ dài m) và `colOnes` (độ dài n), cùng bằng 0.
2. Duyệt ma trận, cộng `mat[i][j]` vào `rowOnes[i]` và `colOnes[j]`.
3. Duyệt lại ma trận, đếm các ô bằng 1 có `rowOnes[i] == 1` và `colOnes[j] == 1`.
4. Trả về số đếm.

### Độ phức tạp

- **Thời gian:** O(m · n), hai lượt duyệt ma trận.
- **Bộ nhớ:** O(m + n) cho hai mảng đếm.

### Sau bài này bạn nên biết

- Khi điều kiện của một ô chỉ phụ thuộc vào **tổng hợp của hàng/cột**, hãy tính các tổng đó trước rồi trả lời từng ô trong O(1).
- Mẫu "hai lượt": lượt đầu thu thống kê, lượt sau ra quyết định. Gặp lại rất nhiều trong bài ma trận.
- Đừng quên kiểm tra chính ô đó bằng 1: một hàng có đúng một số 1 không có nghĩa ô đang xét là số 1 đó.

### Bài nâng cao gợi ý

- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): cũng ghi nhớ thông tin theo hàng và cột, nhưng phải làm tại chỗ với O(1) bộ nhớ.
- [1572. Matrix Diagonal Sum](#p1572): bài ma trận dễ khác, luyện cách đánh chỉ số.
- [2133. Check if Every Row and Column Contains All Numbers](01-mang-va-bang-bam.md#p2133): thống kê theo từng hàng và từng cột rồi kiểm tra điều kiện.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p1583"></a>1583. Count Unhappy Friends

**Độ khó:** Trung bình · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/count-unhappy-friends/) · [Lời giải 4 ngôn ngữ](../../medium/1583-count-unhappy-friends/) · **[▶ Xem hoạt hình](../../medium/1583-count-unhappy-friends/animation.html)**

### Bài toán hỏi gì

Có `n` người bạn (n chẵn) đã được ghép thành từng cặp, và mỗi người có một danh sách xếp hạng những người còn lại theo mức độ yêu thích. Người `x` (đang ghép với `y`) là "không vui" nếu tồn tại `u` mà `x` thích hơn `y`, đồng thời `u` cũng thích `x` hơn người đang ghép với `u`. Đếm số người không vui.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `unhappyFriends(n: int, preferences: int[][], pairs: int[][]) → int`

```text
n = 4
preferences = [[1, 2, 3], [3, 2, 0], [3, 1, 0], [1, 2, 0]]
pairs = [[0, 1], [2, 3]]
→ 2

n = 2, preferences = [[1], [0]], pairs = [[1, 0]]
→ 0

n = 4
preferences = [[1, 3, 2], [2, 3, 0], [1, 3, 0], [0, 2, 1]]
pairs = [[1, 3], [0, 2]]
→ 4
```

### Giải thích ví dụ

Người 1 đang ghép với 0 nhưng thích 3 hơn, và người 3 đang ghép với 2 cũng thích 1 hơn, nên cả 1 lẫn 3 đều không vui. Người 0 và người 2 đã được ghép với người đứng đầu danh sách của mình nên hài lòng. Kết quả là 2.

### Giới hạn

- `2 ≤ n ≤ 500`
- `n` là số chẵn
- `preferences.length = n`
- `preferences[i].length = n - 1`
- `0 ≤ preferences[i][j] ≤ n - 1`
- `preferences[i]` không chứa `i`
- Các giá trị trong `preferences[i]` đôi một khác nhau
- `pairs.length = n/2`
- `pairs[i].length = 2`
- `x_i ≠ y_i`
- `0 ≤ x_i, y_i ≤ n - 1`
- Mỗi người xuất hiện trong đúng một cặp

### Cách nghĩ

- **Ngây thơ:** với mỗi `x`, thử mọi `u`, và mỗi lần so sánh "a thích b hơn c?" lại tìm vị trí của `b`, `c` trong danh sách của `a` bằng cách quét, mất O(n). Tổng O(n³), thừa thãi.
- **Câu hỏi đúng:** toàn bộ bài chỉ xoay quanh một phép so sánh: *người `a` xếp `b` trên hay dưới `c`?* Nếu có bảng `rank[a][b]` = vị trí của `b` trong danh sách của `a`, phép so sánh chỉ còn hai lần tra mảng.
- **Thu hẹp ứng viên:** những `u` có thể làm `x` không vui đều nằm **trước** người ghép của `x` trong danh sách của `x`. Chỉ cần duyệt đúng đoạn tiền tố đó, và dừng ngay khi tìm được một `u` thỏa điều kiện (mỗi `x` chỉ đếm một lần).
- Đây là bài **mô phỏng**: không cần thuật toán sâu, chỉ cần dựng cấu trúc dữ liệu đúng để mỗi phép kiểm tra rẻ.

### Kiến thức cần có trước

- Mảng hai chiều và kỹ thuật "đảo ngược chỉ mục": từ danh sách `pref[x]` (vị trí → người) tạo `rank[x]` (người → vị trí).
- Dùng mảng `partner` để tra cặp ghép trong O(1), giống ý tưởng bảng tra trong [1. Two Sum](01-mang-va-bang-bam.md#p0001).

### Ý tưởng và sơ đồ

Ví dụ `n = 4`, sở thích: `0: [1,2,3]`, `1: [3,2,0]`, `2: [3,1,0]`, `3: [1,2,0]`, cặp `(0,1)` và `(2,3)`.

```mermaid
flowchart TD
    X1["x = 1, ghép với 0<br/>ứng viên: trước 0 trong [3,2,0] là 3, 2"] --> U1{"u = 3: rank[3][1] = 0<br/>< rank[3][2] = 1?"}
    U1 -- "Có" --> R1(["1 không vui"])
    X3["x = 3, ghép với 2<br/>ứng viên: trước 2 trong [1,2,0] là 1"] --> U3{"u = 1: rank[1][3] = 0<br/>< rank[1][0] = 2?"}
    U3 -- "Có" --> R3(["3 không vui"])
    X0["x = 0, ghép với 1<br/>ứng viên: không có ai trước 1"] --> R0(["0 vui"])
```

Người 2 ghép với 3, người đứng đầu danh sách của 2, nên cũng không có ứng viên. Đáp án là 2.

```mermaid
flowchart LR
    A["Dựng rank[x][y]"] --> B["Dựng partner[]"]
    B --> C["Với mỗi x: duyệt pref[x]<br/>đến trước partner[x]"]
    C --> D{"rank[u][x] < rank[u][partner[u]]?"}
    D -- "Có" --> E["unhappy++, dừng với x này"]
    D -- "Không" --> C
```

### Các bước giải

1. Dựng `rank[x][y]` từ danh sách sở thích.
2. Dựng `partner[a] = b`, `partner[b] = a` cho mỗi cặp.
3. Với mỗi `x`, duyệt `preferences[x]` từ đầu đến trước vị trí `rank[x][partner[x]]`.
4. Nếu gặp `u` với `rank[u][x] < rank[u][partner[u]]` thì tăng biến đếm và chuyển sang `x` tiếp theo.
5. Trả về biến đếm.

### Độ phức tạp

- **Thời gian:** O(n²) để dựng bảng `rank`; các lượt duyệt tổng cộng cũng O(n²).
- **Bộ nhớ:** O(n²) cho bảng `rank`.

### Sau bài này bạn nên biết

- Khi đề liên tục hỏi "ai đứng trước ai trong danh sách", hãy **đảo danh sách thành bảng thứ hạng** để so sánh trong O(1).
- Đọc kỹ điều kiện "đếm người", không phải "đếm cặp (x, u)": cần `break` sau khi tìm được một `u`.
- Giới hạn vùng tìm kiếm bằng chính điều kiện đề bài (chỉ những ai đứng trước người ghép) giúp code gọn và nhanh hơn.

### Bài nâng cao gợi ý

- [1366. Rank Teams by Votes](01-mang-va-bang-bam.md#p1366): cũng xử lý bảng thứ hạng từ nhiều danh sách xếp hạng.
- [997. Find the Town Judge](01-mang-va-bang-bam.md#p0997): mô phỏng quan hệ hai chiều giữa các người bằng mảng đếm.
- [1615. Maximal Network Rank](14-do-thi-bfs-dfs.md#p1615): dựng bảng quan hệ giữa các cặp đỉnh để trả lời nhanh.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [495. Teemo Attacking](#p0495) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)

---

## <a id="p1630"></a>1630. Arithmetic Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/arithmetic-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/1630-arithmetic-subarrays/) · **[▶ Xem hoạt hình](../../medium/1630-arithmetic-subarrays/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên và nhiều truy vấn, mỗi truy vấn là một đoạn `[l, r]`. Với mỗi đoạn, cho biết các phần tử trong đó có thể **sắp xếp lại** thành một cấp số cộng (mọi cặp phần tử kề nhau chênh nhau cùng một lượng) hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `checkArithmeticSubarrays(nums: int[], l: int[], r: int[]) → bool[]`

```text
nums = [4, 6, 5, 9, 3, 7], l = [0, 0, 2], r = [2, 3, 5]
→ [true, false, true]

nums = [-12, -9, -3, -12, -6, 15, 20, -25, -20, -15, -10]
l = [0, 1, 6, 4, 8, 7]
r = [4, 4, 9, 7, 9, 10]
→ [false, true, false, false, true, true]

nums = [7, 7, 7, 7], l = [0, 1], r = [3, 2]
→ [true, true]
```

### Giải thích ví dụ

Đoạn `[0, 2]` gồm 4, 6, 5, xếp lại thành `4, 5, 6` cách đều 1. Đoạn `[0, 3]` có thêm 9, xếp thành `4, 5, 6, 9` thì bước cuối nhảy 3 nên không được. Đoạn `[2, 5]` gồm 5, 9, 3, 7, xếp thành `3, 5, 7, 9` cách đều 2.

### Giới hạn

- `n = nums.length`
- `m = l.length`
- `m = r.length`
- `2 ≤ n ≤ 500`
- `1 ≤ m ≤ 500`
- `0 ≤ l[i] < r[i] < n`
- `-10⁵ ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Cách hiển nhiên:** với mỗi truy vấn, sao chép đoạn, sắp xếp, rồi kiểm tra hiệu các phần tử kề nhau. Mất O(k log k) mỗi truy vấn, với ràng buộc của đề (n, m ≤ 500) là thừa đủ. Nhưng có thể bỏ bước sắp xếp nếu ta suy nghĩ thêm một chút.
- **Câu hỏi then chốt:** nếu đoạn đúng là một cấp số cộng sau khi sắp xếp, thì công sai bằng bao nhiêu? Phần tử nhỏ nhất và lớn nhất phải là hai đầu, nên công sai **bị ép buộc**: `d = (max - min) / (k - 1)`. Nếu phép chia không chẵn thì chắc chắn sai.
- **Kiểm tra không cần sắp xếp:** cấp số cộng có đúng `k` "nấc": `min, min + d, ..., max`. Đoạn có `k` phần tử. Đoạn hợp lệ khi và chỉ khi mọi phần tử **rơi đúng vào một nấc** (`(v - min) % d == 0`) và **không có hai phần tử trùng nấc** (dùng tập hợp). `k` phần tử phân biệt nằm trên `k` nấc thì lấp đủ mọi nấc.
- **Trường hợp đặc biệt:** nếu `min == max` thì mọi phần tử bằng nhau, cấp số cộng với công sai 0, trả về đúng (và tránh chia cho 0).

### Kiến thức cần có trước

- Định nghĩa cấp số cộng và công sai.
- Tập hợp (hash set) để phát hiện phần tử trùng.
- Lời giải đơn giản hơn của [1502. Can Make Arithmetic Progression From Sequence](11-tham-lam.md#p1502) (sắp xếp rồi so hiệu).

### Ý tưởng và sơ đồ

Kiểm tra một đoạn:

```mermaid
flowchart TD
    S["Đoạn k phần tử"] --> MM["Tìm min, max"]
    MM --> E{"min == max?"}
    E -- "Có" --> T(["true"])
    E -- "Không" --> DV{"(max - min) chia hết cho k - 1?"}
    DV -- "Không" --> F(["false"])
    DV -- "Có" --> D["d = (max - min) / (k - 1)"]
    D --> L{"Mọi v: (v - min) % d == 0<br/>và v chưa xuất hiện?"}
    L -- "Có" --> T
    L -- "Không" --> F
```

Ví dụ đoạn `[5, 9, 3, 7]`: min 3, max 9, k = 4 nên d = 6 / 3 = 2. Các nấc là 3, 5, 7, 9:

```mermaid
flowchart LR
    N3["nấc 3 ← 3"] --> N5["nấc 5 ← 5"] --> N7["nấc 7 ← 7"] --> N9["nấc 9 ← 9"]
    N9 --> R(["Mỗi nấc đúng một phần tử → true"])
```

Còn đoạn `[1, 3, 3, 5]`: d = 4 / 3 không nguyên, trả về false ngay.

### Các bước giải

1. Với mỗi truy vấn `(l[i], r[i])`, đặt `k = r - l + 1`.
2. Tìm `min`, `max` trên đoạn. Nếu bằng nhau, trả lời true.
3. Nếu `(max - min) % (k - 1) != 0`, trả lời false; ngược lại `d = (max - min) / (k - 1)`.
4. Duyệt đoạn: nếu có phần tử không nằm trên nấc hoặc bị lặp, trả lời false.
5. Ngược lại trả lời true.

### Độ phức tạp

- **Thời gian:** O(k) mỗi truy vấn, tổng O(n · m) với m truy vấn (so với O(n log n · m) khi sắp xếp).
- **Bộ nhớ:** O(k) cho tập hợp.

### Sau bài này bạn nên biết

- Khi cấu trúc cần kiểm tra bị **ép buộc hoàn toàn** bởi vài đại lượng (ở đây là min, max, k), hãy tính chúng trước rồi kiểm tra từng phần tử, thay vì sắp xếp.
- Lập luận "k phần tử phân biệt trên k vị trí thì lấp đủ" (nguyên lý chuồng bồ câu) giúp tránh sắp xếp.
- Luôn xử lý riêng trường hợp công sai bằng 0 để không chia cho 0.

### Bài nâng cao gợi ý

- [1502. Can Make Arithmetic Progression From Sequence](11-tham-lam.md#p1502): phiên bản một truy vấn trên cả mảng.
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413): đếm các đoạn con **liên tiếp** (không sắp xếp lại) là cấp số cộng.
- [1027. Longest Arithmetic Subsequence](10-quy-hoach-dong.md#p1027): dãy con cấp số cộng dài nhất bằng quy hoạch động với bảng băm theo công sai.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): cùng ý tưởng dùng tập hợp để kiểm tra dãy liên tiếp mà không sắp xếp.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](01-mang-va-bang-bam.md#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Hash Table, Sorting)

---

## <a id="p1674"></a>1674. Minimum Moves to Make Array Complementary

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-make-array-complementary/) · [Lời giải 4 ngôn ngữ](../../medium/1674-minimum-moves-to-make-array-complementary/) · **[▶ Xem hoạt hình](../../medium/1674-minimum-moves-to-make-array-complementary/animation.html)**

### Bài toán hỏi gì

Mảng có độ dài chẵn; phần tử thứ `i` bắt cặp với phần tử thứ `n - 1 - i`. Mỗi bước được thay một phần tử bằng một số bất kỳ trong khoảng `1..limit`. Tìm số bước ít nhất để **mọi cặp có cùng một tổng**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minMoves(nums: int[], limit: int) → int`

```text
nums = [1, 2, 4, 3], limit = 4
→ 1

nums = [1, 2, 2, 1], limit = 2
→ 2

nums = [1, 2, 1, 2], limit = 2
→ 0
```

### Giải thích ví dụ

Hai cặp là `(1, 3)` có tổng 4 và `(2, 4)` có tổng 6. Thay số 4 bằng 2 thì cặp thứ hai cũng có tổng 4, mảng thành `[1, 2, 2, 3]`. Chỉ cần 1 bước.

### Giới hạn

- `n = nums.length`
- `2 ≤ n ≤ 10⁵`
- `1 ≤ nums[i] ≤ limit ≤ 10⁵`
- `n` là số chẵn

### Cách nghĩ

- **Ngây thơ:** thử mọi tổng chung `s` từ `2` đến `2 · limit`, với mỗi `s` duyệt mọi cặp để đếm số bước. Có `2 · limit` giá trị `s` và `n / 2` cặp: O(n · limit), quá chậm khi cả hai cỡ 10⁵.
- **Nhìn từ phía một cặp:** với cặp `(a, b)`, đặt `lo = min(a, b)`, `hi = max(a, b)`. Chi phí của cặp này theo `s` chỉ có **ba mức**:
  - `0` bước nếu `s = a + b`;
  - `1` bước nếu `s` nằm trong `[lo + 1, hi + limit]`: giữ một số, đổi số kia thành `s - (số giữ)`, miễn là kết quả nằm trong `1..limit`;
  - `2` bước với mọi `s` khác: đổi cả hai.
- Vậy mỗi cặp đóng góp một **hàm bậc thang** theo `s`. Tổng chi phí là tổng các hàm bậc thang. Cộng một hằng số lên một **khoảng** `s` là thao tác mà **mảng hiệu (difference array)** làm trong O(1): tăng tại đầu khoảng, giảm ngay sau cuối khoảng.
- Sau khi ghi mọi cặp, một lượt cộng dồn (tổng tiền tố) cho ra chi phí tại từng `s`; đáp án là giá trị nhỏ nhất.

### Kiến thức cần có trước

- Tổng tiền tố và **mảng hiệu** để cộng trên khoảng ([1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094), [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109)).
- Kỹ năng phân tích "với một đối tượng, đáp án thay đổi thế nào theo tham số" rồi cộng gộp.

### Ý tưởng và sơ đồ

Chi phí của một cặp `(a, b)` theo trục `s`:

```mermaid
flowchart LR
    S1["s từ 2 đến lo<br/>2 bước"] --> S2["s từ lo+1 đến a+b-1<br/>1 bước"]
    S2 --> S3["s = a+b<br/>0 bước"]
    S3 --> S4["s từ a+b+1 đến hi+limit<br/>1 bước"]
    S4 --> S5["s từ hi+limit+1 trở đi<br/>2 bước"]
```

Mỗi cặp ghi năm điểm vào mảng hiệu:

```mermaid
flowchart TD
    P["Cặp (a, b), lo = min, hi = max"] --> D1["diff[2] += 2<br/>(mặc định 2 bước)"]
    D1 --> D2["diff[lo + 1] -= 1<br/>(từ đây chỉ còn 1 bước)"]
    D2 --> D3["diff[a + b] -= 1 và diff[a + b + 1] += 1<br/>(đúng tại a + b: 0 bước)"]
    D3 --> D4["diff[hi + limit + 1] += 1<br/>(quá tầm: lại 2 bước)"]
```

Ví dụ `nums = [1, 2, 4, 3]`, `limit = 4`: cặp `(1, 3)` có tổng 4, cặp `(2, 4)` có tổng 6. Tại `s = 4`: cặp đầu 0 bước, cặp sau 1 bước (đổi 4 thành 2). Tại `s = 5`: mỗi cặp 1 bước. Tổng nhỏ nhất là 1.

### Các bước giải

1. Tạo `diff` cỡ `2 · limit + 2`.
2. Với mỗi cặp `(a, b)`: ghi năm cập nhật như sơ đồ.
3. Duyệt `s` từ `2` tới `2 · limit`, cộng dồn `diff[s]` vào `moves`, giữ giá trị nhỏ nhất.
4. Trả về giá trị nhỏ nhất đó.

### Độ phức tạp

- **Thời gian:** O(n + limit): một lượt qua các cặp, một lượt qua các tổng.
- **Bộ nhớ:** O(limit) cho mảng hiệu.

### Sau bài này bạn nên biết

- Khi phải "thử mọi giá trị tham số", hãy hỏi: **mỗi phần tử ảnh hưởng tới đáp án theo tham số như thế nào?** Nếu ảnh hưởng là hằng số trên từng khoảng, mảng hiệu gộp tất cả trong O(1) mỗi khoảng.
- Đếm biên cẩn thận: mảng hiệu cần thêm một ô sau `2 · limit` vì có cập nhật tại `hi + limit + 1`.
- Vì sao khoảng "1 bước" là `[lo + 1, hi + limit]`: giữ `lo` và đổi số kia thành một giá trị trong `1..limit` cho được mọi `s` trong `[lo + 1, lo + limit]`; giữ `hi` thì được `[hi + 1, hi + limit]`. Vì `hi ≤ limit` nên `lo + limit ≥ hi`, hai khoảng nối liền nhau, hợp lại đúng bằng `[lo + 1, hi + limit]`.

### Bài nâng cao gợi ý

- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): mảng hiệu cơ bản trên trục thời gian.
- [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109): nhiều cập nhật khoảng, rồi một lượt cộng dồn.
- [798. Smallest Rotation with Highest Score](18-mang-cong-don-va-cay-fenwick.md#p0798): mỗi phần tử ghi điểm trên một khoảng phép xoay, cùng tư duy "đóng góp theo tham số".

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](18-mang-cong-don-va-cay-fenwick.md#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p1706"></a>1706. Where Will the Ball Fall

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/where-will-the-ball-fall/) · [Lời giải 4 ngôn ngữ](../../medium/1706-where-will-the-ball-fall/) · **[▶ Xem hoạt hình](../../medium/1706-where-will-the-ball-fall/animation.html)**

### Bài toán hỏi gì

Một hộp dạng lưới, mỗi ô có một tấm ván chéo: `1` nghiêng đẩy bi sang phải, `-1` nghiêng đẩy bi sang trái. Thả một viên bi vào đỉnh mỗi cột; với mỗi viên, cho biết nó rơi ra ở cột nào dưới đáy, hoặc `-1` nếu bị kẹt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findBall(grid: int[][]) → int[]`

```text
grid = [[1, 1, 1, -1, -1],
        [1, 1, 1, -1, -1],
        [-1, -1, -1, 1, 1],
        [1, 1, 1, 1, -1],
        [-1, -1, -1, -1, -1]]
→ [1, -1, -1, -1, -1]

grid = [[-1]]
→ [-1]

grid = [[1, 1, 1, 1, 1, 1],
        [-1, -1, -1, -1, -1, -1],
        [1, 1, 1, 1, 1, 1],
        [-1, -1, -1, -1, -1, -1]]
→ [0, 1, 2, 3, 4, -1]
```

### Giải thích ví dụ

Viên bi thả ở cột 0 lần lượt sang cột 1, cột 2, về cột 1, sang cột 2 rồi về cột 1, và rơi ra ở cột 1. Bốn viên còn lại đều gặp chỗ hai tấm ván cột 2 và cột 3 chụm vào nhau thành hình chữ V ở hai hàng đầu nên bị kẹt, kết quả là -1.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 100`
- `grid[i][j]` là `1` hoặc `-1`

### Cách nghĩ

- Đây là bài **mô phỏng** thuần túy: kích thước lưới nhỏ (tối đa 100 × 100), nên thả từng viên bi và theo nó qua từng hàng là đủ nhanh: O(m·n).
- Phần cần suy nghĩ là: **khi nào bi bị kẹt?** Ở một hàng, bi đang ở cột `c` bị ván đẩy sang cột `c + d` với `d = grid[r][c]`. Có đúng hai tình huống kẹt:
  - bị đẩy ra ngoài tường (cột mới nằm ngoài lưới);
  - ô bên cạnh nghiêng **ngược chiều**, hai tấm ván tạo thành hình chữ V giữ bi lại.
- Hai tình huống gộp thành một điều kiện duy nhất: bước đi hợp lệ khi và chỉ khi `nc = c + d` nằm trong lưới **và** `grid[r][nc] == d`. Viết được điều kiện gọn như vậy là bí quyết để code mô phỏng không bị rối.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng và cột.
- Tư duy mô phỏng: xác định trạng thái (cột hiện tại) và luật chuyển trạng thái qua mỗi hàng.

### Ý tưởng và sơ đồ

Luật xử lý một viên bi ở một hàng:

```mermaid
flowchart TD
    S["Bi ở cột c, hàng r"] --> D["d = grid[r][c]<br/>nc = c + d"]
    D --> Q1{"nc ngoài lưới?"}
    Q1 -- "Có" --> K1(["Kẹt vào tường: -1"])
    Q1 -- "Không" --> Q2{"grid[r][nc] == d?"}
    Q2 -- "Không" --> K2(["Kẹt hình chữ V: -1"])
    Q2 -- "Có" --> M["c = nc, xuống hàng r + 1"]
```

Lần theo viên bi thả ở cột 0 của lưới mẫu 5 × 5 (các hàng `[1,1,1,-1,-1]`, `[1,1,1,-1,-1]`, `[-1,-1,-1,1,1]`, `[1,1,1,1,-1]`, `[-1,-1,-1,-1,-1]`):

```mermaid
flowchart LR
    R0["Hàng 0: cột 0, d=1<br/>sang cột 1"] --> R1["Hàng 1: cột 1, d=1<br/>sang cột 2"]
    R1 --> R2["Hàng 2: cột 2, d=-1<br/>sang cột 1"]
    R2 --> R3["Hàng 3: cột 1, d=1<br/>sang cột 2"]
    R3 --> R4["Hàng 4: cột 2, d=-1<br/>sang cột 1"]
    R4 --> OUT(["Rơi ra ở cột 1"])
```

Viên bi ở cột 2 thì kẹt ngay hàng 0: ván ở cột 2 đẩy sang phải (`1`) nhưng ván ở cột 3 nghiêng trái (`-1`), tạo hình chữ V.

### Các bước giải

1. Với mỗi cột xuất phát, đặt `c` bằng cột đó.
2. Với từng hàng, tính `d = grid[r][c]` và `nc = c + d`.
3. Nếu `nc` ngoài lưới hoặc `grid[r][nc] != d`, bi kẹt: ghi `-1` và dừng.
4. Ngược lại gán `c = nc`; đi hết các hàng thì ghi `c`.

### Độ phức tạp

- **Thời gian:** O(m·n): `n` viên bi, mỗi viên đi qua tối đa `m` hàng.
- **Bộ nhớ:** O(n) cho mảng kết quả.

### Sau bài này bạn nên biết

- Trong bài mô phỏng, hãy tìm cách gộp các trường hợp đặc biệt thành **một điều kiện** ngắn gọn.
- Luôn kiểm tra biên **trước** khi truy cập `grid[r][nc]` để tránh tràn chỉ số.
- Có thể giải bằng quy hoạch động từ dưới lên (đáp án của mỗi ô hàng trên dựa vào hàng dưới), nhưng với kích thước này mô phỏng trực tiếp là đủ và dễ đọc hơn.

### Bài nâng cao gợi ý

- [1391. Check if There is a Valid Path in a Grid](14-do-thi-bfs-dfs.md#p1391): mỗi ô có kiểu đường nối, phải kiểm tra hai ô kề có khớp nhau không, giống điều kiện chữ V.
- [289. Game of Life](#p0289): mô phỏng trên lưới với luật cục bộ theo hàng xóm.
- [874. Walking Robot Simulation](#p0874): mô phỏng di chuyển có chướng ngại vật, luyện cách mã hóa hướng đi.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p1727"></a>1727. Largest Submatrix With Rearrangements

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-submatrix-with-rearrangements/) · [Lời giải 4 ngôn ngữ](../../medium/1727-largest-submatrix-with-rearrangements/) · **[▶ Xem hoạt hình](../../medium/1727-largest-submatrix-with-rearrangements/animation.html)**

### Bài toán hỏi gì

Cho ma trận 0/1, được phép sắp xếp lại thứ tự các **cột** tùy ý. Hỏi sau khi sắp xếp khéo nhất, hình chữ nhật con toàn số 1 lớn nhất có diện tích bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestSubmatrix(matrix: int[][]) → int`

```text
matrix = [[0, 0, 1], [1, 1, 1], [1, 0, 1]]
→ 4

matrix = [[1, 0, 1, 0, 1]]
→ 3

matrix = [[1, 1, 0], [1, 0, 1]]
→ 2
```

### Giải thích ví dụ

Đưa cột cuối vào cạnh cột đầu, hai hàng dưới thành `[1, 1, 1]` và `[1, 1, 0]`. Hai cột đầu của hai hàng này tạo thành hình vuông 2 x 2 toàn số 1, diện tích 4.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ m * n ≤ 10⁵`
- `matrix[i][j]` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị cột rồi tìm hình chữ nhật toàn 1, số hoán vị là n!, vô vọng.
- **Câu hỏi then chốt:** việc hoán vị cột làm mất thông tin gì và giữ lại thông tin gì? Thứ tự **hàng** không đổi, nên mỗi cột vẫn giữ nguyên "chuỗi số 1 liên tiếp kéo xuống tới hàng đang xét". Chỉ có **vị trí** của các cột là tự do.
- **Cố định đáy:** giả sử hình chữ nhật có đáy ở hàng `r`. Với mỗi cột, gọi `heights[c]` là số ô 1 liên tiếp kết thúc tại hàng `r` (giống bài [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084) và [85. Maximal Rectangle](07-ngan-xep.md#p0085)). Một hình chữ nhật đáy `r` cao `h` dùng được cột `c` khi `heights[c] ≥ h`.
- Ở [85. Maximal Rectangle](07-ngan-xep.md#p0085) các cột bị khóa vị trí nên cần ngăn xếp đơn điệu. Ở đây cột tự do, nên **xếp cột cao nhất đứng cạnh nhau**: sắp `heights` giảm dần. Nếu dùng `k + 1` cột cao nhất thì chiều cao bị giới hạn bởi cột thấp nhất trong số đó, tức `ordered[k]`, diện tích `ordered[k] × (k + 1)`. Thử mọi `k` là xét hết khả năng tốt cho đáy này.
- Tự do hoán vị biến một bài khó (ngăn xếp đơn điệu) thành một bài sắp xếp tham lam.

### Kiến thức cần có trước

- Mảng chiều cao theo cột, như trong [85. Maximal Rectangle](07-ngan-xep.md#p0085).
- Sắp xếp và lập luận tham lam "chọn k phần tử lớn nhất".

### Ý tưởng và sơ đồ

Ma trận `[[0,0,1],[1,1,1],[1,0,1]]`, cập nhật chiều cao từng hàng rồi sắp giảm dần:

```mermaid
flowchart TD
    R0["Hàng 0: heights = [0,0,1]<br/>sắp: [1,0,0] → max 1"] --> R1["Hàng 1: heights = [1,1,2]<br/>sắp: [2,1,1] → 2, 2, 3"]
    R1 --> R2["Hàng 2: heights = [2,0,3]<br/>sắp: [3,2,0] → 3, 4"]
    R2 --> A(["Đáp án 4"])
```

Với một đáy cố định, đọc mảng đã sắp:

```mermaid
flowchart LR
    S["ordered = [3, 2, 0]"] --> K0["k=0: 3 × 1 = 3"]
    K0 --> K1["k=1: 2 × 2 = 4"]
    K1 --> K2["k=2: chiều cao 0, dừng"]
```

### Các bước giải

1. Khởi tạo `heights` toàn 0, độ dài bằng số cột.
2. Với mỗi hàng: ô bằng 1 thì `heights[c] += 1`, ô bằng 0 thì `heights[c] = 0`.
3. Sao chép và sắp `heights` giảm dần thành `ordered`.
4. Với `k = 0, 1, ...` khi `ordered[k] > 0`: cập nhật đáp án bằng `ordered[k] × (k + 1)`.
5. Trả về đáp án lớn nhất.

### Độ phức tạp

- **Thời gian:** O(m · n log n), mỗi hàng sắp xếp một lần. (Có thể đạt O(m · n) bằng cách giữ thứ tự cột giữa các hàng, nhưng không cần thiết.)
- **Bộ nhớ:** O(n) cho mảng chiều cao.

### Sau bài này bạn nên biết

- Mẫu **"cố định đáy, đổi ma trận thành biểu đồ cột"** dùng cho mọi bài hình chữ nhật toàn 1.
- Khi đề cho phép **sắp xếp lại tự do**, hãy hỏi: sau khi sắp xếp tối ưu thì cấu trúc trông thế nào? Thường câu trả lời là "sắp tăng/giảm dần", biến bài toán thành tham lam.
- Phải sắp một **bản sao**, không sắp chính `heights`, vì hàng sau cần chiều cao theo đúng cột.

### Bài nâng cao gợi ý

- [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084): hình chữ nhật lớn nhất trong biểu đồ cột cố định, dùng ngăn xếp đơn điệu.
- [85. Maximal Rectangle](07-ngan-xep.md#p0085): cùng ma trận 0/1 nhưng không được đổi cột.
- [221. Maximal Square](10-quy-hoach-dong.md#p0221): hình vuông toàn 1 lớn nhất, quy hoạch động.
- [1277. Count Square Submatrices with All Ones](10-quy-hoach-dong.md#p1277): đếm mọi hình vuông toàn 1.

### Bài liên quan (cùng tag)

- [2931. Maximum Spending After Buying Items](11-tham-lam.md#p2931) (Array, Greedy, Matrix, Sorting)
- [3462. Maximum Sum With at Most K Elements](11-tham-lam.md#p3462) (Array, Greedy, Matrix, Sorting)
- [3961. Maximize Sum of Device Ratings](11-tham-lam.md#p3961) (Array, Greedy, Matrix, Sorting)
- [179. Largest Number](11-tham-lam.md#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Matrix, Sorting)

---

## <a id="p1732"></a>1732. Find the Highest Altitude

**Độ khó:** Dễ · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-highest-altitude/) · [Lời giải 4 ngôn ngữ](../../easy/1732-find-the-highest-altitude/) · **[▶ Xem hoạt hình](../../easy/1732-find-the-highest-altitude/animation.html)**

### Bài toán hỏi gì

Một chuyến đi bắt đầu ở độ cao 0, mỗi phần tử của mảng cho biết độ cao thay đổi bao nhiêu khi sang điểm kế tiếp. Hãy tìm độ cao lớn nhất từng đạt được, tính cả điểm xuất phát.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestAltitude(gain: int[]) → int`

```text
gain = [-5, 1, 5, 0, -7]
→ 1

gain = [-4, -3, -2, -1, 4, 3, 2]
→ 0

gain = [7]
→ 7
```

### Giải thích ví dụ

Độ cao lần lượt là `0, -5, -4, 1, 1, -6`. Giá trị lớn nhất từng đạt là 1, sau khi cộng thêm 5 vào độ cao -4.

### Giới hạn

- `n = gain.length`
- `1 ≤ n ≤ 100`
- `-100 ≤ gain[i] ≤ 100`

### Cách nghĩ

- Độ cao tại mỗi điểm **không được cho trực tiếp**, chỉ có "chênh lệch". Câu hỏi tự nhiên: làm sao đi từ chênh lệch về giá trị thật? Trả lời: cộng dồn, tức là **tổng tiền tố**.
- Độ cao tại điểm `i` = tổng của `i` phần tử chênh lệch đầu tiên. Không cần lưu cả mảng tổng tiền tố, vì ta chỉ cần giá trị lớn nhất: một biến chạy là đủ.
- **Cái bẫy nhỏ:** điểm xuất phát (độ cao 0) cũng là một điểm. Nếu toàn đi xuống, đáp án là 0 chứ không phải một số âm. Vì vậy khởi tạo `highest = 0`.

### Kiến thức cần có trước

- Tổng tiền tố (prefix sum) và ý nghĩa "mảng chênh lệch" ngược lại của nó.
- Tìm giá trị lớn nhất khi duyệt.

### Ý tưởng và sơ đồ

Với chênh lệch `[-5, 1, 5, 0, -7]`, các độ cao lần lượt là `0, -5, -4, 1, 1, -6`:

```mermaid
flowchart LR
    P0["Điểm 0<br/>độ cao 0"] -- "-5" --> P1["-5"]
    P1 -- "+1" --> P2["-4"]
    P2 -- "+5" --> P3["1 (cao nhất)"]
    P3 -- "+0" --> P4["1"]
    P4 -- "-7" --> P5["-6"]
```

Quan hệ giữa hai mảng:

```mermaid
flowchart TD
    G["Mảng chênh lệch gain"] -- "cộng dồn" --> A["Mảng độ cao<br/>(tổng tiền tố, bắt đầu từ 0)"]
    A -- "lấy hiệu hai phần tử kề nhau" --> G
    A --> M(["Lấy max, tính cả 0"])
```

### Các bước giải

1. Đặt `altitude = 0`, `highest = 0`.
2. Với mỗi chênh lệch `g`: `altitude += g`, rồi `highest = max(highest, altitude)`.
3. Trả về `highest`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1), không cần lưu mảng tổng tiền tố.

### Sau bài này bạn nên biết

- **Mảng chênh lệch và tổng tiền tố là hai phép ngược nhau.** Thấy "thay đổi giữa các điểm liên tiếp" thì nghĩ ngay đến cộng dồn.
- Khi chỉ cần một đại lượng tổng hợp (max, min, tổng) của tổng tiền tố, dùng biến chạy thay vì mảng.
- Luôn hỏi: **giá trị ban đầu có được tính không?** Ở đây có, nên khởi tạo bằng 0.

### Bài nâng cao gợi ý

- [1480. Running Sum of 1d Array](01-mang-va-bang-bam.md#p1480): chính phép cộng dồn, ở dạng thuần nhất.
- [724. Find Pivot Index](18-mang-cong-don-va-cay-fenwick.md#p0724): so sánh tổng tiền tố với tổng hậu tố.
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303): dùng mảng tổng tiền tố để trả lời tổng đoạn trong O(1).
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tổng đoạn con lớn nhất, có thể nhìn như "tổng tiền tố trừ tổng tiền tố nhỏ nhất trước đó".

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p1779"></a>1779. Find Nearest Point That Has the Same X or Y Coordinate

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/find-nearest-point-that-has-the-same-x-or-y-coordinate/) · [Lời giải 4 ngôn ngữ](../../easy/1779-find-nearest-point-that-has-the-same-x-or-y-coordinate/) · **[▶ Xem hoạt hình](../../easy/1779-find-nearest-point-that-has-the-same-x-or-y-coordinate/animation.html)**

### Bài toán hỏi gì

Bạn đứng ở toạ độ `(x, y)`. Trong danh sách điểm, chỉ những điểm cùng hoành độ hoặc cùng tung độ với bạn là hợp lệ. Trả về chỉ số của điểm hợp lệ có khoảng cách Manhattan nhỏ nhất (bằng nhau thì lấy chỉ số nhỏ hơn), hoặc -1 nếu không có điểm nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `nearestValidPoint(x: int, y: int, points: int[][]) → int`

```text
x = 3, y = 4, points = [[1, 2], [3, 1], [2, 4], [2, 3], [4, 4]]
→ 2

x = 3, y = 4, points = [[3, 4]]
→ 0

x = 3, y = 4, points = [[2, 3]]
→ -1
```

### Giải thích ví dụ

Các điểm hợp lệ là `(3, 1)` cách 3, `(2, 4)` cách 1 và `(4, 4)` cách 1. Hai điểm cùng cách 1 có chỉ số 2 và 4, lấy chỉ số nhỏ hơn là 2.

### Giới hạn

- `1 ≤ points.length ≤ 10⁴`
- `points[i].length = 2`
- `1 ≤ x, y, a_i, b_i ≤ 10⁴`

### Cách nghĩ

- Đây là bài **"tìm phần tử tốt nhất theo điều kiện"** cơ bản: một lượt duyệt, lọc theo điều kiện, giữ lại ứng viên tốt nhất.
- **Khoảng cách Manhattan** là `|x1 − x2| + |y1 − y2|`. Với điểm hợp lệ, một trong hai số hạng bằng 0, nhưng ta cứ tính đủ công thức cho rõ ràng.
- **Luật hoà theo chỉ số nhỏ** được xử lý miễn phí: duyệt từ trái sang phải và chỉ thay ứng viên khi khoảng cách **nhỏ hơn hẳn**. Nếu dùng `≤`, ta sẽ vô tình chọn chỉ số lớn hơn.
- Không cần sắp xếp hay cấu trúc phức tạp: chỉ hỏi một lần, nên O(n) là tối ưu.

### Kiến thức cần có trước

- Duyệt mảng và giữ biến "tốt nhất đến hiện tại".
- Khoảng cách Manhattan.

### Ý tưởng và sơ đồ

Vị trí `(3, 4)`, các điểm `[[1,2],[3,1],[2,4],[2,3],[4,4]]`:

```mermaid
flowchart TD
    P0["0: (1,2)<br/>không cùng x, y → bỏ"] --> P1["1: (3,1)<br/>cùng x, khoảng cách 3 → best = 1"]
    P1 --> P2["2: (2,4)<br/>cùng y, khoảng cách 1 → best = 2"]
    P2 --> P3["3: (2,3)<br/>không hợp lệ → bỏ"]
    P3 --> P4["4: (4,4)<br/>cùng y, khoảng cách 1<br/>không nhỏ hơn hẳn → giữ 2"]
    P4 --> R(["Đáp án 2"])
```

Bước cuối minh hoạ vì sao phải so sánh **nhỏ hơn hẳn**: điểm 4 hoà với điểm 2 nhưng chỉ số lớn hơn.

### Các bước giải

1. `bestIdx = -1`, `bestDist = +∞`.
2. Duyệt từng điểm `i`; nếu cùng `x` hoặc cùng `y` thì tính khoảng cách `d`.
3. Nếu `d < bestDist`, cập nhật `bestIdx = i`, `bestDist = d`.
4. Trả về `bestIdx`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi điểm xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **lọc + cực trị trong một lượt**, dùng ở rất nhiều bài.
- Luật hoà "chỉ số nhỏ nhất" ⇔ duyệt xuôi và so sánh chặt `<`.
- Khoảng cách Manhattan và cách tính nhanh.

### Bài nâng cao gợi ý

- [1266. Minimum Time Visiting All Points](05-toan-va-bit.md#p1266): khoảng cách trên lưới với đi chéo (khoảng cách Chebyshev).
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): không chỉ một mà k điểm gần nhất, cần heap hoặc quickselect.
- [1030. Matrix Cells in Distance Order](#p1030): sắp xếp mọi ô theo khoảng cách Manhattan tới một tâm.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1860"></a>1860. Incremental Memory Leak

**Độ khó:** Trung bình · **Tag:** Math, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/incremental-memory-leak/) · [Lời giải 4 ngôn ngữ](../../medium/1860-incremental-memory-leak/) · **[▶ Xem hoạt hình](../../medium/1860-incremental-memory-leak/animation.html)**

### Bài toán hỏi gì

Hai thanh nhớ có lượng bộ nhớ trống ban đầu cho trước. Ở giây thứ `i` (bắt đầu từ 1), một chương trình lấy `i` đơn vị từ thanh đang trống nhiều hơn (hòa thì lấy thanh thứ nhất). Khi thanh được chọn không đủ `i` đơn vị, chương trình sập. Hãy trả về giây sập và lượng trống còn lại của hai thanh.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `memLeak(memory1: int, memory2: int) → int[]`

```text
memory1 = 2, memory2 = 2
→ [3, 1, 0]

memory1 = 8, memory2 = 11
→ [6, 0, 4]

memory1 = 0, memory2 = 0
→ [1, 0, 0]
```

### Giải thích ví dụ

Giây 1 hai thanh bằng nhau nên lấy 1 từ thanh thứ nhất, còn `(1, 2)`. Giây 2 thanh thứ hai trống nhiều hơn, lấy 2, còn `(1, 0)`. Giây 3 thanh nhiều nhất chỉ còn 1 đơn vị, không đủ 3, chương trình sập và trả về `[3, 1, 0]`.

### Giới hạn

- `0 ≤ memory1, memory2 ≤ 2³¹ - 1`

### Cách nghĩ

- **Phản xạ đầu tiên:** mô phỏng từng giây. Câu hỏi duy nhất là: có quá chậm không?
- **Ước lượng số bước:** sau `k` giây, tổng đã lấy là `1 + 2 + ... + k = k(k + 1) / 2`. Tổng bộ nhớ tối đa khoảng 2 · 2^31 ≈ 4,3 · 10^9, nên `k` chỉ khoảng `sqrt(2 · 4,3 · 10^9)` ≈ 9,3 · 10^4. Mô phỏng chưa tới 10^5 bước là rất nhanh.
- Bài học ở đây là **ước lượng trước khi tối ưu**: lượng tiêu thụ tăng tuyến tính theo thời gian thì tổng tăng theo bình phương, nên số bước chỉ là căn bậc hai của tổng tài nguyên.
- Có thể tìm công thức đóng bằng giải phương trình bậc hai, nhưng việc chọn thanh xen kẽ làm công thức rắc rối và dễ sai; mô phỏng vừa đúng vừa đơn giản.
- Kiểu số: giá trị ban đầu tối đa 2^31 - 1, vẫn vừa `int` có dấu; ta chỉ trừ đi nên không tràn.

### Kiến thức cần có trước

- Tổng cấp số cộng `1 + 2 + ... + k = k(k + 1) / 2`.
- Viết vòng lặp mô phỏng với điều kiện dừng rõ ràng.

### Ý tưởng và sơ đồ

Ví dụ `memory1 = 8`, `memory2 = 11`:

```mermaid
flowchart LR
    A["i=1: thanh 2<br/>(8, 10)"] --> B["i=2: thanh 2<br/>(8, 8)"]
    B --> C["i=3: hòa, thanh 1<br/>(5, 8)"]
    C --> D["i=4: thanh 2<br/>(5, 4)"]
    D --> E["i=5: thanh 1<br/>(0, 4)"]
    E --> F["i=6: thanh 2 chỉ có 4<br/>sập"]
    F --> R(["Trả về [6, 0, 4]"])
```

```mermaid
flowchart TD
    S["i = 1"] --> Q{"memory1 ≥ memory2?"}
    Q -- "Có" --> A{"memory1 ≥ i?"}
    Q -- "Không" --> B{"memory2 ≥ i?"}
    A -- "Có" --> A2["memory1 -= i"]
    B -- "Có" --> B2["memory2 -= i"]
    A -- "Không" --> X(["Trả về [i, memory1, memory2]"])
    B -- "Không" --> X
    A2 --> N["i += 1"] --> Q
    B2 --> N
```

### Các bước giải

1. Đặt `i = 1`.
2. Chọn thanh trống nhiều hơn (hòa chọn thanh 1).
3. Nếu thanh đó có ít hơn `i` đơn vị thì dừng; ngược lại trừ `i` và tăng `i`.
4. Trả về `[i, memory1, memory2]`.

### Độ phức tạp

- **Thời gian:** O(sqrt(memory1 + memory2)), vì tổng `1 + ... + k` tăng như `k²`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Ước lượng số bước trước khi viết code**: nhiều bài "trông như phải dùng công thức" thực ra mô phỏng là đủ.
- Lượng tiêu thụ tăng dần đều thì số bước là căn bậc hai của tổng tài nguyên, một mẫu hay gặp.
- Đọc kỹ quy tắc hòa và điều kiện dừng: sập xảy ra khi **thanh được chọn** thiếu, không cần xét thanh còn lại.

### Bài nâng cao gợi ý

- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441): tìm `k` lớn nhất với `k(k + 1) / 2 ≤ n`, cùng phép ước lượng tổng cấp số cộng.
- [2079. Watering Plants](11-tham-lam.md#p2079): mô phỏng với tài nguyên cạn dần và quay về nạp lại.
- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823): mô phỏng đơn giản, sau đó có thể tối ưu bằng công thức truy hồi.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation)
- [258. Add Digits](05-toan-va-bit.md#p0258) (Math, Simulation)
- [412. Fizz Buzz](#p0412) (Math, Simulation)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Math, Simulation)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Math, Simulation)

---

## <a id="p1861"></a>1861. Rotating the Box

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/rotating-the-box/) · [Lời giải 4 ngôn ngữ](../../medium/1861-rotating-the-box/) · **[▶ Xem hoạt hình](../../medium/1861-rotating-the-box/animation.html)**

### Bài toán hỏi gì

Một chiếc hộp nhìn từ bên cạnh là một lưới gồm đá `'#'`, vật cản cố định `'*'` và ô trống `'.'`. Xoay hộp 90 độ theo chiều kim đồng hồ, rồi để trọng lực kéo mọi viên đá rơi xuống cho đến khi chạm vật cản, đá khác hoặc đáy. Hãy trả về lưới kết quả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rotateTheBox(boxGrid: string[][]) → string[][]`

```text
boxGrid = [["#", ".", "#"]]
→ [["."], ["#"], ["#"]]

boxGrid = [["#", ".", "*", "."], ["#", "#", "*", "."]]
→ [["#", "."], ["#", "#"], ["*", "*"], [".", "."]]

boxGrid = [["#", "#", "*", ".", "*", "."],
           ["#", "#", "#", "*", ".", "."],
           ["#", "#", "#", ".", "#", "."]]
→ [[".", "#", "#"], [".", "#", "#"], ["#", "#", "*"], ["#", "*", "."], ["#", ".", "*"], ["#", ".", "."]]
```

### Giải thích ví dụ

Sau khi xoay, hàng ngang `# . #` dựng thành một cột với đầu bên phải nằm dưới đáy: từ trên xuống là `#`, `.`, `#`. Viên đá ở trên rơi xuống ô trống giữa rồi dừng lại trên viên đá ở đáy, nên cột thành `.`, `#`, `#`.

### Giới hạn

- `m = boxGrid.length`
- `n = boxGrid[i].length`
- `1 ≤ m, n ≤ 500`
- `boxGrid[i][j]` là `'#'`, `'*'` hoặc `'.'`

### Cách nghĩ

- **Ngây thơ:** xoay lưới trước, rồi với mỗi cột, cho từng viên đá rơi từng ô một. Một viên có thể rơi O(m) ô, tổng có thể tới O(m² · n). Vẫn qua được với lưới 500 × 500 nhưng lãng phí.
- **Quan sát 1:** khi xoay theo chiều kim đồng hồ, **đầu phải** của mỗi hàng cũ trở thành **đáy** của một cột mới. Vậy "rơi xuống" sau khi xoay chính là "trượt sang phải" trong hàng cũ. Các hàng hoàn toàn độc lập với nhau.
- **Quan sát 2:** trong một hàng, các vật cản chia hàng thành các khúc; trong mỗi khúc, đá dồn hết về đầu phải. Không cần mô phỏng từng bước, chỉ cần biết "ô thấp nhất còn trống" trong khúc hiện tại.
- Từ đó ra kỹ thuật **một con trỏ "chỗ đáp"**: quét hàng từ phải sang trái, giữ `land` là ô xa nhất bên phải mà đá còn trượt tới được. Gặp vật cản thì `land` nhảy về ngay bên trái nó; gặp đá thì đặt đá tại `land` rồi lùi `land` một ô. Giống hệt kỹ thuật "dồn phần tử khác 0" trong [283. Move Zeroes](02-hai-con-tro.md#p0283).
- Ghi thẳng vào lưới đã xoay theo công thức: ô `(i, j)` cũ sang ô `(j, m - 1 - i)` mới. Lưới mới khởi tạo toàn `'.'`, nên chỗ đá rời đi tự động trống.

### Kiến thức cần có trước

- Duyệt ma trận và công thức xoay 90 độ: `(i, j) → (j, m - 1 - i)`, như trong [48. Rotate Image](#p0048).
- Kỹ thuật hai con trỏ "ghi/đọc" để dồn phần tử về một phía.

### Ý tưởng và sơ đồ

Xét một hàng `# . # . * # .` (chỉ số 0 đến 6), quét từ phải sang trái:

```mermaid
flowchart LR
    A["j=6 '.': bỏ qua<br/>land = 6"] --> B["j=5 '#': đặt tại 6<br/>land = 5"]
    B --> C["j=4 '*': giữ tại 4<br/>land = 3"]
    C --> D["j=3 '.': bỏ qua"]
    D --> E["j=2 '#': đặt tại 3<br/>land = 2"]
    E --> F["j=1 '.': bỏ qua"]
    F --> G["j=0 '#': đặt tại 2<br/>land = 1"]
    G --> R(["Hàng sau khi dồn:<br/>. . # # * . #"])
```

Hàng đó sau đó được ghi thành một cột của lưới đã xoay: hàng `i` thành cột `m - 1 - i`, vị trí `j` trong hàng thành hàng `j` trong cột.

```mermaid
flowchart TD
    S["Với mỗi hàng i:<br/>col = m - 1 - i, land = n - 1"] --> J["Quét j từ n - 1 về 0"]
    J --> Q{"Ô (i, j) là gì?"}
    Q -- "'*'" --> O["result[j][col] = '*'<br/>land = j - 1"]
    Q -- "'#'" --> T["result[land][col] = '#'<br/>land -= 1"]
    Q -- "'.'" --> J
    O --> J
    T --> J
```

### Các bước giải

1. Tạo lưới kết quả `n × m` toàn `'.'`.
2. Với mỗi hàng `i`: `col = m - 1 - i`, `land = n - 1`.
3. Quét `j` từ `n - 1` về 0: vật cản giữ nguyên vị trí và đặt `land = j - 1`; đá đặt tại `land` rồi giảm `land`; ô trống bỏ qua.
4. Trả về lưới kết quả.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô được xét một lần.
- **Bộ nhớ:** O(m · n) cho lưới kết quả (ngoài đầu ra chỉ O(1)).

### Sau bài này bạn nên biết

- **Đổi hệ quy chiếu**: "xoay rồi cho rơi" tương đương "cho trượt rồi xoay", và trượt trong hàng gốc dễ hơn nhiều.
- Mẫu **con trỏ ghi** dồn phần tử về một phía trong O(n), với "bức tường" (vật cản) đặt lại con trỏ.
- Thuộc công thức xoay: chiều kim đồng hồ `(i, j) → (j, m - 1 - i)`; ngược chiều `(i, j) → (n - 1 - j, i)`.
- Lưới không vuông thì kích thước đổi từ `m × n` thành `n × m`, không xoay tại chỗ được.

### Bài nâng cao gợi ý

- [48. Rotate Image](#p0048): xoay ma trận vuông tại chỗ.
- [283. Move Zeroes](02-hai-con-tro.md#p0283): con trỏ ghi dồn phần tử về một phía, cùng tư duy với việc dồn đá.
- [1886. Determine Whether Matrix Can Be Obtained By Rotation](05-toan-va-bit.md#p1886): luyện công thức xoay qua nhiều góc.
- [289. Game of Life](#p0289): cập nhật lưới theo luật, cần cẩn thận để không ghi đè dữ liệu còn đang đọc.

### Bài liên quan (cùng tag)

- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Matrix, Two Pointers)
- [2503. Maximum Number of Points From Grid Queries](14-do-thi-bfs-dfs.md#p2503) (Array, Matrix, Two Pointers)
- [3239. Minimum Number of Flips to Make Binary Grid Palindromic I](02-hai-con-tro.md#p3239) (Array, Matrix, Two Pointers)
- [3240. Minimum Number of Flips to Make Binary Grid Palindromic II](02-hai-con-tro.md#p3240) (Array, Matrix, Two Pointers)
- [3643. Flip Square Submatrix Vertically](#p3643) (Array, Matrix, Two Pointers)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Two Pointers)

---

## <a id="p1878"></a>1878. Get Biggest Three Rhombus Sums in a Grid

**Độ khó:** Trung bình · **Tag:** Array, Math, Sorting, Heap (Priority Queue), Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../medium/1878-get-biggest-three-rhombus-sums-in-a-grid/) · **[▶ Xem hoạt hình](../../medium/1878-get-biggest-three-rhombus-sums-in-a-grid/animation.html)**

### Bài toán hỏi gì

Trong một lưới số, "hình thoi" là một hình vuông xoay 45 độ có bốn đỉnh nằm trên các ô; tổng của nó là tổng các ô **trên viền** (một ô đơn lẻ cũng là hình thoi kích thước 0). Trả về ba tổng **khác nhau** lớn nhất theo thứ tự giảm dần (ít hơn ba nếu không đủ).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getBiggestThree(grid: int[][]) → int[]`

```text
grid = [[3, 4, 5, 1, 3],
        [3, 3, 4, 2, 3],
        [20, 30, 200, 40, 10],
        [1, 5, 5, 4, 1],
        [4, 3, 2, 2, 5]]
→ [228, 216, 211]

grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
→ [20, 9, 8]

grid = [[7, 7, 7]]
→ [7]
```

### Giải thích ví dụ

Hình thoi có bốn đỉnh 3 (trên), 20 (trái), 200 (phải), 5 (dưới) cho tổng `3 + 20 + 200 + 5 = 228`. Hai tổng tiếp theo cũng dùng ô 200: `2 + 200 + 10 + 4 = 216` khi ô này là đỉnh trái, và `200 + 5 + 4 + 2 = 211` khi ô này là đỉnh trên.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 50`
- `1 ≤ grid[i][j] ≤ 10⁵`

### Cách nghĩ

- **Mô tả một hình thoi bằng con số:** chọn đỉnh trên `(r, c)` và nửa bề rộng `k`. Hai đỉnh bên là `(r + k, c - k)` và `(r + k, c + k)`, đỉnh dưới là `(r + 2k, c)`. Hình thoi hợp lệ khi ba đỉnh này nằm trong lưới. Có thể liệt kê đầy đủ mà không bỏ sót hay lặp.
- **Ước lượng chi phí trước khi tối ưu:** lưới tối đa 50 x 50, `k` tối đa khoảng 25, mỗi viền có `4k` ô. Tổng cộng cỡ vài triệu phép cộng: duyệt trực tiếp là đủ nhanh. Đây là lúc nên chọn cách **đơn giản và chắc chắn đúng**.
- **Đi viền không đếm trùng:** đi bốn cạnh, mỗi cạnh `k` bước, tính đỉnh xuất phát và bỏ đỉnh kết thúc (đỉnh đó là điểm xuất phát của cạnh sau). Tổng đúng `4k` ô, mỗi ô một lần.
- **Chỉ cần ba giá trị lớn nhất khác nhau:** không lưu mọi tổng; giữ một danh sách tối đa 3 phần tử đã sắp xếp, bỏ qua giá trị đã có. Đây là phiên bản thu nhỏ của "top-k bằng heap".
- **Tối ưu nếu lưới lớn hơn:** dùng tổng tiền tố theo hai đường chéo để tính mỗi cạnh trong O(1). Ở giới hạn này không cần.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng, cột và theo đường chéo.
- Giữ top-k phần tử phân biệt (với `k` nhỏ thì danh sách sắp xếp là đủ, `k` lớn thì dùng heap).
- Ý tưởng tổng tiền tố (để biết cách tối ưu khi cần), như [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304).

### Ý tưởng và sơ đồ

Một hình thoi với đỉnh trên `(r, c)`, nửa bề rộng `k`, được đi theo bốn cạnh:

```mermaid
flowchart LR
    T["Đỉnh trên<br/>(r, c)"] -- "k bước: hàng+1, cột+1" --> R["Đỉnh phải<br/>(r+k, c+k)"]
    R -- "k bước: hàng+1, cột-1" --> B["Đỉnh dưới<br/>(r+2k, c)"]
    B -- "k bước: hàng-1, cột-1" --> L["Đỉnh trái<br/>(r+k, c-k)"]
    L -- "k bước: hàng-1, cột+1" --> T
```

Ví dụ lưới `[[1,2,3],[4,5,6],[7,8,9]]`: đỉnh trên `(0, 1)`, `k = 1` đi qua 2, 6, 8, 4 được 20; các hình thoi kích thước 0 cho 1..9. Ba giá trị khác nhau lớn nhất là `[20, 9, 8]`.

Cập nhật danh sách ba giá trị lớn nhất:

```mermaid
flowchart TD
    V["Tổng mới v"] --> Q{"v đã có trong top?"}
    Q -- "Có" --> SKIP(["Bỏ qua"])
    Q -- "Không" --> ADD["Thêm v, sắp xếp giảm dần"]
    ADD --> C{"Quá 3 phần tử?"}
    C -- "Có" --> POP["Bỏ phần tử nhỏ nhất"]
    C -- "Không" --> OK(["Giữ nguyên"])
```

### Các bước giải

1. Với mỗi ô `(r, c)`: thêm `grid[r][c]` (hình thoi kích thước 0).
2. Với `k = 1, 2, ...` khi `r + 2k < m`, `c - k >= 0`, `c + k < n`: cộng `k` ô trên mỗi cạnh như sơ đồ, rồi thêm tổng vào danh sách top.
3. Hàm thêm: bỏ qua nếu trùng, chèn rồi sắp xếp giảm dần, cắt còn 3 phần tử.
4. Trả về danh sách.

### Độ phức tạp

- **Thời gian:** O(m · n · min(m, n)²): mỗi ô làm đỉnh trên, mỗi `k` tốn O(k).
- **Bộ nhớ:** O(1) ngoài danh sách tối đa 3 phần tử.

### Sau bài này bạn nên biết

- **Tham số hóa hình học**: mô tả hình bằng vài con số (đỉnh, bán kính) giúp liệt kê đầy đủ và kiểm tra biên dễ dàng.
- Đi viền đa giác: mỗi cạnh tính đầu, bỏ cuối để không đếm trùng đỉnh.
- Luôn ước lượng số phép tính trước khi tối ưu; nếu vét cạn đủ nhanh thì code đơn giản ít lỗi hơn.
- "Ba giá trị **khác nhau**": nhớ loại trùng, nếu không đáp án sẽ lặp số.

### Bài nâng cao gợi ý

- [1572. Matrix Diagonal Sum](#p1572): bài khởi động về duyệt đường chéo của ma trận.
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314): tổng tiền tố 2D để tính tổng vùng nhanh, ý tưởng dùng khi muốn tối ưu bài này.
- [414. Third Maximum Number](01-mang-va-bang-bam.md#p0414): giữ ba giá trị lớn nhất khác nhau trong một lượt duyệt.

### Bài liên quan (cùng tag)

- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Heap (Priority Queue), Matrix, Prefix Sum, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Matrix, Sorting)
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Array, Heap (Priority Queue), Math, Sorting)
- [1030. Matrix Cells in Distance Order](#p1030) (Array, Math, Matrix, Sorting)
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Prefix Sum, Sorting)
- [1337. The K Weakest Rows in a Matrix](17-sap-xep-heap-chia-de-tri.md#p1337) (Array, Heap (Priority Queue), Matrix, Sorting)

---

## <a id="p1895"></a>1895. Largest Magic Square

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-magic-square/) · [Lời giải 4 ngôn ngữ](../../medium/1895-largest-magic-square/) · **[▶ Xem hoạt hình](../../medium/1895-largest-magic-square/animation.html)**

### Bài toán hỏi gì

Trong một lưới số nguyên, tìm cạnh của hình vuông con lớn nhất mà mọi hàng, mọi cột và cả hai đường chéo của nó đều có cùng một tổng. Một ô đơn lẻ luôn thỏa, nên đáp án ít nhất là 1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestMagicSquare(grid: int[][]) → int`

```text
grid = [[7, 1, 4, 5, 6],
        [2, 5, 1, 6, 4],
        [1, 5, 4, 3, 2],
        [1, 2, 7, 3, 4]]
→ 3

grid = [[5, 1, 3, 1], [9, 3, 3, 1], [1, 3, 3, 8]]
→ 2

grid = [[42]]
→ 1
```

### Giải thích ví dụ

Hình vuông 3 × 3 gồm các hàng 1 đến 3 và các cột 1 đến 3 là `[5, 1, 6]`, `[5, 4, 3]`, `[2, 7, 3]`. Mọi hàng, mọi cột và hai đường chéo (`5 + 4 + 3` và `6 + 4 + 2`) đều có tổng 12. Cả hai hình vuông 4 × 4 đều có các hàng lệch tổng nhau, nên cạnh lớn nhất là 3.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 50`
- `1 ≤ grid[i][j] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** với mọi kích thước `k` và mọi góc trên-trái, cộng lại từng hàng, từng cột: mỗi hình vuông tốn O(k²). Tổng cộng O(m·n·min(m,n)³), với lưới 50×50 là khoảng 3·10^8: chậm.
- **Câu hỏi mở khóa:** phần tốn kém là gì? Là **cộng lại cùng một đoạn hàng/cột nhiều lần**. Tổng một đoạn liên tiếp trên một hàng là bài toán kinh điển của **tổng tiền tố**: O(1) cho mỗi truy vấn.
- Dựng tổng tiền tố theo **từng hàng** và theo **từng cột**. Khi đó kiểm tra `k` hàng và `k` cột của hình vuông chỉ còn O(k). Hai đường chéo cộng trực tiếp cũng O(k) (có thể dựng thêm tiền tố chéo, nhưng không cần).
- **Thứ tự duyệt:** đề hỏi kích thước lớn nhất, nên thử `k` **từ lớn xuống nhỏ** và dừng ngay ở hình vuông đầu tiên đạt. Trong trường hợp tốt, ta kết thúc rất sớm.
- Kiểm tra cũng nên **thoát sớm**: lấy tổng hàng đầu làm chuẩn, gặp tổng nào khác là bỏ.

### Kiến thức cần có trước

- Tổng tiền tố 1 chiều: tổng đoạn `[l, r)` = `prefix[r] − prefix[l]`.
- Duyệt ma trận theo góc và kích thước hình vuông con.
- Tổng tiền tố 2 chiều để thấy bức tranh rộng hơn, xem [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304).

### Ý tưởng và sơ đồ

Tổng tiền tố hàng `row[i][j]` là tổng `j` ô đầu của hàng `i`; tổng tiền tố cột `col[i][j]` là tổng `i` ô đầu của cột `j`. Kiểm tra hình vuông cạnh `k` tại góc `(r, c)`:

```mermaid
flowchart TD
    T["target = row[r][c+k] − row[r][c]<br/>(tổng hàng đầu)"] --> H{"Mọi hàng r+1..r+k−1<br/>có tổng = target?"}
    H -- "Không" --> N(["Không phải hình vuông thần kỳ"])
    H -- "Có" --> C{"Mọi cột c..c+k−1:<br/>col[r+k][j] − col[r][j] = target?"}
    C -- "Không" --> N
    C -- "Có" --> D{"Hai đường chéo<br/>đều bằng target?"}
    D -- "Không" --> N
    D -- "Có" --> Y(["Thần kỳ: trả về k"])
```

Ví dụ hình vuông Lo Shu 3×3 `[[2,7,6],[9,5,1],[4,3,8]]`: mọi hàng, cột, chéo đều bằng 15. Vòng ngoài thử kích thước giảm dần:

```mermaid
flowchart LR
    K["k = min(m, n)"] --> L["Thử mọi góc (r, c)<br/>còn vừa hình vuông k×k"]
    L --> Q{"Có góc nào đạt?"}
    Q -- "Có" --> R(["Trả về k"])
    Q -- "Không, k > 2" --> D["k −= 1"] --> L
    Q -- "Không, k = 2" --> O(["Trả về 1"])
```

### Các bước giải

1. Dựng `row` (m hàng, n+1 cột) và `col` (m+1 hàng, n cột) bằng một lượt duyệt lưới.
2. Với `k` từ `min(m, n)` giảm xuống 2, với mọi góc `(r, c)` mà `r + k ≤ m`, `c + k ≤ n`:
   - lấy tổng hàng đầu làm `target`;
   - so các tổng hàng còn lại, các tổng cột, rồi hai đường chéo với `target`;
   - đạt hết thì trả về `k`.
3. Không tìm thấy thì trả về 1.

### Độ phức tạp

- **Thời gian:** O(m·n·min(m,n)²): có O(m·n·min(m,n)) hình vuông ở mọi kích thước, mỗi cái kiểm tra trong O(k).
- **Bộ nhớ:** O(m·n) cho hai bảng tiền tố.

### Sau bài này bạn nên biết

- **Tiền tố theo hướng cần dùng:** không phải lúc nào cũng cần tiền tố 2 chiều; ở đây cần tổng **từng hàng** và **từng cột** riêng, nên dựng tiền tố 1 chiều cho mỗi hướng.
- **Duyệt theo thứ tự đáp án:** khi hỏi "lớn nhất", thử từ lớn xuống và dừng sớm.
- Chú ý chỉ số: đường chéo phụ của hình vuông tại `(r, c)` là các ô `(r+t, c+k−1−t)`.
- Một ô đơn luôn thỏa, nên vòng lặp chỉ cần xét `k ≥ 2`.

### Bài nâng cao gợi ý

- [840. Magic Squares In Grid](01-mang-va-bang-bam.md#p0840): phiên bản cố định 3×3 với thêm điều kiện chữ số 1..9.
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tổng tiền tố 2 chiều cho truy vấn hình chữ nhật bất kỳ.
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292): tìm hình vuông lớn nhất theo điều kiện tổng, kết hợp tiền tố 2 chiều và tìm kiếm.
- [221. Maximal Square](10-quy-hoach-dong.md#p0221): hình vuông lớn nhất toàn số 1, giải bằng quy hoạch động.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314) (Array, Matrix, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Matrix, Prefix Sum)

---

## <a id="p1914"></a>1914. Cyclically Rotating a Grid

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/cyclically-rotating-a-grid/) · [Lời giải 4 ngôn ngữ](../../medium/1914-cyclically-rotating-a-grid/) · **[▶ Xem hoạt hình](../../medium/1914-cyclically-rotating-a-grid/animation.html)**

### Bài toán hỏi gì

Một lưới có số hàng và số cột đều chẵn được chia thành các **vòng** chữ nhật lồng nhau (như vỏ hành). Xoay mỗi vòng ngược chiều kim đồng hồ `k` bước, mỗi bước mọi phần tử của vòng dịch sang ô kế tiếp, rồi trả về lưới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rotateGrid(grid: int[][], k: int) → int[][]`

```text
grid = [[40, 10], [30, 20]], k = 1
→ [[10, 20], [40, 30]]

grid = [[1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12],
        [13, 14, 15, 16]]
k = 2
→ [[3, 4, 8, 12],
   [2, 11, 10, 16],
   [1, 7, 6, 15],
   [5, 9, 13, 14]]

grid = [[1, 2], [3, 4]], k = 4
→ [[1, 2], [3, 4]]
```

### Giải thích ví dụ

Lưới 2 × 2 chỉ có một vòng. Xoay ngược chiều kim đồng hồ một bước thì 10 sang góc trên trái, 40 xuống góc dưới trái, 30 sang góc dưới phải và 20 lên góc trên phải, được `[[10, 20], [40, 30]]`.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `2 ≤ m, n ≤ 50`
- Cả `m` và `n` đều là số chẵn
- `1 ≤ grid[i][j] ≤ 5000`
- `1 ≤ k ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng bước một: mỗi bước dịch cả vòng mất O(độ dài vòng), làm `k` lần. Nhưng `k` có thể tới 10^9, nên cách này quá chậm.
- **Câu hỏi mở khóa:** một vòng thực chất là gì? Nếu đi dọc theo vòng theo một chiều cố định, ta được một **danh sách vòng tròn**. Xoay vòng `k` bước chính là **dịch vòng tròn** danh sách đó `k` vị trí.
- Dịch vòng tròn có chu kỳ: dịch `size` bước thì quay về như cũ. Vậy chỉ cần dịch `k mod size` bước, và có thể làm trong **một lần ghi** bằng công thức chỉ số, không cần lặp.
- Các vòng **độc lập** nhau: xử lý lần lượt từ vòng ngoài vào trong, mỗi vòng dùng một mảng tạm riêng.
- Phần khó nhất không phải thuật toán mà là **đi đúng thứ tự các ô** trên vòng mà không đếm trùng góc. Mẹo: mỗi cạnh lấy nửa khoảng `[đầu, cuối)`, bốn cạnh nối nhau khít.

### Kiến thức cần có trước

- Duyệt ma trận theo lớp, như trong [54. Spiral Matrix](#p0054) (duyệt xoắn ốc) và [48. Rotate Image](#p0048) (xoay ảnh theo từng lớp).
- Phép dịch vòng tròn với chỉ số `(i - shift) mod size`, giống ý tưởng của [189. Rotate Array](02-hai-con-tro.md#p0189).

### Ý tưởng và sơ đồ

Với lưới 4 × 4, vòng ngoài có 12 ô. Ta đi ngược chiều kim đồng hồ, bắt đầu ở góc trên trái: xuống cạnh trái, sang phải theo cạnh dưới, lên cạnh phải, sang trái theo cạnh trên. Mỗi cạnh lấy nửa khoảng để các góc không bị lấy hai lần:

```mermaid
flowchart LR
    A["Cạnh trái<br/>hàng top..bottom-1<br/>cột left"] --> B["Cạnh dưới<br/>cột left..right-1<br/>hàng bottom"]
    B --> C["Cạnh phải<br/>hàng bottom..top+1<br/>cột right"]
    C --> D["Cạnh trên<br/>cột right..left+1<br/>hàng top"]
    D -- "khép vòng" --> A
```

Xoay ngược chiều kim đồng hồ một bước nghĩa là phần tử ở vị trí `i - 1` của đường đi chuyển sang vị trí `i`. Ví dụ vòng có 4 ô (lưới 2 × 2) với `k = 1`:

```mermaid
flowchart LR
    V["values theo thứ tự đi:<br/>[1, 3, 4, 2]"] --> S["shift = k mod 4 = 1"]
    S --> W["ô i nhận values[(i - 1) mod 4]<br/>→ [2, 1, 3, 4]"]
    W --> G(["Ghi lại lưới:<br/>[[2, 4], [1, 3]]"])
```

### Các bước giải

1. Với mỗi lớp `layer` từ 0 tới `min(m, n)/2 - 1`, xác định `top`, `left`, `bottom`, `right`.
2. Gom tọa độ các ô của vòng theo thứ tự đã mô tả vào danh sách `cells`; chép giá trị tương ứng vào `values`.
3. Tính `shift = k mod size`.
4. Với mỗi `i`, ghi `values[(i - shift) mod size]` vào ô `cells[i]`.
5. Trả về lưới.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô được đọc và ghi đúng một lần, bất kể `k` lớn bao nhiêu.
- **Bộ nhớ:** O(m + n) cho mảng tạm của một vòng.

### Sau bài này bạn nên biết

- **Giảm `k` bằng phép mod**: mọi thao tác có chu kỳ đều nên rút gọn số lần lặp trước khi làm.
- **Duỗi phẳng cấu trúc vòng** thành danh sách giúp biến bài 2 chiều rối rắm thành bài 1 chiều đơn giản.
- Khi duyệt viền chữ nhật, dùng **nửa khoảng** trên mỗi cạnh để tránh lấy trùng góc, một lỗi off-by-one rất phổ biến.
- Trong JS/C#, `(i - shift) % size` có thể âm: cộng thêm `size` trước khi lấy dư.

### Bài nâng cao gợi ý

- [48. Rotate Image](#p0048): xoay ma trận 90 độ tại chỗ, cũng xử lý theo từng lớp.
- [54. Spiral Matrix](#p0054): duyệt ma trận xoắn ốc, luyện cách đi viền không trùng góc.
- [59. Spiral Matrix II](#p0059): điền ma trận xoắn ốc, chiều ngược lại của bài trên.
- [189. Rotate Array](02-hai-con-tro.md#p0189): dịch vòng mảng `k` bước, phiên bản 1 chiều của bài này.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p1958"></a>1958. Check if Move is Legal

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-move-is-legal/) · [Lời giải 4 ngôn ngữ](../../medium/1958-check-if-move-is-legal/) · **[▶ Xem hoạt hình](../../medium/1958-check-if-move-is-legal/animation.html)**

### Bài toán hỏi gì

Trên bàn cờ 8 × 8 gồm ô đen, ô trắng và ô trống, người chơi đặt một quân màu của mình vào một ô trống. Nước đi hợp lệ nếu theo một hướng thẳng nào đó (ngang, dọc hoặc chéo), quân mới trở thành **một đầu** của một đoạn dài ít nhất ba ô, hai đầu cùng màu người chơi và mọi ô ở giữa đều mang màu đối phương. Hỏi nước đi có hợp lệ không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `checkMove(board: string[][], rMove: int, cMove: int, color: string) → bool`

```text
board = [[".", ".", ".", "B", ".", ".", ".", "."],
         [".", ".", ".", "W", ".", ".", ".", "."],
         [".", ".", ".", "W", ".", ".", ".", "."],
         [".", ".", ".", "W", ".", ".", ".", "."],
         ["W", "B", "B", ".", "W", "W", "W", "B"],
         [".", ".", ".", "B", ".", ".", ".", "."],
         [".", ".", ".", "B", ".", ".", ".", "."],
         [".", ".", ".", "W", ".", ".", ".", "."]]
rMove = 4
cMove = 3
color = "B"
→ true
```

### Giải thích ví dụ

Đặt quân `B` vào ô `(4, 3)` rồi nhìn thẳng lên trên: ba ô `(3, 3)`, `(2, 3)`, `(1, 3)` đều là `W`, và ô `(0, 3)` là `B`. Đoạn dài 5 ô này có hai đầu `B` kẹp toàn `W` ở giữa, nên nước đi hợp lệ.

### Giới hạn

- `board.length = board[r].length = 8`
- `0 ≤ rMove, cMove < 8`
- `board[rMove][cMove] = '.'`
- `color` là `'B'` hoặc `'W'`

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đoạn thẳng trên bàn cờ chứa ô vừa đặt rồi kiểm tra từng đoạn. Làm được vì bàn cờ nhỏ, nhưng rối và dễ sai.
- **Câu hỏi mở khóa:** quân mới luôn là **một đầu mút** của đoạn tốt. Vậy chỉ cần **đi ra ngoài** từ ô vừa đặt theo từng hướng một, không cần xét đoạn nào khác.
- Theo một hướng, đoạn tốt có hình dạng cố định: `[quân mới] [đối phương]+ [quân mình]`. Đi qua liên tiếp các ô màu đối phương, dừng ở ô đầu tiên không phải màu đối phương. Hướng đó tốt khi và chỉ khi:
  - đã đi qua **ít nhất một** ô đối phương (đoạn dài ≥ 3), và
  - ô dừng lại **nằm trong bàn cờ** và là **màu của mình**.
- Đây chính là luật lật quân của cờ Othello (Reversi). Kỹ thuật dùng mảng hướng `(dr, dc)` là công cụ chuẩn cho mọi bài duyệt lưới theo 8 hướng.

### Kiến thức cần có trước

- Duyệt ma trận theo 8 hướng bằng cặp `(dr, dc)` với `dr, dc ∈ {-1, 0, 1}`, bỏ `(0, 0)`.
- Kiểm tra biên trước khi truy cập ô.
- Ở C#, bàn cờ là `char[][]` và màu là `char`, so sánh bằng `'.'`, `'B'`, `'W'`.

### Ý tưởng và sơ đồ

Tám hướng tỏa ra từ ô vừa đặt:

```mermaid
flowchart TD
    M["Ô vừa đặt (r, c)"] --> N["(-1, 0) lên"]
    M --> S["(1, 0) xuống"]
    M --> W["(0, -1) trái"]
    M --> E["(0, 1) phải"]
    M --> NW["(-1, -1)"]
    M --> NE["(-1, 1)"]
    M --> SW["(1, -1)"]
    M --> SE["(1, 1)"]
```

Kiểm tra một hướng:

```mermaid
flowchart TD
    A["Bước 1 ô theo (dr, dc), steps = 1"] --> Q{"Trong bàn cờ và là<br/>màu đối phương?"}
    Q -- "Có" --> B["Bước tiếp, steps++"] --> Q
    Q -- "Không" --> C{"steps ≥ 2, trong bàn cờ<br/>và là màu của mình?"}
    C -- "Có" --> T(["Hướng tốt: trả về true"])
    C -- "Không" --> F(["Hướng này không tốt,<br/>thử hướng khác"])
```

Ví dụ: đặt quân đen, đi xuống gặp `W, W, W` rồi gặp `B`: đoạn dài 5 ô, hợp lệ. Nếu đi tới `W, W` rồi gặp ô trống hoặc ra khỏi bàn cờ thì hướng đó không tính. Nếu ngay ô kề đã là quân đen thì đoạn chỉ dài 2 ô, cũng không tính.

### Các bước giải

1. Với mỗi hướng `(dr, dc)` khác `(0, 0)`:
   1. Bắt đầu tại ô kề theo hướng đó, đếm số bước.
   2. Khi ô còn trong bàn cờ và mang màu đối phương thì bước tiếp.
   3. Nếu đã qua ít nhất một ô đối phương và ô hiện tại trong bàn cờ, mang màu của mình, trả về `true`.
2. Hết 8 hướng mà không có hướng tốt thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(1): tối đa 8 hướng × 7 bước trên bàn cờ cố định 8 × 8.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mảng hướng `(dr, dc)` biến 8 đoạn code gần giống nhau thành một vòng lặp.
- Khi một phần tử chắc chắn là **đầu mút**, chỉ cần đi ra ngoài từ nó thay vì xét mọi đoạn.
- Ba lỗi hay gặp: quên điều kiện "ít nhất một ô đối phương", quên kiểm tra biên ở ô dừng, và coi ô trống như màu đối phương.

### Bài nâng cao gợi ý

- [1222. Queens That Can Attack the King](#p1222): cũng đi theo 8 hướng từ một ô, dừng ở quân đầu tiên gặp được.
- [289. Game of Life](#p0289): duyệt 8 ô lân cận bằng mảng hướng, thêm thách thức cập nhật tại chỗ.
- [1275. Find Winner on a Tic Tac Toe Game](#p1275): kiểm tra hàng, cột, đường chéo trên bàn cờ nhỏ.
- [79. Word Search](09-quay-lui.md#p0079): duyệt lưới theo hướng kết hợp quay lui.

### Bài liên quan (cùng tag)

- [2018. Check if Word Can Be Placed In Crossword](#p2018) (Array, Enumeration, Matrix)
- [2397. Maximum Rows Covered by Columns](09-quay-lui.md#p2397) (Array, Enumeration, Matrix)
- [3044. Most Frequent Prime](01-mang-va-bang-bam.md#p3044) (Array, Enumeration, Matrix)
- [3127. Make a Square with the Same Color](01-mang-va-bang-bam.md#p3127) (Array, Enumeration, Matrix)
- [3197. Find the Minimum Area to Cover All Ones II](10-quy-hoach-dong.md#p3197) (Array, Enumeration, Matrix)
- [3256. Maximum Value Sum by Placing Three Rooks I](10-quy-hoach-dong.md#p3256) (Array, Enumeration, Matrix)

---

## <a id="p2018"></a>2018. Check if Word Can Be Placed In Crossword

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/) · [Lời giải 4 ngôn ngữ](../../medium/2018-check-if-word-can-be-placed-in-crossword/) · **[▶ Xem hoạt hình](../../medium/2018-check-if-word-can-be-placed-in-crossword/animation.html)**

### Bài toán hỏi gì

Một bảng ô chữ có ô trống (`' '`), ô bị chặn (`'#'`) và ô đã có sẵn chữ cái. Hỏi có thể điền một từ vào bảng theo hàng ngang hoặc cột dọc, đọc theo chiều nào cũng được, sao cho từ lấp **kín** một dãy ô không bị chặn (hai đầu dãy phải là `'#'` hoặc mép bảng) và mọi chữ cái có sẵn trong dãy đều khớp với từ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `placeWordInCrossword(board: string[][], word: string) → bool`

```text
board = [["#", " ", "#"], [" ", " ", "#"], ["#", "c", " "]]
word = "abc"
→ true

board = [[" ", "#", "a"], [" ", "#", "c"], [" ", "#", "a"]]
word = "ac"
→ false

board = [["#", " ", "#"], [" ", " ", "#"], ["#", " ", "c"]]
word = "ca"
→ true
```

### Giải thích ví dụ

Cột giữa đọc từ trên xuống là hai ô trống rồi tới `c`, cả hai đầu đều là mép bảng. Điền `a` và `b` vào hai ô trống thì cột thành `"abc"`, chữ `c` có sẵn khớp với từ, nên trả về `true`.

### Giới hạn

- `m = board.length`
- `n = board[i].length`
- `1 ≤ m * n ≤ 2·10⁵`
- `board[i][j]` là `' '`, `'#'` hoặc một chữ cái tiếng Anh viết thường
- `1 ≤ word.length ≤ max(m, n)`
- `word` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử mọi ô làm điểm bắt đầu, mọi hướng trong 4 hướng, kiểm tra ô trước điểm đầu và ô sau điểm cuối có bị chặn không, rồi so từng chữ. Làm được, nhưng rất dễ sai ở các điều kiện biên.
- **Đọc lại điều kiện biên:** "hai đầu phải là `'#'` hoặc mép bảng" có nghĩa là từ phải nằm trong **một dãy tối đại** các ô không bị chặn, và dãy đó dài đúng bằng từ. Từ không thể nằm ở giữa một dãy dài hơn.
- Vậy thay vì liệt kê điểm bắt đầu, hãy **liệt kê các khe**: cắt mỗi hàng và mỗi cột tại các ô `'#'`. Mỗi mảnh là một khe ứng viên, và chỉ những khe dài đúng `len(word)` mới đáng xét.
- **Giảm 4 hướng xuống 2:** điền từ phải sang trái vào một khe cũng chính là điền **từ đảo ngược** từ trái sang phải. Nên chỉ cần quét hàng và cột, mỗi khe so với `word` và `word` đảo.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng và theo cột.
- Tách chuỗi theo ký tự phân cách (`split`).
- Bài tìm từ trên lưới như [79. Word Search](09-quay-lui.md#p0079), để thấy sự khác biệt: ở đây từ đi thẳng, không rẽ.

### Ý tưởng và sơ đồ

Ví dụ một hàng `a _ # _ c _` (dấu gạch dưới là ô trống) với từ `bcd`: cắt tại `'#'` cho hai khe, chỉ khe dài 3 mới được thử.

```mermaid
flowchart LR
    ROW["Hàng: a, trống, #, trống, c, trống"] --> SPLIT["Cắt tại ô #"]
    SPLIT --> S1["Khe 1: a, trống<br/>dài 2, bỏ qua"]
    SPLIT --> S2["Khe 2: trống, c, trống<br/>dài 3, so với bcd: khớp"]
```

Với mỗi khe đúng độ dài, quy tắc khớp rất đơn giản:

```mermaid
flowchart TD
    K["Khe dài đúng len(word)"] --> F{"Mọi ô là trống<br/>hoặc trùng chữ của word?"}
    F -- "Có" --> YES(["Trả về true"])
    F -- "Không" --> R{"Mọi ô là trống<br/>hoặc trùng chữ của word đảo?"}
    R -- "Có" --> YES
    R -- "Không" --> NEXT["Xét khe tiếp theo"]
```

Ví dụ khe `a _ c` khớp với từ `cba` vì từ đảo là `abc`: ô 0 là `a`, ô 1 trống, ô 2 là `c`.

### Các bước giải

1. Tạo danh sách các chuỗi: mỗi hàng là một chuỗi, mỗi cột là một chuỗi.
2. Tách mỗi chuỗi theo `'#'`.
3. Với mỗi mảnh có độ dài bằng `len(word)`, kiểm tra khớp với `word` hoặc với `word` đảo (ô trống khớp mọi chữ).
4. Gặp khe khớp thì trả về `true`; hết mà không có thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(m · n): mỗi ô thuộc một hàng và một cột, mỗi lần được so tối đa hai lần.
- **Bộ nhớ:** O(m · n) cho các chuỗi hàng và cột (có thể giảm về O(max(m, n)) nếu xử lý từng hàng / cột một).

### Sau bài này bạn nên biết

- Khi đề có ràng buộc "phải chạm biên", hãy chuyển nó thành cấu trúc: ở đây là **khe tối đại** giữa các vật cản, giúp bỏ hẳn phần kiểm tra biên dễ sai.
- Mẹo **đảo ngược** để gộp các hướng đối xứng: duyệt một chiều với dữ liệu đảo thay vì viết code cho chiều ngược.
- Coi cột như một "hàng" thứ hai giúp dùng chung một hàm kiểm tra cho cả hai hướng.

### Bài nâng cao gợi ý

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): duyệt kiểm tra theo hàng, cột và khối trên lưới.
- [79. Word Search](09-quay-lui.md#p0079): tìm từ trên lưới khi đường đi được phép rẽ, cần quay lui.
- [212. Word Search II](16-cay-tien-to-trie.md#p0212): tìm nhiều từ cùng lúc, kết hợp quay lui với cây tiền tố (trie).

### Bài liên quan (cùng tag)

- [1958. Check if Move is Legal](#p1958) (Array, Enumeration, Matrix)
- [2397. Maximum Rows Covered by Columns](09-quay-lui.md#p2397) (Array, Enumeration, Matrix)
- [3044. Most Frequent Prime](01-mang-va-bang-bam.md#p3044) (Array, Enumeration, Matrix)
- [3127. Make a Square with the Same Color](01-mang-va-bang-bam.md#p3127) (Array, Enumeration, Matrix)
- [3197. Find the Minimum Area to Cover All Ones II](10-quy-hoach-dong.md#p3197) (Array, Enumeration, Matrix)
- [3256. Maximum Value Sum by Placing Three Rooks I](10-quy-hoach-dong.md#p3256) (Array, Enumeration, Matrix)

---

## <a id="p2022"></a>2022. Convert 1D Array Into 2D Array

**Độ khó:** Dễ · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/convert-1d-array-into-2d-array/) · [Lời giải 4 ngôn ngữ](../../easy/2022-convert-1d-array-into-2d-array/) · **[▶ Xem hoạt hình](../../easy/2022-convert-1d-array-into-2d-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng một chiều và hai số `m`, `n`. Hãy xếp các phần tử thành một ma trận `m` hàng, `n` cột theo đúng thứ tự, lấp từng hàng từ trái sang phải. Nếu mảng không có đúng `m · n` phần tử thì trả về ma trận rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `construct2DArray(original: int[], m: int, n: int) → int[][]`

```text
original = [1, 2, 3, 4], m = 2, n = 2
→ [[1, 2], [3, 4]]

original = [1, 2, 3], m = 1, n = 3
→ [[1, 2, 3]]

original = [1, 2], m = 1, n = 1
→ []
```

### Giải thích ví dụ

Mảng có 4 phần tử, vừa đủ cho `2 * 2` ô. Hai số đầu 1, 2 lấp hàng thứ nhất, hai số sau 3, 4 lấp hàng thứ hai, được `[[1, 2], [3, 4]]`.

### Giới hạn

- `1 ≤ original.length ≤ 5·10⁴`
- `1 ≤ original[i] ≤ 10⁵`
- `1 ≤ m, n ≤ 4·10⁴`

### Cách nghĩ

- Bài không có "mẹo" thuật toán; điều cần thấy là **mảng phẳng và ma trận theo hàng (row-major) là cùng một dữ liệu**: ô `(r, c)` nằm ở chỉ số phẳng `r · n + c`, và ngược lại chỉ số `i` ứng với ô `(i / n, i % n)`.
- Vì vậy việc duy nhất có thể "thất bại" là **kích thước không khớp**. Kiểm tra điều đó trước, sau đó hàng `r` chỉ là đoạn `[r · n, (r + 1) · n)` của mảng.
- Đây cũng là cách bộ nhớ máy tính lưu một mảng hai chiều liền khối, nên công thức `r · n + c` sẽ còn gặp lại rất nhiều (ví dụ khi đánh số các ô lưới cho union-find hay BFS).

### Kiến thức cần có trước

- Mảng hai chiều và chỉ số hàng / cột.
- Phép chia nguyên và phép lấy dư.
- Cắt đoạn mảng (`slice`) trong ngôn ngữ bạn dùng.

### Ý tưởng và sơ đồ

Với `original = [1, 2, 3, 4, 5, 6]`, `m = 3`, `n = 2`:

```mermaid
flowchart LR
    A["original<br/>chỉ số 0..5"] --> R0["hàng 0 = chỉ số 0..1<br/>[1, 2]"]
    A --> R1["hàng 1 = chỉ số 2..3<br/>[3, 4]"]
    A --> R2["hàng 2 = chỉ số 4..5<br/>[5, 6]"]
```

Toàn bộ logic là một phép kiểm tra rồi cắt đoạn:

```mermaid
flowchart TD
    S["Nhận original, m, n"] --> Q{"m · n == độ dài?"}
    Q -- "Không" --> E(["Trả về []"])
    Q -- "Có" --> C["Hàng r = original[r·n .. (r+1)·n - 1]"]
    C --> R(["Trả về m hàng"])
```

### Các bước giải

1. Nếu `m · n` khác độ dài `original`, trả về `[]`.
2. Với `r` từ 0 tới `m - 1`, lấy `n` phần tử bắt đầu từ `r · n` làm hàng `r`.
3. Trả về ma trận.

### Độ phức tạp

- **Thời gian:** O(m · n) để sao chép (O(1) khi kích thước không khớp).
- **Bộ nhớ:** O(m · n) cho kết quả.

### Sau bài này bạn nên biết

- Công thức **row-major** `i = r · n + c` và chiều ngược `r = i / n`, `c = i % n`: dùng để "làm phẳng" lưới thành một dãy và ngược lại.
- Kiểm tra điều kiện không hợp lệ **trước** khi cấp phát bộ nhớ.
- Khi `m · n` có thể lớn, cẩn thận tràn số ở các ngôn ngữ có kiểu số nguyên cố định.

### Bài nâng cao gợi ý

- [566. Reshape the Matrix](#p0566): đổi hình một ma trận sang kích thước khác, cùng công thức chỉ số phẳng.
- [74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074): tìm kiếm nhị phân trên ma trận bằng cách coi nó là một mảng phẳng đã sắp xếp.
- [54. Spiral Matrix](#p0054): duyệt ma trận theo một thứ tự khác (xoắn ốc), luyện điều khiển chỉ số hàng / cột.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p2073"></a>2073. Time Needed to Buy Tickets

**Độ khó:** Dễ · **Tag:** Array, Queue, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/time-needed-to-buy-tickets/) · [Lời giải 4 ngôn ngữ](../../easy/2073-time-needed-to-buy-tickets/) · **[▶ Xem hoạt hình](../../easy/2073-time-needed-to-buy-tickets/animation.html)**

### Bài toán hỏi gì

Một hàng người xếp hàng mua vé, mỗi người cần một số vé. Mỗi giây người đầu hàng mua đúng một vé; nếu còn cần thêm thì quay về cuối hàng, mua đủ rồi thì rời đi. Hỏi sau bao nhiêu giây người ở vị trí `k` mua xong.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `timeRequiredToBuy(tickets: int[], k: int) → int`

```text
tickets = [2, 3, 2], k = 2
→ 6

tickets = [5, 1, 1, 1], k = 0
→ 8

tickets = [1], k = 0
→ 1
```

### Giải thích ví dụ

Vòng đầu cả ba người mỗi người mua một vé, mất 3 giây, còn lại `[1, 2, 1]`. Vòng hai người 0, người 1 rồi người 2 lần lượt mua, tới giây thứ 6 thì người 2 mua xong vé cuối của mình.

### Giới hạn

- `n = tickets.length`
- `1 ≤ n ≤ 100`
- `1 ≤ tickets[i] ≤ 100`
- `0 ≤ k < n`

### Cách nghĩ

- **Ngây thơ:** mô phỏng hàng đợi thật. Đúng, và với ràng buộc nhỏ của bài thì cũng đủ nhanh, nhưng số bước bằng tổng số vé được bán, tỷ lệ với `n · tickets[k]`.
- **Đếm thay vì mô phỏng:** mỗi giây bán đúng một vé, nên thời gian cần tìm chính là **tổng số vé đã bán cho tới lúc người `k` xong**. Ta chỉ cần biết mỗi người mua được bao nhiêu vé trong khoảng thời gian đó.
- Người `k` cần `t = tickets[k]` lượt, tức hàng phải "đi vòng" `t` lần.
  - Người đứng **trước hoặc chính là** `k` được phục vụ trong cả `t` vòng: mua `min(tickets[i], t)` vé.
  - Người đứng **sau** `k` chỉ kịp `t - 1` vòng, vì ở vòng thứ `t` người `k` xong và mọi thứ dừng lại trước khi tới lượt họ: mua `min(tickets[i], t - 1)` vé.
- Người mua xong sớm rời hàng không làm sai lập luận: họ chỉ đơn giản dừng ở số vé của mình, đúng như phép `min`.

### Kiến thức cần có trước

- Hàng đợi FIFO (để hiểu mô phỏng gốc).
- Tư duy "đếm đóng góp của từng phần tử" thay vì mô phỏng từng bước.

### Ý tưởng và sơ đồ

Ví dụ `tickets = [2, 3, 2]`, `k = 2`, nên `t = 2`:

```mermaid
flowchart LR
    P0["Người 0 (trước k)<br/>min(2, 2) = 2"] --> S(["Tổng 2 + 2 + 2 = 6 giây"])
    P1["Người 1 (trước k)<br/>min(3, 2) = 2"] --> S
    P2["Người 2 = k<br/>min(2, 2) = 2"] --> S
```

Ví dụ `tickets = [5, 1, 1, 1]`, `k = 0`, nên `t = 5`: người 0 mua 5 vé, ba người sau mỗi người mua `min(1, 4) = 1` vé, tổng 8 giây.

```mermaid
flowchart TD
    I["Xét người i"] --> Q{"i không vượt k?"}
    Q -- "Có" --> A["Cộng min(tickets[i], t)"]
    Q -- "Không" --> B["Cộng min(tickets[i], t - 1)"]
```

### Các bước giải

1. Gán `t = tickets[k]`, `total = 0`.
2. Với mỗi `i`: nếu `i ≤ k` cộng `min(tickets[i], t)`, ngược lại cộng `min(tickets[i], t - 1)`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi mỗi bước của mô phỏng tiêu đúng một đơn vị tài nguyên, **thời gian = tổng tài nguyên đã tiêu**: đếm thẳng phần của từng người.
- Chú ý ranh giới lệch một: người đứng sau `k` có ít hơn **một** lượt. Đây là chỗ dễ sai nhất.
- Mô phỏng bằng hàng đợi vẫn là cách kiểm tra lại công thức rất tốt trên ví dụ nhỏ.

### Bài nâng cao gợi ý

- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700): bài hàng đợi khác cũng có thể thay mô phỏng bằng đếm.
- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823): mô phỏng vòng tròn có thể rút gọn thành công thức truy hồi.
- [950. Reveal Cards In Increasing Order](#p0950): dùng hàng đợi để dựng ngược một quá trình mô phỏng.

### Bài liên quan (cùng tag)

- [950. Reveal Cards In Increasing Order](#p0950) (Array, Queue, Simulation)
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700) (Array, Queue, Simulation)
- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823) (Array, Queue, Simulation)
- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)

---

## <a id="p2120"></a>2120. Execution of All Suffix Instructions Staying in a Grid

**Độ khó:** Trung bình · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/execution-of-all-suffix-instructions-staying-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../medium/2120-execution-of-all-suffix-instructions-staying-in-a-grid/) · **[▶ Xem hoạt hình](../../medium/2120-execution-of-all-suffix-instructions-staying-in-a-grid/animation.html)**

### Bài toán hỏi gì

Một robot đứng ở một ô của lưới `n x n` và nhận chuỗi lệnh `L`, `R`, `U`, `D`. Với mỗi chỉ số `i`, cho robot xuất phát lại từ ô ban đầu và thực hiện các lệnh từ `i` trở đi; hãy đếm robot làm được bao nhiêu lệnh trước khi bước ra khỏi lưới (hoặc hết lệnh).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `executeInstructions(n: int, startPos: int[], s: string) → int[]`

```text
n = 3, startPos = [0, 1], s = "RRDDLU"
→ [1, 5, 4, 3, 1, 0]

n = 2, startPos = [1, 1], s = "LURD"
→ [4, 1, 0, 0]

n = 1, startPos = [0, 0], s = "LRUD"
→ [0, 0, 0, 0]
```

### Giải thích ví dụ

Bắt đầu từ lệnh 0, robot sang phải tới `(0, 2)` rồi lệnh `R` tiếp theo đưa nó ra ngoài: chỉ được 1 lệnh. Bắt đầu từ lệnh 1, chuỗi `RDDLU` đi qua `(0, 2)`, `(1, 2)`, `(2, 2)`, `(2, 1)`, `(1, 1)`, làm trọn 5 lệnh. Riêng lệnh cuối `U` đi lên từ hàng 0 nên ra ngoài ngay, kết quả 0.

### Giới hạn

- `m = s.length`
- `1 ≤ n, m ≤ 500`
- `startPos.length = 2`
- `0 ≤ start_row, start_col < n`
- `s` chỉ gồm các ký tự `'L'`, `'R'`, `'U'` và `'D'`

### Cách nghĩ

- **Đọc ràng buộc trước:** chuỗi lệnh dài tối đa vài trăm ký tự. Mô phỏng từng hậu tố tốn O(m) cho mỗi `i`, tổng O(m²), cỡ 250 nghìn bước: rất nhỏ.
- Khi kích thước cho phép, **mô phỏng trực tiếp** là lời giải đúng đắn nhất: ít chỗ sai, dễ kiểm chứng.
- Chi tiết cần cẩn thận: mỗi hậu tố bắt đầu lại từ `startPos` (không dùng tiếp vị trí của lượt trước), và ta dừng **ngay** ở lệnh đầu tiên đưa robot ra ngoài, lệnh đó không được tính.
- **Nếu m lớn hơn nhiều** thì sao? Có lời giải O(m) đi ngược từ cuối: vị trí sau khi chạy hậu tố là `startPos + (tiền tố[j] - tiền tố[i])`; robot rời lưới ở bước `j` đầu tiên mà độ lệch hàng hoặc cột vượt biên, và ta tra bằng bảng băm "độ lệch này xuất hiện gần nhất ở đâu". Đó là bài tập nâng cao tốt, nhưng ở đây không cần.

### Kiến thức cần có trước

- Biểu diễn hướng đi bằng cặp `(dr, dc)`.
- Kiểm tra ô nằm trong lưới: `0 ≤ r < n` và `0 ≤ c < n`.
- Mô phỏng robot cơ bản như [657. Robot Return to Origin](04-xu-ly-chuoi.md#p0657).

### Ý tưởng và sơ đồ

Ví dụ `n = 3`, `startPos = (0, 1)`, `s = "RRDDLU"`, xét hậu tố bắt đầu ở `i = 0`:

```mermaid
flowchart LR
    S["(0,1)"] -- "R" --> A["(0,2) ✓ 1"]
    A -- "R" --> B["(0,3) ra ngoài"]
    B --> R(["answer[0] = 1"])
```

Và hậu tố từ `i = 1`:

```mermaid
flowchart LR
    S["(0,1)"] -- "R" --> A["(0,2)"] -- "D" --> B["(1,2)"] -- "D" --> C["(2,2)"] -- "L" --> D["(2,1)"] -- "U" --> E["(1,1)"]
    E --> R(["hết lệnh: answer[1] = 5"])
```

Vòng lặp cho mỗi hậu tố:

```mermaid
flowchart TD
    I["Đặt robot tại startPos, count = 0"] --> J["Đọc lệnh s[j]"]
    J --> M["Di chuyển một ô"]
    M --> Q{"Còn trong lưới?"}
    Q -- "Không" --> OUT(["answer[i] = count"])
    Q -- "Có" --> C["count + 1"]
    C --> H{"Còn lệnh?"}
    H -- "Còn" --> J
    H -- "Hết" --> OUT
```

### Các bước giải

1. Với mỗi `i` từ 0 tới m − 1: đặt `(r, c) = startPos`, `count = 0`.
2. Với `j` từ `i` tới m − 1: dịch `(r, c)` theo `s[j]`; nếu ra ngoài lưới thì dừng, nếu không thì `count++`.
3. Ghi `answer[i] = count`.

### Độ phức tạp

- **Thời gian:** O(m²), với m là độ dài chuỗi lệnh.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- **Đọc ràng buộc để chọn độ phức tạp**: m ≤ 500 cho phép O(m²) thoải mái; đừng tối ưu sớm.
- Dùng bảng hướng `(dr, dc)` để code ngắn và tránh nhầm hàng/cột.
- Biết hướng tối ưu (tổng tiền tố của độ dời + bảng băm) để dùng khi ràng buộc lớn hơn.

### Bài nâng cao gợi ý

- [657. Robot Return to Origin](04-xu-ly-chuoi.md#p0657): mô phỏng robot đơn giản nhất.
- [874. Walking Robot Simulation](#p0874): mô phỏng có chướng ngại vật, cần tập hợp để tra nhanh.
- [1041. Robot Bounded In Circle](#p1041): lập luận về chu kỳ thay vì mô phỏng vô hạn.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Simulation, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Simulation, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Simulation, String)
- [412. Fizz Buzz](#p0412) (Simulation, String)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Simulation, String)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Simulation, String)

---

## <a id="p2132"></a>2132. Stamping the Grid

**Độ khó:** Khó · **Tag:** Array, Greedy, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/stamping-the-grid/) · [Lời giải 4 ngôn ngữ](../../hard/2132-stamping-the-grid/) · **[▶ Xem hoạt hình](../../hard/2132-stamping-the-grid/animation.html)**

### Bài toán hỏi gì

Cho một lưới nhị phân, ô 1 là ô bị chiếm, ô 0 là ô trống. Ta có tem hình chữ nhật kích thước cố định (không được xoay), được đặt nhiều lần, được chồng lên nhau, nhưng phải nằm trọn trong lưới và không được phủ lên ô bị chiếm nào. Hỏi có phủ kín được mọi ô trống hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `possibleToStamp(grid: int[][], stampHeight: int, stampWidth: int) → bool`

```text
grid = [[1, 0, 0, 0],
        [1, 0, 0, 0],
        [1, 0, 0, 0],
        [1, 0, 0, 0],
        [1, 0, 0, 0]]
stampHeight = 4
stampWidth = 3
→ true

grid = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]
stampHeight = 2
stampWidth = 2
→ false

grid = [[1, 1], [1, 1]], stampHeight = 3, stampWidth = 3
→ true
```

### Giải thích ví dụ

Các ô trống chiếm trọn cột 1 đến 3 trên cả 5 hàng. Một tem `4 × 3` đặt ở hàng 0 đến 3 và một tem nữa ở hàng 1 đến 4, chồng nhau ở ba hàng giữa, là phủ kín mọi ô trống mà không đụng cột 0.

### Giới hạn

- `m = grid.length`
- `n = grid[r].length`
- `1 ≤ m, n ≤ 10⁵`
- `1 ≤ m * n ≤ 2·10⁵`
- `grid[r][c]` là `0` hoặc `1`
- `1 ≤ stampHeight, stampWidth ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử chọn tập vị trí đặt tem, hoặc với mỗi ô trống thử mọi vị trí tem có thể chứa nó và kiểm tra từng ô trong tem. Kiểm tra một vị trí tốn O(h·w), tổng cộng O(m·n·h·w), quá chậm khi lưới tới 10^5 ô.
- **Quan sát quan trọng (tham lam):** tem được phép chồng lên nhau, nên đặt thêm một tem hợp lệ **không bao giờ có hại**. Vậy cứ đặt tem ở **mọi** vị trí hợp lệ. Nếu như thế mà vẫn còn ô trống chưa phủ, thì không cách nào phủ được nó. Bài toán quyết định biến thành bài toán tính toán.
- Còn hai câu hỏi cần trả lời nhanh:
  1. *Một hình chữ nhật có chứa ô bị chiếm nào không?* → **tổng tiền tố 2D** trên lưới trả lời trong O(1).
  2. *Sau khi "cộng 1" vào rất nhiều hình chữ nhật, mỗi ô được phủ bao nhiêu lần?* → **mảng hiệu 2D**: mỗi hình chữ nhật chỉ cần 4 cập nhật ở góc, cuối cùng lấy tổng tiền tố 2D một lần.
- Hai công cụ này là hai mặt của cùng một ý: tổng tiền tố để **truy vấn** tổng vùng, mảng hiệu để **cập nhật** cả vùng.

### Kiến thức cần có trước

- Tổng tiền tố 2D, như [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304).
- Mảng hiệu 1D (cộng một đoạn bằng hai cập nhật), như [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094).
- Công thức bao hàm - loại trừ cho hình chữ nhật.

### Ý tưởng và sơ đồ

Toàn bộ thuật toán gồm ba lượt quét lưới:

```mermaid
flowchart TD
    A["Lượt 1: dựng pre<br/>(tổng tiền tố ô bị chiếm)"] --> B["Lượt 2: với mỗi góc trên-trái (i, j)<br/>tem có vừa lưới không?"]
    B --> C{"Số ô bị chiếm trong tem = 0?<br/>(tra pre trong O(1))"}
    C -- "Có" --> D["Đánh dấu 4 góc trong diff:<br/>+1, -1, -1, +1"]
    C -- "Không" --> B
    D --> B
    B --> E["Lượt 3: tổng tiền tố của diff → cover"]
    E --> F{"Có ô trống mà cover = 0?"}
    F -- "Có" --> NO(["false"])
    F -- "Không" --> YES(["true"])
```

Mảng hiệu 2D cho một tem phủ các hàng `i..i+h-1`, cột `j..j+w-1` (chỉ số dịch 1 cho tiện):

```mermaid
flowchart LR
    TL["diff[i][j] += 1<br/>(bắt đầu vùng)"] --> TR["diff[i][j+w] -= 1<br/>(hết cột)"]
    TL --> BL["diff[i+h][j] -= 1<br/>(hết hàng)"]
    TR --> BR["diff[i+h][j+w] += 1<br/>(bù phần trừ hai lần)"]
    BL --> BR
```

Ví dụ lưới chéo 4×4 có các ô 1 trên đường chéo chính, tem 2×2: mọi tem 2×2 đều chạm đường chéo, nên không có vị trí hợp lệ nào, các ô trống không được phủ, kết quả `false`.

### Các bước giải

1. Dựng `pre` kích thước `(m+1) × (n+1)` với `pre[i+1][j+1]` là số ô bị chiếm trong hình chữ nhật từ `(0,0)` tới `(i,j)`.
2. Với mỗi `(i, j)` sao cho `i + h ≤ m` và `j + w ≤ n`: tính số ô bị chiếm trong tem bằng bao hàm - loại trừ. Nếu bằng 0, cập nhật 4 góc của `diff`.
3. Tính tổng tiền tố 2D của `diff` thành `cover`. Gặp ô trống có `cover = 0` thì trả về `false`.
4. Không gặp thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(m·n), ba lượt quét, mỗi ô O(1).
- **Bộ nhớ:** O(m·n) cho `pre`, `diff`, `cover`.

### Sau bài này bạn nên biết

- Khi các thao tác được phép chồng lên nhau và không có chi phí, hãy hỏi: *"làm hết mọi thao tác hợp lệ có hại gì không?"*. Nếu không, bài toán tồn tại trở thành bài toán kiểm tra.
- **Tổng tiền tố** (truy vấn vùng) và **mảng hiệu** (cập nhật vùng) là cặp đôi; trong 2D đều dùng bao hàm - loại trừ với 4 góc.
- Cấp phát thêm một hàng và một cột (thậm chí hai) giúp tránh kiểm tra biên khi cập nhật `diff`.
- Đừng quên trường hợp tem lớn hơn lưới: khi đó không đặt được tem nào, đáp án là `true` chỉ khi lưới không có ô trống.

### Bài nâng cao gợi ý

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): nền tảng của tổng tiền tố 2D.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): mảng hiệu phiên bản 1D.
- [221. Maximal Square](10-quy-hoach-dong.md#p0221): một bài trên lưới nhị phân khác, có thể kiểm tra hình vuông toàn 1 bằng tổng tiền tố trước khi học lời giải quy hoạch động.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Matrix, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Greedy, Prefix Sum)
- [807. Max Increase to Keep City Skyline](#p0807) (Array, Greedy, Matrix)
- [861. Score After Flipping Matrix](11-tham-lam.md#p0861) (Array, Greedy, Matrix)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Matrix, Prefix Sum)

---

## <a id="p2161"></a>2161. Partition Array According to Given Pivot

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-array-according-to-given-pivot/) · [Lời giải 4 ngôn ngữ](../../medium/2161-partition-array-according-to-given-pivot/) · **[▶ Xem hoạt hình](../../medium/2161-partition-array-according-to-given-pivot/animation.html)**

### Bài toán hỏi gì

Cho mảng `nums` và một giá trị `pivot` có trong mảng. Sắp lại mảng thành ba khối: các giá trị nhỏ hơn `pivot`, rồi mọi giá trị bằng `pivot`, rồi các giá trị lớn hơn. Trong khối "nhỏ hơn" và khối "lớn hơn", thứ tự tương đối ban đầu phải được giữ nguyên.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pivotArray(nums: int[], pivot: int) → int[]`

```text
nums = [9, 12, 5, 10, 14, 3, 10], pivot = 10
→ [9, 5, 3, 10, 10, 12, 14]

nums = [-3, 4, 3, 2], pivot = 2
→ [-3, 2, 4, 3]

nums = [7], pivot = 7
→ [7]
```

### Giải thích ví dụ

Các số nhỏ hơn 10 theo thứ tự gốc là `9, 5, 3`; có hai số bằng 10; các số lớn hơn 10 là `12, 14`. Nối ba khối lại được `[9, 5, 3, 10, 10, 12, 14]`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁶ ≤ nums[i] ≤ 10⁶`
- `pivot` bằng một phần tử của `nums`

### Cách nghĩ

- **Phản xạ đầu tiên:** đây là phân hoạch ba phần kiểu cờ Hà Lan ([75. Sort Colors](02-hai-con-tro.md#p0075)). Nhưng phân hoạch bằng hoán đổi tại chỗ **không ổn định**: nó làm xáo trộn thứ tự các phần tử cùng khối. Đề lại yêu cầu ổn định.
- **Cách thẳng thắn:** tạo ba danh sách `less`, `equal`, `greater`, duyệt một lượt rồi nối lại. Đúng, O(n), nhưng tốn ba mảng phụ.
- **Gọn hơn: hai con trỏ ghi trên một mảng kết quả.**
  - Các phần tử nhỏ hơn, đọc từ trái sang phải, ghi dần từ **đầu** mảng kết quả: giữ đúng thứ tự.
  - Các phần tử lớn hơn, đọc từ **phải sang trái**, ghi dần từ **cuối** mảng kết quả: vì đọc ngược và ghi ngược nên thứ tự cũng được giữ.
  - Phần còn lại ở giữa chắc chắn là khối bằng `pivot`. Chỉ cần khởi tạo cả mảng bằng `pivot` là xong.
- Hai việc đọc này chạy trong **cùng một vòng lặp** (chỉ số `i` và `n - 1 - i`), nên chỉ một lượt duyệt.

### Kiến thức cần có trước

- Khái niệm **ổn định** (stable) trong sắp xếp và phân hoạch.
- Kỹ thuật hai con trỏ ghi, như ở [26. Remove Duplicates from Sorted Array](02-hai-con-tro.md#p0026) hay [88. Merge Sorted Array](02-hai-con-tro.md#p0088) (ghi từ cuối mảng).
- Phân hoạch Lomuto/Hoare trong quicksort, để thấy vì sao chúng không ổn định.

### Ý tưởng và sơ đồ

Với `nums = [9, 12, 5, 10, 14, 3, 10]`, `pivot = 10`:

```mermaid
flowchart LR
    I["nums: 9 12 5 10 14 3 10"] --> L["đọc trái sang phải<br/>các số nhỏ hơn: 9, 5, 3<br/>ghi từ đầu"]
    I --> G["đọc phải sang trái<br/>các số lớn hơn: 14, 12<br/>ghi từ cuối"]
    L --> R(["kết quả: 9 5 3 10 10 12 14"])
    G --> R
    F["khởi tạo toàn pivot = 10"] --> R
```

Mỗi bước của vòng lặp làm hai việc độc lập:

```mermaid
flowchart TD
    S["bước i, j = n - 1 - i"] --> Q1{"nums[i] < pivot?"}
    Q1 -- "Có" --> W1["result[lo] = nums[i]; lo++"]
    S --> Q2{"nums[j] > pivot?"}
    Q2 -- "Có" --> W2["result[hi] = nums[j]; hi--"]
```

### Các bước giải

1. Tạo `result` dài `n`, gán toàn bộ bằng `pivot`; `lo = 0`, `hi = n - 1`.
2. Với `i` từ 0 đến `n - 1`:
   - nếu `nums[i] < pivot` thì `result[lo++] = nums[i]`;
   - với `j = n - 1 - i`, nếu `nums[j] > pivot` thì `result[hi--] = nums[j]`.
3. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n): một vòng lặp duy nhất.
- **Bộ nhớ:** O(n) cho mảng kết quả (không cần mảng phụ khác).

### Sau bài này bạn nên biết

- Phân hoạch tại chỗ bằng hoán đổi **không ổn định**; khi đề đòi giữ thứ tự, hãy ghi sang mảng mới.
- Ghi ngược từ cuối khi đọc ngược từ cuối vẫn giữ thứ tự tương đối: mẹo hữu ích khi hai khối cùng ghi vào một mảng.
- Khối "bằng" thường không cần lưu riêng: đếm số lượng hoặc khởi tạo sẵn là đủ.

### Bài nâng cao gợi ý

- [75. Sort Colors](02-hai-con-tro.md#p0075): phân hoạch ba màu tại chỗ, O(1) bộ nhớ nhưng không ổn định.
- [86. Partition List](06-danh-sach-lien-ket.md#p0086): phân hoạch ổn định trên danh sách liên kết, ở đó nối lại hai danh sách là O(1) bộ nhớ.
- [2149. Rearrange Array Elements by Sign](02-hai-con-tro.md#p2149): giữ thứ tự hai nhóm và ghi xen kẽ bằng hai con trỏ ghi.

### Bài liên quan (cùng tag)

- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Simulation, Two Pointers)
- [2105. Watering Plants II](02-hai-con-tro.md#p2105) (Array, Simulation, Two Pointers)
- [2109. Adding Spaces to a String](04-xu-ly-chuoi.md#p2109) (Array, Simulation, Two Pointers)
- [2149. Rearrange Array Elements by Sign](02-hai-con-tro.md#p2149) (Array, Simulation, Two Pointers)
- [2460. Apply Operations to an Array](#p2460) (Array, Simulation, Two Pointers)
- [2462. Total Cost to Hire K Workers](17-sap-xep-heap-chia-de-tri.md#p2462) (Array, Simulation, Two Pointers)

---

## <a id="p2164"></a>2164. Sort Even and Odd Indices Independently

**Độ khó:** Dễ · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-even-and-odd-indices-independently/) · [Lời giải 4 ngôn ngữ](../../easy/2164-sort-even-and-odd-indices-independently/) · **[▶ Xem hoạt hình](../../easy/2164-sort-even-and-odd-indices-independently/animation.html)**

### Bài toán hỏi gì

Sắp xếp lại một mảng sao cho các giá trị ở **vị trí chẵn** tăng dần (không giảm) khi xét riêng với nhau, còn các giá trị ở **vị trí lẻ** giảm dần (không tăng) khi xét riêng với nhau. Giá trị không được chuyển giữa vị trí chẵn và vị trí lẻ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortEvenOdd(nums: int[]) → int[]`

```text
nums = [4, 1, 2, 3]
→ [2, 3, 4, 1]

nums = [2, 1]
→ [2, 1]

nums = [5]
→ [5]
```

### Giải thích ví dụ

Vị trí chẵn chứa `4, 2`, xếp tăng thành `2, 4`. Vị trí lẻ chứa `1, 3`, xếp giảm thành `3, 1`. Đặt lại đúng các vị trí chẵn, lẻ được `[2, 3, 4, 1]`.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 100`

### Cách nghĩ

- **Quan sát chính:** hai nhóm vị trí chẵn và lẻ **không bao giờ tương tác**. Một giá trị ở vị trí chẵn chỉ đổi chỗ với giá trị ở vị trí chẵn khác. Vậy đây thực chất là **hai bài sắp xếp độc lập** đặt xen kẽ trên cùng một mảng.
- **Cách làm tự nhiên:** tách thành hai danh sách, sắp xếp mỗi danh sách theo chiều riêng, rồi ghi trả lại: phần tử thứ `j` của nhóm chẵn về chỉ số `2j`, của nhóm lẻ về chỉ số `2j + 1`.
- Có thể sắp xếp tại chỗ (ví dụ sắp xếp chèn chỉ trên các chỉ số cùng tính chẵn lẻ), nhưng không đáng: tách ra rồi dùng hàm sắp xếp có sẵn vừa gọn vừa nhanh.
- Nếu giá trị nằm trong miền nhỏ, có thể dùng **sắp xếp đếm** để đạt O(n + miền giá trị).

### Kiến thức cần có trước

- Sắp xếp tăng / giảm dần với hàm so sánh (`sort((a, b) => a - b)` trong JS, `reverse=True` trong Python).
- Cắt mảng theo bước (`nums[0::2]`, `nums[1::2]` trong Python) hoặc duyệt theo chỉ số chẵn lẻ.

### Ý tưởng và sơ đồ

Với `nums = [4, 1, 2, 3]`:

```mermaid
flowchart LR
    N["nums: 4 1 2 3"] --> E["vị trí chẵn: 4, 2"]
    N --> O["vị trí lẻ: 1, 3"]
    E --> ES["tăng dần: 2, 4"]
    O --> OS["giảm dần: 3, 1"]
    ES --> R(["ghép xen kẽ: 2 3 4 1"])
    OS --> R
```

Ghi trả lại theo chỉ số:

```mermaid
flowchart TD
    I["chỉ số i của kết quả"] --> Q{"i chẵn?"}
    Q -- "Có" --> A["lấy even[i / 2]"]
    Q -- "Không" --> B["lấy odd[i / 2]"]
```

### Các bước giải

1. Tách `even` = các phần tử ở chỉ số chẵn, `odd` = các phần tử ở chỉ số lẻ.
2. Sắp `even` tăng dần, `odd` giảm dần.
3. Với mỗi chỉ số `i`: nếu chẵn lấy `even[i / 2]`, nếu lẻ lấy `odd[i / 2]` (chia nguyên).

### Độ phức tạp

- **Thời gian:** O(n log n) cho hai lần sắp xếp.
- **Bộ nhớ:** O(n) cho hai danh sách và mảng kết quả.

### Sau bài này bạn nên biết

- Khi các phần tử chia thành những nhóm **không tương tác**, hãy giải từng nhóm riêng rồi ghép lại.
- Ánh xạ chỉ số giữa nhóm và mảng gốc: phần tử `j` của nhóm chẵn là `2j`, của nhóm lẻ là `2j + 1`; đừng nhầm khi mảng có độ dài lẻ (nhóm chẵn nhiều hơn một phần tử).
- Sắp xếp đếm là lựa chọn tốt khi miền giá trị nhỏ.

### Bài nâng cao gợi ý

- [922. Sort Array By Parity II](02-hai-con-tro.md#p0922): đưa giá trị chẵn về chỉ số chẵn, lẻ về chỉ số lẻ bằng hai con trỏ.
- [1329. Sort the Matrix Diagonally](#p1329): cũng là nhiều nhóm độc lập (các đường chéo), tách ra sắp xếp rồi ghi trả.
- [2149. Rearrange Array Elements by Sign](02-hai-con-tro.md#p2149): ghép xen kẽ hai nhóm vào các chỉ số chẵn và lẻ.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](#p0056) (Array, Sorting)

---

## <a id="p2210"></a>2210. Count Hills and Valleys in an Array

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/count-hills-and-valleys-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/2210-count-hills-and-valleys-in-an-array/) · **[▶ Xem hoạt hình](../../easy/2210-count-hills-and-valleys-in-an-array/animation.html)**

### Bài toán hỏi gì

Một "đồi" là một đoạn liên tiếp các giá trị bằng nhau mà hai hàng xóm khác giá trị gần nhất ở hai bên đều nhỏ hơn nó; "thung lũng" là đoạn mà hai hàng xóm đó đều lớn hơn. Đoạn nào thiếu hàng xóm khác giá trị ở một bên thì không tính. Đếm tổng số đồi và thung lũng, mỗi đoạn bằng nhau chỉ tính một lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countHillValley(nums: int[]) → int`

```text
nums = [2, 4, 1, 1, 6, 5]
→ 3

nums = [6, 6, 5, 5, 4, 1]
→ 0

nums = [1, 2, 3]
→ 0
```

### Giải thích ví dụ

Số `4` nằm giữa `2` và `1`, là một đồi. Đoạn `1, 1` nằm giữa `4` và `6`, là một thung lũng (chỉ tính một lần). Số `6` nằm giữa `1` và `5`, là một đồi. Hai đầu mảng không tính, nên tổng là 3.

### Giới hạn

- `3 ≤ nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 100`

### Cách nghĩ

- **Chỗ khó là các giá trị bằng nhau.** Nếu chỉ so `nums[i]` với `nums[i - 1]` và `nums[i + 1]`, đoạn `[1, 3, 3, 3, 1]` sẽ không được đếm (vì `3` cạnh `3`), hoặc bị đếm nhiều lần nếu so sai cách.
- **Câu hỏi mấu chốt:** các phần tử bằng nhau liền kề thật ra là **một điểm**. Nếu nén mỗi đoạn bằng nhau thành một phần tử, bài toán trở thành: đếm các điểm bên trong lớn hơn cả hai hàng xóm hoặc nhỏ hơn cả hai hàng xóm, tức các **cực trị địa phương**.
- **Không cần tạo mảng nén:** đi một lượt, bỏ qua chỉ số `i` nếu `nums[i] == nums[i + 1]` (đoạn sẽ được xét ở phần tử cuối của nó). Giữ biến `left` là giá trị của đoạn trước đó. Tại phần tử cuối của một đoạn, hàng xóm phải `nums[i + 1]` chắc chắn khác giá trị, còn `left` là hàng xóm trái đã nén.
- Đoạn đầu tiên có `left` bằng chính nó, nên không bao giờ bị đếm, đúng như yêu cầu "thiếu hàng xóm thì không tính".

### Kiến thức cần có trước

- Duyệt mảng với biến nhớ trạng thái trước đó.
- Khái niệm cực trị địa phương (đỉnh, đáy).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 4, 1, 1, 6, 5]`, sau khi nén thành `[2, 4, 1, 6, 5]`:

```mermaid
flowchart LR
    A["2<br/>biên trái"] --> B["4<br/>đồi (2 < 4 > 1)"]
    B --> C["1, 1<br/>thung lũng (4 > 1 < 6)"]
    C --> D["6<br/>đồi (1 < 6 > 5)"]
    D --> E["5<br/>biên phải"]
    E --> R(["Đáp án 3"])
```

Quy trình xử lý từng chỉ số:

```mermaid
flowchart TD
    X["i từ 1 tới n - 2"] --> Q{"nums[i] == nums[i + 1]?"}
    Q -- "Có" --> X
    Q -- "Không" --> H{"nums[i] lớn hơn cả left và nums[i + 1]<br/>hoặc nhỏ hơn cả hai?"}
    H -- "Có" --> C["count++"] --> U["left = nums[i]"]
    H -- "Không" --> U
    U --> X
```

### Các bước giải

1. `left = nums[0]`, `count = 0`.
2. Với `i` từ 1 tới `n - 2`: nếu `nums[i] == nums[i + 1]` thì bỏ qua.
3. Nếu `nums[i]` lớn hơn cả `left` và `nums[i + 1]`, hoặc nhỏ hơn cả hai, tăng `count`.
4. Gán `left = nums[i]`.
5. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi các phần tử bằng nhau liền kề gây rối, hãy **nén đoạn bằng nhau** (về mặt ý tưởng hoặc thực sự).
- Xét một đoạn tại phần tử cuối của nó là cách tự nhiên để mỗi đoạn được xử lý đúng một lần.
- Đây là bản dễ của nhiều bài về "dãy lên xuống": đếm đỉnh, tìm đỉnh, dãy con zig-zag dài nhất.

### Bài nâng cao gợi ý

- [162. Find Peak Element](08-tim-kiem-nhi-phan.md#p0162): tìm một đỉnh bất kỳ trong O(log n) bằng tìm kiếm nhị phân.
- [941. Valid Mountain Array](02-hai-con-tro.md#p0941): kiểm tra mảng chỉ có đúng một đỉnh, đi lên rồi đi xuống.
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845): tìm đoạn núi dài nhất, cũng phải xử lý giá trị bằng nhau.
- [376. Wiggle Subsequence](11-tham-lam.md#p0376): dãy con lên xuống dài nhất, chính là đếm cực trị sau khi nén.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p2245"></a>2245. Maximum Trailing Zeros in a Cornered Path

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-trailing-zeros-in-a-cornered-path/) · [Lời giải 4 ngôn ngữ](../../medium/2245-maximum-trailing-zeros-in-a-cornered-path/) · **[▶ Xem hoạt hình](../../medium/2245-maximum-trailing-zeros-in-a-cornered-path/animation.html)**

### Bài toán hỏi gì

Trên một lưới số nguyên dương, một "đường có góc" đi thẳng theo hàng hoặc cột và được rẽ 90 độ nhiều nhất một lần, không đi lại ô cũ. Tìm số chữ số 0 ở cuối lớn nhất của tích các ô trên một đường như vậy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxTrailingZeros(grid: int[][]) → int`

```text
grid = [[23, 17, 15, 3, 20],
        [8, 1, 20, 27, 11],
        [9, 4, 6, 2, 21],
        [40, 9, 1, 10, 6],
        [22, 7, 4, 5, 3]]
→ 3

grid = [[4, 3, 2], [7, 6, 1], [8, 8, 8]]
→ 0

grid = [[7]]
→ 0
```

### Giải thích ví dụ

Đi xuống theo cột 2 qua `15, 20, 6, 1`, rồi rẽ phải sang `10`. Tích là `15 × 20 × 6 × 1 × 10 = 18000`, có 3 chữ số 0 ở cuối, và không đường nào cho nhiều hơn.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 10⁵`
- `1 ≤ m * n ≤ 10⁵`
- `1 ≤ grid[i][j] ≤ 1000`

### Cách nghĩ

- **Số 0 ở cuối đến từ đâu?** Mỗi số 0 ở cuối là một thừa số 10 = 2 × 5. Vậy số 0 cuối của tích = `min(tổng số mũ của 2, tổng số mũ của 5)`. Tích khổng lồ trở thành **hai phép cộng** trên các số đếm nhỏ. Đây là nhận xét quan trọng nhất, giống [172. Factorial Trailing Zeroes](05-toan-va-bit.md#p0172).
- **Đường nào đáng xét?** Mọi số đều dương nên kéo dài đường không bao giờ làm giảm số thừa số 2 hay 5. Do đó đường tốt nhất luôn có hai nhánh **chạm biên lưới**. Một đường chỉ được xác định bởi ô góc `(i, j)`, một nhánh ngang (trái hoặc phải) và một nhánh dọc (lên hoặc xuống): 4 hình chữ L cho mỗi ô. Đường thẳng cũng được bao, vì thêm nhánh kia không làm hại.
- **Ngây thơ:** với mỗi ô góc, cộng dọc các nhánh mất O(m + n), tổng O(m·n·(m + n)), quá chậm khi lưới 10^5 ô.
- **Tăng tốc:** tổng trên một đoạn của hàng hay cột là bài toán **tổng tiền tố**. Dựng tiền tố theo hàng và theo cột cho cả số mũ 2 và số mũ 5, mỗi nhánh tính bằng một phép trừ O(1).
- **Bẫy đếm hai lần:** ô góc thuộc cả hai nhánh. Quy ước: nhánh ngang **gồm** ô góc, nhánh dọc **không gồm**.

### Kiến thức cần có trước

- Phân tích thừa số: đếm số lần chia hết cho 2 và cho 5; ý tưởng số 0 cuối như [172. Factorial Trailing Zeroes](05-toan-va-bit.md#p0172).
- Mảng tổng tiền tố một chiều, áp dụng cho từng hàng và từng cột, như [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304).
- Lập luận "đơn điệu": thêm phần tử không làm giảm giá trị nên lấy tối đa.

### Ý tưởng và sơ đồ

Với ô góc `(i, j)`, bốn hình chữ L:

```mermaid
flowchart TD
    G["ô góc (i, j)"] --> H1["ngang trái: cột 0..j (gồm góc)"]
    G --> H2["ngang phải: cột j..n-1 (gồm góc)"]
    G --> V1["dọc lên: hàng 0..i-1"]
    G --> V2["dọc xuống: hàng i+1..m-1"]
    H1 --> P["ghép 1 nhánh ngang + 1 nhánh dọc<br/>= 4 hình chữ L"]
    H2 --> P
    V1 --> P
    V2 --> P
    P --> M["điểm = min(tổng số 2, tổng số 5)"]
```

Ví dụ nhỏ `[[2, 5], [25, 4]]`: số mũ (2, 5) của các ô là `2 → (1,0)`, `5 → (0,1)`, `25 → (0,2)`, `4 → (2,0)`. Hình chữ L góc tại ô `5`, ngang trái (ô `2`, `5`) cộng dọc xuống (ô `4`) cho tổng (3, 1), tức 1 số 0. Góc tại ô `25`, ngang phải (`25`, `4`) cộng dọc lên (`2`) cho (3, 2), tức 2 số 0: `25 × 4 × 2 = 200`.

```mermaid
flowchart LR
    A["thừa số 2 và 5<br/>của mỗi ô"] --> B["tiền tố theo hàng<br/>row2, row5"]
    A --> C["tiền tố theo cột<br/>col2, col5"]
    B --> D["mỗi nhánh = 1 phép trừ"]
    C --> D
    D --> E["4 hình chữ L / ô<br/>O(1) mỗi hình"]
    E --> F(["lấy max"])
```

### Các bước giải

1. Với mỗi ô, đếm số lần chia hết cho 2 và cho 5.
2. Dựng `row2[i][j+1]`, `row5[i][j+1]` (tổng cột 0..j của hàng i) và `col2[i+1][j]`, `col5[i+1][j]` (tổng hàng 0..i của cột j).
3. Với mỗi ô `(i, j)` tính nhánh trái, phải (gồm góc), nhánh lên, xuống (không gồm góc) bằng phép trừ tiền tố.
4. Với 4 cặp (ngang, dọc), cập nhật đáp án bằng `min(tổng 2, tổng 5)`.

### Độ phức tạp

- **Thời gian:** O(m·n·log V) để phân tích thừa số (V ≤ 1000), O(m·n) cho phần còn lại.
- **Bộ nhớ:** O(m·n) cho các mảng đếm và tiền tố.

### Sau bài này bạn nên biết

- Bài về **tích** thường chuyển được thành bài về **tổng** của số mũ thừa số nguyên tố; số 0 cuối = `min(mũ 2, mũ 5)`.
- Khi mọi phần tử không âm, đoạn tối ưu thường **kéo dài tới biên**, giúp thu hẹp không gian tìm kiếm.
- Tổng tiền tố theo hàng và theo cột cho phép tính tổng mọi đoạn thẳng trong O(1).
- Chú ý không đếm ô giao hai lần khi ghép hai đoạn.

### Bài nâng cao gợi ý

- [172. Factorial Trailing Zeroes](05-toan-va-bit.md#p0172): đếm số 0 cuối của n!, cùng nhận xét về thừa số 2 và 5.
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tổng tiền tố hai chiều cho hình chữ nhật con.
- [2017. Grid Game](11-tham-lam.md#p2017): tiền tố trên hàng để chọn điểm rẽ tối ưu.
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314): luyện thêm tổng tiền tố trên ma trận.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314) (Array, Matrix, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Matrix, Prefix Sum)

---

## <a id="p2257"></a>2257. Count Unguarded Cells in the Grid

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/count-unguarded-cells-in-the-grid/) · [Lời giải 4 ngôn ngữ](../../medium/2257-count-unguarded-cells-in-the-grid/) · **[▶ Xem hoạt hình](../../medium/2257-count-unguarded-cells-in-the-grid/animation.html)**

### Bài toán hỏi gì

Trên lưới `m x n` có một số lính gác và một số bức tường. Mỗi lính gác nhìn thẳng theo bốn hướng cho tới khi bị tường hoặc lính gác khác chắn. Đếm số ô trống không bị ai nhìn thấy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countUnguarded(m: int, n: int, guards: int[][], walls: int[][]) → int`

```text
m = 4
n = 6
guards = [[0, 0], [1, 1], [2, 3]]
walls = [[0, 1], [2, 2], [1, 4]]
→ 7

m = 3
n = 3
guards = [[1, 1]]
walls = [[0, 1], [1, 0], [2, 1], [1, 2]]
→ 4

m = 1, n = 2, guards = [[0, 0]], walls = [[0, 1]]
→ 0
```

### Giải thích ví dụ

Các ô trống không bị ai nhìn thấy là `(0, 2)`, `(0, 4)`, `(0, 5)`, `(1, 5)`, `(3, 2)`, `(3, 4)`, `(3, 5)`, tổng cộng 7. Chẳng hạn `(1, 5)` nằm cùng hàng với lính gác `(1, 1)` nhưng bị tường `(1, 4)` che, còn hàng 0 bị tường `(0, 1)` chắn ngay cạnh lính gác `(0, 0)`.

### Giới hạn

- `1 ≤ m, n ≤ 10⁵`
- `2 ≤ m * n ≤ 10⁵`
- `1 ≤ guards.length, walls.length ≤ 5·10⁴`
- `2 ≤ guards.length + walls.length ≤ m * n`
- `guards[i].length = walls[j].length = 2`
- `0 ≤ row_i, row_j < m`
- `0 ≤ col_i, col_j < n`
- Các vị trí trong `guards` và `walls` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** từ mỗi lính gác bắn bốn "tia" cho tới khi bị chặn. Nghe ổn, nhưng nếu có nhiều lính gác cùng nhìn dọc một hành lang dài, các tia đi lại trên cùng những ô đó nhiều lần; trường hợp xấu gần O(m·n·(m + n)).
- **Đổi góc nhìn:** thay vì hỏi "lính gác này nhìn thấy gì", hãy đứng ở từng ô và hỏi "**phía sau lưng tôi (theo một hướng) có lính gác nào nhìn thẳng tới không?**". Câu trả lời chỉ phụ thuộc vào vật cản gần nhất phía sau: là lính gác thì có, là tường thì không.
- Thông tin đó truyền được bằng **một cờ boolean** khi quét một hàng từ trái sang phải: gặp lính gác thì bật, gặp tường thì tắt, gặp ô trống thì đánh dấu nếu cờ đang bật.
- Làm lần lượt bốn hướng quét (trái sang phải, phải sang trái, trên xuống, dưới lên) là phủ đủ bốn tia của mọi lính gác, và mỗi ô chỉ bị chạm bốn lần.
- Lính gác khác chắn tầm nhìn: không cần xử lý riêng, vì gặp lính gác thì cờ vẫn bật (ô phía sau đằng nào cũng bị lính gác mới này nhìn thấy).

### Kiến thức cần có trước

- Duyệt ma trận theo hàng, theo cột, theo cả hai chiều.
- Mã hoá trạng thái ô bằng số nhỏ (trống, lính gác, tường, đã bị nhìn).
- Có thể làm phẳng lưới thành mảng một chiều với chỉ số `r * n + c` để quét theo bước nhảy.

### Ý tưởng và sơ đồ

Máy trạng thái của một lượt quét:

```mermaid
stateDiagram-v2
    [*] --> KhongNhin
    KhongNhin --> DangNhin: gặp lính gác
    DangNhin --> KhongNhin: gặp tường
    DangNhin --> DangNhin: ô trống, đánh dấu đã bị nhìn
    KhongNhin --> KhongNhin: ô trống, bỏ qua
```

Ví dụ một hàng `G . . W . G .` (G lính gác, W tường) khi quét trái sang phải:

```mermaid
flowchart LR
    A["G: bật cờ"] --> B[". : đánh dấu"] --> C[". : đánh dấu"] --> D["W: tắt cờ"] --> E[". : giữ nguyên"] --> F["G: bật cờ"] --> H[". : đánh dấu"]
```

Ô thứ năm chưa được đánh dấu ở lượt này, nhưng lượt quét phải sang trái sẽ đánh dấu nó nhờ lính gác thứ hai.

### Các bước giải

1. Tạo lưới, ghi 1 cho lính gác, 2 cho tường, 0 cho ô trống.
2. Với mỗi hàng: quét trái sang phải rồi phải sang trái với cờ `seeing`, đổi ô 0 thành 3 khi cờ bật.
3. Với mỗi cột: quét trên xuống rồi dưới lên theo cùng cách.
4. Đếm số ô vẫn còn 0.

### Độ phức tạp

- **Thời gian:** O(m·n + g + w): bốn lượt qua lưới cộng việc đặt lính gác và tường.
- **Bộ nhớ:** O(m·n) cho lưới.

### Sau bài này bạn nên biết

- Khi nhiều "nguồn" phát tia thẳng, **quét theo hướng với một biến trạng thái** thường tốt hơn mô phỏng từng nguồn.
- Đánh dấu ô bằng giá trị mới (3) thay vì giá trị của lính gác hay tường để không làm hỏng logic bật tắt cờ.
- Mẫu "quét hai chiều" là họ hàng của mảng tiền tố và hậu tố: mỗi ô nhận thông tin từ một phía.

### Bài nâng cao gợi ý

- [1222. Queens That Can Attack the King](#p1222): tia theo tám hướng, dừng ở quân đầu tiên gặp được.
- [1001. Grid Illumination](01-mang-va-bang-bam.md#p1001): đèn chiếu sáng hàng, cột, đường chéo; đếm bằng bảng băm thay vì quét.
- [289. Game of Life](#p0289): cập nhật lưới tại chỗ bằng cách mã hoá thêm trạng thái.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p2276"></a>2276. Count Integers in Intervals

**Độ khó:** Khó · **Tag:** Design, Segment Tree, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/count-integers-in-intervals/) · [Lời giải 4 ngôn ngữ](../../hard/2276-count-integers-in-intervals/) · **[▶ Xem hoạt hình](../../hard/2276-count-integers-in-intervals/animation.html)**

### Bài toán hỏi gì

Thiết kế một cấu trúc nhận lần lượt các đoạn số nguyên đóng `[left, right]`, và bất cứ lúc nào cũng trả lời được: hợp của tất cả các đoạn đã thêm phủ bao nhiêu số nguyên khác nhau.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
CountIntervals()
add(left: int, right: int)
count() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
CountIntervals()
add(2, 3)
add(7, 10)
count() → 6
add(5, 8)
count() → 8
```

### Giải thích ví dụ

Hai đoạn `[2, 3]` và `[7, 10]` phủ `2 + 4 = 6` số. Đoạn `[5, 8]` thêm vào chỉ mang tới hai số mới là 5 và 6, vì 7 và 8 đã được phủ, nên `count()` tăng lên 8.

### Giới hạn

- `1 ≤ left ≤ right ≤ 10⁹`
- Có tối đa `10⁵` lệnh gọi tính chung cho `add` và `count`
- Có ít nhất một lệnh gọi `count`

### Cách nghĩ

- **Ngây thơ 1:** lưu một tập chứa từng số nguyên đã phủ. Toạ độ lên tới 10^9, một đoạn có thể chứa cả tỉ số: không khả thi.
- **Ngây thơ 2:** lưu nguyên danh sách các đoạn đã thêm, và mỗi lần `count` thì sắp xếp rồi gộp. Mỗi lần đếm tốn O(n log n), với 10^5 lần gọi là quá chậm.
- **Câu hỏi đúng:** thay vì lưu "lịch sử", hãy lưu **chính cái hợp**: một danh sách các đoạn rời nhau, sắp theo đầu mút trái, kèm một biến `total` là tổng độ dài. Khi đó `count` chỉ là đọc `total`, O(1).
- Việc khó dồn vào `add`: đoạn mới có thể chồng lên vài đoạn đã có. Nhưng vì các đoạn rời nhau và đã sắp theo đầu trái, **đầu phải của chúng cũng tăng dần**. Hai lần tìm kiếm nhị phân xác định đúng dải đoạn bị chồng:
  - `i` = đoạn đầu tiên có đầu phải `>= left` (các đoạn trước đó nằm hẳn bên trái);
  - `j` = đoạn đầu tiên có đầu trái `> right` (từ đó trở đi nằm hẳn bên phải).
  - Các đoạn `i..j-1` chồng lên `[left, right]`: gỡ chúng ra (trừ độ dài khỏi `total`), thay bằng một đoạn gộp duy nhất (cộng độ dài mới vào).
- **Phân tích khấu hao:** mỗi đoạn được thêm vào một lần và bị gỡ nhiều nhất một lần, nên tổng số lần gộp trên mọi lệnh `add` không vượt quá số lệnh. Đây là lý do cách làm "gộp ngay khi thêm" nhanh hơn hẳn "gộp khi đếm".
- Ở các ngôn ngữ có cây cân bằng (TreeMap, SortedDict) thì chèn/xoá là O(log n). Repo dùng mảng thường với tìm kiếm nhị phân cho đồng nhất bốn ngôn ngữ: phép dời phần tử khi chèn là sao chép bộ nhớ liên tục, chạy rất nhanh trong thực tế. Cách khác cũng hay là **cây phân đoạn động** (chỉ tạo nút khi cần) trên miền [1, 10^9].

### Kiến thức cần có trước

- Gộp các đoạn chồng nhau: [56. Merge Intervals](#p0056) và chèn một đoạn vào danh sách đã sắp: [57. Insert Interval](#p0057).
- Tìm kiếm nhị phân dạng "vị trí đầu tiên thoả điều kiện" (lower bound / upper bound).
- Ý niệm về phân tích khấu hao (amortized analysis).

### Ý tưởng và sơ đồ

Trạng thái sau khi thêm `[2, 3]` và `[7, 10]`: danh sách `[[2,3], [7,10]]`, `total = 6`. Thêm `[5, 8]`:

```mermaid
flowchart TD
    S["Danh sách: [2,3], [7,10]<br/>total = 6"] --> A["Thêm [5, 8]"]
    A --> I["i = đoạn đầu tiên có phải >= 5<br/>→ i = 1 ([7,10])"]
    A --> J["j = đoạn đầu tiên có trái > 8<br/>→ j = 2 (hết danh sách)"]
    I --> M["Đoạn 1..1 chồng lên: gộp<br/>left = min(5,7) = 5, right = max(8,10) = 10"]
    J --> M
    M --> T["total = 6 - 4 + 6 = 8<br/>Danh sách: [2,3], [5,10]"]
```

Quy trình tổng quát của `add`:

```mermaid
flowchart TD
    X["add(left, right)"] --> B["Tìm i, j bằng hai lần tìm nhị phân"]
    B --> Q{"i < j ?"}
    Q -- "Không: không chồng đoạn nào" --> INS["Chèn [left, right] tại vị trí i"]
    Q -- "Có" --> W["Mở rộng left, right theo đoạn i và đoạn j-1<br/>Trừ độ dài các đoạn i..j-1 khỏi total"]
    W --> REP["Thay các đoạn i..j-1 bằng [left, right]"]
    INS --> ADD["total += right - left + 1"]
    REP --> ADD
```

### Các bước giải

1. Giữ hai mảng `starts`, `ends` (đoạn rời nhau, sắp theo đầu trái) và biến `total`.
2. `add(left, right)`: tìm `i` (đầu phải đầu tiên `>= left`) và `j` (đầu trái đầu tiên `> right`).
3. Nếu `i < j`: `left = min(left, starts[i])`, `right = max(right, ends[j-1])`, trừ độ dài các đoạn `i..j-1` khỏi `total`.
4. Thay các đoạn `i..j-1` (có thể là rỗng) bằng `[left, right]`, cộng `right - left + 1` vào `total`.
5. `count()` trả về `total`.

### Độ phức tạp

- **Thời gian:** `add` gồm O(log n) cho tìm kiếm, O(1) khấu hao cho việc gộp, cộng thêm chi phí dời mảng (O(log n) nếu dùng cây cân bằng); `count` là O(1).
- **Bộ nhớ:** O(n) cho các đoạn rời nhau đang lưu.

### Sau bài này bạn nên biết

- Mẫu **duy trì đáp án thay vì tính lại**: khi truy vấn nhiều, hãy cập nhật một đại lượng chạy (`total`) mỗi lần thay đổi.
- Tập đoạn rời nhau sắp theo đầu trái thì đầu phải cũng sắp xếp: nhờ vậy dùng tìm kiếm nhị phân trên cả hai đầu.
- Đoạn **đóng** có độ dài `right - left + 1`; quên `+ 1` là lỗi lệch một kinh điển.
- Hai đoạn chỉ kề nhau (như `[1,2]` và `[3,4]`) không cần gộp để đếm đúng; gộp hay không đều được, miễn nhất quán.

### Bài nâng cao gợi ý

- [715. Range Module](#p0715): thêm, xoá và truy vấn đoạn; cùng ý tưởng danh sách đoạn rời nhau nhưng phải hỗ trợ cả việc cắt đoạn.
- [352. Data Stream as Disjoint Intervals](#p0352): duy trì hợp các số rời rạc dưới dạng đoạn rời nhau.
- [2286. Booking Concert Tickets in Groups](18-mang-cong-don-va-cay-fenwick.md#p2286): một bài thiết kế khác cần cây phân đoạn để trả lời truy vấn trên dải.
- [699. Falling Squares](18-mang-cong-don-va-cay-fenwick.md#p0699): cập nhật và truy vấn trên đoạn với toạ độ lớn, luyện nén toạ độ hoặc cây phân đoạn.

### Bài liên quan (cùng tag)

- [715. Range Module](#p0715) (Design, Ordered Set, Segment Tree)
- [729. My Calendar I](#p0729) (Design, Ordered Set, Segment Tree)
- [731. My Calendar II](#p0731) (Design, Ordered Set, Segment Tree)
- [732. My Calendar III](18-mang-cong-don-va-cay-fenwick.md#p0732) (Design, Ordered Set, Segment Tree)
- [2424. Longest Uploaded Prefix](15-thiet-ke-cau-truc-du-lieu.md#p2424) (Design, Ordered Set, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Ordered Set, Segment Tree)

---

## <a id="p2293"></a>2293. Min Max Game

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/min-max-game/) · [Lời giải 4 ngôn ngữ](../../easy/2293-min-max-game/) · **[▶ Xem hoạt hình](../../easy/2293-min-max-game/animation.html)**

### Bài toán hỏi gì

Một mảng có độ dài là lũy thừa của 2 được rút gọn liên tục: mỗi cặp phần tử kề nhau gộp thành một số, vị trí chẵn của mảng mới lấy **min** của cặp, vị trí lẻ lấy **max**. Trả về số duy nhất còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minMaxGame(nums: int[]) → int`

```text
nums = [1, 3, 5, 2, 4, 8, 2, 2]
→ 1

nums = [3]
→ 3

nums = [9, 4]
→ 4
```

### Giải thích ví dụ

Vòng một gộp bốn cặp: `min(1, 3) = 1`, `max(5, 2) = 5`, `min(4, 8) = 4`, `max(2, 2) = 2`. Vòng hai có `min(1, 5) = 1`, `max(4, 2) = 4`. Vòng ba có `min(1, 4) = 1`.

### Giới hạn

- `1 ≤ nums.length ≤ 1024`
- `1 ≤ nums[i] ≤ 10⁹`
- `nums.length` là một luỹ thừa của `2`

### Cách nghĩ

- Đây là bài **mô phỏng** thuần tuý: đề đã mô tả chính xác quy trình, ta chỉ cần làm đúng và gọn.
- **Có cần mảng mới mỗi vòng không?** Ô `i` của mảng mới được tính từ ô `2i` và `2i + 1` của mảng cũ. Vì `i ≤ 2i`, khi ghi vào ô `i` thì các ô `2i`, `2i + 1` đã được đọc xong (với `i` tăng dần), nên có thể **ghi đè tại chỗ** lên nửa đầu mảng. Đây là thủ thuật quen thuộc khi chỉ số ghi luôn đi chậm hơn chỉ số đọc.
- **Chi phí:** các vòng có độ dài n/2, n/4, ..., 1, tổng nhỏ hơn n, nên toàn bộ là O(n), không phải O(n log n) như cảm giác ban đầu.
- Đừng nhầm "chẵn/lẻ" là của **chỉ số trong mảng mới** (`i`), không phải của giá trị.

### Kiến thức cần có trước

- Vòng lặp và chỉ số mảng.
- Tổng cấp số nhân `n/2 + n/4 + ... < n`.

### Ý tưởng và sơ đồ

Ví dụ `[1, 3, 5, 2, 4, 8, 2, 2]`:

```mermaid
flowchart TD
    A["[1, 3, 5, 2, 4, 8, 2, 2]"] --> B["i=0: min(1,3)=1 · i=1: max(5,2)=5<br/>i=2: min(4,8)=4 · i=3: max(2,2)=2<br/>→ [1, 5, 4, 2]"]
    B --> C["i=0: min(1,5)=1 · i=1: max(4,2)=4<br/>→ [1, 4]"]
    C --> D["i=0: min(1,4)=1<br/>→ [1]"]
    D --> R(["Đáp án: 1"])
```

Vì sao ghi đè tại chỗ an toàn:

```mermaid
flowchart LR
    R0["Đọc ô 0, 1"] --> W0["Ghi ô 0"]
    W0 --> R1["Đọc ô 2, 3"] --> W1["Ghi ô 1<br/>(ô 1 đã đọc xong)"]
    W1 --> R2["Đọc ô 4, 5"] --> W2["Ghi ô 2<br/>(ô 2 đã đọc xong)"]
```

### Các bước giải

1. Sao chép mảng đầu vào (để không làm thay đổi mảng của người gọi); `n` là độ dài.
2. Khi `n > 1`: với `i` từ 0 tới `n/2 - 1`, đặt `a[i] = min(a[2i], a[2i+1])` nếu `i` chẵn, ngược lại lấy `max`. Sau đó `n = n / 2`.
3. Trả về `a[0]`.

### Độ phức tạp

- **Thời gian:** O(n): tổng độ dài các vòng nhỏ hơn n.
- **Bộ nhớ:** O(n) cho bản sao (O(1) nếu được phép ghi đè lên đầu vào).

### Sau bài này bạn nên biết

- Với bài mô phỏng, đọc kỹ "chẵn/lẻ" hay "trái/phải" áp lên **chỉ số nào**.
- Kỹ thuật **ghi đè tại chỗ** khi chỉ số ghi không vượt chỉ số đọc, giúp tiết kiệm bộ nhớ.
- Các quá trình "giảm một nửa mỗi vòng" có tổng chi phí tuyến tính.
- Trường hợp mảng một phần tử: vòng lặp không chạy, trả về chính phần tử đó.

### Bài nâng cao gợi ý

- [2221. Find Triangular Sum of an Array](05-toan-va-bit.md#p2221): mô phỏng rút gọn mảng từng vòng, cũng ghi đè tại chỗ được.
- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823): mô phỏng loại dần phần tử, có lời giải toán học gọn hơn.
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700): mô phỏng có thể rút gọn bằng quan sát đếm.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [495. Teemo Attacking](#p0495) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)

---

## <a id="p2303"></a>2303. Calculate Amount Paid in Taxes

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/calculate-amount-paid-in-taxes/) · [Lời giải 4 ngôn ngữ](../../easy/2303-calculate-amount-paid-in-taxes/) · **[▶ Xem hoạt hình](../../easy/2303-calculate-amount-paid-in-taxes/animation.html)**

### Bài toán hỏi gì

Thu nhập bị đánh thuế theo bậc: mỗi bậc có một mức trần và một tỉ lệ phần trăm, áp dụng cho phần thu nhập nằm giữa mức trần của bậc trước và mức trần của bậc đó. Cho danh sách bậc (đã sắp xếp theo mức trần) và thu nhập, tính tổng tiền thuế phải nộp.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `calculateTax(brackets: int[][], income: int) → float`

```text
brackets = [[3, 50], [7, 10], [12, 25]], income = 10
→ 2.65

brackets = [[1, 0], [4, 25], [5, 50]], income = 2
→ 0.25

brackets = [[2, 50]], income = 0
→ 0.0
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Thu nhập 10 được chia theo bậc: 3 đồng đầu chịu thuế 50% là `1,5`; 4 đồng tiếp theo (từ 3 đến 7) chịu 10% là `0,4`; 3 đồng cuối (từ 7 đến 10) chịu 25% là `0,75`. Tổng là `1,5 + 0,4 + 0,75 = 2,65`.

### Giới hạn

- `1 ≤ brackets.length ≤ 100`
- `1 ≤ upper_i ≤ 1000`
- `0 ≤ percent_i ≤ 100`
- `0 ≤ income ≤ 1000`
- Dãy `upper_i` được sắp xếp tăng dần
- Các giá trị `upper_i` đôi một khác nhau
- Mức trần của bậc thuế cuối cùng lớn hơn hoặc bằng `income`

### Cách nghĩ

- **Hình dung thu nhập như một thanh dài bị cắt thành các khúc.** Khúc thứ nhất từ 0 đến trần bậc 1, khúc thứ hai từ trần bậc 1 đến trần bậc 2, và cứ thế. Mỗi khúc chịu một tỉ lệ thuế riêng. Đây là cách tính thuế lũy tiến ngoài đời thật, và cũng là lỗi hiểu sai phổ biến: **không** phải toàn bộ thu nhập chịu tỉ lệ của bậc cao nhất.
- **Độ dài khúc thuộc bậc `[upper, percent]`** là `min(income, upper) − prev`, trong đó `prev` là trần của bậc trước. Nếu thu nhập đã hết (`income ≤ prev`) thì dừng.
- **Tránh sai số số thực:** cộng dồn `khúc × percent` dưới dạng số nguyên, cuối cùng mới chia cho 100. Nhờ vậy kết quả chỉ có một lần làm tròn.
- Đây là bài **mô phỏng** thuần túy: không cần mẹo, chỉ cần mô hình hóa đúng và cẩn thận với biên.

### Kiến thức cần có trước

- Duyệt mảng và giữ một biến "mốc trước đó".
- Hàm `min` để cắt phần vượt quá.
- Hiểu sai số khi cộng nhiều số thực, và mẹo "tính bằng số nguyên, chia ở cuối".

### Ý tưởng và sơ đồ

Ví dụ bậc `[[3, 50], [7, 10], [12, 25]]`, thu nhập `10`:

```mermaid
flowchart LR
    A["Khúc 0 → 3<br/>3 đô × 50%<br/>= 1.50"] --> B["Khúc 3 → 7<br/>4 đô × 10%<br/>= 0.40"]
    B --> C["Khúc 7 → 10<br/>(cắt ở thu nhập)<br/>3 đô × 25% = 0.75"]
    C --> R(["Tổng 2.65"])
```

Quyết định ở mỗi bậc:

```mermaid
flowchart TD
    S["Lấy bậc [upper, percent]"] --> Q{"income ≤ prev?"}
    Q -- "Có" --> D(["Dừng, trả tax / 100"])
    Q -- "Không" --> T["tax += (min(income, upper) − prev) · percent"]
    T --> P["prev = upper"] --> S
```

### Các bước giải

1. Đặt `prev = 0`, `tax = 0`.
2. Duyệt từng bậc `[upper, percent]`:
   - nếu `income ≤ prev` thì dừng;
   - cộng `(min(income, upper) − prev) · percent` vào `tax`;
   - gán `prev = upper`.
3. Trả về `tax / 100`.

### Độ phức tạp

- **Thời gian:** O(b), với `b` là số bậc thuế.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"cắt đoạn theo mốc"**: duyệt các mốc tăng dần, mỗi lần xử lý phần nằm giữa mốc trước và mốc hiện tại.
- Giữ giá trị ở dạng số nguyên càng lâu càng tốt, chỉ chuyển sang số thực ở bước cuối.
- Dừng sớm khi đã xử lý hết dữ liệu là một tối ưu nhỏ nhưng cũng giúp tránh khúc có độ dài âm.

### Bài nâng cao gợi ý

- [1491. Average Salary Excluding the Minimum and Maximum](01-mang-va-bang-bam.md#p1491): một bài mô phỏng dễ khác, cũng trả về số thực.
- [2073. Time Needed to Buy Tickets](#p2073): mô phỏng có thể rút gọn bằng cách tính trực tiếp từng phần, giống cách cắt khúc ở đây.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [495. Teemo Attacking](#p0495) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)

---

## <a id="p2319"></a>2319. Check if Matrix Is X-Matrix

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-matrix-is-x-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/2319-check-if-matrix-is-x-matrix/) · **[▶ Xem hoạt hình](../../easy/2319-check-if-matrix-is-x-matrix/animation.html)**

### Bài toán hỏi gì

Một ma trận vuông là "ma trận X" khi mọi ô trên **hai đường chéo** đều khác 0 và mọi ô còn lại đều bằng 0. Kiểm tra ma trận đã cho có phải ma trận X không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `checkXMatrix(grid: int[][]) → bool`

```text
grid = [[2, 0, 0, 1], [0, 3, 1, 0], [0, 5, 2, 0], [4, 0, 0, 2]]
→ true

grid = [[5, 7, 0], [0, 3, 1], [0, 5, 0]]
→ false

grid = [[1, 0, 2], [0, 3, 0], [4, 0, 5]]
→ true
```

### Giải thích ví dụ

Đường chéo chính là `2, 3, 2, 2`, đường chéo phụ là `1, 1, 5, 4`, không có số 0 nào. Tám ô còn lại đều bằng 0, nên đây là ma trận X. Ở ví dụ thứ hai, góc trên phải bằng 0 nên không đạt.

### Giới hạn

- `n = grid.length = grid[i].length`
- `3 ≤ n ≤ 100`
- `0 ≤ grid[i][j] ≤ 10⁵`

### Cách nghĩ

- Bài này không có thuật toán "thông minh hơn" việc xem từng ô, vì ô nào cũng có thể phá điều kiện. Điểm cần nghĩ là **mô tả hai đường chéo bằng chỉ số** cho chính xác.
- Ô `(i, j)` nằm trên **đường chéo chính** khi `i == j`, trên **đường chéo phụ** khi `i + j == n − 1`. Với `n` lẻ, ô chính giữa thuộc cả hai; dùng phép OR nên không bị đếm sai.
- Mỗi ô chỉ có một yêu cầu: "trên chéo ⇒ khác 0", "ngoài chéo ⇒ bằng 0". Gộp lại: ô **vi phạm** khi `trênChéo == (giá trị bằng 0)`. Một phép so sánh boolean thay cho bốn nhánh `if`.

### Kiến thức cần có trước

- Duyệt ma trận hai chiều và công thức chỉ số của đường chéo, như [48. Rotate Image](#p0048) hay [54. Spiral Matrix](#p0054).

### Ý tưởng và sơ đồ

Quyết định cho mỗi ô:

```mermaid
flowchart TD
    C["Ô (i, j)"] --> D{"i == j hoặc<br/>i + j == n − 1?"}
    D -- "Có (trên chéo)" --> A{"giá trị ≠ 0?"}
    D -- "Không" --> B{"giá trị == 0?"}
    A -- "Có" --> OK["Tiếp tục"]
    B -- "Có" --> OK
    A -- "Không" --> F(["Trả về false"])
    B -- "Không" --> F
```

Hình dạng chữ X trên ma trận `4 × 4` (X là ô phải khác 0, · là ô phải bằng 0):

```mermaid
flowchart LR
    R0["Hàng 0: X · · X"] --> R1["Hàng 1: · X X ·"]
    R1 --> R2["Hàng 2: · X X ·"]
    R2 --> R3["Hàng 3: X · · X"]
```

### Các bước giải

1. Với mỗi ô `(i, j)`: `onDiagonal = (i == j) or (i + j == n − 1)`.
2. Nếu `onDiagonal == (grid[i][j] == 0)` thì trả về false.
3. Duyệt hết mà không vi phạm thì trả về true.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi ô xem một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Hai công thức đường chéo `i == j` và `i + j == n − 1` xuất hiện rất thường xuyên trong bài ma trận.
- Ô trung tâm của ma trận cạnh lẻ thuộc cả hai chéo; nếu bài yêu cầu **tính tổng** chéo thì phải tránh cộng hai lần.
- Viết điều kiện "phải A khi và chỉ khi B" thành so sánh hai boolean giúp code ngắn và ít lỗi.

### Bài nâng cao gợi ý

- [1572. Matrix Diagonal Sum](#p1572): tính tổng hai đường chéo, chú ý ô giữa.
- [498. Diagonal Traverse](#p0498): duyệt theo các đường chéo `i + j` không đổi.
- [2133. Check if Every Row and Column Contains All Numbers](01-mang-va-bang-bam.md#p2133): một bài kiểm tra tính chất ma trận khác.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p2326"></a>2326. Spiral Matrix IV

**Độ khó:** Trung bình · **Tag:** Array, Linked List, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/spiral-matrix-iv/) · [Lời giải 4 ngôn ngữ](../../medium/2326-spiral-matrix-iv/) · **[▶ Xem hoạt hình](../../medium/2326-spiral-matrix-iv/animation.html)**

### Bài toán hỏi gì

Đặt lần lượt các giá trị của một danh sách liên kết vào lưới `m x n` theo đường xoắn ốc thuận chiều kim đồng hồ, bắt đầu từ góc trên bên trái. Những ô danh sách không đi tới được giữ giá trị `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `spiralMatrix(m: int, n: int, head: ListNode) → int[][]`

```text
m = 3, n = 5, head = [3, 0, 2, 6, 8, 1, 7, 9, 4, 2, 5, 5, 0]
→ [[3, 0, 2, 6, 8], [5, 0, -1, -1, 1], [5, 2, 4, 9, 7]]

m = 1, n = 4, head = [0, 1, 2]
→ [[0, 1, 2, -1]]

m = 1, n = 1, head = [7]
→ [[7]]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Hàng đầu nhận `3, 0, 2, 6, 8`, cột phải đi xuống nhận `1, 7`, hàng cuối đi ngược sang trái nhận `9, 4, 2, 5`. Sau đó đi lên cột trái nhận `5`, rẽ vào trong nhận `0` là hết danh sách, nên hai ô còn lại mang `-1`.

### Giới hạn

- `1 ≤ m, n ≤ 10⁵`
- `1 ≤ m * n ≤ 10⁵`
- Số nút của danh sách nằm trong khoảng `[1, m * n]`
- `0 ≤ Node.val ≤ 1000`

### Cách nghĩ

- Đây là [54. Spiral Matrix](#p0054) chạy **ngược chiều dữ liệu**: thay vì đọc ma trận theo xoắn ốc, ta **ghi** vào ma trận theo xoắn ốc. Khác biệt duy nhất: nguồn dữ liệu là danh sách liên kết, chỉ đi tới được, và có thể **ngắn hơn** `m · n`.
- **Cách 1, bốn biên:** giữ `top, bottom, left, right` và đi từng cạnh, thu hẹp biên sau mỗi cạnh. Đúng nhưng phải kiểm tra "hết danh sách" ở cả bốn vòng lặp con và cẩn thận khi chỉ còn một hàng hay một cột.
- **Cách 2, mô phỏng hướng đi:** đứng ở một ô, nhìn ô kế tiếp theo hướng hiện tại. Nếu ô đó **ra ngoài lưới** hoặc **đã được ghi**, rẽ phải (theo chiều kim đồng hồ). Chỉ một quy tắc, không có trường hợp biên riêng.
- **Quan sát then chốt:** giá trị trong danh sách không âm, nên `-1` vừa là giá trị mặc định đề yêu cầu, vừa là **dấu "ô chưa ghi"**. Không cần mảng `visited` riêng.
- Vòng lặp dừng tự nhiên khi hết danh sách; những ô còn lại đã sẵn `-1`.

### Kiến thức cần có trước

- Duyệt danh sách liên kết bằng con trỏ `node = node.next`, xem [206. Reverse Linked List](06-danh-sach-lien-ket.md#p0206).
- Duyệt xoắn ốc ma trận: [54. Spiral Matrix](#p0054), [59. Spiral Matrix II](#p0059).
- Biểu diễn hướng đi bằng mảng vector `(dr, dc)` và quay hướng bằng `(d + 1) % 4`.

### Ý tưởng và sơ đồ

Quy tắc ở mỗi bước:

```mermaid
flowchart TD
    W["Ghi node.val vào ô (r, c)<br/>node = node.next"] --> N["Ô kế tiếp theo hướng d"]
    N --> Q{"Ra ngoài lưới hoặc ô khác -1?"}
    Q -- "Có" --> TURN["d = (d + 1) % 4<br/>tính lại ô kế tiếp"]
    Q -- "Không" --> MOVE["Đi tới ô kế tiếp"]
    TURN --> MOVE
    MOVE --> H{"Còn node?"}
    H -- "Còn" --> W
    H -- "Hết" --> R(["Trả về lưới"])
```

Thứ tự hướng là vòng tròn phải → xuống → trái → lên → phải:

```mermaid
stateDiagram-v2
    direction LR
    Phai: Phải (0, 1)
    Xuong: Xuống (1, 0)
    Trai: Trái (0, -1)
    Len: Lên (-1, 0)
    Phai --> Xuong: chạm tường hoặc ô đã ghi
    Xuong --> Trai: chạm tường hoặc ô đã ghi
    Trai --> Len: chạm tường hoặc ô đã ghi
    Len --> Phai: chạm tường hoặc ô đã ghi
```

Ví dụ lưới `3 x 3` với 9 giá trị `1..9`: đi phải `1 2 3`, rẽ xuống `4 5`, rẽ trái `6 7`, rẽ lên `8`, gặp ô `1` đã ghi nên rẽ phải, ghi `9` vào giữa.

### Các bước giải

1. Tạo lưới `m x n` toàn `-1`; bắt đầu ở `(0, 0)`, hướng phải.
2. Với mỗi node: ghi giá trị vào ô hiện tại.
3. Tính ô kế tiếp; nếu ra ngoài lưới hoặc khác `-1` thì quay hướng theo chiều kim đồng hồ và tính lại.
4. Di chuyển sang ô đó, lặp lại đến khi hết danh sách.
5. Trả về lưới.

### Độ phức tạp

- **Thời gian:** O(m · n) để khởi tạo lưới; phần đi theo danh sách chỉ O(độ dài danh sách).
- **Bộ nhớ:** O(m · n) cho kết quả, O(1) bộ nhớ phụ.

### Sau bài này bạn nên biết

- Mô phỏng "đi thẳng, gặp vật cản thì rẽ phải" thay cho bốn biên: ít trường hợp đặc biệt hơn.
- Tận dụng **giá trị mặc định làm dấu đã thăm** khi miền giá trị cho phép (ở đây giá trị không âm).
- Sau khi ghi node cuối, ô "kế tiếp" có thể nằm ngoài lưới; chỉ tính, không ghi, nên không lỗi chỉ số.
- Dữ liệu vào là danh sách liên kết: không biết trước độ dài, nên điều kiện dừng là `node == null`, không phải đếm ô.

### Bài nâng cao gợi ý

- [54. Spiral Matrix](#p0054): đọc ma trận theo xoắn ốc, bài gốc của cả họ.
- [59. Spiral Matrix II](#p0059): ghi `1..n²` vào ma trận vuông theo xoắn ốc, gần như cùng code.
- [885. Spiral Matrix III](#p0885): đi xoắn ốc từ một ô bất kỳ, kể cả khi đi ra ngoài lưới; cần đếm độ dài cạnh tăng dần.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p2352"></a>2352. Equal Row and Column Pairs

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/equal-row-and-column-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/2352-equal-row-and-column-pairs/) · **[▶ Xem hoạt hình](../../medium/2352-equal-row-and-column-pairs/animation.html)**

### Bài toán hỏi gì

Cho một ma trận vuông `n × n`. Đếm số cặp (hàng `r`, cột `c`) mà dãy giá trị của hàng `r` (đọc trái sang phải) trùng hoàn toàn với dãy giá trị của cột `c` (đọc trên xuống dưới).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `equalPairs(grid: int[][]) → int`

```text
grid = [[3, 2, 1], [1, 7, 6], [2, 7, 7]]
→ 1

grid = [[3, 1, 2, 2], [1, 4, 4, 5], [2, 4, 2, 2], [2, 4, 2, 2]]
→ 3

grid = [[5]]
→ 1
```

### Giải thích ví dụ

Ba cột đọc từ trên xuống là `[3, 1, 2]`, `[2, 7, 7]` và `[1, 6, 7]`. Trong ba hàng, chỉ hàng cuối `[2, 7, 7]` trùng với một cột (cột giữa), nên có đúng 1 cặp.

### Giới hạn

- `n = grid.length = grid[i].length`
- `1 ≤ n ≤ 200`
- `1 ≤ grid[i][j] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** có `n²` cặp (hàng, cột), mỗi cặp so sánh `n` phần tử: O(n³). Với `n = 200` là 8 triệu phép so sánh, vẫn chạy được, nhưng có cách gọn hơn.
- **Đổi góc nhìn:** câu hỏi thật ra là *"với mỗi cột, có bao nhiêu hàng bằng nó?"*. Đó là câu hỏi tra cứu "có bao nhiêu phần tử bằng X", việc sở trường của **bảng băm đếm tần suất**.
- Muốn băm một hàng thì phải biến hàng thành một **khóa**: tuple trong Python, hoặc chuỗi nối các số bằng dấu phân cách. Dấu phân cách là bắt buộc: không có nó, `[1, 11]` và `[11, 1]` đều thành `"111"`.
- **Hàng trùng nhau** không cần xử lý riêng: nếu hai hàng giống nhau và bằng cột `c`, chúng tạo ra hai cặp, và bảng đếm lưu đúng số 2 cho khóa đó.

### Kiến thức cần có trước

- Bảng băm đếm tần suất, như trong [1. Two Sum](01-mang-va-bang-bam.md#p0001) hay [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (dùng khóa là cả một dãy).
- Duyệt ma trận theo cột: phần tử `grid[r][c]` với `r` chạy, `c` cố định.

### Ý tưởng và sơ đồ

Ví dụ `grid = [[3,1,2,2],[1,4,4,5],[2,4,2,2],[2,4,2,2]]`:

```mermaid
flowchart LR
    subgraph H["Đếm các hàng"]
        R1["'3,1,2,2' → 1"]
        R2["'1,4,4,5' → 1"]
        R3["'2,4,2,2' → 2"]
    end
    subgraph C["Tra từng cột"]
        C0["cột 0: '3,1,2,2' → +1"]
        C1["cột 1: '1,4,4,4' → +0"]
        C2["cột 2: '2,4,2,2' → +2"]
        C3["cột 3: '2,5,2,2' → +0"]
    end
    H --> C --> T(["Tổng = 3"])
```

Cột 2 cộng 2 vì có hai hàng giống hệt nhau cùng bằng nó.

Luồng xử lý tổng quát:

```mermaid
flowchart TD
    A["Mỗi hàng → khóa → map[khóa] += 1"] --> B["Với mỗi cột c"]
    B --> K["Ghép cột thành khóa cùng định dạng"]
    K --> L["ans += map.get(khóa, 0)"]
    L --> Q{"Còn cột?"}
    Q -- "Có" --> B
    Q -- "Không" --> R(["Trả về ans"])
```

### Các bước giải

1. Tạo bảng `rows`: với mỗi hàng, tạo khóa và tăng `rows[khóa]`.
2. Với mỗi cột `c`, gom `grid[0][c], ..., grid[n-1][c]` thành khóa theo cùng quy tắc.
3. Cộng `rows[khóa]` (0 nếu không có) vào đáp án.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi ô được đọc hai lần, mỗi khóa dài O(n) và có `2n` khóa.
- **Bộ nhớ:** O(n²) để lưu các khóa của hàng.

### Sau bài này bạn nên biết

- Muốn so khớp "cả một dãy" nhanh, hãy **băm cả dãy thành khóa** rồi tra bảng, thay vì so sánh từng cặp.
- Khóa dạng chuỗi phải có **dấu phân cách** để tránh hai dãy khác nhau cho cùng một chuỗi.
- Bài toán đếm cặp giữa hai nhóm (hàng, cột) thường quy về: đếm nhóm thứ nhất vào bảng, tra từng phần tử nhóm thứ hai.
- Trong Python, `zip(*grid)` cho ra các cột dưới dạng tuple, rất tiện để làm khóa.

### Bài nâng cao gợi ý

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049): băm cả một nhóm ký tự thành khóa chuẩn để gom nhóm.
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): kiểm tra hàng, cột và ô 3×3 bằng tập hợp, luyện cách duyệt ma trận theo nhiều chiều.
- [867. Transpose Matrix](#p0867): thao tác đổi hàng thành cột, chính là phép "đọc cột" trong bài này.
- [2133. Check if Every Row and Column Contains All Numbers](01-mang-va-bang-bam.md#p2133): kiểm tra tính chất trên cả hàng lẫn cột bằng tập hợp.

### Bài liên quan (cùng tag)

- [1275. Find Winner on a Tic Tac Toe Game](#p1275) (Array, Hash Table, Matrix, Simulation)
- [3242. Design Neighbor Sum Service](15-thiet-ke-cau-truc-du-lieu.md#p3242) (Array, Hash Table, Matrix, Simulation)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)

---

## <a id="p2365"></a>2365. Task Scheduler II

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/task-scheduler-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2365-task-scheduler-ii/) · **[▶ Xem hoạt hình](../../medium/2365-task-scheduler-ii/animation.html)**

### Bài toán hỏi gì

Có một dãy công việc, mỗi việc mang một loại. Phải làm đúng theo thứ tự cho sẵn, mỗi ngày làm tối đa một việc (hoặc nghỉ). Sau khi làm một việc loại `t`, phải chờ ít nhất `space` ngày trọn vẹn mới được làm việc loại `t` tiếp theo. Hỏi ngày nào thì xong việc cuối cùng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `taskSchedulerII(tasks: int[], space: int) → int`

```text
tasks = [1, 2, 1, 2, 3, 1], space = 3
→ 9

tasks = [5, 8, 8, 5], space = 2
→ 6

tasks = [7], space = 5
→ 1
```

### Giải thích ví dụ

Ngày 1 làm việc loại 1, ngày 2 làm loại 2, rồi nghỉ ngày 3 và 4 vì loại 1 phải chờ đủ 3 ngày. Ngày 5, 6, 7 lần lượt làm loại 1, 2, 3; nghỉ ngày 8; ngày 9 mới làm được việc loại 1 cuối cùng.

### Giới hạn

- `1 ≤ tasks.length ≤ 10⁵`
- `1 ≤ tasks[i] ≤ 10⁹`
- `1 ≤ space ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng ngày một: mỗi ngày xem việc kế tiếp có được làm chưa, nếu chưa thì nghỉ. Số ngày có thể lên tới khoảng `n · (space + 1)`, tức 10¹⁰ khi `n` và `space` cỡ 10⁵. Quá chậm.
- **Không có gì để chọn:** thứ tự đã cố định, nên làm mỗi việc **sớm nhất có thể** luôn là tối ưu (làm muộn hơn chỉ đẩy mọi việc sau lùi lại).
- **Câu hỏi đúng:** việc hiện tại sớm nhất là ngày nào? Nó phải sau ngày của việc trước (`day + 1`) và không sớm hơn ngày loại này được phép làm lại. Vậy `day = max(day + 1, nextFree[t])`.
- Chỉ cần nhớ cho **mỗi loại** ngày được phép làm lại: một bảng băm. Thay vì đi qua từng ngày nghỉ, ta **nhảy thẳng** tới ngày cần thiết.

### Kiến thức cần có trước

- Bảng băm (giá trị → dữ liệu), như ở [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Ý tưởng mô phỏng theo **sự kiện** thay vì theo từng đơn vị thời gian.

### Ý tưởng và sơ đồ

Ví dụ `tasks = [1, 2, 1, 2, 3, 1]`, `space = 3`:

```mermaid
flowchart LR
    A["việc 1: ngày 1<br/>loại 1 mở lại ngày 5"] --> B["việc 2: ngày 2<br/>loại 2 mở lại ngày 6"]
    B --> C["việc 1: max(3, 5) = 5<br/>loại 1 mở lại ngày 9"]
    C --> D["việc 2: max(6, 6) = 6<br/>loại 2 mở lại ngày 10"]
    D --> E["việc 3: ngày 7"]
    E --> F["việc 1: max(8, 9) = 9"]
    F --> R(["Trả về 9"])
```

Mỗi bước chỉ là một quyết định nhỏ:

```mermaid
flowchart TD
    X["Lấy việc loại t"] --> Q{"day + 1 ≥ nextFree[t]?"}
    Q -- "Có" --> N["day = day + 1"]
    Q -- "Không" --> J["day = nextFree[t]<br/>(nhảy qua các ngày nghỉ)"]
    N --> U["nextFree[t] = day + space + 1"]
    J --> U
```

Lưu ý `nextFree[t] = day + space + 1`: phải có `space` ngày **trọn vẹn** ở giữa, nên ngày được làm lại là ngày thứ `space + 1` sau đó.

### Các bước giải

1. `day = 0`, bảng băm `nextFree` rỗng.
2. Với mỗi việc loại `t`: `day = max(day + 1, nextFree.get(t, 0))`.
3. Cập nhật `nextFree[t] = day + space + 1`.
4. Trả về `day`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi việc xử lý O(1).
- **Bộ nhớ:** O(k) với k là số loại việc khác nhau.

### Sau bài này bạn nên biết

- Khi thứ tự đã cố định, "làm sớm nhất có thể" thường là tham lam đúng; bài toán chỉ còn là **tính nhanh** thời điểm đó.
- Mô phỏng theo sự kiện: nhảy thẳng tới thời điểm có việc xảy ra thay vì tăng thời gian từng bước.
- Kết quả có thể vượt 32 bit (`n · (space + 1)` tới 10¹⁰): C# phải dùng `long`.
- Cẩn thận lệch một: "chờ `space` ngày" nghĩa là ngày kế tiếp hợp lệ là `day + space + 1`.

### Bài nâng cao gợi ý

- [621. Task Scheduler](11-tham-lam.md#p0621): cùng ràng buộc khoảng nghỉ nhưng **được tự chọn thứ tự**, cần đếm tần suất và lập luận tham lam.
- [767. Reorganize String](11-tham-lam.md#p0767): sắp xếp lại để hai ký tự giống nhau không đứng cạnh nhau, khoảng cách bắt buộc bằng 1.
- [1834. Single-Threaded CPU](17-sap-xep-heap-chia-de-tri.md#p1834): mô phỏng theo sự kiện với hàng đợi ưu tiên, nhảy thời gian khi CPU rảnh.

### Bài liên quan (cùng tag)

- [874. Walking Robot Simulation](#p0874) (Array, Hash Table, Simulation)
- [1275. Find Winner on a Tic Tac Toe Game](#p1275) (Array, Hash Table, Simulation)
- [1562. Find Latest Group of Size M](#p1562) (Array, Hash Table, Simulation)
- [1719. Number Of Ways To Reconstruct A Tree](14-do-thi-bfs-dfs.md#p1719) (Array, Hash Table, Simulation)
- [2043. Simple Bank System](15-thiet-ke-cau-truc-du-lieu.md#p2043) (Array, Hash Table, Simulation)
- [2154. Keep Multiplying Found Values by Two](01-mang-va-bang-bam.md#p2154) (Array, Hash Table, Simulation)

---

## <a id="p2373"></a>2373. Largest Local Values in a Matrix

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-local-values-in-a-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/2373-largest-local-values-in-a-matrix/) · **[▶ Xem hoạt hình](../../easy/2373-largest-local-values-in-a-matrix/animation.html)**

### Bài toán hỏi gì

Cho một lưới vuông `n × n`. Tạo lưới mới kích thước `(n − 2) × (n − 2)`, trong đó ô `(i, j)` chứa giá trị lớn nhất của khối 3 × 3 có góc trên trái tại `(i, j)` trong lưới gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestLocal(grid: int[][]) → int[][]`

```text
grid = [[9, 9, 8, 1], [5, 6, 2, 6], [8, 2, 6, 4], [6, 2, 2, 2]]
→ [[9, 9], [8, 6]]

grid = [[1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1],
        [1, 1, 2, 1, 1],
        [1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1]]
→ [[2, 2, 2], [2, 2, 2], [2, 2, 2]]

grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
→ [[9]]
```

### Giải thích ví dụ

Lưới 4 × 4 có bốn khối 3 × 3. Hai khối phía trên đều chứa số 9 ở hàng đầu nên cho `[9, 9]`. Khối dưới bên trái có giá trị lớn nhất là 8, khối dưới bên phải chỉ có lớn nhất là 6, nên hàng sau là `[8, 6]`.

### Giới hạn

- `n = grid.length = grid[i].length`
- `3 ≤ n ≤ 100`
- `1 ≤ grid[i][j] ≤ 100`

### Cách nghĩ

- **Cách trực tiếp:** mỗi ô kết quả chỉ nhìn đúng 9 ô của lưới gốc. Tính thẳng tốn `9 · (n − 2)²` phép so sánh. Với `n ≤ 100` đó là chưa tới 10⁵ phép tính: quá đủ nhanh.
- **Bài học thật sự ở đây là ước lượng:** trước khi tối ưu, hãy nhân thử kích thước đầu vào với chi phí mỗi ô. Nếu con số nhỏ, cách đơn giản nhất là cách tốt nhất: ít lỗi, dễ đọc.
- **Nếu cửa sổ lớn thì sao?** Với cửa sổ `k × k` và `k` lớn, cách thẳng tốn O(n² · k²). Khi đó tách làm hai lượt: lấy max theo hàng trên `k` cột, rồi lấy max theo cột trên `k` hàng của kết quả đó; mỗi lượt có thể dùng hàng đợi đơn điệu như ở [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) để đạt O(n²).

### Kiến thức cần có trước

- Duyệt mảng hai chiều và chỉ số hàng, cột.
- Ước lượng độ phức tạp theo giới hạn đầu vào.

### Ý tưởng và sơ đồ

Ví dụ lưới 4 × 4 cho kết quả 2 × 2; mỗi ô kết quả ứng với một khối 3 × 3:

```mermaid
flowchart TD
    G["Lưới gốc 4 × 4"] --> B00["Khối góc (0,0): hàng 0..2, cột 0..2"]
    G --> B01["Khối góc (0,1): hàng 0..2, cột 1..3"]
    G --> B10["Khối góc (1,0): hàng 1..3, cột 0..2"]
    G --> B11["Khối góc (1,1): hàng 1..3, cột 1..3"]
    B00 --> R00["res[0][0] = max"]
    B01 --> R01["res[0][1] = max"]
    B10 --> R10["res[1][0] = max"]
    B11 --> R11["res[1][1] = max"]
```

Khi cửa sổ lớn, cách tách hai lượt:

```mermaid
flowchart LR
    A["Lưới n × n"] --> H["Max theo hàng<br/>trên k cột liền nhau"]
    H --> V["Max theo cột<br/>trên k hàng liền nhau"]
    V --> R(["Kết quả (n−k+1) × (n−k+1)"])
```

### Các bước giải

1. Tạo lưới kết quả `(n − 2) × (n − 2)`.
2. Với mỗi góc `(i, j)`, `i, j` từ 0 tới `n − 3`: duyệt `r` từ `i` tới `i + 2`, `c` từ `j` tới `j + 2`, lấy max.
3. Ghi max vào `res[i][j]` và trả về `res`.

### Độ phức tạp

- **Thời gian:** O(9 · (n − 2)²) = O(n²).
- **Bộ nhớ:** O(n²) cho kết quả.

### Sau bài này bạn nên biết

- Luôn ước lượng số phép tính từ giới hạn đề trước khi nghĩ tới tối ưu.
- Kích thước kết quả của cửa sổ `k` trên dãy độ dài `n` là `n − k + 1`; lệch một ở đây là lỗi phổ biến.
- Max hai chiều trên cửa sổ có thể **tách** thành hai lượt một chiều, vì phép max có tính kết hợp.

### Bài nâng cao gợi ý

- [661. Image Smoother](#p0661): cũng quét khối 3 × 3, nhưng lấy trung bình và phải xử lý ô ở biên.
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314): tổng trên khối lớn, dùng tổng tiền tố hai chiều.
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): max trên cửa sổ trượt một chiều bằng hàng đợi đơn điệu, nền tảng cho cửa sổ lớn.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](#p0048) (Array, Matrix)
- [54. Spiral Matrix](#p0054) (Array, Matrix)
- [59. Spiral Matrix II](#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p2428"></a>2428. Maximum Sum of an Hourglass

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-of-an-hourglass/) · [Lời giải 4 ngôn ngữ](../../medium/2428-maximum-sum-of-an-hourglass/) · **[▶ Xem hoạt hình](../../medium/2428-maximum-sum-of-an-hourglass/animation.html)**

### Bài toán hỏi gì

Một "đồng hồ cát" trong ma trận gồm 7 ô: ba ô liền nhau ở một hàng, ô chính giữa của hàng dưới nó, và ba ô liền nhau ở hàng tiếp theo, cùng các cột. Tìm tổng lớn nhất của một đồng hồ cát nằm trọn trong lưới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSum(grid: int[][]) → int`

```text
grid = [[6, 2, 1, 3], [4, 2, 1, 5], [9, 2, 8, 7], [4, 1, 2, 9]]
→ 30

grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
→ 35

grid = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
→ 0
```

### Giải thích ví dụ

Đồng hồ cát ở góc trên bên trái gồm `6, 2, 1` ở hàng đầu, số 2 ở giữa và `9, 2, 8` ở hàng dưới, tổng là `9 + 2 + 19 = 30`. Ba đồng hồ cát còn lại có tổng 24, 16 và 28, đều nhỏ hơn.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `3 ≤ m, n ≤ 150`
- `0 ≤ grid[i][j] ≤ 10⁶`

### Cách nghĩ

- **Đếm số ứng viên trước:** mỗi đồng hồ cát được xác định duy nhất bởi ô góc trên bên trái `(i, j)`, với `i ≤ m − 3`, `j ≤ n − 3`. Có `(m − 2)(n − 2)` vị trí, tức là cỡ O(m · n).
- **Chi phí mỗi ứng viên:** chỉ 7 ô, nghĩa là hằng số. Vậy duyệt hết đã là **tuyến tính theo kích thước lưới**, không thể tốt hơn vì phải đọc mọi ô ít nhất một lần.
- **Có nên dùng tổng tiền tố 2D không?** Tổng tiền tố giúp khi khung lớn (k × k với k lớn), vì khi đó cộng trực tiếp tốn O(k²) mỗi khung. Ở đây khung cố định 3 × 3, tổng tiền tố chỉ làm code dài thêm mà không nhanh hơn. Bài học: **đánh giá chi phí trước khi chọn công cụ**.
- Giá trị không âm nên khởi tạo kết quả bằng 0 là an toàn.

### Kiến thức cần có trước

- Duyệt mảng hai chiều, chỉ số hàng và cột.
- Khái niệm "cửa sổ" cố định trượt trên lưới.
- (Để so sánh) Tổng tiền tố 2D như trong [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304).

### Ý tưởng và sơ đồ

Hình dạng đồng hồ cát với góc trên trái `(i, j)`:

```mermaid
flowchart TD
    subgraph T["Hàng i"]
        A["(i, j)"] --- B["(i, j+1)"] --- C["(i, j+2)"]
    end
    subgraph M["Hàng i+1"]
        D["(i+1, j+1)"]
    end
    subgraph Bt["Hàng i+2"]
        E["(i+2, j)"] --- F["(i+2, j+1)"] --- G["(i+2, j+2)"]
    end
    B --> D
    D --> F
```

Vòng duyệt các góc và cập nhật kết quả:

```mermaid
flowchart LR
    S["best = 0"] --> L["Với mỗi góc (i, j)<br/>i ≤ m − 3, j ≤ n − 3"]
    L --> SUM["s = 3 ô hàng i<br/>+ ô giữa hàng i+1<br/>+ 3 ô hàng i+2"]
    SUM --> CMP{"s > best?"}
    CMP -- "Có" --> UP["best = s"] --> L
    CMP -- "Không" --> L
    L -- "Hết góc" --> R(["Trả về best"])
```

Ví dụ lưới 3 × 3 chứa 1..9 chỉ có đúng một đồng hồ cát: `1 + 2 + 3 + 5 + 7 + 8 + 9 = 35`.

### Các bước giải

1. Gán `best = 0`.
2. Với mỗi `i` từ 0 đến `m − 3`, mỗi `j` từ 0 đến `n − 3`: tính tổng 7 ô.
3. Cập nhật `best` nếu tổng lớn hơn.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(m · n): mỗi góc tốn 7 phép cộng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi hình cần xét có **kích thước cố định nhỏ**, liệt kê trực tiếp thường là lời giải tối ưu; đừng vội dùng cấu trúc phức tạp.
- Xác định ứng viên bằng **một điểm neo** (ở đây là góc trên trái) giúp giới hạn vòng lặp rõ ràng và tránh lỗi tràn biên.
- Cẩn thận biên: vòng lặp dừng ở `m − 3` và `n − 3` (bao gồm), không phải `m − 1`.

### Bài nâng cao gợi ý

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tổng tiền tố 2D, công cụ cần khi khung tùy ý.
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314): tổng của khối (2k+1) × (2k+1) quanh mỗi ô, nơi tổng tiền tố thực sự có lợi.
- [221. Maximal Square](10-quy-hoach-dong.md#p0221): khung không cố định kích thước, phải dùng quy hoạch động.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314) (Array, Matrix, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Matrix, Prefix Sum)

---

## <a id="p2432"></a>2432. The Employee That Worked on the Longest Task

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/the-employee-that-worked-on-the-longest-task/) · [Lời giải 4 ngôn ngữ](../../easy/2432-the-employee-that-worked-on-the-longest-task/) · **[▶ Xem hoạt hình](../../easy/2432-the-employee-that-worked-on-the-longest-task/animation.html)**

### Bài toán hỏi gì

Các công việc được làm nối tiếp nhau, bắt đầu từ thời điểm 0. Mỗi bản ghi cho biết ai làm việc đó và thời điểm việc đó kết thúc. Tìm nhân viên làm **một** việc lâu nhất; nếu hòa thì chọn mã nhân viên nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `hardestWorker(n: int, logs: int[][]) → int`

```text
n = 10, logs = [[0, 3], [2, 5], [0, 9], [1, 15]]
→ 1

n = 26, logs = [[1, 1], [3, 7], [2, 12], [7, 17]]
→ 3

n = 2, logs = [[0, 10], [1, 20]]
→ 0
```

### Giải thích ví dụ

Bốn việc kéo dài lần lượt `3`, `5 - 3 = 2`, `9 - 5 = 4` và `15 - 9 = 6`. Việc lâu nhất là việc cuối, do nhân viên 1 làm. Nhân viên 0 có hai việc nhưng chỉ xét từng việc riêng nên lâu nhất là 4.

### Giới hạn

- `2 ≤ n ≤ 500`
- `1 ≤ logs.length ≤ 500`
- `logs[i].length = 2`
- `0 ≤ id_i ≤ n - 1`
- `1 ≤ leaveTime_i ≤ 500`
- `id_i ≠ id_i+1`
- `leaveTime_i` được sắp xếp tăng nghiêm ngặt

### Cách nghĩ

- **Dữ liệu cho thời điểm kết thúc, không cho thời lượng.** Câu hỏi đầu tiên là: việc thứ `i` bắt đầu khi nào? Vì các việc nối tiếp liền nhau, nó bắt đầu đúng lúc việc trước kết thúc. Vậy thời lượng = `leave_i − leave_{i−1}`, với việc đầu tiên thì "kết thúc trước đó" là 0.
- Đây chính là phép **lấy hiệu các phần tử liền kề**, phép ngược của tổng tiền tố: các thời điểm kết thúc là tổng dồn của thời lượng.
- Sau khi có thời lượng, chỉ cần một lần duyệt giữ **cặp (thời lượng tốt nhất, mã nhân viên)**. Chú ý: so sánh "lâu nhất" là trên **từng việc**, không cộng dồn theo nhân viên. Một người làm nhiều việc ngắn vẫn có thể thua người làm một việc dài.
- Tham số `n` (số nhân viên) không cần dùng.

### Kiến thức cần có trước

- Duyệt mảng, giữ giá trị lớn nhất đang có.
- Xử lý tiêu chí phụ khi hòa (tie-break).
- Quan hệ giữa tổng dồn và hiệu liền kề.

### Ý tưởng và sơ đồ

Ví dụ `logs = [[0, 3], [2, 5], [0, 9], [1, 15]]`:

```mermaid
flowchart LR
    T0(["t = 0"]) -- "NV 0: 3" --> T3(["t = 3"])
    T3 -- "NV 2: 2" --> T5(["t = 5"])
    T5 -- "NV 0: 4" --> T9(["t = 9"])
    T9 -- "NV 1: 6" --> T15(["t = 15"])
```

Việc dài nhất là 6 đơn vị của nhân viên 1. Nhân viên 0 tổng cộng làm 7 đơn vị nhưng không có việc nào dài 6, nên không thắng.

Quy tắc cập nhật cho mỗi bản ghi:

```mermaid
flowchart TD
    A["len = leave − prev"] --> Q1{"len > bestLen?"}
    Q1 -- "Có" --> U["bestLen = len, bestId = id"]
    Q1 -- "Không" --> Q2{"len == bestLen và id < bestId?"}
    Q2 -- "Có" --> U
    Q2 -- "Không" --> K["Giữ nguyên"]
    U --> P["prev = leave"]
    K --> P
```

### Các bước giải

1. Đặt `prev = 0`, `bestLen = −1`, `bestId = −1`.
2. Với mỗi `[id, leave]`: tính `len = leave − prev`.
3. Nếu `len > bestLen`, hoặc bằng nhau mà `id < bestId`, cập nhật cặp tốt nhất.
4. Gán `prev = leave`. Hết danh sách thì trả về `bestId`.

### Độ phức tạp

- **Thời gian:** O(m) với `m` bản ghi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi dữ liệu là các **mốc thời gian liên tiếp**, độ dài từng đoạn là hiệu hai mốc liền kề; đừng quên mốc khởi đầu (ở đây là 0).
- Đọc kỹ đơn vị so sánh: "việc dài nhất" khác với "nhân viên làm nhiều nhất".
- Gộp điều kiện so sánh chính và tiêu chí phụ vào một biểu thức để tránh sót trường hợp hòa.

### Bài nâng cao gợi ý

- [495. Teemo Attacking](#p0495): cộng thời lượng các khoảng có thể chồng nhau.
- [1854. Maximum Population Year](18-mang-cong-don-va-cay-fenwick.md#p1854): từ mốc bắt đầu và kết thúc suy ra giá trị theo thời gian.
- [2409. Count Days Spent Together](05-toan-va-bit.md#p2409): tính độ dài phần giao của hai khoảng thời gian.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p2460"></a>2460. Apply Operations to an Array

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/apply-operations-to-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/2460-apply-operations-to-an-array/) · **[▶ Xem hoạt hình](../../easy/2460-apply-operations-to-an-array/animation.html)**

### Bài toán hỏi gì

Duyệt mảng từ trái sang phải; mỗi khi một phần tử bằng phần tử ngay sau nó thì nhân đôi phần tử đó và đặt phần tử sau thành 0. Các thao tác này làm tuần tự trên mảng đang thay đổi. Sau cùng, dồn mọi số 0 về cuối mảng nhưng giữ nguyên thứ tự các số khác 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `applyOperations(nums: int[]) → int[]`

```text
nums = [1, 2, 2, 1, 1, 0]
→ [1, 4, 2, 0, 0, 0]

nums = [0, 1]
→ [1, 0]

nums = [0, 0]
→ [0, 0]
```

### Giải thích ví dụ

Ở chỉ số 1, hai số 2 bằng nhau nên thành 4 và 0. Ở chỉ số 3, hai số 1 bằng nhau nên thành 2 và 0. Mảng lúc này là `[1, 4, 0, 2, 0, 0]`, dồn các số 0 về cuối được `[1, 4, 2, 0, 0, 0]`.

### Giới hạn

- `2 ≤ nums.length ≤ 2000`
- `0 ≤ nums[i] ≤ 1000`

### Cách nghĩ

- Đây là bài **mô phỏng**: chỉ cần làm đúng những gì mô tả, nhưng phải để ý hai chỗ dễ sai.
- **Thao tác tuần tự, tại chỗ:** khi so `a[i]` với `a[i + 1]`, ta phải dùng mảng **đã bị sửa** bởi bước trước. Ví dụ `[2, 2, 2]`: bước đầu cho `[4, 0, 2]`, bước sau so `0` với `2` nên không gộp. Nếu lỡ so trên mảng gốc ta sẽ gộp thêm một lần nữa và ra sai.
- **Dồn số 0 ổn định:** đây chính là bài [283. Move Zeroes](02-hai-con-tro.md#p0283). Dùng một con trỏ ghi `w`: mỗi số khác 0 được ghi vào vị trí `w` rồi tăng `w`; phần còn lại là 0. Không được sắp xếp, vì sắp xếp làm mất thứ tự.
- Có thể gộp hai lượt thành một (vừa gộp vừa ghi), nhưng tách hai lượt rõ ràng và ít lỗi hơn mà vẫn O(n).

### Kiến thức cần có trước

- Duyệt mảng với chỉ số và so sánh phần tử kề nhau.
- Kỹ thuật con trỏ ghi để lọc/dồn phần tử: [27. Remove Element](02-hai-con-tro.md#p0027), [283. Move Zeroes](02-hai-con-tro.md#p0283).

### Ý tưởng và sơ đồ

Ví dụ `[1, 2, 2, 1, 1, 0]`:

```mermaid
flowchart TD
    S["[1, 2, 2, 1, 1, 0]"] --> I1["i = 1: 2 = 2<br/>[1, 4, 0, 1, 1, 0]"]
    I1 --> I3["i = 3: 1 = 1<br/>[1, 4, 0, 2, 0, 0]"]
    I3 --> I4["i = 4: 0 = 0, nhân đôi 0 vẫn là 0<br/>mảng không đổi"]
    I4 --> C["Dồn số khác 0 lên đầu"]
    C --> R(["[1, 4, 2, 0, 0, 0]"])
```

Lượt dồn với con trỏ ghi:

```mermaid
flowchart LR
    X["Đọc a[r]"] --> Q{"a[r] ≠ 0?"}
    Q -- "Có" --> W["res[w] = a[r]<br/>w += 1"]
    Q -- "Không" --> N["Bỏ qua"]
    W --> X
    N --> X
```

### Các bước giải

1. Sao chép mảng thành `a` (để không sửa đầu vào).
2. Với `i` từ 0 đến `n − 2`: nếu `a[i] == a[i + 1]` thì `a[i] *= 2`, `a[i + 1] = 0`.
3. Tạo mảng kết quả toàn 0; ghi lần lượt các phần tử khác 0 của `a` vào đầu mảng.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(n) cho mảng kết quả (có thể làm O(1) nếu sửa tại chỗ).

### Sau bài này bạn nên biết

- Khi đề nói "các thao tác được áp dụng **tuần tự**", hãy mô phỏng **tại chỗ** để bước sau thấy kết quả của bước trước.
- Dồn phần tử ổn định bằng **con trỏ ghi** là mẫu hai con trỏ cơ bản, dùng lại rất nhiều.
- Kiểm tra các trường hợp "dây chuyền" như `[2, 2, 2, 2]` (ra `[4, 4, 0, 0]`) và `[3, 3, 3]` (ra `[6, 3, 0]`).

### Bài nâng cao gợi ý

- [283. Move Zeroes](02-hai-con-tro.md#p0283): phần dồn số 0 của bài này, làm tại chỗ.
- [1089. Duplicate Zeros](02-hai-con-tro.md#p1089): một bài mô phỏng tại chỗ khác, khó hơn vì phải ghi từ phải sang trái.
- [26. Remove Duplicates from Sorted Array](02-hai-con-tro.md#p0026): con trỏ ghi để loại phần tử trùng trong mảng đã sắp xếp.

### Bài liên quan (cùng tag)

- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Simulation, Two Pointers)
- [2105. Watering Plants II](02-hai-con-tro.md#p2105) (Array, Simulation, Two Pointers)
- [2109. Adding Spaces to a String](04-xu-ly-chuoi.md#p2109) (Array, Simulation, Two Pointers)
- [2149. Rearrange Array Elements by Sign](02-hai-con-tro.md#p2149) (Array, Simulation, Two Pointers)
- [2161. Partition Array According to Given Pivot](#p2161) (Array, Simulation, Two Pointers)
- [2462. Total Cost to Hire K Workers](17-sap-xep-heap-chia-de-tri.md#p2462) (Array, Simulation, Two Pointers)

---

## <a id="p2465"></a>2465. Number of Distinct Averages

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-distinct-averages/) · [Lời giải 4 ngôn ngữ](../../easy/2465-number-of-distinct-averages/) · **[▶ Xem hoạt hình](../../easy/2465-number-of-distinct-averages/animation.html)**

### Bài toán hỏi gì

Lặp lại việc rút ra số nhỏ nhất và số lớn nhất còn lại trong mảng, ghi lại trung bình cộng của hai số đó. Hỏi có bao nhiêu giá trị trung bình **khác nhau**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `distinctAverages(nums: int[]) → int`

```text
nums = [4, 1, 4, 0, 3, 5]
→ 2

nums = [1, 100]
→ 1

nums = [7, 7, 7, 7]
→ 1
```

### Giải thích ví dụ

Rút 0 và 5 được trung bình 2.5, rút 1 và 4 cũng được 2.5, rút 3 và 4 được 3.5. Có hai giá trị khác nhau là 2.5 và 3.5.

### Giới hạn

- `2 ≤ nums.length ≤ 100`
- `nums.length` là số chẵn
- `0 ≤ nums[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như đề: mỗi lượt tìm min và max (O(n)) rồi xóa khỏi mảng. Tổng O(n²): chạy được với n nhỏ nhưng làm thừa việc.
- **Quan sát 1:** sau khi **sắp xếp**, các lượt rút ra luôn là cặp `a[0]` với `a[n−1]`, rồi `a[1]` với `a[n−2]`, ... Hai con trỏ đi từ hai đầu vào giữa tái hiện toàn bộ quá trình mà không cần xóa gì.
- **Quan sát 2:** trung bình là `tổng / 2`, nên hai trung bình bằng nhau **khi và chỉ khi** hai tổng bằng nhau. Lưu tổng (số nguyên) vào tập hợp thay vì lưu số thực: tránh hẳn chuyện so sánh số thực.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Kỹ thuật hai con trỏ từ hai đầu, như [11. Container With Most Water](02-hai-con-tro.md#p0011) hay [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167).
- Tập hợp (set) để đếm giá trị khác nhau.

### Ý tưởng và sơ đồ

Với `nums = [4, 1, 4, 0, 3, 5]`, sau sắp xếp là `[0, 1, 3, 4, 4, 5]`:

```mermaid
flowchart LR
    A["i=0, j=5<br/>0 + 5 = 5"] --> B["i=1, j=4<br/>1 + 4 = 5"]
    B --> C["i=2, j=3<br/>3 + 4 = 7"]
    C --> R(["Tập tổng {5, 7}<br/>đáp án 2"])
```

```mermaid
flowchart TD
    S["Sắp xếp, i = 0, j = n − 1"] --> Q{"i < j?"}
    Q -- "Có" --> ADD["Thêm a[i] + a[j] vào tập<br/>i++, j--"] --> Q
    Q -- "Không" --> OUT(["Trả về kích thước tập"])
```

### Các bước giải

1. Sắp xếp mảng.
2. Đặt `i = 0`, `j = n − 1`; khi `i < j`, thêm `a[i] + a[j]` vào tập rồi dịch hai con trỏ vào trong.
3. Trả về số phần tử của tập.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; vòng quét chỉ O(n).
- **Bộ nhớ:** O(n) cho tập tổng (và bản sao đã sắp xếp).

### Sau bài này bạn nên biết

- "Lấy min và max lặp đi lặp lại" gần như luôn là tín hiệu: **sắp xếp rồi dùng hai con trỏ**.
- Khi phép so sánh chỉ phụ thuộc vào một đại lượng tỉ lệ (ở đây trung bình = tổng / 2), hãy so sánh đại lượng nguyên đó để tránh sai số dấu phẩy động.
- Đề đảm bảo `n` chẵn nên không có phần tử lẻ cuối cùng; nếu `n` lẻ, điều kiện `i < j` vẫn tự xử lý đúng.

### Bài nâng cao gợi ý

- [881. Boats to Save People](02-hai-con-tro.md#p0881): ghép người nhẹ nhất với nặng nhất bằng hai con trỏ sau khi sắp xếp.
- [1877. Minimize Maximum Pair Sum in Array](02-hai-con-tro.md#p1877): chứng minh vì sao ghép đầu với cuối là tối ưu.
- [2491. Divide Players Into Teams of Equal Skill](11-tham-lam.md#p2491): cũng ghép đầu với cuối, nhưng yêu cầu mọi tổng phải bằng nhau.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Hash Table, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Hash Table, Sorting, Two Pointers)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Hash Table, Sorting, Two Pointers)
- [923. 3Sum With Multiplicity](02-hai-con-tro.md#p0923) (Array, Hash Table, Sorting, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, Hash Table, Sorting, Two Pointers)

---

## <a id="p2482"></a>2482. Difference Between Ones and Zeros in Row and Column

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/difference-between-ones-and-zeros-in-row-and-column/) · [Lời giải 4 ngôn ngữ](../../medium/2482-difference-between-ones-and-zeros-in-row-and-column/) · **[▶ Xem hoạt hình](../../medium/2482-difference-between-ones-and-zeros-in-row-and-column/animation.html)**

### Bài toán hỏi gì

Cho ma trận nhị phân `m × n`. Với mỗi ô, tính (số chữ số 1 trên hàng của nó + số chữ số 1 trên cột của nó) trừ đi (số chữ số 0 trên hàng + số chữ số 0 trên cột), và trả về ma trận các giá trị đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `onesMinusZeros(grid: int[][]) → int[][]`

```text
grid = [[0, 1, 1], [1, 0, 1], [0, 0, 1]]
→ [[0, 0, 4], [0, 0, 4], [-2, -2, 2]]

grid = [[1, 1, 1], [1, 1, 1]]
→ [[5, 5, 5], [5, 5, 5]]

grid = [[0]]
→ [[-2]]
```

### Giải thích ví dụ

Ô `(0, 0)`: hàng 0 có hai số 1 và một số 0, cột 0 có một số 1 và hai số 0, nên giá trị là `2 + 1 - 1 - 2 = 0`. Ô `(0, 2)`: cột 2 toàn số 1, nên giá trị là `2 + 3 - 1 - 0 = 4`. Ô `(2, 0)`: hàng và cột đều có một số 1 và hai số 0, nên là `1 + 1 - 2 - 2 = -2`.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 10⁵`
- `1 ≤ m * n ≤ 10⁵`
- `grid[i][j]` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** với mỗi ô, đếm lại cả hàng và cả cột: mỗi ô tốn O(m + n), tổng O(m · n · (m + n)). Với ma trận 10⁵ ô, có thể lên tới hàng chục tỷ phép tính.
- **Quan sát then chốt:** giá trị của ô `(i, j)` không phụ thuộc vào chính ô đó, mà chỉ phụ thuộc vào **hai con số**: số 1 trên hàng `i` (gọi `r`) và số 1 trên cột `j` (gọi `c`). Mọi ô cùng hàng dùng chung `r`, mọi ô cùng cột dùng chung `c`.
- Số 0 cũng không cần đếm riêng: hàng có `n` ô nên có `n − r` số 0; cột có `m` ô nên có `m − c` số 0.
- Rút gọn: `r + c − (n − r) − (m − c) = 2r + 2c − m − n`. Vậy chỉ cần **đếm trước** số 1 của mỗi hàng và mỗi cột trong một lượt, sau đó mỗi ô là một phép tính O(1).

### Kiến thức cần có trước

- Duyệt ma trận hai chiều.
- Kỹ thuật **tiền xử lý**: tính một lần những đại lượng dùng chung, như trong [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073).

### Ý tưởng và sơ đồ

Ví dụ `grid = [[0,1,1],[1,0,1],[0,0,1]]` (m = n = 3): số 1 theo hàng là `[2, 2, 1]`, theo cột là `[1, 1, 3]`.

```mermaid
flowchart LR
    G["grid 3 × 3"] --> R["rowOnes = [2, 2, 1]"]
    G --> C["colOnes = [1, 1, 3]"]
    R --> F["diff[i][j] = 2·rowOnes[i] + 2·colOnes[j] − 6"]
    C --> F
    F --> O(["[[0, 0, 4],<br/>[0, 0, 4],<br/>[−2, −2, 2]]"])
```

Kiểm tra ô `(2, 0)`: hàng 2 có 1 số 1, cột 0 có 1 số 1, nên `2·1 + 2·1 − 6 = −2`. Đúng như đếm tay: 1 + 1 − 2 − 2 = −2.

```mermaid
flowchart TD
    A["Lượt 1: duyệt mọi ô"] --> B["rowOnes[i] += grid[i][j]<br/>colOnes[j] += grid[i][j]"]
    B --> C["Lượt 2: duyệt mọi ô"]
    C --> D(["diff[i][j] = 2·rowOnes[i] + 2·colOnes[j] − m − n"])
```

### Các bước giải

1. Tạo hai mảng `rowOnes` (dài m) và `colOnes` (dài n) toàn 0.
2. Duyệt mọi ô, cộng giá trị ô vào `rowOnes[i]` và `colOnes[j]`.
3. Tạo ma trận kết quả với `diff[i][j] = 2·rowOnes[i] + 2·colOnes[j] − m − n`.

### Độ phức tạp

- **Thời gian:** O(m · n), hai lượt duyệt ma trận.
- **Bộ nhớ:** O(m + n) ngoài ma trận kết quả.

### Sau bài này bạn nên biết

- Khi giá trị của một ô chỉ phụ thuộc vào **tổng của hàng và cột**, hãy tính trước các tổng đó thay vì đếm lại.
- Đại lượng "bù" (số 0 = độ dài − số 1) giúp bớt một lần đếm và rút gọn công thức.
- Viết công thức ra giấy và rút gọn trước khi code thường cho lời giải ngắn và ít lỗi hơn.

### Bài nâng cao gợi ý

- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): cũng dựa trên thông tin theo hàng và theo cột, với thử thách làm tại chỗ.
- [1582. Special Positions in a Binary Matrix](#p1582): đếm số 1 theo hàng và cột rồi kiểm tra từng ô, cùng mẫu tiền xử lý.
- [2133. Check if Every Row and Column Contains All Numbers](01-mang-va-bang-bam.md#p2133): duyệt và tổng hợp thông tin theo hàng và cột.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p2580"></a>2580. Count Ways to Group Overlapping Ranges

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-ways-to-group-overlapping-ranges/) · [Lời giải 4 ngôn ngữ](../../medium/2580-count-ways-to-group-overlapping-ranges/) · **[▶ Xem hoạt hình](../../medium/2580-count-ways-to-group-overlapping-ranges/animation.html)**

### Bài toán hỏi gì

Cho danh sách các đoạn số nguyên (tính cả hai đầu mút). Cần chia chúng vào hai nhóm (nhóm nào cũng có thể rỗng) sao cho hai đoạn có điểm chung luôn nằm cùng nhóm. Đếm số cách chia, lấy dư cho 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countWays(ranges: int[][]) → int`

```text
ranges = [[6, 10], [5, 15]]
→ 2

ranges = [[1, 3], [10, 20], [2, 5], [4, 8]]
→ 4

ranges = [[0, 0]]
→ 2
```

### Giải thích ví dụ

Hai đoạn `[6, 10]` và `[5, 15]` có điểm chung (ví dụ số 6) nên phải ở cùng nhóm. Cả hai cùng vào nhóm 1 hoặc cùng vào nhóm 2, tức 2 cách.

### Giới hạn

- `1 ≤ ranges.length ≤ 10⁵`
- `ranges[i].length = 2`
- `0 ≤ start_i ≤ end_i ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách gán `2^n` rồi kiểm tra từng cặp đoạn: hoàn toàn bất khả thi với `n` tới 10^5.
- **Đặt câu hỏi đúng:** ràng buộc "chồng nhau thì cùng nhóm" có tính **bắc cầu**. Nếu A chồng B và B chồng C thì A, B, C phải cùng nhóm, kể cả khi A và C không chạm nhau. Vậy các đoạn kết thành những **khối liên thông**.
- Hai khối khác nhau không có đoạn nào chồng nhau, nên mỗi khối được chọn nhóm **độc lập**: 2 lựa chọn cho mỗi khối. Đáp án là `2^(số khối)`.
- Câu hỏi còn lại chỉ là: có bao nhiêu khối? Đây chính là bài **gộp đoạn** [56. Merge Intervals](#p0056): sắp theo điểm đầu, duy trì điểm cuối xa nhất `reach`. Đoạn nào bắt đầu sau `reach` thì mở một khối mới.
- Đề tính cả hai đầu mút, nên `[1, 3]` và `[3, 5]` **có** chồng nhau (chung số 3). So sánh phải là `start > reach`, không phải `>=`.

### Kiến thức cần có trước

- Sắp xếp và quét đoạn, như trong [56. Merge Intervals](#p0056).
- Nguyên lý nhân: các lựa chọn độc lập thì nhân số cách với nhau.
- Phép nhân lấy dư.

### Ý tưởng và sơ đồ

Ví dụ `[[1,3],[10,20],[2,5],[4,8]]` sau khi sắp xếp: `[1,3], [2,5], [4,8], [10,20]`.

```mermaid
flowchart LR
    A["[1,3]<br/>1 > -1: khối mới<br/>ways = 2, reach = 3"] --> B["[2,5]<br/>2 ≤ 3: cùng khối<br/>reach = 5"]
    B --> C["[4,8]<br/>4 ≤ 5: cùng khối<br/>reach = 8"]
    C --> D["[10,20]<br/>10 > 8: khối mới<br/>ways = 4"]
    D --> R(["2 khối → 2² = 4 cách"])
```

Quyết định tại mỗi đoạn rất đơn giản:

```mermaid
flowchart TD
    X["Xét đoạn [start, end] theo thứ tự start tăng"] --> Q{"start > reach?"}
    Q -- "Có" --> N["Khối mới: ways = ways · 2 mod M"]
    Q -- "Không" --> S["Nối vào khối hiện tại"]
    N --> U["reach = max(reach, end)"]
    S --> U
    U --> X
```

### Các bước giải

1. Sắp xếp các đoạn theo điểm đầu.
2. Đặt `ways = 1`, `reach = -1`.
3. Với mỗi đoạn: nếu `start > reach` thì nhân đôi `ways` (lấy dư). Sau đó `reach = max(reach, end)`.
4. Trả về `ways`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần quét O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Ràng buộc "phải đi cùng nhau" có tính bắc cầu thì hãy nghĩ tới **thành phần liên thông**; với đoạn trên trục số, thành phần liên thông chính là kết quả của gộp đoạn.
- Khi các khối độc lập, đáp án đếm thường có dạng **tích**, ở đây là lũy thừa của 2.
- Cẩn thận với đầu mút: đoạn đóng thì chạm nhau ở một điểm vẫn tính là chồng.
- Không cần tính `2^k` bằng hàm lũy thừa riêng: nhân đôi dần trong lúc quét là đủ và không tràn số.

### Bài nâng cao gợi ý

- [56. Merge Intervals](#p0056): bài gộp đoạn gốc, nền tảng của cách đếm khối ở đây.
- [2406. Divide Intervals Into Minimum Number of Groups](17-sap-xep-heap-chia-de-tri.md#p2406): ngược lại, các đoạn chồng nhau phải **khác** nhóm; cần đếm độ chồng lớn nhất.
- [2963. Count the Number of Good Partitions](05-toan-va-bit.md#p2963): cùng ý tưởng "đếm khối rồi lấy lũy thừa của 2", nhưng khối sinh ra từ vị trí xuất hiện đầu và cuối của mỗi giá trị.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](#p0056) (Array, Sorting)

---

## <a id="p2660"></a>2660. Determine the Winner of a Bowling Game

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/determine-the-winner-of-a-bowling-game/) · [Lời giải 4 ngôn ngữ](../../easy/2660-determine-the-winner-of-a-bowling-game/) · **[▶ Xem hoạt hình](../../easy/2660-determine-the-winner-of-a-bowling-game/animation.html)**

### Bài toán hỏi gì

Hai người chơi bowling, mỗi người có danh sách số ki đổ ở từng lượt. Một lượt được tính gấp đôi nếu một trong hai lượt ngay trước đó của chính người đó đổ đủ 10 ki. So tổng điểm: trả về 1 hoặc 2 cho người cao hơn, 0 nếu hòa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isWinner(player1: int[], player2: int[]) → int`

```text
player1 = [4, 10, 7, 9], player2 = [6, 5, 2, 3]
→ 1

player1 = [3, 5, 7, 6], player2 = [8, 10, 10, 2]
→ 2

player1 = [2, 3], player2 = [4, 1]
→ 0
```

### Giải thích ví dụ

Người thứ nhất đổ 10 ki ở lượt 2 nên hai lượt sau được gấp đôi: `4 + 10 + 2·7 + 2·9 = 46`. Người thứ hai không có lượt nào đủ 10 ki, được `6 + 5 + 2 + 3 = 16`. Vì `46 > 16` nên trả về 1.

### Giới hạn

- `n = player1.length = player2.length`
- `1 ≤ n ≤ 1000`
- `0 ≤ player1[i], player2[i] ≤ 10`

### Cách nghĩ

- Đây là bài **mô phỏng thuần**: không có mẹo, chỉ cần cài đúng luật.
- Điểm dễ sai: luật nhìn lại **hai** lượt trước, không chỉ một; và phải kiểm tra chỉ số không âm ở các lượt đầu.
- Viết một hàm `score` dùng chung cho cả hai người, tránh lặp code và lặp lỗi.
- Có thể thay việc nhìn lại bằng một biến đếm "còn bao nhiêu lượt được nhân đôi" (đặt về 2 sau mỗi lượt đổ 10), nhưng nhìn lại trực tiếp hai ô trước dễ đọc hơn.

### Kiến thức cần có trước

- Duyệt mảng với điều kiện biên ở chỉ số `i - 1`, `i - 2`.
- Viết hàm phụ để tái sử dụng.

### Ý tưởng và sơ đồ

Ví dụ người chơi 1: `[4, 10, 7, 9]`.

```mermaid
flowchart LR
    A["i = 0: 4<br/>không có lượt trước<br/>tổng 4"] --> B["i = 1: 10<br/>lượt trước 4<br/>tổng 14"]
    B --> C["i = 2: 7<br/>lượt trước là 10 → x2<br/>tổng 28"]
    C --> D["i = 3: 9<br/>hai lượt trước có 10 → x2<br/>tổng 46"]
```

Người chơi 2 `[6, 5, 2, 3]` được 16 điểm, nên người 1 thắng.

```mermaid
flowchart TD
    X["Lượt i, số ki x"] --> Q{"p[i-1] == 10 hoặc p[i-2] == 10?"}
    Q -- "Có" --> D2["total += 2x"]
    Q -- "Không" --> D1["total += x"]
```

### Các bước giải

1. Hàm `score(p)`: duyệt từng lượt, nhân đôi khi một trong hai lượt trước (nếu tồn tại) bằng 10.
2. Tính `a = score(player1)`, `b = score(player2)`.
3. Trả về 1 nếu `a > b`, 2 nếu `b > a`, ngược lại 0.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài mô phỏng: đọc kỹ luật, liệt kê các trường hợp biên (lượt đầu, lượt thứ hai) trước khi code.
- Luật "phụ thuộc k bước trước" có thể cài bằng nhìn lại trực tiếp hoặc bằng một bộ đếm trạng thái.
- Tách hàm tính điểm giúp tránh sai khác giữa hai người chơi.

### Bài nâng cao gợi ý

- [682. Baseball Game](07-ngan-xep.md#p0682): tính điểm theo luật phụ thuộc các lượt trước, dùng ngăn xếp.
- [495. Teemo Attacking](#p0495): mỗi sự kiện có hiệu lực trong một cửa sổ thời gian, phải xử lý chồng lấn.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [495. Teemo Attacking](#p0495) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)

---

## <a id="p2717"></a>2717. Semi-Ordered Permutation

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/semi-ordered-permutation/) · [Lời giải 4 ngôn ngữ](../../easy/2717-semi-ordered-permutation/) · **[▶ Xem hoạt hình](../../easy/2717-semi-ordered-permutation/animation.html)**

### Bài toán hỏi gì

Cho một hoán vị của `1..n`. Chỉ được đổi chỗ hai phần tử kề nhau. Hỏi cần ít nhất bao nhiêu lần đổi để số 1 đứng đầu và số `n` đứng cuối (các số còn lại ở đâu cũng được).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `semiOrderedPermutation(nums: int[]) → int`

```text
nums = [2, 1, 4, 3]
→ 2

nums = [2, 4, 1, 3]
→ 3

nums = [1, 3, 4, 2, 5]
→ 0
```

### Giải thích ví dụ

Đổi chỗ `2` và `1` để số 1 lên đầu, rồi đổi chỗ `4` và `3` để số 4 xuống cuối, được `[1, 2, 3, 4]` sau 2 lần. Hai việc nằm ở hai cặp riêng biệt nên một lần đổi không đủ.

### Giới hạn

- `2 ≤ nums.length = n ≤ 50`
- `1 ≤ nums[i] ≤ 50`
- `nums` là một hoán vị của các số nguyên từ `1` đến `n`

### Cách nghĩ

- **Ngây thơ:** mô phỏng: kéo số 1 về đầu từng bước, rồi kéo số `n` về cuối, đếm số bước. Cách này đúng và O(n), nhưng ta có thể tính thẳng bằng công thức.
- **Quan sát 1:** mỗi lần đổi chỗ kề nhau chỉ dịch một phần tử đi một ô. Số 1 ở chỉ số `i` cần ít nhất `i` bước sang trái; số `n` ở chỉ số `j` cần ít nhất `n - 1 - j` bước sang phải.
- **Quan sát 2:** hai hành trình này có dùng chung bước nào không? Chỉ khi số `n` đứng **trước** số 1 (`j < i`). Khi đó trên đường đi, hai số sẽ đứng cạnh nhau và **một** lần đổi chỗ đưa số 1 sang trái đồng thời đưa số `n` sang phải. Ta tiết kiệm đúng một bước.
- Nếu `i < j`, hai số đi theo hai hướng xa nhau, không bao giờ gặp, nên không có bước chung.

### Kiến thức cần có trước

- Tìm chỉ số của một giá trị trong mảng.
- Hiểu rằng một lần đổi chỗ kề nhau dịch mỗi phần tử tối đa một ô.

### Ý tưởng và sơ đồ

Ví dụ `[2, 4, 1, 3]` (n = 4): số 1 ở chỉ số 2, số 4 ở chỉ số 1, tức `n` đứng trước 1.

```mermaid
flowchart LR
    A["[2, 4, 1, 3]"] -- "đổi 4 và 1<br/>(bước chung)" --> B["[2, 1, 4, 3]"]
    B -- "đổi 2 và 1" --> C["[1, 2, 4, 3]"]
    C -- "đổi 4 và 3" --> D(["[1, 2, 3, 4]<br/>3 bước"])
```

Công thức: `i + (n - 1 - j) = 2 + 2 = 4`, trừ 1 vì `i > j`, được 3.

```mermaid
flowchart TD
    S["i = vị trí của 1<br/>j = vị trí của n"] --> M["moves = i + (n - 1 - j)"]
    M --> Q{"i lớn hơn j?"}
    Q -- "Có" --> D["moves giảm 1<br/>(hai số đi qua nhau)"]
    Q -- "Không" --> R(["Trả về moves"])
    D --> R
```

### Các bước giải

1. Tìm `i` là chỉ số của 1 và `j` là chỉ số của `n`.
2. Tính `moves = i + (n - 1 - j)`.
3. Nếu `i > j`, trừ đi 1.
4. Trả về `moves`.

### Độ phức tạp

- **Thời gian:** O(n) để tìm hai vị trí.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Số lần đổi chỗ kề nhau tối thiểu để đưa một phần tử về vị trí đích bằng khoảng cách giữa hai vị trí.
- Khi hai phần tử di chuyển ngược chiều và phải đi qua nhau, một lần đổi chỗ phục vụ cả hai: hãy trừ phần trùng lặp.
- Tổng quát hơn, số lần đổi chỗ kề nhau để sắp xếp cả mảng bằng **số cặp nghịch thế**.

### Bài nâng cao gợi ý

- [1536. Minimum Swaps to Arrange a Binary Grid](11-tham-lam.md#p1536): đổi chỗ các hàng kề nhau, tham lam chọn hàng gần nhất thỏa điều kiện rồi kéo lên.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): đếm nghịch thế, nền tảng để tính số lần đổi chỗ kề nhau khi sắp xếp toàn bộ.
- [75. Sort Colors](02-hai-con-tro.md#p0075): sắp xếp ba giá trị tại chỗ bằng ba con trỏ, một bài luyện tư duy di chuyển phần tử.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [495. Teemo Attacking](#p0495) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)

---

## <a id="p2739"></a>2739. Total Distance Traveled

**Độ khó:** Dễ · **Tag:** Math, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/total-distance-traveled/) · [Lời giải 4 ngôn ngữ](../../easy/2739-total-distance-traveled/) · **[▶ Xem hoạt hình](../../easy/2739-total-distance-traveled/animation.html)**

### Bài toán hỏi gì

Một xe tải đi 10 km cho mỗi lít trong bình chính. Cứ mỗi lần bình chính dùng hết đúng 5 lít, nếu bình phụ còn nhiên liệu thì 1 lít được chuyển sang bình chính. Tính quãng đường tối đa xe đi được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `distanceTraveled(mainTank: int, additionalTank: int) → int`

```text
mainTank = 5, additionalTank = 10
→ 60

mainTank = 1, additionalTank = 2
→ 10

mainTank = 4, additionalTank = 100
→ 40
```

### Giải thích ví dụ

Dùng hết 5 lít trong bình chính đi được 50 km, lúc đó 1 lít từ bình phụ được chuyển sang. Lít này đi thêm 10 km rồi bình chính cạn, chưa dùng đủ 5 lít nữa nên không được chuyển thêm. Tổng là 60 km.

### Giới hạn

- `1 ≤ mainTank, additionalTank ≤ 100`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng lít một, đếm số lít đã dùng và chuyển nhiên liệu đúng lúc. Được, nhưng dễ nhầm điều kiện "đúng 5 lít".
- **Gom theo khối 5 lít:** sự kiện thú vị chỉ xảy ra sau mỗi 5 lít. Vậy mỗi vòng: nếu bình chính còn ít nhất 5 lít, đốt 5 lít (đi 50 km) rồi nạp thêm 1 lít nếu bình phụ còn.
- Khi bình chính còn dưới 5 lít, không bao giờ có thêm lần chuyển nào nữa, phần còn lại đổi thẳng ra km.
- (Cũng có công thức đóng: số lần chuyển là `min(additionalTank, (mainTank - 1) / 4)`, nhưng vòng lặp rõ ràng hơn và đủ nhanh.)

### Kiến thức cần có trước

- Mô phỏng theo sự kiện thay vì theo từng đơn vị nhỏ nhất.
- Phép chia nguyên, nếu muốn suy ra công thức đóng.

### Ý tưởng và sơ đồ

Ví dụ `mainTank = 9`, `additionalTank = 2`:

```mermaid
flowchart LR
    A["main 9, phụ 2"] -- "đốt 5, +50 km<br/>chuyển 1" --> B["main 5, phụ 1<br/>50 km"]
    B -- "đốt 5, +50 km<br/>chuyển 1" --> C["main 1, phụ 0<br/>100 km"]
    C -- "còn 1 lít" --> D(["100 + 10 = 110 km"])
```

```mermaid
flowchart TD
    S["Bắt đầu"] --> Q{"mainTank ≥ 5?"}
    Q -- "Có" --> B["mainTank -= 5; quãng đường += 50"] --> P{"additionalTank > 0?"}
    P -- "Có" --> T["additionalTank -= 1; mainTank += 1"] --> Q
    P -- "Không" --> Q
    Q -- "Không" --> R(["Trả về quãng đường + mainTank · 10"])
```

### Các bước giải

1. Trong khi `mainTank ≥ 5`: trừ 5 lít, cộng 50 km; nếu bình phụ còn thì chuyển 1 lít.
2. Cộng `mainTank * 10` cho phần còn lại và trả về.

### Độ phức tạp

- **Thời gian:** O(mainTank), mỗi vòng bình chính giảm ít nhất 4 lít.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mô phỏng theo **khối sự kiện** gọn và ít lỗi hơn mô phỏng từng bước nhỏ.
- Bẫy hay gặp: lít vừa được chuyển sang cũng tính vào lần đếm 5 lít tiếp theo.
- Với ràng buộc lớn hơn, hãy rút ra công thức đóng từ vòng lặp.

### Bài nâng cao gợi ý

- [1518. Water Bottles](01-mang-va-bang-bam.md#p1518): cùng dạng "dùng hết thì đổi lấy thêm", có công thức đóng tương tự.
- [2335. Minimum Amount of Time to Fill Cups](11-tham-lam.md#p2335): mô phỏng tham lam rồi rút ra công thức.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation)
- [258. Add Digits](05-toan-va-bit.md#p0258) (Math, Simulation)
- [412. Fizz Buzz](#p0412) (Math, Simulation)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Math, Simulation)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Math, Simulation)

---

## <a id="p2906"></a>2906. Construct Product Matrix

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-product-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/2906-construct-product-matrix/) · **[▶ Xem hoạt hình](../../medium/2906-construct-product-matrix/animation.html)**

### Bài toán hỏi gì

Cho một ma trận số nguyên, dựng ma trận cùng kích thước mà mỗi ô chứa **tích của tất cả các ô còn lại**, lấy modulo 12345.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `constructProductMatrix(grid: int[][]) → int[][]`

```text
grid = [[1, 2], [3, 4]]
→ [[24, 12], [8, 6]]

grid = [[12345], [2], [1]]
→ [[2], [0], [0]]

grid = [[7]]
→ [[1]]
```

### Giải thích ví dụ

Ô đầu là tích ba ô còn lại `2 · 3 · 4 = 24`, các ô tiếp theo là `1 · 3 · 4 = 12`, `1 · 2 · 4 = 8` và `1 · 2 · 3 = 6`. Ở ví dụ thứ hai, hai ô sau có tích chứa thừa số 12345 nên lấy modulo ra 0.

### Giới hạn

- `1 ≤ n = grid.length ≤ 10⁵`
- `1 ≤ m = grid[i].length ≤ 10⁵`
- `2 ≤ n * m ≤ 10⁵` (ví dụ thứ ba dùng ma trận một ô để thử trường hợp biên)
- `1 ≤ grid[i][j] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** mỗi ô nhân lại toàn bộ các ô khác: O((n·m)²), quá chậm khi có tới 10⁵ ô.
- **Ý tưởng chia:** tính tích toàn bộ rồi chia cho ô hiện tại. Nhưng ta làm việc modulo 12345 = 3 · 5 · 823, **không phải số nguyên tố**: nhiều số không có nghịch đảo, và tích có thể bằng 0 modulo 12345 dù ô đang xét không chia hết. Phép chia bị loại.
- **Câu hỏi đúng:** "tích mọi ô trừ ô này" = (tích các ô **đứng trước** nó) × (tích các ô **đứng sau** nó). Đây đúng là bài [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238), chỉ khác là phải nhìn ma trận như **một dãy phẳng** theo thứ tự hàng.
- Hai lượt quét: lượt ngược lưu tích hậu tố vào ô kết quả, lượt xuôi nhân thêm tích tiền tố. Chỉ dùng phép nhân, nên modulo bất kỳ đều an toàn.

### Kiến thức cần có trước

- Tích tiền tố / hậu tố, [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238).
- Duỗi ma trận thành mảng một chiều: ô `(i, j)` ứng với chỉ số `i·m + j`.
- Tính chất modulo: `(a·b) mod M = ((a mod M)·(b mod M)) mod M`; phép chia modulo chỉ dùng được khi có nghịch đảo.

### Ý tưởng và sơ đồ

Với `grid = [[1, 2], [3, 4]]`, dãy phẳng là `1, 2, 3, 4`:

```mermaid
flowchart LR
    subgraph BW["Lượt ngược: hậu tố"]
    S4["ô 4: suffix=1"] --> S3["ô 3: suffix=4"] --> S2["ô 2: suffix=12"] --> S1["ô 1: suffix=24"]
    end
    subgraph FW["Lượt xuôi: nhân tiền tố"]
    P1["ô 1: 24·1=24"] --> P2["ô 2: 12·1=12"] --> P3["ô 3: 4·2=8"] --> P4["ô 4: 1·6=6"]
    end
    S1 --> P1
```

Kết quả `[[24, 12], [8, 6]]`.

Vì sao không chia được:

```mermaid
flowchart TD
    A["Tích toàn bộ mod 12345"] --> Q{"12345 nguyên tố?"}
    Q -- "Không: 3·5·823" --> B["Không có nghịch đảo cho bội của 3, 5, 823"]
    B --> C["Dùng tiền tố × hậu tố, chỉ cần phép nhân"]
```

### Các bước giải

1. Duyệt các ô từ cuối lên đầu (theo thứ tự hàng), giữ `suffix = 1`: ghi `suffix` vào ô kết quả, rồi `suffix = suffix · grid[i][j] mod 12345`.
2. Duyệt các ô từ đầu đến cuối, giữ `prefix = 1`: `ans[i][j] = ans[i][j] · prefix mod 12345`, rồi cập nhật `prefix`.
3. Trả về ma trận kết quả.

### Độ phức tạp

- **Thời gian:** O(n·m), hai lượt quét.
- **Bộ nhớ:** O(1) ngoài ma trận kết quả.

### Sau bài này bạn nên biết

- "Mọi phần tử trừ chính nó" là tín hiệu của **tiền tố × hậu tố**, nhất là khi phép ngược (chia) không an toàn.
- Một ma trận có thể xử lý như mảng phẳng khi bài toán không quan tâm cấu trúc hàng/cột.
- Giá trị ô có thể tới 10⁹: lấy modulo **trước** khi nhân để tích trung gian nằm trong giới hạn (12344² nhỏ, an toàn cả trong JS).

### Bài nâng cao gợi ý

- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): bản một chiều của đúng kỹ thuật này.
- [1352. Product of the Last K Numbers](15-thiet-ke-cau-truc-du-lieu.md#p1352): tích tiền tố với xử lý số 0, thay cho phép chia.
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314): tổng tiền tố hai chiều trên ma trận.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314) (Array, Matrix, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Matrix, Prefix Sum)

---

## <a id="p3402"></a>3402. Minimum Operations to Make Columns Strictly Increasing

**Độ khó:** Dễ · **Tag:** Array, Greedy, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-columns-strictly-increasing/) · [Lời giải 4 ngôn ngữ](../../easy/3402-minimum-operations-to-make-columns-strictly-increasing/) · **[▶ Xem hoạt hình](../../easy/3402-minimum-operations-to-make-columns-strictly-increasing/animation.html)**

### Bài toán hỏi gì

Cho một lưới số nguyên không âm. Mỗi thao tác tăng một ô lên 1 đơn vị. Cần ít nhất bao nhiêu thao tác để mọi cột đều **tăng ngặt** khi đọc từ trên xuống dưới?

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumOperations(grid: int[][]) → int`

```text
grid = [[3, 2], [1, 3], [3, 4], [0, 1]]
→ 15

grid = [[3, 2, 1], [2, 1, 0], [1, 2, 3]]
→ 12

grid = [[5, 7, 9]]
→ 0
```

### Giải thích ví dụ

Cột đầu 3, 1, 3, 0 phải thành 3, 4, 5, 6, cần thêm `3 + 2 + 6 = 11`. Cột sau 2, 3, 4, 1 chỉ cần nâng số cuối lên 5, thêm 4. Tổng là `11 + 4 = 15`.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 50`
- `0 ≤ grid[i][j] < 2500`

### Cách nghĩ

- **Quan sát 1:** thao tác chỉ đụng đến một ô, và điều kiện chỉ nói về từng cột. Vậy các cột **độc lập**: tổng chi phí là tổng chi phí từng cột.
- **Quan sát 2:** ta chỉ được **tăng**, không được giảm. Ô trên cùng không có ràng buộc nào phía trên nên giữ nguyên là tốt nhất (tăng nó chỉ làm khó các ô bên dưới).
- **Tham lam từ trên xuống:** khi đến ô thứ `r`, ô phía trên đã có giá trị cuối cùng `prev`. Ô này phải đạt ít nhất `prev + 1`, và không thể nhỏ hơn giá trị hiện có của nó. Vậy giá trị nhỏ nhất hợp lệ là `max(ô, prev + 1)`.
- Vì sao chọn giá trị **nhỏ nhất** là tối ưu? Nó vừa tốn ít thao tác nhất cho ô hiện tại, vừa đặt ra "ngưỡng" thấp nhất cho ô kế tiếp. Không có lý do gì để tăng thêm.

### Kiến thức cần có trước

- Duyệt mảng hai chiều theo cột.
- Tư duy tham lam đơn giản: "đáp ứng ràng buộc với chi phí nhỏ nhất ở từng bước".
- Bài tương tự một chiều: [1827. Minimum Operations to Make the Array Increasing](11-tham-lam.md#p1827).

### Ý tưởng và sơ đồ

Xét cột `[3, 1, 3, 0]`:

```mermaid
flowchart LR
    A["ô 0 = 3<br/>giữ nguyên, prev = 3"] --> B["ô 1 = 1<br/>cần ≥ 4<br/>+3, prev = 4"]
    B --> C["ô 2 = 3<br/>cần ≥ 5<br/>+2, prev = 5"]
    C --> D["ô 3 = 0<br/>cần ≥ 6<br/>+6, prev = 6"]
    D --> R(["Cột này tốn 11"])
```

Quyết định tại mỗi ô:

```mermaid
flowchart TD
    X["Ô có giá trị v, ô trên đã thành prev"] --> Q{"v > prev ?"}
    Q -- "Có" --> K["Giữ nguyên, prev = v"]
    Q -- "Không" --> U["Tăng lên prev + 1<br/>tốn prev + 1 - v"]
    U --> P["prev = prev + 1"]
```

### Các bước giải

1. Với mỗi cột, đặt `prev` bằng giá trị ô trên cùng.
2. Với mỗi ô bên dưới: `need = max(ô, prev + 1)`, cộng `need - ô` vào đáp án, gán `prev = need`.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô xét đúng một lần.
- **Bộ nhớ:** O(1), không sửa lưới gốc.

### Sau bài này bạn nên biết

- Khi ràng buộc chỉ liên quan từng cột (hoặc từng hàng), hãy **tách bài toán** thành các phần độc lập.
- Mẫu "chỉ được tăng, cần dãy tăng ngặt": giữ phần tử đầu, mỗi phần tử sau nâng lên `max(chính nó, trước + 1)`.
- Lưu ý dùng giá trị **sau khi đã tăng** của ô trên, không phải giá trị gốc.

### Bài nâng cao gợi ý

- [1827. Minimum Operations to Make the Array Increasing](11-tham-lam.md#p1827): đúng phiên bản một chiều của bài này.
- [945. Minimum Increment to Make Array Unique](11-tham-lam.md#p0945): cũng chỉ được tăng, nhưng được tự do sắp xếp trước.
- [2366. Minimum Replacements to Sort the Array](11-tham-lam.md#p2366): biến thể khó hơn, phải tách phần tử thay vì tăng, xử lý từ phải sang trái.

### Bài liên quan (cùng tag)

- [807. Max Increase to Keep City Skyline](#p0807) (Array, Greedy, Matrix)
- [861. Score After Flipping Matrix](11-tham-lam.md#p0861) (Array, Greedy, Matrix)
- [1253. Reconstruct a 2-Row Binary Matrix](11-tham-lam.md#p1253) (Array, Greedy, Matrix)
- [1536. Minimum Swaps to Arrange a Binary Grid](11-tham-lam.md#p1536) (Array, Greedy, Matrix)
- [1605. Find Valid Matrix Given Row and Column Sums](11-tham-lam.md#p1605) (Array, Greedy, Matrix)
- [1727. Largest Submatrix With Rearrangements](#p1727) (Array, Greedy, Matrix)

---

## <a id="p3417"></a>3417. Zigzag Grid Traversal With Skip

**Độ khó:** Dễ · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/zigzag-grid-traversal-with-skip/) · [Lời giải 4 ngôn ngữ](../../easy/3417-zigzag-grid-traversal-with-skip/) · **[▶ Xem hoạt hình](../../easy/3417-zigzag-grid-traversal-with-skip/animation.html)**

### Bài toán hỏi gì

Đi qua lưới theo kiểu "rắn bò": hàng đầu từ trái sang phải, hàng sau từ phải sang trái, cứ thế xen kẽ. Trên đường đi, lấy ô thứ nhất, bỏ ô thứ hai, lấy ô thứ ba... và trả về các giá trị đã lấy theo thứ tự đi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `zigzagTraversal(grid: int[][]) → int[]`

```text
grid = [[1, 2], [3, 4]]
→ [1, 4]

grid = [[2, 1], [2, 1], [2, 1]]
→ [2, 1, 2]

grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
→ [1, 3, 5, 7, 9]
```

### Giải thích ví dụ

Đi hàng đầu từ trái sang phải gặp 1, 2, rồi hàng sau từ phải sang trái gặp 4, 3. Lấy ô thứ nhất và thứ ba trong thứ tự 1, 2, 4, 3 được `[1, 4]`.

### Giới hạn

- `2 ≤ n = grid.length ≤ 50`
- `2 ≤ m = grid[i].length ≤ 50`
- `1 ≤ grid[i][j] ≤ 2500`

### Cách nghĩ

- Đây là bài **mô phỏng** thuần túy; cái khó không nằm ở thuật toán mà ở việc tách đúng **các trạng thái độc lập**:
  1. Chiều đi của hàng hiện tại: hàng chẵn đi phải, hàng lẻ đi trái.
  2. Ô kế tiếp được **lấy hay bỏ**.
- **Cái bẫy:** đặt lại nhịp "lấy, bỏ" ở đầu mỗi hàng. Quy tắc áp dụng cho **cả đường đi**, nên nhịp phải chạy liên tục qua ranh giới các hàng. Ví dụ hàng có số ô lẻ thì hàng sau bắt đầu bằng "bỏ".
- Một biến boolean `take`, lật sau **mỗi** ô được thăm (dù lấy hay bỏ), giải quyết gọn gàng.
- Cách khác tương đương: lấy ô khi tổng số ô đã đi qua là chẵn; nhưng một biến cờ dễ đọc hơn.

### Kiến thức cần có trước

- Duyệt mảng hai chiều, duyệt ngược một hàng.
- Bài duyệt lưới theo thứ tự đặc biệt: [54. Spiral Matrix](#p0054).

### Ý tưởng và sơ đồ

Ví dụ lưới 3 × 3 `[[1,2,3],[4,5,6],[7,8,9]]`: thứ tự rắn bò là `1 2 3 6 5 4 7 8 9`.

```mermaid
flowchart LR
    A["1: lấy"] --> B["2: bỏ"] --> C["3: lấy"]
    C --> D["6: bỏ"] --> E["5: lấy"] --> F["4: bỏ"]
    F --> G["7: lấy"] --> H["8: bỏ"] --> I["9: lấy"]
    I --> R(["[1, 3, 5, 7, 9]"])
```

Nhịp lấy/bỏ không bị đặt lại khi xuống hàng (hàng 2 bắt đầu bằng "bỏ" vì hàng 1 có số ô lẻ).

```mermaid
flowchart TD
    S["take = true"] --> R1["Hàng r: chẵn thì đi trái sang phải,<br/>lẻ thì đi phải sang trái"]
    R1 --> C["Thăm ô v"]
    C --> Q{"take ?"}
    Q -- "Có" --> A["Thêm v vào kết quả"] --> F["take = not take"]
    Q -- "Không" --> F
    F --> N{"Còn ô trong hàng?"}
    N -- "Có" --> C
    N -- "Không" --> R1
```

### Các bước giải

1. `take = true`, kết quả rỗng.
2. Với mỗi hàng `r`: duyệt xuôi nếu `r` chẵn, ngược nếu `r` lẻ.
3. Với mỗi ô: nếu `take` thì thêm vào kết quả; sau đó lật `take`.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô thăm một lần.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Trong bài mô phỏng, liệt kê rõ **các biến trạng thái** và **phạm vi** của từng biến (theo hàng hay toàn cục) trước khi viết mã.
- Duyệt "rắn bò" = đổi chiều theo tính chẵn lẻ của chỉ số hàng.
- Kiểm thử với số cột **lẻ** và **chẵn** để bắt lỗi đặt lại nhịp sai chỗ.

### Bài nâng cao gợi ý

- [54. Spiral Matrix](#p0054): duyệt xoắn ốc, mô phỏng với nhiều trạng thái chiều đi hơn.
- [498. Diagonal Traverse](#p0498): duyệt chéo đổi chiều xen kẽ.
- [103. Binary Tree Zigzag Level Order Traversal](13-cay-nhi-phan.md#p0103): duyệt cây theo từng mức kiểu zigzag.
- [6. Zigzag Conversion](04-xu-ly-chuoi.md#p0006): viết chuỗi theo hình zigzag, cùng tinh thần mô phỏng đổi chiều.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p3433"></a>3433. Count Mentions Per User

**Độ khó:** Trung bình · **Tag:** Array, Math, Sorting, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/count-mentions-per-user/) · [Lời giải 4 ngôn ngữ](../../medium/3433-count-mentions-per-user/) · **[▶ Xem hoạt hình](../../medium/3433-count-mentions-per-user/animation.html)**

### Bài toán hỏi gì

Có một nhật ký sự kiện (không theo thứ tự thời gian) gồm tin nhắn và sự kiện "người dùng ngoại tuyến". Tin nhắn có thể nhắc danh sách id cụ thể, nhắc tất cả (`ALL`), hoặc nhắc mọi người đang trực tuyến (`HERE`). Người dùng ngoại tuyến sẽ tự trực tuyến trở lại sau 60 đơn vị thời gian. Đếm số lần mỗi người được nhắc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countMentions(numberOfUsers: int, events: string[][]) → int[]`

```text
numberOfUsers = 2
events = [["MESSAGE", "10", "id1 id0"], ["OFFLINE", "11", "0"], ["MESSAGE", "71", "HERE"]]
→ [2, 2]

numberOfUsers = 2
events = [["MESSAGE", "10", "id1 id0"], ["OFFLINE", "11", "0"], ["MESSAGE", "12", "ALL"]]
→ [2, 2]

numberOfUsers = 2
events = [["OFFLINE", "10", "0"], ["MESSAGE", "12", "HERE"]]
→ [0, 1]
```

### Giải thích ví dụ

Lúc 10, tin nhắn nhắc cả `id1` và `id0`, mỗi người được 1 lần. Người 0 ngoại tuyến lúc 11 và trực tuyến lại lúc `11 + 60 = 71`. Tin nhắn `HERE` lúc 71 vì thế nhắc cả hai người, kết quả là `[2, 2]`.

### Giới hạn

- `1 ≤ numberOfUsers ≤ 100`
- `1 ≤ events.length ≤ 100`
- `events[i].length = 3`
- `events[i][0]` là `MESSAGE` hoặc `OFFLINE`
- `1 ≤ int(events[i][1]) ≤ 10⁵`
- Số lượt nhắc dạng `id<number>` trong mỗi sự kiện `"MESSAGE"` nằm trong khoảng từ `1` đến `100`
- `0 ≤ <number> ≤ numberOfUsers - 1`
- Đề đảm bảo người dùng được nêu trong sự kiện `OFFLINE` đang trực tuyến tại thời điểm xảy ra sự kiện

### Cách nghĩ

- Đây là bài **mô phỏng**: phát lại các sự kiện theo đúng thứ tự thời gian, giữ trạng thái từng người.
- **Bẫy thứ nhất, thứ tự:** dữ liệu vào không sắp xếp, và khi hai sự kiện cùng thời điểm thì thay đổi trạng thái (ngoại tuyến) phải được xử lý **trước** tin nhắn. Sắp xếp theo khóa `(thời điểm, ngoại tuyến trước tin nhắn)`.
- **Mô hình trạng thái gọn:** thay vì lưu cờ trực tuyến và lên lịch sự kiện "trở lại", lưu `onlineAt[u]` = thời điểm người `u` trực tuyến trở lại (ban đầu 0). Ngoại tuyến lúc `t` thì `onlineAt[u] = t + 60`. Người `u` trực tuyến tại `t` khi `onlineAt[u] ≤ t`.
- **Bẫy thứ hai, đếm:** danh sách id có thể lặp một id nhiều lần, mỗi lần đều tính; người đang ngoại tuyến vẫn được tính khi bị nhắc tên trực tiếp hoặc qua `ALL`.
- `ALL` cộng cho tất cả, nên chỉ cần đếm số tin `ALL` rồi cộng vào cuối, khỏi duyệt mọi người dùng mỗi lần.

### Kiến thức cần có trước

- Sắp xếp với khóa nhiều thành phần.
- Mô phỏng theo sự kiện, biểu diễn trạng thái hết hạn bằng mốc thời gian.

### Ý tưởng và sơ đồ

Xử lý một sự kiện sau khi đã sắp xếp:

```mermaid
flowchart TD
    E["Sự kiện tại thời điểm t"] --> K{"Loại?"}
    K -- "OFFLINE u" --> O["onlineAt[u] = t + 60"]
    K -- "MESSAGE" --> D{"Nội dung?"}
    D -- "ALL" --> A["allCount += 1"]
    D -- "HERE" --> H["Mọi u có onlineAt[u] ≤ t: +1"]
    D -- "danh sách id" --> I["Mỗi lần xuất hiện của id: +1"]
```

Ví dụ hai người dùng: tin nhắn lúc 10 nhắc `id1 id0`, người 0 ngoại tuyến lúc 11, tin `HERE` lúc 71.

```mermaid
flowchart LR
    T1["t = 10: nhắc id1, id0<br/>đếm [1, 1]"] --> T2["t = 11: người 0 ngoại tuyến<br/>onlineAt[0] = 71"]
    T2 --> T3["t = 71: HERE<br/>người 0 đã trở lại (71 ≤ 71)<br/>đếm [2, 2]"]
```

### Các bước giải

1. Sắp xếp sự kiện theo thời điểm; cùng thời điểm thì `OFFLINE` trước `MESSAGE`.
2. Duyệt: cập nhật `onlineAt`, hoặc cộng số lần nhắc theo ba trường hợp.
3. Cộng `allCount` cho mọi người và trả về mảng đếm.

### Độ phức tạp

- **Thời gian:** O(E log E + E × U) với `E` sự kiện và `U` người dùng (mỗi `HERE` duyệt mọi người), cộng độ dài các danh sách id.
- **Bộ nhớ:** O(E + U).

### Sau bài này bạn nên biết

- Bài mô phỏng: đọc kỹ quy tắc thứ tự khi trùng thời điểm, đó thường là chỗ sai.
- Trạng thái "tạm thời trong một khoảng" có thể lưu bằng mốc hết hạn thay vì lên lịch sự kiện ngược lại.
- Thao tác "cộng cho tất cả" nên dồn thành một biến đếm chung.

### Bài nâng cao gợi ý

- [1604. Alert Using Same Key-Card Three or More Times in a One Hour Period](01-mang-va-bang-bam.md#p1604): mô phỏng theo thời gian với cửa sổ một giờ.
- [2402. Meeting Rooms III](17-sap-xep-heap-chia-de-tri.md#p2402): mô phỏng theo sự kiện, cần hàng đợi ưu tiên cho phòng trống và phòng bận.
- [1396. Design Underground System](15-thiet-ke-cau-truc-du-lieu.md#p1396): lưu trạng thái theo người dùng giữa các sự kiện.

### Bài liên quan (cùng tag)

- [3867. Sum of GCD of Formed Pairs](05-toan-va-bit.md#p3867) (Array, Math, Simulation, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Math, Sorting)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Math, Sorting)
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462) (Array, Math, Sorting)
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539) (Array, Math, Sorting)
- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628) (Array, Math, Sorting)

---

## <a id="p3446"></a>3446. Sort Matrix by Diagonals

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-matrix-by-diagonals/) · [Lời giải 4 ngôn ngữ](../../medium/3446-sort-matrix-by-diagonals/) · **[▶ Xem hoạt hình](../../medium/3446-sort-matrix-by-diagonals/animation.html)**

### Bài toán hỏi gì

Cho ma trận vuông. Sắp xếp lại từng đường chéo chạy từ trên-trái xuống dưới-phải: các đường chéo nằm ở nửa dưới-trái (kể cả đường chéo chính) xếp **giảm dần**, các đường chéo ở nửa trên-phải xếp **tăng dần**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortMatrix(grid: int[][]) → int[][]`

```text
grid = [[1, 7, 3], [9, 8, 2], [4, 5, 6]]
→ [[8, 2, 3], [9, 6, 7], [4, 5, 1]]

grid = [[0, 1], [1, 2]]
→ [[2, 1], [1, 0]]

grid = [[1]]
→ [[1]]
```

### Giải thích ví dụ

Đường chéo chính `1, 8, 6` xếp giảm dần thành `8, 6, 1`; đường chéo bên dưới `9, 5` vốn đã giảm dần nên giữ nguyên. Phía trên, đường chéo `7, 2` xếp tăng dần thành `2, 7`. Hai góc `4` và `3` đứng một mình nên không đổi.

### Giới hạn

- `grid.length = grid[i].length = n`
- `1 ≤ n ≤ 10`
- `-10⁵ ≤ grid[i][j] ≤ 10⁵`

### Cách nghĩ

- **Quan sát cốt lõi:** các ô trên cùng một đường chéo có chung hiệu `cột - hàng`. Gọi hiệu đó là `d`, chạy từ `-(n-1)` đến `n-1`, tổng cộng `2n - 1` đường chéo.
- Các đường chéo **độc lập** với nhau: sắp xếp đường này không ảnh hưởng đường kia. Vậy chỉ cần xử lý từng đường chéo như một mảng một chiều: lấy ra, sắp xếp, ghi lại.
- Chiều sắp xếp phụ thuộc dấu của `d`: `d ≤ 0` (dưới-trái, gồm đường chéo chính) giảm dần; `d > 0` (trên-phải) tăng dần.
- Không cần thuật toán phức tạp; cái khó duy nhất là **duyệt đường chéo đúng chỉ số**. Điểm xuất phát của đường chéo `d` là `(0, d)` nếu `d ≥ 0`, hoặc `(-d, 0)` nếu `d < 0`; sau đó tăng cả hàng lẫn cột.

### Kiến thức cần có trước

- Duyệt ma trận theo đường chéo, nhận diện đường chéo bằng `cột - hàng` (hoặc `hàng + cột` cho đường chéo ngược).
- Sắp xếp với chiều tăng/giảm tùy chọn.

### Ý tưởng và sơ đồ

Ví dụ ma trận `[[1,7,3],[9,8,2],[4,5,6]]`:

```mermaid
flowchart TD
    D0["d = 0 (chính): 1, 8, 6<br/>giảm dần → 8, 6, 1"]
    Dm1["d = -1: 9, 5<br/>giảm dần → 9, 5"]
    Dm2["d = -2: 4<br/>giữ nguyên"]
    Dp1["d = 1: 7, 2<br/>tăng dần → 2, 7"]
    Dp2["d = 2: 3<br/>giữ nguyên"]
    D0 --> R(["[[8,2,3],[9,6,7],[4,5,1]]"])
    Dm1 --> R
    Dm2 --> R
    Dp1 --> R
    Dp2 --> R
```

Quy trình cho mỗi đường chéo:

```mermaid
flowchart LR
    S["Chọn d"] --> P["Điểm đầu: (0, d) nếu d ≥ 0<br/>ngược lại (-d, 0)"]
    P --> C["Thu các ô (i, j), i++ j++<br/>đến khi ra khỏi ma trận"]
    C --> Q{"d ≤ 0?"}
    Q -- "Có" --> DESC["Sắp giảm dần"]
    Q -- "Không" --> ASC["Sắp tăng dần"]
    DESC --> W["Ghi lại theo cùng thứ tự ô"]
    ASC --> W
```

### Các bước giải

1. Với `d` từ `-(n-1)` đến `n-1`, xác định ô đầu tiên của đường chéo.
2. Đi chéo xuống, gom các giá trị vào một danh sách.
3. Sắp xếp giảm dần nếu `d ≤ 0`, tăng dần nếu `d > 0`.
4. Đi lại đúng đường chéo đó và ghi các giá trị đã sắp.
5. Trả về ma trận.

### Độ phức tạp

- **Thời gian:** O(n² log n): tổng độ dài các đường chéo là n², mỗi đường sắp xếp mất thêm hệ số log.
- **Bộ nhớ:** O(n) cho một đường chéo tạm.

### Sau bài này bạn nên biết

- **Bất biến của đường chéo:** `cột - hàng` không đổi trên đường chéo chính hướng; `hàng + cột` không đổi trên đường chéo phụ hướng. Hai bất biến này xuất hiện trong rất nhiều bài ma trận (N-Queens, duyệt chéo...).
- Tách bài toán 2D thành nhiều bài 1D độc lập là một chiến lược đơn giản mà hiệu quả.
- Cẩn thận ranh giới: đường chéo chính thuộc nhóm "giảm dần".

### Bài nâng cao gợi ý

- [1329. Sort the Matrix Diagonally](#p1329): cùng ý tưởng, mọi đường chéo sắp tăng dần.
- [498. Diagonal Traverse](#p0498): duyệt ma trận theo đường chéo phụ, đổi chiều xen kẽ.
- [766. Toeplitz Matrix](#p0766): kiểm tra mỗi đường chéo có cùng giá trị.
- [51. N-Queens](09-quay-lui.md#p0051): dùng bất biến `hàng ± cột` để đánh dấu đường chéo bị khống chế.

### Bài liên quan (cùng tag)

- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Matrix, Sorting)
- [1030. Matrix Cells in Distance Order](#p1030) (Array, Matrix, Sorting)
- [1329. Sort the Matrix Diagonally](#p1329) (Array, Matrix, Sorting)
- [1337. The K Weakest Rows in a Matrix](17-sap-xep-heap-chia-de-tri.md#p1337) (Array, Matrix, Sorting)
- [1632. Rank Transform of a Matrix](14-do-thi-bfs-dfs.md#p1632) (Array, Matrix, Sorting)
- [1727. Largest Submatrix With Rearrangements](#p1727) (Array, Matrix, Sorting)

---

## <a id="p3494"></a>3494. Find the Minimum Amount of Time to Brew Potions

**Độ khó:** Trung bình · **Tag:** Array, Simulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/) · [Lời giải 4 ngôn ngữ](../../medium/3494-find-the-minimum-amount-of-time-to-brew-potions/) · **[▶ Xem hoạt hình](../../medium/3494-find-the-minimum-amount-of-time-to-brew-potions/animation.html)**

### Bài toán hỏi gì

Có `n` phù thủy làm việc theo dây chuyền và `m` lọ thuốc được pha lần lượt. Phù thủy `i` cần `skill[i] * mana[j]` đơn vị thời gian cho lọ `j`; mỗi phù thủy chỉ làm một lọ một lúc, và lọ thuốc phải được chuyền **ngay lập tức** sang phù thủy kế tiếp khi xong (không được chờ giữa chừng). Tìm thời điểm lọ cuối cùng hoàn thành.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minTime(skill: int[], mana: int[]) → int`

```text
skill = [1, 5, 2, 4], mana = [5, 1, 4, 2]
→ 110

skill = [1, 1, 1], mana = [1, 1, 1]
→ 5

skill = [1, 2, 3, 4], mana = [1, 2]
→ 21
```

### Giải thích ví dụ

Ở ví dụ thứ ba, lọ đầu (`mana = 1`) lần lượt xong ở các phù thủy vào lúc `1, 3, 6, 10`. Lọ thứ hai bắt đầu lúc `1` thì đến các phù thủy vào lúc `1, 3, 7, 13`, khi đó ai cũng đã rảnh. Lọ này cần `(1 + 2 + 3 + 4) · 2 = 20` đơn vị nên xong lúc `21`.

### Giới hạn

- `n = skill.length`
- `m = mana.length`
- `1 ≤ n, m ≤ 5000`
- `1 ≤ mana[i], skill[i] ≤ 5000`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng mốc thời gian, hoặc thử dời thời điểm bắt đầu của mỗi lọ từng đơn vị một cho tới khi không xung đột. Thời gian có thể lên tới cỡ 10^14, nên không thể đi từng bước.
- **Quan sát then chốt:** vì lọ thuốc **không bao giờ chờ** giữa hai phù thủy, toàn bộ lịch trình của lọ `j` bị khóa cứng bởi đúng **một con số**: thời điểm bắt đầu `t`. Phù thủy `i` làm lọ đó từ `t + P[i]·m` tới `t + P[i+1]·m`, với `P` là tổng tiền tố của `skill` và `m = mana[j]`.
- **Ràng buộc duy nhất:** phù thủy `i` phải xong lọ trước đó, tức `t + P[i]·m ≥ finish[i]`. Vậy thời điểm sớm nhất là `t = max_i (finish[i] - P[i]·m)`.
- **Vì sao bắt đầu sớm nhất là tối ưu?** Bắt đầu sớm làm mọi `finish[i]` mới nhỏ hơn hoặc bằng, nên chỉ giúp các lọ sau bắt đầu sớm hơn. Tham lam này an toàn.
- Mỗi lọ tốn O(n) để tìm `t` và O(n) để cập nhật `finish`, tổng O(n·m).

### Kiến thức cần có trước

- Tổng tiền tố.
- Mô phỏng lịch trình / dây chuyền: [1701. Average Waiting Time](11-tham-lam.md#p1701).
- Lập luận tham lam "làm sớm nhất có thể không bao giờ thiệt".

### Ý tưởng và sơ đồ

Ví dụ `skill = [1, 2, 3, 4]`, `mana = [1, 2]`, `P = [0, 1, 3, 6, 10]`.

```mermaid
flowchart TD
    A["Lọ 0, m = 1, t = 0"] --> B["finish = [1, 3, 6, 10]"]
    B --> C["Lọ 1, m = 2: t = max(1-0, 3-2, 6-6, 10-12) = 1"]
    C --> D["finish = 1 + 2·[1, 3, 6, 10] = [3, 7, 13, 21]"]
    D --> E(["Đáp án 21"])
```

Ràng buộc chặt nhất ở lọ 1 đến từ phù thủy 0 (`1 - 0 = 1`): lọ 1 không thể bắt đầu trước khi phù thủy đầu tiên rảnh. Ở dữ liệu khác, ràng buộc chặt có thể nằm ở một phù thủy giữa dây chuyền, khi lọ mới có `mana` lớn hơn lọ trước.

Dòng thời gian của một lọ thuốc:

```mermaid
sequenceDiagram
    participant W0 as Phù thủy 0
    participant W1 as Phù thủy 1
    participant W2 as Phù thủy 2
    Note over W0: bắt đầu tại t
    W0->>W1: chuyền ngay tại t + P[1]·m
    W1->>W2: chuyền ngay tại t + P[2]·m
    Note over W2: xong tại t + P[3]·m
```

### Các bước giải

1. Tính tổng tiền tố `P` của `skill`.
2. Khởi tạo `finish[i] = 0` cho mọi phù thủy.
3. Với mỗi lọ `m`: tính `t = max_i (finish[i] - P[i]·m)` (không âm), rồi cập nhật `finish[i] = t + P[i+1]·m`.
4. Trả về `finish[n-1]`.

### Độ phức tạp

- **Thời gian:** O(n · m).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi một đối tượng "không được chờ", lịch trình của nó chỉ có **một bậc tự do**; hãy biểu diễn mọi thứ theo biến đó.
- Ràng buộc dạng `t + a_i ≥ b_i` cho mọi `i` gom lại thành `t ≥ max(b_i - a_i)`.
- Dùng số nguyên 64 bit: thời gian có thể vượt 2^31.
- Một cách khác tương đương là quét xuôi để lấy thời điểm xong nhỏ nhất rồi quét ngược để "kéo" lịch trình về liền mạch.

### Bài nâng cao gợi ý

- [1701. Average Waiting Time](11-tham-lam.md#p1701): mô phỏng một đầu bếp xử lý khách lần lượt.
- [1834. Single-Threaded CPU](17-sap-xep-heap-chia-de-tri.md#p1834): lập lịch với hàng đợi ưu tiên.
- [2365. Task Scheduler II](#p2365): tính thời điểm sớm nhất thỏa ràng buộc khoảng nghỉ cho từng việc.

### Bài liên quan (cùng tag)

- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Prefix Sum, Simulation)
- [1894. Find the Student that Will Replace the Chalk](11-tham-lam.md#p1894) (Array, Prefix Sum, Simulation)
- [3028. Ant on the Boundary](01-mang-va-bang-bam.md#p3028) (Array, Prefix Sum, Simulation)
- [3179. Find the N-th Value After K Seconds](05-toan-va-bit.md#p3179) (Array, Prefix Sum, Simulation)
- [3354. Make Array Elements Equal to Zero](18-mang-cong-don-va-cay-fenwick.md#p3354) (Array, Prefix Sum, Simulation)
- [3653. XOR After Range Multiplication Queries I](18-mang-cong-don-va-cay-fenwick.md#p3653) (Array, Prefix Sum, Simulation)

---

## <a id="p3522"></a>3522. Calculate Score After Performing Instructions

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/calculate-score-after-performing-instructions/) · [Lời giải 4 ngôn ngữ](../../medium/3522-calculate-score-after-performing-instructions/) · **[▶ Xem hoạt hình](../../medium/3522-calculate-score-after-performing-instructions/animation.html)**

### Bài toán hỏi gì

Có một "chương trình" gồm các lệnh `add` và `jump`, mỗi lệnh kèm một giá trị. Bắt đầu ở lệnh 0 với điểm 0: lệnh `add` cộng giá trị vào điểm rồi sang lệnh kế tiếp, lệnh `jump` nhảy đi một khoảng bằng giá trị. Chương trình dừng khi ra khỏi danh sách hoặc quay lại một lệnh đã chạy. Trả về điểm cuối cùng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `calculateScore(instructions: string[], values: int[]) → int`

```text
instructions = ["jump", "add", "add", "jump", "add", "jump"]
values = [2, 1, 3, 1, -2, -3]
→ 1

instructions = ["jump", "add", "add"], values = [3, 1, 1]
→ 0

instructions = ["jump"], values = [0]
→ 0
```

### Giải thích ví dụ

Lệnh 0 nhảy 2 tới lệnh 2, cộng `3`; lệnh 3 nhảy 1 tới lệnh 4, cộng `-2`, điểm còn `1`. Lệnh 5 nhảy `-3` về lệnh 2 đã chạy rồi nên chương trình dừng với điểm `1`.

### Giới hạn

- `n = instructions.length = values.length`
- `1 ≤ n ≤ 10⁵`
- `instructions[i]` là `"add"` hoặc `"jump"`
- `-10⁵ ≤ values[i] ≤ 10⁵`

### Cách nghĩ

- Đề bài đã mô tả đúng một quy trình, nên cách tự nhiên là **mô phỏng**. Câu hỏi duy nhất là: mô phỏng có thể chạy mãi không?
- Một chương trình chỉ có thể chạy vô hạn nếu **lặp lại** một lệnh. Nhưng quy tắc dừng lại chính là "gặp lệnh đã chạy". Vậy mỗi lệnh chạy nhiều nhất một lần, tổng số bước không quá `n`.
- Để biết "đã chạy chưa" trong O(1), dùng một mảng đánh dấu `seen`. Đây là cùng ý tưởng phát hiện chu trình trong danh sách liên kết hay trong máy trạng thái: ghi nhớ các trạng thái đã đi qua.
- Chú ý: điểm có thể vượt 32 bit (tối đa khoảng 10^10), nên C# dùng `long`.

### Kiến thức cần có trước

- Mô phỏng với mảng đánh dấu đã thăm.
- Ý tưởng phát hiện chu trình: [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141).
- Kiểu số 64 bit khi tổng có thể lớn.

### Ý tưởng và sơ đồ

Vòng lặp chính:

```mermaid
flowchart TD
    S["i = 0, score = 0"] --> Q{"i trong mảng<br/>và chưa thăm?"}
    Q -- "Không" --> R(["Trả về score"])
    Q -- "Có" --> M["Đánh dấu seen[i]"]
    M --> T{"Lệnh là add?"}
    T -- "add" --> A["score += values[i]<br/>i = i + 1"]
    T -- "jump" --> J["i = i + values[i]"]
    A --> Q
    J --> Q
```

Ví dụ `["jump","add","add","jump","add","jump"]`, giá trị `[2,1,3,1,-2,-3]`:

```mermaid
flowchart LR
    A["i=0 jump +2"] --> B["i=2 add 3<br/>score 3"]
    B --> C["i=3 jump +1"]
    C --> D["i=4 add -2<br/>score 1"]
    D --> E["i=5 jump -3"]
    E --> F(["i=2 đã thăm: dừng, score 1"])
```

### Các bước giải

1. Tạo mảng `seen` toàn `false`, `score = 0`, `i = 0`.
2. Trong khi `0 ≤ i < n` và `seen[i]` chưa bật: bật `seen[i]`, rồi thực hiện lệnh.
3. `add`: cộng `values[i]` vào điểm, `i += 1`; `jump`: `i += values[i]`.
4. Trả về `score`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi lệnh chạy nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho mảng đánh dấu.

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy chứng minh mô phỏng **dừng**; ở đây quy tắc "không lặp lại lệnh" cho ngay chặn trên `n` bước.
- Mảng `seen` là cách phát hiện chu trình đơn giản nhất khi trạng thái là một chỉ số nhỏ.
- Đề có giá trị âm: bước nhảy có thể lùi, nên phải kiểm tra cả biên trái `i ≥ 0`.

### Bài nâng cao gợi ý

- [1306. Jump Game III](14-do-thi-bfs-dfs.md#p1306): nhảy trên mảng với đánh dấu đã thăm, nhưng có hai hướng lựa chọn (BFS/DFS).
- [457. Circular Array Loop](02-hai-con-tro.md#p0457): phát hiện chu trình trong mảng nhảy vòng, có thể giải với O(1) bộ nhớ.
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): tìm điểm bắt đầu chu trình bằng hai con trỏ nhanh chậm.

### Bài liên quan (cùng tag)

- [2744. Find Maximum Number of String Pairs](01-mang-va-bang-bam.md#p2744) (Array, Hash Table, Simulation, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)

---

## <a id="p3537"></a>3537. Fill a Special Grid

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/fill-a-special-grid/) · [Lời giải 4 ngôn ngữ](../../medium/3537-fill-a-special-grid/) · **[▶ Xem hoạt hình](../../medium/3537-fill-a-special-grid/animation.html)**

### Bài toán hỏi gì

Điền các số `0 .. 4^N - 1` vào lưới `2^N × 2^N` (mỗi số một lần) sao cho lưới "đặc biệt": mọi số ở góc phần tư trên-phải nhỏ hơn mọi số ở dưới-phải, những số này nhỏ hơn dưới-trái, và dưới-trái nhỏ hơn trên-trái; đồng thời mỗi góc phần tư cũng phải đặc biệt theo cùng quy tắc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `specialGrid(N: int) → int[][]`

```text
N = 0
→ [[0]]

N = 1
→ [[3, 0], [2, 1]]

N = 2
→ [[15, 12, 3, 0],
   [14, 13, 2, 1],
   [11, 8, 7, 4],
   [10, 9, 6, 5]]
```

### Giải thích ví dụ

Với `N = 1`, mỗi góc phần tư chỉ có một ô. Theo thứ tự tăng dần trên-phải, dưới-phải, dưới-trái, trên-trái, ta điền `0, 1, 2, 3`, được `[[3, 0], [2, 1]]`. Ở `N = 2`, bốn góc lần lượt nhận các nhóm số `0..3`, `4..7`, `8..11`, `12..15` và mỗi nhóm lại xếp theo đúng kiểu đó.

### Giới hạn

- `0 ≤ N ≤ 10`

### Cách nghĩ

- **Ngây thơ:** thử hoán vị rồi kiểm tra là vô vọng; nhưng đề thực ra gần như "đọc" luôn lời giải.
- **Quan sát then chốt:** điều kiện "mọi số ở khối A nhỏ hơn mọi số ở khối B" ép mỗi góc phần tư phải nhận một **dải số liên tiếp**. Mỗi góc có `half²` ô, nên: trên-phải nhận `half²` số nhỏ nhất, dưới-phải nhận dải kế tiếp, rồi dưới-trái, cuối cùng trên-trái nhận dải lớn nhất.
- Sau khi chia dải, mỗi góc phần tư là **cùng bài toán với kích thước nhỏ hơn** và một "số bắt đầu" khác. Đó chính là chia để trị: định nghĩa đệ quy trong đề cho ta luôn hàm đệ quy.
- Lời giải là duy nhất, nên không cần lựa chọn gì.

### Kiến thức cần có trước

- Đệ quy và chia để trị trên ma trận (chia lưới thành 4 góc phần tư).
- Tính chỉ số ô theo tọa độ góc trên-trái `(r, c)` và cạnh `side`.

### Ý tưởng và sơ đồ

Thứ tự điền bốn góc phần tư và dải số mỗi góc nhận (với `block = half²`):

```mermaid
flowchart LR
    TR["Trên-phải<br/>start .. start+block-1"] --> BR["Dưới-phải<br/>start+block .."]
    BR --> BL["Dưới-trái<br/>start+2·block .."]
    BL --> TL["Trên-trái<br/>start+3·block .."]
```

Cây đệ quy với `N = 2` (lưới 4×4): mỗi lời gọi chia tiếp thành 4 lời gọi cho lưới 2×2, rồi 1×1:

```mermaid
flowchart TD
    A["fill(0,0, side 4, start 0)"] --> B["TR: fill(0,2, 2, 0)<br/>cho 3 0 / 2 1"]
    A --> C["BR: fill(2,2, 2, 4)<br/>cho 7 4 / 6 5"]
    A --> D["BL: fill(2,0, 2, 8)<br/>cho 11 8 / 10 9"]
    A --> E["TL: fill(0,0, 2, 12)<br/>cho 15 12 / 14 13"]
    B --> F(["side = 1: ghi start vào ô"])
```

Ghép lại được lưới: hàng đầu `15 12 3 0`, hàng hai `14 13 2 1`, hàng ba `11 8 7 4`, hàng cuối `10 9 6 5`.

### Các bước giải

1. Tạo lưới `size × size` với `size = 2^N`.
2. Hàm `fill(r, c, side, start)`: nếu `side == 1` thì ghi `start` vào `(r, c)`.
3. Ngược lại, `half = side / 2`, `block = half²`; gọi lần lượt cho trên-phải `(r, c+half)` với `start`, dưới-phải với `start + block`, dưới-trái với `start + 2·block`, trên-trái với `start + 3·block`.
4. Gọi `fill(0, 0, size, 0)` và trả về lưới.

### Độ phức tạp

- **Thời gian:** O(4^N): mỗi ô được ghi đúng một lần.
- **Bộ nhớ:** O(4^N) cho kết quả, độ sâu đệ quy O(N).

### Sau bài này bạn nên biết

- Khi đề định nghĩa cấu trúc **một cách đệ quy**, lời giải thường là chính định nghĩa đó viết thành hàm.
- Điều kiện "mọi phần tử nhóm A < mọi phần tử nhóm B" nghĩa là mỗi nhóm chiếm một **dải giá trị liên tiếp**: chỉ cần truyền "điểm bắt đầu" của dải.
- Cách chia lưới 2^N thành 4 góc là nền tảng của quadtree và đường cong Z-order.

### Bài nâng cao gợi ý

- [427. Construct Quad Tree](13-cay-nhi-phan.md#p0427): cũng chia lưới thành bốn góc phần tư một cách đệ quy.
- [89. Gray Code](05-toan-va-bit.md#p0089): Gray Code, một cấu trúc khác được xây đệ quy bằng cách nhân đôi kích thước.
- [1238. Circular Permutation in Binary Representation](05-toan-va-bit.md#p1238): biến thể của Gray code, xây dãy theo quy tắc đệ quy.
- [54. Spiral Matrix](#p0054): Spiral Matrix, luyện thao tác điền/đọc ma trận theo thứ tự định trước.

### Bài liên quan (cùng tag)

- [240. Search a 2D Matrix II](08-tim-kiem-nhi-phan.md#p0240) (Array, Divide and Conquer, Matrix)
- [427. Construct Quad Tree](13-cay-nhi-phan.md#p0427) (Array, Divide and Conquer, Matrix)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Divide and Conquer, Matrix)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array, Divide and Conquer)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)

---

## <a id="p3546"></a>3546. Equal Sum Grid Partition I

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Enumeration, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/equal-sum-grid-partition-i/) · [Lời giải 4 ngôn ngữ](../../medium/3546-equal-sum-grid-partition-i/) · **[▶ Xem hoạt hình](../../medium/3546-equal-sum-grid-partition-i/animation.html)**

### Bài toán hỏi gì

Cho lưới số nguyên dương. Hỏi có thể cắt **một nhát thẳng** (giữa hai hàng hoặc giữa hai cột) để chia lưới thành hai phần khác rỗng có tổng bằng nhau không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canPartitionGrid(grid: int[][]) → bool`

```text
grid = [[1, 4], [2, 3]]
→ true

grid = [[1, 3], [2, 4]]
→ false

grid = [[5, 5]]
→ true
```

### Giải thích ví dụ

Cắt ngang giữa hai hàng: hàng trên có tổng `1 + 4 = 5`, hàng dưới có tổng `2 + 3 = 5`. Hai phần bằng nhau nên trả về `true`.

### Giới hạn

- `1 ≤ m = grid.length ≤ 10⁵`
- `1 ≤ n = grid[i].length ≤ 10⁵`
- `2 ≤ m * n ≤ 10⁵`
- `1 ≤ grid[i][j] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí cắt, cộng lại cả hai phần: O((m + n) · m · n).
- **Quan sát:** hai phần bằng nhau nghĩa là một phần có tổng đúng bằng **một nửa tổng**. Phần trên của nhát cắt ngang là một dãy hàng liên tiếp từ đầu, nên tổng của nó là **tổng tiền tố** của tổng các hàng. Tương tự với cột.
- Tổng lẻ thì loại ngay. Tổng có thể tới 10^10 nên dùng số nguyên 64 bit.

### Kiến thức cần có trước

- Tổng tiền tố.
- Bài cân bằng trái phải, ví dụ [724. Find Pivot Index](18-mang-cong-don-va-cay-fenwick.md#p0724).

### Ý tưởng và sơ đồ

Với `grid = [[1, 4], [2, 3]]`: tổng 10, nửa là 5.

```mermaid
flowchart TD
    T["Tổng hàng: [5, 5]<br/>Tổng cột: [3, 7]<br/>Tổng 10, nửa 5"] --> H["Cắt ngang sau hàng 0:<br/>tiền tố = 5"]
    H --> Q{"Bằng 5 ?"}
    Q -- "Có" --> R(["true"])
    Q -- "Không" --> V["Thử các nhát cắt dọc:<br/>tiền tố cột 3"]
```

### Các bước giải

1. Tính tổng từng hàng, từng cột và tổng toàn lưới.
2. Nếu tổng lẻ, trả về false; đặt `half = total / 2`.
3. Cộng dồn tổng hàng cho `m - 1` hàng đầu; nếu chạm `half` thì trả về true.
4. Làm tương tự với `n - 1` cột đầu.
5. Trả về false.

### Độ phức tạp

- **Thời gian:** O(m · n).
- **Bộ nhớ:** O(m + n).

### Sau bài này bạn nên biết

- "Chia thành hai phần bằng nhau" = "tìm tiền tố bằng một nửa tổng".
- Chỉ duyệt tới `m - 1` (hoặc `n - 1`) để phần còn lại không rỗng.
- Chú ý tràn số: 10^5 ô, mỗi ô tới 10^5.

### Bài nâng cao gợi ý

- [3548. Equal Sum Grid Partition II](#p3548): cho phép bỏ một ô, phải xét thêm tính liên thông.
- [1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013): chia mảng thành ba phần bằng nhau bằng tổng tiền tố.
- [2270. Number of Ways to Split Array](18-mang-cong-don-va-cay-fenwick.md#p2270): đếm vị trí cắt thỏa điều kiện tổng.

### Bài liên quan (cùng tag)

- [3548. Equal Sum Grid Partition II](#p3548) (Array, Enumeration, Matrix, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314) (Array, Matrix, Prefix Sum)

---

## <a id="p3548"></a>3548. Equal Sum Grid Partition II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Matrix, Enumeration, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/equal-sum-grid-partition-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3548-equal-sum-grid-partition-ii/) · **[▶ Xem hoạt hình](../../hard/3548-equal-sum-grid-partition-ii/animation.html)**

### Bài toán hỏi gì

Giống phần I (một nhát cắt ngang hoặc dọc chia lưới thành hai phần), nhưng giờ được phép **bỏ qua một ô** ở một trong hai phần, miễn là phần đó vẫn **liên thông** sau khi bỏ ô. Hỏi có thể làm hai tổng bằng nhau không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canPartitionGrid(grid: int[][]) → bool`

```text
grid = [[1, 4], [2, 3]]
→ true

grid = [[1, 2], [3, 4]]
→ true

grid = [[1, 2, 4], [2, 3, 5]]
→ false
```

### Giải thích ví dụ

Ở ví dụ thứ hai, cắt dọc giữa hai cột được các tổng `1 + 3 = 4` và `2 + 4 = 6`. Bỏ qua ô `2` ở cột phải thì cột đó còn `4`, một ô duy nhất nên vẫn liên thông, và hai tổng bằng nhau.

### Giới hạn

- `1 ≤ m = grid.length ≤ 10⁵`
- `1 ≤ n = grid[i].length ≤ 10⁵`
- `2 ≤ m * n ≤ 10⁵`
- `1 ≤ grid[i][j] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi nhát cắt, thử bỏ từng ô rồi kiểm tra liên thông bằng BFS: O((m + n) · (mn)²), quá chậm với 10^5 ô.
- **Bỏ ô nào?** Với một nhát cắt, nếu phần lớn hơn dư `diff` thì cần một ô có giá trị **đúng bằng `diff`** trong phần lớn hơn. Câu hỏi "có giá trị này trong phần không?" trả lời bằng **bảng đếm giá trị**, cập nhật dần khi dời nhát cắt.
- **Liên thông:** mỗi phần là một hình chữ nhật `h × w`. Quan sát hình học:
  - `h ≥ 2` và `w ≥ 2`: bỏ bất kỳ ô nào, phần còn lại vẫn liên thông.
  - Chỉ một hàng hoặc một cột: chỉ được bỏ **ô ở hai đầu**; bỏ ô giữa sẽ cắt đôi phần đó.
- Nhát cắt dọc chính là nhát cắt ngang trên **lưới chuyển vị**, nên chỉ cần viết một hàm và gọi hai lần.

### Kiến thức cần có trước

- [3546. Equal Sum Grid Partition I](#p3546): tổng tiền tố theo hàng/cột.
- Bảng băm đếm tần suất, cập nhật khi phần tử chuyển từ nhóm này sang nhóm kia (giống cửa sổ trượt).
- Khái niệm liên thông trên lưới (4 hướng).

### Ý tưởng và sơ đồ

Kiểm tra một nhát cắt ngang sau hàng `i`:

```mermaid
flowchart TD
    A["Chuyển hàng i từ dưới lên trên:<br/>cập nhật tổng và hai bảng đếm"] --> B{"top == bottom ?"}
    B -- "Có" --> T(["true"])
    B -- "Không" --> C["diff = phần lớn - phần nhỏ"]
    C --> D{"Phần lớn có h >= 2 và w >= 2 ?"}
    D -- "Có" --> E["Tra bảng đếm: có giá trị diff?"]
    D -- "Không" --> F["Chỉ xét hai ô ở hai đầu<br/>của hàng hoặc cột đó"]
    E --> G{"Tìm thấy?"}
    F --> G
    G -- "Có" --> T
    G -- "Không" --> H["Sang nhát cắt tiếp theo"]
```

Ví dụ vì sao ô giữa không được bỏ: lưới một hàng `[6, 4, 1, 2]`. Cắt sau ô thứ hai: trái 10, phải 3, dư 7, không có ô 7. Cắt sau ô thứ ba: trái 11, phải 2, dư 9, không có. Cắt sau ô đầu: trái 6, phải 7, dư 1; ô `1` nằm **giữa** phần phải `[4, 1, 2]`:

```mermaid
flowchart LR
    L["Phần trái: 6"] --- R1["4"]
    R1 --- X["1 (muốn bỏ)"]
    X --- R2["2"]
    X -. "bỏ ô này thì 4 và 2 rời nhau" .- R2
```

Bỏ ô `1` làm phần phải đứt thành `[4]` và `[2]`, nên đáp án là false. Nếu cùng các giá trị nằm trong phần có ít nhất 2 hàng và 2 cột thì bỏ được.

### Các bước giải

1. Trả về `horizontal(grid) || horizontal(transpose(grid))`.
2. Trong `horizontal`: đếm mọi giá trị vào bảng `bottom`; duyệt nhát cắt sau hàng `i` (`i < m - 1`), chuyển hàng `i` sang tổng `top` và bảng `top`.
3. Nếu hai tổng bằng nhau, trả về true. Ngược lại kiểm tra phần lớn hơn với `diff`: tra bảng nếu phần có ≥ 2 hàng và ≥ 2 cột; chỉ xét ô đầu và ô cuối nếu phần là một hàng; chỉ xét ô trên cùng và dưới cùng nếu lưới chỉ có một cột.
4. Không nhát cắt nào thỏa thì trả về false.

### Độ phức tạp

- **Thời gian:** O(m · n): mỗi ô được chuyển giữa hai bảng một lần cho mỗi chiều.
- **Bộ nhớ:** O(m · n) cho lưới chuyển vị và các bảng đếm. Tổng cần số nguyên 64 bit.

### Sau bài này bạn nên biết

- Biến "có tồn tại phần tử bằng X trong nhóm" thành **tra bảng đếm**, cập nhật tăng dần khi ranh giới nhóm dịch chuyển.
- Tính liên thông của hình chữ nhật sau khi bỏ một ô chỉ phụ thuộc vào hình dạng: rộng ≥ 2 theo cả hai chiều thì luôn liên thông; dải mỏng thì chỉ bỏ được hai đầu.
- Dùng chuyển vị để tái sử dụng code cho chiều còn lại.

### Bài nâng cao gợi ý

- [3546. Equal Sum Grid Partition I](#p3546): phiên bản không bỏ ô.
- [1568. Minimum Number of Days to Disconnect Island](14-do-thi-bfs-dfs.md#p1568): liên thông của lưới khi bỏ ô, ở dạng tổng quát.
- [2017. Grid Game](11-tham-lam.md#p2017): tổng tiền tố trên lưới hai hàng với một nhát rẽ.

### Bài liên quan (cùng tag)

- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Hash Table, Matrix, Prefix Sum)
- [2025. Maximum Number of Ways to Partition an Array](18-mang-cong-don-va-cay-fenwick.md#p2025) (Array, Enumeration, Hash Table, Prefix Sum)
- [3044. Most Frequent Prime](01-mang-va-bang-bam.md#p3044) (Array, Enumeration, Hash Table, Matrix)
- [3434. Maximum Frequency After Subarray Operation](10-quy-hoach-dong.md#p3434) (Array, Enumeration, Hash Table, Prefix Sum)
- [3546. Equal Sum Grid Partition I](#p3546) (Array, Enumeration, Matrix, Prefix Sum)
- [3969. Valid Subarrays With Matching Sum Digits I](03-cua-so-truot.md#p3969) (Array, Enumeration, Hash Table, Prefix Sum)

---

## <a id="p3567"></a>3567. Minimum Absolute Difference in Sliding Submatrix

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-absolute-difference-in-sliding-submatrix/) · [Lời giải 4 ngôn ngữ](../../medium/3567-minimum-absolute-difference-in-sliding-submatrix/) · **[▶ Xem hoạt hình](../../medium/3567-minimum-absolute-difference-in-sliding-submatrix/animation.html)**

### Bài toán hỏi gì

Với mỗi ô vuông con kích thước `k x k` trong lưới, tìm hiệu tuyệt đối nhỏ nhất giữa hai giá trị **khác nhau** bên trong nó (0 nếu mọi giá trị bằng nhau). Trả về ma trận các đáp án.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minAbsDiff(grid: int[][], k: int) → int[][]`

```text
grid = [[1, 8], [3, -2]], k = 2
→ [[2]]

grid = [[3, -1]], k = 1
→ [[0, 0]]

grid = [[1, -2, 3], [2, 3, 5]], k = 2
→ [[1, 2]]
```

### Giải thích ví dụ

Chỉ có một ô vuông con là cả lưới, gồm các giá trị `-2, 1, 3, 8` khi xếp tăng dần. Các hiệu giữa hai giá trị kề nhau là `3, 2, 5`, nhỏ nhất là `3 - 1 = 2`.

### Giới hạn

- `1 ≤ m = grid.length ≤ 30`
- `1 ≤ n = grid[i].length ≤ 30`
- `-10⁵ ≤ grid[i][j] ≤ 10⁵`
- `1 ≤ k ≤ min(m, n)`

### Cách nghĩ

- **Đọc giới hạn:** lưới tối đa 30 x 30. Số cửa sổ tối đa vài trăm, mỗi cửa sổ tối đa 900 ô. Làm trực tiếp từng cửa sổ là đủ nhanh, không cần cấu trúc trượt phức tạp.
- **Ngây thơ trong một cửa sổ:** so mọi cặp, O(k⁴) mỗi cửa sổ, hơi phí.
- **Câu hỏi mở khóa:** cặp giá trị gần nhau nhất nằm ở đâu? Sau khi **sắp xếp**, hai giá trị gần nhau nhất luôn **đứng cạnh nhau**: nếu có giá trị chen giữa thì cặp đó còn gần hơn. Vậy chỉ cần quét các cặp kề sau khi sắp.
- **"Khác nhau":** bỏ qua cặp kề bằng nhau (hiệu 0). Nếu không còn cặp nào thì đáp án là 0.

### Kiến thức cần có trước

- Sắp xếp và tính chất "cặp gần nhất là cặp kề sau khi sắp".
- Duyệt cửa sổ con trong ma trận.
- Bài nền: [1200. Minimum Absolute Difference](17-sap-xep-heap-chia-de-tri.md#p1200).

### Ý tưởng và sơ đồ

Ví dụ lưới `[[1, -2, 3], [2, 3, 5]]`, `k = 2`:

```mermaid
flowchart LR
    W1["cửa sổ trái<br/>{1, -2, 2, 3}"] --> S1["sắp: -2, 1, 2, 3<br/>hiệu kề: 3, 1, 1"] --> A1(["1"])
    W2["cửa sổ phải<br/>{-2, 3, 3, 5}"] --> S2["sắp: -2, 3, 3, 5<br/>bỏ 3-3, còn 5 và 2"] --> A2(["2"])
```

Đáp án `[[1, 2]]`.

Xử lý một cửa sổ:

```mermaid
flowchart TD
    C["Gom k×k giá trị"] --> S["Sắp xếp tăng dần"]
    S --> L["Duyệt cặp kề (a, b)"]
    L --> Q{"a == b ?"}
    Q -- "Có" --> L
    Q -- "Không" --> U["best = min(best, b - a)"] --> L
    L -- "hết" --> R(["best, hoặc 0 nếu không có cặp"])
```

### Các bước giải

1. Với mỗi góc trên trái `(i, j)` hợp lệ, gom `k²` giá trị của cửa sổ.
2. Sắp xếp, quét các cặp kề khác nhau, giữ hiệu nhỏ nhất.
3. Ghi 0 nếu không có cặp khác nhau.

### Độ phức tạp

- **Thời gian:** O((m - k + 1)(n - k + 1) · k² log k).
- **Bộ nhớ:** O(k²) cho mảng tạm của một cửa sổ.

### Sau bài này bạn nên biết

- "Hiệu nhỏ nhất giữa hai phần tử" → sắp xếp rồi xét cặp kề.
- Giới hạn nhỏ cho phép làm thẳng; đừng vội dựng cấu trúc trượt khi không cần.
- Chú ý yêu cầu "khác nhau": phải bỏ qua cặp bằng nhau, không thì đáp án luôn là 0.

### Bài nâng cao gợi ý

- [530. Minimum Absolute Difference in BST](13-cay-nhi-phan.md#p0530): cùng ý "cặp gần nhất là cặp kề", dùng duyệt trung thứ tự thay cho sắp xếp.
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220): hiệu nhỏ trong cửa sổ trượt, cần cấu trúc có thứ tự hoặc chia xô.
- [1200. Minimum Absolute Difference](17-sap-xep-heap-chia-de-tri.md#p1200): bài nền một chiều.

### Bài liên quan (cùng tag)

- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Matrix, Sorting)
- [1030. Matrix Cells in Distance Order](#p1030) (Array, Matrix, Sorting)
- [1329. Sort the Matrix Diagonally](#p1329) (Array, Matrix, Sorting)
- [1337. The K Weakest Rows in a Matrix](17-sap-xep-heap-chia-de-tri.md#p1337) (Array, Matrix, Sorting)
- [1632. Rank Transform of a Matrix](14-do-thi-bfs-dfs.md#p1632) (Array, Matrix, Sorting)
- [1727. Largest Submatrix With Rearrangements](#p1727) (Array, Matrix, Sorting)

---

## <a id="p3643"></a>3643. Flip Square Submatrix Vertically

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/flip-square-submatrix-vertically/) · [Lời giải 4 ngôn ngữ](../../easy/3643-flip-square-submatrix-vertically/) · **[▶ Xem hoạt hình](../../easy/3643-flip-square-submatrix-vertically/animation.html)**

### Bài toán hỏi gì

Cho một lưới số, một góc trên trái `(x, y)` và cạnh `k`. Lật ngược theo chiều dọc ô vuông `k × k` đó (hàng trên cùng đổi chỗ với hàng dưới cùng, và cứ thế vào trong), phần còn lại của lưới giữ nguyên.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseSubmatrix(grid: int[][], x: int, y: int, k: int) → int[][]`

```text
grid = [[1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12],
        [13, 14, 15, 16]]
x = 1
y = 0
k = 3
→ [[1, 2, 3, 4],
   [13, 14, 15, 8],
   [9, 10, 11, 12],
   [5, 6, 7, 16]]

grid = [[3, 4, 2, 3], [2, 3, 4, 2]], x = 0, y = 2, k = 2
→ [[3, 4, 4, 2], [2, 3, 2, 3]]

grid = [[7]], x = 0, y = 0, k = 1
→ [[7]]
```

### Giải thích ví dụ

Ô vuông `3 × 3` bắt đầu ở `(1, 0)` gồm các hàng `[5, 6, 7]`, `[9, 10, 11]`, `[13, 14, 15]`. Hàng đầu đổi chỗ với hàng cuối, hàng giữa giữ nguyên. Cột cuối cùng `4, 8, 12, 16` nằm ngoài ô vuông nên không đổi.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 50`
- `1 ≤ grid[i][j] ≤ 100`
- `0 ≤ x < m`
- `0 ≤ y < n`
- `1 ≤ k ≤ min(m - x, n - y)`

### Cách nghĩ

- **Ngây thơ:** sao chép ô vuông ra một mảng tạm, rồi ghi ngược lại. Đúng, nhưng tốn thêm O(k²) bộ nhớ.
- **Quan sát:** lật dọc chỉ là **đảo thứ tự các hàng** trong ô vuông. Đảo một dãy tại chỗ là bài hai con trỏ kinh điển: một con trỏ từ trên, một từ dưới, đổi chỗ rồi tiến vào giữa.
- Mỗi "phần tử" ở đây là một hàng con gồm các cột `y..y+k−1`, nên đổi chỗ từng ô trong khoảng cột đó (không đổi cả hàng của lưới, vì các cột ngoài ô vuông phải giữ nguyên).

### Kiến thức cần có trước

- Mảng hai chiều và chỉ số hàng, cột.
- Đảo mảng bằng hai con trỏ: [344. Reverse String](02-hai-con-tro.md#p0344).

### Ý tưởng và sơ đồ

Ví dụ lưới 4 × 4, `x = 1`, `y = 0`, `k = 3`: các hàng 1..3, cột 0..2 bị lật.

```mermaid
flowchart LR
    A["top = 1, bottom = 3<br/>đổi [5,6,7] với [13,14,15]"] --> B["top = 2, bottom = 2<br/>gặp nhau: dừng"]
    B --> R(["Hàng 1: 13 14 15 8<br/>Hàng 3: 5 6 7 16"])
```

Vòng lặp hai con trỏ:

```mermaid
flowchart TD
    S["top = x, bottom = x + k - 1"] --> C{"top < bottom?"}
    C -- "Có" --> SW["Đổi grid[top][c] với grid[bottom][c]<br/>cho mọi c từ y tới y + k - 1"]
    SW --> MV["top += 1, bottom -= 1"] --> C
    C -- "Không" --> R(["Trả về grid"])
```

Cột 3 (giá trị 8 và 16) nằm ngoài ô vuông nên không đổi.

### Các bước giải

1. `top = x`, `bottom = x + k − 1`.
2. Khi `top < bottom`: với mỗi cột `c` từ `y` tới `y + k − 1`, đổi chỗ `grid[top][c]` và `grid[bottom][c]`; rồi `top += 1`, `bottom −= 1`.
3. Trả về lưới.

### Độ phức tạp

- **Thời gian:** O(k²), mỗi ô trong ô vuông được chạm tối đa một lần.
- **Bộ nhớ:** O(1), đổi chỗ tại chỗ.

### Sau bài này bạn nên biết

- Nhiều phép biến đổi ma trận (lật, xoay, chuyển vị) quy về **đổi chỗ có cấu trúc** của các cặp ô.
- Khi chỉ biến đổi một vùng con, giới hạn vòng lặp cột trong vùng đó; đừng đổi cả hàng.
- Với số hàng lẻ, hàng giữa tự đứng yên, điều kiện `top < bottom` xử lý tự nhiên.

### Bài nâng cao gợi ý

- [48. Rotate Image](#p0048): xoay ma trận 90 độ tại chỗ, kết hợp chuyển vị và lật.
- [832. Flipping an Image](02-hai-con-tro.md#p0832): lật ngang từng hàng rồi đảo bit, cùng kỹ thuật hai con trỏ.
- [867. Transpose Matrix](#p0867): một phép biến đổi ma trận cơ bản khác.

### Bài liên quan (cùng tag)

- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Matrix, Two Pointers)
- [1861. Rotating the Box](#p1861) (Array, Matrix, Two Pointers)
- [2503. Maximum Number of Points From Grid Queries](14-do-thi-bfs-dfs.md#p2503) (Array, Matrix, Two Pointers)
- [3239. Minimum Number of Flips to Make Binary Grid Palindromic I](02-hai-con-tro.md#p3239) (Array, Matrix, Two Pointers)
- [3240. Minimum Number of Flips to Make Binary Grid Palindromic II](02-hai-con-tro.md#p3240) (Array, Matrix, Two Pointers)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Two Pointers)

---

## <a id="p3701"></a>3701. Compute Alternating Sum

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/compute-alternating-sum/) · [Lời giải 4 ngôn ngữ](../../easy/3701-compute-alternating-sum/) · **[▶ Xem hoạt hình](../../easy/3701-compute-alternating-sum/animation.html)**

### Bài toán hỏi gì

Tính tổng xen kẽ của mảng: cộng phần tử ở chỉ số chẵn, trừ phần tử ở chỉ số lẻ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `alternatingSum(nums: int[]) → int`

```text
nums = [1, 3, 5, 7]
→ -4

nums = [100]
→ 100

nums = [1, 1]
→ 0
```

### Giải thích ví dụ

Chỉ số chẵn giữ các số 1 và 5, chỉ số lẻ giữ 3 và 7. Tổng xen kẽ là `1 - 3 + 5 - 7 = -4`.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 100`

### Cách nghĩ

- Dấu của mỗi phần tử chỉ phụ thuộc vào **tính chẵn lẻ của chỉ số**, không phụ thuộc vào giá trị hay các phần tử khác. Vậy chỉ cần một lượt duyệt, cộng hoặc trừ tùy chỉ số.
- Một cách nhìn khác: giữ biến dấu `sign` bắt đầu từ `+1` và đổi dấu sau mỗi phần tử. Hai cách tương đương; dùng `i % 2` gọn hơn.
- Bài dễ nhưng là "viên gạch" cho các bài khó hơn, nơi ta được **sắp xếp lại** hoặc **chọn dãy con** để tổng xen kẽ lớn nhất.

### Kiến thức cần có trước

- Duyệt mảng theo chỉ số.
- Kiểm tra chẵn lẻ bằng `i % 2`.

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 5, 7]`:

```mermaid
flowchart LR
    S["tổng = 0"] --> A["i = 0 (chẵn): +1<br/>tổng = 1"]
    A --> B["i = 1 (lẻ): −3<br/>tổng = −2"]
    B --> C["i = 2 (chẵn): +5<br/>tổng = 3"]
    C --> D["i = 3 (lẻ): −7<br/>tổng = −4"]
    D --> R(["Kết quả −4"])
```

Quyết định cho mỗi chỉ số:

```mermaid
flowchart TD
    X["Phần tử nums[i]"] --> Q{"i chẵn?"}
    Q -- "Có" --> P["tổng += nums[i]"]
    Q -- "Không" --> M["tổng −= nums[i]"]
```

### Các bước giải

1. `tổng = 0`.
2. Với mỗi chỉ số `i`: nếu `i` chẵn thì cộng `nums[i]`, ngược lại trừ.
3. Trả về `tổng`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi dấu hoặc trọng số chỉ phụ thuộc vào vị trí, một lượt duyệt là đủ.
- Biến dấu luân phiên (`sign = −sign`) là thủ thuật hữu ích cho nhiều bài "xen kẽ".
- Nếu được hoán đổi phần tử giữa các vị trí, câu hỏi chuyển thành phân bổ giá trị lớn vào ô dấu cộng.

### Bài nâng cao gợi ý

- [2544. Alternating Digit Sum](05-toan-va-bit.md#p2544): cùng ý tưởng nhưng trên các chữ số của một số.
- [3695. Maximize Alternating Sum Using Swaps](11-tham-lam.md#p3695): được hoán đổi theo cặp, dùng Union-Find và tham lam.
- [1911. Maximum Alternating Subsequence Sum](10-quy-hoach-dong.md#p1911): chọn dãy con để tổng xen kẽ lớn nhất, quy hoạch động hai trạng thái.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [495. Teemo Attacking](#p0495) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)

---

## <a id="p3933"></a>3933. Largest Local Values in a Matrix II

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-local-values-in-a-matrix-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3933-largest-local-values-in-a-matrix-ii/) · **[▶ Xem hoạt hình](../../medium/3933-largest-local-values-in-a-matrix-ii/animation.html)**

### Bài toán hỏi gì

Mỗi ô khác 0 có giá trị `x` xét các ô cách nó không quá `x` hàng và `x` cột, trừ bốn ô ở đúng bốn góc của hình vuông đó. Đếm các ô khác 0 mà không ô nào được xét có giá trị lớn hơn nó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countLocalMaximums(matrix: int[][]) → int`

```text
matrix = [[0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 2, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0]]
→ 1

matrix = [[1, 2], [3, 4]]
→ 1

matrix = [[1, 0, 1], [0, 1, 0], [1, 0, 1]]
→ 5
```

### Giải thích ví dụ

Ở ví dụ thứ hai, ô 4 không có ô nào lớn hơn nên được đếm. Ô 1 xét các ô cách không quá 1 hàng và 1 cột, bỏ ô 4 vì nằm ở góc, nhưng vẫn thấy 2 và 3 lớn hơn. Ô 2 và ô 3 đều thấy ô 4 lớn hơn. Vậy chỉ có 1 ô.

### Giới hạn

- `1 ≤ n = matrix.length ≤ 200`
- `1 ≤ m = matrix[i].length ≤ 200`
- `0 ≤ matrix[i][j] ≤ 200`

### Cách nghĩ

- **Ngây thơ:** với mỗi ô duyệt cả hình vuông bán kính `x`: có thể tới `401²` ô cho mỗi trong 40 000 ô, khoảng 6·10^9 phép, quá chậm.
- **Quan sát 1, hình dạng vùng xét:** hình vuông bỏ bốn góc chính là **hợp của hai hình chữ nhật**: một hình cao đủ chiều nhưng hẹp bớt một cột mỗi bên, một hình rộng đủ chiều nhưng thấp bớt một hàng mỗi bên. Cắt hai hình theo biên ma trận là xong.
- **Quan sát 2, đổi câu hỏi:** "không có ô nào lớn hơn `x`" tương đương "số ô lớn hơn `x` trong vùng bằng 0". Đếm số ô thỏa điều kiện trong hình chữ nhật là việc của **tổng tiền tố 2D**, mỗi truy vấn O(1).
- **Vướng mắc:** điều kiện "lớn hơn `x`" phụ thuộc `x`. Nhưng giá trị chỉ tới 200, nên **gom các ô theo giá trị** và dựng một bảng tiền tố riêng cho mỗi giá trị khác nhau đang có. Mỗi bảng tốn O(nm), tổng tối đa 200 bảng.

### Kiến thức cần có trước

- Tổng tiền tố 2D và công thức bao hàm loại trừ: [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304).
- Biến điều kiện thành mảng chỉ báo 0/1 rồi lấy tổng.
- Bài gốc với cửa sổ 3×3 cố định: [2373. Largest Local Values in a Matrix](#p2373).

### Ý tưởng và sơ đồ

Vùng xét với `x = 2` (ô giữa là `C`, dấu `·` là ô được xét, dấu `x` là góc bị bỏ):

```text
x · · · x
· · · · ·
· · C · ·
· · · · ·
x · · · x
```

Hợp của hình chữ nhật dọc (5 hàng × 3 cột ở giữa) và hình chữ nhật ngang (3 hàng ở giữa × 5 cột).

```mermaid
flowchart TD
    A["Ô (r, c) có giá trị x"] --> R1["Hình dọc:<br/>hàng r-x..r+x, cột c-x+1..c+x-1"]
    A --> R2["Hình ngang:<br/>hàng r-x+1..r+x-1, cột c-x..c+x"]
    R1 --> Q1{"Số ô > x bằng 0?"}
    R2 --> Q2{"Số ô > x bằng 0?"}
    Q1 -- "Có" --> AND["Cả hai đều 0"]
    Q2 -- "Có" --> AND
    AND --> OK(["Ô là cực đại địa phương"])
```

Tổ chức tính toán theo giá trị:

```mermaid
flowchart LR
    G["Gom ô khác 0 theo giá trị"] --> V["Với mỗi giá trị x đang có"]
    V --> P["Dựng tiền tố 2D của<br/>chỉ báo (ô > x)"]
    P --> Q["Mỗi ô giá trị x:<br/>hai truy vấn O(1)"]
    Q --> V
```

### Các bước giải

1. Gom các ô khác 0 theo giá trị.
2. Với mỗi giá trị `x`: dựng `pre[r+1][c+1]` = số ô lớn hơn `x` trong khối trên trái.
3. Với mỗi ô giá trị `x`, truy vấn hai hình chữ nhật (đã cắt theo biên); nếu cả hai đếm được 0 thì tăng đáp án.

### Độ phức tạp

- **Thời gian:** O(D · n · m) với `D ≤ 200` giá trị khác nhau, cộng O(1) cho mỗi ô.
- **Bộ nhớ:** O(n · m) cho một bảng tiền tố dùng lại.

### Sau bài này bạn nên biết

- Vùng phức tạp thường phân tích được thành **hợp vài hình chữ nhật**; với câu hỏi "có tồn tại không" thì phần chồng lấn không gây hại.
- Câu hỏi "có phần tử nào lớn hơn x không" ⇔ "đếm phần tử lớn hơn x có bằng 0 không": chuyển được sang tổng tiền tố.
- Khi tham số của truy vấn có ít giá trị khác nhau, dựng một cấu trúc cho mỗi giá trị (xử lý ngoại tuyến theo nhóm).
- Một hướng khác là bảng thưa 2D cho truy vấn max trên hình chữ nhật.

### Bài nâng cao gợi ý

- [2373. Largest Local Values in a Matrix](#p2373): phiên bản cửa sổ cố định 3×3.
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): nền tảng tổng tiền tố 2D.
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314): tổng trên hình vuông quanh mỗi ô bằng tiền tố 2D.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314) (Array, Matrix, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Matrix, Prefix Sum)

---

## <a id="p3964"></a>3964. Minimum Lights to Illuminate a Road

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/) · [Lời giải 4 ngôn ngữ](../../medium/3964-minimum-lights-to-illuminate-a-road/) · **[▶ Xem hoạt hình](../../medium/3964-minimum-lights-to-illuminate-a-road/animation.html)**

### Bài toán hỏi gì

Con đường có `n` vị trí; một số bóng đèn có sẵn chiếu sáng một khoảng quanh vị trí của nó. Mỗi bóng mới lắp thêm chiếu sáng chính nó và hai vị trí kề bên. Tìm số bóng mới ít nhất để mọi vị trí đều sáng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minLights(lights: int[]) → int`

```text
lights = [0, 0, 0, 0]
→ 2

lights = [0, 0, 0, 2, 0]
→ 1

lights = [0]
→ 1
```

### Giải thích ví dụ

Cả bốn vị trí đều tối và mỗi bóng mới chỉ sáng tối đa 3 vị trí, nên một bóng không đủ. Đặt hai bóng ở vị trí 1 và 2 (đánh số từ 0): bóng đầu phủ 0 đến 2, bóng sau phủ 1 đến 3, cả con đường đều sáng.

### Giới hạn

- `1 ≤ n = lights.length ≤ 10⁵`
- `0 ≤ lights[i] ≤ n`

### Cách nghĩ

- **Bước 1, biết chỗ nào đã sáng.** Mỗi bóng sẵn có chiếu sáng một đoạn `[i - v, i + v]` (cắt theo biên). Tô từng đoạn là O(n²) trong trường hợp xấu. Mẹo **mảng hiệu**: cộng 1 ở đầu đoạn, trừ 1 ngay sau cuối đoạn, rồi lấy tổng tiền tố; vị trí nào có tổng dương là đã sáng. Tất cả O(n).
- **Bước 2, phủ chỗ tối ít bóng nhất.** Nhìn vị trí tối **trái nhất** `p`. Chắc chắn phải có một bóng mới ở `p - 1`, `p` hoặc `p + 1`. Trong ba lựa chọn, bóng ở `p + 1` phủ `p, p + 1, p + 2`, xa nhất về bên phải; bên trái `p` thì đã sáng hết nên phủ thêm bên trái là vô ích. Vậy chọn `p + 1` không bao giờ tệ hơn: đây là tham lam "**phủ điểm trái nhất bằng khoảng vươn xa nhất**".
- Sau khi đặt bóng, nhảy tới `p + 3` và tiếp tục.

### Kiến thức cần có trước

- Mảng hiệu (difference array) để cộng trên nhiều đoạn rồi đọc kết quả bằng tổng tiền tố.
- Tham lam phủ đoạn, giống bài nhảy [45. Jump Game II](11-tham-lam.md#p0045).

### Ý tưởng và sơ đồ

Ví dụ `lights = [0, 0, 0, 2, 0]`: bóng ở vị trí 3 với tầm 2 chiếu `[1, 4]`.

```mermaid
flowchart LR
    A["diff[1] += 1, diff[5] -= 1"] --> B["Tổng tiền tố: 0 1 1 1 1"]
    B --> C["Vị trí 0 tối"]
    C --> D["Đặt bóng ở 1: phủ 0, 1, 2"]
    D --> E(["Cần 1 bóng"])
```

Vòng tham lam:

```mermaid
flowchart TD
    S["i = 0"] --> Q{"i nhỏ hơn n?"}
    Q -- "Không" --> R(["Trả về số bóng"])
    Q -- "Có" --> L{"Vị trí i đã sáng?"}
    L -- "Có" --> N["i += 1"] --> Q
    L -- "Không" --> B["Thêm bóng ở i + 1<br/>bóng += 1, i += 3"] --> Q
```

### Các bước giải

1. Dựng mảng hiệu từ các bóng có `v > 0`, lấy tổng tiền tố để biết vị trí sáng.
2. Duyệt từ trái: gặp vị trí sáng thì đi tiếp; gặp vị trí tối thì đếm thêm một bóng và nhảy 3 ô.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Mảng hiệu biến "cộng trên k đoạn" thành O(n + k).
- Tham lam phủ điểm: xét điểm chưa phủ trái nhất và chọn cách phủ vươn xa nhất sang phải. Lập luận này dùng lại trong nhiều bài phủ đoạn.
- Biên: bóng mới ở cuối đường bị cắt, nhưng nhảy `i += 3` vẫn đúng vì vòng lặp dừng ở `n`.

### Bài nâng cao gợi ý

- [1326. Minimum Number of Taps to Open to Water a Garden](11-tham-lam.md#p1326): phủ cả đoạn bằng ít vòi nhất, tham lam tương tự.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): mảng hiệu trên các khoảng.
- [45. Jump Game II](11-tham-lam.md#p0045): nhảy ít bước nhất, cùng tinh thần "vươn xa nhất".

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p4020"></a>4020. Elevator Requests I

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/elevator-requests-i/) · [Lời giải 4 ngôn ngữ](../../easy/4020-elevator-requests-i/) · **[▶ Xem hoạt hình](../../easy/4020-elevator-requests-i/animation.html)**

### Bài toán hỏi gì

Thang máy bắt đầu ở tầng 0 và phục vụ các yêu cầu tầng theo đúng thứ tự cho trước, mỗi giây đi một tầng. Tính tổng thời gian.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `elevatorRequests(n: int, requests: int[]) → int`

```text
n = 5, requests = [2, 1, 4, 3]
→ 7

n = 3, requests = [2, 0, 0]
→ 4

n = 1, requests = [0]
→ 0
```

### Giải thích ví dụ

Thang máy đi `0 → 2 → 1 → 4 → 3`, số tầng phải qua lần lượt là `2, 1, 3, 1`, tổng cộng 7 giây.

### Giới hạn

- `1 ≤ n ≤ 100`
- `1 ≤ requests.length ≤ 100`
- `0 ≤ requests[i] ≤ n - 1`

### Cách nghĩ

- Thứ tự đã cố định nên không có gì để tối ưu: thời gian chỉ là tổng quãng đường giữa các điểm dừng liên tiếp, bắt đầu từ tầng 0.
- Quãng đường giữa tầng `a` và `b` là `|a - b|`; yêu cầu trùng tầng hiện tại tốn 0 giây.
- Đây là bài mở đầu cho chuỗi "Elevator Requests": ở các phiên bản sau, ta được **chọn thứ tự**, và đó mới là chỗ khó.

### Kiến thức cần có trước

- Vòng lặp và giá trị tuyệt đối.
- Mô phỏng theo từng bước.

### Ý tưởng và sơ đồ

Với `requests = [2, 1, 4, 3]`:

```mermaid
flowchart LR
    S["tầng 0"] -- "2 giây" --> A["tầng 2"]
    A -- "1 giây" --> B["tầng 1"]
    B -- "3 giây" --> C["tầng 4"]
    C -- "1 giây" --> D["tầng 3"]
    D --> R(["tổng 7 giây"])
```

```mermaid
flowchart TD
    I["floor = 0, total = 0"] --> L{"còn yêu cầu r?"}
    L -- "Có" --> U["total += |r - floor|<br/>floor = r"]
    U --> L
    L -- "Không" --> O(["trả về total"])
```

### Các bước giải

1. Đặt `floor = 0`, `total = 0`.
2. Với mỗi yêu cầu `r`: cộng `|r - floor|` vào `total`, rồi gán `floor = r`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(số yêu cầu).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi thứ tự đã cố định, bài toán chỉ là mô phỏng; hãy nhận ra điều đó trước khi nghĩ thuật toán phức tạp.
- Tham số `n` (số tầng) không cần dùng: đừng bị đánh lạc hướng bởi dữ kiện thừa.

### Bài nâng cao gợi ý

- [4023. Elevator Requests II](10-quy-hoach-dong.md#p4023): được chọn thứ tự để giảm tổng thời gian chờ, dùng DP đoạn.
- [4027. Elevator Requests III](10-quy-hoach-dong.md#p4027): yêu cầu xuất hiện theo thời gian, dùng DP bitmask.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [495. Teemo Attacking](#p0495) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)

---

## <a id="p4052"></a>4052. Cyclically Shift Rows and Columns

**Độ khó:** Dễ · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/cyclically-shift-rows-and-columns/) · [Lời giải 4 ngôn ngữ](../../easy/4052-cyclically-shift-rows-and-columns/) · **[▶ Xem hoạt hình](../../easy/4052-cyclically-shift-rows-and-columns/animation.html)**

### Bài toán hỏi gì

Cho lưới vuông `n x n`. Đầu tiên xoay vòng mỗi hàng sang trái theo số bước riêng của hàng đó, sau đó xoay vòng mỗi cột của lưới mới lên trên theo số bước riêng của cột. Trả về lưới cuối cùng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `cyclicShift(n: int, grid: int[][], rowShift: int[], colShift: int[]) → int[][]`

```text
n = 2, grid = [[1, 2], [3, 4]], rowShift = [1, 0], colShift = [0, 1]
→ [[2, 4], [3, 1]]

n = 3
grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
rowShift = [1, 2, 0]
colShift = [2, 2, 1]
→ [[7, 8, 5], [2, 3, 9], [6, 4, 1]]

n = 1, grid = [[42]], rowShift = [0], colShift = [0]
→ [[42]]
```

### Giải thích ví dụ

Hàng 0 xoay trái 1 bước thành `[2, 1]`, hàng 1 giữ nguyên `[3, 4]`. Sau đó cột 0 giữ nguyên, còn cột 1 đang là `1, 4` xoay lên 1 bước thành `4, 1`. Kết quả là `[[2, 4], [3, 1]]`.

### Giới hạn

- `1 ≤ n = grid.length = grid[i].length ≤ 10`
- `1 ≤ grid[i][j] ≤ 100`
- `rowShift.length = colShift.length = n`
- `0 ≤ rowShift[i], colShift[i] < n`

### Cách nghĩ

- **Ngây thơ:** dịch từng bước một (mỗi lần dịch một ô) rồi lặp `k` lần: đúng nhưng rườm rà và dễ sai.
- **Đổi chiều câu hỏi:** thay vì hỏi "ô này đi đâu?", hãy hỏi "ô đích `(i, j)` **lấy giá trị từ đâu**?". Sau khi xoay hàng sang trái `k` bước, cột `j` chứa thứ trước đó ở cột `(j + k) mod n`. Sau khi xoay cột lên `k` bước, hàng `i` chứa thứ trước đó ở hàng `(i + k) mod n`.
- Cách "kéo về" (pull) này cho công thức trực tiếp, không cần mảng tạm cho từng bước dịch và không lo ghi đè.
- Thứ tự quan trọng: cột được xoay trên lưới **đã** xoay hàng.

### Kiến thức cần có trước

- Phép chia lấy dư để quay vòng chỉ số.
- Xoay mảng một chiều ([189. Rotate Array](02-hai-con-tro.md#p0189)).

### Ý tưởng và sơ đồ

Ví dụ `grid = [[1, 2], [3, 4]]`, `rowShift = [1, 0]`, `colShift = [0, 1]`:

```mermaid
flowchart LR
    A["Lưới ban đầu<br/>1 2<br/>3 4"] -- "hàng 0 sang trái 1" --> B["Sau xoay hàng<br/>2 1<br/>3 4"]
    B -- "cột 1 lên trên 1" --> C["Kết quả<br/>2 4<br/>3 1"]
```

Công thức cho từng ô:

```mermaid
flowchart TD
    R["rows[i][j] = grid[i][(j + rowShift[i]) mod n]"] --> C["res[i][j] = rows[(i + colShift[j]) mod n][j]"]
```

### Các bước giải

1. Tạo lưới `rows` với `rows[i][j] = grid[i][(j + rowShift[i]) % n]`.
2. Tạo lưới `res` với `res[i][j] = rows[(i + colShift[j]) % n][j]`.
3. Trả về `res`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô được tính hai lần.
- **Bộ nhớ:** O(n²) cho hai lưới mới.

### Sau bài này bạn nên biết

- Với các phép biến đổi vị trí, công thức **"ô đích lấy từ đâu"** thường gọn và an toàn hơn "ô nguồn đi đâu".
- Xoay trái `k` bước tương đương đọc tại `(j + k) mod n`; xoay phải là `(j - k + n) mod n`.
- Khi các phép biến đổi nối tiếp nhau, hãy áp dụng đúng thứ tự đề yêu cầu.

### Bài nâng cao gợi ý

- [1260. Shift 2D Grid](#p1260): dịch toàn bộ lưới như một mảng phẳng, cũng giải bằng chỉ số mod.
- [189. Rotate Array](02-hai-con-tro.md#p0189): xoay mảng một chiều tại chỗ với O(1) bộ nhớ.
- [48. Rotate Image](#p0048): xoay ma trận 90 độ tại chỗ, một phép biến đổi vị trí khó hơn.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p4084"></a>4084. Last Visited Cell in a Directional Grid

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/) · [Lời giải 4 ngôn ngữ](../../medium/4084-last-visited-cell-in-a-directional-grid/) · **[▶ Xem hoạt hình](../../medium/4084-last-visited-cell-in-a-directional-grid/animation.html)**

### Bài toán hỏi gì

Mỗi ô của lưới ghi một hướng (L, R, U, D). Bắt đầu ở ô góc trên trái, lần lượt đi theo hướng ghi trong ô hiện tại; dừng ngay trước bước sẽ ra khỏi lưới hoặc quay lại một ô đã đi qua, và trả về tọa độ ô cuối cùng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lastVisitedCell(grid: string[][]) → int[]`

```text
grid = [["R", "D"], ["U", "L"]]
→ [1, 0]

grid = [["R", "R", "R"]]
→ [0, 2]

grid = [["L"]]
→ [0, 0]
```

### Giải thích ví dụ

Từ `(0, 0)` sang phải tới `(0, 1)`, xuống `(1, 1)`, sang trái tới `(1, 0)`. Ô này ghi `U`, nhưng đi lên sẽ quay lại `(0, 0)` đã đi qua, nên dừng ở `[1, 0]`.

### Giới hạn

- `1 ≤ m = grid.length ≤ 10⁵`
- `1 ≤ n = grid[i].length ≤ 10⁵`
- `m * n ≤ 10⁵`
- `grid[i][j]` là một trong `'L'`, `'R'`, `'U'` hoặc `'D'`

### Cách nghĩ

- Đây là bài **mô phỏng**: đường đi hoàn toàn xác định, không có lựa chọn nào.
- **Câu hỏi về chi phí:** liệu có đi vô hạn không? Không, vì quá trình dừng ngay khi sắp vào ô đã thăm, nên mỗi ô được vào nhiều nhất một lần, tổng số bước ≤ `m·n` ≤ 10^5.
- Vậy chỉ cần một bảng đánh dấu ô đã thăm và một vòng lặp. Điều cần cẩn thận là thứ tự kiểm tra: tính ô kế tiếp, kiểm tra "ra ngoài" trước rồi mới "đã thăm", và **không** di chuyển khi điều kiện dừng xảy ra.

### Kiến thức cần có trước

- Duyệt lưới với vector hướng `(dr, dc)`.
- Mảng đánh dấu đã thăm.

### Ý tưởng và sơ đồ

Ví dụ 1: lưới `[[R, D], [U, L]]`.

```mermaid
flowchart LR
    A["(0, 0): R"] --> B["(0, 1): D"]
    B --> C["(1, 1): L"]
    C --> D["(1, 0): U"]
    D -- "(0, 0) đã thăm: dừng" --> R(["trả về [1, 0]"])
```

```mermaid
flowchart TD
    S["r, c = 0, 0; đánh dấu"] --> N["tính ô kế tiếp theo grid[r][c]"]
    N --> Q{"ra ngoài lưới<br/>hoặc đã thăm?"}
    Q -- "Có" --> R(["trả về [r, c]"])
    Q -- "Không" --> M["đánh dấu, chuyển tới ô đó"] --> N
```

### Các bước giải

1. Đánh dấu `(0, 0)` đã thăm.
2. Lặp: từ ký tự ở ô hiện tại tính ô kế tiếp.
3. Nếu ô đó nằm ngoài lưới hoặc đã thăm, trả về ô hiện tại.
4. Ngược lại đánh dấu và di chuyển tới ô đó.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô vào nhiều nhất một lần.
- **Bộ nhớ:** O(m·n) cho bảng đã thăm.

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy chứng minh quá trình dừng và chặn số bước; ở đây "không vào lại ô cũ" cho chặn `m·n`.
- Với lưới có `m·n ≤ 10^5` nhưng một chiều có thể tới 10^5, nên cấp phát theo `m·n` chứ không theo `max(m, n)²`.
- Tách biệt "tính bước tiếp" và "kiểm tra hợp lệ" giúp tránh lỗi đi lố một bước.

### Bài nâng cao gợi ý

- [54. Spiral Matrix](#p0054): mô phỏng đi xoắn ốc trên ma trận.
- [874. Walking Robot Simulation](#p0874): mô phỏng robot với chướng ngại vật.
- [1391. Check if There is a Valid Path in a Grid](14-do-thi-bfs-dfs.md#p1391): mỗi ô quy định hướng nối, kiểm tra đường đi.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Matrix, Simulation)
- [289. Game of Life](#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](#p0566) (Array, Matrix, Simulation)
- [749. Contain Virus](14-do-thi-bfs-dfs.md#p0749) (Array, Matrix, Simulation)

---

## <a id="p4116"></a>4116. Assign Umbrella on Rainy Days

**Độ khó:** Dễ · **Tag:**  · [Đề bài trên LeetCode](https://leetcode.com/problems/assign-umbrella-on-rainy-days/) · [Lời giải 4 ngôn ngữ](../../easy/4116-assign-umbrella-on-rainy-days/) · **[▶ Xem hoạt hình](../../easy/4116-assign-umbrella-on-rainy-days/animation.html)**

### Bài toán hỏi gì

Alice và Bob dùng chung một chiếc ô qua nhiều ngày. Bob cần ô vào mọi ngày mưa; Alice chỉ cần vào ngày mưa mà ngày hôm sau cũng mưa. Khi cả hai cùng cần, ô thuộc về người đã nhận ít lần hơn (hòa thì Alice). Cho biết mỗi ngày ai nhận ô.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `assignUmbrella(rain: int[]) → string[]`

```text
rain = [1, 1, 0, 1, 1]
→ ["Alice", "Bob", "None", "Alice", "Bob"]

rain = [0, 1, 0, 1]
→ ["None", "Bob", "None", "Bob"]

rain = [1]
→ ["Bob"]
```

### Giải thích ví dụ

Ngày đầu cả hai đều cần ô, số lần nhận đang bằng nhau nên Alice được ưu tiên. Ngày thứ hai mưa nhưng hôm sau tạnh, nên chỉ Bob cần. Ngày thứ ba không mưa. Ngày thứ tư cả hai lại cần, mỗi người đã nhận 1 lần nên Alice được ô, và ngày cuối chỉ Bob cần.

### Giới hạn

- `1 ≤ n = rain.length ≤ 100`
- `rain[i]` là 0 hoặc 1

### Cách nghĩ

- Đây là bài **mô phỏng**: quy tắc mỗi ngày chỉ phụ thuộc vào ngày hôm nay, ngày mai và hai bộ đếm. Không có gì để tối ưu, chỉ cần làm đúng thứ tự kiểm tra.
- **Quan sát giúp code gọn:** Alice cần ô thì chắc chắn hôm nay mưa, nên Bob cũng cần. Vì vậy chỉ có ba tình huống: không ai cần, chỉ Bob cần, cả hai cùng cần. Không bao giờ có "chỉ Alice cần".
- Với tình huống cả hai cùng cần, điều kiện Alice thắng là `alice <= bob` (ít hơn hoặc hòa).

### Kiến thức cần có trước

- Duyệt mảng có nhìn trước một phần tử (`i + 1 < n`).
- Biến đếm và rẽ nhánh `if / else if / else`.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    D["Ngày i"] --> R{"rain[i] == 1?"}
    R -- "Không" --> N["None"]
    R -- "Có" --> A{"ngày mai cũng mưa<br/>và alice <= bob?"}
    A -- "Có" --> AL["Alice, alice += 1"]
    A -- "Không" --> B["Bob, bob += 1"]
```

Ví dụ `rain = [1, 0, 1, 1, 1]`:

```mermaid
flowchart LR
    D0["Ngày 0: chỉ Bob cần<br/>Bob (A0, B1)"] --> D1["Ngày 1: không mưa<br/>None"]
    D1 --> D2["Ngày 2: cả hai cần<br/>0 < 1 → Alice (A1, B1)"]
    D2 --> D3["Ngày 3: cả hai cần<br/>hòa → Alice (A2, B1)"]
    D3 --> D4["Ngày 4: ngày cuối, chỉ Bob<br/>Bob (A2, B2)"]
```

### Các bước giải

1. Đặt `alice = bob = 0`.
2. Với mỗi ngày `i`: nếu không mưa, ghi `"None"`.
3. Nếu mưa, ngày mai tồn tại và cũng mưa, và `alice <= bob`: ghi `"Alice"` và tăng `alice`.
4. Ngược lại (vẫn mưa): ghi `"Bob"` và tăng `bob`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Trước khi code mô phỏng, hãy rút gọn các trường hợp: quan hệ "A cần ⇒ B cần" bỏ được một nhánh.
- Kiểm tra biên khi nhìn trước phần tử kế tiếp (ngày cuối cùng Alice không bao giờ cần ô).
- Đọc kỹ luật hòa: "ít hơn hoặc bằng" khác "ít hơn".

### Bài nâng cao gợi ý

- [2073. Time Needed to Buy Tickets](#p2073): mô phỏng hàng đợi theo lượt.
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700): mô phỏng với quy tắc nhận/nhường.
- [495. Teemo Attacking](#p0495): duyệt theo thời gian, xử lý phần chồng lấn giữa hai sự kiện kề nhau.

---

## <a id="p4130"></a>4130. Time Needed to Receive Candy

**Độ khó:** Trung bình · **Tag:** Math, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/time-needed-to-receive-candy/) · [Lời giải 4 ngôn ngữ](../../medium/4130-time-needed-to-receive-candy/) · **[▶ Xem hoạt hình](../../medium/4130-time-needed-to-receive-candy/animation.html)**

### Bài toán hỏi gì

Có hai hàng: người lớn và trẻ em (Bob đứng cuối hàng trẻ em). Cứ mỗi 5 phút, bắt đầu từ phút 0, cửa hàng phát một túi 12 viên kẹo: bình thường 8 viên cho hàng trẻ em và 4 viên cho hàng người lớn, phần một hàng dùng không hết thì chuyển sang hàng kia. Hỏi Bob nhận kẹo vào phút thứ mấy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `candyDistribution(numAdults: int, numChildren: int) → int`

```text
numAdults = 9, numChildren = 15
→ 5

numAdults = 6, numChildren = 16
→ 5

numAdults = 7, numChildren = 3
→ 0
```

### Giải thích ví dụ

Ở phút 0, 8 trẻ đầu tiên và 4 người lớn nhận kẹo. Còn lại 7 trẻ, ít hơn 8 viên dành cho trẻ em ở lượt phút 5, nên Bob đứng thứ 15 nhận kẹo vào phút 5.

### Giới hạn

- `0 ≤ numAdults, numChildren ≤ 100`

### Cách nghĩ

- **Mô phỏng trực tiếp** là đủ: mỗi hàng tối đa 101 người, mỗi túi phát ít nhất 8 viên cho trẻ em, nên chỉ cần khoảng 13 túi.
- **Chỉ cần đếm, không cần danh sách người:** Bob luôn đứng cuối, nên Bob nhận kẹo ở túi đầu tiên mà phần của hàng trẻ em **đủ cho cả hàng**.
- **Phần của mỗi hàng trong một túi:**
  - trẻ em: `8 + max(0, 4 − số người lớn)` (thêm phần người lớn dùng không hết);
  - người lớn: `4 + max(0, 8 − số trẻ em)`.
- Cẩn thận: phần dư được tính dựa trên số người **trước** khi phát của túi đó, và cả hai hàng nhận kẹo cùng lúc.

### Kiến thức cần có trước

- Mô phỏng theo vòng (mỗi vòng là một túi kẹo).
- Hàm `max`/`min` để xử lý "dùng không hết thì chuyển".

### Ý tưởng và sơ đồ

Ví dụ `numAdults = 6`, `numChildren = 16` (hàng trẻ em có 17 người kể cả Bob):

```mermaid
flowchart LR
    T0["Phút 0<br/>người lớn 6, trẻ em 17<br/>phần trẻ em = 8 < 17"] --> T1["Phút 5<br/>người lớn 2, trẻ em 9<br/>phần trẻ em = 8 + 2 = 10 ≥ 9"]
    T1 --> R(["Bob nhận kẹo lúc phút 5"])
```

Một vòng mô phỏng:

```mermaid
flowchart TD
    S["Bắt đầu túi mới tại phút time"] --> C["childShare = 8 + max(0, 4 − adults)"]
    C --> Q{"children ≤ childShare?"}
    Q -- "Có" --> R(["Trả về time"])
    Q -- "Không" --> U["adults −= min(adults, 4 + max(0, 8 − children))<br/>children −= childShare<br/>time += 5"]
    U --> S
```

### Các bước giải

1. `adults = numAdults`, `children = numChildren + 1`, `time = 0`.
2. Tính `childShare`. Nếu `children ≤ childShare`, trả về `time`.
3. Ngược lại, trừ số người lớn được phát, trừ `childShare` trẻ em, cộng 5 phút và lặp lại.

### Độ phức tạp

- **Thời gian:** O(numChildren / 8) vòng, mỗi vòng O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với hàng đợi chỉ quan tâm "người cuối", không cần lưu từng người: chỉ cần đếm.
- Khi tài nguyên dư được chuyển qua lại, tính phần của mỗi bên từ trạng thái **đầu vòng** để tránh lỗi thứ tự.
- Với ràng buộc nhỏ, mô phỏng rõ ràng thường an toàn hơn tìm công thức đóng; muốn chắc chắn hơn, đối chiếu với một bản mô phỏng từng người cho mọi cặp đầu vào.

### Bài nâng cao gợi ý

- [2073. Time Needed to Buy Tickets](#p2073): mô phỏng hàng đợi rồi rút gọn bằng cách đếm.
- [1103. Distribute Candies to People](05-toan-va-bit.md#p1103): phát kẹo theo vòng, mô phỏng hoặc dùng công thức.
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700): hàng đợi chỉ cần đếm số lượng thay vì mô phỏng từng người.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation)
- [258. Add Digits](05-toan-va-bit.md#p0258) (Math, Simulation)
- [412. Fizz Buzz](#p0412) (Math, Simulation)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Math, Simulation)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Math, Simulation)

---

## <a id="p4134"></a>4134. K-Step Array Simulation

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/k-step-array-simulation/) · [Lời giải 4 ngôn ngữ](../../easy/4134-k-step-array-simulation/) · **[▶ Xem hoạt hình](../../easy/4134-k-step-array-simulation/animation.html)**

### Bài toán hỏi gì

Lặp `k` lần một quy tắc cục bộ: ở mỗi bước, phần tử nào lớn hơn hẳn hàng xóm bên trái thì tăng 1, phần tử nào không lớn hơn hàng xóm bên phải thì giảm 1, mọi so sánh dựa trên mảng ở đầu bước. Trả về mảng sau đúng `k` bước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `simulateArray(nums: int[], k: int) → int[]`

```text
nums = [3, 1, 2, 4, 2], k = 1
→ [3, 0, 2, 5, 2]

nums = [1, 1, 2, 2], k = 2
→ [-1, -1, 2, 2]

nums = [5, 5], k = 3
→ [2, 7]
```

### Giải thích ví dụ

Số `1` không lớn hơn số `2` bên phải nên giảm thành 0. Số `2` ở giữa vừa lớn hơn `1` bên trái (tăng 1), vừa không lớn hơn `4` bên phải (giảm 1), nên giữ nguyên. Số `4` lớn hơn `2` bên trái nên thành 5. Hai số ở hai đầu không đổi, được `[3, 0, 2, 5, 2]`.

### Giới hạn

- `2 ≤ n = nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 100`
- `1 ≤ k ≤ 100`

### Cách nghĩ

- Ràng buộc nhỏ (`n, k ≤ 100`), nên **mô phỏng trực tiếp** O(n · k) là lời giải đúng đắn.
- Điểm duy nhất cần cẩn thận là chữ **"đồng thời"**: mọi so sánh trong một bước phải đọc giá trị **cũ**. Nếu sửa trực tiếp trên mảng đang đọc, phần tử `i` sẽ so sánh với `nums[i − 1]` đã bị sửa, cho kết quả sai.
- Cách khắc phục chuẩn: **bộ đệm đôi**. Đọc từ `cur`, ghi vào bản sao `nxt`, cuối bước gán `cur = nxt`.
- Hai quy tắc độc lập với nhau: một phần tử có thể vừa tăng vừa giảm (tổng thay đổi 0).

### Kiến thức cần có trước

- Sao chép mảng và tránh dùng chung tham chiếu.
- Kỹ thuật bộ đệm đôi cho mô phỏng cập nhật đồng thời, như trong [289. Game of Life](#p0289).

### Ý tưởng và sơ đồ

Một bước với `[3, 1, 2, 4, 2]`:

```mermaid
flowchart LR
    A["i=0: 3<br/>3 ≤ 1? không<br/>giữ 3"] --> B["i=1: 1<br/>1 > 3? không, 1 ≤ 2? có<br/>thành 0"]
    B --> C["i=2: 2<br/>2 > 1 có, 2 ≤ 4 có<br/>giữ 2"]
    C --> D["i=3: 4<br/>4 > 2 có, 4 ≤ 2 không<br/>thành 5"]
    D --> E["i=4: 2<br/>2 > 4? không<br/>giữ 2"]
    E --> R(["[3, 0, 2, 5, 2]"])
```

Vòng lặp mô phỏng:

```mermaid
flowchart TD
    S["cur = bản sao nums"] --> L{"Đã đủ k bước?"}
    L -- "Rồi" --> R(["Trả về cur"])
    L -- "Chưa" --> N["nxt = bản sao cur"]
    N --> U["Với mỗi i: so sánh trên cur,<br/>sửa nxt[i]"]
    U --> G["cur = nxt"]
    G --> L
```

### Các bước giải

1. `cur` = bản sao của `nums`.
2. Lặp `k` lần: tạo `nxt` = bản sao `cur`; với mỗi `i`, nếu `i > 0` và `cur[i] > cur[i − 1]` thì `nxt[i] += 1`; nếu `i < n − 1` và `cur[i] ≤ cur[i + 1]` thì `nxt[i] −= 1`; rồi `cur = nxt`.
3. Trả về `cur`.

### Độ phức tạp

- **Thời gian:** O(n · k).
- **Bộ nhớ:** O(n) cho hai mảng.

### Sau bài này bạn nên biết

- "Cập nhật đồng thời" = đọc trạng thái cũ, ghi trạng thái mới: dùng hai mảng hoặc mã hóa trạng thái cũ ngay trong ô.
- Chú ý dấu so sánh không đối xứng: bên trái là `>` (chặt), bên phải là `≤` (không chặt).
- Giá trị có thể âm sau vài bước; đề không giới hạn ở số dương.

### Bài nâng cao gợi ý

- [289. Game of Life](#p0289): cập nhật đồng thời trên lưới, có thể làm tại chỗ bằng mã hóa trạng thái.
- [957. Prison Cells After N Days](05-toan-va-bit.md#p0957): mô phỏng nhiều bước với `n` rất lớn, cần phát hiện chu kỳ.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](#p0054) (Array, Simulation)
- [59. Spiral Matrix II](#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](#p0289) (Array, Simulation)
- [495. Teemo Attacking](#p0495) (Array, Simulation)
- [498. Diagonal Traverse](#p0498) (Array, Simulation)
