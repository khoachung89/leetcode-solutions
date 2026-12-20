# Chương 10. Quy hoạch động

Quy hoạch động (dynamic programming, DP) là kỹ thuật giải một bài toán lớn bằng cách chia nó thành các **bài toán con chồng lấn nhau**, giải mỗi bài toán con **đúng một lần** rồi ghi lại kết quả. Khác với chia để trị (các nhánh độc lập), ở DP cùng một câu hỏi nhỏ bị hỏi đi hỏi lại rất nhiều lần; ghi nhớ đáp án biến thời gian mũ thành thời gian đa thức.

Phần khó nhất của DP không phải là code mà là **định nghĩa trạng thái**: chọn đúng câu hỏi nhỏ sao cho câu hỏi lớn trả lời được từ vài câu hỏi nhỏ hơn.

## Kiến thức nền

- **Hai điều kiện để dùng DP:**
  - *Bài toán con chồng lấn:* đệ quy ngây thơ gọi lại cùng một tham số nhiều lần (ví dụ Fibonacci).
  - *Cấu trúc con tối ưu:* đáp án tốt nhất của bài lớn ghép được từ đáp án tốt nhất của các bài con.
- **Bốn thành phần của một lời giải DP:**
  1. *Trạng thái:* `dp[...]` nghĩa là gì, bằng lời, thật chính xác.
  2. *Công thức chuyển:* `dp` hiện tại tính từ những `dp` nào.
  3. *Điều kiện biên:* các trạng thái nhỏ nhất (chuỗi rỗng, ô đầu tiên, ...).
  4. *Thứ tự tính:* đảm bảo mọi giá trị cần dùng đã có sẵn.
- **Top-down và bottom-up:**
  - *Top-down (ghi nhớ, memoization):* viết đệ quy tự nhiên rồi lưu kết quả theo tham số. Dễ nghĩ, chỉ tính những trạng thái thật sự cần.
  - *Bottom-up (lập bảng):* điền bảng từ trạng thái nhỏ lên lớn bằng vòng lặp. Không lo tràn ngăn xếp đệ quy, dễ tối ưu bộ nhớ.
- **Cuộn mảng (rolling array):** nếu hàng `i` chỉ cần hàng `i - 1`, giữ một hoặc hai hàng là đủ; bộ nhớ O(m·n) còn O(n).
- **Kỹ thuật "nhìn bước cuối":** hỏi "bước/ký tự/phần tử cuối cùng của lời giải là gì?". Mỗi khả năng của bước cuối là một nhánh trong công thức chuyển.

## Các mẫu tư duy thường gặp

1. **DP tuyến tính (một chiều):** `dp[i]` phụ thuộc vài giá trị ngay trước nó. Ví dụ: leo cầu thang ([70. Climbing Stairs](#p0070)), giải mã chuỗi số ([91. Decode Ways](#p0091)), dãy con liên tiếp có tổng lớn nhất ([53. Maximum Subarray](#p0053)). Thường thu gọn được về O(1) bộ nhớ.
2. **DP trên lưới:** `dp[r][c]` lấy từ ô trên và ô trái. Ví dụ: đếm đường đi ([62. Unique Paths](#p0062), [63. Unique Paths II](#p0063)), đường đi chi phí nhỏ nhất ([64. Minimum Path Sum](#p0064)).
3. **DP trên hai chuỗi (tiền tố/hậu tố):** `dp[i][j]` là đáp án cho `i` ký tự đầu của chuỗi thứ nhất và `j` ký tự đầu của chuỗi thứ hai. Ví dụ: khoảng cách sửa ([72. Edit Distance](#p0072)), chuỗi xen kẽ ([97. Interleaving String](#p0097)), khớp mẫu ([10. Regular Expression Matching](#p0010), [44. Wildcard Matching](#p0044)).
4. **DP trên đoạn / khoảng:** trạng thái là một đoạn con, tính theo độ dài tăng dần, thử mọi điểm cắt. Ví dụ: chuỗi xáo trộn ([87. Scramble String](#p0087)).
5. **DP đếm cấu trúc (tổ hợp):** chọn "gốc" hoặc "phần tử đầu", nhân số cách của các phần độc lập rồi cộng lại. Ví dụ: số cây nhị phân tìm kiếm ([96. Unique Binary Search Trees](#p0096)), số Catalan.

```mermaid
flowchart TD
    P["Bài toán: đếm số cách / tìm min-max /<br/>hỏi có làm được không"] --> Q0{"Đệ quy ngây thơ có<br/>gọi lại cùng tham số?"}
    Q0 -- "Không" --> OT["Có thể là quay lui,<br/>tham lam hoặc chia để trị"]
    Q0 -- "Có" --> Q1{"Dữ liệu vào là gì?"}
    Q1 -- "Một dãy / một số n" --> L["DP tuyến tính dp[i]<br/>nhìn 1-2 bước cuối"]
    Q1 -- "Lưới, chỉ đi phải/xuống" --> G["DP trên lưới dp[r][c]<br/>từ ô trên + ô trái"]
    Q1 -- "Hai chuỗi" --> S["DP tiền tố dp[i][j]<br/>xét ký tự cuối của mỗi chuỗi"]
    Q1 -- "Một đoạn bị cắt đôi đệ quy" --> I["DP trên đoạn<br/>theo độ dài tăng dần, thử mọi điểm cắt"]
    Q1 -- "Đếm cấu trúc (cây, cách chia)" --> C["Chọn gốc / phần đầu,<br/>nhân số cách các phần độc lập"]
    L --> R["Chỉ cần vài giá trị trước?<br/>Thu gọn về biến cuộn"]
    G --> R
    S --> R
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 10 | [Regular Expression Matching](#p0010) | Khó | Bottom-up DP over suffixes of the string and the pattern |
| 44 | [Wildcard Matching](#p0044) | Khó | Greedy two pointers, backtracking only to the most recent '*' |
| 53 | [Maximum Subarray](#p0053) | Trung bình | Kadane's algorithm: best sum of a run ending at each index |
| 62 | [Unique Paths](#p0062) | Trung bình | Grid DP with a single rolling row: paths = from above + from the left |
| 63 | [Unique Paths II](#p0063) | Trung bình | Grid DP over one rolling row; blocked cells reset to zero |
| 64 | [Minimum Path Sum](#p0064) | Trung bình | Grid DP over one rolling row: min of top and left plus the cell |
| 70 | [Climbing Stairs](#p0070) | Dễ | Fibonacci recurrence with two rolling variables |
| 72 | [Edit Distance](#p0072) | Trung bình | Levenshtein DP over prefixes, one rolling row |
| 87 | [Scramble String](#p0087) | Khó | Interval DP over (length, start in s1, start in s2), trying every split kept or swapped |
| 91 | [Decode Ways](#p0091) | Trung bình | Fibonacci-style DP over one- and two-digit endings |
| 96 | [Unique Binary Search Trees](#p0096) | Trung bình | Catalan-number DP: sum over the root of left count times right count |
| 97 | [Interleaving String](#p0097) | Trung bình | 2D prefix DP (rolled into one row): last char of s3 comes from s1 or s2 |
| 115 | [Distinct Subsequences](#p0115) | Khó | Prefix-count DP on a 1D array, updated right to left |
| 118 | [Pascal's Triangle](#p0118) | Dễ | Build each row from the previous one |
| 119 | [Pascal's Triangle II](#p0119) | Dễ | One array updated in place from right to left |
| 120 | [Triangle](#p0120) | Trung bình | Bottom-up DP from the last row, one row of memory |
| 121 | [Best Time to Buy and Sell Stock](#p0121) | Dễ | One pass tracking the running minimum price |
| 123 | [Best Time to Buy and Sell Stock III](#p0123) | Khó | State-machine DP with four running balances |
| 132 | [Palindrome Partitioning II](#p0132) | Khó | Prefix DP on minimum cuts, palindromes found by expanding around centers |
| 139 | [Word Break](#p0139) | Trung bình | Prefix DP over end positions, trying each word length |
| 140 | [Word Break II](#p0140) | Khó | Backtracking with memoization on the suffix start index |
| 152 | [Maximum Product Subarray](#p0152) | Trung bình | DP tracking both the largest and smallest product ending here |
| 174 | [Dungeon Game](#p0174) | Khó | Backward DP from the goal, one row of state |
| 188 | [Best Time to Buy and Sell Stock IV](#p0188) | Khó | State-machine DP with k buy/sell pairs |
| 198 | [House Robber](#p0198) | Trung bình | Bottom-up DP keeping only the last two best totals |
| 213 | [House Robber II](#p0213) | Trung bình | Linear house-robber DP run twice, excluding the first or the last house |
| 221 | [Maximal Square](#p0221) | Trung bình | Bottom-up DP on the square ending at each cell, one rolling row |
| 241 | [Different Ways to Add Parentheses](#p0241) | Trung bình | Divide at each operator as the last one applied, memoised on token ranges |
| 264 | [Ugly Number II](#p0264) | Trung bình | DP with three pointers merging the x2, x3, x5 sequences |
| 279 | [Perfect Squares](#p0279) | Trung bình | Bottom-up DP (complete knapsack over square numbers) |
| 300 | [Longest Increasing Subsequence](#p0300) | Trung bình | Patience sorting: smallest tails plus binary search |
| 309 | [Best Time to Buy and Sell Stock with Cooldown](#p0309) | Trung bình | State-machine DP (hold, sold, rest) |
| 312 | [Burst Balloons](#p0312) | Khó | Interval DP choosing the last balloon burst in each interval |
| 322 | [Coin Change](#p0322) | Trung bình | Bottom-up DP over amounts (unbounded knapsack) |
| 354 | [Russian Doll Envelopes](#p0354) | Khó | Sort by width asc / height desc, then LIS on heights with binary search |
| 368 | [Largest Divisible Subset](#p0368) | Trung bình | Sort + LIS-style DP with parent pointers |
| 375 | [Guess Number Higher or Lower II](#p0375) | Trung bình | Interval DP with minimax |
| 377 | [Combination Sum IV](#p0377) | Trung bình | Bottom-up DP over the target, counting ordered sequences |
| 403 | [Frog Jump](#p0403) | Khó | DP over (stone, last jump) with hash sets |
| 413 | [Arithmetic Slices](#p0413) | Trung bình | DP on slices ending at each index |
| 416 | [Partition Equal Subset Sum](#p0416) | Trung bình | 0/1 knapsack subset-sum DP on one array |
| 446 | [Arithmetic Slices II - Subsequence](#p0446) | Khó | DP over (end index, difference) with hash maps |
| 464 | [Can I Win](#p0464) | Trung bình | Minimax over a bitmask of used numbers with memoization |
| 467 | [Unique Substrings in Wraparound String](#p0467) | Trung bình | Longest consecutive run ending at each letter |
| 474 | [Ones and Zeroes](#p0474) | Trung bình | 0/1 knapsack with two capacities |
| 486 | [Predict the Winner](#p0486) | Trung bình | Interval DP on score difference |
| 494 | [Target Sum](#p0494) | Trung bình | Reduce to subset sum, 0/1 knapsack count |
| 514 | [Freedom Trail](#p0514) | Khó | DP over key letters and ring positions of each letter |
| 516 | [Longest Palindromic Subsequence](#p0516) | Trung bình | Interval DP with a rolling row |
| 518 | [Coin Change II](#p0518) | Trung bình | Unbounded knapsack counting, coins in the outer loop |
| 546 | [Remove Boxes](#p0546) | Khó | Interval DP with an extra 'glued boxes' dimension (memoized) |
| 552 | [Student Attendance Record II](#p0552) | Khó | Bottom-up DP over (absences, trailing lates) states |
| 576 | [Out of Boundary Paths](#p0576) | Trung bình | DP over moves: count ways per cell, layer by layer |
| 583 | [Delete Operation for Two Strings](#p0583) | Trung bình | Longest common subsequence DP (one row) |
| 600 | [Non-negative Integers without Consecutive Ones](#p0600) | Khó | Digit DP on bits with Fibonacci counts |
| 629 | [K Inverse Pairs Array](#p0629) | Khó | DP over inserting the largest number, with a sliding-window sum |
| 638 | [Shopping Offers](#p0638) | Trung bình | DFS with memoization over remaining needs |
| 639 | [Decode Ways II](#p0639) | Khó | Linear DP with per-character and per-pair counts |
| 646 | [Maximum Length of Pair Chain](#p0646) | Trung bình | Greedy by earliest right end (interval scheduling) |
| 647 | [Palindromic Substrings](#p0647) | Trung bình | Expand around every center |
| 650 | [2 Keys Keyboard](#p0650) | Trung bình | Sum of prime factors |
| 664 | [Strange Printer](#p0664) | Khó | Interval DP: the last letter joins the turn of an earlier equal letter |
| 673 | [Number of Longest Increasing Subsequence](#p0673) | Trung bình | O(n^2) DP keeping both the best length and its count for each end index |
| 688 | [Knight Probability in Chessboard](#p0688) | Trung bình | Probability DP over moves, one board layer per step |
| 691 | [Stickers to Spell Word](#p0691) | Khó | Bitmask DP over covered target positions |
| 712 | [Minimum ASCII Delete Sum for Two Strings](#p0712) | Trung bình | LCS-style 2D DP on prefixes, kept in one row |
| 714 | [Best Time to Buy and Sell Stock with Transaction Fee](#p0714) | Trung bình | Two-state DP (cash / hold) in O(1) space |
| 730 | [Count Different Palindromic Subsequences](#p0730) | Khó | Interval DP over distinct palindromes |
| 740 | [Delete and Earn](#p0740) | Trung bình | Value buckets plus House Robber DP |
| 741 | [Cherry Pickup](#p0741) | Khó | DP on two simultaneous walkers by step count |
| 746 | [Min Cost Climbing Stairs](#p0746) | Dễ | Bottom-up DP with two rolling values |
| 764 | [Largest Plus Sign](#p0764) | Trung bình | Four-direction DP of consecutive ones arm lengths |
| 790 | [Domino and Tromino Tiling](#p0790) | Trung bình | Linear DP with the recurrence f(n) = 2 f(n-1) + f(n-3) |
| 799 | [Champagne Tower](#p0799) | Trung bình | Row-by-row simulation of the overflow (Pascal-triangle DP) |
| 801 | [Minimum Swaps To Make Sequences Increasing](#p0801) | Khó | DP with two states per index: keep or swap |
| 808 | [Soup Servings](#p0808) | Trung bình | Probability DP in 25 ml units with a large-n cutoff |
| 813 | [Largest Sum of Averages](#p0813) | Trung bình | Interval-partition DP over suffixes with prefix sums |
| 818 | [Race Car](#p0818) | Khó | Bottom-up DP over distance: overshoot to 2^n - 1 or stop at 2^(n-1) - 1 and back up |
| 823 | [Binary Trees With Factors](#p0823) | Trung bình | DP over sorted values: trees(root) = 1 + sum trees(a) * trees(root / a) |
| 828 | [Count Unique Characters of All Substrings of a Given String](#p0828) | Khó | Contribution counting with previous and next occurrence |
| 837 | [New 21 Game](#p0837) | Trung bình | Probability DP with a sliding window sum |
| 873 | [Length of Longest Fibonacci Subsequence](#p0873) | Trung bình | DP on the last two elements with a value index |
| 877 | [Stone Game](#p0877) | Trung bình | Interval DP on score difference |
| 879 | [Profitable Schemes](#p0879) | Khó | 0/1 knapsack DP with capped profit |
| 887 | [Super Egg Drop](#p0887) | Khó | Reverse DP: floors coverable with m moves and j eggs |
| 903 | [Valid Permutations for DI Sequence](#p0903) | Khó | DP over the rank of the last element with prefix sums |
| 913 | [Cat and Mouse](#p0913) | Khó | Retrograde BFS over (mouse, cat, turn) states |
| 918 | [Maximum Sum Circular Subarray](#p0918) | Trung bình | Kadane for max and min, wrap = total - min |
| 920 | [Number of Music Playlists](#p0920) | Khó | DP over length and distinct songs used |
| 926 | [Flip String to Monotone Increasing](#p0926) | Trung bình | One-pass DP with count of ones |
| 931 | [Minimum Falling Path Sum](#p0931) | Trung bình | Row-by-row DP over the three cells above |
| 935 | [Knight Dialer](#p0935) | Trung bình | DP over the last digit, one layer per length |
| 940 | [Distinct Subsequences II](#p0940) | Khó | DP counting distinct subsequences by last letter |
| 943 | [Find the Shortest Superstring](#p0943) | Khó | Bitmask DP over (used words, last word) maximizing overlap |
| 956 | [Tallest Billboard](#p0956) | Khó | DP over height difference (0-1 knapsack) |
| 960 | [Delete Columns to Make Sorted III](#p0960) | Khó | Longest increasing subsequence over columns |
| 975 | [Odd Even Jump](#p0975) | Khó | Next-jump targets via sorted indices and a monotonic stack, then DP from the right |
| 983 | [Minimum Cost For Tickets](#p0983) | Trung bình | Bottom-up DP over calendar days, last pass ending today |
| 1000 | [Minimum Cost to Merge Stones](#p1000) | Khó | Interval DP with splits stepping by k - 1 and prefix sums |
| 1014 | [Best Sightseeing Pair](#p1014) | Trung bình | One pass keeping the best values[i] + i seen so far |
| 1027 | [Longest Arithmetic Subsequence](#p1027) | Trung bình | DP over (end index, difference) with a hash map per index |
| 1035 | [Uncrossed Lines](#p1035) | Trung bình | Longest common subsequence DP (one row) |
| 1039 | [Minimum Score Triangulation of Polygon](#p1039) | Trung bình | Interval DP over the triangle on edge (i, j) |
| 1043 | [Partition Array for Maximum Sum](#p1043) | Trung bình | Prefix DP over the length of the last block |
| 1048 | [Longest String Chain](#p1048) | Trung bình | Sort by length, DP over words with a hash map of predecessors |
| 1049 | [Last Stone Weight II](#p1049) | Trung bình | 0/1 knapsack subset-sum up to half the total |
| 1092 | [Shortest Common Supersequence](#p1092) | Khó | LCS table and reconstruction |
| 1105 | [Filling Bookcase Shelves](#p1105) | Trung bình | Prefix DP: try every group of books for the last shelf |
| 1125 | [Smallest Sufficient Team](#p1125) | Khó | Bitmask DP over covered skill sets with parent pointers |
| 1137 | [N-th Tribonacci Number](#p1137) | Dễ | Iterative DP with three rolling variables |
| 1139 | [Largest 1-Bordered Square](#p1139) | Trung bình | Prefix runs of 1s (left and up) per cell |
| 1140 | [Stone Game II](#p1140) | Trung bình | Minimax DP over (start index, M) with suffix sums |
| 1143 | [Longest Common Subsequence](#p1143) | Trung bình | 2D prefix DP compressed to one row |
| 1155 | [Number of Dice Rolls With Target Sum](#p1155) | Trung bình | DP over sums, one die at a time, with a sliding window sum |
| 1186 | [Maximum Subarray Sum with One Deletion](#p1186) | Trung bình | Two-state Kadane DP (kept / one deleted) |
| 1187 | [Make Array Strictly Increasing](#p1187) | Khó | DP over last value with binary search in sorted arr2 |
| 1191 | [K-Concatenation Maximum Sum](#p1191) | Trung bình | Kadane on two copies plus (k - 2) times a positive total |
| 1218 | [Longest Arithmetic Subsequence of Given Difference](#p1218) | Trung bình | DP keyed by value in a hash map |
| 1220 | [Count Vowels Permutation](#p1220) | Khó | DP over the last letter (5 rolling counters) |
| 1223 | [Dice Roll Simulation](#p1223) | Khó | DP over (last face, current run length) |
| 1235 | [Maximum Profit in Job Scheduling](#p1235) | Khó | DP over jobs sorted by end time with binary search |
| 1262 | [Greatest Sum Divisible by Three](#p1262) | Trung bình | DP over the remainder mod 3 |
| 1269 | [Number of Ways to Stay in the Same Place After Some Steps](#p1269) | Khó | Position DP over steps, width capped at steps / 2 + 1 |
| 1277 | [Count Square Submatrices with All Ones](#p1277) | Trung bình | Largest-square DP; each cell's value counts the squares ending there |
| 1278 | [Palindrome Partitioning III](#p1278) | Khó | Interval cost table plus partition DP over (parts, prefix) |
| 1289 | [Minimum Falling Path Sum II](#p1289) | Khó | Row-by-row DP keeping the two smallest sums |
| 1301 | [Number of Paths with Max Score](#p1301) | Khó | Grid DP storing (best score, count of best paths) |
| 1312 | [Minimum Insertion Steps to Make a String Palindrome](#p1312) | Khó | Interval DP on s[i..j] with a 1D rolling array |
| 1320 | [Minimum Distance to Type a Word Using Two Fingers](#p1320) | Khó | DP over the idle finger's position |
| 1335 | [Minimum Difficulty of a Job Schedule](#p1335) | Khó | Partition DP over days with a running max |
| 1340 | [Jump Game V](#p1340) | Khó | DP over indices sorted by height |
| 1349 | [Maximum Students Taking Exam](#p1349) | Khó | Row-by-row bitmask DP |
| 1387 | [Sort Integers by The Power Value](#p1387) | Trung bình | Memoized Collatz steps and custom sort |
| 1388 | [Pizza With 3n Slices](#p1388) | Khó | Circular DP choosing non-adjacent slices |
| 1397 | [Find All Good Strings](#p1397) | Khó | Digit DP with a KMP automaton |
| 1406 | [Stone Game III](#p1406) | Khó | Suffix DP on score difference (minimax) |
| 1416 | [Restore The Array](#p1416) | Khó | Suffix DP trying every next number of at most len(k) digits |
| 1420 | [Build Array Where You Can Find The Maximum Exactly K Comparisons](#p1420) | Khó | DP over (length, current max, cost) with a running prefix sum over smaller maxima |
| 1425 | [Constrained Subsequence Sum](#p1425) | Khó | DP with a monotonic deque giving the best dp value in the last k positions |
| 1434 | [Number of Ways to Wear Different Hats to Each Other](#p1434) | Khó | Bitmask DP over people, iterating over hats |
| 1444 | [Number of Ways of Cutting a Pizza](#p1444) | Khó | DP over remaining bottom-right piece with suffix apple counts |
| 1449 | [Form Largest Integer With Digits That Add up to Target](#p1449) | Khó | Complete knapsack for max digit count, then greedy rebuild |
| 1458 | [Max Dot Product of Two Subsequences](#p1458) | Khó | LCS-style 2D DP with rolling rows |
| 1463 | [Cherry Pickup II](#p1463) | Khó | Row-by-row DP over both robots' columns |
| 1473 | [Paint House III](#p1473) | Khó | DP over (house, colour, neighbourhoods) with best/second-best |
| 1477 | [Find Two Non-overlapping Sub-arrays Each With Target Sum](#p1477) | Trung bình | Sliding window with best-length-so-far prefix array |
| 1478 | [Allocate Mailboxes](#p1478) | Khó | Interval DP with median cost per group |
| 1494 | [Parallel Courses II](#p1494) | Khó | Bitmask DP over finished courses, taking all ready courses or a k-subset of them |
| 1510 | [Stone Game IV](#p1510) | Khó | Win/lose DP over pile sizes |
| 1542 | [Find Longest Awesome Substring](#p1542) | Khó | Prefix parity bitmask with earliest-index table |
| 1547 | [Minimum Cost to Cut a Stick](#p1547) | Khó | Interval DP over sorted cut positions |
| 1553 | [Minimum Number of Days to Eat N Oranges](#p1553) | Khó | Memoized recursion on n/2 and n/3 only |
| 1563 | [Stone Game V](#p1563) | Khó | Interval DP with prefix maxima and a moving balance point, O(n^2) |
| 1567 | [Maximum Length of Subarray With Positive Product](#p1567) | Trung bình | DP on positive and negative run lengths |
| 1575 | [Count All Possible Routes](#p1575) | Khó | DP over (city, fuel left) |
| 1594 | [Maximum Non Negative Product in a Matrix](#p1594) | Trung bình | Grid DP tracking max and min products |
| 1595 | [Minimum Cost to Connect Two Groups of Points](#p1595) | Khó | Bitmask DP over the smaller group |
| 1626 | [Best Team With No Conflicts](#p1626) | Trung bình | Sort by age, then max-sum non-decreasing subsequence DP |
| 1639 | [Number of Ways to Form a Target String Given a Dictionary](#p1639) | Khó | Column letter counts + 1D knapsack-style DP |
| 1643 | [Kth Smallest Instructions](#p1643) | Khó | Build the answer letter by letter, counting paths with binomials |
| 1655 | [Distribute Repeating Integers](#p1655) | Khó | Bitmask DP over customers with submask enumeration |
| 1659 | [Maximize Grid Happiness](#p1659) | Khó | Cell-by-cell DP with a base-3 profile of the last n cells |
| 1671 | [Minimum Number of Removals to Make Mountain Array](#p1671) | Khó | LIS from both sides with binary search, best peak |
| 1681 | [Minimum Incompatibility](#p1681) | Khó | Bitmask DP over groups with precomputed valid subsets |
| 1687 | [Delivering Boxes from Storage to Ports](#p1687) | Khó | DP with a monotonic deque over a sliding window |
| 1690 | [Stone Game VII](#p1690) | Trung bình | Interval DP on the score difference with prefix sums |
| 1691 | [Maximum Height by Stacking Cuboids](#p1691) | Khó | Sort each cuboid and the list, then LIS-style DP |
| 1745 | [Palindrome Partitioning IV](#p1745) | Khó | Palindrome DP table, then try both cut points |
| 1751 | [Maximum Number of Events That Can Be Attended II](#p1751) | Khó | Sort by start, DP over (event, count) with binary search for the next event |
| 1755 | [Closest Subsequence Sum](#p1755) | Khó | Meet in the middle: subset sums of two halves plus binary search |
| 1770 | [Maximum Score from Performing Multiplication Operations](#p1770) | Khó | Bottom-up DP on (operation, taken from left) |
| 1771 | [Maximize Palindrome Length From Subsequences](#p1771) | Khó | Longest palindromic subsequence DP on word1 + word2 with a crossing check |
| 1787 | [Make the XOR of All Segments Equal to Zero](#p1787) | Khó | DP over XOR values per residue group |
| 1799 | [Maximize Score After N Operations](#p1799) | Khó | Bitmask DP over used elements |
| 1815 | [Maximum Number of Groups Getting Fresh Donuts](#p1815) | Khó | Remainder counts, greedy pairing, memoized search |
| 1824 | [Minimum Sideway Jumps](#p1824) | Trung bình | Rolling DP over three lanes |
| 1866 | [Number of Ways to Rearrange Sticks With K Sticks Visible](#p1866) | Khó | DP placing the shortest stick last (Stirling numbers of the first kind) |
| 1871 | [Jump Game VII](#p1871) | Trung bình | Reachability DP with a sliding-window count |
| 1872 | [Stone Game VIII](#p1872) | Khó | Minimax DP over prefix sums, suffix maximum |
| 1879 | [Minimum XOR Sum of Two Arrays](#p1879) | Khó | Bitmask DP over the used elements of the second array |
| 1883 | [Minimum Skips to Arrive at Meeting On Time](#p1883) | Khó | DP on (roads done, skips used) with integer-scaled time |
| 1900 | [The Earliest and Latest Rounds Where Players Compete](#p1900) | Khó | Memoized DP on (players left, two positions), enumerating match outcomes |
| 1911 | [Maximum Alternating Subsequence Sum](#p1911) | Trung bình | Two-state DP on the sign of the next pick |
| 1928 | [Minimum Cost to Reach Destination in Time](#p1928) | Khó | DP over (time, city), relaxing every edge at each time |
| 1931 | [Painting a Grid With Three Different Colors](#p1931) | Khó | Column-by-column DP over valid column colourings |
| 1937 | [Maximum Number of Points with Cost](#p1937) | Trung bình | Row DP with left-to-right and right-to-left running maxima |
| 1947 | [Maximum Compatibility Score Sum](#p1947) | Trung bình | Bitmask DP over the set of mentors already assigned |
| 1955 | [Count Number of Special Subsequences](#p1955) | Khó | State DP over the last phase (0s, 1s, 2s) |
| 1959 | [Minimum Total Space Wasted With K Resizing Operations](#p1959) | Trung bình | Partition DP into at most k + 1 blocks |
| 1981 | [Minimize the Difference Between Target and Chosen Elements](#p1981) | Trung bình | Reachable-sum DP capped at target plus the smallest sum above it |
| 1997 | [First Day Where You Have Been in All the Rooms](#p1997) | Trung bình | DP on first-arrival day with prefix reset |
| 2008 | [Maximum Earnings From Taxi](#p2008) | Trung bình | DP over positions with rides grouped by end point |
| 2088 | [Count Fertile Pyramids in a Land](#p2088) | Khó | DP on apex height from the three cells below, run twice |
| 2140 | [Solving Questions With Brainpower](#p2140) | Trung bình | Backward DP: skip or solve and jump ahead |
| 2167 | [Minimum Time to Remove All Cars Containing Illegal Goods](#p2167) | Khó | Prefix DP plus right-end suffix in one pass |
| 2188 | [Minimum Time to Finish the Race](#p2188) | Khó | Precompute short no-change stints, then 1D DP over laps |
| 2209 | [Minimum White Tiles After Covering With Carpets](#p2209) | Khó | DP over prefix length and carpets used |
| 2218 | [Maximum Value of K Coins From Piles](#p2218) | Khó | Group knapsack DP over piles with prefix sums |
| 2222 | [Number of Ways to Select Buildings](#p2222) | Trung bình | Counting subsequences by extending shorter patterns |
| 2262 | [Total Appeal of A String](#p2262) | Khó | Contribution counting with the last index of each letter |
| 2266 | [Count Number of Texts](#p2266) | Trung bình | Linear DP over the last letter's press count |
| 2267 | [Check if There Is a Valid Parentheses String Path](#p2267) | Khó | Grid DP over reachable bracket balances |
| 2272 | [Substring With Largest Variance](#p2272) | Khó | Kadane per letter pair with a must-contain flag |
| 2304 | [Minimum Path Cost in a Grid](#p2304) | Trung bình | Row-by-row DP over the previous row's columns |
| 2311 | [Longest Binary Subsequence Less Than or Equal to K](#p2311) | Trung bình | Greedy from the right: keep every 0, keep a 1 while it fits |
| 2312 | [Selling Pieces of Wood](#p2312) | Khó | 2D interval DP over every cut |
| 2318 | [Number of Distinct Roll Sequences](#p2318) | Khó | DP over the last two rolls |
| 2320 | [Count Number of Ways to Place Houses](#p2320) | Trung bình | Fibonacci DP for one side, then square |
| 2321 | [Maximum Score Of Spliced Array](#p2321) | Khó | Kadane on the difference array |
| 2327 | [Number of People Aware of a Secret](#p2327) | Trung bình | DP on new learners per day with a sliding sharer count |
| 2328 | [Number of Increasing Paths in a Grid](#p2328) | Khó | DP over cells sorted by value (topological order) |
| 2369 | [Check if There is a Valid Partition For The Array](#p2369) | Trung bình | Prefix DP over the last block of length 2 or 3 |
| 2370 | [Longest Ideal Subsequence](#p2370) | Trung bình | DP indexed by the last letter (26 states) |
| 2376 | [Count Special Integers](#p2376) | Khó | Digit counting with permutations of unused digits |
| 2380 | [Time Needed to Rearrange a Binary String](#p2380) | Trung bình | One-pass DP on each '1''s arrival time |

---

## <a id="p0010"></a>10. Regular Expression Matching

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/regular-expression-matching/) · [Lời giải 4 ngôn ngữ](../../hard/0010-regular-expression-matching/)

### Bài toán hỏi gì

Kiểm tra một mẫu có khớp với **toàn bộ** một chuỗi hay không. Trong mẫu, `.` khớp với đúng một ký tự bất kỳ, còn `*` nghĩa là "ký tự đứng ngay trước nó lặp lại 0 lần hoặc nhiều lần".

### Cách nghĩ

- **Cái khó:** `*` không đứng một mình mà gắn với ký tự trước nó. Nên đơn vị của mẫu là **cặp `x*`**, không phải từng ký tự. Một cặp `x*` có thể "ăn" 0, 1, 2, ... ký tự `x` của chuỗi, và ta không biết trước bao nhiêu là đúng.
- **Đệ quy tự nhiên từ đầu hai chuỗi:** gọi `first` là "ký tự đầu của `s` tồn tại và khớp ký tự đầu của `p`" (bằng nhau hoặc `p` là `.`).
  - Nếu ký tự thứ hai của `p` **không** phải `*`: cần `first` và phần còn lại của `s` khớp phần còn lại của `p`.
  - Nếu **là** `*`: hai lựa chọn.
    - Dùng `x*` **0 lần**: bỏ hai ký tự đầu của `p`, giữ nguyên `s`.
    - Dùng **thêm một lần**: nếu `first` đúng, bỏ một ký tự của `s` và **giữ nguyên** `p` (cặp `x*` vẫn dùng tiếp được).
- Mẹo "giữ nguyên `p`" thay cho vòng lặp "ăn k ký tự" là điểm sáng của lời giải: biến một lựa chọn có nhiều nhánh thành hai nhánh đơn giản.
- **Vì sao cần DP:** đệ quy trên chỉ hỏi về một **hậu tố** của `s` và một **hậu tố** của `p`, tức cặp chỉ số `(i, j)`. Có `(m+1)·(n+1)` câu hỏi khác nhau, nhưng đệ quy ngây thơ có thể hỏi lại chúng theo số mũ lần (ví dụ `s = "aaaa…b"`, `p = "a*a*a*…c"`). Lưu đáp án vào bảng `dp[i][j]` là xong.
- Điền bảng **từ cuối lên đầu** vì `dp[i][j]` cần `dp[i+1][…]` và `dp[…][j+1]`, `dp[…][j+2]`.

### Kiến thức cần có trước

- DP trên hai chuỗi ([72. Edit Distance](#p0072)); ở đây dùng hậu tố thay vì tiền tố, ý tưởng như nhau.
- Đệ quy và ghi nhớ (memoization).
- Khớp chuỗi thông thường, khái niệm hậu tố `s[i:]`.

### Ý tưởng và sơ đồ

Quyết định tại trạng thái `(i, j)`:

```mermaid
flowchart TD
    S["dp[i][j]: s[i:] khớp p[j:]?"] --> F["first = i < m và<br/>p[j] là '.' hoặc bằng s[i]"]
    F --> Q{"p[j+1] là '*'?"}
    Q -- "Không" --> A["dp[i][j] = first và dp[i+1][j+1]"]
    Q -- "Có" --> B["Bỏ qua cặp x*:<br/>dp[i][j+2]"]
    Q -- "Có" --> C["Dùng x* thêm một lần:<br/>first và dp[i+1][j]"]
    B --> OR["dp[i][j] = B hoặc C"]
    C --> OR
```

Lần theo `s = "aab"`, `p = "c*a*b"`: cặp `c*` phải dùng 0 lần, cặp `a*` dùng 2 lần.

```mermaid
flowchart LR
    T0["(s='aab', p='c*a*b')<br/>'c' ≠ 'a' → bỏ c*"] --> T1["('aab', 'a*b')<br/>dùng a* một lần"]
    T1 --> T2["('ab', 'a*b')<br/>dùng a* thêm lần nữa"]
    T2 --> T3["('b', 'a*b')<br/>'a' ≠ 'b' → bỏ a*"]
    T3 --> T4["('b', 'b')<br/>khớp ký tự"]
    T4 --> T5(["('', '') → đúng"])
```

Hàng `i = m` (phần còn lại của `s` rỗng) rất quan trọng: mẫu như `"a*b*"` vẫn khớp chuỗi rỗng bằng cách bỏ qua mọi cặp `x*`.

### Các bước giải

1. Tạo bảng `(m+1) x (n+1)` toàn `false`; `dp[m][n] = true` (rỗng khớp rỗng).
2. Với `i` từ `m` về 0, `j` từ `n - 1` về 0: tính `first`, rồi áp dụng một trong hai công thức tùy `p[j+1]` có là `*` hay không.
3. Trả về `dp[0][0]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô O(1).
- **Bộ nhớ:** O(m·n) cho bảng (có thể thu gọn còn hai hàng).

### Sau bài này bạn nên biết

- Khi một ký hiệu cho phép "lặp tùy ý", hãy mô hình hóa nó bằng hai nhánh: **dừng** (bỏ ký hiệu) hoặc **dùng thêm một lần rồi ở lại** trạng thái cũ. Mẹo này xuất hiện lại trong bài túi vô hạn (unbounded knapsack) và [44. Wildcard Matching](#p0044).
- Đơn vị xử lý của mẫu là cặp `x*`; luôn nhìn trước một ký tự (`p[j+1]`).
- Đừng quên các trường hợp chuỗi rỗng: hàng `i = m` của bảng phải được tính, không được bỏ qua.
- Đệ quy có ghi nhớ và bảng từ dưới lên là cùng một thuật toán; chọn cách nào dễ viết đúng hơn với bạn.

### Bài nâng cao gợi ý

- [44. Wildcard Matching](#p0044): khớp mẫu với `?` và `*` độc lập; có thể dùng cùng khung DP, hoặc tham lam với O(1) bộ nhớ.
- [72. Edit Distance](#p0072): DP hai chuỗi kinh điển, giúp quen với việc đọc các ô láng giềng.
- [115. Distinct Subsequences](#p0115): đếm số cách khớp thay vì chỉ hỏi có khớp không.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](#p0044) (Dynamic Programming, Recursion, String)
- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Recursion, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0044"></a>44. Wildcard Matching

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Greedy, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/wildcard-matching/) · [Lời giải 4 ngôn ngữ](../../hard/0044-wildcard-matching/)

### Bài toán hỏi gì

Kiểm tra một mẫu có khớp với **toàn bộ** một chuỗi không. Trong mẫu, `?` khớp đúng một ký tự bất kỳ, còn `*` khớp một dãy ký tự bất kỳ, kể cả dãy rỗng.

### Cách nghĩ

- **Khác [10. Regular Expression Matching](#p0010) ở đâu:** ở đây `*` đứng **độc lập**, tự nó khớp mọi đoạn. Câu hỏi khó vẫn là "`*` nên ăn bao nhiêu ký tự?".
- **Cách 1, DP (an toàn):** `dp[i][j]` = "`s[:i]` khớp `p[:j]`?". Với `*`, hai nhánh giống mẹo của bài 10: `*` khớp rỗng (`dp[i][j-1]`) hoặc ăn thêm một ký tự và ở lại (`dp[i-1][j]`). O(m·n) thời gian và bộ nhớ.
- **Cách 2, tham lam (lời giải trong kho):** đi hai con trỏ trên `s` và `p`. Ký tự thường và `?` khớp một-một. Gặp `*`: tạm cho nó khớp **rỗng**, nhưng ghi nhớ vị trí của nó (`star`) và vị trí trong `s` lúc đó (`mark`). Nếu sau này gặp chỗ không khớp, quay lại cho `*` đó **ăn thêm một ký tự** rồi thử tiếp ngay sau nó.
- **Câu hỏi then chốt: vì sao chỉ cần quay lại dấu `*` gần nhất?** Khi đã tới một `*` mới, phần mẫu trước nó đã khớp được với một tiền tố của `s`. Dấu `*` mới có thể nuốt mọi ký tự thừa mà một dấu `*` cũ hơn lẽ ra sẽ nuốt. Vì vậy thử lại các `*` cũ không bao giờ tìm ra cách khớp mà `*` gần nhất bỏ lỡ. Nhận xét này biến quay lui mũ thành một vòng lặp với O(1) bộ nhớ.
- Khi `s` đã hết, phần còn lại của `p` chỉ được phép toàn là `*`.

### Kiến thức cần có trước

- [10. Regular Expression Matching](#p0010): mô hình "dùng thêm một lần rồi ở lại".
- Kỹ thuật hai con trỏ trên hai chuỗi.
- Ý tưởng quay lui có giới hạn (chỉ quay lại điểm lựa chọn gần nhất).

### Ý tưởng và sơ đồ

Vòng lặp chính của cách tham lam:

```mermaid
flowchart TD
    L{"i < len(s)?"} -- "Không" --> T["Bỏ các '*' còn lại ở cuối p<br/>đúng khi j == len(p)"]
    L -- "Có" --> A{"p[j] là '?' hoặc bằng s[i]?"}
    A -- "Có" --> M["i++, j++"] --> L
    A -- "Không" --> B{"p[j] là '*'?"}
    B -- "Có" --> R["star = j, mark = i<br/>j++ ('*' tạm khớp rỗng)"] --> L
    B -- "Không" --> C{"Đã gặp '*' nào chưa?"}
    C -- "Có" --> K["mark++, i = mark, j = star + 1<br/>('*' ăn thêm một ký tự)"] --> L
    C -- "Không" --> F(["Sai"])
```

Lần theo `s = "abcd"`, `p = "a*d"`:

```mermaid
flowchart LR
    S1["'a' khớp 'a'<br/>i=1, j=1"] --> S2["gặp '*'<br/>star=1, mark=1, j=2"]
    S2 --> S3["'b' ≠ 'd'<br/>'*' ăn 'b': i=2, j=2"]
    S3 --> S4["'c' ≠ 'd'<br/>'*' ăn 'c': i=3, j=2"]
    S4 --> S5["'d' khớp 'd'<br/>i=4, j=3"]
    S5 --> S6(["s hết, p hết: đúng"])
```

### Các bước giải

1. `i = j = 0`, `star = -1`, `mark = 0`.
2. Trong khi `i < len(s)`, xử lý theo bốn trường hợp như sơ đồ trên.
3. Khi `s` đã hết, tăng `j` qua mọi `*` ở cuối mẫu; trả về `j == len(p)`.

### Độ phức tạp

- **Thời gian:** O(m·n) trong trường hợp xấu nhất (nhiều lần ăn thêm trên chuỗi dài), gần O(m + n) với dữ liệu thông thường.
- **Bộ nhớ:** O(1) (so với O(m·n) hoặc O(n) của cách DP).

### Sau bài này bạn nên biết

- Một bài DP đôi khi có lời giải tham lam nhờ một nhận xét về cấu trúc (ở đây: chỉ `*` gần nhất là quan trọng). Hãy chứng minh nhận xét trước khi tin nó.
- Mẫu **"ghi nhớ điểm quay lui gần nhất"** là phiên bản rút gọn của quay lui.
- So sánh với [10. Regular Expression Matching](#p0010): ở bài 10, `*` phụ thuộc ký tự đứng trước nên mẹo tham lam này không áp dụng được.
- Đừng quên các `*` thừa ở cuối mẫu và trường hợp chuỗi rỗng.

### Bài nâng cao gợi ý

- [10. Regular Expression Matching](#p0010): khớp biểu thức chính quy với `.` và `*` gắn với ký tự trước; cần DP thật sự.
- [72. Edit Distance](#p0072): luyện thêm DP trên hai chuỗi.
- [115. Distinct Subsequences](#p0115): đếm số cách khớp, phải dùng DP chứ không tham lam được.

### Bài liên quan (cùng tag)

- [10. Regular Expression Matching](#p0010) (Dynamic Programming, Recursion, String)
- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Recursion, String)
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Dynamic Programming, Greedy, String)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Dynamic Programming, Greedy, String)
- [1578. Minimum Time to Make Rope Colorful](11-tham-lam.md#p1578) (Dynamic Programming, Greedy, String)
- [2086. Minimum Number of Food Buckets to Feed the Hamsters](11-tham-lam.md#p2086) (Dynamic Programming, Greedy, String)

---

## <a id="p0053"></a>53. Maximum Subarray

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/0053-maximum-subarray/)

### Bài toán hỏi gì

Cho một mảng số nguyên (có thể có số âm), tìm tổng lớn nhất của một đoạn con **liên tiếp, khác rỗng**.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đầu-cuối `(i, j)` và tính tổng: O(n³), hoặc O(n²) nếu cộng dồn khi mở rộng `j`. Với n tới 10⁵ vẫn quá chậm.
- **Câu hỏi then chốt:** đoạn tốt nhất phải *kết thúc* ở đâu đó. Vậy hãy hỏi một câu nhỏ hơn: *"đoạn tốt nhất **kết thúc đúng tại** chỉ số `i` có tổng bao nhiêu?"* Gọi đó là `cur(i)`.
- Một đoạn kết thúc tại `i` hoặc chỉ gồm `nums[i]`, hoặc là một đoạn kết thúc tại `i - 1` nối thêm `nums[i]`. Đoạn kết thúc tại `i - 1` tốt nhất có tổng `cur(i - 1)`. Vậy `cur(i) = max(nums[i], cur(i - 1) + nums[i])`.
- Diễn giải bằng lời: **nếu phần "mang theo" từ bên trái có tổng âm, nó chỉ làm hại, hãy bỏ nó và bắt đầu lại.** Đáp án là `cur` lớn nhất từng thấy.
- Đây là thuật toán **Kadane**, một DP một chiều chỉ cần giá trị ngay trước nên dùng O(1) bộ nhớ.
- Cách chia để trị (đoạn tốt nhất nằm bên trái, bên phải, hoặc vắt qua giữa) cũng đúng nhưng O(n log n) và dài hơn.

### Kiến thức cần có trước

- Mảng, vòng lặp, `max`.
- Ý tưởng DP "trạng thái kết thúc tại `i`" (xem phần mở đầu chương).
- Biết rằng thêm một số âm vào tổng làm tổng giảm.

### Ý tưởng và sơ đồ

Với `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]`:

```mermaid
flowchart LR
    A["-2<br/>cur=-2, best=-2"] --> B["1<br/>bỏ -2, cur=1<br/>best=1"]
    B --> C["-3<br/>cur=-2<br/>best=1"]
    C --> D["4<br/>bỏ -2, cur=4<br/>best=4"]
    D --> E["-1<br/>cur=3"]
    E --> F["2<br/>cur=5, best=5"]
    F --> G["1<br/>cur=6, best=6"]
    G --> H["-5<br/>cur=1"]
    H --> I["4<br/>cur=5"]
    I --> R(["Đáp án 6:<br/>đoạn [4, -1, 2, 1]"])
```

Quyết định ở mỗi phần tử:

```mermaid
flowchart TD
    X["Phần tử x"] --> Q{"cur trước đó < 0?"}
    Q -- "Có: phần trước chỉ làm hại" --> N["cur = x (bắt đầu đoạn mới)"]
    Q -- "Không" --> K["cur = cur + x (nối dài)"]
    N --> B["best = max(best, cur)"]
    K --> B
```

### Các bước giải

1. Đặt `best = cur = nums[0]`.
2. Với mỗi phần tử `x` từ vị trí 1: `cur = max(x, cur + x)`, rồi `best = max(best, cur)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"tốt nhất kết thúc tại i"**: khi đề hỏi về đoạn con liên tiếp, cố định điểm kết thúc biến bài toán hai chiều (đầu, cuối) thành một chiều.
- Khởi tạo bằng `nums[0]` chứ không phải 0: nếu mọi số đều âm, đáp án là số lớn nhất (âm), không phải 0.
- Phân biệt hai đại lượng: `cur` (bắt buộc kết thúc tại `i`) và `best` (đáp án toàn cục). Nhiều bài DP cần cả hai.
- Muốn biết luôn vị trí đoạn: ghi lại chỉ số bắt đầu mỗi khi "bắt đầu lại".

### Bài nâng cao gợi ý

- [152. Maximum Product Subarray](#p0152): cùng ý "kết thúc tại i", nhưng vì số âm đổi dấu nên phải giữ cả tích lớn nhất và nhỏ nhất.
- [918. Maximum Sum Circular Subarray](#p0918): mảng vòng; đáp án là max của Kadane thường và (tổng - đoạn có tổng nhỏ nhất).
- [121. Best Time to Buy and Sell Stock](#p0121): Kadane trên dãy chênh lệch giá giữa hai ngày liên tiếp.
- [1749. Maximum Absolute Sum of Any Subarray](18-mang-cong-don-va-cay-fenwick.md#p1749): chạy Kadane cho cả max và min.

### Bài liên quan (cùng tag)

- [918. Maximum Sum Circular Subarray](#p0918) (Array, Divide and Conquer, Dynamic Programming)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Divide and Conquer, Dynamic Programming)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array, Divide and Conquer)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)

---

## <a id="p0062"></a>62. Unique Paths

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Combinatorics · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-paths/) · [Lời giải 4 ngôn ngữ](../../medium/0062-unique-paths/)

### Bài toán hỏi gì

Một robot đứng ở ô trên cùng bên trái của lưới `m x n`, mỗi bước chỉ được đi sang phải hoặc xuống dưới. Đếm số đường đi khác nhau tới ô dưới cùng bên phải.

### Cách nghĩ

- **Ngây thơ:** đệ quy thử "phải" rồi "xuống" ở mỗi ô. Số đường đi tăng theo cấp số mũ (với lưới 100 x 100 là một con số khổng lồ), nên liệt kê từng đường là không thể.
- **Nhìn bước cuối:** mọi đường tới ô `(r, c)` đều đến từ ô ngay **trên** hoặc ô ngay **bên trái**; hai nhóm đường này rời nhau. Vậy `paths(r, c) = paths(r - 1, c) + paths(r, c - 1)`.
- Hàng đầu và cột đầu chỉ có một đường (đi thẳng), nên bằng 1.
- Mỗi ô chỉ cần hàng trên và ô bên trái trong cùng hàng, nên **một mảng một chiều** là đủ: trước khi cập nhật, `row[c]` đang giữ giá trị của hàng trên; `row[c - 1]` đã là giá trị mới của hàng hiện tại. Chỉ một phép `row[c] += row[c - 1]`.
- **Góc nhìn tổ hợp:** mỗi đường đi là một dãy gồm `m - 1` bước xuống và `n - 1` bước sang phải theo thứ tự nào đó, nên số đường là `C(m + n - 2, m - 1)`. Công thức đẹp, nhưng DP tổng quát hơn: thêm vật cản ([63. Unique Paths II](#p0063)) hay chi phí ([64. Minimum Path Sum](#p0064)) là công thức tổ hợp hết dùng được.

### Kiến thức cần có trước

- Mảng hai chiều, chỉ số hàng/cột.
- Mẫu "nhìn bước cuối" của [70. Climbing Stairs](#p0070).
- (Tùy chọn) tổ hợp chập `k` của `n`.

### Ý tưởng và sơ đồ

Bảng số đường đi cho lưới 3 x 4; mỗi ô bằng ô trên cộng ô trái:

```mermaid
flowchart LR
    subgraph H0["Hàng 0"]
        A00["1"] --> A01["1"] --> A02["1"] --> A03["1"]
    end
    subgraph H1["Hàng 1"]
        A10["1"] --> A11["2"] --> A12["3"] --> A13["4"]
    end
    subgraph H2["Hàng 2"]
        A20["1"] --> A21["3"] --> A22["6"] --> A23(["10"])
    end
    A01 --> A11
    A02 --> A12
    A03 --> A13
    A11 --> A21
    A12 --> A22
    A13 --> A23
```

Cập nhật tại chỗ trên một hàng: giá trị cũ của `row[c]` chính là "từ trên xuống".

```mermaid
flowchart TD
    O["row trước: [1, 2, 3, 4] (hàng 1)"] --> C1["c=1: row[1] = 2 + 1 = 3"]
    C1 --> C2["c=2: row[2] = 3 + 3 = 6"]
    C2 --> C3["c=3: row[3] = 4 + 6 = 10"]
    C3 --> N["row sau: [1, 3, 6, 10] (hàng 2)"]
```

### Các bước giải

1. `row = [1] * n` (hàng đầu).
2. Lặp `m - 1` lần: với `c` từ 1 tới `n - 1`, `row[c] += row[c - 1]`.
3. Trả về `row[n - 1]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô một phép cộng.
- **Bộ nhớ:** O(n), chỉ một hàng.

### Sau bài này bạn nên biết

- Mẫu **DP trên lưới**: giá trị một ô ghép từ các ô có thể đi tới nó.
- Kỹ thuật **cuộn hàng**: duyệt theo thứ tự sao cho ô cần đọc "cũ" chưa bị ghi đè và ô cần đọc "mới" đã được ghi.
- Khi bài có lời giải đóng (tổ hợp), vẫn nên nắm cách DP vì nó chịu được biến thể.
- Tính `C(m + n - 2, m - 1)` trực tiếp phải cẩn thận tràn số; nhân và chia xen kẽ để giữ số nhỏ.

### Bài nâng cao gợi ý

- [63. Unique Paths II](#p0063): thêm ô cấm; ô cấm có 0 đường.
- [64. Minimum Path Sum](#p0064): thay "đếm" bằng "chi phí nhỏ nhất", phép cộng thành `min`.
- [120. Triangle](#p0120): DP trên tam giác, cùng ý "lấy từ các ô kề phía trên".
- [980. Unique Paths III](09-quay-lui.md#p0980): đi được bốn hướng và phải qua mọi ô trống, DP lưới không còn dùng được, phải quay lui.

### Bài liên quan (cùng tag)

- [458. Poor Pigs](05-toan-va-bit.md#p0458) (Combinatorics, Dynamic Programming, Math)
- [920. Number of Music Playlists](#p0920) (Combinatorics, Dynamic Programming, Math)
- [1359. Count All Valid Pickup and Delivery Options](05-toan-va-bit.md#p1359) (Combinatorics, Dynamic Programming, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](05-toan-va-bit.md#p1467) (Combinatorics, Dynamic Programming, Math)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Combinatorics, Dynamic Programming, Math)
- [1621. Number of Sets of K Non-Overlapping Line Segments](05-toan-va-bit.md#p1621) (Combinatorics, Dynamic Programming, Math)

---

## <a id="p0063"></a>63. Unique Paths II

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-paths-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0063-unique-paths-ii/)

### Bài toán hỏi gì

Giống bài đếm đường đi trên lưới (chỉ sang phải hoặc xuống), nhưng một số ô là vật cản không được bước vào. Đếm số đường đi từ góc trên trái tới góc dưới phải tránh mọi vật cản.

### Cách nghĩ

- **Xuất phát từ [62. Unique Paths](#p0062):** số đường vào một ô = số đường vào ô trên + số đường vào ô trái.
- **Câu hỏi then chốt:** vật cản thay đổi công thức thế nào? Một ô bị chặn thì *không có đường nào đi vào nó*, nên giá trị của nó bằng 0. Sau đó nó tự động "không đóng góp" gì cho ô bên phải và ô bên dưới. Không cần trường hợp đặc biệt nào khác.
- Công thức tổ hợp của bài 62 hết dùng được (phải trừ đi các đường qua vật cản, rất rối), trong khi DP chỉ cần thêm một dòng `if`.
- Cạm bẫy của bài 62 là "hàng đầu và cột đầu đều bằng 1". Ở đây sai: một vật cản trên hàng đầu chặn mọi ô bên phải nó. Cách gọn nhất là **không khởi tạo riêng hàng/cột đầu**, mà đặt `ways[0] = 1` "trước khi nhìn vào lưới" rồi để công thức chung tự xử lý.

### Kiến thức cần có trước

- [62. Unique Paths](#p0062): DP lưới và cuộn hàng.
- Hiểu vì sao giá trị 0 "tự lan" đúng trong phép cộng.

### Ý tưởng và sơ đồ

Lưới 3 x 3 có vật cản ở giữa (ký hiệu X):

```mermaid
flowchart LR
    subgraph H0["Hàng 0"]
        A00["1"] --> A01["1"] --> A02["1"]
    end
    subgraph H1["Hàng 1"]
        A10["1"] --> A11["X = 0"] --> A12["0 + 1 = 1"]
    end
    subgraph H2["Hàng 2"]
        A20["1"] --> A21["0 + 1 = 1"] --> A22(["1 + 1 = 2"])
    end
    A01 --> A11
    A02 --> A12
    A11 --> A21
    A12 --> A22
```

Quyết định tại mỗi ô khi cuộn một hàng `ways`:

```mermaid
flowchart TD
    C["Ô (i, j)"] --> Q{"Ô là vật cản?"}
    Q -- "Có" --> Z["ways[j] = 0"]
    Q -- "Không" --> Q2{"j > 0?"}
    Q2 -- "Có" --> ADD["ways[j] += ways[j-1]<br/>(trên + trái)"]
    Q2 -- "Không" --> KEEP["giữ ways[0]<br/>(chỉ từ trên xuống)"]
```

Nếu ô xuất phát là vật cản, bước đầu tiên đã đặt `ways[0] = 0`, và cả lưới đúng là 0 đường.

### Các bước giải

1. `ways = [0] * cols`, rồi `ways[0] = 1`.
2. Duyệt từng hàng, từng cột `j`:
   - Nếu ô là vật cản: `ways[j] = 0`.
   - Ngược lại nếu `j > 0`: `ways[j] += ways[j - 1]`.
3. Trả về `ways[cols - 1]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô xét một lần.
- **Bộ nhớ:** O(n) cho hàng cuộn.

### Sau bài này bạn nên biết

- Ràng buộc "không được đi qua" trong DP đếm thường chỉ là **gán giá trị 0** cho trạng thái đó.
- Đừng khởi tạo biên bằng giả định ("hàng đầu toàn 1") khi biên cũng có thể bị chặn; hãy để công thức chung xử lý biên.
- Kiểm tra các trường hợp góc: vật cản ở ô đầu, ở ô đích, lưới chỉ một hàng hoặc một cột.

### Bài nâng cao gợi ý

- [64. Minimum Path Sum](#p0064): cùng khung DP lưới, chuyển từ đếm sang tối ưu chi phí.
- [174. Dungeon Game](#p0174): DP lưới phải tính **ngược** từ đích về đầu vì điều kiện "máu luôn dương".
- [1289. Minimum Falling Path Sum II](#p1289): DP theo hàng với ràng buộc giữa hai hàng liên tiếp.

### Bài liên quan (cùng tag)

- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)
- [542. 01 Matrix](14-do-thi-bfs-dfs.md#p0542) (Array, Dynamic Programming, Matrix)

---

## <a id="p0064"></a>64. Minimum Path Sum

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-path-sum/) · [Lời giải 4 ngôn ngữ](../../medium/0064-minimum-path-sum/)

### Bài toán hỏi gì

Mỗi ô của lưới có một chi phí không âm. Đi từ ô trên trái tới ô dưới phải, mỗi bước sang phải hoặc xuống, tìm tổng chi phí nhỏ nhất của các ô đi qua (tính cả hai đầu).

### Cách nghĩ

- **Ngây thơ:** thử mọi đường đi, số đường tăng theo cấp số mũ.
- **Tham lam có được không?** "Luôn bước sang ô kề rẻ hơn" là sai: một bước rẻ bây giờ có thể dẫn vào vùng rất đắt phía sau. Với lưới `[[1, 2, 1], [1, 100, 1], [100, 100, 1]]`, tham lam bước xuống ô 1 (rẻ hơn ô 2), rồi buộc phải qua một ô 100, tổng ít nhất 104; trong khi đi hết hàng đầu rồi xuống chỉ tốn 6. Ta cần xét mọi đường, nhưng một cách thông minh.
- **Cấu trúc con tối ưu:** nếu đường rẻ nhất tới `(i, j)` đi qua ô trên, thì đoạn đầu của nó phải là đường rẻ nhất tới ô trên (nếu không, thay bằng đường rẻ hơn sẽ được đường tốt hơn, vô lý). Vậy
  `best(i, j) = grid[i][j] + min(best(i - 1, j), best(i, j - 1))`.
- Đây đúng là khung của [62. Unique Paths](#p0062), chỉ đổi phép **cộng (đếm)** thành **min (tối ưu)**, và cộng thêm chi phí ô.
- Biên: hàng đầu chỉ đến được từ bên trái, cột đầu chỉ từ bên trên.

### Kiến thức cần có trước

- [62. Unique Paths](#p0062), [63. Unique Paths II](#p0063): DP lưới và cuộn hàng.
- Khái niệm cấu trúc con tối ưu.

### Ý tưởng và sơ đồ

Với lưới `[[1, 3, 1], [1, 5, 1], [4, 2, 1]]`, bảng `best`:

```mermaid
flowchart LR
    subgraph H0["Hàng 0"]
        B00["1"] --> B01["1+3 = 4"] --> B02["4+1 = 5"]
    end
    subgraph H1["Hàng 1"]
        B10["1+1 = 2"] --> B11["min(4,2)+5 = 7"] --> B12["min(5,7)+1 = 6"]
    end
    subgraph H2["Hàng 2"]
        B20["2+4 = 6"] --> B21["min(7,6)+2 = 8"] --> B22(["min(6,8)+1 = 7"])
    end
    B01 --> B11
    B02 --> B12
    B10 --> B20
    B11 --> B21
    B12 --> B22
```

Đường tối ưu (tổng 7) là 1 → 3 → 1 → 1 → 1: đi sang phải hết hàng đầu rồi xuống.

Phân loại ô khi duyệt:

```mermaid
flowchart TD
    C["Ô (i, j)"] --> Q1{"i = 0 và j = 0?"}
    Q1 -- "Có" --> S["best[0] = grid[0][0]"]
    Q1 -- "Không" --> Q2{"i = 0?"}
    Q2 -- "Có" --> R["chỉ từ trái:<br/>best[j] = best[j-1] + ô"]
    Q2 -- "Không" --> Q3{"j = 0?"}
    Q3 -- "Có" --> D["chỉ từ trên:<br/>best[0] += ô"]
    Q3 -- "Không" --> M["best[j] = min(best[j], best[j-1]) + ô"]
```

### Các bước giải

1. `best = [0] * cols`.
2. Duyệt các ô theo thứ tự hàng rồi cột, áp dụng bốn trường hợp như sơ đồ trên.
3. Trả về `best[cols - 1]`.

### Độ phức tạp

- **Thời gian:** O(m·n).
- **Bộ nhớ:** O(n) cho hàng cuộn (hoặc O(1) nếu được phép ghi đè lên lưới).

### Sau bài này bạn nên biết

- Cùng một khung DP có thể trả lời nhiều câu hỏi: **đếm** dùng `+`, **tối ưu** dùng `min`/`max`, **khả thi** dùng `or`.
- Phản ví dụ cho tham lam là cách nhanh để quyết định cần DP.
- Muốn in ra đường đi: lưu bảng đầy đủ (hoặc lưu hướng đến), rồi lần ngược từ đích.
- Chi phí âm không làm hỏng bài này vì không đi lùi được (đồ thị không có chu trình), nhưng sẽ làm hỏng nếu cho đi bốn hướng (khi đó cần thuật toán đường đi ngắn nhất như Dijkstra hay Bellman-Ford).

### Bài nâng cao gợi ý

- [120. Triangle](#p0120): DP đường đi nhỏ nhất trên tam giác, có thể tính từ dưới lên.
- [931. Minimum Falling Path Sum](#p0931): mỗi ô nhận từ ba ô phía trên.
- [174. Dungeon Game](#p0174): phải DP ngược từ đích vì ràng buộc nằm ở mọi tiền tố đường đi.
- [741. Cherry Pickup](#p0741): hai đường đi cùng lúc, trạng thái thành ba chiều.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)
- [542. 01 Matrix](14-do-thi-bfs-dfs.md#p0542) (Array, Dynamic Programming, Matrix)

---

## <a id="p0070"></a>70. Climbing Stairs

**Độ khó:** Dễ · **Tag:** Math, Dynamic Programming, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/climbing-stairs/) · [Lời giải 4 ngôn ngữ](../../easy/0070-climbing-stairs/)

### Bài toán hỏi gì

Một cầu thang có `n` bậc, mỗi lần ta bước lên 1 hoặc 2 bậc. Hỏi có bao nhiêu chuỗi bước khác nhau để dừng đúng ở bậc trên cùng.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi chuỗi bước bằng đệ quy: ở mỗi bậc, thử bước 1 rồi thử bước 2. Cây đệ quy phân nhánh đôi nên số lời gọi tăng theo cấp số mũ (khoảng 1,6ⁿ), với `n = 45` là quá chậm.
- **Nhìn bước cuối:** thay vì nghĩ từ dưới lên "bước tiếp theo là gì", hãy hỏi *"bước cuối cùng để chạm bậc `n` là gì?"*. Chỉ có hai khả năng: bước 1 bậc từ bậc `n - 1`, hoặc bước 2 bậc từ bậc `n - 2`. Hai nhóm này không trùng nhau và phủ hết mọi cách.
- Từ đó `ways(n) = ways(n - 1) + ways(n - 2)`: chính là dãy Fibonacci.
- Đệ quy ngây thơ chậm vì tính `ways(k)` lặp lại rất nhiều lần (bài toán con chồng lấn). Tính từ dưới lên, mỗi giá trị chỉ tính một lần, và vì chỉ cần hai giá trị trước, hai biến là đủ.

### Kiến thức cần có trước

- Đệ quy và khái niệm cây lời gọi đệ quy.
- Dãy Fibonacci.
- Nguyên lý cộng trong đếm: nếu các trường hợp rời nhau và phủ hết, tổng số cách bằng tổng số cách của từng trường hợp.

### Ý tưởng và sơ đồ

Cây đệ quy ngây thơ cho `n = 5` cho thấy `ways(3)` bị tính hai lần, `ways(2)` ba lần. Đó là dấu hiệu của DP:

```mermaid
flowchart TD
    A["ways(5)"] --> B["ways(4)"]
    A --> C["ways(3)"]
    B --> D["ways(3)"]
    B --> E["ways(2)"]
    C --> F["ways(2)"]
    C --> G["ways(1)"]
    D --> H["ways(2)"]
    D --> I["ways(1)"]
```

Tính từ dưới lên, chỉ giữ hai giá trị gần nhất:

```mermaid
flowchart LR
    S0["bậc 0: 1"] --> S1["bậc 1: 1"] --> S2["bậc 2: 1+1 = 2"] --> S3["bậc 3: 1+2 = 3"] --> S4["bậc 4: 2+3 = 5"] --> S5(["bậc 5: 3+5 = 8"])
```

Quy ước `ways(0) = 1` (chuỗi rỗng là một cách "đứng yên ở chân cầu thang") giúp công thức đúng ngay cả với `n = 2`.

### Các bước giải

1. Đặt `prev = 1` (bậc 0) và `cur = 1` (bậc 1).
2. Lặp `n - 1` lần: `prev, cur = cur, prev + cur`.
3. Trả về `cur`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bậc tính một phép cộng.
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- Mẫu **"nhìn bước cuối"**: chia mọi lời giải theo bước cuối cùng, mỗi khả năng là một số hạng trong công thức.
- Dấu hiệu nhận ra DP: cây đệ quy có các nút lặp lại.
- Ba mức tối ưu của cùng một ý: đệ quy (mũ) → ghi nhớ hoặc lập bảng (O(n) thời gian, O(n) bộ nhớ) → biến cuộn (O(1) bộ nhớ).
- Chọn điều kiện biên cẩn thận (`ways(0) = 1`) thường làm code gọn hơn so với xử lý riêng `n = 1`, `n = 2`.
- Với `n ≤ 45` kết quả vừa số nguyên 32 bit có dấu; nếu `n` lớn hơn phải dùng số 64 bit hoặc số lớn.

### Bài nâng cao gợi ý

- [746. Min Cost Climbing Stairs](#p0746): cùng cấu trúc bước 1 hoặc 2, nhưng tìm chi phí nhỏ nhất thay vì đếm.
- [198. House Robber](#p0198): DP tuyến tính "lấy hay bỏ phần tử này", cũng chỉ cần hai giá trị trước.
- [91. Decode Ways](#p0091): Fibonacci "có điều kiện": mỗi nhánh chỉ được cộng khi chữ số hợp lệ.
- [322. Coin Change](#p0322): tổng quát hóa từ "bước 1 hoặc 2" thành "bước bằng mệnh giá bất kỳ".

### Bài liên quan (cùng tag)

- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Math, Memoization)
- [464. Can I Win](#p0464) (Dynamic Programming, Math, Memoization)
- [509. Fibonacci Number](05-toan-va-bit.md#p0509) (Dynamic Programming, Math, Memoization)
- [913. Cat and Mouse](#p0913) (Dynamic Programming, Math, Memoization)
- [964. Least Operators to Express Number](05-toan-va-bit.md#p0964) (Dynamic Programming, Math, Memoization)
- [1137. N-th Tribonacci Number](#p1137) (Dynamic Programming, Math, Memoization)

---

## <a id="p0072"></a>72. Edit Distance

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/edit-distance/) · [Lời giải 4 ngôn ngữ](../../medium/0072-edit-distance/)

### Bài toán hỏi gì

Cho hai từ, tìm số thao tác ít nhất để biến từ thứ nhất thành từ thứ hai, với ba loại thao tác trên từng ký tự: chèn, xóa, thay thế. Đại lượng này gọi là khoảng cách Levenshtein.

### Cách nghĩ

- **Ngây thơ:** thử mọi dãy thao tác là không thể, số khả năng bùng nổ.
- **Thu hẹp câu hỏi:** bài toán trên hai chuỗi gần như luôn được giải bằng cách xét **tiền tố**. Đặt `dp[i][j]` = số thao tác ít nhất để biến `i` ký tự đầu của `word1` thành `j` ký tự đầu của `word2`.
- **Nhìn ký tự cuối:** gọi `a = word1[i-1]`, `b = word2[j-1]`.
  - Nếu `a == b`: không cần đụng tới chúng, `dp[i][j] = dp[i-1][j-1]`.
  - Nếu khác, thao tác cuối cùng trong một kịch bản tối ưu "xử lý" ký tự cuối theo đúng một trong ba cách:
    - **thay** `a` bằng `b`: `1 + dp[i-1][j-1]`;
    - **xóa** `a`: `1 + dp[i-1][j]`;
    - **chèn** `b` vào cuối: `1 + dp[i][j-1]`.
    Lấy nhỏ nhất.
- Biên: biến chuỗi rỗng thành `j` ký tự cần `j` lần chèn; biến `i` ký tự thành rỗng cần `i` lần xóa.
- Vì sao tin được công thức? Mọi kịch bản sửa đều có thể sắp lại để ký tự cuối được xử lý sau cùng, nên ba nhánh trên phủ hết mọi khả năng.

### Kiến thức cần có trước

- Mảng hai chiều và DP trên lưới ([62. Unique Paths](#p0062), [64. Minimum Path Sum](#p0064)).
- Khái niệm tiền tố của chuỗi.
- Cuộn hàng: giữ một hàng thay cho cả bảng.

### Ý tưởng và sơ đồ

Mỗi ô phụ thuộc ba ô láng giềng:

```mermaid
flowchart LR
    D["dp[i-1][j-1]<br/>(chéo)"] -- "giống nhau: +0<br/>khác: thay +1" --> C["dp[i][j]"]
    U["dp[i-1][j]<br/>(trên)"] -- "xóa a: +1" --> C
    L["dp[i][j-1]<br/>(trái)"] -- "chèn b: +1" --> C
```

Bảng cho `"horse"` → `"ros"` (hàng: tiền tố của horse, cột: tiền tố của ros):

```
        ""  r  o  s
    ""   0  1  2  3
    h    1  1  2  3
    o    2  2  1  2
    r    3  2  2  2
    s    4  3  3  2
    e    5  4  4  3
```

Đáp án 3: thay `h` → `r`, xóa `r`, xóa `e`.

Khi cuộn còn một hàng, ô "chéo" bị ghi đè trước khi dùng, nên phải lưu tạm:

```mermaid
flowchart TD
    S["Đầu hàng i: diag = dp[0], dp[0] = i"] --> J["Với mỗi j"]
    J --> U["up = dp[j] (giá trị hàng i-1)"]
    U --> Q{"word1[i-1] == word2[j-1]?"}
    Q -- "Có" --> E["dp[j] = diag"]
    Q -- "Không" --> N["dp[j] = 1 + min(diag, up, dp[j-1])"]
    E --> M["diag = up (thành ô chéo của j+1)"]
    N --> M
    M --> J
```

### Các bước giải

1. `dp = [0, 1, ..., n]` (hàng của tiền tố rỗng).
2. Với `i` từ 1 tới `m`: `diag = dp[0]`, `dp[0] = i`; rồi với `j` từ 1 tới `n`, làm như sơ đồ trên.
3. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô O(1).
- **Bộ nhớ:** O(n) cho một hàng (có thể chọn chuỗi ngắn hơn làm cột để còn O(min(m, n))).

### Sau bài này bạn nên biết

- Mẫu **DP hai chuỗi trên tiền tố**: `dp[i][j]` và xét ký tự cuối của mỗi chuỗi. Rất nhiều bài chuỗi dùng đúng khung này.
- Mỗi thao tác ứng với một hướng trong bảng: chéo = giữ/thay, trên = xóa, trái = chèn.
- Khi cuộn hàng mà cần ô chéo, phải giữ biến `diag` riêng; đây là lỗi hay gặp nhất.
- Lần ngược bảng đầy đủ từ `dp[m][n]` sẽ cho chính dãy thao tác.

### Bài nâng cao gợi ý

- [1143. Longest Common Subsequence](#p1143): cùng khung bảng, chỉ đổi công thức (giống nhau thì +1 theo đường chéo).
- [583. Delete Operation for Two Strings](#p0583): chỉ được xóa; liên hệ trực tiếp với dãy con chung dài nhất.
- [712. Minimum ASCII Delete Sum for Two Strings](#p0712): như 583 nhưng mỗi lần xóa có trọng số.
- [115. Distinct Subsequences](#p0115): đếm số cách thay vì tối ưu, cũng DP trên hai tiền tố.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [87. Scramble String](#p0087) (Dynamic Programming, String)

---

## <a id="p0087"></a>87. Scramble String

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/scramble-string/) · [Lời giải 4 ngôn ngữ](../../hard/0087-scramble-string/)

### Bài toán hỏi gì

Một chuỗi được "xáo trộn" bằng cách: cắt nó thành hai phần khác rỗng, tùy ý đổi chỗ hai phần, rồi xáo trộn tiếp từng phần theo cùng quy tắc (phần dài 1 giữ nguyên). Cho hai chuỗi cùng độ dài, hỏi chuỗi thứ hai có thể nhận được từ chuỗi thứ nhất bằng cách đó không.

### Cách nghĩ

- **Ngây thơ:** sinh mọi chuỗi xáo trộn của `s1` rồi so. Số khả năng bùng nổ (mỗi tầng có nhiều điểm cắt, mỗi điểm cắt có hai hướng).
- **Nhìn lần cắt đầu tiên:** giả sử `s1` (dài `L`) bị cắt thành phần trái dài `k` và phần phải dài `L - k`. Chỉ có hai khả năng:
  - **Giữ thứ tự:** `k` ký tự đầu của `s2` là bản xáo trộn của phần trái, phần còn lại của `s2` là bản xáo trộn của phần phải.
  - **Đổi chỗ:** `k` ký tự **cuối** của `s2` là bản xáo trộn của phần trái, `L - k` ký tự đầu là bản xáo trộn của phần phải.
- Cả hai đều quy về **cùng câu hỏi trên hai chuỗi con ngắn hơn**. Đây là dấu hiệu của **DP trên đoạn**.
- **Trạng thái:** mọi câu hỏi con đều có dạng "`s1[i : i+L]` có xáo trộn thành `s2[j : j+L]` không?", mô tả bởi ba số `(L, i, j)`. Có O(n³) trạng thái, mỗi trạng thái thử tối đa `L - 1` điểm cắt.
- **Thứ tự tính:** theo `L` tăng dần, vì đoạn dài chỉ cần đoạn ngắn hơn.
- Cách viết top-down (đệ quy + ghi nhớ theo `(i, j, L)`) là cùng thuật toán; thêm bước cắt tỉa "hai đoạn có cùng tập ký tự không?" giúp chạy rất nhanh trong thực tế.

### Kiến thức cần có trước

- DP nói chung và DP trên hai chuỗi ([72. Edit Distance](#p0072)).
- Ý tưởng chia để trị: cắt đôi bài toán.
- Chỉ số chuỗi con `s[i : i+L]`.

### Ý tưởng và sơ đồ

Hai cách khớp một điểm cắt `k`:

```mermaid
flowchart TD
    Q["s1[i..i+L) với s2[j..j+L)?<br/>thử điểm cắt k"] --> K1["Giữ thứ tự"]
    Q --> K2["Đổi chỗ"]
    K1 --> A1["dp[k][i][j]<br/>trái s1 ~ đầu s2"]
    K1 --> B1["dp[L-k][i+k][j+k]<br/>phải s1 ~ cuối s2"]
    K2 --> A2["dp[k][i][j+L-k]<br/>trái s1 ~ k ký tự cuối s2"]
    K2 --> B2["dp[L-k][i+k][j]<br/>phải s1 ~ đầu s2"]
```

Ví dụ `"great"` → `"rgeat"`:

```mermaid
flowchart TD
    R["great ~ rgeat ?"] -- "cắt k=2, giữ thứ tự" --> A["gr ~ rg ?"]
    R -- "cắt k=2, giữ thứ tự" --> B["eat ~ eat ?"]
    A -- "cắt k=1, đổi chỗ" --> A1(["g ~ g, r ~ r: đúng"])
    B --> B1(["giống hệt: đúng"])
```

### Các bước giải

1. Nếu độ dài khác nhau, trả về `false`.
2. Với mọi `i`, `j`: `dp[1][i][j] = (s1[i] == s2[j])`.
3. Với `L` từ 2 tới `n`, mọi `i`, `j` hợp lệ: `dp[L][i][j] = true` nếu tồn tại `k` trong `1..L-1` thỏa một trong hai điều kiện ở sơ đồ trên (dừng sớm khi tìm thấy).
4. Trả về `dp[n][0][0]`.

### Độ phức tạp

- **Thời gian:** O(n⁴): O(n³) trạng thái, mỗi trạng thái thử tới n điểm cắt. Với `n ≤ 30` là dưới một triệu bước.
- **Bộ nhớ:** O(n³) cho bảng.

### Sau bài này bạn nên biết

- Mẫu **DP trên đoạn**: trạng thái là một đoạn (hoặc cặp đoạn cùng độ dài), tính theo độ dài tăng dần, thử mọi điểm cắt.
- Khi hai đoạn luôn có cùng độ dài, chỉ cần `(L, i, j)` thay vì bốn chỉ số.
- Cắt tỉa bằng đếm ký tự là một bất biến cần thiết: nếu hai đoạn không có cùng tập ký tự thì chắc chắn sai.
- Độ phức tạp O(n⁴) chấp nhận được vì `n` nhỏ; luôn đọc giới hạn đề để biết mình được phép tiêu bao nhiêu.

### Bài nâng cao gợi ý

- [312. Burst Balloons](#p0312): DP trên đoạn kinh điển, chọn quả bóng nổ cuối cùng làm điểm chia.
- [516. Longest Palindromic Subsequence](#p0516): DP trên đoạn `[i, j]` đơn giản hơn, tốt để luyện thứ tự tính theo độ dài.
- [1039. Minimum Score Triangulation of Polygon](#p1039): chọn đỉnh tạo tam giác với cạnh đáy, chia đa giác thành hai đoạn.
- [951. Flip Equivalent Binary Trees](13-cay-nhi-phan.md#p0951): cùng ý "giữ hoặc đổi chỗ hai nửa", nhưng trên cây.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0091"></a>91. Decode Ways

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/decode-ways/) · [Lời giải 4 ngôn ngữ](../../medium/0091-decode-ways/)

### Bài toán hỏi gì

Mỗi chữ cái A..Z được mã hóa thành số 1..26 rồi viết liền nhau thành một chuỗi chữ số. Cho chuỗi chữ số, đếm số cách tách nó trở lại thành dãy chữ cái. Một mảnh không được có số 0 đứng đầu (ví dụ `"06"` không hợp lệ); nếu không tách được thì đáp án là 0.

### Cách nghĩ

- **Ngây thơ:** đệ quy thử cắt 1 chữ số hoặc 2 chữ số ở đầu, đếm mọi cách. Giống [70. Climbing Stairs](#p0070), cây đệ quy phân nhánh đôi, thời gian mũ, và cùng một hậu tố bị xét lại nhiều lần.
- **Nhìn mảnh cuối:** một cách tách hợp lệ của `i + 1` chữ số đầu kết thúc bằng:
  - mảnh **một chữ số** `s[i]`, hợp lệ khi nó là `1..9`; phần trước là một cách tách của `i` chữ số đầu;
  - mảnh **hai chữ số** `s[i-1] s[i]`, hợp lệ khi nó đọc thành `10..26`; phần trước là một cách tách của `i - 1` chữ số đầu.
- Vậy `ways(i + 1) = [s[i] ≠ '0'] · ways(i) + [10 ≤ cặp ≤ 26] · ways(i - 1)`. Đó là **Fibonacci có cổng**: mỗi số hạng chỉ được cộng khi điều kiện đúng.
- Chữ số 0 là nguồn gốc mọi lỗi của bài này. Công thức xử lý nó tự nhiên: `0` không bao giờ đứng một mình được (cổng thứ nhất đóng), và chỉ ghép được nếu đứng sau `1` hoặc `2` (cổng thứ hai). Điều kiện `≥ 10` loại luôn các cặp như `"06"`.
- Chỉ cần hai giá trị trước, nên dùng hai biến.

### Kiến thức cần có trước

- [70. Climbing Stairs](#p0070): công thức Fibonacci và biến cuộn.
- Chuyển hai ký tự chữ số thành số nguyên.

### Ý tưởng và sơ đồ

Với `s = "226"`: các cách là `2|2|6`, `22|6`, `2|26`, tổng 3.

```mermaid
flowchart LR
    E["tiền tố rỗng<br/>ways = 1"] --> A["'2'<br/>một chữ số: +1<br/>ways = 1"]
    A --> B["'22'<br/>'2' hợp lệ: +1<br/>'22' hợp lệ: +1<br/>ways = 2"]
    B --> C(["'226'<br/>'6' hợp lệ: +2<br/>'26' hợp lệ: +1<br/>ways = 3"])
```

Hai cổng tại mỗi vị trí `i`:

```mermaid
flowchart TD
    I["Vị trí i, cur = 0"] --> G1{"s[i] khác '0'?"}
    G1 -- "Có" --> A1["cur += prev1"]
    G1 -- "Không" --> G2
    A1 --> G2{"10 ≤ s[i-1..i] ≤ 26?"}
    G2 -- "Có" --> A2["cur += prev2"]
    G2 -- "Không" --> SH
    A2 --> SH["prev2 = prev1, prev1 = cur"]
```

Ví dụ có số 0: `"100"`. Sau `"10"` có 1 cách; chữ số `0` cuối không đứng một mình được, còn cặp `"00"` không phải `10..26`, nên `cur = 0` và đáp án 0.

### Các bước giải

1. `prev2 = 1` (tiền tố rỗng có một cách), `prev1 = 1` nếu `s[0] ≠ '0'`, ngược lại `0`.
2. Với `i` từ 1 tới `n - 1`: tính `cur` qua hai cổng như sơ đồ, rồi dịch `prev2 = prev1`, `prev1 = cur`.
3. Trả về `prev1`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **DP tuyến tính có điều kiện**: công thức giống Fibonacci nhưng từng số hạng có thể bị tắt.
- Quy ước `ways(tiền tố rỗng) = 1` là "phần tử đơn vị" của phép đếm, giúp công thức chạy đúng ở biên.
- Một khi một giá trị bằng 0 xuất hiện liên tiếp hai lần, mọi giá trị sau đều 0: có thể dừng sớm.
- Luôn thử các chuỗi có `0`: `"0"`, `"10"`, `"100"`, `"27"`, `"2101"`.

### Bài nâng cao gợi ý

- [639. Decode Ways II](#p0639): thêm ký tự `*` đại diện cho 1..9, số trường hợp ở mỗi cổng nhiều hơn và cần lấy modulo.
- [139. Word Break](#p0139): tổng quát hóa "mảnh cuối có độ dài 1 hoặc 2" thành "mảnh cuối là một từ trong từ điển".
- [1416. Restore The Array](#p1416): mảnh cuối có thể dài nhiều chữ số, giới hạn bởi `k`.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0096"></a>96. Unique Binary Search Trees

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Tree, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-binary-search-trees/) · [Lời giải 4 ngôn ngữ](../../medium/0096-unique-binary-search-trees/)

### Bài toán hỏi gì

Đếm số cây nhị phân tìm kiếm (BST) có **hình dạng** khác nhau chứa đúng các giá trị `1..n`, mỗi giá trị một lần. Chỉ cần con số, không cần dựng cây (dựng cây là bài [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095)).

### Cách nghĩ

- **Ngây thơ:** sinh hết mọi cây rồi đếm, như [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095). Số cây tăng gần như `4ⁿ`, quá tốn khi chỉ cần một con số.
- **Chọn gốc:** trong BST chứa `1..n`, nếu gốc là `r` thì cây con trái **bắt buộc** chứa `1..r-1` và cây con phải chứa `r+1..n`. Hai cây con chọn **độc lập** với nhau, nên số cây với gốc `r` = (số cây trái) × (số cây phải) (nguyên lý nhân). Các gốc khác nhau cho cây khác nhau, nên cộng lại (nguyên lý cộng).
- **Quan sát giúp gọn trạng thái:** số BST trên các giá trị `r+1..n` chỉ phụ thuộc **số lượng** giá trị (`n - r`), không phụ thuộc giá trị cụ thể: đổi nhãn `r+1..n` thành `1..n-r` không làm đổi hình dạng. Vậy trạng thái chỉ cần một số `k`.
- Công thức: `count[k] = Σ_{j=0..k-1} count[j] · count[k-1-j]`, với `count[0] = 1` (cây rỗng là một cách). Đây là **số Catalan**.

### Kiến thức cần có trước

- Định nghĩa cây nhị phân tìm kiếm: mọi giá trị bên trái nhỏ hơn gốc, bên phải lớn hơn.
- Nguyên lý cộng và nguyên lý nhân trong tổ hợp.
- DP một chiều với vòng lặp lồng nhau.

### Ý tưởng và sơ đồ

Với `n = 3`, thử từng gốc:

```mermaid
flowchart TD
    N["count[3]"] --> R1["gốc 1<br/>trái: 0 giá trị, phải: 2 giá trị<br/>count[0]·count[2] = 1·2 = 2"]
    N --> R2["gốc 2<br/>trái: 1, phải: 1<br/>count[1]·count[1] = 1·1 = 1"]
    N --> R3["gốc 3<br/>trái: 2, phải: 0<br/>count[2]·count[0] = 2·1 = 2"]
    R1 --> S(["Tổng: 2 + 1 + 2 = 5"])
    R2 --> S
    R3 --> S
```

Bảng phụ thuộc: mỗi `count[k]` cần mọi giá trị nhỏ hơn, nên tính theo `k` tăng dần.

```mermaid
flowchart LR
    C0["count[0] = 1"] --> C1["count[1] = 1"]
    C1 --> C2["count[2] = 2"]
    C2 --> C3["count[3] = 5"]
    C3 --> C4["count[4] = 14"]
    C4 --> C5["count[5] = 42"]
```

### Các bước giải

1. Tạo mảng `count` độ dài `n + 1`, `count[0] = 1`.
2. Với `k` từ 1 tới `n`, với mỗi `j` từ 0 tới `k - 1` (cây trái có `j` nút): `count[k] += count[j] * count[k-1-j]`.
3. Trả về `count[n]`.

### Độ phức tạp

- **Thời gian:** O(n²).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Mẫu **"chọn gốc, nhân hai phía"**: rất nhiều bài đếm cấu trúc đệ quy (cây, cách đặt ngoặc, cách tam giác hóa đa giác) dẫn tới số Catalan.
- Tìm **bất biến** để thu gọn trạng thái: ở đây chỉ số lượng nút quan trọng, không phải giá trị.
- Công thức đóng: `C(2n, n) / (n + 1)`. Số Catalan tăng rất nhanh; với `n = 19` đáp án là 1.767.263.190, vẫn vừa int 32 bit có dấu, nhưng tổng trung gian nên dùng 64 bit cho an toàn.
- Đếm (bài này) rẻ hơn rất nhiều so với liệt kê ([95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095)); đọc kỹ đề hỏi gì trước khi chọn cách.

### Bài nâng cao gợi ý

- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095): cùng ý chọn gốc nhưng phải dựng ra mọi cây.
- [22. Generate Parentheses](09-quay-lui.md#p0022): sinh mọi dãy ngoặc hợp lệ; số dãy cũng là số Catalan.
- [894. All Possible Full Binary Trees](13-cay-nhi-phan.md#p0894): chọn kích thước cây trái/phải, ghép mọi tổ hợp.
- [241. Different Ways to Add Parentheses](#p0241): chọn phép toán "gốc" rồi ghép kết quả hai bên, cùng khung chia đôi.

### Bài liên quan (cùng tag)

- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Binary Search Tree, Binary Tree, Dynamic Programming, Math, Tree)
- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095) (Binary Search Tree, Binary Tree, Dynamic Programming, Tree)
- [1373. Maximum Sum BST in Binary Tree](13-cay-nhi-phan.md#p1373) (Binary Search Tree, Binary Tree, Dynamic Programming, Tree)
- [98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098) (Binary Search Tree, Binary Tree, Tree)
- [99. Recover Binary Search Tree](13-cay-nhi-phan.md#p0099) (Binary Search Tree, Binary Tree, Tree)
- [108. Convert Sorted Array to Binary Search Tree](13-cay-nhi-phan.md#p0108) (Binary Search Tree, Binary Tree, Tree)

---

## <a id="p0097"></a>97. Interleaving String

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/interleaving-string/) · [Lời giải 4 ngôn ngữ](../../medium/0097-interleaving-string/)

### Bài toán hỏi gì

Cho ba chuỗi `s1`, `s2`, `s3`. Hỏi `s3` có phải là kết quả "trộn" `s1` và `s2` như xào bài không: mỗi ký tự của hai chuỗi được dùng đúng một lần và thứ tự ký tự trong từng chuỗi được giữ nguyên. Câu hỏi mở rộng yêu cầu bộ nhớ phụ O(len(s2)).

### Cách nghĩ

- **Tham lam thất bại:** đi lần lượt qua `s3`, lấy ký tự từ chuỗi nào khớp. Khi ký tự tiếp theo của `s3` khớp với **cả** `s1` và `s2`, ta không biết chọn bên nào; chọn sai có thể kẹt về sau. Ví dụ `s1 = "ac"`, `s2 = "ab"`, `s3 = "abac"`: nếu ưu tiên lấy `a` từ `s1`, phần còn lại là `"c"` và `"ab"`, không khớp được `"bac"`, kẹt. Nhưng lấy `a`, `b` từ `s2` trước rồi `a`, `c` từ `s1` thì được. Đổi vai hai chuỗi sẽ có phản ví dụ cho quy tắc "ưu tiên `s2`", nên không có quy tắc chọn cố định nào đúng.
- **Quay lui:** thử cả hai nhánh khi có xung đột. Đúng nhưng mũ, và rất nhiều nhánh quay về cùng một tình huống "đã dùng `i` ký tự của `s1` và `j` ký tự của `s2`".
- **Quan sát then chốt:** tình huống chỉ phụ thuộc cặp `(i, j)`; vị trí trong `s3` luôn là `i + j`. Vậy chỉ có `(m+1)·(n+1)` trạng thái. Đặt `ok(i, j)` = "`i` ký tự đầu của `s1` và `j` ký tự đầu của `s2` có trộn thành `i + j` ký tự đầu của `s3` không".
- **Nhìn ký tự cuối:** ký tự `s3[i+j-1]` đến từ `s1` (khi đó `s1[i-1]` phải bằng nó và `ok(i-1, j)` đúng) hoặc từ `s2` (tương tự với `ok(i, j-1)`). Đây là DP khả thi: phép kết hợp là `or`.
- Kiểm tra nhanh trước: nếu `len(s1) + len(s2) ≠ len(s3)` thì trả về sai ngay.

### Kiến thức cần có trước

- DP trên lưới ([62. Unique Paths](#p0062)): mỗi ô lấy từ ô trên và ô trái.
- DP trên hai tiền tố ([72. Edit Distance](#p0072)).
- Cuộn hàng.

### Ý tưởng và sơ đồ

Có thể hình dung như một **đường đi trên lưới**: đi xuống nghĩa là lấy một ký tự của `s1`, đi sang phải nghĩa là lấy một ký tự của `s2`. Mỗi bước chỉ hợp lệ khi ký tự lấy ra khớp với ký tự tương ứng của `s3`. Câu hỏi trở thành "có đường từ `(0, 0)` tới `(m, n)` không".

```mermaid
flowchart TD
    A["ok(i-1, j)"] -- "đi xuống: lấy s1[i-1]<br/>cần s1[i-1] == s3[i+j-1]" --> C["ok(i, j)"]
    B["ok(i, j-1)"] -- "sang phải: lấy s2[j-1]<br/>cần s2[j-1] == s3[i+j-1]" --> C
```

Ví dụ nhỏ `s1 = "ab"`, `s2 = "c"`, `s3 = "acb"`; một đường đi hợp lệ:

```mermaid
flowchart LR
    P0["(0,0)<br/>rỗng"] -- "lấy 'a' từ s1" --> P1["(1,0)<br/>'a'"]
    P1 -- "lấy 'c' từ s2" --> P2["(1,1)<br/>'ac'"]
    P2 -- "lấy 'b' từ s1" --> P3(["(2,1)<br/>'acb': đúng"])
```

Khi cuộn còn một mảng `ok` dài `n + 1`: trước khi ghi `ok[j]`, nó vẫn giữ giá trị hàng `i - 1` (đi xuống), còn `ok[j - 1]` đã là hàng `i` (sang phải).

### Các bước giải

1. Nếu độ dài không khớp, trả về `false`.
2. `ok = [false] * (n + 1)`.
3. Với `i` từ 0 tới `m`, `j` từ 0 tới `n`:
   - Ô `(0, 0)`: `ok[0] = true`.
   - Ngược lại, với `c = s3[i+j-1]`: `ok[j] = (i > 0 và ok[j] và s1[i-1] == c) hoặc (j > 0 và ok[j-1] và s2[j-1] == c)`.
4. Trả về `ok[n]`.

### Độ phức tạp

- **Thời gian:** O(m·n).
- **Bộ nhớ:** O(n), đáp ứng câu hỏi mở rộng.

### Sau bài này bạn nên biết

- Khi tham lam gặp "hai lựa chọn đều có vẻ đúng", hãy tìm một trạng thái nhỏ gọn mô tả "đã đi tới đâu" và chuyển sang DP.
- Một biến dư thừa (vị trí trong `s3`) có thể suy ra từ các biến khác (`i + j`) thì không cần đưa vào trạng thái.
- DP "có làm được không" dùng `or`; cùng khung với DP đếm (`+`) và DP tối ưu (`min`).
- Nhìn bảng DP như một đồ thị đường đi giúp tìm công thức nhanh hơn.

### Bài nâng cao gợi ý

- [72. Edit Distance](#p0072): cùng khung hai tiền tố, chuyển từ khả thi sang tối ưu.
- [115. Distinct Subsequences](#p0115): đếm số cách một chuỗi xuất hiện như dãy con của chuỗi kia.
- [1143. Longest Common Subsequence](#p1143): bài nền tảng của DP trên hai chuỗi.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0115"></a>115. Distinct Subsequences

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/distinct-subsequences/) · [Lời giải 4 ngôn ngữ](../../hard/0115-distinct-subsequences/)

### Bài toán hỏi gì

Cho hai chuỗi `s` và `t`. Đếm xem có bao nhiêu cách chọn ra một tập vị trí trong `s` (giữ nguyên thứ tự) sao cho các ký tự tại đó ghép lại đúng bằng `t`. Hai cách khác nhau nếu khác nhau ít nhất một vị trí được chọn.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con vị trí của `s`, có 2^m tập. Hoặc đệ quy "dùng hay không dùng ký tự này", vẫn là cây nhị phân cao m. Không khả thi với `s` dài 1000.
- **Nhìn vào ký tự cuối của `s`:** gọi `ways(i, j)` là số cách tạo `t[:j]` từ `s[:i]`. Với ký tự `s[i-1]` chỉ có hai khả năng:
  - **Không dùng nó:** mọi cách tạo `t[:j]` từ `s[:i-1]` vẫn còn nguyên → `ways(i-1, j)`.
  - **Dùng nó để khớp `t[j-1]`:** chỉ được khi hai ký tự bằng nhau, và khi đó phần trước phải tạo `t[:j-1]` từ `s[:i-1]` → `ways(i-1, j-1)`.
- Hai nhóm này rời nhau và phủ hết mọi cách, nên cộng lại. Đây là đúng mẫu "nhìn bước cuối" của [70. Climbing Stairs](#p0070), chỉ là trên **hai chuỗi** nên trạng thái có hai chiều, giống [72. Edit Distance](#p0072) hay [97. Interleaving String](#p0097).
- **Biên:** `ways(i, 0) = 1` (chuỗi rỗng tạo được đúng một cách: không chọn gì), `ways(0, j) = 0` với `j > 0`.
- **Nén bộ nhớ:** hàng `i` chỉ cần hàng `i-1`. Giữ một mảng `dp[j]`, và cập nhật **từ phải sang trái** để `dp[j-1]` vẫn còn là giá trị của hàng cũ.
- **Tràn số:** đáp án vừa 32 bit nhưng các ô trung gian có thể khổng lồ (ví dụ `s = "aaa...a"`, `t` kết thúc bằng chữ không có trong `s`). Vì chỉ có phép cộng số không âm, ô nào thực sự đóng góp vào đáp án thì không vượt quá đáp án; các ô khổng lồ không bao giờ chảy tới kết quả, nên tràn ở đó vô hại.

### Kiến thức cần có trước

- Khái niệm dãy con (subsequence): giữ thứ tự, không cần liên tiếp.
- DP hai chuỗi với bảng `(i, j)`: [72. Edit Distance](#p0072), [97. Interleaving String](#p0097).
- Kỹ thuật nén bảng 2D thành 1 hàng và chiều duyệt ngược (xem thêm [119. Pascal's Triangle II](#p0119)).

### Ý tưởng và sơ đồ

Mỗi ô của bảng phụ thuộc vào ô ngay trên, và (nếu ký tự khớp) ô chéo trên-trái:

```mermaid
flowchart TD
    U["ways(i-1, j)<br/>bỏ qua s[i-1]"] -- "luôn cộng" --> C["ways(i, j)"]
    D["ways(i-1, j-1)<br/>dùng s[i-1] khớp t[j-1]"] -- "chỉ khi s[i-1] == t[j-1]" --> C
```

Theo dõi mảng `dp` với `s = "babgbag"`, `t = "bag"` (dp = [rỗng, b, ba, bag]):

```mermaid
flowchart LR
    S["khởi đầu<br/>[1, 0, 0, 0]"] --> A["'b'<br/>[1, 1, 0, 0]"]
    A --> B["'a'<br/>[1, 1, 1, 0]"]
    B --> C["'b'<br/>[1, 2, 1, 0]"]
    C --> D["'g'<br/>[1, 2, 1, 1]"]
    D --> E["'b'<br/>[1, 3, 1, 1]"]
    E --> F["'a'<br/>[1, 3, 4, 1]"]
    F --> G(["'g'<br/>[1, 3, 4, 5] → 5"])
```

Ở bước `'a'` thứ hai, `dp[2]` ("ba") tăng từ 1 lên 1 + 3 = 4: mỗi trong 3 cách tạo "b" trước đó đều nối được với chữ `a` mới này. Nếu duyệt từ trái sang phải, một ký tự `b` có thể vừa tăng `dp[1]` rồi lại được dùng ngay để tăng `dp[2]` trong cùng bước, tức dùng một vị trí hai lần.

### Các bước giải

1. Tạo `dp` dài `len(t) + 1`, toàn 0, đặt `dp[0] = 1`.
2. Với mỗi ký tự `c` của `s`, cho `j` chạy từ `len(t)` về 1: nếu `t[j-1] == c` thì `dp[j] += dp[j-1]`.
3. Trả về `dp[len(t)]`.

### Độ phức tạp

- **Thời gian:** O(m · n), với m = độ dài `s`, n = độ dài `t`.
- **Bộ nhớ:** O(n) cho một hàng DP.

### Sau bài này bạn nên biết

- **DP hai chuỗi:** trạng thái `(i, j)` trên hai tiền tố, chuyển trạng thái bằng cách hỏi "ký tự cuối được dùng thế nào".
- **Đếm thì cộng, tối ưu thì lấy min/max:** cùng một khung, chỉ khác phép gộp.
- **Duyệt ngược khi nén mảng** mỗi khi ô mới cần giá trị cũ ở bên trái (giống balo 0/1).
- **Tràn số trung gian:** hiểu ô nào ảnh hưởng tới đáp án giúp quyết định có cần số lớn hay không; trong C# dùng `long` với `unchecked`, trong JS mất chính xác ở ô không dùng tới là vô hại.

### Bài nâng cao gợi ý

- [392. Is Subsequence](02-hai-con-tro.md#p0392): chỉ hỏi có hay không, giải bằng hai con trỏ; nên làm trước để nắm khái niệm dãy con.
- [1143. Longest Common Subsequence](#p1143): cùng bảng `(i, j)` trên hai chuỗi, nhưng tối ưu độ dài thay vì đếm.
- [72. Edit Distance](#p0072): DP hai chuỗi với ba phép biến đổi, mở rộng tự nhiên của cách nghĩ ở bài này.
- [940. Distinct Subsequences II](#p0940): đếm số dãy con **khác nhau** của một chuỗi, phải khéo loại trùng lặp.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0118"></a>118. Pascal's Triangle

**Độ khó:** Dễ · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/pascals-triangle/) · [Lời giải 4 ngôn ngữ](../../easy/0118-pascals-triangle/)

### Bài toán hỏi gì

Sinh ra `numRows` hàng đầu tiên của tam giác Pascal, mỗi hàng là một danh sách số nguyên.

### Cách nghĩ

- Có thể tính từng phần tử bằng công thức tổ hợp C(i, j) = i! / (j! (i-j)!), nhưng giai thừa tăng rất nhanh (dễ tràn số) và mỗi phần tử tốn nhiều phép nhân.
- **Quan sát:** tam giác Pascal được *định nghĩa* bằng quan hệ giữa hai hàng liền nhau: hai đầu luôn là 1, mỗi số bên trong bằng tổng hai số ngay phía trên nó. Đề bài đã cho sẵn công thức truy hồi, việc của ta chỉ là tính theo đúng thứ tự.
- Hàng `i` chỉ phụ thuộc hàng `i - 1`, vậy dựng lần lượt từ trên xuống. Đây là dạng **DP từ dưới lên** đơn giản nhất: kết quả của bài toán con (hàng trước) được dùng lại ngay, không tính lại.
- Vì đề yêu cầu trả về *mọi* hàng, ta giữ lại toàn bộ; bài [119. Pascal's Triangle II](#p0119) chỉ cần một hàng sẽ cho phép tiết kiệm bộ nhớ hơn.

### Kiến thức cần có trước

- Mảng hai chiều (danh sách các danh sách) với các hàng có độ dài khác nhau.
- Khái niệm tổ hợp C(n, k) giúp hiểu ý nghĩa các con số, nhưng không bắt buộc.

### Ý tưởng và sơ đồ

Mỗi số bên trong nhận giá trị từ hai số phía trên:

```mermaid
flowchart TD
    A["hàng 3: 1, 3, 3, 1"] --> B["1 + 3 = 4"]
    A --> C["3 + 3 = 6"]
    A --> D["3 + 1 = 4"]
    B --> R["hàng 4: 1, 4, 6, 4, 1"]
    C --> R
    D --> R
    E["hai đầu luôn là 1"] --> R
```

Quá trình dựng 5 hàng:

```mermaid
flowchart LR
    R0["[1]"] --> R1["[1, 1]"] --> R2["[1, 2, 1]"] --> R3["[1, 3, 3, 1]"] --> R4(["[1, 4, 6, 4, 1]"])
```

Mẹo cài đặt: tạo hàng mới toàn số 1 với độ dài `len(prev) + 1`, rồi chỉ ghi đè các vị trí bên trong. Như vậy không phải xử lý riêng hai đầu, và hàng thứ hai `[1, 1]` tự đúng vì không có vị trí bên trong nào.

### Các bước giải

1. Bắt đầu với danh sách kết quả chứa hàng `[1]`.
2. Với mỗi hàng tiếp theo, tạo mảng toàn 1 dài hơn hàng trước một phần tử.
3. Với mỗi vị trí bên trong `j`, gán `prev[j-1] + prev[j]`.
4. Thêm hàng vào kết quả, lặp tới khi đủ `numRows` hàng.

### Độ phức tạp

- **Thời gian:** O(numRows²), mỗi phần tử một phép cộng.
- **Bộ nhớ:** O(numRows²) cho chính kết quả; không cần thêm gì khác.

### Sau bài này bạn nên biết

- Khi đề cho sẵn quan hệ "giá trị này bằng tổ hợp của các giá trị trước", hãy tính theo thứ tự phụ thuộc: đó là DP.
- Khởi tạo mảng bằng giá trị biên (ở đây là 1) giúp bỏ được các nhánh `if` cho trường hợp đặc biệt.
- Số ở hàng `i`, vị trí `j` là C(i, j): tam giác Pascal xuất hiện ở nhiều bài đếm đường đi trên lưới.
- Với 30 hàng, số lớn nhất là C(29, 14) = 77.558.760, vẫn vừa số nguyên 32 bit.

### Bài nâng cao gợi ý

- [119. Pascal's Triangle II](#p0119): chỉ trả về một hàng, học cách cập nhật tại chỗ với O(k) bộ nhớ.
- [120. Triangle](#p0120): cũng là tam giác số, nhưng tìm đường đi có tổng nhỏ nhất thay vì cộng.
- [62. Unique Paths](#p0062): số đường đi trên lưới chính là một số trong tam giác Pascal; cùng kiểu truy hồi "cộng hai ô trước".

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0119"></a>119. Pascal's Triangle II

**Độ khó:** Dễ · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/pascals-triangle-ii/) · [Lời giải 4 ngôn ngữ](../../easy/0119-pascals-triangle-ii/)

### Bài toán hỏi gì

Chỉ trả về **một hàng** của tam giác Pascal theo chỉ số (đếm từ 0), và cố gắng chỉ dùng bộ nhớ cỡ độ dài hàng đó.

### Cách nghĩ

- **Cách thẳng:** dựng toàn bộ tam giác như [118. Pascal's Triangle](#p0118) rồi lấy hàng cuối. Đúng nhưng tốn O(k²) bộ nhớ cho những hàng sẽ vứt đi.
- **Bước một:** mỗi hàng chỉ cần hàng ngay trước, nên giữ hai mảng `prev` và `cur` là đủ, O(k) bộ nhớ.
- **Bước hai, câu hỏi then chốt:** có thể dùng **một mảng duy nhất**, biến hàng cũ thành hàng mới ngay tại chỗ không? Giá trị mới ở vị trí `j` cần `cũ[j-1]` và `cũ[j]`.
  - Nếu cập nhật **từ trái sang phải**, khi tới `j` thì `row[j-1]` đã bị ghi đè bằng giá trị mới: sai.
  - Nếu cập nhật **từ phải sang trái**, `row[j-1]` chưa bị đụng tới, vẫn là giá trị cũ: `row[j] += row[j-1]` là đúng.
- Đây là kỹ thuật "chọn chiều duyệt để không đọc phải giá trị vừa ghi", sẽ gặp lại ở bài balo 0/1 và ở [115. Distinct Subsequences](#p0115).

### Kiến thức cần có trước

- Bài [118. Pascal's Triangle](#p0118): quan hệ giữa hai hàng liền nhau của tam giác Pascal.
- Hiểu thứ tự đọc/ghi khi cập nhật mảng tại chỗ.

### Ý tưởng và sơ đồ

So sánh hai chiều cập nhật khi biến hàng `[1, 2, 1, 1]` (hàng 2 kèm một ô 1 dự phòng ở cuối) thành hàng 3:

```mermaid
flowchart TD
    S["mảng: [1, 2, 1, 1]<br/>đúng phải ra [1, 3, 3, 1]"] --> L["Trái sang phải"]
    S --> R["Phải sang trái"]
    L --> L1["j=1: 2+1 = 3 → [1, 3, 1, 1]"] --> L2["j=2: 1+3 = 4 ✗<br/>đọc phải số 3 vừa ghi"]
    R --> R1["j=2: 1+2 = 3 → [1, 2, 3, 1]"] --> R2(["j=1: 2+1 = 3 → [1, 3, 3, 1] ✓"])
```

Toàn bộ quá trình với `rowIndex = 4`, mảng khởi tạo toàn số 1:

```mermaid
flowchart LR
    A["[1, 1, 1, 1, 1]"] -- "i=2" --> B["[1, 2, 1, 1, 1]"]
    B -- "i=3" --> C["[1, 3, 3, 1, 1]"]
    C -- "i=4" --> D(["[1, 4, 6, 4, 1]"])
```

Khởi tạo toàn số 1 có hai lợi ích: hai đầu của mọi hàng đã đúng sẵn, và phần đuôi chưa dùng tới cũng là 1, đúng bằng phần tử cuối của hàng tiếp theo.

### Các bước giải

1. Tạo mảng `row` gồm `rowIndex + 1` số 1.
2. Với `i` từ 2 tới `rowIndex`: cho `j` chạy từ `i - 1` về 1, làm `row[j] += row[j-1]`.
3. Trả về `row`.

### Độ phức tạp

- **Thời gian:** O(k²), với k = `rowIndex`.
- **Bộ nhớ:** O(k), chỉ chính mảng kết quả.

### Sau bài này bạn nên biết

- **Nén DP xuống một mảng:** khi hàng mới chỉ phụ thuộc hàng cũ, có thể ghi đè tại chỗ, miễn là chọn đúng chiều duyệt.
- Quy tắc nhớ: ô mới cần giá trị cũ **bên trái** → duyệt **từ phải sang**; cần giá trị cũ bên phải → duyệt từ trái sang (như [120. Triangle](#p0120)).
- Có công thức trực tiếp C(k, j) = C(k, j-1) · (k - j + 1) / j cho O(k) thời gian, nhưng phép nhân trung gian cần số 64 bit.
- Giá trị lớn nhất khi `rowIndex = 33` là 1.166.803.110, vừa khít số nguyên 32 bit có dấu.

### Bài nâng cao gợi ý

- [120. Triangle](#p0120): DP trên tam giác với một mảng, nhưng chiều duyệt ngược lại vì phụ thuộc khác.
- [115. Distinct Subsequences](#p0115): DP hai chuỗi nén xuống một hàng, cũng phải duyệt từ phải sang trái.
- [416. Partition Equal Subset Sum](#p0416): balo 0/1 nén một chiều, ví dụ kinh điển của "duyệt ngược để không dùng một phần tử hai lần".

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0120"></a>120. Triangle

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/triangle/) · [Lời giải 4 ngôn ngữ](../../medium/0120-triangle/)

### Bài toán hỏi gì

Cho một tam giác số (hàng đầu có 1 số, hàng sau nhiều hơn hàng trước một số). Đi từ đỉnh xuống đáy, mỗi bước xuống hàng dưới tới ô cùng chỉ số hoặc chỉ số + 1. Tìm tổng nhỏ nhất có thể của các ô đi qua.

### Cách nghĩ

- **Tham lam thử xem:** mỗi bước chọn ô con nhỏ hơn. Sai: một số nhỏ bây giờ có thể dẫn vào vùng toàn số lớn. Ví dụ `[[1], [2, 3], [9, 9, 1]]`: tham lam đi 1 → 2 → 9 = 12, nhưng 1 → 3 → 1 = 5.
- **Vét cạn:** có 2^(n-1) đường đi, quá nhiều khi n = 200.
- **Quan sát then chốt:** cách tốt nhất để đi từ ô `(i, j)` xuống đáy **không phụ thuộc** vào việc ta đến ô đó bằng đường nào. Rất nhiều đường đi qua cùng một ô, nên tính một lần và dùng lại: đó là DP.
- Gọi `best(i, j)` là tổng nhỏ nhất từ `(i, j)` xuống đáy: `best(i, j) = tam_giac[i][j] + min(best(i+1, j), best(i+1, j+1))`. Ở hàng đáy, `best` chính là giá trị ô.
- **Vì sao đi từ dưới lên?** Đi từ trên xuống cũng được, nhưng phải xử lý hai mép (ô ở mép chỉ có một cha) và cuối cùng phải tìm min trên cả hàng đáy. Đi từ dưới lên, mọi ô đều có đủ hai con, và đáp án gom về đúng một ô: đỉnh.
- **Một mảng là đủ:** khi tính hàng `i` từ trái sang phải, `best[j]` chỉ bị ghi đè sau khi đã đọc xong `best[j]` và `best[j+1]` của hàng dưới; `best[j+1]` lúc đó vẫn là giá trị cũ.

### Kiến thức cần có trước

- DP trên lưới: [64. Minimum Path Sum](#p0064) (tổng nhỏ nhất trên lưới), [62. Unique Paths](#p0062).
- Tam giác Pascal [118. Pascal's Triangle](#p0118) để quen cấu trúc "mỗi ô nối với hai ô ở hàng kề".
- Nén DP xuống một mảng và chọn chiều duyệt (xem [119. Pascal's Triangle II](#p0119)).

### Ý tưởng và sơ đồ

Mỗi ô lấy giá trị của mình cộng với min của hai ô con đã tính:

```mermaid
flowchart TD
    C["best(i, j) = ô (i, j) + min(...)"]
    L["best(i+1, j)<br/>xuống thẳng"] --> C
    R["best(i+1, j+1)<br/>xuống chéo phải"] --> C
```

Chạy trên ví dụ `[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]`, mảng `best` sau mỗi hàng:

```mermaid
flowchart TD
    H3["đáy: best = [4, 1, 8, 3]"] --> H2["hàng 2: 6+min(4,1)=7, 5+min(1,8)=6, 7+min(8,3)=10<br/>best = [7, 6, 10, 3]"]
    H2 --> H1["hàng 1: 3+min(7,6)=9, 4+min(6,10)=10<br/>best = [9, 10, ...]"]
    H1 --> H0(["đỉnh: 2+min(9,10) = 11"])
```

Đường tối ưu là 2 → 3 → 5 → 1. Các ô đuôi của `best` (như số 3 còn sót) không bao giờ được đọc lại, nên không cần xóa.

### Các bước giải

1. Sao chép hàng cuối vào mảng `best`.
2. Với mỗi hàng `i` từ áp chót lên đỉnh, với mỗi `j` trong hàng: `best[j] = tam_giac[i][j] + min(best[j], best[j+1])`.
3. Trả về `best[0]`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô tính một lần, n là số hàng.
- **Bộ nhớ:** O(n) cho `best`; dữ liệu vào không bị sửa.

### Sau bài này bạn nên biết

- **Tham lam cục bộ không đủ** khi lựa chọn bây giờ ảnh hưởng tới lựa chọn sau; dấu hiệu của DP là các bài toán con chồng lấn ("nhiều đường đi qua cùng một ô").
- **Chọn chiều tính để công thức gọn:** đi ngược từ đích về nguồn thường xóa bỏ các trường hợp biên và gom đáp án về một ô.
- Nén DP: ô mới cần giá trị cũ ở **bên phải** → duyệt từ trái sang; ngược với [119. Pascal's Triangle II](#p0119).
- Nếu được phép sửa dữ liệu vào, có thể ghi `best` ngay vào tam giác để bộ nhớ thêm là O(1), nhưng thường không nên làm hỏng dữ liệu của người gọi.

### Bài nâng cao gợi ý

- [64. Minimum Path Sum](#p0064): tổng nhỏ nhất trên lưới chữ nhật, cùng mẫu "ô hiện tại + min hai hướng".
- [931. Minimum Falling Path Sum](#p0931): đi từ trên xuống trên ma trận vuông với ba hướng, mở rộng trực tiếp của bài này.
- [174. Dungeon Game](#p0174): DP trên lưới bắt buộc phải tính từ đích ngược về, minh họa rõ vì sao chiều tính quan trọng.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0121"></a>121. Best Time to Buy and Sell Stock

**Độ khó:** Dễ · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) · [Lời giải 4 ngôn ngữ](../../easy/0121-best-time-to-buy-and-sell-stock/)

### Bài toán hỏi gì

Cho giá cổ phiếu theo từng ngày. Chọn một ngày mua và một ngày bán **sau đó** để lãi nhiều nhất, chỉ được giao dịch một lần. Nếu không có cách nào có lãi thì trả về 0.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp (ngày mua, ngày bán) với ngày mua đứng trước, O(n²). Với 10^5 ngày là khoảng 5 tỉ cặp, quá chậm.
- **Cố định một đầu:** thay vì chọn cùng lúc hai ngày, hãy giả sử **hôm nay là ngày bán**. Khi đó câu hỏi chỉ còn: *nên mua vào ngày nào trước hôm nay?* Hiển nhiên là ngày có giá **thấp nhất** tính tới hôm nay.
- Vậy chỉ cần đi một lượt, nhớ giá thấp nhất đã gặp (`lowest`), và mỗi ngày tính lãi nếu bán hôm nay: `giá - lowest`. Lấy max của các con số đó.
- Đây cũng là một DP rất nhỏ: "đáp án cho i+1 ngày đầu = max(đáp án cho i ngày đầu, bán vào ngày i)". Trạng thái cần nhớ chỉ là hai số.
- Một góc nhìn khác: lãi khi mua ngày a bán ngày b là tổng các chênh lệch giá từng ngày giữa a và b. Bài toán trở thành tìm **đoạn con có tổng lớn nhất** trên mảng chênh lệch, đúng là [53. Maximum Subarray](#p0053) (thuật toán Kadane).

### Kiến thức cần có trước

- Duyệt mảng một lượt với biến tích lũy (min/max chạy).
- Bài [53. Maximum Subarray](#p0053) giúp thấy mối liên hệ với đoạn con tổng lớn nhất.

### Ý tưởng và sơ đồ

Với giá `[7, 1, 5, 3, 6, 4]`:

```mermaid
flowchart LR
    D0["giá 7<br/>lowest 7<br/>lãi 0"] --> D1["giá 1<br/>lowest 1<br/>lãi 0"]
    D1 --> D2["giá 5<br/>lowest 1<br/>lãi 4"]
    D2 --> D3["giá 3<br/>lowest 1<br/>lãi 2"]
    D3 --> D4["giá 6<br/>lowest 1<br/>lãi 5 ★"]
    D4 --> D5["giá 4<br/>lowest 1<br/>lãi 3"]
    D5 --> R(["best = 5"])
```

Việc xử lý mỗi ngày:

```mermaid
flowchart TD
    P["Ngày mới với giá p"] --> M["lowest = min(lowest, p)"]
    M --> G["best = max(best, p - lowest)"]
    G --> N{"Còn ngày?"}
    N -- "Có" --> P
    N -- "Không" --> R(["Trả về best"])
```

Cập nhật `lowest` trước rồi mới tính lãi cũng không sao: nếu hôm nay là giá thấp nhất thì lãi tính ra bằng 0 (mua bán cùng ngày), không bao giờ vượt `best` ban đầu là 0.

### Các bước giải

1. Đặt `lowest = prices[0]`, `best = 0`.
2. Với mỗi giá `p`: `lowest = min(lowest, p)`, rồi `best = max(best, p - lowest)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), hai biến.

### Sau bài này bạn nên biết

- Mẫu **"cố định một đầu, nhớ cái tốt nhất của phía còn lại"**: biến bài chọn cặp O(n²) thành một lượt duyệt với biến min/max chạy. Cùng họ với [1. Two Sum](01-mang-va-bang-bam.md#p0001) (nhớ giá trị đã gặp) và [11. Container With Most Water](02-hai-con-tro.md#p0011).
- Bài toán mua bán có thể đổi thành bài đoạn con tổng lớn nhất trên mảng chênh lệch.
- Đáp án tối thiểu là 0 (không giao dịch), nên khởi tạo `best = 0` chứ không phải số âm.
- Ràng buộc thứ tự (mua trước, bán sau) được đảm bảo tự nhiên vì `lowest` chỉ gồm những ngày đã qua.

### Bài nâng cao gợi ý

- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122): được giao dịch bao nhiêu lần cũng được, chuyển sang tư duy tham lam.
- [123. Best Time to Buy and Sell Stock III](#p0123): tối đa hai giao dịch, cần DP với nhiều trạng thái.
- [309. Best Time to Buy and Sell Stock with Cooldown](#p0309): thêm ngày nghỉ sau khi bán, luyện DP theo máy trạng thái.
- [53. Maximum Subarray](#p0053): đoạn con tổng lớn nhất, bài toán gốc ẩn sau góc nhìn "mảng chênh lệch".

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0123"></a>123. Best Time to Buy and Sell Stock III

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/) · [Lời giải 4 ngôn ngữ](../../hard/0123-best-time-to-buy-and-sell-stock-iii/)

### Bài toán hỏi gì

Cho giá cổ phiếu theo từng ngày, tìm lợi nhuận lớn nhất nếu được thực hiện **tối đa hai** giao dịch mua-rồi-bán, và không bao giờ giữ quá một cổ phiếu cùng lúc (phải bán xong mới được mua lại).

### Cách nghĩ

- **Ngây thơ:** chọn một điểm chia `k`, lấy lợi nhuận tốt nhất của một giao dịch trong `[0, k)` cộng với lợi nhuận tốt nhất trong `[k, n)`. Thử mọi `k` và tính lại từ đầu mỗi lần là O(n²). Có thể cải tiến bằng hai mảng tiền tố/hậu tố để đạt O(n), nhưng tốn O(n) bộ nhớ.
- **Câu hỏi then chốt:** tại mỗi ngày, ta đang ở **trạng thái** nào của kế hoạch? Chỉ có bốn mốc: đã mua lần 1, đã bán lần 1, đã mua lần 2, đã bán lần 2. Mỗi mốc chỉ phụ thuộc vào mốc ngay trước nó.
- Với mỗi mốc, ta giữ **số dư tiền mặt tốt nhất** có thể đạt được khi đang ở mốc đó. Mỗi ngày, một mốc hoặc giữ nguyên (hôm nay không làm gì), hoặc được cải thiện bằng cách thực hiện hành động của mốc đó với giá hôm nay.
- Đây là mẫu **DP máy trạng thái**: thay vì bảng `dp[ngày][số giao dịch][đang giữ?]`, ta nhận ra chỉ cần giá trị của ngày hôm trước, nên rút gọn còn bốn biến.
- **Vì sao cập nhật cùng ngày theo thứ tự vẫn đúng?** Nếu `sell1` vừa dùng `buy1` của chính hôm nay, nghĩa là mua và bán cùng ngày, lợi nhuận 0. Giao dịch "rỗng" đó không bao giờ làm kết quả tốt hơn thực tế, nên không gây sai.
- "Tối đa hai" được xử lý tự nhiên: giao dịch thứ hai có thể là giao dịch rỗng, nên `sell2 ≥ sell1`.

### Kiến thức cần có trước

- Bài một giao dịch: giữ giá thấp nhất đã gặp ([121. Best Time to Buy and Sell Stock](#p0121)).
- Bài không giới hạn giao dịch ([122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122)).
- Ý tưởng quy hoạch động: trạng thái, chuyển trạng thái, rút gọn bộ nhớ.

### Ý tưởng và sơ đồ

Bốn trạng thái nối tiếp nhau; mỗi mũi tên là một hành động với giá `p` của ngày đang xét:

```mermaid
flowchart LR
    S0(["Bắt đầu"]) -- "mua, trả p" --> B1["buy1"]
    B1 -- "bán, nhận p" --> S1["sell1"]
    S1 -- "mua lại, trả p" --> B2["buy2"]
    B2 -- "bán, nhận p" --> S2["sell2"]
    B1 -- "không làm gì" --> B1
    S1 -- "không làm gì" --> S1
    B2 -- "không làm gì" --> B2
    S2 -- "không làm gì" --> S2
```

Lần theo với `prices = [3, 3, 5, 0, 0, 3, 1, 4]` (chỉ ghi các ngày có thay đổi đáng kể):

```mermaid
flowchart LR
    D0["Ngày 0, p=3<br/>buy1=-3 sell1=0<br/>buy2=-3 sell2=0"] --> D2["Ngày 2, p=5<br/>sell1=2, sell2=2"]
    D2 --> D3["Ngày 3, p=0<br/>buy1=0, buy2=2"]
    D3 --> D5["Ngày 5, p=3<br/>sell1=3, sell2=5"]
    D5 --> D7["Ngày 7, p=4<br/>sell1=4, sell2=6"]
    D7 --> R(["Kết quả: 6"])
```

Ở ngày 3, `buy2 = sell1 - 0 = 2`: ta "tái đầu tư" khoản lãi 2 của giao dịch đầu (mua 3 bán 5) để mua ở giá 0. Đến ngày 7, bán ở giá 4 cho tổng 6.

### Các bước giải

1. Khởi tạo `buy1 = buy2 = -prices[0]`, `sell1 = sell2 = 0`.
2. Với mỗi giá `p` từ ngày thứ hai:
   - `buy1 = max(buy1, -p)`
   - `sell1 = max(sell1, buy1 + p)`
   - `buy2 = max(buy2, sell1 - p)`
   - `sell2 = max(sell2, buy2 + p)`
3. Trả về `sell2`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt qua mảng giá.
- **Bộ nhớ:** O(1), chỉ bốn biến.

### Sau bài này bạn nên biết

- Mẫu **máy trạng thái** cho các bài mua bán cổ phiếu: liệt kê các trạng thái (đang giữ / không giữ, đã dùng bao nhiêu giao dịch), viết công thức chuyển, rồi rút gọn bộ nhớ.
- Tổng quát hóa lên `k` giao dịch: dùng hai mảng `buy[1..k]`, `sell[1..k]`, mỗi `buy[j]` dựa trên `sell[j-1]`.
- Khởi tạo bằng `-prices[0]` thay vì "âm vô cực" để tránh tràn số khi cộng (đặc biệt trong C#).
- Thứ tự cập nhật trong cùng một ngày không làm sai kết quả vì giao dịch mua-bán cùng ngày có lãi bằng 0.

### Bài nâng cao gợi ý

- [188. Best Time to Buy and Sell Stock IV](#p0188): tối đa `k` giao dịch, tổng quát hóa trực tiếp bốn biến thành hai mảng.
- [309. Best Time to Buy and Sell Stock with Cooldown](#p0309): thêm trạng thái "nghỉ" sau khi bán.
- [714. Best Time to Buy and Sell Stock with Transaction Fee](#p0714): mỗi lần bán bị trừ phí, vẫn là máy hai trạng thái.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0132"></a>132. Palindrome Partitioning II

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/palindrome-partitioning-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0132-palindrome-partitioning-ii/)

### Bài toán hỏi gì

Cắt một chuỗi thành các đoạn đều là palindrome sao cho **số lần cắt ít nhất**, và trả về số lần cắt đó.

### Cách nghĩ

- **Ngây thơ:** dùng quay lui như [131. Palindrome Partitioning](09-quay-lui.md#p0131) để sinh mọi cách cắt rồi lấy cách ít đoạn nhất. Số cách cắt là cấp số mũ, không khả thi với n = 2000.
- **Nhận dạng:** chỉ cần **giá trị tối ưu**, không cần liệt kê → nghĩ tới **quy hoạch động**. Câu hỏi là nên định nghĩa trạng thái thế nào.
- **Trạng thái theo tiền tố:** `cuts[k]` = số lần cắt ít nhất cho `k` ký tự đầu. Nếu đoạn cuối của tiền tố đó là palindrome `s[l..k-1]`, chi phí là `cuts[l] + 1`. Vậy `cuts[k] = min(cuts[l] + 1)` trên mọi `l` mà `s[l..k-1]` là palindrome.
- **Mẹo khởi tạo:** đặt `cuts[0] = -1`. Khi cả tiền tố là palindrome, `cuts[0] + 1 = 0`, đúng là không cần cắt. Một con số "giả" giúp bỏ được trường hợp đặc biệt.
- **Câu hỏi thứ hai:** kiểm tra mọi cặp `(l, k)` cần bảng `pal` O(n²) bộ nhớ như bài 131. Có cách nào không cần lưu bảng? Thay vì **hỏi** "đoạn này có phải palindrome không", hãy **sinh ra** mọi palindrome: từ mỗi tâm, mở rộng sang hai bên khi hai đầu còn bằng nhau (một lần cho độ dài lẻ, một lần cho độ dài chẵn). Mỗi palindrome `s[l..r]` tìm được thì cập nhật `cuts[r+1]` từ `cuts[l]`.
- **Vì sao thứ tự đúng?** Duyệt tâm từ trái sang phải. Mọi palindrome kết thúc trước vị trí `l` có tâm nằm trước tâm hiện tại, nên `cuts[l]` đã là giá trị cuối cùng khi được dùng.
- Kết quả: O(n²) thời gian nhưng chỉ O(n) bộ nhớ.

### Kiến thức cần có trước

- Mở rộng từ tâm để tìm palindrome ([5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005)).
- Quy hoạch động trên tiền tố, kiểu "đoạn cuối là gì?" ([139. Word Break](#p0139)).
- Bài liệt kê mọi cách cắt ([131. Palindrome Partitioning](09-quay-lui.md#p0131)).

### Ý tưởng và sơ đồ

Quan hệ phụ thuộc: một palindrome `s[l..r]` nối `cuts[l]` sang `cuts[r+1]`:

```mermaid
flowchart LR
    CL["cuts[l]<br/>tiền tố trước đoạn"] -- "+ 1 lần cắt" --> CR["cuts[r+1]"]
    P["s[l..r] là palindrome<br/>(tìm bằng mở rộng từ tâm)"] --> CR
```

Lần theo với `s = "aab"`, ban đầu `cuts = [-1, 0, 1, 2]`:

```mermaid
flowchart TD
    C0["tâm 0: 'a' (0..0)<br/>cuts[1] = min(0, -1 + 1) = 0"] --> C01["tâm giữa 0 và 1: 'aa' (0..1)<br/>cuts[2] = min(1, -1 + 1) = 0"]
    C01 --> C1["tâm 1: 'a' (1..1)<br/>cuts[2] = min(0, 0 + 1) = 0"]
    C1 --> C2["tâm 2: 'b' (2..2)<br/>cuts[3] = min(2, 0 + 1) = 1"]
    C2 --> R(["Kết quả cuts[3] = 1: aa | b"])
```

### Các bước giải

1. Khởi tạo `cuts[k] = k - 1` với `k = 0..n` (cắt giữa mọi ký tự; `-1` cho tiền tố rỗng).
2. Với mỗi tâm `c`, xét hai cửa sổ ban đầu `(c, c)` và `(c, c + 1)`:
   - khi `l ≥ 0`, `r < n` và `s[l] == s[r]`: cập nhật `cuts[r + 1] = min(cuts[r + 1], cuts[l] + 1)`, rồi `l--`, `r++`.
3. Trả về `cuts[n]`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi tâm mở rộng tối đa n bước.
- **Bộ nhớ:** O(n) cho mảng `cuts`.

### Sau bài này bạn nên biết

- "Liệt kê" → quay lui; "tối ưu" → quy hoạch động. Cùng một bài toán có thể đổi hẳn kỹ thuật chỉ vì câu hỏi khác.
- DP tiền tố với câu hỏi "**đoạn cuối** là gì?" dùng được cho rất nhiều bài chia chuỗi/mảng.
- Giá trị khởi tạo `-1` cho tiền tố rỗng giúp tránh trường hợp đặc biệt.
- **Sinh** các đối tượng hợp lệ (palindrome) thay vì **kiểm tra** mọi ứng viên có thể tiết kiệm cả bộ nhớ lẫn thời gian.
- Phải xét **cả tâm lẻ lẫn tâm chẵn**, nếu không sẽ bỏ sót palindrome độ dài chẵn như `"aa"`.

### Bài nâng cao gợi ý

- [1278. Palindrome Partitioning III](#p1278): được đổi ký tự và phải chia đúng `k` đoạn; DP hai chiều.
- [647. Palindromic Substrings](#p0647): đếm palindrome bằng chính kỹ thuật mở rộng từ tâm.
- [139. Word Break](#p0139): cùng khung DP tiền tố, điều kiện là đoạn cuối nằm trong từ điển.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0139"></a>139. Word Break

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Dynamic Programming, Trie, Memoization, Brute-Force Search · [Đề bài trên LeetCode](https://leetcode.com/problems/word-break/) · [Lời giải 4 ngôn ngữ](../../medium/0139-word-break/)

### Bài toán hỏi gì

Cho một chuỗi `s` và một danh sách từ điển. Hỏi có thể cắt `s` thành các mảnh liên tiếp sao cho **mỗi mảnh đều là một từ trong từ điển** hay không. Một từ được dùng nhiều lần tùy ý.

### Cách nghĩ

- **Ngây thơ (quay lui):** chọn từ đầu tiên khớp với đầu chuỗi, rồi đệ quy trên phần còn lại; nếu thất bại thì thử từ khác. Với chuỗi như `aaaa...ab` và từ điển `a, aa, aaa`, số cách cắt bùng nổ theo cấp số mũ mà cuối cùng đều thất bại vì chữ `b`.
- **Quan sát:** khi quay lui, ta gặp **cùng một phần còn lại** của chuỗi rất nhiều lần (cắt `a|aa` hay `aa|a` đều để lại cùng một hậu tố). Câu trả lời cho một hậu tố không phụ thuộc vào cách ta đi tới nó. Đó là dấu hiệu của **quy hoạch động**: bài toán con trùng lặp.
- **Chọn trạng thái:** `ok[i]` = tiền tố độ dài `i` (tức `s[0..i)`) có cắt được hay không. `ok[0] = true` (chuỗi rỗng).
- **Chuyển trạng thái:** tiền tố độ dài `i` cắt được khi và chỉ khi **mảnh cuối cùng** là một từ `w` khớp với `s[i-|w|..i)` và phần trước nó cắt được: `ok[i] = OR( ok[i - |w|] và s[i-|w|..i) ∈ từ điển )`.
- **Tối ưu nhỏ:** thay vì thử mọi điểm cắt `j < i` (O(n²) lần tra chuỗi), chỉ thử các **độ dài từ khác nhau** trong từ điển, vì mảnh cuối bắt buộc là một từ. Từ điển thường có ít độ dài khác nhau.
- Đặt từ điển vào **tập băm** để tra mảnh trong O(độ dài mảnh).

### Kiến thức cần có trước

- Quy hoạch động trên tiền tố của chuỗi, giống [91. Decode Ways](#p0091) (mỗi bước nhìn lại một vài vị trí).
- Tập băm và thao tác cắt chuỗi con.
- Quay lui có ghi nhớ (memoization): hai cách nhìn cùng một lời giải.

### Ý tưởng và sơ đồ

Với `s = "leetcode"`, từ điển `{leet, code}` (độ dài 4):

```mermaid
flowchart LR
    O0["ok[0] = true<br/>chuỗi rỗng"] -- "s[0..4) = 'leet' có trong từ điển" --> O4["ok[4] = true"]
    O4 -- "s[4..8) = 'code' có trong từ điển" --> O8(["ok[8] = true<br/>Trả về true"])
```

Các `ok[i]` khác (i = 1, 2, 3, 5, 6, 7) đều sai vì không có từ nào kết thúc đúng ở đó với phần trước cắt được.

Ví dụ thất bại `s = "catsandog"`, từ điển `{cats, dog, sand, and, cat}`: hai cách cắt hợp lệ đi tới vị trí 7 nhưng không cách nào đi tiếp được tới 9.

```mermaid
flowchart TD
    Z["ok[0] = true"] -- "'cat'" --> A["ok[3] = true"]
    Z -- "'cats'" --> B["ok[4] = true"]
    A -- "'sand'" --> C["ok[7] = true"]
    B -- "'and'" --> C
    C -- "'og' không phải từ" --> X(["ok[9] = false"])
```

Nút `ok[7]` được hai đường cùng đi tới: quay lui thường sẽ xét phần `"og"` hai lần, quy hoạch động chỉ xét một lần.

### Các bước giải

1. Cho các từ vào tập băm `words`; lấy danh sách các độ dài khác nhau, sắp tăng dần.
2. Tạo mảng `ok` dài `n + 1`, `ok[0] = true`.
3. Với `i` từ 1 đến `n`, với mỗi độ dài `L <= i`: nếu `ok[i - L]` và `s[i-L..i)` thuộc `words` thì đặt `ok[i] = true` và dừng thử.
4. Trả về `ok[n]`.

### Độ phức tạp

- **Thời gian:** O(n · k · m), với k là số độ dài khác nhau và m là độ dài từ dài nhất (chi phí cắt và băm chuỗi con).
- **Bộ nhớ:** O(n) cho bảng `ok`, cộng với tập từ.

### Sau bài này bạn nên biết

- Mẫu "**mảnh cuối cùng**": để biết tiền tố `i` có hợp lệ không, hãy hỏi mảnh cuối có thể là gì. Mẫu này xuất hiện ở rất nhiều bài chia chuỗi, chia mảng.
- Quay lui + ghi nhớ và quy hoạch động từ dưới lên là **hai mặt của cùng một ý tưởng**; chọn cách nào dễ viết đúng hơn.
- Duyệt theo độ dài từ (hoặc dùng **Trie** đi từ vị trí `i`) giúp tránh thử những điểm cắt vô ích.
- Bài chỉ hỏi "có hay không", nên `ok[i]` là boolean. Khi đề hỏi **liệt kê mọi cách cắt** ([140. Word Break II](#p0140)) thì trạng thái phải lưu danh sách, và độ phức tạp phụ thuộc vào kích thước đầu ra.

### Bài nâng cao gợi ý

- [140. Word Break II](#p0140): cùng bài nhưng phải liệt kê mọi câu có thể tạo ra.
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472): kiểm tra từng từ có ghép được từ các từ khác trong danh sách không; chính bài này lặp lại nhiều lần.
- [322. Coin Change](#p0322): cùng mẫu "mảnh cuối là đồng xu nào", nhưng tối ưu số lượng thay vì hỏi có/không.
- [91. Decode Ways](#p0091): quy hoạch động trên tiền tố với mảnh cuối dài 1 hoặc 2 ký tự.

### Bài liên quan (cùng tag)

- [140. Word Break II](#p0140) (Array, Dynamic Programming, Hash Table, Memoization, String, Trie)
- [691. Stickers to Spell Word](#p0691) (Array, Dynamic Programming, Hash Table, Memoization, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Hash Table, String, Trie)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Array, Dynamic Programming, Hash Table, Memoization, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String, Trie)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Dynamic Programming, String, Trie)

---

## <a id="p0140"></a>140. Word Break II

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Dynamic Programming, Backtracking, Trie, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/word-break-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0140-word-break-ii/)

### Bài toán hỏi gì

Giống [139. Word Break](#p0139): cắt chuỗi `s` thành các từ trong từ điển. Nhưng lần này phải **liệt kê tất cả** các cách cắt, mỗi cách viết thành một câu với các từ cách nhau bởi dấu cách. Thứ tự các câu không quan trọng.

### Cách nghĩ

- **Quay lui thuần:** thử mọi từ khớp với đầu chuỗi, đệ quy trên phần còn lại, khi hết chuỗi thì ghi lại câu đang xây. Đúng, nhưng cũng như [139. Word Break](#p0139), ta có thể đi vào cùng một hậu tố rất nhiều lần và mỗi lần lại tính lại từ đầu, kể cả những hậu tố **không cắt được** (ví dụ `aaaa...ab`).
- **Câu hỏi then chốt:** kết quả của một hậu tố `s[start..]` có phụ thuộc vào việc ta đã cắt phần trước như thế nào không? Không. Vậy hãy định nghĩa hàm `sentencesFrom(start)` trả về **danh sách mọi câu** tạo được từ hậu tố đó, và **ghi nhớ** theo `start`.
- Khi đó: `sentencesFrom(start)` = với mỗi từ `w` khớp tại `start`, ghép `w` vào đầu mỗi câu của `sentencesFrom(start + |w|)`. Trường hợp cơ sở: hết chuỗi thì trả về một câu rỗng `[""]` (chứ không phải danh sách rỗng, nếu không sẽ không câu nào được ghép).
- Hậu tố không cắt được trả về danh sách rỗng và được ghi nhớ, nên nhánh chết bị cắt ngay ở lần gặp thứ hai.
- **Lưu ý về độ phức tạp:** số câu có thể tăng theo cấp số mũ (ví dụ `aaaa...` với từ điển `a, aa`), nên không thuật toán nào nhanh hơn kích thước đầu ra. Ghi nhớ chỉ đảm bảo ta không tính lại những phần dùng chung. Một biến thể hay gặp: chạy DP của [139. Word Break](#p0139) trước để biết hậu tố nào cắt được, rồi chỉ quay lui vào những nhánh đó.

### Kiến thức cần có trước

- Lời giải quy hoạch động của [139. Word Break](#p0139).
- Quay lui sinh mọi lời giải (xem [131. Palindrome Partitioning](09-quay-lui.md#p0131) về chia chuỗi thành các mảnh).
- Ghi nhớ kết quả hàm đệ quy bằng bảng băm hoặc mảng theo tham số.

### Ý tưởng và sơ đồ

Với `s = "catsanddog"`, từ điển `{cat, cats, and, sand, dog}`. Cây gọi đệ quy theo vị trí bắt đầu:

```mermaid
flowchart TD
    R["sentencesFrom(0)"] -- "'cat'" --> A["sentencesFrom(3)"]
    R -- "'cats'" --> B["sentencesFrom(4)"]
    A -- "'sand'" --> C["sentencesFrom(7)"]
    B -- "'and'" --> C2["sentencesFrom(7)<br/>lấy từ bộ nhớ"]
    C -- "'dog'" --> E["sentencesFrom(10) = ['']"]
    C --> CR["kết quả: ['dog']"]
    C2 --> CR
```

Kết quả được ghép ngược từ dưới lên:

```mermaid
flowchart LR
    D["từ 7: ['dog']"] --> S3["từ 3: 'sand' + ...<br/>['sand dog']"]
    D --> S4["từ 4: 'and' + ...<br/>['and dog']"]
    S3 --> S0["từ 0:<br/>'cat sand dog'<br/>'cats and dog'"]
    S4 --> S0
```

Vị trí 7 chỉ được tính một lần dù có hai đường đi tới.

### Các bước giải

1. Cho từ điển vào tập băm; tạo bảng ghi nhớ `memo` theo vị trí bắt đầu.
2. Định nghĩa `sentencesFrom(start)`:
   - Nếu `start == n`, trả về `[""]`.
   - Nếu `start` đã có trong `memo`, trả về kết quả đã lưu.
   - Với mỗi `end` từ `start + 1` đến `n`: nếu `s[start..end)` là một từ, với mỗi câu `rest` của `sentencesFrom(end)`, thêm `word` (nếu `rest` rỗng) hoặc `word + " " + rest` vào kết quả.
   - Lưu kết quả vào `memo[start]` rồi trả về.
3. Trả về `sentencesFrom(0)`.

### Độ phức tạp

- **Thời gian:** O(n² + S), trong đó S là tổng độ dài các câu được tạo ra: mỗi vị trí được mở rộng một lần với tối đa n điểm cắt, còn chi phí ghép chuỗi bị chặn bởi kích thước đầu ra (và các danh sách trung gian).
- **Bộ nhớ:** O(n + S) cho bảng ghi nhớ và ngăn xếp đệ quy.

### Sau bài này bạn nên biết

- Khi đề chuyển từ "có hay không / đếm" sang "**liệt kê tất cả**", trạng thái DP chuyển từ boolean/số sang **danh sách lời giải**, và độ phức tạp bị chi phối bởi đầu ra.
- Trường hợp cơ sở của bài liệt kê là "**một lời giải rỗng**" `[""]`, không phải "không có lời giải" `[]`. Nhầm hai thứ này là lỗi rất hay gặp.
- Ghi nhớ cả **kết quả rỗng** để cắt tỉa những nhánh chắc chắn thất bại.
- Có thể đổi chiều: tính `ok[]` của [139. Word Break](#p0139) trước, chỉ đệ quy vào vị trí cắt được.

### Bài nâng cao gợi ý

- [139. Word Break](#p0139): phiên bản chỉ hỏi có cắt được không.
- [131. Palindrome Partitioning](09-quay-lui.md#p0131): liệt kê mọi cách chia chuỗi thành các mảnh đối xứng; cùng khung quay lui.
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472): kiểm tra mỗi từ có ghép được từ các từ khác không, thường dùng Trie hoặc DP.
- [212. Word Search II](16-cay-tien-to-trie.md#p0212): dùng Trie để tìm nhiều từ cùng lúc, kỹ thuật cũng giúp tăng tốc bài này.

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Array, Dynamic Programming, Hash Table, Memoization, String, Trie)
- [691. Stickers to Spell Word](#p0691) (Array, Backtracking, Dynamic Programming, Hash Table, Memoization, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Hash Table, String, Trie)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Backtracking, Dynamic Programming, Hash Table, String)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Array, Dynamic Programming, Hash Table, Memoization, String)
- [212. Word Search II](16-cay-tien-to-trie.md#p0212) (Array, Backtracking, String, Trie)

---

## <a id="p0152"></a>152. Maximum Product Subarray

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-product-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/0152-maximum-product-subarray/)

### Bài toán hỏi gì

Trong một mảng số nguyên (có thể âm, có thể bằng 0), chọn một đoạn con liên tiếp, khác rỗng, sao cho **tích** các phần tử của nó lớn nhất. Trả về tích đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[i, j]`, tính tích tăng dần theo `j`: O(n²). Chạy được với n nhỏ nhưng không tận dụng cấu trúc bài toán.
- **Liên tưởng đầu tiên:** bài này giống [53. Maximum Subarray](#p0053) (tổng lớn nhất), vốn giải bằng Kadane: "đoạn tốt nhất **kết thúc tại** `i`" bằng `max(nums[i], tốt_nhất_tại_(i-1) + nums[i])`. Thử thay `+` bằng `*` thì sao?
- **Chỗ hỏng:** với tổng, đoạn kết thúc tại `i-1` có tổng lớn nhất luôn là ứng viên tốt nhất để nối dài. Với tích thì **không**: một số âm biến tích nhỏ nhất (rất âm) thành tích lớn nhất. Ví dụ `[-2, 3, -4]`: tại `3` tích lớn nhất là `3`, nhưng đáp án `24` lại đến từ tích **nhỏ nhất** `-6` nhân với `-4`.
- **Quan sát then chốt:** hãy nhớ **cả hai** đầu: tích lớn nhất và tích nhỏ nhất của đoạn kết thúc tại `i`. Khi gặp `x`:
  - Tích lớn nhất mới là lớn nhất trong `{x, maxCũ·x, minCũ·x}`.
  - Tích nhỏ nhất mới là nhỏ nhất trong cùng ba giá trị đó.
- Số 0 không cần xử lý riêng: lựa chọn "chỉ lấy `x`" chính là "bắt đầu đoạn mới", nên sau số 0 hai giá trị tự động reset.
- Cài đặt gọn: nếu `x < 0` thì **hoán đổi** `max` và `min` trước, rồi cập nhật như với số dương.

### Kiến thức cần có trước

- Thuật toán Kadane cho tổng đoạn con lớn nhất ([53. Maximum Subarray](#p0053)).
- Tư duy quy hoạch động "trạng thái kết thúc tại vị trí `i`".
- Quy tắc dấu của phép nhân: âm nhân âm ra dương.

### Ý tưởng và sơ đồ

Trạng thái tại mỗi vị trí là cặp `(max, min)` của các tích kết thúc tại đó. Với `nums = [2, 3, -2, 4]`:

```mermaid
flowchart LR
    A["x = 2<br/>max = 2, min = 2<br/>best = 2"] --> B["x = 3<br/>max = 6, min = 3<br/>best = 6"]
    B --> C["x = -2: đổi chỗ<br/>max = -2, min = -12<br/>best = 6"]
    C --> D["x = 4<br/>max = 4, min = -48<br/>best = 6"]
    D --> R(["Trả về 6"])
```

Với `[-2, 3, -4]` ta thấy vì sao phải giữ `min`:

```mermaid
flowchart LR
    A["x = -2<br/>max = -2, min = -2"] --> B["x = 3<br/>max = 3, min = -6"]
    B --> C["x = -4: đổi chỗ<br/>max = max(-4, -6·-4) = 24<br/>min = min(-4, 3·-4) = -12"]
    C --> R(["best = 24"])
```

Quy tắc chuyển trạng thái:

```mermaid
flowchart TD
    X["Đọc x"] --> N{"x < 0?"}
    N -- "Có" --> SW["Hoán đổi max và min"]
    N -- "Không" --> U["max = max(x, max·x)<br/>min = min(x, min·x)"]
    SW --> U
    U --> B["best = max(best, max)"]
```

### Các bước giải

1. Gán `best`, `curMax`, `curMin` bằng phần tử đầu.
2. Với mỗi phần tử tiếp theo `x`: nếu `x < 0`, hoán đổi `curMax` và `curMin`.
3. `curMax = max(x, curMax * x)`, `curMin = min(x, curMin * x)`.
4. `best = max(best, curMax)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ ba biến.

### Sau bài này bạn nên biết

- Khi phép toán có thể **đảo chiều thứ tự** (nhân với số âm), DP phải mang theo cả giá trị lớn nhất và nhỏ nhất.
- "Kết thúc tại `i`" là cách đặt trạng thái chuẩn cho bài đoạn con liên tiếp.
- Số 0 là điểm cắt tự nhiên; lựa chọn "bắt đầu lại từ `x`" đã bao gồm nó.
- Bẫy: JS có thể sinh ra `-0`; trong C# nên dùng `long` cho tích trung gian để an toàn.
- Một cách nghĩ khác cũng đúng: đáp án luôn là một **tích tiền tố** hoặc **tích hậu tố** của một đoạn không chứa 0, vì số lượng số âm chẵn thì lấy hết, lẻ thì bỏ một đầu.

### Bài nâng cao gợi ý

- [53. Maximum Subarray](#p0053): phiên bản tổng, nền tảng của Kadane.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): luyện tích tiền tố và hậu tố.
- [1567. Maximum Length of Subarray With Positive Product](#p1567): cùng lập luận về dấu, nhưng theo dõi độ dài thay vì giá trị.
- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628): lại phải nhớ cả số lớn nhất và nhỏ nhất vì âm nhân âm ra dương.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0174"></a>174. Dungeon Game

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/dungeon-game/) · [Lời giải 4 ngôn ngữ](../../hard/0174-dungeon-game/)

### Bài toán hỏi gì

Một hiệp sĩ đi từ ô trên cùng bên trái tới ô dưới cùng bên phải của một lưới, mỗi bước chỉ sang phải hoặc xuống dưới. Mỗi ô cộng hoặc trừ máu, và máu phải luôn **ít nhất là 1** tại mọi thời điểm. Tìm lượng máu ban đầu nhỏ nhất để có ít nhất một đường đi sống sót.

### Cách nghĩ

- **Ngây thơ:** thử mọi đường đi (có tới C(m+n−2, m−1) đường), với mỗi đường tính "máu thấp nhất trên đường" rồi lấy đường tốt nhất. Bùng nổ tổ hợp.
- **Thử DP đi xuôi và thấy vướng:** nếu đi từ đầu, tại mỗi ô ta cần nhớ **hai** đại lượng: máu hiện tại và mức máu thấp nhất đã chạm. Hai đại lượng này mâu thuẫn nhau: đường có máu hiện tại cao có thể đã từng xuống rất thấp, đường khác thì ngược lại. Không có một con số duy nhất nào để so sánh "đường nào tốt hơn" tại một ô, nên DP xuôi không đứng vững.
- **Câu hỏi mở khóa:** thay vì hỏi "đến đây với bao nhiêu máu", hãy hỏi **"bước vào ô này cần tối thiểu bao nhiêu máu để đi nốt tới đích?"**. Đại lượng này chỉ phụ thuộc vào phần đường **phía sau** ô đó, không phụ thuộc quá khứ. Một con số duy nhất, và càng nhỏ càng tốt: đúng thứ DP cần.
- Từ ô `(i, j)`, hiệp sĩ đi tiếp sang ô bên phải hoặc bên dưới, chọn ô đòi ít máu hơn: `next = min(need[i+1][j], need[i][j+1])`. Muốn sau khi nhận `dungeon[i][j]` còn ít nhất `next`, thì khi bước vào cần `next − dungeon[i][j]`. Nhưng máu lúc bước vào cũng phải ≥ 1, nên `need[i][j] = max(1, next − dungeon[i][j])`.
- Chính chữ `max(1, ...)` là điểm tinh tế: một bình máu lớn ở phía trước **không thể** cho phép hiệp sĩ đến với máu 0 hay âm.

### Kiến thức cần có trước

- DP trên lưới với hai hướng đi: [62. Unique Paths](#p0062), [64. Minimum Path Sum](#p0064).
- Ý tưởng DP từ dưới lên (đi ngược từ đích): [120. Triangle](#p0120).
- Rút gọn bảng DP hai chiều còn một hàng.

### Ý tưởng và sơ đồ

Mỗi ô phụ thuộc vào ô bên phải và ô bên dưới, nên ta điền bảng **từ góc dưới phải ngược lên**:

```mermaid
flowchart LR
    R["need[i][j+1]<br/>(ô bên phải)"] --> M["next = min(...)"]
    D["need[i+1][j]<br/>(ô bên dưới)"] --> M
    M --> F["need[i][j] =<br/>max(1, next - dungeon[i][j])"]
```

Lần theo với lưới mẫu `[[-2,-3,3],[-5,-10,1],[10,30,-5]]`. Bảng `need` điền từ ô (2,2) ngược về (0,0):

```mermaid
flowchart TD
    A["(2,2): -5<br/>need = max(1, 1+5) = 6"] --> B["(2,1): 30<br/>need = max(1, 6-30) = 1"]
    B --> C["(2,0): 10<br/>need = max(1, 1-10) = 1"]
    A --> D["(1,2): 1<br/>need = max(1, 6-1) = 5"]
    D --> E["(1,1): -10<br/>min(1, 5) = 1 → need = 11"]
    B --> E
    E --> F["(1,0): -5<br/>min(1, 11) = 1 → need = 6"]
    C --> F
    D --> G["(0,2): 3<br/>need = max(1, 5-3) = 2"]
    G --> H["(0,1): -3<br/>min(11, 2) = 2 → need = 5"]
    E --> H
    H --> I["(0,0): -2<br/>min(6, 5) = 5 → need = 7"]
    F --> I
    I --> R(["Đáp án: 7"])
```

Đường tối ưu là phải, phải, xuống, xuống. Bắt đầu với 7 máu, sau từng ô còn lại 5, 2, 5, 6 rồi 1: luôn ≥ 1. Với 6 máu thì không đường nào sống sót.

Vì mỗi hàng chỉ cần hàng ngay bên dưới, ta giữ một mảng `need` dài `n + 1`. Ô ảo `need[n-1] = 1` ở hàng cuối đóng vai trò "ô sau công chúa": sau ô cuối cùng hiệp sĩ vẫn phải còn ít nhất 1 máu.

### Các bước giải

1. Tạo `need` dài `n + 1`, toàn vô cực; đặt `need[n-1] = 1`.
2. Duyệt hàng `i` từ dưới lên, cột `j` từ phải sang trái:
   - `need[j] = max(1, min(need[j], need[j+1]) − dungeon[i][j])`.
3. Sau mỗi hàng, đặt lại `need[n] = ∞` (chỉ hàng cuối mới có ô ảo).
4. Trả về `need[0]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô tính một lần.
- **Bộ nhớ:** O(n), một hàng.

### Sau bài này bạn nên biết

- Khi DP xuôi cần nhớ hai đại lượng mâu thuẫn nhau, hãy thử **đảo chiều**: định nghĩa trạng thái theo "phần còn lại" thay vì "phần đã qua".
- Ràng buộc "luôn ≥ 1" biến thành phép **kẹp** `max(1, ...)` trong công thức chuyển.
- Dùng ô ảo (sentinel) ở biên giúp công thức đồng nhất, không cần nhánh riêng cho hàng cuối hay cột cuối.
- Cẩn thận tràn số nếu dùng `int.MaxValue` làm vô cực rồi trừ đi số âm (trong lời giải này không xảy ra vì mỗi ô luôn có ít nhất một hàng xóm hữu hạn).

### Bài nâng cao gợi ý

- [64. Minimum Path Sum](#p0064): cùng dạng lưới đi phải/xuống, tối thiểu tổng; so sánh để thấy vì sao bài này phải đi ngược.
- [741. Cherry Pickup](#p0741): hai lượt đi trên lưới, DP với hai người đi đồng thời.
- [1594. Maximum Non Negative Product in a Matrix](#p1594): DP lưới phải giữ cả giá trị lớn nhất và nhỏ nhất, lại một kiểu "một con số không đủ".

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)
- [542. 01 Matrix](14-do-thi-bfs-dfs.md#p0542) (Array, Dynamic Programming, Matrix)

---

## <a id="p0188"></a>188. Best Time to Buy and Sell Stock IV

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/) · [Lời giải 4 ngôn ngữ](../../hard/0188-best-time-to-buy-and-sell-stock-iv/)

### Bài toán hỏi gì

Cho giá cổ phiếu theo từng ngày và một số `k`, tìm lợi nhuận lớn nhất nếu được thực hiện **tối đa `k`** giao dịch mua-rồi-bán, không bao giờ giữ quá một cổ phiếu cùng lúc.

### Cách nghĩ

- **Đây là bài tổng quát của cả họ "mua bán cổ phiếu".** Với `k = 1` là [121. Best Time to Buy and Sell Stock](#p0121), với `k = 2` là [123. Best Time to Buy and Sell Stock III](#p0123), với `k` không giới hạn là [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122). Lời giải tốt cho bài này nên "thu gọn" về đúng các bài kia.
- **Ngây thơ:** đệ quy thử mọi lựa chọn mua/bán/không làm gì mỗi ngày: hàm mũ. Thêm ghi nhớ theo `(ngày, số giao dịch đã dùng, đang giữ?)` thì được O(n·k) trạng thái, đã ổn, nhưng có thể viết gọn hơn.
- **Câu hỏi then chốt (giống bài 123):** tại mỗi ngày, ta đang ở **mốc** nào của kế hoạch? Các mốc xếp thành chuỗi: mua lần 1, bán lần 1, mua lần 2, bán lần 2, ..., bán lần k. Với mỗi mốc, giữ **số dư tiền mặt tốt nhất** khi vừa đạt mốc đó:
  - `buy[j] = max(buy[j], sell[j−1] − p)`: hoặc đã mua lần j từ trước, hoặc hôm nay dùng tiền sau lần bán thứ j−1 để mua.
  - `sell[j] = max(sell[j], buy[j] + p)`: hoặc đã bán lần j từ trước, hoặc hôm nay bán.
- **Vì sao cập nhật tại chỗ trong cùng ngày vẫn đúng?** Nếu `sell[j]` dùng `buy[j]` vừa cập nhật hôm nay, nghĩa là mua và bán cùng ngày, lãi 0. Giao dịch rỗng đó không bao giờ tạo ra kết quả tốt hơn thực tế.
- **Quan sát tối ưu thứ hai:** một giao dịch chiếm ít nhất hai ngày khác nhau, nên với `n` ngày chỉ có tối đa `n/2` giao dịch có ích. Nếu `2k ≥ n`, giới hạn `k` không bao giờ chạm tới, bài toán trở thành [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122): cộng mọi lần giá tăng giữa hai ngày liền kề. Nhánh này vừa nhanh hơn, vừa tránh O(n·k) vô ích khi `k` rất lớn.

### Kiến thức cần có trước

- [121. Best Time to Buy and Sell Stock](#p0121), [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122), [123. Best Time to Buy and Sell Stock III](#p0123): ba bài nền của họ cổ phiếu.
- DP máy trạng thái và rút gọn bộ nhớ theo chiều thời gian.

### Ý tưởng và sơ đồ

Chuỗi trạng thái cho `k` giao dịch; mỗi mũi tên là một hành động với giá `p` của ngày đang xét, và mỗi trạng thái đều có thể "không làm gì" để giữ nguyên:

```mermaid
flowchart LR
    S0(["sell[0] = 0"]) -- "mua, trả p" --> B1["buy[1]"]
    B1 -- "bán, nhận p" --> S1["sell[1]"]
    S1 -- "mua, trả p" --> B2["buy[2]"]
    B2 -- "bán, nhận p" --> S2["sell[2]"]
    S2 -. "..." .-> BK["buy[k]"]
    BK -- "bán, nhận p" --> SK(["sell[k]"])
```

Bộ chọn chiến lược ở đầu hàm:

```mermaid
flowchart TD
    I["Đầu vào k, prices"] --> Z{"n < 2 hoặc k = 0?"}
    Z -- "Có" --> R0(["0"])
    Z -- "Không" --> G{"2k ≥ n?"}
    G -- "Có: giới hạn vô nghĩa" --> GR["Cộng mọi max(0, p[i] - p[i-1])"]
    G -- "Không" --> DP["DP buy[1..k], sell[1..k]<br/>O(n·k)"]
```

Lần theo với `k = 2`, `prices = [3, 2, 6, 5, 0, 3]`: `sell[1]` đạt 4 ở ngày giá 6 (mua 2 bán 6); ngày giá 0, `buy[2] = sell[1] − 0 = 4` (tái đầu tư khoản lãi); ngày giá 3, `sell[2] = 4 + 3 = 7`. Kết quả 7.

### Các bước giải

1. Nếu ít hơn 2 ngày hoặc `k = 0`, trả về 0.
2. Nếu `2k ≥ n`, trả về tổng các phần chênh lệch dương giữa hai ngày liền kề.
3. Khởi tạo `buy[j] = −prices[0]`, `sell[j] = 0` với mọi `j` (`sell[0] = 0` cố định).
4. Với mỗi giá `p` từ ngày thứ hai, với `j` từ 1 đến `k`: cập nhật `buy[j]` rồi `sell[j]` theo công thức trên.
5. Trả về `sell[k]`.

### Độ phức tạp

- **Thời gian:** O(n·k), hoặc O(n) khi rơi vào nhánh `2k ≥ n`.
- **Bộ nhớ:** O(k) cho hai mảng.

### Sau bài này bạn nên biết

- Mẫu **máy trạng thái** tổng quát hóa tự nhiên: bốn biến của bài 123 trở thành hai mảng độ dài `k`.
- Luôn kiểm tra xem ràng buộc có thực sự **chạm tới** không; nếu không, bỏ nó đi và dùng lời giải đơn giản hơn.
- Khởi tạo bằng `−prices[0]` thay vì âm vô cực để tránh tràn số khi cộng (quan trọng với C#).
- `sell[k]` đã bao hàm "tối đa k": các giao dịch thừa có thể là giao dịch rỗng lãi 0.

### Bài nâng cao gợi ý

- [309. Best Time to Buy and Sell Stock with Cooldown](#p0309): thêm trạng thái "nghỉ một ngày" sau khi bán.
- [714. Best Time to Buy and Sell Stock with Transaction Fee](#p0714): mỗi lần bán bị trừ phí; vẫn là máy hai trạng thái.
- [2034. Stock Price Fluctuation](15-thiet-ke-cau-truc-du-lieu.md#p2034): chuyển sang bài thiết kế cấu trúc dữ liệu theo dõi giá cổ phiếu có cập nhật.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0198"></a>198. House Robber

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/house-robber/) · [Lời giải 4 ngôn ngữ](../../medium/0198-house-robber/)

### Bài toán hỏi gì

Mỗi ngôi nhà trên một dãy phố có một số tiền. Chọn một tập nhà sao cho không có hai nhà nào kề nhau, để tổng tiền lớn nhất, và trả về tổng đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con không có hai phần tử kề nhau. Số tập như vậy tăng theo dãy Fibonacci, tức là theo hàm mũ: không khả thi.
- **Tham lam có được không?** "Lấy các nhà chẵn hoặc các nhà lẻ" sai với `[2, 1, 1, 2]` (đáp án 4 = nhà đầu + nhà cuối). "Luôn lấy nhà lớn nhất còn được phép" cũng sai với `[2, 3, 2]`: lấy 3 thì mất cả hai nhà 2, được 3 thay vì 4. Cần một cách xét có hệ thống.
- **Câu hỏi then chốt:** chỉ nhìn vào **nhà cuối cùng** của một đoạn đầu dãy. Với nó chỉ có hai lựa chọn:
  - **bỏ qua**: kết quả tốt nhất bằng kết quả tốt nhất của đoạn ngắn hơn 1 nhà;
  - **lấy**: nhà kề nó bị cấm, nên kết quả là tiền nhà này cộng kết quả tốt nhất của đoạn ngắn hơn 2 nhà.
- Từ đó có công thức `best[i] = max(best[i-1], best[i-2] + nums[i])`. Bài toán lớn được dựng từ hai bài toán nhỏ hơn, và các bài toán nhỏ bị dùng lại nhiều lần: đúng dấu hiệu của **quy hoạch động**.
- `best[i]` chỉ cần hai giá trị trước nó, nên không cần mảng: hai biến `prev2`, `prev1` là đủ, giống bài leo cầu thang [70. Climbing Stairs](#p0070).

### Kiến thức cần có trước

- Quy hoạch động cơ bản: trạng thái, công thức truy hồi, giá trị khởi đầu ([70. Climbing Stairs](#p0070)).
- Tối ưu bộ nhớ bằng "cửa sổ trượt" trên các trạng thái trước đó.

### Ý tưởng và sơ đồ

Mỗi trạng thái phụ thuộc vào hai trạng thái liền trước:

```mermaid
flowchart LR
    B2["best[i-2]"] -- "+ nums[i]<br/>(lấy nhà i)" --> M{"max"}
    B1["best[i-1]"] -- "bỏ qua nhà i" --> M
    M --> B0["best[i]"]
```

Chạy trên `nums = [2, 7, 9, 3, 1]` (cặp số là `prev2, prev1` sau khi xét nhà đó):

```mermaid
flowchart LR
    S["0, 0"] -- "x = 2" --> A["0, 2"]
    A -- "x = 7<br/>max(2, 0+7)" --> B["2, 7"]
    B -- "x = 9<br/>max(7, 2+9)" --> C["7, 11"]
    C -- "x = 3<br/>max(11, 7+3)" --> D["11, 11"]
    D -- "x = 1<br/>max(11, 11+1)" --> E["11, 12"]
    E --> R(["Đáp án 12"])
```

Đáp án 12 ứng với việc lấy các nhà 2, 9 và 1.

### Các bước giải

1. `prev2 = 0` (tốt nhất tới nhà i-2), `prev1 = 0` (tốt nhất tới nhà i-1).
2. Với mỗi giá trị `x`: `cur = max(prev1, prev2 + x)`; rồi `prev2 = prev1`, `prev1 = cur`.
3. Trả về `prev1`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- Cách đặt trạng thái **"tốt nhất cho đoạn đầu dài i"** và phân tích theo **lựa chọn ở phần tử cuối** (lấy / không lấy). Mẫu này xuất hiện ở rất nhiều bài chọn phần tử có ràng buộc.
- Khi truy hồi chỉ nhìn lại k bước, bộ nhớ giảm từ O(n) xuống O(k).
- Khởi đầu bằng 0 cho "đoạn rỗng" giúp không phải xử lý riêng mảng có 1 hoặc 2 phần tử.
- Đừng vội tin tham lam; hãy thử phản ví dụ nhỏ như `[2, 1, 1, 2]`.

### Bài nâng cao gợi ý

- [213. House Robber II](#p0213): các nhà xếp thành vòng; chạy bài này hai lần (bỏ nhà đầu hoặc bỏ nhà cuối).
- [337. House Robber III](13-cay-nhi-phan.md#p0337): các nhà là nút của cây nhị phân; quy hoạch động trên cây với hai trạng thái "lấy / không lấy" ở mỗi nút.
- [740. Delete and Earn](#p0740): gom điểm theo giá trị rồi đưa về đúng bài toán này.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0213"></a>213. House Robber II

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/house-robber-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0213-house-robber-ii/)

### Bài toán hỏi gì

Các ngôi nhà xếp thành **vòng tròn**, mỗi nhà có một số tiền. Không được lấy ở hai nhà kề nhau. Tìm tổng tiền lớn nhất có thể lấy.

### Cách nghĩ

- Nếu các nhà xếp thành hàng thẳng, đây là [198. House Robber](#p0198): quy hoạch động với hai trạng thái "nhà trước có bị lấy hay không".
- **Vòng tròn thêm đúng một ràng buộc:** nhà đầu và nhà cuối giờ là hàng xóm. Cái khó là DP tuyến tính đi từ trái sang phải, đến nhà cuối thì nó không còn nhớ nhà đầu đã bị lấy hay chưa.
- **Câu hỏi mở khóa:** thay vì làm DP nhớ thêm trạng thái, hãy hỏi *trong đáp án tối ưu, nhà đầu và nhà cuối có thể cùng bị lấy không?* Không thể. Vậy ít nhất một trong hai bị bỏ qua, và ta có đúng hai trường hợp phủ hết mọi khả năng:
  - bỏ nhà cuối: bài hàng thẳng trên `0..n-2`;
  - bỏ nhà đầu: bài hàng thẳng trên `1..n-1`.
- Đáp án là giá trị lớn hơn trong hai. Hai trường hợp có thể chồng nhau (cả hai nhà đều bỏ), điều đó không sao vì ta lấy max chứ không cộng.
- **Ca đặc biệt:** chỉ có một nhà. Cả hai đoạn đều rỗng, nhưng thực tế lấy được nhà duy nhất đó (nó không kề với ai khác). Phải xử lý riêng.
- Kỹ thuật tổng quát: **"phá vòng"** bằng cách cố định quyết định ở một điểm, biến bài vòng thành một vài bài thẳng.

### Kiến thức cần có trước

- [198. House Robber](#p0198): DP tuyến tính với hai biến `take` / `skip`.
- Quy hoạch động cơ bản kiểu "leo cầu thang" ([70. Climbing Stairs](#p0070)).

### Ý tưởng và sơ đồ

Tách vòng thành hai đoạn thẳng:

```mermaid
flowchart TD
    C["Vòng: nhà 0, 1, ..., n-1<br/>nhà 0 kề nhà n-1"] --> Q{"Nhà 0 và nhà n-1<br/>không thể cùng bị lấy"}
    Q -- "Bỏ nhà n-1" --> A["Hàng thẳng 0..n-2"]
    Q -- "Bỏ nhà 0" --> B["Hàng thẳng 1..n-1"]
    A --> M(["Đáp án = max của hai"])
    B --> M
```

DP hàng thẳng trên `[2, 7, 9, 3]` (trường hợp bỏ nhà cuối của `[2, 7, 9, 3, 1]`), với `take` là tốt nhất khi lấy nhà vừa xét, `skip` là tốt nhất khi không lấy:

```mermaid
flowchart LR
    S["take = 0, skip = 0"] --> H0["nhà 2<br/>take = 2, skip = 0"]
    H0 --> H1["nhà 7<br/>take = 7, skip = 2"]
    H1 --> H2["nhà 9<br/>take = 11, skip = 7"]
    H2 --> H3["nhà 3<br/>take = 10, skip = 11"]
    H3 --> R(["max = 11"])
```

Trường hợp còn lại `[7, 9, 3, 1]` cho 10, nên đáp án là 11.

### Các bước giải

1. Nếu chỉ có một nhà, trả về số tiền của nó.
2. Viết hàm `robLine(lo, hi)`: duyệt các nhà trong đoạn, cập nhật đồng thời `take' = skip + giá trị`, `skip' = max(take, skip)`; trả về `max(take, skip)`.
3. Trả về `max(robLine(0, n-2), robLine(1, n-1))`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt tuyến tính.
- **Bộ nhớ:** O(1), chỉ hai biến trạng thái.

### Sau bài này bạn nên biết

- **Phá vòng:** bài trên vòng tròn thường quy về vài bài trên đường thẳng bằng cách xét riêng các trường hợp ở điểm nối.
- Lập luận "hai trường hợp phủ hết mọi khả năng" là điều phải kiểm tra trước khi tin vào cách tách; chồng lấn thì không sao khi lấy max/min.
- Cập nhật hai biến **cùng lúc** (dùng biến tạm hoặc gán đồng thời), nếu không `skip` sẽ đọc phải `take` mới.
- Nhớ ca biên một phần tử, nơi cách tách tạo ra đoạn rỗng.

### Bài nâng cao gợi ý

- [337. House Robber III](13-cay-nhi-phan.md#p0337): các nhà nằm trên cây nhị phân, DP trên cây trả về cặp (lấy, không lấy).
- [740. Delete and Earn](#p0740): biến đổi khéo về đúng bài House Robber trên trục giá trị.
- [1388. Pizza With 3n Slices](#p1388): chọn đúng `n` phần không kề nhau trên vòng, dùng cùng mẹo phá vòng và thêm một chiều đếm.
- [2560. House Robber IV](https://leetcode.com/problems/house-robber-iv/): tối thiểu hóa giá trị lớn nhất bị lấy, kết hợp tìm nhị phân đáp án với tham lam.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0221"></a>221. Maximal Square

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/maximal-square/) · [Lời giải 4 ngôn ngữ](../../medium/0221-maximal-square/)

### Bài toán hỏi gì

Cho một lưới gồm các ký tự `'0'` và `'1'`, tìm diện tích của hình vuông lớn nhất mà mọi ô bên trong đều là `'1'`.

### Cách nghĩ

- **Ngây thơ:** với mỗi ô làm góc trên trái, thử mở rộng cạnh 1, 2, 3, … và kiểm tra toàn bộ hình vuông. Mỗi lần kiểm tra tốn O(k²), tổng cộng có thể lên O((m·n)²). Quá chậm.
- **Đổi góc nhìn:** thay vì hỏi "hình vuông bắt đầu ở đâu", hãy hỏi *"hình vuông lớn nhất **kết thúc** (góc dưới phải) tại ô `(i, j)` có cạnh bao nhiêu?"*. Đặt câu hỏi theo điểm kết thúc là thói quen quan trọng nhất của quy hoạch động trên lưới: nó cho phép dùng lại câu trả lời của các ô đã tính.
- **Quan sát then chốt:** một hình vuông cạnh `k` kết thúc tại `(i, j)` chứa ba hình vuông cạnh `k - 1` kết thúc tại ô **trên**, ô **trái** và ô **chéo trên trái**. Ngược lại, nếu cả ba ô đó đều có hình vuông cạnh ít nhất `k - 1` thì ghép lại với ô `(i, j)` ta được hình vuông cạnh `k`. Vì vậy:
  `dp[i][j] = min(trên, trái, chéo) + 1` nếu ô là `'1'`, ngược lại bằng 0.
- Chữ `min` ở đây là "nút cổ chai": hình vuông chỉ to được bằng phía yếu nhất trong ba hướng.
- Mỗi hàng chỉ cần hàng ngay trên, nên có thể thu bảng về **một mảng** độ dài `cols + 1`, cộng thêm một biến giữ giá trị "chéo" trước khi bị ghi đè.

### Kiến thức cần có trước

- Quy hoạch động trên lưới 2 chiều, ví dụ [62. Unique Paths](#p0062) và [64. Minimum Path Sum](#p0064).
- Kỹ thuật "cuộn mảng" (rolling array) để giảm bộ nhớ từ O(m·n) xuống O(n).
- Nhớ rằng đề trả về **diện tích**, tức bình phương cạnh.

### Ý tưởng và sơ đồ

Ô `(i, j)` phụ thuộc vào ba ô lân cận đã tính trước đó:

```mermaid
flowchart LR
    D["dp chéo<br/>(i-1, j-1)"] --> C["dp[i][j] = min + 1"]
    U["dp trên<br/>(i-1, j)"] --> C
    L["dp trái<br/>(i, j-1)"] --> C
```

Ví dụ một lưới 3×3 toàn `'1'`, bảng `dp` lần lượt điền theo hàng:

```mermaid
flowchart TD
    R0["Hàng 0: 1 1 1<br/>(biên, chỉ là 1)"] --> R1["Hàng 1: 1 2 2<br/>ô (1,1): min(1,1,1)+1 = 2"]
    R1 --> R2["Hàng 2: 1 2 3<br/>ô (2,2): min(2,2,2)+1 = 3"]
    R2 --> ANS(["Cạnh lớn nhất 3, diện tích 9"])
```

Khi cuộn về một mảng, lúc xử lý cột `j` thì `dp[j]` còn giữ giá trị hàng trên, `dp[j-1]` đã là giá trị hàng hiện tại (ô trái), còn ô chéo là giá trị cũ của `dp[j-1]` mà ta phải lưu vào biến `diag` trước khi ghi đè.

```mermaid
flowchart LR
    A["Lưu above = dp[j]<br/>(giá trị hàng trên)"] --> B{"Ô hiện tại là '1'?"}
    B -- "Có" --> C["dp[j] = min(dp[j], dp[j-1], diag) + 1<br/>cập nhật best"]
    B -- "Không" --> Z["dp[j] = 0"]
    C --> N["diag = above, sang cột kế"]
    Z --> N
```

### Các bước giải

1. Tạo mảng `dp` độ dài `cols + 1` toàn 0 (cột 0 là cột đệm), `best = 0`.
2. Với mỗi hàng: đặt `diag = 0`; duyệt `j = 1..cols`:
   - `above = dp[j]`;
   - nếu ô là `'1'`: `dp[j] = min(dp[j], dp[j-1], diag) + 1`, cập nhật `best`; ngược lại `dp[j] = 0`;
   - `diag = above`.
3. Trả về `best * best`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô tính đúng một lần với O(1) phép so sánh.
- **Bộ nhớ:** O(n) cho một hàng `dp`.

### Sau bài này bạn nên biết

- Với bài "hình lớn nhất trong lưới", hãy định nghĩa trạng thái theo **điểm kết thúc** của hình.
- Mẫu `min` của ba hướng là chữ ký của bài hình vuông; với hình chữ nhật thì không dùng được, phải chuyển sang tư duy histogram + ngăn xếp.
- Khi cuộn mảng, luôn tự hỏi "giá trị nào bị ghi đè trước khi mình cần nó?". Ở đây chính là ô chéo.
- Nhớ đổi ký tự: lưới là `'1'`/`'0'` dạng chuỗi, không phải số; so sánh nhầm kiểu là lỗi rất hay gặp.

### Bài nâng cao gợi ý

- [85. Maximal Rectangle](07-ngan-xep.md#p0085): hình chữ nhật thay vì hình vuông; cần chiều cao cột theo hàng và ngăn xếp đơn điệu.
- [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084): bài nền của [85. Maximal Rectangle](07-ngan-xep.md#p0085), hình chữ nhật lớn nhất trong histogram.
- [1277. Count Square Submatrices with All Ones](#p1277): cùng bảng `dp`, nhưng cộng tất cả giá trị lại để đếm số hình vuông.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)
- [542. 01 Matrix](14-do-thi-bfs-dfs.md#p0542) (Array, Dynamic Programming, Matrix)

---

## <a id="p0241"></a>241. Different Ways to Add Parentheses

**Độ khó:** Trung bình · **Tag:** Math, String, Dynamic Programming, Recursion, Memoization, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/different-ways-to-add-parentheses/) · [Lời giải 4 ngôn ngữ](../../medium/0241-different-ways-to-add-parentheses/)

### Bài toán hỏi gì

Cho một biểu thức gồm các số nguyên không âm và các phép `+`, `-`, `*`. Hãy liệt kê kết quả của **mọi cách đặt ngoặc** đầy đủ cho biểu thức (mỗi cách một giá trị, giữ cả giá trị trùng, thứ tự tùy ý).

### Cách nghĩ

- **Ngây thơ:** sinh mọi chuỗi có ngoặc rồi tính từng chuỗi. Việc sinh chuỗi rất rối và không cho thấy cấu trúc của bài.
- **Câu hỏi then chốt:** trong một cách đặt ngoặc, phép toán nào được thực hiện **sau cùng**? Luôn có đúng một phép như vậy, và nó chia biểu thức thành **vế trái** và **vế phải**. Hai vế được đặt ngoặc **độc lập** với nhau.
- Vậy nếu đã biết tập giá trị có thể của vế trái và vế phải, thì kết quả khi chọn phép thứ `k` làm phép cuối là mọi `a op b` với `a` thuộc vế trái, `b` thuộc vế phải. Duyệt mọi `k` là ra tất cả:

  `giá_trị(lo..hi) = { a op_k b | lo <= k < hi, a ∈ giá_trị(lo..k), b ∈ giá_trị(k+1..hi) }`

  Trường hợp cơ sở: một số đơn lẻ chỉ có đúng một giá trị.
- Đây chính là cấu trúc **cây biểu thức**: phép cuối là gốc, hai vế là hai cây con. Mỗi cách đặt ngoặc ứng với một cây nhị phân, nên số cách là **số Catalan**, giống bài đếm cây BST [96. Unique Binary Search Trees](#p0096).
- **Chia để trị + ghi nhớ:** cùng một đoạn con `(lo, hi)` được hỏi lại nhiều lần từ những cách chia khác nhau, nên lưu kết quả theo cặp chỉ số. Tách biểu thức thành mảng số và mảng phép toán trước giúp xử lý số nhiều chữ số gọn gàng và làm khóa ghi nhớ đơn giản.

### Kiến thức cần có trước

- Đệ quy chia để trị; ghi nhớ (memoization).
- Cây biểu thức và thứ tự tính toán.
- Số Catalan và bài sinh mọi cây: [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095), [96. Unique Binary Search Trees](#p0096).
- Tách chuỗi thành token (số, toán tử).

### Ý tưởng và sơ đồ

Với `2*3-4*5`, token là `nums = [2, 3, 4, 5]`, `ops = [*, -, *]`. Chọn phép cuối ở từng vị trí:

```mermaid
flowchart TD
    R["2*3-4*5"] --> K0["Phép cuối: * thứ nhất<br/>2 * (3-4*5)"]
    R --> K1["Phép cuối: -<br/>(2*3) - (4*5)"]
    R --> K2["Phép cuối: * thứ hai<br/>(2*3-4) * 5"]
    K0 --> K0R["3-4*5 có giá trị {-17, -5}<br/>⇒ {-34, -10}"]
    K1 --> K1R["{6} - {20}<br/>⇒ {-14}"]
    K2 --> K2R["2*3-4 có giá trị {-2, 2}<br/>⇒ {-10, 10}"]
    K0R --> ALL(["Tất cả: -34, -10, -14, -10, 10"])
    K1R --> ALL
    K2R --> ALL
```

Một đoạn con như `3-4*5` hay `2*3` được dùng ở nhiều nhánh; ghi nhớ giúp mỗi đoạn chỉ tính một lần. Luồng của hàm `solve(lo, hi)`:

```mermaid
flowchart TD
    S["solve(lo, hi)"] --> B{"lo == hi?"}
    B -- "Có" --> BASE(["Trả về [nums[lo]]"])
    B -- "Không" --> M{"Đã có trong bộ nhớ?"}
    M -- "Có" --> C(["Trả về kết quả đã lưu"])
    M -- "Không" --> L["Với mỗi k từ lo tới hi-1:<br/>ghép solve(lo,k) và solve(k+1,hi)<br/>bằng ops[k]"]
    L --> SV(["Lưu và trả về danh sách"])
```

### Các bước giải

1. Tách biểu thức thành `nums` (các số) và `ops` (các phép toán).
2. Định nghĩa `solve(lo, hi)` trả về danh sách mọi giá trị của đoạn `nums[lo..hi]`.
3. Cơ sở: `lo == hi` thì trả về `[nums[lo]]`.
4. Ngược lại, với mỗi `k` từ `lo` tới `hi - 1`, ghép từng `a` của `solve(lo, k)` với từng `b` của `solve(k + 1, hi)` bằng `ops[k]`.
5. Lưu kết quả theo `(lo, hi)`; đáp án là `solve(0, m)` với `m` là số phép toán.

### Độ phức tạp

- **Thời gian:** tỉ lệ với kích thước đầu ra, cỡ số Catalan C(m) với `m` phép toán; ghi nhớ đảm bảo mỗi đoạn chỉ dựng một lần. Biểu thức đầu vào ngắn nên vẫn nhỏ.
- **Bộ nhớ:** O(m²) danh sách được lưu, tổng kích thước bị chi phối bởi danh sách đáp án.

### Sau bài này bạn nên biết

- Mẫu **"chọn phần tử làm gốc / thao tác cuối"**: chia bài toán trên đoạn thành hai đoạn con độc lập. Đây là xương sống của quy hoạch động trên khoảng (interval DP).
- Khi đề yêu cầu **liệt kê** (không phải đếm), độ phức tạp không thể nhỏ hơn kích thước đầu ra; ghi nhớ chỉ tránh tính lại.
- Giá trị trùng nhau là **hợp lệ** (mỗi cách đặt ngoặc một giá trị), đừng khử trùng.
- Tách token trước khi đệ quy giúp tránh lỗi với số nhiều chữ số và làm khóa ghi nhớ gọn.

### Bài nâng cao gợi ý

- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095): sinh mọi BST, cùng cấu trúc "chọn gốc, ghép mọi cây con trái với mọi cây con phải".
- [282. Expression Add Operators](09-quay-lui.md#p0282): ngược lại, chèn phép toán vào chuỗi số; phải xử lý độ ưu tiên của `*`.
- [312. Burst Balloons](#p0312): quy hoạch động trên khoảng với ý tưởng "phần tử xử lý sau cùng".
- [1039. Minimum Score Triangulation of Polygon](#p1039): interval DP chọn điểm chia, tìm giá trị tối ưu thay vì liệt kê.

### Bài liên quan (cùng tag)

- [509. Fibonacci Number](05-toan-va-bit.md#p0509) (Dynamic Programming, Math, Memoization, Recursion)
- [1611. Minimum One Bit Operations to Make Integers Zero](05-toan-va-bit.md#p1611) (Dynamic Programming, Math, Memoization, Recursion)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Dynamic Programming, Math, Memoization, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, Recursion, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Bracket Sequences, Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Bracket Sequences, Dynamic Programming, String)

---

## <a id="p0264"></a>264. Ugly Number II

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, Dynamic Programming, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/ugly-number-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0264-ugly-number-ii/)

### Bài toán hỏi gì

Các số dương chỉ có thừa số nguyên tố 2, 3, 5 (kể cả số 1) tạo thành một dãy tăng dần. Hãy tìm số thứ `n` trong dãy đó.

### Cách nghĩ

- **Ngây thơ:** duyệt lần lượt 1, 2, 3, ... và kiểm tra từng số bằng cách của [263. Ugly Number](05-toan-va-bit.md#p0263), đếm tới số thứ n. Nhưng số xấu thưa dần: số thứ 1690 đã vượt 2 tỷ, nên phải kiểm tra hàng tỷ số. Quá chậm.
- **Đổi góc nhìn: sinh thay vì lọc.** Mọi số xấu (trừ 1) đều bằng một số xấu **nhỏ hơn** nhân với 2, 3 hoặc 5. Vậy nếu đã có danh sách số xấu theo thứ tự, các số xấu tiếp theo nằm trong ba dãy: danh sách × 2, danh sách × 3, danh sách × 5. Mỗi dãy này **tự nó đã tăng dần**.
- Bài toán trở thành **trộn ba dãy đã sắp xếp** (giống trộn trong merge sort), với điểm đặc biệt là ba dãy được sinh ra từ chính kết quả đang xây.
- Cách thứ nhất: dùng min-heap, mỗi lần lấy số nhỏ nhất `x` rồi đẩy `2x, 3x, 5x` vào (kèm tập "đã thấy" để bỏ trùng). Đúng, nhưng O(n log n) và tốn bộ nhớ cho heap.
- Cách tốt hơn: vì mỗi dãy tăng dần, chỉ cần một **con trỏ** cho mỗi dãy, chỉ vào phần tử nhỏ nhất chưa dùng. Mỗi bước lấy min của ba ứng viên. Đây vừa là hai (ba) con trỏ vừa là quy hoạch động: `ugly[k]` được tính từ các giá trị trước đó.
- **Bẫy trùng lặp:** `6 = 2·3 = 3·2` xuất hiện ở cả dãy ×2 và dãy ×3. Xử lý: tăng **mọi** con trỏ có ứng viên bằng min, không dùng `else if`.

### Kiến thức cần có trước

- Kiểm tra số xấu: [263. Ugly Number](05-toan-va-bit.md#p0263).
- Trộn hai dãy đã sắp xếp bằng hai con trỏ: [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021), [88. Merge Sorted Array](02-hai-con-tro.md#p0088).
- Ý tưởng quy hoạch động: kết quả mới dựng từ kết quả cũ.

### Ý tưởng và sơ đồ

Ba con trỏ `i2, i3, i5` cùng trỏ vào danh sách `ugly` đang xây:

```mermaid
flowchart LR
    U["ugly = [1, 2, 3, 4, 5, 6, ...]"] --> P2["i2: ugly[i2] × 2"]
    U --> P3["i3: ugly[i3] × 3"]
    U --> P5["i5: ugly[i5] × 5"]
    P2 --> M{"min của ba ứng viên"}
    P3 --> M
    P5 --> M
    M --> A["nối vào cuối ugly<br/>tăng mọi con trỏ có ứng viên = min"]
    A --> U
```

Lần theo vài bước đầu (ứng viên ghi theo thứ tự ×2, ×3, ×5):

```mermaid
flowchart TD
    S["ugly = [1]<br/>i2 = i3 = i5 = 0"] --> K1["ứng viên 2, 3, 5 → chọn 2<br/>i2 = 1"]
    K1 --> K2["ứng viên 4, 3, 5 → chọn 3<br/>i3 = 1"]
    K2 --> K3["ứng viên 4, 6, 5 → chọn 4<br/>i2 = 2"]
    K3 --> K4["ứng viên 6, 6, 5 → chọn 5<br/>i5 = 1"]
    K4 --> K5["ứng viên 6, 6, 10 → chọn 6<br/>tăng cả i2 và i3"]
    K5 --> R(["ugly = [1, 2, 3, 4, 5, 6, ...]"])
```

Bước chọn 6 cho thấy vì sao phải tăng cả hai con trỏ: nếu chỉ tăng `i2`, lần sau `i3` lại đề xuất 6 và dãy bị trùng.

### Các bước giải

1. `ugly[0] = 1`, `i2 = i3 = i5 = 0`.
2. Với `k` từ 1 tới `n - 1`:
   - tính `c2 = ugly[i2]·2`, `c3 = ugly[i3]·3`, `c5 = ugly[i5]·5`;
   - `ugly[k] = min(c2, c3, c5)`;
   - tăng mọi con trỏ có ứng viên bằng `ugly[k]`.
3. Trả về `ugly[n - 1]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước làm việc hằng số.
- **Bộ nhớ:** O(n) cho mảng `ugly`.

### Sau bài này bạn nên biết

- Khi tập cần liệt kê được **sinh ra từ chính nó** (phần tử mới = phần tử cũ × hệ số), hãy nghĩ tới trộn các dãy con đã sắp xếp với mỗi dãy một con trỏ.
- Bỏ trùng khi trộn: tăng mọi con trỏ bằng min, đừng dùng `else if`.
- Tràn số: đáp án lớn nhất vừa kiểu `int`, nhưng **ứng viên** trung gian có thể vượt `int.MaxValue`; bản C# dùng `long` cho an toàn.
- Heap + tập "đã thấy" là phương án tổng quát khi số dãy lớn hoặc không có cấu trúc đẹp.

### Bài nâng cao gợi ý

- [313. Super Ugly Number](17-sap-xep-heap-chia-de-tri.md#p0313): k thừa số nguyên tố tùy ý; mở rộng từ ba con trỏ thành k con trỏ (hoặc dùng heap).
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn k danh sách đã sắp xếp bằng heap, cùng tư duy trộn nhiều dãy.
- [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373): sinh các cặp theo thứ tự tăng bằng heap, giống phương án heap của bài này.
- [1201. Ugly Number III](05-toan-va-bit.md#p1201): định nghĩa khác (chia hết cho a, b hoặc c), giải bằng tìm kiếm nhị phân trên đáp án và bao hàm loại trừ.

### Bài liên quan (cùng tag)

- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Dynamic Programming, Hash Table, Math)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Dynamic Programming, Hash Table, Math)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Dynamic Programming, Hash Table, Math)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Dynamic Programming, Hash Table, Math)
- [2266. Count Number of Texts](#p2266) (Dynamic Programming, Hash Table, Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math)

---

## <a id="p0279"></a>279. Perfect Squares

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Breadth-First Search, Knapsack Problem, Complete Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/perfect-squares/) · [Lời giải 4 ngôn ngữ](../../medium/0279-perfect-squares/)

### Bài toán hỏi gì

Viết một số nguyên dương `n` thành tổng các số chính phương (1, 4, 9, 16, ...; được dùng lặp lại), sao cho số số hạng ít nhất. Trả về số lượng tối thiểu đó.

### Cách nghĩ

- **Tham lam không được:** lấy số chính phương lớn nhất có thể rồi lặp lại. Với `n = 12`, tham lam lấy `9 + 1 + 1 + 1` (4 số), trong khi tối ưu là `4 + 4 + 4` (3 số).
- **Thử hết bằng đệ quy:** `f(n) = 1 + min f(n - j²)`. Đúng nhưng các bài toán con lặp lại rất nhiều lần, thời gian bùng nổ.
- **Câu hỏi then chốt:** trong một cách viết tối ưu cho `i`, hãy nhìn vào **số hạng cuối cùng** `j²`. Phần còn lại `i - j²` cũng phải được viết tối ưu (nếu không, thay bằng cách tốt hơn sẽ cải thiện cả tổng). Đây là cấu trúc con tối ưu, nên quy hoạch động áp dụng được:

  `dp[i] = 1 + min(dp[i - j²])` với mọi `j` có `j² <= i`, và `dp[0] = 0`.

- Đây chính là bài **cái túi không giới hạn** (complete knapsack): "đồ vật" là các số chính phương, mỗi loại dùng bao nhiêu lần cũng được, cần tổng đúng bằng `n` với số đồ vật ít nhất. Giống hệt [322. Coin Change](#p0322) với "đồng xu" là 1, 4, 9, ...
- **Góc nhìn khác:** coi mỗi số là một đỉnh, nối `i` với `i - j²`; đáp án là đường đi ngắn nhất từ `n` về 0, tìm bằng BFS. Còn có lối tắt toán học (định lý Lagrange: mọi số là tổng của tối đa 4 số chính phương), nhưng quy hoạch động là kỹ thuật tổng quát cần nắm.

### Kiến thức cần có trước

- Quy hoạch động từ dưới lên, ví dụ [70. Climbing Stairs](#p0070).
- Bài cái túi không giới hạn / đổi tiền.
- BFS tìm đường đi ngắn nhất trên đồ thị không trọng số (cho góc nhìn thứ hai).

### Ý tưởng và sơ đồ

Sự phụ thuộc của `dp[12]` vào các ô trước (mỗi mũi tên là "trừ đi một số chính phương"):

```mermaid
flowchart LR
    D12["dp[12]"] -- "- 1" --> D11["dp[11] = 3"]
    D12 -- "- 4" --> D8["dp[8] = 2"]
    D12 -- "- 9" --> D3["dp[3] = 3"]
    D8 --> R(["dp[12] = 1 + min(3, 2, 3) = 3"])
```

Bảng `dp` nhỏ, điền từ trái sang phải (ô nào cũng chỉ cần các ô đứng trước nó):

```mermaid
flowchart LR
    A["dp[0] = 0"] --> B["dp[1] = 1<br/>1"]
    B --> C["dp[2] = 2<br/>1+1"]
    C --> D["dp[3] = 3<br/>1+1+1"]
    D --> E["dp[4] = 1<br/>4"]
    E --> F["dp[5] = 2<br/>4+1"]
    F --> G["dp[8] = 2<br/>4+4"]
    G --> H["dp[12] = 3<br/>4+4+4"]
```

### Các bước giải

1. Tạo mảng `dp` kích thước `n + 1`, `dp[0] = 0`.
2. Với `i` từ 1 tới `n`: khởi tạo `dp[i] = i` (toàn số 1, luôn hợp lệ), rồi với mỗi `j` có `j² <= i`, cập nhật `dp[i] = min(dp[i], dp[i - j²] + 1)`.
3. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(n·√n), mỗi ô thử tối đa √n số chính phương.
- **Bộ nhớ:** O(n) cho mảng `dp`.

### Sau bài này bạn nên biết

- Khi tham lam thất bại với "dùng ít phần tử nhất để tạo tổng", hãy nghĩ tới **cái túi không giới hạn**.
- Mẹo xây công thức truy hồi: cố định **lựa chọn cuối cùng** rồi hỏi phần còn lại cần gì.
- Khởi tạo bằng một cận trên an toàn (ở đây là `i`, tức toàn số 1) giúp tránh dùng giá trị vô cực.
- Quy hoạch động "ít bước nhất" thường tương đương BFS trên đồ thị trạng thái.

### Bài nâng cao gợi ý

- [322. Coin Change](#p0322): cùng mẫu cái túi không giới hạn, có thể không có lời giải.
- [518. Coin Change II](#p0518): đếm số cách thay vì tìm số ít nhất; thứ tự vòng lặp trở nên quan trọng.
- [377. Combination Sum IV](#p0377): đếm số dãy có thứ tự, so sánh với cách đếm tổ hợp của bài trên.
- [127. Word Ladder](14-do-thi-bfs-dfs.md#p0127): BFS tìm số bước ít nhất, cùng góc nhìn đồ thị với bài này.

### Bài liên quan (cùng tag)

- [322. Coin Change](#p0322) (Breadth-First Search, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [518. Coin Change II](#p0518) (Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [638. Shopping Offers](#p0638) (Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [1449. Form Largest Integer With Digits That Add up to Target](#p1449) (Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [62. Unique Paths](#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](#p0070) (Dynamic Programming, Math)

---

## <a id="p0300"></a>300. Longest Increasing Subsequence

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Dynamic Programming, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-increasing-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/0300-longest-increasing-subsequence/)

### Bài toán hỏi gì

Cho một mảng số nguyên, tìm **độ dài** của dãy con tăng ngặt dài nhất. Dãy con được chọn bằng cách xóa bớt phần tử, giữ nguyên thứ tự, không cần liên tiếp.

### Cách nghĩ

- **Vét cạn:** 2ⁿ dãy con, không khả thi.
- **Quy hoạch động O(n²):** gọi `dp[i]` là độ dài dãy tăng dài nhất **kết thúc tại** `i`. Khi đó `dp[i] = 1 + max(dp[j])` với `j < i` và `nums[j] < nums[i]`. Đáp án là `max(dp)`. Đây là lời giải chuẩn, đủ cho n vài nghìn, và là bước bắt buộc phải hiểu trước.
- **Chỗ lãng phí của DP:** với mỗi `i` ta quét lại mọi `j`. Nhưng thực ra, trong các dãy cùng độ dài, ta chỉ cần nhớ dãy có **phần tử cuối nhỏ nhất**, vì đuôi càng nhỏ càng dễ nối thêm.
- **Câu hỏi mở khóa:** *"Với mỗi độ dài k, đuôi nhỏ nhất có thể là bao nhiêu?"* Gọi mảng đó là `tails`. Nhận xét quan trọng: `tails` luôn **tăng ngặt** (một dãy dài k + 1 chứa một dãy dài k có đuôi nhỏ hơn). Mảng đã sắp xếp, nên có thể **tìm nhị phân**.
- Khi gặp `x`:
  - nếu `x` lớn hơn mọi đuôi, nó nối dài dãy dài nhất: thêm vào cuối `tails`;
  - ngược lại, tìm đuôi đầu tiên `>= x` và thay bằng `x`: ta có một dãy cùng độ dài nhưng đuôi nhỏ hơn.
- Đây là thuật toán **patience sorting** (xếp bài kiên nhẫn): mỗi phần tử của `tails` là lá bài trên cùng của một chồng.
- **Lưu ý:** `tails` không nhất thiết là một dãy con thật; chỉ **độ dài** của nó có ý nghĩa.

### Kiến thức cần có trước

- Quy hoạch động "kết thúc tại i" (như [53. Maximum Subarray](#p0053)).
- Tìm nhị phân cận dưới (lower bound) trên mảng đã sắp xếp ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)).

### Ý tưởng và sơ đồ

Phụ thuộc của DP O(n²): mỗi `dp[i]` nhìn về mọi `j` phía trước có giá trị nhỏ hơn.

```mermaid
flowchart LR
    J0["dp[j] với j < i<br/>và nums[j] < nums[i]"] -- "lấy max, cộng 1" --> I["dp[i]"]
    I --> A(["Đáp án = max của mọi dp[i]"])
```

Theo dõi `tails` với `nums = [10, 9, 2, 5, 3, 7, 101, 18]`:

```mermaid
flowchart TD
    S["tails = []"] --> A["10: thêm → [10]"]
    A --> B["9: thay 10 → [9]"]
    B --> C["2: thay 9 → [2]"]
    C --> D["5: thêm → [2, 5]"]
    D --> E["3: thay 5 → [2, 3]"]
    E --> F["7: thêm → [2, 3, 7]"]
    F --> G["101: thêm → [2, 3, 7, 101]"]
    G --> H["18: thay 101 → [2, 3, 7, 18]"]
    H --> R(["Độ dài 4"])
```

Bước thay `101` bằng `18` không đổi độ dài, nhưng nếu sau đó có số `50` thì nó nối được vào sau `18` mà không nối được vào sau `101`.

### Các bước giải

1. Khởi tạo `tails` rỗng.
2. Với mỗi `x`, tìm nhị phân chỉ số `k` nhỏ nhất mà `tails[k] >= x`.
3. Nếu `k` bằng độ dài `tails` thì thêm `x` vào cuối; ngược lại gán `tails[k] = x`.
4. Trả về độ dài `tails`.

### Độ phức tạp

- **Thời gian:** O(n log n), mỗi phần tử một lần tìm nhị phân.
- **Bộ nhớ:** O(n) cho `tails`.

### Sau bài này bạn nên biết

- Mẫu DP **"kết thúc tại i"** là điểm khởi đầu cho rất nhiều bài dãy con.
- Tối ưu DP bằng cách đổi góc nhìn: thay vì "độ dài tốt nhất tại mỗi vị trí", lưu **"giá trị tốt nhất cho mỗi độ dài"**, rồi dùng tính đơn điệu để tìm nhị phân.
- Tăng **ngặt** dùng cận dưới (`>= x`); nếu đề cho phép **không giảm**, đổi sang cận trên (`> x`). Nhầm hai cái này là lỗi kinh điển.
- Muốn khôi phục chính dãy con, phải lưu thêm chỉ số và con trỏ "phần tử trước", vì `tails` không phải là đáp án.

### Bài nâng cao gợi ý

- [334. Increasing Triplet Subsequence](11-tham-lam.md#p0334): trường hợp riêng chỉ cần độ dài 3, giải với hai biến.
- [673. Number of Longest Increasing Subsequence](#p0673): đếm số dãy dài nhất, cần DP O(n²) kèm bộ đếm.
- [354. Russian Doll Envelopes](#p0354): sắp xếp khéo theo hai chiều rồi đưa về LIS O(n log n).
- [1143. Longest Common Subsequence](#p1143): một bài dãy con kinh điển khác, DP hai chiều.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](#p0354) (Array, Binary Search, Dynamic Programming, Longest Increasing Subsequence)
- [1187. Make Array Strictly Increasing](#p1187) (Array, Binary Search, Dynamic Programming, Longest Increasing Subsequence)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Binary Search, Dynamic Programming)
- [646. Maximum Length of Pair Chain](#p0646) (Array, Dynamic Programming, Longest Increasing Subsequence)
- [673. Number of Longest Increasing Subsequence](#p0673) (Array, Dynamic Programming, Longest Increasing Subsequence)
- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718) (Array, Binary Search, Dynamic Programming)

---

## <a id="p0309"></a>309. Best Time to Buy and Sell Stock with Cooldown

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) · [Lời giải 4 ngôn ngữ](../../medium/0309-best-time-to-buy-and-sell-stock-with-cooldown/)

### Bài toán hỏi gì

Cho giá cổ phiếu theo từng ngày. Được mua bán bao nhiêu lần cũng được (mỗi lúc giữ tối đa một cổ phiếu), nhưng **ngay ngày sau khi bán thì không được mua**. Tìm lợi nhuận lớn nhất.

### Cách nghĩ

- **Từ bài gốc:** nếu không có luật nghỉ ([122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122)), cứ gom mọi lần giá tăng là xong. Luật nghỉ phá vỡ tham lam đó: bán hôm nay sẽ mất quyền mua ngày mai, nên quyết định hôm nay ảnh hưởng đến ngày sau.
- **Đệ quy có nhớ:** `f(i, đang giữ?)` = lợi nhuận tốt nhất từ ngày `i`. Nếu bán ở ngày `i`, ngày tiếp theo xét là `i + 2`. Cách này đúng, O(n), nhưng có thể gọn hơn.
- **Câu hỏi mở khóa:** *cuối mỗi ngày, ta có thể ở những "trạng thái" nào, và trạng thái hôm nay phụ thuộc gì vào hôm qua?* Có đúng ba trạng thái:
  - **hold:** đang giữ cổ phiếu;
  - **sold:** vừa bán trong hôm nay (ngày mai bắt buộc nghỉ);
  - **rest:** không giữ gì và được phép mua vào ngày mai.
- Các chuyển trạng thái tạo thành một **máy trạng thái** nhỏ; mỗi trạng thái hôm nay chỉ cần giá trị của hôm qua, nên ba biến là đủ thay cho cả bảng DP.
- Điểm tinh tế: `hold` mới chỉ được mua từ `rest` hôm qua, **không** từ `sold` hôm qua. Đó chính là cách luật nghỉ được mã hóa.

### Kiến thức cần có trước

- Họ bài mua bán cổ phiếu cơ bản: [121. Best Time to Buy and Sell Stock](#p0121) (một lần), [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (nhiều lần).
- Quy hoạch động theo trạng thái, nén bộ nhớ chỉ giữ hàng trước.

### Ý tưởng và sơ đồ

Máy trạng thái giữa hai ngày liên tiếp:

```mermaid
stateDiagram-v2
    [*] --> rest
    rest --> rest: nghỉ
    rest --> hold: mua (trừ giá)
    hold --> hold: giữ tiếp
    hold --> sold: bán (cộng giá)
    sold --> rest: ngày nghỉ bắt buộc
```

Công thức tương ứng: `sold = hold + p`, `hold = max(hold, rest - p)`, `rest = max(rest, sold_hôm_qua)`. Chạy với `prices = [1, 2, 3, 0, 2]`:

```mermaid
flowchart LR
    D0["p=1<br/>hold=-1 sold=0 rest=0"] --> D1["p=2<br/>hold=-1 sold=1 rest=0"]
    D1 --> D2["p=3<br/>hold=-1 sold=2 rest=1"]
    D2 --> D3["p=0<br/>hold=1 sold=-1 rest=2"]
    D3 --> D4["p=2<br/>hold=1 sold=3 rest=2"]
    D4 --> R(["max(sold, rest) = 3"])
```

Ở ngày giá 0, `hold = rest_hôm_qua - 0 = 1`: đã bán ở giá 2 (lãi 1), nghỉ một ngày, rồi mua lại ở 0.

### Các bước giải

1. Khởi tạo `hold = -prices[0]`, `sold = 0`, `rest = 0`.
2. Với mỗi giá `p`: lưu `prevSold = sold`; cập nhật `sold = hold + p`, `hold = max(hold, rest - p)`, `rest = max(rest, prevSold)`, tất cả dùng giá trị của hôm qua.
3. Trả về `max(sold, rest)`; kết thúc khi còn giữ cổ phiếu không bao giờ có lợi hơn.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ngày làm việc hằng số.
- **Bộ nhớ:** O(1), ba biến.

### Sau bài này bạn nên biết

- **Vẽ máy trạng thái trước khi viết DP**: mỗi trạng thái là một biến, mỗi mũi tên là một số hạng trong `max`.
- Thứ tự cập nhật rất quan trọng: phải dùng giá trị **hôm qua** (lưu `prevSold` trước khi ghi đè `sold`).
- Ràng buộc kiểu "nghỉ", "phí giao dịch", "tối đa k lần" đều được mã hóa bằng cách thêm trạng thái hoặc sửa mũi tên.

### Bài nâng cao gợi ý

- [714. Best Time to Buy and Sell Stock with Transaction Fee](#p0714): thay luật nghỉ bằng phí mỗi lần bán, chỉ còn hai trạng thái.
- [123. Best Time to Buy and Sell Stock III](#p0123): tối đa hai giao dịch, bốn trạng thái nối tiếp nhau.
- [188. Best Time to Buy and Sell Stock IV](#p0188): tối đa k giao dịch, tổng quát hóa máy trạng thái.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0312"></a>312. Burst Balloons

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/burst-balloons/) · [Lời giải 4 ngôn ngữ](../../hard/0312-burst-balloons/)

### Bài toán hỏi gì

Một hàng bóng bay mang các số. Bắn vỡ một quả được số xu bằng tích số của nó với hai quả **đang** kề bên (thiếu bên nào thì tính là 1); sau đó hai quả kề trở thành kề nhau. Tìm thứ tự bắn để tổng xu lớn nhất.

### Cách nghĩ

- **Vét cạn:** thử mọi thứ tự bắn, n! cách. Đệ quy có nhớ theo tập bóng còn lại cũng cần 2ⁿ trạng thái.
- **Thử chia đoạn theo quả bắn đầu tiên:** bắn `k` trước thì hai bên `k` lại dính vào nhau, nên bên trái và bên phải **không độc lập**. Hướng này bế tắc.
- **Câu hỏi mở khóa:** *nếu chọn quả bắn **cuối cùng** thì sao?* Xét đoạn mở `(l, r)` và chọn `k` là quả bị bắn sau cùng trong đoạn. Trong suốt quá trình bắn các quả khác, `k` vẫn đứng đó như một **bức tường**: bên trái `(l, k)` và bên phải `(k, r)` hoàn toàn độc lập. Khi đến lượt `k`, mọi quả trong đoạn đã vỡ, nên hàng xóm của nó chính là `l` và `r`, được `vals[l] * vals[k] * vals[r]` xu.
- Đây là mẫu **DP khoảng** (interval DP): `dp[l][r]` phụ thuộc các đoạn ngắn hơn bên trong, nên tính theo độ dài đoạn tăng dần.
- Đệm thêm hai quả giá trị 1 ở hai đầu để toàn hàng chính là đoạn `(0, m - 1)` và công thức không cần xét biên.

### Kiến thức cần có trước

- Quy hoạch động hai chiều, thứ tự tính theo độ dài đoạn.
- Ý tưởng chia để trị: chọn một điểm chia làm hai bài con độc lập.
- Bài DP đoạn đơn giản hơn như [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (bảng `dp[i][j]` theo độ dài).

### Ý tưởng và sơ đồ

Phụ thuộc của một ô DP: chọn `k` là quả cuối, ghép hai đoạn con độc lập:

```mermaid
flowchart TD
    LR["dp[l][r]<br/>đoạn mở (l, r)"] --> K{"Chọn k là quả bắn cuối<br/>l < k < r"}
    K --> A["dp[l][k]<br/>bên trái, độc lập"]
    K --> B["vals[l] * vals[k] * vals[r]<br/>khi k vỡ cuối cùng"]
    K --> C["dp[k][r]<br/>bên phải, độc lập"]
    A --> S(["Lấy max theo mọi k"])
    B --> S
    C --> S
```

Với `nums = [3, 1, 5, 8]`, `vals = [1, 3, 1, 5, 8, 1]`. Một thứ tự tối ưu là bắn 1, 5, 3, 8:

```mermaid
flowchart LR
    S0["[3, 1, 5, 8]"] -- "bắn 1: 3*1*5 = 15" --> S1["[3, 5, 8]"]
    S1 -- "bắn 5: 3*5*8 = 120" --> S2["[3, 8]"]
    S2 -- "bắn 3: 1*3*8 = 24" --> S3["[8]"]
    S3 -- "bắn 8: 1*8*1 = 8" --> R(["Tổng 167"])
```

Nhìn theo DP: quả cuối cùng của cả hàng là 8, hàng xóm của nó lúc đó là hai quả đệm.

### Các bước giải

1. `vals = [1] + nums + [1]`, `m = len(vals)`.
2. `dp[l][r]` = số xu tốt nhất khi bắn hết các quả nằm giữa `l` và `r`; bằng 0 khi `r - l < 2`.
3. Với độ dài `r - l` từ 2 đến `m - 1`, với mọi `l`: `dp[l][r] = max(dp[l][k] + vals[l] * vals[k] * vals[r] + dp[k][r])` với `l < k < r`.
4. Trả về `dp[0][m - 1]`.

### Độ phức tạp

- **Thời gian:** O(n³): O(n²) đoạn, mỗi đoạn thử O(n) vị trí `k`.
- **Bộ nhớ:** O(n²) cho bảng DP.

### Sau bài này bạn nên biết

- Khi chọn phần tử **đầu tiên** làm hỏng tính độc lập của bài con, hãy thử chọn phần tử **cuối cùng**.
- Mẫu DP khoảng: trạng thái `(l, r)`, điểm chia `k`, tính theo độ dài tăng dần.
- Đệm phần tử trung hòa (ở đây là 1) ở hai đầu để bỏ điều kiện biên.
- Dùng đoạn **mở** `(l, r)` (không gồm hai đầu) giúp công thức gọn: hai đầu chính là hàng xóm cuối cùng.

### Bài nâng cao gợi ý

- [1039. Minimum Score Triangulation of Polygon](#p1039): DP khoảng với đúng cấu trúc "đỉnh k cùng l và r tạo tích".
- [1000. Minimum Cost to Merge Stones](#p1000): DP khoảng có thêm ràng buộc số đống được gộp.
- [664. Strange Printer](#p0664): DP khoảng, cũng nghĩ theo thao tác cuối cùng phủ lên đoạn.
- [546. Remove Boxes](#p0546): DP khoảng nâng cao, cần thêm một chiều trạng thái.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0322"></a>322. Coin Change

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Breadth-First Search, Knapsack Problem, Complete Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/coin-change/) · [Lời giải 4 ngôn ngữ](../../medium/0322-coin-change/)

### Bài toán hỏi gì

Có một số loại đồng xu, mỗi loại dùng bao nhiêu lần cũng được. Tìm số đồng xu ít nhất để gom đủ đúng một số tiền cho trước; nếu không gom được thì trả về `-1`.

### Cách nghĩ

- **Tham lam (luôn lấy đồng to nhất) sai:** với đồng `[1, 3, 4]` và số tiền 6, tham lam cho `4 + 1 + 1` (3 đồng) trong khi `3 + 3` chỉ cần 2 đồng. Lấy đồng to trước có thể đẩy ta vào phần dư khó trả.
- **Vét cạn đệ quy:** thử mọi đồng làm đồng đầu tiên rồi giải phần còn lại. Đúng nhưng cùng một số tiền con bị giải đi giải lại vô số lần.
- **Câu hỏi mở khóa:** *"Đồng xu cuối cùng trong lời giải tối ưu của số tiền `a` là đồng nào?"* Nếu đó là đồng `c` thì phần `a - c` phía trước cũng phải được trả tối ưu (nếu không, thay nó bằng cách trả tốt hơn sẽ được lời giải tốt hơn). Đó là **cấu trúc con tối ưu**, cửa ngõ của quy hoạch động:
  `dp[a] = 1 + min(dp[a - c])` với mọi đồng `c <= a`, và `dp[0] = 0`.
- Mỗi số tiền con chỉ tính một lần, đi từ 0 lên `amount`. Đây là bài **cái túi không giới hạn** (complete knapsack) ở dạng "ít vật nhất".
- **Góc nhìn BFS:** mỗi số tiền là một đỉnh, mỗi đồng xu là một cạnh; số đồng ít nhất chính là đường đi ngắn nhất từ 0 tới `amount`. Hai cách cho cùng kết quả, DP gọn hơn.

### Kiến thức cần có trước

- Quy hoạch động một chiều, ví dụ [70. Climbing Stairs](#p0070) (leo cầu thang: `dp[i]` phụ thuộc vào vài ô trước).
- Ý tưởng "giá trị vô cùng" để đánh dấu trạng thái chưa đạt được.

### Ý tưởng và sơ đồ

Mỗi ô `dp[a]` nhìn về các ô `a - c` phía trước:

```mermaid
flowchart LR
    A1["dp[a - c1]"] -- "+1" --> D["dp[a] = min"]
    A2["dp[a - c2]"] -- "+1" --> D
    A3["dp[a - c3]"] -- "+1" --> D
```

Bảng với đồng `[1, 2, 5]`, số tiền 11:

```mermaid
flowchart LR
    Z["dp[0]=0"] --> O["dp[1]=1"] --> T["dp[2]=1"] --> H["dp[3]=2"] --> F["dp[4]=2"] --> V["dp[5]=1"]
    V --> X["dp[6]=2"] --> Y["dp[10]=2<br/>(5+5)"] --> R(["dp[11]=3<br/>(5+5+1)"])
```

Dùng `amount + 1` làm "vô cùng": không lời giải nào cần nhiều hơn `amount` đồng (đồng nhỏ nhất ít ra là 1), nên giá trị này an toàn và không gây tràn số khi cộng 1.

### Các bước giải

1. Tạo `dp` dài `amount + 1`, `dp[0] = 0`, các ô khác bằng `amount + 1`.
2. Với `a` từ 1 đến `amount`, với mỗi đồng `c <= a`: `dp[a] = min(dp[a], dp[a - c] + 1)`.
3. Nếu `dp[amount]` vẫn là `amount + 1` thì trả về `-1`, ngược lại trả về `dp[amount]`.

### Độ phức tạp

- **Thời gian:** O(amount × số loại đồng), mỗi ô xét mọi đồng một lần.
- **Bộ nhớ:** O(amount) cho mảng `dp`.

### Sau bài này bạn nên biết

- **Khi tham lam thất bại**, hãy thử định nghĩa "lời giải tốt nhất cho bài con nhỏ hơn" và hỏi "bước cuối cùng là gì".
- Mẫu **cái túi không giới hạn**: duyệt số tiền tăng dần, mỗi đồng được dùng lại vì `dp[a - c]` đã có thể chứa đồng `c`.
- Phân biệt với bài **đếm số cách**: đếm tổ hợp thì phải đặt vòng đồng xu ở ngoài để không đếm trùng thứ tự.
- Chọn giá trị "vô cùng" cẩn thận để không tràn số.

### Bài nâng cao gợi ý

- [518. Coin Change II](#p0518): đếm số cách gom tiền, nơi thứ tự hai vòng lặp trở nên quan trọng.
- [279. Perfect Squares](#p0279): cùng công thức, "đồng xu" là các số chính phương.
- [377. Combination Sum IV](#p0377): đếm số dãy (có thứ tự), đối chiếu với Coin Change II.

### Bài liên quan (cùng tag)

- [279. Perfect Squares](#p0279) (Breadth-First Search, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [518. Coin Change II](#p0518) (Array, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [638. Shopping Offers](#p0638) (Array, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [1449. Form Largest Integer With Digits That Add up to Target](#p1449) (Array, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Breadth-First Search, Dynamic Programming)
- [416. Partition Equal Subset Sum](#p0416) (Array, Dynamic Programming, Knapsack Problem)

---

## <a id="p0354"></a>354. Russian Doll Envelopes

**Độ khó:** Khó · **Tag:** Array, Binary Search, Dynamic Programming, Sorting, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/russian-doll-envelopes/) · [Lời giải 4 ngôn ngữ](../../hard/0354-russian-doll-envelopes/)

### Bài toán hỏi gì

Mỗi phong bì có chiều rộng và chiều cao. Một phong bì chỉ lọt vào phong bì khác khi nhỏ hơn **ngặt** ở cả hai chiều. Tìm số phong bì nhiều nhất có thể lồng liên tiếp vào nhau (như búp bê Nga).

### Cách nghĩ

- **Nhận diện:** một chuỗi lồng nhau, liệt kê từ nhỏ đến lớn, là một dãy **tăng ngặt theo cả hai chiều**. Bài toán "dãy tăng dài nhất" một chiều là LIS ([300. Longest Increasing Subsequence](#p0300)). Câu hỏi là làm sao bỏ bớt một chiều.
- **Bỏ một chiều bằng sắp xếp:** sắp theo chiều rộng tăng dần. Khi đó mọi chuỗi lồng nhau là một **dãy con** (giữ thứ tự) của danh sách đã sắp, và chỉ còn đòi hỏi chiều cao tăng ngặt. Bài toán trở thành LIS trên chiều cao.
- **Cái bẫy: chiều rộng bằng nhau.** Hai phong bì cùng chiều rộng không lồng được, nhưng nếu chúng được sắp theo chiều cao tăng dần, LIS sẽ chọn cả hai. Ví dụ `[6, 4]` và `[6, 7]` sẽ bị đếm sai.
- **Câu hỏi mở khóa:** *"Sắp thế nào để LIS không bao giờ lấy được hai phong bì cùng chiều rộng?"* Sắp các phong bì cùng chiều rộng theo chiều cao **giảm dần**. Trong một nhóm cùng rộng, chiều cao đi xuống, nên một dãy tăng ngặt lấy nhiều nhất một phần tử của nhóm.
- **Tốc độ:** n tới 10⁵, DP O(n²) quá chậm; dùng LIS O(n log n) với mảng `tails` và tìm nhị phân.

### Kiến thức cần có trước

- LIS bằng DP và bằng `tails` + tìm nhị phân: [300. Longest Increasing Subsequence](#p0300).
- Tìm nhị phân cận dưới: [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Sắp xếp với khóa phức hợp (tăng theo khóa này, giảm theo khóa kia).

### Ý tưởng và sơ đồ

Chuỗi biến đổi bài toán:

```mermaid
flowchart LR
    A["Lồng nhau:<br/>tăng ngặt 2 chiều"] --> B["Sắp rộng tăng,<br/>cùng rộng thì cao giảm"]
    B --> C["Chỉ còn: chiều cao<br/>tăng ngặt"]
    C --> D["LIS trên chiều cao<br/>O(n log n)"]
```

Với `[[5, 4], [6, 4], [6, 7], [2, 3]]`, sau khi sắp: `[2, 3], [5, 4], [6, 7], [6, 4]`, dãy cao `3, 4, 7, 4`:

```mermaid
flowchart TD
    S["tails = []"] --> A["3: thêm → [3]"]
    A --> B["4: thêm → [3, 4]"]
    B --> C["7: thêm → [3, 4, 7]"]
    C --> D["4: thay phần tử đầu tiên >= 4<br/>→ [3, 4, 7]"]
    D --> R(["Đáp án 3: [2,3] ⊂ [5,4] ⊂ [6,7]"])
```

Nếu sắp nhóm rộng 6 theo cao tăng (`4, 7`), dãy cao là `3, 4, 4, 7` và LIS vẫn là 3 trong ví dụ này, nhưng với `[[1, 5], [1, 6]]` nó sẽ trả 2 thay vì 1.

### Các bước giải

1. Sắp phong bì theo chiều rộng tăng; cùng chiều rộng thì chiều cao giảm.
2. Khởi tạo `tails` rỗng.
3. Với mỗi chiều cao `h`: tìm chỉ số đầu tiên `i` có `tails[i] >= h`; gán `tails[i] = h` (thêm vào cuối nếu `i` bằng độ dài).
4. Trả về độ dài `tails`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và n lần tìm nhị phân.
- **Bộ nhớ:** O(n) cho `tails`.

### Sau bài này bạn nên biết

- **Giảm chiều bằng sắp xếp:** với bài hai tiêu chí, sắp theo một tiêu chí rồi giải bài một chiều trên tiêu chí kia.
- Khi có ràng buộc **ngặt**, hãy nghĩ về phần tử bằng nhau ở chiều đã sắp; thứ tự phụ (giảm dần) là cách chặn chúng.
- Cận dưới (`>= h`) cho dãy tăng ngặt; dùng nhầm cận trên sẽ cho phép hai chiều cao bằng nhau.
- Mở rộng lên ba chiều không còn mẹo này; khi đó thường quay về DP O(n²) sau khi sắp.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](#p0300): nền tảng trực tiếp.
- [646. Maximum Length of Pair Chain](#p0646): chuỗi cặp, giải bằng tham lam sau khi sắp.
- [1626. Best Team With No Conflicts](#p1626): sắp theo một khóa rồi DP kiểu LIS có trọng số.
- [1691. Maximum Height by Stacking Cuboids](#p1691): phiên bản ba chiều, sắp rồi DP O(n²).

### Bài liên quan (cùng tag)

- [1187. Make Array Strictly Increasing](#p1187) (Array, Binary Search, Dynamic Programming, Longest Increasing Subsequence, Sorting)
- [300. Longest Increasing Subsequence](#p0300) (Array, Binary Search, Dynamic Programming, Longest Increasing Subsequence)
- [646. Maximum Length of Pair Chain](#p0646) (Array, Dynamic Programming, Longest Increasing Subsequence, Sorting)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Sorting)
- [1235. Maximum Profit in Job Scheduling](#p1235) (Array, Binary Search, Dynamic Programming, Sorting)
- [1626. Best Team With No Conflicts](#p1626) (Array, Dynamic Programming, Longest Increasing Subsequence, Sorting)

---

## <a id="p0368"></a>368. Largest Divisible Subset

**Độ khó:** Trung bình · **Tag:** Array, Math, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-divisible-subset/) · [Lời giải 4 ngôn ngữ](../../medium/0368-largest-divisible-subset/)

### Bài toán hỏi gì

Cho một tập số nguyên dương phân biệt. Chọn ra nhiều số nhất sao cho với mọi cặp số được chọn, số lớn chia hết cho số nhỏ. Trả về một tập lớn nhất bất kỳ.

### Cách nghĩ

- **Vét cạn:** thử mọi tập con (2ⁿ) và kiểm tra mọi cặp. Không khả thi với n cỡ 1000.
- **Sắp xếp trước:** sau khi sắp xếp tăng dần, một tập hợp lệ trở thành một **chuỗi** `a₁ | a₂ | a₃ | ...` (mỗi số chia hết cho số trước nó). Điều kiện "mọi cặp" nghe có vẻ phải kiểm tra O(k²) cặp.
- **Câu hỏi mở khóa:** *"Có cần kiểm tra mọi cặp không?"*. Không, vì quan hệ chia hết có tính **bắc cầu**: `a | b` và `b | c` thì `a | c`. Vậy muốn nối số `c` vào sau một chuỗi kết thúc bằng `b`, chỉ cần kiểm tra `c % b == 0`; mọi phần tử trước đó tự động chia hết `c`.
- Đến đây bài toán có hình dạng y hệt **dãy con tăng dài nhất** ([300. Longest Increasing Subsequence](#p0300)): thay điều kiện "nhỏ hơn" bằng "chia hết". Gọi `size[i]` là độ dài chuỗi dài nhất **kết thúc tại** `nums[i]`.
- Đề đòi trả về **chính tập hợp**, không chỉ độ dài, nên cần lưu thêm `prev[i]` (phần tử đứng trước trong chuỗi tốt nhất) để truy vết.

### Kiến thức cần có trước

- Quy hoạch động "kết thúc tại i" như bài dãy con tăng dài nhất.
- Kỹ thuật lưu **con trỏ cha** để khôi phục lời giải từ bảng DP.
- Tính bắc cầu của quan hệ chia hết.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 4, 8, 3, 6]`, sau khi sắp xếp: `[1, 2, 3, 4, 6, 8]`. Mỗi mũi tên là "chia hết, nối được":

```mermaid
flowchart LR
    N1["1<br/>size 1"] --> N2["2<br/>size 2"]
    N1 --> N3["3<br/>size 2"]
    N2 --> N4["4<br/>size 3"]
    N2 --> N6["6<br/>size 3"]
    N3 --> N6
    N4 --> N8["8<br/>size 4"]
    N2 --> N8
```

`8` nhận `size` lớn nhất qua `4` (size 3), nên `prev[8] = 4`. Truy vết ngược từ phần tử có `size` lớn nhất:

```mermaid
flowchart RL
    E["8 (size 4)"] -- "prev" --> D["4"]
    D -- "prev" --> C["2"]
    C -- "prev" --> B["1"]
    B --> R(["Đảo lại: [1, 2, 4, 8]"])
```

### Các bước giải

1. Sắp xếp `nums` tăng dần.
2. Với mỗi `i`: `size[i] = 1`, `prev[i] = -1`; với mọi `j < i` mà `nums[i] % nums[j] == 0` và `size[j] + 1 > size[i]`, cập nhật `size[i]` và `prev[i] = j`.
3. Ghi nhớ chỉ số `best` có `size` lớn nhất.
4. Đi theo `prev` từ `best` về `-1`, thu các phần tử, đảo ngược để được thứ tự tăng.

### Độ phức tạp

- **Thời gian:** O(n²) cho vòng lặp đôi, cộng O(n log n) để sắp xếp.
- **Bộ nhớ:** O(n) cho `size` và `prev`.

### Sau bài này bạn nên biết

- **Sắp xếp để biến quan hệ "mọi cặp" thành quan hệ "liền kề"** khi quan hệ có tính bắc cầu. Đây là mẹo then chốt của bài.
- Nhiều bài "chuỗi dài nhất" (chia hết, lồng nhau, nối từ) chỉ là LIS với điều kiện nối khác.
- Muốn trả về lời giải chứ không chỉ giá trị tối ưu: lưu **con trỏ cha** song song với bảng DP.
- Khi có nhiều đáp án đúng, đừng cố khớp một đáp án cụ thể; mọi tập lớn nhất đều được chấp nhận.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](#p0300): khuôn mẫu gốc của DP "kết thúc tại i".
- [1048. Longest String Chain](#p1048): chuỗi từ, sắp theo độ dài rồi DP, cùng tư tưởng.
- [354. Russian Doll Envelopes](#p0354): chuỗi lồng nhau hai chiều, cần sắp xếp khéo rồi đưa về LIS.
- [646. Maximum Length of Pair Chain](#p0646): chuỗi cặp số, có thể giải bằng DP hoặc tham lam.

### Bài liên quan (cùng tag)

- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Dynamic Programming, Math, Sorting)
- [1478. Allocate Mailboxes](#p1478) (Array, Dynamic Programming, Math, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Math, Sorting)
- [313. Super Ugly Number](17-sap-xep-heap-chia-de-tri.md#p0313) (Array, Dynamic Programming, Math)
- [354. Russian Doll Envelopes](#p0354) (Array, Dynamic Programming, Sorting)
- [396. Rotate Function](05-toan-va-bit.md#p0396) (Array, Dynamic Programming, Math)

---

## <a id="p0375"></a>375. Guess Number Higher or Lower II

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Minimax, Game Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/guess-number-higher-or-lower-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0375-guess-number-higher-or-lower-ii/)

### Bài toán hỏi gì

Một số bí mật nằm trong khoảng `1..n`. Mỗi lần đoán sai số `x` bạn phải trả `x` đồng và được biết số bí mật lớn hơn hay nhỏ hơn. Hỏi cần mang theo ít nhất bao nhiêu tiền để **chắc chắn** đoán ra, bất kể số bí mật là số nào.

### Cách nghĩ

- **Phản xạ đầu tiên là tìm nhị phân**, nhưng ở đây nó không tối ưu: các lần đoán có **giá khác nhau**. Đoán số lớn đắt hơn đoán số nhỏ, nên điểm chia tốt nhất thường lệch về phía các số lớn để phía đắt đỏ còn lại ít phần tử.
- **"Chắc chắn" nghĩa là gì?** Ta phải chuẩn bị cho **trường hợp xấu nhất**. Hãy tưởng tượng một đối thủ biết chiến lược của ta và luôn chọn câu trả lời làm ta tốn nhất. Đây là trò chơi **minimax**: ta chọn lần đoán để **cực tiểu**, đối thủ chọn nhánh để **cực đại**.
- **Câu hỏi mở khóa:** *"Sau một lần đoán, bài toán còn lại trông thế nào?"*. Đoán `g` trong khoảng `lo..hi` thì còn lại khoảng `lo..g-1` hoặc `g+1..hi`, cùng dạng nhưng nhỏ hơn. Đó là dấu hiệu của **quy hoạch động trên đoạn**:

  `cost(lo, hi) = min theo g của [ g + max(cost(lo, g-1), cost(g+1, hi)) ]`

- **Trường hợp cơ sở:** khoảng rỗng hoặc chỉ một số thì `cost = 0`, vì không cần đoán sai lần nào. Ta luôn giả sử lần đoán `g` là sai (đối thủ có thể làm vậy khi khoảng còn từ hai số trở lên).
- **Thứ tự tính:** đoạn con luôn ngắn hơn đoạn cha, nên tính theo **độ dài tăng dần**.

### Kiến thức cần có trước

- Bài đoán số cơ bản bằng tìm nhị phân ([374. Guess Number Higher or Lower](08-tim-kiem-nhi-phan.md#p0374)).
- Quy hoạch động trên đoạn `dp[lo][hi]`, tính theo độ dài đoạn.
- Tư duy minimax: tối ưu cho người chơi, xấu nhất từ đối thủ.

### Ý tưởng và sơ đồ

Cây minimax cho `n = 4`: ta thử mọi lần đoán đầu tiên, mỗi nhánh cộng giá lần đoán với phần còn lại tệ hơn.

```mermaid
flowchart TD
    R["cost(1, 4) = min(...) = 4"] --> G1["đoán 1: 1 + cost(2, 4)<br/>= 1 + 3 = 4"]
    R --> G2["đoán 2: 2 + max(cost(1, 1), cost(3, 4))<br/>= 2 + max(0, 3) = 5"]
    R --> G3["đoán 3: 3 + max(cost(1, 2), cost(4, 4))<br/>= 3 + max(1, 0) = 4"]
    R --> G4["đoán 4: 4 + cost(1, 3)<br/>= 4 + 2 = 6"]
```

Đoán 2 (gần "giữa" nhất theo tìm nhị phân) lại không tối ưu. Bảng DP phụ thuộc như sau: ô của một đoạn dùng các ô của đoạn ngắn hơn bên trong nó.

```mermaid
flowchart LR
    A["Độ dài 1: cost = 0"] --> B["Độ dài 2: cost(i, i+1) = i"]
    B --> C["Độ dài 3"]
    C --> D["..."]
    D --> E(["Độ dài n: cost(1, n) là đáp án"])
```

### Các bước giải

1. Tạo bảng `cost` kích thước `(n + 2) × (n + 2)` toàn 0; phần đệm giúp truy cập `cost[lo][g-1]` và `cost[g+1][hi]` ở biên không bị lỗi.
2. Với độ dài từ 2 đến `n`, với mỗi `lo` (và `hi = lo + độ_dài - 1`): thử mọi `g` trong `lo..hi`, lấy giá trị nhỏ nhất của `g + max(cost[lo][g-1], cost[g+1][hi])`.
3. Trả về `cost[1][n]`.

### Độ phức tạp

- **Thời gian:** O(n³): O(n²) đoạn, mỗi đoạn thử O(n) lần đoán; với `n <= 200` là khoảng vài triệu phép tính.
- **Bộ nhớ:** O(n²) cho bảng.

### Sau bài này bạn nên biết

- **"Chắc chắn thắng / trường hợp xấu nhất" là tín hiệu của minimax**: min ở lượt mình, max ở lượt đối thủ (hoặc của số phận).
- **DP trên đoạn**: khi một lựa chọn chia đoạn thành hai đoạn con độc lập, định nghĩa `dp[lo][hi]` và tính theo độ dài tăng dần.
- Đừng mặc định chiến lược "chia đôi" là tốt nhất khi các lựa chọn có chi phí khác nhau.
- Đệm thêm hàng/cột cho bảng giúp bỏ được các câu lệnh kiểm tra biên.

### Bài nâng cao gợi ý

- [374. Guess Number Higher or Lower](08-tim-kiem-nhi-phan.md#p0374): phiên bản không tính tiền, chỉ cần tìm nhị phân.
- [312. Burst Balloons](#p0312): DP trên đoạn kinh điển, chọn phần tử "cuối cùng" trong đoạn.
- [486. Predict the Winner](#p0486): minimax trên đoạn giữa hai người chơi.
- [877. Stone Game](#p0877): cùng khung trò chơi lấy đá hai đầu, có thêm lời giải toán học gọn.

### Bài liên quan (cùng tag)

- [486. Predict the Winner](#p0486) (Dynamic Programming, Game Theory, Math, Minimax)
- [877. Stone Game](#p0877) (Dynamic Programming, Game Theory, Math, Minimax)
- [913. Cat and Mouse](#p0913) (Dynamic Programming, Game Theory, Math, Minimax)
- [1140. Stone Game II](#p1140) (Dynamic Programming, Game Theory, Math, Minimax)
- [1406. Stone Game III](#p1406) (Dynamic Programming, Game Theory, Math, Minimax)
- [1510. Stone Game IV](#p1510) (Dynamic Programming, Game Theory, Math, Minimax)

---

## <a id="p0377"></a>377. Combination Sum IV

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/combination-sum-iv/) · [Lời giải 4 ngôn ngữ](../../medium/0377-combination-sum-iv/)

### Bài toán hỏi gì

Cho một tập số nguyên dương phân biệt và một giá trị đích. Đếm số **dãy có thứ tự** (mỗi số dùng bao nhiêu lần cũng được) có tổng bằng đích. Dù tên bài là "tổ hợp", `1 + 2` và `2 + 1` được tính là hai dãy khác nhau.

### Cách nghĩ

- **Quay lui:** liệt kê mọi dãy như [39. Combination Sum](09-quay-lui.md#p0039) rồi đếm. Số dãy có thể lên đến hàng tỉ, liệt kê từng cái là quá chậm. Ta chỉ cần **đếm**, không cần liệt kê, nên nghĩ đến quy hoạch động.
- **Câu hỏi mở khóa:** *"Phần tử cuối cùng của dãy là gì?"*. Nếu dãy có tổng `t` kết thúc bằng `x`, phần phía trước là một dãy bất kỳ có tổng `t - x`. Các trường hợp `x` khác nhau không trùng nhau. Vậy

  `ways[t] = tổng của ways[t - x] với mọi x trong nums, x <= t`, và `ways[0] = 1` (dãy rỗng).

- Đây chính là bài **leo cầu thang** ([70. Climbing Stairs](#p0070)) tổng quát: mỗi bước được nhảy một trong các độ dài trong `nums`.
- **Thứ tự vòng lặp quyết định ý nghĩa:** vòng ngoài theo `t`, vòng trong theo `x` thì đếm **dãy có thứ tự**. Đảo lại (vòng ngoài theo `x`) thì mỗi tập hợp số chỉ được đếm một lần, đó là bài đổi tiền đếm số cách ([518. Coin Change II](#p0518)). Đây là điểm dễ nhầm nhất.
- **Tràn số:** đề hứa đáp án vừa 32 bit, nhưng `ways[t]` của các đích nhỏ hơn có thể rất lớn. Python không tràn. C# cộng kiểu tràn vòng (`unchecked`), JS/TS dùng `| 0`; cả hai đều đúng theo modulo 2³², nên giá trị cuối (nhỏ hơn 2³¹) vẫn chính xác.

### Kiến thức cần có trước

- Bài leo cầu thang ([70. Climbing Stairs](#p0070)): đếm số cách bằng tổng các trạng thái trước.
- Quay lui sinh tổ hợp ([39. Combination Sum](09-quay-lui.md#p0039)), để thấy vì sao cần chuyển sang đếm.
- Phân biệt đếm **hoán vị** (có thứ tự) và đếm **tổ hợp** (không thứ tự).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3]`, `target = 4`:

```mermaid
flowchart LR
    W0["ways[0] = 1"] --> W1["ways[1] = ways[0] = 1"]
    W1 --> W2["ways[2] = ways[1] + ways[0] = 2"]
    W2 --> W3["ways[3] = ways[2] + ways[1] + ways[0] = 4"]
    W3 --> W4["ways[4] = ways[3] + ways[2] + ways[1] = 7"]
```

Bảy dãy đó là `1+1+1+1`, `1+1+2`, `1+2+1`, `2+1+1`, `2+2`, `1+3`, `3+1`. Phụ thuộc của một ô: nó nhìn lùi về các ô cách nó đúng một phần tử của `nums`.

```mermaid
flowchart TD
    T["ways[t]"] --> Q{"Phần tử cuối là x?"}
    Q -- "x = 1" --> A["ways[t - 1]"]
    Q -- "x = 2" --> B["ways[t - 2]"]
    Q -- "x = 3" --> C["ways[t - 3]"]
    A --> S(["Cộng tất cả lại"])
    B --> S
    C --> S
```

### Các bước giải

1. Tạo mảng `ways` độ dài `target + 1`, gán `ways[0] = 1`.
2. Với `t` từ 1 đến `target`, với mỗi `x` trong `nums` mà `x <= t`: `ways[t] += ways[t - x]`.
3. Trả về `ways[target]`.

### Độ phức tạp

- **Thời gian:** O(target · n).
- **Bộ nhớ:** O(target).

### Sau bài này bạn nên biết

- Đếm số cách thường đến từ câu hỏi **"bước cuối cùng là gì?"**, và các trường hợp bước cuối phải rời nhau.
- **Vòng ngoài theo đích → có thứ tự; vòng ngoài theo phần tử → không thứ tự.** Hãy nhớ bài này và [518. Coin Change II](#p0518) như một cặp đối chiếu.
- Giá trị trung gian có thể tràn dù đáp án không tràn; biết cách xử lý theo từng ngôn ngữ.
- Câu hỏi follow-up của đề: nếu có số âm, có thể có vô số dãy (ví dụ cộng rồi trừ cùng một lượng), nên phải giới hạn độ dài dãy.

### Bài nâng cao gợi ý

- [70. Climbing Stairs](#p0070): trường hợp riêng với `nums = [1, 2]`.
- [518. Coin Change II](#p0518): cùng dữ liệu nhưng đếm tổ hợp không thứ tự, chỉ khác thứ tự vòng lặp.
- [322. Coin Change](#p0322): chuyển từ đếm số cách sang tìm số đồng xu ít nhất.
- [39. Combination Sum](09-quay-lui.md#p0039): liệt kê các tổ hợp thay vì đếm, dùng quay lui.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0403"></a>403. Frog Jump

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/frog-jump/) · [Lời giải 4 ngôn ngữ](../../hard/0403-frog-jump/)

### Bài toán hỏi gì

Một con ếch đứng ở viên đá đầu tiên của dãy đá (vị trí tăng dần), bước nhảy đầu dài 1. Nếu bước vừa rồi dài `k` thì bước tiếp theo chỉ được dài `k - 1`, `k` hoặc `k + 1`, luôn tiến về phía trước và phải rơi đúng lên một viên đá. Hỏi ếch có tới được viên đá cuối không.

### Cách nghĩ

- **Ngây thơ:** đệ quy thử cả ba bước nhảy ở mỗi viên đá. Số nhánh tăng theo cấp số nhân, vì cùng một tình huống bị thử lại rất nhiều lần.
- **Câu hỏi then chốt: "trạng thái" là gì?** Chỉ biết ếch đang ở viên đá nào là **chưa đủ**: hai lần đến cùng một viên đá với bước nhảy khác nhau cho ra các lựa chọn khác nhau. Trạng thái đúng là cặp **(viên đá, độ dài bước vừa nhảy)**.
- Có trạng thái rồi thì đây là bài tìm đường trên đồ thị có hướng không chu trình: ếch chỉ tiến về phía trước nên đá được xử lý theo thứ tự tăng dần là đúng thứ tự topo. Ta làm **quy hoạch động tiến**: với mỗi viên đá, giữ tập các độ dài bước có thể đã dẫn tới nó, rồi "đẩy" sang các viên đá kế tiếp.
- Vì sao số trạng thái nhỏ? Mỗi bước dài hơn bước trước tối đa 1, nên khi đến viên đá thứ `i`, độ dài bước không vượt quá `i`. Tổng số trạng thái là O(n²), với n ≤ 2000 là chấp nhận được.
- Dùng bảng băm `vị trí → tập bước` để kiểm tra "có đá ở vị trí này không" trong O(1) mà không cần tìm kiếm nhị phân.

### Kiến thức cần có trước

- Quy hoạch động và cách chọn trạng thái ([70. Climbing Stairs](#p0070), [55. Jump Game](11-tham-lam.md#p0055)).
- Bảng băm và tập hợp.
- Ý tưởng "đẩy" (push DP) thay vì "kéo" (pull DP).

### Ý tưởng và sơ đồ

Vết chạy với `stones = [0, 1, 3, 5, 6, 8, 12, 17]` (mỗi ô ghi vị trí và các bước đến được nó):

```mermaid
flowchart LR
    S0["0: {0}"] -- "1" --> S1["1: {1}"]
    S1 -- "2" --> S3["3: {2}"]
    S3 -- "2" --> S5["5: {2}"]
    S3 -- "3" --> S6["6: {3}"]
    S5 -- "3" --> S8["8: {3, 2}"]
    S6 -- "2" --> S8
    S8 -- "4" --> S12["12: {4}"]
    S12 -- "5" --> S17(["17: tới đích"])
```

Từ mỗi trạng thái (s, k) ta thử ba bước:

```mermaid
flowchart TD
    A["Trạng thái (s, k)"] --> B["Thử step = k-1, k, k+1"]
    B --> Q1{"step > 0 và<br/>s + step là đá?"}
    Q1 -- "Không" --> SKIP["Bỏ qua"]
    Q1 -- "Có" --> Q2{"s + step là đá cuối?"}
    Q2 -- "Có" --> YES(["Trả về true"])
    Q2 -- "Không" --> ADD["Thêm step vào tập của s + step"]
```

### Các bước giải

1. Tạo bảng `jumps`: mỗi vị trí đá ánh xạ tới một tập rỗng; tập của đá đầu tiên chứa 0 (để bước đầu là 0 + 1 = 1).
2. Duyệt đá theo thứ tự tăng dần; với mỗi `k` trong tập của đá `s`, thử `step` = `k-1`, `k`, `k+1`.
3. Nếu `step > 0` và `s + step` có đá: nếu là đá cuối thì trả về true, ngược lại thêm `step` vào tập của nó.
4. Hết vòng mà chưa tới đích: chỉ trả về true khi dãy chỉ có một viên đá.

### Độ phức tạp

- **Thời gian:** O(n²), có tối đa n bước khác nhau ở mỗi viên đá, mỗi bước thử 3 lựa chọn.
- **Bộ nhớ:** O(n²) cho các tập trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- Khi lựa chọn tương lai phụ thuộc vào **cách** ta đến được vị trí hiện tại, hãy đưa thông tin đó vào trạng thái.
- Chặn trên số trạng thái (ở đây bước ≤ chỉ số đá) là lý do DP chạy kịp; hãy luôn ước lượng điều này.
- Duyệt theo thứ tự topo (ở đây là thứ tự vị trí) cho phép DP "đẩy" an toàn: khi xử lý một đá, mọi đường đến nó đã được ghi nhận.
- Cẩn thận: bước có độ dài 0 không phải là bước, phải loại `step = 0`.

### Bài nâng cao gợi ý

- [55. Jump Game](11-tham-lam.md#p0055): dạng đơn giản nhất của bài nhảy, chỉ cần tham lam.
- [45. Jump Game II](11-tham-lam.md#p0045): số bước nhảy ít nhất, tư duy BFS theo tầng.
- [1306. Jump Game III](14-do-thi-bfs-dfs.md#p1306): nhảy hai chiều, cần BFS/DFS với tập đã thăm.
- [1871. Jump Game VII](#p1871): nhảy trong một khoảng, tối ưu bằng tổng tiền tố hoặc cửa sổ trượt.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0413"></a>413. Arithmetic Slices

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/arithmetic-slices/) · [Lời giải 4 ngôn ngữ](../../medium/0413-arithmetic-slices/)

### Bài toán hỏi gì

Đếm số mảng con liên tiếp có độ dài ít nhất 3 mà hiệu giữa hai phần tử kề nhau luôn không đổi (cấp số cộng).

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đầu cuối rồi kiểm tra, O(n³); hoặc cố định đầu và kéo dài cuối khi hiệu còn giữ nguyên, O(n²).
- **Câu hỏi then chốt của quy hoạch động:** "Có bao nhiêu đoạn cấp số cộng **kết thúc đúng tại** chỉ số `i`?" Gọi số đó là `dp[i]`. Tổng mọi `dp[i]` là đáp án, vì mỗi đoạn có đúng một điểm kết thúc.
- Nếu `nums[i] - nums[i-1] == nums[i-1] - nums[i-2]`:
  - mọi đoạn kết thúc tại `i - 1` kéo dài thêm một phần tử vẫn là cấp số cộng (`dp[i-1]` đoạn);
  - cộng thêm đúng một đoạn mới có độ dài 3: `i-2, i-1, i`.
  - Vậy `dp[i] = dp[i-1] + 1`.
- Nếu hiệu bị phá vỡ, không đoạn nào kết thúc tại `i`: `dp[i] = 0`.
- Chỉ cần giá trị trước đó, nên bộ nhớ O(1). Một cách nhìn khác: một dải cấp số cộng dài `L` chứa `(L-1)(L-2)/2` đoạn, và cộng dồn `1 + 2 + ... ` chính là công thức đó.

### Kiến thức cần có trước

- Quy hoạch động với trạng thái "kết thúc tại i" ([53. Maximum Subarray](#p0053), [300. Longest Increasing Subsequence](#p0300)).
- Tổng dãy 1 + 2 + ... + m.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 4, 7, 8, 9]`:

```mermaid
flowchart LR
    A["i=2: 1,2,3 cùng hiệu<br/>dp=1, tổng=1"] --> B["i=3: 4 tiếp tục hiệu 1<br/>dp=2, tổng=3"]
    B --> C["i=4: 7 phá hiệu<br/>dp=0, tổng=3"]
    C --> D["i=5: 4,7,8 khác hiệu<br/>dp=0, tổng=3"]
    D --> E["i=6: 7,8,9 cùng hiệu<br/>dp=1, tổng=4"]
```

Vì sao `dp[i] = dp[i-1] + 1`, ví dụ tại `i = 3` (phần tử 4):

```mermaid
flowchart TD
    P["Đoạn kết thúc tại chỉ số 2:<br/>[1,2,3]"] --> X["Kéo dài thêm 4:<br/>[1,2,3,4]"]
    NEW["Đoạn mới độ dài 3:<br/>[2,3,4]"] --> S(["dp[3] = 1 + 1 = 2"])
    X --> S
```

### Các bước giải

1. `endingHere = 0`, `total = 0`.
2. Với `i` từ 2: nếu ba phần tử `i-2, i-1, i` cùng hiệu thì `endingHere += 1` và `total += endingHere`; ngược lại `endingHere = 0`.
3. Trả `total`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đếm **mảng con** thường quy về đếm "số mảng con kết thúc tại i" rồi cộng lại.
- Khi `dp[i]` chỉ phụ thuộc `dp[i-1]`, nén còn một biến.
- Với số nguyên lớn, phép trừ để lấy hiệu có thể tràn trong ngôn ngữ có kiểu cố định; ép sang `long` khi cần.

### Bài nâng cao gợi ý

- [446. Arithmetic Slices II - Subsequence](#p0446): đếm **dãy con** (không cần liên tiếp), cần bảng băm theo hiệu tại mỗi chỉ số.
- [1027. Longest Arithmetic Subsequence](#p1027): dãy con cấp số cộng dài nhất, cùng trạng thái (chỉ số, hiệu).
- [978. Longest Turbulent Subarray](03-cua-so-truot.md#p0978): cùng mẫu "đoạn kết thúc tại i" với điều kiện so sánh xen kẽ.

### Bài liên quan (cùng tag)

- [689. Maximum Sum of 3 Non-Overlapping Subarrays](03-cua-so-truot.md#p0689) (Array, Dynamic Programming, Sliding Window)
- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718) (Array, Dynamic Programming, Sliding Window)
- [978. Longest Turbulent Subarray](03-cua-so-truot.md#p0978) (Array, Dynamic Programming, Sliding Window)
- [1031. Maximum Sum of Two Non-Overlapping Subarrays](03-cua-so-truot.md#p1031) (Array, Dynamic Programming, Sliding Window)
- [1425. Constrained Subsequence Sum](#p1425) (Array, Dynamic Programming, Sliding Window)
- [1477. Find Two Non-overlapping Sub-arrays Each With Target Sum](#p1477) (Array, Dynamic Programming, Sliding Window)

---

## <a id="p0416"></a>416. Partition Equal Subset Sum

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-equal-subset-sum/) · [Lời giải 4 ngôn ngữ](../../medium/0416-partition-equal-subset-sum/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương, hỏi có thể chia nó thành hai nhóm có tổng bằng nhau hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách phân mỗi phần tử vào nhóm A hoặc B: 2ⁿ cách, với n = 200 là bất khả thi.
- **Rút gọn bài toán:** hai nhóm bằng nhau nghĩa là mỗi nhóm có tổng `total / 2`. Chỉ cần tìm **một** nhóm có tổng đúng bằng nửa tổng, phần còn lại tự động là nhóm kia. Tổng lẻ thì trả lời "không" ngay.
- Vậy đây là bài **tổng tập con** (subset sum): mỗi số chọn hoặc không chọn, đúng khung **cái túi 0/1**.
- **Câu hỏi then chốt: trạng thái nhỏ ở đâu?** Số tập con thì khổng lồ, nhưng số **tổng** có thể đạt được chỉ nằm trong `0..target`. Ta không cần biết tập nào, chỉ cần biết "tổng `s` có đạt được không". Bảng `reachable[s]` với `target + 1` ô là đủ.
- Thêm một số `x`: tổng `s` đạt được nếu trước đó đã đạt được `s` hoặc `s - x`. Để mỗi số chỉ dùng **một lần**, duyệt `s` **từ lớn về nhỏ**: khi cập nhật `reachable[s]`, ô `reachable[s - x]` vẫn còn giá trị cũ (chưa tính `x`). Nếu duyệt từ nhỏ lên, `x` có thể bị cộng nhiều lần, thành bài cái túi không giới hạn.

### Kiến thức cần có trước

- Quy hoạch động cái túi 0/1 và cách nén về mảng một chiều.
- So sánh với cái túi không giới hạn ([322. Coin Change](#p0322), [518. Coin Change II](#p0518)).
- Quy hoạch động trên tập con ([78. Subsets](09-quay-lui.md#p0078) ở mức hiểu "chọn hoặc không chọn").

### Ý tưởng và sơ đồ

Với `nums = [1, 5, 11, 5]`, tổng 22, `target = 11`. Các tổng đạt được sau mỗi số:

```mermaid
flowchart TD
    A["Ban đầu: {0}"] --> B["Thêm 1: {0, 1}"]
    B --> C["Thêm 5: {0, 1, 5, 6}"]
    C --> D["Thêm 11: {0, 1, 5, 6, 11}<br/>đã có 11"]
    D --> R(["true: nhóm [11] và [1, 5, 5]"])
```

Vì sao phải duyệt `s` từ lớn về nhỏ, ví dụ chỉ có một số `x = 2`, `target = 4`:

```mermaid
flowchart LR
    U["Duyệt tăng dần:<br/>s=2 đọc ô 0 → true<br/>s=4 đọc ô 2 vừa cập nhật → true"] --> WRONG["Sai: số 2 bị dùng hai lần"]
    D["Duyệt giảm dần:<br/>s=4 đọc ô 2 cũ → false<br/>s=2 đọc ô 0 → true"] --> RIGHT["Đúng: mỗi số một lần"]
```

### Các bước giải

1. Tính tổng; nếu lẻ trả false. Đặt `target = total / 2`.
2. Tạo `reachable` dài `target + 1`, chỉ `reachable[0] = true`.
3. Với mỗi `x`, duyệt `s` từ `target` xuống `x`: `reachable[s] = reachable[s] or reachable[s - x]`. Nếu `reachable[target]` đã đúng thì dừng sớm.
4. Trả `reachable[target]`.

### Độ phức tạp

- **Thời gian:** O(n · target), với ràng buộc của đề khoảng 200 × 10⁴.
- **Bộ nhớ:** O(target).

### Sau bài này bạn nên biết

- Nhiều bài "chia đôi", "gán dấu +/-" quy về **tổng tập con** sau một phép biến đổi đại số.
- Cái túi 0/1 nén một chiều: duyệt dung lượng **giảm dần**; cái túi không giới hạn: duyệt **tăng dần**.
- Độ phức tạp phụ thuộc vào **giá trị** tổng (giả đa thức), không chỉ số phần tử; tổng lớn thì cần cách khác.
- Có thể thay mảng boolean bằng một số nguyên lớn làm bitset: `bits |= bits << x` trong Python.

### Bài nâng cao gợi ý

- [494. Target Sum](#p0494): gán dấu cho từng số, biến đổi đại số đưa về đếm tập con có tổng cho trước.
- [1049. Last Stone Weight II](#p1049): chia đá thành hai nhóm có tổng gần nhau nhất, cùng bảng tổng đạt được.
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698): chia thành k nhóm, cần quay lui hoặc DP trên bitmask.
- [322. Coin Change](#p0322): cái túi không giới hạn, đối chiếu chiều duyệt.

### Bài liên quan (cùng tag)

- [474. Ones and Zeroes](#p0474) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [494. Target Sum](#p0494) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [879. Profitable Schemes](#p0879) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [956. Tallest Billboard](#p0956) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [1049. Last Stone Weight II](#p1049) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [322. Coin Change](#p0322) (Array, Dynamic Programming, Knapsack Problem)

---

## <a id="p0446"></a>446. Arithmetic Slices II - Subsequence

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/arithmetic-slices-ii-subsequence/) · [Lời giải 4 ngôn ngữ](../../hard/0446-arithmetic-slices-ii-subsequence/)

### Bài toán hỏi gì

Đếm số **dãy con** (chọn theo chỉ số, không cần liền nhau) có ít nhất ba phần tử mà hiệu giữa hai phần tử kề nhau luôn bằng nhau, tức là các cấp số cộng ẩn trong mảng.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi dãy con rồi kiểm tra: 2ⁿ dãy, vô vọng ngay khi n vài chục.
- **Một cấp số cộng được xác định bởi gì?** Bởi **phần tử cuối** và **công sai**. Nếu biết có bao nhiêu dãy kết thúc tại `j` với công sai `d`, thì thêm `nums[i]` (với `nums[i] - nums[j] = d`) sẽ nối dài tất cả chúng. Đó là dấu hiệu của quy hoạch động với trạng thái `(chỉ số cuối, công sai)`.
- **Vướng mắc:** điều kiện "ít nhất ba phần tử" làm trạng thái khó đếm trực tiếp. Mẹo: đếm các dãy **"yếu"** có độ dài ≥ 2 (mỗi cặp đã là một dãy yếu). Khi nối thêm một phần tử vào một dãy yếu, ta **luôn** được một dãy thật (độ dài ≥ 3). Vậy mỗi lần nối dài chính là một đáp án mới, không cần theo dõi độ dài.
- **Công sai rất thưa và có thể rất lớn** (hiệu của hai số 32 bit vượt quá phạm vi 32 bit), nên không lập bảng theo công sai mà dùng **bảng băm cho mỗi chỉ số**: `dp[i]` là map `d → số dãy yếu kết thúc tại i`.
- Mỗi cặp `(j, i)` đóng góp đúng hai việc: cộng `dp[j][d]` vào đáp án, và cộng `dp[j][d] + 1` vào `dp[i][d]` (cộng 1 là cặp mới `(j, i)`).

### Kiến thức cần có trước

- Quy hoạch động theo "phần tử cuối", như dãy con tăng dài nhất ([300. Longest Increasing Subsequence](#p0300)).
- Bảng băm đếm tần suất ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Phiên bản liền nhau dễ hơn: [413. Arithmetic Slices](#p0413).
- Ý thức về tràn số: hiệu của hai số `int` có thể cần `long`.

### Ý tưởng và sơ đồ

Trạng thái và chuyển trạng thái cho một cặp `j < i`:

```mermaid
flowchart LR
    P["Cặp j < i<br/>d = nums[i] - nums[j]"] --> C["c = dp[j][d]<br/>số dãy yếu kết thúc tại j"]
    C --> A["đáp án += c<br/>mỗi dãy yếu + nums[i] là một dãy dài ≥ 3"]
    C --> B["dp[i][d] += c + 1<br/>c dãy nối dài + cặp mới (j, i)"]
```

Lần theo `nums = [2, 4, 6, 8]` với công sai 2 (các công sai khác không bao giờ tạo dãy dài ≥ 3 ở ví dụ này):

```mermaid
flowchart TD
    I1["i = 1 (4): cặp (0,1)<br/>dp[1][2] = 1, đáp án = 0"] --> I2["i = 2 (6): cặp (1,2) có c = 1<br/>đáp án = 1 (dãy 2,4,6)<br/>dp[2][2] = 2"]
    I2 --> I3["i = 3 (8): cặp (2,3) có c = 2<br/>đáp án = 3 (4,6,8 và 2,4,6,8)<br/>dp[3][2] = 3"]
    I3 --> I4(["Thêm cặp (1,3) d = 4, (0,3) d = 6: c = 0<br/>Kết quả: 3"])
```

Với `[2, 4, 6, 8, 10]` cách đếm tương tự cho 7. Lưu ý mảng toàn số bằng nhau: mọi dãy con dài ≥ 3 đều hợp lệ, nên đáp án tăng theo cấp số mũ; đề đảm bảo kết quả vẫn vừa 32 bit.

### Các bước giải

1. Tạo `n` bảng băm rỗng `dp[0..n-1]`, `total = 0`.
2. Với mỗi `i`, với mỗi `j < i`: tính `d = nums[i] - nums[j]` (dùng `long` trong C#).
3. Lấy `c = dp[j][d]` (mặc định 0); `total += c`; `dp[i][d] += c + 1`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi cặp xử lý O(1) trung bình.
- **Bộ nhớ:** O(n²) trong trường hợp xấu nhất, vì mỗi cặp có thể tạo một khóa mới.

### Sau bài này bạn nên biết

- Mẫu **"đếm dãy yếu rồi nâng cấp"**: khi ràng buộc độ dài tối thiểu làm khó, hãy đếm một khái niệm lỏng hơn mà bước chuyển biến nó thành khái niệm chặt.
- Trạng thái DP có thể là **(vị trí, một tham số liên tục)**; khi tham số thưa, dùng bảng băm thay mảng.
- Chú ý **tràn số** khi lấy hiệu: `2·10⁹ - (-2·10⁸)` không vừa `int`; với C#/Java hãy dùng `long` làm khóa.
- Phân biệt **dãy con liền nhau** (subarray, [413. Arithmetic Slices](#p0413)) với **dãy con chọn theo chỉ số** (subsequence): bài sau cần DP theo cặp.

### Bài nâng cao gợi ý

- [1027. Longest Arithmetic Subsequence](#p1027): cùng trạng thái `(i, d)` nhưng tìm độ dài lớn nhất thay vì đếm.
- [1218. Longest Arithmetic Subsequence of Given Difference](#p1218): công sai cố định, DP chỉ còn một chiều với bảng băm theo giá trị.
- [673. Number of Longest Increasing Subsequence](#p0673): lại là đếm số dãy con theo phần tử cuối, kèm theo độ dài.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0464"></a>464. Can I Win

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Bit Manipulation, Memoization, Game Theory, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/can-i-win/) · [Lời giải 4 ngôn ngữ](../../medium/0464-can-i-win/)

### Bài toán hỏi gì

Hai người lần lượt chọn một số chưa ai chọn trong `1..maxChoosableInteger` và cộng vào một tổng chung; ai làm tổng đạt tới `desiredTotal` trước thì thắng. Hỏi người đi trước có chắc chắn thắng không, nếu cả hai đều chơi tối ưu.

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự chọn số, tức duyệt cây trò chơi đầy đủ. Với 20 số, số thứ tự có thể lên tới 20!, không thể duyệt.
- **Định nghĩa thắng/thua trong trò chơi đối kháng:** một trạng thái là **thắng** cho người sắp đi nếu tồn tại một nước đi đưa đối thủ vào trạng thái **thua**. Một trạng thái là **thua** nếu mọi nước đi đều đưa đối thủ vào trạng thái thắng. Đây là minimax dạng đúng/sai.
- **Câu hỏi mở khóa:** *trạng thái thật sự gồm những gì?* Thứ tự đã chọn không quan trọng; chỉ cần biết **tập các số đã dùng**. Tổng hiện tại cũng suy ra từ tập đó. Tập con của 20 số biểu diễn được bằng một **bitmask** 20 bit, tức tối đa 2²⁰ ≈ 10⁶ trạng thái.
- Nhiều thứ tự khác nhau dẫn tới cùng một tập, nên ghi nhớ (memoization) theo mask biến 20! đường đi thành khoảng 10⁶ trạng thái, mỗi trạng thái thử tối đa 20 nước.
- **Hai trường hợp biên** cần xử lý trước: nếu `desiredTotal <= 0` thì người đi trước thắng ngay; nếu tổng của tất cả các số `m(m+1)/2` vẫn nhỏ hơn đích thì không ai thắng được, nên người đi trước không thể thắng.

### Kiến thức cần có trước

- Đệ quy và ghi nhớ kết quả (top-down DP).
- Thao tác bit: bật bit `mask | (1 << i)`, kiểm tra bit `mask & (1 << i)`.
- Ý tưởng trạng thái thắng/thua trong trò chơi, như bài [292. Nim Game](05-toan-va-bit.md#p0292).

### Ý tưởng và sơ đồ

Hàm `wins(mask, remaining)` trả lời: người sắp đi, khi các số trong `mask` đã dùng và còn thiếu `remaining`, có thắng chắc không?

```mermaid
flowchart TD
    S["wins(mask, remaining)"] --> M{"Đã có memo[mask]?"}
    M -- "Có" --> RET(["Trả về giá trị đã lưu"])
    M -- "Chưa" --> I["Thử từng số i chưa dùng"]
    I --> Q1{"i ≥ remaining?"}
    Q1 -- "Có" --> W(["Thắng ngay"])
    Q1 -- "Không" --> Q2{"wins(mask ∪ i, remaining − i)<br/>là sai?"}
    Q2 -- "Có: đối thủ thua" --> W
    Q2 -- "Không" --> NEXT["Thử số tiếp theo"]
    NEXT --> I
    I -- "Hết số" --> LOSE(["Thua: lưu memo"])
```

Ví dụ nhỏ `max = 3`, `desiredTotal = 4` (tổng 1 + 2 + 3 = 6 ≥ 4):

```mermaid
flowchart LR
    R["Người 1 đi, cần 4"] -- "chọn 1" --> A["Người 2 cần 3, còn {2,3}"]
    A -- "chọn 3: đạt 3" --> AW(["Người 2 thắng"])
    R -- "chọn 2" --> B["Người 2 cần 2, còn {1,3}"]
    B -- "chọn 3: vượt 2" --> BW(["Người 2 thắng"])
    R -- "chọn 3" --> C["Người 2 cần 1, còn {1,2}"]
    C -- "chọn bất kỳ" --> CW(["Người 2 thắng"])
```

Mọi nước của người 1 đều để người 2 thắng ngay, nên đáp án là `false`.

### Các bước giải

1. Nếu `desiredTotal <= 0` trả về `true`; nếu `m(m+1)/2 < desiredTotal` trả về `false`.
2. Tạo mảng `memo` kích thước `2^m` (0: chưa biết, 1: thắng, 2: thua).
3. Trong `wins(mask, remaining)`: với mỗi `i` chưa dùng, nếu `i >= remaining` hoặc `wins(mask | bit(i), remaining − i)` sai thì trạng thái thắng.
4. Nếu không số nào thỏa, trạng thái thua. Lưu vào `memo[mask]`.
5. Trả về `wins(0, desiredTotal)`.

### Độ phức tạp

- **Thời gian:** O(2^m · m): mỗi mask được giải một lần, mỗi lần thử tối đa m số.
- **Bộ nhớ:** O(2^m) cho bảng memo (mỗi mask một byte), cộng O(m) độ sâu đệ quy.

### Sau bài này bạn nên biết

- Trong trò chơi đối kháng: **thắng nếu tồn tại một nước dẫn đối thủ tới thế thua**.
- Hãy tìm **trạng thái tối thiểu**: ở đây là tập số đã dùng, không phải thứ tự; tổng hiện tại là thông tin thừa vì suy ra được từ mask.
- Bitmask DP phù hợp khi n ≤ khoảng 20.
- Đừng quên các trường hợp biên: đích ≤ 0, và tổng tất cả các số không đủ (nếu bỏ qua, đệ quy sẽ trả lời sai là "thua" thay vì kiểm tra rõ ràng).

### Bài nâng cao gợi ý

- [292. Nim Game](05-toan-va-bit.md#p0292): trò chơi đơn giản nhất, có công thức đóng, giúp làm quen khái niệm thế thắng/thua.
- [486. Predict the Winner](#p0486): minimax trên khoảng của mảng, so sánh hiệu điểm thay vì đúng/sai.
- [877. Stone Game](#p0877): cùng mô hình hai người chọn ở hai đầu, có thêm lời giải toán học.
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698): một bài bitmask DP khác trên tập số đã dùng.

### Bài liên quan (cùng tag)

- [638. Shopping Offers](#p0638) (Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [691. Stickers to Spell Word](#p0691) (Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Bit Manipulation, Bitmask, Dynamic Programming, Math)
- [913. Cat and Mouse](#p0913) (Dynamic Programming, Game Theory, Math, Memoization)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Bit Manipulation, Bitmask, Dynamic Programming, Math)

---

## <a id="p0467"></a>467. Unique Substrings in Wraparound String

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-substrings-in-wraparound-string/) · [Lời giải 4 ngôn ngữ](../../medium/0467-unique-substrings-in-wraparound-string/)

### Bài toán hỏi gì

Hãy tưởng tượng bảng chữ cái viết vòng tròn vô hạn `...xyzabcd...`. Đếm số chuỗi con **khác nhau** (không rỗng) của `s` cũng xuất hiện trong vòng chữ cái đó, tức các chuỗi mà mỗi chữ cái là chữ ngay sau chữ trước (sau `z` là `a`).

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi chuỗi con hợp lệ của `s` rồi bỏ vào một tập hợp để khử trùng. Số chuỗi con là O(n²), mỗi chuỗi dài tới O(n), với n = 10⁵ thì không thể.
- **Khó khăn thật sự** là chữ "khác nhau": cùng một chuỗi như `"ab"` có thể xuất hiện nhiều lần trong `s`.
- **Nhận xét mấu chốt:** một chuỗi hợp lệ được xác định hoàn toàn bởi **chữ cái cuối** và **độ dài**. Biết nó kết thúc bằng `d` và dài 3 thì nó phải là `bcd`.
- Do đó, các chuỗi hợp lệ khác nhau kết thúc bằng chữ `c` chính là các chuỗi có độ dài `1, 2, ..., L`, với `L` là **độ dài lớn nhất** của một đoạn liên tiếp hợp lệ trong `s` kết thúc tại chữ `c`. Đoạn dài nhất "bao trùm" mọi đoạn ngắn hơn cùng chữ cuối.
- Vậy đáp án là tổng của 26 con số `longest[c]`. Việc khử trùng tự động xảy ra vì ta lấy **max** cho mỗi chữ chứ không cộng dồn.
- Còn `longest[c]` thì tính được trong một lượt: duy trì độ dài `run` của đoạn liên tiếp hiện tại, kéo dài khi chữ mới là chữ kế tiếp (theo vòng), ngược lại bắt đầu lại từ 1.

### Kiến thức cần có trước

- Duyệt chuỗi và mã ký tự (`ord`, `charCodeAt`).
- Phép chia lấy dư để xử lý vòng `z → a`: `(cur − prev) mod 26 == 1`.
- Ý tưởng đếm đoạn con kết thúc tại mỗi vị trí, như [413. Arithmetic Slices](#p0413).

### Ý tưởng và sơ đồ

Với `s = "zab"`:

```mermaid
flowchart LR
    Z["'z': run = 1<br/>longest[z] = 1"] --> A["'a' sau 'z': run = 2<br/>longest[a] = 2"]
    A --> B["'b' sau 'a': run = 3<br/>longest[b] = 3"]
    B --> S(["Tổng = 1 + 2 + 3 = 6"])
```

Sáu chuỗi đó là: `z`, `a`, `za`, `b`, `ab`, `zab`. Mỗi chữ cuối đóng góp đúng `longest` chuỗi.

Khi có trùng lặp, ví dụ `s = "cac"`:

```mermaid
flowchart TD
    C1["'c' đầu: run = 1, longest[c] = 1"] --> A1["'a' không nối được 'c': run = 1<br/>longest[a] = 1"]
    A1 --> C2["'c' cuối không nối được 'a': run = 1<br/>longest[c] = max(1, 1) = 1"]
    C2 --> R(["Tổng = 2: chỉ có 'a' và 'c'"])
```

Hai chữ `c` không bị đếm hai lần vì ta lấy max.

### Các bước giải

1. Tạo `longest[26] = 0`, `run = 0`.
2. Với mỗi vị trí `i`: nếu `i > 0` và `(s[i] − s[i−1]) mod 26 == 1` thì `run += 1`, ngược lại `run = 1`.
3. `longest[s[i]] = max(longest[s[i]], run)`.
4. Trả về tổng của `longest`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt qua chuỗi.
- **Bộ nhớ:** O(1), chỉ 26 bộ đếm.

### Sau bài này bạn nên biết

- Khi phải đếm đối tượng **khác nhau**, hãy tìm một **khóa xác định duy nhất** mỗi đối tượng (ở đây là cặp chữ cuối, độ dài), rồi đếm trên khóa thay vì lưu đối tượng.
- Mẫu **"đoạn dài nhất kết thúc tại i"**: một dạng DP một chiều rất phổ biến cho chuỗi và mảng.
- Cẩn thận với phép trừ âm khi lấy dư trong JS/C#: viết `(cur − prev + 26) % 26`.

### Bài nâng cao gợi ý

- [413. Arithmetic Slices](#p0413): đếm đoạn con dựa trên độ dài đoạn hợp lệ kết thúc tại mỗi vị trí.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): dãy liên tiếp dài nhất, nhưng trên tập giá trị không theo thứ tự.
- [940. Distinct Subsequences II](#p0940): đếm dãy con khác nhau, cần khử trùng theo chữ cuối bằng DP.
- [828. Count Unique Characters of All Substrings of a Given String](#p0828): đếm theo đóng góp của từng ký tự trên mọi chuỗi con.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0474"></a>474. Ones and Zeroes

**Độ khó:** Trung bình · **Tag:** Array, String, Dynamic Programming, Knapsack Problem, 0-1 Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/ones-and-zeroes/) · [Lời giải 4 ngôn ngữ](../../medium/0474-ones-and-zeroes/)

### Bài toán hỏi gì

Cho một danh sách chuỗi nhị phân. Chọn **nhiều chuỗi nhất** sao cho tổng cộng các chuỗi được chọn có không quá `m` chữ số 0 và không quá `n` chữ số 1.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con: 2⁶⁰⁰ khả năng, không thể.
- **Nhận dạng mẫu:** mỗi chuỗi là một **món đồ**, hoặc lấy hoặc không (lấy tối đa một lần). Món đồ có "trọng lượng" là số chữ 0 và số chữ 1 của nó, và "giá trị" là 1. Ta muốn tối đa tổng giá trị trong giới hạn trọng lượng. Đây chính là **bài toán cái túi 0/1**, chỉ khác là có **hai** giới hạn thay vì một.
- **Trạng thái DP:** `best[z][o]` = số chuỗi nhiều nhất chọn được với ngân sách `z` chữ 0 và `o` chữ 1, chỉ dùng các chuỗi đã xét. Khi xét thêm chuỗi có `zc` chữ 0 và `oc` chữ 1:
  `best[z][o] = max(best[z][o], best[z − zc][o − oc] + 1)`.
- **Một bảng là đủ** nếu ta duyệt ngân sách **từ lớn xuống nhỏ**: khi cập nhật `best[z][o]`, ô `best[z − zc][o − oc]` (nhỏ hơn) chưa bị cập nhật trong lượt này, tức vẫn là giá trị "chưa có chuỗi hiện tại". Nếu duyệt từ nhỏ lên, một chuỗi có thể bị lấy nhiều lần, biến bài thành cái túi không giới hạn.
- Ngân sách tối đa 100 × 100, mỗi chuỗi cập nhật tối đa 10⁴ ô, với 600 chuỗi là khoảng 6 · 10⁶ phép tính.

### Kiến thức cần có trước

- Bài toán cái túi 0/1 và lý do duyệt ngược để dùng một mảng.
- DP trên mảng hai chiều.
- Bài [416. Partition Equal Subset Sum](#p0416) là ví dụ cái túi 0/1 một chiều.

### Ý tưởng và sơ đồ

Sự phụ thuộc giữa các ô khi xét một chuỗi `(zc, oc)`:

```mermaid
flowchart LR
    OLD["best[z − zc][o − oc]<br/>(giá trị trước chuỗi này)"] -- "+1 nếu lấy chuỗi" --> NEW["best[z][o]"]
    KEEP["best[z][o]<br/>(không lấy chuỗi)"] -- "giữ nguyên" --> NEW
    NEW --> MAX(["lấy max của hai lựa chọn"])
```

Vì sao phải duyệt ngược:

```mermaid
flowchart TD
    Q{"Duyệt ngân sách theo chiều nào?"} -- "Từ nhỏ lên" --> BAD["Ô nhỏ đã cộng chuỗi này rồi<br/>ô lớn cộng thêm lần nữa:<br/>một chuỗi bị dùng nhiều lần"]
    Q -- "Từ lớn xuống" --> GOOD["Ô nhỏ còn là giá trị cũ:<br/>mỗi chuỗi dùng tối đa một lần"]
```

Ví dụ `["10", "0001", "111001", "1", "0"]`, `m = 5`, `n = 3`: chọn `"10"`, `"0001"`, `"1"`, `"0"` dùng 5 chữ 0 và 3 chữ 1, được 4 chuỗi. Không thể có 5 vì `"111001"` một mình đã cần 4 chữ 1.

### Các bước giải

1. Tạo bảng `best` kích thước `(m + 1) × (n + 1)` toàn 0.
2. Với mỗi chuỗi, đếm `zc` chữ 0 và `oc` chữ 1.
3. Với `z` từ `m` xuống `zc`, `o` từ `n` xuống `oc`: cập nhật `best[z][o]` bằng `best[z − zc][o − oc] + 1` nếu lớn hơn.
4. Trả về `best[m][n]`.

### Độ phức tạp

- **Thời gian:** O(L + k · m · n), với k là số chuỗi và L tổng độ dài.
- **Bộ nhớ:** O(m · n).

### Sau bài này bạn nên biết

- Nhận ra **cái túi 0/1** khi mỗi món "lấy hay không" và có giới hạn tài nguyên; số chiều của bảng bằng số loại tài nguyên.
- **Duyệt ngược** để dùng chung một bảng cho cái túi 0/1; duyệt xuôi là cái túi không giới hạn.
- Giá trị mỗi món bằng 1 nghĩa là ta đang tối đa **số món**, không phải tổng giá trị.
- Tham lam (chọn chuỗi ngắn trước) **không** đúng ở đây vì hai tài nguyên ràng buộc lẫn nhau.

### Bài nâng cao gợi ý

- [416. Partition Equal Subset Sum](#p0416): cái túi 0/1 một chiều dạng đúng/sai.
- [494. Target Sum](#p0494): đưa về đếm số cách chọn tập con đạt một tổng, cũng là cái túi 0/1.
- [322. Coin Change](#p0322): cái túi không giới hạn, đối chiếu với chiều duyệt xuôi.
- [879. Profitable Schemes](#p0879): cái túi hai chiều (số người, lợi nhuận) nhưng đếm số cách, khó hơn một bậc.

### Bài liên quan (cùng tag)

- [416. Partition Equal Subset Sum](#p0416) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [494. Target Sum](#p0494) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [879. Profitable Schemes](#p0879) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [956. Tallest Billboard](#p0956) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [1049. Last Stone Weight II](#p1049) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [139. Word Break](#p0139) (Array, Dynamic Programming, String)

---

## <a id="p0486"></a>486. Predict the Winner

**Độ khó:** Trung bình · **Tag:** Array, Math, Dynamic Programming, Recursion, Minimax, Game Theory, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/predict-the-winner/) · [Lời giải 4 ngôn ngữ](../../medium/0486-predict-the-winner/)

### Bài toán hỏi gì

Hai người chơi lần lượt lấy một số ở **một trong hai đầu** của mảng và cộng vào điểm của mình; cả hai đều chơi tối ưu. Hỏi người đi trước có đạt điểm không thấp hơn người đi sau không (hòa tính là người đi trước thắng).

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi nước đi, mỗi lượt có 2 lựa chọn, tổng cộng O(2ⁿ).
- **Quan sát 1:** sau bất kỳ chuỗi nước đi nào, phần còn lại luôn là một **đoạn liên tiếp** `nums[i..j]`. Chỉ có O(n²) đoạn, nên các trạng thái lặp lại rất nhiều: dấu hiệu của quy hoạch động.
- **Quan sát 2 (mở khóa):** đừng theo dõi hai điểm số riêng biệt. Hãy định nghĩa `f(i, j)` = **chênh lệch** "điểm người sắp đi trừ điểm người kia" khi chơi tối ưu trên đoạn `nums[i..j]`. Khi đổi lượt, vai trò đổi nhau, nên chênh lệch của đối thủ chỉ cần **đổi dấu**.
- Nếu lấy `nums[i]`, đối thủ đối mặt đoạn `[i+1..j]` và đạt chênh lệch `f(i+1, j)` về phía họ. Vậy:
  `f(i, j) = max(nums[i] - f(i+1, j), nums[j] - f(i, j-1))`, với `f(i, i) = nums[i]`.
- Đây là mẫu **minimax trên tổng bằng không**: tối đa phần của mình chính là tối thiểu phần của đối thủ, và chênh lệch gói cả hai vào một số.

### Kiến thức cần có trước

- Đệ quy và ghi nhớ (memoization).
- Quy hoạch động trên đoạn (interval DP), ví dụ [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) xét các đoạn theo độ dài.

### Ý tưởng và sơ đồ

Cây quyết định với `nums = [1, 5, 2]` (giá trị trong nút là chênh lệch của người sắp đi):

```mermaid
flowchart TD
    R["f(0,2) trên [1,5,2]"] -- "lấy 1" --> A["1 - f(1,2)"]
    R -- "lấy 2" --> B["2 - f(0,1)"]
    A --> A1["f(1,2) = max(5 - 2, 2 - 5) = 3"]
    B --> B1["f(0,1) = max(1 - 5, 5 - 1) = 4"]
    A1 --> A2["1 - 3 = -2"]
    B1 --> B2["2 - 4 = -2"]
    A2 --> M(["f(0,2) = -2 < 0: người đi trước thua"])
    B2 --> M
```

Thứ tự tính bảng: đoạn `[i..j]` cần `[i+1..j]` (hàng dưới) và `[i..j-1]` (ô bên trái). Vì vậy duyệt `i` giảm dần, `j` tăng dần, và chỉ cần **một mảng 1 chiều**:

```mermaid
flowchart LR
    D1["dp[j] cũ = f(i+1, j)"] --> N["dp[j] mới = f(i, j)"]
    D2["dp[j-1] vừa cập nhật = f(i, j-1)"] --> N
```

### Các bước giải

1. `dp[j] = nums[j]` cho mọi `j` (đoạn độ dài 1).
2. Với `i` từ `n - 2` về 0, với `j` từ `i + 1` tới `n - 1`: `dp[j] = max(nums[i] - dp[j], nums[j] - dp[j - 1])`.
3. Trả về `dp[n - 1] >= 0`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi đoạn tính một lần.
- **Bộ nhớ:** O(n) với mảng một hàng.

### Sau bài này bạn nên biết

- Trò chơi hai người tổng bằng không: dùng **chênh lệch điểm** và đổi dấu khi đổi lượt, thay vì hai biến điểm.
- Trạng thái "lấy ở hai đầu" luôn là một **đoạn liên tiếp**, gợi ý DP trên đoạn.
- Để ý điều kiện hòa: ở đây hòa là thắng nên so sánh `>= 0`.

### Bài nâng cao gợi ý

- [877. Stone Game](#p0877): cùng cấu trúc, kèm một nhận xét toán học khiến người đi trước luôn thắng.
- [1140. Stone Game II](#p1140): số viên được lấy thay đổi theo lượt, trạng thái thêm một chiều.
- [464. Can I Win](#p0464): minimax với trạng thái là tập số đã dùng (bitmask).
- [375. Guess Number Higher or Lower II](#p0375): minimax trên đoạn, tối thiểu hóa chi phí xấu nhất.

### Bài liên quan (cùng tag)

- [877. Stone Game](#p0877) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1140. Stone Game II](#p1140) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1406. Stone Game III](#p1406) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1690. Stone Game VII](#p1690) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1872. Stone Game VIII](#p1872) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)

---

## <a id="p0494"></a>494. Target Sum

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Knapsack Problem, 0-1 Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/target-sum/) · [Lời giải 4 ngôn ngữ](../../medium/0494-target-sum/)

### Bài toán hỏi gì

Cho một mảng số không âm và một giá trị đích. Đặt dấu `+` hoặc `-` trước mỗi số; đếm xem có bao nhiêu cách đặt dấu để biểu thức có giá trị đúng bằng đích.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt dấu, 2ⁿ trường hợp. Với n = 20 là khoảng một triệu, chạy được nhưng không mở rộng được.
- **Ghi nhớ theo tổng:** quay lui với trạng thái `(chỉ số, tổng hiện tại)`. Tổng chỉ nằm trong `[-total, total]`, nên số trạng thái là O(n · total). Tốt hơn, nhưng còn một bước biến đổi đẹp hơn.
- **Câu hỏi mở khóa:** *chọn dấu thực chất là chọn gì?* Chia mảng thành nhóm mang dấu cộng (tổng `P`) và nhóm mang dấu trừ (tổng `N`). Ta có:
  - `P - N = target`
  - `P + N = total`
  - Cộng lại: `P = (total + target) / 2`.
- Vậy bài toán trở thành: **đếm số tập con có tổng bằng `(total + target) / 2`**. Đó là **cái túi 0/1 dạng đếm**.
- Điều kiện vô nghiệm hiện ra ngay: nếu `total + target` lẻ hoặc `|target| > total` thì trả về 0.
- Số 0 là trường hợp đặc biệt thú vị: `+0` và `-0` là hai cách khác nhau, nên mỗi số 0 **nhân đôi** số cách. Công thức `ways[s] += ways[s - 0]` tự xử lý điều này.

### Kiến thức cần có trước

- Quy hoạch động cái túi 0/1 và lý do duyệt tổng **từ lớn về nhỏ** khi dùng mảng một chiều.
- Biến đổi đại số để rút gọn bài toán.
- Quay lui sinh tập con ([78. Subsets](09-quay-lui.md#p0078)) để hiểu lời giải 2ⁿ.

### Ý tưởng và sơ đồ

Phép rút gọn:

```mermaid
flowchart LR
    A["Đặt dấu +/- cho từng số"] --> B["Nhóm +: tổng P<br/>Nhóm -: tổng N"]
    B --> C["P - N = target<br/>P + N = total"]
    C --> D["P = (total + target) / 2"]
    D --> E(["Đếm tập con có tổng P<br/>(cái túi 0/1)"])
```

Bảng `ways` với `nums = [1, 1, 1, 1, 1]`, `target = 3`: `total = 5`, `goal = 4`. Mỗi hàng là trạng thái sau khi xét thêm một số:

```mermaid
flowchart TD
    S["ban đầu: ways = [1,0,0,0,0]"] --> A["sau số 1: [1,1,0,0,0]"]
    A --> B["sau số 2: [1,2,1,0,0]"]
    B --> C["sau số 3: [1,3,3,1,0]"]
    C --> D["sau số 4: [1,4,6,4,1]"]
    D --> E["sau số 5: [1,5,10,10,5]"]
    E --> R(["ways[4] = 5"])
```

Bảng chính là các hệ số nhị thức: chọn 4 trong 5 số để mang dấu cộng.

### Các bước giải

1. Tính `total`. Nếu `|target| > total` hoặc `total + target` lẻ, trả về 0.
2. `goal = (total + target) / 2`; tạo `ways` dài `goal + 1`, `ways[0] = 1`.
3. Với mỗi số `x`, duyệt `s` từ `goal` về `x`: `ways[s] += ways[s - x]`.
4. Trả về `ways[goal]`.

### Độ phức tạp

- **Thời gian:** O(n · goal), với `goal ≤ total`.
- **Bộ nhớ:** O(goal).

### Sau bài này bạn nên biết

- Bài "gán dấu +/-" thường quy về **chia thành hai nhóm**, rồi về tổng tập con.
- Cái túi 0/1 dạng đếm dùng mảng một chiều phải **duyệt ngược** để mỗi phần tử chỉ được dùng một lần.
- Kiểm tra **tính chẵn lẻ** và **giới hạn** trước khi tạo bảng, tránh chỉ số âm hoặc lẻ.

### Bài nâng cao gợi ý

- [416. Partition Equal Subset Sum](#p0416): cùng phép quy về tổng tập con, nhưng hỏi có/không.
- [1049. Last Stone Weight II](#p1049): chia hai nhóm để hiệu nhỏ nhất, cùng kỹ thuật biến đổi.
- [518. Coin Change II](#p0518): đếm cách với cái túi **không giới hạn**, so sánh chiều duyệt.
- [474. Ones and Zeroes](#p0474): cái túi 0/1 với hai chiều sức chứa.

### Bài liên quan (cùng tag)

- [416. Partition Equal Subset Sum](#p0416) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [474. Ones and Zeroes](#p0474) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [638. Shopping Offers](#p0638) (Array, Backtracking, Dynamic Programming, Knapsack Problem)
- [879. Profitable Schemes](#p0879) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [956. Tallest Billboard](#p0956) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [1049. Last Stone Weight II](#p1049) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)

---

## <a id="p0514"></a>514. Freedom Trail

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Depth-First Search, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/freedom-trail/) · [Lời giải 4 ngôn ngữ](../../hard/0514-freedom-trail/)

### Bài toán hỏi gì

Một vòng chữ cái có thể xoay từng nấc theo chiều kim đồng hồ hoặc ngược lại; chữ đang ở vị trí 12 giờ có thể được xác nhận bằng một lần bấm nút. Ban đầu chữ đầu tiên của vòng nằm ở 12 giờ. Tìm tổng số thao tác ít nhất (số nấc xoay cộng số lần bấm) để lần lượt đánh ra một chuỗi khóa cho trước.

### Cách nghĩ

- **Tách phần cố định:** số lần bấm luôn đúng bằng độ dài khóa. Chỉ có số nấc xoay là cần tối ưu.
- **Khoảng cách trên vòng:** xoay từ vị trí `p` sang `j` tốn `min(|p - j|, n - |p - j|)` nấc, tức là đi đường ngắn hơn quanh vòng.
- **Tham lam thất bại:** "luôn xoay tới chữ cần tìm gần nhất" nghe hợp lý, nhưng có thể đặt vòng ở chỗ rất xa chữ tiếp theo. Một chữ xuất hiện nhiều lần trên vòng tạo ra nhiều lựa chọn, và lựa chọn hiện tại ảnh hưởng chi phí về sau.
- **Câu hỏi mở khóa:** *sau khi đánh xong `i` chữ, điều gì quyết định tương lai?* Chỉ là **vị trí nào đang ở 12 giờ**. Cách ta tới đó không còn quan trọng. Và vị trí ấy chắc chắn là một trong các vị trí chứa chữ `key[i-1]`. Đó chính là **trạng thái** của quy hoạch động.
- **Truy hồi:** `cost[j]` = số nấc ít nhất để đánh xong phần khóa hiện tại và dừng ở vị trí `j`. Với chữ tiếp theo, mỗi vị trí `j` chứa chữ đó có `cost_mới[j] = min theo p của cost[p] + dist(p, j)`.
- Trạng thái ban đầu chỉ có vị trí 0 với chi phí 0. Đáp án là `min(cost) + độ dài khóa`.

### Kiến thức cần có trước

- Quy hoạch động theo tầng: trạng thái của bước sau chỉ phụ thuộc bước trước (xem [62. Unique Paths](#p0062)).
- Khoảng cách trên vòng tròn (đi hai chiều, lấy chiều ngắn hơn).
- Bảng băm ánh xạ chữ cái → danh sách vị trí.

### Ý tưởng và sơ đồ

Vòng `"godding"` (vị trí: g0 o1 d2 d3 i4 n5 g6), khóa `"gd"`. Các tầng trạng thái và chi phí xoay giữa chúng:

```mermaid
flowchart LR
    S["bắt đầu<br/>vị trí 0, chi phí 0"] -- "0 nấc" --> G0["g ở 0<br/>cost = 0"]
    S -- "1 nấc (đi ngược)" --> G6["g ở 6<br/>cost = 1"]
    G0 -- "2" --> D2["d ở 2<br/>cost = 2"]
    G6 -- "3" --> D2
    G0 -- "3" --> D3["d ở 3<br/>cost = 3"]
    G6 -- "3" --> D3
    D2 --> R(["min = 2<br/>+ 2 lần bấm = 4"])
    D3 --> R
```

Mỗi tầng ứng với một chữ của khóa, mỗi nút là một vị trí của chữ đó trên vòng, mỗi cạnh là số nấc xoay. Bài toán trở thành **đường đi ngắn nhất qua các tầng**, và DP từng tầng giải nó.

Luồng xử lý tổng quát:

```mermaid
flowchart TD
    A["Lập bảng: chữ → các vị trí trên vòng"] --> B["cost = {0: 0}"]
    B --> C{"còn chữ c trong khóa?"}
    C -- "Có" --> D["với mỗi vị trí j của c:<br/>cost_mới[j] = min cost[p] + dist(p, j)"]
    D --> E["cost = cost_mới"] --> C
    C -- "Không" --> F(["trả về min(cost) + độ dài khóa"])
```

### Các bước giải

1. Lập bảng `positions[c]` gồm mọi vị trí của chữ `c` trên vòng.
2. Khởi tạo `cost = {0: 0}`.
3. Với mỗi chữ `c` của khóa: với mỗi vị trí `j` trong `positions[c]`, tính `cost_mới[j] = min(cost[p] + min(|p - j|, n - |p - j|))` trên mọi `p` hiện có; rồi thay `cost = cost_mới`.
4. Trả về giá trị nhỏ nhất của `cost` cộng độ dài khóa.

### Độ phức tạp

- **Thời gian:** O(m · n²) trong trường hợp xấu nhất (vòng toàn một chữ), với n là độ dài vòng, m là độ dài khóa; thực tế nhỏ hơn nhiều vì mỗi chữ chỉ có vài vị trí.
- **Bộ nhớ:** O(n) cho bảng vị trí và hai tầng chi phí.

### Sau bài này bạn nên biết

- Khi tham lam thất bại vì "lựa chọn hôm nay ảnh hưởng ngày mai", hãy hỏi: **trạng thái tối thiểu** cần nhớ để quyết định tương lai là gì? Ở đây chỉ là vị trí đang ở 12 giờ.
- Tách phần chi phí cố định (số lần bấm) ra khỏi phần cần tối ưu giúp truy hồi gọn hơn.
- DP theo tầng chỉ cần giữ hai tầng liên tiếp, tiết kiệm bộ nhớ.
- Khoảng cách vòng tròn `min(d, n - d)` là chi tiết nhỏ nhưng hay quên.

### Bài nâng cao gợi ý

- [1320. Minimum Distance to Type a Word Using Two Fingers](#p1320): trạng thái là vị trí của hai ngón tay, cùng tư duy "vị trí hiện tại quyết định tương lai".
- [72. Edit Distance](#p0072): DP trên hai chuỗi, luyện cách định nghĩa trạng thái và truy hồi.
- [174. Dungeon Game](#p0174): DP có ràng buộc, nơi tham lam theo từng bước cũng thất bại.

### Bài liên quan (cùng tag)

- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Breadth-First Search, Depth-First Search, String)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Breadth-First Search, Depth-First Search, Dynamic Programming)
- [399. Evaluate Division](14-do-thi-bfs-dfs.md#p0399) (Breadth-First Search, Depth-First Search, String)
- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449) (Breadth-First Search, Depth-First Search, String)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Depth-First Search, Dynamic Programming, String)
- [488. Zuma Game](14-do-thi-bfs-dfs.md#p0488) (Breadth-First Search, Dynamic Programming, String)

---

## <a id="p0516"></a>516. Longest Palindromic Subsequence

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-palindromic-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/0516-longest-palindromic-subsequence/)

### Bài toán hỏi gì

Cho một chuỗi, hãy tìm **độ dài** của chuỗi đối xứng (palindrome) dài nhất có thể nhận được bằng cách xóa bớt một số ký tự, giữ nguyên thứ tự các ký tự còn lại. Đây là **dãy con**, không bắt buộc liên tiếp.

### Cách nghĩ

- **Vét cạn:** thử mọi dãy con (2ⁿ cách chọn) rồi kiểm tra đối xứng. Với n = 1000 thì không thể.
- **Nhìn vào hai đầu:** một palindrome được quyết định bởi cặp ký tự ngoài cùng. Xét đoạn `s[i..j]`:
  - nếu `s[i] == s[j]`, hai ký tự này có thể "bọc" lấy palindrome tốt nhất của phần bên trong `s[i+1..j-1]`, được thêm 2;
  - nếu khác nhau, chắc chắn ít nhất một đầu không được dùng, nên đáp án là cái tốt hơn giữa "bỏ đầu trái" và "bỏ đầu phải".
- Câu hỏi mở khóa: *"Đáp án của đoạn `[i, j]` phụ thuộc vào những đoạn nào?"* Chỉ phụ thuộc vào các đoạn **ngắn hơn** nằm bên trong. Đây là dấu hiệu của **quy hoạch động theo khoảng** (interval DP).
- Có một cách nhìn khác cũng đúng: dãy con đối xứng dài nhất của `s` chính là **dãy con chung dài nhất** của `s` và chuỗi đảo ngược của nó. Hai cách cho cùng độ phức tạp, nhưng cách theo khoảng trực tiếp hơn.
- **Tiết kiệm bộ nhớ:** hàng `i` chỉ cần hàng `i + 1`, nên chỉ giữ một mảng một chiều, cẩn thận lưu lại giá trị "đường chéo" `dp[i+1][j-1]` trước khi ghi đè.

### Kiến thức cần có trước

- Khái niệm dãy con và palindrome ([5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) là bản "chuỗi con liên tiếp").
- Quy hoạch động hai chiều, đặc biệt là thứ tự điền bảng.
- Kỹ thuật nén bảng DP còn một hàng (như ở [72. Edit Distance](#p0072)).

### Ý tưởng và sơ đồ

Quyết định tại mỗi ô `dp[i][j]`:

```mermaid
flowchart TD
    A["Đoạn s[i..j]"] --> Q{"s[i] == s[j]?"}
    Q -- "Có" --> B["dp[i][j] = dp[i+1][j-1] + 2<br/>(hai đầu bọc phần trong)"]
    Q -- "Không" --> C["dp[i][j] = max(dp[i+1][j], dp[i][j-1])<br/>(bỏ một đầu)"]
```

Vì `dp[i][j]` cần ô ở hàng dưới (`i + 1`) và ô bên trái (`j - 1`), ta điền `i` từ dưới lên, `j` từ trái sang phải. Với `s = "bbbab"`:

```mermaid
flowchart LR
    S1["'bab' (i=2..4)<br/>b == b → 1 + 2 = 3"] --> S2["'bbab' (i=1..4)<br/>b == b → dp('ba') + 2 = 3"]
    S2 --> S3["'bbbab' (i=0..4)<br/>b == b → dp('bba') + 2 = 4"]
    S3 --> R(["Đáp án 4: 'bbbb'"])
```

### Các bước giải

1. Gọi `dp[i][j]` là đáp án cho `s[i..j]`, với `dp[i][i] = 1`.
2. Duyệt `i` từ `n - 1` về `0`; với mỗi `i`, duyệt `j` từ `i + 1` đến `n - 1` và áp dụng công thức trên.
3. Nén về một mảng `dp[j]`: trước khi ghi đè `dp[j]`, lưu giá trị cũ vào `old`; biến `prev` giữ `dp[i+1][j-1]`, sau mỗi bước gán `prev = old`.
4. Trả về `dp[n - 1]` (tức `dp[0][n-1]`).

### Độ phức tạp

- **Thời gian:** O(n²), mỗi cặp `(i, j)` tính một lần trong O(1).
- **Bộ nhớ:** O(n) nhờ chỉ giữ một hàng.

### Sau bài này bạn nên biết

- **Interval DP:** khi đáp án của một đoạn được ghép từ các đoạn con bên trong, hãy đặt trạng thái là `(i, j)` và điền theo độ dài tăng dần (hoặc `i` giảm dần).
- Phân biệt **chuỗi con** (liên tiếp, bài [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005)) với **dãy con** (không cần liên tiếp, bài này): công thức khác hẳn nhau.
- Mẹo "đảo ngược rồi tìm LCS" biến bài palindrome thành bài hai chuỗi quen thuộc.
- Khi nén bảng 2D về 1D, giá trị đường chéo dễ bị ghi đè; luôn lưu nó trước.

### Bài nâng cao gợi ý

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005): palindrome liên tiếp dài nhất, giải bằng mở rộng từ tâm.
- [1143. Longest Common Subsequence](#p1143): DP hai chuỗi, nền tảng cho cách nhìn "LCS với chuỗi đảo ngược".
- [647. Palindromic Substrings](#p0647): đếm số chuỗi con đối xứng, cùng tư duy mở rộng hai đầu.
- [1312. Minimum Insertion Steps to Make a String Palindrome](#p1312): đáp án chính là `n` trừ độ dài tìm được ở bài này.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0518"></a>518. Coin Change II

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Knapsack Problem, Complete Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/coin-change-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0518-coin-change-ii/)

### Bài toán hỏi gì

Cho một số tiền và các mệnh giá đồng xu (mỗi mệnh giá dùng bao nhiêu lần cũng được), đếm số **tổ hợp** khác nhau tạo ra đúng số tiền đó. Thứ tự các đồng xu không quan trọng: `1 + 2` và `2 + 1` là một cách.

### Cách nghĩ

- **Vét cạn đệ quy:** thử lấy từng đồng xu rồi gọi đệ quy cho phần còn lại. Số nhánh bùng nổ, và tệ hơn nữa là **đếm trùng**: `1 + 2` và `2 + 1` thành hai nhánh khác nhau.
- **Chống đếm trùng:** buộc mọi tổ hợp được xây theo **một thứ tự cố định của mệnh giá**. Ví dụ: dùng hết các đồng loại 1 trước, rồi mới đến loại 2, rồi loại 5. Khi đó mỗi tổ hợp chỉ ứng với đúng một cách xây.
- Câu hỏi mở khóa: *"Sau khi đã xét xong `k` mệnh giá đầu, có bao nhiêu cách tạo ra số tiền `a`?"* Gọi đó là `dp[a]`. Thêm mệnh giá `c` mới: mỗi cách tạo `a` hoặc không dùng `c` (giữ nguyên giá trị cũ) hoặc dùng ít nhất một đồng `c` (bằng số cách tạo `a - c` **đã cho phép dùng `c`**).
- Đây chính là bài toán **cái túi không giới hạn** (unbounded / complete knapsack) ở dạng đếm.
- **Thứ tự hai vòng lặp là tất cả:**
  - Mệnh giá ở vòng **ngoài**, số tiền ở vòng trong: đếm **tổ hợp** (bài này).
  - Số tiền ở vòng ngoài, mệnh giá ở vòng trong: đếm **hoán vị** (các thứ tự khác nhau tính là khác nhau), đó là bài 377.
- Duyệt số tiền **tăng dần** trong vòng trong để `dp[a - c]` đã tính cả việc dùng `c`, nhờ vậy mỗi đồng dùng được nhiều lần.

### Kiến thức cần có trước

- Quy hoạch động một chiều kiểu "đếm số cách", như [70. Climbing Stairs](#p0070).
- Bài cùng chủ đề tìm số đồng ít nhất: [322. Coin Change](#p0322).

### Ý tưởng và sơ đồ

Hai cách đặt vòng lặp cho kết quả khác nhau:

```mermaid
flowchart TD
    Q{"Vòng nào ở ngoài?"} -- "Mệnh giá" --> A["Mỗi tổ hợp được xây<br/>theo thứ tự mệnh giá cố định"] --> A2(["Đếm tổ hợp: bài 518"])
    Q -- "Số tiền" --> B["Đồng xu cuối có thể là bất kỳ loại nào"] --> B2(["Đếm hoán vị: bài 377"])
```

Bảng `dp` với `amount = 5`, `coins = [1, 2, 5]` (mỗi dòng là sau khi thêm một mệnh giá):

```mermaid
flowchart LR
    S["Ban đầu<br/>dp = 1 0 0 0 0 0"] --> C1["Thêm 1<br/>dp = 1 1 1 1 1 1"]
    C1 --> C2["Thêm 2<br/>dp = 1 1 2 2 3 3"]
    C2 --> C5["Thêm 5<br/>dp = 1 1 2 2 3 4"]
    C5 --> R(["Đáp án dp[5] = 4"])
```

### Các bước giải

1. Tạo mảng `dp` dài `amount + 1`, `dp[0] = 1` (tổ hợp rỗng), còn lại bằng 0.
2. Với mỗi mệnh giá `c`, với `a` từ `c` đến `amount`: `dp[a] += dp[a - c]`.
3. Trả về `dp[amount]`.

### Độ phức tạp

- **Thời gian:** O(amount × số mệnh giá).
- **Bộ nhớ:** O(amount).

### Sau bài này bạn nên biết

- **Thứ tự vòng lặp** quyết định đếm tổ hợp hay hoán vị: đây là bẫy kinh điển của các bài cái túi.
- **Cái túi 0/1** (mỗi món một lần) duyệt số tiền **giảm dần**; **cái túi không giới hạn** duyệt **tăng dần**.
- `dp[0] = 1` không phải "mẹo": có đúng một cách tạo ra 0 là không chọn gì.
- **Tràn số:** đề chỉ hứa đáp án vừa số nguyên 32 bit, còn các ô trung gian có thể lớn hơn. Python không lo; trong C# để phép cộng tràn vòng (`unchecked`), trong JS/TS dùng `| 0`. Phép cộng theo modulo 2³² vẫn cho đúng đáp án cuối cùng vì nó vừa 32 bit.

### Bài nâng cao gợi ý

- [322. Coin Change](#p0322): cùng dữ liệu, nhưng tìm số đồng ít nhất (DP lấy min).
- [377. Combination Sum IV](#p0377): đổi chỗ hai vòng lặp, đếm theo thứ tự.
- [416. Partition Equal Subset Sum](#p0416): cái túi 0/1, duyệt giảm dần.
- [494. Target Sum](#p0494): đưa về đếm số tập con có tổng cho trước.

### Bài liên quan (cùng tag)

- [322. Coin Change](#p0322) (Array, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [638. Shopping Offers](#p0638) (Array, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [1449. Form Largest Integer With Digits That Add up to Target](#p1449) (Array, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [279. Perfect Squares](#p0279) (Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [416. Partition Equal Subset Sum](#p0416) (Array, Dynamic Programming, Knapsack Problem)
- [474. Ones and Zeroes](#p0474) (Array, Dynamic Programming, Knapsack Problem)

---

## <a id="p0546"></a>546. Remove Boxes

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-boxes/) · [Lời giải 4 ngôn ngữ](../../hard/0546-remove-boxes/)

### Bài toán hỏi gì

Có một hàng hộp, mỗi hộp mang một màu (số nguyên). Mỗi lượt, ta lấy đi một dải liền nhau các hộp cùng màu dài `t` và được `t²` điểm; các hộp còn lại dồn sát vào nhau. Tìm tổng điểm lớn nhất khi lấy hết hộp.

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự lấy, quay lui trên toàn bộ trạng thái hàng hộp. Số trạng thái bùng nổ theo cấp số mũ.
- **Thử DP khoảng thông thường** `best(l, r)` = điểm tốt nhất cho đoạn `boxes[l..r]`. Không được: giá trị của hộp ở đầu đoạn còn phụ thuộc vào những hộp **ngoài đoạn** có thể sẽ được ghép vào nó. Hàm `best(l, r)` thiếu thông tin, nên hai tình huống khác nhau bị gộp làm một.
- **Câu hỏi then chốt:** cần thêm thông tin gì để trạng thái "đủ" để quyết định? Câu trả lời: số hộp cùng màu với `boxes[l]` **đã được dồn sát bên trái** `l` nhờ các lượt lấy trước đó. Gọi số đó là `k`.
- Định nghĩa `best(l, r, k)` = điểm tốt nhất cho `boxes[l..r]` khi có thêm `k` hộp cùng màu `boxes[l]` dính phía trước `l`. Với nhóm `k + 1` hộp này chỉ có hai số phận:
  1. **Lấy ngay:** được `(k + 1)²`, phần còn lại là `best(l + 1, r, 0)`.
  2. **Để dành:** chọn một `m` trong `(l, r]` cùng màu, dọn sạch đoạn giữa trước (`best(l + 1, m - 1, 0)`), khi đó nhóm dính vào `m` và lớn thêm một: `best(m, r, k + 1)`.
- Hai tối ưu không làm đổi đáp án: gộp ngay dải cùng màu ở đầu đoạn vào `k`; và trong lựa chọn 2 chỉ thử `m` là hộp **đầu** của mỗi dải cùng màu (hộp sau trong cùng dải không thể tốt hơn).
- Bài học lớn: khi DP "thiếu thông tin", hãy **thêm một chiều trạng thái** mô tả phần ngữ cảnh bên ngoài đang ảnh hưởng.

### Kiến thức cần có trước

- Quy hoạch động trên khoảng (interval DP), ví dụ [312. Burst Balloons](#p0312).
- Đệ quy có nhớ (memoization) và cách chọn trạng thái.
- Bất đẳng thức `(a + b)² > a² + b²`: gộp nhóm luôn lợi hơn lấy riêng, đó là lý do đáng "để dành".

### Ý tưởng và sơ đồ

Ví dụ nhỏ `[1, 2, 1]`. Lấy riêng từng hộp được 3 điểm; nhưng lấy hộp `2` trước để hai hộp `1` dính nhau thì được `1 + 4 = 5`:

```mermaid
flowchart TD
    S["best(0, 2, k=0)<br/>hàng 1 2 1"] -- "Lấy ngay hộp 1 đầu" --> A["1² + best(1, 2, 0)<br/>= 1 + 2 = 3"]
    S -- "Để dành: ghép với hộp 1 tại m = 2" --> B["best(1, 1, 0) + best(2, 2, k=1)"]
    B --> B1["best(1, 1, 0) = 1<br/>lấy hộp 2"]
    B --> B2["best(2, 2, 1) = 2² = 4<br/>hai hộp 1 dính nhau"]
    B1 --> T(["1 + 4 = 5 ★"])
    B2 --> T
```

Sơ đồ quyết định cho một trạng thái tổng quát:

```mermaid
flowchart TD
    X["best(l, r, k)"] --> G["Gộp dải cùng màu ở đầu:<br/>l++, k++ khi boxes[l+1] = boxes[l]"]
    G --> M{"Đã có trong memo?"}
    M -- "Có" --> RET(["Trả giá trị đã lưu"])
    M -- "Chưa" --> O1["res = (k+1)² + best(l+1, r, 0)"]
    O1 --> L["Với mỗi m > l, boxes[m] = boxes[l]<br/>và m là đầu một dải"]
    L --> O2["res = max(res,<br/>best(l+1, m-1, 0) + best(m, r, k+1))"]
    O2 --> SAVE["Lưu memo, trả res"]
```

### Các bước giải

1. Định nghĩa `best(l, r, k)`; nếu `l > r` trả 0.
2. Trong khi `boxes[l + 1] == boxes[l]`, tăng `l` và `k`.
3. Nếu trạng thái đã có trong memo, trả luôn.
4. `res = (k + 1)² + best(l + 1, r, 0)`.
5. Với mỗi `m` từ `l + 2` đến `r` mà `boxes[m] == boxes[l]` và `boxes[m - 1] != boxes[m]`: `res = max(res, best(l + 1, m - 1, 0) + best(m, r, k + 1))`.
6. Lưu và trả `res`. Đáp án là `best(0, n - 1, 0)`.

### Độ phức tạp

- **Thời gian:** O(n⁴) trong trường hợp xấu nhất (O(n³) trạng thái, mỗi trạng thái O(n) lựa chọn); với n ≤ 100 và hai tối ưu trên, chạy nhanh trong thực tế.
- **Bộ nhớ:** O(n³) cho bảng memo, cộng O(n) độ sâu đệ quy.

### Sau bài này bạn nên biết

- Dấu hiệu DP **thiếu chiều**: cùng một `(l, r)` nhưng đáp án còn phụ thuộc vào thứ gì đó bên ngoài. Hãy đưa "thứ đó" vào trạng thái.
- Interval DP thường có dạng "phần tử đầu đoạn đi với ai": hoặc đứng một mình, hoặc ghép với một phần tử `m` phía sau, chia bài toán tại `m`.
- Memo dùng 0 làm "chưa tính" chỉ an toàn khi mọi đáp án thật đều dương; ở đây đoạn khác rỗng luôn được ít nhất 1 điểm.
- Lợi ích của việc gộp đến từ hàm lồi `t²`; nếu điểm là `t` thì thứ tự không quan trọng và bài trở nên tầm thường.

### Bài nâng cao gợi ý

- [312. Burst Balloons](#p0312): interval DP kinh điển, chọn phần tử bị xử lý **cuối cùng** trong đoạn.
- [664. Strange Printer](#p0664): cùng mẫu "ký tự đầu đoạn ghép với một ký tự cùng loại phía sau".
- [1000. Minimum Cost to Merge Stones](#p1000): interval DP có thêm chiều "số đống", tương tự ý thêm chiều trạng thái ở đây.
- [488. Zuma Game](14-do-thi-bfs-dfs.md#p0488): cũng là trò xóa dải cùng màu, nhưng giải bằng tìm kiếm.

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Array, Dynamic Programming, Memoization)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, Memoization)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Memoization)
- [638. Shopping Offers](#p0638) (Array, Dynamic Programming, Memoization)
- [691. Stickers to Spell Word](#p0691) (Array, Dynamic Programming, Memoization)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Array, Dynamic Programming, Memoization)

---

## <a id="p0552"></a>552. Student Attendance Record II

**Độ khó:** Khó · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/student-attendance-record-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0552-student-attendance-record-ii/)

### Bài toán hỏi gì

Đếm số chuỗi điểm danh dài `n` tạo từ ba chữ `A` (vắng), `L` (muộn), `P` (có mặt) sao cho tổng số `A` ít hơn 2 và không bao giờ có 3 chữ `L` liền nhau. Kết quả lấy theo modulo 1e9+7.

### Cách nghĩ

- **Ngây thơ:** sinh hết `3^n` chuỗi rồi kiểm tra. Với `n` cỡ hàng chục nghìn thì vô vọng.
- **Câu hỏi then chốt:** khi đã viết xong `i` ngày đầu, để biết **có thể viết tiếp chữ nào**, ta cần nhớ những gì về quá khứ? Không cần cả chuỗi. Chỉ cần hai thông tin:
  - đã dùng bao nhiêu `A` (0 hoặc 1);
  - chuỗi đang **kết thúc** bằng bao nhiêu `L` liên tiếp (0, 1 hoặc 2).
- Hai thông tin này tạo ra đúng **6 trạng thái**. Mọi chuỗi cùng trạng thái có "tương lai" giống hệt nhau, nên ta gộp chúng lại và chỉ đếm số lượng. Đây chính là tinh thần của quy hoạch động: **nén lịch sử thành trạng thái đủ dùng**.
- Mỗi ngày thêm một chữ là một bước chuyển trạng thái. Đếm theo từng ngày, mỗi ngày chỉ tốn hằng số phép tính, nên tổng cộng O(n).
- Một cách nhìn khác là máy trạng thái hữu hạn (automaton): chuỗi hợp lệ là đường đi dài `n` trong đồ thị 6 đỉnh. Với `n` cực lớn có thể lũy thừa ma trận 6x6 để được O(log n), nhưng ở đây O(n) đã đủ.

### Kiến thức cần có trước

- Quy hoạch động một chiều, kiểu [70. Climbing Stairs](#p0070) (đếm cách đi cầu thang).
- Phép cộng theo modulo: lấy dư sau mỗi lần cộng để không tràn số.
- Khái niệm máy trạng thái: trạng thái và cạnh chuyển.

### Ý tưởng và sơ đồ

Gọi trạng thái là `(a, l)`: `a` là số `A` đã dùng, `l` là số `L` ở cuối. Ba chữ cái cho ba loại cạnh:

```mermaid
flowchart LR
    S00["(0,0)"] -- "L" --> S01["(0,1)"]
    S01 -- "L" --> S02["(0,2)"]
    S00 -- "P" --> S00
    S01 -- "P" --> S00
    S02 -- "P" --> S00
    S00 -- "A" --> S10["(1,0)"]
    S01 -- "A" --> S10
    S02 -- "A" --> S10
    S10 -- "L" --> S11["(1,1)"]
    S11 -- "L" --> S12["(1,2)"]
    S10 -- "P" --> S10
    S11 -- "P" --> S10
    S12 -- "P" --> S10
```

Không có cạnh `L` đi ra từ `(·,2)` (sẽ thành 3 chữ `L`) và không có cạnh `A` đi ra từ hàng `a = 1` (sẽ thành 2 chữ `A`). Mọi luật của đề nằm gọn trong những cạnh bị **thiếu**.

Bảng đếm cho vài ngày đầu (tổng chính là đáp án với `n` tương ứng):

```mermaid
flowchart TD
    D0["Ngày 0: (0,0)=1<br/>tổng 1"] --> D1["Ngày 1: (0,0)=1, (0,1)=1, (1,0)=1<br/>tổng 3"]
    D1 --> D2["Ngày 2: (0,0)=2, (0,1)=1, (0,2)=1<br/>(1,0)=3, (1,1)=1<br/>tổng 8"]
    D2 --> D3["Ngày 3: tổng 19"]
```

### Các bước giải

1. Tạo bảng `dp[2][3]`, gán `dp[0][0] = 1` (chuỗi rỗng).
2. Lặp `n` lần; mỗi lần tạo bảng `nxt` toàn 0 và với mỗi trạng thái `(a, l)` có `cur = dp[a][l]`:
   - thêm `P`: `nxt[a][0] += cur`;
   - thêm `L` nếu `l < 2`: `nxt[a][l+1] += cur`;
   - thêm `A` nếu `a == 0`: `nxt[1][0] += cur`.
3. Lấy modulo sau mỗi phép cộng, rồi gán `dp = nxt`.
4. Đáp án là tổng sáu ô của `dp`, lấy modulo.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ngày xử lý 6 trạng thái với tối đa 3 cạnh.
- **Bộ nhớ:** O(1), chỉ giữ hai bảng 2x3.

### Sau bài này bạn nên biết

- Mẫu **DP trên trạng thái nén**: hỏi "để quyết định bước tiếp theo, tôi cần nhớ gì?" rồi lấy đúng chừng đó làm trạng thái.
- Ràng buộc kiểu "không quá k lần liên tiếp" thường được mã hóa bằng một biến đếm **độ dài đuôi**.
- Khi mỗi bước chỉ phụ thuộc bước trước, giữ hai bảng (hoặc một bảng cuộn) thay vì cả mảng `n` dòng.
- Trong C#, cộng dồn bằng `long` rồi mới lấy modulo để tránh tràn `int`; trong JS, các giá trị sau modulo nhỏ hơn 2^31 nên tổng hai số vẫn chính xác.

### Bài nâng cao gợi ý

- [551. Student Attendance Record I](04-xu-ly-chuoi.md#p0551): bản dễ, chỉ kiểm tra một chuỗi có hợp lệ không.
- [935. Knight Dialer](#p0935): cùng mẫu đếm đường đi dài `n` trên đồ thị trạng thái nhỏ, lấy modulo.
- [1220. Count Vowels Permutation](#p1220): luật "chữ nào được đứng sau chữ nào" biến thành cạnh chuyển trạng thái.
- [70. Climbing Stairs](#p0070): dạng DP đếm cơ bản nhất, nên nắm chắc trước khi làm bài này.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p0576"></a>576. Out of Boundary Paths

**Độ khó:** Trung bình · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/out-of-boundary-paths/) · [Lời giải 4 ngôn ngữ](../../medium/0576-out-of-boundary-paths/)

### Bài toán hỏi gì

Một quả bóng nằm ở một ô của lưới `m × n`, mỗi bước lăn sang một trong bốn ô kề (lên, xuống, trái, phải) và được lăn tối đa `maxMove` bước. Đếm số **dãy bước** đưa bóng ra khỏi lưới (dừng ngay khi ra ngoài), lấy theo modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** đệ quy thử cả bốn hướng ở mỗi bước: cây đệ quy có tới `4^maxMove` nhánh, với `maxMove = 50` là vô vọng.
- **Câu hỏi mở khóa:** tương lai của quả bóng phụ thuộc vào gì? Chỉ vào **(vị trí hiện tại, số bước còn lại)**, không phụ thuộc đường đã đi. Có tối đa `m · n · maxMove` trạng thái như vậy, nên rất nhiều nhánh đệ quy đang tính lại cùng một thứ: dấu hiệu của **quy hoạch động**.
- Thay vì liệt kê đường đi, ta **đếm số cách**: `cur[r][c]` = số cách bóng đang đứng ở ô `(r, c)` sau `k` bước. Từ lớp `k` sang lớp `k + 1`, mỗi ô "rải" số cách của nó sang bốn ô kề.
- Khi ô kề nằm **ngoài lưới**, các cách đó vừa thoát ra: cộng chúng vào đáp án và không theo dõi tiếp (dãy bước dừng ở đó). Đây chính là điều kiện "dừng ngay khi ra ngoài" được mã hóa tự nhiên.
- Vì mỗi lớp chỉ cần lớp trước, giữ hai bảng `m × n` là đủ.

### Kiến thức cần có trước

- Quy hoạch động đếm số đường trên lưới: [62. Unique Paths](#p0062).
- Phép cộng theo modulo: lấy dư sau mỗi phép cộng để số không phình to (C# dùng `long`).

### Ý tưởng và sơ đồ

Mỗi bước, một ô có `w` cách sẽ đẩy `w` sang từng hướng:

```mermaid
flowchart LR
    C["Ô (r, c)<br/>cur = w"] --> U{"Ô kề nằm<br/>trong lưới?"}
    U -- "Có" --> N["nxt[ô kề] += w"]
    U -- "Không" --> O["đáp án += w<br/>(bóng đã ra ngoài)"]
```

Ví dụ lưới 2 × 2, bắt đầu ở `(0, 0)`, `maxMove = 2`:

```mermaid
flowchart TD
    L0["Lớp 0: (0,0) có 1 cách"] --> S1["Bước 1: lên và trái ra ngoài: +2<br/>(0,1) và (1,0) mỗi ô 1 cách"]
    S1 --> S2["Bước 2: mỗi ô (0,1), (1,0)<br/>có 2 hướng ra ngoài: +4"]
    S2 --> R(["Đáp án = 2 + 4 = 6"])
```

Lớp sau lớp, giống như nước lan trên lưới; phần tràn qua mép chính là thứ ta đếm.

### Các bước giải

1. Tạo bảng `cur` toàn 0, đặt `cur[startRow][startColumn] = 1`; `out = 0`.
2. Lặp `maxMove` lần:
   1. Tạo bảng `nxt` toàn 0.
   2. Với mỗi ô có `ways > 0` và mỗi hướng: ô kề trong lưới thì `nxt[ô kề] += ways`, ngoài lưới thì `out += ways` (đều lấy modulo).
   3. `cur = nxt`.
3. Trả về `out`.

### Độ phức tạp

- **Thời gian:** O(maxMove · m · n), mỗi lớp xét mỗi ô với 4 hướng.
- **Bộ nhớ:** O(m · n) cho hai lớp.

### Sau bài này bạn nên biết

- Khi đệ quy phân nhánh theo hướng đi, hãy hỏi trạng thái thật sự là gì; nếu ít trạng thái thì chuyển sang **DP theo số bước** (hoặc đệ quy có nhớ).
- Hai cách viết tương đương: **kéo** (`dp[k][ô] = tổng dp[k-1][ô kề]`) và **đẩy** (rải giá trị sang ô kề). Cách đẩy ở đây giúp đếm phần thoát ra rất tự nhiên.
- Đừng quên modulo sau mỗi phép cộng; trong C#/Java cộng bốn số gần 10^9 sẽ tràn `int`.
- Thử trường hợp `maxMove = 0` (đáp án 0) và lưới 1 × 1.

### Bài nâng cao gợi ý

- [62. Unique Paths](#p0062): đếm số đường trên lưới, DP lưới cơ bản nhất.
- [688. Knight Probability in Chessboard](#p0688): cùng khung "lớp theo số bước", nhưng tính xác suất và đi theo nước mã.
- [935. Knight Dialer](#p0935): DP theo số bước trên một đồ thị nhỏ cố định, lấy modulo.
- [1269. Number of Ways to Stay in the Same Place After Some Steps](#p1269): DP theo số bước trên đường thẳng, với nhận xét chỉ cần xét các vị trí đi tới được.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p0583"></a>583. Delete Operation for Two Strings

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Longest Common Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-operation-for-two-strings/) · [Lời giải 4 ngôn ngữ](../../medium/0583-delete-operation-for-two-strings/)

### Bài toán hỏi gì

Cho hai từ. Mỗi bước được xóa một ký tự ở một trong hai từ. Tìm số bước ít nhất để hai từ trở nên giống hệt nhau.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách xóa: số tập con ký tự là `2^m · 2^n`, quá lớn.
- **Đổi góc nhìn: nhìn vào thứ còn lại, không nhìn thứ bị xóa.** Xóa ký tự không làm đổi thứ tự những ký tự còn lại, nên phần còn lại của mỗi từ là một **dãy con**. Hai phần còn lại phải bằng nhau, tức là một **dãy con chung**.
- Muốn xóa ít nhất thì phải giữ nhiều nhất: giữ **dãy con chung dài nhất** (LCS) có độ dài `L`. Khi đó xóa `m - L` ký tự ở từ thứ nhất và `n - L` ở từ thứ hai, tổng `m + n - 2L`.
- Bài khó quy về một bài kinh điển: LCS giải bằng quy hoạch động trên hai tiền tố. Xét ký tự cuối của hai tiền tố: nếu bằng nhau thì cả hai cùng được giữ, nếu khác nhau thì ít nhất một trong hai phải bỏ, chọn cách tốt hơn.
- Có thể viết DP trực tiếp cho số bước xóa (`dp[i][j]` = số bước ít nhất cho hai tiền tố), công thức gần giống [72. Edit Distance](#p0072) nhưng không có phép thay. Hai cách cho cùng kết quả; cách qua LCS dễ nhớ hơn.

### Kiến thức cần có trước

- Khái niệm dãy con (giữ thứ tự, có thể bỏ phần tử).
- Quy hoạch động hai chiều trên hai chuỗi, như [72. Edit Distance](#p0072).
- Kỹ thuật thu gọn bảng DP về một hàng.

### Ý tưởng và sơ đồ

Công thức chuyển trạng thái của LCS, ô `dp[i][j]` phụ thuộc ba ô:

```mermaid
flowchart TD
    Q{"word1[i-1] == word2[j-1]?"} -- "Bằng" --> D["dp[i][j] = dp[i-1][j-1] + 1<br/>(ô chéo trên trái)"]
    Q -- "Khác" --> M["dp[i][j] = max(dp[i-1][j], dp[i][j-1])<br/>(ô trên hoặc ô trái)"]
```

Với `"sea"` và `"eat"`: LCS là `"ea"`, `L = 2`, nên đáp án `3 + 3 - 4 = 2` (xóa `s` ở từ đầu, xóa `t` ở từ sau).

```mermaid
flowchart LR
    A["sea"] -- "xóa s" --> C["ea"]
    B["eat"] -- "xóa t" --> C
    C --> R(["2 bước = 3 + 3 - 2 × 2"])
```

Khi chỉ giữ một hàng `dp[j]`, giá trị cũ của `dp[j]` trước khi ghi là "ô trên", `dp[j-1]` vừa ghi là "ô trái", còn "ô chéo" phải lưu tạm trong biến `diag` trước khi bị ghi đè.

### Các bước giải

1. Tạo mảng `dp` dài `n + 1` toàn 0.
2. Với mỗi `i` từ 1 tới `m`: đặt `diag = 0`; với mỗi `j` từ 1 tới `n`:
   1. `up = dp[j]`.
   2. Nếu hai ký tự bằng nhau, `dp[j] = diag + 1`; ngược lại `dp[j] = max(up, dp[j-1])`.
   3. `diag = up`.
3. Trả về `m + n - 2 * dp[n]`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô tính O(1).
- **Bộ nhớ:** O(n), một hàng.

### Sau bài này bạn nên biết

- Mẹo **"nhìn phần giữ lại thay vì phần bỏ đi"** thường biến bài tối thiểu số thao tác thành bài tối đa một cấu trúc quen thuộc.
- LCS là khuôn cho rất nhiều bài trên hai chuỗi; nhớ công thức ba ô.
- Khi nén DP về một hàng, cẩn thận với ô chéo: phải lưu trước khi ghi đè.

### Bài nâng cao gợi ý

- [1143. Longest Common Subsequence](#p1143): bài LCS gốc.
- [72. Edit Distance](#p0072): thêm phép chèn và thay, DP cùng dạng hai tiền tố.
- [712. Minimum ASCII Delete Sum for Two Strings](#p0712): cùng bài nhưng mỗi lần xóa tốn chi phí bằng mã ASCII của ký tự.
- [115. Distinct Subsequences](#p0115): đếm số cách một chuỗi xuất hiện như dãy con của chuỗi kia.

### Bài liên quan (cùng tag)

- [712. Minimum ASCII Delete Sum for Two Strings](#p0712) (Dynamic Programming, Longest Common Subsequence, String)
- [1092. Shortest Common Supersequence](#p1092) (Dynamic Programming, Longest Common Subsequence, String)
- [1143. Longest Common Subsequence](#p1143) (Dynamic Programming, Longest Common Subsequence, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)

---

## <a id="p0600"></a>600. Non-negative Integers without Consecutive Ones

**Độ khó:** Khó · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/) · [Lời giải 4 ngôn ngữ](../../hard/0600-non-negative-integers-without-consecutive-ones/)

### Bài toán hỏi gì

Đếm có bao nhiêu số nguyên từ 0 tới `n` (tính cả `n`) mà biểu diễn nhị phân **không có hai bit 1 đứng cạnh nhau**.

### Cách nghĩ

- **Ngây thơ:** duyệt mọi số từ 0 tới `n` và kiểm tra `x & (x >> 1) == 0`. Với `n` cỡ 10^9 là quá chậm.
- **Bước 1, bài dễ hơn: không có giới hạn `n`.** Có bao nhiêu chuỗi `k` bit (cho phép số 0 ở đầu) không chứa `11`? Gọi là `f(k)`. Xét bit đầu: nếu là `0`, phần còn lại là chuỗi hợp lệ bất kỳ dài `k - 1`; nếu là `1` thì bit kế phải là `0`, phần còn lại là chuỗi hợp lệ dài `k - 2`. Vậy `f(k) = f(k-1) + f(k-2)`, với `f(0) = 1`, `f(1) = 2`: chính là **dãy Fibonacci**.
- **Bước 2, thêm giới hạn `n`: kỹ thuật "digit DP".** Mỗi số `x < n` trùng với `n` ở vài bit cao nhất, rồi tới một vị trí mà `n` có bit 1 còn `x` có bit 0. Từ vị trí đó trở xuống, `x` đã chắc chắn nhỏ hơn `n`, nên các bit thấp hơn được **tự do**, chỉ cần không chứa `11`.
- Vậy đi từ bit cao xuống: tại mỗi bit `k` mà `n` có bit 1, cộng `f(k)` cho các số "đặt 0 ở đây, bên dưới tự do". Phần tiền tố trùng với `n` phải hợp lệ: nếu `n` có **hai bit 1 liền nhau** thì mọi số tiếp tục bám theo `n` đều chứa `11`, ta **dừng ngay** (đã đếm đủ).
- Nếu đi hết các bit mà không dừng thì bản thân `n` hợp lệ: cộng thêm 1.
- Vì sao đặt 0 ở bit `k` không làm hỏng ràng buộc với bit trước? Bit 0 không bao giờ tạo `11`, nên phần dưới chỉ cần tự hợp lệ.

### Kiến thức cần có trước

- Dãy Fibonacci và bài leo cầu thang [70. Climbing Stairs](#p0070).
- Biểu diễn nhị phân, đọc bit thứ `k` bằng `(n >> k) & 1`.
- Ý tưởng đếm "các số nhỏ hơn `n`" theo tiền tố chung (digit DP).

### Ý tưởng và sơ đồ

Công thức Fibonacci cho chuỗi `k` bit tự do:

```mermaid
flowchart TD
    K["Chuỗi k bit, không có 11"] --> Z["Bit đầu 0<br/>còn k-1 bit tự do: f(k-1)"]
    K --> O["Bit đầu 1, bit kế bắt buộc 0<br/>còn k-2 bit tự do: f(k-2)"]
    Z --> S(["f(k) = f(k-1) + f(k-2)"])
    O --> S
```

Lần theo `n = 5` (nhị phân `101`), bảng `f = [1, 2, 3, 5, ...]`:

```mermaid
flowchart LR
    B2["bit 2 = 1<br/>đặt 0 ở đây: + f(2) = 3<br/>(số 0..3 hợp lệ: 0,1,2)"] --> B1["bit 1 = 0<br/>phải bám theo n"]
    B1 --> B0["bit 0 = 1<br/>đặt 0 ở đây: + f(0) = 1<br/>(số 4)"]
    B0 --> E["Không gặp 11<br/>n = 5 hợp lệ: + 1"]
    E --> R(["3 + 1 + 1 = 5"])
```

Năm số đó là 0, 1, 2, 4, 5 (số 3 = `11` bị loại).

### Các bước giải

1. Tính `f[0..31]`: `f[0] = 1`, `f[1] = 2`, `f[k] = f[k-1] + f[k-2]`.
2. `count = 0`, `prev = 0`; duyệt `k` từ 30 xuống 0.
3. Nếu bit `k` của `n` là 1: `count += f[k]`; nếu `prev` cũng là 1 thì trả về `count`; đặt `prev = 1`.
4. Nếu bit `k` là 0: `prev = 0`.
5. Hết vòng lặp: trả về `count + 1`.

### Độ phức tạp

- **Thời gian:** O(log n), một bước cho mỗi bit.
- **Bộ nhớ:** O(1) (bảng 32 phần tử).

### Sau bài này bạn nên biết

- **Digit DP**: đếm các số `≤ n` thỏa tính chất bằng cách duyệt chữ số (bit) từ cao xuống, tại mỗi chữ số của `n` cộng số cách "đặt nhỏ hơn ở đây, phần dưới tự do".
- Đếm chuỗi tránh một mẫu cục bộ thường cho ra **truy hồi tuyến tính** (ở đây Fibonacci).
- Ba chỗ dễ sai: quên đếm chính `n` (+1 cuối), quên dừng khi tiền tố của `n` đã vi phạm, và quên số 0.
- Kiểm chứng bằng cách so với lời giải duyệt trâu cho các `n` nhỏ.

### Bài nâng cao gợi ý

- [70. Climbing Stairs](#p0070): truy hồi Fibonacci cơ bản đứng sau `f(k)`.
- [233. Number of Digit One](05-toan-va-bit.md#p0233): đếm theo từng chữ số thập phân của `n`, cùng tư duy digit DP.
- [902. Numbers At Most N Given Digit Set](05-toan-va-bit.md#p0902): digit DP với tập chữ số cho trước.
- [1012. Numbers With Repeated Digits](05-toan-va-bit.md#p1012): digit DP kết hợp đếm hoán vị, khó hơn.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p0629"></a>629. K Inverse Pairs Array

**Độ khó:** Khó · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/k-inverse-pairs-array/) · [Lời giải 4 ngôn ngữ](../../hard/0629-k-inverse-pairs-array/)

### Bài toán hỏi gì

Đếm số hoán vị của các số `1..n` có **đúng** `k` cặp nghịch thế (cặp vị trí `i < j` mà số đứng trước lớn hơn số đứng sau). Kết quả lấy theo modulo `10^9 + 7`.

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị và đếm nghịch thế, O(n! · n²). Chỉ dùng được với n rất nhỏ (và rất hữu ích để kiểm tra lời giải).
- **Câu hỏi then chốt:** dựng hoán vị **từng bước** thế nào để số nghịch thế thay đổi một cách dễ kiểm soát? Hãy chèn các số theo thứ tự tăng dần. Khi chèn số `i` (lớn nhất hiện có) vào một hoán vị của `1..i-1`:
  - đặt nó cách cuối `p` vị trí thì nó đứng trước đúng `p` số nhỏ hơn, tạo đúng `p` nghịch thế mới;
  - các nghịch thế cũ giữ nguyên vì thứ tự tương đối của các số cũ không đổi;
  - `p` chạy từ `0` đến `i - 1`.
- Từ đó có công thức: `dp[i][j] = dp[i-1][j] + dp[i-1][j-1] + ... + dp[i-1][j-i+1]`.
- **Tối ưu:** tính trực tiếp tốn O(n · k · n). Nhưng tổng cho `j` chỉ là tổng cho `j - 1` **trượt** thêm một ô: thêm `dp[i-1][j]`, bỏ `dp[i-1][j-i]`. Đây là kỹ thuật **cửa sổ trượt trên mảng DP** (hay tổng tiền tố), đưa mỗi ô về O(1).

### Kiến thức cần có trước

- Khái niệm nghịch thế và hoán vị.
- Quy hoạch động hai chiều, tối ưu bộ nhớ còn hai hàng.
- Số học modulo, đặc biệt là phép trừ có thể ra số âm.

### Ý tưởng và sơ đồ

Chèn số 3 vào hoán vị `[1, 2]` (0 nghịch thế):

```mermaid
flowchart LR
    B["[1, 2]<br/>0 nghịch thế"] --> P0["[1, 2, 3]<br/>p = 0: +0"]
    B --> P1["[1, 3, 2]<br/>p = 1: +1"]
    B --> P2["[3, 1, 2]<br/>p = 2: +2"]
```

Sự phụ thuộc trong bảng DP, với `i = 3` (cửa sổ dài 3):

```mermaid
flowchart TD
    A["dp[3][j-1]"] --> C["dp[3][j]"]
    B["+ dp[2][j] (ô mới vào cửa sổ)"] --> C
    D["- dp[2][j-3] (ô rơi khỏi cửa sổ)"] --> C
```

Một vài hàng đầu tiên (cột là `j = 0, 1, 2, 3`):

```mermaid
flowchart TD
    R1["i = 1: 1, 0, 0, 0"] --> R2["i = 2: 1, 1, 0, 0"]
    R2 --> R3["i = 3: 1, 2, 2, 1"]
    R3 --> R4["i = 4: 1, 3, 5, 6"]
```

Hàng `i = 3` có tổng 6 = 3!, đúng bằng số hoán vị của ba phần tử.

### Các bước giải

1. `prev = [1, 0, ..., 0]` độ dài `k + 1` (một số, không nghịch thế).
2. Với `i = 2..n`, tính `cur[j] = cur[j-1] + prev[j] - (j >= i ? prev[j-i] : 0)` cho `j = 0..k`, lấy modulo và cộng lại modulo nếu bị âm.
3. Gán `prev = cur`; cuối cùng trả về `prev[k]`.

### Độ phức tạp

- **Thời gian:** O(n · k).
- **Bộ nhớ:** O(k), chỉ giữ hai hàng.

### Sau bài này bạn nên biết

- **Dựng cấu trúc bằng cách chèn phần tử lớn nhất** là một cách nhìn mạnh cho bài đếm hoán vị: ảnh hưởng của bước chèn trở nên độc lập với phần đã có.
- Khi công thức DP là tổng của một **cửa sổ liên tiếp** các ô hàng trước, hãy dùng cửa sổ trượt hoặc tổng tiền tố để bỏ một vòng lặp.
- Trừ trong modulo: kết quả có thể âm (C#, JS), cần cộng thêm modulo; trong C# dùng `long` để tổng không tràn.
- Có thể dừng sớm vì số nghịch thế tối đa của `i` phần tử là `i(i-1)/2`.

### Bài nâng cao gợi ý

- [903. Valid Permutations for DI Sequence](#p0903): đếm hoán vị thỏa mẫu tăng/giảm, cũng là DP có tối ưu bằng tổng tiền tố.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm một dạng cặp nghịch thế trong mảng cho trước bằng chia để trị.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): đếm nghịch thế theo từng phần tử bằng Fenwick tree hoặc sắp xếp trộn.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p0638"></a>638. Shopping Offers

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask, Knapsack Problem, Complete Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/shopping-offers/) · [Lời giải 4 ngôn ngữ](../../medium/0638-shopping-offers/)

### Bài toán hỏi gì

Cửa hàng có giá lẻ cho từng món và một số gói khuyến mãi (mỗi gói gồm số lượng cố định của vài món với một giá cố định). Cần mua **đúng** số lượng yêu cầu của mỗi món, không được thừa, với tổng tiền nhỏ nhất; mỗi gói dùng được bao nhiêu lần cũng được.

### Cách nghĩ

- **Thử tham lam?** Chọn gói "lời nhất" trước không đúng: một gói lời nhưng làm thừa hàng có thể chặn các gói khác. Bài này cần xét hết các lựa chọn.
- **Định nghĩa trạng thái:** điều duy nhất quyết định chi phí còn lại là *"mỗi món còn thiếu bao nhiêu"*, tức một vectơ `need`. Từ một trạng thái ta có hai loại lựa chọn:
  - trả giá lẻ cho toàn bộ phần còn thiếu (luôn hợp lệ);
  - áp một gói không vượt quá nhu cầu của bất kỳ món nào, rồi giải tiếp trạng thái nhỏ hơn.
- Đây là **ba lô không giới hạn nhiều chiều** (complete knapsack): mỗi gói là một "món đồ" dùng lặp lại, "sức chứa" là vectơ nhu cầu.
- **Câu hỏi mở khóa:** có bao nhiêu trạng thái khác nhau? Tối đa 6 món, mỗi món nhu cầu tối đa 10, nên tối đa 11⁶ ≈ 1,77 triệu vectơ, và thực tế số vectơ đạt tới được ít hơn nhiều. Vì cùng một vectơ được tới bằng nhiều thứ tự áp gói khác nhau, **ghi nhớ (memoization)** biến cây quay lui khổng lồ thành DP trên các vectơ.
- **Tỉa sớm:** gói nào có giá không rẻ hơn tổng giá lẻ của nó thì không bao giờ có ích, bỏ ngay từ đầu.

### Kiến thức cần có trước

- Quay lui (backtracking) và đệ quy có ghi nhớ.
- Ba lô không giới hạn một chiều, như [322. Coin Change](#p0322).
- Dùng bộ (tuple) hoặc chuỗi làm khóa của bảng băm.

### Ý tưởng và sơ đồ

Ví dụ giá `[2, 5]`, gói A = (3 món 1, 0 món 2, giá 5), gói B = (1 món 1, 2 món 2, giá 10), cần `[3, 2]`:

```mermaid
flowchart TD
    R["need = [3, 2]<br/>giá lẻ: 6 + 10 = 16"] -- "gói A (5)" --> A["need = [0, 2]<br/>giá lẻ: 10"]
    R -- "gói B (10)" --> B["need = [2, 0]<br/>giá lẻ: 4"]
    A --> A1(["5 + 10 = 15"])
    B --> B1(["10 + 4 = 14"])
    R --> M(["min(16, 15, 14) = 14"])
```

Một lời gọi `best(need)`:

```mermaid
flowchart TD
    S["best(need)"] --> C{"need đã có trong memo?"}
    C -- "Có" --> RET(["Trả về giá đã lưu"])
    C -- "Không" --> P["cost = giá lẻ của need"]
    P --> L["Với mỗi gói"]
    L --> F{"Gói vượt nhu cầu<br/>ở món nào không?"}
    F -- "Không" --> U["cost = min(cost,<br/>giá gói + best(need - gói))"]
    F -- "Có" --> L
    U --> L
    L -- "hết gói" --> SAVE(["Lưu memo, trả về cost"])
```

### Các bước giải

1. Lọc bỏ các gói có giá không nhỏ hơn giá lẻ của chính nó.
2. Viết `best(need)`: khởi tạo bằng giá lẻ của `need`.
3. Với mỗi gói còn lại, nếu `need[i] >= gói[i]` với mọi `i`, thử `giá gói + best(need - gói)`.
4. Lưu kết quả theo vectơ `need`, trả về `best(needs)`.

### Độ phức tạp

- **Thời gian:** O(S · m · n), với S là số vectơ nhu cầu đạt được (≤ 11ⁿ), m số gói, n số món.
- **Bộ nhớ:** O(S · n) cho bảng ghi nhớ (mỗi khóa dài n).

### Sau bài này bạn nên biết

- Khi lời giải quay lui lặp lại cùng một "phần việc còn lại", hãy gọi tên trạng thái đó và ghi nhớ nó: quay lui + memo = DP từ trên xuống.
- Trạng thái DP không nhất thiết là một số; một vectơ nhỏ cũng được, miễn số trạng thái có giới hạn.
- Luôn giữ một lựa chọn "an toàn" (ở đây là mua lẻ) để mọi trạng thái đều có đáp án.
- Tỉa các lựa chọn bị trội (gói đắt hơn mua lẻ) giúp giảm cây tìm kiếm mà không ảnh hưởng tính đúng đắn.

### Bài nâng cao gợi ý

- [518. Coin Change II](#p0518): ba lô không giới hạn một chiều, đếm số cách thay vì tìm giá nhỏ nhất.
- [473. Matchsticks to Square](09-quay-lui.md#p0473): quay lui có tỉa và ghi nhớ trên trạng thái tổ hợp.
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698): DP trên trạng thái tập con (bitmask).

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p0639"></a>639. Decode Ways II

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/decode-ways-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0639-decode-ways-ii/)

### Bài toán hỏi gì

Các chữ cái A đến Z được mã hóa thành 1 đến 26. Cho một chuỗi chữ số, trong đó ký tự `*` có thể là bất kỳ chữ số nào từ 1 đến 9, đếm số cách giải mã chuỗi thành chữ cái, lấy phần dư khi chia cho 1 000 000 007.

### Cách nghĩ

- **Ngây thơ:** thay mỗi `*` bằng 9 khả năng rồi chạy lời giải [91. Decode Ways](#p0091) cho từng chuỗi: 9ᵏ chuỗi với k dấu sao, không thể.
- **Nhớ lại bài gốc:** ở [91. Decode Ways](#p0091), gọi `f(i)` là số cách giải mã `i` ký tự đầu. Ký tự cuối của tiền tố hoặc đứng riêng thành một chữ, hoặc ghép với ký tự trước thành một chữ từ 10 đến 26:
  `f(i) = [s[i] đứng riêng được] · f(i-1) + [s[i-1]s[i] ghép được] · f(i-2)`.
- **Câu hỏi mở khóa:** dấu `*` thực ra thay đổi gì? Nó không thay đổi **cấu trúc** của phép đệ quy, chỉ thay các hệ số 0/1 bằng **số cách đọc**. Vì các lựa chọn cho `*` ở vị trí này độc lập với phần trước, ta nhân số cách đọc với `f` tương ứng (nguyên lý nhân), rồi cộng hai trường hợp (nguyên lý cộng).
- Vậy toàn bộ độ khó dồn vào hai hàm đếm nhỏ:
  - `one(c)`: `*` cho 9, `0` cho 0, chữ số khác cho 1.
  - `two(a, b)`: `**` cho 15 (11 đến 19 và 21 đến 26); `*d` cho 2 nếu `d ≤ 6` (1d và 2d), ngược lại 1; `1*` cho 9; `2*` cho 6; `d*` khác cho 0; hai chữ số cho 1 nếu tạo thành 10 đến 26.
- `f(i)` chỉ cần `f(i-1)` và `f(i-2)`, nên chỉ giữ hai biến.

### Kiến thức cần có trước

- [91. Decode Ways](#p0091) (Decode Ways) và DP tuyến tính kiểu [70. Climbing Stairs](#p0070).
- Nguyên lý cộng và nguyên lý nhân trong tổ hợp.
- Lấy phần dư sau mỗi bước để tránh tràn số.

### Ý tưởng và sơ đồ

Phụ thuộc của mỗi bước:

```mermaid
flowchart LR
    F2["f(i-2)"] -- "nhân two(s[i-1], s[i])" --> FI["f(i)"]
    F1["f(i-1)"] -- "nhân one(s[i])" --> FI
```

Bảng `two(a, b)` theo trường hợp:

```mermaid
flowchart TD
    Q{"a và b là gì?"} -- "a = *, b = *" --> T15["15"]
    Q -- "a = *, b là chữ số" --> QB{"b <= 6?"}
    QB -- "Có" --> T2["2 (1b và 2b)"]
    QB -- "Không" --> T1["1 (chỉ 1b)"]
    Q -- "a là chữ số, b = *" --> QA{"a?"}
    QA -- "1" --> T9["9"]
    QA -- "2" --> T6["6"]
    QA -- "khác" --> T0["0"]
    Q -- "cả hai là chữ số" --> QD{"10 <= ab <= 26?"}
    QD -- "Có" --> D1["1"]
    QD -- "Không" --> D0["0"]
```

Ví dụ `s = "1*"`: `f(0) = 1`, `f(1) = one('1') = 1`, `f(2) = one('*') · 1 + two('1', '*') · 1 = 9 + 9 = 18`.

### Các bước giải

1. `prev2 = 1` (tiền tố rỗng), `prev1 = one(s[0])`.
2. Với `i` từ 1 đến `n - 1`: `cur = (one(s[i]) · prev1 + two(s[i-1], s[i]) · prev2) mod M`.
3. Dịch cửa sổ: `prev2 = prev1`, `prev1 = cur`.
4. Trả về `prev1`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi vị trí O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đề bài thêm "ký tự đại diện" vào một bài DP quen thuộc, hãy giữ nguyên khung đệ quy và chỉ đổi hệ số chuyển trạng thái thành **số cách**.
- Liệt kê trường hợp cẩn thận (nhất là `0`, `*0`, `**`) và kiểm tra bằng vét cạn trên chuỗi ngắn.
- Với số lớn: lấy dư sau mỗi bước; tích lớn nhất ở đây khoảng 2,4·10¹⁰, vẫn chính xác với số nguyên 64 bit và cả với số thực kép của JavaScript (dưới 2⁵³).

### Bài nâng cao gợi ý

- [62. Unique Paths](#p0062): DP đếm đường đi, luyện thêm nguyên lý cộng trên lưới.
- [552. Student Attendance Record II](#p0552): DP đếm chuỗi hợp lệ với nhiều trạng thái, lấy dư 10⁹ + 7.
- [1220. Count Vowels Permutation](#p1220): DP đếm chuỗi theo luật chuyển tiếp giữa các ký tự.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0646"></a>646. Maximum Length of Pair Chain

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy, Sorting, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-length-of-pair-chain/) · [Lời giải 4 ngôn ngữ](../../medium/0646-maximum-length-of-pair-chain/)

### Bài toán hỏi gì

Cho các cặp `[trái, phải]` với `trái < phải`. Cặp `q` được đứng sau cặp `p` trong chuỗi khi `trái` của `q` lớn hơn hẳn `phải` của `p`. Được sắp xếp các cặp tùy ý; tìm độ dài chuỗi dài nhất.

### Cách nghĩ

- **Nhận dạng:** mỗi cặp là một đoạn trên trục số; chuỗi hợp lệ là một tập đoạn **đôi một không giao nhau** (kể cả không chạm đầu mút). Câu hỏi trở thành: chọn được nhiều đoạn rời nhau nhất. Đây là bài **lập lịch khoảng (interval scheduling)** kinh điển.
- **Cách DP:** sắp xếp theo đầu trái, `dp[i]` là chuỗi dài nhất kết thúc ở cặp `i`, `dp[i] = 1 + max(dp[j])` với cặp `j` đứng trước được. Giống dãy con tăng dài nhất, O(n²). Đúng nhưng chưa tận dụng cấu trúc.
- **Câu hỏi mở khóa:** nếu chỉ được chọn **một** cặp làm mắt xích đầu tiên, nên chọn cặp nào? Cặp **kết thúc sớm nhất**, vì nó để lại nhiều "khoảng trống" nhất cho phần còn lại.
- **Vì sao tham lam đúng (lập luận đổi chỗ):** lấy một chuỗi tối ưu bất kỳ. Thay mắt xích đầu tiên của nó bằng cặp kết thúc sớm nhất: đầu phải chỉ nhỏ đi hoặc bằng, nên mắt xích thứ hai vẫn nối được. Chuỗi mới vẫn tối ưu và bắt đầu bằng lựa chọn tham lam. Lặp lại lập luận cho phần còn lại.
- Lưu ý: phải sắp xếp theo **đầu phải**, không phải đầu trái. Sắp theo đầu trái thì một đoạn rất dài bắt đầu sớm sẽ "ăn" mất chỗ của nhiều đoạn ngắn.

### Kiến thức cần có trước

- Sắp xếp với khóa tùy chỉnh.
- Tư duy tham lam và lập luận đổi chỗ.
- DP dãy con tăng dài nhất ([300. Longest Increasing Subsequence](#p0300)) để so sánh với cách O(n²).

### Ý tưởng và sơ đồ

Với các cặp `[1,10], [2,3], [4,5], [6,7]` đã sắp theo đầu phải:

```mermaid
flowchart LR
    S["lastEnd = -∞"] --> A["[2,3]: 2 > -∞<br/>chọn, lastEnd = 3"]
    A --> B["[4,5]: 4 > 3<br/>chọn, lastEnd = 5"]
    B --> C["[6,7]: 6 > 5<br/>chọn, lastEnd = 7"]
    C --> D["[1,10]: 1 <= 7<br/>bỏ qua"]
    D --> R(["Độ dài 3"])
```

Nếu sắp theo đầu trái và chọn `[1,10]` trước, ta chỉ được chuỗi dài 1: đó là lý do khóa sắp xếp phải là đầu phải.

```mermaid
flowchart TD
    P["Duyệt cặp theo đầu phải tăng dần"] --> Q{"trái > lastEnd?"}
    Q -- "Có" --> T["Chọn cặp<br/>count++, lastEnd = phải"]
    Q -- "Không" --> K["Bỏ qua"]
    T --> P
    K --> P
```

### Các bước giải

1. Sắp xếp các cặp theo đầu phải tăng dần.
2. Đặt `lastEnd = -∞`, `count = 0`.
3. Với mỗi cặp, nếu `trái > lastEnd` thì chọn: tăng `count`, gán `lastEnd = phải`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; lượt duyệt sau đó O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(log n) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- **Chọn nhiều đoạn rời nhau nhất → sắp theo đầu phải, tham lam.** Đây là mẫu cần thuộc lòng.
- Biết chứng minh tham lam bằng lập luận đổi chỗ, không chỉ "thấy đúng".
- Đọc kỹ điều kiện nối: ở đây là `>` (chạm đầu mút không được nối); bài khác có thể là `>=`.
- Một bài có thể giải bằng DP O(n²) và tham lam O(n log n); nhận ra cấu trúc khoảng giúp chọn cách nhanh hơn.

### Bài nâng cao gợi ý

- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): cùng ý tưởng, hỏi số đoạn ít nhất cần xóa.
- [452. Minimum Number of Arrows to Burst Balloons](11-tham-lam.md#p0452): tham lam theo đầu phải, đếm số điểm đâm.
- [354. Russian Doll Envelopes](#p0354): chuỗi hai chiều, cần dãy con tăng dài nhất với tìm nhị phân.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](#p0354) (Array, Dynamic Programming, Longest Increasing Subsequence, Sorting)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Greedy, Sorting)
- [1187. Make Array Strictly Increasing](#p1187) (Array, Dynamic Programming, Longest Increasing Subsequence, Sorting)
- [1262. Greatest Sum Divisible by Three](#p1262) (Array, Dynamic Programming, Greedy, Sorting)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Dynamic Programming, Greedy, Sorting)
- [1402. Reducing Dishes](11-tham-lam.md#p1402) (Array, Dynamic Programming, Greedy, Sorting)

---

## <a id="p0647"></a>647. Palindromic Substrings

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/palindromic-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/0647-palindromic-substrings/)

### Bài toán hỏi gì

Đếm số chuỗi con (liên tiếp) của một chuỗi mà đọc xuôi hay ngược đều giống nhau. Các chuỗi con ở vị trí khác nhau được đếm riêng, kể cả khi nội dung giống nhau.

### Cách nghĩ

- **Ngây thơ:** có O(n²) chuỗi con, kiểm tra mỗi chuỗi mất O(n): tổng O(n³).
- **Quan sát:** một chuỗi đối xứng, nếu bỏ ký tự đầu và cuối, vẫn đối xứng. Ngược lại, từ một chuỗi đối xứng, thêm hai ký tự **bằng nhau** ở hai đầu ta được chuỗi đối xứng dài hơn. Vậy các chuỗi đối xứng có cùng **tâm** lồng vào nhau như vỏ hành.
- **Câu hỏi mở khóa:** thay vì hỏi "chuỗi con này có đối xứng không?", hãy hỏi *"từ mỗi tâm, có thể mở rộng ra bao xa?"* Mỗi bước mở rộng thành công là đúng một chuỗi đối xứng mới, và gặp ký tự khác nhau là dừng hẳn vì không thể mở rộng thêm.
- Tâm có hai loại: một ký tự (độ dài lẻ) hoặc khe giữa hai ký tự (độ dài chẵn). Chuỗi dài n có `2n - 1` tâm; gộp cả hai loại bằng một chỉ số `c`: `lo = c / 2`, `hi = lo + c % 2`.
- **Cách DP tương đương:** `dp[i][j]` đúng khi `s[i] == s[j]` và `dp[i+1][j-1]` đúng. Cũng O(n²) thời gian nhưng tốn O(n²) bộ nhớ; mở rộng từ tâm chỉ cần O(1).

### Kiến thức cần có trước

- Định nghĩa chuỗi đối xứng và kiểm tra bằng hai con trỏ, như [125. Valid Palindrome](02-hai-con-tro.md#p0125).
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005): cùng kỹ thuật mở rộng từ tâm, nhưng tìm chuỗi dài nhất thay vì đếm.

### Ý tưởng và sơ đồ

Với `s = "aaa"`, các tâm và số chuỗi đối xứng tìm được:

```mermaid
flowchart TD
    C0["Tâm tại a(0)"] --> R0["'a' → 1"]
    C1["Khe giữa 0 và 1"] --> R1["'aa' → 1"]
    C2["Tâm tại a(1)"] --> R2["'a', 'aaa' → 2"]
    C3["Khe giữa 1 và 2"] --> R3["'aa' → 1"]
    C4["Tâm tại a(2)"] --> R4["'a' → 1"]
    R0 --> T(["Tổng = 6"])
    R1 --> T
    R2 --> T
    R3 --> T
    R4 --> T
```

Vòng mở rộng tại một tâm:

```mermaid
flowchart LR
    S["lo, hi từ tâm"] --> Q{"lo >= 0, hi < n<br/>và s[lo] == s[hi]?"}
    Q -- "Có" --> A["total++<br/>lo--, hi++"]
    A --> Q
    Q -- "Không" --> E(["Sang tâm kế tiếp"])
```

### Các bước giải

1. `total = 0`.
2. Với mỗi `c` từ 0 đến `2n - 2`: đặt `lo = c / 2`, `hi = lo + c % 2`.
3. Trong khi `lo`, `hi` còn trong chuỗi và `s[lo] == s[hi]`: tăng `total`, `lo--`, `hi++`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n²) trong trường hợp xấu nhất (chuỗi toàn một ký tự); chính xác hơn là O(n + số chuỗi đối xứng).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Mở rộng từ tâm** là công cụ chính cho mọi bài về chuỗi con đối xứng; nhớ xử lý cả tâm lẻ lẫn tâm chẵn.
- Mẹo gộp `2n - 1` tâm vào một vòng lặp giúp tránh viết hai đoạn code gần giống nhau.
- Khi cần O(n), có thuật toán Manacher, nhưng hiếm khi bắt buộc trong phỏng vấn.
- Phân biệt **chuỗi con** (liên tiếp, bài này) với **dãy con** (không cần liên tiếp, cần DP khác).

### Bài nâng cao gợi ý

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005): tìm chuỗi con đối xứng dài nhất bằng cùng kỹ thuật.
- [516. Longest Palindromic Subsequence](#p0516): chuyển sang dãy con, cần DP hai chiều.
- [131. Palindrome Partitioning](09-quay-lui.md#p0131): liệt kê mọi cách chia chuỗi thành các đoạn đối xứng, dùng bảng đối xứng đã tính sẵn.
- [132. Palindrome Partitioning II](#p0132): số lần cắt ít nhất, kết hợp bảng đối xứng với DP.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String, Two Pointers)
- [392. Is Subsequence](02-hai-con-tro.md#p0392) (Dynamic Programming, String, Two Pointers)
- [466. Count The Repetitions](02-hai-con-tro.md#p0466) (Dynamic Programming, String, Two Pointers)
- [838. Push Dominoes](04-xu-ly-chuoi.md#p0838) (Dynamic Programming, String, Two Pointers)
- [1048. Longest String Chain](#p1048) (Dynamic Programming, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Dynamic Programming, String, Two Pointers)

---

## <a id="p0650"></a>650. 2 Keys Keyboard

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/2-keys-keyboard/) · [Lời giải 4 ngôn ngữ](../../medium/0650-2-keys-keyboard/)

### Bài toán hỏi gì

Màn hình ban đầu có một chữ `A`. Chỉ có hai thao tác: sao chép toàn bộ nội dung đang có, và dán lần sao chép gần nhất. Tìm số thao tác ít nhất để có đúng `n` chữ `A`.

### Cách nghĩ

- **Cách DP trực tiếp:** gọi `dp[i]` là số thao tác ít nhất để có `i` chữ. Lần sao chép cuối cùng phải xảy ra khi màn hình có `j` chữ với `j` chia hết `i`, sau đó dán `i/j - 1` lần. Vậy `dp[i] = min(dp[j] + i/j)` với mọi ước `j` của `i`. Đúng, khoảng O(n√n).
- **Nhìn theo khối:** chia chuỗi thao tác thành các khối "một lần sao chép + `k - 1` lần dán". Mỗi khối tốn `k` thao tác và **nhân** số chữ lên `k` lần. Vậy bài toán là: viết `n = k₁ · k₂ · ... · kₘ` sao cho `k₁ + k₂ + ... + kₘ` nhỏ nhất.
- **Câu hỏi mở khóa:** có nên tách một thừa số thành hai thừa số nhỏ hơn không? Với `a, b ≥ 2` ta có `a + b ≤ a · b` (vì `(a-1)(b-1) ≥ 1`). Tách không bao giờ làm tổng tăng, nên cứ tách đến khi mọi thừa số là **số nguyên tố**.
- Kết luận: đáp án là **tổng các thừa số nguyên tố** của `n` (tính cả lặp lại), và bằng 0 khi `n = 1`. Ví dụ `12 = 2 · 2 · 3` cho `7`.

### Kiến thức cần có trước

- Phân tích thừa số nguyên tố bằng phép chia thử.
- DP trên ước số (để hiểu và kiểm chứng công thức).
- Bất đẳng thức đơn giản `a + b ≤ a · b` với `a, b ≥ 2`.

### Ý tưởng và sơ đồ

Với `n = 6`, cách tối ưu là khối 2 rồi khối 3:

```mermaid
flowchart LR
    S["1 chữ A"] -- "sao chép, dán<br/>(2 thao tác)" --> A["2 chữ A"]
    A -- "sao chép, dán, dán<br/>(3 thao tác)" --> B["6 chữ A"]
    B --> R(["Tổng 5 = 2 + 3"])
```

So sánh các cách phân tích `12`:

```mermaid
flowchart TD
    N["n = 12"] --> F1["12: tổng 12"]
    N --> F2["2 · 6: tổng 8"]
    N --> F3["3 · 4: tổng 7"]
    N --> F4["2 · 2 · 3: tổng 7"]
    F4 --> R(["Chỉ dùng thừa số nguyên tố<br/>luôn đạt tối ưu"])
```

(`4 = 2 · 2` cho tổng bằng nhau vì `2 + 2 = 2 · 2`, nên `3 · 4` cũng tối ưu, nhưng tách hết thành số nguyên tố thì không bao giờ sai.)

### Các bước giải

1. `steps = 0`, `d = 2`.
2. Trong khi `n > 1`: trong khi `d` chia hết `n`, cộng `d` vào `steps` và chia `n` cho `d`; rồi tăng `d`.
3. Trả về `steps`.

### Độ phức tạp

- **Thời gian:** O(n) trong trường hợp xấu nhất (`n` nguyên tố) với phép chia thử đơn giản; O(√n) nếu dừng ở √n và cộng phần dư nguyên tố còn lại.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi thao tác có tính **nhân**, hãy nghĩ đến phân tích thừa số; nhiều bài DP có lời giải toán học gọn hơn.
- Viết DP trước để có lời giải đúng, rồi tìm cấu trúc (ở đây là bất đẳng thức tổng và tích) để rút gọn.
- Trường hợp biên `n = 1` cần 0 thao tác.

### Bài nâng cao gợi ý

- [279. Perfect Squares](#p0279): DP trên số nguyên với lời giải toán học (định lý bốn bình phương).
- [263. Ugly Number](05-toan-va-bit.md#p0263): luyện thêm phân tích thừa số bằng chia thử.
- [991. Broken Calculator](05-toan-va-bit.md#p0991): tối thiểu thao tác nhân đôi và trừ, giải ngược bằng tham lam.

### Bài liên quan (cùng tag)

- [62. Unique Paths](#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](#p0070) (Dynamic Programming, Math)
- [96. Unique Binary Search Trees](#p0096) (Dynamic Programming, Math)
- [233. Number of Digit One](05-toan-va-bit.md#p0233) (Dynamic Programming, Math)
- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Math)
- [264. Ugly Number II](#p0264) (Dynamic Programming, Math)

---

## <a id="p0664"></a>664. Strange Printer

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/strange-printer/) · [Lời giải 4 ngôn ngữ](../../hard/0664-strange-printer/)

### Bài toán hỏi gì

Một máy in kỳ lạ: mỗi lượt chỉ in được **một chữ cái lặp lại** trên một đoạn liên tiếp bất kỳ, và đè lên những gì đã có ở đó. Hỏi cần ít nhất bao nhiêu lượt để in ra một chuỗi cho trước.

### Cách nghĩ

- **Rút gọn trước:** các chữ giống nhau đứng liền nhau luôn in chung một lượt được, nên gộp chúng lại (`aaabbb` thành `ab`). Bài toán không đổi nhưng chuỗi ngắn hơn.
- **Ngây thơ:** mỗi chữ một lượt, tốn `n` lượt. Có thể tiết kiệm khi một lượt in **phủ** qua nhiều vị trí cùng chữ, rồi các chữ ở giữa được in đè lên sau. Ví dụ `aba`: in `aaa` rồi in `b` ở giữa, 2 lượt.
- **Nhận diện quy hoạch động trên đoạn:** lượt in đè chỉ có nghĩa trong một **đoạn**, và phần ở giữa trở thành bài toán con độc lập. Đặt `dp[i][j]` là số lượt ít nhất để in `t[i..j]`.
- **Câu hỏi then chốt:** chữ cuối `t[j]` được in bởi lượt nào?
  - Lượt **riêng** của nó: `dp[i][j-1] + 1`.
  - Hoặc **chung** lượt với một chữ giống nó ở trước, `t[k] == t[j]` (`i ≤ k < j`): lượt in `t[k]` được kéo dài tới `j`, đoạn `t[k+1..j-1]` in đè lên sau. Chi phí `dp[i][k] + dp[k+1][j-1]`; lượt chung đã được tính trong `dp[i][k]` nên không cộng thêm.
- Vì sao hai lựa chọn này là đủ? Một lời giải tối ưu luôn sắp xếp lại được sao cho lượt in ra `t[j]` hoặc chỉ phục vụ riêng `j`, hoặc cũng chính là lượt in ra một vị trí `k < j` cùng chữ. Khi đó mọi lượt in đè lên giữa `k` và `j` nằm gọn trong đoạn `(k, j)`, nên phần giữa là một bài toán con độc lập.

### Kiến thức cần có trước

- Quy hoạch động trên đoạn (interval DP): `dp[i][j]` phụ thuộc các đoạn ngắn hơn.
- Thứ tự điền bảng: `i` từ phải sang trái, `j` từ trái sang phải.
- Bài DP trên chuỗi như [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) hoặc [516. Longest Palindromic Subsequence](#p0516).

### Ý tưởng và sơ đồ

Hai lựa chọn cho chữ cuối của đoạn `t[i..j]`:

```mermaid
flowchart TD
    S["dp[i][j]: in t[i..j]"] --> A["Lựa chọn 1: t[j] in riêng<br/>dp[i][j-1] + 1"]
    S --> B["Lựa chọn 2: với mỗi k có t[k] = t[j]<br/>kéo lượt của t[k] tới j"]
    B --> B1["dp[i][k]<br/>(đã gồm lượt chung)"]
    B --> B2["dp[k+1][j-1]<br/>(phần giữa in đè, rỗng thì 0)"]
    A --> M(["Lấy giá trị nhỏ nhất"])
    B1 --> M
    B2 --> M
```

Ví dụ `aba` (đã gộp): tính `dp[0][2]`.

```mermaid
flowchart LR
    X["Riêng: dp[0][1] + 1 = 2 + 1 = 3"] --> R(["dp[0][2] = 2"])
    Y["k = 0 (t[0] = a = t[2]):<br/>dp[0][0] + dp[1][1] = 1 + 1 = 2"] --> R
```

Nghĩa là: in `aaa` (lượt này lo cả `t[0]` và `t[2]`), rồi in `b` ở giữa.

### Các bước giải

1. Gộp các chữ liền nhau giống nhau thành chuỗi `t` độ dài `n`.
2. Với `i` từ `n - 1` về `0`: `dp[i][i] = 1`; với `j` từ `i + 1` đến `n - 1`, khởi tạo `dp[i][j] = dp[i][j-1] + 1`.
3. Với mỗi `k` trong `[i, j)` mà `t[k] == t[j]`, thử `dp[i][k] + dp[k+1][j-1]` (phần giữa rỗng thì 0).
4. Trả về `dp[0][n-1]`.

### Độ phức tạp

- **Thời gian:** O(n³): hai đầu đoạn và một điểm tách.
- **Bộ nhớ:** O(n²) cho bảng.

### Sau bài này bạn nên biết

- Dấu hiệu của **DP trên đoạn**: thao tác ảnh hưởng cả một đoạn, và phần bên trong trở thành bài toán con độc lập.
- Kỹ thuật "**phần tử cuối đi cùng ai**": cố định một đầu, liệt kê phần tử ghép cặp với nó, giúp chia đoạn mà không đếm trùng.
- Tiền xử lý gộp phần tử lặp liền nhau thường làm chuỗi ngắn đi và đơn giản hoá chuyển trạng thái.
- Cẩn thận chỉ số khi đoạn giữa rỗng (`k + 1 > j - 1`).

### Bài nâng cao gợi ý

- [312. Burst Balloons](#p0312): DP trên đoạn kinh điển, chọn phần tử **cuối cùng** bị xử lý trong đoạn.
- [546. Remove Boxes](#p0546): mở rộng ý tưởng ghép các phần tử cùng màu, cần thêm một chiều trạng thái.
- [1000. Minimum Cost to Merge Stones](#p1000): DP trên đoạn với ràng buộc gộp k phần tử.
- [516. Longest Palindromic Subsequence](#p0516): DP trên đoạn nhập môn, dễ hơn để luyện thứ tự điền bảng.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0673"></a>673. Number of Longest Increasing Subsequence

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Binary Indexed Tree, Segment Tree, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-longest-increasing-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/0673-number-of-longest-increasing-subsequence/)

### Bài toán hỏi gì

Cho một mảng số nguyên, đếm xem có **bao nhiêu** dãy con tăng ngặt có độ dài **lớn nhất** (hai dãy con khác nhau nếu khác nhau ở tập chỉ số).

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi dãy con (2^n), lọc dãy tăng, tìm độ dài lớn nhất rồi đếm. Bất khả thi khi n lên tới 2000.
- **Nhớ lại bài gốc:** với LIS ([300. Longest Increasing Subsequence](#p0300)), quy hoạch động O(n²) định nghĩa `length[i]` = độ dài dãy tăng dài nhất **kết thúc tại** `i`: xét mọi `j < i` có `nums[j] < nums[i]`, lấy `length[j] + 1` lớn nhất.
- **Câu hỏi mở rộng:** ngoài "dài nhất bao nhiêu", ta cần "có bao nhiêu cách đạt độ dài đó". Thêm mảng `count[i]` = số dãy tăng kết thúc tại `i` có độ dài `length[i]`.
- Khi xét cặp `(j, i)`:
  - `length[j] + 1 > length[i]`: tìm được chuỗi dài hơn, mọi cách cũ không còn là tốt nhất, nên **đặt lại** `count[i] = count[j]`.
  - `length[j] + 1 == length[i]`: thêm một nhóm cách đạt cùng độ dài, **cộng** `count[i] += count[j]`.
- Đây là mẫu chung "DP lưu cặp (giá trị tối ưu, số cách đạt tối ưu)". Đáp án là tổng `count[i]` của mọi `i` có `length[i]` bằng độ dài lớn nhất toàn cục, vì dãy dài nhất có thể kết thúc ở nhiều vị trí.

### Kiến thức cần có trước

- Quy hoạch động O(n²) cho LIS ([300. Longest Increasing Subsequence](#p0300)).
- Ý tưởng đếm số cách trong DP ([62. Unique Paths](#p0062), [70. Climbing Stairs](#p0070)).
- Định nghĩa trạng thái "kết thúc tại i".

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 5, 4, 7]`:

```mermaid
flowchart LR
    A["i=0, 1<br/>len 1, cnt 1"] --> B["i=1, 3<br/>len 2, cnt 1"]
    B --> C["i=2, 5<br/>len 3, cnt 1"]
    B --> D["i=3, 4<br/>len 3, cnt 1"]
    C --> E["i=4, 7<br/>từ 5: len 4, cnt 1<br/>từ 4: cùng len 4, cnt 1 + 1 = 2"]
    D --> E
    E --> R(["Độ dài lớn nhất 4, đáp án 2"])
```

Cập nhật khi xét một cặp `j < i` với `nums[j] < nums[i]`:

```mermaid
flowchart TD
    P["Ứng viên: length[j] + 1"] --> Q{"So với length[i]"}
    Q -- "Lớn hơn" --> U["length[i] = length[j] + 1<br/>count[i] = count[j]"]
    Q -- "Bằng" --> V["count[i] += count[j]"]
    Q -- "Nhỏ hơn" --> W["Bỏ qua"]
```

### Các bước giải

1. Khởi tạo `length[i] = 1`, `count[i] = 1` cho mọi `i`.
2. Với mỗi `i`, duyệt `j < i` có `nums[j] < nums[i]` và cập nhật như sơ đồ.
3. Tính `best = max(length)`.
4. Trả về tổng `count[i]` với mọi `i` có `length[i] == best`.

### Độ phức tạp

- **Thời gian:** O(n²) cho mọi cặp `(j, i)`.
- **Bộ nhớ:** O(n) cho hai mảng.

### Sau bài này bạn nên biết

- Mẫu **"tối ưu + số cách"**: khi gặp giá trị tốt hơn thì đặt lại bộ đếm, khi bằng thì cộng dồn. Dùng được cho đường đi ngắn nhất đếm số đường, LIS đếm số dãy, v.v.
- Đáp án cuối cùng thường phải **gộp qua mọi điểm kết thúc**, không chỉ phần tử cuối mảng.
- "Tăng ngặt" nghĩa là `nums[j] < nums[i]`, không phải `≤`; với mảng toàn số bằng nhau, mỗi phần tử là một dãy dài 1, đáp án là n.
- Có thể tăng tốc lên O(n log n) bằng cây Fenwick hoặc cây phân đoạn lưu cặp (độ dài, số cách) theo giá trị đã nén.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](#p0300): bài gốc, nên biết cả cách O(n log n) bằng tìm kiếm nhị phân.
- [354. Russian Doll Envelopes](#p0354): LIS hai chiều sau khi sắp xếp khéo léo.
- [646. Maximum Length of Pair Chain](#p0646): biến thể chuỗi dài nhất trên các cặp, giải bằng DP hoặc tham lam.
- [1964. Find the Longest Valid Obstacle Course at Each Position](08-tim-kiem-nhi-phan.md#p1964): LIS không giảm tại mọi vị trí, dùng kỹ thuật O(n log n).

### Bài liên quan (cùng tag)

- [1395. Count Number of Teams](18-mang-cong-don-va-cay-fenwick.md#p1395) (Array, Binary Indexed Tree, Dynamic Programming, Segment Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Segment Tree)
- [300. Longest Increasing Subsequence](#p0300) (Array, Dynamic Programming, Longest Increasing Subsequence)
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307) (Array, Binary Indexed Tree, Segment Tree)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Indexed Tree, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Indexed Tree, Segment Tree)

---

## <a id="p0688"></a>688. Knight Probability in Chessboard

**Độ khó:** Trung bình · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/knight-probability-in-chessboard/) · [Lời giải 4 ngôn ngữ](../../medium/0688-knight-probability-in-chessboard/)

### Bài toán hỏi gì

Một quân mã đứng trên bàn cờ `n x n` và đi đúng `k` nước; mỗi nước chọn ngẫu nhiên đều trong 8 nước đi của mã. Nếu nhảy ra ngoài bàn cờ thì nó dừng lại và coi như đã rời bàn. Tính xác suất quân mã **vẫn còn trên bàn** sau `k` nước.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi dãy nước đi. Có `8^k` dãy, với `k = 100` thì không thể.
- **Câu hỏi then chốt:** để biết tương lai của quân mã, ta có cần biết nó **đã đi đường nào** không? Không. Chỉ cần biết nó **đang ở ô nào** sau bao nhiêu nước. Rất nhiều đường đi dẫn tới cùng một ô; ta gộp chúng lại.
- Vậy trạng thái là `(số nước đã đi, hàng, cột)`, và đại lượng lưu là **xác suất** đang ở ô đó. Chỉ có `k · n²` trạng thái thay vì `8^k` đường đi.
- Chuyển trạng thái: mỗi ô chia đều xác suất của nó cho 8 ô đích, mỗi ô nhận `p / 8`. Phần chảy ra ngoài bàn thì bị **mất đi**. Đây chính là "đổ nước" qua từng lớp.
- Sau `k` lớp, tổng xác suất còn lại trên bàn là đáp án. Ta chỉ cần giữ **hai lớp** (hiện tại và kế tiếp) vì lớp mới chỉ phụ thuộc lớp ngay trước.
- Có thể làm ngược (xác suất sống sót từ mỗi ô khi còn `s` nước), kết quả như nhau vì nước đi của mã đối xứng; cách "đổ xuôi" dễ hình dung hơn.

### Kiến thức cần có trước

- Quy hoạch động trên lưới ([62. Unique Paths](#p0062)): một ô được tính từ các ô lân cận ở lớp trước.
- Xác suất cơ bản: các lựa chọn đều nhau thì mỗi lựa chọn mang `1/8`.
- So sánh số thực với sai số cho phép.

### Ý tưởng và sơ đồ

Ví dụ `n = 3`, `k = 2`, bắt đầu ở góc `(0, 0)`. Từ góc chỉ có 2 trong 8 nước còn trên bàn: tới `(1, 2)` và `(2, 1)`, mỗi ô nhận `1/8`. Từ mỗi ô đó lại chỉ có 2 nước hợp lệ.

```mermaid
flowchart LR
    S["Nước 0<br/>(0,0): 1"] -- "1/8" --> A["Nước 1<br/>(1,2): 1/8"]
    S -- "1/8" --> B["Nước 1<br/>(2,1): 1/8"]
    S -. "6/8 ra ngoài" .-> X["Mất"]
    A -- "1/64" --> C["Nước 2<br/>(0,0): 2/64"]
    A -- "1/64" --> D["Nước 2<br/>(2,0): 1/64"]
    B -- "1/64" --> C
    B -- "1/64" --> E["Nước 2<br/>(0,2): 1/64"]
```

Tổng còn lại sau 2 nước: `2/64 + 1/64 + 1/64 = 4/64 = 0.0625`.

Một lần chuyển lớp:

```mermaid
flowchart TD
    L["Lớp prob hiện tại"] --> Z["next = lưới toàn 0"]
    Z --> F["Với mỗi ô (r, c) có p > 0"]
    F --> M["Với mỗi nước (dr, dc) của mã"]
    M --> Q{"(r+dr, c+dc) trong bàn?"}
    Q -- "Có" --> ADD["next[r+dr][c+dc] += p / 8"]
    Q -- "Không" --> DROP["Bỏ qua (xác suất mất)"]
    ADD --> SW["Xong mọi ô: prob = next"]
    DROP --> SW
```

### Các bước giải

1. Tạo lưới `prob` toàn 0, đặt `prob[row][column] = 1`.
2. Lặp `k` lần: tạo `next` toàn 0; với mỗi ô có xác suất `p`, cộng `p / 8` vào mỗi ô đích nằm trong bàn; gán `prob = next`.
3. Trả về tổng mọi phần tử của `prob`.

### Độ phức tạp

- **Thời gian:** O(k · n² · 8): mỗi lớp duyệt mọi ô, mỗi ô 8 nước.
- **Bộ nhớ:** O(n²) cho hai lớp.

### Sau bài này bạn nên biết

- Khi số đường đi bùng nổ nhưng số **vị trí** ít, hãy đổi góc nhìn: DP trên trạng thái, gộp mọi đường đi tới cùng trạng thái.
- DP xác suất giống DP đếm số cách, chỉ khác là mỗi chuyển có **trọng số** (ở đây `1/8`).
- Chỉ giữ hai lớp khi lớp mới chỉ phụ thuộc lớp trước.
- Kết quả là số thực; khi kiểm tra cần so với sai số, không so bằng tuyệt đối.

### Bài nâng cao gợi ý

- [576. Out of Boundary Paths](#p0576): cùng khung "đi k bước trên lưới", nhưng đếm số đường **ra ngoài** (theo modulo).
- [935. Knight Dialer](#p0935): đếm số dãy nước mã trên bàn phím số, DP theo lớp.
- [837. New 21 Game](#p0837): DP xác suất trên một chiều, cần cửa sổ trượt để tăng tốc.
- [808. Soup Servings](#p0808): DP xác suất với bốn lựa chọn đều nhau mỗi bước.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p0691"></a>691. Stickers to Spell Word

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/stickers-to-spell-word/) · [Lời giải 4 ngôn ngữ](../../hard/0691-stickers-to-spell-word/)

### Bài toán hỏi gì

Có một số loại nhãn dán, mỗi nhãn là một từ; có thể cắt rời từng chữ cái của nhãn để dùng, và mỗi loại nhãn dùng bao nhiêu lần cũng được. Tìm số nhãn ít nhất cần để ghép đủ các chữ cái của một từ đích, hoặc `-1` nếu không thể.

### Cách nghĩ

- **Ngây thơ:** quay lui thử mọi tổ hợp nhãn. Số tổ hợp bùng nổ rất nhanh, và cùng một "phần còn thiếu" bị tính lại nhiều lần.
- **Quan sát 1, kích thước:** từ đích dài tối đa 15 chữ. Tập các vị trí đã được phủ có thể biểu diễn bằng một **bitmask** 15 bit, tức tối đa 32768 trạng thái. Số trạng thái nhỏ là tín hiệu của **DP trên bitmask**.
- **Quan sát 2, chuyển trạng thái:** áp một nhãn lên trạng thái `mask`: lấy từng chữ của nhãn phủ lên các vị trí **chưa phủ** có cùng chữ. Phủ tham lam như vậy là an toàn vì các vị trí cùng chữ là hoán đổi được cho nhau. Kết quả là một mask lớn hơn (thêm bit), nên duyệt mask theo thứ tự tăng dần đảm bảo trạng thái nguồn luôn được xử lý trước.
- `dp[mask]` = số nhãn ít nhất để đạt đúng tập vị trí `mask`. Mỗi lần áp nhãn: `dp[next] = min(dp[next], dp[mask] + 1)`. Bản chất đây là BFS với mọi cạnh có trọng số 1.
- **Quan sát 3, cắt tỉa:** vị trí chưa phủ **đầu tiên** sớm muộn phải được một nhãn nào đó phủ, và thứ tự dùng nhãn không quan trọng. Vậy từ mỗi trạng thái chỉ cần thử các nhãn **có chứa chữ ở vị trí đó**. Cắt tỉa này loại bỏ rất nhiều nhánh vô ích mà vẫn đúng.

### Kiến thức cần có trước

- Thao tác bit: kiểm tra bit `mask >> i & 1`, bật bit `mask | 1 << i`.
- Đếm tần suất chữ cái bằng mảng 26 phần tử ([383. Ransom Note](01-mang-va-bang-bam.md#p0383)).
- DP trên tập con / bitmask (xem [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698)).

### Ý tưởng và sơ đồ

Ví dụ nhãn `["with", "example", "science"]`, đích `"thehat"` (vị trí 0..5: t h e h a t). Một chuỗi chuyển trạng thái tối ưu:

```mermaid
flowchart LR
    S["000000<br/>dp = 0"] -- "with: phủ t, h" --> A["000011<br/>(vị trí 0, 1)<br/>dp = 1"]
    A -- "example: phủ e, a" --> B["010111<br/>(thêm 2, 4)<br/>dp = 2"]
    B -- "with: phủ h, t" --> C["111111<br/>dp = 3"]
```

(Chuỗi bit viết từ vị trí 5 xuống vị trí 0.) Đáp án là 3.

Xử lý một trạng thái:

```mermaid
flowchart TD
    M["Lấy mask đã đạt, theo thứ tự tăng"] --> F["Tìm vị trí chưa phủ đầu tiên p"]
    F --> LOOP["Với mỗi nhãn"]
    LOOP --> Q{"Nhãn có chữ target[p]?"}
    Q -- "Không" --> SKIP["Bỏ qua nhãn"]
    Q -- "Có" --> G["Sao chép số đếm chữ của nhãn<br/>phủ tham lam các vị trí chưa phủ"]
    G --> RX["dp[next] = min(dp[next], dp[mask] + 1)"]
```

### Các bước giải

1. Đếm chữ cái của từng nhãn vào mảng 26 phần tử.
2. `dp[0] = 0`, mọi trạng thái khác là "chưa đạt".
3. Duyệt `mask` tăng dần; bỏ qua mask chưa đạt; dừng khi tới mask đầy.
4. Tìm vị trí chưa phủ đầu tiên `p`; với mỗi nhãn có chữ `target[p]`, tính `next` bằng cách phủ tham lam rồi cập nhật `dp[next]`.
5. Trả về `dp[đầy]`, hoặc `-1` nếu chưa đạt.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · S · n), n là độ dài đích, S là số loại nhãn; với n ≤ 15 và cắt tỉa, chạy rất nhanh.
- **Bộ nhớ:** O(2ⁿ) cho mảng `dp`.

### Sau bài này bạn nên biết

- Giới hạn nhỏ (n ≤ 15 hoặc 20) trên **một tập cần phủ** là gợi ý mạnh cho DP bitmask.
- Khi mọi bước có cùng chi phí và trạng thái chỉ "lớn lên", duyệt theo thứ tự tăng dần của mask là đủ, không cần hàng đợi.
- Mẹo **"luôn xử lý phần tử chưa xong đầu tiên"** phá vỡ tính đối xứng của thứ tự, giảm mạnh số nhánh; cùng mẹo dùng trong nhiều bài phủ/chia tập.
- Tham lam bên trong một bước (phủ vị trí cùng chữ sớm nhất) an toàn khi các lựa chọn là hoán đổi được.

### Bài nâng cao gợi ý

- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698): DP bitmask chia tập thành các nhóm, cũng lấp đầy từng nhóm theo thứ tự.
- [847. Shortest Path Visiting All Nodes](14-do-thi-bfs-dfs.md#p0847): BFS trên trạng thái (nút, bitmask đã thăm).
- [943. Find the Shortest Superstring](#p0943): DP bitmask kiểu người du lịch trên các chuỗi.
- [322. Coin Change](#p0322): bài "ít phần tử nhất, dùng lặp lại không giới hạn" trên một chiều, nền tảng của cách nghĩ này.

### Bài liên quan (cùng tag)

- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table, String)
- [140. Word Break II](#p0140) (Array, Backtracking, Dynamic Programming, Hash Table, Memoization, String)
- [638. Shopping Offers](#p0638) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1655. Distribute Repeating Integers](#p1655) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)

---

## <a id="p0712"></a>712. Minimum ASCII Delete Sum for Two Strings

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Longest Common Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/) · [Lời giải 4 ngôn ngữ](../../medium/0712-minimum-ascii-delete-sum-for-two-strings/)

### Bài toán hỏi gì

Cho hai chuỗi. Ta được xóa ký tự ở cả hai chuỗi cho tới khi chúng giống hệt nhau; mỗi ký tự bị xóa tốn chi phí bằng mã ASCII của nó. Tìm tổng chi phí nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn tập ký tự giữ lại ở mỗi chuỗi: số khả năng tăng theo hàm mũ.
- **Đổi góc nhìn:** phần **còn lại** sau khi xóa là một **dãy con chung** của hai chuỗi. Chi phí = tổng mã của cả hai chuỗi trừ đi hai lần tổng mã của dãy con chung giữ lại. Vậy bài này là [1143. Longest Common Subsequence](#p1143) với trọng số: tìm dãy con chung có **tổng mã lớn nhất**, chứ không phải dài nhất.
- Thay vì đi đường vòng đó, ta có thể quy hoạch động trực tiếp trên chi phí xóa, giống [72. Edit Distance](#p0072). Gọi `dp[i][j]` là chi phí nhỏ nhất để `s1[:i]` và `s2[:j]` bằng nhau. Xét **ký tự cuối** của hai tiền tố:
  - Nếu chúng bằng nhau, giữ cả hai miễn phí: `dp[i][j] = dp[i-1][j-1]`.
  - Nếu khác nhau, ít nhất một trong hai phải bị xóa: `min(dp[i-1][j] + mã(s1[i-1]), dp[i][j-1] + mã(s2[j-1]))`.
- Vì sao khi bằng nhau thì giữ luôn là an toàn? Giữ một cặp khớp không bao giờ làm chi phí tăng: mọi cách khác đều phải xóa ít nhất một trong hai ký tự đó.
- Trường hợp gốc: một tiền tố rỗng thì phải xóa sạch tiền tố kia.

### Kiến thức cần có trước

- Quy hoạch động trên hai chuỗi, bảng `(m+1) × (n+1)` theo tiền tố ([72. Edit Distance](#p0072), [1143. Longest Common Subsequence](#p1143)).
- Nén bảng 2D thành một hàng khi mỗi ô chỉ phụ thuộc hàng trên và ô bên trái.

### Ý tưởng và sơ đồ

Mỗi ô phụ thuộc ba ô lân cận:

```mermaid
flowchart LR
    DIAG["dp[i-1][j-1]<br/>(chéo)"] -- "s1[i-1] == s2[j-1]:<br/>giữ cả hai, +0" --> CUR["dp[i][j]"]
    UP["dp[i-1][j]<br/>(trên)"] -- "xóa s1[i-1]" --> CUR
    LEFT["dp[i][j-1]<br/>(trái)"] -- "xóa s2[j-1]" --> CUR
```

Với `s1 = "sea"`, `s2 = "eat"` (mã: s=115, e=101, a=97, t=116), con đường tốt nhất:

```mermaid
flowchart TD
    A["so 'sea' với 'eat'"] --> B["xóa 's' (115)<br/>còn 'ea' với 'eat'"]
    B --> C["'e' khớp 'e', 'a' khớp 'a'<br/>giữ miễn phí"]
    C --> D["xóa 't' (116)"]
    D --> R(["tổng 115 + 116 = 231"])
```

Khi nén thành một hàng `dp[j]`: trước khi ghi đè `dp[j]`, giá trị cũ của nó là ô **trên**; `dp[j-1]` vừa tính là ô **trái**; còn ô **chéo** phải được lưu riêng trong biến `diag` từ bước trước.

### Các bước giải

1. Hàng 0: `dp[j]` = tổng mã của `s2[:j]` (xóa hết khi `s1` rỗng).
2. Với mỗi ký tự `a` của `s1`: `diag = dp[0]` cũ, rồi `dp[0] += mã(a)`.
3. Với `j` từ 1 đến `n`: lưu `up = dp[j]`; nếu `a == s2[j-1]` thì `dp[j] = diag`, ngược lại `dp[j] = min(up + mã(a), dp[j-1] + mã(s2[j-1]))`; rồi `diag = up`.
4. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô tính O(1).
- **Bộ nhớ:** O(n), chỉ một hàng.

### Sau bài này bạn nên biết

- "Xóa để hai chuỗi bằng nhau" luôn là bài **dãy con chung** trá hình; chi phí có trọng số thì thay "đếm" bằng "cộng trọng số".
- Mẫu DP hai chuỗi: định nghĩa trên **tiền tố**, xét **ký tự cuối**, ba hướng chéo/trên/trái. Mẫu này giải được cả một họ bài.
- Khi nén một hàng, cẩn thận ô chéo: nó bị ghi đè trước khi dùng, nên phải lưu tạm.
- Hàng 0 và cột 0 không phải 0 mà là **tổng tích lũy**; quên điều này là lỗi phổ biến.

### Bài nâng cao gợi ý

- [583. Delete Operation for Two Strings](#p0583): cùng bài nhưng mỗi lần xóa tốn 1; đáp án là `m + n - 2·LCS`.
- [1143. Longest Common Subsequence](#p1143): bài gốc của họ này.
- [72. Edit Distance](#p0072): thêm thao tác chèn và thay thế, cùng bảng DP ba hướng.
- [97. Interleaving String](#p0097): một DP hai chuỗi khác, kiểm tra chuỗi thứ ba có phải là trộn xen kẽ của hai chuỗi.

### Bài liên quan (cùng tag)

- [583. Delete Operation for Two Strings](#p0583) (Dynamic Programming, Longest Common Subsequence, String)
- [1092. Shortest Common Supersequence](#p1092) (Dynamic Programming, Longest Common Subsequence, String)
- [1143. Longest Common Subsequence](#p1143) (Dynamic Programming, Longest Common Subsequence, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)

---

## <a id="p0714"></a>714. Best Time to Buy and Sell Stock with Transaction Fee

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/) · [Lời giải 4 ngôn ngữ](../../medium/0714-best-time-to-buy-and-sell-stock-with-transaction-fee/)

### Bài toán hỏi gì

Cho giá cổ phiếu theo từng ngày và một khoản phí cố định cho mỗi giao dịch (một lần mua và bán). Được giao dịch bao nhiêu lần tùy ý nhưng mỗi lúc chỉ giữ tối đa một cổ phiếu. Tìm lợi nhuận lớn nhất.

### Cách nghĩ

- Không có phí, đây là [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122): cứ giá tăng là ăn, cộng mọi khoản chênh lệch dương. Phí làm mẹo tham lam đó sai: với giá `[1, 2, 1, 2]` và phí 1, mỗi lần ăn chênh 1 đều bị phí nuốt mất. Mua sớm và **giữ qua nhiều đợt tăng** để chỉ trả phí một lần có thể tốt hơn.
- **Câu hỏi then chốt:** cuối mỗi ngày, điều gì là đủ để quyết định tương lai? Chỉ một chi tiết: ta **đang cầm** cổ phiếu hay **không**. Quá khứ chi tiết không quan trọng, chỉ cần lợi nhuận tốt nhất của mỗi trạng thái.
- Hai trạng thái, hai biến:
  - `cash`: lợi nhuận tốt nhất khi không cầm cổ phiếu. Hôm nay hoặc giữ nguyên, hoặc **bán** cổ phiếu đang cầm: `hold + giá - phí`.
  - `hold`: lợi nhuận tốt nhất khi đang cầm. Hôm nay hoặc giữ nguyên, hoặc **mua** từ trạng thái không cầm: `cash - giá`.
- Đây là một **máy trạng thái** nhỏ: mỗi ngày là một bước chuyển, và DP chỉ ghi nhớ giá trị tốt nhất ở từng trạng thái.
- Dùng `cash` vừa cập nhật để tính `hold` có sai không? Không: điều đó tương đương bán rồi mua lại trong cùng ngày, chỉ mất thêm phí nên không bao giờ được chọn nhờ `max`.

### Kiến thức cần có trước

- Họ bài mua bán cổ phiếu: [121. Best Time to Buy and Sell Stock](#p0121) (một lần), [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (nhiều lần, không phí).
- Quy hoạch động theo trạng thái và nén bộ nhớ khi mỗi ngày chỉ phụ thuộc ngày trước.

### Ý tưởng và sơ đồ

Máy trạng thái mỗi ngày:

```mermaid
stateDiagram-v2
    direction LR
    Cash: Không cầm (cash)
    Hold: Đang cầm (hold)
    Cash --> Cash: nghỉ
    Hold --> Hold: nghỉ
    Cash --> Hold: mua, trừ giá
    Hold --> Cash: bán, cộng giá trừ phí
```

Lần theo `prices = [1, 3, 2, 8, 4, 9]`, phí 2:

```mermaid
flowchart LR
    D0["ngày 0, giá 1<br/>cash 0, hold -1"] --> D1["giá 3<br/>cash 0, hold -1"]
    D1 --> D2["giá 2<br/>cash 0, hold -1"]
    D2 --> D3["giá 8<br/>cash 5, hold -1"]
    D3 --> D4["giá 4<br/>cash 5, hold 1"]
    D4 --> D5["giá 9<br/>cash 8, hold 1"]
```

Ở ngày giá 3, bán chỉ được `-1 + 3 - 2 = 0`, không hơn; ta tiếp tục cầm. Kết quả tương ứng mua 1 bán 8, mua 4 bán 9: `(8-1-2) + (9-4-2) = 8`.

### Các bước giải

1. `cash = 0`, `hold = -prices[0]`.
2. Với mỗi giá `p` từ ngày thứ hai: `cash = max(cash, hold + p - fee)`, rồi `hold = max(hold, cash - p)`.
3. Trả về `cash` (kết thúc mà còn cầm cổ phiếu không bao giờ tốt hơn).

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- Bài cổ phiếu là bài **máy trạng thái**: liệt kê trạng thái (cầm / không cầm / đang chờ / số lần đã giao dịch), viết bước chuyển, rồi DP.
- Phí trả ở lúc bán hay lúc mua đều được, miễn là **một lần mỗi giao dịch**.
- Khi một ràng buộc mới (phí, thời gian chờ) làm tham lam sai, hãy quay về DP trạng thái.
- Khởi tạo `hold = -prices[0]` thay vì âm vô cực giúp tránh tràn số khi cộng.

### Bài nâng cao gợi ý

- [309. Best Time to Buy and Sell Stock with Cooldown](#p0309): thêm trạng thái "vừa bán, phải nghỉ một ngày".
- [123. Best Time to Buy and Sell Stock III](#p0123): tối đa hai giao dịch; trạng thái thêm số lần đã giao dịch.
- [188. Best Time to Buy and Sell Stock IV](#p0188): tối đa k giao dịch, tổng quát hóa bài trên.
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122): bản không phí, nơi tham lam đơn giản là đủ.

### Bài liên quan (cùng tag)

- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (Array, Dynamic Programming, Greedy)
- [376. Wiggle Subsequence](11-tham-lam.md#p0376) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Greedy)

---

## <a id="p0730"></a>730. Count Different Palindromic Subsequences

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/count-different-palindromic-subsequences/) · [Lời giải 4 ngôn ngữ](../../hard/0730-count-different-palindromic-subsequences/)

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm các chữ `a`, `b`, `c`, `d`. Đếm số dãy con **khác nhau** (không rỗng) là palindrome, lấy theo modulo 10⁹ + 7. Hai dãy con giống hệt nhau về nội dung chỉ được tính một lần, dù lấy từ những vị trí khác nhau.

### Cách nghĩ

- **Ngây thơ:** sinh mọi dãy con (2ⁿ), lọc palindrome và cho vào tập hợp. Với n cỡ 1000 là không tưởng.
- **Khó ở chữ "khác nhau":** DP đếm dãy con palindrome thông thường sẽ đếm trùng. Phải thiết kế trạng thái sao cho mỗi chuỗi kết quả được đếm **đúng một lần**.
- Gọi `dp[i][j]` = số palindrome khác nhau trong `s[i..j]`. Xét hai đầu:
  - **`s[i] != s[j]`:** không palindrome nào dùng **cả hai** đầu (nếu dùng thì chữ đầu và chữ cuối phải bằng nhau). Theo bao hàm loại trừ: `dp[i+1][j] + dp[i][j-1] - dp[i+1][j-1]`.
  - **`s[i] == s[j] = c`:** mọi palindrome bên trong `s[i+1..j-1]` được tính, và mỗi cái **bọc thêm** `c...c` cũng là palindrome mới: được `2 · dp[i+1][j-1]`. Câu hỏi còn lại là hai chuỗi đặc biệt `c` và `cc`, và việc đếm trùng.
- **Quan sát mấu chốt:** việc trùng lặp phụ thuộc vào **số lần `c` xuất hiện bên trong**. Gọi `low`, `high` là vị trí `c` đầu tiên và cuối cùng nằm hẳn bên trong.
  - Không có `c` bên trong: `c` và `cc` đều mới, cộng 2.
  - Đúng một `c` bên trong: `c` đã được đếm rồi, chỉ `cc` mới, cộng 1.
  - Từ hai `c` trở lên: `c` và `cc` đều đã có; hơn nữa các chuỗi `c + X + c` với X là palindrome trong `s[low+1..high-1]` đã được đếm khi xét bên trong, nên **trừ** `dp[low+1][high-1]`.
- Bảng chữ cái chỉ có 4 chữ, nhưng ta tính sẵn mảng `nxt` (vị trí tiếp theo cùng chữ) và `prv` (vị trí trước đó cùng chữ) để lấy `low`, `high` trong O(1).

### Kiến thức cần có trước

- DP trên khoảng ([5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005), [516. Longest Palindromic Subsequence](#p0516)).
- Nguyên lý bao hàm loại trừ.
- Đếm dãy con khác nhau ([115. Distinct Subsequences](#p0115) cho ý niệm đếm dãy con bằng DP).
- Số học modulo, xử lý kết quả âm sau phép trừ.

### Ý tưởng và sơ đồ

Phân nhánh khi tính `dp[i][j]`:

```mermaid
flowchart TD
    S["Xét s[i..j]"] --> E{"s[i] == s[j]?"}
    E -- "Không" --> N["dp[i+1][j] + dp[i][j-1]<br/>- dp[i+1][j-1]"]
    E -- "Có, chữ c" --> L["low = c đầu tiên bên trong<br/>high = c cuối cùng bên trong"]
    L --> Q{"So sánh low, high"}
    Q -- "low > high: không có c" --> A["2 · inner + 2"]
    Q -- "low == high: một c" --> B["2 · inner + 1"]
    Q -- "low < high: từ hai c" --> C["2 · inner - dp[low+1][high-1]"]
```

(`inner` = `dp[i+1][j-1]`.) Ví dụ `s = "bccb"`, các bảng con:

```mermaid
flowchart LR
    A["'cc': {c, cc} = 2"] --> B["'bccb': hai đầu là b<br/>không có b bên trong<br/>2 · 2 + 2 = 6"]
    B --> R(["b, c, bb, cc, bcb, bccb"])
```

Thứ tự tính: `i` giảm dần, `j` tăng dần, để `dp[i+1][..]` và `dp[i][j-1]` luôn có sẵn.

### Các bước giải

1. Tính `prv[j]` (lần xuất hiện trước của `s[j]`) và `nxt[i]` (lần xuất hiện sau của `s[i]`).
2. Với `i` từ n-1 về 0: `dp[i][i] = 1`; với `j` từ i+1 tới n-1 áp dụng công thức theo hai trường hợp ở trên.
3. Lấy modulo sau mỗi ô, cộng thêm MOD nếu kết quả âm.
4. Trả về `dp[0][n-1]`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô O(1) nhờ `nxt`, `prv`.
- **Bộ nhớ:** O(n²) cho bảng DP.

### Sau bài này bạn nên biết

- Đếm "**khác nhau**" thường đòi hỏi phân tích trùng lặp tỉ mỉ; bao hàm loại trừ là công cụ chính.
- Trên DP khoảng, việc xét **hai đầu** bằng hay khác nhau là điểm bắt đầu tự nhiên cho bài palindrome.
- Phép trừ trong modulo có thể ra số âm: luôn chuẩn hóa `(x % MOD + MOD) % MOD`.
- Trong JS, giá trị trung gian đến khoảng 2·10⁹ vẫn chính xác với số thực 64 bit; trong C# dùng `long`.

### Bài nâng cao gợi ý

- [516. Longest Palindromic Subsequence](#p0516): cùng DP khoảng, tìm độ dài thay vì đếm.
- [647. Palindromic Substrings](#p0647): đếm chuỗi con liên tiếp là palindrome (đếm theo vị trí, đơn giản hơn).
- [940. Distinct Subsequences II](#p0940): đếm dãy con khác nhau, kỹ thuật trừ phần trùng theo lần xuất hiện trước.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0740"></a>740. Delete and Earn

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-and-earn/) · [Lời giải 4 ngôn ngữ](../../medium/0740-delete-and-earn/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương. Mỗi lần chọn một phần tử, bạn được cộng điểm bằng giá trị của nó, nhưng mọi phần tử có giá trị lớn hơn hoặc nhỏ hơn nó đúng 1 sẽ bị xóa. Hỏi tổng điểm lớn nhất có thể đạt được.

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự chọn, bùng nổ tổ hợp. Cần một cách nhìn gọn hơn.
- **Quan sát 1:** nếu đã chọn một số có giá trị `v`, thì các bản sao khác của `v` không bị ảnh hưởng (chỉ `v-1` và `v+1` bị xóa), nên chọn **tất cả** các bản sao của `v` luôn có lợi. Vậy quyết định thật sự chỉ là: với mỗi **giá trị** `v`, lấy hết (được `v × số lần xuất hiện`) hay bỏ hết.
- **Quan sát 2:** lấy `v` thì không được lấy `v-1` và `v+1`. Nếu xếp các giá trị lên trục số, đó là ràng buộc "không lấy hai ô kề nhau".
- Đó chính xác là bài **House Robber** ([198. House Robber](#p0198)): mỗi "ngôi nhà" là một giá trị `v` chứa `points[v] = v × count(v)` tiền, không được cướp hai nhà liền kề.
- Bài học ở đây là **quy về bài đã biết**: đổi dữ liệu thành dạng mới (đếm theo giá trị) để lộ ra cấu trúc quen thuộc.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng hoặc bảng băm.
- Quy hoạch động House Robber: `best(v) = max(best(v-1), best(v-2) + points[v])`.
- Bài khởi động cho DP tuyến tính: [70. Climbing Stairs](#p0070).

### Ý tưởng và sơ đồ

Với `nums = [2, 2, 3, 3, 3, 4]`: đếm theo giá trị rồi chạy House Robber.

```mermaid
flowchart LR
    N["nums = 2 2 3 3 3 4"] --> P["points theo giá trị<br/>v=2: 4<br/>v=3: 9<br/>v=4: 4"]
    P --> H["House Robber trên<br/>[0, 0, 4, 9, 4]"]
    H --> R(["Lấy v=3: 9 điểm<br/>(4 + 4 = 8 kém hơn)"])
```

Hai biến trạng thái khi đi qua từng giá trị `v`:

```mermaid
flowchart TD
    S["take = tốt nhất nếu lấy v<br/>skip = tốt nhất nếu bỏ v"] --> T["take mới = skip cũ + points[v]"]
    S --> K["skip mới = max(take cũ, skip cũ)"]
    T --> NX["Sang v + 1"]
    K --> NX
    NX --> F(["Kết thúc: max(take, skip)"])
```

### Các bước giải

1. Tìm giá trị lớn nhất `m`, tạo mảng `points` dài `m + 1`.
2. Với mỗi `x` trong `nums`: `points[x] += x`.
3. Khởi tạo `take = skip = 0`. Với `v` từ 0 đến `m`: `take, skip = skip + points[v], max(take, skip)`.
4. Trả về `max(take, skip)`.

### Độ phức tạp

- **Thời gian:** O(n + m), một lượt đếm và một lượt DP trên các giá trị.
- **Bộ nhớ:** O(m) cho mảng `points` (m ≤ 10⁴).

### Sau bài này bạn nên biết

- Khi lựa chọn trên phần tử bị ràng buộc theo **giá trị** (`v ± 1`), hãy gom theo giá trị: mảng đếm biến bài toán thành dãy theo trục số.
- Nhận ra **House Robber** ẩn sau ràng buộc "không chọn hai thứ kề nhau".
- Nếu giá trị rất lớn và thưa, thay mảng bằng danh sách giá trị đã sắp xếp; khi hai giá trị liên tiếp cách nhau hơn 1 thì chúng không xung đột.
- DP chỉ phụ thuộc hai bước trước có thể nén về hai biến.

### Bài nâng cao gợi ý

- [198. House Robber](#p0198): bài gốc mà bài này quy về.
- [213. House Robber II](#p0213): các nhà xếp thành vòng, tách thành hai bài tuyến tính.
- [337. House Robber III](13-cay-nhi-phan.md#p0337): cùng ràng buộc nhưng trên cây nhị phân.

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Array, Dynamic Programming, Hash Table)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, Hash Table)
- [691. Stickers to Spell Word](#p0691) (Array, Dynamic Programming, Hash Table)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Hash Table)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Dynamic Programming, Hash Table)
- [823. Binary Trees With Factors](#p0823) (Array, Dynamic Programming, Hash Table)

---

## <a id="p0741"></a>741. Cherry Pickup

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/cherry-pickup/) · [Lời giải 4 ngôn ngữ](../../hard/0741-cherry-pickup/)

### Bài toán hỏi gì

Một lưới vuông `n × n` có ô trống, ô có quả anh đào và ô có gai (không đi qua được). Bạn đi từ góc trên trái tới góc dưới phải chỉ bằng bước sang phải hoặc xuống dưới, rồi quay về chỉ bằng bước sang trái hoặc lên trên. Mỗi quả chỉ hái được một lần. Tìm số quả lớn nhất hái được, hoặc 0 nếu không tới được góc dưới phải.

### Cách nghĩ

- **Cách tham lam hấp dẫn nhưng sai:** tìm đường đi lượt đi hái nhiều nhất (DP như [64. Minimum Path Sum](#p0064)), xóa các quả đã hái, rồi tìm đường lượt về tốt nhất. Hai lượt tối ưu riêng lẻ không cho tổng tối ưu: lượt đi "tham" có thể vét mất các quả mà nếu chia ra hai đường thì cả hai cùng có lợi.
- **Đổi góc nhìn 1:** lượt về đi ngược lại chính là một đường từ trên trái xuống dưới phải. Vậy bài toán là chọn **hai đường đi xuôi cùng lúc**, quả nằm trên cả hai đường chỉ tính một lần.
- **Đổi góc nhìn 2:** cho hai người đi **đồng thời**, mỗi lượt cả hai cùng bước một bước. Sau `k` bước, mỗi người đứng trên đường chéo phụ `r + c = k`. Nhờ vậy:
  - Trạng thái chỉ cần `(k, r1, r2)`: cột suy ra từ `c = k - r`.
  - Hai người ở **cùng một ô** khi và chỉ khi `r1 == r2` (cùng `k`), nên việc "chỉ tính một lần" trở nên dễ kiểm tra. Nếu cho hai người đi lệch nhịp, ta không thể biết họ có từng giẫm lên cùng ô hay không.
- Mỗi bước, mỗi người đến từ trên hoặc từ trái, nên có 4 trạng thái trước đó cần xét. Vì hai người hoán đổi được cho nhau, chỉ cần xét `r1 ≤ r2`.
- Trạng thái không tới được (bị gai chặn) mang giá trị âm vô cùng; cuối cùng lấy `max(0, ...)`.

### Kiến thức cần có trước

- DP trên lưới với bước phải/xuống: [62. Unique Paths](#p0062), [64. Minimum Path Sum](#p0064).
- Kỹ thuật nén chiều DP: chỉ giữ lớp trước (`k - 1`) để tính lớp `k`.
- Ý thức rằng tối ưu từng phần riêng lẻ chưa chắc cho tối ưu toàn cục.

### Ý tưởng và sơ đồ

Các ô trên cùng một đường chéo phụ `r + c = k` được đi tới sau đúng `k` bước. Hai người luôn ở cùng một đường chéo:

```mermaid
flowchart LR
    K0["k = 0<br/>cả hai ở (0,0)"] --> K1["k = 1<br/>mỗi người ở (0,1) hoặc (1,0)"]
    K1 --> K2["k = 2<br/>(0,2), (1,1), (2,0)"]
    K2 --> KD["..."]
    KD --> KN["k = 2n - 2<br/>cả hai ở (n-1, n-1)"]
```

Chuyển trạng thái cho một cặp hàng `(r1, r2)` ở lớp `k`:

```mermaid
flowchart TD
    S["Trạng thái (k, r1, r2)<br/>ô (r1, k-r1) và (r2, k-r2)"] --> G{"Có ô nào là gai?"}
    G -- "Có" --> X(["Bỏ qua: không tới được"])
    G -- "Không" --> P["best = max của 4 trạng thái lớp k-1:<br/>(r1, r2), (r1-1, r2), (r1, r2-1), (r1-1, r2-1)"]
    P --> Q{"r1 == r2?"}
    Q -- "Có, cùng ô" --> A["dp = best + grid một ô"]
    Q -- "Không" --> B["dp = best + grid ô 1 + grid ô 2"]
```

Ở đây `(r1, r2)` của lớp trước nghĩa là người đó bước sang phải (hàng không đổi), còn `r - 1` nghĩa là bước xuống.

### Các bước giải

1. Khởi tạo bảng `dp` kích thước `n × n` toàn âm vô cùng, `dp[0][0] = grid[0][0]`.
2. Với `k` từ 1 đến `2n - 2`: tạo bảng mới; hàng hợp lệ nằm trong `[max(0, k-n+1), min(n-1, k)]`.
3. Với mỗi `r1 ≤ r2` trong khoảng đó, nếu hai ô không có gai: lấy max của 4 trạng thái trước, nếu là âm vô cùng thì bỏ qua; nếu không thì cộng số quả (một lần nếu `r1 == r2`).
4. Thay `dp` bằng bảng mới. Kết quả là `max(0, dp[n-1][n-1])`.

### Độ phức tạp

- **Thời gian:** O(n³): khoảng `2n` lớp, mỗi lớp O(n²) cặp hàng, mỗi cặp O(1).
- **Bộ nhớ:** O(n²) cho hai lớp của bảng.

### Sau bài này bạn nên biết

- "Đi rồi về" thường đổi được thành "hai người cùng đi". Đây là mẹo kinh điển cho các bài hai đường đi trên lưới.
- **Đồng bộ thời gian** (cho hai người cùng bước) giảm số chiều trạng thái và giúp phát hiện va chạm dễ dàng.
- Dùng âm vô cùng cho trạng thái không tới được, đừng dùng 0, nếu không sẽ "hồi sinh" đường đi đã bị chặn.
- Trong C#, chọn giá trị âm vô cùng như `int.MinValue / 2` để cộng thêm không bị tràn số.

### Bài nâng cao gợi ý

- [1463. Cherry Pickup II](#p1463): hai robot cùng đi xuống từng hàng, trạng thái là hai cột.
- [174. Dungeon Game](#p0174): DP trên lưới đi ngược từ đích để tính máu tối thiểu.
- [64. Minimum Path Sum](#p0064): bài nền một người đi, tổng đường đi nhỏ nhất.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p0746"></a>746. Min Cost Climbing Stairs

**Độ khó:** Dễ · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/min-cost-climbing-stairs/) · [Lời giải 4 ngôn ngữ](../../easy/0746-min-cost-climbing-stairs/)

### Bài toán hỏi gì

Mỗi bậc thang có một chi phí phải trả khi rời khỏi nó, mỗi lần được leo 1 hoặc 2 bậc, và được bắt đầu ở bậc 0 hoặc bậc 1. Tìm tổng chi phí nhỏ nhất để vượt qua bậc cuối cùng (lên tới "đỉnh").

### Cách nghĩ

- **Ngây thơ:** đệ quy thử mọi cách leo, số cách tăng theo cấp số Fibonacci, tức hàm mũ.
- **Câu hỏi then chốt:** để **đứng ở bậc `i`** với chi phí nhỏ nhất, bước cuối cùng đến từ đâu? Chỉ có hai khả năng: từ bậc `i-1` (trả `cost[i-1]`) hoặc từ bậc `i-2` (trả `cost[i-2]`). Vậy:
  `best(i) = min(best(i-1) + cost[i-1], best(i-2) + cost[i-2])`.
- Được bắt đầu miễn phí ở bậc 0 hoặc 1, nên `best(0) = best(1) = 0`. Đỉnh là bậc `n` (ngay trên bậc cuối), đáp án là `best(n)`.
- Bài toán con trùng lặp, mỗi giá trị chỉ cần hai giá trị ngay trước: đây là **DP tuyến tính** giống [70. Climbing Stairs](#p0070), chỉ khác là cộng chi phí và lấy min thay vì đếm cách.
- Vì chỉ cần hai giá trị trước, nén bảng DP về **hai biến**.

### Kiến thức cần có trước

- Quy hoạch động cơ bản: định nghĩa trạng thái, công thức truy hồi, giá trị khởi đầu.
- Bài nền đếm số cách leo cầu thang: [70. Climbing Stairs](#p0070).

### Ý tưởng và sơ đồ

Với `cost = [10, 15, 20]` (đỉnh là bậc 3):

```mermaid
flowchart LR
    B0["best(0) = 0"] --> B2["best(2) = min(0 + 15, 0 + 10) = 10"]
    B1["best(1) = 0"] --> B2
    B1 --> B3["best(3) = min(10 + 20, 0 + 15) = 15"]
    B2 --> B3
    B3 --> R(["Đáp án 15: bắt đầu ở bậc 1, nhảy 2 bậc"])
```

Hai biến cuộn theo từng bậc:

```mermaid
flowchart TD
    S["a = best(i-2), b = best(i-1)"] --> T["mới = min(b + cost[i-1], a + cost[i-2])"]
    T --> U["a = b, b = mới"]
    U --> Q{"i < n?"}
    Q -- "Có: i tăng 1" --> S
    Q -- "Không" --> R(["Trả về b = best(n)"])
```

### Các bước giải

1. Đặt `a = 0`, `b = 0` (chi phí đứng ở bậc 0 và bậc 1).
2. Với `i` từ 2 đến `n`: `a, b = b, min(b + cost[i-1], a + cost[i-2])`.
3. Trả về `b`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bậc tính một lần.
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- Cách đặt trạng thái quyết định độ gọn của lời giải: "chi phí để **đứng ở** bậc `i`" cho công thức sạch, với đỉnh là bậc `n`.
- Đọc kỹ điểm bắt đầu và điểm kết thúc: đỉnh nằm **sau** bậc cuối, không phải bậc cuối.
- DP chỉ phụ thuộc k trạng thái trước thì nén được về k biến.

### Bài nâng cao gợi ý

- [70. Climbing Stairs](#p0070): cùng cấu trúc, đếm số cách thay vì chi phí nhỏ nhất.
- [198. House Robber](#p0198): DP tuyến tính với ràng buộc "không chọn hai phần tử kề nhau".
- [1137. N-th Tribonacci Number](#p1137): truy hồi phụ thuộc ba giá trị trước, nén về ba biến.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0764"></a>764. Largest Plus Sign

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-plus-sign/) · [Lời giải 4 ngôn ngữ](../../medium/0764-largest-plus-sign/)

### Bài toán hỏi gì

Một lưới `n × n` toàn số 1, trừ một số ô "mìn" bằng 0. Tìm bậc lớn nhất của một dấu cộng gồm toàn số 1: một ô tâm và bốn cánh trái, phải, trên, dưới cùng dài `k - 1`. Nếu mọi ô đều là mìn thì trả về 0.

### Cách nghĩ

- **Ngây thơ:** với mỗi ô, mở rộng bốn cánh cho tới khi gặp mìn hoặc mép lưới. Mỗi ô tốn O(n), tổng O(n³), quá chậm khi `n = 500`.
- **Phân rã câu hỏi:** bậc của dấu cộng tâm `(r, c)` bằng **cánh ngắn nhất** trong bốn hướng. Mỗi cánh là "số ô 1 liên tiếp kết thúc tại `(r, c)` khi đi từ một hướng tới".
- Đại lượng "số ô 1 liên tiếp kết thúc tại đây" có công thức truy hồi rất đơn giản: nếu ô là 1 thì bằng giá trị của ô liền trước cộng 1, nếu là mìn thì bằng 0. Đây là **quy hoạch động một chiều** chạy dọc từng hàng, từng cột.
- Cần bốn bảng (trái, phải, trên, dưới)? Không cần: ta chỉ quan tâm tới giá trị nhỏ nhất, nên dùng **một** bảng `dp` khởi tạo bằng `n`, và sau mỗi lượt quét lấy `min` với bộ đếm. Bốn lượt quét có thể gộp trong cùng một vòng lặp đôi.
- Một điểm tinh tế: khi quét, ta kiểm tra "ô có phải mìn không" bằng `dp ≠ 0`. Điều này vẫn đúng sau khi `dp` đã bị lấy `min`, vì một ô không phải mìn luôn có bộ đếm ít nhất 1.

### Kiến thức cần có trước

- Quy hoạch động trên mảng: đếm đoạn liên tiếp kết thúc tại một vị trí.
- Quét mảng hai chiều theo hàng và theo cột, cả hai chiều xuôi ngược.
- Mẫu "quét trái và quét phải rồi kết hợp", như bài [42. Trapping Rain Water](02-hai-con-tro.md#p0042).

### Ý tưởng và sơ đồ

Mỗi ô nhận bốn số đo, đáp án tại ô là số nhỏ nhất:

```mermaid
flowchart TD
    L["Quét trái → phải<br/>độ dài cánh trái"] --> M["dp[r][c] = min của bốn cánh"]
    R["Quét phải → trái<br/>độ dài cánh phải"] --> M
    U["Quét trên → dưới<br/>độ dài cánh trên"] --> M
    D["Quét dưới → trên<br/>độ dài cánh dưới"] --> M
    M --> A(["Đáp án = max dp"])
```

Bộ đếm trên một hàng `1 1 0 1 1 1` khi quét từ trái:

```mermaid
flowchart LR
    C0["1 → 1"] --> C1["1 → 2"] --> C2["mìn → 0"] --> C3["1 → 1"] --> C4["1 → 2"] --> C5["1 → 3"]
```

Với `n = 5` và mìn ở `(4, 2)`, ô `(2, 2)` có bốn cánh đều dài ít nhất 2 nên đáp án là 2; dấu cộng bậc 3 cần trọn cột giữa, nhưng cột này bị mìn chặn ở hàng cuối.

### Các bước giải

1. Tạo `dp` kích thước `n × n` toàn giá trị `n`; đặt các ô mìn bằng 0.
2. Với mỗi `i`, dùng bốn bộ đếm `left, right, up, down` và một vòng `j` từ 0 tới `n - 1` (với `k = n - 1 - j`):
   - `left` trên ô `(i, j)`, `right` trên ô `(i, k)`, `up` trên ô `(j, i)`, `down` trên ô `(k, i)`.
   - Bộ đếm tăng 1 nếu ô không phải mìn, ngược lại về 0; sau đó `dp = min(dp, bộ đếm)`.
3. Trả về giá trị lớn nhất trong `dp`.

### Độ phức tạp

- **Thời gian:** O(n²), bốn lượt quét qua lưới.
- **Bộ nhớ:** O(n²) cho `dp`.

### Sau bài này bạn nên biết

- Khi đáp án tại một ô là `min` (hoặc `max`) của nhiều đại lượng theo hướng, hãy tính từng đại lượng bằng một lượt quét rồi kết hợp.
- Có thể gộp nhiều bảng thành một khi chỉ cần giá trị tổng hợp (`min`), giảm bộ nhớ đáng kể.
- Đọc kỹ định nghĩa "bậc": cánh dài `k - 1` cộng ô tâm, nên bộ đếm tính cả tâm cho ra đúng `k`.
- Lưới có thể toàn mìn: đáp án 0, đừng mặc định trả về ít nhất 1.

### Bài nâng cao gợi ý

- [221. Maximal Square](#p0221): quy hoạch động trên lưới với `min` của ba ô láng giềng.
- [85. Maximal Rectangle](07-ngan-xep.md#p0085): hình chữ nhật lớn nhất toàn 1, kết hợp đếm chiều cao theo cột với ngăn xếp.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): mẫu quét từ hai phía rồi kết hợp.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): kết hợp cực đại từ trái và từ phải tại mỗi vị trí.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0790"></a>790. Domino and Tromino Tiling

**Độ khó:** Trung bình · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/domino-and-tromino-tiling/) · [Lời giải 4 ngôn ngữ](../../medium/0790-domino-and-tromino-tiling/)

### Bài toán hỏi gì

Đếm số cách lát kín một bảng 2 x n bằng quân domino 2 x 1 và quân tromino hình chữ L (được xoay), lấy kết quả modulo 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** quay lui đặt từng quân vào ô trống đầu tiên. Số cách tăng theo hàm mũ nên chỉ chạy được n rất nhỏ.
- **Nhìn từ mép phải:** giống [70. Climbing Stairs](#p0070), hãy hỏi "quân cuối cùng ở mép phải trông thế nào?". Với chỉ domino, mép phải luôn phẳng và ta có `f(n) = f(n-1) + f(n-2)`.
- **Điểm mới:** tromino tạo ra **mép lởm chởm**: một cột đầy, cột sau chỉ có một ô. Vì vậy cần thêm một trạng thái:
  - `f(i)`: bảng 2 x i lát kín (mép phẳng);
  - `g(i)`: bảng 2 x i lát kín cộng thêm **một ô thừa** ở cột kế tiếp (trên hoặc dưới; hai trường hợp đối xứng nên chỉ đếm một).
- **Chuyển trạng thái:**
  - `f(i) = f(i-1) + f(i-2) + 2·g(i-2)`: một domino đứng, hai domino nằm, hoặc một tromino lấp mép lởm chởm (hai hướng đối xứng).
  - `g(i) = g(i-1) + f(i-1)`: kéo dài mép lởm chởm bằng một domino nằm, hoặc tạo mép lởm chởm bằng một tromino.
- **Khử `g`:** trừ hai đẳng thức liên tiếp của `f` sẽ được công thức một dòng `f(n) = 2·f(n-1) + f(n-3)`, với `f(0) = 1`, `f(1) = 1`, `f(2) = 2`. Chỉ cần giữ ba giá trị gần nhất.

### Kiến thức cần có trước

- Quy hoạch động tuyến tính kiểu [70. Climbing Stairs](#p0070) và [91. Decode Ways](#p0091).
- Ý tưởng **broken profile**: khi mép không phẳng, thêm trạng thái mô tả hình dạng mép.
- Phép modulo khi cộng số lớn.

### Ý tưởng và sơ đồ

Hai trạng thái và các cạnh chuyển:

```mermaid
stateDiagram-v2
    F_im1: f(i-1) mép phẳng
    F_im2: f(i-2) mép phẳng
    G_im1: g(i-1) mép lởm chởm
    G_im2: g(i-2) mép lởm chởm
    F_i: f(i)
    G_i: g(i)
    F_im1 --> F_i: domino đứng
    F_im2 --> F_i: hai domino nằm
    G_im2 --> F_i: tromino lấp mép (x2)
    G_im1 --> G_i: domino nằm
    F_im1 --> G_i: tromino tạo mép
```

Bảng giá trị nhỏ theo công thức `f(n) = 2·f(n-1) + f(n-3)`:

```mermaid
flowchart LR
    A["f(0) = 1"] --> B["f(1) = 1"] --> C["f(2) = 2"] --> D["f(3) = 2·2 + 1 = 5"] --> E["f(4) = 2·5 + 1 = 11"] --> G["f(5) = 2·11 + 2 = 24"]
```

### Các bước giải

1. Nếu `n ≤ 2`, trả về `1, 1, 2` tương ứng.
2. Giữ `a, b, c = f(i-3), f(i-2), f(i-1)`; với `i` từ 3 đến `n` tính `(2c + a) mod M` rồi dịch ba biến.
3. Trả về giá trị cuối.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài lát gạch: xác định **hình dạng mép** có thể có, mỗi hình dạng là một trạng thái DP.
- Dùng tính đối xứng để gộp trạng thái (ô thừa ở trên hay dưới đếm như nhau, nhân 2 khi cần).
- Hệ hai dãy truy hồi có thể khử thành một công thức gọn; nhưng khi chưa thấy, cứ giữ cả hai dãy cũng đúng.
- Nhớ lấy modulo ở mỗi bước; trong C# dùng `long` để `2c + a` không tràn.

### Bài nâng cao gợi ý

- [70. Climbing Stairs](#p0070): phiên bản chỉ có một loại bước, nền tảng của DP tuyến tính.
- [1137. N-th Tribonacci Number](#p1137): truy hồi ba số hạng, cùng kỹ thuật cuộn ba biến.
- [935. Knight Dialer](#p0935): DP nhiều trạng thái theo số bước, đếm modulo.
- [552. Student Attendance Record II](#p0552): DP có thêm trạng thái để kiểm soát ràng buộc, đếm modulo.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p0799"></a>799. Champagne Tower

**Độ khó:** Trung bình · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/champagne-tower/) · [Lời giải 4 ngôn ngữ](../../medium/0799-champagne-tower/)

### Bài toán hỏi gì

Các ly sâm panh, mỗi ly chứa được 1 cốc, xếp thành tháp tam giác (hàng `r` có `r + 1` ly). Rót một số cốc vào ly trên cùng; phần tràn ra của mỗi ly chia đều cho hai ly ngay bên dưới. Hỏi một ly cho trước đầy bao nhiêu (từ 0 tới 1).

### Cách nghĩ

- **Ngây thơ:** mô phỏng theo thời gian, rót từng chút một và xem ly nào tràn trước. Rất rối, và lượng rót có thể tới 10⁹ cốc.
- **Câu hỏi then chốt:** ta có cần biết **thứ tự** ly nào đầy trước không? Không. Thứ duy nhất quan trọng là **tổng lượng chảy vào** mỗi ly. Một ly nhận `a` cốc thì giữ `min(1, a)` và chia đều phần thừa `a - 1` (nếu dương) cho hai ly dưới.
- Như vậy lượng vào hàng `r + 1` chỉ phụ thuộc hàng `r`: đúng cấu trúc **tam giác Pascal**. Đây là quy hoạch động theo hàng, không phải mô phỏng thời gian.
- **Mẹo chính xác:** lưu **tổng lượng chảy vào** (có thể lớn hơn 1), chỉ kẹp về 1 ở bước trả lời. Nếu kẹp sớm ở hàng trung gian, phần thừa sẽ bị mất.

### Kiến thức cần có trước

- Tam giác Pascal: [118. Pascal's Triangle](#p0118), [119. Pascal's Triangle II](#p0119).
- DP trên tam giác theo hàng: [120. Triangle](#p0120).
- Số thực dấu phẩy động và so sánh có sai số.

### Ý tưởng và sơ đồ

Dòng chảy từ một ly xuống hai ly dưới:

```mermaid
flowchart TD
    G["Ly (r, c) nhận a cốc"] --> Q{"a > 1?"}
    Q -- "Không" --> K(["Giữ a, không tràn"])
    Q -- "Có" --> S["Phần thừa (a - 1) / 2<br/>cho mỗi ly dưới"]
    S --> L["Ly (r + 1, c)"]
    S --> R["Ly (r + 1, c + 1)"]
```

Dò vết với 4 cốc:

```mermaid
flowchart TD
    A["Hàng 0: [4]<br/>tràn 3, mỗi bên 1.5"] --> B["Hàng 1: [1.5, 1.5]<br/>mỗi ly tràn 0.5, mỗi bên 0.25"]
    B --> C["Hàng 2: [0.25, 0.5, 0.25]<br/>ly giữa nhận từ cả hai ly trên"]
    C --> R(["Ly (2, 1) đầy 0.5"])
```

### Các bước giải

1. Hàng đầu là `[poured]`.
2. Lặp tới hàng `query_row`: tạo hàng mới toàn 0; với mỗi ly có lượng vào `a > 1`, cộng `(a - 1) / 2` vào hai ly bên dưới.
3. Trả về `min(1, row[query_glass])`.

### Độ phức tạp

- **Thời gian:** O(R²) với `R = query_row` (tối đa 100).
- **Bộ nhớ:** O(R) cho hai hàng.

### Sau bài này bạn nên biết

- Khi mô phỏng theo thời gian rối rắm, hãy hỏi đại lượng nào **bảo toàn** hoặc **tích lũy** (ở đây là tổng lượng chảy vào) để chuyển sang DP.
- Lưu giá trị "thô" (có thể vượt 1) và chỉ chuẩn hóa ở cuối; chuẩn hóa sớm làm sai lệch các hàng sau.
- Các ly ở rìa nhận ít hơn hẳn ly giữa vì chỉ có một ly cha: tháp không đầy đều.

### Bài nâng cao gợi ý

- [118. Pascal's Triangle](#p0118): tam giác Pascal, cùng cấu trúc "mỗi ô nhận từ hai ô trên".
- [120. Triangle](#p0120): DP trên tam giác, tìm đường có tổng nhỏ nhất.
- [688. Knight Probability in Chessboard](#p0688): lan truyền xác suất theo từng bước, giống lan truyền lượng nước theo hàng.
- [576. Out of Boundary Paths](#p0576): DP theo số bước trên lưới, đếm modulo.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p0801"></a>801. Minimum Swaps To Make Sequences Increasing

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/) · [Lời giải 4 ngôn ngữ](../../hard/0801-minimum-swaps-to-make-sequences-increasing/)

### Bài toán hỏi gì

Có hai mảng cùng độ dài. Ở mỗi chỉ số `i` ta được phép đổi chỗ `nums1[i]` với `nums2[i]`. Tìm số lần đổi ít nhất để **cả hai** mảng đều tăng ngặt (đề đảm bảo luôn làm được).

### Cách nghĩ

- **Ngây thơ:** mỗi chỉ số có hai lựa chọn (đổi hoặc không), thử hết là 2ⁿ khả năng. Với n lên tới 10⁵ thì không thể.
- **Quan sát then chốt:** điều kiện "tăng ngặt" chỉ so sánh **hai vị trí liền nhau**. Vậy quyết định ở `i` chỉ cần biết quyết định ở `i - 1`, không cần biết gì xa hơn. Đây là dấu hiệu của **DP với số trạng thái nhỏ**: mỗi chỉ số chỉ có hai trạng thái, *giữ nguyên* hoặc *đã đổi*.
- Câu hỏi tiếp theo: khi nào được phép chuyển từ trạng thái này sang trạng thái kia? Chỉ có hai phép kiểm tra:
  - `a[i-1] < a[i]` và `b[i-1] < b[i]`: vị trí `i` được chọn **giống** `i - 1` (cùng giữ, hoặc cùng đổi, vì đổi cả hai thì thứ tự vẫn như cũ).
  - `a[i-1] < b[i]` và `b[i-1] < a[i]`: vị trí `i` được chọn **ngược** với `i - 1`.
- Cái bẫy là cả hai điều kiện có thể **cùng đúng**. Khi đó không được dùng `if ... else`, mà phải lấy `min` qua mọi chuyển hợp lệ.

### Kiến thức cần có trước

- DP một chiều với hai trạng thái, như [198. House Robber](#p0198) (cướp hoặc bỏ qua) và [714. Best Time to Buy and Sell Stock with Transaction Fee](#p0714) (đang giữ hoặc không giữ cổ phiếu).
- Tối ưu bộ nhớ DP: chỉ giữ giá trị của bước trước.

### Ý tưởng và sơ đồ

Gọi `keep` là số lần đổi ít nhất khi vị trí hiện tại **không** đổi, `swap` là khi vị trí hiện tại **có** đổi. Ban đầu `keep = 0`, `swap = 1`.

```mermaid
flowchart LR
    K0["keep (i-1)"] -- "cùng lựa chọn<br/>+0" --> K1["keep (i)"]
    S0["swap (i-1)"] -- "cùng lựa chọn<br/>+1" --> S1["swap (i)"]
    S0 -- "ngược lựa chọn<br/>+0" --> K1
    K0 -- "ngược lựa chọn<br/>+1" --> S1
```

Dò vết với `nums1 = [1, 3, 5, 4]`, `nums2 = [1, 2, 3, 7]`:

```mermaid
flowchart TD
    A["i = 0: keep = 0, swap = 1"] --> B["i = 1: cả hai hợp lệ<br/>keep = min(0, 1) = 0, swap = min(1 + 1, 0 + 1) = 1"]
    B --> C["i = 2: chỉ 'giống' hợp lệ (3 < 3 sai)<br/>keep = 0, swap = 1 + 1 = 2"]
    C --> D["i = 3: chỉ 'ngược' hợp lệ (5 < 4 sai)<br/>keep = swap cũ = 2, swap = keep cũ + 1 = 1"]
    D --> R(["Đáp án min(2, 1) = 1"])
```

### Các bước giải

1. Khởi tạo `keep = 0`, `swap = 1`.
2. Với mỗi `i ≥ 1`, đặt `nkeep = nswap = ∞`.
3. Nếu lựa chọn "giống" hợp lệ: `nkeep = min(nkeep, keep)`, `nswap = min(nswap, swap + 1)`.
4. Nếu lựa chọn "ngược" hợp lệ: `nkeep = min(nkeep, swap)`, `nswap = min(nswap, keep + 1)`.
5. Gán `keep, swap = nkeep, nswap`. Cuối cùng trả về `min(keep, swap)`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số xét hằng số phép so sánh.
- **Bộ nhớ:** O(1), chỉ hai biến trạng thái.

### Sau bài này bạn nên biết

- Khi ràng buộc chỉ liên quan tới **phần tử kề nhau**, hãy nghĩ tới DP mà trạng thái là "lựa chọn ở vị trí trước".
- Liệt kê **mọi** chuyển trạng thái hợp lệ rồi lấy `min`; đừng giả định các trường hợp loại trừ nhau.
- Dùng biến tạm `nkeep`, `nswap` để không ghi đè giá trị cũ khi còn cần nó.

### Bài nâng cao gợi ý

- [1187. Make Array Strictly Increasing](#p1187): cũng làm mảng tăng ngặt bằng thay thế, nhưng trạng thái phải là giá trị cuối cùng, khó hơn nhiều.
- [198. House Robber](#p0198): DP hai trạng thái kinh điển (lấy hay bỏ).
- [714. Best Time to Buy and Sell Stock with Transaction Fee](#p0714): hai trạng thái "đang giữ / không giữ" chuyển qua lại, cùng khuôn mẫu.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0808"></a>808. Soup Servings

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Probability and Statistics · [Đề bài trên LeetCode](https://leetcode.com/problems/soup-servings/) · [Lời giải 4 ngôn ngữ](../../medium/0808-soup-servings/)

### Bài toán hỏi gì

Hai nồi súp A và B, mỗi nồi `n` ml. Mỗi lượt chọn ngẫu nhiên đều một trong bốn cách múc: (100, 0), (75, 25), (50, 50), (25, 75) ml từ A và B (hết thì múc phần còn lại). Tính xác suất A cạn trước, cộng một nửa xác suất hai nồi cạn cùng lúc.

### Cách nghĩ

- **Mô hình hóa:** trạng thái là lượng súp còn lại `(a, b)`. Xác suất cần tìm từ một trạng thái bằng **trung bình** xác suất của bốn trạng thái kế tiếp. Đây là DP xác suất (hay còn gọi là kỳ vọng theo trạng thái).
- **Thu nhỏ không gian:** mọi lượng múc đều là bội của 25, nên đổi đơn vị sang "phần 25 ml" (làm tròn lên). Bốn cách múc thành (4,0), (3,1), (2,2), (1,3).
- **Trở ngại:** `n` có thể tới 10⁹, bảng `n × n` là không tưởng.
- **Quan sát mở khóa:** trung bình mỗi lượt A mất 2,5 phần còn B chỉ mất 1,5 phần. Vậy khi `n` lớn, A gần như chắc chắn cạn trước và đáp án tiến về 1. Đề chấp nhận sai số 10⁻⁵, nên khi đáp án đã cách 1 không quá 10⁻⁵ ta trả luôn 1. Chạy thử cho thấy ngưỡng an toàn là khoảng `n = 4800` (192 phần), bảng chỉ còn 193 × 193.
- Đây là một mẹo đáng nhớ: **dùng sai số cho phép để cắt bài toán vô hạn thành hữu hạn**.

### Kiến thức cần có trước

- Xác suất cơ bản: biến cố đồng khả năng, trung bình có trọng số.
- DP hai chiều, điền bảng theo thứ tự phụ thuộc.
- So sánh số thực có sai số.

### Ý tưởng và sơ đồ

Cây chuyển trạng thái từ `(a, b)`:

```mermaid
flowchart TD
    S["f(a, b)"] -- "1/4" --> A1["f(a - 4, b)"]
    S -- "1/4" --> A2["f(a - 3, b - 1)"]
    S -- "1/4" --> A3["f(a - 2, b - 2)"]
    S -- "1/4" --> A4["f(a - 1, b - 3)"]
```

Các trạng thái kết thúc (giá trị âm coi như 0):

```mermaid
flowchart LR
    Q{"Trạng thái (a, b)"} -- "a = 0 và b = 0" --> H(["0.5"])
    Q -- "chỉ a = 0" --> O(["1"])
    Q -- "chỉ b = 0" --> Z(["0"])
    Q -- "cả hai dương" --> T["Trung bình 4 trạng thái kế"]
```

Ví dụ `n = 50` là 2 phần: `f(2,2) = (f(0,2) + f(0,1) + f(0,0) + f(1,0)) / 4 = (1 + 1 + 0.5 + 0) / 4 = 0.625`.

### Các bước giải

1. Nếu `n ≥ 4800`, trả về 1.
2. Đặt `m = ⌈n / 25⌉`; tạo bảng `(m + 1) × (m + 1)`.
3. Điền `dp[a][b]` với `a`, `b` tăng dần: trạng thái kết thúc theo sơ đồ trên, còn lại là `0.25 × Σ dp[max(0, a-x)][max(0, b-y)]`.
4. Trả về `dp[m][m]`.

### Độ phức tạp

- **Thời gian:** O(m²) với `m ≤ 192`, coi như hằng số.
- **Bộ nhớ:** O(m²).

### Sau bài này bạn nên biết

- DP xác suất: giá trị một trạng thái là **trung bình có trọng số** các trạng thái kế tiếp.
- Tìm **ước chung** của mọi bước để thu nhỏ đơn vị.
- Khi đề cho phép sai số, hãy xem đáp án có **hội tụ** không; nếu có, cắt ngưỡng và trả giới hạn.
- Thứ tự điền bảng phải đảm bảo các ô phụ thuộc (nhỏ hơn) đã có sẵn.

### Bài nâng cao gợi ý

- [688. Knight Probability in Chessboard](#p0688): lan truyền xác suất qua từng bước di chuyển.
- [837. New 21 Game](#p0837): DP xác suất với cửa sổ trượt để tăng tốc.
- [1227. Airplane Seat Assignment Probability](05-toan-va-bit.md#p1227): xác suất có lời giải đóng bất ngờ, tập nhìn ra quy luật.

### Bài liên quan (cùng tag)

- [837. New 21 Game](#p0837) (Dynamic Programming, Math, Probability and Statistics)
- [1227. Airplane Seat Assignment Probability](05-toan-va-bit.md#p1227) (Dynamic Programming, Math, Probability and Statistics)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](05-toan-va-bit.md#p1467) (Dynamic Programming, Math, Probability and Statistics)
- [62. Unique Paths](#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](#p0070) (Dynamic Programming, Math)
- [96. Unique Binary Search Trees](#p0096) (Dynamic Programming, Math)

---

## <a id="p0813"></a>813. Largest Sum of Averages

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-sum-of-averages/) · [Lời giải 4 ngôn ngữ](../../medium/0813-largest-sum-of-averages/)

### Bài toán hỏi gì

Chia mảng (số không âm) thành tối đa `k` đoạn liên tiếp khác rỗng, cộng trung bình của từng đoạn lại. Tìm tổng lớn nhất có thể.

### Cách nghĩ

- **Ngây thơ:** chọn tối đa `k - 1` vị trí cắt trong `n - 1` khe, số cách là tổ hợp rất lớn.
- **Cấu trúc con tối ưu:** nếu đoạn đầu tiên là `nums[i..j-1]`, phần còn lại `nums[j..]` phải được chia tối ưu với một đoạn ít hơn. Quyết định đoạn đầu không ảnh hưởng cách chia phần sau ngoài số đoạn còn lại. Đây là dạng **DP chia đoạn** (partition DP).
- **Trạng thái:** `dp[g][i]` là điểm tốt nhất cho hậu tố bắt đầu từ `i` với tối đa `g` đoạn. Chuyển: `dp[g][i] = max(avg(i, j) + dp[g-1][j])` với mọi `j > i`.
- **Tính trung bình nhanh:** dùng **tổng tiền tố**, `avg(i, j) = (prefix[j] - prefix[i]) / (j - i)` trong O(1).
- **Tiết kiệm bộ nhớ:** chỉ cần một mảng. Duyệt `i` từ trái sang phải; khi cập nhật `dp[i]`, các `dp[j]` với `j > i` chưa bị cập nhật trong vòng này, nên vẫn là giá trị của `g - 1`.
- **Vì sao "tối đa k" cũng như "đúng k":** với số không âm, tách một đoạn làm hai không bao giờ làm giảm tổng trung bình (trung bình của đoạn gộp nằm giữa hai trung bình con), nên dùng thêm đoạn không bao giờ thiệt.

### Kiến thức cần có trước

- Tổng tiền tố, như trong [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303).
- DP chia đoạn: chọn điểm cắt cuối hoặc đầu rồi dựa vào bài toán con.

### Ý tưởng và sơ đồ

Sự phụ thuộc giữa các trạng thái:

```mermaid
flowchart LR
    D["dp[g][i]"] --> J1["avg(i, i+1) + dp[g-1][i+1]"]
    D --> J2["avg(i, i+2) + dp[g-1][i+2]"]
    D --> J3["..."]
    D --> J4["avg(i, n-1) + dp[g-1][n-1]"]
```

Ví dụ `nums = [9, 1, 2, 3, 9]`, `k = 3`. Cách chia tốt nhất là `[9] | [1, 2, 3] | [9]`:

```mermaid
flowchart TD
    A["Đoạn [9]: trung bình 9"] --> S["Tổng 9 + 2 + 9 = 20"]
    B["Đoạn [1, 2, 3]: trung bình 2"] --> S
    C["Đoạn [9]: trung bình 9"] --> S
    S --> R(["Đáp án 20"])
```

Trực giác: các số lớn nên đứng **một mình** để không bị số nhỏ kéo trung bình xuống, còn các số nhỏ thì gom chung.

### Các bước giải

1. Tính tổng tiền tố `prefix`.
2. Khởi tạo `dp[i] = avg(i, n)` (một đoạn cho cả hậu tố).
3. Lặp `k - 1` lần: với `i` từ 0 tới `n - 1`, với `j` từ `i + 1` tới `n - 1`, cập nhật `dp[i] = max(dp[i], avg(i, j) + dp[j])`.
4. Trả về `dp[0]`.

### Độ phức tạp

- **Thời gian:** O(k·n²).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Bài "chia mảng thành k đoạn liên tiếp, tối ưu tổng một đại lượng theo đoạn" gần như luôn là DP `dp[số đoạn][vị trí]`.
- Tổng tiền tố biến mọi truy vấn tổng đoạn (và trung bình đoạn) thành O(1).
- Tận dụng **thứ tự duyệt** để dùng một mảng thay cho bảng hai chiều, nhưng phải chắc ô đọc chưa bị ghi đè.
- Kiểm tra xem "tối đa k" và "đúng k" có khác nhau không; ở đây nhờ số không âm nên giống nhau.

### Bài nâng cao gợi ý

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): chia thành k đoạn để cực tiểu tổng lớn nhất, có cả cách DP lẫn tìm kiếm nhị phân.
- [1043. Partition Array for Maximum Sum](#p1043): DP chia đoạn với độ dài đoạn giới hạn.
- [1335. Minimum Difficulty of a Job Schedule](#p1335): DP chia đúng d đoạn, mỗi đoạn tính theo max.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Prefix Sum)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](03-cua-so-truot.md#p0689) (Array, Dynamic Programming, Prefix Sum)
- [1000. Minimum Cost to Merge Stones](#p1000) (Array, Dynamic Programming, Prefix Sum)
- [1140. Stone Game II](#p1140) (Array, Dynamic Programming, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](#p1444) (Array, Dynamic Programming, Prefix Sum)
- [1524. Number of Sub-arrays With Odd Sum](18-mang-cong-don-va-cay-fenwick.md#p1524) (Array, Dynamic Programming, Prefix Sum)

---

## <a id="p0818"></a>818. Race Car

**Độ khó:** Khó · **Tag:** Dynamic Programming, Heuristic Search, A* Search · [Đề bài trên LeetCode](https://leetcode.com/problems/race-car/) · [Lời giải 4 ngôn ngữ](../../hard/0818-race-car/)

### Bài toán hỏi gì

Một chiếc xe trên trục số bắt đầu ở 0 với vận tốc +1. Lệnh `A` cho xe đi thêm một đoạn bằng vận tốc rồi nhân đôi vận tốc; lệnh `R` đảo chiều, đặt vận tốc về -1 hoặc +1 mà không di chuyển. Tìm độ dài chuỗi lệnh ngắn nhất đưa xe tới một vị trí đích dương.

### Cách nghĩ

- **Hướng đầu tiên: BFS trên trạng thái** `(vị trí, vận tốc)`, mỗi lệnh là một cạnh giá 1. Cách này đúng nếu chặn vùng vị trí hợp lý, nhưng số trạng thái lớn và khó chứng minh giới hạn.
- **Quan sát cấu trúc:** sau mỗi `R` vận tốc về ±1, nên chương trình là một dãy **đoạn chạy thẳng** ngăn cách bởi `R`. Chạy `k` lệnh `A` liền nhau từ vận tốc ±1 luôn đi được đúng `2^k - 1`. Chỉ độ dài các đoạn chạy là quan trọng.
- **Đặt bài toán con:** gọi `dp[t]` là số lệnh ít nhất để đi quãng `t` khi xe đang hướng về đích với vận tốc 1. Gọi `n` là số bit của `t`, nên `2^(n-1) - 1 < t <= 2^n - 1`. Đoạn chạy đầu tiên chỉ có hai lựa chọn đáng xét:
  - **Vượt qua:** chạy `n` lệnh `A` tới `2^n - 1` (bằng đúng `t` thì xong, đáp án `n`), rồi `R`, còn lại quãng `2^n - 1 - t` theo chiều ngược: `n + 1 + dp[2^n - 1 - t]`.
  - **Dừng trước:** chạy `n - 1` lệnh `A` tới `2^(n-1) - 1`, `R`, lùi `m` lệnh `A` (`0 <= m < n - 1`), `R` lần nữa, còn lại quãng `t - 2^(n-1) + 2^m`: tổng `(n - 1) + 1 + m + 1 + dp[...]`.
- Chạy xa hơn `2^n - 1` hay lùi nhiều hơn chỉ phí lệnh. Mọi quãng con đều nhỏ hơn `t`, nên lấp bảng từ 1 lên là đủ: **DP từ dưới lên**.

### Kiến thức cần có trước

- Quy hoạch động một chiều trên giá trị, như [70. Climbing Stairs](#p0070) hay [322. Coin Change](#p0322).
- Lũy thừa của 2 và số bit của một số (`bit_length`, `clz32`).
- BFS trên không gian trạng thái, để hiểu cách tiếp cận thay thế.

### Ý tưởng và sơ đồ

Hai cách đi cho đoạn chạy đầu tiên với quãng `t`:

```mermaid
flowchart TD
    T["dp[t], n = số bit của t"] --> Q{"t = 2^n - 1?"}
    Q -- "Có" --> E(["dp[t] = n"])
    Q -- "Không" --> O["Vượt qua:<br/>n lệnh A, R<br/>n + 1 + dp[2^n - 1 - t]"]
    Q -- "Không" --> S["Dừng trước, với mỗi m < n - 1:<br/>(n - 1) A, R, m A, R<br/>n + 1 + m + dp[t - 2^(n-1) + 2^m]"]
    O --> M(["dp[t] = min các phương án"])
    S --> M
```

Ví dụ `t = 6` (n = 3): vượt qua tới 7 bằng `AAA`, `R`, rồi cần `dp[1] = 1` (`A`): tổng `AAARA` = 5 lệnh.

```mermaid
flowchart LR
    P0["0, v = 1"] -- "A" --> P1["1, v = 2"]
    P1 -- "A" --> P3["3, v = 4"]
    P3 -- "A" --> P7["7, v = 8"]
    P7 -- "R" --> P7b["7, v = -1"]
    P7b -- "A" --> P6(["6: tới đích"])
```

### Các bước giải

1. Tạo bảng `dp[0..target]`, `dp[0] = 0`.
2. Với mỗi `t` từ 1 tới `target`, tính `n` là số bit của `t`.
3. Nếu `t = 2^n - 1`, `dp[t] = n`.
4. Ngược lại lấy min của phương án vượt qua và mọi phương án dừng trước với `m` từ 0 tới `n - 2`.
5. Trả về `dp[target]`.

### Độ phức tạp

- **Thời gian:** O(T log T), với T là đích: mỗi giá trị thử O(log T) lựa chọn `m`.
- **Bộ nhớ:** O(T) cho bảng.

### Sau bài này bạn nên biết

- Khi lệnh có hiệu ứng nhân đôi, hãy nhóm chúng thành **khối** (`k` lệnh `A` = quãng `2^k - 1`) để thu nhỏ không gian lựa chọn.
- Quy bài toán về "quãng còn lại khi đang hướng về đích với vận tốc 1" là chìa khóa để các bài toán con có cùng dạng, nhờ tính đối xứng trái phải.
- Cần lập luận vì sao chỉ hai dạng đoạn chạy đầu là đủ; nếu không chắc, kiểm tra lại bằng BFS trên trạng thái với đích nhỏ.

### Bài nâng cao gợi ý

- [752. Open the Lock](14-do-thi-bfs-dfs.md#p0752): BFS trên không gian trạng thái có cấu trúc, cách tiếp cận thay thế cho bài này.
- [1654. Minimum Jumps to Reach Home](14-do-thi-bfs-dfs.md#p1654): BFS trên trục số với luật nhảy riêng, phải tự chặn vùng tìm kiếm.
- [991. Broken Calculator](05-toan-va-bit.md#p0991): thao tác nhân đôi và trừ, giải ngược từ đích về bằng tham lam.

### Bài liên quan (cùng tag)

- [773. Sliding Puzzle](14-do-thi-bfs-dfs.md#p0773) (A* Search, Dynamic Programming, Heuristic Search)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)

---

## <a id="p0823"></a>823. Binary Trees With Factors

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-trees-with-factors/) · [Lời giải 4 ngôn ngữ](../../medium/0823-binary-trees-with-factors/)

### Bài toán hỏi gì

Cho các số nguyên khác nhau lớn hơn 1. Đếm số cây nhị phân có giá trị các nút lấy từ mảng (mỗi giá trị dùng bao nhiêu lần cũng được) sao cho mỗi nút không phải lá bằng **tích** hai con của nó. Trả về kết quả modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** sinh mọi cây rồi kiểm tra: số cây tăng bùng nổ, không thể liệt kê.
- **Tách theo gốc:** một cây được xác định bởi giá trị gốc `v` và hai cây con. Nếu gốc có con, hai con là một **cặp có thứ tự** `(a, b)` với `a · b = v`, cả hai đều trong mảng, và mỗi con lại là gốc của một cây hợp lệ bất kỳ. Theo nguyên lý nhân:
  `trees(v) = 1 + Σ trees(a) · trees(v / a)`, với `a` chia hết `v` và `v / a` có trong mảng. Số 1 là cây chỉ có một nút.
- **Thứ tự tính:** mọi giá trị đều lớn hơn 1, nên cả hai con luôn **nhỏ hơn** gốc. Sắp xếp tăng dần thì khi xử lý `v`, mọi `trees(a)` cần dùng đã có sẵn: đây là **DP trên dãy đã sắp xếp**.
- **Tra cứu:** "có `v / a` trong mảng không" trả lời bằng bảng băm trong O(1).
- **Bẫy:** cặp `(2, 3)` và `(3, 2)` là hai cây khác nhau (trái phải khác nhau), nên duyệt mọi `a` chứ không chỉ `a <= sqrt(v)`. Và tích hai số dư có thể tới khoảng 10^18, vượt độ chính xác của số thực trong JavaScript.

### Kiến thức cần có trước

- Quy hoạch động đếm cấu trúc cây theo gốc, như [96. Unique Binary Search Trees](#p0096).
- Nguyên lý cộng và nhân trong tổ hợp, tính modulo.
- Bảng băm để tra cứu giá trị.

### Ý tưởng và sơ đồ

Với `[2, 4, 5, 10]` đã sắp xếp, bảng phụ thuộc của DP:

```mermaid
flowchart LR
    T2["trees(2) = 1"] --> T4["trees(4) = 1 + trees(2)·trees(2)<br/>= 2"]
    T2 --> T10["trees(10) = 1 + trees(2)·trees(5)<br/>+ trees(5)·trees(2) = 3"]
    T5["trees(5) = 1"] --> T10
    T4 --> S(["Tổng = 1 + 2 + 1 + 3 = 7"])
    T10 --> S
```

Ba cây có gốc 10:

```mermaid
flowchart TD
    A["10 (một nút)"]
    B["10"] --> B1["2"]
    B --> B2["5"]
    C["10"] --> C1["5"]
    C --> C2["2"]
```

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Với mỗi giá trị `v` theo thứ tự, đặt `total = 1`.
3. Với mọi giá trị `a` nhỏ hơn `v`: nếu `a` chia hết `v` và `v / a` có trong bảng, cộng `trees(a) · trees(v / a)`.
4. Lưu `trees(v) = total mod M` vào bảng, cộng vào đáp án.
5. Trả về đáp án mod M.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi giá trị thử mọi giá trị nhỏ hơn làm con trái.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Đếm cấu trúc đệ quy: cố định gốc, **nhân** số cách của các phần con, **cộng** qua các cách chia.
- Khi bài toán con luôn "nhỏ hơn" theo một thứ tự (ở đây là giá trị), **sắp xếp** cho ta thứ tự tính DP.
- Trong JavaScript, phép nhân modulo với số gần 10^9 cần tách số hoặc dùng `BigInt` để không mất chính xác.

### Bài nâng cao gợi ý

- [96. Unique Binary Search Trees](#p0096): đếm số BST bằng DP theo gốc, cùng mẫu nhân số cách của hai cây con.
- [368. Largest Divisible Subset](#p0368): DP trên mảng đã sắp xếp với quan hệ chia hết.
- [300. Longest Increasing Subsequence](#p0300): DP O(n²) kinh điển duyệt mọi phần tử đứng trước.

### Bài liên quan (cùng tag)

- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Hash Table, Sorting)
- [1048. Longest String Chain](#p1048) (Array, Dynamic Programming, Hash Table, Sorting)
- [2008. Maximum Earnings From Taxi](#p2008) (Array, Dynamic Programming, Hash Table, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting)
- [139. Word Break](#p0139) (Array, Dynamic Programming, Hash Table)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, Hash Table)

---

## <a id="p0828"></a>828. Count Unique Characters of All Substrings of a Given String

**Độ khó:** Khó · **Tag:** Hash Table, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/) · [Lời giải 4 ngôn ngữ](../../hard/0828-count-unique-characters-of-all-substrings-of-a-given-string/)

### Bài toán hỏi gì

Cho một chuỗi chữ in hoa. Với **mỗi** chuỗi con, đếm số chữ cái xuất hiện đúng một lần trong chuỗi con đó; trả về tổng các số đếm này trên mọi chuỗi con.

### Cách nghĩ

- **Ngây thơ:** liệt kê O(n²) chuỗi con, với mỗi chuỗi con đếm tần suất chữ cái. Kể cả khi mở rộng chuỗi con dần dần để cập nhật tần suất, vẫn là O(n²), quá chậm với `n = 10⁵`.
- **Đổi góc nhìn: đếm theo đóng góp.** Tổng "số chữ duy nhất trên mọi chuỗi con" cũng chính là tổng, trên mọi **vị trí** `i`, của "số chuỗi con mà ký tự `s[i]` là bản duy nhất của chữ đó". Thay vì hỏi từng chuỗi con có bao nhiêu chữ duy nhất, ta hỏi từng ký tự được "tính công" trong bao nhiêu chuỗi con.
- **Câu hỏi then chốt:** khi nào `s[i]` là duy nhất trong chuỗi con `[l, r]`? Khi chuỗi con chứa `i` nhưng **không** chứa lần xuất hiện trước `p` hay lần xuất hiện sau `q` của cùng chữ đó. Tức là `p < l ≤ i` và `i ≤ r < q`. Hai lựa chọn độc lập, nên số chuỗi con là `(i - p) · (q - i)`.
- Với `p = -1` khi không có lần trước và `q = n` khi không có lần sau, công thức vẫn đúng ở biên.
- Chỉ cần biết, với mỗi chữ, hai vị trí gần nhất: khi gặp lần xuất hiện mới ở `i`, lần xuất hiện trước đó (`prev1`) lúc này đã biết cả "trước" (`prev2`) lẫn "sau" (`i`), nên có thể cộng ngay phần đóng góp của nó.

### Kiến thức cần có trước

- Đếm số chuỗi con chứa một vị trí: chọn đầu trái và đầu phải độc lập.
- Kỹ thuật "đóng góp" (contribution technique): đảo thứ tự hai tổng.
- Mảng 26 phần tử làm bảng băm cho chữ cái, như ở [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003).

### Ý tưởng và sơ đồ

Với chữ `A` ở vị trí `i`, lần trước ở `p`, lần sau ở `q`:

```mermaid
flowchart LR
    P["p: 'A' trước"] --> L["đầu trái l<br/>chọn trong (p, i]<br/>i - p cách"]
    L --> I["i: 'A' đang xét"]
    I --> R["đầu phải r<br/>chọn trong [i, q)<br/>q - i cách"]
    R --> Q["q: 'A' sau"]
```

Áp dụng cho `"ABA"` (`n = 3`), tổng đóng góp là 8:

```mermaid
flowchart TD
    A0["i = 0, 'A'<br/>p = -1, q = 2<br/>(0 - (-1)) · (2 - 0) = 2"] --> S["Tổng = 2 + 4 + 2 = 8"]
    B1["i = 1, 'B'<br/>p = -1, q = 3<br/>2 · 2 = 4"] --> S
    A2["i = 2, 'A'<br/>p = 0, q = 3<br/>2 · 1 = 2"] --> S
```

Kiểm tra lại bằng tay: các chuỗi con `A, B, A, AB, BA, ABA` có lần lượt `1, 1, 1, 2, 2, 1` chữ duy nhất, tổng 8.

### Các bước giải

1. Với mỗi chữ cái giữ `prev2` và `prev1`: hai vị trí gần nhất đã gặp, ban đầu đều `-1`.
2. Duyệt `i` từ trái sang phải với chữ `c = s[i]`. Nếu `prev1[c] ≠ -1`, cộng `(prev1[c] - prev2[c]) · (i - prev1[c])` vào kết quả.
3. Dịch: `prev2[c] = prev1[c]`, `prev1[c] = i`.
4. Hết chuỗi, với mỗi chữ đã gặp, chốt lần xuất hiện cuối bằng "lần sau" là `n`: cộng `(prev1[c] - prev2[c]) · (n - prev1[c])`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt cộng 26 bước chốt cuối.
- **Bộ nhớ:** O(1), hai mảng 26 phần tử.

### Sau bài này bạn nên biết

- Khi đề bảo "tính tổng một đại lượng trên mọi chuỗi con / mảng con", hãy thử **đảo tổng**: mỗi phần tử đóng góp vào bao nhiêu đoạn?
- Số đoạn chứa `i` và nằm giữa hai "rào chắn" `p`, `q` là `(i - p) · (q - i)`. Đây là công thức nền của cả họ bài đóng góp.
- Dùng rào chắn ảo `-1` và `n` để khỏi viết riêng trường hợp biên.
- Kết quả có thể lớn; trong C# nên cộng bằng `long` rồi mới ép kiểu.

### Bài nâng cao gợi ý

- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907): cùng công thức `(i - p) · (q - i)`, nhưng rào chắn tìm bằng ngăn xếp đơn điệu.
- [2262. Total Appeal of A String](#p2262): đếm chữ **khác nhau** thay vì chữ duy nhất, chỉ cần một rào chắn phía trước.
- [2104. Sum of Subarray Ranges](07-ngan-xep.md#p2104): đóng góp của mỗi phần tử khi làm max và khi làm min.

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Dynamic Programming, Hash Table, String)
- [140. Word Break II](#p0140) (Dynamic Programming, Hash Table, String)
- [691. Stickers to Spell Word](#p0691) (Dynamic Programming, Hash Table, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Dynamic Programming, Hash Table, String)
- [1048. Longest String Chain](#p1048) (Dynamic Programming, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Dynamic Programming, Hash Table, String)

---

## <a id="p0837"></a>837. New 21 Game

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Sliding Window, Probability and Statistics · [Đề bài trên LeetCode](https://leetcode.com/problems/new-21-game/) · [Lời giải 4 ngôn ngữ](../../medium/0837-new-21-game/)

### Bài toán hỏi gì

Người chơi bắt đầu với 0 điểm và liên tục rút một số nguyên ngẫu nhiên đều từ `1` đến `maxPts` cộng vào điểm, chừng nào điểm còn **nhỏ hơn** `k`; đạt `k` trở lên thì dừng. Tính xác suất điểm cuối cùng **không vượt quá** `n`.

### Cách nghĩ

- **Ngây thơ:** đệ quy trên mọi dãy lần rút, số dãy tăng theo hàm mũ. Ghi nhớ theo điểm hiện tại (`f(s)` = xác suất thắng khi đang có `s` điểm) đưa về O(k · maxPts), vẫn có thể tới 10⁸.
- **Đặt trạng thái theo hướng xuôi:** gọi `dp[i]` là xác suất điểm **từng bằng đúng** `i` trong quá trình chơi. Điểm `i` chỉ đến được từ một điểm `j` với `i - maxPts ≤ j ≤ i - 1`, và chỉ khi người chơi **còn rút** ở `j`, tức `j < k`. Mỗi `j` như vậy chuyển `1/maxPts` xác suất của nó sang `i`.
- Do đó `dp[i] = (tổng dp[j] với j trong cửa sổ hợp lệ) / maxPts`. Tính thẳng mỗi tổng tốn `maxPts` phép cộng.
- **Câu hỏi then chốt:** cửa sổ của `i + 1` khác cửa sổ của `i` thế nào? Thêm đúng `dp[i]` (nếu `i < k`) và bớt đúng `dp[i - maxPts]` (nếu nó từng nằm trong cửa sổ). Đó là **cửa sổ trượt** trên tổng, đưa mỗi bước về O(1).
- Đáp án là tổng `dp[i]` với các điểm dừng `k ≤ i ≤ n`. Mỗi điểm dừng chỉ đạt được một lần trong một ván, nên cộng các xác suất này là hợp lệ.
- **Lối tắt:** điểm cuối lớn nhất là `k - 1 + maxPts`. Nếu `n` không nhỏ hơn số này (hoặc `k = 0`, không rút lần nào) thì đáp án là 1.

### Kiến thức cần có trước

- Xác suất của các sự kiện rời nhau cộng lại được.
- Quy hoạch động một chiều kiểu [70. Climbing Stairs](#p0070) (đến bậc `i` từ vài bậc trước).
- Cửa sổ trượt trên tổng, như ở [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209).

### Ý tưởng và sơ đồ

Nguồn xác suất của `dp[i]`:

```mermaid
flowchart LR
    J1["dp[i - maxPts]"] -- "1/maxPts" --> I["dp[i]"]
    J2["..."] -- "1/maxPts" --> I
    J3["dp[i - 1]"] -- "1/maxPts" --> I
    N["chỉ các j < k<br/>mới còn rút"] -.-> J2
```

Truy vết `n = 6`, `k = 1`, `maxPts = 10`: chỉ rút một lần, mỗi điểm 1..10 có xác suất 0,1.

```mermaid
flowchart TD
    D0["dp[0] = 1, window = 1"] --> D1["i = 1: dp = 0,1<br/>i ≥ k nên result = 0,1"]
    D1 --> D2["i = 2..6: mỗi dp = 0,1<br/>window không đổi (không ai rút tiếp)"]
    D2 --> R(["result = 0,6"])
```

Logic cập nhật mỗi bước:

```mermaid
flowchart TD
    S["dp[i] = window / maxPts"] --> Q{"i < k?"}
    Q -- "Có" --> W["window += dp[i]"]
    Q -- "Không" --> R["result += dp[i]"]
    W --> O{"0 ≤ i - maxPts < k?"}
    R --> O
    O -- "Có" --> M["window -= dp[i - maxPts]"]
    O -- "Không" --> NX["sang i + 1"]
    M --> NX
```

### Các bước giải

1. Nếu `k == 0` hoặc `n ≥ k - 1 + maxPts`, trả về 1.
2. `dp[0] = 1`, `window = 1`, `result = 0`.
3. Với `i = 1..n`: `dp[i] = window / maxPts`; nếu `i < k` cộng vào `window`, ngược lại cộng vào `result`.
4. Nếu `0 ≤ i - maxPts < k`, trừ `dp[i - maxPts]` khỏi `window`.
5. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho mảng `dp` (có thể giảm còn O(maxPts) bằng mảng vòng).

### Sau bài này bạn nên biết

- DP xác suất: chọn trạng thái "xác suất đi qua `i`" giúp viết chuyển trạng thái dạng tổng.
- Khi công thức là tổng trên một **khoảng liên tiếp** của các trạng thái trước, hãy nghĩ ngay tới cửa sổ trượt hoặc tổng tiền tố.
- Cẩn thận điều kiện vào/ra cửa sổ: chỉ những trạng thái còn "hoạt động" (`j < k`) mới được cộng, và chỉ chúng mới được trừ ra.
- Xử lý trường hợp chắc chắn (`k = 0`, `n` đủ lớn) trước để tránh chia nhỏ vô ích và lỗi biên.

### Bài nâng cao gợi ý

- [688. Knight Probability in Chessboard](#p0688): DP xác suất theo số bước trên lưới.
- [808. Soup Servings](#p0808): DP xác suất hai chiều, kèm lối tắt khi đầu vào lớn.
- [1155. Number of Dice Rolls With Target Sum](#p1155): cùng dạng "tổng cửa sổ" nhưng đếm số cách.
- [70. Climbing Stairs](#p0070): bài gốc của DP "đến từ vài bước trước".

### Bài liên quan (cùng tag)

- [808. Soup Servings](#p0808) (Dynamic Programming, Math, Probability and Statistics)
- [1227. Airplane Seat Assignment Probability](05-toan-va-bit.md#p1227) (Dynamic Programming, Math, Probability and Statistics)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](05-toan-va-bit.md#p1467) (Dynamic Programming, Math, Probability and Statistics)
- [2110. Number of Smooth Descent Periods of a Stock](01-mang-va-bang-bam.md#p2110) (Dynamic Programming, Math, Sliding Window)
- [62. Unique Paths](#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](#p0070) (Dynamic Programming, Math)

---

## <a id="p0873"></a>873. Length of Longest Fibonacci Subsequence

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/0873-length-of-longest-fibonacci-subsequence/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương tăng ngặt. Tìm dãy con (giữ thứ tự, không cần liên tiếp) dài nhất mà mỗi phần tử từ vị trí thứ ba trở đi bằng tổng hai phần tử đứng ngay trước nó trong dãy con. Trả về độ dài, hoặc 0 nếu không có dãy nào dài từ 3 trở lên.

### Cách nghĩ

- **Ngây thơ:** chọn hai phần tử đầu `(a, b)` rồi cứ tìm `a + b` trong mảng (dùng tập hợp), kéo dài dãy càng xa càng tốt. Có O(n²) cặp, mỗi cặp kéo dài tối đa khoảng O(log M) bước (dãy Fibonacci tăng theo cấp số nhân), nên cách này thực ra chạy được. Nhưng nó không dạy được mẫu tư duy tổng quát.
- **Câu hỏi then chốt:** *trạng thái tối thiểu nào xác định một dãy Fibonacci?* Chỉ cần **hai phần tử cuối**. Nếu dãy kết thúc bằng `x, y` thì phần tử trước `x` bắt buộc là `y - x`.
- So với bài dãy con tăng dài nhất (trạng thái là một phần tử cuối), ở đây trạng thái là **cặp** `(j, k)`: `dp[j][k]` = độ dài dãy dài nhất kết thúc bằng `arr[j], arr[k]`.
- Chuyển trạng thái: tìm `i` với `arr[i] = arr[k] - arr[j]` và `i < j`. Bảng băm giá trị → chỉ số cho ta `i` trong O(1). Vì mảng tăng ngặt, điều kiện `i < j` tương đương `arr[k] - arr[j] < arr[j]`.

### Kiến thức cần có trước

- Quy hoạch động trên dãy con, ví dụ [300. Longest Increasing Subsequence](#p0300).
- Bảng băm để tra giá trị → chỉ số, như [1. Two Sum](01-mang-va-bang-bam.md#p0001).

### Ý tưởng và sơ đồ

Công thức: `dp[j][k] = dp[i][j] + 1` nếu tồn tại `i`, ngược lại `dp[j][k] = 2`.

Ví dụ `arr = [1, 2, 3, 4, 5, 6, 7, 8]`, chuỗi chuyển trạng thái dẫn tới dãy `1, 2, 3, 5, 8`:

```mermaid
flowchart LR
    A["cặp (1, 2)<br/>độ dài 2"] -- "3 - 2 = 1 có" --> B["cặp (2, 3)<br/>độ dài 3"]
    B -- "5 - 3 = 2 có" --> C["cặp (3, 5)<br/>độ dài 4"]
    C -- "8 - 5 = 3 có" --> D["cặp (5, 8)<br/>độ dài 5"]
```

Quyết định tại mỗi cặp `(j, k)`:

```mermaid
flowchart TD
    P["Cặp (j, k), j < k"] --> X["prev = arr[k] - arr[j]"]
    X --> Q{"prev < arr[j] và<br/>prev có trong mảng tại i?"}
    Q -- "Có" --> Y["dp[j][k] = dp[i][j] + 1<br/>cập nhật best"]
    Q -- "Không" --> Z["dp[j][k] = 2"]
```

Điều kiện `prev < arr[j]` không chỉ đảm bảo `i < j` mà còn loại trường hợp `prev = arr[j]` (một phần tử dùng hai lần).

### Các bước giải

1. Lập bảng băm `index[giá trị] = chỉ số`.
2. Khởi tạo `dp` toàn 2, `best = 0`.
3. Với mỗi `k`, mỗi `j < k`: tính `prev`; nếu hợp lệ thì `dp[j][k] = dp[index[prev]][j] + 1`, cập nhật `best`.
4. Trả về `best` (bằng 0 nếu không có dãy dài từ 3).

### Độ phức tạp

- **Thời gian:** O(n²) cặp, mỗi cặp O(1).
- **Bộ nhớ:** O(n²) cho bảng `dp`.

### Sau bài này bạn nên biết

- Khi một phần tử cuối không đủ để mô tả "dãy đang xây", hãy dùng **hai phần tử cuối** làm trạng thái.
- Bảng băm biến bước "tìm phần tử trước" từ O(n) xuống O(1).
- Chỉ cập nhật đáp án khi độ dài đạt 3; nếu không đáp án là 0 chứ không phải 2.

### Bài nâng cao gợi ý

- [1027. Longest Arithmetic Subsequence](#p1027): trạng thái là (phần tử cuối, công sai), cùng tinh thần "trạng thái là cặp".
- [446. Arithmetic Slices II - Subsequence](#p0446): đếm mọi dãy con cấp số cộng, DP với bảng băm theo công sai.
- [300. Longest Increasing Subsequence](#p0300): bài DP dãy con nền tảng với trạng thái một phần tử.
- [509. Fibonacci Number](05-toan-va-bit.md#p0509): ôn lại định nghĩa dãy Fibonacci.

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Array, Dynamic Programming, Hash Table)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, Hash Table)
- [691. Stickers to Spell Word](#p0691) (Array, Dynamic Programming, Hash Table)
- [740. Delete and Earn](#p0740) (Array, Dynamic Programming, Hash Table)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Hash Table)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Dynamic Programming, Hash Table)

---

## <a id="p0877"></a>877. Stone Game

**Độ khó:** Trung bình · **Tag:** Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/stone-game/) · [Lời giải 4 ngôn ngữ](../../medium/0877-stone-game/)

### Bài toán hỏi gì

Có một hàng các đống đá (số đống chẵn, tổng số đá lẻ). Hai người lần lượt lấy nguyên một đống ở **đầu trái hoặc đầu phải** của hàng. Cả hai chơi tối ưu. Hỏi người đi trước có chắc chắn thắng (được nhiều đá hơn) không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chơi bằng đệ quy minimax: mỗi lượt có 2 lựa chọn, n lượt, tức 2^n nhánh. Quá chậm khi n = 500.
- **Quan sát 1, trạng thái:** sau bất kỳ chuỗi nước đi nào, phần còn lại luôn là một **đoạn liên tiếp** `piles[i..j]`. Chỉ có O(n²) đoạn, nên đệ quy có ghi nhớ hay quy hoạch động theo đoạn là đủ.
- **Quan sát 2, đại lượng cần lưu:** thay vì lưu điểm của từng người, lưu **hiệu số** `diff(i, j)` = số đá người sắp đi giành được nhiều hơn đối thủ trên đoạn đó. Bài toán đối xứng: sau khi ta lấy một đống, đối thủ trở thành "người sắp đi" trên đoạn còn lại, nên
  `diff(i, j) = max(piles[i] - diff(i+1, j), piles[j] - diff(i, j-1))`.
- **Quan sát 3, toán học:** tô màu các đống xen kẽ đỏ/xanh. Người đi trước luôn có thể lấy toàn bộ đống cùng một màu (lấy đầu đỏ, đối thủ buộc phải để lộ một đầu đỏ mới). Tổng hai màu khác nhau vì tổng chung lẻ, nên người đi trước chọn màu lớn hơn và **luôn thắng**. Đáp án luôn là `true`! Ta vẫn cài quy hoạch động vì đó là kỹ thuật dùng được cho mọi biến thể không có mẹo chẵn lẻ này.

### Kiến thức cần có trước

- Quy hoạch động theo đoạn (interval DP).
- Tư duy minimax / trò chơi tổng bằng không: lợi của người này là thiệt của người kia.

### Ý tưởng và sơ đồ

Đoạn dài `L` chỉ phụ thuộc vào hai đoạn dài `L - 1` nằm bên trong nó:

```mermaid
flowchart TD
    P["diff(i, j)"] -- "lấy piles[i]" --> A["piles[i] - diff(i+1, j)"]
    P -- "lấy piles[j]" --> B["piles[j] - diff(i, j-1)"]
    A --> M(["diff(i, j) = max của hai giá trị"])
    B --> M
```

Ví dụ `piles = [5, 3, 4, 5]`, tính theo độ dài đoạn tăng dần:

```mermaid
flowchart LR
    L1["L = 1<br/>diff = [5, 3, 4, 5]"] --> L2["L = 2<br/>[5,3]: 2, [3,4]: 1, [4,5]: 1"]
    L2 --> L3["L = 3<br/>[5,3,4]: 4, [3,4,5]: 4"]
    L3 --> L4["L = 4<br/>max(5 - 4, 5 - 4) = 1 > 0"]
    L4 --> R(["true"])
```

Vì mỗi độ dài chỉ cần độ dài ngay trước, một mảng một chiều `diff` đủ: khi tính `diff[i]` cho độ dài mới, `diff[i+1]` và `diff[i]` cũ chính là hai đoạn con cần dùng.

### Các bước giải

1. `diff = bản sao của piles` (các đoạn dài 1).
2. Với `length` từ 2 tới n, với mỗi `i` (đặt `j = i + length - 1`): `diff[i] = max(piles[i] - diff[i+1], piles[j] - diff[i])`.
3. Trả về `diff[0] > 0`.

### Độ phức tạp

- **Thời gian:** O(n²) đoạn.
- **Bộ nhớ:** O(n) nhờ mảng một chiều.

### Sau bài này bạn nên biết

- Trò chơi hai người lấy ở hai đầu: trạng thái là đoạn `[i, j]`, đại lượng là **hiệu số** của người sắp đi; khi đổi lượt thì đổi dấu.
- Quy hoạch động theo đoạn tính theo **độ dài tăng dần**.
- Luôn tìm xem có lập luận toán học rút gọn không (ở đây: chiến lược tô màu), nhưng hiểu lời giải tổng quát để xử lý biến thể.

### Bài nâng cao gợi ý

- [486. Predict the Winner](#p0486): cùng trò chơi nhưng không có ràng buộc chẵn/lẻ, bắt buộc phải dùng quy hoạch động.
- [1140. Stone Game II](#p1140): số đống được lấy thay đổi theo lượt, trạng thái thêm tham số M.
- [1406. Stone Game III](#p1406): lấy 1 đến 3 đống từ đầu hàng, DP hiệu số trên hậu tố.
- [1690. Stone Game VII](#p1690): lấy ở hai đầu nhưng điểm là tổng phần còn lại, cùng khung interval DP.

### Bài liên quan (cùng tag)

- [486. Predict the Winner](#p0486) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1140. Stone Game II](#p1140) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1406. Stone Game III](#p1406) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1690. Stone Game VII](#p1690) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1872. Stone Game VIII](#p1872) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)

---

## <a id="p0879"></a>879. Profitable Schemes

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/profitable-schemes/) · [Lời giải 4 ngôn ngữ](../../hard/0879-profitable-schemes/)

### Bài toán hỏi gì

Một nhóm có `n` thành viên và một danh sách các "phi vụ", mỗi phi vụ cần một số người và mang lại một khoản lợi nhuận; mỗi người chỉ tham gia tối đa một phi vụ. Đếm số tập con phi vụ dùng tổng cộng không quá `n` người và có tổng lợi nhuận ít nhất `minProfit`, lấy dư cho 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** duyệt mọi tập con phi vụ: 2^100 khả năng. Không thể.
- **Nhận dạng:** mỗi phi vụ "chọn hoặc không chọn", có một tài nguyên bị giới hạn (số người): đây là **cái túi 0/1**, nhưng là bài **đếm** chứ không phải tối ưu, và có **hai chiều**: số người (giới hạn trên) và lợi nhuận (giới hạn dưới).
- **Khó khăn:** lợi nhuận tổng có thể lên tới 100 · 100 = 10^4, chiều này có vẻ lớn. Câu hỏi then chốt: *sau khi đã đạt `minProfit`, lợi nhuận thêm có quan trọng không?* Không! Mọi tập đã đạt ngưỡng đều được đếm như nhau. Vậy ta **chặn trên** lợi nhuận tại `minProfit`: mọi trạng thái "đã đủ lời" gộp vào một cột.
- Trạng thái: `dp[m][p]` = số tập con dùng **đúng** `m` người và có lợi nhuận đã chặn bằng `p`. Bảng chỉ có `(n + 1) × (minProfit + 1)` ô.
- Như mọi bài cái túi 0/1 dùng bảng chung, ta duyệt `m` **giảm dần** để mỗi phi vụ chỉ được dùng một lần trong một vòng.

### Kiến thức cần có trước

- Cái túi 0/1 và cách tối ưu bộ nhớ bằng duyệt ngược, ví dụ [416. Partition Equal Subset Sum](#p0416).
- Đếm theo modulo: cộng rồi lấy dư ngay để tránh tràn.

### Ý tưởng và sơ đồ

Chuyển trạng thái khi thêm phi vụ `(g người, lời gain)`:

```mermaid
flowchart LR
    A["dp[m - g][p]<br/>(chưa có phi vụ này)"] -- "thêm phi vụ" --> B["dp[m][min(minProfit, p + gain)]"]
```

Ví dụ `n = 5`, `minProfit = 3`, phi vụ A `(2 người, lời 2)`, B `(2 người, lời 3)`:

```mermaid
flowchart TD
    S["Ban đầu: dp[0][0] = 1 (tập rỗng)"] --> A["Thêm A: dp[2][2] = 1"]
    A --> B["Thêm B:<br/>từ dp[0][0]: dp[2][3] += 1 (chỉ B)<br/>từ dp[2][2]: dp[4][3] += 1 (A và B)"]
    B --> R(["Tổng cột p = 3: dp[2][3] + dp[4][3] = 2"])
```

Tập `{A}` chỉ có lời 2 < 3 nên nằm ở cột 2 và không được tính. Duyệt `m` giảm dần đảm bảo khi cập nhật `dp[4][...]` ta đọc `dp[2][...]` của **vòng trước** (chưa có B), nên B không bị dùng hai lần.

### Các bước giải

1. Tạo bảng `dp` kích thước `(n + 1) × (minProfit + 1)`, `dp[0][0] = 1`.
2. Với mỗi phi vụ `(g, gain)`: với `m` từ `n` giảm tới `g`, với mỗi `p`: cộng `dp[m - g][p]` vào `dp[m][min(minProfit, p + gain)]` (lấy dư).
3. Trả về tổng `dp[m][minProfit]` với mọi `m` từ 0 tới `n` (lấy dư).

### Độ phức tạp

- **Thời gian:** O(k · n · minProfit) với k phi vụ, tối đa khoảng 10^6.
- **Bộ nhớ:** O(n · minProfit).

### Sau bài này bạn nên biết

- **Chặn trạng thái** ("đủ rồi thì như nhau") biến một chiều lớn thành một chiều nhỏ; mẹo này xuất hiện ở nhiều bài DP có ràng buộc "ít nhất".
- Cái túi 0/1 với bảng dùng chung phải duyệt dung lượng giảm dần.
- Đếm `m` "đúng bằng" rồi cộng lại ở cuối, hoặc định nghĩa "tối đa m" ngay từ đầu: hai cách đều đúng, chỉ cần nhất quán.
- Tràn số khi cộng hai giá trị gần 10^9 + 7 trong `int` (C#): cộng bằng `long` rồi mới lấy dư.

### Bài nâng cao gợi ý

- [474. Ones and Zeroes](#p0474): cái túi 0/1 hai chiều (số 0 và số 1), bản tối ưu.
- [494. Target Sum](#p0494): đếm số cách gán dấu, đưa về cái túi đếm.
- [416. Partition Equal Subset Sum](#p0416): cái túi 0/1 cơ bản với duyệt ngược.
- [518. Coin Change II](#p0518): bài đếm với cái túi không giới hạn, so sánh hướng duyệt.

### Bài liên quan (cùng tag)

- [416. Partition Equal Subset Sum](#p0416) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [474. Ones and Zeroes](#p0474) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [494. Target Sum](#p0494) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [956. Tallest Billboard](#p0956) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [1049. Last Stone Weight II](#p1049) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [322. Coin Change](#p0322) (Array, Dynamic Programming, Knapsack Problem)

---

## <a id="p0887"></a>887. Super Egg Drop

**Độ khó:** Khó · **Tag:** Math, Binary Search, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/super-egg-drop/) · [Lời giải 4 ngôn ngữ](../../hard/0887-super-egg-drop/)

### Bài toán hỏi gì

Có `k` quả trứng giống nhau và một tòa nhà `n` tầng. Tồn tại một tầng ngưỡng chưa biết: thả từ tầng cao hơn thì trứng vỡ, từ ngưỡng trở xuống thì không. Tìm **số lần thả ít nhất** để chắc chắn xác định được ngưỡng trong trường hợp xấu nhất.

### Cách nghĩ

- **Quy hoạch động trực tiếp:** gọi `dp[e][f]` là số lần thả tối thiểu với `e` trứng và `f` tầng. Thả ở tầng `x`: vỡ thì còn `dp[e-1][x-1]`, không vỡ thì còn `dp[e][f-x]`; lấy max (xấu nhất) rồi min theo `x`. Tốn O(k · n²), quá chậm với `n = 10^4`. Có thể tăng tốc bằng tìm kiếm nhị phân trên `x`, nhưng vẫn rườm rà.
- **Câu hỏi then chốt: đảo ngược câu hỏi.** Thay vì "với `n` tầng cần bao nhiêu lần thả", hãy hỏi: *với `m` lần thả và `j` quả trứng, ta xử lý trọn vẹn được tối đa bao nhiêu tầng?* Gọi là `f(m, j)`.
- Lần thả đầu tiên ở một tầng nào đó:
  - vỡ: còn `m - 1` lượt, `j - 1` trứng, lo phần **bên dưới**: tối đa `f(m-1, j-1)` tầng;
  - không vỡ: còn `m - 1` lượt, `j` trứng, lo phần **bên trên**: tối đa `f(m-1, j)` tầng;
  - cộng thêm chính tầng vừa thả.
- Vậy `f(m, j) = f(m-1, j-1) + f(m-1, j) + 1`. Không còn phép min/max nào! Đáp án là `m` nhỏ nhất với `f(m, k) ≥ n`.
- `f` tăng rất nhanh (với nhiều trứng nó gần như gấp đôi mỗi lượt), nên số vòng lặp `m` nhỏ.

### Kiến thức cần có trước

- Quy hoạch động hai chiều và kỹ thuật nén về một mảng ([70. Climbing Stairs](#p0070), [62. Unique Paths](#p0062)).
- Tư duy "trường hợp xấu nhất" (minimax), như trong [375. Guess Number Higher or Lower II](#p0375).

### Ý tưởng và sơ đồ

Quan hệ truy hồi của phiên bản đảo ngược:

```mermaid
flowchart TD
    A["f(m, j): m lượt, j trứng"] --> B["Thả ở một tầng"]
    B -- "Vỡ" --> C["Phía dưới: f(m-1, j-1) tầng"]
    B -- "Không vỡ" --> D["Phía trên: f(m-1, j) tầng"]
    C --> S["f(m, j) = f(m-1, j-1) + 1 + f(m-1, j)"]
    D --> S
```

Bảng `f` với `k = 2`, tìm `m` nhỏ nhất để phủ `n = 6` tầng:

```mermaid
flowchart LR
    M1["m = 1<br/>f(1)=1, f(2)=1"] --> M2["m = 2<br/>f(1)=2, f(2)=3"] --> M3["m = 3<br/>f(1)=3, f(2)=6 ≥ 6"] --> R(["Đáp án 3"])
```

Khi nén về mảng một chiều `cover[j]`, cập nhật `j` từ **lớn xuống nhỏ** để `cover[j-1]` vẫn là giá trị của lượt trước.

### Các bước giải

1. Mảng `cover[0..k]` toàn 0, `moves = 0`.
2. Khi `cover[k] < n`: tăng `moves`, rồi với `j` từ `k` về `1` gán `cover[j] = cover[j-1] + cover[j] + 1`.
3. Trả về `moves`.

### Độ phức tạp

- **Thời gian:** O(k · m) với `m` là đáp án; `m ≤ n`, và khoảng `log n` khi `k` lớn.
- **Bộ nhớ:** O(k).

### Sau bài này bạn nên biết

- Khi DP "tối thiểu tài nguyên để đạt mục tiêu" bị kẹt bởi min/max lồng nhau, thử **đảo vai trò**: "với tài nguyên này đạt được tối đa bao nhiêu?". Hàm đảo thường đơn điệu và có công thức cộng gọn.
- Một quả trứng buộc phải dò tuyến tính; hai quả cho phép bước nhảy giảm dần, cỡ `√(2n)` lần thả.
- Khi nén mảng DP, chiều cập nhật (tăng hay giảm) quyết định đúng sai.

### Bài nâng cao gợi ý

- [1884. Egg Drop With 2 Eggs and N Floors](05-toan-va-bit.md#p1884): trường hợp riêng `k = 2`, nên làm trước để có trực giác.
- [375. Guess Number Higher or Lower II](#p0375): minimax DP trên khoảng, cùng tư duy "xấu nhất".
- [312. Burst Balloons](#p0312): DP khoảng với lựa chọn "điểm chia" như tầng thả trứng.

### Bài liên quan (cùng tag)

- [902. Numbers At Most N Given Digit Set](05-toan-va-bit.md#p0902) (Binary Search, Dynamic Programming, Math)
- [62. Unique Paths](#p0062) (Dynamic Programming, Math)
- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) (Binary Search, Math)
- [70. Climbing Stairs](#p0070) (Dynamic Programming, Math)
- [96. Unique Binary Search Trees](#p0096) (Dynamic Programming, Math)
- [233. Number of Digit One](05-toan-va-bit.md#p0233) (Dynamic Programming, Math)

---

## <a id="p0903"></a>903. Valid Permutations for DI Sequence

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-permutations-for-di-sequence/) · [Lời giải 4 ngôn ngữ](../../hard/0903-valid-permutations-for-di-sequence/)

### Bài toán hỏi gì

Một chuỗi gồm các ký tự `'D'` (số kế tiếp nhỏ hơn) và `'I'` (số kế tiếp lớn hơn), độ dài `n`, mô tả "hình dáng lên xuống" của một hoán vị các số `0..n`. Đếm số hoán vị có đúng hình dáng đó, lấy dư cho 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị của `n + 1` số rồi kiểm tra: (n+1)! hoán vị, vô vọng khi `n` tới 200.
- **Thử DP theo giá trị:** "đã dùng những số nào, số cuối là gì" cần lưu cả tập số đã dùng, bùng nổ 2^n trạng thái.
- **Quan sát then chốt:** điều kiện `'D'`/`'I'` chỉ quan tâm đến **thứ tự tương đối** giữa các số, không quan tâm giá trị cụ thể. Nếu đã đặt `i + 1` số đầu, ta có thể "nén" chúng về một hoán vị của `0..i` mà không mất thông tin. Khi đó trạng thái chỉ cần một con số: **hạng `j` của số cuối cùng** trong các số đã đặt (0 là nhỏ nhất).
- **Chuyển trạng thái:** thêm một số mới có hạng `j` trong `i + 1` số. Những số cũ có hạng `≥ j` bị đẩy lên một bậc, thứ tự giữa chúng không đổi. Vậy:
  - sau `'I'`: số cuối cũ phải nhỏ hơn số mới, tức hạng cũ `< j`: `new[j] = dp[0] + ... + dp[j−1]`;
  - sau `'D'`: số cuối cũ lớn hơn số mới, tức hạng cũ `≥ j` (trước khi bị đẩy): `new[j] = dp[j] + ... + dp[i−1]`.
- Cả hai đều là **tổng một đoạn** của hàng trước, nên dùng **tổng tiền tố** để tính mỗi ô trong O(1). Tổng thời gian từ O(n³) xuống O(n²).

### Kiến thức cần có trước

- Quy hoạch động theo hàng, chỉ giữ hàng trước.
- Tổng tiền tố để tính tổng đoạn trong O(1).
- Phép toán modulo với số âm (cộng thêm MOD trước khi lấy dư).
- Bài làm quen với chuỗi D/I: [942. DI String Match](02-hai-con-tro.md#p0942) (dựng một hoán vị bất kỳ).

### Ý tưởng và sơ đồ

Với `s = "DID"`: mỗi hàng là `dp[j]` sau khi đặt thêm một số.

```mermaid
flowchart TD
    R0["Hàng 0: [1]<br/>một số, hạng 0"] -- "D: tổng hạng cũ ≥ j" --> R1["Hàng 1: [1, 0]"]
    R1 -- "I: tổng hạng cũ nhỏ hơn j" --> R2["Hàng 2: [0, 1, 1]"]
    R2 -- "D: tổng hạng cũ ≥ j" --> R3["Hàng 3: [2, 2, 1, 0]"]
    R3 --> A(["Tổng = 5"])
```

Vì sao "hạng" đủ để mô tả trạng thái: hai tiền tố `[2, 0]` và `[7, 3]` có cùng hình dáng, cùng hạng của số cuối (hạng 0), nên mọi cách đi tiếp của chúng giống hệt nhau.

```mermaid
flowchart LR
    P["dp hàng i−1"] --> S["prefix[j] = dp[0] + ... + dp[j−1]"]
    S --> I{"Ký tự s[i−1]?"}
    I -- "I" --> NI["new[j] = prefix[j]"]
    I -- "D" --> ND["new[j] = prefix[i] − prefix[j]"]
```

### Các bước giải

1. `dp = [1]` (một số, hạng 0).
2. Với `i = 1..n`: tính tổng tiền tố của `dp`; với `j = 0..i`, đặt `new[j]` theo công thức của `s[i−1]`; gán `dp = new`.
3. Trả về tổng hàng cuối, lấy dư 10^9 + 7.

### Độ phức tạp

- **Thời gian:** O(n²): `n` hàng, mỗi hàng O(n) nhờ tổng tiền tố.
- **Bộ nhớ:** O(n) cho hàng hiện tại và mảng tiền tố.

### Sau bài này bạn nên biết

- **Nén về thứ tự tương đối (rank compression):** khi điều kiện chỉ so sánh lớn/nhỏ, hãy thay giá trị bằng hạng. Đây là chìa khóa của nhiều bài đếm hoán vị.
- **Tổng tiền tố tối ưu DP:** khi công thức chuyển là tổng một đoạn liên tiếp của hàng trước, giảm được một bậc độ phức tạp.
- Cẩn thận phép trừ dưới modulo: `(a − b) % MOD` có thể âm trong JS/C#, phải cộng MOD.
- Kiểm tra với các chuỗi toàn `'I'` hoặc toàn `'D'`: chỉ có đúng một hoán vị.

### Bài nâng cao gợi ý

- [629. K Inverse Pairs Array](#p0629): đếm hoán vị có đúng `k` cặp nghịch thế, cũng là DP chèn phần tử + tổng tiền tố.
- [60. Permutation Sequence](05-toan-va-bit.md#p0060): tìm hoán vị thứ `k` theo thứ tự từ điển, luyện tư duy đếm hoán vị.
- [942. DI String Match](02-hai-con-tro.md#p0942): bản dễ, chỉ cần dựng một hoán vị hợp lệ bằng tham lam.

### Bài liên quan (cùng tag)

- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Dynamic Programming, Prefix Sum, String)
- [1871. Jump Game VII](#p1871) (Dynamic Programming, Prefix Sum, String)
- [1977. Number of Ways to Separate Numbers](04-xu-ly-chuoi.md#p1977) (Dynamic Programming, Prefix Sum, String)
- [2209. Minimum White Tiles After Covering With Carpets](#p2209) (Dynamic Programming, Prefix Sum, String)
- [2222. Number of Ways to Select Buildings](#p2222) (Dynamic Programming, Prefix Sum, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)

---

## <a id="p0913"></a>913. Cat and Mouse

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming, Graph Theory, Topological Sort, Memoization, Minimax, Game Theory, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/cat-and-mouse/) · [Lời giải 4 ngôn ngữ](../../hard/0913-cat-and-mouse/)

### Bài toán hỏi gì

Trên một đồ thị vô hướng, chuột bắt đầu ở đỉnh 1, mèo ở đỉnh 2, đỉnh 0 là cái hang. Hai bên luân phiên di chuyển dọc theo cạnh, chuột đi trước, và mỗi lượt **bắt buộc** phải đi. Chuột thắng nếu vào được hang; mèo thắng nếu đứng cùng đỉnh với chuột (mèo không được vào hang); nếu thế cờ lặp lại mãi thì hòa. Cả hai chơi tối ưu, trả về 1 (chuột thắng), 2 (mèo thắng) hoặc 0 (hòa).

### Cách nghĩ

- **Trạng thái của trò chơi:** `(vị trí chuột, vị trí mèo, lượt của ai)`. Có O(n²) trạng thái mỗi lượt.
- **Cách tự nhiên: minimax + ghi nhớ (DFS).** "Chuột thắng nếu có một nước dẫn tới trạng thái chuột thắng; mèo thắng nếu mọi nước của chuột dẫn tới mèo thắng..." Vấn đề: đồ thị trạng thái **có chu trình** (hai bên có thể đi qua đi lại). Khi DFS quay lại một trạng thái đang nằm trên ngăn xếp, nó chưa có giá trị, và gán tạm "hòa" sẽ cho kết quả sai. Nhiều lời giải giới hạn số nước (ví dụ 2n) để chặn đệ quy, nhưng lập luận đó rất mong manh.
- **Câu hỏi then chốt:** *ta biết chắc kết quả của trạng thái nào?* Chuột ở hang (chuột thắng), mèo đứng trên chuột (mèo thắng). Vậy hãy **suy ngược** từ những trạng thái đã biết, giống như sắp xếp tô pô ngược trên đồ thị trò chơi (phân tích lùi, retrograde analysis):
  - Nếu một trạng thái con là **thắng cho người đi ở trạng thái cha**, thì cha thắng cho người đó: họ chỉ cần chọn nước này.
  - Nếu không, nước đó là nước thua của người đi ở cha. Giữ `degree[cha]` = số nước chưa biết là thua; giảm 1. Khi về 0, **mọi** nước đều thua, cha thua.
- Trạng thái không bao giờ được tô màu là **hòa**: không bên nào ép được chiến thắng. Đây chính là định nghĩa đúng của hòa trong trò chơi có chu trình.
- **Chi tiết dễ sai:** mèo không được vào hang, nên bậc của trạng thái "mèo đi" phải trừ đi cạnh tới đỉnh 0, và khi duyệt cha của trạng thái "chuột đi" thì bỏ qua mèo đến từ đỉnh 0.

### Kiến thức cần có trước

- Trò chơi đối kháng, minimax, khái niệm thế thắng/thế thua ([877. Stone Game](#p0877), [486. Predict the Winner](#p0486)).
- BFS và sắp xếp tô pô kiểu Kahn: giảm bậc vào, đưa vào hàng đợi khi bậc về 0 ([207. Course Schedule](14-do-thi-bfs-dfs.md#p0207)).
- Mô hình hóa trạng thái gồm nhiều thành phần.

### Ý tưởng và sơ đồ

Ba loại trạng thái được biết ngay từ đầu, rồi lan ngược:

```mermaid
flowchart TD
    I1["(0, c, t): chuột ở hang<br/>CHUỘT THẮNG"] --> Q["Hàng đợi BFS"]
    I2["(c, c, t), c khác 0: cùng đỉnh<br/>MÈO THẮNG"] --> Q
    Q --> P["Lấy trạng thái đã biết<br/>duyệt các trạng thái cha"]
    P --> W{"Kết quả là thắng<br/>cho người đi ở cha?"}
    W -- "Có" --> C1["Tô cha bằng kết quả đó<br/>đưa vào hàng đợi"]
    W -- "Không" --> D["degree[cha] −= 1"]
    D --> Z{"degree[cha] = 0?"}
    Z -- "Có" --> C2["Mọi nước đều thua<br/>tô cha, đưa vào hàng đợi"]
    Z -- "Không" --> K["Chưa kết luận"]
```

Cha của một trạng thái là trạng thái một nước trước đó, do **người còn lại** vừa đi:

```mermaid
flowchart LR
    A["(m, c', mèo đi)<br/>c' kề c, c' khác 0"] -- "mèo đi c' → c" --> B["(m, c, chuột đi)"]
    C["(m', c, chuột đi)<br/>m' kề m"] -- "chuột đi m' → m" --> D["(m, c, mèo đi)"]
```

Với đồ thị `[[2, 5], [3], [0, 4, 5], [1, 4, 5], [2, 3], [0, 2, 3]]`, trạng thái `(1, 2, chuột đi)` không bao giờ được tô, nên đáp án là hòa (0).

### Các bước giải

1. Tính `degree[m][c][chuột đi] = bậc(m)`, `degree[m][c][mèo đi] = bậc(c)` trừ 1 nếu `c` kề hang.
2. Tô và đưa vào hàng đợi mọi trạng thái `(0, c, t)` (chuột thắng) và `(c, c, t)` với `c > 0` (mèo thắng).
3. Lấy từng trạng thái khỏi hàng đợi; với mỗi cha chưa tô: tô ngay nếu kết quả có lợi cho người đi ở cha, ngược lại giảm bậc và tô khi bậc về 0.
4. Trả về màu của `(1, 2, chuột đi)`; chưa tô nghĩa là 0.

### Độ phức tạp

- **Thời gian:** O(n³): O(n²) trạng thái, mỗi trạng thái duyệt O(n) cha.
- **Bộ nhớ:** O(n²) cho màu và bậc.

### Sau bài này bạn nên biết

- Trò chơi trên đồ thị **có chu trình** không giải đúng bằng DFS ghi nhớ thông thường; hãy dùng **phân tích lùi** từ các trạng thái kết thúc.
- Mẫu "đếm số nước còn lại, khi về 0 thì thua" chính là thuật toán Kahn áp vào trò chơi.
- Hòa = trạng thái mà không phía nào ép được thắng, không phải "chưa kịp tính".
- Luôn kiểm tra luật đặc biệt (mèo không vào hang) ở **cả hai** chỗ: bậc ban đầu và danh sách cha.

### Bài nâng cao gợi ý

- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728): cùng trò chơi trên lưới với bước nhảy dài, áp dụng y nguyên phân tích lùi.
- [877. Stone Game](#p0877): trò chơi không có chu trình, minimax bằng DP khoảng.
- [486. Predict the Winner](#p0486): minimax với ghi nhớ, nền tảng cho tư duy trò chơi.
- [292. Nim Game](05-toan-va-bit.md#p0292): thế thắng/thua đơn giản nhất, nhận ra chu kỳ.

### Bài liên quan (cùng tag)

- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Dynamic Programming, Game Theory, Graph Theory, Math, Memoization, Minimax, Topological Sort, Zero-Sum Game)
- [486. Predict the Winner](#p0486) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [877. Stone Game](#p0877) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1140. Stone Game II](#p1140) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1406. Stone Game III](#p1406) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1510. Stone Game IV](#p1510) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)

---

## <a id="p0918"></a>918. Maximum Sum Circular Subarray

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Dynamic Programming, Queue, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-circular-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/0918-maximum-sum-circular-subarray/)

### Bài toán hỏi gì

Mảng được coi là **vòng tròn**: phần tử cuối nối lại với phần tử đầu. Tìm tổng lớn nhất của một đoạn liên tiếp khác rỗng, đoạn được phép vòng qua chỗ nối nhưng mỗi vị trí chỉ dùng tối đa một lần.

### Cách nghĩ

- **Ngây thơ:** thử mọi điểm bắt đầu và mọi độ dài trên vòng tròn: O(n²). Hoặc nhân đôi mảng rồi dùng tổng tiền tố với hàng đợi đơn điệu trên cửa sổ dài n: O(n) nhưng khá rườm rà.
- **Chia trường hợp:** đoạn tốt nhất hoặc **không vòng** (nằm gọn trong mảng), hoặc **có vòng** (gồm một đầu và một đuôi của mảng).
  - Không vòng: chính là bài Kadane quen thuộc ([53. Maximum Subarray](#p0053)).
  - Có vòng: đoạn "đầu + đuôi" là **toàn mảng trừ đi một đoạn giữa**. Tổng của nó là `total - tổng(đoạn giữa)`. Muốn lớn nhất thì đoạn giữa bị bỏ phải có **tổng nhỏ nhất**: chạy Kadane lần nữa nhưng tìm min.
- **Bẫy:** nếu mọi số đều âm, đoạn tổng nhỏ nhất là cả mảng, khi đó `total - min = 0` ứng với đoạn **rỗng**, không hợp lệ. Lúc này đáp án chỉ là Kadane max (số âm lớn nhất).
- Đây là mẫu **đổi bài toán sang phần bù**: thay vì tìm đoạn vòng, tìm phần còn lại không vòng.

### Kiến thức cần có trước

- Thuật toán Kadane: [53. Maximum Subarray](#p0053).
- Tư duy phần bù: tổng một phần = tổng toàn bộ − tổng phần còn lại.

### Ý tưởng và sơ đồ

Hai dạng của đoạn tối ưu:

```mermaid
flowchart TD
    S["Đoạn tối ưu trên vòng"] --> A{"Có đi qua chỗ nối?"}
    A -- "Không" --> K1["Kadane tìm max<br/>bestMax"]
    A -- "Có" --> K2["Bỏ đi đoạn giữa có tổng nhỏ nhất<br/>total - bestMin"]
    K1 --> C{"bestMax < 0?"}
    K2 --> C
    C -- "Có: mọi số âm" --> R1(["Trả về bestMax"])
    C -- "Không" --> R2(["Trả về max(bestMax, total - bestMin)"])
```

Ví dụ `[5, -3, 5]`: `total = 7`, Kadane max là 7 (cả mảng) hoặc 5; Kadane min là -3. Đoạn vòng `5 | 5` có tổng `7 - (-3) = 10`.

```mermaid
flowchart LR
    A["5"] --- B["-3<br/>đoạn giữa bị bỏ"] --- C["5"]
    C -- "nối vòng" --> A
```

### Các bước giải

1. Duyệt một lượt, giữ `total`, `curMax`/`bestMax` (Kadane max) và `curMin`/`bestMin` (Kadane min).
2. `curMax = max(curMax + x, x)`, `curMin = min(curMin + x, x)`, cập nhật hai giá trị tốt nhất.
3. Nếu `bestMax < 0` thì trả về `bestMax`.
4. Ngược lại trả về `max(bestMax, total - bestMin)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với cấu trúc **vòng**, một mẹo mạnh là: đoạn vòng = toàn bộ trừ đoạn không vòng ở giữa.
- Kadane chạy được cho cả max và min, chỉ đổi phép so sánh.
- Luôn kiểm tra trường hợp **đáp án rỗng lén lọt vào** khi dùng phần bù (ở đây là khi mọi số âm).
- Cách nhân đôi mảng + hàng đợi đơn điệu là phương án tổng quát hơn khi có giới hạn độ dài cửa sổ.

### Bài nâng cao gợi ý

- [152. Maximum Product Subarray](#p0152): biến thể Kadane với phép nhân, phải giữ đồng thời max và min.
- [1749. Maximum Absolute Sum of Any Subarray](18-mang-cong-don-va-cay-fenwick.md#p1749): cũng cần cả Kadane max và Kadane min.
- [213. House Robber II](#p0213): một bài khác trên mảng vòng, tách thành hai bài mảng thẳng.
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862): tổng tiền tố với hàng đợi đơn điệu, kỹ thuật thay thế cho bài này.

### Bài liên quan (cùng tag)

- [1425. Constrained Subsequence Sum](#p1425) (Array, Dynamic Programming, Monotonic Queue, Queue)
- [1687. Delivering Boxes from Storage to Ports](#p1687) (Array, Dynamic Programming, Monotonic Queue, Queue)
- [1696. Jump Game VI](07-ngan-xep.md#p1696) (Array, Dynamic Programming, Monotonic Queue, Queue)
- [53. Maximum Subarray](#p0053) (Array, Divide and Conquer, Dynamic Programming)
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Monotonic Queue, Queue)
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862) (Array, Monotonic Queue, Queue)

---

## <a id="p0920"></a>920. Number of Music Playlists

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming, Combinatorics · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-music-playlists/) · [Lời giải 4 ngôn ngữ](../../hard/0920-number-of-music-playlists/)

### Bài toán hỏi gì

Có `n` bài hát khác nhau, cần xếp một danh sách phát dài đúng `goal` lượt sao cho bài nào cũng được phát ít nhất một lần, và một bài chỉ được phát lại khi đã có `k` bài khác phát xen giữa. Đếm số danh sách như vậy, lấy dư cho 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** sinh mọi dãy độ dài `goal` từ `n` bài rồi lọc: `n^goal` dãy, bất khả thi.
- **Câu hỏi then chốt:** khi điền lượt tiếp theo, ta cần nhớ **những gì** về quá khứ? Không cần biết chính xác bài nào đã phát. Chỉ cần biết **đã dùng bao nhiêu bài khác nhau** (`j`). Lý do: số lựa chọn cho lượt tiếp theo chỉ phụ thuộc vào con số này.
  - Phát **bài mới**: còn `n - j` bài chưa từng phát (tính trước khi thêm).
  - Phát **lại một bài cũ**: `k` lượt gần nhất là `k` bài **đôi một khác nhau** (do luật giãn cách), nên trong `j` bài đã dùng có đúng `j - k` bài được phép phát lại (khi `j > k`).
- Hai nhánh này loại trừ nhau và phủ hết mọi khả năng, nên số cách **cộng** lại được. Đây là quy hoạch động đếm tổ hợp điển hình: trạng thái `(độ dài, số bài khác nhau đã dùng)`.
- Điều kiện "mỗi bài ít nhất một lần" chỉ là đòi trạng thái cuối `j = n`.

### Kiến thức cần có trước

- Quy hoạch động đếm số cách, quy tắc cộng và quy tắc nhân.
- Lấy dư khi số rất lớn, chú ý tràn số khi nhân.
- Bài DP đếm đơn giản: [62. Unique Paths](#p0062), [70. Climbing Stairs](#p0070).

### Ý tưởng và sơ đồ

`dp[i][j]` = số danh sách dài `i` dùng đúng `j` bài khác nhau.

```mermaid
flowchart LR
    A["dp[i-1][j-1]<br/>đã có j-1 bài"] -- "phát bài mới<br/>x (n - j + 1) cách" --> C["dp[i][j]"]
    B["dp[i-1][j]<br/>đã có j bài"] -- "phát lại bài cũ<br/>x max(j - k, 0) cách" --> C
```

Bảng nhỏ với `n = 2`, `goal = 3`, `k = 0` (được phát lại ngay):

```mermaid
flowchart TD
    S["dp[0][0] = 1"] --> A["dp[1][1] = 1 x 2 = 2"]
    A --> B["dp[2][1] = 2 x 1 = 2"]
    A --> C["dp[2][2] = 2 x 1 = 2"]
    B --> D["dp[3][2] = dp[2][1] x 1 + dp[2][2] x 2<br/>= 2 + 4 = 6"]
    C --> D
    D --> R(["Đáp án dp[3][2] = 6"])
```

Kiểm tra: với 2 bài A, B và 3 lượt, mọi dãy trừ AAA và BBB đều hợp lệ: 8 − 2 = 6.

### Các bước giải

1. `dp[0] = 1` cho `j = 0`, các ô khác bằng 0 (chỉ giữ một hàng).
2. Lặp `goal` lần; mỗi lần tạo hàng mới `nxt` với `j = 1..n`:
   `nxt[j] = dp[j-1] * (n - j + 1) + dp[j] * max(j - k, 0)` (lấy dư).
3. Gán `dp = nxt`.
4. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(goal · n), mỗi ô tính O(1).
- **Bộ nhớ:** O(n) nhờ chỉ giữ một hàng.

### Sau bài này bạn nên biết

- Trong DP đếm, hãy chọn trạng thái **ít nhất đủ để biết số lựa chọn tiếp theo**; ở đây "số bài đã dùng" đủ, không cần "bài nào".
- Luật "cách nhau ít nhất `k`" biến thành một **hệ số nhân** `j - k` nhờ quan sát `k` lượt cuối luôn khác nhau.
- Tràn số: tích của một số gần 10⁹ với hệ số tới 100 vượt `int` 32 bit; C# dùng `long`, JS/TS vẫn chính xác vì nhỏ hơn 2⁵³.
- Bài còn có lời giải bao hàm–loại trừ, nhưng DP dễ nghĩ và dễ kiểm chứng hơn.

### Bài nâng cao gợi ý

- [629. K Inverse Pairs Array](#p0629): DP đếm hoán vị theo một đại lượng, cần tối ưu bằng tổng tiền tố.
- [1866. Number of Ways to Rearrange Sticks With K Sticks Visible](#p1866): DP đếm "đặt phần tử mới vào đâu", cùng tinh thần hệ số nhân.
- [1220. Count Vowels Permutation](#p1220): DP đếm dãy với ràng buộc giữa hai phần tử liền kề.

### Bài liên quan (cùng tag)

- [62. Unique Paths](#p0062) (Combinatorics, Dynamic Programming, Math)
- [458. Poor Pigs](05-toan-va-bit.md#p0458) (Combinatorics, Dynamic Programming, Math)
- [1359. Count All Valid Pickup and Delivery Options](05-toan-va-bit.md#p1359) (Combinatorics, Dynamic Programming, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](05-toan-va-bit.md#p1467) (Combinatorics, Dynamic Programming, Math)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Combinatorics, Dynamic Programming, Math)
- [1621. Number of Sets of K Non-Overlapping Line Segments](05-toan-va-bit.md#p1621) (Combinatorics, Dynamic Programming, Math)

---

## <a id="p0926"></a>926. Flip String to Monotone Increasing

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/flip-string-to-monotone-increasing/) · [Lời giải 4 ngôn ngữ](../../medium/0926-flip-string-to-monotone-increasing/)

### Bài toán hỏi gì

Một chuỗi nhị phân gọi là tăng đơn điệu nếu nó gồm một khối `0` rồi đến một khối `1` (mỗi khối có thể rỗng). Đếm số lần lật ký tự (`0` ↔ `1`) ít nhất để biến chuỗi cho trước thành tăng đơn điệu.

### Cách nghĩ

- **Ngây thơ:** chuỗi kết quả chỉ có `n + 1` dạng, xác định bởi vị trí chuyển từ `0` sang `1`. Với mỗi điểm chia, chi phí = số `1` bên trái + số `0` bên phải. Đếm thẳng mỗi lần mất O(n), tổng O(n²).
- **Tổng tiền tố:** tính trước số `1` của mọi tiền tố là mỗi điểm chia còn O(1), tổng O(n). Đã tốt.
- **Câu hỏi để có lời giải một lượt:** giả sử đã biết chi phí tốt nhất `flips` cho tiền tố hiện tại. Thêm một ký tự vào cuối thì sao?
  - Thêm `1`: một tiền tố đơn điệu thêm `1` ở cuối **vẫn đơn điệu**, không tốn gì. Chỉ tăng `ones`.
  - Thêm `0`: có đúng hai cách sửa. Hoặc lật **chính số `0` này** thành `1` (chi phí `flips + 1`), hoặc giữ nó là `0`, khi đó toàn bộ tiền tố phải là `0`, tức là lật **mọi số `1` đã gặp** (chi phí `ones`).
- Lấy giá trị nhỏ hơn: `flips = min(flips + 1, ones)`. Đây là quy hoạch động với trạng thái gói gọn trong hai biến.

### Kiến thức cần có trước

- Tổng tiền tố trên chuỗi nhị phân.
- Quy hoạch động "mở rộng tiền tố": nghiệm của tiền tố dài hơn dựa trên nghiệm của tiền tố ngắn hơn.

### Ý tưởng và sơ đồ

Chuyển trạng thái khi đọc từng ký tự:

```mermaid
flowchart TD
    S["Đọc ch"] --> Q{"ch == '1'?"}
    Q -- "Có" --> A["ones++<br/>flips giữ nguyên"]
    Q -- "Không" --> B["flips = min(flips + 1, ones)"]
    B --> B1["flips + 1: lật số 0 này"]
    B --> B2["ones: lật mọi số 1 trước đó"]
```

Lần theo `"010110"`:

```mermaid
flowchart LR
    A["'0'<br/>ones=0, flips=0"] --> B["'1'<br/>ones=1, flips=0"]
    B --> C["'0'<br/>flips=min(1,1)=1"]
    C --> D["'1'<br/>ones=2"]
    D --> E["'1'<br/>ones=3"]
    E --> F["'0'<br/>flips=min(2,3)=2"]
    F --> R(["Đáp án 2"])
```

### Các bước giải

1. `ones = 0`, `flips = 0`.
2. Duyệt chuỗi: gặp `1` thì `ones++`; gặp `0` thì `flips = min(flips + 1, ones)`.
3. Trả về `flips`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đáp án có dạng "chọn một điểm chia", hãy liệt kê điểm chia và dùng tổng tiền tố; sau đó thử nén thành DP một lượt.
- Câu hỏi "**thêm một phần tử vào cuối thì nghiệm thay đổi thế nào?**" là cách tự nhiên để tìm công thức DP.
- Bài này tương đương "xóa ít nhất để chuỗi có dạng `a...ab...b`", cùng một công thức.

### Bài nâng cao gợi ý

- [1653. Minimum Deletions to Make String Balanced](11-tham-lam.md#p1653): gần như cùng bài, thay lật bằng xóa.
- [714. Best Time to Buy and Sell Stock with Transaction Fee](#p0714): DP hai trạng thái chạy một lượt, cùng kiểu cập nhật min/max.
- [801. Minimum Swaps To Make Sequences Increasing](#p0801): DP hai trạng thái "làm hay không làm" tại mỗi vị trí.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0931"></a>931. Minimum Falling Path Sum

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-falling-path-sum/) · [Lời giải 4 ngôn ngữ](../../medium/0931-minimum-falling-path-sum/)

### Bài toán hỏi gì

Trên một lưới vuông số nguyên, chọn một ô ở hàng đầu rồi mỗi bước đi xuống một hàng, sang cột ngay dưới hoặc lệch trái/phải một cột, cho tới hàng cuối. Tìm tổng nhỏ nhất của các ô đi qua.

### Cách nghĩ

- **Ngây thơ:** thử mọi đường đi. Mỗi bước có tới 3 lựa chọn, nên có cỡ n·3^(n-1) đường, không khả thi.
- **Câu hỏi then chốt:** để tới ô `(r, c)` với tổng nhỏ nhất, ta có cần biết **cả con đường** phía trên không? Không. Ta chỉ cần biết tổng nhỏ nhất để tới ba ô phía trên nó: `(r-1, c-1)`, `(r-1, c)`, `(r-1, c+1)`.
- Đó là dấu hiệu của **quy hoạch động**: bài toán lớn ghép từ các bài nhỏ chồng lấp (nhiều đường cùng đi qua một ô), và lựa chọn tối ưu ở ô hiện tại chỉ phụ thuộc vào kết quả tối ưu của các ô trước.
- Công thức: `best[r][c] = matrix[r][c] + min(best[r-1][c-1], best[r-1][c], best[r-1][c+1])`, bỏ các ô tràn ra ngoài.
- Vì hàng `r` chỉ dùng hàng `r-1`, ta chỉ cần giữ **một hàng trước**, bộ nhớ giảm từ O(n²) xuống O(n).

### Kiến thức cần có trước

- Quy hoạch động trên lưới ([62. Unique Paths](#p0062), [64. Minimum Path Sum](#p0064)).
- Bài tam giác số ([120. Triangle](#p0120)): cùng kiểu "mỗi ô nhận từ vài ô phía trên".
- Kỹ thuật lăn mảng (rolling array) để tiết kiệm bộ nhớ.

### Ý tưởng và sơ đồ

Mỗi ô của hàng mới "nhìn lên" ba ô kề phía trên:

```mermaid
flowchart TD
    A["prev[c-1]"] --> X["cur[c] = matrix[r][c]<br/>+ min của ba ô trên"]
    B["prev[c]"] --> X
    C["prev[c+1]"] --> X
```

Lần theo ví dụ `[[2,1,3],[6,5,4],[7,8,9]]`:

```mermaid
flowchart LR
    R0["Hàng 0<br/>prev = [2, 1, 3]"] --> R1["Hàng 1<br/>6+min(2,1)=7<br/>5+min(2,1,3)=6<br/>4+min(1,3)=5<br/>prev = [7, 6, 5]"]
    R1 --> R2["Hàng 2<br/>7+min(7,6)=13<br/>8+min(7,6,5)=13<br/>9+min(6,5)=14"]
    R2 --> ANS(["min = 13"])
```

### Các bước giải

1. Gán `prev` bằng bản sao hàng đầu.
2. Với mỗi hàng `r` từ 1 tới n-1, tính `cur[c] = matrix[r][c] + min` của các ô `prev[c-1]`, `prev[c]`, `prev[c+1]` nằm trong lưới.
3. Gán `prev = cur`.
4. Trả về giá trị nhỏ nhất của `prev`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô xử lý một lần với ba phép so sánh.
- **Bộ nhớ:** O(n), chỉ giữ hai hàng.

### Sau bài này bạn nên biết

- Nhận diện DP trên lưới: "đường đi theo một hướng cố định, mỗi bước có ít lựa chọn, tối ưu tổng".
- Khi trạng thái chỉ phụ thuộc hàng liền trước, dùng **mảng lăn**.
- Chú ý biên: cột 0 và cột n-1 chỉ có hai ô phía trên.
- Kết quả không nằm ở một ô cố định: phải lấy **min cả hàng cuối**.

### Bài nâng cao gợi ý

- [1289. Minimum Falling Path Sum II](#p1289): hàng kế phải đổi cột; cần mẹo giữ giá trị nhỏ nhất và nhì nhỏ nhất của hàng trước.
- [120. Triangle](#p0120): tam giác số, cùng mẫu DP từ trên xuống hoặc dưới lên.
- [64. Minimum Path Sum](#p0064): đường đi tổng nhỏ nhất chỉ được sang phải hoặc xuống.
- [1937. Maximum Number of Points with Cost](#p1937): chuyển cột có phạt, cần tối ưu hóa phép min bằng quét trái/phải.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p0935"></a>935. Knight Dialer

**Độ khó:** Trung bình · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/knight-dialer/) · [Lời giải 4 ngôn ngữ](../../medium/0935-knight-dialer/)

### Bài toán hỏi gì

Một quân mã đứng trên bàn phím số điện thoại (0–9, các ô `*` và `#` không được dùng) và bấm số bằng cách nhảy theo nước đi của quân mã. Đếm số dãy số dài `n` có thể bấm được, lấy dư cho 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** sinh mọi dãy bằng đệ quy. Mỗi bước có 2–3 lựa chọn, số dãy tăng theo cấp số mũ.
- **Câu hỏi then chốt:** từ một vị trí, các bước tiếp theo có phụ thuộc vào đường đã đi không? Không. Chỉ **chữ số đang đứng** quyết định nước đi kế. Vậy trạng thái chỉ cần là **(độ dài, chữ số cuối)**.
- `ways[k][d]` = số dãy dài `k` kết thúc ở `d` = tổng `ways[k-1][e]` với mọi `e` nhảy được tới `d`. Bảng nhảy đối xứng nên "nhảy tới `d`" cũng là "nhảy từ `d`".
- Chỉ có 10 trạng thái mỗi lớp, nên mỗi lớp tốn hằng số phép tính: O(n) tổng cộng.
- Một chi tiết thú vị: chữ số 5 không nhảy đi đâu được, cũng không ai nhảy tới được. Nó chỉ góp mặt khi `n = 1`.

### Kiến thức cần có trước

- Quy hoạch động đếm số cách ([70. Climbing Stairs](#p0070)).
- Đếm số đường đi dài k trên đồ thị: lặp k lần phép "đẩy" số đếm dọc các cạnh.
- Phép lấy dư khi cộng dồn số lớn.

### Ý tưởng và sơ đồ

Đồ thị nước đi của quân mã trên bàn phím (mỗi cạnh đi được cả hai chiều):

```mermaid
flowchart LR
    D0["0"] --- D4["4"]
    D0 --- D6["6"]
    D1["1"] --- D6
    D1 --- D8["8"]
    D2["2"] --- D7["7"]
    D2 --- D9["9"]
    D3["3"] --- D4
    D3 --- D8
    D4 --- D9
    D6 --- D7
    D5["5 (cô lập)"]
```

Mỗi lớp DP "đẩy" số đếm dọc các cạnh. Lần theo vài lớp đầu:

```mermaid
flowchart TD
    L1["n = 1: mỗi chữ số 1 cách<br/>tổng 10"] --> L2["n = 2: ways[d] = số láng giềng của d<br/>0:2 1:2 2:2 3:2 4:3 5:0 6:3 7:2 8:2 9:2<br/>tổng 20"]
    L2 --> L3["n = 3: ví dụ ways[4] = ways[0] + ways[3] + ways[9]<br/>= 2 + 2 + 2 = 6 ... tổng 46"]
```

### Các bước giải

1. Ghi bảng nhảy: 0→{4,6}, 1→{6,8}, 2→{7,9}, 3→{4,8}, 4→{0,3,9}, 5→{}, 6→{0,1,7}, 7→{2,6}, 8→{1,3}, 9→{2,4}.
2. Khởi tạo `ways[d] = 1` cho mọi chữ số.
3. Lặp `n - 1` lần: tạo `next` toàn 0; với mỗi `d` và mỗi `e` trong bảng nhảy của `d`, cộng `ways[d]` vào `next[e]` (lấy dư).
4. Trả về tổng `ways` (lấy dư).

### Độ phức tạp

- **Thời gian:** O(n), mỗi lớp 20 phép cộng.
- **Bộ nhớ:** O(1), hai mảng 10 phần tử.

### Sau bài này bạn nên biết

- Khi "tương lai chỉ phụ thuộc vị trí hiện tại", hãy nén trạng thái về đúng thông tin đó.
- Đếm đường đi độ dài k trên một đồ thị nhỏ cố định là DP theo lớp; nếu k cực lớn (như 10^18), có thể dùng **lũy thừa ma trận** để đạt O(log k).
- Trong C# dùng `long` khi cộng nhiều số gần 10^9; trong JS mỗi phép cộng hai số dưới 10^9+7 vẫn an toàn, nhưng nhớ lấy dư sau mỗi phép.

### Bài nâng cao gợi ý

- [1220. Count Vowels Permutation](#p1220): cùng khuôn "đồ thị chuyển trạng thái nhỏ, đếm dãy dài n".
- [688. Knight Probability in Chessboard](#p0688): quân mã trên bàn cờ, DP theo số bước với xác suất.
- [576. Out of Boundary Paths](#p0576): DP theo số bước trên lưới, đếm đường ra khỏi biên.
- [70. Climbing Stairs](#p0070): bài đếm số cách kinh điển, nền tảng của mọi DP đếm.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p0940"></a>940. Distinct Subsequences II

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/distinct-subsequences-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0940-distinct-subsequences-ii/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường, đếm số chuỗi **khác nhau, không rỗng** có thể thu được bằng cách xóa đi một số ký tự (giữ nguyên thứ tự các ký tự còn lại). Trả về kết quả lấy dư cho 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** sinh mọi dãy con (2^n) và cho vào tập. Với n tới 2000 thì hoàn toàn bất khả.
- **Không có trùng lặp thì dễ:** mỗi ký tự mới nhân đôi số dãy con (có hoặc không lấy nó). Cái khó nằm ở **trùng lặp**: với `"aba"`, dãy con `"a"` sinh ra từ cả ký tự đầu lẫn ký tự cuối.
- **Câu hỏi then chốt:** nên đếm theo đặc điểm nào để trùng lặp lộ ra rõ? Hãy nhóm các dãy con khác nhau theo **ký tự cuối cùng**. Gọi `end[c]` là số dãy con khác nhau kết thúc bằng `c`, và `total` là tổng mọi `end`.
- Khi gặp thêm một ký tự `c`, các dãy con kết thúc bằng **chính ký tự `c` này** là: "một dãy con khác nhau bất kỳ trước đó, hoặc chuỗi rỗng, rồi nối thêm `c`". Có đúng `total + 1` chuỗi như vậy, và chúng đôi một khác nhau (vì phần trước `c` khác nhau).
- Quan trọng nhất: tập mới này **chứa trọn** mọi dãy con cũ kết thúc bằng `c` (mỗi dãy cũ đó là "một dãy con ngắn hơn + `c`", và dãy ngắn hơn ấy vẫn còn trong `total`). Vì vậy `end[c]` được **thay thế** bằng `total + 1`, không cộng dồn. Chính phép thay thế này loại bỏ trùng lặp.
- Cập nhật `total = total - end[c]_cũ + end[c]_mới`, và vì có phép trừ khi lấy dư, phải giữ kết quả không âm.

### Kiến thức cần có trước

- Dãy con (subsequence) khác đoạn con (substring) ở chỗ không cần liên tiếp ([392. Is Subsequence](02-hai-con-tro.md#p0392)).
- Quy hoạch động đếm và lấy dư với phép trừ.
- Ý tưởng chia các đối tượng cần đếm thành nhóm rời nhau theo một đặc điểm.

### Ý tưởng và sơ đồ

Lần theo `s = "aba"`:

```mermaid
flowchart LR
    S["total = 0<br/>end: a=0, b=0"] --> A["'a': mới = 0+1 = 1<br/>{a}<br/>total = 1"]
    A --> B["'b': mới = 1+1 = 2<br/>{b, ab}<br/>total = 3"]
    B --> C["'a': mới = 3+1 = 4<br/>{a, aa, ba, aba}<br/>thay end[a]=1 bằng 4<br/>total = 3 - 1 + 4 = 6"]
```

Chuỗi `"a"` cũ không bị đếm lại: nó nằm trong tập mới (chuỗi rỗng + `a`), và tập cũ của `end[a]` bị thay hẳn.

Một bước cập nhật tổng quát:

```mermaid
flowchart TD
    X["Đọc ký tự c"] --> N["added = total + 1<br/>(mọi dãy cũ hoặc rỗng, nối c)"]
    N --> T["total = total - end[c] + added"]
    T --> E["end[c] = added<br/>(thay thế, không cộng)"]
    E --> X
```

### Các bước giải

1. Khởi tạo `end[0..25] = 0`, `total = 0`.
2. Với mỗi ký tự `c` của `s`:
   - `added = total + 1`;
   - `total = (total - end[c] + added) mod M`, chỉnh về không âm;
   - `end[c] = added`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự làm việc hằng số.
- **Bộ nhớ:** O(1), 26 bộ đếm.

### Sau bài này bạn nên biết

- Để đếm **khác nhau**, hãy tìm một cách phân nhóm mà mỗi đối tượng thuộc đúng một nhóm (ở đây: theo ký tự cuối).
- Mẫu "**thay thế thay vì cộng dồn**" khi trạng thái mới bao trùm trạng thái cũ cùng loại.
- Một công thức tương đương hay gặp: `dp[i] = 2·dp[i-1] - dp[last[c] - 1]`, trong đó `last[c]` là lần xuất hiện trước của `c`. Hai cách là một ý tưởng nhìn từ hai phía.
- Khi lấy dư có phép trừ, luôn cộng thêm M trước khi lấy dư lần cuối (đặc biệt trong JS và C#, nơi `%` có thể ra số âm).

### Bài nâng cao gợi ý

- [115. Distinct Subsequences](#p0115): đếm số cách một chuỗi xuất hiện như dãy con của chuỗi khác.
- [1987. Number of Unique Good Subsequences](04-xu-ly-chuoi.md#p1987): cùng mẫu đếm dãy con khác nhau theo ký tự cuối, thêm ràng buộc không có số 0 đứng đầu.
- [828. Count Unique Characters of All Substrings of a Given String](#p0828): đếm đóng góp theo vị trí xuất hiện trước và sau của ký tự.
- [392. Is Subsequence](02-hai-con-tro.md#p0392): bài nhập môn về dãy con.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0943"></a>943. Find the Shortest Superstring

**Độ khó:** Khó · **Tag:** Array, String, Dynamic Programming, Bit Manipulation, Bitmask, Hamiltonian Path · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-shortest-superstring/) · [Lời giải 4 ngôn ngữ](../../hard/0943-find-the-shortest-superstring/)

### Bài toán hỏi gì

Cho tối đa 12 từ khác nhau (chữ thường), tìm một chuỗi **ngắn nhất** chứa tất cả các từ như chuỗi con. Nếu có nhiều chuỗi cùng độ dài nhỏ nhất, trả về chuỗi nào cũng được.

### Cách nghĩ

- **Đưa về thứ tự:** sau khi bỏ các từ đã nằm trong từ khác, luôn có một siêu chuỗi ngắn nhất được tạo bằng cách viết các từ **nối tiếp nhau theo một thứ tự nào đó**, mỗi từ chồng lên từ trước nhiều nhất có thể. Vậy bài toán chỉ còn là chọn **thứ tự**.
- **Trọng số:** gọi `ov[a][b]` là độ dài hậu tố dài nhất của `a` đồng thời là tiền tố của `b`. Đặt `b` ngay sau `a` tiết kiệm được `ov[a][b]` chữ. Ta cần thứ tự có tổng tiết kiệm lớn nhất: một **đường đi Hamilton trọng số lớn nhất**, chính là bài người du lịch (TSP) trá hình.
- **Ngây thơ:** thử mọi thứ tự, 12! ≈ 4,8 × 10⁸ hoán vị, quá chậm.
- **Câu hỏi then chốt:** để nối tiếp một thứ tự, ta cần nhớ gì về phần đã làm? Chỉ cần **tập từ đã dùng** và **từ cuối cùng**. Thứ tự bên trong không ảnh hưởng tới tương lai.
- Tập 12 từ biểu diễn bằng bitmask (4096 trạng thái), nên trạng thái `(mask, last)` chỉ có 4096 × 12: đây là thuật toán **Held-Karp**.

### Kiến thức cần có trước

- Thao tác bit: kiểm tra bit `j`, bật bit `j`, duyệt mọi mask.
- Quy hoạch động trên tập con (bitmask DP).
- So khớp hậu tố/tiền tố của chuỗi (ý tưởng gần với [214. Shortest Palindrome](04-xu-ly-chuoi.md#p0214) và KMP).

### Ý tưởng và sơ đồ

Định nghĩa `dp[mask][i]` là số chữ tiết kiệm được nhiều nhất trên một thứ tự dùng đúng các từ trong `mask` và kết thúc bằng từ `i`. Chuyển trạng thái bằng cách nối thêm từ `j` chưa dùng:

```mermaid
flowchart LR
    A["dp[mask][i]<br/>đã dùng mask, kết thúc ở i"] -- "nối từ j chưa có trong mask<br/>cộng ov[i][j]" --> B["dp[mask ∪ {j}][j]"]
    B --> P["lưu parent = i<br/>để dựng lại thứ tự"]
```

Ví dụ `alex`, `loves`, `leetcode` không có cặp nào chồng lên nhau (mọi `ov` bằng 0), nên thứ tự nào cũng cho độ dài 17 và mọi cách ghép đều đúng. Bộ `catg, ctaagt, gcta, ttca, atgcatc` (tổng 25 chữ) thú vị hơn, thứ tự tốt nhất mà DP tìm được là:

```mermaid
flowchart LR
    G["gcta"] -- "chồng 'cta' (3)" --> C["ctaagt"]
    C -- "chồng 't' (1)" --> T["ttca"]
    T -- "chồng 'ca' (2)" --> CA["catg"]
    CA -- "chồng 'atg' (3)" --> AT["atgcatc"]
    AT --> R(["gctaagttcatgcatc<br/>dài 25 - 9 = 16"])
```

Tiết kiệm 3 + 1 + 2 + 3 = 9 chữ, không thứ tự nào tiết kiệm hơn.

### Các bước giải

1. Bỏ các từ nằm trong từ khác (chúng có sẵn khi từ lớn xuất hiện).
2. Tính `ov[a][b]` cho mọi cặp có thứ tự.
3. Khởi tạo `dp[1 << i][i] = 0`, các ô khác là -1; duyệt mask tăng dần, thử nối mọi `j` chưa dùng, ghi lại `parent`.
4. Chọn từ kết thúc có `dp[full][i]` lớn nhất, lần ngược `parent` để được thứ tự, rồi đảo lại.
5. Ghép: viết từ đầu tiên, mỗi từ tiếp theo bỏ đi phần chồng với từ trước.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n² + n² · L²): bảng DP và việc tính chồng lấn (L là độ dài từ).
- **Bộ nhớ:** O(2ⁿ · n) cho bảng `dp` và `parent`.

### Sau bài này bạn nên biết

- Nhận diện **TSP trá hình**: "chọn thứ tự đi qua tất cả phần tử, chi phí phụ thuộc cặp liền kề". Với n ≤ 20, nghĩ tới bitmask DP Held-Karp.
- Trạng thái DP chỉ cần giữ **thông tin ảnh hưởng tới tương lai**: tập đã dùng và phần tử cuối.
- Muốn dựng lại lời giải (không chỉ giá trị tối ưu), lưu thêm mảng `parent` và lần ngược.
- Bài nhiều đáp án: kiểm thử bằng tính chất (chứa mọi từ và có độ dài bằng giá trị tối ưu) chứ không so với một chuỗi cố định.

### Bài nâng cao gợi ý

- [847. Shortest Path Visiting All Nodes](14-do-thi-bfs-dfs.md#p0847): cũng là trạng thái (tập đã thăm, nút hiện tại), nhưng duyệt bằng BFS.
- [1125. Smallest Sufficient Team](#p1125): bitmask DP trên tập kỹ năng, kèm dựng lại lời giải.
- [980. Unique Paths III](09-quay-lui.md#p0980): đếm đường đi Hamilton trên lưới bằng quay lui.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](#p0691) (Array, Bit Manipulation, Bitmask, Dynamic Programming, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Bitmask, Dynamic Programming, String)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](#p0638) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Array, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p0956"></a>956. Tallest Billboard

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Meet in the Middle, Knapsack Problem, 0-1 Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/tallest-billboard/) · [Lời giải 4 ngôn ngữ](../../hard/0956-tallest-billboard/)

### Bài toán hỏi gì

Có một số thanh thép với độ dài cho trước. Mỗi thanh có thể hàn vào cột trái, cột phải, hoặc bỏ đi. Hai cột phải cao bằng nhau; tìm chiều cao lớn nhất có thể (0 nếu không làm được gì khác ngoài hai cột rỗng).

### Cách nghĩ

- **Ngây thơ:** mỗi thanh có 3 lựa chọn, 3^20 ≈ 3,5 tỉ cách. Quá nhiều.
- **Trạng thái gồm hai chiều cao `(L, R)`** thì quá lớn. Câu hỏi then chốt: **thông tin nào thật sự quan trọng cho tương lai?** Các thanh còn lại chỉ "thấy" **độ chênh** `d = |L - R|`: để hai cột bằng nhau, phần còn lại phải bù đúng `d`.
- Trong các cách có cùng độ chênh `d`, cách có **cột thấp cao hơn** luôn tốt hơn hoặc bằng (mọi cách đi tiếp đều cộng cùng một lượng vào cả hai). Vậy chỉ cần lưu `dp[d]` = chiều cao lớn nhất của cột thấp với độ chênh `d`.
- Độ chênh không vượt quá tổng độ dài các thanh (≤ 5000), nên bảng nhỏ: 20 × 5000 thao tác.
- **Ba chuyển trạng thái** khi xét thanh `r` từ `(d, thấp)`:
  1. bỏ thanh: giữ nguyên;
  2. hàn vào cột cao: độ chênh thành `d + r`, cột thấp không đổi;
  3. hàn vào cột thấp: nếu `r ≤ d`, độ chênh còn `d - r`, cột thấp tăng `r`; nếu `r > d`, cột thấp vượt lên, cột cao cũ (`thấp + d`) trở thành cột thấp và độ chênh là `r - d`.
- Đáp án là `dp[0]`: hai cột bằng nhau với chiều cao lớn nhất.
- Đây là biến thể của **cái túi 0-1**: mỗi thanh dùng tối đa một lần, nên phải đọc từ bảng cũ và ghi vào bảng mới.

### Kiến thức cần có trước

- Quy hoạch động cái túi 0-1 ([416. Partition Equal Subset Sum](#p0416)).
- Kỹ thuật nén trạng thái: thay một cặp giá trị bằng hiệu của chúng.
- Sao chép bảng (hoặc duyệt ngược) để mỗi phần tử chỉ dùng một lần.

### Ý tưởng và sơ đồ

Ba lựa chọn cho một thanh `r` từ trạng thái `(d, thấp)`:

```mermaid
flowchart TD
    S["Trạng thái: chênh d, cột thấp h"] --> A["Bỏ thanh<br/>(d, h)"]
    S --> B["Hàn vào cột cao<br/>(d + r, h)"]
    S --> C{"r ≤ d?"}
    C -- "Có" --> C1["Hàn vào cột thấp, vẫn thấp<br/>(d - r, h + r)"]
    C -- "Không" --> C2["Cột thấp vượt lên<br/>(r - d, h + d)"]
```

Lần theo `rods = [1, 2, 3, 6]` (chỉ ghi các ô có ích, dạng `d: h`):

```mermaid
flowchart LR
    I["Ban đầu<br/>0: 0"] --> R1["Sau 1<br/>0: 0, 1: 0"]
    R1 --> R2["Sau 2<br/>0: 0, 1: 1, 2: 0, 3: 0"]
    R2 --> R3["Sau 3<br/>0: 3 (1+2 vs 3), ..."]
    R3 --> R4["Sau 6<br/>0: 6 (1+2+3 vs 6)"]
    R4 --> A(["Đáp án dp[0] = 6"])
```

### Các bước giải

1. `S` = tổng độ dài; mảng `dp` kích thước `S + 1`, `dp[0] = 0`, còn lại `-1` (không đạt được).
2. Với mỗi thanh `r`: sao chép `dp` sang `cur` (lựa chọn "bỏ thanh").
3. Với mỗi `d` có `dp[d] ≥ 0`, cập nhật `cur` theo hai lựa chọn hàn vào cột cao và cột thấp, lấy `max`.
4. Gán `dp = cur`; cuối cùng trả về `dp[0]`.

### Độ phức tạp

- **Thời gian:** O(n · S), khoảng 20 × 5000 = 10^5 bước.
- **Bộ nhớ:** O(S) cho hai mảng.

### Sau bài này bạn nên biết

- Khi trạng thái là một **cặp số**, hãy hỏi liệu **hiệu** (hoặc tổng) có đủ để quyết định tương lai không; nếu có, lưu phần còn lại như giá trị tối ưu.
- Quy tắc "trội" (dominance): trong cùng một trạng thái rút gọn, giữ phương án tốt nhất là đủ.
- Cái túi 0-1: luôn đọc từ bảng của bước trước để một thanh không bị dùng hai lần.
- Một cách khác là **gặp nhau ở giữa** (meet in the middle): chia đôi các thanh, liệt kê 3^10 cách mỗi nửa theo độ chênh rồi ghép.

### Bài nâng cao gợi ý

- [416. Partition Equal Subset Sum](#p0416): chia thành hai phần bằng nhau, phải dùng hết phần tử.
- [1049. Last Stone Weight II](#p1049): tối thiểu hóa chênh lệch hai nhóm, cùng tư duy "chỉ quan tâm độ chênh".
- [494. Target Sum](#p0494): gán dấu + / - cho từng số, cái túi trên tổng có dấu.
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805): chia mảng có ràng buộc, thường giải bằng gặp nhau ở giữa.

### Bài liên quan (cùng tag)

- [416. Partition Equal Subset Sum](#p0416) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [474. Ones and Zeroes](#p0474) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [494. Target Sum](#p0494) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [879. Profitable Schemes](#p0879) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [1049. Last Stone Weight II](#p1049) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [322. Coin Change](#p0322) (Array, Dynamic Programming, Knapsack Problem)

---

## <a id="p0960"></a>960. Delete Columns to Make Sorted III

**Độ khó:** Khó · **Tag:** Array, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-columns-to-make-sorted-iii/) · [Lời giải 4 ngôn ngữ](../../hard/0960-delete-columns-to-make-sorted-iii/)

### Bài toán hỏi gì

Có nhiều chuỗi cùng độ dài. Ta được xóa một số **vị trí cột** (xóa cột nào thì xóa ở mọi chuỗi) sao cho sau khi xóa, **từng chuỗi** đều có các ký tự không giảm từ trái sang phải. Tìm số cột phải xóa ít nhất.

### Cách nghĩ

- **Cách ngây thơ:** thử mọi tập cột để xóa, 2^m khả năng. Không khả thi khi m = 100.
- **Đổi góc nhìn:** xóa ít nhất cũng là **giữ lại nhiều nhất**. Một tập cột giữ lại `c1 < c2 < ... < ck` hợp lệ khi nào? Khi mọi chuỗi đều không giảm trên các cột đó, mà "không giảm" chỉ cần kiểm tra **từng cặp liền kề** `ci, ci+1`.
- Vậy định nghĩa quan hệ: cột `i` **được phép đứng ngay trước** cột `j` (với `i < j`) nếu `row[i] <= row[j]` ở **mọi** chuỗi. Bài toán trở thành: tìm dãy con dài nhất các cột mà mỗi cặp liền kề thỏa quan hệ trên. Đây chính là **dãy con tăng dài nhất (LIS)**, chỉ khác là phép so sánh "nhỏ hơn hoặc bằng" được thay bằng "nhỏ hơn hoặc bằng ở mọi hàng cùng lúc".
- Vì phép so sánh mới chỉ là **thứ tự bộ phận** (hai cột có thể không so sánh được), mẹo LIS O(m log m) bằng tìm kiếm nhị phân không còn dùng được. Ta dùng DP O(m²) cổ điển, mỗi lần so sánh tốn O(n).
- Điểm tinh tế: chỉ kiểm tra cặp **liền kề trong dãy giữ lại**, không phải cặp liền kề trong chuỗi gốc. Tính bắc cầu của `<=` đảm bảo cả chuỗi không giảm.

### Kiến thức cần có trước

- Quy hoạch động "kết thúc tại vị trí j" của bài [300. Longest Increasing Subsequence](#p0300).
- Tư duy "bù": tối thiểu phần xóa = tổng trừ tối đa phần giữ.
- Hai bài trước trong chuỗi: [944. Delete Columns to Make Sorted](04-xu-ly-chuoi.md#p0944) và [955. Delete Columns to Make Sorted II](04-xu-ly-chuoi.md#p0955).

### Ý tưởng và sơ đồ

Với `strs = ["babca", "bbazb"]` (5 cột), kiểm tra quan hệ "được đứng trước" giữa các cột rồi lấy chuỗi dài nhất:

```mermaid
flowchart LR
    C0["cột 0<br/>b / b"] --> C3["cột 3<br/>c / z"]
    C1["cột 1<br/>a / b"] --> C3
    C1 --> C4["cột 4<br/>a / b"]
    C2["cột 2<br/>b / a"] --> C3
```

Chỉ có các cạnh hợp lệ được vẽ (ví dụ `0 → 3` vì `b <= c` và `b <= z`; còn `3 → 4` bị loại vì `c > a`). Không có chuỗi nào dài hơn 2 (như cột `0, 3` hoặc `1, 4`), nên phải xóa `5 - 2 = 3` cột.

Công thức chuyển trạng thái:

```mermaid
flowchart TD
    J["Xét cột j, best[j] = 1"] --> I["Với mỗi i < j"]
    I --> Q{"Mọi chuỗi có<br/>row[i] <= row[j]?"}
    Q -- "Có" --> U["best[j] = max(best[j], best[i] + 1)"]
    Q -- "Không" --> SK["Bỏ qua i"]
    U --> I
    SK --> I
```

### Các bước giải

1. Đặt `m` là độ dài chuỗi, `best[j] = 1` cho mọi cột.
2. Với mỗi `j` và mỗi `i < j`: nếu mọi chuỗi có `row[i] <= row[j]`, cập nhật `best[j] = max(best[j], best[i] + 1)`.
3. Trả về `m - max(best)`.

### Độ phức tạp

- **Thời gian:** O(m² · n), m² cặp cột, mỗi cặp kiểm tra n chuỗi.
- **Bộ nhớ:** O(m) cho mảng `best`.

### Sau bài này bạn nên biết

- Nhiều bài "xóa ít nhất" là bài "giữ nhiều nhất" trá hình; hãy luôn thử lật ngược.
- LIS không chỉ dành cho số: bất kỳ quan hệ thứ tự nào kiểm tra được giữa hai phần tử đều dùng được DP O(n²).
- Khi quan hệ chỉ là thứ tự bộ phận (như so sánh nhiều chiều), mẹo tìm kiếm nhị phân của LIS thường không áp dụng được, trừ khi có cách sắp xếp đặc biệt như [354. Russian Doll Envelopes](#p0354).
- Cắt tỉa nhỏ: chỉ kiểm tra cặp `(i, j)` khi `best[i] + 1 > best[j]`, đỡ được nhiều phép so sánh.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](#p0300): bài gốc của mẫu DP này, có thêm lời giải O(n log n).
- [354. Russian Doll Envelopes](#p0354): LIS hai chiều, sắp xếp khéo để quay về LIS một chiều.
- [368. Largest Divisible Subset](#p0368): cùng khung DP "chuỗi dài nhất" với quan hệ chia hết.
- [955. Delete Columns to Make Sorted II](04-xu-ly-chuoi.md#p0955): biến thể yêu cầu các chuỗi được sắp xếp với nhau, giải bằng tham lam.

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Array, Dynamic Programming, String)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, String)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Dynamic Programming, String)
- [474. Ones and Zeroes](#p0474) (Array, Dynamic Programming, String)
- [691. Stickers to Spell Word](#p0691) (Array, Dynamic Programming, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, String)

---

## <a id="p0975"></a>975. Odd Even Jump

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Stack, Sorting, Monotonic Stack, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/odd-even-jump/) · [Lời giải 4 ngôn ngữ](../../hard/0975-odd-even-jump/)

### Bài toán hỏi gì

Từ một vị trí xuất phát, ta nhảy dần sang phải theo hai luật xen kẽ. Lần nhảy thứ 1, 3, 5, ... (lần lẻ) tới ô có giá trị **nhỏ nhất mà vẫn ≥** giá trị hiện tại; lần nhảy thứ 2, 4, 6, ... (lần chẵn) tới ô có giá trị **lớn nhất mà vẫn ≤** giá trị hiện tại; nếu nhiều ô cùng thỏa thì chọn ô bên trái nhất. Đếm số vị trí xuất phát đi được tới ô cuối.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từ mỗi điểm xuất phát, mỗi bước quét bên phải để tìm đích: O(n²) cho mỗi lần nhảy, tổng có thể O(n³). Quá chậm với n = 2·10⁴.
- **Tách thành hai câu hỏi độc lập:**
  1. *Từ ô `i`, lần nhảy lẻ/chẵn đi tới đâu?* Câu trả lời không phụ thuộc vào việc ta đến `i` bằng cách nào. Gọi là `higher[i]` và `lower[i]`.
  2. *Đứng ở `i` với lượt nhảy lẻ (hoặc chẵn) sắp tới, có tới được đích không?* Đây là quy hoạch động trên hai trạng thái.
- **Câu hỏi 2 dễ:** `odd[i] = even[higher[i]]`, `even[i] = odd[lower[i]]`, ô cuối đúng cho cả hai. Vì mọi bước nhảy đều sang phải, điền từ phải sang trái là đủ.
- **Câu hỏi 1 là phần khó.** "Giá trị nhỏ nhất ≥ x ở bên phải, ưu tiên chỉ số nhỏ" gợi ý cây tìm kiếm có thứ tự (TreeMap) duyệt từ phải sang. Nhưng có một mẹo không cần TreeMap: **sắp xếp chỉ số theo `(giá trị, chỉ số)`**. Trong thứ tự này, đích nhảy lẻ của `i` chính là phần tử **đầu tiên đứng sau `i` trong thứ tự sắp xếp mà cũng nằm bên phải `i`**. Đây đúng là bài "phần tử lớn hơn kế tiếp" trên một dãy mới, giải bằng **ngăn xếp đơn điệu**.
- Với lần nhảy chẵn, sắp theo `(-giá trị, chỉ số)` và chạy lại cùng hàm.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu cho bài "phần tử lớn hơn kế tiếp".
- Sắp xếp với khóa kép `(giá trị, chỉ số)` để xử lý trường hợp bằng nhau.
- Quy hoạch động nhiều trạng thái (ở đây: lượt lẻ / lượt chẵn).

### Ý tưởng và sơ đồ

Tìm `higher` cho `arr = [10, 13, 12, 14, 15]`. Thứ tự chỉ số sau khi sắp theo `(giá trị, chỉ số)` là `0, 2, 1, 3, 4`. Ngăn xếp giữ các chỉ số **đang chờ đích**; khi chỉ số `j` tới, nó là đích của mọi chỉ số đang chờ nhỏ hơn `j`:

```mermaid
flowchart LR
    A["j = 0<br/>stack: 0"] --> B["j = 2: pop 0<br/>higher[0] = 2<br/>stack: 2"]
    B --> C["j = 1: 2 > 1, không pop<br/>stack: 2, 1"]
    C --> D["j = 3: pop 1, pop 2<br/>higher[1] = 3, higher[2] = 3"]
    D --> E["j = 4: pop 3<br/>higher[3] = 4"]
```

Ngăn xếp luôn giảm dần từ đáy lên đỉnh, nên "pop khi đỉnh < j" lấy ra đúng những chỉ số nằm bên trái `j`. Chỉ số 1 (giá trị 13) không nhảy được tới 12 dù 12 đứng sau trong thứ tự giá trị, vì 12 lại nằm bên trái nó.

Sau đó điền hai trạng thái từ phải sang trái:

```mermaid
flowchart TD
    I["Ô i"] --> O{"Lượt lẻ: có higher[i]?"}
    O -- "Có" --> O2["odd[i] = even[higher[i]]"]
    O -- "Không" --> O3["odd[i] = false"]
    I --> E{"Lượt chẵn: có lower[i]?"}
    E -- "Có" --> E2["even[i] = odd[lower[i]]"]
    E -- "Không" --> E3["even[i] = false"]
    O2 --> R(["Đáp án: số i có odd[i] đúng"])
```

Mọi hành trình đều bắt đầu bằng lần nhảy thứ nhất (lẻ), nên chỉ đếm `odd[i]`.

### Các bước giải

1. Sắp các chỉ số theo `(arr[i], i)`, chạy ngăn xếp đơn điệu để có `higher`.
2. Sắp theo `(-arr[i], i)`, chạy lại để có `lower`.
3. Đặt `odd[n-1] = even[n-1] = true`; với `i` từ `n - 2` về 0, áp dụng hai công thức chuyển.
4. Đếm số `i` có `odd[i]` đúng.

### Độ phức tạp

- **Thời gian:** O(n log n) cho hai lần sắp xếp; ngăn xếp và quy hoạch động là O(n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi một quá trình có "luật bước tiếp" cố định cho từng ô, hãy **tính trước đích của mỗi ô**, rồi làm quy hoạch động trên đồ thị đó.
- Trạng thái quy hoạch động phải chứa **đủ thông tin cho bước tiếp theo**: ở đây là vị trí cộng với tính chẵn lẻ của lượt nhảy.
- Mẹo "sắp xếp chỉ số theo giá trị rồi dùng ngăn xếp đơn điệu" thay được TreeMap cho câu hỏi "giá trị gần nhất ở bên phải".
- Khóa phụ là chỉ số giải quyết luật "bằng nhau thì chọn bên trái nhất". Với lần nhảy chẵn, chỉ đảo dấu giá trị, **không** đảo chỉ số.

### Bài nâng cao gợi ý

- [496. Next Greater Element I](07-ngan-xep.md#p0496): bài nhập môn của ngăn xếp đơn điệu.
- [739. Daily Temperatures](07-ngan-xep.md#p0739): "phần tử lớn hơn kế tiếp" trả về khoảng cách, cùng khuôn ngăn xếp.
- [1340. Jump Game V](#p1340): nhảy trên mảng với ràng buộc giá trị, kết hợp ngăn xếp đơn điệu và quy hoạch động.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [456. 132 Pattern](07-ngan-xep.md#p0456) (Array, Monotonic Stack, Ordered Set, Stack)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Monotonic Stack, Sorting, Stack)
- [768. Max Chunks To Make Sorted II](07-ngan-xep.md#p0768) (Array, Monotonic Stack, Sorting, Stack)
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769) (Array, Monotonic Stack, Sorting, Stack)

---

## <a id="p0983"></a>983. Minimum Cost For Tickets

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-for-tickets/) · [Lời giải 4 ngôn ngữ](../../medium/0983-minimum-cost-for-tickets/)

### Bài toán hỏi gì

Bạn đi du lịch vào một số ngày trong năm (đã sắp xếp, từ 1 tới 365). Có ba loại vé dùng được 1, 7 hoặc 30 ngày liên tiếp với giá cho trước. Tìm tổng chi phí nhỏ nhất để mọi ngày đi đều có vé.

### Cách nghĩ

- **Ngây thơ:** với mỗi ngày đi, thử cả ba loại vé rồi đệ quy: số nhánh nhân ba mỗi bước, cấp số mũ.
- **Có bài toán con lặp lại:** "chi phí nhỏ nhất để phủ mọi ngày đi tới ngày `d`" chỉ phụ thuộc vào `d`, không phụ thuộc vào cách ta đã mua vé trước đó. Đó là dấu hiệu của **quy hoạch động**.
- **Định nghĩa trạng thái:** `dp[d]` = chi phí nhỏ nhất phủ mọi ngày đi trong `1..d`.
- **Câu hỏi chìa khóa:** ngày `d` (nếu là ngày đi) được phủ bởi vé nào? Xét **vé cuối cùng** phủ ngày `d`. Có thể giả sử vé đó **kết thúc đúng ngày `d`**: các ngày sau `d` không ảnh hưởng `dp[d]`, nên dời cửa sổ vé về kết thúc tại `d` vẫn phủ ngày `d` và chỉ phủ thêm ngày trước. Vậy ba lựa chọn:
  - vé 1 ngày: `dp[d - 1] + costs[0]`;
  - vé 7 ngày phủ `d-6..d`: `dp[d - 7] + costs[1]`;
  - vé 30 ngày phủ `d-29..d`: `dp[d - 30] + costs[2]`.
- **Ngày không đi:** không cần mua gì, `dp[d] = dp[d - 1]`.
- Lưu ý: vé dài hơn có thể **rẻ hơn** vé ngắn; lấy `min` cả ba thì không cần lập luận riêng cho trường hợp này.

### Kiến thức cần có trước

- Quy hoạch động từ dưới lên một chiều, như [70. Climbing Stairs](#p0070).
- Kỹ thuật "xét lựa chọn cuối cùng" để viết công thức truy hồi.

### Ý tưởng và sơ đồ

Sự phụ thuộc của `dp[d]` khi `d` là ngày đi:

```mermaid
flowchart LR
    A["dp[d - 1]"] -- "+ vé 1 ngày" --> D["dp[d] = min"]
    B["dp[d - 7]"] -- "+ vé 7 ngày" --> D
    C["dp[d - 30]"] -- "+ vé 30 ngày" --> D
```

Chỉ số âm được kẹp về 0 (`dp[0] = 0`: chưa có ngày nào cần phủ). Ví dụ `days = [1, 4, 6, 7, 8, 20]`, giá `[2, 7, 15]`:

```mermaid
flowchart LR
    D1["d=1<br/>dp=2"] --> D4["d=4<br/>min(2+2, 0+7)<br/>dp=4"]
    D4 --> D6["d=6<br/>min(4+2, 7)<br/>dp=6"]
    D6 --> D7["d=7<br/>min(6+2, 7)<br/>dp=7"]
    D7 --> D8["d=8<br/>min(7+2, dp[1]+7)<br/>dp=9"]
    D8 --> D20["d=20<br/>min(9+2, dp[13]+7)<br/>dp=11"]
```

Đáp án 11: vé 7 ngày cho ngày 1–7, vé 1 ngày cho ngày 8 và ngày 20 (hoặc tương đương).

### Các bước giải

1. Tạo `dp` kích thước `ngày cuối + 1`, toàn 0; đưa các ngày đi vào một tập hợp.
2. Với `d` từ 1 tới ngày cuối: nếu không phải ngày đi thì `dp[d] = dp[d - 1]`; ngược lại lấy min của ba lựa chọn (chỉ số âm kẹp về 0).
3. Trả về `dp[ngày cuối]`.

### Độ phức tạp

- **Thời gian:** O(D), D là ngày đi cuối cùng (≤ 365).
- **Bộ nhớ:** O(D).

### Sau bài này bạn nên biết

- Mẫu "**lựa chọn cuối cùng**": để viết truy hồi, hỏi xem quyết định cuối cùng phủ phần tử hiện tại là gì.
- Lập luận "dời về cuối" (vé kết thúc đúng ngày `d`) giúp giảm số lựa chọn từ nhiều xuống ba.
- Khi miền chỉ số nhỏ (365 ngày), quy hoạch động theo **ngày lịch** đơn giản hơn theo **chỉ số trong mảng days**; nếu miền lớn, chuyển sang quy hoạch động theo chỉ số và dùng hai con trỏ tìm ngày đầu tiên ngoài vùng vé.

### Bài nâng cao gợi ý

- [322. Coin Change](#p0322): chọn "đồng xu cuối cùng" để có truy hồi min, cùng khuôn với bài này.
- [198. House Robber](#p0198): quy hoạch động một chiều với lựa chọn phụ thuộc vào vài trạng thái trước.
- [70. Climbing Stairs](#p0070): bài nhập môn của truy hồi "bước cuối cùng".

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1000"></a>1000. Minimum Cost to Merge Stones

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-merge-stones/) · [Lời giải 4 ngôn ngữ](../../hard/1000-minimum-cost-to-merge-stones/)

### Bài toán hỏi gì

Các đống đá xếp thành một hàng. Mỗi bước gộp **đúng** `k` đống liền kề thành một đống, với chi phí bằng tổng số đá của chúng. Tìm tổng chi phí nhỏ nhất để còn lại một đống, hoặc `-1` nếu không thể.

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự gộp, số trạng thái tăng theo hàm mũ.
- **Điều kiện khả thi trước tiên:** mỗi bước biến k đống thành 1, tức giảm `k − 1` đống. Đi từ n xuống 1 cần `(n − 1) % (k − 1) == 0`. Nếu không, trả `-1` ngay.
- **Nhận dạng quy hoạch động khoảng:** mỗi đống cuối cùng luôn đến từ một **đoạn liên tiếp** các đống ban đầu. Câu hỏi "gộp đoạn `[i..j]` tốn bao nhiêu" có cấu trúc con tối ưu: chia đoạn ra rồi kết hợp. Với k = 2 đây gần như bài "nhân dãy ma trận".
- **Khó khăn:** với k > 2, một đoạn không nhất thiết gộp được thành 1 đống. Vậy định nghĩa trạng thái khéo léo: `dp[i][j]` = chi phí nhỏ nhất để **nén đoạn `[i..j]` xuống ít đống nhất có thể**. Đoạn độ dài L nén được xuống `(L − 1) % (k − 1) + 1` đống, và không bao giờ ít hơn.
- **Cách chia:** nhìn đống **đầu tiên** của kết quả. Nó đến từ một tiền tố `[i..mid]` nén thành đúng 1 đống, đòi hỏi `(mid − i) % (k − 1) == 0`, nên `mid` nhảy từng bước `k − 1`. Phần còn lại `[mid+1..j]` nén độc lập: `dp[i][mid] + dp[mid+1][j]`.
- **Bước gộp cuối:** nếu cả đoạn gộp được thành 1 đống, lần gộp cuối cùng gom k đống chứa **toàn bộ** đá của đoạn, nên cộng tổng đoạn (lấy từ tổng tiền tố). Chi phí này như nhau dù chia cách nào, nên cộng **sau** khi lấy min.

### Kiến thức cần có trước

- Quy hoạch động khoảng: duyệt theo độ dài đoạn tăng dần.
- Tổng tiền tố để lấy tổng đoạn trong O(1).
- Lập luận bất biến "mỗi bước giảm k − 1 đống".

### Ý tưởng và sơ đồ

Phụ thuộc của một ô `dp[i][j]` (ví dụ k = 3): các cách tách tiền tố nén thành 1 đống.

```mermaid
flowchart TD
    D["dp[i][j]"] --> S1["dp[i][i] + dp[i+1][j]<br/>(mid = i)"]
    D --> S2["dp[i][i+2] + dp[i+3][j]<br/>(mid = i + k - 1)"]
    D --> S3["dp[i][i+4] + dp[i+5][j]<br/>(mid = i + 2(k - 1))"]
    D --> P{"(j - i) % (k - 1) == 0?"}
    P -- "Có" --> A["Cộng thêm tổng stones[i..j]"]
```

Ví dụ `stones = [3, 2, 4, 1]`, `k = 2` (đáp án 20):

```mermaid
flowchart LR
    A["3 2 4 1"] -- "gộp 3,2: +5" --> B["5 4 1"]
    B -- "gộp 4,1: +5" --> C["5 5"]
    C -- "gộp 5,5: +10" --> D(["10, tổng chi phí 20"])
```

Bảng `dp` được lấp theo độ dài đoạn tăng dần, nên khi tính một đoạn, mọi đoạn con đã có kết quả.

### Các bước giải

1. Nếu `(n − 1) % (k − 1) != 0` trả `-1`.
2. Lập tổng tiền tố.
3. Với độ dài `L` từ `k` tới `n`, mỗi điểm đầu `i` (điểm cuối `j = i + L − 1`): `dp[i][j] = min` của `dp[i][mid] + dp[mid+1][j]` với `mid = i, i + k − 1, ...` nhỏ hơn `j`.
4. Nếu `(L − 1) % (k − 1) == 0`, cộng tổng `stones[i..j]`.
5. Trả `dp[0][n−1]`. Các đoạn ngắn hơn `k` có chi phí 0 (không gộp được gì).

### Độ phức tạp

- **Thời gian:** O(n³ / k): O(n²) đoạn, mỗi đoạn O(n / k) điểm chia.
- **Bộ nhớ:** O(n²).

### Sau bài này bạn nên biết

- **Kiểm tra bất biến trước** (số đống giảm k − 1 mỗi bước) giúp loại ca vô nghiệm và gợi ý bước nhảy `k − 1` của điểm chia.
- Khi một đoạn không luôn đạt được trạng thái "hoàn chỉnh", hãy định nghĩa `dp` là "tốt nhất có thể" và tính số đống còn lại bằng công thức, thay vì thêm chiều thứ ba.
- Tách chi phí **phụ thuộc cách chia** (cộng trong min) khỏi chi phí **cố định** (tổng đoạn, cộng ngoài min).
- Phiên bản 3 chiều `dp[i][j][m]` (nén `[i..j]` thành m đống) dễ nghĩ hơn và cũng đúng; bản 2 chiều là tối ưu hóa của nó.

### Bài nâng cao gợi ý

- [312. Burst Balloons](#p0312): quy hoạch động khoảng kinh điển, chọn phần tử xử lý cuối cùng.
- [1039. Minimum Score Triangulation of Polygon](#p1039): quy hoạch động khoảng trên đa giác.
- [1547. Minimum Cost to Cut a Stick](#p1547): chi phí mỗi bước bằng độ dài đoạn, rất giống cách cộng tổng đoạn ở đây.
- [1130. Minimum Cost Tree From Leaf Values](07-ngan-xep.md#p1130): quy hoạch động khoảng, cũng có lời giải tham lam bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Prefix Sum)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](03-cua-so-truot.md#p0689) (Array, Dynamic Programming, Prefix Sum)
- [813. Largest Sum of Averages](#p0813) (Array, Dynamic Programming, Prefix Sum)
- [1140. Stone Game II](#p1140) (Array, Dynamic Programming, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](#p1444) (Array, Dynamic Programming, Prefix Sum)
- [1524. Number of Sub-arrays With Odd Sum](18-mang-cong-don-va-cay-fenwick.md#p1524) (Array, Dynamic Programming, Prefix Sum)

---

## <a id="p1014"></a>1014. Best Sightseeing Pair

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/best-sightseeing-pair/) · [Lời giải 4 ngôn ngữ](../../medium/1014-best-sightseeing-pair/)

### Bài toán hỏi gì

Mỗi điểm tham quan có một giá trị. Điểm số của cặp `i < j` là `values[i] + values[j] + i - j` (giá trị cộng lại, trừ đi khoảng cách). Tìm điểm số lớn nhất của một cặp.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp, O(n²). Với n tới 5 · 10⁴ thì quá chậm.
- **Câu hỏi then chốt:** biểu thức có thể **tách** thành phần chỉ phụ thuộc `i` và phần chỉ phụ thuộc `j` không? Có: `(values[i] + i) + (values[j] - j)`.
- Khi đã tách được, cố định điểm phải `j`, phần `values[j] - j` là hằng số; ta chỉ cần điểm trái `i < j` có `values[i] + i` **lớn nhất**. Giá trị lớn nhất này cập nhật được dần dần khi quét từ trái sang, giống hệt bài mua bán cổ phiếu [121. Best Time to Buy and Sell Stock](#p0121) (giữ giá thấp nhất đã thấy).
- Có thể nhìn bài này như quy hoạch động một chiều: `bestLeft[j] = max(bestLeft[j - 1], values[j - 1] + j - 1)`, nhưng vì chỉ cần giá trị trước nên một biến là đủ.

### Kiến thức cần có trước

- Kỹ thuật "giữ cực trị của tiền tố" khi quét mảng, như [121. Best Time to Buy and Sell Stock](#p0121).
- Biến đổi đại số để tách biến trong biểu thức hai chỉ số.

### Ý tưởng và sơ đồ

Ví dụ `values = [8, 1, 5, 2, 6]`:

```mermaid
flowchart LR
    S["bestLeft = 8 + 0 = 8<br/>best = 0"] --> J1["j = 1: 8 + 1 - 1 = 8<br/>best = 8<br/>bestLeft = max(8, 2) = 8"]
    J1 --> J2["j = 2: 8 + 5 - 2 = 11<br/>best = 11<br/>bestLeft = max(8, 7) = 8"]
    J2 --> J3["j = 3: 8 + 2 - 3 = 7<br/>best = 11<br/>bestLeft = max(8, 5) = 8"]
    J3 --> J4["j = 4: 8 + 6 - 4 = 10<br/>best = 11"]
    J4 --> R(["Kết quả 11"])
```

Thứ tự hai thao tác trong mỗi bước quan trọng:

```mermaid
flowchart TD
    A["Đứng tại j"] --> B["best = max(best, bestLeft + values[j] - j)<br/>bestLeft chỉ chứa các i < j"]
    B --> C["bestLeft = max(bestLeft, values[j] + j)<br/>j trở thành ứng viên cho các điểm sau"]
    C --> D["Sang j + 1"]
```

### Các bước giải

1. Đặt `bestLeft = values[0]` (tức `values[0] + 0`) và `best = 0`.
2. Với `j` từ 1 tới `n - 1`: cập nhật `best` bằng `bestLeft + values[j] - j`.
3. Sau đó cập nhật `bestLeft` bằng `values[j] + j`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **tách biến**: biểu thức dạng `f(i) + g(j)` với `i < j` luôn giải được trong một lượt bằng cách giữ `max f` của tiền tố.
- Cập nhật kết quả **trước**, cập nhật cực trị tiền tố **sau**, để đảm bảo `i < j` (không ghép một điểm với chính nó).
- Nhiều bài "quy hoạch động" một chiều thực chất chỉ là giữ một giá trị chạy; nhận ra điều này giúp mã ngắn và bộ nhớ O(1).

### Bài nâng cao gợi ý

- [121. Best Time to Buy and Sell Stock](#p0121): cùng mẫu giữ cực trị tiền tố, phiên bản kinh điển nhất.
- [2016. Maximum Difference Between Increasing Elements](11-tham-lam.md#p2016): gần như [121. Best Time to Buy and Sell Stock](#p0121), luyện tập lại cùng ý tưởng.
- [1131. Maximum of Absolute Value Expression](05-toan-va-bit.md#p1131): phá dấu giá trị tuyệt đối thành nhiều trường hợp, mỗi trường hợp là một bài tách biến như bài này.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1027"></a>1027. Longest Arithmetic Subsequence

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-arithmetic-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/1027-longest-arithmetic-subsequence/)

### Bài toán hỏi gì

Tìm độ dài của dãy con dài nhất (giữ thứ tự ban đầu, không cần liền kề) mà hai phần tử liên tiếp luôn chênh nhau cùng một lượng, tức là một cấp số cộng.

### Cách nghĩ

- **Ngây thơ 1:** thử mọi dãy con, kiểm tra từng cái: O(2ⁿ), không khả thi.
- **Ngây thơ 2:** chọn hai phần tử đầu tiên (định ra công sai), rồi tham lam tìm phần tử kế tiếp phía sau. Có O(n²) cặp, mỗi cặp kéo dài tới O(n): O(n³) nếu không có chỉ mục hỗ trợ.
- **Câu hỏi then chốt:** một cấp số cộng được xác định bởi gì? Bởi **phần tử cuối** và **công sai**. Nếu bỏ phần tử cuối, phần còn lại vẫn là cấp số cộng **cùng công sai**, kết thúc tại phần tử đứng ngay trước. Đây là cấu trúc con tối ưu, dấu hiệu của DP.
- Định nghĩa `dp[i][d]` = độ dài dãy dài nhất kết thúc tại `i` với công sai `d`. Với mọi `j < i`, đặt `d = nums[i] - nums[j]`:
  `dp[i][d] = dp[j][d] + 1`, trong đó nếu `dp[j][d]` chưa có thì coi là 1 (chỉ riêng `nums[j]`), nên cặp `(j, i)` có độ dài 2.
- Công sai có thể âm và phân bố thưa, nên mỗi chỉ số giữ **một bảng băm** từ công sai sang độ dài. (Vì giá trị nằm trong khoảng nhỏ, cũng có thể dùng mảng với độ lệch cố định.)

### Kiến thức cần có trước

- DP trên dãy con kiểu "kết thúc tại `i`", như [300. Longest Increasing Subsequence](#p0300).
- Bảng băm làm chiều thứ hai của bảng DP khi khóa thưa ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).

### Ý tưởng và sơ đồ

Với `nums = [20, 1, 15, 3, 10, 5, 8]`, đáp án là dãy `20, 15, 10, 5` (công sai -5). Chuỗi cập nhật cho công sai `-5`:

```mermaid
flowchart LR
    A["i=0: 20"] -- "d = -5" --> B["i=2: 15<br/>dp[2][-5] = 2"]
    B -- "d = -5" --> C["i=4: 10<br/>dp[4][-5] = 3"]
    C -- "d = -5" --> D["i=5: 5<br/>dp[5][-5] = 4"]
```

Tại mỗi cặp `(j, i)` ta chỉ đọc **một ô** của `dp[j]`, đúng ô có cùng công sai:

```mermaid
flowchart TD
    S["Cặp j < i"] --> D["d = nums[i] - nums[j]"]
    D --> Q{"dp[j] có khóa d?"}
    Q -- "Có" --> E["len = dp[j][d] + 1<br/>(nối dài dãy kết thúc ở j)"]
    Q -- "Không" --> P["len = 2<br/>(cặp mới j, i)"]
    E --> U["dp[i][d] = max(dp[i][d], len)<br/>cập nhật đáp án"]
    P --> U
```

Lưu ý phải lấy `max` khi ghi `dp[i][d]`: với giá trị lặp lại, nhiều `j` khác nhau cho cùng một `d`.

### Các bước giải

1. Tạo bảng băm rỗng cho mỗi chỉ số; đáp án ban đầu là `min(n, 2)`.
2. Duyệt mọi cặp `j < i`, tính `d` và `len = dp[j].get(d, 1) + 1`.
3. Ghi `dp[i][d]` bằng giá trị lớn hơn giữa giá trị cũ và `len`; cập nhật đáp án.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n²) cặp, mỗi cặp thao tác bảng băm trung bình O(1).
- **Bộ nhớ:** O(n²) trong trường hợp xấu nhất cho các bảng băm.

### Sau bài này bạn nên biết

- Khi trạng thái "kết thúc tại `i`" chưa đủ để nối dài, hãy **thêm chiều** cho trạng thái (ở đây là công sai).
- Chiều thêm vào thưa hoặc có giá trị âm thì dùng bảng băm; nếu miền nhỏ thì dùng mảng với độ lệch để nhanh hơn.
- Giá trị mặc định là chỗ dễ sai: "chưa có" nghĩa là dãy chỉ có `nums[j]` (độ dài 1), nên cặp mới có độ dài 2.
- Công sai 0 (các phần tử bằng nhau) cũng là cấp số cộng hợp lệ.

### Bài nâng cao gợi ý

- [1218. Longest Arithmetic Subsequence of Given Difference](#p1218): công sai cố định, nên DP chỉ cần một bảng băm theo giá trị, O(n).
- [446. Arithmetic Slices II - Subsequence](#p0446): đếm **số** dãy con cấp số cộng thay vì tìm dãy dài nhất, cùng bảng `dp[i][d]`.
- [413. Arithmetic Slices](#p0413): phiên bản đoạn con liên tiếp, DP một chiều.
- [300. Longest Increasing Subsequence](#p0300): mẫu DP "kết thúc tại `i`" gốc của bài này.

### Bài liên quan (cùng tag)

- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Hash Table)
- [1477. Find Two Non-overlapping Sub-arrays Each With Target Sum](#p1477) (Array, Binary Search, Dynamic Programming, Hash Table)
- [2008. Maximum Earnings From Taxi](#p2008) (Array, Binary Search, Dynamic Programming, Hash Table)
- [139. Word Break](#p0139) (Array, Dynamic Programming, Hash Table)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, Hash Table)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table)

---

## <a id="p1035"></a>1035. Uncrossed Lines

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Longest Common Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/uncrossed-lines/) · [Lời giải 4 ngôn ngữ](../../medium/1035-uncrossed-lines/)

### Bài toán hỏi gì

Hai mảng số được viết trên hai đường thẳng song song. Được nối hai số **bằng nhau** ở hai đường bằng đoạn thẳng, nhưng các đoạn không được cắt nhau hay chung đầu mút. Hỏi nối được nhiều nhất bao nhiêu đoạn.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập đoạn nối có thể, kiểm tra không cắt nhau. Số tập là mũ, không khả thi.
- **Câu hỏi then chốt:** khi nào hai đoạn **không cắt nhau**? Đoạn nối `(i1, j1)` và `(i2, j2)` không cắt nhau khi và chỉ khi thứ tự hai đầu cùng chiều: `i1 < i2` kéo theo `j1 < j2`.
- Vậy một tập đoạn hợp lệ chính là việc chọn ra một dãy chỉ số tăng ở mảng trên và một dãy chỉ số tăng ở mảng dưới với các giá trị **bằng nhau từng cặp**. Đó đúng là một **dãy con chung**! Bài toán trở thành **dãy con chung dài nhất (LCS)** của hai mảng.
- Nhận ra "bài cũ đội lốt mới" là kỹ năng quan trọng: đề nói về đoạn thẳng và hình học, nhưng ràng buộc "không cắt nhau" chỉ là "giữ thứ tự".
- LCS giải bằng quy hoạch động: `dp[i][j]` là đáp án cho `i` phần tử đầu của `nums1` và `j` phần tử đầu của `nums2`. Xét hai phần tử cuối: bằng nhau thì nối chúng, `dp[i−1][j−1] + 1`; khác nhau thì một trong hai không được dùng, `max(dp[i−1][j], dp[i][j−1])`.
- Mỗi hàng chỉ phụ thuộc hàng trước, nên nén còn **một mảng** cộng một biến lưu giá trị "đường chéo".

### Kiến thức cần có trước

- Dãy con (không cần liên tiếp) và dãy con chung.
- Quy hoạch động hai chiều trên hai chuỗi/mảng ([72. Edit Distance](#p0072)).
- Kỹ thuật nén bảng DP còn một hàng.

### Ý tưởng và sơ đồ

Phụ thuộc của một ô trong bảng DP:

```mermaid
flowchart TD
    D["dp[i−1][j−1]<br/>(đường chéo)"] -- "nums1[i−1] == nums2[j−1]<br/>cộng 1" --> C["dp[i][j]"]
    U["dp[i−1][j]<br/>(bỏ nums1[i−1])"] -- "khác nhau: lấy max" --> C
    L["dp[i][j−1]<br/>(bỏ nums2[j−1])"] -- "khác nhau: lấy max" --> C
```

Ví dụ `nums1 = [1, 4, 2]`, `nums2 = [1, 2, 4]`: nối `1–1`, sau đó chỉ nối được **một** trong hai `4–4` hoặc `2–2`, vì hai đoạn đó cắt nhau (thứ tự 4, 2 ở trên ngược với 2, 4 ở dưới).

```mermaid
flowchart LR
    subgraph TREN["nums1"]
        A1["1"] --- A2["4"] --- A3["2"]
    end
    subgraph DUOI["nums2"]
        B1["1"] --- B2["2"] --- B3["4"]
    end
    A1 -. "nối" .-> B1
    A2 -. "nối (chọn 1 trong 2)" .-> B3
```

Đáp án là 2 = độ dài LCS của `[1,4,2]` và `[1,2,4]`.

### Các bước giải

1. Tạo mảng `dp` gồm `len(nums2) + 1` số 0.
2. Với mỗi `a` trong `nums1`: đặt `diag = 0`, duyệt `j` từ 1 tới `len(nums2)`:
   - lưu `above = dp[j]` (giá trị hàng trước);
   - nếu `a == nums2[j−1]` thì `dp[j] = diag + 1`, ngược lại `dp[j] = max(dp[j], dp[j−1])`;
   - `diag = above`.
3. Trả về `dp[len(nums2)]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô bảng tính một lần.
- **Bộ nhớ:** O(n), chỉ giữ một hàng.

### Sau bài này bạn nên biết

- Ràng buộc "không cắt nhau / giữ thứ tự" giữa hai dãy thường là **LCS** trá hình.
- Công thức LCS: khớp thì đi chéo cộng 1, không khớp thì bỏ một bên và lấy max.
- Khi nén DP còn một hàng, phải lưu giá trị đường chéo **trước khi** ghi đè; quên bước này là lỗi phổ biến nhất.

### Bài nâng cao gợi ý

- [1143. Longest Common Subsequence](#p1143): bài gốc trên chuỗi, công thức giống hệt.
- [583. Delete Operation for Two Strings](#p0583): số thao tác xoá suy ra trực tiếp từ LCS.
- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718): khác biệt quan trọng, đoạn con **liên tiếp** thay vì dãy con.
- [1458. Max Dot Product of Two Subsequences](#p1458): cùng khung DP hai dãy, nhưng tối ưu tích vô hướng.

### Bài liên quan (cùng tag)

- [1458. Max Dot Product of Two Subsequences](#p1458) (Array, Dynamic Programming, Longest Common Subsequence)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)

---

## <a id="p1039"></a>1039. Minimum Score Triangulation of Polygon

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Triangulation, Polygons · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-score-triangulation-of-polygon/) · [Lời giải 4 ngôn ngữ](../../medium/1039-minimum-score-triangulation-of-polygon/)

### Bài toán hỏi gì

Một đa giác lồi có mỗi đỉnh mang một số, đánh số theo chiều kim đồng hồ. Ta chia đa giác thành các tam giác bằng các đường chéo không cắt nhau; mỗi tam giác tốn chi phí bằng tích ba số ở ba đỉnh. Tìm tổng chi phí nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi cách chia tam giác. Số cách chia là số Catalan, tăng theo hàm mũ, không khả thi khi có vài chục đỉnh.
- **Câu hỏi mở khóa:** có cạnh nào **chắc chắn** thuộc về một tam giác mà ta có thể "neo" vào không? Có: cạnh nối đỉnh đầu `i` và đỉnh cuối `j`. Trong mọi cách chia, cạnh này nằm trong đúng một tam giác, với đỉnh thứ ba `k` nằm giữa `i` và `j`.
- Chọn `k` xong, tam giác `(i, k, j)` cắt đa giác `i..j` thành hai đa giác nhỏ hơn `i..k` và `k..j`, **độc lập** với nhau. Đây là dấu hiệu của **quy hoạch động trên đoạn**: lời giải của đoạn lớn ghép từ các đoạn con, và ta thử mọi điểm chia.
- Không cần quan tâm đường chéo nào được vẽ: việc chọn `k` cho mỗi đoạn đã mô tả trọn vẹn một cách chia.

### Kiến thức cần có trước

- Quy hoạch động cơ bản: định nghĩa trạng thái, công thức truy hồi, thứ tự điền bảng.
- DP trên đoạn: điền bảng theo độ dài đoạn tăng dần.
- Tích ba số tối đa 100 · 100 · 100 = 10⁶, tổng vẫn vừa kiểu int.

### Ý tưởng và sơ đồ

`dp[i][j]` là chi phí nhỏ nhất cho đa giác gồm các đỉnh `i..j`; bằng 0 khi chỉ có hai đỉnh (một cạnh). Với `values = [3, 7, 4, 5]`, xét đoạn đầy đủ `0..3`:

```mermaid
flowchart TD
    F["dp[0][3]: tam giác chứa cạnh (0, 3)"] --> K1["k = 1<br/>dp[0][1] + dp[1][3] + 3·7·5<br/>= 0 + 140 + 105 = 245"]
    F --> K2["k = 2<br/>dp[0][2] + dp[2][3] + 3·4·5<br/>= 84 + 0 + 60 = 144"]
    K1 --> M(["min = 144"])
    K2 --> M
```

Thứ tự phụ thuộc: một đoạn chỉ cần các đoạn ngắn hơn nằm bên trong nó, nên điền theo độ dài tăng dần.

```mermaid
flowchart LR
    L2["Độ dài 2<br/>dp[0][2], dp[1][3]<br/>(một tam giác)"] --> L3["Độ dài 3<br/>dp[0][3]"]
    L3 --> A(["Đáp án dp[0][n-1]"])
```

### Các bước giải

1. Tạo bảng `dp` n × n toàn 0.
2. Với `len = 2..n-1`, với mỗi `i` sao cho `j = i + len < n`:
   - `dp[i][j] = min` trên `k` từ `i+1` tới `j-1` của `dp[i][k] + dp[k][j] + v[i]·v[k]·v[j]`.
3. Trả `dp[0][n-1]`.

### Độ phức tạp

- **Thời gian:** O(n³): O(n²) đoạn, mỗi đoạn thử O(n) điểm chia.
- **Bộ nhớ:** O(n²) cho bảng.

### Sau bài này bạn nên biết

- Mẫu **DP trên đoạn**: trạng thái `(i, j)`, thử mọi điểm chia `k`, điền theo độ dài tăng dần.
- Mẹo "neo" vào một phần tử **bắt buộc có mặt** (ở đây là cạnh `(i, j)`) để biến bài toán tổ hợp thành truy hồi.
- Hai đầu `i`, `j` **được dùng chung** với các đoạn con (`i..k` và `k..j` chung đỉnh `k`), khác với kiểu chia `i..k` và `k+1..j`; nhầm chỗ này là lỗi off-by-one phổ biến.
- Đa giác "vòng" nhưng không cần xử lý vòng: cố định cạnh `(0, n-1)` là đủ.

### Bài nâng cao gợi ý

- [312. Burst Balloons](#p0312): DP trên đoạn với ý tưởng "phần tử bị xử lý cuối cùng" làm điểm chia.
- [1000. Minimum Cost to Merge Stones](#p1000): DP trên đoạn khó hơn với ràng buộc gộp đúng k đống.
- [1547. Minimum Cost to Cut a Stick](#p1547): cùng khuôn mẫu thử mọi điểm cắt trong một đoạn.
- [516. Longest Palindromic Subsequence](#p0516): DP trên đoạn dạng nhẹ, tốt để luyện thứ tự điền bảng.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1043"></a>1043. Partition Array for Maximum Sum

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-array-for-maximum-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1043-partition-array-for-maximum-sum/)

### Bài toán hỏi gì

Chia một mảng thành các đoạn liên tiếp, mỗi đoạn dài không quá `k`. Sau khi chia, mọi phần tử trong một đoạn được thay bằng giá trị lớn nhất của đoạn đó. Tìm tổng lớn nhất có thể đạt được của mảng sau khi thay.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt vạch chia. Với n phần tử có tới 2ⁿ⁻¹ cách (trước khi lọc theo `k`), không khả thi.
- **Câu hỏi mở khóa:** nhìn vào **đoạn cuối cùng**. Nó kết thúc ở phần tử cuối và dài `len` (từ 1 tới `k`). Đóng góp của nó là `len · max(len phần tử cuối)`, còn phần phía trước lại là **cùng bài toán** trên một tiền tố ngắn hơn. Đây là quy hoạch động trên tiền tố.
- `dp[i]` = tổng tốt nhất cho `i` phần tử đầu. Mỗi `dp[i]` chỉ phụ thuộc `dp[i-1] .. dp[i-k]`.
- Mẹo nhỏ: khi mở rộng đoạn cuối sang trái từng phần tử một, cập nhật `peak = max(peak, arr[i - len])` trong O(1), không phải tính lại max của cả đoạn.

### Kiến thức cần có trước

- Quy hoạch động trên tiền tố (kiểu [70. Climbing Stairs](#p0070), [198. House Robber](#p0198)).
- Cách nghĩ "phần tử cuối / quyết định cuối cùng" để lập công thức truy hồi.
- Duy trì max chạy khi mở rộng một đoạn.

### Ý tưởng và sơ đồ

Với `arr = [1, 15, 7, 9, 2, 5, 10]`, `k = 3`, tính `dp[3]` (ba phần tử đầu `1, 15, 7`):

```mermaid
flowchart TD
    D3["dp[3]"] --> A["len = 1: đoạn [7]<br/>dp[2] + 7·1 = 30 + 7 = 37"]
    D3 --> B["len = 2: đoạn [15, 7]<br/>dp[1] + 15·2 = 1 + 30 = 31"]
    D3 --> C["len = 3: đoạn [1, 15, 7]<br/>dp[0] + 15·3 = 0 + 45 = 45"]
    A --> M(["dp[3] = 45"])
    B --> M
    C --> M
```

Phụ thuộc giữa các trạng thái: mỗi ô nhìn về tối đa `k` ô phía trước.

```mermaid
flowchart LR
    P1["dp[i-3]"] -- "đoạn dài 3" --> X["dp[i]"]
    P2["dp[i-2]"] -- "đoạn dài 2" --> X
    P3["dp[i-1]"] -- "đoạn dài 1" --> X
```

Cách chia tối ưu của ví dụ là `[1, 15, 7] [9] [2, 5, 10]`, cho `15·3 + 9 + 10·3 = 84`.

### Các bước giải

1. `dp[0] = 0`.
2. Với `i = 1..n`: đặt `peak = 0`; với `len = 1..min(k, i)`, cập nhật `peak = max(peak, arr[i - len])` và `dp[i] = max(dp[i], dp[i - len] + peak · len)`.
3. Trả `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(n · k).
- **Bộ nhớ:** O(n); có thể giảm còn O(k) bằng mảng vòng.

### Sau bài này bạn nên biết

- Mẫu **"chia mảng thành các đoạn"**: `dp[i] = tốt nhất trên các đoạn cuối arr[j..i)`; rất nhiều bài chia đoạn dùng đúng khuôn này.
- Duyệt `len` từ nhỏ đến lớn (mở rộng sang trái) để giữ được max hoặc tổng của đoạn trong O(1).
- Chỉ số lệch một (`dp` có `n + 1` ô, đoạn là `arr[i-len .. i)`) giúp tránh trường hợp đặc biệt cho tiền tố rỗng.
- Đáp án đề đảm bảo vừa số nguyên 32 bit, và mọi giá trị trung gian đều là tổng của một cách chia hợp lệ nên cũng không vượt quá.

### Bài nâng cao gợi ý

- [132. Palindrome Partitioning II](#p0132): chia chuỗi thành ít đoạn đối xứng nhất, cùng khuôn DP "đoạn cuối".
- [1105. Filling Bookcase Shelves](#p1105): chia sách thành các tầng, chi phí tầng là chiều cao lớn nhất, rất giống bài này.
- [1335. Minimum Difficulty of a Job Schedule](#p1335): chia thành đúng d đoạn, chi phí mỗi đoạn là max, thêm một chiều trạng thái.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): chia thành m đoạn, có thể giải bằng DP hoặc tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1048"></a>1048. Longest String Chain

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Two Pointers, String, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-string-chain/) · [Lời giải 4 ngôn ngữ](../../medium/1048-longest-string-chain/)

### Bài toán hỏi gì

Một từ là "tiền thân" của từ khác nếu chèn thêm **đúng một chữ cái** vào bất kỳ vị trí nào thì được từ kia. Cho một danh sách từ, tìm độ dài của dãy dài nhất mà mỗi từ là tiền thân của từ kế tiếp.

### Cách nghĩ

- **Ngây thơ:** với mọi cặp từ, kiểm tra quan hệ tiền thân (so hai chuỗi lệch nhau một ký tự, O(L)), dựng đồ thị rồi tìm đường dài nhất. Có O(n²) cặp, tổng O(n² · L), chạy được nhưng chậm khi n lớn.
- **Câu hỏi mở khóa:** đi **ngược** dãy thì sao? Tiền thân của từ `w` là `w` bỏ đi một chữ cái, và chỉ có `len(w)` cách bỏ. Thay vì tìm mọi từ có thể **thêm** vào, ta liệt kê vài ứng viên **bớt** đi rồi tra bảng băm.
- Muốn mọi tiền thân được tính xong trước `w`, chỉ cần xử lý các từ theo **độ dài tăng dần**: đây là thứ tự tô-pô tự nhiên, vì tiền thân luôn ngắn hơn đúng một ký tự.
- Công thức: `chain[w] = 1 + max(chain[w bỏ ký tự i])` trên các `i` mà từ đó có trong danh sách. Giống bài dãy con tăng dài nhất, nhưng "phần tử trước" được tìm bằng bảng băm thay vì quét.

### Kiến thức cần có trước

- Quy hoạch động trên đồ thị có hướng không chu trình (đường đi dài nhất theo thứ tự tô-pô).
- Bảng băm với khóa là chuỗi.
- Ý tưởng dãy con tăng dài nhất ([300. Longest Increasing Subsequence](#p0300)).

### Ý tưởng và sơ đồ

Với `["a", "b", "ba", "bca", "bda", "bdca"]`, sắp theo độ dài rồi tính:

```mermaid
flowchart LR
    A["a: 1"] --> BA["ba: 2"]
    B["b: 1"] --> BA
    BA --> BCA["bca: 3"]
    BA --> BDA["bda: 3"]
    BCA --> BDCA["bdca: 4"]
    BDA --> BDCA
```

Tính `chain["bdca"]` bằng cách bỏ từng chữ cái:

```mermaid
flowchart TD
    W["bdca"] --> D0["bỏ b: 'dca'<br/>không có"]
    W --> D1["bỏ d: 'bca'<br/>chain = 3"]
    W --> D2["bỏ c: 'bda'<br/>chain = 3"]
    W --> D3["bỏ a: 'bdc'<br/>không có"]
    D1 --> R(["chain['bdca'] = 3 + 1 = 4"])
    D2 --> R
```

### Các bước giải

1. Sắp các từ theo độ dài tăng dần.
2. Với mỗi từ `w`: đặt `length = 1`; với mỗi vị trí `i`, tạo `prev` là `w` bỏ ký tự `i`; nếu `prev` có trong bảng thì `length = max(length, chain[prev] + 1)`.
3. Lưu `chain[w] = length`, cập nhật đáp án lớn nhất.
4. Trả đáp án.

### Độ phức tạp

- **Thời gian:** O(n log n + n · L²), L là độ dài từ lớn nhất (L cách bỏ, mỗi cách tạo chuỗi dài L).
- **Bộ nhớ:** O(n · L) cho bảng băm.

### Sau bài này bạn nên biết

- Khi quan hệ "đi tới" có nhiều ứng viên nhưng quan hệ "đi lùi" có ít, hãy **đảo chiều** để liệt kê.
- Sắp theo một đại lượng tăng nghiêm ngặt dọc theo cạnh (ở đây là độ dài) cho ngay thứ tự tô-pô, không cần dựng đồ thị.
- Trùng từ hoặc từ có cùng độ dài không gây lỗi: hai từ cùng độ dài không bao giờ là tiền thân của nhau.
- Đừng nhầm "chèn một chữ cái" với "đổi một chữ cái" (bài thang từ) hay "dãy con bất kỳ".

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](#p0300): khuôn mẫu DP "phần tử trước tốt nhất" gốc.
- [368. Largest Divisible Subset](#p0368): sắp xếp rồi DP chuỗi theo quan hệ chia hết.
- [354. Russian Doll Envelopes](#p0354): chuỗi lồng nhau theo hai chiều, cần sắp xếp khéo kèm LIS.
- [127. Word Ladder](14-do-thi-bfs-dfs.md#p0127): biến đổi từng chữ cái giữa các từ, liệt kê hàng xóm bằng cách thay từng vị trí.

### Bài liên quan (cùng tag)

- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, String, Two Pointers)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Hash Table, Sorting, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting, String)
- [139. Word Break](#p0139) (Array, Dynamic Programming, Hash Table, String)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, Hash Table, String)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Hash Table, Sorting, Two Pointers)

---

## <a id="p1049"></a>1049. Last Stone Weight II

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Knapsack Problem, 0-1 Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/last-stone-weight-ii/) · [Lời giải 4 ngôn ngữ](../../medium/1049-last-stone-weight-ii/)

### Bài toán hỏi gì

Có một đống đá, mỗi lần chọn hai viên đập vào nhau: viên nhẹ hơn vỡ hết, viên nặng hơn còn lại phần chênh lệch (bằng nhau thì cả hai biến mất). Được tự chọn thứ tự đập, hãy tìm khối lượng nhỏ nhất có thể còn lại cuối cùng.

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi cách chọn cặp đá. Số cách tăng theo cấp số nhân, không khả thi ngay cả với 30 viên.
- **Tham lam như bài 1046 (luôn đập hai viên nặng nhất)?** Sai. Ví dụ `[31, 26, 33, 21, 40]`: tham lam không cho kết quả tối ưu 5. Ở đây ta được **tự chọn**, nên cần nhìn bài toán từ góc khác.
- **Quan sát then chốt: theo dõi dấu.** Mỗi lần đập, phần còn lại là `a - b`. Phần đó lại tham gia các lần đập sau, nên có thể bị trừ tiếp hoặc trừ đi viên khác. Cuối cùng, kết quả luôn có dạng `±w1 ± w2 ± ... ± wn`: mỗi viên đá mang một dấu cộng hoặc trừ.
- Chiều ngược lại cũng đúng: chia đá thành hai nhóm bất kỳ, ta luôn sắp được thứ tự đập để còn lại đúng (hoặc nhỏ hơn) hiệu tổng hai nhóm.
- Vậy bài toán đập đá biến thành: **chia đá làm hai nhóm sao cho tổng hai nhóm gần nhau nhất**. Nếu một nhóm có tổng `s` và tổng tất cả là `T` thì kết quả là `T - 2s`. Cần `s` lớn nhất mà không vượt `T / 2`.
- Câu hỏi "tổng `s` nào đạt được bằng một tập con?" chính là **ba lô 0/1 dạng tập con (subset sum)**. Tổng tối đa chỉ 30 · 100 = 3000, nên một mảng boolean nhỏ là đủ.

### Kiến thức cần có trước

- Quy hoạch động cơ bản: định nghĩa trạng thái và công thức chuyển ([70. Climbing Stairs](#p0070)).
- Bài toán ba lô 0/1 và kỹ thuật duyệt ngược để mỗi vật chỉ dùng một lần.
- [1046. Last Stone Weight](17-sap-xep-heap-chia-de-tri.md#p1046): phiên bản tham lam, giúp thấy vì sao bài này cần cách nghĩ khác.

### Ý tưởng và sơ đồ

Từ "đập đá" đến "chia nhóm":

```mermaid
flowchart LR
    A["Chuỗi lần đập<br/>tùy chọn"] --> B["Kết quả = ±w1 ± w2 ± ... ± wn"]
    B --> C["Nhóm dấu + có tổng T - s<br/>nhóm dấu - có tổng s"]
    C --> D["Kết quả = T - 2s"]
    D --> E["Tìm s lớn nhất ≤ T/2<br/>đạt được bằng tập con"]
```

Mảng `can[s]` cho biết có tập con nào tổng bằng `s`. Thêm từng viên `w`, duyệt `s` **từ lớn xuống nhỏ** để `can[s - w]` vẫn là giá trị trước khi thêm viên này (mỗi viên dùng tối đa một lần). Với `[2, 7, 4, 1, 8, 1]`, `T = 23`, `half = 11`:

```mermaid
flowchart TD
    S0["Ban đầu: đạt được {0}"] --> S1["+2: {0, 2}"]
    S1 --> S2["+7: {0, 2, 7, 9}"]
    S2 --> S3["+4: {0, 2, 4, 6, 7, 9, 11}"]
    S3 --> S4["... thêm 1, 8, 1"]
    S4 --> Q{"s lớn nhất ≤ 11<br/>đạt được?"}
    Q -- "s = 11" --> R(["Kết quả 23 - 22 = 1"])
```

Nếu duyệt `s` từ nhỏ lên lớn, một viên đá có thể bị cộng nhiều lần (đó là ba lô không giới hạn), cho đáp án sai.

### Các bước giải

1. Tính tổng `T` và `half = T / 2` (chia nguyên).
2. Tạo mảng `can[0..half]`, đặt `can[0] = true`.
3. Với mỗi viên `w`, duyệt `s` từ `half` xuống `w`: `can[s] = can[s] or can[s - w]`.
4. Tìm `s` lớn nhất có `can[s] = true`, trả về `T - 2s`.

### Độ phức tạp

- **Thời gian:** O(n · T), mỗi viên đá quét qua mảng kích thước tối đa `T / 2`.
- **Bộ nhớ:** O(T) cho mảng `can`.

### Sau bài này bạn nên biết

- Khi các phép toán chỉ là cộng trừ lặp lại, hãy hỏi: **kết quả cuối có dạng gán dấu ± cho từng phần tử không?** Nếu có, bài toán thường quy về chia hai nhóm.
- "Hai nhóm có tổng gần nhau nhất" = subset sum tới `T / 2`.
- Ba lô 0/1 dùng mảng một chiều thì **phải duyệt ngược**; duyệt xuôi là ba lô không giới hạn.
- Bài trông giống tham lam (1046) có thể cần quy hoạch động khi người chơi được tự do chọn.

### Bài nâng cao gợi ý

- [416. Partition Equal Subset Sum](#p0416): hỏi có chia được hai nhóm tổng bằng nhau không, đúng phần lõi của bài này.
- [494. Target Sum](#p0494): gán dấu ± để đạt một tổng cho trước, đếm số cách; cùng phép biến đổi "dấu → tập con".
- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035): cùng mục tiêu nhưng giá trị lớn và nhóm phải bằng kích thước, cần meet-in-the-middle.

### Bài liên quan (cùng tag)

- [416. Partition Equal Subset Sum](#p0416) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [474. Ones and Zeroes](#p0474) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [494. Target Sum](#p0494) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [879. Profitable Schemes](#p0879) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [956. Tallest Billboard](#p0956) (0-1 Knapsack, Array, Dynamic Programming, Knapsack Problem)
- [322. Coin Change](#p0322) (Array, Dynamic Programming, Knapsack Problem)

---

## <a id="p1092"></a>1092. Shortest Common Supersequence

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Longest Common Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-common-supersequence/) · [Lời giải 4 ngôn ngữ](../../hard/1092-shortest-common-supersequence/)

### Bài toán hỏi gì

Cho hai chuỗi, hãy dựng một chuỗi **ngắn nhất** chứa cả hai chuỗi đó dưới dạng dãy con (các ký tự xuất hiện đúng thứ tự, không cần liền nhau). Nếu có nhiều chuỗi ngắn nhất, trả về chuỗi nào cũng được.

### Cách nghĩ

- **Ngây thơ:** nối hai chuỗi `str1 + str2`. Luôn là siêu dãy chung, nhưng dài `m + n`, lãng phí.
- **Câu hỏi đúng:** ta tiết kiệm được ký tự ở đâu? Chỉ khi một ký tự trong kết quả **phục vụ cả hai chuỗi cùng lúc**. Các ký tự dùng chung đó phải xuất hiện cùng thứ tự trong cả hai chuỗi, tức là chúng tạo thành một **dãy con chung**. Muốn tiết kiệm nhiều nhất, hãy dùng chung một **dãy con chung dài nhất (LCS)**.
- Vậy độ dài đáp án là `m + n - LCS`. Bài khó (Hard) không phải vì công thức này, mà vì phải **dựng lại chuỗi** chứ không chỉ đếm.
- **Dựng lại:** đi song song hai con trỏ `i, j`. Nếu `str1[i] == str2[j]`, ghi một lần, tiến cả hai. Nếu khác, phải ghi một trong hai ký tự trước; ghi ký tự nào? Ký tự mà **bỏ đi không làm giảm LCS phần còn lại**. Bảng LCS trả lời câu này ngay: so `dp[i+1][j]` với `dp[i][j+1]`.
- **Mẹo hướng bảng:** định nghĩa `dp[i][j]` trên **hậu tố** (`str1[i:]`, `str2[j:]`) để việc dựng lại đi **xuôi** từ đầu chuỗi, không phải đảo ngược kết quả ở cuối.

### Kiến thức cần có trước

- Quy hoạch động hai chiều trên hai chuỗi: [72. Edit Distance](#p0072) (Edit Distance).
- Bài LCS gốc: [1143. Longest Common Subsequence](#p1143).
- Khái niệm dãy con (subsequence) khác xâu con (substring).

### Ý tưởng và sơ đồ

Quan hệ của một ô trong bảng hậu tố:

```mermaid
flowchart TD
    C{"str1[i] == str2[j]?"} -- "Có" --> M["dp[i][j] = dp[i+1][j+1] + 1"]
    C -- "Không" --> N["dp[i][j] = max(dp[i+1][j], dp[i][j+1])"]
    M --> B(["ô góc dưới phải dp[m][*] = dp[*][n] = 0<br/>nên điền từ dưới lên, phải sang trái"])
    N --> B
```

Dựng lại với `str1 = "abac"`, `str2 = "cab"` (LCS = 2, "ab", đáp án dài 4 + 3 - 2 = 5):

```mermaid
flowchart LR
    S0["i=0 'a', j=0 'c'<br/>khác; giữ LCS nếu bỏ 'c'<br/>ghi 'c', j++"] --> S1["'a' = 'a'<br/>ghi 'a', i++, j++"]
    S1 --> S2["'b' = 'b'<br/>ghi 'b', i++, j++"]
    S2 --> S3["str2 hết<br/>nối phần còn lại 'ac'"]
    S3 --> R(["'cabac'"])
```

Mỗi ký tự của hai chuỗi được ghi đúng một lần, riêng các ký tự LCS được ghi một lần cho cả hai, nên độ dài đúng bằng `m + n - LCS`.

### Các bước giải

1. Tạo bảng `(m+1) x (n+1)` toàn 0; điền `dp[i][j]` từ `i = m-1` xuống 0, `j = n-1` xuống 0 theo quan hệ trên.
2. `i = j = 0`; khi cả hai còn ký tự:
   - bằng nhau: ghi ký tự, tiến cả hai;
   - nếu `dp[i+1][j] >= dp[i][j+1]`: ghi `str1[i]`, `i++`;
   - ngược lại: ghi `str2[j]`, `j++`.
3. Nối phần còn lại `str1[i:]` và `str2[j:]`.

### Độ phức tạp

- **Thời gian:** O(m · n) để điền bảng, O(m + n) để dựng lại.
- **Bộ nhớ:** O(m · n): cần giữ cả bảng để dựng lại chuỗi (nếu chỉ cần độ dài thì hai hàng là đủ).

### Sau bài này bạn nên biết

- Nhiều bài trên hai chuỗi quy về LCS: siêu dãy ngắn nhất `m + n - LCS`, số thao tác xóa để hai chuỗi bằng nhau `m + n - 2·LCS`.
- Kỹ thuật **truy vết (reconstruction)** từ bảng DP: ở mỗi bước, chọn nhánh mà giá trị DP "đến từ đó".
- Đặt DP trên hậu tố giúp truy vết đi xuôi; đặt trên tiền tố thì truy vết đi ngược và phải đảo kết quả.
- Khi có hòa (`dp[i+1][j] == dp[i][j+1]`), cả hai lựa chọn đều cho đáp án ngắn nhất, nên có nhiều đáp án; bộ kiểm thử dùng validator `shortestSupersequence`.

### Bài nâng cao gợi ý

- [1143. Longest Common Subsequence](#p1143): bài nền, chỉ tính độ dài LCS.
- [583. Delete Operation for Two Strings](#p0583): đáp án là `m + n - 2·LCS`, cùng bảng.
- [712. Minimum ASCII Delete Sum for Two Strings](#p0712): LCS có trọng số theo mã ASCII.
- [72. Edit Distance](#p0072): khoảng cách sửa (Edit Distance), DP hai chuỗi với ba thao tác.

### Bài liên quan (cùng tag)

- [583. Delete Operation for Two Strings](#p0583) (Dynamic Programming, Longest Common Subsequence, String)
- [712. Minimum ASCII Delete Sum for Two Strings](#p0712) (Dynamic Programming, Longest Common Subsequence, String)
- [1143. Longest Common Subsequence](#p1143) (Dynamic Programming, Longest Common Subsequence, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)

---

## <a id="p1105"></a>1105. Filling Bookcase Shelves

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/filling-bookcase-shelves/) · [Lời giải 4 ngôn ngữ](../../medium/1105-filling-bookcase-shelves/)

### Bài toán hỏi gì

Có một dãy sách, mỗi cuốn có độ dày và chiều cao, phải xếp lên các tầng giá có cùng chiều rộng, **giữ nguyên thứ tự** sách. Mỗi tầng cao bằng cuốn cao nhất trên tầng đó. Hãy chọn chỗ xuống tầng mới sao cho tổng chiều cao của giá là nhỏ nhất.

### Cách nghĩ

- **Tham lam có được không?** Cách tự nhiên nhất là nhét sách vào tầng hiện tại cho tới khi hết chỗ. Thử ba cuốn `(dày, cao)` = `(1, 1), (1, 1000), (1, 1000)` với giá rộng 2: tham lam xếp `[1, 1000] | [1000]`, tổng 2000; trong khi `[1] | [1000, 1000]` chỉ cao 1001. Một cuốn thấp đôi khi nên **nhường chỗ** để hai cuốn cao đứng chung một tầng. Tham lam không nhìn trước được điều đó.
- **Vét cạn:** mỗi khe giữa hai cuốn sách có thể là chỗ xuống tầng hoặc không, tức 2^(n-1) cách. Quá nhiều.
- **Câu hỏi mở khóa:** vì thứ tự cố định, một cách xếp chỉ là việc **cắt dãy thành các đoạn liên tiếp**. Hãy nhìn vào **tầng cuối cùng**: nó chứa một đoạn đuôi `books[j..i-1]`, còn phần đầu `books[0..j-1]` là một bài toán nhỏ hơn cùng dạng, và phần đầu nên được xếp tối ưu (đổi cách xếp phần đầu không ảnh hưởng tầng cuối).
- Đó chính là cấu trúc **quy hoạch động trên tiền tố**: `dp[i]` = chiều cao nhỏ nhất để xếp `i` cuốn đầu, và `dp[i] = min(dp[j] + cao nhất trong books[j..i-1])` với mọi `j` mà đoạn đó vừa chiều rộng.
- **Mẹo cài đặt:** duyệt `j` **lùi** từ `i - 1` về 0 thì ta cộng dồn được độ dày và cập nhật chiều cao lớn nhất trong O(1) mỗi bước, và dừng ngay khi tràn chiều rộng.

### Kiến thức cần có trước

- Quy hoạch động một chiều trên tiền tố, như [139. Word Break](#p0139) (cắt chuỗi thành các từ) hay [132. Palindrome Partitioning II](#p0132) (cắt chuỗi thành ít đoạn đối xứng nhất).
- Biết dựng phản ví dụ để loại bỏ thuật toán tham lam.

### Ý tưởng và sơ đồ

Quan hệ phụ thuộc: `dp[i]` nhìn về các `dp[j]` phía trước, mỗi lựa chọn `j` tương ứng một "tầng cuối" khác nhau.

```mermaid
flowchart LR
    D0["dp[0] = 0"] --> D3["dp[3]"]
    D1["dp[1]"] --> D3
    D2["dp[2]"] --> D3
    D0 -. "tầng cuối = sách 0..2" .-> D3
    D1 -. "tầng cuối = sách 1..2" .-> D3
    D2 -. "tầng cuối = sách 2" .-> D3
```

Ví dụ `(1, 1), (1, 1000), (1, 1000)`, giá rộng 2, tính `dp[3]`:

```mermaid
flowchart TD
    S["i = 3: duyệt j lùi"] --> J2["j = 2: tầng cuối = [1000]<br/>rộng 1, dp[2] + 1000 = 1000 + 1000 = 2000"]
    J2 --> J1["j = 1: tầng cuối = [1000, 1000]<br/>rộng 2, dp[1] + 1000 = 1 + 1000 = 1001"]
    J1 --> J0["j = 0: thêm sách 0, rộng 3 > 2<br/>dừng"]
    J0 --> R(["dp[3] = 1001"])
```

(`dp[1] = 1`; `dp[2] = 1000` vì hai cuốn đầu xếp chung một tầng cao 1000. Lựa chọn tốt nhất cho `dp[3]` lại là tách cuốn đầu ra riêng, đúng như phản ví dụ của tham lam.)

### Các bước giải

1. `dp[0] = 0`, các ô khác bằng vô cùng.
2. Với `i` từ 1 tới `n`: đặt `width = 0`, `height = 0`; duyệt `j` từ `i - 1` về 0:
   - cộng độ dày `books[j]` vào `width`; nếu vượt chiều rộng giá thì dừng;
   - `height = max(height, cao của books[j])`;
   - `dp[i] = min(dp[i], dp[j] + height)`.
3. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(n · k), k là số sách tối đa vừa một tầng; xấu nhất O(n²), với n ≤ 1000 là đủ nhanh.
- **Bộ nhớ:** O(n) cho mảng `dp`.

### Sau bài này bạn nên biết

- **Cắt dãy có thứ tự thành các đoạn** gần như luôn là DP trên tiền tố: "đoạn cuối là gì, phần trước giải đệ quy".
- Duyệt chỉ số tách **lùi** để cộng dồn thông tin của đoạn cuối (tổng, max) trong O(1) mỗi bước.
- Trước khi tin tham lam, hãy thử dựng phản ví dụ nhỏ; ở đây chỉ cần ba cuốn sách.
- Cắt sớm (`break`) khi điều kiện đoạn bị vi phạm vì đoạn chỉ dài thêm.

### Bài nâng cao gợi ý

- [1043. Partition Array for Maximum Sum](#p1043): cùng khuôn "đoạn cuối dài tối đa k", giá trị đoạn phụ thuộc phần tử lớn nhất.
- [1335. Minimum Difficulty of a Job Schedule](#p1335): cắt dãy thành đúng d đoạn, chi phí đoạn là max, thêm một chiều cho số đoạn.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): cắt thành k đoạn để tổng lớn nhất là nhỏ nhất; có thể giải bằng DP hoặc tìm kiếm nhị phân đáp án.
- [132. Palindrome Partitioning II](#p0132): DP tiền tố kinh điển với điều kiện "đoạn cuối là palindrome".

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1125"></a>1125. Smallest Sufficient Team

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-sufficient-team/) · [Lời giải 4 ngôn ngữ](../../hard/1125-smallest-sufficient-team/)

### Bài toán hỏi gì

Có một danh sách kỹ năng cần thiết (tối đa 16) và một danh sách người, mỗi người biết vài kỹ năng. Hãy chọn **ít người nhất** sao cho mọi kỹ năng cần thiết đều có ít nhất một người biết, và trả về chỉ số của những người đó (nhóm nhỏ nhất nào cũng được chấp nhận).

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con người. Có tới 60 người, tức 2^60 tập con, không thể duyệt.
- **Nhìn vào ràng buộc:** số người lớn (60) nhưng số kỹ năng rất nhỏ (16). Hãy liệt kê tập con của **cái nhỏ**: trạng thái "nhóm hiện tại đã phủ những kỹ năng nào" chỉ là một mặt nạ 16 bit, tối đa 65536 trạng thái.
- **Đặt câu hỏi DP:** `size[m]` = số người ít nhất để phủ **đúng** tập kỹ năng `m`. Thêm người `i` (mặt nạ `mask[i]`) vào một nhóm đang phủ `m` sẽ đưa sang trạng thái `m | mask[i]` với thêm 1 người. Đây thực chất là đường đi ngắn nhất trên đồ thị 65536 đỉnh, mỗi cạnh có giá 1.
- **Thứ tự duyệt:** phép OR chỉ thêm bit, nên `m | mask[i] >= m`. Duyệt `m` tăng dần thì khi tới `m`, mọi trạng thái có thể dẫn tới `m` đều đã xử lý xong; `size[m]` đã là tối ưu trước khi ta mở rộng nó. Không cần hàng đợi hay Dijkstra.
- **Truy vết:** đề hỏi danh sách người, không chỉ số lượng. Với mỗi mặt nạ lưu thêm `prev[m]` (mặt nạ đi trước) và `who[m]` (người vừa thêm), rồi lần ngược từ mặt nạ đầy đủ về 0. Cách này tốn ít bộ nhớ hơn nhiều so với lưu cả danh sách người cho mỗi trạng thái.

### Kiến thức cần có trước

- Biểu diễn tập hợp bằng bitmask: bật bit `1 << k`, hợp hai tập bằng `|`.
- Quy hoạch động trên tập con (bitmask DP).
- Kỹ thuật lưu "cha" để khôi phục lời giải, giống truy vết đường đi trong BFS.
- Bài toán phủ tập hợp (set cover) nói chung là NP-khó; ở đây chạy được vì số kỹ năng nhỏ.

### Ý tưởng và sơ đồ

Ví dụ kỹ năng `[java, nodejs, reactjs]` (bit 0, 1, 2) và ba người: người 0 biết `java` (mặt nạ `001`), người 1 biết `nodejs` (`010`), người 2 biết `nodejs, reactjs` (`110`).

```mermaid
flowchart LR
    S["000<br/>size 0"] -- "+ người 0" --> A["001<br/>size 1"]
    S -- "+ người 1" --> B["010<br/>size 1"]
    S -- "+ người 2" --> C["110<br/>size 1"]
    A -- "+ người 1" --> D["011<br/>size 2"]
    A -- "+ người 2" --> F["111<br/>size 2"]
    B -- "+ người 0" --> D
    C -- "+ người 0" --> F
```

Trạng thái đầy đủ `111` đạt được với 2 người. Lần ngược: `111` đến từ `001` bằng người 2, `001` đến từ `000` bằng người 0, nên nhóm là `[0, 2]`.

Vòng lặp cho mỗi mặt nạ:

```mermaid
flowchart TD
    M["Lấy m theo thứ tự tăng dần"] --> Q{"size[m] hữu hạn?"}
    Q -- "Không" --> M
    Q -- "Có" --> P["Với mỗi người i:<br/>nm = m | mask[i]"]
    P --> C{"nm khác m và<br/>size[m] + 1 < size[nm]?"}
    C -- "Có" --> U["size[nm] = size[m] + 1<br/>prev[nm] = m, who[nm] = i"]
    C -- "Không" --> P
    U --> P
```

### Các bước giải

1. Đánh số mỗi kỹ năng thành một bit; tính `mask[i]` cho từng người (bỏ qua kỹ năng không cần).
2. Khởi tạo `size[0] = 0`, các trạng thái khác là vô cực.
3. Duyệt `m` từ 0 tới `full = 2^k - 1`; với `m` đạt được, thử thêm từng người và cập nhật `size`, `prev`, `who` khi tốt hơn.
4. Từ `m = full`, lần lượt thêm `who[m]` vào kết quả và chuyển sang `prev[m]` cho tới khi `m = 0`.

### Độ phức tạp

- **Thời gian:** O(2^k · n) với k là số kỹ năng, n là số người: khoảng 65536 · 60 ≈ 4 triệu bước ở giới hạn.
- **Bộ nhớ:** O(2^k) cho ba bảng `size`, `prev`, `who`.

### Sau bài này bạn nên biết

- **Đọc ràng buộc để chọn chiều liệt kê:** một chiều nhỏ (≤ 16 đến 20) là gợi ý mạnh cho bitmask DP trên chiều đó.
- Khi chuyển trạng thái chỉ **thêm** bit, duyệt mặt nạ tăng dần là một thứ tự topo hợp lệ.
- Lưu con trỏ cha thay vì lưu cả lời giải ở mỗi trạng thái để tiết kiệm bộ nhớ.
- Người có mặt nạ là tập con của người khác không bao giờ cần thiết; có thể loại trước để chạy nhanh hơn (tối ưu thêm, không bắt buộc).

### Bài nâng cao gợi ý

- [847. Shortest Path Visiting All Nodes](14-do-thi-bfs-dfs.md#p0847): BFS trên trạng thái (đỉnh, mặt nạ đã thăm), cùng ý tưởng "đường đi ngắn nhất trên không gian bitmask".
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698): DP trên tập con các phần tử đã dùng.
- [943. Find the Shortest Superstring](#p0943): bitmask DP kèm truy vết để dựng lại lời giải.
- [1434. Number of Ways to Wear Different Hats to Each Other](#p1434): lại chọn đúng chiều nhỏ (số người) để làm mặt nạ.

### Bài liên quan (cùng tag)

- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](#p0638) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](#p0691) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1137"></a>1137. N-th Tribonacci Number

**Độ khó:** Dễ · **Tag:** Math, Dynamic Programming, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/n-th-tribonacci-number/) · [Lời giải 4 ngôn ngữ](../../easy/1137-n-th-tribonacci-number/)

### Bài toán hỏi gì

Dãy Tribonacci bắt đầu bằng 0, 1, 1; từ đó mỗi số bằng tổng ba số đứng ngay trước nó. Cho `n`, trả về số thứ `n` của dãy.

### Cách nghĩ

- **Ngây thơ:** viết đúng định nghĩa thành đệ quy `T(n) = T(n-1) + T(n-2) + T(n-3)`. Mỗi lời gọi sinh ba lời gọi con, cùng một giá trị bị tính lại rất nhiều lần, chi phí cỡ O(3ⁿ).
- **Quan sát:** chỉ có `n + 1` giá trị khác nhau cần tính. Nếu nhớ lại kết quả (memoization) hoặc tính từ dưới lên, mỗi giá trị chỉ tính một lần, O(n).
- **Câu hỏi tiếp theo:** khi tính từ dưới lên, ta thực sự cần nhớ bao nhiêu? Mỗi số chỉ phụ thuộc **ba số ngay trước**, nên ba biến "cuộn" là đủ, bộ nhớ O(1).
- Đây là bài nhập môn hoàn hảo cho quy hoạch động: trạng thái là chỉ số, công thức truy hồi cho sẵn, chỉ cần chọn thứ tự tính và rút gọn bộ nhớ.

### Kiến thức cần có trước

- Đệ quy và hiện tượng tính lặp lại các bài con.
- Quy hoạch động từ dưới lên, như [70. Climbing Stairs](#p0070) và [509. Fibonacci Number](05-toan-va-bit.md#p0509).

### Ý tưởng và sơ đồ

Cây đệ quy ngây thơ cho `T(4)` cho thấy việc tính lặp:

```mermaid
flowchart TD
    T4["T(4)"] --> T3["T(3)"]
    T4 --> T2a["T(2)"]
    T4 --> T1a["T(1)"]
    T3 --> T2b["T(2)"]
    T3 --> T1b["T(1)"]
    T3 --> T0["T(0)"]
```

`T(2)` và `T(1)` đã bị tính hai lần chỉ với `n = 4`; với `n` lớn hơn số lần lặp tăng theo cấp số nhân. Cách từ dưới lên dùng một "cửa sổ trượt" ba ô:

```mermaid
flowchart LR
    S["a, b, c = 0, 1, 1<br/>(T0, T1, T2)"] --> S3["a, b, c = 1, 1, 2<br/>(T1, T2, T3)"]
    S3 --> S4["a, b, c = 1, 2, 4<br/>(T2, T3, T4)"]
    S4 --> R(["n = 4: trả về c = 4"])
```

### Các bước giải

1. Nếu `n = 0`, trả về 0.
2. Đặt `a, b, c = 0, 1, 1` (ba số đầu).
3. Lặp `n - 2` lần: `a, b, c = b, c, a + b + c`.
4. Trả về `c` (với `n = 1` hoặc `2` vòng lặp không chạy và `c = 1`).

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước một phép cộng.
- **Bộ nhớ:** O(1), chỉ ba biến.

### Sau bài này bạn nên biết

- Nhận ra **bài con trùng lặp** trong cây đệ quy là tín hiệu để dùng quy hoạch động.
- Khi công thức chỉ nhìn lại `k` bước, chỉ cần **`k` biến cuộn** thay vì cả mảng.
- Cẩn thận các trường hợp cơ sở (`n = 0, 1, 2`) và số lần lặp, rất dễ lệch một đơn vị.
- Với `n` cực lớn có thể dùng lũy thừa ma trận 3×3 để được O(log n), nhưng ở đây không cần.

### Bài nâng cao gợi ý

- [509. Fibonacci Number](05-toan-va-bit.md#p0509): phiên bản hai số hạng, cùng kỹ thuật biến cuộn.
- [70. Climbing Stairs](#p0070): đếm cách leo cầu thang, thực chất là dãy Fibonacci.
- [746. Min Cost Climbing Stairs](#p0746): cùng cấu trúc "nhìn lại vài bước" nhưng lấy min thay vì tổng.
- [198. House Robber](#p0198): quy hoạch động với lựa chọn lấy/bỏ, vẫn chỉ cần hai biến.

### Bài liên quan (cùng tag)

- [70. Climbing Stairs](#p0070) (Dynamic Programming, Math, Memoization)
- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Math, Memoization)
- [464. Can I Win](#p0464) (Dynamic Programming, Math, Memoization)
- [509. Fibonacci Number](05-toan-va-bit.md#p0509) (Dynamic Programming, Math, Memoization)
- [913. Cat and Mouse](#p0913) (Dynamic Programming, Math, Memoization)
- [964. Least Operators to Express Number](05-toan-va-bit.md#p0964) (Dynamic Programming, Math, Memoization)

---

## <a id="p1139"></a>1139. Largest 1-Bordered Square

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-1-bordered-square/) · [Lời giải 4 ngôn ngữ](../../medium/1139-largest-1-bordered-square/)

### Bài toán hỏi gì

Cho một lưới 0/1. Tìm hình vuông lớn nhất mà **bốn cạnh viền** đều là ô 1 (bên trong là gì cũng được), trả về số ô của hình vuông đó; nếu lưới không có ô 1 nào thì trả về 0.

### Cách nghĩ

- **Ngây thơ:** chọn góc trên trái (O(m·n)), chọn cạnh `k` (O(min(m, n))), rồi kiểm tra bốn cạnh từng ô (O(k)). Tổng cộng O(m·n·min²), chậm và lặp lại rất nhiều: cùng một đoạn cạnh bị kiểm tra đi kiểm tra lại.
- **Câu hỏi mở khóa:** "một đoạn dài `k` toàn 1 nằm ngang kết thúc tại ô `(i, j)`" có trả lời được trong O(1) không? Có, nếu ta biết trước **độ dài dãy 1 liên tiếp** kết thúc tại mỗi ô, theo hướng trái và hướng lên. Đó là một dạng tổng tiền tố đơn giản: `left[i][j] = left[i][j-1] + 1` nếu ô là 1, ngược lại 0.
- Khi có `left` và `up`, một hình vuông cạnh `k` có góc dưới phải `(i, j)` hợp lệ khi và chỉ khi:
  - cạnh dưới và cạnh phải: `left[i][j] ≥ k` và `up[i][j] ≥ k`;
  - cạnh trái, đọc ở góc dưới trái: `up[i][j-k+1] ≥ k`;
  - cạnh trên, đọc ở góc trên phải: `left[i-k+1][j] ≥ k`.
- Bốn điều kiện O(1) nên chỉ còn trả giá cho việc thử các `k`. Thử `k` từ lớn xuống nhỏ và dừng khi `k ≤ best` giúp cắt bớt rất nhiều.
- Khác với [221. Maximal Square](#p0221) (hình vuông **đặc**), ở đây không có công thức truy hồi gọn cho cạnh lớn nhất, vì bên trong có thể là 0. Do đó ta dùng quy hoạch động để **tiền xử lý** chứ không để tính thẳng đáp án.

### Kiến thức cần có trước

- Tổng tiền tố / đếm dãy liên tiếp trên mảng hai chiều.
- Quy hoạch động trên lưới, như [221. Maximal Square](#p0221) hay [64. Minimum Path Sum](#p0064).
- Kỹ thuật thêm một hàng và một cột đệm để khỏi xét biên.

### Ý tưởng và sơ đồ

Bảng `left` và `up` cho lưới `[[1,1,1],[1,0,1],[1,1,1]]`:

```mermaid
flowchart LR
    G["Lưới<br/>1 1 1<br/>1 0 1<br/>1 1 1"] --> L["left<br/>1 2 3<br/>1 0 1<br/>1 2 3"]
    G --> U["up<br/>1 1 1<br/>2 0 2<br/>3 1 3"]
```

Tại góc dưới phải `(2, 2)`: `min(left, up) = 3`, thử `k = 3`:

```mermaid
flowchart TD
    C["Góc dưới phải (2,2), k = 3"] --> B{"left[2][2] = 3 ≥ 3<br/>up[2][2] = 3 ≥ 3?"}
    B -- "Có" --> L{"Cạnh trái: up[2][0] = 3 ≥ 3?"}
    L -- "Có" --> T{"Cạnh trên: left[0][2] = 3 ≥ 3?"}
    T -- "Có" --> OK(["Hợp lệ: best = 3, diện tích 9"])
    B -- "Không" --> D["Giảm k"]
    L -- "Không" --> D
    T -- "Không" --> D
```

Mỗi điều kiện đọc đúng **một ô** của bảng nhờ việc chọn góc đọc phù hợp: cạnh trái đọc ở góc dưới trái (hướng lên), cạnh trên đọc ở góc trên phải (hướng trái).

### Các bước giải

1. Tạo `left` và `up` kích thước `(m+1) × (n+1)` toàn 0.
2. Duyệt các ô theo hàng; với ô 1 tại `(i, j)`: `left[i][j] = left[i][j-1] + 1`, `up[i][j] = up[i-1][j] + 1`.
3. Ngay tại ô đó, cho `k` chạy từ `min(left, up)` xuống, chừng nào `k > best`; nếu `up[i][j-k+1] ≥ k` và `left[i-k+1][j] ≥ k` thì `best = k` và dừng.
4. Trả về `best * best`.

### Độ phức tạp

- **Thời gian:** O(m·n·min(m, n)) trong trường hợp xấu nhất; thực tế nhanh hơn nhờ dừng ở `best`.
- **Bộ nhớ:** O(m·n) cho hai bảng.

### Sau bài này bạn nên biết

- **Tiền xử lý dãy liên tiếp** theo từng hướng biến câu hỏi "đoạn này có toàn 1?" thành một phép so sánh O(1).
- Chọn **điểm neo** hợp lý (góc dưới phải) để mọi dữ liệu cần dùng đã được tính khi đến lượt.
- Bài trả về **diện tích**, không phải cạnh: đừng quên `best * best`.
- Hình vuông cạnh 1 (một ô 1 duy nhất) cũng hợp lệ; lưới toàn 0 cho 0.

### Bài nâng cao gợi ý

- [221. Maximal Square](#p0221): hình vuông đặc toàn 1, có công thức truy hồi `min` của ba ô láng giềng.
- [1277. Count Square Submatrices with All Ones](#p1277): đếm mọi hình vuông đặc, mở rộng trực tiếp của [221. Maximal Square](#p0221).
- [764. Largest Plus Sign](#p0764): cũng tiền xử lý dãy 1 liên tiếp theo bốn hướng cho mỗi ô.
- [85. Maximal Rectangle](07-ngan-xep.md#p0085): hình chữ nhật toàn 1 lớn nhất, kết hợp chiều cao cột với ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p1140"></a>1140. Stone Game II

**Độ khó:** Trung bình · **Tag:** Array, Math, Dynamic Programming, Minimax, Prefix Sum, Game Theory, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/stone-game-ii/) · [Lời giải 4 ngôn ngữ](../../medium/1140-stone-game-ii/)

### Bài toán hỏi gì

Hai người lần lượt lấy một số đống đá liên tiếp ở **đầu hàng**: mỗi lượt lấy `X` đống với `1 ≤ X ≤ 2M`, sau đó `M` được cập nhật thành `max(M, X)` (ban đầu `M = 1`). Cả hai chơi tối ưu; hỏi người đi trước thu được bao nhiêu viên đá.

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi nước đi, cây trò chơi bùng nổ theo cấp số nhân.
- **Trạng thái là gì?** Tại một thời điểm, tương lai chỉ phụ thuộc vào **vị trí đống đầu tiên còn lại** `i` và **giá trị `M`**. Ai đang đi không quan trọng nếu ta luôn tính "từ góc nhìn người sắp đi". Vậy có tối đa n × n trạng thái, đủ nhỏ để quy hoạch động.
- **Câu hỏi mở khóa:** làm sao tránh phải theo dõi điểm của cả hai người? Trò chơi là **tổng không đổi**: số đá còn lại `suffix[i]` sẽ được chia hết cho hai người. Nếu đối thủ (đi tối ưu) thu được `dp[i+X][max(M, X)]` từ phần sau, thì người đi bây giờ thu được **toàn bộ phần còn lại trừ đi phần đó**:

  `dp[i][M] = max_X ( suffix[i] - dp[i+X][max(M, X)] )`.

  Một con số duy nhất cho mỗi trạng thái là đủ, đây là mẹo minimax cho trò chơi tổng không đổi.
- **Trường hợp cơ sở:** nếu `i + 2M ≥ n`, người đi lấy hết phần còn lại, `dp[i][M] = suffix[i]`. Lấy hết luôn tốt nhất vì đá không âm.
- `dp[i][·]` chỉ phụ thuộc `dp[i+X][·]` với `X ≥ 1`, nên tính `i` từ `n-1` lùi về 0.

### Kiến thức cần có trước

- Tổng hậu tố (suffix sum) để lấy nhanh tổng các đống còn lại.
- Trò chơi hai người tối ưu, minimax: [877. Stone Game](#p0877), [486. Predict the Winner](#p0486).
- Quy hoạch động hai chiều theo trạng thái `(vị trí, tham số)`.

### Ý tưởng và sơ đồ

Mỗi trạng thái rẽ ra tối đa `2M` nước đi; phần của người đi = tổng còn lại trừ phần đối thủ đạt được:

```mermaid
flowchart TD
    S["Trạng thái (i, M)<br/>còn lại suffix[i]"] --> X1["Lấy X = 1<br/>đối thủ ở (i+1, max(M,1))"]
    S --> X2["Lấy X = 2<br/>đối thủ ở (i+2, max(M,2))"]
    S --> XD["... X = 2M<br/>đối thủ ở (i+2M, 2M)"]
    X1 --> V["Giá trị = suffix[i] - dp của đối thủ"]
    X2 --> V
    XD --> V
    V --> R(["dp[i][M] = max các giá trị"])
```

Ví dụ `piles = [2, 7, 9, 4, 4]`, `suffix = [26, 24, 17, 8, 4]`. Các trạng thái cần cho `dp[0][1]`, tính từ phải sang trái:

```mermaid
flowchart LR
    A["dp[3][1] = 8<br/>dp[4][2] = 4<br/>dp[3][2] = 8<br/>(lấy hết được)"] --> B["dp[2][1] = max(17-8, 17-4)<br/>= 13"]
    A --> C["dp[1][1] = max(24-13, 24-8)<br/>= 16"]
    B --> C
    D["dp[2][2] = 17<br/>(lấy hết được)"] --> E["dp[0][1] = max(26-16, 26-17)<br/>= 10"]
    C --> E
    E --> R(["Đáp án 10"])
```

Đọc kết quả: người đi trước nên lấy 1 đống (2 viên). Nếu lấy 2 đống, `M` thành 2 và đối thủ được phép lấy hết 3 đống còn lại (17 viên), người đi trước chỉ còn 9. Đây đúng là cái bẫy của bài: lấy nhiều ngay bây giờ có thể **mở rộng quyền** cho đối thủ.

### Các bước giải

1. Tính `suffix[i]` = tổng `piles[i..n-1]`, `suffix[n] = 0`.
2. Tạo bảng `dp` kích thước `(n+1) × (n+1)`.
3. Với `i` từ `n-1` về 0, với `M` từ 1 đến `n`:
   - nếu `i + 2M ≥ n`: `dp[i][M] = suffix[i]`;
   - ngược lại: `dp[i][M] = max` của `suffix[i] - dp[i+X][max(M, X)]` với `X` từ 1 đến `2M`.
4. Trả về `dp[0][1]`.

### Độ phức tạp

- **Thời gian:** O(n³): n² trạng thái, mỗi trạng thái thử tối đa 2M ≤ 2n nước đi.
- **Bộ nhớ:** O(n²) cho bảng `dp`.

### Sau bài này bạn nên biết

- Trong trò chơi **tổng không đổi**, "điểm của tôi = tổng còn lại - điểm tốt nhất của đối thủ" giúp mỗi trạng thái chỉ cần một số.
- Định nghĩa trạng thái **từ góc nhìn người sắp đi** để khỏi cần thêm chiều "lượt của ai".
- Tham số thay đổi theo nước đi (ở đây là `M`) phải nằm trong trạng thái.
- `M` không bao giờ cần vượt quá `n`: khi `2M ≥ n - i` thì lấy hết.

### Bài nâng cao gợi ý

- [877. Stone Game](#p0877): lấy từ hai đầu, bài minimax nhập môn.
- [486. Predict the Winner](#p0486): cùng mẫu "điểm của tôi trừ điểm đối thủ".
- [1406. Stone Game III](#p1406): mỗi lượt lấy 1 đến 3 đống ở đầu, quy hoạch động một chiều cùng mẹo tổng hậu tố.
- [1690. Stone Game VII](#p1690): biến thể khác của trò chơi tổng không đổi trên đoạn.

### Bài liên quan (cùng tag)

- [1872. Stone Game VIII](#p1872) (Array, Dynamic Programming, Game Theory, Math, Minimax, Prefix Sum, Zero-Sum Game)
- [486. Predict the Winner](#p0486) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [877. Stone Game](#p0877) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1406. Stone Game III](#p1406) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1690. Stone Game VII](#p1690) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)

---

## <a id="p1143"></a>1143. Longest Common Subsequence

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Longest Common Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-common-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/1143-longest-common-subsequence/)

### Bài toán hỏi gì

Cho hai chuỗi, tìm độ dài của dãy ký tự dài nhất xuất hiện trong cả hai theo đúng thứ tự (không cần liền nhau). Nếu không có ký tự chung thì đáp án là 0.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi dãy con của chuỗi thứ nhất (2^m dãy) rồi kiểm tra từng dãy trong chuỗi thứ hai. Hoàn toàn không khả thi.
- **Câu hỏi mở khóa:** nhìn vào **ký tự cuối** của hai tiền tố `text1[:i]` và `text2[:j]`. Chỉ có hai khả năng:
  - Hai ký tự cuối **bằng nhau**: luôn có một dãy chung dài nhất dùng cả hai (nếu dãy tối ưu không dùng, ta thay ký tự cuối của nó bằng cặp này mà không thiệt). Vậy `dp[i][j] = dp[i-1][j-1] + 1`.
  - **Khác nhau**: ít nhất một trong hai ký tự cuối không thuộc dãy chung, nên bỏ một bên: `dp[i][j] = max(dp[i-1][j], dp[i][j-1])`.
- Trạng thái `(i, j)` = "độ dài LCS của hai tiền tố" có m·n giá trị, mỗi giá trị tính O(1). Đây là bài **quy hoạch động hai chuỗi** gốc, nền tảng cho edit distance, diff, so khớp DNA...
- **Rút gọn bộ nhớ:** hàng `i` chỉ cần hàng `i-1` và ô bên trái của chính nó. Dùng một mảng một chiều, cộng thêm một biến `diag` để giữ giá trị chéo `dp[i-1][j-1]` trước khi nó bị ghi đè.

### Kiến thức cần có trước

- Khái niệm dãy con (subsequence) khác với chuỗi con liên tiếp (substring).
- Quy hoạch động trên lưới, như [62. Unique Paths](#p0062) hoặc [64. Minimum Path Sum](#p0064).
- Bài hai chuỗi kinh điển [72. Edit Distance](#p0072) có cùng khung bảng.

### Ý tưởng và sơ đồ

Mỗi ô phụ thuộc ba ô: trên, trái và chéo trên trái.

```mermaid
flowchart TD
    C{"text1[i-1] == text2[j-1]?"} -- "Bằng" --> D["dp[i][j] = dp[i-1][j-1] + 1<br/>(đi chéo)"]
    C -- "Khác" --> M["dp[i][j] = max(dp[i-1][j], dp[i][j-1])<br/>(bỏ một ký tự)"]
```

Bảng cho `text1 = "abcde"`, `text2 = "ace"` (hàng là `text1`, cột là `text2`); hàng cuối cho đáp án:

```mermaid
flowchart LR
    R0["hàng ''<br/>0 0 0 0"] --> R1["hàng 'a'<br/>0 1 1 1"]
    R1 --> R2["hàng 'b'<br/>0 1 1 1"]
    R2 --> R3["hàng 'c'<br/>0 1 2 2"]
    R3 --> R4["hàng 'd'<br/>0 1 2 2"]
    R4 --> R5["hàng 'e'<br/>0 1 2 3"]
    R5 --> A(["dp[5][3] = 3: 'ace'"])
```

Mỗi mũi tên chỉ là "hàng mới được tính từ hàng cũ", đúng là thứ mà mảng một chiều mô phỏng.

### Các bước giải

1. Đổi chỗ để `text2` là chuỗi ngắn hơn; tạo `dp` gồm `n + 1` số 0.
2. Với mỗi ký tự `ch` của `text1`:
   1. Đặt `diag = 0`.
   2. Với `j` từ 1 đến `n`: lưu `above = dp[j]`; nếu `ch == text2[j-1]` thì `dp[j] = diag + 1`, ngược lại `dp[j] = max(dp[j], dp[j-1])`; rồi `diag = above`.
3. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô một phép so sánh.
- **Bộ nhớ:** O(min(m, n)) nhờ chỉ giữ một hàng.

### Sau bài này bạn nên biết

- Mẫu **"nhìn ký tự cuối của hai tiền tố"** là chìa khóa cho gần như mọi bài quy hoạch động trên hai chuỗi.
- Khi nén bảng 2D thành 1D, giá trị **chéo** bị ghi đè trước khi dùng; phải lưu tạm nó (`diag`).
- Hàng/cột 0 đại diện cho tiền tố rỗng, giúp công thức không phải xét biên.
- Muốn **dựng lại** dãy chung (không chỉ độ dài) thì cần giữ cả bảng 2D để lần ngược.

### Bài nâng cao gợi ý

- [583. Delete Operation for Two Strings](#p0583): số thao tác xóa = `m + n - 2·LCS`.
- [1035. Uncrossed Lines](#p1035): chính là LCS được kể bằng hình ảnh khác.
- [1092. Shortest Common Supersequence](#p1092): dựng chuỗi ngắn nhất chứa cả hai, cần lần ngược bảng LCS.
- [72. Edit Distance](#p0072): thêm thao tác thay thế, cùng khung bảng nhưng công thức phong phú hơn.

### Bài liên quan (cùng tag)

- [583. Delete Operation for Two Strings](#p0583) (Dynamic Programming, Longest Common Subsequence, String)
- [712. Minimum ASCII Delete Sum for Two Strings](#p0712) (Dynamic Programming, Longest Common Subsequence, String)
- [1092. Shortest Common Supersequence](#p1092) (Dynamic Programming, Longest Common Subsequence, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)

---

## <a id="p1155"></a>1155. Number of Dice Rolls With Target Sum

**Độ khó:** Trung bình · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1155-number-of-dice-rolls-with-target-sum/)

### Bài toán hỏi gì

Tung `n` con xúc xắc, mỗi con có các mặt `1..k`. Đếm số kết quả (có thứ tự) mà tổng các mặt bằng `target`, lấy dư cho `10^9 + 7`.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi kết quả: `k^n` khả năng, với n = k = 30 là con số khổng lồ. Không khả thi.
- **Câu hỏi then chốt:** để biết số cách đạt tổng `s` với `i` con xúc xắc, ta cần biết gì? Chỉ cần biết **số cách đạt các tổng nhỏ hơn với `i - 1` con**: con cuối hiện mặt `f` thì `i - 1` con trước phải có tổng `s - f`. Không cần biết chúng hiện mặt nào cụ thể.
- **Trạng thái:** `ways[s]` = số cách để các xúc xắc đã tung có tổng `s`. Chuyển trạng thái: `next[s] = ways[s-1] + ... + ways[s-k]`. Bắt đầu `ways[0] = 1` (chưa tung con nào, tổng 0, đúng một cách).
- **Tối ưu thêm:** công thức trên là tổng của một **cửa sổ trượt** dài `k`. Khi `s` tăng 1, cửa sổ thêm `ways[s-1]` và bỏ `ways[s-k-1]`, nên mỗi ô tính trong O(1) thay vì O(k). Từ O(n · target · k) xuống O(n · target).
- Tổng vượt `target` không bao giờ cần, nên bảng chỉ có `target + 1` ô; và chỉ cần hai hàng (con trước, con hiện tại).

### Kiến thức cần có trước

- Quy hoạch động đếm số cách, như [70. Climbing Stairs](#p0070).
- Phép cộng/trừ theo modulo: trừ xong có thể âm, phải cộng lại `MOD`.
- Kỹ thuật cửa sổ trượt hoặc tổng tiền tố.

### Ý tưởng và sơ đồ

Mỗi ô của hàng mới lấy tổng của `k` ô liền trước ở hàng cũ:

```mermaid
flowchart LR
    A["ways[s-k]"] --> N["next[s]"]
    B["..."] --> N
    C["ways[s-2]"] --> N
    D["ways[s-1]"] --> N
```

Bảng cho `n = 2`, `k = 6`, `target = 7`:

```mermaid
flowchart TD
    R0["0 con: ways = [1, 0, 0, 0, 0, 0, 0, 0]"] --> R1["1 con: ways = [0, 1, 1, 1, 1, 1, 1, 0]"]
    R1 --> R2["2 con: ways[7] = ways[1] + ... + ways[6] = 6"]
    R2 --> ANS(["Đáp án 6"])
```

Cửa sổ trượt khi `s` tăng:

```mermaid
flowchart LR
    W1["window(s) = ways[s-k .. s-1]"] --> P["+ ways[s]"]
    P --> M["- ways[s-k]"]
    M --> W2["window(s+1) = ways[s-k+1 .. s]"]
```

### Các bước giải

1. `ways = [1, 0, ..., 0]` kích thước `target + 1`.
2. Lặp `n` lần: tạo `next`; `window = 0`; với `s` từ 1 đến `target`: cộng `ways[s-1]`, nếu `s - k - 1 ≥ 0` thì trừ `ways[s-k-1]`, đưa về modulo, gán `next[s] = window`.
3. Gán `ways = next`.
4. Trả `ways[target]`.

### Độ phức tạp

- **Thời gian:** O(n · target).
- **Bộ nhớ:** O(target), hai hàng của bảng.

### Sau bài này bạn nên biết

- Mẫu **"thêm từng phần tử một"** cho bài đếm: trạng thái là tổng đã đạt, chuyển trạng thái là lựa chọn cho phần tử mới.
- Khi chuyển trạng thái là tổng trên một đoạn liên tiếp, dùng **cửa sổ trượt / tổng tiền tố** để bỏ một vòng lặp.
- Modulo với phép trừ: `((x % MOD) + MOD) % MOD` để không ra số âm. Trong C# dùng `long` để tránh tràn khi cộng.
- Phân biệt với bài đồng xu: ở đây **thứ tự có ý nghĩa** (xúc xắc khác nhau), nên lặp theo xúc xắc ở vòng ngoài.

### Bài nâng cao gợi ý

- [518. Coin Change II](#p0518): cũng đếm số cách đạt một tổng, nhưng không tính thứ tự, so sánh cách sắp vòng lặp.
- [1223. Dice Roll Simulation](#p1223): thêm ràng buộc số lần lặp liên tiếp của mỗi mặt, trạng thái phải nhớ mặt cuối.
- [629. K Inverse Pairs Array](#p0629): chuyển trạng thái cũng là tổng một cửa sổ, tối ưu y hệt bằng cửa sổ trượt.
- [70. Climbing Stairs](#p0070): bài đếm cách cơ bản nhất, trường hợp mỗi bước chỉ có 2 lựa chọn.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p1186"></a>1186. Maximum Subarray Sum with One Deletion

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/) · [Lời giải 4 ngôn ngữ](../../medium/1186-maximum-subarray-sum-with-one-deletion/)

### Bài toán hỏi gì

Chọn một đoạn con liên tiếp, khác rỗng của mảng; bạn được phép (nhưng không bắt buộc) bỏ đi **một** phần tử trong đoạn, miễn là đoạn còn lại ít nhất một phần tử. Tìm tổng lớn nhất có thể đạt được.

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `(i, j)` và mọi phần tử bị xóa trong đoạn: O(n³). Cải tiến bằng tổng tiền tố và "tổng lớn nhất kết thúc tại / bắt đầu từ" thì được O(n), nhưng cần hai mảng phụ.
- **Câu hỏi mở khóa:** ở [53. Maximum Subarray](#p0053), ta chỉ hỏi "đoạn tốt nhất **kết thúc tại** `i` có tổng bao nhiêu?". Bài này thêm đúng một lựa chọn nhị phân: *đã dùng quyền xóa hay chưa?* Vậy hãy tách trạng thái thành hai:
  - `keep(i)`: tổng tốt nhất của đoạn kết thúc tại `i`, **chưa xóa** gì. Đây chính là Kadane.
  - `drop(i)`: tổng tốt nhất của đoạn kết thúc tại `i`, **đã xóa đúng một** phần tử.
- Đoạn `drop` kết thúc tại `x = arr[i]` chỉ có hai nguồn gốc:
  - quyền xóa đã dùng ở phía trước, giờ lấy thêm `x`: `drop(i-1) + x`;
  - xóa chính `x`: phần còn lại là đoạn `keep` tốt nhất kết thúc tại `i-1`, tức `keep(i-1)`.
- Mẹo nhỏ nhưng quan trọng: `drop(0) = -∞`, vì không thể xóa phần tử duy nhất. Nhờ vậy ràng buộc "đoạn còn lại khác rỗng" được giữ tự động: `keep(i-1)` luôn là một đoạn khác rỗng.
- Đây là mẫu **DP nhiều trạng thái** (state machine DP): mỗi "quyền" còn hay đã dùng là một trạng thái. Cùng cách nghĩ với các bài mua bán cổ phiếu có giới hạn số giao dịch.

### Kiến thức cần có trước

- Thuật toán Kadane ở [53. Maximum Subarray](#p0053): DP "kết thúc tại `i`".
- Tư duy máy trạng thái trong DP, ví dụ [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) hay [123. Best Time to Buy and Sell Stock III](#p0123).
- Cẩn thận với giá trị âm vô cùng làm mốc khởi đầu.

### Ý tưởng và sơ đồ

Hai trạng thái và các phép chuyển khi đọc phần tử `x`:

```mermaid
flowchart LR
    K["keep<br/>(chưa xóa)"] -- "lấy x: keep + x<br/>hoặc bắt đầu lại: x" --> K
    K -- "xóa x: giữ nguyên keep" --> D["drop<br/>(đã xóa 1)"]
    D -- "lấy x: drop + x" --> D
```

Lần theo `arr = [1, -2, 0, 3]`:

```mermaid
flowchart LR
    A["x=1<br/>keep=1, drop=-∞<br/>best=1"] --> B["x=-2<br/>drop=max(-∞,1)=1<br/>keep=-1, best=1"]
    B --> C["x=0<br/>drop=max(1,-1)=1<br/>keep=0, best=1"]
    C --> E["x=3<br/>drop=max(4,0)=4<br/>keep=3, best=4"]
    E --> R(["Đáp án 4: đoạn 1,-2,0,3 bỏ -2"])
```

Chú ý thứ tự cập nhật: `drop` phải dùng `keep` **cũ** (của `i-1`), nên cập nhật `drop` trước rồi mới tới `keep`.

### Các bước giải

1. Khởi tạo `keep = arr[0]`, `drop = -∞`, `best = arr[0]`.
2. Với mỗi `x` từ phần tử thứ hai: `drop = max(drop + x, keep)`.
3. Sau đó `keep = max(keep + x, x)`.
4. Cập nhật `best = max(best, keep, drop)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ hai biến trạng thái.

### Sau bài này bạn nên biết

- Khi bài toán cho thêm một "quyền đặc biệt" dùng tối đa k lần, hãy thêm một chiều trạng thái "đã dùng bao nhiêu lần".
- Thứ tự cập nhật các biến trạng thái quan trọng khi nén DP về O(1): trạng thái nào cần giá trị cũ thì tính trước.
- Dùng `-∞` (trong C# dùng `int.MinValue / 2` để tránh tràn khi cộng) cho trạng thái chưa thể xảy ra.
- Mảng toàn số âm: đáp án là phần tử lớn nhất, không phải 0, vì đoạn không được rỗng.

### Bài nâng cao gợi ý

- [918. Maximum Sum Circular Subarray](#p0918): biến thể khác của Kadane, đoạn được phép vòng qua cuối mảng.
- [1191. K-Concatenation Maximum Sum](#p1191): Kadane trên mảng lặp lại k lần, cần suy luận về tổng toàn mảng.
- [152. Maximum Product Subarray](#p0152): cũng là DP "kết thúc tại i" với hai trạng thái (lớn nhất và nhỏ nhất) vì phép nhân đổi dấu.
- [1031. Maximum Sum of Two Non-Overlapping Subarrays](03-cua-so-truot.md#p1031): kết hợp tổng tiền tố và "tốt nhất đến hiện tại" cho hai đoạn.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1187"></a>1187. Make Array Strictly Increasing

**Độ khó:** Khó · **Tag:** Array, Binary Search, Dynamic Programming, Sorting, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/make-array-strictly-increasing/) · [Lời giải 4 ngôn ngữ](../../hard/1187-make-array-strictly-increasing/)

### Bài toán hỏi gì

Có hai mảng số nguyên. Mỗi thao tác, bạn ghi đè một phần tử của mảng thứ nhất bằng một giá trị lấy từ mảng thứ hai. Tìm số thao tác ít nhất để mảng thứ nhất tăng **nghiêm ngặt**, hoặc trả về `-1` nếu không thể.

### Cách nghĩ

- **Ngây thơ:** mỗi phần tử của `arr1` hoặc giữ nguyên, hoặc thay bằng một trong `m` giá trị của `arr2`: có `(m + 1)^n` khả năng. Không khả thi.
- **Câu hỏi 1: tương lai phụ thuộc vào gì?** Khi đã xử lý xong một tiền tố, các bước sau chỉ quan tâm **giá trị của phần tử cuối cùng** (phần tử kế tiếp phải lớn hơn nó). Vậy trạng thái DP là cặp `(vị trí, giá trị cuối)`, và ta cần "số thao tác ít nhất" cho mỗi trạng thái.
- **Câu hỏi 2: nếu thay, nên thay bằng giá trị nào?** Trong các giá trị của `arr2` lớn hơn giá trị cuối `last`, chọn **giá trị nhỏ nhất**. Lý do: cùng một chi phí, giá trị cuối càng nhỏ thì tương lai càng rộng đường. Đây là một lập luận **trội (dominance)**: trạng thái `(cùng chi phí, giá trị cuối nhỏ hơn)` luôn tốt hơn hoặc bằng.
- Nhờ vậy mỗi trạng thái chỉ sinh tối đa **hai** trạng thái mới: giữ `a` (nếu `a > last`) hoặc thay bằng giá trị nhỏ nhất `> last` trong `arr2` (tìm bằng **tìm kiếm nhị phân** trên `arr2` đã sắp xếp và khử trùng).
- Giá trị cuối luôn là `a` hoặc một phần tử của `arr2`, nên mỗi bước có tối đa `m + 1` trạng thái; trạng thái trùng giá trị cuối thì giữ chi phí nhỏ hơn.
- Bài có tag LIS vì cùng tinh thần "giữ phần tử cuối nhỏ nhất có thể" như thuật toán patience sorting của [300. Longest Increasing Subsequence](#p0300).

### Kiến thức cần có trước

- DP với trạng thái là "giá trị cuối" (lưu trong bảng băm thay vì mảng).
- Tìm kiếm nhị phân "phần tử đầu tiên lớn hơn x" (`bisect_right`, upper bound), như ở [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Sắp xếp và khử trùng.

### Ý tưởng và sơ đồ

Mỗi trạng thái `(last, cost)` sinh tối đa hai nhánh:

```mermaid
flowchart TD
    S["Trạng thái: last, cost<br/>phần tử kế: a"] --> Q1{"a > last?"}
    Q1 -- "Có" --> K["Giữ a<br/>trạng thái mới (a, cost)"]
    Q1 -- "Không" --> SKIP1["Không giữ được"]
    S --> Q2{"Có b nhỏ nhất trong arr2<br/>với b > last?"}
    Q2 -- "Có" --> R["Thay bằng b<br/>trạng thái mới (b, cost + 1)"]
    Q2 -- "Không" --> SKIP2["Không thay được"]
    K --> M["Gộp: cùng giá trị cuối<br/>thì giữ cost nhỏ hơn"]
    R --> M
```

Lần theo `arr1 = [1, 5, 3, 6, 7]`, `arr2` sắp xếp = `[1, 2, 3, 4]`:

```mermaid
flowchart LR
    A["Đầu: {-1: 0}"] --> B["a=1<br/>{1: 0}"]
    B --> C["a=5<br/>{5: 0, 2: 1}"]
    C --> D["a=3<br/>từ 5: thay -> không có<br/>từ 2: giữ 3 -> (3,1); thay -> (3,2)<br/>{3: 1}"]
    D --> E["a=6<br/>{6: 1, 4: 2}"]
    E --> F["a=7<br/>{7: 1}"]
    F --> R(["Đáp án 1"])
```

Ở bước `a = 3`, trạng thái `last = 5` "chết" vì không có giá trị nào trong `arr2` lớn hơn 5, còn `3` thì không lớn hơn `5`. Chỉ nhánh đã thay `5` bằng `2` sống sót.

### Các bước giải

1. Sắp xếp và khử trùng `arr2` thành `pool`.
2. Khởi tạo bảng `dp = {-1: 0}`.
3. Với mỗi `a` của `arr1`, tạo bảng mới: từ mỗi `(last, cost)`, thêm `(a, cost)` nếu `a > last`; tìm nhị phân `k` đầu tiên với `pool[k] > last`, nếu có thì thêm `(pool[k], cost + 1)`. Giữ chi phí nhỏ nhất cho mỗi khóa.
4. Nếu bảng mới rỗng, trả về `-1`.
5. Hết mảng: trả về chi phí nhỏ nhất trong bảng.

### Độ phức tạp

- **Thời gian:** O(n · m log m): n bước, mỗi bước tối đa m + 1 trạng thái, mỗi trạng thái một lần tìm nhị phân.
- **Bộ nhớ:** O(m) cho `pool` và hai bảng trạng thái.

### Sau bài này bạn nên biết

- Khi không gian lựa chọn lớn, hãy hỏi "tương lai chỉ cần biết gì?" để rút gọn trạng thái.
- Lập luận trội giúp cắt bớt lựa chọn: trong nhiều lựa chọn cùng chi phí, chỉ giữ cái để lại "đường rộng nhất" cho tương lai.
- Có thể kết thúc sớm khi tập trạng thái rỗng.
- Lỗi hay gặp: quên khử trùng `arr2`, dùng `bisect_left` thay vì `bisect_right` (cho phép giá trị bằng `last`, vi phạm "nghiêm ngặt").

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](#p0300): nền tảng của ý tưởng "giữ phần tử cuối nhỏ nhất".
- [801. Minimum Swaps To Make Sequences Increasing](#p0801): DP hai trạng thái (đổi hay không đổi) để hai mảng cùng tăng nghiêm ngặt.
- [354. Russian Doll Envelopes](#p0354): LIS hai chiều với sắp xếp khéo và tìm kiếm nhị phân.
- [1626. Best Team With No Conflicts](#p1626): sắp xếp rồi DP kiểu LIS với điều kiện không xung đột.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](#p0354) (Array, Binary Search, Dynamic Programming, Longest Increasing Subsequence, Sorting)
- [300. Longest Increasing Subsequence](#p0300) (Array, Binary Search, Dynamic Programming, Longest Increasing Subsequence)
- [646. Maximum Length of Pair Chain](#p0646) (Array, Dynamic Programming, Longest Increasing Subsequence, Sorting)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Sorting)
- [1235. Maximum Profit in Job Scheduling](#p1235) (Array, Binary Search, Dynamic Programming, Sorting)
- [1626. Best Team With No Conflicts](#p1626) (Array, Dynamic Programming, Longest Increasing Subsequence, Sorting)

---

## <a id="p1191"></a>1191. K-Concatenation Maximum Sum

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/k-concatenation-maximum-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1191-k-concatenation-maximum-sum/)

### Bài toán hỏi gì

Viết mảng liên tiếp `k` lần thành một mảng dài. Tìm tổng lớn nhất của một đoạn con liên tiếp trong mảng dài đó (được chọn đoạn rỗng, tổng 0), trả về theo modulo 1 000 000 007.

### Cách nghĩ

- **Ngây thơ:** dựng mảng dài `n · k` rồi chạy Kadane ([53. Maximum Subarray](#p0053)). Với `n` và `k` cùng tới 10⁵, mảng dài 10¹⁰ phần tử: không thể.
- **Câu hỏi mở khóa:** đoạn tốt nhất trong mảng lặp lại trông như thế nào? Chỉ có ba dạng:
  1. nằm gọn trong **một bản sao**;
  2. **hậu tố** của một bản sao nối với **tiền tố** của bản sao kế tiếp (vắt qua một "đường nối");
  3. hậu tố + **vài bản sao nguyên vẹn** + tiền tố.
- Dạng 1 và 2 đều nằm gọn trong **hai bản sao liên tiếp**, nên Kadane trên `arr + arr` bắt được cả hai.
- Dạng 3 chỉ có lợi khi **tổng cả mảng dương**: mỗi bản sao nguyên vẹn cộng thêm `total`. Khi đó nên lấy **tất cả** `k - 2` bản sao ở giữa. Nếu `total ≤ 0`, chèn thêm bản sao chỉ làm tổng không tăng, nên dạng 3 không bao giờ tốt hơn dạng 2.
- Kết luận gọn: với `k ≥ 2`, đáp án là `kadane(arr + arr) + max(0, total) · (k - 2)`; với `k = 1`, chỉ là `kadane(arr)`.
- Vì sao cộng thẳng được? Khi `total > 0`, với mọi đoạn `i..j` trong một bản sao, "hậu tố từ `i`" cộng "tiền tố tới `j`" bằng tổng đoạn đó cộng `total`, tức là lớn hơn. Vậy đoạn tốt nhất trong hai bản sao luôn là một hậu tố nối với một tiền tố qua đường nối, và ta chèn `k - 2` bản sao nguyên vẹn vào đúng đường nối đó.
- **Cẩn thận tràn số:** giá trị thật có thể tới cỡ 10¹⁴. Tính bằng số 64 bit (hoặc số thực double trong JS, vẫn chính xác dưới 2⁵³) và chỉ lấy modulo ở cuối. Lấy modulo giữa chừng rồi so sánh `max` là sai.

### Kiến thức cần có trước

- Thuật toán Kadane: [53. Maximum Subarray](#p0053), ở đây với biến thể cho phép đoạn rỗng (khởi tạo `best = 0`).
- Phân tích cấu trúc của nghiệm tối ưu theo trường hợp.
- Số học modulo và giới hạn kiểu số nguyên.

### Ý tưởng và sơ đồ

Ba dạng của đoạn tốt nhất trên mảng lặp lại:

```mermaid
flowchart TD
    S["Đoạn tốt nhất trong k bản sao"] --> A["Dạng 1: trong một bản sao"]
    S --> B["Dạng 2: hậu tố + tiền tố<br/>qua một đường nối"]
    S --> C["Dạng 3: hậu tố + (k-2) bản sao + tiền tố"]
    A --> K2["Kadane trên arr + arr"]
    B --> K2
    C --> Q{"total > 0?"}
    Q -- "Có" --> ADD["Kadane(arr + arr) + (k-2)·total"]
    Q -- "Không" --> K2
```

Ví dụ `arr = [2, -5, 1, 3]`, `k = 4`, `total = 1`:

```mermaid
flowchart LR
    X["arr + arr = 2,-5,1,3,2,-5,1,3"] --> K["Kadane: đoạn 1,3,2 = 6"]
    K --> P["total = 1 > 0<br/>cộng (4-2)·1 = 2"]
    P --> R(["Đáp án 8:<br/>1,3 | 2,-5,1,3 | 2,-5,1,3 | 2"])
```

### Các bước giải

1. Nếu `k == 1`: trả về Kadane (tối thiểu 0) trên mảng, lấy modulo.
2. Ngược lại chạy Kadane (tối thiểu 0) trên hai bản sao nối nhau (duyệt mảng hai lần, không cần tạo mảng mới).
3. Tính `total`; nếu dương, cộng thêm `(k - 2) · total`.
4. Trả về kết quả modulo 1 000 000 007.

### Độ phức tạp

- **Thời gian:** O(n): hai lượt Kadane và một lượt tính tổng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với cấu trúc lặp lại hoặc vòng tròn, hãy hỏi "nghiệm tối ưu vắt qua bao nhiêu đường nối?"; thường chỉ cần xét hai bản sao.
- Dấu của tổng toàn mảng quyết định có nên lấy thêm bản sao nguyên vẹn hay không.
- Lấy modulo **sau khi** đã so sánh xong; so sánh giá trị đã modulo là sai.
- Trường hợp `k = 1` phải tách riêng, vì `k - 2` khi đó âm.

### Bài nâng cao gợi ý

- [918. Maximum Sum Circular Subarray](#p0918): đoạn được vòng qua cuối mảng một lần; lời giải dùng tổng trừ đoạn nhỏ nhất.
- [1186. Maximum Subarray Sum with One Deletion](#p1186): mở rộng Kadane bằng trạng thái "đã xóa một phần tử".
- [152. Maximum Product Subarray](#p0152): một biến thể khác của DP "kết thúc tại i" khi phép toán là nhân.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1218"></a>1218. Longest Arithmetic Subsequence of Given Difference

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/) · [Lời giải 4 ngôn ngữ](../../medium/1218-longest-arithmetic-subsequence-of-given-difference/)

### Bài toán hỏi gì

Cho một mảng số nguyên và một số `difference`. Hãy chọn ra một dãy con (giữ thứ tự, được bỏ qua phần tử) sao cho mỗi phần tử lớn hơn phần tử ngay trước nó đúng `difference` đơn vị, và trả về độ dài lớn nhất có thể của dãy con đó.

### Cách nghĩ

- **Ngây thơ:** đây trông giống bài dãy con tăng dài nhất (LIS). Cách DP kinh điển là `dp[i] = 1 + max(dp[j])` với mọi `j < i` thỏa `arr[i] - arr[j] = difference`, tốn O(n²). Với n tới 10^5 thì quá chậm.
- **Câu hỏi mở khóa:** khi đứng ở phần tử `x`, phần tử đứng ngay trước nó trong dãy con **bắt buộc** phải có giá trị `x - difference`. Không có lựa chọn nào khác! Vậy ta không cần duyệt mọi `j`, chỉ cần hỏi: *chuỗi dài nhất kết thúc bằng giá trị `x - difference` mà ta đã gặp là bao nhiêu?*
- Câu hỏi "giá trị này đã gặp chưa, và kèm thông tin gì?" là tín hiệu của **bảng băm**. Trạng thái DP được đánh chỉ số theo **giá trị**, không theo vị trí.
- **Vì sao chỉ cần lưu một số cho mỗi giá trị?** Nếu giá trị `v` xuất hiện nhiều lần, lần xuất hiện sau luôn kết thúc một chuỗi dài ít nhất bằng lần trước (nó có thể nối vào mọi thứ mà lần trước nối được, và còn nhiều phần tử đứng trước hơn). Nên ghi đè là an toàn.

### Kiến thức cần có trước

- Dãy con và quy hoạch động cơ bản kiểu "độ dài tốt nhất kết thúc tại đây" (xem [300. Longest Increasing Subsequence](#p0300)).
- Bảng băm và mẫu "phần bù" như trong [1. Two Sum](01-mang-va-bang-bam.md#p0001): thay vì tìm cặp, hỏi thẳng giá trị còn thiếu.

### Ý tưởng và sơ đồ

Gọi `best[v]` là độ dài chuỗi dài nhất (đã thấy) kết thúc bằng giá trị `v`. Mỗi phần tử `x` chỉ "nhìn" về đúng một ô: `best[x - difference]`.

Chạy tay với `arr = [1, 5, 7, 8, 5, 3, 4, 2, 1]`, `difference = -2`:

```mermaid
flowchart LR
    A["x = 1<br/>tra 3: không có<br/>best[1] = 1"] --> B["x = 5<br/>tra 7: không<br/>best[5] = 1"]
    B --> C["x = 7<br/>tra 9: không<br/>best[7] = 1"]
    C --> D["x = 8<br/>best[8] = 1"]
    D --> E["x = 5<br/>tra 7: có 1<br/>best[5] = 2"]
    E --> F["x = 3<br/>tra 5: có 2<br/>best[3] = 3"]
    F --> G["x = 4, 2<br/>best[4] = 1<br/>best[2] = 1"]
    G --> H["x = 1<br/>tra 3: có 3<br/>best[1] = 4"]
    H --> R(["Đáp án 4: 7, 5, 3, 1"])
```

Lưu ý lần gặp `5` thứ hai ghi đè `best[5]` từ 1 lên 2: đúng như lập luận "lần sau không tệ hơn lần trước".

So sánh hai cách chuyển trạng thái:

```mermaid
flowchart TD
    X["Đứng ở phần tử x"] --> Q{"Bước nhảy cố định?"}
    Q -- "Không (LIS thường)" --> L["Phải xét mọi j phía trước<br/>O(n) mỗi bước, tổng O(n²)"]
    Q -- "Có, bằng difference" --> M["Chỉ có một tiền thân hợp lệ:<br/>giá trị x - difference"]
    M --> H["Tra bảng băm O(1)<br/>best[x] = best[x - difference] + 1"]
```

### Các bước giải

1. Tạo bảng băm `best` rỗng (giá trị → độ dài chuỗi dài nhất kết thúc bằng giá trị đó) và biến `ans = 0`.
2. Duyệt từng `x` theo thứ tự: `len = best.get(x - difference, 0) + 1`.
3. Gán `best[x] = len` và cập nhật `ans = max(ans, len)`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử một lần tra và một lần ghi bảng băm.
- **Bộ nhớ:** O(n) cho bảng băm (tối đa số giá trị khác nhau).

### Sau bài này bạn nên biết

- Khi quan hệ giữa hai phần tử liên tiếp **được xác định duy nhất** (ở đây: hiệu cố định), DP không cần vòng lặp trong; hãy đánh chỉ số trạng thái theo giá trị và tra bảng băm.
- Ghi đè trạng thái theo giá trị là an toàn khi lần xuất hiện sau "trội" hơn lần trước. Luôn tự kiểm tra lý lẽ này trước khi ghi đè.
- `difference = 0` vẫn chạy đúng: mỗi lần gặp lại cùng giá trị thì chuỗi dài thêm 1. `difference` âm cũng không cần xử lý riêng.

### Bài nâng cao gợi ý

- [1027. Longest Arithmetic Subsequence](#p1027): không cho trước công sai, phải lưu DP theo cặp (vị trí, công sai).
- [446. Arithmetic Slices II - Subsequence](#p0446): đếm mọi dãy con cấp số cộng, cũng dùng bảng băm theo công sai cho từng vị trí.
- [1048. Longest String Chain](#p1048): cùng ý "tiền thân được xác định từ chính phần tử", tra bảng băm theo chuỗi.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): dãy số liên tiếp dài nhất (không cần giữ thứ tự), cũng dựa vào câu hỏi "giá trị kề bên có trong tập không".

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Array, Dynamic Programming, Hash Table)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, Hash Table)
- [691. Stickers to Spell Word](#p0691) (Array, Dynamic Programming, Hash Table)
- [740. Delete and Earn](#p0740) (Array, Dynamic Programming, Hash Table)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Hash Table)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Dynamic Programming, Hash Table)

---

## <a id="p1220"></a>1220. Count Vowels Permutation

**Độ khó:** Khó · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/count-vowels-permutation/) · [Lời giải 4 ngôn ngữ](../../hard/1220-count-vowels-permutation/)

### Bài toán hỏi gì

Đếm số chuỗi độ dài `n` chỉ gồm năm nguyên âm thường, trong đó mỗi cặp chữ đứng cạnh nhau phải tuân theo một bảng quy định chữ nào được phép đứng sau chữ nào (ví dụ sau `a` chỉ được là `e`). Kết quả lấy modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** sinh mọi chuỗi rồi kiểm tra: 5^n chuỗi, vô vọng với n tới 2·10^4.
- **Câu hỏi mở khóa:** khi nối thêm một chữ vào cuối, ta cần biết gì về phần đã có? *Chỉ chữ cuối cùng.* Mọi thứ phía trước không ảnh hưởng đến lựa chọn tiếp theo. Đây chính là dấu hiệu của **quy hoạch động theo trạng thái "chữ cuối"**.
- Vậy trạng thái chỉ có 5 giá trị: `cnt[v]` = số chuỗi hợp lệ độ dài hiện tại kết thúc bằng nguyên âm `v`. Mỗi lần tăng độ dài, ta tính lại 5 con số từ 5 con số cũ.
- **Mẹo đọc quy tắc ngược:** đề cho "sau X được đặt Y". Để tính `cnt mới[Y]` tiện hơn khi lật lại thành "Y được đứng sau những chữ nào". Lật bảng một lần, công thức hiện ra ngay.
- Bản chất đây là **đếm đường đi độ dài n - 1 trên một đồ thị có hướng 5 đỉnh**. Góc nhìn này cho phép tăng tốc bằng lũy thừa ma trận nếu cần.

### Kiến thức cần có trước

- Quy hoạch động với mảng lăn (chỉ giữ tầng trước), như [70. Climbing Stairs](#p0070) (Climbing Stairs).
- Phép đồng dư khi cộng số lớn.

### Ý tưởng và sơ đồ

Đồ thị "được phép đứng sau" (mũi tên X → Y nghĩa là Y có thể đứng ngay sau X):

```mermaid
flowchart LR
    A(("a")) --> E(("e"))
    E --> A
    E --> I(("i"))
    I --> A
    I --> E
    I --> O(("o"))
    I --> U(("u"))
    O --> I
    O --> U
    U --> A
```

Đọc ngược các mũi tên đi **vào** mỗi đỉnh, ta có công thức chuyển:

- `a mới = e + i + u`
- `e mới = a + i`
- `i mới = e + o`
- `o mới = i`
- `u mới = i + o`

Bảng giá trị vài tầng đầu:

```mermaid
flowchart LR
    L1["n = 1<br/>a e i o u = 1 1 1 1 1<br/>tổng 5"] --> L2["n = 2<br/>a 3, e 2, i 2, o 1, u 2<br/>tổng 10"]
    L2 --> L3["n = 3<br/>a 6, e 5, i 3, o 2, u 3<br/>tổng 19"]
    L3 --> L4["... n = 5<br/>tổng 68"]
```

### Các bước giải

1. Khởi tạo `a = e = i = o = u = 1` (độ dài 1).
2. Lặp `n - 1` lần: tính đồng thời năm giá trị mới theo công thức trên, lấy modulo 10^9 + 7. Phải tính từ bộ giá trị **cũ** (dùng biến tạm hoặc gán đồng thời).
3. Trả về tổng năm giá trị modulo 10^9 + 7.

### Độ phức tạp

- **Thời gian:** O(n), mỗi tầng tốn hằng số phép tính.
- **Bộ nhớ:** O(1), chỉ năm biến.

Nếu n rất lớn (ví dụ 10^18), viết chuyển trạng thái thành ma trận 5×5 và lũy thừa nhanh, đạt O(5³ · log n).

### Sau bài này bạn nên biết

- Khi lựa chọn tiếp theo chỉ phụ thuộc vào **phần tử cuối**, trạng thái DP là "phần tử cuối", và bài đếm chuỗi biến thành đếm đường đi trên đồ thị nhỏ.
- **Lật quy tắc** "sau X là Y" thành "Y đứng sau những ai" giúp viết công thức kéo (pull) gọn gàng.
- Bẫy hay gặp: cập nhật tại chỗ làm lẫn giá trị cũ và mới. Luôn tính đủ năm giá trị mới rồi mới gán.
- Trong C#, cộng ba số gần 10^9 có thể tràn `int`, dùng `long`. Trong JS, số vẫn nằm trong phạm vi an toàn 2^53.

### Bài nâng cao gợi ý

- [935. Knight Dialer](#p0935): cùng mẫu đếm đường đi trên đồ thị nhỏ (bàn phím số), trạng thái là phím cuối.
- [552. Student Attendance Record II](#p0552): DP đếm chuỗi với trạng thái gồm số lần vắng và chuỗi đi muộn liên tiếp.
- [1223. Dice Roll Simulation](#p1223): trạng thái phải mang thêm độ dài chuỗi lặp ở cuối.
- [1137. N-th Tribonacci Number](#p1137): truy hồi tuyến tính có thể tăng tốc bằng lũy thừa ma trận.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p1223"></a>1223. Dice Roll Simulation

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/dice-roll-simulation/) · [Lời giải 4 ngôn ngữ](../../hard/1223-dice-roll-simulation/)

### Bài toán hỏi gì

Tung một con xúc xắc 6 mặt `n` lần. Mặt `i` không được xuất hiện quá `rollMax[i]` lần **liên tiếp**. Đếm số dãy kết quả hợp lệ, lấy modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** sinh 6^n dãy rồi kiểm tra, vô vọng với n tới 5000.
- **Câu hỏi mở khóa:** khi thêm lần tung tiếp theo, ta cần nhớ gì về dãy đã có để biết lần tung đó có hợp lệ? Không cần cả dãy, chỉ cần **mặt cuối cùng** và **chuỗi lặp ở cuối dài bao nhiêu**. So với bài [1220. Count Vowels Permutation](#p1220) (chỉ cần chữ cuối), ở đây trạng thái phải mang thêm "độ dài chuỗi lặp", vì ràng buộc nói về số lần liên tiếp.
- Trạng thái: `(f, k)` = dãy kết thúc bằng đúng `k` lần mặt `f` liên tiếp (lần trước đó là mặt khác hoặc không có). Có tối đa 6 × 15 = 90 trạng thái mỗi tầng.
- **Chuyển trạng thái chỉ có hai kiểu:**
  - Tung **mặt khác** `f`: mọi dãy không kết thúc bằng `f` đều có thể làm vậy, tạo chuỗi mới độ dài 1. Gọn nhất là lấy *tổng tất cả* trừ đi *những dãy đang kết thúc bằng f*.
  - Tung **lại mặt f**: chuỗi dài thêm 1, từ `(f, k - 1)` sang `(f, k)`, chỉ khi `k ≤ rollMax[f]`. Chuỗi đã chạm trần thì không có lối đi tiếp với `f`, tự nhiên bị loại.
- Mẹo "tổng trừ phần bù" giúp tránh vòng lặp qua 5 mặt khác cho mỗi mặt.

### Kiến thức cần có trước

- DP đếm theo tầng với mảng lăn, như [70. Climbing Stairs](#p0070) (Climbing Stairs).
- Bài DP theo "phần tử cuối" như [1220. Count Vowels Permutation](#p1220).
- Phép trừ trong đồng dư: cộng thêm modulus trước khi lấy dư để không ra số âm.

### Ý tưởng và sơ đồ

Gọi `run[f][k]` là số dãy độ dài hiện tại có trạng thái `(f, k)`, `end[f] = Σ_k run[f][k]`, `total = Σ_f end[f]`.

```mermaid
flowchart LR
    subgraph T["Tầng i"]
        A1["(f, 1)"]
        A2["(f, 2)"]
        AM["(f, rollMax[f])"]
        G["Các dãy kết thúc<br/>bằng mặt khác f"]
    end
    subgraph N["Tầng i + 1"]
        B1["(f, 1)"]
        B2["(f, 2)"]
        B3["(f, 3)"]
    end
    G -- "tung f" --> B1
    A1 -- "tung lại f" --> B2
    A2 -- "tung lại f" --> B3
    AM -- "tung lại f: vượt trần, bỏ" --> X(["loại"])
```

Chạy tay với `n = 2`, `rollMax = [1, 1, 2, 2, 2, 3]`:

```mermaid
flowchart TD
    L1["Tầng 1: mỗi mặt có (f, 1) = 1<br/>total = 6"] --> L2a["Mặt 1, 2 (trần 1):<br/>(f,1) = 6 - 1 = 5, không có (f,2)<br/>mỗi mặt 5"]
    L1 --> L2b["Mặt 3..6 (trần ≥ 2):<br/>(f,1) = 5, (f,2) = 1<br/>mỗi mặt 6"]
    L2a --> R(["Tổng = 2·5 + 4·6 = 34"])
    L2b --> R
```

Đúng bằng 36 dãy trừ đi hai dãy bị cấm `(1,1)` và `(2,2)`.

### Các bước giải

1. Khởi tạo tầng 1: `run[f][1] = 1` với mọi mặt `f`.
2. Lặp `n - 1` lần:
   - Tính `end[f]` và `total` (modulo).
   - Tầng mới: `new[f][1] = (total - end[f] + MOD) % MOD`; `new[f][k] = run[f][k - 1]` với `2 ≤ k ≤ rollMax[f]`.
3. Trả về tổng mọi `run[f][k]` của tầng cuối, modulo 10^9 + 7.

### Độ phức tạp

- **Thời gian:** O(n · 6 · R), R = max(rollMax) ≤ 15, tức khoảng 4,5 · 10^5 phép tính.
- **Bộ nhớ:** O(6 · R) cho hai tầng.

### Sau bài này bạn nên biết

- Ràng buộc kiểu "không quá k lần liên tiếp" luôn gợi ý đưa **độ dài chuỗi lặp hiện tại** vào trạng thái DP.
- Mẹo **"tổng trừ phần không hợp lệ"** để tính chuyển từ mọi trạng thái khác, giảm một vòng lặp.
- Bẫy: phép trừ trong đồng dư có thể ra số âm (Python tự xử lý, JS/C# thì không); trong C# dùng `long` khi cộng nhiều giá trị.
- Có một lời giải khác chỉ dùng `dp[i][f]` và trừ đi các dãy vi phạm bằng cách nhìn lùi `rollMax[f] + 1` bước; hai cách cùng độ phức tạp, cách theo độ dài chuỗi dễ chứng minh hơn.

### Bài nâng cao gợi ý

- [1220. Count Vowels Permutation](#p1220): phiên bản đơn giản hơn, trạng thái chỉ là chữ cuối.
- [552. Student Attendance Record II](#p0552): trạng thái gồm số lần vắng và số lần đi muộn liên tiếp ở cuối, rất giống bài này.
- [935. Knight Dialer](#p0935): đếm dãy theo đồ thị chuyển trạng thái cố định.
- [1269. Number of Ways to Stay in the Same Place After Some Steps](#p1269): DP đếm theo số bước và vị trí, cùng kiểu chuyển tầng.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1235"></a>1235. Maximum Profit in Job Scheduling

**Độ khó:** Khó · **Tag:** Array, Binary Search, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-profit-in-job-scheduling/) · [Lời giải 4 ngôn ngữ](../../hard/1235-maximum-profit-in-job-scheduling/)

### Bài toán hỏi gì

Mỗi công việc có thời điểm bắt đầu, thời điểm kết thúc và lợi nhuận. Chọn một số công việc không chồng lấn nhau (một việc được bắt đầu đúng lúc việc khác kết thúc) sao cho tổng lợi nhuận lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con công việc, kiểm tra không chồng lấn: O(2ⁿ), vô vọng với n tới 5·10⁴.
- **Tham lam có được không?** Với bài "chọn **nhiều** việc nhất" ([435. Non-overlapping Intervals](11-tham-lam.md#p0435)), tham lam theo thời điểm kết thúc sớm nhất là đúng. Nhưng ở đây mỗi việc có **trọng số** khác nhau: một việc dài lợi nhuận lớn có thể đáng giá hơn ba việc ngắn. Tham lam vỡ, cần quy hoạch động.
- **Câu hỏi mở khóa:** sắp xếp theo thời điểm kết thúc, rồi hỏi về **việc cuối cùng** trong số `i + 1` việc đầu: chọn hay không chọn?
  - Không chọn: đáp án như với `i` việc đầu.
  - Chọn: cộng lợi nhuận của nó, và phía trước chỉ được dùng các việc **kết thúc trước hoặc đúng lúc nó bắt đầu**.
- Vì đã sắp theo thời điểm kết thúc, các việc "kết thúc ≤ start" tạo thành **một tiền tố** của danh sách. Độ dài tiền tố đó tìm bằng **tìm kiếm nhị phân**. Đây là lý do sắp theo `end` chứ không theo `start`.
- Kết hợp lại: `best[i + 1] = max(best[i], best[j] + profit)`, với `j` là số việc trong `i` việc đầu có `end ≤ start` của việc đang xét.

### Kiến thức cần có trước

- Sắp xếp theo khóa và giữ liên kết giữa các mảng song song.
- Tìm kiếm nhị phân cận trên (`bisect_right`): [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Quy hoạch động "chọn hay bỏ" trên tiền tố, như [198. House Robber](#p0198).

### Ý tưởng và sơ đồ

Quan hệ phụ thuộc của bảng `best`: mỗi ô chỉ nhìn về ô ngay trước và một ô xa hơn tìm bằng nhị phân.

```mermaid
flowchart LR
    B0["best[j]<br/>j việc kết thúc ≤ start"] -- "+ profit (chọn)" --> BI1["best[i+1]"]
    BI["best[i]"] -- "bỏ" --> BI1
    BS["Nhị phân trên ends[0..i)"] --> B0
```

Ví dụ: các việc `(start, end, profit)` = `(1,3,50)`, `(2,4,10)`, `(3,5,40)`, `(3,6,70)`, đã sắp theo `end`:

```mermaid
flowchart TD
    J0["Việc 1 (1,3,50): j = 0<br/>best[1] = max(0, 0 + 50) = 50"] --> J1["Việc 2 (2,4,10): end ≤ 2? không, j = 0<br/>best[2] = max(50, 0 + 10) = 50"]
    J1 --> J2["Việc 3 (3,5,40): end ≤ 3? có việc 1, j = 1<br/>best[3] = max(50, 50 + 40) = 90"]
    J2 --> J3["Việc 4 (3,6,70): j = 1<br/>best[4] = max(90, 50 + 70) = 120"]
    J3 --> R(["Đáp án 120"])
```

Chú ý dùng `≤` (cận trên) chứ không phải `<`: việc kết thúc lúc 3 vẫn ghép được với việc bắt đầu lúc 3.

### Các bước giải

1. Ghép ba mảng thành danh sách việc, sắp theo thời điểm kết thúc; lưu mảng `ends` đã sắp.
2. `best[0] = 0`.
3. Với việc thứ `i` (theo thứ tự đã sắp): tìm nhị phân `j` = số phần tử trong `ends[0..i)` không lớn hơn `start`.
4. `best[i + 1] = max(best[i], best[j] + profit)`.
5. Trả về `best[n]`.

### Độ phức tạp

- **Thời gian:** O(n log n): sắp xếp và một lần tìm nhị phân cho mỗi việc.
- **Bộ nhớ:** O(n) cho danh sách đã sắp và bảng `best`.

### Sau bài này bạn nên biết

- **Lập lịch khoảng có trọng số** là khuôn mẫu kinh điển: sắp theo điểm kết thúc + DP "chọn hay bỏ" + tìm nhị phân việc tương thích gần nhất.
- Phân biệt bài không trọng số (tham lam đủ) với bài có trọng số (cần DP).
- Biên `≤` hay `<` quyết định hai khoảng chạm đầu có được ghép không: đọc kỹ đề và chọn `bisect_right` hay `bisect_left` cho đúng.
- Tổng lợi nhuận tối đa ở đây khoảng 5·10⁸, vẫn vừa `int` 32 bit; với giới hạn lớn hơn phải dùng 64 bit.

### Bài nâng cao gợi ý

- [1751. Maximum Number of Events That Can Be Attended II](#p1751): thêm giới hạn chọn tối đa k sự kiện, DP thêm một chiều.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): phiên bản không trọng số, tham lam theo điểm kết thúc.
- [646. Maximum Length of Pair Chain](#p0646): chuỗi khoảng dài nhất, cùng ý sắp theo điểm kết thúc.
- [1353. Maximum Number of Events That Can Be Attended](11-tham-lam.md#p1353): mỗi sự kiện chỉ cần một ngày, tham lam với hàng đợi ưu tiên.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](#p0354) (Array, Binary Search, Dynamic Programming, Sorting)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Sorting)
- [1187. Make Array Strictly Increasing](#p1187) (Array, Binary Search, Dynamic Programming, Sorting)
- [1751. Maximum Number of Events That Can Be Attended II](#p1751) (Array, Binary Search, Dynamic Programming, Sorting)
- [2008. Maximum Earnings From Taxi](#p2008) (Array, Binary Search, Dynamic Programming, Sorting)
- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035) (Array, Binary Search, Dynamic Programming, Sorting)

---

## <a id="p1262"></a>1262. Greatest Sum Divisible by Three

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/greatest-sum-divisible-by-three/) · [Lời giải 4 ngôn ngữ](../../medium/1262-greatest-sum-divisible-by-three/)

### Bài toán hỏi gì

Chọn một tập con các số nguyên dương sao cho tổng chia hết cho 3 và tổng đó lớn nhất có thể.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con, O(2^n). Không khả thi với n tới 40.000.
- **Hướng tham lam:** lấy tổng tất cả. Nếu dư 1, bỏ số nhỏ nhất dư 1 hoặc hai số nhỏ nhất dư 2; nếu dư 2 thì ngược lại. Đúng, nhưng phải xét kỹ nhiều trường hợp và dễ quên một nhánh.
- **Câu hỏi then chốt:** để quyết định tương lai, ta cần nhớ gì về một tổng? Chỉ cần **số dư khi chia 3**. Hai tổng cùng số dư thì "tương lai" giống hệt nhau, nên chỉ cần giữ tổng **lớn nhất** cho mỗi số dư.
- Vậy trạng thái chỉ có 3 ô: `best[r]` là tổng lớn nhất đã đạt được có số dư `r`. Mỗi số mới `x` hoặc bị bỏ qua, hoặc cộng vào một trong ba tổng, đưa nó sang ô `(best[r] + x) mod 3`. Đây là DP kiểu cái túi với "dung lượng" là số dư.
- Lưu ý cập nhật từ bản sao của `best` để không dùng một số hai lần trong cùng một bước.

### Kiến thức cần có trước

- Số học đồng dư: `(a + b) mod 3 = ((a mod 3) + (b mod 3)) mod 3`.
- DP chọn/không chọn từng phần tử ([198. House Robber](#p0198), cái túi 0/1).

### Ý tưởng và sơ đồ

Chuyển trạng thái với một số `x`:

```mermaid
flowchart LR
    B0["best[0]"] -- "+ x" --> N["vào ô (best[r] + x) mod 3<br/>của bảng mới, giữ max"]
    B1["best[1]"] -- "+ x" --> N
    B2["best[2]"] -- "+ x" --> N
    K["bỏ qua x:<br/>bảng mới bắt đầu bằng bản sao"] --> N
```

Lần theo `nums = [3, 6, 5, 1, 8]` (`-` nghĩa là chưa có tổng nào):

```mermaid
flowchart TD
    S["ban đầu: [0, -, -]"] --> A["x=3: [3, -, -]"]
    A --> B["x=6: [9, -, -]"]
    B --> C["x=5: [9, -, 14]"]
    C --> D["x=1: [15, 10, 14]"]
    D --> E["x=8: [18, 22, 23]"]
    E --> R(["đáp án best[0] = 18"])
```

### Các bước giải

1. `best = [0, không có, không có]` (tập rỗng có tổng 0).
2. Với mỗi `x`: `next = bản sao của best`; với mỗi `r` mà `best[r]` tồn tại, đặt `s = best[r] + x` và `next[s mod 3] = max(next[s mod 3], s)`.
3. `best = next`.
4. Trả về `best[0]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi số xử lý 3 trạng thái.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đề hỏi "chia hết cho k", hãy nghĩ **trạng thái = số dư mod k**: chỉ k trạng thái dù tổng có thể rất lớn.
- Với mỗi trạng thái chỉ giữ **giá trị tốt nhất**, vì hai lịch sử cùng trạng thái có tương lai như nhau.
- Đánh dấu "chưa đạt được" cẩn thận: dùng −1 (vì tổng không âm) hoặc −∞, nhưng đừng lấy −∞ mod 3.
- Cách làm mở rộng thẳng cho mọi k: bảng `best` có k ô, thời gian O(n·k).

### Bài nâng cao gợi ý

- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363): cùng ý tưởng số dư mod 3, nhưng phải dựng số lớn nhất từ các chữ số.
- [974. Subarray Sums Divisible by K](18-mang-cong-don-va-cay-fenwick.md#p0974): số dư mod k trên tổng tiền tố cho đoạn con.
- [416. Partition Equal Subset Sum](#p0416): DP chọn/không chọn với trạng thái là tổng.
- [198. House Robber](#p0198): DP chọn/không chọn cơ bản với vài trạng thái.

### Bài liên quan (cùng tag)

- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Greedy, Sorting)
- [646. Maximum Length of Pair Chain](#p0646) (Array, Dynamic Programming, Greedy, Sorting)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Dynamic Programming, Greedy, Sorting)
- [1402. Reducing Dishes](11-tham-lam.md#p1402) (Array, Dynamic Programming, Greedy, Sorting)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming, Greedy)

---

## <a id="p1269"></a>1269. Number of Ways to Stay in the Same Place After Some Steps

**Độ khó:** Khó · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/) · [Lời giải 4 ngôn ngữ](../../hard/1269-number-of-ways-to-stay-in-the-same-place-after-some-steps/)

### Bài toán hỏi gì

Một con trỏ đứng ở ô 0 của mảng dài `arrLen`. Mỗi bước nó sang trái một ô, sang phải một ô, hoặc đứng yên, và không bao giờ được ra khỏi mảng. Đếm số cách thực hiện đúng `steps` bước mà kết thúc lại ở ô 0, lấy dư cho 1 000 000 007.

### Cách nghĩ

- **Ngây thơ:** thử mọi dãy bước, có `3^steps` dãy. Với `steps` tới 500 thì không thể.
- **Nhận ra cấu trúc con lặp lại:** số cách đến ô `i` sau `t` bước chỉ phụ thuộc vào số cách đến các ô `i−1`, `i`, `i+1` sau `t−1` bước. Không cần nhớ đường đi đã qua. Đó là dấu hiệu của **quy hoạch động theo (số bước, vị trí)**.
- **Công thức:** `dp[t][i] = dp[t−1][i] + dp[t−1][i−1] + dp[t−1][i+1]`, ô ngoài mảng tính là 0. Đáp án `dp[steps][0]`.
- **Trở ngại:** `arrLen` có thể tới 10^6, bảng `500 × 10^6` quá lớn.
- **Quan sát then chốt:** con trỏ phải **quay về 0**. Đi tới ô `i` mất ít nhất `i` bước, quay về mất thêm `i` bước. Nếu `i > steps / 2` thì không kịp quay về. Vậy chỉ cần các ô `0..min(arrLen − 1, steps / 2)`, tối đa 251 ô. Một quan sát vật lý đơn giản đã cắt chiều rộng bảng từ một triệu xuống vài trăm.

### Kiến thức cần có trước

- Quy hoạch động đếm số đường đi, như [70. Climbing Stairs](#p0070) và [62. Unique Paths](#p0062).
- Phép lấy dư khi cộng dồn số lớn.
- Kỹ thuật lăn mảng (chỉ giữ hàng trước) để tiết kiệm bộ nhớ.

### Ý tưởng và sơ đồ

Mỗi ô ở bước mới nhận đóng góp từ ba ô ở bước trước:

```mermaid
flowchart LR
    L["dp cũ[i-1]<br/>(sang phải)"] --> N["dp mới[i]"]
    M["dp cũ[i]<br/>(đứng yên)"] --> N
    R["dp cũ[i+1]<br/>(sang trái)"] --> N
```

Lần theo với `steps = 3`, `arrLen = 2` (chiều rộng `min(2, 3/2 + 1) = 2`):

```mermaid
flowchart TD
    T0["t=0: dp = [1, 0]"] --> T1["t=1: dp = [1+0, 0+1] = [1, 1]"]
    T1 --> T2["t=2: dp = [1+1, 1+1] = [2, 2]"]
    T2 --> T3["t=3: dp = [2+2, 2+2] = [4, 4]"]
    T3 --> A(["Đáp án dp[0] = 4"])
```

Bốn cách đó là: đứng yên ba lần; phải, trái, đứng; phải, đứng, trái; đứng, phải, trái.

Giới hạn chiều rộng:

```mermaid
flowchart TD
    Q{"Ô i có thể<br/>đi tới rồi quay về<br/>trong steps bước?"} -- "2i <= steps" --> K["Giữ ô i"]
    Q -- "2i > steps" --> D["Bỏ ô i: luôn 0 cách"]
    K --> W["width = min(arrLen, steps/2 + 1)"]
```

### Các bước giải

1. Tính `width = min(arrLen, steps // 2 + 1)`; `dp` dài `width`, `dp[0] = 1`.
2. Lặp `steps` lần: tạo `new[i] = (dp[i] + dp[i−1] + dp[i+1]) mod p`, bỏ qua láng giềng nằm ngoài `0..width−1`; gán `dp = new`.
3. Trả về `dp[0]`.

### Độ phức tạp

- **Thời gian:** O(steps · min(arrLen, steps)), tối đa khoảng 500 × 251 phép tính.
- **Bộ nhớ:** O(min(arrLen, steps)) cho hai hàng.

### Sau bài này bạn nên biết

- DP đếm đường đi trên trục: trạng thái là (số bước đã đi, vị trí), chuyển trạng thái từ các vị trí láng giềng.
- **Cắt không gian trạng thái** bằng lý lẽ khả thi: trạng thái nào không thể dẫn tới đích thì bỏ hẳn. Đây là cách biến một bảng khổng lồ thành bảng nhỏ.
- Bẫy tràn số: mỗi tổng có thể gần `3p`; dùng `long` trong C#, trong JavaScript vẫn nằm trong phạm vi số nguyên chính xác của số thực, nhưng phải lấy dư sau mỗi bước.
- Bẫy biên: với `arrLen = 1`, con trỏ chỉ có thể đứng yên, đáp án luôn là 1.

### Bài nâng cao gợi ý

- [576. Out of Boundary Paths](#p0576): cùng DP (bước, vị trí) trên lưới hai chiều, đếm đường đi ra ngoài.
- [688. Knight Probability in Chessboard](#p0688): đổi phép đếm thành xác suất, cùng khung DP theo số bước.
- [935. Knight Dialer](#p0935): DP theo số bước với tập chuyển trạng thái cố định.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p1277"></a>1277. Count Square Submatrices with All Ones

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/count-square-submatrices-with-all-ones/) · [Lời giải 4 ngôn ngữ](../../medium/1277-count-square-submatrices-with-all-ones/)

### Bài toán hỏi gì

Cho một ma trận 0/1, đếm tất cả các ma trận con **hình vuông** (mọi kích thước) mà mọi ô bên trong đều bằng 1.

### Cách nghĩ

- **Ngây thơ:** chọn góc trên trái, chọn cạnh, kiểm tra mọi ô của hình vuông. Khoảng O(m·n·min(m,n)³), quá chậm với ma trận 300 × 300.
- **Đổi góc nhìn:** thay vì liệt kê hình vuông theo góc trên trái, hãy **gán mỗi hình vuông cho góc dưới phải** của nó. Khi đó tổng số hình vuông = tổng, theo từng ô, của số hình vuông kết thúc tại ô đó.
- **Quan sát then chốt:** nếu hình vuông toàn 1 lớn nhất kết thúc tại `(i, j)` có cạnh `k`, thì các hình vuông cạnh `1, 2, ..., k` kết thúc tại đó cũng toàn 1 (chúng nằm gọn bên trong), và không có hình vuông lớn hơn. Vậy ô đó đóng góp **đúng `k`** hình vuông.
- Bài toán quy về tính "cạnh hình vuông lớn nhất kết thúc tại mỗi ô", đây chính là DP kinh điển của bài Maximal Square: một hình vuông cạnh `k` tại `(i, j)` cần ba hình vuông cạnh `k − 1` kết thúc ở ô trên, ô trái và ô chéo trên trái.
- Kết quả bất ngờ: chỉ cần **cộng bảng DP** của bài Maximal Square là ra đáp án.

### Kiến thức cần có trước

- Quy hoạch động trên lưới, như [62. Unique Paths](#p0062) và [64. Minimum Path Sum](#p0064).
- Công thức hình vuông lớn nhất: `dp = 1 + min(trên, trái, chéo)`.
- Kỹ thuật "phân loại đối tượng theo một điểm đại diện" để đếm không trùng, không sót.

### Ý tưởng và sơ đồ

Một ô nhận giá trị từ ba ô đã tính:

```mermaid
flowchart LR
    U["dp[i-1][j-1]<br/>(chéo)"] --> C["dp[i][j] = 1 + min(ba ô)"]
    V["dp[i-1][j]<br/>(trên)"] --> C
    W["dp[i][j-1]<br/>(trái)"] --> C
    C --> T["total += dp[i][j]"]
```

Ví dụ ma trận

```
0 1 1 1
1 1 1 1
0 1 1 1
```

cho bảng `dp`:

```
0 1 1 1
1 1 2 2
0 1 2 3
```

Tổng là `3 + 6 + 6 = 15`: 10 hình vuông cạnh 1, 4 hình vuông cạnh 2, 1 hình vuông cạnh 3.

```mermaid
flowchart TD
    A["Ô (2,3) có dp = 3"] --> B["Hình vuông cạnh 1 kết thúc ở (2,3)"]
    A --> C["Hình vuông cạnh 2 kết thúc ở (2,3)"]
    A --> D["Hình vuông cạnh 3 kết thúc ở (2,3)"]
    B --> E(["Đóng góp 3 hình vuông"])
    C --> E
    D --> E
```

### Các bước giải

1. Giữ hai hàng `prev` (hàng trên) và `cur` (hàng hiện tại), khởi tạo 0.
2. Với mỗi ô bằng 1: nếu ở cột 0 thì `cur[j] = 1`; ngược lại `cur[j] = 1 + min(prev[j], cur[j−1], prev[j−1])`. Cộng `cur[j]` vào `total`.
3. Ô bằng 0 giữ `cur[j] = 0`.
4. Sau mỗi hàng, `prev = cur`. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô O(1).
- **Bộ nhớ:** O(n) cho hai hàng (hoặc O(1) nếu được phép ghi đè lên ma trận đầu vào).

### Sau bài này bạn nên biết

- **Đếm theo điểm kết thúc**: gán mỗi đối tượng cho một ô đại diện duy nhất để tổng không trùng lặp.
- Giá trị DP "lớn nhất kết thúc tại đây" thường cũng chính là **số lượng** đối tượng kết thúc tại đây khi các đối tượng lồng nhau.
- Một bảng DP có thể trả lời nhiều câu hỏi: lấy `max` được Maximal Square, lấy `sum` được bài này.
- Bẫy: ô bằng 0 phải đặt `dp = 0` rõ ràng khi dùng lại mảng hàng.

### Bài nâng cao gợi ý

- [221. Maximal Square](#p0221): cùng bảng DP, nhưng lấy cạnh lớn nhất thay vì tổng.
- [1504. Count Submatrices With All Ones](07-ngan-xep.md#p1504): đếm hình chữ nhật thay vì hình vuông; cần thêm ngăn xếp đơn điệu hoặc chiều cao cột.
- [85. Maximal Rectangle](07-ngan-xep.md#p0085): hình chữ nhật toàn 1 lớn nhất, quy về histogram theo từng hàng.
- [1139. Largest 1-Bordered Square](#p1139): chỉ cần viền là 1, dùng đếm số 1 liên tiếp theo hàng và cột.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p1278"></a>1278. Palindrome Partitioning III

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/palindrome-partitioning-iii/) · [Lời giải 4 ngôn ngữ](../../hard/1278-palindrome-partitioning-iii/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường và số `k`. Được phép sửa một số chữ cái, sau đó phải cắt chuỗi thành đúng `k` đoạn liên tiếp không rỗng, mỗi đoạn là palindrome. Tìm số chữ cái phải sửa ít nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt `k − 1` vết cắt (tổ hợp `C(n−1, k−1)`), với mỗi cách tính chi phí từng đoạn. Số cách cắt bùng nổ theo cấp số mũ.
- **Tách thành hai tầng độc lập.** Sửa chữ trong một đoạn không ảnh hưởng tới đoạn khác. Vậy tổng chi phí = tổng chi phí của từng đoạn, và bài toán chia làm hai:
  1. **Chi phí biến một đoạn thành palindrome.** Đoạn `s[i..j]` cần sửa đúng một chữ cho mỗi cặp đối xứng khác nhau (chép chữ này sang chữ kia), không thể ít hơn. Các cặp đối xứng lồng nhau từ ngoài vào trong, nên `cost[i][j] = cost[i+1][j−1] + (s[i] ≠ s[j])`.
  2. **Chọn chỗ cắt.** Gọi `dp[p][j]` là chi phí nhỏ nhất để cắt `j` chữ đầu thành `p` đoạn. Đoạn cuối là `s[i..j−1]`, phần trước là `p − 1` đoạn: `dp[p][j] = min theo i của dp[p−1][i] + cost[i][j−1]`.
- **Vì sao DP đúng:** khi đã cố định đoạn cuối, cách tốt nhất cho phần trước không phụ thuộc vào đoạn cuối. Đó là **cấu trúc con tối ưu**, mẫu "chia mảng thành k phần" kinh điển.
- Điều kiện biên: `i ≥ p − 1` để mỗi đoạn trước đều không rỗng.

### Kiến thức cần có trước

- Kiểm tra và đo "độ lệch palindrome" bằng hai đầu đối xứng, như [125. Valid Palindrome](02-hai-con-tro.md#p0125).
- DP trên đoạn theo độ dài tăng dần, như bảng palindrome của [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) hay [132. Palindrome Partitioning II](#p0132).
- DP "chia dãy thành k phần" với vòng lặp theo điểm cắt cuối.

### Ý tưởng và sơ đồ

Hai tầng của lời giải:

```mermaid
flowchart TD
    S["Chuỗi s, số đoạn k"] --> C["Tầng 1: bảng cost[i][j]<br/>số chữ cần sửa để s[i..j] là palindrome"]
    C --> D["Tầng 2: dp[p][j]<br/>cắt j chữ đầu thành p đoạn"]
    D --> R(["Đáp án dp[k][n]"])
    C -. "cost[i][j] = cost[i+1][j-1] + (s[i] khác s[j])" .-> C
```

Chuyển trạng thái của tầng 2:

```mermaid
flowchart LR
    A["dp[p-1][i]<br/>i chữ đầu, p-1 đoạn"] --> B["+ cost[i][j-1]<br/>đoạn cuối s[i..j-1]"]
    B --> C["Ứng viên cho dp[p][j]"]
    C --> M["Lấy min theo i = p-1 .. j-1"]
```

Ví dụ `s = "abc"`, `k = 2`:

- `cost`: `"a"`, `"b"`, `"c"` bằng 0; `"ab"` bằng 1; `"bc"` bằng 1; `"abc"` bằng 1 (cặp a/c lệch).
- Một đoạn: `dp[1] = [−, 0, 1, 1]`.
- Hai đoạn cho cả chuỗi: cắt sau `a` được `0 + cost("bc") = 1`; cắt sau `ab` được `1 + cost("c") = 1`. Đáp án 1.

### Các bước giải

1. Lập bảng `cost[i][j]` theo độ dài tăng dần (độ dài 0 và 1 có chi phí 0).
2. Khởi tạo một đoạn: `dp[j] = cost[0][j−1]`.
3. Với `parts = 2..k`: tạo hàng mới, với `j = parts..n` lấy `min(dp[i] + cost[i][j−1])` cho `i = parts−1..j−1`.
4. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(n²) cho bảng chi phí cộng O(k·n²) cho phần cắt; với n ≤ 100 rất nhanh.
- **Bộ nhớ:** O(n²) cho bảng chi phí, O(n) cho các hàng DP.

### Sau bài này bạn nên biết

- Khi chi phí cộng được theo từng đoạn, hãy **tách bài**: tính trước chi phí mọi đoạn, rồi giải bài chia dãy.
- Mẫu DP `dp[p][j] = min(dp[p−1][i] + cost(i, j))` dùng lại cho rất nhiều bài "chia thành k phần".
- Số chữ cần sửa để thành palindrome = số cặp đối xứng khác nhau; công thức lồng `cost[i+1][j−1]` cho cả bảng trong O(n²).
- Bẫy: phải bắt đầu `i` từ `p − 1` để không tạo đoạn rỗng; khi `k = n`, mỗi chữ là một đoạn và đáp án là 0.

### Bài nâng cao gợi ý

- [131. Palindrome Partitioning](09-quay-lui.md#p0131): liệt kê mọi cách cắt thành các palindrome, bằng quay lui.
- [132. Palindrome Partitioning II](#p0132): số vết cắt ít nhất để mọi đoạn là palindrome, không được sửa chữ.
- [1745. Palindrome Partitioning IV](#p1745): kiểm tra có cắt được thành đúng ba palindrome không, dùng lại bảng palindrome.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): cùng khung "chia dãy thành k phần", nhưng tối thiểu hóa giá trị lớn nhất.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p1289"></a>1289. Minimum Falling Path Sum II

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-falling-path-sum-ii/) · [Lời giải 4 ngôn ngữ](../../hard/1289-minimum-falling-path-sum-ii/)

### Bài toán hỏi gì

Trên một lưới vuông, chọn mỗi hàng đúng một ô sao cho hai hàng liền nhau không chọn cùng một cột. Tìm tổng nhỏ nhất của các ô được chọn.

### Cách nghĩ

- **Vét cạn:** mỗi hàng có n lựa chọn, n hàng cho tới nⁿ cách chọn. Không thể.
- **Nhận ra cấu trúc DP:** lựa chọn ở hàng `r` chỉ bị ràng buộc bởi cột đã chọn ở hàng `r - 1`. Vậy đặt `dp[r][c]` = tổng nhỏ nhất của một đường đi kết thúc tại ô `(r, c)`:
  `dp[r][c] = grid[r][c] + min(dp[r-1][j] với mọi j ≠ c)`.
- Cài đặt thẳng công thức này tốn O(n) cho mỗi ô, tổng O(n³). Với n = 200 là 8·10⁶ phép, vẫn chạy được, nhưng có một nhận xét đẹp hơn nhiều.
- **Câu hỏi mở khóa:** "giá trị nhỏ nhất của hàng trước, **trừ cột c**" thực sự cần biết bao nhiêu thông tin? Chỉ cần **hai** giá trị:
  - giá trị nhỏ nhất `best1` (và cột của nó `best1Col`),
  - giá trị nhỏ thứ hai `best2`.
  Với mọi cột `c ≠ best1Col`, đáp án là `best1`. Riêng cột `best1Col` thì phải lấy `best2`.
- Vậy mỗi hàng xử lý trong O(n), và giữa các hàng chỉ cần mang theo ba con số. Không cần cả bảng `dp`.
- **Trường hợp hòa:** nếu giá trị nhỏ nhất xuất hiện ở hai cột thì `best2 = best1`, nên cột "bị cấm" vẫn nhận đúng giá trị nhỏ nhất. Không cần xử lý riêng.

### Kiến thức cần có trước

- DP trên lưới theo từng hàng: [64. Minimum Path Sum](#p0064), [120. Triangle](#p0120).
- Bài cùng tên không có ràng buộc "khác cột" nhưng chỉ đi xuống ô kề: [931. Minimum Falling Path Sum](#p0931).
- Kỹ thuật tìm giá trị nhỏ nhất và nhỏ thứ hai trong một lượt duyệt.

### Ý tưởng và sơ đồ

Với lưới `[[1,2,3],[4,5,6],[7,8,9]]`:

```mermaid
flowchart TD
    R0["Hàng 0: dp = 1, 2, 3<br/>best1 = 1 (cột 0), best2 = 2"]
    R0 --> R1["Hàng 1:<br/>cột 0: 4 + best2 = 6<br/>cột 1: 5 + best1 = 6<br/>cột 2: 6 + best1 = 7<br/>best1 = 6 (cột 0), best2 = 6"]
    R1 --> R2["Hàng 2:<br/>cột 0: 7 + best2 = 13<br/>cột 1: 8 + best1 = 14<br/>cột 2: 9 + best1 = 15<br/>best1 = 13"]
    R2 --> R(["Trả về 13"])
```

So sánh hai cách lấy "min của hàng trước trừ cột c":

```mermaid
flowchart LR
    A["Cách thẳng:<br/>duyệt n - 1 giá trị<br/>cho mỗi ô"] --> CA["O(n) mỗi ô<br/>O(n³) tổng"]
    B["Cách tóm tắt:<br/>c == best1Col ? best2 : best1"] --> CB["O(1) mỗi ô<br/>O(n²) tổng"]
```

Khởi tạo khéo: coi như có một "hàng 0 ảo" phía trên với `best1 = best2 = 0` và `best1Col = -1`, nên hàng đầu tiên không cần code riêng.

### Các bước giải

1. Đặt `best1 = 0`, `best1Col = -1`, `best2 = 0`.
2. Với mỗi hàng, đặt `n1 = n2 = +∞`, `n1Col = -1`. Với mỗi cột `c`:
   - `cur = grid[r][c] + (best2 nếu c == best1Col, ngược lại best1)`;
   - nếu `cur < n1`: `n2 = n1`, `n1 = cur`, `n1Col = c`; ngược lại nếu `cur < n2`: `n2 = cur`.
3. Gán `(best1, best1Col, best2) = (n1, n1Col, n2)`.
4. Sau hàng cuối, trả về `best1`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô xét đúng một lần.
- **Bộ nhớ:** O(1) ngoài dữ liệu vào.

### Sau bài này bạn nên biết

- Khi công thức DP có dạng "min/max của hàng trước **trừ một phần tử**", hãy giữ **top-2** (nhỏ nhất và nhỏ thứ hai) thay vì quét lại cả hàng.
- DP chỉ phụ thuộc hàng liền trước thì có thể nén bộ nhớ; ở đây nén tới mức chỉ còn ba số.
- Cập nhật top-2 phải đúng thứ tự: khi có giá trị nhỏ nhất mới, giá trị nhỏ nhất cũ chuyển xuống làm nhỏ thứ hai.
- Trường hợp n = 1: chỉ có một ô, đáp án là chính nó; cách khởi tạo bằng hàng ảo xử lý tự nhiên.

### Bài nâng cao gợi ý

- [931. Minimum Falling Path Sum](#p0931): phiên bản dễ hơn, chỉ đi xuống ô kề chéo hoặc thẳng.
- [120. Triangle](#p0120): DP trên tam giác, từ dưới lên, cũng nén còn một mảng.
- [1937. Maximum Number of Points with Cost](#p1937): DP từng hàng với chi phí phụ thuộc khoảng cách cột; tối ưu bằng quét trái và phải thay vì O(n) mỗi ô.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p1301"></a>1301. Number of Paths with Max Score

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-paths-with-max-score/) · [Lời giải 4 ngôn ngữ](../../hard/1301-number-of-paths-with-max-score/)

### Bài toán hỏi gì

Trên một bảng vuông, ta đi từ ô `S` ở góc dưới phải về ô `E` ở góc trên trái, mỗi bước chỉ được đi lên, sang trái hoặc chéo lên trái, không được bước vào ô `X`. Mỗi ô chữ số đi qua cộng điểm bằng giá trị của nó. Cần trả về điểm cao nhất có thể và số đường đi đạt đúng điểm đó (modulo 10⁹ + 7); nếu không tới được `E` thì trả về `[0, 0]`.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đường đi. Số đường đi tăng theo hàm mũ (chỉ riêng bảng 100 × 100 toàn số 0 đã có cỡ 10⁷⁵ đường), nên không thể đếm từng đường.
- **Quan sát 1, đồ thị không có chu trình:** mọi bước đều đi lên hoặc sang trái, nên không bao giờ quay lại ô cũ. Các ô tạo thành một DAG, và có thứ tự xử lý tự nhiên: từ dưới lên, từ phải sang trái.
- **Quan sát 2, ô chỉ phụ thuộc ba ô láng giềng:** muốn tới ô `(i, j)` thì bước cuối phải đến từ ô bên dưới, bên phải hoặc chéo dưới phải. Đường tốt nhất tới `(i, j)` là đường tốt nhất tới một trong ba ô đó, cộng thêm chữ số của ô hiện tại.
- **Câu hỏi then chốt:** làm sao đếm *số đường tối ưu* mà không liệt kê? Lưu ở mỗi ô **một cặp** `(điểm tốt nhất, số đường đạt điểm đó)`. Khi gộp ba láng giềng: lấy điểm lớn nhất, rồi **chỉ cộng số đường của những láng giềng hòa điểm lớn nhất**. Láng giềng điểm thấp hơn bị bỏ qua hoàn toàn, vì mọi đường đi qua nó đều không tối ưu.
- Đây là mẫu "DP mang theo cặp (giá trị tối ưu, số cách)", rất hay gặp khi đề hỏi đồng thời "tối ưu là bao nhiêu" và "có bao nhiêu cách đạt tối ưu".

### Kiến thức cần có trước

- Quy hoạch động trên lưới, như [62. Unique Paths](#p0062) (đếm đường đi) và [64. Minimum Path Sum](#p0064) (tổng nhỏ nhất).
- Phép cộng modulo để tránh tràn số.
- Ý tưởng "ô không tới được" và cách đánh dấu nó (ở đây dùng số đường bằng 0).

### Ý tưởng và sơ đồ

Mỗi ô nhận thông tin từ ba ô đã xử lý trước nó:

```mermaid
flowchart LR
    D["Ô dưới (i+1, j)<br/>(điểm, số đường)"] --> C["Ô (i, j)"]
    R["Ô phải (i, j+1)<br/>(điểm, số đường)"] --> C
    DR["Ô chéo (i+1, j+1)<br/>(điểm, số đường)"] --> C
    C --> OUT["điểm = max + chữ số<br/>số đường = tổng của các ô hòa max"]
```

Quy tắc gộp tại một ô:

```mermaid
flowchart TD
    A["top = -1, cnt = 0"] --> B["Xét một láng giềng"]
    B --> Q0{"Láng giềng tới được?<br/>(số đường > 0)"}
    Q0 -- "Không" --> NX["Bỏ qua"]
    Q0 -- "Có" --> Q1{"điểm > top?"}
    Q1 -- "Có" --> U["top = điểm, cnt = số đường"]
    Q1 -- "Không" --> Q2{"điểm == top?"}
    Q2 -- "Có" --> P["cnt = (cnt + số đường) mod M"]
    Q2 -- "Không" --> NX
    U --> NX
    P --> NX
    NX --> Q3{"Còn láng giềng?"}
    Q3 -- "Còn" --> B
    Q3 -- "Hết" --> F(["cnt > 0: lưu (top + chữ số, cnt)<br/>cnt = 0: ô không tới được"])
```

Thử với bảng `["E23", "2X2", "12S"]` (ghi `(điểm, số đường)` cho từng ô, đi từ `S`):

```mermaid
flowchart TD
    S["S (2,2)<br/>(0, 1)"] --> A["(2,1) = 2<br/>(2, 1)"]
    S --> B["(1,2) = 2<br/>(2, 1)"]
    A --> C["(2,0) = 1<br/>(3, 1)"]
    C --> D["(1,0) = 2<br/>max(3, 2) + 2 = (5, 1)"]
    A --> D
    B --> F["(0,2) = 3<br/>(5, 1)"]
    F --> G["(0,1) = 2<br/>max(5, 2) + 2 = (7, 1)"]
    B --> G
    D --> E(["E: max(5, 7) = (7, 1)"])
    G --> E
```

Ô `X` ở giữa chặn mọi đường đi qua tâm, nên `E` chỉ còn hai nguồn: ô dưới với điểm 5 và ô phải với điểm 7. Chọn 7, chỉ có một đường đạt điểm này, kết quả `[7, 1]`.

### Các bước giải

1. Tạo hai bảng `best` và `ways` kích thước `(n+1) × (n+1)`, toàn 0; hàng và cột thừa đóng vai "tường", luôn không tới được. Đặt `ways` tại `S` bằng 1.
2. Duyệt `i` từ `n-1` về 0, `j` từ `n-1` về 0; bỏ qua ô `X` và chính ô `S`.
3. Gộp ba láng giềng (dưới, phải, chéo) theo quy tắc ở sơ đồ.
4. Nếu có láng giềng tới được, lưu `best = top + chữ số` (ô `E` tính là 0) và `ways = cnt`.
5. Trả về `[best, ways]` tại `E`, hoặc `[0, 0]` nếu `ways` tại `E` bằng 0.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô xét đúng ba láng giềng.
- **Bộ nhớ:** O(n²) cho hai bảng (có thể giảm còn O(n) vì mỗi hàng chỉ cần hàng ngay dưới).

### Sau bài này bạn nên biết

- Mẫu **DP cặp (tối ưu, số cách)**: khi cập nhật, giá trị tốt hơn thì *thay* số cách, bằng nhau thì *cộng* số cách.
- Dùng số cách bằng 0 làm dấu "không tới được" giúp code gọn; nhưng đừng nhầm "điểm 0" với "không tới được": bảng toàn số 0 vẫn có đường đi điểm 0.
- Thêm hàng/cột đệm để khỏi kiểm tra biên.
- Chỉ lấy modulo cho số đường, **không** lấy modulo cho điểm, vì điểm cần so sánh lớn nhỏ chính xác.

### Bài nâng cao gợi ý

- [673. Number of Longest Increasing Subsequence](#p0673): cùng mẫu cặp (độ dài tốt nhất, số cách) nhưng trên dãy.
- [174. Dungeon Game](#p0174): DP trên lưới đi ngược từ đích, với điều kiện máu không âm.
- [741. Cherry Pickup](#p0741): lưới có chướng ngại, đi hai lượt; cần DP nhiều chiều hơn.
- [1594. Maximum Non Negative Product in a Matrix](#p1594): DP lưới phải mang theo hai giá trị (lớn nhất và nhỏ nhất) ở mỗi ô.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p1312"></a>1312. Minimum Insertion Steps to Make a String Palindrome

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/) · [Lời giải 4 ngôn ngữ](../../hard/1312-minimum-insertion-steps-to-make-a-string-palindrome/)

### Bài toán hỏi gì

Tìm số ký tự ít nhất cần chèn vào (ở vị trí bất kỳ) một chuỗi để chuỗi đó trở thành palindrome (đọc xuôi và ngược như nhau).

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chèn: không gian tìm kiếm bùng nổ theo hàm mũ.
- **Nhìn vào hai đầu:** palindrome được quyết định bởi cặp ký tự đối xứng. Xét đoạn `s[i..j]`:
  - nếu `s[i] == s[j]`, hai đầu đã "khớp đôi", chi phí bằng chi phí của phần bên trong `s[i+1..j-1]`;
  - nếu khác nhau, một trong hai đầu phải được ghép với một ký tự **chèn thêm** ở phía bên kia. Chèn bản sao của `s[i]` sau `s[j]` rồi giải `s[i+1..j]`, hoặc chèn bản sao của `s[j]` trước `s[i]` rồi giải `s[i..j-1]`. Lấy cách rẻ hơn, cộng 1.
- Đây là **quy hoạch động trên đoạn** (interval DP): `dp[i][j]` chỉ phụ thuộc vào các đoạn ngắn hơn nằm trong nó.
- **Góc nhìn thứ hai, đẹp hơn:** những ký tự thuộc **dãy con palindrome dài nhất** (LPS) đã tự khớp với nhau; mỗi ký tự còn lại cần đúng một bạn đối xứng được chèn vào. Nên đáp án là `n - LPS(s)`, và LPS chính là LCS của `s` với chuỗi đảo ngược của nó. Hai góc nhìn cho cùng một bảng DP.
- **Tiết kiệm bộ nhớ:** hàng `i` chỉ cần hàng `i + 1`, nên bảng n × n thu về một mảng một chiều.

### Kiến thức cần có trước

- Palindrome và kỹ thuật so hai đầu: [125. Valid Palindrome](02-hai-con-tro.md#p0125), [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005).
- Dãy con chung dài nhất: [1143. Longest Common Subsequence](#p1143).
- Quy hoạch động trên đoạn, như [516. Longest Palindromic Subsequence](#p0516).

### Ý tưởng và sơ đồ

Quan hệ phụ thuộc của một ô `dp[i][j]`:

```mermaid
flowchart TD
    C{"s[i] == s[j]?"}
    C -- "Có" --> D["dp[i][j] = dp[i+1][j-1]<br/>(ô chéo dưới trái)"]
    C -- "Không" --> E["dp[i][j] = 1 + min(dp[i+1][j], dp[i][j-1])<br/>(ô dưới, ô trái)"]
```

Vì cần ô dưới (`i + 1`) và ô trái (`j - 1`), ta duyệt `i` từ cuối lên đầu và `j` từ trái sang phải. Với mảng một chiều, ba giá trị cần thiết nằm sẵn ở:

```mermaid
flowchart LR
    B["dp[j] trước khi ghi<br/>= dp[i+1][j] (ô dưới)"] --> N["dp[j] mới"]
    L["dp[j-1] (đã ghi ở hàng i)<br/>= dp[i][j-1] (ô trái)"] --> N
    P["prevDiag (dp[j-1] cũ)<br/>= dp[i+1][j-1] (ô chéo)"] --> N
```

Ví dụ `s = "mbadm"`: hai chữ `m` ở hai đầu khớp nhau, còn lại `"bad"`. Trong `"bad"`, `b` và `d` khác nhau; bỏ một đầu còn `"ba"` hoặc `"ad"`, mỗi đoạn cần 1 lần chèn. Vậy `"bad"` cần 2, và cả chuỗi cần 2 (ví dụ thành `"mbdadbm"`). Theo góc nhìn LPS: dãy con palindrome dài nhất là `"mam"` hay `"mbm"` độ dài 3, nên đáp án là 5 - 3 = 2.

### Các bước giải

1. Tạo mảng `dp` gồm `n` số 0 (đoạn một ký tự và đoạn rỗng không cần chèn).
2. Với `i` từ `n - 2` về 0: đặt `prevDiag = 0`; với `j` từ `i + 1` tới `n - 1`:
   - lưu `below = dp[j]`;
   - nếu `s[i] == s[j]` thì `dp[j] = prevDiag`, ngược lại `dp[j] = 1 + min(below, dp[j - 1])`;
   - cập nhật `prevDiag = below`.
3. Trả về `dp[n - 1]`.

### Độ phức tạp

- **Thời gian:** O(n²), một phép tính cho mỗi cặp `i < j`.
- **Bộ nhớ:** O(n) nhờ mảng cuộn.

### Sau bài này bạn nên biết

- Bài về palindrome trên **dãy con** hoặc **phép chèn/xóa** thường là interval DP hoặc LCS với chuỗi đảo ngược.
- Số lần chèn ít nhất bằng số lần **xóa** ít nhất để thành palindrome, cùng bằng `n - LPS`.
- Thứ tự duyệt của interval DP: `i` giảm dần, `j` tăng dần (hoặc duyệt theo độ dài đoạn tăng dần).
- Khi nén DP về một chiều, phải lưu giá trị chéo **trước khi** bị ghi đè; đây là lỗi dễ mắc nhất.

### Bài nâng cao gợi ý

- [516. Longest Palindromic Subsequence](#p0516): chính là LPS dùng trong góc nhìn thứ hai.
- [132. Palindrome Partitioning II](#p0132): số lần cắt ít nhất để mọi mảnh là palindrome, kết hợp hai bảng DP.
- [72. Edit Distance](#p0072): khoảng cách chỉnh sửa giữa hai chuỗi, cùng họ DP chèn/xóa/thay.
- [1771. Maximize Palindrome Length From Subsequences](#p1771): LPS trên chuỗi ghép với ràng buộc lấy từ cả hai phần.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p1320"></a>1320. Minimum Distance to Type a Word Using Two Fingers

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/) · [Lời giải 4 ngôn ngữ](../../hard/1320-minimum-distance-to-type-a-word-using-two-fingers/)

### Bài toán hỏi gì

Các chữ cái in hoa được xếp trên một bàn phím lưới rộng 6 cột (`A` ở góc trên trái, đi từ trái sang phải rồi xuống hàng). Gõ một từ bằng hai ngón tay; mỗi lần di chuyển một ngón tốn khoảng cách Manhattan giữa hai phím, còn lần nhấn đầu tiên của mỗi ngón thì miễn phí. Tìm tổng chi phí nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** với mỗi chữ cái, thử cả hai ngón, tức `2ⁿ` cách phân công. Với từ dài 300 ký tự thì không thể.
- **Trạng thái đầy đủ:** (đã gõ tới chữ thứ `i`, ngón 1 ở đâu, ngón 2 ở đâu): `n · 27 · 27` trạng thái, đã đủ nhanh. Nhưng có thể gọn hơn nữa.
- **Quan sát then chốt:** ngay sau khi gõ chữ thứ `i`, chắc chắn **một ngón đang nằm trên `word[i]`**. Vậy điều duy nhất chưa biết là vị trí của **ngón còn lại**: một trong 26 chữ, hoặc "chưa đặt xuống". Chỉ còn 27 trạng thái cho mỗi vị trí trong từ.
- **Chuyển trạng thái:** để gõ chữ tiếp theo `cur` (sau chữ `prev`), từ trạng thái "ngón rảnh ở `o`" có đúng hai lựa chọn:
  - ngón đang ở `prev` di chuyển tới `cur`, ngón rảnh vẫn ở `o`: trạng thái mới vẫn là `o`, cộng `dist(prev, cur)`;
  - ngón rảnh từ `o` di chuyển tới `cur`: giờ ngón nằm ở `prev` trở thành ngón rảnh, trạng thái mới là `prev`, cộng `dist(o, cur)` (bằng 0 nếu `o` là "chưa đặt").
- Vì mỗi bước chỉ phụ thuộc bước trước, giữ một mảng 27 phần tử là đủ.

### Kiến thức cần có trước

- Quy hoạch động với trạng thái nhỏ và mảng lăn, như [70. Climbing Stairs](#p0070).
- Khoảng cách Manhattan, đổi chỉ số `p` thành tọa độ `(p / 6, p % 6)`.
- Kỹ năng **nén trạng thái**: tìm phần thông tin đã biết chắc để bỏ khỏi trạng thái.

### Ý tưởng và sơ đồ

Hai lựa chọn từ một trạng thái:

```mermaid
flowchart LR
    S["Trạng thái: một ngón ở prev<br/>ngón rảnh ở o<br/>chi phí dp[o]"]
    S -- "ngón ở prev gõ cur<br/>+ dist(prev, cur)" --> A["Ngón rảnh vẫn ở o<br/>nxt[o]"]
    S -- "ngón rảnh gõ cur<br/>+ dist(o, cur)" --> B["Ngón rảnh giờ ở prev<br/>nxt[prev]"]
```

Ví dụ `"CAKE"` (C = (0,2), A = (0,0), K = (1,4), E = (0,4)). Mỗi ô ghi `vị trí ngón rảnh: chi phí` cho các trạng thái hữu hạn:

```mermaid
flowchart TD
    C["Sau C<br/>FREE: 0"] --> A["Sau A<br/>FREE: 2 (C→A cùng một ngón)<br/>C: 0 (ngón 2 đặt xuống A)"]
    A --> K["Sau K<br/>FREE: 7, A: 2, C: 5"]
    K --> E["Sau E<br/>FREE: 8, A: 3, C: 6, K: 6"]
    E --> R(["min = 3"])
```

Trạng thái thắng là "ngón rảnh ở A" với chi phí 3: ngón 1 gõ `C` rồi `A` (tốn 2), ngón 2 đặt xuống `K` miễn phí rồi đi `K → E` (tốn 1). Lưu ý ở bước gõ `A`, phương án rẻ nhất lúc đó (chi phí 0) lại không dẫn tới đáp án cuối. DP tìm ra phương án đúng vì nó giữ **mọi** vị trí có thể của ngón rảnh, không chỉ phương án đang tốt nhất ở từng bước.

### Các bước giải

1. Đổi chữ cái thành số 0..25; dùng 26 cho "chưa đặt", khoảng cách từ 26 tới mọi phím là 0.
2. `dp[26] = 0`, các ô khác là vô cùng (chữ đầu tiên được gõ miễn phí).
3. Với mỗi cặp liên tiếp `(prev, cur)`, tạo `nxt` toàn vô cùng; với mọi `o` có `dp[o]` hữu hạn: cập nhật `nxt[o]` bằng `dp[o] + dist(prev, cur)` và `nxt[prev]` bằng `dp[o] + dist(o, cur)`.
4. Gán `dp = nxt`; cuối cùng trả về `min(dp)`.

### Độ phức tạp

- **Thời gian:** O(27 · n), mỗi chữ cái xét 27 trạng thái với hai chuyển.
- **Bộ nhớ:** O(27), hai mảng nhỏ.

### Sau bài này bạn nên biết

- Khi thiết kế trạng thái DP, hãy hỏi: **thông tin nào đã được biết chắc** từ chỉ số hiện tại? Bỏ nó ra khỏi trạng thái để giảm kích thước.
- Tham lam ("ngón nào gần hơn thì gõ") **sai** ở bài này; giữ mọi khả năng trong DP mới đảm bảo tối ưu.
- Trạng thái đặc biệt "chưa dùng" (ngón chưa đặt xuống) là kỹ thuật hay gặp: biểu diễn bằng một giá trị riêng với chi phí 0.

### Bài nâng cao gợi ý

- [309. Best Time to Buy and Sell Stock with Cooldown](#p0309): DP máy trạng thái với vài trạng thái nhỏ, chuyển đổi theo từng ngày.
- [72. Edit Distance](#p0072): DP cổ điển trên hai chuỗi, luyện cách định nghĩa trạng thái và mảng lăn.
- [1269. Number of Ways to Stay in the Same Place After Some Steps](#p1269): DP theo bước với trạng thái là vị trí, cũng cắt gọn không gian trạng thái.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p1335"></a>1335. Minimum Difficulty of a Job Schedule

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/) · [Lời giải 4 ngôn ngữ](../../hard/1335-minimum-difficulty-of-a-job-schedule/)

### Bài toán hỏi gì

Có một dãy công việc phải làm **đúng thứ tự** trong đúng `d` ngày, mỗi ngày ít nhất một việc. Độ khó của một ngày là độ khó của việc khó nhất trong ngày đó; độ khó của lịch là tổng theo các ngày. Tìm lịch có độ khó nhỏ nhất, hoặc trả về `-1` nếu số việc ít hơn số ngày.

### Cách nghĩ

- **Diễn đạt lại:** một lịch chính là cách **cắt** dãy việc thành `d` khối liên tiếp khác rỗng. Chi phí là tổng các giá trị lớn nhất của từng khối. Đây là dạng **quy hoạch động phân hoạch** (partition DP).
- **Ngây thơ:** thử mọi cách đặt `d - 1` vết cắt: C(n - 1, d - 1) cách, bùng nổ khi `n = 300`, `d = 10`.
- **Câu hỏi then chốt:** ngày **cuối cùng** làm những việc nào? Nó làm một khối đuôi `p .. i-1`. Phần trước đó, `p` việc đầu trong `day - 1` ngày, là một bài toán con cùng dạng và độc lập với khối cuối.
- Từ đó: `dp[day][i] = min theo p của dp[day-1][p] + max(job[p..i-1])`.
- **Mẹo tính max:** duyệt `p` **giảm dần** từ `i - 1`, khối cuối lớn dần sang trái, nên max của khối chỉ cần cập nhật bằng một biến chạy. Mỗi chuyển trạng thái chỉ còn O(1).
- Chỉ cần hàng của ngày trước, nên giữ hai mảng một chiều.

### Kiến thức cần có trước

- Quy hoạch động trên tiền tố: "lời giải tốt nhất cho `i` phần tử đầu".
- Ý tưởng "xét phần tử/khối cuối cùng" để chia bài toán, như [132. Palindrome Partitioning II](#p0132) (cắt chuỗi thành các đoạn đối xứng).
- Cập nhật max chạy khi mở rộng một đoạn.

### Ý tưởng và sơ đồ

Ví dụ `job = [6, 5, 4, 3, 2, 1]`, `d = 2`. Ngày 2 làm một khối đuôi, ngày 1 làm phần còn lại:

```mermaid
flowchart TD
    S["6 việc trong 2 ngày"] --> A["ngày 1: [6]<br/>ngày 2: [5,4,3,2,1]<br/>6 + 5 = 11"]
    S --> B["ngày 1: [6,5]<br/>ngày 2: [4,3,2,1]<br/>6 + 4 = 10"]
    S --> C["..."]
    S --> D["ngày 1: [6,5,4,3,2]<br/>ngày 2: [1]<br/>6 + 1 = 7"]
    D --> R(["nhỏ nhất: 7"])
```

Phụ thuộc giữa các trạng thái: ô `cur[i]` lấy từ mọi ô `prev[p]` với `p < i`, cộng max của khối `p .. i-1`:

```mermaid
flowchart LR
    P1["prev[i-1]<br/>khối = job[i-1]"] --> CI["cur[i]"]
    P2["prev[i-2]<br/>khối = job[i-2..i-1]"] --> CI
    P3["prev[day-1]<br/>khối dài nhất"] --> CI
    M["duyệt p giảm dần<br/>hardest = max(hardest, job[p])"] -.-> CI
```

### Các bước giải

1. Nếu `n < d`, trả về `-1`.
2. `prev[0] = 0`, các ô khác bằng vô cùng.
3. Với `day = 1 .. d`:
   - với mỗi `i` từ `day` đến `n - (d - day)` (chừa đủ việc cho các ngày sau);
   - duyệt `p` từ `i - 1` giảm về `day - 1`, cập nhật `hardest`, và `cur[i] = min(cur[i], prev[p] + hardest)`.
4. Sau ngày cuối, trả về `prev[n]`.

### Độ phức tạp

- **Thời gian:** O(d · n²), với `n = 300`, `d = 10` là khoảng một triệu phép tính.
- **Bộ nhớ:** O(n) vì chỉ giữ hai hàng.

### Sau bài này bạn nên biết

- Mẫu **quy hoạch động phân hoạch**: `dp[k][i]` = tốt nhất khi chia `i` phần tử đầu thành `k` nhóm; chuyển trạng thái bằng cách chọn nhóm cuối.
- Duyệt điểm cắt **ngược** để cập nhật max/min/tổng của khối cuối trong O(1).
- Kiểm tra điều kiện không khả thi (`n < d`) ngay từ đầu.
- Có thể tối ưu tiếp xuống O(d · n) bằng ngăn xếp đơn điệu, nhưng O(d · n²) đã đủ với ràng buộc này.

### Bài nâng cao gợi ý

- [1043. Partition Array for Maximum Sum](#p1043): cũng cắt mảng thành khối và dùng max của khối, nhưng giới hạn độ dài khối thay vì số khối.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): chia thành đúng `k` khối để tối thiểu tổng lớn nhất; giải bằng DP hoặc tìm kiếm nhị phân trên đáp án.
- [813. Largest Sum of Averages](#p0813): DP phân hoạch với chi phí là trung bình của khối.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1340"></a>1340. Jump Game V

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/jump-game-v/) · [Lời giải 4 ngôn ngữ](../../hard/1340-jump-game-v/)

### Bài toán hỏi gì

Mỗi chỉ số là một cột có chiều cao. Từ một cột, ta được nhảy sang trái hoặc phải tối đa `d` vị trí, nhưng chỉ tới cột **thấp hơn hẳn**, và mọi cột bị nhảy qua cũng phải thấp hơn cột xuất phát. Hỏi một hành trình (bắt đầu ở đâu cũng được) đi qua nhiều nhất bao nhiêu chỉ số.

### Cách nghĩ

- **Ngây thơ:** thử mọi điểm xuất phát rồi DFS mọi đường đi. Số đường đi có thể bùng nổ theo cấp số mũ.
- **Quan sát then chốt:** mỗi bước nhảy luôn đi xuống cột thấp hơn hẳn, nên không bao giờ quay lại được chỗ cũ. Đồ thị bước nhảy là **DAG** (đồ thị có hướng không chu trình), và chiều cao chính là một thứ tự tô-pô.
- Trên DAG, "đường đi dài nhất bắt đầu từ `i`" có công thức truy hồi: `dp[i] = 1 + max(dp[j])` với mọi `j` nhảy tới được từ `i`. Các `j` đó đều thấp hơn `i`.
- Vậy chỉ cần xử lý các cột theo **chiều cao tăng dần**: khi đến lượt `i`, mọi `dp[j]` của cột thấp hơn đã xong. (Cách khác tương đương là đệ quy có nhớ.)
- Tìm các `j` từ `i`: đi lần lượt sang mỗi phía, tối đa `d` bước, và **dừng ngay** ở cột đầu tiên không thấp hơn `arr[i]`, vì nó chắn mọi cột phía sau.

### Kiến thức cần có trước

- Quy hoạch động trên DAG / đệ quy có nhớ.
- Sắp xếp chỉ số theo giá trị (sort theo khóa).
- Các bài nhảy cơ bản: [55. Jump Game](11-tham-lam.md#p0055), [45. Jump Game II](11-tham-lam.md#p0045).

### Ý tưởng và sơ đồ

Ví dụ nhỏ `arr = [2, 9, 1, 8, 3]`, `d = 4`. Cạnh `x → y` nghĩa là nhảy được từ cột `x` xuống cột `y`:

```mermaid
flowchart TD
    N9["9 (chỉ số 1)<br/>dp = 3"] --> N2["2 (chỉ số 0)<br/>dp = 1"]
    N9 --> N1["1 (chỉ số 2)<br/>dp = 1"]
    N9 --> N8["8 (chỉ số 3)<br/>dp = 2"]
    N9 --> N3["3 (chỉ số 4)<br/>dp = 1"]
    N8 --> N1
    N8 --> N3
```

Cột 2 (chỉ số 0) không nhảy được sang phải vì cột 9 cao hơn chắn đường. Cột 3 (chỉ số 4) cũng bị cột 8 chắn. Đường dài nhất: 9 → 8 → 1, đi qua 3 chỉ số.

Thứ tự tính và cách quét hàng xóm:

```mermaid
flowchart TD
    S["Sắp chỉ số theo chiều cao tăng dần"] --> P["Lấy chỉ số i tiếp theo"]
    P --> W{"j còn trong mảng,<br/>cách i không quá d,<br/>và arr[j] < arr[i]?"}
    W -- "Có" --> U["dp[i] = max(dp[i], dp[j] + 1)<br/>j đi tiếp một bước"] --> W
    W -- "Không" --> D["Dừng phía này<br/>(cột chắn hoặc hết tầm)"]
    D --> P
```

### Các bước giải

1. Khởi tạo `dp[i] = 1` (chỉ đứng tại chỗ).
2. Sắp các chỉ số theo chiều cao tăng dần.
3. Với mỗi `i` theo thứ tự đó, quét sang trái rồi sang phải như sơ đồ, cập nhật `dp[i]`.
4. Trả về `max(dp)`.

### Độ phức tạp

- **Thời gian:** O(n log n + n·d): sắp xếp, rồi mỗi chỉ số xét tối đa 2d hàng xóm.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi mọi bước đi đều **giảm thật sự** một đại lượng (ở đây là chiều cao), đồ thị không có chu trình, và đại lượng đó cho sẵn thứ tự tính DP.
- "Sắp theo giá trị rồi DP" và "đệ quy có nhớ" là hai cách viết của cùng một ý.
- Chú ý điều kiện **chắn đường**: phải `break` ở cột cao đầu tiên chứ không chỉ bỏ qua nó.
- Có thể giảm xuống O(n) bằng ngăn xếp đơn điệu, nhưng O(n·d) đã đủ với ràng buộc của bài.

### Bài nâng cao gợi ý

- [1306. Jump Game III](14-do-thi-bfs-dfs.md#p1306): nhảy theo giá trị tại chỗ, kiểm tra tới được số 0 bằng BFS/DFS.
- [1345. Jump Game IV](14-do-thi-bfs-dfs.md#p1345): tìm số bước ít nhất, BFS với bước nhảy giữa các giá trị bằng nhau.
- [1696. Jump Game VI](07-ngan-xep.md#p1696): DP nhảy tối đa k bước, tăng tốc bằng hàng đợi đơn điệu.
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329): cùng mẫu đường đi dài nhất trên DAG ẩn, trên lưới hai chiều.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](#p0354) (Array, Dynamic Programming, Sorting)
- [368. Largest Divisible Subset](#p0368) (Array, Dynamic Programming, Sorting)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Sorting)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Dynamic Programming, Sorting)
- [646. Maximum Length of Pair Chain](#p0646) (Array, Dynamic Programming, Sorting)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Sorting)

---

## <a id="p1349"></a>1349. Maximum Students Taking Exam

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Matrix, Bitmask, Maximum Flow, Maximum Matching, Bipartite Graph, Edmonds–Karp Algorithm, MPM Algorithm, Push-Relabel Algorithm, Minimum Cut, Matching (Graph), Flow Network, Dinic's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-students-taking-exam/) · [Lời giải 4 ngôn ngữ](../../hard/1349-maximum-students-taking-exam/)

### Bài toán hỏi gì

Một phòng thi dạng lưới, mỗi ghế dùng được (`.`) hoặc hỏng (`#`). Xếp nhiều thí sinh nhất sao cho không ai nhìn được bài người khác: không có ai ngồi ngay bên trái hoặc bên phải trong cùng hàng, và không có ai ở chéo phía trước (trước-trái, trước-phải) ở hàng ngay trên.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập ghế, 2^(m·n) khả năng, với lưới 8 × 8 là 2⁶⁴, không thể.
- **Quan sát 1, ràng buộc chỉ cục bộ:** mọi xung đột chỉ xảy ra trong cùng hàng hoặc giữa hai hàng **liền nhau**. Vậy khi xếp hàng `r`, ta chỉ cần biết cách xếp của hàng `r − 1`, không cần cả quá khứ. Đó là dấu hiệu của **DP theo hàng**.
- **Quan sát 2, hàng rất hẹp:** mỗi hàng tối đa 8 ghế, nên một cách xếp của hàng là một **bitmask** tối đa 8 bit (256 trạng thái). Trạng thái DP là mask của hàng hiện tại.
- Các điều kiện thành phép toán bit:
  - chỉ ngồi ghế tốt: `mask & ~free == 0`;
  - không ai sát nhau trong hàng: `mask & (mask >> 1) == 0`;
  - không ai ở chéo phía trước: `mask & (prev << 1) == 0` và `mask & (prev >> 1) == 0`. Ngồi **thẳng** phía trước thì được phép.
- Công thức: `dp[mask] = popcount(mask) + max(dp_trước[prev])` trên các `prev` tương thích.
- Thẻ "Maximum Matching" gợi ý một lời giải khác: đồ thị xung đột giữa các ghế là đồ thị hai phía (chia theo cột chẵn/lẻ), đáp án là số ghế tốt trừ cặp ghép cực đại. DP bitmask dễ cài hơn và đủ nhanh.

### Kiến thức cần có trước

- Phép toán bit: `&`, `|`, `~`, dịch bit, đếm bit 1.
- Quy hoạch động theo trạng thái; liệt kê tập con bằng mask.
- Bài đặt quân không tấn công nhau như [51. N-Queens](09-quay-lui.md#p0051) để có trực giác về ràng buộc.

### Ý tưởng và sơ đồ

Các vị trí bị cấm đối với một thí sinh ngồi ở ô X (hàng trên là hàng phía trước):

```mermaid
flowchart TD
    FL["Trước-trái: cấm"] --> X["X"]
    FR["Trước-phải: cấm"] --> X
    F["Thẳng phía trước: được"] -.-> X
    L["Bên trái: cấm"] --> X
    R["Bên phải: cấm"] --> X
```

Luồng DP qua từng hàng:

```mermaid
flowchart TD
    S["dp = {mask 0: 0}<br/>(hàng ảo rỗng phía trước)"] --> H["Lấy hàng tiếp theo,<br/>tính free"]
    H --> M["Với mỗi mask hợp lệ trong hàng:<br/>chỉ ghế tốt, không ai sát nhau"]
    M --> P["best = max dp[prev] với prev<br/>không có ai chéo phía trước"]
    P --> N["dp_mới[mask] = best + popcount(mask)"]
    N --> H
    N --> E(["Hết hàng: trả về max dp"])
```

Ví dụ lưới 8 × 8 toàn ghế tốt: mỗi hàng xếp ở các cột 0, 2, 4, 6 (mask `01010101`). Mask này dịch trái hay phải đều không chạm chính nó, nên mọi hàng dùng lại được, đáp án 32.

### Các bước giải

1. Khởi tạo `dp[0] = 0`, các mask khác không đạt được (−1).
2. Với mỗi hàng, lập `free` từ các ghế tốt.
3. Với mỗi mask hợp lệ của hàng, lấy giá trị lớn nhất của `dp[prev]` đạt được và tương thích, cộng số bit 1 của mask.
4. Thay `dp` bằng bảng của hàng mới.
5. Trả về giá trị lớn nhất trong bảng cuối.

### Độ phức tạp

- **Thời gian:** O(m · 4ⁿ): mỗi hàng xét mọi cặp (mask, prev), tối đa 8 · 65536 phép kiểm.
- **Bộ nhớ:** O(2ⁿ) cho hai hàng DP.

### Sau bài này bạn nên biết

- Khi một chiều của lưới **rất nhỏ** (≤ 8 đến 10) và ràng buộc chỉ giữa các hàng liền nhau, nghĩ ngay tới **DP bitmask theo hàng**.
- Dịch bit trái/phải biểu diễn "hàng xóm bên cạnh" và "hàng xóm chéo" rất gọn.
- Có thể lọc trước danh sách mask hợp lệ của mỗi hàng để giảm số cặp phải xét.
- Đánh dấu trạng thái không đạt được (−1) để không lấy max từ trạng thái vô nghĩa.

### Bài nâng cao gợi ý

- [1659. Maximize Grid Happiness](#p1659): DP theo ô với trạng thái là hàng phía trên, khó hơn vì mỗi ô có ba lựa chọn.
- [1931. Painting a Grid With Three Different Colors](#p1931): DP theo cột với trạng thái là cách tô cột trước.
- [51. N-Queens](09-quay-lui.md#p0051): đặt quân hậu không ăn nhau, cũng dùng bitmask để kiểm tra cột và đường chéo.
- [2172. Maximum AND Sum of Array](05-toan-va-bit.md#p2172): một bài DP bitmask khác, trạng thái là tập ô đã dùng.

### Bài liên quan (cùng tag)

- [1595. Minimum Cost to Connect Two Groups of Points](#p1595) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Flow Network, Matching (Graph), Matrix)
- [1947. Maximum Compatibility Score Sum](#p1947) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Flow Network, Matching (Graph))
- [1434. Number of Ways to Wear Different Hats to Each Other](#p1434) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Matching (Graph))
- [1879. Minimum XOR Sum of Two Arrays](#p1879) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1387"></a>1387. Sort Integers by The Power Value

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Memoization, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-integers-by-the-power-value/) · [Lời giải 4 ngôn ngữ](../../medium/1387-sort-integers-by-the-power-value/)

### Bài toán hỏi gì

"Lũy thừa" (power) của một số nguyên là số bước cần để đưa nó về 1 theo quy tắc Collatz: số chẵn thì chia đôi, số lẻ thì nhân 3 cộng 1. Sắp xếp các số trong đoạn `[lo, hi]` theo power tăng dần (bằng nhau thì theo giá trị), trả về số đứng thứ `k`.

### Cách nghĩ

- **Ngây thơ:** với mỗi số, mô phỏng dãy Collatz đến khi về 1 để đếm bước, rồi sắp xếp. Với `hi ≤ 1000` cách này đã đủ nhanh, nhưng nó làm lại cùng một việc rất nhiều lần.
- **Quan sát:** dãy Collatz của các số khác nhau **nhập vào nhau** rất sớm. Ví dụ 12 → 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1, còn 13 → 40 → 20 → 10 → ... cũng rơi vào 10. Khi đã biết `power(10) = 6`, mọi dãy đi qua 10 có thể dừng ngay tại đó.
- Đó là dấu hiệu của **ghi nhớ (memoization)**: `power(x) = 1 + power(next(x))`, một quan hệ đệ quy với các bài toán con chồng lấp. Ta không biết trước thứ tự tính (dãy có thể vọt lên rất cao rồi mới rơi xuống), nên dùng bảng băm thay cho mảng và tính **từ trên xuống**.
- Để tránh đệ quy sâu, đi bộ từ `x` theo quy tắc và **ghi lại đường đi** cho tới khi gặp một số đã biết, rồi điền ngược: mỗi số trên đường đi có power lớn hơn số đứng sau nó đúng 1.
- Phần còn lại là sắp xếp với **khóa ghép** `(power, giá trị)`.

### Kiến thức cần có trước

- Memoization bằng bảng băm.
- Sắp xếp theo khóa ghép (tuple) hoặc hàm so sánh tùy chỉnh.

### Ý tưởng và sơ đồ

Tính `power(12)` khi đã biết `power(1) = 0`: đi xuống tới số đã biết rồi điền ngược.

```mermaid
flowchart LR
    A["12"] --> B["6"] --> C["3"] --> D["10"] --> E["5"] --> F["16"] --> G["8"] --> H["4"] --> I["2"] --> J["1<br/>đã biết: 0"]
    J -. "điền ngược: 2→1, 4→2, 8→3, ..., 12→9" .-> A
```

Sau đó tính `power(13)`: 13 → 40 → 20 → 10, và 10 đã có trong bảng (6), nên chỉ mất 3 bước mới:

```mermaid
flowchart TD
    S["power(13)"] --> W["đi: 13, 40, 20"]
    W --> K{"10 đã có trong memo?"}
    K -- "Có, = 6" --> F["20 → 7, 40 → 8, 13 → 9"]
    F --> R(["power(13) = 9"])
```

Với đoạn `[12, 15]`: power lần lượt 9, 9, 17, 17. Sắp theo (power, giá trị): 12, 13, 14, 15; số thứ 2 là 13.

### Các bước giải

1. Khởi tạo `memo = {1: 0}`.
2. Hàm `power(x)`: đi theo quy tắc Collatz, đưa từng số vào `path` cho đến khi gặp số có trong `memo`; rồi duyệt `path` từ cuối lên, mỗi số nhận giá trị bằng số sau nó cộng 1.
3. Tạo danh sách các số `lo..hi`, sắp theo khóa `(power(v), v)`.
4. Trả về phần tử ở vị trí `k - 1`.

### Độ phức tạp

- **Thời gian:** O(m log m) cho sắp xếp với `m = hi - lo + 1`, cộng tổng độ dài các đoạn đi mới, mà nhờ memo mỗi số được tính đúng một lần.
- **Bộ nhớ:** O(số lượng số khác nhau đã gặp) cho bảng memo.

### Sau bài này bạn nên biết

- Memoization không chỉ cho bảng DP chỉ số liên tục: khi không gian trạng thái **thưa và khó đoán**, dùng bảng băm.
- Biến đệ quy thành vòng lặp bằng cách **lưu đường đi rồi điền ngược**: tránh tràn stack, giữ nguyên lợi ích của memo.
- Sắp xếp theo **khóa ghép** để xử lý tiêu chí phụ khi bằng nhau, thay vì viết hàm so sánh rườm rà.
- Dãy Collatz có thể vọt lên lớn hơn nhiều so với số ban đầu; với đầu vào lớn hơn, hãy dùng kiểu 64 bit (lời giải C# dùng `long`).
- Nếu chỉ cần phần tử thứ `k`, có thể dùng quickselect hoặc heap, nhưng với `m ≤ 1000` sắp xếp là đủ.

### Bài nâng cao gợi ý

- [1356. Sort Integers by The Number of 1 Bits](05-toan-va-bit.md#p1356): cùng mẫu "sắp theo một đại lượng tính từ số, bằng nhau thì theo giá trị".
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): sắp xếp theo khóa tính ra từ dữ liệu (tần suất).
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): chọn k phần tử theo khóa, luyện heap hoặc quickselect thay cho sắp toàn bộ.

### Bài liên quan (cùng tag)

- [70. Climbing Stairs](#p0070) (Dynamic Programming, Memoization)
- [139. Word Break](#p0139) (Dynamic Programming, Memoization)
- [140. Word Break II](#p0140) (Dynamic Programming, Memoization)
- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Memoization)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Dynamic Programming, Memoization)
- [354. Russian Doll Envelopes](#p0354) (Dynamic Programming, Sorting)

---

## <a id="p1388"></a>1388. Pizza With 3n Slices

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/pizza-with-3n-slices/) · [Lời giải 4 ngôn ngữ](../../hard/1388-pizza-with-3n-slices/)

### Bài toán hỏi gì

Một chiếc pizza tròn có `3n` miếng với kích thước khác nhau. Mỗi lượt bạn chọn một miếng, hai người bạn lấy hai miếng **đang** nằm cạnh nó. Lặp lại cho tới khi hết. Hỏi tổng kích thước lớn nhất bạn có thể nhận.

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi thứ tự chọn. Sau mỗi lượt, vòng tròn co lại và quan hệ "cạnh nhau" thay đổi: số khả năng bùng nổ và khó ghi nhớ trạng thái.
- **Câu hỏi mở khóa:** đừng nhìn vào **quá trình**, hãy nhìn vào **kết quả**. Tập miếng bạn nhận được có tính chất gì?
  - Bạn lấy đúng `n` miếng (mỗi lượt lấy 3 miếng, bạn 1).
  - Hai miếng của bạn **không bao giờ kề nhau trên vòng tròn ban đầu**: khi bạn lấy một miếng, hai miếng kề nó bị bạn bè lấy mất.
  - Ngược lại, **mọi** tập `n` miếng đôi một không kề nhau trên vòng `3n` miếng đều đạt được bằng một thứ tự chọn phù hợp: luôn tồn tại một miếng được chọn mà hai láng giềng hiện tại đều không được chọn, lấy nó trước, tập còn lại vẫn thỏa điều kiện trên vòng nhỏ hơn.
- Vậy bài toán thật là: **chọn `n` phần tử đôi một không kề nhau trên một mảng vòng, tổng lớn nhất**. Đây là House Robber II có thêm ràng buộc **số lượng**.
- **Phá vòng tròn:** miếng đầu và miếng cuối kề nhau nên không được lấy cả hai. Giải hai bài trên mảng thẳng: bỏ miếng đầu, hoặc bỏ miếng cuối, lấy kết quả lớn hơn.
- **DP trên mảng thẳng:** `dp[i][j]` = tổng lớn nhất khi xét `i` miếng đầu và chọn tối đa `j` miếng không kề nhau. Với miếng thứ `i`: bỏ nó (`dp[i-1][j]`) hoặc lấy nó, khi đó miếng `i-1` không được lấy (`dp[i-2][j-1] + a[i]`).
- Vì sao "tối đa `j`" vẫn đúng? Trên mảng thẳng `3n - 1` miếng, một tập ít hơn `n` miếng không kề nhau chỉ "chặn" nhiều nhất `3(n-1)` vị trí, nên luôn còn chỗ thêm một miếng; kích thước miếng dương nên thêm vào chỉ tốt hơn.

### Kiến thức cần có trước

- Quy hoạch động House Robber: [198. House Robber](#p0198) và bản vòng tròn [213. House Robber II](#p0213).
- DP hai chiều với chiều thứ hai là "số lượng đã chọn".

### Ý tưởng và sơ đồ

Từ quá trình sang tính chất tổ hợp:

```mermaid
flowchart TD
    P["Quá trình: chọn 1 miếng,<br/>bạn bè lấy 2 miếng kề"] --> O["Kết quả: n miếng<br/>đôi một không kề nhau"]
    O --> E["Tương đương: chọn n phần tử<br/>không kề trên mảng vòng"]
    E --> C1["Mảng bỏ miếng đầu"]
    E --> C2["Mảng bỏ miếng cuối"]
    C1 --> D["DP: dp[i][j] = max(dp[i-1][j],<br/>dp[i-2][j-1] + a[i])"]
    C2 --> D
    D --> R(["Lấy max của hai trường hợp"])
```

Ví dụ `[8, 9, 8, 6, 1, 1]`, cần chọn 2 miếng. Nếu tham lam lấy miếng 9 trước, bạn bè lấy cả hai miếng 8, phần còn lại tốt nhất chỉ là 6: tổng 15. Lời giải tối ưu lấy hai miếng 8 (không kề nhau): tổng 16.

```mermaid
flowchart LR
    G["Tham lam: lấy 9"] --> G2["mất hai miếng 8<br/>còn [6, 1, 1]: lấy 6"] --> GR(["15"])
    OPT["Tối ưu: hai miếng 8<br/>vị trí 0 và 2, không kề"] --> OR(["16"])
```

Bài học: tham lam theo miếng lớn nhất sai, vì lấy một miếng còn **phá hủy** hai láng giềng.

### Các bước giải

1. `pick = len(slices) / 3`.
2. Viết hàm `best(arr)`: bảng `dp` kích thước `(m + 1) × (pick + 1)`, khởi tạo 0; với `i` từ 1 đến `m`, `j` từ 1 đến `pick`: `dp[i][j] = max(dp[i-1][j], (i ≥ 2 ? dp[i-2][j-1] : 0) + arr[i-1])`.
3. Trả về `max(best(slices[1:]), best(slices[:-1]))`.

### Độ phức tạp

- **Thời gian:** O(3n × n) = O(n²), vì mỗi bảng có khoảng `3n × n` ô.
- **Bộ nhớ:** O(n²) cho bảng; có thể giảm còn O(n) vì mỗi hàng chỉ dùng hai hàng trước.

### Sau bài này bạn nên biết

- Khi quá trình nhiều bước có vẻ phức tạp, hãy hỏi: **tập kết quả cuối cùng có thể là những gì?** Một đặc trưng gọn (ở đây là "không kề nhau") thường biến bài mô phỏng thành bài tổ hợp quen thuộc.
- **Phá vòng tròn** bằng cách xét hai mảng thẳng: bỏ đầu hoặc bỏ cuối.
- Thêm một chiều "số lượng đã chọn" vào DP House Robber là mẫu chung cho "chọn đúng / tối đa k phần tử không kề".
- Cẩn thận khi dùng "tối đa `j`" thay vì "đúng `j`": cần lập luận như trên rằng hai cách cho cùng đáp án; nếu không, phải khởi tạo trạng thái không hợp lệ bằng âm vô cùng.
- Còn một lời giải tham lam nâng cao dùng heap và danh sách liên kết hai chiều ("chọn rồi cho phép hối hận"), chạy O(n log n).

### Bài nâng cao gợi ý

- [213. House Robber II](#p0213): cùng kỹ thuật phá vòng tròn, không giới hạn số lượng.
- [337. House Robber III](13-cay-nhi-phan.md#p0337): ràng buộc "không kề" trên cây, DP trên cây.
- [740. Delete and Earn](#p0740): chọn một giá trị thì mất hai giá trị lân cận, quy về House Robber.

### Bài liên quan (cùng tag)

- [871. Minimum Number of Refueling Stops](11-tham-lam.md#p0871) (Array, Dynamic Programming, Greedy, Heap (Priority Queue))
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (Array, Dynamic Programming, Greedy)
- [376. Wiggle Subsequence](11-tham-lam.md#p0376) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)

---

## <a id="p1397"></a>1397. Find All Good Strings

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/find-all-good-strings/) · [Lời giải 4 ngôn ngữ](../../hard/1397-find-all-good-strings/)

### Bài toán hỏi gì

Đếm số chuỗi chữ thường dài `n` nằm giữa `s1` và `s2` theo thứ tự từ điển (tính cả hai đầu) và **không chứa** `evil` như một chuỗi con liên tiếp. Trả về kết quả modulo 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi chuỗi trong khoảng và kiểm tra từng chuỗi: có tới 26⁵⁰⁰ chuỗi, không thể.
- **Tách hai ràng buộc.** Chuỗi được dựng từng ký tự từ trái sang phải, và ở mỗi bước ta cần nhớ vừa đủ thông tin để quyết định ký tự tiếp theo:
  1. **Ràng buộc khoảng** (giống "DP chữ số"): chỉ cần biết tiền tố hiện tại còn **bằng đúng** tiền tố của `s1` không (`tl`) và còn bằng tiền tố của `s2` không (`th`). Khi `tl` còn đúng, ký tự tiếp theo không được nhỏ hơn `s1[i]`; khi `th` còn đúng, không được lớn hơn `s2[i]`. Một khi đã chọn ký tự nằm hẳn bên trong, cờ đó tắt vĩnh viễn và các vị trí sau được tự do.
  2. **Ràng buộc "không chứa evil":** chỉ cần biết **độ dài phần khớp hiện tại** `j` của `evil` ở cuối tiền tố, tức hậu tố dài nhất của tiền tố đang là tiền tố của `evil`. Nếu `j` chạm `m = len(evil)` thì `evil` đã xuất hiện, nhánh đó bị loại.
- **Câu hỏi then chốt:** khi thêm một ký tự, `j` mới là bao nhiêu? Đây chính là **automaton KMP**: nếu ký tự khớp `evil[j]` thì `j + 1`; nếu không, lùi theo hàm tiền tố `pi` (biên của biên) cho tới khi khớp hoặc về 0. Tính sẵn bảng `nxt[j][c]` cho mọi `j < m` và 26 chữ cái.
- **Vì sao không nhớ "vài ký tự cuối":** nhớ nguyên các ký tự cuối cần tới 26^m trạng thái. KMP chứng minh rằng chỉ độ dài phần khớp dài nhất là đủ để tiếp tục so khớp, nên trạng thái chỉ còn `m`.
- Trạng thái đầy đủ `(j, tl, th)`: tối đa `4m` trạng thái mỗi vị trí, mỗi trạng thái thử tối đa 26 ký tự. Rất nhẹ.

### Kiến thức cần có trước

- Hàm tiền tố KMP, xem [1392. Longest Happy Prefix](04-xu-ly-chuoi.md#p1392) và [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028).
- DP chữ số (digit DP) với cờ "còn bám biên".
- Cộng dồn theo modulo.

### Ý tưởng và sơ đồ

Automaton KMP cho `evil = "aba"` (chỉ vẽ các chữ `a`, `b`; chữ khác đưa về 0):

```mermaid
stateDiagram-v2
    [*] --> S0
    S0 --> S1: a
    S0 --> S0: b
    S1 --> S1: a
    S1 --> S2: b
    S2 --> S3: a
    S2 --> S0: b
    S3 --> [*]: evil xuất hiện thì loại
```

Ở trạng thái `S1` (đã khớp "a"), gặp thêm `a` thì không về 0 mà ở lại `S1`, vì "a" cuối cùng vẫn là đầu của `evil`. Đây chính là chỗ hàm tiền tố làm việc.

Chuyển trạng thái của DP tại vị trí `i`:

```mermaid
flowchart TD
    A["Trạng thái (j, tl, th) với số cách w"] --> B["lo = s1[i] nếu tl, ngược lại 'a'<br/>hi = s2[i] nếu th, ngược lại 'z'"]
    B --> C["Thử từng ký tự c từ lo đến hi"]
    C --> D{"nj = nxt[j][c] == m?"}
    D -- "Có" --> X["Bỏ, evil xuất hiện"]
    D -- "Không" --> E["Cộng w vào trạng thái<br/>(nj, tl và c == lo, th và c == hi)"]
```

Ví dụ nhỏ `n = 2`, `s1 = "gx"`, `s2 = "gz"`, `evil = "x"`: ký tự đầu bị ép là `g` (cả hai cờ còn bật). Ký tự thứ hai nằm trong `x..z`; `x` bị loại vì tạo ra `evil`, còn lại `"gy"` và `"gz"`: đáp án 2.

### Các bước giải

1. Tính hàm tiền tố của `evil`, rồi bảng `nxt[j][c]` với `j < m` và 26 chữ cái.
2. Khởi tạo `dp[0][tl = 1][th = 1] = 1`.
3. Với mỗi vị trí `i`: với mỗi trạng thái có số cách khác 0, thử ký tự từ `lo` đến `hi`, tính `nj`, bỏ qua nếu `nj == m`, ngược lại cộng (mod 10⁹ + 7) vào trạng thái `(nj, tl && c == lo, th && c == hi)` của lớp mới.
4. Sau `n` vị trí, cộng mọi trạng thái còn lại.

### Độ phức tạp

- **Thời gian:** O(n · m · 26), cộng O(m² · 26) trong trường hợp xấu để dựng bảng (nhỏ với m ≤ 50).
- **Bộ nhớ:** O(m · 26) cho bảng chuyển và O(m) cho hai lớp DP.

### Sau bài này bạn nên biết

- **DP chữ số với hai biên**: dùng hai cờ `tl`, `th` thay vì tính `f(s2) - f(s1) + [s1 hợp lệ]`, tránh phải xử lý riêng biên dưới.
- **Automaton KMP** biến điều kiện "không chứa mẫu" thành một trạng thái nhỏ; ý tưởng này mở rộng sang automaton Aho-Corasick khi có nhiều mẫu.
- Khi thiết kế trạng thái DP, hãy hỏi: *thông tin tối thiểu nào về quá khứ quyết định tương lai?*
- Lưu ý `evil` có thể dài hơn `n`; khi đó nó không bao giờ xuất hiện và code vẫn đúng mà không cần trường hợp riêng.

### Bài nâng cao gợi ý

- [1392. Longest Happy Prefix](04-xu-ly-chuoi.md#p1392): luyện riêng hàm tiền tố trước khi ghép vào DP.
- [902. Numbers At Most N Given Digit Set](05-toan-va-bit.md#p0902): DP chữ số với một biên trên.
- [1012. Numbers With Repeated Digits](05-toan-va-bit.md#p1012): DP chữ số kết hợp đếm bù.
- [233. Number of Digit One](05-toan-va-bit.md#p0233): bài DP chữ số kinh điển.

### Bài liên quan (cùng tag)

- [1668. Maximum Repeating Substring](04-xu-ly-chuoi.md#p1668) (Dynamic Programming, String, String Matching)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, String Matching)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)

---

## <a id="p1406"></a>1406. Stone Game III

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/stone-game-iii/) · [Lời giải 4 ngôn ngữ](../../hard/1406-stone-game-iii/)

### Bài toán hỏi gì

Hai người chơi (Alice đi trước) lần lượt lấy **1, 2 hoặc 3** viên đá ở **đầu hàng**; mỗi viên có giá trị (có thể âm) và được cộng vào điểm người lấy. Cả hai chơi tối ưu; hỏi Alice thắng, thua hay hòa.

### Cách nghĩ

- **Ngây thơ:** duyệt toàn bộ cây trò chơi, mỗi lượt rẽ 3 nhánh: O(3ⁿ).
- **Quan sát 1, trạng thái nhỏ:** sau mọi chuỗi nước đi, phần còn lại luôn là một **hậu tố** `i..n-1`. Có tất cả `n + 1` trạng thái, nên cây trò chơi chồng chéo rất nhiều: dấu hiệu của **quy hoạch động**.
- **Quan sát 2, chỉ cần một con số:** trò chơi có tổng không đổi (zero-sum), nên thay vì nhớ điểm của từng người, ta nhớ **hiệu số** "điểm của tôi trừ điểm đối thủ" cho người đang đến lượt. Gọi đó là `dp[i]`.
- **Chuyển trạng thái theo góc nhìn đảo vai:** nếu tôi lấy `k` viên có tổng `S`, đối thủ trở thành "người đến lượt" ở trạng thái `i + k` và đạt hiệu số `dp[i + k]` theo góc nhìn của họ. Với tôi, hiệu số là `S - dp[i + k]`. Do đó:
  `dp[i] = max(S₁ - dp[i+1], S₂ - dp[i+2], S₃ - dp[i+3])`, với `dp[n] = 0`.
- Đây chính là **minimax** gói gọn trong một phép trừ: tối đa phần của mình đồng nghĩa với tối thiểu phần của đối thủ.
- Kết quả chỉ phụ thuộc dấu của `dp[0]`. Vì `dp[i]` chỉ cần 3 ô phía sau, dùng **mảng xoay vòng 4 ô** để bộ nhớ O(1).

### Kiến thức cần có trước

- Quy hoạch động trên hậu tố (tính từ cuối về đầu), như [70. Climbing Stairs](#p0070) hay [198. House Robber](#p0198).
- Khái niệm trò chơi tổng bằng 0 và minimax.
- Bài nền: [877. Stone Game](#p0877) với cùng cách nghĩ "hiệu số".

### Ý tưởng và sơ đồ

Mỗi trạng thái rẽ tối đa ba nhánh, và mỗi nhánh dẫn về một hậu tố ngắn hơn đã tính sẵn:

```mermaid
flowchart TD
    I["dp[i]: người đến lượt, còn đá từ i"] --> K1["Lấy 1 viên:<br/>v[i] - dp[i+1]"]
    I --> K2["Lấy 2 viên:<br/>v[i] + v[i+1] - dp[i+2]"]
    I --> K3["Lấy 3 viên:<br/>v[i] + v[i+1] + v[i+2] - dp[i+3]"]
    K1 --> M(["dp[i] = lớn nhất trong ba giá trị"])
    K2 --> M
    K3 --> M
```

Với `stoneValue = [1, 2, 3, 7]`, tính từ phải sang trái:

```mermaid
flowchart RL
    D4["dp[4] = 0"] --> D3["dp[3] = 7 - 0 = 7"]
    D3 --> D2["dp[2] = max(3 - 7, 3 + 7 - 0) = 10"]
    D2 --> D1["dp[1] = max(2 - 10, 5 - 7, 12 - 0) = 12"]
    D1 --> D0["dp[0] = max(1 - 12, 3 - 10, 6 - 7) = -1"]
    D0 --> R(["Âm: Bob thắng"])
```

Dù Alice làm gì, Bob luôn với tới viên 7, nên Alice thua 1 điểm.

### Các bước giải

1. Tạo mảng `dp` 4 ô toàn 0 (ô ứng với `dp[n]` bằng 0).
2. Với `i` từ `n - 1` về 0: cộng dồn lần lượt 1, 2, 3 viên (không vượt quá cuối hàng), lấy giá trị lớn nhất của `tổng - dp[(i + k) % 4]`, gán vào `dp[i % 4]`.
3. Nếu `dp[0] > 0` trả về "Alice", `< 0` trả về "Bob", còn lại "Tie".

### Độ phức tạp

- **Thời gian:** O(n), mỗi vị trí xét tối đa 3 lựa chọn.
- **Bộ nhớ:** O(1) nhờ mảng xoay vòng.

### Sau bài này bạn nên biết

- Mẫu **"hiệu số cho người đến lượt"**: biến trò chơi hai người thành DP một chiều, với công thức `lấy được - dp[trạng thái sau]`.
- Người chơi **bắt buộc** phải lấy ít nhất một viên, nên giá trị lớn nhất phải khởi tạo bằng âm vô cùng, không phải 0: với toàn số âm, lựa chọn "không lấy" không tồn tại.
- Khi chuyển trạng thái chỉ nhìn `k` ô phía sau, mảng xoay vòng `k + 1` ô là đủ.
- Đề bài trò chơi thường có thể đưa về DP trên hậu tố, đoạn con hoặc bitmask, tùy trạng thái còn lại trông thế nào.

### Bài nâng cao gợi ý

- [1140. Stone Game II](#p1140): số viên được lấy phụ thuộc nước đi trước, trạng thái thêm tham số `M`.
- [486. Predict the Winner](#p0486): lấy ở hai đầu, DP trên đoạn con với cùng công thức hiệu số.
- [1510. Stone Game IV](#p1510): trò chơi thắng/thua thuần túy, DP trên số đá còn lại.
- [1563. Stone Game V](#p1563): DP trên đoạn con kết hợp tổng tiền tố.

### Bài liên quan (cùng tag)

- [486. Predict the Winner](#p0486) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [877. Stone Game](#p0877) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1140. Stone Game II](#p1140) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1690. Stone Game VII](#p1690) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1872. Stone Game VIII](#p1872) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)

---

## <a id="p1416"></a>1416. Restore The Array

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/restore-the-array/) · [Lời giải 4 ngôn ngữ](../../hard/1416-restore-the-array/)

### Bài toán hỏi gì

Một mảng các số nguyên trong khoảng `1..k` được viết liền nhau thành một chuỗi chữ số, mất hết dấu phân cách. Cho chuỗi đó và `k`, đếm xem có bao nhiêu mảng ban đầu khả dĩ, lấy kết quả modulo 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt dấu cắt giữa các chữ số, có `2^(n-1)` cách với `n` tới 10⁵. Không thể.
- **Nhận ra dạng bài:** đây chính là [91. Decode Ways](#p0091) (Decode Ways) mở rộng. Ở Decode Ways mỗi mẩu dài 1 hoặc 2 chữ số và phải nằm trong `1..26`; ở đây mỗi mẩu nằm trong `1..k`.
- **Câu hỏi then chốt:** "Mẩu **đầu tiên** của phần chuỗi từ vị trí `i` trở đi kết thúc ở đâu?" Nếu mẩu đầu là `s[i..j]` hợp lệ, phần còn lại `s[j+1..]` là một bài toán con độc lập. Vậy `dp[i] = tổng dp[j+1]` trên mọi `j` mà `s[i..j]` hợp lệ.
- **Vì sao không bị O(n²):** `k ≤ 10⁹` nên một mẩu hợp lệ có tối đa 10 chữ số. Hơn nữa khi kéo dài mẩu, giá trị chỉ tăng, nên vừa vượt `k` là dừng ngay. Mỗi vị trí chỉ thử vài độ dài.
- **Số 0 đứng đầu:** mẩu nào bắt đầu bằng `'0'` đều không hợp lệ (không có số 0, cũng không có số có chữ 0 đứng đầu), nên `dp[i] = 0` khi `s[i] = '0'`.

### Kiến thức cần có trước

- DP trên hậu tố/tiền tố của chuỗi, xem [91. Decode Ways](#p0091).
- Dựng giá trị số từng chữ số: `num = num · 10 + chữ số`.
- Cộng dồn theo modulo và chú ý tràn số (dùng `long` trong C#).

### Ý tưởng và sơ đồ

Với `s = "1317"`, `k = 2000`: `dp[i]` đếm số cách tách hậu tố bắt đầu tại `i`, và `dp[4] = 1` cho hậu tố rỗng.

```mermaid
flowchart RL
    D4["dp[4] = 1<br/>(rỗng)"]
    D3["dp[3] = 1<br/>'7'"]
    D2["dp[2] = 2<br/>'1'+dp3, '17'+dp4"]
    D1["dp[1] = 4<br/>'3'+dp2, '31'+dp3, '317'+dp4"]
    D0["dp[0] = 8<br/>'1','13','131','1317'"]
    D4 --> D3 --> D2 --> D1 --> D0
```

Tại `i = 0`: các mẩu `1`, `13`, `131`, `1317` đều ≤ 2000, nên `dp[0] = dp[1] + dp[2] + dp[3] + dp[4] = 4 + 2 + 1 + 1 = 8`.

Quy trình tại một vị trí `i`:

```mermaid
flowchart TD
    A["Vị trí i"] --> Z{"s[i] = '0'?"}
    Z -- "Có" --> Z0(["dp[i] = 0"])
    Z -- "Không" --> L["num = 0, j = i"]
    L --> G["num = num·10 + s[j]"]
    G --> K{"num > k?"}
    K -- "Có" --> STOP(["Dừng, dp[i] = tổng"])
    K -- "Không" --> ADD["tổng += dp[j+1]<br/>j = j + 1"]
    ADD --> J{"j < n?"}
    J -- "Có" --> G
    J -- "Không" --> STOP
```

### Các bước giải

1. Tạo mảng `dp` dài `n + 1`, đặt `dp[n] = 1`.
2. Duyệt `i` từ `n - 1` về `0`:
   - Nếu `s[i] = '0'`, để `dp[i] = 0`.
   - Ngược lại, kéo dài `j` từ `i`, cập nhật `num`; chừng nào `num ≤ k` thì cộng `dp[j + 1]` vào tổng.
3. Gán `dp[i] = tổng mod 10⁹ + 7`; trả về `dp[0]`.

### Độ phức tạp

- **Thời gian:** O(n · d) với `d` là số chữ số của `k` (tối đa 10), vì mỗi vị trí thử tối đa `d` độ dài.
- **Bộ nhớ:** O(n) cho mảng `dp` (có thể giảm xuống O(d) bằng mảng vòng, nhưng không cần).

### Sau bài này bạn nên biết

- Mẫu **"cắt chuỗi thành mẩu hợp lệ"**: `dp[i] = Σ dp[j+1]` trên các mẩu `s[i..j]` hợp lệ. Áp dụng cho giải mã, tách từ, tách số.
- Ràng buộc giá trị (`≤ k`) tự động giới hạn **độ dài mẩu**, biến O(n²) thành O(n · log k).
- Giá trị tăng đơn điệu khi kéo dài mẩu nên có thể **dừng sớm** ngay khi vượt ngưỡng.
- Cẩn thận tràn số: `num` có thể tới khoảng 10¹⁰ trước khi bị phát hiện là quá lớn, vượt `int` 32 bit.
- Số 0 đứng đầu là cái bẫy kinh điển của các bài tách chuỗi số.

### Bài nâng cao gợi ý

- [91. Decode Ways](#p0091): phiên bản gốc với mẩu dài 1 hoặc 2 chữ số, nên làm trước.
- [639. Decode Ways II](#p0639): thêm ký tự đại diện `*`, buộc phải đếm nhiều trường hợp tại mỗi mẩu.
- [139. Word Break](#p0139): tách chuỗi thành các từ trong từ điển, cùng khung `dp` theo vị trí cắt.
- [1043. Partition Array for Maximum Sum](#p1043): chia mảng thành các đoạn dài tối đa `k`, cùng ý "thử mọi độ dài mẩu đầu tiên có giới hạn".

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p1420"></a>1420. Build Array Where You Can Find The Maximum Exactly K Comparisons

**Độ khó:** Khó · **Tag:** Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/) · [Lời giải 4 ngôn ngữ](../../hard/1420-build-array-where-you-can-find-the-maximum-exactly-k-comparisons/)

### Bài toán hỏi gì

Đếm số mảng dài `n`, mỗi phần tử là số nguyên trong `1..m`, sao cho khi quét từ trái sang phải để tìm giá trị lớn nhất, "kỷ lục" được cập nhật **đúng `k` lần** (phần tử đầu tiên tính là lần cập nhật đầu). Trả về kết quả modulo 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** sinh cả `m^n` mảng rồi đếm số lần cập nhật kỷ lục. Với `n = 50`, `m = 100` là con số thiên văn.
- **Hỏi: khi nối thêm một phần tử, ta cần nhớ gì về phần đã có?** Không cần cả mảng, chỉ cần hai điều: **kỷ lục hiện tại `j`** và **số lần đã cập nhật `c`**. Phần tử mới `v` chỉ có hai khả năng:
  - `v ≤ j`: kỷ lục không đổi, chi phí không đổi. Có đúng `j` giá trị như vậy.
  - `v > j`: kỷ lục thành `v`, chi phí tăng 1.
- Từ đó có trạng thái `dp[độ dài][j][c]`. Viết công thức theo hướng "đến từ đâu":
  `dp[i][j][c] = dp[i-1][j][c] · j + Σ_{j' < j} dp[i-1][j'][c-1]`.
- **Điểm nghẽn:** tổng `Σ_{j' < j}` nếu tính lại mỗi lần sẽ tốn thêm thừa số `m`, tổng cộng O(n·m²·k). Nhưng khi duyệt `j` tăng dần, tổng này chỉ cần **cộng dồn thêm một số hạng**: đó là tổng tiền tố. Mỗi trạng thái còn O(1).
- **Cắt tỉa sớm:** mỗi lần cập nhật cần một giá trị lớn hơn hẳn, nên `k > m` hoặc `k = 0` thì đáp án là 0.

### Kiến thức cần có trước

- DP nhiều chiều và cách chọn trạng thái "đủ nhớ để đi tiếp", xem [62. Unique Paths](#p0062).
- Tổng tiền tố để tối ưu chuyển trạng thái dạng "tổng trên một đoạn".
- Cộng và nhân theo modulo; nhân `dp · j` có thể tới 10¹¹ nên dùng `long` trong C#.

### Ý tưởng và sơ đồ

Các chuyển trạng thái khi nối thêm một phần tử vào mảng có kỷ lục `j` và chi phí `c`:

```mermaid
flowchart LR
    S["(j, c)<br/>độ dài i-1"] -- "v ≤ j<br/>j cách chọn" --> S2["(j, c)<br/>độ dài i"]
    S -- "v > j" --> N["(v, c+1)<br/>độ dài i"]
```

Khi điền tầng mới cho một giá trị `c` cố định, ta quét `j = 1..m` và giữ biến `prefix`:

```mermaid
flowchart TD
    A["prefix = 0, j = 1"] --> B["new[j][c] = dp[j][c] · j + prefix"]
    B --> C["prefix += dp[j][c-1]"]
    C --> D{"j < m?"}
    D -- "Có, j = j + 1" --> B
    D -- "Không" --> E(["Xong tầng cho chi phí c"])
```

Thứ tự hai lệnh quan trọng: `prefix` lúc tính `new[j][c]` chỉ chứa các `j' < j` (kỷ lục mới phải **lớn hơn hẳn** kỷ lục cũ).

Ví dụ `n = 2, m = 3, k = 1`: mảng có chi phí 1 nghĩa là phần tử đầu đã là lớn nhất. Đầu là 1: một cách; đầu là 2: hai cách; đầu là 3: ba cách; tổng 6.

### Các bước giải

1. Nếu `k = 0` hoặc `k > m`, trả 0.
2. Độ dài 1: `dp[j][1] = 1` với mọi `j`.
3. Lặp độ dài `2..n`: với mỗi `c` từ 1 tới `k`, quét `j` tăng dần với `prefix` như sơ đồ, điền tầng mới.
4. Trả về `Σ_j dp[j][k]` modulo 10⁹ + 7.

### Độ phức tạp

- **Thời gian:** O(n · m · k), mỗi trạng thái O(1) nhờ tổng tiền tố.
- **Bộ nhớ:** O(m · k), chỉ giữ hai tầng độ dài.

### Sau bài này bạn nên biết

- Bài đếm mảng/dãy: hãy hỏi **"thông tin tối thiểu về phần đã dựng là gì?"**. Ở đây chỉ là (kỷ lục, chi phí), không cần nội dung mảng.
- Khi chuyển trạng thái là một **tổng trên một khoảng** của chiều khác, tổng tiền tố cộng dồn giúp bỏ một vòng lặp.
- Phân biệt "lớn hơn hẳn" và "lớn hơn hoặc bằng": đặt lệnh cộng `prefix` sau lệnh dùng nó để giữ đúng dấu `<`.
- Chiều độ dài chỉ phụ thuộc tầng trước, nên lăn mảng hai tầng để tiết kiệm bộ nhớ.

### Bài nâng cao gợi ý

- [1155. Number of Dice Rolls With Target Sum](#p1155): DP đếm theo (số lần tung, tổng), dễ tối ưu bằng tổng tiền tố tương tự.
- [629. K Inverse Pairs Array](#p0629): đếm hoán vị có đúng `k` cặp nghịch thế; chuyển trạng thái cũng là tổng trên một cửa sổ, tối ưu bằng tổng tiền tố.
- [903. Valid Permutations for DI Sequence](#p0903): DP trên hoán vị với tổng tiền tố, trạng thái tinh tế hơn.
- [1621. Number of Sets of K Non-Overlapping Line Segments](05-toan-va-bit.md#p1621): đếm tổ hợp với ba chiều trạng thái và tổng tích lũy.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Dynamic Programming, Prefix Sum)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](03-cua-so-truot.md#p0689) (Dynamic Programming, Prefix Sum)
- [813. Largest Sum of Averages](#p0813) (Dynamic Programming, Prefix Sum)
- [903. Valid Permutations for DI Sequence](#p0903) (Dynamic Programming, Prefix Sum)
- [1000. Minimum Cost to Merge Stones](#p1000) (Dynamic Programming, Prefix Sum)
- [1140. Stone Game II](#p1140) (Dynamic Programming, Prefix Sum)

---

## <a id="p1425"></a>1425. Constrained Subsequence Sum

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/constrained-subsequence-sum/) · [Lời giải 4 ngôn ngữ](../../hard/1425-constrained-subsequence-sum/)

### Bài toán hỏi gì

Chọn một dãy con khác rỗng của mảng số nguyên sao cho hai chỉ số được chọn liên tiếp cách nhau không quá `k`. Tìm tổng lớn nhất có thể của dãy con đó.

### Cách nghĩ

- **Định nghĩa trạng thái:** gọi `dp[i]` là tổng lớn nhất của một dãy con hợp lệ **kết thúc tại `i`**. Phần tử được chọn ngay trước `i` (nếu có) phải nằm trong `i - k .. i - 1`. Nếu tất cả lựa chọn đó đều âm thì tốt hơn là bắt đầu dãy mới tại `i`:
  `dp[i] = nums[i] + max(0, max(dp[i-k .. i-1]))`.
- **Ngây thơ:** tính cái `max` trong ngoặc bằng vòng lặp: O(n · k), với `n = k = 10⁵` là 10¹⁰ phép tính.
- **Câu hỏi then chốt:** ta cần **giá trị lớn nhất trong một cửa sổ trượt dài `k`** trên mảng `dp`, và cửa sổ chỉ dịch về phía trước. Đây đúng là bài [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Sliding Window Maximum), giải bằng **hàng đợi đơn điệu**.
- **Vì sao được phép bỏ phần tử ở đuôi hàng đợi:** nếu `dp[j] ≤ dp[i]` với `j < i`, thì với mọi vị trí tương lai, `i` vừa mới hơn (rời cửa sổ muộn hơn) vừa tốt không kém. `j` không bao giờ còn là lựa chọn tốt nhất, nên loại ngay.
- Bài này giống [53. Maximum Subarray](#p0053) (Kadane) nhưng "liền kề" được nới thành "cách nhau tối đa `k`". Kadane chỉ cần nhìn `dp[i-1]`; ở đây phải nhìn cả cửa sổ, và hàng đợi đơn điệu chính là thứ thay thế cho một biến duy nhất của Kadane.

### Kiến thức cần có trước

- Kadane và DP "kết thúc tại `i`", xem [53. Maximum Subarray](#p0053).
- Hàng đợi đơn điệu cho cực đại cửa sổ trượt, xem [239. Sliding Window Maximum](03-cua-so-truot.md#p0239).
- Deque: thêm/bớt ở cả hai đầu trong O(1).

### Ý tưởng và sơ đồ

Vết chạy với `nums = [10, 2, -10, 5, 20]`, `k = 2`. Hàng đợi chứa chỉ số với `dp` giảm dần.

```mermaid
flowchart LR
    I0["i=0: dp=10<br/>dq [0]"] --> I1["i=1: dp=2+10=12<br/>loại 0, dq [1]"]
    I1 --> I2["i=2: dp=-10+12=2<br/>dq [1, 2]"]
    I2 --> I3["i=3: dp=5+12=17<br/>loại 2, 1; dq [3]"]
    I3 --> I4["i=4: dp=20+17=37<br/>dq [4]"]
    I4 --> R(["Đáp án 37"])
```

Dãy tối ưu là `10, 2, 5, 20`: bỏ qua `-10` vì khoảng cách từ `2` tới `5` là 2, vẫn hợp lệ.

Mỗi bước xử lý hàng đợi như sau:

```mermaid
flowchart TD
    A["Chỉ số i"] --> B{"đầu dq < i - k?"}
    B -- "Có" --> C["bỏ đầu dq"] --> D
    B -- "Không" --> D["dp[i] = nums[i] + max(0, dp[đầu dq])"]
    D --> E{"dp[cuối dq] ≤ dp[i]?"}
    E -- "Có" --> F["bỏ cuối dq"] --> E
    E -- "Không" --> G["thêm i vào cuối dq"]
```

### Các bước giải

1. Khởi tạo deque rỗng, `best = nums[0]`.
2. Với mỗi `i`: nếu chỉ số ở đầu deque đã ra khỏi cửa sổ (`< i - k`) thì bỏ đi.
3. `dp[i] = nums[i] + max(0, dp[đầu deque])` (deque rỗng thì chỉ là `nums[i]`); cập nhật `best`.
4. Bỏ các chỉ số ở cuối deque có `dp ≤ dp[i]`, rồi thêm `i` vào cuối.
5. Trả về `best`. Nếu mọi phần tử đều âm, đáp án là phần tử lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra khỏi deque tối đa một lần.
- **Bộ nhớ:** O(n) cho `dp` và deque.

### Sau bài này bạn nên biết

- Mẫu **"DP + cực trị trên cửa sổ trượt"**: khi `dp[i]` phụ thuộc `max`/`min` của `k` giá trị trước, hãy nghĩ ngay tới hàng đợi đơn điệu (hoặc heap với xóa lười, O(n log n)).
- `max(0, ...)` thể hiện lựa chọn "bắt đầu dãy mới", giống Kadane.
- Chỉ cần bỏ **một** phần tử ở đầu mỗi bước, vì cửa sổ chỉ dịch một ô.
- Bài yêu cầu dãy khác rỗng: khởi tạo `best` bằng `nums[0]` (hoặc âm vô cùng), không phải 0.

### Bài nâng cao gợi ý

- [1696. Jump Game VI](07-ngan-xep.md#p1696): gần như cùng công thức, nhưng bắt buộc đi từ đầu tới cuối mảng.
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): bài gốc của hàng đợi đơn điệu.
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862): hàng đợi đơn điệu trên tổng tiền tố, khó hơn vì cửa sổ không cố định.
- [1499. Max Value of Equation](03-cua-so-truot.md#p1499): tối đa một biểu thức trên các cặp điểm trong cửa sổ, cùng kỹ thuật deque.

### Bài liên quan (cùng tag)

- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](03-cua-so-truot.md#p1438) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1499. Max Value of Equation](03-cua-so-truot.md#p1499) (Array, Heap (Priority Queue), Monotonic Queue, Queue, Sliding Window)
- [1687. Delivering Boxes from Storage to Ports](#p1687) (Array, Dynamic Programming, Heap (Priority Queue), Monotonic Queue, Queue)
- [1696. Jump Game VI](07-ngan-xep.md#p1696) (Array, Dynamic Programming, Heap (Priority Queue), Monotonic Queue, Queue)

---

## <a id="p1434"></a>1434. Number of Ways to Wear Different Hats to Each Other

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Bitmask, Bipartite Graph, Matching (Graph), Perfect Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/) · [Lời giải 4 ngôn ngữ](../../hard/1434-number-of-ways-to-wear-different-hats-to-each-other/)

### Bài toán hỏi gì

Có tối đa 10 người và 40 loại mũ; mỗi người có danh sách loại mũ mình chịu đội. Đếm số cách cho mỗi người đội một chiếc mũ mình thích sao cho không có hai người đội cùng loại, lấy kết quả modulo 1e9+7.

### Cách nghĩ

- **Ngây thơ:** quay lui theo từng người, thử mọi mũ người đó thích mà chưa ai lấy. Số nhánh có thể lên tới 40 · 39 · … · 31 ≈ 10^15, không chạy nổi.
- **Thêm ghi nhớ:** trạng thái quay lui là "đã xét tới người thứ mấy" và "những mũ nào đã dùng". Nhưng tập mũ có 2^40 khả năng, quá lớn để làm mặt nạ bit.
- **Mấu chốt: đặt bên nhỏ vào mặt nạ.** Bài là đếm cặp ghép hoàn hảo giữa hai tập: người (≤ 10) và mũ (40). Thay vì duyệt người và nhớ tập mũ, hãy **duyệt mũ và nhớ tập người** đã có mũ: chỉ 2^10 = 1024 trạng thái.
- **Định nghĩa:** `dp[mask]` = số cách phân các mũ đã xét (đôi một khác loại) cho **đúng** tập người `mask`. Khi xét mũ `h`, có hai lựa chọn:
  - không ai đội `h`: trạng thái giữ nguyên;
  - trao `h` cho một người `p` thích nó và chưa có mũ: `mask → mask | (1 << p)`.
- Mỗi loại mũ được xét đúng một lần, nên tự động không có hai người trùng mũ. Mỗi người chỉ được thêm vào mặt nạ một lần, nên mỗi người đúng một mũ.
- **Dùng một mảng:** chuyển trạng thái chỉ đi từ mặt nạ nhỏ sang mặt nạ lớn hơn. Duyệt `mask` **từ lớn xuống nhỏ** thì giá trị vừa cộng vào không bị dùng lại trong cùng chiếc mũ, đúng như kỹ thuật cái túi 0/1.

### Kiến thức cần có trước

- Mặt nạ bit: bật bit, kiểm tra bit, duyệt mọi tập con.
- Quy hoạch động đếm số cách, phép modulo.
- Kỹ thuật cái túi 0/1 dùng một mảng và duyệt ngược.
- Nhận ra bài "ghép cặp hoàn hảo" trên đồ thị hai phía.

### Ý tưởng và sơ đồ

Vì sao duyệt mũ thay vì duyệt người:

```mermaid
flowchart TD
    Q{"Bên nào vào mặt nạ?"} -- "Tập mũ" --> A["2^40 trạng thái<br/>không khả thi"]
    Q -- "Tập người" --> B["2^10 = 1024 trạng thái<br/>duyệt 40 mũ, mỗi mũ ≤ 10 người"]
    B --> C(["Khoảng 4 · 10^5 phép tính"])
```

Lần theo ví dụ `hats = [[3,4],[4,5],[5]]` (người 0, 1, 2), mặt nạ viết theo thứ tự bit `p2 p1 p0`:

```mermaid
flowchart LR
    S["dp[000] = 1"] --> H3["Mũ 3, fan: người 0<br/>dp[001] = 1"]
    H3 --> H4["Mũ 4, fan: người 0, 1<br/>từ 000: dp[001] += 1, dp[010] += 1<br/>từ 001: dp[011] += 1"]
    H4 --> H5["Mũ 5, fan: người 1, 2<br/>chỉ quan tâm đường tới 111:<br/>từ 011 trao cho người 2"]
    H5 --> R(["dp[111] = 1"])
```

Cách đếm duy nhất: người 0 đội mũ 3, người 1 đội mũ 4, người 2 đội mũ 5.

### Các bước giải

1. Đảo dữ liệu: với mỗi loại mũ, lập danh sách những người thích nó.
2. Khởi tạo `dp` dài `2^n` toàn 0, `dp[0] = 1`.
3. Với mỗi mũ `h` từ 1 đến 40 có ít nhất một người thích: duyệt `mask` từ `2^n − 1` về 0; nếu `dp[mask] > 0`, với mỗi người `p` thích `h` mà chưa nằm trong `mask`, cộng `dp[mask]` vào `dp[mask | (1 << p)]` (modulo).
4. Trả về `dp[2^n − 1]`.

### Độ phức tạp

- **Thời gian:** O(40 · 2^n · n), khoảng 4 · 10^5 khi n = 10.
- **Bộ nhớ:** O(2^n) cho mảng `dp` cộng danh sách người thích từng mũ.

### Sau bài này bạn nên biết

- Khi một bài có hai tập kích thước rất khác nhau, **đưa tập nhỏ vào mặt nạ bit**, duyệt tập lớn tuần tự.
- Đếm cặp ghép hoàn hảo trên đồ thị hai phía nhỏ là ứng dụng kinh điển của DP bitmask.
- Duyệt ngược để dùng một mảng: mỗi "vật" (ở đây là mũ) chỉ được dùng tối đa một lần.
- Luôn lấy modulo sau mỗi phép cộng; trong C#/Java dùng kiểu `long` cho giá trị trung gian.

### Bài nâng cao gợi ý

- [526. Beautiful Arrangement](09-quay-lui.md#p0526): DP bitmask đếm hoán vị thỏa điều kiện, rất gần về cấu trúc.
- [1879. Minimum XOR Sum of Two Arrays](#p1879): ghép cặp hoàn hảo nhưng tối thiểu hóa chi phí thay vì đếm.
- [1986. Minimum Number of Work Sessions to Finish the Tasks](09-quay-lui.md#p1986): DP bitmask trên tập việc, chia thành nhóm.
- [1349. Maximum Students Taking Exam](#p1349): DP bitmask theo từng hàng của lưới.

### Bài liên quan (cùng tag)

- [1947. Maximum Compatibility Score Sum](#p1947) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Matching (Graph), Perfect Matching)
- [1349. Maximum Students Taking Exam](#p1349) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Matching (Graph))
- [1595. Minimum Cost to Connect Two Groups of Points](#p1595) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Matching (Graph))
- [1879. Minimum XOR Sum of Two Arrays](#p1879) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1444"></a>1444. Number of Ways of Cutting a Pizza

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Memoization, Matrix, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/) · [Lời giải 4 ngôn ngữ](../../hard/1444-number-of-ways-of-cutting-a-pizza/)

### Bài toán hỏi gì

Một chiếc pizza hình chữ nhật dạng lưới, có ô chứa táo và ô trống. Thực hiện `k - 1` nhát cắt thẳng theo đường biên hàng hoặc cột; cắt ngang thì đưa đi phần **trên**, cắt dọc thì đưa đi phần **trái**, phần còn lại giữ để cắt tiếp. Mọi miếng, kể cả miếng cuối, phải có ít nhất một quả táo. Đếm số cách cắt, lấy modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi dãy `k - 1` nhát cắt rồi kiểm tra từng miếng: số dãy tăng theo cấp số mũ.
- **Câu hỏi đúng:** sau mỗi nhát cắt, phần ta **còn giữ** có hình dạng gì? Vì luôn đưa đi phần trên hoặc phần trái, phần còn lại luôn là **góc dưới phải** của lưới: các hàng từ `r` trở xuống, các cột từ `c` trở sang phải. Mọi trạng thái được mô tả chỉ bằng `(r, c)` cộng với số miếng còn phải tạo.
- Đây là dấu hiệu của **DP**: số trạng thái chỉ là `k · R · C`, và các dãy cắt khác nhau dẫn về cùng trạng thái sẽ được dùng chung kết quả.
- Định nghĩa `dp[p][r][c]` = số cách chia góc `(r, c)` thành `p` miếng hợp lệ.
  - `p = 1`: góc phải có táo thì là 1 cách, không thì 0.
  - `p > 1`: thử mọi nhát cắt ngang tại `nr` (đưa đi hàng `r..nr-1`) và mọi nhát cắt dọc tại `nc` (đưa đi cột `c..nc-1`); phần đưa đi phải có táo, rồi cộng `dp[p-1]` của phần còn lại.
- Điểm nghẽn còn lại: kiểm tra "phần đưa đi có táo không" phải là O(1). Dùng **đếm hậu tố 2D** `apples[r][c]` = số táo trong góc `(r, c)`. Phần hàng `r..nr-1` có `apples[r][c] - apples[nr][c]` táo, phần cột `c..nc-1` có `apples[r][c] - apples[r][nc]` táo.

### Kiến thức cần có trước

- Tổng tiền tố 2D (ở đây là hậu tố, vì trạng thái là góc dưới phải), như trong [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304).
- DP nhiều chiều với một chiều là "số bước/số miếng còn lại", và kỹ thuật chỉ giữ hai lớp.
- Phép cộng modulo.

### Ý tưởng và sơ đồ

Mỗi trạng thái rẽ nhánh theo vị trí nhát cắt:

```mermaid
flowchart TD
    S["Góc (r, c), cần p miếng"] --> H["Cắt ngang tại nr<br/>đưa đi hàng r..nr-1"]
    S --> V["Cắt dọc tại nc<br/>đưa đi cột c..nc-1"]
    H --> HQ{"Phần đưa đi có táo?"}
    V --> VQ{"Phần đưa đi có táo?"}
    HQ -- "Có" --> HA["Cộng dp[p-1][nr][c]"]
    HQ -- "Không" --> HX["Bỏ qua"]
    VQ -- "Có" --> VA["Cộng dp[p-1][r][nc]"]
    VQ -- "Không" --> VX["Bỏ qua"]
```

Ví dụ lưới 2 × 3 toàn táo, `k = 3`. Ta liệt kê theo nhát cắt đầu tiên:

```mermaid
flowchart LR
    P["Cả pizza (0, 0), 3 miếng"] --> A["Cắt ngang tại hàng 1<br/>còn góc (1, 0): 1 × 3<br/>2 cách"]
    P --> B["Cắt dọc tại cột 1<br/>còn góc (0, 1): 2 × 2<br/>2 cách"]
    P --> C["Cắt dọc tại cột 2<br/>còn góc (0, 2): 2 × 1<br/>1 cách"]
    A --> R(["Tổng 5"])
    B --> R
    C --> R
```

Bảng `apples` có thêm một hàng và một cột 0 ở cuối, để các công thức hiệu không cần xử lý biên riêng.

### Các bước giải

1. Tính `apples[r][c]` từ dưới phải lên: `ô hiện tại + apples[r+1][c] + apples[r][c+1] - apples[r+1][c+1]`.
2. Lớp 1: `dp[r][c] = 1` nếu `apples[r][c] > 0`, ngược lại 0.
3. Với `p` từ 2 đến `k`, tính lớp mới cho mọi `(r, c)` bằng cách cộng `dp` của lớp trước qua mọi nhát cắt hợp lệ, lấy modulo.
4. Trả về giá trị tại `(0, 0)` của lớp `k`.

### Độ phức tạp

- **Thời gian:** O(k · R · C · (R + C)): mỗi trạng thái thử tối đa `R + C` nhát cắt.
- **Bộ nhớ:** O(R · C), chỉ giữ hai lớp DP và bảng đếm.

### Sau bài này bạn nên biết

- Trước khi nghĩ DP, hãy hỏi **"phần còn lại trông như thế nào?"**. Nếu nó luôn có dạng đơn giản (tiền tố, hậu tố, góc), số trạng thái sẽ nhỏ.
- Kiểm tra điều kiện trên một vùng chữ nhật trong O(1) bằng tổng tiền tố/hậu tố 2D.
- DP theo "số bước còn lại" chỉ cần lớp trước: tiết kiệm bộ nhớ dễ dàng.
- Nhớ lấy modulo ở mỗi phép cộng (JS/TS) hoặc dùng kiểu 64 bit rồi modulo (C#).

### Bài nâng cao gợi ý

- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): nền tảng tổng tiền tố 2D dùng để kiểm tra vùng.
- [1278. Palindrome Partitioning III](#p1278): chia chuỗi thành k phần, DP theo vị trí và số phần.
- [1335. Minimum Difficulty of a Job Schedule](#p1335): DP chia dãy thành d đoạn liên tiếp.
- [62. Unique Paths](#p0062): DP trên lưới đơn giản nhất, đếm đường đi theo góc.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix, Memoization)
- [773. Sliding Puzzle](14-do-thi-bfs-dfs.md#p0773) (Array, Dynamic Programming, Matrix, Memoization)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Matrix, Memoization)
- [2328. Number of Increasing Paths in a Grid](#p2328) (Array, Dynamic Programming, Matrix, Memoization)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)

---

## <a id="p1449"></a>1449. Form Largest Integer With Digits That Add up to Target

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Knapsack Problem, Complete Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/) · [Lời giải 4 ngôn ngữ](../../hard/1449-form-largest-integer-with-digits-that-add-up-to-target/)

### Bài toán hỏi gì

Mỗi chữ số `d` từ 1 đến 9 có chi phí `cost[d-1]`, dùng bao nhiêu lần cũng được. Hãy ghép ra số nguyên **lớn nhất** có tổng chi phí các chữ số đúng bằng `target`, trả về dưới dạng chuỗi, hoặc `"0"` nếu không ghép được.

### Cách nghĩ

- **Ngây thơ:** DP lưu trực tiếp chuỗi lớn nhất cho mỗi ngân sách `t`, so sánh chuỗi ở mỗi bước. Đúng, nhưng mỗi phép so sánh và nối chuỗi tốn O(độ dài), khá nặng.
- **Câu hỏi đúng:** "lớn nhất" giữa các số nguyên dương **không có chữ số 0** được quyết định thế nào? Trước hết bởi **số chữ số**: số dài hơn luôn lớn hơn. Chỉ khi cùng độ dài mới so từ chữ số đầu.
- Vậy bài toán tách làm hai phần độc lập:
  1. **Tối đa bao nhiêu chữ số?** Đây là **knapsack không giới hạn (complete knapsack)**: `best[t]` = số chữ số nhiều nhất có tổng chi phí **đúng** `t`. `best[0] = 0`, `best[t] = max(best[t - cost] + 1)`, và -1 nếu không đạt được.
  2. **Chọn chữ số nào, theo thứ tự nào?** Độ dài đã cố định là `best[target]`, nên chữ số đầu càng lớn càng tốt. Xây **tham lam từ trái sang**: thử chữ số 9 xuống 1, lấy chữ số đầu tiên mà phần ngân sách còn lại vẫn lấp được đúng số chữ số còn thiếu, tức `best[t - cost] == best[t] - 1`.
- Bảng `best` đóng vai trò "lời hứa": nó đảm bảo mỗi lựa chọn tham lam không bao giờ dẫn vào ngõ cụt.

### Kiến thức cần có trước

- Knapsack không giới hạn với điều kiện "tổng đúng bằng", như trong [322. Coin Change](#p0322).
- Kỹ thuật **truy vết (reconstruct)** lời giải từ bảng DP.
- So sánh số dưới dạng chuỗi: độ dài trước, chữ số sau.

### Ý tưởng và sơ đồ

Hai giai đoạn của lời giải:

```mermaid
flowchart TD
    A["Giai đoạn 1: knapsack<br/>best[t] = số chữ số tối đa với tổng đúng t"] --> B{"best[target] < 0?"}
    B -- "Có" --> Z(["Trả về '0'"])
    B -- "Không" --> C["Giai đoạn 2: t = target"]
    C --> D["Thử d = 9 xuống 1"]
    D --> E{"cost[d-1] <= t và<br/>best[t - cost] = best[t] - 1?"}
    E -- "Không" --> D
    E -- "Có" --> F["Ghi d, t -= cost[d-1]"]
    F --> G{"t > 0?"}
    G -- "Có" --> D
    G -- "Không" --> R(["Trả về chuỗi đã ghép"])
```

Với `cost = [4, 3, 2, 5, 6, 7, 2, 5, 5]`, `target = 9`: chữ số rẻ nhất là 3 và 7 (chi phí 2), nên `best[9] = 4` (ví dụ 2 + 2 + 2 + 3). Truy vết:

```mermaid
flowchart LR
    T9["t = 9, cần 4 chữ<br/>9 (5): best[4] = 2, không<br/>8 (5): không<br/>7 (2): best[7] = 3, chọn 7"] --> T7["t = 7, cần 3 chữ<br/>chọn 7"]
    T7 --> T5["t = 5, cần 2 chữ<br/>chọn 7"]
    T5 --> T3["t = 3, cần 1 chữ<br/>7 (2): best[1] = -1, không<br/>... 2 (3): chọn 2"]
    T3 --> R(["7772"])
```

### Các bước giải

1. Tạo `best[0..target]` toàn -1, `best[0] = 0`.
2. Với mỗi `t` từ 1 đến `target` và mỗi chi phí `c <= t` có `best[t - c] >= 0`: `best[t] = max(best[t], best[t - c] + 1)`.
3. Nếu `best[target] < 0`, trả về `"0"`.
4. Lặp khi `t > 0`: chọn chữ số `d` lớn nhất có `cost[d-1] <= t` và `best[t - cost[d-1]] == best[t] - 1`; ghi `d`, trừ chi phí.
5. Trả về chuỗi đã ghép.

### Độ phức tạp

- **Thời gian:** O(9 · target) cho bảng DP, cộng O(9 · độ dài kết quả) cho truy vết.
- **Bộ nhớ:** O(target).

### Sau bài này bạn nên biết

- "Lớn nhất" với số không có chữ số 0: **độ dài trước, thứ tự từ điển sau**. Tách bài toán theo đúng thứ tự ưu tiên đó.
- DP chỉ lưu **giá trị số** (số chữ số), rồi truy vết tham lam, thay vì lưu chuỗi trong DP.
- Mẫu "tham lam có bảo đảm": mỗi bước chọn lựa chọn tốt nhất **mà vẫn còn hoàn thành được**, kiểm tra nhờ bảng DP.
- Knapsack "đúng bằng" cần giá trị khởi tạo -1 (không đạt được), khác với knapsack "không vượt quá".

### Bài nâng cao gợi ý

- [322. Coin Change](#p0322): knapsack không giới hạn, tối thiểu số đồng xu với tổng đúng.
- [518. Coin Change II](#p0518): đếm số cách thay vì tối ưu.
- [179. Largest Number](11-tham-lam.md#p0179): một kiểu "số lớn nhất" khác, giải bằng so sánh ghép chuỗi.
- [1155. Number of Dice Rolls With Target Sum](#p1155): DP theo tổng đích với số lần chọn cố định.

### Bài liên quan (cùng tag)

- [322. Coin Change](#p0322) (Array, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [518. Coin Change II](#p0518) (Array, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [638. Shopping Offers](#p0638) (Array, Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [279. Perfect Squares](#p0279) (Complete Knapsack, Dynamic Programming, Knapsack Problem)
- [416. Partition Equal Subset Sum](#p0416) (Array, Dynamic Programming, Knapsack Problem)
- [474. Ones and Zeroes](#p0474) (Array, Dynamic Programming, Knapsack Problem)

---

## <a id="p1458"></a>1458. Max Dot Product of Two Subsequences

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Longest Common Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/max-dot-product-of-two-subsequences/) · [Lời giải 4 ngôn ngữ](../../hard/1458-max-dot-product-of-two-subsequences/)

### Bài toán hỏi gì

Chọn từ mỗi mảng số nguyên một **dãy con khác rỗng** (giữ nguyên thứ tự), hai dãy con có cùng độ dài, rồi ghép cặp theo thứ tự và cộng các tích. Tìm tổng tích (tích vô hướng) lớn nhất có thể.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi cặp dãy con cùng độ dài: số lượng tăng theo hàm mũ, không khả thi với độ dài 500.
- **Nhận dạng:** hai dãy, chọn các phần tử theo thứ tự rồi ghép cặp: đây chính là khung của bài **dãy con chung dài nhất (LCS)**. Chỉ khác ở chỗ "giá trị" của một cặp là tích `a·b` thay vì "khớp được 1 điểm".
- **Định nghĩa trạng thái:** `dp[i][j]` là tổng lớn nhất khi chỉ dùng `i` phần tử đầu của `nums1` và `j` phần tử đầu của `nums2`, **với ít nhất một cặp đã chọn**. Xét hai phần tử cuối `nums1[i−1]`, `nums2[j−1]`, chỉ có ba khả năng:
  1. Ghép chúng thành một cặp: `nums1[i−1]·nums2[j−1] + max(dp[i−1][j−1], 0)`.
  2. Bỏ `nums1[i−1]`: `dp[i−1][j]`.
  3. Bỏ `nums2[j−1]`: `dp[i][j−1]`.
- **Cái bẫy "khác rỗng":** nếu khởi tạo trạng thái rỗng bằng 0 như LCS, thì với `[-1, -1]` và `[1, 1]` đáp án sẽ sai thành 0 (chọn rỗng), trong khi đúng phải là −1. Cách sửa: trạng thái "chưa chọn cặp nào" là **âm vô cùng**, và khi ghép cặp mới thì dùng `max(dp[i−1][j−1], 0)`: nếu phần trước có lợi thì nối thêm, nếu không thì **bắt đầu lại** chỉ với cặp này. Cách này giống hệt ý tưởng của Kadane trong [53. Maximum Subarray](#p0053).
- Mỗi hàng chỉ phụ thuộc vào hàng ngay trước, nên chỉ cần giữ hai hàng.

### Kiến thức cần có trước

- Quy hoạch động trên hai dãy, đặc biệt [1143. Longest Common Subsequence](#p1143).
- Ý tưởng "nối tiếp hoặc bắt đầu lại" của [53. Maximum Subarray](#p0053).
- Kỹ thuật cuộn mảng (rolling array) để giảm bộ nhớ DP từ O(n·m) xuống O(m).

### Ý tưởng và sơ đồ

Mỗi ô của bảng phụ thuộc vào ba ô lân cận:

```mermaid
flowchart LR
    D["dp[i−1][j−1]<br/>(chéo)"] -- "ghép cặp:<br/>a·b + max(chéo, 0)" --> X["dp[i][j]"]
    U["dp[i−1][j]<br/>(trên)"] -- "bỏ nums1[i−1]" --> X
    L["dp[i][j−1]<br/>(trái)"] -- "bỏ nums2[j−1]" --> X
```

Với `nums1 = [2, 1, −2, 5]`, `nums2 = [3, 0, −6]`, lời giải tối ưu ghép hai cặp:

```mermaid
flowchart TD
    A["Cặp (2, 3)<br/>tích 6, tổng 6"] --> B["Cặp (−2, −6)<br/>tích 12, tổng 18"]
    B --> R(["Đáp án 18"])
    N["Thử thêm (5, ...)?<br/>không còn phần tử nào sau −6"] -.-> R
```

### Các bước giải

1. Tạo hàng `prev` độ dài `m + 1`, tất cả bằng âm vô cùng.
2. Với mỗi `a` trong `nums1`, tạo hàng `cur` (ô `cur[0]` là âm vô cùng). Với `j` từ 1 tới `m`: `cur[j] = max(a·nums2[j−1] + max(prev[j−1], 0), prev[j], cur[j−1])`.
3. Gán `prev = cur`.
4. Trả về `prev[m]`.

### Độ phức tạp

- **Thời gian:** O(n·m), mỗi ô tính trong O(1).
- **Bộ nhớ:** O(m) với hai hàng.

### Sau bài này bạn nên biết

- Bài toán "hai dãy, chọn theo thứ tự, ghép cặp" gần như luôn là biến thể của **LCS**: ghép, bỏ bên trái, bỏ bên phải.
- Ràng buộc **"khác rỗng"** phải được mã hóa vào trạng thái (âm vô cùng thay vì 0), nếu không sẽ sai khi mọi tích đều âm.
- Trong C#/Java, đừng dùng `int.MinValue` rồi cộng thêm: dễ tràn số. Dùng `int.MinValue / 2` hoặc chỉ cộng sau khi đã lấy `max(..., 0)`.

### Bài nâng cao gợi ý

- [1143. Longest Common Subsequence](#p1143): khung DP gốc của bài này.
- [1035. Uncrossed Lines](#p1035): LCS đội lốt bài nối đường thẳng không cắt nhau.
- [72. Edit Distance](#p0072): DP hai dãy với ba thao tác, cùng kiểu phụ thuộc ba ô.
- [97. Interleaving String](#p0097): DP hai dãy kiểm tra khả năng trộn xen kẽ, luyện thêm cách định nghĩa trạng thái.

### Bài liên quan (cùng tag)

- [1035. Uncrossed Lines](#p1035) (Array, Dynamic Programming, Longest Common Subsequence)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)

---

## <a id="p1463"></a>1463. Cherry Pickup II

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/cherry-pickup-ii/) · [Lời giải 4 ngôn ngữ](../../hard/1463-cherry-pickup-ii/)

### Bài toán hỏi gì

Có một lưới số (mỗi ô là số quả anh đào). Hai robot xuất phát ở góc trên bên trái và góc trên bên phải, mỗi bước cùng đi xuống một hàng và được lệch sang trái, sang phải hoặc giữ nguyên cột. Ô nào hai robot cùng đứng thì chỉ được tính một lần. Hỏi tổng số anh đào lớn nhất hai robot gom được khi tới hàng cuối.

### Cách nghĩ

- **Ngây thơ:** giải riêng cho từng robot (mỗi robot tham lam lấy đường tốt nhất) rồi cộng lại. Sai, vì hai đường có thể đè lên nhau và ô chung chỉ tính một lần; đường tốt nhất của robot 1 có thể "cướp" mất ô quý của robot 2.
- **Vét cạn:** mỗi robot có 3 lựa chọn mỗi hàng, tức 9^rows tổ hợp. Không khả thi.
- **Quan sát mở khóa:** hai robot luôn ở **cùng một hàng** (vì cả hai đều đi xuống đúng một hàng mỗi bước). Vậy toàn bộ "tình thế" sau hàng `r` chỉ là **cặp cột** `(a, b)`. Phần còn lại của hành trình chỉ phụ thuộc vào cặp này, không phụ thuộc đã đi đường nào để tới.
- Đây đúng là dấu hiệu của **quy hoạch động**: trạng thái nhỏ (`cols × cols`), chuyển trạng thái cục bộ (3 × 3 = 9 cặp cột ở hàng trước), và tính chất "quá khứ không quan trọng, chỉ vị trí hiện tại quan trọng".
- Thay vì nghĩ "hai robot đi hai đường", hãy nghĩ "**một hệ thống** có trạng thái `(a, b)` đi từ hàng trên xuống hàng dưới". Gộp hai tác nhân thành một trạng thái ghép là kỹ thuật then chốt của bài.

### Kiến thức cần có trước

- Quy hoạch động trên lưới, đi từ trên xuống dưới: [64. Minimum Path Sum](#p0064), [120. Triangle](#p0120).
- Bảng DP cuộn (chỉ giữ hai lớp) để tiết kiệm bộ nhớ.
- Xử lý trạng thái không tới được bằng giá trị âm vô cùng.

### Ý tưởng và sơ đồ

Gọi `dp[a][b]` là tổng lớn nhất khi robot 1 ở cột `a`, robot 2 ở cột `b` sau khi xử lý xong hàng hiện tại. Ở hàng kế tiếp:

`dp_mới[a][b] = max(dp[pa][pb] với pa ∈ {a-1, a, a+1}, pb ∈ {b-1, b, b+1}) + grid[r][a] + (grid[r][b] nếu a ≠ b)`

```mermaid
flowchart TD
    P1["dp[a-1][b-1]"] --> M{"Lấy max trong<br/>9 cặp cột hàng trước"}
    P2["dp[a][b]"] --> M
    P3["... 7 cặp còn lại"] --> M
    M --> G["Cộng grid[r][a]"]
    G --> Q{"a = b ?"}
    Q -- "Có: cùng ô" --> N1["Không cộng thêm"]
    Q -- "Không" --> N2["Cộng thêm grid[r][b]"]
    N1 --> R(["dp_mới[a][b]"])
    N2 --> R
```

Ví dụ lưới 4 × 3 `[[3,1,1],[2,5,1],[1,5,5],[2,1,1]]`, đường đi tối ưu:

```mermaid
flowchart LR
    R0["Hàng 0<br/>(a,b) = (0,2)<br/>3 + 1 = 4"] --> R1["Hàng 1<br/>(0,1)<br/>2 + 5 → 11"]
    R1 --> R2["Hàng 2<br/>(1,2)<br/>5 + 5 → 21"]
    R2 --> R3["Hàng 3<br/>(0,1) hoặc (0,2)<br/>2 + 1 → 24"]
```

Chỉ có trạng thái `(0, cols-1)` ở hàng 0 là tới được; mọi trạng thái khác bắt đầu bằng âm vô cùng để không bao giờ được chọn nhầm.

### Các bước giải

1. Tạo `dp` kích thước `cols × cols` toàn âm vô cùng; đặt `dp[0][cols-1] = grid[0][0] + grid[0][cols-1]` (nếu chỉ có một cột thì chỉ tính một lần).
2. Với mỗi hàng `r` từ 1 đến cuối: tạo `next`; với mọi cặp `(a, b)` lấy max của 9 cặp lân cận hợp lệ trong `dp`.
3. Nếu max đó vẫn là âm vô cùng thì bỏ qua; ngược lại cộng anh đào của hàng `r` (ô chung tính một lần).
4. Gán `dp = next`; kết thúc trả về giá trị lớn nhất trong `dp`.

### Độ phức tạp

- **Thời gian:** O(rows · cols² · 9), mỗi trạng thái xem 9 trạng thái trước.
- **Bộ nhớ:** O(cols²) vì chỉ giữ hai lớp.

### Sau bài này bạn nên biết

- **Gộp nhiều tác nhân thành một trạng thái:** khi các tác nhân di chuyển "đồng bộ" (cùng bước, cùng hàng), trạng thái ghép thường nhỏ hơn nhiều so với tưởng tượng.
- Khi hai tác nhân có thể chạm cùng một tài nguyên, DP trạng thái ghép xử lý việc "chỉ tính một lần" rất tự nhiên, điều mà giải riêng từng tác nhân không làm được.
- Có thể giảm một nửa trạng thái bằng nhận xét robot 1 luôn ở bên trái hoặc trùng robot 2 (`a ≤ b`), nhưng không bắt buộc.
- Cẩn thận ô xuất phát khi lưới chỉ có một cột.

### Bài nâng cao gợi ý

- [741. Cherry Pickup](#p0741): phiên bản khó hơn, đi lên rồi đi xuống; mẹo là coi như hai người cùng đi xuống, trạng thái theo số bước.
- [931. Minimum Falling Path Sum](#p0931): cùng kiểu chuyển trạng thái "rơi" xuống ba ô lân cận, nhưng chỉ một tác nhân.
- [1289. Minimum Falling Path Sum II](#p1289): DP theo hàng với ràng buộc khác cột, luyện mẹo giữ giá trị nhỏ nhất và nhì.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p1473"></a>1473. Paint House III

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/paint-house-iii/) · [Lời giải 4 ngôn ngữ](../../hard/1473-paint-house-iii/)

### Bài toán hỏi gì

Một dãy `m` ngôi nhà cần sơn bằng `n` màu; vài nhà đã có màu cố định, các nhà còn lại sơn màu `c` tốn `cost[i][c]`. Một "khu phố" là một đoạn liên tiếp lớn nhất các nhà cùng màu. Tìm chi phí nhỏ nhất để dãy nhà có **đúng** `target` khu phố, hoặc `-1` nếu không thể.

### Cách nghĩ

- **Vét cạn:** thử mọi cách tô màu, `n^m` cách. Với `m = 100`, `n = 20` thì bất khả thi.
- **Câu hỏi đúng:** khi quyết định màu nhà thứ `i`, ta cần nhớ gì về quá khứ? Chỉ hai thứ: **màu của nhà `i - 1`** (để biết có mở khu phố mới không) và **số khu phố đã có**. Còn chi tiết các nhà trước đó không ảnh hưởng tương lai.
- Vậy trạng thái DP là `(nhà i, màu c, số khu t)`:

  `dp[i][c][t] = sơn(i, c) + min(dp[i-1][c][t], min với c' ≠ c của dp[i-1][c'][t-1])`

  Cùng màu thì số khu giữ nguyên, khác màu thì tăng một. Nhà đã có màu cố định thì chỉ có một `c` hợp lệ, chi phí 0.
- Chuyển trạng thái thẳng mất O(n) cho phần "min với màu khác", tổng O(m · n² · target) ≈ 4 triệu phép, vẫn chạy được. Nhưng có mẹo kinh điển: với mỗi `t`, lưu **giá trị nhỏ nhất và nhỏ nhì** của lớp trước cùng màu đạt nhỏ nhất. "Min với màu khác `c`" là nhỏ nhất, trừ khi nhỏ nhất đến từ chính `c`, khi đó lấy nhỏ nhì. Mỗi chuyển trạng thái còn O(1).
- Các trạng thái không thể đạt (màu trái với màu cố định, số khu quá lớn) giữ giá trị vô cùng; cuối cùng nếu vẫn vô cùng thì trả về `-1`.

### Kiến thức cần có trước

- Quy hoạch động nhiều chiều và DP cuộn theo lớp.
- Ý tưởng "thêm một chiều đếm vào trạng thái", như số giao dịch trong [123. Best Time to Buy and Sell Stock III](#p0123).
- Mẹo giữ giá trị nhỏ nhất và nhỏ nhì của một lớp.

### Ý tưởng và sơ đồ

Quyết định tại mỗi nhà:

```mermaid
flowchart TD
    H["Nhà i, xét màu c"] --> F{"Nhà i đã có màu?"}
    F -- "Có, khác c" --> X(["Bỏ qua: không hợp lệ"])
    F -- "Có, đúng c" --> P0["sơn = 0"]
    F -- "Chưa" --> P1["sơn = cost[i][c]"]
    P0 --> T["Với mỗi t"]
    P1 --> T
    T --> S["Cùng màu nhà trước:<br/>dp[c][t]"]
    T --> D["Khác màu nhà trước:<br/>min các màu c' ≠ c của dp[c'][t-1]"]
    S --> M(["next[c][t] = sơn + min(hai nhánh)"])
    D --> M
```

Mẹo nhỏ nhất và nhỏ nhì cho phần "khác màu":

```mermaid
flowchart LR
    B["Lớp trước, cố định t - 1:<br/>best1, màu của best1, best2"] --> Q{"màu của best1 = c ?"}
    Q -- "Có" --> U2["Dùng best2"]
    Q -- "Không" --> U1["Dùng best1"]
```

Ví dụ 5 nhà chưa sơn, 2 màu, `target = 3`, chi phí `[[1,10],[10,1],[10,1],[1,10],[5,1]]`: tô `1, 2, 2, 1, 1` có 3 khu phố và tốn `1 + 1 + 1 + 1 + 5 = 9`, là tối ưu.

### Các bước giải

1. Khởi tạo nhà 0: `dp[c][1] = cost[0][c]` nếu chưa sơn, `0` cho đúng màu cố định, còn lại vô cùng.
2. Với mỗi nhà `i ≥ 1`: tính `best1[t]`, `best1Color[t]`, `best2[t]` trên `dp` hiện tại.
3. Với mỗi màu `c` hợp lệ và mỗi `t` từ 1 đến `target`: `next[c][t] = sơn + min(dp[c][t], khác(t - 1, c))` nếu nhánh tốt nhất hữu hạn.
4. Gán `dp = next`. Kết quả là `min` theo `c` của `dp[c][target]`, hoặc `-1` nếu vô cùng.

### Độ phức tạp

- **Thời gian:** O(m · n · target) nhờ mẹo nhỏ nhất/nhỏ nhì (O(m · n² · target) nếu không dùng).
- **Bộ nhớ:** O(n · target) vì chỉ giữ hai lớp.

### Sau bài này bạn nên biết

- Khi đề có ràng buộc "**đúng** `k` nhóm/đoạn/lần", hãy thêm `k` làm một chiều của trạng thái DP.
- Trạng thái chỉ cần chứa những gì **ảnh hưởng tới tương lai**: ở đây là màu nhà trước và số khu, không phải toàn bộ cách tô.
- Mẹo **nhỏ nhất và nhỏ nhì** biến "min trên mọi lựa chọn khác lựa chọn hiện tại" từ O(n) thành O(1).
- Dùng giá trị vô cùng an toàn (không tràn khi cộng) cho trạng thái không đạt được; trong C# dùng `int.MaxValue / 2`.

### Bài nâng cao gợi ý

- [1289. Minimum Falling Path Sum II](#p1289): dùng đúng mẹo nhỏ nhất và nhỏ nhì để chọn "khác cột hàng trước" trong O(1).
- [188. Best Time to Buy and Sell Stock IV](#p0188): thêm chiều "số giao dịch đã dùng" vào trạng thái, giống chiều số khu phố.
- [1335. Minimum Difficulty of a Job Schedule](#p1335): chia dãy thành đúng `d` đoạn với chi phí nhỏ nhất, DP theo (vị trí, số đoạn).

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1477"></a>1477. Find Two Non-overlapping Sub-arrays Each With Target Sum

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Dynamic Programming, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1477-find-two-non-overlapping-sub-arrays-each-with-target-sum/)

### Bài toán hỏi gì

Cho một mảng số nguyên **dương** và một giá trị đích. Chọn hai đoạn con liên tiếp không chồng lên nhau, mỗi đoạn có tổng đúng bằng giá trị đích, sao cho tổng độ dài hai đoạn nhỏ nhất. Không chọn được thì trả về -1.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đoạn có tổng bằng đích (O(n²) đoạn), rồi thử mọi cặp không chồng nhau. Số cặp có thể lên tới O(n²), quá chậm với `n` đến 10⁵.
- **Bước 1, tìm các đoạn nhanh:** vì mọi số đều **dương**, nới đoạn sang phải làm tổng tăng, thu đoạn từ trái làm tổng giảm. Đây đúng là điều kiện để dùng **cửa sổ trượt**: với mỗi đầu phải `right`, có nhiều nhất một đầu trái `left` cho tổng bằng đích, và `left` chỉ tiến lên.
- **Bước 2, ghép cặp thông minh:** hai đoạn không chồng nhau thì một đoạn nằm **hoàn toàn bên trái** đoạn kia. Khi đứng ở đoạn `[left, right]` (đoạn bên phải), ta chỉ cần biết: *đoạn hợp lệ ngắn nhất kết thúc trước `left` dài bao nhiêu?*
- Câu hỏi "tốt nhất trong phần tiền tố" gợi ý một mảng **tốt-nhất-đến-giờ**: `best[i]` = độ dài nhỏ nhất của đoạn hợp lệ kết thúc tại hoặc trước `i`. Mảng này được cập nhật ngay trong lượt cửa sổ trượt, và tra cứu `best[left - 1]` là O(1).
- Kết hợp lại: một lượt duyệt vừa tìm đoạn vừa ghép cặp. Đây là mẫu **"chia tại một điểm, tốt nhất bên trái + hiện tại"** rất hay gặp trong các bài hai đoạn không giao nhau.

### Kiến thức cần có trước

- Cửa sổ trượt trên mảng số dương, như trong [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209).
- Mảng "giá trị tốt nhất của tiền tố" (prefix min/max), một dạng quy hoạch động đơn giản.

### Ý tưởng và sơ đồ

Với `arr = [3, 2, 2, 4, 3]`, `target = 3`. Các đoạn hợp lệ là `[0, 0]` và `[4, 4]`:

```mermaid
flowchart LR
    A["right=0: tổng 3 = đích<br/>đoạn [0,0], dài 1<br/>left=0: không có bên trái<br/>best[0]=1"] --> B["right=1..3<br/>tổng vượt đích, thu left<br/>không có đoạn mới<br/>best giữ = 1"]
    B --> C["right=4: đoạn [4,4], dài 1<br/>best[3] = 1<br/>ứng viên: 1 + 1 = 2"]
    C --> R(["Đáp án 2"])
```

Luồng xử lý tại mỗi vị trí `right`:

```mermaid
flowchart TD
    S["Thêm arr[right] vào tổng"] --> W{"tổng > đích?"}
    W -- "Có" --> SH["Bỏ arr[left], left++"] --> W
    W -- "Không" --> E{"tổng = đích?"}
    E -- "Không" --> B["best[right] = best[right-1]"]
    E -- "Có" --> C["cur = right - left + 1"]
    C --> P{"left > 0 và<br/>best[left-1] hữu hạn?"}
    P -- "Có" --> U["ans = min(ans, cur + best[left-1])"] --> B2["best[right] = min(best[right-1], cur)"]
    P -- "Không" --> B2
```

### Các bước giải

1. Khởi tạo `left = 0`, `total = 0`, `ans = ∞`, mảng `best` toàn `∞`.
2. Với mỗi `right`: cộng `arr[right]` vào `total`; trong khi `total > target`, trừ `arr[left]` và tăng `left`.
3. Nếu `total == target`: `cur = right - left + 1`; nếu `left > 0` và `best[left - 1]` hữu hạn, cập nhật `ans` với `cur + best[left - 1]`.
4. Gán `best[right] = min(best[right - 1], cur)` (`cur = ∞` nếu không có đoạn kết thúc ở đây).
5. Trả về `ans`, hoặc -1 nếu vẫn là `∞`.

### Độ phức tạp

- **Thời gian:** O(n), hai con trỏ đều chỉ tiến về phía trước.
- **Bộ nhớ:** O(n) cho mảng `best`.

### Sau bài này bạn nên biết

- Cửa sổ trượt cho "tổng bằng đích" chỉ đúng khi mọi phần tử **dương**. Có số âm hoặc số 0 thì cần tổng tiền tố kết hợp bảng băm.
- Mẫu **"hai đoạn không giao nhau"**: duyệt điểm chia, kết hợp *tốt nhất bên trái* (mảng tiền tố) với *đoạn hiện tại*. Có thể làm đối xứng với mảng hậu tố.
- Tra `best[left - 1]`, không phải `best[right - 1]`: đoạn bên trái phải kết thúc **trước** `left` để không chồng lên đoạn hiện tại. Đây là chỗ dễ sai nhất.
- Dùng giá trị "vô cùng" cẩn thận: trong C# chọn `int.MaxValue / 2` để phép cộng không tràn.

### Bài nâng cao gợi ý

- [1031. Maximum Sum of Two Non-Overlapping Subarrays](03-cua-so-truot.md#p1031): cùng mẫu tốt-nhất-bên-trái, nhưng độ dài cố định và tối đa hóa tổng.
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](03-cua-so-truot.md#p0689): mở rộng lên ba đoạn với mảng tốt nhất bên trái và bên phải.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): khi mảng có số âm, phải chuyển sang tổng tiền tố và bảng băm.

### Bài liên quan (cùng tag)

- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718) (Array, Binary Search, Dynamic Programming, Sliding Window)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Hash Table)
- [1027. Longest Arithmetic Subsequence](#p1027) (Array, Binary Search, Dynamic Programming, Hash Table)
- [1658. Minimum Operations to Reduce X to Zero](03-cua-so-truot.md#p1658) (Array, Binary Search, Hash Table, Sliding Window)
- [2008. Maximum Earnings From Taxi](#p2008) (Array, Binary Search, Dynamic Programming, Hash Table)
- [2009. Minimum Number of Operations to Make Array Continuous](03-cua-so-truot.md#p2009) (Array, Binary Search, Hash Table, Sliding Window)

---

## <a id="p1478"></a>1478. Allocate Mailboxes

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/allocate-mailboxes/) · [Lời giải 4 ngôn ngữ](../../hard/1478-allocate-mailboxes/)

### Bài toán hỏi gì

Các ngôi nhà nằm ở những vị trí khác nhau trên một đường thẳng. Cần đặt `k` hộp thư ở bất kỳ đâu trên đường thẳng sao cho tổng khoảng cách từ mỗi nhà tới hộp thư gần nó nhất là nhỏ nhất. Trả về tổng nhỏ nhất đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt `k` hộp thư. Vị trí là số thực, không liệt kê được; kể cả giới hạn vào vị trí các nhà thì số tổ hợp vẫn bùng nổ.
- **Quan sát 1, cấu trúc của lời giải:** sắp xếp các nhà. Mỗi nhà đi tới hộp thư gần nhất, nên các nhà dùng chung một hộp thư luôn tạo thành một **đoạn liên tiếp** (một nhà không thể "nhảy qua" hộp thư gần hơn để tới hộp xa hơn). Vậy bài toán trở thành: **chia dãy đã sắp xếp thành `k` đoạn liên tiếp**, mỗi đoạn một hộp thư.
- **Quan sát 2, chi phí của một đoạn:** với một nhóm điểm trên đường thẳng, vị trí làm tổng khoảng cách nhỏ nhất là **trung vị**. Lý do: dịch hộp thư một chút về phía có nhiều điểm hơn luôn làm tổng giảm, nên điểm tối ưu cân bằng số điểm hai bên.
- **Quan sát 3, tính chi phí nhanh:** gọi `cost[i][j]` là chi phí cho nhóm `h[i..j]`. Cặp ngoài cùng `h[i]` và `h[j]` đóng góp đúng `h[j] - h[i]` bất kể hộp thư đặt ở đâu giữa chúng, và trung vị của `h[i+1..j-1]` cũng là trung vị của `h[i..j]`. Do đó `cost[i][j] = cost[i+1][j-1] + h[j] - h[i]`: bóc dần từng cặp từ ngoài vào.
- **Ghép lại bằng quy hoạch động phân đoạn:** `dp[m][i]` = chi phí nhỏ nhất cho `i` nhà đầu tiên với `m` hộp thư. Thử mọi điểm bắt đầu `s` của đoạn cuối: `dp[m][i] = min(dp[m-1][s] + cost[s][i-1])`.

### Kiến thức cần có trước

- Tính chất trung vị tối thiểu hóa tổng khoảng cách tuyệt đối.
- Quy hoạch động chia dãy thành các đoạn (partition DP).
- Quy hoạch động theo độ dài đoạn, như trong [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005).

### Ý tưởng và sơ đồ

Với nhà ở `[1, 4, 8, 10, 20]`, `k = 3`. Cách chia tối ưu là `{1, 4} | {8, 10} | {20}`, tổng 5:

```mermaid
flowchart LR
    H["Nhà đã sắp xếp:<br/>1, 4, 8, 10, 20"] --> G1["Nhóm 1: 1, 4<br/>hộp thư tại 1..4<br/>chi phí 3"]
    H --> G2["Nhóm 2: 8, 10<br/>hộp thư tại 8..10<br/>chi phí 2"]
    H --> G3["Nhóm 3: 20<br/>hộp thư tại 20<br/>chi phí 0"]
    G1 --> T(["Tổng 3 + 2 + 0 = 5"])
    G2 --> T
    G3 --> T
```

Một cách chia trông cũng hợp lý như `{1, 4, 8} | {10} | {20}` lại tốn 7 (hộp thư tại 4: 3 + 0 + 4). Quy hoạch động thử hết các điểm cắt nên không bỏ sót cách tốt nhất.

Cách tính `cost` bằng cách bóc cặp ngoài cùng:

```mermaid
flowchart TD
    C15["cost[0][4] cho 1,4,8,10,20"] -- "+ (20 - 1) = 19" --> C24["cost[1][3] cho 4,8,10"]
    C24 -- "+ (10 - 4) = 6" --> C33["cost[2][2] cho 8 = 0"]
    C33 --> T(["cost[0][4] = 0 + 6 + 19 = 25"])
```

Phụ thuộc trạng thái của quy hoạch động:

```mermaid
flowchart LR
    P["dp[m-1][s]<br/>s nhà đầu, m-1 hộp"] -- "+ cost[s][i-1]" --> Q["dp[m][i]<br/>i nhà đầu, m hộp"]
```

### Các bước giải

1. Sắp xếp các nhà thành `h`.
2. Tính `cost[i][j]` theo độ dài tăng dần: `cost[i][i] = 0`, `cost[i][j] = cost[i+1][j-1] + h[j] - h[i]`.
3. Khởi tạo `dp[0][0] = 0`, các ô khác là `∞`.
4. Với `m` từ 1 đến `k`, `i` từ 1 đến `n`, thử `s` từ `m - 1` đến `i - 1`: `dp[m][i] = min(dp[m][i], dp[m-1][s] + cost[s][i-1])`.
5. Trả về `dp[k][n]`.

### Độ phức tạp

- **Thời gian:** O(n²) cho bảng `cost` và O(k·n²) cho quy hoạch động; với `n ≤ 100` là rất nhanh.
- **Bộ nhớ:** O(n²) cho `cost` và O(k·n) cho `dp`.

### Sau bài này bạn nên biết

- **Trung vị** tối thiểu hóa tổng khoảng cách tuyệt đối; **trung bình** tối thiểu hóa tổng bình phương khoảng cách. Đừng nhầm hai điều này.
- Khi đối tượng nằm trên đường thẳng và mỗi phần tử chọn "thứ gần nhất", sau khi sắp xếp các nhóm luôn **liên tiếp**. Điều đó biến bài toán gán nhóm thành bài **chia đoạn**.
- Mẫu quy hoạch động chia đoạn: `dp[số nhóm][tiền tố] = min(dp[số nhóm - 1][điểm cắt] + chi phí đoạn cuối)`.
- Tiền tính chi phí đoạn bằng hệ thức truy hồi (bóc từ ngoài vào) giúp tránh vòng lặp thứ tư.
- Không cần hộp thư đặt đúng tại nhà; nhưng trung vị luôn có thể chọn trùng một nhà, nên đáp án là số nguyên.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): bài cơ bản về trung vị, chính là `cost` cho một nhóm duy nhất.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): chia mảng thành `k` đoạn liên tiếp, cùng khung quy hoạch động (hoặc tìm kiếm nhị phân).
- [1335. Minimum Difficulty of a Job Schedule](#p1335): chia dãy công việc thành `d` ngày, chi phí mỗi đoạn là phần tử lớn nhất.

### Bài liên quan (cùng tag)

- [368. Largest Divisible Subset](#p0368) (Array, Dynamic Programming, Math, Sorting)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Dynamic Programming, Math, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Math, Sorting)
- [313. Super Ugly Number](17-sap-xep-heap-chia-de-tri.md#p0313) (Array, Dynamic Programming, Math)
- [354. Russian Doll Envelopes](#p0354) (Array, Dynamic Programming, Sorting)
- [396. Rotate Function](05-toan-va-bit.md#p0396) (Array, Dynamic Programming, Math)

---

## <a id="p1494"></a>1494. Parallel Courses II

**Độ khó:** Khó · **Tag:** Dynamic Programming, Bit Manipulation, Graph Theory, Bitmask, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/parallel-courses-ii/) · [Lời giải 4 ngôn ngữ](../../hard/1494-parallel-courses-ii/)

### Bài toán hỏi gì

Có `n` môn học (tối đa 15) với các quan hệ tiên quyết tạo thành một DAG. Mỗi học kỳ học được tối đa `k` môn, và chỉ học được môn đã hoàn thành mọi môn tiên quyết ở các kỳ **trước**. Tìm số học kỳ ít nhất để học hết.

### Cách nghĩ

- **Cám dỗ tham lam:** mỗi kỳ chọn `k` môn "quan trọng nhất" trong số môn đã sẵn sàng (sâu nhất trong DAG, nhiều môn phụ thuộc nhất...). Nghe hợp lý nhưng **có phản ví dụ**: lựa chọn kỳ này quyết định môn nào mở ra kỳ sau, và không tiêu chí cục bộ nào nắm được toàn bộ ảnh hưởng đó. Đây là bài toán lập lịch NP-khó trong trường hợp tổng quát.
- **Giới hạn là gợi ý:** `n ≤ 15` gần như "hét lên" **quy hoạch động trên bitmask**. Trạng thái là tập môn đã học xong, mã hóa thành số 15 bit, tổng cộng 2¹⁵ = 32768 trạng thái.
- **Chuyển trạng thái:** từ tập `mask`, các môn sẵn sàng là những môn chưa học mà mặt nạ tiên quyết nằm gọn trong `mask`: `(prereq[i] & mask) == prereq[i]`. Gọi tập này là `avail`.
  - Nếu `|avail| ≤ k`: học **hết** là không bao giờ tệ hơn (học thêm môn không làm mất lựa chọn nào về sau).
  - Nếu `|avail| > k`: phải chọn **đúng `k`** môn (học ít hơn `k` trong khi còn môn sẵn sàng thì không bao giờ có lợi). Duyệt mọi tập con của `avail` có đúng `k` bit bằng mẹo `sub = (sub - 1) & avail`.
- **Thứ tự duyệt:** mọi chuyển trạng thái đều **thêm** bit, nên `mask | sub > mask`. Duyệt `mask` tăng dần theo giá trị số đảm bảo khi xét một trạng thái thì mọi trạng thái đi trước nó đã được tính xong.

### Kiến thức cần có trước

- Phép toán bit: `&`, `|`, `<<`, đếm số bit 1 (popcount).
- Quy hoạch động trên tập con (bitmask DP).
- Mẹo duyệt mọi tập con của một mặt nạ: `for (sub = m; sub > 0; sub = (sub - 1) & m)`.
- Đồ thị có hướng không chu trình và quan hệ tiên quyết ([207. Course Schedule](14-do-thi-bfs-dfs.md#p0207)).

### Ý tưởng và sơ đồ

Ví dụ: 4 môn, quan hệ 2 → 1, 3 → 1, 1 → 4, `k = 2` (đánh số lại 0..3 khi cài đặt).

```mermaid
flowchart LR
    M0["Đã học {}<br/>sẵn sàng {2, 3}"] -- "kỳ 1: học 2, 3" --> M1["Đã học {2, 3}<br/>sẵn sàng {1}"]
    M1 -- "kỳ 2: học 1" --> M2["Đã học {1, 2, 3}<br/>sẵn sàng {4}"]
    M2 -- "kỳ 3: học 4" --> M3(["Xong: 3 kỳ"])
```

Quyết định tại mỗi trạng thái:

```mermaid
flowchart TD
    S["dp[mask] đã biết"] --> A["avail = môn chưa học<br/>có đủ tiên quyết trong mask"]
    A --> Q{"popcount(avail) <= k?"}
    Q -- "Có" --> ALL["dp[mask | avail] = min(..., dp[mask] + 1)"]
    Q -- "Không" --> SUB["Duyệt sub là tập con của avail"]
    SUB --> C{"popcount(sub) == k?"}
    C -- "Có" --> REL["dp[mask | sub] = min(..., dp[mask] + 1)"]
    C -- "Không" --> NXT["sub = (sub - 1) & avail"]
    REL --> NXT --> SUB
```

Vì sao tham lam thất bại: khi có nhiều hơn `k` môn sẵn sàng, chọn môn có nhiều môn phụ thuộc nhất có thể mở ra các môn mà kỳ sau lại không lấp đầy được `k` chỗ, trong khi một lựa chọn khác giữ cho mọi kỳ sau đều đầy. DP thử mọi lựa chọn `k` môn nên không bị lừa.

### Các bước giải

1. Đánh số môn từ 0; với mỗi quan hệ `a → b`, bật bit `a` trong `prereq[b]`.
2. Tạo `dp` kích thước `2^n`, gán vô cùng, `dp[0] = 0`.
3. Duyệt `mask` từ 0 tới `2^n - 1`; bỏ qua nếu `dp[mask]` là vô cùng.
4. Tính `avail`. Nếu `popcount(avail) ≤ k`, cập nhật `dp[mask | avail]`; ngược lại duyệt các tập con `sub` của `avail` có đúng `k` bit và cập nhật `dp[mask | sub]`.
5. Trả về `dp[2^n - 1]`.

### Độ phức tạp

- **Thời gian:** O(3ⁿ) trường hợp xấu nhất: tổng số cặp (mask, tập con của phần bù) là 3ⁿ, khoảng 14 triệu với `n = 15`; cộng O(n·2ⁿ) để tính `avail`.
- **Bộ nhớ:** O(2ⁿ) cho bảng `dp`.

### Sau bài này bạn nên biết

- Khi thấy `n ≤ 15..20` cùng một bài tối ưu tổ hợp, hãy nghĩ ngay tới **DP trên bitmask**.
- Mẹo `(sub - 1) & m` duyệt mọi tập con, và tổng chi phí duyệt tập con trên mọi mặt nạ là **3ⁿ** chứ không phải 4ⁿ.
- **Cắt tỉa bằng lập luận trội:** "học hết nếu đủ chỗ", "chọn đúng k nếu dư" giúp giảm mạnh số chuyển trạng thái.
- Cảnh giác với lời giải tham lam "trông đúng" cho bài lập lịch có ràng buộc dung lượng; hãy tự tìm phản ví dụ trước khi tin.
- Trong JavaScript, tự tính bảng popcount trước để tránh đếm bit lặp lại.

### Bài nâng cao gợi ý

- [2050. Parallel Courses III](14-do-thi-bfs-dfs.md#p2050): không giới hạn số môn mỗi kỳ nhưng có thời lượng, giải bằng sắp xếp tô pô và DP trên DAG.
- [1723. Find Minimum Time to Finish All Jobs](09-quay-lui.md#p1723): DP trên bitmask kết hợp duyệt tập con.
- [847. Shortest Path Visiting All Nodes](14-do-thi-bfs-dfs.md#p0847): BFS trên trạng thái (đỉnh, bitmask đã thăm).
- [210. Course Schedule II](14-do-thi-bfs-dfs.md#p0210): sắp xếp tô pô cơ bản trên quan hệ tiên quyết.

### Bài liên quan (cùng tag)

- [847. Shortest Path Visiting All Nodes](14-do-thi-bfs-dfs.md#p0847) (Bit Manipulation, Bitmask, Dynamic Programming, Graph Theory)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Directed Acyclic Graph, Dynamic Programming, Graph Theory)
- [464. Can I Win](#p0464) (Bit Manipulation, Bitmask, Dynamic Programming)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](#p0638) (Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1510"></a>1510. Stone Game IV

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming, Minimax, Game Theory, Nim Game, Sprague–Grundy Theorem, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/stone-game-iv/) · [Lời giải 4 ngôn ngữ](../../hard/1510-stone-game-iv/)

### Bài toán hỏi gì

Có một đống `n` viên sỏi. Hai người lần lượt bốc đi một số viên là **số chính phương dương** (1, 4, 9, ...); ai đến lượt mà không bốc được thì thua. Alice đi trước, cả hai chơi tối ưu. Hỏi Alice có thắng không.

### Cách nghĩ

- **Ngây thơ:** thử mọi ván chơi bằng đệ quy minimax không ghi nhớ. Cây trò chơi phình theo hàm mũ.
- **Quan sát 1: trạng thái chỉ là số sỏi còn lại.** Luật chơi như nhau cho cả hai người (trò chơi **công bằng**), nên "ai đang đi" không quan trọng; chỉ cần biết: *người sắp đi với `k` viên sỏi thắng hay thua?* Có đúng `n + 1` trạng thái.
- **Quan sát 2: định nghĩa thắng/thua.**
  - `k = 0`: không đi được, **thua**.
  - Trạng thái `k` là **thắng** nếu tồn tại một nước đi `j²` đưa đối thủ vào trạng thái **thua** `k − j²`.
  - Trạng thái `k` là **thua** nếu mọi nước đi đều đưa đối thủ vào trạng thái thắng.
- Mỗi trạng thái chỉ phụ thuộc trạng thái nhỏ hơn, nên điền bảng **từ dưới lên** (quy hoạch động). Mỗi `k` thử tối đa `√k` nước đi, và có thể dừng ngay khi tìm được một nước thắng.
- **Không có công thức đóng đơn giản:** khác với Nim một đống bốc 1..3 viên (thua khi `n` chia hết cho 4), tập nước đi là số chính phương không cho mẫu tuần hoàn, nên DP là cách tự nhiên.

### Kiến thức cần có trước

- Quy hoạch động một chiều, điền bảng từ trạng thái nhỏ lên.
- Khái niệm vị trí thắng/thua trong trò chơi tổ hợp (xem [292. Nim Game](05-toan-va-bit.md#p0292)).
- Minimax và ghi nhớ (memoization), xem [464. Can I Win](#p0464).

### Ý tưởng và sơ đồ

Bảng `win[k]` cho `k = 0..7`:

```mermaid
flowchart LR
    W0["k=0<br/>THUA"] --> W1["k=1<br/>bốc 1 → 0 thua<br/>THẮNG"]
    W1 --> W2["k=2<br/>chỉ bốc 1 → 1 thắng<br/>THUA"]
    W2 --> W3["k=3<br/>bốc 1 → 2 thua<br/>THẮNG"]
    W3 --> W4["k=4<br/>bốc 4 → 0 thua<br/>THẮNG"]
    W4 --> W5["k=5<br/>→ 4 thắng, → 1 thắng<br/>THUA"]
    W5 --> W6["k=6<br/>bốc 1 → 5 thua<br/>THẮNG"]
    W6 --> W7["k=7<br/>→ 6, → 3 đều thắng<br/>THUA"]
```

Quy tắc quyết định cho một trạng thái:

```mermaid
flowchart TD
    S["Trạng thái k"] --> L["Thử j = 1, 2, ... với j² ≤ k"]
    L --> Q{"win[k − j²] là THUA?"}
    Q -- "Có" --> WIN(["win[k] = THẮNG, dừng"])
    Q -- "Không" --> N{"Còn j nào?"}
    N -- "Còn" --> L
    N -- "Hết" --> LOSE(["win[k] = THUA"])
```

### Các bước giải

1. Tạo mảng `win` dài `n + 1`, `win[0] = false`.
2. Với `k` từ 1 đến `n`: duyệt `j` với `j² ≤ k`; nếu `win[k − j²]` là `false` thì đặt `win[k] = true` và dừng.
3. Trả về `win[n]`.

### Độ phức tạp

- **Thời gian:** O(n√n), mỗi trạng thái thử tối đa `√k` nước đi.
- **Bộ nhớ:** O(n) cho bảng.

### Sau bài này bạn nên biết

- Trò chơi hai người công bằng: **thắng ⇔ tồn tại nước đi tới trạng thái thua của đối thủ**. Đây là định nghĩa cốt lõi của mọi bài game theory dạng này.
- Khi trạng thái nhỏ và luật đơn giản, **DP từ dưới lên** tránh được đệ quy sâu (với `n = 10^5`, đệ quy dễ tràn stack).
- Thử tìm quy luật (in bảng thắng/thua cho `n` nhỏ) trước khi viết DP; đôi khi có công thức đóng như [292. Nim Game](05-toan-va-bit.md#p0292).
- Mở rộng: khi có nhiều đống độc lập, cần **định lý Sprague–Grundy** (giá trị Grundy và phép XOR) thay vì chỉ thắng/thua.

### Bài nâng cao gợi ý

- [292. Nim Game](05-toan-va-bit.md#p0292): phiên bản có công thức đóng; tốt để so sánh với bài này.
- [877. Stone Game](#p0877): hai đầu dãy, DP theo đoạn và chênh lệch điểm.
- [1406. Stone Game III](#p1406): DP trên hậu tố với hiệu số điểm thay vì thắng/thua.
- [464. Can I Win](#p0464): trạng thái là tập số đã dùng, cần bitmask và ghi nhớ.

### Bài liên quan (cùng tag)

- [486. Predict the Winner](#p0486) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [877. Stone Game](#p0877) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [913. Cat and Mouse](#p0913) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1140. Stone Game II](#p1140) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1406. Stone Game III](#p1406) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1690. Stone Game VII](#p1690) (Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)

---

## <a id="p1542"></a>1542. Find Longest Awesome Substring

**Độ khó:** Khó · **Tag:** Hash Table, String, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-longest-awesome-substring/) · [Lời giải 4 ngôn ngữ](../../hard/1542-find-longest-awesome-substring/)

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm chữ số, tìm độ dài của chuỗi con dài nhất mà nếu sắp xếp lại các ký tự của nó thì có thể tạo thành một xâu đối xứng (palindrome).

### Cách nghĩ

- **Ngây thơ:** xét mọi chuỗi con O(n²), đếm số lần xuất hiện của từng chữ số và kiểm tra. Ngay cả khi đếm tăng dần, O(n²) vẫn quá chậm với n khoảng 10⁵.
- **Điều kiện "sắp lại thành palindrome"** chỉ phụ thuộc vào **tính chẵn lẻ** của số lần xuất hiện: được khi có **nhiều nhất một** chữ số xuất hiện lẻ lần. Số lần thật sự (3 hay 5) không quan trọng.
- Chẵn lẻ của 10 chữ số gói gọn trong **10 bit**: bit `d` bật khi chữ số `d` xuất hiện lẻ lần. Gọi `P[i]` là mặt nạ của tiền tố độ dài `i`.
- Câu hỏi mở khoá: mặt nạ của chuỗi con `s[j..i)` là gì? Vì chẵn lẻ cộng theo XOR, nó bằng `P[i] XOR P[j]`. Vậy chuỗi con "đẹp" khi `P[i] XOR P[j]` bằng 0 hoặc chỉ có đúng một bit.
- Đến đây bài toán giống hệt mẫu "tổng tiền tố + bảng băm" của [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): với mỗi `i`, ta muốn `j` **nhỏ nhất** sao cho `P[j]` bằng `P[i]` hoặc lệch đúng một bit. Chỉ có 1024 mặt nạ, nên một mảng lưu "lần đầu gặp mặt nạ này" thay cho bảng băm, và mỗi vị trí chỉ cần 11 lần tra.

### Kiến thức cần có trước

- Phép XOR và mặt nạ bit: bật/tắt bit bằng `mask ^ (1 << d)`.
- Tổng tiền tố và kỹ thuật "ghi nhớ chỉ số đầu tiên" để tìm đoạn dài nhất, như [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525).
- Điều kiện một đa tập hợp ký tự xếp được thành palindrome, xem [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409).

### Ý tưởng và sơ đồ

Hai trường hợp được chấp nhận cho đoạn `(j, i]`:

```mermaid
flowchart TD
    A["Đã có mặt nạ P[i]"] --> B{"P[i] đã xuất hiện ở vị trí j?"}
    B -- "Có" --> C["Mọi chữ số chẵn lần<br/>ứng viên i - first[P[i]]"]
    B -- "Không" --> D["Ghi first[P[i]] = i"]
    A --> E["Thử lật từng bit d = 0..9"]
    E --> F{"first[P[i] ^ (1 << d)] có chưa?"}
    F -- "Có" --> G["Đúng một chữ số lẻ lần<br/>ứng viên i - first[...]"]
    F -- "Không" --> H["Bỏ qua"]
```

Lần theo `s = "3242415"` (chỉ in các bit 1..5 để gọn, thứ tự bit 5 4 3 2 1):

```mermaid
flowchart LR
    P0["i=0<br/>00000"] --> P1["'3' → i=1<br/>00100"]
    P1 --> P2["'2' → i=2<br/>00110"]
    P2 --> P3["'4' → i=3<br/>01110"]
    P3 --> P4["'2' → i=4<br/>01100"]
    P4 --> P5["'4' → i=5<br/>00100<br/>trùng i=1: dài 4"]
    P5 --> P6["'1' → i=6<br/>00101<br/>lệch 1 bit với i=1: dài 5"]
    P6 --> P7["'5' → i=7<br/>10101"]
```

Đoạn nằm giữa tiền tố `i=1` và `i=6` là `"24241"`, có đúng một chữ số lẻ lần (`1`), xếp lại được thành `"24142"`: đáp án 5.

Điểm tinh tế: ta chỉ ghi `first[mask]` ở **lần đầu** gặp, vì muốn đầu trái càng xa càng tốt. Và `first[0] = 0` đại diện cho tiền tố rỗng, để chuỗi con bắt đầu từ đầu chuỗi cũng được xét.

### Các bước giải

1. Tạo mảng `first` 1024 phần tử bằng -1, đặt `first[0] = 0`.
2. Duyệt chuỗi, cập nhật `mask ^= 1 << digit` sau mỗi ký tự (vị trí `i` tính từ 1).
3. Nếu `first[mask]` đã có, cập nhật đáp án với `i - first[mask]`; nếu chưa, ghi `first[mask] = i`.
4. Với mỗi `d` từ 0 đến 9, nếu `first[mask ^ (1 << d)]` đã có, cập nhật đáp án.
5. Trả về đáp án lớn nhất.

### Độ phức tạp

- **Thời gian:** O(10·n), mỗi vị trí tra 11 mặt nạ.
- **Bộ nhớ:** O(2¹⁰) = hằng số cho mảng `first`.

### Sau bài này bạn nên biết

- Khi điều kiện chỉ phụ thuộc vào **chẵn lẻ** của các tần suất, hãy nén thành mặt nạ bit và dùng XOR tiền tố.
- "Bằng nhau hoặc lệch một bit" = tra chính mặt nạ và các mặt nạ hàng xóm Hamming, số lượng nhỏ cố định.
- Muốn đoạn **dài nhất** thì lưu chỉ số **đầu tiên**; muốn **đếm** số đoạn thì lưu **số lần** xuất hiện.
- Không gian mặt nạ nhỏ (2¹⁰) cho phép thay bảng băm bằng mảng, nhanh hơn và gọn hơn.

### Bài nâng cao gợi ý

- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): cùng mẫu mặt nạ chẵn lẻ, nhưng chỉ chấp nhận mặt nạ bằng nhau.
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915): đếm (thay vì tìm dài nhất) các chuỗi con có nhiều nhất một ký tự lẻ lần.
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525): nền tảng "lần đầu gặp giá trị tiền tố" để tìm đoạn dài nhất.

### Bài liên quan (cùng tag)

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Table, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Bit Manipulation, Hash Table, String)
- [691. Stickers to Spell Word](#p0691) (Bit Manipulation, Hash Table, String)
- [756. Pyramid Transition Matrix](09-quay-lui.md#p0756) (Bit Manipulation, Hash Table, String)
- [1016. Binary String With Substrings Representing 1 To N](04-xu-ly-chuoi.md#p1016) (Bit Manipulation, Hash Table, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Bit Manipulation, Hash Table, String)

---

## <a id="p1547"></a>1547. Minimum Cost to Cut a Stick

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/) · [Lời giải 4 ngôn ngữ](../../hard/1547-minimum-cost-to-cut-a-stick/)

### Bài toán hỏi gì

Có một thanh gỗ dài `n` và danh sách các vị trí phải cắt. Mỗi nhát cắt tốn chi phí bằng độ dài của mảnh đang bị cắt lúc đó. Hãy chọn thứ tự cắt để tổng chi phí nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị thứ tự cắt, `m!` khả năng. Không khả thi khi có hàng chục nhát cắt.
- **Thử tham lam?** Cắt ở giữa trước, hay cắt gần đầu trước? Không có quy tắc đơn giản nào luôn đúng, nên cần DP.
- **Câu hỏi mở khoá:** thay vì nghĩ "nhát cắt *đầu tiên* của cả quá trình", hãy nhìn một **mảnh** bất kỳ giữa hai điểm `pts[i]` và `pts[j]`. Nhát cắt đầu tiên rơi vào mảnh này (gọi là `k`) tốn đúng `pts[j] - pts[i]`, bất kể là `k` nào. Sau nhát đó, hai mảnh con `[i, k]` và `[k, j]` **độc lập** với nhau.
- Đó chính là cấu trúc của **DP khoảng** (giống nhân chuỗi ma trận): `dp[i][j] = pts[j] - pts[i] + min(dp[i][k] + dp[k][j])`. Khoảng ngắn được tính trước, khoảng dài dùng lại.
- **Mẹo quan trọng:** đánh chỉ số theo **các điểm cắt đã sắp xếp** (thêm hai đầu `0` và `n`), không theo độ dài thanh. `n` có thể tới 10⁶ nhưng số điểm cắt chỉ khoảng 100, nên bảng chỉ cỡ 100 × 100.

### Kiến thức cần có trước

- Quy hoạch động và cách chọn thứ tự tính (theo độ dài khoảng tăng dần).
- Sắp xếp mảng.
- Đã quen DP trên đoạn con như [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) hoặc [132. Palindrome Partitioning II](#p0132) sẽ dễ tiếp cận hơn.

### Ý tưởng và sơ đồ

Với `n = 7`, `cuts = [1, 3, 4, 5]`, các điểm là `pts = [0, 1, 3, 4, 5, 7]`. Một cách cắt tối ưu (tổng 16):

```mermaid
flowchart TD
    A["Mảnh [0, 7]<br/>cắt tại 3, tốn 7"] --> B["Mảnh [0, 3]<br/>cắt tại 1, tốn 3"]
    A --> C["Mảnh [3, 7]<br/>cắt tại 5, tốn 4"]
    B --> B1["[0, 1] xong"]
    B --> B2["[1, 3] xong"]
    C --> C1["Mảnh [3, 5]<br/>cắt tại 4, tốn 2"]
    C --> C2["[5, 7] xong"]
    C1 --> D1["[3, 4] xong"]
    C1 --> D2["[4, 5] xong"]
```

Tổng: 7 + 3 + 4 + 2 = 16. Cây này chính là cây đệ quy của công thức DP: mỗi nút là một ô `dp[i][j]`, tách ở `k` tốt nhất.

Thứ tự điền bảng: một ô chỉ phụ thuộc các ô có khoảng ngắn hơn.

```mermaid
flowchart LR
    G1["Khoảng gap = 1<br/>dp[i][i+1] = 0<br/>(không có điểm cắt bên trong)"] --> G2["gap = 2<br/>đúng một điểm cắt bên trong"]
    G2 --> G3["gap = 3<br/>thử 2 vị trí k"]
    G3 --> GM(["gap = m - 1<br/>dp[0][m-1] là đáp án"])
```

### Các bước giải

1. Sắp xếp `cuts`, tạo `pts = [0] + cuts + [n]`, gọi `m = len(pts)`.
2. Khởi tạo `dp[i][j] = 0` cho mọi cặp.
3. Với `gap` từ 2 đến `m - 1`, với mỗi `i`, đặt `j = i + gap`:
   `dp[i][j] = pts[j] - pts[i] + min(dp[i][k] + dp[k][j])` với `i < k < j`.
4. Trả về `dp[0][m - 1]`.

### Độ phức tạp

- **Thời gian:** O(m³), với `m` là số điểm cắt cộng 2.
- **Bộ nhớ:** O(m²) cho bảng DP.

### Sau bài này bạn nên biết

- Dấu hiệu của **DP khoảng**: một thao tác chia một đoạn thành hai đoạn độc lập, chi phí phụ thuộc vào đoạn đang xét. Hãy hỏi "thao tác *đầu tiên* (hoặc *cuối cùng*) trên đoạn này là gì?".
- **Nén toạ độ**: khi giá trị lớn nhưng số điểm quan trọng ít, đánh chỉ số theo điểm thay vì theo giá trị.
- Điền bảng theo độ dài khoảng tăng dần để mọi ô con đã sẵn sàng.

### Bài nâng cao gợi ý

- [312. Burst Balloons](#p0312): DP khoảng kinh điển, nhưng phải nghĩ theo quả bóng nổ *cuối cùng* trong đoạn.
- [1039. Minimum Score Triangulation of Polygon](#p1039): chọn đỉnh tạo tam giác với cạnh `(i, j)`, cùng khuôn công thức.
- [1000. Minimum Cost to Merge Stones](#p1000): DP khoảng khó hơn, mỗi lần gộp `k` đống liền nhau.
- [375. Guess Number Higher or Lower II](#p0375): DP khoảng theo kiểu minimax.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](#p0354) (Array, Dynamic Programming, Sorting)
- [368. Largest Divisible Subset](#p0368) (Array, Dynamic Programming, Sorting)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Sorting)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Dynamic Programming, Sorting)
- [646. Maximum Length of Pair Chain](#p0646) (Array, Dynamic Programming, Sorting)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Sorting)

---

## <a id="p1553"></a>1553. Minimum Number of Days to Eat N Oranges

**Độ khó:** Khó · **Tag:** Dynamic Programming, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/) · [Lời giải 4 ngôn ngữ](../../hard/1553-minimum-number-of-days-to-eat-n-oranges/)

### Bài toán hỏi gì

Có `n` quả cam. Mỗi ngày được chọn một trong ba cách: ăn một quả; nếu số cam chia hết cho 2 thì ăn một nửa; nếu chia hết cho 3 thì ăn hai phần ba. Tìm số ngày ít nhất để ăn hết.

### Cách nghĩ

- **Ngây thơ:** DP `f[x]` cho mọi `x` từ 0 đến `n`, hoặc BFS trên các số. Với `n` lên tới 2·10⁹, cả bảng lẫn BFS đều không chứa nổi.
- **Quan sát then chốt:** ăn từng quả một chỉ có ích để **đưa số cam về bội của 2 hoặc 3**, rồi chia. Ăn lẻ nhiều hơn mức đó là phí: thay vì ăn lẻ `2` quả rồi chia đôi, ta có thể chia đôi trước rồi ăn lẻ `1` quả, được kết quả tương đương mà tốn ít ngày hơn.
- Vậy từ `x` chỉ có hai đường đáng xét:
  - ăn lẻ `x % 2` quả rồi chia đôi: `x % 2 + 1 + f(x // 2)`;
  - ăn lẻ `x % 3` quả rồi chia ba: `x % 3 + 1 + f(x // 3)`.
- Các số được gọi tới đều có dạng `n // (2ᵃ·3ᵇ)`, nên chỉ có khoảng O(log² n) trạng thái khác nhau. **Ghi nhớ** (memoization) biến cây đệ quy có các nhánh trùng nhau thành một đồ thị nhỏ.

### Kiến thức cần có trước

- Đệ quy có ghi nhớ (top-down DP), như [70. Climbing Stairs](#p0070).
- Phép chia nguyên và phép lấy dư.
- Biết vì sao DP từ dưới lên đôi khi không dùng được: không gian trạng thái quá lớn nhưng số trạng thái **thực sự cần** lại rất ít.

### Ý tưởng và sơ đồ

Cây gọi với `n = 10` (đáp án 4):

```mermaid
flowchart TD
    A["f(10)"] -- "10 % 2 = 0, chia 2" --> B["f(5)"]
    A -- "10 % 3 = 1, ăn 1 rồi chia 3" --> C["f(3)"]
    B -- "ăn 1 rồi chia 2" --> D["f(2)"]
    B -- "ăn 2 rồi chia 3" --> E["f(1) = 1"]
    C -- "ăn 1 rồi chia 2" --> F["f(1) = 1"]
    C -- "chia 3" --> G["f(1) = 1"]
    D -- "chia 2" --> H["f(1) = 1"]
    D -- "ăn 2 rồi chia 3" --> I["f(0) = 0"]
```

Tính ngược lên: `f(2) = 1 + min(0 + 1, 2 + 0) = 2`; `f(3) = 1 + min(1 + 1, 0 + 1) = 2`; `f(5) = 1 + min(1 + 2, 2 + 1) = 4`; `f(10) = 1 + min(0 + 4, 1 + 2) = 4`. Một đường tối ưu: ăn 1 (còn 9), chia 3 (còn 3), chia 3 (còn 1), ăn 1.

Vì sao số trạng thái nhỏ:

```mermaid
flowchart LR
    N["n"] --> H["n // 2"]
    N --> T["n // 3"]
    H --> HH["n // 4"]
    H --> HT["n // 6"]
    T --> TH["n // 6 (trùng!)"]
    T --> TT["n // 9"]
```

`(n // 2) // 3 = (n // 3) // 2 = n // 6`, nên các nhánh gộp lại; chỉ còn các cặp số mũ `(a, b)`, khoảng 31 × 20 trạng thái với `n = 2·10⁹`.

### Các bước giải

1. Định nghĩa `go(x)`: nếu `x <= 1` trả về `x`.
2. Ngược lại trả về `1 + min(x % 2 + go(x // 2), x % 3 + go(x // 3))`, lưu kết quả vào bảng ghi nhớ.
3. Trả về `go(n)`.

### Độ phức tạp

- **Thời gian:** O(log² n) trạng thái, mỗi trạng thái O(1).
- **Bộ nhớ:** O(log² n) cho bảng ghi nhớ, độ sâu đệ quy O(log n).

### Sau bài này bạn nên biết

- Khi `n` quá lớn cho DP từ dưới lên, hãy kiểm tra xem **những trạng thái thực sự đạt tới** có ít không; nếu có, đệ quy có ghi nhớ là lời giải.
- Lập luận "trao đổi" để **cắt bớt lựa chọn**: chứng minh một loại bước (ăn lẻ nhiều lần) không bao giờ tốt hơn một tổ hợp khác, từ đó chỉ giữ vài chuyển trạng thái.
- Phép chia nguyên lồng nhau giao hoán: `(n // a) // b = n // (a·b)`, là lý do các nhánh trùng nhau.

### Bài nâng cao gợi ý

- [397. Integer Replacement](05-toan-va-bit.md#p0397): cũng đưa một số lớn về 1 với các phép chia đôi và cộng/trừ 1.
- [991. Broken Calculator](05-toan-va-bit.md#p0991): suy ngược từ đích, tham lam với phép chia đôi.
- [650. 2 Keys Keyboard](#p0650): số bước tối thiểu với các thao tác nhân, liên quan tới phân tích thừa số.
- [70. Climbing Stairs](#p0070): bài nhập môn của đệ quy có ghi nhớ.

### Bài liên quan (cùng tag)

- [70. Climbing Stairs](#p0070) (Dynamic Programming, Memoization)
- [139. Word Break](#p0139) (Dynamic Programming, Memoization)
- [140. Word Break II](#p0140) (Dynamic Programming, Memoization)
- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Memoization)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Dynamic Programming, Memoization)
- [397. Integer Replacement](05-toan-va-bit.md#p0397) (Dynamic Programming, Memoization)

---

## <a id="p1563"></a>1563. Stone Game V

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Game Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/stone-game-v/) · [Lời giải 4 ngôn ngữ](../../hard/1563-stone-game-v/)

### Bài toán hỏi gì

Có một hàng đá, mỗi viên có giá trị dương. Mỗi lượt Alice cắt hàng hiện tại thành hai phần khác rỗng; Bob vứt đi phần có **tổng lớn hơn**, Alice được cộng điểm bằng **tổng phần còn lại** (nếu hai phần bằng nhau, Alice tự chọn giữ phần nào). Trò chơi lặp lại trên phần còn lại cho tới khi chỉ còn một viên. Tìm tổng điểm lớn nhất Alice đạt được.

### Cách nghĩ

- **Ai thực sự ra quyết định?** Bob không có lựa chọn: luật bắt anh vứt phần lớn hơn. Vậy đây không phải trò chơi đối kháng mà là bài **tối ưu một người** trên các **đoạn con**: sau mỗi lượt, thứ còn lại luôn là một đoạn liên tiếp `i..j`.
- **Quy hoạch động theo đoạn:** gọi `dp[i][j]` là điểm tốt nhất trên đoạn `i..j`. Cắt sau vị trí `k`, tổng trái `L`, tổng phải `R`:
  - `L < R`: được `L + dp[i][k]`;
  - `L > R`: được `R + dp[k+1][j]`;
  - `L = R`: lấy max của cả hai.
  Thử mọi `k` cho mọi đoạn là O(n³). Với `n = 500` khoảng 2·10⁷ phép, chạy được trong C# nhưng chậm với Python.
- **Quan sát mở khóa:** vì mọi giá trị đều **dương**, tổng trái tăng dần theo `k`. Do đó tồn tại một **điểm cân bằng** `mid`: vị trí cắt cuối cùng còn có `2L ≤ tổng(i, j)`. Mọi cách cắt tới `mid` đều giữ **phần trái**, mọi cách cắt sau `mid` đều giữ **phần phải**.
- Như vậy ta cần "max của `tổng(i, k) + dp[i][k]` với `k ≤ mid`", tức một **max tiền tố** theo `k`, và "max của `tổng(k, j) + dp[k][j]` với `k ≥ mid + 2`", một **max hậu tố**. Lưu hai bảng `bestLeft`, `bestRight` thì mỗi ô `dp` chỉ tốn O(1).
- **Con trỏ đơn điệu:** với `i` cố định, khi `j` tăng thì tổng cả đoạn tăng, nên `mid` chỉ dịch sang phải. Mỗi hàng `i` con trỏ đi tổng cộng O(n) bước. Tổng thể O(n²).

### Kiến thức cần có trước

- Tổng tiền tố để tính tổng đoạn trong O(1).
- **Quy hoạch động theo đoạn** (interval DP) và thứ tự tính các ô: xem [312. Burst Balloons](#p0312).
- Kỹ thuật **hai con trỏ đơn điệu** khi điều kiện chỉ thay đổi theo một chiều.
- Các bài trò chơi trên dãy đá: [877. Stone Game](#p0877).

### Ý tưởng và sơ đồ

Với `[6, 2, 3, 4, 5, 5]` (tổng 25), cách chơi tốt nhất cho 18 điểm:

```mermaid
flowchart TD
    A["[6, 2, 3 | 4, 5, 5]<br/>trái 11 < phải 14, giữ trái: +11"] --> B["[6 | 2, 3]<br/>trái 6 > phải 5, giữ phải: +5"]
    B --> C["[2 | 3]<br/>trái 2 < phải 3, giữ trái: +2"]
    C --> D(["Còn [2], tổng 11 + 5 + 2 = 18"])
```

Với một đoạn `i..j`, điểm cân bằng chia các vị trí cắt làm hai nhóm, mỗi nhóm tra một bảng max:

```mermaid
flowchart LR
    S["Đoạn i..j, tổng T"] --> M["mid: vị trí cắt cuối<br/>có 2·tổng(i, mid) ≤ T"]
    M --> G1["Cắt tại k ≤ mid<br/>giữ phần trái i..k"]
    M --> G2["Cắt tại k > mid<br/>giữ phần phải k+1..j"]
    G1 --> T1["bestLeft[i][mid]<br/>(max tiền tố)"]
    G2 --> T2["bestRight[mid+2][j]<br/>(max hậu tố)"]
    M --> EQ{"2·tổng(i, mid) = T?"}
    EQ -- "Có, hòa" --> T3["thêm bestRight[mid+1][j]"]
    T1 --> DP(["dp[i][j] = max các ứng viên"])
    T2 --> DP
    T3 --> DP
```

Thứ tự tính: `i` giảm từ `n − 1` về 0, `j` tăng từ `i + 1`. Khi tính `dp[i][j]`, các ô `dp[i][k]` với `k < j` (cùng hàng, đã tính) và `dp[k][j]` với `k > i` (hàng dưới, đã tính) đều sẵn sàng. Sau đó cập nhật:

- `bestLeft[i][j] = max(bestLeft[i][j−1], tổng(i, j) + dp[i][j])`
- `bestRight[i][j] = max(bestRight[i+1][j], tổng(i, j) + dp[i][j])`

### Các bước giải

1. Dựng tổng tiền tố; đặt `dp[i][i] = 0`, `bestLeft[i][i] = bestRight[i][i] = stoneValue[i]`.
2. Với `i` từ `n − 1` về 0, khởi tạo `mid = i − 1`; với `j` từ `i + 1` tới `n − 1`:
   1. Dịch `mid` sang phải khi vị trí cắt tiếp theo (vẫn nhỏ hơn `j`) còn thỏa `2L ≤ tổng(i, j)`.
   2. `dp[i][j]` = max của `bestLeft[i][mid]` (nếu `mid ≥ i`), `bestRight[mid+1][j]` (nếu cắt tại `mid` là hòa) và `bestRight[mid+2][j]` (nếu `mid + 2 ≤ j`).
   3. Cập nhật `bestLeft[i][j]` và `bestRight[i][j]`.
3. Trả về `dp[0][n−1]`.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi đoạn O(1) cộng O(n) bước dịch con trỏ cho mỗi hàng.
- **Bộ nhớ:** O(n²) cho ba bảng.

### Sau bài này bạn nên biết

- Đọc kỹ luật chơi: nếu đối thủ **không có lựa chọn**, trò chơi chỉ là bài tối ưu của một người.
- Interval DP O(n³) có thể giảm còn O(n²) khi tập các `k` hợp lệ là **một tiền tố và một hậu tố**: thay vòng lặp `k` bằng bảng max tiền tố/hậu tố.
- Giá trị **dương** cho tính **đơn điệu** của tổng, từ đó mới có điểm cân bằng và con trỏ chỉ đi một chiều. Nếu có số âm, mẹo này không dùng được.
- Đừng quên trường hợp **hòa**: khi đó cả hai phía đều là ứng viên.
- Điểm của Alice không vượt quá tổng ban đầu (mỗi lần cộng không quá nửa phần còn lại), nên số nguyên 32 bit vẫn đủ; dùng 64 bit cho tổng tiền tố để an toàn.

### Bài nâng cao gợi ý

- [1000. Minimum Cost to Merge Stones](#p1000): interval DP trên dãy đá với ràng buộc gộp phức tạp hơn.
- [312. Burst Balloons](#p0312): interval DP kinh điển, chọn phần tử "cuối cùng" trong đoạn.
- [1140. Stone Game II](#p1140): trò chơi đối kháng thật sự, DP theo trạng thái và minimax.
- [1686. Stone Game VI](11-tham-lam.md#p1686): tham lam theo tổng giá trị của cả hai người chơi.

### Bài liên quan (cùng tag)

- [486. Predict the Winner](#p0486) (Array, Dynamic Programming, Game Theory, Math)
- [877. Stone Game](#p0877) (Array, Dynamic Programming, Game Theory, Math)
- [1140. Stone Game II](#p1140) (Array, Dynamic Programming, Game Theory, Math)
- [1406. Stone Game III](#p1406) (Array, Dynamic Programming, Game Theory, Math)
- [1690. Stone Game VII](#p1690) (Array, Dynamic Programming, Game Theory, Math)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Game Theory, Math)

---

## <a id="p1567"></a>1567. Maximum Length of Subarray With Positive Product

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/) · [Lời giải 4 ngôn ngữ](../../medium/1567-maximum-length-of-subarray-with-positive-product/)

### Bài toán hỏi gì

Cho một mảng số nguyên, tìm độ dài lớn nhất của một đoạn con liên tiếp có **tích dương** (lớn hơn 0 thật sự).

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[i, j]`, vừa mở rộng vừa theo dõi tích: O(n²). Tính tích thật còn dễ tràn số.
- **Quan sát 1: chỉ dấu là quan trọng.** Tích dương khi và chỉ khi đoạn không chứa số 0 và có số lượng số âm chẵn. Độ lớn của các số không ảnh hưởng gì.
- **Quan sát 2: số 0 là bức tường.** Không đoạn nào đi qua số 0 có tích dương, nên số 0 cắt mảng thành các khúc độc lập.
- **Câu hỏi mở khóa:** đứng ở vị trí `i`, ta cần biết gì về các đoạn **kết thúc tại `i`**? Giống bài tích con lớn nhất ([152. Maximum Product Subarray](#p0152)), ta giữ **hai** trạng thái song song: `pos` là độ dài đoạn dài nhất kết thúc tại `i` có tích dương, `neg` là độ dài đoạn dài nhất kết thúc tại `i` có tích âm. Lý do cần cả hai: một số âm biến đoạn âm thành dương và ngược lại, nên "đoạn âm dài nhất" hôm nay có thể là "đoạn dương dài nhất" ngày mai.
- Chuyển trạng thái chỉ là đổi dấu, nên đây là một DP O(1) bộ nhớ chạy một lượt.

### Kiến thức cần có trước

- Quy hoạch động theo "đoạn kết thúc tại i" như thuật toán Kadane ([53. Maximum Subarray](#p0053)).
- Mẹo giữ cả trạng thái max và min / dương và âm của [152. Maximum Product Subarray](#p0152).
- Quy tắc dấu của phép nhân.

### Ý tưởng và sơ đồ

Gọi `x = nums[i]`. Cách cập nhật:

```mermaid
flowchart TD
    X["Đọc x = nums[i]"] --> Z{"x bằng 0?"}
    Z -- "Có" --> R0["pos = 0, neg = 0<br/>(bức tường)"]
    Z -- "Không" --> P{"x > 0?"}
    P -- "Có" --> RP["pos = pos + 1<br/>neg = neg > 0 ? neg + 1 : 0"]
    P -- "Không (x âm)" --> RN["pos mới = neg > 0 ? neg + 1 : 0<br/>neg mới = pos cũ + 1"]
    R0 --> B["best = max(best, pos)"]
    RP --> B
    RN --> B
```

Chú ý điều kiện `neg > 0`: nếu trước đó không có đoạn âm nào kết thúc ở `i - 1`, thì một số dương không thể "tạo ra" đoạn âm, và một số âm không thể tạo ra đoạn dương.

Lần theo `nums = [0, 1, -2, -3, -4]`:

```mermaid
flowchart LR
    A["0<br/>pos 0, neg 0"] --> B["1<br/>pos 1, neg 0"]
    B --> C["-2<br/>pos 0, neg 2"]
    C --> D["-3<br/>pos 3, neg 1"]
    D --> E["-4<br/>pos 2, neg 4"]
    E --> R(["best = 3"])
```

Ở `-3`, đoạn âm `[1, -2]` dài 2 gặp một số âm nữa thành đoạn dương `[1, -2, -3]` dài 3.

### Các bước giải

1. Khởi tạo `pos = neg = best = 0`.
2. Duyệt từng phần tử `x`:
   - `x = 0`: đặt lại cả hai về 0;
   - `x > 0`: `pos += 1`, `neg` tăng 1 nếu đang dương;
   - `x < 0`: hoán đổi vai trò như sơ đồ.
3. Cập nhật `best = max(best, pos)` sau mỗi bước, trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử xử lý O(1).
- **Bộ nhớ:** O(1), chỉ hai biến trạng thái.

### Sau bài này bạn nên biết

- Khi bài hỏi về **tích**, hãy nghĩ ngay đến **dấu** và **số 0**; thường không cần tính tích thật.
- Mẫu **DP hai trạng thái đối xứng** (dương/âm, max/min): phép toán "đảo vai" hai trạng thái thì phải theo dõi cả hai.
- Cạm bẫy: khi `x < 0` phải dùng giá trị `pos` và `neg` **cũ** để tính cả hai giá trị mới; cập nhật tuần tự sẽ sai.
- Cách khác cũng hay: trong mỗi khúc không có số 0, nếu số âm chẵn thì lấy cả khúc, nếu lẻ thì bỏ phần từ đầu đến số âm đầu tiên hoặc từ số âm cuối cùng đến cuối.

### Bài nâng cao gợi ý

- [152. Maximum Product Subarray](#p0152): cùng ý tưởng hai trạng thái nhưng tối đa hóa giá trị tích.
- [53. Maximum Subarray](#p0053): nền tảng của mẫu "đoạn tốt nhất kết thúc tại i".
- [1186. Maximum Subarray Sum with One Deletion](#p1186): DP hai trạng thái khác (đã xóa / chưa xóa một phần tử).
- [918. Maximum Sum Circular Subarray](#p0918): Kadane kết hợp min và max trên mảng vòng.

### Bài liên quan (cùng tag)

- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (Array, Dynamic Programming, Greedy)
- [376. Wiggle Subsequence](11-tham-lam.md#p0376) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Greedy)

---

## <a id="p1575"></a>1575. Count All Possible Routes

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/count-all-possible-routes/) · [Lời giải 4 ngôn ngữ](../../hard/1575-count-all-possible-routes/)

### Bài toán hỏi gì

Các thành phố nằm ở những vị trí khác nhau trên một đường thẳng; đi từ thành phố này sang thành phố khác tốn lượng nhiên liệu bằng khoảng cách giữa chúng. Đếm số lộ trình từ thành phố xuất phát đến thành phố đích mà không bao giờ hết nhiên liệu, được phép ghé thăm một thành phố (kể cả điểm đầu và điểm cuối) nhiều lần. Kết quả lấy modulo 1e9 + 7.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi lộ trình bằng quay lui. Vì được đi qua lại nhiều lần, số lộ trình tăng theo hàm mũ.
- **Câu hỏi mở khóa: tương lai phụ thuộc vào cái gì?** Từ một thời điểm bất kỳ, số cách đi tiếp chỉ phụ thuộc vào **đang ở thành phố nào** và **còn bao nhiêu nhiên liệu**. Con đường đã đi qua không quan trọng. Vậy trạng thái là cặp `(thành phố, nhiên liệu còn lại)`, chỉ có `n · (fuel + 1)` trạng thái, rất nhiều lộ trình khác nhau đi qua cùng một trạng thái: đó là dấu hiệu của **quy hoạch động**.
- **Định nghĩa:** `dp[f][i]` = số lộ trình bắt đầu ở thành phố `i` với `f` nhiên liệu và kết thúc ở đích. Nếu `i` là đích thì "dừng ngay" là một lộ trình (và vẫn có thể đi tiếp rồi quay lại). Từ `i` có thể bay sang mọi `j ≠ i` với chi phí `d = |loc[i] - loc[j]| ≤ f`.
- **Thứ tự tính:** mọi bước đi tốn ít nhất 1 nhiên liệu (vị trí phân biệt), nên `dp[f]` chỉ phụ thuộc `dp` với nhiên liệu nhỏ hơn. Tính `f` tăng dần là đủ, không lo chu trình.

### Kiến thức cần có trước

- Quy hoạch động đếm đường đi ([62. Unique Paths](#p0062), [70. Climbing Stairs](#p0070)).
- Chọn trạng thái sao cho "tương lai không phụ thuộc quá khứ".
- Đệ quy có ghi nhớ (memoization) như cách viết thay thế từ trên xuống.

### Ý tưởng và sơ đồ

Công thức chuyển trạng thái:

```mermaid
flowchart TD
    S["Trạng thái (i, f)"] --> F{"i là đích?"}
    F -- "Có" --> ONE["Cộng 1 (dừng tại đây)"]
    F -- "Không" --> LOOP
    ONE --> LOOP["Với mỗi j ≠ i:<br/>d = |loc[i] - loc[j]|"]
    LOOP --> C{"d ≤ f?"}
    C -- "Có" --> ADD["Cộng dp[f - d][j]"]
    C -- "Không" --> SKIP["Bỏ qua j"]
```

Phụ thuộc giữa các tầng nhiên liệu (chỉ trỏ xuống tầng thấp hơn):

```mermaid
flowchart LR
    F0["Tầng f = 0<br/>chỉ đích có giá trị 1"] --> F1["Tầng f = 1"]
    F1 --> F2["Tầng f = 2"]
    F2 --> FD["..."]
    FD --> FF["Tầng f = fuel<br/>đáp án dp[fuel][start]"]
```

Ví dụ `locations = [4, 3, 1]`, đi từ thành phố 1 (vị trí 3) đến thành phố 0 (vị trí 4) với 6 nhiên liệu cho 5 lộ trình; có lộ trình đi qua đích rồi quay lại đích lần nữa, nên đến đích không có nghĩa là phải dừng.

### Các bước giải

1. Tạo bảng `dp` kích thước `(fuel + 1) x n`, toàn 0.
2. Với `f` từ 0 đến `fuel`, với mỗi thành phố `i`:
   - `ways = 1` nếu `i` là đích, ngược lại 0;
   - với mỗi `j ≠ i` có `d = |loc[i] - loc[j]| ≤ f`, cộng `dp[f - d][j]`;
   - lưu `dp[f][i] = ways mod p`.
3. Trả về `dp[fuel][start]`.

### Độ phức tạp

- **Thời gian:** O(n² · fuel), mỗi trạng thái xét n thành phố kế tiếp (khoảng 2 triệu phép với n = 100, fuel = 200).
- **Bộ nhớ:** O(n · fuel) cho bảng.

### Sau bài này bạn nên biết

- Bài "đếm đường đi, được quay lại" vẫn là DP nếu có một đại lượng **giảm ngặt** sau mỗi bước (ở đây là nhiên liệu); đại lượng đó cho thứ tự tính.
- Định nghĩa `dp` theo hướng "**từ đây còn bao nhiêu cách về đích**" giúp xử lý tự nhiên việc dừng ở đích rồi đi tiếp.
- Cạm bẫy: đến đích **không** kết thúc lộ trình bắt buộc, vẫn được đi tiếp; nhớ lấy modulo sau mỗi phép cộng.
- Có thể tối ưu: nếu khoảng cách thẳng từ `i` tới đích lớn hơn `f` thì `dp[f][i] = 0` (cắt tỉa sớm trong cách viết đệ quy).

### Bài nâng cao gợi ý

- [576. Out of Boundary Paths](#p0576): đếm đường đi với số bước giới hạn, trạng thái (ô, số bước còn lại).
- [688. Knight Probability in Chessboard](#p0688): cùng mẫu trạng thái (vị trí, số bước), nhưng tính xác suất.
- [935. Knight Dialer](#p0935): DP theo (phím đang đứng, số bước) trên đồ thị nhỏ.
- [1269. Number of Ways to Stay in the Same Place After Some Steps](#p1269): đếm lộ trình trên đường thẳng quay về điểm xuất phát.

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Array, Dynamic Programming, Memoization)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, Memoization)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Memoization)
- [546. Remove Boxes](#p0546) (Array, Dynamic Programming, Memoization)
- [638. Shopping Offers](#p0638) (Array, Dynamic Programming, Memoization)
- [691. Stickers to Spell Word](#p0691) (Array, Dynamic Programming, Memoization)

---

## <a id="p1594"></a>1594. Maximum Non Negative Product in a Matrix

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-non-negative-product-in-a-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/1594-maximum-non-negative-product-in-a-matrix/)

### Bài toán hỏi gì

Đi từ ô trên cùng bên trái tới ô dưới cùng bên phải của một lưới số nguyên (có thể âm, có thể bằng 0), mỗi bước chỉ sang phải hoặc xuống dưới, và nhân các giá trị trên đường đi. Tìm tích **không âm** lớn nhất, lấy dư cho 10⁹ + 7; nếu mọi đường đều cho tích âm thì trả về -1.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đường đi. Với lưới 15 × 15 có C(28, 14) ≈ 40 triệu đường, quá nhiều.
- **Phản xạ quy hoạch động trên lưới:** giống bài tổng đường đi nhỏ nhất [64. Minimum Path Sum](#p0064), giá trị tốt nhất tại một ô được suy ra từ ô phía trên và ô bên trái.
- **Nhưng có bẫy:** với **tích** và số âm, "tốt nhất tại ô trước" không đủ. Nếu ô hiện tại là `-3`, tích lớn nhất ở đây đến từ tích **nhỏ nhất** (âm nhất) ở ô trước: `-10 · -3 = 30`, lớn hơn `5 · -3`. Tính chất "cấu trúc con tối ưu" bị gãy nếu chỉ nhớ một giá trị.
- **Câu hỏi mở khóa:** cần nhớ những gì để không mất thông tin? Đáp án: **cả tích lớn nhất lẫn tích nhỏ nhất** tới mỗi ô. Nhân với một số dương giữ nguyên vai trò; nhân với số âm thì hai giá trị đổi vai. Lấy max và min của bốn ứng viên là đủ, không cần xét dấu.
- **Đừng lấy dư sớm:** phép so sánh phải làm trên giá trị thật. Lấy dư giữa chừng làm hỏng thứ tự (một số lớn sau khi lấy dư có thể nhỏ hơn số bé). Tích lớn nhất có trị tuyệt đối tối đa 4²⁹ = 2⁵⁸, vừa với số nguyên 64 bit, nhưng vượt quá 2⁵³ nên JavaScript phải dùng `BigInt`.

### Kiến thức cần có trước

- Quy hoạch động trên lưới: [62. Unique Paths](#p0062), [64. Minimum Path Sum](#p0064).
- Ý tưởng giữ đồng thời max và min khi có phép nhân với số âm: [152. Maximum Product Subarray](#p0152).
- Giới hạn biểu diễn số nguyên: `long` 64 bit, số thực 53 bit của JavaScript, `BigInt`.

### Ý tưởng và sơ đồ

Mỗi ô nhận bốn ứng viên từ hai ô láng giềng:

```mermaid
flowchart LR
    UP["Ô trên<br/>hi, lo"] --> X["Ứng viên:<br/>hi_trên · v, lo_trên · v,<br/>hi_trái · v, lo_trái · v"]
    LEFT["Ô trái<br/>hi, lo"] --> X
    X --> H["hi mới = max(ứng viên)"]
    X --> L["lo mới = min(ứng viên)"]
```

Dò trên lưới nhỏ `[[-1, 2], [3, -4]]`:

```mermaid
flowchart TD
    A["(0,0): hi = lo = -1"] --> B["(0,1): v = 2<br/>hi = lo = -2"]
    A --> C["(1,0): v = 3<br/>hi = lo = -3"]
    B --> D["(1,1): v = -4<br/>ứng viên: 8, 8, 12, 12<br/>hi = 12, lo = 8"]
    C --> D
    D --> R(["Kết quả 12"])
```

Vì sao phải nhớ `lo`: giả sử hai đường tới cùng một ô với tích 5 và -10, và ô kế tiếp có giá trị -3. Nếu chỉ nhớ 5 ta được -15; nhờ nhớ cả -10 ta được 30. Đường "tệ" ở bước trước lại là đường tốt nhất ở bước sau.

Bộ nhớ chỉ cần một hàng: khi duyệt từ trái sang phải, `hi[c]` cũ chính là ô phía trên, `hi[c - 1]` vừa cập nhật chính là ô bên trái.

### Các bước giải

1. Tạo hai mảng `hi`, `lo` độ dài `n` (cuộn theo hàng).
2. Ô xuất phát: `hi = lo = grid[0][0]`.
3. Với mỗi ô khác có giá trị `v`: gom `hi · v`, `lo · v` của ô trên (nếu có) và ô trái (nếu có); gán `hi` bằng max, `lo` bằng min.
4. Ở ô cuối: nếu `hi` âm trả về -1, ngược lại trả về `hi mod (10⁹ + 7)`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô xét tối đa bốn ứng viên.
- **Bộ nhớ:** O(n) cho hai hàng cuộn.

### Sau bài này bạn nên biết

- Khi phép biến đổi có thể **đảo thứ tự** (nhân với số âm), hãy giữ **cả hai cực trị**; đây là mẫu chung của mọi bài tích có số âm.
- "Lấy dư ở cuối, so sánh trên giá trị thật": modulo chỉ dùng được khi không cần so sánh lớn nhỏ.
- Ước lượng độ lớn trước khi code: 4²⁹ vượt 2⁵³ là lý do JavaScript cần `BigInt`, còn C# và Java thì `long` là đủ.
- Số 0 tự nhiên được xử lý: nó làm cả `hi` và `lo` thành 0, và tích 0 là kết quả không âm hợp lệ.

### Bài nâng cao gợi ý

- [152. Maximum Product Subarray](#p0152): tích lớn nhất của mảng con, bài gốc của mẹo giữ max và min.
- [174. Dungeon Game](#p0174): quy hoạch động trên lưới nhưng phải đi ngược từ đích để tính lượng máu tối thiểu.
- [1463. Cherry Pickup II](#p1463): quy hoạch động trên lưới với trạng thái nhiều chiều hơn.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p1595"></a>1595. Minimum Cost to Connect Two Groups of Points

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Matrix, Bitmask, Bipartite Graph, Successive Shortest Path Algorithm, Matching (Graph), Minimum-Cost Flow, Flow Network · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-connect-two-groups-of-points/) · [Lời giải 4 ngôn ngữ](../../hard/1595-minimum-cost-to-connect-two-groups-of-points/)

### Bài toán hỏi gì

Có hai nhóm điểm, nhóm thứ nhất có `m` điểm, nhóm thứ hai có `n ≤ m ≤ 12` điểm, và một bảng chi phí nối từng cặp điểm khác nhóm. Chọn các đường nối sao cho **mọi điểm ở cả hai nhóm** đều có ít nhất một đường nối, với tổng chi phí nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** mỗi trong `m · n` cạnh có thể chọn hoặc không, 2^(m·n) tập cạnh. Không thể.
- **Thử ghép cặp?** Đây không phải ghép cặp hoàn hảo: một điểm có thể nối nhiều điểm. Cần hiểu cấu trúc của lời giải tối ưu.
- **Quan sát then chốt:** trong lời giải tối ưu, mỗi cạnh tồn tại vì một trong hai lý do: hoặc nó là cạnh **mà một điểm của nhóm 1 cần** để không bị bỏ trống, hoặc nó là cạnh **mà một điểm của nhóm 2 cần**. Một cạnh không phục vụ ai thì bỏ đi sẽ rẻ hơn. Hơn nữa, nếu một điểm nhóm 2 chỉ được nối "vì nó cần", nó nên dùng cạnh **rẻ nhất** của mình.
- **Biến thành quy hoạch động:** đi qua từng điểm nhóm 1 (từng hàng), cho nó chọn **đúng một** cột. Ghi nhớ tập các cột đã được chạm tới bằng một **bitmask** (n ≤ 12 nên chỉ có 4096 mặt nạ). Sau khi xử lý hết các hàng, cột nào chưa có trong mặt nạ thì nối với hàng rẻ nhất của nó: cộng `minCol[j]`.
- Tại sao chỉ cho mỗi hàng chọn một cột là đủ? Nếu một hàng cần nối thêm cột khác, cạnh thêm đó chỉ phục vụ cột kia, và cột kia khi đó sẽ tự chọn cạnh rẻ nhất của nó ở bước cuối, không tệ hơn.
- Chọn mặt nạ trên **nhóm nhỏ hơn** (nhóm 2) để số trạng thái là 2ⁿ, còn nhóm lớn hơn duyệt tuần tự.

### Kiến thức cần có trước

- Phép toán bit và quy hoạch động trên bitmask.
- Lập luận "trao đổi" (exchange argument) để rút gọn cấu trúc lời giải tối ưu.
- Bài bitmask DP chọn tập phủ: [1125. Smallest Sufficient Team](#p1125).

### Ý tưởng và sơ đồ

Trạng thái và chuyển trạng thái:

```mermaid
flowchart LR
    D["dp[mask] sau hàng i - 1"] -- "hàng i chọn cột j<br/>+ cost[i][j]" --> N["new[mask | 1 << j]"]
    N --> F["Sau hàng cuối:<br/>dp[mask] + tổng minCol[j]<br/>cho mọi j không có trong mask"]
    F --> A(["Lấy min trên mọi mask"])
```

Ví dụ `cost = [[15, 96], [36, 2]]`: `minCol = [15, 2]`.

```mermaid
flowchart TD
    S["dp[00] = 0"] -- "hàng 0 chọn cột 0: +15" --> A["dp[01] = 15"]
    S -- "hàng 0 chọn cột 1: +96" --> B["dp[10] = 96"]
    A -- "hàng 1 chọn cột 1: +2" --> C["dp[11] = 17"]
    A -- "hàng 1 chọn cột 0: +36" --> E["dp[01] = 51"]
    C --> R(["Mặt nạ đủ: 17 + 0 = 17"])
    E --> R2(["Thiếu cột 1: 51 + 2 = 53"])
```

Đáp án là 17: hàng 0 nối cột 0, hàng 1 nối cột 1.

### Các bước giải

1. Tính `minCol[j]` là chi phí nhỏ nhất trong cột `j`.
2. Khởi tạo `dp[0] = 0`, các mặt nạ khác bằng vô cùng.
3. Với mỗi hàng `i`, tạo bảng mới; với mỗi `mask` đạt được và mỗi cột `j`, cập nhật `new[mask | (1 << j)]` bằng `dp[mask] + cost[i][j]` nếu nhỏ hơn.
4. Sau hàng cuối, đáp án là min của `dp[mask]` cộng `minCol[j]` cho mọi cột `j` không có trong `mask`.

### Độ phức tạp

- **Thời gian:** O(m · 2ⁿ · n), khoảng 12 · 4096 · 12 ≈ 600 nghìn phép tính.
- **Bộ nhớ:** O(2ⁿ) cho hai bảng cuộn.

### Sau bài này bạn nên biết

- Khi một tập nhỏ (≤ 15 đến 20 phần tử) cần theo dõi "đã được phủ chưa", hãy dùng **bitmask** cho tập đó và duyệt tuần tự tập còn lại.
- Lập luận **"mỗi phần tử trong lời giải tối ưu tồn tại vì lý do gì"** giúp thu hẹp không gian tìm kiếm rất mạnh.
- Mẹo **"phần thiếu thì vá bằng lựa chọn rẻ nhất ở cuối"** tách bài toán thành hai phần độc lập.
- Bài này cũng giải được bằng luồng chi phí nhỏ nhất (min-cost flow), nhưng bitmask DP ngắn và an toàn hơn nhiều với giới hạn nhỏ.

### Bài nâng cao gợi ý

- [1125. Smallest Sufficient Team](#p1125): bitmask DP phủ tập kỹ năng với số người ít nhất.
- [1879. Minimum XOR Sum of Two Arrays](#p1879): ghép cặp hoàn hảo bằng bitmask DP, phiên bản "mỗi bên đúng một cạnh".
- [1947. Maximum Compatibility Score Sum](#p1947): ghép cặp tối ưu học sinh và người hướng dẫn với bitmask.
- [1349. Maximum Students Taking Exam](#p1349): bitmask DP theo từng hàng của lưới.

### Bài liên quan (cùng tag)

- [1947. Maximum Compatibility Score Sum](#p1947) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Flow Network, Matching (Graph), Minimum-Cost Flow, Successive Shortest Path Algorithm)
- [1349. Maximum Students Taking Exam](#p1349) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Flow Network, Matching (Graph), Matrix)
- [1434. Number of Ways to Wear Different Hats to Each Other](#p1434) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Matching (Graph))
- [1879. Minimum XOR Sum of Two Arrays](#p1879) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Successive Shortest Path Algorithm)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1626"></a>1626. Best Team With No Conflicts

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Sorting, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/best-team-with-no-conflicts/) · [Lời giải 4 ngôn ngữ](../../medium/1626-best-team-with-no-conflicts/)

### Bài toán hỏi gì

Mỗi cầu thủ có một điểm số và một độ tuổi. Chọn một đội có tổng điểm lớn nhất sao cho **không** có cầu thủ trẻ hơn nào có điểm cao hơn hẳn một cầu thủ lớn tuổi hơn. Hai cầu thủ cùng tuổi thì không bao giờ xung đột.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con, 2ⁿ cách, không khả thi với n = 1000.
- **Hai chiều thì cố định một chiều:** điều kiện liên quan đến cả tuổi lẫn điểm. Mẹo kinh điển là **sắp xếp theo một chiều** để chiều kia trở thành điều kiện trên dãy. Sắp xếp theo tuổi tăng dần; khi đó cầu thủ lớn tuổi hơn luôn đứng sau, và đội hợp lệ khi điểm số **không giảm** dọc theo thứ tự.
- **Cái bẫy cùng tuổi:** hai cầu thủ cùng tuổi được phép có điểm bất kỳ, nhưng trong dãy đã sắp, nếu người điểm cao đứng trước người điểm thấp thì điều kiện "không giảm" sẽ loại họ oan. Cách gỡ: khi cùng tuổi thì **sắp theo điểm tăng dần**. Giờ "điểm không giảm theo thứ tự đã sắp" tương đương chính xác với "đội không xung đột".
- **Nhận ra bài quen:** tìm dãy con không giảm có **tổng lớn nhất**, một biến thể có trọng số của bài dãy con tăng dài nhất (LIS). Định nghĩa `dp[i]` là tổng tốt nhất của đội có cầu thủ cuối (trong thứ tự đã sắp) là `i`.
- Với n ≤ 1000, quy hoạch động O(n²) là đủ. Muốn nhanh hơn có thể dùng cây Fenwick lưu max theo điểm số để đạt O(n log n).

### Kiến thức cần có trước

- Sắp xếp theo khóa kép (tuổi, rồi điểm).
- Bài dãy con tăng dài nhất và lời giải quy hoạch động O(n²).
- Tư duy "sắp xếp để giảm một chiều" (như bài phong bì lồng nhau).

### Ý tưởng và sơ đồ

Biến đổi bài toán qua từng bước:

```mermaid
flowchart LR
    A["Chọn tập con<br/>không xung đột"] --> B["Sắp xếp theo<br/>(tuổi, điểm)"]
    B --> C["Đội hợp lệ ⇔<br/>điểm không giảm"]
    C --> D["Dãy con không giảm<br/>tổng lớn nhất"]
    D --> E(["dp O(n²)"])
```

Dò với `scores = [4, 5, 6, 5]`, `ages = [2, 1, 2, 1]`. Sau khi sắp: (1,5), (1,5), (2,4), (2,6):

```mermaid
flowchart TD
    P0["i=0 điểm 5<br/>dp = 5"] --> P1["i=1 điểm 5<br/>nối sau 0: dp = 10"]
    P1 --> P2["i=2 điểm 4<br/>không nối được ai: dp = 4"]
    P1 --> P3["i=3 điểm 6<br/>nối sau 1: dp = 16"]
    P3 --> R(["Đáp án max dp = 16"])
```

### Các bước giải

1. Ghép (tuổi, điểm) cho từng cầu thủ và sắp xếp tăng dần theo tuổi, rồi theo điểm.
2. Với mỗi `i`, `dp[i] = điểm[i] + max(dp[j])` trên các `j < i` có `điểm[j] ≤ điểm[i]` (0 nếu không có).
3. Trả về giá trị lớn nhất trong `dp`.

### Độ phức tạp

- **Thời gian:** O(n²) cho vòng quy hoạch động, cộng O(n log n) cho sắp xếp.
- **Bộ nhớ:** O(n) cho mảng `dp`.

### Sau bài này bạn nên biết

- Bài có **hai tiêu chí** thường được giải bằng cách sắp xếp theo một tiêu chí rồi xử lý tiêu chí còn lại như một dãy.
- **Khóa phụ khi sắp xếp** quyết định đúng sai: ở đây cùng tuổi phải sắp điểm tăng dần (khác với bài phong bì, nơi phải sắp giảm dần để cấm ghép).
- Mẫu "dãy con tốt nhất kết thúc tại i" của LIS tổng quát hóa được sang tổng có trọng số.
- Khi cần nhanh hơn O(n²), cây Fenwick trên giá trị (lưu max) là công cụ thay thế.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](#p0300): bài gốc của mẫu quy hoạch động này.
- [354. Russian Doll Envelopes](#p0354): sắp xếp theo một chiều rồi LIS, với khóa phụ sắp giảm dần.
- [1691. Maximum Height by Stacking Cuboids](#p1691): sắp xếp nhiều chiều rồi quy hoạch động tổng lớn nhất.
- [646. Maximum Length of Pair Chain](#p0646): chuỗi cặp số, giải bằng sắp xếp và tham lam hoặc quy hoạch động.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](#p0354) (Array, Dynamic Programming, Longest Increasing Subsequence, Sorting)
- [646. Maximum Length of Pair Chain](#p0646) (Array, Dynamic Programming, Longest Increasing Subsequence, Sorting)
- [1187. Make Array Strictly Increasing](#p1187) (Array, Dynamic Programming, Longest Increasing Subsequence, Sorting)
- [300. Longest Increasing Subsequence](#p0300) (Array, Dynamic Programming, Longest Increasing Subsequence)
- [368. Largest Divisible Subset](#p0368) (Array, Dynamic Programming, Sorting)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Sorting)

---

## <a id="p1639"></a>1639. Number of Ways to Form a Target String Given a Dictionary

**Độ khó:** Khó · **Tag:** Array, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/) · [Lời giải 4 ngôn ngữ](../../hard/1639-number-of-ways-to-form-a-target-string-given-a-dictionary/)

### Bài toán hỏi gì

Các từ trong từ điển có cùng độ dài. Ghép xâu đích từng chữ một, mỗi chữ lấy từ một từ bất kỳ ở một cột nào đó, nhưng cột dùng cho chữ sau phải **lớn hơn hẳn** cột dùng cho chữ trước. Đếm số cách ghép, lấy dư cho 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** quay lui thử mọi cách chọn (từ, cột) cho từng chữ. Số khả năng bùng nổ theo hàm mũ.
- **Quan sát 1, từ nào không quan trọng, cột mới quan trọng:** sau khi lấy một chữ ở cột `k`, mọi từ đều "bị khóa" từ cột `k` trở về trước như nhau. Vậy việc chọn từ nào chỉ đóng góp một **hệ số nhân**: số từ có đúng chữ cần ở cột `k`. Nén cả từ điển thành bảng `count[k][c]` (cột × chữ cái).
- **Quan sát 2, đây là bài đếm dãy con:** sau khi nén, mỗi cột giống một "ký tự có trọng số". Ta đếm số cách chọn một dãy cột tăng dần khớp với xâu đích, mỗi cột góp `count[k][target[j]]` cách. Giống hệt bài đếm dãy con [115. Distinct Subsequences](#p0115), chỉ khác là nhân thêm hệ số.
- **Trạng thái:** `dp[j]` = số cách ghép `j` chữ đầu của đích, dùng các cột đã xét. Xét cột `k`: hoặc bỏ qua (giữ `dp[j]`), hoặc dùng cho chữ thứ `j` (cộng `dp[j-1]·count[k][target[j-1]]`).
- **Duyệt `j` giảm dần** để mỗi cột chỉ được dùng tối đa một lần trong một cách ghép, đúng mẹo của balo 0/1 với mảng một chiều.

### Kiến thức cần có trước

- Đếm dãy con khớp một xâu bằng quy hoạch động: [115. Distinct Subsequences](#p0115).
- Balo 0/1 với mảng một chiều và vòng lặp ngược: [416. Partition Equal Subset Sum](#p0416).
- Số học modulo và tràn số khi nhân hai số lớn.

### Ý tưởng và sơ đồ

Nén từ điển rồi chạy DP theo cột:

```mermaid
flowchart LR
    W["words:<br/>acca, bbbb, caca"] --> C["count theo cột:<br/>cột 0: a1 b1 c1<br/>cột 1: a1 b1 c1<br/>cột 2: b1 c2<br/>cột 3: a2 b1"]
    C --> D["DP trên cột,<br/>target = aba"]
    D --> R(["6 cách"])
```

Chuyển trạng thái khi xét cột `k`:

```mermaid
flowchart TD
    P["dp[j-1]: đã ghép j-1 chữ"] -- "dùng cột k cho chữ j<br/>× count[k][target[j-1]]" --> N["dp[j] mới"]
    O["dp[j] cũ: không dùng cột k"] -- "giữ nguyên" --> N
```

Với `target = "aba"`, `dp` sau từng cột (chỉ số `j = 0..3`):

```mermaid
flowchart LR
    S["Ban đầu<br/>[1, 0, 0, 0]"] --> K0["Sau cột 0<br/>[1, 1, 0, 0]"]
    K0 --> K1["Sau cột 1<br/>[1, 2, 1, 0]"]
    K1 --> K2["Sau cột 2<br/>[1, 2, 3, 0]"]
    K2 --> K3["Sau cột 3<br/>[1, 4, 5, 6]"]
```

### Các bước giải

1. Điền `count[k][c]` bằng cách duyệt mọi từ và mọi cột.
2. Khởi tạo `dp[0] = 1`, các ô còn lại bằng 0.
3. Với mỗi cột `k`, với `j` từ `min(k + 1, len(target))` giảm về 1: `dp[j] = (dp[j] + dp[j-1]·count[k][target[j-1]]) mod 10⁹+7`.
4. Trả về `dp[len(target)]`.

### Độ phức tạp

- **Thời gian:** O(W·L + L·T), với W số từ, L độ dài mỗi từ, T độ dài xâu đích: một lượt đếm và một lượt DP.
- **Bộ nhớ:** O(26·L + T) cho bảng đếm và mảng `dp`.

### Sau bài này bạn nên biết

- **Nén trạng thái:** khi chi tiết nào đó (ở đây là "từ nào") không ảnh hưởng tới tương lai, gộp nó thành một hệ số đếm.
- Vòng lặp `j` **ngược** trên mảng một chiều đảm bảo mỗi "vật phẩm" (cột) chỉ dùng một lần; vòng xuôi sẽ cho phép dùng lại và đếm sai.
- Cận trên `min(k + 1, T)`: sau `k + 1` cột không thể ghép quá `k + 1` chữ, giúp bỏ bớt việc thừa.
- Tràn số: `dp[j-1]` gần 10⁹ nhân với số từ (tối đa 1000) vượt quá 32 bit; dùng `long` trong C#. Trong JavaScript tích vẫn dưới 2⁵³ nên chính xác.

### Bài nâng cao gợi ý

- [115. Distinct Subsequences](#p0115): bài gốc đếm số lần một xâu xuất hiện như dãy con.
- [940. Distinct Subsequences II](#p0940): đếm dãy con khác nhau, cần xử lý trùng lặp.
- [1155. Number of Dice Rolls With Target Sum](#p1155): đếm số cách với mỗi bước có nhiều lựa chọn, cùng phong cách DP lấy dư.
- [416. Partition Equal Subset Sum](#p0416): luyện mẹo balo 0/1 với vòng lặp ngược.

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Array, Dynamic Programming, String)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, String)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Dynamic Programming, String)
- [474. Ones and Zeroes](#p0474) (Array, Dynamic Programming, String)
- [691. Stickers to Spell Word](#p0691) (Array, Dynamic Programming, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, String)

---

## <a id="p1643"></a>1643. Kth Smallest Instructions

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Combinatorics · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-smallest-instructions/) · [Lời giải 4 ngôn ngữ](../../hard/1643-kth-smallest-instructions/)

### Bài toán hỏi gì

Một con đường đi từ ô góc trên bên trái tới ô đích chỉ gồm các bước sang phải (`H`) và bước xuống (`V`). Nếu xếp mọi chuỗi bước hợp lệ theo thứ tự từ điển, hãy trả về chuỗi đứng thứ `k` (đếm từ 1).

### Cách nghĩ

- **Ngây thơ:** sinh hết mọi chuỗi rồi sắp xếp. Với đích `(15, 15)` có `C(30, 15) ≈ 155 triệu` chuỗi: không thể.
- **Nhìn lại cấu trúc:** mọi chuỗi có đúng `h` chữ `H` và `v` chữ `V`. Vì `H < V`, mọi chuỗi bắt đầu bằng `H` đứng **trước** mọi chuỗi bắt đầu bằng `V`. Thứ tự từ điển chia danh sách thành hai khối liền nhau theo ký tự đầu tiên.
- **Câu hỏi then chốt:** khối bắt đầu bằng `H` có bao nhiêu chuỗi? Sau khi đặt `H`, còn `h - 1` chữ `H` và `v` chữ `V` xếp tùy ý: `C(h - 1 + v, v)` chuỗi. Ta không cần liệt kê khối, chỉ cần **đếm** nó.
- Nếu `k` nằm trong khối đó thì ký tự đầu là `H`; nếu không, ký tự đầu là `V` và ta "nhảy qua" cả khối bằng cách trừ kích thước khối khỏi `k`. Lặp lại cho vị trí kế tiếp: mỗi bước thu hẹp bài toán còn một chữ cái ít hơn.
- Đây là mẫu **"xây đáp án thứ k từng ký tự bằng đếm"**, giống hệt cách tìm hoán vị thứ k.

### Kiến thức cần có trước

- Tổ hợp `C(n, r)` và tam giác Pascal: `C(n, r) = C(n-1, r-1) + C(n-1, r)`.
- Số đường đi trên lưới chỉ đi phải/xuống: [62. Unique Paths](#p0062).
- Thứ tự từ điển của chuỗi.

### Ý tưởng và sơ đồ

Với đích `[2, 3]` (2 bước xuống, 3 bước phải), có `C(5, 2) = 10` chuỗi. Tìm chuỗi thứ `k = 7`:

```mermaid
flowchart TD
    S["h = 3, v = 2, k = 7"] --> A{"Khối bắt đầu bằng H:<br/>C(4, 2) = 6 chuỗi.<br/>k ≤ 6?"}
    A -- "Không: viết V, k = 7 - 6 = 1" --> B["h = 3, v = 1, k = 1"]
    B --> C{"Khối H: C(3, 1) = 3.<br/>k ≤ 3?"}
    C -- "Có: viết H" --> D["h = 2, v = 1"]
    D --> E{"Khối H: C(2, 1) = 2. k ≤ 2?"}
    E -- "Có: viết H" --> F["h = 1, v = 1"]
    F --> G{"Khối H: C(1, 1) = 1. k ≤ 1?"}
    G -- "Có: viết H" --> H["h = 0: phần còn lại là V"]
    H --> R(["Đáp án: VHHHV"])
```

Hình dung danh sách đã sắp xếp như một cây quyết định: mỗi tầng chọn một ký tự, và kích thước nhánh trái (`H`) cho biết `k` rơi vào nhánh nào.

```mermaid
flowchart LR
    T["10 chuỗi"] --> L["Bắt đầu bằng H<br/>thứ hạng 1..6"]
    T --> Rr["Bắt đầu bằng V<br/>thứ hạng 7..10"]
    Rr --> RL["VH...<br/>thứ hạng 7..9"]
    Rr --> RR["VV...<br/>thứ hạng 10"]
```

### Các bước giải

1. Đặt `v = destination[0]`, `h = destination[1]`; dựng tam giác Pascal tới `h + v` (tối đa 30 hàng).
2. Khi còn ký tự cần viết:
   - Nếu `h = 0`, viết `V` (chỉ còn bước xuống).
   - Ngược lại tính `c = C(h - 1 + v, v)`. Nếu `k ≤ c`, viết `H` và giảm `h`; nếu không, `k -= c`, viết `V` và giảm `v`.
3. Trả về chuỗi đã xây.

### Độ phức tạp

- **Thời gian:** O((h + v)²) để dựng tam giác Pascal, O(h + v) để xây đáp án.
- **Bộ nhớ:** O((h + v)²) cho tam giác (có thể dùng công thức tính trực tiếp để giảm).

### Sau bài này bạn nên biết

- Mẫu **"phần tử thứ k theo thứ tự từ điển"**: ở mỗi vị trí, đếm số đáp án bắt đầu bằng lựa chọn nhỏ nhất; nếu `k` lớn hơn thì trừ đi và thử lựa chọn tiếp theo.
- Đếm thay vì liệt kê: tổ hợp cho kích thước của cả một khối trong O(1).
- Cẩn thận chỉ số: `k` đếm từ 1, nên điều kiện là `k ≤ c` chứ không phải `k < c`.
- Giá trị lớn nhất `C(30, 15) = 155 117 520` vừa số nguyên 32 bit, nhưng nếu đích lớn hơn phải dùng 64 bit.

### Bài nâng cao gợi ý

- [60. Permutation Sequence](05-toan-va-bit.md#p0060): hoán vị thứ k, cùng kỹ thuật "đếm khối rồi nhảy qua" với giai thừa thay cho tổ hợp.
- [62. Unique Paths](#p0062): đếm số đường đi trên lưới, nền tảng cho công thức `C(h + v, v)`.
- [440. K-th Smallest in Lexicographical Order](16-cay-tien-to-trie.md#p0440): tìm số thứ k theo thứ tự từ điển bằng cách đếm kích thước cây con.

### Bài liên quan (cùng tag)

- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](05-toan-va-bit.md#p1467) (Array, Combinatorics, Dynamic Programming, Math)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Combinatorics, Dynamic Programming, Math)
- [1735. Count Ways to Make Array With Product](05-toan-va-bit.md#p1735) (Array, Combinatorics, Dynamic Programming, Math)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Combinatorics, Dynamic Programming, Math)
- [62. Unique Paths](#p0062) (Combinatorics, Dynamic Programming, Math)
- [313. Super Ugly Number](17-sap-xep-heap-chia-de-tri.md#p0313) (Array, Dynamic Programming, Math)

---

## <a id="p1655"></a>1655. Distribute Repeating Integers

**Độ khó:** Khó · **Tag:** Array, Hash Table, Dynamic Programming, Backtracking, Bit Manipulation, Counting, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/distribute-repeating-integers/) · [Lời giải 4 ngôn ngữ](../../hard/1655-distribute-repeating-integers/)

### Bài toán hỏi gì

Có một mảng số với tối đa 50 giá trị khác nhau, và tối đa 10 khách hàng, mỗi khách muốn một số lượng bản sao **cùng một giá trị**. Hỏi có thể phục vụ tất cả khách cùng lúc hay không.

### Cách nghĩ

- **Giá trị cụ thể không quan trọng:** chỉ cần biết mỗi giá trị có bao nhiêu bản sao. Bài toán thành: có các "thùng" với sức chứa `c₁, c₂, ...` và các "món hàng" kích thước `q₁, ..., q_m`; xếp mọi món vào thùng sao cho không thùng nào quá tải.
- **Quay lui:** thử đặt từng khách vào từng thùng. Với 10 khách và 50 thùng, cây tìm kiếm rất lớn nếu không cắt tỉa khéo.
- **Dấu hiệu bitmask:** số khách nhỏ (`m ≤ 10`), nên mọi **tập khách** biểu diễn được bằng một mặt nạ 10 bit, chỉ 1024 tập. Đó là gợi ý mạnh cho **quy hoạch động trên tập con**.
- **Trạng thái:** `ok[mask]` = các khách trong `mask` có thể được phục vụ bằng những thùng đã xét. Khi xét thêm thùng có sức chứa `c`, một `mask` trở thành khả thi nếu có một tập con khác rỗng `sub` của nó với tổng nhu cầu `need[sub] ≤ c` (giao cả `sub` cho thùng này) và phần còn lại `mask ^ sub` đã khả thi từ trước.
- **Cắt bớt thùng:** mỗi khách chỉ dùng một thùng, nên nhiều nhất `m` thùng được dùng. Thay một thùng nhỏ bằng một thùng lớn chưa dùng không bao giờ làm hỏng phương án, nên chỉ cần giữ `m` thùng lớn nhất.

### Kiến thức cần có trước

- Phép toán bit, biểu diễn tập con bằng mặt nạ.
- Duyệt mọi tập con của một mặt nạ: `sub = (sub - 1) & mask`.
- Quay lui chia tập: [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698).

### Ý tưởng và sơ đồ

Chuyển trạng thái khi thêm một thùng sức chứa `c`:

```mermaid
flowchart TD
    M["Xét mask"] --> S["Duyệt sub là tập con khác rỗng của mask"]
    S --> Q{"need[sub] ≤ c<br/>và ok[mask ^ sub]?"}
    Q -- "Có" --> T["newOk[mask] = true"]
    Q -- "Không" --> NX["Thử sub kế tiếp"]
    NX --> S
```

Ví dụ `nums = [1, 1, 2, 2]`, `quantity = [2, 2]`: hai thùng sức chứa 2, mặt nạ 2 bit.

```mermaid
flowchart LR
    A["Ban đầu:<br/>ok = {00}"] -- "Thùng 1, c = 2:<br/>need[01] = 2, need[10] = 2, need[11] = 4" --> B["ok = {00, 01, 10}"]
    B -- "Thùng 2, c = 2:<br/>mask 11 = sub 10 + phần còn lại 01" --> C["ok = {00, 01, 10, 11}"]
    C --> R(["ok[11] đúng: phục vụ được"])
```

Bảng `need` tính nhanh nhờ bit thấp nhất: `need[mask] = need[mask bỏ bit thấp] + quantity[vị trí bit đó]`.

### Các bước giải

1. Tính `need[mask]` cho mọi mặt nạ.
2. Đếm số bản sao của từng giá trị, sắp giảm dần, giữ `m` giá trị đầu.
3. `ok[0] = true`. Với mỗi sức chứa `c`, tạo bảng mới: `mask` khả thi nếu đã khả thi, hoặc tồn tại `sub ⊆ mask` khác rỗng với `need[sub] ≤ c` và `ok[mask ^ sub]`.
4. Trả về `ok[full]` (dừng sớm nếu đã đúng).

### Độ phức tạp

- **Thời gian:** O(m · 3^m): tổng số cặp (mặt nạ, tập con) là 3^m ≈ 59 nghìn, lặp cho tối đa `m` thùng.
- **Bộ nhớ:** O(2^m).

### Sau bài này bạn nên biết

- Khi một phía có **rất ít phần tử** (≤ 15 đến 20), dùng bitmask cho phía đó và duyệt tuần tự phía còn lại.
- Mẫu **"giao trọn một tập con cho tài nguyên hiện tại"** với duyệt tập con cho độ phức tạp 3^m, không phải 4^m.
- Lập luận trao đổi (thùng lớn tốt hơn thùng nhỏ) giúp cắt bớt đầu vào trước khi chạy DP.

### Bài nâng cao gợi ý

- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698): chia tập thành các nhóm bằng nhau, giải bằng quay lui hoặc bitmask.
- [473. Matchsticks to Square](09-quay-lui.md#p0473): trường hợp riêng với 4 nhóm, cùng kỹ thuật.
- [1723. Find Minimum Time to Finish All Jobs](09-quay-lui.md#p1723): giao tập con công việc cho từng người, DP trên tập con với duyệt `sub`.
- [1986. Minimum Number of Work Sessions to Finish the Tasks](09-quay-lui.md#p1986): bitmask DP xếp việc vào các phiên có sức chứa giới hạn.

### Bài liên quan (cùng tag)

- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Backtracking, Bit Manipulation, Bitmask, Counting, Dynamic Programming, Hash Table)
- [691. Stickers to Spell Word](#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Bit Manipulation, Bitmask, Counting, Dynamic Programming, Hash Table)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1659"></a>1659. Maximize Grid Happiness

**Độ khó:** Khó · **Tag:** Dynamic Programming, Bit Manipulation, Memoization, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-grid-happiness/) · [Lời giải 4 ngôn ngữ](../../hard/1659-maximize-grid-happiness/)

### Bài toán hỏi gì

Cho lưới `m x n` nhỏ (tối đa 5 x 5), một số người hướng nội và một số người hướng ngoại (không bắt buộc xếp hết). Người hướng nội được 120 điểm và mất 30 cho mỗi hàng xóm (ô kề cạnh có người); người hướng ngoại được 40 điểm và thêm 20 cho mỗi hàng xóm. Tìm cách xếp cho tổng điểm lớn nhất.

### Cách nghĩ

- **Ngây thơ:** mỗi ô có 3 trạng thái (trống, hướng nội, hướng ngoại), thử hết là 3^25 khả năng, quá lớn.
- **Quan sát cục bộ:** điểm số chỉ phụ thuộc vào **các cặp ô kề nhau**. Nếu điền lưới theo thứ tự từng ô (hàng trước, cột sau), khi quyết định ô hiện tại thì các hàng xóm đã quyết định chỉ là ô **bên trên** và ô **bên trái**.
- **Cần nhớ gì?** Ô bên trên cách đúng `n` bước về trước, ô bên trái cách 1 bước. Vậy chỉ cần nhớ trạng thái của **n ô vừa điền gần nhất**: một "đường biên" (profile) dài n. Mỗi ô 3 trạng thái nên mã hóa bằng một **số hệ cơ số 3**, tối đa 3^5 = 243 giá trị.
- Trạng thái DP: (vị trí ô, profile, số hướng nội còn lại, số hướng ngoại còn lại). Số trạng thái khoảng 25 x 243 x 7 x 7 ≈ 300 nghìn, mỗi trạng thái 3 lựa chọn: hoàn toàn chạy được.
- **Tính điểm cặp một lần:** khi đặt người thứ hai của một cặp kề, cộng thay đổi của **cả hai người**: hướng nội + hướng nội: -60; hướng nội + hướng ngoại: -30 + 20 = -10; hướng ngoại + hướng ngoại: +40. Như vậy không cần quay lại sửa điểm của ô cũ.
- Đây là kỹ thuật **DP theo đường biên** (broken profile DP), dùng cho lưới hẹp mà các ràng buộc chỉ nằm giữa ô kề nhau.

### Kiến thức cần có trước

- Quy hoạch động có ghi nhớ (memoization), ví dụ [70. Climbing Stairs](#p0070).
- DP bitmask, mã hóa tập trạng thái thành số nguyên; ở đây mở rộng sang cơ số 3.
- Duyệt lưới theo thứ tự hàng, đổi chỉ số `pos` thành (hàng, cột) bằng `pos / n`, `pos % n`.

### Ý tưởng và sơ đồ

Profile của n ô gần nhất trượt theo từng ô. Với `n = 3`, khi tới ô `pos`, ba chữ số cơ số 3 của mask lần lượt là ô `pos - 3` (ngay bên trên), `pos - 2`, `pos - 1` (bên trái):

```mermaid
flowchart LR
    M["mask = [trên, ..., trái]"] --> U["up = mask / 3^(n-1)"]
    M --> L["left = mask % 3<br/>(bằng 0 nếu ở cột đầu)"]
    U --> G["điểm = base(t) + pair(t, up) + pair(t, left)"]
    L --> G
    G --> N["mask mới = (mask * 3 + t) % 3^n"]
```

Cây quyết định tại một ô:

```mermaid
flowchart TD
    S["dfs(pos, mask, ic, ec)"] --> Q{"hết ô hoặc<br/>hết người?"}
    Q -- "Có" --> Z(["0"])
    Q -- "Không" --> E["để trống<br/>dfs(pos+1, mask*3 % 3^n, ic, ec)"]
    Q -- "Không" --> I["đặt hướng nội (nếu ic > 0)<br/>120 + pair với trên, trái"]
    Q -- "Không" --> X["đặt hướng ngoại (nếu ec > 0)<br/>40 + pair với trên, trái"]
    E --> B(["lấy max của các nhánh"])
    I --> B
    X --> B
```

Bảng `pair` (thay đổi tổng của cả hai người khi kề nhau): trống với bất kỳ: 0; nội–nội: -60; nội–ngoại: -10; ngoại–ngoại: +40.

### Các bước giải

1. Định nghĩa `base = [0, 120, 40]` và bảng `pair` như trên.
2. `dfs(pos, mask, ic, ec)`: nếu đã hết ô hoặc hết người thì trả 0.
3. Lấy `up` là chữ số cao nhất của mask, `left` là chữ số thấp nhất (0 nếu `pos` ở cột đầu).
4. Thử để trống; thử đặt hướng nội nếu còn; thử đặt hướng ngoại nếu còn; mỗi lựa chọn đẩy trạng thái mới vào mask.
5. Ghi nhớ kết quả theo bộ (pos, mask, ic, ec) và trả về giá trị lớn nhất.

### Độ phức tạp

- **Thời gian:** O(m·n·3^n·I·E), khoảng 300 nghìn trạng thái, mỗi trạng thái O(1).
- **Bộ nhớ:** cùng cỡ cho bảng ghi nhớ.

### Sau bài này bạn nên biết

- **DP đường biên:** khi điền lưới từng ô và ràng buộc chỉ giữa ô kề, chỉ cần nhớ n ô gần nhất, không cần cả hàng trước lẫn hàng hiện tại tách rời.
- Mask không bắt buộc là nhị phân: 3 trạng thái mỗi ô thì dùng **cơ số 3**.
- **Tính điểm theo cặp** khi phần tử thứ hai xuất hiện giúp DP không phải "nhìn về tương lai".
- Chú ý cột đầu tiên: chữ số "bên trái" trong mask thật ra là ô cuối của hàng trước, phải bỏ qua.
- "Không bắt buộc xếp hết" nghĩa là lựa chọn để trống luôn có mặt, và điều kiện dừng gồm cả "hết người".

### Bài nâng cao gợi ý

- [1349. Maximum Students Taking Exam](#p1349): DP theo hàng với bitmask, ràng buộc giữa ô kề và chéo.
- [1931. Painting a Grid With Three Different Colors](#p1931): cũng là profile cơ số 3 trên lưới hẹp, đếm số cách tô màu.
- [51. N-Queens](09-quay-lui.md#p0051): quay lui trên bàn cờ với ràng buộc giữa các ô, nền tảng trước khi học DP trạng thái.

### Bài liên quan (cùng tag)

- [464. Can I Win](#p0464) (Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [638. Shopping Offers](#p0638) (Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [691. Stickers to Spell Word](#p0691) (Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [1815. Maximum Number of Groups Getting Fresh Donuts](#p1815) (Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [397. Integer Replacement](05-toan-va-bit.md#p0397) (Bit Manipulation, Dynamic Programming, Memoization)

---

## <a id="p1671"></a>1671. Minimum Number of Removals to Make Mountain Array

**Độ khó:** Khó · **Tag:** Array, Binary Search, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/) · [Lời giải 4 ngôn ngữ](../../hard/1671-minimum-number-of-removals-to-make-mountain-array/)

### Bài toán hỏi gì

Xóa ít phần tử nhất khỏi một mảng để phần còn lại (giữ nguyên thứ tự) trở thành một "ngọn núi": tăng ngặt tới một đỉnh rồi giảm ngặt, và mỗi sườn có ít nhất một phần tử ngoài đỉnh. Trả về số phần tử phải xóa.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con để giữ lại, kiểm tra từng tập có phải núi không: O(2ⁿ · n), không khả thi.
- **Đổi góc nhìn:** "xóa ít nhất" tương đương "**giữ lại nhiều nhất**". Đáp án là `n - (độ dài dãy con núi dài nhất)`.
- **Cố định đỉnh:** nếu biết đỉnh nằm ở chỉ số `i`, núi dài nhất qua đỉnh đó gồm hai phần **độc lập**: một dãy con tăng ngặt kết thúc tại `i` ở bên trái, và một dãy con giảm ngặt bắt đầu tại `i` ở bên phải. Hai bên không ảnh hưởng nhau vì mọi phần tử của cả hai sườn đều nhỏ hơn `nums[i]`.
- Vậy với mỗi `i` ta cần `up[i]` = độ dài dãy con tăng dài nhất (LIS) **kết thúc tại** `i`, và `down[i]` = độ dài dãy con giảm dài nhất **bắt đầu tại** `i`. `down` chính là LIS trên mảng đảo ngược, rồi đảo lại kết quả.
- Núi qua đỉnh `i` dài `up[i] + down[i] - 1` (đỉnh tính một lần). **Bẫy:** đỉnh chỉ hợp lệ khi `up[i] > 1` và `down[i] > 1`; nếu một bên bằng 1 thì sườn đó rỗng, đó chỉ là dãy đơn điệu chứ không phải núi.
- Tính LIS cho mọi vị trí bằng DP O(n²) là đủ với n ≤ 1000, nhưng dùng mảng `tails` với tìm kiếm nhị phân thì được O(n log n), và vị trí chèn của `nums[i]` vào `tails` cộng một chính là `up[i]`.

### Kiến thức cần có trước

- Dãy con tăng dài nhất: [300. Longest Increasing Subsequence](#p0300), đặc biệt phiên bản `tails` + tìm kiếm nhị phân.
- Tìm kiếm nhị phân cận dưới (lower bound) để giữ tính **tăng ngặt**.
- Kỹ thuật tính một đại lượng từ trái sang và từ phải sang rồi ghép lại tại mỗi điểm ([135. Candy](11-tham-lam.md#p0135), [42. Trapping Rain Water](02-hai-con-tro.md#p0042)).

### Ý tưởng và sơ đồ

Với `nums = [2, 1, 1, 5, 6, 2, 3, 1]`:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| nums | 2 | 1 | 1 | 5 | 6 | 2 | 3 | 1 |
| up | 1 | 1 | 1 | 2 | 3 | 2 | 3 | 1 |
| down | 2 | 1 | 1 | 3 | 3 | 2 | 2 | 1 |

Đỉnh tốt nhất là `i = 4` (giá trị 6): `up = 3` (ví dụ `1, 5, 6`), `down = 3` (`6, 3, 1`), núi dài `3 + 3 - 1 = 5`, nên phải xóa `8 - 5 = 3` phần tử.

```mermaid
flowchart LR
    subgraph L["Sườn trái: LIS kết thúc tại đỉnh"]
        A["1"] --> B["5"] --> P["6 (đỉnh)"]
    end
    subgraph R["Sườn phải: dãy giảm bắt đầu tại đỉnh"]
        P --> C["3"] --> D["1"]
    end
```

Cách mảng `tails` cho ra `up[i]` (tăng ngặt nên dùng cận dưới):

```mermaid
flowchart TD
    X["Đọc nums[i] = x"] --> Q{"Tìm vị trí pos đầu tiên<br/>với tails[pos] ≥ x"}
    Q --> U["tails[pos] = x<br/>(thêm vào cuối nếu pos = len)"]
    U --> V["up[i] = pos + 1"]
    V --> X
```

`tails[k]` là giá trị cuối **nhỏ nhất** có thể của một dãy tăng dài `k + 1`. Vì `x` đứng ngay sau `tails[pos - 1] < x`, ta có một dãy tăng dài `pos + 1` kết thúc tại `x`, và không thể dài hơn.

### Các bước giải

1. Tính `up` bằng LIS với `tails` và tìm kiếm nhị phân trên `nums`.
2. Tính `down` bằng cùng hàm trên `nums` đảo ngược, rồi đảo kết quả.
3. Với mỗi chỉ số `i` mà `up[i] > 1` và `down[i] > 1`, cập nhật `best = max(best, up[i] + down[i] - 1)`.
4. Trả về `n - best`.

### Độ phức tạp

- **Thời gian:** O(n log n): hai lượt LIS, mỗi phần tử một lần tìm kiếm nhị phân.
- **Bộ nhớ:** O(n) cho `up`, `down` và `tails`.

### Sau bài này bạn nên biết

- "Xóa ít nhất" thường đổi được thành "giữ nhiều nhất", một bài toán tối ưu quen thuộc hơn.
- Cấu trúc **hai phía quanh một điểm cố định**: tính đáp án tốt nhất từ trái tới mỗi điểm và từ phải tới mỗi điểm, rồi ghép.
- LIS với `tails` không chỉ cho độ dài tổng mà còn cho độ dài kết thúc tại **từng** vị trí.
- Phân biệt tăng ngặt (cận dưới, `bisect_left`) và không giảm (cận trên, `bisect_right`).
- Đừng quên điều kiện cả hai sườn khác rỗng; thiếu nó sẽ đếm cả dãy đơn điệu là núi.

### Bài nâng cao gợi ý

- [300. Longest Increasing Subsequence](#p0300): nền tảng của cả bài; luyện kỹ phiên bản O(n log n).
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845): núi nhưng là **đoạn liên tiếp**, giải bằng hai lượt trái/phải hoặc hai con trỏ.
- [941. Valid Mountain Array](02-hai-con-tro.md#p0941): bản dễ, chỉ kiểm tra một mảng có phải núi không.
- [354. Russian Doll Envelopes](#p0354): LIS hai chiều, cần sắp xếp khéo trước khi chạy LIS.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Binary Search, Dynamic Programming, Greedy)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (Array, Dynamic Programming, Greedy)
- [300. Longest Increasing Subsequence](#p0300) (Array, Binary Search, Dynamic Programming)
- [354. Russian Doll Envelopes](#p0354) (Array, Binary Search, Dynamic Programming)

---

## <a id="p1681"></a>1681. Minimum Incompatibility

**Độ khó:** Khó · **Tag:** Array, Hash Table, Dynamic Programming, Bit Manipulation, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-incompatibility/) · [Lời giải 4 ngôn ngữ](../../hard/1681-minimum-incompatibility/)

### Bài toán hỏi gì

Chia một mảng (tối đa 16 số) thành `k` nhóm có cùng kích thước, sao cho trong mỗi nhóm không có hai số bằng nhau. "Độ bất tương thích" của một nhóm là hiệu giữa số lớn nhất và nhỏ nhất của nhóm. Tìm tổng độ bất tương thích nhỏ nhất, hoặc trả về -1 nếu không chia được.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia n phần tử vào k nhóm. Số cách chia là con số khổng lồ (với n = 16, k = 2 đã là C(16, 8) / 2 ≈ 6435 cách, nhưng với k = 4 hay 8 thì lên tới hàng triệu, còn quay lui không cắt tỉa thì đếm cùng một cách chia nhiều lần theo các thứ tự khác nhau).
- **Tín hiệu quan trọng:** n ≤ 16. Đây gần như là lời mời dùng **bitmask**: mỗi tập chỉ số là một số nguyên ≤ 2¹⁶, ta có thể liệt kê cả 65 536 tập.
- **Tách bài toán làm hai tầng:**
  1. *Nhóm nào hợp lệ, giá bao nhiêu?* Một nhóm là một mask có đúng `n / k` bit, các giá trị đôi một khác nhau; giá = max - min. Tính trước cho mọi mask.
  2. *Ghép các nhóm thế nào cho rẻ nhất?* `dp[mask]` = chi phí nhỏ nhất để phủ đúng các chỉ số trong `mask` bằng các nhóm trọn vẹn.
- **Câu hỏi then chốt để không đếm trùng:** một cách chia là một **tập** các nhóm, không có thứ tự. Nếu cho phép thêm nhóm bất kỳ, cùng một cách chia sẽ được dựng theo k! thứ tự. Mẹo: nhóm tiếp theo **bắt buộc chứa chỉ số trống nhỏ nhất**. Khi đó mỗi cách chia chỉ có đúng một thứ tự dựng, và ta chỉ cần duyệt các nhóm hợp lệ có bit thấp nhất đúng bằng chỉ số đó (lưu sẵn theo `byLow`).
- **Cắt nhanh:** nếu một giá trị xuất hiện hơn `k` lần thì theo nguyên lý chuồng bồ câu, hai bản của nó phải chung nhóm, trả về -1. Nếu mỗi nhóm chỉ một phần tử, đáp án là 0.

### Kiến thức cần có trước

- Biểu diễn tập hợp bằng bitmask, `mask & -mask` lấy bit thấp nhất, đếm số bit.
- Quy hoạch động trên tập con (bitmask DP).
- Kỹ thuật "luôn mở rộng từ phần tử nhỏ nhất chưa dùng" để tránh hoán vị trùng, như khi sinh tổ hợp ở [77. Combinations](09-quay-lui.md#p0077).
- Nguyên lý chuồng bồ câu.

### Ý tưởng và sơ đồ

Hai tầng của lời giải:

```mermaid
flowchart TD
    A["Kiểm tra nhanh:<br/>nhóm cỡ 1 → 0<br/>giá trị lặp hơn k lần → -1"] --> B["Tầng 1: duyệt mọi mask<br/>đủ n/k bit, giá trị khác nhau?"]
    B -- "Có" --> C["cost[mask] = max - min<br/>thêm vào byLow[bit thấp nhất]"]
    B -- "Không" --> B2["bỏ qua"]
    C --> D["Tầng 2: dp[0] = 0<br/>duyệt mask tăng dần"]
    D --> E["low = chỉ số trống nhỏ nhất của mask"]
    E --> F["với mỗi nhóm g trong byLow[low]<br/>không chồng mask:<br/>dp[mask | g] = min(..., dp[mask] + cost[g])"]
    F --> G(["Đáp án dp[full], vô cực thì -1"])
```

Ví dụ `nums = [1, 2, 1, 4]`, `k = 2` (nhóm cỡ 2, chỉ số 0..3). Các nhóm hợp lệ chứa chỉ số 0: {0,1} giá 1, {0,3} giá 3 ({0,2} không hợp lệ vì hai số 1).

```mermaid
flowchart LR
    S["dp[0000] = 0<br/>chỉ số trống nhỏ nhất: 0"] --> A["thêm {0,1}: dp[0011] = 1"]
    S --> B["thêm {0,3}: dp[1001] = 3"]
    A --> A2["trống nhỏ nhất: 2<br/>nhóm {2,3} = (1, 4), giá 3<br/>dp[1111] = 4"]
    B --> B2["trống nhỏ nhất: 1<br/>nhóm {1,2} = (2, 1), giá 1<br/>dp[1111] = min(4, 4) = 4"]
    A2 --> R(["Trả về 4"])
    B2 --> R
```

### Các bước giải

1. Nếu `n / k == 1`, trả về 0. Nếu có giá trị xuất hiện hơn `k` lần, trả về -1.
2. Duyệt mọi mask từ 1 đến `2ⁿ - 1`; giữ những mask có đúng `n / k` bit và giá trị khác nhau, lưu `cost[mask]` và đưa mask vào `byLow[bit thấp nhất]`.
3. Khởi tạo `dp[0] = 0`, còn lại vô cực. Duyệt mask tăng dần; bỏ qua mask có `dp` vô cực.
4. Với mask đang xét, tìm `low` là chỉ số trống nhỏ nhất; với mỗi nhóm `g` trong `byLow[low]` không giao `mask`, cập nhật `dp[mask | g]`.
5. Trả về `dp[full]`, hoặc -1 nếu vẫn vô cực.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n) để dựng danh sách nhóm, cộng với số mask đến được nhân số nhóm bắt đầu tại chỉ số trống nhỏ nhất; với n = 16 chạy dưới một giây kể cả bằng Python.
- **Bộ nhớ:** O(2ⁿ) cho `dp` và `cost`.

### Sau bài này bạn nên biết

- **n ≤ 16 (hoặc ≤ 20)** gần như luôn gợi ý bitmask DP.
- Khi chia thành các nhóm **không thứ tự**, hãy ép "nhóm tiếp theo chứa phần tử nhỏ nhất chưa dùng" để mỗi cách chia chỉ được dựng một lần; đây là mẹo cắt giảm mạnh nhất của dạng bài này.
- Tách "tính giá của một nhóm" khỏi "ghép các nhóm" giúp DP gọn: tầng ghép chỉ còn tra bảng.
- Đừng quên các phép kiểm tra rẻ (chuồng bồ câu, trường hợp nhóm cỡ 1) trước khi chạy phần nặng.

### Bài nâng cao gợi ý

- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698): chia thành k nhóm có tổng bằng nhau, cùng họ bitmask DP / quay lui.
- [473. Matchsticks to Square](09-quay-lui.md#p0473): trường hợp k = 4 của bài trên.
- [1723. Find Minimum Time to Finish All Jobs](09-quay-lui.md#p1723): chia việc cho k người, tối thiểu hóa nhóm nặng nhất, dùng DP trên tập con.
- [1986. Minimum Number of Work Sessions to Finish the Tasks](09-quay-lui.md#p1986): gom các việc thành ít phiên nhất, bitmask DP với giới hạn mỗi phiên.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](#p0691) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1655. Distribute Repeating Integers](#p1655) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)

---

## <a id="p1687"></a>1687. Delivering Boxes from Storage to Ports

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Segment Tree, Queue, Heap (Priority Queue), Prefix Sum, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/delivering-boxes-from-storage-to-ports/) · [Lời giải 4 ngôn ngữ](../../hard/1687-delivering-boxes-from-storage-to-ports/)

### Bài toán hỏi gì

Một con tàu phải chở các thùng hàng đến cảng **đúng theo thứ tự** đã cho. Mỗi chuyến chở tối đa `maxBoxes` thùng và tổng khối lượng tối đa `maxWeight`, xuất phát và quay về kho. Mỗi lần đi giữa hai nơi khác nhau (kho, hoặc hai cảng khác nhau) tính là một lượt đi. Tìm số lượt đi ít nhất.

### Cách nghĩ

- **Mô hình hóa:** vì giao theo thứ tự, mỗi chuyến chở một **đoạn liên tiếp** các thùng. Đoạn `j+1..i` tốn `2 + (số lần cảng đổi giữa hai thùng liền kề trong đoạn)`: một lượt từ kho ra cảng đầu, một lượt mỗi khi đổi cảng, một lượt về kho.
- **Tham lam sai:** chất đầy mỗi chuyến chưa chắc tối ưu. Có khi nên dừng sớm để chuyến sau bắt đầu đúng ở chỗ đổi cảng, tránh tách một cụm thùng cùng cảng ra hai chuyến.
- **Quy hoạch động tự nhiên:** `dp[i]` = số lượt ít nhất để giao xong `i` thùng đầu. `dp[i] = min over j (dp[j] + chi phí đoạn j+1..i)`, với `j` thỏa giới hạn số thùng và khối lượng. Trực tiếp là O(n²), quá chậm với n = 10⁵.
- **Câu hỏi then chốt:** chi phí đoạn có tách được thành phần chỉ phụ thuộc `i` và phần chỉ phụ thuộc `j` không? Có: gọi `change[t]` là số lần đổi cảng trong `t` thùng đầu, thì chi phí là `2 + change[i] - change[j+1]`. Do đó
  `dp[i] = change[i] + 2 + min (dp[j] - change[j+1])`.
- Phần cần lấy min chỉ phụ thuộc `j`, và tập `j` hợp lệ là một **cửa sổ trượt** mà cả hai đầu đều chỉ tiến về phải (thêm thùng thì `j` nhỏ nhất hợp lệ chỉ có thể tăng). Min trên cửa sổ trượt chính là việc của **hàng đợi đơn điệu**, mỗi bước O(1) khấu hao.

### Kiến thức cần có trước

- Quy hoạch động trên tiền tố của mảng.
- Tổng tiền tố (cho khối lượng và số lần đổi cảng).
- Hàng đợi đơn điệu cho min/max trên cửa sổ trượt ([239. Sliding Window Maximum](03-cua-so-truot.md#p0239)).

### Ý tưởng và sơ đồ

Công thức tách được thành hai phần:

```mermaid
flowchart LR
    C["Chi phí đoạn j+1..i<br/>= 2 + change[i] - change[j+1]"] --> P1["phần theo i:<br/>change[i] + 2"]
    C --> P2["phần theo j:<br/>g(j) = dp[j] - change[j+1]"]
    P1 --> D(["dp[i] = change[i] + 2 + min g(j)<br/>trên cửa sổ j hợp lệ"])
    P2 --> D
```

Mỗi bước `i`, hàng đợi giữ các `j` với `g(j)` tăng dần từ đầu đến cuối:

```mermaid
flowchart TD
    I["Bước i"] --> P["Đẩy j = i - 1 vào cuối<br/>trước đó bỏ các j ở cuối có g ≥ g(i - 1)"]
    P --> F{"Đầu hàng đợi vi phạm?<br/>i - j > maxBoxes hoặc<br/>khối lượng đoạn > maxWeight"}
    F -- "Có" --> X["Bỏ đầu hàng đợi"] --> F
    F -- "Không" --> D["dp[i] = g(đầu) + change[i] + 2"]
    D --> N(["Sang i + 1"])
```

Ví dụ `boxes = [[1,2],[3,3],[3,1],[3,1],[2,4]]`, `maxBoxes = 3`, `maxWeight = 6`: cảng là `1, 3, 3, 3, 2`. Tối ưu là chuyến 1 chở thùng 1 (2 lượt), chuyến 2 chở ba thùng cảng 3 (2 lượt), chuyến 3 chở thùng 5 (2 lượt), tổng 6. Cách chất đầy chuyến đầu với thùng 1 và 2 sẽ tách cụm cảng 3 và tốn hơn.

### Các bước giải

1. Đánh số thùng từ 1. Tính `weight[i]` (tổng khối lượng `i` thùng đầu) và `change[i]` (số lần cảng của thùng `t` khác thùng `t - 1`, với `2 ≤ t ≤ i`).
2. `dp[0] = 0`; định nghĩa `g(j) = dp[j] - change[j+1]`.
3. Với `i = 1..n`: đẩy `j = i - 1` vào cuối hàng đợi (bỏ các phần tử cuối có `g` không nhỏ hơn).
4. Bỏ đầu hàng đợi khi `i - j > maxBoxes` hoặc `weight[i] - weight[j] > maxWeight`.
5. `dp[i] = g(đầu) + change[i] + 2`. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số vào và ra hàng đợi tối đa một lần.
- **Bộ nhớ:** O(n) cho các mảng tiền tố, `dp` và hàng đợi.

### Sau bài này bạn nên biết

- Khi DP có dạng `dp[i] = min over j (dp[j] + cost(j, i))`, hãy thử **tách `cost` thành phần theo `i` và phần theo `j`**. Nếu tách được và tập `j` là cửa sổ trượt, hàng đợi đơn điệu đưa O(n²) về O(n).
- Phải chắc chắn cả hai đầu cửa sổ đều đơn điệu; ở đây đúng vì khối lượng không âm và giới hạn số thùng cố định.
- Đếm "số lần đổi" bằng tổng tiền tố trên các cặp liền kề là kỹ thuật hữu ích; cẩn thận chỉ số: đoạn `j+1..i` chỉ tính các cặp bên trong đoạn, nên trừ `change[j+1]` chứ không phải `change[j]`.
- Nghi ngờ tham lam "chất đầy": luôn thử phản ví dụ khi chi phí phụ thuộc vào ranh giới giữa các đoạn.

### Bài nâng cao gợi ý

- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): bài gốc của hàng đợi đơn điệu.
- [1696. Jump Game VI](07-ngan-xep.md#p1696): DP `dp[i] = nums[i] + max dp[j]` trên cửa sổ `k` bước, cùng kỹ thuật.
- [1425. Constrained Subsequence Sum](#p1425): DP với max trên cửa sổ trượt, hàng đợi đơn điệu.
- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862): hàng đợi đơn điệu trên tổng tiền tố, khó hơn vì có số âm.

### Bài liên quan (cùng tag)

- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862) (Array, Heap (Priority Queue), Monotonic Queue, Prefix Sum, Queue)
- [1425. Constrained Subsequence Sum](#p1425) (Array, Dynamic Programming, Heap (Priority Queue), Monotonic Queue, Queue)
- [1696. Jump Game VI](07-ngan-xep.md#p1696) (Array, Dynamic Programming, Heap (Priority Queue), Monotonic Queue, Queue)
- [2398. Maximum Number of Robots Within Budget](03-cua-so-truot.md#p2398) (Array, Heap (Priority Queue), Monotonic Queue, Prefix Sum, Queue)
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Heap (Priority Queue), Monotonic Queue, Queue)
- [918. Maximum Sum Circular Subarray](#p0918) (Array, Dynamic Programming, Monotonic Queue, Queue)

---

## <a id="p1690"></a>1690. Stone Game VII

**Độ khó:** Trung bình · **Tag:** Array, Math, Dynamic Programming, Minimax, Game Theory, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/stone-game-vii/) · [Lời giải 4 ngôn ngữ](../../medium/1690-stone-game-vii/)

### Bài toán hỏi gì

Hai người chơi lần lượt bỏ viên đá ở đầu trái hoặc đầu phải của một hàng đá. Người vừa đi được cộng điểm bằng **tổng các viên còn lại** sau khi bỏ. Người đi trước muốn hiệu điểm (của mình trừ của đối thủ) lớn nhất, người đi sau muốn hiệu đó nhỏ nhất. Cả hai chơi tối ưu; hỏi hiệu điểm cuối cùng.

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi nước đi bằng đệ quy minimax. Mỗi lượt có 2 lựa chọn nên có 2^n nhánh, không khả thi với n tới 1000.
- **Hai mục tiêu thực chất là một:** người đi trước tối đa hóa `A - B`, người đi sau tối thiểu hóa `A - B`, tức là tối đa hóa `B - A`. Vậy **ai đang đi cũng tối đa hóa "điểm mình trừ điểm đối thủ" tính từ bây giờ**. Đây là dạng trò chơi tổng bằng không, viết được một hàm duy nhất cho cả hai người.
- **Trạng thái:** sau mọi nước đi, đá còn lại luôn là một **đoạn liên tiếp** `i..j`. Đặt `dp[i][j]` là hiệu tốt nhất người đang đi đạt được trên đoạn đó.
- **Chuyển trạng thái:** bỏ viên `i` thì mình được `sum(i+1..j)` và đối thủ đứng trước đoạn `i+1..j`, họ sẽ đạt hiệu `dp[i+1][j]` "về phía họ", nên với mình là trừ đi. Tương tự với viên `j`:
  `dp[i][j] = max(sum(i+1..j) - dp[i+1][j], sum(i..j-1) - dp[i][j-1])`.
- **Tổng đoạn O(1)** nhờ mảng tổng tiền tố. Có O(n²) trạng thái, mỗi trạng thái O(1), vừa đủ nhanh.
- **Tiết kiệm bộ nhớ:** hàng `i` chỉ phụ thuộc hàng `i+1` và chính hàng `i` ở cột trước, nên một mảng 1 chiều là đủ.

### Kiến thức cần có trước

- Mảng tổng tiền tố để tính tổng đoạn O(1).
- Quy hoạch động trên đoạn (interval DP).
- Tư duy minimax quy về "hiệu điểm" như trong [1140. Stone Game II](#p1140) hay [486. Predict the Winner](#p0486).

### Ý tưởng và sơ đồ

Mỗi ô `dp[i][j]` lấy giá trị từ ô bên dưới (`i+1, j`) và ô bên trái (`i, j-1`):

```mermaid
flowchart TD
    C["dp[i][j]: đá i..j, người đang đi"] -- "bỏ viên i<br/>được sum(i+1..j)" --> L["dp[i+1][j]<br/>lượt của đối thủ"]
    C -- "bỏ viên j<br/>được sum(i..j-1)" --> R["dp[i][j-1]<br/>lượt của đối thủ"]
    L --> F["dp[i][j] = max(<br/>sum(i+1..j) - dp[i+1][j],<br/>sum(i..j-1) - dp[i][j-1])"]
    R --> F
```

Thứ tự tính trên mảng 1 chiều: duyệt `i` từ phải sang trái, `j` từ trái sang phải. Khi xử lý `(i, j)`, ô `dp[j]` **chưa bị ghi đè** nên còn giữ `dp[i+1][j]`, còn `dp[j-1]` **vừa được ghi** nên đã là `dp[i][j-1]`:

```mermaid
flowchart LR
    I["i = n-2 xuống 0"] --> J["j = i+1 lên n-1"]
    J --> OLD["dp[j] cũ = dp[i+1][j]"]
    J --> NEW["dp[j-1] mới = dp[i][j-1]"]
    OLD --> U["Ghi dp[j] = dp[i][j]"]
    NEW --> U
    U --> J
```

Thử tay với `[1, 100, 1]`: người đi trước bỏ một viên 1 và được 101 điểm, nhưng người đi sau bỏ viên 1 còn lại và được 100 điểm, rồi người đi trước bỏ viên cuối và được 0. Hiệu chỉ còn 1, đúng bằng `dp` tính ra. Điểm lớn ở lượt đầu không có nghĩa là thắng đậm: phải luôn trừ đi phần đối thủ giành lại.

### Các bước giải

1. Tính `prefix` với `prefix[k+1] = prefix[k] + stones[k]`.
2. Khởi tạo `dp` toàn 0 (đoạn một viên: bỏ đi thì không còn gì, điểm 0).
3. Với `i` từ `n-2` về `0`, với `j` từ `i+1` đến `n-1`: tính hai lựa chọn theo công thức trên và gán `dp[j]` bằng giá trị lớn hơn.
4. Trả về `dp[n-1]`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi cặp `(i, j)` xử lý O(1).
- **Bộ nhớ:** O(n) cho mảng tiền tố và một hàng DP.

### Sau bài này bạn nên biết

- Trò chơi hai người tổng bằng không: thay vì theo dõi điểm từng người, hãy tính **hiệu điểm của người đang đi**; công thức trở thành "lấy được trừ đi phần tốt nhất của đối thủ".
- Khi lựa chọn luôn là "lấy ở hai đầu", trạng thái là một **đoạn** `i..j` và DP tính theo độ dài đoạn hoặc theo `i` giảm dần.
- Nén DP 2 chiều về 1 chiều đòi hỏi xác định chính xác ô nào là "cũ", ô nào là "mới" ở thời điểm đọc.
- Đọc kỹ cách tính điểm: ở đây điểm là tổng phần **còn lại**, không phải viên vừa bỏ, nên khác với [877. Stone Game](#p0877).

### Bài nâng cao gợi ý

- [877. Stone Game](#p0877): phiên bản gốc, cùng khung DP trên đoạn.
- [486. Predict the Winner](#p0486): DP hiệu điểm trên đoạn, điểm là viên được lấy.
- [1140. Stone Game II](#p1140): trạng thái thêm tham số `M`, chỉ lấy từ một phía.
- [1406. Stone Game III](#p1406): lấy 1-3 viên từ đầu, DP hiệu điểm một chiều.

### Bài liên quan (cùng tag)

- [486. Predict the Winner](#p0486) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [877. Stone Game](#p0877) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1140. Stone Game II](#p1140) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1406. Stone Game III](#p1406) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1872. Stone Game VIII](#p1872) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)

---

## <a id="p1691"></a>1691. Maximum Height by Stacking Cuboids

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-height-by-stacking-cuboids/) · [Lời giải 4 ngôn ngữ](../../hard/1691-maximum-height-by-stacking-cuboids/)

### Bài toán hỏi gì

Có một số khối hộp chữ nhật, mỗi khối được phép xoay tùy ý. Chọn một tập con và xếp chồng lên nhau sao cho khối ở trên có **cả ba kích thước** không lớn hơn khối ngay dưới nó. Tìm chiều cao lớn nhất của chồng khối.

### Cách nghĩ

- **Ngây thơ:** mỗi khối có 6 cách xoay, lại phải chọn tập con và thứ tự xếp. Số khả năng bùng nổ theo cấp giai thừa nhân lũy thừa, không thể duyệt hết.
- **Quan sát 1: luôn dựng cạnh dài nhất làm chiều cao.** Sắp ba cạnh mỗi khối thành `a <= b <= c`. Một kết quả quen thuộc: nếu khối X đặt được lên khối Y theo *một* cách xoay nào đó, thì khi cả hai đều được sắp tăng dần, từng thành phần của X vẫn `<=` thành phần tương ứng của Y. Vậy chuẩn hóa này không làm mất chồng hợp lệ nào, mà còn cho mỗi khối chiều cao lớn nhất có thể (`c`).
- **Quan sát 2: sắp xếp danh sách khối.** Sau khi mỗi khối là bộ `(a, b, c)` đã sắp, sắp cả danh sách theo thứ tự từ điển. Nếu X đặt được lên Y thì X đứng trước Y (hoặc bằng Y). Mọi chồng hợp lệ trở thành một **dãy con** của danh sách đã sắp.
- **Từ đó:** đây là bài **dãy con tăng dài nhất** (LIS) nhưng "tăng" theo cả ba chiều và trọng số là chiều cao. Với n tới 100, DP O(n²) là thoải mái.
- **Vì sao không cần LIS O(n log n)?** Thứ tự "nhỏ hơn theo cả ba chiều" chỉ là thứ tự bộ phận; mẹo nhị phân của LIS một chiều không áp dụng trực tiếp. May là n nhỏ.

### Kiến thức cần có trước

- Dãy con tăng dài nhất bằng DP O(n²): [300. Longest Increasing Subsequence](#p0300).
- Sắp xếp bộ nhiều khóa (so sánh từ điển).
- Ý tưởng "sắp một chiều để biến bài 2-3 chiều thành bài dãy con", như trong [354. Russian Doll Envelopes](#p0354).

### Ý tưởng và sơ đồ

Quy trình chuẩn hóa rồi DP:

```mermaid
flowchart LR
    A["Mỗi khối: sắp 3 cạnh<br/>a <= b <= c"] --> B["Sắp danh sách khối<br/>theo (a, b, c)"]
    B --> C["dp[i] = chồng cao nhất<br/>có khối i ở trên cùng"]
    C --> D(["Đáp án = max dp[i]"])
```

Với ví dụ 3 khối sau khi chuẩn hóa và sắp: `[12, 23, 45]`, `[20, 45, 50]`, `[37, 53, 95]`. Khối nào cũng nằm gọn trên khối sau nó:

```mermaid
flowchart TD
    K1["[12, 23, 45]<br/>dp = 45"] -- "vừa: 12<=20, 23<=45, 45<=50" --> K2["[20, 45, 50]<br/>dp = 45 + 50 = 95"]
    K2 -- "vừa: 20<=37, 45<=53, 50<=95" --> K3["[37, 53, 95]<br/>dp = 95 + 95 = 190"]
    K1 -. "cũng vừa, nhưng 45 + 95 < 190" .-> K3
```

Công thức: `dp[i] = c_i + max(dp[j])` trên mọi `j < i` mà `a_j <= a_i`, `b_j <= b_i`, `c_j <= c_i`; nếu không có `j` nào thì `dp[i] = c_i`.

### Các bước giải

1. Với mỗi khối, sắp ba kích thước tăng dần.
2. Sắp danh sách khối theo thứ tự từ điển của bộ ba.
3. Với mỗi `i`: đặt `dp[i] = c_i`; duyệt mọi `j < i`, nếu khối `j` nằm gọn dưới khối `i` (cả ba chiều `<=`) thì cập nhật `dp[i] = max(dp[i], dp[j] + c_i)`.
4. Trả về giá trị lớn nhất trong `dp`.

### Độ phức tạp

- **Thời gian:** O(n²) cho DP, cộng O(n log n) để sắp xếp.
- **Bộ nhớ:** O(n) cho mảng `dp` (và bản sao đã chuẩn hóa).

### Sau bài này bạn nên biết

- Khi được xoay/hoán vị tự do, hãy tìm một **dạng chuẩn** (ở đây là sắp cạnh tăng dần) và chứng minh nó không làm mất nghiệm.
- **Sắp xếp trước** để mọi nghiệm hợp lệ trở thành dãy con theo thứ tự chỉ số, rồi áp dụng DP kiểu LIS.
- Khối giống hệt nhau vẫn chồng được lên nhau (điều kiện là `<=`), nên điều kiện so sánh phải dùng `<=` chứ không phải `<`.
- Trọng số của LIS ở đây là chiều cao, không phải số phần tử: khởi tạo `dp[i] = c_i`, không phải 1.

### Bài nâng cao gợi ý

- [354. Russian Doll Envelopes](#p0354): phiên bản hai chiều với bất đẳng thức chặt, dùng mẹo sắp xếp để chạy LIS O(n log n).
- [1626. Best Team With No Conflicts](#p1626): sắp theo một khóa rồi DP kiểu LIS có trọng số.
- [368. Largest Divisible Subset](#p0368): sắp xếp để quan hệ "chia hết" thành dãy con, DP O(n²) và truy vết.
- [300. Longest Increasing Subsequence](#p0300): nền tảng của cả nhóm bài này.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](#p0354) (Array, Dynamic Programming, Sorting)
- [368. Largest Divisible Subset](#p0368) (Array, Dynamic Programming, Sorting)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Sorting)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Dynamic Programming, Sorting)
- [646. Maximum Length of Pair Chain](#p0646) (Array, Dynamic Programming, Sorting)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Sorting)

---

## <a id="p1745"></a>1745. Palindrome Partitioning IV

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/palindrome-partitioning-iv/) · [Lời giải 4 ngôn ngữ](../../hard/1745-palindrome-partitioning-iv/)

### Bài toán hỏi gì

Kiểm tra xem một chuỗi có cắt được thành **đúng ba** đoạn khác rỗng, mỗi đoạn đều là palindrome hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp vị trí cắt `(i, j)`, với mỗi cặp kiểm tra ba đoạn bằng cách so ký tự hai đầu. Có O(n²) cặp, mỗi lần kiểm tra O(n), tổng O(n³): với `n = 2000` là 8·10^9 phép, quá chậm.
- **Chỗ lãng phí:** cùng một đoạn `s[i..j]` bị kiểm tra palindrome đi kiểm tra lại cho rất nhiều cặp cắt. Đây là tín hiệu để **tính trước**.
- **Quan sát quy hoạch động:** `s[i..j]` là palindrome khi hai ký tự đầu cuối bằng nhau **và** phần bên trong `s[i+1..j-1]` là palindrome (hoặc có độ dài 0, 1). Bảng `pal[i][j]` dựng được trong O(n²).
- Có bảng rồi, mỗi lần hỏi "đoạn này có phải palindrome?" chỉ mất O(1). Duyệt mọi cặp cắt O(n²) là đủ.
- Vì chỉ có **ba** đoạn, không cần DP phân đoạn tổng quát như [132. Palindrome Partitioning II](#p0132); hai vòng lặp cho hai vết cắt là đơn giản nhất.

### Kiến thức cần có trước

- Định nghĩa palindrome và kiểm tra bằng hai con trỏ.
- Bảng palindrome `pal[i][j]` theo khoảng, như trong [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) và [131. Palindrome Partitioning](09-quay-lui.md#p0131).
- Thứ tự điền bảng DP theo khoảng: `i` giảm dần, `j` tăng dần.

### Ý tưởng và sơ đồ

Sự phụ thuộc của bảng: mỗi ô cần ô "thu hẹp vào trong", nằm ở hàng dưới, cột trái. Vì vậy điền `i` từ dưới lên:

```mermaid
flowchart LR
    IN["pal[i+1][j-1]<br/>(phần bên trong)"] --> CUR["pal[i][j]"]
    EQ{"s[i] == s[j]?"} --> CUR
    CUR --> USE["Dùng O(1) khi<br/>kiểm tra vết cắt"]
```

Sau đó duyệt hai vết cắt. Với `s = "abcbdd"`:

```mermaid
flowchart TD
    A["Vết cắt 1 sau 'a'<br/>pal[0][0] đúng"] --> B["Vết cắt 2 sau 'bcb'<br/>pal[1][3] đúng"]
    B --> C["Phần cuối 'dd'<br/>pal[4][5] đúng"]
    C --> R(["true: 'a' | 'bcb' | 'dd'"])
    A --> X["Vết cắt 2 sau 'b'<br/>'b' đúng, nhưng 'cbdd' sai"]
    X --> B
```

Mẹo nhỏ: nếu đoạn đầu `s[0..i-1]` không phải palindrome thì bỏ qua cả vòng trong, tiết kiệm nhiều phép.

### Các bước giải

1. Tạo bảng `pal` kích thước `n × n`.
2. Với `i` từ `n - 1` về 0, `j` từ `i` đến `n - 1`: `pal[i][j] = (s[i] == s[j]) and (j - i < 2 or pal[i+1][j-1])`.
3. Với mỗi `i` từ 1 đến `n - 2` mà `pal[0][i-1]` đúng: thử mọi `j` từ `i` đến `n - 2`, nếu `pal[i][j]` và `pal[j+1][n-1]` cùng đúng thì trả về true.
4. Không tìm thấy thì trả về false.

### Độ phức tạp

- **Thời gian:** O(n²) cho bảng và O(n²) cho việc thử vết cắt.
- **Bộ nhớ:** O(n²) cho bảng palindrome.

### Sau bài này bạn nên biết

- Khi một kiểm tra đắt bị lặp lại trên các đoạn con, hãy **tính trước bảng cho mọi đoạn**: đổi O(n) mỗi lần thành O(1).
- Bảng palindrome theo khoảng là "viên gạch" dùng lại cho cả họ bài Palindrome Partitioning.
- Khi số phần cố định và nhỏ (ở đây là 3), duyệt trực tiếp các vết cắt thường đơn giản hơn DP phân đoạn tổng quát.
- Bẫy chỉ số: ba đoạn phải khác rỗng, nên `i >= 1` và `j <= n - 2`.

### Bài nâng cao gợi ý

- [131. Palindrome Partitioning](09-quay-lui.md#p0131): liệt kê mọi cách cắt thành các palindrome, dùng cùng bảng `pal` với quay lui.
- [132. Palindrome Partitioning II](#p0132): số vết cắt ít nhất để mọi đoạn là palindrome, DP trên bảng `pal`.
- [1278. Palindrome Partitioning III](#p1278): cắt thành đúng `k` đoạn và đổi ít ký tự nhất, DP hai chiều.
- [647. Palindromic Substrings](#p0647): đếm số đoạn palindrome, cùng kỹ thuật mở rộng hoặc bảng khoảng.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p1751"></a>1751. Maximum Number of Events That Can Be Attended II

**Độ khó:** Khó · **Tag:** Array, Binary Search, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended-ii/) · [Lời giải 4 ngôn ngữ](../../hard/1751-maximum-number-of-events-that-can-be-attended-ii/)

### Bài toán hỏi gì

Có một danh sách sự kiện, mỗi sự kiện có ngày bắt đầu, ngày kết thúc (tính cả hai đầu) và một giá trị. Chọn **không quá `k`** sự kiện sao cho không có hai sự kiện nào trùng ngày, để tổng giá trị lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con có tối đa `k` sự kiện rồi kiểm tra trùng lịch. Số tập con là hàm mũ, không thể dùng.
- **Tham lam có được không?** Chọn sự kiện giá trị lớn nhất trước có thể chặn mất hai sự kiện nhỏ hơn mà tổng lại lớn hơn. Chọn sự kiện kết thúc sớm nhất (như bài xếp lịch cổ điển) chỉ tối ưu **số lượng**, không tối ưu **giá trị**. Vậy cần quy hoạch động.
- **Câu hỏi mở khóa:** nếu xếp sự kiện theo ngày bắt đầu và đứng ở sự kiện `i`, ta chỉ có hai lựa chọn: **bỏ qua** nó (sang `i + 1`), hoặc **lấy** nó; khi lấy thì mọi sự kiện bắt đầu trước hoặc đúng ngày kết thúc của nó đều bị loại, nên ta **nhảy thẳng** tới sự kiện đầu tiên bắt đầu sau ngày đó.
- Vị trí nhảy tới tìm bằng **tìm kiếm nhị phân** trên mảng ngày bắt đầu (đã sắp xếp). Trạng thái chỉ cần hai thông tin: đang ở sự kiện nào, và còn được chọn bao nhiêu sự kiện. Đó là một bài "cái túi" trên dãy đã sắp xếp, với `n · k` trạng thái (đề giới hạn tích này khoảng 10^6).

### Kiến thức cần có trước

- Sắp xếp theo khóa và tìm kiếm nhị phân "phần tử đầu tiên lớn hơn x" (`bisect_right`): [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Quy hoạch động chọn/không chọn, ví dụ [198. House Robber](#p0198).
- Quy hoạch động với một chiều "số lần còn lại", ví dụ [123. Best Time to Buy and Sell Stock III](#p0123).

### Ý tưởng và sơ đồ

Gọi `dp[j][i]` là tổng giá trị lớn nhất khi chỉ xét các sự kiện từ `i` đến cuối và được chọn tối đa `j` sự kiện. Mỗi ô phụ thuộc vào ô bên phải cùng hàng và một ô ở hàng trên:

```mermaid
flowchart TD
    S["Ở sự kiện i, còn j lượt chọn"] --> Q{"Lấy sự kiện i?"}
    Q -- "Bỏ qua" --> A["dp[j][i+1]"]
    Q -- "Lấy" --> B["value[i] + dp[j-1][nxt[i]]<br/>nxt[i]: sự kiện đầu tiên<br/>bắt đầu sau ngày kết thúc của i"]
    A --> M(["dp[j][i] = max của hai nhánh"])
    B --> M
```

Ví dụ: sự kiện (đã sắp) `[1,2,4]`, `[2,3,1]`, `[3,4,3]`, `k = 2`. Ta có `nxt = [2, 3, 3]` (sự kiện 0 kết thúc ngày 2, sự kiện đầu tiên bắt đầu sau ngày 2 là chỉ số 2).

```mermaid
flowchart LR
    R1["Hàng j = 1<br/>i=2: 3<br/>i=1: max(3, 1) = 3<br/>i=0: max(3, 4) = 4"] --> R2["Hàng j = 2<br/>i=2: 3<br/>i=1: max(3, 1 + 0) = 3<br/>i=0: max(3, 4 + dp1[2] = 7) = 7"]
    R2 --> ANS(["Đáp án dp[2][0] = 7"])
```

Lưu ý ngày kết thúc **tính cả**: sự kiện kết thúc ngày 2 và sự kiện bắt đầu ngày 2 là trùng nhau, nên điều kiện nhảy là "bắt đầu **lớn hơn hẳn** ngày kết thúc".

### Các bước giải

1. Sắp xếp sự kiện theo ngày bắt đầu.
2. Với mỗi `i`, tìm nhị phân `nxt[i]`: chỉ số đầu tiên có ngày bắt đầu lớn hơn ngày kết thúc của `i` (không có thì là `n`).
3. Khởi tạo hàng `prev` toàn 0 (chưa được chọn sự kiện nào).
4. Lặp `k` lần: tạo hàng `cur`, đi từ phải sang trái, `cur[i] = max(cur[i+1], value[i] + prev[nxt[i]])`; rồi gán `prev = cur`.
5. Trả về `prev[0]`.

### Độ phức tạp

- **Thời gian:** O(n log n + n·k): sắp xếp, `n` lần tìm nhị phân và `n·k` ô DP, mỗi ô O(1).
- **Bộ nhớ:** O(n): chỉ giữ hai hàng DP và mảng `nxt`.

### Sau bài này bạn nên biết

- Mẫu **"sắp theo thời điểm bắt đầu + nhảy tới sự kiện tương thích kế tiếp"** biến bài chọn khoảng không chồng nhau thành DP tuyến tính.
- Khi có giới hạn "tối đa `k` lần", thêm một chiều đếm vào trạng thái và chỉ giữ hai hàng liên tiếp để tiết kiệm bộ nhớ.
- Cẩn thận ranh giới **bao gồm hai đầu**: dùng `bisect_right` (lớn hơn hẳn) chứ không phải `bisect_left`.
- Định nghĩa "tối đa `j`" (chứ không phải "đúng `j`") giúp hàng 0 toàn số 0 và không cần giá trị âm vô cùng.

### Bài nâng cao gợi ý

- [1235. Maximum Profit in Job Scheduling](#p1235): cùng mẫu nhưng không giới hạn số việc, chỉ còn DP một chiều.
- [1353. Maximum Number of Events That Can Be Attended](11-tham-lam.md#p1353): mỗi sự kiện chỉ cần dự một ngày, giải bằng tham lam với heap.
- [2054. Two Best Non-Overlapping Events](17-sap-xep-heap-chia-de-tri.md#p2054): trường hợp riêng `k = 2`, có thể làm bằng tổng tiền tố cực đại.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): phiên bản tối ưu số lượng, nơi tham lam theo ngày kết thúc là đủ.

### Bài liên quan (cùng tag)

- [354. Russian Doll Envelopes](#p0354) (Array, Binary Search, Dynamic Programming, Sorting)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Sorting)
- [1187. Make Array Strictly Increasing](#p1187) (Array, Binary Search, Dynamic Programming, Sorting)
- [1235. Maximum Profit in Job Scheduling](#p1235) (Array, Binary Search, Dynamic Programming, Sorting)
- [2008. Maximum Earnings From Taxi](#p2008) (Array, Binary Search, Dynamic Programming, Sorting)
- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035) (Array, Binary Search, Dynamic Programming, Sorting)

---

## <a id="p1755"></a>1755. Closest Subsequence Sum

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Dynamic Programming, Bit Manipulation, Meet in the Middle, Sorting, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/closest-subsequence-sum/) · [Lời giải 4 ngôn ngữ](../../hard/1755-closest-subsequence-sum/)

### Bài toán hỏi gì

Cho một mảng tối đa 40 số nguyên (có thể âm) và một giá trị `goal`. Chọn một tập con bất kỳ (kể cả rỗng) để tổng của nó gần `goal` nhất; trả về độ lệch tuyệt đối nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** liệt kê 2^40 ≈ 10^12 tập con. Quá chậm.
- **Quy hoạch động theo tổng (như bài cái túi)?** Giá trị lên tới ±10^7 nên miền tổng rộng tới hàng trăm triệu, và số tổng khác nhau có thể rất lớn. Không khả thi.
- **Dấu hiệu nhận ra:** `n ≤ 40` là một con số rất "lạ": quá lớn cho 2^n, nhưng 2^(n/2) = 2^20 ≈ 10^6 thì dễ dàng. Đây là tín hiệu kinh điển của kỹ thuật **gặp nhau ở giữa (meet in the middle)**.
- **Câu hỏi mở khóa:** một tập con của cả mảng = một tập con của **nửa trái** + một tập con của **nửa phải**. Nếu đã biết tổng trái `s`, ta chỉ cần tổng phải gần `goal - s` nhất. Câu hỏi "giá trị gần nhất với x trong một tập" được trả lời bằng **sắp xếp + tìm kiếm nhị phân**.
- Vậy thay vì 2^40 cặp, ta có 2^20 truy vấn, mỗi truy vấn O(log 2^20) = O(20).

### Kiến thức cần có trước

- Sinh tất cả tổng tập con bằng cách nhân đôi danh sách: [78. Subsets](09-quay-lui.md#p0078).
- Tìm kiếm nhị phân vị trí chèn (`bisect_left`) và kiểm tra hai phần tử kề: [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Ý tưởng ghép hai nửa để tìm tổng mục tiêu, giống [1. Two Sum](01-mang-va-bang-bam.md#p0001) nhưng tìm "gần nhất" thay vì "bằng".

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    N["nums (n <= 40)"] --> L["Nửa trái (n/2 phần tử)"]
    N --> R["Nửa phải (n - n/2 phần tử)"]
    L --> LS["Mọi tổng tập con trái<br/>tối đa 2^20 giá trị"]
    R --> RS["Mọi tổng tập con phải<br/>rồi SẮP XẾP"]
    LS --> Q["Với mỗi tổng trái s:<br/>tìm nhị phân goal - s trong RS"]
    RS --> Q
    Q --> A(["Lấy min độ lệch với hai láng giềng"])
```

Ví dụ `nums = [7, -9, 15, -2]`, `goal = -5`. Nửa trái `[7, -9]` cho tổng `{0, 7, -9, -2}`; nửa phải `[15, -2]` cho tổng đã sắp `[-2, 0, 13, 15]`.

```mermaid
flowchart LR
    A["s = 0: cần -5<br/>gần nhất -2, lệch 3"] --> B["s = 7: cần -12<br/>gần nhất -2, lệch 10"]
    B --> C["s = -9: cần 4<br/>láng giềng 0 và 13, lệch 4"]
    C --> D["s = -2: cần -3<br/>gần nhất -2, lệch 1"]
    D --> R(["Đáp án 1<br/>trái {7, -9} + phải {-2} = -4"])
```

Tập con tốt nhất là `{7, -9, -2}` với tổng `-4`, lệch 1 so với `-5`.

### Các bước giải

1. Chia `nums` thành hai nửa.
2. Sinh mọi tổng tập con của mỗi nửa: bắt đầu từ `[0]`, với mỗi phần tử `x` thêm `s + x` cho mọi `s` đã có.
3. Sắp xếp danh sách tổng của nửa phải.
4. Với mỗi tổng trái `s`, tìm nhị phân vị trí đầu tiên `≥ goal - s`; so độ lệch với phần tử tại đó và phần tử ngay trước nó.
5. Giữ độ lệch nhỏ nhất (dừng sớm nếu bằng 0) và trả về.

### Độ phức tạp

- **Thời gian:** O(2^(n/2) · n): sắp xếp 2^(n/2) tổng và 2^(n/2) lần tìm nhị phân, mỗi lần O(n/2).
- **Bộ nhớ:** O(2^(n/2)) cho hai danh sách tổng.

### Sau bài này bạn nên biết

- Ràng buộc `n` khoảng 30-40 thường gợi ý **meet in the middle**: chia đôi, liệt kê mỗi nửa, rồi ghép bằng sắp xếp + tìm nhị phân hoặc hai con trỏ.
- Khi tìm "gần nhất" bằng tìm nhị phân, luôn xét **cả hai láng giềng** của vị trí chèn.
- Đừng quên tập con rỗng (tổng 0): đáp án không bao giờ vượt `|goal|`.
- Tổng có thể vượt giới hạn `int` khi trừ với `goal`; C# dùng `long` cho an toàn.

### Bài nâng cao gợi ý

- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035): meet in the middle có thêm ràng buộc số phần tử mỗi nửa.
- [416. Partition Equal Subset Sum](#p0416): tổng tập con khi miền giá trị nhỏ, giải bằng DP thay vì liệt kê.
- [956. Tallest Billboard](#p0956): chia hai nhóm có tổng bằng nhau, cũng có lời giải meet in the middle.
- [18. 4Sum](02-hai-con-tro.md#p0018): 4Sum, ghép hai cặp là một dạng "gặp nhau ở giữa" đơn giản.

### Bài liên quan (cùng tag)

- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Meet in the Middle, Sorting, Two Pointers)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Meet in the Middle)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](#p0638) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](#p0691) (Array, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1770"></a>1770. Maximum Score from Performing Multiplication Operations

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-from-performing-multiplication-operations/) · [Lời giải 4 ngôn ngữ](../../hard/1770-maximum-score-from-performing-multiplication-operations/)

### Bài toán hỏi gì

Có mảng `nums` và mảng hệ số `multipliers` (ngắn hơn hoặc bằng). Lần lượt với từng hệ số, ta bỏ một phần tử ở **đầu hoặc cuối** `nums`, nhân nó với hệ số hiện tại và cộng vào điểm. Tìm tổng điểm lớn nhất có thể.

### Cách nghĩ

- **Tham lam thất bại:** luôn chọn đầu có tích lớn hơn không đúng, vì lựa chọn hôm nay quyết định phần tử nào còn lại cho các hệ số sau (có cả số âm, hệ số âm).
- **Thử hết:** mỗi bước 2 lựa chọn, m bước là 2^m. Quá nhiều, nhưng nhiều nhánh dẫn tới **cùng một trạng thái**.
- **Câu hỏi then chốt: cần nhớ gì để mô tả trạng thái?** Sau `i` thao tác, nếu đã lấy `left` lần từ đầu thì đã lấy `i - left` lần từ cuối. Phần còn lại của `nums` hoàn toàn xác định bởi cặp `(i, left)`: đầu đang ở `left`, cuối đang ở `n - 1 - (i - left)`.
- Vậy chỉ có O(m²) trạng thái, **không phụ thuộc n** (n có thể tới 10^5). Đây là điểm mấu chốt: nếu chọn trạng thái `(đầu, cuối)` thì sẽ có O(n²) trạng thái, quá nhiều.
- Định nghĩa `dp[i][left]` = điểm lớn nhất thu được từ thao tác `i` tới hết, khi đã lấy `left` phần tử từ đầu:
  `dp[i][left] = max(mult[i]·nums[left] + dp[i+1][left+1], mult[i]·nums[right] + dp[i+1][left])`, với `dp[m][·] = 0`.
- Hàng `i` chỉ phụ thuộc hàng `i + 1`, nên giữ một mảng một chiều là đủ.

### Kiến thức cần có trước

- Quy hoạch động: định nghĩa trạng thái, công thức chuyển, trường hợp cơ sở.
- Kỹ năng **chọn trạng thái nhỏ nhất** mô tả được tình huống: suy ra biến này từ biến kia.
- Bài lấy phần tử từ hai đầu: [1423. Maximum Points You Can Obtain from Cards](03-cua-so-truot.md#p1423).

### Ý tưởng và sơ đồ

Cây lựa chọn với `nums = [1, 2, 3]`, `multipliers = [3, 2, 1]`; các nút có cùng `(i, left)` trùng nhau và chỉ cần tính một lần:

```mermaid
flowchart TD
    A["(0, 0)<br/>còn [1,2,3]"] -- "đầu: 3×1" --> B["(1, 1)<br/>còn [2,3]"]
    A -- "cuối: 3×3" --> C["(1, 0)<br/>còn [1,2]"]
    B -- "cuối: 2×3" --> D["(2, 1)<br/>còn [2]"]
    C -- "đầu: 2×1" --> D
    C -- "cuối: 2×2" --> E["(2, 0)<br/>còn [1]"]
    B -- "đầu: 2×2" --> F["(2, 2)<br/>còn [3]"]
```

Nút `(2, 1)` đạt được bằng hai đường: đó chính là chồng lấp bài toán con mà DP khai thác. Đáp án tốt nhất: cuối 3×3, cuối 2×2, rồi 1×1, tổng 14.

Thứ tự tính bảng (từ dưới lên):

```mermaid
flowchart LR
    M["Hàng i = m<br/>toàn 0"] --> M1["Hàng i = m-1<br/>left = 0..m-1"]
    M1 --> M2["..."]
    M2 --> Z["Hàng i = 0<br/>left = 0"]
    Z --> R(["Đáp án dp[0][0]"])
```

### Các bước giải

1. Tạo mảng `dp` độ dài `m + 1` toàn 0 (hàng `i = m`).
2. Với `i` từ `m - 1` về 0: tạo hàng mới cho `left = 0..i`; tính `right = n - 1 - (i - left)` rồi lấy max của hai lựa chọn theo công thức trên.
3. Thay `dp` bằng hàng mới.
4. Trả về `dp[0]`.

### Độ phức tạp

- **Thời gian:** O(m²), không phụ thuộc độ dài `nums`.
- **Bộ nhớ:** O(m) nhờ chỉ giữ một hàng.

### Sau bài này bạn nên biết

- Khi một biến suy ra được từ các biến khác (`right` từ `i` và `left`), đừng đưa nó vào trạng thái; đây là cách cắt từ O(n²) xuống O(m²).
- Nhận diện bài **"lấy từ hai đầu"**: trạng thái thường là "đã lấy bao nhiêu từ mỗi đầu".
- DP từ dưới lên với một hàng giúp tránh tràn đệ quy và tiết kiệm bộ nhớ (memo đệ quy dễ bị quá giới hạn bộ nhớ ở bài này).
- Giá trị có thể âm, nên không khởi tạo "điểm tốt nhất" bằng 0 ở giữa chừng; công thức max hai nhánh đã xử lý đúng.

### Bài nâng cao gợi ý

- [1423. Maximum Points You Can Obtain from Cards](03-cua-so-truot.md#p1423): lấy từ hai đầu nhưng không có hệ số, giải bằng cửa sổ trượt.
- [486. Predict the Winner](#p0486): hai người lần lượt lấy từ hai đầu, DP trên đoạn.
- [877. Stone Game](#p0877): biến thể trò chơi lấy từ hai đầu.
- [1690. Stone Game VII](#p1690): DP trên đoạn với điểm phụ thuộc phần còn lại.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1771"></a>1771. Maximize Palindrome Length From Subsequences

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/) · [Lời giải 4 ngôn ngữ](../../hard/1771-maximize-palindrome-length-from-subsequences/)

### Bài toán hỏi gì

Chọn một dãy con **khác rỗng** từ `word1` và một dãy con **khác rỗng** từ `word2`, nối theo thứ tự đó sao cho được một chuỗi đối xứng (palindrome). Tìm độ dài lớn nhất, hoặc 0 nếu không làm được.

### Cách nghĩ

- **Đổi góc nhìn:** "dãy con của `word1` nối với dãy con của `word2`" chính là một **dãy con của `s = word1 + word2`**, với điều kiện phải lấy ít nhất một ký tự ở mỗi nửa.
- Nếu bỏ điều kiện đó, đây là bài kinh điển **dãy con đối xứng dài nhất** (LPS) với DP trên đoạn: `dp[i][j]` = LPS của `s[i..j]`.
- **Câu hỏi then chốt:** làm sao ép "mỗi nửa ít nhất một ký tự"? Trong một palindrome, cặp ký tự **ngoài cùng** là bằng nhau. Nếu cặp ngoài cùng có `i` nằm trong `word1` và `j` nằm trong `word2`, điều kiện tự động thỏa mãn.
- Ngược lại, mọi đáp án hợp lệ có độ dài ≥ 2 đều có cặp ngoài cùng vắt qua ranh giới: ký tự đầu thuộc `word1`, ký tự cuối thuộc `word2`, và chúng bằng nhau.
- Vậy chạy LPS bình thường, nhưng **chỉ ghi nhận đáp án** tại các ô `(i, j)` có `s[i] == s[j]`, `i < len(word1) ≤ j`. Giá trị là `dp[i+1][j-1] + 2`: phần bên trong được tự do lấy từ bất kỳ đâu.
- **Bẫy thường gặp:** tính LPS riêng của từng từ rồi ghép, hoặc lấy `dp[0][n-1]` của cả chuỗi: cả hai đều có thể cho palindrome chỉ nằm trong một từ.

### Kiến thức cần có trước

- DP trên đoạn cho dãy con đối xứng dài nhất: [516. Longest Palindromic Subsequence](#p0516).
- Phân biệt dãy con (subsequence) với chuỗi con (substring): [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005).
- Thứ tự tính bảng DP trên đoạn: `i` giảm dần, `j` tăng dần.

### Ý tưởng và sơ đồ

Phụ thuộc của mỗi ô trong bảng LPS:

```mermaid
flowchart TD
    C{"s[i] == s[j]?"}
    C -- "Có" --> A["dp[i][j] = dp[i+1][j-1] + 2"]
    A --> X{"i thuộc word1<br/>và j thuộc word2?"}
    X -- "Có" --> U["cập nhật best"]
    X -- "Không" --> K["chỉ lưu, không tính là đáp án"]
    C -- "Không" --> B["dp[i][j] = max(dp[i+1][j], dp[i][j-1])"]
```

Ví dụ `word1 = "ab"`, `word2 = "ab"`, `s = "abab"` (ranh giới sau chỉ số 1):

```mermaid
flowchart LR
    P1["cặp (0, 2): 'a'…'a'<br/>vắt qua ranh giới<br/>bên trong s[1..1] = 'b' → 1"] --> V1["ứng viên 1 + 2 = 3<br/>'aba'"]
    P2["cặp (1, 3): 'b'…'b'<br/>vắt qua ranh giới<br/>bên trong s[2..2] = 'a' → 1"] --> V2["ứng viên 3<br/>'bab'"]
    V1 --> R(["best = 3"])
    V2 --> R
```

Với `word1 = "aa"`, `word2 = "bb"`: không có cặp bằng nhau nào vắt qua ranh giới, nên đáp án là 0, dù `dp` của cả chuỗi bằng 2.

### Các bước giải

1. Đặt `s = word1 + word2`, `n1 = len(word1)`, `best = 0`.
2. Với `i` từ `n - 1` về 0: gán `dp[i][i] = 1`; với `j` từ `i + 1` tới `n - 1`:
   - nếu `s[i] == s[j]`: `dp[i][j] = dp[i+1][j-1] + 2`, và nếu `i < n1 ≤ j` thì cập nhật `best`;
   - ngược lại: `dp[i][j] = max(dp[i+1][j], dp[i][j-1])`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O((n1 + n2)²), mỗi ô tính O(1).
- **Bộ nhớ:** O((n1 + n2)²) cho bảng; có thể giảm còn O(n) bằng hai hàng vì hàng `i` chỉ cần hàng `i + 1`.

### Sau bài này bạn nên biết

- Ràng buộc kiểu "phải dùng cả hai phần" thường được ép bằng cách **gắn điều kiện vào phần tử biên** (cặp ngoài cùng, phần tử đầu, phần tử cuối) thay vì thêm chiều cho trạng thái.
- Bảng DP có thể chứa giá trị "không hợp lệ làm đáp án" nhưng vẫn cần cho các ô khác: tách việc **lưu** và việc **ghi nhận đáp án**.
- Nối hai chuỗi lại là một mẹo hay để đưa bài "hai chuỗi" về bài "một chuỗi".

### Bài nâng cao gợi ý

- [516. Longest Palindromic Subsequence](#p0516): bài nền của kỹ thuật này.
- [1312. Minimum Insertion Steps to Make a String Palindrome](#p1312): đáp án bằng độ dài trừ LPS.
- [1143. Longest Common Subsequence](#p1143): LPS của `s` bằng LCS của `s` và chuỗi đảo ngược, một góc nhìn khác.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p1787"></a>1787. Make the XOR of All Segments Equal to Zero

**Độ khó:** Khó · **Tag:** Array, Hash Table, Dynamic Programming, Bit Manipulation, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/make-the-xor-of-all-segments-equal-to-zero/) · [Lời giải 4 ngôn ngữ](../../hard/1787-make-the-xor-of-all-segments-equal-to-zero/)

### Bài toán hỏi gì

Cho mảng `nums` và số `k`. Hãy sửa ít phần tử nhất có thể (mỗi phần tử sửa thành giá trị bất kỳ) sao cho **mọi đoạn liên tiếp dài `k`** đều có XOR bằng 0. Trả về số lần sửa tối thiểu.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách sửa là không tưởng; ngay cả việc đi từng cửa sổ rồi "vá" cũng không biết vá thế nào cho tối ưu, vì các cửa sổ chồng lên nhau.
- **Câu hỏi mở khóa:** hai cửa sổ liền nhau `[i, i+k-1]` và `[i+1, i+k]` khác nhau đúng ở chỗ bỏ `nums[i]` và thêm `nums[i+k]`. Nếu cả hai đều có XOR bằng 0 thì `nums[i] XOR nums[i+k] = 0`, tức là **`nums[i] == nums[i+k]`**.
- Vậy mảng kết quả phải **tuần hoàn chu kỳ `k`**: các vị trí có cùng `i mod k` (gọi là một *nhóm*) phải mang cùng một giá trị, và `k` giá trị của `k` nhóm phải XOR ra 0. Bài toán về các cửa sổ chồng chéo biến thành bài toán **chọn một giá trị cho mỗi nhóm**.
- Chọn giá trị `v` cho nhóm có `size` phần tử, trong đó `v` xuất hiện `cnt[v]` lần, tốn `size - cnt[v]` lần sửa.
- Các nhóm liên hệ với nhau chỉ qua tổng XOR, mà mọi giá trị đều nhỏ hơn 2^10 nên XOR chỉ có 1024 trạng thái. Đó là tín hiệu của **quy hoạch động theo giá trị XOR**: `dp[x]` = số lần sửa ít nhất cho các nhóm đã xét khi XOR các giá trị đã chọn là `x`.
- **Cắt tỉa then chốt:** nếu nhóm nhận một giá trị *không xuất hiện* trong nhóm thì đằng nào cũng phải sửa toàn bộ `size` phần tử, và khi đó ta tự do chọn giá trị để đạt bất kỳ `x` nào. Chi phí của lựa chọn này là `min(dp) + size`, như nhau cho mọi `x`. Chỉ những giá trị thật sự có mặt trong nhóm mới cần xét riêng. Nhờ vậy không phải thử cả 1024 giá trị cho mỗi nhóm.

### Kiến thức cần có trước

- Tính chất XOR: `a XOR a = 0`, `a XOR 0 = a`, giao hoán và kết hợp.
- Đếm tần suất bằng bảng băm.
- Quy hoạch động theo trạng thái là một "giá trị tích lũy" (giống DP tổng con, nhưng phép cộng thay bằng XOR).

### Ý tưởng và sơ đồ

Từ điều kiện cửa sổ đến cấu trúc nhóm:

```mermaid
flowchart TD
    A["Mọi cửa sổ dài k có XOR = 0"] --> B["Hai cửa sổ kề nhau:<br/>XOR khác nhau đúng nums[i] và nums[i+k]"]
    B --> C["nums[i] == nums[i+k]"]
    C --> D["Mảng tuần hoàn chu kỳ k:<br/>mỗi nhóm i mod k một giá trị"]
    D --> E["Chọn k giá trị có XOR = 0<br/>với tổng chi phí nhỏ nhất"]
```

Chuyển trạng thái khi thêm một nhóm:

```mermaid
flowchart LR
    P["dp cũ:<br/>1024 giá trị XOR"] --> O1["Cách 1: sửa cả nhóm<br/>new[x] = min(dp) + size<br/>cho mọi x"]
    P --> O2["Cách 2: giữ giá trị v có trong nhóm<br/>new[x] = dp[x XOR v] + size - cnt[v]"]
    O1 --> N["new[x] = min của hai cách"]
    O2 --> N
    N --> R(["Sau nhóm cuối:<br/>đáp án = dp[0]"])
```

Ví dụ `nums = [3, 4, 5, 2, 1, 7, 3, 4, 7]`, `k = 3`: các nhóm là `{3, 2, 3}`, `{4, 1, 4}`, `{5, 7, 7}`. Giữ 3, 4, 7 ở ba nhóm thì mỗi nhóm sửa 1 phần tử, nhưng `3 XOR 4 XOR 7 = 0` nên tổng chỉ tốn 3 lần sửa.

### Các bước giải

1. Khởi tạo `dp[0] = 0`, các `dp[x]` khác là vô cùng (1024 ô).
2. Với mỗi nhóm `g = 0..k-1`: đếm `cnt` các giá trị ở chỉ số `g, g+k, ...` và kích thước `size`.
3. Gán `new[x] = min(dp) + size` cho mọi `x`.
4. Với mỗi `x` và mỗi `v` có trong nhóm: `new[x] = min(new[x], dp[x XOR v] + size - cnt[v])`.
5. Thay `dp = new`. Kết thúc, trả về `dp[0]`.

### Độ phức tạp

- **Thời gian:** O(1024 · n): mỗi nhóm tốn 1024 × (số giá trị khác nhau trong nhóm), và tổng số giá trị khác nhau của mọi nhóm không quá n.
- **Bộ nhớ:** O(1024 + n/k) cho hai hàng DP và bảng đếm của một nhóm.

### Sau bài này bạn nên biết

- Điều kiện trên **mọi cửa sổ trượt** thường suy ra được quan hệ giữa `a[i]` và `a[i+k]` bằng cách so hai cửa sổ kề nhau. Đây là cách biến bài toán chồng chéo thành bài toán theo nhóm độc lập.
- Khi các phần tử bị ràng buộc chỉ qua một đại lượng nhỏ (ở đây XOR < 1024), hãy làm **DP theo giá trị của đại lượng đó**.
- Mẹo cắt tỉa "lựa chọn ngoài tập có sẵn đều tốn như nhau nên gộp thành một chuyển trạng thái" giảm độ phức tạp từ O(k · 1024²) xuống O(1024 · n).
- Bẫy: quên trường hợp sửa cả nhóm thành giá trị không có mặt; khi đó DP chỉ xét giá trị có sẵn và có thể không đạt được XOR bằng 0.

### Bài nâng cao gợi ý

- [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310): luyện tiền tố XOR, công cụ cơ bản cho các bài XOR trên đoạn.
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442): một bài khác dùng việc "XOR đoạn bằng 0" để suy ra cấu trúc.
- [1879. Minimum XOR Sum of Two Arrays](#p1879): kết hợp XOR với quy hoạch động, lần này trên bitmask.

### Bài liên quan (cùng tag)

- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Counting, Dynamic Programming, Hash Table)
- [1655. Distribute Repeating Integers](#p1655) (Array, Bit Manipulation, Counting, Dynamic Programming, Hash Table)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Bit Manipulation, Counting, Dynamic Programming, Hash Table)
- [691. Stickers to Spell Word](#p0691) (Array, Bit Manipulation, Dynamic Programming, Hash Table)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Bit Manipulation, Dynamic Programming, Hash Table)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Bit Manipulation, Dynamic Programming, Hash Table)

---

## <a id="p1799"></a>1799. Maximize Score After N Operations

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Backtracking, Bit Manipulation, Number Theory, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-score-after-n-operations/) · [Lời giải 4 ngôn ngữ](../../hard/1799-maximize-score-after-n-operations/)

### Bài toán hỏi gì

Cho mảng gồm `2n` số nguyên dương. Thực hiện `n` thao tác; thao tác thứ `i` (đếm từ 1) chọn và xóa hai phần tử, được `i × ƯCLN` của chúng. Hãy tìm tổng điểm lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự ghép cặp. Số cách chia 14 phần tử thành 7 cặp có thứ tự là 14! / 2^7, khoảng 6.8·10^8: quá nhiều.
- **Câu hỏi mở khóa:** khi đã chọn xong vài cặp, phần tương lai phụ thuộc vào gì? Chỉ vào **những phần tử nào đã bị dùng**. Số thứ tự thao tác tiếp theo cũng suy ra được: dùng `2t` phần tử rồi thì thao tác tiếp theo là số `t + 1`. Thứ tự ghép trước đó không ảnh hưởng nữa.
- Mảng có tối đa 14 phần tử, nên tập "đã dùng" vừa trong một **bitmask** 14 bit (16384 trạng thái). Đây là tín hiệu rõ ràng của **quy hoạch động trên bitmask**.
- `dp[mask]` = điểm tốt nhất sau khi đã xóa đúng các phần tử trong `mask`. Từ một trạng thái, thử mọi cặp `(i, j)` chưa dùng làm thao tác kế tiếp.
- **Bẫy quan trọng:** trong bài ghép cặp thông thường, người ta hay chỉ ghép phần tử chưa dùng có chỉ số nhỏ nhất để tránh đếm trùng. Ở đây **không được** làm vậy, vì hệ số nhân phụ thuộc vào **thời điểm** ghép: một cặp có ƯCLN lớn nên để dành cho thao tác muộn (hệ số lớn). Ép phần tử nhỏ nhất phải ghép trước sẽ cố định thứ tự và bỏ lỡ đáp án. Ví dụ `[4, 8, 3, 6]`: ghép `(3, 6)` trước rồi `(4, 8)` sau được `1·3 + 2·4 = 11`, tốt hơn thứ tự ngược lại (10).
- Bảng ƯCLN của mọi cặp tính một lần từ đầu, tránh tính lặp trong vòng DP.

### Kiến thức cần có trước

- Thuật toán Euclid tính ƯCLN.
- Bitmask: bật bit `1 << i`, kiểm tra bit `(mask >> i) & 1`, đếm số bit 1 (popcount).
- Quy hoạch động trên tập con (duyệt mask tăng dần vì mask kế tiếp luôn lớn hơn).

### Ý tưởng và sơ đồ

Một nhánh của không gian trạng thái với `nums = [3, 4, 6, 8]` (bit 0 là phần tử đầu tiên):

```mermaid
flowchart TD
    S["mask 0000, điểm 0<br/>thao tác kế: 1"] -- "ghép 3 và 6: 1 × 3" --> A["mask 0101, điểm 3<br/>thao tác kế: 2"]
    S -- "ghép 4 và 8: 1 × 4" --> B["mask 1010, điểm 4<br/>thao tác kế: 2"]
    A -- "ghép 4 và 8: 2 × 4" --> F["mask 1111, điểm 11"]
    B -- "ghép 3 và 6: 2 × 3" --> G["mask 1111, điểm 10"]
    F --> R(["dp[1111] = max = 11"])
    G --> R
```

Hai đường đi tới cùng trạng thái cuối nhưng khác điểm; DP giữ cái lớn hơn. Đó cũng là lý do phải thử mọi cặp chứ không chỉ cặp chứa phần tử nhỏ nhất.

Chuyển trạng thái tổng quát:

```mermaid
flowchart LR
    M["dp[mask] đã biết"] --> O["op = popcount(mask) / 2 + 1"]
    O --> P["Với mỗi cặp i < j chưa dùng"]
    P --> U["dp[mask | bit i | bit j] =<br/>max(..., dp[mask] + op × gcd(i, j))"]
```

### Các bước giải

1. Tính bảng `g[i][j] = gcd(nums[i], nums[j])`.
2. `dp[0] = 0`, các ô khác -1 (chưa đạt tới).
3. Duyệt `mask` tăng dần, bỏ qua ô -1. Tính `op = popcount(mask) / 2 + 1`.
4. Với mỗi cặp chỉ số chưa dùng `i < j`: cập nhật `dp[mask | 1<<i | 1<<j]` bằng `dp[mask] + op × g[i][j]` nếu lớn hơn.
5. Trả về `dp` của mask đầy đủ.

### Độ phức tạp

- **Thời gian:** O(2^m · m²) với `m = 2n ≤ 14`, khoảng 3·10^6 phép tính; cộng O(m² log V) cho bảng ƯCLN.
- **Bộ nhớ:** O(2^m + m²).

### Sau bài này bạn nên biết

- Khi n rất nhỏ (≤ 20) và trạng thái là "tập đã dùng", hãy nghĩ ngay tới **DP bitmask**.
- Thông tin "đã ở bước thứ mấy" nhiều khi suy ra được từ chính mask (qua popcount), không cần thêm chiều trạng thái.
- Mẹo "luôn ghép phần tử tự do nhỏ nhất" chỉ đúng khi **giá trị của cặp không phụ thuộc thứ tự**. Hãy kiểm tra điều đó trước khi dùng.
- Tính trước các đại lượng lặp lại (ở đây là ƯCLN) để vòng DP chỉ còn phép tra bảng.

### Bài nâng cao gợi ý

- [1879. Minimum XOR Sum of Two Arrays](#p1879): DP bitmask ghép phần tử của hai mảng.
- [1947. Maximum Compatibility Score Sum](#p1947): ghép học sinh với người hướng dẫn, cùng khuôn DP trên tập đã dùng.
- [526. Beautiful Arrangement](09-quay-lui.md#p0526): DP bitmask theo vị trí tiếp theo cần điền.
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698): bitmask kết hợp với tổng tích lũy.

### Bài liên quan (cùng tag)

- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Math)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Math, Number Theory)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](#p0638) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1815"></a>1815. Maximum Number of Groups Getting Fresh Donuts

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Memoization, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-groups-getting-fresh-donuts/) · [Lời giải 4 ngôn ngữ](../../hard/1815-maximum-number-of-groups-getting-fresh-donuts/)

### Bài toán hỏi gì

Tiệm bánh nướng donut theo mẻ cố định `batchSize` chiếc và phục vụ các nhóm khách lần lượt. Một nhóm vui nếu chiếc bánh đầu tiên họ nhận thuộc một mẻ mới (tức tổng số bánh đã phát trước đó chia hết cho `batchSize`). Hãy sắp thứ tự các nhóm để số nhóm vui là lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị của tối đa 30 nhóm: 30! là con số vô vọng. Bitmask DP trên tập nhóm đã phục vụ cần 2^30 trạng thái, vẫn quá lớn.
- **Quan sát 1: chỉ phần dư quan trọng.** Một nhóm 13 người với mẻ 5 cư xử y hệt nhóm 3 người. Vậy đầu vào thu gọn thành mảng đếm `cnt[r]` với `r` từ 0 đến `batchSize - 1` (nhiều nhất 9 loại).
- **Quan sát 2: nhóm dư 0 luôn vui.** Đặt chúng lên đầu: mỗi nhóm vui mà phần dư tích lũy vẫn là 0.
- **Quan sát 3: ghép cặp bù nhau.** Hai nhóm dư `r` và `b - r` đặt liền nhau thì nhóm đầu vui và phần dư quay về 0: một "vòng khép kín" tốn 2 nhóm cho 1 điểm vui, và không thể làm tốt hơn với 2 nhóm không dư 0. Ghép tham lam các cặp này là an toàn.
- **Phần còn lại rất nhỏ:** sau khi ghép, mỗi cặp `(r, b - r)` chỉ còn một phía có hàng. Trạng thái là **vector đếm** còn lại; phần dư hiện tại được suy ra từ những nhóm đã phục vụ, nên vector đếm là đủ để làm khóa ghi nhớ. Đây là DP trên "đa tập" thay vì trên tập con, gọn hơn hẳn bitmask.

### Kiến thức cần có trước

- Phép chia lấy dư và tính chất cộng dồn phần dư.
- Đệ quy có ghi nhớ (memoization), như ở [70. Climbing Stairs](#p0070).
- Ý tưởng mã hóa trạng thái thành một số (giống bitmask nhưng theo cơ số khác).

### Ý tưởng và sơ đồ

Quy trình gồm hai tầng: tham lam cho phần dễ, tìm kiếm có nhớ cho phần khó.

```mermaid
flowchart TD
    A["Đếm cnt[r] = số nhóm có kích thước mod b bằng r"] --> B["ans += cnt[0]<br/>(nhóm dư 0 luôn vui)"]
    B --> C["Ghép cặp r với b - r<br/>mỗi cặp: +1 nhóm vui"]
    C --> D["Vector đếm còn lại<br/>mã hóa thành khóa"]
    D --> E["dfs(khóa, dư hiện tại)<br/>có ghi nhớ"]
    E --> F(["ans + dfs(...)"])
```

Bên trong `dfs`: ở mỗi bước, chọn **loại** phần dư cho nhóm tiếp theo (không phải chọn nhóm cụ thể, vì các nhóm cùng phần dư là như nhau). Nhóm đó vui nếu phần dư hiện tại bằng 0.

```mermaid
flowchart LR
    S["Trạng thái: cnt, dư = 0"] -- "phục vụ nhóm dư r<br/>vui +1" --> T["cnt[r] - 1<br/>dư = r"]
    T -- "phục vụ nhóm dư r2<br/>không vui" --> U["cnt[r2] - 1<br/>dư = (r + r2) mod b"]
    U -- "..." --> V(["Hết nhóm: 0"])
```

Ví dụ `batchSize = 3`, nhóm `[1, 2, 3, 4, 5, 6]`: phần dư là `1, 2, 0, 1, 2, 0`. Hai nhóm dư 0 vui ngay; ghép được 2 cặp `(1, 2)` thêm 2 nhóm vui. Tổng 4.

### Các bước giải

1. Đếm `cnt[r]`; cộng `cnt[0]` vào đáp án.
2. Với mỗi `r < b - r`, ghép `min(cnt[r], cnt[b - r])` cặp; nếu `2r = b`, ghép các nhóm dư `r` với nhau.
3. Mã hóa vector đếm còn lại thành một số (cơ số 31, vì mỗi số đếm ≤ 30).
4. `dfs(khóa, dư)`: thử từng `r` còn hàng, lấy max của `(dư == 0 ? 1 : 0) + dfs(khóa mới, (dư + r) mod b)`, ghi nhớ theo khóa.
5. Trả về phần tham lam cộng `dfs(khóa ban đầu, 0)`.

### Độ phức tạp

- **Thời gian:** O(S · b), với S là số vector đếm khác nhau (tích các `cnt[r] + 1`); sau bước ghép cặp con số này nhỏ.
- **Bộ nhớ:** O(S) cho bảng ghi nhớ.

### Sau bài này bạn nên biết

- Khi các phần tử "giống nhau" về mặt bài toán, hãy **đếm theo loại** thay vì theo từng phần tử: không gian trạng thái co lại từ 2^n xuống tích các số đếm.
- Trạng thái nào **suy ra được** từ phần khác (ở đây là phần dư) thì không cần đưa vào khóa ghi nhớ.
- Tham lam trước để thu nhỏ bài, rồi mới tìm kiếm vét cạn: một kỹ thuật cắt tỉa rất hiệu quả cho bài Hard.
- Mã hóa vector bằng cơ số tùy chọn: nhớ kiểm tra tràn số (31^8 vẫn vừa số nguyên 53 bit của JavaScript; trong C# dùng `long`).

### Bài nâng cao gợi ý

- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698): DP/tìm kiếm trên tập con với khái niệm "phần dư" của tổng hiện tại.
- [464. Can I Win](#p0464): đệ quy có nhớ trên trạng thái mã hóa thành số.
- [1655. Distribute Repeating Integers](#p1655): cũng chỉ cần số đếm theo loại, rồi DP trên bitmask khách hàng.
- [526. Beautiful Arrangement](09-quay-lui.md#p0526): sắp thứ tự tối ưu bằng tìm kiếm có nhớ trên tập đã dùng.

### Bài liên quan (cùng tag)

- [638. Shopping Offers](#p0638) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [691. Stickers to Spell Word](#p0691) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [464. Can I Win](#p0464) (Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1824"></a>1824. Minimum Sideway Jumps

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-sideway-jumps/) · [Lời giải 4 ngôn ngữ](../../medium/1824-minimum-sideway-jumps/)

### Bài toán hỏi gì

Một chú ếch chạy trên con đường ba làn từ điểm 0 đến điểm `n`, xuất phát ở làn giữa. Tại một số điểm có tảng đá chắn một làn. Ếch chạy thẳng trong làn của mình nếu điểm kế tiếp không có đá, hoặc nhảy ngang sang làn khác tại cùng điểm nếu chỗ đó không có đá. Hãy tìm số lần nhảy ngang ít nhất để tới điểm `n`.

### Cách nghĩ

- **Mô hình đồ thị:** mỗi trạng thái là (điểm, làn); chạy thẳng tốn 0, nhảy ngang tốn 1. Đây là bài đường đi ngắn nhất với trọng số 0/1, giải bằng BFS 0-1 được. Nhưng đồ thị này có cấu trúc rất đơn giản: chỉ đi tới, không quay lui.
- **Tư duy DP theo cột:** tại mỗi điểm, ta chỉ cần biết **chi phí nhỏ nhất để đứng ở từng làn**: ba con số. Sang điểm kế tiếp:
  - làn có đá: không thể đứng, chi phí là vô cùng;
  - làn khác: hoặc chạy thẳng từ cùng làn (giữ chi phí), hoặc nhảy ngang tại điểm này từ một làn hợp lệ (chi phí + 1).
- **Quan sát gọn:** nhảy ngang tốn 1 bất kể từ làn nào, nên chỉ cần lấy **min của ba làn** (sau khi đã đánh dấu làn có đá) rồi cộng 1. Không cần xét từng cặp làn.
- Một điểm có tối đa một tảng đá, nên luôn còn ít nhất hai làn trống để nhảy qua lại.

### Kiến thức cần có trước

- Quy hoạch động lăn (rolling DP), chỉ giữ trạng thái của bước trước, như ở [70. Climbing Stairs](#p0070).
- Khái niệm đường đi ngắn nhất và BFS, để hiểu vì sao DP theo cột đủ dùng.

### Ý tưởng và sơ đồ

Chuyển trạng thái từ điểm `i - 1` sang điểm `i` (đá ở làn `o`):

```mermaid
flowchart TD
    P["dp tại điểm i-1<br/>[d1, d2, d3]"] --> R["Chạy thẳng: giữ nguyên"]
    R --> O["Làn o có đá: dp[o] = vô cùng"]
    O --> M["best = min(dp)"]
    M --> J["Mỗi làn khác o:<br/>dp[lane] = min(dp[lane], best + 1)"]
    J --> N["dp tại điểm i"]
```

Ví dụ `obstacles = [0, 1, 2, 3, 0]` (làn 1, 2, 3):

```mermaid
flowchart LR
    A["điểm 0<br/>[1, 0, 1]"] -- "đá làn 1" --> B["điểm 1<br/>[vc, 0, 1]"]
    B -- "đá làn 2" --> C["điểm 2<br/>[2, vc, 1]"]
    C -- "đá làn 3" --> D["điểm 3<br/>[2, 3, vc]"]
    D -- "không đá" --> E["điểm 4<br/>[2, 3, 3]"]
    E --> R(["min = 2"])
```

(`vc` là vô cùng.) Ở điểm 1, làn 3 vẫn có chi phí 1: nhảy từ làn 2 sang làn 3 ngay tại điểm 1. Ở điểm 2, làn 1 có chi phí 2 nhờ nhảy ngang từ làn 3. Ở điểm 3 chỉ còn làn 1 giữ được chi phí 2. Đường đi tối ưu: làn 2, nhảy sang làn 3 tại điểm 1, nhảy sang làn 1 tại điểm 2, rồi chạy thẳng tới đích: 2 lần nhảy.

### Các bước giải

1. `dp = [1, 0, 1]`: đứng ở làn 2 không tốn gì, làn 1 và 3 tốn một lần nhảy.
2. Với mỗi điểm `i` từ 1: nếu có đá ở làn `o`, đặt `dp[o] = vô cùng`.
3. Tính `best = min(dp)`; với mọi làn khác `o`, `dp[lane] = min(dp[lane], best + 1)`.
4. Trả về `min(dp)` ở điểm cuối.

### Độ phức tạp

- **Thời gian:** O(n), mỗi điểm làm việc hằng số.
- **Bộ nhớ:** O(1), chỉ ba số.

### Sau bài này bạn nên biết

- Đồ thị chỉ đi một chiều theo cột thì đường đi ngắn nhất thường thu gọn thành **DP theo cột**.
- Thứ tự cập nhật quan trọng: đánh dấu làn có đá **trước** khi lấy min, để không nhảy ra từ chỗ có đá.
- Khi chi phí chuyển trạng thái không phụ thuộc trạng thái nguồn, thay vòng lặp đôi bằng **một lần lấy min**.
- Dùng giá trị "vô cùng" an toàn: `int.MaxValue / 2` trong C# để `+ 1` không tràn.

### Bài nâng cao gợi ý

- [64. Minimum Path Sum](#p0064): DP trên lưới với chi phí nhỏ nhất, cùng tư duy cập nhật theo bước.
- [45. Jump Game II](11-tham-lam.md#p0045): số bước nhảy ít nhất, cũng là bài đường đi ngắn nhất có cấu trúc đặc biệt.
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](14-do-thi-bfs-dfs.md#p1368): đồ thị trọng số 0/1 tổng quát, giải bằng BFS 0-1.
- [1293. Shortest Path in a Grid with Obstacles Elimination](14-do-thi-bfs-dfs.md#p1293): thêm chiều trạng thái vào BFS khi có chướng ngại.

### Bài liên quan (cùng tag)

- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (Array, Dynamic Programming, Greedy)
- [376. Wiggle Subsequence](11-tham-lam.md#p0376) (Array, Dynamic Programming, Greedy)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Greedy)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Greedy)

---

## <a id="p1866"></a>1866. Number of Ways to Rearrange Sticks With K Sticks Visible

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming, Combinatorics · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/) · [Lời giải 4 ngôn ngữ](../../hard/1866-number-of-ways-to-rearrange-sticks-with-k-sticks-visible/)

### Bài toán hỏi gì

Có `n` que dài lần lượt `1, 2, ..., n` xếp thành một hàng theo thứ tự tùy ý. Nhìn từ bên trái, một que được thấy nếu nó cao hơn mọi que đứng trước nó. Đếm số cách xếp sao cho thấy đúng `k` que, lấy dư theo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị (`n!` cách) rồi đếm que nhìn thấy. Với `n = 1000` thì không thể.
- **Thử bám vào que cao nhất?** Que dài `n` luôn nhìn thấy và che mọi que phía sau nó, nên phần sau nó trở nên phức tạp: mỗi que sau nó đều bị che, nhưng phần trước lại cần đếm riêng. Cách chia này vụng.
- **Câu hỏi mở khóa: que ngắn nhất thì sao?** Que dài 1 thấp hơn mọi que khác, nên nó **không che ai cả**. Bỏ nó đi, các que còn lại được nhìn thấy y như cũ. Vậy chỉ cần hỏi: bản thân que 1 có được thấy không?
  - Đặt nó **đứng đầu hàng**: nó được thấy. Các que còn lại phải cho đúng `k - 1` que thấy được: `f(n - 1, k - 1)` cách.
  - Đặt nó **ngay sau** một trong `n - 1` que còn lại: luôn bị che. Các que còn lại phải cho đúng `k` que thấy được: `(n - 1) · f(n - 1, k)` cách.
- Từ đó `f(n, k) = f(n - 1, k - 1) + (n - 1) · f(n - 1, k)`, với `f(0, 0) = 1`. Đây chính là **số Stirling loại một không dấu**, đếm hoán vị có đúng `k` chu trình; nhưng ta không cần biết điều đó để giải.
- Bí quyết chung: khi đếm hoán vị, hãy chọn phần tử **"trung lập nhất"** (không ảnh hưởng đến phần còn lại) để tách ra; nó cho công thức truy hồi gọn.

### Kiến thức cần có trước

- Quy hoạch động hai chiều và cách nén thành một chiều (duyệt ngược để không ghi đè giá trị cũ), như ở bài cái túi 0/1.
- Phép nhân, cộng theo modulo; chú ý tràn số khi nhân.
- Tổ hợp cơ bản: đếm hoán vị bằng cách "chèn phần tử mới vào".

### Ý tưởng và sơ đồ

Phân nhánh theo vị trí của que ngắn nhất:

```mermaid
flowchart TD
    F["f(n, k)"] --> Q{"Que ngắn nhất đứng đâu?"}
    Q -- "Đứng đầu hàng:<br/>được thấy" --> A["f(n-1, k-1)"]
    Q -- "Sau 1 trong n-1 que:<br/>bị che" --> B["(n-1) · f(n-1, k)"]
    A --> S(["Cộng hai nhánh"])
    B --> S
```

Bảng `f(i, j)` cho `n = 4` (mỗi ô lấy ô chéo trên trái cộng `(i - 1)` lần ô ngay trên):

```mermaid
flowchart LR
    R1["i=1: f(1,1)=1"] --> R2["i=2: f(2,1)=1, f(2,2)=1"]
    R2 --> R3["i=3: f(3,1)=2, f(3,2)=3, f(3,3)=1"]
    R3 --> R4["i=4: f(4,1)=6, f(4,2)=11,<br/>f(4,3)=6, f(4,4)=1"]
```

Ví dụ `f(3, 2) = f(2, 1) + 2 · f(2, 2) = 1 + 2 = 3`. Dòng `i` chỉ phụ thuộc dòng `i - 1`, nên một mảng `dp[0..k]` là đủ, miễn là cập nhật `j` từ lớn xuống nhỏ để `dp[j - 1]` vẫn là giá trị của dòng trước.

### Các bước giải

1. Tạo `dp` dài `k + 1`, `dp[0] = 1`.
2. Với `i = 1..n`: với `j` từ `min(i, k)` xuống 1, gán `dp[j] = (dp[j - 1] + (i - 1) · dp[j]) mod M`.
3. Sau mỗi dòng, gán `dp[0] = 0` (có ít nhất một que thì luôn thấy ít nhất một que).
4. Trả về `dp[k]`.

### Độ phức tạp

- **Thời gian:** O(n · k), mỗi ô tính O(1).
- **Bộ nhớ:** O(k) nhờ nén một chiều.

### Sau bài này bạn nên biết

- Mẫu **"tách phần tử đặc biệt"**: chọn phần tử nhỏ nhất (hoặc lớn nhất) mà vị trí của nó không ảnh hưởng phần còn lại, rồi chia trường hợp.
- Số Stirling loại một xuất hiện khi đếm hoán vị theo số chu trình hoặc số "kỷ lục" (phần tử lớn hơn mọi phần tử trước nó).
- Tràn số: `(i - 1) · dp[j]` có thể tới khoảng 10^12, cần `long` trong C#; trong JS vẫn an toàn vì nhỏ hơn 2^53.
- Nén DP một chiều: hướng duyệt quyết định đúng sai; ở đây phải duyệt `j` giảm dần.

### Bài nâng cao gợi ý

- [629. K Inverse Pairs Array](#p0629): cũng đếm hoán vị theo một đại lượng, dùng ý "chèn phần tử lớn nhất" và tổng tiền tố để tăng tốc.
- [903. Valid Permutations for DI Sequence](#p0903): DP đếm hoán vị thỏa ràng buộc tăng/giảm.
- [1359. Count All Valid Pickup and Delivery Options](05-toan-va-bit.md#p1359): đếm cách xếp bằng lập luận chèn từng cặp vào chuỗi sẵn có.

### Bài liên quan (cùng tag)

- [62. Unique Paths](#p0062) (Combinatorics, Dynamic Programming, Math)
- [458. Poor Pigs](05-toan-va-bit.md#p0458) (Combinatorics, Dynamic Programming, Math)
- [920. Number of Music Playlists](#p0920) (Combinatorics, Dynamic Programming, Math)
- [1359. Count All Valid Pickup and Delivery Options](05-toan-va-bit.md#p1359) (Combinatorics, Dynamic Programming, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](05-toan-va-bit.md#p1467) (Combinatorics, Dynamic Programming, Math)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Combinatorics, Dynamic Programming, Math)

---

## <a id="p1871"></a>1871. Jump Game VII

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Sliding Window, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/jump-game-vii/) · [Lời giải 4 ngôn ngữ](../../medium/1871-jump-game-vii/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân, bắt đầu ở chỉ số 0. Mỗi bước được nhảy về phía trước một khoảng từ `minJump` đến `maxJump`, nhưng chỉ được đáp xuống ô chứa `0`. Hỏi có tới được chỉ số cuối cùng không.

### Cách nghĩ

- **Ngây thơ (BFS/DP thẳng):** với mỗi ô tới được, đánh dấu mọi ô trong tầm nhảy của nó. Mỗi ô mất O(maxJump - minJump), tổng O(n · độ rộng tầm nhảy), tới 10^10 khi cả hai đều lớn.
- **Đảo chiều câu hỏi:** thay vì "từ `j` nhảy được tới đâu", hãy hỏi "ô `i` có thể được nhảy tới **từ** đâu?". Câu trả lời: từ một ô tới được nằm trong đoạn `[i - maxJump, i - minJump]`. Vậy `reach[i]` đúng khi `s[i] = '0'` và đoạn đó có **ít nhất một** ô tới được.
- **Quan sát then chốt:** khi `i` tăng lên 1, đoạn `[i - maxJump, i - minJump]` cũng trượt sang phải đúng 1: thêm một ô ở đầu phải (`i - minJump`), bỏ một ô ở đầu trái (`i - maxJump - 1`). Đây là **cửa sổ trượt kích thước cố định**.
- Chỉ cần giữ một biến đếm số ô tới được trong cửa sổ: cộng khi ô mới vào là ô tới được, trừ khi ô rời đi là ô tới được. Mỗi bước O(1), cả bài O(n).
- Cách tương đương: dùng **tổng tiền tố** trên mảng `reach` để đếm trong đoạn; biến đếm trượt chỉ là tổng tiền tố được tính dần.

### Kiến thức cần có trước

- Quy hoạch động dạng "đánh dấu tới được", như [55. Jump Game](11-tham-lam.md#p0055) (Jump Game).
- Cửa sổ trượt kích thước cố định: thêm phần tử vào, bỏ phần tử ra.
- Tổng tiền tố để đếm số phần tử thỏa điều kiện trong một đoạn.

### Ý tưởng và sơ đồ

Cửa sổ của ô `i` và cách nó trượt:

```mermaid
flowchart LR
    W["Cửa sổ của i:<br/>[i - maxJump, i - minJump]"] --> N["Sang i + 1:<br/>thêm ô i + 1 - minJump<br/>bỏ ô i - maxJump"]
    N --> C{"window > 0<br/>và s[i] = '0'?"}
    C -- "Có" --> T["reach[i] = true"]
    C -- "Không" --> F["reach[i] = false"]
```

Ví dụ `s = "011010"`, `minJump = 2`, `maxJump = 3`:

```mermaid
flowchart TD
    I0["i=0: reach=true"] --> I2["i=2: cửa sổ [-1,0] có ô 0<br/>nhưng s[2]='1' → false"]
    I2 --> I3["i=3: cửa sổ [0,1] có ô 0<br/>s[3]='0' → true"]
    I3 --> I4["i=4: cửa sổ [1,2] không có ô tới được → false"]
    I4 --> I5["i=5: cửa sổ [2,3] có ô 3<br/>s[5]='0' → true"]
    I5 --> R(["Tới được ô cuối"])
```

### Các bước giải

1. `reach[0] = true`, `window = 0`.
2. Với `i` từ 1 đến `n - 1`:
   - nếu `i - minJump >= 0` và `reach[i - minJump]`, tăng `window`;
   - nếu `i - maxJump - 1 >= 0` và `reach[i - maxJump - 1]`, giảm `window`;
   - `reach[i] = (s[i] == '0') và window > 0`.
3. Trả về `reach[n - 1]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ô vào và ra khỏi cửa sổ đúng một lần.
- **Bộ nhớ:** O(n) cho mảng `reach`.

### Sau bài này bạn nên biết

- Khi DP có dạng "`dp[i]` phụ thuộc một **đoạn** các `dp[j]` trước đó", hãy nghĩ ngay đến cửa sổ trượt hoặc tổng tiền tố để biến O(n · k) thành O(n).
- Đảo chiều câu hỏi (kéo về thay vì đẩy đi) thường giúp lộ ra cấu trúc đoạn liên tiếp.
- Cẩn thận chỉ số biên: ô rời cửa sổ là `i - maxJump - 1`, không phải `i - maxJump`.

### Bài nâng cao gợi ý

- [45. Jump Game II](11-tham-lam.md#p0045): nhảy ít bước nhất, tham lam theo "tầm xa nhất hiện tại".
- [1306. Jump Game III](14-do-thi-bfs-dfs.md#p1306): nhảy hai hướng với bước cố định, BFS/DFS trên đồ thị ngầm.
- [1696. Jump Game VI](07-ngan-xep.md#p1696): DP với cửa sổ trượt nhưng cần **giá trị lớn nhất** trong cửa sổ, dùng hàng đợi hai đầu đơn điệu.
- [1345. Jump Game IV](14-do-thi-bfs-dfs.md#p1345): BFS với cạnh nối các ô cùng giá trị.

### Bài liên quan (cùng tag)

- [689. Maximum Sum of 3 Non-Overlapping Subarrays](03-cua-so-truot.md#p0689) (Dynamic Programming, Prefix Sum, Sliding Window)
- [903. Valid Permutations for DI Sequence](#p0903) (Dynamic Programming, Prefix Sum, String)
- [1208. Get Equal Substrings Within Budget](03-cua-so-truot.md#p1208) (Prefix Sum, Sliding Window, String)
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Dynamic Programming, Prefix Sum, String)
- [1888. Minimum Number of Flips to Make the Binary String Alternating](03-cua-so-truot.md#p1888) (Dynamic Programming, Sliding Window, String)
- [1977. Number of Ways to Separate Numbers](04-xu-ly-chuoi.md#p1977) (Dynamic Programming, Prefix Sum, String)

---

## <a id="p1872"></a>1872. Stone Game VIII

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Minimax, Prefix Sum, Game Theory, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/stone-game-viii/) · [Lời giải 4 ngôn ngữ](../../hard/1872-stone-game-viii/)

### Bài toán hỏi gì

Hai người lần lượt chơi trên một hàng đá (giá trị có thể âm). Mỗi lượt, người chơi gộp `x >= 2` viên ngoài cùng bên trái, cộng tổng của chúng vào điểm của mình và đặt lại một viên mang đúng tổng đó vào đầu hàng. Trò chơi dừng khi còn một viên. Người đi trước muốn hiệu điểm (mình trừ đối thủ) lớn nhất, người đi sau muốn nó nhỏ nhất; tính hiệu điểm khi cả hai chơi tối ưu.

### Cách nghĩ

- **Ngây thơ:** minimax trên trạng thái "hàng đá hiện tại", mỗi lượt thử mọi `x`. Trạng thái là cả một mảng, không thể ghi nhớ hiệu quả.
- **Quan sát 1, viên đá đặt lại là gì?** Viên đá đặt lại chứa tổng mọi viên đã gộp. Lượt sau gộp nó cùng vài viên nữa, lại ra tổng của một đoạn đầu dài hơn. Vậy **viên trái nhất luôn là một tổng tiền tố** `prefix[i]` của hàng ban đầu, và mỗi lượt đi chỉ là **chọn chỉ số kết thúc `i`** lớn hơn lượt trước, ghi được `prefix[i]` điểm.
- **Quan sát 2, trạng thái chỉ còn một số:** "lượt kế tiếp được kết thúc ở chỉ số nào trở đi". Gọi `best(i)` là hiệu điểm tốt nhất của người sắp đi khi được chọn mọi chỉ số `>= i`.
  - Chọn đúng `i`: được `prefix[i]`, đối thủ sau đó đạt `best(i + 1)`, nên hiệu là `prefix[i] - best(i + 1)`.
  - Chọn chỉ số lớn hơn `i`: chính là `best(i + 1)`.
  - Vậy `best(i) = max(best(i + 1), prefix[i] - best(i + 1))`.
- **Điểm dừng:** chọn chỉ số cuối là gộp hết, trò chơi kết thúc: `best(n - 1) = prefix[n - 1]`. Lượt đầu phải gộp ít nhất 2 viên nên đáp án là `best(1)`.
- Một DP O(n²) "thử mọi `i` ở mỗi trạng thái" trở thành O(n) vì nhánh "chọn chỉ số lớn hơn" đã gói gọn thành `best(i + 1)`: đây là kỹ thuật **giữ max hậu tố** thay vì lặp lại.

### Kiến thức cần có trước

- Tổng tiền tố.
- Minimax / negamax trong trò chơi tổng bằng 0: điểm của tôi trừ điểm tốt nhất của đối thủ ở trạng thái tiếp theo.
- DP trò chơi đơn giản như [877. Stone Game](#p0877) hoặc [486. Predict the Winner](#p0486).

### Ý tưởng và sơ đồ

Hai lựa chọn tại mỗi chỉ số:

```mermaid
flowchart TD
    B["best(i)"] --> Q{"Kết thúc lượt gộp ở i?"}
    Q -- "Có" --> T["prefix[i] - best(i+1)<br/>(đối thủ đi tiếp)"]
    Q -- "Không, kết thúc xa hơn" --> S["best(i+1)"]
    T --> M(["Lấy max"])
    S --> M
```

Ví dụ `stones = [-1, 2, -3, 4, -5]`, tổng tiền tố `[-1, 1, -2, 2, -3]`, quét từ phải sang trái:

```mermaid
flowchart LR
    A["i=4<br/>best = -3"] --> B["i=3<br/>max(-3, 2-(-3)) = 5"]
    B --> C["i=2<br/>max(5, -2-5) = 5"]
    C --> D["i=1<br/>max(5, 1-5) = 5"]
    D --> R(["Đáp án 5"])
```

Ý nghĩa: người đi trước gộp 4 viên đầu (được 2), người sau buộc phải gộp nốt (được -3), hiệu điểm là 5.

### Các bước giải

1. Tính tổng tiền tố `prefix`.
2. `best = prefix[n - 1]`.
3. Với `i` từ `n - 2` xuống 1: `best = max(best, prefix[i] - best)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt tính tiền tố và một lượt quét ngược.
- **Bộ nhớ:** O(n) cho mảng tiền tố (có thể O(1) nếu lấy tổng rồi trừ dần).

### Sau bài này bạn nên biết

- Trong trò chơi "gộp/lấy từ đầu", hãy tìm xem trạng thái thật sự là gì; ở đây cả hàng đá rút gọn về **một chỉ số**.
- Mẫu negamax: `giá trị(trạng thái) = max(điểm nước đi - giá trị(trạng thái sau))`.
- Khi DP có dạng `max` trên mọi lựa chọn `j >= i`, hãy viết lại thành `max(chọn i, best(i + 1))` để từ O(n²) xuống O(n).
- Chú ý chỉ số bắt đầu là 1 (lượt đầu bắt buộc gộp ít nhất 2 viên), và dùng `long` trong C# vì hiệu có thể vượt `int` ở bước trung gian.

### Bài nâng cao gợi ý

- [1690. Stone Game VII](#p1690): cùng khung negamax nhưng lấy hai đầu, DP trên đoạn O(n²).
- [1406. Stone Game III](#p1406): lấy 1 đến 3 viên từ đầu, DP hậu tố với negamax.
- [1686. Stone Game VI](11-tham-lam.md#p1686): trò chơi giải bằng tham lam sắp xếp theo tổng giá trị hai bên.

### Bài liên quan (cùng tag)

- [1140. Stone Game II](#p1140) (Array, Dynamic Programming, Game Theory, Math, Minimax, Prefix Sum, Zero-Sum Game)
- [486. Predict the Winner](#p0486) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [877. Stone Game](#p0877) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1406. Stone Game III](#p1406) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1690. Stone Game VII](#p1690) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Game Theory, Math, Minimax, Zero-Sum Game)

---

## <a id="p1879"></a>1879. Minimum XOR Sum of Two Arrays

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Bitmask, Hungarian Algorithm, Bipartite Graph, Successive Shortest Path Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/) · [Lời giải 4 ngôn ngữ](../../hard/1879-minimum-xor-sum-of-two-arrays/)

### Bài toán hỏi gì

Có hai mảng cùng độ dài nhỏ (tối đa 14 phần tử). Được phép sắp xếp lại mảng thứ hai tuỳ ý; hãy làm cho tổng `nums1[i] XOR nums2[i]` trên mọi vị trí nhỏ nhất và trả về tổng đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị của `nums2`: 14! ≈ 8,7·10¹⁰ cách, quá chậm.
- **Nhìn lại bài toán:** đây là bài **ghép cặp (assignment)**: mỗi phần tử của `nums1` ghép với đúng một phần tử khác nhau của `nums2`, chi phí của cặp là `a XOR b`. Không có cấu trúc tham lam nào đúng ở đây: phép XOR không "đơn điệu" theo thứ tự lớn nhỏ, nên sắp xếp hai mảng rồi ghép theo thứ tự không đảm bảo tối ưu.
- **Câu hỏi then chốt:** để đi tiếp, ta cần nhớ gì? Nếu xử lý `nums1` **theo thứ tự cố định**, thì điều duy nhất quan trọng là *những phần tử nào của `nums2` đã bị dùng*. Thứ tự ghép trước đó không ảnh hưởng tương lai.
- Tập "đã dùng" có tối đa 2¹⁴ = 16384 khả năng, vừa khít một **bitmask**. Và số bit 1 trong mask cho biết luôn đã ghép bao nhiêu phần tử của `nums1`, nên phần tử tiếp theo là `nums1[popcount(mask)]`, không cần thêm chiều trạng thái.
- Từ đó: `dp[mask]` = tổng nhỏ nhất để ghép `popcount(mask)` phần tử đầu của `nums1` với đúng các chỉ số trong `mask`. Thay vì n! hoán vị, ta chỉ có 2ⁿ trạng thái, mỗi trạng thái thử n lựa chọn.
- (Thuật toán Hungarian giải bài ghép cặp tổng quát trong O(n³), nhưng với n ≤ 14 thì bitmask DP ngắn gọn và đủ nhanh.)

### Kiến thức cần có trước

- Phép XOR và thao tác bit: kiểm tra bit `mask & (1 << j)`, bật bit `mask | (1 << j)`, đếm bit 1.
- Quy hoạch động trên tập con (bitmask DP), như trong [1799. Maximize Score After N Operations](#p1799).
- Nhận diện giới hạn nhỏ (n ≤ 15–20) là gợi ý dùng trạng thái 2ⁿ.

### Ý tưởng và sơ đồ

Mỗi mask chỉ "lớn lên" (bật thêm bit), nên duyệt mask theo thứ tự số tăng dần là đủ: khi xét `mask`, mọi cách đi tới nó đã được tính xong.

Ví dụ `nums1 = [1, 2]`, `nums2 = [2, 3]` (mask viết dạng nhị phân, bit j là `nums2[j]`):

```mermaid
flowchart LR
    S["dp[00] = 0"] -- "nums1[0]=1 ghép nums2[0]=2<br/>1 XOR 2 = 3" --> A["dp[01] = 3"]
    S -- "nums1[0]=1 ghép nums2[1]=3<br/>1 XOR 3 = 2" --> B["dp[10] = 2"]
    A -- "nums1[1]=2 ghép 3<br/>3 + 1 = 4" --> F["dp[11] = min(4, 2) = 2"]
    B -- "nums1[1]=2 ghép 2<br/>2 + 0 = 2" --> F
    F --> R(["Trả về 2"])
```

Luồng xử lý cho một trạng thái:

```mermaid
flowchart TD
    M["Lấy mask theo thứ tự tăng dần"] --> Q{"dp[mask] hữu hạn?"}
    Q -- "Không" --> M
    Q -- "Có" --> I["i = popcount(mask)<br/>(phần tử kế tiếp của nums1)"]
    I --> L["Với mỗi j chưa có trong mask"]
    L --> U["dp[mask | 1 << j] = min(..., dp[mask] + (nums1[i] XOR nums2[j]))"]
    U --> M
```

### Các bước giải

1. Tạo mảng `dp` kích thước `2ⁿ`, gán vô cùng; `dp[0] = 0`.
2. Duyệt `mask` từ 0 đến `2ⁿ - 1`; bỏ qua mask chưa tới được.
3. Đặt `i = popcount(mask)`; nếu `i = n` thì bỏ qua.
4. Với mỗi `j` chưa dùng, cập nhật `dp[mask | (1 << j)]` bằng `dp[mask] + (nums1[i] XOR nums2[j])` nếu nhỏ hơn.
5. Trả về `dp[2ⁿ - 1]`.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n): mỗi trạng thái thử tối đa n lựa chọn (khoảng 230 nghìn phép với n = 14).
- **Bộ nhớ:** O(2ⁿ) cho bảng `dp`.

### Sau bài này bạn nên biết

- Bài **ghép cặp một-một với chi phí** + n nhỏ ⇒ nghĩ ngay tới bitmask DP; n lớn hơn thì cần Hungarian hoặc luồng chi phí nhỏ nhất.
- Mẹo **"xử lý một bên theo thứ tự cố định"**: nhờ vậy mask của bên kia vừa đủ mô tả trạng thái, không cần lưu thêm chỉ số.
- `popcount(mask)` thay cho một chiều trạng thái: chỉ dùng được khi số phần tử đã xử lý đúng bằng số bit đã bật.
- Đừng vội tham lam "ghép số gần nhau": XOR không giữ thứ tự như phép trừ.

### Bài nâng cao gợi ý

- [1947. Maximum Compatibility Score Sum](#p1947): cùng dạng ghép cặp học sinh với người hướng dẫn, giải bằng bitmask DP y hệt.
- [1066. Campus Bikes II](https://leetcode.com/problems/campus-bikes-ii/): ghép người với xe đạp tổng khoảng cách nhỏ nhất, số xe có thể nhiều hơn số người.
- [1799. Maximize Score After N Operations](#p1799): bitmask DP mà thứ tự lấy cặp ảnh hưởng tới điểm.
- [1986. Minimum Number of Work Sessions to Finish the Tasks](09-quay-lui.md#p1986): bitmask DP khi phải chia tập phần tử thành các nhóm có giới hạn.

### Bài liên quan (cùng tag)

- [1947. Maximum Compatibility Score Sum](#p1947) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Hungarian Algorithm, Successive Shortest Path Algorithm)
- [1595. Minimum Cost to Connect Two Groups of Points](#p1595) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Successive Shortest Path Algorithm)
- [1349. Maximum Students Taking Exam](#p1349) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming)
- [1434. Number of Ways to Wear Different Hats to Each Other](#p1434) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1883"></a>1883. Minimum Skips to Arrive at Meeting On Time

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/) · [Lời giải 4 ngôn ngữ](../../hard/1883-minimum-skips-to-arrive-at-meeting-on-time/)

### Bài toán hỏi gì

Một chuyến đi gồm nhiều đoạn đường đi với vận tốc cố định. Sau mỗi đoạn (trừ đoạn cuối) phải nghỉ tới giờ chẵn kế tiếp, trừ khi dùng một lượt "bỏ nghỉ" để đi tiếp ngay. Hãy tìm số lượt bỏ nghỉ ít nhất để tới nơi không trễ hạn, hoặc -1 nếu bỏ nghỉ hết vẫn không kịp.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con các lần bỏ nghỉ: 2ⁿ⁻¹ khả năng với n tới 1000, không thể.
- **Tham lam?** "Bỏ nghỉ ở chỗ phải chờ lâu nhất" nghe hợp lý nhưng sai: bỏ nghỉ ở một chỗ làm thay đổi phần lẻ giờ của mọi đoạn phía sau, nên tác dụng của các lần bỏ nghỉ đan xen vào nhau.
- **Câu hỏi then chốt:** sau `i` đoạn, với **cùng số lượt bỏ nghỉ** `j`, có cần nhớ nhiều cách đến không? Không: đến **sớm hơn** luôn tốt hơn hoặc bằng (làm tròn lên là hàm đơn điệu). Vậy trạng thái chỉ cần là `dp[j]` = thời điểm đến sớm nhất khi đã bỏ nghỉ `j` lần.
- Chuyển trạng thái cho đoạn dài `d`: nghỉ ⇒ `làmTrònLên(dp[j] + d)`; bỏ nghỉ ⇒ `dp[j - 1] + d`.
- **Cái bẫy lớn: số thực.** Thời gian `d / speed` là phân số; `ceil` của `2.0000000001` cho 3 thay vì 2. Cách chữa gọn: **nhân mọi thời gian với `speed`**. Khi đó một đoạn tốn đúng `d` đơn vị, một giờ là `speed` đơn vị, làm tròn lên thành `⌈x / speed⌉ · speed` trên số nguyên, và hạn chót là `hoursBefore · speed` (cần số 64 bit).
- Đoạn cuối không phải nghỉ, nên chỉ cộng thẳng vào cuối.

### Kiến thức cần có trước

- Quy hoạch động hai chiều (số phần tử đã xét, số lần dùng một tài nguyên), như bài cái túi.
- Kỹ thuật duyệt `j` giảm dần để dùng một mảng một chiều.
- Phép chia làm tròn lên trên số nguyên: `(x + s - 1) / s`.
- Nhận ra rủi ro sai số dấu phẩy động, giống ý tưởng của [1870. Minimum Speed to Arrive on Time](08-tim-kiem-nhi-phan.md#p1870).

### Ý tưởng và sơ đồ

Mỗi ô `dp[j]` sau đoạn `i` nhận giá trị từ hai ô của bước trước:

```mermaid
flowchart LR
    A["dp cũ [j]"] -- "nghỉ: làm tròn lên<br/>tới bội của speed" --> C["dp mới [j]"]
    B["dp cũ [j-1]"] -- "bỏ nghỉ: cộng d<br/>không làm tròn" --> C
    C --> M["lấy min hai giá trị"]
```

Ví dụ `dist = [1, 3, 2]`, `speed = 4`, `hoursBefore = 2` (đơn vị = thời gian × 4, hạn chót 8):

```mermaid
flowchart TD
    S["Ban đầu: dp = [0, ∞, ∞]"] --> R1["Đoạn 1 (d=1):<br/>dp[0] = ⌈1/4⌉·4 = 4<br/>dp[1] = 0 + 1 = 1"]
    R1 --> R2["Đoạn 2 (d=3):<br/>dp[0] = ⌈7/4⌉·4 = 8<br/>dp[1] = min(⌈4/4⌉·4, 4 + 3) = 4<br/>dp[2] = 1 + 3 = 4"]
    R2 --> L["Đoạn cuối (d=2), không nghỉ:<br/>j=0: 8 + 2 = 10 > 8<br/>j=1: 4 + 2 = 6 ≤ 8"]
    L --> R(["Trả về 1"])
```

Duyệt `j` từ lớn xuống nhỏ để khi tính `dp[j]`, ô `dp[j - 1]` vẫn còn là giá trị của bước trước.

### Các bước giải

1. `dp[0] = 0`, các ô khác là vô cùng.
2. Với mỗi đoạn `i` trừ đoạn cuối, với `j` từ `i + 1` về 0: `dp[j] = min(làmTrònLên(dp[j] + d), dp[j - 1] + d)`.
3. Tìm `j` nhỏ nhất có `dp[j] + dist[n - 1] ≤ hoursBefore · speed`; không có thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(n²): n đoạn, mỗi đoạn cập nhật tối đa n + 1 ô.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- **"Cùng chi phí đã dùng, giá trị tốt hơn thì trội hơn"**: lý do cho phép rút trạng thái về `dp[j]` = giá trị tốt nhất.
- Bài có phép làm tròn trên phân số: **đổi đơn vị để mọi thứ thành số nguyên** thay vì cộng thêm epsilon.
- Khi đáp án là "ít nhất bao nhiêu lần", hãy tính DP theo số lần rồi tìm số nhỏ nhất thoả điều kiện.
- Nhớ kiểm tra tràn số: `hoursBefore · speed` có thể tới 10¹³.

### Bài nâng cao gợi ý

- [1870. Minimum Speed to Arrive on Time](08-tim-kiem-nhi-phan.md#p1870): cùng bối cảnh nghỉ tới giờ chẵn, nhưng tìm kiếm nhị phân trên vận tốc.
- [787. Cheapest Flights Within K Stops](14-do-thi-bfs-dfs.md#p0787): DP theo số lần dùng (số điểm dừng) với giới hạn k.
- [2188. Minimum Time to Finish the Race](#p2188): DP trên số vòng chạy, có lựa chọn "thay lốp" giống "nghỉ hay không".

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1900"></a>1900. The Earliest and Latest Rounds Where Players Compete

**Độ khó:** Khó · **Tag:** Dynamic Programming, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/) · [Lời giải 4 ngôn ngữ](../../hard/1900-the-earliest-and-latest-rounds-where-players-compete/)

### Bài toán hỏi gì

`n` người chơi đứng thành hàng. Mỗi vòng, người thứ `i` từ đầu hàng đấu với người thứ `i` từ cuối hàng (người đứng giữa khi `n` lẻ được đi tiếp), người thắng giữ nguyên thứ tự ban đầu để vào vòng sau. Hai người chơi cho trước thắng mọi người khác cho tới khi gặp nhau; các trận còn lại có thể ngã ngũ tùy ý. Tìm vòng **sớm nhất** và **muộn nhất** mà hai người đó có thể gặp nhau.

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi kết quả của mọi vòng. Vòng đầu có tới 2^14 cách chọn người thắng (n = 28), mỗi nhánh lại rẽ tiếp: số nhánh nhân lên rất nhanh nếu không ghi nhớ.
- **Câu hỏi mở khóa:** sau một vòng, điều gì thực sự quyết định tương lai? Không phải **ai** còn lại, mà chỉ là: **còn bao nhiêu người** và **hai người mạnh đang đứng ở vị trí nào**. Danh tính những người khác không quan trọng vì họ thắng thua tùy ý.
- Vậy trạng thái là bộ ba `(n, a, b)` với `a < b` là vị trí (tính từ 0). Số trạng thái nhỏ: n chỉ đi qua các giá trị 28, 14, 7, 4, 2 và `a, b < n`. Đây là dấu hiệu của **quy hoạch động có ghi nhớ**.
- Hai người gặp nhau ở vòng này khi và chỉ khi họ đối xứng trong hàng: `a + b = n − 1`.
- Nếu chưa gặp, liệt kê mọi kết quả của `n/2` trận bằng một **bitmask** (bit `i` bật nghĩa là người phía đầu hàng thắng). Trận có người mạnh thì kết quả bị ép. Vị trí mới của người mạnh = số người thắng đứng **trước** họ (tính cả người đứng giữa nếu `n` lẻ).
- Kết quả của trạng thái = min và max của `(kết quả trạng thái con) + 1` trên mọi kết quả hợp lệ.

### Kiến thức cần có trước

- Đệ quy có ghi nhớ (memoization) với khóa là bộ trạng thái.
- Duyệt tập con bằng bitmask: `for mask in 0..2^k − 1`, đọc bit `(mask >> i) & 1`.
- Kỹ năng "nén trạng thái": bỏ thông tin không ảnh hưởng tới tương lai, như trong [1799. Maximize Score After N Operations](#p1799).

### Ý tưởng và sơ đồ

Một trạng thái và các nhánh của nó. Ví dụ `n = 6`, hai người mạnh ở vị trí 0 và 2 (0-based). Các cặp đấu: (0, 5), (1, 4), (2, 3). Người 0 và 2 chắc chắn thắng; chỉ trận (1, 4) là tùy ý:

```mermaid
flowchart TD
    S["(n = 6, a = 0, b = 2)<br/>0 + 2 ≠ 5: chưa gặp"] -- "1 thắng 4" --> A["Còn 0, 1, 2<br/>(n = 3, a = 0, b = 2)"]
    S -- "4 thắng 1" --> B["Còn 0, 2, 4<br/>(n = 3, a = 0, b = 1)"]
    A --> A1(["0 + 2 = 2 = n − 1:<br/>gặp ngay, vòng 1"])
    B --> B1["Vị trí 0 đấu vị trí 2, b ở giữa đi tiếp<br/>vòng sau n = 2"]
    B1 --> B2(["gặp ở vòng 2 của nhánh"])
```

Từ `S`, vòng sớm nhất là 1 + 1 = 2 và muộn nhất là 1 + 2 = 3. Hàm `solve` tổng quát:

```mermaid
flowchart TD
    F["solve(n, a, b)"] --> Q{"a + b = n − 1?"}
    Q -- "Có" --> O(["(1, 1)"])
    Q -- "Không" --> M{"Đã có trong memo?"}
    M -- "Có" --> C(["Trả về giá trị đã lưu"])
    M -- "Không" --> L["Với mỗi mask trên n/2 cặp:<br/>bỏ mask làm người mạnh thua<br/>a2, b2 = số người thắng đứng trước a, b"]
    L --> R["(e, l) = solve((n + 1)/2, a2, b2)<br/>sớm = min(e + 1), muộn = max(l + 1)"]
    R --> W(["Lưu memo, trả về (sớm, muộn)"])
```

### Các bước giải

1. Đổi hai người chơi sang vị trí 0-based `a < b`.
2. `solve(n, a, b)`: nếu `a + b = n − 1` trả về `(1, 1)`.
3. Ngược lại, duyệt mọi `mask` trên `n/2` cặp `(i, n − 1 − i)`:
   - bỏ qua `mask` khiến `a` hoặc `b` thua;
   - đếm số người thắng có vị trí nhỏ hơn `a` và nhỏ hơn `b`, cộng người đứng giữa nếu `n` lẻ;
   - gọi `solve((n + 1)/2, a2, b2)` và cập nhật min, max của kết quả cộng 1.
4. Ghi nhớ kết quả theo `(n, a, b)`; trả về `[sớm nhất, muộn nhất]`.

### Độ phức tạp

- **Thời gian:** vòng đầu tốn khoảng 2^(n/2) · n/2 ≈ 2.3·10^5 bước với n = 28; các vòng sau chỉ có tối đa 2^7 mask cho mỗi trạng thái và ít trạng thái đạt tới, nên tổng chỉ vài trăm nghìn bước.
- **Bộ nhớ:** tối đa O(n³) mục ghi nhớ, độ sâu đệ quy O(log n).

### Sau bài này bạn nên biết

- **Nén trạng thái:** câu hỏi quan trọng nhất của quy hoạch động là "tương lai phụ thuộc vào gì?". Ở đây chỉ cần số người và hai vị trí, không cần cả danh sách người chơi.
- **Liệt kê bằng bitmask** khi số lựa chọn độc lập nhỏ (≤ 14 trận), và **ràng buộc ép buộc** được xử lý bằng cách bỏ qua mask không hợp lệ.
- Thứ tự người thắng được giữ nguyên, nên vị trí mới chỉ là **phép đếm** số người thắng đứng trước.
- Một hàm có thể trả về **hai** đại lượng (min và max) cùng lúc để không phải duyệt hai lần.

### Bài nâng cao gợi ý

- [1799. Maximize Score After N Operations](#p1799): quy hoạch động trên bitmask, luyện tư duy trạng thái là tập đã dùng.
- [464. Can I Win](#p0464): đệ quy có ghi nhớ trên trạng thái bitmask trong trò chơi hai người.
- [87. Scramble String](#p0087): ghi nhớ theo bộ (độ dài, vị trí, vị trí), cùng kiểu trạng thái ba chiều nhỏ gọn.

### Bài liên quan (cùng tag)

- [70. Climbing Stairs](#p0070) (Dynamic Programming, Memoization)
- [139. Word Break](#p0139) (Dynamic Programming, Memoization)
- [140. Word Break II](#p0140) (Dynamic Programming, Memoization)
- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Memoization)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Dynamic Programming, Memoization)
- [397. Integer Replacement](05-toan-va-bit.md#p0397) (Dynamic Programming, Memoization)

---

## <a id="p1911"></a>1911. Maximum Alternating Subsequence Sum

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-alternating-subsequence-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1911-maximum-alternating-subsequence-sum/)

### Bài toán hỏi gì

Chọn một dãy con (giữ nguyên thứ tự) của mảng và tính điểm theo kiểu đan dấu: phần tử thứ nhất cộng, thứ hai trừ, thứ ba cộng, và cứ thế. Tìm điểm lớn nhất có thể đạt được.

### Cách nghĩ

- **Ngây thơ:** thử mọi dãy con: 2^n khả năng, không thể với n = 10^5.
- **Câu hỏi mở khóa:** khi đã đi tới vị trí `i`, ta cần nhớ gì về dãy con đã chọn để quyết định tương lai? Chỉ hai điều: **điểm hiện tại** và **phần tử chọn tiếp theo sẽ mang dấu gì**. Mọi chi tiết khác không ảnh hưởng.
- Vậy chỉ có **hai trạng thái**:
  - `even`: điểm tốt nhất khi phần tử vừa chọn mang dấu cộng (độ dài lẻ), phần tử tiếp theo sẽ bị trừ;
  - `odd`: điểm tốt nhất khi phần tử vừa chọn mang dấu trừ (hoặc chưa chọn gì), phần tử tiếp theo sẽ được cộng.
- Với mỗi `x`, hoặc bỏ qua (giữ nguyên trạng thái), hoặc chọn: `even = max(even, odd + x)`, `odd = max(odd, even − x)`, cả hai tính từ giá trị **cũ**.
- Kết thúc bằng một phép trừ không bao giờ có lợi (các số đều dương), nên đáp án là `even`.
- **Góc nhìn khác:** đây giống hệt bài mua bán cổ phiếu nhiều lần: cộng là "bán", trừ là "mua". Đáp án bằng `nums[0]` cộng tổng mọi bước tăng `nums[i] − nums[i−1] > 0`.

### Kiến thức cần có trước

- Quy hoạch động với trạng thái nhỏ, như [198. House Robber](#p0198) (chọn hoặc bỏ).
- Kỹ thuật cập nhật đồng thời nhiều biến từ giá trị cũ (gán bộ đôi, hoặc biến tạm).
- Bài [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122): mua bán cổ phiếu nhiều lần, cùng cấu trúc hai trạng thái.

### Ý tưởng và sơ đồ

Máy trạng thái của một bước:

```mermaid
stateDiagram-v2
    direction LR
    state "odd: tiếp theo là dấu cộng" as O
    state "even: tiếp theo là dấu trừ" as E
    O --> E: chọn x, cộng x
    E --> O: chọn x, trừ x
    O --> O: bỏ qua x
    E --> E: bỏ qua x
```

Mô phỏng với `nums = [4, 2, 5, 3]`:

```mermaid
flowchart LR
    S["even = 0<br/>odd = 0"] --> A["x = 4<br/>even = 4<br/>odd = 0"]
    A --> B["x = 2<br/>even = 4<br/>odd = 2"]
    B --> C["x = 5<br/>even = 7<br/>odd = 2"]
    C --> D["x = 3<br/>even = 7<br/>odd = 4"]
    D --> R(["Đáp án 7 = 4 − 2 + 5"])
```

Kiểm tra bằng góc nhìn cổ phiếu: `4 + (5 − 2) = 7`, khớp.

### Các bước giải

1. Khởi tạo `even = 0`, `odd = 0`.
2. Với mỗi `x`: tính `newEven = max(even, odd + x)`, `newOdd = max(odd, even − x)`, rồi gán lại.
3. Trả về `even`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), chỉ hai biến trạng thái.

### Sau bài này bạn nên biết

- Câu hỏi then chốt của quy hoạch động: **"tương lai phụ thuộc vào điều gì?"**. Ở đây chỉ là dấu của phần tử tiếp theo.
- Bảng DP O(n) với hai cột thường thu gọn được về O(1) vì mỗi bước chỉ dùng bước liền trước.
- Nhớ cập nhật từ giá trị **cũ**: dùng biến tạm hoặc gán bộ đôi.
- Điểm có thể lên tới khoảng 5 · 10^9, vượt `int` 32 bit: C# phải dùng `long`.

### Bài nâng cao gợi ý

- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122): cùng cấu trúc hai trạng thái "đang giữ" và "không giữ" cổ phiếu.
- [376. Wiggle Subsequence](11-tham-lam.md#p0376): dãy con đan dấu theo chênh lệch, cũng giải bằng hai trạng thái lên và xuống.
- [198. House Robber](#p0198): quy hoạch động chọn hoặc bỏ với trạng thái thu gọn.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1928"></a>1928. Minimum Cost to Reach Destination in Time

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Graph Theory, Dijkstra's Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/) · [Lời giải 4 ngôn ngữ](../../hard/1928-minimum-cost-to-reach-destination-in-time/)

### Bài toán hỏi gì

Có `n` thành phố nối bởi các con đường hai chiều, mỗi đường mất một số phút (giữa hai thành phố có thể có nhiều đường). Mỗi lần đi qua một thành phố, kể cả điểm đầu và điểm cuối, phải trả phí của thành phố đó. Tìm tổng phí nhỏ nhất để đi từ thành phố 0 tới thành phố `n − 1` trong không quá `maxTime` phút, hoặc `−1` nếu không thể.

### Cách nghĩ

- **Hai đại lượng giằng co:** thời gian là **ràng buộc cứng**, chi phí là thứ cần **tối thiểu**. Dijkstra thuần theo chi phí sai: đường rẻ nhất có thể quá chậm, và khi đã "chốt" một thành phố với chi phí nhỏ nhất, ta bỏ mất những đường đắt hơn nhưng nhanh hơn có thể là lời giải duy nhất.
- **Câu hỏi mở khóa:** ràng buộc nào nhỏ? `maxTime ≤ 1000`. Khi một ràng buộc là số nguyên nhỏ, hãy **đưa nó vào trạng thái**. Trạng thái `(t, v)`: đang ở thành phố `v` sau đúng `t` phút.
- `dp[t][v]` = phí nhỏ nhất để có mặt ở `v` sau đúng `t` phút. Mỗi đường `(x, y, w)` cho chuyển trạng thái `dp[t][y] ← dp[t − w][x] + fee[y]` (và chiều ngược lại).
- Mỗi đường mất ít nhất 1 phút, nên `dp[t]` chỉ phụ thuộc các thời điểm nhỏ hơn: điền theo `t` tăng dần là đúng thứ tự topo, không cần hàng đợi ưu tiên.
- Thuật toán có cho phép đi vòng lại thành phố cũ, nhưng phí luôn dương nên vòng lặp không bao giờ làm kết quả tốt hơn.
- Cách khác: Dijkstra theo chi phí nhưng chỉ nhận một trạng thái nếu nó **nhanh hơn** lần trước đã đến thành phố đó. DP theo thời gian đơn giản và chắc chắn hơn với giới hạn này.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách cạnh; đường hai chiều phải xét cả hai hướng.
- Quy hoạch động trên DAG: trạng thái sắp được theo một đại lượng tăng dần.
- Bài toán đường đi ngắn nhất có ràng buộc phụ, như [787. Cheapest Flights Within K Stops](14-do-thi-bfs-dfs.md#p0787).

### Ý tưởng và sơ đồ

Mạng nhỏ: `fee = [1, 100, 1]`, đường `0–2` mất 3 phút, `0–1` và `1–2` mỗi đường 1 phút:

```mermaid
flowchart LR
    C0(["0<br/>phí 1"]) -- "3 phút" --- C2(["2<br/>phí 1"])
    C0 -- "1 phút" --- C1(["1<br/>phí 100"])
    C1 -- "1 phút" --- C2
```

Với `maxTime = 3`: đi thẳng `0 → 2` mất 3 phút, phí 2. Với `maxTime = 2`: chỉ còn đường vòng qua 1, phí 102. Bảng `dp[t][v]`:

```mermaid
flowchart TD
    T0["t = 0: dp[0][0] = 1"] --> T1["t = 1: dp[1][1] = 1 + 100 = 101"]
    T1 --> T2["t = 2: dp[2][2] = 101 + 1 = 102<br/>dp[2][0] = 101 + 1 = 102"]
    T0 --> T3["t = 3: dp[3][2] = dp[0][0] + 1 = 2"]
    T2 --> A(["maxTime = 2: min dp[t][2] = 102"])
    T3 --> B(["maxTime = 3: min dp[t][2] = 2"])
```

Mũi tên trong sơ đồ thứ hai cho thấy mỗi hàng `t` chỉ đọc các hàng `t − w` ở phía trên.

### Các bước giải

1. Tạo bảng `dp` kích thước `(maxTime + 1) × n`, gán vô cùng; `dp[0][0] = fee[0]`.
2. Với `t` từ 1 tới `maxTime`, với mỗi đường `(x, y, w)` mà `w ≤ t`:
   - `dp[t][y] = min(dp[t][y], dp[t − w][x] + fee[y])`;
   - `dp[t][x] = min(dp[t][x], dp[t − w][y] + fee[x])`.
3. Kết quả là `min` của `dp[t][n − 1]` trên mọi `t`; nếu vẫn là vô cùng thì trả về `−1`.

### Độ phức tạp

- **Thời gian:** O(maxTime · (E + n)), khoảng 2·10^6 phép tính ở giới hạn.
- **Bộ nhớ:** O(maxTime · n), khoảng 10^6 ô.

### Sau bài này bạn nên biết

- **Ràng buộc nhỏ thì đưa vào trạng thái**: biến "đường đi ngắn nhất có giới hạn" thành quy hoạch động trên đồ thị mở rộng `(thời gian, đỉnh)`.
- Khi mọi cạnh có trọng số dương theo một chiều (thời gian), thứ tự tăng dần của chiều đó chính là thứ tự topo.
- Dijkstra chỉ đúng khi trạng thái "tốt nhất" thống trị mọi trạng thái khác; có hai tiêu chí thì một trạng thái rẻ hơn chưa chắc tốt hơn.
- Nhớ cộng phí của **cả** thành phố xuất phát, và xét cả hai chiều của mỗi đường.

### Bài nâng cao gợi ý

- [787. Cheapest Flights Within K Stops](14-do-thi-bfs-dfs.md#p0787): ràng buộc số chặng thay cho thời gian, cùng kỹ thuật DP/Bellman-Ford theo số bước.
- [743. Network Delay Time](14-do-thi-bfs-dfs.md#p0743): Dijkstra cơ bản, nền tảng để hiểu vì sao bài này cần thêm chiều thời gian.
- [1631. Path With Minimum Effort](14-do-thi-bfs-dfs.md#p1631): đổi tiêu chí tối ưu của Dijkstra trên lưới.
- [1514. Path with Maximum Probability](14-do-thi-bfs-dfs.md#p1514): Dijkstra với phép nhân xác suất thay cho phép cộng.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Graph Theory)
- [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](14-do-thi-bfs-dfs.md#p1334) (Dijkstra's Algorithm, Dynamic Programming, Graph Theory)
- [1368. Minimum Cost to Make at Least One Valid Path in a Grid](14-do-thi-bfs-dfs.md#p1368) (Array, Dijkstra's Algorithm, Graph Theory)
- [1514. Path with Maximum Probability](14-do-thi-bfs-dfs.md#p1514) (Array, Dijkstra's Algorithm, Graph Theory)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Graph Theory)
- [1786. Number of Restricted Paths From First to Last Node](14-do-thi-bfs-dfs.md#p1786) (Dijkstra's Algorithm, Dynamic Programming, Graph Theory)

---

## <a id="p1931"></a>1931. Painting a Grid With Three Different Colors

**Độ khó:** Khó · **Tag:** Dynamic Programming, Graph Coloring · [Đề bài trên LeetCode](https://leetcode.com/problems/painting-a-grid-with-three-different-colors/) · [Lời giải 4 ngôn ngữ](../../hard/1931-painting-a-grid-with-three-different-colors/)

### Bài toán hỏi gì

Đếm số cách tô một lưới `m × n` (với `m ≤ 5`, `n ≤ 1000`) bằng ba màu sao cho hai ô chung cạnh không cùng màu. Kết quả lấy modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách tô: 3^(m·n) khả năng, hoàn toàn bất khả thi.
- **Quan sát kích thước:** một cạnh rất nhỏ (`m ≤ 5`), cạnh kia lớn. Đây là dấu hiệu của **quy hoạch động theo hồ sơ** (profile DP): coi mỗi cột `m` ô là một "siêu ô" và đi dọc theo cạnh dài.
- **Tương lai phụ thuộc vào gì?** Khi tô cột tiếp theo, ta chỉ cần biết màu của **cột ngay trước**: các cột xa hơn không chạm tới nó. Vậy trạng thái là cách tô một cột.
- Một cột hợp lệ khi các ô dọc liền nhau khác màu: ô đầu 3 lựa chọn, mỗi ô sau 2 lựa chọn, tổng `3 · 2^(m−1)` ≤ 48 trạng thái. Hai cột đứng cạnh nhau được khi **từng hàng** khác màu.
- Dựng sẵn đồ thị tương thích giữa các trạng thái (tối đa 48 · 48 cặp). Khi đó tô cả lưới = đi một đường độ dài `n` trên đồ thị này; đếm đường bằng quy hoạch động.

### Kiến thức cần có trước

- Quay lui để sinh mọi cấu hình hợp lệ của một cột.
- Quy hoạch động đếm đường đi theo từng bước, lấy modulo sau mỗi phép cộng.
- Bài cùng ý tưởng với lưới rộng 3: [1411. Number of Ways to Paint N × 3 Grid](05-toan-va-bit.md#p1411).

### Ý tưởng và sơ đồ

Với `m = 2`, có 6 cột hợp lệ (viết màu từ trên xuống bằng 0, 1, 2). Ví dụ cột `01` chỉ ghép được với cột mà hàng trên khác 0 và hàng dưới khác 1:

```mermaid
flowchart LR
    A["01"] --> B["10"]
    A --> C["12"]
    A --> D["20"]
    A -.-> X["02: hàng trên trùng 0"]
    A -.-> Y["21: hàng dưới trùng 1"]
```

Mỗi trạng thái của `m = 2` có đúng 3 láng giềng hợp lệ, nên `2 × 2` có `6 · 3 = 18` cách. Luồng tính tổng quát:

```mermaid
flowchart TD
    G["Sinh các cột hợp lệ<br/>K = 3 · 2^(m−1)"] --> H["Dựng danh sách tương thích<br/>nxt[i] = các cột j khác i ở mọi hàng"]
    H --> I["ways[i] = 1 cho cột đầu tiên"]
    I --> J{"Còn cột để tô?"}
    J -- "Có" --> K["new[j] = tổng ways[i] với i tương thích j<br/>(mod 10^9 + 7)"]
    K --> J
    J -- "Không" --> L(["Trả về tổng ways"])
```

### Các bước giải

1. Quay lui sinh mọi cột độ dài `m` có ô kề dọc khác màu.
2. Với mỗi cặp cột `(i, j)`, đánh dấu tương thích nếu không hàng nào trùng màu.
3. Khởi tạo `ways[i] = 1` cho mọi cột.
4. Lặp `n − 1` lần: `new[j] = Σ ways[i]` trên các `i` tương thích với `j`, lấy modulo.
5. Trả về tổng của `ways` modulo 10^9 + 7.

### Độ phức tạp

- **Thời gian:** O(n · K²) với `K ≤ 48`, khoảng 2.3·10^6 phép tính.
- **Bộ nhớ:** O(K²) cho danh sách tương thích, O(K) cho mảng `ways`.

### Sau bài này bạn nên biết

- **Cạnh ngắn làm trạng thái, cạnh dài làm vòng lặp**: mẫu chung của DP theo hồ sơ trên lưới.
- Tiền xử lý các trạng thái hợp lệ và quan hệ chuyển trước khi chạy DP giúp vòng lặp chính rất gọn.
- Đếm cách tô = đếm đường đi trên đồ thị trạng thái; với `n` cực lớn có thể dùng lũy thừa ma trận K × K.
- Luôn lấy modulo sau mỗi phép cộng (C# dùng `long` để tránh tràn khi cộng dồn).

### Bài nâng cao gợi ý

- [1411. Number of Ways to Paint N × 3 Grid](05-toan-va-bit.md#p1411): trường hợp riêng `m = 3`, chỉ có hai loại cột (dạng ABA và ABC).
- [1349. Maximum Students Taking Exam](#p1349): DP theo hàng với trạng thái là mặt nạ bit.
- [1659. Maximize Grid Happiness](#p1659): DP theo hồ sơ khó hơn, trạng thái là cả một dải ô.
- [790. Domino and Tromino Tiling](#p0790): đếm cách lát theo cột với vài trạng thái biên.

### Bài liên quan (cùng tag)

- [1411. Number of Ways to Paint N × 3 Grid](05-toan-va-bit.md#p1411) (Dynamic Programming, Graph Coloring)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)

---

## <a id="p1937"></a>1937. Maximum Number of Points with Cost

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-points-with-cost/) · [Lời giải 4 ngôn ngữ](../../medium/1937-maximum-number-of-points-with-cost/)

### Bài toán hỏi gì

Trên một lưới điểm `m × n` không âm, chọn ở mỗi hàng đúng một ô và cộng điểm của ô đó. Đi từ cột `c1` ở một hàng sang cột `c2` ở hàng kế tiếp bị trừ `|c1 − c2|`. Tìm tổng điểm lớn nhất sau khi trừ chi phí.

### Cách nghĩ

- **Quy hoạch động tự nhiên:** `dp[r][c] = points[r][c] + max_k (dp[r−1][k] − |k − c|)`. Đúng, nhưng mỗi ô phải xét mọi `k`, tốn O(n²) mỗi hàng; với `n` tới 10^5 là quá chậm.
- **Câu hỏi mở khóa:** làm sao tính `max_k (prev[k] − |k − c|)` cho **mọi** `c` trong O(n)? Trị tuyệt đối là thứ gây khó, nên **tách theo phía**:
  - `k ≤ c`: biểu thức là `prev[k] − (c − k)`;
  - `k ≥ c`: biểu thức là `prev[k] − (k − c)`.
- Định nghĩa `left[c]` = giá trị tốt nhất đến từ bên trái. Khi dịch `c` sang phải một ô, mọi ứng viên cũ đều bị trừ thêm đúng 1, và có thêm ứng viên mới `prev[c]`. Vậy `left[c] = max(left[c − 1] − 1, prev[c])`. Tương tự `right[c] = max(right[c + 1] − 1, prev[c])` khi quét từ phải sang.
- Mỗi "giá trị tốt nhất đang chạy" mất 1 điểm cho mỗi bước nó di chuyển, đúng bằng chi phí di chuyển. Khi đó `dp[r][c] = points[r][c] + max(left[c], right[c])`, chỉ O(n) mỗi hàng.

### Kiến thức cần có trước

- Quy hoạch động theo hàng với mảng lăn (chỉ giữ hàng trước).
- Kỹ thuật **max chạy** (prefix maximum) và tách trị tuyệt đối thành hai trường hợp.
- Dùng kiểu 64 bit khi tổng có thể vượt 2^31 (C# trả về `long`).

### Ý tưởng và sơ đồ

Phụ thuộc của một ô: thay vì đọc cả hàng trên, ô chỉ đọc hai giá trị đã gói sẵn:

```mermaid
flowchart TD
    P["Hàng trước: prev[0..n−1]"] --> L["Quét trái → phải<br/>left[c] = max(left[c−1] − 1, prev[c])"]
    P --> R["Quét phải → trái<br/>right[c] = max(right[c+1] − 1, prev[c])"]
    L --> D["dp[c] = points[r][c] + max(left[c], right[c])"]
    R --> D
```

Ví dụ `points = [[1, 2, 3], [1, 5, 1], [3, 1, 1]]`:

```mermaid
flowchart LR
    R0["Hàng 0<br/>prev = [1, 2, 3]"] --> R1["left = [1, 2, 3]<br/>right = [1, 2, 3]<br/>prev = [1+1, 5+2, 1+3] = [2, 7, 4]"]
    R1 --> R2["left = [2, 7, 6]<br/>right = [6, 7, 4]<br/>prev = [3+6, 1+7, 1+6] = [9, 8, 7]"]
    R2 --> A(["Kết quả 9"])
```

Đáp án 9 ứng với đường đi cột 2 → 1 → 0: điểm 3 + 5 + 3 = 11, trừ chi phí 1 + 1 = 2.

### Các bước giải

1. `prev` = hàng đầu tiên.
2. Với mỗi hàng tiếp theo:
   - tính `left` từ trái sang phải và `right` từ phải sang trái như trên;
   - `cur[c] = row[c] + max(left[c], right[c])`; gán `prev = cur`.
3. Trả về giá trị lớn nhất trong `prev`.

### Độ phức tạp

- **Thời gian:** O(m · n), ba lượt quét mỗi hàng.
- **Bộ nhớ:** O(n) cho các mảng lăn.

### Sau bài này bạn nên biết

- **Tách trị tuyệt đối** `|k − c|` thành hai phía là chìa khóa biến chuyển trạng thái O(n²) thành O(n).
- Mẫu `best = max(best − cost, newCandidate)` khi quét: giá trị tốt nhất "phai" dần theo khoảng cách.
- Cùng ý với "điểm tham quan tốt nhất": giữ `max(prev[k] + k)` rồi trừ `c`.
- Tổng điểm có thể tới 10^10: dùng số 64 bit.

### Bài nâng cao gợi ý

- [1014. Best Sightseeing Pair](#p1014): cùng mẹo tách `values[i] + i` và `values[j] − j`, phiên bản một chiều.
- [931. Minimum Falling Path Sum](#p0931): DP theo hàng, chỉ chuyển sang ba cột kề.
- [1289. Minimum Falling Path Sum II](#p1289): DP theo hàng với ràng buộc khác cột, tối ưu bằng giữ hai giá trị nhỏ nhất.
- [1131. Maximum of Absolute Value Expression](05-toan-va-bit.md#p1131): tách nhiều trị tuyệt đối thành các tổ hợp dấu.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p1947"></a>1947. Maximum Compatibility Score Sum

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask, Hungarian Algorithm, Bipartite Graph, Successive Shortest Path Algorithm, Matching (Graph), Perfect Matching, Minimum-Cost Flow, Flow Network · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-compatibility-score-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1947-maximum-compatibility-score-sum/)

### Bài toán hỏi gì

Có `m` học sinh và `m` người hướng dẫn (tối đa 8), ai cũng trả lời cùng một bộ câu hỏi có/không. Điểm của một cặp là số câu hai người trả lời giống nhau. Ghép mỗi học sinh với đúng một người hướng dẫn sao cho tổng điểm lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị ghép cặp: `m!` cách, với `m = 8` là 40 320 cách, mỗi cách cộng `m` điểm đã tính sẵn. Thực ra vẫn chạy kịp, nhưng không mở rộng được và tính lặp lại nhiều.
- **Quan sát lặp lại:** nếu học sinh 0 và 1 đã lấy hai người hướng dẫn {A, B}, thì cách tốt nhất cho các học sinh còn lại **không phụ thuộc** vào việc ai lấy A, ai lấy B. Chỉ cần biết **tập** người hướng dẫn đã bị dùng.
- Tập con của tối đa 8 phần tử biểu diễn bằng **bitmask** 8 bit, tổng cộng 256 trạng thái.
- Gán theo thứ tự học sinh: số bit 1 của mask cho biết đã gán bao nhiêu học sinh, nên học sinh tiếp theo là `popcount(mask)`. Mask là đủ làm trạng thái.
- Từ hoán vị `m!` ta giảm xuống `2^m · m` phép chuyển (khoảng 2 000): đó là sức mạnh của **DP trên tập con**.
- Về bản chất đây là bài ghép cặp hoàn hảo trọng số lớn nhất (thuật toán Hungary giải trong O(m³)), nhưng với `m <= 8` thì DP bitmask ngắn gọn và an toàn hơn.

### Kiến thức cần có trước

- Thao tác bit: kiểm tra `mask & (1 << j)`, bật bit `mask | (1 << j)`, đếm bit 1.
- Quy hoạch động "đẩy" (push DP) trên các trạng thái tăng dần.
- Bài DP bitmask khác: [1879. Minimum XOR Sum of Two Arrays](#p1879) có cấu trúc gần như giống hệt.

### Ý tưởng và sơ đồ

Chuyển trạng thái từ một mask:

```mermaid
flowchart TD
    M["mask: tập người hướng dẫn đã dùng<br/>dp[mask] = tổng tốt nhất"] --> I["i = popcount(mask)<br/>học sinh kế tiếp"]
    I --> J{"Người hướng dẫn j chưa có trong mask?"}
    J -- "Có" --> U["dp[mask | 1<<j] = max(dp[mask | 1<<j],<br/>dp[mask] + score[i][j])"]
    J -- "Không" --> S["Bỏ qua j"]
```

Một phần đồ thị trạng thái với `m = 3` (mask ghi dạng 3 bit, bit j là người hướng dẫn j):

```mermaid
flowchart LR
    Z["000"] -- "HS0 lấy NHD0" --> A["001"]
    Z -- "HS0 lấy NHD1" --> B["010"]
    A -- "HS1 lấy NHD1" --> AB["011"]
    B -- "HS1 lấy NHD0" --> AB
    AB -- "HS2 lấy NHD2" --> F["111"]
```

Hai đường khác nhau cùng tới `011`; DP chỉ giữ đường có tổng lớn hơn, đó là chỗ tiết kiệm so với duyệt hoán vị.

### Các bước giải

1. Tính trước `score[i][j]` = số câu trả lời giống nhau giữa học sinh `i` và người hướng dẫn `j`.
2. Khởi tạo `dp[0] = 0`, các ô khác là "chưa tới" (-1).
3. Duyệt `mask` từ 0 tới `2^m - 1`; bỏ qua ô chưa tới; đặt `i = popcount(mask)`.
4. Với mỗi `j` chưa có trong `mask`, cập nhật `dp[mask | 1 << j]`.
5. Trả về `dp[2^m - 1]`.

### Độ phức tạp

- **Thời gian:** O(m² · n + 2^m · m), với `n` là số câu hỏi.
- **Bộ nhớ:** O(m² + 2^m).

### Sau bài này bạn nên biết

- Khi `n` rất nhỏ (≤ 20) và bài hỏi về phân công một-một, hãy nghĩ ngay tới **DP bitmask**.
- Số bit 1 của mask có thể đóng vai "đã xử lý bao nhiêu phần tử", giúp bỏ bớt một chiều trạng thái.
- Duyệt mask tăng dần là thứ tự tô-pô hợp lệ vì chuyển trạng thái luôn bật thêm bit.
- Bài phân công tổng quát có thuật toán Hungary / luồng chi phí nhỏ nhất; đáng tìm hiểu khi `m` lớn.

### Bài nâng cao gợi ý

- [1879. Minimum XOR Sum of Two Arrays](#p1879): cùng khuôn DP bitmask ghép cặp, chỉ đổi hàm điểm.
- [2172. Maximum AND Sum of Array](05-toan-va-bit.md#p2172): phân phối vào các ô có sức chứa 2, dùng mask cơ số 3.
- [1349. Maximum Students Taking Exam](#p1349): DP bitmask theo từng hàng với ràng buộc lân cận.
- [1494. Parallel Courses II](#p1494): DP bitmask trên tập môn học đã học xong.

### Bài liên quan (cùng tag)

- [1595. Minimum Cost to Connect Two Groups of Points](#p1595) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Flow Network, Matching (Graph), Minimum-Cost Flow, Successive Shortest Path Algorithm)
- [1349. Maximum Students Taking Exam](#p1349) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Flow Network, Matching (Graph))
- [1434. Number of Ways to Wear Different Hats to Each Other](#p1434) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Matching (Graph), Perfect Matching)
- [1879. Minimum XOR Sum of Two Arrays](#p1879) (Array, Bipartite Graph, Bit Manipulation, Bitmask, Dynamic Programming, Hungarian Algorithm, Successive Shortest Path Algorithm)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1955"></a>1955. Count Number of Special Subsequences

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-special-subsequences/) · [Lời giải 4 ngôn ngữ](../../hard/1955-count-number-of-special-subsequences/)

### Bài toán hỏi gì

Mảng chỉ chứa các số 0, 1, 2. Đếm số dãy con (chọn theo chỉ số) có dạng **một hoặc nhiều số 0, tiếp theo một hoặc nhiều số 1, rồi một hoặc nhiều số 2**. Kết quả lấy theo modulo `10^9 + 7`.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi tập con chỉ số, `2^n` khả năng, chỉ dùng được cho `n` rất nhỏ (ta dùng cách này để sinh test).
- **Câu hỏi mở khóa:** khi đọc từ trái sang phải, một dãy con "đang dựng dở" cần nhớ gì? Không cần nhớ chi tiết, chỉ cần biết nó **đang ở pha nào**: mới có các số 0, đã sang các số 1, hay đã có số 2 (hoàn chỉnh).
- Vậy chỉ cần ba bộ đếm: `end0` (dạng `0+`), `end01` (dạng `0+1+`), `end012` (dạng `0+1+2+`).
- Khi gặp một phần tử, mỗi dãy con có hai lựa chọn: **bỏ qua** hoặc **lấy**. Đây là nguồn gốc của hệ số 2:
  - Gặp `0`: mỗi dãy `end0` bỏ hoặc lấy (×2), và số 0 này còn tự mở một dãy mới (+1). `end0 = 2·end0 + 1`.
  - Gặp `1`: mỗi dãy `end01` bỏ hoặc lấy (×2); mỗi dãy `end0` lấy số 1 này để chuyển pha. `end01 = 2·end01 + end0`.
  - Gặp `2`: tương tự, `end012 = 2·end012 + end01`.
- Các dãy ở pha khác không thể dùng phần tử này, nên chỉ có một lựa chọn (bỏ qua) và giữ nguyên.
- Đây là **DP theo trạng thái** cực gọn: trạng thái là "pha", chuyển trạng thái là "bỏ hay lấy".

### Kiến thức cần có trước

- Đếm dãy con bằng quy hoạch động "bỏ hay lấy".
- Số học modulo: cộng và nhân rồi lấy dư sau mỗi bước.
- Ý tưởng máy trạng thái (automaton) nhận dạng mẫu `0+1+2+`.

### Ý tưởng và sơ đồ

Máy trạng thái mô tả các pha của một dãy con:

```mermaid
stateDiagram-v2
    [*] --> P0: lấy 0
    P0 --> P0: lấy 0
    P0 --> P1: lấy 1
    P1 --> P1: lấy 1
    P1 --> P2: lấy 2
    P2 --> P2: lấy 2
```

Mỗi bộ đếm đếm số dãy con đang đứng ở một trạng thái. Lần theo `nums = [0, 1, 2, 2]`:

```mermaid
flowchart LR
    S["Đầu: (0, 0, 0)"] --> A["x = 0<br/>end0 = 2·0 + 1 = 1"]
    A --> B["x = 1<br/>end01 = 2·0 + 1 = 1"]
    B --> C["x = 2<br/>end012 = 2·0 + 1 = 1"]
    C --> D["x = 2<br/>end012 = 2·1 + 1 = 3"]
    D --> R(["Đáp án 3"])
```

Ba dãy con đó là `[0,1,2]` (lấy số 2 thứ nhất), `[0,1,2]` (lấy số 2 thứ hai) và `[0,1,2,2]`.

### Các bước giải

1. Khởi tạo `end0 = end01 = end012 = 0`.
2. Duyệt từng phần tử `x`:
   - `x = 0`: `end0 = (2·end0 + 1) mod M`.
   - `x = 1`: `end01 = (2·end01 + end0) mod M`.
   - `x = 2`: `end012 = (2·end012 + end01) mod M`.
3. Trả về `end012`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử một phép cập nhật.
- **Bộ nhớ:** O(1), chỉ ba biến.

### Sau bài này bạn nên biết

- Đếm dãy con khớp một **mẫu theo pha** thì trạng thái DP là "đã khớp tới đâu trong mẫu".
- Hệ số 2 đến từ lựa chọn "bỏ hay lấy" của các dãy đang ở đúng pha; hạng tử cộng thêm đến từ việc **chuyển pha**.
- Thứ tự cập nhật không quan trọng ở bài này vì mỗi phần tử chỉ thay đổi một bộ đếm; ở các bài khác, nhớ dùng giá trị **cũ** khi nhiều trạng thái cùng đổi.
- Lấy modulo sau mỗi bước; trong C# dùng `long` để `2·end` không tràn trước khi lấy dư.

### Bài nâng cao gợi ý

- [115. Distinct Subsequences](#p0115): đếm số lần một chuỗi xuất hiện như dãy con của chuỗi khác, cùng tư duy "khớp tới đâu".
- [940. Distinct Subsequences II](#p0940): đếm dãy con phân biệt, phải xử lý trùng lặp.
- [1987. Number of Unique Good Subsequences](04-xu-ly-chuoi.md#p1987): đếm dãy con nhị phân phân biệt với ràng buộc về số 0 đầu.
- [2207. Maximize Number of Subsequences in a String](04-xu-ly-chuoi.md#p2207): đếm dãy con hai ký tự theo pha, kết hợp tham lam.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p1959"></a>1959. Minimum Total Space Wasted With K Resizing Operations

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-total-space-wasted-with-k-resizing-operations/) · [Lời giải 4 ngôn ngữ](../../medium/1959-minimum-total-space-wasted-with-k-resizing-operations/)

### Bài toán hỏi gì

`nums[t]` là số phần tử một mảng động phải chứa ở thời điểm `t`. Dung lượng ban đầu chọn tùy ý, sau đó được đổi dung lượng tối đa `k` lần. Ở mỗi thời điểm, phần lãng phí là dung lượng trừ `nums[t]` (dung lượng phải đủ chứa). Hãy tối thiểu tổng lãng phí.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn tối đa `k` thời điểm đổi dung lượng, số tổ hợp là `C(n, k)`, quá lớn.
- **Câu hỏi mở khóa 1:** `k` lần đổi dung lượng thực chất làm gì? Chúng **cắt dòng thời gian thành tối đa `k + 1` khối liên tiếp**, mỗi khối có một dung lượng cố định.
- **Câu hỏi mở khóa 2:** trong một khối, dung lượng tốt nhất là bao nhiêu? Phải ít nhất bằng giá trị lớn nhất của khối, và lớn hơn chỉ thêm lãng phí. Vậy chi phí của khối `nums[l..r]` là `max · (r - l + 1) - sum`.
- Bài toán trở thành dạng kinh điển: **chia mảng thành tối đa `k + 1` đoạn liên tiếp để tổng chi phí nhỏ nhất**. Đây là **DP phân hoạch**.
- Trạng thái: `dp[i][s]` là lãng phí nhỏ nhất cho `i` thời điểm đầu, dùng đúng `s` khối. Chuyển trạng thái bằng cách chọn khối cuối `nums[l..i-1]`:
  `dp[i][s] = min over l < i of dp[l][s - 1] + cost(l, i - 1)`.
- Mẹo nhỏ để mỗi `cost` chỉ O(1): cho `l` chạy **lùi** từ `i - 1` về 0, cập nhật dần max và tổng của khối.

### Kiến thức cần có trước

- Quy hoạch động phân hoạch mảng thành các đoạn liên tiếp.
- Tính max và tổng của đoạn một cách tăng dần khi mở rộng đoạn.
- Tư duy chuyển "số thao tác" thành "số đoạn" (k thao tác cắt = k + 1 đoạn).

### Ý tưởng và sơ đồ

Với `nums = [10, 20, 15, 30, 20]`, `k = 2` (tối đa 3 khối), một cách chia tối ưu:

```mermaid
flowchart LR
    B1["Khối 1: [10]<br/>dung lượng 10<br/>lãng phí 0"] --> B2["Khối 2: [20, 15]<br/>dung lượng 20<br/>lãng phí 5"]
    B2 --> B3["Khối 3: [30, 20]<br/>dung lượng 30<br/>lãng phí 10"]
    B3 --> R(["Tổng 15"])
```

Sự phụ thuộc giữa các ô DP: `dp[i][s]` nhìn về mọi `dp[l][s - 1]` ở hàng trước, mỗi lựa chọn `l` cộng thêm chi phí khối cuối:

```mermaid
flowchart TD
    D0["dp[0][s-1]"] -- "+ cost(0, i-1)" --> T["dp[i][s]"]
    D1["dp[1][s-1]"] -- "+ cost(1, i-1)" --> T
    DD["..."] --> T
    DL["dp[i-1][s-1]"] -- "+ cost(i-1, i-1) = 0" --> T
```

### Các bước giải

1. Khởi tạo `dp` bằng vô cực, `dp[0][0] = 0`.
2. Với mỗi `i` từ 1 tới `n`: cho `l` chạy từ `i - 1` về 0, cập nhật `mx` và `total` của khối `nums[l..i-1]`, tính `cost = mx · (i - l) - total`, rồi với mỗi `s` từ 1 tới `k + 1` cập nhật `dp[i][s] = min(dp[i][s], dp[l][s - 1] + cost)`.
3. Trả về giá trị nhỏ nhất của `dp[n][s]` với `s` từ 1 tới `k + 1`.

### Độ phức tạp

- **Thời gian:** O(n² · k), với `n ≤ 200` là vài triệu phép tính.
- **Bộ nhớ:** O(n · k) cho bảng DP.

### Sau bài này bạn nên biết

- "Tối đa `k` lần thay đổi" thường tương đương "chia thành tối đa `k + 1` đoạn": hãy dịch đề sang ngôn ngữ phân hoạch.
- Trong một đoạn có tham số cố định, hãy tìm **giá trị tối ưu cục bộ** (ở đây là max) để có công thức chi phí đoạn.
- Duyệt điểm cắt theo chiều lùi giúp tính chi phí đoạn tăng dần, khỏi cần bảng tiền tố cho max.
- Có thể lấy `min` trên mọi `s ≤ k + 1`, vì dùng ít lần đổi hơn vẫn hợp lệ.

### Bài nâng cao gợi ý

- [1335. Minimum Difficulty of a Job Schedule](#p1335): cùng khung DP chia mảng thành đúng `d` đoạn, chi phí đoạn là max.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): chia thành `k` đoạn tối thiểu tổng lớn nhất; giải bằng DP hoặc tìm kiếm nhị phân.
- [813. Largest Sum of Averages](#p0813): DP phân hoạch với chi phí đoạn là trung bình.
- [1278. Palindrome Partitioning III](#p1278): DP phân hoạch chuỗi với chi phí đoạn là số ký tự cần sửa.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Prefix Sum)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](03-cua-so-truot.md#p0689) (Array, Dynamic Programming, Prefix Sum)
- [813. Largest Sum of Averages](#p0813) (Array, Dynamic Programming, Prefix Sum)
- [1000. Minimum Cost to Merge Stones](#p1000) (Array, Dynamic Programming, Prefix Sum)
- [1140. Stone Game II](#p1140) (Array, Dynamic Programming, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](#p1444) (Array, Dynamic Programming, Prefix Sum)

---

## <a id="p1981"></a>1981. Minimize the Difference Between Target and Chosen Elements

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/) · [Lời giải 4 ngôn ngữ](../../medium/1981-minimize-the-difference-between-target-and-chosen-elements/)

### Bài toán hỏi gì

Cho một ma trận các số nguyên dương nhỏ. Chọn **đúng một** số ở mỗi hàng sao cho tổng các số đã chọn gần một giá trị đích nhất; trả về độ lệch tuyệt đối nhỏ nhất giữa tổng đó và giá trị đích.

### Cách nghĩ

- **Ngây thơ:** thử mọi tổ hợp, n^m cách (70^70), hoàn toàn không khả thi.
- **Câu hỏi mở khóa:** ta không cần biết **chọn cái gì**, chỉ cần biết **những tổng nào đạt được**. Các giá trị nhỏ (≤ 70) và số hàng nhỏ (≤ 70), nên tổng lớn nhất chỉ khoảng 4900. Đây là dấu hiệu của DP **tập tổng đạt được** (giống subset sum): sau mỗi hàng, tập mới = {s + v | s thuộc tập cũ, v thuộc hàng}.
- **Cắt tỉa thông minh:** mọi tổng đã **vượt** `target` thì chỉ có thể lớn thêm (các số đều dương), nên càng đi càng xa đích. Trong các tổng vượt đích, chỉ **tổng nhỏ nhất** còn có ích. Vậy ta chỉ cần:
  - mảng `reach[s]` cho các `s ≤ target`;
  - một số `over` = tổng nhỏ nhất đã vượt `target`.
- Sắp xếp các giá trị phân biệt của mỗi hàng giúp dừng sớm: với một `s`, khi `s + v` lần đầu vượt `target` thì đó là ứng viên tốt nhất cho `over`, các `v` sau đều lớn hơn nên bỏ qua.

### Kiến thức cần có trước

- DP tập tổng (subset sum), như [416. Partition Equal Subset Sum](#p0416).
- Ý tưởng "trạng thái bị trội": bỏ những trạng thái chắc chắn không tốt hơn trạng thái khác.

### Ý tưởng và sơ đồ

Ví dụ `mat = [[1, 2], [5, 9]]`, `target = 7`:

```mermaid
flowchart LR
    S0["Trước hàng 0<br/>reach = {0}<br/>over = ∞"] -- "hàng [1, 2]" --> S1["reach = {1, 2}<br/>over = ∞"]
    S1 -- "hàng [5, 9]" --> S2["reach = {6, 7}<br/>over = min(1+9, 2+9) = 10"]
    S2 --> R(["Có tổng 7: đáp án 0"])
```

Xử lý một hàng:

```mermaid
flowchart TD
    A["Giá trị phân biệt của hàng, sắp tăng dần: vals"] --> B["newOver = over + vals[0]"]
    B --> C["Với mỗi s mà reach[s] đúng"]
    C --> D{"s + v ≤ target?"}
    D -- "Có" --> E["next[s + v] = đúng<br/>sang v tiếp theo"] --> D
    D -- "Không" --> F["newOver = min(newOver, s + v)<br/>dừng vòng v"]
    F --> C
```

Cuối cùng đáp án là giá trị nhỏ hơn giữa `target − (tổng lớn nhất ≤ target)` và `over − target`.

### Các bước giải

1. `reach = {0}`, `over = ∞`.
2. Với mỗi hàng: lấy giá trị phân biệt và sắp xếp; tạo `next` rỗng, `newOver = over + vals[0]`.
3. Với mỗi `s` đạt được và từng `v`: nếu `s + v ≤ target` đánh dấu `next[s + v]`; ngược lại cập nhật `newOver` rồi dừng.
4. Gán `reach = next`, `over = newOver`.
5. Trả về `min(over − target, target − max{s : reach[s]})`.

### Độ phức tạp

- **Thời gian:** O(m · target · n) trong trường hợp xấu nhất, khoảng 4 triệu bước với giới hạn của đề.
- **Bộ nhớ:** O(target) cho hai mảng đánh dấu.

### Sau bài này bạn nên biết

- Khi giá trị nhỏ, hãy DP trên **miền giá trị** (tập tổng) thay vì trên các lựa chọn.
- Cắt tỉa bằng tính đơn điệu: khi mọi số đều dương, một tổng đã vượt đích chỉ cần giữ bản nhỏ nhất.
- Có thể dùng bitset (dịch bit rồi OR) để tăng tốc tập tổng, đặc biệt trong Python với số nguyên lớn.
- Bẫy: phải chọn **đúng một** số mỗi hàng, nên tập tổng được thay mới hoàn toàn sau mỗi hàng, không giữ lại tổng cũ.

### Bài nâng cao gợi ý

- [416. Partition Equal Subset Sum](#p0416): DP tập tổng cơ bản nhất.
- [494. Target Sum](#p0494): đếm số cách đạt một tổng, cùng ý tưởng DP trên giá trị.
- [1774. Closest Dessert Cost](09-quay-lui.md#p1774): tìm tổng gần đích nhất, có thể vượt hoặc thiếu.
- [1755. Closest Subsequence Sum](#p1755): giá trị lớn nên không DP được, phải dùng meet in the middle.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p1997"></a>1997. First Day Where You Have Been in All the Rooms

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/) · [Lời giải 4 ngôn ngữ](../../medium/1997-first-day-where-you-have-been-in-all-the-rooms/)

### Bài toán hỏi gì

Có `n` phòng đánh số từ 0, mỗi ngày bạn ở đúng một phòng, ngày 0 ở phòng 0. Sau khi vào phòng `i`, nếu số lần đã vào phòng này là **lẻ** thì hôm sau bạn quay về phòng `nextVisit[i]` (một phòng không lớn hơn `i`); nếu là **chẵn** thì hôm sau sang phòng `i + 1`. Tìm ngày đầu tiên mà bạn đã ghé qua mọi phòng, lấy modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng ngày. Số ngày có thể tăng theo cấp số nhân (ví dụ mọi `nextVisit[i] = 0` cho khoảng 2^n ngày), nên mô phỏng là bất khả thi.
- **Đại lượng nên theo dõi:** các phòng được ghé lần đầu theo đúng thứ tự 0, 1, 2, ... (muốn tới `i + 1` phải đi qua `i`). Vậy hãy gọi `first[i]` là ngày đầu tiên đặt chân vào phòng `i`; đáp án là `first[n - 1]`.
- **Quan sát then chốt về tính chẵn lẻ:** lúc lần đầu đứng ở phòng `i`, mọi phòng trước nó đều đã được ghé một số **chẵn** lần (ta chỉ tiến lên sau một lần ghé chẵn). Phòng `i` có số lần là 1 (lẻ), nên hôm sau ta bị đẩy về `j = nextVisit[i]`.
- **Lịch sử lặp lại:** khi quay về `j`, số lần ghé `j` thành lẻ và mọi phòng từ `j + 1` tới `i - 1` vẫn chẵn. Đó **chính xác** là trạng thái vào ngày `first[j]`. Vì vậy hành trình từ `j` trở lại `i` lặp lại y hệt đoạn từ ngày `first[j]` tới ngày `first[i]`, mất `first[i] - first[j]` ngày.
- **Ghép lại:** từ ngày `first[i]`, mất 1 ngày để về `j`, `first[i] - first[j]` ngày để quay lại `i` (giờ đã chẵn), thêm 1 ngày để sang `i + 1`:
  `first[i + 1] = 2 · first[i] - first[nextVisit[i]] + 2`.
- Đây là DP mà mỗi trạng thái dùng lại "chi phí của một đoạn đã đi qua" thay vì mô phỏng lại đoạn đó.

### Kiến thức cần có trước

- Quy hoạch động một chiều với công thức truy hồi, như [70. Climbing Stairs](#p0070).
- Phép trừ theo modulo: kết quả có thể âm, cần cộng thêm modulo để đưa về không âm.

### Ý tưởng và sơ đồ

Hành trình từ lần đầu tới phòng `i` cho tới lần đầu tới `i + 1`:

```mermaid
flowchart LR
    A["Ngày first[i]<br/>vào phòng i lần 1 (lẻ)"] -- "1 ngày" --> B["Về phòng j = nextVisit[i]<br/>trạng thái giống ngày first[j]"]
    B -- "first[i] - first[j] ngày<br/>lặp lại đoạn cũ" --> C["Vào phòng i lần 2 (chẵn)"]
    C -- "1 ngày" --> D["Ngày first[i+1]<br/>vào phòng i + 1"]
```

Bảng DP cho `nextVisit = [0, 0, 2]`:

```mermaid
flowchart TD
    F0["first[0] = 0"] --> F1["first[1] = 2·0 - first[0] + 2 = 2"]
    F1 --> F2["first[2] = 2·2 - first[0] + 2 = 6"]
    F2 --> R(["Đáp án 6"])
```

Kiểm chứng bằng tay: ngày 0 phòng 0, ngày 1 phòng 0, ngày 2 phòng 1, ngày 3 phòng 0, ngày 4 phòng 0, ngày 5 phòng 1, ngày 6 phòng 2.

### Các bước giải

1. `first[0] = 0`.
2. Với `i` từ 0 tới `n - 2`: `first[i + 1] = (2 · first[i] - first[nextVisit[i]] + 2) mod M`, cộng thêm `M` nếu âm.
3. Trả về `first[n - 1]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phòng tính một lần.
- **Bộ nhớ:** O(n) cho mảng `first` (cần truy cập ngẫu nhiên `first[nextVisit[i]]`).

### Sau bài này bạn nên biết

- Khi mô phỏng bùng nổ, hãy tìm **trạng thái lặp lại** và dùng lại chi phí của đoạn đã tính (ở đây: hiệu hai mốc ngày).
- Lập luận bất biến (mọi phòng trước `i` đều chẵn) là chìa khóa để chứng minh công thức truy hồi.
- Trừ theo modulo trong C#/Java/JavaScript có thể ra số âm; luôn viết `((x % M) + M) % M`. Python tự đưa về không âm.

### Bài nâng cao gợi ý

- [70. Climbing Stairs](#p0070): công thức truy hồi một chiều cơ bản nhất.
- [2327. Number of People Aware of a Secret](#p2327): DP theo ngày, mỗi ngày phụ thuộc vào một đoạn ngày trước đó.
- [1871. Jump Game VII](#p1871): DP trên dãy, trạng thái phụ thuộc vào một khoảng phía trước, dùng tổng tiền tố.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p2008"></a>2008. Maximum Earnings From Taxi

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-earnings-from-taxi/) · [Lời giải 4 ngôn ngữ](../../medium/2008-maximum-earnings-from-taxi/)

### Bài toán hỏi gì

Một chiếc taxi chạy một chiều qua các điểm 1 đến `n`, mỗi lúc chở tối đa một khách. Mỗi yêu cầu có điểm đón, điểm trả và tiền boa; chở khách đó được trả quãng đường cộng tiền boa. Chọn các chuyến (chuyến mới có thể bắt đầu ngay tại điểm vừa trả khách) để tổng tiền lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập chuyến không chồng nhau, số tập tăng theo cấp số nhân.
- **Nhận dạng bài:** đây là **lập lịch khoảng có trọng số** (weighted interval scheduling): chọn các đoạn `[start, end]` không chồng lấn, tối đa tổng trọng số. Mẫu chuẩn là sắp theo điểm kết thúc rồi DP kèm tìm kiếm nhị phân, như [1235. Maximum Profit in Job Scheduling](#p1235).
- **Tận dụng giới hạn:** tọa độ chỉ từ 1 tới `n` (≤ 10^5), nên ta có thể đánh chỉ số DP theo **vị trí** thay vì theo chuyến, khỏi sắp xếp và khỏi tìm kiếm nhị phân.
- **Định nghĩa trạng thái:** `dp[p]` = tiền nhiều nhất kiếm được khi xe đã tới điểm `p`. Để tới `p` chỉ có hai khả năng:
  - Không có khách nào xuống tại `p`: giữ nguyên `dp[p - 1]`.
  - Vừa trả một khách của chuyến `(s, p, tip)`: chuyến đó được nhận khi xe ở `s`, nên được `dp[s] + (p - s + tip)`.
- Gom các chuyến theo **điểm trả** để khi tính `dp[p]` chỉ duyệt đúng những chuyến kết thúc tại `p`; mỗi chuyến được xét đúng một lần.

### Kiến thức cần có trước

- Quy hoạch động một chiều kiểu "lấy hoặc bỏ", như [198. House Robber](#p0198).
- Gom nhóm bằng mảng danh sách (bucket).
- Dùng số nguyên 64 bit khi tổng có thể vượt 2^31.

### Ý tưởng và sơ đồ

Phụ thuộc của một ô DP:

```mermaid
flowchart LR
    P1["dp[p - 1]<br/>đi qua p, không trả khách"] --> DP["dp[p] = max(...)"]
    S["dp[s] + (p - s + tip)<br/>với mỗi chuyến (s, p, tip)"] --> DP
```

Ví dụ `n = 5`, chuyến `[2, 5, 4]` và `[1, 5, 1]`:

```mermaid
flowchart TD
    D1["dp[1] = 0"] --> D2["dp[2] = 0"] --> D3["dp[3] = 0"] --> D4["dp[4] = 0"]
    D4 --> D5["dp[5] = max(dp[4] = 0,<br/>dp[2] + 3 + 4 = 7,<br/>dp[1] + 4 + 1 = 5) = 7"]
    D5 --> R(["Đáp án 7"])
```

### Các bước giải

1. Tạo `ending[p]`: danh sách `(start, end - start + tip)` của các chuyến trả khách tại `p`.
2. `dp[0..n] = 0`. Với `p` từ 1 tới `n`: `dp[p] = dp[p - 1]`, rồi với mỗi chuyến trong `ending[p]` cập nhật `dp[p] = max(dp[p], dp[start] + gain)`.
3. Trả về `dp[n]` (kiểu `long` trong C#).

### Độ phức tạp

- **Thời gian:** O(n + m) với m là số chuyến.
- **Bộ nhớ:** O(n + m).

### Sau bài này bạn nên biết

- Nhận ra **lập lịch khoảng có trọng số** dưới lớp vỏ câu chuyện.
- Khi tọa độ nhỏ, DP **theo tọa độ** thay cho "sắp xếp + tìm kiếm nhị phân".
- Trạng thái "tốt nhất tới vị trí p" luôn có chuyển trạng thái "không làm gì" từ `p - 1`, giúp `dp` không giảm.
- Chuyến kết thúc tại `s` và chuyến bắt đầu tại `s` không chồng nhau: dùng `dp[start]`, không phải `dp[start - 1]`.

### Bài nâng cao gợi ý

- [1235. Maximum Profit in Job Scheduling](#p1235): cùng mô hình nhưng thời gian tới 10^9, buộc phải sắp xếp và tìm kiếm nhị phân.
- [1751. Maximum Number of Events That Can Be Attended II](#p1751): thêm giới hạn số sự kiện được chọn, DP hai chiều.
- [2054. Two Best Non-Overlapping Events](17-sap-xep-heap-chia-de-tri.md#p2054): chỉ chọn tối đa hai đoạn, luyện kỹ thuật max hậu tố kèm tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Hash Table, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table, Sorting)
- [354. Russian Doll Envelopes](#p0354) (Array, Binary Search, Dynamic Programming, Sorting)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Hash Table, Sorting)

---

## <a id="p2088"></a>2088. Count Fertile Pyramids in a Land

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/count-fertile-pyramids-in-a-land/) · [Lời giải 4 ngôn ngữ](../../hard/2088-count-fertile-pyramids-in-a-land/)

### Bài toán hỏi gì

Cho một lưới 0/1 (ô 1 là đất màu mỡ). Đếm tất cả các "kim tự tháp" (đỉnh ở trên, mỗi hàng bên dưới rộng thêm một ô về mỗi phía) và các "kim tự tháp ngược" (đỉnh ở dưới, mở rộng lên trên) chỉ gồm ô 1 và cao ít nhất hai hàng.

### Cách nghĩ

- **Ngây thơ:** với mỗi ô làm đỉnh, thử từng chiều cao và kiểm tra cả hình. Một kim tự tháp chiều cao `h` có khoảng `h²` ô, nên tổng chi phí có thể lên tới O(m · n · min(m, n)²): quá chậm cho lưới lớn.
- **Câu hỏi then chốt:** một kim tự tháp cao `t` với đỉnh ở `(i, j)` gồm những gì? Bỏ đỉnh đi, phần còn lại chính là **ba kim tự tháp cao `t - 1`** có đỉnh ở ba ô ngay bên dưới: `(i+1, j-1)`, `(i+1, j)`, `(i+1, j+1)`. Chúng chồng lên nhau và phủ kín đúng phần thân bên dưới.
- Từ đó có công thức quy hoạch động: gọi `h(i, j)` là chiều cao lớn nhất của kim tự tháp có đỉnh ở `(i, j)`. Với ô 1 không nằm ở mép trái/phải: `h(i, j) = 1 + min(h(i+1, j-1), h(i+1, j), h(i+1, j+1))`. Ô 0 cho `h = 0`, ô 1 ở mép chỉ cao được `1`.
- **Đếm:** nếu đỉnh cao tối đa `h`, thì mọi chiều cao `2, 3, ..., h` đều là một kim tự tháp khác nhau, nên đỉnh này góp `h - 1`.
- Kim tự tháp ngược chỉ là kim tự tháp thường trên lưới **lật ngược**: chạy lại cùng hàm với thứ tự hàng đảo chiều. Không cần viết hai công thức.
- Đây là "họ hàng" của bài hình vuông lớn nhất ([221. Maximal Square](#p0221)): ở đó một hình vuông cần ba hình vuông nhỏ hơn ở trái, trên, chéo; ở đây là ba ô bên dưới.

### Kiến thức cần có trước

- Quy hoạch động trên lưới, đặc biệt mẫu "lấy min của ba hàng xóm" như [221. Maximal Square](#p0221).
- Tối ưu bộ nhớ DP: chỉ giữ hàng ngay trước đó.
- Kỹ thuật tái sử dụng: biến đổi đầu vào (lật lưới) thay vì viết lại thuật toán.

### Ý tưởng và sơ đồ

Một kim tự tháp cao 3 tại đỉnh `A` được ghép từ ba kim tự tháp cao 2 ở ba ô ngay dưới:

```mermaid
flowchart TD
    A["Đỉnh (i, j)<br/>muốn cao t"] --> L["(i+1, j-1)<br/>cần cao ≥ t-1"]
    A --> M["(i+1, j)<br/>cần cao ≥ t-1"]
    A --> R["(i+1, j+1)<br/>cần cao ≥ t-1"]
    L --> K["h(i, j) = 1 + min(ba giá trị)"]
    M --> K
    R --> K
    K --> C(["Góp h - 1 kim tự tháp"])
```

Ví dụ lưới 2 × 4 `[[0,1,1,0],[1,1,1,1]]`, tính từ hàng dưới lên:

```mermaid
flowchart LR
    B["Hàng dưới: 1 1 1 1<br/>h = 1 1 1 1 (mép và hàng cuối)"] --> T["Hàng trên: 0 1 1 0<br/>h = 0 2 2 0"]
    T --> S["Kim tự tháp: (2-1) + (2-1) = 2"]
    S --> I["Lật lưới, đếm ngược: 0"]
    I --> Z(["Tổng = 2"])
```

Thứ tự tính rất quan trọng: `h` của một hàng phụ thuộc hàng **bên dưới**, nên với kim tự tháp thường ta duyệt từ dưới lên; với kim tự tháp ngược ta duyệt từ trên xuống.

### Các bước giải

1. Viết hàm `count(rows)`: duyệt các hàng theo thứ tự cho trước, giữ mảng `below` là chiều cao của hàng vừa xử lý.
2. Với mỗi ô của hàng hiện tại: ô 0 cho 0; ô 1 ở mép cho 1; ô 1 khác cho `1 + min` của ba ô liền kề trong `below`. Cộng `h - 1` vào tổng.
3. Kết quả là `count(lưới duyệt từ dưới lên) + count(lưới duyệt từ trên xuống)`.

### Độ phức tạp

- **Thời gian:** O(m · n): mỗi ô tính O(1), chạy hai lượt.
- **Bộ nhớ:** O(n): chỉ giữ hai hàng chiều cao.

### Sau bài này bạn nên biết

- Mẫu **"hình lớn = hình nhỏ hơn ở các hàng xóm, lấy min"** áp dụng cho hình vuông, kim tự tháp và nhiều hình có cấu trúc lặp.
- **Đếm bằng chiều cao tối đa:** một đỉnh có `h` tối đa sinh ra đúng `h - 1` hình (hoặc `h` hình nếu hình cao 1 cũng tính), không cần liệt kê.
- **Lật đầu vào** để tái dùng lời giải cho bài toán đối xứng.
- Cẩn thận với cột mép: ô ở cột 0 hoặc cột cuối không có đủ ba hàng xóm, nên chỉ cao được 1.

### Bài nâng cao gợi ý

- [221. Maximal Square](#p0221): hình vuông toàn 1 lớn nhất, cùng công thức min của ba hàng xóm.
- [1277. Count Square Submatrices with All Ones](#p1277): đếm mọi hình vuông, dùng đúng mẹo "đỉnh cao h góp h hình".
- [85. Maximal Rectangle](07-ngan-xep.md#p0085): hình chữ nhật toàn 1 lớn nhất, cần thêm ngăn xếp đơn điệu theo từng hàng.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p2140"></a>2140. Solving Questions With Brainpower

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/solving-questions-with-brainpower/) · [Lời giải 4 ngôn ngữ](../../medium/2140-solving-questions-with-brainpower/)

### Bài toán hỏi gì

Có một dãy câu hỏi theo thứ tự cố định, mỗi câu cho một số điểm và một "mức tốn sức". Nếu trả lời câu `i`, bạn được điểm của nó nhưng phải bỏ qua đúng bấy nhiêu câu kế tiếp. Hãy chọn các câu để tổng điểm lớn nhất.

### Cách nghĩ

- **Ngây thơ:** với mỗi câu, thử "làm" hoặc "bỏ", tức là duyệt mọi tập con: O(2^n), không khả thi với n tới 10^5.
- **Quan sát:** tại câu `i`, chỉ có hai lựa chọn, và mỗi lựa chọn đưa ta tới một **bài toán con cùng dạng**: bỏ câu `i` thì còn lại "tốt nhất từ `i + 1`"; làm câu `i` thì được `points[i]` cộng "tốt nhất từ `i + power[i] + 1`". Bài toán con chỉ phụ thuộc vào **chỉ số bắt đầu**, nên số trạng thái chỉ là n.
- **Chọn chiều duyệt:** nếu đi từ trái sang phải, quyết định ở câu `i` ảnh hưởng tới các câu phía sau, rất khó ghi lại "đang bị cấm tới đâu". Đi **từ phải sang trái** thì mọi thứ gọn gàng: khi tính `dp[i]`, cả `dp[i + 1]` lẫn `dp[i + power + 1]` đều đã biết.
- Đây là họ hàng của House Robber: "lấy thì phải nhảy qua vài phần tử", chỉ khác là bước nhảy thay đổi theo từng câu.

### Kiến thức cần có trước

- Quy hoạch động một chiều, ví dụ [70. Climbing Stairs](#p0070) (Climbing Stairs).
- Định nghĩa trạng thái theo **hậu tố** ("tốt nhất từ i trở đi") thay vì tiền tố.
- Tràn số: tổng điểm có thể vượt 2^31 (10^5 câu × 10^5 điểm), C# phải dùng `long`.

### Ý tưởng và sơ đồ

Định nghĩa `dp[i]` = điểm lớn nhất khi chỉ xét các câu từ `i` tới cuối; `dp[n] = 0`.

```mermaid
flowchart TD
    I["Đang ở câu i"] --> Q{"Làm hay bỏ?"}
    Q -- "Bỏ" --> S["dp[i + 1]"]
    Q -- "Làm" --> T["points[i] + dp[i + power[i] + 1]<br/>(0 nếu vượt cuối)"]
    S --> M(["dp[i] = max của hai nhánh"])
    T --> M
```

Lần vết với `questions = [[3,2],[4,3],[4,4],[2,5]]` (điền từ phải sang trái):

```mermaid
flowchart RL
    D4["dp[4] = 0"] --> D3["dp[3] = max(0, 2) = 2"]
    D3 --> D2["dp[2] = max(2, 4) = 4"]
    D2 --> D1["dp[1] = max(4, 4) = 4"]
    D1 --> D0["dp[0] = max(4, 3 + dp[3]) = 5"]
```

Ở `dp[0]`, làm câu 0 thì phải bỏ câu 1 và 2, nhảy tới câu 3: `3 + dp[3] = 5`.

### Các bước giải

1. Tạo mảng `dp` dài `n + 1`, toàn số 0.
2. Duyệt `i` từ `n - 1` về 0: tính `next = i + power[i] + 1`, `take = points[i] + (next < n ? dp[next] : 0)`.
3. Gán `dp[i] = max(dp[i + 1], take)`.
4. Trả về `dp[0]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi câu tính một lần với hai phép tra cứu.
- **Bộ nhớ:** O(n) cho mảng `dp` (không giảm được xuống O(1) dễ dàng vì bước nhảy có thể xa).

### Sau bài này bạn nên biết

- Khi một lựa chọn **ảnh hưởng tới tương lai**, hãy thử định nghĩa trạng thái theo hậu tố và duyệt ngược; khi đó các phụ thuộc đều trỏ về phía đã tính.
- Mẫu "chọn hoặc bỏ, chọn thì nhảy" xuất hiện rất nhiều: House Robber, lập lịch công việc, nhận chuyến taxi.
- Cẩn thận chỉ số `i + power + 1` có thể vượt `n` rất xa: kiểm tra biên trước khi đọc mảng.

### Bài nâng cao gợi ý

- [198. House Robber](#p0198): trường hợp riêng với bước nhảy luôn bằng 1.
- [740. Delete and Earn](#p0740): biến đổi về House Robber trên miền giá trị.
- [2008. Maximum Earnings From Taxi](#p2008): chọn chuyến thì nhảy tới điểm kết thúc, cần thêm tra cứu theo vị trí.
- [1235. Maximum Profit in Job Scheduling](#p1235): bước nhảy tìm bằng tìm kiếm nhị phân trên thời điểm bắt đầu.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p2167"></a>2167. Minimum Time to Remove All Cars Containing Illegal Goods

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-remove-all-cars-containing-illegal-goods/) · [Lời giải 4 ngôn ngữ](../../hard/2167-minimum-time-to-remove-all-cars-containing-illegal-goods/)

### Bài toán hỏi gì

Một đoàn tàu được mô tả bởi chuỗi nhị phân, toa `'1'` chứa hàng cấm và phải bị bỏ đi. Bỏ toa ở hai đầu tốn 1 đơn vị thời gian, bỏ toa ở giữa tốn 2. Tìm tổng thời gian nhỏ nhất để bỏ hết các toa `'1'`.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn "bỏ bao nhiêu toa từ đầu trái" và "bao nhiêu toa từ đầu phải", phần ở giữa thì bỏ lẻ từng toa `'1'` với giá 2. Có O(n²) cặp, mỗi cặp đếm số `'1'` ở giữa (dùng tổng tiền tố thì O(1)), tổng O(n²): với n = 2·10^5 là quá chậm.
- **Quan sát cấu trúc:** mọi phương án tối ưu đều chia đoàn tàu thành **ba đoạn**: tiền tố bỏ từ trái (giá = độ dài), đoạn giữa bỏ lẻ (giá = 2 × số `'1'`), hậu tố bỏ từ phải (giá = độ dài). Bỏ một toa `'0'` ở giữa không bao giờ có lợi.
- **Câu hỏi then chốt:** nếu cố định điểm `i` là nơi hậu tố bắt đầu sau đó, thì phần `s[0..i]` cần chi phí tốt nhất bao nhiêu? Gọi đó là `left(i)`. Toa `i` hoặc thuộc tiền tố bỏ từ trái (khi đó cả `s[0..i]` bỏ hết, giá `i + 1`), hoặc thuộc đoạn giữa (giá `left(i-1)` cộng 2 nếu toa là `'1'`). Vậy:

  `left(i) = min(left(i-1) + 2·[s[i] = '1'], i + 1)`

- Đáp án là `min(n, min_i (left(i) + n - 1 - i))`, trong đó `n` là phương án bỏ hết từ phải.
- Nhìn kỹ, đây là biến thể của **Kadane**: ta chọn một đoạn giữa sao cho "tiết kiệm" nhiều nhất so với việc bỏ hết toa.

### Kiến thức cần có trước

- Quy hoạch động một chiều với hai lựa chọn tại mỗi bước.
- Thuật toán Kadane trong [53. Maximum Subarray](#p0053).
- Kỹ thuật chia mảng thành tiền tố / đoạn giữa / hậu tố.

### Ý tưởng và sơ đồ

Ba đoạn của một phương án:

```mermaid
flowchart LR
    L["Tiền tố<br/>bỏ từ trái<br/>giá = độ dài"] --> M["Đoạn giữa<br/>mỗi '1' giá 2<br/>'0' giữ lại"] --> R["Hậu tố<br/>bỏ từ phải<br/>giá = độ dài"]
```

Chuyển trạng thái tại mỗi toa `i`:

```mermaid
flowchart TD
    P["left(i-1)"] --> C{"Toa i là gì?"}
    C -- "'1'" --> A["left(i-1) + 2"]
    C -- "'0'" --> B["left(i-1)"]
    A --> MIN["left(i) = min(lựa chọn, i + 1)"]
    B --> MIN
    MIN --> ANS["best = min(best, left(i) + n - 1 - i)"]
```

Lần theo `s = "1100101"` (n = 7):

| i | s[i] | left(i) | left + (n-1-i) |
|---|---|---|---|
| 0 | 1 | 1 | 7 |
| 1 | 1 | 2 | 7 |
| 2 | 0 | 2 | 6 |
| 3 | 0 | 2 | 5 |
| 4 | 1 | 4 | 6 |
| 5 | 0 | 4 | 5 |
| 6 | 1 | 6 | 6 |

Đáp án 5: bỏ 2 toa đầu từ trái, toa `'1'` ở vị trí 4 bỏ lẻ (giá 2), và toa cuối bỏ từ phải (giá 1).

### Các bước giải

1. Đặt `best = n`, `left = 0`.
2. Với mỗi `i`, cập nhật `left = min(left + (s[i] == '1' ? 2 : 0), i + 1)`.
3. Cập nhật `best = min(best, left + n - 1 - i)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ giữ hai biến.

### Sau bài này bạn nên biết

- Khi thao tác chỉ có thể diễn ra ở **hai đầu hoặc ở giữa**, hãy mô hình hoá lời giải thành **tiền tố + giữa + hậu tố** và cố định một điểm cắt.
- DP với lựa chọn "bắt đầu lại" (`i + 1`) hoặc "kéo dài" (`left + chi phí`) chính là khung của Kadane.
- Đừng quên phương án biên: bỏ hết từ một phía (giá `n`), hoặc chuỗi toàn `'0'` (giá 0).
- Có thể làm cách khác: tính `left` và `right` riêng bằng hai lượt rồi ghép tại mọi điểm cắt; cách một lượt chỉ gộp lại cho gọn.

### Bài nâng cao gợi ý

- [53. Maximum Subarray](#p0053): Kadane gốc, cùng kiểu "kéo dài hoặc bắt đầu lại".
- [926. Flip String to Monotone Increasing](#p0926): DP một lượt trên chuỗi nhị phân với điểm cắt.
- [1653. Minimum Deletions to Make String Balanced](11-tham-lam.md#p1653): cùng mẫu điểm cắt trái/phải trên chuỗi hai ký tự.
- [121. Best Time to Buy and Sell Stock](#p0121): duy trì giá trị tốt nhất của tiền tố trong một lượt duyệt.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p2188"></a>2188. Minimum Time to Finish the Race

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-finish-the-race/) · [Lời giải 4 ngôn ngữ](../../hard/2188-minimum-time-to-finish-the-race/)

### Bài toán hỏi gì

Mỗi loại lốp `[f, r]` chạy vòng đầu mất `f` giây, mỗi vòng sau chậm gấp `r` lần vòng trước. Có thể thay một lốp mới (loại bất kỳ, không giới hạn số lượng) với chi phí cố định `changeTime`. Tìm tổng thời gian nhỏ nhất để chạy đủ số vòng yêu cầu.

### Cách nghĩ

- **Ngây thơ:** quy hoạch động theo trạng thái (số vòng đã chạy, lốp đang dùng, đã chạy bao nhiêu vòng trên lốp này). Trạng thái quá nhiều, và thời gian vòng tăng theo hàm mũ nên số rất lớn.
- **Chia cuộc đua thành các "chặng":** mỗi chặng là một dãy vòng liên tiếp trên **một lốp mới**. Đáp án là tổng chi phí các chặng cộng `changeTime` giữa chúng. Đây là bài toán **cắt một đoạn dài thành các mảnh**, giống bài đổi tiền hay cắt thanh gỗ.
- **Câu hỏi then chốt: một chặng dài được bao nhiêu?** Vòng thứ `k` của lốp tốn `f · r^(k-1)`, với `r ≥ 2` tăng gấp đôi trở lên mỗi vòng. Khi chi phí vòng tiếp theo đã từ `changeTime + f` trở lên, thay ngay một lốp mới cùng loại chắc chắn không tệ hơn. Vì `changeTime ≤ 10⁵`, ngưỡng này đạt được sau khoảng 18 vòng. Vậy **mọi chặng hữu ích đều ngắn**, dù tổng số vòng lên tới 1000.
- Từ đó tách bài toán làm hai tầng:
  1. `best[k]` = chặng `k` vòng rẻ nhất trong mọi loại lốp (k tối đa khoảng 18).
  2. `dp[i] = min(dp[i - k] + changeTime + best[k])`: chọn chặng cuối dài `k`.
- **Mẹo biên:** mỗi chặng đều "trả" `changeTime` trước khi chạy, nhưng chặng đầu tiên không cần thay lốp. Đặt `dp[0] = -changeTime` để triệt tiêu lần trả thừa đó, công thức chuyển trạng thái giữ nguyên dạng.

### Kiến thức cần có trước

- Quy hoạch động một chiều kiểu "chọn mảnh cuối" như [70. Climbing Stairs](#p0070) và bài đổi tiền.
- Cấp số nhân và đánh giá tốc độ tăng của hàm mũ.
- Tiền xử lý để giảm số lựa chọn trong bước chuyển trạng thái.

### Ý tưởng và sơ đồ

Ví dụ `tires = [[2, 3], [3, 4]]`, `changeTime = 5`, cần 4 vòng. Lốp `[2, 3]` có các vòng 2, 6, 18, ... nên `best[1] = 2`, `best[2] = 8`; vòng thứ ba tốn 18 ≥ 5 + 2 nên dừng. Phương án tốt nhất là hai chặng 2 vòng:

```mermaid
flowchart LR
    A["Chặng 1: lốp 2,3<br/>2 + 6 = 8"] --> B["Thay lốp<br/>+5"]
    B --> C["Chặng 2: lốp 2,3<br/>2 + 6 = 8"]
    C --> R(["Tổng 8 + 5 + 8 = 21"])
```

Hai tầng của lời giải:

```mermaid
flowchart TD
    T["Mỗi lốp f, r"] --> B["Cộng dồn f, f·r, f·r², ...<br/>cập nhật best[k]"]
    B --> S{"Vòng kế tiếp ≥ changeTime + f?"}
    S -- "Chưa" --> B
    S -- "Rồi" --> X["Dừng lốp này"]
    X --> D["dp[0] = -changeTime"]
    D --> F["dp[i] = min theo k: dp[i-k] + changeTime + best[k]"]
    F --> OUT(["Trả về dp[numLaps]"])
```

### Các bước giải

1. Khởi tạo `best[k] = ∞` cho `k = 1..numLaps`.
2. Với mỗi lốp `[f, r]`: cộng dồn thời gian các vòng, cập nhật `best[k]`; dừng khi vòng tiếp theo tốn từ `changeTime + f` trở lên.
3. `dp[0] = -changeTime`; với `i = 1..numLaps`, thử mọi `k ≤ i` có `best[k]` hữu hạn: `dp[i] = min(dp[i], dp[i - k] + changeTime + best[k])`.
4. Trả về `dp[numLaps]`.

### Độ phức tạp

- **Thời gian:** O(T · L + numLaps · L), T là số loại lốp, L khoảng 18 là độ dài chặng hữu ích tối đa.
- **Bộ nhớ:** O(numLaps) cho `best` và `dp`.

### Sau bài này bạn nên biết

- **Phân rã thành các mảnh độc lập** (ở đây là chặng) thường biến bài nhiều trạng thái thành DP một chiều "chọn mảnh cuối".
- Khi chi phí tăng theo hàm mũ, số mảnh "đáng dùng" rất nhỏ; hãy tìm **ngưỡng cắt** để giới hạn lựa chọn.
- Mẹo khởi tạo `dp[0]` bằng giá trị âm để bù một chi phí không phải trả ở lần đầu.
- Cẩn thận tràn số khi nhân `r` liên tục: dừng trước khi vòng quá đắt, và dùng `long` trong C#.

### Bài nâng cao gợi ý

- [322. Coin Change](#p0322): DP "chọn mảnh cuối" với số mảnh không giới hạn, khuôn mẫu gốc của bước tổng hợp.
- [983. Minimum Cost For Tickets](#p0983): chọn loại vé phủ một đoạn ngày, cùng ý tưởng ghép các đoạn có chi phí.
- [1105. Filling Bookcase Shelves](#p1105): chia dãy thành các đoạn liên tiếp với chi phí mỗi đoạn, DP theo đoạn cuối.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p2209"></a>2209. Minimum White Tiles After Covering With Carpets

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/) · [Lời giải 4 ngôn ngữ](../../hard/2209-minimum-white-tiles-after-covering-with-carpets/)

### Bài toán hỏi gì

Sàn nhà là một chuỗi nhị phân, `'1'` là viên gạch trắng. Có `numCarpets` tấm thảm, mỗi tấm phủ `carpetLen` viên liên tiếp (các tấm được phép chồng lên nhau). Hãy đặt thảm sao cho số gạch trắng còn lộ ra là ít nhất.

### Cách nghĩ

- **Tham lam thất bại:** "đặt thảm vào cửa sổ có nhiều gạch trắng nhất trước" nghe hợp lý nhưng sai, vì tấm thảm đầu có thể cắt ngang hai cụm trắng mà hai tấm thảm đặt khác đi sẽ phủ trọn. Các tấm thảm tương tác với nhau, nên cần **quy hoạch động**.
- **Chọn trạng thái:** hãy nhìn vào **viên gạch cuối** của một tiền tố. Gọi `dp[j][i]` = số gạch trắng lộ ra ít nhất trong `i` viên đầu khi dùng tối đa `j` tấm thảm.
- **Câu hỏi mấu chốt:** viên `i - 1` có được phủ không?
  - **Không phủ:** `dp[j][i - 1] + (floor[i - 1] == '1')`.
  - **Có phủ:** có thể giả sử tấm thảm phủ nó **kết thúc đúng tại đó**. Một tấm thảm thò ra bên phải có thể dịch sang trái mà không phủ ít đi gạch nào trong tiền tố. Tấm thảm khi đó che các viên `i - carpetLen .. i - 1`, phần còn lại là `dp[j - 1][max(0, i - carpetLen)]`.
- **Vì sao đủ:** hai lựa chọn trên bao quát mọi cách đặt, và mỗi lựa chọn quy về bài toán nhỏ hơn (tiền tố ngắn hơn hoặc ít thảm hơn).
- **Mẹo nhanh:** nếu `numCarpets * carpetLen ≥ n` thì có thể phủ kín sàn, trả về 0 ngay.

### Kiến thức cần có trước

- Quy hoạch động "lấy / không lấy" trên tiền tố, như [198. House Robber](#p0198).
- Đếm tiền tố (số gạch trắng trong `i` viên đầu) làm hàng cơ sở `dp[0]`.
- Tối ưu bộ nhớ bằng hai mảng luân phiên.

### Ý tưởng và sơ đồ

Sự phụ thuộc của một ô trong bảng DP:

```mermaid
flowchart LR
    A["dp[j][i - 1]<br/>(cùng hàng, ô trái)"] -- "không phủ viên i-1<br/>+ 1 nếu trắng" --> C["dp[j][i]"]
    B["dp[j - 1][i - L]<br/>(hàng trên, lùi L ô)"] -- "thảm kết thúc tại viên i-1" --> C
```

Vì hàng `j` chỉ cần hàng `j - 1`, ta giữ hai mảng `prev` và `cur`.

Ví dụ `floor = "10110101"`, 2 thảm, mỗi tấm dài 2. Có 5 gạch trắng ở các chỉ số 0, 2, 3, 5, 7:

```mermaid
flowchart TD
    S["Không thảm: lộ 5 gạch trắng<br/>(chỉ số 0, 2, 3, 5, 7)"] --> T1["Thảm 1 phủ viên 2..3<br/>(cửa sổ duy nhất có 2 gạch trắng)<br/>còn lộ 3"]
    T1 --> T2["Mọi cửa sổ dài 2 khác chỉ có 1 gạch trắng<br/>thảm 2 phủ thêm 1<br/>còn lộ 2"]
    T2 --> R(["dp[2][8] = 2"])
```

DP không cần "nhìn" ra cửa sổ đẹp như ta vừa làm: nó thử mọi vị trí kết thúc của thảm và tự giữ lại phương án tốt nhất.

### Các bước giải

1. Nếu `numCarpets * carpetLen ≥ n`, trả về 0.
2. `prev[i]` = số `'1'` trong `i` viên đầu (không dùng thảm).
3. Lặp `numCarpets` lần: `cur[0] = 0`; với `i = 1..n`, `cur[i] = min(cur[i - 1] + trắng(i - 1), prev[max(0, i - carpetLen)])`; rồi `prev = cur`.
4. Trả về `prev[n]`.

### Độ phức tạp

- **Thời gian:** O(n · numCarpets), tối đa khoảng 10^6 phép tính.
- **Bộ nhớ:** O(n) nhờ hai mảng luân phiên.

### Sau bài này bạn nên biết

- Khi tham lam không chắc đúng, hãy thử phản ví dụ nhỏ; nếu có, chuyển sang DP.
- Kỹ thuật **"chuẩn hoá lựa chọn"**: giả sử đối tượng được đặt ở vị trí chuẩn (thảm kết thúc đúng tại viên cuối) để giảm số trường hợp.
- Trạng thái "tối đa `j`" (không phải "đúng `j`") giúp không phải lo thảm thừa.
- Đừng quên ca thảm thò ra ngoài đầu sàn: `max(0, i - carpetLen)`.

### Bài nâng cao gợi ý

- [198. House Robber](#p0198): nền tảng của DP chọn / không chọn trên tiền tố.
- [188. Best Time to Buy and Sell Stock IV](#p0188): DP hai chiều theo vị trí và số lần dùng tài nguyên giới hạn.
- [1235. Maximum Profit in Job Scheduling](#p1235): chọn các đoạn để tối ưu, nhảy về trạng thái trước bằng tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [903. Valid Permutations for DI Sequence](#p0903) (Dynamic Programming, Prefix Sum, String)
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Dynamic Programming, Prefix Sum, String)
- [1871. Jump Game VII](#p1871) (Dynamic Programming, Prefix Sum, String)
- [1977. Number of Ways to Separate Numbers](04-xu-ly-chuoi.md#p1977) (Dynamic Programming, Prefix Sum, String)
- [2222. Number of Ways to Select Buildings](#p2222) (Dynamic Programming, Prefix Sum, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)

---

## <a id="p2218"></a>2218. Maximum Value of K Coins From Piles

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/) · [Lời giải 4 ngôn ngữ](../../hard/2218-maximum-value-of-k-coins-from-piles/)

### Bài toán hỏi gì

Có nhiều chồng xu, mỗi chồng liệt kê từ trên xuống dưới. Mỗi lần chỉ được lấy đồng xu trên cùng của một chồng. Lấy đúng `k` đồng sao cho tổng giá trị lớn nhất.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng lượt lấy, mỗi lượt chọn một trong `n` chồng: số cách là `n^k`, bùng nổ.
- **Tham lam có được không?** Không. Chồng `[1, 100]` có đồng xu nhỏ ở trên che đồng xu lớn ở dưới; lấy đồng lớn nhất trên đỉnh ở mỗi bước sẽ bỏ lỡ `100`.
- **Quan sát quan trọng:** thứ tự lấy giữa các chồng không quan trọng. Thứ duy nhất quyết định kết quả là **mỗi chồng lấy bao nhiêu đồng**, và từ một chồng ta luôn lấy một **tiền tố**. Giá trị của "lấy `t` đồng từ chồng này" là tổng tiền tố `t` phần tử.
- Như vậy mỗi chồng là một **nhóm** lựa chọn loại trừ nhau (lấy 0, 1, 2, ... đồng), mỗi lựa chọn có "trọng lượng" `t` và "giá trị" tổng tiền tố. Ta cần tổng trọng lượng đúng bằng `k`. Đây chính là **cái túi theo nhóm** (group knapsack).
- Trạng thái: `dp[j]` = tổng lớn nhất khi đã xét xong một số chồng và lấy đúng `j` đồng. Xét chồng mới: `dp'[j] = max over t (dp[j - t] + prefix[t])`.
- Phải tính `dp'` từ bản sao của `dp` (hoặc duyệt `j` giảm dần), nếu không một chồng sẽ bị dùng hai lần.

### Kiến thức cần có trước

- Mảng cộng dồn (tổng tiền tố).
- Quy hoạch động cái túi 0/1: [416. Partition Equal Subset Sum](#p0416) là ví dụ quen thuộc.
- Thói quen đặt trạng thái "đã xét `i` nhóm, dùng `j` đơn vị tài nguyên".

### Ý tưởng và sơ đồ

Ví dụ `piles = [[1, 100, 3], [7, 8, 9]]`, `k = 2`:

```mermaid
flowchart LR
    S["Ban đầu<br/>dp = [0, -∞, -∞]"] --> P1["Sau chồng 1<br/>tiền tố 1, 101, 104<br/>dp = [0, 1, 101]"]
    P1 --> P2["Sau chồng 2<br/>tiền tố 7, 15, 24<br/>dp[1] = max(1, 7) = 7<br/>dp[2] = max(101, 1+7, 15) = 101"]
    P2 --> R(["Đáp án dp[2] = 101"])
```

Cách một ô `dp'[j]` được tính từ hàng trước:

```mermaid
flowchart TD
    J["dp'[j]"] --> T0["t = 0: dp[j]"]
    J --> T1["t = 1: dp[j-1] + top 1 đồng"]
    J --> T2["t = 2: dp[j-2] + top 2 đồng"]
    J --> TT["... t ≤ min(độ dài chồng, j)"]
    T0 --> M{"Lấy max"}
    T1 --> M
    T2 --> M
    TT --> M
```

### Các bước giải

1. `dp[0] = 0`, các ô khác là âm vô cùng (chưa đạt được).
2. Với mỗi chồng: sao chép `dp` thành `next`.
3. Với mỗi `j` từ 1 tới `k`, cộng dồn `taken` khi `t` tăng từ 1 tới `min(len(pile), j)` và cập nhật `next[j] = max(next[j], dp[j - t] + taken)`.
4. Gán `dp = next`. Sau tất cả các chồng, trả về `dp[k]`.

### Độ phức tạp

- **Thời gian:** O(k·S), với `S` là tổng số đồng xu: mỗi đồng là một lựa chọn `t` cho mỗi `j`.
- **Bộ nhớ:** O(k) cho hai hàng DP.

### Sau bài này bạn nên biết

- Khi chỉ lấy được từ một đầu (đỉnh ngăn xếp, đầu hàng đợi), lựa chọn trên mỗi nguồn là **một tiền tố**, và tham số duy nhất là độ dài tiền tố.
- **Cái túi theo nhóm:** mỗi nhóm chọn đúng một phương án; vòng lặp là nhóm → dung lượng → phương án.
- Tính tổng tiền tố ngay trong vòng lặp `t` để không cần mảng phụ.
- Dùng bản sao hoặc duyệt dung lượng giảm dần để mỗi nhóm chỉ được dùng một lần.

### Bài nâng cao gợi ý

- [416. Partition Equal Subset Sum](#p0416): cái túi 0/1 cơ bản, trạng thái theo tổng.
- [1155. Number of Dice Rolls With Target Sum](#p1155): mỗi xúc xắc là một nhóm chọn một mặt, đếm số cách đạt tổng.
- [1981. Minimize the Difference Between Target and Chosen Elements](#p1981): mỗi hàng chọn một phần tử, cùng mẫu nhóm.

### Bài liên quan (cùng tag)

- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Dynamic Programming, Prefix Sum)
- [689. Maximum Sum of 3 Non-Overlapping Subarrays](03-cua-so-truot.md#p0689) (Array, Dynamic Programming, Prefix Sum)
- [813. Largest Sum of Averages](#p0813) (Array, Dynamic Programming, Prefix Sum)
- [1000. Minimum Cost to Merge Stones](#p1000) (Array, Dynamic Programming, Prefix Sum)
- [1140. Stone Game II](#p1140) (Array, Dynamic Programming, Prefix Sum)
- [1444. Number of Ways of Cutting a Pizza](#p1444) (Array, Dynamic Programming, Prefix Sum)

---

## <a id="p2222"></a>2222. Number of Ways to Select Buildings

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-select-buildings/) · [Lời giải 4 ngôn ngữ](../../medium/2222-number-of-ways-to-select-buildings/)

### Bài toán hỏi gì

Một chuỗi nhị phân đánh dấu loại của từng toà nhà. Đếm số cách chọn ba toà nhà theo đúng thứ tự xuất hiện sao cho hai toà được chọn liền nhau không cùng loại.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba chỉ số `i < j < k`: O(n³), với n = 10⁵ là không thể.
- **Thu hẹp bài toán:** chỉ có hai loại và ba vị trí, "không có hai cái liền nhau giống nhau" nghĩa là mẫu phải xen kẽ: chỉ có thể là `010` hoặc `101`. Bài toán thành **đếm số dãy con** bằng `010` và `101`.
- **Cách 1 (cố định phần tử giữa):** toà giữa là `1` thì số cách = (số `0` bên trái) × (số `0` bên phải); tương tự cho `0`. Dùng đếm tiền tố, O(n).
- **Cách 2 (mở rộng mẫu ngắn, tổng quát hơn):** duyệt từ trái sang phải và giữ số lượng các dãy con đã thấy: `0`, `1`, `01`, `10`. Gặp ký tự `0`: mọi `01` trước đó thành `010` (cộng vào đáp án), mọi `1` trước đó thành `10`, và có thêm một `0`. Gặp `1` thì đối xứng.
- Cách 2 là mẫu chung "đếm dãy con khớp một mẫu cố định": mỗi ký tự mới kéo dài các tiền tố của mẫu.

### Kiến thức cần có trước

- Phân biệt dãy con (subsequence) với chuỗi con liên tiếp.
- Đếm bằng tổng tiền tố; quy tắc nhân trong tổ hợp.
- Ý tưởng DP đếm dãy con, như [115. Distinct Subsequences](#p0115).

### Ý tưởng và sơ đồ

Các bộ đếm chuyển nhau khi gặp mỗi ký tự:

```mermaid
flowchart LR
    Z["đếm '0'"] -- "gặp '1'" --> ZO["đếm '01'"]
    O["đếm '1'"] -- "gặp '0'" --> OZ["đếm '10'"]
    ZO -- "gặp '0'" --> W(["đáp án '010'"])
    OZ -- "gặp '1'" --> W2(["đáp án '101'"])
```

Vết chạy với `s = "001101"`:

```mermaid
flowchart TD
    A["'0': zeros=1"] --> B["'0': zeros=2"]
    B --> C["'1': ways+=oneZero (0)<br/>zeroOne+=2 → 2, ones=1"]
    C --> D["'1': ways+=0<br/>zeroOne+=2 → 4, ones=2"]
    D --> E["'0': ways+=4 → 4<br/>oneZero+=2 → 2, zeros=3"]
    E --> F["'1': ways+=2 → 6<br/>zeroOne+=3 → 7, ones=3"]
    F --> R(["Đáp án 6"])
```

### Các bước giải

1. Khởi tạo `zeros = ones = zeroOne = oneZero = ways = 0`.
2. Gặp `'0'`: `ways += zeroOne`, `oneZero += ones`, `zeros += 1`.
3. Gặp `'1'`: `ways += oneZero`, `zeroOne += zeros`, `ones += 1`.
4. Trả về `ways`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), năm biến đếm.

### Sau bài này bạn nên biết

- Rút gọn điều kiện trước khi đếm: "xen kẽ với ba phần tử, hai loại" chỉ còn hai mẫu.
- **Đếm dãy con theo mẫu:** giữ số lượng mỗi tiền tố của mẫu, ký tự mới kéo dài tiền tố ngắn hơn một bậc.
- Thứ tự cập nhật quan trọng: cộng vào mẫu dài trước, rồi mới tăng mẫu ngắn, để ký tự hiện tại không bị dùng hai lần.
- Đáp án có thể vượt 2³¹ (cỡ 1,7·10¹⁴), cần `long`.

### Bài nâng cao gợi ý

- [115. Distinct Subsequences](#p0115): đếm số lần một chuỗi xuất hiện như dãy con của chuỗi khác, dạng tổng quát của mẫu này.
- [1930. Unique Length-3 Palindromic Subsequences](02-hai-con-tro.md#p1930): dãy con độ dài 3, cố định hai đầu thay vì phần giữa.
- [2484. Count Palindromic Subsequences](https://leetcode.com/problems/count-palindromic-subsequences/): dãy con đối xứng độ dài 5, đếm cặp hai phía quanh phần tử giữa.

### Bài liên quan (cùng tag)

- [903. Valid Permutations for DI Sequence](#p0903) (Dynamic Programming, Prefix Sum, String)
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Dynamic Programming, Prefix Sum, String)
- [1871. Jump Game VII](#p1871) (Dynamic Programming, Prefix Sum, String)
- [1977. Number of Ways to Separate Numbers](04-xu-ly-chuoi.md#p1977) (Dynamic Programming, Prefix Sum, String)
- [2209. Minimum White Tiles After Covering With Carpets](#p2209) (Dynamic Programming, Prefix Sum, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)

---

## <a id="p2262"></a>2262. Total Appeal of A String

**Độ khó:** Khó · **Tag:** Hash Table, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/total-appeal-of-a-string/) · [Lời giải 4 ngôn ngữ](../../hard/2262-total-appeal-of-a-string/)

### Bài toán hỏi gì

"Độ hấp dẫn" của một chuỗi là số chữ cái khác nhau trong nó. Cần tính tổng độ hấp dẫn của **mọi** chuỗi con của `s`.

### Cách nghĩ

- **Ngây thơ:** liệt kê O(n²) chuỗi con, mỗi chuỗi đếm số chữ cái khác nhau. Dù dùng tập hợp tăng dần theo điểm cuối thì vẫn O(n²), quá chậm với n tới 10^5.
- **Đảo câu hỏi (kỹ thuật đóng góp):** thay vì hỏi "mỗi chuỗi con đáng bao nhiêu", hỏi "**mỗi vị trí đóng góp bao nhiêu vào tổng**". Tổng cần tính là số cặp (chuỗi con, chữ cái khác nhau trong nó). Đếm cặp theo vị trí dễ hơn nhiều.
- **Tránh đếm trùng:** một chữ cái xuất hiện nhiều lần trong chuỗi con chỉ được tính một lần. Quy ước: **tính cho lần xuất hiện đầu tiên** của nó trong chuỗi con.
- Vị trí `i` là lần xuất hiện đầu tiên của `s[i]` trong chuỗi con `s[l..r]` khi và chỉ khi `last < l <= i` (với `last` là vị trí gần nhất trước `i` có cùng chữ cái, hoặc `-1`) và `r >= i`. Số chuỗi con như vậy là `(i - last) * (n - i)`.
- Mỗi vị trí chỉ cần biết `last` của chữ cái mình: một mảng 26 phần tử, cập nhật khi duyệt. Một lượt O(n) là xong.
- Góc nhìn quy hoạch động tương đương: gọi `dp[i]` là tổng độ hấp dẫn các chuỗi con **kết thúc** tại `i`; thì `dp[i] = dp[i-1] + (i - last)`, vì chữ `s[i]` chỉ làm tăng độ hấp dẫn của các chuỗi con bắt đầu sau `last`.

### Kiến thức cần có trước

- Đếm số chuỗi con chứa một vị trí: `(số điểm đầu có thể) * (số điểm cuối có thể)`.
- Bảng "lần cuối gặp" theo chữ cái, như trong [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003).
- Tràn số: tổng tới khoảng 10^11, C# dùng `long`.

### Ý tưởng và sơ đồ

Với `s = "abbca"` (n = 5), đóng góp của từng vị trí:

```mermaid
flowchart LR
    A["i = 0, a<br/>last = -1<br/>(0+1) x 5 = 5"] --> B["i = 1, b<br/>last = -1<br/>2 x 4 = 8"]
    B --> C["i = 2, b<br/>last = 1<br/>1 x 3 = 3"]
    C --> D["i = 3, c<br/>last = -1<br/>4 x 2 = 8"]
    D --> E["i = 4, a<br/>last = 0<br/>4 x 1 = 4"]
    E --> T(["Tổng 28"])
```

Vì sao `(i - last) * (n - i)`: điểm đầu chọn trong khoảng sau `last` tới `i`, điểm cuối chọn từ `i` tới hết.

```mermaid
flowchart LR
    L["... last"] --> S1["last + 1 ... i<br/>(i - last) điểm đầu"]
    S1 --> I["vị trí i"]
    I --> S2["i ... n - 1<br/>(n - i) điểm cuối"]
```

Nếu điểm đầu nằm tại hoặc trước `last`, chuỗi con đã chứa chữ cái này ở `last`, nên vị trí `i` không phải lần đầu và không được tính: không đếm trùng.

### Các bước giải

1. Khởi tạo `last[c] = -1` cho 26 chữ cái, `total = 0`.
2. Duyệt `i` từ 0 đến `n - 1`: cộng `(i - last[s[i]]) * (n - i)` vào `total`.
3. Gán `last[s[i]] = i`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), mảng 26 phần tử.

### Sau bài này bạn nên biết

- **Kỹ thuật đóng góp:** tổng theo mọi chuỗi con hoặc mảng con thường đổi thành tổng theo từng phần tử của "số đoạn mà phần tử đó được tính".
- Để không đếm trùng, chọn **một đại diện duy nhất** (ở đây là lần xuất hiện đầu tiên) và đếm số đoạn mà nó là đại diện.
- Công thức "số điểm đầu nhân số điểm cuối" xuất hiện khắp nơi, từ bài nguyên âm tới bài tổng min của mảng con.

### Bài nâng cao gợi ý

- [828. Count Unique Characters of All Substrings of a Given String](#p0828): anh em sinh đôi, đếm chữ cái xuất hiện **đúng một lần**, cần cả lần trước và lần sau.
- [2063. Vowels of All Substrings](04-xu-ly-chuoi.md#p2063): đóng góp `(i + 1) * (n - i)` của mỗi nguyên âm, phiên bản dễ hơn.
- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907): đóng góp của mỗi phần tử khi là giá trị nhỏ nhất, tìm biên bằng ngăn xếp đơn điệu.
- [2104. Sum of Subarray Ranges](07-ngan-xep.md#p2104): áp dụng kỹ thuật đóng góp cho cả max và min.

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Dynamic Programming, Hash Table, String)
- [140. Word Break II](#p0140) (Dynamic Programming, Hash Table, String)
- [691. Stickers to Spell Word](#p0691) (Dynamic Programming, Hash Table, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Dynamic Programming, Hash Table, String)
- [828. Count Unique Characters of All Substrings of a Given String](#p0828) (Dynamic Programming, Hash Table, String)
- [1048. Longest String Chain](#p1048) (Dynamic Programming, Hash Table, String)

---

## <a id="p2266"></a>2266. Count Number of Texts

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-texts/) · [Lời giải 4 ngôn ngữ](../../medium/2266-count-number-of-texts/)

### Bài toán hỏi gì

Trên bàn phím điện thoại kiểu cũ, mỗi chữ cái được gõ bằng cách bấm một phím số một hoặc vài lần (phím 7 và 9 có bốn chữ, các phím còn lại ba chữ). Cho chuỗi các lần bấm phím, đếm xem có bao nhiêu tin nhắn khác nhau có thể tạo ra đúng chuỗi đó, lấy kết quả theo modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách cắt chuỗi thành các khối, mỗi khối là một chữ cái. Số cách cắt tăng theo cấp số mũ, không thể liệt kê.
- **Nhìn vào chữ cái cuối cùng:** dù tin nhắn là gì, chữ cái cuối của nó được gõ bằng `j` lần bấm cuối, tất cả cùng một phím, với `j` từ 1 đến 3 (hoặc 4 với phím 7, 9). Bỏ `j` lần bấm đó đi, phần còn lại là một bài toán **cùng loại nhưng ngắn hơn**.
- Đó chính là dấu hiệu của quy hoạch động tuyến tính: `dp[i]` = số cách đọc `i` lần bấm đầu, và `dp[i]` là tổng các `dp[i - j]` hợp lệ.
- Nếu bạn đã gặp [70. Climbing Stairs](#p0070) (leo cầu thang, mỗi lần 1 hoặc 2 bậc) thì đây là cùng công thức, chỉ khác ở chỗ "bước nhảy" bị giới hạn bởi hai điều: loại phím (3 hay 4) và độ dài **dãy phím giống nhau** đang kết thúc tại `i`. Không được nhảy qua ranh giới giữa hai phím khác nhau.

### Kiến thức cần có trước

- Quy hoạch động một chiều, công thức truy hồi kiểu [70. Climbing Stairs](#p0070).
- Bài đếm cách giải mã chuỗi [91. Decode Ways](#p0091): cùng ý tưởng "khối cuối cùng có thể dài bao nhiêu".
- Phép lấy modulo khi cộng dồn để tránh tràn số.

### Ý tưởng và sơ đồ

Với `pressedKeys = "22233"` (phím 2 và 3 đều có 3 chữ):

```mermaid
flowchart LR
    D0["dp[0] = 1<br/>chuỗi rỗng"] --> D1["dp[1] = dp[0] = 1<br/>'2'"]
    D1 --> D2["dp[2] = dp[1] + dp[0] = 2<br/>'22'"]
    D2 --> D3["dp[3] = dp[2] + dp[1] + dp[0] = 4<br/>'222'"]
    D3 --> D4["dp[4] = dp[3] = 4<br/>'3' khác phím trước, chỉ j = 1"]
    D4 --> D5["dp[5] = dp[4] + dp[3] = 8<br/>'33'"]
```

Tại mỗi vị trí `i`, ta lùi lại từng bước `j` và dừng ngay khi gặp phím khác hoặc vượt quá giới hạn của phím:

```mermaid
flowchart TD
    S["Xét vị trí i, phím ch = pressedKeys[i-1]"] --> L["limit = 4 nếu ch là 7 hoặc 9, ngược lại 3"]
    L --> J["j = 1"]
    J --> Q{"j ≤ limit và pressedKeys[i-j] == ch?"}
    Q -- "Có" --> ADD["cộng dp[i-j] vào dp[i]<br/>j = j + 1"] --> Q
    Q -- "Không" --> STOP(["dp[i] xong, lấy modulo"])
```

Điểm tinh tế là điều kiện dừng: chỉ cần **một** ký tự khác phím là toàn bộ các bước dài hơn đều không hợp lệ, nên ta `break` chứ không `continue`.

### Các bước giải

1. Đặt `dp[0] = 1`.
2. Với `i` từ 1 đến `n`: lấy `ch = pressedKeys[i-1]`, đặt `limit` là 4 với phím 7, 9 và 3 với phím khác.
3. Với `j = 1..limit`: nếu `i - j < 0` hoặc `pressedKeys[i-j] != ch` thì dừng; ngược lại cộng `dp[i-j]`.
4. Gán `dp[i]` = tổng modulo 10^9 + 7. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi vị trí cộng tối đa 4 số hạng.
- **Bộ nhớ:** O(n) cho mảng `dp`; có thể giảm còn O(1) vì chỉ cần 4 giá trị gần nhất.

### Sau bài này bạn nên biết

- Mẫu **"phần tử cuối cùng là gì?"**: khi phải đếm cách chia một chuỗi thành các khối, hãy cố định khối cuối và quy về tiền tố ngắn hơn.
- Bài toán có thể tách thành các dãy phím giống nhau độc lập rồi **nhân** số cách của từng dãy; cách DP trên cả chuỗi làm việc đó tự động.
- Luôn lấy modulo ở mỗi bước. Trong C# dùng `long` cho tổng tạm; trong JS tổng của 4 số dưới 10^9 + 7 vẫn nằm trong phạm vi số nguyên chính xác của `double`.

### Bài nâng cao gợi ý

- [91. Decode Ways](#p0091): đếm cách giải mã chuỗi số, khối cuối dài 1 hoặc 2 với điều kiện về giá trị.
- [639. Decode Ways II](#p0639): thêm ký tự đại diện `*`, số trường hợp ở mỗi bước nhiều hơn.
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017): cùng bàn phím điện thoại, nhưng là bài liệt kê bằng quay lui thay vì đếm.

### Bài liên quan (cùng tag)

- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Dynamic Programming, Hash Table, Math, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math, String)
- [139. Word Break](#p0139) (Dynamic Programming, Hash Table, String)
- [140. Word Break II](#p0140) (Dynamic Programming, Hash Table, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Hash Table, Math, String)

---

## <a id="p2267"></a>2267. Check if There Is a Valid Parentheses String Path

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Matrix, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/) · [Lời giải 4 ngôn ngữ](../../hard/2267-check-if-there-is-a-valid-parentheses-string-path/)

### Bài toán hỏi gì

Mỗi ô của lưới chứa một dấu `(` hoặc `)`. Hỏi có tồn tại đường đi từ ô trên cùng bên trái tới ô dưới cùng bên phải, mỗi bước chỉ sang phải hoặc xuống dưới, sao cho chuỗi ký tự dọc đường là một dãy ngoặc hợp lệ hay không.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đường đi. Có tổ hợp C(m + n - 2, m - 1) đường, với lưới 100 × 100 là con số khổng lồ.
- **Câu hỏi then chốt:** để biết phần còn lại của đường đi có hoàn thành được dãy ngoặc hay không, ta cần nhớ gì về phần đã đi? Từ [20. Valid Parentheses](07-ngan-xep.md#p0020) ta biết: một dãy ngoặc hợp lệ khi **số dư** (số mở trừ số đóng) không bao giờ âm và kết thúc bằng 0. Vậy chỉ cần nhớ **số dư hiện tại**, không cần nhớ cả chuỗi.
- Hai đường đi khác nhau tới cùng một ô với cùng số dư là **tương đương** cho tương lai. Đây là lúc gộp trạng thái: trạng thái = (hàng, cột, số dư).
- Quy hoạch động trên lưới như [62. Unique Paths](#p0062), nhưng mỗi ô lưu một **tập số dư** thay vì một con số. Tập của ô `(i, j)` lấy từ tập của ô trên và ô trái, dịch đi +1 hoặc -1, bỏ giá trị âm.
- **Cắt tỉa rẻ:** đường đi có `m + n - 1` ký tự, phải chẵn; ô đầu phải là `(`, ô cuối phải là `)`; số dư lớn hơn nửa độ dài đường đi thì không bao giờ đóng lại được, nên mỗi tập chỉ có khoảng `(m + n) / 2` giá trị.

### Kiến thức cần có trước

- Kiểm tra dãy ngoặc bằng số dư: [20. Valid Parentheses](07-ngan-xep.md#p0020), [22. Generate Parentheses](09-quay-lui.md#p0022).
- Quy hoạch động trên lưới chỉ đi phải/xuống: [62. Unique Paths](#p0062), [64. Minimum Path Sum](#p0064).
- Ý tưởng thêm một chiều trạng thái vào DP khi một con số là không đủ.

### Ý tưởng và sơ đồ

Mỗi ô nhận tập số dư từ hai ô láng giềng, rồi cộng thêm đóng góp của chính nó:

```mermaid
flowchart LR
    UP["Ô trên<br/>tập số dư A"] --> U["Hợp A ∪ B"]
    LEFT["Ô trái<br/>tập số dư B"] --> U
    U --> SH["Cộng delta<br/>+1 nếu '(' , -1 nếu ')'"]
    SH --> F["Bỏ giá trị < 0<br/>hoặc > limit"]
    F --> CUR(["Tập số dư của ô hiện tại"])
```

Ví dụ lưới 2 × 3 với hàng trên `( ) )` và hàng dưới `( ( )` (đường đi dài 4 ký tự):

```mermaid
flowchart TD
    A["(0,0) '(' : {1}"] --> B["(0,1) ')' : {0}"]
    A --> D["(1,0) '(' : {2}"]
    B --> C["(0,2) ')' : {} vì 0 - 1 < 0"]
    B --> E["(1,1) '(' : từ {0} ∪ {2} → {1, 3}"]
    D --> E
    C --> F["(1,2) ')' : từ {} ∪ {1, 3} → {0, 2}"]
    E --> F
    F --> R(["Có số dư 0: trả về true"])
```

Đường thắng là phải → xuống → phải, cho chuỗi `()()`.

### Các bước giải

1. Nếu `m + n - 1` lẻ, ô đầu là `)` hoặc ô cuối là `(`: trả về `false`.
2. Đặt `limit = (m + n - 1) / 2 + 1` và mảng boolean `reach[i][j][b]`; `reach[0][0][1] = true`.
3. Duyệt các ô theo thứ tự hàng rồi cột. Với mỗi `b` có mặt ở ô trên hoặc ô trái, đặt `reach[i][j][b + delta] = true` nếu `0 ≤ b + delta ≤ limit`.
4. Trả về `reach[m-1][n-1][0]`.

### Độ phức tạp

- **Thời gian:** O(m · n · (m + n)): mỗi ô xét tối đa `limit + 1` số dư.
- **Bộ nhớ:** O(m · n · (m + n)); có thể giữ một hàng để còn O(n · (m + n)).

### Sau bài này bạn nên biết

- Khi DP trên lưới mà một con số không đủ mô tả quá khứ, hãy hỏi "tương lai cần biết gì?" và thêm đúng chiều đó vào trạng thái.
- Với dãy ngoặc, **số dư** là thông tin đầy đủ: không âm trên đường đi, bằng 0 ở cuối.
- Cắt tỉa theo giới hạn trên (số dư không vượt quá số bước còn lại) vừa giảm bộ nhớ vừa tránh tràn chỉ số.
- Có thể thay mảng boolean bằng bitmask (mỗi ô là một số nguyên, dịch trái/phải) để nhanh hơn trong Python.

### Bài nâng cao gợi ý

- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032): chuỗi con ngoặc hợp lệ dài nhất, cũng xoay quanh số dư và vị trí bắt đầu.
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678): ký tự `*` khiến số dư trở thành một khoảng giá trị, rất gần với "tập số dư" ở đây.
- [301. Remove Invalid Parentheses](09-quay-lui.md#p0301): tìm kiếm trên các dãy ngoặc, dùng số dư để cắt tỉa.
- [64. Minimum Path Sum](#p0064): DP lưới cơ bản, nền tảng của cách duyệt ô ở bài này.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p2272"></a>2272. Substring With Largest Variance

**Độ khó:** Khó · **Tag:** Hash Table, String, Dynamic Programming, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/substring-with-largest-variance/) · [Lời giải 4 ngôn ngữ](../../hard/2272-substring-with-largest-variance/)

### Bài toán hỏi gì

Độ chênh của một chuỗi là hiệu lớn nhất giữa số lần xuất hiện của hai chữ cái cùng có mặt trong chuỗi. Tìm độ chênh lớn nhất trong mọi chuỗi con của `s`.

### Cách nghĩ

- **Ngây thơ:** xét mọi chuỗi con, đếm tần suất và lấy max trừ min: O(n²) chuỗi con, n = 10^4 thì cỡ 10^8 phép và còn phải tìm max/min, quá chậm.
- **Cố định thứ cần tối ưu:** độ chênh luôn do **một cặp chữ cái** quyết định: `a` (nhiều) và `b` (ít). Chỉ có 26 · 25 cặp có thứ tự. Nếu cố định cặp, bài toán đơn giản hơn nhiều.
- **Biến thành tổng:** với cặp cố định, gán `a` thành +1, `b` thành -1, chữ cái khác thành 0. Độ chênh của chuỗi con theo cặp này chính là **tổng** của nó. Tìm tổng lớn nhất của đoạn con: đó là bài [53. Maximum Subarray](#p0053) với thuật toán Kadane.
- **Ràng buộc gây khó:** chuỗi con phải **chứa ít nhất một `b`**. Chuỗi chỉ toàn `a` có tổng bằng độ dài, nhưng độ chênh thực là 0. Kadane thường sẽ trả sai.
- **Cách sửa:** chạy Kadane với hai giá trị cho chuỗi con kết thúc tại vị trí hiện tại: `any_end` (tổng tốt nhất, cho phép rỗng) và `with_b` (tổng tốt nhất trong các chuỗi con đã chứa `b`). Gặp `b` thì `with_b = max(any_end, 0) - 1`: lấy đoạn tốt nhất kết thúc ngay trước (hoặc không lấy gì) rồi nối thêm `b` này.

### Kiến thức cần có trước

- Thuật toán Kadane cho tổng đoạn con lớn nhất: [53. Maximum Subarray](#p0053).
- Kỹ thuật **liệt kê một tham số** (ở đây là cặp chữ cái) để biến bài khó thành nhiều bài dễ.
- DP với nhiều trạng thái tại mỗi vị trí, như [152. Maximum Product Subarray](#p0152) giữ cả max và min.

### Ý tưởng và sơ đồ

Khung tổng thể: liệt kê cặp, mỗi cặp chạy một lượt Kadane có ràng buộc:

```mermaid
flowchart TD
    S["Các chữ cái có mặt trong s"] --> P["Chọn cặp (a, b), a khác b"]
    P --> M["Ánh xạ: a → +1, b → -1, khác → bỏ qua"]
    M --> K["Kadane với hai giá trị any_end, with_b"]
    K --> U["Đáp án = max(đáp án, with_b lớn nhất)"]
    U --> P
```

Trạng thái đổi thế nào ở mỗi ký tự:

```mermaid
stateDiagram-v2
    [*] --> Xet
    Xet --> GapA: ký tự là a
    Xet --> GapB: ký tự là b
    Xet --> Xet: ký tự khác (bỏ qua)
    GapA --> Xet: any_end + 1, with_b + 1
    GapB --> Xet: with_b = max(any_end, 0) - 1, any_end = max(any_end, 0) - 1
```

Với `s = "aababbb"` và cặp `a = 'b'`, `b = 'a'` (muốn `'b'` nhiều): chuỗi con `"babbb"` cho +1 -1 +1 +1 +1 = 3, có chứa `'a'`, nên đáp án là 3.

### Các bước giải

1. Lấy tập các chữ cái có mặt trong `s`.
2. Với mỗi cặp có thứ tự `(a, b)`, `a != b`: đặt `any_end = 0`, `with_b = -∞`.
3. Duyệt `s`: gặp `a` thì cộng 1 vào cả hai; gặp `b` thì đặt cả hai thành `max(any_end, 0) - 1`; kẹp `any_end` không âm; cập nhật đáp án bằng `with_b`.
4. Trả về đáp án lớn nhất (0 nếu không có).

### Độ phức tạp

- **Thời gian:** O(k² · n) với `k ≤ 26` chữ cái khác nhau, cỡ 6,8 triệu bước khi n = 10^4.
- **Bộ nhớ:** O(k).

### Sau bài này bạn nên biết

- Khi đại lượng cần tối ưu phụ thuộc vào "hai phần tử đặc biệt", hãy **liệt kê cặp** nếu số cặp nhỏ.
- Đổi đếm tần suất thành tổng ±1 là mẹo biến bài đếm thành bài đoạn con có tổng lớn nhất.
- Ràng buộc "phải chứa ít nhất một phần tử loại X" xử lý bằng một trạng thái DP riêng, thay vì vá Kadane bằng nhiều cờ dễ sai.
- Phải xét cả `(a, b)` lẫn `(b, a)`: chỉ một chiều là bỏ sót các trường hợp `b` mới là chữ nhiều.

### Bài nâng cao gợi ý

- [53. Maximum Subarray](#p0053): Kadane gốc, nền tảng của bài này.
- [152. Maximum Product Subarray](#p0152): Kadane với hai trạng thái song song (max và min).
- [918. Maximum Sum Circular Subarray](#p0918): Kadane có thêm ràng buộc cấu trúc (mảng vòng).
- [1749. Maximum Absolute Sum of Any Subarray](18-mang-cong-don-va-cay-fenwick.md#p1749): chạy Kadane hai chiều để lấy cả tổng lớn nhất và nhỏ nhất.

### Bài liên quan (cùng tag)

- [1638. Count Substrings That Differ by One Character](04-xu-ly-chuoi.md#p1638) (Dynamic Programming, Enumeration, Hash Table, String)
- [139. Word Break](#p0139) (Dynamic Programming, Hash Table, String)
- [140. Word Break II](#p0140) (Dynamic Programming, Hash Table, String)
- [691. Stickers to Spell Word](#p0691) (Dynamic Programming, Hash Table, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Dynamic Programming, Hash Table, String)
- [828. Count Unique Characters of All Substrings of a Given String](#p0828) (Dynamic Programming, Hash Table, String)

---

## <a id="p2304"></a>2304. Minimum Path Cost in a Grid

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-path-cost-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../medium/2304-minimum-path-cost-in-a-grid/)

### Bài toán hỏi gì

Một lưới chứa các giá trị phân biệt từ `0` đến `m·n − 1`. Đường đi bắt đầu ở một ô bất kỳ của hàng đầu, mỗi bước đi xuống hàng kế tiếp tới **cột tùy ý**; đi từ ô có giá trị `v` sang cột `j` của hàng dưới tốn `moveCost[v][j]`. Chi phí đường đi là tổng giá trị các ô đã qua cộng tổng chi phí di chuyển. Tìm chi phí nhỏ nhất để chạm tới hàng cuối.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn cột ở từng hàng, có `nᵐ` đường đi. Bùng nổ ngay cả khi lưới nhỏ.
- **Quan sát cấu trúc:** đường đi chỉ đi **xuống**, nên các hàng tạo thành những "tầng" nối tiếp. Muốn biết cách rẻ nhất để tới ô `(i, j)`, chỉ cần biết cách rẻ nhất để tới **từng ô của hàng `i − 1`**, còn đường đi trước đó ra sao không còn quan trọng. Đó là **cấu trúc con tối ưu** và là tín hiệu của quy hoạch động.
- **Định nghĩa trạng thái:** `dp[i][j]` = chi phí nhỏ nhất của đường đi kết thúc tại ô `(i, j)`, đã tính cả giá trị ô đó.
- **Chuyển trạng thái:** `dp[i][j] = grid[i][j] + min(dp[i−1][p] + moveCost[grid[i−1][p]][j])` với mọi cột `p` của hàng trên. Khác với [64. Minimum Path Sum](#p0064) chỉ có 2 ô "cha", ở đây mỗi ô có `n` ô cha, và chi phí cạnh phụ thuộc vào **giá trị** của ô xuất phát.
- **Tiết kiệm bộ nhớ:** mỗi hàng chỉ cần hàng ngay trên nó, nên chỉ giữ hai mảng một chiều.

### Kiến thức cần có trước

- Quy hoạch động trên lưới, như [64. Minimum Path Sum](#p0064) và [120. Triangle](#p0120).
- Cách đọc chỉ số lồng nhau: `moveCost[grid[i−1][p]][j]` (giá trị ô dùng làm chỉ số hàng của bảng chi phí).
- Kỹ thuật lăn mảng (rolling array) để giảm bộ nhớ.

### Ý tưởng và sơ đồ

Ví dụ `grid = [[5, 3], [4, 0], [2, 1]]`. Đường tối ưu là `5 → 0 → 1`: các ô cộng lại `6`, hai bước di chuyển tốn `moveCost[5][1] = 3` và `moveCost[0][1] = 8`, tổng `17`.

```mermaid
flowchart LR
    subgraph H0["Hàng 0"]
        A5["5<br/>dp = 5"]
        A3["3<br/>dp = 3"]
    end
    subgraph H1["Hàng 1"]
        B4["4<br/>dp = 4 + min(5+14, 3+18) = 23"]
        B0["0<br/>dp = 0 + min(5+3, 3+6) = 8"]
    end
    subgraph H2["Hàng 2"]
        C2["2<br/>dp = 2 + min(23+2, 8+9) = 19"]
        C1["1<br/>dp = 1 + min(23+4, 8+8) = 17"]
    end
    A5 -- "3" --> B0
    B0 -- "8" --> C1
```

Sự phụ thuộc giữa các trạng thái: mỗi ô của hàng dưới nhìn lên **tất cả** ô của hàng trên.

```mermaid
flowchart TD
    P0["dp[i−1][0]"] --> X["dp[i][j]"]
    P1["dp[i−1][1]"] --> X
    PN["dp[i−1][n−1]"] --> X
    X --> F["dp[i][j] = grid[i][j] + min(dp[i−1][p] + moveCost[grid[i−1][p]][j])"]
```

### Các bước giải

1. Gán `dp = grid[0]` (đường đi một ô chỉ tốn giá trị của ô đó).
2. Với mỗi hàng `i` từ 1 đến `m − 1`, với mỗi cột `j`: tính `best = min over p (dp[p] + moveCost[grid[i−1][p]][j])`, rồi `next[j] = best + grid[i][j]`.
3. Gán `dp = next`.
4. Trả về `min(dp)`.

### Độ phức tạp

- **Thời gian:** O(m·n²): mỗi trong `m·n` ô xét `n` ô cha.
- **Bộ nhớ:** O(n) với hai mảng một chiều.

### Sau bài này bạn nên biết

- Khi đồ thị đi theo **tầng** (chỉ tiến, không lùi), quy hoạch động theo tầng là cách tự nhiên nhất, không cần Dijkstra.
- Mẫu "mỗi ô nhận từ mọi ô của tầng trước" có chi phí O(n²) mỗi tầng; nếu chi phí cạnh không phụ thuộc vào cột đích, có thể tối ưu bằng cách lấy hai giá trị nhỏ nhất như [1289. Minimum Falling Path Sum II](#p1289).
- Chú ý kỹ ý nghĩa của chỉ số: bảng `moveCost` đánh chỉ số theo **giá trị** ô, không theo tọa độ.

### Bài nâng cao gợi ý

- [64. Minimum Path Sum](#p0064): quy hoạch động trên lưới cơ bản, mỗi ô chỉ có hai ô cha.
- [120. Triangle](#p0120): quy hoạch động theo tầng trên tam giác.
- [931. Minimum Falling Path Sum](#p0931): đi xuống với ba lựa chọn cột mỗi bước.
- [1289. Minimum Falling Path Sum II](#p1289): đi xuống tới mọi cột trừ cột hiện tại, tối ưu bằng hai giá trị nhỏ nhất.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [174. Dungeon Game](#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](#p0221) (Array, Dynamic Programming, Matrix)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Matrix)

---

## <a id="p2311"></a>2311. Longest Binary Subsequence Less Than or Equal to K

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Greedy, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/) · [Lời giải 4 ngôn ngữ](../../medium/2311-longest-binary-subsequence-less-than-or-equal-to-k/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân `s` và số `k`. Chọn một dãy con (giữ thứ tự, không cần liên tiếp; được có số 0 ở đầu) sao cho giá trị nhị phân của nó **không vượt quá `k`**. Tìm độ dài lớn nhất có thể.

### Cách nghĩ

- **Ngây thơ:** thử mọi dãy con: 2ⁿ khả năng, không khả thi. Quy hoạch động theo (vị trí, giá trị) cũng nặng vì `k` tới 10⁹.
- **Quan sát 1: số 0 là "miễn phí".** Thêm một chữ `0` vào dãy con làm dài thêm mà không tăng giá trị của nó, chỉ dịch các bit bên trái lên một bậc. Muốn dài nhất thì nên giữ **mọi** số 0.
- **Quan sát 2: giá của một số 1 phụ thuộc vào vị trí.** Một chữ `1` có `p` ký tự được giữ ở bên phải sẽ đóng góp `2ᵖ`. Bit càng nằm bên phải càng **rẻ**.
- **Vì sao duyệt từ phải sang trái là tham lam đúng?** Khi quét từ phải, mỗi số 1 gặp được ở thời điểm nó rẻ nhất có thể. Giữ một số 1 ở bên phải (rẻ) không bao giờ thiệt hơn bỏ nó để chừa chỗ cho số 1 bên trái (đắt hơn), vì cả hai đều chỉ tăng độ dài thêm 1. Vậy: giữ mọi số 0, giữ số 1 khi tổng vẫn còn `≤ k`.
- **Vị trí bit chính là độ dài đã chọn:** vì ta giữ mọi số 0 đã đi qua, số ký tự được giữ cho tới lúc này chính là số mũ `p` của ký tự kế tiếp được giữ.
- **Tránh tràn số:** `k < 2³⁰`, nên một số 1 ở vị trí `p ≥ 30` không bao giờ vừa. Kiểm tra `p < 30` trước khi dịch bit.

### Kiến thức cần có trước

- Biểu diễn nhị phân và giá trị `2ᵖ` của bit thứ `p` tính từ phải.
- Khái niệm dãy con (subsequence) khác với đoạn con.
- Tư duy tham lam và cách lập luận "đổi chỗ" để chứng minh nó đúng.

### Ý tưởng và sơ đồ

Ví dụ `s = "1001010"`, `k = 5`, quét từ phải sang trái:

```mermaid
flowchart TD
    A["'0' (vị trí 6): giữ<br/>len=1, val=0"] --> B["'1' (vị trí 5): giá 2¹=2, 0+2 ≤ 5<br/>giữ, len=2, val=2"]
    B --> C["'0' (vị trí 4): giữ<br/>len=3, val=2"]
    C --> D["'1' (vị trí 3): giá 2³=8, 2+8 > 5<br/>bỏ"]
    D --> E["'0' (vị trí 2): giữ<br/>len=4"]
    E --> F["'0' (vị trí 1): giữ<br/>len=5"]
    F --> G["'1' (vị trí 0): giá 2⁵=32<br/>bỏ"]
    G --> R(["Độ dài 5: '00010'"])
```

Quyết định cho mỗi ký tự:

```mermaid
flowchart TD
    X["Ký tự tiếp theo từ phải"] --> Q{"Là '0'?"}
    Q -- "Có" --> K0["len = len + 1"]
    Q -- "Không" --> Q2{"len < 30 và<br/>val + 2^len ≤ k?"}
    Q2 -- "Có" --> K1["val += 2^len<br/>len = len + 1"]
    Q2 -- "Không" --> SK["Bỏ qua"]
```

### Các bước giải

1. Đặt `len = 0`, `val = 0`.
2. Duyệt `s` từ ký tự cuối về ký tự đầu:
   - gặp `0`: tăng `len`;
   - gặp `1`: nếu `len < 30` và `val + 2^len ≤ k` thì cộng `2^len` vào `val` và tăng `len`; ngược lại bỏ qua.
3. Trả về `len`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt quét.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với số nhị phân, **bit thấp rẻ, bit cao đắt**: tham lam thường đi từ bit thấp (bên phải) khi muốn tối đa số lượng.
- Phần tử "không tốn chi phí" (ở đây là số 0) nên được lấy hết trước khi cân nhắc phần còn lại.
- Luôn chặn số mũ trước khi dịch bit để tránh tràn số: `1 << 31` đã tràn với `int` 32 bit.
- Lập luận đổi chỗ (exchange argument) là cách chuẩn để thuyết phục bản thân rằng một chiến lược tham lam là đúng.

### Bài nâng cao gợi ý

- [402. Remove K Digits](07-ngan-xep.md#p0402): tham lam trên chữ số để được số nhỏ nhất, cũng dựa vào trọng số của từng vị trí.
- [1404. Number of Steps to Reduce a Number in Binary Representation to One](04-xu-ly-chuoi.md#p1404): mô phỏng trên chuỗi nhị phân, đọc từ bit thấp.
- [2370. Longest Ideal Subsequence](#p2370): dãy con dài nhất với điều kiện khác, giải bằng quy hoạch động thay vì tham lam.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](#p0044) (Dynamic Programming, Greedy, String)
- [139. Word Break](#p0139) (Dynamic Programming, Memoization, String)
- [140. Word Break II](#p0140) (Dynamic Programming, Memoization, String)
- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Memoization, String)
- [397. Integer Replacement](05-toan-va-bit.md#p0397) (Dynamic Programming, Greedy, Memoization)
- [488. Zuma Game](14-do-thi-bfs-dfs.md#p0488) (Dynamic Programming, Memoization, String)

---

## <a id="p2312"></a>2312. Selling Pieces of Wood

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/selling-pieces-of-wood/) · [Lời giải 4 ngôn ngữ](../../hard/2312-selling-pieces-of-wood/)

### Bài toán hỏi gì

Có một tấm gỗ hình chữ nhật cao `m`, rộng `n`. Mỗi nhát cắt phải đi thẳng hết chiều ngang hoặc chiều dọc của miếng đang cắt, chia nó thành hai hình chữ nhật nhỏ hơn. Một số kích thước miếng gỗ có giá bán (không được xoay miếng). Hỏi tổng tiền lớn nhất thu được.

### Cách nghĩ

- **Ngây thơ:** thử mọi trình tự cắt. Số cách chia một tấm gỗ thành các miếng nhỏ bùng nổ theo cấp số mũ, không thể liệt kê.
- **Quan sát then chốt:** sau nhát cắt đầu tiên, hai nửa là **hai bài toán độc lập** và giá trị tốt nhất của mỗi nửa **chỉ phụ thuộc vào kích thước** `h × w` của nó, không phụ thuộc nó nằm ở đâu hay được cắt ra thế nào. Đây đúng là dấu hiệu của quy hoạch động: trạng thái là hình dạng `(h, w)`, chỉ có `m · n` trạng thái.
- Với mỗi miếng `h × w`, ta có hai lựa chọn: **bán nguyên** (giá niêm yết, hoặc 0 nếu không ai mua), hoặc **cắt một nhát đầu tiên** rồi cộng giá trị tốt nhất của hai nửa. Mọi cách chia đều bắt đầu bằng một nhát cắt nào đó, nên lấy max qua mọi nhát là đủ.
- **Vì sao không cần nhớ "các nhát sau"?** Vì giá trị của nửa đã bao gồm cách cắt tốt nhất của nó. Đây là nguyên lý "cấu trúc con tối ưu".
- **Mẹo nhỏ:** cắt ở vị trí `k` và ở `w − k` cho cùng hai miếng, nên chỉ cần thử tới nửa. Thứ tự điền bảng theo `h` tăng rồi `w` tăng đảm bảo hai nửa (luôn nhỏ hơn) đã có đáp án.

### Kiến thức cần có trước

- Quy hoạch động bottom-up trên bảng hai chiều, như [62. Unique Paths](#p0062) hay [64. Minimum Path Sum](#p0064).
- Ý tưởng "chia đôi thành hai bài toán con độc lập" của DP trên khoảng, như [96. Unique Binary Search Trees](#p0096).

### Ý tưởng và sơ đồ

Một miếng `h × w` có các lựa chọn sau, và mỗi nhánh dẫn về các miếng nhỏ hơn:

```mermaid
flowchart TD
    P["Miếng h × w"] --> S["Bán nguyên:<br/>giá[h][w] (hoặc 0)"]
    P --> V["Cắt dọc tại k (1 ≤ k ≤ w/2):<br/>best[h][k] + best[h][w−k]"]
    P --> H["Cắt ngang tại k (1 ≤ k ≤ h/2):<br/>best[k][w] + best[h−k][w]"]
    S --> M(["best[h][w] = max của tất cả"])
    V --> M
    H --> M
```

Ví dụ nhỏ: tấm `2 × 3`, giá `1 × 1` là 1 và `2 × 3` là 5. Bảng được điền theo thứ tự kích thước tăng dần:

```mermaid
flowchart LR
    A["best[1][1] = 1"] --> B["best[1][2] = 1 + 1 = 2"]
    B --> C["best[1][3] = 2 + 1 = 3"]
    A --> D["best[2][1] = 1 + 1 = 2"]
    C --> E["best[2][3]:<br/>bán nguyên 5<br/>cắt ngang 3 + 3 = 6"]
    D --> E
    E --> F(["Đáp án 6"])
```

Bán từng ô vuông nhỏ (6 đồng) lời hơn bán nguyên tấm (5 đồng), và DP tự tìm ra điều đó.

### Các bước giải

1. Tạo bảng `best[(m+1) × (n+1)]`, gán `best[h][w]` = giá của kích thước đó nếu có.
2. Duyệt `h` từ 1 tới `m`, `w` từ 1 tới `n`:
   - thử mọi nhát cắt dọc `k ≤ w/2` và cắt ngang `k ≤ h/2`;
   - `best[h][w]` = max giữa giá bán nguyên và mọi tổng của hai nửa.
3. Trả về `best[m][n]`.

### Độ phức tạp

- **Thời gian:** O(m · n · (m + n)): mỗi ô thử tối đa `(m + n)/2` nhát cắt.
- **Bộ nhớ:** O(m · n) cho bảng.

### Sau bài này bạn nên biết

- Khi một thao tác chia vật thành **các phần độc lập** và giá trị chỉ phụ thuộc **hình dạng**, hãy dùng hình dạng làm trạng thái DP.
- "Chọn nhát cắt đầu tiên" là cách liệt kê đầy đủ mọi phương án mà không đếm trùng vô ích.
- Tận dụng đối xứng (`k` và `w − k`) để giảm một nửa công việc.
- Tổng có thể vượt 2³¹ (tới 4 · 10¹⁰), nên C# phải dùng `long`.

### Bài nâng cao gợi ý

- [1444. Number of Ways of Cutting a Pizza](#p1444): cũng cắt hình chữ nhật theo nhát thẳng, nhưng đếm số cách với điều kiện mỗi miếng có táo.
- [1547. Minimum Cost to Cut a Stick](#p1547): DP trên khoảng, chọn nhát cắt đầu tiên trong một đoạn.
- [1039. Minimum Score Triangulation of Polygon](#p1039): cùng khuôn "chọn điểm chia, cộng hai bài toán con".

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Array, Dynamic Programming, Memoization)
- [140. Word Break II](#p0140) (Array, Dynamic Programming, Memoization)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Dynamic Programming, Memoization)
- [546. Remove Boxes](#p0546) (Array, Dynamic Programming, Memoization)
- [638. Shopping Offers](#p0638) (Array, Dynamic Programming, Memoization)
- [691. Stickers to Spell Word](#p0691) (Array, Dynamic Programming, Memoization)

---

## <a id="p2318"></a>2318. Number of Distinct Roll Sequences

**Độ khó:** Khó · **Tag:** Dynamic Programming, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-distinct-roll-sequences/) · [Lời giải 4 ngôn ngữ](../../hard/2318-number-of-distinct-roll-sequences/)

### Bài toán hỏi gì

Tung một con xúc xắc sáu mặt `n` lần. Một dãy kết quả hợp lệ khi hai lần tung liền kề luôn cho hai số **nguyên tố cùng nhau**, và một giá trị không bao giờ lặp lại trong vòng hai bước (khoảng cách giữa hai lần xuất hiện bằng nhau phải lớn hơn 2). Đếm số dãy hợp lệ, lấy dư 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** liệt kê `6ⁿ` dãy rồi kiểm tra; với `n` tới 10⁴ là không tưởng.
- **Câu hỏi then chốt:** khi muốn nối thêm mặt `c` vào cuối, ta cần biết **những gì** về phần đã có? Điều kiện nguyên tố cùng nhau chỉ nhìn số liền trước `b`; điều kiện "không lặp trong hai bước" chỉ nhìn `b` và số trước nữa `a`. Phần xa hơn **không ảnh hưởng**.
- Vậy trạng thái DP là **cặp hai lần tung cuối** `(a, b)`: chỉ 36 trạng thái, mỗi bước thử 6 mặt mới. Đây là mẫu "DP với bộ nhớ ngắn hạn": điều kiện cục bộ có tầm nhìn `k` bước thì trạng thái là `k` phần tử cuối.
- **Cạm bẫy:** cặp `(1, 1)` có gcd bằng 1, nên điều kiện nguyên tố cùng nhau **không** tự loại hai số liền kề bằng nhau. Phải kiểm tra `a ≠ b` riêng. Gộp hai điều kiện vào bảng `ok[a][b]` tính sẵn.
- Trường hợp `n = 1` không có cặp nào: đáp án là 6, xử lý riêng.

### Kiến thức cần có trước

- Ước chung lớn nhất (thuật toán Euclid).
- DP đếm số dãy theo trạng thái cuối, như [70. Climbing Stairs](#p0070) hay [1220. Count Vowels Permutation](#p1220).
- Cộng dồn theo modulo.

### Ý tưởng và sơ đồ

Một bước chuyển: từ trạng thái `(a, b)` sang `(b, c)` nếu `c` hợp lệ.

```mermaid
flowchart LR
    S["Trạng thái (a, b)<br/>dp[a][b] dãy"] --> Q{"Mặt mới c:<br/>ok[b][c] và c ≠ a?"}
    Q -- "Có" --> T["dp mới[b][c] += dp[a][b]"]
    Q -- "Không" --> X["Bỏ qua"]
```

Lần theo số lượng với `n` nhỏ (đã kiểm chứng bằng vét cạn):

```mermaid
flowchart TD
    N1["n = 1: 6 dãy (trường hợp riêng)"] --> N2["n = 2: 22 cặp (a, b) có ok[a][b]"]
    N2 --> N3["n = 3: 66"]
    N3 --> N4["n = 4: 184"]
    N4 --> NN(["… lặp n − 2 bước, mỗi bước 36 × 6 phép thử"])
```

Ví dụ: sau `(2, 3)` có thể tung 1, 4 hoặc 5 (nguyên tố cùng nhau với 3, khác 3 và khác 2); không được tung 2 vì lặp sau hai bước.

### Các bước giải

1. Nếu `n == 1`, trả về 6.
2. Tính `ok[a][b] = (a ≠ b) và gcd(a, b) = 1` cho các mặt 1..6.
3. `dp[a][b] = 1` với mọi cặp `ok`.
4. Lặp `n − 2` lần: với mỗi `(a, b)` và mặt `c` thỏa `ok[b][c]` và `c ≠ a`, cộng `dp[a][b]` vào `next[b][c]` (mod 10⁹ + 7).
5. Trả về tổng mọi `dp[a][b]` (mod).

### Độ phức tạp

- **Thời gian:** O(n · 6³): mỗi bước 216 phép thử cố định.
- **Bộ nhớ:** O(6²): chỉ giữ hai bảng 6 × 6.

### Sau bài này bạn nên biết

- Khi ràng buộc chỉ nhìn **k phần tử gần nhất**, trạng thái DP là k phần tử đó; phần còn lại của lịch sử bị "quên".
- Kiểm tra lại các ràng buộc ngầm: gcd(1, 1) = 1 là ví dụ điển hình của trường hợp biên bị bỏ sót.
- Với số trạng thái nhỏ, DP lặp trực tiếp đủ nhanh; nếu `n` cực lớn (10¹⁸) có thể dùng lũy thừa ma trận 36 × 36.

### Bài nâng cao gợi ý

- [1220. Count Vowels Permutation](#p1220): DP đếm dãy với trạng thái là ký tự cuối.
- [935. Knight Dialer](#p0935): DP trên đồ thị chuyển trạng thái nhỏ, đếm dãy độ dài `n`.
- [1155. Number of Dice Rolls With Target Sum](#p1155): DP xúc xắc với ràng buộc tổng thay vì ràng buộc liền kề.
- [1411. Number of Ways to Paint N × 3 Grid](05-toan-va-bit.md#p1411): trạng thái là "mẫu hàng cuối", cùng tinh thần.

### Bài liên quan (cùng tag)

- [70. Climbing Stairs](#p0070) (Dynamic Programming, Memoization)
- [139. Word Break](#p0139) (Dynamic Programming, Memoization)
- [140. Word Break II](#p0140) (Dynamic Programming, Memoization)
- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Memoization)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Dynamic Programming, Memoization)
- [397. Integer Replacement](05-toan-va-bit.md#p0397) (Dynamic Programming, Memoization)

---

## <a id="p2320"></a>2320. Count Number of Ways to Place Houses

**Độ khó:** Trung bình · **Tag:** Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-ways-to-place-houses/) · [Lời giải 4 ngôn ngữ](../../medium/2320-count-number-of-ways-to-place-houses/)

### Bài toán hỏi gì

Một con phố có `n` lô đất ở mỗi bên đường. Đếm số cách xây nhà trên một số lô sao cho ở **cùng một bên** không có hai nhà trên hai lô kề nhau (hai nhà đối diện qua đường thì không sao). Lấy dư 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập lô, `4ⁿ` khả năng. Không thể.
- **Quan sát 1, tách bài:** ràng buộc chỉ liên quan các lô **cùng bên**, hai bên không ràng buộc nhau. Vậy đáp án = (số cách cho một bên)². Một bài hai chiều trở thành bài một chiều.
- **Quan sát 2, một bên là Fibonacci:** xét lô cuối cùng. Nếu để trống, phần trước là bất kỳ cách hợp lệ nào của `i − 1` lô; nếu xây nhà, lô trước bắt buộc trống, nên phần trước là cách hợp lệ của `i − 2` lô. Do đó `f(i) = f(i − 1) + f(i − 2)` với `f(1) = 2`, `f(2) = 3`: chính là Fibonacci lệch chỉ số.
- Cài đặt gọn bằng hai biến: `empty` (số cách kết thúc bằng lô trống) và `house` (kết thúc bằng nhà). Lô mới trống được nối sau mọi thứ; lô mới có nhà chỉ nối sau lô trống.
- **Cạm bẫy tràn số:** bình phương một số gần 10⁹ vượt 2⁵³, nên JavaScript/TypeScript phải dùng `BigInt` cho phép nhân cuối; C# dùng `long`.

### Kiến thức cần có trước

- Bài leo cầu thang [70. Climbing Stairs](#p0070) và cách nhận ra dạng Fibonacci.
- DP "không chọn hai phần tử kề nhau" kiểu [198. House Robber](#p0198).
- Quy tắc nhân trong tổ hợp: hai lựa chọn độc lập thì nhân số cách.

### Ý tưởng và sơ đồ

Máy trạng thái cho một bên đường:

```mermaid
stateDiagram-v2
    Rong: Lô cuối trống
    Nha: Lô cuối có nhà
    [*] --> Rong
    [*] --> Nha
    Rong --> Rong: để trống
    Rong --> Nha: xây nhà
    Nha --> Rong: để trống
```

Không có mũi tên `Nha → Nha`: đó chính là ràng buộc. Lần theo số cách:

```mermaid
flowchart LR
    A["n = 1<br/>trống 1, nhà 1<br/>một bên = 2"] --> B["n = 2<br/>trống 2, nhà 1<br/>một bên = 3"]
    B --> C["n = 3<br/>trống 3, nhà 2<br/>một bên = 5"]
    C --> D["n = 4<br/>trống 5, nhà 3<br/>một bên = 8"]
    D --> E(["Đáp án n = 4: 8² = 64"])
```

### Các bước giải

1. `empty = 1`, `house = 1` (một lô).
2. Lặp `n − 1` lần: `(empty, house) = (empty + house, empty)` theo modulo.
3. `side = empty + house`; trả về `side · side` mod 10⁹ + 7.

### Độ phức tạp

- **Thời gian:** O(n) (có thể O(log n) bằng lũy thừa ma trận Fibonacci).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi DP, hãy tìm xem bài có **tách thành các phần độc lập** không; nếu có thì nhân kết quả.
- "Không hai phần tử kề nhau cùng được chọn" gần như luôn dẫn tới truy hồi kiểu Fibonacci.
- Cẩn thận phép nhân hai số dư modulo trong JavaScript: dùng `BigInt` hoặc tách số.

### Bài nâng cao gợi ý

- [198. House Robber](#p0198): cùng ràng buộc không kề nhau, nhưng tối ưu tổng thay vì đếm.
- [213. House Robber II](#p0213): thêm ràng buộc vòng tròn, phải tách trường hợp.
- [790. Domino and Tromino Tiling](#p0790): đếm cách lát dải hai hàng, khi hai hàng **không** độc lập.
- [1411. Number of Ways to Paint N × 3 Grid](05-toan-va-bit.md#p1411): đếm tô màu theo hàng với trạng thái mẫu hàng.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)
- [44. Wildcard Matching](#p0044) (Dynamic Programming)

---

## <a id="p2321"></a>2321. Maximum Score Of Spliced Array

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-of-spliced-array/) · [Lời giải 4 ngôn ngữ](../../hard/2321-maximum-score-of-spliced-array/)

### Bài toán hỏi gì

Có hai mảng cùng độ dài. Được chọn **một đoạn chỉ số** `[l, r]` và hoán đổi đoạn đó giữa hai mảng (hoặc không đổi gì). Điểm là tổng lớn hơn trong hai mảng sau khi đổi. Tìm điểm lớn nhất có thể.

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[l, r]` (O(n²) đoạn), tính lại tổng hai mảng: O(n²) với tổng tiền tố, vẫn quá chậm khi `n` tới 10⁵.
- **Câu hỏi đúng:** nếu ta muốn `nums1` là mảng thắng, hoán đổi `[l, r]` làm tổng của nó **thay đổi bao nhiêu**? Đúng bằng `Σ (nums2[i] − nums1[i])` trên đoạn đó. Tổng mới = `sum1 + lợi ích`.
- Vậy bài toán thành: tìm **đoạn con có tổng lớn nhất** của mảng hiệu `d[i] = nums2[i] − nums1[i]`, cho phép đoạn rỗng (lợi ích 0 = không đổi). Đây chính là **Kadane**.
- **Vì sao chỉ cần xét riêng từng phía?** Điểm là max của hai tổng. Với mỗi mảng, cách đổi tốt nhất **cho nó** được tìm độc lập; đáp án là max của hai kết quả. Không cần quan tâm mảng kia bị thiệt bao nhiêu.
- Bài Hard này thực chất là nhận ra một bài kinh điển ([53. Maximum Subarray](#p0053)) ẩn dưới lớp vỏ "hoán đổi".

### Kiến thức cần có trước

- Thuật toán Kadane tìm đoạn con tổng lớn nhất: [53. Maximum Subarray](#p0053).
- Biến đổi "thay đổi do một thao tác trên đoạn" thành tổng trên mảng hiệu.

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [20, 40, 20, 70, 30]`, `nums2 = [50, 20, 50, 40, 20]`. Muốn tăng `nums1` (tổng 180), xét `d = nums2 − nums1`:

```mermaid
flowchart LR
    D0["d = 30<br/>cur = 30, best = 30"] --> D1["d = −20<br/>cur = 10"]
    D1 --> D2["d = 30<br/>cur = 40, best = 40"]
    D2 --> D3["d = −30<br/>cur = 10"]
    D3 --> D4["d = −10<br/>cur = 0"]
    D4 --> R(["Lợi ích 40 → 180 + 40 = 220"])
```

Đoạn tốt nhất là `[0, 2]`: mảng thứ nhất thành `[50, 20, 50, 70, 30]`, tổng 220. Phía ngược lại (`nums2` cũng có tổng 180, mảng hiệu `nums1 − nums2 = [−30, 20, −30, 30, 10]`) có lợi ích tốt nhất 40 ở đoạn `[3, 4]`, cũng cho 220. Đáp án là 220.

Toàn bộ thuật toán:

```mermaid
flowchart TD
    A["sum1, sum2"] --> B["gain12 = Kadane(nums2 − nums1)"]
    A --> C["gain21 = Kadane(nums1 − nums2)"]
    B --> M(["max(sum1 + gain12, sum2 + gain21)"])
    C --> M
```

### Các bước giải

1. Tính `sum1`, `sum2`.
2. Kadane trên `nums2[i] − nums1[i]`: `cur = max(0, cur + d)`, `best = max(best, cur)`, khởi đầu `best = 0`.
3. Làm tương tự với `nums1[i] − nums2[i]`.
4. Trả về `max(sum1 + gain12, sum2 + gain21)`.

### Độ phức tạp

- **Thời gian:** O(n): vài lần duyệt tuyến tính.
- **Bộ nhớ:** O(1): không cần lưu mảng hiệu.

### Sau bài này bạn nên biết

- "Thay một đoạn để tối ưu tổng" ⇒ xét **mảng hiệu** rồi tìm đoạn con tổng lớn nhất.
- Khởi đầu Kadane với `best = 0` khi được phép không làm gì; khởi đầu bằng phần tử đầu khi bắt buộc đoạn khác rỗng.
- Đáp án là max của nhiều mục tiêu: tối ưu từng mục tiêu riêng rồi lấy max.

### Bài nâng cao gợi ý

- [53. Maximum Subarray](#p0053): bài gốc Kadane.
- [918. Maximum Sum Circular Subarray](#p0918): Kadane trên mảng vòng, kết hợp đoạn lớn nhất và nhỏ nhất.
- [1186. Maximum Subarray Sum with One Deletion](#p1186): Kadane có thêm một trạng thái "đã xóa".
- [2272. Substring With Largest Variance](#p2272): Kadane trên mảng ±1 cho từng cặp ký tự.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p2327"></a>2327. Number of People Aware of a Secret

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Queue, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-people-aware-of-a-secret/) · [Lời giải 4 ngôn ngữ](../../medium/2327-number-of-people-aware-of-a-secret/)

### Bài toán hỏi gì

Ngày 1 có một người biết bí mật. Mỗi người, kể từ `delay` ngày sau khi biết, mỗi ngày kể cho một người mới; và `forget` ngày sau khi biết thì quên (không kể nữa). Đếm số người còn nhớ bí mật vào cuối ngày `n`, lấy modulo 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng người. Số người tăng theo hàm mũ, nên không thể lưu từng người.
- **Gom nhóm:** mọi người biết bí mật **cùng một ngày** hành xử y hệt nhau (cùng ngày bắt đầu kể, cùng ngày quên). Vậy trạng thái chỉ cần `learned[d]`: số người **lần đầu** biết vào ngày `d`.
- **Công thức chuyển:** vào ngày `d`, người đang kể là những người biết trong các ngày `d − forget + 1 .. d − delay`. Mỗi người kể tạo đúng một người mới, nên `learned[d] = tổng learned trên cửa sổ đó`.
- Tính tổng cửa sổ mỗi ngày tốn O(forget), tổng O(n · forget). Nhưng cửa sổ **trượt** mỗi ngày đúng một ô: thêm `learned[d − delay]` (bắt đầu kể hôm nay), bớt `learned[d − forget]` (quên hôm nay). Giữ một biến `sharing` là xong: O(1) mỗi ngày.
- **Đáp án:** người còn nhớ vào ngày `n` là người biết trong `forget` ngày gần nhất: tổng `learned[n − forget + 1 .. n]`.

### Kiến thức cần có trước

- Quy hoạch động một chiều theo thời gian, như [70. Climbing Stairs](#p0070).
- Cửa sổ trượt giữ tổng chạy (thêm đầu mới, bớt đầu cũ).
- Phép trừ dưới modulo: `(a − b) mod M` cần cộng lại `M` để không âm (trong JS/C#).

### Ý tưởng và sơ đồ

Vòng đời của nhóm người biết vào ngày `t`:

```mermaid
flowchart LR
    A["Ngày t<br/>biết bí mật"] --> B["Ngày t+1 .. t+delay−1<br/>biết nhưng chưa kể"]
    B --> C["Ngày t+delay .. t+forget−1<br/>mỗi ngày kể 1 người"]
    C --> D(["Ngày t+forget<br/>quên"])
```

Ví dụ `n = 6, delay = 2, forget = 4`:

```mermaid
flowchart TD
    D1["Ngày 1: learned = 1, sharing = 0"] --> D2["Ngày 2: sharing = 0<br/>learned[2] = 0"]
    D2 --> D3["Ngày 3: + learned[1] → sharing = 1<br/>learned[3] = 1"]
    D3 --> D4["Ngày 4: + learned[2] = 0 → sharing = 1<br/>learned[4] = 1"]
    D4 --> D5["Ngày 5: + learned[3], − learned[1] → sharing = 1<br/>learned[5] = 1"]
    D5 --> D6["Ngày 6: + learned[4], − learned[2] → sharing = 2<br/>learned[6] = 2"]
    D6 --> ANS(["Còn nhớ: learned[3..6] = 1 + 1 + 1 + 2 = 5"])
```

### Các bước giải

1. `learned[1] = 1`, `sharing = 0`.
2. Với mỗi ngày `d` từ 2 đến `n`:
   - nếu `d − delay ≥ 1`: `sharing += learned[d − delay]`;
   - nếu `d − forget ≥ 1`: `sharing −= learned[d − forget]`;
   - `learned[d] = sharing mod (10⁹ + 7)`.
3. Trả về tổng `learned[d]` với `d` từ `max(1, n − forget + 1)` đến `n`, modulo.

### Độ phức tạp

- **Thời gian:** O(n): mỗi ngày O(1), cộng thêm O(forget) cho tổng cuối.
- **Bộ nhớ:** O(n) cho mảng `learned`.

### Sau bài này bạn nên biết

- Khi các phần tử "cùng thời điểm vào" hành xử giống nhau, hãy **đếm theo nhóm** thay vì theo cá thể.
- DP có công thức "tổng trên một cửa sổ các trạng thái trước" thì tối ưu bằng **tổng trượt** hoặc tổng tiền tố.
- Phải phân biệt rõ ba mốc: ngày biết, ngày bắt đầu kể (`+delay`), ngày quên (`+forget`); lệch một ngày là sai đáp án.
- Khi trừ trong modulo ở JS/C#, chuẩn hóa `((x % M) + M) % M` để tránh số âm.

### Bài nâng cao gợi ý

- [837. New 21 Game](#p0837): DP xác suất với tổng trượt trên cửa sổ `maxPts` trạng thái trước.
- [1871. Jump Game VII](#p1871): DP đúng/sai trên cửa sổ trượt, giữ số vị trí tới được trong cửa sổ.
- [1997. First Day Where You Have Been in All the Rooms](#p1997): DP theo ngày với công thức truy hồi dùng hiệu tiền tố.

### Bài liên quan (cùng tag)

- [918. Maximum Sum Circular Subarray](#p0918) (Dynamic Programming, Queue)
- [950. Reveal Cards In Increasing Order](12-ma-tran-khoang-mo-phong.md#p0950) (Queue, Simulation)
- [1425. Constrained Subsequence Sum](#p1425) (Dynamic Programming, Queue)
- [1687. Delivering Boxes from Storage to Ports](#p1687) (Dynamic Programming, Queue)
- [1696. Jump Game VI](07-ngan-xep.md#p1696) (Dynamic Programming, Queue)
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700) (Queue, Simulation)

---

## <a id="p2328"></a>2328. Number of Increasing Paths in a Grid

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Memoization, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-increasing-paths-in-a-grid/) · [Lời giải 4 ngôn ngữ](../../hard/2328-number-of-increasing-paths-in-a-grid/)

### Bài toán hỏi gì

Đếm mọi đường đi trong lưới số nguyên, mỗi bước sang một ô kề cạnh, sao cho giá trị **tăng ngặt** dọc đường. Một ô đứng riêng cũng là một đường đi. Kết quả lấy modulo 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** từ mỗi ô, DFS liệt kê mọi đường tăng. Số đường có thể cực lớn (đó là lý do đề lấy modulo), nên liệt kê từng đường là không thể.
- **Đổi câu hỏi:** đừng liệt kê, hãy **đếm theo điểm cuối**. Gọi `paths[c]` là số đường tăng **kết thúc** tại ô `c`. Một đường như vậy hoặc chỉ gồm `c`, hoặc là một đường tăng kết thúc ở một ô kề **nhỏ hơn**, rồi bước thêm sang `c`:
  `paths[c] = 1 + tổng paths[láng giềng nhỏ hơn]`.
- **Thứ tự tính:** công thức cần các láng giềng nhỏ hơn đã xong. Nhìn lưới như một **đồ thị có hướng** với cạnh từ ô nhỏ sang ô lớn hơn: đồ thị này **không có chu trình** (không thể tăng mãi rồi quay về). Sắp xếp các ô theo giá trị tăng dần chính là một **thứ tự tô pô** của nó.
- Cách tương đương: DFS có ghi nhớ (memoization) như [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329). Nhưng lưới tới 10⁵ ô có thể làm đệ quy quá sâu; cách sắp xếp tránh được việc đó.
- Đáp án là tổng `paths` trên mọi ô, vì mỗi đường có đúng một điểm cuối.

### Kiến thức cần có trước

- Quy hoạch động đếm số đường đi, như [62. Unique Paths](#p0062).
- Đồ thị có hướng không chu trình (DAG) và thứ tự tô pô.
- Duyệt bốn hướng trên lưới với kiểm tra biên.

### Ý tưởng và sơ đồ

Ví dụ lưới `[[1, 1], [3, 4]]`, xử lý các ô theo giá trị tăng dần:

```mermaid
flowchart TD
    A["(0,0) = 1: không có láng giềng nhỏ hơn<br/>paths = 1"] --> B["(0,1) = 1: không có láng giềng nhỏ hơn<br/>paths = 1"]
    B --> C["(1,0) = 3: láng giềng nhỏ hơn (0,0)<br/>paths = 1 + 1 = 2"]
    C --> D["(1,1) = 4: láng giềng nhỏ hơn (0,1), (1,0)<br/>paths = 1 + 1 + 2 = 4"]
    D --> R(["Tổng = 1 + 1 + 2 + 4 = 8"])
```

Cạnh của DAG chỉ đi từ giá trị nhỏ sang giá trị lớn, nên sắp xếp theo giá trị là thứ tự tô pô hợp lệ:

```mermaid
flowchart LR
    X00["(0,0) = 1"] --> X10["(1,0) = 3"]
    X01["(0,1) = 1"] --> X11["(1,1) = 4"]
    X10 --> X11
```

Hai ô cùng giá trị 1 không nối với nhau (không tăng ngặt), nên thứ tự giữa chúng không quan trọng.

### Các bước giải

1. Khởi tạo `paths[c] = 1` cho mọi ô.
2. Sắp xếp các ô theo giá trị tăng dần.
3. Với từng ô theo thứ tự đó, cộng `paths` của mọi láng giềng có giá trị **nhỏ hơn ngặt** (modulo).
4. Trả về tổng mọi `paths`, modulo.

### Độ phức tạp

- **Thời gian:** O(mn · log(mn)) do sắp xếp; phần DP là O(mn) vì mỗi ô xét 4 láng giềng.
- **Bộ nhớ:** O(mn) cho `paths` và danh sách ô.

### Sau bài này bạn nên biết

- Đếm đường đi: định nghĩa trạng thái theo **điểm cuối** (hoặc điểm đầu) rồi cộng dồn, không liệt kê.
- Quan hệ "tăng ngặt" trên lưới tạo ra một **DAG ẩn**; sắp xếp theo giá trị cho thứ tự tô pô miễn phí.
- Memo DFS và DP theo thứ tự tô pô là hai mặt của cùng một ý tưởng; chọn cách lặp khi sợ tràn ngăn xếp.
- Chú ý điều kiện **ngặt**: hai ô bằng nhau không được nối, nếu không sẽ tạo chu trình và đếm sai.
- Trong C#, tổng hai số dưới 10⁹ + 7 vẫn vừa `int`, nhưng cộng dồn tổng lớn nên dùng `long`.

### Bài nâng cao gợi ý

- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329): cùng DAG, nhưng tìm đường dài nhất thay vì đếm.
- [1857. Largest Color Value in a Directed Graph](14-do-thi-bfs-dfs.md#p1857): DP trên thứ tự tô pô (Kahn) của một đồ thị bất kỳ, có phát hiện chu trình.
- [2050. Parallel Courses III](14-do-thi-bfs-dfs.md#p2050): DP theo thứ tự tô pô để tính thời gian hoàn thành muộn nhất.

### Bài liên quan (cùng tag)

- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Breadth-First Search, Depth-First Search, Dynamic Programming, Graph Theory, Matrix, Memoization, Topological Sort)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Graph Theory, Matrix, Memoization, Topological Sort)
- [773. Sliding Puzzle](14-do-thi-bfs-dfs.md#p0773) (Array, Breadth-First Search, Dynamic Programming, Matrix, Memoization)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Graph Theory, Topological Sort)
- [2127. Maximum Employees to Be Invited to a Meeting](14-do-thi-bfs-dfs.md#p2127) (Array, Depth-First Search, Dynamic Programming, Graph Theory, Topological Sort)
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130) (Array, Breadth-First Search, Depth-First Search, Matrix)

---

## <a id="p2369"></a>2369. Check if There is a Valid Partition For The Array

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/) · [Lời giải 4 ngôn ngữ](../../medium/2369-check-if-there-is-a-valid-partition-for-the-array/)

### Bài toán hỏi gì

Hỏi có thể cắt mảng thành các khối liên tiếp sao cho mỗi khối thuộc một trong ba dạng không: hai số bằng nhau, ba số bằng nhau, hoặc ba số liên tiếp tăng đúng 1 mỗi bước.

### Cách nghĩ

- **Thử tham lam:** cứ gặp khối hợp lệ là cắt luôn? Sai. Với `[1, 1, 1, 2, 3]`, nếu cắt ngay khối ba `1, 1, 1` thì còn `2, 3` không cắt được; nhưng cắt `1, 1` rồi `1, 2, 3` lại thành công. Một lựa chọn sớm ảnh hưởng tới tương lai, nên tham lam không đủ.
- **Thử mọi cách cắt:** đệ quy thử khối 2 hoặc khối 3 ở mỗi bước sinh ra cây nhánh cỡ 2ⁿ. Nhưng nhiều nhánh dẫn tới **cùng một trạng thái**: "đã cắt xong `i` phần tử đầu". Đó là dấu hiệu của **quy hoạch động**.
- **Câu hỏi then chốt:** để biết `i` phần tử đầu cắt được không, ta chỉ cần nhìn **khối cuối cùng**: nó dài 2 hoặc 3. Vậy `dp[i]` chỉ phụ thuộc `dp[i − 2]` và `dp[i − 3]`.
- Cấu trúc này giống hệt bài leo cầu thang [70. Climbing Stairs](#p0070) hay giải mã [91. Decode Ways](#p0091): bước cuối có vài độ dài cố định, mỗi độ dài kèm một điều kiện kiểm tra.

### Kiến thức cần có trước

- Quy hoạch động trên tiền tố, như [70. Climbing Stairs](#p0070) và [91. Decode Ways](#p0091).
- Định nghĩa trạng thái `dp[i]` theo "độ dài tiền tố" để `dp[0] = true` là trường hợp gốc tự nhiên.

### Ý tưởng và sơ đồ

Công thức chuyển trạng thái:

```mermaid
flowchart TD
    D["dp[i]: i phần tử đầu cắt được?"] --> T2{"dp[i−2] đúng và<br/>hai số cuối bằng nhau?"}
    T2 -- "Có" --> Y(["dp[i] = true"])
    T2 -- "Không" --> T3{"dp[i−3] đúng và ba số cuối<br/>bằng nhau hoặc tăng 1 liên tiếp?"}
    T3 -- "Có" --> Y
    T3 -- "Không" --> N(["dp[i] = false"])
```

Bảng `dp` cho `nums = [4, 4, 4, 5, 6]`:

```mermaid
flowchart LR
    P0["dp[0] = T"] --> P2["dp[2] = T<br/>(4,4)"]
    P0 --> P3["dp[3] = T<br/>(4,4,4)"]
    P2 --> P5["dp[5] = T<br/>(4,5,6)"]
    P2 -. "(4,5) không bằng nhau" .-> P4["dp[4] = F<br/>dp[1] = F nên khối ba cũng không được"]
    P5 --> R(["Trả về true"])
```

`dp[5]` đúng nhờ `dp[2]` cộng khối `4, 5, 6`.

### Các bước giải

1. `dp[0] = true`, các ô khác `false`.
2. Với `i` từ 2 tới `n`, gọi `a = nums[i−2]`, `b = nums[i−1]`:
   - nếu `dp[i−2]` và `a == b` thì `dp[i] = true`;
   - ngược lại nếu `i ≥ 3`, `dp[i−3]` đúng và với `c = nums[i−3]` có `c == a == b` hoặc `c + 1 == a`, `a + 1 == b` thì `dp[i] = true`.
3. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n); có thể giảm còn O(1) vì chỉ cần ba ô gần nhất.

### Sau bài này bạn nên biết

- Một phản ví dụ nhỏ cho tham lam là tín hiệu chuyển sang quy hoạch động.
- Mẫu "**khối cuối có vài độ dài cố định**": `dp[i]` lấy OR (hoặc tổng, hoặc min) qua `dp[i − len]` kèm điều kiện cho khối đó.
- Đặt trạng thái theo độ dài tiền tố (`dp[0]` là mảng rỗng) giúp tránh lỗi lệch chỉ số.
- Kiểm tra "tăng liên tiếp" phải đúng thứ tự `c, a, b`, không phải chỉ ba số khác nhau 1.

### Bài nâng cao gợi ý

- [91. Decode Ways](#p0091): giải mã chuỗi số, khối cuối dài 1 hoặc 2, đếm số cách thay vì hỏi có/không.
- [139. Word Break](#p0139): cắt chuỗi thành các từ trong từ điển, khối cuối có độ dài bất kỳ.
- [1416. Restore The Array](#p1416): cắt chuỗi số thành các số trong giới hạn, đếm số cách.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p2370"></a>2370. Longest Ideal Subsequence

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-ideal-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/2370-longest-ideal-subsequence/)

### Bài toán hỏi gì

Từ một chuỗi chữ thường, chọn một dãy con (giữ thứ tự, có thể bỏ ký tự) sao cho hai chữ cái kề nhau trong dãy con cách nhau không quá `k` vị trí trong bảng chữ cái. Tìm độ dài lớn nhất của dãy con như vậy.

### Cách nghĩ

- **Liên tưởng đầu tiên:** bài giống dãy con tăng dài nhất ([300. Longest Increasing Subsequence](#p0300)). Cách quen thuộc: `dp[i]` = dãy con tốt nhất kết thúc tại vị trí `i`, xét mọi `j < i`. Tốn O(n²), với `n` tới 10⁵ là 10¹⁰ phép tính. Quá chậm.
- **Câu hỏi đúng:** khi nối thêm ký tự `c` vào một dãy con, ta cần biết gì về dãy con đó? Chỉ cần biết **chữ cái cuối cùng** của nó, không cần biết nó kết thúc ở vị trí nào.
- Vậy đổi trạng thái: thay vì theo vị trí, hãy theo **chữ cái cuối**. `best[c]` = độ dài dãy con hợp lệ dài nhất đã thấy, kết thúc bằng chữ `c`. Chỉ có **26 trạng thái**.
- Ký tự mới `c` nối được vào dãy con kết thúc bằng bất kỳ chữ nào trong đoạn `[c − k, c + k]`, nên `best[c] = 1 + max(best[c−k .. c+k])`. Mỗi bước tốn tối đa 26 phép so sánh.
- Ghi đè `best[c]` là an toàn: đoạn tìm max chứa chính `c`, nên giá trị mới không bao giờ nhỏ hơn giá trị cũ.

### Kiến thức cần có trước

- Quy hoạch động dãy con, như [300. Longest Increasing Subsequence](#p0300).
- Kỹ thuật **nén trạng thái theo giá trị** khi miền giá trị nhỏ (26 chữ cái).

### Ý tưởng và sơ đồ

Mỗi ký tự cập nhật một ô dựa trên một "cửa sổ" các ô quanh nó:

```mermaid
flowchart LR
    W["best[c−k] ... best[c] ... best[c+k]<br/>(cắt trong 0..25)"] --> M["m = max của cửa sổ"]
    M --> U["best[c] = m + 1"]
```

Ví dụ `s = "acfgbd"`, `k = 2` (chỉ ghi các ô khác 0):

```mermaid
flowchart TD
    A["'a': cửa sổ a..c, max 0<br/>best[a] = 1"] --> C["'c': cửa sổ a..e, max 1<br/>best[c] = 2"]
    C --> F["'f': cửa sổ d..h, max 0<br/>best[f] = 1"]
    F --> G["'g': cửa sổ e..i, max 1<br/>best[g] = 2"]
    G --> B["'b': cửa sổ a..d, max 2<br/>best[b] = 3"]
    B --> D["'d': cửa sổ b..f, max 3<br/>best[d] = 4"]
    D --> R(["Kết quả 4: a, c, b, d"])
```

### Các bước giải

1. `best` gồm 26 số 0.
2. Với mỗi ký tự, lấy chỉ số `c = ch − 'a'`; tính `lo = max(0, c − k)`, `hi = min(25, c + k)`.
3. `best[c] = max(best[lo..hi]) + 1`.
4. Trả về `max(best)`.

### Độ phức tạp

- **Thời gian:** O(26 · n) = O(n).
- **Bộ nhớ:** O(26) = O(1).

### Sau bài này bạn nên biết

- Khi chuyển trạng thái chỉ phụ thuộc **giá trị** của phần tử cuối (không phụ thuộc vị trí), hãy đánh chỉ số DP theo giá trị.
- Miền giá trị nhỏ (26 chữ cái, 10 chữ số) biến O(n²) thành O(n · |miền|).
- Nếu miền giá trị lớn (ví dụ số tới 10⁵), cửa sổ max được thay bằng **cây phân đoạn** truy vấn max trên đoạn.
- Nhớ cắt cửa sổ trong `0..25` để không truy cập ngoài mảng.

### Bài nâng cao gợi ý

- [1218. Longest Arithmetic Subsequence of Given Difference](#p1218): DP đánh chỉ số theo giá trị bằng bảng băm.
- [2407. Longest Increasing Subsequence II](https://leetcode.com/problems/longest-increasing-subsequence-ii/): cùng ý tưởng nhưng miền giá trị lớn, cần cây phân đoạn cho truy vấn max.
- [1027. Longest Arithmetic Subsequence](#p1027): DP dãy con với trạng thái gồm cả công sai.

### Bài liên quan (cùng tag)

- [139. Word Break](#p0139) (Dynamic Programming, Hash Table, String)
- [140. Word Break II](#p0140) (Dynamic Programming, Hash Table, String)
- [691. Stickers to Spell Word](#p0691) (Dynamic Programming, Hash Table, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Dynamic Programming, Hash Table, String)
- [828. Count Unique Characters of All Substrings of a Given String](#p0828) (Dynamic Programming, Hash Table, String)
- [1048. Longest String Chain](#p1048) (Dynamic Programming, Hash Table, String)

---

## <a id="p2376"></a>2376. Count Special Integers

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/count-special-integers/) · [Lời giải 4 ngôn ngữ](../../hard/2376-count-special-integers/)

### Bài toán hỏi gì

Cho số nguyên dương `n`, đếm xem trong các số từ 1 đến `n` có bao nhiêu số mà **không chữ số nào lặp lại** (gọi là số "đặc biệt").

### Cách nghĩ

- **Ngây thơ:** duyệt từng số từ 1 đến `n`, kiểm tra chữ số trùng. `n` có thể tới 2·10⁹, nên cách này quá chậm.
- **Đổi góc nhìn:** thay vì duyệt **số**, hãy đếm theo **chữ số**. Một số có tối đa 10 chữ số, nên mọi phép đếm theo vị trí chỉ tốn vài chục bước. Đây là tinh thần của **digit DP / đếm theo chữ số**.
- **Tách thành hai nhóm:**
  - Các số **ngắn hơn** `n` (ít chữ số hơn): luôn nhỏ hơn `n`, nên đếm tự do. Một số có `len` chữ số khác nhau: chữ số đầu có 9 lựa chọn (1..9), các vị trí sau lần lượt 9, 8, 7, ... lựa chọn. Tức là `9 · P(9, len − 1)` với `P(a, t) = a·(a−1)·…` (t thừa số).
  - Các số **cùng độ dài** với `n` và ≤ `n`: đây là phần cần "bám" theo `n`.
- **Câu hỏi then chốt cho nhóm hai:** khi nào một số cùng độ dài chắc chắn nhỏ hơn `n`? Khi nó **trùng tiền tố** với `n` tới vị trí `i − 1`, rồi tại vị trí `i` đặt một chữ số **nhỏ hơn** `n[i]`. Từ đó trở đi, các vị trí còn lại không còn bị giới hạn bởi `n`, chỉ cần khác nhau và khác các chữ số đã dùng: có `P(10 − (i + 1), L − i − 1)` cách.
- Sau khi đếm xong các nhánh "nhỏ hơn" tại vị trí `i`, ta **đi theo** chữ số thật của `n`. Nếu chữ số đó đã xuất hiện trong tiền tố, mọi số còn lại có tiền tố này đều có chữ số lặp, nên **dừng**. Nếu đi hết được, bản thân `n` là số đặc biệt: cộng thêm 1.
- Vì đếm tổ hợp trực tiếp được nên không cần bảng nhớ (memo) như digit DP tổng quát; chỉ cần một mảng `used` đánh dấu chữ số đã dùng.

### Kiến thức cần có trước

- Chỉnh hợp `P(a, t)`: số cách xếp có thứ tự `t` phần tử chọn từ `a` phần tử phân biệt.
- Đếm số hoán vị theo từng vị trí từ trái sang phải, như ở [60. Permutation Sequence](05-toan-va-bit.md#p0060).
- Ý tưởng "đi theo tiền tố của cận trên" (tight bound) trong đếm theo chữ số.

### Ý tưởng và sơ đồ

Ví dụ `n = 135`, `L = 3`:

- Số 1 chữ số: 9. Số 2 chữ số: `9 · 9 = 81`. Tổng 90.
- Số 3 chữ số ≤ 135: xét từng vị trí.

```mermaid
flowchart TD
    A["Vị trí 0: n[0] = 1<br/>chữ số nhỏ hơn, khác 0: không có"] --> B["Đi theo 1, used = {1}"]
    B --> C["Vị trí 1: n[1] = 3<br/>chọn 0 hoặc 2 (1 đã dùng)<br/>mỗi cách: P(8, 1) = 8<br/>cộng 16"]
    C --> D["Đi theo 3, used = {1, 3}"]
    D --> E["Vị trí 2: n[2] = 5<br/>chọn 0, 2, 4: mỗi cách P(7, 0) = 1<br/>cộng 3"]
    E --> F["Đi theo 5: chưa dùng<br/>135 là số đặc biệt, cộng 1"]
    F --> R(["90 + 16 + 3 + 1 = 110"])
```

Logic tại mỗi vị trí `i`:

```mermaid
flowchart TD
    S["Vị trí i, chữ số d = n[i]"] --> L["Với mỗi x nhỏ hơn d<br/>(x từ 1 nếu i = 0)"]
    L --> Q{"x đã dùng?"}
    Q -- "Có" --> L
    Q -- "Không" --> ADD["cộng P(10 − i − 1, L − i − 1)"] --> L
    L --> U{"d đã dùng?"}
    U -- "Có" --> STOP(["Dừng, trả về tổng"])
    U -- "Không" --> MARK["Đánh dấu d, sang i + 1"]
```

### Các bước giải

1. Tách các chữ số của `n`, gọi số chữ số là `L`.
2. Với `len` từ 1 đến `L − 1`, cộng `9 · P(9, len − 1)`.
3. Duyệt vị trí `i` từ trái sang phải với chữ số `d`: với mỗi `x < d` chưa dùng (bỏ `x = 0` khi `i = 0`), cộng `P(10 − (i + 1), L − i − 1)`.
4. Nếu `d` đã dùng, trả về tổng ngay. Ngược lại đánh dấu `d`.
5. Đi hết các vị trí thì cộng 1 (cho chính `n`) và trả về.

### Độ phức tạp

- **Thời gian:** O(L² · 10) với `L ≤ 10`: thực tế là hằng số.
- **Bộ nhớ:** O(L) cho các chữ số và mảng `used`.

### Sau bài này bạn nên biết

- Mẫu **đếm theo chữ số**: chia thành "ngắn hơn" và "cùng độ dài", rồi với nhóm sau thì "trùng tiền tố, nhỏ hơn tại vị trí i, tự do phần còn lại".
- Khi điều kiện trên các chữ số đủ đơn giản (khác nhau), có thể đếm bằng **công thức tổ hợp** thay vì DP có nhớ.
- Bẫy hay gặp: quên cấm chữ số 0 ở vị trí đầu; quên dừng khi tiền tố của `n` đã có chữ số lặp; quên cộng chính `n`.
- Số lượng các số có chữ số lặp = `n − kết quả`: hai bài là hai mặt của cùng một phép đếm.

### Bài nâng cao gợi ý

- [357. Count Numbers with Unique Digits](05-toan-va-bit.md#p0357): phiên bản dễ hơn, cận trên là lũy thừa của 10 nên chỉ cần phần "ngắn hơn".
- [1012. Numbers With Repeated Digits](05-toan-va-bit.md#p1012): đếm phần bù của bài này, cùng kỹ thuật.
- [902. Numbers At Most N Given Digit Set](05-toan-va-bit.md#p0902): đếm theo chữ số với tập chữ số cho trước.
- [233. Number of Digit One](05-toan-va-bit.md#p0233): đếm theo từng vị trí chữ số, một bài digit counting kinh điển.

### Bài liên quan (cùng tag)

- [62. Unique Paths](#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](#p0070) (Dynamic Programming, Math)
- [96. Unique Binary Search Trees](#p0096) (Dynamic Programming, Math)
- [233. Number of Digit One](05-toan-va-bit.md#p0233) (Dynamic Programming, Math)
- [241. Different Ways to Add Parentheses](#p0241) (Dynamic Programming, Math)
- [264. Ugly Number II](#p0264) (Dynamic Programming, Math)

---

## <a id="p2380"></a>2380. Time Needed to Rearrange a Binary String

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/) · [Lời giải 4 ngôn ngữ](../../medium/2380-time-needed-to-rearrange-a-binary-string/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân. Mỗi giây, **mọi** cặp `"01"` đồng thời đổi thành `"10"`. Hỏi sau bao nhiêu giây thì chuỗi không còn cặp `"01"` nào.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng giây, mỗi giây quét chuỗi: O(n) mỗi giây và có thể tới O(n) giây, tổng O(n²). Với n = 1000 vẫn chạy được, nhưng bài hỏi thêm: làm được O(n) không?
- **Trạng thái cuối:** quá trình dừng khi mọi số `1` dồn về bên trái. Mỗi lần đổi `"01"` thành `"10"`, một số `1` nhảy sang trái một ô, vượt qua một số `0`.
- **Câu hỏi then chốt:** một số `1` cụ thể về đích lúc nào?
  - Nó phải vượt qua **mọi số 0 đứng trước nó**, mỗi giây vượt nhiều nhất một số: cần ít nhất `zeros` giây.
  - Nó có thể bị **chặn** bởi số `1` ngay phía trước: hai số `1` không thể đứng chung một ô, nên nó về đích **muộn hơn ít nhất 1 giây** so với số `1` trước (nếu số `1` trước cũng phải di chuyển).
- Kết hợp lại: `time = max(time_trước + 1, zeros)`. Đây là một **DP một chiều** chỉ cần nhớ giá trị trước đó.
- Các số `1` không có số `0` nào phía trước thì đã ở đúng chỗ, không bao giờ di chuyển: bỏ qua (nếu không, công thức `time + 1` sẽ đếm sai cho chuỗi như `"11100"`).
- Đáp án là thời điểm về đích của số `1` cuối cùng phải di chuyển.

### Kiến thức cần có trước

- Duyệt chuỗi một lượt và đếm.
- Tư duy DP đơn giản: trạng thái hiện tại chỉ phụ thuộc trạng thái liền trước, như ở [70. Climbing Stairs](#p0070).

### Ý tưởng và sơ đồ

Ví dụ `s = "0110101"`:

```mermaid
flowchart LR
    A["'0': zeros = 1"] --> B["'1': max(0+1, 1) = 1"]
    B --> C["'1': max(1+1, 1) = 2<br/>bị số 1 trước chặn"]
    C --> D["'0': zeros = 2"]
    D --> E["'1': max(2+1, 2) = 3"]
    E --> F["'0': zeros = 3"]
    F --> G["'1': max(3+1, 3) = 4"]
    G --> R(["Đáp án 4"])
```

Quy tắc ở mỗi ký tự:

```mermaid
flowchart TD
    S["Đọc ký tự c"] --> Q{"c = '0'?"}
    Q -- "Có" --> Z["zeros + 1"]
    Q -- "Không" --> P{"zeros > 0?"}
    P -- "Không" --> K["Bỏ qua: số 1 này không cần di chuyển"]
    P -- "Có" --> T["time = max(time + 1, zeros)"]
```

So với mô phỏng: chuỗi `"0110101"` qua các giây là `1011010`, `1101100`, `1110100`, `1111000`: đúng 4 giây.

### Các bước giải

1. Khởi tạo `zeros = 0`, `time = 0`.
2. Duyệt từng ký tự: gặp `0` thì tăng `zeros`; gặp `1` mà `zeros > 0` thì `time = max(time + 1, zeros)`.
3. Trả về `time`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với các quá trình "đồng thời", hãy theo dõi **từng phần tử** và hỏi nó bị giới hạn bởi những gì: khoảng cách phải đi và phần tử phía trước.
- Mẫu `max(khoảng_cách, trước + 1)` xuất hiện trong nhiều bài xếp hàng/đoàn tàu: thời gian bị chặn dưới bởi cả quãng đường lẫn hàng đợi.
- Luôn thử đối chiếu với mô phỏng trên ví dụ nhỏ để kiểm tra công thức, đặc biệt các trường hợp biên như `"111000"` hay chuỗi chỉ có một loại ký tự.

### Bài nâng cao gợi ý

- [2938. Separate Black and White Balls](https://leetcode.com/problems/separate-black-and-white-balls/): dồn bóng về hai phía, đếm số lần đổi chỗ thay vì số giây.
- [2337. Move Pieces to Obtain a String](02-hai-con-tro.md#p2337): các quân chỉ di chuyển một chiều và không vượt nhau, cùng kiểu lập luận.
- [1769. Minimum Number of Operations to Move All Balls to Each Box](18-mang-cong-don-va-cay-fenwick.md#p1769): đếm chi phí di chuyển bằng một lượt quét kèm biến đếm tích lũy.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Simulation, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
