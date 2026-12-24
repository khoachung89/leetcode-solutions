# Chương 11. Tham lam

Thuật toán tham lam (greedy) xây lời giải từng bước, mỗi bước chọn phương án **tốt nhất ngay lúc đó** và không bao giờ quay lại sửa. Khi đúng, nó thường cho lời giải O(n) hoặc O(n log n) rất ngắn. Cái khó không nằm ở code mà ở chỗ **chứng minh lựa chọn cục bộ không làm hỏng kết quả toàn cục**: nhiều bài trông có vẻ tham lam được nhưng thực ra cần quy hoạch động.

## Kiến thức nền

- **Tính chất lựa chọn tham lam:** tồn tại một lời giải tối ưu bắt đầu bằng đúng lựa chọn tham lam.
- **Cấu trúc con tối ưu:** sau lựa chọn đó, phần còn lại là một bài toán con cùng dạng.
- **Lập luận trao đổi (exchange argument):** lấy một lời giải tối ưu bất kỳ, chỉ ra có thể đổi bước đầu của nó thành bước tham lam mà không làm kết quả tệ hơn.
- **Lập luận "luôn đi trước" (stays ahead):** chứng minh sau mỗi bước, trạng thái của thuật toán tham lam không tệ hơn của bất kỳ lời giải nào khác (ví dụ: luôn với xa hơn).
- **Phản ví dụ:** trước khi tin vào một ý tưởng tham lam, hãy thử vài ví dụ nhỏ tìm cách làm nó sai. Nếu tìm được, chuyển sang quy hoạch động.

## Các mẫu tư duy thường gặp

1. **Theo dõi biên xa nhất (frontier):** khi tập trạng thái đạt được luôn là một đoạn liên tục `0..reach`, một con số `reach` đủ mô tả mọi thứ; không cần mảng đánh dấu.
2. **BFS theo tầng ngầm định:** nếu mỗi "tầng" (các vị trí đạt được với cùng số bước) là một đoạn liên tục, ta thay hàng đợi bằng hai biên `currentEnd` và `farthest`, và đếm số tầng.
3. **Sắp xếp rồi chọn:** với các bài về khoảng (interval), sắp theo điểm kết thúc rồi chọn tham lam thường là chìa khóa.
4. **So sánh với quy hoạch động:** nếu bài có lời giải quy hoạch động O(n²) với `dp[i]` phụ thuộc mọi `dp[j]` trước đó, hãy hỏi liệu chỉ "lựa chọn tốt nhất" có quan trọng không. Nếu có, tham lam rút xuống O(n).

```mermaid
flowchart TD
    P["Bài toán tối ưu / khả thi"] --> Q1{"Có lựa chọn cục bộ<br/>'hiển nhiên tốt nhất'?"}
    Q1 -- "Không" --> DP["Thử quy hoạch động hoặc quay lui"]
    Q1 -- "Có" --> Q2{"Tìm được phản ví dụ nhỏ?"}
    Q2 -- "Có" --> DP
    Q2 -- "Không" --> Q3{"Tập trạng thái đạt được<br/>là một đoạn liên tục?"}
    Q3 -- "Có, hỏi đạt được không" --> F["Theo dõi biên xa nhất"]
    Q3 -- "Có, hỏi số bước ít nhất" --> B["BFS theo tầng bằng hai biên"]
    Q3 -- "Không" --> Q4{"Dữ liệu là các khoảng / công việc?"}
    Q4 -- "Có" --> S["Sắp xếp theo điểm kết thúc rồi chọn"]
    Q4 -- "Không" --> PR["Chứng minh bằng trao đổi<br/>hoặc 'luôn đi trước' rồi mới code"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 45 | [Jump Game II](#p0045) | Trung bình | Greedy level-by-level BFS over reachable index windows |
| 55 | [Jump Game](#p0055) | Trung bình | Greedy scan tracking the farthest reachable index |
| 122 | [Best Time to Buy and Sell Stock II](#p0122) | Trung bình | Greedy: sum every positive day-to-day difference |
| 134 | [Gas Station](#p0134) | Trung bình | Greedy single pass: reset the start when the tank goes negative |
| 135 | [Candy](#p0135) · [▶ Hoạt hình](../../hard/0135-candy/animation.html) | Khó | Two greedy passes, left-to-right then right-to-left |
| 179 | [Largest Number](#p0179) | Trung bình | Sort by the concatenation comparator a+b vs b+a |
| 321 | [Create Maximum Number](#p0321) · [▶ Hoạt hình](../../hard/0321-create-maximum-number/animation.html) | Khó | Split k, monotonic-stack pick, greedy suffix merge |
| 330 | [Patching Array](#p0330) · [▶ Hoạt hình](../../hard/0330-patching-array/animation.html) | Khó | Greedy reach of covered sums [1, miss) |
| 334 | [Increasing Triplet Subsequence](#p0334) | Trung bình | Greedy: track smallest first and second |
| 376 | [Wiggle Subsequence](#p0376) | Trung bình | Two-state DP (last step up / down) in O(1) space |
| 406 | [Queue Reconstruction by Height](#p0406) | Trung bình | Sort tallest first, insert at index k |
| 435 | [Non-overlapping Intervals](#p0435) | Trung bình | Greedy: sort by end, keep the earliest-ending compatible interval |
| 452 | [Minimum Number of Arrows to Burst Balloons](#p0452) | Trung bình | Greedy by earliest end after sorting |
| 502 | [IPO](#p0502) · [▶ Hoạt hình](../../hard/0502-ipo/animation.html) | Khó | Greedy: sort by capital, max-heap of affordable profits |
| 517 | [Super Washing Machines](#p0517) · [▶ Hoạt hình](../../hard/0517-super-washing-machines/animation.html) | Khó | Greedy bound on boundary flow and per-machine surplus |
| 605 | [Can Place Flowers](#p0605) | Dễ | Greedy left-to-right planting at every legal empty plot |
| 621 | [Task Scheduler](#p0621) | Trung bình | Counting formula: frames built around the most frequent task |
| 630 | [Course Schedule III](#p0630) · [▶ Hoạt hình](../../hard/0630-course-schedule-iii/animation.html) | Khó | Sort by deadline, max-heap of durations, drop the longest when late |
| 649 | [Dota2 Senate](#p0649) | Trung bình | Two queues of turn indices (greedy ban of the next opponent) |
| 659 | [Split Array into Consecutive Subsequences](#p0659) | Trung bình | Greedy with counts of unused values and of runs ending at each value |
| 665 | [Non-decreasing Array](#p0665) | Trung bình | Greedy single pass: at the one drop, lower the left value if possible, else raise the right |
| 757 | [Set Intersection Size At Least Two](#p0757) · [▶ Hoạt hình](../../hard/0757-set-intersection-size-at-least-two/animation.html) | Khó | Greedy by right end, keeping the two largest chosen points |
| 763 | [Partition Labels](#p0763) | Trung bình | Greedy scan using each letter's last occurrence |
| 765 | [Couples Holding Hands](#p0765) · [▶ Hoạt hình](../../hard/0765-couples-holding-hands/animation.html) | Khó | Greedy swap with a position index (cycles of couples) |
| 767 | [Reorganize String](#p0767) | Trung bình | Count letters, fill even slots then odd slots starting with the commonest |
| 846 | [Hand of Straights](#p0846) | Trung bình | Greedy: the smallest card left must start a group |
| 857 | [Minimum Cost to Hire K Workers](#p0857) | Khó | Sort by wage/quality ratio, max-heap keeps the k smallest qualities |
| 860 | [Lemonade Change](#p0860) | Dễ | Greedy change-making, paying back a 10 before two 5s |
| 861 | [Score After Flipping Matrix](#p0861) | Trung bình | Greedy: make every row start with 1, then flip columns to a majority of 1s |
| 870 | [Advantage Shuffle](#p0870) | Trung bình | Greedy: strongest beats strongest it can, else sacrifice the weakest |
| 871 | [Minimum Number of Refueling Stops](#p0871) | Khó | Greedy with a max-heap of passed stations |
| 945 | [Minimum Increment to Make Array Unique](#p0945) | Trung bình | Sort, then greedy next free value |
| 1005 | [Maximize Sum Of Array After K Negations](#p1005) | Dễ | Greedy: sort, flip negatives, spend leftover flips on the smallest value |
| 1013 | [Partition Array Into Three Parts With Equal Sum](#p1013) | Dễ | Prefix sums with a greedy scan for the two cut points |
| 1024 | [Video Stitching](#p1024) | Trung bình | Greedy interval cover (Jump Game II style) |
| 1029 | [Two City Scheduling](#p1029) | Trung bình | Greedy: sort by cost difference |
| 1053 | [Previous Permutation With One Swap](#p1053) | Trung bình | Greedy: rightmost descent, swap with the leftmost copy of the largest smaller value |
| 1054 | [Distant Barcodes](#p1054) | Trung bình | Fill even then odd slots by frequency |
| 1144 | [Decrease Elements To Make Array Zigzag](#p1144) | Trung bình | Greedy: try both parities, lower each valley below its neighbours |
| 1253 | [Reconstruct a 2-Row Binary Matrix](#p1253) | Trung bình | Greedy: place the forced 2-columns, then split the 1-columns |
| 1288 | [Remove Covered Intervals](#p1288) | Trung bình | Sort by start, longest first, and track the furthest end |
| 1296 | [Divide Array in Sets of K Consecutive Numbers](#p1296) | Trung bình | Greedy from the smallest value with a count map |
| 1326 | [Minimum Number of Taps to Open to Water a Garden](#p1326) | Khó | Interval cover as Jump Game II greedy |
| 1338 | [Reduce Array Size to The Half](#p1338) | Trung bình | Greedy: remove the most frequent values first |
| 1353 | [Maximum Number of Events That Can Be Attended](#p1353) | Trung bình | Day sweep with a min-heap of end days (earliest deadline first) |
| 1354 | [Construct Target Array With Multiple Sums](#p1354) | Khó | Reverse simulation with a max-heap and modulo |
| 1383 | [Maximum Performance of a Team](#p1383) | Khó | Sort by efficiency and keep top-k speeds in a min-heap |
| 1386 | [Cinema Seat Allocation](#p1386) | Trung bình | Per-row bitmask of reserved seats |
| 1402 | [Reducing Dishes](#p1402) | Khó | Sort descending, add dishes while the running suffix sum stays positive |
| 1403 | [Minimum Subsequence in Non-Increasing Order](#p1403) | Dễ | Sort descending, take largest until sum exceeds the rest |
| 1465 | [Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts](#p1465) | Trung bình | Sort cuts, multiply the widest gap in each direction |
| 1488 | [Avoid Flood in The City](#p1488) | Trung bình | Greedy: earliest free dry day after the lake filled, found with union-find |
| 1502 | [Can Make Arithmetic Progression From Sequence](#p1502) | Dễ | Sort, then check every gap equals the first |
| 1505 | [Minimum Possible Integer After at Most K Adjacent Swaps On Digits](#p1505) | Khó | Greedy smallest reachable digit, with a Fenwick tree for its current distance |
| 1509 | [Minimum Difference Between Largest and Smallest Value in Three Moves](#p1509) | Trung bình | Sort and try the four ways to drop three extremes |
| 1526 | [Minimum Number of Increments on Subarrays to Form a Target Array](#p1526) | Khó | Greedy: sum of the rises between neighbours |
| 1529 | [Minimum Suffix Flips](#p1529) | Trung bình | Count the changes between neighbours, starting from '0' |
| 1535 | [Find the Winner of an Array Game](#p1535) | Trung bình | One-pass champion tracking with a win streak counter |
| 1536 | [Minimum Swaps to Arrange a Binary Grid](#p1536) | Trung bình | Greedy: trailing-zero counts, bubble the nearest fitting row up |
| 1540 | [Can Convert String in K Moves](#p1540) | Trung bình | Count positions per shift amount; repeated shifts wait 26 moves each |
| 1561 | [Maximum Number of Coins You Can Get](#p1561) | Trung bình | Sort; give Bob the smallest third and take every second pile of the rest |
| 1578 | [Minimum Time to Make Rope Colorful](#p1578) | Trung bình | Greedy: keep the costliest balloon of each run |
| 1605 | [Find Valid Matrix Given Row and Column Sums](#p1605) | Trung bình | Greedy min(row, column) fill, northwest-corner walk |
| 1619 | [Mean of Array After Removing Some Elements](#p1619) | Dễ | Sort, drop 5% at each end, average the rest |
| 1637 | [Widest Vertical Area Between Two Points Containing No Points](#p1637) | Dễ | Sort x-coordinates, largest adjacent gap |
| 1642 | [Furthest Building You Can Reach](#p1642) | Trung bình | Greedy: ladders on the largest climbs via a min-heap |
| 1647 | [Minimum Deletions to Make Character Frequencies Unique](#p1647) | Trung bình | Greedy over sorted frequencies with a shrinking cap |
| 1653 | [Minimum Deletions to Make String Balanced](#p1653) | Trung bình | One-pass DP: delete this 'a' or all earlier 'b's |
| 1663 | [Smallest String With A Given Numeric Value](#p1663) | Trung bình | Greedy: start with all 'a', pour the rest into the right end |
| 1665 | [Minimum Initial Energy to Finish Tasks](#p1665) | Khó | Greedy: sort by slack (minimum - actual), exchange argument |
| 1686 | [Stone Game VI](#p1686) | Trung bình | Greedy by combined value a + b |
| 1701 | [Average Waiting Time](#p1701) | Trung bình | Simulate the chef's clock in one pass |
| 1710 | [Maximum Units on a Truck](#p1710) | Dễ | Greedy: sort by units per box, fill from the top |
| 1753 | [Maximum Score From Removing Stones](#p1753) | Trung bình | Greedy math: largest pile versus the other two |
| 1775 | [Equal Sum Arrays With Minimum Number of Operations](#p1775) | Trung bình | Greedy on counted gains, largest first |
| 1798 | [Maximum Number of Consecutive Values You Can Make](#p1798) | Trung bình | Sort and grow the reachable prefix |
| 1827 | [Minimum Operations to Make the Array Increasing](#p1827) | Dễ | Greedy: raise each element to just above its predecessor |
| 1833 | [Maximum Ice Cream Bars](#p1833) | Trung bình | Greedy cheapest-first with counting sort |
| 1840 | [Maximum Building Height](#p1840) | Khó | Sort limits, propagate them left and right, then peak between neighbours |
| 1887 | [Reduction Operations to Make the Array Elements Equal](#p1887) | Trung bình | Sort, then count distinct values below each element |
| 1894 | [Find the Student that Will Replace the Chalk](#p1894) | Trung bình | Skip full rounds with modulo, then one scan |
| 1899 | [Merge Triplets to Form Target Triplet](#p1899) | Trung bình | Greedy: keep only triplets bounded by the target |
| 1909 | [Remove One Element to Make the Array Strictly Increasing](#p1909) | Dễ | One pass, decide which side of the first drop to remove |
| 1921 | [Eliminate Maximum Number of Monsters](#p1921) | Trung bình | Greedy by arrival time (counting sort) |
| 1927 | [Sum Game](#p1927) | Trung bình | Mirror-strategy argument: Bob wins only if 2 * diff == 9 * (extra '?' count) |
| 1936 | [Add Minimum Number of Rungs](#p1936) | Trung bình | Greedy per gap: (gap - 1) // dist extra rungs |
| 1953 | [Maximum Number of Weeks for Which You Can Work](#p1953) | Trung bình | Greedy: compare the largest count with the sum of the rest |
| 1968 | [Array With Elements Not Equal to Average of Neighbors](#p1968) | Trung bình | Sort, then swap neighbouring pairs to make a zigzag |
| 1975 | [Maximum Matrix Sum](#p1975) | Trung bình | Greedy: parity of negatives, sacrifice the smallest magnitude |
| 1982 | [Find Array Given Subset Sums](#p1982) | Khó | Peel one element per round: gap of the two smallest sums, split into pairs, keep the half with 0 |
| 2016 | [Maximum Difference Between Increasing Elements](#p2016) | Dễ | One pass keeping the running minimum |
| 2017 | [Grid Game](#p2017) | Trung bình | Try every turn column with prefix and suffix sums, minimize the max |
| 2033 | [Minimum Operations to Make a Uni-Value Grid](#p2033) | Trung bình | Same remainder check, then move everything to the median |
| 2078 | [Two Furthest Houses With Different Colors](#p2078) | Dễ | Greedy: pair each house with the first or last house |
| 2079 | [Watering Plants](#p2079) | Trung bình | Simulation, adding 2i steps for each refill |
| 2086 | [Minimum Number of Food Buckets to Feed the Hamsters](#p2086) | Trung bình | Greedy: prefer the empty cell to the right |
| 2087 | [Minimum Cost Homecoming of a Robot in a Grid](#p2087) | Trung bình | Greedy: sum the rows and columns that must be entered |
| 2099 | [Find Subsequence of Length K With the Largest Sum](#p2099) | Dễ | Pick the k largest by index, then restore original order |
| 2126 | [Destroying Asteroids](#p2126) | Trung bình | Sort and absorb the smallest first (greedy) |
| 2131 | [Longest Palindrome by Concatenating Two Letter Words](#p2131) | Trung bình | Count words, pair each with its reverse |
| 2136 | [Earliest Possible Day of Full Bloom](#p2136) | Khó | Greedy: sort by grow time descending (exchange argument) |
| 2139 | [Minimum Moves to Reach Target Score](#p2139) | Trung bình | Greedy backwards: halve when even, else subtract one |
| 2145 | [Count the Hidden Sequences](#p2145) | Trung bình | Prefix sums: span of the shape versus the allowed range |
| 2171 | [Removing Minimum Number of Magic Beans](#p2171) | Trung bình | Sort, then try each value as the common level |
| 2178 | [Maximum Split of Positive Even Integers](#p2178) | Trung bình | Greedy: take 2, 4, 6, ... and fold the remainder into the last |
| 2195 | [Append K Integers With Minimal Sum](#p2195) | Trung bình | Sort distinct values and slide the 1..k window (arithmetic series) |
| 2202 | [Maximize the Topmost Element After K Moves](#p2202) | Trung bình | Case analysis on k: max of first k-1 or nums[k] |
| 2216 | [Minimum Deletions to Make Array Beautiful](#p2216) | Trung bình | Greedy scan tracking the shifted index parity |
| 2224 | [Minimum Number of Operations to Convert Time](#p2224) | Dễ | Greedy with the largest step first |
| 2234 | [Maximum Total Beauty of the Gardens](#p2234) | Khó | Enumerate how many gardens to complete; binary search the best minimum over prefix sums |
| 2279 | [Maximum Bags With Full Capacity of Rocks](#p2279) | Trung bình | Greedy: fill the bags needing the fewest rocks first |
| 2285 | [Maximum Total Importance of Roads](#p2285) | Trung bình | Greedy: larger values to higher-degree cities after sorting degrees |
| 2294 | [Partition Array Such That Maximum Difference Is K](#p2294) | Trung bình | Sort, then greedily open a group at the smallest unplaced value |
| 2333 | [Minimum Sum of Squared Difference](#p2333) | Trung bình | Binary search on the cap for the largest gaps |
| 2335 | [Minimum Amount of Time to Fill Cups](#p2335) | Dễ | Greedy lower bound: max(largest, ceil(sum / 2)) |
| 2350 | [Shortest Impossible Sequence of Rolls](#p2350) | Khó | Greedy: count blocks that contain every face |
| 2366 | [Minimum Replacements to Sort the Array](#p2366) | Khó | Greedy right to left, splitting into the fewest even pieces |
| 2383 | [Minimum Hours of Training to Win a Competition](#p2383) | Dễ | Greedy: energy from the total, experience topped up just in time |
| 2405 | [Optimal Partition of String](#p2405) | Trung bình | Greedy cut with a letter bitmask |
| 2410 | [Maximum Matching of Players With Trainers](#p2410) | Trung bình | Sort both, greedy two pointers |
| 2412 | [Minimum Money Required Before Transactions](#p2412) | Khó | Greedy: total loss plus the worst final transaction |
| 2429 | [Minimize XOR](#p2429) | Trung bình | Greedy bit placement from high to low |
| 2449 | [Minimum Number of Operations to Make Arrays Similar](#p2449) | Khó | Sort by parity and pair up |
| 2486 | [Append Characters to String to Make Subsequence](#p2486) | Trung bình | Two pointers: greedy subsequence matching of t's prefix |
| 2491 | [Divide Players Into Teams of Equal Skill](#p2491) | Trung bình | Sort and pair smallest with largest |
| 2497 | [Maximum Star Sum of a Graph](#p2497) | Trung bình | Greedy: top k positive neighbours per centre |
| 2498 | [Frog Jump II](#p2498) | Trung bình | Greedy: alternate stones, max gap of i to i+2 |
| 2499 | [Minimum Total Cost to Make Arrays Unequal](#p2499) | Khó | Majority value among clashes, cheapest helpers greedily |
| 2541 | [Minimum Operations to Make Array Equal II](#p2541) | Trung bình | Balance of surplus and deficit in steps of k |
| 2554 | [Maximum Number of Integers to Choose From a Range I](#p2554) | Trung bình | Greedy: take smallest allowed numbers first |
| 2561 | [Rearranging Fruits](#p2561) | Khó | Count surplus, pair cheapest with dearest, or swap via the global minimum |
| 2567 | [Minimum Score by Changing Two Elements](#p2567) | Trung bình | Sort and try the three ways to drop two extremes |
| 2576 | [Find the Maximum Number of Marked Indices](#p2576) | Trung bình | Sort, then greedily pair the smaller half with the larger half |
| 2587 | [Rearrange Array to Maximize Prefix Score](#p2587) | Trung bình | Greedy: sort descending, count positive prefix sums |
| 2589 | [Minimum Time to Complete All Tasks](#p2589) | Khó | Greedy by end time, fill latest free seconds |
| 2607 | [Make K-Subarray Sums Equal](#p2607) | Trung bình | Split into gcd(n, k) cyclic classes, move each to its median |
| 2611 | [Mice and Cheese](#p2611) | Trung bình | Give mouse 2 everything, then switch the k largest differences |
| 2656 | [Maximum Sum With Exactly K Elements](#p2656) | Dễ | Greedy: always take the maximum (arithmetic series) |
| 2663 | [Lexicographically Smallest Beautiful String](#p2663) | Khó | Greedy: bump the rightmost possible character, refill with the smallest letters |
| 2679 | [Sum in a Matrix](#p2679) | Trung bình | Sort each row, then take column maxima |
| 2680 | [Maximum OR](#p2680) | Trung bình | Greedy: all doublings on one element, prefix and suffix OR |
| 2706 | [Buy Two Chocolates](#p2706) | Dễ | One pass for the two smallest values |
| 2708 | [Maximum Strength of a Group](#p2708) | Trung bình | Greedy product: drop zeros and the negative closest to zero when negatives are odd |
| 2734 | [Lexicographically Smallest String After Substring Operation](#p2734) | Trung bình | Greedy: decrement the first run of non-'a' letters |
| 2745 | [Construct the Longest New String](#p2745) | Trung bình | Closed-form count: alternate AA/BB, append all AB |
| 2789 | [Largest Element in an Array after Merge Operations](#p2789) | Trung bình | Greedy right-to-left accumulation |
| 2813 | [Maximum Elegance of a K-Length Subsequence](#p2813) | Khó | Greedy top-k by profit, then swap cheapest duplicates for new categories |
| 2835 | [Minimum Operations to Form Subsequence With Target Sum](#p2835) | Khó | Greedy over target bits from low to high, carrying spare powers up |
| 2842 | [Count K-Subsequences of a String With Maximum Beauty](#p2842) | Khó | Greedy top-k frequencies with combinations |
| 2895 | [Minimum Processing Time](#p2895) | Trung bình | Sort both, pair earliest processor with longest tasks |
| 2918 | [Minimum Equal Sum of Two Arrays After Replacing Zeros](#p2918) | Trung bình | Compare minimum sums with zeros set to 1 |
| 2931 | [Maximum Spending After Buying Items](#p2931) | Khó | Greedy: buy cheapest first, by sorting all items |
| 2934 | [Minimum Operations to Maximize Last Elements in Arrays](#p2934) | Trung bình | Enumerate whether the last pair is swapped, then greedy per index |
| 2943 | [Maximize Area of Square Hole in Grid](#p2943) | Trung bình | Sort and find the longest run of consecutive bars |
| 2952 | [Minimum Number of Coins to be Added](#p2952) | Trung bình | Greedy reachable-sum range (patching) |
| 2966 | [Divide Array Into Arrays With Max Difference](#p2966) | Trung bình | Sort, then cut into consecutive triples |
| 2971 | [Find Polygon With the Largest Perimeter](#p2971) | Trung bình | Sort, then prefix sum check for the longest side |
| 3066 | [Minimum Operations to Exceed Threshold Value II](#p3066) | Trung bình | Min-heap simulation |
| 3068 | [Find the Maximum Sum of Node Values](#p3068) | Khó | Greedy XOR with parity fix-up |
| 3075 | [Maximize Happiness of Selected Children](#p3075) | Trung bình | Sort descending, greedy |
| 3081 | [Replace Question Marks in String to Minimize Its Value](#p3081) | Trung bình | Greedy least-frequent letter, then sort |
| 3092 | [Most Frequent IDs](#p3092) | Trung bình | Max-heap with lazy deletion |
| 3106 | [Lexicographically Smallest String After Operations With Constraint](#p3106) | Trung bình | Greedy left to right with cyclic distance |
| 3107 | [Minimum Operations to Make Median of Array Equal to K](#p3107) | Trung bình | Sort, then fix the median and the values that cross k |
| 3111 | [Minimum Rectangles to Cover Points](#p3111) | Trung bình | Sort x-coordinates, greedy interval covering |
| 3139 | [Minimum Cost to Equalize Array](#p3139) | Khó | Enumerate the final value, pair increments greedily |
| 3219 | [Minimum Cost for Cutting Cake II](#p3219) | Khó | Greedy: cut the most expensive line first |
| 3228 | [Maximum Number of Operations to Move Ones to the End](#p3228) | Trung bình | Greedy counting of ones before each zero block |
| 3264 | [Final Array State After K Multiplication Operations I](#p3264) | Dễ | Simulation: multiply the first minimum k times |
| 3266 | [Final Array State After K Multiplication Operations II](#p3266) | Khó | Heap simulation until a round-robin cycle, then fast power |
| 3273 | [Minimum Amount of Damage Dealt to Bob](#p3273) | Khó | Exchange-argument greedy sort |
| 3301 | [Maximize the Total Height of Unique Towers](#p3301) | Trung bình | Sort descending and cap each height |
| 3362 | [Zero Array Transformation III](#p3362) | Trung bình | Sweep with a max-heap of right ends, greedily keeping the farthest-reaching queries |
| 3397 | [Maximum Number of Distinct Elements After Operations](#p3397) | Trung bình | Sort and greedily take the smallest free value |
| 3424 | [Minimum Cost to Make Arrays Identical](#p3424) | Trung bình | Compare direct cost with sorted matching plus k |
| 3440 | [Reschedule Meetings for Maximum Free Time II](#p3440) | Trung bình | Prefix and suffix maximum of gaps |
| 3457 | [Eat Pizzas!](#p3457) | Trung bình | Sort, then greedily take the heaviest for odd days |
| 3462 | [Maximum Sum With at Most K Elements](#p3462) | Trung bình | Take each row's best, then the global top k |
| 3478 | [Choose K Elements With Maximum Sum](#p3478) | Trung bình | Sort by key and keep top k in a min-heap |
| 3547 | [Maximum Sum of Edge Values in a Graph](#p3547) | Khó | Greedy zigzag placement around the largest value |
| 3576 | [Transform Array to All Equal Elements](#p3576) | Trung bình | Greedy left-to-right pair flips for each target |
| 3587 | [Minimum Adjacent Swaps to Alternate Parity](#p3587) | Trung bình | Greedy matching of evens to target slots |
| 3627 | [Maximum Median Sum of Subsequences of Size 3](#p3627) | Trung bình | Sort + greedy pick of every second largest |
| 3638 | [Maximum Balanced Shipments](#p3638) | Trung bình | Greedy: close at first drop |
| 3689 | [Maximum Total Subarray Value I](#p3689) | Trung bình | Greedy: reuse the whole array k times |
| 3695 | [Maximize Alternating Sum Using Swaps](#p3695) | Khó | Union-Find components, largest values to even slots |
| 3698 | [Split Array With Minimum Difference](#p3698) | Trung bình | Prefix/suffix monotonic flags with prefix sums |
| 3724 | [Minimum Operations to Transform Array](#p3724) | Trung bình | Sum of distances plus the cheapest moment to copy |
| 3727 | [Maximum Alternating Sum of Squares](#p3727) | Trung bình | Sort squares, largest half gets the plus signs |
| 3767 | [Maximize Points After Choosing K Tasks](#p3767) | Trung bình | Greedy on sorted gains |
| 3776 | [Minimum Moves to Balance Circular Array](#p3776) | Trung bình | Greedy: pull from nearest neighbours outward |
| 3780 | [Maximum Sum of Three Numbers Divisible by Three](#p3780) | Trung bình | Group by remainder, keep top three of each |
| 3781 | [Maximum Score After Binary Swaps](#p3781) | Trung bình | Greedy with a max-heap over the prefix |
| 3788 | [Maximum Score of a Split](#p3788) | Trung bình | Prefix sums with a suffix minimum |
| 3789 | [Minimum Cost to Acquire Required Items](#p3789) | Trung bình | Try the breakpoints of a piecewise-linear cost |
| 3854 | [Minimum Operations to Make Array Parity Alternating](#p3854) | Trung bình | Count mismatches per pattern, then smallest window covering every element's candidates |
| 3868 | [Minimum Cost to Equalize Arrays Using Swaps](#p3868) | Trung bình | Counting surplus copies per value |
| 3872 | [Longest Arithmetic Sequence After Changing At Most One Element](#p3872) | Trung bình | Prefix and suffix runs, enumerate the changed element |
| 3897 | [Maximum Value of Concatenated Binary Segments](#p3897) | Khó | Greedy ordering of segments |
| 3914 | [Minimum Operations to Make Array Non Decreasing](#p3914) | Trung bình | Sum of drops in the difference array |
| 3919 | [Minimum Cost to Move Between Indices](#p3919) | Trung bình | Per-gap cheapest crossing cost with directional prefix sums |
| 3937 | [Minimum Operations to Make Array Modulo Alternating I](#p3937) | Trung bình | Per-parity cost table, enumerate remainder pairs |
| 3942 | [Minimum Operations to Sort a Permutation](#p3942) | Trung bình | BFS over (direction, offset) states |
| 3947 | [Maximum Number of Items From Sale II](#p3947) | Trung bình | Exchange argument: cheapest doubles, then cheapest singles |
| 3948 | [Lexicographically Maximum MEX Array](#p3948) | Khó | Greedy: suffix MEX, shortest prefix reaching it |
| 3951 | [Minimum Energy to Maintain Brightness](#p3951) | Trung bình | Bulbs per unit times merged interval length |
| 3961 | [Maximize Sum of Device Ratings](#p3961) | Trung bình | Greedy exchange argument with a single sink device |
| 3962 | [Maximum Subarray Sum After at Most K Swaps](#p3962) | Khó | Fenwick tree order statistics over value ranks |
| 3974 | [Maximum Total Sum of K Selected Elements](#p3974) | Trung bình | Sort and pair largest values with largest multipliers |
| 3975 | [Filter Occupied Intervals](#p3975) | Trung bình | Sort and merge intervals, then cut out one window |
| 3994 | [Minimum Adjacent Swaps to Partition Array](#p3994) | Trung bình | Count inversions of three labels |
| 4025 | [Minimize the Maximum Waiting Time at Synchronized Traffic Lights](#p4025) | Trung bình | Greedy: longest green |
| 4036 | [Lexicographically Largest String After Pair Transformations](#p4036) | Trung bình | Greedy binary decomposition capped at z |
| 4059 | [Lexicographically Largest Power Array](#p4059) | Khó | Greedy block refinement from the highest bit |
| 4083 | [Minimum Deletions to Make Array Sharp](#p4083) | Dễ | Count equal neighbours |
| 4086 | [Minimum Interval Selection to Cover Target Intervals](#p4086) | Khó | Merge targets + greedy furthest reach |
| 4093 | [Maximize Sum After At Most K Digit Rearrangements](#p4093) | Trung bình | Greedy: take the k largest rearrangement gains |
| 4117 | [Minimum Range After Sum Operations](#p4117) | Trung bình | Invariant after the first move |
| 4121 | [Minimum Cost to Make All Array Elements Equal](#p4121) | Trung bình | Keep the longest usable run of equal values |
| 4123 | [Minimum Cost to Delete Array](#p4123) | Khó | Nested deletions: pick an even number of interior endpoints |
| 4132 | [Valid Prefix Sum Rearrangement](#p4132) | Trung bình | Sort ascending, then fix the one prefix that hits k with a swap |

---

## <a id="p0045"></a>45. Jump Game II

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/jump-game-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0045-jump-game-ii/)

### Bài toán hỏi gì

Mỗi phần tử của mảng cho biết từ chỉ số đó được nhảy về phía trước tối đa bao xa (bất kỳ độ dài nào từ 1 tới giá trị đó). Xuất phát ở chỉ số 0, hãy trả về **số lần nhảy ít nhất** để tới chỉ số cuối; đề đảm bảo luôn tới được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `jump(nums: int[]) → int`

```text
nums = [2, 3, 1, 1, 4]
→ 2

nums = [2, 3, 0, 1, 4]
→ 2

nums = [0]
→ 0
```

### Cách nghĩ

- **Quy hoạch động:** `dp[i]` = số bước ít nhất để tới `i`; với mỗi `i`, cập nhật mọi `j` trong tầm nhảy. Đúng nhưng O(n · max(nums)), xấu nhất O(n²).
- **BFS tường minh:** coi mỗi chỉ số là một đỉnh, mỗi bước nhảy là một cạnh, và tìm đường ngắn nhất bằng BFS. Đúng, nhưng có thể có O(n²) cạnh.
- **Quan sát then chốt:** như bài [55. Jump Game](#p0055), tập chỉ số tới được luôn liên tục. Hơn nữa, tập chỉ số tới được với **đúng `j` bước** (một "tầng" BFS) cũng là một **đoạn liên tục** nằm ngay sau tầng trước. Tầng `j + 1` kéo dài tới `max(i + nums[i])` với `i` thuộc tầng `j`.
- Vì mỗi tầng là một đoạn, ta không cần hàng đợi: chỉ cần hai biên. `currentEnd` = cuối tầng hiện tại, `farthest` = xa nhất tầng kế tiếp với tới. Khi quét tới `currentEnd`, tầng hiện tại đã xét xong: tăng số bước và chuyển sang tầng mới `currentEnd = farthest`.
- Nhìn theo tham lam: mỗi bước nhảy, ta không quyết định nhảy tới đâu cụ thể; ta chỉ ghi nhận "với thêm một bước, xa nhất tới được đâu". Lựa chọn tốt nhất luôn bao trọn mọi lựa chọn khác.

### Kiến thức cần có trước

- Bài [55. Jump Game](#p0055) và ý tưởng biên xa nhất.
- BFS và khái niệm "tầng" (mọi đỉnh cách nguồn cùng số cạnh).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 3, 1, 1, 4]`, các tầng:

```mermaid
flowchart LR
    T0["Tầng 0 (0 bước)<br/>chỉ số 0"] -- "xa nhất 0 + 2 = 2" --> T1["Tầng 1 (1 bước)<br/>chỉ số 1..2"]
    T1 -- "xa nhất max(1 + 3, 2 + 1) = 4" --> T2["Tầng 2 (2 bước)<br/>chỉ số 3..4, có chỉ số cuối"]
    T2 --> R(["Đáp án 2"])
```

Vòng lặp chỉ chạy tới `n - 2`: từ chỉ số cuối không cần nhảy nữa. Nếu chạy tới `n - 1` và chỉ số cuối trùng đúng `currentEnd`, ta sẽ đếm thừa một bước.

```mermaid
flowchart TD
    S["jumps = 0, currentEnd = 0, farthest = 0"] --> L["i từ 0 tới n - 2"]
    L --> U["farthest = max(farthest, i + nums[i])"]
    U --> Q{"i == currentEnd?"}
    Q -- "Có: tầng hiện tại đã xét xong" --> J["jumps += 1<br/>currentEnd = farthest"] --> L
    Q -- "Không" --> L
    L -- "hết vòng" --> OUT(["Trả về jumps"])
```

Lần theo ví dụ: `i=0`: farthest 2, `i == currentEnd = 0` nên jumps = 1, currentEnd = 2. `i=1`: farthest 4. `i=2`: farthest 4, `i == 2` nên jumps = 2, currentEnd = 4. `i=3`: farthest 4. Hết vòng, đáp án 2.

### Các bước giải

1. `jumps = 0`, `currentEnd = 0`, `farthest = 0`.
2. Với `i` từ 0 tới `n - 2`:
   - `farthest = max(farthest, i + nums[i])`.
   - Nếu `i == currentEnd`: `jumps += 1`, `currentEnd = farthest`.
3. Trả về `jumps`.

Mảng một phần tử trả về 0 vì vòng lặp không chạy lần nào.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **BFS theo tầng không cần hàng đợi** khi mỗi tầng là một đoạn liên tục: hai biên là đủ.
- Đường ngắn nhất (số bước ít nhất) trên đồ thị không trọng số là việc của BFS; tham lam ở đây chỉ là BFS được nén lại.
- Cẩn thận ranh giới vòng lặp: dừng ở `n - 2` để không đếm thừa.
- Nếu đề **không** đảm bảo tới được, cần kiểm tra thêm: khi `i == currentEnd` mà `farthest <= i` thì kẹt, trả về -1.

### Bài nâng cao gợi ý

- [55. Jump Game](#p0055): phiên bản chỉ hỏi có tới được không.
- [1024. Video Stitching](#p1024): phủ một đoạn bằng ít đoạn con nhất; cùng mẫu "tầng" sau khi đổi dữ liệu thành tầm với xa nhất.
- [1326. Minimum Number of Taps to Open to Water a Garden](#p1326): đổi mỗi vòi thành một khoảng, đưa về đúng bài này.
- [1345. Jump Game IV](14-do-thi-bfs-dfs.md#p1345): các bước nhảy không còn tạo tầng liên tục, phải dùng BFS thật trên đồ thị.

### Bài liên quan (cùng tag)

- [55. Jump Game](#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Dynamic Programming, Greedy)
- [376. Wiggle Subsequence](#p0376) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)
- [435. Non-overlapping Intervals](#p0435) (Array, Dynamic Programming, Greedy)
- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646) (Array, Dynamic Programming, Greedy)

---

## <a id="p0055"></a>55. Jump Game

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/jump-game/) · [Lời giải 4 ngôn ngữ](../../medium/0055-jump-game/)

### Bài toán hỏi gì

Bạn đứng ở chỉ số đầu tiên của một mảng. Giá trị tại mỗi chỉ số là độ dài bước nhảy **tối đa** được phép từ đó (nhảy ngắn hơn cũng được). Hỏi có thể tới được chỉ số cuối cùng hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canJump(nums: int[]) → bool`

```text
nums = [2, 3, 1, 1, 4]
→ true

nums = [3, 2, 1, 0, 4]
→ false

nums = [0]
→ true
```

### Cách nghĩ

- **Ngây thơ (quay lui):** từ mỗi vị trí thử mọi độ dài nhảy. Số đường đi tăng theo cấp số mũ.
- **Quy hoạch động:** `good[i]` = từ `i` có tới được cuối không; `good[i]` đúng nếu một `j` trong `i+1..i+nums[i]` là `good`. Đúng nhưng O(n²) trong trường hợp xấu.
- **Câu hỏi mở khóa:** tập các chỉ số **đến được** trông như thế nào? Nếu đến được chỉ số `j` thì đến được mọi chỉ số trước `j` (cứ dừng sớm hơn trên đường đi tới `j`). Vậy tập đó luôn là một **đoạn đầu** `0..reach`. Một con số `reach` mô tả toàn bộ thông tin cần thiết.
- Quét từ trái sang phải: nếu `i <= reach` thì `i` đến được, và nó mở rộng biên lên `i + nums[i]`. Nếu gặp `i > reach`, có một "khoảng trống" không ai nhảy qua được: dừng, trả về sai.
- Đây là tham lam theo kiểu "luôn đi trước": ta không chọn đường cụ thể nào, chỉ giữ **biên xa nhất** có thể; không lời giải nào với xa hơn biên đó.

### Kiến thức cần có trước

- Duyệt mảng, cập nhật giá trị lớn nhất.
- Hiểu ý tưởng quy hoạch động "đến được / không đến được" để thấy vì sao tham lam rút gọn được nó.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["reach = 0, i = 0"] --> Q1{"i > reach?"}
    Q1 -- "Có" --> F(["Có khoảng trống: trả về false"])
    Q1 -- "Không" --> U["reach = max(reach, i + nums[i])"]
    U --> Q2{"reach >= n - 1?"}
    Q2 -- "Có" --> T(["Trả về true"])
    Q2 -- "Không" --> N["i = i + 1"] --> Q1
```

Hai ví dụ: `[2, 3, 1, 1, 4]` (được) và `[3, 2, 1, 0, 4]` (không được):

```mermaid
flowchart LR
    subgraph YES["[2, 3, 1, 1, 4]"]
        Y0["i=0: reach = 2"] --> Y1["i=1: reach = 4<br/>4 >= 4: true"]
    end
    subgraph NO["[3, 2, 1, 0, 4]"]
        N0["i=0: reach = 3"] --> N1["i=1: reach = 3"] --> N2["i=2: reach = 3"] --> N3["i=3: reach = 3"] --> N4["i=4 > reach: false"]
    end
```

Ở ví dụ thứ hai, mọi đường đều bị "hút" vào ô số 0 tại chỉ số 3; biên `reach` đứng yên ở 3 và chỉ số 4 nằm ngoài.

### Các bước giải

1. `reach = 0`.
2. Với mỗi chỉ số `i`:
   - Nếu `i > reach`, trả về sai.
   - `reach = max(reach, i + nums[i])`.
   - Nếu `reach >= n - 1`, trả về đúng.
3. Trả về đúng (thực tế vòng lặp đã trả về trước đó).

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi tập trạng thái đạt được là **đoạn liên tục**, hãy nén nó thành một biên; đây là bước then chốt biến quy hoạch động O(n²) thành tham lam O(n).
- Tham lam ở đây không "chọn đường nhảy", mà giữ **thông tin tốt nhất** về mọi đường cùng lúc.
- Ô có giá trị 0 là nguồn duy nhất tạo ra khoảng trống; nghĩ về chúng giúp tự kiểm tra lời giải.
- Có thể quét ngược: giữ `goal` là chỉ số trái nhất đã biết tới được cuối, nếu `i + nums[i] >= goal` thì `goal = i`; cuối cùng kiểm tra `goal == 0`.

### Bài nâng cao gợi ý

- [45. Jump Game II](#p0045): biết chắc tới được, giờ đếm số bước nhảy ít nhất.
- [1306. Jump Game III](14-do-thi-bfs-dfs.md#p1306): nhảy được cả hai chiều với độ dài cố định; tập đạt được không còn liên tục, cần BFS/DFS.
- [1871. Jump Game VII](10-quy-hoach-dong.md#p1871): có ràng buộc độ dài nhảy tối thiểu và ô cấm; cửa sổ trượt kết hợp tổng tiền tố.
- [134. Gas Station](#p0134): một tham lam một lượt khác với lập luận "khoảng trống" tương tự.

### Bài liên quan (cùng tag)

- [45. Jump Game II](#p0045) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Dynamic Programming, Greedy)
- [376. Wiggle Subsequence](#p0376) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)
- [435. Non-overlapping Intervals](#p0435) (Array, Dynamic Programming, Greedy)
- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646) (Array, Dynamic Programming, Greedy)

---

## <a id="p0122"></a>122. Best Time to Buy and Sell Stock II

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0122-best-time-to-buy-and-sell-stock-ii/)

### Bài toán hỏi gì

Vẫn là giá cổ phiếu theo ngày, nhưng giờ được mua bán **bao nhiêu lần cũng được**, miễn là tại mỗi thời điểm chỉ giữ nhiều nhất một cổ phiếu (được bán rồi mua lại trong cùng một ngày). Tìm tổng lãi lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxProfit(prices: int[]) → int`

```text
prices = [7, 1, 5, 3, 6, 4]
→ 7

prices = [1, 2, 3, 4, 5]
→ 4

prices = [7, 6, 4, 3, 1]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia các ngày thành các giao dịch không chồng nhau, số cách tăng theo cấp số mũ.
- **Quan sát then chốt:** một giao dịch mua ngày `a`, bán ngày `b` cho lãi `p[b] - p[a]`, mà con số này **bằng tổng các chênh lệch từng ngày** `(p[a+1]-p[a]) + ... + (p[b]-p[b-1])`. Nói cách khác, mọi giao dịch dài đều là tổng của các "giao dịch một ngày".
- Vậy giao dịch dài không có lợi thế gì hơn các giao dịch một ngày; ngược lại, nếu giữa chừng có ngày giảm giá, giao dịch dài buộc phải "ăn" khoản lỗ đó, còn chuỗi giao dịch một ngày có thể **bỏ qua** nó.
- Kết luận: lấy **mọi** chênh lệch dương, bỏ mọi chênh lệch âm. Đây là lời giải **tham lam** và nó tối ưu vì không có ràng buộc nào ngăn ta lấy từng khoản lời riêng lẻ.
- **Góc nhìn DP (để mở rộng sau này):** mỗi ngày có hai trạng thái, "đang giữ cổ phiếu" và "không giữ". `khong_giu = max(khong_giu, giu + p)`, `giu = max(giu, khong_giu - p)`. Khi thêm phí giao dịch hay ngày nghỉ, tham lam không còn đúng nhưng máy trạng thái này vẫn dùng được.

### Kiến thức cần có trước

- Bài [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): giao dịch một lần và góc nhìn mảng chênh lệch.
- Ý tưởng cơ bản về tham lam: chứng minh lựa chọn cục bộ không làm mất đáp án tối ưu (xem chương Tham lam, [55. Jump Game](#p0055)).

### Ý tưởng và sơ đồ

Với giá `[7, 1, 5, 3, 6, 4]`, chỉ cộng các bước đi lên:

```mermaid
flowchart LR
    A["7"] -- "-6 bỏ" --> B["1"]
    B -- "+4 lấy" --> C["5"]
    C -- "-2 bỏ" --> D["3"]
    D -- "+3 lấy" --> E["6"]
    E -- "-2 bỏ" --> F["4"]
    F --> R(["tổng = 4 + 3 = 7"])
```

Vì sao tách giao dịch không bao giờ thiệt: với giá `[1, 2, 3, 4, 5]`, một giao dịch dài và bốn giao dịch một ngày cho cùng kết quả.

```mermaid
flowchart TD
    L["Mua 1, bán 5<br/>lãi 4"] --- EQ{"bằng nhau"}
    S["(2-1) + (3-2) + (4-3) + (5-4)<br/>= 1 + 1 + 1 + 1 = 4"] --- EQ
    EQ --> K(["Giao dịch dài = tổng các bước lên<br/>có bước xuống thì tách ra để né"])
```

Máy trạng thái hai trạng thái của góc nhìn DP:

```mermaid
stateDiagram-v2
    KhongGiu --> Giu: mua với giá p
    Giu --> KhongGiu: bán với giá p
    KhongGiu --> KhongGiu: nghỉ
    Giu --> Giu: giữ tiếp
```

### Các bước giải

1. Đặt `profit = 0`.
2. Với mỗi `i` từ 1 tới `n - 1`: nếu `prices[i] > prices[i-1]` thì cộng chênh lệch vào `profit`.
3. Trả về `profit`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Phân rã tuyến tính:** khi giá trị của một "đoạn" bằng tổng các bước nhỏ bên trong, hãy suy nghĩ ở mức từng bước.
- Tham lam đúng khi các lựa chọn **độc lập**: lấy khoản lời ngày này không cản trở khoản lời ngày khác.
- Lời giải tham lam cho ra đúng tổng lãi, nhưng không nhất thiết khớp với số giao dịch thực tế (nhiều bước lên liên tiếp tương đương một giao dịch dài).
- Máy trạng thái "giữ / không giữ" là khung chung cho cả họ bài mua bán cổ phiếu; tham lam chỉ là trường hợp đặc biệt khi không có ràng buộc thêm.

### Bài nâng cao gợi ý

- [123. Best Time to Buy and Sell Stock III](10-quy-hoach-dong.md#p0123): giới hạn tối đa hai giao dịch, tham lam không còn đúng, phải dùng DP nhiều trạng thái.
- [188. Best Time to Buy and Sell Stock IV](10-quy-hoach-dong.md#p0188): tổng quát lên k giao dịch.
- [714. Best Time to Buy and Sell Stock with Transaction Fee](10-quy-hoach-dong.md#p0714): mỗi giao dịch mất phí, chính máy trạng thái hai trạng thái ở trên giải được.
- [309. Best Time to Buy and Sell Stock with Cooldown](10-quy-hoach-dong.md#p0309): thêm trạng thái "đang nghỉ" sau khi bán.

### Bài liên quan (cùng tag)

- [45. Jump Game II](#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](#p0055) (Array, Dynamic Programming, Greedy)
- [376. Wiggle Subsequence](#p0376) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)
- [435. Non-overlapping Intervals](#p0435) (Array, Dynamic Programming, Greedy)
- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646) (Array, Dynamic Programming, Greedy)

---

## <a id="p0134"></a>134. Gas Station

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/gas-station/) · [Lời giải 4 ngôn ngữ](../../medium/0134-gas-station/)

### Bài toán hỏi gì

Có `n` trạm xăng xếp thành một vòng tròn. Ở trạm `i` ta đổ được `gas[i]` lít, và chạy từ trạm `i` sang trạm kế tiếp tốn `cost[i]` lít. Xe xuất phát với bình rỗng; hãy tìm trạm xuất phát giúp đi hết một vòng, hoặc trả về -1 nếu không có. Nếu có thì đáp án là duy nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canCompleteCircuit(gas: int[], cost: int[]) → int`

```text
gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]
→ 3

gas = [2, 3, 4], cost = [3, 4, 3]
→ -1

gas = [5], cost = [4]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử từng trạm làm điểm xuất phát, mô phỏng cả vòng. Mỗi lần thử O(n), tổng O(n²).
- **Rút gọn dữ liệu:** với mỗi chặng chỉ cần **lượng lãi ròng** `diff[i] = gas[i] - cost[i]`. Bình xăng tại mọi thời điểm là tổng các `diff` đã đi qua; điều kiện "không bao giờ cạn" là mọi tổng tiền tố (tính từ điểm xuất phát) đều không âm.
- **Câu hỏi 1: khi nào chắc chắn không có lời giải?** Khi tổng tất cả `diff` âm: đi hết vòng thì lượng xăng nhận vào ít hơn lượng tiêu hao, xuất phát ở đâu cũng vậy. Ngược lại, khi tổng không âm thì luôn có lời giải (lập luận ở dưới sẽ chỉ ra nó).
- **Câu hỏi 2, chìa khóa: nếu xuất phát ở `s` và lần đầu bị âm khi rời trạm `i`, ta học được gì?** Mọi trạm `k` nằm giữa `s` và `i` cũng **không** thể là điểm xuất phát. Lý do: khi đi từ `s` tới `k`, bình xăng tại `k` không âm (vì chưa bị âm trước `i`). Xuất phát thẳng từ `k` nghĩa là tới `k` với bình rỗng, tức là **ít hơn hoặc bằng** lượng xăng ta đang có. Đã nhiều xăng hơn mà còn cạn ở `i`, thì ít xăng hơn càng cạn.
- Vậy khi bị âm ở `i`, ta nhảy thẳng ứng viên lên `i + 1` và đặt lại bình về 0. Mỗi trạm chỉ được xét một lần: O(n).
- **Vì sao ứng viên cuối cùng đúng khi tổng không âm?** Từ `start` tới cuối mảng bình không âm (theo cách ta chọn) và còn dư `tank`. Phần đầu vòng `0..start-1` ghép từ các đoạn đã thất bại, mỗi đoạn có tổng âm, nên mọi tiền tố của phần này có tổng ít nhất bằng tổng cả phần, tức `total - tank`. Vậy khi đi tiếp qua phần đầu vòng, bình luôn còn ít nhất `tank + (total - tank) = total ≥ 0`.

Đây là một kiểu tham lam rất giống Kadane ở [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): hễ tổng chạy âm thì bỏ hết phần đã đi, bắt đầu lại.

### Kiến thức cần có trước

- Tổng tiền tố và cách nhìn "bình xăng = tổng tiền tố của lãi ròng".
- Lập luận loại trừ trong thuật toán tham lam (xem [55. Jump Game](#p0055)).
- Ý tưởng "reset khi tổng âm" của thuật toán Kadane ([53. Maximum Subarray](10-quy-hoach-dong.md#p0053)).

### Ý tưởng và sơ đồ

Ví dụ `gas = [1, 2, 3, 4, 5]`, `cost = [3, 4, 5, 1, 2]`, nên `diff = [-2, -2, -2, 3, 3]`, tổng = 0 ≥ 0:

```mermaid
flowchart LR
    I0["i = 0, diff = -2<br/>tank = -2 < 0<br/>start = 1, tank = 0"] --> I1["i = 1, diff = -2<br/>tank = -2 < 0<br/>start = 2, tank = 0"]
    I1 --> I2["i = 2, diff = -2<br/>tank = -2 < 0<br/>start = 3, tank = 0"]
    I2 --> I3["i = 3, diff = 3<br/>tank = 3"]
    I3 --> I4["i = 4, diff = 3<br/>tank = 6"]
    I4 --> R(["total = 0 ≥ 0<br/>Trả về 3"])
```

Lập luận loại trừ, nhìn như một quyết định ở mỗi bước:

```mermaid
flowchart TD
    A["Cộng diff[i] vào total và tank"] --> Q{"tank < 0?"}
    Q -- "Không" --> N["Giữ start, sang i + 1"]
    Q -- "Có" --> X["Mọi trạm từ start đến i<br/>đều không thể xuất phát"]
    X --> R["start = i + 1, tank = 0"]
    N --> A
    R --> A
```

### Các bước giải

1. Khởi tạo `total = 0`, `tank = 0`, `start = 0`.
2. Duyệt `i` từ 0 đến `n - 1`: cộng `gas[i] - cost[i]` vào cả `total` lẫn `tank`.
3. Nếu `tank < 0`: đặt `start = i + 1`, `tank = 0`.
4. Kết thúc: trả về `start` nếu `total >= 0`, ngược lại trả về -1.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ vài biến đếm.

### Sau bài này bạn nên biết

- Biến hai mảng thành **một mảng lãi ròng** thường làm bài toán sáng ra ngay.
- Mẫu lập luận "**nếu ứng viên `s` thất bại ở `i` thì mọi ứng viên giữa `s` và `i` cũng thất bại**" cho phép bỏ qua cả một đoạn, biến O(n²) thành O(n).
- Điều kiện tồn tại (tổng ≥ 0) và việc tìm điểm xuất phát được giải tách rời nhưng trong cùng một lượt.
- Bài vòng tròn không nhất thiết phải nhân đôi mảng: ở đây phần "quay vòng" được lo bằng `total`.

### Bài nâng cao gợi ý

- [135. Candy](#p0135): một bài tham lam khác trên mảng, cần hai lượt quét theo hai chiều.
- [871. Minimum Number of Refueling Stops](#p0871): cũng là đổ xăng, nhưng cần đếm số lần dừng ít nhất; tham lam với hàng đợi ưu tiên.
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): thuật toán Kadane, cùng ý "tổng chạy âm thì bắt đầu lại".
- [45. Jump Game II](#p0045): tham lam theo biên xa nhất, đếm số bước tối thiểu.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)
- [179. Largest Number](#p0179) (Array, Greedy)

---

## <a id="p0135"></a>135. Candy

**Độ khó:** Khó · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/candy/) · [Lời giải 4 ngôn ngữ](../../hard/0135-candy/) · **[▶ Xem hoạt hình](../../hard/0135-candy/animation.html)**

### Bài toán hỏi gì

Một hàng trẻ em, mỗi em có một điểm đánh giá. Phải chia kẹo sao cho mỗi em có ít nhất một cái, và em nào có điểm cao hơn **bạn đứng sát bên** thì phải được nhiều kẹo hơn bạn đó. Tìm tổng số kẹo ít nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `candy(ratings: int[]) → int`

```text
ratings = [1, 0, 2]
→ 5

ratings = [1, 2, 2]
→ 4

ratings = [5]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** cho mọi em 1 kẹo, rồi lặp: thấy cặp kề nhau nào vi phạm thì tăng kẹo cho em điểm cao hơn, đến khi không còn vi phạm. Đúng nhưng có thể cần O(n) vòng, mỗi vòng O(n): O(n²).
- **Quan sát:** mỗi em chịu **hai ràng buộc độc lập**: một từ bạn bên trái, một từ bạn bên phải. Khó ở chỗ hai ràng buộc kéo theo nhau theo cả hai chiều, ví dụ một dốc giảm dài `5, 4, 3, 2, 1` buộc em đầu tiên phải có 5 kẹo, mà thông tin đó đến từ **bên phải**.
- **Câu hỏi then chốt:** nếu chỉ có ràng buộc "hơn bạn bên trái", lời giải tối thiểu là gì? Rất dễ: quét trái sang phải, gặp dốc lên thì `left[i] = left[i-1] + 1`, còn lại là 1. Tương tự, ràng buộc "hơn bạn bên phải" giải bằng một lượt quét phải sang trái.
- **Ghép lại:** mỗi em lấy `max(left[i], right[i])`. Thỏa cả hai ràng buộc vì lấy giá trị lớn hơn không phá vỡ bất đẳng thức nào (nó chỉ làm em ấy nhiều kẹo hơn). Và tối thiểu, vì mỗi giá trị `left[i]`, `right[i]` là **cận dưới bắt buộc**: độ dài dốc lên kết thúc tại `i` từ mỗi phía. Không thể cho ít hơn cận dưới lớn nhất.
- Lượt thứ hai có thể ghi đè lên chính mảng của lượt thứ nhất, nên chỉ cần một mảng.

### Kiến thức cần có trước

- Duyệt mảng theo hai chiều (giống tiền tố / hậu tố).
- Tư duy "cận dưới": đáp án tối thiểu là giá trị nhỏ nhất thỏa mọi cận dưới.
- Một bài tham lam một lượt quen thuộc: [134. Gas Station](#p0134).

### Ý tưởng và sơ đồ

Ví dụ `ratings = [1, 3, 4, 5, 2]`:

```mermaid
flowchart LR
    R["ratings<br/>1 3 4 5 2"] --> L["Lượt trái → phải<br/>1 2 3 4 1"]
    L --> RR["Lượt phải → trái<br/>chỉ em điểm 5 hơn em bên phải:<br/>max(4, 1 + 1) = 4"]
    RR --> F["Kết quả<br/>1 2 3 4 1"]
    F --> S(["Tổng = 11"])
```

Một ví dụ mà lượt thứ hai thật sự thay đổi kết quả: `ratings = [1, 2, 87, 87, 87, 2, 1]`. Các em điểm bằng nhau không ràng buộc gì nhau.

```mermaid
flowchart TD
    A["Sau lượt trái → phải:<br/>1 2 3 1 1 1 1"] --> B["Lượt phải → trái từ cuối:<br/>i = 5: 2 > 1 nên max(1, 2) = 2<br/>i = 4: 87 > 2 nên max(1, 3) = 3"]
    B --> C["i = 3: 87 = 87, giữ 1<br/>i = 2: 87 = 87, giữ 3"]
    C --> D(["Kết quả: 1 2 3 1 3 2 1<br/>Tổng = 13"])
```

### Các bước giải

1. Tạo mảng `candies` toàn số 1.
2. Quét `i` từ 1 đến `n - 1`: nếu `ratings[i] > ratings[i-1]` thì `candies[i] = candies[i-1] + 1`.
3. Quét `i` từ `n - 2` về 0: nếu `ratings[i] > ratings[i+1]` thì `candies[i] = max(candies[i], candies[i+1] + 1)`.
4. Trả về tổng của `candies`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét.
- **Bộ nhớ:** O(n) cho mảng kẹo. Có cách O(1) bằng cách đếm độ dài các dốc lên và dốc xuống, nhưng dễ sai ở đỉnh.

### Sau bài này bạn nên biết

- Ràng buộc **hai phía** thường tách được thành hai ràng buộc **một phía**, mỗi cái giải bằng một lượt quét, rồi kết hợp bằng `max` (hoặc `min`, tích, tùy bài).
- Đây là cùng tinh thần với mảng tiền tố / hậu tố trong [42. Trapping Rain Water](02-hai-con-tro.md#p0042).
- Cẩn thận với giá trị **bằng nhau**: đề chỉ ràng buộc khi điểm **cao hơn hẳn**, nên hai em bằng điểm có thể nhận số kẹo khác nhau.
- Lượt thứ hai phải dùng `max` chứ không ghi đè thẳng, nếu không sẽ phá kết quả của lượt đầu.

### Bài nâng cao gợi ý

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): nước đọng ở mỗi cột phụ thuộc vào cột cao nhất bên trái và bên phải; cùng kỹ thuật hai lượt.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): tích tiền tố nhân tích hậu tố, hai lượt quét ngược chiều.
- [134. Gas Station](#p0134): một bài tham lam trên mảng giải trong một lượt.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [179. Largest Number](#p0179) (Array, Greedy)

---

## <a id="p0179"></a>179. Largest Number

**Độ khó:** Trung bình · **Tag:** Array, String, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-number/) · [Lời giải 4 ngôn ngữ](../../medium/0179-largest-number/)

### Bài toán hỏi gì

Cho một danh sách số nguyên không âm, hãy xếp chúng nối tiếp nhau theo thứ tự sao cho số tạo thành là **lớn nhất**, và trả về số đó dưới dạng chuỗi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestNumber(nums: int[]) → string`

```text
nums = [10, 2]
→ "210"

nums = [3, 30, 34, 5, 9]
→ "9534330"

nums = [0, 0]
→ "0"
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị rồi chọn chuỗi lớn nhất: O(n!·L). Không khả thi.
- **Thử tham lam đơn giản và thấy sai:**
  - Sắp giảm dần theo giá trị: `[10, 2]` cho `"102"`, nhưng `"210"` lớn hơn.
  - Sắp giảm dần theo chuỗi (thứ tự từ điển): `[3, 30]` cho `"303"`, nhưng `"330"` lớn hơn. Chuỗi ngắn là tiền tố của chuỗi dài khiến so sánh từ điển bị lừa.
- **Câu hỏi mở khóa:** đừng so sánh hai số riêng lẻ, hãy hỏi **"khi hai mảnh `a` và `b` đứng cạnh nhau, thứ tự nào tốt hơn?"**. Chỉ cần so sánh hai chuỗi `a + b` và `b + a`. Hai chuỗi này cùng độ dài, nên so sánh chuỗi chính là so sánh số.
- **Vì sao quy tắc cục bộ cho kết quả toàn cục?** Quy tắc "a trước b nếu a+b > b+a" có tính bắc cầu (có thể chứng minh bằng cách xem mỗi mảnh như một phân số tuần hoàn), nên nó là một thứ tự hợp lệ để sắp xếp. Trong thứ tự đó, đổi chỗ bất kỳ hai mảnh kề nhau đều không làm số lớn hơn, nên không có cách xếp nào tốt hơn. Đây là lập luận **trao đổi (exchange argument)** quen thuộc của thuật toán tham lam.
- **Trường hợp biên:** toàn số 0 thì kết quả nối là `"000"`, phải trả về `"0"`.

### Kiến thức cần có trước

- Sắp xếp với hàm so sánh tùy chỉnh (comparator).
- So sánh chuỗi theo thứ tự từ điển.
- Lập luận trao đổi (exchange argument) để chứng minh một thuật toán tham lam là đúng.

### Ý tưởng và sơ đồ

Hàm so sánh quyết định thứ tự của từng cặp:

```mermaid
flowchart TD
    P["Hai mảnh a, b"] --> C{"a+b so với b+a"}
    C -- "a+b lớn hơn" --> A["a đứng trước b"]
    C -- "b+a lớn hơn" --> B["b đứng trước a"]
    C -- "bằng nhau" --> E["thứ tự nào cũng được"]
```

Áp dụng cho các cặp khó trong `[3, 30, 34, 5, 9]`:

```mermaid
flowchart LR
    X1["3 và 30<br/>'330' > '303'<br/>→ 3 trước 30"] --> X2["3 và 34<br/>'334' < '343'<br/>→ 34 trước 3"]
    X2 --> X3["Thứ tự cuối:<br/>9, 5, 34, 3, 30"]
    X3 --> R(["'9534330'"])
```

Cặp `[121, 12]` cũng đáng chú ý: `'12112'` < `'12121'`, nên 12 đứng trước 121, cho `"12121"`.

### Các bước giải

1. Đổi mọi số thành chuỗi.
2. Sắp xếp với quy tắc: `a` trước `b` khi `a + b > b + a`.
3. Nếu chuỗi đầu tiên là `"0"`, mọi phần tử đều là 0: trả về `"0"`.
4. Ngược lại, nối tất cả các chuỗi.

### Độ phức tạp

- **Thời gian:** O(n log n · L), L là số chữ số của số dài nhất; mỗi phép so sánh tạo chuỗi dài tối đa 2L.
- **Bộ nhớ:** O(n · L) cho các chuỗi.

### Sau bài này bạn nên biết

- Khi thứ tự "tự nhiên" không đúng, hãy định nghĩa thứ tự bằng **câu hỏi về hai phần tử kề nhau**; nếu quy tắc đó bắc cầu, sắp xếp sẽ cho lời giải tối ưu.
- Bẫy tiền tố trong so sánh chuỗi (`"3"` và `"30"`) và bẫy toàn số 0.
- Trong C#, dùng `string.CompareOrdinal` để so sánh chữ số theo mã ký tự, tránh ảnh hưởng của văn hóa (culture).

### Bài nâng cao gợi ý

- [402. Remove K Digits](07-ngan-xep.md#p0402): tham lam trên các chữ số với ngăn xếp đơn điệu để tạo số nhỏ nhất.
- [321. Create Maximum Number](#p0321): ghép hai mảng chữ số thành số lớn nhất; khó hơn nhiều, dùng lại ý so sánh chuỗi khi trộn.
- [1029. Two City Scheduling](#p1029): một bài tham lam khác mà thứ tự sắp xếp đến từ lập luận trao đổi hai phần tử.

### Bài liên quan (cùng tag)

- [3035. Maximum Palindromes After Operations](01-mang-va-bang-bam.md#p3035) (Array, Greedy, Sorting, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting, String)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Sorting, String)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)

---

## <a id="p0321"></a>321. Create Maximum Number

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/create-maximum-number/) · [Lời giải 4 ngôn ngữ](../../hard/0321-create-maximum-number/) · **[▶ Xem hoạt hình](../../hard/0321-create-maximum-number/animation.html)**

### Bài toán hỏi gì

Có hai mảng chữ số. Chọn tổng cộng `k` chữ số từ hai mảng (trong mỗi mảng phải giữ nguyên thứ tự ban đầu) để ghép thành số `k` chữ số lớn nhất có thể. Trả về các chữ số của số đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxNumber(nums1: int[], nums2: int[], k: int) → int[]`

```text
nums1 = [3, 4, 6, 5], nums2 = [9, 1, 2, 5, 8, 3], k = 5
→ [9, 8, 6, 5, 3]

nums1 = [6, 7], nums2 = [6, 0, 4], k = 5
→ [6, 7, 6, 0, 4]

nums1 = [3, 9], nums2 = [8, 9], k = 3
→ [9, 8, 9]
```

### Cách nghĩ

- **Vét cạn:** chọn tập con từ mỗi mảng rồi thử mọi cách xen kẽ, số trường hợp bùng nổ theo cấp số mũ.
- **Tách bài toán:** cái khó là ba quyết định đan vào nhau. Hãy gỡ chúng ra:
  1. Lấy bao nhiêu chữ số từ mỗi mảng? Chỉ có tối đa `k + 1` cách chia `i` và `k - i`, cứ thử hết.
  2. Khi đã biết phải lấy đúng `t` chữ số từ **một** mảng, dãy con lớn nhất là gì? Đây là bài "xóa bớt chữ số để được số lớn nhất", giải tham lam bằng **ngăn xếp đơn điệu**: gặp chữ số lớn hơn đỉnh ngăn xếp thì bỏ đỉnh đi (nếu còn quyền bỏ), vì chữ số lớn đứng càng sớm càng tốt.
  3. Ghép hai dãy đã chọn thành dãy lớn nhất: giống bước trộn của merge sort, nhưng tiêu chí là **so sánh cả phần đuôi còn lại**, không chỉ chữ số đầu.
- **Câu hỏi mở khóa:** *"Khi hai chữ số đầu bằng nhau, lấy bên nào?"* Lấy bên có phần đuôi lớn hơn theo thứ tự từ điển, vì bên đó sẽ "mở khóa" chữ số lớn sớm hơn. Ví dụ `[6, 7]` và `[6, 0, 4]`: nếu lấy số 6 của mảng hai trước, ta kẹt với số 0; lấy số 6 của mảng một thì số 7 được đưa lên ngay.
- Tại sao tách được? Vì với một cách chia cố định, dãy tốt nhất từ mỗi mảng luôn là dãy con lớn nhất độ dài đó: thay nó bằng dãy nhỏ hơn không bao giờ làm kết quả trộn lớn hơn.

### Kiến thức cần có trước

- So sánh dãy theo thứ tự từ điển.
- Ngăn xếp đơn điệu (xem [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084) cho mẫu "bỏ phần tử khi gặp phần tử mạnh hơn").
- Trộn hai dãy đã sắp xếp ([88. Merge Sorted Array](02-hai-con-tro.md#p0088)).

### Ý tưởng và sơ đồ

Cấu trúc lời giải gồm ba tầng:

```mermaid
flowchart TD
    S["Thử mọi cách chia: i từ mảng 1, k - i từ mảng 2"] --> P1["pick(nums1, i)<br/>ngăn xếp đơn điệu"]
    S --> P2["pick(nums2, k - i)<br/>ngăn xếp đơn điệu"]
    P1 --> M["merge: lấy từ bên có<br/>phần đuôi lớn hơn"]
    P2 --> M
    M --> C{"Lớn hơn kết quả tốt nhất?"}
    C -- "Có" --> B["Cập nhật best"]
    C -- "Không" --> N["Cách chia tiếp theo"]
    B --> N
```

Chọn 3 chữ số lớn nhất từ `[9, 1, 2, 5, 8, 3]` (được bỏ 3 chữ số):

```mermaid
flowchart LR
    A["9: [9]"] --> B["1: [9, 1]"]
    B --> C["2: bỏ 1 → [9, 2]"]
    C --> D["5: bỏ 2 → [9, 5]"]
    D --> E["8: bỏ 5 → [9, 8]"]
    E --> F["3: [9, 8, 3]<br/>hết quyền bỏ"]
    F --> R(["Kết quả [9, 8, 3]"])
```

### Các bước giải

1. Với mỗi `i` trong khoảng `max(0, k - n2)` đến `min(k, n1)`:
   1. Lấy `a` = dãy con lớn nhất độ dài `i` của `nums1`, `b` = dãy con lớn nhất độ dài `k - i` của `nums2` (ngăn xếp, được phép bỏ `len - t` phần tử).
   2. Trộn: ở mỗi bước so sánh đuôi `a[x:]` với `b[y:]`, lấy phần tử đầu của bên lớn hơn.
   3. Giữ ứng viên lớn nhất.
2. Trả về ứng viên tốt nhất.

### Độ phức tạp

- **Thời gian:** O(k · (m + n + k²)) trong trường hợp xấu nhất: `k + 1` cách chia, mỗi lần chọn là tuyến tính, mỗi lần trộn có thể phải so sánh đuôi O(k) ở mỗi bước. Thực tế gần tuyến tính.
- **Bộ nhớ:** O(m + n + k) cho các dãy tạm.

### Sau bài này bạn nên biết

- **Chia một bài khó thành các bài con quen thuộc** khi có một tham số nhỏ để duyệt (ở đây là cách chia `i`).
- Mẫu **"dãy con lớn nhất / nhỏ nhất độ dài t"** bằng ngăn xếp đơn điệu với ngân sách số phần tử được bỏ.
- Khi trộn tham lam mà hai đầu bằng nhau, **phải nhìn xa hơn** (so sánh cả đuôi). Chỉ so chữ số đầu là lỗi kinh điển của bài này.
- Nhớ giới hạn ngân sách: hết quyền bỏ thì phải giữ lại, và cắt ngăn xếp về đúng `t` phần tử ở cuối.

### Bài nâng cao gợi ý

- [402. Remove K Digits](07-ngan-xep.md#p0402): bài con "chọn dãy nhỏ nhất bằng ngăn xếp" ở dạng thuần túy.
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316): ngăn xếp đơn điệu kèm điều kiện "phần tử này còn xuất hiện về sau không".
- [1673. Find the Most Competitive Subsequence](07-ngan-xep.md#p1673): đúng bước `pick` nhưng lấy dãy nhỏ nhất.

### Bài liên quan (cùng tag)

- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Monotonic Stack, Stack, Two Pointers)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack, Two Pointers)
- [768. Max Chunks To Make Sorted II](07-ngan-xep.md#p0768) (Array, Greedy, Monotonic Stack, Stack)
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769) (Array, Greedy, Monotonic Stack, Stack)
- [962. Maximum Width Ramp](07-ngan-xep.md#p0962) (Array, Monotonic Stack, Stack, Two Pointers)
- [1130. Minimum Cost Tree From Leaf Values](07-ngan-xep.md#p1130) (Array, Greedy, Monotonic Stack, Stack)

---

## <a id="p0330"></a>330. Patching Array

**Độ khó:** Khó · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/patching-array/) · [Lời giải 4 ngôn ngữ](../../hard/0330-patching-array/) · **[▶ Xem hoạt hình](../../hard/0330-patching-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên dương đã sắp xếp và một số `n`. Cần thêm ít số nhất vào mảng để mọi giá trị từ 1 đến `n` đều viết được thành tổng của một vài phần tử trong mảng. Trả về số lượng phải thêm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minPatches(nums: int[], n: int) → int`

```text
nums = [1, 3], n = 6
→ 1

nums = [1, 5, 10], n = 20
→ 2

nums = [1, 2, 2], n = 5
→ 0
```

### Cách nghĩ

- **Vét cạn:** liệt kê mọi tổng con là 2ᵏ khả năng, còn `n` có thể tới khoảng 2·10⁹. Hoàn toàn không khả thi; phải có một bất biến gọn.
- **Câu hỏi mở khóa:** *"Nếu ta đã tạo được mọi tổng trong `[1, miss)`, thêm một số `x` thì tạo được những gì?"* Mọi tổng cũ, cộng thêm mọi tổng cũ cộng `x`, tức là `[x, miss + x)`. Nếu `x <= miss`, hai khoảng nối liền nhau thành `[1, miss + x)`. Nếu `x > miss` thì giá trị `miss` vẫn bị hổng.
- Như vậy chỉ cần theo dõi **một số `miss`**: giá trị nhỏ nhất chưa tạo được.
  - Phần tử tiếp theo của mảng `<= miss`: dùng nó, `miss += x`. Không tốn gì.
  - Ngược lại: bắt buộc phải thêm một số, vì không còn cách nào tạo ra `miss`. Thêm số nào? Số thêm vào phải `<= miss` mới vá được lỗ, và càng lớn thì phạm vi càng rộng, nên **thêm chính `miss`**, phạm vi tăng gấp đôi thành `[1, 2·miss)`.
- Mỗi lần vá, `miss` ít nhất gấp đôi, nên số lần vá chỉ là O(log n). Đây là một lập luận **tham lam** chuẩn: lựa chọn tốt nhất tại chỗ không bao giờ làm hỏng tương lai, vì phạm vi lớn hơn luôn tốt hơn.

### Kiến thức cần có trước

- Lập luận bất biến ("mọi giá trị trong `[1, miss)` đều tạo được").
- Tư duy tham lam kiểu "mở rộng tầm với" như [55. Jump Game](#p0055) và [45. Jump Game II](#p0045).

### Ý tưởng và sơ đồ

Quyết định ở mỗi bước:

```mermaid
flowchart TD
    S["miss = 1, patches = 0"] --> Q{"miss <= n?"}
    Q -- "Không" --> R(["Trả về patches"])
    Q -- "Có" --> C{"Còn phần tử x <= miss?"}
    C -- "Có" --> U["miss += x<br/>sang phần tử tiếp"]
    C -- "Không" --> P["Thêm số miss:<br/>miss *= 2, patches += 1"]
    U --> Q
    P --> Q
```

Ví dụ `nums = [1, 5, 10]`, `n = 20`:

```mermaid
flowchart LR
    A["miss = 1<br/>dùng 1 → 2"] --> B["5 > 2: vá 2<br/>miss = 4"]
    B --> C["5 > 4: vá 4<br/>miss = 8"]
    C --> D["dùng 5<br/>miss = 13"]
    D --> E["dùng 10<br/>miss = 23 > 20"]
    E --> R(["2 lần vá"])
```

### Các bước giải

1. `miss = 1`, `i = 0`, `patches = 0`.
2. Trong khi `miss <= n`:
   - nếu `i` còn trong mảng và `nums[i] <= miss`: `miss += nums[i]`, tăng `i`;
   - ngược lại: `miss += miss`, tăng `patches`.
3. Trả về `patches`.

### Độ phức tạp

- **Thời gian:** O(len(nums) + log n): mỗi phần tử dùng một lần, mỗi lần vá gấp đôi `miss`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"tầm với liên tục `[1, miss)`"** cho các bài về tổng tập con của số dương: phần tử mới chỉ có ích nếu không vượt quá `miss`.
- Khi buộc phải chọn, hãy chọn **phần tử lớn nhất vẫn giữ được tính liên tục**.
- `miss` có thể vượt giới hạn 32 bit ngay trước khi vòng lặp dừng (ví dụ `n` gần 2³¹): dùng `long` trong C#.
- Mảng đã sắp xếp là điều kiện quan trọng; nếu chưa sắp xếp, phải sắp xếp trước.

### Bài nâng cao gợi ý

- [1798. Maximum Number of Consecutive Values You Can Make](#p1798): cùng bất biến `[0, miss)`, đếm tầm với thay vì vá.
- [2952. Minimum Number of Coins to be Added](#p2952): gần như cùng bài, mảng chưa sắp xếp.
- [45. Jump Game II](#p0045): một dạng tham lam "mở rộng tầm với" khác trên mảng.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p0334"></a>334. Increasing Triplet Subsequence

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/increasing-triplet-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/0334-increasing-triplet-subsequence/)

### Bài toán hỏi gì

Kiểm tra xem mảng có ba chỉ số `i < j < k` mà `nums[i] < nums[j] < nums[k]` hay không, với yêu cầu O(n) thời gian và O(1) bộ nhớ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `increasingTriplet(nums: int[]) → bool`

```text
nums = [1, 2, 3, 4, 5]
→ true

nums = [5, 4, 3, 2, 1]
→ false

nums = [2, 1, 5, 0, 4, 6]
→ true
```

### Cách nghĩ

- **Vét cạn:** ba vòng lặp, O(n³).
- **Cải tiến:** với mỗi `j`, cần biết "bên trái có số nhỏ hơn không" và "bên phải có số lớn hơn không". Mảng min tiền tố và max hậu tố cho O(n) thời gian nhưng O(n) bộ nhớ.
- **Câu hỏi mở khóa:** *"Đi từ trái sang, cần nhớ ít nhất những gì để biết một số mới có hoàn thành bộ ba?"* Chỉ cần hai giá trị:
  - `first`: số nhỏ nhất đã gặp;
  - `second`: số nhỏ nhất đã gặp mà **có một số nhỏ hơn đứng trước nó**, tức là phần tử giữa tốt nhất của một cặp tăng.
- Gặp `x`: nếu `x <= first` thì cập nhật `first`; nếu không mà `x <= second` thì cập nhật `second`; nếu không nữa thì `x > second`, và `second` đã có một số nhỏ hơn đứng trước, nên bộ ba tồn tại.
- **Điểm hay gây băn khoăn:** khi `first` được thay bằng một số nhỏ hơn nằm **sau** `second`, cặp `(first, second)` không còn đúng thứ tự. Nhưng điều đó không sao: `second` vẫn giữ nguyên ý nghĩa "đã từng có một số nhỏ hơn đứng trước nó". `first` mới chỉ chuẩn bị cho một cặp tốt hơn trong tương lai.
- Đây là thuật toán patience sorting của bài dãy tăng dài nhất, giới hạn ở độ dài 3: `first` và `second` chính là `tails[0]` và `tails[1]`.

### Kiến thức cần có trước

- Bài dãy tăng dài nhất và mảng `tails` ([300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300)).
- Tư duy tham lam "giữ giá trị nhỏ nhất có thể".

### Ý tưởng và sơ đồ

Quyết định cho mỗi phần tử:

```mermaid
flowchart TD
    X["Đọc x"] --> A{"x <= first?"}
    A -- "Có" --> F["first = x"]
    A -- "Không" --> B{"x <= second?"}
    B -- "Có" --> S["second = x"]
    B -- "Không" --> T(["true: first < second < x"])
    F --> X
    S --> X
```

Ví dụ `[2, 1, 5, 0, 4, 6]`:

```mermaid
flowchart LR
    A["2: first=2"] --> B["1: first=1"] --> C["5: second=5"]
    C --> D["0: first=0<br/>second vẫn 5"] --> E["4: second=4"] --> F(["6 > 4: true<br/>bộ ba 1, 4, 6"])
```

Lưu ý ở bước số 0: `first = 0` đứng sau `second = 4` về vị trí, nhưng bộ ba thật sự là `1, 4, 6` (số 1 đứng trước số 4).

### Các bước giải

1. `first = second = +∞`.
2. Với mỗi `x`: nếu `x <= first` thì `first = x`; ngược lại nếu `x <= second` thì `second = x`; ngược lại trả về true.
3. Hết mảng thì trả về false.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), hai biến.

### Sau bài này bạn nên biết

- Dùng `<=` chứ không dùng `<` khi so sánh, để các giá trị **bằng nhau** không bị coi là tăng ngặt.
- Biến trạng thái không nhất thiết là "một lời giải thật", chỉ cần giữ đúng một **bất biến** đủ để kết luận.
- Ý tưởng mở rộng được thành `tails` cho dãy tăng độ dài k bất kỳ, với tìm nhị phân.
- Trong C#, nếu dùng `int.MaxValue` làm vô cùng thì một phần tử bằng `int.MaxValue` vẫn được xử lý đúng nhờ phép `<=`; dùng `long` cho chắc chắn.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): tổng quát lên độ dài bất kỳ với `tails` và tìm nhị phân.
- [456. 132 Pattern](07-ngan-xep.md#p0456): một mẫu ba phần tử khác, cần ngăn xếp đơn điệu.
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354): dãy tăng dài nhất trên hai chiều.

### Bài liên quan (cùng tag)

- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646) (Array, Greedy, Longest Increasing Subsequence)
- [1713. Minimum Operations to Make a Subsequence](08-tim-kiem-nhi-phan.md#p1713) (Array, Greedy, Longest Increasing Subsequence)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)

---

## <a id="p0376"></a>376. Wiggle Subsequence

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/wiggle-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/0376-wiggle-subsequence/)

### Bài toán hỏi gì

Cho một mảng số nguyên, tìm độ dài dãy con dài nhất mà hiệu giữa hai phần tử liên tiếp **đổi dấu luân phiên** (lên, xuống, lên, ... hoặc xuống, lên, xuống, ...); hiệu bằng 0 không được tính. Một phần tử đơn lẻ cũng là một dãy hợp lệ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `wiggleMaxLength(nums: int[]) → int`

```text
nums = [1, 7, 4, 9, 2, 5]
→ 6

nums = [1, 17, 5, 10, 13, 15, 10, 5, 16, 8]
→ 7

nums = [1, 2, 3, 4, 5, 6, 7, 8, 9]
→ 2
```

### Cách nghĩ

- **DP O(n²) tự nhiên:** giống dãy con tăng dài nhất, nhưng phải biết bước cuối là lên hay xuống. Gọi `up[i]` (bước cuối đi lên) và `down[i]` (bước cuối đi xuống) cho dãy kết thúc tại `i`, rồi xét mọi `j < i`. Đúng nhưng O(n²).
- **Câu hỏi mở khóa:** *"Có thật cần xét mọi `j` phía trước không?"*. Hãy vẽ mảng thành **đồ thị đường gấp khúc**. Một dãy lượn sóng tốt nhất chỉ cần lấy **một điểm ở mỗi đỉnh và mỗi đáy** của đường gấp khúc. Mỗi lần hướng đi thay đổi ngặt giữa hai phần tử kề nhau là xuất hiện một đỉnh hoặc đáy mới.
- Vì vậy chỉ cần so sánh với **phần tử ngay trước**:
  - nếu `nums[i] > nums[i-1]`: dãy tốt nhất kết thúc bằng bước lên là dãy tốt nhất kết thúc bằng bước xuống cộng thêm phần tử này, `up = down + 1`;
  - nếu `nums[i] < nums[i-1]`: `down = up + 1`;
  - nếu bằng nhau: không thay đổi gì.
- Đây vừa là DP (hai trạng thái) vừa là **tham lam** (đếm số lần đổi hướng); hai góc nhìn cho cùng một công thức. Chỉ cần hai biến, không cần mảng.

### Kiến thức cần có trước

- DP "kết thúc tại i" như dãy con tăng dài nhất ([300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300)).
- DP nhiều trạng thái: một vị trí có vài "chế độ" khác nhau, mỗi chế độ một biến.

### Ý tưởng và sơ đồ

Với `nums = [1, 7, 4, 9, 2, 5]`, mọi bước đều đổi hướng nên cả mảng là đáp án:

```mermaid
flowchart LR
    A["1<br/>up = 1, down = 1"] -- "lên" --> B["7<br/>up = 2"]
    B -- "xuống" --> C["4<br/>down = 3"]
    C -- "lên" --> D["9<br/>up = 4"]
    D -- "xuống" --> E["2<br/>down = 5"]
    E -- "lên" --> F["5<br/>up = 6"]
    F --> R(["max = 6"])
```

Quy tắc cập nhật tại mỗi bước, hai trạng thái nuôi lẫn nhau:

```mermaid
stateDiagram-v2
    Up: up (bước cuối đi lên)
    Down: down (bước cuối đi xuống)
    Down --> Up: gặp phần tử lớn hơn, up = down + 1
    Up --> Down: gặp phần tử nhỏ hơn, down = up + 1
```

Trong đoạn đơn điệu như `[1, 2, 3, 4]`, `up` cứ được gán lại `down + 1 = 2`, nghĩa là ta "trượt" điểm đỉnh đến phần tử cao nhất mà độ dài không tăng.

### Các bước giải

1. Khởi tạo `up = 1`, `down = 1`.
2. Với mỗi `i` từ 1: nếu tăng thì `up = down + 1`; nếu giảm thì `down = up + 1`; nếu bằng thì bỏ qua.
3. Trả về `max(up, down)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi DP "kết thúc tại i" có nhiều chế độ (lên/xuống, mua/bán, có/không), hãy dùng **một biến cho mỗi chế độ**.
- Hình dung mảng như **đồ thị đỉnh và đáy** giúp thấy ngay lời giải tham lam: đếm số lần đổi hướng.
- Phần tử bằng nhau là cái bẫy: chúng không tạo bước lên hay xuống, phải bỏ qua chứ không được đặt lại bộ đếm.
- Một DP O(n²) đúng thường là bước đệm tốt để phát hiện cấu trúc cho phép rút gọn xuống O(n).

### Bài nâng cao gợi ý

- [978. Longest Turbulent Subarray](03-cua-so-truot.md#p0978): cùng ý lượn sóng nhưng với **đoạn con liên tiếp**, dùng cửa sổ trượt hoặc hai biến.
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): khuôn mẫu dãy con "kết thúc tại i".
- [122. Best Time to Buy and Sell Stock II](#p0122): cộng mọi đoạn đi lên, một bài khác dựa trên đỉnh và đáy của đồ thị giá.

### Bài liên quan (cùng tag)

- [45. Jump Game II](#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)
- [435. Non-overlapping Intervals](#p0435) (Array, Dynamic Programming, Greedy)
- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646) (Array, Dynamic Programming, Greedy)

---

## <a id="p0406"></a>406. Queue Reconstruction by Height

**Độ khó:** Trung bình · **Tag:** Array, Binary Indexed Tree, Segment Tree, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/queue-reconstruction-by-height/) · [Lời giải 4 ngôn ngữ](../../medium/0406-queue-reconstruction-by-height/)

### Bài toán hỏi gì

Mỗi người được mô tả bằng cặp `[h, k]`: chiều cao `h`, và có đúng `k` người đứng trước cao **bằng hoặc hơn** mình. Danh sách đã bị xáo trộn; hãy dựng lại thứ tự hàng ban đầu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reconstructQueue(people: int[][]) → int[][]`

```text
people = [[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]
→ [[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]]

people = [[6, 0], [5, 0], [4, 0], [3, 2], [2, 2], [1, 4]]
→ [[4, 0], [5, 0], [2, 2], [3, 2], [1, 4], [6, 0]]

people = [[1, 0]]
→ [[1, 0]]
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị rồi kiểm tra, O(n!·n²). Không khả thi.
- **Câu hỏi then chốt: ai "nhìn thấy" ai?** Con số `k` của một người chỉ đếm người cao bằng hoặc hơn. Người **thấp hơn** hoàn toàn vô hình với họ. Vậy đứng ở đâu, xen vào chỗ nào, người thấp cũng không làm thay đổi `k` của người cao.
- Điều đó gợi ý: **xếp người cao trước**. Khi đặt một người, mọi người đã có trong hàng đều cao bằng hoặc hơn họ, nên vị trí đúng chính là **chỉ số `k`**: chèn vào đó là có đúng `k` người cao hơn phía trước. Người được chèn sau đều thấp hơn nên không phá vỡ điều này.
- Người cùng chiều cao thì sao? Người có `k` nhỏ đứng trước. Xếp họ theo `k` tăng dần: người chèn sau có `k` lớn hơn, rơi về phía sau người cùng chiều cao đã có, nên không làm tăng đếm của người trước.
- Đây là **tham lam bằng sắp xếp**: chọn đúng thứ tự xử lý để mỗi quyết định không bị các quyết định sau phá vỡ.

### Kiến thức cần có trước

- Sắp xếp theo nhiều khóa (giảm dần theo một khóa, tăng dần theo khóa kia).
- Chèn phần tử vào giữa danh sách và chi phí O(n) của nó.
- Tư duy tham lam: chứng minh một bước không bị các bước sau làm hỏng.

### Ý tưởng và sơ đồ

Với `people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]`, sau khi sắp xếp: `[7,0],[7,1],[6,1],[5,0],[5,2],[4,4]`. Chèn lần lượt tại chỉ số `k`:

```mermaid
flowchart TD
    A["[7,0] chèn ở 0<br/>[7,0]"] --> B["[7,1] chèn ở 1<br/>[7,0] [7,1]"]
    B --> C["[6,1] chèn ở 1<br/>[7,0] [6,1] [7,1]"]
    C --> D["[5,0] chèn ở 0<br/>[5,0] [7,0] [6,1] [7,1]"]
    D --> E["[5,2] chèn ở 2<br/>[5,0] [7,0] [5,2] [6,1] [7,1]"]
    E --> F["[4,4] chèn ở 4<br/>[5,0] [7,0] [5,2] [6,1] [4,4] [7,1]"]
```

Vì sao thứ tự sắp xếp phải như vậy:

```mermaid
flowchart LR
    S["Sắp xếp"] --> H["Cao trước:<br/>người thấp chèn sau<br/>vô hình với người cao"]
    S --> K["Cùng chiều cao, k nhỏ trước:<br/>người k lớn rơi ra sau"]
    H --> OK(["Chèn ở chỉ số k luôn đúng"])
    K --> OK
```

### Các bước giải

1. Sắp xếp theo chiều cao giảm dần, cùng chiều cao thì `k` tăng dần.
2. Tạo danh sách rỗng; với từng người, chèn vào chỉ số `k`.
3. Trả về danh sách.

### Độ phức tạp

- **Thời gian:** O(n²) vì mỗi lần chèn dịch tối đa n phần tử (sắp xếp O(n log n)). Có thể đạt O(n log n) bằng cây Fenwick hoặc cây phân đoạn để tìm "ô trống thứ k", nhưng với n ≤ 2000 thì không cần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi một ràng buộc chỉ "nhìn thấy" một phần phần tử, hãy xử lý phần **được nhìn thấy** trước để quyết định sau không ảnh hưởng quyết định trước.
- Thứ tự phụ khi bằng nhau (tie-break) thường là chỗ dễ sai nhất của bài tham lam bằng sắp xếp.
- Cách làm ngược lại (xếp người thấp trước, đặt vào ô trống thứ k) dẫn tới lời giải cây Fenwick, đáng thử sau.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): đếm phần tử nhỏ hơn bằng cây Fenwick, cùng công cụ cho phiên bản O(n log n).
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354): sắp xếp hai khóa với chiều ngược nhau để bài toán con trở nên đúng.
- [452. Minimum Number of Arrows to Burst Balloons](#p0452): tham lam sau khi sắp xếp, chứng minh lựa chọn không bị phá vỡ.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree, Sorting)
- [2659. Make Array Empty](18-mang-cong-don-va-cay-fenwick.md#p2659) (Array, Binary Indexed Tree, Segment Tree, Sorting)
- [2736. Maximum Sum Queries](07-ngan-xep.md#p2736) (Array, Binary Indexed Tree, Segment Tree, Sorting)
- [3380. Maximum Area Rectangle With Point Constraints I](05-toan-va-bit.md#p3380) (Array, Binary Indexed Tree, Segment Tree, Sorting)
- [3382. Maximum Area Rectangle With Point Constraints II](05-toan-va-bit.md#p3382) (Array, Binary Indexed Tree, Segment Tree, Sorting)
- [3762. Minimum Operations to Equalize Subarrays](18-mang-cong-don-va-cay-fenwick.md#p3762) (Array, Binary Indexed Tree, Segment Tree, Sorting)

---

## <a id="p0435"></a>435. Non-overlapping Intervals

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/non-overlapping-intervals/) · [Lời giải 4 ngôn ngữ](../../medium/0435-non-overlapping-intervals/)

### Bài toán hỏi gì

Cho một tập các khoảng `[start, end]`. Hãy xóa ít khoảng nhất sao cho các khoảng còn lại không chồng lên nhau (hai khoảng chỉ chạm nhau ở một đầu mút thì không tính là chồng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `eraseOverlapIntervals(intervals: int[][]) → int`

```text
intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]
→ 1

intervals = [[1, 2], [1, 2], [1, 2]]
→ 2

intervals = [[1, 2], [2, 3]]
→ 0
```

### Cách nghĩ

- **Đổi góc nhìn:** xóa ít nhất ⇔ **giữ được nhiều nhất** các khoảng rời nhau. Đây là bài toán chọn hoạt động (activity selection) kinh điển.
- **Ngây thơ:** thử mọi tập con, O(2ⁿ). Hoặc quy hoạch động sau khi sắp xếp theo điểm đầu, O(n²): `dp[i]` là số khoảng giữ được nhiều nhất kết thúc bằng khoảng `i`. Đúng nhưng chậm với n tới 10⁵.
- **Câu hỏi then chốt:** nếu chỉ được chọn một khoảng để giữ đầu tiên, nên chọn khoảng nào? Khoảng **kết thúc sớm nhất**, vì nó để lại nhiều chỗ trống nhất cho phần còn lại.
- **Vì sao tham lam đúng (lập luận đổi chỗ):** lấy một phương án tối ưu bất kỳ; khoảng đầu tiên của nó kết thúc không sớm hơn khoảng ta chọn. Thay nó bằng khoảng của ta thì mọi khoảng phía sau vẫn rời nhau, số lượng không đổi. Lặp lại lập luận cho phần còn lại.
- Sắp theo điểm **đầu** thì tham lam không đúng: một khoảng bắt đầu sớm nhưng rất dài có thể nuốt nhiều khoảng ngắn.

### Kiến thức cần có trước

- Sắp xếp với khóa tùy chỉnh.
- Làm quen với khoảng qua [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (gộp khoảng).
- Lập luận tham lam bằng đổi chỗ (exchange argument).

### Ý tưởng và sơ đồ

Với `[[1,2], [2,3], [3,4], [1,3]]`, sắp theo điểm cuối được `[1,2], [2,3], [1,3], [3,4]`:

```mermaid
flowchart LR
    A["[1,2]<br/>1 ≥ −∞: giữ<br/>lastEnd = 2"] --> B["[2,3]<br/>2 ≥ 2: giữ<br/>lastEnd = 3"]
    B --> C["[1,3]<br/>1 nhỏ hơn 3: bỏ"]
    C --> D["[3,4]<br/>3 ≥ 3: giữ<br/>lastEnd = 4"]
    D --> R(["giữ 3, xóa 4 − 3 = 1"])
```

```mermaid
flowchart TD
    S["Sắp theo end tăng dần<br/>lastEnd = −∞"] --> X["Lấy khoảng tiếp theo"]
    X --> Q{"start ≥ lastEnd?"}
    Q -- "Có" --> K["Giữ, lastEnd = end"]
    Q -- "Không" --> D["Xóa (chồng với khoảng đã giữ)"]
    K --> X
    D --> X
```

### Các bước giải

1. Sắp xếp các khoảng theo điểm cuối tăng dần.
2. `kept = 0`, `lastEnd = −∞`.
3. Với mỗi khoảng: nếu `start ≥ lastEnd`, tăng `kept` và đặt `lastEnd = end`.
4. Trả về `n − kept`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; lượt duyệt chỉ O(n).
- **Bộ nhớ:** O(1) ngoài bộ nhớ của thuật toán sắp xếp.

### Sau bài này bạn nên biết

- "Chọn nhiều khoảng rời nhau nhất" → **sắp theo điểm cuối, giữ khoảng kết thúc sớm nhất**.
- Đổi bài toán "xóa ít nhất" thành "giữ nhiều nhất" thường làm lộ ra cấu trúc quen thuộc.
- Bẫy: dùng `>` thay vì `≥` sẽ coi hai khoảng chạm nhau là chồng, cho đáp án sai.

### Bài nâng cao gợi ý

- [452. Minimum Number of Arrows to Burst Balloons](#p0452): cùng tham lam theo điểm cuối, khác ở quy ước chạm nhau.
- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646): chính là bài chọn hoạt động dưới tên khác.
- [1235. Maximum Profit in Job Scheduling](10-quy-hoach-dong.md#p1235): thêm trọng số cho mỗi khoảng, tham lam không còn đúng, cần quy hoạch động kết hợp tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646) (Array, Dynamic Programming, Greedy, Sorting)
- [1262. Greatest Sum Divisible by Three](10-quy-hoach-dong.md#p1262) (Array, Dynamic Programming, Greedy, Sorting)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Dynamic Programming, Greedy, Sorting)
- [1402. Reducing Dishes](#p1402) (Array, Dynamic Programming, Greedy, Sorting)
- [2616. Minimize the Maximum Difference of Pairs](08-tim-kiem-nhi-phan.md#p2616) (Array, Dynamic Programming, Greedy, Sorting)
- [2708. Maximum Strength of a Group](#p2708) (Array, Dynamic Programming, Greedy, Sorting)

---

## <a id="p0452"></a>452. Minimum Number of Arrows to Burst Balloons

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/) · [Lời giải 4 ngôn ngữ](../../medium/0452-minimum-number-of-arrows-to-burst-balloons/)

### Bài toán hỏi gì

Mỗi quả bóng chiếm một đoạn đóng trên trục hoành. Một mũi tên bắn thẳng đứng tại `x` làm nổ mọi quả bóng có đoạn chứa `x`. Tìm số mũi tên ít nhất để làm nổ hết bóng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMinArrowShots(points: int[][]) → int`

```text
points = [[10, 16], [2, 8], [1, 6], [7, 12]]
→ 2

points = [[1, 2], [3, 4], [5, 6], [7, 8]]
→ 4

points = [[1, 2], [2, 3], [3, 4], [4, 5]]
→ 2
```

### Cách nghĩ

- **Diễn đạt lại:** chọn ít điểm nhất sao cho mỗi đoạn chứa ít nhất một điểm. Thử mọi tập điểm là bất khả thi; cần một lựa chọn tham lam có chứng minh.
- **Bắt đầu từ đâu?** Hãy nhìn quả bóng **kết thúc sớm nhất**. Chắc chắn phải có một mũi tên trúng nó, tại một vị trí không muộn hơn điểm cuối của nó.
- **Câu hỏi then chốt:** đặt mũi tên đó ở đâu trong đoạn của quả bóng này là tốt nhất? Càng **về phải** càng tốt: dời mũi tên tới đúng điểm cuối không làm mất quả bóng nào (mọi quả đang bị trúng và còn mở ở đó đều kết thúc không sớm hơn), mà còn có thể trúng thêm các quả bắt đầu muộn hơn. Vậy **bắn tại điểm cuối nhỏ nhất**.
- Sau khi bắn, mọi quả bóng bắt đầu không muộn hơn vị trí mũi tên đã nổ (vì chúng kết thúc không sớm hơn). Bỏ chúng đi và lặp lại. Đây là bài **chọn đoạn theo điểm cuối sớm nhất**, anh em sinh đôi của bài xếp lịch không chồng nhau.
- Sắp xếp theo điểm cuối biến tất cả thành **một lượt quét**: nhớ vị trí mũi tên gần nhất; quả bóng nào bắt đầu **sau** vị trí đó thì cần mũi tên mới tại điểm cuối của nó.
- **Bẫy:** đoạn đóng, nên `[1, 2]` và `[2, 3]` chung điểm 2: so sánh phải là `start > arrow` (chặt). Tọa độ trải hết phạm vi 32 bit, nên bộ so sánh không được dùng phép trừ (tràn số trong C#/Java).

### Kiến thức cần có trước

- Sắp xếp với khóa / bộ so sánh tùy chỉnh.
- Bài xử lý đoạn cơ bản: [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (gộp đoạn).
- Tư duy tham lam và lập luận "đổi chỗ" (exchange argument), như ở [455. Assign Cookies](02-hai-con-tro.md#p0455).

### Ý tưởng và sơ đồ

Ví dụ `[[10,16], [2,8], [1,6], [7,12]]`, sắp theo điểm cuối: `[1,6], [2,8], [7,12], [10,16]`.

```mermaid
flowchart TD
    A["[1,6]: chưa có mũi tên<br/>bắn tại 6 (mũi tên 1)"] --> B["[2,8]: 2 ≤ 6, đã nổ"]
    B --> C["[7,12]: 7 > 6<br/>bắn tại 12 (mũi tên 2)"]
    C --> D["[10,16]: 10 ≤ 12, đã nổ"]
    D --> R(["Kết quả: 2"])
```

Quy tắc cho từng quả bóng trong lượt quét:

```mermaid
flowchart LR
    X["Quả bóng [start, end]<br/>(theo thứ tự end tăng)"] --> Q{"start > arrow?"}
    Q -- "Có" --> N["arrows += 1<br/>arrow = end"]
    Q -- "Không" --> S["Đã bị mũi tên hiện tại làm nổ"]
```

### Các bước giải

1. Sắp xếp các đoạn theo điểm cuối tăng dần.
2. `arrows = 0`, `arrow = -∞` (nhỏ hơn mọi tọa độ).
3. Với mỗi đoạn: nếu `start > arrow` thì tăng `arrows` và đặt `arrow = end`.
4. Trả về `arrows`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho bước sắp xếp; lượt quét O(n).
- **Bộ nhớ:** O(log n) tới O(n) tùy thuật toán sắp xếp.

### Sau bài này bạn nên biết

- Mẫu **"sắp theo điểm cuối, chọn tham lam"** giải cả họ bài: phủ đoạn bằng điểm, chọn nhiều đoạn không chồng nhau nhất, xóa ít đoạn nhất.
- Lập luận **đẩy lựa chọn về biên** (dời mũi tên tới điểm cuối) là cách chứng minh tham lam phổ biến.
- Phân biệt đoạn **đóng** và **nửa mở**: quyết định dùng `>` hay `>=`.
- Không dùng `a - b` trong bộ so sánh khi giá trị gần giới hạn `int`; dùng `compare` / `CompareTo`.

### Bài nâng cao gợi ý

- [435. Non-overlapping Intervals](#p0435): cùng phép sắp theo điểm cuối; số đoạn phải xóa = n trừ số đoạn giữ được.
- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646): chọn chuỗi cặp dài nhất, lại là tham lam theo điểm cuối.
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp đoạn chồng nhau, nhưng sắp theo điểm đầu; so sánh để hiểu khi nào sắp theo đầu, khi nào theo cuối.
- [1288. Remove Covered Intervals](#p1288): một biến thể khác về quan hệ giữa các đoạn sau khi sắp xếp.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)
- [561. Array Partition](05-toan-va-bit.md#p0561) (Array, Greedy, Sorting)

---

## <a id="p0502"></a>502. IPO

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/ipo/) · [Lời giải 4 ngôn ngữ](../../hard/0502-ipo/) · **[▶ Xem hoạt hình](../../hard/0502-ipo/animation.html)**

### Bài toán hỏi gì

Bạn có số vốn ban đầu `w` và được làm tối đa `k` dự án, lần lượt từng cái. Mỗi dự án đòi hỏi vốn tối thiểu (không bị trừ đi) và đem lại một khoản lợi nhuận cộng vào vốn. Tìm số vốn lớn nhất có thể đạt được ở cuối.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMaximizedCapital(k: int, w: int, profits: int[], capital: int[]) → int`

```text
k = 2, w = 0, profits = [1, 2, 3], capital = [0, 1, 1]
→ 4

k = 3, w = 0, profits = [1, 2, 3], capital = [0, 1, 2]
→ 6

k = 1, w = 0, profits = [1, 2, 3], capital = [1, 1, 2]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự chọn `k` dự án, bùng nổ tổ hợp. Hoặc mỗi lượt quét toàn bộ dự án để tìm cái có lợi nhuận lớn nhất mà đủ vốn: O(k · n), quá chậm khi cả hai lên tới 10^5.
- **Quan sát then chốt:** vốn **không bao giờ giảm**. Vì thế tập dự án "đủ vốn làm" chỉ **lớn dần**, không bao giờ mất đi dự án nào.
- **Tham lam có cơ sở:** ở mỗi lượt, chọn dự án đủ vốn có **lợi nhuận lớn nhất**. Lựa chọn này làm vốn lớn nhất có thể, nên mở khóa được **ít nhất** mọi dự án mà một lựa chọn khác mở khóa. Không có lý do gì để "để dành" dự án tốt.
- **Cấu trúc dữ liệu phù hợp:** cần hai thao tác:
  1. "Thả" dần các dự án vào khi vốn đủ: sắp xếp theo vốn yêu cầu, dùng một con trỏ chạy tới.
  2. "Lấy dự án lợi nhuận lớn nhất trong số đã thả": **max-heap**.

### Kiến thức cần có trước

- Sắp xếp theo khóa, giữ một con trỏ trên mảng đã sắp xếp.
- Hàng đợi ưu tiên (heap): thêm và lấy phần tử lớn nhất trong O(log n) (xem [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023)).
- Lập luận tham lam: chứng minh lựa chọn cục bộ không làm hỏng lời giải tối ưu.

### Ý tưởng và sơ đồ

Ví dụ `k = 3`, `w = 0`, các dự án (vốn yêu cầu, lợi nhuận): `(0,5) (0,1) (6,4) (7,100)`:

```mermaid
flowchart LR
    S["w=0<br/>thả (0,5),(0,1)<br/>heap: 5,1"] --> A["lấy 5<br/>w=5<br/>heap: 1"]
    A --> B["không thả thêm<br/>lấy 1, w=6"]
    B --> C["thả (6,4)<br/>lấy 4, w=10"]
    C --> R(["hết k=3 lượt<br/>kết quả 10"])
```

Nếu `k = 4`, lượt thứ tư thả được `(7,100)` và vốn lên 110. Để ý dự án lợi nhuận 1 vẫn đáng làm: nó chính là "cây cầu" đưa vốn vượt ngưỡng 6.

Vòng lặp mỗi lượt:

```mermaid
flowchart TD
    L["Lượt mới, vốn w"] --> P{"còn dự án chưa thả<br/>có vốn yêu cầu <= w?"}
    P -- "Có" --> PUSH["đẩy lợi nhuận vào max-heap"] --> P
    P -- "Không" --> E{"heap rỗng?"}
    E -- "Có" --> STOP(["dừng: không bao giờ<br/>làm thêm được"])
    E -- "Không" --> POP["w += lấy đỉnh heap"] --> K{"đã đủ k lượt?"}
    K -- "Chưa" --> L
    K -- "Rồi" --> DONE(["trả về w"])
```

### Các bước giải

1. Sắp xếp các dự án theo vốn yêu cầu tăng dần; đặt con trỏ `i = 0`.
2. Lặp tối đa `k` lần:
   - Trong khi dự án thứ `i` có vốn yêu cầu `<= w`, đẩy lợi nhuận của nó vào max-heap, tăng `i`.
   - Nếu heap rỗng, dừng sớm.
   - Lấy lợi nhuận lớn nhất ra và cộng vào `w`.
3. Trả về `w`.

### Độ phức tạp

- **Thời gian:** O(n log n + k log n): sắp xếp, mỗi dự án vào và ra heap tối đa một lần.
- **Bộ nhớ:** O(n) cho mảng thứ tự và heap.

### Sau bài này bạn nên biết

- Mẫu **"sắp xếp theo ngưỡng + heap theo giá trị"**: một chiều quyết định *khi nào* phần tử trở nên khả dụng, chiều kia quyết định *chọn cái nào*. Mẫu này lặp lại trong rất nhiều bài lập lịch.
- Tham lam đúng khi tài nguyên **đơn điệu** (vốn chỉ tăng): lựa chọn tốt nhất hiện tại không bao giờ đóng cửa cơ hội sau này.
- Python chỉ có min-heap: lưu số âm để giả lập max-heap. C# dùng `PriorityQueue` với độ ưu tiên là `-profit`. JS/TS phải tự viết heap.
- Nhớ điều kiện dừng sớm khi heap rỗng, tránh lấy phần tử từ heap rỗng.

### Bài nâng cao gợi ý

- [871. Minimum Number of Refueling Stops](#p0871): cùng mẫu, thả các trạm xăng đã đi qua vào max-heap, chỉ đổ khi cần.
- [630. Course Schedule III](#p0630): sắp xếp theo hạn chót, dùng heap để bỏ khóa học tốn thời gian nhất.
- [1353. Maximum Number of Events That Can Be Attended](#p1353): sắp theo ngày bắt đầu, min-heap theo ngày kết thúc.
- [857. Minimum Cost to Hire K Workers](#p0857): sắp theo một tỉ lệ, heap giữ k phần tử tốt nhất.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1338. Reduce Array Size to The Half](#p1338) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p0517"></a>517. Super Washing Machines

**Độ khó:** Khó · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/super-washing-machines/) · [Lời giải 4 ngôn ngữ](../../hard/0517-super-washing-machines/) · **[▶ Xem hoạt hình](../../hard/0517-super-washing-machines/animation.html)**

### Bài toán hỏi gì

Có một dãy máy giặt xếp thành hàng, mỗi máy chứa một số quần áo. Mỗi lượt, ta chọn một nhóm máy bất kỳ và mỗi máy được chọn chuyển **một** món sang một máy kề bên. Tìm số lượt ít nhất để mọi máy có số quần áo bằng nhau, hoặc -1 nếu không làm được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMinMoves(machines: int[]) → int`

```text
machines = [1, 0, 5]
→ 3

machines = [0, 3, 0]
→ 2

machines = [0, 2, 0]
→ -1
```

### Cách nghĩ

- **Điều kiện cần:** tổng phải chia hết cho số máy `n`, nếu không trả về -1. Gọi `avg` là số món mỗi máy cần có, và `diff[i] = machines[i] - avg` (dương là thừa, âm là thiếu).
- **Mô phỏng** từng lượt rất khó vì mỗi lượt nhiều máy cùng hoạt động, và cách chọn ảnh hưởng nhau. Thay vào đó, hãy hỏi: *"Có những giới hạn nào mà không lời giải nào vượt qua được?"* Rồi chứng minh giới hạn lớn nhất luôn đạt được.
- **Giới hạn 1, dòng chảy qua ranh giới:** xét vạch ngăn giữa máy `i` và `i + 1`. Phía trái đang thừa đúng `prefix = diff[0] + ... + diff[i]` món (âm là thiếu). Số món đó **bắt buộc** phải đi qua vạch này. Mỗi lượt, qua một vạch chỉ đi được tối đa một món (chỉ có hai máy hai bên vạch, và mỗi lượt chúng chỉ chuyển theo một chiều có ích). Vậy cần ít nhất `|prefix|` lượt.
- **Giới hạn 2, máy thừa nhiều:** một máy chỉ gửi đi được **một** món mỗi lượt, dù nó có hai hàng xóm. Máy thừa `diff[i] > 0` cần ít nhất `diff[i]` lượt. Ví dụ `[0, 3, 0]`: các vạch chỉ cần 1, nhưng máy giữa phải gửi 2 món, nên cần 2 lượt.
- **Vì sao máy thiếu không tạo giới hạn riêng:** một máy có thể **nhận** từ cả hai phía trong cùng một lượt, nên phần thiếu đã được giới hạn 1 bao quát.
- Đáp án là giá trị lớn nhất trong các giới hạn trên; có thể chứng minh luôn có cách chuyển đạt đúng số đó. Đây là kiểu **tham lam bằng cận dưới**: tìm cận dưới chặt rồi khẳng định nó đạt được.

### Kiến thức cần có trước

- Tổng tiền tố và cách diễn giải nó như "lượng phải chảy qua một điểm".
- Tư duy cận dưới (lower bound) trong bài tham lam, như ở [134. Gas Station](#p0134) hay [135. Candy](#p0135).

### Ý tưởng và sơ đồ

Với `machines = [1, 0, 5]`, `avg = 2`:

```mermaid
flowchart LR
    M0["Máy 0<br/>diff = -1"] -- "vạch 0|1: prefix = -1<br/>1 món phải sang trái" --- M1["Máy 1<br/>diff = -2"]
    M1 -- "vạch 1|2: prefix = -3<br/>3 món phải sang trái" --- M2["Máy 2<br/>diff = +3"]
```

Vạch giữa máy 1 và 2 phải cho 3 món đi qua, nên cần ít nhất 3 lượt; máy 2 cũng phải gửi 3 món. Đáp án là 3.

Cách tính trong một vòng lặp:

```mermaid
flowchart TD
    A["Tổng chia hết cho n?"] -- "Không" --> X(["Trả về -1"])
    A -- "Có" --> B["Duyệt từng máy:<br/>diff = m - avg<br/>flow += diff"]
    B --> C["ans = max(ans, |flow|, diff)"]
    C --> B
    C --> R(["Hết dãy: trả về ans"])
```

### Các bước giải

1. Tính tổng; nếu không chia hết cho `n`, trả về -1.
2. `avg = tổng / n`, `flow = 0`, `ans = 0`.
3. Với mỗi máy: `diff = m - avg`, `flow += diff`, `ans = max(ans, |flow|, diff)`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt tính tổng và một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi mô phỏng quá phức tạp, hãy tìm **các cận dưới bắt buộc** và kiểm tra xem cận lớn nhất có đạt được không.
- **Tổng tiền tố = dòng chảy qua ranh giới**: một góc nhìn rất mạnh cho các bài phân phối lại tài nguyên trên đường thẳng hoặc trên cây.
- Chú ý sự **bất đối xứng** giữa gửi và nhận: chi tiết nhỏ này quyết định dùng `diff` chứ không dùng `|diff|`.
- Đề có tổng lớn: trong C# nên cộng bằng `long` để chắc chắn.

### Bài nâng cao gợi ý

- [979. Distribute Coins in Binary Tree](13-cay-nhi-phan.md#p0979): cùng ý tưởng "dòng chảy qua cạnh", nhưng trên cây.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): làm các phần tử bằng nhau, đáp án dựa trên trung vị.
- [453. Minimum Moves to Equal Array Elements](05-toan-va-bit.md#p0453): một bài "cân bằng" khác, giải bằng nhìn ngược thao tác.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p0605"></a>605. Can Place Flowers

**Độ khó:** Dễ · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/can-place-flowers/) · [Lời giải 4 ngôn ngữ](../../easy/0605-can-place-flowers/)

### Bài toán hỏi gì

Một luống hoa được mô tả bằng dãy 0 (ô trống) và 1 (ô đã trồng). Hai bông hoa không được nằm ở hai ô kề nhau. Hỏi có thể trồng thêm `n` bông mà vẫn giữ đúng quy tắc đó hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canPlaceFlowers(flowerbed: int[], n: int) → bool`

```text
flowerbed = [1, 0, 0, 0, 1], n = 1
→ true

flowerbed = [1, 0, 0, 0, 1], n = 2
→ false

flowerbed = [0], n = 1
→ true
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn tập ô trống để trồng, kiểm tra quy tắc, rồi xem tập lớn nhất có đủ `n` không. Số tập con là 2^(số ô trống), hoàn toàn bất khả thi.
- **Câu hỏi then chốt:** thay vì hỏi "có trồng được `n` bông không", hãy hỏi "trồng được **tối đa** bao nhiêu bông?". Nếu tối đa ≥ `n` thì trả lời có.
- **Tham lam từ trái sang phải:** gặp ô trống nào mà hai bên đều trống (hoặc là mép luống) thì trồng ngay. Vì sao không sợ "trồng sớm làm hỏng cơ hội sau"? Giả sử một cách tối ưu bỏ qua ô hợp lệ đầu tiên `i` và trồng ở ô `j > i` gần nhất. Dời bông ở `j` về `i` vẫn hợp lệ (bên trái `i` trống, bên phải `i` chỉ có thể xa hơn) và chỉ **giải phóng** thêm chỗ bên phải. Vậy luôn có một phương án tối ưu bắt đầu bằng lựa chọn tham lam.
- Đây là ví dụ điển hình của lập luận **trao đổi (exchange argument)**: chứng minh lựa chọn tham lam không tệ hơn bất kỳ lựa chọn nào khác.

### Kiến thức cần có trước

- Duyệt mảng, xử lý biên (ô đầu và ô cuối chỉ có một hàng xóm).
- Ý niệm thuật toán tham lam: chọn tốt nhất ở hiện tại và chứng minh không mất gì.

### Ý tưởng và sơ đồ

Ta giữ một cờ `prevPlanted` cho biết ô ngay bên trái có hoa chưa (kể cả hoa vừa trồng). Như vậy không cần sửa mảng đầu vào.

```mermaid
flowchart TD
    A["Xét ô i"] --> B{"flowerbed[i] = 1?"}
    B -- "Có" --> C["prevPlanted = true"]
    B -- "Không" --> D{"Bên trái trống<br/>và bên phải trống hoặc là mép?"}
    D -- "Có" --> E["Trồng: n giảm 1<br/>prevPlanted = true"]
    D -- "Không" --> F["prevPlanted = false"]
    C --> G{"n = 0?"}
    E --> G
    F --> G
    G -- "Có" --> R(["Trả về true"])
    G -- "Không" --> H["Sang ô i + 1"] --> A
```

Lần theo ví dụ `[1, 0, 0, 0, 1]`:

```mermaid
flowchart LR
    S["i=0: có hoa"] --> A["i=1: trái có hoa<br/>không trồng"]
    A --> B["i=2: trái trống, phải trống<br/>trồng 1 bông"]
    B --> C["i=3: trái vừa trồng<br/>không trồng"]
    C --> D["i=4: có hoa"]
    D --> R(["Tối đa 1 bông:<br/>n=1 → true, n=2 → false"])
```

### Các bước giải

1. Đặt `prevPlanted = false`.
2. Duyệt từng ô `i` khi `n > 0`:
   - ô có hoa: bật cờ;
   - ô trống, trái trống, phải trống hoặc là mép: trồng, giảm `n`, bật cờ;
   - còn lại: tắt cờ.
3. Trả về `n <= 0`.

### Độ phức tạp

- **Thời gian:** O(m), mỗi ô xét một lần, có thể dừng sớm khi đã đủ `n`.
- **Bộ nhớ:** O(1), chỉ một cờ.

### Sau bài này bạn nên biết

- Biến câu hỏi "có làm được `n` không" thành "làm được tối đa bao nhiêu" thường mở ra lời giải tham lam hoặc quy hoạch động.
- Lập luận trao đổi là cách chuẩn để tự thuyết phục rằng tham lam đúng.
- Cẩn thận với **biên**: ô đầu không có hàng xóm trái, ô cuối không có hàng xóm phải. Trường hợp `n = 0` luôn đúng.
- Dùng cờ trạng thái thay vì sửa đầu vào giúp lời giải không có tác dụng phụ.

### Bài nâng cao gợi ý

- [198. House Robber](10-quy-hoach-dong.md#p0198): cũng ràng buộc "không chọn hai ô kề nhau", nhưng mỗi ô có trọng số nên phải dùng quy hoạch động.
- [213. House Robber II](10-quy-hoach-dong.md#p0213): thêm điều kiện dãy vòng tròn, buộc tách thành hai trường hợp.
- [2086. Minimum Number of Food Buckets to Feed the Hamsters](#p2086): tham lam đặt vật ở vị trí "phục vụ được nhiều nhất", lập luận trao đổi tương tự.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p0621"></a>621. Task Scheduler

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/task-scheduler/) · [Lời giải 4 ngôn ngữ](../../medium/0621-task-scheduler/)

### Bài toán hỏi gì

Có các công việc mang nhãn chữ cái, mỗi việc tốn một đơn vị thời gian. Hai lần chạy cùng một nhãn phải cách nhau ít nhất `n` đơn vị (lấp bằng việc khác hoặc thời gian rảnh). Tìm tổng thời gian ngắn nhất để chạy hết mọi việc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `leastInterval(tasks: string[], n: int) → int`

```text
tasks = ["A", "A", "A", "B", "B", "B"], n = 2
→ 8

tasks = ["A", "C", "A", "B", "D", "B"], n = 1
→ 6

tasks = ["A", "A", "A", "B", "B", "B"], n = 3
→ 10
```

### Cách nghĩ

- **Mô phỏng:** mỗi chu kỳ `n + 1` ô, chọn các nhãn còn nhiều nhất bằng hàng đợi ưu tiên, lặp đến khi hết việc. Cách này đúng và cho cả lịch cụ thể, nhưng ta chỉ cần **độ dài**.
- **Câu hỏi then chốt:** cái gì quyết định độ dài? Nhãn xuất hiện **nhiều nhất**. Nếu nhãn `A` xuất hiện `top` lần, các lần chạy của `A` chia dòng thời gian thành `top - 1` "khung" dài `n + 1` (một `A` rồi `n` ô chờ), cộng thêm một hàng cuối.
- Nhãn nào cũng có số lần bằng `top` thì cũng cần một chỗ trong hàng cuối. Gọi số nhãn như vậy là `numTop`, ta có cận dưới:

  `(top - 1) * (n + 1) + numTop`

- Các nhãn còn lại được rải vào các ô chờ theo **từng cột**; vì mỗi nhãn ít hơn `top` lần, hai lần của nó luôn rơi vào hai khung khác nhau và cách nhau đủ xa.
- Nếu số việc nhiều hơn số ô chờ, ta chỉ việc **nới rộng** khung, không cần ô rảnh nào: đáp án khi đó là số việc. Vậy đáp án là giá trị lớn hơn giữa công thức và `len(tasks)`.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử hoặc bảng băm.
- Tư duy tham lam: xác định "nút cổ chai" của bài toán.

### Ý tưởng và sơ đồ

Ví dụ `A A A B B B`, `n = 2`: `top = 3`, `numTop = 2`.

```mermaid
flowchart LR
    K1["Khung 1:<br/>A B rảnh"] --> K2["Khung 2:<br/>A B rảnh"] --> H["Hàng cuối:<br/>A B"]
    H --> R(["(3-1)*3 + 2 = 8"])
```

Khi có nhiều nhãn hơn số ô chờ, khung chỉ dài ra và không còn ô rảnh:

```mermaid
flowchart TD
    C["Đếm tần suất"] --> T["top, numTop"]
    T --> F["frames = (top-1)*(n+1) + numTop"]
    F --> Q{"frames < số việc?"}
    Q -- "Có: thừa việc, không cần rảnh" --> R1(["Trả về số việc"])
    Q -- "Không: còn ô rảnh" --> R2(["Trả về frames"])
```

### Các bước giải

1. Đếm số lần của mỗi nhãn.
2. Tìm `top` (số lần lớn nhất) và `numTop` (số nhãn đạt `top`).
3. Trả về `max((top - 1) * (n + 1) + numTop, len(tasks))`.

### Độ phức tạp

- **Thời gian:** O(m) để đếm m việc; phần còn lại chỉ trên 26 nhãn.
- **Bộ nhớ:** O(1), mảng 26 bộ đếm.

### Sau bài này bạn nên biết

- Nhiều bài lập lịch có đáp án dạng **công thức** sau khi nhận ra phần tử chi phối (ở đây là nhãn nhiều nhất).
- Luôn kiểm tra hai chế độ: "thiếu việc, phải chờ" và "thừa việc, không cần chờ". Quên `max` với số việc là lỗi phổ biến.
- Khi đề yêu cầu **in ra lịch** chứ không chỉ độ dài, hãy dùng hàng đợi ưu tiên theo số lần còn lại.
- `n = 0` thì đáp án luôn là số việc.

### Bài nâng cao gợi ý

- [767. Reorganize String](#p0767): cùng ý tưởng "ký tự nhiều nhất quyết định", với khoảng cách 1 và phải dựng chuỗi.
- [1054. Distant Barcodes](#p1054): sắp xếp lại để hai giá trị bằng nhau không đứng cạnh nhau.
- [2365. Task Scheduler II](12-ma-tran-khoang-mo-phong.md#p2365): thứ tự việc cố định, khoảng chờ tính bằng bảng băm lưu lần chạy trước.

### Bài liên quan (cùng tag)

- [1054. Distant Barcodes](#p1054) (Array, Counting, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [767. Reorganize String](#p0767) (Counting, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1090. Largest Values From Labels](01-mang-va-bang-bam.md#p1090) (Array, Counting, Greedy, Hash Table, Sorting)

---

## <a id="p0630"></a>630. Course Schedule III

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/course-schedule-iii/) · [Lời giải 4 ngôn ngữ](../../hard/0630-course-schedule-iii/) · **[▶ Xem hoạt hình](../../hard/0630-course-schedule-iii/animation.html)**

### Bài toán hỏi gì

Mỗi khóa học có thời lượng (số ngày) và hạn chót phải học xong. Học lần lượt từng khóa, không song song, bắt đầu từ ngày 1. Hỏi học xong được nhiều nhất bao nhiêu khóa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `scheduleCourse(courses: int[][]) → int`

```text
courses = [[100, 200], [200, 1300], [1000, 1250], [2000, 3200]]
→ 3

courses = [[1, 2]]
→ 1

courses = [[3, 2], [4, 3]]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con, kiểm tra xem có xếp lịch được không: O(2ⁿ). Ngay cả quy hoạch động theo (khóa, thời gian) cũng quá lớn khi số khóa và các hạn chót đều cỡ hàng chục nghìn.
- **Bước 1, câu hỏi thứ tự:** nếu đã chọn một tập khóa học được, nên học theo thứ tự nào? Theo **hạn chót tăng dần**. Lập luận trao đổi: nếu hai khóa kề nhau bị ngược thứ tự hạn chót, đổi chỗ chúng không làm khóa nào trễ hạn. Vậy chỉ cần duyệt các khóa theo hạn chót và quyết định **giữ hay bỏ**.
- **Bước 2, câu hỏi chọn lọc:** thêm khóa hiện tại vào tập. Nếu tổng thời gian vượt hạn chót của nó thì phải bỏ đúng một khóa (bỏ một là đủ vì trước đó tập đã hợp lệ). Bỏ khóa nào? Khóa **dài nhất** trong tập (có thể chính là khóa vừa thêm). Số khóa giữ nguyên như trước, nhưng tổng thời gian nhỏ nhất có thể, để lại nhiều chỗ nhất cho các khóa sau.
- Bỏ một khóa chỉ làm các khóa khác kết thúc sớm hơn, nên tập còn lại vẫn hợp lệ.
- Cần lấy nhanh phần tử lớn nhất trong tập liên tục thay đổi: **max-heap**.

### Kiến thức cần có trước

- Sắp xếp với khóa tùy chỉnh.
- Hàng đợi ưu tiên (heap): thêm và lấy cực đại O(log n).
- Lập luận trao đổi trong thuật toán tham lam.

### Ý tưởng và sơ đồ

Quy trình cho mỗi khóa (đã sắp theo hạn chót):

```mermaid
flowchart TD
    A["Khóa (d, hạn)"] --> B["Đẩy d vào max-heap<br/>time += d"]
    B --> Q{"time > hạn?"}
    Q -- "Có" --> C["Lấy khóa dài nhất ra<br/>time -= max"]
    Q -- "Không" --> N["Sang khóa tiếp"]
    C --> N
```

Ví dụ `[[100,200],[200,1300],[1000,1250],[2000,3200]]`, sắp theo hạn chót: 200, 1250, 1300, 3200.

```mermaid
flowchart LR
    S1["(100, 200)<br/>time = 100<br/>heap {100}"] --> S2["(1000, 1250)<br/>time = 1100<br/>heap {1000, 100}"]
    S2 --> S3["(200, 1300)<br/>time = 1300<br/>heap {1000, 200, 100}"]
    S3 --> S4["(2000, 3200)<br/>time = 3300 > 3200<br/>bỏ 2000, time = 1300"]
    S4 --> R(["Còn 3 khóa"])
```

Ở bước cuối, khóa dài nhất chính là khóa vừa thêm nên nó bị bỏ, và tổng thời gian trở về 1300.

### Các bước giải

1. Sắp xếp các khóa theo hạn chót tăng dần.
2. Với mỗi `(d, hạn)`: đẩy `d` vào max-heap, `time += d`.
3. Nếu `time > hạn`: lấy phần tử lớn nhất ra khỏi heap và trừ khỏi `time`.
4. Kích thước heap là đáp án.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và các thao tác heap.
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Mẫu **"tham lam có hối hận" (greedy with regret)**: cứ nhận, khi vi phạm thì trả lại lựa chọn tệ nhất đã nhận. Heap giúp tìm "lựa chọn tệ nhất" nhanh.
- Lập lịch có hạn chót gần như luôn bắt đầu bằng **sắp theo hạn chót**.
- Thay khóa dài nhất bằng khóa ngắn hơn không làm giảm số lượng mà còn tăng "khoảng trống" cho tương lai: đó là tiêu chí phụ giúp chọn giữa các phương án cùng số lượng.
- C# `PriorityQueue` là min-heap; dùng độ ưu tiên âm để có max-heap. JS/TS không có heap sẵn, phải tự cài.

### Bài nâng cao gợi ý

- [1353. Maximum Number of Events That Can Be Attended](#p1353): lập lịch theo ngày, dùng min-heap theo hạn chót.
- [871. Minimum Number of Refueling Stops](#p0871): cùng mẫu tham lam có hối hận, "dùng" trạm xăng lớn nhất đã đi qua khi cần.
- [502. IPO](#p0502): sắp theo điều kiện mở khóa và dùng max-heap chọn lợi nhuận tốt nhất.
- [207. Course Schedule](14-do-thi-bfs-dfs.md#p0207): cùng tên nhưng là bài đồ thị về điều kiện tiên quyết, đáng so sánh để thấy cách đọc đề quyết định kỹ thuật.

### Bài liên quan (cùng tag)

- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1338. Reduce Array Size to The Half](#p1338) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p0649"></a>649. Dota2 Senate

**Độ khó:** Trung bình · **Tag:** String, Greedy, Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/dota2-senate/) · [Lời giải 4 ngôn ngữ](../../medium/0649-dota2-senate/)

### Bài toán hỏi gì

Có các thượng nghị sĩ thuộc hai phe `R` (Radiant) và `D` (Dire), lần lượt hành động theo một thứ tự vòng tròn cố định. Đến lượt, một người còn quyền có thể tước quyền vĩnh viễn của một người phe kia, hoặc tuyên bố thắng nếu chỉ còn phe mình. Giả sử ai cũng chơi tối ưu, cho biết phe nào thắng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `predictPartyVictory(senate: string) → string`

```text
senate = "RD"
→ "Radiant"

senate = "RDD"
→ "Dire"

senate = "R"
→ "Radiant"
```

### Cách nghĩ

- **Mô phỏng ngây thơ:** đi vòng tròn, mỗi người còn quyền tìm và cấm một đối thủ. Nếu mỗi lần tìm đối thủ phải quét cả chuỗi, tổng thời gian có thể lên O(n²).
- **Câu hỏi chiến lược:** nên cấm **ai** trong phe đối thủ? Hãy cấm **đối thủ sắp được hành động tiếp theo**. Lý do: người đó là mối đe dọa gần nhất (nếu để lại, họ sẽ cấm một người phe ta sớm nhất). Cấm một đối thủ ở xa hơn không bao giờ tốt hơn, vì đối thủ gần vẫn kịp ra tay trước.
- **Câu hỏi mở khóa về cấu trúc dữ liệu:** "đối thủ hành động tiếp theo" chính là người đứng **đầu hàng** của phe đó. Vậy giữ hai **hàng đợi** chỉ số, mỗi phe một hàng.
- So sánh hai người đứng đầu: người có chỉ số nhỏ hơn được hành động trước, cấm người kia (lấy khỏi hàng mãi mãi), còn bản thân quay lại cuối hàng cho vòng sau với chỉ số `i + n`. Cộng `n` đảm bảo họ đứng sau mọi người còn chờ trong vòng hiện tại.
- Phe nào hết người trước thì thua.

### Kiến thức cần có trước

- Hàng đợi (FIFO), như trong các bài mô phỏng lượt chơi.
- Tư duy tham lam: chọn nước đi gây thiệt hại sớm nhất cho đối thủ.
- Kỹ thuật "cộng n" để mô phỏng vòng tròn trên chỉ số tuyến tính.

### Ý tưởng và sơ đồ

Với `senate = "RDD"` (n = 3): hàng R = [0], hàng D = [1, 2].

```mermaid
sequenceDiagram
    participant R as Hàng R
    participant D as Hàng D
    Note over R,D: R = [0], D = [1, 2]
    R->>D: 0 < 1: R(0) cấm D(1), quay lại với 3
    Note over R,D: R = [3], D = [2]
    D->>R: 2 < 3: D(2) cấm R(3), quay lại với 5
    Note over R,D: R = [], D = [5]
    Note over D: Dire thắng
```

Một vòng so sánh:

```mermaid
flowchart TD
    A["r = đầu hàng R<br/>d = đầu hàng D"] --> Q{"r < d?"}
    Q -- "Có" --> RW["R hành động trước:<br/>bỏ d, đẩy r + n vào R"]
    Q -- "Không" --> DW["D hành động trước:<br/>bỏ r, đẩy d + n vào D"]
    RW --> C{"Cả hai hàng còn người?"}
    DW --> C
    C -- "Có" --> A
    C -- "Không" --> E(["Phe còn người thắng"])
```

### Các bước giải

1. Duyệt chuỗi, đẩy chỉ số của mỗi `R` vào hàng R và mỗi `D` vào hàng D.
2. Trong khi cả hai hàng không rỗng: lấy `r` và `d` ở đầu hai hàng.
3. Nếu `r < d`, đẩy `r + n` vào hàng R; ngược lại đẩy `d + n` vào hàng D.
4. Trả về `Radiant` nếu hàng R còn người, ngược lại `Dire`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi lần so sánh loại vĩnh viễn một người.
- **Bộ nhớ:** O(n) cho hai hàng đợi.

### Sau bài này bạn nên biết

- Trong trò chơi theo lượt, nước đi tham lam thường là "vô hiệu hóa mối đe dọa gần nhất"; hãy tự hỏi đối thủ nào sẽ hại mình sớm nhất.
- Hàng đợi chỉ số + "cộng n khi quay vòng" là cách gọn để mô phỏng thứ tự vòng tròn mà không phải xóa phần tử giữa mảng.
- Kiểm tra tính đúng của tham lam bằng mô phỏng vét cạn trên chuỗi ngắn.

### Bài nâng cao gợi ý

- [621. Task Scheduler](#p0621): tham lam kết hợp mô phỏng theo chu kỳ.
- [950. Reveal Cards In Increasing Order](12-ma-tran-khoang-mo-phong.md#p0950): mô phỏng thứ tự bằng hàng đợi chỉ số.
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700): mô phỏng hàng đợi vòng và nhận ra điều kiện dừng.

### Bài liên quan (cùng tag)

- [936. Stamping The Sequence](04-xu-ly-chuoi.md#p0936) (Greedy, Queue, String)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Queue, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)

---

## <a id="p0659"></a>659. Split Array into Consecutive Subsequences

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/split-array-into-consecutive-subsequences/) · [Lời giải 4 ngôn ngữ](../../medium/0659-split-array-into-consecutive-subsequences/)

### Bài toán hỏi gì

Cho một mảng đã sắp xếp (có thể lặp giá trị). Hỏi có chia được **toàn bộ** phần tử thành các dãy con gồm số nguyên liên tiếp (mỗi bước tăng đúng 1), mỗi dãy dài **ít nhất 3**, hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isPossible(nums: int[]) → bool`

```text
nums = [1, 2, 3, 3, 4, 5]
→ true

nums = [1, 2, 3, 3, 4, 4, 5, 5]
→ true

nums = [1, 2, 3, 4, 4, 5]
→ false
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách gán phần tử vào các dãy (quay lui): bùng nổ tổ hợp.
- **Nghĩ theo thứ tự:** vì mảng đã sắp xếp, ta xử lý giá trị từ nhỏ đến lớn. Khi gặp `x`, chỉ có hai lựa chọn: **nối** `x` vào một dãy đang kết thúc ở `x - 1`, hoặc **mở** dãy mới bắt đầu từ `x`.
- **Câu hỏi then chốt:** khi cả hai đều được, chọn cái nào? Luôn **nối**. Lý do: nếu mở dãy mới từ `x`, nó vẫn cần `x + 1` và `x + 2`; trong khi nối vào dãy cũ thì không tạo thêm "món nợ" nào. Một dãy đã đủ dài thì kéo dài thêm vẫn hợp lệ. Có thể chứng minh bằng lập luận hoán đổi: mọi lời giải mở dãy mới đều đổi được sang lời giải nối mà không xấu đi.
- **Khi mở dãy mới, hoàn thành nó ngay:** lấy luôn `x + 1` và `x + 2` từ kho chưa dùng. Nếu thiếu một trong hai, không có cách chia nào (vì `x` không nối được vào đâu và cũng không mở được dãy đủ dài). Lấy ngay giúp ta không bao giờ phải theo dõi các dãy "còn ngắn".
- Chỉ cần hai bảng đếm: `left[v]` (số bản sao `v` chưa dùng) và `ends[v]` (số dãy đủ dài đang kết thúc ở `v`).

### Kiến thức cần có trước

- Bảng băm đếm tần suất.
- Tư duy tham lam và lập luận hoán đổi (exchange argument).
- Dãy số liên tiếp ([128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128)).

### Ý tưởng và sơ đồ

Quyết định cho mỗi giá trị `x`:

```mermaid
flowchart TD
    X["Xét x theo thứ tự"] --> U{"left[x] > 0?"}
    U -- "Không (đã bị dùng)" --> SK["Bỏ qua"]
    U -- "Có" --> T["left[x] -= 1"]
    T --> E{"ends[x-1] > 0?"}
    E -- "Có" --> EXT["Nối: ends[x-1] -= 1<br/>ends[x] += 1"]
    E -- "Không" --> N{"left[x+1] > 0 và<br/>left[x+2] > 0?"}
    N -- "Có" --> NEW["Mở dãy x, x+1, x+2<br/>ends[x+2] += 1"]
    N -- "Không" --> F(["Trả về sai"])
```

Ví dụ `[1, 2, 3, 3, 4, 5]`:

```mermaid
flowchart LR
    A["x=1: mở 1,2,3<br/>ends[3]=1"] --> B["x=2, x=3 (bản 1): đã dùng, bỏ qua"]
    B --> C["x=3 (bản 2): không dãy nào kết thúc ở 2<br/>mở 3,4,5 → ends[5]=1"]
    C --> D["x=4, x=5: đã dùng"]
    D --> R(["Đúng"])
```

Với `[1, 2, 3, 4, 4, 5]`: sau dãy `1, 2, 3, 4`, bản `4` thứ hai không nối được vào đâu (không dãy nào kết thúc ở 3) và cần `5, 6` để mở dãy mới, nhưng thiếu `6`, nên trả về sai.

### Các bước giải

1. Đếm mọi giá trị vào `left`.
2. Duyệt `x` theo thứ tự; nếu `left[x] == 0` thì bỏ qua, ngược lại lấy một bản.
3. Nếu `ends[x - 1] > 0`: chuyển một dãy từ kết thúc ở `x - 1` sang kết thúc ở `x`.
4. Ngược lại, nếu còn `x + 1` và `x + 2`: dùng chúng và ghi một dãy kết thúc ở `x + 2`.
5. Ngược lại trả về sai. Hết vòng lặp thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử xử lý O(1).
- **Bộ nhớ:** O(n) cho hai bảng đếm.

### Sau bài này bạn nên biết

- Tham lam "**nối trước, mở sau**" là mẫu chung cho bài chia dãy thành các đoạn liên tiếp.
- Khi một đối tượng mới có yêu cầu tối thiểu (độ dài ≥ 3), hãy **thoả mãn yêu cầu ngay lúc tạo** để không phải theo dõi trạng thái "chưa đủ".
- Mô tả trạng thái bằng **số đếm** thay vì danh sách các dãy cụ thể giúp thuật toán gọn và O(1) mỗi bước.
- Một cách khác: heap theo độ dài các dãy đang kết thúc ở mỗi giá trị, nối vào dãy ngắn nhất; O(n log n).

### Bài nâng cao gợi ý

- [846. Hand of Straights](#p0846): chia thành các nhóm liên tiếp có độ dài **đúng bằng** k, tham lam từ giá trị nhỏ nhất.
- [1296. Divide Array in Sets of K Consecutive Numbers](#p1296): cùng bài toán với 846, ngữ cảnh khác.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): dãy liên tiếp dài nhất, luyện tư duy "đầu dãy" với bảng băm.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Heap (Priority Queue))
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Hash Table, Heap (Priority Queue))
- [1338. Reduce Array Size to The Half](#p1338) (Array, Greedy, Hash Table, Heap (Priority Queue))
- [1488. Avoid Flood in The City](#p1488) (Array, Greedy, Hash Table, Heap (Priority Queue))
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Greedy, Hash Table, Heap (Priority Queue))

---

## <a id="p0665"></a>665. Non-decreasing Array

**Độ khó:** Trung bình · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/non-decreasing-array/) · [Lời giải 4 ngôn ngữ](../../medium/0665-non-decreasing-array/)

### Bài toán hỏi gì

Hỏi có thể biến một mảng thành **không giảm** bằng cách sửa **tối đa một** phần tử (thành giá trị tuỳ ý) hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `checkPossibility(nums: int[]) → bool`

```text
nums = [4, 2, 3]
→ true

nums = [4, 2, 1]
→ false

nums = [5]
→ true
```

### Cách nghĩ

- **Ngây thơ:** thử sửa từng vị trí rồi kiểm tra cả mảng: O(n²). Hoặc đếm số "điểm giảm" (`nums[i] < nums[i-1]`) và trả lời đúng nếu có tối đa một: **sai**! Phản ví dụ `[3, 4, 2, 3]` chỉ có một điểm giảm (4 → 2) nhưng không sửa được bằng một lần.
- **Quan sát 1:** có hai điểm giảm thì chắc chắn sai, vì một lần sửa chỉ ảnh hưởng hai cặp kề nhau và không thể chữa hai chỗ cách xa. Vậy khó khăn nằm ở **cách sửa** điểm giảm duy nhất.
- **Quan sát 2 (then chốt):** tại điểm giảm `i` có hai cách sửa:
  - **Hạ** `nums[i-1]` xuống bằng `nums[i]`. Tốt hơn cho phần sau vì giữ giá trị thấp, nhưng chỉ hợp lệ nếu `nums[i-2] ≤ nums[i]` (hoặc `i - 1` là đầu mảng).
  - **Nâng** `nums[i]` lên bằng `nums[i-1]`. Luôn giữ được phần trước, nhưng đặt "ngưỡng" cao hơn cho phần sau.
- Tham lam: ưu tiên **hạ** khi được, vì giá trị nhỏ hơn không bao giờ làm phần sau khó hơn. Chỉ **nâng** khi hạ làm hỏng cặp phía trước.
- Thay vì sửa mảng đầu vào, giữ biến `prev` là giá trị phần tử trước **sau khi sửa**.

### Kiến thức cần có trước

- Duyệt mảng một lượt với biến trạng thái.
- Tư duy tham lam: chọn phương án để lại nhiều "khoảng trống" nhất cho phần sau.
- Kỹ năng tìm phản ví dụ cho lời giải đếm đơn giản.

### Ý tưởng và sơ đồ

Xử lý tại mỗi vị trí `i`:

```mermaid
flowchart TD
    I["Xét nums[i]"] --> Q{"nums[i] ≥ prev?"}
    Q -- "Có" --> OK["prev = nums[i]"]
    Q -- "Không: điểm giảm" --> C{"Đã sửa lần nào?"}
    C -- "Rồi" --> F(["Trả về sai"])
    C -- "Chưa" --> D{"i < 2 hoặc<br/>nums[i-2] ≤ nums[i]?"}
    D -- "Có" --> LOW["Hạ nums[i-1]<br/>prev = nums[i]"]
    D -- "Không" --> UP["Nâng nums[i]<br/>prev giữ nguyên"]
```

Hai ví dụ cho thấy vì sao phải chọn đúng cách sửa:

```mermaid
flowchart LR
    A["[1, 4, 2, 3]<br/>giảm tại 2, 1 ≤ 2"] --> A2["Hạ 4 thành 2: [1, 2, 2, 3]<br/>đúng"]
    B["[3, 4, 2, 3]<br/>giảm tại 2, 3 > 2"] --> B2["Phải nâng 2 thành 4: [3, 4, 4, 3]<br/>3 < 4 lại giảm: sai"]
```

### Các bước giải

1. `prev = nums[0]`, `changed = false`.
2. Với mỗi `i ≥ 1`: nếu `nums[i] ≥ prev` thì `prev = nums[i]`, sang bước tiếp.
3. Ngược lại: nếu `changed` đã đúng thì trả về sai; đặt `changed = true`.
4. Nếu `i < 2` hoặc `nums[i-2] ≤ nums[i]` thì `prev = nums[i]` (hạ bên trái); ngược lại giữ `prev` (nâng bên phải).
5. Hết mảng thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Lời giải "đếm số chỗ vi phạm" thường **thiếu**: phải kiểm tra cách sửa có làm hỏng láng giềng không.
- Tham lam "giữ giá trị nhỏ nhất có thể" là mẫu chung cho bài dãy tăng/không giảm (cũng là ý tưởng của LIS bằng tìm kiếm nhị phân).
- Theo dõi giá trị **sau khi sửa** bằng biến riêng giúp không phải sửa mảng đầu vào.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): tổng quát hoá, giữ phần tử cuối nhỏ nhất cho mỗi độ dài.
- [896. Monotonic Array](02-hai-con-tro.md#p0896): bài khởi động về kiểm tra tính đơn điệu.
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581): tìm đoạn ngắn nhất cần sắp xếp để cả mảng tăng.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p0757"></a>757. Set Intersection Size At Least Two

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/set-intersection-size-at-least-two/) · [Lời giải 4 ngôn ngữ](../../hard/0757-set-intersection-size-at-least-two/) · **[▶ Xem hoạt hình](../../hard/0757-set-intersection-size-at-least-two/animation.html)**

### Bài toán hỏi gì

Cho một danh sách đoạn số nguyên đóng `[a, b]`. Chọn một tập số nguyên ít phần tử nhất sao cho mỗi đoạn chứa **ít nhất hai** số trong tập.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `intersectionSizeTwo(intervals: int[][]) → int`

```text
intervals = [[1, 3], [3, 7], [8, 9]]
→ 5

intervals = [[1, 3], [1, 4], [2, 5], [3, 5]]
→ 3

intervals = [[1, 2], [2, 3], [2, 4], [4, 5]]
→ 5
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập điểm, hàm mũ. Hoặc quy hoạch động trên tọa độ, nhưng tọa độ lên tới 10^8 nên không ổn.
- **Phiên bản dễ hơn:** nếu mỗi đoạn chỉ cần **một** điểm, ta biết mẹo kinh điển: sắp theo đầu mút phải, và mỗi khi đoạn chưa được phủ thì đặt điểm ở **đầu mút phải** của nó. Lý do: điểm đặt càng xa về bên phải càng có cơ hội nằm trong các đoạn kết thúc muộn hơn.
- **Mở rộng sang hai điểm:** giữ nguyên tinh thần. Duyệt theo đầu mút phải tăng dần; đoạn hiện tại `[s, e]` nếu còn thiếu điểm thì thêm điểm ở sát `e` nhất có thể (`e`, rồi `e - 1`).
- **Cần nhớ gì?** Vì điểm luôn được đặt ở đầu mút phải của đoạn đang xét, và các đầu mút phải tăng dần, nên mọi điểm đã chọn đều `≤ e`. Một đoạn `[s, e]` chứa bao nhiêu điểm chỉ phụ thuộc vào việc các điểm lớn nhất có `≥ s` hay không. Vì vậy chỉ cần nhớ **hai điểm lớn nhất** `a < b`.
- **Chi tiết khi trùng đầu mút phải:** đặt đoạn có đầu mút trái **lớn hơn** (đoạn hẹp hơn) lên trước. Đoạn hẹp khó thỏa hơn; xử lý nó trước thì các điểm thêm vào cũng nằm trong đoạn rộng cùng đầu mút phải. Nếu làm ngược lại, ta có thể đặt điểm cho đoạn rộng ở chỗ mà đoạn hẹp không dùng được.

### Kiến thức cần có trước

- Sắp xếp với khóa nhiều thành phần.
- Thuật toán tham lam trên đoạn: sắp theo đầu mút phải, như bài [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (gộp đoạn) và bài phủ một điểm cho mỗi đoạn.
- Lập luận "đổi chỗ" (exchange argument) để chứng minh tham lam đúng.

### Ý tưởng và sơ đồ

Ba trường hợp khi gặp đoạn `[s, e]` với hai điểm lớn nhất `a < b`:

```mermaid
flowchart TD
    I["Đoạn [s, e], hai điểm lớn nhất a < b"] --> Q1{"s > b?"}
    Q1 -- "Có: không điểm nào trong đoạn" --> C2["Thêm e - 1 và e<br/>a = e - 1, b = e, đếm += 2"]
    Q1 -- "Không" --> Q2{"s > a?"}
    Q2 -- "Có: chỉ b trong đoạn" --> C1["Thêm e<br/>a = b, b = e, đếm += 1"]
    Q2 -- "Không: đủ hai điểm" --> C0["Bỏ qua"]
```

Theo dõi trên `[[1,3],[3,7],[8,9]]` (đã sắp):

```mermaid
flowchart LR
    S0["a = -1, b = -1"] --> S1["[1,3]: s > b<br/>thêm 2, 3"]
    S1 --> S2["[3,7]: a = 2 < s = 3 ≤ b<br/>thêm 7"]
    S2 --> S3["[8,9]: s > b = 7<br/>thêm 8, 9"]
    S3 --> R(["Tổng 5 điểm"])
```

### Các bước giải

1. Sắp các đoạn theo `(đầu phải tăng, đầu trái giảm)`.
2. Đặt `a = b = -1`, `đếm = 0`.
3. Với mỗi `[s, e]`: nếu `s > b` thì thêm hai điểm `e - 1, e`; nếu `a < s ≤ b` thì thêm `e`; ngược lại không làm gì.
4. Trả về `đếm`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần duyệt O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp (O(1) nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Mẫu "đặt điểm ở đầu mút phải" tổng quát hóa được: cần `k` điểm thì đặt `k` điểm sát đầu mút phải nhất có thể.
- Chỉ cần lưu phần trạng thái thực sự ảnh hưởng tới quyết định sau (ở đây là hai điểm lớn nhất), không cần lưu cả tập.
- Thứ tự phụ khi khóa chính bằng nhau có thể quyết định tính đúng đắn: luôn tự hỏi "nếu hai phần tử có cùng khóa chính thì xử lý cái nào trước?".
- Kiểm thử bằng cách so với lời giải vét cạn trên tọa độ nhỏ là cách nhanh nhất để bắt lỗi tham lam.

### Bài nâng cao gợi ý

- [452. Minimum Number of Arrows to Burst Balloons](#p0452): phiên bản mỗi đoạn chỉ cần một điểm.
- [435. Non-overlapping Intervals](#p0435): tham lam theo đầu mút phải để giữ nhiều đoạn rời nhau nhất.
- [1288. Remove Covered Intervals](#p1288): cũng cần sắp theo một khóa và xử lý khéo trường hợp trùng khóa chính.
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): nền tảng của các bài xử lý đoạn sau khi sắp xếp.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p0763"></a>763. Partition Labels

**Độ khó:** Trung bình · **Tag:** Hash Table, Two Pointers, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-labels/) · [Lời giải 4 ngôn ngữ](../../medium/0763-partition-labels/)

### Bài toán hỏi gì

Cắt một chuỗi thành nhiều đoạn liên tiếp nhất có thể sao cho mỗi chữ cái chỉ xuất hiện trong đúng một đoạn, rồi trả về độ dài các đoạn theo thứ tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `partitionLabels(s: string) → int[]`

```text
s = "ababcbacadefegdehijhklij"
→ [9, 7, 8]

s = "eccbbbbdec"
→ [10]

s = "a"
→ [1]
```

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí cắt và kiểm tra từng đoạn có chung chữ cái với đoạn khác không, rất tốn kém.
- **Câu hỏi đúng:** một đoạn chứa chữ `c` thì phải kéo dài ít nhất tới **lần xuất hiện cuối cùng** của `c`. Vậy nếu biết trước vị trí cuối của mỗi chữ, ta biết mỗi đoạn "bắt buộc phải với tới đâu".
- Khi duyệt từ trái sang phải trong một đoạn, giữ `end` là vị trí cuối xa nhất của các chữ đã gặp. Mỗi chữ mới có thể đẩy `end` ra xa hơn.
- Khi chỉ số `i` chạm đúng `end`, mọi chữ trong đoạn đều không còn xuất hiện về sau, nên cắt ở đây là hợp lệ. Cắt **sớm nhất có thể** để còn chỗ cho nhiều đoạn hơn: đây là lựa chọn tham lam và nó không bao giờ làm hỏng phần sau.
- Thực chất mỗi chữ cái tạo ra một đoạn `[lần đầu, lần cuối]`, và bài toán là gộp các đoạn chồng nhau như [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056), chỉ là ta gộp ngay trong lúc duyệt.

### Kiến thức cần có trước

- Bảng băm hoặc mảng 26 phần tử để lưu vị trí cuối.
- Gộp đoạn chồng nhau, bài [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).
- Mẫu "với tới xa nhất" như bài [55. Jump Game](#p0055).

### Ý tưởng và sơ đồ

Với `s = "ababcbacadefegdehijhklij"`, đoạn đầu chứa `a` nên phải tới vị trí 8 (chữ `a` cuối):

```mermaid
flowchart LR
    A["i = 0, 'a'<br/>end = 8"] --> B["i = 1..7<br/>b, c cuối ở 5, 7<br/>end vẫn 8"]
    B --> C["i = 8 = end<br/>cắt: độ dài 9"]
    C --> D["i = 9, 'd': end = 14<br/>'e' cuối ở 15: end = 15<br/>i = 15 = end, cắt: độ dài 7"]
    D --> E["phần còn lại<br/>độ dài 8"]
```

Quy tắc ở mỗi bước:

```mermaid
flowchart TD
    X["Đọc s[i]"] --> U["end = max(end, last[s[i]])"]
    U --> Q{"i == end?"}
    Q -- "Có" --> CUT["Ghi độ dài end - start + 1<br/>start = i + 1"]
    Q -- "Không" --> NEXT["i tăng 1"]
    CUT --> NEXT
    NEXT --> X
```

### Các bước giải

1. Ghi vị trí xuất hiện cuối của mỗi chữ.
2. Duyệt với `start = end = 0`; tại `i`, đặt `end = max(end, last[s[i]])`.
3. Nếu `i == end`, thêm `end - start + 1` vào kết quả và đặt `start = i + 1`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt chuỗi.
- **Bộ nhớ:** O(1), tối đa 26 chữ cái (không kể kết quả).

### Sau bài này bạn nên biết

- Tiền xử lý "lần xuất hiện cuối" biến câu hỏi toàn cục ("chữ này còn xuất hiện sau không?") thành phép tra O(1).
- Mẫu "đẩy biên xa nhất rồi cắt khi chạm biên" xuất hiện trong nhiều bài: nhảy xa, gộp đoạn, chia mảng.
- Cắt sớm nhất có thể thường là lựa chọn tham lam tối ưu khi muốn **nhiều** đoạn nhất.

### Bài nâng cao gợi ý

- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769): cùng mẫu "cắt khi biên xa nhất bằng chỉ số hiện tại", áp dụng cho hoán vị.
- [915. Partition Array into Disjoint Intervals](18-mang-cong-don-va-cay-fenwick.md#p0915): tìm vị trí cắt dựa trên cực đại tiền tố và cực tiểu hậu tố.
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp các đoạn chồng nhau một cách tường minh.
- [45. Jump Game II](#p0045): biên xa nhất theo từng "tầng", cùng ý tưởng đẩy biên.

### Bài liên quan (cùng tag)

- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Hash Table, String, Two Pointers)
- [567. Permutation in String](03-cua-so-truot.md#p0567) (Hash Table, String, Two Pointers)
- [680. Valid Palindrome II](02-hai-con-tro.md#p0680) (Greedy, String, Two Pointers)
- [767. Reorganize String](#p0767) (Greedy, Hash Table, String)
- [942. DI String Match](02-hai-con-tro.md#p0942) (Greedy, String, Two Pointers)

---

## <a id="p0765"></a>765. Couples Holding Hands

**Độ khó:** Khó · **Tag:** Greedy, Depth-First Search, Breadth-First Search, Union-Find, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/couples-holding-hands/) · [Lời giải 4 ngôn ngữ](../../hard/0765-couples-holding-hands/) · **[▶ Xem hoạt hình](../../hard/0765-couples-holding-hands/animation.html)**

### Bài toán hỏi gì

Có `n` cặp đôi ngồi trên một hàng `2n` ghế; người `2k` và người `2k + 1` là một cặp. Mỗi lần đổi chỗ hai người bất kỳ. Tìm số lần đổi ít nhất để mọi cặp ngồi cạnh nhau trên các cặp ghế `(0, 1)`, `(2, 3)`, ...

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSwapsCouples(row: int[]) → int`

```text
row = [0, 2, 1, 3]
→ 1

row = [3, 2, 0, 1]
→ 0

row = [1, 0]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** BFS trên mọi cách xếp chỗ, số trạng thái là `(2n)!`, không khả thi.
- **Tham lam thử xem:** đi qua từng cặp ghế từ trái sang phải. Nếu người ở ghế `2i` chưa ngồi cạnh bạn đời (`row[2i] xor 1`), kéo bạn đời về ghế `2i + 1` bằng một lần đổi. Mỗi lần đổi chắc chắn xếp xong một cặp và không phá cặp nào đã xong. Nhưng liệu có tối ưu?
- **Chứng minh bằng đồ thị:** coi mỗi cặp ghế là một đỉnh; mỗi cặp đôi là một cạnh nối hai cặp ghế mà hai người đang ngồi. Mỗi đỉnh có đúng hai đầu cạnh, nên đồ thị tách thành các **chu trình**. Một chu trình gồm `c` cặp ghế cần đúng `c - 1` lần đổi: trạng thái đích có `n` chu trình (mỗi cặp tự khép kín), mà một lần đổi tăng số chu trình lên nhiều nhất 1.
- Vậy đáp án là `n − số chu trình`, và cách tham lam trên đạt đúng con số đó vì mỗi lần đổi tách ra đúng một chu trình mới. Có thể giải bằng Union-Find đếm thành phần, nhưng cách tham lam với mảng vị trí gọn hơn.
- **Mẹo `xor 1`:** bạn đời của `x` là `x ^ 1` (đổi bit cuối), tránh phải xét chẵn lẻ.

### Kiến thức cần có trước

- Phép `xor` và mẹo `x ^ 1` để lấy "số kề cùng cặp".
- Phân rã hoán vị thành chu trình; số lần đổi tối thiểu để sắp một hoán vị bằng `n − số chu trình`.
- Mảng vị trí (chỉ mục ngược) để tìm một phần tử trong O(1).

### Ý tưởng và sơ đồ

Với hàng `[0, 2, 1, 3]`:

```mermaid
flowchart LR
    A["Ghế (0,1): 0 và 2<br/>bạn của 0 là 1, ở ghế 2"] --> B["Đổi 2 với 1<br/>hàng: 0 1 2 3"]
    B --> C["Ghế (2,3): 2 và 3<br/>đã đúng"]
    C --> R(["1 lần đổi"])
```

Góc nhìn chu trình với `[0, 2, 4, 6, 7, 1, 3, 5]`: bốn cặp ghế tạo thành một chu trình dài 4, nên cần `4 − 1 = 3` lần đổi.

```mermaid
flowchart LR
    G0["Ghế 0-1<br/>(0, 2)"] -- "cặp 2-3" --> G3["Ghế 6-7<br/>(3, 5)"]
    G3 -- "cặp 4-5" --> G1["Ghế 2-3<br/>(4, 6)"]
    G1 -- "cặp 6-7" --> G2["Ghế 4-5<br/>(7, 1)"]
    G2 -- "cặp 0-1" --> G0
```

### Các bước giải

1. Sao chép hàng ghế và tạo `pos[người] = ghế`.
2. Với `i = 0, 2, 4, ...`: `partner = row[i] ^ 1`.
3. Nếu `row[i + 1] != partner`: đổi `partner` với người ở `row[i + 1]`, cập nhật `pos` của cả hai, tăng bộ đếm.
4. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n), mỗi cặp ghế xử lý O(1).
- **Bộ nhớ:** O(n) cho mảng vị trí.

### Sau bài này bạn nên biết

- Bài toán "đổi chỗ ít nhất" thường quy về **đếm chu trình**: đáp án là số phần tử trừ số chu trình.
- Tham lam "sửa ngay chỗ sai đầu tiên" đúng khi mỗi bước tạo ra đúng một thành phần hoàn chỉnh mà không phá thành phần khác.
- Khi phải đổi chỗ nhiều lần, giữ mảng vị trí đồng bộ với mảng giá trị, nếu không việc tìm kiếm sẽ thành O(n) mỗi lần.
- Đừng sửa mảng đầu vào của người gọi nếu không cần: sao chép trước khi đổi chỗ.

### Bài nâng cao gợi ý

- [41. First Missing Positive](01-mang-va-bang-bam.md#p0041): đặt mỗi số về đúng vị trí bằng các lần đổi chỗ theo chu trình.
- [2471. Minimum Number of Operations to Sort a Binary Tree by Level](13-cay-nhi-phan.md#p2471): số lần đổi tối thiểu để sắp mỗi tầng, bằng số phần tử trừ số chu trình.
- [854. K-Similar Strings](14-do-thi-bfs-dfs.md#p0854): đổi chỗ tối thiểu giữa hai chuỗi, khó hơn vì có ký tự lặp nên chu trình không duy nhất.
- [1202. Smallest String With Swaps](14-do-thi-bfs-dfs.md#p1202): Union-Find gom các vị trí được phép đổi chỗ với nhau.

### Bài liên quan (cùng tag)

- [399. Evaluate Division](14-do-thi-bfs-dfs.md#p0399) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [547. Number of Provinces](14-do-thi-bfs-dfs.md#p0547) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [684. Redundant Connection](14-do-thi-bfs-dfs.md#p0684) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [685. Redundant Connection II](14-do-thi-bfs-dfs.md#p0685) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [785. Is Graph Bipartite?](14-do-thi-bfs-dfs.md#p0785) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)
- [886. Possible Bipartition](14-do-thi-bfs-dfs.md#p0886) (Breadth-First Search, Depth-First Search, Graph Theory, Union-Find)

---

## <a id="p0767"></a>767. Reorganize String

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Greedy, Sorting, Heap (Priority Queue), Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/reorganize-string/) · [Lời giải 4 ngôn ngữ](../../medium/0767-reorganize-string/)

### Bài toán hỏi gì

Sắp xếp lại các chữ cái của một chuỗi (chữ thường) sao cho không có hai ký tự kề nhau giống nhau. Trả về một cách sắp bất kỳ, hoặc chuỗi rỗng nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reorganizeString(s: string) → string`

```text
s = "aab"
→ "aba"

s = "aaab"
→ ""

s = "a"
→ "a"
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị: n! cách, vô vọng.
- **Khi nào không thể?** Một chuỗi dài `n` có `⌈n/2⌉` vị trí chẵn `0, 2, 4, …`, đôi một không kề nhau, và không thể đặt nhiều hơn `⌈n/2⌉` bản của cùng một chữ mà không có hai bản kề nhau. Vậy nếu chữ phổ biến nhất xuất hiện nhiều hơn `⌈n/2⌉` lần thì trả `""`.
- **Điều ngạc nhiên là điều kiện đó cũng đủ.** Chỉ cần **xây** được một cách sắp. Cách tham lam phổ biến dùng heap: mỗi bước lấy chữ còn nhiều nhất khác chữ vừa đặt. Đúng, nhưng O(n log 26) và hơi rườm.
- **Cách gọn hơn: rải vào vị trí chẵn rồi vị trí lẻ.** Viết các chữ lần lượt vào `0, 2, 4, …`; hết chỗ chẵn thì tiếp tục `1, 3, 5, …`. Các bản của một chữ cách nhau hai ô trong mỗi lượt rải, nên chỉ có thể kề nhau ở chỗ "vòng" từ cuối dãy chẵn sang đầu dãy lẻ.
- **Đặt chữ phổ biến nhất trước** để chặn đúng chỗ đó: nó có tối đa `⌈n/2⌉` bản nên nằm gọn trong các ô chẵn, không bao giờ vòng. Một chữ khác muốn tự chạm mình khi vòng sẽ cần ít nhất `⌈n/2⌉` bản, điều không thể vì chữ phổ biến nhất (đặt trước nó) đã chiếm ít nhất ngần ấy ô.
- Vì có rất nhiều đáp án đúng, bộ kiểm thử của repo không so chuỗi cố định mà kiểm tra: kết quả là một hoán vị của đầu vào, không có hai ký tự kề nhau giống nhau, và là `""` đúng khi không thể.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử hoặc bảng băm.
- Lập luận "nguyên lý chuồng bồ câu" để chứng minh không thể.
- (Tùy chọn) Heap ưu tiên, cho cách giải tham lam bằng heap.

### Ý tưởng và sơ đồ

Với `s = "aaabbc"` (`n = 6`, `a` xuất hiện 3 = `⌈6/2⌉` lần, vẫn được):

```mermaid
flowchart LR
    A["Đặt a vào 0, 2, 4<br/>a _ a _ a _"] --> B["Đặt b: hết ô chẵn,<br/>vòng sang 1, 3<br/>a b a b a _"]
    B --> C["Đặt c vào 5<br/>a b a b a c"]
```

Quyết định tổng thể:

```mermaid
flowchart TD
    S["Đếm tần suất,<br/>top = chữ nhiều nhất"] --> Q{"count[top] > (n + 1) / 2?"}
    Q -- "Có" --> E(["trả chuỗi rỗng"])
    Q -- "Không" --> F["i = 0; rải top trước,<br/>rồi các chữ còn lại"]
    F --> G["mỗi bản: res[i] = chữ, i += 2<br/>nếu i >= n thì i = 1"]
    G --> R(["nối res lại"])
```

### Các bước giải

1. Đếm tần suất; tìm `top` là chữ xuất hiện nhiều nhất.
2. Nếu `count[top] > (n + 1) / 2` (chia nguyên), trả `""`.
3. Duyệt các chữ, `top` trước tiên; mỗi bản đặt vào `res[i]` rồi `i += 2`; khi `i >= n` thì đặt `i = 1`.
4. Nối `res` thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(n + 26).
- **Bộ nhớ:** O(n) cho kết quả, O(26) cho bảng đếm.

### Sau bài này bạn nên biết

- **Kiểm tra khả thi bằng đếm**: chữ phổ biến nhất không được vượt `⌈n/2⌉`; điều kiện cần này hóa ra cũng là đủ.
- Mẹo **rải chẵn trước, lẻ sau** biến bài "không kề nhau" thành bài đặt chỗ, không cần heap.
- Thứ tự rải quan trọng: chữ nhiều nhất phải đi đầu, nếu không nó có thể vòng và tự chạm mình.
- Với bài có nhiều đáp án, tự viết bộ kiểm tra tính chất thay vì so với một đáp án mẫu.

### Bài nâng cao gợi ý

- [621. Task Scheduler](#p0621): cùng ý "chữ nhiều nhất quyết định", nhưng khoảng cách bắt buộc là `n` và được chèn thời gian nghỉ.
- [1054. Distant Barcodes](#p1054): gần như cùng bài trên mảng số, áp dụng thẳng mẹo rải chẵn/lẻ.
- [984. String Without AAA or BBB](04-xu-ly-chuoi.md#p0984): tham lam với giới hạn không quá hai ký tự giống nhau liên tiếp.
- [1405. Longest Happy String](04-xu-ly-chuoi.md#p1405): tham lam bằng heap với ba chữ cái và giới hạn liên tiếp.

### Bài liên quan (cùng tag)

- [3081. Replace Question Marks in String to Minimize Its Value](#p3081) (Counting, Greedy, Hash Table, Heap (Priority Queue), Sorting, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, Heap (Priority Queue), Sorting, String)
- [621. Task Scheduler](#p0621) (Counting, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, Hash Table, Heap (Priority Queue), Sorting, String)
- [1054. Distant Barcodes](#p1054) (Counting, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [2182. Construct String With Repeat Limit](04-xu-ly-chuoi.md#p2182) (Counting, Greedy, Hash Table, Heap (Priority Queue), String)

---

## <a id="p0846"></a>846. Hand of Straights

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/hand-of-straights/) · [Lời giải 4 ngôn ngữ](../../medium/0846-hand-of-straights/)

### Bài toán hỏi gì

Cho một bộ bài (các số nguyên) và kích thước nhóm `k`. Hỏi có chia được **toàn bộ** các lá bài thành các nhóm, mỗi nhóm gồm đúng `k` lá có giá trị liên tiếp nhau, hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isNStraightHand(hand: int[], groupSize: int) → bool`

```text
hand = [1, 2, 3, 6, 2, 3, 4, 7, 8], groupSize = 3
→ true

hand = [1, 2, 3, 4, 5], groupSize = 4
→ false

hand = [5], groupSize = 1
→ true
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia là quay lui, bùng nổ tổ hợp. Cần một quan sát loại bỏ lựa chọn.
- **Câu hỏi then chốt:** lá bài **nhỏ nhất** còn lại phải thuộc nhóm nào? Không nhóm nào chứa lá nhỏ hơn nó, nên nó **bắt buộc là lá đầu tiên** của nhóm. Mà nhóm bắt đầu bằng `x` thì đã bị xác định hoàn toàn: `x, x+1, ..., x+k-1`. Không còn lựa chọn nào cả.
- Đây là kiểu **tham lam được ép buộc**: tại mỗi bước chỉ có một khả năng hợp lệ, nên đi theo nó không bao giờ sai. Nếu thiếu một lá cần thiết, chứng tỏ không có cách chia nào.
- **Tăng tốc:** thay vì lấy từng nhóm một, nếu giá trị nhỏ nhất `x` có `c` lá, thì cả `c` lá đều mở `c` nhóm giống nhau. Trừ một lúc `c` cho mỗi giá trị `x .. x+k-1`.
- **Cấu trúc dữ liệu:** bảng đếm tần suất + danh sách giá trị phân biệt đã sắp xếp. Duyệt theo thứ tự tăng dần đảm bảo luôn xét "lá nhỏ nhất còn lại".
- Kiểm tra nhanh đầu tiên: số lá phải chia hết cho `k`.

### Kiến thức cần có trước

- Bảng băm để đếm tần suất, như trong [1. Two Sum](01-mang-va-bang-bam.md#p0001) hay [49. Group Anagrams](01-mang-va-bang-bam.md#p0049).
- Sắp xếp và duyệt theo thứ tự.
- Ý tưởng tham lam: chứng minh lựa chọn tại mỗi bước là bắt buộc hoặc không làm xấu đi.

### Ý tưởng và sơ đồ

Lần theo `hand = [1, 2, 3, 6, 2, 3, 4, 7, 8]`, `k = 3`. Bảng đếm ban đầu: 1:1, 2:2, 3:2, 4:1, 6:1, 7:1, 8:1.

```mermaid
flowchart TD
    A["Nhỏ nhất 1 (c=1)<br/>nhóm 1,2,3<br/>còn 2:1, 3:1, 4:1, 6:1, 7:1, 8:1"] --> B["Nhỏ nhất 2 (c=1)<br/>nhóm 2,3,4<br/>còn 6:1, 7:1, 8:1"]
    B --> C["Nhỏ nhất 6 (c=1)<br/>nhóm 6,7,8<br/>hết bài"]
    C --> R(["true"])
```

Quyết định tại mỗi giá trị:

```mermaid
flowchart TD
    X["Giá trị x theo thứ tự tăng<br/>c = count[x]"] --> Q0{"c == 0?"}
    Q0 -- "Có" --> NEXT["Sang giá trị tiếp"]
    Q0 -- "Không" --> L["Với v = x .. x+k-1"]
    L --> Q{"count[v] >= c?"}
    Q -- "Không" --> F(["false"])
    Q -- "Có" --> SUB["count[v] -= c"] --> L
```

### Các bước giải

1. Nếu `len(hand) % k != 0`, trả về false.
2. Đếm tần suất mỗi giá trị, sắp xếp các giá trị phân biệt.
3. Với mỗi giá trị `x` theo thứ tự tăng, `c = count[x]`; nếu `c > 0` thì với mỗi `v` từ `x` tới `x + k - 1`: nếu `count[v] < c` trả về false, ngược lại trừ `c`.
4. Duyệt xong mà không lỗi thì trả về true.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; phần trừ là O(n) vì mỗi lần mở nhóm tốn `k` bước nhưng cũng tiêu đi ít nhất `k` lá.
- **Bộ nhớ:** O(n) cho bảng đếm.

### Sau bài này bạn nên biết

- Mẹo tham lam kinh điển: **nhìn phần tử cực trị** (nhỏ nhất, lớn nhất). Nó thường bị ép vào một vai trò duy nhất.
- Xử lý theo **lô** (`c` nhóm một lúc) thay vì từng nhóm giúp tránh lặp thừa.
- Bẫy: giá trị lớn (tới 10⁹) nên không thể dùng mảng đếm theo chỉ số; dùng bảng băm. Nhớ kiểm tra chia hết trước.

### Bài nâng cao gợi ý

- [1296. Divide Array in Sets of K Consecutive Numbers](#p1296): cùng bài toán với cách phát biểu khác.
- [659. Split Array into Consecutive Subsequences](#p0659): nhóm liên tiếp nhưng độ dài tự do (ít nhất 3), tham lam tinh tế hơn.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): tìm dãy giá trị liên tiếp dài nhất bằng bảng băm.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table, Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Sorting)
- [954. Array of Doubled Pairs](01-mang-va-bang-bam.md#p0954) (Array, Greedy, Hash Table, Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Hash Table, Sorting)
- [1090. Largest Values From Labels](01-mang-va-bang-bam.md#p1090) (Array, Greedy, Hash Table, Sorting)
- [1296. Divide Array in Sets of K Consecutive Numbers](#p1296) (Array, Greedy, Hash Table, Sorting)

---

## <a id="p0857"></a>857. Minimum Cost to Hire K Workers

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-hire-k-workers/) · [Lời giải 4 ngôn ngữ](../../hard/0857-minimum-cost-to-hire-k-workers/)

### Bài toán hỏi gì

Mỗi công nhân có một chỉ số chất lượng và một mức lương tối thiểu. Cần chọn đúng `k` người, trả lương mỗi người tỉ lệ thuận với chất lượng của họ và không thấp hơn mức tối thiểu của họ. Tìm tổng tiền nhỏ nhất phải trả (một số thực).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mincostToHireWorkers(quality: int[], wage: int[], k: int) → float`

```text
quality = [10, 20, 5], wage = [70, 50, 30], k = 2
→ 105.0

quality = [3, 1, 10, 10, 1], wage = [4, 8, 2, 2, 7], k = 3
→ 30.666667

quality = [5], wage = [10], k = 1
→ 10.0
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Cách nghĩ

- **Ngây thơ:** thử mọi tổ hợp `k` người trong `n`, với mỗi tổ hợp tính chi phí. Số tổ hợp là C(n, k), bùng nổ ngay khi n vài chục.
- **Viết lại chi phí của một nhóm.** "Tỉ lệ thuận với chất lượng" nghĩa là cả nhóm được trả cùng một **đơn giá** `r` cho mỗi đơn vị chất lượng. Để không ai bị trả dưới mức tối thiểu, cần `r >= wage / quality` của mọi người trong nhóm, nên `r` nhỏ nhất có thể chính là **tỉ lệ lớn nhất** trong nhóm. Chi phí = `r_max * (tổng chất lượng)`.
- **Câu hỏi then chốt:** chi phí là tích của hai đại lượng kéo về hai phía. Mẹo kinh điển là **cố định một đại lượng** rồi tối ưu đại lượng kia. Nếu ta cố định người có tỉ lệ lớn nhất (gọi là "người đặt giá"), thì mọi người khác phải có tỉ lệ không lớn hơn, và ta chỉ cần chọn `k - 1` người có **chất lượng nhỏ nhất** trong số đó.
- Sắp xếp theo tỉ lệ tăng dần, khi duyệt tới người thứ `i` thì "các ứng viên hợp lệ" chính là tất cả những người đã đi qua. Duy trì `k` chất lượng nhỏ nhất của một tập đang lớn dần là việc của **max-heap kích thước k**: thêm vào, nếu quá `k` thì bỏ phần tử lớn nhất.
- Chi tiết tinh tế: nếu người đặt giá vừa thêm vào lại bị bỏ ngay (vì chất lượng quá lớn), thì nhóm còn lại giống nhóm trước nhưng đơn giá cao hơn, nên ứng viên mới không bao giờ tốt hơn. Không cần xử lý riêng.

### Kiến thức cần có trước

- Sắp xếp theo khóa tự định nghĩa (ở đây là `wage / quality`).
- Heap (hàng đợi ưu tiên), đặc biệt kỹ thuật "giữ k phần tử nhỏ nhất bằng max-heap": [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215).
- Tư duy tham lam "cố định một chiều, tối ưu chiều còn lại".

### Ý tưởng và sơ đồ

Luồng xử lý cho mỗi công nhân theo thứ tự tỉ lệ tăng dần:

```mermaid
flowchart TD
    A["Sắp xếp theo tỉ lệ wage / quality tăng dần"] --> B["Lấy công nhân i (tỉ lệ r_i)"]
    B --> C["Đẩy quality_i vào max-heap<br/>total += quality_i"]
    C --> D{"heap có hơn k phần tử?"}
    D -- "Có" --> E["Bỏ chất lượng lớn nhất<br/>total -= giá trị đó"]
    D -- "Không" --> F{"heap đúng k phần tử?"}
    E --> F
    F -- "Có" --> G["Ứng viên: total * r_i<br/>cập nhật best"]
    F -- "Không" --> B
    G --> B
```

Dò vết với chất lượng `[10, 20, 5]`, lương `[70, 50, 30]`, `k = 2`. Tỉ lệ lần lượt là 7, 2.5, 6, nên thứ tự duyệt là người 1 (2.5), người 2 (6), người 0 (7):

```mermaid
flowchart LR
    S1["Người 1: q = 20, r = 2.5<br/>heap {20}, total 20<br/>chưa đủ k"] --> S2["Người 2: q = 5, r = 6<br/>heap {20, 5}, total 25<br/>ứng viên 25 * 6 = 150"]
    S2 --> S3["Người 0: q = 10, r = 7<br/>thêm 10, bỏ 20<br/>heap {10, 5}, total 15<br/>ứng viên 15 * 7 = 105"]
    S3 --> R(["Kết quả 105"])
```

Bước cuối cho thấy sức mạnh của heap: dù người 0 đắt hơn về tỉ lệ, việc bỏ người có chất lượng 20 làm tổng chất lượng giảm mạnh, cho chi phí tốt hơn.

### Các bước giải

1. Ghép `(quality, wage)` của từng người và sắp xếp theo `wage / quality` tăng dần.
2. Duyệt theo thứ tự đó, đẩy chất lượng vào max-heap và cộng vào `total`.
3. Nếu heap có hơn `k` phần tử, lấy ra phần tử lớn nhất và trừ khỏi `total`.
4. Nếu heap có đúng `k` phần tử, cập nhật `best = min(best, total * wage / quality)` của người hiện tại.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp một lần, mỗi người vào và ra heap tối đa một lần.
- **Bộ nhớ:** O(n) cho mảng đã sắp xếp và heap.

### Sau bài này bạn nên biết

- Khi mục tiêu là **tích (hoặc tổng) của một giá trị max và một tổng**, hãy sắp xếp theo đại lượng max rồi quét: phần tử hiện tại "đóng vai" max, phần còn lại chọn bằng heap.
- Max-heap kích thước `k` giữ `k` phần tử **nhỏ nhất** (và ngược lại); đừng nhầm chiều.
- Trong C#/JS cần tự lo max-heap: C# dùng `PriorityQueue` với độ ưu tiên âm, JS phải tự viết heap nhị phân.
- Kết quả là số thực: so sánh tỉ lệ bằng phép chia là đủ ở đây, nhưng nếu cần chính xác tuyệt đối có thể so sánh bằng nhân chéo `w1 * q2` với `w2 * q1`.

### Bài nâng cao gợi ý

- [1383. Maximum Performance of a Team](#p1383): gần như cùng khuôn: sắp xếp theo hiệu suất (giá trị min), heap giữ tổng tốc độ lớn nhất.
- [2542. Maximum Subsequence Score](17-sap-xep-heap-chia-de-tri.md#p2542): tổng nhân với giá trị nhỏ nhất, cùng mẫu sắp xếp và heap kích thước k.
- [502. IPO](#p0502): tham lam với hai heap, mở khóa dần các lựa chọn theo vốn.
- [630. Course Schedule III](#p0630): sắp xếp theo hạn chót, dùng max-heap để "hối hận" bỏ lựa chọn tệ nhất.

### Bài liên quan (cùng tag)

- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1338. Reduce Array Size to The Half](#p1338) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p0860"></a>860. Lemonade Change

**Độ khó:** Dễ · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/lemonade-change/) · [Lời giải 4 ngôn ngữ](../../easy/0860-lemonade-change/)

### Bài toán hỏi gì

Mỗi ly nước giá 5 đô; khách xếp hàng trả bằng tờ 5, 10 hoặc 20. Ban đầu không có tiền lẻ. Hỏi có thể thối đúng tiền cho từng người theo thứ tự hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lemonadeChange(bills: int[]) → bool`

```text
bills = [5, 5, 5, 10, 20]
→ true

bills = [5, 5, 10, 10, 20]
→ false

bills = [10]
→ false
```

### Cách nghĩ

- **Quan sát đầu tiên:** tờ 20 không bao giờ dùng để thối (tiền thối lớn nhất là 15). Vậy chỉ cần **đếm** số tờ 5 và tờ 10 đang có, không cần nhớ gì thêm.
- Khách trả 5: không thối. Khách trả 10: bắt buộc thối một tờ 5.
- **Câu hỏi then chốt** nằm ở khách trả 20: thối 15 bằng `10 + 5` hay `5 + 5 + 5`? Tờ 5 dùng được cho **cả** khách trả 10 lẫn khách trả 20, còn tờ 10 chỉ giúp được khách trả 20. Vậy tờ 5 "linh hoạt" hơn, ta nên giữ nó lại: **ưu tiên dùng tờ 10 trước**.
- Lựa chọn tham lam này an toàn: sau khi thối bằng `10 + 5`, ta còn giữ nhiều tờ 5 hơn so với cách thối ba tờ 5, và mọi tình huống sau này cách kia xử lý được thì cách này cũng xử lý được.

### Kiến thức cần có trước

- Mô phỏng tuần tự với biến đếm.
- Ý tưởng tham lam và lập luận "đổi chỗ" (exchange argument): [122. Best Time to Buy and Sell Stock II](#p0122), [55. Jump Game](#p0055).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    B["Khách đưa tờ tiền"] --> Q{"Mệnh giá?"}
    Q -- "5" --> P5["fives + 1"]
    Q -- "10" --> C10{"Có tờ 5?"}
    C10 -- "Có" --> P10["fives - 1, tens + 1"]
    C10 -- "Không" --> F(["false"])
    Q -- "20" --> C20{"Có 10 và 5?"}
    C20 -- "Có" --> P20A["tens - 1, fives - 1"]
    C20 -- "Không" --> C20B{"Có ba tờ 5?"}
    C20B -- "Có" --> P20B["fives - 3"]
    C20B -- "Không" --> F
```

Dò vết `[5, 5, 10, 10, 20]`: sau hai khách đầu có 2 tờ 5; hai khách trả 10 lấy hết cả hai tờ 5 (còn 2 tờ 10); khách trả 20 cần thối 15 nhưng không còn tờ 5 nào: `false`. Hai tờ 10 trong túi không giúp được gì, đúng như nhận xét "tờ 10 kém linh hoạt".

### Các bước giải

1. Khởi tạo `fives = tens = 0`.
2. Với mỗi tờ tiền: 5 thì tăng `fives`; 10 thì cần một tờ 5; 20 thì ưu tiên `10 + 5`, nếu không thì ba tờ 5.
3. Nếu có lúc không thối được, trả về `false`; đi hết hàng thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tham lam đúng khi bạn chứng minh được lựa chọn của mình **không làm xấu đi** trạng thái so với mọi lựa chọn khác. Ở đây "giữ tài nguyên linh hoạt nhất" là nguyên tắc.
- Chỉ lưu những gì ảnh hưởng tới tương lai: tờ 20 không bao giờ được dùng lại nên không cần đếm.
- Thứ tự khách quan trọng: không được sắp xếp lại mảng.

### Bài nâng cao gợi ý

- [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam ghép cặp nhỏ nhất đủ dùng.
- [134. Gas Station](#p0134): mô phỏng một vòng với số dư, cũng có lập luận tham lam gọn.
- [322. Coin Change](10-quy-hoach-dong.md#p0322): khi mệnh giá tùy ý thì tham lam sai, phải dùng quy hoạch động.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p0861"></a>861. Score After Flipping Matrix

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Bit Manipulation, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/score-after-flipping-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/0861-score-after-flipping-matrix/)

### Bài toán hỏi gì

Cho một ma trận 0/1. Được phép đảo (0 thành 1 và ngược lại) toàn bộ một hàng hoặc một cột, bao nhiêu lần tùy ý. Đọc mỗi hàng như một số nhị phân; tìm tổng lớn nhất có thể của các số đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `matrixScore(grid: int[][]) → int`

```text
grid = [[0, 0, 1, 1], [1, 0, 1, 0], [1, 1, 0, 0]]
→ 39

grid = [[0]]
→ 1

grid = [[1]]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** mỗi hàng và mỗi cột hoặc đảo hoặc không, nên có `2^(m+n)` cấu hình. Với lưới 20 x 20 là 2^40, không thể thử hết.
- **Câu hỏi then chốt:** bit nào quan trọng nhất? Bit đầu hàng có giá trị `2^(n-1)`, **lớn hơn tổng tất cả các bit phía sau** (`2^(n-1) - 1`). Vậy một hàng bắt đầu bằng 0 luôn nên được đảo: dù các bit sau có tệ đi thế nào, ta vẫn lời.
- Điều này **cố định toàn bộ quyết định theo hàng**: hàng `i` được đảo đúng khi `grid[i][0] == 0`. Sau đó cột 0 toàn là 1 và không nên đảo nữa.
- Khi hàng đã cố định, các cột còn lại **độc lập** với nhau: cột `j` đóng góp `(số bit 1) * 2^(n-1-j)`, và đảo cột biến `ones` thành `m - ones`. Chọn cái lớn hơn.
- Mẹo cài đặt: không cần sửa lưới. Sau khi đảo hàng, ô `(i, j)` bằng 1 đúng khi `grid[i][j] == grid[i][0]`.

### Kiến thức cần có trước

- Biểu diễn nhị phân và giá trị vị trí của bit.
- Phép XOR / đảo bit: [136. Single Number](05-toan-va-bit.md#p0136).
- Tư duy tham lam theo thứ tự ưu tiên (bit cao quyết định trước).

### Ý tưởng và sơ đồ

Thứ tự ra quyết định:

```mermaid
flowchart TD
    A["Bit đầu mỗi hàng nặng hơn<br/>tổng các bit còn lại"] --> B["Đảo mọi hàng có grid[i][0] = 0<br/>cột 0 thành toàn 1"]
    B --> C["Các cột j ≥ 1 giờ độc lập"]
    C --> D["Đếm ones = số hàng có grid[i][j] = grid[i][0]"]
    D --> E["Cộng max(ones, m - ones) * 2^(n-1-j)"]
```

Dò vết với lưới `[[0,0,1,1],[1,0,1,0],[1,1,0,0]]` (m = 3, n = 4). Hàng 0 bắt đầu bằng 0 nên được đảo (ảo), hai hàng còn lại giữ nguyên:

```mermaid
flowchart LR
    C0["Cột 0: cả 3 hàng là 1<br/>3 * 8 = 24"] --> C1["Cột 1: ones = 2<br/>giữ, 2 * 4 = 8"]
    C1 --> C2["Cột 2: ones = 1<br/>đảo cột, 2 * 2 = 4"]
    C2 --> C3["Cột 3: ones = 0<br/>đảo cột, 3 * 1 = 3"]
    C3 --> R(["Tổng 24 + 8 + 4 + 3 = 39"])
```

Ở cột 3 chẳng hạn: cả ba ô đều khác ô đầu hàng của mình, tức sau khi đảo hàng cả cột là 0; đảo cột biến chúng thành ba bit 1.

### Các bước giải

1. `total = m * 2^(n-1)` cho cột đầu.
2. Với mỗi cột `j` từ 1 tới `n - 1`: đếm `ones` = số hàng có `grid[i][j] == grid[i][0]`.
3. Cộng `max(ones, m - ones) * 2^(n-1-j)` vào `total`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(m * n), duyệt mỗi ô một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bất đẳng thức `2^k > 2^0 + 2^1 + ... + 2^(k-1)` là chìa khóa của rất nhiều bài tham lam trên bit: **ưu tiên bit cao trước**.
- Khi các thao tác giao nhau (hàng và cột), hãy tìm một nhóm thao tác mà ta **cố định được** trước, để phần còn lại tách thành các bài con độc lập.
- Có thể "đảo ảo" bằng phép so sánh thay vì sửa dữ liệu đầu vào.

### Bài nâng cao gợi ý

- [832. Flipping an Image](02-hai-con-tro.md#p0832): bài khởi động về đảo bit trên ma trận.
- [1072. Flip Columns For Maximum Number of Equal Rows](01-mang-va-bang-bam.md#p1072): cũng đảo cột, nhưng nhìn các hàng theo "mẫu" để gom nhóm.
- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995): tham lam từ trái sang phải với các phép đảo chồng lên nhau.

### Bài liên quan (cùng tag)

- [3858. Minimum Bitwise OR From Grid](10-quy-hoach-dong.md#p3858) (Array, Bit Manipulation, Greedy, Matrix)
- [782. Transform to Chessboard](05-toan-va-bit.md#p0782) (Array, Bit Manipulation, Matrix)
- [807. Max Increase to Keep City Skyline](12-ma-tran-khoang-mo-phong.md#p0807) (Array, Greedy, Matrix)
- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Bit Manipulation, Matrix)
- [864. Shortest Path to Get All Keys](14-do-thi-bfs-dfs.md#p0864) (Array, Bit Manipulation, Matrix)
- [980. Unique Paths III](09-quay-lui.md#p0980) (Array, Bit Manipulation, Matrix)

---

## <a id="p0870"></a>870. Advantage Shuffle

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/advantage-shuffle/) · [Lời giải 4 ngôn ngữ](../../medium/0870-advantage-shuffle/)

### Bài toán hỏi gì

Có hai mảng cùng độ dài. Hãy sắp xếp lại mảng thứ nhất sao cho khi so từng vị trí với mảng thứ hai, số vị trí mà mảng thứ nhất **lớn hơn hẳn** là nhiều nhất có thể. Mọi cách sắp đạt mức tối đa đều được chấp nhận.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `advantageCount(nums1: int[], nums2: int[]) → int[]`

```text
nums1 = [2, 7, 11, 15], nums2 = [1, 10, 4, 11]
→ [2, 11, 7, 15]

nums1 = [12, 24, 8, 32], nums2 = [13, 25, 32, 11]
→ [24, 32, 8, 12]

nums1 = [5], nums2 = [3]
→ [5]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị, `n!` cách, vô vọng ngay cả với `n = 15`.
- Đây chính là bài **đua ngựa Điền Kỵ** nổi tiếng: ta có một đàn ngựa, đối thủ có một đàn ngựa, mỗi cặp đấu một trận, cần thắng nhiều trận nhất.
- **Câu hỏi then chốt:** *xét con ngựa mạnh nhất của đối thủ, ta nên cử con nào?*
  - Nếu con mạnh nhất của ta thắng được nó: cử luôn. Đây là đối thủ khó nhất còn lại; mọi con của ta thắng được nó cũng thắng được mọi đối thủ khác, nên dùng con mạnh nhất ở đây không làm mất gì.
  - Nếu ngay cả con mạnh nhất của ta cũng thua: trận này chắc chắn thua, vậy **hy sinh con yếu nhất** và giữ các con mạnh cho những trận còn thắng được.
- Hai quyết định trên chỉ cần biết "con mạnh nhất còn lại" và "con yếu nhất còn lại" của ta. Sắp xếp mảng của ta rồi dùng **hai con trỏ** ở hai đầu là đủ.
- Đối thủ được xét theo thứ tự giảm dần, nhưng đáp án phải ghi vào **đúng vị trí gốc** của đối thủ, nên ta sắp xếp chỉ số chứ không sắp xếp giá trị.
- Tính đúng đắn: lập luận hoán đổi. Lấy một cách xếp tối ưu bất kỳ, ta có thể đổi chỗ để nó khớp với lựa chọn tham lam ở đối thủ mạnh nhất mà không mất trận thắng nào; lặp lại cho các đối thủ tiếp theo.

### Kiến thức cần có trước

- Sắp xếp, và sắp xếp **chỉ số** theo giá trị (argsort).
- Kỹ thuật hai con trỏ ở hai đầu mảng đã sắp xếp (xem [11. Container With Most Water](02-hai-con-tro.md#p0011), [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167)).
- Thuật toán tham lam và lập luận hoán đổi.

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [12, 24, 8, 32]`, `nums2 = [13, 25, 32, 11]`. Ta sắp `a = [8, 12, 24, 32]`, xét đối thủ từ mạnh đến yếu:

```mermaid
flowchart TD
    S["a = [8, 12, 24, 32]<br/>lo = 0, hi = 3"] --> A["Đối thủ 32 (vị trí 2)<br/>a[hi] = 32 không lớn hơn 32<br/>hy sinh a[lo] = 8"]
    A --> B["Đối thủ 25 (vị trí 1)<br/>a[hi] = 32 > 25: thắng"]
    B --> C["Đối thủ 13 (vị trí 0)<br/>a[hi] = 24 > 13: thắng"]
    C --> D["Đối thủ 11 (vị trí 3)<br/>a[hi] = 12 > 11: thắng"]
    D --> R(["Kết quả [24, 32, 8, 12]: thắng 3 trận"])
```

Quy tắc ở mỗi bước:

```mermaid
flowchart LR
    X["Đối thủ mạnh nhất còn lại b"] --> Q{"a[hi] > b?"}
    Q -- "Có" --> W["Cử a[hi], hi giảm 1<br/>(thắng trận này)"]
    Q -- "Không" --> L["Cử a[lo], lo tăng 1<br/>(trận chắc chắn thua)"]
```

### Các bước giải

1. Sắp xếp bản sao của `nums1` tăng dần thành `a`; đặt `lo = 0`, `hi = n - 1`.
2. Sắp xếp các chỉ số của `nums2` theo giá trị giảm dần.
3. Với mỗi chỉ số `i` theo thứ tự đó: nếu `a[hi] > nums2[i]` thì `res[i] = a[hi]` và giảm `hi`; ngược lại `res[i] = a[lo]` và tăng `lo`.
4. Trả về `res`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho hai lần sắp xếp; vòng gán chỉ O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp, mảng chỉ số và kết quả.

### Sau bài này bạn nên biết

- Mẫu **"đua ngựa Điền Kỵ"**: thắng được thì dùng quân vừa đủ mạnh hoặc mạnh nhất tùy thứ tự xét; thua chắc thì hy sinh quân yếu nhất.
- Khi đáp án phải giữ vị trí gốc, hãy **sắp xếp chỉ số**, đừng sắp xếp làm mất thông tin vị trí.
- Phép so sánh là **lớn hơn hẳn**: giá trị bằng nhau không tính là thắng, dễ sai ở dấu `>=`.
- Bài có nhiều đáp án đúng; kiểm thử nên kiểm tra "là hoán vị và đạt số trận thắng tối đa".

### Bài nâng cao gợi ý

- [455. Assign Cookies](02-hai-con-tro.md#p0455): ghép hai mảng đã sắp xếp theo tham lam, phiên bản đơn giản hơn.
- [881. Boats to Save People](02-hai-con-tro.md#p0881): hai con trỏ ở hai đầu mảng đã sắp xếp, ghép nặng nhất với nhẹ nhất.
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826): ghép người với việc sau khi sắp xếp cả hai phía.

### Bài liên quan (cùng tag)

- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Greedy, Sorting, Two Pointers)
- [881. Boats to Save People](02-hai-con-tro.md#p0881) (Array, Greedy, Sorting, Two Pointers)
- [948. Bag of Tokens](02-hai-con-tro.md#p0948) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p0871"></a>871. Minimum Number of Refueling Stops

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-refueling-stops/) · [Lời giải 4 ngôn ngữ](../../hard/0871-minimum-number-of-refueling-stops/)

### Bài toán hỏi gì

Một chiếc xe chạy trên đường thẳng về đích, mỗi đơn vị quãng đường tốn một đơn vị xăng, bình xăng không giới hạn. Dọc đường có các trạm xăng ở vị trí đã biết, mỗi trạm có một lượng xăng. Hỏi xe phải dừng ở **ít nhất bao nhiêu trạm** để tới đích, hoặc trả về -1 nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minRefuelStops(target: int, startFuel: int, stations: int[][]) → int`

```text
target = 1, startFuel = 1, stations = []
→ 0

target = 100, startFuel = 1, stations = [[10, 100]]
→ -1

target = 100
startFuel = 10
stations = [[10, 60], [20, 30], [30, 30], [60, 40]]
→ 2
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con các trạm để dừng: 2^n khả năng, không khả thi. Một bước tốt hơn là quy hoạch động `dp[t]` = quãng đường xa nhất đạt được với đúng `t` lần dừng, mất O(n²). Đúng, nhưng còn có cách nhanh và đẹp hơn.
- **Câu hỏi then chốt:** *có cần quyết định dừng hay không ngay khi đi qua trạm?* Không! Vì bình không giới hạn, "đổ xăng ở trạm đã đi qua" cho cùng kết quả như thể đã dừng ở đó từ trước. Ta có thể **trì hoãn quyết định** tới lúc thật sự cần.
- Lúc nào cần? Khi xăng hiện có không đủ đi xa hơn. Khi đó, trong các trạm đã đi qua mà chưa dùng, nên chọn trạm nào? Trạm **nhiều xăng nhất**: nó đẩy tầm với xa nhất với cùng một lần dừng, và mọi trạm khác vẫn còn để dành cho sau.
- "Liên tục lấy phần tử lớn nhất trong một tập đang lớn dần" chính là việc của **hàng đợi ưu tiên (max-heap)**.

### Kiến thức cần có trước

- Heap / hàng đợi ưu tiên: thêm và lấy phần tử lớn nhất trong O(log n).
- Tư duy tham lam và lập luận trao đổi (exchange argument).
- Bài [134. Gas Station](#p0134) (Gas Station) cho cảm giác về mô hình "xăng và quãng đường".

### Ý tưởng và sơ đồ

Gọi `reach` là vị trí xa nhất xe tới được với số xăng đã lấy. Ban đầu `reach = startFuel`. Mỗi khi `reach < target`, ta nạp vào heap mọi trạm có vị trí `<= reach` (xe đã đi ngang chúng), rồi "đổ hồi tố" ở trạm lớn nhất trong heap.

Ví dụ `target = 100`, `startFuel = 10`, các trạm `(10, 60), (20, 30), (30, 30), (60, 40)`:

```mermaid
flowchart LR
    A["reach = 10<br/>heap: {60}"] -- "lấy 60, dừng 1" --> B["reach = 70<br/>heap: {30, 30, 40}"]
    B -- "lấy 40, dừng 2" --> C["reach = 110 ≥ 100"]
    C --> R(["Kết quả: 2"])
```

Vòng lặp tổng quát:

```mermaid
flowchart TD
    S["reach = startFuel, stops = 0"] --> Q{"reach ≥ target?"}
    Q -- "Có" --> OK(["Trả về stops"])
    Q -- "Không" --> P["Đẩy vào heap mọi trạm<br/>có vị trí ≤ reach"]
    P --> E{"Heap rỗng?"}
    E -- "Có" --> FAIL(["Trả về -1"])
    E -- "Không" --> T["reach += lớn nhất trong heap<br/>stops += 1"]
    T --> Q
```

Vì sao tham lam đúng? Giả sử lời giải tối ưu dùng `t` trạm. Sau khi ta đã lấy `t` trạm lớn nhất "có thể với tới" theo thứ tự, tầm với của ta không bao giờ kém tầm với của lời giải tối ưu sau cùng số lần dừng: mỗi lần ta đều chọn lượng xăng lớn nhất trong số những trạm mà lời giải kia cũng chỉ có thể chọn từ đó.

### Các bước giải

1. `reach = startFuel`, `stops = 0`, chỉ số trạm `i = 0`, heap rỗng.
2. Trong khi `reach < target`:
   - Khi `stations[i]` có vị trí `<= reach`: đẩy lượng xăng của nó vào heap, tăng `i`.
   - Nếu heap rỗng: trả về -1.
   - Lấy phần tử lớn nhất cộng vào `reach`, tăng `stops`.
3. Trả về `stops`.

### Độ phức tạp

- **Thời gian:** O(n log n), mỗi trạm vào và ra heap tối đa một lần.
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Mẫu **"trì hoãn quyết định + heap"**: đi tiếp, ghi nhớ các lựa chọn đã bỏ qua, và chỉ "dùng hồi tố" lựa chọn tốt nhất khi bị buộc phải dùng.
- Một bài trông như quy hoạch động O(n²) đôi khi có lời giải tham lam O(n log n) khi lựa chọn có thể "đổi thứ tự" mà không ảnh hưởng kết quả.
- Cẩn thận tràn số: tổng xăng có thể vượt 2^31 (C# dùng `long` cho `reach`).
- Trạm nằm đúng tại vị trí `reach` vẫn tới được (dùng `<=`).

### Bài nâng cao gợi ý

- [1642. Furthest Building You Can Reach](#p1642): cùng ý "dùng tài nguyên quý cho những bước lớn nhất", quản lý bằng heap.
- [630. Course Schedule III](#p0630): tham lam với heap, gặp xung đột thì bỏ lựa chọn tệ nhất đã nhận.
- [502. IPO](#p0502): mở khóa dần các lựa chọn theo vốn, mỗi lần lấy lợi nhuận lớn nhất từ heap.
- [134. Gas Station](#p0134): bài xăng xe kinh điển, tham lam một lượt.

### Bài liên quan (cùng tag)

- [1388. Pizza With 3n Slices](10-quy-hoach-dong.md#p1388) (Array, Dynamic Programming, Greedy, Heap (Priority Queue))
- [45. Jump Game II](#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Dynamic Programming, Greedy)
- [376. Wiggle Subsequence](#p0376) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)

---

## <a id="p0945"></a>945. Minimum Increment to Make Array Unique

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-increment-to-make-array-unique/) · [Lời giải 4 ngôn ngữ](../../medium/0945-minimum-increment-to-make-array-unique/)

### Bài toán hỏi gì

Cho một mảng số nguyên không âm. Mỗi bước được tăng một phần tử lên 1. Hỏi cần ít bước nhất bao nhiêu để mọi phần tử trong mảng đều khác nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minIncrementForUnique(nums: int[]) → int`

```text
nums = [1, 2, 2]
→ 1

nums = [3, 2, 1, 2, 1, 7]
→ 6

nums = [0]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử bị trùng, tăng dần từng đơn vị cho tới khi gặp giá trị chưa ai dùng. Nếu có rất nhiều số giống nhau (ví dụ 10^5 số 0), mỗi số phải "dò" qua cả dãy giá trị đã chiếm, tổng chi phí lên tới O(n²).
- **Câu hỏi then chốt:** giá trị chỉ được **tăng**, không được giảm. Vậy số nhỏ nên lấy chỗ nhỏ, số lớn lấy chỗ lớn. Nếu ta xếp các số theo thứ tự tăng dần, mỗi số chỉ cần lấy **chỗ trống nhỏ nhất mà không nhỏ hơn chính nó**.
- Sau khi sắp xếp, "chỗ trống nhỏ nhất" rất dễ biết: nó chính là giá trị mà số liền trước vừa nhận, cộng 1. Ta không cần tập hợp các giá trị đã dùng, chỉ cần một biến `need`.
- **Vì sao tham lam đúng:** hai số `a ≤ b` nhận hai chỗ `p < q`. Gán `a → p, b → q` tốn `(p - a) + (q - b)`, gán chéo `a → q, b → p` tốn đúng bằng tổng đó (nếu hợp lệ), nên thứ tự không làm tăng chi phí; còn đẩy một số lên cao hơn chỗ trống đầu tiên chỉ tốn thêm. Vì thế xếp tăng dần rồi lấp chỗ trống liền kề là tối ưu.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Tư duy tham lam: chứng minh bằng lập luận "đổi chỗ không làm tốt hơn".
- Biết rằng tổng số bước có thể lớn (cỡ n²/2), nên cần chú ý kiểu số ở C#.

### Ý tưởng và sơ đồ

Với `nums = [3, 2, 1, 2, 1, 7]`, sắp xếp được `[1, 1, 2, 2, 3, 7]`:

```mermaid
flowchart LR
    A["x = 1, need = 0<br/>need = max(0, 1) = 1<br/>tốn 0, need = 2"] --> B["x = 1<br/>lên 2, tốn 1<br/>need = 3"]
    B --> C["x = 2<br/>lên 3, tốn 1<br/>need = 4"]
    C --> D["x = 2<br/>lên 4, tốn 2<br/>need = 5"]
    D --> E["x = 3<br/>lên 5, tốn 2<br/>need = 6"]
    E --> F["x = 7<br/>need = 7, tốn 0"]
    F --> R(["Tổng = 6"])
```

Mỗi phần tử chỉ có hai khả năng: nó đã lớn hơn mọi chỗ đã dùng (nhảy `need` lên bằng nó, không tốn gì), hoặc nó phải được nâng lên `need`:

```mermaid
flowchart TD
    X["Lấy x tiếp theo (đã sắp xếp)"] --> Q{"x ≥ need?"}
    Q -- "Có" --> J["need = x, không tốn bước"]
    Q -- "Không" --> U["Tăng x lên need<br/>cộng need - x vào đáp án"]
    J --> N["need = need + 1"]
    U --> N
    N --> X
```

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Khởi tạo `need = 0`, `moves = 0`.
3. Với mỗi `x`: `need = max(need, x)`; `moves += need - x`; `need += 1`.
4. Trả về `moves`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; vòng duyệt sau đó là O(n). Có thể thay bằng đếm tần suất trên miền giá trị để được O(n + max).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi giá trị chỉ được dịch chuyển **một chiều**, sắp xếp rồi xử lý theo thứ tự thường biến bài toán gán thành một phép quét tuyến tính.
- Thay vì lưu tập các giá trị đã dùng, hãy hỏi: "sau khi sắp xếp, thông tin nào về quá khứ là đủ?" Ở đây chỉ một số `need`.
- Cẩn thận tràn số: với nhiều số trùng, tổng bước có thể vượt 2^31 trong các bài biến thể; ở C# lời giải cộng dồn bằng `long`.

### Bài nâng cao gợi ý

- [1647. Minimum Deletions to Make Character Frequencies Unique](#p1647): cùng ý "làm cho các giá trị khác nhau", nhưng được giảm thay vì tăng.
- [1846. Maximum Element After Decreasing and Rearranging](05-toan-va-bit.md#p1846): sắp xếp rồi tham lam giới hạn từng phần tử theo phần tử trước.
- [453. Minimum Moves to Equal Array Elements](05-toan-va-bit.md#p0453): một bài đếm số bước khác, cần đổi góc nhìn để có công thức gọn.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Counting, Greedy, Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Counting, Greedy, Sorting)
- [1090. Largest Values From Labels](01-mang-va-bang-bam.md#p1090) (Array, Counting, Greedy, Sorting)
- [1481. Least Number of Unique Integers after K Removals](01-mang-va-bang-bam.md#p1481) (Array, Counting, Greedy, Sorting)
- [3035. Maximum Palindromes After Operations](01-mang-va-bang-bam.md#p3035) (Array, Counting, Greedy, Sorting)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Sorting)

---

## <a id="p1005"></a>1005. Maximize Sum Of Array After K Negations

**Độ khó:** Dễ · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-sum-of-array-after-k-negations/) · [Lời giải 4 ngôn ngữ](../../easy/1005-maximize-sum-of-array-after-k-negations/)

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k`. Phải đổi dấu đúng `k` lần (mỗi lần chọn một chỉ số, được chọn lại chỉ số cũ). Tìm tổng lớn nhất của mảng sau khi đổi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestSumAfterKNegations(nums: int[], k: int) → int`

```text
nums = [4, 2, 3], k = 1
→ 5

nums = [3, -1, 0, 2], k = 3
→ 6

nums = [2, -3, -1, 5, -4], k = 2
→ 13
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách phân bổ `k` lần đổi dấu: bùng nổ tổ hợp.
- **Câu hỏi đúng:** một lần đổi dấu phần tử `x` làm tổng thay đổi `-2x`. Muốn tăng nhiều nhất thì đổi phần tử **âm nhất**. Đây là lựa chọn tham lam tự nhiên; và nó an toàn vì đổi một số âm khác không bao giờ được lợi hơn.
- **Hết số âm nhưng còn lượt?** Hai lần đổi trên cùng một phần tử triệt tiêu nhau, nên chỉ **tính chẵn lẻ** của số lượt còn lại. Chẵn: không mất gì. Lẻ: buộc phải đổi dấu một phần tử, chọn phần tử có **giá trị tuyệt đối nhỏ nhất** để thiệt ít nhất.
- Sau pha đầu, mọi số đã lật đều không âm (hoặc vẫn còn số âm nhưng khi đó `k` đã hết), nên "giá trị tuyệt đối nhỏ nhất" chính là **min hiện tại của mảng**. Phần tử đó có thể là một số vừa được lật, vì vậy phải lấy min sau khi lật chứ không phải trước.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Tư duy tham lam: chứng minh rằng lựa chọn tốt nhất cục bộ không làm hỏng lựa chọn sau.
- Tính chẵn lẻ: thao tác lặp lại hai lần là trung hoà.

### Ý tưởng và sơ đồ

Dò `nums = [2, -3, -1, 5, -4]`, `k = 2`. Sắp xếp được `[-4, -3, -1, 2, 5]`.

```mermaid
flowchart LR
    A["[-4, -3, -1, 2, 5]<br/>k = 2"] -- "lật -4" --> B["[4, -3, -1, 2, 5]<br/>k = 1"]
    B -- "lật -3" --> C["[4, 3, -1, 2, 5]<br/>k = 0"]
    C --> D(["Tổng 13"])
```

Quyết định tổng quát:

```mermaid
flowchart TD
    S["Sắp xếp tăng dần"] --> L{"k > 0 và phần tử hiện tại âm?"}
    L -- "Có" --> F["Lật dấu, k -= 1, sang phần tử sau"] --> L
    L -- "Không" --> SUM["Tính tổng"]
    SUM --> P{"k lẻ?"}
    P -- "Có" --> SUB(["Tổng - 2 × min(mảng)"])
    P -- "Không" --> OUT(["Tổng"])
```

Ví dụ `[-2, -3, 1]`, `k = 3`: lật `-3`, `-2` được `[3, 2, 1]`, còn 1 lượt lẻ, min là 1, kết quả `6 - 2 = 4`.

### Các bước giải

1. Sắp xếp bản sao của mảng tăng dần.
2. Đi từ trái: trong khi `k > 0` và phần tử âm, lật dấu và giảm `k`.
3. Tính tổng và giá trị nhỏ nhất của mảng sau khi lật.
4. Nếu `k` lẻ, trừ đi `2 × min`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao (O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Tham lam "xử lý phần tử có lợi nhất trước" thường đi kèm sắp xếp hoặc hàng đợi ưu tiên.
- Thao tác tự triệt tiêu (lật dấu, bật tắt) chỉ phụ thuộc **chẵn lẻ** số lần còn lại.
- Lấy min **sau** khi lật: phần tử nhỏ nhất về giá trị tuyệt đối có thể là số âm vừa được lật.
- Có thể làm O(n) với bảng đếm vì giá trị chỉ nằm trong `[-100, 100]`, nhưng sắp xếp đã đủ nhanh.

### Bài nâng cao gợi ý

- [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam sau khi sắp xếp, ghép phần tử nhỏ với nhu cầu nhỏ.
- [1029. Two City Scheduling](#p1029): sắp xếp theo mức chênh lệch rồi chọn tham lam.
- [1046. Last Stone Weight](17-sap-xep-heap-chia-de-tri.md#p1046): luôn xử lý phần tử lớn nhất, dùng hàng đợi ưu tiên.
- [2208. Minimum Operations to Halve Array Sum](17-sap-xep-heap-chia-de-tri.md#p2208): lặp lại thao tác trên phần tử có lợi nhất bằng heap.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p1013"></a>1013. Partition Array Into Three Parts With Equal Sum

**Độ khó:** Dễ · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-array-into-three-parts-with-equal-sum/) · [Lời giải 4 ngôn ngữ](../../easy/1013-partition-array-into-three-parts-with-equal-sum/)

### Bài toán hỏi gì

Cho một mảng số nguyên, hỏi có thể cắt nó thành **ba đoạn liên tiếp, không rỗng** sao cho tổng của ba đoạn bằng nhau hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canThreePartsEqualSum(arr: int[]) → bool`

```text
arr = [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1]
→ true

arr = [0, 2, 1, -6, 6, 7, 9, -1, 2, 0, 1]
→ false

arr = [3, 3, 6, 5, -2, 2, 5, 1, -9, 4]
→ true
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp vị trí cắt `(i, j)` và tính tổng ba đoạn, O(n²) (hoặc O(n³) nếu tính tổng lại mỗi lần).
- **Quan sát 1:** nếu ba đoạn có tổng bằng nhau thì mỗi đoạn phải bằng đúng `total / 3`. Vậy nếu `total` không chia hết cho 3 thì trả lời ngay `false`, và nếu chia hết thì ta **biết trước** mục tiêu của từng đoạn.
- **Quan sát 2:** đã biết mục tiêu, chỉ cần quét từ trái với tổng chạy; ngay khi tổng chạy chạm mục tiêu thì cắt. Cắt **sớm nhất có thể** là an toàn: nó để lại phần còn lại dài nhất, nên không bao giờ làm mất một cách chia hợp lệ.
- **Quan sát 3:** sau khi cắt được hai lần, đoạn còn lại tự động có tổng `total - 2 · target = target`. Điều duy nhất cần lo là nó **không rỗng**, nên ta chỉ quét tới phần tử áp chót.

### Kiến thức cần có trước

- Tổng tiền tố và tổng chạy.
- Lập luận tham lam "chọn sớm nhất" khi phần còn lại càng dài càng tốt.

### Ý tưởng và sơ đồ

Ví dụ `[0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1]`: tổng 9, mục tiêu 3.

```mermaid
flowchart LR
    A["0, 2, 1<br/>tổng chạy chạm 3<br/>cắt lần 1"] --> B["-6, 6, -7, 9, 1<br/>tổng chạy chạm 3<br/>cắt lần 2"]
    B --> C["2, 0, 1<br/>phần còn lại = 3<br/>không rỗng"]
    C --> R(["true"])
```

Bẫy với mục tiêu 0: mảng `[1, -1, 1, -1]` có tổng 0. Tổng chạy chạm 0 ở chỉ số 1 và chỉ số 3, nhưng lần chạm thứ hai dùng hết mảng, đoạn thứ ba rỗng. Vì vậy vòng quét dừng trước phần tử cuối:

```mermaid
flowchart TD
    S["total % 3 == 0?"] -- "Không" --> F(["false"])
    S -- "Có" --> L["Quét i = 0 .. n - 2<br/>running += arr[i]"]
    L --> Q{"running == target?"}
    Q -- "Không" --> L
    Q -- "Có" --> C["parts += 1, running = 0"]
    C --> P{"parts == 2?"}
    P -- "Có" --> T(["true: phần còn lại không rỗng"])
    P -- "Chưa" --> L
    L -- "hết vòng" --> F2(["false"])
```

### Các bước giải

1. Tính tổng; nếu không chia hết cho 3, trả `false`.
2. Đặt `target = total / 3`, `parts = 0`, `running = 0`.
3. Duyệt `i` từ 0 tới `n - 2`, cộng `arr[i]` vào `running`.
4. Khi `running == target`: tăng `parts`, đặt lại `running = 0`; nếu `parts == 2` thì trả `true`.
5. Hết vòng mà chưa đủ hai lần cắt: trả `false`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt (tính tổng và quét).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi các phần phải **bằng nhau**, hãy tính giá trị mục tiêu từ tổng trước tiên; nhiều trường hợp bị loại ngay.
- Lập luận "cắt sớm nhất" là một dạng tham lam đơn giản nhưng cần nói rõ vì sao an toàn.
- Mục tiêu bằng 0 là trường hợp biên hay gây lỗi: tổng chạy có thể chạm mục tiêu nhiều lần, kể cả ở cuối mảng.
- Không cần đếm đúng ba lần cắt: đếm hai lần và đảm bảo phần còn lại không rỗng là đủ.

### Bài nâng cao gợi ý

- [724. Find Pivot Index](18-mang-cong-don-va-cay-fenwick.md#p0724): dùng tổng tiền tố để tìm điểm chia mảng thành hai phần cân bằng.
- [1712. Ways to Split Array Into Three Subarrays](18-mang-cong-don-va-cay-fenwick.md#p1712): cũng chia ba đoạn liên tiếp, nhưng điều kiện là bất đẳng thức và phải **đếm** số cách, cần tìm nhị phân hoặc hai con trỏ.
- [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416): chia thành hai phần bằng nhau nhưng không cần liên tiếp, trở thành bài quy hoạch động cái túi.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p1024"></a>1024. Video Stitching

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/video-stitching/) · [Lời giải 4 ngôn ngữ](../../medium/1024-video-stitching/)

### Bài toán hỏi gì

Có nhiều đoạn video, mỗi đoạn phủ một khoảng thời gian `[start, end]`. Chọn **ít đoạn nhất** sao cho ghép lại (được cắt bớt, được chồng lên nhau) phủ kín khoảng `[0, time]`; nếu không phủ được thì trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `videoStitching(clips: int[][], time: int) → int`

```text
clips = [[0, 2], [4, 6], [8, 10], [1, 9], [1, 5], [5, 9]], time = 10
→ 3

clips = [[0, 1], [1, 2]], time = 5
→ -1

clips = [[0, 1], [6, 8], [0, 2], [5, 6], [0, 4], [0, 3], [6, 7], [1, 3], [4, 7], [1, 4], [2, 5], [2, 6], [3, 4], [4, 5], [5, 7], [6, 9]]
time = 9
→ 3
```

### Cách nghĩ

- **Hướng DP:** gọi `dp[t]` là số đoạn ít nhất để phủ `[0, t]`; với mỗi đoạn chứa `t`, cập nhật từ `dp[start]`. Đúng, tốn O(time · n). Đủ nhanh với giới hạn bài, nhưng có cách gọn hơn.
- **Câu hỏi then chốt:** giả sử các đoạn đã chọn phủ `[0, covered]`. Đoạn kế tiếp phải bắt đầu **không muộn hơn** `covered` (nếu không sẽ hở). Trong các đoạn như vậy, chọn đoạn nào?
- **Lập luận trao đổi:** đoạn kết thúc **xa nhất** không bao giờ tệ hơn: mọi phương án dùng đoạn khác đều có thể thay bằng đoạn này mà vẫn phủ được ít nhất chừng ấy. Vậy tham lam là đúng.
- Nhìn kỹ: "từ vị trí `s` nhảy được tới `reach[s]`" chính là bài [45. Jump Game II](#p0045). Ta quét `t` từ 0, giữ `best` là điểm xa nhất tới được từ các đoạn bắt đầu trong vùng đã phủ; mỗi khi `t` chạm mép `covered` thì buộc phải lấy thêm một đoạn và nhảy tới `best`.
- Nếu tại mép mà `best` không vượt được `t`, có một khe hở không đoạn nào phủ: trả về -1.

### Kiến thức cần có trước

- Tham lam kiểu "nhảy xa nhất" ([55. Jump Game](#p0055), [45. Jump Game II](#p0045)).
- Lập luận trao đổi (exchange argument) để chứng minh tham lam đúng.
- Bài toán phủ đoạn (interval covering).

### Ý tưởng và sơ đồ

Ví dụ các đoạn `[0,4], [2,8], [5,10], [7,12]`, cần phủ `[0, 12]`:

```mermaid
flowchart LR
    A["covered = 0<br/>ứng viên bắt đầu ≤ 0: [0,4]<br/>chọn, covered = 4"] --> B["ứng viên bắt đầu ≤ 4: [2,8]<br/>chọn, covered = 8"]
    B --> C["ứng viên bắt đầu ≤ 8: [5,10], [7,12]<br/>chọn [7,12], covered = 12"]
    C --> D(["Phủ xong: 3 đoạn"])
```

Vòng quét theo thời gian:

```mermaid
flowchart TD
    S["t = 0..time-1:<br/>best = max(best, reach[t])"] --> Q{"t == covered?"}
    Q -- "Không" --> N["t += 1"] --> S
    Q -- "Có" --> G{"best > t?"}
    G -- "Không" --> F(["Có khe hở: -1"])
    G -- "Có" --> T["count += 1<br/>covered = best"] --> D{"covered ≥ time?"}
    D -- "Có" --> R(["Trả về count"])
    D -- "Không" --> N
```

### Các bước giải

1. Tạo `reach[s]` = điểm kết thúc lớn nhất trong các đoạn bắt đầu tại `s` (bỏ qua đoạn bắt đầu từ `time` trở đi).
2. Đặt `covered = 0`, `best = 0`, `count = 0`.
3. Với `t` từ 0 tới `time - 1`: cập nhật `best = max(best, reach[t])`. Nếu `t == covered`: nếu `best ≤ t` trả về -1; ngược lại tăng `count`, gán `covered = best`, dừng nếu `covered ≥ time`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n + time), n là số đoạn.
- **Bộ nhớ:** O(time) cho mảng `reach`.

### Sau bài này bạn nên biết

- Bài phủ đoạn bằng ít đoạn nhất và bài nhảy ít bước nhất là **cùng một bài**: hãy quen quy đổi qua lại.
- Chứng minh tham lam bằng lập luận trao đổi: lấy một lời giải tối ưu bất kỳ, thay lựa chọn của nó bằng lựa chọn tham lam mà không làm tệ đi.
- Bẫy biên: đoạn có độ dài 0 (`[0,0]`), đoạn vượt quá `time`, và khe hở ngay tại 0 (không đoạn nào bắt đầu từ 0).
- Khi không chắc tham lam đúng, viết DP trước để đối chiếu.

### Bài nâng cao gợi ý

- [45. Jump Game II](#p0045): cùng thuật toán, trên mảng bước nhảy.
- [1326. Minimum Number of Taps to Open to Water a Garden](#p1326): mỗi vòi nước sinh ra một đoạn, quy về đúng bài này.
- [452. Minimum Number of Arrows to Burst Balloons](#p0452): tham lam trên các đoạn, nhưng sắp theo điểm kết thúc.

### Bài liên quan (cùng tag)

- [45. Jump Game II](#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Dynamic Programming, Greedy)
- [376. Wiggle Subsequence](#p0376) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)
- [435. Non-overlapping Intervals](#p0435) (Array, Dynamic Programming, Greedy)

---

## <a id="p1029"></a>1029. Two City Scheduling

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Hungarian Algorithm, Successive Shortest Path Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/two-city-scheduling/) · [Lời giải 4 ngôn ngữ](../../medium/1029-two-city-scheduling/)

### Bài toán hỏi gì

Có `2n` người, mỗi người có chi phí bay tới thành phố A và tới thành phố B. Phải đưa đúng `n` người tới mỗi thành phố sao cho tổng chi phí nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `twoCitySchedCost(costs: int[][]) → int`

```text
costs = [[10, 20], [30, 200], [400, 50], [30, 20]]
→ 110

costs = [[259, 770], [448, 54], [926, 667], [184, 139], [840, 118], [577, 469]]
→ 1859

costs = [[515, 563], [451, 713], [537, 709], [343, 819], [855, 779], [457, 60], [650, 359], [631, 42]]
→ 3086
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn `n` người đi A, tức C(2n, n) cách. Với 2n = 100 thì không thể.
- **Tham lam sai:** cho mỗi người đi thành phố rẻ hơn với họ. Cách này có thể làm lệch số lượng (ví dụ ai cũng rẻ hơn khi đi A), và khi phải "ép" vài người sang thành phố kia thì không rõ nên ép ai.
- **Đổi góc nhìn:** giả sử ban đầu **tất cả** đều đi B. Tổng là `Σ b`. Chuyển một người sang A làm tổng thay đổi đúng `a − b`, và lượng thay đổi này **không phụ thuộc** vào việc chuyển ai khác.
- Ta phải chuyển đúng `n` người, mỗi lần chuyển đóng góp độc lập `a − b`. Vậy để tổng nhỏ nhất, chọn `n` người có `a − b` **nhỏ nhất**. Sắp xếp theo `a − b`, nửa đầu đi A, nửa sau đi B.
- Đây là mẫu tham lam kinh điển: **quy về một mốc chung rồi chọn theo "chi phí chênh lệch"**. Bài toán tổng quát (phân công người vào việc) cần thuật toán Hungary, nhưng ở đây chỉ có hai "việc" với sức chứa cố định nên tham lam là đủ.

### Kiến thức cần có trước

- Sắp xếp với khoá tuỳ chỉnh.
- Lập luận tham lam bằng "chuyển đổi về mốc chung" (exchange argument).

### Ý tưởng và sơ đồ

Ví dụ `costs = [[10,20],[30,200],[400,50],[30,20]]`, n = 2. Tính chênh lệch `a − b`:

```mermaid
flowchart LR
    P1["[30,200]<br/>a−b = −170"] --> P2["[10,20]<br/>a−b = −10"]
    P2 --> P3["[30,20]<br/>a−b = 10"]
    P3 --> P4["[400,50]<br/>a−b = 350"]
    P2 -. "2 người đầu đi A: 30 + 10" .-> A(["Tổng A = 40"])
    P3 -. "2 người sau đi B: 20 + 50" .-> B(["Tổng B = 70"])
```

Tổng: 40 + 70 = 110.

Vì sao đúng: mọi cách chia đều có dạng `Σ b + Σ (a − b)` trên tập đi A.

```mermaid
flowchart TD
    S["Mốc: mọi người đi B<br/>tổng = Σ b"] --> Q["Phải chọn đúng n người chuyển sang A"]
    Q --> C["Mỗi người chuyển cộng thêm a − b"]
    C --> G(["Chọn n giá trị a − b nhỏ nhất<br/>= sắp xếp và lấy nửa đầu"])
```

### Các bước giải

1. Sắp xếp danh sách theo `a − b` tăng dần.
2. Với `n` người đầu, cộng `a`; với `n` người sau, cộng `b`.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(log n) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi mỗi phần tử có hai lựa chọn và có ràng buộc số lượng, hãy **cố định một lựa chọn làm mốc** rồi xét "giá của việc đổi sang lựa chọn kia". Nếu các giá đổi độc lập nhau, chỉ cần sắp xếp.
- Tham lam "ai rẻ đâu đi đó" bỏ qua ràng buộc số lượng; luôn kiểm tra ràng buộc trước khi tin vào tham lam cục bộ.
- Có thể thay sắp xếp bằng thuật toán chọn phần tử thứ k (quickselect) để đạt O(n) trung bình.

### Bài nâng cao gợi ý

- [2611. Mice and Cheese](#p2611): cùng mẫu "mọi thứ về mốc B, chọn k chênh lệch tốt nhất".
- [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam ghép cặp sau khi sắp xếp.
- [1710. Maximum Units on a Truck](#p1710): tham lam theo một khoá sắp xếp đơn giản với giới hạn số lượng.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p1053"></a>1053. Previous Permutation With One Swap

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/previous-permutation-with-one-swap/) · [Lời giải 4 ngôn ngữ](../../medium/1053-previous-permutation-with-one-swap/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương. Đổi chỗ đúng hai phần tử một lần để được mảng **nhỏ hơn** mảng ban đầu theo thứ tự từ điển, nhưng **lớn nhất** trong các mảng như vậy. Nếu không có cách nào làm mảng nhỏ đi, trả về mảng ban đầu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `prevPermOpt1(arr: int[]) → int[]`

```text
arr = [3, 2, 1]
→ [3, 1, 2]

arr = [1, 1, 5]
→ [1, 1, 5]

arr = [1, 9, 4, 6, 7]
→ [1, 7, 4, 6, 9]
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, đổi chỗ, so sánh: O(n²) cặp, mỗi lần so O(n). Quá chậm.
- **Câu hỏi 1: đổi chỗ `i < j` khi nào làm mảng nhỏ đi?** Chỉ khi `arr[i] > arr[j]`, và thứ tự từ điển được quyết định ngay tại vị trí `i`.
- **Câu hỏi 2: muốn mảng mới lớn nhất, nên thay đổi ở đâu?** Càng xa về bên phải càng tốt, vì mọi vị trí trước `i` giữ nguyên. Vậy `i` là chỉ số **phải nhất** còn có một giá trị nhỏ hơn đứng sau nó. Đó chính là **điểm giảm phải nhất**: `arr[i] > arr[i + 1]`. Sau `i` mảng không giảm, nên không có vị trí nào xa hơn thỏa mãn.
- **Câu hỏi 3: đổi với ai?** Tại `i`, giá trị mới phải nhỏ hơn `arr[i]` nhưng càng lớn càng tốt: chọn giá trị **lớn nhất nhỏ hơn `arr[i]`** ở phía sau.
- **Bẫy trùng lặp:** nếu giá trị đó xuất hiện nhiều lần, phải đổi với bản **trái nhất**. Khi đó `arr[i]` (giá trị lớn) rơi vào vị trí càng sớm càng tốt, giữ mảng lớn hơn. Ví dụ `[3, 1, 1, 3]` phải thành `[1, 3, 1, 3]`, không phải `[1, 1, 3, 3]`.

### Kiến thức cần có trước

- Thứ tự từ điển giữa hai mảng.
- [31. Next Permutation](02-hai-con-tro.md#p0031): tìm hoán vị kế tiếp, cùng ý "tìm điểm gãy phải nhất".
- Tư duy tham lam: quyết định từ vị trí có ảnh hưởng nhỏ nhất.

### Ý tưởng và sơ đồ

Ba quyết định tham lam nối tiếp nhau:

```mermaid
flowchart TD
    A["Quét từ phải tìm i<br/>với arr[i] > arr[i+1]"] --> B{"Tìm thấy?"}
    B -- "Không" --> K(["Mảng đã nhỏ nhất<br/>trả về nguyên vẹn"])
    B -- "Có" --> C["Từ cuối mảng lùi j<br/>khi arr[j] >= arr[i]"]
    C --> D["Lùi tiếp khi arr[j-1] = arr[j]<br/>(lấy bản trái nhất)"]
    D --> E(["Đổi chỗ arr[i], arr[j]"])
```

Ví dụ `[1, 9, 4, 6, 7]`:

```mermaid
flowchart LR
    A["1 9 4 6 7"] --> B["Điểm giảm phải nhất:<br/>i = 1 (9 > 4)"]
    B --> C["Phía sau: 4 6 7<br/>lớn nhất mà < 9 là 7, j = 4"]
    C --> D(["1 7 4 6 9"])
```

Vì đoạn sau `i` không giảm, lùi `j` từ cuối sẽ dừng đúng ở giá trị lớn nhất nhỏ hơn `arr[i]`, rồi lùi thêm qua các bản trùng để tới bản trái nhất.

### Các bước giải

1. Đặt `i = n - 2`, giảm `i` khi `arr[i] <= arr[i + 1]`. Nếu `i < 0`, trả về mảng.
2. Đặt `j = n - 1`, giảm `j` khi `arr[j] >= arr[i]`.
3. Giảm `j` khi `arr[j - 1] == arr[j]`.
4. Đổi chỗ `arr[i]` và `arr[j]`, trả về mảng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi con trỏ đi qua mảng tối đa một lần.
- **Bộ nhớ:** O(1), đổi chỗ tại chỗ.

### Sau bài này bạn nên biết

- Bài "hoán vị trước/kế tiếp" luôn bắt đầu bằng **điểm gãy phải nhất**, vì thay đổi càng về phải thì càng nhỏ.
- Đoạn phía sau điểm gãy có thứ tự đơn điệu, nên tìm "lớn nhất nhỏ hơn x" chỉ cần quét từ cuối.
- Với giá trị trùng, phải tự hỏi bản nào nên được chọn; ở đây là bản trái nhất.
- Mảng không giảm (kể cả mảng toàn giá trị bằng nhau) không có đáp án nhỏ hơn.

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): chiều ngược lại, tìm hoán vị kế tiếp lớn hơn và đảo đoạn sau.
- [670. Maximum Swap](05-toan-va-bit.md#p0670): một lần đổi chỗ để số lớn nhất; cũng phải chọn bản phải nhất của chữ số lớn.
- [556. Next Greater Element III](05-toan-va-bit.md#p0556): hoán vị kế tiếp trên các chữ số của một số nguyên, có thêm giới hạn 32-bit.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p1054"></a>1054. Distant Barcodes

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/distant-barcodes/) · [Lời giải 4 ngôn ngữ](../../medium/1054-distant-barcodes/)

### Bài toán hỏi gì

Cho một dãy mã vạch (các số nguyên), hãy sắp xếp lại sao cho không có hai mã giống nhau đứng cạnh nhau. Đề đảm bảo luôn có cách xếp; trả về một cách bất kỳ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rearrangeBarcodes(barcodes: int[]) → int[]`

```text
barcodes = [1, 1, 1, 2, 2, 2]
→ [1, 2, 1, 2, 1, 2]

barcodes = [1, 1, 1, 1, 2, 2, 3, 3]
→ [1, 2, 1, 2, 1, 3, 1, 3]

barcodes = [7]
→ [7]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** thử các hoán vị, hoặc xếp lần lượt và quay lui khi bị trùng: bùng nổ tổ hợp.
- **Tham lam bằng heap:** mỗi bước chọn giá trị còn nhiều nhất mà khác giá trị vừa đặt. Đúng, O(n log k), nhưng cần hàng đợi ưu tiên và xử lý "tạm giữ" phần tử vừa dùng.
- **Câu hỏi mở khóa:** khi nào bài *không* có lời giải? Khi một giá trị xuất hiện quá `ceil(n / 2)` lần. Và `ceil(n / 2)` lại chính là **số vị trí chẵn** `0, 2, 4, ...`. Gợi ý: hãy rải giá trị nhiều nhất lên các ô chẵn, chúng cách nhau một ô nên không thể kề nhau.
- **Mở rộng ý đó:** tưởng tượng một "đường đi" qua các vị trí: trước hết mọi ô chẵn, rồi mọi ô lẻ `1, 3, 5, ...`. Ghi các giá trị theo **tần suất giảm dần**, mỗi giá trị thành một đoạn liền trên đường đi đó. Hai bản sao của cùng một giá trị chỉ kề nhau nếu đoạn của nó vừa chạm ô chẵn `i` vừa chạm ô lẻ `i ± 1`, tức là đoạn phải vòng qua chỗ chuyển chẵn → lẻ và dài cỡ nửa mảng. Chỉ giá trị nhiều nhất mới dài vậy, mà nó được ghi đầu tiên nên không vòng.
- Không cần heap, chỉ cần đếm và sắp các giá trị phân biệt theo tần suất.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm ([1. Two Sum](01-mang-va-bang-bam.md#p0001) để ôn bảng băm).
- Sắp xếp với khóa tùy biến (tần suất giảm dần).
- Bài cùng ý trên chuỗi: [767. Reorganize String](#p0767).

### Ý tưởng và sơ đồ

Ví dụ `[1,1,1,1,2,2,3,3]` (n = 8): tần suất `1:4, 2:2, 3:2`. Đường đi các vị trí là `0, 2, 4, 6, 1, 3, 5, 7`:

```mermaid
flowchart LR
    A["1 → ô 0, 2, 4, 6"] --> B["2 → ô 1, 3<br/>(hết ô chẵn, chuyển sang lẻ)"]
    B --> C["3 → ô 5, 7"]
    C --> R(["kết quả: 1 2 1 2 1 3 1 3"])
```

Vòng lặp ghi từng bản sao:

```mermaid
flowchart TD
    S["pos = 0"] --> V["lấy giá trị kế tiếp<br/>(tần suất giảm dần)"]
    V --> W["result[pos] = giá trị<br/>pos = pos + 2"]
    W --> Q{"pos >= n?"}
    Q -- "Có" --> O["pos = 1"] --> M{"còn bản sao?"}
    Q -- "Không" --> M
    M -- "Có" --> W
    M -- "Hết giá trị này" --> V
```

Trường hợp có hai giá trị cùng tần suất lớn nhất (ví dụ `[1,1,1,2,2,2]`) vẫn ổn: giá trị đầu lấp các ô chẵn, giá trị sau lấp các ô lẻ.

### Các bước giải

1. Đếm số lần xuất hiện của mỗi giá trị.
2. Sắp các giá trị phân biệt theo tần suất giảm dần.
3. `pos = 0`; với mỗi giá trị, ghi đủ số bản sao vào `result[pos]`, mỗi lần `pos += 2`, và khi `pos >= n` thì đặt `pos = 1`.
4. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n + k log k), k là số giá trị phân biệt.
- **Bộ nhớ:** O(n) cho bảng đếm và kết quả.

### Sau bài này bạn nên biết

- Mẫu **"rải xen kẽ chẵn rồi lẻ"**: đặt phần tử nhiều nhất trước, các phần tử cách nhau một ô.
- Điều kiện có lời giải `max tần suất ≤ ceil(n / 2)` trùng khớp với số ô chẵn: khi chứng minh tham lam, hãy tìm "tài nguyên" khớp với ràng buộc.
- Chỉ giá trị nhiều nhất bắt buộc phải đứng đầu; các giá trị khác thứ tự nào cũng được.
- Có nhiều đáp án hợp lệ; bộ kiểm thử dùng validator `noAdjacentEqualList` (một hoán vị của đầu vào, không có hai phần tử kề nhau bằng nhau).

### Bài nâng cao gợi ý

- [767. Reorganize String](#p0767): cùng bài trên chuỗi, nhưng phải trả `""` khi không xếp được.
- [621. Task Scheduler](#p0621): các tác vụ giống nhau phải cách nhau `n` bước; đếm "khung" theo tác vụ nhiều nhất.
- [984. String Without AAA or BBB](04-xu-ly-chuoi.md#p0984): tham lam xen kẽ hai ký tự với giới hạn độ dài chuỗi lặp.
- [1405. Longest Happy String](04-xu-ly-chuoi.md#p1405): mở rộng sang ba ký tự, dùng heap chọn ký tự nhiều nhất còn đặt được.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Counting, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [767. Reorganize String](#p0767) (Counting, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1090. Largest Values From Labels](01-mang-va-bang-bam.md#p1090) (Array, Counting, Greedy, Hash Table, Sorting)

---

## <a id="p1144"></a>1144. Decrease Elements To Make Array Zigzag

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/decrease-elements-to-make-array-zigzag/) · [Lời giải 4 ngôn ngữ](../../medium/1144-decrease-elements-to-make-array-zigzag/)

### Bài toán hỏi gì

Mỗi thao tác giảm một phần tử đi 1. Tìm số thao tác ít nhất để mảng trở thành **zigzag**: các phần tử luân phiên lên xuống nghiêm ngặt, có thể bắt đầu bằng "lên" hoặc bắt đầu bằng "xuống".

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `movesToMakeZigzag(nums: int[]) → int`

```text
nums = [1, 2, 3]
→ 2

nums = [9, 6, 1, 6, 2]
→ 4

nums = [5]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử các cách giảm từng phần tử rồi kiểm tra. Không gian tìm kiếm quá lớn.
- **Quan sát 1:** zigzag chỉ có **hai hình dạng**: hoặc mọi chỉ số chẵn là "đáy" (nhỏ hơn hai bên), hoặc mọi chỉ số lẻ là đáy. Tính chi phí cho từng hình rồi lấy nhỏ hơn.
- **Quan sát 2 (tham lam):** khi đã cố định hình dạng, có nên giảm một "đỉnh" không? Không bao giờ. Giảm đỉnh chỉ khiến các đáy bên cạnh phải xuống thấp hơn nữa, không giúp gì. Vậy **chỉ giảm các đáy**.
- **Quan sát 3:** khi đỉnh giữ nguyên, mỗi đáy chỉ cần thấp hơn hai láng giềng của nó, tức là xuống tới `min(láng giềng) - 1`. Các đáy không ảnh hưởng nhau (láng giềng của chúng đều là đỉnh), nên chi phí cộng dồn độc lập: `max(0, nums[i] - min(trái, phải) + 1)`.
- Ba quan sát biến bài thành một lượt quét O(n), không cần quy hoạch động.

### Kiến thức cần có trước

- Duyệt mảng với xử lý biên (phần tử đầu và cuối chỉ có một láng giềng).
- Lập luận tham lam: chứng minh một loại thao tác "không bao giờ có lợi" để loại bỏ nó.

### Ý tưởng và sơ đồ

Chia bài thành hai trường hợp theo tính chẵn lẻ của đáy:

```mermaid
flowchart TD
    S["nums"] --> E["Hình 1: chỉ số chẵn là đáy<br/>cost[0]"]
    S --> O["Hình 2: chỉ số lẻ là đáy<br/>cost[1]"]
    E --> V["Với mỗi đáy i:<br/>cần = nums[i] - min(trái, phải) + 1<br/>cộng max(0, cần)"]
    O --> V
    V --> R(["Đáp án = min(cost[0], cost[1])"])
```

Ví dụ `nums = [9, 6, 1, 6, 2]`:

```mermaid
flowchart LR
    A["Đáy chẵn<br/>i=0: 9 - 6 + 1 = 4<br/>i=2: 1 - 6 + 1 = -4 → 0<br/>i=4: 2 - 6 + 1 = -3 → 0<br/>cost[0] = 4"] --> R(["min(4, 12) = 4"])
    B["Đáy lẻ<br/>i=1: 6 - 1 + 1 = 6<br/>i=3: 6 - 1 + 1 = 6<br/>cost[1] = 12"] --> R
```

Hình 1 chỉ cần hạ `9` xuống `5` (4 thao tác) để `[5, 6, 1, 6, 2]` thành zigzag. Hình 2 đắt hơn nhiều vì cả hai số `6` đều phải xuống dưới `1`.

### Các bước giải

1. Khởi tạo `cost = [0, 0]`.
2. Với mỗi chỉ số `i`, lấy `trái = nums[i-1]` (hoặc vô cực nếu `i = 0`), `phải = nums[i+1]` (hoặc vô cực nếu ở cuối).
3. Tính `cần = nums[i] - min(trái, phải) + 1`; nếu `cần > 0` thì cộng vào `cost[i % 2]`.
4. Trả về `min(cost[0], cost[1])`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt quét.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đáp án có **ít hình dạng khả dĩ**, liệt kê từng hình rồi lấy tốt nhất thường đơn giản hơn tìm một công thức chung.
- Lập luận "thao tác này không bao giờ có lợi" (không giảm đỉnh) là bước rút gọn tham lam quan trọng.
- Biên mảng: dùng vô cực cho láng giềng không tồn tại để khỏi viết nhánh riêng.
- Điều kiện **nghiêm ngặt** (nhỏ hơn hẳn) là lý do có `+ 1`.

### Bài nâng cao gợi ý

- [376. Wiggle Subsequence](#p0376): chọn dãy con dài nhất có dạng lên xuống luân phiên.
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324): sắp xếp lại cả mảng thành dạng zigzag nghiêm ngặt.
- [135. Candy](#p0135): tham lam với điều kiện so sánh hai láng giềng, xử lý bằng hai lượt quét.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p1253"></a>1253. Reconstruct a 2-Row Binary Matrix

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/1253-reconstruct-a-2-row-binary-matrix/)

### Bài toán hỏi gì

Dựng một ma trận hai hàng chỉ gồm 0 và 1 sao cho tổng hàng trên bằng `upper`, tổng hàng dưới bằng `lower`, và tổng cột `j` bằng `colsum[j]`. Có thể có nhiều ma trận đúng, trả về một cái bất kỳ; nếu không tồn tại thì trả về mảng rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reconstructMatrix(upper: int, lower: int, colsum: int[]) → int[][]`

```text
upper = 2, lower = 1, colsum = [1, 1, 1]
→ [[1, 1, 0], [0, 0, 1]]

upper = 2, lower = 3, colsum = [2, 2, 1, 1]
→ []

upper = 5, lower = 5, colsum = [2, 1, 2, 0, 1, 0, 1, 2, 0, 1]
→ [[1, 1, 1, 0, 1, 0, 0, 1, 0, 0],
   [1, 0, 1, 0, 0, 0, 1, 1, 0, 1]]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt số 1 vào các cột, mỗi cột tổng 1 có hai lựa chọn, tức 2^k khả năng. Không khả thi khi có tới 10^5 cột.
- **Câu hỏi then chốt:** cột nào **thật sự** có lựa chọn?
  - Cột tổng 0: bắt buộc `0/0`.
  - Cột tổng 2: bắt buộc `1/1` (mỗi ô tối đa 1).
  - Chỉ cột tổng 1 mới phải chọn đặt 1 ở trên hay ở dưới.
- Sau khi xử lý cột tổng 2, hàng trên còn cần `upper - twos` số 1, hàng dưới còn cần `lower - twos`. Các cột tổng 1 thì **hoán đổi được cho nhau**: vị trí không quan trọng, chỉ **số lượng** chia cho mỗi hàng là quan trọng.
- Vậy điều kiện có nghiệm rất gọn: `upper - twos ≥ 0`, `lower - twos ≥ 0`, và `(upper - twos) + (lower - twos)` bằng số cột tổng 1. Đủ điều kiện thì cứ cho `upper - twos` cột tổng 1 đầu tiên lên hàng trên, phần còn lại xuống hàng dưới.
- Đây là kiểu tham lam "xử lý phần bị ép trước, phần tự do sau". Một cách tham lam khác (đặt 1 vào hàng còn thiếu nhiều hơn khi đi từ trái sang phải) cũng đúng nhưng khó chứng minh hơn, vì cột tổng 2 phía sau vẫn cần chỗ ở cả hai hàng; đếm trước loại bỏ hẳn nỗi lo đó.

### Kiến thức cần có trước

- Tư duy tham lam: tách phần bị ép buộc và phần có lựa chọn.
- Đếm phần tử thỏa điều kiện trong mảng.
- Kiểm tra điều kiện cần và đủ trước khi dựng đáp án (như [134. Gas Station](#p0134): kiểm tra tổng trước).

### Ý tưởng và sơ đồ

Quyết định cho từng cột:

```mermaid
flowchart TD
    S["Đếm twos, ones<br/>up = upper - twos, lo = lower - twos"] --> K{"up ≥ 0, lo ≥ 0<br/>và up + lo = ones?"}
    K -- "Không" --> E(["trả []"])
    K -- "Có" --> C{"colsum[j]?"}
    C -- "0" --> Z["cột 0/0"]
    C -- "2" --> T["cột 1/1"]
    C -- "1" --> O{"up > 0?"}
    O -- "Có" --> U["1 ở hàng trên, up = up - 1"]
    O -- "Không" --> D["1 ở hàng dưới"]
```

Ví dụ `upper = 2`, `lower = 3`, `colsum = [2, 2, 1, 1]`: `twos = 2`, `ones = 2`, `up = 0`, `lo = 1`, nhưng `up + lo = 1 ≠ 2` nên vô nghiệm. Thật vậy, tổng cột là 6 còn tổng hai hàng là 5.

Ví dụ có nghiệm `upper = 5`, `lower = 5`, `colsum = [2,1,2,0,1,0,1,2,0,1]`: `twos = 3`, `ones = 4`, `up = 2`, `lo = 2`.

```mermaid
flowchart LR
    A["cột 0, 2, 7 (tổng 2)<br/>đặt 1/1"] --> B["cột 1, 4 (tổng 1)<br/>up còn 2 → hàng trên"]
    B --> C["cột 6, 9 (tổng 1)<br/>up = 0 → hàng dưới"]
    C --> D(["trên: 1 1 1 0 1 0 0 1 0 0<br/>dưới: 1 0 1 0 0 0 1 1 0 1"])
```

Vì có nhiều ma trận đúng, bộ kiểm thử dùng bộ kiểm tra riêng: tự quyết định có nghiệm hay không, rồi kiểm tra kích thước, các ô là 0/1, tổng hàng và tổng cột.

### Các bước giải

1. Đếm `twos` (số cột tổng 2) và `ones` (số cột tổng 1).
2. `up = upper - twos`, `lo = lower - twos`. Nếu `up < 0`, `lo < 0` hoặc `up + lo ≠ ones` thì trả `[]`.
3. Duyệt các cột: tổng 2 đặt 1 ở cả hai hàng; tổng 1 đặt ở hàng trên nếu `up > 0` (rồi giảm `up`), ngược lại ở hàng dưới.
4. Trả ma trận.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm và một lượt điền.
- **Bộ nhớ:** O(1) ngoài ma trận kết quả.

### Sau bài này bạn nên biết

- Trong bài dựng cấu hình, hãy tìm **phần bị ép** (không có lựa chọn) và xử lý trước; phần còn lại thường đơn giản bất ngờ.
- Khi các lựa chọn **hoán đổi được**, chỉ cần quan tâm số lượng, không cần quan tâm vị trí.
- Kiểm tra điều kiện cần và đủ bằng phép đếm trước khi dựng, tránh phải "hoàn tác" giữa chừng.
- Đừng quên trường hợp tổng `colsum` khác `upper + lower`: điều kiện `up + lo = ones` đã bao gồm nó.

### Bài nâng cao gợi ý

- [1605. Find Valid Matrix Given Row and Column Sums](#p1605): tổng quát lên nhiều hàng, giá trị không âm bất kỳ, tham lam theo `min(hàng, cột)`.
- [861. Score After Flipping Matrix](#p0861): tham lam trên ma trận nhị phân, xử lý cột đầu bị ép trước.
- [406. Queue Reconstruction by Height](#p0406): dựng lại cấu hình từ ràng buộc đếm, chọn thứ tự xử lý khéo.

### Bài liên quan (cùng tag)

- [807. Max Increase to Keep City Skyline](12-ma-tran-khoang-mo-phong.md#p0807) (Array, Greedy, Matrix)
- [861. Score After Flipping Matrix](#p0861) (Array, Greedy, Matrix)
- [1536. Minimum Swaps to Arrange a Binary Grid](#p1536) (Array, Greedy, Matrix)
- [1605. Find Valid Matrix Given Row and Column Sums](#p1605) (Array, Greedy, Matrix)
- [1727. Largest Submatrix With Rearrangements](12-ma-tran-khoang-mo-phong.md#p1727) (Array, Greedy, Matrix)
- [1975. Maximum Matrix Sum](#p1975) (Array, Greedy, Matrix)

---

## <a id="p1288"></a>1288. Remove Covered Intervals

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-covered-intervals/) · [Lời giải 4 ngôn ngữ](../../medium/1288-remove-covered-intervals/)

### Bài toán hỏi gì

Cho một danh sách các khoảng khác nhau. Một khoảng bị "phủ" nếu nó nằm trọn trong một khoảng khác. Bỏ hết các khoảng bị phủ và trả về số khoảng còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeCoveredIntervals(intervals: int[][]) → int`

```text
intervals = [[1, 4], [3, 6], [2, 8]]
→ 2

intervals = [[1, 4], [2, 3]]
→ 1

intervals = [[0, 10]]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** với mỗi khoảng, kiểm tra mọi khoảng khác xem có phủ nó không. O(n²), đủ cho n nhỏ nhưng không mở rộng được.
- **Câu hỏi mở khóa:** có thể sắp xếp sao cho mọi khoảng có khả năng phủ khoảng hiện tại **đều đã được xét trước** không? Khoảng `[a, b]` phủ `[c, d]` khi `a ≤ c` và `d ≤ b`. Sắp theo điểm đầu tăng dần thì mọi khoảng có `a ≤ c` đều đứng trước, trừ trường hợp **cùng điểm đầu**.
- **Xử lý hòa:** cùng điểm đầu thì khoảng dài hơn phủ khoảng ngắn hơn. Vậy với điểm đầu bằng nhau, sắp **điểm cuối giảm dần** để khoảng dài đứng trước.
- Sau khi sắp như vậy, khoảng hiện tại bị phủ khi và chỉ khi có một khoảng trước đó kết thúc **không sớm hơn** nó. Ta không cần nhớ từng khoảng, chỉ cần nhớ **điểm cuối xa nhất** `maxEnd` đã gặp. Nếu `end ≤ maxEnd` thì bị phủ; ngược lại giữ lại và cập nhật `maxEnd`.
- Đây là mẫu **sắp xếp + quét một lượt với một biến tóm tắt**, rất phổ biến trong nhóm bài khoảng.

### Kiến thức cần có trước

- Sắp xếp theo khóa nhiều thành phần (tăng theo khóa này, giảm theo khóa kia).
- Các bài khoảng cơ bản: [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056), [57. Insert Interval](12-ma-tran-khoang-mo-phong.md#p0057).
- Tư duy quét (sweep) từ trái sang phải với một biến trạng thái.

### Ý tưởng và sơ đồ

Ví dụ `[[1,4], [3,6], [2,8]]` sau khi sắp xếp thành `[1,4], [2,8], [3,6]`:

```mermaid
flowchart LR
    S["maxEnd = -1<br/>giữ = 0"] --> A["[1,4]: 4 > -1<br/>giữ = 1, maxEnd = 4"]
    A --> B["[2,8]: 8 > 4<br/>giữ = 2, maxEnd = 8"]
    B --> C["[3,6]: 6 ≤ 8<br/>bị phủ"]
    C --> R(["Trả về 2"])
```

Vì sao điểm cuối phải giảm dần khi điểm đầu bằng nhau:

```mermaid
flowchart TD
    I["[1,2] và [1,4]"] --> O1{"Thứ tự sắp?"}
    O1 -- "[1,4] trước" --> G1["[1,2]: 2 ≤ 4: bị phủ<br/>kết quả 1 (đúng)"]
    O1 -- "[1,2] trước" --> G2["[1,4]: 4 > 2: giữ<br/>[1,2] đã bị tính<br/>kết quả 2 (sai)"]
```

### Các bước giải

1. Sắp xếp theo `(start tăng, end giảm)`.
2. Đặt `kept = 0`, `maxEnd = -1` (nhỏ hơn mọi điểm cuối).
3. Duyệt từng khoảng: nếu `end > maxEnd` thì `kept += 1`, `maxEnd = end`; ngược lại bỏ qua.
4. Trả về `kept`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; lượt quét là O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(log n) nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Với bài khoảng, câu hỏi đầu tiên luôn là: **sắp theo điểm đầu hay điểm cuối**, và **xử lý hòa thế nào**.
- Mẹo "khóa phụ giảm dần khi khóa chính bằng nhau" giúp phần tử "mạnh hơn" đứng trước; cùng mẹo này xuất hiện ở bài búp bê Nga.
- Khi điều kiện chỉ phụ thuộc vào "cực trị của những gì đã gặp", chỉ cần giữ một biến thay vì cả danh sách.

### Bài nâng cao gợi ý

- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp các khoảng chồng nhau, cùng mẫu sắp theo điểm đầu rồi quét.
- [435. Non-overlapping Intervals](#p0435): bỏ ít khoảng nhất để không còn chồng nhau; tham lam theo điểm cuối.
- [452. Minimum Number of Arrows to Burst Balloons](#p0452): số mũi tên ít nhất; cũng sắp theo điểm cuối.
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354): dùng đúng mẹo "rộng tăng, cao giảm khi hòa" rồi tìm dãy con tăng dài nhất.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p1296"></a>1296. Divide Array in Sets of K Consecutive Numbers

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/1296-divide-array-in-sets-of-k-consecutive-numbers/)

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k`. Hỏi có thể chia **toàn bộ** mảng thành các nhóm, mỗi nhóm đúng `k` số nguyên liên tiếp (như `3, 4, 5, 6`), hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isPossibleDivide(nums: int[], k: int) → bool`

```text
nums = [1, 2, 3, 3, 4, 4, 5, 6], k = 4
→ true

nums = [3, 2, 1, 2, 3, 4, 3, 4, 5, 9, 10, 11], k = 3
→ true

nums = [1, 2, 3, 4], k = 3
→ false
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia bằng quay lui. Số cách bùng nổ theo cấp số mũ.
- **Câu hỏi mở khóa:** có phần tử nào mà vai trò của nó trong cách chia **bị ép buộc** không? Có: phần tử **nhỏ nhất** còn lại. Không còn số nào nhỏ hơn nó, nên nó không thể đứng giữa hay cuối nhóm; nó **bắt buộc mở đầu** một nhóm.
- Nếu giá trị nhỏ nhất `x` xuất hiện `c` lần, nó phải mở đầu đúng `c` nhóm. Vậy mỗi giá trị `x+1, ..., x+k-1` phải có ít nhất `c` bản. Thiếu thì chắc chắn không chia được; đủ thì trừ đi và lặp lại với giá trị nhỏ nhất mới.
- Vì mỗi bước là bắt buộc, tham lam ở đây không phải "đoán may": nó không bao giờ đưa ra lựa chọn nào có thể sai.
- Để làm nhanh: đếm bằng bảng băm, sắp xếp các giá trị phân biệt, xử lý một lần `c` nhóm thay vì từng nhóm.

### Kiến thức cần có trước

- Bảng băm đếm tần suất.
- Sắp xếp và duyệt giá trị phân biệt theo thứ tự tăng.
- Tư duy tham lam: tìm phần tử có lựa chọn bị ép buộc.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 3, 4, 4, 5, 6]`, `k = 4`:

```mermaid
flowchart LR
    S["Đếm: 1:1, 2:1, 3:2, 4:2, 5:1, 6:1"] --> A["Nhỏ nhất 1, c = 1<br/>trừ 1 ở 1, 2, 3, 4"]
    A --> B["Còn: 3:1, 4:1, 5:1, 6:1"]
    B --> C["Nhỏ nhất 3, c = 1<br/>trừ 1 ở 3, 4, 5, 6"]
    C --> R(["Hết số: trả về true"])
```

Quy trình tại mỗi giá trị phân biệt:

```mermaid
flowchart TD
    V["Giá trị x theo thứ tự tăng"] --> Z{"count[x] = 0?"}
    Z -- "Có" --> V
    Z -- "Không: c = count[x]" --> L["Với v = x đến x + k - 1"]
    L --> Q{"count[v] ≥ c?"}
    Q -- "Không" --> F(["Trả về false"])
    Q -- "Có" --> D["count[v] -= c"]
    D --> L
```

Kiểm tra sớm: nếu độ dài mảng không chia hết cho `k` thì trả về false ngay.

### Các bước giải

1. Nếu `len(nums) % k != 0`, trả về false.
2. Đếm tần suất từng giá trị; sắp xếp các giá trị phân biệt.
3. Với mỗi giá trị `x` theo thứ tự tăng có `c = count[x] > 0`: với mọi `v` từ `x` đến `x + k - 1`, nếu `count[v] < c` thì trả về false, ngược lại trừ `c`.
4. Duyệt xong, trả về true.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp. Các vòng lặp trong tổng cộng O(n), vì mỗi lần mở nhóm với `c > 0` tiêu thụ ít nhất `k` phần tử.
- **Bộ nhớ:** O(n) cho bảng đếm.

### Sau bài này bạn nên biết

- Mẫu tham lam **"bắt đầu từ phần tử cực trị"**: phần tử nhỏ nhất (hay lớn nhất) thường có ít lựa chọn nhất, nên quyết định cho nó là bắt buộc.
- Xử lý theo **lô** (trừ `c` một lần) thay vì lặp từng nhóm giúp tránh chi phí `n/k` lần duyệt lại.
- Đừng quên giá trị bị trừ về 0 trước khi tới lượt nó: phải bỏ qua, không được coi là "thiếu".
- Có thể dùng hàng đợi các nhóm "đang mở" để làm trong một lượt duyệt giá trị, nhưng bản đếm và sắp xếp dễ đọc và đủ nhanh.

### Bài nâng cao gợi ý

- [846. Hand of Straights](#p0846): cùng một bài toán với tên khác, dùng để tự kiểm tra lại.
- [659. Split Array into Consecutive Subsequences](#p0659): nhóm liên tiếp có độ dài tối thiểu 3 nhưng không cố định, tham lam khó hơn.
- [2007. Find Original Array From Doubled Array](01-mang-va-bang-bam.md#p2007): cũng xử lý từ giá trị nhỏ nhất, ghép mỗi số với số gấp đôi nó.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table, Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Sorting)
- [846. Hand of Straights](#p0846) (Array, Greedy, Hash Table, Sorting)
- [954. Array of Doubled Pairs](01-mang-va-bang-bam.md#p0954) (Array, Greedy, Hash Table, Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Hash Table, Sorting)
- [1090. Largest Values From Labels](01-mang-va-bang-bam.md#p1090) (Array, Greedy, Hash Table, Sorting)

---

## <a id="p1326"></a>1326. Minimum Number of Taps to Open to Water a Garden

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/) · [Lời giải 4 ngôn ngữ](../../hard/1326-minimum-number-of-taps-to-open-to-water-a-garden/)

### Bài toán hỏi gì

Một khu vườn là đoạn thẳng `[0, n]`, mỗi điểm nguyên `i` có một vòi tưới phủ được đoạn `[i - ranges[i], i + ranges[i]]`. Tìm số vòi ít nhất cần mở để toàn bộ khu vườn được tưới; nếu mở hết vẫn còn chỗ khô thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minTaps(n: int, ranges: int[]) → int`

```text
n = 5, ranges = [3, 4, 1, 1, 0, 0]
→ 1

n = 3, ranges = [0, 0, 0, 0]
→ -1

n = 1, ranges = [0, 0]
→ -1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con các vòi, O(2ⁿ). Không khả thi.
- **Nhận dạng bài:** mỗi vòi là một **đoạn**, câu hỏi là "phủ một đoạn lớn bằng ít đoạn con nhất". Đây là bài phủ đoạn (interval covering) kinh điển, giải bằng tham lam.
- **Đơn giản hóa dữ liệu:** cắt mỗi đoạn vào trong `[0, n]`. Với cùng một điểm bắt đầu, chỉ đoạn vươn xa nhất là đáng giữ. Gọi `reach[l]` là điểm phải xa nhất của các đoạn bắt đầu tại `l`.
- **Nhận ra bài quen:** giờ bài toán giống hệt [45. Jump Game II](#p0045): đứng ở điểm `l` có thể "nhảy" tới bất kỳ điểm nào đến `reach[l]`. Phủ được `[0, end]` rồi, vòi tiếp theo nên chọn là vòi **bắt đầu trong phần đã phủ và vươn xa nhất**.
- **Vì sao tham lam đúng:** giả sử một lời giải tối ưu chọn vòi khác cũng bắt đầu trong `[0, end]` nhưng vươn ngắn hơn. Đổi nó sang vòi vươn xa nhất thì phần được phủ chỉ rộng thêm, số vòi không đổi. Vậy luôn có lời giải tối ưu chứa lựa chọn tham lam.
- **Khi nào thất bại:** nếu đã đi hết phần được phủ (`i == end`) mà không vòi nào vươn quá `i`, đoạn ngay sau `i` không thể được tưới: trả về `-1`.

### Kiến thức cần có trước

- [55. Jump Game](#p0055) và [45. Jump Game II](#p0045): tham lam theo "tầm với xa nhất".
- Biểu diễn đoạn `[l, r]` và kẹp vào biên `[0, n]`.
- Lập luận "đổi lựa chọn" (exchange argument) để chứng minh tham lam.

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, `ranges = [3, 4, 1, 1, 0, 0]`: vòi ở điểm 1 phủ `[-3, 5]`, cắt thành `[0, 5]`, một mình nó phủ hết vườn, nên đáp án là 1.

Ví dụ khác `n = 7`, `ranges = [1, 2, 1, 0, 2, 1, 0, 1]`. Sau khi tính, `reach[0] = 3` (vòi ở 1 phủ `[0, 3]`), `reach[2] = 6` (vòi ở 4), `reach[6] = 7` (vòi ở 7):

```mermaid
flowchart LR
    S["end = 0<br/>taps = 0"] -- "i = 0: far = 3<br/>mở vòi 1" --> A["end = 3<br/>taps = 1"]
    A -- "i = 1..3: far = 6<br/>mở vòi 4" --> B["end = 6<br/>taps = 2"]
    B -- "i = 4..6: far = 7<br/>mở vòi 7" --> C(["end = 7 ≥ n<br/>taps = 3"])
```

Quy trình tổng quát của vòng lặp:

```mermaid
flowchart TD
    A["i từ 0 đến n - 1"] --> B["far = max(far, reach[i])"]
    B --> C{"i == end?"}
    C -- "Không" --> A
    C -- "Có" --> D{"far ≤ i?"}
    D -- "Có" --> X(["Trả về -1<br/>có chỗ không tưới được"])
    D -- "Không" --> E["taps += 1<br/>end = far"]
    E --> A
```

### Các bước giải

1. Tạo `reach` kích thước `n + 1` toàn 0. Với mỗi vòi `i`: `left = max(0, i - r)`, `right = min(n, i + r)`, `reach[left] = max(reach[left], right)`.
2. Đặt `taps = end = far = 0`.
3. Với `i` từ 0 đến `n - 1`: cập nhật `far`; nếu `i == end` thì kiểm tra `far ≤ i` (trả về `-1`), ngược lại tăng `taps` và đặt `end = far`.
4. Trả về `taps`.

### Độ phức tạp

- **Thời gian:** O(n): một lượt dựng `reach`, một lượt tham lam.
- **Bộ nhớ:** O(n) cho mảng `reach`.

### Sau bài này bạn nên biết

- Bài "phủ đoạn bằng ít đoạn nhất" thường quy về **tầm với xa nhất** như Jump Game II.
- Chuẩn hóa dữ liệu trước (kẹp biên, gom về `reach[l]`) giúp phần thuật toán chính rất ngắn.
- Chú ý điều kiện `far ≤ i` chứ không phải `far < i`: phải tưới được đoạn `[i, i + 1]`, chỉ chạm điểm `i` là chưa đủ. Ví dụ vòi bán kính 0 không tưới được đoạn nào.
- Cũng có lời giải quy hoạch động O(n · max range), nhưng tham lam gọn và nhanh hơn.

### Bài nâng cao gợi ý

- [1024. Video Stitching](#p1024): cùng bài phủ đoạn nhưng các đoạn cho sẵn dạng danh sách, quy về cùng kỹ thuật.
- [45. Jump Game II](#p0045): bài gốc của mẫu "nhảy theo tầm với xa nhất".
- [452. Minimum Number of Arrows to Burst Balloons](#p0452): một biến thể tham lam trên đoạn, nhưng hỏi điều ngược lại (ít điểm chạm mọi đoạn).

### Bài liên quan (cùng tag)

- [45. Jump Game II](#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Dynamic Programming, Greedy)
- [376. Wiggle Subsequence](#p0376) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)
- [435. Non-overlapping Intervals](#p0435) (Array, Dynamic Programming, Greedy)

---

## <a id="p1338"></a>1338. Reduce Array Size to The Half

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/reduce-array-size-to-the-half/) · [Lời giải 4 ngôn ngữ](../../medium/1338-reduce-array-size-to-the-half/)

### Bài toán hỏi gì

Chọn một tập các giá trị, rồi xóa **mọi lần xuất hiện** của chúng khỏi mảng (có độ dài chẵn). Tìm kích thước nhỏ nhất của tập sao cho ít nhất một nửa số phần tử bị xóa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSetSize(arr: int[]) → int`

```text
arr = [3, 3, 3, 3, 5, 5, 5, 2, 2, 7]
→ 2

arr = [7, 7, 7, 7, 7, 7]
→ 1

arr = [1, 2]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con các giá trị phân biệt, quá nhiều.
- **Diễn đạt lại:** chọn một giá trị thì xóa toàn bộ bản sao của nó, nên "giá trị" của lựa chọn đó chính là **tần suất** của nó. Mảng ban đầu không còn quan trọng; chỉ còn một danh sách tần suất, cần chọn ít số nhất để tổng đạt `n / 2`.
- **Tham lam:** muốn ít lựa chọn nhất thì mỗi lần lấy tần suất **lớn nhất** còn lại.
- **Vì sao đúng?** Giả sử một lời giải tối ưu dùng `t` giá trị. Thay từng giá trị trong đó bằng giá trị có tần suất lớn hơn chưa được chọn thì tổng số phần tử bị xóa chỉ tăng. Vậy `t` giá trị có tần suất lớn nhất cũng đạt nửa mảng, nên tham lam không bao giờ dùng nhiều hơn `t`.
- Thực hiện: đếm tần suất bằng bảng băm, sắp xếp giảm dần, cộng dồn đến khi đủ.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm.
- Sắp xếp giảm dần.
- Lập luận "đổi chỗ" (exchange argument) để chứng minh tham lam.

### Ý tưởng và sơ đồ

Với `arr = [3,3,3,3,5,5,5,2,2,7]` (`n = 10`, cần xóa ít nhất 5):

```mermaid
flowchart LR
    A["đếm tần suất<br/>3→4, 5→3, 2→2, 7→1"] --> B["sắp giảm dần<br/>[4, 3, 2, 1]"]
    B --> C["lấy 4: đã xóa 4<br/>chưa đủ 5"]
    C --> D["lấy 3: đã xóa 7<br/>đủ"]
    D --> R(["đáp án 2"])
```

Vòng lặp tham lam:

```mermaid
flowchart TD
    S["removed = 0, chosen = 0"] --> T["lấy tần suất lớn nhất còn lại f"]
    T --> U["removed += f, chosen += 1"]
    U --> Q{"2 · removed ≥ n?"}
    Q -- "Chưa" --> T
    Q -- "Rồi" --> R(["trả về chosen"])
```

### Các bước giải

1. Đếm tần suất từng giá trị.
2. Sắp xếp các tần suất giảm dần.
3. Cộng dồn từng tần suất, tăng bộ đếm; dừng khi `2 · removed ≥ n` và trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n log n) trong trường hợp xấu cho việc sắp xếp tần suất. Có thể đạt O(n) bằng sắp xếp đếm theo tần suất (tần suất không vượt quá `n`).
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Khi thao tác ảnh hưởng tới **tất cả bản sao** của một giá trị, hãy chuyển bài toán sang danh sách tần suất.
- Tham lam "lấy cái lớn nhất trước" để đạt một ngưỡng với ít phần tử nhất; chứng minh bằng lập luận đổi chỗ.
- So sánh `2 · removed ≥ n` tránh phép chia và lỗi làm tròn.

### Bài nâng cao gợi ý

- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): đếm tần suất rồi lấy `k` giá trị lớn nhất, có thể dùng sắp xếp theo xô.
- [1481. Least Number of Unique Integers after K Removals](01-mang-va-bang-bam.md#p1481): bài ngược lại, tham lam lấy tần suất **nhỏ nhất** trước.
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): đếm tần suất rồi sắp xếp theo tần suất.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [2813. Maximum Elegance of a K-Length Subsequence](#p2813) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [3572. Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values](01-mang-va-bang-bam.md#p3572) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)

---

## <a id="p1353"></a>1353. Maximum Number of Events That Can Be Attended

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/) · [Lời giải 4 ngôn ngữ](../../medium/1353-maximum-number-of-events-that-can-be-attended/)

### Bài toán hỏi gì

Mỗi sự kiện kéo dài từ ngày bắt đầu tới ngày kết thúc; muốn tham dự sự kiện thì chỉ cần có mặt **một ngày bất kỳ** trong khoảng đó, nhưng mỗi ngày chỉ tham dự được một sự kiện. Hỏi tham dự được nhiều nhất bao nhiêu sự kiện.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxEvents(events: int[][]) → int`

```text
events = [[1, 2], [2, 3], [3, 4]]
→ 3

events = [[1, 2], [2, 3], [3, 4], [1, 2]]
→ 4

events = [[1, 1]]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách gán ngày cho sự kiện: bùng nổ tổ hợp. Đây thực chất là bài **ghép cặp** sự kiện với ngày, giải được bằng ghép cặp hai phía nhưng quá nặng cho 10⁵ sự kiện.
- **Đổi góc nhìn:** thay vì hỏi "sự kiện này đi ngày nào", hãy đi qua **từng ngày** và hỏi "hôm nay nên dự sự kiện nào?".
- **Câu hỏi tham lam:** trong số các sự kiện **đã bắt đầu và chưa kết thúc**, chọn cái nào? Trực giác: cái **sắp hết hạn nhất**. Lý do (lập luận hoán đổi): giả sử một phương án tối ưu hôm nay dự sự kiện `B` có hạn muộn hơn sự kiện `A` sắp hết hạn. Nếu `A` được dự vào một ngày sau đó, đổi chỗ `A` và `B` vẫn hợp lệ vì `B` còn hạn lâu hơn. Nếu `A` không được dự, thay `B` bằng `A` hôm nay, số sự kiện không đổi. Vậy chọn cái hết hạn sớm nhất không bao giờ thiệt.
- Đây là chiến lược **"hạn chót sớm nhất trước"** (earliest deadline first). Muốn lấy nhanh sự kiện có hạn nhỏ nhất trong một tập thay đổi liên tục thì dùng **min-heap** theo ngày kết thúc.
- Chi tiết hiệu năng: ngày có thể lên tới 10⁵, nhưng nếu heap rỗng thì **nhảy thẳng** tới ngày bắt đầu của sự kiện kế tiếp, không duyệt từng ngày trống.

### Kiến thức cần có trước

- Sắp xếp mảng khoảng theo điểm đầu, như [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).
- Hàng đợi ưu tiên (heap): thêm và lấy phần tử nhỏ nhất trong O(log n).
- Lập luận hoán đổi để chứng minh một lựa chọn tham lam là đúng.

### Ý tưởng và sơ đồ

Mỗi ngày làm ba việc: đưa vào heap các sự kiện bắt đầu hôm nay, bỏ những sự kiện đã quá hạn, rồi dự sự kiện có hạn sớm nhất.

```mermaid
flowchart TD
    S["Sắp xếp theo ngày bắt đầu<br/>heap rỗng, day = 0"] --> L{"Còn sự kiện chưa xét<br/>hoặc heap còn phần tử?"}
    L -- "Không" --> R(["Trả về số đã dự"])
    L -- "Có" --> J{"heap rỗng?"}
    J -- "Có" --> K["day = ngày bắt đầu<br/>của sự kiện kế tiếp"]
    J -- "Không" --> P
    K --> P["Đẩy ngày kết thúc của mọi sự kiện<br/>có ngày bắt đầu ≤ day"]
    P --> D["Bỏ các ngày kết thúc < day"]
    D --> A{"heap còn phần tử?"}
    A -- "Có" --> T["Lấy ra một sự kiện<br/>đếm + 1, day + 1"]
    A -- "Không" --> L
    T --> L
```

Vết chạy với các sự kiện `[1,2], [2,3], [3,4], [1,2]`:

```mermaid
flowchart LR
    D1["Ngày 1<br/>heap = {2, 2}<br/>dự một cái hạn 2"] --> D2["Ngày 2<br/>thêm hạn 3<br/>heap = {2, 3}<br/>dự cái hạn 2"]
    D2 --> D3["Ngày 3<br/>thêm hạn 4<br/>heap = {3, 4}<br/>dự cái hạn 3"]
    D3 --> D4["Ngày 4<br/>heap = {4}<br/>dự cái hạn 4"]
    D4 --> R(["Tổng 4"])
```

Nếu ngày 2 ta lỡ chọn sự kiện hạn 3 thay vì hạn 2, sự kiện hạn 2 còn lại sẽ quá hạn và chỉ dự được 3 sự kiện: đúng như lập luận ở trên.

### Các bước giải

1. Sắp xếp sự kiện theo ngày bắt đầu.
2. Lặp khi còn sự kiện chưa xét hoặc heap chưa rỗng:
   - heap rỗng thì nhảy `day` tới ngày bắt đầu kế tiếp;
   - đẩy ngày kết thúc của các sự kiện đã bắt đầu vào heap;
   - loại các phần tử đỉnh nhỏ hơn `day`;
   - nếu heap còn, lấy một phần tử, tăng bộ đếm và `day`.
3. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp, cộng mỗi sự kiện được đẩy vào và lấy ra khỏi heap đúng một lần; nhờ nhảy ngày, số vòng lặp chỉ O(n).
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Bài "lập lịch với hạn chót" thường giải bằng **quét theo thời gian + min-heap theo hạn chót**.
- Chứng minh tham lam bằng **lập luận hoán đổi**: đổi lựa chọn của phương án tối ưu sang lựa chọn tham lam mà không làm tệ đi.
- Đừng duyệt từng đơn vị thời gian khi không có gì xảy ra: nhảy tới sự kiện kế tiếp.
- JavaScript/TypeScript không có heap sẵn, cần tự viết một min-heap nhị phân nhỏ.

### Bài nâng cao gợi ý

- [630. Course Schedule III](#p0630): khóa học có thời lượng và hạn chót, dùng max-heap để "đổi" khóa dài nhất.
- [1751. Maximum Number of Events That Can Be Attended II](10-quy-hoach-dong.md#p1751): sự kiện có giá trị, chọn tối đa `k` cái, chuyển sang quy hoạch động + tìm kiếm nhị phân.
- [435. Non-overlapping Intervals](#p0435): tham lam theo điểm kết thúc sớm nhất trên các khoảng.

### Bài liên quan (cùng tag)

- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p1354"></a>1354. Construct Target Array With Multiple Sums

**Độ khó:** Khó · **Tag:** Array, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-target-array-with-multiple-sums/) · [Lời giải 4 ngôn ngữ](../../hard/1354-construct-target-array-with-multiple-sums/)

### Bài toán hỏi gì

Bắt đầu từ một mảng toàn số 1 cùng độ dài với `target`. Mỗi bước, chọn một vị trí và thay giá trị ở đó bằng **tổng của cả mảng hiện tại**. Hỏi có cách nào biến mảng toàn 1 thành đúng `target` hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isPossible(target: int[]) → bool`

```text
target = [9, 3, 5]
→ true

target = [1, 1, 1, 2]
→ false

target = [8, 5]
→ true
```

### Cách nghĩ

- **Ngây thơ (đi xuôi):** từ mảng toàn 1, mỗi bước có `n` lựa chọn, cây trạng thái nở ra vô hạn. Không khả thi.
- **Đi ngược:** hãy hỏi "bước **cuối cùng** đã ghi vào ô nào?". Sau một bước, ô vừa ghi bằng tổng cũ của cả mảng, mà tổng đó lớn hơn mọi ô khác (các ô đều ≥ 1). Vậy ô vừa ghi **chắc chắn là ô lớn nhất**. Đi ngược không có lựa chọn nào cả, mọi thứ bị **ép buộc**.
- Nếu ô lớn nhất là `x` và tổng các ô còn lại là `rest`, thì trước bước đó ô này có giá trị `x - rest`. Lặp lại cho tới khi mảng toàn 1 (thành công) hoặc giá trị cũ < 1 (thất bại).
- **Chướng ngại tốc độ:** với `[1, 1000000000]`, mỗi bước ngược chỉ trừ 1, cần một tỷ bước. Nhưng chừng nào `x` vẫn là ô lớn nhất, ta trừ **cùng một** `rest` lặp đi lặp lại. Trừ lặp = **lấy dư**: nhảy thẳng tới `x % rest`. Giống hệt cách thuật toán Euclid tăng tốc từ "trừ" sang "chia lấy dư".
- Lấy ô lớn nhất liên tục trong khi các ô thay đổi: **max-heap**.

### Kiến thức cần có trước

- Max-heap (hàng đợi ưu tiên).
- Thuật toán Euclid: thay trừ lặp bằng phép chia lấy dư.
- Tư duy **giải ngược** khi bước tiến có nhiều nhánh còn bước lùi là duy nhất, như [780. Reaching Points](05-toan-va-bit.md#p0780).

### Ý tưởng và sơ đồ

Vết chạy ngược với `target = [9, 3, 5]` (tổng 17):

```mermaid
flowchart LR
    A["[9, 3, 5]<br/>x = 9, rest = 8<br/>9 % 8 = 1"] --> B["[1, 3, 5]<br/>x = 5, rest = 4<br/>5 % 4 = 1"]
    B --> C["[1, 3, 1]<br/>x = 3, rest = 2<br/>3 % 2 = 1"]
    C --> D["[1, 1, 1]<br/>x = 1"]
    D --> R(["true"])
```

Các trường hợp kết thúc khi xét ô lớn nhất `x`:

```mermaid
flowchart TD
    P["Lấy x lớn nhất<br/>rest = total - x"] --> A{"x == 1 hoặc rest == 1?"}
    A -- "Có" --> T(["true"])
    A -- "Không" --> B{"x ≤ rest?"}
    B -- "Có" --> F(["false: giá trị cũ < 1"])
    B -- "Không" --> C["prev = x % rest"]
    C --> D{"prev == 0?"}
    D -- "Có" --> F2(["false"])
    D -- "Không" --> E["Đẩy prev vào heap<br/>total = rest + prev"]
    E --> P
```

Giải thích các nhánh:

- `x == 1`: ô lớn nhất là 1 nên cả mảng là 1, xong.
- `rest == 1`: chỉ có hai ô và ô kia là 1. Mảng `[1, x]` luôn đạt được (cứ ghi tổng vào ô thứ hai: 2, 3, 4, ...). Nhánh này cũng tránh trường hợp `x % 1 = 0` bị coi nhầm là thất bại.
- `x ≤ rest`: giá trị cũ `x - rest ≤ 0`, không hợp lệ.
- `prev == 0`: dãy trừ dừng ở `rest` (vẫn ≥ rest nên phải trừ tiếp) hoặc 0, đều không hợp lệ.
- Mảng một phần tử là trường hợp riêng: chỉ đúng khi nó bằng 1.

### Các bước giải

1. Nếu `n == 1`, trả về `target[0] == 1`.
2. Đưa mọi giá trị vào max-heap, tính `total`.
3. Lặp: lấy `x` lớn nhất, `rest = total - x`, rồi xét các nhánh như sơ đồ; nếu đi tiếp thì đẩy `x % rest` vào heap và cập nhật `total`.

### Độ phức tạp

- **Thời gian:** O(n log n) để dựng heap, cộng O(log(max) · log n): mỗi phép lấy dư làm giá trị lớn nhất giảm ít nhất một nửa, giống Euclid.
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Khi đi xuôi có nhiều lựa chọn nhưng đi ngược thì bị ép buộc, hãy **giải ngược**.
- **Trừ lặp lại cùng một lượng → lấy dư**: mẹo then chốt để tránh vòng lặp hàng tỷ bước.
- Cẩn thận với các trường hợp biên của phép lấy dư (`rest == 1`, `prev == 0`) và mảng một phần tử.
- Tổng có thể lên tới khoảng 5 · 10¹³: dùng `long` trong C#; số thực của JavaScript vẫn chính xác ở cỡ này.

### Bài nâng cao gợi ý

- [780. Reaching Points](05-toan-va-bit.md#p0780): cùng ý tưởng đi ngược kết hợp lấy dư, trên cặp số `(x, y)`.
- [1046. Last Stone Weight](17-sap-xep-heap-chia-de-tri.md#p1046): mô phỏng liên tục lấy phần tử lớn nhất bằng max-heap, bản dễ hơn.
- [1675. Minimize Deviation in Array](17-sap-xep-heap-chia-de-tri.md#p1675): heap kết hợp biến đổi giá trị theo một chiều.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Heap (Priority Queue))
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Heap (Priority Queue))
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Heap (Priority Queue))
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue))
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Heap (Priority Queue))
- [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373) (Array, Heap (Priority Queue))

---

## <a id="p1383"></a>1383. Maximum Performance of a Team

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-performance-of-a-team/) · [Lời giải 4 ngôn ngữ](../../hard/1383-maximum-performance-of-a-team/)

### Bài toán hỏi gì

Mỗi kỹ sư có một tốc độ và một hiệu suất. Chọn **tối đa `k`** người sao cho (tổng tốc độ) × (hiệu suất nhỏ nhất trong nhóm) lớn nhất, trả về kết quả theo modulo 10⁹ + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxPerformance(n: int, speed: int[], efficiency: int[], k: int) → int`

```text
n = 6
speed = [2, 10, 3, 1, 5, 8]
efficiency = [5, 4, 3, 9, 7, 2]
k = 2
→ 60

n = 6
speed = [2, 10, 3, 1, 5, 8]
efficiency = [5, 4, 3, 9, 7, 2]
k = 3
→ 68

n = 6
speed = [2, 10, 3, 1, 5, 8]
efficiency = [5, 4, 3, 9, 7, 2]
k = 4
→ 72
```

### Cách nghĩ

- **Ngây thơ:** thử mọi nhóm, số nhóm là tổ hợp khổng lồ. Không khả thi.
- **Cái khó:** hàm mục tiêu có hai thành phần kéo nhau. Thêm người làm tổng tốc độ tăng nhưng có thể kéo hiệu suất nhỏ nhất xuống. Hai biến cùng thay đổi thì khó tối ưu.
- **Câu hỏi mở khóa:** hãy **cố định một biến**. Giả sử ta biết ai là người có hiệu suất **nhỏ nhất** trong nhóm, gọi là `e`. Khi đó thừa số hiệu suất là hằng số `e.eff`, và mọi thành viên khác phải có hiệu suất ≥ `e.eff`. Bài toán còn lại chỉ là: trong số những người đủ điều kiện, chọn tối đa `k - 1` người **nhanh nhất** cùng với `e`. Hết mâu thuẫn.
- Thử lần lượt từng người làm "người yếu nhất". Nếu **sắp xếp giảm dần theo hiệu suất**, thì khi duyệt tới `e`, tập người đủ điều kiện chính là **những người đã duyệt**. Tập này chỉ lớn dần, nên có thể duy trì "k tốc độ lớn nhất" bằng một **min-heap kích thước k**: thêm tốc độ mới, nếu vượt `k` thì bỏ cái nhỏ nhất.
- Một điểm tinh tế: đôi khi chính `e` bị loại khỏi heap ngay sau khi thêm (vì nó chậm). Khi đó nhóm trong heap có hiệu suất nhỏ nhất **≥** `e.eff`, nên tích `tổng × e.eff` chỉ **nhỏ hơn hoặc bằng** hiệu năng thật của một nhóm hợp lệ. Nó không bao giờ làm đáp án bị thổi phồng, và nhóm đó đã được tính đúng ở một bước trước.
- **Tràn số:** tổng tốc độ tới 10¹⁰, nhân hiệu suất tới 10⁸ ra khoảng 10¹⁸. Vừa với số nguyên 64 bit, nhưng **vượt 2⁵³** nên số thực của JavaScript mất chính xác. Phải so sánh bằng `BigInt` và chỉ lấy modulo **ở cuối** (lấy modulo sớm sẽ làm sai phép so sánh max).

### Kiến thức cần có trước

- Sắp xếp theo khóa tùy chỉnh.
- Heap (hàng đợi ưu tiên), mẫu "giữ k phần tử lớn nhất bằng min-heap kích thước k".
- Tràn số nguyên và giới hạn số nguyên chính xác của kiểu double.

### Ý tưởng và sơ đồ

Ví dụ 6 kỹ sư (tốc độ, hiệu suất): (2,5), (10,4), (3,3), (1,9), (5,7), (8,2) với `k = 2`. Sắp theo hiệu suất giảm dần rồi duyệt:

```mermaid
flowchart TD
    A["(1, 9): heap {1}<br/>tổng 1 x 9 = 9"] --> B["(5, 7): heap {1, 5}<br/>tổng 6 x 7 = 42"]
    B --> C["(2, 5): thêm 2, bỏ 1<br/>heap {2, 5}, 7 x 5 = 35"]
    C --> D["(10, 4): thêm 10, bỏ 2<br/>heap {5, 10}, 15 x 4 = 60"]
    D --> E["(3, 3): thêm 3, bỏ 3<br/>heap {5, 10}, 15 x 3 = 45"]
    E --> F["(8, 2): thêm 8, bỏ 5<br/>heap {8, 10}, 18 x 2 = 36"]
    F --> R(["Đáp án: 60"])
```

Ở bước (3, 3), chính người vừa thêm bị loại: tích 45 thấp hơn hiệu năng thật của nhóm {5, 10} (là 60), nên không gây sai.

Khung tư duy chung "cố định một biến":

```mermaid
flowchart LR
    P["Mục tiêu = f(tập) x min(thuộc tính)"] --> F["Cố định người đạt min"]
    F --> S["Sắp xếp để tập ứng viên<br/>chỉ lớn dần"]
    S --> H["Heap giữ k phần tử tốt nhất<br/>cho thành phần còn lại"]
    H --> M(["Lấy max qua mọi lựa chọn"])
```

### Các bước giải

1. Ghép (hiệu suất, tốc độ) và sắp xếp giảm dần theo hiệu suất.
2. Duyệt từng kỹ sư: đẩy tốc độ vào min-heap, cộng vào `total`.
3. Nếu heap có hơn `k` phần tử, lấy ra phần tử nhỏ nhất và trừ khỏi `total`.
4. Cập nhật `best = max(best, total × hiệu suất hiện tại)` (dùng số nguyên 64 bit hoặc BigInt).
5. Trả về `best mod (10⁹ + 7)`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và n thao tác heap, mỗi thao tác O(log k).
- **Bộ nhớ:** O(n) cho mảng đã sắp, O(k) cho heap.

### Sau bài này bạn nên biết

- Hàm mục tiêu dạng **tổng × min** (hoặc tổng × max): cố định phần tử đạt min, sắp xếp để tập ứng viên tăng dần, dùng heap cho phần tổng.
- **Min-heap kích thước k** là cách chuẩn để giữ k phần tử lớn nhất trong một luồng dữ liệu.
- Đề nói "tối đa k" chứ không phải "đúng k": vì tốc độ dương nên lấy nhiều người hơn (cùng ngưỡng hiệu suất) không bao giờ thiệt, nhưng vẫn phải xét các nhóm nhỏ hơn k ở đầu lượt duyệt.
- Modulo chỉ dùng cho **kết quả cuối**, không dùng khi so sánh. Và khi tích có thể vượt 2⁵³, JavaScript cần `BigInt`.

### Bài nâng cao gợi ý

- [857. Minimum Cost to Hire K Workers](#p0857): cùng khung "cố định tỉ lệ lớn nhất, heap giữ k chất lượng nhỏ nhất".
- [2542. Maximum Subsequence Score](17-sap-xep-heap-chia-de-tri.md#p2542): gần như sinh đôi với bài này, tổng của một mảng nhân min của mảng kia, đúng k phần tử.
- [502. IPO](#p0502): sắp xếp theo một thuộc tính để mở khóa ứng viên dần dần, heap chọn ứng viên tốt nhất theo thuộc tính kia.

### Bài liên quan (cùng tag)

- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p1386"></a>1386. Cinema Seat Allocation

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/cinema-seat-allocation/) · [Lời giải 4 ngôn ngữ](../../medium/1386-cinema-seat-allocation/)

### Bài toán hỏi gì

Rạp chiếu phim có `n` hàng, mỗi hàng 10 ghế đánh số 1 đến 10, có lối đi giữa ghế 3-4 và giữa ghế 7-8. Một số ghế đã được đặt. Tính số nhóm 4 người tối đa có thể ngồi liền nhau trong một hàng; nhóm chỉ được phép bị lối đi chia **ở chính giữa** (hai người mỗi bên).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxNumberOfFamilies(n: int, reservedSeats: int[][]) → int`

```text
n = 3
reservedSeats = [[1, 2], [1, 3], [1, 8], [2, 6], [3, 1], [3, 10]]
→ 4

n = 2, reservedSeats = [[2, 1], [1, 8], [2, 6]]
→ 2

n = 4, reservedSeats = [[4, 3], [1, 4], [4, 6], [1, 7]]
→ 4
```

### Cách nghĩ

- **Ngây thơ:** duyệt từng hàng, từng vị trí. Nhưng `n` có thể tới 10⁹: không thể duyệt mọi hàng.
- **Quan sát 1, rút gọn hình học:** một nhóm 4 người hợp lệ chỉ có thể ngồi ở **ba khối**: ghế 2-5, 4-7 hoặc 6-9. Ghế 1 và 10 không bao giờ có ích. Khối 2-5 và 6-9 không chồng nhau nên một hàng chứa **tối đa 2 nhóm**; khối 4-7 chồng lên cả hai khối kia.
- Từ đó, với mỗi hàng:
  - 2-5 và 6-9 đều trống: 2 nhóm.
  - Ngược lại, chỉ cần **một** trong ba khối trống: 1 nhóm.
  - Không khối nào trống: 0.
- **Quan sát 2, thưa thớt:** số ghế đã đặt chỉ tới 10⁴. Mọi hàng **không** có ghế đặt đều cho đúng 2 nhóm. Vậy chỉ cần xét các hàng **có** ghế đặt, phần còn lại tính bằng công thức `2 × (n - số hàng bị chạm)`.
- Mỗi hàng chỉ có 10 ghế, nên lưu ghế đặt dưới dạng **bitmask**. Một khối trống khi `mask & khối == 0`. Gọn và nhanh.

### Kiến thức cần có trước

- Bảng băm để gom dữ liệu theo khóa (số hàng).
- Phép toán bit: dịch, OR, AND để kiểm tra một tập bit.

### Ý tưởng và sơ đồ

Ba khối hợp lệ trong một hàng:

```mermaid
flowchart LR
    S1["ghế 1"] --- A["Khối trái<br/>ghế 2-5"]
    A --- M["Khối giữa<br/>ghế 4-7<br/>(chồng hai bên)"]
    M --- B["Khối phải<br/>ghế 6-9"]
    B --- S10["ghế 10"]
```

Quyết định cho một hàng có ghế đặt:

```mermaid
flowchart TD
    R["mask ghế đặt của hàng"] --> Q1{"Trái trống và phải trống?"}
    Q1 -- "Có" --> T2(["+2"])
    Q1 -- "Không" --> Q2{"Trái hoặc giữa<br/>hoặc phải trống?"}
    Q2 -- "Có" --> T1(["+1"])
    Q2 -- "Không" --> T0(["+0"])
```

Ví dụ 3 hàng, đặt (1,2), (1,3), (1,8), (2,6), (3,1), (3,10): hàng 1 bị chặn trái và phải nhưng khối giữa 4-7 trống, +1; hàng 2 bị chặn giữa và phải, khối trái trống, +1; hàng 3 chỉ chặn ghế 1 và 10, +2. Tổng 4.

### Các bước giải

1. Duyệt các ghế đặt; với ghế `(r, c)`, đánh dấu hàng `r` đã bị chạm và nếu `2 ≤ c ≤ 9` thì bật bit `c` trong `mask[r]`.
2. Khởi tạo `total = 2 × (n - số hàng bị chạm)`.
3. Với mỗi hàng bị chạm, cộng 2, 1 hoặc 0 theo sơ đồ trên, dùng ba mặt nạ khối `0b1111 << 2`, `0b1111 << 4`, `0b1111 << 6`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(r), với `r` là số ghế đã đặt.
- **Bộ nhớ:** O(r) cho bảng băm theo hàng.

### Sau bài này bạn nên biết

- Khi miền rất lớn nhưng dữ liệu **thưa**, chỉ xử lý những phần bị chạm và tính phần còn lại bằng công thức.
- Trước khi code, hãy **liệt kê hết cấu hình hợp lệ** (ở đây chỉ ba khối): bài toán thường đơn giản hơn vẻ ngoài.
- Bitmask là cách tự nhiên để lưu "tập con của một tập nhỏ" và kiểm tra giao nhau bằng một phép AND.
- Bẫy: hàng chỉ đặt ghế 1 hoặc 10 vẫn là hàng bị chạm, nhưng vẫn cho 2 nhóm; đừng trừ nhầm. Và `2n` có thể tới 2·10⁹, sát giới hạn số nguyên 32 bit.

### Bài nâng cao gợi ý

- [605. Can Place Flowers](#p0605): tham lam đặt vật vào chỗ trống trên một dãy, kiểm tra láng giềng.
- [849. Maximize Distance to Closest Person](01-mang-va-bang-bam.md#p0849): phân tích các khoảng trống trên một hàng ghế.
- [855. Exam Room](15-thiet-ke-cau-truc-du-lieu.md#p0855): thiết kế cấu trúc dữ liệu chọn ghế xa nhất khi người vào và ra liên tục.

### Bài liên quan (cùng tag)

- [2897. Apply Operations on Array to Maximize Sum of Squares](05-toan-va-bit.md#p2897) (Array, Bit Manipulation, Greedy, Hash Table)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation, Hash Table)
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421) (Array, Bit Manipulation, Hash Table)
- [491. Non-decreasing Subsequences](09-quay-lui.md#p0491) (Array, Bit Manipulation, Hash Table)
- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table)

---

## <a id="p1402"></a>1402. Reducing Dishes

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/reducing-dishes/) · [Lời giải 4 ngôn ngữ](../../hard/1402-reducing-dishes/)

### Bài toán hỏi gì

Mỗi món ăn có một độ hài lòng (có thể âm). Đầu bếp chọn một số món và nấu lần lượt, mỗi món mất một đơn vị thời gian; món nấu ở thời điểm `t` (bắt đầu từ 1) đóng góp `t` nhân độ hài lòng của nó. Hãy chọn món và thứ tự để tổng lớn nhất; không nấu món nào thì tổng là 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSatisfaction(satisfaction: int[]) → int`

```text
satisfaction = [-1, -8, 0, 5, -9]
→ 14

satisfaction = [4, 3, 2]
→ 20

satisfaction = [-1, -4, -5]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con món ăn, với mỗi tập thử mọi thứ tự: hoàn toàn bất khả thi.
- **Bước 1, cố định tập món thì thứ tự là gì?** Hệ số thời gian tăng dần, nên món có giá trị lớn phải được nấu sau để nhận hệ số lớn (bất đẳng thức sắp xếp lại). Tập món đã chọn luôn được nấu theo thứ tự tăng dần.
- **Bước 2, nên chọn những món nào?** Rõ ràng nếu bỏ một món mà giữ một món nhỏ hơn nó thì không lợi; tập tối ưu là **một số món lớn nhất**. Câu hỏi còn lại: lấy bao nhiêu món?
- **Quan sát then chốt:** giả sử đã chọn vài món lớn nhất, tổng giá trị của chúng là `S`. Thêm một món `x` (nhỏ hơn tất cả) vào **đầu** lịch: mọi món cũ lùi một ô, mỗi món được cộng thêm đúng một lần giá trị của nó, tức tổng tăng `S`; còn `x` nấu ở thời điểm 1, đóng góp `x`. Vậy phần lợi là `S + x`, chính là **tổng chạy mới**.
- Vì thêm món theo thứ tự giảm dần, tổng chạy chỉ đi xuống sau khi các giá trị bắt đầu âm. Ngay khi tổng chạy không còn dương, mọi món sau (còn nhỏ hơn) cũng không giúp được gì: dừng lại.
- Kết quả: **sắp xếp giảm dần, cộng dồn các tổng tiền tố khi chúng còn dương**. Bài gắn nhãn Hard và DP, nhưng một quan sát tham lam đưa nó về O(n log n) với code vài dòng. Cách DP `dp[i][t]` (xét món thứ `i`, đã nấu `t` món) cũng đúng nhưng tốn O(n²).

### Kiến thức cần có trước

- Sắp xếp và bất đẳng thức sắp xếp lại: ghép lớn với lớn cho tổng tích lớn nhất.
- Tổng tiền tố (xem [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) về ý tưởng "bỏ khi tổng chạy không còn có lợi").
- Tư duy "thay đổi biên" (marginal gain): tính xem thêm một phần tử làm tổng thay đổi bao nhiêu.

### Ý tưởng và sơ đồ

Với `[-1, -8, 0, 5, -9]`, sắp giảm dần: `5, 0, -1, -8, -9`.

```mermaid
flowchart LR
    S["suffix = 0<br/>total = 0"] --> A["+5: suffix = 5<br/>total = 5"]
    A --> B["+0: suffix = 5<br/>total = 10"]
    B --> C["-1: suffix = 4<br/>total = 14"]
    C --> D["-8: suffix = -4<br/>không dương: dừng"]
    D --> R(["Trả về 14"])
```

Kiểm tra lại: các món được chọn `-1, 0, 5` nấu theo thứ tự tăng: `-1·1 + 0·2 + 5·3 = 14`.

Vì sao "thêm vào đầu" lại cộng đúng `S + x`:

```mermaid
flowchart TD
    O["Lịch cũ: 0 ở t=1, 5 ở t=2<br/>tổng = 10, S = 5"] --> N["Thêm -1 vào đầu"]
    N --> M["Lịch mới: -1 ở t=1, 0 ở t=2, 5 ở t=3"]
    M --> G["Mỗi món cũ được cộng thêm 1 lần giá trị: +S = +5<br/>món mới: -1 · 1 = -1"]
    G --> T(["Tổng mới = 10 + 5 - 1 = 14<br/>tăng đúng S + x = 4"])
```

### Các bước giải

1. Sắp xếp các giá trị giảm dần.
2. Khởi tạo `suffix = 0`, `total = 0`.
3. Với mỗi giá trị `s`: `suffix += s`; nếu `suffix <= 0` thì dừng; ngược lại `total += suffix`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, vòng lặp chỉ O(n).
- **Bộ nhớ:** O(1) ngoài phần sắp xếp (O(n) nếu sắp trên bản sao).

### Sau bài này bạn nên biết

- Khi bài có dạng "chọn tập con rồi xếp thứ tự", hãy tách hai câu hỏi: **thứ tự tối ưu cho một tập cố định** và **tập nào cần chọn**. Thường câu đầu có lời giải đóng (sắp xếp), câu sau trở thành bài một chiều.
- Mẹo **lợi ích biên**: thay vì tính lại cả tổng, hỏi "thêm một phần tử làm tổng đổi bao nhiêu". Ở đây đổi đúng bằng tổng tiền tố mới.
- Nhãn "Hard" hay "DP" không có nghĩa phải viết DP; DP O(n²) là phương án dự phòng khi chưa thấy quan sát tham lam.
- Đáp án không bao giờ âm vì luôn được phép không nấu gì; tổng lớn nhất `1000 · (1 + ... + 500)` vẫn vừa kiểu `int`.

### Bài nâng cao gợi ý

- [1029. Two City Scheduling](#p1029): tham lam sau khi sắp xếp theo "chênh lệch lợi ích".
- [1383. Maximum Performance of a Team](#p1383): sắp xếp theo một tiêu chí, duyệt và giữ phần tốt nhất của tiêu chí còn lại.
- [1005. Maximize Sum Of Array After K Negations](#p1005): tham lam trên mảng đã sắp xếp, chú ý dấu âm dương.
- [1751. Maximum Number of Events That Can Be Attended II](10-quy-hoach-dong.md#p1751): chọn tập con có thứ tự thời gian, ở đây buộc phải dùng DP.

### Bài liên quan (cùng tag)

- [435. Non-overlapping Intervals](#p0435) (Array, Dynamic Programming, Greedy, Sorting)
- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646) (Array, Dynamic Programming, Greedy, Sorting)
- [1262. Greatest Sum Divisible by Three](10-quy-hoach-dong.md#p1262) (Array, Dynamic Programming, Greedy, Sorting)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Dynamic Programming, Greedy, Sorting)
- [2616. Minimize the Maximum Difference of Pairs](08-tim-kiem-nhi-phan.md#p2616) (Array, Dynamic Programming, Greedy, Sorting)
- [2708. Maximum Strength of a Group](#p2708) (Array, Dynamic Programming, Greedy, Sorting)

---

## <a id="p1403"></a>1403. Minimum Subsequence in Non-Increasing Order

**Độ khó:** Dễ · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-subsequence-in-non-increasing-order/) · [Lời giải 4 ngôn ngữ](../../easy/1403-minimum-subsequence-in-non-increasing-order/)

### Bài toán hỏi gì

Chọn ra **ít phần tử nhất** từ mảng sao cho tổng các phần tử được chọn **lớn hơn hẳn** tổng phần còn lại. Nếu có nhiều cách cùng số phần tử, ưu tiên cách có tổng lớn nhất; kết quả trả về theo thứ tự không tăng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSubsequence(nums: int[]) → int[]`

```text
nums = [4, 3, 10, 9, 8]
→ [10, 9]

nums = [4, 4, 7, 6, 7]
→ [7, 7, 6]

nums = [5]
→ [5]
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con, kiểm tra điều kiện, giữ tập nhỏ nhất: O(2ⁿ · n), không khả thi.
- **Câu hỏi đúng:** muốn "vượt mặt" phần còn lại với ít quân nhất thì mỗi quân phải mạnh nhất có thể. Lấy một phần tử lớn hơn thay cho một phần tử nhỏ hơn chỉ làm tổng bên mình **tăng** và tổng bên kia **giảm**, không bao giờ làm hỏng điều kiện.
- Vậy với mỗi số lượng `t`, tập tốt nhất luôn là `t` phần tử lớn nhất. Chỉ cần tăng `t` dần cho tới khi điều kiện đúng: đó là **tham lam sau khi sắp xếp giảm dần**.
- Một mẹo nhỏ: điều kiện "tổng chọn > tổng còn lại" tương đương `taken > total - taken`, nên chỉ cần tính tổng toàn mảng một lần.
- Tiêu chí phụ "tổng lớn nhất" và "thứ tự không tăng" được thỏa mãn miễn phí: ta lấy các số lớn nhất, theo đúng thứ tự đã sắp.

### Kiến thức cần có trước

- Sắp xếp mảng (giảm dần) và độ phức tạp O(n log n).
- Lập luận tham lam bằng **phép đổi chỗ (exchange argument)**: thay một lựa chọn bằng lựa chọn "tốt hơn" mà không làm xấu kết quả.

### Ý tưởng và sơ đồ

Với `nums = [4, 3, 10, 9, 8]`, tổng = 34:

```mermaid
flowchart LR
    S["Sắp giảm dần:<br/>10, 9, 8, 4, 3"] --> A["Lấy 10<br/>taken = 10, còn 24"]
    A --> B["Lấy 9<br/>taken = 19, còn 15"]
    B --> R(["19 > 15: trả về [10, 9]"])
```

Vòng lặp tham lam chỉ có một câu hỏi lặp lại:

```mermaid
flowchart TD
    X["Lấy phần tử lớn nhất còn lại"] --> U["taken += x"]
    U --> Q{"taken > total - taken?"}
    Q -- "Đúng" --> OK(["Dừng, trả về các số đã lấy"])
    Q -- "Chưa" --> X
```

### Các bước giải

1. Tính `total` là tổng của mảng.
2. Sắp xếp mảng giảm dần.
3. Duyệt từng phần tử, thêm vào kết quả và cộng vào `taken`.
4. Ngay khi `taken > total - taken`, dừng và trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n), chi phí chủ yếu là sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp và kết quả.

### Sau bài này bạn nên biết

- Khi đề hỏi "ít phần tử nhất để đạt ngưỡng", hãy thử lấy các phần tử **mạnh nhất trước**; kiểm chứng bằng lập luận đổi chỗ.
- Viết lại điều kiện so sánh hai phần bằng **tổng toàn cục** để khỏi tính lại phần còn lại.
- Chú ý dấu **lớn hơn hẳn**: với `[2, 2]` phải lấy cả hai, vì 2 không lớn hơn 2.
- Có thể thay sắp xếp bằng đếm (giá trị nhỏ, tối đa 100) để đạt O(n + V) nếu cần.

### Bài nâng cao gợi ý

- [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam sau khi sắp xếp, ghép phần tử nhỏ nhất đủ dùng.
- [1005. Maximize Sum Of Array After K Negations](#p1005): tham lam trên mảng đã sắp, chọn phần tử nào để đổi dấu.
- [881. Boats to Save People](02-hai-con-tro.md#p0881): sắp xếp rồi tham lam với hai con trỏ, tối thiểu số thuyền.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p1465"></a>1465. Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/) · [Lời giải 4 ngôn ngữ](../../medium/1465-maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/)

### Bài toán hỏi gì

Một chiếc bánh hình chữ nhật cao `h`, rộng `w` bị cắt theo một danh sách vị trí cắt ngang và một danh sách vị trí cắt dọc. Tìm diện tích miếng bánh lớn nhất sau khi cắt, lấy theo modulo `10^9 + 7`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxArea(h: int, w: int, horizontalCuts: int[], verticalCuts: int[]) → int`

```text
h = 5, w = 4, horizontalCuts = [1, 2, 4], verticalCuts = [1, 3]
→ 4

h = 5, w = 4, horizontalCuts = [3, 1], verticalCuts = [1]
→ 6

h = 5, w = 4, horizontalCuts = [3], verticalCuts = [3]
→ 9
```

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi miếng bánh (mỗi cặp dải ngang × dải dọc) rồi tính diện tích, O(a · b) miếng. Với hàng trăm nghìn vết cắt mỗi chiều thì quá chậm.
- **Câu hỏi đúng:** một miếng bánh được tạo thành từ đâu? Mỗi miếng là **giao của một dải ngang và một dải dọc**, và **mọi** dải ngang đều kết hợp được với **mọi** dải dọc. Nên diện tích lớn nhất chính là (dải ngang cao nhất) × (dải dọc rộng nhất).
- Bài toán hai chiều tách thành **hai bài một chiều độc lập**: tìm khoảng trống lớn nhất giữa các vết cắt liên tiếp, tính cả hai mép bánh.
- Tìm khoảng trống lớn nhất giữa các điểm thì cần sắp xếp; sau khi sắp xếp, khoảng trống chỉ có thể nằm giữa hai phần tử **kề nhau**.
- **Bẫy:** chỉ lấy modulo ở **phép nhân cuối cùng**. Lấy modulo trước khi so sánh sẽ làm sai thứ tự. Và tích có thể tới khoảng 10^18, vượt phạm vi số nguyên chính xác của `double` trong JS, nên phải nhân bằng `BigInt` (hoặc `long` trong C#).

### Kiến thức cần có trước

- Sắp xếp mảng số (chú ý JS cần hàm so sánh `(a, b) => a - b`).
- Khoảng cách giữa các phần tử kề nhau sau khi sắp xếp, như trong [164. Maximum Gap](17-sap-xep-heap-chia-de-tri.md#p0164).
- Tràn số và phép modulo; `BigInt` trong JS/TS, `long` trong C#.

### Ý tưởng và sơ đồ

Ví dụ `h = 5`, cắt ngang tại `[1, 2, 4]`; `w = 4`, cắt dọc tại `[1, 3]`:

```mermaid
flowchart LR
    subgraph NGANG["Chiều cao h = 5"]
        H0["0"] -- "1" --> H1["1"] -- "1" --> H2["2"] -- "2" --> H4["4"] -- "1" --> H5["5"]
    end
    subgraph DOC["Chiều rộng w = 4"]
        V0["0"] -- "1" --> V1["1"] -- "2" --> V3["3"] -- "1" --> V4["4"]
    end
    NGANG --> MH["Dải cao nhất = 2"]
    DOC --> MW["Dải rộng nhất = 2"]
    MH --> R(["Diện tích = 2 × 2 = 4"])
    MW --> R
```

Quy trình cho một chiều:

```mermaid
flowchart TD
    S["Sắp xếp các vết cắt"] --> E["best = max(cắt đầu - 0, độ dài - cắt cuối)"]
    E --> L["Duyệt i = 1..: best = max(best, cut[i] - cut[i-1])"]
    L --> R(["Khoảng lớn nhất"])
```

### Các bước giải

1. Sắp xếp `horizontalCuts`; khoảng cao nhất là max của vết cắt đầu, `h -` vết cắt cuối, và mọi hiệu hai vết kề nhau.
2. Làm tương tự với `verticalCuts` và `w`.
3. Nhân hai khoảng bằng số nguyên 64-bit (hoặc `BigInt`), lấy modulo `10^9 + 7`.

### Độ phức tạp

- **Thời gian:** O(a log a + b log b) cho hai lần sắp xếp.
- **Bộ nhớ:** O(a + b) cho bản sao đã sắp xếp (hoặc O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- **Tách chiều:** khi mọi lựa chọn ở chiều này kết hợp tự do với mọi lựa chọn ở chiều kia, cực trị của tích là tích các cực trị (với giá trị không âm).
- Mẫu **"khoảng trống lớn nhất sau khi sắp xếp"**, nhớ thêm hai mép biên.
- Modulo chỉ để báo kết quả, không dùng để so sánh. Kiểm tra tràn số khi nhân hai số cỡ 10^9.

### Bài nâng cao gợi ý

- [164. Maximum Gap](17-sap-xep-heap-chia-de-tri.md#p0164): tìm khoảng cách lớn nhất giữa các phần tử kề nhau sau khi sắp xếp nhưng trong O(n), dùng ý tưởng bucket.
- [1637. Widest Vertical Area Between Two Points Containing No Points](#p1637): chỉ một chiều của bài này, áp dụng trực tiếp mẫu khoảng trống lớn nhất.
- [11. Container With Most Water](02-hai-con-tro.md#p0011): diện tích lớn nhất khi chiều cao phụ thuộc cả hai cạnh, cần hai con trỏ thay vì tách chiều.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p1488"></a>1488. Avoid Flood in The City

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/avoid-flood-in-the-city/) · [Lời giải 4 ngôn ngữ](../../medium/1488-avoid-flood-in-the-city/)

### Bài toán hỏi gì

Mỗi ngày hoặc trời mưa xuống đúng một hồ (hồ đó đầy nước), hoặc trời khô và ta được chọn rút cạn một hồ bất kỳ. Nếu mưa rơi xuống một hồ đang đầy thì xảy ra lũ. Hãy lập kế hoạch: ngày mưa ghi `-1`, ngày khô ghi số hồ cần rút, sao cho không bao giờ có lũ; không làm được thì trả về mảng rỗng. Kế hoạch hợp lệ nào cũng được chấp nhận.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `avoidFlood(rains: int[]) → int[]`

```text
rains = [1, 2, 3, 4]
→ [-1, -1, -1, -1]

rains = [1, 2, 0, 0, 2, 1]
→ [-1, -1, 2, 1, -1, -1]

rains = [1, 2, 0, 1, 2]
→ []
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** mỗi ngày khô thử rút từng hồ đang đầy, quay lui: số khả năng bùng nổ theo cấp số mũ.
- **Cố gắng tham lam ngay ở ngày khô** cũng khó: lúc đó ta chưa biết hồ nào sắp bị mưa lại. Rút nhầm hồ thì phí mất ngày khô.
- **Đặt câu hỏi đúng:** nguy hiểm chỉ xuất hiện khi mưa rơi xuống một hồ **đang đầy**. Ngay lúc đó ta biết chính xác điều mình cần: một ngày khô **sau** lần hồ này đầy và **trước** hôm nay, dành cho hồ này. Vậy hãy **trì hoãn quyết định**: ngày khô cứ để trống, chỉ gán khi thật sự cần.
- **Chọn ngày khô nào trong khoảng?** Ngày khô **sớm nhất** còn trống sau lần đầy trước. Lý do: các yêu cầu được xử lý theo thời điểm hết hạn tăng dần (ngày mưa hôm nay), nên mọi yêu cầu về sau đều có hạn muộn hơn; một ngày khô muộn hơn phục vụ được mọi yêu cầu mà ngày khô sớm hơn phục vụ được. Giữ lại ngày muộn không bao giờ thiệt.
- **Tìm "ngày khô trống đầu tiên từ chỉ số i" thế nào cho nhanh?** Có hai cách quen thuộc: tập có thứ tự + tìm kiếm nhị phân, hoặc **union-find "con trỏ kế tiếp"**: mỗi ngày trỏ tới ứng viên tiếp theo, ngày mưa trỏ qua chính nó từ đầu, ngày khô bị dùng thì trỏ qua chính nó. Nén đường đi cho mỗi lần tìm gần như O(1).
- Ngày khô không cần dùng vẫn phải ghi một số hồ: rút một hồ bất kỳ (ví dụ hồ 1) là vô hại, vì rút nước chỉ làm hồ cạn hơn.

### Kiến thức cần có trước

- Bảng băm lưu "hồ → ngày đầy gần nhất" (xem [1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Union-find với nén đường đi, hoặc tập có thứ tự với tìm kiếm nhị phân (xem [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)).
- Tham lam theo hạn chót: xử lý yêu cầu theo thời điểm hết hạn, dùng tài nguyên sớm nhất có thể.

### Ý tưởng và sơ đồ

Luồng xử lý một ngày:

```mermaid
flowchart TD
    D["Ngày day, rains[day] = lake"] --> Q0{"lake == 0?"}
    Q0 -- "Khô" --> SKIP["Để trống, chờ khi cần<br/>(mặc định ghi 1)"]
    Q0 -- "Mưa" --> Q1{"lake đang đầy?<br/>(có trong last)"}
    Q1 -- "Không" --> REC["last[lake] = day"]
    Q1 -- "Có" --> F["d = find(last[lake] + 1)<br/>ngày khô trống đầu tiên"]
    F --> Q2{"d < day?"}
    Q2 -- "Không" --> FAIL(["Lũ không tránh được: trả về []"])
    Q2 -- "Có" --> USE["ans[d] = lake<br/>đánh dấu d đã dùng"] --> REC
```

Lần theo `rains = [1, 2, 0, 0, 2, 1]`:

```mermaid
flowchart LR
    A["Ngày 0: mưa hồ 1<br/>last = {1: 0}"] --> B["Ngày 1: mưa hồ 2<br/>last = {1: 0, 2: 1}"]
    B --> C2["Ngày 2, 3: khô<br/>để trống"]
    C2 --> E["Ngày 4: mưa hồ 2, đang đầy<br/>khô trống đầu tiên sau 1: ngày 2<br/>ans[2] = 2"]
    E --> F2["Ngày 5: mưa hồ 1, đang đầy<br/>khô trống đầu tiên sau 0: ngày 3<br/>ans[3] = 1"]
    F2 --> R(["[-1, -1, 2, 1, -1, -1]"])
```

Nếu ở ngày 2 ta vội rút hồ 1 (vì nó đầy trước), kế hoạch vẫn ổn ở ví dụ này, nhưng với `[1, 2, 0, 2, 0, 1]` thì rút hồ 1 ở ngày 2 sẽ gây lũ ở hồ 2 vào ngày 3. Trì hoãn quyết định tránh được bẫy đó.

### Các bước giải

1. Tạo mảng `nxt` độ dài `n + 1`: ngày khô `nxt[i] = i`, ngày mưa `nxt[i] = i + 1`, phần tử canh `nxt[n] = n`.
2. Khởi tạo `ans`: `-1` ở ngày mưa, `1` ở ngày khô; bảng băm `last` rỗng.
3. Duyệt từng ngày mưa trên hồ `lake`:
   - nếu `lake` có trong `last`: `d = find(last[lake] + 1)`; nếu `d >= day` trả về `[]`; ngược lại `ans[d] = lake`, `nxt[d] = d + 1`;
   - cập nhật `last[lake] = day`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n·α(n)), gần như tuyến tính nhờ nén đường đi (dùng tập có thứ tự thì O(n log n)).
- **Bộ nhớ:** O(n) cho `nxt`, bảng băm và kết quả.

### Sau bài này bạn nên biết

- **Trì hoãn quyết định** đến khi có đủ thông tin là kỹ thuật tham lam mạnh: ngày khô chỉ được gán khi một trận mưa thực sự đòi hỏi.
- Union-find "con trỏ tới phần tử trống kế tiếp" là cách gọn để mô phỏng tập có thứ tự chỉ cần thao tác "xóa" và "tìm phần tử ≥ i", trong ngôn ngữ không có sẵn cấu trúc đó (JS/TS).
- Một cách giải khác cũng đúng: biết trước ngày mưa kế tiếp của mỗi hồ, mỗi ngày khô rút hồ đang đầy **sắp bị mưa sớm nhất** (heap theo hạn chót).
- Bẫy: ngày khô dư vẫn phải ghi số hồ ≥ 1, không được ghi 0 hay -1; số hồ có thể tới 10⁹ nên dùng bảng băm, không dùng mảng đánh dấu.

### Bài nâng cao gợi ý

- [1353. Maximum Number of Events That Can Be Attended](#p1353): mỗi ngày phục vụ sự kiện có hạn sớm nhất, cùng tinh thần tham lam theo hạn chót.
- [630. Course Schedule III](#p0630): lập lịch với hạn chót, dùng heap để sửa lựa chọn trước đó.
- [1834. Single-Threaded CPU](17-sap-xep-heap-chia-de-tri.md#p1834): mô phỏng theo thời gian với heap chọn việc ưu tiên.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Heap (Priority Queue))
- [659. Split Array into Consecutive Subsequences](#p0659) (Array, Greedy, Hash Table, Heap (Priority Queue))
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Hash Table, Heap (Priority Queue))
- [1338. Reduce Array Size to The Half](#p1338) (Array, Greedy, Hash Table, Heap (Priority Queue))
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Binary Search, Greedy, Heap (Priority Queue))

---

## <a id="p1502"></a>1502. Can Make Arithmetic Progression From Sequence

**Độ khó:** Dễ · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/) · [Lời giải 4 ngôn ngữ](../../easy/1502-can-make-arithmetic-progression-from-sequence/)

### Bài toán hỏi gì

Cho một mảng số nguyên, hỏi có thể **sắp lại thứ tự** các phần tử để hai phần tử kề nhau bất kỳ luôn cách nhau một khoảng như nhau (tức là tạo thành một cấp số cộng) hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canMakeArithmeticProgression(arr: int[]) → bool`

```text
arr = [3, 5, 1]
→ true

arr = [1, 2, 4]
→ false

arr = [7, 7]
→ true
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị rồi kiểm tra. Có n! hoán vị, hoàn toàn không khả thi.
- **Câu hỏi mở khoá:** nếu một cấp số cộng tồn tại thì nó trông như thế nào? Công sai `d` cố định nên dãy luôn **đơn điệu**: tăng dần nếu `d > 0`, giảm dần nếu `d < 0`, hằng nếu `d = 0`.
- Một dãy đơn điệu gồm đúng các phần tử của mảng thì chỉ có thể là **mảng đã sắp xếp** (hoặc đảo ngược của nó, nhưng đảo ngược không làm thay đổi việc các khoảng cách có bằng nhau hay không).
- Vậy câu hỏi "có tồn tại thứ tự nào không" thu về "thứ tự đã sắp xếp có phải cấp số cộng không". Không cần tìm kiếm gì cả.
- Cách khác O(n): lấy min, max, suy ra `d = (max - min) / (n - 1)`, rồi kiểm tra mỗi phần tử rơi đúng vào một "ô" khác nhau. Cách này nhanh hơn nhưng nhiều chỗ dễ sai (chia không hết, `d = 0`, phần tử trùng); với n nhỏ, sắp xếp là lựa chọn gọn và an toàn.

### Kiến thức cần có trước

- Sắp xếp mảng và độ phức tạp O(n log n).
- Định nghĩa cấp số cộng: hiệu hai số liên tiếp không đổi.

### Ý tưởng và sơ đồ

Với mảng `[3, 5, 1]`, sau khi sắp xếp được `[1, 3, 5]`, mọi khoảng cách đều bằng 2:

```mermaid
flowchart LR
    A["Mảng gốc<br/>[3, 5, 1]"] --> B["Sắp xếp<br/>[1, 3, 5]"]
    B --> C["step = 3 - 1 = 2"]
    C --> D["5 - 3 = 2 ✓"]
    D --> R(["true"])
```

Quy trình kiểm tra tổng quát:

```mermaid
flowchart TD
    S["Sắp xếp bản sao a"] --> P["step = a[1] - a[0]"]
    P --> L{"Còn cặp kề a[i-1], a[i]?"}
    L -- "Có" --> Q{"a[i] - a[i-1] == step?"}
    Q -- "Không" --> F(["false"])
    Q -- "Có" --> L
    L -- "Hết" --> T(["true"])
```

### Các bước giải

1. Sắp xếp một bản sao của mảng.
2. Lấy `step` là hiệu hai phần tử đầu tiên.
3. Duyệt các cặp kề nhau còn lại; gặp hiệu khác `step` thì trả về `false`.
4. Duyệt hết mà không vi phạm thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n log n), chi phí chính là sắp xếp; bước kiểm tra chỉ O(n).
- **Bộ nhớ:** O(n) cho bản sao (O(1) thêm nếu được sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi đề hỏi "có tồn tại một cách sắp xếp nào thoả mãn…", hãy tự hỏi cấu trúc cần tìm có **buộc** thứ tự hay không. Ở đây tính đơn điệu buộc dãy phải là mảng đã sắp xếp.
- Mảng có phần tử trùng vẫn ổn: nếu có trùng mà công sai khác 0 thì sẽ có một khoảng bằng 0, bị phát hiện ngay.
- Sắp xếp một **bản sao** nếu không muốn làm thay đổi dữ liệu đầu vào của người gọi.

### Bài nâng cao gợi ý

- [1630. Arithmetic Subarrays](12-ma-tran-khoang-mo-phong.md#p1630): hỏi cùng câu này cho nhiều đoạn con; có thể dùng lại kiểm tra ở đây hoặc chuyển sang cách O(n) theo min/max.
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413): đếm các đoạn con liên tiếp là cấp số cộng, không được sắp xếp lại.
- [1027. Longest Arithmetic Subsequence](10-quy-hoach-dong.md#p1027): tìm dãy con cấp số cộng dài nhất bằng quy hoạch động theo công sai.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p1505"></a>1505. Minimum Possible Integer After at Most K Adjacent Swaps On Digits

**Độ khó:** Khó · **Tag:** String, Greedy, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/) · [Lời giải 4 ngôn ngữ](../../hard/1505-minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/)

### Bài toán hỏi gì

Cho một chuỗi chữ số và một ngân sách `k`. Mỗi lần được đổi chỗ hai chữ số **kề nhau**, tối đa `k` lần. Hãy tạo ra chuỗi nhỏ nhất có thể (so sánh như số, cho phép số 0 đứng đầu).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minInteger(num: string, k: int) → string`

```text
num = "4321", k = 4
→ "1342"

num = "100", k = 1
→ "010"

num = "36789", k = 1000
→ "36789"
```

### Cách nghĩ

- **Ngây thơ:** duyệt mọi chuỗi đạt được bằng BFS: số trạng thái bùng nổ, vô vọng với độ dài 3 · 10⁴.
- **Tham lam theo vị trí:** chuỗi nhỏ nhất theo thứ tự từ điển được quyết định bởi chữ số đầu tiên trước hết. Vậy ô đầu phải là chữ số **nhỏ nhất kéo được về đầu** trong ngân sách. Sau đó lặp lại với phần còn lại.
- **Kéo một chữ số tốn bao nhiêu?** Kéo chữ số ở vị trí hiện tại `t` lên đầu cần đúng `t` lần đổi chỗ, và thứ tự tương đối của các chữ số còn lại **không đổi**. Nên sau mỗi bước, phần còn lại là một bài toán y hệt với ngân sách `k - t`.
- **Nên kéo bản sao nào?** Nếu chữ số `d` xuất hiện nhiều lần, luôn kéo bản **trái nhất**: rẻ nhất, và các bản khác giữ nguyên chỗ. Vậy mỗi bước chỉ cần thử 10 ứng viên: lần xuất hiện trái nhất còn lại của `0, 1, …, 9`.
- **Nút thắt còn lại:** vị trí hiện tại `t` của một chữ số thay đổi khi các chữ số phía trước bị kéo đi. Nếu nhớ vị trí gốc `pos`, thì `t = pos - (số vị trí < pos đã bị kéo đi)`. Đây là truy vấn **đếm tiền tố có cập nhật điểm** → cây Fenwick (BIT), mỗi thao tác O(log n).
- Tổng cộng n bước × 10 chữ số × O(log n).

### Kiến thức cần có trước

- Tham lam theo thứ tự từ điển: quyết định từng vị trí từ trái sang phải, như [402. Remove K Digits](07-ngan-xep.md#p0402).
- Cây Fenwick: cộng một điểm và truy vấn tổng tiền tố trong O(log n), như [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307).
- Hàng đợi (queue) để lấy lần xuất hiện trái nhất còn lại của mỗi chữ số.

### Ý tưởng và sơ đồ

Ví dụ `num = "4321"`, `k = 4`:

```mermaid
flowchart TD
    S0["Còn lại: 4 3 2 1, k = 4"] --> A["Thử 1: ở vị trí 3, tốn 3 ≤ 4 → chọn<br/>k = 1, kết quả '1'"]
    A --> S1["Còn lại: 4 3 2, k = 1"]
    S1 --> B["Thử 2: tốn 2 > 1 ✗<br/>Thử 3: tốn 1 ≤ 1 → chọn<br/>k = 0, kết quả '13'"]
    B --> S2["Còn lại: 4 2, k = 0"]
    S2 --> C["Chỉ chữ số đứng đầu tốn 0<br/>→ '134' rồi '1342'"]
    C --> R(["Đáp án: 1342"])
```

Cây Fenwick tính vị trí hiện tại từ vị trí gốc:

```mermaid
flowchart LR
    P["Vị trí gốc pos"] --> F["BIT: đã kéo đi bao nhiêu<br/>vị trí nhỏ hơn pos?"]
    F --> T["cost = pos - movedBefore(pos)"]
    T --> D{"cost ≤ k?"}
    D -- "Có" --> U["k -= cost<br/>đánh dấu pos trong BIT<br/>ghi chữ số vào kết quả"]
    D -- "Không" --> N["Thử chữ số lớn hơn"]
```

### Các bước giải

1. Với mỗi chữ số `0..9`, lưu hàng đợi các vị trí gốc của nó theo thứ tự trái sang phải.
2. Tạo cây Fenwick kích thước `n`, toàn 0 (1 nghĩa là vị trí đó đã bị kéo đi).
3. Lặp `n` lần: thử `d = 0..9`; nếu hàng đợi của `d` không rỗng, lấy `pos` ở đầu, tính `cost = pos - movedBefore(pos)`. Chữ số đầu tiên có `cost ≤ k` được chọn: trừ ngân sách, lấy `pos` ra khỏi hàng đợi, đánh dấu trong cây, ghi `d` vào kết quả.
4. Trả về chuỗi kết quả.

Luôn có ít nhất một chữ số tốn 0 (chữ số đang đứng đầu), nên mỗi vòng đều chọn được.

### Độ phức tạp

- **Thời gian:** O(10 · n log n): mỗi bước thử tối đa 10 chữ số, mỗi lần một truy vấn Fenwick.
- **Bộ nhớ:** O(n) cho các hàng đợi và cây Fenwick.

### Sau bài này bạn nên biết

- Tham lam "**chữ số nhỏ nhất với tới được**" là đúng vì việc kéo một chữ số lên không làm xáo trộn thứ tự của các chữ số còn lại: bài toán con giữ nguyên dạng.
- Khi vị trí "hiện tại" thay đổi vì các phần tử phía trước bị lấy đi, hãy giữ **chỉ số gốc** và dùng cây Fenwick đếm số phần tử đã bị lấy đi trước nó.
- `k` có thể tới 10⁹, lớn hơn rất nhiều số lần đổi chỗ cần để sắp xếp hẳn chuỗi (tối đa khoảng n²/2). Thuật toán tự xử lý: khi ngân sách dư, nó cho ra chuỗi đã sắp xếp tăng dần.
- Đừng mô phỏng các phép đổi chỗ bằng cách xoá/chèn trên chuỗi: mỗi lần O(n), tổng O(n²), quá chậm.

### Bài nâng cao gợi ý

- [402. Remove K Digits](07-ngan-xep.md#p0402): tham lam tạo số nhỏ nhất, nhưng bằng cách xoá chữ số với ngăn xếp đơn điệu.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): dùng cây Fenwick để đếm theo vị trí, cùng kỹ thuật cốt lõi.
- [1850. Minimum Adjacent Swaps to Reach the Kth Smallest Number](05-toan-va-bit.md#p1850): bài ngược lại, đếm số lần đổi chỗ kề nhau cần để biến một chuỗi chữ số thành chuỗi khác.

### Bài liên quan (cùng tag)

- [2193. Minimum Number of Moves to Make Palindrome](02-hai-con-tro.md#p2193) (Binary Indexed Tree, Greedy, String)
- [2659. Make Array Empty](18-mang-cong-don-va-cay-fenwick.md#p2659) (Binary Indexed Tree, Greedy, Segment Tree)
- [3291. Minimum Number of Valid Strings to Form Target I](04-xu-ly-chuoi.md#p3291) (Greedy, Segment Tree, String)
- [3292. Minimum Number of Valid Strings to Form Target II](04-xu-ly-chuoi.md#p3292) (Greedy, Segment Tree, String)
- [3841. Palindromic Path Queries in a Tree](13-cay-nhi-phan.md#p3841) (Binary Indexed Tree, Segment Tree, String)
- [4099. Minimum Operations to Sort With Locked Indices](17-sap-xep-heap-chia-de-tri.md#p4099) (Binary Indexed Tree, Greedy, Segment Tree)

---

## <a id="p1509"></a>1509. Minimum Difference Between Largest and Smallest Value in Three Moves

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/) · [Lời giải 4 ngôn ngữ](../../medium/1509-minimum-difference-between-largest-and-smallest-value-in-three-moves/)

### Bài toán hỏi gì

Được phép đổi tối đa ba phần tử của mảng số nguyên thành giá trị bất kỳ. Hãy làm cho hiệu giữa phần tử lớn nhất và nhỏ nhất nhỏ nhất có thể và trả về hiệu đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDifference(nums: int[]) → int`

```text
nums = [5, 3, 2, 4]
→ 0

nums = [1, 5, 0, 10, 14]
→ 1

nums = [3, 100, 20]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn 3 phần tử để đổi và mọi giá trị mới. Không gian quá lớn, cần một quan sát rút gọn.
- **Quan sát 1: "đổi" tương đương "xoá".** Một phần tử bị đổi luôn có thể đặt bằng một giá trị nằm trong khoảng của các phần tử còn lại (ví dụ bằng phần tử nhỏ nhất còn lại), nên nó không ảnh hưởng tới max và min nữa. Bài toán thành: **xoá tối đa 3 phần tử để khoảng `max − min` nhỏ nhất.**
- **Quan sát 2: chỉ nên xoá ở hai đầu.** Xoá một phần tử nằm giữa không làm max giảm hay min tăng. Vậy 3 phần tử bị xoá phải là `i` phần tử nhỏ nhất và `3 − i` phần tử lớn nhất, với `i ∈ {0, 1, 2, 3}`.
- **Kết quả:** sau khi sắp xếp, chỉ có **4 ứng viên**: `a[n − 4 + i] − a[i]`. Từ một bài tưởng như tổ hợp, ta còn đúng 4 phép trừ.
- **Biên:** nếu `n ≤ 4`, đổi 3 phần tử cho bằng phần tử còn lại, đáp án là 0.

### Kiến thức cần có trước

- Sắp xếp mảng và ý nghĩa của phần tử nhỏ nhất, lớn nhất sau khi sắp.
- Lập luận tham lam kiểu "trao đổi": chứng minh một lựa chọn không tệ hơn mọi lựa chọn khác.

### Ý tưởng và sơ đồ

Với `nums = [1, 5, 0, 10, 14]`, sắp xếp được `[0, 1, 5, 10, 14]`, `n = 5`. Bốn cách xoá 3 phần tử ở hai đầu, mỗi cách giữ lại một đoạn liên tiếp gồm `n − 3 = 2` phần tử:

```mermaid
flowchart TD
    S["Sắp xếp: 0, 1, 5, 10, 14"] --> A["Xoá 0 nhỏ, 3 lớn<br/>giữ 0..1: hiệu 1"]
    S --> B["Xoá 1 nhỏ, 2 lớn<br/>giữ 1..5: hiệu 4"]
    S --> C["Xoá 2 nhỏ, 1 lớn<br/>giữ 5..10: hiệu 5"]
    S --> D["Xoá 3 nhỏ, 0 lớn<br/>giữ 10..14: hiệu 4"]
    A --> R(["min = 1"])
    B --> R
    C --> R
    D --> R
```

Chuỗi suy luận rút gọn không gian tìm kiếm:

```mermaid
flowchart LR
    P1["Đổi tối đa 3 phần tử"] --> P2["= Xoá tối đa 3 phần tử"]
    P2 --> P3["Chỉ xoá ở hai đầu<br/>của mảng đã sắp"]
    P3 --> P4["4 đoạn liên tiếp<br/>dài n − 3"]
    P4 --> P5(["Lấy hiệu nhỏ nhất"])
```

### Các bước giải

1. Nếu `n ≤ 4`, trả về 0.
2. Sắp xếp bản sao của mảng.
3. Trả về giá trị nhỏ nhất của `a[n − 4 + i] − a[i]` với `i = 0..3`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp. Có thể đạt O(n) bằng cách chỉ tìm 4 phần tử nhỏ nhất và 4 phần tử lớn nhất.
- **Bộ nhớ:** O(n) cho bản sao (hoặc O(1) nếu được sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- **Biến đổi thao tác** về dạng đơn giản hơn ("đổi giá trị tự do" thành "xoá") là bước quan trọng nhất.
- Khi mục tiêu chỉ phụ thuộc vào max và min, chỉ các phần tử **ở hai đầu** mới đáng xét.
- Với k nhỏ cố định, đáp án thường là "thử k + 1 cách chia giữa hai đầu"; mẫu này tổng quát cho mọi k.
- Đừng quên trường hợp mảng ngắn hơn số lần được đổi.

### Bài nâng cao gợi ý

- [908. Smallest Range I](05-toan-va-bit.md#p0908): mỗi phần tử được dịch trong một khoảng; cũng chỉ phụ thuộc max và min.
- [910. Smallest Range II](05-toan-va-bit.md#p0910): mỗi phần tử cộng hoặc trừ k; sắp xếp rồi thử điểm chia giữa phần "cộng" và phần "trừ".
- [2567. Minimum Score by Changing Two Elements](#p2567): cùng ý tưởng với 2 lần đổi, mục tiêu kết hợp hai đại lượng.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p1526"></a>1526. Minimum Number of Increments on Subarrays to Form a Target Array

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/) · [Lời giải 4 ngôn ngữ](../../hard/1526-minimum-number-of-increments-on-subarrays-to-form-a-target-array/)

### Bài toán hỏi gì

Bắt đầu từ mảng toàn số 0 cùng độ dài với `target`. Mỗi thao tác cộng 1 vào mọi phần tử của một đoạn liên tiếp tùy chọn. Tìm số thao tác ít nhất để biến mảng 0 thành `target`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minNumberOperations(target: int[]) → int`

```text
target = [1, 2, 3, 2, 1]
→ 3

target = [3, 1, 1, 2]
→ 4

target = [3, 1, 5, 4, 2]
→ 7
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng: mỗi lần tìm đoạn dài nhất còn thiếu và cộng 1. Số thao tác có thể tới 10⁵ và mỗi lần O(n), quá chậm.
- **Chia để trị:** lấy min của cả mảng, cộng min lần trên toàn mảng, rồi tách tại các vị trí bằng min và đệ quy. Đúng nhưng có thể O(n²) trên mảng xấu.
- **Đổi góc nhìn, xem mảng như đường chân trời:** mỗi thao tác là một "lớp gạch" nằm ngang phủ một đoạn liên tiếp. Đi từ `i − 1` sang `i`:
  - Nếu cột **thấp đi hoặc bằng**, mọi lớp cần ở `i` đều có thể kéo dài từ `i − 1`; không cần lớp mới.
  - Nếu cột **cao lên** `d`, chỉ có `target[i − 1]` lớp đi qua được `i − 1`, nên bắt buộc phải **bắt đầu** đúng `d` lớp mới tại `i`.
- Vậy đáp án = `target[0]` + tổng các phần tăng `max(0, target[i] − target[i − 1])`. Con số này vừa **cần** (mỗi bước tăng ép phải mở lớp mới) vừa **đủ** (kéo dài lớp khi có thể, đóng lớp khi cột hạ xuống).

### Kiến thức cần có trước

- Tư duy tham lam: chứng minh cận dưới rồi chỉ ra cách đạt cận dưới đó.
- Mảng hiệu (difference array): cộng trên đoạn tương đương thay đổi hai điểm trên mảng hiệu.

### Ý tưởng và sơ đồ

Với `target = [3, 1, 5, 4, 2]`:

```mermaid
flowchart LR
    A["i=0: cao 3<br/>mở 3 lớp, ops = 3"] --> B["i=1: 3 → 1<br/>hạ, ops = 3"]
    B --> C["i=2: 1 → 5<br/>tăng 4, ops = 7"]
    C --> D["i=3: 5 → 4<br/>hạ, ops = 7"]
    D --> E["i=4: 4 → 2<br/>hạ, ops = 7"]
    E --> R(["Đáp án 7"])
```

Góc nhìn mảng hiệu: thao tác trên đoạn `[l, r]` làm `diff[l] += 1` và `diff[r+1] −= 1`. Mỗi thao tác chỉ góp được **một** đơn vị dương vào mảng hiệu, nên số thao tác ít nhất bằng tổng các giá trị dương của `diff`.

```mermaid
flowchart TD
    T["target = [3, 1, 5, 4, 2]"] --> D["diff = [3, -2, 4, -1, -2]"]
    D --> P["Phần dương: 3 + 4 = 7"]
    P --> Q(["Mỗi thao tác góp đúng 1 đơn vị dương<br/>→ cần ít nhất 7, và 7 là đủ"])
```

### Các bước giải

1. `ops = target[0]`.
2. Với `i` từ 1 tới n − 1: nếu `target[i] > target[i − 1]` thì cộng hiệu vào `ops`.
3. Trả về `ops`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Thao tác trên đoạn ↔ hai điểm trên mảng hiệu**: đổi sang mảng hiệu thường biến bài "cộng đoạn" thành bài đếm đơn giản.
- Mẫu tham lam "đếm số lần **đi lên**" xuất hiện ở nhiều bài: lật bit hậu tố, tô màu, xây tường.
- Khi tag có "Monotonic Stack" nhưng lời giải O(1) bộ nhớ tồn tại, hãy hỏi: thật sự cần nhớ gì? Ở đây chỉ cần cột ngay trước.
- Tổng có thể lớn (tới n · 10⁵ = 10¹⁰ trong trường hợp xấu nhất về lý thuyết), nhưng đề đảm bảo vừa `int`; ở bài khác nhớ dùng `long`.

### Bài nâng cao gợi ý

- [1529. Minimum Suffix Flips](#p1529): cùng ý tưởng đếm điểm thay đổi giữa hai phần tử kề nhau.
- [3229. Minimum Operations to Make Array Equal to Target](07-ngan-xep.md#p3229): mở rộng có cả tăng lẫn giảm trên đoạn.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): luyện kỹ thuật mảng hiệu cho cộng trên đoạn.
- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995): thao tác trên đoạn độ dài cố định, tham lam kết hợp mảng hiệu.

### Bài liên quan (cùng tag)

- [1130. Minimum Cost Tree From Leaf Values](07-ngan-xep.md#p1130) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [3229. Minimum Operations to Make Array Equal to Target](07-ngan-xep.md#p3229) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [3638. Maximum Balanced Shipments](#p3638) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [321. Create Maximum Number](#p0321) (Array, Greedy, Monotonic Stack, Stack)

---

## <a id="p1529"></a>1529. Minimum Suffix Flips

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-suffix-flips/) · [Lời giải 4 ngôn ngữ](../../medium/1529-minimum-suffix-flips/)

### Bài toán hỏi gì

Một xâu nhị phân ban đầu toàn số 0. Mỗi thao tác chọn một vị trí và đảo mọi bit từ vị trí đó tới cuối xâu. Tìm số thao tác ít nhất để được đúng xâu `target`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minFlips(target: string) → int`

```text
target = "10111"
→ 3

target = "101"
→ 3

target = "00000"
→ 0
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng: tìm vị trí sai đầu tiên, đảo hậu tố từ đó, lặp lại. Mỗi lần đảo O(n), có thể tới n lần, tổng O(n²).
- **Quan sát 1, thứ tự trái sang phải:** bit đầu tiên chỉ bị thao tác tại vị trí 0 ảnh hưởng; bit thứ i chỉ bị các thao tác tại vị trí ≤ i ảnh hưởng. Vậy hãy chốt từng bit từ trái sang phải: khi các bit trước `i` đã đúng, ta **buộc** phải thao tác tại `i` nếu bit `i` đang sai, và không được thao tác nếu nó đang đúng.
- **Quan sát 2, không cần mô phỏng:** mọi thao tác trước đều đảo cả hậu tố, nên toàn bộ phần từ `i` trở đi luôn có cùng giá trị với bit vừa được chốt, tức là `target[i − 1]` (hoặc `'0'` nếu `i = 0`). Bit `i` sai đúng khi `target[i] ≠ target[i − 1]`.
- **Kết luận:** đáp án là số lần `target` **đổi ký tự** giữa hai vị trí kề nhau, với một ký tự `'0'` tưởng tượng đứng trước. Không cần đảo thật, chỉ cần nhớ "giá trị hiện tại".

### Kiến thức cần có trước

- Xâu nhị phân và phép đảo bit.
- Tham lam theo thứ tự: một lựa chọn bị ép buộc ở mỗi bước thì đáp án là duy nhất và tối ưu.

### Ý tưởng và sơ đồ

Với `target = "10111"`, đặt `'0'` tưởng tượng phía trước:

```mermaid
flowchart LR
    Z["'0' (giả)"] --> A["i=0: '1'<br/>khác → đảo, flips = 1"]
    A --> B["i=1: '0'<br/>khác → đảo, flips = 2"]
    B --> C["i=2: '1'<br/>khác → đảo, flips = 3"]
    C --> D["i=3: '1'<br/>giống"]
    D --> E["i=4: '1'<br/>giống"]
    E --> R(["Đáp án 3"])
```

Trạng thái xâu sau mỗi lần đảo (thấy được vì sao hậu tố luôn đồng nhất):

```mermaid
flowchart TD
    S0["00000"] -- "đảo từ 0" --> S1["11111"]
    S1 -- "đảo từ 1" --> S2["10000"]
    S2 -- "đảo từ 2" --> S3["10111 = target"]
```

### Các bước giải

1. `current = '0'`, `flips = 0`.
2. Với mỗi ký tự `c` của `target`: nếu `c ≠ current` thì `flips += 1` và `current = c`.
3. Trả về `flips`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Thao tác "đảo cả hậu tố" (hoặc tiền tố) thường quy về **đếm số điểm thay đổi** giữa hai phần tử kề nhau.
- Thay vì mô phỏng thao tác, hãy theo dõi một **trạng thái tóm tắt** (ở đây là giá trị chung của hậu tố, hoặc tính chẵn lẻ của số lần đã đảo).
- Đừng quên phần tử "giả" `'0'` ở đầu; thiếu nó thì sai khi `target` bắt đầu bằng `'1'`.

### Bài nâng cao gợi ý

- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](#p1526): cũng đếm theo thay đổi giữa hai phần tử kề nhau, với giá trị nguyên.
- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995): đảo đoạn độ dài cố định thay vì hậu tố, cần thêm mảng hiệu.
- [926. Flip String to Monotone Increasing](10-quy-hoach-dong.md#p0926): đổi ít bit nhất để xâu nhị phân thành dạng 0...01...1.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](04-xu-ly-chuoi.md#p0420) (Greedy, String)

---

## <a id="p1535"></a>1535. Find the Winner of an Array Game

**Độ khó:** Trung bình · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-winner-of-an-array-game/) · [Lời giải 4 ngôn ngữ](../../medium/1535-find-the-winner-of-an-array-game/)

### Bài toán hỏi gì

Hai phần tử đầu của một mảng các số khác nhau thi đấu từng vòng: số lớn hơn ở lại đầu mảng, số nhỏ hơn chuyển xuống cuối. Tìm số đầu tiên thắng liên tiếp `k` vòng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getWinner(arr: int[], k: int) → int`

```text
arr = [2, 1, 3, 5, 4, 6, 7], k = 2
→ 5

arr = [3, 2, 1], k = 10
→ 3

arr = [1, 9, 8, 2, 3, 7, 6, 4, 5], k = 7
→ 9
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như đề với hàng đợi. Nhưng `k` có thể tới 10⁹, mô phỏng từng vòng sẽ quá chậm.
- **Quan sát 1:** phần tử đứng đầu là "nhà vô địch hiện tại", và các đối thủ đến lượt **theo đúng thứ tự ban đầu của mảng**. Kẻ thua chỉ bị đưa xuống cuối, và chỉ được gặp lại sau khi đã đi hết mảng. Vậy một lượt quét trái sang phải là đủ để tái hiện mọi trận trước khi có ai quay vòng.
- **Quan sát 2:** khi một đối thủ thắng nhà vô địch, nó trở thành nhà vô địch mới với chuỗi thắng là **1** (nó vừa thắng một trận), không phải 0.
- **Quan sát 3:** nếu sau một lượt quét chưa ai đạt `k` trận, thì nhà vô địch lúc đó chính là **phần tử lớn nhất**. Nó sẽ thắng mãi mãi, nên đó là đáp án bất kể `k` lớn bao nhiêu.

### Kiến thức cần có trước

- Mô phỏng với hàng đợi và nhận ra khi nào có thể bỏ hàng đợi.
- Duy trì "giá trị tốt nhất đến hiện tại" khi quét mảng.

### Ý tưởng và sơ đồ

Ví dụ `arr = [2, 1, 3, 5, 4, 6, 7]`, `k = 2`:

```mermaid
flowchart LR
    A["vô địch 2<br/>gặp 1: thắng<br/>wins = 1"] --> B["gặp 3: thua<br/>vô địch 3, wins = 1"]
    B --> C["gặp 5: thua<br/>vô địch 5, wins = 1"]
    C --> D["gặp 4: thắng<br/>wins = 2 = k"]
    D --> R(["Đáp án 5"])
```

Logic tại mỗi bước:

```mermaid
flowchart TD
    X["Đối thủ x tiếp theo"] --> Q{"x > champion?"}
    Q -- "Có" --> N["champion = x<br/>wins = 1"]
    Q -- "Không" --> W["wins += 1"]
    N --> K{"wins == k?"}
    W --> K
    K -- "Có" --> R(["Trả về champion"])
    K -- "Không" --> X
    X -. "hết mảng" .-> M(["Trả về champion<br/>chính là số lớn nhất"])
```

### Các bước giải

1. `champion = arr[0]`, `wins = 0`.
2. Với mỗi phần tử `x` từ vị trí 1: nếu `x > champion` thì `champion = x`, `wins = 1`; ngược lại `wins += 1`.
3. Nếu `wins == k`, trả về `champion`.
4. Hết mảng, trả về `champion`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt quét bất kể `k`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy hỏi: sau bao lâu thì hệ thống **ổn định**? Ở đây sau một lượt, số lớn nhất nắm quyền vĩnh viễn.
- Không phải mọi bài "mô phỏng" đều cần cấu trúc dữ liệu: thứ tự gặp đối thủ trùng với thứ tự mảng.
- Lỗi hay gặp: đặt `wins = 0` khi đổi nhà vô địch, bỏ sót trận thắng vừa xảy ra.

### Bài nâng cao gợi ý

- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700): mô phỏng hàng đợi có thể thay bằng phép đếm.
- [1503. Last Moment Before All Ants Fall Out of a Plank](05-toan-va-bit.md#p1503): một nhận xét thông minh thay cho mô phỏng va chạm.
- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823): trò chơi loại trừ vòng tròn, có công thức truy hồi.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Simulation)
- [495. Teemo Attacking](12-ma-tran-khoang-mo-phong.md#p0495) (Array, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Simulation)

---

## <a id="p1536"></a>1536. Minimum Swaps to Arrange a Binary Grid

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-swaps-to-arrange-a-binary-grid/) · [Lời giải 4 ngôn ngữ](../../medium/1536-minimum-swaps-to-arrange-a-binary-grid/)

### Bài toán hỏi gì

Cho lưới vuông `n x n` gồm 0 và 1. Mỗi bước được đổi chỗ hai hàng kề nhau. Tìm số bước ít nhất để mọi ô nằm phía trên đường chéo chính đều bằng 0, hoặc trả về `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSwaps(grid: int[][]) → int`

```text
grid = [[0, 0, 1], [1, 1, 0], [1, 0, 0]]
→ 3

grid = [[0, 1, 1, 0], [0, 1, 1, 0], [0, 1, 1, 0], [0, 1, 1, 0]]
→ -1

grid = [[1, 0, 0], [1, 1, 0], [1, 1, 1]]
→ 0
```

### Cách nghĩ

- **Rút gọn dữ liệu:** điều kiện "trên đường chéo toàn 0" với hàng `i` nghĩa là `n - 1 - i` ô cuối của hàng phải là 0. Vậy mỗi hàng chỉ cần một con số: **số 0 ở cuối hàng**. Bài toán ma trận trở thành bài toán trên một mảng số nguyên.
- **Yêu cầu giảm dần:** hàng 0 cần nhiều số 0 nhất (`n - 1`), hàng cuối không cần gì. Hàng càng ở dưới càng "dễ tính".
- **Tham lam từ trên xuống:** với vị trí `i`, chọn hàng **gần nhất** (từ `i` trở xuống) đủ điều kiện, rồi đẩy nó lên bằng các lần đổi kề nhau. Vì sao chọn gần nhất là đúng? Các hàng bị vượt qua đều không đủ cho vị trí `i`, và chúng chỉ bị đẩy xuống một bậc, giữ nguyên thứ tự tương đối. Ở các vị trí dưới, yêu cầu càng thấp, nên chọn hàng xa hơn chỉ tốn thêm bước mà không mở ra khả năng mới.
- Nếu không tìm được hàng nào đủ điều kiện cho vị trí `i`, thì không cách sắp xếp nào làm được: trả về `-1`.

### Kiến thức cần có trước

- Đổi chỗ kề nhau và số bước của "sắp xếp nổi bọt".
- Chứng minh tham lam bằng lập luận trao đổi (chọn lựa sớm hơn không làm hại các bước sau).

### Ý tưởng và sơ đồ

Ví dụ `grid = [[0,0,1],[1,1,0],[1,0,0]]`. Số 0 cuối hàng: `[0, 1, 2]`. Yêu cầu theo vị trí: `[2, 1, 0]`.

```mermaid
flowchart TD
    S["zeros = [0, 1, 2]"] --> A["i = 0, cần ≥ 2<br/>hàng gần nhất: chỉ số 2<br/>đẩy lên 2 bước"]
    A --> B["zeros = [2, 0, 1]"]
    B --> C["i = 1, cần ≥ 1<br/>hàng gần nhất: chỉ số 2<br/>đẩy lên 1 bước"]
    C --> D["zeros = [2, 1, 0]"]
    D --> E["i = 2, cần ≥ 0<br/>đã thỏa"]
    E --> R(["Tổng 3 bước"])
```

Quyết định tại mỗi vị trí:

```mermaid
flowchart LR
    P["Vị trí i<br/>cần n - 1 - i số 0"] --> F{"Có j ≥ i với<br/>zeros[j] đủ?"}
    F -- "Không" --> X(["Trả về -1"])
    F -- "Có, j nhỏ nhất" --> M["Đẩy zeros[j] lên vị trí i<br/>swaps += j - i"]
    M --> NX["Sang vị trí i + 1"]
```

### Các bước giải

1. Tính `zeros[r]` là số chữ số 0 liên tiếp ở cuối hàng `r`.
2. Với `i` từ 0 đến `n - 1`: tìm `j ≥ i` nhỏ nhất có `zeros[j] ≥ n - 1 - i`; nếu không có, trả về `-1`.
3. Dời `zeros[j]` lên vị trí `i` (các phần tử ở giữa lùi xuống một bậc), cộng `j - i` vào đáp án.
4. Trả về tổng số bước.

### Độ phức tạp

- **Thời gian:** O(n²): đếm số 0 và tối đa `n` lần dời, mỗi lần dài tới `n`.
- **Bộ nhớ:** O(n) cho mảng `zeros`.

### Sau bài này bạn nên biết

- Bài ma trận thường rút gọn được thành **một con số cho mỗi hàng**; hãy hỏi "điều kiện thật sự nhìn vào phần nào của hàng?".
- Khi yêu cầu giảm dần theo vị trí, tham lam "lấp vị trí khó nhất trước bằng ứng viên gần nhất" là tối ưu.
- Số lần đổi kề để đưa phần tử từ `j` lên `i` là `j - i`; phải thực sự dời mảng để các bước sau thấy đúng thứ tự.

### Bài nâng cao gợi ý

- [1505. Minimum Possible Integer After at Most K Adjacent Swaps On Digits](#p1505): tham lam với đổi kề, cần cây Fenwick để đếm nhanh.
- [670. Maximum Swap](05-toan-va-bit.md#p0670): tham lam chọn vị trí đổi chỗ tốt nhất.
- [945. Minimum Increment to Make Array Unique](#p0945): tham lam theo thứ tự đã sắp, tính chi phí dịch chuyển.

### Bài liên quan (cùng tag)

- [807. Max Increase to Keep City Skyline](12-ma-tran-khoang-mo-phong.md#p0807) (Array, Greedy, Matrix)
- [861. Score After Flipping Matrix](#p0861) (Array, Greedy, Matrix)
- [1253. Reconstruct a 2-Row Binary Matrix](#p1253) (Array, Greedy, Matrix)
- [1605. Find Valid Matrix Given Row and Column Sums](#p1605) (Array, Greedy, Matrix)
- [1727. Largest Submatrix With Rearrangements](12-ma-tran-khoang-mo-phong.md#p1727) (Array, Greedy, Matrix)
- [1975. Maximum Matrix Sum](#p1975) (Array, Greedy, Matrix)

---

## <a id="p1540"></a>1540. Can Convert String in K Moves

**Độ khó:** Trung bình · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/can-convert-string-in-k-moves/) · [Lời giải 4 ngôn ngữ](../../medium/1540-can-convert-string-in-k-moves/)

### Bài toán hỏi gì

Có `k` lượt đánh số từ 1 đến `k`. Lượt thứ `i` được bỏ qua, hoặc dịch một vị trí chưa từng bị chọn của chuỗi `s` tiến lên `i` chữ cái (sau `z` quay về `a`). Hỏi có biến được `s` thành `t` không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canConvertString(s: string, t: string, k: int) → bool`

```text
s = "input", t = "ouput", k = 9
→ true

s = "abc", t = "bcd", k = 10
→ false

s = "aab", t = "bbb", k = 27
→ true
```

### Cách nghĩ

- **Mỗi vị trí cần một lượng dịch cố định:** `d = (t[c] - s[c]) mod 26`. Vị trí có `d = 0` không cần lượt nào.
- **Lượt nào dùng được cho lượng dịch `d`?** Dịch `i` chữ cái tương đương dịch `i mod 26`, nên các lượt phù hợp là `d`, `d + 26`, `d + 52`, ... Mỗi lượt chỉ phục vụ được **một** vị trí.
- **Xung đột:** nếu có `m` vị trí cùng cần lượng dịch `d`, chúng phải chia nhau các lượt `d, d + 26, ..., d + 26(m - 1)`. Vị trí cuối cùng phải chờ tới lượt `d + 26(m - 1)`, và lượt đó phải không vượt quá `k`.
- Vậy bài toán chỉ còn là **đếm** số vị trí theo từng lượng dịch: không cần mô phỏng hay sắp xếp gì cả.

### Kiến thức cần có trước

- Số học modulo trên bảng chữ cái, như [848. Shifting Letters](18-mang-cong-don-va-cay-fenwick.md#p0848).
- Mảng đếm 26 phần tử thay cho bảng băm.
- Mẫu "xung đột thì đẩy lên một bước cố định", tương tự [945. Minimum Increment to Make Array Unique](#p0945).

### Ý tưởng và sơ đồ

Ví dụ `s = "aab"`, `t = "bbb"`, `k = 27`. Hai vị trí đầu cùng cần dịch 1:

```mermaid
flowchart LR
    P0["Vị trí 0: a sang b<br/>d = 1, used[1] = 0<br/>cần lượt 1 ≤ 27"] --> P1["Vị trí 1: a sang b<br/>d = 1, used[1] = 1<br/>cần lượt 1 + 26 = 27 ≤ 27"]
    P1 --> P2["Vị trí 2: b sang b<br/>d = 0, bỏ qua"]
    P2 --> R(["true"])
```

Nếu `k = 26` thì vị trí thứ hai không có lượt nào phù hợp và đáp án là `false`.

Kiểm tra cho mỗi vị trí:

```mermaid
flowchart TD
    X["Vị trí c"] --> D["d = (t[c] - s[c]) mod 26"]
    D --> Z{"d == 0?"}
    Z -- "Có" --> NX["Vị trí tiếp theo"]
    Z -- "Không" --> Q{"d + 26 * used[d] > k?"}
    Q -- "Có" --> F(["false"])
    Q -- "Không" --> U["used[d] += 1"]
    U --> NX
```

### Các bước giải

1. Nếu độ dài hai chuỗi khác nhau, trả về `false`.
2. Tạo mảng `used` 26 phần tử bằng 0.
3. Với mỗi vị trí, tính `d`; nếu `d > 0` và `d + 26 · used[d] > k` thì trả về `false`, ngược lại tăng `used[d]`.
4. Trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), chỉ 26 bộ đếm.

### Sau bài này bạn nên biết

- Khi thao tác có tính tuần hoàn (modulo 26), hãy gom các thao tác theo **lớp đồng dư**.
- Nhiều yêu cầu cùng tranh một tài nguyên tuần hoàn thì yêu cầu thứ `m` phải chờ thêm `m - 1` chu kỳ.
- Nhớ xử lý lượng dịch âm bằng cách cộng 26 trước khi lấy dư (JavaScript, C# giữ dấu khi lấy dư).
- Trong C#, `26 · used[d]` có thể lớn: dùng `long` cho an toàn.

### Bài nâng cao gợi ý

- [848. Shifting Letters](18-mang-cong-don-va-cay-fenwick.md#p0848): dịch chữ cái theo modulo, kết hợp tổng hậu tố.
- [945. Minimum Increment to Make Array Unique](#p0945): xử lý xung đột bằng cách đẩy giá trị lên.
- [1647. Minimum Deletions to Make Character Frequencies Unique](#p1647): đếm tần suất rồi giải quyết các tần suất trùng nhau.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)

---

## <a id="p1561"></a>1561. Maximum Number of Coins You Can Get

**Độ khó:** Trung bình · **Tag:** Array, Math, Greedy, Sorting, Game Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-coins-you-can-get/) · [Lời giải 4 ngôn ngữ](../../medium/1561-maximum-number-of-coins-you-can-get/)

### Bài toán hỏi gì

Có `3n` đống xu. Mỗi lượt ta chọn ba đống bất kỳ: Alice lấy đống lớn nhất, ta lấy đống lớn thứ hai, Bob lấy đống nhỏ nhất. Chọn các bộ ba khéo léo thì ta gom được nhiều xu nhất là bao nhiêu?

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxCoins(piles: int[]) → int`

```text
piles = [2, 4, 1, 2, 7, 8]
→ 9

piles = [2, 4, 5]
→ 4

piles = [9, 8, 7, 6, 5, 1, 2, 3, 4]
→ 18
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia `3n` đống thành bộ ba, số cách bùng nổ tổ hợp.
- **Ai lấy gì không phải ta quyết:** trong mỗi bộ ba, đống to nhất luôn mất cho Alice, đống nhỏ nhất luôn cho Bob. Ta chỉ quyết **đống nào ghép với đống nào**.
- **Bob cần "thức ăn":** mỗi lượt có một đống đi về Bob. Đống nào cho Bob cũng là mất, vậy hãy cho Bob **n đống nhỏ nhất**: chúng vốn vô dụng với ta.
- **Phần còn lại `2n` đống:** sắp giảm dần rồi ghép từng cặp liền nhau: Alice lấy đống to, ta lấy đống kế tiếp. Trong mảng sắp **tăng dần**, đó là các chỉ số `n, n+2, n+4, ...`.
- **Vì sao không thể tốt hơn:** xếp các đống ta nhận được giảm dần `c1 ≥ c2 ≥ ... ≥ cn`. Trong `k` lượt cho ta `c1..ck`, mỗi lượt Alice lấy một đống không nhỏ hơn đống của ta, nên có ít nhất `2k` đống lớn hơn hoặc bằng `ck`. Vậy `ck` không vượt quá đống lớn thứ `2k` của cả mảng. Cách ghép trên đạt đúng cận này với mọi `k`, nên tổng là lớn nhất.

### Kiến thức cần có trước

- Sắp xếp và duyệt với bước nhảy 2.
- Tham lam với lập luận **trao đổi** (exchange argument), như trong [561. Array Partition](05-toan-va-bit.md#p0561).

### Ý tưởng và sơ đồ

Với `piles = [2, 4, 1, 2, 7, 8]`, sắp tăng dần: `[1, 2, 2, 4, 7, 8]`, `n = 2`.

```mermaid
flowchart LR
    subgraph BOB["n đống nhỏ nhất cho Bob"]
        B1["1"]
        B2["2"]
    end
    subgraph REST["2n đống còn lại"]
        R2["2: ta"]
        R4["4: Alice"]
        R7["7: ta"]
        R8["8: Alice"]
    end
    BOB --> REST
```

Các bộ ba thực tế: `(8, 7, 1)` và `(4, 2, 2)`. Ta được `7 + 2 = 9`.

Quy trình:

```mermaid
flowchart TD
    A["Sắp tăng dần"] --> B["Bỏ n đống đầu<br/>(cho Bob)"]
    B --> C["Từ chỉ số n, lấy mỗi đống thứ hai:<br/>n, n+2, n+4, ..."]
    C --> D(["Cộng lại là đáp án"])
```

### Các bước giải

1. Sắp xếp `piles` tăng dần.
2. Đặt `n = len(piles) / 3`.
3. Cộng các phần tử ở chỉ số `n, n + 2, n + 4, ...` cho tới hết mảng.

### Độ phức tạp

- **Thời gian:** O(m log m) cho việc sắp xếp, với `m = 3n`.
- **Bộ nhớ:** O(m) cho bản sao đã sắp (hoặc O(1) thêm nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Trong bài chia nhóm có luật "ai lấy phần nào", hãy tách rõ **phần ta mất chắc chắn** và **phần ta quyết được**.
- Mẹo "**cho đối thủ thứ tệ nhất**": phần bắt buộc phải bỏ đi thì bỏ những thứ ít giá trị nhất.
- Chứng minh tham lam bằng **cận trên theo thứ hạng**: phần tử tốt thứ `k` của ta bị chặn bởi phần tử lớn thứ `2k`.
- Cẩn thận chỉ số: duyệt từ `n` (không phải từ `n + 1`) với bước 2 trong mảng tăng dần.

### Bài nâng cao gợi ý

- [561. Array Partition](05-toan-va-bit.md#p0561): ghép cặp sau khi sắp xếp để tối đa tổng các phần tử nhỏ.
- [2144. Minimum Cost of Buying Candies With Discount](17-sap-xep-heap-chia-de-tri.md#p2144): cùng ý tưởng nhóm ba phần tử sau khi sắp xếp.
- [1029. Two City Scheduling](#p1029): tham lam sau sắp xếp với lập luận trao đổi.
- [877. Stone Game](10-quy-hoach-dong.md#p0877): bước vào thế giới trò chơi hai người, nơi đối thủ cũng chơi tối ưu.

### Bài liên quan (cùng tag)

- [1686. Stone Game VI](#p1686) (Array, Game Theory, Greedy, Math, Sorting)
- [3627. Maximum Median Sum of Subsequences of Size 3](#p3627) (Array, Game Theory, Greedy, Math, Sorting)
- [910. Smallest Range II](05-toan-va-bit.md#p0910) (Array, Greedy, Math, Sorting)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Array, Greedy, Math, Sorting)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Greedy, Math, Sorting)
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Greedy, Math, Sorting)

---

## <a id="p1578"></a>1578. Minimum Time to Make Rope Colorful

**Độ khó:** Trung bình · **Tag:** Array, String, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-make-rope-colorful/) · [Lời giải 4 ngôn ngữ](../../medium/1578-minimum-time-to-make-rope-colorful/)

### Bài toán hỏi gì

Một dãy bóng bay xếp thành hàng, mỗi quả có một màu và một thời gian cần để gỡ nó. Gỡ một số quả sao cho không còn hai quả **kề nhau cùng màu**, với tổng thời gian gỡ nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCost(colors: string, neededTime: int[]) → int`

```text
colors = "abaac", neededTime = [1, 2, 3, 4, 5]
→ 3

colors = "abc", neededTime = [1, 2, 3]
→ 0

colors = "aabaa", neededTime = [1, 2, 3, 4, 1]
→ 2
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập bóng để gỡ: 2ⁿ khả năng. Có thể làm DP theo (vị trí, màu của quả giữ lại cuối cùng), nhưng có cách nhìn đơn giản hơn nhiều.
- **Quan sát 1: các khối cùng màu độc lập với nhau.** Chia dãy thành các **đoạn liên tiếp cùng màu** tối đại. Hai đoạn kề nhau khác màu, nên việc gỡ bóng trong một đoạn không bao giờ tạo ra cặp trùng màu với đoạn bên cạnh.
- **Quan sát 2: trong mỗi đoạn chỉ được giữ đúng một quả.** Giữ hai quả cùng màu thì chúng sẽ kề nhau sau khi gỡ phần giữa. Vậy phải gỡ tất cả trừ một quả, và để tốn ít nhất, **giữ quả tốn thời gian nhất**: chi phí đoạn = tổng - lớn nhất.
- **Viết gọn một lượt:** giữ biến `keep` là thời gian lớn nhất trong đoạn hiện tại (quả đang được giữ). Gặp quả mới cùng đoạn: gỡ quả rẻ hơn giữa nó và `keep` (cộng `min`), rồi giữ quả đắt hơn (`max`). Khi màu đổi, bắt đầu đoạn mới với `keep = 0`.

### Kiến thức cần có trước

- Chia mảng thành các nhóm liên tiếp cùng giá trị (run-length).
- Tư duy tham lam: chứng minh lựa chọn cục bộ (giữ quả đắt nhất) không làm hỏng phần còn lại.

### Ý tưởng và sơ đồ

Với `colors = "bbbaab"`, `neededTime = [3, 5, 10, 7, 7, 1]`:

```mermaid
flowchart LR
    G1["Đoạn 'bbb': 3, 5, 10<br/>giữ 10, gỡ 3 + 5 = 8"] --> G2["Đoạn 'aa': 7, 7<br/>giữ 7, gỡ 7"]
    G2 --> G3["Đoạn 'b': 1<br/>giữ 1, gỡ 0"]
    G3 --> R(["Tổng 15"])
```

Vòng xử lý mỗi quả:

```mermaid
flowchart TD
    X["Quả i, thời gian t"] --> C{"Màu khác quả trước?"}
    C -- "Có" --> RS["keep = 0 (đoạn mới)"]
    C -- "Không" --> U
    RS --> U["total += min(keep, t)"]
    U --> K["keep = max(keep, t)"]
```

### Các bước giải

1. Đặt `total = 0`, `keep = 0`.
2. Duyệt từng quả `i` với thời gian `t`: nếu màu khác quả `i - 1`, đặt `keep = 0`.
3. Cộng `min(keep, t)` vào `total`, rồi `keep = max(keep, t)`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi ràng buộc chỉ liên quan đến **phần tử kề nhau cùng loại**, hãy tách thành các đoạn cùng loại và giải từng đoạn.
- Mẫu "**giữ một, bỏ phần còn lại**": chi phí = tổng - phần tử được giữ; muốn rẻ nhất thì giữ phần tử lớn nhất.
- Cách viết `min`/`max` liên tục tránh phải lưu cả đoạn, một kỹ thuật một lượt hữu ích.
- Cạm bẫy: nhớ đặt lại `keep` khi màu đổi; đừng so sánh với quả đã bị gỡ.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): xóa cặp kề nhau trùng, nhưng xóa xong có thể tạo cặp mới (dùng ngăn xếp).
- [1209. Remove All Adjacent Duplicates in String II](07-ngan-xep.md#p1209): nhóm k ký tự kề nhau, ngăn xếp có đếm.
- [1653. Minimum Deletions to Make String Balanced](#p1653): chọn xóa ít nhất để chuỗi thỏa ràng buộc thứ tự, DP/tham lam một lượt.
- [1531. String Compression II](04-xu-ly-chuoi.md#p1531): bài khó hơn về xóa ký tự để tối ưu theo các đoạn cùng ký tự.

### Bài liên quan (cùng tag)

- [2573. Find the String with LCP](04-xu-ly-chuoi.md#p2573) (Array, Dynamic Programming, Greedy, String)
- [2900. Longest Unequal Adjacent Groups Subsequence I](01-mang-va-bang-bam.md#p2900) (Array, Dynamic Programming, Greedy, String)
- [3291. Minimum Number of Valid Strings to Form Target I](04-xu-ly-chuoi.md#p3291) (Array, Dynamic Programming, Greedy, String)
- [3292. Minimum Number of Valid Strings to Form Target II](04-xu-ly-chuoi.md#p3292) (Array, Dynamic Programming, Greedy, String)
- [3952. Maximum Total Value of Covered Indices](10-quy-hoach-dong.md#p3952) (Array, Dynamic Programming, Greedy, String)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy, String)

---

## <a id="p1605"></a>1605. Find Valid Matrix Given Row and Column Sums

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Matrix, Flow Network · [Đề bài trên LeetCode](https://leetcode.com/problems/find-valid-matrix-given-row-and-column-sums/) · [Lời giải 4 ngôn ngữ](../../medium/1605-find-valid-matrix-given-row-and-column-sums/)

### Bài toán hỏi gì

Biết tổng của từng hàng và tổng của từng cột (hai danh sách có cùng tổng chung), hãy dựng **một** ma trận số nguyên không âm có đúng các tổng đó. Có nhiều đáp án, trả về bất kỳ đáp án nào cũng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `restoreMatrix(rowSum: int[], colSum: int[]) → int[][]`

```text
rowSum = [3, 8], colSum = [4, 7]
→ [[3, 0], [1, 7]]

rowSum = [5, 7, 10], colSum = [8, 6, 8]
→ [[5, 0, 0], [3, 4, 0], [0, 2, 8]]

rowSum = [0], colSum = [0]
→ [[0]]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** thử điền giá trị cho từng ô rồi quay lui khi sai. Số khả năng khổng lồ vì mỗi ô có thể nhận tới 10^8 giá trị.
- **Đổi góc nhìn:** đây là bài "phân phối hàng": hàng `i` có `rowSum[i]` đơn vị cần gửi đi, cột `j` cần nhận `colSum[j]` đơn vị, ô `(i, j)` là lượng gửi từ `i` sang `j`. Tổng cung bằng tổng cầu, nên chắc chắn có lời giải.
- **Câu hỏi then chốt:** ở ô `(i, j)`, nên đặt bao nhiêu? Đặt **nhiều nhất có thể**: `min(r[i], c[j])` với `r`, `c` là phần còn thiếu. Sau bước này ít nhất một trong hai về 0: hàng `i` đã đủ (phần còn lại của hàng toàn 0) hoặc cột `j` đã đủ.
- **Vì sao không bao giờ kẹt?** Mỗi ô trừ cùng một lượng khỏi tổng hàng và tổng cột, nên tổng phần còn thiếu của hàng luôn bằng của cột. Khi bên này cạn thì bên kia cũng cạn. Giá trị đặt vào luôn là min của hai số không âm nên không âm.
- Đây là **quy tắc góc tây bắc** trong bài toán vận tải: đi từ góc trên trái, mỗi bước xuống dưới hoặc sang phải, xong ngay sau tối đa `rows + cols - 1` ô.

### Kiến thức cần có trước

- Ma trận hai chiều và cách khởi tạo.
- Tư duy tham lam: chọn cục bộ tốt nhất rồi chứng minh không làm hỏng phần còn lại.
- Một bài dựng ma trận theo tổng hàng, cột đơn giản hơn: [1253. Reconstruct a 2-Row Binary Matrix](#p1253).

### Ý tưởng và sơ đồ

Ví dụ `rowSum = [5, 7, 10]`, `colSum = [8, 6, 8]`. Con trỏ `(i, j)` đi như sau:

```mermaid
flowchart LR
    A["(0,0): min(5,8)=5<br/>r=[0,7,10], c=[3,6,8]<br/>hàng 0 đủ → xuống"] --> B["(1,0): min(7,3)=3<br/>r=[0,4,10], c=[0,6,8]<br/>cột 0 đủ → sang phải"]
    B --> C["(1,1): min(4,6)=4<br/>r=[0,0,10], c=[0,2,8]<br/>hàng 1 đủ → xuống"]
    C --> D["(2,1): min(10,2)=2<br/>c=[0,0,8] → sang phải"]
    D --> E["(2,2): min(8,8)=8<br/>mọi tổng về 0"]
```

Kết quả `[[5,0,0],[3,4,0],[0,2,8]]`: mỗi hàng và cột đều khớp. Quy tắc chọn hướng đi:

```mermaid
flowchart TD
    S["Ô (i, j): v = min(r[i], c[j])"] --> W["Ghi v, trừ v khỏi r[i] và c[j]"]
    W --> Q{"r[i] == 0?"}
    Q -- "Đúng" --> D["i += 1 (hàng xong)"]
    Q -- "Sai" --> R["j += 1 (cột xong)"]
    D --> L{"i < rows và j < cols?"}
    R --> L
    L -- "Còn" --> S
    L -- "Hết" --> F(["Trả về ma trận"])
```

### Các bước giải

1. Sao chép `rowSum`, `colSum` thành `r`, `c`; tạo ma trận toàn 0; đặt `i = j = 0`.
2. Trong khi `i < rows` và `j < cols`: đặt `v = min(r[i], c[j])` vào ô `(i, j)`, trừ `v` khỏi `r[i]` và `c[j]`.
3. Nếu `r[i] == 0` thì tăng `i`, ngược lại tăng `j`.
4. Trả về ma trận.

### Độ phức tạp

- **Thời gian:** O(rows · cols) để tạo ma trận kết quả; riêng vòng tham lam chỉ O(rows + cols).
- **Bộ nhớ:** O(rows · cols) cho kết quả, O(rows + cols) phụ.

### Sau bài này bạn nên biết

- Khi đề cho "trả về bất kỳ đáp án hợp lệ", hãy tìm một **cách dựng có cấu trúc** thay vì tìm kiếm.
- Kỹ thuật **"lấy min rồi tiến con trỏ đã cạn"** xuất hiện ở nhiều bài hai dãy (trộn, ghép cung cầu).
- Chứng minh tham lam bằng **bất biến**: ở đây là "tổng còn thiếu của hàng bằng của cột".
- Bài này là trường hợp đặc biệt của luồng cực đại; khi có thêm giới hạn trên cho từng ô, tham lam không còn đủ và cần thuật toán luồng.

### Bài nâng cao gợi ý

- [1253. Reconstruct a 2-Row Binary Matrix](#p1253): dựng ma trận theo tổng hàng, cột nhưng mỗi ô chỉ được 0 hoặc 1, phải ưu tiên cột khó trước.
- [406. Queue Reconstruction by Height](#p0406): một bài "dựng lại cấu trúc từ thông tin tổng hợp" bằng tham lam.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): tư duy cung cầu theo thời gian, giữ con đếm còn lại.

### Bài liên quan (cùng tag)

- [807. Max Increase to Keep City Skyline](12-ma-tran-khoang-mo-phong.md#p0807) (Array, Greedy, Matrix)
- [861. Score After Flipping Matrix](#p0861) (Array, Greedy, Matrix)
- [1253. Reconstruct a 2-Row Binary Matrix](#p1253) (Array, Greedy, Matrix)
- [1349. Maximum Students Taking Exam](10-quy-hoach-dong.md#p1349) (Array, Flow Network, Matrix)
- [1536. Minimum Swaps to Arrange a Binary Grid](#p1536) (Array, Greedy, Matrix)
- [1595. Minimum Cost to Connect Two Groups of Points](10-quy-hoach-dong.md#p1595) (Array, Flow Network, Matrix)

---

## <a id="p1619"></a>1619. Mean of Array After Removing Some Elements

**Độ khó:** Dễ · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/mean-of-array-after-removing-some-elements/) · [Lời giải 4 ngôn ngữ](../../easy/1619-mean-of-array-after-removing-some-elements/)

### Bài toán hỏi gì

Cho một mảng số nguyên có độ dài là bội của 20. Bỏ đi 5% phần tử nhỏ nhất và 5% phần tử lớn nhất, rồi trả về trung bình cộng của phần còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `trimMean(arr: int[]) → float`

```text
arr = [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3]
→ 2.0

arr = [6, 2, 7, 5, 1, 2, 0, 3, 10, 2, 5, 0, 5, 5, 0, 8, 7, 6, 8, 0]
→ 4.0

arr = [6, 0, 7, 0, 7, 5, 7, 8, 3, 4, 0, 7, 8, 1, 6, 8, 1, 1, 2, 4, 8, 1, 9, 5, 4, 3, 8, 5, 10, 8, 6, 6, 1, 0, 6, 10, 8, 2, 3, 4]
→ 4.777778
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Cách nghĩ

- "Nhỏ nhất" và "lớn nhất" là câu hỏi về **thứ tự**, nên phản xạ tự nhiên là **sắp xếp**. Sau khi sắp xếp, 5% nhỏ nhất là `n / 20` phần tử đầu và 5% lớn nhất là `n / 20` phần tử cuối.
- Phần còn lại là một **đoạn liên tiếp** ở giữa mảng: chỉ cần cộng và chia.
- Vì độ dài là bội của 20, `n / 20` là số nguyên chính xác, không phải lo làm tròn. Các phần tử bằng nhau ở biên cũng không gây rắc rối: bỏ phần tử nào trong số các giá trị bằng nhau thì tổng vẫn như nhau.
- **Có nhanh hơn được không?** Về lý thuyết, dùng **quickselect** tìm hai mốc cắt trong O(n) trung bình rồi cộng các phần tử nằm giữa hai mốc. Nhưng với mảng tối đa 1000 phần tử, sắp xếp ngắn gọn và an toàn hơn.
- Một chi tiết nhỏ: chia bằng **số thực**, và trong C# nên cộng bằng `long` cho chắc chắn.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Trung bình cộng và phép chia số thực (tránh chia nguyên).

### Ý tưởng và sơ đồ

Với `n = 20`, mỗi đầu bỏ `20 / 20 = 1` phần tử:

```mermaid
flowchart LR
    A["Mảng gốc"] --> S["Sắp xếp"]
    S --> L["Bỏ n/20 phần tử đầu<br/>(5% nhỏ nhất)"]
    S --> R["Bỏ n/20 phần tử cuối<br/>(5% lớn nhất)"]
    L --> M["Đoạn giữa<br/>n - 2·(n/20) phần tử"]
    R --> M
    M --> AVG(["Tổng / số phần tử"])
```

Ví dụ `[1, 2, 2, ..., 2, 3]` (một số 1, mười tám số 2, một số 3): bỏ số 1 và số 3, còn mười tám số 2, trung bình là `2.0`.

```mermaid
flowchart LR
    X1["1 (bỏ)"] --- X2["2, 2, ..., 2<br/>(18 số, giữ lại)"] --- X3["3 (bỏ)"]
```

### Các bước giải

1. Sắp xếp một bản sao của mảng.
2. Tính `cut = n / 20`.
3. Cộng các phần tử từ chỉ số `cut` đến `n - cut - 1`.
4. Chia tổng cho `n - 2 · cut` (phép chia số thực) và trả về.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) nếu được phép sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- **Trung bình cắt bỏ (trimmed mean)** là một thống kê bền vững: loại bỏ giá trị ngoại lai ở hai đầu.
- Câu hỏi "k phần tử nhỏ/lớn nhất" → sắp xếp, hoặc quickselect / heap khi cần nhanh hơn.
- Cẩn thận **chia nguyên** trong các ngôn ngữ có kiểu tĩnh: ép kiểu sang số thực trước khi chia.

### Bài nâng cao gợi ý

- [1491. Average Salary Excluding the Minimum and Maximum Salary](01-mang-va-bang-bam.md#p1491): phiên bản đơn giản hơn, chỉ bỏ một phần tử nhỏ nhất và một lớn nhất, làm được không cần sắp xếp.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): quickselect để tìm mốc cắt trong O(n) trung bình.
- [643. Maximum Average Subarray I](03-cua-so-truot.md#p0643): một bài khác về trung bình, dùng cửa sổ trượt.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p1637"></a>1637. Widest Vertical Area Between Two Points Containing No Points

**Độ khó:** Dễ · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/) · [Lời giải 4 ngôn ngữ](../../easy/1637-widest-vertical-area-between-two-points-containing-no-points/)

### Bài toán hỏi gì

Cho các điểm trên mặt phẳng, tìm dải dọc (cao vô hạn) rộng nhất có hai mép đi qua các điểm và bên trong không chứa điểm nào. Trả về độ rộng của dải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxWidthOfVerticalArea(points: int[][]) → int`

```text
points = [[8, 7], [9, 9], [7, 4], [9, 7]]
→ 1

points = [[3, 1], [9, 0], [1, 0], [1, 4], [5, 3], [8, 8]]
→ 3

points = [[5, 1], [5, 9]]
→ 0
```

### Cách nghĩ

- **Đọc kỹ hình học:** dải kéo dài vô hạn theo chiều dọc, nên mọi điểm có hoành độ nằm giữa hai mép đều rơi vào trong dải, bất kể tung độ. Tung độ **không có vai trò gì**, bài toán thực chất là một chiều.
- Chiếu tất cả điểm xuống trục hoành. Một dải rỗng là khoảng giữa hai hoành độ mà không có hoành độ nào nằm giữa, tức là hai giá trị **kề nhau sau khi sắp xếp**.
- Vậy đáp án là **khoảng cách lớn nhất giữa hai phần tử liên tiếp** của dãy hoành độ đã sắp xếp.
- Hai điểm cùng hoành độ cho khoảng cách 0, không ảnh hưởng gì, không cần xử lý riêng.

### Kiến thức cần có trước

- Sắp xếp mảng số.
- Duyệt cặp phần tử liên tiếp sau khi sắp xếp.

### Ý tưởng và sơ đồ

Với các điểm `(3,1), (9,0), (1,0), (1,4), (5,3), (8,8)`:

```mermaid
flowchart LR
    A["Lấy hoành độ:<br/>3, 9, 1, 1, 5, 8"] --> B["Sắp xếp:<br/>1, 1, 3, 5, 8, 9"]
    B --> C["Khoảng cách kề nhau:<br/>0, 2, 2, 3, 1"]
    C --> D(["Lớn nhất = 3"])
```

```mermaid
flowchart TD
    P["Điểm 2D"] --> X["Bỏ tung độ<br/>(dải cao vô hạn)"]
    X --> S["Sắp xếp hoành độ"]
    S --> G["max(x[i] - x[i-1])"]
```

### Các bước giải

1. Lấy hoành độ của mọi điểm và sắp xếp.
2. Duyệt từ phần tử thứ hai, cập nhật hiệu lớn nhất giữa phần tử hiện tại và phần tử trước.
3. Trả về hiệu lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp.
- **Bộ nhớ:** O(n) cho mảng hoành độ.

### Sau bài này bạn nên biết

- Trước khi lao vào hình học, hãy hỏi **chiều nào thật sự quan trọng**; nhiều bài 2D rút về 1D.
- "Khoảng trống lớn nhất" giữa các số chính là hiệu lớn nhất của các phần tử kề nhau sau sắp xếp.
- Trong JavaScript, nhớ truyền hàm so sánh số `(a, b) => a - b`; `sort()` mặc định so sánh như chuỗi.
- Có thể làm trong O(n) bằng ý tưởng chia ngăn (bucket) theo nguyên lý chuồng bồ câu, xem bài nâng cao bên dưới.

### Bài nâng cao gợi ý

- [164. Maximum Gap](17-sap-xep-heap-chia-de-tri.md#p0164): cùng câu hỏi "hiệu kề nhau lớn nhất" nhưng yêu cầu O(n), giải bằng bucket.
- [1200. Minimum Absolute Difference](17-sap-xep-heap-chia-de-tri.md#p1200): ngược lại, tìm hiệu kề nhau nhỏ nhất sau sắp xếp.
- [452. Minimum Number of Arrows to Burst Balloons](#p0452): một bài khoảng trên trục số khác, sắp xếp rồi quét tham lam.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p1642"></a>1642. Furthest Building You Can Reach

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/furthest-building-you-can-reach/) · [Lời giải 4 ngôn ngữ](../../medium/1642-furthest-building-you-can-reach/)

### Bài toán hỏi gì

Đi dọc một dãy tòa nhà từ tòa đầu tiên. Bước sang tòa thấp hơn hoặc bằng thì miễn phí; bước lên cao hơn một khoảng `d` thì phải trả `d` viên gạch hoặc một cái thang. Với số gạch và số thang cho trước, trả về chỉ số của tòa xa nhất có thể tới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `furthestBuilding(heights: int[], bricks: int, ladders: int) → int`

```text
heights = [4, 2, 7, 6, 9, 14, 12], bricks = 5, ladders = 1
→ 4

heights = [4, 12, 2, 7, 3, 18, 20, 3, 19], bricks = 10, ladders = 2
→ 7

heights = [14, 3, 19, 3], bricks = 17, ladders = 0
→ 3
```

### Cách nghĩ

- **Ngây thơ:** tại mỗi lần leo, thử cả hai lựa chọn gạch hoặc thang, quay lui: 2^(số lần leo), quá chậm. Hoặc tìm kiếm nhị phân trên đáp án rồi kiểm tra từng đoạn đầu bằng cách sắp xếp, O(n log² n), được nhưng phức tạp.
- **Quan sát tham lam:** thang có giá trị như nhau bất kể leo cao bao nhiêu, còn gạch tốn đúng bằng độ cao. Vậy với một đoạn đầu các lần leo cố định, cách tốt nhất là **đặt thang vào những lần leo lớn nhất**, phần còn lại trả bằng gạch.
- **Câu hỏi mở khóa:** làm sao duy trì "k lần leo lớn nhất" khi đi dần về phía trước? Dùng một **min-heap** chứa các lần leo đang dùng thang. Mỗi lần leo mới đều cho vào heap; nếu heap có nhiều phần tử hơn số thang thì lần leo **nhỏ nhất** trong heap phải chuyển sang trả bằng gạch.
- Ngay khi số gạch âm, bước hiện tại không thể thực hiện, và vì phân bổ hiện tại đã là tối ưu cho đoạn đầu này, không có cách nào tốt hơn. Trả về vị trí hiện tại.

### Kiến thức cần có trước

- Hàng đợi ưu tiên (min-heap) và các thao tác đẩy/lấy O(log k).
- Lập luận tham lam bằng hoán đổi: nếu một thang đặt ở lần leo nhỏ trong khi lần leo lớn hơn dùng gạch, đổi chỗ sẽ tiết kiệm gạch.
- Mẫu "giữ k phần tử lớn nhất bằng min-heap kích thước k", như [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347).

### Ý tưởng và sơ đồ

Quyết định ở mỗi bước:

```mermaid
flowchart TD
    A["Bước i → i+1, d = h[i+1] - h[i]"] --> B{"d > 0?"}
    B -- "Không" --> NX["Đi tiếp miễn phí"]
    B -- "Có" --> C["Đẩy d vào min-heap"]
    C --> D{"Heap nhiều hơn số thang?"}
    D -- "Không" --> NX
    D -- "Có" --> E["Lấy lần leo nhỏ nhất,<br/>trả bằng gạch"]
    E --> F{"Gạch < 0?"}
    F -- "Có" --> R(["Trả về i"])
    F -- "Không" --> NX
```

Dò với `heights = [4, 2, 7, 6, 9, 14, 12]`, 5 gạch, 1 thang:

```mermaid
flowchart LR
    S0["4 → 2: xuống"] --> S1["2 → 7: leo 5<br/>heap [5]"]
    S1 --> S2["7 → 6: xuống"]
    S2 --> S3["6 → 9: leo 3<br/>heap [3, 5] quá 1 thang<br/>gạch trả 3, còn 2"]
    S3 --> S4["9 → 14: leo 5<br/>heap [5, 5]<br/>gạch trả 5, còn -3"]
    S4 --> R(["Dừng ở tòa 4"])
```

### Các bước giải

1. Tạo min-heap rỗng chứa các lần leo được gán thang.
2. Duyệt `i` từ 0 tới `n - 2`; tính `d = heights[i+1] - heights[i]`. Nếu `d ≤ 0`, đi tiếp.
3. Đẩy `d` vào heap. Nếu kích thước heap vượt số thang, lấy phần tử nhỏ nhất ra và trừ vào số gạch.
4. Nếu số gạch âm, trả về `i`.
5. Đi hết dãy thì trả về `n - 1`.

### Độ phức tạp

- **Thời gian:** O(n log L), với L là số thang; heap không bao giờ chứa quá L + 1 phần tử.
- **Bộ nhớ:** O(L) cho heap.

### Sau bài này bạn nên biết

- Mẫu **"tham lam có hối hận"** (regret greedy): tạm thời dùng tài nguyên quý cho mọi thứ, khi thiếu thì rút lại khỏi lựa chọn kém giá trị nhất. Heap giúp tìm lựa chọn đó nhanh.
- Min-heap kích thước k là cách chuẩn để giữ k phần tử lớn nhất trong một luồng dữ liệu.
- Chỉ trả về `i` (tòa đang đứng), không phải `i + 1`: bước lên tòa `i + 1` là bước không thực hiện được.
- Trường hợp không có thang (L = 0) vẫn chạy đúng: mỗi lần leo bị đẩy vào rồi lấy ra ngay, trả bằng gạch.

### Bài nâng cao gợi ý

- [871. Minimum Number of Refueling Stops](#p0871): cùng kiểu tham lam có hối hận, chỉ đổ xăng khi thực sự cần, chọn trạm nhiều xăng nhất bằng max-heap.
- [630. Course Schedule III](#p0630): chọn khóa học, khi vượt hạn thì bỏ khóa dài nhất bằng heap.
- [502. IPO](#p0502): tham lam với heap, mỗi bước chọn dự án lời nhất trong số dự án đủ vốn.

### Bài liên quan (cùng tag)

- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue))
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue))
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue))
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue))
- [659. Split Array into Consecutive Subsequences](#p0659) (Array, Greedy, Heap (Priority Queue))
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue))

---

## <a id="p1647"></a>1647. Minimum Deletions to Make Character Frequencies Unique

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/) · [Lời giải 4 ngôn ngữ](../../medium/1647-minimum-deletions-to-make-character-frequencies-unique/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường, hãy xóa ít ký tự nhất sao cho các chữ cái còn xuất hiện đều có số lần xuất hiện khác nhau từng đôi một (chữ bị xóa hết thì không còn tính).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDeletions(s: string) → int`

```text
s = "aab"
→ 0

s = "aaabbbcc"
→ 2

s = "ceabaacb"
→ 2
```

### Cách nghĩ

- **Chỉ số đếm là quan trọng:** vị trí của các ký tự không ảnh hưởng gì. Bài toán thu về: cho một danh sách tần suất, giảm một số giá trị (tổng lượng giảm nhỏ nhất) để các giá trị dương đôi một khác nhau.
- **Ngây thơ:** với mỗi tần suất bị trùng, thử giảm dần tới khi gặp một giá trị trống, dùng một tập các giá trị đã dùng. Cách này đúng và cũng nhanh, nhưng có một cách nhìn gọn hơn.
- **Quan sát:** sắp các tần suất giảm dần. Tần suất lớn nhất giữ nguyên. Tần suất tiếp theo phải **nhỏ hơn hẳn** giá trị vừa giữ, nên được giữ tối đa `trước - 1`. Cứ thế, ta có một "trần" giảm dần.
- **Vì sao tham lam đúng:** giữ càng nhiều càng tốt ở mỗi bước không làm hại các bước sau, vì trần của bước sau chỉ phụ thuộc vào giá trị vừa giữ, và giữ nhiều hơn cho trần cao hơn. Khi trần chạm 0, mọi chữ còn lại bị xóa hết.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử hoặc bảng băm.
- Sắp xếp và lập luận tham lam.
- Bài đếm tần suất: [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451).

### Ý tưởng và sơ đồ

Mỗi tần suất được kẹp bởi trần `allowed`, rồi trần hạ xuống thành `giữ - 1`:

```mermaid
flowchart TD
    S["Sắp tần suất giảm dần<br/>allowed = độ dài chuỗi"] --> F["Lấy tần suất f"]
    F --> K["keep = min(f, allowed)<br/>xóa thêm f - keep"]
    K --> U["allowed = max(keep - 1, 0)"]
    U --> Q{"Còn tần suất?"}
    Q -- "Có" --> F
    Q -- "Không" --> R(["Trả về tổng số lần xóa"])
```

Ví dụ `"aaabbbcc"`: tần suất `a = 3, b = 3, c = 2`.

```mermaid
flowchart LR
    A["a: f = 3, trần 8<br/>giữ 3, xóa 0"] --> B["b: f = 3, trần 2<br/>giữ 2, xóa 1"]
    B --> C["c: f = 2, trần 1<br/>giữ 1, xóa 1"]
    C --> R(["Tổng xóa: 2"])
```

### Các bước giải

1. Đếm số lần xuất hiện của từng chữ, lấy các giá trị dương và sắp giảm dần.
2. Đặt `allowed` bằng độ dài chuỗi, `deletions = 0`.
3. Với mỗi tần suất `f`: `keep = min(f, allowed)`, cộng `f - keep` vào `deletions`, rồi `allowed = max(keep - 1, 0)`.
4. Trả về `deletions`.

### Độ phức tạp

- **Thời gian:** O(n) để đếm, sắp xếp tối đa 26 giá trị là hằng số.
- **Bộ nhớ:** O(1), chỉ 26 bộ đếm.

### Sau bài này bạn nên biết

- Khi đề chỉ quan tâm "bao nhiêu lần", hãy **chuyển sang danh sách tần suất** ngay từ đầu.
- Mẫu **"trần giảm dần sau khi sắp xếp"** để làm các giá trị đôi một khác nhau với chi phí nhỏ nhất.
- Đừng quên kẹp trần ở 0: tần suất 0 nghĩa là chữ đó biến mất, và nhiều chữ có thể cùng biến mất mà không vi phạm điều kiện.

### Bài nâng cao gợi ý

- [945. Minimum Increment to Make Array Unique](#p0945): cùng ý "làm các giá trị khác nhau", nhưng được tăng thay vì giảm.
- [767. Reorganize String](#p0767): một bài khác chỉ dựa vào tần suất của các chữ cái.
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): luyện đếm và sắp theo tần suất.

### Bài liên quan (cùng tag)

- [767. Reorganize String](#p0767) (Greedy, Hash Table, Sorting, String)
- [1520. Maximum Number of Non-Overlapping Substrings](04-xu-ly-chuoi.md#p1520) (Greedy, Hash Table, Sorting, String)
- [2842. Count K-Subsequences of a String With Maximum Beauty](#p2842) (Greedy, Hash Table, Sorting, String)
- [3016. Minimum Number of Pushes to Type Word II](01-mang-va-bang-bam.md#p3016) (Greedy, Hash Table, Sorting, String)
- [3035. Maximum Palindromes After Operations](01-mang-va-bang-bam.md#p3035) (Greedy, Hash Table, Sorting, String)
- [3081. Replace Question Marks in String to Minimize Its Value](#p3081) (Greedy, Hash Table, Sorting, String)

---

## <a id="p1653"></a>1653. Minimum Deletions to Make String Balanced

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/) · [Lời giải 4 ngôn ngữ](../../medium/1653-minimum-deletions-to-make-string-balanced/)

### Bài toán hỏi gì

Một chuỗi chỉ gồm `a` và `b`. Xóa ít ký tự nhất để không còn chữ `b` nào đứng trước chữ `a`, tức là chuỗi trở thành một đoạn `a` rồi tới một đoạn `b`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumDeletions(s: string) → int`

```text
s = "aababbab"
→ 2

s = "bbaaaaabb"
→ 2

s = "a"
→ 0
```

### Cách nghĩ

- **Cách 1, chọn điểm cắt:** chuỗi kết quả có dạng `a...ab...b`, nên ta chọn một vị trí cắt: bên trái giữ `a` (xóa mọi `b`), bên phải giữ `b` (xóa mọi `a`). Với mỗi điểm cắt, chi phí là `số b bên trái + số a bên phải`. Dùng đếm tiền tố, thử mọi điểm cắt trong O(n). Đây đã là lời giải tốt.
- **Cách 2, quy hoạch động một lượt:** gọi `best` là số lần xóa ít nhất để **tiền tố đã đọc** cân bằng, `bSeen` là số chữ `b` trong tiền tố đó.
  - Gặp `b`: một chữ `b` ở cuối không bao giờ phá vỡ tiền tố cân bằng, nên `best` giữ nguyên, chỉ tăng `bSeen`.
  - Gặp `a`: có đúng hai lựa chọn. **Xóa chữ `a` này** (chi phí `best + 1`), hoặc **giữ nó**, khi đó mọi chữ `b` đứng trước phải bị xóa (chi phí `bSeen`).
- Lấy min hai lựa chọn. Ý tưởng then chốt: khi gặp xung đột, hỏi "ai phải đi: phần tử mới, hay mọi thứ đã cản nó?".

### Kiến thức cần có trước

- Đếm tiền tố / hậu tố.
- Quy hoạch động với trạng thái gọn (O(1) biến), như [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121).

### Ý tưởng và sơ đồ

Quyết định tại mỗi ký tự:

```mermaid
flowchart TD
    C["Đọc ký tự ch"] --> Q{"ch là b?"}
    Q -- "Có" --> B["bSeen += 1<br/>best giữ nguyên"]
    Q -- "Không, ch là a" --> A["best = min(best + 1, bSeen)<br/>xóa a này, hoặc xóa mọi b trước nó"]
    B --> N["Ký tự tiếp theo"]
    A --> N
```

Vết với `"aababbab"`:

```mermaid
flowchart LR
    S["best 0, bSeen 0"] --> A1["a: min(1, 0) = 0"]
    A1 --> A2["a: 0"]
    A2 --> B1["b: bSeen 1"]
    B1 --> A3["a: min(1, 1) = 1"]
    A3 --> B2["b: bSeen 2"]
    B2 --> B3["b: bSeen 3"]
    B3 --> A4["a: min(2, 3) = 2"]
    A4 --> B4["b: bSeen 4"]
    B4 --> R(["Đáp án: 2"])
```

### Các bước giải

1. Khởi tạo `bSeen = 0`, `best = 0`.
2. Duyệt từng ký tự: nếu là `b` thì tăng `bSeen`; nếu là `a` thì `best = min(best + 1, bSeen)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "biến chuỗi thành dạng đơn điệu" có hai cách nhìn tương đương: **chọn điểm cắt với đếm tiền tố**, hoặc **DP một lượt** với hai lựa chọn khi gặp xung đột.
- Nhiều DP trên chuỗi chỉ cần vài biến, không cần cả bảng.
- Cách nhìn khác: số ký tự giữ lại nhiều nhất là độ dài dãy con không giảm dài nhất; số cần xóa là phần còn lại.

### Bài nâng cao gợi ý

- [926. Flip String to Monotone Increasing](10-quy-hoach-dong.md#p0926): gần như cùng bài, lật bit thay vì xóa, cùng công thức DP.
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525): luyện kỹ thuật thử mọi điểm cắt với thông tin tiền tố và hậu tố.
- [2222. Number of Ways to Select Buildings](10-quy-hoach-dong.md#p2222): đếm mẫu `010`/`101` bằng đếm tiền tố, cùng tinh thần duyệt một lượt.

### Bài liên quan (cùng tag)

- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, Stack, String)
- [488. Zuma Game](14-do-thi-bfs-dfs.md#p0488) (Dynamic Programming, Stack, String)
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Dynamic Programming, Stack, String)
- [1896. Minimum Cost to Change the Final Value of Expression](07-ngan-xep.md#p1896) (Dynamic Programming, Stack, String)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Dynamic Programming, Stack, String)
- [2645. Minimum Additions to Make Valid String](10-quy-hoach-dong.md#p2645) (Dynamic Programming, Stack, String)

---

## <a id="p1663"></a>1663. Smallest String With A Given Numeric Value

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/) · [Lời giải 4 ngôn ngữ](../../medium/1663-smallest-string-with-a-given-numeric-value/)

### Bài toán hỏi gì

Mỗi chữ cái thường có giá trị từ 1 (`a`) đến 26 (`z`). Dựng chuỗi dài đúng `n` có tổng giá trị đúng bằng `k` và nhỏ nhất theo thứ tự từ điển.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getSmallestString(n: int, k: int) → string`

```text
n = 3, k = 27
→ "aay"

n = 5, k = 73
→ "aaszz"

n = 1, k = 1
→ "a"
```

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi độ dài n, quá nhiều. Hoặc quay lui từ trái sang phải với cắt tỉa: khả thi nhưng rườm rà.
- **Thứ tự từ điển ưu tiên vị trí đầu:** chuỗi nhỏ nhất là chuỗi có ký tự đầu nhỏ nhất có thể, rồi ký tự thứ hai nhỏ nhất có thể, v.v. Đây là tín hiệu của **tham lam từ trái sang phải**.
- **Ký tự ở vị trí i nhỏ nhất được là bao nhiêu?** Phần còn lại `n - i - 1` vị trí gánh tối đa `26 · (n - i - 1)`. Vậy ký tự ở i phải ít nhất là `k_còn - 26 · (n - i - 1)`, và ít nhất là 1.
- **Nhìn ngược lại cho đơn giản:** "làm đầu nhỏ nhất" tương đương với "dồn hết giá trị về **cuối**". Bắt đầu với n chữ `a` (dùng n đơn vị), phần dư `k - n` đổ dần từ phải sang trái, mỗi ô nhận tối đa 25 (để thành `z`). Kết quả có dạng: một dãy `a`, tối đa một chữ "lưng chừng", rồi một dãy `z`.

### Kiến thức cần có trước

- Thứ tự từ điển của chuỗi.
- Tư duy tham lam: chứng minh lựa chọn cục bộ tốt nhất không làm hỏng phần còn lại.
- Chuyển đổi ký tự và số (`'a' + d`).

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, `k = 73`: khởi đầu `aaaaa`, còn dư 68.

```mermaid
flowchart LR
    A["aaaaa<br/>dư 68"] --> B["ô 4 +25 → z<br/>aaaaz, dư 43"]
    B --> C["ô 3 +25 → z<br/>aaazz, dư 18"]
    C --> D["ô 2 +18 → s<br/>aaszz, dư 0"]
    D --> R(["aaszz"])
```

Vì sao tham lam đúng:

```mermaid
flowchart TD
    Q{"muốn ký tự đầu nhỏ nhất"} --> P["phần sau phải gánh nhiều nhất có thể"]
    P --> Z["mỗi ô cuối nhận tối đa 25 thêm<br/>(thành z)"]
    Z --> R["chữ đầu tiên không phải a<br/>chỉ nhận phần dư cuối cùng"]
```

### Các bước giải

1. Tạo mảng n ký tự `a`, đặt `k = k - n`.
2. Duyệt `i` từ `n - 1` về 0 khi `k > 0`: `add = min(25, k)`, đặt ký tự tại i là `'a' + add`, trừ `k` đi `add`.
3. Ghép mảng thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho kết quả.

### Sau bài này bạn nên biết

- Bài "nhỏ nhất theo từ điển với tổng cố định" thường giải bằng tham lam: **làm đầu nhỏ ⇔ đẩy giá trị về cuối**.
- Kỹ thuật "cho mỗi ô giá trị tối thiểu trước, rồi phân phần dư" giúp tránh xử lý biên lằng nhằng.
- Không nối chuỗi trong vòng lặp ở các ngôn ngữ có chuỗi bất biến; dùng mảng ký tự rồi ghép một lần.

### Bài nâng cao gợi ý

- [402. Remove K Digits](07-ngan-xep.md#p0402): tạo số nhỏ nhất bằng tham lam với ngăn xếp đơn điệu.
- [738. Monotone Increasing Digits](05-toan-va-bit.md#p0738): tham lam trên chữ số, sửa từ phải sang trái.
- [984. String Without AAA or BBB](04-xu-ly-chuoi.md#p0984): dựng chuỗi tham lam với ràng buộc, cần chọn thứ tự đặt ký tự khéo.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](04-xu-ly-chuoi.md#p0420) (Greedy, String)

---

## <a id="p1665"></a>1665. Minimum Initial Energy to Finish Tasks

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/) · [Lời giải 4 ngôn ngữ](../../hard/1665-minimum-initial-energy-to-finish-tasks/)

### Bài toán hỏi gì

Mỗi nhiệm vụ tiêu tốn `actual` năng lượng, nhưng chỉ được bắt đầu khi đang có ít nhất `minimum` năng lượng. Được tự chọn thứ tự làm. Tìm năng lượng ban đầu nhỏ nhất để hoàn thành tất cả nhiệm vụ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumEffort(tasks: int[][]) → int`

```text
tasks = [[1, 2], [2, 4], [4, 8]]
→ 8

tasks = [[1, 3], [2, 4], [10, 11], [10, 12], [8, 9]]
→ 32

tasks = [[1, 7], [2, 8], [3, 9], [4, 10], [5, 11], [6, 12]]
→ 27
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị thứ tự, O(n!). Hoặc tìm nhị phân trên năng lượng ban đầu, nhưng vẫn phải biết thứ tự nào tốt nhất để kiểm tra.
- **Phần nào cố định, phần nào phụ thuộc thứ tự?** Tổng `actual` luôn bị tiêu hết bất kể thứ tự. Thứ tự chỉ quyết định cần thêm bao nhiêu "đệm" để vượt qua các ngưỡng `minimum`.
- **Đặt tên cho đại lượng then chốt:** `slack = minimum - actual` là năng lượng **phải còn lại** ngay sau khi làm xong nhiệm vụ đó (nếu bắt đầu đúng bằng ngưỡng). Nhiệm vụ có slack lớn đòi hỏi còn dư nhiều, nên làm **sớm**, khi năng lượng còn dồi dào.
- **Lập luận đổi chỗ (exchange argument):** xét hai nhiệm vụ kề nhau A rồi B. Nếu slack của B lớn hơn của A, đổi thành B rồi A không bao giờ cần nhiều năng lượng ban đầu hơn. Lặp lại, thứ tự tối ưu là slack **giảm dần**. Đây là cách chứng minh chuẩn cho các bài tham lam "sắp xếp theo khóa".
- **Tính đáp án theo chiều ngược:** đi từ nhiệm vụ làm **cuối cùng** ngược về đầu. Gọi `need` là năng lượng cần để làm xong phần đuôi. Trước một nhiệm vụ, ta cần đủ `need + actual` (làm nó xong vẫn còn `need`) và ít nhất `minimum` để được bắt đầu: `need = max(need + actual, minimum)`. Duyệt ngược thứ tự slack giảm dần chính là duyệt slack **tăng dần**.

### Kiến thức cần có trước

- Sắp xếp với khóa tùy chỉnh.
- Tham lam và kỹ thuật chứng minh bằng đổi chỗ hai phần tử kề nhau (ví dụ [179. Largest Number](#p0179), sắp xếp theo phép so sánh ghép chuỗi).
- Suy luận ngược từ cuối về đầu.

### Ý tưởng và sơ đồ

Ví dụ `tasks = [[1,2], [2,4], [4,8]]` (dạng [actual, minimum]); slack lần lượt là 1, 2, 4. Duyệt theo slack tăng dần (tức từ nhiệm vụ làm cuối cùng):

```mermaid
flowchart LR
    S["need = 0"] --> A["[1,2]: max(0+1, 2) = 2"]
    A --> B["[2,4]: max(2+2, 4) = 4"]
    B --> C["[4,8]: max(4+4, 8) = 8"]
    C --> R(["đáp án 8"])
```

Thứ tự thực hiện thật là [4,8] → [2,4] → [1,2]: bắt đầu 8, còn 4, còn 2, còn 1. Mọi ngưỡng đều được thỏa.

Lập luận đổi chỗ cho hai nhiệm vụ kề nhau:

```mermaid
flowchart TD
    P["hai nhiệm vụ kề nhau A rồi B"] --> Q{"slack(B) > slack(A)?"}
    Q -- "Có" --> SW["đổi thành B rồi A<br/>năng lượng cần không tăng"]
    Q -- "Không" --> K["giữ nguyên"]
    SW --> F(["thứ tự tối ưu: slack giảm dần"])
    K --> F
```

### Các bước giải

1. Sắp xếp nhiệm vụ theo `minimum - actual` **tăng dần** (ngược với thứ tự thực hiện).
2. `need = 0`.
3. Với mỗi nhiệm vụ theo thứ tự đó: `need = max(need + actual, minimum)`.
4. Trả về `need`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(log n) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Bài "chọn thứ tự tối ưu" thường có lời giải tham lam **sắp xếp theo một khóa**; tìm khóa bằng cách so sánh hai phần tử kề nhau (exchange argument).
- **Suy luận ngược** từ cuối giúp biến ràng buộc "trước khi làm phải có ≥ minimum" thành một công thức `max` gọn gàng.
- Dễ nhầm khóa sắp xếp: sắp theo `minimum` hoặc theo `actual` riêng lẻ đều sai; phải là hiệu `minimum - actual`.
- Tổng năng lượng có thể tới khoảng 10^9, vẫn vừa số nguyên 32 bit, nhưng hãy luôn ước lượng biên trước khi chọn kiểu.

### Bài nâng cao gợi ý

- [179. Largest Number](#p0179): sắp xếp theo khóa so sánh tự định nghĩa, chứng minh bằng đổi chỗ.
- [630. Course Schedule III](#p0630): chọn và sắp thứ tự công việc có hạn chót, tham lam kết hợp đống.
- [1029. Two City Scheduling](#p1029): tham lam sắp theo hiệu chi phí, cùng tinh thần "khóa là một hiệu".

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p1686"></a>1686. Stone Game VI

**Độ khó:** Trung bình · **Tag:** Array, Math, Greedy, Minimax, Sorting, Heap (Priority Queue), Game Theory, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/stone-game-vi/) · [Lời giải 4 ngôn ngữ](../../medium/1686-stone-game-vi/)

### Bài toán hỏi gì

Alice và Bob lần lượt nhặt một viên đá bất kỳ còn lại, Alice đi trước. Mỗi viên có giá trị khác nhau với mỗi người. Cả hai chơi tối ưu; trả về 1 nếu Alice được nhiều điểm hơn, -1 nếu Bob hơn, 0 nếu hòa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `stoneGameVI(aliceValues: int[], bobValues: int[]) → int`

```text
aliceValues = [1, 3], bobValues = [2, 1]
→ 1

aliceValues = [1, 2], bobValues = [3, 1]
→ 0

aliceValues = [2, 4, 3], bobValues = [1, 6, 7]
→ -1
```

### Cách nghĩ

- **Ngây thơ:** minimax trên mọi tập đá còn lại: 2ⁿ trạng thái, bất khả thi với n = 10⁵.
- **Tham lam sai lầm:** "mỗi người lấy viên mình thấy giá trị nhất". Phản ví dụ: `a = [1, 2]`, `b = [3, 1]`. Alice lấy viên 2 điểm, Bob lấy viên 3 điểm, Bob thắng. Nếu Alice lấy viên 1 điểm (thứ Bob rất muốn), kết quả hòa.
- **Câu hỏi then chốt:** một viên đá thực sự "đáng giá" bao nhiêu đối với người lấy nó? Xét **hiệu điểm** Alice trừ Bob. Nếu Alice lấy viên `i`, hiệu tăng `a[i]`; nếu viên đó rơi vào tay Bob, hiệu giảm `b[i]`. Chênh lệch giữa hai kịch bản là `a[i] + b[i]`. Lấy một viên vừa **được** giá trị của mình vừa **tước** giá trị của đối thủ.
- Vì vậy cả hai người đều nên lấy viên có `a + b` lớn nhất còn lại. Lập luận trao đổi: nếu ai đó lấy viên `j` thay vì viên `i` có `a[i] + b[i] > a[j] + b[j]`, đổi lại lựa chọn không làm họ thiệt.
- Bài toán trò chơi biến thành: **sắp xếp theo `a + b` giảm dần, chia xen kẽ**.

### Kiến thức cần có trước

- Sắp xếp với khóa tùy chỉnh.
- Khái niệm trò chơi tổng bằng không và hiệu điểm.
- Lập luận trao đổi (exchange argument) để chứng minh tham lam.

### Ý tưởng và sơ đồ

Ví dụ `a = [2, 4, 3]`, `b = [1, 6, 7]`: tổng `a + b` = `[3, 10, 10]`.

```mermaid
flowchart LR
    S["Thứ tự theo a + b giảm dần:<br/>đá 1 (10), đá 2 (10), đá 0 (3)"] --> T1["Lượt Alice: đá 1<br/>hiệu = +4"]
    T1 --> T2["Lượt Bob: đá 2<br/>hiệu = 4 - 7 = -3"]
    T2 --> T3["Lượt Alice: đá 0<br/>hiệu = -3 + 2 = -1"]
    T3 --> R(["Hiệu âm, trả về -1"])
```

Vì sao `a + b` là thước đo đúng:

```mermaid
flowchart TD
    V["Viên đá i"] --> A1["Alice lấy:<br/>hiệu += a[i]"]
    V --> B1["Bob lấy:<br/>hiệu -= b[i]"]
    A1 --> D["Chênh lệch giữa hai kịch bản<br/>= a[i] + b[i]"]
    B1 --> D
    D --> G(["Ai cũng giành viên có a + b lớn nhất"])
```

### Các bước giải

1. Tạo mảng chỉ số, sắp xếp theo `a[i] + b[i]` giảm dần.
2. Duyệt theo thứ tự đó: lượt chẵn cộng `a[i]` vào hiệu, lượt lẻ trừ `b[i]`.
3. Trả về dấu của hiệu (1, 0 hoặc -1).

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp.
- **Bộ nhớ:** O(n) cho mảng chỉ số.

### Sau bài này bạn nên biết

- Trong trò chơi tổng bằng không, hãy nghĩ theo **hiệu điểm**: mỗi nước đi được đánh giá bằng mức nó làm thay đổi hiệu, gồm cả phần "tước của đối thủ".
- Tham lam theo giá trị của riêng mình thường sai; tham lam theo **giá trị kép** `a + b` mới đúng. Luôn thử phản ví dụ nhỏ trước khi tin vào một tham lam.
- Khi cách chọn không phụ thuộc vị trí (lấy viên nào cũng được), bài trò chơi thường sụp về sắp xếp. Khi chỉ được lấy ở hai đầu (như [877. Stone Game](10-quy-hoach-dong.md#p0877)), lại cần quy hoạch động theo đoạn.

### Bài nâng cao gợi ý

- [877. Stone Game](10-quy-hoach-dong.md#p0877): chỉ được lấy đá ở hai đầu, cần quy hoạch động theo đoạn.
- [1690. Stone Game VII](10-quy-hoach-dong.md#p1690): hiệu điểm tối ưu với quy hoạch động theo đoạn và tổng tiền tố.
- [1406. Stone Game III](10-quy-hoach-dong.md#p1406): lấy 1 đến 3 viên từ đầu hàng, quy hoạch động trên hiệu điểm.
- [1561. Maximum Number of Coins You Can Get](#p1561): thêm một bài tham lam sau khi sắp xếp, chia phần theo lượt.

### Bài liên quan (cùng tag)

- [2029. Stone Game IX](05-toan-va-bit.md#p2029) (Array, Game Theory, Greedy, Math, Minimax, Zero-Sum Game)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Array, Game Theory, Math, Minimax, Zero-Sum Game)
- [877. Stone Game](10-quy-hoach-dong.md#p0877) (Array, Game Theory, Math, Minimax, Zero-Sum Game)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Game Theory, Math, Minimax, Zero-Sum Game)
- [1406. Stone Game III](10-quy-hoach-dong.md#p1406) (Array, Game Theory, Math, Minimax, Zero-Sum Game)
- [1561. Maximum Number of Coins You Can Get](#p1561) (Array, Game Theory, Greedy, Math, Sorting)

---

## <a id="p1701"></a>1701. Average Waiting Time

**Độ khó:** Trung bình · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/average-waiting-time/) · [Lời giải 4 ngôn ngữ](../../medium/1701-average-waiting-time/)

### Bài toán hỏi gì

Một đầu bếp nấu lần lượt từng đơn theo đúng thứ tự khách đến, mỗi lúc chỉ nấu một món. Mỗi khách có thời điểm đến và thời gian nấu món của họ; thời gian chờ của khách tính từ lúc đến tới lúc nhận món. Hãy tính thời gian chờ trung bình của tất cả khách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `averageWaitingTime(customers: int[][]) → float`

```text
customers = [[1, 2], [2, 5], [4, 3]]
→ 5.0

customers = [[5, 2], [5, 4], [10, 3], [20, 1]]
→ 3.25

customers = [[1, 1]]
→ 1.0
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng giây trên trục thời gian, hoặc với mỗi khách đi tính lại xem các khách trước kết thúc lúc nào. Cách thứ hai dễ thành O(n²), cách thứ nhất phụ thuộc vào độ lớn thời gian chứ không phải số khách.
- **Câu hỏi then chốt:** để biết khách thứ `i` nhận món lúc nào, ta cần nhớ gì về *toàn bộ quá khứ*? Câu trả lời: chỉ **một con số**, thời điểm đầu bếp rảnh tay. Mọi chi tiết khác của các khách trước đều không còn ảnh hưởng.
- Khi có con số đó, món của khách `i` bắt đầu lúc `max(rảnh, đến)`: hoặc đầu bếp đang ngồi chơi chờ khách, hoặc khách phải xếp hàng chờ đầu bếp. Món xong sau thêm `prep`, và đó cũng là thời điểm rảnh mới.
- Đây là bài **mô phỏng với trạng thái tối giản**: xác định trạng thái nhỏ nhất đủ để đi tiếp, rồi cập nhật nó trong một lượt.

### Kiến thức cần có trước

- Duyệt mảng một lượt và cộng dồn.
- Hàm `max` để gộp hai điều kiện "phải chờ ai".
- Ý thức về tràn số: tổng thời gian chờ có thể vượt 2^31 (trong C# dùng `long`).

### Ý tưởng và sơ đồ

Biến `clock` là lúc đầu bếp rảnh. Với mỗi khách `(đến, nấu)`:

```mermaid
flowchart TD
    A["Khách tiếp theo (đến, nấu)"] --> Q{"clock < đến?"}
    Q -- "Có: bếp đang rảnh" --> B["Bắt đầu = đến"]
    Q -- "Không: khách phải xếp hàng" --> C["Bắt đầu = clock"]
    B --> D["clock = bắt đầu + nấu"]
    C --> D
    D --> E["chờ += clock - đến"]
    E --> A
```

Lần theo ví dụ ba khách `[1,2], [2,5], [4,3]`:

```mermaid
flowchart LR
    S["clock = 0"] --> K1["Khách 1 đến lúc 1<br/>bắt đầu 1, xong 3<br/>chờ 2"]
    K1 --> K2["Khách 2 đến lúc 2<br/>bắt đầu 3, xong 8<br/>chờ 6"]
    K2 --> K3["Khách 3 đến lúc 4<br/>bắt đầu 8, xong 11<br/>chờ 7"]
    K3 --> R(["Tổng 15, trung bình 5"])
```

Chú ý thời gian chờ gồm **cả lúc nấu món của chính mình**, nên luôn ít nhất bằng `nấu`.

### Các bước giải

1. Đặt `clock = 0`, `tổng = 0`.
2. Với mỗi khách `(đến, nấu)` theo thứ tự: `clock = max(clock, đến) + nấu`, rồi cộng `clock - đến` vào `tổng`.
3. Trả về `tổng / n` dưới dạng số thực.

### Độ phức tạp

- **Thời gian:** O(n), mỗi khách xử lý đúng một lần.
- **Bộ nhớ:** O(1), chỉ giữ hai biến.

### Sau bài này bạn nên biết

- Với bài mô phỏng, hãy hỏi "**trạng thái nhỏ nhất** cần mang theo là gì?". Ở đây chỉ là một thời điểm, nên lời giải gọn và nhanh.
- Mẫu `bắt đầu = max(lúc tài nguyên rảnh, lúc yêu cầu đến)` xuất hiện trong rất nhiều bài lập lịch (CPU, máy chủ, phòng họp).
- Cẩn thận tràn số khi cộng dồn nhiều giá trị lớn, và nhớ chia ra số thực (trong C#, ép kiểu trước khi chia).

### Bài nâng cao gợi ý

- [1834. Single-Threaded CPU](17-sap-xep-heap-chia-de-tri.md#p1834): vẫn một bộ xử lý, nhưng được chọn việc ngắn nhất trong số việc đã đến, cần thêm hàng đợi ưu tiên.
- [1882. Process Tasks Using Servers](17-sap-xep-heap-chia-de-tri.md#p1882): nhiều "đầu bếp" cùng lúc, mỗi lúc phải chọn máy chủ rảnh phù hợp bằng hai heap.
- [2402. Meeting Rooms III](17-sap-xep-heap-chia-de-tri.md#p2402): lập lịch nhiều phòng, cuộc họp phải dời khi hết phòng; cùng ý "bắt đầu = max(rảnh, đến)".
- [621. Task Scheduler](#p0621): một bộ xử lý với thời gian nghỉ bắt buộc giữa các việc giống nhau.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Simulation)
- [495. Teemo Attacking](12-ma-tran-khoang-mo-phong.md#p0495) (Array, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Simulation)

---

## <a id="p1710"></a>1710. Maximum Units on a Truck

**Độ khó:** Dễ · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-units-on-a-truck/) · [Lời giải 4 ngôn ngữ](../../easy/1710-maximum-units-on-a-truck/)

### Bài toán hỏi gì

Có nhiều loại hộp, mỗi loại cho biết số hộp hiện có và số đơn vị hàng trong mỗi hộp. Xe tải chở được tối đa một số hộp nhất định. Hỏi xe chở được nhiều nhất bao nhiêu đơn vị hàng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumUnits(boxTypes: int[][], truckSize: int) → int`

```text
boxTypes = [[1, 3], [2, 2], [3, 1]], truckSize = 4
→ 8

boxTypes = [[5, 10], [2, 5], [4, 7], [3, 9]], truckSize = 10
→ 91

boxTypes = [[1, 1]], truckSize = 1
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn số hộp từ mỗi loại, giống bài cái túi (knapsack): quá nhiều tổ hợp.
- **Quan sát then chốt:** mọi hộp đều chiếm **đúng một chỗ** trên xe, bất kể loại nào. Vậy mỗi chỗ trống đáng giá đúng bằng số đơn vị của hộp đặt vào đó. Không có sự đánh đổi "hộp to nhưng nặng" như knapsack thật.
- Khi mọi vật cùng trọng lượng, tham lam là tối ưu: luôn lấp chỗ trống bằng hộp **nhiều đơn vị nhất** còn lại. Nếu một phương án tối ưu dùng hộp kém hơn trong khi còn hộp tốt hơn, đổi hai hộp cho nhau chỉ làm tổng tăng hoặc giữ nguyên (lập luận trao đổi).
- Vì vậy: sắp xếp các loại theo số đơn vị mỗi hộp giảm dần, lấy lần lượt cho tới khi đầy xe.

### Kiến thức cần có trước

- Sắp xếp mảng theo một khóa (ở đây là phần tử thứ hai của mỗi cặp).
- Tư duy tham lam và lập luận trao đổi (exchange argument).

### Ý tưởng và sơ đồ

Ví dụ: các loại `[số hộp, đơn vị] = [5,10], [2,5], [4,7], [3,9]`, xe chở 10 hộp. Sau khi sắp xếp: `[5,10], [3,9], [4,7], [2,5]`.

```mermaid
flowchart LR
    A["Lấy 5 hộp loại 10<br/>+50, còn 5 chỗ"] --> B["Lấy 3 hộp loại 9<br/>+27, còn 2 chỗ"]
    B --> C["Lấy 2 hộp loại 7<br/>+14, còn 0 chỗ"]
    C --> R(["Tổng 91"])
```

Vòng lặp tham lam:

```mermaid
flowchart TD
    S["Sắp xếp theo đơn vị/hộp giảm dần"] --> L{"Còn loại hộp và còn chỗ?"}
    L -- "Có" --> T["take = min(số hộp, chỗ còn lại)<br/>tổng += take × đơn vị"]
    T --> L
    L -- "Không" --> R(["Trả về tổng"])
```

### Các bước giải

1. Sắp xếp các loại hộp theo số đơn vị mỗi hộp, lớn trước.
2. Với từng loại, lấy `min(số hộp, chỗ còn lại)` hộp, cộng số đơn vị tương ứng.
3. Dừng khi xe đầy hoặc hết hộp; trả về tổng.

### Độ phức tạp

- **Thời gian:** O(m log m) cho việc sắp xếp `m` loại hộp.
- **Bộ nhớ:** O(m) cho bản sao đã sắp xếp (O(1) thêm nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Nhận ra khi nào "cái túi" thực ra **không phải** cái túi: nếu mọi vật cùng trọng lượng (hoặc được cắt nhỏ tùy ý), tham lam theo giá trị là đủ.
- Có thể thay sắp xếp bằng **đếm** (counting sort) vì số đơn vị mỗi hộp nhỏ, đưa về O(m + giá trị lớn nhất).

### Bài nâng cao gợi ý

- [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam sau khi sắp xếp, ghép hai danh sách.
- [1833. Maximum Ice Cream Bars](#p1833): cùng mẫu "lấy rẻ nhất trước", có thể dùng counting sort.
- [1029. Two City Scheduling](#p1029): tham lam theo một khóa sắp xếp khéo hơn (chênh lệch chi phí).
- [2279. Maximum Bags With Full Capacity of Rocks](#p2279): sắp xếp theo phần còn thiếu rồi lấp dần.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p1753"></a>1753. Maximum Score From Removing Stones

**Độ khó:** Trung bình · **Tag:** Math, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-from-removing-stones/) · [Lời giải 4 ngôn ngữ](../../medium/1753-maximum-score-from-removing-stones/)

### Bài toán hỏi gì

Có ba đống sỏi. Mỗi lượt, lấy một viên từ **hai đống khác nhau** (đều còn sỏi) và được một điểm. Trò chơi dừng khi còn ít hơn hai đống có sỏi. Hỏi điểm tối đa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumScore(a: int, b: int, c: int) → int`

```text
a = 2, b = 4, c = 6
→ 6

a = 4, b = 4, c = 6
→ 7

a = 1, b = 8, c = 8
→ 8
```

### Cách nghĩ

- **Mô phỏng tham lam:** mỗi lượt lấy từ hai đống lớn nhất (dùng heap). Cách này đúng, nhưng với mỗi đống tới 10^5 viên thì phải mô phỏng tới 1,5·10^5 lượt; chấp nhận được, nhưng ta có thể làm tốt hơn bằng cách hỏi: *điểm tối đa bị chặn bởi điều gì?*
- **Chặn thứ nhất:** mỗi lượt tiêu đúng 2 viên, nên điểm không thể vượt `tổng / 2`.
- **Chặn thứ hai:** sắp `x ≤ y ≤ z`. Mỗi lượt có ít nhất một viên **không** đến từ `z`, nên số lượt không thể vượt `x + y`.
- Vậy đáp án ≤ `min(x + y, (x + y + z) / 2)`. Câu hỏi còn lại: có luôn đạt được chặn này không?
  - Nếu `z ≥ x + y`: ghép mỗi viên của `x` và `y` với một viên của `z`, được đúng `x + y` lượt.
  - Nếu `z < x + y`: luôn lấy từ hai đống lớn nhất thì các đống được "san bằng" dần, cuối cùng còn lại nhiều nhất 1 viên, tức là đạt `tổng / 2` làm tròn xuống.
- Hai chặn trùng nhau ở `z = x + y`, nên công thức gọn là: `z ≥ x + y` thì `x + y`, ngược lại `(x + y + z) // 2`.

### Kiến thức cần có trước

- Lập luận bằng **chặn trên** rồi chỉ ra cách đạt được chặn đó.
- Hàng đợi ưu tiên (heap), nếu muốn kiểm chứng bằng mô phỏng.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Sắp xếp: x <= y <= z"] --> Q{"z >= x + y?"}
    Q -- "Có: đống lớn áp đảo" --> A(["Đáp án x + y<br/>mỗi lượt đều dùng z"])
    Q -- "Không: các đống cân bằng được" --> B(["Đáp án (x + y + z) // 2<br/>cuối cùng dư tối đa 1 viên"])
```

Ví dụ `(4, 4, 6)`: `6 < 8` nên đáp án là `14 // 2 = 7`. Mô phỏng "lấy từ hai đống lớn nhất" cho thấy điều đó:

```mermaid
flowchart LR
    A["(4, 4, 6)"] --> B["(4, 3, 5)"] --> C["(3, 3, 4)"] --> D["(3, 2, 3)"] --> E["(2, 2, 2)"] --> F["(2, 1, 1)"] --> G["(1, 1, 0)"] --> H["(0, 0, 0)"]
    H --> R(["7 lượt, không dư viên nào"])
```

Ví dụ `(1, 8, 8)`: `8 < 9` nên đáp án `17 // 2 = 8`, dư đúng một viên.

### Các bước giải

1. Sắp ba số thành `x ≤ y ≤ z`.
2. Nếu `z ≥ x + y`, trả về `x + y`.
3. Ngược lại trả về `(x + y + z) // 2`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"phần tử lớn nhất áp đảo phần còn lại"**: nếu phần tử lớn nhất không vượt tổng các phần tử khác thì có thể ghép cặp gần như hoàn hảo; nếu vượt thì nó là nút thắt.
- Khi lời giải tham lam có vẻ đúng, hãy tìm **chặn trên** rồi chứng minh tham lam đạt chặn: vừa nhanh hơn vừa chắc chắn hơn.
- Mô phỏng bằng heap là cách kiểm tra công thức trên dữ liệu nhỏ.

### Bài nâng cao gợi ý

- [1953. Maximum Number of Weeks for Which You Can Work](#p1953): cùng mẫu "phần tử lớn nhất so với tổng phần còn lại" cho nhiều đống.
- [767. Reorganize String](#p0767): sắp xếp lại để không có hai ký tự kề nhau giống nhau, điều kiện là ký tự nhiều nhất không áp đảo.
- [621. Task Scheduler](#p0621): số khe trống phụ thuộc vào tác vụ xuất hiện nhiều nhất.

### Bài liên quan (cùng tag)

- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Greedy, Heap (Priority Queue), Math)
- [1686. Stone Game VI](#p1686) (Greedy, Heap (Priority Queue), Math)
- [3296. Minimum Number of Seconds to Make Mountain Height Zero](08-tim-kiem-nhi-phan.md#p3296) (Greedy, Heap (Priority Queue), Math)
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264) (Heap (Priority Queue), Math)
- [420. Strong Password Checker](04-xu-ly-chuoi.md#p0420) (Greedy, Heap (Priority Queue))
- [502. IPO](#p0502) (Greedy, Heap (Priority Queue))

---

## <a id="p1775"></a>1775. Equal Sum Arrays With Minimum Number of Operations

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/equal-sum-arrays-with-minimum-number-of-operations/) · [Lời giải 4 ngôn ngữ](../../medium/1775-equal-sum-arrays-with-minimum-number-of-operations/)

### Bài toán hỏi gì

Hai mảng chỉ chứa các giá trị từ 1 đến 6. Mỗi thao tác đổi một phần tử bất kỳ (ở mảng nào cũng được) thành một giá trị bất kỳ từ 1 đến 6. Tìm số thao tác ít nhất để tổng hai mảng bằng nhau, hoặc -1 nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums1: int[], nums2: int[]) → int`

```text
nums1 = [1, 2, 3, 4, 5, 6], nums2 = [1, 1, 2, 2, 2, 2]
→ 3

nums1 = [1, 1, 1, 1, 1, 1, 1], nums2 = [6]
→ -1

nums1 = [6, 6], nums2 = [1]
→ 3
```

### Cách nghĩ

- **Ngây thơ:** thử đổi từng phần tử, BFS trên trạng thái... quá lớn. Cần hiểu bản chất của một thao tác.
- **Chỉ có khoảng chênh lệch là quan trọng.** Gọi mảng có tổng nhỏ là "phía thấp", `diff` là hiệu hai tổng. Mỗi thao tác hữu ích hoặc **nâng** một phần tử phía thấp, hoặc **hạ** một phần tử phía cao.
- **Mỗi phần tử mang một "mức thu hẹp tối đa":** phần tử `x` phía thấp đổi thành 6 thu hẹp được `6 − x`; phần tử `y` phía cao đổi thành 1 thu hẹp được `y − 1`. Mỗi mức nằm trong 0..5, và ta có thể dùng ít hơn mức tối đa (đổi thành giá trị trung gian), nên **vượt quá không bao giờ là vấn đề**.
- **Câu hỏi then chốt:** muốn ít thao tác nhất để tổng các mức đạt `diff`? Rõ ràng là **lấy mức lớn trước** (tham lam). Lập luận trao đổi: nếu phương án tối ưu dùng mức nhỏ trong khi còn mức lớn chưa dùng, thay vào không làm tăng số thao tác.
- **Không cần sắp xếp:** mức chỉ có 6 giá trị, nên đếm số phần tử theo từng mức (counting) rồi đi từ 5 xuống 1.
- **Khi nào vô vọng?** Khi một mảng dài gấp hơn 6 lần mảng kia: tổng nhỏ nhất của mảng dài (toàn 1) vẫn lớn hơn tổng lớn nhất của mảng ngắn (toàn 6).

### Kiến thức cần có trước

- Tham lam và lập luận trao đổi (exchange argument).
- Đếm bằng mảng tần suất thay cho sắp xếp khi miền giá trị nhỏ.
- Phép chia làm tròn lên: `ceil(a / b) = (a + b − 1) / b`.

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [1,2,3,4,5,6]` (tổng 21), `nums2 = [1,1,2,2,2,2]` (tổng 10). Phía thấp là `nums2`, `diff = 11`.

```mermaid
flowchart LR
    A["Phía thấp [1,1,2,2,2,2]<br/>mức 6−x: 5,5,4,4,4,4"] --> C["Bảng đếm mức<br/>5:3 4:4 3:1 2:1 1:1 0:1"]
    B["Phía cao [1,2,3,4,5,6]<br/>mức y−1: 0,1,2,3,4,5"] --> C
    C --> D["Lấy mức 5: cần ceil(11/5) = 3,<br/>có 3 → dùng 3, diff = 11 − 15 ≤ 0"]
    D --> R(["Đáp án 3"])
```

Vòng tham lam tổng quát:

```mermaid
flowchart TD
    S["g = 5"] --> Q{"diff ≤ 0 hoặc g = 0?"}
    Q -- "Có" --> E(["Trả về ops"])
    Q -- "Không" --> T["take = min(cnt[g], ceil(diff / g))<br/>ops += take; diff −= take·g"]
    T --> G["g = g − 1"] --> Q
```

### Các bước giải

1. Nếu `6·len(a) < len(b)` (theo một trong hai chiều) thì trả về -1.
2. Đổi chỗ để `nums1` có tổng nhỏ hơn; `diff = sum2 − sum1`.
3. Đếm mức: `6 − x` cho mỗi `x` trong `nums1`, `y − 1` cho mỗi `y` trong `nums2`.
4. Với `g` từ 5 về 1: dùng `min(cnt[g], ceil(diff/g))` thao tác, giảm `diff`.
5. Khi `diff ≤ 0`, trả về số thao tác đã dùng.

### Độ phức tạp

- **Thời gian:** O(n + m): một lượt tính tổng và đếm, rồi 5 bước.
- **Bộ nhớ:** O(1), sáu bộ đếm.

### Sau bài này bạn nên biết

- Quy một thao tác phức tạp về **"đóng góp" của từng phần tử** vào mục tiêu chung, rồi tham lam theo đóng góp lớn nhất.
- Khi miền giá trị nhỏ, **counting sort / bucket** thay cho sắp xếp O(n log n).
- Kiểm tra trường hợp bất khả **trước**, bằng cận trên và cận dưới của tổng.
- Lấy một phần của mức cuối cùng là hợp lệ vì giá trị mới có thể chọn tự do, nên dùng `ceil` chứ không cần khớp chính xác.

### Bài nâng cao gợi ý

- [1785. Minimum Elements to Add to Form a Given Sum](05-toan-va-bit.md#p1785): cùng tư duy "mỗi bước thu hẹp tối đa bao nhiêu", dạng đơn giản hơn.
- [1551. Minimum Operations to Make Array Equal](05-toan-va-bit.md#p1551): cân bằng tổng bằng thao tác chuyển giá trị, cần tính công thức.
- [2541. Minimum Operations to Make Array Equal II](#p2541): thao tác tác động lên hai mảng, phải kiểm tra điều kiện khả thi trước khi đếm.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Counting, Greedy, Hash Table)
- [1054. Distant Barcodes](#p1054) (Array, Counting, Greedy, Hash Table)
- [1090. Largest Values From Labels](01-mang-va-bang-bam.md#p1090) (Array, Counting, Greedy, Hash Table)
- [1481. Least Number of Unique Integers after K Removals](01-mang-va-bang-bam.md#p1481) (Array, Counting, Greedy, Hash Table)
- [2131. Longest Palindrome by Concatenating Two Letter Words](#p2131) (Array, Counting, Greedy, Hash Table)
- [2170. Minimum Operations to Make the Array Alternating](01-mang-va-bang-bam.md#p2170) (Array, Counting, Greedy, Hash Table)

---

## <a id="p1798"></a>1798. Maximum Number of Consecutive Values You Can Make

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/) · [Lời giải 4 ngôn ngữ](../../medium/1798-maximum-number-of-consecutive-values-you-can-make/)

### Bài toán hỏi gì

Có một túi đồng xu, mỗi đồng dùng tối đa một lần. Bắt đầu từ 0, hỏi có thể tạo ra **liên tiếp** bao nhiêu giá trị `0, 1, 2, ...` (đếm cả 0) bằng tổng của một số đồng xu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getMaximumConsecutive(coins: int[]) → int`

```text
coins = [1, 3]
→ 2

coins = [1, 1, 1, 4]
→ 8

coins = [1, 4, 10, 3, 1]
→ 20
```

### Cách nghĩ

- **Ngây thơ:** tính tập mọi tổng con (giống bài cái túi) rồi tìm giá trị nhỏ nhất bị thiếu. Với 4·10^4 đồng xu, tổng có thể tới hơn 10^9: không khả thi.
- **Câu hỏi mở khóa:** giả sử đã chắc chắn tạo được mọi giá trị trong `[0, reach)`. Thêm một đồng xu `c` thì tạo được thêm những gì? Lấy mọi tổng cũ cộng thêm `c`: được cả khoảng `[c, c + reach)`.
  - Nếu `c <= reach`, khoảng mới nối liền (hoặc chồng lên) khoảng cũ, nên giờ tạo được `[0, reach + c)`.
  - Nếu `c > reach`, giá trị `reach` vẫn không tạo được: mọi đồng xu khác lớn hơn hoặc đã dùng, và các tổng nhỏ hơn đều chưa đủ.
- Để mỗi đồng xu có cơ hội tốt nhất được "nối vào", xét đồng xu từ **nhỏ đến lớn**. Khi gặp đồng xu đầu tiên lớn hơn `reach` thì mọi đồng sau còn lớn hơn nữa, nên dừng được ngay.
- Ta không cần biết **cách** tạo từng tổng, chỉ cần một bất biến về khoảng liên tục. Đó là điểm làm bài này từ quy hoạch động thành tham lam O(n log n).

### Kiến thức cần có trước

- Sắp xếp mảng.
- Lập luận bằng **bất biến** (invariant): một mệnh đề luôn đúng sau mỗi bước lặp.
- Bài [330. Patching Array](#p0330) dùng đúng bất biến này.

### Ý tưởng và sơ đồ

Ví dụ `coins = [1, 4, 10, 3, 1]`, sau khi sắp xếp là `[1, 1, 3, 4, 10]`:

```mermaid
flowchart LR
    S["reach = 1<br/>tạo được [0, 1)"] --> A["c = 1 ≤ 1<br/>reach = 2"]
    A --> B["c = 1 ≤ 2<br/>reach = 3"]
    B --> C["c = 3 ≤ 3<br/>reach = 6"]
    C --> D["c = 4 ≤ 6<br/>reach = 10"]
    D --> E["c = 10 ≤ 10<br/>reach = 20"]
    E --> R(["Tạo được 0..19: đáp án 20"])
```

Vì sao `c <= reach` là điều kiện nối liền:

```mermaid
flowchart TD
    O["Khoảng cũ: 0 ... reach - 1"] --> N["Cộng c vào mọi tổng cũ:<br/>c ... c + reach - 1"]
    N --> Q{"c <= reach?"}
    Q -- "Có: hai khoảng chạm nhau" --> M["Khoảng mới: 0 ... reach + c - 1"]
    Q -- "Không: hở ở giá trị reach" --> X(["Dừng, đáp án là reach"])
```

### Các bước giải

1. Sắp xếp đồng xu tăng dần.
2. Đặt `reach = 1` (chưa dùng đồng nào thì chỉ tạo được 0).
3. Với mỗi đồng `c`: nếu `c > reach` thì dừng; ngược lại `reach += c`.
4. Trả về `reach`, chính là số giá trị `0 .. reach - 1`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; vòng lặp sau đó O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(1) thêm nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Bất biến **"mọi giá trị trong [0, reach) đều tạo được"** là công cụ mạnh cho các bài tổng con liên tục; nó thay thế được cả một bảng DP.
- Sắp xếp tăng dần để tham lam là cách hay gặp khi phần tử nhỏ "mở đường" cho phần tử lớn.
- Kiểm tra tràn số: tổng tối đa 4·10^4 × 4·10^4 = 1.6·10^9, vẫn vừa số nguyên 32 bit có dấu.
- Đừng quên 0 cũng được tính, nên giá trị khởi đầu là 1 chứ không phải 0.

### Bài nâng cao gợi ý

- [330. Patching Array](#p0330): cùng bất biến, nhưng khi bị hở thì phải **thêm** số nhỏ nhất có thể để vá.
- [2952. Minimum Number of Coins to be Added](#p2952): phiên bản đồng xu của bài vá mảng, cùng lập luận.
- [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416): bài tổng con tổng quát, nơi bắt buộc dùng quy hoạch động.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p1827"></a>1827. Minimum Operations to Make the Array Increasing

**Độ khó:** Dễ · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-the-array-increasing/) · [Lời giải 4 ngôn ngữ](../../easy/1827-minimum-operations-to-make-the-array-increasing/)

### Bài toán hỏi gì

Mỗi thao tác cộng thêm 1 vào một phần tử của mảng. Hãy tìm số thao tác ít nhất để mảng trở thành **tăng nghiêm ngặt**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[]) → int`

```text
nums = [1, 1, 1]
→ 3

nums = [1, 5, 2, 4, 1]
→ 14

nums = [8]
→ 0
```

### Cách nghĩ

- **Chỉ được tăng, không được giảm.** Vậy phần tử đầu tiên không có lý do gì để tăng: tăng nó chỉ ép các phần tử sau phải lớn hơn nữa.
- Với mỗi phần tử tiếp theo, khi phần tử trước đã được chốt giá trị `prev`, nó phải ít nhất là `prev + 1`. Nếu nó đã lớn hơn thì giữ nguyên; nếu không thì nâng lên **đúng** `prev + 1`.
- **Vì sao tham lam đúng:** nâng nhiều hơn mức tối thiểu vừa tốn thêm thao tác ngay lúc đó, vừa làm `prev` lớn hơn, khiến các phần tử sau cũng phải nâng nhiều hơn hoặc bằng. Không có lợi ích nào bù lại. Lựa chọn "nhỏ nhất có thể" ở mỗi bước là tối ưu cho cả phần còn lại.

### Kiến thức cần có trước

- Duyệt mảng và giữ một biến trạng thái `prev`.
- Lập luận tham lam bằng "đổi chỗ": giá trị nhỏ hơn ở bước hiện tại không bao giờ làm các bước sau tệ đi.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 5, 2, 4, 1]`:

```mermaid
flowchart LR
    A["1: giữ<br/>prev = 1"] --> B["5 > 1: giữ<br/>prev = 5"]
    B --> C["2: nâng lên 6<br/>+4, prev = 6"]
    C --> D["4: nâng lên 7<br/>+3, prev = 7"]
    D --> E["1: nâng lên 8<br/>+7, prev = 8"]
    E --> R(["Tổng 14 thao tác"])
```

```mermaid
flowchart TD
    X["Xét x, đã biết prev"] --> Q{"x > prev?"}
    Q -- "Có" --> K["Giữ x, prev = x"]
    Q -- "Không" --> U["ops += prev + 1 - x<br/>prev = prev + 1"]
    K --> N["Phần tử tiếp theo"]
    U --> N
```

### Các bước giải

1. `prev = nums[0]`, `ops = 0`.
2. Với mỗi phần tử `x` sau đó: `need = max(x, prev + 1)`; cộng `need - x` vào `ops`; đặt `prev = need`.
3. Trả về `ops`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi thao tác chỉ đi một chiều (chỉ tăng), hãy chốt từng phần tử ở **giá trị nhỏ nhất hợp lệ**: đây là mẫu tham lam rất hay gặp.
- Không sửa mảng gốc cũng được: chỉ cần biến `prev` mang giá trị đã chốt.
- Phân biệt "tăng nghiêm ngặt" (`prev + 1`) với "không giảm" (`prev`): một ký tự khác nhau đổi cả đáp án.
- Tổng thao tác có thể lớn khi mảng dài và giảm dần; kiểm tra phạm vi kiểu số nếu ràng buộc lớn hơn.

### Bài nâng cao gợi ý

- [945. Minimum Increment to Make Array Unique](#p0945): được sắp xếp lại, sau đó cùng mẫu nâng lên `prev + 1`.
- [665. Non-decreasing Array](#p0665): chỉ được sửa một phần tử, phải chọn sửa phần tử nào cho khéo.
- [1846. Maximum Element After Decreasing and Rearranging](05-toan-va-bit.md#p1846): tham lam ngược lại, chỉ được giảm, chốt mỗi phần tử ở mức lớn nhất cho phép.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p1833"></a>1833. Maximum Ice Cream Bars

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Counting Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-ice-cream-bars/) · [Lời giải 4 ngôn ngữ](../../medium/1833-maximum-ice-cream-bars/)

### Bài toán hỏi gì

Có danh sách giá của các que kem và một số tiền cố định. Mỗi que mua tối đa một lần, thứ tự mua tùy ý. Hỏi mua được nhiều que nhất là bao nhiêu mà không tiêu quá số tiền.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxIceCream(costs: int[], coins: int) → int`

```text
costs = [1, 3, 2, 4, 1], coins = 7
→ 4

costs = [10, 6, 8, 7, 7, 8], coins = 5
→ 0

costs = [1, 6, 3, 1, 2, 5], coins = 20
→ 6
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con các que kem, O(2^n). Hoặc nghĩ tới quy hoạch động kiểu cái túi theo số tiền: số tiền lên tới 10^8, không khả thi.
- **Quan sát tham lam:** ta muốn tối đa **số lượng**, không quan tâm giá trị từng que. Nếu một giỏ tối ưu chứa que đắt hơn trong khi còn que rẻ hơn chưa mua, đổi que đắt lấy que rẻ: vẫn đủ tiền, số lượng không đổi. Lặp lại, ta có một giỏ tối ưu gồm đúng **k que rẻ nhất**. Vậy chỉ cần mua từ rẻ đến đắt tới khi hết tiền.
- **Sắp xếp kiểu gì?** Sắp xếp so sánh tốn O(n log n). Nhưng giá là số nguyên dương nhỏ (tối đa 10^5), nên **sắp xếp đếm** (counting sort) cho O(n + m): đếm số que ở mỗi mức giá rồi đi từ giá thấp lên.
- Với mỗi mức giá, không cần mua từng que một: lấy luôn `min(số que ở giá đó, tiền / giá)`.

### Kiến thức cần có trước

- Lập luận tham lam bằng **đổi chỗ** (exchange argument).
- Sắp xếp đếm: mảng đếm theo giá trị.
- Bài [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam sau khi sắp xếp, cùng tinh thần "phục vụ phần nhỏ trước".

### Ý tưởng và sơ đồ

Với giá `[1, 3, 2, 4, 1]`, tiền `7`. Mảng đếm: giá 1 có 2 que, giá 2 có 1, giá 3 có 1, giá 4 có 1.

```mermaid
flowchart LR
    S["tiền = 7"] --> A["giá 1: mua 2<br/>tiền = 5"]
    A --> B["giá 2: mua 1<br/>tiền = 3"]
    B --> C["giá 3: mua 1<br/>tiền = 0"]
    C --> D["giá 4 > 0: dừng"]
    D --> R(["Mua được 4 que"])
```

Vì sao luôn chọn que rẻ nhất là đúng (lập luận đổi chỗ):

```mermaid
flowchart TD
    O["Giỏ tối ưu G có que đắt x<br/>nhưng bỏ sót que rẻ y < x"] --> E["Đổi x lấy y"]
    E --> C["Tổng tiền giảm, số que giữ nguyên"]
    C --> R(["Vẫn tối ưu: luôn tồn tại giỏ tối ưu<br/>gồm các que rẻ nhất"])
```

### Các bước giải

1. Tìm giá lớn nhất `m`, tạo mảng `count[0..m]` và đếm số que theo giá.
2. Duyệt `price` từ 1 tới `m`; bỏ qua mức giá không có que.
3. Nếu `price > coins` thì dừng (mọi que sau còn đắt hơn).
4. Mua `take = min(count[price], coins / price)` que, trừ `take * price` khỏi `coins`, cộng `take` vào kết quả.
5. Trả về số que đã mua.

### Độ phức tạp

- **Thời gian:** O(n + m), với m là giá lớn nhất.
- **Bộ nhớ:** O(m) cho mảng đếm.

### Sau bài này bạn nên biết

- **Tối đa số lượng với ngân sách cố định** gần như luôn là "lấy phần tử nhỏ nhất trước"; chứng minh bằng đổi chỗ.
- Phân biệt với bài cái túi 0/1: khi mỗi món có **giá trị khác nhau**, tham lam không còn đúng, phải quy hoạch động.
- **Sắp xếp đếm** thay thế sắp xếp so sánh khi miền giá trị nhỏ, đưa O(n log n) về O(n + m).
- Mua theo lô ở mỗi mức giá (`coins / price`) thay vì từng que giúp vòng lặp gọn hơn.

### Bài nâng cao gợi ý

- [881. Boats to Save People](02-hai-con-tro.md#p0881): tham lam sau sắp xếp, kết hợp hai con trỏ.
- [1005. Maximize Sum Of Array After K Negations](#p1005): tham lam theo thứ tự giá trị, có thể giải bằng sắp xếp đếm.
- [274. H-Index](01-mang-va-bang-bam.md#p0274): một bài kinh điển khác mà sắp xếp đếm cho lời giải O(n).

### Bài liên quan (cùng tag)

- [561. Array Partition](05-toan-va-bit.md#p0561) (Array, Counting Sort, Greedy, Sorting)
- [2037. Minimum Number of Moves to Seat Everyone](01-mang-va-bang-bam.md#p2037) (Array, Counting Sort, Greedy, Sorting)
- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [274. H-Index](01-mang-va-bang-bam.md#p0274) (Array, Counting Sort, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)

---

## <a id="p1840"></a>1840. Maximum Building Height

**Độ khó:** Khó · **Tag:** Array, Math, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-building-height/) · [Lời giải 4 ngôn ngữ](../../hard/1840-maximum-building-height/)

### Bài toán hỏi gì

Có `n` tòa nhà xếp hàng ở các vị trí `1..n`. Tòa đầu tiên cao 0, chiều cao không âm, hai tòa kề nhau chênh nhau tối đa 1, và một số vị trí có **giới hạn chiều cao**. Hỏi tòa cao nhất có thể cao bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxBuilding(n: int, restrictions: int[][]) → int`

```text
n = 5, restrictions = [[2, 1], [4, 1]]
→ 2

n = 6, restrictions = []
→ 5

n = 10, restrictions = [[5, 3], [2, 5], [7, 4], [10, 3]]
→ 5
```

### Cách nghĩ

- **Ngây thơ:** tính chiều cao tối đa cho từng vị trí: `n` lên tới 10⁹, không thể duyệt từng tòa.
- **Quan sát 1:** chỉ các vị trí có giới hạn mới "đặc biệt" (tối đa 10⁵). Giữa hai giới hạn kề nhau, hình dạng tốt nhất rất đơn giản, nên ta chỉ làm việc trên danh sách giới hạn đã sắp theo vị trí.
- **Quan sát 2: giới hạn ghi trên đề chưa phải giới hạn thật.** Một giới hạn thấp ở vị trí `p` kéo theo mọi vị trí `q` khác bị chặn bởi `h_p + |p - q|` (vì mỗi bước chỉ leo được 1). Ví dụ giới hạn 0 ở vị trí 3 khiến vị trí 5 không thể cao quá 2, dù đề cho phép 10.
- Ảnh hưởng này lan theo **cả hai chiều**. Giống bài [135. Candy](#p0135), hai lượt là đủ: lượt trái sang phải lấy `min` với hàng xóm trái cộng khoảng cách, lượt phải sang trái lấy `min` với hàng xóm phải cộng khoảng cách. Sau hai lượt, hai giới hạn kề nhau luôn chênh nhau không quá khoảng cách giữa chúng.
- **Quan sát 3: đỉnh giữa hai giới hạn.** Với hai giới hạn nhất quán `a` (trái), `b` (phải) cách nhau `d`, ta leo lên từ hai đầu như một mái nhà. Hai sườn gặp nhau ở độ cao `(a + b + d) / 2` (làm tròn xuống). Đây là phép tính hình học đơn giản: tổng hai đoạn leo bằng `d` trừ phần chênh lệch.
- Thêm `(1, 0)` cho tòa đầu tiên và `(n, n - 1)` cho tòa cuối (nếu chưa có giới hạn) để không phải xử lý riêng hai đầu.

### Kiến thức cần có trước

- Sắp xếp theo khóa.
- Kỹ thuật **hai lượt trái/phải** để lan truyền ràng buộc, như [135. Candy](#p0135) hay [42. Trapping Rain Water](02-hai-con-tro.md#p0042).
- Hình học trên lưới nguyên: hai đường dốc 45° gặp nhau ở đâu.

### Ý tưởng và sơ đồ

Ví dụ `n = 10`, giới hạn `[[5,3],[2,5],[7,4],[10,3]]`. Sau khi thêm `(1,0)` và sắp xếp: vị trí `1, 2, 5, 7, 10`, giới hạn `0, 5, 3, 4, 3`.

```mermaid
flowchart LR
    A["1: 0"] --> B["2: 5 → 1<br/>vì 0 + 1"]
    B --> C["5: 3"]
    C --> D["7: 4"]
    D --> E["10: 3"]
```

Lượt trái sang phải hạ vị trí 2 xuống 1; lượt phải sang trái không đổi gì thêm. Sau đó tính đỉnh của từng khoảng:

```mermaid
flowchart TD
    P1["1 → 2: (0 + 1 + 1) / 2 = 1"] --> M["Lấy max"]
    P2["2 → 5: (1 + 3 + 3) / 2 = 3"] --> M
    P3["5 → 7: (3 + 4 + 2) / 2 = 4"] --> M
    P4["7 → 10: (4 + 3 + 3) / 2 = 5"] --> M
    M --> R(["Trả về 5"])
```

Khoảng cuối: từ độ cao 4 ở vị trí 7 leo lên 5 ở vị trí 8, rồi xuống 4, 3 ở vị trí 9, 10.

### Các bước giải

1. Thêm `(1, 0)` vào danh sách giới hạn, sắp xếp theo vị trí; nếu vị trí cuối chưa phải `n`, thêm `(n, n - 1)`.
2. Lượt trái sang phải: `h[i] = min(h[i], h[i-1] + pos[i] - pos[i-1])`.
3. Lượt phải sang trái: `h[i] = min(h[i], h[i+1] + pos[i+1] - pos[i])`.
4. Với mỗi cặp kề nhau, đỉnh là `(h[i-1] + h[i] + d) / 2`; trả về giá trị lớn nhất.

### Độ phức tạp

- **Thời gian:** O(m log m) với `m` là số giới hạn; sắp xếp chiếm phần lớn.
- **Bộ nhớ:** O(m).

### Sau bài này bạn nên biết

- Khi `n` khổng lồ nhưng số "điểm đặc biệt" ít, hãy **nén về các điểm đặc biệt** và tính bằng công thức giữa chúng.
- Ràng buộc kiểu "chênh lệch kề nhau ≤ 1" lan truyền theo hai chiều; **hai lượt** trái/phải là đủ để làm chúng nhất quán.
- Công thức đỉnh `(a + b + d) / 2` chỉ đúng khi `|a - b| ≤ d`, nên phải làm hai lượt trước.
- Tổng `a + b + d` có thể vượt 2³¹: trong C# dùng `long`.

### Bài nâng cao gợi ý

- [135. Candy](#p0135): hai lượt trái/phải để thỏa ràng buộc giữa các phần tử kề nhau.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): giới hạn từ trái và từ phải, mỗi vị trí lấy min của hai bên.
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845): hình "núi" lên rồi xuống, đếm bằng hai chiều.
- [1846. Maximum Element After Decreasing and Rearranging](05-toan-va-bit.md#p1846): phiên bản đơn giản của ràng buộc "chênh nhau tối đa 1".

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Math, Sorting)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Math, Sorting)
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462) (Array, Math, Sorting)
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539) (Array, Math, Sorting)
- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628) (Array, Math, Sorting)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Math, Sorting)

---

## <a id="p1887"></a>1887. Reduction Operations to Make the Array Elements Equal

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/) · [Lời giải 4 ngôn ngữ](../../medium/1887-reduction-operations-to-make-the-array-elements-equal/)

### Bài toán hỏi gì

Mỗi thao tác chọn một phần tử đang mang giá trị lớn nhất của mảng và hạ nó xuống giá trị phân biệt lớn nhất ngay dưới nó. Hãy đếm số thao tác cần để mọi phần tử bằng nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reductionOperations(nums: int[]) → int`

```text
nums = [5, 1, 3]
→ 3

nums = [1, 1, 1]
→ 0

nums = [1, 1, 2, 2, 3]
→ 4
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như mô tả: tìm giá trị lớn nhất, tìm giá trị kế dưới, hạ một phần tử, lặp lại. Số thao tác có thể tới hàng tỉ (n² / 2), mô phỏng từng bước là không thể.
- **Đổi góc nhìn:** thay vì theo dõi cả mảng, hãy theo dõi **một phần tử**. Mỗi thao tác hạ nó đúng **một bậc** trên "cầu thang" các giá trị phân biệt. Quá trình dừng khi mọi phần tử ở bậc thấp nhất (giá trị nhỏ nhất).
- Vậy một phần tử giá trị `v` sẽ bị hạ đúng bằng **số giá trị phân biệt nhỏ hơn `v`** lần, bất kể thứ tự thao tác.
- Đáp án = tổng, trên mọi phần tử, của số giá trị phân biệt nhỏ hơn nó.
- Sau khi **sắp xếp**, con số đó chính là một bộ đếm `level` tăng thêm 1 mỗi lần giá trị đổi khác. Một lần duyệt là xong.

### Kiến thức cần có trước

- Sắp xếp mảng và duyệt các nhóm giá trị bằng nhau.
- Kỹ thuật **đếm đóng góp**: thay vì đếm theo thao tác, đếm mỗi phần tử góp bao nhiêu vào đáp án.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 1, 2, 2, 3]` (đã sắp xếp). Các bậc: 1 (bậc 0), 2 (bậc 1), 3 (bậc 2).

```mermaid
flowchart LR
    A["1: level 0<br/>ops = 0"] --> B["1: giữ level 0<br/>ops = 0"]
    B --> C["2: đổi giá trị, level 1<br/>ops = 1"]
    C --> D["2: giữ level 1<br/>ops = 2"]
    D --> E["3: đổi giá trị, level 2<br/>ops = 4"]
    E --> R(["Trả về 4"])
```

Kiểm tra bằng mô phỏng: 3 → 2 (1 thao tác), rồi ba số 2 lần lượt → 1 (3 thao tác), tổng 4. Khớp.

```mermaid
flowchart TD
    S["Sắp xếp, level = 0, ops = 0"] --> X["Xét a[i] với i từ 1"]
    X --> Q{"a[i] khác a[i-1]?"}
    Q -- "Có" --> U["level = level + 1"]
    Q -- "Không" --> K["Giữ level"]
    U --> P["ops = ops + level"]
    K --> P
    P --> X
```

### Các bước giải

1. Sắp xếp một bản sao của mảng.
2. Duyệt từ chỉ số 1 với `level = 0`; khi `a[i] != a[i - 1]` thì tăng `level`.
3. Cộng `level` vào đáp án tại mọi chỉ số.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp, phần duyệt chỉ O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(1) thêm nếu được sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi số thao tác quá lớn để mô phỏng, hãy hỏi **"mỗi phần tử chịu bao nhiêu thao tác?"** rồi cộng lại.
- Sau khi sắp xếp, "số giá trị phân biệt nhỏ hơn" là một bộ đếm tăng dần, không cần tập hợp hay bảng băm.
- Ước lượng đáp án: tối đa khoảng n²/2 ≈ 1,25·10⁹ với n = 5·10⁴, vẫn vừa số nguyên 32 bit có dấu.

### Bài nâng cao gợi ý

- [453. Minimum Moves to Equal Array Elements](05-toan-va-bit.md#p0453): cũng làm mảng bằng nhau, cũng giải bằng cách nhìn đóng góp của từng phần tử.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): tăng/giảm từng đơn vị, đáp án dựa trên trung vị.
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838): sắp xếp rồi dùng cửa sổ trượt để đưa nhiều phần tử về cùng một giá trị.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p1894"></a>1894. Find the Student that Will Replace the Chalk

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Simulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/) · [Lời giải 4 ngôn ngữ](../../medium/1894-find-the-student-that-will-replace-the-chalk/)

### Bài toán hỏi gì

Các học sinh lần lượt theo vòng tròn lên bảng, mỗi em dùng một lượng phấn cố định, lấy từ chung một hộp có `k` viên. Tìm chỉ số học sinh đầu tiên đến lượt mà số phấn còn lại không đủ cho em đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `chalkReplacer(chalk: int[], k: int) → int`

```text
chalk = [5, 1, 5], k = 22
→ 0

chalk = [3, 4, 1, 2], k = 25
→ 1

chalk = [1], k = 1000000000
→ 0
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng lượt, trừ dần `k`. Nếu mỗi em chỉ dùng 1 viên và `k = 10^9`, ta phải chạy một tỉ bước: quá chậm.
- **Câu hỏi mở khóa:** mô phỏng lặp lại điều gì? Mỗi **vòng đầy đủ** luôn tiêu đúng `S` viên (tổng của mảng) và đưa ta về đúng học sinh 0. Vậy các vòng đầy đủ không làm thay đổi ai sẽ hết phấn.
- Chỉ phần dư `k mod S` mới quan trọng. Sau khi rút gọn, `k < S`, nên câu trả lời nằm **trong một vòng duy nhất**: quét một lượt là đủ.
- Có thể thay lượt quét cuối bằng tổng tiền tố cộng tìm nhị phân (tìm tiền tố đầu tiên vượt `k`), nhưng quét O(n) đã đủ vì việc tính `S` vốn cũng O(n).
- **Bẫy tràn số:** `S` có thể tới 10^5 × 10^5 = 10^10, vượt kiểu `int` 32 bit. Trong C# phải dùng `long`.

### Kiến thức cần có trước

- Phép chia lấy dư để "bỏ qua các chu kỳ đầy đủ".
- Duyệt mảng và cộng dồn.
- (Tùy chọn) Tổng tiền tố và tìm nhị phân cận trên, như [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).

### Ý tưởng và sơ đồ

Với `chalk = [3, 4, 1, 2]`, `k = 25`: `S = 10`, nên `25 mod 10 = 5`.

```mermaid
flowchart LR
    K["k = 25"] --> M["Bỏ 2 vòng đầy đủ<br/>k = 25 mod 10 = 5"]
    M --> A["Em 0 cần 3: đủ<br/>k = 2"]
    A --> B["Em 1 cần 4: k = 2 < 4"]
    B --> R(["Trả về 1"])
```

Hai vòng đầy đủ (20 viên) bị bỏ qua chỉ bằng một phép chia lấy dư. Quy trình tổng quát:

```mermaid
flowchart TD
    S["S = tổng chalk (64 bit)"] --> M["k = k mod S"]
    M --> I["i = 0"]
    I --> Q{"k < chalk[i]?"}
    Q -- "Có" --> R(["Trả về i"])
    Q -- "Không" --> D["k −= chalk[i], i += 1"] --> Q
```

### Các bước giải

1. Tính `S` là tổng mảng (kiểu 64 bit).
2. Gán `k = k mod S`.
3. Duyệt `i` từ 0: nếu `k < chalk[i]` thì trả về `i`; ngược lại trừ `chalk[i]` khỏi `k`.

### Độ phức tạp

- **Thời gian:** O(n): một lượt tính tổng và tối đa một lượt quét.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Bỏ qua chu kỳ bằng modulo:** khi một quá trình lặp lại theo chu kỳ có "chi phí" cố định, chỉ phần dư mới quyết định kết quả.
- Sau khi rút gọn, kết quả chắc chắn nằm trong một chu kỳ, nên vòng quét không cần quay vòng.
- Luôn ước lượng độ lớn của tổng để chọn kiểu số đủ rộng.
- Khi cần trả lời **nhiều** truy vấn `k` khác nhau, hãy dựng tổng tiền tố một lần rồi tìm nhị phân cho từng truy vấn.

### Bài nâng cao gợi ý

- [134. Gas Station](#p0134): bài trạm xăng trên vòng tròn, cũng suy luận dựa vào tổng toàn vòng.
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528): tổng tiền tố cộng tìm nhị phân để xác định vị trí của một con số trong các đoạn trọng số.
- [2073. Time Needed to Buy Tickets](12-ma-tran-khoang-mo-phong.md#p2073): hàng đợi xoay vòng, tính kết quả mà không mô phỏng từng lượt.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Binary Search, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Binary Search, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Binary Search, Prefix Sum)
- [713. Subarray Product Less Than K](03-cua-so-truot.md#p0713) (Array, Binary Search, Prefix Sum)

---

## <a id="p1899"></a>1899. Merge Triplets to Form Target Triplet

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/) · [Lời giải 4 ngôn ngữ](../../medium/1899-merge-triplets-to-form-target-triplet/)

### Bài toán hỏi gì

Có một danh sách bộ ba số. Phép gộp hai bộ ba thay một bộ bằng bộ gồm **giá trị lớn nhất theo từng vị trí** của cả hai. Hỏi có thể sau một số phép gộp mà thu được một bộ ba đúng bằng bộ đích hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mergeTriplets(triplets: int[][], target: int[]) → bool`

```text
triplets = [[2, 5, 3], [1, 8, 4], [1, 7, 5]], target = [2, 7, 5]
→ true

triplets = [[3, 4, 5], [4, 5, 6]], target = [3, 2, 5]
→ false

triplets = [[2, 5, 3], [2, 3, 4], [1, 2, 5], [5, 2, 3]]
target = [5, 5, 5]
→ true
```

### Cách nghĩ

- **Ngây thơ:** thử mọi trình tự gộp, hoặc mọi tập con các bộ ba để gộp: số tập con là 2^n, không khả thi.
- **Câu hỏi mở khóa:** phép lấy max có tính chất gì? Nó **chỉ làm tăng**, không bao giờ giảm. Một khi một tọa độ vượt quá giá trị đích, không có cách nào kéo nó xuống.
- Suy ra: bộ ba nào có **bất kỳ** tọa độ nào lớn hơn tọa độ tương ứng của đích thì **không bao giờ được dùng**. Loại bỏ ngay.
- Các bộ còn lại đều "an toàn": gộp bao nhiêu cũng không vượt đích. Vậy cách tốt nhất là gộp **tất cả** các bộ an toàn, vì gộp thêm chỉ đưa ta gần đích hơn hoặc giữ nguyên.
- Kết quả gộp hết bằng đích khi và chỉ khi, với mỗi vị trí, có ít nhất một bộ an toàn chứa đúng giá trị đích ở vị trí đó. Chỉ cần ba cờ đánh dấu.
- Đây là **tham lam** thuần túy: không cần chọn, chỉ cần lọc.

### Kiến thức cần có trước

- Tính chất của phép max: giao hoán, kết hợp, chỉ tăng.
- Tư duy tham lam: chứng minh "lấy hết những gì an toàn" không bao giờ tệ hơn.

### Ý tưởng và sơ đồ

Với các bộ `[2,5,3]`, `[1,8,4]`, `[1,7,5]` và đích `[2,7,5]`:

```mermaid
flowchart LR
    A["[2, 5, 3]<br/>an toàn<br/>khớp vị trí 0"] --> M["Gộp các bộ an toàn:<br/>max = [2, 7, 5]"]
    B["[1, 8, 4]<br/>8 > 7: loại"] -.-> X["Bỏ qua"]
    C["[1, 7, 5]<br/>an toàn<br/>khớp vị trí 1 và 2"] --> M
    M --> R(["Bằng đích: true"])
```

Quy trình cho từng bộ ba:

```mermaid
flowchart TD
    T["Lấy bộ ba t"] --> Q{"Có t[i] > target[i]<br/>ở vị trí nào không?"}
    Q -- "Có" --> S["Bỏ qua t"]
    Q -- "Không" --> F["Với mỗi i mà t[i] = target[i]:<br/>bật cờ found[i]"]
    S --> N["Bộ kế tiếp"]
    F --> N
    N --> E{"Hết danh sách?"}
    E -- "Chưa" --> T
    E -- "Rồi" --> R(["Trả về found[0] và found[1] và found[2]"])
```

### Các bước giải

1. Tạo ba cờ `found` bằng false.
2. Với mỗi bộ ba: nếu có tọa độ vượt đích thì bỏ qua.
3. Ngược lại, bật `found[i]` cho mỗi vị trí `i` mà tọa độ bằng đích.
4. Trả về true nếu cả ba cờ đều bật.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Phép toán đơn điệu cho phép loại sớm:** khi thao tác chỉ làm tăng, mọi thứ đã vượt giới hạn là vô dụng.
- **Tham lam kiểu "lấy hết phần an toàn":** nếu gộp thêm không bao giờ có hại, hãy gộp hết rồi chỉ kiểm tra kết quả.
- Không cần mô phỏng phép gộp: chỉ cần biết mỗi vị trí đích có được "phủ" bởi một bộ an toàn hay không.

### Bài nâng cao gợi ý

- [55. Jump Game](#p0055): tham lam với khả năng "với tới", cũng chỉ cần theo dõi một đại lượng tăng dần.
- [846. Hand of Straights](#p0846): tham lam kèm kiểm tra khả thi trên các nhóm phần tử.
- [763. Partition Labels](#p0763): tham lam dựa trên giới hạn xa nhất của từng phần tử, cùng tinh thần lọc theo ràng buộc.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p1909"></a>1909. Remove One Element to Make the Array Strictly Increasing

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/) · [Lời giải 4 ngôn ngữ](../../easy/1909-remove-one-element-to-make-the-array-strictly-increasing/)

### Bài toán hỏi gì

Cho một mảng số nguyên. Hỏi có thể xóa **đúng một** phần tử để phần còn lại tăng **ngặt** hay không. Mảng vốn đã tăng ngặt cũng tính là được (xóa phần tử cuối vẫn tăng ngặt).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canBeIncreasing(nums: int[]) → bool`

```text
nums = [1, 2, 10, 5, 7]
→ true

nums = [2, 3, 1, 2]
→ false

nums = [1, 1, 1]
→ false
```

### Cách nghĩ

- **Ngây thơ:** thử xóa từng vị trí rồi kiểm tra mảng còn lại có tăng ngặt không: O(n²). Với n ≤ 1000 vẫn chạy được, nhưng có cách O(n) gọn hơn và dạy được nhiều hơn.
- **Quan sát:** một mảng tăng ngặt không có "chỗ gãy", tức vị trí `i` mà `nums[i] ≤ nums[i−1]`. Nếu có **hai** chỗ gãy rời nhau thì một lần xóa không thể sửa cả hai.
- **Câu hỏi mở khóa:** tại chỗ gãy đầu tiên, nên xóa `nums[i−1]` hay `nums[i]`? Một trong hai phải đi.
  - Xóa `nums[i−1]` là lựa chọn tốt hơn **nếu được phép**, vì phần tử giữ lại (`nums[i]`) nhỏ hơn, để lại nhiều "khoảng trống" cho các phần tử phía sau. Được phép khi `nums[i] > nums[i−2]` (hoặc `i = 1`).
  - Nếu không, buộc phải xóa `nums[i]`, và phần tử cuối được giữ vẫn là `nums[i−1]`.
- Cách làm này là **tham lam có lý do**: luôn giữ phần tử cuối nhỏ nhất có thể.

### Kiến thức cần có trước

- Định nghĩa dãy tăng ngặt: mỗi phần tử lớn hơn hẳn phần tử trước.
- Tư duy tham lam: giữ trạng thái "tốt nhất cho tương lai" (ở đây là giá trị cuối nhỏ nhất).

### Ý tưởng và sơ đồ

Xét `nums = [1, 2, 10, 5, 7]`. Chỗ gãy ở `i = 3` (5 ≤ 10). Vì 5 > `nums[1]` = 2, ta xóa 10 và giữ 5:

```mermaid
flowchart LR
    A["prev = 1"] --> B["2 > 1<br/>prev = 2"]
    B --> C["10 > 2<br/>prev = 10"]
    C --> D["5 ≤ 10: gãy lần 1<br/>5 > nums[1] = 2<br/>xóa 10, prev = 5"]
    D --> E["7 > 5<br/>prev = 7"]
    E --> R(["true"])
```

Quyết định tại mỗi bước:

```mermaid
flowchart TD
    X["Xét nums[i]"] --> Q{"nums[i] > prev?"}
    Q -- "Có" --> P["prev = nums[i]"]
    Q -- "Không" --> R{"Đã xóa trước đó?"}
    R -- "Có" --> F(["false"])
    R -- "Chưa" --> S{"i = 1 hoặc<br/>nums[i] > nums[i−2]?"}
    S -- "Có" --> D1["Xóa nums[i−1]<br/>prev = nums[i]"]
    S -- "Không" --> D2["Xóa nums[i]<br/>prev giữ nguyên"]
```

Với `[2, 3, 1, 2]`: gãy ở `i = 2` (1 ≤ 3), 1 không lớn hơn 2 nên xóa 1, `prev` vẫn là 3; tiếp theo 2 ≤ 3 là chỗ gãy thứ hai, trả về false.

### Các bước giải

1. `prev = nums[0]`, `removed = false`.
2. Với `i` từ 1: nếu `nums[i] > prev` thì `prev = nums[i]`.
3. Ngược lại, nếu `removed` đã bật thì trả về false; bật `removed`, rồi chọn xóa `nums[i−1]` (đặt `prev = nums[i]`) khi `i = 1` hoặc `nums[i] > nums[i−2]`, còn lại xóa `nums[i]`.
4. Kết thúc vòng lặp, trả về true.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), không sửa mảng đầu vào.

### Sau bài này bạn nên biết

- Mẫu **"cho phép sửa một lần"**: đếm số lần vi phạm và xử lý riêng lần vi phạm đầu tiên.
- Khi phải chọn bỏ một trong hai phần tử, hãy chọn phương án để lại **trạng thái tốt nhất cho phần sau** (giá trị cuối nhỏ nhất).
- Cẩn thận với biên `i = 1` (không có `nums[i−2]`) và với dấu `≤` vì đề yêu cầu tăng **ngặt**.
- Tại chỗ gãy đầu tiên, mọi phần tử trước đó đều được giữ, nên `nums[i−2]` đúng là phần tử giữ lại liền trước `nums[i−1]`.

### Bài nâng cao gợi ý

- [665. Non-decreasing Array](#p0665): gần như cùng bài nhưng cho phép sửa giá trị thay vì xóa, và chỉ cần không giảm.
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): tổng quát hóa: cần xóa ít nhất bao nhiêu phần tử để còn lại dãy tăng.
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671): xóa ít nhất để được dãy tăng rồi giảm, kết hợp LIS hai chiều.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1921"></a>1921. Eliminate Maximum Number of Monsters

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/eliminate-maximum-number-of-monsters/) · [Lời giải 4 ngôn ngữ](../../medium/1921-eliminate-maximum-number-of-monsters/)

### Bài toán hỏi gì

Quái vật tiến về thành phố, mỗi con có khoảng cách và tốc độ riêng. Vũ khí bắn được một phát mỗi phút, phát đầu ở phút 0, mỗi phát giết một con. Nếu có con nào chạm thành phố trước khi bị bắn thì thua ngay. Hỏi giết được tối đa bao nhiêu con.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `eliminateMaximum(dist: int[], speed: int[]) → int`

```text
dist = [1, 3, 4], speed = [1, 1, 1]
→ 3

dist = [1, 1, 2, 3], speed = [1, 1, 1, 1]
→ 1

dist = [3, 2, 4], speed = [5, 3, 2]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng phút, mỗi phút tìm con gần thành phố nhất để bắn: O(n²), hoặc thử mọi thứ tự bắn thì còn tệ hơn.
- **Câu hỏi mở khóa 1:** khoảng cách và tốc độ có quan trọng riêng lẻ không? Không. Điều duy nhất quyết định số phận một con là **thời điểm nó tới nơi**: `ceil(dist / speed)` phút. Hai số gộp thành một.
- **Câu hỏi mở khóa 2:** nên bắn con nào trước? Con **tới sớm nhất**. Lập luận đổi chỗ: nếu một cách bắn hợp lệ bắn con tới muộn trước con tới sớm, đổi chỗ hai phát vẫn hợp lệ. Vậy thứ tự tăng dần theo thời gian tới là tối ưu.
- Sau khi sắp xếp, phát thứ `t` (bắn ở phút `t`) dành cho con tới thứ `t`, và nó phải tới **muộn hơn hẳn** phút `t`. Gặp con đầu tiên vi phạm thì dừng: đáp án là `t`.
- **Tinh chỉnh:** thời điểm tới từ `n` trở lên thì không bao giờ gây thua (ta bắn hết n con trước đó). Vậy chỉ cần đếm theo **thùng** `0..n-1`, thay sắp xếp O(n log n) bằng đếm O(n). Điều kiện trở thành: số con tới trong khoảng `[0, t]` vượt quá `t`.

### Kiến thức cần có trước

- Chia làm tròn lên bằng số nguyên: `(a + b - 1) / b`.
- Tham lam với lập luận đổi chỗ (exchange argument).
- Sắp xếp đếm (counting sort) khi khóa nằm trong miền nhỏ.

### Ý tưởng và sơ đồ

Với `dist = [1, 1, 2, 3]`, `speed = [1, 1, 1, 1]`, thời điểm tới là `[1, 1, 2, 3]`:

```mermaid
flowchart LR
    T0["Phút 0: bắn 1 con tới lúc 1<br/>đã tới: 0 ≤ 0, an toàn"] --> T1["Phút 1: con tới lúc 1 còn lại<br/>đã tới: 2 > 1"]
    T1 --> L(["Thua ở phút 1<br/>đáp án = 1"])
```

Tổng quát, quét các phút với số con đã tới cộng dồn:

```mermaid
flowchart TD
    S["arrive[t] = số con tới đúng phút t (t < n)"] --> Q["t = 0, arrived = 0"]
    Q --> A["arrived += arrive[t]"]
    A --> C{"arrived > t?"}
    C -- "Có" --> R1(["Trả về t"])
    C -- "Không" --> N{"t = n - 1?"}
    N -- "Chưa" --> I["t += 1"]
    I --> A
    N -- "Rồi" --> R2(["Trả về n"])
```

### Các bước giải

1. Với mỗi con, tính `t = (dist + speed - 1) / speed`; nếu `t < n` thì tăng `arrive[t]`.
2. Duyệt `t = 0..n-1`, cộng dồn `arrived += arrive[t]`.
3. Nếu `arrived > t`: có con chạm thành phố trước khi kịp bắn phát thứ `t + 1`, trả về `t`.
4. Hết vòng lặp, trả về `n`.

### Độ phức tạp

- **Thời gian:** O(n) với đếm thùng (O(n log n) nếu sắp xếp thẳng).
- **Bộ nhớ:** O(n) cho mảng thùng.

### Sau bài này bạn nên biết

- **Gộp nhiều thuộc tính thành một con số quyết định** (ở đây là thời điểm tới) trước khi nghĩ thuật toán.
- Lập luận **đổi chỗ** là cách chuẩn để chứng minh tham lam "làm việc gấp nhất trước".
- Dùng phép chia làm tròn lên bằng số nguyên thay cho số thực để tránh sai số.
- Cẩn thận dấu so sánh: con tới **đúng** phút `t` mà chưa bị bắn thì đã thua, nên điều kiện an toàn là tới muộn hơn hẳn.

### Bài nâng cao gợi ý

- [1353. Maximum Number of Events That Can Be Attended](#p1353): mỗi ngày chọn một việc, ưu tiên việc hết hạn sớm nhất.
- [630. Course Schedule III](#p0630): tham lam theo hạn chót, thêm hàng đợi ưu tiên để đổi lựa chọn.
- [1834. Single-Threaded CPU](17-sap-xep-heap-chia-de-tri.md#p1834): mô phỏng lịch xử lý tác vụ theo thời điểm và độ ưu tiên.
- [621. Task Scheduler](#p0621): lập lịch tham lam với ràng buộc thời gian chờ.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p1927"></a>1927. Sum Game

**Độ khó:** Trung bình · **Tag:** Math, String, Greedy, Game Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-game/) · [Lời giải 4 ngôn ngữ](../../medium/1927-sum-game/)

### Bài toán hỏi gì

Một chuỗi độ dài chẵn gồm chữ số và dấu `?`. Alice và Bob lần lượt (Alice đi trước) thay một dấu `?` bằng một chữ số bất kỳ. Khi hết dấu `?`, nếu tổng chữ số nửa trái bằng tổng nửa phải thì Bob thắng, ngược lại Alice thắng. Hỏi Alice có thắng không khi cả hai chơi tối ưu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumGame(num: string) → bool`

```text
num = "5023"
→ false

num = "25??"
→ true

num = "?3295???"
→ false
```

### Cách nghĩ

- **Ngây thơ:** duyệt cây trò chơi (minimax) trên mọi cách điền. Mỗi nước có tới 10 chữ số và hàng chục nghìn dấu `?`, nên không khả thi. Phải tìm một **bất biến** quyết định người thắng.
- **Gom thông tin:** chỉ ba con số là quan trọng: `diff` = tổng trái − tổng phải của các chữ số đã biết, `qL` và `qR` = số dấu `?` ở mỗi nửa.
- **Ai đi nước cuối?** Nếu tổng số `?` lẻ thì Alice đi nước cuối. Trước nước đó mọi thứ đã cố định, chỉ còn một ô; trong 10 chữ số có nhiều nhất một chữ số làm hai tổng bằng nhau, nên Alice luôn chọn được chữ số làm lệch. Alice thắng.
- **Chiến lược sao chép của Bob:** khi tổng `?` chẵn, Bob ghép cặp các dấu `?`.
  - Một `?` bên trái ghép với một `?` bên phải: Alice viết `d` ở ô này thì Bob viết đúng `d` ở ô kia. Cặp này không làm thay đổi hiệu.
  - Phần dư `|qR − qL|` dấu `?` nằm cùng một phía, ghép từng đôi: Alice viết `d` thì Bob viết `9 − d`. Mỗi đôi cộng đúng 9 vào phía đó.
  - Vậy Bob ép được hiệu cuối cùng là `diff − 9 · (qR − qL) / 2`. Bob thắng khi và chỉ khi giá trị này bằng 0.
- **Nếu hiệu này khác 0**, Alice luôn đẩy được nó ra xa: cứ viết 9 vào phía đang thiếu (hoặc 0 vào phía đang thừa), Bob không đuổi kịp. Kết luận gọn: Bob thắng ⇔ `2 · diff = 9 · (qR − qL)`.

### Kiến thức cần có trước

- Trò chơi hai người chơi tối ưu: ý niệm "chiến lược bảo đảm" (một bên có cách đáp trả mọi nước đi).
- Lập luận chẵn lẻ: ai đi nước cuối.
- Đọc chữ số từ ký tự: `ch − '0'`.

### Ý tưởng và sơ đồ

Cây quyết định gói gọn toàn bộ lời giải:

```mermaid
flowchart TD
    S["Quét chuỗi: diff, qL, qR"] --> P{"qL + qR lẻ?"}
    P -- "Có" --> A1(["Alice đi nước cuối:<br/>Alice thắng"])
    P -- "Không" --> Q{"2 · diff = 9 · (qR − qL)?"}
    Q -- "Có" --> B(["Bob sao chép / bù 9:<br/>Bob thắng"])
    Q -- "Không" --> A2(["Alice đẩy hiệu ra xa:<br/>Alice thắng"])
```

Ví dụ `"90??"`: `diff = 9 − 0 = 9`, `qL = 0`, `qR = 2`. Tổng `?` chẵn và `2 · 9 = 18 = 9 · 2`. Bob thắng bằng chiến lược bù 9:

```mermaid
sequenceDiagram
    participant A as Alice
    participant B as Bob
    Note over A,B: Trái = 9, Phải = 0, còn 2 dấu ? bên phải
    A->>B: viết d vào một ô bên phải
    B->>A: viết 9 − d vào ô còn lại
    Note over A,B: Phải = d + (9 − d) = 9 = Trái, Bob thắng
```

Nếu đổi thành `"80??"`, hiệu bắt buộc là `8 − 9 = −1 ≠ 0`, Alice chỉ cần viết 9 ngay nước đầu là bên phải chắc chắn vượt quá 8.

### Các bước giải

1. Duyệt chuỗi, nửa đầu cộng vào `diff`, nửa sau trừ khỏi `diff`; đếm `qL`, `qR`.
2. Nếu `qL + qR` lẻ, trả về `true`.
3. Trả về `2 · diff ≠ 9 · (qR − qL)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với trò chơi có không gian trạng thái khổng lồ, hãy tìm **chiến lược đối xứng / sao chép** cho một bên; nó thường cho ra công thức đóng.
- Hằng số 9 xuất hiện vì `d + (9 − d) = 9` với mọi chữ số `d`: một người có thể "khóa" tổng của một đôi ô bất kể đối thủ làm gì.
- Luôn hỏi "ai đi nước cuối?": lập luận chẵn lẻ giải quyết ngay một nửa số trường hợp.
- Nhân hai vế để tránh chia: so sánh `2 · diff` với `9 · (qR − qL)` thay vì chia cho 2.

### Bài nâng cao gợi ý

- [292. Nim Game](05-toan-va-bit.md#p0292): trò chơi có công thức đóng nhờ chiến lược bù cho đủ một tổng cố định.
- [877. Stone Game](10-quy-hoach-dong.md#p0877): người đi trước luôn thắng nhờ lập luận ghép cặp chẵn lẻ, thay vì quy hoạch động.
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486): khi không có công thức đóng, dùng minimax với quy hoạch động.
- [1025. Divisor Game](05-toan-va-bit.md#p1025): thêm một bài mà lập luận chẵn lẻ quyết định người thắng.

### Bài liên quan (cùng tag)

- [2038. Remove Colored Pieces if Both Neighbors are the Same Color](04-xu-ly-chuoi.md#p2038) (Game Theory, Greedy, Math, String)
- [843. Guess the Word](14-do-thi-bfs-dfs.md#p0843) (Game Theory, Math, String)
- [1247. Minimum Swaps to Make Strings Equal](04-xu-ly-chuoi.md#p1247) (Greedy, Math, String)
- [1561. Maximum Number of Coins You Can Get](#p1561) (Game Theory, Greedy, Math)
- [1686. Stone Game VI](#p1686) (Game Theory, Greedy, Math)
- [1903. Largest Odd Number in String](04-xu-ly-chuoi.md#p1903) (Greedy, Math, String)

---

## <a id="p1936"></a>1936. Add Minimum Number of Rungs

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/add-minimum-number-of-rungs/) · [Lời giải 4 ngôn ngữ](../../medium/1936-add-minimum-number-of-rungs/)

### Bài toán hỏi gì

Một cái thang có các bậc ở độ cao tăng dần, ta bắt đầu từ mặt đất (độ cao 0) và mỗi bước chỉ leo lên được tối đa `dist`. Hỏi cần chèn ít nhất bao nhiêu bậc mới (ở độ cao nguyên bất kỳ) để lên được bậc cao nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `addRungs(rungs: int[], dist: int) → int`

```text
rungs = [1, 3, 5, 10], dist = 2
→ 2

rungs = [3, 6, 8, 10], dist = 3
→ 0

rungs = [3, 4, 6, 7], dist = 2
→ 1
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng leo từng đơn vị độ cao, hoặc mỗi khi không với tới thì chèn một bậc cách đúng `dist` rồi lặp lại. Độ cao có thể tới 10^9, mô phỏng từng bậc chèn với `dist = 1` sẽ quá chậm.
- **Quan sát mở khóa:** các **khoảng trống** giữa hai bậc liên tiếp (khoảng đầu tính từ mặt đất) là **độc lập**: bậc chèn vào khoảng này không giúp gì cho khoảng khác. Vậy bài toán tách thành từng khoảng.
- Một khoảng cao `g` phải chia thành các đoạn dài tối đa `dist`, cần ít nhất `⌈g / dist⌉` đoạn, tức `⌈g / dist⌉ − 1` bậc mới. Chèn mỗi bậc cách bậc trước đúng `dist` (tham lam: leo càng cao càng tốt) đạt đúng con số đó.
- Với số nguyên dương, `⌈g / dist⌉ − 1 = ⌊(g − 1) / dist⌋`: một phép chia, không cần mô phỏng.

### Kiến thức cần có trước

- Tham lam: chứng minh mỗi lựa chọn cục bộ (đi xa nhất có thể) là tối ưu.
- Phép chia làm tròn lên với số nguyên: `⌈a / b⌉ = ⌊(a + b − 1) / b⌋`.

### Ý tưởng và sơ đồ

Với bậc `[1, 3, 5, 10]`, `dist = 2`, xét từng khoảng:

```mermaid
flowchart LR
    G0["0 → 1<br/>g = 1: thêm 0"] --> G1["1 → 3<br/>g = 2: thêm 0"]
    G1 --> G2["3 → 5<br/>g = 2: thêm 0"]
    G2 --> G3["5 → 10<br/>g = 5: thêm ⌊4/2⌋ = 2"]
    G3 --> R(["Tổng: 2 bậc<br/>(chèn ở 7 và 9)"])
```

Vì sao `⌊(g − 1) / dist⌋` mà không phải `⌊g / dist⌋`? Khi `g` chia hết cho `dist`, bước cuối rơi đúng vào bậc có sẵn, không cần bậc mới ở đó:

```mermaid
flowchart TD
    Q{"g chia hết cho dist?"} -- "Có, ví dụ g = 10, dist = 5" --> A["Một bậc mới ở +5<br/>⌊9/5⌋ = 1 (⌊10/5⌋ = 2 là sai)"]
    Q -- "Không, ví dụ g = 11, dist = 5" --> B["Bậc mới ở +5, +10<br/>⌊10/5⌋ = 2"]
```

### Các bước giải

1. Đặt `prev = 0`, `added = 0`.
2. Với mỗi độ cao `h` trong mảng bậc: cộng `⌊(h − prev − 1) / dist⌋` vào `added`, rồi gán `prev = h`.
3. Trả về `added`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi khoảng một phép chia.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tách bài toán thành các phần độc lập** rồi cộng kết quả: chìa khóa của nhiều bài tham lam.
- Thay mô phỏng lặp bằng **công thức chia**, nhất là khi giá trị lên tới 10^9.
- Cẩn thận lỗi lệch một (off-by-one) khi khoảng chia hết cho bước: dùng `(g − 1) // dist`.
- Nhớ khoảng đầu tiên tính từ mặt đất (độ cao 0), không phải từ bậc đầu tiên.

### Bài nâng cao gợi ý

- [45. Jump Game II](#p0045): số bước nhảy tối thiểu, tham lam theo "tầm với xa nhất".
- [1326. Minimum Number of Taps to Open to Water a Garden](#p1326): phủ một đoạn bằng ít khoảng nhất, cùng tư duy tham lam.
- [1024. Video Stitching](#p1024): ghép các đoạn để phủ kín, biến thể của nhảy xa nhất.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p1953"></a>1953. Maximum Number of Weeks for Which You Can Work

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/) · [Lời giải 4 ngôn ngữ](../../medium/1953-maximum-number-of-weeks-for-which-you-can-work/)

### Bài toán hỏi gì

Có nhiều dự án, mỗi dự án gồm một số cột mốc, mỗi tuần làm xong đúng một cột mốc. Luật duy nhất: **không được làm cùng một dự án hai tuần liên tiếp**. Hỏi có thể làm việc liên tục tối đa bao nhiêu tuần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfWeeks(milestones: int[]) → int`

```text
milestones = [1, 2, 3]
→ 6

milestones = [5, 2, 1]
→ 7

milestones = [7]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng tham lam, mỗi tuần chọn dự án còn nhiều cột mốc nhất mà khác dự án tuần trước (dùng hàng đợi ưu tiên). Đúng, nhưng tổng số tuần có thể lên tới khoảng `10^14`, mô phỏng từng tuần là bất khả thi.
- **Câu hỏi mở khóa:** cái gì thực sự có thể làm ta phải dừng sớm? Chỉ có thể là **một dự án quá lớn** so với phần còn lại: khi các dự án khác đã cạn, dự án lớn không còn gì để xen kẽ.
- Gọi `biggest` là dự án lớn nhất và `rest` là tổng các dự án khác. Hãy hình dung các tuần của dự án lớn như những "cột", cần ít nhất một tuần của dự án khác chen vào giữa hai cột liền nhau.
  - Nếu `biggest ≤ rest + 1`: đủ vách ngăn, mọi cột mốc đều làm được, đáp án là tổng.
  - Nếu `biggest > rest + 1`: `rest` vách ngăn chỉ tách được tối đa `rest + 1` cột. Đáp án là `rest + (rest + 1) = 2·rest + 1`.
- Vì sao các dự án nhỏ không gây rắc rối với nhau? Vì khi không có dự án nào áp đảo, ta luôn có thể sắp chúng xen kẽ (giống bài sắp xếp lại chuỗi sao cho không có hai ký tự kề nhau giống nhau).
- Bài toán mô phỏng khổng lồ thu gọn thành **một phép so sánh**: dấu hiệu của tư duy tham lam dựa trên "phần tử chi phối".

### Kiến thức cần có trước

- Tư duy tham lam và lập luận "phần tử lớn nhất quyết định".
- Nguyên lý chuồng bồ câu: `k` vách ngăn chia được tối đa `k + 1` ngăn.
- Kiểu số 64 bit cho tổng lớn.

### Ý tưởng và sơ đồ

Ví dụ `[5, 2, 1]`: `biggest = 5`, `rest = 3`. Chỉ có 3 vách ngăn nên dự án lớn chỉ làm được 4 tuần:

```mermaid
flowchart LR
    A1["A"] --> B1["B"] --> A2["A"] --> B2["B"] --> A3["A"] --> C1["C"] --> A4["A"]
    A4 --> X(["Hết vách ngăn:<br/>dừng ở 7 tuần<br/>(2·3 + 1)"])
```

Quyết định chỉ có một nhánh:

```mermaid
flowchart TD
    S["Tính total, biggest<br/>rest = total - biggest"] --> Q{"biggest ≤ rest + 1?"}
    Q -- "Có: đủ vách ngăn" --> T(["Trả về total"])
    Q -- "Không: dự án lớn áp đảo" --> U(["Trả về 2·rest + 1"])
```

### Các bước giải

1. Duyệt mảng, tính tổng `total` và giá trị lớn nhất `biggest`.
2. Đặt `rest = total - biggest`.
3. Nếu `biggest ≤ rest + 1` trả về `total`, ngược lại trả về `2·rest + 1`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhiều bài "sắp xếp sao cho không có hai phần tử giống nhau đứng cạnh nhau" chỉ phụ thuộc vào **phần tử xuất hiện nhiều nhất** so với phần còn lại.
- Trước khi mô phỏng, hãy hỏi "điều gì khiến quá trình dừng?". Câu trả lời thường cho công thức đóng.
- Coi chừng tràn số: tổng có thể vượt `2^31`, dùng `long` trong C#.
- Điều kiện là `≤ rest + 1`, không phải `≤ rest`: dự án lớn được phép đứng ở cả hai đầu.

### Bài nâng cao gợi ý

- [767. Reorganize String](#p0767): cùng điều kiện "tần suất lớn nhất ≤ phần còn lại + 1", nhưng phải dựng ra chuỗi cụ thể.
- [1054. Distant Barcodes](#p1054): dựng một cách sắp xếp không có hai giá trị giống nhau kề nhau.
- [621. Task Scheduler](#p0621): mở rộng với khoảng nghỉ bắt buộc `n` giữa hai lần cùng loại, công thức dựa trên tác vụ nhiều nhất.
- [2141. Maximum Running Time of N Computers](08-tim-kiem-nhi-phan.md#p2141): lập luận "phần tử lớn áp đảo" tương tự, kết hợp tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p1968"></a>1968. Array With Elements Not Equal to Average of Neighbors

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/) · [Lời giải 4 ngôn ngữ](../../medium/1968-array-with-elements-not-equal-to-average-of-neighbors/)

### Bài toán hỏi gì

Cho một mảng các số nguyên đôi một khác nhau. Hãy sắp xếp lại sao cho không có phần tử nào ở giữa (trừ hai đầu) bằng trung bình cộng của hai phần tử kề nó. Có nhiều cách sắp xếp đúng, trả về một cách bất kỳ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rearrangeArray(nums: int[]) → int[]`

```text
nums = [1, 2, 3, 4, 5]
→ [1, 3, 2, 5, 4]

nums = [6, 2, 0, 9, 7]
→ [0, 6, 2, 9, 7]

nums = [1, 2, 3]
→ [1, 3, 2]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị rồi kiểm tra: O(n!·n), vô vọng. Hoặc sửa dần từng chỗ vi phạm bằng cách đổi chỗ ngẫu nhiên: có thể chạy, nhưng khó chứng minh là luôn dừng.
- **Câu hỏi mở khoá:** khi nào `x` **có thể** bằng trung bình của `a` và `b`? Trung bình luôn nằm **giữa** `a` và `b`. Vậy nếu `x` lớn hơn cả hai, hoặc nhỏ hơn cả hai, thì chắc chắn `x` không phải trung bình.
- **Từ đó mục tiêu đổi thành:** tạo một dãy **răng cưa** (zigzag): thấp, cao, thấp, cao... Mỗi phần tử bên trong là một đỉnh hoặc một đáy.
- **Tạo răng cưa thế nào?** Sắp xếp tăng dần, rồi đổi chỗ từng cặp `(1, 2)`, `(3, 4)`, ... Sau khi đổi, mỗi vị trí lẻ giữ số lớn hơn trong cặp của nó và cũng lớn hơn số đứng trước (vốn nhỏ hơn trong thứ tự đã sắp xếp). Vậy vị trí lẻ là đỉnh, vị trí chẵn là đáy.
- Vì các giá trị khác nhau nên mọi so sánh đều chặt, không có trường hợp "bằng".

### Kiến thức cần có trước

- Sắp xếp mảng và hoán đổi hai phần tử.
- Tính chất trung bình cộng: luôn nằm giữa hai số.
- Khái niệm dãy răng cưa (wiggle): `a[0] < a[1] > a[2] < a[3] ...`.

### Ý tưởng và sơ đồ

Ví dụ `nums = [6, 2, 0, 9, 7]`:

```mermaid
flowchart LR
    S["[6, 2, 0, 9, 7]"] -- "sắp xếp" --> T["[0, 2, 6, 7, 9]"]
    T -- "đổi cặp (1, 2)" --> U["[0, 6, 2, 7, 9]"]
    U -- "đổi cặp (3, 4)" --> V(["[0, 6, 2, 9, 7]<br/>thấp, cao, thấp, cao, thấp"])
```

Vì sao răng cưa là đủ:

```mermaid
flowchart TD
    Q{"x so với hai hàng xóm a, b"} -- "x > a và x > b (đỉnh)" --> OK1["x lớn hơn trung bình (a + b) / 2"]
    Q -- "x < a và x < b (đáy)" --> OK2["x nhỏ hơn trung bình (a + b) / 2"]
    Q -- "a < x < b" --> RISK["Có thể x = trung bình: nguy hiểm"]
    OK1 --> R(["Không vi phạm"])
    OK2 --> R
```

### Các bước giải

1. Sao chép và sắp xếp `nums` tăng dần.
2. Với `i = 1, 3, 5, ...` khi `i + 1 < n`, đổi chỗ `a[i]` và `a[i + 1]`.
3. Trả về mảng.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp; vòng đổi chỗ là O(n).
- **Bộ nhớ:** O(n) cho bản sao (sắp xếp tại chỗ chỉ thêm O(log n)).

### Sau bài này bạn nên biết

- **Đổi ràng buộc khó thành ràng buộc mạnh hơn nhưng dễ đạt:** "không bằng trung bình" khó kiểm soát, còn "là đỉnh hoặc đáy" dễ tạo và kéo theo điều kiện gốc.
- Mẫu "sắp xếp rồi đổi cặp kề nhau" là cách chuẩn để tạo dãy răng cưa khi giá trị khác nhau.
- Một cách khác cũng đúng: sắp xếp rồi xen kẽ nửa nhỏ và nửa lớn (`nhỏ[0], lớn[0], nhỏ[1], lớn[1], ...`).
- Nếu cho phép giá trị trùng nhau, răng cưa chặt có thể không tồn tại, và bài sẽ khó hơn hẳn (xem Wiggle Sort II).
- Kiểm thử nên kiểm tra tính chất (hoán vị đúng, không phần tử nào là trung bình) thay vì so với một mảng cố định.

### Bài nâng cao gợi ý

- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324): răng cưa chặt khi có giá trị trùng, cần chọn trung vị và chia ba phần.
- [932. Beautiful Array](05-toan-va-bit.md#p0932): cấm cả trung bình của hai phần tử **không kề nhau**; dùng chia để trị theo chẵn lẻ.
- [2149. Rearrange Array Elements by Sign](02-hai-con-tro.md#p2149): một bài xen kẽ hai nhóm khác, theo dấu thay vì theo độ lớn.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p1975"></a>1975. Maximum Matrix Sum

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-matrix-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1975-maximum-matrix-sum/)

### Bài toán hỏi gì

Cho một ma trận vuông số nguyên. Mỗi thao tác chọn hai ô **kề cạnh** và đổi dấu cả hai. Làm bao nhiêu lần tùy ý, hỏi tổng các phần tử lớn nhất có thể là bao nhiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxMatrixSum(matrix: int[][]) → int`

```text
matrix = [[1, -1], [-1, 1]]
→ 4

matrix = [[1, 2, 3], [-1, -2, -3], [1, 2, 3]]
→ 16

matrix = [[-1, -2], [-3, 4]]
→ 8
```

### Cách nghĩ

- **Ngây thơ:** thử các chuỗi thao tác, không có điểm dừng rõ ràng, bất khả thi.
- **Câu hỏi mở khóa:** thao tác "đổi dấu hai ô kề nhau" thực ra mạnh tới đâu? Đổi dấu `(a, b)` rồi `(b, c)`: `b` bị đổi hai lần nên giữ nguyên, còn `a` và `c` bị đổi dấu. Nối dài chuỗi này, ta đổi dấu được **hai ô bất kỳ**, dù xa nhau.
- **Bất biến:** mỗi thao tác đổi dấu đúng hai ô, nên số ô âm thay đổi 0 hoặc ±2: **tính chẵn lẻ** của số phần tử âm không đổi (bỏ qua số 0, vì 0 đổi dấu vẫn là 0).
- Suy ra: nếu số phần tử âm **chẵn**, ghép chúng thành từng cặp và làm dương hết: đáp án là tổng giá trị tuyệt đối. Nếu **lẻ**, phải còn đúng một số âm; tốt nhất để số có **giá trị tuyệt đối nhỏ nhất** chịu âm, mất `2 · min|x|`.
- Nếu ma trận có số 0, `min|x| = 0` nên công thức tự động trừ 0: số 0 "hấp thụ" dấu âm thừa.

### Kiến thức cần có trước

- Lập luận bất biến (tính chẵn lẻ).
- Giá trị tuyệt đối và tổng dùng số nguyên 64 bit (tổng có thể vượt 2^31).

### Ý tưởng và sơ đồ

Dấu âm "di chuyển" dọc một đường đi nhờ các cặp kề nhau:

```mermaid
flowchart LR
    A["a, b, c<br/>(-, +, +)"] -- "đổi (a, b)" --> B["(+, -, +)"]
    B -- "đổi (b, c)" --> C["(+, +, -)"]
    C --> R(["Dấu âm đã chạy từ a sang c"])
```

Quyết định cuối cùng chỉ phụ thuộc chẵn lẻ:

```mermaid
flowchart TD
    S["Duyệt ma trận:<br/>sum = Σ |x|, neg = số phần tử âm,<br/>mn = min |x|"] --> Q{"neg lẻ?"}
    Q -- "Không" --> E1(["Trả về sum"])
    Q -- "Có" --> E2(["Trả về sum - 2 · mn"])
```

Ví dụ `[[1, 2, 3], [-1, -2, -3], [1, 2, 3]]`: tổng trị tuyệt đối 18, có 3 số âm (lẻ), `mn = 1`, đáp án `18 - 2 = 16`.

### Các bước giải

1. Duyệt mọi ô: cộng `|x|` vào `sum`, đếm số âm, cập nhật giá trị tuyệt đối nhỏ nhất.
2. Nếu số âm là lẻ, trừ `2 · mn` khỏi `sum`.
3. Trả về `sum`.

### Độ phức tạp

- **Thời gian:** O(n²), một lượt qua ma trận.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đừng mô phỏng thao tác, hãy hỏi thao tác làm được gì và giữ nguyên gì.** Ở đây: đổi dấu được hai ô bất kỳ, và giữ nguyên tính chẵn lẻ của số âm.
- Mẫu "**hy sinh phần tử nhỏ nhất**" khi bắt buộc phải chịu một mất mát.
- Bẫy: tràn số khi cộng (250 × 250 × 10^5 vượt 2^31); quên trường hợp số 0 (đã được công thức xử lý).

### Bài nâng cao gợi ý

- [1005. Maximize Sum Of Array After K Negations](#p1005): đổi dấu đúng k lần, cùng ý tưởng chẵn lẻ và hy sinh phần tử nhỏ nhất.
- [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152): tích lớn nhất của mảng con, nơi số lượng số âm chẵn hay lẻ quyết định đáp án.
- [1962. Remove Stones to Minimize the Total](17-sap-xep-heap-chia-de-tri.md#p1962): một bài tham lam khác, luôn tác động lên phần tử "đáng giá" nhất.

### Bài liên quan (cùng tag)

- [807. Max Increase to Keep City Skyline](12-ma-tran-khoang-mo-phong.md#p0807) (Array, Greedy, Matrix)
- [861. Score After Flipping Matrix](#p0861) (Array, Greedy, Matrix)
- [1253. Reconstruct a 2-Row Binary Matrix](#p1253) (Array, Greedy, Matrix)
- [1536. Minimum Swaps to Arrange a Binary Grid](#p1536) (Array, Greedy, Matrix)
- [1605. Find Valid Matrix Given Row and Column Sums](#p1605) (Array, Greedy, Matrix)
- [1727. Largest Submatrix With Rearrangements](12-ma-tran-khoang-mo-phong.md#p1727) (Array, Greedy, Matrix)

---

## <a id="p1982"></a>1982. Find Array Given Subset Sums

**Độ khó:** Khó · **Tag:** Array, Hash Table, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-array-given-subset-sums/) · [Lời giải 4 ngôn ngữ](../../hard/1982-find-array-given-subset-sums/)

### Bài toán hỏi gì

Có một mảng `n` số nguyên chưa biết (có thể âm, có thể trùng nhau). Ta được cho toàn bộ `2^n` tổng của mọi tập con của nó (kể cả tập rỗng có tổng `0`), đã bị xáo trộn. Hãy dựng lại một mảng bất kỳ có đúng đa tập các tổng tập con đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `recoverArray(n: int, sums: int[]) → int[]`

```text
n = 3, sums = [-3, -2, -1, 0, 0, 1, 2, 3]
→ [1, 2, -3]

n = 2, sums = [0, 0, 0, 0]
→ [0, 0]

n = 4, sums = [0, 0, 5, 5, 4, -1, 4, 9, 9, -1, 4, 3, 4, 8, 3, 8]
→ [0, -1, 4, 5]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** đoán từng phần tử rồi kiểm tra bằng cách sinh lại `2^n` tổng: không gian đoán quá lớn.
- **Trường hợp dễ: mọi phần tử không âm.** Khi đó tổng nhỏ nhất là `0` (tập rỗng), tổng nhỏ thứ hai là phần tử nhỏ nhất. Gỡ phần tử đó ra rồi lặp lại. Câu hỏi mở khoá: **có số âm thì hai tổng nhỏ nhất cho ta biết gì?**
- **Độ lớn của một phần tử.** Tổng nhỏ nhất bằng tổng mọi phần tử âm. Tổng nhỏ thứ hai có được bằng cách "bỏ bớt" phần tử âm gần 0 nhất, hoặc "thêm" phần tử không âm nhỏ nhất, tuỳ cái nào thay đổi ít hơn. Vậy `d = sums[1] - sums[0]` bằng `|x|` với một phần tử `x` nào đó (phần tử có trị tuyệt đối nhỏ nhất).
- **Tách làm đôi.** Mỗi tập con hoặc chứa `x` hoặc không, nên các tổng ghép thành từng cặp `(s, s + d)`. Đi qua các tổng đã sắp xếp: tổng nào đang được một tổng trước đó "chờ" thì vào nửa lớn, còn lại thì mở cặp mới, vào nửa nhỏ, và ghi nhận đang chờ `s + d`. Giống hệt kỹ thuật ghép cặp trong Array of Doubled Pairs.
- **Dấu của `x`.** Nếu `x = d` thì nửa nhỏ là các tổng tập con của phần còn lại; nếu `x = -d` thì nửa lớn mới là. Phần còn lại luôn có tập rỗng, nên nửa đúng phải chứa `0`. Nửa nhỏ chứa `0` thì chọn `x = d`, ngược lại chọn `x = -d`. Nếu cả hai nửa đều chứa `0`, chọn bên nào cũng cho ra một mảng hợp lệ vì đề chỉ cần khớp các tổng.
- Mỗi vòng gỡ được một phần tử và số tổng giảm một nửa.

### Kiến thức cần có trước

- Tổng tập con và cách sinh `2^n` tổng: [78. Subsets](09-quay-lui.md#p0078), [90. Subsets II](09-quay-lui.md#p0090).
- Ghép cặp bằng bảng đếm trên mảng đã sắp xếp (như Array of Doubled Pairs).
- Đa tập (multiset): đếm cả số lần xuất hiện, không chỉ có hay không.

### Ý tưởng và sơ đồ

Ví dụ `sums` đã sắp xếp `[-3, -2, -1, 0, 0, 1, 2, 3]`, `n = 3`:

```mermaid
flowchart TD
    A["[-3, -2, -1, 0, 0, 1, 2, 3]<br/>d = -2 - (-3) = 1"] --> B["Ghép cặp (s, s + 1):<br/>nhỏ [-3, -1, 0, 2]<br/>lớn [-2, 0, 1, 3]"]
    B --> C{"Nửa nhỏ có 0?"}
    C -- "Có" --> D["x = 1, giữ [-3, -1, 0, 2]"]
    D --> E["d = -1 - (-3) = 2<br/>nhỏ [-3, 0], lớn [-1, 2]"]
    E --> F["Nửa nhỏ có 0: x = 2, giữ [-3, 0]"]
    F --> G["d = 3<br/>nhỏ [-3], lớn [0]"]
    G --> H["Nửa nhỏ không có 0: x = -3"]
    H --> R(["Đáp án [1, 2, -3]"])
```

Quyết định trong mỗi vòng:

```mermaid
flowchart LR
    S["Tổng đã sắp xếp"] --> D["d = sums[1] - sums[0]"]
    D --> P["Ghép cặp (s, s + d)<br/>bằng bảng đếm"]
    P --> Q{"0 nằm trong nửa nhỏ?"}
    Q -- "Có" --> X1["Phần tử = d<br/>giữ nửa nhỏ"]
    Q -- "Không" --> X2["Phần tử = -d<br/>giữ nửa lớn"]
    X1 --> N["Vòng tiếp theo"]
    X2 --> N
```

### Các bước giải

1. Sắp xếp `sums`.
2. Lặp `n` lần:
   1. `d = sums[1] - sums[0]`.
   2. Duyệt các tổng với bảng đếm `pending`: nếu `pending[s] > 0` thì giảm nó và đưa `s` vào nửa lớn; ngược lại đưa `s` vào nửa nhỏ và tăng `pending[s + d]`.
   3. Nếu `0` có trong nửa nhỏ: ghi nhận `d`, tiếp tục với nửa nhỏ; ngược lại ghi nhận `-d`, tiếp tục với nửa lớn.
3. Trả về các phần tử đã ghi nhận.

### Độ phức tạp

- **Thời gian:** O(n · 2^n) cho lần sắp xếp đầu; các vòng sau tốn `2^n + 2^(n-1) + ... = O(2^n)` và các nửa vẫn giữ thứ tự tăng dần nên không cần sắp xếp lại.
- **Bộ nhớ:** O(2^n) cho hai nửa và bảng đếm.

### Sau bài này bạn nên biết

- **Gỡ từng lớp:** khi dữ liệu là "mọi tổ hợp" của các phần tử, hãy tìm một phần tử nhận ra được ngay (ở đây là phần tử có trị tuyệt đối nhỏ nhất), gỡ nó ra và bài toán còn một nửa.
- **Ghép cặp tham lam trên mảng đã sắp xếp:** phần tử nhỏ nhất chưa ghép luôn là đầu nhỏ của một cặp. Đây là chìa khoá của cả họ bài "mảng gấp đôi".
- **Dùng tập rỗng làm mốc:** tổng `0` luôn phải có trong tập tổng của phần còn lại, nên nó quyết định dấu.
- `d = 0` (phần tử bằng 0) vẫn chạy đúng: mỗi tổng ghép với một bản sao của chính nó.
- Đáp án không duy nhất (`[1, 2, -3]` và `[-1, -2, 3]` cho cùng các tổng), nên kiểm thử phải sinh lại tổng tập con của kết quả rồi so đa tập.

### Bài nâng cao gợi ý

- [954. Array of Doubled Pairs](01-mang-va-bang-bam.md#p0954): cùng kỹ thuật ghép cặp bằng bảng đếm, với cặp `(x, 2x)`.
- [2007. Find Original Array From Doubled Array](01-mang-va-bang-bam.md#p2007): dựng lại mảng gốc từ mảng đã gấp đôi, rất gần với bước tách đôi ở đây.
- [1755. Closest Subsequence Sum](10-quy-hoach-dong.md#p1755): làm việc với tổng tập con khi `2^n` quá lớn, dùng gặp nhau ở giữa.
- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035): một bài tổng tập con khó khác, cũng gặp nhau ở giữa.

### Bài liên quan (cùng tag)

- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Hash Table, Sorting)
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229) (Array, Counting, Hash Table, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Counting, Hash Table, Sorting)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Counting, Hash Table, Sorting)
- [621. Task Scheduler](#p0621) (Array, Counting, Hash Table, Sorting)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Counting, Hash Table, Sorting)

---

## <a id="p2016"></a>2016. Maximum Difference Between Increasing Elements

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-difference-between-increasing-elements/) · [Lời giải 4 ngôn ngữ](../../easy/2016-maximum-difference-between-increasing-elements/)

### Bài toán hỏi gì

Cho một mảng số nguyên, chọn hai vị trí `i < j` sao cho `nums[i] < nums[j]` (tăng **nghiêm ngặt**) và hiệu `nums[j] - nums[i]` lớn nhất. Nếu không có cặp nào như vậy thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumDifference(nums: int[]) → int`

```text
nums = [7, 1, 5, 4]
→ 4

nums = [9, 4, 3, 2]
→ -1

nums = [1, 5, 2, 10]
→ 9
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, O(n²). Với mảng nhỏ thì chấp nhận được, nhưng đây là bài tập để luyện một mẫu quan trọng hơn.
- **Cố định đầu phải:** nếu đã chọn `j`, thì `i` tốt nhất là vị trí có giá trị **nhỏ nhất** trong đoạn bên trái `j`. Mọi lựa chọn khác đều cho hiệu nhỏ hơn.
- Vậy câu hỏi "cặp tốt nhất" biến thành "giá trị nhỏ nhất bên trái là gì?", và đại lượng này cập nhật được trong O(1) khi đi từ trái sang phải: **giữ min chạy (running minimum)**.
- Đây chính là bài mua bán cổ phiếu một lần ([121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121)) với hai khác biệt nhỏ: hiệu bằng 0 không được tính (phải tăng nghiêm ngặt), và khi không có cặp nào thì trả `-1` chứ không phải 0.

### Kiến thức cần có trước

- Duyệt mảng một lượt và cập nhật giá trị lớn nhất / nhỏ nhất.
- Mẫu "cố định một đầu, tối ưu đầu còn lại" như trong [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121).

### Ý tưởng và sơ đồ

Với `nums = [7, 1, 5, 4]`:

```mermaid
flowchart LR
    S["lowest = 7<br/>best = -1"] --> A["x = 1: không lớn hơn 7<br/>lowest = 1"]
    A --> B["x = 5 lớn hơn 1<br/>best = 5 - 1 = 4"]
    B --> C["x = 4 lớn hơn 1<br/>4 - 1 = 3, best giữ 4"]
    C --> R(["Trả về 4"])
```

Mỗi bước chỉ có một quyết định: phần tử mới **lớn hơn** min hiện tại thì nó là ứng viên đầu phải; ngược lại (kể cả **bằng**) thì nó trở thành min mới. Đưa trường hợp bằng nhau vào nhánh "min mới" là cách tự nhiên để không bao giờ ghi nhận hiệu 0.

```mermaid
flowchart TD
    X["Lấy phần tử x tiếp theo"] --> Q{"x > lowest?"}
    Q -- "Có" --> U["best = max(best, x - lowest)"]
    Q -- "Không (nhỏ hơn hoặc bằng)" --> L["lowest = x"]
    U --> X
    L --> X
```

### Các bước giải

1. `best = -1`, `lowest = nums[0]`.
2. Với mỗi `x` từ phần tử thứ hai: nếu `x > lowest` thì cập nhật `best` bằng `x - lowest`; ngược lại gán `lowest = x`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- Mẫu **min/max chạy**: khi đáp án cho mỗi `j` chỉ phụ thuộc vào một thống kê đơn giản của đoạn bên trái, hãy duy trì thống kê đó thay vì quét lại.
- Đọc kỹ điều kiện "nghiêm ngặt" và giá trị mặc định: `-1` khác 0, và chỉ một dấu `<` hay `<=` sai là hỏng các test có phần tử bằng nhau.

### Bài nâng cao gợi ý

- [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): cùng mẫu min chạy, là phiên bản gốc của bài này.
- [1014. Best Sightseeing Pair](10-quy-hoach-dong.md#p1014): giữ max chạy của một biểu thức `values[i] + i` thay vì một giá trị thô.
- [2874. Maximum Value of an Ordered Triplet II](18-mang-cong-don-va-cay-fenwick.md#p2874): mở rộng lên bộ ba, cần giữ đồng thời max chạy và hiệu tốt nhất chạy.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p2017"></a>2017. Grid Game

**Độ khó:** Trung bình · **Tag:** Array, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/grid-game/) · [Lời giải 4 ngôn ngữ](../../medium/2017-grid-game/)

### Bài toán hỏi gì

Một lưới 2 hàng, hai robot cùng đi từ góc trên trái xuống góc dưới phải, chỉ được sang phải hoặc xuống. Robot thứ nhất đi trước và nhặt sạch điểm trên đường đi của nó; robot thứ hai đi sau, nhặt tối đa phần còn lại. Robot thứ nhất muốn robot thứ hai được **ít nhất**. Tính số điểm robot thứ hai nhận được khi cả hai chơi tối ưu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `gridGame(grid: int[][]) → int`

```text
grid = [[2, 5, 4], [1, 5, 1]]
→ 4

grid = [[3, 3, 1], [8, 5, 2]]
→ 4

grid = [[1, 3, 1, 15], [1, 3, 3, 1]]
→ 7
```

### Cách nghĩ

- **Cái bẫy tham lam:** để robot 1 đi đường có tổng lớn nhất cho chính nó (kiểu [64. Minimum Path Sum](10-quy-hoach-dong.md#p0064)) **không** đúng. Mục tiêu của robot 1 là làm phần còn lại tốt nhất của đối thủ nhỏ nhất, đó là bài toán minimax chứ không phải tối đa hóa của mình.
- **Không gian lựa chọn nhỏ hơn ta tưởng:** lưới chỉ có 2 hàng, nên mọi đường đi đều xuống **đúng một lần**. Một đường đi được xác định hoàn toàn bởi cột `c` nơi nó rẽ xuống. Chỉ có `n` đường đi cho robot 1.
- **Sau khi robot 1 đi qua cột `c`**, chỉ còn hai dải có điểm: hàng trên **bên phải** `c` và hàng dưới **bên trái** `c`. Robot 2 cũng chỉ xuống một lần, nên không thể lấy cả hai dải: nó lấy dải lớn hơn.
- Vậy đáp án là `min theo c của max(tổng hậu tố hàng trên sau c, tổng tiền tố hàng dưới trước c)`. Hai tổng này cập nhật O(1) khi `c` dịch sang phải: **tổng tiền tố / hậu tố chạy**.

### Kiến thức cần có trước

- Tổng tiền tố và tổng hậu tố, cập nhật khi di chuyển một điểm cắt.
- Tư duy minimax đơn giản: người đi trước chọn phương án mà **phản ứng tốt nhất** của đối thủ là tệ nhất.

### Ý tưởng và sơ đồ

Khi robot 1 rẽ xuống ở cột `c`, phần điểm còn lại chia làm hai mảnh rời nhau:

```mermaid
flowchart LR
    subgraph TOP["Hàng trên"]
        T1["cột 0..c<br/>robot 1 đã lấy"] --> T2["cột c+1..n-1<br/>topRest"]
    end
    subgraph BOT["Hàng dưới"]
        B1["cột 0..c-1<br/>bottomRest"] --> B2["cột c..n-1<br/>robot 1 đã lấy"]
    end
    T2 --> R["Robot 2 lấy<br/>max(topRest, bottomRest)"]
    B1 --> R
```

Trace với lưới `[[2, 5, 4], [1, 5, 1]]` (tổng hàng trên 11):

```mermaid
flowchart TD
    C0["c = 0: topRest = 9, bottomRest = 0<br/>robot 2 được 9"] --> C1["c = 1: topRest = 4, bottomRest = 1<br/>robot 2 được 4"]
    C1 --> C2["c = 2: topRest = 0, bottomRest = 6<br/>robot 2 được 6"]
    C2 --> R(["min(9, 4, 6) = 4"])
```

Tham lam cho chính robot 1 có thể sai: với lưới `[[0, 3, 4], [4, 3, 0]]`, robot 1 tự nhặt được nhiều nhất (7 điểm) khi rẽ ở cột 0 hoặc cột 2, nhưng khi đó robot 2 còn 7 điểm. Rẽ ở cột 1 thì robot 1 chỉ nhặt 6 điểm, nhưng robot 2 chỉ còn 4.

### Các bước giải

1. `topRest` = tổng cả hàng trên, `bottomRest = 0`, `best = +∞`.
2. Với mỗi cột `c` từ trái sang phải:
   - `topRest -= grid[0][c]` (giờ là các ô hàng trên nằm sau `c`);
   - `best = min(best, max(topRest, bottomRest))`;
   - `bottomRest += grid[1][c]` (chuẩn bị cho cột tiếp theo).
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt qua các cột.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi dùng DP hay tìm kiếm, hãy **đếm số lựa chọn thực sự**: ở đây hình dạng lưới ép mọi đường đi về một tham số duy nhất (cột rẽ).
- Trong trò chơi hai người, "tối đa cho mình" và "tối thiểu cho đối thủ" là hai mục tiêu khác nhau.
- Tổng có thể vượt 32 bit (tới khoảng 5 · 10^9), nên C# trả về `long`.

### Bài nâng cao gợi ý

- [724. Find Pivot Index](18-mang-cong-don-va-cay-fenwick.md#p0724): duyệt điểm cắt với tổng trái và tổng phải chạy song song.
- [2270. Number of Ways to Split Array](18-mang-cong-don-va-cay-fenwick.md#p2270): cùng kỹ thuật tiền tố / hậu tố tại mỗi điểm chia.
- [1423. Maximum Points You Can Obtain from Cards](03-cua-so-truot.md#p1423): chọn cách chia giữa phần đầu và phần cuối mảng, tính bằng tổng tiền tố.
- [64. Minimum Path Sum](10-quy-hoach-dong.md#p0064): bài đường đi tổng nhỏ nhất trên lưới tổng quát, để so sánh với trường hợp 2 hàng đặc biệt này.

### Bài liên quan (cùng tag)

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Matrix, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Matrix, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Matrix, Prefix Sum)
- [1292. Maximum Side Length of a Square with Sum Less than or Equal to Threshold](18-mang-cong-don-va-cay-fenwick.md#p1292) (Array, Matrix, Prefix Sum)
- [1314. Matrix Block Sum](18-mang-cong-don-va-cay-fenwick.md#p1314) (Array, Matrix, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](10-quy-hoach-dong.md#p1444) (Array, Matrix, Prefix Sum)

---

## <a id="p2033"></a>2033. Minimum Operations to Make a Uni-Value Grid

**Độ khó:** Trung bình · **Tag:** Array, Math, Sorting, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-a-uni-value-grid/) · [Lời giải 4 ngôn ngữ](../../medium/2033-minimum-operations-to-make-a-uni-value-grid/)

### Bài toán hỏi gì

Mỗi thao tác cộng hoặc trừ một số `x` cố định vào một ô của lưới. Tìm số thao tác ít nhất để mọi ô bằng nhau, hoặc trả về `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(grid: int[][], x: int) → int`

```text
grid = [[2, 4], [6, 8]], x = 2
→ 4

grid = [[1, 5], [2, 3]], x = 1
→ 5

grid = [[1, 2], [3, 4]], x = 2
→ -1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi giá trị đích có thể rồi tính chi phí: phạm vi giá trị lớn, và mỗi lần tính mất O(mn).
- **Câu hỏi 1: khi nào không thể?** Cộng/trừ `x` không bao giờ đổi phần dư khi chia cho `x`. Hai ô có phần dư khác nhau thì mãi mãi khác nhau: trả về `-1`. Ngược lại, mọi ô cùng phần dư `r` và mọi đích `t` có cùng phần dư đều đạt được.
- **Câu hỏi 2: đích nào rẻ nhất?** Chi phí đưa mọi ô về `t` là `Σ |v - t| / x`. Bài toán thu về: chọn `t` để **tổng khoảng cách tuyệt đối** nhỏ nhất. Đây là tính chất kinh điển của **trung vị**.
- **Vì sao trung vị?** Đặt `t` trên trục số. Nếu bên trái `t` có ít điểm hơn bên phải, dịch `t` sang phải một đơn vị làm giảm tổng (nhiều điểm lại gần hơn số điểm ra xa). Cân bằng xảy ra khi hai bên có số điểm bằng nhau, tức là tại trung vị.
- Trung vị là một trong các giá trị của lưới, nên nó tự động có đúng phần dư `r`. Không cần lo đích "lệch nhịp".

### Kiến thức cần có trước

- Phép chia lấy dư và tính bất biến của phần dư khi cộng bội số.
- Sắp xếp; trung vị của một dãy.
- Duỗi ma trận thành mảng một chiều.

### Ý tưởng và sơ đồ

Quy trình quyết định:

```mermaid
flowchart TD
    G["Duỗi lưới thành mảng và sắp xếp"] --> Q{"Mọi giá trị cùng phần dư mod x?"}
    Q -- "Không" --> N(["Trả về -1"])
    Q -- "Có" --> M["Lấy trung vị m"]
    M --> S(["Trả về Σ |v - m| / x"])
```

Ví dụ lưới `[[2, 4], [6, 8]]`, `x = 2`: mọi giá trị chẵn. Mảng đã sắp `[2, 4, 6, 8]`, trung vị lấy phần tử giữa là `6` (với số phần tử chẵn, bất kỳ điểm nào giữa hai phần tử giữa đều tối ưu):

```mermaid
flowchart LR
    A["2 → 6<br/>|2-6|/2 = 2"] --> B["4 → 6<br/>1"]
    B --> C["6 → 6<br/>0"]
    C --> D["8 → 6<br/>1"]
    D --> R(["Tổng 4 thao tác"])
```

Chọn `4` làm đích cũng cho 1 + 0 + 1 + 2 = 4: đúng như lập luận, mọi điểm giữa hai phần tử giữa đều tối ưu.

### Các bước giải

1. Duỗi lưới thành mảng `vals`, sắp xếp.
2. Lấy `r = vals[0] % x`; nếu giá trị nào có phần dư khác `r`, trả về `-1`.
3. `m = vals[len / 2]`.
4. Trả về tổng `|v - m| / x`.

### Độ phức tạp

- **Thời gian:** O(mn log(mn)) do sắp xếp; dùng quickselect để tìm trung vị thì trung bình O(mn).
- **Bộ nhớ:** O(mn) cho mảng duỗi.

### Sau bài này bạn nên biết

- **Trung vị tối thiểu hóa tổng khoảng cách tuyệt đối**; trung bình cộng tối thiểu hóa tổng bình phương khoảng cách. Đừng nhầm hai điều này.
- Trước khi tối ưu, hãy kiểm tra **tính khả thi** bằng một bất biến (ở đây là phần dư).
- Chia cho `x` ở cuối là an toàn vì mọi hiệu `v - m` đều chia hết cho `x` sau khi đã kiểm tra phần dư.
- Tổng có thể tới khoảng 10^9; trong ngôn ngữ có số nguyên 32 bit hãy để ý tràn số khi giới hạn lớn hơn.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): đúng mô hình "đưa về trung vị" trên mảng một chiều.
- [453. Minimum Moves to Equal Array Elements](05-toan-va-bit.md#p0453): một biến thể với thao tác khác, cần đổi góc nhìn.
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448): mỗi phần tử có trọng số, đáp án là trung vị có trọng số.

### Bài liên quan (cùng tag)

- [1030. Matrix Cells in Distance Order](12-ma-tran-khoang-mo-phong.md#p1030) (Array, Math, Matrix, Sorting)
- [1878. Get Biggest Three Rhombus Sums in a Grid](12-ma-tran-khoang-mo-phong.md#p1878) (Array, Math, Matrix, Sorting)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math, Matrix)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Math, Sorting)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Math, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Matrix, Sorting)

---

## <a id="p2078"></a>2078. Two Furthest Houses With Different Colors

**Độ khó:** Dễ · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/two-furthest-houses-with-different-colors/) · [Lời giải 4 ngôn ngữ](../../easy/2078-two-furthest-houses-with-different-colors/)

### Bài toán hỏi gì

Các ngôi nhà xếp thành một hàng, mỗi nhà sơn một màu, và có ít nhất hai màu khác nhau. Tìm khoảng cách chỉ số lớn nhất giữa hai nhà có màu khác nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxDistance(colors: int[]) → int`

```text
colors = [1, 1, 1, 6, 1, 1, 1]
→ 3

colors = [1, 8, 3, 8, 3]
→ 4

colors = [0, 1]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, O(n²). Với `n ≤ 100` thì vẫn chạy được, nhưng có một quan sát đẹp hơn nhiều.
- **Câu hỏi mở khóa:** cặp xa nhất có nhất thiết dùng đến **một trong hai đầu** của hàng không? Trực giác: muốn xa thì phải kéo về hai mép.
- **Chứng minh ngắn:** lấy một cặp tối ưu `(i, j)`, `i < j`, màu khác nhau.
  - Nếu nhà `0` khác màu nhà `j`, cặp `(0, j)` xa ít nhất bằng.
  - Nếu không, nhà `0` cùng màu nhà `j`, tức khác màu nhà `i`. Khi đó, nếu nhà `n - 1` khác màu nhà `i` thì `(i, n - 1)` xa ít nhất bằng; còn nếu nhà `n - 1` cùng màu nhà `i` thì nhà `0` và nhà `n - 1` khác màu nhau, cặp `(0, n - 1)` là xa nhất có thể.
- Vậy chỉ cần ghép mỗi nhà với **nhà đầu** và **nhà cuối**: O(n), không cần bộ nhớ thêm.
- Cách còn gọn hơn: tìm nhà đầu tiên khác màu nhà cuối (từ trái), và nhà cuối cùng khác màu nhà đầu (từ phải); lấy khoảng cách lớn hơn. Lời giải của chúng ta làm tương đương trong một vòng lặp.

### Kiến thức cần có trước

- Duyệt mảng và cập nhật giá trị lớn nhất.
- Lập luận tham lam bằng "đổi chỗ": chứng minh luôn có lời giải tối ưu với một dạng đặc biệt.

### Ý tưởng và sơ đồ

Với `colors = [1, 8, 3, 8, 3]` (`n = 5`): nhà `0` màu 1, nhà `4` màu 3.

```mermaid
flowchart LR
    A["i = 0, màu 1<br/>khác nhà cuối (3): 4 - 0 = 4"] --> B["i = 1, màu 8<br/>khác nhà cuối: 3<br/>khác nhà đầu: 1"]
    B --> C["i = 2..4<br/>các ứng viên đều ≤ 4"]
    C --> R(["Kết quả 4"])
```

Lập luận "luôn có đáp án chạm một đầu":

```mermaid
flowchart TD
    S["Cặp tối ưu (i, j), màu khác nhau"] --> Q1{"màu nhà 0 khác màu nhà j?"}
    Q1 -- "Có" --> A1(["(0, j) không kém hơn"])
    Q1 -- "Không" --> Q2{"màu nhà n-1 khác màu nhà i?"}
    Q2 -- "Có" --> A2(["(i, n-1) không kém hơn"])
    Q2 -- "Không" --> A3(["nhà 0 và nhà n-1 khác màu:<br/>(0, n-1) là xa nhất"])
```

### Các bước giải

1. `best = 0`.
2. Với mỗi `i`: nếu `colors[i] != colors[n - 1]`, cập nhật `best` bằng `n - 1 - i`.
3. Nếu `colors[i] != colors[0]`, cập nhật `best` bằng `i`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài "khoảng cách xa nhất thỏa điều kiện", hãy thử hỏi: **đáp án có buộc phải chạm biên không?** Nếu có, không gian tìm kiếm giảm từ O(n²) cặp xuống O(n).
- Lập luận "đổi một đầu ra biên mà không làm tệ hơn" là khuôn mẫu chứng minh tham lam rất hay gặp.
- Đề đảm bảo có ít nhất hai màu, nên kết quả luôn ≥ 1.

### Bài nâng cao gợi ý

- [1855. Maximum Distance Between a Pair of Values](02-hai-con-tro.md#p1855): khoảng cách xa nhất giữa hai mảng không tăng, dùng hai con trỏ.
- [2016. Maximum Difference Between Increasing Elements](#p2016): giữ giá trị nhỏ nhất bên trái khi duyệt.
- [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): cùng mẫu "ghép mỗi phần tử với điểm tốt nhất đã thấy".

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p2079"></a>2079. Watering Plants

**Độ khó:** Trung bình · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/watering-plants/) · [Lời giải 4 ngôn ngữ](../../medium/2079-watering-plants/)

### Bài toán hỏi gì

Các cây đứng ở vị trí `0..n-1`, dòng sông ở vị trí `-1`. Bạn xuất phát từ sông với bình đầy và tưới các cây theo thứ tự. Trước một cây, nếu nước còn lại không đủ cho cây đó, bạn phải quay về sông đổ đầy rồi quay lại. Đếm tổng số bước đã đi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `wateringPlants(plants: int[], capacity: int) → int`

```text
plants = [2, 2, 3, 3], capacity = 5
→ 14

plants = [1, 1, 1, 4, 2, 3], capacity = 4
→ 30

plants = [7, 7, 7, 7, 7, 7, 7], capacity = 8
→ 49
```

### Cách nghĩ

- Đây là bài **mô phỏng**: quy tắc đã cố định hoàn toàn (thứ tự tưới, khi nào bắt buộc quay về). Không có lựa chọn nào để tối ưu, nên việc của ta là đếm cho đúng và nhanh.
- **Ngây thơ:** mô phỏng từng bước đi một (đi về sông từng ô, đi lại từng ô). Tổng số bước có thể tới cỡ n², vẫn chạy được, nhưng không cần.
- **Câu hỏi mở khóa:** một lần quay về tốn bao nhiêu bước? Khi đang đứng ở cây `i - 1` và cần tưới cây `i`: đi từ `i - 1` về `-1` là `i` bước, quay lại `i - 1` là `i` bước nữa. Vậy mỗi lần đổ nước tốn đúng **`2i` bước thêm**, cộng với 1 bước bình thường để tiến lên cây `i`.
- Với công thức này, mỗi cây chỉ cần O(1) phép tính.
- **Chú ý:** điều kiện quay về là `nước < nhu cầu` (không đủ), không phải `nước ≤ nhu cầu`. Khi vừa đủ, ta vẫn tưới được.

### Kiến thức cần có trước

- Mô phỏng tuần tự với biến trạng thái (lượng nước còn lại).
- Đếm khoảng cách trên trục số: từ `a` đến `b` là `|a - b|` bước.

### Ý tưởng và sơ đồ

Với `plants = [2, 2, 3, 3]`, `capacity = 5`:

```mermaid
flowchart LR
    S["Sông, nước 5"] -- "+1" --> P0["Cây 0: còn 3"]
    P0 -- "+1" --> P1["Cây 1: còn 1"]
    P1 -- "1 < 3: về sông và quay lại +4<br/>tiến lên +1" --> P2["Cây 2: còn 2"]
    P2 -- "2 < 3: về sông +6<br/>tiến lên +1" --> P3["Cây 3: còn 2"]
    P3 --> R(["1 + 1 + 5 + 7 = 14"])
```

Quyết định tại mỗi cây:

```mermaid
flowchart TD
    A["Đứng ở cây i - 1, nước = w"] --> Q{"w < plants[i]?"}
    Q -- "Có" --> B["steps += 2i<br/>w = capacity"]
    Q -- "Không" --> C["giữ nguyên"]
    B --> D["steps += 1<br/>w -= plants[i]"]
    C --> D
```

### Các bước giải

1. `steps = 0`, `water = capacity`.
2. Với mỗi cây `i`: nếu `water < plants[i]`, cộng `2 * i` vào `steps` và đổ đầy bình.
3. Cộng `1` bước để đến cây `i`, trừ `plants[i]` khỏi `water`.
4. Trả về `steps`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trong bài mô phỏng, hãy tìm **công thức cho một "đoạn lặp"** (ở đây là một chuyến về sông) thay vì mô phỏng từng bước đơn vị.
- Cẩn thận lệch một: đứng ở `i - 1` thì về sông `-1` mất `i` bước, không phải `i - 1` hay `i + 1`.
- Điều kiện "không đủ" là so sánh nghiêm ngặt `<`.

### Bài nâng cao gợi ý

- [2105. Watering Plants II](02-hai-con-tro.md#p2105): hai người tưới từ hai đầu, kết hợp mô phỏng với hai con trỏ.
- [2073. Time Needed to Buy Tickets](12-ma-tran-khoang-mo-phong.md#p2073): mô phỏng hàng đợi nhưng tính bằng công thức cho từng người.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): theo dõi sức chứa dọc đường đi, dùng mảng hiệu.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Simulation)
- [495. Teemo Attacking](12-ma-tran-khoang-mo-phong.md#p0495) (Array, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Simulation)

---

## <a id="p2086"></a>2086. Minimum Number of Food Buckets to Feed the Hamsters

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/) · [Lời giải 4 ngôn ngữ](../../medium/2086-minimum-number-of-food-buckets-to-feed-the-hamsters/)

### Bài toán hỏi gì

Một chuỗi đánh dấu chuột hamster (`'H'`) và ô trống (`'.'`). Đặt một xô thức ăn vào ô trống thì nó nuôi được các con hamster ngay bên trái và ngay bên phải. Tìm số xô ít nhất để mọi con hamster đều có thức ăn, hoặc `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumBuckets(hamsters: string) → int`

```text
hamsters = "H..H"
→ 2

hamsters = ".H.H."
→ 1

hamsters = ".HHH."
→ -1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt xô vào các ô trống, 2^(số ô trống) khả năng. Hoặc quy hoạch động theo vị trí với trạng thái "ô trước có xô không". DP đúng, nhưng có cách đơn giản hơn.
- **Duyệt trái sang phải và hỏi:** khi gặp một con hamster chưa được nuôi, nó **bắt buộc** cần một xô ở bên trái hoặc bên phải. Đặt ở đâu tốt hơn?
- **Quan sát tham lam:** xô bên trái chỉ có thể nuôi thêm con hamster ở xa hơn về bên trái, mà mọi con ở bên trái đã được nuôi rồi. Xô bên phải thì có thể nuôi **thêm** con hamster cách hai ô phía trước (mẫu `H.H` chỉ cần một xô ở giữa). Vậy bên phải **không bao giờ tệ hơn**: ưu tiên đặt bên phải.
- Chỉ khi bên phải không đặt được (là `H` hoặc hết chuỗi) mới đặt bên trái. Nếu cả hai bên đều không được, con hamster này không thể ăn: trả về `-1`.
- Một con hamster đã có xô ngay bên trái (do con trước đặt) thì bỏ qua.

### Kiến thức cần có trước

- Tham lam với lập luận "lựa chọn này không bao giờ tệ hơn" (chương Tham lam).
- Duyệt chuỗi và đánh dấu trực tiếp lên mảng ký tự.
- Bài tương tự về đặt vật trên hàng: [605. Can Place Flowers](#p0605).

### Ý tưởng và sơ đồ

Quyết định cho mỗi con hamster ở vị trí `i`:

```mermaid
flowchart TD
    H["Gặp 'H' tại i"] --> Q0{"s[i-1] là xô?"}
    Q0 -- "Có" --> SKIP(["Đã được nuôi, bỏ qua"])
    Q0 -- "Không" --> Q1{"s[i+1] là ô trống?"}
    Q1 -- "Có" --> R["Đặt xô ở i+1<br/>(có thể nuôi cả con ở i+2)"]
    Q1 -- "Không" --> Q2{"s[i-1] là ô trống?"}
    Q2 -- "Có" --> L["Đặt xô ở i-1"]
    Q2 -- "Không" --> F(["Trả về -1"])
```

Ví dụ `"H.H.H.H"`: ưu tiên bên phải giúp mỗi xô nuôi hai con.

```mermaid
flowchart LR
    A["i=0: đặt xô ở 1<br/>HBH.H.H"] --> B["i=2: bên trái là xô, bỏ qua"]
    B --> C["i=4: đặt xô ở 5<br/>HBH.HBH"]
    C --> D["i=6: bên trái là xô, bỏ qua"]
    D --> R(["2 xô"])
```

Nếu ưu tiên bên trái, với `".H.H."` ta sẽ đặt xô ở vị trí 0 rồi ở vị trí 2, tốn 2 xô, trong khi chỉ cần 1 xô ở vị trí 2.

### Các bước giải

1. Chép chuỗi vào mảng ký tự để đánh dấu, `buckets = 0`.
2. Với mỗi `i` có `s[i] == 'H'`: nếu `s[i - 1]` là `'B'`, bỏ qua.
3. Ngược lại, nếu `s[i + 1]` là `'.'`, đặt `'B'` ở đó và tăng `buckets`.
4. Ngược lại, nếu `s[i - 1]` là `'.'`, đặt `'B'` ở đó và tăng `buckets`.
5. Nếu không bên nào được, trả về `-1`. Hết vòng lặp, trả về `buckets`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(n) cho bản sao có thể sửa (có thể giảm về O(1) nếu chỉ nhớ vị trí xô cuối cùng).

### Sau bài này bạn nên biết

- Khuôn mẫu tham lam khi duyệt trái sang phải: phần bên trái đã xong, nên lựa chọn **"đẩy về phía trước"** (sang phải) luôn có lợi ít nhất bằng.
- Kiểm tra biên `i - 1 ≥ 0` và `i + 1 < n` cẩn thận; chuỗi một ký tự `"H"` phải ra `-1`.
- Bài có thẻ DP: quy hoạch động cũng giải được, nhưng tham lam cho lời giải gọn và dễ chứng minh hơn.

### Bài nâng cao gợi ý

- [605. Can Place Flowers](#p0605): đặt vật vào ô trống với ràng buộc hàng xóm, tham lam trái sang phải.
- [2209. Minimum White Tiles After Covering With Carpets](10-quy-hoach-dong.md#p2209): phủ chuỗi bằng thảm, cần quy hoạch động.
- [763. Partition Labels](#p0763): tham lam duyệt một lượt, quyết định dựa trên những gì phía trước.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy, String)
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Dynamic Programming, Greedy, String)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Dynamic Programming, Greedy, String)
- [1578. Minimum Time to Make Rope Colorful](#p1578) (Dynamic Programming, Greedy, String)
- [2311. Longest Binary Subsequence Less Than or Equal to K](10-quy-hoach-dong.md#p2311) (Dynamic Programming, Greedy, String)
- [2472. Maximum Number of Non-overlapping Palindrome Substrings](10-quy-hoach-dong.md#p2472) (Dynamic Programming, Greedy, String)

---

## <a id="p2087"></a>2087. Minimum Cost Homecoming of a Robot in a Grid

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-homecoming-of-a-robot-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../medium/2087-minimum-cost-homecoming-of-a-robot-in-a-grid/)

### Bài toán hỏi gì

Một robot di chuyển từng ô (lên, xuống, trái, phải) trên lưới, từ ô xuất phát về ô nhà. Đi vào một ô thuộc hàng `r` bằng bước dọc tốn `rowCosts[r]`; đi vào một ô thuộc cột `c` bằng bước ngang tốn `colCosts[c]`. Mọi chi phí đều không âm. Tìm tổng chi phí nhỏ nhất để về nhà.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCost(startPos: int[], homePos: int[], rowCosts: int[], colCosts: int[]) → int`

```text
startPos = [1, 0]
homePos = [2, 3]
rowCosts = [5, 4, 3]
colCosts = [8, 2, 6, 7]
→ 18

startPos = [0, 0], homePos = [0, 0], rowCosts = [5], colCosts = [26]
→ 0

startPos = [2, 3]
homePos = [0, 0]
rowCosts = [1, 2, 3]
colCosts = [4, 5, 6, 7]
→ 18
```

### Cách nghĩ

- **Phản xạ đầu tiên:** lưới, chi phí, đường đi ngắn nhất, vậy dùng **Dijkstra**? Đúng, nhưng lưới tới 10^5 × 10^5 ô, không thể chạy.
- **Câu hỏi mở khóa:** chi phí chỉ phụ thuộc vào **hàng hoặc cột được bước vào**, không phụ thuộc vị trí chính xác. Vậy có những khoản chi phí nào **không thể tránh** được?
- Để đi từ hàng `r0` tới hàng `r1`, mọi đường đi phải bước vào **mỗi hàng nằm giữa** (sau `r0`, tính cả `r1`) ít nhất một lần, bằng một bước dọc. Tương tự cho các cột. Đó là chi phí tối thiểu bắt buộc.
- Đường đi thẳng (đi dọc tới `r1`, rồi đi ngang tới `c1`) trả **đúng mỗi khoản bắt buộc một lần** và không trả gì thêm. Mọi bước đi vòng chỉ cộng thêm chi phí không âm. Vậy đường thẳng là tối ưu.
- **Bài học lớn:** trước khi dùng thuật toán đồ thị nặng, hãy xem cấu trúc chi phí có cho phép **tách độc lập** từng chiều không.

### Kiến thức cần có trước

- Lập luận chặn dưới: chỉ ra chi phí tối thiểu bắt buộc, rồi chỉ ra một lời giải đạt đúng chặn đó.
- Tham lam trên lưới, tách chiều dọc và chiều ngang (xem [62. Unique Paths](10-quy-hoach-dong.md#p0062) cho cách nhìn tách hai chiều).

### Ý tưởng và sơ đồ

Ví dụ `startPos = [1, 0]`, `homePos = [2, 3]`, `rowCosts = [5, 4, 3]`, `colCosts = [8, 2, 6, 7]`:

```mermaid
flowchart LR
    S["(1, 0)"] -- "xuống hàng 2: +3" --> A["(2, 0)"]
    A -- "sang cột 1: +2" --> B["(2, 1)"]
    B -- "sang cột 2: +6" --> C["(2, 2)"]
    C -- "sang cột 3: +7" --> H(["(2, 3) tổng 18"])
```

Vì sao không có đường nào rẻ hơn:

```mermaid
flowchart TD
    P["Mọi đường từ (r0, c0) đến (r1, c1)"] --> R["Phải bước vào mỗi hàng giữa r0 và r1<br/>ít nhất một lần"]
    P --> C["Phải bước vào mỗi cột giữa c0 và c1<br/>ít nhất một lần"]
    R --> LB["Chặn dưới = tổng rowCosts các hàng đó<br/>+ tổng colCosts các cột đó"]
    C --> LB
    LB --> ST(["Đường thẳng đạt đúng chặn dưới<br/>nên là tối ưu"])
```

### Các bước giải

1. Đặt `r = startPos[0]`. Trong khi `r != homePos[0]`: bước `r` một đơn vị về phía `homePos[0]` và cộng `rowCosts[r]`.
2. Đặt `c = startPos[1]`. Trong khi `c != homePos[1]`: bước `c` một đơn vị về phía `homePos[1]` và cộng `colCosts[c]`.
3. Trả về tổng. Hàng và cột xuất phát không bị tính phí.

### Độ phức tạp

- **Thời gian:** O(m + n), nhiều nhất duyệt hết số hàng và số cột.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Chặn dưới + lời giải đạt chặn** là cách chứng minh tối ưu gọn gàng nhất cho nhiều bài tham lam.
- Không phải bài lưới có chi phí nào cũng cần Dijkstra: khi chi phí tách được theo từng chiều, đáp án là tổng đơn giản.
- Chú ý chiều đi: robot có thể phải đi lên hoặc sang trái, nên bước là `+1` hoặc `-1`; ô xuất phát không được tính, ô nhà thì có.
- Điều kiện "chi phí không âm" là then chốt; nếu có chi phí âm, đi vòng có thể có lợi.

### Bài nâng cao gợi ý

- [64. Minimum Path Sum](10-quy-hoach-dong.md#p0064): đường đi chi phí nhỏ nhất trên lưới khi chỉ đi phải/xuống, cần quy hoạch động.
- [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631): chi phí phụ thuộc cặp ô liền kề, phải dùng Dijkstra hoặc tìm nhị phân.
- [2120. Execution of All Suffix Instructions Staying in a Grid](12-ma-tran-khoang-mo-phong.md#p2120): mô phỏng robot trên lưới theo chuỗi lệnh.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p2099"></a>2099. Find Subsequence of Length K With the Largest Sum

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/) · [Lời giải 4 ngôn ngữ](../../easy/2099-find-subsequence-of-length-k-with-the-largest-sum/)

### Bài toán hỏi gì

Chọn ra `k` phần tử của một mảng, giữ nguyên thứ tự xuất hiện của chúng, sao cho tổng lớn nhất. Trả về các phần tử đã chọn; nếu có nhiều cách chọn tốt nhất thì cách nào cũng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSubsequence(nums: int[], k: int) → int[]`

```text
nums = [2, 1, 3, 3], k = 2
→ [3, 3]

nums = [-1, -2, 3, 4], k = 3
→ [-1, 3, 4]

nums = [3, 4, 3, 3], k = 2
→ [3, 4]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** xét mọi dãy con độ dài `k`, có `C(n, k)` dãy. Quá nhiều.
- **Câu hỏi mở khoá:** điều kiện "giữ thứ tự" có thực sự **hạn chế** việc chọn không? Không: dãy con được phép bỏ qua bất kỳ phần tử nào, nên **mọi** tập `k` vị trí đều là một dãy con hợp lệ. Thứ tự chỉ ảnh hưởng tới cách **in** kết quả, không ảnh hưởng tới việc **chọn**.
- Vậy tổng lớn nhất đến từ `k` giá trị lớn nhất. Việc còn lại là nhớ **vị trí** của chúng để xếp lại đúng thứ tự gốc.
- **Kỹ thuật:** sắp xếp các **chỉ số** theo giá trị giảm dần, lấy `k` chỉ số đầu, sắp các chỉ số đó tăng dần rồi đọc giá trị. Ghi chỉ số thay vì giá trị là chìa khoá để không mất thông tin thứ tự.

### Kiến thức cần có trước

- Dãy con (subsequence) khác đoạn con (subarray): dãy con được bỏ phần tử, đoạn con phải liền nhau.
- Sắp xếp với khoá tuỳ chỉnh (sắp chỉ số theo giá trị).
- Tuỳ chọn: hàng đợi ưu tiên (heap) để lấy `k` phần tử lớn nhất.

### Ý tưởng và sơ đồ

Ví dụ `nums = [-1, -2, 3, 4]`, `k = 3`:

```mermaid
flowchart LR
    A["Chỉ số 0..3<br/>giá trị -1, -2, 3, 4"] --> B["Sắp theo giá trị giảm<br/>chỉ số 3, 2, 0, 1"]
    B --> C["Lấy 3 chỉ số đầu<br/>3, 2, 0"]
    C --> D["Sắp lại tăng dần<br/>0, 2, 3"]
    D --> R(["[-1, 3, 4]"])
```

Hai giai đoạn tách biệt: **chọn** theo giá trị, **xuất** theo vị trí.

```mermaid
flowchart TD
    Q["Dãy con độ dài k"] --> P{"Thứ tự có giới hạn<br/>việc chọn không?"}
    P -- "không: bỏ phần tử tuỳ ý" --> S["Chọn k giá trị lớn nhất"]
    S --> O["Giữ chỉ số để xuất<br/>theo thứ tự gốc"]
```

### Các bước giải

1. Tạo danh sách chỉ số `0..n-1`, sắp theo `nums[i]` giảm dần.
2. Giữ `k` chỉ số đầu tiên.
3. Sắp các chỉ số đó tăng dần.
4. Trả về `nums[i]` cho từng chỉ số đã giữ.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp. Dùng min-heap kích thước `k` thì còn O(n log k).
- **Bộ nhớ:** O(n) cho mảng chỉ số.

### Sau bài này bạn nên biết

- **Hỏi xem ràng buộc có thật sự ràng buộc không:** "giữ thứ tự" nghe như khó, nhưng với dãy con nó gần như vô hại. Nhiều bài dễ hơn vẻ ngoài vì lý do này.
- **Sắp chỉ số, đừng sắp giá trị** khi sau đó còn cần vị trí gốc; đây là mẹo dùng lại rất nhiều.
- **Top-k:** sắp xếp (O(n log n)), heap kích thước `k` (O(n log k)), hoặc quickselect (trung bình O(n)) đều dùng được; chọn theo kích thước dữ liệu.
- Khi có giá trị bằng nhau, nhiều đáp án cùng đúng; kiểm thử phải kiểm tra tính chất (độ dài `k`, là dãy con, đạt tổng lớn nhất).

### Bài nâng cao gợi ý

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): tìm phần tử lớn thứ `k`, nền tảng của heap và quickselect.
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): top-k nhưng theo tần suất, kết hợp bảng băm với heap.
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): top-k theo một khoá tự định nghĩa (khoảng cách).

### Bài liên quan (cùng tag)

- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [1338. Reduce Array Size to The Half](#p1338) (Array, Hash Table, Heap (Priority Queue), Sorting)

---

## <a id="p2126"></a>2126. Destroying Asteroids

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/destroying-asteroids/) · [Lời giải 4 ngôn ngữ](../../medium/2126-destroying-asteroids/)

### Bài toán hỏi gì

Một hành tinh có khối lượng ban đầu cho trước, có thể va chạm với các tiểu hành tinh theo **bất kỳ thứ tự nào**. Nếu khối lượng hành tinh không nhỏ hơn tiểu hành tinh, nó phá huỷ và hấp thụ khối lượng đó; ngược lại hành tinh bị phá huỷ. Hỏi có thứ tự nào phá huỷ được tất cả không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `asteroidsDestroyed(mass: int, asteroids: int[]) → bool`

```text
mass = 10, asteroids = [3, 9, 19, 5, 21]
→ true

mass = 5, asteroids = [4, 9, 23, 4]
→ false

mass = 1, asteroids = [1]
→ true
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị: n! cách, vô vọng.
- **Quan sát 1:** phá huỷ một tiểu hành tinh **không bao giờ gây hại**: hành tinh chỉ nặng thêm. Vậy không có lý do gì để "để dành" một tiểu hành tinh dễ.
- **Quan sát 2:** nếu hành tinh phá được bất kỳ tiểu hành tinh nào lúc này, nó chắc chắn phá được tiểu hành tinh **nhỏ nhất**. Chọn cái nhỏ nhất vừa an toàn nhất, vừa cho khối lượng mới mà mọi lựa chọn khác cũng không làm tốt hơn về khả năng tiếp tục.
- **Lập luận trao đổi:** giả sử có một thứ tự thành công nào đó. Đổi chỗ để cái nhỏ nhất lên đầu vẫn thành công, vì mỗi tiểu hành tinh sau đó gặp một hành tinh nặng ít nhất bằng trước. Lặp lại, ta được thứ tự tăng dần.
- Ngược lại, nếu hành tinh thua tiểu hành tinh nhỏ nhất còn lại thì nó thua mọi cái còn lại: có thể dừng ngay và trả `false`.
- Vậy: **sắp xếp tăng dần rồi hấp thụ lần lượt**.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Ý tưởng tham lam và lập luận trao đổi (exchange argument), như ở [455. Assign Cookies](02-hai-con-tro.md#p0455).

### Ý tưởng và sơ đồ

Ví dụ `mass = 10`, `asteroids = [3, 9, 19, 5, 21]`, sau khi sắp xếp: `[3, 5, 9, 19, 21]`:

```mermaid
flowchart LR
    M0["10"] -- "≥ 3" --> M1["13"] -- "≥ 5" --> M2["18"] -- "≥ 9" --> M3["27"] -- "≥ 19" --> M4["46"] -- "≥ 21" --> M5(["67: true"])
```

Ví dụ thất bại `mass = 5`, `asteroids = [4, 9, 23, 4]` → `[4, 4, 9, 23]`:

```mermaid
flowchart LR
    A["5"] -- "≥ 4" --> B["9"] -- "≥ 4" --> C["13"] -- "≥ 9" --> D["22"] -- "22 < 23" --> F(["false"])
```

Quyết định ở mỗi bước:

```mermaid
flowchart TD
    S["Lấy tiểu hành tinh nhỏ nhất còn lại a"] --> Q{"mass ≥ a?"}
    Q -- "Không" --> F(["false: mọi cái còn lại đều ≥ a"])
    Q -- "Có" --> U["mass += a"]
    U --> H{"Còn tiểu hành tinh?"}
    H -- "Còn" --> S
    H -- "Hết" --> T(["true"])
```

### Các bước giải

1. Sắp xếp `asteroids` tăng dần.
2. Với mỗi `a`: nếu `mass < a` trả về `false`; ngược lại `mass += a`.
3. Trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; vòng lặp O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) thêm nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi một hành động **chỉ làm trạng thái tốt lên**, hãy làm những hành động dễ nhất trước: đó là tín hiệu của tham lam theo thứ tự tăng dần.
- **Lập luận trao đổi** là công cụ chuẩn để chứng minh một thứ tự tham lam là tối ưu.
- **Tràn số:** khối lượng có thể lên tới khoảng 10^5 + 10^5 · 10^5 ≈ 10^10, vượt `int`; C# dùng `long`, JS/TS an toàn vì số thực 64 bit biểu diễn chính xác số nguyên tới 2^53.

### Bài nâng cao gợi ý

- [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam sau khi sắp xếp, ghép nhỏ với nhỏ.
- [1798. Maximum Number of Consecutive Values You Can Make](#p1798): cùng mẫu "khối lượng tích luỹ hấp thụ phần tử nhỏ nhất".
- [330. Patching Array](#p0330): mẫu "tầm với tích luỹ" ở mức khó, phải tự thêm phần tử khi bị hụt.
- [502. IPO](#p0502): cũng tích luỹ vốn, nhưng phải chọn bằng hàng đợi ưu tiên.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2131"></a>2131. Longest Palindrome by Concatenating Two Letter Words

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/) · [Lời giải 4 ngôn ngữ](../../medium/2131-longest-palindrome-by-concatenating-two-letter-words/)

### Bài toán hỏi gì

Cho nhiều từ, mỗi từ đúng hai chữ cái. Chọn một số từ (mỗi từ dùng tối đa một lần), sắp theo thứ tự tuỳ ý rồi nối lại để được một xâu đối xứng (palindrome). Tìm độ dài lớn nhất có thể; nếu không ghép được gì thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestPalindrome(words: string[]) → int`

```text
words = ["lc", "cl", "gg"]
→ 6

words = ["ab", "ty", "yt", "lc", "cl", "ab"]
→ 8

words = ["cc", "ll", "xx"]
→ 2
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con và mọi thứ tự, rồi kiểm tra đối xứng. Số khả năng bùng nổ theo cấp giai thừa, không khả thi.
- **Nhìn vào cấu trúc kết quả:** xâu kết quả được chia thành các "khối" hai chữ cái. Xâu đối xứng nghĩa là khối thứ `i` từ trái phải là **đảo ngược** của khối thứ `i` từ phải. Vậy các khối đi theo **cặp gương**: `xy` ở bên trái thì `yx` ở vị trí đối xứng bên phải.
- Câu hỏi trở thành: *có bao nhiêu cặp gương ta lập được?* Đây là bài toán **đếm**, không phải bài toán sắp xếp. Thứ tự các cặp không quan trọng.
- Hai loại từ:
  - `xy` với `x ≠ y`: chỉ ghép được với `yx`. Số cặp là `min(cnt[xy], cnt[yx])`.
  - `xx` (hai chữ giống nhau): tự là gương của chính nó, nên ghép hai bản `xx` với nhau, được `cnt[xx] // 2` cặp.
- **Phần giữa:** một từ `xx` đứng một mình ở chính giữa vẫn đối xứng. Nếu có loại `xx` nào còn dư một bản (số lượng lẻ), ta được thêm 2 ký tự, nhưng **chỉ một lần**, vì chính giữa chỉ có một chỗ.
- Tham lam ở đây an toàn: lập càng nhiều cặp càng tốt không bao giờ chặn đường các cặp khác, vì mỗi loại từ chỉ ghép với đúng một loại.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm (`Counter`, `Map`, `Dictionary`).
- Tính chất xâu đối xứng, như [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (cùng ý "cặp + một phần tử ở giữa").

### Ý tưởng và sơ đồ

Phân loại mỗi từ khi duyệt bảng đếm:

```mermaid
flowchart TD
    W["Từ w với số lượng c"] --> Q{"w[0] == w[1]?"}
    Q -- "Có (dạng xx)" --> A["Cộng 4 × (c // 2)"]
    A --> O{"c lẻ?"}
    O -- "Có" --> M["Đánh dấu: có thể đặt ở giữa"]
    Q -- "Không (dạng xy)" --> X{"x < y?"}
    X -- "Có" --> P["Cộng 4 × min(c, cnt[yx])"]
    X -- "Không" --> S["Bỏ qua: đã tính ở yx"]
```

Ví dụ `["ab","ty","yt","lc","cl","ab"]`: cặp `ty/yt` và `lc/cl` mỗi cặp góp 4; `ab` không có `ba` nên không góp gì. Kết quả 8, chẳng hạn `"tylcclyt"`.

```mermaid
flowchart LR
    L1["ty"] --- L2["lc"] --- MID["(giữa trống)"] --- R2["cl"] --- R1["yt"]
```

Điều kiện `x < y` giúp mỗi cặp gương chỉ được tính **một lần**: khi gặp `yx` sau đó, ta bỏ qua.

### Các bước giải

1. Đếm số lần xuất hiện của mỗi từ.
2. Với từ `xy` có `x < y`: cộng `4 * min(cnt[xy], cnt[yx])`.
3. Với từ `xx`: cộng `4 * (cnt // 2)`; nếu `cnt` lẻ, đánh dấu có phần giữa.
4. Nếu có phần giữa, cộng thêm 2. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm và một lượt duyệt bảng (tối đa 26 × 26 khoá).
- **Bộ nhớ:** O(min(n, 676)) cho bảng đếm.

### Sau bài này bạn nên biết

- Bài "sắp xếp để thành palindrome" thường quy về **đếm cặp + tối đa một phần tử giữa**.
- Khi một đối tượng chỉ ghép được với đúng một loại khác, tham lam theo `min` là tối ưu.
- Cẩn thận đếm đôi: dùng một quy ước thứ tự (`x < y`) để mỗi cặp chỉ cộng một lần.
- Phần giữa chỉ cộng **một** lần dù có nhiều loại `xx` với số lượng lẻ.

### Bài nâng cao gợi ý

- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409): cùng tư duy trên từng ký tự thay vì từng khối hai chữ.
- [1400. Construct K Palindrome Strings](04-xu-ly-chuoi.md#p1400): đếm số ký tự lẻ để biết chia được bao nhiêu xâu đối xứng.
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336): ghép hai từ độ dài bất kỳ thành palindrome, cần thêm tra cứu tiền tố/hậu tố.

### Bài liên quan (cùng tag)

- [3035. Maximum Palindromes After Operations](01-mang-va-bang-bam.md#p3035) (Array, Counting, Greedy, Hash Table, String)
- [621. Task Scheduler](#p0621) (Array, Counting, Greedy, Hash Table)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Counting, Hash Table, String)
- [767. Reorganize String](#p0767) (Counting, Greedy, Hash Table, String)
- [811. Subdomain Visit Count](01-mang-va-bang-bam.md#p0811) (Array, Counting, Hash Table, String)
- [819. Most Common Word](01-mang-va-bang-bam.md#p0819) (Array, Counting, Hash Table, String)

---

## <a id="p2136"></a>2136. Earliest Possible Day of Full Bloom

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/earliest-possible-day-of-full-bloom/) · [Lời giải 4 ngôn ngữ](../../hard/2136-earliest-possible-day-of-full-bloom/)

### Bài toán hỏi gì

Có `n` hạt giống; mỗi hạt cần một số ngày công để gieo (một người làm, mỗi ngày làm cho một hạt, có thể xen kẽ giữa các hạt), sau khi gieo xong thì tự lớn thêm một số ngày rồi nở hoa. Tìm ngày sớm nhất mà mọi hạt đều đã nở.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `earliestFullBloom(plantTime: int[], growTime: int[]) → int`

```text
plantTime = [1, 4, 3], growTime = [2, 3, 1]
→ 9

plantTime = [1, 2, 3, 2], growTime = [2, 1, 2, 1]
→ 9

plantTime = [1], growTime = [1]
→ 2
```

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự gieo (n!), hoặc thậm chí mọi cách xen kẽ ngày công. Không khả thi.
- **Bước 1: bỏ việc xen kẽ.** Nếu đang gieo dở hạt A mà chuyển sang hạt B, thì gieo trọn A trước rồi mới tới B làm A xong sớm hơn và B không trễ hơn. Vậy chỉ cần chọn **thứ tự** gieo từng hạt trọn vẹn.
- **Bước 2: cái gì cố định, cái gì thay đổi?** Tổng số ngày gieo luôn bằng `sum(plantTime)` dù thứ tự thế nào: người làm vườn không bao giờ nghỉ. Thứ thay đổi là thời gian lớn của mỗi hạt **chồng lên** thời gian gieo các hạt sau được bao nhiêu.
- **Trực giác:** hạt lớn lâu nên gieo sớm, để nó lớn trong lúc ta gieo các hạt khác. Hạt lớn nhanh để cuối, phần "đuôi" sau khi gieo xong toàn bộ là ngắn nhất.
- **Chứng minh bằng hoán đổi (exchange argument):** giả sử hai hạt kề nhau A rồi B với `grow[A] < grow[B]`, và B gieo xong ở ngày `t`. Khi đó A nở ở `t - plant[B] + grow[A]`, B nở ở `t + grow[B]`; cặp xong lúc `t + grow[B]`. Đổi thành B rồi A: B nở ở `t - plant[A] + grow[B]`, A nở ở `t + grow[A]`, cả hai đều **sớm hơn** `t + grow[B]`. Các hạt khác không bị ảnh hưởng. Vậy đổi chỗ không bao giờ làm tệ hơn, và thứ tự **giảm dần theo thời gian lớn** là tối ưu.

### Kiến thức cần có trước

- Sắp xếp theo khoá tuỳ chỉnh (sắp chỉ số theo mảng khác).
- Lập luận tham lam bằng hoán đổi hai phần tử kề nhau, như trong [1029. Two City Scheduling](#p1029).

### Ý tưởng và sơ đồ

Ví dụ `plant = [1, 4, 3]`, `grow = [2, 3, 1]`. Sắp theo `grow` giảm dần: hạt 1 (grow 3), hạt 0 (grow 2), hạt 2 (grow 1):

```mermaid
flowchart LR
    H1["Gieo hạt 1: ngày 1-4<br/>nở ngày 4 + 3 = 7"] --> H0["Gieo hạt 0: ngày 5<br/>nở ngày 5 + 2 = 7"]
    H0 --> H2["Gieo hạt 2: ngày 6-8<br/>nở ngày 8 + 1 = 9"]
    H2 --> R(["max = 9"])
```

Nếu đảo ngược thứ tự (lớn nhanh trước), phần lớn lâu nhất rơi vào cuối: hạt 1 gieo xong ngày 8 rồi lớn thêm 3, nở ngày 11. Sơ đồ so sánh hai cách xếp một cặp hạt:

```mermaid
flowchart TD
    Q{"Cặp kề nhau A, B<br/>với grow[A] < grow[B]"} --> AB["Thứ tự A → B<br/>cặp xong ở t + grow[B]"]
    Q --> BA["Thứ tự B → A<br/>B xong t - plant[A] + grow[B]<br/>A xong t + grow[A]"]
    AB --> C{"So sánh"}
    BA --> C
    C --> W(["B → A không bao giờ muộn hơn<br/>⇒ sắp grow giảm dần"])
```

### Các bước giải

1. Tạo danh sách chỉ số và sắp theo `growTime` giảm dần.
2. Duyệt theo thứ tự đó, cộng dồn `day += plantTime[i]` (ngày gieo xong hạt `i`).
3. Hạt `i` nở ở `day + growTime[i]`; cập nhật giá trị lớn nhất.
4. Trả về giá trị lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần duyệt O(n).
- **Bộ nhớ:** O(n) cho mảng chỉ số.

### Sau bài này bạn nên biết

- Với bài lập lịch "một máy làm tuần tự, sau đó việc tự chạy song song", tham lam theo **phần tự chạy giảm dần** là mẫu kinh điển.
- Cách chứng minh tham lam phổ biến nhất: **hoán đổi hai phần tử kề nhau** và chỉ ra không tệ hơn.
- Thời gian gieo không ảnh hưởng tới thứ tự tối ưu, một điều thoạt nghe có vẻ lạ; hãy tự kiểm tra bằng ví dụ nhỏ.
- Khi sắp chỉ số theo mảng khác trong JS/TS, nhớ truyền hàm so sánh số (`b - a`), vì `sort` mặc định so sánh chuỗi.

### Bài nâng cao gợi ý

- [1029. Two City Scheduling](#p1029): tham lam theo hiệu chi phí, chứng minh bằng hoán đổi.
- [1665. Minimum Initial Energy to Finish Tasks](#p1665): sắp xếp công việc theo một hiệu số, cùng kiểu lập luận.
- [630. Course Schedule III](#p0630): lập lịch có hạn chót, tham lam kết hợp hàng đợi ưu tiên.
- [621. Task Scheduler](#p0621): lập lịch với thời gian nghỉ bắt buộc giữa các việc cùng loại.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2139"></a>2139. Minimum Moves to Reach Target Score

**Độ khó:** Trung bình · **Tag:** Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-reach-target-score/) · [Lời giải 4 ngôn ngữ](../../medium/2139-minimum-moves-to-reach-target-score/)

### Bài toán hỏi gì

Bắt đầu từ số 1, mỗi bước được cộng thêm 1 hoặc nhân đôi, nhưng nhân đôi chỉ được dùng tối đa `maxDoubles` lần. Tìm số bước ít nhất để đạt đúng giá trị `target`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minMoves(target: int, maxDoubles: int) → int`

```text
target = 5, maxDoubles = 0
→ 4

target = 19, maxDoubles = 2
→ 7

target = 10, maxDoubles = 4
→ 4
```

### Cách nghĩ

- **Ngây thơ:** BFS trên trạng thái (giá trị, số lần nhân đôi đã dùng). Với `target` tới 10^9, số trạng thái quá lớn.
- **Đi xuôi khó, đi ngược dễ:** từ 1 đi lên, mỗi bước có hai lựa chọn và không rõ nên nhân đôi lúc nào. Đi ngược từ `target` về 1, hai phép thành "trừ 1" và "chia đôi" (chỉ khi chẵn). Lúc này lựa chọn gần như bị **ép buộc**: số lẻ thì chỉ có thể trừ 1.
- **Khi nào nên dùng phép chia đôi?** Chia đôi một số lớn tiết kiệm nhiều bước hơn chia đôi một số nhỏ (từ `2x` về `x` bỏ qua `x` lần trừ 1). Đi ngược thì số đang lớn nhất ở đầu, nên **dùng chia đôi ngay khi có thể** là tham lam đúng.
- **Khi hết lượt chia đôi:** chỉ còn trừ 1, và số bước còn lại là `target - 1`, cộng thẳng một lần thay vì lặp tới 10^9 lần. Đây là chi tiết quyết định thời gian chạy.
- **Trường hợp số lẻ:** trừ 1 để thành chẵn rồi mới chia; mỗi lần chia đôi tốn tối đa 2 bước, nên vòng lặp chạy O(min(maxDoubles, log target)) lần.

### Kiến thức cần có trước

- Tư duy "đi ngược từ đích" để biến lựa chọn thành bắt buộc, như [991. Broken Calculator](05-toan-va-bit.md#p0991).
- Tính chất chẵn/lẻ và phép chia nguyên.

### Ý tưởng và sơ đồ

Quy tắc ở mỗi bước khi đi ngược:

```mermaid
flowchart TD
    S{"target > 1 và<br/>còn lượt chia đôi?"} -- "Không" --> E(["Trả về moves + target - 1"])
    S -- "Có" --> P{"target lẻ?"}
    P -- "Có" --> M["target -= 1"]
    P -- "Không" --> H["target /= 2<br/>maxDoubles -= 1"]
    M --> C["moves += 1"]
    H --> C
    C --> S
```

Ví dụ `target = 19`, `maxDoubles = 2`:

```mermaid
flowchart LR
    A["19 (lẻ)"] -- "trừ 1" --> B["18"]
    B -- "chia đôi" --> C["9 (lẻ)"]
    C -- "trừ 1" --> D["8"]
    D -- "chia đôi<br/>hết lượt" --> E["4"]
    E -- "trừ 1 ba lần" --> F(["1: tổng 4 + 3 = 7 bước"])
```

### Các bước giải

1. Đặt `moves = 0`.
2. Khi `target > 1` và `maxDoubles > 0`: nếu `target` lẻ thì trừ 1; nếu chẵn thì chia đôi và giảm `maxDoubles`. Mỗi lần tăng `moves`.
3. Trả về `moves + (target - 1)`.

### Độ phức tạp

- **Thời gian:** O(min(maxDoubles, log target)): mỗi lần chia đôi kèm tối đa một lần trừ 1.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đi xuôi có nhiều lựa chọn, thử **đi ngược**: các phép nghịch đảo thường có ràng buộc (chỉ chia được khi chẵn) làm lựa chọn trở nên hiển nhiên.
- Tham lam "dùng tài nguyên quý (phép nhân đôi) ở nơi giá trị lớn nhất".
- Đừng mô phỏng từng bước một khi phần còn lại có công thức đóng (`target - 1`); đó là khác biệt giữa O(log n) và O(n).
- Điều kiện `target > 1` cần đứng cùng điều kiện còn lượt, nếu không sẽ chia `1` hoặc trả về số âm.

### Bài nâng cao gợi ý

- [991. Broken Calculator](05-toan-va-bit.md#p0991): cùng ý đi ngược với phép nhân đôi và trừ 1, không giới hạn số lần.
- [397. Integer Replacement](05-toan-va-bit.md#p0397): đi về 1 với số lẻ được chọn cộng hoặc trừ 1, tham lam tinh tế hơn.
- [1342. Number of Steps to Reduce a Number to Zero](05-toan-va-bit.md#p1342): phiên bản nhập môn của chia đôi / trừ 1.
- [650. 2 Keys Keyboard](10-quy-hoach-dong.md#p0650): tối thiểu thao tác sao chép/dán, quy về phân tích thừa số.

### Bài liên quan (cùng tag)

- [670. Maximum Swap](05-toan-va-bit.md#p0670) (Greedy, Math)
- [738. Monotone Increasing Digits](05-toan-va-bit.md#p0738) (Greedy, Math)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Greedy, Math)
- [910. Smallest Range II](05-toan-va-bit.md#p0910) (Greedy, Math)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Greedy, Math)
- [991. Broken Calculator](05-toan-va-bit.md#p0991) (Greedy, Math)

---

## <a id="p2145"></a>2145. Count the Hidden Sequences

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-hidden-sequences/) · [Lời giải 4 ngôn ngữ](../../medium/2145-count-the-hidden-sequences/)

### Bài toán hỏi gì

Ta biết hiệu giữa từng cặp số liên tiếp của một dãy số nguyên bị giấu, và biết mọi số trong dãy phải nằm trong đoạn `[lower, upper]`. Đếm xem có bao nhiêu dãy hợp lệ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numberOfArrays(differences: int[], lower: int, upper: int) → int`

```text
differences = [1, -3, 4], lower = 1, upper = 6
→ 2

differences = [3, -4, 5, 1, -2], lower = -4, upper = 5
→ 4

differences = [4, -7, 2], lower = 3, upper = 6
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi giá trị đầu từ `lower` tới `upper`, mỗi lần dựng lại cả dãy và kiểm tra: O((upper - lower) · n), có thể tới 10^10 phép tính.
- **Quan sát then chốt:** các hiệu đã cố định **hình dạng** của dãy. Đổi giá trị đầu chỉ **tịnh tiến** cả dãy lên hoặc xuống, hình dạng không đổi. Vậy câu hỏi trở thành: có bao nhiêu cách đặt một "khối" có chiều cao cố định vào trong một "khung" cho trước?
- Đặt số đầu bằng 0, tổng tiền tố cho ta toàn bộ hình dạng. Khối trải từ giá trị nhỏ nhất `lo` tới lớn nhất `hi`, chiều cao `hi - lo`. Khung cao `upper - lower`. Số vị trí đặt được là `(upper - lower) - (hi - lo) + 1`, hoặc 0 nếu khối cao hơn khung.
- Không cần lưu cả dãy, chỉ cần theo dõi tổng chạy, min và max.

### Kiến thức cần có trước

- Tổng tiền tố (prefix sum).
- Đếm số số nguyên trong một đoạn: đoạn `[a, b]` có `b - a + 1` số.
- Tràn số: tổng tiền tố có thể tới 10^10, C# dùng `long`.

### Ý tưởng và sơ đồ

Với hiệu `[1, -3, 4]`, `lower = 1`, `upper = 6`. Cố định số đầu là 0:

```mermaid
flowchart LR
    A["0"] -- "+1" --> B["1"]
    B -- "-3" --> C["-2"]
    C -- "+4" --> D["2"]
    D --> R["lo = -2, hi = 2<br/>chiều cao 4"]
```

So chiều cao của khối với chiều cao của khung:

```mermaid
flowchart TD
    H["Khối cao hi - lo = 4<br/>Khung cao upper - lower = 5"] --> Q{"4 > 5 ?"}
    Q -- "Có" --> Z(["0 dãy"])
    Q -- "Không" --> K(["5 - 4 + 1 = 2 dãy"])
```

Hai dãy đó là `[3, 4, 1, 5]` và `[4, 5, 2, 6]`.

### Các bước giải

1. Khởi tạo `cur = lo = hi = 0`.
2. Với mỗi hiệu `d`: `cur += d`, cập nhật `lo`, `hi`.
3. Nếu `hi - lo > upper - lower` thì trả về 0 ngay (chiều cao chỉ có thể tăng).
4. Trả về `(upper - lower) - (hi - lo) + 1`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi dữ liệu chỉ xác định **hiệu**, đáp án thường "đúng tới một phép tịnh tiến": cố định một điểm bằng 0 rồi suy ra phần còn lại.
- Chuyển bài toán đếm thành **hình học một chiều**: đặt đoạn dài L vào đoạn dài M có `M - L + 1` cách.
- Dừng sớm khi điều kiện đã chắc chắn thất bại giúp tránh tràn số trong ngôn ngữ dùng `int`.

### Bài nâng cao gợi ý

- [1413. Minimum Value to Get Positive Step by Step Sum](18-mang-cong-don-va-cay-fenwick.md#p1413): cùng ý tưởng theo dõi min của tổng tiền tố để chọn giá trị đầu.
- [1732. Find the Highest Altitude](12-ma-tran-khoang-mo-phong.md#p1732): phiên bản dễ, chỉ cần max của tổng tiền tố.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): mảng hiệu và tổng tiền tố để kiểm tra giới hạn sức chứa.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p2171"></a>2171. Removing Minimum Number of Magic Beans

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Enumeration, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/removing-minimum-number-of-magic-beans/) · [Lời giải 4 ngôn ngữ](../../medium/2171-removing-minimum-number-of-magic-beans/)

### Bài toán hỏi gì

Có nhiều túi đậu. Ta chỉ được bớt đậu ra (không thêm vào) sao cho mọi túi còn đậu đều có số hạt bằng nhau. Tìm số hạt phải bớt ít nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumRemoval(beans: int[]) → int`

```text
beans = [4, 1, 6, 5]
→ 4

beans = [2, 10, 3, 2]
→ 7

beans = [7]
→ 0
```

### Cách nghĩ

- **Đổi góc nhìn:** bớt ít nhất tương đương **giữ lại nhiều nhất**. Đáp án = tổng số hạt − số hạt giữ lại lớn nhất.
- **Cố định mức chung `L`:** túi nào ít hơn `L` buộc phải đổ hết; túi nào có từ `L` trở lên thì bớt xuống còn đúng `L`. Số hạt giữ lại là `L × (số túi có ít nhất L hạt)`.
- **Ứng viên của `L`:** chỉ cần thử `L` bằng đúng kích thước một túi nào đó. Nếu `L` nằm giữa hai kích thước, nâng `L` lên kích thước túi kế tiếp vẫn giữ nguyên tập túi được giữ mà lại giữ được nhiều hạt hơn.
- **Ngây thơ:** với mỗi ứng viên, đếm số túi có ít nhất `L` hạt mất O(n), tổng O(n²).
- **Sắp xếp giải quyết việc đếm:** sau khi sắp tăng dần, với `L = beans[i]` thì đúng `n - i` túi (từ `i` tới cuối) có ít nhất `L` hạt. Số hạt giữ lại là `beans[i] × (n - i)`, tính O(1).

### Kiến thức cần có trước

- Sắp xếp và ý nghĩa của chỉ số trong mảng đã sắp.
- Mẫu "liệt kê ứng viên" (enumeration): đáp án tối ưu nằm trong một tập nhỏ giá trị.
- Tránh tràn số: tổng và tích có thể tới khoảng 10^10, cần số 64-bit.

### Ý tưởng và sơ đồ

Sau khi sắp, mỗi vị trí `i` là một ứng viên:

```mermaid
flowchart TD
    A["Sắp beans tăng dần, tính total"] --> B["Duyệt i từ 0 tới n-1"]
    B --> C["Chọn L = beans[i]:<br/>các túi trước i đổ hết<br/>các túi từ i trở đi còn L hạt"]
    C --> D["keep = max(keep, beans[i] × (n - i))"]
    D --> B
    B -- "xong" --> R(["total - keep"])
```

Ví dụ `beans = [4, 1, 6, 5]`, sắp thành `[1, 4, 5, 6]`, `total = 16`:

```mermaid
flowchart LR
    I0["i=0, L=1<br/>giữ 1 × 4 = 4"] --> I1["i=1, L=4<br/>giữ 4 × 3 = 12"]
    I1 --> I2["i=2, L=5<br/>giữ 5 × 2 = 10"]
    I2 --> I3["i=3, L=6<br/>giữ 6 × 1 = 6"]
    I3 --> R(["giữ tối đa 12, bớt 16 - 12 = 4"])
```

### Các bước giải

1. Sắp xếp `beans` tăng dần, tính tổng `total`.
2. Với mỗi `i`, tính `beans[i] × (n - i)` và giữ giá trị lớn nhất `keep`.
3. Trả về `total - keep`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; phần còn lại O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp (hoặc O(1) nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- **Tối thiểu bớt = tối đa giữ**: lật bài toán thường làm công thức gọn hơn.
- Khi đáp án phụ thuộc vào một "ngưỡng", hãy chứng minh ngưỡng tối ưu thuộc **tập giá trị đầu vào**, rồi liệt kê.
- Sau khi sắp xếp, "số phần tử ≥ a[i]" chính là `n - i`: mẹo này xuất hiện ở nhiều bài (ví dụ H-Index).
- Dùng `long`/64-bit cho tổng và tích để tránh tràn.

### Bài nâng cao gợi ý

- [274. H-Index](01-mang-va-bang-bam.md#p0274): cũng sắp xếp rồi dùng `n - i` làm số phần tử đủ lớn.
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838): chỉ được tăng thay vì giảm, kết hợp sắp xếp với cửa sổ trượt.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): đưa mọi phần tử về một giá trị chung, mức tối ưu là trung vị.
- [1846. Maximum Element After Decreasing and Rearranging](05-toan-va-bit.md#p1846): sắp xếp rồi tham lam khi chỉ được giảm.

### Bài liên quan (cùng tag)

- [2234. Maximum Total Beauty of the Gardens](#p2234) (Array, Enumeration, Greedy, Prefix Sum, Sorting)
- [1589. Maximum Sum Obtained of Any Permutation](18-mang-cong-don-va-cay-fenwick.md#p1589) (Array, Greedy, Prefix Sum, Sorting)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Greedy, Prefix Sum, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Greedy, Prefix Sum, Sorting)
- [2389. Longest Subsequence With Limited Sum](08-tim-kiem-nhi-phan.md#p2389) (Array, Greedy, Prefix Sum, Sorting)
- [2406. Divide Intervals Into Minimum Number of Groups](17-sap-xep-heap-chia-de-tri.md#p2406) (Array, Greedy, Prefix Sum, Sorting)

---

## <a id="p2178"></a>2178. Maximum Split of Positive Even Integers

**Độ khó:** Trung bình · **Tag:** Math, Backtracking, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-split-of-positive-even-integers/) · [Lời giải 4 ngôn ngữ](../../medium/2178-maximum-split-of-positive-even-integers/)

### Bài toán hỏi gì

Viết một số nguyên dương thành tổng của các số chẵn dương **đôi một khác nhau**, sao cho số lượng số hạng nhiều nhất có thể. Trả về một cách viết như vậy, hoặc danh sách rỗng nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumEvenSplit(finalSum: int) → int[]`

```text
finalSum = 12
→ [2, 4, 6]

finalSum = 7
→ []

finalSum = 28
→ [2, 4, 6, 16]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** quay lui thử mọi tập số chẵn có tổng bằng `finalSum`. Với `finalSum` tới 10^10 thì hoàn toàn bất khả thi.
- **Loại trừ trước:** tổng các số chẵn luôn chẵn, nên số lẻ trả về rỗng ngay.
- **Câu hỏi then chốt:** *muốn nhiều số hạng nhất thì mỗi số hạng nên lớn hay nhỏ?* Càng nhỏ càng tốt. Với `m` số chẵn khác nhau, tổng nhỏ nhất có thể là `2 + 4 + ... + 2m = m(m + 1)`. Vậy `m` không thể vượt quá số lớn nhất thỏa `m(m + 1) <= finalSum`: đây là **chặn trên**.
- **Đạt được chặn trên bằng tham lam:** lấy lần lượt 2, 4, 6, ... chừng nào phần còn lại vẫn ít nhất bằng số tiếp theo. Phần dư cuối cùng nhỏ hơn số tiếp theo lẽ ra được lấy, và vẫn chẵn. **Cộng dồn phần dư vào số hạng lớn nhất**: số đó chỉ lớn thêm, nên vẫn khác mọi số khác, và tổng khớp chính xác.
- Bài thuộc dạng "chứng minh chặn trên rồi xây dựng cách đạt nó", rất hay gặp ở các bài tham lam có yếu tố toán.

### Kiến thức cần có trước

- Tổng cấp số cộng: `2 + 4 + ... + 2m = m(m + 1)`.
- Lập luận tham lam bằng chặn trên.
- Số nguyên 64 bit (C# dùng `long`) vì `finalSum` có thể tới 10^10.

### Ý tưởng và sơ đồ

Với `finalSum = 28`:

```mermaid
flowchart TD
    S["còn 28"] --> A["lấy 2, còn 26"]
    A --> B["lấy 4, còn 22"]
    B --> C["lấy 6, còn 16"]
    C --> D["lấy 8, còn 8"]
    D --> Q{"8 >= 10?"}
    Q -- "Không" --> F["cộng 8 vào số cuối:<br/>2, 4, 6, 16"]
    F --> R(["4 số hạng, đúng bằng chặn trên<br/>vì 4 x 5 = 20 <= 28 < 30 = 5 x 6"])
```

Tại sao không đặt phần dư thành một số hạng riêng? Vì nó có thể trùng với số đã lấy (ở đây là 8). Cộng vào số lớn nhất luôn an toàn:

```mermaid
flowchart LR
    P["Phần dư r nhỏ hơn số tiếp theo 2m + 2"] --> Q1["Số cuối 2m thành 2m + r"]
    Q1 --> Q2["2m + r > 2m - 2 >= mọi số khác"]
    Q2 --> Q3(["Vẫn khác nhau, vẫn chẵn, tổng đúng"])
```

### Các bước giải

1. Nếu `finalSum` lẻ, trả về danh sách rỗng.
2. Đặt `next = 2`. Khi `finalSum >= next`: thêm `next` vào danh sách, trừ `finalSum` đi `next`, tăng `next` thêm 2.
3. Cộng phần còn lại của `finalSum` vào phần tử cuối và trả về.

### Độ phức tạp

- **Thời gian:** O(√finalSum): số số hạng là `m`, với `m(m + 1) <= finalSum`.
- **Bộ nhớ:** O(√finalSum) cho danh sách kết quả.

### Sau bài này bạn nên biết

- **Chặn trên rồi xây dựng:** chứng minh không thể làm tốt hơn một mức, rồi chỉ ra một cách đạt đúng mức đó.
- Muốn **nhiều phần nhất**, hãy dùng các phần **nhỏ nhất**; phần dư được dồn vào phần lớn nhất để giữ tính khác nhau.
- Kiểm tra tính chẵn lẻ trước là cách loại trường hợp vô nghiệm rẻ nhất.
- Cẩn thận tràn số: `finalSum` tới 10^10 vượt `int` 32 bit.
- Đề cho nhãn "Quay lui" nhưng quay lui là sai hướng với dữ liệu lớn; nhận diện cấu trúc toán học trước khi tìm kiếm.

### Bài nâng cao gợi ý

- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441): cùng câu hỏi "m lớn nhất sao cho 1 + 2 + ... + m không vượt n".
- [216. Combination Sum III](09-quay-lui.md#p0216): chọn các số khác nhau có tổng cho trước, nhưng cỡ nhỏ nên dùng quay lui.
- [39. Combination Sum](09-quay-lui.md#p0039): tổ hợp có tổng cho trước, phiên bản cho phép lặp lại, giải bằng quay lui.

### Bài liên quan (cùng tag)

- [3348. Smallest Divisible Digit Product II](05-toan-va-bit.md#p3348) (Backtracking, Greedy, Math)
- [89. Gray Code](05-toan-va-bit.md#p0089) (Backtracking, Math)
- [282. Expression Add Operators](09-quay-lui.md#p0282) (Backtracking, Math)
- [357. Count Numbers with Unique Digits](05-toan-va-bit.md#p0357) (Backtracking, Math)
- [670. Maximum Swap](05-toan-va-bit.md#p0670) (Greedy, Math)
- [679. 24 Game](05-toan-va-bit.md#p0679) (Backtracking, Math)

---

## <a id="p2195"></a>2195. Append K Integers With Minimal Sum

**Độ khó:** Trung bình · **Tag:** Array, Math, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/append-k-integers-with-minimal-sum/) · [Lời giải 4 ngôn ngữ](../../medium/2195-append-k-integers-with-minimal-sum/)

### Bài toán hỏi gì

Chọn `k` số nguyên dương **khác nhau**, không trùng với bất kỳ số nào trong `nums`, sao cho tổng của chúng nhỏ nhất; trả về tổng đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimalKSum(nums: int[], k: int) → int`

```text
nums = [1, 4, 25, 10, 25], k = 2
→ 5

nums = [5, 6], k = 6
→ 25

nums = [1], k = 1
→ 2
```

### Cách nghĩ

- **Tham lam hiển nhiên:** lấy `k` số nguyên dương nhỏ nhất còn trống. Khó khăn duy nhất là `k` có thể tới 10^8, nên không thể duyệt từng số một.
- **Đếm theo khối:** giả sử ban đầu ta lấy cửa sổ `[1, top]` với `top = k`, tổng là `k(k+1)/2` (công thức cấp số cộng).
- Bây giờ duyệt các giá trị **khác nhau** của `nums` theo thứ tự tăng. Nếu `x ≤ top`, `x` đang nằm trong cửa sổ nhưng không được dùng: bỏ `x` ra và kéo số kế tiếp ngoài cửa sổ, `top + 1`, vào thay. Tổng thay đổi `(top + 1) - x`, và `top` tăng 1.
- Nếu `top + 1` cũng nằm trong `nums` thì sao? Khi đó nó chính là giá trị kế tiếp trong danh sách đã sắp, và lần lặp sau sẽ đổi nó ra bằng `top + 2`. Vì vậy khi vòng lặp dừng, cửa sổ chỉ còn chứa các số trống.
- Ngay khi gặp `x > top`, mọi giá trị sau còn lớn hơn, nên dừng.
- **Bẫy trùng lặp:** nếu không khử trùng, một giá trị lặp lại sẽ bị "đổi ra" hai lần và kết quả sai.

### Kiến thức cần có trước

- Tổng cấp số cộng `1 + 2 + ... + k = k(k+1)/2`.
- Sắp xếp và khử trùng (tập hợp).
- Ý tưởng "số dương nhỏ nhất bị thiếu" như [41. First Missing Positive](01-mang-va-bang-bam.md#p0041).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 4, 25, 10, 25]`, `k = 2`:

```mermaid
flowchart TD
    S["Cửa sổ [1, 2], tổng = 3, top = 2"] --> A["x = 1 ≤ top<br/>bỏ 1, thêm 3: tổng = 3 - 1 + 3 = 5<br/>top = 3"]
    A --> B["x = 4 > top = 3"]
    B --> R(["Dừng: tổng = 5 (chọn 2 và 3)"])
```

Cửa sổ trượt khi gặp số bị chiếm:

```mermaid
flowchart LR
    W["Cửa sổ [1, top]"] --> Q{"x ≤ top?"}
    Q -- "Có" --> U["tổng += (top + 1) - x<br/>top += 1"]
    U --> W
    Q -- "Không" --> E(["Kết thúc"])
```

### Các bước giải

1. `total = k(k+1)/2`, `top = k`.
2. Với mỗi `x` khác nhau của `nums` theo thứ tự tăng: nếu `x > top` thì dừng; ngược lại `total += top + 1 - x`, `top += 1`.
3. Trả về `total` (số nguyên 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp các giá trị khác nhau.
- **Bộ nhớ:** O(n) cho tập giá trị.

### Sau bài này bạn nên biết

- Khi số lượng cần chọn rất lớn, hãy **đếm theo khối** bằng công thức thay vì lặp từng phần tử.
- Mẫu "cửa sổ `[1, top]` trượt dần" xử lý gọn việc né các giá trị bị chiếm.
- **Tràn số:** kết quả có thể tới khoảng 5 · 10^15, cần `long` trong C#. Trong JS, `k * (k + 1)` gần 10^16, vượt `2^53`; nên chia đôi thừa số chẵn trước khi nhân để giữ phép tính chính xác.
- Luôn tự hỏi "có phần tử trùng không?" trước khi áp công thức đếm.

### Bài nâng cao gợi ý

- [41. First Missing Positive](01-mang-va-bang-bam.md#p0041): tìm số dương nhỏ nhất bị thiếu trong O(n) và O(1) bộ nhớ.
- [268. Missing Number](01-mang-va-bang-bam.md#p0268): dùng tổng cấp số cộng để tìm số bị thiếu.
- [1539. Kth Missing Positive Number](08-tim-kiem-nhi-phan.md#p1539): tìm số dương bị thiếu thứ k, có thể bằng tìm kiếm nhị phân.
- [330. Patching Array](#p0330): tham lam thêm số để phủ một khoảng, cùng tinh thần "kéo dài cửa sổ".

### Bài liên quan (cùng tag)

- [910. Smallest Range II](05-toan-va-bit.md#p0910) (Array, Greedy, Math, Sorting)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Array, Greedy, Math, Sorting)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Greedy, Math, Sorting)
- [1561. Maximum Number of Coins You Can Get](#p1561) (Array, Greedy, Math, Sorting)
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Greedy, Math, Sorting)
- [1686. Stone Game VI](#p1686) (Array, Greedy, Math, Sorting)

---

## <a id="p2202"></a>2202. Maximize the Topmost Element After K Moves

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/) · [Lời giải 4 ngôn ngữ](../../medium/2202-maximize-the-topmost-element-after-k-moves/)

### Bài toán hỏi gì

Mảng được xem như một chồng, `nums[0]` ở trên cùng. Mỗi bước được phép lấy phần tử trên cùng ra, hoặc đặt lại lên chồng một phần tử đã lấy ra trước đó. Sau **đúng** `k` bước, phần tử trên cùng lớn nhất có thể là bao nhiêu? Nếu chồng buộc phải rỗng thì trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumTop(nums: int[], k: int) → int`

```text
nums = [5, 2, 2, 4, 0, 6], k = 4
→ 5

nums = [2], k = 1
→ -1

nums = [2], k = 2
→ 2
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi chuỗi thao tác là bùng nổ tổ hợp. Phải lý luận trực tiếp xem *phần tử nào có thể nằm trên cùng*.
- **Câu hỏi mấu chốt:** phần tử ở trên cùng lúc kết thúc đến từ đâu? Chỉ có hai khả năng:
  1. **Nó bị lấy ra rồi được đặt lại ở bước cuối.** Muốn đặt lại thì phải dành bước thứ `k` cho việc đặt, nên chỉ có tối đa `k - 1` bước để lấy ra. Vậy mọi phần tử trong `nums[0..k-2]` đều có thể là đỉnh, và ta chọn cái lớn nhất. Riêng `nums[k-1]` thì **không**: lấy nó ra đã tốn đủ `k` bước, không còn bước để đặt lại.
  2. **Nó chưa từng bị động tới.** Lấy ra đúng `k` phần tử thì `nums[k]` lộ lên trên, nếu chỉ số đó tồn tại.
- **Các bước thừa không là vấn đề:** khi `k` lớn hơn nhiều so với n, ta có thể "đốt" bước bằng cách lấy ra rồi đặt lại, miễn là còn ít nhất hai phần tử để luân phiên.
- **Ca bẫy:** chồng chỉ có một phần tử. Khi đó mỗi bước luân phiên giữa "có 1 phần tử" và "rỗng", nên `k` lẻ thì chồng rỗng, đáp án -1.

### Kiến thức cần có trước

- Mô hình ngăn xếp (stack): chỉ thao tác ở đỉnh.
- Kỹ năng phân tích trường hợp theo tham số (ở đây là `k` so với `n`).

### Ý tưởng và sơ đồ

Ví dụ `nums = [5, 2, 2, 4, 0, 6]`, `k = 4`:

```mermaid
flowchart LR
    A["Cách 1: lấy ra k - 1 = 3 phần tử<br/>5, 2, 2<br/>rồi đặt lại số lớn nhất"] --> RA["Đỉnh = 5"]
    B["Cách 2: lấy ra đúng k = 4 phần tử<br/>đỉnh mới là nums[4]"] --> RB["Đỉnh = 0"]
    RA --> R(["max(5, 0) = 5"])
    RB --> R
```

Cây quyết định tổng quát:

```mermaid
flowchart TD
    S{"n == 1?"} -- "Có" --> P{"k lẻ?"}
    P -- "Có" --> M1(["-1"])
    P -- "Không" --> V(["nums[0]"])
    S -- "Không" --> C1["best = max của nums[0..min(k-1, n)-1]<br/>(rỗng thì -1)"]
    C1 --> C2{"k < n?"}
    C2 -- "Có" --> U["best = max(best, nums[k])"] --> OUT(["best"])
    C2 -- "Không" --> OUT
```

Khi `k = 0`, khoảng ở cách 1 rỗng và cách 2 cho chính `nums[0]`, đúng như mong đợi.

### Các bước giải

1. Nếu `n == 1` và `k` lẻ, trả về -1.
2. `best = -1`; duyệt `i` từ 0 tới `min(k - 1, n) - 1`, cập nhật `best = max(best, nums[i])`.
3. Nếu `k < n`, cập nhật `best = max(best, nums[k])`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(min(k, n)).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài "sau đúng k thao tác", hãy hỏi **trạng thái cuối có thể là gì** thay vì mô phỏng quá trình.
- Lỗi lệch một rất dễ mắc: phần tử `nums[k-1]` không bao giờ là đáp án, vì bước cuối phải dành để đặt lại.
- Kiểm tra riêng các ca biên: `k = 0`, `n = 1`, `k` lớn hơn `n`.

### Bài nâng cao gợi ý

- [946. Validate Stack Sequences](07-ngan-xep.md#p0946): suy luận về các thao tác push/pop trên một chồng.
- [2091. Removing Minimum and Maximum From Array](02-hai-con-tro.md#p2091): cũng là phân tích vài trường hợp lấy phần tử từ hai đầu.
- [1423. Maximum Points You Can Obtain from Cards](03-cua-so-truot.md#p1423): chọn lấy bao nhiêu phần tử từ mỗi đầu để tối ưu, dùng cửa sổ trượt.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p2216"></a>2216. Minimum Deletions to Make Array Beautiful

**Độ khó:** Trung bình · **Tag:** Array, Stack, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/) · [Lời giải 4 ngôn ngữ](../../medium/2216-minimum-deletions-to-make-array-beautiful/)

### Bài toán hỏi gì

Một mảng được gọi là "đẹp" nếu độ dài chẵn và mỗi phần tử ở chỉ số chẵn khác phần tử ngay sau nó. Hỏi cần xoá ít nhất bao nhiêu phần tử để mảng trở nên đẹp (mảng rỗng cũng tính là đẹp).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDeletion(nums: int[]) → int`

```text
nums = [1, 1, 2, 3, 5]
→ 1

nums = [1, 1, 2, 2, 3, 3]
→ 2

nums = [7]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con để xoá rồi kiểm tra, mất O(2ⁿ). Hoặc quy hoạch động theo "đang ở vị trí chẵn hay lẻ của mảng mới", O(n) nhưng rườm rà.
- **Quan sát 1:** sau khi xoá, mảng còn lại được ghép thành các **cặp** liên tiếp `(a, b)` với `a ≠ b`. Vị trí của một phần tử trong mảng mới chính là `i - số phần tử đã xoá trước nó`. Vậy chỉ cần một biến đếm `deleted` là biết phần tử `i` đang đứng đầu cặp hay cuối cặp.
- **Quan sát 2 (tham lam):** khi `nums[i]` đứng đầu cặp mà lại bằng `nums[i + 1]`, bắt buộc phải xoá một trong hai thì mới có cặp hợp lệ. Xoá `nums[i]` là lựa chọn an toàn: hai phần tử bằng nhau nên xoá cái nào cũng vậy, nhưng xoá cái bên trái thì phần đuôi giữ nguyên, không mất gì thêm.
- Ngược lại khi `nums[i] ≠ nums[i + 1]`, giữ nguyên cặp là tốt nhất: nó đã hợp lệ, phá nó ra chỉ tốn thêm thao tác.
- Cuối cùng, nếu độ dài còn lại lẻ, phần tử cuối không có bạn ghép, xoá thêm một.
- Không cần ngăn xếp thật: biến `deleted` đã mô phỏng "đỉnh ngăn xếp đang ở vị trí chẵn hay lẻ".

### Kiến thức cần có trước

- Tính chẵn lẻ của chỉ số và cách chỉ số dịch trái khi xoá phần tử.
- Tư duy tham lam "sửa xung đột sớm nhất bằng cách rẻ nhất", như [26. Remove Duplicates from Sorted Array](02-hai-con-tro.md#p0026) dùng một biến ghi nhận mảng mới.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 1, 2, 3, 5]`:

```mermaid
flowchart LR
    A["i=0, vị trí mới 0 (đầu cặp)<br/>1 == 1 → xoá, deleted=1"] --> B["i=1, vị trí mới 0<br/>1 ≠ 2 → giữ cặp (1,2)"]
    B --> C["i=2, vị trí mới 1<br/>cuối cặp, bỏ qua"]
    C --> D["i=3, vị trí mới 2<br/>3 ≠ 5 → giữ cặp (3,5)"]
    D --> R(["Còn 4 phần tử, chẵn<br/>đáp án 1"])
```

Quyết định tại mỗi bước:

```mermaid
flowchart TD
    S["Xét i (i + 1 < n)"] --> P{"(i - deleted) chẵn?"}
    P -- "Không: cuối cặp" --> N["Sang i + 1"]
    P -- "Có: đầu cặp" --> Q{"nums[i] == nums[i+1]?"}
    Q -- "Có" --> D["deleted += 1"] --> N
    Q -- "Không" --> N
    N --> S
```

### Các bước giải

1. `deleted = 0`.
2. Với `i` từ `0` tới `n - 2`: nếu `i - deleted` chẵn và `nums[i] == nums[i + 1]` thì tăng `deleted`.
3. Nếu `n - deleted` lẻ, tăng `deleted` thêm 1.
4. Trả về `deleted`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ một biến đếm.

### Sau bài này bạn nên biết

- Khi xoá phần tử, **vị trí mới = vị trí cũ - số đã xoá**; không cần dựng lại mảng.
- Bài "xoá ít nhất" thường giải bằng tham lam: gặp xung đột thì xử lý ngay, chọn cách làm ảnh hưởng ít nhất tới phần sau.
- Đừng quên điều kiện độ dài chẵn ở cuối; đây là lỗi hay gặp với mảng toàn giá trị giống nhau (khi đó phải xoá hết).

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): xoá cặp kề nhau bằng ngăn xếp, cùng tinh thần "xét với phần đã giữ lại".
- [1653. Minimum Deletions to Make String Balanced](#p1653): xoá ít nhất để chuỗi thoả điều kiện thứ tự, tham lam hoặc DP một lượt.
- [26. Remove Duplicates from Sorted Array](02-hai-con-tro.md#p0026): dồn mảng tại chỗ bằng một con trỏ ghi, nền tảng của việc theo dõi "mảng mới".

### Bài liên quan (cùng tag)

- [321. Create Maximum Number](#p0321) (Array, Greedy, Stack)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Stack)
- [768. Max Chunks To Make Sorted II](07-ngan-xep.md#p0768) (Array, Greedy, Stack)
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769) (Array, Greedy, Stack)
- [1130. Minimum Cost Tree From Leaf Values](07-ngan-xep.md#p1130) (Array, Greedy, Stack)
- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](#p1526) (Array, Greedy, Stack)

---

## <a id="p2224"></a>2224. Minimum Number of Operations to Convert Time

**Độ khó:** Dễ · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-convert-time/) · [Lời giải 4 ngôn ngữ](../../easy/2224-minimum-number-of-operations-to-convert-time/)

### Bài toán hỏi gì

Cho hai mốc giờ dạng `"HH:MM"`, mốc sau không sớm hơn mốc trước. Mỗi thao tác cộng thêm 1, 5, 15 hoặc 60 phút. Hỏi cần ít nhất bao nhiêu thao tác để đi từ mốc đầu tới mốc sau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `convertTime(current: string, correct: string) → int`

```text
current = "02:30", correct = "04:35"
→ 3

current = "11:00", correct = "11:01"
→ 1

current = "09:41", correct = "09:41"
→ 0
```

### Cách nghĩ

- **Bước 1, chuẩn hoá:** đổi cả hai mốc sang số phút kể từ nửa đêm rồi lấy hiệu `diff`. Phần chuỗi đã xong.
- **Bước 2, nhận dạng:** biểu diễn `diff` thành tổng ít số hạng nhất từ {1, 5, 15, 60}: đây là bài **đổi tiền** (coin change).
- Đổi tiền tổng quát cần quy hoạch động, vì tham lam có thể sai (ví dụ mệnh giá {1, 3, 4} với tổng 6). Vậy tại sao ở đây tham lam đúng?
- Vì mỗi mệnh giá **chia hết** cho mệnh giá nhỏ hơn nó: 60 = 4·15, 15 = 3·5, 5 = 5·1. Nếu một lời giải dùng nhiều đồng nhỏ có tổng bằng một đồng lớn, thay bằng đồng lớn sẽ giảm số đồng. Do đó lời giải tối ưu luôn dùng tối đa đồng lớn nhất trước.

### Kiến thức cần có trước

- Tách chuỗi và đổi sang số.
- Phép chia nguyên và chia lấy dư.
- Bài đổi tiền và điều kiện để tham lam đúng.

### Ý tưởng và sơ đồ

Ví dụ `"02:30"` → `"04:35"`:

```mermaid
flowchart LR
    A["02:30 = 150 phút<br/>04:35 = 275 phút"] --> D["diff = 125"]
    D --> S60["125 / 60 = 2, dư 5"]
    S60 --> S15["5 / 15 = 0, dư 5"]
    S15 --> S5["5 / 5 = 1, dư 0"]
    S5 --> R(["2 + 0 + 1 + 0 = 3 thao tác"])
```

Khi nào được dùng tham lam cho đổi tiền:

```mermaid
flowchart TD
    Q{"Mỗi mệnh giá chia hết<br/>cho mệnh giá nhỏ hơn?"} -- "Có" --> G["Tham lam: lấy tối đa<br/>đồng lớn nhất trước"]
    Q -- "Không chắc" --> DP["Quy hoạch động<br/>như bài Coin Change"]
```

### Các bước giải

1. `diff` = phút của `correct` trừ phút của `current`.
2. Với mỗi bước 60, 15, 5, 1: cộng `diff / step` vào đáp án, gán `diff = diff % step`.
3. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đổi dữ liệu thời gian về một đơn vị duy nhất (phút, giây) trước khi tính.
- Tham lam cho đổi tiền đúng với hệ mệnh giá "chuẩn", chắc chắn đúng khi mỗi mệnh giá là bội của mệnh giá nhỏ hơn; với hệ bất kỳ phải dùng DP.
- Luôn tự hỏi "vì sao tham lam đúng" bằng lập luận trao đổi, đừng chỉ thử vài ví dụ.

### Bài nâng cao gợi ý

- [322. Coin Change](10-quy-hoach-dong.md#p0322): đổi tiền với mệnh giá bất kỳ, nơi tham lam thất bại và cần DP.
- [860. Lemonade Change](#p0860): tham lam trả tiền thừa, ưu tiên tờ lớn.
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539): đổi giờ sang phút rồi sắp xếp, nhớ trường hợp vòng qua nửa đêm.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](04-xu-ly-chuoi.md#p0420) (Greedy, String)

---

## <a id="p2234"></a>2234. Maximum Total Beauty of the Gardens

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Binary Search, Greedy, Sorting, Enumeration, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-total-beauty-of-the-gardens/) · [Lời giải 4 ngôn ngữ](../../hard/2234-maximum-total-beauty-of-the-gardens/)

### Bài toán hỏi gì

Có nhiều khu vườn, mỗi vườn đang có một số hoa, và ta có thể trồng thêm tối đa `newFlowers` bông, chia tùy ý. Vườn có ít nhất `target` bông là **hoàn chỉnh**. Điểm bằng `full` nhân số vườn hoàn chỉnh, cộng `partial` nhân số hoa **nhỏ nhất** trong các vườn chưa hoàn chỉnh (bằng 0 nếu không còn vườn nào chưa hoàn chỉnh). Tìm điểm lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumBeauty(flowers: int[], newFlowers: int, target: int, full: int, partial: int) → int`

```text
flowers = [1, 3, 1, 1]
newFlowers = 7
target = 6
full = 12
partial = 1
→ 14

flowers = [2, 4, 5, 3]
newFlowers = 10
target = 5
full = 2
partial = 6
→ 30

flowers = [5, 5, 5]
newFlowers = 1
target = 5
full = 3
partial = 100
→ 9
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia hoa: không gian khổng lồ (số hoa lên tới 10^10).
- **Bước 1, dọn dữ liệu:** hoa vượt quá `target` là vô ích, nên **cắt** mỗi giá trị về tối đa `target`, rồi **sắp xếp**. Bài toán có cấu trúc thứ tự thì sắp xếp là bước đầu tự nhiên.
- **Bước 2, quyết định nào là quyết định thật?** Giả sử đã chọn sẽ hoàn chỉnh `c` vườn. Vườn nào rẻ nhất để hoàn chỉnh? Những vườn **đang nhiều hoa nhất**. Vậy tập vườn hoàn chỉnh luôn là một **hậu tố** của mảng đã sắp xếp. Toàn bộ lựa chọn thu về một tham số: điểm cắt `i`, với `a[i..n-1]` hoàn chỉnh và `a[0..i-1]` chưa.
- **Bước 3, với `i` cố định:** số hoa còn lại `rem` nên dồn hết cho tiền tố để **nâng giá trị nhỏ nhất**. Đây chính là bài "đổ nước" của [2233. Maximum Product After K Increments](17-sap-xep-heap-chia-de-tri.md#p2233): tìm `j` lớn nhất sao cho `j` vườn nhỏ nhất nâng được lên `a[j-1]` (chi phí `a[j-1] × j − prefix[j] ≤ rem`), khi đó mức nhỏ nhất đạt được là `(prefix[j] + rem) div j`. Chi phí tăng theo `j` nên tìm `j` bằng **tìm kiếm nhị phân**.
- **Bẫy:** mức nhỏ nhất phải **dưới `target`**, nếu không các vườn đó thành hoàn chỉnh và không còn tính là "chưa hoàn chỉnh". Vậy lấy `min(…, target − 1)`.
- **Bước 4, liệt kê `i`:** bắt đầu từ chỗ chỉ những vườn đã hoàn chỉnh sẵn nằm ở hậu tố (chi phí 0), rồi giảm dần `i`, mỗi bước trả thêm `target − a[i-1]`. Khi `rem < 0` thì dừng, vì giảm `i` chỉ tốn thêm. Trường hợp `i = 0` (mọi vườn hoàn chỉnh) cho điểm `n × full`, không có phần `partial`.

### Kiến thức cần có trước

- Sắp xếp và tổng tiền tố.
- Tìm kiếm nhị phân trên một điều kiện đơn điệu.
- Kỹ thuật "đổ nước" nâng giá trị nhỏ nhất, như [2233. Maximum Product After K Increments](17-sap-xep-heap-chia-de-tri.md#p2233).

### Ý tưởng và sơ đồ

Mảng sau khi cắt và sắp xếp được chia làm hai phần:

```mermaid
flowchart LR
    P["a[0..i-1]: chưa hoàn chỉnh<br/>dùng rem để nâng mức nhỏ nhất<br/>(tối đa target − 1)"] --> S["a[i..n-1]: hoàn chỉnh<br/>chi phí: tổng (target − a[x])"]
    S --> V(["Điểm = (n − i) × full + minVal × partial"])
```

Ví dụ `flowers = [1, 3, 1, 1]`, `newFlowers = 7`, `target = 6`, `full = 12`, `partial = 1`. Sắp xếp: `[1, 1, 1, 3]`.

```mermaid
flowchart TD
    I4["i = 4, rem = 7<br/>nâng cả 4 vườn: (6 + 7) div 4 = 3<br/>điểm = 0 + 3 = 3"] --> I3["i = 3: hoàn chỉnh vườn 3<br/>rem = 7 − 3 = 4<br/>nâng [1,1,1]: (3 + 4) div 3 = 2<br/>điểm = 12 + 2 = 14"]
    I3 --> I2["i = 2: hoàn chỉnh thêm một vườn 1<br/>rem = 4 − 5 = −1 < 0<br/>dừng"]
    I2 --> R(["Đáp án 14"])
```

Bước tìm `j` cho mỗi `i` là tìm kiếm nhị phân trên hàm chi phí tăng dần:

```mermaid
flowchart TD
    Q{"cost(mid) = a[mid−1] × mid − prefix[mid] ≤ rem?"}
    Q -- "Có" --> L["lo = mid<br/>(nâng được mid vườn, thử nhiều hơn)"]
    Q -- "Không" --> H["hi = mid − 1"]
```

### Các bước giải

1. Cắt mỗi giá trị về tối đa `target`, sắp xếp, tạo mảng tổng tiền tố. Nếu phần tử nhỏ nhất đã bằng `target` thì trả về `n × full`.
2. Đặt `i` = số vườn chưa hoàn chỉnh, `rem = newFlowers`.
3. Trong khi `rem ≥ 0`:
   - Nếu `i = 0`: xét điểm `n × full` rồi dừng.
   - Tìm nhị phân `j` lớn nhất trong `1..i` với `a[j−1] × j − prefix[j] ≤ rem`.
   - `minVal = min((prefix[j] + rem) div j, target − 1)`; cập nhật đáp án với `(n − i) × full + minVal × partial`.
   - `rem −= target − a[i−1]`, giảm `i`.
4. Trả về điểm lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp, cộng một lần tìm nhị phân cho mỗi điểm cắt.
- **Bộ nhớ:** O(n) cho mảng đã sắp xếp và tổng tiền tố.

### Sau bài này bạn nên biết

- Bài nhiều quyết định thường thu về **một tham số liệt kê** nhờ lập luận "nếu đã chọn số lượng thì chọn cái nào là tối ưu" (ở đây: hậu tố lớn nhất).
- "Nâng mức nhỏ nhất với ngân sách cho trước" = tổng tiền tố + tìm nhị phân (hoặc hai con trỏ, vì `j` chỉ giảm khi `i` giảm).
- Cẩn thận ranh giới: mức nhỏ nhất bị chặn bởi `target − 1`, và trường hợp mọi vườn hoàn chỉnh không có phần `partial`.
- Giá trị lên tới khoảng 10^10: dùng số nguyên 64 bit (`long` trong C#; `number` của JS vẫn chính xác tới 2^53).

### Bài nâng cao gợi ý

- [2233. Maximum Product After K Increments](17-sap-xep-heap-chia-de-tri.md#p2233): phiên bản đơn giản của việc "đổ nước" nâng phần tử nhỏ nhất.
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838): chi phí nâng một đoạn đã sắp xếp, giải bằng cửa sổ trượt.
- [2141. Maximum Running Time of N Computers](08-tim-kiem-nhi-phan.md#p2141): tìm nhị phân trên mức có thể đạt được khi phân phối tài nguyên.

### Bài liên quan (cùng tag)

- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [1508. Range Sum of Sorted Subarray Sums](08-tim-kiem-nhi-phan.md#p1508) (Array, Binary Search, Prefix Sum, Sorting, Two Pointers)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Binary Search, Greedy, Prefix Sum, Sorting)
- [2071. Maximum Number of Tasks You Can Assign](08-tim-kiem-nhi-phan.md#p2071) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2171. Removing Minimum Number of Magic Beans](#p2171) (Array, Enumeration, Greedy, Prefix Sum, Sorting)

---

## <a id="p2279"></a>2279. Maximum Bags With Full Capacity of Rocks

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/) · [Lời giải 4 ngôn ngữ](../../medium/2279-maximum-bags-with-full-capacity-of-rocks/)

### Bài toán hỏi gì

Mỗi túi có sức chứa và đã có sẵn một số viên đá. Ta có thêm một số đá để phân phát tuỳ ý; hỏi có thể làm đầy tối đa bao nhiêu túi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumBags(capacity: int[], rocks: int[], additionalRocks: int) → int`

```text
capacity = [2, 3, 4, 5], rocks = [1, 2, 4, 4], additionalRocks = 2
→ 3

capacity = [10, 2, 2], rocks = [2, 2, 0], additionalRocks = 100
→ 3

capacity = [5], rocks = [5], additionalRocks = 1
→ 1
```

### Cách nghĩ

- Với mỗi túi, chỉ một con số quan trọng: **phần còn thiếu** `need = capacity - rocks`. Mọi túi đầy đều được tính như nhau, bất kể to hay nhỏ.
- Vậy câu hỏi trở thành: với ngân sách `additionalRocks`, chọn được nhiều "món" nhất, mỗi món có giá `need[i]`. Trực giác: **mua món rẻ trước**.
- **Lập luận trao đổi (exchange argument):** giả sử một phương án tối ưu lấp túi có `need` lớn mà bỏ qua túi có `need` nhỏ hơn. Đổi hai túi cho nhau thì số túi đầy giữ nguyên còn lượng đá dùng không tăng. Vậy luôn có phương án tối ưu chỉ gồm các túi rẻ nhất.
- Do đó: sắp xếp `need` tăng dần, lấy lần lượt cho tới khi hết đá. Túi đã đầy sẵn có `need = 0` và tự động được đếm đầu tiên.
- Không cần quy hoạch động như bài cái túi (knapsack), vì mọi món có "giá trị" bằng nhau (mỗi túi = 1 điểm); chính điều này khiến tham lam đúng.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Thuật toán tham lam và lập luận trao đổi để chứng minh tính đúng.

### Ý tưởng và sơ đồ

Ví dụ `capacity = [2, 3, 4, 5]`, `rocks = [1, 2, 4, 4]`, thêm 2 viên:

```mermaid
flowchart LR
    A["need = [1, 1, 0, 1]"] --> B["Sắp xếp<br/>[0, 1, 1, 1]"]
    B --> C["Lấy 0: còn 2 đá<br/>đầy 1 túi"]
    C --> D["Lấy 1: còn 1 đá<br/>đầy 2 túi"]
    D --> E["Lấy 1: còn 0 đá<br/>đầy 3 túi"]
    E --> F["need 1 > 0 đá: dừng"]
    F --> R(["Kết quả 3"])
```

Vòng lặp tham lam:

```mermaid
flowchart TD
    X["Lấy need nhỏ nhất chưa xét"] --> Q{"need <= số đá còn lại?"}
    Q -- "Có" --> T["Trừ đá, tăng số túi đầy"] --> X
    Q -- "Không" --> S(["Dừng: các need sau còn lớn hơn"])
```

### Các bước giải

1. Tính `need[i] = capacity[i] - rocks[i]` cho mọi túi.
2. Sắp xếp `need` tăng dần.
3. Duyệt: nếu `need` vừa với số đá còn lại thì trừ đi và đếm thêm một túi; nếu không thì dừng.
4. Trả về số túi đã đếm.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho mảng `need`.

### Sau bài này bạn nên biết

- Khi mọi lựa chọn có **lợi ích bằng nhau** và chỉ khác chi phí, tham lam "rẻ nhất trước" là tối ưu.
- Lập luận trao đổi là công cụ chuẩn để chứng minh một thuật toán tham lam.
- Có thể dừng sớm ngay khi gặp phần tử không vừa, vì các phần tử sau chỉ lớn hơn.
- Cẩn thận tràn số khi cộng dồn; ở đây ta trừ dần từ ngân sách nên giá trị luôn nằm trong phạm vi `int`.

### Bài nâng cao gợi ý

- [1710. Maximum Units on a Truck](#p1710): tham lam sau khi sắp xếp, nhưng mỗi món có giá trị khác nhau.
- [455. Assign Cookies](02-hai-con-tro.md#p0455): ghép cặp tham lam sau khi sắp xếp hai mảng.
- [2285. Maximum Total Importance of Roads](#p2285): một bài sắp xếp rồi gán tham lam khác.
- [1383. Maximum Performance of a Team](#p1383): tham lam kết hợp hàng đợi ưu tiên, khó hơn nhiều.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2285"></a>2285. Maximum Total Importance of Roads

**Độ khó:** Trung bình · **Tag:** Greedy, Graph Theory, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-total-importance-of-roads/) · [Lời giải 4 ngôn ngữ](../../medium/2285-maximum-total-importance-of-roads/)

### Bài toán hỏi gì

Có `n` thành phố và một danh sách đường hai chiều. Gán cho các thành phố các giá trị `1..n`, mỗi giá trị dùng đúng một lần; giá trị của một con đường là tổng giá trị hai đầu. Tìm cách gán để tổng giá trị mọi con đường lớn nhất và trả về tổng đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumImportance(n: int, roads: int[][]) → int`

```text
n = 5, roads = [[0, 1], [1, 2], [2, 3], [0, 2], [1, 3], [2, 4]]
→ 43

n = 5, roads = [[0, 3], [2, 4], [1, 3]]
→ 20

n = 2, roads = [[0, 1]]
→ 3
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị giá trị: n! cách, không khả thi.
- **Đổi cách đếm:** thay vì cộng theo từng con đường, cộng theo từng thành phố. Giá trị của thành phố `c` được cộng một lần cho **mỗi con đường đi qua nó**, tức `bậc[c]` lần. Vậy
  `tổng = Σ giá_trị[c] · bậc[c]`.
- Bài toán biến thành: ghép các giá trị `1..n` với các bậc sao cho tổng tích lớn nhất. **Bất đẳng thức sắp xếp lại** (rearrangement inequality) nói rằng tổng tích lớn nhất khi ghép lớn với lớn, nhỏ với nhỏ.
- Kiểm chứng bằng lập luận trao đổi: nếu thành phố bậc cao nhận giá trị nhỏ hơn thành phố bậc thấp, đổi hai giá trị cho nhau làm tổng tăng thêm `(d1 - d2)(v1 - v2) ≥ 0`.
- Vậy chỉ cần đếm bậc, sắp xếp tăng dần, gán giá trị `k` cho bậc nhỏ thứ `k`. Cấu trúc đồ thị (ai nối với ai) hoàn toàn không quan trọng, chỉ có bậc.
- Tổng có thể vượt 32 bit (khoảng 5·10^9), nên C# dùng `long`.

### Kiến thức cần có trước

- Bậc của đỉnh trong đồ thị vô hướng.
- Sắp xếp và lập luận tham lam bằng trao đổi.
- Bất đẳng thức sắp xếp lại.

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, đường `[0,1] [1,2] [2,3] [0,2] [1,3] [2,4]`:

```mermaid
flowchart LR
    A["Bậc: 0→2, 1→3, 2→4, 3→2, 4→1"] --> B["Sắp xếp bậc<br/>[1, 2, 2, 3, 4]"]
    B --> C["Gán giá trị<br/>1, 2, 3, 4, 5"]
    C --> D["1·1 + 2·2 + 2·3 + 3·4 + 4·5"]
    D --> R(["= 43"])
```

Vì sao ghép lớn với lớn là tốt nhất:

```mermaid
flowchart TD
    X["Hai thành phố: bậc d1 > d2<br/>giá trị v1 < v2"] --> S["Đổi giá trị cho nhau"]
    S --> G["Tổng thay đổi = (d1 - d2)(v2 - v1) > 0"]
    G --> C(["Luôn có lợi: gán giá trị lớn cho bậc lớn"])
```

### Các bước giải

1. Đếm bậc của mọi thành phố từ danh sách đường.
2. Sắp xếp các bậc tăng dần.
3. Trả về `Σ bậc[k] · (k + 1)` với `k` chạy từ 0.

### Độ phức tạp

- **Thời gian:** O(n log n + m): đếm bậc O(m), sắp xếp O(n log n).
- **Bộ nhớ:** O(n) cho mảng bậc.

### Sau bài này bạn nên biết

- **Đổi thứ tự lấy tổng** (theo cạnh → theo đỉnh) thường làm lộ ra cấu trúc đơn giản hơn.
- Bất đẳng thức sắp xếp lại: muốn tổng tích lớn nhất thì ghép hai dãy cùng chiều; muốn nhỏ nhất thì ghép ngược chiều.
- Ước lượng độ lớn kết quả để chọn kiểu dữ liệu (ở đây cần 64 bit trong C#).
- Thành phố không có đường nào (bậc 0) vẫn nhận giá trị nhỏ nhất, không ảnh hưởng tổng.

### Bài nâng cao gợi ý

- [1615. Maximal Network Rank](14-do-thi-bfs-dfs.md#p1615): cũng xoay quanh bậc của đỉnh, nhưng phải trừ cạnh chung giữa hai đỉnh.
- [2279. Maximum Bags With Full Capacity of Rocks](#p2279): một bài tham lam sau khi sắp xếp khác.
- [455. Assign Cookies](02-hai-con-tro.md#p0455): ghép cặp hai dãy đã sắp xếp theo kiểu tham lam.

### Bài liên quan (cùng tag)

- [2497. Maximum Star Sum of a Graph](#p2497) (Graph Theory, Greedy, Heap (Priority Queue), Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Graph Theory, Heap (Priority Queue), Sorting)
- [502. IPO](#p0502) (Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p2294"></a>2294. Partition Array Such That Maximum Difference Is K

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/) · [Lời giải 4 ngôn ngữ](../../medium/2294-partition-array-such-that-maximum-difference-is-k/)

### Bài toán hỏi gì

Chia các số thành ít nhóm nhất (thứ tự ban đầu không quan trọng, mỗi số vào đúng một nhóm) sao cho trong mỗi nhóm, hiệu giữa số lớn nhất và số nhỏ nhất không vượt quá `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `partitionArray(nums: int[], k: int) → int`

```text
nums = [3, 6, 1, 2, 5], k = 2
→ 2

nums = [1, 2, 3], k = 1
→ 2

nums = [2, 2, 4, 5], k = 0
→ 3
```

### Cách nghĩ

- Vì nhóm là **tập hợp**, vị trí ban đầu vô nghĩa. Điều duy nhất quan trọng là giá trị, nên **sắp xếp** trước cho dễ nhìn.
- **Câu hỏi mở khoá:** số nhỏ nhất `s` chắc chắn thuộc một nhóm nào đó, và nhóm đó chỉ chứa được các giá trị trong đoạn `[s, s + k]`. Vậy nên cho **những ai** vào nhóm này?
- **Tham lam:** cho **tất cả** giá trị thuộc `[s, s + k]` vào nhóm của `s`. Lý do (lập luận trao đổi): nếu một giá trị `v` trong đoạn này nằm ở nhóm khác trong một lời giải tối ưu, chuyển `v` sang nhóm của `s` vẫn hợp lệ (nhóm của `s` vẫn trong đoạn), và nhóm cũ của `v` chỉ mất bớt phần tử nên càng không vi phạm. Số nhóm không tăng.
- Sau khi gom xong, phần còn lại là một bài toán y hệt nhưng nhỏ hơn, nên lặp lại. Trên mảng đã sắp xếp, điều này chỉ là một lượt quét: mở nhóm mới mỗi khi gặp giá trị vượt `start + k`.
- Đây chính là bài "phủ các điểm trên trục số bằng ít đoạn dài `k` nhất".

### Kiến thức cần có trước

- Sắp xếp và duyệt tuyến tính.
- Lập luận trao đổi (exchange argument) để chứng minh thuật toán tham lam.

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 6, 1, 2, 5]`, `k = 2`. Sau sắp xếp: `[1, 2, 3, 5, 6]`.

```mermaid
flowchart LR
    S["Sắp xếp: [1, 2, 3, 5, 6]"] --> A["1: mở nhóm, start = 1<br/>(nhận tới 3)"]
    A --> B["2 ≤ 3: vào nhóm"]
    B --> C["3 ≤ 3: vào nhóm"]
    C --> D["5 > 3: mở nhóm mới<br/>start = 5 (nhận tới 7)"]
    D --> E["6 ≤ 7: vào nhóm"]
    E --> R(["2 nhóm"])
```

Quyết định cho mỗi giá trị:

```mermaid
flowchart TD
    X["Giá trị tiếp theo x (đã sắp xếp)"] --> Q{"Chưa có nhóm nào,<br/>hoặc x − start > k?"}
    Q -- "Có" --> N["groups += 1<br/>start = x"]
    Q -- "Không" --> J["x vào nhóm hiện tại"]
```

### Các bước giải

1. Sắp xếp `nums` tăng dần.
2. Duyệt; giữ `start` là giá trị đầu của nhóm hiện tại.
3. Với phần tử đầu tiên, hoặc khi `x - start > k`, tăng số nhóm và đặt `start = x`.
4. Trả về số nhóm.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; lượt quét O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(log n) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi đề cho phép chọn **tập con bất kỳ** (không cần liên tiếp), sắp xếp thường biến bài thành quét tuyến tính.
- Mẫu tham lam "bắt đầu từ phần tử nhỏ nhất chưa xử lý và gom nhiều nhất có thể", chứng minh bằng lập luận trao đổi.
- `k = 0` vẫn đúng: mỗi giá trị khác nhau thành một nhóm, các giá trị bằng nhau chung nhóm.
- Trong JS/TS nhớ truyền hàm so sánh `(a, b) => a - b`; `sort()` mặc định so sánh như chuỗi.

### Bài nâng cao gợi ý

- [881. Boats to Save People](02-hai-con-tro.md#p0881): sắp xếp rồi tham lam ghép cặp với hai con trỏ.
- [846. Hand of Straights](#p0846): tham lam bắt đầu từ giá trị nhỏ nhất còn lại.
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838): sắp xếp rồi cửa sổ trượt trên giá trị.
- [2366. Minimum Replacements to Sort the Array](#p2366): tham lam khó hơn trên mảng.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2333"></a>2333. Minimum Sum of Squared Difference

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-sum-of-squared-difference/) · [Lời giải 4 ngôn ngữ](../../medium/2333-minimum-sum-of-squared-difference/)

### Bài toán hỏi gì

Hai mảng cùng độ dài được so từng vị trí, chi phí là tổng bình phương hiệu. Được phép tăng hoặc giảm 1 các phần tử mảng thứ nhất tối đa `k1` lần và mảng thứ hai tối đa `k2` lần. Tìm chi phí nhỏ nhất có thể đạt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSumSquareDiff(nums1: int[], nums2: int[], k1: int, k2: int) → int`

```text
nums1 = [1, 2, 3, 4], nums2 = [2, 10, 20, 19], k1 = 0, k2 = 0
→ 579

nums1 = [1, 4, 10, 12], nums2 = [5, 8, 6, 9], k1 = 1, k2 = 1
→ 43

nums1 = [5], nums2 = [5], k1 = 3, k2 = 4
→ 0
```

### Cách nghĩ

- **Gộp ngân sách:** mỗi bước ±1, dù trên mảng nào, đều chỉ làm một khoảng cách `d = |nums1[i] − nums2[i]|` giảm 1. Vậy `k1` và `k2` thực chất là một ngân sách chung `k = k1 + k2`, và bài toán chỉ còn trên mảng khoảng cách.
- **Tham lam:** giảm `d` xuống `d − 1` tiết kiệm `d² − (d − 1)² = 2d − 1`, lớn nhất khi `d` lớn nhất. Vậy mỗi bước hãy giảm khoảng cách **lớn nhất hiện tại** (dùng heap cực đại).
- **Vấn đề:** `k` có thể tới 2 · 10⁹, làm từng bước với heap là quá chậm.
- **Nhìn trạng thái cuối:** tham lam "luôn hạ cái cao nhất" giống như **san phẳng đỉnh núi**: cuối cùng mọi khoảng cách lớn hơn một mức `x` bị cắt xuống `x`, và một vài khoảng cách ở mức `x` bị hạ thêm 1.
- **Tìm mức `x`:** chi phí để cắt mọi khoảng cách xuống `x` là `cost(x) = Σ max(0, d − x)`, **giảm dần** theo `x`. Tìm `x` nhỏ nhất có `cost(x) ≤ k` bằng **tìm kiếm nhị phân trên đáp án**.
- Phần dư `rem = k − cost(x)` dùng để hạ `rem` khoảng cách từ `x` xuống `x − 1`. Luôn đủ khoảng cách ở mức `x`, vì nếu không thì `x − 1` cũng đã vừa ngân sách, mâu thuẫn với việc `x` nhỏ nhất.
- Nếu tổng mọi khoảng cách ≤ `k` thì đưa hết về 0: đáp án 0.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án với hàm đơn điệu, như [2187. Minimum Time to Complete Trips](08-tim-kiem-nhi-phan.md#p2187).
- Tham lam với heap: luôn xử lý phần tử lớn nhất.
- Hằng đẳng thức `d² − (d − 1)² = 2d − 1`.

### Ý tưởng và sơ đồ

Ví dụ khoảng cách `[10, 10, 10]`, `k = 5`:

```mermaid
flowchart TD
    A["Tổng = 30 > 5 nên đáp án khác 0"] --> B["Tìm x nhỏ nhất có cost(x) ≤ 5"]
    B --> C["cost(9) = 3 ≤ 5, cost(8) = 6 > 5<br/>→ x = 9"]
    C --> D["Cắt tất cả về 9: [9, 9, 9], dùng 3 bước"]
    D --> E["rem = 2: hạ 2 khoảng cách xuống 8<br/>[8, 8, 9]"]
    E --> F(["64 + 64 + 81 = 209"])
```

Tìm kiếm nhị phân trên mức cắt `x`:

```mermaid
flowchart TD
    I["lo = 0, hi = max(d)"] --> Q{"lo < hi?"}
    Q -- "Không" --> X(["x = lo"])
    Q -- "Có" --> M["mid = (lo + hi) / 2"]
    M --> C{"cost(mid) ≤ k?"}
    C -- "Có" --> H["hi = mid"]
    C -- "Không" --> L["lo = mid + 1"]
    H --> Q
    L --> Q
```

### Các bước giải

1. Tính mảng khoảng cách và `k = k1 + k2`; nếu tổng khoảng cách ≤ `k`, trả về 0.
2. Tìm kiếm nhị phân `x` trong `[0, max(d)]`: `x` nhỏ nhất có `cost(x) ≤ k`.
3. `rem = k − cost(x)`.
4. Đáp án: `Σ min(d, x)² − rem · (2x − 1)`.

### Độ phức tạp

- **Thời gian:** O(n log D), với `D ≤ 10⁵` là khoảng cách lớn nhất.
- **Bộ nhớ:** O(n) cho mảng khoảng cách.

### Sau bài này bạn nên biết

- Khi hai loại thao tác có **cùng hiệu ứng**, gộp ngân sách lại.
- Tham lam "luôn hạ phần tử lớn nhất" với ngân sách khổng lồ: đừng mô phỏng từng bước, hãy mô tả **trạng thái cuối** (san phẳng tới một mức) và tìm mức đó bằng tìm kiếm nhị phân hoặc đếm.
- Đừng quên phần dư: sau khi san phẳng còn `rem` bước lẻ, mỗi bước tiết kiệm `2x − 1`.
- Tràn số: kết quả tới khoảng 10¹⁵, `k` tới 2 · 10⁹; dùng `long` trong C#, và trong JS số vẫn chính xác vì dưới 2⁵³.

### Bài nâng cao gợi ý

- [2233. Maximum Product After K Increments](17-sap-xep-heap-chia-de-tri.md#p2233): tham lam ngược chiều, luôn tăng phần tử nhỏ nhất bằng heap.
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648): cùng ý tưởng "san phẳng đỉnh" với ngân sách lớn, tính tổng bằng công thức cấp số cộng.
- [2187. Minimum Time to Complete Trips](08-tim-kiem-nhi-phan.md#p2187): tìm kiếm nhị phân trên đáp án với hàm kiểm tra đơn điệu.

### Bài liên quan (cùng tag)

- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Binary Search, Greedy, Heap (Priority Queue), Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p2335"></a>2335. Minimum Amount of Time to Fill Cups

**Độ khó:** Dễ · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/) · [Lời giải 4 ngôn ngữ](../../easy/2335-minimum-amount-of-time-to-fill-cups/)

### Bài toán hỏi gì

Một máy rót nước mỗi giây rót được hoặc hai cốc **khác loại**, hoặc một cốc loại bất kỳ. Biết số cốc cần cho ba loại nước, tìm số giây ít nhất để rót xong.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `fillCups(amount: int[]) → int`

```text
amount = [1, 4, 2]
→ 4

amount = [5, 4, 4]
→ 7

amount = [5, 0, 0]
→ 5
```

### Cách nghĩ

- **Mô phỏng tham lam:** mỗi giây rót hai loại còn nhiều nhất (dùng heap hoặc sắp xếp lại ba số). Đúng và đủ nhanh vì số cốc nhỏ, nhưng có thể làm tốt hơn bằng cách suy luận.
- **Hai cận dưới hiển nhiên:**
  - Mỗi giây tối đa 2 cốc, nên cần ít nhất `⌈tổng / 2⌉` giây.
  - Loại nhiều nhất chỉ nhận tối đa 1 cốc mỗi giây, nên cần ít nhất `max` giây.
- **Cả hai cận đều đạt được:**
  - Nếu loại lớn nhất ≥ tổng hai loại kia: ghép mỗi cốc của hai loại nhỏ với một cốc loại lớn, phần còn lại của loại lớn rót một mình. Tổng thời gian đúng bằng `max`.
  - Nếu không: luôn rót hai loại lớn nhất giữ cho ba loại "cân bằng", nên cốc được ghép đôi đến cuối, dư nhiều nhất một cốc. Thời gian là `⌈tổng / 2⌉`.
- Vậy đáp án là `max(max, ⌈tổng / 2⌉)`: một công thức O(1).

### Kiến thức cần có trước

- Lập luận **cận dưới** rồi chỉ ra cách đạt cận dưới.
- Làm tròn lên khi chia số nguyên: `(a + 1) // 2`.
- Tham lam với heap cực đại (cho cách mô phỏng).

### Ý tưởng và sơ đồ

Hai trường hợp quyết định cận nào là đáp án:

```mermaid
flowchart TD
    S["amount = [a, b, c], max = M, tổng = T"] --> Q{"M ≥ T − M?"}
    Q -- "Có: một loại áp đảo" --> A(["Đáp án M: mỗi giây loại lớn nhận 1 cốc"])
    Q -- "Không: cân bằng được" --> B(["Đáp án ⌈T / 2⌉: gần như mọi giây rót 2 cốc"])
```

Mô phỏng tham lam với `[5, 4, 4]` (tổng 13, cận `⌈13/2⌉ = 7`):

```mermaid
flowchart LR
    A0["[5,4,4]"] --> A1["[4,3,4]"] --> A2["[3,3,3]"] --> A3["[2,2,3]"] --> A4["[1,2,2]"] --> A5["[1,1,1]"] --> A6["[0,0,1]"] --> A7(["[0,0,0]<br/>7 giây"])
```

Mỗi mũi tên là một giây rót hai loại còn nhiều nhất (giây cuối chỉ còn một cốc).

### Các bước giải

1. Tính `total = tổng amount` và `largest = max(amount)`.
2. Trả về `max(largest, (total + 1) // 2)`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu suy luận mạnh: tìm **các cận dưới** hiển nhiên, rồi chứng minh luôn đạt được cận lớn nhất trong số đó.
- "Không được ghép hai thứ cùng loại" thường dẫn tới công thức `max(lớn nhất, ⌈tổng / 2⌉)` hoặc so sánh lớn nhất với phần còn lại.
- Khi không chắc công thức, viết mô phỏng tham lam bằng heap để đối chiếu trên ví dụ nhỏ.

### Bài nâng cao gợi ý

- [1753. Maximum Score From Removing Stones](#p1753): cùng ba đống, mỗi lượt lấy từ hai đống khác nhau; đáp án cũng so đống lớn nhất với tổng hai đống còn lại.
- [1953. Maximum Number of Weeks for Which You Can Work](#p1953): nhiều loại việc, không làm cùng loại hai tuần liền; lập luận "loại lớn nhất so với phần còn lại".
- [621. Task Scheduler](#p0621): lập lịch với thời gian nghỉ giữa các việc cùng loại, công thức dựa trên loại xuất hiện nhiều nhất.
- [1405. Longest Happy String](04-xu-ly-chuoi.md#p1405): tham lam bằng heap, tránh quá nhiều ký tự cùng loại liên tiếp.

### Bài liên quan (cùng tag)

- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p2350"></a>2350. Shortest Impossible Sequence of Rolls

**Độ khó:** Khó · **Tag:** Array, Hash Table, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/) · [Lời giải 4 ngôn ngữ](../../hard/2350-shortest-impossible-sequence-of-rolls/)

### Bài toán hỏi gì

Một con xúc xắc `k` mặt được tung nhiều lần, ghi lại dãy kết quả. Tìm độ dài nhỏ nhất `L` sao cho tồn tại một dãy `L` mặt **không** xuất hiện dưới dạng dãy con (không cần liên tiếp) của dãy kết quả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shortestSequence(rolls: int[], k: int) → int`

```text
rolls = [4, 2, 1, 2, 3, 3, 2, 4, 1], k = 4
→ 3

rolls = [1, 1, 2, 2], k = 2
→ 2

rolls = [1, 1, 3, 2, 2, 2, 3, 3], k = 4
→ 1
```

### Cách nghĩ

- **Ngây thơ:** với `L = 1, 2, ...`, liệt kê cả `kᴸ` dãy và kiểm tra từng dãy có là dãy con không. Số dãy bùng nổ theo hàm mũ.
- **Đổi câu hỏi:** "mọi dãy độ dài `L` đều xuất hiện" cần điều kiện gì? Với `L = 1`, cần mọi mặt `1..k` xuất hiện ít nhất một lần. Với `L = 2`, cần sau một vị trí chứa đủ `k` mặt, phần còn lại *lại* chứa đủ `k` mặt...
- **Cắt tham lam thành khối:** đi từ trái sang phải, cắt một khối ngay khi khối đó vừa chứa đủ `k` mặt. Giả sử được `c` khối đầy đủ và một phần đuôi chưa đủ.
  - **Mọi dãy độ dài `c` đều xuất hiện:** lấy mặt thứ nhất trong khối 1, mặt thứ hai trong khối 2, ..., vì khối nào cũng có đủ mặt.
  - **Có một dãy độ dài `c + 1` không xuất hiện:** với mỗi khối, chọn mặt **làm khối đó đầy** (mặt này chỉ xuất hiện ở vị trí cuối khối). Cuối cùng chọn một mặt vắng mặt trong phần đuôi. Bất kỳ cách khớp nào cũng phải dùng mặt thứ `i` không sớm hơn cuối khối `i`, nên tới mặt cuối cùng chỉ còn phần đuôi, và đuôi không có mặt đó.
- Vậy đáp án là `c + 1`, và chỉ cần một tập hợp được xoá mỗi khi đủ `k` phần tử.

### Kiến thức cần có trước

- Khái niệm dãy con (không cần liên tiếp) và cách kiểm tra tham lam, như trong [392. Is Subsequence](02-hai-con-tro.md#p0392).
- Tập hợp (set) để đếm số giá trị khác nhau.
- Lập luận tham lam bằng hai chiều: chứng minh "làm được" và "không thể tốt hơn".

### Ý tưởng và sơ đồ

Ví dụ `rolls = [4, 2, 1, 2, 3, 3, 2, 4, 1]`, `k = 4`:

```mermaid
flowchart LR
    B1["Khối 1: 4, 2, 1, 2, 3<br/>đủ 4 mặt, mặt cuối là 3"] --> B2["Khối 2: 3, 2, 4, 1<br/>đủ 4 mặt, mặt cuối là 1"]
    B2 --> T["Đuôi: rỗng"]
    T --> R(["c = 2 khối, đáp án c + 1 = 3"])
```

Dãy không xuất hiện tương ứng: `[3, 1, x]` với `x` bất kỳ (đuôi rỗng nên thiếu mọi mặt). Thật vậy, mặt 3 xuất hiện sớm nhất ở vị trí 4 (đếm từ 0), mặt 1 sau đó sớm nhất ở vị trí 8, sau vị trí 8 không còn gì.

Logic cắt khối:

```mermaid
flowchart TD
    A["Đọc mặt r, thêm vào seen"] --> Q{"seen có đủ k mặt?"}
    Q -- "Có" --> C["complete += 1<br/>xoá seen"]
    Q -- "Chưa" --> N["Đọc mặt tiếp theo"]
    C --> N
    N --> A
```

### Các bước giải

1. Khởi tạo tập `seen` rỗng và `complete = 0`.
2. Với mỗi lần tung `r`: thêm `r` vào `seen`; nếu `seen` có đủ `k` phần tử thì tăng `complete` và xoá `seen`.
3. Trả về `complete + 1`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử thêm vào tập một lần; tổng chi phí xoá tập không vượt quá tổng số lần thêm.
- **Bộ nhớ:** O(k).

### Sau bài này bạn nên biết

- Bài hỏi về "mọi dãy con độ dài L" thường có cấu trúc **khối tham lam**: mỗi khối chứa đủ mọi ký hiệu cho thêm một độ dài.
- Chứng minh tham lam cần hai chiều: xây được với `c`, và chỉ ra phản ví dụ với `c + 1` (ở đây là các mặt làm khối đầy).
- Lời giải ngắn của bài Hard thường đến từ việc đổi câu hỏi đếm thành một cấu trúc đơn giản.

### Bài nâng cao gợi ý

- [392. Is Subsequence](02-hai-con-tro.md#p0392): kiểm tra một dãy có là dãy con, nền tảng của lập luận khớp tham lam.
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): kiểm tra nhiều từ cùng lúc có là dãy con của một chuỗi.
- [115. Distinct Subsequences](10-quy-hoach-dong.md#p0115): đếm số cách một chuỗi xuất hiện như dãy con, phiên bản quy hoạch động.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table)
- [659. Split Array into Consecutive Subsequences](#p0659) (Array, Greedy, Hash Table)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Array, Greedy, Hash Table)
- [846. Hand of Straights](#p0846) (Array, Greedy, Hash Table)
- [954. Array of Doubled Pairs](01-mang-va-bang-bam.md#p0954) (Array, Greedy, Hash Table)

---

## <a id="p2366"></a>2366. Minimum Replacements to Sort the Array

**Độ khó:** Khó · **Tag:** Array, Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-replacements-to-sort-the-array/) · [Lời giải 4 ngôn ngữ](../../hard/2366-minimum-replacements-to-sort-the-array/)

### Bài toán hỏi gì

Mỗi thao tác chọn một phần tử và thay nó bằng hai số nguyên dương có tổng bằng nó, đặt đúng tại chỗ cũ. Tìm số thao tác ít nhất để mảng trở thành không giảm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumReplacement(nums: int[]) → int`

```text
nums = [3, 9, 3]
→ 2

nums = [1, 2, 3, 4, 5]
→ 0

nums = [7]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách tách là vô vọng: một số `10⁹` có vô số cách chia. Cần một lập luận tham lam.
- **Nên đi từ đâu?** Phần tử cuối không bao giờ cần tách: tách nó chỉ làm số cuối nhỏ đi, khiến mọi thứ bên trái khó hơn. Vậy phần tử cuối là "mốc" cố định, và ta **đi từ phải sang trái**.
- Gọi `limit` là giá trị đứng ngay bên phải (sau khi đã xử lý). Phần tử `x ≤ limit` giữ nguyên và trở thành `limit` mới, vì giữ nguyên vừa tốn 0 thao tác vừa để lại giá trị lớn nhất có thể.
- Nếu `x > limit`, phải chia `x` thành các mảnh đều `≤ limit`. **Hai câu hỏi then chốt:**
  1. *Ít nhất bao nhiêu mảnh?* `k = ⌈x / limit⌉`, tốn `k − 1` thao tác (mỗi thao tác tăng số mảnh thêm 1).
  2. *Chia `k` mảnh thế nào?* Các mảnh phải xếp tăng dần, và mảnh **trái nhất** sẽ là `limit` mới cho phần còn lại. Muốn bên trái dễ thở nhất, ta muốn mảnh nhỏ nhất **càng lớn càng tốt**: chia đều nhất, mảnh nhỏ nhất là `⌊x / k⌋`.
- Dùng nhiều hơn `k` mảnh vừa tốn thêm thao tác vừa làm mảnh nhỏ nhất bé đi, nên `k` mảnh là tối ưu ở cả hai tiêu chí cùng lúc. Đó là lý do tham lam đúng.

### Kiến thức cần có trước

- Chia làm tròn lên: `⌈a / b⌉ = (a + b − 1) // b` với số dương.
- Tư duy tham lam "xử lý từ đầu có ràng buộc cứng": ở đây là từ cuối mảng.

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 9, 3]`:

```mermaid
flowchart RL
    S["limit = 3 (phần tử cuối)"] --> A["x = 9 > 3<br/>k = ⌈9/3⌉ = 3 mảnh: 3,3,3<br/>+2 thao tác, limit = ⌊9/3⌋ = 3"]
    A --> B["x = 3 ≤ 3<br/>giữ nguyên, limit = 3"]
    B --> R(["Tổng: 2 thao tác"])
```

Vì sao chia đều? Ví dụ `x = 10`, `limit = 4`: cần `k = 3` mảnh.

```mermaid
flowchart TD
    X["x = 10, limit = 4, k = 3"] --> P1["Cách chia 2, 4, 4<br/>mảnh trái nhất = 2"]
    X --> P2["Cách chia 3, 3, 4<br/>mảnh trái nhất = 3 = ⌊10/3⌋"]
    P1 --> W["Bên trái phải ≤ 2: khó hơn"]
    P2 --> G(["Bên trái chỉ cần ≤ 3: tốt nhất"])
```

### Các bước giải

1. `limit = nums[n − 1]`, `ops = 0`.
2. Duyệt `i` từ `n − 2` về 0, `x = nums[i]`:
   - nếu `x ≤ limit`: `limit = x`;
   - ngược lại: `k = ⌈x / limit⌉`, `ops += k − 1`, `limit = ⌊x / k⌋`.
3. Trả về `ops`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một đầu của mảng "không bao giờ nên thay đổi", hãy duyệt **ngược** từ đầu đó.
- Mẹo tham lam kép: chọn số mảnh ít nhất **và** chia đều để giữ biên trái lớn nhất; hai mục tiêu không mâu thuẫn nên tham lam đúng.
- Kết quả có thể tới cỡ 10¹⁴: C# dùng `long`; JS vẫn chính xác vì nhỏ hơn 2⁵³.
- Phân biệt `⌈x / limit⌉` (số mảnh) và `⌊x / k⌋` (mảnh nhỏ nhất): nhầm hai phép làm tròn là lỗi hay gặp.

### Bài nâng cao gợi ý

- [1760. Minimum Limit of Balls in a Bag](08-tim-kiem-nhi-phan.md#p1760): cũng tách số thành các mảnh `≤ limit` với `⌈x / limit⌉ − 1` thao tác, kết hợp tìm kiếm nhị phân trên đáp án.
- [2439. Minimize Maximum of Array](08-tim-kiem-nhi-phan.md#p2439): dồn giá trị giữa các phần tử kề nhau, lập luận tham lam với tổng tiền tố.
- [330. Patching Array](#p0330): tham lam giữ "biên có thể đạt được" lớn nhất ở mỗi bước.

### Bài liên quan (cùng tag)

- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Array, Greedy, Math)
- [910. Smallest Range II](05-toan-va-bit.md#p0910) (Array, Greedy, Math)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Array, Greedy, Math)
- [1217. Minimum Cost to Move Chips to The Same Position](05-toan-va-bit.md#p1217) (Array, Greedy, Math)
- [1330. Reverse Subarray To Maximize Array Value](05-toan-va-bit.md#p1330) (Array, Greedy, Math)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Greedy, Math)

---

## <a id="p2383"></a>2383. Minimum Hours of Training to Win a Competition

**Độ khó:** Dễ · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-hours-of-training-to-win-a-competition/) · [Lời giải 4 ngôn ngữ](../../easy/2383-minimum-hours-of-training-to-win-a-competition/)

### Bài toán hỏi gì

Bạn lần lượt đấu với các đối thủ theo thứ tự cố định. Muốn thắng phải có năng lượng **và** kinh nghiệm đều **lớn hơn hẳn** đối thủ; thắng xong bạn mất năng lượng bằng năng lượng của họ và được cộng kinh nghiệm bằng kinh nghiệm của họ. Trước khi thi, mỗi giờ luyện tập tăng 1 điểm cho một chỉ số. Tìm số giờ luyện tập ít nhất để thắng tất cả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minNumberOfHours(initialEnergy: int, initialExperience: int, energy: int[], experience: int[]) → int`

```text
initialEnergy = 5
initialExperience = 3
energy = [1, 4, 3, 2]
experience = [2, 6, 3, 1]
→ 8

initialEnergy = 2
initialExperience = 4
energy = [1]
experience = [3]
→ 0

initialEnergy = 1
initialExperience = 1
energy = [1]
experience = [1]
→ 2
```

### Cách nghĩ

- **Tách hai chỉ số:** năng lượng và kinh nghiệm không ảnh hưởng lẫn nhau, nên tính riêng rồi cộng.
- **Năng lượng chỉ giảm.** Thời điểm khó nhất là trận cuối: trước trận đó bạn đã mất tổng năng lượng các đối thủ trước, và vẫn phải còn lớn hơn đối thủ cuối. Gộp lại: năng lượng ban đầu phải **lớn hơn tổng năng lượng mọi đối thủ**. Số giờ cần: `max(0, tổng + 1 − năng lượng ban đầu)`.
- **Kinh nghiệm chỉ tăng**, nên không có "thời điểm khó nhất" cố định; phải đi lần lượt. Khi gặp đối thủ mà chưa đủ, ta bù **vừa đủ** `e + 1 − exp`.
- **Vì sao bù đúng lúc là tối ưu?** Một điểm luyện tập thêm trước giải đấu có tác dụng như nhau ở mọi trận sau, nên luyện "dồn" lúc đầu hay "bù khi cần" cho cùng tổng. Bù đúng phần thiếu tại mỗi trận là ít nhất có thể, vì nếu ít hơn thì thua ngay trận đó.

### Kiến thức cần có trước

- Duyệt mảng, tính tổng.
- Tư duy tham lam đơn giản (mỗi bước chỉ quyết định điều cần thiết lúc đó), như ở [55. Jump Game](#p0055).

### Ý tưởng và sơ đồ

Ví dụ năng lượng ban đầu 5, kinh nghiệm ban đầu 3, `energy = [1, 4, 3, 2]`, `experience = [2, 6, 3, 1]`:

- Năng lượng: tổng 10, cần 11, thiếu `11 − 5 = 6` giờ.
- Kinh nghiệm đi lần lượt:

```mermaid
flowchart LR
    A["exp = 3, gặp 2<br/>đủ, exp = 5"] --> B["gặp 6: 5 ≤ 6<br/>bù 2 giờ, exp = 7<br/>thắng, exp = 13"]
    B --> C["gặp 3: đủ<br/>exp = 16"]
    C --> D["gặp 1: đủ<br/>exp = 17"]
    D --> R(["6 + 2 = 8 giờ"])
```

Quy tắc cho mỗi đối thủ có kinh nghiệm `e`:

```mermaid
flowchart TD
    S["exp hiện tại"] --> Q{"exp ≤ e?"}
    Q -- "Có" --> T["hours += e + 1 − exp<br/>exp = e + 1"] --> W["exp += e"]
    Q -- "Không" --> W
```

### Các bước giải

1. `hours = max(0, sum(energy) + 1 − initialEnergy)`.
2. `exp = initialExperience`. Với mỗi `e` trong `experience`: nếu `exp ≤ e` thì cộng `e + 1 − exp` vào `hours` và đặt `exp = e + 1`; sau đó `exp += e`.
3. Trả về `hours`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi hai tài nguyên độc lập, **tách riêng** để mỗi phần trở nên đơn giản.
- Tài nguyên **chỉ giảm**: điều kiện khó nhất nằm ở cuối, gộp bằng một phép tổng. Tài nguyên **chỉ tăng**: phải mô phỏng theo thứ tự.
- Bẫy "lớn hơn hẳn": điều kiện là `>` chứ không phải `≥`, nên luôn có `+ 1`.

### Bài nâng cao gợi ý

- [2126. Destroying Asteroids](#p2126): khối lượng tăng sau mỗi lần thắng, nhưng được chọn thứ tự nên phải sắp xếp.
- [134. Gas Station](#p0134): nhiên liệu tăng giảm dọc đường, dùng tổng tiền tố để tìm điểm xuất phát.
- [2410. Maximum Matching of Players With Trainers](#p2410): tham lam ghép cặp theo điều kiện lớn hơn hoặc bằng.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p2405"></a>2405. Optimal Partition of String

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/optimal-partition-of-string/) · [Lời giải 4 ngôn ngữ](../../medium/2405-optimal-partition-of-string/)

### Bài toán hỏi gì

Chia chuỗi thành **ít mảnh liên tiếp nhất** sao cho trong mỗi mảnh không có chữ cái nào lặp lại, rồi trả về số mảnh.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `partitionString(s: string) → int`

```text
s = "abacaba"
→ 4

s = "ssssss"
→ 6

s = "a"
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt điểm cắt, hoặc quy hoạch động `dp[i]` = số mảnh ít nhất cho tiền tố dài `i`. Đúng, nhưng phức tạp hơn mức cần thiết.
- **Câu hỏi then chốt: khi nào buộc phải cắt?** Chỉ khi chữ cái kế tiếp đã có trong mảnh hiện tại. Trước thời điểm đó, cắt sớm chỉ làm mảnh ngắn đi mà chẳng được gì.
- **Vì sao tham lam đúng?** Lập luận "đi xa nhất có thể": giả sử một cách chia tối ưu cắt mảnh đầu sớm hơn. Ta dời điểm cắt đó sang phải tới chỗ tham lam cắt: mảnh đầu vẫn không lặp (tham lam đảm bảo), mảnh thứ hai chỉ ngắn đi nên cũng không lặp. Số mảnh không tăng. Lặp lại cho các mảnh sau, ta biến cách tối ưu thành cách tham lam mà không mất gì.
- **Nhớ chữ cái của mảnh hiện tại:** chỉ có 26 chữ thường, nên một số nguyên 26 bit là đủ; khi cắt, đặt lại về 0.

### Kiến thức cần có trước

- Tập hợp / bảng băm, hoặc dùng bitmask để biểu diễn tập nhỏ.
- Ý tưởng tham lam "kéo dài tối đa" và lập luận trao đổi.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): cùng kiểu theo dõi ký tự đã gặp trong một đoạn.

### Ý tưởng và sơ đồ

Với `s = "abacaba"`:

```mermaid
flowchart LR
    A["'a','b'<br/>mảnh 1 = ab"] --> B["'a' đã có → cắt<br/>mảnh 2 = ac"]
    B --> C["'a' đã có → cắt<br/>mảnh 3 = ab"]
    C --> D["'a' đã có → cắt<br/>mảnh 4 = a"]
    D --> R(["4 mảnh"])
```

Logic tại mỗi ký tự:

```mermaid
flowchart TD
    X["Ký tự ch, bit = 1 << (ch - 'a')"] --> Q{"seen & bit ≠ 0?"}
    Q -- "Có" --> CUT["parts++<br/>seen = 0"] --> ADD["seen |= bit"]
    Q -- "Không" --> ADD
```

### Các bước giải

1. `parts = 1`, `seen = 0`.
2. Với mỗi ký tự, tính bit tương ứng.
3. Nếu bit đã có trong `seen`, tăng `parts` và đặt `seen = 0`.
4. Bật bit vào `seen`.
5. Trả về `parts`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), chỉ một số nguyên.

### Sau bài này bạn nên biết

- Tham lam "kéo dài mảnh hiện tại đến khi bắt buộc phải dừng" là mẫu chung của nhiều bài chia đoạn tối thiểu.
- Chứng minh tham lam bằng **lập luận dời điểm cắt** (exchange argument).
- Bitmask là cách gọn và nhanh để biểu diễn tập ký tự khi bảng chữ cái nhỏ.
- Đừng quên mảnh cuối: khởi tạo `parts = 1` vì chuỗi không rỗng.

### Bài nâng cao gợi ý

- [763. Partition Labels](#p0763): ngược lại, chia thành **nhiều** mảnh nhất sao cho mỗi chữ chỉ thuộc một mảnh.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): tìm đoạn dài nhất không lặp ký tự bằng cửa sổ trượt.
- [1239. Maximum Length of a Concatenated String with Unique Characters](09-quay-lui.md#p1239): dùng bitmask chữ cái kết hợp quay lui.

### Bài liên quan (cùng tag)

- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, Hash Table, String)
- [763. Partition Labels](#p0763) (Greedy, Hash Table, String)
- [767. Reorganize String](#p0767) (Greedy, Hash Table, String)
- [1400. Construct K Palindrome Strings](04-xu-ly-chuoi.md#p1400) (Greedy, Hash Table, String)
- [1520. Maximum Number of Non-Overlapping Substrings](04-xu-ly-chuoi.md#p1520) (Greedy, Hash Table, String)
- [1647. Minimum Deletions to Make Character Frequencies Unique](#p1647) (Greedy, Hash Table, String)

---

## <a id="p2410"></a>2410. Maximum Matching of Players With Trainers

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-matching-of-players-with-trainers/) · [Lời giải 4 ngôn ngữ](../../medium/2410-maximum-matching-of-players-with-trainers/)

### Bài toán hỏi gì

Mỗi cầu thủ có một mức năng lực, mỗi huấn luyện viên có một mức sức chứa. Một cầu thủ ghép được với huấn luyện viên có sức chứa **không nhỏ hơn** năng lực của mình, và mỗi người chỉ được ghép tối đa một lần. Tìm số cặp ghép nhiều nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `matchPlayersAndTrainers(players: int[], trainers: int[]) → int`

```text
players = [4, 7, 9], trainers = [8, 2, 5, 8]
→ 2

players = [1, 1, 1], trainers = [10]
→ 1

players = [5], trainers = [4]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** coi như bài ghép cặp trên đồ thị hai phía tổng quát, hoặc với mỗi cầu thủ dò tìm huấn luyện viên phù hợp: chậm và phức tạp không cần thiết.
- **Cấu trúc đặc biệt:** điều kiện ghép chỉ là một phép so sánh `player ≤ trainer`. Khi cả hai danh sách được **sắp xếp**, tập huấn luyện viên phù hợp với một cầu thủ là một **hậu tố** của danh sách; cầu thủ càng mạnh thì hậu tố càng ngắn.
- **Câu hỏi tham lam:** huấn luyện viên yếu nhất nên nhận ai? Nếu họ không nhận nổi cầu thủ yếu nhất đang chờ thì họ không nhận nổi ai cả, bỏ qua chẳng mất gì. Nếu nhận được, hãy ghép với **cầu thủ yếu nhất**: mọi cầu thủ khác đều khó ghép hơn, để dành huấn luyện viên mạnh cho họ.
- **Lập luận trao đổi:** trong một cách ghép tối ưu, nếu cầu thủ yếu nhất ghép với người khác, ta hoán đổi cho khớp với cách tham lam mà số cặp không giảm.
- Kết quả: sắp xếp hai mảng rồi dùng **hai con trỏ**.

### Kiến thức cần có trước

- Sắp xếp và kỹ thuật hai con trỏ.
- Lập luận tham lam bằng trao đổi (exchange argument).

### Ý tưởng và sơ đồ

Với `players = [4, 7, 9]`, `trainers = [8, 2, 5, 8]` → sau sắp xếp `trainers = [2, 5, 8, 8]`:

```mermaid
flowchart TD
    A["trainer 2: 4 > 2 → bỏ qua"] --> B["trainer 5: 4 ≤ 5 → ghép (4,5)<br/>i = 1"]
    B --> C["trainer 8: 7 ≤ 8 → ghép (7,8)<br/>i = 2"]
    C --> D["trainer 8: 9 > 8 → bỏ qua"]
    D --> R(["2 cặp"])
```

Quy tắc với mỗi huấn luyện viên:

```mermaid
flowchart LR
    T["Huấn luyện viên t<br/>(tăng dần)"] --> Q{"Còn cầu thủ và<br/>players[i] ≤ t?"}
    Q -- "Có" --> M["Ghép, i++"]
    Q -- "Không" --> S["Bỏ qua t"]
```

### Các bước giải

1. Sắp xếp `players` và `trainers` tăng dần.
2. `i = 0` trỏ tới cầu thủ yếu nhất chưa ghép.
3. Với mỗi `t` trong `trainers`: nếu `i` còn hợp lệ và `players[i] ≤ t` thì tăng `i`.
4. Trả về `i`.

### Độ phức tạp

- **Thời gian:** O(n log n + m log m) cho sắp xếp, phần quét O(n + m).
- **Bộ nhớ:** O(1) ngoài bộ nhớ của sắp xếp.

### Sau bài này bạn nên biết

- Bài ghép cặp với điều kiện **so sánh một chiều** thường giải được bằng sắp xếp + hai con trỏ, không cần thuật toán ghép cặp tổng quát.
- "Người yếu nhất ghép với người đủ sức yếu nhất" là mẫu tham lam kinh điển.
- Bài này gần như trùng [455. Assign Cookies](02-hai-con-tro.md#p0455); nhận ra bài cũ dưới tên mới tiết kiệm rất nhiều thời gian.

### Bài nâng cao gợi ý

- [455. Assign Cookies](02-hai-con-tro.md#p0455): cùng bài toán dưới vỏ khác.
- [881. Boats to Save People](02-hai-con-tro.md#p0881): hai con trỏ từ hai đầu, ghép nặng nhất với nhẹ nhất.
- [870. Advantage Shuffle](#p0870): ghép để thắng nhiều nhất, tham lam trên mảng đã sắp xếp.
- [2071. Maximum Number of Tasks You Can Assign](08-tim-kiem-nhi-phan.md#p2071): nâng cấp khó với thuốc tăng sức, cần tìm kiếm nhị phân đáp án.

### Bài liên quan (cùng tag)

- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Greedy, Sorting, Two Pointers)
- [870. Advantage Shuffle](#p0870) (Array, Greedy, Sorting, Two Pointers)
- [881. Boats to Save People](02-hai-con-tro.md#p0881) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p2412"></a>2412. Minimum Money Required Before Transactions

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-money-required-before-transactions/) · [Lời giải 4 ngôn ngữ](../../hard/2412-minimum-money-required-before-transactions/)

### Bài toán hỏi gì

Mỗi giao dịch yêu cầu trong tay có ít nhất `cost` tiền, lấy đi `cost` rồi trả lại `cashback`. Tìm số tiền ban đầu nhỏ nhất để có thể thực hiện hết các giao dịch theo **mọi** thứ tự có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumMoney(transactions: int[][]) → int`

```text
transactions = [[2, 1], [5, 0], [4, 2]]
→ 10

transactions = [[3, 0], [0, 3]]
→ 3

transactions = [[0, 0]]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị để tìm thứ tự xấu nhất: n! hoán vị, không khả thi.
- **Đổi câu hỏi:** "đủ cho mọi thứ tự" nghĩa là đủ cho **thứ tự tệ nhất**. Vậy ta cần hình dung kẻ thù sẽ sắp xếp thế nào để vắt kiệt ta.
- **Phân loại giao dịch:** giao dịch **lỗ** (`cost > cashback`) làm giảm tiền; giao dịch **không lỗ** không làm giảm. Kẻ thù muốn ta nghèo nhất trước một giao dịch đắt, nên sẽ cho chạy **hết các giao dịch lỗ trước**. Gọi tổng số tiền lỗ là `L`.
- **Giao dịch "chốt hạ"** là giao dịch được đặt sau khi đã bị trừ gần hết. Có hai trường hợp:
  - Nếu nó là giao dịch **lỗ**, phần lỗ của chính nó đã nằm trong `L`, nhưng nó chưa xảy ra, nên lúc đó ta đã mất `L - (cost - cashback)` và cần thêm `cost`: tổng `L + cashback`.
  - Nếu nó là giao dịch **không lỗ**, mọi giao dịch lỗ đã chạy xong: cần `L + cost`.
- Gộp lại: với mọi giao dịch, phần cần thêm là `min(cost, cashback)` (với giao dịch lỗ là `cashback`, với giao dịch không lỗ là `cost`). Đáp án là `L + max(min(cost, cashback))`.
- Số tiền này cũng **đủ** cho mọi thứ tự khác: tại bất kỳ thời điểm nào, tiền đã mất không vượt `L` trừ đi phần lỗ của các giao dịch chưa chạy, nên luôn còn đủ cho giao dịch tiếp theo.

### Kiến thức cần có trước

- Tư duy "trường hợp xấu nhất" trong bài tham lam.
- [134. Gas Station](#p0134): theo dõi số dư khi đi qua một chuỗi thu chi.
- Chú ý tràn số: tổng có thể vượt 2³¹, cần số nguyên 64 bit.

### Ý tưởng và sơ đồ

Với `[[2,1], [5,0], [4,2]]`: cả ba đều lỗ, `L = 1 + 5 + 2 = 8`; `min(cost, cashback)` lần lượt là `1, 0, 2`.

```mermaid
flowchart LR
    A["Tổng lỗ L = 8"] --> C["Giao dịch chốt tốt nhất cho kẻ thù:<br/>[4,2] cần thêm cashback = 2"]
    C --> R(["Đáp án 8 + 2 = 10"])
```

Kiểm tra bằng thứ tự xấu nhất: bắt đầu với 10, chạy `[2,1]` còn 9, chạy `[5,0]` còn 4, chạy `[4,2]` cần 4: vừa đủ.

```mermaid
flowchart TD
    T["Giao dịch (cost, cashback)"] --> Q{"cost > cashback?"}
    Q -- "Có: lỗ" --> L1["L += cost - cashback<br/>extra = max(extra, cashback)"]
    Q -- "Không" --> L2["extra = max(extra, cost)"]
    L1 --> F(["Đáp án = L + extra"])
    L2 --> F
```

### Các bước giải

1. `L = 0`, `extra = 0` (kiểu 64 bit).
2. Với mỗi giao dịch: nếu lỗ, cộng phần lỗ vào `L` và cập nhật `extra` bằng `cashback`; nếu không, cập nhật `extra` bằng `cost`.
3. Trả về `L + extra`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt, không cần sắp xếp.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với yêu cầu "đúng cho mọi thứ tự", hãy **xây dựng thứ tự tệ nhất** rồi giải cho riêng nó, sau đó chứng minh nó thật sự tệ nhất.
- Phân loại phần tử theo tác động (lỗ / không lỗ) thường làm lộ cấu trúc tham lam.
- Cẩn thận phần tử "chốt" được tính hai lần: phần lỗ của nó nằm trong `L` nhưng chưa xảy ra.
- Dùng 64 bit cho tổng tiền.

### Bài nâng cao gợi ý

- [134. Gas Station](#p0134): số dư khi đi vòng tròn, tìm điểm bắt đầu.
- [174. Dungeon Game](10-quy-hoach-dong.md#p0174): số máu ban đầu nhỏ nhất trên lưới, quy hoạch động ngược.
- [1665. Minimum Initial Energy to Finish Tasks](#p1665): ta được **chọn** thứ tự, tham lam sắp xếp theo `minimum - actual`.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2429"></a>2429. Minimize XOR

**Độ khó:** Trung bình · **Tag:** Greedy, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-xor/) · [Lời giải 4 ngôn ngữ](../../medium/2429-minimize-xor/)

### Bài toán hỏi gì

Cho `num1` và `num2`, hãy chọn một số nguyên dương `x` có **số bit 1 bằng đúng số bit 1 của `num2`**, sao cho `x XOR num1` nhỏ nhất. Trả về `x`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimizeXor(num1: int, num2: int) → int`

```text
num1 = 3, num2 = 5
→ 3

num1 = 1, num2 = 12
→ 3

num1 = 1, num2 = 1
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi `x` có đúng `c` bit 1 (với `c` là số bit 1 của `num2`): số lượng là tổ hợp C(31, c), có thể lên tới hàng trăm triệu. Không ổn.
- **Đầu tiên, tách bỏ thông tin thừa:** từ `num2` ta chỉ cần **một con số** `c`. Giá trị cụ thể của `num2` không quan trọng.
- **Câu hỏi then chốt:** một bit 1 của `x` đặt ở đâu thì "lời" nhất? Phép XOR so từng vị trí: nếu `num1` có 1 ở vị trí đó, đặt 1 vào `x` sẽ **xóa** bit này khỏi kết quả; nếu `num1` có 0, đặt 1 vào `x` sẽ **thêm** một bit vào kết quả.
- **Tính chất của số nhị phân:** bit `k` lớn hơn tổng mọi bit thấp hơn cộng lại (2ᵏ > 2ᵏ⁻¹ + ... + 1). Vì vậy ưu tiên xóa các bit cao nhất của `num1` trước: đây là **tham lam từ bit cao xuống**.
- **Nếu còn dư bit:** khi đã dùng hết bit 1 của `num1` mà vẫn còn bit phải đặt, mỗi bit thêm vào chắc chắn làm kết quả tăng. Để tăng ít nhất, đặt vào các vị trí **thấp nhất** còn trống trong `x`.
- Nếu `c` nhỏ hơn số bit 1 của `num1`, ta chỉ xóa được `c` bit cao nhất; các bit thấp còn lại của `num1` vẫn nằm trong kết quả, và đó là điều không tránh được.

### Kiến thức cần có trước

- Biểu diễn nhị phân, phép `XOR`, dịch bit `>>`, `<<`, kiểm tra bit `(v >> b) & 1`.
- Đếm số bit 1, như [191. Number of 1 Bits](05-toan-va-bit.md#p0191).
- Lập luận tham lam theo trọng số bit giảm dần.

### Ý tưởng và sơ đồ

Ví dụ `num1 = 8` (`1000`), `num2 = 7` (3 bit 1):

```mermaid
flowchart LR
    S["c = 3, x = 0000"] --> P1["Pha 1, từ bit cao:<br/>bit 3 của num1 là 1<br/>x = 1000, c = 2"]
    P1 --> P2["Pha 2, từ bit thấp:<br/>bit 0 trống → x = 1001, c = 1<br/>bit 1 trống → x = 1011, c = 0"]
    P2 --> R(["x = 11, x XOR 8 = 3"])
```

Quyết định cho mỗi bit trong hai pha:

```mermaid
flowchart TD
    A["Pha 1: duyệt bit b từ 30 về 0"] --> Q1{"c > 0 và num1 có bit b?"}
    Q1 -- "Có" --> S1["Bật bit b trong x, c giảm 1"]
    Q1 -- "Không" --> A
    S1 --> A
    A -- "Xong" --> B["Pha 2: duyệt bit b từ 0 lên"]
    B --> Q2{"c > 0 và bit b của x đang là 0?"}
    Q2 -- "Có" --> S2["Bật bit b trong x, c giảm 1"]
    Q2 -- "Không" --> B
    S2 --> B
    B -- "c = 0" --> R(["Trả về x"])
```

### Các bước giải

1. Đếm `c` = số bit 1 của `num2`.
2. Duyệt bit từ 30 xuống 0: nếu `num1` có bit này và `c > 0`, bật bit trong `x`, giảm `c`.
3. Duyệt bit từ 0 lên: nếu `c > 0` và bit này của `x` đang tắt, bật nó, giảm `c`.
4. Trả về `x`.

### Độ phức tạp

- **Thời gian:** O(log V), mỗi pha khoảng 31 bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trong bài tối ưu theo giá trị nhị phân, **bit cao quyết định tất cả**: tham lam từ bit cao xuống thường đúng.
- Bóc tách dữ liệu đầu vào xem thực sự cần gì (ở đây chỉ cần popcount của `num2`) giúp bài toán đơn giản hẳn.
- Phân biệt rõ hai tình huống: bit "xóa được" (ưu tiên cao) và bit "bắt buộc thêm" (ưu tiên thấp).
- Trong JS, các phép bit làm việc trên số 32 bit có dấu; ở đây giá trị dưới 2³⁰ nên an toàn.

### Bài nâng cao gợi ý

- [136. Single Number](05-toan-va-bit.md#p0136): tính chất tự triệt tiêu của XOR, nền tảng để hiểu bài này.
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421): cũng tham lam từ bit cao, nhưng kết hợp với trie.
- [1835. Find XOR Sum of All Pairs Bitwise AND](05-toan-va-bit.md#p1835): suy luận XOR theo từng bit độc lập.

### Bài liên quan (cùng tag)

- [397. Integer Replacement](05-toan-va-bit.md#p0397) (Bit Manipulation, Greedy)
- [861. Score After Flipping Matrix](#p0861) (Bit Manipulation, Greedy)
- [1386. Cinema Seat Allocation](#p1386) (Bit Manipulation, Greedy)
- [1558. Minimum Numbers of Function Calls to Make Target Array](05-toan-va-bit.md#p1558) (Bit Manipulation, Greedy)
- [2571. Minimum Operations to Reduce an Integer to 0](05-toan-va-bit.md#p2571) (Bit Manipulation, Greedy)
- [2680. Maximum OR](#p2680) (Bit Manipulation, Greedy)

---

## <a id="p2449"></a>2449. Minimum Number of Operations to Make Arrays Similar

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-arrays-similar/) · [Lời giải 4 ngôn ngữ](../../hard/2449-minimum-number-of-operations-to-make-arrays-similar/)

### Bài toán hỏi gì

Một thao tác chọn hai chỉ số khác nhau, cộng 2 vào một phần tử và trừ 2 ở phần tử kia. Tìm số thao tác ít nhất để biến `nums` thành một mảng có **cùng tập giá trị (kể cả lặp)** với `target`, không quan tâm thứ tự. Đề bảo đảm luôn làm được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `makeSimilar(nums: int[], target: int[]) → int`

```text
nums = [8, 12, 6], target = [2, 14, 10]
→ 2

nums = [1, 2, 5], target = [4, 1, 3]
→ 1

nums = [1, 1, 1, 1, 1], target = [1, 1, 1, 1, 1]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng hoặc tìm kiếm trạng thái: không gian quá lớn.
- **Quan sát 1: cộng hay trừ 2 không đổi tính chẵn lẻ.** Số lẻ mãi là số lẻ, số chẵn mãi là số chẵn. Vậy bài tách thành **hai bài độc lập**: ghép các số lẻ của `nums` với các số lẻ của `target`, và tương tự với số chẵn.
- **Quan sát 2: ghép theo thứ tự đã sắp.** Trong mỗi nhóm, để tổng độ lệch `Σ|a − b|` nhỏ nhất, hãy ghép phần tử nhỏ nhất với nhỏ nhất, nhì với nhì... Nếu có hai cặp "bắt chéo", đổi chéo lại không bao giờ làm tổng tăng (lập luận hoán đổi).
- **Quan sát 3: mỗi thao tác giảm tổng độ lệch tối đa 4.** Một thao tác hạ một phần tử 2 đơn vị và nâng một phần tử khác 2 đơn vị. Và luôn đạt được đúng 4: vì tổng hai mảng bằng nhau, tổng phần cần nâng bằng tổng phần cần hạ, nên lúc nào cũng có một phần tử còn quá cao và một phần tử còn quá thấp để ghép thành một thao tác.
- Vậy đáp án = **`D / 4`**, với `D` là tổng độ lệch sau khi ghép theo chẵn lẻ và theo thứ tự.

### Kiến thức cần có trước

- Bất biến (tính chẵn lẻ không đổi qua thao tác).
- Ghép hai dãy đã sắp để tối thiểu tổng chênh lệch tuyệt đối.
- Lập luận hoán đổi trong thuật toán tham lam.

### Ý tưởng và sơ đồ

Với `nums = [8, 12, 6]`, `target = [2, 14, 10]` (đều chẵn):

```mermaid
flowchart LR
    A["nums chẵn đã sắp<br/>6, 8, 12"] --> P["Ghép theo thứ tự<br/>6↔2, 8↔10, 12↔14"]
    B["target chẵn đã sắp<br/>2, 10, 14"] --> P
    P --> D["D = 4 + 2 + 2 = 8"]
    D --> R(["Đáp án = 8 / 4 = 2"])
```

Toàn bộ quy trình:

```mermaid
flowchart TD
    S["nums, target"] --> O["Tách số lẻ / số chẵn"]
    O --> L["Lẻ: sắp xếp cả hai, ghép theo vị trí"]
    O --> E["Chẵn: sắp xếp cả hai, ghép theo vị trí"]
    L --> D["D = tổng |a − b| của mọi cặp"]
    E --> D
    D --> R(["Trả về D / 4"])
```

### Các bước giải

1. Tách `nums` và `target` thành dãy số lẻ và dãy số chẵn; sắp xếp từng dãy.
2. Cộng `|a − b|` cho từng cặp cùng vị trí trong hai dãy lẻ, rồi hai dãy chẵn (dùng 64-bit).
3. Trả về tổng chia 4.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp.
- **Bộ nhớ:** O(n) cho các dãy tách ra.

### Sau bài này bạn nên biết

- Tìm **bất biến** của thao tác (ở đây là tính chẵn lẻ) để chia bài toán thành các phần độc lập.
- "Cùng tập giá trị, không cần thứ tự" → sắp xếp cả hai rồi ghép theo vị trí.
- Đếm thao tác bằng "mỗi thao tác giảm đại lượng tiềm năng đúng một lượng cố định": cần chứng minh cả cận dưới lẫn việc luôn đạt được.
- Tổng độ lệch có thể tới 10¹¹: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [2541. Minimum Operations to Make Array Equal II](#p2541): mỗi thao tác chuyển `k` đơn vị giữa hai phần tử theo vị trí cố định, cùng kiểu đếm bằng tổng độ lệch.
- [1551. Minimum Operations to Make Array Equal](05-toan-va-bit.md#p1551): chuyển 1 đơn vị giữa hai phần tử, tính đáp án bằng công thức.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): tối thiểu tổng độ lệch tuyệt đối khi chọn đích chung.
- [870. Advantage Shuffle](#p0870): ghép hai dãy đã sắp theo chiến lược tham lam.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2486"></a>2486. Append Characters to String to Make Subsequence

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/2486-append-characters-to-string-to-make-subsequence/)

### Bài toán hỏi gì

Cho hai chuỗi `s` và `t`. Tìm số ký tự ít nhất cần nối thêm vào **cuối** `s` để `t` trở thành một dãy con của chuỗi mới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `appendCharacters(s: string, t: string) → int`

```text
s = "coaching", t = "coding"
→ 4

s = "abcde", t = "a"
→ 0

s = "z", t = "abcde"
→ 5
```

### Cách nghĩ

- **Ngây thơ:** thử nối thêm `k` ký tự cuối của `t` với `k = 0, 1, 2, ...`, mỗi lần kiểm tra lại `t` có là dãy con không: O(|t| · (|s| + |t|)).
- **Câu hỏi mở khóa:** phần nối thêm nằm ở cuối, nên nó chỉ có thể "gánh" một **hậu tố** của `t`. Phần còn lại, một **tiền tố** của `t`, bắt buộc phải tìm được bên trong `s` dưới dạng dãy con.
- Vậy bài toán tương đương: tìm **tiền tố dài nhất của `t` là dãy con của `s`**; đáp án là phần còn lại của `t`.
- Tìm tiền tố dài nhất đó bằng **hai con trỏ tham lam**: đi dọc `s`, mỗi khi gặp đúng ký tự `t` đang chờ thì tiến con trỏ trên `t`. Khớp **càng sớm càng tốt** không bao giờ thiệt, vì nó để lại phần dài nhất của `s` cho các ký tự sau.

### Kiến thức cần có trước

- Định nghĩa dãy con (giữ thứ tự, có thể bỏ qua ký tự).
- Kiểm tra dãy con bằng hai con trỏ, như [392. Is Subsequence](02-hai-con-tro.md#p0392).

### Ý tưởng và sơ đồ

Ví dụ `s = "coaching"`, `t = "coding"`. Con trỏ `j` trên `t` tiến khi khớp:

```mermaid
flowchart LR
    A["c: khớp t[0]<br/>j = 1"] --> B["o: khớp t[1]<br/>j = 2"]
    B --> C["a, c, h, i, n, g:<br/>không gặp 'd'"]
    C --> D(["Khớp được 'co'<br/>cần nối 'ding': 4 ký tự"])
```

Quy trình tổng quát:

```mermaid
flowchart TD
    S["j = 0"] --> L["Lấy ký tự tiếp theo c của s"]
    L --> Q{"j < |t| và c = t[j]?"}
    Q -- "Có" --> J["j += 1"]
    Q -- "Không" --> L
    J --> L
    L -- "hết s" --> R(["Trả về |t| − j"])
```

Vì sao tham lam đúng: nếu có cách khớp tiền tố dài `L` bằng một tập vị trí nào đó trong `s`, thì cách khớp sớm nhất dùng các vị trí **không muộn hơn** từng vị trí tương ứng, nên nó cũng khớp được ít nhất `L` ký tự.

### Các bước giải

1. Đặt `j = 0`.
2. Duyệt từng ký tự của `s`; nếu bằng `t[j]` thì tăng `j` (dừng khi `j = |t|`).
3. Trả về `|t| − j`.

### Độ phức tạp

- **Thời gian:** O(|s| + |t|), mỗi con trỏ chỉ đi tới.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Thao tác "chỉ được thêm ở cuối" thường biến bài thành tìm **tiền tố dài nhất** thỏa điều kiện; "chỉ thêm ở đầu" thì là hậu tố.
- Khớp dãy con bằng hai con trỏ tham lam là mẫu cơ bản, chạy tuyến tính và dễ chứng minh bằng lập luận trao đổi.
- Không cần dựng chuỗi mới; chỉ cần đếm.

### Bài nâng cao gợi ý

- [392. Is Subsequence](02-hai-con-tro.md#p0392): bài gốc của kỹ thuật hai con trỏ khớp dãy con.
- [524. Longest Word in Dictionary through Deleting](02-hai-con-tro.md#p0524): áp dụng kiểm tra dãy con cho nhiều từ và chọn từ tốt nhất.
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): kiểm tra dãy con cho rất nhiều từ cùng lúc, cần tăng tốc bằng chỉ mục.
- [2825. Make String a Subsequence Using Cyclic Increments](02-hai-con-tro.md#p2825): cùng mẫu hai con trỏ, với phép so khớp nới lỏng.

### Bài liên quan (cùng tag)

- [680. Valid Palindrome II](02-hai-con-tro.md#p0680) (Greedy, String, Two Pointers)
- [763. Partition Labels](#p0763) (Greedy, String, Two Pointers)
- [942. DI String Match](02-hai-con-tro.md#p0942) (Greedy, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Greedy, String, Two Pointers)
- [1754. Largest Merge Of Two Strings](04-xu-ly-chuoi.md#p1754) (Greedy, String, Two Pointers)
- [1850. Minimum Adjacent Swaps to Reach the Kth Smallest Number](05-toan-va-bit.md#p1850) (Greedy, String, Two Pointers)

---

## <a id="p2491"></a>2491. Divide Players Into Teams of Equal Skill

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/) · [Lời giải 4 ngôn ngữ](../../medium/2491-divide-players-into-teams-of-equal-skill/)

### Bài toán hỏi gì

Có một số chẵn người chơi, mỗi người có một chỉ số kỹ năng. Cần ghép họ thành từng cặp sao cho **mọi cặp có tổng kỹ năng bằng nhau**. Nếu làm được, trả về tổng các tích kỹ năng của từng cặp; nếu không, trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `dividePlayers(skill: int[]) → int`

```text
skill = [3, 2, 5, 1, 3, 4]
→ 22

skill = [3, 4]
→ 12

skill = [1, 1, 2, 3]
→ -1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách ghép cặp, số cách tăng theo giai thừa, không khả thi.
- **Tổng mỗi cặp đã bị cố định:** nếu có `n / 2` cặp cùng tổng `T` thì `T = tổng toàn bộ / (n / 2)`. Vậy ta không phải "chọn" `T`.
- **Câu hỏi then chốt:** người yếu nhất phải ghép với ai? Giả sử người yếu nhất `a` ghép với người `b` không phải mạnh nhất. Khi đó người mạnh nhất `c > b` phải ghép với `T - c < T - b = a`, tức yếu hơn cả người yếu nhất: vô lý (trường hợp bằng nhau thì đổi chỗ không ảnh hưởng). Vậy **yếu nhất ghép với mạnh nhất** là bắt buộc.
- Bỏ cặp đó ra, lập luận lặp lại cho phần còn lại. Sau khi sắp xếp, cặp thứ `i` luôn là `s[i]` với `s[n-1-i]`: đây là **hai con trỏ** từ hai đầu.
- Vì cách ghép là duy nhất (về mặt giá trị), tổng tích cũng xác định; ta chỉ việc kiểm tra và cộng.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Hai con trỏ đi từ hai đầu vào giữa, như [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167) hay [11. Container With Most Water](02-hai-con-tro.md#p0011).
- Ý thức về tràn số: tổng tích có thể vượt 32 bit.

### Ý tưởng và sơ đồ

Ví dụ `skill = [3, 2, 5, 1, 3, 4]`, sắp xếp thành `[1, 2, 3, 3, 4, 5]`, `T = 1 + 5 = 6`:

```mermaid
flowchart LR
    S["Đã sắp: 1 2 3 3 4 5"] --> P1["Cặp 1: 1 + 5 = 6<br/>tích 5"]
    P1 --> P2["Cặp 2: 2 + 4 = 6<br/>tích 8"]
    P2 --> P3["Cặp 3: 3 + 3 = 6<br/>tích 9"]
    P3 --> R(["Tổng tích = 22"])
```

Quy trình kiểm tra từng cặp:

```mermaid
flowchart TD
    A["T = s[0] + s[n-1], i = 0"] --> Q{"i < n/2?"}
    Q -- "Không" --> OK(["Trả về tổng tích"])
    Q -- "Có" --> C{"s[i] + s[n-1-i] = T?"}
    C -- "Không" --> NO(["Trả về -1"])
    C -- "Có" --> ADD["cộng s[i] * s[n-1-i]<br/>i = i + 1"] --> Q
```

### Các bước giải

1. Sắp xếp mảng kỹ năng.
2. Đặt `T = s[0] + s[n - 1]`.
3. Với `i` từ 0 đến `n/2 - 1`: nếu `s[i] + s[n - 1 - i] != T` thì trả về -1; ngược lại cộng tích của hai người vào kết quả (dùng số 64 bit).
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp. Vì kỹ năng nhỏ (tối đa 1000) nên có thể đếm tần suất để đạt O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp (hoặc O(1) nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- **Lập luận trao đổi (exchange argument):** chứng minh phần tử cực trị buộc phải ghép với phần tử cực trị ở đầu kia là cách chuẩn để biện minh cho tham lam.
- Khi tổng mỗi nhóm bị ép bằng nhau, giá trị mục tiêu thường **tính được trước**, giúp bỏ qua bước tìm kiếm.
- Dùng kiểu 64 bit cho tổng tích (C# `long`).
- Phiên bản đếm tần suất: với mỗi giá trị `x` cần `cnt[x] = cnt[T - x]`, minh họa mẫu "phần bù" với bảng băm.

### Bài nâng cao gợi ý

- [1877. Minimize Maximum Pair Sum in Array](02-hai-con-tro.md#p1877): cũng ghép nhỏ nhất với lớn nhất, nhưng để tối thiểu tổng cặp lớn nhất.
- [881. Boats to Save People](02-hai-con-tro.md#p0881): hai con trỏ tham lam ghép người nhẹ với người nặng.
- [1679. Max Number of K-Sum Pairs](01-mang-va-bang-bam.md#p1679): đếm số cặp có tổng cho trước bằng hai con trỏ hoặc bảng băm.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Hash Table, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Hash Table, Sorting, Two Pointers)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Hash Table, Sorting, Two Pointers)
- [923. 3Sum With Multiplicity](02-hai-con-tro.md#p0923) (Array, Hash Table, Sorting, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, Hash Table, Sorting, Two Pointers)

---

## <a id="p2497"></a>2497. Maximum Star Sum of a Graph

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Graph Theory, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-star-sum-of-a-graph/) · [Lời giải 4 ngôn ngữ](../../medium/2497-maximum-star-sum-of-a-graph/)

### Bài toán hỏi gì

Mỗi đỉnh của đồ thị vô hướng có một giá trị (có thể âm). Một "ngôi sao" gồm một đỉnh trung tâm và một số đỉnh kề với nó. Với giới hạn tối đa `k` đỉnh kề, tìm tổng giá trị lớn nhất của một ngôi sao.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxStarSum(vals: int[], edges: int[][], k: int) → int`

```text
vals = [1, 2, 3, 4, 10, -10, -20]
edges = [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [3, 6]]
k = 2
→ 16

vals = [-5], edges = [], k = 0
→ -5

vals = [-1, -2, -3], edges = [[0, 1], [1, 2]], k = 2
→ -1
```

### Cách nghĩ

- **Ngây thơ:** với mỗi tâm, thử mọi tập con đỉnh kề có cỡ tối đa `k`: bùng nổ tổ hợp.
- **Cố định tâm trước:** khi tâm đã chọn, giá trị tâm là hằng số, và mỗi đỉnh kề là một lựa chọn **độc lập** "lấy hoặc không", chỉ bị giới hạn bởi số lượng `k`.
- Với các lựa chọn độc lập và giới hạn số lượng, tham lam hiển nhiên đúng: chỉ lấy những đỉnh kề có giá trị **dương** (đỉnh âm hoặc bằng 0 không làm tổng tăng), và trong số đó lấy **`k` đỉnh lớn nhất**.
- Ngôi sao không có đỉnh kề nào vẫn hợp lệ, nên chính giá trị của tâm luôn là một ứng viên. Điều này quan trọng khi mọi giá trị đều âm: đáp án là giá trị lớn nhất của một đỉnh đơn lẻ.
- Tổng số phần tử cần sắp xếp trên mọi tâm chỉ là `2m` (mỗi cạnh đóng góp tối đa hai lần), nên sắp xếp từng danh sách là đủ nhanh. Có thể dùng heap cỡ `k` nếu muốn tối ưu.

### Kiến thức cần có trước

- Danh sách kề của đồ thị vô hướng: mỗi cạnh thêm vào danh sách của cả hai đầu.
- Sắp xếp giảm dần, hoặc heap để lấy `k` phần tử lớn nhất như [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215).
- Lập luận tham lam khi các lựa chọn độc lập.

### Ý tưởng và sơ đồ

Ví dụ `vals = [1, 2, 3, 4, 10, -10, -20]`, `k = 2`. Đỉnh 3 (giá trị 4) kề với 1, 4, 5, 6 có giá trị 2, 10, -10, -20:

```mermaid
flowchart LR
    C(("Tâm 3<br/>giá trị 4"))
    C --- A(("1: 2"))
    C --- B(("4: 10"))
    C -. "âm, bỏ" .- D(("5: -10"))
    C -. "âm, bỏ" .- E(("6: -20"))
```

Lấy hai đỉnh dương lớn nhất 10 và 2: tổng `4 + 10 + 2 = 16`, đây là đáp án.

Quy trình cho từng tâm:

```mermaid
flowchart TD
    S["Tâm c"] --> G["Lọc đỉnh kề có giá trị > 0"]
    G --> O["Sắp xếp giảm dần"]
    O --> T["Lấy tối đa k phần tử đầu"]
    T --> V["sao(c) = vals[c] + tổng đã lấy"]
    V --> M(["best = max(best, sao(c))"])
```

### Các bước giải

1. Với mỗi cạnh `(a, b)`: nếu `vals[b] > 0` thì thêm vào danh sách của `a`; nếu `vals[a] > 0` thì thêm vào danh sách của `b`.
2. Với mỗi đỉnh `c`: sắp xếp danh sách giảm dần, cộng tối đa `k` phần tử đầu vào `vals[c]`.
3. Trả về giá trị lớn nhất tìm được.

### Độ phức tạp

- **Thời gian:** O(n + m log m) cho các lần sắp xếp; dùng heap cỡ `k` thì O(n + m log k).
- **Bộ nhớ:** O(n + m) cho danh sách giá trị kề.

### Sau bài này bạn nên biết

- **Cố định một phần rồi tham lam phần còn lại**: chọn tâm trước, phần còn lại trở thành bài "chọn tối đa `k` phần tử có tổng lớn nhất".
- "Tối đa `k`" khác "đúng `k`": được phép lấy ít hơn, nên phần tử âm luôn bị bỏ.
- Đừng khởi tạo đáp án bằng 0 khi mọi giá trị có thể âm; hãy dùng âm vô cùng hoặc `max(vals)`.
- Tổng độ dài các danh sách kề là `2m`, nên xử lý riêng từng đỉnh vẫn tuyến tính theo kích thước đồ thị (cộng chi phí sắp xếp).

### Bài nâng cao gợi ý

- [1791. Find Center of Star Graph](01-mang-va-bang-bam.md#p1791): bài khởi động nhận diện đồ thị hình sao.
- [1615. Maximal Network Rank](14-do-thi-bfs-dfs.md#p1615): tối ưu một đại lượng tính từ bậc của hai đỉnh.
- [2285. Maximum Total Importance of Roads](#p2285): tham lam gán giá trị theo bậc đỉnh.

### Bài liên quan (cùng tag)

- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Graph Theory, Heap (Priority Queue), Sorting)
- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p2498"></a>2498. Frog Jump II

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/frog-jump-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2498-frog-jump-ii/)

### Bài toán hỏi gì

Các hòn đá nằm ở những vị trí tăng dần trên một đường thẳng. Con ếch nhảy từ hòn đầu tới hòn cuối rồi quay về hòn đầu, mỗi hòn (trừ hai đầu) chỉ được đặt chân tối đa một lần. Chi phí của hành trình là **bước nhảy dài nhất**. Tìm chi phí nhỏ nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxJump(stones: int[]) → int`

```text
stones = [0, 2, 5, 6, 7]
→ 5

stones = [0, 3, 9]
→ 9

stones = [0, 1]
→ 1
```

### Cách nghĩ

- **Hướng thường gặp:** "tối thiểu hóa giá trị lớn nhất" gợi ý **tìm kiếm nhị phân trên đáp án**: đoán chi phí `x`, kiểm tra tham lam xem có đi được không. Cách này đúng và chạy O(n log V), nhưng còn có lời giải trực tiếp hơn.
- **Quan sát 1: dùng hết các hòn đá không bao giờ thiệt.** Thêm một hòn đá vào giữa một bước nhảy chỉ chia bước đó thành hai bước ngắn hơn. Vậy có thể giả sử mọi hòn đá đều được dùng, chia cho chiều đi và chiều về.
- **Quan sát 2: cận dưới.** Xét ba hòn liên tiếp `i, i+1, i+2`. Hòn `i+1` thuộc một trong hai chiều, nên chiều kia phải **nhảy qua** nó, tức có một bước nhảy dài ít nhất `stones[i+2] - stones[i]`. Do đó chi phí không thể nhỏ hơn `max(stones[i+2] - stones[i])`.
- **Quan sát 3: cận dưới đạt được.** Chiều đi dùng các hòn chỉ số chẵn, chiều về dùng các hòn chỉ số lẻ (hoặc ngược lại). Mọi bước nhảy khi đó đều là `i → i+2` (cộng thêm bước cuối có thể là `i → i+1`, ngắn hơn). Vậy đáp án đúng bằng cận dưới.
- Trường hợp chỉ có hai hòn: không có bộ ba nào, chi phí là khoảng cách giữa chúng.

### Kiến thức cần có trước

- Tham lam với lập luận "cận dưới + cách đạt được".
- Tìm kiếm nhị phân trên đáp án cho bài "tối thiểu hóa cực đại" (cách giải thay thế).
- Bài nhảy cơ bản như [55. Jump Game](#p0055) và [45. Jump Game II](#p0045).

### Ý tưởng và sơ đồ

Ví dụ `stones = [0, 2, 5, 6, 7]`. Chiều đi đặt chân ở chỉ số chẵn, chiều về ở chỉ số lẻ:

```mermaid
flowchart LR
    S0(["0"]) -- "đi: 5" --> S2["5"]
    S2 -- "đi: 2" --> S4(["7"])
    S4 -- "về: 1" --> S3["6"]
    S3 -- "về: 4" --> S1["2"]
    S1 -- "về: 2" --> S0
```

Bước dài nhất là 5 (`0 → 5`), đúng bằng `stones[2] - stones[0]`, cận dưới lớn nhất trong các bộ ba.

Vì sao không thể tốt hơn:

```mermaid
flowchart TD
    T["Bộ ba liên tiếp i, i+1, i+2"] --> Q{"Hòn i+1 thuộc chiều nào?"}
    Q -- "Chiều đi" --> A["Chiều về phải nhảy qua i+1"]
    Q -- "Chiều về" --> B["Chiều đi phải nhảy qua i+1"]
    A --> L["Có bước nhảy ≥ stones[i+2] - stones[i]"]
    B --> L
    L --> R(["Đáp án ≥ max các khoảng cách i đến i+2<br/>và cách đi xen kẽ đạt đúng mức đó"])
```

### Các bước giải

1. Đặt `best = stones[1] - stones[0]` (xử lý trường hợp chỉ có hai hòn).
2. Với `i` từ 2 tới `n - 1`: `best = max(best, stones[i] - stones[i - 2])`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài tối ưu, hãy thử tìm **cận dưới** rồi chỉ ra **cách đạt cận** đó: nếu khớp, bài toán được giải mà không cần tìm kiếm.
- "Tối thiểu hóa cực đại" thường giải được bằng tìm kiếm nhị phân trên đáp án; nhưng một quan sát cấu trúc tốt có thể đưa về O(n).
- Mẫu "chia phần tử xen kẽ cho hai chuỗi" xuất hiện trong nhiều bài sắp xếp và lập lịch.

### Bài nâng cao gợi ý

- [403. Frog Jump](10-quy-hoach-dong.md#p0403): ếch nhảy với độ dài bước thay đổi, giải bằng quy hoạch động.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): bài kinh điển tối thiểu hóa cực đại bằng tìm kiếm nhị phân trên đáp án.
- [1011. Capacity To Ship Packages Within D Days](08-tim-kiem-nhi-phan.md#p1011): cùng mẫu tìm kiếm nhị phân với hàm kiểm tra tham lam.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Binary Search, Greedy)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy)
- [1488. Avoid Flood in The City](#p1488) (Array, Binary Search, Greedy)
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Binary Search, Greedy)
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671) (Array, Binary Search, Greedy)

---

## <a id="p2499"></a>2499. Minimum Total Cost to Make Arrays Unequal

**Độ khó:** Khó · **Tag:** Array, Hash Table, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/) · [Lời giải 4 ngôn ngữ](../../hard/2499-minimum-total-cost-to-make-arrays-unequal/)

### Bài toán hỏi gì

Cho hai mảng cùng độ dài `nums1` và `nums2`. Ta được đổi chỗ hai phần tử bất kỳ của `nums1`, mỗi lần tốn **tổng hai chỉ số** được đổi. Cần làm cho `nums1[i] != nums2[i]` tại **mọi** vị trí với tổng chi phí nhỏ nhất, hoặc trả về -1 nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumTotalCost(nums1: int[], nums2: int[]) → int`

```text
nums1 = [1, 2, 3, 4, 5], nums2 = [1, 2, 3, 4, 5]
→ 10

nums1 = [2, 2, 2, 1, 3], nums2 = [1, 2, 2, 3, 3]
→ 10

nums1 = [1, 2, 2], nums2 = [1, 2, 2]
→ -1
```

### Cách nghĩ

- **Ngây thơ:** tìm kiếm trên không gian các hoán vị: không khả thi. Cần hiểu cấu trúc chi phí.
- **Gọi vị trí "xung đột"** là nơi `nums1[i] == nums2[i]`. Mỗi vị trí xung đột bắt buộc phải tham gia ít nhất một lần đổi, nên tốn ít nhất chỉ số của chính nó. Vậy chi phí tối thiểu ≥ tổng chỉ số các vị trí xung đột.
- **Mẹo về chi phí:** mọi hoán vị trên một tập vị trí đều thực hiện được bằng các lần đổi với chỉ số 0 (chi phí `0 + j = j`). Vì vậy chi phí thực chất là **tổng chỉ số của các vị trí bị di chuyển**, không phụ thuộc thứ tự đổi.
- **Câu hỏi then chốt: khi nào chỉ cần xáo trộn các vị trí xung đột với nhau là đủ?** Giống bài sắp xếp lại để không có hai phần tử kề nhau trùng: nếu không có giá trị nào chiếm **quá nửa** số vị trí xung đột, ta luôn xoay vòng được để mỗi giá trị rơi vào chỗ của một giá trị khác.
- Nếu có giá trị `x` chiếm `f` chỗ với `2f > tổng số xung đột`, các bản sao thừa của `x` phải được gửi ra ngoài. Cần thêm `2f - tổng` vị trí "trợ giúp" bên ngoài, và một vị trí `j` chỉ giúp được nếu `nums1[j] != x` và `nums2[j] != x` (để cả `x` đến lẫn giá trị rời đi đều không gây xung đột mới).
- Muốn rẻ nhất thì chọn các vị trí trợ giúp có **chỉ số nhỏ nhất**: duyệt từ 0 lên là tham lam đúng.

### Kiến thức cần có trước

- Phần tử chiếm đa số và điều kiện "quá nửa", như [169. Majority Element](01-mang-va-bang-bam.md#p0169).
- Bài sắp xếp lại tránh trùng kề nhau: [767. Reorganize String](#p0767).
- Đếm tần suất bằng bảng băm.

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [2, 2, 2, 1, 3]`, `nums2 = [1, 2, 2, 3, 3]`. Xung đột ở chỉ số 1, 2 (giá trị 2) và 4 (giá trị 3): tổng 3 chỗ, chi phí nền `1 + 2 + 4 = 7`. Giá trị 2 chiếm 2 trên 3 chỗ, quá nửa, nên cần `2·2 - 3 = 1` vị trí trợ giúp:

```mermaid
flowchart LR
    I0["Chỉ số 0<br/>2 và 1<br/>chứa giá trị 2: không dùng"] --> I3["Chỉ số 3<br/>1 và 3<br/>hợp lệ: +3"]
    I3 --> R(["Tổng = 7 + 3 = 10"])
```

Quy trình quyết định:

```mermaid
flowchart TD
    A["Duyệt mảng: đếm xung đột, cộng chỉ số,<br/>đếm tần suất giá trị xung đột"] --> B["x = giá trị nhiều nhất, tần suất f"]
    B --> Q{"need = 2f - số xung đột > 0?"}
    Q -- "Không" --> OK(["Trả về chi phí nền"])
    Q -- "Có" --> C["Duyệt j từ 0: vị trí không xung đột,<br/>nums1[j] ≠ x và nums2[j] ≠ x<br/>chi phí += j, need -= 1"]
    C --> Q2{"need ≤ 0?"}
    Q2 -- "Có" --> OK2(["Trả về chi phí"])
    Q2 -- "Không, hết mảng" --> NO(["Trả về -1"])
```

### Các bước giải

1. Duyệt `i`: nếu `nums1[i] == nums2[i]` thì tăng số xung đột, cộng `i` vào chi phí, tăng tần suất của giá trị đó.
2. Tìm giá trị `x` có tần suất lớn nhất `f`.
3. Đặt `need = 2f - số xung đột`.
4. Duyệt `j` từ 0 khi `need > 0`: nếu `nums1[j] != nums2[j]`, `nums1[j] != x`, `nums2[j] != x` thì cộng `j` vào chi phí và giảm `need`.
5. Nếu `need > 0` trả về -1, ngược lại trả về chi phí (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(n) cho bảng tần suất.

### Sau bài này bạn nên biết

- **Chuẩn hóa chi phí đổi chỗ:** khi chi phí là tổng chỉ số, đổi qua chỉ số 0 cho thấy chi phí chỉ phụ thuộc vào tập vị trí bị động tới.
- **Điều kiện quá nửa** quyết định khả năng xáo trộn để tránh trùng: một mẫu lặp lại ở nhiều bài sắp xếp lại.
- Chỉ có tối đa **một** giá trị chiếm quá nửa, nên chỉ cần xử lý giá trị nhiều nhất.
- Kết quả có thể lớn (tổng chỉ số tới khoảng 10¹⁰), cần kiểu 64 bit trong C#.

### Bài nâng cao gợi ý

- [767. Reorganize String](#p0767): sắp xếp lại để không có hai ký tự kề nhau giống nhau, cùng điều kiện quá nửa.
- [1054. Distant Barcodes](#p1054): phiên bản trên mảng số của cùng ý tưởng.
- [621. Task Scheduler](#p0621): phân bố phần tử xuất hiện nhiều nhất là nút thắt của bài toán.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Counting, Greedy, Hash Table)
- [1054. Distant Barcodes](#p1054) (Array, Counting, Greedy, Hash Table)
- [1090. Largest Values From Labels](01-mang-va-bang-bam.md#p1090) (Array, Counting, Greedy, Hash Table)
- [1481. Least Number of Unique Integers after K Removals](01-mang-va-bang-bam.md#p1481) (Array, Counting, Greedy, Hash Table)
- [1775. Equal Sum Arrays With Minimum Number of Operations](#p1775) (Array, Counting, Greedy, Hash Table)
- [2131. Longest Palindrome by Concatenating Two Letter Words](#p2131) (Array, Counting, Greedy, Hash Table)

---

## <a id="p2541"></a>2541. Minimum Operations to Make Array Equal II

**Độ khó:** Trung bình · **Tag:** Array, Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-equal-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2541-minimum-operations-to-make-array-equal-ii/)

### Bài toán hỏi gì

Có hai mảng cùng độ dài và một số `k`. Một thao tác trên mảng thứ nhất: cộng `k` vào một vị trí và trừ `k` ở một vị trí khác. Tìm số thao tác ít nhất để mảng thứ nhất trở thành mảng thứ hai, hoặc `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums1: int[], nums2: int[], k: int) → int`

```text
nums1 = [4, 3, 1, 4], nums2 = [1, 3, 7, 1], k = 3
→ 2

nums1 = [3, 8, 5, 2], nums2 = [2, 4, 1, 6], k = 1
→ -1

nums1 = [1, 2], nums2 = [1, 2], k = 0
→ 0
```

### Cách nghĩ

- **Đừng mô phỏng.** Hãy nhìn vào **độ lệch** tại mỗi vị trí: `d[i] = nums1[i] - nums2[i]`. Mục tiêu là đưa mọi `d[i]` về 0.
- Một thao tác làm một độ lệch tăng `k` và một độ lệch khác giảm `k`. Từ đó rút ra hai **bất biến**:
  - mỗi `d[i]` chỉ thay đổi theo bội của `k`, nên `d[i]` phải chia hết cho `k`;
  - tổng mọi `d[i]` không đổi, nên tổng phần dư (độ lệch dương) phải bằng tổng phần thiếu (độ lệch âm).
- **Đủ chưa?** Khi hai điều kiện đúng, mỗi thao tác lấy `k` từ một vị trí dư chuyển sang một vị trí thiếu, và không thao tác nào giảm phần dư được hơn `k`. Vậy số thao tác tối thiểu chính là `tổng dư / k`.
- **Trường hợp đặc biệt `k = 0`:** thao tác không làm gì, nên chỉ đúng khi hai mảng đã bằng nhau; và phải xử lý trước để tránh chia cho 0.

### Kiến thức cần có trước

- Tư duy **bất biến**: tìm đại lượng mà thao tác không làm thay đổi.
- Phép chia lấy dư với số âm (trong C#, JS, `%` có thể ra số âm, nhưng kiểm tra `!= 0` vẫn đúng).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    K{"k == 0?"} -- "Có" --> EQ{"Hai mảng bằng nhau?"}
    EQ -- "Có" --> Z(["0"])
    EQ -- "Không" --> F(["-1"])
    K -- "Không" --> L["Duyệt d = nums1[i] - nums2[i]"]
    L --> D{"d chia hết cho k?"}
    D -- "Không" --> F
    D -- "Có" --> A["d > 0: down += d<br/>d < 0: up += -d"]
    A --> B{"up == down?"}
    B -- "Có" --> R(["down / k"])
    B -- "Không" --> F
```

Ví dụ `nums1 = [4, 3, 1, 4]`, `nums2 = [1, 3, 7, 1]`, `k = 3`: độ lệch `[3, 0, -6, 3]`, đều chia hết cho 3; dư = 6, thiếu = 6; đáp án `6 / 3 = 2`.

### Các bước giải

1. Nếu `k == 0`: trả về 0 nếu hai mảng bằng nhau, ngược lại -1.
2. Với mỗi vị trí tính `d`; nếu `d % k != 0` thì trả về -1.
3. Cộng phần dương vào `down`, phần âm (lấy dấu dương) vào `up`.
4. Trả về `down / k` nếu `up == down`, ngược lại -1. Dùng kiểu 64 bit vì tổng có thể tới 10^14.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "biến mảng A thành mảng B bằng thao tác chuyển lượng" thường giải bằng **độ lệch + bất biến** chứ không cần mô phỏng.
- Điều kiện cần (bất biến) cần đi kèm lập luận đủ (luôn có cách đạt cận dưới).
- Luôn kiểm tra tham số có thể bằng 0 trước khi chia hay lấy dư.
- Hiệu của hai số `int` có thể tràn: ép kiểu `long` trước khi trừ trong C#.

### Bài nâng cao gợi ý

- [1551. Minimum Operations to Make Array Equal](05-toan-va-bit.md#p1551): cùng thao tác chuyển lượng giữa hai vị trí, có công thức đóng.
- [453. Minimum Moves to Equal Array Elements](05-toan-va-bit.md#p0453): nhìn thao tác dưới góc độ khác để ra bất biến đơn giản.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): đưa mọi phần tử về trung vị.
- [2602. Minimum Operations to Make All Array Elements Equal](08-tim-kiem-nhi-phan.md#p2602): tổng độ lệch với nhiều truy vấn, dùng sắp xếp và tổng tiền tố.

### Bài liên quan (cùng tag)

- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Array, Greedy, Math)
- [910. Smallest Range II](05-toan-va-bit.md#p0910) (Array, Greedy, Math)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Array, Greedy, Math)
- [1217. Minimum Cost to Move Chips to The Same Position](05-toan-va-bit.md#p1217) (Array, Greedy, Math)
- [1330. Reverse Subarray To Maximize Array Value](05-toan-va-bit.md#p1330) (Array, Greedy, Math)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Greedy, Math)

---

## <a id="p2554"></a>2554. Maximum Number of Integers to Choose From a Range I

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/) · [Lời giải 4 ngôn ngữ](../../medium/2554-maximum-number-of-integers-to-choose-from-a-range-i/)

### Bài toán hỏi gì

Chọn càng nhiều số nguyên khác nhau trong khoảng `1..n` càng tốt, không được chọn số nào nằm trong danh sách cấm, sao cho tổng các số đã chọn không vượt quá `maxSum`. Trả về số lượng số chọn được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxCount(banned: int[], n: int, maxSum: int) → int`

```text
banned = [1, 6, 5], n = 5, maxSum = 6
→ 2

banned = [1, 2, 3, 4, 5, 6, 7], n = 8, maxSum = 1
→ 0

banned = [11], n = 7, maxSum = 50
→ 7
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con, 2^n khả năng. Không khả thi.
- **Câu hỏi đúng:** muốn **nhiều phần tử nhất** dưới một **giới hạn tổng**, nên ưu tiên phần tử nào? Phần tử rẻ nhất.
- **Lập luận đổi chỗ (exchange argument):** giả sử một cách chọn tối ưu dùng số lớn `y` nhưng bỏ qua số nhỏ hơn `x` được phép. Đổi `y` lấy `x`: số lượng giữ nguyên, tổng giảm, vẫn hợp lệ. Lặp lại, ta được tập gồm các số được phép nhỏ nhất.
- Vậy chỉ cần đi lần lượt `1, 2, 3, ...`, bỏ qua số cấm, cộng dồn tới khi số kế tiếp làm tổng vượt giới hạn. Ở điểm đó có thể **dừng hẳn**, vì mọi số sau còn lớn hơn nên càng không vừa.
- Tra cứu "số này có bị cấm không" cần O(1): đưa danh sách cấm vào tập hợp (trùng lặp trong danh sách cấm tự động bị gộp).

### Kiến thức cần có trước

- Tập hợp băm (`set`, `Set`, `HashSet`).
- Tham lam với lập luận đổi chỗ (xem [455. Assign Cookies](02-hai-con-tro.md#p0455)).

### Ý tưởng và sơ đồ

Với `banned = [1, 6, 5]`, `n = 5`, `maxSum = 6`:

```mermaid
flowchart LR
    A["x = 1: bị cấm, bỏ qua"] --> B["x = 2: tổng 2, đếm 1"]
    B --> C["x = 3: tổng 5, đếm 2"]
    C --> D["x = 4: 5 + 4 = 9 vượt 6<br/>dừng"]
    D --> R(["Đáp án: 2"])
```

Luồng quyết định cho mỗi số:

```mermaid
flowchart TD
    X["Số tiếp theo x"] --> Q1{"x bị cấm?"}
    Q1 -- "Có" --> X
    Q1 -- "Không" --> Q2{"tổng + x vượt maxSum?"}
    Q2 -- "Có" --> STOP(["Dừng, trả về số đếm"])
    Q2 -- "Không" --> T["tổng += x, đếm += 1"] --> X
```

### Các bước giải

1. Đưa `banned` vào một tập hợp.
2. Duyệt `x` từ 1 đến `n`: nếu `x` bị cấm thì bỏ qua.
3. Nếu `tổng + x > maxSum` thì dừng.
4. Ngược lại cộng `x` vào tổng và tăng bộ đếm.
5. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n + b), với b là độ dài danh sách cấm.
- **Bộ nhớ:** O(b) cho tập hợp.

### Sau bài này bạn nên biết

- "Tối đa số lượng dưới giới hạn tổng" gần như luôn là tham lam chọn phần tử nhỏ nhất trước.
- Điều kiện dừng sớm dựa trên tính đơn điệu: khi phần tử tăng dần, một lần vượt là vượt mãi.
- Dùng `long` cho tổng nếu giới hạn có thể lớn; ở đây tổng không vượt `maxSum` nên int vẫn an toàn, nhưng thói quen tốt vẫn đáng giữ.
- Khi `n` rất lớn (phiên bản II của bài), không duyệt từng số được nữa mà phải dùng công thức tổng cấp số cộng kết hợp tìm kiếm nhị phân.

### Bài nâng cao gợi ý

- [2389. Longest Subsequence With Limited Sum](08-tim-kiem-nhi-phan.md#p2389): sắp xếp, tổng tiền tố rồi tìm kiếm nhị phân cho nhiều truy vấn giới hạn tổng.
- [1833. Maximum Ice Cream Bars](#p1833): cùng ý tưởng mua món rẻ nhất trước với ngân sách cố định.
- [1539. Kth Missing Positive Number](08-tim-kiem-nhi-phan.md#p1539): làm việc với các số "bị thiếu" trong dãy 1, 2, 3, ..., gợi ý cách tăng tốc khi n lớn.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table, Sorting)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Hash Table, Sorting)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table, Sorting)

---

## <a id="p2561"></a>2561. Rearranging Fruits

**Độ khó:** Khó · **Tag:** Array, Hash Table, Greedy, Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/rearranging-fruits/) · [Lời giải 4 ngôn ngữ](../../hard/2561-rearranging-fruits/)

### Bài toán hỏi gì

Hai giỏ có cùng số quả, mỗi quả mang một giá. Một lần đổi lấy một quả ở giỏ này và một quả ở giỏ kia hoán đổi cho nhau, chi phí bằng giá **nhỏ hơn** của hai quả. Tìm tổng chi phí nhỏ nhất để hai giỏ giống hệt nhau (xét như đa tập), hoặc `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCost(basket1: int[], basket2: int[]) → int`

```text
basket1 = [4, 2, 2, 2], basket2 = [1, 4, 1, 2]
→ 1

basket1 = [2, 3, 4, 1], basket2 = [3, 2, 5, 1]
→ -1

basket1 = [3, 1, 2], basket2 = [2, 3, 1]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** tìm kiếm trên các trạng thái của hai giỏ (BFS/Dijkstra) chỉ khả thi với vài quả. Cần tách bài toán thành hai câu hỏi nhỏ hơn.
- **Câu hỏi 1: quả nào bắt buộc phải di chuyển?** Gộp hai giỏ lại; mỗi giá trị phải xuất hiện **số lần chẵn**, vì cuối cùng mỗi giỏ giữ đúng một nửa. Có giá trị lẻ thì trả `-1`. Nếu giỏ 1 có nhiều hơn giỏ 2 là `d` quả giá `v`, đúng `d / 2` quả phải sang giỏ 2. Gom mọi quả "thừa" của cả hai phía vào danh sách `moves`; một nửa danh sách thuộc giỏ 1, nửa còn lại thuộc giỏ 2.
- **Câu hỏi 2: di chuyển rẻ nhất thế nào?** Mỗi lần đổi trực tiếp ghép một quả thừa bên này với một quả thừa bên kia và trả giá nhỏ hơn. Muốn tổng nhỏ nhất thì ghép **quả rẻ nhất với quả đắt nhất**: sau khi sắp xếp, ta trả đúng một lần cho mỗi phần tử ở **nửa nhỏ** của `moves`.
- **Cú lừa then chốt:** có một đường vòng. Gọi `m` là quả rẻ nhất trong cả hai giỏ. Đổi quả `x` với `m`, rồi đổi `m` với quả đối tác: hai lần đổi, mỗi lần tốn tối đa `m`, tổng `2m`, và `m` trở về chỗ cũ. Vậy mỗi lần đổi tốn `min(x, 2m)`.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm.
- Lập luận tham lam "ghép nhỏ nhất với lớn nhất" sau khi sắp xếp.
- Ý tưởng dùng phần tử trung gian rẻ nhất (gặp lại trong các bài sắp xếp bằng hoán đổi có chi phí).

### Ý tưởng và sơ đồ

Ví dụ `basket1 = [4, 2, 2, 2]`, `basket2 = [1, 4, 1, 2]`:

```mermaid
flowchart TD
    C["Hiệu số lần: giá 1: -2, giá 2: +2, giá 4: 0"] --> E{"Có hiệu lẻ?"}
    E -- "Có" --> NO(["Trả về -1"])
    E -- "Không" --> M["moves = [1, 2]<br/>(1 quả giá 1 từ giỏ 2, 1 quả giá 2 từ giỏ 1)"]
    M --> H["Nửa nhỏ: [1]<br/>m = 1, 2m = 2"]
    H --> R(["Chi phí = min(1, 2) = 1"])
```

Lựa chọn cho từng lần đổi khi giá quả rẻ trong cặp là `x`:

```mermaid
flowchart LR
    X["Cần đổi một cặp<br/>quả rẻ hơn giá x"] --> D["Đổi trực tiếp:<br/>tốn x"]
    X --> V["Đi vòng qua quả rẻ nhất m:<br/>tốn m + m = 2m"]
    D --> P(["Chọn min(x, 2m)"])
    V --> P
```

Ví dụ thấy rõ đường vòng: `[1, 1, 30, 30]` và `[1, 1, 40, 40]`. Đổi thẳng 30 với 40 tốn 30, nhưng đi vòng qua quả giá 1 chỉ tốn 2.

### Các bước giải

1. Đếm `diff[v] = số lần trong giỏ 1 - số lần trong giỏ 2`. Có `diff[v]` lẻ thì trả `-1`.
2. Thêm `|diff[v]| / 2` bản sao của `v` vào `moves`, rồi sắp xếp.
3. Gọi `m` là giá nhỏ nhất của cả hai giỏ.
4. Cộng `min(moves[i], 2m)` cho nửa đầu của `moves` (dùng số 64 bit) và trả về.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp.
- **Bộ nhớ:** O(n) cho bảng đếm và danh sách `moves`.

### Sau bài này bạn nên biết

- Tách bài khó thành "**cái gì** phải thay đổi" (đếm, điều kiện chẵn lẻ) và "**thay đổi thế nào** cho rẻ" (tham lam).
- Khi chi phí là phần tử nhỏ hơn trong cặp, ghép nhỏ với lớn để mỗi phần tử lớn "được miễn phí".
- Luôn cân nhắc **phần tử trung gian rẻ nhất toàn cục**: hai bước rẻ có thể tốt hơn một bước đắt.
- `m` lấy trên **cả hai giỏ**, kể cả quả không cần di chuyển.

### Bài nâng cao gợi ý

- [2449. Minimum Number of Operations to Make Arrays Similar](#p2449): cũng tách phần thừa/thiếu, sắp xếp rồi ghép cặp.
- [2541. Minimum Operations to Make Array Equal II](#p2541): kiểm tra khả thi bằng tổng và chia hết, rồi đếm số thao tác tham lam.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table)
- [659. Split Array into Consecutive Subsequences](#p0659) (Array, Greedy, Hash Table)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Array, Greedy, Hash Table)
- [846. Hand of Straights](#p0846) (Array, Greedy, Hash Table)
- [954. Array of Doubled Pairs](01-mang-va-bang-bam.md#p0954) (Array, Greedy, Hash Table)

---

## <a id="p2567"></a>2567. Minimum Score by Changing Two Elements

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-score-by-changing-two-elements/) · [Lời giải 4 ngôn ngữ](../../medium/2567-minimum-score-by-changing-two-elements/)

### Bài toán hỏi gì

Điểm của một mảng là khoảng cách lớn nhất giữa hai phần tử cộng với khoảng cách nhỏ nhất giữa hai phần tử. Ta được đổi giá trị của tối đa hai phần tử; tìm điểm nhỏ nhất đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimizeSum(nums: int[]) → int`

```text
nums = [1, 4, 3]
→ 0

nums = [1, 4, 7, 8, 5]
→ 3

nums = [5, 5, 5]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp phần tử để đổi và mọi giá trị mới: không gian vô hạn. Cần hiểu cấu trúc của điểm số.
- **Quan sát 1: phần "khoảng cách nhỏ nhất" luôn đưa được về 0.** Mỗi phần tử bị đổi có thể gán bằng đúng một phần tử được giữ lại, tạo ra hai giá trị trùng nhau. Đồng thời phần tử bị đổi nằm **trong** khoảng giá trị còn lại nên không làm khoảng lớn nhất tăng. Vậy điểm = (max − min) của các phần tử **được giữ lại**.
- **Quan sát 2: nên đổi các phần tử ở biên.** Muốn khoảng giữ lại hẹp nhất thì bỏ các giá trị cực trị. Sau khi sắp xếp, giữ `n − 2` phần tử tức là giữ một **cửa sổ liên tiếp** độ dài `n − 2`, và chỉ có ba cửa sổ như vậy:
  - bỏ hai phần tử nhỏ nhất: `a[n−1] − a[2]`;
  - bỏ hai phần tử lớn nhất: `a[n−3] − a[0]`;
  - bỏ một nhỏ nhất và một lớn nhất: `a[n−2] − a[1]`.
- Đáp án là nhỏ nhất trong ba giá trị đó.

### Kiến thức cần có trước

- Sắp xếp và ý nghĩa max − min của một tập giá trị.
- Tư duy "bỏ k phần tử biên" trên mảng đã sắp xếp.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 4, 7, 8, 5]`, sau khi sắp xếp: `[1, 4, 5, 7, 8]`.

```mermaid
flowchart TD
    S["Đã sắp xếp: 1, 4, 5, 7, 8"] --> A["Bỏ 2 nhỏ nhất: giữ 5, 7, 8<br/>8 - 5 = 3"]
    S --> B["Bỏ 2 lớn nhất: giữ 1, 4, 5<br/>5 - 1 = 4"]
    S --> C["Bỏ 1 nhỏ, 1 lớn: giữ 4, 5, 7<br/>7 - 4 = 3"]
    A --> R(["min(3, 4, 3) = 3"])
    B --> R
    C --> R
```

Vì sao điểm chỉ còn là độ rộng phần giữ lại:

```mermaid
flowchart LR
    K["Phần tử giữ lại:<br/>khoảng [lo, hi]"] --> C1["Gán phần tử bị đổi<br/>bằng một giá trị trong đó"]
    C1 --> Z["Khoảng nhỏ nhất = 0<br/>(có hai giá trị trùng)"]
    C1 --> W["Khoảng lớn nhất = hi - lo<br/>(không vượt ra ngoài)"]
    Z --> P(["Điểm = hi - lo"])
    W --> P
```

### Các bước giải

1. Sắp xếp mảng thành `a` (độ dài `n ≥ 3`).
2. Trả về `min(a[n−1] − a[2], a[n−3] − a[0], a[n−2] − a[1])`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp (có thể O(n) nếu chỉ tìm ba phần tử nhỏ nhất và ba lớn nhất).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Phân tích từng thành phần của hàm mục tiêu: một thành phần có thể "miễn phí" (ở đây khoảng nhỏ nhất luôn về 0).
- "Được đổi `k` phần tử để thu hẹp khoảng giá trị" = "giữ một cửa sổ `n − k` phần tử liên tiếp sau khi sắp xếp": chỉ có `k + 1` cửa sổ cần thử.
- Với `n = 3`, cả ba công thức vẫn hợp lệ và đáp án luôn là 0.

### Bài nâng cao gợi ý

- [1509. Minimum Difference Between Largest and Smallest Value in Three Moves](#p1509): cùng ý tưởng với ba lần đổi, thử bốn cửa sổ.
- [1984. Minimum Difference Between Highest and Lowest of K Scores](03-cua-so-truot.md#p1984): cửa sổ trượt độ dài `k` trên mảng đã sắp xếp.
- [2009. Minimum Number of Operations to Make Array Continuous](03-cua-so-truot.md#p2009): giữ lại nhiều phần tử nhất trong một khoảng giá trị cố định, khó hơn.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2576"></a>2576. Find the Maximum Number of Marked Indices

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/) · [Lời giải 4 ngôn ngữ](../../medium/2576-find-the-maximum-number-of-marked-indices/)

### Bài toán hỏi gì

Có thể lặp lại thao tác: chọn hai chỉ số chưa đánh dấu `i`, `j` sao cho `2 × nums[i] ≤ nums[j]` rồi đánh dấu cả hai. Hỏi tối đa có bao nhiêu chỉ số được đánh dấu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxNumOfMarkedIndices(nums: int[]) → int`

```text
nums = [3, 5, 2, 4]
→ 2

nums = [9, 2, 5, 4]
→ 4

nums = [7, 6, 8]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách ghép cặp, số khả năng bùng nổ theo cấp số mũ.
- **Tham lam sai:** ghép mỗi số nhỏ với số nhỏ nhất đủ lớn, bắt đầu từ đầu mảng đã sắp xếp. Với `[1, 2, 3, 4]` cách này có thể ghép `1` với `2`, rồi `3` không ghép được với `4` vì `6 > 4`. Trong khi ghép `1-3`, `2-4` cho 2 cặp. Vấn đề: dùng "số lớn" quá sớm từ nửa dưới.
- **Quan sát then chốt:** mỗi cặp gồm một phần tử "nhỏ" và một phần tử "lớn", nên có tối đa `n/2` cặp. Nếu ghép được `k` cặp thì luôn có thể ghép **`k` phần tử nhỏ nhất** với **`k` phần tử lớn nhất** (lập luận hoán đổi: thay phần tử nhỏ trong cặp bằng phần tử còn nhỏ hơn, hoặc phần tử lớn bằng phần tử còn lớn hơn, cặp vẫn hợp lệ).
- Vậy sau khi sắp xếp, các phần tử nhỏ lấy từ **nửa dưới**, phần tử lớn lấy từ **nửa trên**. Hai con trỏ: `i` chạy trên nửa dưới (phần tử nhỏ đang chờ ghép), `j` chạy trên nửa trên. Mỗi khi `2 × nums[i] ≤ nums[j]` thì ghép và tăng `i`; nếu không thì `nums[j]` quá nhỏ cho `nums[i]` và cho mọi phần tử nhỏ phía sau, bỏ qua `j`.
- Cách khác: tìm kiếm nhị phân trên số cặp `k`, kiểm tra ghép `nums[t]` với `nums[n - k + t]`. Hai con trỏ gọn hơn.

### Kiến thức cần có trước

- Sắp xếp và lập luận hoán đổi (exchange argument) cho tham lam.
- Hai con trỏ trên mảng đã sắp xếp.
- Bài ghép cặp kiểu [455. Assign Cookies](02-hai-con-tro.md#p0455).

### Ý tưởng và sơ đồ

Chia đôi mảng đã sắp xếp và ghép chéo:

```mermaid
flowchart LR
    subgraph LOW["Nửa dưới: ứng viên nhỏ"]
        A1["2"]
        A2["4"]
    end
    subgraph HIGH["Nửa trên: ứng viên lớn"]
        B1["5"]
        B2["9"]
    end
    A1 -- "2×2 ≤ 5" --> B1
    A2 -- "2×4 ≤ 9" --> B2
```

Ví dụ `nums = [9, 2, 5, 4]`, sau khi sắp xếp `[2, 4, 5, 9]`: ghép được 2 cặp, đánh dấu 4 chỉ số.

Quyết định tại mỗi `j` của nửa trên:

```mermaid
flowchart TD
    J["Xét nums[j] ở nửa trên"] --> Q{"i còn trong nửa dưới và<br/>2 × nums[i] ≤ nums[j]?"}
    Q -- "Có" --> P["Ghép cặp, i tăng 1"]
    Q -- "Không" --> S["Bỏ qua nums[j]"]
    P --> NX["j tăng 1"]
    S --> NX
    NX --> J
```

### Các bước giải

1. Sắp xếp một bản sao của mảng; `half = n / 2` (chia nguyên).
2. `i = 0`; với `j` từ `n - half` tới `n - 1`: nếu `i < half` và `2 × nums[i] ≤ nums[j]` thì `i += 1`.
3. Trả về `2 × i`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần ghép O(n).
- **Bộ nhớ:** O(n) cho bản sao (O(log n) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- **Ghép nửa dưới với nửa trên** là mẫu chuẩn cho bài ghép cặp có điều kiện đơn điệu (`a ≤ f(b)`).
- Tham lam "ghép tham lam từ đầu" có thể sai; luôn kiểm tra bằng lập luận hoán đổi hoặc phản ví dụ nhỏ.
- Khi số cặp có tính đơn điệu (ghép được `k` thì ghép được `k - 1`), tìm kiếm nhị phân trên đáp án luôn là phương án dự phòng.
- Với `n` lẻ, phần tử ở giữa không bao giờ cần dùng; chọn ranh giới `n - half` cho nửa trên là đủ.

### Bài nâng cao gợi ý

- [881. Boats to Save People](02-hai-con-tro.md#p0881): ghép hai con trỏ ở hai đầu mảng đã sắp xếp.
- [870. Advantage Shuffle](#p0870): ghép tham lam sau khi sắp xếp, cần lập luận hoán đổi.
- [2410. Maximum Matching of Players With Trainers](#p2410): ghép tối đa giữa hai tập đã sắp xếp bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2071. Maximum Number of Tasks You Can Assign](08-tim-kiem-nhi-phan.md#p2071) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](#p2234) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [3633. Earliest Finish Time for Land and Water Rides I](02-hai-con-tro.md#p3633) (Array, Binary Search, Greedy, Sorting, Two Pointers)

---

## <a id="p2587"></a>2587. Rearrange Array to Maximize Prefix Score

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/) · [Lời giải 4 ngôn ngữ](../../medium/2587-rearrange-array-to-maximize-prefix-score/)

### Bài toán hỏi gì

Được sắp xếp lại mảng theo thứ tự tùy ý. Điểm của một cách sắp là số tổng tiền tố **dương** (lớn hơn 0). Tìm điểm lớn nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxScore(nums: int[]) → int`

```text
nums = [2, -1, 0, 1, -3, 3, -3]
→ 6

nums = [-2, -3, 0]
→ 0

nums = [0]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị: `n!`, không khả thi.
- **Đặt câu hỏi đúng:** tổng tiền tố thứ `i` là tổng của `i` phần tử nào đó. Trong mọi cách chọn `i` phần tử, cách nào cho tổng lớn nhất? Rõ ràng là **`i` phần tử lớn nhất**.
- Điều tuyệt vời là sắp **giảm dần** làm được điều đó **đồng thời cho mọi `i`**: tiền tố độ dài `i` của dãy giảm dần chính là `i` phần tử lớn nhất. Vì mỗi tổng tiền tố đều đạt cực đại, số tổng dương cũng đạt cực đại. Đây là lập luận tham lam chặt chẽ, không phải phỏng đoán.
- Thêm một quan sát để dừng sớm: trong dãy giảm dần, tổng tiền tố tăng khi còn cộng số dương, rồi chỉ giảm khi gặp số 0 hoặc âm. Vậy các tiền tố dương tạo thành một **đoạn liên tục ở đầu**; gặp tổng không dương đầu tiên là dừng được.

### Kiến thức cần có trước

- Tổng tiền tố.
- Sắp xếp và lập luận tham lam bằng "so sánh với mọi cách chọn khác".
- Tràn số với tổng lớn.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, -1, 0, 1, -3, 3, -3]`, sắp giảm dần thành `[3, 2, 1, 0, -1, -3, -3]`:

```mermaid
flowchart LR
    A["+3<br/>tổng 3 ✓"] --> B["+2<br/>tổng 5 ✓"] --> C["+1<br/>tổng 6 ✓"] --> D["+0<br/>tổng 6 ✓"] --> E["-1<br/>tổng 5 ✓"] --> F["-3<br/>tổng 2 ✓"] --> G["-3<br/>tổng -1 ✗"]
    G --> R(["Điểm = 6"])
```

Vì sao dừng ở tổng không dương đầu tiên là đúng:

```mermaid
flowchart TD
    S["Dãy đã sắp giảm dần"] --> P["Giai đoạn 1: cộng số dương<br/>tổng chỉ tăng"]
    P --> N["Giai đoạn 2: cộng số ≤ 0<br/>tổng chỉ giảm hoặc giữ nguyên"]
    N --> Q{"Tổng vừa thành ≤ 0?"}
    Q -- "Có" --> STOP(["Mọi tiền tố sau cũng ≤ 0: dừng"])
    Q -- "Chưa" --> N
```

### Các bước giải

1. Sắp xếp `nums` giảm dần.
2. Cộng dần vào `total`; mỗi lần `total > 0` thì tăng `score`.
3. Gặp `total <= 0` thì dừng, trả về `score`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) thêm nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Khi một thứ tự làm **mọi** đại lượng con cùng đạt tối ưu, nó chắc chắn tối ưu cho bất kỳ tiêu chí nào đơn điệu theo các đại lượng đó.
- Tham lam "lấy phần tử lớn trước" thường đi kèm sắp xếp; hãy luôn chứng minh bằng cách so sánh với mọi lựa chọn khác.
- `n` tới 10^5, giá trị tới 10^6: tổng cỡ 10^11, cần `long` trong C#.
- Điều kiện là **dương nghiêm ngặt**: tổng bằng 0 không được tính.

### Bài nâng cao gợi ý

- [2389. Longest Subsequence With Limited Sum](08-tim-kiem-nhi-phan.md#p2389): ngược chiều, sắp tăng dần và dùng tổng tiền tố để lấy nhiều phần tử nhất dưới một ngưỡng.
- [1005. Maximize Sum Of Array After K Negations](#p1005): tham lam trên mảng đã sắp xếp với số âm và số dương.
- [1798. Maximum Number of Consecutive Values You Can Make](#p1798): sắp xếp rồi duy trì tổng tiền tố để suy ra đáp án tham lam.

### Bài liên quan (cùng tag)

- [1589. Maximum Sum Obtained of Any Permutation](18-mang-cong-don-va-cay-fenwick.md#p1589) (Array, Greedy, Prefix Sum, Sorting)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Greedy, Prefix Sum, Sorting)
- [2171. Removing Minimum Number of Magic Beans](#p2171) (Array, Greedy, Prefix Sum, Sorting)
- [2234. Maximum Total Beauty of the Gardens](#p2234) (Array, Greedy, Prefix Sum, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Greedy, Prefix Sum, Sorting)
- [2389. Longest Subsequence With Limited Sum](08-tim-kiem-nhi-phan.md#p2389) (Array, Greedy, Prefix Sum, Sorting)

---

## <a id="p2589"></a>2589. Minimum Time to Complete All Tasks

**Độ khó:** Khó · **Tag:** Array, Binary Search, Stack, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-complete-all-tasks/) · [Lời giải 4 ngôn ngữ](../../hard/2589-minimum-time-to-complete-all-tasks/)

### Bài toán hỏi gì

Mỗi tác vụ cần chạy đủ một số giây nguyên nằm trong khung thời gian `[start, end]` của nó (không cần liên tục). Máy tính có thể chạy nhiều tác vụ cùng lúc trong một giây. Hỏi máy phải bật ít nhất bao nhiêu giây để mọi tác vụ đều chạy đủ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMinimumTime(tasks: int[][]) → int`

```text
tasks = [[2, 3, 1], [4, 5, 1], [1, 5, 2]]
→ 2

tasks = [[1, 3, 2], [2, 5, 3], [5, 6, 2]]
→ 4

tasks = [[1, 1, 1]]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con các giây được bật rồi kiểm tra từng tác vụ: số khả năng là 2^T với T tới 2000, không thể.
- **Câu hỏi then chốt:** một giây bật có giá trị khi nó được **nhiều tác vụ dùng chung**. Vậy khi buộc phải bật thêm giây cho một tác vụ, nên bật giây nào để giây đó có cơ hội phục vụ các tác vụ khác nhiều nhất?
- Nếu xử lý tác vụ theo thứ tự **`end` tăng dần**, thì mọi tác vụ đến sau đều kết thúc muộn hơn hoặc bằng tác vụ hiện tại. Phần giao giữa khung hiện tại và khung của tác vụ sau (nếu có) luôn nằm ở **đuôi** khung hiện tại. Do đó giây càng muộn trong `[start, end]` càng dễ được tái sử dụng: một giây ở cuối khung "trội hơn" mọi giây ở đầu khung.
- Đây chính là lập luận hoán đổi (exchange argument) quen thuộc của bài toán khoảng: phương án tối ưu bất kỳ có thể đổi các giây của nó sang phải mà không tệ hơn.
- Bước còn lại chỉ là đếm: trong khung đã có bao nhiêu giây đang bật? Thiếu bao nhiêu thì bật thêm từ `end` lùi về trái, bỏ qua giây đã bật. Vì `end ≤ 2000`, một mảng boolean theo thời gian là đủ nhanh; muốn tối ưu hơn có thể dùng ngăn xếp các đoạn hoặc cây đoạn, nhưng không cần.

### Kiến thức cần có trước

- Sắp xếp và tham lam trên khoảng (interval greedy), ví dụ [435. Non-overlapping Intervals](#p0435).
- Lập luận hoán đổi để chứng minh một lựa chọn tham lam là an toàn.
- Mảng đánh dấu theo trục thời gian.

### Ý tưởng và sơ đồ

Ví dụ `tasks = [[2,3,1], [4,5,1], [1,5,2]]`. Sắp theo `end`: `[2,3,1]`, `[4,5,1]`, `[1,5,2]`.

```mermaid
flowchart LR
    A["[2,3] cần 1<br/>đang bật: 0<br/>bật giây 3"] --> B["[4,5] cần 1<br/>đang bật: 0<br/>bật giây 5"]
    B --> C["[1,5] cần 2<br/>đang bật: giây 3, 5<br/>thiếu 0"]
    C --> R(["Tổng = 2 giây"])
```

Nếu ở bước đầu ta bật giây 2 thay vì giây 3, tác vụ `[1,5]` vẫn dùng được giây 2, nhưng xét một tác vụ như `[3,4,1]` thì chỉ giây 3 mới dùng chung được. Chọn giây muộn nhất không bao giờ thiệt.

```mermaid
flowchart TD
    T["Lấy tác vụ kế tiếp<br/>theo end tăng dần"] --> C["need = duration - số giây<br/>đã bật trong [start, end]"]
    C --> Q{"need > 0?"}
    Q -- "Không" --> T
    Q -- "Có" --> F["Đi từ end lùi về trái,<br/>bật giây chưa bật,<br/>need giảm 1 mỗi lần"]
    F --> T
```

### Các bước giải

1. Sắp xếp tác vụ theo `end` tăng dần.
2. Tạo mảng `on` theo thời gian, ban đầu toàn `false`.
3. Với mỗi tác vụ, đếm số giây `on` trong `[start, end]`, tính `need = duration - đếm`.
4. Từ `end` lùi dần, gặp giây chưa bật thì bật, cộng vào tổng, giảm `need` cho tới 0.
5. Trả về tổng số giây đã bật.

### Độ phức tạp

- **Thời gian:** O(n log n + n · T) với T là `end` lớn nhất (≤ 2000): mỗi tác vụ quét khung của nó tối đa hai lần.
- **Bộ nhớ:** O(T) cho mảng đánh dấu.

### Sau bài này bạn nên biết

- Với bài khoảng "phủ tối thiểu", sắp theo **điểm kết thúc** rồi đặt lựa chọn **càng muộn càng tốt** là mẫu tham lam kinh điển.
- Luôn đếm phần **đã được phục vụ sẵn** trước khi thêm mới, để không bật thừa.
- Khi miền giá trị nhỏ, một mảng đánh dấu đơn giản thường thắng cấu trúc dữ liệu phức tạp; khi miền lớn mới cần cây đoạn hoặc ngăn xếp đoạn.
- Cẩn thận: `duration` có thể bằng đúng độ dài khung, khi đó phải bật toàn bộ khung.

### Bài nâng cao gợi ý

- [757. Set Intersection Size At Least Two](#p0757): cùng ý tưởng, mỗi khoảng cần ít nhất hai điểm, chọn điểm ở cuối khoảng.
- [452. Minimum Number of Arrows to Burst Balloons](#p0452): phiên bản "mỗi khoảng cần một điểm", sắp theo điểm kết thúc.
- [435. Non-overlapping Intervals](#p0435): tham lam theo điểm kết thúc để giữ được nhiều khoảng nhất.

### Bài liên quan (cùng tag)

- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Sorting, Stack)
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611) (Array, Binary Search, Greedy, Sorting)
- [768. Max Chunks To Make Sorted II](07-ngan-xep.md#p0768) (Array, Greedy, Sorting, Stack)
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769) (Array, Greedy, Sorting, Stack)
- [826. Most Profit Assigning Work](02-hai-con-tro.md#p0826) (Array, Binary Search, Greedy, Sorting)
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Binary Search, Greedy, Sorting)

---

## <a id="p2607"></a>2607. Make K-Subarray Sums Equal

**Độ khó:** Trung bình · **Tag:** Array, Math, Greedy, Sorting, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/make-k-subarray-sums-equal/) · [Lời giải 4 ngôn ngữ](../../medium/2607-make-k-subarray-sums-equal/)

### Bài toán hỏi gì

Mảng được xem là **vòng tròn**. Mỗi thao tác tăng hoặc giảm một phần tử đi 1. Tìm số thao tác ít nhất để mọi đoạn `k` phần tử liên tiếp (tính vòng) có tổng bằng nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `makeSubKSumEqual(arr: int[], k: int) → int`

```text
arr = [1, 4, 1, 3], k = 2
→ 1

arr = [2, 5, 5, 7], k = 3
→ 5

arr = [7], k = 1
→ 0
```

### Cách nghĩ

- **Ngây thơ:** đoán tổng chung rồi điều chỉnh từng đoạn; các đoạn chồng lên nhau nên sửa đoạn này làm hỏng đoạn kia, rất rối.
- **Quan sát then chốt:** hai đoạn liền kề `[i, i + k - 1]` và `[i + 1, i + k]` chỉ khác nhau ở chỗ bỏ `arr[i]` và thêm `arr[i + k]`. Tổng bằng nhau ⇔ `arr[i] = arr[(i + k) % n]`. Điều kiện về **tổng** biến thành điều kiện về **bằng nhau từng cặp**.
- **Theo chuỗi:** từ `i` nhảy `+k` vòng quanh mảng, ta đi qua đúng các chỉ số đồng dư với `i` theo modulo `g = gcd(n, k)`. Vậy mảng tách thành `g` nhóm độc lập: nhóm `start` gồm `start, start + g, start + 2g, ...`, và mỗi nhóm phải trở thành **hằng số**.
- **Bài con quen thuộc:** biến một nhóm số thành bằng nhau với ít bước ±1 nhất → đưa tất cả về **trung vị**.

### Kiến thức cần có trước

- Ước chung lớn nhất và tính chất: bước nhảy `k` trên vòng `n` chia vòng thành `gcd(n, k)` chu trình.
- Trung vị tối thiểu hóa tổng khoảng cách tuyệt đối.
- Xoay mảng theo chu trình, như [189. Rotate Array](02-hai-con-tro.md#p0189).

### Ý tưởng và sơ đồ

Ví dụ `arr = [2, 5, 5, 7]`, `k = 3`, `n = 4`, `g = gcd(4, 3) = 1`: chỉ có một nhóm gồm cả mảng.

```mermaid
flowchart LR
    I0["chỉ số 0"] -- "+3" --> I3["chỉ số 3"]
    I3 -- "+3" --> I2["chỉ số 2"]
    I2 -- "+3" --> I1["chỉ số 1"]
    I1 -- "+3" --> I0
```

Nhóm `[2, 5, 5, 7]` có trung vị 5, chi phí `3 + 0 + 0 + 2 = 5`.

Với `arr = [1, 4, 1, 3]`, `k = 2`: `g = 2`, hai nhóm là chỉ số chẵn `[1, 1]` và lẻ `[4, 3]`.

```mermaid
flowchart TD
    A["arr = [1, 4, 1, 3], k = 2"] --> G["g = gcd(4, 2) = 2"]
    G --> E["Nhóm chẵn: [1, 1]<br/>trung vị 1, chi phí 0"]
    G --> O["Nhóm lẻ: [3, 4]<br/>trung vị 4, chi phí 1"]
    E --> R(["Tổng 1"])
    O --> R
```

### Các bước giải

1. Tính `g = gcd(n, k)`.
2. Với mỗi `start` từ 0 đến `g - 1`: gom các phần tử ở chỉ số `start, start + g, ...`, sắp xếp, lấy phần tử giữa làm trung vị.
3. Cộng `|x - trung vị|` của cả nhóm vào tổng (dùng 64 bit).
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp các nhóm.
- **Bộ nhớ:** O(n) cho các nhóm.

### Sau bài này bạn nên biết

- Điều kiện "mọi cửa sổ có tổng bằng nhau" ⇔ "các phần tử cách nhau k bằng nhau": hãy **so sánh hai cửa sổ kề nhau** để rút gọn ràng buộc.
- Trên vòng tròn, bước nhảy `k` tạo `gcd(n, k)` chu trình, mỗi chu trình dài `n / g`.
- Cạm bẫy: chi phí có thể vượt 2^31 (n·10^9), cần kiểu 64 bit.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): bài con "đưa về trung vị" đứng riêng.
- [2033. Minimum Operations to Make a Uni-Value Grid](#p2033): trung vị kết hợp điều kiện đồng dư.
- [189. Rotate Array](02-hai-con-tro.md#p0189): chu trình gcd khi xoay mảng tại chỗ.

### Bài liên quan (cùng tag)

- [2818. Apply Operations to Maximize Score](07-ngan-xep.md#p2818) (Array, Greedy, Math, Number Theory, Sorting)
- [910. Smallest Range II](05-toan-va-bit.md#p0910) (Array, Greedy, Math, Sorting)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Array, Greedy, Math, Sorting)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Greedy, Math, Sorting)
- [1561. Maximum Number of Coins You Can Get](#p1561) (Array, Greedy, Math, Sorting)
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Greedy, Math, Sorting)

---

## <a id="p2611"></a>2611. Mice and Cheese

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/mice-and-cheese/) · [Lời giải 4 ngôn ngữ](../../medium/2611-mice-and-cheese/)

### Bài toán hỏi gì

Có hai con chuột và `n` miếng phô mai; mỗi miếng do đúng một con ăn. Miếng `i` đem lại `reward1[i]` điểm nếu chuột thứ nhất ăn, `reward2[i]` nếu chuột thứ hai ăn. Chuột thứ nhất phải ăn đúng `k` miếng. Tìm tổng điểm lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `miceAndCheese(reward1: int[], reward2: int[], k: int) → int`

```text
reward1 = [1, 1, 3, 4], reward2 = [4, 4, 1, 1], k = 2
→ 15

reward1 = [1, 1], reward2 = [1, 1], k = 2
→ 2

reward1 = [5], reward2 = [9], k = 0
→ 9
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn `k` miếng cho chuột thứ nhất: C(n, k) tổ hợp, quá nhiều.
- **Đổi mốc so sánh:** giả sử ban đầu chuột thứ hai ăn **hết**, tổng là `sum(reward2)`. Chuyển miếng `i` sang chuột thứ nhất làm tổng thay đổi đúng `reward1[i] - reward2[i]`, **không phụ thuộc** các miếng khác.
- Khi các lựa chọn độc lập và ta phải chọn đúng `k` cái, cách tốt nhất hiển nhiên là chọn `k` **chênh lệch lớn nhất**, kể cả khi có chênh lệch âm (vì bắt buộc đủ `k`).
- Đây là mẫu "đổi mốc rồi xếp theo chênh lệch", giống bài xếp người vào hai thành phố.

### Kiến thức cần có trước

- Sắp xếp, hoặc tìm `k` phần tử lớn nhất bằng heap / quickselect, như [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215).
- Lập luận tham lam với các lựa chọn độc lập.

### Ý tưởng và sơ đồ

Ví dụ `reward1 = [1, 1, 3, 4]`, `reward2 = [4, 4, 1, 1]`, `k = 2`:

```mermaid
flowchart LR
    B["Mốc: chuột 2 ăn hết<br/>tổng = 4 + 4 + 1 + 1 = 10"] --> G["Chênh lệch r1 - r2:<br/>[-3, -3, 2, 3]"]
    G --> S["Sắp giảm dần:<br/>[3, 2, -3, -3]"]
    S --> K["Lấy 2 cái đầu:<br/>3 + 2 = 5"]
    K --> R(["Đáp án 10 + 5 = 15"])
```

Vì sao tham lam đúng:

```mermaid
flowchart TD
    A["Tổng = sum(reward2) + tổng chênh lệch<br/>của các miếng chuột 1 ăn"] --> B{"Phải chọn đúng k miếng"}
    B --> C["Mỗi chênh lệch đóng góp độc lập"]
    C --> D(["Chọn k chênh lệch lớn nhất"])
```

### Các bước giải

1. Tính `total = sum(reward2)` và mảng `gain[i] = reward1[i] - reward2[i]`.
2. Sắp xếp `gain` giảm dần (hoặc dùng heap kích thước `k`).
3. Cộng `k` phần tử đầu vào `total`, trả về.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; có thể O(n) trung bình với quickselect.
- **Bộ nhớ:** O(n) cho mảng chênh lệch.

### Sau bài này bạn nên biết

- Mẫu **"đặt mốc rồi tính lợi ích khi đổi"**: biến bài chọn tập con thành bài chọn top-k theo chênh lệch.
- Khi các lựa chọn không ảnh hưởng nhau, tham lam theo giá trị là tối ưu.
- Cạm bẫy: `k = 0` hoặc `k = n` vẫn đúng với công thức; đừng bỏ qua chênh lệch âm khi buộc phải chọn đủ `k`.

### Bài nâng cao gợi ý

- [1029. Two City Scheduling](#p1029): cùng mẫu chênh lệch, chia đều người cho hai thành phố.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): lấy top-k nhanh hơn sắp xếp toàn bộ.
- [2542. Maximum Subsequence Score](17-sap-xep-heap-chia-de-tri.md#p2542): chọn k phần tử với heap khi lợi ích phụ thuộc lẫn nhau.

### Bài liên quan (cùng tag)

- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p2656"></a>2656. Maximum Sum With Exactly K Elements

**Độ khó:** Dễ · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-with-exactly-k-elements/) · [Lời giải 4 ngôn ngữ](../../easy/2656-maximum-sum-with-exactly-k-elements/)

### Bài toán hỏi gì

Lặp lại đúng `k` lần: chọn một phần tử, cộng nó vào điểm, rồi thay nó bằng chính nó cộng 1. Tìm tổng điểm lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximizeSum(nums: int[], k: int) → int`

```text
nums = [1, 2, 3, 4, 5], k = 3
→ 18

nums = [5, 5, 5], k = 2
→ 11

nums = [7], k = 1
→ 7
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng `k` lần, mỗi lần tìm phần tử lớn nhất: O(n·k). Đúng nhưng thừa.
- **Tham lam:** mỗi lần chọn phần tử lớn nhất là tốt nhất, vì lựa chọn bây giờ không làm "hỏng" tương lai: phần tử được đặt lại là `max + 1`, vẫn là lớn nhất.
- Vậy các lần chọn là dãy `m, m + 1, ..., m + k - 1` với `m = max(nums)`. Đây là **cấp số cộng**, tổng có công thức đóng `m·k + k·(k - 1)/2`.
- Bài học: khi tham lam tạo ra một mẫu đều đặn, hãy viết mẫu đó ra và dùng công thức thay vì mô phỏng.

### Kiến thức cần có trước

- Tìm giá trị lớn nhất của mảng.
- Tổng cấp số cộng: `0 + 1 + ... + (k - 1) = k·(k - 1)/2`.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 3, 4, 5]`, `k = 3`:

```mermaid
flowchart LR
    A["Lần 1: chọn 5<br/>điểm = 5, đặt lại 6"] --> B["Lần 2: chọn 6<br/>điểm = 11, đặt lại 7"]
    B --> C["Lần 3: chọn 7<br/>điểm = 18"]
    C --> R(["5·3 + 3·2/2 = 18"])
```

Không cần quan tâm tới các phần tử khác: chúng không bao giờ được chọn.

### Các bước giải

1. Tính `m = max(nums)`.
2. Trả về `m * k + k * (k - 1) / 2`.

### Độ phức tạp

- **Thời gian:** O(n) để tìm max.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Chứng minh tham lam bằng cách hỏi: *lựa chọn tốt nhất bây giờ có làm xấu đi các lựa chọn sau không?* Ở đây không.
- Mô phỏng một quá trình đều đặn thường thay được bằng công thức đóng.
- Khi `k` và giá trị lớn, hãy để ý tràn số (ở đây giới hạn nhỏ nên `int` đủ).

### Bài nâng cao gợi ý

- [2600. K Items With the Maximum Sum](05-toan-va-bit.md#p2600): tham lam chọn phần tử giá trị lớn trước, cũng giải bằng công thức.
- [1005. Maximize Sum Of Array After K Negations](#p1005): tham lam `k` lần, nhưng lựa chọn có ảnh hưởng nhau.
- [2558. Take Gifts From the Richest Pile](17-sap-xep-heap-chia-de-tri.md#p2558): lặp `k` lần lấy phần tử lớn nhất, cần hàng đợi ưu tiên vì không có công thức.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p2663"></a>2663. Lexicographically Smallest Beautiful String

**Độ khó:** Khó · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-beautiful-string/) · [Lời giải 4 ngôn ngữ](../../hard/2663-lexicographically-smallest-beautiful-string/)

### Bài toán hỏi gì

Một chuỗi gồm `k` chữ cái đầu bảng chữ cái được gọi là "đẹp" nếu không chứa chuỗi con liên tiếp nào là palindrome dài từ 2 trở lên. Cho một chuỗi đẹp, tìm chuỗi đẹp cùng độ dài, lớn hơn nó và nhỏ nhất theo thứ tự từ điển; nếu không có thì trả về chuỗi rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestBeautifulString(s: string, k: int) → string`

```text
s = "abcz", k = 26
→ "abda"

s = "dc", k = 4
→ ""

s = "a", k = 4
→ "b"
```

### Cách nghĩ

- **Thu gọn điều kiện "đẹp":** mọi palindrome dài ≥ 2 đều chứa ở tâm một palindrome dài 2 (`aa`) hoặc 3 (`aba`). Vậy chuỗi đẹp khi và chỉ khi **mỗi ký tự khác hai ký tự ngay trước nó**. Điều kiện toàn cục biến thành điều kiện cục bộ, chỉ nhìn lại 2 ô.
- **Ngây thơ:** tăng chuỗi lên từng bước như cộng 1 trong hệ cơ số `k` rồi kiểm tra đẹp. Số chuỗi phải thử có thể là cấp số mũ.
- **Tư duy "chuỗi kế tiếp" (giống Next Permutation):** để được chuỗi lớn hơn nhưng nhỏ nhất, ta muốn giữ **tiền tố chung dài nhất** với `s`. Nghĩa là tăng một vị trí `i` **càng về bên phải càng tốt**, tăng nó lên giá trị nhỏ nhất hợp lệ, rồi làm phần đuôi sau `i` **nhỏ nhất có thể**.
- **Vì sao tiền tố trước `i` vẫn ổn:** `s` vốn đẹp, nên tiền tố không đổi vẫn đẹp. Tại `i`, chỉ cần ký tự mới khác `s[i-1]` và `s[i-2]`.
- **Vì sao đuôi luôn điền được:** mỗi vị trí chỉ bị cấm tối đa 2 chữ cái (hai ký tự trước nó). Với `k ≥ 4`, luôn tìm được chữ hợp lệ trong `a, b, c`. Do đó vị trí `i` đầu tiên (từ phải) tăng được chắc chắn cho đáp án, không cần quay lui.
- Nếu không vị trí nào tăng được, không có đáp án.

### Kiến thức cần có trước

- Thứ tự từ điển và ý tưởng "tiền tố chung dài nhất".
- [31. Next Permutation](02-hai-con-tro.md#p0031): thuật toán hoán vị kế tiếp, cùng khung "tăng vị trí phải nhất có thể, rồi làm đuôi nhỏ nhất".
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005): tâm của palindrome, nền cho việc rút gọn điều kiện.

### Ý tưởng và sơ đồ

Ví dụ `s = "abcz"`, `k = 26`:

```mermaid
flowchart LR
    A["i = 3: 'z' là chữ lớn nhất<br/>không tăng được"] --> B["i = 2: thử 'd'<br/>khác 'b' và 'a' → hợp lệ"]
    B --> C["Điền i = 3: 'a'?<br/>khác 'd', khác 'b' → chọn 'a'"]
    C --> R(["'abda'"])
```

Với `s = "dc"`, `k = 4`: vị trí 1 không có chữ nào lớn hơn `c` mà khác `d` (chỉ có `d`); vị trí 0 là `d`, đã là chữ lớn nhất. Không có đáp án → chuỗi rỗng.

```mermaid
flowchart TD
    S["i = n - 1"] --> T{"Có c > s[i], c < k,<br/>c khác s[i-1] và s[i-2]?"}
    T -- "Có" --> F["s[i] = c nhỏ nhất như vậy"]
    F --> G["Với j > i: chọn chữ nhỏ nhất<br/>khác s[j-1], s[j-2]"]
    G --> R(["Trả về chuỗi"])
    T -- "Không" --> D{"i > 0?"}
    D -- "Có" --> N["i -= 1"] --> T
    D -- "Không" --> E(["Trả về chuỗi rỗng"])
```

### Các bước giải

1. Đổi chuỗi sang mảng chỉ số chữ cái `0..k-1`.
2. Duyệt `i` từ phải sang trái; thử `c` từ `s[i] + 1` tới `k - 1`, nhận `c` đầu tiên khác `s[i-1]` và `s[i-2]` (nếu tồn tại).
3. Khi nhận được, với mỗi `j > i` gán chữ nhỏ nhất khác `s[j-1]` và `s[j-2]`, rồi trả về.
4. Nếu duyệt hết mà không tăng được, trả về chuỗi rỗng.

### Độ phức tạp

- **Thời gian:** O(n·k) trường hợp xấu khi thử chữ ở mỗi vị trí; phần điền đuôi chỉ cần tối đa 3 lần thử mỗi vị trí.
- **Bộ nhớ:** O(n) cho mảng ký tự.

### Sau bài này bạn nên biết

- Rút điều kiện toàn cục (không palindrome) về điều kiện **cục bộ** (khác 2 ký tự trước) là chìa khóa của nhiều bài chuỗi.
- Khung "phần tử kế tiếp theo thứ tự từ điển": tăng vị trí phải nhất có thể, rồi tối thiểu hóa đuôi.
- Tham lam không cần quay lui khi chứng minh được phần đuôi **luôn** điền được; ở đây nhờ `k ≥ 4`.
- Khi điền đuôi, ký tự ở `j` phụ thuộc vào ký tự **mới** ở `j-1`, `j-2`, nên phải cập nhật mảng tại chỗ.

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): hoán vị kế tiếp, khung tư duy gốc.
- [1415. The k-th Lexicographical String of All Happy Strings of Length n](04-xu-ly-chuoi.md#p1415): chuỗi với ràng buộc ký tự kề, sinh theo thứ tự từ điển.
- [1405. Longest Happy String](04-xu-ly-chuoi.md#p1405): tham lam xây chuỗi với ràng buộc cục bộ về ký tự lặp.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](04-xu-ly-chuoi.md#p0420) (Greedy, String)

---

## <a id="p2679"></a>2679. Sum in a Matrix

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Heap (Priority Queue), Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-in-a-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/2679-sum-in-a-matrix/)

### Bài toán hỏi gì

Cho một ma trận số. Mỗi lượt, lấy ra phần tử lớn nhất của **mọi** hàng, rồi cộng phần tử lớn nhất trong các phần tử vừa lấy vào điểm. Lặp cho đến khi ma trận rỗng và trả về tổng điểm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `matrixSum(nums: int[][]) → int`

```text
nums = [[7, 2, 1], [6, 4, 2], [6, 5, 3], [3, 2, 1]]
→ 15

nums = [[1]]
→ 1

nums = [[0, 0], [0, 0]]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như đề: mỗi lượt quét từng hàng để tìm và xoá phần tử lớn nhất. Với `m` hàng dài `n`, mỗi lượt tốn O(m · n), có `n` lượt nên tổng O(m · n²). Chậm và còn phải xoá phần tử.
- **Câu hỏi then chốt:** ở lượt thứ `c`, một hàng sẽ đưa ra phần tử nào? Chính là phần tử **lớn thứ `c`** của hàng đó, vì `c - 1` phần tử lớn hơn đã bị lấy ở các lượt trước.
- Vậy nếu **sắp xếp giảm dần** từng hàng, lượt `c` chính là cột `c` của ma trận đã sắp. Điểm của lượt đó là giá trị lớn nhất của cột `c`.
- Bài toán "mô phỏng" biến thành: sắp xếp từng hàng, rồi cộng giá trị lớn nhất mỗi cột. Không cần xoá gì cả.

### Kiến thức cần có trước

- Sắp xếp mảng (theo thứ tự giảm dần).
- Duyệt ma trận theo cột.

### Ý tưởng và sơ đồ

Ví dụ `[[7,2,1],[6,4,2],[6,5,3],[3,2,1]]`. Các hàng ở đây vốn đã giảm dần, nên chỉ việc đọc theo cột:

```mermaid
flowchart LR
    R["Các hàng đã sắp giảm dần<br/>7 2 1<br/>6 4 2<br/>6 5 3<br/>3 2 1"] --> C0["Cột 0: 7, 6, 6, 3<br/>lớn nhất 7"]
    C0 --> C1["Cột 1: 2, 4, 5, 2<br/>lớn nhất 5"]
    C1 --> C2["Cột 2: 1, 2, 3, 1<br/>lớn nhất 3"]
    C2 --> T(["Tổng 7 + 5 + 3 = 15"])
```

Tại sao được phép "đọc theo cột"? Vì lượt nào cũng lấy đúng một phần tử từ mỗi hàng, theo đúng thứ tự giảm dần của hàng đó:

```mermaid
flowchart TD
    L["Lượt c"] --> H["Mỗi hàng bỏ ra phần tử lớn thứ c<br/>(= cột c sau khi sắp)"]
    H --> M["Điểm lượt c = max của cột c"]
    M --> Q{"Còn cột?"}
    Q -- "Còn" --> L
    Q -- "Hết" --> R(["Trả về tổng điểm"])
```

### Các bước giải

1. Sắp xếp giảm dần một bản sao của từng hàng.
2. Với mỗi chỉ số cột `c`, lấy giá trị lớn nhất của `row[c]` trên các hàng (bỏ qua hàng ngắn hơn nếu có).
3. Cộng các giá trị đó lại và trả về.

### Độ phức tạp

- **Thời gian:** O(m · n log n) cho việc sắp xếp; bước đọc cột là O(m · n).
- **Bộ nhớ:** O(m · n) cho bản sao (O(1) thêm nếu được sắp tại chỗ).

### Sau bài này bạn nên biết

- Khi đề mô phỏng "lấy phần tử lớn nhất lặp đi lặp lại", hãy hỏi: phần tử bị lấy ở lượt thứ `k` là gì? Thường câu trả lời là "phần tử lớn thứ `k`", và **sắp xếp một lần** thay cho cả quá trình mô phỏng.
- Heap cũng giải được (một heap cho mỗi hàng), nhưng sắp xếp đơn giản hơn khi mọi phần tử đều bị lấy hết.
- Đừng sắp xếp trực tiếp mảng đầu vào nếu không chắc người gọi cho phép thay đổi; làm trên bản sao là an toàn.

### Bài nâng cao gợi ý

- [2500. Delete Greatest Value in Each Row](17-sap-xep-heap-chia-de-tri.md#p2500): gần như cùng bài, tổng các giá trị lớn nhất theo cột sau khi sắp hàng.
- [1046. Last Stone Weight](17-sap-xep-heap-chia-de-tri.md#p1046): mô phỏng "lấy hai phần tử lớn nhất" thực sự cần heap vì phần tử mới sinh ra.
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357): lại một bài mô phỏng rút gọn thành nhận xét về giá trị phân biệt.

### Bài liên quan (cùng tag)

- [2500. Delete Greatest Value in Each Row](17-sap-xep-heap-chia-de-tri.md#p2500) (Array, Heap (Priority Queue), Matrix, Simulation, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Matrix, Sorting)
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Simulation, Sorting)
- [1337. The K Weakest Rows in a Matrix](17-sap-xep-heap-chia-de-tri.md#p1337) (Array, Heap (Priority Queue), Matrix, Sorting)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Heap (Priority Queue), Matrix, Sorting)
- [1878. Get Biggest Three Rhombus Sums in a Grid](12-ma-tran-khoang-mo-phong.md#p1878) (Array, Heap (Priority Queue), Matrix, Sorting)

---

## <a id="p2680"></a>2680. Maximum OR

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-or/) · [Lời giải 4 ngôn ngữ](../../medium/2680-maximum-or/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương và số `k`. Bạn được nhân đôi các phần tử tổng cộng tối đa `k` lần (có thể dồn nhiều lần vào một phần tử). Hãy tìm giá trị lớn nhất có thể của phép OR bit trên toàn mảng sau khi nhân đôi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumOr(nums: int[], k: int) → int`

```text
nums = [12, 9], k = 1
→ 30

nums = [8, 1, 2], k = 2
→ 35

nums = [1], k = 1
→ 2
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia `k` lần nhân đôi cho `n` phần tử. Số cách chia tăng bùng nổ theo `n` và `k`, không khả thi.
- **Đổi góc nhìn:** nhân đôi chính là **dịch trái một bit**. Kết quả OR được so sánh trước hết bằng **bit cao nhất** của nó: số có bit cao nhất ở vị trí cao hơn luôn lớn hơn, bất kể các bit thấp.
- **Nhận xét then chốt:** nếu chia các lần dịch cho nhiều phần tử, mỗi phần tử bị dịch ít hơn `k` lần, nên bit cao nhất của kết quả không vượt quá `bit cao nhất của max + (k - 1)`. Còn dồn cả `k` lần vào phần tử lớn nhất cho bit cao nhất ở `bit cao nhất của max + k`, cao hơn hẳn. Vậy phương án tối ưu luôn **dồn toàn bộ `k` lần vào một phần tử**.
- Nhưng dồn vào phần tử nào? Nhiều phần tử có thể cùng bit cao nhất, và các bit thấp còn lại quyết định. Ta thử **từng phần tử** làm "phần tử được dịch".
- Thử mỗi phần tử cần OR của **các phần tử còn lại**. OR không có phép "trừ ngược" như tổng, nên không thể lấy OR toàn mảng rồi bỏ một phần tử ra. Giải pháp: **OR tiền tố** và **OR hậu tố**, giống mẫu "tích mảng trừ chính nó".

### Kiến thức cần có trước

- Phép dịch bit: `x << k` bằng `x * 2^k`.
- Phép OR và tính chất: OR không đảo ngược được (không "bỏ" một phần tử ra khỏi OR được).
- Mảng tiền tố / hậu tố, như trong [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238).

### Ý tưởng và sơ đồ

Ví dụ `nums = [12, 9]`, `k = 1` (12 = `1100`, 9 = `1001`):

```mermaid
flowchart TD
    S["nums = [12, 9], k = 1"] --> A["Dịch 12: 24 | 9<br/>11000 | 01001 = 11001 = 25"]
    S --> B["Dịch 9: 12 | 18<br/>01100 | 10010 = 11110 = 30"]
    A --> R(["Lớn nhất: 30"])
    B --> R
```

Dồn `k` lần vào một chỗ thì thử phần tử `i` bằng cách ghép ba phần:

```mermaid
flowchart LR
    P["prefix = OR của nums[0..i-1]"] --> OR["prefix | (nums[i] << k) | suffix[i+1]"]
    X["nums[i] << k"] --> OR
    SF["suffix[i+1] = OR của nums[i+1..]"] --> OR
    OR --> M["Cập nhật giá trị lớn nhất"]
```

Lưu ý: `nums[i]` tới 10^9 và `k` tới 15, nên `nums[i] << k` vượt quá 32 bit. Phải dùng `long` (C#) hoặc `BigInt` (JS/TS, vì toán tử bit của JS chỉ làm việc trên 32 bit).

### Các bước giải

1. Tính mảng `suffix` với `suffix[i]` là OR của `nums[i..n-1]`, `suffix[n] = 0`.
2. Duyệt từ trái sang phải, giữ `prefix` là OR các phần tử đã qua.
3. Tại mỗi `i`, ứng viên là `prefix | (nums[i] << k) | suffix[i + 1]`; giữ giá trị lớn nhất.
4. Cập nhật `prefix |= nums[i]` rồi đi tiếp.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(n) cho mảng hậu tố.

### Sau bài này bạn nên biết

- Lập luận **bit cao nhất thắng tất cả** là chìa khoá cho nhiều bài tham lam về bit: tối ưu bit cao trước, các bit thấp tính sau.
- Phép OR, AND, max, min **không đảo ngược** được, nên muốn "loại một phần tử" thì dùng tiền tố + hậu tố thay vì tổng trừ đi.
- Cẩn thận tràn số khi dịch bit: JS dùng 32 bit cho toán tử bit, C# `int << 15` cũng có thể tràn.

### Bài nâng cao gợi ý

- [2411. Smallest Subarrays With Maximum Bitwise OR](05-toan-va-bit.md#p2411): theo dõi từng bit để biết cần kéo dài mảng con đến đâu.
- [2419. Longest Subarray With Maximum Bitwise AND](05-toan-va-bit.md#p2419): lập luận tương tự về giá trị lớn nhất của một phép bit.
- [2401. Longest Nice Subarray](03-cua-so-truot.md#p2401): cửa sổ trượt với OR của các phần tử không trùng bit.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Greedy, Prefix Sum)
- [861. Score After Flipping Matrix](#p0861) (Array, Bit Manipulation, Greedy)
- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995) (Array, Bit Manipulation, Prefix Sum)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Bit Manipulation, Prefix Sum)
- [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310) (Array, Bit Manipulation, Prefix Sum)
- [1386. Cinema Seat Allocation](#p1386) (Array, Bit Manipulation, Greedy)

---

## <a id="p2706"></a>2706. Buy Two Chocolates

**Độ khó:** Dễ · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/buy-two-chocolates/) · [Lời giải 4 ngôn ngữ](../../easy/2706-buy-two-chocolates/)

### Bài toán hỏi gì

Cho bảng giá các thanh sô-cô-la và số tiền đang có. Phải mua đúng hai thanh mà không bị nợ, sao cho số tiền còn lại nhiều nhất. Trả về số tiền còn lại; nếu không mua nổi hai thanh nào thì trả về nguyên số tiền ban đầu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `buyChoco(prices: int[], money: int) → int`

```text
prices = [1, 2, 2], money = 3
→ 0

prices = [3, 2, 3], money = 3
→ 3

prices = [1, 1], money = 2
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp hai thanh, giữ cặp rẻ nhất không vượt quá số tiền: O(n²).
- **Đổi mục tiêu:** "còn lại nhiều tiền nhất" chính là "**tiêu ít nhất**". Cặp rẻ nhất luôn là **hai thanh rẻ nhất**. Nếu ngay cả hai thanh rẻ nhất cũng vượt ngân sách thì không cặp nào mua được.
- **Không cần sắp xếp:** sắp xếp cho O(n log n), nhưng ta chỉ cần hai giá trị nhỏ nhất, tìm được trong **một lượt duyệt** bằng hai biến `first` và `second`.
- Mẹo cập nhật: khi gặp giá nhỏ hơn `first`, giá cũ của `first` trở thành `second`; nếu chỉ nhỏ hơn `second` thì thay `second`.

### Kiến thức cần có trước

- Tìm giá trị nhỏ nhất trong mảng bằng một lượt duyệt.
- Tham lam đơn giản: chọn phương án rẻ nhất.

### Ý tưởng và sơ đồ

Lần theo `prices = [4, 9, 2, 7]`, `money = 10`:

```mermaid
flowchart LR
    A["4: first = 4<br/>second = ∞"] --> B["9: second = 9"]
    B --> C["2: first = 2<br/>second = 4"]
    C --> D["7: không đổi"]
    D --> R(["2 + 4 = 6 ≤ 10<br/>còn 10 - 6 = 4"])
```

Cách cập nhật hai giá trị nhỏ nhất:

```mermaid
flowchart TD
    P["Giá p"] --> Q1{"p < first?"}
    Q1 -- "Có" --> U1["second = first<br/>first = p"]
    Q1 -- "Không" --> Q2{"p < second?"}
    Q2 -- "Có" --> U2["second = p"]
    Q2 -- "Không" --> K["Giữ nguyên"]
```

### Các bước giải

1. Đặt `first = second = vô cùng`.
2. Duyệt từng giá `p`, cập nhật hai giá nhỏ nhất như sơ đồ.
3. Nếu `first + second ≤ money`, trả về `money - first - second`.
4. Ngược lại trả về `money`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi chỉ cần **k phần tử nhỏ nhất (hoặc lớn nhất) với k rất nhỏ**, giữ k biến thay vì sắp xếp cả mảng.
- Hai giá bằng nhau vẫn phải được tính là hai thanh khác nhau: dùng `<` cho `first` để giá trùng rơi xuống `second`.
- Đổi mục tiêu ("còn nhiều nhất" thành "tiêu ít nhất") thường làm lộ ra lời giải tham lam.

### Bài nâng cao gợi ý

- [1913. Maximum Product Difference Between Two Pairs](01-mang-va-bang-bam.md#p1913): cần hai giá trị lớn nhất và hai giá trị nhỏ nhất trong một lượt.
- [1464. Maximum Product of Two Elements in an Array](01-mang-va-bang-bam.md#p1464): cùng kỹ thuật giữ hai giá trị lớn nhất.
- [414. Third Maximum Number](01-mang-va-bang-bam.md#p0414): mở rộng lên ba giá trị phân biệt lớn nhất, cẩn thận với giá trị trùng.
- [2144. Minimum Cost of Buying Candies With Discount](17-sap-xep-heap-chia-de-tri.md#p2144): mua hàng tối ưu chi phí, cần sắp xếp và chọn theo nhóm.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2708"></a>2708. Maximum Strength of a Group

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Greedy, Bit Manipulation, Sorting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-strength-of-a-group/) · [Lời giải 4 ngôn ngữ](../../medium/2708-maximum-strength-of-a-group/)

### Bài toán hỏi gì

Cho một mảng nhỏ gồm các số nguyên (có thể âm, có thể bằng 0). Chọn một nhóm khác rỗng các phần tử sao cho tích của chúng lớn nhất và trả về tích đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxStrength(nums: int[]) → int`

```text
nums = [3, -1, -5, 2, 5, -9]
→ 1350

nums = [-4, -5, -4]
→ 20

nums = [-5]
→ -5
```

### Cách nghĩ

- **Ngây thơ:** mảng có tối đa 13 phần tử nên thử cả 2^13 = 8192 tập con là hoàn toàn được. Nhưng bài này dạy một suy luận tham lam rất đáng nhớ về **dấu của tích**.
- **Quan sát 1:** mọi số khác 0 đều có trị tuyệt đối ít nhất 1, nên nhân thêm một số khác 0 **không bao giờ làm trị tuyệt đối nhỏ đi**. Vậy muốn tích lớn, ta muốn lấy càng nhiều số khác 0 càng tốt.
- **Quan sát 2:** chỉ có dấu là vấn đề. Số lượng số âm chẵn thì tích dương; lẻ thì tích âm. Khi lẻ, ta bỏ đúng **một** số âm, và nên bỏ số âm có trị tuyệt đối nhỏ nhất (gần 0 nhất) để mất ít nhất.
- **Quan sát 3, các trường hợp biên:** số 0 không giúp gì trừ khi không còn gì khác để chọn; khi đó đáp án là 0. Riêng mảng chỉ có một phần tử thì buộc phải chọn chính nó, kể cả khi nó âm.

### Kiến thức cần có trước

- Quy tắc dấu của phép nhân.
- Sắp xếp và lọc mảng.
- Kiểu số nguyên 64 bit: tích lớn nhất là 9^13 ≈ 2,5 · 10^12, vượt quá 32 bit.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Mảng nums"] --> A{"Chỉ có 1 phần tử?"}
    A -- "Có" --> R1(["Trả về phần tử đó"])
    A -- "Không" --> B["Lấy mọi số dương<br/>và mọi số âm"]
    B --> C{"Số lượng số âm lẻ?"}
    C -- "Có" --> D["Bỏ số âm gần 0 nhất"]
    C -- "Không" --> E{"Còn số nào không?"}
    D --> E
    E -- "Không" --> R2(["Trả về 0"])
    E -- "Có" --> R3(["Trả về tích"])
```

Ví dụ `[3, -1, -5, 2, 5, -9]`: có ba số âm `-9, -5, -1`, lẻ nên bỏ `-1`. Tích còn lại là `3 · 2 · 5 · (-9) · (-5) = 1350`.

```mermaid
flowchart LR
    N["Âm: -9, -5, -1<br/>Dương: 3, 2, 5"] --> P["Bỏ -1<br/>(gần 0 nhất)"]
    P --> Q["3 · 2 · 5 · 45"] --> R(["1350"])
```

Trường hợp `[-5, 0]`: bỏ `-5` thì không còn số nào khác 0, nên chọn số 0 và đáp án là 0, lớn hơn `-5`.

### Các bước giải

1. Nếu mảng chỉ có một phần tử, trả về nó.
2. Lọc ra các số dương và các số âm; sắp các số âm tăng dần.
3. Nếu số lượng số âm lẻ, bỏ số âm cuối cùng (gần 0 nhất).
4. Nếu không còn số nào, trả về 0; ngược lại trả về tích (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp các số âm (n ≤ 13 nên rất nhỏ).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Với tích, hãy tách **trị tuyệt đối** và **dấu** thành hai câu hỏi riêng.
- Khi phải bỏ đi một phần tử để sửa dấu, bỏ phần tử gây thiệt hại nhỏ nhất.
- Luôn nghĩ tới các trường hợp biên: mảng một phần tử, toàn số 0, một số âm đi kèm các số 0.
- Ràng buộc nhỏ (n ≤ 13) cho phép duyệt tập con bằng bitmask; đó là cách kiểm tra lại lời giải tham lam rất tốt.

### Bài nâng cao gợi ý

- [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152): tích lớn nhất của một **đoạn con liên tiếp**, cần theo dõi cả tích lớn nhất và nhỏ nhất.
- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628): chọn đúng ba số, cân nhắc hai số âm lớn nhất về trị tuyệt đối.
- [1594. Maximum Non Negative Product in a Matrix](10-quy-hoach-dong.md#p1594): cùng ý tưởng giữ cả max và min, nhưng trên đường đi trong lưới.

### Bài liên quan (cùng tag)

- [3068. Find the Maximum Sum of Node Values](#p3068) (Array, Bit Manipulation, Dynamic Programming, Greedy, Sorting)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Bit Manipulation, Dynamic Programming, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Dynamic Programming, Greedy, Sorting)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Backtracking, Bit Manipulation, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Backtracking, Bit Manipulation, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Bit Manipulation, Dynamic Programming)

---

## <a id="p2734"></a>2734. Lexicographically Smallest String After Substring Operation

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-substring-operation/) · [Lời giải 4 ngôn ngữ](../../medium/2734-lexicographically-smallest-string-after-substring-operation/)

### Bài toán hỏi gì

Bắt buộc chọn đúng một chuỗi con khác rỗng và lùi mỗi chữ cái trong đó đi một bậc trong bảng chữ cái (`'a'` quay vòng thành `'z'`). Hãy tìm chuỗi nhỏ nhất theo thứ tự từ điển có thể thu được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestString(s: string) → string`

```text
s = "cbabc"
→ "baabc"

s = "aa"
→ "az"

s = "acbbc"
→ "abaab"
```

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi con O(n²), mỗi lần tạo chuỗi mới và so sánh O(n), tổng O(n³). Quá chậm với n tới 3 * 10^5.
- **Hiểu tác dụng của phép biến đổi:** lùi một chữ khác `'a'` làm nó **nhỏ đi**; lùi chữ `'a'` biến nó thành `'z'`, tệ nhất có thể.
- **Thứ tự từ điển** được quyết định bởi vị trí đầu tiên bị thay đổi. Vậy:
  - Các `'a'` đứng đầu: đừng đụng vào, đổi chúng chỉ làm chuỗi lớn lên.
  - Gặp chữ khác `'a'` đầu tiên: bắt đầu chuỗi con ở đây, vì đây là vị trí sớm nhất có thể làm nhỏ đi.
  - Kéo dài chuỗi con chừng nào chữ tiếp theo còn khác `'a'`: mỗi chữ thêm vào đều nhỏ đi, chỉ có lợi. Dừng ngay trước `'a'` kế tiếp.
- **Trường hợp đặc biệt:** chuỗi toàn `'a'`. Vẫn bắt buộc phải làm một phép, nên chọn thiệt hại ít nhất: đổi đúng một ký tự cuối thành `'z'`.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển: vị trí khác nhau đầu tiên quyết định.
- Tư duy tham lam "làm tốt nhất ở vị trí sớm nhất", như [1323. Maximum 69 Number](05-toan-va-bit.md#p1323).

### Ý tưởng và sơ đồ

Ví dụ `s = "acbbc"`: bỏ qua `'a'` đầu, lùi đoạn `"cbbc"` thành `"baab"`, kết quả `"abaab"`.

```mermaid
flowchart TD
    S["Bắt đầu i = 0"] --> A{"s[i] == 'a'?"}
    A -- "Có" --> I["i += 1"] --> E{"Hết chuỗi?"}
    E -- "Có" --> Z(["Toàn 'a': đổi ký tự cuối thành 'z'"])
    E -- "Không" --> A
    A -- "Không" --> D["Lùi s[i] một bậc, i += 1"]
    D --> B{"Còn ký tự và s[i] != 'a'?"}
    B -- "Có" --> D
    B -- "Không" --> R(["Trả về chuỗi đã sửa"])
```

```mermaid
flowchart LR
    X["c b a b c"] --> Y["Đoạn đầu khác 'a': c b"]
    Y --> W["Lùi: b a"]
    W --> V(["b a a b c"])
```

### Các bước giải

1. Bỏ qua các `'a'` ở đầu chuỗi.
2. Nếu đã hết chuỗi, đổi ký tự cuối thành `'z'` và trả về.
3. Ngược lại, lùi từng ký tự từ đó cho tới khi gặp `'a'` hoặc hết chuỗi.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xét một lần.
- **Bộ nhớ:** O(n) cho bản sao có thể sửa của chuỗi.

### Sau bài này bạn nên biết

- Với bài "nhỏ nhất theo thứ tự từ điển", hãy hỏi: vị trí sớm nhất có thể cải thiện là đâu, và cải thiện tiếp tới đâu thì còn có lợi.
- Đừng quên ràng buộc "bắt buộc thực hiện đúng một lần": nó sinh ra trường hợp toàn `'a'`.
- Chuỗi trong nhiều ngôn ngữ là bất biến; đổi sang mảng ký tự để sửa tại chỗ.

### Bài nâng cao gợi ý

- [2697. Lexicographically Smallest Palindrome](02-hai-con-tro.md#p2697): tham lam theo từng vị trí để được chuỗi nhỏ nhất.
- [402. Remove K Digits](07-ngan-xep.md#p0402): nhỏ nhất theo thứ tự từ điển, nhưng cần ngăn xếp đơn điệu.
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316): tham lam kết hợp ngăn xếp, khó hơn rõ rệt.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](04-xu-ly-chuoi.md#p0420) (Greedy, String)

---

## <a id="p2745"></a>2745. Construct the Longest New String

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Greedy, Brainteaser · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-the-longest-new-string/) · [Lời giải 4 ngôn ngữ](../../medium/2745-construct-the-longest-new-string/)

### Bài toán hỏi gì

Có `x` khối `"AA"`, `y` khối `"BB"` và `z` khối `"AB"`. Nối một số khối theo thứ tự tùy ý sao cho kết quả không chứa `"AAA"` hay `"BBB"`. Tìm độ dài lớn nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestString(x: int, y: int, z: int) → int`

```text
x = 2, y = 5, z = 1
→ 12

x = 3, y = 2, z = 2
→ 14

x = 1, y = 1, z = 1
→ 6
```

### Cách nghĩ

- **Ngây thơ:** DP hoặc tìm kiếm trên `(x còn lại, y còn lại, z còn lại, khối cuối)`, khoảng 50³ · 3 trạng thái. Chạy được, nhưng bài này có cấu trúc gọn hơn nhiều.
- **Câu hỏi then chốt:** khối nào được phép đứng sau khối nào?
  - Sau `"AA"` chỉ có thể là `"BB"` (thêm `"AA"` hay `"AB"` đều tạo `"AAA"`).
  - Sau `"BB"` có thể là `"AA"` hoặc `"AB"` (không phải `"BB"`).
  - Sau `"AB"` có thể là `"AA"` hoặc `"AB"`.
- Từ đó: `"AA"` và `"BB"` phải **xen kẽ nghiêm ngặt**, còn các khối `"AB"` có thể nối liền thành một chuỗi `"ABAB...AB"` đặt ở đầu (trước một `"AA"`) hoặc ngay sau một `"BB"`, không phá vỡ sự xen kẽ. Vậy luôn dùng được **tất cả** `z` khối `"AB"`.
- Một dãy xen kẽ `"AA"`/`"BB"` dùng được `min(x, y)` khối mỗi loại, cộng thêm một khối của loại nhiều hơn nếu `x ≠ y` (đặt ở đầu hoặc cuối dãy).
- Mỗi khối dài 2, nên đáp án là `2 · (2·min(x, y) + [x ≠ y] + z)`.

### Kiến thức cần có trước

- Suy luận trên đồ thị chuyển tiếp "khối nào theo sau khối nào".
- Tham lam có chứng minh: giới hạn trên từ ràng buộc xen kẽ và một cách xây dựng đạt giới hạn đó.

### Ý tưởng và sơ đồ

Đồ thị chuyển tiếp giữa các khối:

```mermaid
stateDiagram-v2
    AA --> BB
    BB --> AA
    BB --> AB
    AB --> AA
    AB --> AB
```

Ví dụ `x = 2`, `y = 5`, `z = 1`: dùng 2 khối `"AA"`, 3 khối `"BB"` và 1 khối `"AB"`.

```mermaid
flowchart LR
    A["BB"] --> B["AA"] --> C["BB"] --> D["AA"] --> E["BB"] --> F["AB"]
    F --> R(["6 khối, độ dài 12"])
```

Kiểm tra: `"BBAABBAABBAB"` không chứa `"AAA"` hay `"BBB"`.

### Các bước giải

1. Tính số khối dùng được: `2 · min(x, y) + (x ≠ y ? 1 : 0) + z`.
2. Nhân 2 để ra độ dài và trả về.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi các mảnh ghép có ràng buộc "ai đứng sau ai", hãy vẽ **đồ thị chuyển tiếp**; cấu trúc thường lộ ra ngay.
- Một bài được gắn nhãn DP vẫn có thể có công thức đóng; DP là phương án dự phòng an toàn khi chưa thấy quy luật.
- Kiểm tra công thức bằng cách so với lời giải vét cạn trên các bộ nhỏ.

### Bài nâng cao gợi ý

- [984. String Without AAA or BBB](04-xu-ly-chuoi.md#p0984): dựng chuỗi tránh ba ký tự liên tiếp giống nhau bằng tham lam.
- [1405. Longest Happy String](04-xu-ly-chuoi.md#p1405): cùng ràng buộc nhưng với ba loại ký tự, dùng hàng đợi ưu tiên.
- [2864. Maximum Odd Binary Number](05-toan-va-bit.md#p2864): một bài sắp xếp khối ký tự đơn giản bằng lập luận trực tiếp.

### Bài liên quan (cùng tag)

- [1025. Divisor Game](05-toan-va-bit.md#p1025) (Brainteaser, Dynamic Programming, Math)
- [1227. Airplane Seat Assignment Probability](05-toan-va-bit.md#p1227) (Brainteaser, Dynamic Programming, Math)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Dynamic Programming, Greedy, Math)
- [2310. Sum of Numbers With Units Digit K](05-toan-va-bit.md#p2310) (Dynamic Programming, Greedy, Math)
- [3260. Find the Largest Palindrome Divisible by K](10-quy-hoach-dong.md#p3260) (Dynamic Programming, Greedy, Math)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy)

---

## <a id="p2789"></a>2789. Largest Element in an Array after Merge Operations

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-element-in-an-array-after-merge-operations/) · [Lời giải 4 ngôn ngữ](../../medium/2789-largest-element-in-an-array-after-merge-operations/)

### Bài toán hỏi gì

Ta được phép lặp lại thao tác: chọn hai phần tử kề nhau mà phần tử trái **không lớn hơn** phần tử phải, thay cả cặp bằng tổng của chúng. Tìm giá trị lớn nhất có thể xuất hiện trong mảng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxArrayValue(nums: int[]) → int`

```text
nums = [2, 3, 7, 9, 3]
→ 21

nums = [5, 3, 3]
→ 11

nums = [1]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự gộp. Số khả năng bùng nổ, chỉ dùng được để kiểm tra trên mảng nhỏ.
- **Quan sát 1:** phép gộp chỉ làm phần tử bên phải **lớn lên**. Mà phần tử phải càng lớn thì càng "nuốt" được nhiều phần tử bên trái nó. Gộp không bao giờ làm hại khả năng gộp tiếp ở bên trái.
- **Quan sát 2:** vì vậy hãy đi **từ phải sang trái**, giữ một khối `cur` đang lớn dần. Phần tử kế bên trái nếu `≤ cur` thì nuốt luôn (không có lý do gì để chờ). Nếu nó lớn hơn `cur`, khối hiện tại không bao giờ nuốt được nó nữa, nên nó bắt đầu một khối mới.
- **Vì sao không đi từ trái sang?** Gộp sớm ở bên trái có thể tạo ra một số quá lớn, chặn mất phép gộp với phần tử bên phải. Từ phải sang trái, mỗi lần nuốt đều "miễn phí": chỉ tăng, không chặn gì.

### Kiến thức cần có trước

- Tham lam và lập luận "đổi chỗ" (exchange argument): chứng minh lựa chọn tham lam không làm xấu đi.
- Chọn **hướng duyệt** phù hợp với chiều mà phép biến đổi lan truyền.
- Tràn số: tổng tới khoảng 10^11, dùng `long` trong C#.

### Ý tưởng và sơ đồ

Với `nums = [2, 3, 7, 9, 3]`, đi từ phải:

```mermaid
flowchart LR
    S["cur = 3"] --> A["9 > 3:<br/>khối mới cur = 9"]
    A --> B["7 ≤ 9:<br/>cur = 16"]
    B --> C["3 ≤ 16:<br/>cur = 19"]
    C --> D["2 ≤ 19:<br/>cur = 21"]
    D --> R(["best = 21"])
```

Quy tắc tại mỗi bước:

```mermaid
flowchart TD
    X["Xét nums[i], đi từ phải sang"] --> Q{"nums[i] ≤ cur?"}
    Q -- "Có" --> M["Nuốt: cur = cur + nums[i]"]
    Q -- "Không" --> N["Khối mới: cur = nums[i]"]
    M --> B["best = max(best, cur)"]
    N --> B
```

### Các bước giải

1. `cur = best = nums[n-1]`.
2. Với `i` từ `n-2` về 0: nếu `nums[i] ≤ cur` thì `cur += nums[i]`, ngược lại `cur = nums[i]`; cập nhật `best`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một thao tác chỉ làm **một phía** mạnh lên, hãy duyệt bắt đầu từ phía đó để mọi lựa chọn tham lam đều an toàn.
- Câu hỏi kiểm tra tham lam: "Làm ngay bây giờ có bao giờ làm mất cơ hội sau này không?". Ở đây câu trả lời là không.
- Đừng quên cập nhật `best` cả khi bắt đầu khối mới: khối cũ có thể đã là lớn nhất.

### Bài nâng cao gợi ý

- [2366. Minimum Replacements to Sort the Array](#p2366): tham lam từ phải sang trái, phần tử bên phải đặt giới hạn cho bên trái.
- [1846. Maximum Element After Decreasing and Rearranging](05-toan-va-bit.md#p1846): tham lam sau khi sắp xếp, mỗi bước chỉ tăng tối đa 1.
- [55. Jump Game](#p0055): tham lam theo một chiều, giữ "tầm với" xa nhất.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p2813"></a>2813. Maximum Elegance of a K-Length Subsequence

**Độ khó:** Khó · **Tag:** Array, Hash Table, Stack, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/) · [Lời giải 4 ngôn ngữ](../../hard/2813-maximum-elegance-of-a-k-length-subsequence/)

### Bài toán hỏi gì

Mỗi món có lợi nhuận và một loại. Chọn đúng `k` món; độ thanh lịch bằng tổng lợi nhuận cộng với **bình phương số loại khác nhau** trong các món đã chọn. Tìm độ thanh lịch lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMaximumElegance(items: int[][], k: int) → int`

```text
items = [[3, 2], [5, 1], [10, 1]], k = 2
→ 17

items = [[3, 1], [3, 1], [2, 2], [5, 3]], k = 3
→ 19

items = [[1, 1], [2, 1], [3, 1]], k = 3
→ 7
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tổ hợp `k` món: C(n, k), không khả thi.
- **Tách hai thành phần:** nếu cố định số loại phân biệt `d`, ta chỉ cần tối đa hoá tổng lợi nhuận. Khởi đầu tham lam: lấy `k` món lợi nhuận cao nhất. Đây là tổng lợi nhuận lớn nhất có thể, với một số loại `d0` nào đó.
- **Muốn tốt hơn thì phải tăng số loại**, vì tổng lợi nhuận không thể tăng nữa. Cách duy nhất tăng `d` thêm 1: đưa vào một món thuộc loại **chưa có**, và bỏ ra một món mà loại của nó **vẫn còn** món khác đại diện (gọi là món "trùng"). Bỏ món không trùng thì mất một loại, vô ích.
- **Tham lam hai phía:** món đưa vào nên là món lợi nhuận cao nhất của một loại mới (duyệt theo lợi nhuận giảm dần thì gặp nó đầu tiên); món bỏ ra nên là món trùng **rẻ nhất**. Vì ta ghi các món trùng theo thứ tự lợi nhuận giảm dần, món rẻ nhất luôn nằm trên đỉnh **ngăn xếp**.
- Sau mỗi lần đổi, tính lại độ thanh lịch và giữ giá trị lớn nhất. Hàm không đơn điệu (tổng lợi nhuận giảm, bình phương tăng), nên phải thử mọi bước chứ không dừng sớm khi giảm.

### Kiến thức cần có trước

- Sắp xếp theo khoá giảm dần.
- Tham lam có điều chỉnh: bắt đầu từ lời giải tốt nhất cho một thành phần rồi đổi dần để cải thiện thành phần kia.
- Ngăn xếp và tập hợp băm.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Sắp xếp theo lợi nhuận giảm dần"] --> B["Lấy k món đầu:<br/>món trùng loại đẩy vào ngăn xếp"]
    B --> C["best = tổng + d²"]
    C --> D{"Món tiếp theo"}
    D --> E{"Ngăn xếp rỗng?"}
    E -- "Có" --> R(["Dừng, trả về best"])
    E -- "Không" --> F{"Loại đã có?"}
    F -- "Có" --> D
    F -- "Không" --> G["tổng += lợi nhuận - pop()<br/>d += 1, cập nhật best"]
    G --> D
```

Ví dụ `[[3,1],[3,1],[2,2],[5,3]]`, `k = 3`:

```mermaid
flowchart LR
    S0["Sắp xếp: 5(loại 3), 3(1), 3(1), 2(2)"] --> S1["Lấy 3 món đầu: tổng 11, d = 2<br/>ngăn xếp = [3]"]
    S1 --> S2["11 + 4 = 15"]
    S2 --> S3["Món 2(loại 2) mới:<br/>11 + 2 - 3 = 10, d = 3"]
    S3 --> S4(["10 + 9 = 19 tốt hơn"])
```

### Các bước giải

1. Sắp xếp món theo lợi nhuận giảm dần.
2. Lấy `k` món đầu: cộng lợi nhuận, đánh dấu loại; nếu loại đã được đánh dấu, đẩy lợi nhuận vào ngăn xếp.
3. `best = tổng + d²`.
4. Duyệt các món còn lại: ngăn xếp rỗng thì dừng; loại đã có thì bỏ qua; ngược lại `tổng += lợi nhuận - pop()`, đánh dấu loại, cập nhật `best`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần quét O(n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Mục tiêu gồm hai thành phần xung đột thì thử cố định một thành phần, tối ưu thành phần kia, rồi đi dần qua mọi giá trị của thành phần thứ nhất.
- Ngăn xếp được đẩy theo thứ tự giảm dần chính là một hàng đợi ưu tiên "rẻ nhất trên đỉnh" miễn phí.
- Tổng có thể vượt 32 bit (lợi nhuận tới 1e9, k tới 1e5): dùng `long` trong C#.

### Bài nâng cao gợi ý

- [502. IPO](#p0502): tham lam chọn dự án lợi nhuận cao nhất trong số khả thi, dùng heap.
- [1383. Maximum Performance of a Team](#p1383): cố định một thành phần (hiệu suất nhỏ nhất), tối ưu thành phần còn lại bằng heap.
- [2542. Maximum Subsequence Score](17-sap-xep-heap-chia-de-tri.md#p2542): cùng khuôn "chọn k phần tử, tích của tổng và giá trị nhỏ nhất".
- [857. Minimum Cost to Hire K Workers](#p0857): sắp xếp theo tỉ lệ rồi duy trì k phần tử tốt nhất.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1338. Reduce Array Size to The Half](#p1338) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [3572. Maximize Y‑Sum by Picking a Triplet of Distinct X‑Values](01-mang-va-bang-bam.md#p3572) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)

---

## <a id="p2835"></a>2835. Minimum Operations to Form Subsequence With Target Sum

**Độ khó:** Khó · **Tag:** Array, Greedy, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-form-subsequence-with-target-sum/) · [Lời giải 4 ngôn ngữ](../../hard/2835-minimum-operations-to-form-subsequence-with-target-sum/)

### Bài toán hỏi gì

Mảng gồm các lũy thừa của 2. Mỗi thao tác chọn một phần tử lớn hơn 1, xóa nó và thêm vào hai bản sao bằng một nửa giá trị. Tìm số thao tác ít nhất để có một dãy con có tổng đúng bằng `target`, hoặc trả về −1 nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[], target: int) → int`

```text
nums = [1, 2, 8], target = 7
→ 1

nums = [1, 32, 1, 2], target = 12
→ 2

nums = [1, 32, 1], target = 35
→ -1
```

### Cách nghĩ

- **Ngây thơ:** tìm kiếm theo chiều rộng trên các trạng thái của mảng sau mỗi lần chia: bùng nổ trạng thái.
- **Quan sát 1:** phép chia **không đổi tổng**, và tổng của một dãy con không phụ thuộc thứ tự. Vậy mảng chỉ là một **túi** các lũy thừa của 2. Nếu tổng cả túi nhỏ hơn `target` thì không bao giờ được (−1); ngược lại luôn được (chia hết thành các số 1).
- **Quan sát 2:** `target` viết ở hệ nhị phân cho biết cần những "đồng xu" nào. Xét các bit từ **thấp lên cao**, vì một bit thấp chỉ có thể được tạo từ các đồng xu nhỏ hoặc từ việc chia một đồng lớn.
- Tại bit `i` (giá trị `2^i`):
  - nếu bit được bật và có sẵn đồng `2^i`, dùng nó, miễn phí;
  - nếu bit được bật mà không có, phải chia đồng **nhỏ nhất** `2^j` lớn hơn: tốn `j − i` thao tác và còn dư một đồng mỗi loại `2^i, ..., 2^(j−1)`. Chọn `j` nhỏ nhất vì tốn ít nhất, và đồng lớn hơn cũng không cho ra phần dư hữu ích hơn;
  - các đồng `2^i` còn thừa sau đó **gộp đôi** thành `2^(i+1)` khi xét bit cao hơn. Gộp không tốn thao tác vì ta không cần ghép thật, chỉ cần chọn cả hai vào dãy con.
- Nhờ gộp từ dưới lên, khi bit `i` thiếu đồng thì chắc chắn các đồng nhỏ hơn không thể bù, nên việc chia là bắt buộc.

### Kiến thức cần có trước

- Biểu diễn nhị phân và kiểm tra bit `(target >> i) & 1`.
- Đếm số mũ của lũy thừa 2 (`bit_length − 1`, `Log2`).
- Lập luận tham lam theo từng bit, như trong [330. Patching Array](#p0330).

### Ý tưởng và sơ đồ

Xử lý một bit:

```mermaid
flowchart TD
    B["Bit i"] --> S{"target có bit i?"}
    S -- "Không" --> C["cnt[i+1] += cnt[i] / 2"]
    S -- "Có" --> H{"cnt[i] > 0?"}
    H -- "Có" --> U["cnt[i] -= 1"] --> C
    H -- "Không" --> J["Tìm j nhỏ nhất > i có cnt[j] > 0"]
    J --> P["ops += j - i<br/>cnt[j] -= 1<br/>cnt[i+1..j-1] += 1, giữ 1 đồng dư ở i"]
    P --> C
    C --> N["Sang bit i + 1"]
```

Lần theo `nums = [1, 32, 1, 2]`, `target = 12` (nhị phân `1100`):

```mermaid
flowchart LR
    I0["bit 0 tắt<br/>hai đồng 1 gộp thành một đồng 2"] --> I1["bit 1 tắt<br/>hai đồng 2 gộp thành một đồng 4"]
    I1 --> I2["bit 2 bật<br/>dùng đồng 4"]
    I2 --> I3["bit 3 bật, không có 8<br/>chia 32 thành 16, 8, 8: +2"]
    I3 --> R(["ops = 2"])
```

### Các bước giải

1. Nếu tổng mảng nhỏ hơn `target`, trả về −1.
2. Đếm `cnt[i]` = số phần tử bằng `2^i`.
3. Với `i` từ 0 trở lên: xử lý bit `i` như sơ đồ, rồi cộng `cnt[i] / 2` vào `cnt[i+1]`.
4. Trả về tổng số thao tác.

### Độ phức tạp

- **Thời gian:** O(n + B²) với B ≈ 31 bit; phần chính là O(n) để đếm.
- **Bộ nhớ:** O(B).

### Sau bài này bạn nên biết

- Khi các giá trị là lũy thừa của 2, hãy nghĩ theo **hệ nhị phân**: đếm theo số mũ và xử lý từng bit.
- Thứ tự xử lý quan trọng: từ bit thấp lên cao, gộp phần dư đi lên, chỉ chia khi thật sự thiếu.
- Kiểm tra khả thi bằng tổng trước tiên giúp bảo đảm vòng tìm `j` luôn dừng.
- Tổng mảng có thể vượt 32-bit (tới khoảng 10^12), nên dùng `long` trong C#.

### Bài nâng cao gợi ý

- [330. Patching Array](#p0330): tham lam trên khoảng tổng tạo được, cùng tinh thần "gộp phần nhỏ để phủ phần lớn".
- [1798. Maximum Number of Consecutive Values You Can Make](#p1798): phủ các tổng liên tiếp bằng đồng xu đã sắp xếp.
- [2571. Minimum Operations to Reduce an Integer to 0](05-toan-va-bit.md#p2571): tham lam theo bit với các phép cộng/trừ lũy thừa 2.

### Bài liên quan (cùng tag)

- [861. Score After Flipping Matrix](#p0861) (Array, Bit Manipulation, Greedy)
- [1386. Cinema Seat Allocation](#p1386) (Array, Bit Manipulation, Greedy)
- [1558. Minimum Numbers of Function Calls to Make Target Array](05-toan-va-bit.md#p1558) (Array, Bit Manipulation, Greedy)
- [2680. Maximum OR](#p2680) (Array, Bit Manipulation, Greedy)
- [2708. Maximum Strength of a Group](#p2708) (Array, Bit Manipulation, Greedy)
- [2871. Split Array Into Maximum Number of Subarrays](05-toan-va-bit.md#p2871) (Array, Bit Manipulation, Greedy)

---

## <a id="p2842"></a>2842. Count K-Subsequences of a String With Maximum Beauty

**Độ khó:** Khó · **Tag:** Hash Table, Math, String, Greedy, Sorting, Combinatorics, Fermat's Little Theorem · [Đề bài trên LeetCode](https://leetcode.com/problems/count-k-subsequences-of-a-string-with-maximum-beauty/) · [Lời giải 4 ngôn ngữ](../../hard/2842-count-k-subsequences-of-a-string-with-maximum-beauty/)

### Bài toán hỏi gì

Chọn một dãy con độ dài `k` của chuỗi sao cho các ký tự được chọn đều khác nhau. "Độ đẹp" của dãy con là tổng, theo từng ký tự được chọn, số lần ký tự đó xuất hiện trong **cả chuỗi**. Đếm số dãy con (tính theo tập chỉ số) đạt độ đẹp lớn nhất, lấy modulo `10⁹ + 7`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countKSubsequencesWithMaxBeauty(s: string, k: int) → int`

```text
s = "bcca", k = 2
→ 4

s = "abbcd", k = 4
→ 2

s = "a", k = 1
→ 1
```

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi dãy con độ dài `k` có ký tự phân biệt. Số lượng bùng nổ tổ hợp, không thể.
- **Câu hỏi mở khóa:** độ đẹp phụ thuộc vào điều gì? Chỉ vào **tập chữ cái** được chọn, không phụ thuộc lấy lần xuất hiện nào của chữ đó. Vậy bài toán tách làm hai tầng:
  1. chọn tập `k` chữ cái nào để tổng tần suất lớn nhất;
  2. với mỗi tập tối ưu, có bao nhiêu cách chọn vị trí.
- **Tầng 1 là tham lam:** muốn tổng lớn nhất thì lấy `k` chữ có tần suất lớn nhất. Sắp tần suất giảm dần, gọi `x` là giá trị thứ `k`. Mọi chữ có tần suất **lớn hơn** `x` bắt buộc phải chọn. Chỉ có sự tự do ở các chữ có tần suất **đúng bằng** `x`: có `t` chữ như vậy, cần lấy `r` chữ trong số đó, chọn bất kỳ đều cho cùng tổng, nên có `C(t, r)` cách.
- **Tầng 2 là quy tắc nhân:** khi tập chữ đã cố định, mỗi chữ `c` lấy từ một trong `freq(c)` vị trí của nó, độc lập với nhau. Thứ tự trong dãy con tự được xác định bởi chỉ số.
- Gộp lại: `đáp án = (tích các tần suất > x) · C(t, r) · xʳ`. Nếu chuỗi có ít hơn `k` chữ khác nhau thì đáp án là 0 (lưu ý `k` có thể lớn hơn 26).

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 ô.
- Tổ hợp `C(n, r)`, quy tắc nhân.
- Lũy thừa nhanh theo modulo, như [50. Pow(x, n)](05-toan-va-bit.md#p0050). Vì `t ≤ 26`, `C(t, r)` tính chính xác bằng số nguyên, không cần nghịch đảo modulo.

### Ý tưởng và sơ đồ

Ví dụ `s = "aabbccdd"`, `k = 2`: cả bốn chữ đều có tần suất 2, nên `x = 2`, `t = 4`, `r = 2`:

```mermaid
flowchart TD
    F["Tần suất giảm dần: 2, 2, 2, 2<br/>k = 2, x = f[k-1] = 2"] --> A["Chữ có tần suất > x: không có<br/>tích = 1"]
    F --> T["Chữ có tần suất = x: t = 4<br/>cần r = 2"]
    T --> C["C(4, 2) = 6 cách chọn chữ"]
    C --> P["Mỗi chữ chọn 1 trong 2 vị trí: 2^2 = 4"]
    A --> R(["1 · 6 · 4 = 24"])
    P --> R
```

Sơ đồ quyết định cho một chữ cái theo tần suất của nó:

```mermaid
flowchart LR
    L["Chữ c, tần suất v"] --> Q{"So v với x"}
    Q -- "v > x" --> M["Bắt buộc chọn<br/>nhân đáp án với v"]
    Q -- "v = x" --> T["Ứng viên hòa<br/>góp vào t"]
    Q -- "v < x" --> S["Không bao giờ chọn"]
```

### Các bước giải

1. Đếm tần suất 26 chữ, giữ các giá trị dương, sắp giảm dần thành `f`.
2. Nếu `k > len(f)`, trả về 0.
3. `x = f[k-1]`; nhân dồn các `v > x` (theo modulo) và đếm chúng là `above`.
4. `t` = số giá trị bằng `x`, `r = k - above`.
5. Trả về `tích · C(t, r) · xʳ` theo modulo.

### Độ phức tạp

- **Thời gian:** O(n + 26 log 26), chủ yếu là đếm tần suất.
- **Bộ nhớ:** O(26).

### Sau bài này bạn nên biết

- Mẫu **"tối ưu rồi đếm"**: trước hết tìm cấu trúc của nghiệm tối ưu, rồi mới đếm số nghiệm đạt nó. Phần khó thường nằm ở các **phần tử hòa** tại ngưỡng.
- Tách bài toán thành **chọn loại** (tổ hợp) và **chọn bản sao** (quy tắc nhân).
- Cẩn thận `k` vượt số chữ khác nhau, và nhân theo modulo ở từng bước để tránh tràn (C#, JS dùng `long` hoặc `BigInt`).

### Bài nâng cao gợi ý

- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): tầng tham lam "lấy k phần tử có tần suất lớn nhất".
- [1922. Count Good Numbers](05-toan-va-bit.md#p1922): quy tắc nhân kết hợp lũy thừa nhanh theo modulo.
- [62. Unique Paths](10-quy-hoach-dong.md#p0062): luyện tổ hợp `C(n, r)` trong bài đếm.

### Bài liên quan (cùng tag)

- [1830. Minimum Number of Operations to Make String Sorted](05-toan-va-bit.md#p1830) (Combinatorics, Fermat's Little Theorem, Hash Table, Math, String)
- [2514. Count Anagrams](05-toan-va-bit.md#p2514) (Combinatorics, Fermat's Little Theorem, Hash Table, Math, String)
- [767. Reorganize String](#p0767) (Greedy, Hash Table, Sorting, String)
- [1520. Maximum Number of Non-Overlapping Substrings](04-xu-ly-chuoi.md#p1520) (Greedy, Hash Table, Sorting, String)
- [1647. Minimum Deletions to Make Character Frequencies Unique](#p1647) (Greedy, Hash Table, Sorting, String)
- [2597. The Number of Beautiful Subsets](10-quy-hoach-dong.md#p2597) (Combinatorics, Hash Table, Math, Sorting)

---

## <a id="p2895"></a>2895. Minimum Processing Time

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-processing-time/) · [Lời giải 4 ngôn ngữ](../../medium/2895-minimum-processing-time/)

### Bài toán hỏi gì

Có `n` bộ xử lý, mỗi bộ có 4 nhân và một thời điểm bắt đầu rảnh, cùng `4n` tác vụ với thời lượng cho trước. Mỗi nhân chạy đúng một tác vụ. Hãy phân công sao cho thời điểm tác vụ cuối cùng hoàn thành là sớm nhất, và trả về thời điểm đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minProcessingTime(processorTime: int[], tasks: int[]) → int`

```text
processorTime = [8, 10], tasks = [2, 2, 3, 1, 8, 7, 4, 5]
→ 16

processorTime = [10, 20], tasks = [2, 3, 1, 2, 5, 8, 4, 3]
→ 23

processorTime = [0], tasks = [1, 1, 1, 1]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia `4n` tác vụ thành các nhóm 4 rồi gán cho bộ xử lý: số cách là giai thừa, không khả thi.
- **Rút gọn mỗi bộ xử lý:** khi một bộ xử lý nhận 4 tác vụ, các nhân chạy song song, nên nó xong ở thời điểm `rảnh + tác vụ dài nhất`. Ba tác vụ còn lại "đi kèm miễn phí". Vậy chỉ có tác vụ dài nhất của mỗi nhóm là quan trọng.
- **Trực giác tham lam:** tác vụ dài nên đi với bộ xử lý rảnh sớm. Sắp bộ xử lý tăng dần theo thời điểm rảnh, tác vụ giảm dần theo thời lượng. Bộ xử lý sớm nhất nhận 4 tác vụ dài nhất, bộ kế tiếp nhận 4 tác vụ tiếp theo, v.v.
- **Vì sao đúng (lập luận hoán đổi):** giả sử bộ xử lý rảnh sớm `a` cầm tác vụ ngắn `s`, còn bộ rảnh muộn `b ≥ a` cầm tác vụ dài `l ≥ s`. Đổi chỗ chúng: thời điểm xong mới `a + l` và `b + s` đều không vượt `b + l`, giá trị lớn nhất cũ. Lặp lại việc hoán đổi đến khi khớp với cách tham lam mà kết quả không bao giờ tệ hơn.
- Sau khi sắp xếp, bộ xử lý thứ `i` nhận nhóm bắt đầu bằng `tasks[4i]`, chính là tác vụ dài nhất của nhóm. Đáp án là `max(processorTime[i] + tasks[4i])`.

### Kiến thức cần có trước

- Sắp xếp và ghép cặp tham lam "lớn với nhỏ".
- Lập luận hoán đổi (exchange argument) để chứng minh tham lam.

### Ý tưởng và sơ đồ

Ví dụ `processorTime = [8, 10]`, `tasks = [2, 2, 3, 1, 8, 7, 4, 5]`:

```mermaid
flowchart LR
    S["Bộ xử lý tăng dần: 8, 10<br/>Tác vụ giảm dần: 8 7 5 4 | 3 2 2 1"] --> P0["Rảnh lúc 8 nhận 8, 7, 5, 4<br/>xong lúc 8 + 8 = 16"]
    S --> P1["Rảnh lúc 10 nhận 3, 2, 2, 1<br/>xong lúc 10 + 3 = 13"]
    P0 --> R(["Đáp án max(16, 13) = 16"])
    P1 --> R
```

Bước hoán đổi trong chứng minh:

```mermaid
flowchart TD
    A["a rảnh sớm cầm s ngắn<br/>b rảnh muộn cầm l dài"] --> M["Max cũ ít nhất là b + l"]
    M --> B["Đổi: a cầm l, b cầm s"]
    B --> C["a + l và b + s<br/>đều không vượt b + l"]
    C --> D(["Max không tăng"])
```

### Các bước giải

1. Sắp `processorTime` tăng dần, `tasks` giảm dần.
2. Với mỗi `i`, tính `processorTime[i] + tasks[4i]`.
3. Trả về giá trị lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n log n) cho hai lần sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) thêm nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Khi một nhóm chỉ bị chi phối bởi **phần tử lớn nhất**, hãy gom các phần tử lớn vào cùng nhóm.
- Mẫu ghép "lớn nhất với sớm nhất" sau khi sắp xếp hai mảng ngược chiều nhau rất phổ biến trong bài lập lịch.
- Lập luận hoán đổi là cách nhanh nhất để tự thuyết phục một chiến lược tham lam là đúng.
- Tổng hai giá trị tới 10^9 có thể vượt `int`: C# cộng bằng `long`.

### Bài nâng cao gợi ý

- [1877. Minimize Maximum Pair Sum in Array](02-hai-con-tro.md#p1877): ghép cặp sau khi sắp xếp để giảm giá trị lớn nhất.
- [881. Boats to Save People](02-hai-con-tro.md#p0881): ghép nặng với nhẹ bằng hai con trỏ trên mảng đã sắp xếp.
- [1723. Find Minimum Time to Finish All Jobs](09-quay-lui.md#p1723): khi mỗi máy chạy tuần tự thay vì song song, tham lam không còn đủ, cần quay lui.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2918"></a>2918. Minimum Equal Sum of Two Arrays After Replacing Zeros

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros/) · [Lời giải 4 ngôn ngữ](../../medium/2918-minimum-equal-sum-of-two-arrays-after-replacing-zeros/)

### Bài toán hỏi gì

Có hai mảng số nguyên không âm, trong đó có thể có các số 0. Mỗi số 0 phải được thay bằng một số nguyên **dương** sao cho tổng hai mảng bằng nhau. Tìm tổng chung nhỏ nhất có thể, hoặc trả về `-1` nếu không làm được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSum(nums1: int[], nums2: int[]) → int`

```text
nums1 = [3, 2, 0, 1, 0], nums2 = [6, 5, 0]
→ 12

nums1 = [2, 0, 2, 0], nums2 = [1, 4]
→ -1

nums1 = [1, 2], nums2 = [3]
→ 3
```

### Cách nghĩ

- **Ngây thơ:** thử các cách điền số vào chỗ 0, không khả thi vì số lựa chọn là vô hạn.
- **Câu hỏi đúng:** thay vì nghĩ "điền số nào", hãy hỏi "**mỗi mảng có thể đạt được những tổng nào?**".
  - Mỗi số 0 ít nhất phải thành 1, nên tổng nhỏ nhất của một mảng là `sum + số_lượng_0`.
  - Nếu mảng có ít nhất một số 0, nó đạt được **mọi** tổng từ mức nhỏ nhất trở lên: dồn phần dư vào một ô 0 bất kỳ.
  - Nếu mảng không có số 0, tổng của nó **cố định**.
- Vậy mỗi mảng ứng với một tia `[low, +∞)` hoặc một điểm `{low}`. Bài toán thu về: tìm điểm nhỏ nhất thuộc cả hai tập. Ứng viên duy nhất là `max(low1, low2)`; nó hợp lệ trừ khi mảng có `low` nhỏ hơn lại không có số 0 để "lớn lên".
- Đây là kiểu tham lam rất gọn: không cần biết điền cụ thể thế nào, chỉ cần lý luận trên **tập giá trị đạt được**.

### Kiến thức cần có trước

- Tính tổng và đếm phần tử thỏa điều kiện.
- Tư duy "tập giá trị đạt được" và giao của hai khoảng.
- Cẩn thận tràn số: tổng có thể vượt `2^31` (C# dùng `long`).

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [3, 2, 0, 1, 0]`, `nums2 = [6, 5, 0]`: `low1 = 6 + 2 = 8`, `low2 = 11 + 1 = 12`. Cả hai mảng đều có 0, nên đáp án là 12.

```mermaid
flowchart TD
    A["low1 = sum1 + zeros1<br/>low2 = sum2 + zeros2"] --> Q1{"zeros1 = 0 và low1 < low2?"}
    Q1 -- "Có" --> F1(["-1: mảng 1 không tăng được"])
    Q1 -- "Không" --> Q2{"zeros2 = 0 và low2 < low1?"}
    Q2 -- "Có" --> F2(["-1: mảng 2 không tăng được"])
    Q2 -- "Không" --> OK(["max(low1, low2)"])
```

Hình dung tập tổng đạt được như các tia trên trục số:

```mermaid
flowchart LR
    M1["mảng 1 có 0:<br/>tia từ 8 trở lên"] --> I["giao hai tập:<br/>từ 12 trở lên"]
    M2["mảng 2 có 0:<br/>tia từ 12 trở lên"] --> I
    I --> R(["nhỏ nhất là 12"])
```

### Các bước giải

1. Với mỗi mảng, tính `low = tổng + số lượng số 0` và nhớ số lượng số 0.
2. Nếu một mảng không có số 0 và `low` của nó nhỏ hơn hẳn `low` của mảng kia, trả về `-1`.
3. Ngược lại trả về `max(low1, low2)`.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi mảng duyệt một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi các biến tự do có thể nhận vô số giá trị, hãy mô tả **tập kết quả đạt được** (thường là một khoảng) thay vì liệt kê cách chọn.
- Trường hợp "không có số 0" là điểm dễ sai nhất: mảng đó bị **khóa** tổng. Khi hai mảng đều không có 0, chỉ cần hai tổng bằng nhau; điều kiện trên đã xử lý đúng.
- Tổng có thể lên tới khoảng `10^11`, phải dùng số nguyên 64 bit.

### Bài nâng cao gợi ý

- [1775. Equal Sum Arrays With Minimum Number of Operations](#p1775): cũng cân bằng tổng hai mảng, nhưng đếm số thao tác tối thiểu bằng tham lam.
- [2333. Minimum Sum of Squared Difference](#p2333): tham lam trên phần chênh lệch giữa hai mảng, khó hơn.
- [2934. Minimum Operations to Maximize Last Elements in Arrays](#p2934): lý luận trên hai mảng song song với các trường hợp bất khả.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p2931"></a>2931. Maximum Spending After Buying Items

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-spending-after-buying-items/) · [Lời giải 4 ngôn ngữ](../../hard/2931-maximum-spending-after-buying-items/)

### Bài toán hỏi gì

Có nhiều cửa hàng, mỗi cửa hàng bày một hàng món đồ với giá không tăng từ trái sang phải. Mỗi ngày `d = 1, 2, ...` ta mua đúng một món, luôn là món **ngoài cùng bên phải** còn lại của một cửa hàng nào đó, và trả `giá · d`. Khi đã mua hết, tổng chi tiêu lớn nhất có thể là bao nhiêu?

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSpending(values: int[][]) → int`

```text
values = [[8, 5, 2], [6, 4, 1], [9, 7, 3]]
→ 285

values = [[10, 8, 6, 4, 2], [9, 7, 5, 3, 2]]
→ 386

values = [[5]]
→ 5
```

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự mua giữa các cửa hàng, số khả năng bùng nổ theo cấp số nhân.
- **Tạm quên ràng buộc cửa hàng.** Nếu được mua theo bất kỳ thứ tự nào, ta muốn món rẻ nhận hệ số ngày nhỏ và món đắt nhận hệ số ngày lớn. Đây là **bất đẳng thức sắp xếp lại**: ghép hai dãy cùng chiều tăng cho tổng tích lớn nhất. Lý luận hoán đổi: nếu một món đắt được mua trước một món rẻ hơn, đổi chỗ hai món làm tổng tăng (hoặc giữ nguyên).
- **Ràng buộc có cản trở không?** Mỗi hàng không tăng, nên món ngoài cùng bên phải luôn là món **rẻ nhất** còn lại của cửa hàng đó. Mua món rẻ nhất toàn cục tức là lấy đầu phải của một cửa hàng nào đó, hoàn toàn hợp lệ. Thứ tự lý tưởng vì thế luôn thực hiện được.
- Kết luận bất ngờ cho một bài Hard: chỉ cần **làm phẳng và sắp xếp** mọi giá, rồi nhân với số ngày. Dùng min-heap chứa đầu phải của các cửa hàng (giống trộn `m` dãy đã sắp xếp) cũng cho đúng thứ tự đó.

### Kiến thức cần có trước

- Sắp xếp và lý luận tham lam bằng hoán đổi (exchange argument).
- Trộn nhiều dãy đã sắp xếp bằng heap, như [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023).
- Số nguyên 64 bit cho tổng lớn.

### Ý tưởng và sơ đồ

Lập luận hoán đổi cho hai món có giá `x < y` mua ở ngày `p < q`:

```mermaid
flowchart LR
    A["mua y ngày p, x ngày q<br/>y·p + x·q"] -- "đổi chỗ" --> B["mua x ngày p, y ngày q<br/>x·p + y·q"]
    B --> C["chênh lệch = (y - x)(q - p) ≥ 0<br/>đổi chỗ không bao giờ thiệt"]
```

Ví dụ `[[8,5,2],[6,4,1],[9,7,3]]`: các cửa hàng nhả món từ phải sang trái, mỗi lần luôn có một đầu phải là món rẻ nhất còn lại.

```mermaid
flowchart TD
    S["làm phẳng: 8 5 2 6 4 1 9 7 3"] --> SO["sắp xếp: 1 2 3 4 5 6 7 8 9"]
    SO --> M["nhân với ngày 1..9"]
    M --> R(["1·1 + 2·2 + ... + 9·9 = 285"])
```

### Các bước giải

1. Gom mọi giá của mọi cửa hàng vào một mảng.
2. Sắp xếp tăng dần.
3. Cộng `giá[i] · (i + 1)` cho mọi `i`, dùng số nguyên 64 bit.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(N log N) với `N = m · n` món, do sắp xếp.
- **Bộ nhớ:** O(N) cho mảng phẳng.

### Sau bài này bạn nên biết

- Bài toán "giá trị nhân với thời điểm" gần như luôn giải bằng sắp xếp cùng chiều (hoặc ngược chiều nếu muốn tối thiểu).
- Trước khi lo về ràng buộc thứ tự, hãy tìm **lời giải lý tưởng khi bỏ ràng buộc**, rồi kiểm tra xem ràng buộc có thực sự ngăn cản nó không. Ở đây ràng buộc trùng khớp với thứ tự lý tưởng.
- Tổng có thể vượt `2^53` với dữ liệu lớn nhất; C# dùng `long` là chính xác, còn JavaScript với `number` có thể mất độ chính xác ở cực biên.
- Nếu đề hỏi tổng **nhỏ nhất**, đổi chiều: mua món đắt trước, nhưng khi đó ràng buộc lấy đầu phải lại cản trở, và bài trở nên khác hẳn.

### Bài nâng cao gợi ý

- [1402. Reducing Dishes](#p1402): tổng "giá trị nhân thời điểm", sắp xếp rồi chọn tiền tố tối ưu.
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn `k` danh sách đã sắp xếp bằng heap, cách lấy thứ tự tăng dần mà không cần làm phẳng.
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): heap trên các hàng đã sắp xếp của ma trận.

### Bài liên quan (cùng tag)

- [3462. Maximum Sum With at Most K Elements](#p3462) (Array, Greedy, Heap (Priority Queue), Matrix, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Matrix, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p2934"></a>2934. Minimum Operations to Maximize Last Elements in Arrays

**Độ khó:** Trung bình · **Tag:** Array, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/) · [Lời giải 4 ngôn ngữ](../../medium/2934-minimum-operations-to-maximize-last-elements-in-arrays/)

### Bài toán hỏi gì

Có hai mảng cùng độ dài. Mỗi thao tác chọn một chỉ số `i` và đổi chỗ `nums1[i]` với `nums2[i]`. Tìm số thao tác ít nhất để phần tử cuối của **mỗi** mảng là giá trị lớn nhất của mảng đó, hoặc trả về `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums1: int[], nums2: int[]) → int`

```text
nums1 = [1, 2, 7], nums2 = [4, 5, 3]
→ 1

nums1 = [2, 3, 4, 5, 9], nums2 = [8, 8, 4, 4, 4]
→ 2

nums1 = [1, 5, 4], nums2 = [2, 5, 3]
→ -1
```

### Cách nghĩ

- **Ngây thơ:** mỗi chỉ số có hai trạng thái (đổi hoặc không), thử mọi tổ hợp là 2ⁿ. Không khả thi.
- **Quan sát 1:** đổi hai lần ở cùng chỉ số thì như không đổi, nên mỗi chỉ số chỉ là "đổi" hoặc "giữ".
- **Quan sát 2:** cặp cuối cùng quyết định **ngưỡng** cho mọi chỉ số khác. Nếu biết trước giá trị cuối `a` của `nums1` và `b` của `nums2`, thì mỗi chỉ số `i < n-1` trở nên **độc lập**: giữ nếu `nums1[i] ≤ a` và `nums2[i] ≤ b`; nếu không, đổi nếu `nums2[i] ≤ a` và `nums1[i] ≤ b` (tốn 1); nếu cả hai cách đều hỏng thì vô nghiệm.
- Ngưỡng chỉ có **hai khả năng**: giữ cặp cuối (`a = nums1[n-1]`, `b = nums2[n-1]`) hoặc đổi cặp cuối (tốn 1, ngưỡng hoán vị). Liệt kê cả hai, lấy cái rẻ hơn. Đây là kỹ thuật "liệt kê phần quyết định, tham lam phần còn lại".
- **Chi tiết đẹp:** hai trường hợp khả thi cùng lúc hoặc vô nghiệm cùng lúc, vì điều kiện "giữ" của trường hợp này chính là điều kiện "đổi" của trường hợp kia.

### Kiến thức cần có trước

- Liệt kê (enumeration) một số ít lựa chọn then chốt.
- Tham lam khi các phần tử độc lập với nhau.

### Ý tưởng và sơ đồ

Liệt kê hai lựa chọn cho cặp cuối:

```mermaid
flowchart TD
    S["Cặp cuối (nums1[n-1], nums2[n-1])"] --> K["Giữ: a = nums1[n-1], b = nums2[n-1]<br/>chi phí 0"]
    S --> W["Đổi: a = nums2[n-1], b = nums1[n-1]<br/>chi phí 1"]
    K --> C1["count(a, b)"]
    W --> C2["count(a, b) + 1"]
    C1 --> M(["Lấy nhỏ nhất, hoặc -1"])
    C2 --> M
```

Hàm `count(a, b)` xét từng chỉ số:

```mermaid
flowchart TD
    X["Chỉ số i: x = nums1[i], y = nums2[i]"] --> Q1{"x ≤ a và y ≤ b ?"}
    Q1 -- "Có" --> G["Giữ nguyên"]
    Q1 -- "Không" --> Q2{"y ≤ a và x ≤ b ?"}
    Q2 -- "Có" --> D["Đổi, ops + 1"]
    Q2 -- "Không" --> F(["Vô nghiệm: -1"])
```

Ví dụ `nums1 = [1, 2, 7]`, `nums2 = [4, 5, 3]`: giữ cặp cuối thì `a = 7, b = 3`; chỉ số 0 có `y = 4 > 3` nên phải đổi, chỉ số 1 có `y = 5 > 3` cũng phải đổi: tốn 2. Đổi cặp cuối thì `a = 3, b = 7`: cả hai chỉ số đầu đều giữ được, tổng chi phí 1. Đáp án 1.

### Các bước giải

1. Viết `count(a, b)` như sơ đồ, trả về số lần đổi hoặc `-1`.
2. `keep = count(nums1[n-1], nums2[n-1])`, `swap = count(nums2[n-1], nums1[n-1])`.
3. Nếu `keep = -1` trả về `-1`; ngược lại trả về `min(keep, swap + 1)`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một vài phần tử "điều khiển" toàn bộ ràng buộc, hãy **liệt kê** trạng thái của chúng; phần còn lại thường tách rời và giải tham lam được.
- Nhớ cộng chi phí của chính lựa chọn được liệt kê (ở đây là `+1` khi đổi cặp cuối).
- Tìm tính đối xứng giữa các trường hợp để rút gọn kiểm tra.

### Bài nâng cao gợi ý

- [801. Minimum Swaps To Make Sequences Increasing](10-quy-hoach-dong.md#p0801): cũng đổi chỗ theo chỉ số giữa hai mảng, nhưng các chỉ số phụ thuộc nhau nên cần quy hoạch động hai trạng thái.
- [1007. Minimum Domino Rotations For Equal Row](01-mang-va-bang-bam.md#p1007): liệt kê vài giá trị đích rồi đếm số lần lật, cùng tinh thần.

### Bài liên quan (cùng tag)

- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Enumeration)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Array, Enumeration)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Array, Enumeration)
- [1534. Count Good Triplets](05-toan-va-bit.md#p1534) (Array, Enumeration)
- [1566. Detect Pattern of Length M Repeated K or More Times](03-cua-so-truot.md#p1566) (Array, Enumeration)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Enumeration)

---

## <a id="p2943"></a>2943. Maximize Area of Square Hole in Grid

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/) · [Lời giải 4 ngôn ngữ](../../medium/2943-maximize-area-of-square-hole-in-grid/)

### Bài toán hỏi gì

Một lưới ô vuông đơn vị được tạo bởi các thanh ngang và thanh dọc. Một số thanh được liệt kê là có thể gỡ bỏ (gỡ tập con tùy ý), các thanh còn lại giữ nguyên. Tìm diện tích lỗ hình vuông lớn nhất có thể tạo ra.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximizeSquareHoleArea(n: int, m: int, hBars: int[], vBars: int[]) → int`

```text
n = 2, m = 1, hBars = [2, 3], vBars = [2]
→ 4

n = 1, m = 1, hBars = [2], vBars = [2]
→ 4

n = 2, m = 3, hBars = [2, 3], vBars = [2, 4]
→ 4
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con thanh để gỡ: 2^(số thanh). Không khả thi, và cũng không cần.
- **Tách hai chiều:** một lỗ hình chữ nhật có chiều cao do các thanh ngang quyết định và chiều rộng do các thanh dọc quyết định, hai chiều **độc lập**. Hình vuông lớn nhất có cạnh bằng chiều nhỏ hơn trong hai "khe rộng nhất".
- **Khe rộng nhất trong một chiều:** gỡ `k` thanh **liền nhau** (chỉ số liên tiếp) gộp `k + 1` ô đơn vị thành một khe. Gỡ các thanh không liền nhau chỉ tạo ra những khe riêng rẽ, không cộng dồn được. Vậy khe rộng nhất là `1 +` độ dài đoạn số liên tiếp dài nhất trong danh sách thanh có thể gỡ.
- **Tìm đoạn liên tiếp dài nhất:** sắp xếp rồi đếm chuỗi `b[i] = b[i-1] + 1`. (Có thể dùng tập hợp như [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128) để đạt O(n), nhưng danh sách ngắn nên sắp xếp là đủ.)
- Lưu ý `n`, `m` không cần dùng: chúng chỉ cho biết phạm vi chỉ số hợp lệ của thanh.

### Kiến thức cần có trước

- Sắp xếp và đếm đoạn liên tiếp.
- Tư duy tách bài toán hai chiều thành hai bài một chiều.

### Ý tưởng và sơ đồ

Toàn bộ lời giải:

```mermaid
flowchart LR
    H["hBars"] --> SH["Sắp xếp<br/>đoạn liên tiếp dài nhất Lh"]
    V["vBars"] --> SV["Sắp xếp<br/>đoạn liên tiếp dài nhất Lv"]
    SH --> M["side = min(Lh, Lv) + 1"]
    SV --> M
    M --> R(["Diện tích side * side"])
```

Vì sao gỡ thanh liền nhau mới mở rộng khe: với thanh ngang `2, 3` bị gỡ, các ô giữa thanh 1-2, 2-3, 3-4 nhập thành một khe cao 3.

```mermaid
flowchart TD
    A["Thanh 1 (giữ)"] --> B["Thanh 2 (gỡ)"]
    B --> C["Thanh 3 (gỡ)"]
    C --> D["Thanh 4 (giữ)"]
    D --> R(["Khe giữa thanh 1 và 4: cao 3 = 2 + 1"])
```

Ví dụ `hBars = [2, 3]`, `vBars = [2]`: `Lh = 2`, `Lv = 1`, cạnh `min(2, 1) + 1 = 2`, diện tích 4.

### Các bước giải

1. Sắp `hBars`, tìm độ dài `Lh` của đoạn số liên tiếp dài nhất.
2. Làm tương tự với `vBars` được `Lv`.
3. `side = min(Lh, Lv) + 1`, trả về `side²`.

### Độ phức tạp

- **Thời gian:** O(h log h + v log v) do sắp xếp.
- **Bộ nhớ:** O(h + v) cho bản sao đã sắp.

### Sau bài này bạn nên biết

- Bài hình học trên lưới thường tách được theo từng trục; hãy tìm sự độc lập đó trước.
- "Gỡ `k` vách liền nhau tạo khe `k + 1`" là mẫu đếm hay gặp, dễ sai lệch một đơn vị.
- Hình vuông bị giới hạn bởi chiều **nhỏ hơn**: lấy `min` rồi mới bình phương.

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): tìm đoạn số liên tiếp dài nhất trong O(n) bằng tập hợp.
- [1465. Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts](#p1465): cũng tách hai trục, lấy khe lớn nhất mỗi chiều rồi nhân.
- [2975. Maximum Square Area by Removing Fences From a Field](01-mang-va-bang-bam.md#p2975): bản khó hơn, khe có thể giữa hai hàng rào bất kỳ, cần so khớp tập độ dài hai chiều.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p2952"></a>2952. Minimum Number of Coins to be Added

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-coins-to-be-added/) · [Lời giải 4 ngôn ngữ](../../medium/2952-minimum-number-of-coins-to-be-added/)

### Bài toán hỏi gì

Có một túi đồng xu với mệnh giá cho trước. Cần thêm ít đồng xu mới nhất (mệnh giá tùy chọn) để mọi số tiền từ 1 đến `target` đều trả được bằng một tập con các đồng xu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumAddedCoins(coins: int[], target: int) → int`

```text
coins = [1, 4, 10], target = 19
→ 2

coins = [1, 4, 10, 5, 7, 19], target = 19
→ 1

coins = [1, 1, 1], target = 20
→ 3
```

### Cách nghĩ

- **Ngây thơ:** theo dõi tập các tổng tạo được (như bài cái túi) rồi thử thêm xu. Tập tổng có thể lên tới `target` phần tử và cách chọn xu thêm thì bùng nổ, không khả thi.
- **Quan sát then chốt:** thay vì nhớ cả tập tổng, chỉ cần nhớ một con số `reach` với ý nghĩa "mọi số từ 1 đến `reach` đều trả được". Đây là bất biến mạnh: tập tổng ta quan tâm luôn là một **đoạn liên tục** `[1, reach]`.
- **Thêm một đồng xu `c`:** nếu `c ≤ reach + 1` thì các tổng mới `c, c+1, ..., reach + c` nối liền với đoạn cũ, nên `reach` tăng thành `reach + c`. Nếu `c > reach + 1` thì số `reach + 1` bị **thủng**: không xu nào lớn hơn giúp được, và các xu nhỏ hơn đã dùng hết.
- **Khi bị thủng phải thêm xu gì?** Xu thêm vào phải ≤ `reach + 1` (nếu không vẫn thủng). Trong các lựa chọn đó, xu `reach + 1` mở rộng đoạn xa nhất, thành `[1, 2·reach + 1]`. Đó là lựa chọn tham lam tối ưu.
- Vì phải dùng xu theo thứ tự tăng dần, ta **sắp xếp** trước. Đây chính là bài [330. Patching Array](#p0330) mặc áo khác.

### Kiến thức cần có trước

- Thuật toán tham lam và lập luận "đổi chỗ" (exchange argument).
- Sắp xếp mảng.
- Ý tưởng bất biến của vòng lặp: một đại lượng luôn mô tả đúng trạng thái.

### Ý tưởng và sơ đồ

Lần theo `coins = [1, 4, 10]`, `target = 19`:

```mermaid
flowchart TD
    S["reach = 0"] --> A["Xu 1 ≤ 1: reach = 1"]
    A --> B["Xu 4 > 2: thủng ở 2<br/>thêm xu 2, reach = 3"]
    B --> C["Xu 4 ≤ 4: reach = 7"]
    C --> D["Xu 10 ≤ 8: reach = 17"]
    D --> E["Hết xu, 17 < 19: thủng ở 18<br/>thêm xu 18, reach = 35"]
    E --> R(["Đã thêm 2 xu"])
```

Quyết định ở mỗi bước:

```mermaid
flowchart TD
    Q{"reach ≥ target?"} -- "Có" --> X(["Trả về số xu đã thêm"])
    Q -- "Không" --> C{"Xu kế tiếp ≤ reach + 1?"}
    C -- "Có" --> U["Dùng xu đó<br/>reach += xu"] --> Q
    C -- "Không hoặc hết xu" --> P["Thêm xu reach + 1<br/>reach = 2·reach + 1"] --> Q
```

### Các bước giải

1. Sắp xếp `coins` tăng dần; `reach = 0`, `added = 0`, `i = 0`.
2. Trong khi `reach < target`: nếu `coins[i] ≤ reach + 1` thì `reach += coins[i]` và tăng `i`; ngược lại thêm xu `reach + 1`, tức `reach = 2·reach + 1` và tăng `added`.
3. Trả về `added`.

### Độ phức tạp

- **Thời gian:** O(n log n + log target): sắp xếp, rồi mỗi bước hoặc dùng một xu, hoặc nhân đôi `reach`.
- **Bộ nhớ:** O(1) ngoài việc sắp xếp.

### Sau bài này bạn nên biết

- Mẫu "đoạn tổng liên tục `[1, reach]`" giải gọn nhiều bài về tổng tập con khi giá trị dương.
- Khi bị thủng, xu tốt nhất luôn là `reach + 1`; số xu cần thêm chỉ cỡ log(target).
- Ở C# hay Java, `2·reach + 1` có thể vượt `int`; dùng `long` cho an toàn.

### Bài nâng cao gợi ý

- [330. Patching Array](#p0330): đúng mô hình này, với mảng đã sắp xếp và `n` lớn tới 2^31.
- [1798. Maximum Number of Consecutive Values You Can Make](#p1798): chỉ dùng bất biến `reach`, không được thêm xu.
- [45. Jump Game II](#p0045): tham lam mở rộng "tầm với" xa nhất, cùng tinh thần.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2966"></a>2966. Divide Array Into Arrays With Max Difference

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/) · [Lời giải 4 ngôn ngữ](../../medium/2966-divide-array-into-arrays-with-max-difference/)

### Bài toán hỏi gì

Chia một mảng có độ dài chia hết cho 3 thành các nhóm 3 phần tử sao cho trong mỗi nhóm, phần tử lớn nhất trừ nhỏ nhất không vượt quá `k`. Trả về một cách chia bất kỳ, hoặc danh sách rỗng nếu không chia được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `divideArray(nums: int[], k: int) → int[][]`

```text
nums = [1, 3, 4, 8, 7, 9, 3, 5, 1], k = 2
→ [[1, 1, 3], [3, 4, 5], [7, 8, 9]]

nums = [2, 4, 2, 2, 5, 2], k = 2
→ []

nums = [4, 2, 9, 8, 2, 12, 7, 12, 10, 5, 8, 5, 5, 7, 9, 2, 5, 11]
k = 14
→ [[2, 2, 2], [4, 5, 5], [5, 5, 7], [7, 8, 8], [9, 9, 10], [11, 12, 12]]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia thành bộ ba, số cách tăng theo giai thừa: không khả thi.
- **Đặt câu hỏi về phần tử khó nhất:** sau khi sắp xếp, phần tử **nhỏ nhất** bắt buộc phải nằm trong một nhóm nào đó cùng hai phần tử khác. Nhóm "hẹp nhất" có thể chứa nó là nhóm với **hai phần tử nhỏ kế tiếp**. Nếu nhóm hẹp nhất này đã vượt `k` thì không cách chia nào cứu được: trả về rỗng ngay.
- **Vì sao cắt bộ ba liên tiếp không bao giờ "phí" (lập luận chuồng bồ câu):** giả sử khối thứ t của mảng đã sắp xếp hỏng, tức `s[3t+2] - s[3t] > k`. Xét 3t + 1 phần tử nhỏ nhất `s[0..3t]`: chúng không thể nằm gọn trong t nhóm, nên chiếm ít nhất t + 1 nhóm, tức ít nhất 3t + 3 chỗ. Còn dư ít nhất 2 chỗ cho các phần tử khác, mà chỉ một chỗ có thể là `s[3t+1]`; chỗ còn lại phải là một phần tử từ vị trí 3t + 2 trở đi, nằm chung nhóm với một phần tử từ vị trí ≤ 3t. Nhóm đó rộng ít nhất `s[3t+2] - s[3t] > k`: mọi cách chia đều hỏng.
- Vậy: cách chia hợp lệ tồn tại **khi và chỉ khi** mọi bộ ba liên tiếp của mảng đã sắp xếp có độ rộng ≤ `k`.
- Đây là mẫu "**sắp xếp rồi tham lam theo khối**": sau khi sắp xếp, các phần tử gần nhau về giá trị nằm gần nhau về vị trí.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Lập luận tham lam và nguyên lý **chuồng bồ câu** để chứng minh không có cách nào tốt hơn.
- Bài gần: [1984. Minimum Difference Between Highest and Lowest of K Scores](03-cua-so-truot.md#p1984) (sắp xếp để các phần tử gần nhau nằm liền kề).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 3, 4, 8, 7, 9, 3, 5, 1]`, `k = 2`. Sắp xếp được `[1, 1, 3, 3, 4, 5, 7, 8, 9]`, cắt thành ba khối:

```mermaid
flowchart LR
    S["Đã sắp xếp:<br/>1 1 3 | 3 4 5 | 7 8 9"] --> G1["Khối 1: 1, 1, 3<br/>độ rộng 2 ≤ 2"]
    G1 --> G2["Khối 2: 3, 4, 5<br/>độ rộng 2 ≤ 2"]
    G2 --> G3["Khối 3: 7, 8, 9<br/>độ rộng 2 ≤ 2"]
    G3 --> R(["Trả về ba khối"])
```

Khi một khối vượt `k`, dừng ngay vì không cách nào khác tốt hơn:

```mermaid
flowchart TD
    A["Sắp xếp nums"] --> B["i = 0"]
    B --> Q{"sorted[i+2] - sorted[i] ≤ k?"}
    Q -- "Không" --> E(["Trả về danh sách rỗng"])
    Q -- "Có" --> C["Thêm khối sorted[i..i+2]"]
    C --> D{"i + 3 còn trong mảng?"}
    D -- "Có" --> I["i = i + 3"] --> Q
    D -- "Không" --> R(["Trả về các khối"])
```

Ví dụ `[2, 4, 2, 2, 5, 2]`, `k = 2`: sắp xếp thành `2 2 2 | 2 4 5`, khối thứ hai rộng 3 > 2, nên không chia được. Thật vậy, phần tử 5 cần hai bạn cùng nhóm trong `[3, 5]`, nhưng chỉ có mỗi số 4.

### Các bước giải

1. Sắp xếp một bản sao của `nums`.
2. Với `i = 0, 3, 6, ...`: nếu `sorted[i + 2] - sorted[i] > k` thì trả về `[]`.
3. Ngược lại thêm `[sorted[i], sorted[i + 1], sorted[i + 2]]` vào kết quả.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần cắt khối O(n).
- **Bộ nhớ:** O(n) cho bản sao và kết quả.

### Sau bài này bạn nên biết

- Bài "chia thành nhóm sao cho mỗi nhóm đủ chặt" thường mở khóa bằng **sắp xếp**: phần tử gần nhau về giá trị nên ở cùng nhóm.
- Hãy nghĩ về phần tử **cực trị** (nhỏ nhất) trước: nó có ít lựa chọn nhất, nên quyết định cho nó dễ chứng minh.
- Đề chấp nhận nhiều đáp án; thứ tự nhóm và thứ tự trong nhóm đều tự do.
- Sắp xếp bản sao nếu không muốn sửa mảng đầu vào; trong JS nhớ truyền hàm so sánh số `(a, b) => a - b`.

### Bài nâng cao gợi ý

- [846. Hand of Straights](#p0846): chia thành các nhóm số liên tiếp, cũng bắt đầu từ phần tử nhỏ nhất.
- [1296. Divide Array in Sets of K Consecutive Numbers](#p1296): bản tổng quát của bài trên với nhóm k phần tử.
- [561. Array Partition](05-toan-va-bit.md#p0561): sắp xếp rồi ghép cặp liền kề, cùng lập luận hoán đổi.
- [1984. Minimum Difference Between Highest and Lowest of K Scores](03-cua-so-truot.md#p1984): sau khi sắp xếp, nhóm k phần tử chặt nhất là một đoạn liên tiếp.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p2971"></a>2971. Find Polygon With the Largest Perimeter

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Prefix Sum, Polygons · [Đề bài trên LeetCode](https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/) · [Lời giải 4 ngôn ngữ](../../medium/2971-find-polygon-with-the-largest-perimeter/)

### Bài toán hỏi gì

Từ các độ dài cho trước, chọn ít nhất ba cạnh để tạo thành một đa giác (cạnh dài nhất phải ngắn hơn tổng các cạnh còn lại) sao cho chu vi lớn nhất. Không tạo được thì trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestPerimeter(nums: int[]) → int`

```text
nums = [5, 5, 5]
→ 15

nums = [1, 12, 1, 2, 5, 50, 3]
→ 12

nums = [5, 5, 50]
→ -1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con có ít nhất ba phần tử: 2^n tập, không khả thi.
- **Câu hỏi đúng:** điều kiện đa giác chỉ liên quan đến **cạnh dài nhất** so với tổng phần còn lại. Vậy hãy cố định cạnh dài nhất là `nums[i]` (sau khi sắp xếp) và hỏi: nên chọn thêm những cạnh nào?
- **Quan sát tham lam:** thêm bất kỳ cạnh ngắn hơn nào cũng chỉ có lợi: chu vi tăng, và "tổng các cạnh còn lại" cũng tăng nên điều kiện càng dễ thỏa. Do đó với cạnh lớn nhất `nums[i]`, lựa chọn tốt nhất là lấy **toàn bộ** `nums[0..i]`.
- Điều kiện trở thành `prefix(i) > nums[i]`, với `prefix(i)` là tổng các phần tử đứng trước `i`. Một tổng tiền tố chạy là đủ.
- Duyệt `i` tăng dần, chỉ số `i` hợp lệ **lớn nhất** cho chu vi lớn nhất, vì tập của nó chứa trọn tập của mọi `i` nhỏ hơn.

### Kiến thức cần có trước

- Sắp xếp và tổng tiền tố.
- Bất đẳng thức đa giác: cạnh lớn nhất nhỏ hơn tổng các cạnh khác.
- Lập luận tham lam "thêm vào không bao giờ thiệt".

### Ý tưởng và sơ đồ

Với `nums = [4, 1, 30, 2, 3, 6]`, sắp xếp thành `[1, 2, 3, 4, 6, 30]`:

```mermaid
flowchart TD
    A["i=2 (3): tổng trước = 3, 3 > 3? không"] --> B["i=3 (4): tổng trước = 6 > 4<br/>chu vi 10"]
    B --> C["i=4 (6): tổng trước = 10 > 6<br/>chu vi 16"]
    C --> D["i=5 (30): tổng trước = 16 > 30? không"]
    D --> R(["Đáp án 16"])
```

Lập luận tham lam:

```mermaid
flowchart LR
    F["Cố định cạnh lớn nhất nums[i]"] --> G["Lấy mọi cạnh nhỏ hơn<br/>(chỉ có lợi)"]
    G --> H{"prefix(i) > nums[i]?"}
    H -- "Có" --> P["Ứng viên: prefix(i) + nums[i]"]
    H -- "Không" --> N["Cạnh này không làm cạnh lớn nhất được"]
```

### Các bước giải

1. Sắp xếp tăng dần.
2. Giữ `prefix` là tổng các phần tử đứng trước vị trí hiện tại.
3. Với mỗi `i ≥ 2`, nếu `prefix > nums[i]` thì ghi nhận `prefix + nums[i]`.
4. Cộng `nums[i]` vào `prefix`, đi tiếp. Trả về giá trị ghi nhận cuối cùng, hoặc -1.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, O(n) cho lượt duyệt.
- **Bộ nhớ:** O(1) ngoài việc sắp xếp.

### Sau bài này bạn nên biết

- Khi điều kiện chỉ liên quan đến phần tử lớn nhất, hãy **cố định phần tử lớn nhất** và tối ưu phần còn lại.
- Tham lam "lấy hết những gì nhỏ hơn" đúng khi việc thêm phần tử luôn có lợi cho cả mục tiêu lẫn ràng buộc.
- Tổng có thể vượt 32 bit (10^5 phần tử, mỗi phần tử tới 10^9): dùng kiểu 64 bit.
- Điều kiện là bất đẳng thức **nghiêm ngặt**: bằng nhau thì không thành đa giác.

### Bài nâng cao gợi ý

- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976): chỉ ba cạnh, xét các bộ ba liên tiếp sau khi sắp xếp.
- [611. Valid Triangle Number](02-hai-con-tro.md#p0611): đếm số bộ ba tạo được tam giác bằng hai con trỏ.
- [1798. Maximum Number of Consecutive Values You Can Make](#p1798): cùng mẫu sắp xếp rồi so phần tử với tổng tiền tố.

### Bài liên quan (cùng tag)

- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Array, Greedy, Polygons, Sorting)
- [1589. Maximum Sum Obtained of Any Permutation](18-mang-cong-don-va-cay-fenwick.md#p1589) (Array, Greedy, Prefix Sum, Sorting)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Greedy, Prefix Sum, Sorting)
- [2171. Removing Minimum Number of Magic Beans](#p2171) (Array, Greedy, Prefix Sum, Sorting)
- [2234. Maximum Total Beauty of the Gardens](#p2234) (Array, Greedy, Prefix Sum, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Greedy, Prefix Sum, Sorting)

---

## <a id="p3066"></a>3066. Minimum Operations to Exceed Threshold Value II

**Độ khó:** Trung bình · **Tag:** Array, Heap (Priority Queue), Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3066-minimum-operations-to-exceed-threshold-value-ii/)

### Bài toán hỏi gì

Mỗi thao tác lấy hai số nhỏ nhất `x ≤ y` ra khỏi mảng và bỏ vào số `2x + y`. Đếm số thao tác cho tới khi mọi số đều không nhỏ hơn `k` (đề bảo đảm luôn làm được).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[], k: int) → int`

```text
nums = [2, 11, 10, 1, 3], k = 10
→ 2

nums = [1, 1, 2, 4, 9], k = 20
→ 4

nums = [1000000000, 1000000000], k = 1000000000
→ 0
```

### Cách nghĩ

- **Khác với phiên bản I:** ở bản I chỉ cần đếm; ở đây phần tử mới sinh ra có thể vẫn nhỏ hơn `k` và tham gia các thao tác sau, nên không có công thức đóng đơn giản. Ta phải **mô phỏng**.
- **Mô phỏng bằng cách sắp xếp lại mỗi lần** tốn O(n log n) cho mỗi thao tác, tổng O(n² log n): quá chậm với n tới 2 · 10^5.
- **Câu hỏi then chốt:** ta cần cấu trúc nào? Liên tục lấy ra phần tử nhỏ nhất và chèn phần tử mới ⇒ **min-heap**, mỗi thao tác O(log n).
- **Điều kiện dừng:** phần tử nhỏ nhất (đỉnh heap) ≥ `k`. Mỗi thao tác giảm kích thước đi 1 nên tối đa n - 1 thao tác.
- **Tràn số:** `2x + y` có thể tới khoảng 3 · 10^9, vượt `int` 32 bit; C# dùng `long`. JavaScript số thực vẫn chính xác ở mức này.

### Kiến thức cần có trước

- Hàng đợi ưu tiên: `heapq` (Python), `PriorityQueue` (C#); JS/TS phải tự viết heap nhị phân.
- Bài [3065. Minimum Operations to Exceed Threshold Value I](01-mang-va-bang-bam.md#p3065) để thấy khi nào đếm là đủ và khi nào phải mô phỏng.

### Ý tưởng và sơ đồ

Với `nums = [2, 11, 10, 1, 3]`, `k = 10`:

```mermaid
flowchart LR
    H0["heap: 1, 2, 3, 10, 11"] -- "lấy 1, 2 → 4" --> H1["heap: 3, 4, 10, 11"]
    H1 -- "lấy 3, 4 → 10" --> H2["heap: 10, 10, 11"]
    H2 --> R(["min = 10 ≥ k: 2 thao tác"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    A["Đưa mọi số vào min-heap"] --> Q{"Đỉnh heap nhỏ hơn k?"}
    Q -- "Có" --> P["x = pop, y = pop<br/>push 2x + y, ops += 1"]
    P --> Q
    Q -- "Không" --> R(["Trả về ops"])
```

### Các bước giải

1. Đưa tất cả phần tử vào min-heap.
2. Khi đỉnh heap còn nhỏ hơn `k`: lấy ra `x` rồi `y`, đẩy vào `2x + y`, tăng bộ đếm.
3. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n log n): tối đa n - 1 thao tác, mỗi thao tác O(log n).
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- "Lặp lại: lấy hai phần tử nhỏ nhất, ghép, bỏ lại" là mẫu kinh điển của heap (giống mã Huffman).
- Luôn ước lượng giá trị lớn nhất có thể sinh ra để chọn kiểu dữ liệu.
- Trong JS/TS không có heap dựng sẵn; nên có sẵn một lớp heap nhỏ gọn để dùng lại.

### Bài nâng cao gợi ý

- [1046. Last Stone Weight](17-sap-xep-heap-chia-de-tri.md#p1046): cùng mẫu lấy hai phần tử lớn nhất từ heap rồi đẩy kết quả lại.
- [2208. Minimum Operations to Halve Array Sum](17-sap-xep-heap-chia-de-tri.md#p2208): tham lam bằng heap, mỗi lần xử lý phần tử lớn nhất.
- [3065. Minimum Operations to Exceed Threshold Value I](01-mang-va-bang-bam.md#p3065): phiên bản dễ chỉ cần đếm.

### Bài liên quan (cùng tag)

- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Simulation)
- [1606. Find Servers That Handled Most Number of Requests](17-sap-xep-heap-chia-de-tri.md#p1606) (Array, Heap (Priority Queue), Simulation)
- [1801. Number of Orders in the Backlog](17-sap-xep-heap-chia-de-tri.md#p1801) (Array, Heap (Priority Queue), Simulation)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Heap (Priority Queue), Simulation)
- [2402. Meeting Rooms III](17-sap-xep-heap-chia-de-tri.md#p2402) (Array, Heap (Priority Queue), Simulation)
- [2462. Total Cost to Hire K Workers](17-sap-xep-heap-chia-de-tri.md#p2462) (Array, Heap (Priority Queue), Simulation)

---

## <a id="p3068"></a>3068. Find the Maximum Sum of Node Values

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Greedy, Bit Manipulation, Tree, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-maximum-sum-of-node-values/) · [Lời giải 4 ngôn ngữ](../../hard/3068-find-the-maximum-sum-of-node-values/)

### Bài toán hỏi gì

Cho một cây, mỗi đỉnh có một giá trị, và số `k`. Mỗi thao tác chọn một cạnh và XOR cả hai đầu mút với `k`. Được làm bao nhiêu thao tác tùy ý; tìm tổng giá trị lớn nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumValueSum(nums: int[], k: int, edges: int[][]) → int`

```text
nums = [1, 2, 1], k = 3, edges = [[0, 1], [0, 2]]
→ 6

nums = [2, 3], k = 7, edges = [[0, 1]]
→ 9

nums = [7, 7, 7, 7, 7, 7]
k = 3
edges = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]]
→ 42
```

### Cách nghĩ

- **Ngây thơ:** mỗi cạnh dùng 0 hoặc 1 lần (dùng hai lần thì triệt tiêu), thử mọi tập cạnh: 2^(n-1) khả năng, quá lớn. Có thể làm DP trên cây với trạng thái "đỉnh này đã bị XOR lẻ lần chưa", nhưng còn cách gọn hơn.
- **Quan sát về đường đi:** áp dụng thao tác lần lượt trên mọi cạnh của đường đi từ `u` tới `v`: mỗi đỉnh bên trong bị XOR hai lần (trở lại như cũ), chỉ `u` và `v` bị XOR một lần. Cây liên thông nên **mọi cặp đỉnh** đều XOR được cùng nhau, bất kể cạnh nối thế nào.
- **Hệ quả:** tập các đỉnh bị đổi có thể là **bất kỳ tập nào có số phần tử chẵn**, và chỉ những tập đó (mỗi thao tác đổi đúng hai đỉnh nên tính chẵn lẻ của số đỉnh bị đổi không thay đổi). Danh sách cạnh trở nên không quan trọng.
- **Tham lam:** với mỗi đỉnh, lấy `max(x, x ^ k)`. Nếu số đỉnh "muốn đổi" là chẵn, xong. Nếu lẻ, phải sửa tính chẵn lẻ bằng cách thay đổi quyết định của đúng một đỉnh: hoặc bỏ đổi một đỉnh đang muốn đổi, hoặc đổi thêm một đỉnh không muốn đổi. Dù cách nào, cái giá là `|x - (x ^ k)|` của đỉnh đó; chọn đỉnh có giá nhỏ nhất.

### Kiến thức cần có trước

- Tính chất XOR: `a ^ k ^ k = a`.
- Lập luận bất biến chẵn lẻ (parity invariant).
- Mẫu "tham lam rồi sửa tính chẵn lẻ với chi phí nhỏ nhất", như [1975. Maximum Matrix Sum](#p1975).

### Ý tưởng và sơ đồ

Thao tác trên đường đi `u - a - b - v` chỉ để lại tác dụng ở hai đầu:

```mermaid
flowchart LR
    U["u: XOR 1 lần"] --- A["a: XOR 2 lần<br/>trở lại cũ"]
    A --- B["b: XOR 2 lần<br/>trở lại cũ"]
    B --- V["v: XOR 1 lần"]
```

Ví dụ `nums = [7, 7, 7, 7, 7, 7]`, `k = 3`: `7 ^ 3 = 4 < 7` nên không đỉnh nào muốn đổi, tổng 42. Ví dụ `nums = [2, 3]`, `k = 7`: `2 → 5`, `3 → 4`, cả hai muốn đổi (số chẵn), tổng 9.

Quy trình quyết định:

```mermaid
flowchart TD
    S["Với mỗi x: total += max(x, x ^ k)"] --> C["Đếm số đỉnh có x ^ k lớn hơn x<br/>loss = min |x - (x ^ k)|"]
    C --> Q{"Số đỉnh muốn đổi lẻ?"}
    Q -- "Không" --> R1(["Trả về total"])
    Q -- "Có" --> R2(["Trả về total - loss"])
```

### Các bước giải

1. Duyệt từng giá trị `x`, tính `y = x ^ k`.
2. Cộng `max(x, y)` vào tổng; nếu `y > x` thì tăng bộ đếm.
3. Cập nhật `loss = min(loss, |x - y|)`.
4. Nếu bộ đếm lẻ, trả về `total - loss`; ngược lại trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt; danh sách cạnh không cần đọc.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Thao tác "đổi cả hai đầu cạnh" trên đồ thị liên thông tương đương "đổi bất kỳ tập chẵn đỉnh": hãy tìm xem thao tác thực sự cho phép làm gì.
- Bất biến chẵn lẻ là công cụ mạnh để mô tả tập trạng thái đạt được.
- Mẫu tham lam + sửa chẵn lẻ: tối ưu từng phần tử độc lập, sau đó trả giá nhỏ nhất để thỏa ràng buộc toàn cục.
- Tổng có thể vượt 32 bit, dùng kiểu 64 bit.

### Bài nâng cao gợi ý

- [1975. Maximum Matrix Sum](#p1975): đổi dấu hai ô kề nhau, cùng lập luận "bất kỳ cặp nào" và sửa chẵn lẻ bằng giá trị tuyệt đối nhỏ nhất.
- [1005. Maximize Sum Of Array After K Negations](#p1005): tham lam đổi dấu, phần dư lẻ thì trả giá bằng phần tử có trị tuyệt đối nhỏ nhất.

### Bài liên quan (cùng tag)

- [2708. Maximum Strength of a Group](#p2708) (Array, Bit Manipulation, Dynamic Programming, Greedy, Sorting)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Bit Manipulation, Dynamic Programming, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Dynamic Programming, Greedy, Sorting)
- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646) (Array, Dynamic Programming, Greedy, Sorting)
- [1262. Greatest Sum Divisible by Three](10-quy-hoach-dong.md#p1262) (Array, Dynamic Programming, Greedy, Sorting)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Dynamic Programming, Greedy, Sorting)

---

## <a id="p3075"></a>3075. Maximize Happiness of Selected Children

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-happiness-of-selected-children/) · [Lời giải 4 ngôn ngữ](../../medium/3075-maximize-happiness-of-selected-children/)

### Bài toán hỏi gì

Có `n` em nhỏ, mỗi em có một mức vui. Ta chọn `k` em, mỗi lượt một em; sau mỗi lượt, mọi em **chưa được chọn** bị giảm 1 điểm vui (không xuống dưới 0). Tìm tổng điểm vui lớn nhất của các em được chọn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumHappinessSum(happiness: int[], k: int) → int`

```text
happiness = [1, 2, 3], k = 2
→ 4

happiness = [1, 1, 1, 1], k = 2
→ 1

happiness = [2, 3, 4, 5], k = 1
→ 5
```

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự chọn `k` em, số cách là chỉnh hợp, không thể duyệt.
- **Câu hỏi mở khóa:** em được chọn ở lượt thứ `i` (đếm từ 0) đã bị giảm bao nhiêu? Đúng `i` điểm, bất kể đó là em nào. Vậy phần đóng góp của em ấy là `max(h - i, 0)`.
- Các mức phạt `0, 1, ..., k-1` là **cố định**, ta chỉ quyết định ghép em nào với mức phạt nào. Muốn tổng lớn nhất thì ghép **giá trị lớn nhất với mức phạt nhỏ nhất**: chọn theo thứ tự giảm dần. Đây là lập luận hoán đổi quen thuộc của tham lam: nếu một em lớn hơn lại bị phạt nặng hơn em nhỏ hơn, đổi chỗ hai em không làm tổng giảm.
- Khi một phần đóng góp đã về 0 thì các phần sau (giá trị nhỏ hơn, phạt lớn hơn) cũng bằng 0, có thể dừng sớm.

### Kiến thức cần có trước

- Sắp xếp mảng giảm dần.
- Lập luận tham lam bằng hoán đổi (exchange argument).
- Tổng có thể vượt 32 bit: dùng `long` trong C#.

### Ý tưởng và sơ đồ

Ví dụ `happiness = [1, 2, 3]`, `k = 2`:

```mermaid
flowchart LR
    S["Sắp giảm dần: 3, 2, 1"] --> A["Lượt 0: chọn 3<br/>phạt 0, được 3"]
    A --> B["Lượt 1: chọn 2<br/>phạt 1, được 1"]
    B --> R(["Tổng = 4"])
```

Vì sao không cần mô phỏng việc giảm điểm từng lượt? Vì ta chỉ quan tâm đến em được chọn, và mức phạt của em ấy chỉ phụ thuộc vào **số thứ tự lượt**:

```mermaid
flowchart TD
    X["Lượt i, em lớn thứ i có giá trị h[i]"] --> Q{"h[i] - i lớn hơn 0?"}
    Q -- "Có" --> ADD["Cộng h[i] - i vào tổng"] --> N["Sang lượt i + 1"] --> X
    Q -- "Không" --> STOP(["Dừng: các lượt sau đều đóng góp 0"])
```

### Các bước giải

1. Sắp xếp mảng giảm dần.
2. Với `i` từ 0 đến `k - 1`: nếu `h[i] - i > 0` thì cộng vào tổng, ngược lại dừng.
3. Trả về tổng (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n), chi phí sắp xếp chiếm ưu thế.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi mỗi vị trí trong thứ tự mang một "hệ số" cố định, hãy tách rời "ai" và "ở vị trí nào": bài toán trở thành ghép cặp, và ghép lớn với lớn (hoặc lớn với nhỏ) theo sắp xếp.
- Đừng mô phỏng những thứ không ảnh hưởng đến kết quả (điểm của các em không được chọn).
- Chú ý chặn dưới bằng 0: quên `max(…, 0)` sẽ cộng số âm vào tổng.

### Bài nâng cao gợi ý

- [1833. Maximum Ice Cream Bars](#p1833): tham lam sau khi sắp xếp, lấy rẻ nhất trước.
- [2144. Minimum Cost of Buying Candies With Discount](17-sap-xep-heap-chia-de-tri.md#p2144): sắp giảm dần rồi gán vai trò theo vị trí.
- [1029. Two City Scheduling](#p1029): tham lam bằng hoán đổi, sắp theo hiệu chi phí.
- [502. IPO](#p0502): chọn `k` lần, mỗi lần lấy phần lợi nhất bằng heap.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3081"></a>3081. Replace Question Marks in String to Minimize Its Value

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Greedy, Sorting, Heap (Priority Queue), Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/) · [Lời giải 4 ngôn ngữ](../../medium/3081-replace-question-marks-in-string-to-minimize-its-value/)

### Bài toán hỏi gì

Giá trị của một chuỗi là tổng, qua mọi vị trí, số lần ký tự tại đó đã xuất hiện ở các vị trí trước. Thay mọi dấu `'?'` bằng chữ cái thường sao cho giá trị nhỏ nhất; nếu có nhiều cách thì lấy chuỗi nhỏ nhất theo thứ tự từ điển.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimizeStringValue(s: string) → string`

```text
s = "???"
→ "abc"

s = "a?a?"
→ "abac"

s = "abc"
→ "abc"
```

### Cách nghĩ

- **Ngây thơ:** đi từ trái sang phải, mỗi `'?'` chọn chữ có số lần xuất hiện **tính tới lúc đó** ít nhất. Sai, vì chữ cái đứng sau `'?'` cũng góp vào giá trị (ví dụ `"?a"` mà điền `a` sẽ tạo thêm một cặp).
- **Quan sát then chốt:** giá trị của chuỗi **không phụ thuộc thứ tự**. Một chữ xuất hiện `f` lần đóng góp đúng `f · (f - 1) / 2`, số cặp vị trí cùng chữ. Vậy chỉ cần quyết định **mỗi chữ được thêm bao nhiêu lần**.
- Thêm một bản nữa của chữ đang có `f` lần làm giá trị tăng đúng `f`. Chi phí biên này tăng dần theo `f`, nên tham lam là tối ưu: mỗi `'?'` gán cho chữ đang có số lần **ít nhất** (chữ nhỏ hơn khi bằng nhau).
- Sau đó còn yêu cầu nhỏ nhất theo từ điển. Mọi cách xếp cùng một tập chữ đều cho cùng giá trị, nên ta **sắp xếp** các chữ đã chọn rồi điền vào các dấu `'?'` từ trái qua phải. Đây là chỗ hay bị bỏ sót: điền ngay trong lúc tham lam sẽ không cho chuỗi nhỏ nhất.

### Kiến thức cần có trước

- Đếm tần suất với mảng 26 phần tử.
- Đếm số cặp: `f` phần tử tạo `f(f - 1)/2` cặp.
- Lập luận tham lam với chi phí biên tăng dần (hàm lồi).

### Ý tưởng và sơ đồ

Ví dụ `s = "a?a?"`: ban đầu `a` có 2 lần.

```mermaid
flowchart LR
    S["Đếm: a = 2, còn lại = 0"] --> P1["'?' thứ nhất: chữ ít nhất là b<br/>b = 1"]
    P1 --> P2["'?' thứ hai: chữ ít nhất là c<br/>c = 1"]
    P2 --> SORT["Sắp xếp: b, c"]
    SORT --> R(["Điền: a b a c"])
```

Hai giai đoạn tách biệt: chọn **tập chữ** rồi mới chọn **vị trí**:

```mermaid
flowchart TD
    A["Đếm chữ có sẵn"] --> B["Mỗi '?': chọn chữ có số lần ít nhất<br/>tăng số lần chữ đó"]
    B --> C["Tập chữ đã chọn quyết định giá trị nhỏ nhất"]
    C --> D["Sắp xếp tập chữ"]
    D --> E(["Điền lần lượt vào các '?' từ trái sang phải"])
```

### Các bước giải

1. Đếm số lần xuất hiện của các chữ có sẵn.
2. Với mỗi `'?'`, tìm chữ có số lần nhỏ nhất (chữ nhỏ nhất nếu hòa), tăng số lần và lưu lại chữ đó.
3. Sắp xếp danh sách chữ đã chọn.
4. Duyệt chuỗi, thay từng `'?'` bằng chữ kế tiếp trong danh sách.

### Độ phức tạp

- **Thời gian:** O(26 · q + q log q + n), `q` là số dấu `'?'`.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Trước khi tham lam theo vị trí, hỏi: hàm mục tiêu có phụ thuộc thứ tự không? Nếu không, tách bài toán thành "chọn số lượng" và "xếp vị trí".
- Tổng các hàm lồi được tối ưu bằng cách mỗi bước lấy chi phí biên nhỏ nhất (có thể dùng heap khi bảng chữ lớn).
- Yêu cầu "nhỏ nhất theo từ điển" thường được xử lý ở bước cuối bằng sắp xếp.

### Bài nâng cao gợi ý

- [767. Reorganize String](#p0767): sắp xếp lại ký tự theo tần suất với heap.
- [1405. Longest Happy String](04-xu-ly-chuoi.md#p1405): tham lam theo số lượng còn lại của từng chữ.
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316): chuỗi nhỏ nhất theo từ điển dưới ràng buộc đếm, dùng ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [767. Reorganize String](#p0767) (Counting, Greedy, Hash Table, Heap (Priority Queue), Sorting, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, Heap (Priority Queue), Sorting, String)
- [621. Task Scheduler](#p0621) (Counting, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, Hash Table, Heap (Priority Queue), Sorting, String)
- [1054. Distant Barcodes](#p1054) (Counting, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [2182. Construct String With Repeat Limit](04-xu-ly-chuoi.md#p2182) (Counting, Greedy, Hash Table, Heap (Priority Queue), String)

---

## <a id="p3092"></a>3092. Most Frequent IDs

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/most-frequent-ids/) · [Lời giải 4 ngôn ngữ](../../medium/3092-most-frequent-ids/)

### Bài toán hỏi gì

Một tập hợp nhận lần lượt các cập nhật: bước `i` thêm `freq[i]` bản của ID `nums[i]` (số âm nghĩa là bớt đi). Sau mỗi bước, cho biết ID xuất hiện nhiều nhất đang có bao nhiêu bản (0 nếu tập rỗng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mostFrequentIDs(nums: int[], freq: int[]) → int[]`

```text
nums = [2, 3, 2, 1], freq = [3, 2, -3, 1]
→ [3, 3, 2, 2]

nums = [5, 5, 3], freq = [2, -2, 1]
→ [2, 0, 1]

nums = [7], freq = [4]
→ [4]
```

### Cách nghĩ

- **Ngây thơ:** sau mỗi bước duyệt cả bảng đếm để tìm max: O(n) mỗi bước, O(n²) tổng, quá chậm với 10^5 bước.
- **Câu hỏi đúng:** ta cần một cấu trúc trả lời "giá trị lớn nhất hiện tại" khi các giá trị **thay đổi** liên tục, kể cả giảm. Heap cho max nhanh, nhưng heap không hỗ trợ sửa hay xóa một phần tử ở giữa.
- **Mẹo xóa lười (lazy deletion):** đừng sửa phần tử cũ, cứ đẩy cặp `(số đếm mới, id)` vào heap. Phần tử cũ trở thành "rác", và ta nhận ra rác dễ dàng: số đếm của nó **không khớp** với bảng băm. Chỉ dọn rác khi nó nổi lên đỉnh.
- Mỗi phần tử được đẩy một lần và bị lấy ra tối đa một lần, nên tổng chi phí vẫn là O(n log n).
- Cách khác: cây có thứ tự (multiset) các số đếm, xóa số cũ rồi thêm số mới. Heap lười gọn hơn và có sẵn ở mọi ngôn ngữ.

### Kiến thức cần có trước

- Bảng băm đếm tần suất.
- Heap (hàng đợi ưu tiên): thêm và lấy đỉnh O(log n). JS/TS không có sẵn nên tự viết heap nhị phân.
- Tràn số: số đếm có thể tới 10^10, cần `long` trong C#.

### Ý tưởng và sơ đồ

Với `nums = [2, 3, 2, 1]`, `freq = [3, 2, -3, 1]`:

```mermaid
flowchart LR
    S1["Bước 0: đếm 2 → 3<br/>đẩy (3, 2)<br/>đỉnh (3, 2) khớp<br/>ra 3"] --> S2["Bước 1: đếm 3 → 2<br/>đẩy (2, 3)<br/>đỉnh (3, 2) khớp<br/>ra 3"]
    S2 --> S3["Bước 2: đếm 2 → 0<br/>đẩy (0, 2)<br/>đỉnh (3, 2) là rác, bỏ<br/>đỉnh (2, 3) khớp, ra 2"]
    S3 --> S4["Bước 3: đếm 1 → 1<br/>đẩy (1, 1)<br/>đỉnh (2, 3) khớp<br/>ra 2"]
```

Quy tắc đọc đỉnh heap:

```mermaid
flowchart TD
    T["Xem đỉnh heap (c, id)"] --> Q{"c bằng count[id]?"}
    Q -- "Không: bản ghi cũ" --> P["Lấy ra, bỏ đi"] --> T
    Q -- "Có" --> A(["Đáp án bước này là c"])
```

### Các bước giải

1. Cập nhật `count[nums[i]] += freq[i]`.
2. Đẩy `(count mới, nums[i])` vào max-heap.
3. Trong khi đỉnh heap có số đếm khác `count[id]`, lấy nó ra.
4. Ghi số đếm ở đỉnh (hoặc 0 nếu heap rỗng) vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n), mỗi bước một lần đẩy, tổng số lần lấy ra không quá số lần đẩy.
- **Bộ nhớ:** O(n) cho bảng băm và heap.

### Sau bài này bạn nên biết

- **Xóa lười** là cách chuẩn để dùng heap khi khóa thay đổi: đẩy bản mới, bỏ bản cũ khi nó lên đỉnh.
- Điều kiện nhận diện rác phải **chính xác**: so với trạng thái thật trong bảng băm, không so với giá trị "đã từng".
- Phân tích khấu hao: một vòng `while` bên trong không làm tổng chi phí thành bình phương nếu mỗi phần tử chỉ bị lấy ra một lần.

### Bài nâng cao gợi ý

- [2034. Stock Price Fluctuation](15-thiet-ke-cau-truc-du-lieu.md#p2034): cùng kỹ thuật heap xóa lười khi giá ở một mốc thời gian bị sửa.
- [895. Maximum Frequency Stack](15-thiet-ke-cau-truc-du-lieu.md#p0895): truy vấn phần tử có tần suất cao nhất, giải bằng nhóm theo tần suất.
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): đếm tần suất rồi lấy k phần tử lớn nhất bằng heap.

### Bài liên quan (cùng tag)

- [1912. Design Movie Rental System](15-thiet-ke-cau-truc-du-lieu.md#p1912) (Array, Hash Table, Heap (Priority Queue), Ordered Set)
- [2353. Design a Food Rating System](15-thiet-ke-cau-truc-du-lieu.md#p2353) (Array, Hash Table, Heap (Priority Queue), Ordered Set)
- [3507. Minimum Pair Removal to Sort Array I](06-danh-sach-lien-ket.md#p3507) (Array, Hash Table, Heap (Priority Queue), Ordered Set)
- [3510. Minimum Pair Removal to Sort Array II](06-danh-sach-lien-ket.md#p3510) (Array, Hash Table, Heap (Priority Queue), Ordered Set)
- [3607. Power Grid Maintenance](14-do-thi-bfs-dfs.md#p3607) (Array, Hash Table, Heap (Priority Queue), Ordered Set)
- [3885. Design Event Manager](15-thiet-ke-cau-truc-du-lieu.md#p3885) (Array, Hash Table, Heap (Priority Queue), Ordered Set)

---

## <a id="p3106"></a>3106. Lexicographically Smallest String After Operations With Constraint

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-operations-with-constraint/) · [Lời giải 4 ngôn ngữ](../../medium/3106-lexicographically-smallest-string-after-operations-with-constraint/)

### Bài toán hỏi gì

Khoảng cách giữa hai chữ cái được đo trên **vòng tròn bảng chữ cái** ('a' và 'z' kề nhau), và khoảng cách giữa hai chuỗi cùng độ dài là tổng khoảng cách từng vị trí. Với ngân sách `k`, hãy biến đổi chuỗi `s` thành chuỗi **nhỏ nhất theo thứ tự từ điển** mà tổng khoảng cách so với `s` không vượt quá `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getSmallestString(s: string, k: int) → string`

```text
s = "zbbz", k = 3
→ "aaaz"

s = "xaxcd", k = 4
→ "aawcd"

s = "lol", k = 0
→ "lol"
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách phân bổ `k` cho các vị trí. Số cách bùng nổ theo độ dài chuỗi, không khả thi.
- **Câu hỏi then chốt:** thứ tự từ điển quyết định bởi điều gì? Bởi **vị trí khác nhau đầu tiên**. Làm vị trí 0 nhỏ đi một chút luôn có lợi hơn mọi cải thiện ở phía sau. Vậy nên tiêu ngân sách **tham lam từ trái sang phải**.
- **Mỗi vị trí muốn gì?** Muốn trở thành `'a'`. Có hai đường: đi lùi về `'a'` mất `c` bước, hoặc đi tiến qua `'z'` vòng về `'a'` mất `26 - c` bước. Chi phí là `min(c, 26 - c)`.
- **Khi không đủ tiền:** nếu ngân sách còn lại `k` nhỏ hơn chi phí đó, ta không thể có `'a'`. Lúc này đi tiến là vô ích (chữ cái tiến lên lớn hơn chữ ban đầu, trừ khi chạm `'a'`), nên dồn toàn bộ `k` để **lùi** chữ cái `k` bước. Sau đó ngân sách bằng 0, các vị trí còn lại giữ nguyên.
- Lập luận trao đổi (exchange argument) cho thấy cách này tối ưu: bất kỳ phương án nào tiêu ít hơn ở vị trí sớm hơn để dành cho vị trí sau đều cho chuỗi lớn hơn hoặc bằng.

### Kiến thức cần có trước

- Thứ tự từ điển: so sánh ở vị trí khác nhau đầu tiên.
- Khoảng cách trên vòng tròn: `min(|a - b|, 26 - |a - b|)`.
- Tư duy tham lam "ưu tiên vị trí quan trọng nhất trước", giống [1663. Smallest String With A Given Numeric Value](#p1663).

### Ý tưởng và sơ đồ

Ví dụ `s = "xaxcd"`, `k = 4`:

```mermaid
flowchart LR
    A["'x': cần 3 bước tới 'a'<br/>k = 4 đủ → 'a', k = 1"] --> B["'a': cần 0<br/>giữ 'a', k = 1"]
    B --> C["'x': cần 3, chỉ còn 1<br/>lùi 1 bước → 'w', k = 0"]
    C --> D["'c', 'd': hết ngân sách<br/>giữ nguyên"]
    D --> R(["Kết quả 'aawcd'"])
```

Quyết định tại mỗi vị trí:

```mermaid
flowchart TD
    X["Chữ cái thứ tự c (0 = 'a')"] --> T["toA = min(c, 26 - c)"]
    T --> Q{"k đủ cho toA?"}
    Q -- "Đủ" --> A["Ghi 'a', k -= toA"]
    Q -- "Không đủ" --> B["Ghi chữ c - k, k = 0"]
    A --> N["Sang vị trí kế"]
    B --> N
```

### Các bước giải

1. Với mỗi ký tự, tính `c` = thứ tự trong bảng chữ cái và `toA = min(c, 26 - c)`.
2. Nếu `k >= toA`: ghi `'a'`, trừ `k` đi `toA`.
3. Ngược lại: ghi chữ ở vị trí `c - k`, đặt `k = 0`.
4. Nối các ký tự lại và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xử lý một lần.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Bài "nhỏ nhất theo thứ tự từ điển" gần như luôn gợi ý **tham lam từ trái sang**.
- Với vòng tròn chữ cái, luôn tính cả hai chiều; nhưng khi không với tới đích, chỉ chiều có lợi mới đáng tiêu tiền.
- Cẩn thận chữ `'a'` (chi phí 0) và chữ gần `'z'` (đi vòng rẻ hơn).

### Bài nâng cao gợi ý

- [1663. Smallest String With A Given Numeric Value](#p1663): dựng chuỗi nhỏ nhất với tổng giá trị cố định, cũng tham lam theo vị trí.
- [2434. Using a Robot to Print the Lexicographically Smallest String](07-ngan-xep.md#p2434): tham lam từ điển kết hợp ngăn xếp.
- [2697. Lexicographically Smallest Palindrome](02-hai-con-tro.md#p2697): mỗi cặp vị trí đối xứng chọn chữ nhỏ hơn.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](04-xu-ly-chuoi.md#p0420) (Greedy, String)

---

## <a id="p3107"></a>3107. Minimum Operations to Make Median of Array Equal to K

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-median-of-array-equal-to-k/) · [Lời giải 4 ngôn ngữ](../../medium/3107-minimum-operations-to-make-median-of-array-equal-to-k/)

### Bài toán hỏi gì

Mỗi thao tác tăng hoặc giảm một phần tử đi 1. Tìm số thao tác ít nhất để **trung vị** của mảng bằng `k`, trong đó với mảng độ dài chẵn, trung vị là phần tử giữa **lớn hơn** (chỉ số `n / 2` sau khi sắp xếp).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperationsToMakeMedianK(nums: int[], k: int) → int`

```text
nums = [2, 5, 6, 8, 5], k = 4
→ 2

nums = [2, 5, 6, 8, 5], k = 7
→ 3

nums = [1, 2, 3, 4, 5, 6], k = 4
→ 0
```

### Cách nghĩ

- **Ngây thơ:** chỉ sửa phần tử đang là trung vị thành `k`. Sai, vì khi kéo nó xuống dưới các phần tử bên trái, thứ hạng thay đổi và phần tử khác trở thành trung vị.
- **Sắp xếp trước:** trên mảng đã sắp xếp `a`, trung vị là `a[m]` với `m = n / 2`. Muốn trung vị bằng `k` nghĩa là sau khi sửa, phần tử đứng ở hạng `m` phải bằng `k`.
- **Trường hợp `a[m] > k`:** phải hạ `a[m]` xuống `k`. Để nó vẫn ở hạng `m`, mọi phần tử bên trái mà **vẫn lớn hơn `k`** cũng phải hạ về `k` (nếu không chúng sẽ chen lên trên). Phần tử bên trái đã `≤ k` thì để yên. Bên phải không cần đụng tới vì chúng đã `≥ a[m] > k`.
- **Trường hợp `a[m] < k`:** đối xứng: nâng `a[m]` và mọi phần tử bên phải còn nhỏ hơn `k` lên `k`.
- Mỗi thay đổi đều là tối thiểu bắt buộc, nên tổng là tối ưu. Vì mảng đã sắp xếp, các phần tử cần sửa nằm liền nhau từ `m` đi ra, nên chỉ cần đi một chiều và dừng ngay khi gặp phần tử không vượt `k`.

### Kiến thức cần có trước

- Sắp xếp và định nghĩa trung vị.
- Lập luận "thứ hạng": phần tử ở vị trí `m` sau sắp xếp có đúng `m` phần tử không lớn hơn nó đứng trước.
- Bài tương tự về kéo các phần tử về một giá trị: [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 5, 6, 8, 5]`, `k = 4`. Sau sắp xếp `[2, 5, 5, 6, 8]`, `m = 2`, `a[m] = 5 > 4`:

```mermaid
flowchart LR
    S["[2, 5, 5, 6, 8], m = 2"] --> A["i = 2: 5 lớn hơn 4<br/>hạ 1 bước"]
    A --> B["i = 1: 5 lớn hơn 4<br/>hạ 1 bước"]
    B --> C["i = 0: 2 không lớn hơn 4<br/>dừng"]
    C --> R(["Tổng 2 thao tác"])
```

Hai nhánh của thuật toán:

```mermaid
flowchart TD
    M["Sắp xếp, m = n / 2"] --> Q{"a[m] so với k?"}
    Q -- "lớn hơn k" --> L["Đi trái từ m<br/>khi a[i] lớn hơn k: cộng a[i] - k"]
    Q -- "không lớn hơn k" --> R["Đi phải từ m<br/>khi a[i] nhỏ hơn k: cộng k - a[i]"]
    L --> O(["Trả về tổng"])
    R --> O
```

### Các bước giải

1. Sắp xếp bản sao của mảng, đặt `m = n / 2`.
2. Nếu `a[m] > k`: duyệt `i` từ `m` về 0 khi `a[i] > k`, cộng `a[i] - k`.
3. Ngược lại: duyệt `i` từ `m` tới cuối khi `a[i] < k`, cộng `k - a[i]`.
4. Trả về tổng (dùng số nguyên 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; phần đếm chỉ O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Muốn ép một **thống kê thứ tự** (trung vị, phần tử thứ k) về một giá trị: sắp xếp rồi chỉ sửa những phần tử "vượt rào" ở phía cần thiết.
- Đọc kỹ định nghĩa trung vị của đề: ở đây là phần tử giữa **lớn hơn**, tức chỉ số `n / 2`.
- Tổng có thể vượt 32 bit (n cỡ 2·10^5, giá trị cỡ 10^9), dùng `long` trong C#.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): kéo mọi phần tử về một giá trị, trung vị là đáp án.
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448): có thêm trọng số chi phí, dùng trung vị có trọng số.
- [2602. Minimum Operations to Make All Array Elements Equal](08-tim-kiem-nhi-phan.md#p2602): nhiều truy vấn, sắp xếp cộng tổng tiền tố và tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3111"></a>3111. Minimum Rectangles to Cover Points

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-rectangles-to-cover-points/) · [Lời giải 4 ngôn ngữ](../../medium/3111-minimum-rectangles-to-cover-points/)

### Bài toán hỏi gì

Có các điểm trên mặt phẳng. Ta đặt các hình chữ nhật có đáy nằm trên trục hoành, cao tùy ý, nhưng **bề rộng không quá `w`**. Tìm số hình chữ nhật ít nhất để mọi điểm đều nằm trong (hoặc trên cạnh) ít nhất một hình.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minRectanglesToCoverPoints(points: int[][], w: int) → int`

```text
points = [[2, 1], [1, 0], [1, 4], [1, 8], [3, 5], [4, 6]], w = 1
→ 2

points = [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6]]
w = 2
→ 3

points = [[2, 3], [1, 2]], w = 0
→ 2
```

### Cách nghĩ

- **Bỏ chiều thừa:** chiều cao không giới hạn, nên tọa độ `y` không quan trọng. Bài toán thu về: phủ các số `x` trên một đường thẳng bằng ít đoạn độ dài `w` nhất.
- **Ngây thơ:** thử mọi vị trí đặt đoạn, hoặc quy hoạch động trên tập điểm. Không cần thiết.
- **Câu hỏi then chốt:** điểm **trái nhất** chưa được phủ chắc chắn phải nằm trong một đoạn nào đó. Đặt đoạn đó ở đâu là tốt nhất? Bắt đầu đúng tại điểm ấy, `[x, x + w]`, vì không còn gì ở bên trái cần phủ, và đoạn với tới xa nhất về bên phải.
- Đây là mẫu tham lam kinh điển "đoạn bắt đầu ở điểm chưa phủ đầu tiên". Lập luận trao đổi: mọi phương án tối ưu đều có thể dịch đoạn đầu tiên sang phải tới điểm trái nhất mà không mất điểm nào.

### Kiến thức cần có trước

- Sắp xếp.
- Tham lam phủ đoạn, giống [452. Minimum Number of Arrows to Burst Balloons](#p0452).

### Ý tưởng và sơ đồ

Ví dụ các `x` sau sắp xếp: `3, 4, 7, 10, 15`, `w = 3`:

```mermaid
flowchart LR
    A["x = 3 chưa phủ<br/>đặt [3, 6], đếm 1"] --> B["x = 4 nằm trong [3, 6]<br/>bỏ qua"]
    B --> C["x = 7 lớn hơn 6<br/>đặt [7, 10], đếm 2"]
    C --> D["x = 10 trong [7, 10]<br/>bỏ qua"]
    D --> E["x = 15 lớn hơn 10<br/>đặt [15, 18], đếm 3"]
    E --> R(["Trả về 3"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    S["Sắp xếp x, reach = -1, count = 0"] --> X["Lấy x tiếp theo"]
    X --> Q{"x lớn hơn reach?"}
    Q -- "Có" --> N["count++, reach = x + w"] --> X
    Q -- "Không" --> X
```

### Các bước giải

1. Lấy danh sách hoành độ và sắp xếp tăng dần.
2. Đặt `reach = -1` (mép phải của hình gần nhất), `count = 0`.
3. Với mỗi `x`: nếu `x > reach`, tạo hình mới, `count++`, `reach = x + w`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho danh sách hoành độ.

### Sau bài này bạn nên biết

- Hãy tìm chiều **không ảnh hưởng** tới đáp án và bỏ nó đi: bài 2D thành bài 1D.
- Mẫu tham lam phủ điểm bằng đoạn độ dài cố định: bắt đầu đoạn tại điểm chưa phủ trái nhất.
- Với `w = 0`, mỗi hoành độ khác nhau cần một hình riêng; các điểm cùng `x` dùng chung một hình.
- Trong C#, `x + w` có thể tới 2·10^9, vượt `int`; dùng `long`.

### Bài nâng cao gợi ý

- [452. Minimum Number of Arrows to Burst Balloons](#p0452): tham lam theo mép phải của các khoảng.
- [1326. Minimum Number of Taps to Open to Water a Garden](#p1326): phủ cả đoạn bằng các khoảng có độ dài khác nhau.
- [45. Jump Game II](#p0045): tham lam "với xa nhất" theo từng tầng.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3139"></a>3139. Minimum Cost to Equalize Array

**Độ khó:** Khó · **Tag:** Array, Greedy, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-equalize-array/) · [Lời giải 4 ngôn ngữ](../../hard/3139-minimum-cost-to-equalize-array/)

### Bài toán hỏi gì

Ta chỉ được **tăng** phần tử: tăng một phần tử thêm 1 với giá `cost1`, hoặc tăng hai phần tử khác nhau, mỗi phần tử thêm 1, với giá `cost2`. Tìm tổng chi phí nhỏ nhất để mọi phần tử bằng nhau, trả về theo modulo `10^9 + 7`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCostToEqualizeArray(nums: int[], cost1: int, cost2: int) → int`

```text
nums = [4, 1], cost1 = 5, cost2 = 2
→ 15

nums = [2, 3, 3, 3, 5], cost1 = 2, cost2 = 1
→ 6

nums = [3, 5, 3], cost1 = 1, cost2 = 3
→ 4
```

### Cách nghĩ

- **Cố định đích.** Nếu biết giá trị cuối `T` (không nhỏ hơn max), mỗi phần tử `i` cần `T - nums[i]` lần "+1". Gọi tổng số lần là `need`. Câu hỏi còn lại: ghép được bao nhiêu cặp?
- **Khi nào không cần ghép:** nếu `2 · cost1 <= cost2` thì một thao tác đôi không rẻ hơn hai thao tác đơn, nên làm toàn đơn với `T = max`. Tương tự khi `n <= 2`: thao tác đôi tăng cả hai phần tử nên không thu hẹp được khoảng cách.
- **Ghép cặp giống bài "chia việc":** mỗi cặp phải dùng hai phần tử **khác nhau**. Trở ngại duy nhất là phần tử cần nhiều nhất, tức phần tử nhỏ nhất, với `gap = T - min`. Đặt `rest = need - gap`.
  - Nếu `gap <= rest`: có thể ghép gần hết, `need / 2` cặp và thêm một thao tác đơn nếu `need` lẻ (giống lý luận "không màu nào chiếm quá nửa thì xếp xen kẽ được").
  - Nếu `gap > rest`: ghép mỗi lần "+1" của phần tử khác với một lần của phần tử nhỏ nhất, được `rest` cặp; phần thừa `gap - rest` phải làm đơn.
- **Vì sao phải thử `T` lớn hơn max:** tăng `T` thêm 1 làm `rest` tăng `n - 1` nhưng `gap` chỉ tăng 1. Nên một đích cao hơn có thể "mở khóa" thêm nhiều cặp rẻ, bù cho số lần tăng phát sinh. Khi `T` khoảng `2 · max`, `rest` chắc chắn đã vượt `gap`, từ đó tăng nữa chỉ thêm chi phí. Vậy chỉ cần **liệt kê `T` trong `[max, 2 · max]`**, mỗi `T` tính O(1).
- Chi phí thật có thể tới khoảng `2 · 10^17`: phải so sánh giá trị đúng rồi mới lấy modulo ở cuối (lấy modulo trước sẽ làm sai phép so).

### Kiến thức cần có trước

- Tham lam ghép cặp: một nhóm chiếm quá nửa thì phần dư không ghép được, như [169. Majority Element](01-mang-va-bang-bam.md#p0169).
- Liệt kê đáp án (enumeration) khi miền giá trị nhỏ.
- Số nguyên 64 bit; `BigInt` trong JavaScript khi vượt `2^53`.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 3, 3, 3, 5]`, `cost1 = 2`, `cost2 = 1`:

```mermaid
flowchart TD
    A["T = 5: cần 3, 2, 2, 2, 0<br/>need = 9, gap = 3, rest = 6"] --> B{"gap không vượt rest?"}
    B -- "Có" --> C["4 cặp x 1 + 1 đơn x 2 = 6"]
    D["T = 6: need = 14, gap = 4, rest = 10"] --> E["7 cặp x 1 = 7"]
    C --> R(["Nhỏ nhất: 6"])
    E --> R
```

Quyết định cho mỗi đích `T`:

```mermaid
flowchart TD
    S["Đích T: need = n·T - tổng<br/>gap = T - min, rest = need - gap"] --> Q{"2·cost1 không lớn hơn cost2<br/>hoặc n nhỏ hơn 3?"}
    Q -- "Có" --> X["Chỉ dùng T = max<br/>chi phí = need · cost1"]
    Q -- "Không" --> P{"gap không vượt rest?"}
    P -- "Có" --> Y["need/2 cặp<br/>+ 1 đơn nếu need lẻ"]
    P -- "Không" --> Z["rest cặp<br/>+ (gap - rest) đơn"]
    Y --> M["Giữ chi phí nhỏ nhất qua mọi T"]
    Z --> M
```

### Các bước giải

1. Tính `min`, `max`, tổng, và `base = n · max - tổng`.
2. Nếu `2 · cost1 <= cost2` hoặc `n <= 2`, trả về `base · cost1 mod 1e9+7`.
3. Với mỗi `T` từ `max` đến `2 · max`: `need = base + n · (T - max)`, `gap = T - min`, `rest = need - gap`, tính chi phí theo hai trường hợp.
4. Giữ chi phí nhỏ nhất (giá trị thật), cuối cùng lấy modulo.

### Độ phức tạp

- **Thời gian:** O(n + max), một lượt thống kê và tối đa khoảng 10^6 đích, mỗi đích O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đáp án phụ thuộc một tham số "đích" có miền nhỏ, **cố định đích rồi tính chi phí bằng công thức** thường đơn giản hơn tìm tham lam trực tiếp.
- Bài toán ghép cặp từ các "đống": nếu đống lớn nhất không vượt tổng các đống còn lại thì ghép được gần hết; ngược lại phần dư của đống lớn nhất là bắt buộc.
- Đích tối ưu **không nhất thiết là max**: tăng thêm có thể làm rẻ đi. Hãy kiểm tra trực giác bằng một bộ duyệt vét cạn nhỏ.
- Chỉ lấy modulo sau khi đã so sánh xong.

### Bài nâng cao gợi ý

- [453. Minimum Moves to Equal Array Elements](05-toan-va-bit.md#p0453): bài gốc "làm bằng nhau", cũng nghĩ theo đích và hiệu số.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): đích tối ưu là trung vị khi được tăng và giảm.
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448): chi phí có trọng số, hàm theo đích là lồi nên tìm kiếm trên đích.
- [2967. Minimum Cost to Make Array Equalindromic](08-tim-kiem-nhi-phan.md#p2967): lại là "chọn đích tốt nhất", với ứng viên bị ràng buộc.

### Bài liên quan (cùng tag)

- [2171. Removing Minimum Number of Magic Beans](#p2171) (Array, Enumeration, Greedy)
- [2234. Maximum Total Beauty of the Gardens](#p2234) (Array, Enumeration, Greedy)
- [2708. Maximum Strength of a Group](#p2708) (Array, Enumeration, Greedy)
- [3434. Maximum Frequency After Subarray Operation](10-quy-hoach-dong.md#p3434) (Array, Enumeration, Greedy)
- [3440. Reschedule Meetings for Maximum Free Time II](#p3440) (Array, Enumeration, Greedy)
- [3588. Find Maximum Area of a Triangle](01-mang-va-bang-bam.md#p3588) (Array, Enumeration, Greedy)

---

## <a id="p3219"></a>3219. Minimum Cost for Cutting Cake II

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-for-cutting-cake-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3219-minimum-cost-for-cutting-cake-ii/)

### Bài toán hỏi gì

Giống phần I: cắt bánh `m x n` thành các ô đơn vị, mỗi đường cắt có giá và phải trả giá đó một lần cho mỗi miếng mà nó đi qua. Khác biệt là số đường cắt có thể lên tới khoảng 10^5 mỗi hướng, nên đáp án phải dùng số 64 bit.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumCost(m: int, n: int, horizontalCut: int[], verticalCut: int[]) → int`

```text
m = 3, n = 2, horizontalCut = [1, 3], verticalCut = [5]
→ 13

m = 2, n = 2, horizontalCut = [7], verticalCut = [4]
→ 15

m = 1, n = 1, horizontalCut = [], verticalCut = []
→ 0
```

### Cách nghĩ

- **Ngây thơ:** quy hoạch động trên các hình chữ nhật con như phần I là bất khả thi với 10^5 đường cắt mỗi hướng.
- **Quan sát then chốt:** một đường ngang trả `giá * (số dải dọc đã có lúc cắt nó)`. Hệ số nhân này chỉ tăng theo thời gian, vì mỗi đường dọc được cắt làm tăng số dải dọc.
- Vì vậy đường đắt nên đi **trước**: cắt sớm thì hệ số nhỏ.
- **Chứng minh bằng đổi chỗ:** nếu trong thứ tự cắt có một đường rẻ `a` đứng ngay trước một đường đắt `b` khác hướng, đổi chỗ chúng thì `b` bớt trả một lần còn `a` trả thêm một lần, tổng thay đổi `a - b <= 0`. Hai đường cùng hướng kề nhau thì đổi chỗ không đổi gì. Lặp lại, ta đi tới thứ tự giảm dần theo giá mà không làm tăng chi phí.
- Kết luận: sắp xếp toàn bộ đường cắt theo giá giảm dần là đủ, không cần quy hoạch động.

### Kiến thức cần có trước

- Lời giải của [3218. Minimum Cost for Cutting Cake I](10-quy-hoach-dong.md#p3218).
- Sắp xếp, trộn hai dãy đã sắp xếp như [88. Merge Sorted Array](02-hai-con-tro.md#p0088).
- Tràn số: tổng có thể tới cỡ 10^3 * 10^5 * 10^5, vượt xa 32 bit.

### Ý tưởng và sơ đồ

Ví dụ `m = 2, n = 2`, ngang `[7]`, dọc `[4]`. So sánh hai thứ tự:

```mermaid
flowchart TD
    S["Bánh 2 x 2, rows = 1, cols = 1"] --> G1["Cắt ngang 7 trước<br/>trả 7 x 1 = 7"]
    G1 --> G2["Rồi dọc 4<br/>trả 4 x 2 = 8"]
    G2 --> R1(["Tổng 15: tối ưu"])
    S --> B1["Cắt dọc 4 trước<br/>trả 4 x 1 = 4"]
    B1 --> B2["Rồi ngang 7<br/>trả 7 x 2 = 14"]
    B2 --> R2(["Tổng 18: tệ hơn"])
```

Đường đắt nhất (giá 7) nên chịu hệ số 1, đường rẻ chịu hệ số 2.

Sơ đồ lập luận đổi chỗ:

```mermaid
flowchart LR
    X["... a rồi b ...<br/>(a < b, khác hướng)"] -- "đổi chỗ" --> Y["... b rồi a ..."]
    Y --> Z["b trả bớt 1 lần<br/>a trả thêm 1 lần<br/>chênh lệch a - b <= 0"]
```

### Các bước giải

1. Sắp xếp hai mảng giá.
2. Đặt `rows = cols = 1`, `cost = 0` (kiểu 64 bit).
3. Đi từ giá lớn nhất của cả hai mảng: đường ngang cộng `giá * cols` rồi `rows++`; đường dọc cộng `giá * rows` rồi `cols++`.
4. Trả về `cost`.

### Độ phức tạp

- **Thời gian:** O(m log m + n log n).
- **Bộ nhớ:** O(m + n) cho bản sao đã sắp xếp (hoặc O(1) nếu được sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Một bài "Hard" đôi khi chỉ là bài "Medium" với giới hạn lớn: lời giải tham lam đúng thì giới hạn không còn là vấn đề.
- Dấu hiệu của tham lam theo thứ tự: chi phí mỗi món bằng `giá * hệ số`, và hệ số tăng dần theo thời gian.
- Trong C#, nhân `int * long` để kết quả là `long`; đừng nhân hai `int` rồi mới ép kiểu.

### Bài nâng cao gợi ý

- [1547. Minimum Cost to Cut a Stick](10-quy-hoach-dong.md#p1547): chi phí theo độ dài đoạn bị cắt, cần quy hoạch động khoảng.
- [1465. Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts](#p1465): hai hướng cắt độc lập, kết quả là tích hai khoảng lớn nhất.
- [135. Candy](#p0135): một bài tham lam khác mà tính đúng đắn đến từ lập luận cục bộ giữa các phần tử kề nhau.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3228"></a>3228. Maximum Number of Operations to Move Ones to the End

**Độ khó:** Trung bình · **Tag:** String, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/) · [Lời giải 4 ngôn ngữ](../../medium/3228-maximum-number-of-operations-to-move-ones-to-the-end/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân. Mỗi thao tác chọn một ký tự `1` đứng ngay trước một `0`, rồi trượt nó sang phải cho đến khi gặp một `1` khác hoặc hết chuỗi. Tìm số thao tác **nhiều nhất** có thể thực hiện.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxOperations(s: string) → int`

```text
s = "1001101"
→ 4

s = "00111"
→ 0

s = "0"
→ 0
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng với một chiến lược nào đó. Mỗi thao tác tốn O(n) để trượt, và số thao tác có thể tới cỡ 10^9: không khả thi, chưa kể phải chọn chiến lược đúng.
- **Một thao tác làm gì?** Nó đưa một `1` vượt qua **đúng một khối số 0 liên tiếp**: sau khối đó là một `1` khác (hoặc hết chuỗi), nên `1` dừng ngay ở đó.
- **Chặn trên:** mỗi `1` vượt qua mỗi khối 0 nằm bên phải nó nhiều nhất một lần (nó không bao giờ đi lùi). Vậy số thao tác không vượt quá tổng, trên mọi khối 0, của **số chữ 1 đứng trước khối đó**.
- **Đạt được chặn trên:** xử lý các khối 0 từ trái sang phải. Khi tới khối thứ `k`, mọi chữ 1 bên trái đã dồn sát ngay trước nó; cho chữ 1 gần khối nhất trượt trước, rồi chữ kế tiếp, ... mỗi chữ 1 vượt khối bằng một thao tác riêng.
- Vậy đáp án = tổng số chữ 1 đứng trước mỗi khối 0. Tính được trong một lượt duyệt.

### Kiến thức cần có trước

- Đếm tích luỹ khi duyệt chuỗi (prefix count).
- Lập luận "chặn trên + chiến lược đạt chặn trên" để chứng minh tham lam.

### Ý tưởng và sơ đồ

Với `s = "1001101"`: các khối 0 bắt đầu tại chỉ số 1 (`"00"`) và chỉ số 5 (`"0"`).

```mermaid
flowchart LR
    A["i = 0: '1'<br/>ones = 1"] --> B["i = 1: '0' sau '1'<br/>khối mới, res += 1"]
    B --> C["i = 2: '0' cùng khối<br/>bỏ qua"]
    C --> D["i = 3, 4: '1', '1'<br/>ones = 3"]
    D --> E["i = 5: '0' sau '1'<br/>khối mới, res += 3"]
    E --> F["i = 6: '1'<br/>ones = 4"]
    F --> R(["res = 4"])
```

Chiến lược đạt tối đa trên khối thứ hai (ba chữ 1 đứng trước nó):

```mermaid
flowchart TD
    S0["0 0 1 1 1 0 1<br/>(sau khi xử lý khối 1)"] --> S1["0 0 1 1 0 1 1<br/>chữ 1 gần khối nhất trượt"]
    S1 --> S2["0 0 1 0 1 1 1"]
    S2 --> S3["0 0 0 1 1 1 1<br/>3 thao tác cho khối này"]
```

### Các bước giải

1. Duyệt chuỗi, giữ `ones` là số chữ 1 đã gặp.
2. Gặp `1`: tăng `ones`.
3. Gặp `0` mà ký tự trước nó là `1` (bắt đầu một khối 0 có chữ 1 phía trước): cộng `ones` vào đáp án.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đề hỏi số thao tác **nhiều nhất**, hãy tìm một chặn trên dễ đếm rồi chỉ ra chiến lược đạt nó.
- Đếm theo "đối tượng bị vượt qua" (khối 0) thay vì theo "đối tượng di chuyển" (chữ 1) thường cho công thức gọn hơn.
- Số 0 ở đầu chuỗi không có chữ 1 nào phía trước nên không đóng góp; điều kiện "ký tự trước là 1" tự xử lý trường hợp này.

### Bài nâng cao gợi ý

- [2380. Time Needed to Rearrange a Binary String](10-quy-hoach-dong.md#p2380): chữ 1 dịch chuyển trong chuỗi nhị phân, nhưng hỏi về thời gian khi mọi cặp đổi đồng thời.
- [1769. Minimum Number of Operations to Move All Balls to Each Box](18-mang-cong-don-va-cay-fenwick.md#p1769): tính tổng quãng đường di chuyển bằng đếm tích luỹ hai chiều.
- [3227. Vowels Game in a String](01-mang-va-bang-bam.md#p3227): một bài chuỗi khác mà lời giải nằm ở lập luận chứ không ở mô phỏng.

### Bài liên quan (cùng tag)

- [767. Reorganize String](#p0767) (Counting, Greedy, String)
- [1221. Split a String in Balanced Strings](04-xu-ly-chuoi.md#p1221) (Counting, Greedy, String)
- [1400. Construct K Palindrome Strings](04-xu-ly-chuoi.md#p1400) (Counting, Greedy, String)
- [2131. Longest Palindrome by Concatenating Two Letter Words](#p2131) (Counting, Greedy, String)
- [2182. Construct String With Repeat Limit](04-xu-ly-chuoi.md#p2182) (Counting, Greedy, String)
- [2384. Largest Palindromic Number](04-xu-ly-chuoi.md#p2384) (Counting, Greedy, String)

---

## <a id="p3264"></a>3264. Final Array State After K Multiplication Operations I

**Độ khó:** Dễ · **Tag:** Array, Math, Heap (Priority Queue), Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-i/) · [Lời giải 4 ngôn ngữ](../../easy/3264-final-array-state-after-k-multiplication-operations-i/)

### Bài toán hỏi gì

Lặp lại `k` lần: tìm giá trị nhỏ nhất trong mảng (nếu có nhiều, lấy cái đứng trước nhất) và nhân nó với `multiplier`. Trả về mảng sau `k` lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getFinalState(nums: int[], k: int, multiplier: int) → int[]`

```text
nums = [2, 1, 3, 5, 6], k = 5, multiplier = 2
→ [8, 4, 6, 5, 6]

nums = [1, 2], k = 3, multiplier = 4
→ [16, 8]

nums = [7], k = 10, multiplier = 5
→ [68359375]
```

### Cách nghĩ

- Đây là bài **mô phỏng**: đề đã mô tả chính xác từng bước, ta chỉ cần làm theo.
- Câu hỏi duy nhất là chi phí. Mảng tối đa 100 phần tử, `k` tối đa 10: mỗi lần quét tìm min tốn O(n), tổng O(k·n) = 1000 phép. Hoàn toàn đủ.
- Nếu `n` và `k` lớn, ta sẽ dùng **hàng đợi ưu tiên** chứa cặp `(giá trị, chỉ số)` để lấy min trong O(log n); cặp này cũng tự giải quyết luật "lấy chỉ số nhỏ nhất khi bằng nhau". Phiên bản II của bài đi xa hơn nữa.
- Chi tiết dễ sai: khi quét tìm min, chỉ cập nhật khi `nums[i] < nums[best]` (dấu **nhỏ hơn hẳn**), nhờ vậy giữ được chỉ số đầu tiên.

### Kiến thức cần có trước

- Duyệt mảng tìm giá trị nhỏ nhất và vị trí của nó.
- Biết khi nào mô phỏng trực tiếp là đủ nhanh: ước lượng số phép tính từ giới hạn đề.

### Ý tưởng và sơ đồ

Với `nums = [2, 1, 3, 5, 6]`, `k = 5`, `multiplier = 2`:

```mermaid
flowchart LR
    S["[2, 1, 3, 5, 6]"] --> A["min 1 ở chỉ số 1<br/>[2, 2, 3, 5, 6]"]
    A --> B["min 2 ở chỉ số 0<br/>[4, 2, 3, 5, 6]"]
    B --> C["min 2 ở chỉ số 1<br/>[4, 4, 3, 5, 6]"]
    C --> D["min 3 ở chỉ số 2<br/>[4, 4, 6, 5, 6]"]
    D --> E["min 4 ở chỉ số 0<br/>[8, 4, 6, 5, 6]"]
```

Ở bước thứ hai có hai số 2 (chỉ số 0 và 1); luật chọn chỉ số nhỏ hơn quyết định nhân phần tử đầu.

```mermaid
flowchart TD
    L["Còn lượt?"] -- "Có" --> F["Quét tìm best: chỉ đổi khi nums[i] < nums[best]"]
    F --> M["nums[best] *= multiplier"] --> L
    L -- "Hết" --> R(["Trả về nums"])
```

### Các bước giải

1. Lặp `k` lần.
2. Mỗi lần, `best = 0`; duyệt `i` từ 1, nếu `nums[i] < nums[best]` thì `best = i`.
3. `nums[best] *= multiplier`.
4. Trả về `nums`.

### Độ phức tạp

- **Thời gian:** O(k·n).
- **Bộ nhớ:** O(1) ngoài mảng.

### Sau bài này bạn nên biết

- Luôn ước lượng số phép tính từ giới hạn: nếu nhỏ, mô phỏng thẳng là lời giải tốt nhất vì rõ ràng và ít lỗi.
- Luật phá hòa "chỉ số nhỏ nhất" được bảo đảm bởi phép so sánh nhỏ hơn hẳn, hoặc bởi cặp `(giá trị, chỉ số)` trong heap.
- Với giới hạn lớn, mô phỏng phải đi kèm cấu trúc dữ liệu (heap) hoặc phát hiện chu kỳ.

### Bài nâng cao gợi ý

- [3266. Final Array State After K Multiplication Operations II](#p3266): `k` tới 10^9, cần phát hiện quy luật vòng tròn.
- [2530. Maximal Score After Applying K Operations](17-sap-xep-heap-chia-de-tri.md#p2530): lặp `k` lần lấy phần tử lớn nhất bằng heap.
- [1962. Remove Stones to Minimize the Total](17-sap-xep-heap-chia-de-tri.md#p1962): cùng mẫu "k lần biến đổi phần tử cực trị".

### Bài liên quan (cùng tag)

- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Array, Heap (Priority Queue), Math)
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Simulation)
- [1252. Cells with Odd Values in a Matrix](05-toan-va-bit.md#p1252) (Array, Math, Simulation)
- [1606. Find Servers That Handled Most Number of Requests](17-sap-xep-heap-chia-de-tri.md#p1606) (Array, Heap (Priority Queue), Simulation)
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Heap (Priority Queue), Math)
- [1686. Stone Game VI](#p1686) (Array, Heap (Priority Queue), Math)

---

## <a id="p3266"></a>3266. Final Array State After K Multiplication Operations II

**Độ khó:** Khó · **Tag:** Array, Heap (Priority Queue), Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3266-final-array-state-after-k-multiplication-operations-ii/)

### Bài toán hỏi gì

Cùng thao tác như phiên bản I (nhân phần tử nhỏ nhất đứng trước nhất với `multiplier`, lặp `k` lần), nhưng `k` có thể tới 10^9 và giá trị tăng rất nhanh, nên kết quả cuối lấy modulo `10^9 + 7`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getFinalState(nums: int[], k: int, multiplier: int) → int[]`

```text
nums = [2, 1, 3, 5, 6], k = 5, multiplier = 2
→ [8, 4, 6, 5, 6]

nums = [100000, 2000], k = 2, multiplier = 1000000
→ [999999307, 999999993]

nums = [5, 5, 5], k = 7, multiplier = 2
→ [40, 20, 20]
```

### Cách nghĩ

- **Ngây thơ:** mô phỏng bằng heap, O(k log n). Với `k = 10^9` là quá chậm; hơn nữa giá trị thật vượt mọi kiểu số, mà ta **không thể** lấy modulo trong lúc mô phỏng vì modulo phá hỏng phép so sánh.
- **Quan sát quá trình:** gọi `mx` là max ban đầu. Trong pha đầu ta chỉ nhân một phần tử khi `giá trị · multiplier ≤ mx`, nên **mọi giá trị luôn ≤ mx**. Đến lúc `min · multiplier > mx`, quá trình trở nên đều đặn:
  - Phần tử nhỏ nhất sau khi nhân trở nên **lớn hơn mọi phần tử khác** (vì chúng đều ≤ mx), nên nó xuống cuối hàng.
  - Phần tử kế tiếp theo thứ tự `(giá trị, chỉ số)` cũng vậy, và cứ thế. Sau `n` lượt, mọi phần tử bị nhân đúng một lần và thứ tự tương đối giữ nguyên. Các phép nhân diễn ra **xoay vòng** theo thứ tự đã sắp xếp.
- Vậy chia làm hai pha:
  1. **Mô phỏng bằng heap** cho đến khi `min · multiplier > mx` (hoặc hết `k`). Mỗi phần tử chỉ bị nhân khoảng `log_multiplier(mx)` lần trong pha này, nên tối đa cỡ 30·n bước.
  2. **Xoay vòng:** sắp xếp theo `(giá trị, chỉ số)`. Với `k` lượt còn lại, mỗi phần tử nhận `k / n` lần nhân, và `k % n` phần tử đầu tiên nhận thêm một lần. Dùng lũy thừa nhanh theo modulo.
- Trường hợp `multiplier = 1`: không gì thay đổi, trả về ngay (nếu không, pha 1 sẽ chạy mãi).

### Kiến thức cần có trước

- Hàng đợi ưu tiên với khóa ghép `(giá trị, chỉ số)`, như trong [3264. Final Array State After K Multiplication Operations I](#p3264).
- Lũy thừa nhanh theo modulo, như [50. Pow(x, n)](05-toan-va-bit.md#p0050).
- Kỹ năng phát hiện chu kỳ/quy luật để bỏ qua mô phỏng dài.

### Ý tưởng và sơ đồ

Hai pha của thuật toán:

```mermaid
flowchart TD
    S["multiplier = 1?"] -- "Có" --> R0(["Trả về nums"])
    S -- "Không" --> H["Heap (giá trị, chỉ số)"]
    H --> Q{"k > 0 và min · multiplier ≤ mx?"}
    Q -- "Có" --> P["Lấy min, nhân, đẩy lại; k -= 1"] --> Q
    Q -- "Không" --> O["Sắp xếp theo (giá trị, chỉ số)"]
    O --> F["full = k / n, extra = k % n"]
    F --> A(["Vị trí pos nhận multiplier^(full + 1 nếu pos < extra)<br/>tính theo mod 10^9 + 7"])
```

Ví dụ `nums = [3, 1, 2]`, `multiplier = 3`, `k = 20`, `mx = 3`:

```mermaid
flowchart LR
    A["[3, 1, 2]"] --> B["1 · 3 = 3 ≤ 3: nhân<br/>[3, 3, 2], còn 19 lượt"]
    B --> C["min 2 · 3 = 6 > 3<br/>dừng pha 1"]
    C --> D["Thứ tự: (2, chỉ số 2), (3, chỉ số 0), (3, chỉ số 1)<br/>full = 19 / 3 = 6, extra = 1"]
    D --> E(["chỉ số 2 nhận 7 lần, hai số kia 6 lần<br/>[2187, 2187, 4374]"])
```

### Các bước giải

1. Nếu `multiplier == 1`, trả về `nums`.
2. Đưa mọi `(nums[i], i)` vào heap nhỏ nhất; trong khi `k > 0` và `đỉnh · multiplier <= mx`: lấy ra, nhân, đẩy lại, giảm `k`.
3. Sắp xếp các phần tử trong heap; `full = k / n`, `extra = k % n`, `base = multiplier^full mod p`.
4. Phần tử ở vị trí `pos` có kết quả `giá trị mod p · base (· multiplier nếu pos < extra) mod p`, ghi về chỉ số gốc.

### Độ phức tạp

- **Thời gian:** O(n log n · log mx) cho pha mô phỏng, cộng O(n log n + log k).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi số lần lặp khổng lồ, hãy tìm thời điểm quá trình **ổn định thành chu kỳ** rồi tính phần còn lại bằng công thức.
- Không lấy modulo trước khi còn cần so sánh giá trị: modulo chỉ áp dụng ở pha cuối, khi thứ tự đã cố định.
- Trong pha 1, giá trị không vượt `mx · multiplier ≤ 10^15`: vừa 64 bit, và vẫn chính xác với số thực của JavaScript (dưới 2^53). Phép nhân modulo trong JS cần `BigInt`.
- Đừng quên trường hợp `multiplier = 1` gây vòng lặp vô hạn.

### Bài nâng cao gợi ý

- [2530. Maximal Score After Applying K Operations](17-sap-xep-heap-chia-de-tri.md#p2530): k thao tác trên phần tử cực trị bằng heap.
- [372. Super Pow](05-toan-va-bit.md#p0372): lũy thừa modulo với số mũ rất lớn.
- [957. Prison Cells After N Days](05-toan-va-bit.md#p0957): mô phỏng đến khi lặp chu kỳ rồi nhảy thẳng tới đáp án.

### Bài liên quan (cùng tag)

- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094) (Array, Heap (Priority Queue), Simulation)
- [1606. Find Servers That Handled Most Number of Requests](17-sap-xep-heap-chia-de-tri.md#p1606) (Array, Heap (Priority Queue), Simulation)
- [1801. Number of Orders in the Backlog](17-sap-xep-heap-chia-de-tri.md#p1801) (Array, Heap (Priority Queue), Simulation)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Heap (Priority Queue), Simulation)
- [2402. Meeting Rooms III](17-sap-xep-heap-chia-de-tri.md#p2402) (Array, Heap (Priority Queue), Simulation)
- [2462. Total Cost to Hire K Workers](17-sap-xep-heap-chia-de-tri.md#p2462) (Array, Heap (Priority Queue), Simulation)

---

## <a id="p3273"></a>3273. Minimum Amount of Damage Dealt to Bob

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-amount-of-damage-dealt-to-bob/) · [Lời giải 4 ngôn ngữ](../../hard/3273-minimum-amount-of-damage-dealt-to-bob/)

### Bài toán hỏi gì

Bob đối mặt với nhiều kẻ địch. Mỗi giây, mọi kẻ địch còn sống đánh Bob một lượng sát thương riêng của nó, sau đó Bob chém một kẻ địch còn sống, trừ `power` máu. Chọn thứ tự chém để tổng sát thương Bob phải nhận là nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDamage(power: int, damage: int[], health: int[]) → int`

```text
power = 4, damage = [1, 2, 3, 4], health = [4, 5, 6, 8]
→ 39

power = 1, damage = [1, 1, 1, 1], health = [1, 2, 3, 4]
→ 20

power = 8, damage = [40], health = [59]
→ 320
```

### Cách nghĩ

- **Quan sát 1: không bao giờ nên đổi mục tiêu giữa chừng.** Kẻ địch `i` cần đúng `t_i = ceil(health_i / power)` nhát chém. Nếu đang chém dở mà chuyển sang người khác, kẻ đầu vẫn sống thêm mà không ai chết sớm hơn. Vậy lời giải tối ưu là chém dứt điểm từng kẻ, và câu hỏi chỉ còn: **thứ tự nào?**
- **Mô hình hóa:** nếu kẻ `i` chết tại thời điểm `T_i` (tổng `t` của nó và mọi kẻ đứng trước), nó gây `damage_i · T_i`. Đây đúng là bài lập lịch kinh điển "tối thiểu tổng thời gian hoàn thành có trọng số".
- **Ngây thơ:** thử mọi thứ tự, n! cách. Không thể.
- **Lập luận đổi chỗ (exchange argument), câu hỏi then chốt:** xét hai kẻ liền nhau `a` rồi `b`. Đổi chỗ chúng không ảnh hưởng ai khác. Trước khi đổi, phần của hai kẻ là `d_a · t_a + d_b · (t_a + t_b)` (tính từ mốc chung); sau khi đổi là `d_b · t_b + d_a · (t_a + t_b)`. Hiệu là `d_b · t_a - d_a · t_b`. Vậy `a` nên đứng trước khi `d_a · t_b > d_b · t_a`, tức là tỉ số **sát thương / thời gian** của `a` lớn hơn.
- Một thứ tự tối ưu không thể có cặp liền nhau "sai thứ tự", nên sắp xếp theo `d / t` giảm dần là tối ưu. So sánh bằng nhân chéo để khỏi dùng số thực.

### Kiến thức cần có trước

- Sắp xếp với hàm so sánh tự định nghĩa: [179. Largest Number](#p0179).
- Kỹ thuật chứng minh tham lam bằng đổi chỗ hai phần tử kề nhau.
- Phép chia làm tròn lên `(h + p - 1) / p`.

### Ý tưởng và sơ đồ

Với `power = 4`, `damage = [1, 2, 3, 4]`, `health = [4, 5, 6, 8]`: thời gian cần `t = [1, 2, 2, 2]`, tỉ số `d / t = [1, 1, 1.5, 2]`. Thứ tự tối ưu: kẻ 3, kẻ 2, rồi kẻ 0 và kẻ 1 (đồng hạng, thứ tự nào cũng được).

```mermaid
flowchart LR
    A["Kẻ 3: d = 4, t = 2<br/>chết lúc 2<br/>gây 4 · 2 = 8"] --> B["Kẻ 2: d = 3, t = 2<br/>chết lúc 4<br/>gây 3 · 4 = 12"]
    B --> C["Kẻ 0: d = 1, t = 1<br/>chết lúc 5<br/>gây 1 · 5 = 5"]
    C --> D["Kẻ 1: d = 2, t = 2<br/>chết lúc 7<br/>gây 2 · 7 = 14"]
    D --> R(["Tổng 39"])
```

Phép thử đổi chỗ hai kẻ liền nhau:

```mermaid
flowchart TD
    P["Hai kẻ liền nhau: a rồi b"] --> Q{"d_a · t_b > d_b · t_a ?"}
    Q -- "Có" --> K["Giữ nguyên: a trước tốt hơn"]
    Q -- "Không" --> S["Đổi chỗ không làm tệ hơn"]
    K --> C(["Sắp xếp theo d / t giảm dần"])
    S --> C
```

### Các bước giải

1. Tính `t_i = ceil(health_i / power)` cho mọi kẻ địch.
2. Sắp xếp chỉ số sao cho `a` đứng trước `b` khi `d_a · t_b > d_b · t_a`.
3. Duyệt theo thứ tự đó, cộng dồn `elapsed += t_i` và `answer += d_i · elapsed`.
4. Trả về `answer` (64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n) cho phép sắp xếp.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- **Lập luận đổi chỗ** là cách chuẩn để tìm và chứng minh thứ tự tham lam: so sánh chi phí của `ab` và `ba`, rút ra khóa sắp xếp.
- Quy tắc "trọng số / thời gian giảm dần" (Smith's rule) giải mọi bài tối thiểu tổng thời gian hoàn thành có trọng số trên một máy.
- So sánh phân số bằng **nhân chéo** để tránh sai số số thực; ở đây tích tối đa 10^8, vừa 32 bit.
- Tổng sát thương có thể rất lớn (tới cỡ 10^18 trong trường hợp xấu nhất): dùng `long`.

### Bài nâng cao gợi ý

- [1665. Minimum Initial Energy to Finish Tasks](#p1665): tìm thứ tự làm việc bằng lập luận đổi chỗ, khóa là `minimum - actual`.
- [2136. Earliest Possible Day of Full Bloom](#p2136): lập lịch trồng cây, đổi chỗ cho ra "cây lớn lâu trồng trước".
- [630. Course Schedule III](#p0630): lập lịch có hạn chót, tham lam kèm heap.
- [179. Largest Number](#p0179): khóa sắp xếp lấy từ việc so sánh hai cách ghép `ab` và `ba`.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3301"></a>3301. Maximize the Total Height of Unique Towers

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/) · [Lời giải 4 ngôn ngữ](../../medium/3301-maximize-the-total-height-of-unique-towers/)

### Bài toán hỏi gì

Mỗi tòa tháp có một giới hạn chiều cao. Gán cho mỗi tòa một chiều cao nguyên dương không vượt giới hạn của nó, sao cho mọi chiều cao đều khác nhau, và tổng chiều cao lớn nhất. Nếu không gán được thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumTotalSum(maximumHeight: int[]) → int`

```text
maximumHeight = [2, 3, 4, 3]
→ 10

maximumHeight = [15, 10]
→ 25

maximumHeight = [2, 2, 1]
→ -1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách gán, số trường hợp bùng nổ theo cấp số nhân.
- **Ai nên được chọn trước?** Tòa có giới hạn lớn nhất có "nhiều chỗ" nhất. Nếu xử lý từ giới hạn lớn đến nhỏ, mỗi tòa chỉ cần né những chiều cao đã dùng, và những chiều cao đó đều lớn hơn hoặc bằng chiều cao nó sẽ nhận.
- **Quy tắc tham lam:** sau khi sắp giảm dần, tòa đầu lấy đúng giới hạn của nó. Mỗi tòa tiếp theo lấy `min(giới hạn của nó, chiều cao vừa gán - 1)`. Đây là giá trị lớn nhất còn trống mà nó được phép dùng.
- **Vì sao không thiệt:** các tòa phía sau có giới hạn không lớn hơn, nên chúng chỉ dùng những giá trị nhỏ hơn. Lấy giá trị cao nhất có thể cho tòa hiện tại không bao giờ "chiếm chỗ" của tòa sau một cách bất lợi: lập luận đổi chỗ (exchange argument) cho thấy mọi lời giải tối ưu có thể biến đổi về lời giải tham lam.
- **Khi nào thất bại:** nếu chiều cao gán được rơi xuống 0 thì không còn số nguyên dương nào trống, trả `-1`.

### Kiến thức cần có trước

- Sắp xếp và tham lam theo thứ tự.
- Lập luận đổi chỗ để chứng minh tham lam đúng.
- Số nguyên 64 bit cho tổng lớn (tới khoảng 10^14).

### Ý tưởng và sơ đồ

Với `maximumHeight = [2, 3, 4, 3]`, sắp giảm dần thành `[4, 3, 3, 2]`:

```mermaid
flowchart LR
    A["h = 4, cap = vô cùng<br/>gán 4"] --> B["h = 3, cap = 3<br/>gán 3"]
    B --> C["h = 3, cap = 2<br/>gán 2"]
    C --> D["h = 2, cap = 1<br/>gán 1"]
    D --> R(["Tổng = 10"])
```

Với `[2, 2, 1]`: gán 2, rồi 1, rồi tòa cuối chỉ còn `min(1, 0) = 0`, không hợp lệ, đáp án `-1`.

```mermaid
flowchart TD
    S["Sắp giảm dần, cap = vô cùng"] --> L["Lấy h tiếp theo"]
    L --> C["cur = min(h, cap)"]
    C --> Q{"cur <= 0?"}
    Q -- "Có" --> F(["Trả về -1"])
    Q -- "Không" --> U["total += cur, cap = cur - 1"]
    U --> M{"Còn tòa?"}
    M -- "Có" --> L
    M -- "Không" --> R(["Trả về total"])
```

### Các bước giải

1. Sắp các giới hạn theo thứ tự giảm dần.
2. Đặt `cap` là vô cùng, `total = 0`.
3. Với mỗi giới hạn `h`: `cur = min(h, cap)`; nếu `cur <= 0` trả `-1`; cộng `cur` vào tổng; `cap = cur - 1`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần duyệt O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp (hoặc O(1) nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Bài "gán giá trị phân biệt dưới một giới hạn" thường giải bằng **sắp xếp rồi đẩy xuống từng bậc**.
- Hướng xử lý quan trọng: ở đây đi từ lớn xuống nhỏ để tối đa tổng. Bài tối thiểu số lần tăng để mọi phần tử khác nhau thì đi từ nhỏ lên lớn.
- Đừng quên kiểm tra giá trị chạm 0, đó là dấu hiệu không có lời giải.
- Tổng có thể vượt 32 bit.

### Bài nâng cao gợi ý

- [945. Minimum Increment to Make Array Unique](#p0945): cùng ý "làm cho các giá trị khác nhau", nhưng đẩy lên với chi phí nhỏ nhất.
- [1647. Minimum Deletions to Make Character Frequencies Unique](#p1647): sắp tần suất giảm dần và hạ từng bậc, gần như cùng vòng lặp.
- [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam sau khi sắp xếp, ghép phần tử lớn với nhu cầu lớn.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3362"></a>3362. Zero Array Transformation III

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue), Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/zero-array-transformation-iii/) · [Lời giải 4 ngôn ngữ](../../medium/3362-zero-array-transformation-iii/)

### Bài toán hỏi gì

Mỗi truy vấn là một đoạn `[l, r]` cho phép giảm mỗi chỉ số trong đoạn tối đa 1 đơn vị. Hãy bỏ đi nhiều truy vấn nhất có thể sao cho các truy vấn còn lại vẫn đưa được mảng về toàn 0; trả về số truy vấn bỏ được, hoặc -1 nếu kể cả giữ tất cả cũng không đủ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxRemoval(nums: int[], queries: int[][]) → int`

```text
nums = [2, 0, 2], queries = [[0, 2], [0, 2], [1, 1]]
→ 1

nums = [1, 1, 1, 1], queries = [[1, 3], [0, 2], [1, 3], [1, 2]]
→ 2

nums = [1, 2, 3, 4], queries = [[0, 3]]
→ -1
```

### Cách nghĩ

- **Đổi câu hỏi:** bỏ nhiều nhất tương đương **giữ ít nhất**. Một tập truy vấn giữ lại hợp lệ khi mỗi chỉ số `i` được ít nhất `nums[i]` truy vấn phủ (giống [3355. Zero Array Transformation I](18-mang-cong-don-va-cay-fenwick.md#p3355)).
- **Ngây thơ:** thử mọi tập con, 2^q. Không khả thi.
- **Quét trái sang phải và tham lam:** đi tới chỉ số `i`, các chỉ số bên trái đã được thỏa mãn. Nếu `i` còn thiếu, ta **bắt buộc** phải giữ thêm một truy vấn chưa giữ và chứa `i`. Chọn cái nào?
  - Mọi ứng viên đều đã bắt đầu (có `l <= i`), nên với phần bên trái thì chúng như nhau (bên trái đã xong).
  - Chúng chỉ khác nhau ở **độ vươn sang phải**. Truy vấn có `r` lớn hơn phủ được mọi chỉ số tương lai mà truy vấn `r` nhỏ hơn phủ, và nhiều hơn. Vậy chọn truy vấn có `r` **lớn nhất** không bao giờ thiệt (lập luận trao đổi).
- Cấu trúc dữ liệu cho "lấy `r` lớn nhất trong các truy vấn đã bắt đầu": **max-heap**. Sắp xếp truy vấn theo `l`, đẩy dần vào heap khi `i` đi qua `l`.
- Nếu đỉnh heap có `r < i` thì không truy vấn nào còn phủ được `i`: trả về -1. Phần phủ của các truy vấn đã giữ được cộng qua mảng hiệu.

### Kiến thức cần có trước

- Mảng hiệu, xem [3355. Zero Array Transformation I](18-mang-cong-don-va-cay-fenwick.md#p3355).
- Hàng đợi ưu tiên (heap); trong JS/TS phải tự cài đặt heap nhị phân.
- Tham lam "chọn khoảng vươn xa nhất" như [1326. Minimum Number of Taps to Open to Water a Garden](#p1326).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    I["Tới chỉ số i<br/>cover += diff[i]"] --> P["Đẩy r của mọi truy vấn có l <= i vào max-heap"]
    P --> Q{"cover >= nums[i] ?"}
    Q -- "Có" --> N["Sang i + 1"]
    Q -- "Không" --> H{"Heap rỗng hoặc đỉnh r < i ?"}
    H -- "Đúng" --> F(["Trả về -1"])
    H -- "Sai" --> K["Lấy r lớn nhất, giữ truy vấn đó<br/>cover += 1, diff[r + 1] -= 1"]
    K --> Q
```

Lần theo `nums = [1, 1, 1, 1]`, truy vấn `[1,3]`, `[0,2]`, `[1,3]`, `[1,2]` (sắp theo `l`: `[0,2]`, `[1,2]`, `[1,3]`, `[1,3]`):

```mermaid
flowchart LR
    A["i = 0: heap {2}<br/>thiếu: giữ r = 2"] --> B["i = 1: heap {2, 3, 3}<br/>cover 1, đủ"]
    B --> C["i = 2: cover 1, đủ"]
    C --> D["i = 3: cover 0, thiếu<br/>giữ r = 3"]
    D --> R(["Giữ 2, bỏ được 4 - 2 = 2"])
```

### Các bước giải

1. Sắp xếp truy vấn theo `l`; chuẩn bị `diff` dài `n + 1`, `cover = 0`, `kept = 0`.
2. Với mỗi `i`: cộng `diff[i]` vào `cover`; đẩy `r` của các truy vấn có `l <= i` vào max-heap.
3. Trong khi `cover < nums[i]`: nếu heap rỗng hoặc đỉnh `< i` thì trả về -1; ngược lại lấy đỉnh `r`, `cover += 1`, `diff[r + 1] -= 1`, `kept += 1`.
4. Trả về `q - kept`.

### Độ phức tạp

- **Thời gian:** O(n + q log q) cho sắp xếp và heap.
- **Bộ nhớ:** O(n + q).

### Sau bài này bạn nên biết

- "Bỏ nhiều nhất" thường dễ nghĩ hơn khi đổi thành "giữ ít nhất".
- Mẫu tham lam kinh điển với khoảng: quét theo vị trí, trong các khoảng đã mở chọn khoảng **kết thúc muộn nhất** để phủ (hoặc sớm nhất để lên lịch, như bài sự kiện).
- Kết hợp heap với mảng hiệu: heap chọn khoảng, mảng hiệu ghi nhận phần phủ cho tương lai.
- Một truy vấn bị loại khỏi heap chỉ khi được giữ; những truy vấn có `r < i` còn nằm trong heap là vô dụng, nên khi đỉnh đã `< i` thì toàn heap đều vô dụng.

### Bài nâng cao gợi ý

- [1353. Maximum Number of Events That Can Be Attended](#p1353): quét theo ngày, heap theo ngày kết thúc, chọn sự kiện kết thúc sớm nhất.
- [871. Minimum Number of Refueling Stops](#p0871): chỉ "dùng" trạm xăng khi bị buộc, chọn trạm tốt nhất bằng heap.
- [1326. Minimum Number of Taps to Open to Water a Garden](#p1326): phủ đoạn bằng ít khoảng nhất, chọn khoảng vươn xa nhất.
- [3356. Zero Array Transformation II](08-tim-kiem-nhi-phan.md#p3356): cùng họ, nhưng phải dùng truy vấn theo thứ tự.

### Bài liên quan (cùng tag)

- [2406. Divide Intervals Into Minimum Number of Groups](17-sap-xep-heap-chia-de-tri.md#p2406) (Array, Greedy, Heap (Priority Queue), Prefix Sum, Sorting, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](#p2234) (Array, Greedy, Prefix Sum, Sorting, Two Pointers)
- [3645. Maximum Total from Optimal Activation Order](02-hai-con-tro.md#p3645) (Array, Greedy, Heap (Priority Queue), Sorting, Two Pointers)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting, Two Pointers)
- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p3397"></a>3397. Maximum Number of Distinct Elements After Operations

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/) · [Lời giải 4 ngôn ngữ](../../medium/3397-maximum-number-of-distinct-elements-after-operations/)

### Bài toán hỏi gì

Mỗi phần tử của mảng được cộng thêm một số nguyên trong khoảng `[-k, k]`, nhiều nhất một lần. Hỏi sau khi biến đổi, mảng có tối đa bao nhiêu giá trị phân biệt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxDistinctElements(nums: int[], k: int) → int`

```text
nums = [1, 2, 2, 3, 3, 4], k = 2
→ 6

nums = [4, 4, 4, 4], k = 1
→ 3

nums = [1], k = 0
→ 1
```

### Cách nghĩ

- **Mô hình lại:** phần tử `x` có thể rơi vào bất kỳ số nguyên nào trong đoạn `[x - k, x + k]`. Bài toán thành: gán cho mỗi đoạn một điểm nguyên trong nó, sao cho số điểm **khác nhau** nhiều nhất. Mỗi đoạn hoặc chiếm một điểm riêng, hoặc "chịu trùng" (không đóng góp).
- **Ngây thơ:** thử mọi lựa chọn là `(2k+1)^n`, vô vọng.
- **Câu hỏi then chốt:** nếu xử lý các đoạn theo thứ tự tăng dần, mỗi đoạn nên lấy điểm nào? Lấy **điểm tự do nhỏ nhất** còn nằm trong đoạn: `max(last + 1, x - k)`, với `last` là điểm lớn nhất đã dùng.
- **Vì sao tham lam đúng:** các đoạn có cùng độ dài `2k`, nên sắp theo đầu trái cũng là sắp theo đầu phải. Đoạn đến sau luôn có đầu phải không nhỏ hơn, nên để lại càng nhiều chỗ phía trên càng tốt. Chọn điểm nhỏ nhất có thể không bao giờ làm hại các đoạn sau (lập luận trao đổi quen thuộc của bài lập lịch đoạn).
- Nếu ngay cả điểm nhỏ nhất đó vượt `x + k`, đoạn này đã bị lấp kín, nó chỉ có thể trùng giá trị nào đó: bỏ qua.

### Kiến thức cần có trước

- Sắp xếp và tham lam trên đoạn: [435. Non-overlapping Intervals](#p0435), [452. Minimum Number of Arrows to Burst Balloons](#p0452).
- Lập luận trao đổi (exchange argument) để chứng minh tham lam.
- Chú ý tràn số: `x + k` có thể tới 2·10^9.

### Ý tưởng và sơ đồ

Ví dụ `nums = [4,4,4,4]`, `k = 1`: mỗi đoạn là `[3, 5]`.

```mermaid
flowchart LR
    A["x=4: đoạn [3,5]<br/>cand = max(-inf+1, 3) = 3<br/>lấy 3"] --> B["x=4: cand = max(4, 3) = 4<br/>lấy 4"]
    B --> C["x=4: cand = max(5, 3) = 5<br/>lấy 5"]
    C --> D["x=4: cand = 6 > 5<br/>bỏ qua"]
    D --> R(["3 giá trị phân biệt"])
```

Quy tắc cho mỗi phần tử sau khi sắp xếp:

```mermaid
flowchart TD
    X["Phần tử x (đã sắp xếp)"] --> C["cand = max(last + 1, x - k)"]
    C --> Q{"cand <= x + k ?"}
    Q -- "Có" --> T["count += 1<br/>last = cand"]
    Q -- "Không" --> S["Đoạn đã kín: bỏ qua"]
```

### Các bước giải

1. Sắp xếp `nums` tăng dần.
2. `last = -∞`, `count = 0`.
3. Với mỗi `x`: `cand = max(last + 1, x - k)`; nếu `cand <= x + k` thì `count += 1`, `last = cand`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, quét O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- "Mỗi phần tử dịch được trong một khoảng" = mỗi phần tử là một **đoạn**; nhiều bài tham lam bắt đầu từ cách nhìn này.
- Tham lam "lấy chỗ trống nhỏ nhất" trên các đoạn sắp xếp theo đầu phải là mẫu kinh điển.
- Dùng kiểu 64 bit khi cộng hai số cỡ 10^9.

### Bài nâng cao gợi ý

- [945. Minimum Increment to Make Array Unique](#p0945): chỉ được tăng, đếm chi phí để mọi giá trị phân biệt; cùng ý "lấy chỗ trống kế tiếp".
- [452. Minimum Number of Arrows to Burst Balloons](#p0452): tham lam trên đoạn sắp theo đầu phải.
- [435. Non-overlapping Intervals](#p0435): lập luận trao đổi cho lựa chọn đoạn.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3424"></a>3424. Minimum Cost to Make Arrays Identical

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-make-arrays-identical/) · [Lời giải 4 ngôn ngữ](../../medium/3424-minimum-cost-to-make-arrays-identical/)

### Bài toán hỏi gì

Cần biến mảng `arr` thành đúng mảng `brr`. Có hai loại thao tác: cắt `arr` thành các đoạn liên tiếp rồi xếp lại thứ tự các đoạn (tốn cố định `k`), và cộng/trừ một phần tử một lượng `x` (tốn `x`). Tìm tổng chi phí nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCost(arr: int[], brr: int[], k: int) → int`

```text
arr = [-7, 9, 5], brr = [7, -2, -5], k = 2
→ 13

arr = [2, 1], brr = [2, 1], k = 0
→ 0

arr = [5], brr = [-5], k = 100
→ 10
```

### Cách nghĩ

- **Thao tác sắp xếp lại mạnh tới đâu?** Cắt thành các đoạn dài 1 thì xếp lại được thành **bất kỳ hoán vị nào**. Vậy một lần sắp xếp đã đủ mọi thứ; làm lần thứ hai chỉ tốn thêm `k` vô ích.
- Từ đó chỉ còn **hai kế hoạch**:
  - Không sắp xếp: chỉnh từng vị trí, tốn `Σ |arr[i] - brr[i]|`.
  - Sắp xếp một lần: trả `k`, rồi tự chọn cách ghép mỗi phần tử của `arr` với một phần tử của `brr` sao cho tổng chênh lệch nhỏ nhất.
- **Ghép thế nào là tốt nhất?** Ghép theo thứ tự đã sắp xếp: nhỏ nhất với nhỏ nhất, ... Lý do: nếu có hai cặp "chéo nhau" (`a1 < a2` nhưng ghép `a1` với `b2 > b1`), đổi chéo lại không làm tổng `|a - b|` tăng. Đây là lập luận trao đổi kinh điển.
- Đáp án là kế hoạch rẻ hơn.

### Kiến thức cần có trước

- Sắp xếp, lập luận trao đổi (exchange argument).
- Tính chất ghép cặp tối thiểu tổng `|a - b|` bằng sắp xếp hai dãy.

### Ý tưởng và sơ đồ

Ví dụ `arr = [-7, 9, 5]`, `brr = [7, -2, -5]`, `k = 2`:

```mermaid
flowchart TD
    S["arr = [-7, 9, 5]<br/>brr = [7, -2, -5]"] --> P1["Kế hoạch 1: chỉnh tại chỗ<br/>14 + 11 + 10 = 35"]
    S --> P2["Kế hoạch 2: trả k = 2, ghép theo thứ tự sắp xếp<br/>[-7, 5, 9] với [-5, -2, 7]<br/>2 + 7 + 2 = 11"]
    P1 --> M(["min(35, 2 + 11) = 13"])
    P2 --> M
```

Vì sao ghép chéo không bao giờ tốt hơn:

```mermaid
flowchart LR
    X["a1 ≤ a2, b1 ≤ b2"] --> C["Ghép chéo: a1-b2, a2-b1"]
    X --> T["Ghép thẳng: a1-b1, a2-b2"]
    C --> R["|a1-b1| + |a2-b2| ≤ |a1-b2| + |a2-b1|<br/>nên ghép thẳng luôn không tệ hơn"]
    T --> R
```

### Các bước giải

1. `direct = Σ |arr[i] - brr[i]|`.
2. Sắp xếp bản sao của hai mảng; `matched = Σ |a[i] - b[i]|`.
3. Trả về `min(direct, k + matched)`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp.
- **Bộ nhớ:** O(n) cho hai bản sao.

### Sau bài này bạn nên biết

- Trước khi tối ưu, hãy hỏi "thao tác này mạnh tới mức nào?": ở đây một lần sắp xếp cho mọi hoán vị, nên số lần dùng chỉ là 0 hoặc 1.
- Ghép hai dãy để tổng `|a - b|` nhỏ nhất: sắp xếp cả hai rồi ghép theo thứ tự.
- Tổng có thể tới khoảng 2·10^10 và `k` cũng vậy: dùng kiểu 64 bit.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): tổng `|a - x|` nhỏ nhất, dùng trung vị.
- [2033. Minimum Operations to Make a Uni-Value Grid](#p2033): cùng ý trung vị, thêm điều kiện chia hết.
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448): chi phí có trọng số, cần trung vị có trọng số hoặc tìm kiếm tam phân.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3440"></a>3440. Reschedule Meetings for Maximum Free Time II

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/reschedule-meetings-for-maximum-free-time-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3440-reschedule-meetings-for-maximum-free-time-ii/)

### Bài toán hỏi gì

Có các cuộc họp không chồng nhau trong khoảng `[0, eventTime]`, cuộc thứ `i` từ `startTime[i]` tới `endTime[i]`. Ta được dời tối đa **một** cuộc họp, giữ nguyên thời lượng, tới **bất kỳ chỗ trống nào** đủ rộng trong khoảng đó (không cần giữ thứ tự các cuộc họp). Tìm khoảng thời gian trống liên tục dài nhất có thể có.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxFreeTime(eventTime: int, startTime: int[], endTime: int[]) → int`

```text
eventTime = 5, startTime = [1, 3], endTime = [2, 5]
→ 2

eventTime = 10, startTime = [0, 7, 9], endTime = [1, 8, 10]
→ 7

eventTime = 10, startTime = [0, 3, 7, 9], endTime = [1, 4, 8, 10]
→ 6
```

### Cách nghĩ

- **Ngây thơ:** với mỗi cuộc họp, thử mọi vị trí mới rồi tính lại khoảng trống dài nhất: O(n²) hoặc tệ hơn.
- **Nhìn theo khoảng trống** như phần I: cuộc họp `i` nằm giữa `gaps[i]` và `gaps[i+1]`.
- **Hai khả năng khi dời cuộc họp `i` (độ dài `d`):**
  - Đẩy nó sát sang một bên: hai khoảng trống kề nhau nhập lại, được `gaps[i] + gaps[i+1]`.
  - Nhấc nó **ra hẳn chỗ khác**: cả phần nó chiếm cũng trống, được `gaps[i] + gaps[i+1] + d`. Nhưng chỉ làm được nếu có một khoảng trống **khác** (không phải hai khoảng kề nó) rộng ít nhất `d`.
- **Câu hỏi then chốt:** làm sao trả lời "có khoảng trống nào ngoài `gaps[i]`, `gaps[i+1]` mà ≥ d không?" trong O(1)? Phần "ngoài" gồm một tiền tố `gaps[0..i-1]` và một hậu tố `gaps[i+2..n]`. Chỉ cần **max tiền tố** và **max hậu tố** tính sẵn.

### Kiến thức cần có trước

- [3439. Reschedule Meetings for Maximum Free Time I](03-cua-so-truot.md#p3439): cách biến cuộc họp thành mảng khoảng trống.
- Mảng max tiền tố / max hậu tố, như trong [42. Trapping Rain Water](02-hai-con-tro.md#p0042).

### Ý tưởng và sơ đồ

Ví dụ `eventTime = 10`, các cuộc họp `[0,1]`, `[3,4]`, `[7,8]`, `[9,10]`. Khoảng trống `gaps = [0, 2, 3, 1, 0]`.

```mermaid
flowchart LR
    G["gaps = [0, 2, 3, 1, 0]"] --> M1["Họp [3,4], d = 1<br/>kề: 2 + 3 = 5"]
    M1 --> Q{"Ngoài 2 ô kề có ô ≥ 1?<br/>trái: max 0, phải: max 1"}
    Q -- "Có (ô 1 bên phải)" --> V["5 + 1 = 6"]
    V --> R(["Đáp án 6"])
```

Cuộc họp `[3,4]` được chuyển vào khoảng `[8,9]`, để lại khoảng trống `[1,7]` dài 6.

```mermaid
flowchart TD
    I["Cuộc họp i, độ dài d"] --> B["merged = gaps[i] + gaps[i+1]"]
    B --> Q{"pre[i-1] >= d<br/>hoặc suf[i+2] >= d?"}
    Q -- "Có" --> A["ứng viên = merged + d"]
    Q -- "Không" --> C["ứng viên = merged"]
    A --> U["Cập nhật đáp án"]
    C --> U
```

Vì sao phải loại hai khoảng kề? Nếu đặt cuộc họp lại vào chính `gaps[i]` hay `gaps[i+1]` thì nó vẫn nằm trong đoạn ta muốn làm trống, nên không thu được thêm `d`.

### Các bước giải

1. Dựng `gaps[0..n]`.
2. `pre[j] = max(gaps[0..j])`, `suf[j] = max(gaps[j..n])` (coi `suf[n+1] = 0`).
3. Với mỗi cuộc họp `i`: tính `merged`, kiểm tra `pre[i-1]` (nếu `i ≥ 1`) và `suf[i+2]`, lấy ứng viên tương ứng.
4. Trả về ứng viên lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n): ba lượt quét.
- **Bộ nhớ:** O(n) cho các mảng tiền tố và hậu tố.

### Sau bài này bạn nên biết

- Câu hỏi "giá trị lớn nhất **ngoại trừ** một đoạn ở giữa" giải bằng max tiền tố + max hậu tố.
- Tách bài thành "phần luôn được" (`merged`) và "phần thưởng có điều kiện" (`+d`) giúp lời giải gọn và dễ chứng minh.
- So sánh với phần I: được dời ít hơn nhưng tự do hơn, nên cấu trúc lời giải đổi từ cửa sổ trượt sang liệt kê từng cuộc họp.

### Bài nâng cao gợi ý

- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): mẫu "tất cả trừ vị trí i" bằng tiền tố và hậu tố.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): max tiền tố và max hậu tố là trái tim của lời giải.
- [435. Non-overlapping Intervals](#p0435): một bài kinh điển khác về các đoạn không chồng nhau.

### Bài liên quan (cùng tag)

- [2171. Removing Minimum Number of Magic Beans](#p2171) (Array, Enumeration, Greedy)
- [2234. Maximum Total Beauty of the Gardens](#p2234) (Array, Enumeration, Greedy)
- [2708. Maximum Strength of a Group](#p2708) (Array, Enumeration, Greedy)
- [3139. Minimum Cost to Equalize Array](#p3139) (Array, Enumeration, Greedy)
- [3434. Maximum Frequency After Subarray Operation](10-quy-hoach-dong.md#p3434) (Array, Enumeration, Greedy)
- [3588. Find Maximum Area of a Triangle](01-mang-va-bang-bam.md#p3588) (Array, Enumeration, Greedy)

---

## <a id="p3457"></a>3457. Eat Pizzas!

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/eat-pizzas/) · [Lời giải 4 ngôn ngữ](../../medium/3457-eat-pizzas/)

### Bài toán hỏi gì

Có `n` chiếc pizza (`n` chia hết cho 4), mỗi ngày ăn đúng 4 chiếc. Ngày lẻ (đếm từ 1) bạn được cộng cân nặng của chiếc **nặng nhất** trong 4 chiếc, ngày chẵn được cộng cân nặng của chiếc **nặng thứ hai**. Tìm tổng lớn nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxWeight(pizzas: int[]) → int`

```text
pizzas = [1, 2, 3, 4, 5, 6, 7, 8]
→ 14

pizzas = [2, 1, 1, 1, 1, 1, 1, 1]
→ 3

pizzas = [5, 5, 5, 5]
→ 5
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia nhóm 4 và thứ tự ngày, bùng nổ tổ hợp.
- **Quan sát 1:** số ngày là `days = n/4`, trong đó có `ceil(days/2)` ngày lẻ và `floor(days/2)` ngày chẵn. Thứ tự ngày không quan trọng bằng **bao nhiêu** ngày mỗi loại, vì ta tự do quyết định nhóm nào ăn ngày nào.
- **Quan sát 2 (chi phí của mỗi loại ngày):** một ngày lẻ chỉ cần **một** chiếc lớn (được tính trọn) cộng ba chiếc "lót" nhỏ. Một ngày chẵn cần **hai** chiếc lớn (chỉ chiếc nhỏ hơn được tính) cộng hai chiếc lót. Pizza nhỏ luôn đủ để làm lót, vì có tổng cộng 4·days chiếc.
- **Tham lam:** ngày lẻ "đáng tiền" hơn: mỗi chiếc lớn được tính trọn. Vậy dành `odd` chiếc nặng nhất cho các ngày lẻ. Sau đó mỗi ngày chẵn lấy hai chiếc nặng nhất còn lại và ăn điểm chiếc nhẹ hơn trong cặp.
- **Vì sao không đảo thứ tự:** nếu một chiếc rất nặng bị đưa vào ngày chẵn, nó chỉ giúp "nâng" chiếc kia lên vị trí thứ hai; đặt nó làm đỉnh của ngày lẻ thì được tính nguyên. Lập luận trao đổi cho thấy cách tham lam trên không thua.

### Kiến thức cần có trước

- Sắp xếp và tham lam kiểu "ghép cặp sau khi sắp xếp": [561. Array Partition](05-toan-va-bit.md#p0561).
- Lập luận trao đổi để chứng minh tham lam.

### Ý tưởng và sơ đồ

Ví dụ `pizzas = [1,2,3,4,5,6,7,8]`: 2 ngày, 1 ngày lẻ và 1 ngày chẵn.

```mermaid
flowchart LR
    S["Sắp xếp: 1 2 3 4 5 6 7 8"] --> O["Ngày lẻ: lấy 8<br/>tổng = 8"]
    O --> E["Ngày chẵn: cặp (7, 6)<br/>được 6, tổng = 14"]
    E --> F["Lót: 1 2 3 4 5"]
    F --> R(["Kết quả 14"])
```

Cách con trỏ `idx` đi từ cuối mảng đã sắp xếp:

```mermaid
flowchart TD
    A["idx = n - 1"] --> B["Lặp odd lần:<br/>cộng a[idx], idx -= 1"]
    B --> C["Lặp even lần:<br/>bỏ a[idx] (chiếc lớn hơn trong cặp)<br/>cộng a[idx - 1], idx -= 2"]
    C --> D(["Phần còn lại làm lót"])
```

### Các bước giải

1. Sắp xếp tăng dần; tính `days = n/4`, `odd = ceil(days/2)`, `even = floor(days/2)`.
2. Từ cuối mảng cộng `odd` giá trị lớn nhất.
3. Lặp `even` lần: bỏ qua một giá trị, cộng giá trị kế tiếp.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Khi các "lượt" chỉ khác nhau ở **luật tính điểm**, hãy đếm số lượt mỗi loại rồi nghĩ mỗi loại "tốn" bao nhiêu phần tử lớn.
- Ưu tiên loại lượt cho điểm trọn vẹn trên mỗi phần tử lớn.
- Tổng có thể vượt 32 bit: dùng `long`.

### Bài nâng cao gợi ý

- [1561. Maximum Number of Coins You Can Get](#p1561): cùng kiểu chia nhóm sau sắp xếp, lấy phần tử thứ hai.
- [561. Array Partition](05-toan-va-bit.md#p0561): ghép cặp để tối đa tổng các phần tử nhỏ hơn.
- [2971. Find Polygon With the Largest Perimeter](#p2971): tham lam sau sắp xếp với điều kiện trên tổng.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3462"></a>3462. Maximum Sum With at Most K Elements

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue), Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-with-at-most-k-elements/) · [Lời giải 4 ngôn ngữ](../../medium/3462-maximum-sum-with-at-most-k-elements/)

### Bài toán hỏi gì

Từ một ma trận số không âm, chọn nhiều nhất `k` ô sao cho hàng `i` góp không quá `limits[i]` ô, để tổng các ô được chọn lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSum(grid: int[][], limits: int[], k: int) → int`

```text
grid = [[1, 2], [3, 4]], limits = [1, 2], k = 2
→ 7

grid = [[5, 3, 7], [8, 2, 6]], limits = [2, 2], k = 3
→ 21

grid = [[5]], limits = [0], k = 0
→ 0
```

### Cách nghĩ

- **Ngây thơ:** coi đây là bài chọn có ràng buộc và nghĩ tới quy hoạch động hoặc luồng. Quá phức tạp cho một ràng buộc đơn giản.
- **Quan sát then chốt:** trong một hàng, chỉ có `limits[i]` giá trị **lớn nhất** là có thể đáng chọn. Nếu ta chọn một giá trị nhỏ hơn trong khi một giá trị lớn hơn cùng hàng chưa dùng, đổi chỗ sẽ tăng tổng mà không vi phạm giới hạn.
- Gom các ứng viên đó của mọi hàng vào một "bể chung". Lúc này ràng buộc theo hàng đã tự động được đảm bảo (mỗi hàng không có quá `limits[i]` ứng viên), nên chỉ còn ràng buộc tổng: chọn `k` giá trị lớn nhất trong bể.
- Vì các số không âm, chọn đủ `k` (nếu bể đủ lớn) không bao giờ làm tổng giảm.

### Kiến thức cần có trước

- Sắp xếp hoặc heap để lấy `k` phần tử lớn nhất: [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215).
- Lập luận trao đổi trong tham lam.

### Ý tưởng và sơ đồ

Ví dụ `grid = [[5,3,7],[8,2,6]]`, `limits = [2,2]`, `k = 3`:

```mermaid
flowchart LR
    R0["Hàng 0: 7 5 3<br/>giữ 7, 5"] --> P["Bể chung: 8 7 6 5"]
    R1["Hàng 1: 8 6 2<br/>giữ 8, 6"] --> P
    P --> K["Lấy 3 lớn nhất: 8 + 7 + 6"]
    K --> A(["21"])
```

Hai tầng lựa chọn:

```mermaid
flowchart TD
    G["Mỗi hàng"] --> L["Sắp giảm dần, giữ limits[i] phần tử đầu"]
    L --> B["Gộp vào bể"]
    B --> S["Sắp bể giảm dần"]
    S --> T(["Cộng k phần tử đầu"])
```

### Các bước giải

1. Với mỗi hàng, sắp giảm dần và lấy `limits[i]` phần tử đầu vào bể.
2. Sắp bể giảm dần.
3. Cộng `min(k, kích thước bể)` phần tử đầu và trả về.

### Độ phức tạp

- **Thời gian:** O(n·m log m + P log P) với `P` là kích thước bể (có thể thay bằng heap kích thước `k`).
- **Bộ nhớ:** O(P).

### Sau bài này bạn nên biết

- Ràng buộc "mỗi nhóm không quá L" + "tổng không quá k" với mục tiêu cộng: lọc trong nhóm trước, chọn toàn cục sau.
- Lập luận trao đổi trong cùng nhóm giúp loại bỏ ứng viên vô ích ngay từ đầu.
- Tổng có thể vượt 32 bit: dùng `long`.

### Bài nâng cao gợi ý

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): lấy phần tử lớn thứ k bằng heap hoặc quickselect.
- [3075. Maximize Happiness of Selected Children](#p3075): chọn k phần tử lớn nhất với giá trị giảm dần theo lượt.
- [2542. Maximum Subsequence Score](17-sap-xep-heap-chia-de-tri.md#p2542): chọn k phần tử với mục tiêu phức tạp hơn, cần heap.

### Bài liên quan (cùng tag)

- [2931. Maximum Spending After Buying Items](#p2931) (Array, Greedy, Heap (Priority Queue), Matrix, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Matrix, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p3478"></a>3478. Choose K Elements With Maximum Sum

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/choose-k-elements-with-maximum-sum/) · [Lời giải 4 ngôn ngữ](../../medium/3478-choose-k-elements-with-maximum-sum/)

### Bài toán hỏi gì

Có hai mảng cùng độ dài `nums1`, `nums2` và số `k`. Với mỗi chỉ số `i`, xét các chỉ số `j` có `nums1[j] < nums1[i]`, chọn tối đa `k` giá trị `nums2[j]` sao cho tổng lớn nhất. Trả về tổng đó cho từng `i`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMaxSum(nums1: int[], nums2: int[], k: int) → int[]`

```text
nums1 = [4, 2, 1, 5, 3], nums2 = [10, 20, 30, 40, 50], k = 2
→ [80, 30, 0, 80, 50]

nums1 = [2, 2, 2, 2], nums2 = [3, 1, 2, 3], k = 1
→ [0, 0, 0, 0]

nums1 = [7], nums2 = [5], k = 1
→ [0]
```

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, lọc các `j` đủ điều kiện, sắp xếp `nums2[j]` giảm dần, lấy `k` cái đầu. Tốn O(n² log n).
- **Quan sát 1:** điều kiện `nums1[j] < nums1[i]` gợi ý **sắp xếp theo `nums1`**. Khi đi theo thứ tự tăng dần, tập `j` hợp lệ cho một chỉ số chính là **những chỉ số đã đi qua**. Tập này chỉ lớn dần, không bao giờ mất phần tử.
- **Quan sát 2:** ta không cần cả tập, chỉ cần **tổng của `k` giá trị lớn nhất** trong một tập chỉ được thêm vào. Đó là việc của **min-heap kích thước `k`**: thêm giá trị mới, nếu heap vượt `k` thì bỏ phần tử nhỏ nhất. Duy trì kèm một biến `total`.
- **Cái bẫy:** các chỉ số có `nums1` **bằng nhau** không được tính lẫn nhau (phải nhỏ hơn hẳn). Vì thế xử lý theo **nhóm**: gán đáp án cho cả nhóm trước, sau đó mới đưa cả nhóm vào heap.

### Kiến thức cần có trước

- Sắp xếp chỉ số theo khóa (argsort).
- Heap (hàng đợi ưu tiên) và mẫu "giữ top k bằng min-heap" (xem [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215)).

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [4, 2, 1, 5, 3]`, `nums2 = [10, 20, 30, 40, 50]`, `k = 2`. Thứ tự theo `nums1`: chỉ số 2, 1, 4, 0, 3.

```mermaid
flowchart LR
    A["idx 2 (nums1=1)<br/>đáp án 0<br/>heap: 30"] --> B["idx 1 (nums1=2)<br/>đáp án 30<br/>heap: 20, 30"]
    B --> C["idx 4 (nums1=3)<br/>đáp án 50<br/>thêm 50, bỏ 20"]
    C --> D["idx 0 (nums1=4)<br/>đáp án 80<br/>thêm 10, bỏ 10"]
    D --> E["idx 3 (nums1=5)<br/>đáp án 80"]
```

Kết quả theo chỉ số gốc: `[80, 30, 0, 80, 50]`.

Xử lý một nhóm khóa bằng nhau:

```mermaid
flowchart TD
    G["Nhóm các chỉ số có cùng nums1"] --> A1["Gán ans = total cho mọi chỉ số trong nhóm"]
    A1 --> P["Đẩy từng nums2 của nhóm vào min-heap, total += giá trị"]
    P --> Q{"heap có hơn k phần tử?"}
    Q -- "Có" --> POP["Bỏ phần tử nhỏ nhất, total -= nó"] --> Q
    Q -- "Không" --> N(["Sang nhóm kế tiếp"])
```

### Các bước giải

1. Sắp xếp các chỉ số theo `nums1` tăng dần.
2. Duyệt theo nhóm khóa bằng nhau; gán đáp án của cả nhóm bằng `total` hiện tại.
3. Đưa các `nums2` của nhóm vào min-heap, cộng vào `total`; khi heap vượt `k` thì lấy ra phần tử nhỏ nhất và trừ khỏi `total`.
4. Trả về mảng đáp án (dùng số nguyên 64 bit vì tổng có thể vượt 2^31).

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và các thao tác heap.
- **Bộ nhớ:** O(n) cho mảng chỉ số, đáp án và heap.

### Sau bài này bạn nên biết

- Điều kiện "nhỏ hơn" giữa các phần tử thường biến thành "đã đi qua" sau khi sắp xếp.
- "Tổng top k của một tập chỉ thêm vào" = min-heap kích thước k cộng một biến tổng.
- Xử lý **nhóm giá trị bằng nhau** cẩn thận khi điều kiện là bất đẳng thức chặt.
- Chú ý tràn số: tổng lên tới khoảng 10^11, cần `long` trong C#.

### Bài nâng cao gợi ý

- [2542. Maximum Subsequence Score](17-sap-xep-heap-chia-de-tri.md#p2542): sắp xếp theo một mảng, giữ top k của mảng kia bằng min-heap.
- [857. Minimum Cost to Hire K Workers](#p0857): cùng khung sắp xếp theo tỉ lệ rồi duy trì heap kích thước k.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): một kiểu khác của câu hỏi "bao nhiêu phần tử nhỏ hơn".

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Heap (Priority Queue), Sorting)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Heap (Priority Queue), Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue), Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Heap (Priority Queue), Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Sorting)
- [502. IPO](#p0502) (Array, Heap (Priority Queue), Sorting)

---

## <a id="p3547"></a>3547. Maximum Sum of Edge Values in a Graph

**Độ khó:** Khó · **Tag:** Math, Greedy, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/) · [Lời giải 4 ngôn ngữ](../../hard/3547-maximum-sum-of-edge-values-in-a-graph/)

### Bài toán hỏi gì

Một đồ thị vô hướng liên thông có `n` đỉnh, mỗi đỉnh có tối đa hai hàng xóm. Gán cho các đỉnh các giá trị `1 .. n` (mỗi giá trị một lần) sao cho tổng, trên mọi cạnh, của tích hai giá trị ở hai đầu là lớn nhất; trả về tổng đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxScore(n: int, edges: int[][]) → int`

```text
n = 4, edges = [[0, 1], [1, 2], [2, 3]]
→ 23

n = 6, edges = [[0, 3], [4, 5], [2, 0], [1, 3], [2, 4], [1, 5]]
→ 82

n = 1, edges = []
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị: n! cách, vô vọng.
- **Nhận dạng hình dạng:** đồ thị liên thông và bậc mỗi đỉnh ≤ 2 thì chỉ có thể là một **đường thẳng** (`n - 1` cạnh) hoặc một **chu trình** (`n` cạnh). Nhãn đỉnh và danh sách cạnh cụ thể không quan trọng nữa; chỉ cần đếm số cạnh.
- **Tham lam:** tích lớn khi số lớn đứng cạnh số lớn, nhưng mỗi số chỉ có hai hàng xóm. Đặt `n` ở giữa, `n - 1` và `n - 2` ở hai bên nó, rồi `n - 3` cạnh `n - 1`, `n - 4` cạnh `n - 2`, ... luân phiên hai phía (hình "zigzag"). Mỗi số khi đó đứng cạnh những số vừa lớn hơn nó, đúng tinh thần lập luận đổi chỗ (exchange argument).
- Hai đầu dãy là hai số nhỏ nhất (1 và 2). Với chu trình, nối thêm hai đầu; với đường thẳng thì bỏ cạnh này, và đó chính là cạnh rẻ nhất `1 × 2`.
- Kiểm chứng bằng vét cạn với `n ≤ 8` cho cả hai hình dạng: cách xếp zigzag luôn tối ưu.

### Kiến thức cần có trước

- Nhận dạng cấu trúc đồ thị qua bậc và số cạnh.
- Tham lam với lập luận đổi chỗ, ví dụ [1877. Minimize Maximum Pair Sum in Array](02-hai-con-tro.md#p1877).

### Ý tưởng và sơ đồ

Xếp zigzag với `n = 6`: dãy `2, 4, 6, 5, 3, 1`.

```mermaid
flowchart LR
    A["2"] -- "8" --- B["4"]
    B -- "24" --- C["6"]
    C -- "30" --- D["5"]
    D -- "15" --- E["3"]
    E -- "3" --- F["1"]
    F -. "2 (chỉ khi là chu trình)" .- A
```

Đường thẳng cho 8 + 24 + 30 + 15 + 3 = 80; chu trình cộng thêm `1 × 2` thành 82. Quy trình chung:

```mermaid
flowchart TD
    S["Đếm số cạnh"] --> Q{"Số cạnh = n ?"}
    Q -- "Có: chu trình" --> C["Xếp zigzag, cộng tích các cặp kề<br/>và cộng thêm tích hai đầu"]
    Q -- "Không: đường thẳng" --> P["Xếp zigzag, cộng tích các cặp kề"]
    C --> R(["Trả về tổng"])
    P --> R
```

### Các bước giải

1. Dựng dãy: lần lượt đặt `n - 1, n - 2, ..., 1` luân phiên sang phải và sang trái của `n`.
2. Cộng tích của mọi cặp kề nhau trong dãy.
3. Nếu số cạnh bằng `n` (chu trình), cộng thêm tích hai phần tử ở hai đầu.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho dãy (có thể làm O(1) bằng công thức). Kết quả cần số nguyên 64 bit (tới khoảng 4·10^13).

### Sau bài này bạn nên biết

- Ràng buộc "bậc ≤ 2 và liên thông" thu gọn đồ thị về đường thẳng hoặc chu trình: luôn đọc kỹ ràng buộc để nhận dạng cấu trúc.
- Bài gán số vào vị trí để tối đa tổng tích: đặt số lớn cạnh số lớn, xếp zigzag quanh số lớn nhất.
- Khi không chắc tham lam đúng, viết vét cạn cho n nhỏ để kiểm chứng.

### Bài nâng cao gợi ý

- [2285. Maximum Total Importance of Roads](#p2285): gán giá trị 1..n cho đỉnh theo bậc để tối đa tổng trên cạnh.
- [1877. Minimize Maximum Pair Sum in Array](02-hai-con-tro.md#p1877): ghép cặp tham lam bằng lập luận đổi chỗ.

### Bài liên quan (cùng tag)

- [670. Maximum Swap](05-toan-va-bit.md#p0670) (Greedy, Math)
- [738. Monotone Increasing Digits](05-toan-va-bit.md#p0738) (Greedy, Math)
- [765. Couples Holding Hands](#p0765) (Graph Theory, Greedy)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Greedy, Math)
- [910. Smallest Range II](05-toan-va-bit.md#p0910) (Greedy, Math)
- [913. Cat and Mouse](10-quy-hoach-dong.md#p0913) (Graph Theory, Math)

---

## <a id="p3576"></a>3576. Transform Array to All Equal Elements

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/transform-array-to-all-equal-elements/) · [Lời giải 4 ngôn ngữ](../../medium/3576-transform-array-to-all-equal-elements/)

### Bài toán hỏi gì

Mảng chỉ gồm 1 và -1. Một thao tác đổi dấu đồng thời hai phần tử kề nhau. Hỏi có thể làm mọi phần tử bằng nhau với không quá `k` thao tác không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canMakeEqual(nums: int[], k: int) → bool`

```text
nums = [1, -1, 1, -1, 1], k = 3
→ true

nums = [-1, -1, -1, 1, 1, 1], k = 5
→ false

nums = [-1], k = 1
→ true
```

### Cách nghĩ

- **Ngây thơ:** tìm kiếm trên mọi chuỗi thao tác: bùng nổ tổ hợp.
- **Chốt mục tiêu:** cuối cùng mảng toàn 1 hoặc toàn -1. Thử **từng mục tiêu** riêng.
- **Quan sát tham lam bị ép buộc:** duyệt từ trái sang. Giả sử các vị trí trước `i` đã đúng. Thao tác nào còn có thể sửa `nums[i]` mà không phá các vị trí trước? Chỉ có thao tác trên cặp `(i, i+1)` (cặp `(i-1, i)` sẽ làm hỏng `i-1`). Vậy nếu `nums[i]` sai, **bắt buộc** phải lật cặp `(i, i+1)` — không có lựa chọn.
- Thao tác lật hai lần cùng một cặp thì triệt tiêu, nên mỗi cặp lật tối đa một lần, và lời giải tham lam là **duy nhất**, do đó cũng là ít thao tác nhất.
- Đến cuối, phần tử cuối hoặc đúng mục tiêu (thành công nếu số thao tác ≤ k) hoặc sai (mục tiêu này không thể).

### Kiến thức cần có trước

- Tham lam "sửa từ trái sang phải" với thao tác cục bộ.
- Tính chất: thao tác giao hoán và tự triệt tiêu → mỗi vị trí dùng 0 hoặc 1 lần.

### Ý tưởng và sơ đồ

Ví dụ `[1, -1, 1, -1, 1]`, `k = 3`, mục tiêu 1:

```mermaid
flowchart LR
    A["[1, -1, 1, -1, 1]"] -- "i=1 sai: lật (1,2)" --> B["[1, 1, -1, -1, 1]"]
    B -- "i=2 sai: lật (2,3)" --> C["[1, 1, 1, 1, 1]"]
    C --> D(["2 thao tác ≤ 3: đúng"])
```

Quy trình cho một mục tiêu:

```mermaid
flowchart TD
    S["i = 0, ops = 0"] --> Q{"i < n - 1 ?"}
    Q -- "Có" --> W{"arr[i] khác mục tiêu ?"}
    W -- "Có" --> F["Lật arr[i], arr[i+1]; ops += 1"] --> I["i += 1"]
    W -- "Không" --> I
    I --> Q
    Q -- "Không" --> E{"arr[n-1] đúng và ops ≤ k ?"}
    E -- "Có" --> T(["true"])
    E -- "Không" --> N(["thử mục tiêu kia / false"])
```

### Các bước giải

1. Với mỗi mục tiêu trong `{1, -1}`: sao chép mảng, `ops = 0`.
2. Duyệt `i` từ 0 tới n-2; nếu `arr[i]` sai mục tiêu thì lật `arr[i]`, `arr[i+1]` và tăng `ops`.
3. Nếu phần tử cuối đúng mục tiêu và `ops ≤ k` thì trả về true.
4. Hết hai mục tiêu mà không được thì trả về false.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho bản sao (có thể O(1) nếu chỉ mang theo dấu bị lật sang phần tử kế).

### Sau bài này bạn nên biết

- Với thao tác tác động lên "cửa sổ" nhỏ, duyệt từ trái và hỏi "thao tác nào còn sửa được vị trí này?" — thường chỉ có một, nên tham lam là bắt buộc.
- Thao tác tự triệt tiêu (lật hai lần như không) → mỗi vị trí bắt đầu chỉ dùng 0 hoặc 1 lần.
- Khi mục tiêu chưa cố định, liệt kê các mục tiêu có thể (ở đây chỉ hai).

### Bài nâng cao gợi ý

- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995): cùng tham lam bị ép buộc nhưng cửa sổ dài k, cần mảng hiệu để đạt O(n).
- [1529. Minimum Suffix Flips](#p1529): lật cả hậu tố, đếm số lần đổi trạng thái khi duyệt.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p3587"></a>3587. Minimum Adjacent Swaps to Alternate Parity

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-adjacent-swaps-to-alternate-parity/) · [Lời giải 4 ngôn ngữ](../../medium/3587-minimum-adjacent-swaps-to-alternate-parity/)

### Bài toán hỏi gì

Cho một mảng các số nguyên phân biệt. Chỉ được đổi chỗ hai phần tử kề nhau; hãy tìm số lần đổi ít nhất để tính chẵn lẻ xen kẽ nhau dọc mảng, hoặc trả về `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSwaps(nums: int[]) → int`

```text
nums = [2, 4, 6, 5, 7]
→ 3

nums = [2, 4, 5, 7]
→ 1

nums = [1, 2, 3]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** BFS trên các hoán vị: số trạng thái là n!, không khả thi.
- **Bỏ bớt thông tin thừa:** giá trị cụ thể không quan trọng, chỉ tính chẵn lẻ. Coi mảng là một dãy chữ `C` (chẵn) và `L` (lẻ).
- **Có bao nhiêu đích?** Một dãy xen kẽ được xác định hoàn toàn bởi phần tử đầu tiên: `CLCL...` hoặc `LCLC...`. Dãy bắt đầu bằng `C` cần đúng `ceil(n/2)` số chẵn, dãy kia cần `floor(n/2)`. Nếu số lượng số chẵn không khớp đích nào thì trả `-1`.
- **Chi phí đến một đích cố định:** đổi chỗ hai số chẵn với nhau là lãng phí (dãy `C/L` không đổi). Vậy các số chẵn giữ nguyên thứ tự: số chẵn thứ `i` đi tới ô chẵn thứ `i` của đích. Mỗi lần đổi chỗ có ích đưa một số chẵn vượt qua một số lẻ đúng một bước, nên tổng chi phí là `Σ |vị_trí_i − ô_i|`.
- Đây là mẫu quen thuộc "ghép theo thứ tự rồi cộng khoảng cách" của các bài đổi chỗ kề nhau.

### Kiến thức cần có trước

- Số lần đổi chỗ kề nhau và khoảng cách dịch chuyển (nghịch thế).
- Lập luận "không bao giờ cần vượt qua phần tử cùng loại" (exchange argument).
- Bài nền: [922. Sort Array By Parity II](02-hai-con-tro.md#p0922).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 4, 6, 5, 7]` (n = 5): ba số chẵn ở vị trí 0, 1, 2. Chỉ đích `CLCLC` (ô chẵn 0, 2, 4) có đủ 3 ô:

```mermaid
flowchart LR
    A["Số chẵn ở 0, 1, 2"] --> B["Ô đích 0, 2, 4"]
    B --> C["|0-0| + |1-2| + |2-4|<br/>= 0 + 1 + 2"]
    C --> R(["Đáp án 3"])
```

Quy trình chọn đích:

```mermaid
flowchart TD
    S["Đếm số chẵn E, độ dài n"] --> A{"E == ceil(n/2) ?"}
    A -- "Có" --> CA["Chi phí đích bắt đầu bằng chẵn<br/>Σ |pos_i - 2i|"]
    A -- "Không" --> B
    CA --> B{"E == floor(n/2) ?"}
    B -- "Có" --> CB["Chi phí đích bắt đầu bằng lẻ<br/>Σ |pos_i - (2i + 1)|"]
    B -- "Không" --> M
    CB --> M{"Có đích nào hợp lệ?"}
    M -- "Có" --> R(["Trả về chi phí nhỏ nhất"])
    M -- "Không" --> F(["Trả về -1"])
```

Khi n chẵn, cả hai đích đều hợp lệ và ta lấy chi phí nhỏ hơn; khi n lẻ, chỉ một đích khớp.

### Các bước giải

1. Lấy danh sách chỉ số của các số chẵn theo thứ tự.
2. Với `start ∈ {0, 1}`: nếu số chẵn bằng số ô `start, start+2, ...` thì tính `Σ |evens[i] − (start + 2i)|`.
3. Trả về chi phí nhỏ nhất, hoặc `-1` nếu không đích nào khớp.

### Độ phức tạp

- **Thời gian:** O(n), một lượt gom vị trí và tối đa hai lượt cộng.
- **Bộ nhớ:** O(n) cho danh sách vị trí.

### Sau bài này bạn nên biết

- Khi chỉ một thuộc tính (chẵn/lẻ, màu, 0/1) quyết định đích, hãy nén dữ liệu về thuộc tính đó.
- Với phép đổi chỗ kề nhau, các phần tử cùng loại giữ nguyên thứ tự trong lời giải tối ưu; chi phí bằng tổng khoảng cách dịch chuyển.
- Đừng quên kiểm tra tính khả thi (đếm số lượng) trước khi tính chi phí.

### Bài nâng cao gợi ý

- [1703. Minimum Adjacent Swaps for K Consecutive Ones](03-cua-so-truot.md#p1703): gom các số 1 lại bằng đổi chỗ kề nhau, cùng ý tưởng tổng khoảng cách, thêm trung vị và cửa sổ trượt.
- [2193. Minimum Number of Moves to Make Palindrome](02-hai-con-tro.md#p2193): đổi chỗ kề nhau để tạo palindrome, lập luận tham lam tương tự.
- [922. Sort Array By Parity II](02-hai-con-tro.md#p0922): xếp chẵn lẻ xen kẽ nhưng được đổi chỗ tự do.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p3627"></a>3627. Maximum Median Sum of Subsequences of Size 3

**Độ khó:** Trung bình · **Tag:** Array, Math, Greedy, Sorting, Game Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-median-sum-of-subsequences-of-size-3/) · [Lời giải 4 ngôn ngữ](../../medium/3627-maximum-median-sum-of-subsequences-of-size-3/)

### Bài toán hỏi gì

Mảng có độ dài chia hết cho 3. Mỗi lượt chọn ba phần tử bất kỳ, xóa chúng và cộng **trung vị** của bộ ba vào điểm. Lặp tới khi mảng rỗng; trả về tổng điểm lớn nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumMedianSum(nums: int[]) → int`

```text
nums = [2, 1, 3, 2, 1, 3]
→ 5

nums = [1, 1, 10, 10, 10, 10]
→ 20

nums = [1, 2, 3]
→ 2
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia thành bộ ba, số cách bùng nổ theo hàm mũ.
- **Nhìn vào một bộ ba:** trung vị cần **một phần tử lớn hơn nó** (để nó không phải lớn nhất) và **một phần tử nhỏ hơn nó**. Phần tử lớn nhất của bộ "bị lãng phí", phần tử nhỏ nhất cũng vậy.
- **Tham lam:** để trung vị lớn nhất, hãy dùng phần tử lớn nhất còn lại làm "kẻ đứng trên", phần tử lớn thứ hai làm trung vị, và hi sinh **phần tử nhỏ nhất còn lại** làm "kẻ đứng dưới". Phần tử nhỏ không đóng góp gì, nên dùng nó làm vật đệm là rẻ nhất.
- Sau khi sắp xếp tăng dần, các trung vị được lấy là `a[n−2], a[n−4], ...`, tổng cộng `n/3` phần tử, dừng ở chỉ số `n/3`; còn `n/3` phần tử nhỏ nhất làm vật đệm.
- **Vì sao tối ưu:** trung vị lớn thứ `t` cần ít nhất `t` phần tử lớn hơn nó (mỗi bộ có một "kẻ đứng trên") và chính `t − 1` trung vị lớn hơn, nên nó không thể vượt `a[n − 2t]`. Cách tham lam đạt đúng cận này.

### Kiến thức cần có trước

- Sắp xếp.
- Lập luận tham lam bằng cận trên và trao đổi: [1561. Maximum Number of Coins You Can Get](#p1561).

### Ý tưởng và sơ đồ

Ví dụ `[2, 1, 3, 2, 1, 3]` sắp thành `[1, 1, 2, 2, 3, 3]`:

```mermaid
flowchart LR
    S["Sắp: 1 1 2 2 3 3"] --> A["Lượt 1: (1, 3, 3)<br/>trung vị 3"]
    A --> B["Còn: 1 2 2<br/>Lượt 2: (1, 2, 2), trung vị 2"]
    B --> R(["Tổng 5"])
```

Vai trò của các vị trí sau khi sắp xếp, với `n = 9`:

```mermaid
flowchart TD
    F["Chỉ số 0, 1, 2<br/>(n/3 nhỏ nhất)"] --> F2["Vật đệm, không tính điểm"]
    M["Chỉ số 3, 5, 7"] --> M2["Trung vị, được cộng"]
    T["Chỉ số 4, 6, 8"] --> T2["Lớn nhất mỗi bộ, bị lãng phí"]
```

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Cộng các phần tử tại chỉ số `n − 2, n − 4, ...` miễn là chỉ số ≥ `n/3`.
3. Trả về tổng (dùng số 64 bit vì có thể vượt 2^31).

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp (O(1) thêm nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Trong bài "chia nhóm và lấy phần tử thứ hạng r", phần tử nhỏ nhất là **vật đệm rẻ nhất**: hãy dùng chúng cho các vị trí không được tính điểm.
- Chứng minh tham lam bằng **cận trên theo thứ hạng**: phần tử được chọn thứ `t` không thể vượt một vị trí cố định trong mảng đã sắp.
- Coi chừng tràn số: tổng có thể tới cỡ 3·10^13.

### Bài nâng cao gợi ý

- [1561. Maximum Number of Coins You Can Get](#p1561): gần như cùng bài, lấy phần tử thứ hai của mỗi bộ ba.
- [2611. Mice and Cheese](#p2611): tham lam sau khi sắp xếp theo độ chênh lệch.
- [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam ghép cặp sau khi sắp xếp.

### Bài liên quan (cùng tag)

- [1561. Maximum Number of Coins You Can Get](#p1561) (Array, Game Theory, Greedy, Math, Sorting)
- [1686. Stone Game VI](#p1686) (Array, Game Theory, Greedy, Math, Sorting)
- [910. Smallest Range II](05-toan-va-bit.md#p0910) (Array, Greedy, Math, Sorting)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Array, Greedy, Math, Sorting)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Greedy, Math, Sorting)
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Greedy, Math, Sorting)

---

## <a id="p3638"></a>3638. Maximum Balanced Shipments

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-balanced-shipments/) · [Lời giải 4 ngôn ngữ](../../medium/3638-maximum-balanced-shipments/)

### Bài toán hỏi gì

Có một hàng kiện hàng với cân nặng. Ta chọn ra các nhóm kiện **liên tiếp, không chồng lên nhau** (được phép bỏ qua kiện); một nhóm được tính nếu kiện cuối cùng của nó nhẹ hơn hẳn kiện nặng nhất trong nhóm. Tìm số nhóm được tính nhiều nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxBalancedShipments(weight: int[]) → int`

```text
weight = [2, 5, 1, 4, 3]
→ 2

weight = [4, 4]
→ 0

weight = [1]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** quy hoạch động `f[i]` = số nhóm tốt nhất với `i` kiện đầu, thử mọi điểm bắt đầu `j` của nhóm cuối: O(n²), quá chậm khi n tới 10⁵.
- **Câu hỏi đúng:** một nhóm hợp lệ cần gì? Chỉ cần **một bước rơi**: có một kiện nặng hơn kiện cuối. Vậy nhóm ngắn nhất có thể là ngay khi gặp kiện đầu tiên nhẹ hơn mức lớn nhất đã thấy.
- **Tham lam "đóng càng sớm càng tốt":** đi từ trái sang, giữ giá trị lớn nhất của nhóm đang xây. Lần đầu gặp kiện nhẹ hơn, đóng nhóm tại đó. Lý do đúng: mọi lời giải tối ưu đều có nhóm đầu tiên kết thúc không sớm hơn điểm này; thay nhóm đó bằng nhóm của ta chỉ để lại **nhiều** kiện hơn cho phần sau (lập luận trao đổi).
- Sau khi đóng, bắt đầu nhóm mới từ kiện kế tiếp với "lớn nhất" về 0.

### Kiến thức cần có trước

- Thuật toán tham lam và lập luận trao đổi (exchange argument).
- Bài chọn khoảng không chồng nhau kết thúc sớm nhất: [435. Non-overlapping Intervals](#p0435).

### Ý tưởng và sơ đồ

Với `weight = [2, 5, 1, 4, 3]`:

```mermaid
flowchart LR
    A["2: max = 2"] --> B["5: max = 5"]
    B --> C["1 < 5: đóng nhóm [2,5,1]<br/>count = 1, max = 0"]
    C --> D["4: max = 4"]
    D --> E["3 < 4: đóng nhóm [4,3]<br/>count = 2"]
    E --> R(["Đáp án 2"])
```

Quyết định tại mỗi kiện:

```mermaid
flowchart TD
    W["Kiện w"] --> Q{"w < max nhóm hiện tại?"}
    Q -- "Có" --> CLOSE["count += 1<br/>max = 0 (bắt đầu nhóm mới)"]
    Q -- "Không" --> UP["max = max(max, w)"]
```

Với `[4, 4]` không có bước rơi nghiêm ngặt nào, đáp án là 0.

### Các bước giải

1. `count = 0`, `best = 0`.
2. Duyệt từng cân nặng `w`: nếu `w < best` thì `count += 1` và `best = 0`; ngược lại `best = max(best, w)`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi muốn **tối đa số đoạn rời nhau**, hãy hỏi: đoạn hợp lệ ngắn nhất kết thúc ở đâu? Kết thúc sớm nhất thường là tham lam đúng.
- Đặt lại trạng thái (`best = 0`) sau khi cắt là chi tiết dễ quên.
- So sánh nghiêm ngặt: kiện cuối bằng kiện nặng nhất không làm nhóm hợp lệ.

### Bài nâng cao gợi ý

- [435. Non-overlapping Intervals](#p0435): chọn nhiều khoảng rời nhau nhất bằng cách sắp theo điểm kết thúc, cùng tinh thần "kết thúc sớm".
- [763. Partition Labels](#p0763): cắt chuỗi thành nhiều phần nhất theo một điều kiện, tham lam một lượt.
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769): đếm số khúc tối đa, cũng cắt ngay khi điều kiện vừa thỏa.

### Bài liên quan (cùng tag)

- [1130. Minimum Cost Tree From Leaf Values](07-ngan-xep.md#p1130) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](#p1526) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [3229. Minimum Operations to Make Array Equal to Target](07-ngan-xep.md#p3229) (Array, Dynamic Programming, Greedy, Monotonic Stack, Stack)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [321. Create Maximum Number](#p0321) (Array, Greedy, Monotonic Stack, Stack)

---

## <a id="p3689"></a>3689. Maximum Total Subarray Value I

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-total-subarray-value-i/) · [Lời giải 4 ngôn ngữ](../../medium/3689-maximum-total-subarray-value-i/)

### Bài toán hỏi gì

Giá trị của một mảng con là phần tử lớn nhất trừ phần tử nhỏ nhất của nó. Chọn đúng `k` mảng con, **được phép chọn lặp lại** cùng một mảng con, sao cho tổng giá trị lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxTotalValue(nums: int[], k: int) → int`

```text
nums = [1, 3, 2], k = 2
→ 4

nums = [4, 2, 5, 1], k = 3
→ 12

nums = [5], k = 1
→ 0
```

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi mảng con, tính giá trị, lấy `k` giá trị lớn nhất. Tốn ít nhất O(n²) và hoàn toàn không cần thiết.
- **Câu hỏi then chốt:** một mảng con có thể có giá trị lớn đến đâu? Max của nó không vượt quá max toàn mảng, min của nó không nhỏ hơn min toàn mảng, nên giá trị **không vượt quá `max − min` của cả mảng**.
- Cả mảng đạt đúng cận trên đó. Vì được chọn lặp lại, ta chọn cả mảng `k` lần, và không cách chọn nào khác vượt được `k · (max − min)`.
- Bài này là "bẫy độ khó": nhãn Medium khiến ta nghĩ tới cấu trúc phức tạp, nhưng chỉ cần đọc kỹ điều kiện "được lặp lại". Hãy so sánh với phiên bản II, nơi các mảng con phải khác nhau và bài toán trở nên khó thật sự.

### Kiến thức cần có trước

- Định nghĩa mảng con (đoạn liên tiếp).
- Lập luận tham lam bằng **cận trên**: chỉ ra một giới hạn không thể vượt, rồi chỉ ra một cách đạt được nó.

### Ý tưởng và sơ đồ

Ví dụ `nums = [4, 2, 5, 1]`, `k = 3`:

```mermaid
flowchart TD
    A["Mọi mảng con đều có<br/>max ≤ 5 và min ≥ 1"] --> B["Giá trị mỗi mảng con ≤ 5 − 1 = 4"]
    B --> C["Cả mảng [4, 2, 5, 1] đạt đúng 4"]
    C --> D["Được chọn lặp lại:<br/>chọn cả mảng 3 lần"]
    D --> R(["Tổng = 3 × 4 = 12"])
```

Khung tư duy chung cho kiểu bài "tối đa hóa bằng cận trên":

```mermaid
flowchart LR
    U["Tìm cận trên<br/>cho mỗi lựa chọn"] --> V{"Có lựa chọn<br/>đạt cận?"}
    V -- "Có, và được lặp" --> W(["Lặp lựa chọn đó k lần"])
    V -- "Không được lặp" --> Z["Cần lấy k giá trị lớn nhất khác nhau<br/>(xem phiên bản II)"]
```

### Các bước giải

1. Duyệt một lượt để tìm `max` và `min` của mảng.
2. Trả về `k · (max − min)` (dùng số nguyên 64 bit).

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc kỹ ràng buộc "có được lặp lại không": nó có thể biến một bài khó thành một dòng.
- Kỹ thuật chứng minh tham lam bằng cận trên rồi chỉ ra cách đạt cận.
- Cẩn thận tràn số: `k · (max − min)` có thể tới khoảng 10¹⁴, cần kiểu 64 bit.

### Bài nâng cao gợi ý

- [3691. Maximum Total Subarray Value II](18-mang-cong-don-va-cay-fenwick.md#p3691): cùng đề nhưng các mảng con phải khác nhau, cần heap và bảng thưa.
- [2104. Sum of Subarray Ranges](07-ngan-xep.md#p2104): tính tổng `max − min` của **mọi** mảng con bằng ngăn xếp đơn điệu.
- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907): nền tảng của kỹ thuật đóng góp từng phần tử vào min của các mảng con.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p3695"></a>3695. Maximize Alternating Sum Using Swaps

**Độ khó:** Khó · **Tag:** Array, Greedy, Union-Find, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-alternating-sum-using-swaps/) · [Lời giải 4 ngôn ngữ](../../hard/3695-maximize-alternating-sum-using-swaps/)

### Bài toán hỏi gì

Tổng xen kẽ của mảng là cộng các phần tử ở chỉ số chẵn và trừ các phần tử ở chỉ số lẻ. Cho danh sách các cặp chỉ số được phép hoán đổi bao nhiêu lần cũng được. Tìm tổng xen kẽ lớn nhất có thể đạt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxAlternatingSum(nums: int[], swaps: int[][]) → int`

```text
nums = [1, 2, 3], swaps = [[0, 2], [1, 2]]
→ 4

nums = [1, 2, 3], swaps = [[1, 2]]
→ 2

nums = [1, 1000000000, 1, 1000000000, 1, 1000000000], swaps = []
→ -2999999997
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách hoán đổi: không gian các hoán vị đạt được là bùng nổ giai thừa.
- **Câu hỏi then chốt 1:** những chỉ số nào có thể trao đổi giá trị với nhau? Coi mỗi cặp hoán đổi là một cạnh, các chỉ số tạo thành **thành phần liên thông**. Một sự thật quen thuộc: trong một thành phần liên thông, lặp lại các hoán đổi dọc theo cạnh có thể tạo ra **mọi hoán vị** của các giá trị bên trong (giống bài đổi chỗ ký tự để được chuỗi nhỏ nhất). Giữa hai thành phần khác nhau thì giá trị không bao giờ di chuyển qua lại.
- **Câu hỏi then chốt 2:** trong một thành phần, sắp xếp thế nào là tốt nhất? Thành phần có `e` ô chẵn (dấu cộng) và phần còn lại là ô lẻ (dấu trừ). Muốn tổng lớn nhất thì đặt `e` giá trị **lớn nhất** vào ô chẵn, phần nhỏ hơn vào ô lẻ. Đây là lập luận tham lam bằng hoán đổi: nếu một giá trị nhỏ nằm ở ô cộng trong khi giá trị lớn hơn nằm ở ô trừ, đổi chúng chỉ làm tổng tăng.
- Các thành phần độc lập nên tổng đáp án là tổng đáp án từng thành phần. **Hợp nhất tập (Union-Find)** tìm thành phần nhanh gọn.

### Kiến thức cần có trước

- Union-Find (DSU) với nén đường đi: [547. Number of Provinces](14-do-thi-bfs-dfs.md#p0547).
- Ý tưởng "trong một thành phần có thể sắp xếp tự do": [1202. Smallest String With Swaps](14-do-thi-bfs-dfs.md#p1202).
- Sắp xếp và lập luận tham lam bằng đổi chỗ.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 3]`, `swaps = [[1, 2]]`:

```mermaid
flowchart LR
    subgraph T0["Thành phần {0}"]
        I0["chỉ số 0 (+)<br/>giá trị 1"]
    end
    subgraph T1["Thành phần {1, 2}"]
        I1["chỉ số 1 (−)"] --- I2["chỉ số 2 (+)"]
    end
    T0 --> R0["Đóng góp +1"]
    T1 --> R1["Giá trị {3, 2}, một ô cộng<br/>đặt 3 vào ô cộng: +3 − 2"]
    R0 --> R(["Tổng = 1 + 1 = 2"])
    R1 --> R
```

Quy trình tổng quát cho từng thành phần:

```mermaid
flowchart TD
    A["Gộp các cặp swaps bằng DSU"] --> B["Với mỗi thành phần:<br/>gom giá trị, đếm số ô chẵn e"]
    B --> C["Sắp giá trị giảm dần"]
    C --> D["Cộng e giá trị đầu,<br/>trừ phần còn lại"]
    D --> E(["Cộng dồn qua mọi thành phần"])
```

Với `swaps` rỗng, mỗi chỉ số là một thành phần riêng và đáp án chính là tổng xen kẽ ban đầu.

### Các bước giải

1. Khởi tạo DSU, gộp mọi cặp trong `swaps`.
2. Với mỗi chỉ số `i`, thêm `nums[i]` vào danh sách của gốc `find(i)`; nếu `i` chẵn thì tăng bộ đếm ô chẵn của gốc đó.
3. Với mỗi thành phần: sắp giảm dần, cộng `e` giá trị đầu và trừ các giá trị còn lại.
4. Trả về tổng (64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n + m · α(n)): sắp xếp các nhóm và `m` phép gộp.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- "Hoán đổi bao nhiêu lần cũng được" theo các cặp cho trước = **sắp xếp tự do trong từng thành phần liên thông**.
- Sau khi tách thành phần, mỗi thành phần là một bài con độc lập, thường giải bằng sắp xếp và tham lam.
- Dùng kiểu 64 bit: tổng có thể tới khoảng 10¹⁴ và có thể âm.
- Cặp `[a, b]` lặp lại hoặc đảo chiều không gây hại cho DSU.

### Bài nâng cao gợi ý

- [1202. Smallest String With Swaps](14-do-thi-bfs-dfs.md#p1202): cùng ý tưởng, sắp xếp ký tự trong từng thành phần.
- [1722. Minimize Hamming Distance After Swap Operations](14-do-thi-bfs-dfs.md#p1722): so khớp hai mảng trong từng thành phần bằng đếm.
- [2948. Make Lexicographically Smallest Array by Swapping Elements](14-do-thi-bfs-dfs.md#p2948): thành phần được xác định bởi hiệu giá trị thay vì cặp chỉ số.
- [1911. Maximum Alternating Subsequence Sum](10-quy-hoach-dong.md#p1911): tổng xen kẽ trên dãy con, giải bằng quy hoạch động.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3698"></a>3698. Split Array With Minimum Difference

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/split-array-with-minimum-difference/) · [Lời giải 4 ngôn ngữ](../../medium/3698-split-array-with-minimum-difference/)

### Bài toán hỏi gì

Cắt mảng thành phần trái và phần phải, cả hai khác rỗng, sao cho phần trái **tăng chặt** và phần phải **giảm chặt**. Trong các cách cắt hợp lệ, tìm giá trị nhỏ nhất của chênh lệch tuyệt đối giữa tổng hai phần; trả về `-1` nếu không cắt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `splitArray(nums: int[]) → int`

```text
nums = [1, 3, 2]
→ 2

nums = [1, 2, 4, 3]
→ 4

nums = [3, 1, 2]
→ -1
```

### Cách nghĩ

- **Ngây thơ:** với mỗi điểm cắt, kiểm tra hai phần có đơn điệu không và tính tổng: O(n) mỗi điểm, tổng O(n²).
- **Câu hỏi then chốt:** điều kiện "tiền tố tăng chặt" có tính chất gì? Nếu tiền tố dài `i` đã hỏng (có một chỗ không tăng) thì mọi tiền tố dài hơn cũng hỏng. Tương tự cho "hậu tố giảm chặt". Các điều kiện **đơn điệu theo độ dài** như vậy tính được cho mọi vị trí bằng **một lượt quét**: `inc[i] = inc[i−1] và nums[i−1] < nums[i]`.
- Có hai mảng cờ `inc` (quét trái sang phải) và `dec` (quét phải sang trái), điểm cắt sau `i` hợp lệ khi `inc[i]` và `dec[i+1]` cùng đúng.
- Tổng hai phần lấy từ **tổng tiền tố** chạy cùng vòng lặp và tổng toàn mảng.
- Thực ra có tối đa hai điểm cắt hợp lệ (quanh đỉnh của "ngọn núi"), nhưng không cần khai thác điều đó: quét hết vẫn là O(n).

### Kiến thức cần có trước

- Tổng tiền tố: [724. Find Pivot Index](18-mang-cong-don-va-cay-fenwick.md#p0724) và [2270. Number of Ways to Split Array](18-mang-cong-don-va-cay-fenwick.md#p2270).
- Tính trước thông tin tiền tố và hậu tố (prefix/suffix arrays).
- Khái niệm mảng "hình núi": [941. Valid Mountain Array](02-hai-con-tro.md#p0941).

### Ý tưởng và sơ đồ

Lần theo `nums = [1, 2, 4, 3]` (tổng 10):

```mermaid
flowchart LR
    subgraph Co["Mảng cờ"]
        I["inc: T, T, T, F"]
        D["dec: F, F, T, T"]
    end
    Co --> C0["Cắt sau 0: inc[0]=T, dec[1]=F<br/>không hợp lệ"]
    Co --> C1["Cắt sau 1: inc[1]=T, dec[2]=T<br/>|3 − 7| = 4"]
    Co --> C2["Cắt sau 2: inc[2]=T, dec[3]=T<br/>|7 − 3| = 4"]
    C1 --> R(["Đáp án 4"])
    C2 --> R
```

Quyết định tại mỗi điểm cắt:

```mermaid
flowchart TD
    A["Điểm cắt sau i<br/>prefix = tổng nums[0..i]"] --> B{"inc[i] và dec[i+1]?"}
    B -- "Không" --> N["Bỏ qua"]
    B -- "Có" --> C["diff = |prefix − (total − prefix)|"]
    C --> U["Cập nhật đáp án nhỏ nhất"]
```

### Các bước giải

1. Tính `inc[i]`: tiền tố đến `i` tăng chặt.
2. Tính `dec[i]`: hậu tố từ `i` giảm chặt.
3. Quét `i = 0..n−2` với tổng tiền tố; khi `inc[i]` và `dec[i+1]` đúng, cập nhật chênh lệch nhỏ nhất.
4. Trả về chênh lệch nhỏ nhất, hoặc `-1` nếu không có điểm cắt hợp lệ.

### Độ phức tạp

- **Thời gian:** O(n), ba lượt quét.
- **Bộ nhớ:** O(n) cho hai mảng cờ.

### Sau bài này bạn nên biết

- Điều kiện "một khi hỏng thì hỏng mãi" trên tiền tố/hậu tố tính được bằng một lượt quét, biến kiểm tra O(n) thành O(1).
- Mẫu "điểm cắt + tiền tố/hậu tố" xuất hiện rất thường: tính trước thông tin hai phía rồi thử mọi điểm cắt.
- Chú ý "chặt": hai phần tử bằng nhau phá vỡ cả tăng chặt lẫn giảm chặt.
- Tổng có thể vượt 32 bit, dùng kiểu 64 bit.

### Bài nâng cao gợi ý

- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845): tìm ngọn núi dài nhất bằng thông tin tăng/giảm hai phía.
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671): kết hợp dãy con tăng dài nhất từ hai phía.
- [2163. Minimum Difference in Sums After Removal of Elements](17-sap-xep-heap-chia-de-tri.md#p2163): tối thiểu chênh lệch tổng với tiền tố/hậu tố và heap.
- [2780. Minimum Index of a Valid Split](01-mang-va-bang-bam.md#p2780): thử mọi điểm cắt với thông tin tiền tố.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p3724"></a>3724. Minimum Operations to Transform Array

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-transform-array/) · [Lời giải 4 ngôn ngữ](../../medium/3724-minimum-operations-to-transform-array/)

### Bài toán hỏi gì

Biến mảng `nums1` (dài `n`) thành `nums2` (dài `n + 1`) bằng ba loại thao tác, mỗi thao tác tốn 1: tăng một phần tử thêm 1, giảm một phần tử đi 1, hoặc chép một phần tử hiện có vào cuối mảng. Tìm tổng chi phí nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums1: int[], nums2: int[]) → int`

```text
nums1 = [2, 8], nums2 = [1, 7, 3]
→ 4

nums1 = [1, 3, 6], nums2 = [2, 4, 5, 3]
→ 4

nums1 = [2], nums2 = [3, 4]
→ 3
```

### Cách nghĩ

- **Phần bắt buộc:** mỗi vị trí `i < n` phải đi từ `nums1[i]` tới `nums2[i]`, tốn ít nhất `|nums1[i] − nums2[i]|`. Mảng phải dài thêm 1, nên cần đúng một lần chép (thêm lần chép chỉ làm mảng dài hơn).
- **Câu hỏi then chốt:** phần tử cuối `target = nums2[n]` tốn thêm bao nhiêu? Bản sao có thể được chép **ở bất kỳ thời điểm nào** trong hành trình của `nums1[i]`. Khi `nums1[i]` đi dần tới `nums2[i]`, nó đi qua mọi giá trị trong đoạn `[lo, hi]` giữa hai đầu. Vậy ta được chép miễn phí bất kỳ giá trị nào trong đoạn đó.
- Nếu `target` nằm trong đoạn, chi phí thêm bằng 0. Ngược lại, chép ở đầu mút gần nhất rồi chỉnh bản sao tới `target`, tốn khoảng cách tới đoạn.
- Không có lợi khi đưa `nums1[i]` ra khỏi đoạn `[lo, hi]` chỉ để chép: phần đi vòng phải trả hai lần, trong khi chỉnh trực tiếp bản sao chỉ trả một lần.
- Đáp án = tổng khoảng cách + 1 + min theo `i` của khoảng cách từ `target` tới đoạn `[lo_i, hi_i]`.

### Kiến thức cần có trước

- Chi phí di chuyển một giá trị từng bước bằng khoảng cách tuyệt đối: [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462).
- Khoảng cách từ một điểm tới một đoạn trên trục số.

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [2, 8]`, `nums2 = [1, 7, 3]`, `target = 3`:

```mermaid
flowchart TD
    A["Vị trí 0: 2 → 1, tốn 1<br/>đoạn [1, 2]"] --> C["Khoảng cách từ 3 tới [1, 2] = 1"]
    B["Vị trí 1: 8 → 7, tốn 1<br/>đoạn [7, 8]"] --> D["Khoảng cách từ 3 tới [7, 8] = 4"]
    C --> E["Thêm nhỏ nhất = 1"]
    D --> E
    E --> R(["1 + 1 + 1 lần chép + 1 = 4"])
```

Quyết định cho từng vị trí:

```mermaid
flowchart LR
    Q{"lo ≤ target ≤ hi?"} -- "có" --> Z["Thêm 0: chép đúng lúc<br/>giá trị đi qua target"]
    Q -- "không" --> W["Thêm min(|lo − target|, |hi − target|)"]
```

### Các bước giải

1. `total = 1` (lần chép), `extra = ∞`.
2. Với mỗi `i`: cộng `|nums1[i] − nums2[i]|` vào `total`.
3. Nếu `target` nằm giữa `nums1[i]` và `nums2[i]` thì `extra = 0`; ngược lại `extra = min(extra, |nums1[i] − target|, |nums2[i] − target|)`.
4. Trả về `total + extra` (dùng số nguyên 64 bit).

### Độ phức tạp

- **Thời gian:** O(n), một lần duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Một thao tác "sao chép" có thể diễn ra giữa chừng: hãy hỏi giá trị đó **đi qua những trạng thái nào**, không chỉ trạng thái đầu và cuối.
- Khoảng cách từ điểm tới đoạn là 0 khi điểm nằm trong đoạn, ngược lại là khoảng cách tới đầu mút gần nhất.
- Tổng chi phí có thể vượt 2^31: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): tổng khoảng cách tuyệt đối nhỏ nhất.
- [2448. Minimum Cost to Make Array Equal](08-tim-kiem-nhi-phan.md#p2448): chi phí có trọng số khi đưa mọi phần tử về một giá trị.
- [1775. Equal Sum Arrays With Minimum Number of Operations](#p1775): tham lam trên lượng thay đổi của từng thao tác.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p3727"></a>3727. Maximum Alternating Sum of Squares

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-alternating-sum-of-squares/) · [Lời giải 4 ngôn ngữ](../../medium/3727-maximum-alternating-sum-of-squares/)

### Bài toán hỏi gì

Được sắp xếp lại mảng tùy ý. Điểm của một cách xếp là bình phương phần tử thứ 0, trừ bình phương phần tử thứ 1, cộng bình phương phần tử thứ 2, cứ thế đan dấu. Tìm điểm lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxAlternatingSum(nums: int[]) → int`

```text
nums = [1, 2, 3]
→ 12

nums = [1, -1, 2, -2, 3, -3]
→ 16

nums = [5]
→ 25
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị, O(n!), không khả thi.
- **Bỏ bớt thông tin thừa:** dấu của phần tử không quan trọng, chỉ bình phương của nó. Và vị trí cụ thể cũng không quan trọng, chỉ quan trọng nó rơi vào **ô dấu cộng** (chỉ số chẵn) hay **ô dấu trừ** (chỉ số lẻ). Có `⌈n/2⌉` ô cộng và `⌊n/2⌋` ô trừ, số lượng cố định.
- Bài toán trở thành: chia các bình phương thành nhóm cộng (cỡ `⌈n/2⌉`) và nhóm trừ (cỡ `⌊n/2⌋`) sao cho tổng nhóm cộng trừ tổng nhóm trừ lớn nhất.
- **Lập luận trao đổi:** nếu một bình phương lớn `A` nằm ở nhóm trừ và một bình phương nhỏ `a` ở nhóm cộng, đổi chỗ chúng làm điểm tăng `2(A − a) ≥ 0`. Vậy nhóm cộng là các bình phương lớn nhất, nhóm trừ là các bình phương nhỏ nhất.
- Sắp xếp các bình phương là xong.

### Kiến thức cần có trước

- Sắp xếp và lập luận trao đổi cho tham lam.
- Bình phương của số âm: [977. Squares of a Sorted Array](02-hai-con-tro.md#p0977).

### Ý tưởng và sơ đồ

Ví dụ `nums = [-3, 1, 4, -1, 5]`: bình phương `[9, 1, 16, 1, 25]`, sắp xếp `[1, 1, 9, 16, 25]`.

```mermaid
flowchart LR
    A["Bình phương đã sắp:<br/>1, 1, 9, 16, 25"] --> M["Nhóm trừ (2 nhỏ nhất):<br/>1 + 1 = 2"]
    A --> P["Nhóm cộng (3 lớn nhất):<br/>9 + 16 + 25 = 50"]
    M --> R(["50 − 2 = 48"])
    P --> R
```

Vì sao đổi chỗ luôn có lợi:

```mermaid
flowchart TD
    X["A lớn ở ô trừ, a nhỏ ở ô cộng"] --> Y["Đổi chỗ"]
    Y --> Z["Điểm thay đổi: +A − a − (−A + a)<br/>= 2(A − a) ≥ 0"]
    Z --> W(["Không bao giờ thiệt"])
```

### Các bước giải

1. Bình phương mọi phần tử (kiểu 64 bit) và sắp xếp tăng dần.
2. `minus = n / 2` (chia nguyên).
3. Trừ tổng `minus` phần tử đầu, cộng tổng các phần tử còn lại.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho mảng bình phương.

### Sau bài này bạn nên biết

- Khi được phép sắp xếp lại tùy ý, hãy hỏi: vị trí nào thực sự khác nhau? Ở đây chỉ có hai loại ô.
- Lập luận trao đổi là cách chứng minh tham lam ngắn gọn và chắc chắn nhất.
- Tổng có thể tới khoảng 10^5 · 1.6·10^9: cần số nguyên 64 bit.

### Bài nâng cao gợi ý

- [1913. Maximum Product Difference Between Two Pairs](01-mang-va-bang-bam.md#p1913): chọn phần tử lớn nhất và nhỏ nhất cho hai vai trò đối lập.
- [1877. Minimize Maximum Pair Sum in Array](02-hai-con-tro.md#p1877): sắp xếp rồi ghép cặp bằng lập luận trao đổi.
- [1911. Maximum Alternating Subsequence Sum](10-quy-hoach-dong.md#p1911): tổng đan dấu nhưng phải giữ thứ tự, cần quy hoạch động.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3767"></a>3767. Maximize Points After Choosing K Tasks

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-points-after-choosing-k-tasks/) · [Lời giải 4 ngôn ngữ](../../medium/3767-maximize-points-after-choosing-k-tasks/)

### Bài toán hỏi gì

Mỗi nhiệm vụ phải được làm bằng một trong hai kỹ thuật, mỗi kỹ thuật cho số điểm riêng. Phải có ít nhất `k` nhiệm vụ dùng kỹ thuật 1. Tính tổng điểm lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxPoints(technique1: int[], technique2: int[], k: int) → int`

```text
technique1 = [5, 2, 10], technique2 = [10, 3, 8], k = 2
→ 22

technique1 = [10, 20, 30], technique2 = [5, 15, 25], k = 2
→ 60

technique1 = [1], technique2 = [100], k = 0
→ 100
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách gán, 2^n khả năng. Không khả thi.
- **Đặt mốc:** giả sử ban đầu mọi nhiệm vụ đều dùng kỹ thuật 2. Chuyển nhiệm vụ `i` sang kỹ thuật 1 mang lại **lợi ích** `g[i] = t1[i] − t2[i]` (có thể âm).
- **Hai loại chuyển:**
  - Chuyển có lợi (`g > 0`): luôn nên làm, bất kể ràng buộc.
  - Chuyển **bắt buộc** để đủ `k`: nên chọn những nhiệm vụ có lợi ích lớn nhất (ít lỗ nhất). Lập luận hoán đổi: nếu chọn một nhiệm vụ lợi ích nhỏ hơn thay cho một nhiệm vụ lợi ích lớn hơn chưa được chọn, đổi chỗ chúng chỉ làm tổng tăng.
- Gộp lại: sắp `g` giảm dần, lấy chắc chắn `k` phần tử đầu, rồi lấy thêm các phần tử còn dương. Vì đã sắp giảm dần, "các phần tử dương sau `k`" chính là phần tiếp nối liên tục.

### Kiến thức cần có trước

- Tham lam với lập luận hoán đổi.
- Kỹ thuật đặt mốc và xét **chênh lệch**: [1029. Two City Scheduling](#p1029).
- Sắp xếp hoặc heap để lấy k phần tử lớn nhất.

### Ý tưởng và sơ đồ

Ví dụ `t1 = [5, 2, 10]`, `t2 = [10, 3, 8]`, `k = 2`: mốc là tổng `t2 = 21`, lợi ích `[−5, −1, 2]`.

```mermaid
flowchart LR
    S["Sắp giảm: 2, -1, -5"] --> A["vị trí 0: 2<br/>bắt buộc, cộng: 23"]
    A --> B["vị trí 1: -1<br/>bắt buộc, cộng: 22"]
    B --> C["vị trí 2: -5<br/>không bắt buộc, âm: bỏ"]
    C --> R(["Đáp án 22"])
```

Quy tắc cho từng lợi ích sau khi sắp:

```mermaid
flowchart TD
    G["Lợi ích g ở vị trí i"] --> Q{"i < k?"}
    Q -- "Có" --> T["Cộng g (bắt buộc)"]
    Q -- "Không" --> P{"g > 0?"}
    P -- "Có" --> T
    P -- "Không" --> S["Bỏ qua"]
```

### Các bước giải

1. Mốc: `total = Σ t2`.
2. Tính `g[i] = t1[i] − t2[i]`, sắp giảm dần.
3. Với mỗi vị trí `i`: cộng `g[i]` nếu `i < k` hoặc `g[i] > 0`.
4. Trả về `total` (số nguyên 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp.
- **Bộ nhớ:** O(n) cho mảng lợi ích.

### Sau bài này bạn nên biết

- Bài "chọn một trong hai lựa chọn cho mỗi phần tử" thường quy về **chênh lệch** so với một mốc.
- Ràng buộc "ít nhất k" tách thành phần bắt buộc (k lợi ích lớn nhất) và phần tự nguyện (lợi ích dương).
- Tổng có thể vượt 2^31: dùng số 64 bit.

### Bài nâng cao gợi ý

- [2611. Mice and Cheese](#p2611): gần như cùng bài nhưng đúng `k` thay vì ít nhất `k`.
- [1029. Two City Scheduling](#p1029): chia đều hai nhóm, sắp theo chênh lệch chi phí.
- [1005. Maximize Sum Of Array After K Negations](#p1005): tham lam với số lần thao tác bắt buộc.

### Bài liên quan (cùng tag)

- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p3776"></a>3776. Minimum Moves to Balance Circular Array

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-balance-circular-array/) · [Lời giải 4 ngôn ngữ](../../medium/3776-minimum-moves-to-balance-circular-array/)

### Bài toán hỏi gì

Các giá trị nằm trên một vòng tròn, trong đó nhiều nhất một giá trị âm. Mỗi bước được chuyển một đơn vị từ một vị trí sang vị trí kề bên. Tìm số bước ít nhất để mọi giá trị không âm, hoặc `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minMoves(balance: int[]) → int`

```text
balance = [5, 1, -4]
→ 4

balance = [1, 2, -5, 2]
→ 6

balance = [-3, 2]
→ -1
```

### Cách nghĩ

- **Khi nào không thể?** Tổng không đổi khi chuyển đơn vị. Nếu tổng âm thì mãi mãi còn giá trị âm: trả `-1`. Nếu tổng không âm thì luôn làm được (chuyển dần dọc vòng tròn).
- Nếu không có giá trị âm: đáp án `0`.
- Chỉ **một** vị trí thiếu, thiếu `need` đơn vị. Một đơn vị nằm cách nó `d` bước cần đúng `d` bước để chuyển tới (đi đường ngắn nhất trên vòng tròn; các vị trí trung gian không bị âm vì đơn vị chỉ đi qua).
- Vậy đây là bài **tham lam theo khoảng cách**: lấy đơn vị từ những vị trí **gần nhất trước**. Khoảng cách 1 ở hai bên, rồi khoảng cách 2, ... cho đến khi đủ. Lấy xa hơn khi còn đơn vị gần chỉ làm tăng chi phí.
- Bẫy: khi vòng tròn có độ dài chẵn, ở khoảng cách `n/2` hai phía gặp nhau tại **cùng một vị trí**, chỉ được tính một lần.

### Kiến thức cần có trước

- Chỉ số vòng tròn: `(i + d) % n` và `((i - d) % n + n) % n`.
- Lập luận tham lam bằng trao đổi: thay một đơn vị xa bằng một đơn vị gần không bao giờ làm tệ hơn.

### Ý tưởng và sơ đồ

Ví dụ `[1, 2, -5, 2]`, vị trí âm là 2, cần 5 đơn vị:

```mermaid
flowchart LR
    A["d = 1: vị trí 1 và 3<br/>có 2 + 2 = 4 đơn vị<br/>lấy 4, tốn 4 · 1 = 4"] --> B["d = 2: vị trí 0 (hai phía trùng nhau)<br/>có 1 đơn vị<br/>lấy 1, tốn 1 · 2 = 2"]
    B --> R(["Tổng 6 bước"])
```

```mermaid
flowchart TD
    S{"Tổng < 0 ?"} -- "Có" --> M(["-1"])
    S -- "Không" --> N{"Có phần tử âm?"}
    N -- "Không" --> Z(["0"])
    N -- "Có" --> L["d = 1, 2, ...: lấy min(need, đơn vị ở khoảng cách d)"]
    L --> C["ans += lượng lấy · d; need giảm"]
    C --> Q{"need = 0 ?"}
    Q -- "Chưa" --> L
    Q -- "Rồi" --> R(["Trả về ans"])
```

### Các bước giải

1. Nếu tổng âm, trả `-1`; nếu không có phần tử âm, trả `0`.
2. Gọi `i` là vị trí âm, `need = -balance[i]`.
3. Với `d = 1, 2, ...`: lấy hai vị trí `i - d` và `i + d` (theo vòng tròn, tính một lần nếu trùng), lấy `min(need, tổng của chúng)`, cộng `lượng · d` vào đáp án.
4. Dừng khi `need = 0`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi vị trí được xét nhiều nhất một lần.
- **Bộ nhớ:** O(1) ngoài mảng đầu vào.

### Sau bài này bạn nên biết

- Bài "di chuyển đơn vị giữa các ô kề nhau" có chi phí bằng **tổng quãng đường**; khi chỉ có một đích, đi từ gần ra xa là tối ưu.
- Kiểm tra **bất biến** (ở đây là tổng) để phát hiện trường hợp không thể.
- Trên vòng tròn, luôn kiểm tra hai phía có trùng nhau không.
- Đáp án có thể vượt 32 bit: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [979. Distribute Coins in Binary Tree](13-cay-nhi-phan.md#p0979): chuyển đơn vị giữa các nút kề, chi phí là lưu lượng qua mỗi cạnh.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): tối thiểu tổng khoảng cách, đưa về trung vị.
- [134. Gas Station](#p0134): một bài khác trên vòng tròn với bất biến tổng.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3780"></a>3780. Maximum Sum of Three Numbers Divisible by Three

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-of-three-numbers-divisible-by-three/) · [Lời giải 4 ngôn ngữ](../../medium/3780-maximum-sum-of-three-numbers-divisible-by-three/)

### Bài toán hỏi gì

Chọn đúng ba phần tử ở ba vị trí khác nhau sao cho tổng chia hết cho 3 và tổng lớn nhất có thể. Nếu không chọn được bộ nào như vậy thì trả về `0`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumSum(nums: int[]) → int`

```text
nums = [4, 2, 3, 1]
→ 9

nums = [2, 1, 5]
→ 0

nums = [3, 6, 9]
→ 18
```

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba, O(n³). Với `n` lớn thì không được.
- **Chỉ số dư quan trọng:** tính chia hết cho 3 chỉ phụ thuộc vào số dư của từng số khi chia 3. Ba số dư có tổng chia hết cho 3 chỉ có bốn dạng: `(0, 0, 0)`, `(1, 1, 1)`, `(2, 2, 2)` và `(0, 1, 2)`.
- Trong mỗi dạng, muốn tổng lớn nhất thì lấy **các số lớn nhất** của nhóm số dư tương ứng. Vì vậy mỗi nhóm chỉ cần giữ **ba số lớn nhất**.
- Bài toán từ chọn trong `n` phần tử biến thành so sánh bốn ứng viên.

### Kiến thức cần có trước

- Phép chia lấy dư và tính chất `(a + b) mod 3 = (a mod 3 + b mod 3) mod 3`.
- Sắp xếp giảm dần, hoặc giữ top 3 bằng một lượt duyệt.
- Bài cùng tư tưởng nhóm theo số dư: [1262. Greatest Sum Divisible by Three](10-quy-hoach-dong.md#p1262).

### Ý tưởng và sơ đồ

Ví dụ `[4, 2, 3, 1]`:

```mermaid
flowchart LR
    A["Nhóm dư 0: [3]<br/>Nhóm dư 1: [4, 1]<br/>Nhóm dư 2: [2]"] --> B["(0,0,0), (1,1,1), (2,2,2):<br/>không đủ ba số"]
    A --> C["(0,1,2): 3 + 4 + 2 = 9"]
    B --> R(["Đáp án 9"])
    C --> R
```

```mermaid
flowchart TD
    S["Chia số vào ba nhóm theo x mod 3<br/>sắp mỗi nhóm giảm dần"] --> P1{"Nhóm r có ≥ 3 số?"}
    P1 -- "Có" --> U1["ứng viên: tổng ba số đầu nhóm r"]
    S --> P2{"Cả ba nhóm đều khác rỗng?"}
    P2 -- "Có" --> U2["ứng viên: max0 + max1 + max2"]
    U1 --> R(["Lấy ứng viên lớn nhất, mặc định 0"])
    U2 --> R
```

### Các bước giải

1. Chia các số vào ba nhóm theo số dư khi chia 3; sắp mỗi nhóm giảm dần.
2. Với mỗi nhóm có ít nhất ba số, xét tổng ba số đầu.
3. Nếu cả ba nhóm đều có số, xét tổng ba số lớn nhất của ba nhóm.
4. Trả về ứng viên lớn nhất, hoặc `0` nếu không có.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp (có thể O(n) nếu chỉ giữ top 3).
- **Bộ nhớ:** O(n) cho các nhóm.

### Sau bài này bạn nên biết

- Điều kiện chia hết cho `m` → **nhóm theo số dư**, rồi liệt kê các tổ hợp số dư hợp lệ.
- Khi chỉ chọn một số cố định phần tử, chỉ cần giữ **vài phần tử tốt nhất** mỗi nhóm.
- Đề nói "ba vị trí khác nhau": đừng lấy một phần tử hai lần, nên dạng `(r, r, r)` cần nhóm có đủ ba số.

### Bài nâng cao gợi ý

- [1262. Greatest Sum Divisible by Three](10-quy-hoach-dong.md#p1262): chọn số lượng tùy ý, giải bằng DP theo số dư hoặc bỏ phần tử nhỏ nhất theo nhóm.
- [15. 3Sum](02-hai-con-tro.md#p0015): chọn bộ ba với điều kiện tổng, dùng sắp xếp và hai con trỏ.
- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628): chọn ba số tối ưu, chỉ cần xét vài phần tử ở hai đầu.

### Bài liên quan (cùng tag)

- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p3781"></a>3781. Maximum Score After Binary Swaps

**Độ khó:** Trung bình · **Tag:** Array, String, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-after-binary-swaps/) · [Lời giải 4 ngôn ngữ](../../medium/3781-maximum-score-after-binary-swaps/)

### Bài toán hỏi gì

Mỗi vị trí có một giá trị và một bit. Được đổi chỗ một bit `1` với bit `0` đứng ngay bên trái nó, bao nhiêu lần tùy ý. Điểm là tổng giá trị tại các vị trí đang có bit `1`. Tìm điểm lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumScore(nums: int[], s: string) → int`

```text
nums = [2, 1, 5, 2, 3], s = "01010"
→ 7

nums = [4, 7, 2, 9], s = "0000"
→ 0

nums = [8], s = "1"
→ 8
```

### Cách nghĩ

- Phép đổi chỗ thực chất là **dời một số `1` sang trái** qua một số `0`. Các số `1` không bao giờ vượt qua nhau, và không bao giờ sang phải.
- Vậy số `1` thứ `t` (đếm từ trái) chỉ có thể dừng ở vị trí **không vượt quá** vị trí ban đầu của nó. Một tập vị trí đích đạt được khi và chỉ khi: với mọi tiền tố, số vị trí đích trong tiền tố **không nhiều hơn** số bit `1` ban đầu trong tiền tố đó.
- Đây là dạng **tham lam lập lịch**: đi từ trái sang phải; mỗi khi gặp một bit `1`, ta "mở thêm một suất" được chọn một giá trị trong tiền tố đã đi qua. Chọn giá trị **lớn nhất còn lại** là tối ưu (lập luận trao đổi: thay một lựa chọn bằng giá trị lớn hơn vẫn giữ đúng điều kiện tiền tố).
- "Lớn nhất còn lại trong tập đang lớn dần" chính là **max-heap**.

### Kiến thức cần có trước

- Hàng đợi ưu tiên (heap); trong JS/TS phải tự cài heap nhị phân.
- Lập luận tham lam bằng trao đổi và điều kiện tiền tố (dạng định lý Hall cho khoảng).
- Bài tham lam với heap tương tự: [630. Course Schedule III](#p0630).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 1, 5, 2, 3]`, `s = "01010"`:

```mermaid
flowchart LR
    A["i = 0: đẩy 2<br/>heap {2}"] --> B["i = 1: đẩy 1, bit 1<br/>lấy 2, điểm 2"]
    B --> C["i = 2: đẩy 5<br/>heap {1, 5}"]
    C --> D["i = 3: đẩy 2, bit 1<br/>lấy 5, điểm 7"]
    D --> E["i = 4: đẩy 3<br/>bit 0"]
    E --> R(["Điểm 7"])
```

Kết quả tương ứng với việc dời hai số `1` về vị trí 0 và 2.

```mermaid
flowchart TD
    S["Vị trí i"] --> P["Đẩy nums[i] vào max-heap"]
    P --> Q{"s[i] = 1 ?"}
    Q -- "Có" --> T["Lấy max ra, cộng vào điểm"]
    Q -- "Không" --> N["Sang i + 1"]
    T --> N
```

### Các bước giải

1. Duyệt `i` từ trái sang phải, đẩy `nums[i]` vào max-heap.
2. Nếu `s[i] = '1'`, lấy phần tử lớn nhất ra và cộng vào điểm.
3. Trả về điểm sau khi duyệt hết.

### Độ phức tạp

- **Thời gian:** O(n log n) cho các thao tác heap.
- **Bộ nhớ:** O(n) cho heap.

### Sau bài này bạn nên biết

- Khi mỗi "suất chọn" chỉ được lấy phần tử **trong tiền tố**, quét tiền tố và dùng heap lấy phần tử tốt nhất mỗi khi một suất mở ra.
- Nhận ra phép đổi chỗ cục bộ thực chất cho phép những cấu hình nào là bước quan trọng nhất.
- Điểm có thể vượt 32 bit: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [630. Course Schedule III](#p0630): tham lam với heap và điều kiện tiền tố về thời gian.
- [871. Minimum Number of Refueling Stops](#p0871): đi qua tiền tố, dùng heap để chọn trạm tốt nhất khi cần.
- [1353. Maximum Number of Events That Can Be Attended](#p1353): mở suất theo thời gian, heap chọn sự kiện.
- [502. IPO](#p0502): tập ứng viên lớn dần theo điều kiện, mỗi bước chọn lớn nhất bằng heap.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, String)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue), String)
- [420. Strong Password Checker](04-xu-ly-chuoi.md#p0420) (Greedy, Heap (Priority Queue), String)
- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue))
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue))
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue))

---

## <a id="p3788"></a>3788. Maximum Score of a Split

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-of-a-split/) · [Lời giải 4 ngôn ngữ](../../medium/3788-maximum-score-of-a-split/)

### Bài toán hỏi gì

Cắt mảng thành phần trái và phần phải, cả hai đều khác rỗng. Điểm của một nhát cắt là tổng phần trái trừ đi phần tử nhỏ nhất của phần phải. Tìm điểm lớn nhất trên mọi nhát cắt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumScore(nums: int[]) → int`

```text
nums = [10, -1, 3, -4, -5]
→ 17

nums = [-7, -5, 3]
→ -2

nums = [1, 1]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí cắt, tính lại tổng bên trái và min bên phải: O(n²).
- **Quan sát:** mỗi nhát cắt cần đúng hai con số, và cả hai đều "trượt" được:
  - tổng bên trái là **tổng tiền tố**, tăng dần khi ta đi từ trái sang;
  - min bên phải là **min hậu tố**, có thể tính sẵn cho mọi vị trí bằng một lượt đi từ phải sang.
- Khi đã có hai mảng đó, mỗi nhát cắt được chấm điểm trong O(1). Đây là mẫu "tiền tố bên trái, hậu tố bên phải" rất hay gặp.
- Lưu ý điểm có thể âm (khi mọi số đều âm), nên khởi tạo kết quả bằng âm vô cực chứ không phải 0.

### Kiến thức cần có trước

- Tổng tiền tố: [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303).
- Mảng min/max hậu tố tính bằng một lượt từ phải sang trái: [42. Trapping Rain Water](02-hai-con-tro.md#p0042).

### Ý tưởng và sơ đồ

Với `nums = [10, -1, 3, -4, -5]`, min hậu tố là `[-5, -5, -5, -5, -5]`:

```mermaid
flowchart LR
    I0["i = 0: tiền tố 10<br/>min phải -5<br/>điểm 15"] --> I1["i = 1: tiền tố 9<br/>min phải -5<br/>điểm 14"]
    I1 --> I2["i = 2: tiền tố 12<br/>min phải -5<br/>điểm 17"]
    I2 --> I3["i = 3: tiền tố 8<br/>min phải -5<br/>điểm 13"]
    I3 --> R(["Lớn nhất: 17"])
```

Hai lượt duyệt độc lập:

```mermaid
flowchart TD
    A["Lượt 1 (phải sang trái):<br/>suffixMin[i] = min(nums[i], suffixMin[i+1])"] --> B["Lượt 2 (trái sang phải):<br/>prefix += nums[i]"]
    B --> C["score = prefix - suffixMin[i+1]"]
    C --> D(["best = max(best, score)"])
```

### Các bước giải

1. Tính `suffixMin` từ phải sang trái.
2. Duyệt `i` từ `0` đến `n - 2`, cộng dồn `prefix`.
3. Cập nhật `best = max(best, prefix - suffixMin[i + 1])`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(n) cho mảng min hậu tố (có thể bớt nếu tính min hậu tố trước rồi chỉ giữ tổng chạy).

### Sau bài này bạn nên biết

- Khi mỗi vị trí cắt cần "thông tin bên trái" và "thông tin bên phải", hãy tính sẵn mảng tiền tố và mảng hậu tố.
- Khởi tạo đáp án bằng âm vô cực khi điểm có thể âm; khởi tạo bằng 0 là lỗi phổ biến.
- Tổng tiền tố có thể vượt `int` (10^5 phần tử cỡ 10^9), dùng `long`.

### Bài nâng cao gợi ý

- [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): lợi nhuận tốt nhất dùng min tiền tố, cùng kiểu "một bên tích lũy, một bên cực trị".
- [2012. Sum of Beauty in the Array](18-mang-cong-don-va-cay-fenwick.md#p2012): kết hợp max tiền tố và min hậu tố tại mỗi vị trí.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): hai mảng cực trị (tiền tố và hậu tố) quyết định lượng nước tại mỗi cột.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p3789"></a>3789. Minimum Cost to Acquire Required Items

**Độ khó:** Trung bình · **Tag:** Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-acquire-required-items/) · [Lời giải 4 ngôn ngữ](../../medium/3789-minimum-cost-to-acquire-required-items/)

### Bài toán hỏi gì

Có ba loại món hàng: loại chỉ tính cho yêu cầu 1, loại chỉ tính cho yêu cầu 2, và loại tính cho cả hai, mỗi loại một giá. Cần đạt ít nhất `need1` đơn vị yêu cầu 1 và `need2` đơn vị yêu cầu 2. Tìm tổng chi phí nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumCost(cost1: int, cost2: int, costBoth: int, need1: int, need2: int) → int`

```text
cost1 = 3, cost2 = 2, costBoth = 1, need1 = 3, need2 = 2
→ 3

cost1 = 5, cost2 = 4, costBoth = 15, need1 = 2, need2 = 3
→ 22

cost1 = 5, cost2 = 4, costBoth = 15, need1 = 0, need2 = 0
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi số lượng của cả ba loại: không gian ba chiều, lại với `need` tới 10^9, không thể.
- **Cố định biến khó nhất.** Nếu biết số món "cả hai" là `k`, phần còn lại bị ép buộc: mua thêm `max(0, need1 - k)` món loại 1 và `max(0, need2 - k)` món loại 2. Chi phí là hàm một biến:
  `f(k) = k · costBoth + max(0, need1 - k) · cost1 + max(0, need2 - k) · cost2`.
- Mua quá `max(need1, need2)` món "cả hai" là thừa, nên `k` chạy từ `0` đến `max(need1, need2)`. Nhưng vẫn quá nhiều để duyệt.
- **Hình dạng của hàm:** `f` là **tuyến tính từng khúc**, chỉ gãy tại `min(need1, need2)` và `max(need1, need2)`. Một hàm tuyến tính trên một đoạn đạt cực tiểu ở đầu mút. Vậy chỉ cần thử ba điểm: `0`, `min`, `max`.
- Trực giác: trên khúc đầu (cả hai yêu cầu còn thiếu), thêm một món "cả hai" lời khi `costBoth < cost1 + cost2`; trên khúc giữa (chỉ một yêu cầu còn thiếu), lời khi `costBoth` rẻ hơn giá lẻ của yêu cầu đó. Mỗi khúc là một quyết định "tất cả hoặc không có gì".

### Kiến thức cần có trước

- Hàm tuyến tính và cực trị tại đầu mút đoạn.
- Tư duy "cố định một biến, phần còn lại tham lam".

### Ý tưởng và sơ đồ

Ba ứng viên và cách chọn:

```mermaid
flowchart TD
    A["k = 0<br/>mua lẻ toàn bộ"] --> M(["Đáp án = min của ba giá trị"])
    B["k = min(need1, need2)<br/>dùng món đôi cho phần chung"] --> M
    C["k = max(need1, need2)<br/>chỉ dùng món đôi"] --> M
```

Ví dụ `cost1 = 3`, `cost2 = 2`, `costBoth = 1`, `need1 = 3`, `need2 = 2`:

```mermaid
flowchart LR
    K0["f(0) = 3·3 + 2·2 = 13"] --> K2["f(2) = 2·1 + 1·3 = 5"]
    K2 --> K3["f(3) = 3·1 = 3"]
    K3 --> R(["Nhỏ nhất: 3"])
```

Món đôi rẻ hơn cả hai món lẻ, nên mua toàn món đôi là tối ưu, dù thừa một đơn vị cho yêu cầu 2.

### Các bước giải

1. Định nghĩa `f(k)` như trên (dùng số nguyên 64-bit).
2. Tính `f(0)`, `f(min(need1, need2))`, `f(max(need1, need2))`.
3. Trả về giá trị nhỏ nhất.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một biến điều khiển mọi thứ, hãy viết chi phí thành hàm của biến đó và nhìn **hình dạng** của hàm (tuyến tính, lồi...) trước khi định duyệt.
- Hàm tuyến tính từng khúc chỉ cần thử tại các điểm gãy và hai đầu mút.
- `need` tới 10^9 và giá tới 10^6: tích vượt `int`, phải dùng `long`.

### Bài nâng cao gợi ý

- [2240. Number of Ways to Buy Pens and Pencils](05-toan-va-bit.md#p2240): cũng cố định số lượng một loại rồi tính phần còn lại bằng công thức.
- [2144. Minimum Cost of Buying Candies With Discount](17-sap-xep-heap-chia-de-tri.md#p2144): tham lam về giá khi mua nhiều món.
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648): tối ưu khi số lượng cực lớn, phải tính theo khối thay vì từng đơn vị.

### Bài liên quan (cùng tag)

- [670. Maximum Swap](05-toan-va-bit.md#p0670) (Greedy, Math)
- [738. Monotone Increasing Digits](05-toan-va-bit.md#p0738) (Greedy, Math)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Greedy, Math)
- [910. Smallest Range II](05-toan-va-bit.md#p0910) (Greedy, Math)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Greedy, Math)
- [991. Broken Calculator](05-toan-va-bit.md#p0991) (Greedy, Math)

---

## <a id="p3854"></a>3854. Minimum Operations to Make Array Parity Alternating

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/) · [Lời giải 4 ngôn ngữ](../../medium/3854-minimum-operations-to-make-array-parity-alternating/)

### Bài toán hỏi gì

Mỗi thao tác cộng hoặc trừ 1 vào một phần tử. Cần làm cho hai phần tử kề nhau luôn khác tính chẵn lẻ với số thao tác ít nhất, và trong mọi mảng đạt được bằng **đúng** số thao tác ít nhất đó, tìm giá trị nhỏ nhất của `max - min`. Trả về cả hai số.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `makeParityAlternating(nums: int[]) → int[]`

```text
nums = [-2, -3, 1, 4]
→ [2, 6]

nums = [0, 2, -2]
→ [1, 3]

nums = [7]
→ [0, 0]
```

### Cách nghĩ

- **Chỉ có hai khuôn mẫu:** mảng xen kẽ chẵn lẻ hoặc là "chẵn ở chỉ số chẵn", hoặc là "lẻ ở chỉ số chẵn". Chọn khuôn rồi, mỗi phần tử hoặc đã khớp tính chẵn lẻ, hoặc chưa.
- **Câu hỏi thứ nhất dễ:** phần tử chưa khớp cần ít nhất 1 thao tác, và 1 thao tác (`+1` hoặc `-1`) là đủ. Phần tử đã khớp không cần gì. Vậy số thao tác của một khuôn = số phần tử lệch, đáp án thứ nhất là min của hai khuôn.
- **"Đúng bằng số thao tác ít nhất" khóa chặt mọi lựa chọn:** không còn thao tác dư nào. Mỗi phần tử lệch dịch đúng một bước, sang `x - 1` hoặc `x + 1`; phần tử khớp đứng yên (dịch nó tốn ít nhất 2 thao tác). Và chỉ những khuôn đạt min mới được xét.
- **Câu hỏi thứ hai trở thành bài kinh điển:** mỗi phần tử có một tập ứng viên (1 hoặc 2 giá trị), chọn mỗi phần tử một ứng viên sao cho khoảng `max - min` nhỏ nhất. Đây đúng là bài "khoảng nhỏ nhất phủ ít nhất một phần tử từ mỗi danh sách": trộn mọi ứng viên, sắp xếp, rồi trượt cửa sổ.
- **Vì sao cửa sổ trượt đúng:** một lựa chọn có `max - min = w` tương ứng một đoạn giá trị độ rộng `w` chứa ít nhất một ứng viên của mọi phần tử, và ngược lại. Với mỗi đầu phải, cửa sổ hẹp nhất còn phủ đủ cho ta đầu trái lớn nhất; hai con trỏ chỉ tiến về phía trước.

### Kiến thức cần có trước

- Tính chẵn lẻ của số âm: dùng `x & 1` (đúng cả với số âm trong biểu diễn bù hai).
- Kỹ thuật cửa sổ trượt với bộ đếm "đã phủ đủ bao nhiêu nhóm", như [76. Minimum Window Substring](03-cua-so-truot.md#p0076).
- Bài cùng tư tưởng khuôn mẫu xen kẽ: [1758. Minimum Changes To Make Alternating Binary String](04-xu-ly-chuoi.md#p1758).

### Ý tưởng và sơ đồ

Với `nums = [-2, -3, 1, 4]`: khuôn "chẵn ở chỉ số chẵn" lệch ở `1` và `4`; khuôn kia lệch ở `-2` và `-3`. Cả hai cần 2 thao tác nên đều được xét.

```mermaid
flowchart TD
    N["nums = [-2, -3, 1, 4]"] --> P0["Khuôn chẵn-lẻ-chẵn-lẻ<br/>lệch: 1, 4 → 2 thao tác"]
    N --> P1["Khuôn lẻ-chẵn-lẻ-chẵn<br/>lệch: -2, -3 → 2 thao tác"]
    P0 --> C0["Ứng viên: {-2} {-3} {0, 2} {3, 5}<br/>khoảng tốt nhất [-3, 3] = 6"]
    P1 --> C1["Ứng viên: {-3, -1} {-4, -2} {1} {4}<br/>khoảng tốt nhất [-2, 4] = 6"]
    C0 --> R(["[2, 6]"])
    C1 --> R
```

Cửa sổ trượt trên các ứng viên đã sắp xếp của khuôn đầu (mỗi ứng viên gắn với phần tử chủ của nó):

```mermaid
flowchart LR
    A["Sắp xếp: -3(1) -2(0) 0(2) 2(2) 3(3) 5(3)"] --> B["Mở rộng phải đến 3(3):<br/>đã phủ đủ 4 phần tử"]
    B --> C["Độ rộng 3 - (-3) = 6<br/>bỏ -3(1): mất phần tử 1"]
    C --> D["Mở rộng đến 5(3): vẫn thiếu phần tử 1"]
    D --> R(["Kết quả khuôn này: 6"])
```

### Các bước giải

1. Đếm số phần tử lệch cho hai khuôn; `ops` = số nhỏ hơn.
2. Với mỗi khuôn có số lệch bằng `ops`: tạo danh sách ứng viên (phần tử khớp: chính nó; phần tử lệch: `x - 1` và `x + 1`), sắp xếp theo giá trị.
3. Trượt cửa sổ với mảng đếm theo phần tử chủ và biến `covered`; mỗi khi `covered == n`, ghi nhận độ rộng rồi co trái.
4. Trả về `[ops, độ rộng nhỏ nhất]`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp tối đa 2n ứng viên.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi đề yêu cầu tối ưu thứ hai "trong số các cách đạt tối ưu thứ nhất", hãy hỏi: tối ưu thứ nhất còn để lại bao nhiêu tự do? Ở đây gần như không còn: mỗi phần tử chỉ có tối đa hai giá trị.
- Bài "chọn mỗi nhóm một giá trị để khoảng nhỏ nhất" luôn đưa được về sắp xếp + cửa sổ trượt phủ mọi nhóm.
- Đừng quên xét **cả hai** khuôn khi chúng hòa về số thao tác.
- Độ rộng có thể gần 2·10^9: vẫn vừa số nguyên 32-bit có dấu, nhưng nên tính trung gian bằng 64-bit cho an toàn.

### Bài nâng cao gợi ý

- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632): bài gốc của kỹ thuật cửa sổ phủ mọi nhóm.
- [910. Smallest Range II](05-toan-va-bit.md#p0910): mỗi phần tử được cộng hoặc trừ `k`, cực tiểu hóa `max - min` bằng sắp xếp và điểm chia.
- [1758. Minimum Changes To Make Alternating Binary String](04-xu-ly-chuoi.md#p1758): đếm lệch theo hai khuôn xen kẽ.
- [76. Minimum Window Substring](03-cua-so-truot.md#p0076): cửa sổ trượt nhỏ nhất chứa đủ mọi ký tự cần thiết.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p3868"></a>3868. Minimum Cost to Equalize Arrays Using Swaps

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-equalize-arrays-using-swaps/) · [Lời giải 4 ngôn ngữ](../../medium/3868-minimum-cost-to-equalize-arrays-using-swaps/)

### Bài toán hỏi gì

Cho hai mảng cùng độ dài. Được đổi chỗ tùy ý các phần tử **trong cùng một mảng** miễn phí, và đổi chỗ hai phần tử cùng chỉ số **giữa hai mảng** với giá 1. Tìm chi phí nhỏ nhất để hai mảng giống hệt nhau, hoặc `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCost(nums1: int[], nums2: int[]) → int`

```text
nums1 = [10, 20], nums2 = [20, 10]
→ 0

nums1 = [10, 10], nums2 = [20, 20]
→ 1

nums1 = [10, 20], nums2 = [30, 40]
→ -1
```

### Cách nghĩ

- **Bỏ thứ tự đi:** đổi chỗ trong mảng là miễn phí, nên thứ tự không quan trọng; mỗi mảng chỉ còn là một **đa tập** (multiset). "Giống hệt nhau" trở thành "cùng đa tập".
- **Phép đổi có phí làm gì?** Nó chuyển một phần tử từ `nums1` sang `nums2` và một phần tử ngược lại. Nhờ đổi chỗ miễn phí, ta có thể đưa bất kỳ phần tử nào của `nums1` và bất kỳ phần tử nào của `nums2` về cùng một chỉ số trước khi đổi.
- **Khi nào không thể?** Nếu một giá trị có tổng số lần xuất hiện lẻ thì không chia đều cho hai mảng được: trả về `-1`.
- **Đếm phần dư:** cuối cùng `nums1` phải có đúng một nửa số bản của mỗi giá trị. Với giá trị `v`, phần dư của `nums1` là `count1[v] - total[v] / 2`. Vì hai mảng cùng độ dài, tổng phần dư dương của `nums1` bằng tổng phần dư dương của `nums2`.
- **Mỗi phép đổi sửa được bao nhiêu?** Một phép đổi gửi một bản dư của `nums1` sang và nhận về một bản dư của `nums2`: sửa đúng một phần dư mỗi bên, không thể hơn. Vậy đáp án là tổng phần dư dương của `nums1`.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm.
- Lập luận "cận dưới + cách đạt cận" cho bài tối ưu đếm.
- Bài đổi chỗ để cân bằng hai giỏ: [2561. Rearranging Fruits](#p2561).

### Ý tưởng và sơ đồ

Với `nums1 = [1, 1, 1, 1]`, `nums2 = [2, 2, 2, 2]`: mỗi giá trị có tổng 4, mỗi mảng cần 2 bản.

```mermaid
flowchart TD
    T["Tổng: 1 có 4 bản, 2 có 4 bản<br/>mỗi mảng cần 2 bản mỗi loại"] --> D["nums1 dư 2 bản số 1<br/>nums2 dư 2 bản số 2"]
    D --> S1["Đổi 1: gửi 1 sang, nhận 2 về"]
    S1 --> S2["Đổi 2: gửi 1 sang, nhận 2 về"]
    S2 --> R(["Hai mảng đều là {1, 1, 2, 2}: chi phí 2"])
```

Luồng quyết định:

```mermaid
flowchart LR
    C["Đếm total[v] và count1[v]"] --> Q{"Có total[v] lẻ?"}
    Q -- "Có" --> N(["-1"])
    Q -- "Không" --> S(["Tổng max(0, count1[v] - total[v]/2)"])
```

### Các bước giải

1. Đếm `total[v]` trên cả hai mảng và `count1[v]` trên `nums1`.
2. Nếu có `total[v]` lẻ: trả về `-1`.
3. Trả về tổng của `max(0, count1[v] - total[v] / 2)` trên mọi giá trị.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho các bộ đếm.

### Sau bài này bạn nên biết

- Khi thao tác miễn phí cho phép hoán vị tùy ý, hãy **bỏ thứ tự** và làm việc với đa tập/bộ đếm.
- Bài tối ưu số thao tác: tìm **cận dưới** (mỗi thao tác sửa tối đa bao nhiêu) rồi chỉ ra cách đạt đúng cận đó.
- Kiểm tra tính khả thi trước (tổng lẻ) rồi mới tính chi phí.

### Bài nâng cao gợi ý

- [2561. Rearranging Fruits](#p2561): cùng khung đổi chỗ giữa hai giỏ, nhưng chi phí phụ thuộc giá trị, cần thêm mẹo dùng phần tử nhỏ nhất làm trung gian.
- [1657. Determine if Two Strings Are Close](01-mang-va-bang-bam.md#p1657): biến đổi tự do đưa về so sánh tần suất.
- [1247. Minimum Swaps to Make Strings Equal](04-xu-ly-chuoi.md#p1247): đếm các loại lệch rồi ghép cặp để có số lần đổi ít nhất.
- [2541. Minimum Operations to Make Array Equal II](#p2541): kiểm tra khả thi rồi cộng phần dư dương.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Counting, Greedy, Hash Table)
- [1054. Distant Barcodes](#p1054) (Array, Counting, Greedy, Hash Table)
- [1090. Largest Values From Labels](01-mang-va-bang-bam.md#p1090) (Array, Counting, Greedy, Hash Table)
- [1481. Least Number of Unique Integers after K Removals](01-mang-va-bang-bam.md#p1481) (Array, Counting, Greedy, Hash Table)
- [1775. Equal Sum Arrays With Minimum Number of Operations](#p1775) (Array, Counting, Greedy, Hash Table)
- [2131. Longest Palindrome by Concatenating Two Letter Words](#p2131) (Array, Counting, Greedy, Hash Table)

---

## <a id="p3872"></a>3872. Longest Arithmetic Sequence After Changing At Most One Element

**Độ khó:** Trung bình · **Tag:** Array, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/) · [Lời giải 4 ngôn ngữ](../../medium/3872-longest-arithmetic-sequence-after-changing-at-most-one-element/)

### Bài toán hỏi gì

Được phép sửa tối đa một phần tử của mảng thành một số nguyên bất kỳ. Sau đó chọn một đoạn con liên tiếp mà hiệu giữa các phần tử kề nhau đều bằng nhau (đoạn cấp số cộng). Đoạn đó dài nhất là bao nhiêu?

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestArithmetic(nums: int[]) → int`

```text
nums = [9, 7, 5, 10, 1]
→ 5

nums = [1, 2, 6, 7]
→ 3

nums = [5, 5, 5, 5]
→ 4
```

### Cách nghĩ

- **Ngây thơ:** thử sửa từng vị trí, mà giá trị mới thì vô số; hoặc xét mọi đoạn con rồi kiểm tra "có sửa một chỗ được không": O(n²) trở lên với n tới 10^5, quá chậm.
- **Câu hỏi then chốt:** trong đoạn tốt nhất, phần tử bị sửa nằm ở đâu? Chỉ có ba khả năng:
  1. không sửa gì: đoạn là một dãy cấp số cộng sẵn có;
  2. phần tử sửa nằm **ở mép**: ngay sau một dãy đang có (hoặc ngay trước). Ta luôn đặt được giá trị nối tiếp dãy, nên được thêm 1;
  3. phần tử sửa nằm **ở giữa**, làm cầu nối hai dãy hai bên.
- Trường hợp 3 là chỗ cần suy nghĩ: khi sửa `nums[i]`, hai hàng xóm `nums[i-1]` và `nums[i+1]` vẫn giữ nguyên, nên công sai bị **ép** thành `d = (nums[i+1] - nums[i-1]) / 2`, và phải là số nguyên. Biết `d`, bên trái kéo dài được cả dãy kết thúc tại `i-1` nếu dãy đó có đúng công sai `d`; bên phải tương tự.
- Vậy chỉ cần biết trước, cho mỗi chỉ số, độ dài dãy cấp số cộng dài nhất **kết thúc** tại đó (`left`) và **bắt đầu** tại đó (`right`). Đây là mẫu "tiền tố và hậu tố" giống bài xóa một phần tử để nối hai đoạn.

### Kiến thức cần có trước

- Đếm độ dài dãy liên tiếp thỏa điều kiện như [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413).
- Mẫu "bỏ/sửa một phần tử để nối hai đoạn" của [1493. Longest Subarray of 1's After Deleting One Element](03-cua-so-truot.md#p1493).

### Ý tưởng và sơ đồ

Với `nums = [9, 7, 5, 10, 1]`: `left = [1, 2, 3, 2, 2]`. Thử sửa `i = 3` (giá trị 10):

```mermaid
flowchart LR
    A["Hàng xóm: 5 và 1<br/>gap = 1 - 5 = -4, chẵn"] --> B["d = -2"]
    B --> C{"5 - 7 = -2 = d?"}
    C -- "Có" --> L["Bên trái góp left[2] = 3"]
    L --> R{"Còn phần tử sau 1?"}
    R -- "Không" --> RR["Bên phải góp 1"]
    RR --> T(["3 + 1 + 1 = 5<br/>mảng 9, 7, 5, 3, 1"])
```

Ba vị trí có thể của phần tử bị sửa:

```mermaid
flowchart TD
    Q{"Phần tử bị sửa nằm đâu?"} -- "Không sửa" --> N["Dãy sẵn có<br/>nằm trong left[i]"]
    Q -- "Ngay sau / trước một dãy" --> E["left[i] + 1 hoặc right[i] + 1"]
    Q -- "Ở giữa, vị trí i" --> M["d bị ép bởi hai hàng xóm<br/>left[i-1] nếu khớp d, + 1,<br/>+ right[i+1] nếu khớp d"]
    N --> R(["Lấy max, chặn bởi n"])
    E --> R
    M --> R
```

### Các bước giải

1. Tính `left[i]`: bằng `left[i-1] + 1` nếu hai hiệu cuối bằng nhau, ngược lại 2 (hai phần tử luôn là cấp số cộng); `left[0] = 1`.
2. Tính `right[i]` tương tự từ phải sang.
3. `best = max(left[i] + 1, right[i] + 1)` khi phần tử thêm vào tồn tại.
4. Với mỗi `i` ở giữa có `nums[i+1] - nums[i-1]` chẵn, tính `d`, độ dài trái, phải như trên và cập nhật `best`.
5. Trả về `min(best, n)`.

### Độ phức tạp

- **Thời gian:** O(n), ba lượt duyệt.
- **Bộ nhớ:** O(n) cho `left` và `right`.

### Sau bài này bạn nên biết

- Bài "được sửa/xóa một phần tử" thường giải bằng cách **liệt kê vị trí bị sửa** và ghép thông tin tiền tố với hậu tố.
- Khi giá trị mới là tự do, hãy để ràng buộc của các phần tử còn lại **ép** ra giá trị duy nhất có ích (ở đây công sai `d`).
- Bẫy: hiệu lẻ thì không có số nguyên ở giữa; chỉ nối dãy bên trái khi công sai của nó đúng bằng `d`, không phải mọi dãy kết thúc tại `i-1`.

### Bài nâng cao gợi ý

- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): được đổi tối đa `k` phần tử, chuyển sang cửa sổ trượt.
- [1027. Longest Arithmetic Subsequence](10-quy-hoach-dong.md#p1027): dãy con không liên tiếp, cần DP theo công sai.
- [1493. Longest Subarray of 1's After Deleting One Element](03-cua-so-truot.md#p1493): cùng mẫu nối hai đoạn qua một phần tử.

### Bài liên quan (cùng tag)

- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Enumeration)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Array, Enumeration)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Array, Enumeration)
- [1534. Count Good Triplets](05-toan-va-bit.md#p1534) (Array, Enumeration)
- [1566. Detect Pattern of Length M Repeated K or More Times](03-cua-so-truot.md#p1566) (Array, Enumeration)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Enumeration)

---

## <a id="p3897"></a>3897. Maximum Value of Concatenated Binary Segments

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-value-of-concatenated-binary-segments/) · [Lời giải 4 ngôn ngữ](../../hard/3897-maximum-value-of-concatenated-binary-segments/)

### Bài toán hỏi gì

Mỗi đoạn là một dãy bit `1` rồi một dãy bit `0` (số lượng cho trước). Sắp xếp lại thứ tự các đoạn rồi nối lại để số nhị phân thu được lớn nhất; trả về giá trị đó theo modulo 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxValue(nums1: int[], nums0: int[]) → int`

```text
nums1 = [1, 2], nums0 = [1, 0]
→ 14

nums1 = [3, 1], nums0 = [0, 3]
→ 120

nums1 = [0], nums0 = [5]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị, n! cách: chỉ dùng được để kiểm chứng.
- **Mọi cách nối có cùng độ dài**, nên "số lớn nhất" chính là "chuỗi lớn nhất theo thứ tự từ điển". Đây là họ bài [179. Largest Number](#p0179): sắp xếp theo luật "A đứng trước B nếu `AB ≥ BA`".
- **Biến luật so sánh thành khóa đơn giản.** So sánh `A = 1^a 0^b` với `B = 1^c 0^d`:
  - Đoạn **toàn bit 1** (`b = 0`) nên đứng đầu: nó chỉ kéo dài dãy 1 ở đầu chuỗi.
  - Hai đoạn đều có bit 0: đoạn **nhiều bit 1 hơn** đứng trước. Nếu `a > c`, tại vị trí `c` chuỗi `AB` vẫn còn bit 1 trong khi `BA` đã sang bit 0.
  - Bằng số bit 1: đoạn **ít bit 0 hơn** đứng trước, để dãy 1 kế tiếp bắt đầu sớm hơn.
- Khóa `(có bit 0, −số bit 1, số bit 0)` khớp với luật `AB ≥ BA` cho mọi cặp, nên sắp theo khóa là tối ưu (lập luận trao đổi hai phần tử kề nhau).
- Kết quả có tới 2·10^5 bit: tính dần `value = 2·value + bit` theo modulo.

### Kiến thức cần có trước

- Sắp xếp theo luật nối chuỗi: [179. Largest Number](#p0179).
- Lập luận trao đổi (exchange argument) cho bài tham lam sắp thứ tự.
- Tính giá trị nhị phân theo modulo bằng phép nhân đôi, như [1680. Concatenation of Consecutive Binary Numbers](05-toan-va-bit.md#p1680).

### Ý tưởng và sơ đồ

Ví dụ đoạn `"111"` và `"1000"`:

```mermaid
flowchart LR
    A["111 + 1000<br/>= 1111000 = 120"] --> W(["Thắng"])
    B["1000 + 111<br/>= 1000111 = 71"] --> L(["Thua"])
```

Cây quyết định khi so sánh hai đoạn A và B:

```mermaid
flowchart TD
    S["So sánh A và B"] --> Q1{"Chỉ một đoạn<br/>toàn bit 1?"}
    Q1 -- "Có" --> R1(["Đoạn toàn 1 đứng trước"])
    Q1 -- "Không" --> Q2{"Số bit 1 khác nhau?"}
    Q2 -- "Có" --> R2(["Nhiều bit 1 hơn đứng trước"])
    Q2 -- "Không" --> R3(["Ít bit 0 hơn đứng trước"])
```

### Các bước giải

1. Sắp các chỉ số theo khóa `(nums0[i] > 0, −nums1[i], nums0[i])`.
2. Duyệt theo thứ tự đó: mỗi bit 1 làm `value = (2·value + 1) mod M`, mỗi bit 0 làm `value = 2·value mod M`.
3. Trả về `value`.

### Độ phức tạp

- **Thời gian:** O(n log n + L), với `L ≤ 2·10^5` là tổng số bit.
- **Bộ nhớ:** O(n) cho mảng thứ tự.

### Sau bài này bạn nên biết

- Bài "nối các mảnh để được số lớn nhất" luôn bắt đầu từ luật `AB ≥ BA`; khi mảnh có cấu trúc đơn giản, luật này thường rút gọn được thành một khóa sắp xếp.
- Phải kiểm tra trường hợp biên: đoạn toàn 1 và đoạn toàn 0 nằm đúng chỗ (đầu và cuối).
- Repo đã so sánh với vét cạn mọi hoán vị trên các bộ nhỏ ngẫu nhiên.

### Bài nâng cao gợi ý

- [179. Largest Number](#p0179): sắp xếp chuỗi số theo luật nối, gốc của mọi bài kiểu này.
- [2864. Maximum Odd Binary Number](05-toan-va-bit.md#p2864): sắp xếp bit để được số nhị phân lớn nhất có ràng buộc.
- [1680. Concatenation of Consecutive Binary Numbers](05-toan-va-bit.md#p1680): tính giá trị của chuỗi nhị phân rất dài theo modulo.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3914"></a>3914. Minimum Operations to Make Array Non Decreasing

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/) · [Lời giải 4 ngôn ngữ](../../medium/3914-minimum-operations-to-make-array-non-decreasing/)

### Bài toán hỏi gì

Mỗi thao tác chọn một đoạn liên tiếp và cộng cùng một số dương `x` vào mọi phần tử của đoạn. Cần làm mảng trở thành không giảm, sao cho tổng các giá trị `x` đã dùng là nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[]) → int`

```text
nums = [3, 3, 2, 1]
→ 2

nums = [5, 1, 2, 3]
→ 4

nums = [7]
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử các chuỗi thao tác khác nhau là bùng nổ tổ hợp. Cần một góc nhìn khác.
- **Câu hỏi mở khóa:** thao tác "cộng vào một đoạn" làm gì với **hiệu giữa hai phần tử kề nhau**? Đặt `d[i] = nums[i] - nums[i-1]`. Cộng `x` vào `nums[l..r]` chỉ làm `d[l]` tăng `x` và `d[r+1]` giảm `x` (nếu `r + 1 < n`); mọi hiệu khác giữ nguyên. Mảng không giảm ⇔ mọi `d[i] ≥ 0`.
- **Cận dưới:** mỗi "chỗ tụt" `d[i] < 0` cần được bù đủ `-d[i]`. Một thao tác giá `x` chỉ tăng đúng một hiệu thêm `x`, nên tổng chi phí ít nhất bằng tổng các chỗ tụt.
- **Đạt được cận dưới:** với mỗi chỗ tụt tại `i`, cộng đúng lượng tụt vào **hậu tố** `nums[i..n-1]`. Hậu tố không có đầu phải, nên không tạo chỗ tụt mới.
- Kết luận gọn: đáp án là tổng các `max(0, nums[i-1] - nums[i])`. Kiểu lập luận "cận dưới + cách đạt cận" là cách chứng minh tham lam rất hay gặp.

### Kiến thức cần có trước

- Mảng hiệu (difference array): cộng vào một đoạn chỉ thay đổi hai đầu.
- Bài tương tự về cộng theo đoạn: [1526. Minimum Number of Increments on Subarrays to Form a Target Array](#p1526).

### Ý tưởng và sơ đồ

Với `nums = [3, 3, 2, 1]`: các hiệu là `0, -1, -1`.

```mermaid
flowchart LR
    A["[3, 3, 2, 1]<br/>hiệu: 0, -1, -1"] --> B["Cộng 1 vào hậu tố từ chỉ số 2<br/>[3, 3, 3, 2]"]
    B --> C["Cộng 1 vào hậu tố từ chỉ số 3<br/>[3, 3, 3, 3]"]
    C --> R(["Tổng x = 2"])
```

Tác động của một thao tác lên mảng hiệu:

```mermaid
flowchart TD
    OP["Cộng x vào nums[l..r]"] --> D1["d[l] tăng x"]
    OP --> D2{"r là phần tử cuối?"}
    D2 -- "Có" --> OK["Không hiệu nào bị giảm"]
    D2 -- "Không" --> BAD["d[r+1] giảm x<br/>có thể tạo chỗ tụt mới"]
    OK --> CON["Chọn r = n - 1 luôn tốt nhất<br/>chi phí = tổng các chỗ tụt"]
```

### Các bước giải

1. `total = 0`.
2. Với mỗi `i ≥ 1`, nếu `nums[i-1] > nums[i]` thì cộng `nums[i-1] - nums[i]` vào `total`.
3. Trả về `total` (số nguyên 64-bit).

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Thao tác trên đoạn liên tiếp gần như luôn nên nhìn qua **mảng hiệu**: đoạn biến thành hai điểm.
- Chứng minh tham lam bằng cặp "mọi lời giải đều tốn ít nhất A" và "có cách tốn đúng A".
- Ở bài này, chọn đoạn kéo dài tới cuối mảng là lựa chọn không bao giờ thiệt.
- Tổng có thể tới cỡ 10^14: dùng `long`.

### Bài nâng cao gợi ý

- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](#p1526): đếm số thao tác +1 trên đoạn, cũng qua mảng hiệu.
- [3229. Minimum Operations to Make Array Equal to Target](07-ngan-xep.md#p3229): cộng hoặc trừ trên đoạn, xử lý cả hai dấu.
- [2289. Steps to Make Array Non-decreasing](07-ngan-xep.md#p2289): mục tiêu giống nhưng thao tác là xóa, cần ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p3919"></a>3919. Minimum Cost to Move Between Indices

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-move-between-indices/) · [Lời giải 4 ngôn ngữ](../../medium/3919-minimum-cost-to-move-between-indices/)

### Bài toán hỏi gì

Cho một mảng số nguyên tăng nghiêm ngặt. Từ một chỉ số có thể nhảy tới bất kỳ chỉ số nào với chi phí bằng hiệu hai giá trị, hoặc bước sang "hàng xóm gần nhất" (chỉ số kề có giá trị gần hơn, hòa thì chọn bên trái) với chi phí cố định 1. Với nhiều truy vấn `(l, r)`, tìm chi phí nhỏ nhất để đi từ `l` tới `r`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCost(nums: int[], queries: int[][]) → int[]`

```text
nums = [-5, -2, 3], queries = [[0, 2], [2, 0], [1, 2]]
→ [6, 2, 5]

nums = [0, 2, 3, 9], queries = [[3, 0], [1, 2], [2, 0]]
→ [4, 1, 3]

nums = [-1000000000, 1000000000], queries = [[0, 1], [1, 0], [0, 0]]
→ [1, 1, 0]
```

### Cách nghĩ

- **Ngây thơ:** coi mỗi chỉ số là một đỉnh, mỗi cặp đỉnh có một cạnh, rồi chạy Dijkstra cho từng truy vấn. Đồ thị có n² cạnh, với n = 10^5 thì không thể.
- **Câu hỏi then chốt:** một cú nhảy dài từ `a` sang `b` có bao giờ đáng giá không? Chi phí của nó là `nums[b] - nums[a]`, đúng bằng **tổng các khoảng trống** nó bay qua. Đi từng bước một qua cùng đoạn đó, mỗi bước tốn không quá khoảng trống của nó. Vậy nhảy dài không bao giờ rẻ hơn đi từng ô.
- **Mỗi khoảng trống là độc lập:** muốn đi từ `l` sang `r` (giả sử `l < r`), đường đi nào cũng phải vượt qua mỗi khoảng trống giữa chúng theo chiều sang phải ít nhất một lần, và quay đầu chỉ tốn thêm. Nên đáp án là tổng, trên từng khoảng trống, của **cách rẻ nhất để vượt nó theo đúng chiều**.
- Vượt khoảng `i → i+1` sang phải: tốn 1 nếu `closest(i) = i+1`, ngược lại tốn đúng khoảng trống. Sang trái (`i+1 → i`): tốn 1 nếu `closest(i+1) = i`. Vì các giá trị là số nguyên phân biệt nên khoảng trống ít nhất là 1, bước "gần nhất" không bao giờ tệ hơn.
- Tổng trên một đoạn liên tiếp → **tổng tiền tố**, mỗi chiều một mảng. Mỗi truy vấn trả lời O(1).

### Kiến thức cần có trước

- Tổng tiền tố cho truy vấn tổng đoạn: [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303).
- Lập luận "cận dưới đạt được": chứng minh mọi đường đi đều tốn ít nhất X, rồi chỉ ra một đường tốn đúng X.

### Ý tưởng và sơ đồ

Với `nums = [0, 2, 3, 9]`: các khoảng trống là 2, 1, 6. `closest = [1, 2, 1, 2]`.

```mermaid
flowchart LR
    I0["0<br/>(chỉ số 0)"] -- "phải: 1<br/>trái: 2" --- I1["2<br/>(chỉ số 1)"]
    I1 -- "phải: 1<br/>trái: 1" --- I2["3<br/>(chỉ số 2)"]
    I2 -- "phải: 6<br/>trái: 1" --- I3["9<br/>(chỉ số 3)"]
```

Mỗi cạnh ghi giá vượt khoảng theo từng chiều. Truy vấn `(3, 0)` đi sang trái qua ba khoảng: `1 + 1 + 2 = 4`. Truy vấn `(1, 2)`: sang phải một khoảng, giá 1.

Tổng tiền tố theo hai chiều:

```mermaid
flowchart TD
    G["Khoảng i: gap = nums[i+1] - nums[i]"] --> R{"closest(i) = i+1 ?"}
    R -- "Có" --> R1["right[i+1] = right[i] + 1"]
    R -- "Không" --> R2["right[i+1] = right[i] + gap"]
    G --> L{"closest(i+1) = i ?"}
    L -- "Có" --> L1["left[i+1] = left[i] + 1"]
    L -- "Không" --> L2["left[i+1] = left[i] + gap"]
    R1 --> Q(["Truy vấn l ≤ r: right[r] - right[l]<br/>l > r: left[l] - left[r]"])
    R2 --> Q
    L1 --> Q
    L2 --> Q
```

### Các bước giải

1. Tính `closest(i)` cho mọi chỉ số (hai đầu mảng chỉ có một hàng xóm; hòa thì chọn bên trái).
2. Dựng `right` và `left` là tổng tiền tố của giá vượt từng khoảng theo mỗi chiều.
3. Với truy vấn `(l, r)`: nếu `l ≤ r` trả `right[r] - right[l]`, ngược lại trả `left[l] - left[r]`.

### Độ phức tạp

- **Thời gian:** O(n + q), dựng hai mảng một lần, mỗi truy vấn O(1).
- **Bộ nhớ:** O(n) cho hai mảng tiền tố.

### Sau bài này bạn nên biết

- Khi chi phí một bước nhảy bằng tổng các đoạn nhỏ nó đi qua, hãy thử **phân rã đường đi thành từng đoạn** và tối ưu từng đoạn riêng.
- Bài toán đường đi ngắn nhất trên đường thẳng thường thu gọn thành tổng tiền tố, không cần Dijkstra.
- Chú ý **hướng**: giá sang phải và sang trái khác nhau, nên cần hai mảng.
- Đáp án lớn nhất bằng `max - min ≤ 2·10^9`, vừa khít số nguyên có dấu 32 bit; cộng dồn bằng 64 bit cho an toàn.

### Bài nâng cao gợi ý

- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): luyện tư duy mảng tiền tố và hậu tố.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): tổng tiền tố kết hợp bảng băm.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): biến đổi bài toán trên đoạn thành mảng hiệu và tiền tố.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Greedy, Prefix Sum)
- [1546. Maximum Number of Non-Overlapping Subarrays With Sum Equals Target](18-mang-cong-don-va-cay-fenwick.md#p1546) (Array, Greedy, Prefix Sum)
- [1589. Maximum Sum Obtained of Any Permutation](18-mang-cong-don-va-cay-fenwick.md#p1589) (Array, Greedy, Prefix Sum)
- [1703. Minimum Adjacent Swaps for K Consecutive Ones](03-cua-so-truot.md#p1703) (Array, Greedy, Prefix Sum)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Greedy, Prefix Sum)
- [2132. Stamping the Grid](12-ma-tran-khoang-mo-phong.md#p2132) (Array, Greedy, Prefix Sum)

---

## <a id="p3937"></a>3937. Minimum Operations to Make Array Modulo Alternating I

**Độ khó:** Trung bình · **Tag:** Array, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-i/) · [Lời giải 4 ngôn ngữ](../../medium/3937-minimum-operations-to-make-array-modulo-alternating-i/)

### Bài toán hỏi gì

Mỗi bước được tăng hoặc giảm một phần tử đi 1. Cần làm cho mọi phần tử ở chỉ số chẵn có cùng số dư `x` khi chia cho `k`, mọi phần tử ở chỉ số lẻ có cùng số dư `y`, với `x` khác `y`. Tìm số bước ít nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[], k: int) → int`

```text
nums = [1, 4, 2, 8], k = 3
→ 2

nums = [1, 1, 1], k = 3
→ 1

nums = [5], k = 2
→ 0
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(x, y)` và với mỗi cặp duyệt lại cả mảng: O(k² · n) = 10^6 phép tính, thực ra vẫn chạy được. Nhưng có thể gọn hơn và hiểu sâu hơn.
- **Chi phí của một phần tử:** muốn đưa giá trị có số dư `a` về số dư `r`, ta đi trên **vòng tròn số dư** `0, 1, ..., k-1`: tăng `|a - r|` bước theo một chiều hoặc `k - |a - r|` bước theo chiều kia. Chi phí là số nhỏ hơn. Giá trị thật lớn cỡ nào không quan trọng, chỉ số dư quan trọng.
- **Tách theo tính chẵn lẻ:** khi đã chọn `x` thì các phần tử chẵn độc lập với các phần tử lẻ. Vậy tính trước `costEven[r]` và `costOdd[r]` là tổng chi phí đưa cả nhóm về số dư `r`.
- **Ràng buộc duy nhất nối hai nhóm là `x != y`.** Không có nó thì mỗi nhóm tự chọn số dư tốt nhất. Có nó thì thử mọi cặp `x != y` trên bảng đã tính sẵn, chỉ O(k²). (Cũng có thể chỉ giữ hai giá trị tốt nhất mỗi nhóm, giống bài mảng xen kẽ kinh điển.)

### Kiến thức cần có trước

- Phép chia lấy dư và khoảng cách trên vòng tròn.
- Ý tưởng tính trước bảng chi phí rồi liệt kê lựa chọn.

### Ý tưởng và sơ đồ

Với `nums = [1, 4, 2, 8]`, `k = 3`: số dư là `[1, 1, 2, 2]`. Nhóm chẵn gồm số dư 1 và 2; nhóm lẻ gồm 1 và 2.

```mermaid
flowchart TD
    A["Số dư: chẵn {1, 2}, lẻ {1, 2}"] --> B["costEven = [2, 1, 1]<br/>costOdd = [2, 1, 1]"]
    B --> C{"Chọn x khác y"}
    C --> D["x = 1, y = 2: 1 + 1 = 2"]
    C --> E["x = 2, y = 1: 1 + 1 = 2"]
    C --> F["x = 0, y = 1: 2 + 1 = 3"]
    D --> R(["Đáp án 2"])
    E --> R
```

Khoảng cách trên vòng tròn số dư (với `k = 3`, từ số dư 2 về 0 chỉ cần 1 bước tăng):

```mermaid
flowchart LR
    R0["0"] -- "+1" --> R1["1"]
    R1 -- "+1" --> R2["2"]
    R2 -- "+1" --> R0
```

### Các bước giải

1. Với mỗi chỉ số `i` và mỗi `r` từ 0 đến `k - 1`: lấy `d = |nums[i] % k - r|`, cộng `min(d, k - d)` vào `cost[i % 2][r]`.
2. Trả về giá trị nhỏ nhất của `cost[0][x] + cost[1][y]` với `x != y`.

### Độ phức tạp

- **Thời gian:** O(n·k + k²), với `n, k <= 100` là rất nhỏ.
- **Bộ nhớ:** O(k) cho hai bảng chi phí.

### Sau bài này bạn nên biết

- Bài về số dư thường quy về **khoảng cách trên vòng tròn** `min(d, k - d)`.
- Khi các nhóm độc lập nhau trừ một ràng buộc nhỏ (ở đây `x != y`), hãy tính chi phí từng nhóm trước, rồi mới xử lý ràng buộc trên bảng tổng hợp.
- Trường hợp chỉ có một phần tử: nhóm lẻ rỗng có chi phí 0 với mọi `y`, nên đáp án là 0 (vì `k >= 2` luôn có `y` khác `x`).

### Bài nâng cao gợi ý

- [2170. Minimum Operations to Make the Array Alternating](01-mang-va-bang-bam.md#p2170): cùng cấu trúc chẵn / lẻ với ràng buộc hai giá trị khác nhau, giải bằng cách giữ hai lựa chọn tốt nhất mỗi nhóm.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): tối thiểu tổng khoảng cách khi đưa mọi phần tử về một giá trị.
- [2033. Minimum Operations to Make a Uni-Value Grid](#p2033): số dư quyết định tính khả thi, trung vị quyết định chi phí.

### Bài liên quan (cùng tag)

- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Enumeration)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Array, Enumeration)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Array, Enumeration)
- [1534. Count Good Triplets](05-toan-va-bit.md#p1534) (Array, Enumeration)
- [1566. Detect Pattern of Length M Repeated K or More Times](03-cua-so-truot.md#p1566) (Array, Enumeration)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Enumeration)

---

## <a id="p3942"></a>3942. Minimum Operations to Sort a Permutation

**Độ khó:** Trung bình · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/) · [Lời giải 4 ngôn ngữ](../../medium/3942-minimum-operations-to-sort-a-permutation/)

### Bài toán hỏi gì

Cho một hoán vị của `0..n-1`. Chỉ được đảo ngược cả mảng hoặc xoay trái một vị trí. Tìm số thao tác ít nhất để mảng tăng dần, hoặc trả về `-1` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[]) → int`

```text
nums = [0, 2, 1]
→ 2

nums = [1, 0, 2]
→ 2

nums = [2, 0, 1, 3]
→ -1
```

### Cách nghĩ

- **Ngây thơ:** BFS trên mọi mảng có thể đạt được, mỗi trạng thái là cả mảng: tốn O(n) để so sánh và băm mỗi trạng thái, và chưa rõ có bao nhiêu trạng thái.
- **Tìm bất biến.** Hãy viết mảng quanh một vòng tròn. Xoay trái không đổi thứ tự vòng tròn; đảo ngược chỉ lật vòng tròn lại. Vậy thứ tự vòng tròn (bỏ qua chiều) là **bất biến**. Mảng đã sắp xếp có thứ tự vòng tròn `0, 1, ..., n-1`, nên mảng ban đầu phải là `0..n-1` viết quanh vòng tròn theo chiều xuôi hoặc chiều ngược. Nếu không, đáp án là `-1`.
- **Nén trạng thái.** Mảng như vậy được mô tả hoàn toàn bằng hai số: **chiều** `d` (xuôi hay ngược) và **phần tử đầu** `s`. Chỉ có `2n` trạng thái!
- **Tác động của thao tác trên `(d, s)`:**
  - xoay trái: `s` tiến một bước theo chiều (`s + 1` nếu xuôi, `s - 1` nếu ngược);
  - đảo ngược: lật chiều, phần tử đầu mới là phần tử cuối cũ (`s - 1` nếu đang xuôi, `s + 1` nếu đang ngược).
- Đích là `(xuôi, 0)`. BFS trên `2n` trạng thái, mỗi trạng thái 2 cạnh, chạy O(n). Trường hợp đặc biệt: `n = 1` đáp án 0; `n = 2` thì hai chiều trùng nhau nên `(ngược, 0)` cũng là mảng đã sắp xếp.

### Kiến thức cần có trước

- BFS tìm đường đi ngắn nhất trên đồ thị không trọng số.
- Phép xoay mảng và chỉ số modulo: [189. Rotate Array](02-hai-con-tro.md#p0189).

### Ý tưởng và sơ đồ

Với `[0, 2, 1]`, `n = 3`: đây là chiều ngược với `s = 0` (vì `0, 2, 1` là `0, 0-1, 0-2` theo modulo 3).

```mermaid
flowchart LR
    A["(ngược, 0)<br/>0 2 1"] -- "xoay" --> B["(ngược, 2)<br/>2 1 0"]
    A -- "đảo" --> C["(xuôi, 1)<br/>1 2 0"]
    B -- "đảo" --> D(["(xuôi, 0)<br/>0 1 2"])
    C -- "xoay" --> E["(xuôi, 2)<br/>2 0 1"]
```

BFS tìm thấy đích sau 2 bước. Quy trình tổng thể:

```mermaid
flowchart TD
    S["Mảng đầu vào"] --> Q{"Là vòng xuôi<br/>hoặc vòng ngược?"}
    Q -- "Không" --> N(["-1"])
    Q -- "Có" --> B["Trạng thái (d, nums[0])"]
    B --> F["BFS trên 2n trạng thái<br/>với hai phép chuyển"]
    F --> R(["Khoảng cách tới (xuôi, 0)"])
```

### Các bước giải

1. Nếu `n == 1`, trả về 0.
2. Kiểm tra mọi `i`: phần tử kế tiếp (vòng quanh) có bằng `nums[i] + 1` modulo `n` không (chiều xuôi), hoặc `nums[i] - 1` (chiều ngược). Không thỏa chiều nào thì trả về `-1`.
3. BFS từ `(d, nums[0])` với hai phép chuyển ở trên đến khi gặp trạng thái đã sắp xếp; trả về khoảng cách.

### Độ phức tạp

- **Thời gian:** O(n) cho bước kiểm tra và BFS trên `2n` trạng thái.
- **Bộ nhớ:** O(n) cho bảng khoảng cách.

### Sau bài này bạn nên biết

- Khi thao tác là xoay / đảo, hãy tìm **bất biến** (thứ tự vòng tròn) để loại ngay các trường hợp không thể.
- **Nén trạng thái** là chìa khóa: thay vì cả mảng, chỉ cần vài tham số mô tả nó; BFS trở nên rẻ.
- Đừng quên các `n` nhỏ (1 và 2), nơi các trạng thái "khác nhau" lại cho cùng một mảng.
- Cũng có thể suy ra công thức đóng, nhưng BFS trên không gian nhỏ an toàn hơn và dễ chứng minh đúng.

### Bài nâng cao gợi ý

- [189. Rotate Array](02-hai-con-tro.md#p0189): luyện thao tác xoay mảng và chỉ số modulo.
- [796. Rotate String](04-xu-ly-chuoi.md#p0796): kiểm tra một chuỗi có phải phép xoay của chuỗi khác.
- [1752. Check if Array Is Sorted and Rotated](05-toan-va-bit.md#p1752): nhận diện mảng là phép xoay của mảng đã sắp xếp.
- [752. Open the Lock](14-do-thi-bfs-dfs.md#p0752): BFS trên không gian trạng thái nhỏ với các phép chuyển cố định.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p3947"></a>3947. Maximum Number of Items From Sale II

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3947-maximum-number-of-items-from-sale-ii/)

### Bài toán hỏi gì

Các loại món hàng có hệ số và giá; được mua bao nhiêu bản tùy ý trong ngân sách (tới 10^9). Mỗi bản mua của loại `i` có thể đổi lấy tối đa một bản tặng của một loại `j` khác có hệ số là bội của hệ số `i`, và mỗi cặp có thứ tự `(i, j)` chỉ dùng được một lần. Tìm số bản nhiều nhất mang về.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumSaleItems(items: int[][], budget: int) → int`

```text
items = [[1, 6], [2, 4], [3, 5]], budget = 19
→ 5

items = [[2, 8], [1, 10], [6, 6], [4, 12], [5, 20], [5, 17]]
budget = 35
→ 7

items = [[1, 5]], budget = 4
→ 0
```

### Cách nghĩ

- **Viết lại giá trị:** gọi `d_i` là số loại khác có hệ số là bội của hệ số `i`. Mua `c` bản loại `i` mang về `c + min(c, d_i)` bản. Tức là loại `i` có `d_i` bản **"đôi"** (giá `p_i`, đáng giá 2), sau đó là vô hạn bản **"đơn"** (đáng giá 1).
- **Ba lô không dùng được:** ngân sách 10^9. Phải dùng **lập luận trao đổi** để chứng minh một chiến lược tham lam. Gọi `m` là giá rẻ nhất.
  1. Bản đơn luôn nên mua ở giá `m` (đổi bản đơn đắt lấy bản giá `m` không giảm giá trị).
  2. Bản đôi có giá `>= 2m` vô dụng: hai bản đơn giá `2m` cũng đáng giá 2.
  3. Trong các bản đôi, chọn những bản **rẻ nhất** trước.
  4. Nếu còn một bản đôi rẻ hơn `2m` chưa mua mà ta lại mua hai bản đơn, đổi hai bản đơn lấy bản đôi đó: cùng giá trị, ít tiền hơn. Vậy có lời giải tối ưu mà **hoặc mua hết mọi bản đôi hữu ích, hoặc mua tối đa một bản đơn**.
- **Tính cả hai trường hợp trong một lượt:** duyệt các bản đôi hữu ích theo giá tăng dần, lấy nhiều nhất có thể.
  - Nếu lấy hết: đáp án `2·đôi + phần dư / m`.
  - Nếu hết tiền giữa chừng: đáp án `2·đôi + (1 nếu phần dư >= m)`. Bớt một bản đôi chỉ giải phóng ít hơn `2m`, mua thêm được tối đa một bản đơn, nên không lợi hơn.
- Số bản đôi có thể lên tới khoảng 10^10 (mọi hệ số bằng 1), nên phải **nhóm theo loại** và dùng số nguyên 64 bit, không liệt kê từng bản.

### Kiến thức cần có trước

- Tham lam có chứng minh bằng lập luận trao đổi: [1833. Maximum Ice Cream Bars](#p1833).
- Đếm theo bội số kiểu sàng, tổng điều hòa.
- Bài phiên bản ngân sách nhỏ: [3946. Maximum Number of Items From Sale I](10-quy-hoach-dong.md#p3946).

### Ý tưởng và sơ đồ

Ví dụ 2: hệ số `2, 1, 6, 4, 5, 5`, giá `8, 10, 6, 12, 20, 17`, ngân sách 35. Ta có `m = 6`, `d = [2, 5, 0, 0, 1, 1]`.

```mermaid
flowchart TD
    A["Bản đôi: giá 8 x 2, giá 10 x 5,<br/>giá 20 x 1, giá 17 x 1"] --> B["Bỏ bản đôi giá >= 2m = 12<br/>còn: 8, 8, 10, 10, 10, 10, 10"]
    B --> C["Lấy theo giá tăng dần:<br/>8 + 8 + 10 = 26, thêm 10 thì vượt 35"]
    C --> D["Hết tiền giữa chừng: 3 bản đôi<br/>dư 9 >= 6 nên thêm 1 bản đơn"]
    D --> R(["2 x 3 + 1 = 7"])
```

Sơ đồ quyết định:

```mermaid
flowchart LR
    S["Duyệt nhóm đôi hữu ích<br/>theo giá tăng dần"] --> Q{"Lấy được hết<br/>mọi nhóm?"}
    Q -- "Có" --> A1(["2 x đôi + dư / m"])
    Q -- "Không" --> A2(["2 x đôi + (dư >= m ? 1 : 0)"])
```

### Các bước giải

1. Đếm `cnt` theo hệ số; `d_i = tổng cnt trên bội của hệ số i - 1`; `m = giá nhỏ nhất`.
2. Giữ các cặp `(p_i, d_i)` có `d_i > 0` và `p_i < 2m`, sắp xếp theo giá.
3. Với từng nhóm, lấy `t = min(d_i, dư / p_i)`; nếu `t < d_i` thì dừng.
4. Trả về theo một trong hai công thức ở trên.

### Độ phức tạp

- **Thời gian:** O(n log n) cho tổng điều hòa và sắp xếp.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi ngân sách quá lớn cho ba lô, hãy xem giá trị các vật có **ít loại** không (ở đây chỉ 1 và 2); khi đó lập luận trao đổi thường dẫn tới tham lam.
- So sánh "vật giá trị 2" với "hai vật giá trị 1 rẻ nhất" là phép thử then chốt (`p < 2m`).
- Đừng liệt kê từng bản khi số lượng khổng lồ: xử lý theo **nhóm** cùng giá, dùng phép chia.
- Đáp án tối đa khoảng 2·10^9, vẫn vừa kiểu int 32 bit có dấu, nhưng các bước trung gian cần 64 bit.

### Bài nâng cao gợi ý

- [3946. Maximum Number of Items From Sale I](10-quy-hoach-dong.md#p3946): cùng bối cảnh, ngân sách nhỏ nên giải bằng ba lô 0/1.
- [1833. Maximum Ice Cream Bars](#p1833): tham lam mua món rẻ nhất trước.
- [2279. Maximum Bags With Full Capacity of Rocks](#p2279): phân bổ tài nguyên có hạn bằng sắp xếp và tham lam.

### Bài liên quan (cùng tag)

- [502. IPO](#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Heap (Priority Queue), Sorting)
- [630. Course Schedule III](#p0630) (Array, Greedy, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Heap (Priority Queue), Sorting)
- [857. Minimum Cost to Hire K Workers](#p0857) (Array, Greedy, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Heap (Priority Queue), Sorting)

---

## <a id="p3948"></a>3948. Lexicographically Maximum MEX Array

**Độ khó:** Khó · **Tag:** Array, Hash Table, Greedy, Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-maximum-mex-array/) · [Lời giải 4 ngôn ngữ](../../hard/3948-lexicographically-maximum-mex-array/)

### Bài toán hỏi gì

Cắt mảng thành các đoạn liên tiếp khác rỗng từ trái sang phải, ghi lại MEX (số nguyên không âm nhỏ nhất không có mặt) của từng đoạn. Trong mọi cách cắt, trả về dãy MEX lớn nhất theo thứ tự từ điển (khi một dãy là tiền tố của dãy kia thì dãy dài hơn lớn hơn).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumMEX(nums: int[]) → int[]`

```text
nums = [0, 1, 0]
→ [2, 1]

nums = [1, 0, 2]
→ [3]

nums = [3, 1]
→ [0, 0]
```

### Cách nghĩ

- **Ngây thơ:** quy hoạch động trên mọi điểm cắt, so sánh cả dãy kết quả: O(n²) đoạn và so sánh dãy tốn thêm O(n). Quá chậm với 10^5.
- **Thứ tự từ điển gợi ý tham lam:** làm phần tử đầu lớn nhất có thể, rồi mới tính tiếp.
- **Phần tử đầu lớn nhất là bao nhiêu?** MEX của một tiền tố chỉ tăng khi tiền tố dài ra, nên lớn nhất là MEX của **toàn bộ phần còn lại**, gọi là `M`.
- **Nếu `M = 0`** (không còn số 0), mọi đoạn đều có MEX 0; muốn dãy dài nhất thì cắt từng phần tử một.
- **Nếu `M > 0`, cắt ở đâu?** Nhiều điểm cắt cùng cho MEX `M`. Chọn **đoạn ngắn nhất** chứa đủ `0..M-1`. Lý do: gọi `best(s)` là dãy tốt nhất cho phần còn lại bắt đầu ở `s`. Ta có `best(s) >= best(s + 1)`, vì lấy cách cắt tối ưu từ `s + 1` rồi gắn thêm phần tử `s` vào đoạn đầu thì MEX đầu chỉ có thể tăng, phần sau giữ nguyên. Vậy để lại phần còn lại dài hơn không bao giờ thiệt.
- **Hiệu năng:** tính trước MEX của mọi hậu tố từ phải sang (nó không giảm, nên một con trỏ đi lên là đủ). Khi quét một đoạn, đánh dấu các giá trị nhỏ hơn `M` đã gặp bằng **mảng tem** (lưu chỉ số bắt đầu đoạn) để khỏi xóa mảng giữa các đoạn. Mỗi phần tử chỉ được quét một lần.

### Kiến thức cần có trước

- Khái niệm MEX và cách tính MEX tăng dần với mảng đánh dấu.
- Tham lam cho bài lớn nhất theo thứ tự từ điển: [402. Remove K Digits](07-ngan-xep.md#p0402).
- Lập luận "hậu tố dài hơn không tệ hơn" (tính đơn điệu).

### Ý tưởng và sơ đồ

Với `nums = [1, 0, 1, 0, 2, 0]`: MEX hậu tố là `[3, 3, 3, 3, 3, 1]`.

```mermaid
flowchart TD
    A["Vị trí 0: M = 3<br/>cần gặp 0, 1, 2"] --> B["Quét 1, 0, 1, 0, 2<br/>đủ ở vị trí 4"]
    B --> C["Ghi 3, sang vị trí 5"]
    C --> D["Vị trí 5: M = 1<br/>cần gặp 0"]
    D --> E["Quét 0: đủ ngay"]
    E --> R(["Kết quả [3, 1]"])
```

Quyết định tại mỗi bước:

```mermaid
flowchart LR
    S["Vị trí i, M = suf[i]"] --> Q{"M bằng 0?"}
    Q -- "Có" --> Z["Ghi 0, i tăng 1"]
    Q -- "Không" --> T["Quét tới khi gặp đủ 0..M-1<br/>ghi M, nhảy qua đoạn"]
    Z --> S
    T --> S
```

### Các bước giải

1. Tính `suf[i]` = MEX của `nums[i..]` từ phải sang (bỏ qua giá trị lớn hơn `n + 1` vì chúng không ảnh hưởng MEX).
2. Tại vị trí `i`, đặt `M = suf[i]`. Nếu `M == 0`, ghi 0 và sang `i + 1`.
3. Ngược lại quét tới khi đã gặp đủ `M` giá trị phân biệt nhỏ hơn `M`, ghi `M`, tiếp tục sau đoạn.

### Độ phức tạp

- **Thời gian:** O(n): mỗi phần tử được duyệt một lần khi tính hậu tố và một lần khi cắt.
- **Bộ nhớ:** O(n) cho mảng MEX hậu tố và mảng tem.

### Sau bài này bạn nên biết

- Với bài "lớn nhất theo thứ tự từ điển", hãy tối đa phần tử đầu rồi chứng minh lựa chọn tiếp theo bằng một **tính đơn điệu** (ở đây: phần còn lại dài hơn không tệ hơn).
- MEX của tiền tố không giảm theo độ dài, MEX của hậu tố không giảm khi đi sang trái: tính một lượt với con trỏ tăng dần.
- **Mảng tem** (lưu mã đoạn thay vì true/false) giúp "xóa" mảng đánh dấu trong O(1).
- MEX của mảng `n` phần tử không vượt `n`, nên các giá trị lớn có thể bỏ qua.
- Đừng quên quy tắc "dãy dài hơn thắng" khi `M = 0`.

### Bài nâng cao gợi ý

- [2598. Smallest Missing Non-negative Integer After Operations](05-toan-va-bit.md#p2598): tối đa MEX khi được biến đổi phần tử theo modulo.
- [41. First Missing Positive](01-mang-va-bang-bam.md#p0041): tìm số nguyên dương nhỏ nhất bị thiếu, họ hàng gần của MEX.
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769): cắt mảng thành các đoạn theo điều kiện, chọn điểm cắt sớm nhất có thể.
- [402. Remove K Digits](07-ngan-xep.md#p0402): tham lam cho kết quả tối ưu theo thứ tự từ điển.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table)
- [659. Split Array into Consecutive Subsequences](#p0659) (Array, Greedy, Hash Table)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Array, Greedy, Hash Table)
- [846. Hand of Straights](#p0846) (Array, Greedy, Hash Table)
- [954. Array of Doubled Pairs](01-mang-va-bang-bam.md#p0954) (Array, Greedy, Hash Table)

---

## <a id="p3951"></a>3951. Minimum Energy to Maintain Brightness

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-energy-to-maintain-brightness/) · [Lời giải 4 ngôn ngữ](../../medium/3951-minimum-energy-to-maintain-brightness/)

### Bài toán hỏi gì

Có `n` bóng đèn xếp thành hàng; một bóng bật sẽ chiếu sáng chính vị trí của nó và hai vị trí kề. Trong mỗi đơn vị thời gian thuộc ít nhất một khoảng cho trước (đóng hai đầu), phải có ít nhất `brightness` vị trí được chiếu sáng. Mỗi bóng bật tốn 1 năng lượng mỗi đơn vị thời gian. Tìm tổng năng lượng nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minEnergy(n: int, brightness: int, intervals: int[][]) → int`

```text
n = 5, brightness = 5, intervals = [[6, 12]]
→ 14

n = 2, brightness = 1, intervals = [[0, 0], [2, 2]]
→ 2

n = 4, brightness = 2, intervals = [[1, 3], [2, 4]]
→ 4
```

### Cách nghĩ

- **Tách bài thành hai phần độc lập.** Các thời điểm không ảnh hưởng nhau, và yêu cầu tại mọi thời điểm hoạt động là như nhau. Vậy đáp án = (số bóng tối thiểu cho một thời điểm) × (số thời điểm hoạt động).
- **Số bóng cho một thời điểm:** mỗi bóng chiếu tối đa 3 vị trí, nên `b` bóng chiếu tối đa `3b`. Đặt bóng ở các vị trí 1, 4, 7, ... (bóng cuối dời về `n - 1` nếu cần) thì đạt `min(n, 3b)`. Vì `brightness <= n`, số bóng cần là `ceil(brightness / 3)`. Không cần thử bố trí nào khác.
- **Số thời điểm hoạt động:** các khoảng có thể chồng nhau, mà một thời điểm chỉ tính một lần. Đây là bài **hợp các khoảng**: sắp xếp theo điểm đầu, gộp các khoảng chồng hoặc chạm nhau, cộng độ dài.
- Tọa độ thời gian tới 10^9 nên không thể đánh dấu từng thời điểm; gộp khoảng là cách đúng. Kết quả có thể vượt 32 bit.

### Kiến thức cần có trước

- Gộp khoảng sau khi sắp xếp: [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).
- Làm tròn lên bằng số nguyên: `ceil(a / b) = (a + b - 1) / b`.

### Ý tưởng và sơ đồ

Với `n = 5`, `brightness = 5`, khoảng `[6, 12]`:

```mermaid
flowchart LR
    A["brightness = 5"] --> B["cần ceil(5 / 3) = 2 bóng<br/>ví dụ ở vị trí 1 và 4"]
    C["khoảng [6, 12]"] --> D["7 thời điểm"]
    B --> E(["2 x 7 = 14"])
    D --> E
```

Gộp khoảng với `[[1, 3], [2, 4]]` và `[[0, 0], [2, 2]]`:

```mermaid
flowchart TD
    S["Sắp xếp theo điểm đầu"] --> Q{"start > curEnd + 1?"}
    Q -- "Có: tách rời" --> N["cộng curEnd - curStart + 1<br/>mở khoảng mới"]
    Q -- "Không: chồng hoặc chạm" --> M["curEnd = max(curEnd, end)"]
    N --> L["Khoảng tiếp theo"]
    M --> L
    L --> Q
```

`[1, 3]` và `[2, 4]` gộp thành `[1, 4]`, dài 4. `[0, 0]` và `[2, 2]` tách rời, tổng dài 2.

### Các bước giải

1. `bulbs = (brightness + 2) / 3` (chia nguyên).
2. Sắp xếp các khoảng theo điểm đầu, gộp và cộng độ dài các khoảng sau khi gộp vào `total`.
3. Trả về `bulbs * total` (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O(m log m) với `m` khoảng, chủ yếu do sắp xếp.
- **Bộ nhớ:** O(m) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Khi các thời điểm độc lập và yêu cầu giống nhau, hãy **tách bài toán thành tích** của hai đại lượng.
- Bài "phủ vị trí bằng vật có bán kính 1" trên đường thẳng: mỗi vật phủ 3 ô, số vật tối thiểu là làm tròn lên của tổng chia 3.
- Hợp các khoảng nguyên đóng: hai khoảng `[a, b]` và `[c, d]` (với `c >= a`) gộp được khi `c <= b + 1`; nếu chỉ đếm số thời điểm thì gộp khi chạm nhau hay không đều cho cùng kết quả.
- Nhớ dùng `long` cho tích lớn.

### Bài nâng cao gợi ý

- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): bài gốc về gộp khoảng.
- [57. Insert Interval](12-ma-tran-khoang-mo-phong.md#p0057): chèn một khoảng mới rồi gộp lại.
- [1326. Minimum Number of Taps to Open to Water a Garden](#p1326): phủ một đoạn bằng ít vòi nhất, mỗi vòi phủ một khoảng quanh nó.
- [968. Binary Tree Cameras](13-cay-nhi-phan.md#p0968): mỗi camera phủ chính nút và các nút kề, nhưng trên cây thì cần quy hoạch động tham lam.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p3961"></a>3961. Maximize Sum of Device Ratings

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-sum-of-device-ratings/) · [Lời giải 4 ngôn ngữ](../../medium/3961-maximize-sum-of-device-ratings/)

### Bài toán hỏi gì

Mỗi thiết bị có `n` đơn vị, điểm của thiết bị là đơn vị nhỏ nhất của nó. Mỗi thiết bị được làm "nguồn" tối đa một lần: lấy ra một đơn vị và chuyển sang thiết bị khác. Tìm tổng điểm lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxRatings(units: int[][]) → int`

```text
units = [[1, 3], [2, 2]]
→ 4

units = [[1, 2, 3], [4, 5, 6]]
→ 6

units = [[5, 5, 5], [1, 1, 1]]
→ 6
```

### Cách nghĩ

- **Khó ở đâu?** Các thao tác có thể xâu chuỗi theo nhiều thứ tự; mô phỏng hết là bất khả thi. Ta cần một **cận trên** rồi chỉ ra cách đạt được nó.
- **Một thiết bị được lợi gì?** Bỏ đi đơn vị nhỏ nhất `a` thì điểm lên thành đơn vị nhỏ thứ hai `b`. Nhưng đơn vị bị bỏ phải đi đâu đó và kéo điểm nơi nhận xuống.
- **Cận trên:**
  - thiết bị đã cho đi một đơn vị của chính nó vẫn giữ `n - 1` đơn vị gốc, nên điểm không quá `b`;
  - thiết bị không cho (hoặc cho đi một đơn vị nhận từ nơi khác) giữ đủ đơn vị gốc, điểm không quá `a <= b`;
  - đơn vị nhỏ nhất toàn cục `u` cuối cùng nằm ở một thiết bị `h` nào đó, nên điểm của `h` không quá `u`.

  Vậy tổng không quá `u + tổng b của các thiết bị khác h`, lớn nhất khi `h` là thiết bị có `b` nhỏ nhất: `u + tổng(b) - min(b)`.
- **Đạt được cận:** chọn `h` là thiết bị có `b` nhỏ nhất làm "thùng rác". Mọi thiết bị khác chuyển đơn vị nhỏ nhất của mình vào `h`. Chúng có điểm `b`, còn `h` chứa `u` nên có điểm đúng bằng `u`.
- **Trường hợp `n == 1`:** thiết bị làm nguồn sẽ rỗng (điểm 0), và tổng điểm không thể vượt tổng mọi đơn vị, nên không làm gì cả là tối ưu.

### Kiến thức cần có trước

- Lập luận tham lam qua **cận trên + cấu trúc đạt cận**.
- Tìm hai giá trị nhỏ nhất của một mảng trong một lượt duyệt.

### Ý tưởng và sơ đồ

Ví dụ `[[1, 2, 3], [4, 5, 6]]`: `a = 1, 4`; `b = 2, 5`; `u = 1`; `min(b) = 2` thuộc thiết bị 0.

```mermaid
flowchart LR
    D1["Thiết bị 1: 4 5 6"] -- "chuyển 4" --> D0["Thiết bị 0 làm thùng rác: 1 2 3 4"]
    D1 --> P1["Còn 5 6, điểm 5"]
    D0 --> P0["Điểm 1 = u"]
    P0 --> S(["Tổng 1 + 5 = 6"])
    P1 --> S
```

Khung suy luận tổng quát:

```mermaid
flowchart TD
    A{"n == 1?"} -- "Có" --> B(["Trả về tổng mọi đơn vị"])
    A -- "Không" --> C["Mỗi thiết bị: a = nhỏ nhất, b = nhỏ nhì"]
    C --> D["u = min(a), giữ tổng b và min b"]
    D --> E(["Đáp án u + tổng b - min b"])
```

### Các bước giải

1. Nếu `n == 1`, trả về tổng mọi đơn vị.
2. Với mỗi thiết bị, tìm `a` và `b`.
3. Trả về `min(a) + tổng(b) - min(b)`.

### Độ phức tạp

- **Thời gian:** O(m · n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài thao tác phức tạp, hãy hỏi: **mỗi đối tượng tốt nhất được bao nhiêu**, và cái gì buộc phải "hy sinh"? Cận trên thường lộ ra lời giải.
- Mẹo "một thùng rác": dồn mọi thứ xấu vào một chỗ để chỉ mất một lần.
- Luôn kiểm tra trường hợp suy biến (`n == 1`, chỉ một thiết bị).

### Bài nâng cao gợi ý

- [1561. Maximum Number of Coins You Can Get](#p1561): tham lam với lập luận ai phải nhận phần thiệt.
- [1005. Maximize Sum Of Array After K Negations](#p1005): tham lam trên giá trị nhỏ nhất.
- [1029. Two City Scheduling](#p1029): chứng minh tham lam bằng lập luận đổi chỗ.

### Bài liên quan (cùng tag)

- [1727. Largest Submatrix With Rearrangements](12-ma-tran-khoang-mo-phong.md#p1727) (Array, Greedy, Matrix, Sorting)
- [2931. Maximum Spending After Buying Items](#p2931) (Array, Greedy, Matrix, Sorting)
- [3462. Maximum Sum With at Most K Elements](#p3462) (Array, Greedy, Matrix, Sorting)
- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Matrix, Sorting)

---

## <a id="p3962"></a>3962. Maximum Subarray Sum After at Most K Swaps

**Độ khó:** Khó · **Tag:** Array, Hash Table, Greedy, Binary Indexed Tree, Sorting, Heap (Priority Queue), Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/) · [Lời giải 4 ngôn ngữ](../../hard/3962-maximum-subarray-sum-after-at-most-k-swaps/)

### Bài toán hỏi gì

Được thực hiện tối đa `k` lần hoán đổi hai phần tử bất kỳ của mảng. Sau đó lấy tổng đoạn con lớn nhất; hãy làm tổng này lớn nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSum(nums: int[], k: int) → int`

```text
nums = [1, -1, 0, 2], k = 1
→ 3

nums = [4, 3, 2, 4], k = 2
→ 13

nums = [-1, -2], k = 0
→ -1
```

### Cách nghĩ

- **Cố định đoạn đích `[i, j]`.** Hoán đổi hai phần tử cùng nằm trong đoạn, hoặc cùng nằm ngoài đoạn, không đổi tổng đoạn. Vậy mỗi lần đổi có ích là **một phần tử trong đổi với một phần tử ngoài**.
- **Đổi những cặp nào?** Đổi `t` phần tử nhỏ nhất bên trong lấy `t` phần tử lớn nhất bên ngoài, ghép theo thứ tự đã sắp. Lợi ích từng cặp giảm dần, nên chỉ lấy các cặp mà giá trị ngoài không nhỏ hơn giá trị trong, và không quá `k` cặp.
- **Chi phí:** có O(n²) đoạn. Nếu mỗi đoạn sắp xếp lại thì O(n³ log n), quá chậm với `n = 1500`. Cần đánh giá mỗi đoạn trong O(log n).
- **Công cụ:** gán cho mỗi phần tử một **hạng** riêng biệt theo giá trị (hòa thì theo chỉ số). Cây Fenwick trên hạng lưu các phần tử *bên trong* (đếm và tổng). Bên ngoài = toàn bộ trừ bên trong, nên đếm/tổng bên ngoài của một khoảng hạng tính được từ tổng tiền tố của mảng đã sắp trừ đi Fenwick.
- **Số cặp có lợi `t*`, một quan sát đẹp:** `t*` bằng max theo ngưỡng hạng `p` của `min(A(p), B(p))`, với `A(p)` = số phần tử trong có hạng nhỏ hơn `p`, `B(p)` = số phần tử ngoài có hạng từ `p` trở lên. `A` tăng, `B` giảm. So sánh `A(p) <= B(p)` tương đương `p <= n - L` (vì trong + ngoài có hạng nhỏ hơn `p` đúng bằng `p`). Vậy chỉ cần xét `p0 = n - L` và `p0 + 1`: `t* = max(A(p0), B(p0 + 1))`, hai truy vấn Fenwick.
- Với `t = min(k, t*)`, lợi ích = (tổng `t` lớn nhất bên ngoài) - (tổng `t` nhỏ nhất bên trong), mỗi tổng lấy bằng một lần **đi xuống cây Fenwick**.

### Kiến thức cần có trước

- Bài toán tổng đoạn con lớn nhất [53. Maximum Subarray](10-quy-hoach-dong.md#p0053).
- Cây Fenwick (BIT): cập nhật, tổng tiền tố, tìm thống kê thứ tự bằng cách đi xuống theo lũy thừa 2.
- Nén giá trị thành hạng.

### Ý tưởng và sơ đồ

Với một đoạn cố định, ý tưởng hoán đổi:

```mermaid
flowchart LR
    IN["Bên trong, sắp tăng<br/>nhỏ nhất trước"] --> PAIR["Ghép cặp thứ 1, 2, ..., t"]
    OUT["Bên ngoài, sắp giảm<br/>lớn nhất trước"] --> PAIR
    PAIR --> G{"ngoài lớn hơn hoặc bằng trong<br/>và chưa quá k cặp?"}
    G -- "Có" --> TAKE["Đổi, tổng tăng thêm ngoài - trong"]
    G -- "Không" --> STOP(["Dừng: các cặp sau chỉ lỗ"])
```

Toàn bộ thuật toán:

```mermaid
flowchart TD
    A["Sắp chỉ số theo giá trị, ra hạng và tổng tiền tố G"] --> B["Với mỗi đầu i: xóa Fenwick"]
    B --> C["Kéo đuôi j: thêm nums[j] vào Fenwick, cộng total"]
    C --> D["L = j - i + 1, p0 = n - L"]
    D --> E["t = min(k, max(A(p0), B(p0 + 1)))"]
    E --> F["gain = tổng t lớn nhất ngoài - tổng t nhỏ nhất trong"]
    F --> H["Cập nhật đáp án với total + gain"]
    H --> C
```

Ví dụ `nums = [1, -1, 0, 2]`, `k = 1`: đoạn `[1, -1]` có tổng 0; đổi `-1` (nhỏ nhất trong) với `2` (lớn nhất ngoài) được 3, cũng là đáp án.

### Các bước giải

1. Sắp chỉ số theo `(giá trị, chỉ số)` để có hạng và `G` (tổng tiền tố theo hạng).
2. Với mỗi `i`: làm rỗng Fenwick; với mỗi `j >= i`: chèn `nums[j]`, cập nhật `total`.
3. Nếu `k > 0` và đoạn chưa phủ cả mảng: tính `t` và `gain` như trên.
4. Đáp án là max của `total + gain`.

### Độ phức tạp

- **Thời gian:** O(n² log n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- "Hoán đổi tối đa k lần" thường quy về: cố định vùng đích, đổi phần tệ nhất bên trong lấy phần tốt nhất bên ngoài.
- Khi tập "bên ngoài" là phần bù của "bên trong", chỉ cần **một** cấu trúc dữ liệu cộng với tổng tiền tố tĩnh.
- Lợi ích biên giảm dần giúp biến "chọn bao nhiêu cặp" thành một ngưỡng tìm được nhanh.
- Hạng phân biệt (phá hòa bằng chỉ số) làm phép đếm theo ngưỡng chính xác khi có giá trị trùng.

### Bài nâng cao gợi ý

- [1186. Maximum Subarray Sum with One Deletion](10-quy-hoach-dong.md#p1186): biến thể khác của tổng đoạn con lớn nhất khi được sửa mảng.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): luyện cây Fenwick trên giá trị đã nén.
- [2163. Minimum Difference in Sums After Removal of Elements](17-sap-xep-heap-chia-de-tri.md#p2163): duy trì tổng của k phần tử nhỏ nhất/lớn nhất khi tập thay đổi.

### Bài liên quan (cùng tag)

- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Heap (Priority Queue), Ordered Set, Sorting)
- [621. Task Scheduler](#p0621) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](#p1054) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1338. Reduce Array Size to The Half](#p1338) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [2357. Make Array Zero by Subtracting Equal Amounts](01-mang-va-bang-bam.md#p2357) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)

---

## <a id="p3974"></a>3974. Maximum Total Sum of K Selected Elements

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/) · [Lời giải 4 ngôn ngữ](../../medium/3974-maximum-total-sum-of-k-selected-elements/)

### Bài toán hỏi gì

Chọn đúng `k` số dương trong mảng và một thứ tự xử lý chúng. Có một bộ đếm bắt đầu từ `mul` và giảm 1 sau mỗi số được xử lý. Mỗi số đóng góp hoặc chính nó, hoặc nó nhân với giá trị hiện tại của bộ đếm. Tìm tổng lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSum(nums: int[], k: int, mul: int) → int`

```text
nums = [6, 1, 2, 9], k = 3, mul = 2
→ 26

nums = [3, 7, 5, 2], k = 2, mul = 4
→ 43

nums = [4, 4], k = 1, mul = 1
→ 4
```

### Cách nghĩ

- **Ngây thơ:** chọn tập k số, chọn thứ tự, chọn cộng hay nhân cho từng số: bùng nổ tổ hợp.
- **Gỡ lựa chọn nhỏ nhất trước:** với một số `x > 0` và bộ đếm `c`, lựa chọn tốt hơn giữa `x` và `x·c` luôn là `x · max(1, c)`. Lựa chọn "cộng hay nhân" biến mất.
- **Câu hỏi mở khóa:** trọng số của vị trí thứ `j` (đếm từ 0) là `w_j = max(1, mul - j)`, **không phụ thuộc** ta chọn số nào. Vậy bài toán trở thành: ghép k số với k trọng số cố định, không tăng dần, để tổng tích lớn nhất.
- **Bất đẳng thức hoán vị (rearrangement):** tổng `Σ a_i · b_i` lớn nhất khi hai dãy được sắp cùng chiều. Nên ghép số lớn nhất với trọng số lớn nhất. Và vì mọi trọng số ≥ 1 > 0, lấy k số **lớn nhất** luôn tốt hơn thay bằng số nhỏ hơn.
- Kết luận: sắp giảm dần, lấy k số đầu, số thứ j nhân `max(1, mul - j)`.

### Kiến thức cần có trước

- Sắp xếp và tham lam.
- Bất đẳng thức hoán vị / lập luận đổi chỗ (exchange argument): nếu số lớn đứng ở vị trí trọng số nhỏ hơn số bé, đổi chỗ chúng không làm tổng giảm.
- Tổng có thể tới khoảng 10^15, cần số nguyên 64 bit.

### Ý tưởng và sơ đồ

Với `nums = [6, 1, 2, 9]`, `k = 3`, `mul = 2`: sắp giảm dần `[9, 6, 2, 1]`, trọng số `max(1,2)=2`, `max(1,1)=1`, `max(1,0)=1`.

```mermaid
flowchart LR
    A["9 × 2 = 18"] --> B["6 × 1 = 6"] --> C["2 × 1 = 2"] --> R(["Tổng 26"])
```

Lập luận đổi chỗ, vì sao số lớn phải đi trước:

```mermaid
flowchart TD
    S["Hai số a > b ở hai vị trí<br/>trọng số w1 ≥ w2"] --> Q{"Đặt a ở w1, b ở w2?"}
    Q -- "Đúng chiều" --> G["a·w1 + b·w2"]
    Q -- "Ngược chiều" --> H["a·w2 + b·w1"]
    G --> C["Hiệu = (a - b)(w1 - w2) ≥ 0"]
    H --> C
    C --> K(["Sắp cùng chiều không bao giờ tệ hơn"])
```

### Các bước giải

1. Sắp `nums` giảm dần (hoặc tăng dần rồi đọc từ cuối).
2. Với `j` từ 0 đến k - 1: cộng `nums[j] · max(1, mul - j)` vào tổng (64 bit).
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp (hoặc O(1) nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Loại bỏ các lựa chọn cục bộ trước (ở đây `max(x, x·c)`), bài toán thường lộ ra cấu trúc đơn giản.
- Khi trọng số theo vị trí không phụ thuộc phần tử, nghĩ ngay đến **ghép sắp xếp cùng chiều**.
- Bộ đếm có thể về 0 hoặc âm; `max(1, ·)` xử lý gọn trường hợp đó.

### Bài nâng cao gợi ý

- [1402. Reducing Dishes](#p1402): trọng số theo thứ tự thời gian, nhưng giá trị có thể âm nên phải quyết định bỏ bớt món.
- [1770. Maximum Score from Performing Multiplication Operations](10-quy-hoach-dong.md#p1770): nhân với hệ số theo thứ tự nhưng chỉ được lấy ở hai đầu mảng, cần quy hoạch động.
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648): tham lam lấy giá trị lớn nhất mỗi bước, cần tính tổng theo cấp số cộng.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p3975"></a>3975. Filter Occupied Intervals

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/filter-occupied-intervals/) · [Lời giải 4 ngôn ngữ](../../medium/3975-filter-occupied-intervals/)

### Bài toán hỏi gì

Cho một danh sách khoảng thời gian bận (đóng hai đầu, có thể chồng nhau) và một khoảng rảnh. Gộp các khoảng bận chồng nhau hoặc sát nhau, bỏ đi mọi điểm nguyên nằm trong khoảng rảnh, rồi trả về phần bận còn lại dưới dạng ít khoảng nhất, đã sắp xếp, không chồng nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `filterOccupiedIntervals(occupiedIntervals: int[][], freeStart: int, freeEnd: int) → int[][]`

```text
occupiedIntervals = [[2, 6], [4, 8], [10, 10], [10, 12], [14, 16]]
freeStart = 7
freeEnd = 11
→ [[2, 6], [12, 12], [14, 16]]

occupiedIntervals = [[1, 5], [2, 3]], freeStart = 3, freeEnd = 8
→ [[1, 2]]

occupiedIntervals = [[1, 1], [2, 2]], freeStart = 5, freeEnd = 6
→ [[1, 2]]
```

### Cách nghĩ

- Đây là bài **gộp khoảng** quen thuộc ([56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056)) cộng thêm một phép **cắt bỏ** một khoảng.
- **Điểm tinh tế thứ nhất:** trên số nguyên, `[1, 1]` và `[2, 2]` không chồng nhau nhưng không có điểm trống nào giữa chúng, nên phải gộp. Điều kiện gộp là `start ≤ lastEnd + 1`, không phải `start ≤ lastEnd`.
- **Thứ tự thao tác:** gộp trước, cắt sau. Sau khi gộp, hai khối liền kề cách nhau ít nhất một điểm trống, nên ta có thể cắt từng khối độc lập.
- **Cắt một khối `[a, b]` bởi `[fs, fe]`:** phần còn lại gồm tối đa hai mảnh: mảnh trái `[a, min(b, fs - 1)]` nếu `a < fs`, mảnh phải `[max(a, fe + 1), b]` nếu `b > fe`. Viết như vậy tự động đúng cho mọi vị trí tương đối (khối nằm hẳn bên trái, bên phải, bị nuốt trọn, hoặc bị khoét giữa).
- **Có cần gộp lại sau khi cắt không?** Không: các mảnh của khối khác nhau vẫn cách nhau như trước, hai mảnh của cùng một khối bị khoảng rảnh ngăn cách. Kết quả đã tối thiểu và đã sắp xếp.

### Kiến thức cần có trước

- Sắp xếp theo đầu mút trái.
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp khoảng bằng một lượt quét.
- Phép trừ hai khoảng (interval difference).

### Ý tưởng và sơ đồ

Ví dụ: khoảng bận `[2,6], [4,8], [10,10], [10,12], [14,16]`, khoảng rảnh `[7, 11]`.

```mermaid
flowchart LR
    A["Sắp xếp"] --> B["Gộp:<br/>[2,8], [10,12], [14,16]"]
    B --> C["Cắt [7,11]:<br/>[2,8] → [2,6]<br/>[10,12] → [12,12]<br/>[14,16] giữ nguyên"]
    C --> R(["[2,6], [12,12], [14,16]"])
```

Quyết định cho mỗi khối sau khi gộp:

```mermaid
flowchart TD
    K["Khối [a, b]"] --> Q1{"a < fs?"}
    Q1 -- "Có" --> L["Thêm [a, min(b, fs - 1)]"]
    Q1 -- "Không" --> Q2
    L --> Q2{"b > fe?"}
    Q2 -- "Có" --> R["Thêm [max(a, fe + 1), b]"]
    Q2 -- "Không" --> D(["Xong khối này"])
    R --> D
```

### Các bước giải

1. Sắp các khoảng theo đầu trái.
2. Quét và gộp: nếu `start ≤ lastEnd + 1` thì nới `lastEnd`, ngược lại mở khối mới.
3. Với từng khối, thêm mảnh trái và/hoặc mảnh phải theo hai điều kiện trên.
4. Trả về danh sách kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần còn lại O(n).
- **Bộ nhớ:** O(n) cho danh sách đã gộp.

### Sau bài này bạn nên biết

- Khoảng **đóng trên số nguyên** khác khoảng trên số thực: "sát nhau" cũng phải gộp.
- Trừ khoảng bằng công thức `min`/`max` gọn hơn liệt kê từng trường hợp chồng lấn.
- Khi tính `lastEnd + 1` với giá trị tới 10^9 trong C#, vẫn an toàn với `int`, nhưng để chắc chắn có thể ép sang `long`.

### Bài nâng cao gợi ý

- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): nền tảng gộp khoảng.
- [57. Insert Interval](12-ma-tran-khoang-mo-phong.md#p0057): chèn một khoảng mới vào danh sách đã gộp, cũng xử lý ba vùng trái/giữa/phải.
- [986. Interval List Intersections](02-hai-con-tro.md#p0986): giao hai danh sách khoảng bằng hai con trỏ.
- [435. Non-overlapping Intervals](#p0435): tham lam theo đầu mút phải để bỏ ít khoảng nhất.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p3994"></a>3994. Minimum Adjacent Swaps to Partition Array

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/) · [Lời giải 4 ngôn ngữ](../../medium/3994-minimum-adjacent-swaps-to-partition-array/)

### Bài toán hỏi gì

Chỉ được đổi chỗ hai phần tử kề nhau. Cần ít nhất bao nhiêu lần đổi để mảng gồm ba khúc liên tiếp: các giá trị nhỏ hơn `a`, rồi các giá trị trong `[a, b]`, rồi các giá trị lớn hơn `b`. Trả về theo modulo 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minAdjacentSwaps(nums: int[], a: int, b: int) → int`

```text
nums = [1, 3, 2, 4, 5, 6], a = 3, b = 4
→ 1

nums = [9, 7, 5, 3], a = 4, b = 8
→ 5

nums = [3, 7, 5, 9], a = 4, b = 8
→ 0
```

### Cách nghĩ

- **Ngây thơ:** tìm kiếm theo chiều rộng trên các hoán vị: chỉ khả thi với mảng vài phần tử.
- **Đơn giản hóa:** giá trị cụ thể không quan trọng, chỉ quan trọng **nhóm** của nó. Gán nhãn 0 (dưới `a`), 1 (trong đoạn), 2 (trên `b`). Mảng "tốt" khi dãy nhãn đã sắp xếp.
- **Sự thật kinh điển:** số lần đổi chỗ kề nhau ít nhất để sắp xếp một dãy bằng **số cặp nghịch thế** (cặp `i < j` có nhãn `i` lớn hơn nhãn `j`). Mỗi lần đổi chỗ kề nhau giảm nhiều nhất một nghịch thế, và sắp xếp nổi bọt giảm đúng một nghịch thế mỗi lần.
- Hai phần tử cùng nhãn không bao giờ cần vượt qua nhau, nên đếm nghịch thế trên nhãn là đủ.
- Chỉ có ba nhãn nên đếm nghịch thế cực dễ: gặp phần tử nhãn `c`, cộng số phần tử đã gặp có nhãn lớn hơn `c`.

### Kiến thức cần có trước

- Khái niệm nghịch thế và mối liên hệ với sắp xếp nổi bọt.
- Đếm bằng mảng tần suất nhỏ.

### Ý tưởng và sơ đồ

Với `nums = [9, 7, 5, 3]`, `a = 4`, `b = 8`, dãy nhãn là `[2, 1, 1, 0]`:

```mermaid
flowchart LR
    A["9: nhãn 2<br/>cộng 0"] --> B["7: nhãn 1<br/>cộng 1 (số nhãn 2)"]
    B --> C["5: nhãn 1<br/>cộng 1"]
    C --> D["3: nhãn 0<br/>cộng 3 (nhãn 1 và 2)"]
    D --> R(["Tổng 5 lần đổi"])
```

Vì sao nghịch thế là đáp án:

```mermaid
flowchart TD
    S["Đổi chỗ hai phần tử kề nhau"] --> Q{"Hai nhãn có thứ tự ngược?"}
    Q -- "Có" --> M["Số nghịch thế giảm đúng 1"]
    Q -- "Không" --> P["Số nghịch thế không giảm"]
    M --> L(["Cần ít nhất bằng số nghịch thế<br/>và nổi bọt đạt đúng con số đó"])
    P --> L
```

### Các bước giải

1. Giữ `seen[0..2]` là số phần tử đã gặp theo nhãn.
2. Với mỗi phần tử, tính nhãn `c`, cộng `seen[c+1] + ... + seen[2]` vào đáp án, rồi tăng `seen[c]`.
3. Trả về đáp án theo modulo (đáp án tới khoảng 5·10^9 nên dùng 64-bit).

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Số lần đổi chỗ kề nhau tối thiểu = số nghịch thế**: một công cụ dùng rất nhiều.
- Khi chỉ có ít loại giá trị, đếm nghịch thế bằng mảng tần suất trong O(n·số loại), không cần cây Fenwick hay sắp xếp trộn.
- Đừng quên modulo và kiểu 64-bit khi số cặp có thể tới n²/2.

### Bài nâng cao gợi ý

- [2938. Separate Black and White Balls](02-hai-con-tro.md#p2938): phiên bản hai nhãn, đếm nghịch thế y hệt.
- [75. Sort Colors](02-hai-con-tro.md#p0075): sắp xếp ba nhãn, nhưng được đổi chỗ tùy ý nên chỉ cần O(n) thao tác.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): đếm nghịch thế với giá trị tùy ý, cần cây Fenwick hoặc sắp xếp trộn.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): biến thể đếm cặp nghịch thế có điều kiện.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p4025"></a>4025. Minimize the Maximum Waiting Time at Synchronized Traffic Lights

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/) · [Lời giải 4 ngôn ngữ](../../medium/4025-minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/)

### Bài toán hỏi gì

Các đèn giao thông cùng chu kỳ `period`, cùng bắt đầu pha xanh lúc 0 nhưng độ dài pha xanh khác nhau. Mỗi xe đến ở một thời điểm và được gán cho một đèn; nếu đến trong pha xanh thì không chờ, ngược lại chờ tới đầu chu kỳ sau. Hãy gán để thời gian chờ lớn nhất là nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minPenalty(period: int, lights: int[], arrivalTime: int[]) → int`

```text
period = 8, lights = [2, 3], arrivalTime = [2, 5, 8, 11]
→ 5

period = 10, lights = [3, 6, 8], arrivalTime = [4, 9, 15]
→ 1

period = 5, lights = [2], arrivalTime = [2, 3, 4, 5, 6]
→ 3
```

### Cách nghĩ

- **Ngây thơ:** nghĩ tới tìm nhị phân trên đáp án hoặc ghép xe với đèn: thừa.
- **Câu hỏi then chốt:** với một xe có pha `r = t mod period`, thời gian chờ phụ thuộc vào đèn thế nào? Nếu `r < xanh` thì chờ 0, ngược lại chờ `period - r`. Con số `period - r` **không phụ thuộc đèn**. Vậy đèn có pha xanh dài hơn chỉ có thể biến "phải chờ" thành "không chờ", không bao giờ tệ hơn.
- Do đó mọi xe nên dùng đèn có pha xanh **dài nhất**. Xe không có ràng buộc với nhau (không tắc đường), nên gán tất cả vào cùng một đèn là hợp lệ.
- Đáp án là `period - r` lớn nhất trong các xe có `r ≥ max(lights)`, hoặc 0.

### Kiến thức cần có trước

- Phép lấy dư để đưa thời điểm về trong một chu kỳ.
- Lập luận tham lam bằng "trội" (dominance): một lựa chọn không bao giờ tệ hơn lựa chọn khác với mọi phần tử.

### Ý tưởng và sơ đồ

Ví dụ `period = 8`, đèn `[2, 3]`, xe đến lúc `[2, 5, 8, 11]`: xanh dài nhất là 3.

```mermaid
flowchart LR
    C0["t = 2: r = 2 < 3<br/>chờ 0"] --> C1["t = 5: r = 5 ≥ 3<br/>chờ 3"]
    C1 --> C2["t = 8: r = 0 < 3<br/>chờ 0"]
    C2 --> C3["t = 11: r = 3 ≥ 3<br/>chờ 5"]
    C3 --> R(["max = 5"])
```

```mermaid
flowchart TD
    A["xe có pha r"] --> B{"r < xanh của đèn?"}
    B -- "Có" --> Z["chờ 0"]
    B -- "Không" --> W["chờ period - r<br/>(như nhau với mọi đèn)"]
    W --> K(["đèn xanh dài hơn luôn tốt bằng hoặc hơn"])
```

### Các bước giải

1. `g = max(lights)`.
2. Với mỗi thời điểm `t`: `r = t mod period`; nếu `r ≥ g` thì cập nhật đáp án với `period - r`.
3. Trả về đáp án (mặc định 0).

### Độ phức tạp

- **Thời gian:** O(số đèn + số xe).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi dựng thuật toán phức tạp, hãy kiểm tra xem có lựa chọn nào **trội** hoàn toàn không.
- Khi các phần tử không tương tác với nhau, tối ưu "max của các chi phí" tách thành tối ưu từng phần tử.
- Cẩn thận biên: `r = xanh` nghĩa là đã đỏ (điều kiện là `r < xanh`).

### Bài nâng cao gợi ý

- [455. Assign Cookies](02-hai-con-tro.md#p0455): tham lam ghép phần tử với tài nguyên.
- [2187. Minimum Time to Complete Trips](08-tim-kiem-nhi-phan.md#p2187): dạng "tối thiểu hóa thời gian" cần tìm nhị phân thật sự, để so sánh khi nào cần và không cần.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p4036"></a>4036. Lexicographically Largest String After Pair Transformations

**Độ khó:** Trung bình · **Tag:** Array, String, Greedy, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/) · [Lời giải 4 ngôn ngữ](../../medium/4036-lexicographically-largest-string-after-pair-transformations/)

### Bài toán hỏi gì

Bắt đầu với chuỗi gồm `x` chữ `'a'`. Hai chữ giống nhau đứng cạnh nhau có thể gộp thành chữ kế tiếp trong bảng chữ cái (`"aa"` thành `"b"`, ..., riêng `"zz"` không gộp được). Với mỗi `x`, tìm chuỗi lớn nhất theo thứ tự từ điển có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestString(nums: int[]) → string[]`

```text
nums = [2, 5, 7]
→ ["b", "ca", "cba"]

nums = [3, 9, 1]
→ ["ba", "da", "a"]

nums = [1, 4, 6]
→ ["a", "c", "cb"]
```

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự gộp. Số trạng thái bùng nổ, và `x` tới 10^8 nên không thể mô phỏng.
- **Mỗi chữ "đáng giá" bao nhiêu chữ a?** Gộp hai chữ giá trị `2^b` được một chữ giá trị `2^(b+1)`. Vậy chữ thứ `b` (tính `'a'` là 0) luôn đại diện cho đúng `2^b` chữ `'a'` liền nhau, và tổng giá trị của chuỗi luôn bằng `x`.
- **So sánh từ điển là tham lam từ trái sang phải:** chữ đầu càng lớn càng tốt; chữ đầu đã tối đa thì tới chữ thứ hai, cứ thế. Chữ đầu lớn nhất có thể là chữ có giá trị lớn nhất không vượt quá `x` (và không vượt `'z'`). Lấy nó xong, phần còn lại là bài toán y hệt với `x` nhỏ hơn.
- Chọn "lũy thừa của 2 lớn nhất không vượt quá phần còn lại" lặp đi lặp lại chính là **viết `x` ở hệ nhị phân**. Giới hạn `'z'` = `2^25` chỉ làm phần trên `2^25` biến thành nhiều chữ `'z'` lặp lại.
- Vì sao dài hơn không giúp: nếu bỏ qua một bit để giữ chuỗi dài hơn, ngay vị trí đó ta đặt một chữ nhỏ hơn, thua từ điển ngay lập tức.

### Kiến thức cần có trước

- Biểu diễn nhị phân và phép dịch bit.
- Thứ tự từ điển: so sánh ký tự đầu tiên khác nhau, chuỗi dài hơn thắng khi một chuỗi là tiền tố của chuỗi kia.
- Lập luận tham lam bằng "chữ đầu tiên quyết định".

### Ý tưởng và sơ đồ

Với `x = 7 = 4 + 2 + 1`:

```mermaid
flowchart LR
    A["aaaaaaa<br/>(7 chữ a)"] --> B["4 chữ a đầu → c"]
    B --> C["2 chữ a tiếp → b"]
    C --> D["1 chữ a cuối giữ nguyên"]
    D --> R(["cba"])
```

Quy trình cho một `x` bất kỳ:

```mermaid
flowchart TD
    S["x"] --> Z["q = x div 2^25<br/>ghi q chữ z"]
    Z --> M["x = x mod 2^25"]
    M --> B["b từ 24 xuống 0"]
    B --> Q{"bit b của x bằng 1?"}
    Q -- "Có" --> W["ghi chữ thứ b"]
    Q -- "Không" --> NX["bỏ qua"]
    W --> B
    NX --> B
```

### Các bước giải

1. `q = x // 2^25`, bắt đầu đáp án bằng `q` chữ `'z'`.
2. `x = x % 2^25`.
3. Với `b` từ 24 xuống 0, nếu bit `b` bật thì nối chữ `chr('a' + b)`.

### Độ phức tạp

- **Thời gian:** O(25) mỗi số cộng độ dài chuỗi kết quả (tối đa vài chữ `'z'` vì `x ≤ 10^8`).
- **Bộ nhớ:** O(độ dài kết quả).

### Sau bài này bạn nên biết

- Phép gộp "hai cái giống nhau thành một cái lớn hơn" (như trò 2048) gần như luôn dẫn tới **lũy thừa của 2** và hệ nhị phân.
- Tối ưu thứ tự từ điển = tham lam từng vị trí từ trái sang phải, miễn phần còn lại vẫn khả thi.
- Đừng quên các "trần" của bài: ở đây là `'z'` không gộp tiếp được.

### Bài nâng cao gợi ý

- [1663. Smallest String With A Given Numeric Value](#p1663): tham lam từ điển với tổng giá trị chữ cái cố định, theo chiều ngược lại.
- [2571. Minimum Operations to Reduce an Integer to 0](05-toan-va-bit.md#p2571): phân tích một số thành tổng các lũy thừa của 2.
- [1404. Number of Steps to Reduce a Number in Binary Representation to One](04-xu-ly-chuoi.md#p1404): suy luận trên biểu diễn nhị phân.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, String)
- [318. Maximum Product of Word Lengths](05-toan-va-bit.md#p0318) (Array, Bit Manipulation, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, String)
- [861. Score After Flipping Matrix](#p0861) (Array, Bit Manipulation, Greedy)
- [942. DI String Match](02-hai-con-tro.md#p0942) (Array, Greedy, String)
- [943. Find the Shortest Superstring](10-quy-hoach-dong.md#p0943) (Array, Bit Manipulation, String)

---

## <a id="p4059"></a>4059. Lexicographically Largest Power Array

**Độ khó:** Khó · **Tag:** Array, Greedy, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-largest-power-array/) · [Lời giải 4 ngôn ngữ](../../hard/4059-lexicographically-largest-power-array/)

### Bài toán hỏi gì

Sắp xếp lại các số (đều nhỏ hơn 2^15) theo một thứ tự tùy chọn. Với mỗi bit từ bit 14 xuống bit 0, ghi lại độ dài đoạn đầu dài nhất mà mọi số trong đó đều có bit này. Chọn thứ tự để dãy 15 độ dài này lớn nhất theo thứ tự từ điển, và trả về dãy đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestPower(nums: int[]) → int[]`

```text
nums = [7, 5]
→ [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 2]

nums = [3, 1, 7]
→ [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3]

nums = [0]
→ [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

### Cách nghĩ

- **Thứ tự từ điển = tham lam theo từng vị trí:** trước hết làm cho độ dài của bit 14 lớn nhất; trong các thứ tự đạt được điều đó, làm cho bit 13 lớn nhất; cứ thế.
- **Thử đoán: sắp giảm dần?** Nghe hợp lý vì số lớn có bit cao, nhưng sai. Với `[11, 1, 6, 9, 13]`, thứ tự tốt nhất là `13, 11, 9, 1, 6`: sau nhóm có bit 3, hai số còn lại nên đặt `1` trước `6` vì `1` có bit 0 và giúp kéo dài đoạn của bit 0. Sắp giảm dần cho `6` đứng trước và mất điểm. Bài học: **kiểm chứng bằng vét cạn** trên mảng nhỏ trước khi tin một quy tắc sắp xếp.
- **Giữ lại mọi lựa chọn còn tối ưu:** sau khi tối ưu các bit cao, những thứ tự còn tối ưu có dạng một dãy **khối**: các khối phải đứng theo thứ tự cố định, nhưng bên trong khối được xếp tùy ý.
- **Với bit `b`:** đi qua các khối từ đầu. Khối mà mọi số đều có bit `b` thì đoạn đi xuyên qua cả khối. Ở khối đầu tiên có số thiếu bit `b`, đoạn dừng lại ngay sau các số có bit `b` của khối đó; để đạt độ dài này, bắt buộc phải đưa các số có bit lên trước, tức là **tách khối** thành "có bit" rồi "không có bit". Các khối phía sau không bị ràng buộc gì thêm.
- Vì phép tách là bắt buộc và không loại thêm thứ tự tối ưu nào, tham lam này cho đúng đáp án.

### Kiến thức cần có trước

- So sánh từ điển và tư duy tham lam từ vị trí quan trọng nhất ([179. Largest Number](#p0179)).
- Thao tác bit: kiểm tra `(x >> b) & 1`.
- Ý tưởng "duy trì tập nghiệm tối ưu" dưới dạng phân hoạch có thứ tự (tinh chỉnh phân hoạch).

### Ý tưởng và sơ đồ

Với `[11, 1, 6, 9, 13]` (nhị phân `1011, 0001, 0110, 1001, 1101`), các bit cao hơn bit 3 đều bằng 0:

```mermaid
flowchart TD
    A["Khối: {11, 1, 6, 9, 13}"] -- "bit 3: có 11, 9, 13 → độ dài 3" --> B["{11, 9, 13} | {1, 6}"]
    B -- "bit 2: khối đầu chỉ 13 có → độ dài 1" --> C["{13} | {11, 9} | {1, 6}"]
    C -- "bit 1: 13 không có → độ dài 0" --> D["không tách"]
    D -- "bit 0: 13, 11, 9 đều có; khối {1, 6} chỉ 1 có → 3 + 1 = 4" --> E["{13} | {11, 9} | {1} | {6}"]
```

Kết quả các bit 3, 2, 1, 0 là `3, 1, 0, 4`. Quy trình cho một bit:

```mermaid
flowchart TD
    S["length = 0, xét khối đầu tiên"] --> Q{"mọi số trong khối có bit b?"}
    Q -- "Có" --> A["length += cỡ khối<br/>sang khối sau"] --> Q
    Q -- "Không" --> B["length += số phần tử có bit b"]
    B --> C{"có ít nhất một số có bit b?"}
    C -- "Có" --> D["tách: [có bit] rồi [không có bit]"]
    C -- "Không" --> F(["ghi length"])
    D --> F
```

### Các bước giải

1. `blocks = [toàn bộ mảng]`.
2. Với `b` từ 14 xuống 0: duyệt khối, cộng cả khối khi mọi số có bit `b`; ở khối đầu tiên có số thiếu bit, cộng số phần tử có bit, tách khối nếu số đó dương, rồi dừng. Ghi lại độ dài. (Nếu hết khối mà không dừng, độ dài là `n`.)
3. Trả về 15 độ dài.

### Độ phức tạp

- **Thời gian:** O(15·n): mỗi bit duyệt mỗi phần tử tối đa một lần (cộng chi phí chèn khối, không quá n khối).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Tối ưu theo thứ tự từ điển: cố định thành phần quan trọng nhất, rồi tối ưu tiếp **trong tập nghiệm còn lại**.
- Biểu diễn tập nghiệm còn tối ưu bằng **dãy khối có thứ tự** (tinh chỉnh phân hoạch) là kỹ thuật mạnh và gọn.
- Đừng vội tin "sắp giảm dần"; một phản ví dụ nhỏ tìm bằng vét cạn tiết kiệm rất nhiều thời gian.

### Bài nâng cao gợi ý

- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421): tham lam theo bit từ cao xuống thấp, mỗi bước thu hẹp tập ứng viên.
- [179. Largest Number](#p0179): tìm thứ tự ghép số lớn nhất theo từ điển, cần định nghĩa phép so sánh đúng.

### Bài liên quan (cùng tag)

- [861. Score After Flipping Matrix](#p0861) (Array, Bit Manipulation, Greedy)
- [1386. Cinema Seat Allocation](#p1386) (Array, Bit Manipulation, Greedy)
- [1558. Minimum Numbers of Function Calls to Make Target Array](05-toan-va-bit.md#p1558) (Array, Bit Manipulation, Greedy)
- [2680. Maximum OR](#p2680) (Array, Bit Manipulation, Greedy)
- [2708. Maximum Strength of a Group](#p2708) (Array, Bit Manipulation, Greedy)
- [2835. Minimum Operations to Form Subsequence With Target Sum](#p2835) (Array, Bit Manipulation, Greedy)

---

## <a id="p4083"></a>4083. Minimum Deletions to Make Array Sharp

**Độ khó:** Dễ · **Tag:** Array, Greedy, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-deletions-to-make-array-sharp/) · [Lời giải 4 ngôn ngữ](../../easy/4083-minimum-deletions-to-make-array-sharp/)

### Bài toán hỏi gì

Xóa ít phần tử nhất (giữ nguyên thứ tự phần còn lại) để không có hai phần tử kề nhau nào có XOR bằng 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDeletions(nums: int[]) → int`

```text
nums = [1, 1, 2, 2, 2, 3]
→ 3

nums = [4, 4, 9, 4]
→ 1

nums = [5, 5]
→ 1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi cách xóa, hoặc quy hoạch động dãy con dài nhất: được nhưng thừa.
- **Dịch điều kiện:** `x XOR y = 0` khi và chỉ khi `x = y`. Vậy "sắc" chỉ có nghĩa là **không có hai phần tử kề nhau bằng nhau**; phép XOR chỉ là lớp vỏ.
- **Quan sát:** xét một khúc liên tiếp các giá trị bằng nhau. Nếu giữ lại hai phần tử trong khúc, giữa chúng chỉ có các phần tử cùng giá trị (đã bị xóa hoặc vẫn bằng), nên chúng sẽ kề nhau: không hợp lệ. Vậy mỗi khúc giữ tối đa một phần tử, và giữ đúng một phần tử mỗi khúc thì hai khúc kề nhau khác giá trị nên luôn hợp lệ.
- Do đó số lần xóa = `n - số khúc` = số vị trí `i` có `nums[i] == nums[i-1]`.

### Kiến thức cần có trước

- Tính chất của XOR: `x XOR y = 0 ⇔ x = y`.
- Duyệt mảng so sánh phần tử với phần tử liền trước.

### Ý tưởng và sơ đồ

Với `nums = [1, 1, 2, 2, 2, 3]`:

```mermaid
flowchart LR
    A["khúc 1: [1, 1]<br/>giữ 1, xóa 1"] --> B["khúc 2: [2, 2, 2]<br/>giữ 1, xóa 2"]
    B --> C["khúc 3: [3]<br/>giữ 1"]
    C --> R(["xóa 3 → [1, 2, 3]"])
```

```mermaid
flowchart TD
    S["i = 1, đếm = 0"] --> Q{"nums[i] = nums[i-1]?"}
    Q -- "Có" --> D["đếm += 1"] --> N["i += 1"]
    Q -- "Không" --> N
    N --> Z{"i < n?"}
    Z -- "Có" --> Q
    Z -- "Không" --> R(["trả về đếm"])
```

### Các bước giải

1. Đếm số chỉ số `i ≥ 1` có `nums[i] == nums[i - 1]`.
2. Trả về số đếm đó.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Luôn dịch điều kiện bitwise về dạng đơn giản nhất trước khi nghĩ thuật toán.
- Bài "xóa ít nhất để không còn hai phần tử kề bằng nhau" chính là đếm các cặp kề bằng nhau, vì mỗi khúc đồng nhất chỉ giữ được một phần tử.
- Cách nghĩ theo **khúc (run)** xuất hiện rất nhiều trong bài mảng và chuỗi.

### Bài nâng cao gợi ý

- [26. Remove Duplicates from Sorted Array](02-hai-con-tro.md#p0026): giữ lại một bản của mỗi khúc giá trị bằng nhau, làm tại chỗ.
- [1578. Minimum Time to Make Rope Colorful](#p1578): mỗi khúc cùng màu giữ một phần tử, nhưng có chi phí xóa khác nhau.
- [2216. Minimum Deletions to Make Array Beautiful](#p2216): điều kiện "không bằng nhau" chỉ áp dụng cho một số cặp, cần tham lam cẩn thận hơn.

### Bài liên quan (cùng tag)

- [861. Score After Flipping Matrix](#p0861) (Array, Bit Manipulation, Greedy)
- [1386. Cinema Seat Allocation](#p1386) (Array, Bit Manipulation, Greedy)
- [1558. Minimum Numbers of Function Calls to Make Target Array](05-toan-va-bit.md#p1558) (Array, Bit Manipulation, Greedy)
- [2680. Maximum OR](#p2680) (Array, Bit Manipulation, Greedy)
- [2708. Maximum Strength of a Group](#p2708) (Array, Bit Manipulation, Greedy)
- [2835. Minimum Operations to Form Subsequence With Target Sum](#p2835) (Array, Bit Manipulation, Greedy)

---

## <a id="p4086"></a>4086. Minimum Interval Selection to Cover Target Intervals

**Độ khó:** Khó · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/) · [Lời giải 4 ngôn ngữ](../../hard/4086-minimum-interval-selection-to-cover-target-intervals/)

### Bài toán hỏi gì

Cho danh sách các đoạn có sẵn và danh sách các đoạn đích (đều là đoạn đóng). Chọn ít đoạn có sẵn nhất sao cho **mọi điểm thực** thuộc một đoạn đích nào đó đều nằm trong ít nhất một đoạn được chọn; không làm được thì trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSelection(availableIntervals: int[][], targetIntervals: int[][]) → int`

```text
availableIntervals = [[1, 4], [1, 7], [3, 9], [5, 10], [10, 15]]
targetIntervals = [[1, 3], [2, 5], [7, 8], [10, 13], [11, 15], [12, 13]]
→ 3

availableIntervals = [[4, 6], [1, 4], [2, 5]]
targetIntervals = [[3, 4], [2, 5], [6, 7]]
→ -1

availableIntervals = [[1, 2], [3, 4]], targetIntervals = [[1, 4]]
→ -1
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con các đoạn có sẵn: lũy thừa, không khả thi.
- **Bước 1, đơn giản hóa phần cần phủ.** Các đoạn đích có thể chồng nhau; gộp chúng thành các khối rời nhau. Lưu ý "điểm thực": `[1, 3]` và `[3, 5]` gộp được vì chung điểm 3, nhưng `[1, 3]` và `[4, 5]` **không** gộp, vì các điểm trong `(3, 4)` không cần phủ.
- **Bước 2, phủ bằng tham lam "vươn xa nhất".** Đây là họ bài kinh điển (Jump Game II, Video Stitching): duy trì `reach` là điểm mà mọi điểm cần phủ đến đó đã được phủ. Khi còn phần chưa phủ, trong các đoạn bắt đầu không muộn hơn điểm cần phủ tiếp theo, chọn đoạn có đầu phải xa nhất. Đổi đoạn được chọn bằng đoạn vươn xa hơn không bao giờ làm tệ đi (lập luận trao đổi).
- **Điểm tinh tế là "điểm cần phủ tiếp theo".** Nếu khối mới bắt đầu sau `reach` thì điểm cần phủ là chính `a`: cần đoạn có đầu trái ≤ `a` và đầu phải ≥ `a`. Nếu khối mới đã được phủ một phần (`reach ≥ a`), phần thiếu bắt đầu **ngay sau** `reach`: cần đầu trái ≤ `reach` và đầu phải **> `reach`**. Ví dụ 3 cho thấy đoạn `[1, 2]` rồi `[3, 4]` để hở khoảng `(2, 3)`.
- Vì điểm cần phủ chỉ tăng dần, sắp các đoạn có sẵn theo đầu trái và dùng một con trỏ duy nhất là đủ.

### Kiến thức cần có trước

- Gộp đoạn (xem [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056)).
- Tham lam phủ đoạn bằng ít đoạn nhất (xem [45. Jump Game II](#p0045)).
- Phân biệt đoạn đóng trên số thực và trên số nguyên.

### Ý tưởng và sơ đồ

Ví dụ 1: đích gộp thành `[1, 5]`, `[7, 8]`, `[10, 15]`.

```mermaid
flowchart LR
    A["khối [1, 5]<br/>cần điểm 1<br/>chọn [1, 7], reach = 7"] --> B["khối [7, 8]<br/>cần sau 7<br/>chọn [5, 10], reach = 10"]
    B --> C["khối [10, 15]<br/>cần sau 10<br/>chọn [10, 15], reach = 15"]
    C --> R(["3 đoạn"])
```

Quyết định cho mỗi lần chọn đoạn:

```mermaid
flowchart TD
    S{"reach < a?"} -- "Có" --> P["cần chính điểm a<br/>x = a, chặt = sai"]
    S -- "Không" --> Q["cần ngay sau reach<br/>x = reach, chặt = đúng"]
    P --> U["nạp mọi đoạn có đầu trái ≤ x<br/>best = đầu phải lớn nhất"]
    Q --> U
    U --> V{"best phủ được x?"}
    V -- "Không" --> F(["-1"])
    V -- "Có" --> W["reach = best, đếm += 1"]
    W --> L{"reach ≥ b?"}
    L -- "Chưa" --> S
    L -- "Rồi" --> N(["sang khối kế tiếp"])
```

### Các bước giải

1. Sắp các đoạn đích theo đầu trái, gộp những đoạn chồng hoặc chạm nhau thành khối.
2. Sắp các đoạn có sẵn theo đầu trái; `best = -1`, `reach = -1`, `count = 0`.
3. Với mỗi khối `[a, b]`, khi `reach < b`: xác định điểm cần phủ, nạp các đoạn có đầu trái ≤ điểm đó vào `best`; nếu `best < x`, hoặc `best = x` khi cần phủ "ngay sau `x`", trả về -1; ngược lại `reach = best`, `count += 1`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O((A + T) log(A + T)) cho sắp xếp, phần quét tuyến tính.
- **Bộ nhớ:** O(A + T).

### Sau bài này bạn nên biết

- "Phủ mọi điểm thực" khác "phủ mọi điểm nguyên": hai đoạn đóng nối nhau phải **chạm** nhau, không chỉ kề nhau về số nguyên.
- Tham lam vươn xa nhất là lời giải chuẩn cho phủ đoạn ít nhất; điều duy nhất thay đổi giữa các biến thể là định nghĩa "điểm cần phủ tiếp theo".
- Không cần phủ các khoảng trống giữa các khối, nhưng một đoạn được chọn có thể vươn qua khoảng trống và phủ luôn khối sau.

### Bài nâng cao gợi ý

- [1024. Video Stitching](#p1024): phủ một đoạn liên tục bằng ít clip nhất, cùng tham lam.
- [1326. Minimum Number of Taps to Open to Water a Garden](#p1326): chuyển vòi tưới thành đoạn rồi phủ.
- [45. Jump Game II](#p0045): dạng nhảy của cùng ý tưởng vươn xa nhất.

### Bài liên quan (cùng tag)

- [179. Largest Number](#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](#p0502) (Array, Greedy, Sorting)

---

## <a id="p4093"></a>4093. Maximize Sum After At Most K Digit Rearrangements

**Độ khó:** Trung bình · **Tag:**  · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/) · [Lời giải 4 ngôn ngữ](../../medium/4093-maximize-sum-after-at-most-k-digit-rearrangements/)

### Bài toán hỏi gì

Mỗi thao tác chọn một phần tử của mảng và sắp xếp lại các chữ số của nó theo thứ tự tùy ý. Được làm tối đa `k` thao tác; hỏi tổng mảng lớn nhất có thể đạt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximizeSum(nums: int[], k: int) → int`

```text
nums = [123, 45], k = 1
→ 366

nums = [102, 90, 14], k = 2
→ 341

nums = [7], k = 1
→ 7
```

### Cách nghĩ

- **Ngây thơ:** thử mọi tập `k` phần tử để biến đổi là bùng nổ tổ hợp. Nhưng hãy để ý: các phần tử **không ảnh hưởng nhau**. Biến đổi phần tử này không làm thay đổi phần tử khác.
- **Câu hỏi 1:** nếu đã chọn biến đổi một số `x`, nên biến nó thành gì? Lớn nhất có thể: xếp chữ số **giảm dần**. Chữ số đầu khi đó là chữ số lớn nhất, khác 0 (vì `x ≥ 1`), nên không vướng chuyện số 0 đứng đầu.
- **Câu hỏi 2:** biến đổi cùng một số hai lần có lợi gì không? Không, lần đầu đã đạt giá trị tối đa.
- Vậy mỗi phần tử có một **mức lợi** độc lập `best(x) − x ≥ 0`, và bài toán thành: chọn tối đa `k` mức lợi có tổng lớn nhất. Câu trả lời tham lam hiển nhiên: lấy `k` mức lợi lớn nhất.

### Kiến thức cần có trước

- Tách chữ số bằng chuỗi hoặc phép `% 10`.
- Tham lam "chọn k phần tử tốt nhất": sắp xếp hoặc dùng heap.

### Ý tưởng và sơ đồ

Với `nums = [102, 90, 14]`, `k = 2`:

```mermaid
flowchart LR
    A["102 → 210<br/>lợi 108"] --> S["Sắp mức lợi giảm dần:<br/>108, 27, 0"]
    B["90 → 90<br/>lợi 0"] --> S
    C["14 → 41<br/>lợi 27"] --> S
    S --> K["Lấy 2 mức lớn nhất: 108 + 27"]
    K --> R(["206 + 135 = 341"])
```

Quy trình tổng quát:

```mermaid
flowchart TD
    X["Với mỗi x: best(x) = chữ số xếp giảm dần"] --> G["gain(x) = best(x) - x"]
    G --> SORT["Sắp xếp các gain giảm dần"]
    SORT --> SUM(["Tổng ban đầu + k gain đầu tiên"])
```

### Các bước giải

1. Tính tổng ban đầu của mảng (dùng số 64-bit).
2. Với mỗi phần tử, tạo số lớn nhất bằng cách sắp chữ số giảm dần, ghi lại mức lợi.
3. Sắp các mức lợi giảm dần, cộng `k` mức đầu vào tổng.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp các mức lợi; sắp chữ số của mỗi số chỉ tốn hằng số (tối đa 10 chữ số).
- **Bộ nhớ:** O(n) cho mảng mức lợi.

### Sau bài này bạn nên biết

- Khi các lựa chọn **độc lập**, hãy quy mỗi lựa chọn về một "mức lợi" rồi chọn tham lam những mức tốt nhất.
- Số lớn nhất tạo từ các chữ số là chúng xếp giảm dần; số nhỏ nhất (không có số 0 đứng đầu) cần cẩn thận hơn.
- Tổng có thể vượt 32 bit: 10⁵ phần tử, mỗi phần tử đến 10⁹.

### Bài nâng cao gợi ý

- [670. Maximum Swap](05-toan-va-bit.md#p0670): chỉ được đổi chỗ một lần hai chữ số, cần tham lam tinh tế hơn.
- [179. Largest Number](#p0179): ghép nhiều số thành số lớn nhất, so sánh theo thứ tự ghép.
- [1005. Maximize Sum Of Array After K Negations](#p1005): cũng là tối đa tổng sau tối đa k thao tác, nhưng thao tác có thể lặp lại trên cùng một phần tử.

---

## <a id="p4117"></a>4117. Minimum Range After Sum Operations

**Độ khó:** Trung bình · **Tag:**  · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-range-after-sum-operations/) · [Lời giải 4 ngôn ngữ](../../medium/4117-minimum-range-after-sum-operations/)

### Bài toán hỏi gì

Có ba số nguyên dương. Mỗi thao tác chọn một số và thay nó bằng tổng hai số còn lại. Hỏi hiệu giữa số lớn nhất và số nhỏ nhất (khoảng) có thể nhỏ tới mức nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minRange(a: int, b: int, c: int) → int`

```text
a = 9, b = 2, c = 5
→ 5

a = 5, b = 7, c = 6
→ 2

a = 3, b = 3, c = 3
→ 0
```

### Cách nghĩ

- **Ngây thơ:** BFS trên các bộ ba đạt được. Nhưng các số có thể tăng mãi, không gian trạng thái vô hạn, nên phải tìm **bất biến**.
- **Quan sát 1:** sau bất kỳ thao tác nào, số vừa thay bằng tổng hai số kia, mà mọi số đều dương, nên nó là **số lớn nhất**. Khoảng khi đó = `(p + q) - min(p, q) = max(p, q)`, với `p, q` là hai số không bị thay.
- **Quan sát 2:** sắp xếp `x ≤ y ≤ z`. Thao tác đầu tiên thay `z` cho khoảng `y`; thay `x` hoặc `y` cho khoảng `z ≥ y`. Vậy thao tác đầu tốt nhất cho khoảng `y`.
- **Quan sát 3:** từ trạng thái `(p, q, p + q)` với `p ≤ q`, thay `p + q` thì không đổi gì; thay `p` hoặc `q` cho khoảng `p + q ≥ q`. Khoảng không bao giờ giảm thêm.
- Kết luận: chỉ có hai lựa chọn đáng xét: không làm gì (`z - x`) hoặc một thao tác tốt (`y`). Đáp án `min(z - x, y)`.

### Kiến thức cần có trước

- Lập luận bất biến / đơn điệu: chứng minh một đại lượng không thể giảm sau mỗi bước.
- Sắp xếp ba số.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Sắp xếp x ≤ y ≤ z"] --> N["Không thao tác: khoảng z - x"]
    S --> O["Thao tác đầu"]
    O --> Z["Thay z bằng x + y<br/>khoảng = y"]
    O --> XY["Thay x hoặc y<br/>khoảng = z"]
    Z --> L["Các bước sau chỉ làm khoảng lớn hơn hoặc giữ nguyên"]
    N --> A(["min(z - x, y)"])
    Z --> A
```

Ví dụ `a = 9, b = 2, c = 5` → sắp xếp `2, 5, 9`:

```mermaid
flowchart LR
    A["(2, 5, 9)<br/>khoảng 7"] -- "thay 9 bằng 2+5" --> B["(2, 5, 7)<br/>khoảng 5"]
    B -- "thay 2 bằng 12" --> C["(12, 5, 7)<br/>khoảng 7"]
    B -- "thay 5 bằng 9" --> D["(2, 9, 7)<br/>khoảng 7"]
```

Đáp án `min(7, 5) = 5`.

### Các bước giải

1. Sắp xếp ba số thành `x ≤ y ≤ z`.
2. Trả về `min(z - x, y)`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi không gian trạng thái vô hạn, hãy tìm **dạng chung** của mọi trạng thái sau một bước (ở đây: `(p, q, p + q)`).
- Chứng minh "không thể tốt hơn" bằng một đại lượng đơn điệu giúp dừng tìm kiếm ngay sau vài bước đầu.
- Luôn so với phương án "không làm gì": nhiều bài cho phép số thao tác bằng 0.
- Có thể kiểm chứng công thức bằng BFS giới hạn giá trị trên các số nhỏ.

### Bài nâng cao gợi ý

- [780. Reaching Points](05-toan-va-bit.md#p0780): thao tác cộng một số vào số kia, giải bằng cách đi ngược.
- [1033. Moving Stones Until Consecutive](05-toan-va-bit.md#p1033): ba viên đá, phân tích các trường hợp thay vì tìm kiếm.
- [1753. Maximum Score From Removing Stones](#p1753): ba đống đá, đáp án là một công thức đóng.

---

## <a id="p4121"></a>4121. Minimum Cost to Make All Array Elements Equal

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/) · [Lời giải 4 ngôn ngữ](../../medium/4121-minimum-cost-to-make-all-array-elements-equal/)

### Bài toán hỏi gì

Mỗi thao tác chọn một chỉ số **ở giữa** (không phải đầu hay cuối mảng) rồi chép giá trị của nó lên toàn bộ phần bên trái hoặc toàn bộ phần bên phải, trả phí bằng giá trị đó nhân số ô bị ghi đè. Hỏi tổng phí nhỏ nhất để mọi phần tử bằng nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCost(nums: int[]) → int`

```text
nums = [1, 2, 3]
→ 4

nums = [3, 3, 3, 6, 3, 3]
→ 9

nums = [3, 4, 4, 5, 4, 4, 3]
→ 20
```

### Cách nghĩ

- **Ngây thơ:** coi mỗi trạng thái mảng là một đỉnh và chạy Dijkstra trên các thao tác. Số trạng thái bùng nổ, chỉ dùng được để kiểm tra với mảng rất nhỏ.
- **Nhìn vào chi phí:** mỗi thao tác trả đúng `giá trị × số ô bị ghi`. Vậy hãy đếm *mỗi ô bị ghi bao nhiêu lần và bằng giá trị gì*, thay vì nhìn vào thứ tự thao tác.
- **Cố định giá trị cuối `v`.** Ô nào bị đụng tới thì lần ghi cuối cùng phải ghi `v`, nên tốn ít nhất `v`. Các ô **không bao giờ bị đụng** là một đoạn liền (nằm sau thao tác tiền tố xa nhất và trước thao tác hậu tố sớm nhất), và chúng giữ nguyên giá trị gốc, nên đoạn đó phải là một **dãy liên tiếp các giá trị `v`**. Từ đó: chi phí ≥ `v × (n − độ dài đoạn)`.
- **Cận dưới này đạt được:** lấy một dãy bằng nhau tối đại `[l, r]`, làm một thao tác tiền tố tại `l` và một thao tác hậu tố tại `r`. Mỗi ô ngoài dãy bị ghi đúng một lần.
- **Bẫy duy nhất:** chỉ số thao tác phải nằm ở giữa. Một dãy chỉ gồm phần tử đầu (hoặc cuối) đứng một mình thì không thể làm nguồn chép. Vì `n ≥ 3` nên luôn có dãy hợp lệ.

### Kiến thức cần có trước

- Duyệt mảng theo từng **dãy liên tiếp bằng nhau** (run).
- Lập luận **cận dưới + cách đạt cận** để chứng minh tham lam đúng.
- Số nguyên 64 bit: đáp án có thể tới khoảng 10^14.

### Ý tưởng và sơ đồ

Với `[3, 4, 4, 5, 4, 4, 3]`, các dãy là `3 | 4 4 | 5 | 4 4 | 3`. Dãy `4 4` ở chỉ số 1..2 cho chi phí `4 × (7 − 2) = 20`: tiền tố tại 1 tốn `1 × 4`, hậu tố tại 2 tốn `4 × 4`.

```mermaid
flowchart LR
    A["3 | 4 4 | 5 | 4 4 | 3"] --> B["Dãy 3 ở đầu, độ dài 1:<br/>bỏ qua"]
    A --> C["Dãy 4 4 tại 1..2:<br/>4 × 5 = 20"]
    A --> D["Dãy 5 tại 3:<br/>5 × 6 = 30"]
    A --> E["Dãy 4 4 tại 4..5:<br/>4 × 5 = 20"]
    A --> F["Dãy 3 ở cuối, độ dài 1:<br/>bỏ qua"]
    C --> R(["Nhỏ nhất: 20"])
    E --> R
```

Vì sao mỗi ô ngoài đoạn giữ lại tốn ít nhất `v`:

```mermaid
flowchart TD
    X["Ô i ở trạng thái cuối bằng v"] --> Q{"Ô i có bị thao tác nào ghi đè?"}
    Q -- "Không" --> K["Giữ giá trị gốc,<br/>nằm trong đoạn liền các ô bằng v"]
    Q -- "Có" --> W["Lần ghi cuối chép v<br/>nên tốn ít nhất v cho ô này"]
    K --> T(["Tổng ≥ v × (n − độ dài đoạn)"])
    W --> T
```

### Các bước giải

1. Duyệt mảng, gom từng dãy tối đại `[i, j]` có cùng giá trị `v`.
2. Bỏ qua dãy độ dài 1 nằm ở chỉ số 0 hoặc `n − 1`.
3. Với dãy còn lại, xét ứng viên `v × (n − (j − i + 1))`.
4. Trả về ứng viên nhỏ nhất (bằng 0 nếu cả mảng đã bằng nhau).

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử thuộc đúng một dãy.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi chi phí là "giá trị × số ô bị ảnh hưởng", hãy **đếm theo từng ô** thay vì theo từng thao tác; thứ tự thao tác thường trở nên không quan trọng.
- Mẫu chứng minh tham lam: tìm **cận dưới** cho mọi cách làm, rồi chỉ ra một cách làm cụ thể đạt đúng cận đó.
- Đừng quên ràng buộc vị trí thao tác (chỉ số ở giữa): nó loại bỏ đúng hai trường hợp biên.
- Nhân `v × (n − len)` bằng số 64 bit trong C#.

### Bài nâng cao gợi ý

- [2712. Minimum Cost to Make All Characters Equal](10-quy-hoach-dong.md#p2712): cũng là thao tác trên tiền tố/hậu tố với chi phí phụ thuộc vị trí.
- [2602. Minimum Operations to Make All Array Elements Equal](08-tim-kiem-nhi-phan.md#p2602): tổng chi phí đưa mọi phần tử về một giá trị, dùng sắp xếp và tổng tiền tố.
- [453. Minimum Moves to Equal Array Elements](05-toan-va-bit.md#p0453): đổi góc nhìn về thao tác để thấy đáp án chỉ phụ thuộc vào giá trị nhỏ nhất.
- [1551. Minimum Operations to Make Array Equal](05-toan-va-bit.md#p1551): đếm thao tác theo từng phần tử thay vì mô phỏng.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p4123"></a>4123. Minimum Cost to Delete Array

**Độ khó:** Khó · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-delete-array/) · [Lời giải 4 ngôn ngữ](../../hard/4123-minimum-cost-to-delete-array/)

### Bài toán hỏi gì

Mỗi lần xóa một đoạn liền (trong mảng hiện tại) dài ít nhất 2, trả phí bằng tổng phần tử đầu và phần tử cuối của đoạn; phần còn lại nối lại với nhau. Tìm tổng phí nhỏ nhất để xóa hết mảng, biết giá trị có thể âm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCost(nums: int[]) → int`

```text
nums = [2, -7, 3, -5]
→ -7

nums = [4, 0, -5, 2]
→ 1

nums = [7, -8, 1]
→ 8
```

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự xóa bằng đệ quy có ghi nhớ trên trạng thái mảng: số trạng thái mũ, chỉ dùng để kiểm tra mảng nhỏ. Một hướng khác là DP trên đoạn kiểu [312. Burst Balloons](10-quy-hoach-dong.md#p0312), O(n³), vẫn quá chậm với n = 10^5.
- **Đổi góc nhìn: ai phải trả tiền?** Mỗi lần xóa chỉ hai phần tử ở hai đầu đoạn bị tính phí; các phần tử ở giữa đi theo **miễn phí**. Vậy câu hỏi là: tập phần tử "trả tiền" nào là khả thi?
- **Cấu trúc lồng nhau:** khi xóa một nhóm, mọi phần tử nằm giữa hai đầu của nó trong mảng gốc mà không thuộc nhóm phải đã bị xóa trước đó, và nhóm của chúng phải nằm trọn bên trong. Các nhóm vì vậy không cắt chéo nhau, giống các cặp ngoặc đúng.
- **Hai đầu mảng luôn trả tiền:** phần tử đầu tiên và cuối cùng không thể nằm "bên trong" nhóm nào.
- **Mọi tập chẵn khác đều khả thi:** nếu chọn thêm một số chẵn phần tử bên trong để trả tiền, ghép chúng lồng nhau từ ngoài vào: `(p1, pk)`, `(p2, pk−1)`, ... Xóa cặp trong cùng trước (kèm các phần tử miễn phí giữa nó), lần lượt ra ngoài, cuối cùng là cặp `(0, n − 1)`.
- Bài toán còn lại rất đơn giản: chọn một tập con **có số phần tử chẵn** trong phần giữa với tổng nhỏ nhất.

### Kiến thức cần có trước

- Cấu trúc ngoặc lồng nhau: các khoảng không cắt chéo tạo thành cây ([20. Valid Parentheses](07-ngan-xep.md#p0020)).
- Tham lam theo dấu: muốn tổng nhỏ nhất thì lấy mọi số âm, rồi sửa tính chẵn lẻ.
- Số nguyên 64 bit cho tổng tới khoảng 10^14.

### Ý tưởng và sơ đồ

Với `[2, -7, 3, -5]`: hai đầu trả `2 + (-5) = -3`. Phần giữa có một số âm `-7` (lẻ), nên hoặc bỏ `-7` (thêm 0), hoặc lấy thêm `3` (thêm `-7 + 3 = -4`). Chọn `-4`, đáp án `-7`: xóa `[-7, 3]` trước rồi `[2, -5]`.

```mermaid
flowchart TD
    A["Mảng [2, -7, 3, -5]"] --> B["Hai đầu luôn trả: 2 + (-5) = -3"]
    A --> C["Phần giữa: [-7, 3]"]
    C --> D{"Số lượng số âm chẵn?"}
    D -- "Chẵn" --> E["Lấy hết số âm"]
    D -- "Lẻ (ở đây là 1)" --> F["Bỏ số âm gần 0 nhất: thêm 0<br/>hoặc thêm số không âm nhỏ nhất: thêm -4"]
    F --> G(["Chọn -4, tổng -7"])
```

Cách xóa ứng với tập trả tiền `{0, a, b, n − 1}` lồng nhau:

```mermaid
flowchart LR
    S1["Bước 1: xóa đoạn từ a tới b<br/>trả nums[a] + nums[b]<br/>phần giữa đi kèm miễn phí"] --> S2["Bước 2: xóa phần còn lại từ 0 tới n − 1<br/>trả nums[0] + nums[n − 1]"]
    S2 --> R(["Mảng rỗng"])
```

### Các bước giải

1. `total = nums[0] + nums[n − 1]`.
2. Duyệt phần giữa: cộng dồn các số âm, đếm số lượng, ghi nhớ số âm lớn nhất (gần 0 nhất) và số không âm nhỏ nhất.
3. Nếu số lượng số âm chẵn: cộng tổng các số âm.
4. Nếu lẻ: cộng `min(tổng âm − số âm lớn nhất, tổng âm + số không âm nhỏ nhất)` (lựa chọn thứ hai chỉ khi có số không âm).

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi chi phí chỉ tính cho "đầu mút", hãy hỏi **tập phần tử nào phải trả tiền** thay vì mô phỏng thứ tự thao tác.
- Các thao tác xóa đoạn liền tạo ra cấu trúc **lồng nhau không cắt chéo**; nhận ra điều này thường biến bài "Khó" thành bài tham lam.
- Mẫu "chọn tập con chẵn có tổng nhỏ nhất": lấy mọi số âm, nếu lẻ thì so sánh bỏ bớt một hoặc thêm một.
- Kiểm tra lời giải tham lam bằng một bộ vét cạn nhỏ trước khi tin vào nó.

### Bài nâng cao gợi ý

- [312. Burst Balloons](10-quy-hoach-dong.md#p0312): xóa phần tử với chi phí phụ thuộc hàng xóm, nhưng ở đó cần DP trên đoạn thật sự.
- [1246. Palindrome Removal](https://leetcode.com/problems/palindrome-removal/): xóa đoạn con nhiều lần, DP trên đoạn với cấu trúc lồng nhau.
- [20. Valid Parentheses](07-ngan-xep.md#p0020): nền tảng về cấu trúc ngoặc lồng nhau không cắt chéo.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)

---

## <a id="p4132"></a>4132. Valid Prefix Sum Rearrangement

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-prefix-sum-rearrangement/) · [Lời giải 4 ngôn ngữ](../../medium/4132-valid-prefix-sum-rearrangement/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương và một số `k`. Hãy sắp xếp lại mảng sao cho không có tổng tiền tố nào (tổng chạy từ đầu mảng) đúng bằng `k`. Trả về một cách sắp bất kỳ thỏa mãn, hoặc mảng rỗng nếu không có cách nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rearrangeArray(nums: int[], k: int) → int[]`

```text
nums = [3, 1, 4, 2], k = 5
→ [1, 2, 3, 4]

nums = [1, 2, 3], k = 6
→ []

nums = [5], k = 5
→ []
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị và kiểm tra tổng tiền tố. Có tới n! hoán vị, hoàn toàn vô vọng với n tới 10^5.
- **Quan sát then chốt:** mọi phần tử đều **dương**, nên tổng tiền tố **tăng ngặt**. Một dãy tăng ngặt đi qua giá trị `k` nhiều nhất một lần. Vậy trong bất kỳ thứ tự nào, chỉ có **tối đa một** "điểm chạm" `k`. Ta không cần tìm thứ tự hoàn hảo từ đầu: chỉ cần lấy một thứ tự dễ phân tích, rồi sửa đúng một chỗ hỏng.
- **Chọn thứ tự nào để sửa?** Sắp xếp tăng dần là lựa chọn tự nhiên: nếu tổng tiền tố chạm `k` tại vị trí `i`, thì mọi phần tử phía sau đều **lớn hơn hoặc bằng** `a[i]`. Nếu có phần tử lớn hơn hẳn, đổi nó vào vị trí `i` sẽ làm tổng "nhảy qua" `k` và từ đó luôn lớn hơn `k`. Nếu không có (cả đoạn cuối bằng nhau), ta phải nghĩ cách khác: dịch giá trị nhỏ nhất ra cuối để lệch "pha" của các bước nhảy.
- **Khi nào không thể?** Có hai trường hợp, và chỉ hai: tổng cả mảng bằng `k` (thứ tự nào cũng kết thúc ở `k`), hoặc mọi phần tử bằng nhau là `x` và `k` là bội của `x` nằm trong tầm (tổng chạy là `x, 2x, 3x, ...` bất kể thứ tự). Mọi trường hợp khác đều sửa được.

Đây là kiểu tư duy "xây một lời giải gần đúng, rồi vá lỗi duy nhất" rất hay gặp trong các bài **constructive** (xây dựng đáp án).

### Kiến thức cần có trước

- Tổng tiền tố và tính đơn điệu của nó khi các phần tử dương.
- Sắp xếp mảng, hoán đổi hai phần tử.
- Kiểu bài xây dựng đáp án bất kỳ (chỉ cần một đáp án hợp lệ), ví dụ [31. Next Permutation](02-hai-con-tro.md#p0031) khi phải nghĩ về thứ tự các phần tử.
- Tràn số: tổng có thể tới 10^14, cần kiểu 64-bit.

### Ý tưởng và sơ đồ

Cây quyết định sau khi sắp xếp tăng dần và tìm vị trí `i` đầu tiên mà tổng tiền tố bằng `k`:

```mermaid
flowchart TD
    A["Sắp xếp tăng dần,<br/>cộng dồn tổng tiền tố"] --> B{"Có tiền tố nào bằng k?"}
    B -- "Không" --> R1(["Trả về mảng đã sắp xếp"])
    B -- "Có, tại vị trí i" --> C{"i là vị trí cuối?"}
    C -- "Có: tổng = k" --> R0(["Trả về mảng rỗng"])
    C -- "Không" --> D{"a cuối khác a[i]?"}
    D -- "Có" --> R2(["Đổi a[i] với a cuối:<br/>tổng nhảy qua k"])
    D -- "Không" --> E{"a[0] bằng a[i]?"}
    E -- "Có: mọi phần tử bằng nhau" --> R0
    E -- "Không" --> R3(["Chuyển a[0] ra cuối mảng"])
```

Ví dụ nhánh khó nhất: `nums = [1, 3, 3, 3]`, `k = 4`. Sau khi sắp xếp, tiền tố là 1, **4**: chạm `k` tại `i = 1`, và phía sau toàn là 3, không có phần tử lớn hơn để đổi. Chuyển số 1 ra cuối:

```mermaid
flowchart LR
    S["Thứ tự 3, 3, 3, 1"] --> P1["tiền tố 3<br/>(nhỏ hơn 4)"]
    P1 --> P2["tiền tố 6<br/>(đã vượt 4)"]
    P2 --> P3["tiền tố 9"]
    P3 --> P4["tiền tố 10"]
    P4 --> OK(["Không tiền tố nào bằng 4"])
```

Vì sao luôn đúng? Gọi giá trị lặp lại là `v`. Sau khi bỏ `a[0]` ra cuối, các tiền tố trong đoạn `v` có dạng `k - a[0]`, `k - a[0] + v`, `k - a[0] + 2v`, ... Một số dạng này bằng `k` chỉ khi một bội của `v` bằng `a[0]`, điều không thể vì `0 < a[0] < v`. Tổng cuối cùng lớn hơn `k` vì `i` không phải vị trí cuối.

### Các bước giải

1. Sao chép và sắp xếp tăng dần mảng `a`.
2. Cộng dồn tổng tiền tố, dừng ở vị trí `i` đầu tiên có tổng bằng `k`. Nếu không có, trả về `a`.
3. Nếu `i` là vị trí cuối, trả về mảng rỗng.
4. Nếu phần tử cuối khác `a[i]`, đổi chỗ hai phần tử này và trả về `a`.
5. Nếu `a[0]` bằng `a[i]` (mọi phần tử bằng nhau), trả về mảng rỗng.
6. Ngược lại trả về `a[1..n-1]` nối thêm `a[0]` ở cuối.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; phần quét chỉ O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (cũng chính là kết quả trả về).

### Sau bài này bạn nên biết

- Phần tử **dương** biến tổng tiền tố thành dãy **tăng ngặt**: mỗi giá trị chỉ bị chạm tối đa một lần. Đây là chìa khóa của nhiều bài về tổng tiền tố và cửa sổ trượt.
- Với bài "trả về đáp án bất kỳ", hãy bắt đầu từ một thứ tự chuẩn (thường là sắp xếp) rồi sửa chỗ hỏng, thay vì tìm kiếm mù.
- Luôn tự hỏi "khi nào bài toán **không có** lời giải?" và chứng minh các trường hợp còn lại đều làm được; ở đây chỉ có hai trường hợp bất khả.
- Cẩn thận tràn số: tổng có thể tới 10^14, cần `long` trong C#; trong JavaScript số thực kép vẫn biểu diễn chính xác số nguyên tới 2^53.
- Một bẫy dễ mắc: chỉ thử "đổi với phần tử phía sau" mà quên trường hợp đoạn cuối toàn bằng nhau, ví dụ `[1, 3, 3, 3]` với `k = 4`.

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): Next Permutation, luyện tư duy sắp xếp lại mảng bằng vài thao tác đổi chỗ có chủ đích.
- [1054. Distant Barcodes](#p1054): cũng là bài xây dựng một cách sắp xếp lại thỏa ràng buộc, với lập luận khi nào thì làm được.
- [767. Reorganize String](#p0767): sắp xếp lại sao cho không có hai phần tử kề nhau giống nhau, và trả về rỗng khi bất khả.
- [2966. Divide Array Into Arrays With Max Difference](#p2966): sắp xếp trước rồi xây đáp án tham lam, kèm điều kiện bất khả.

### Bài liên quan (cùng tag)

- [1589. Maximum Sum Obtained of Any Permutation](18-mang-cong-don-va-cay-fenwick.md#p1589) (Array, Greedy, Prefix Sum, Sorting)
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838) (Array, Greedy, Prefix Sum, Sorting)
- [2171. Removing Minimum Number of Magic Beans](#p2171) (Array, Greedy, Prefix Sum, Sorting)
- [2234. Maximum Total Beauty of the Gardens](#p2234) (Array, Greedy, Prefix Sum, Sorting)
- [2271. Maximum White Tiles Covered by a Carpet](03-cua-so-truot.md#p2271) (Array, Greedy, Prefix Sum, Sorting)
- [2389. Longest Subsequence With Limited Sum](08-tim-kiem-nhi-phan.md#p2389) (Array, Greedy, Prefix Sum, Sorting)
