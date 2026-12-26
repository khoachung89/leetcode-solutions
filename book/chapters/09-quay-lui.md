# Chương 9. Quay lui

Quay lui (backtracking) là cách **liệt kê có hệ thống** mọi lời giải bằng cách xây dựng chúng từng bước: chọn một phương án cho bước hiện tại, đi sâu xuống bước tiếp theo, và khi quay về thì **hoàn tác** lựa chọn đó để thử phương án khác. Nó chính là tìm kiếm theo chiều sâu (DFS) trên một **cây quyết định** mà ta không bao giờ dựng ra thật sự: cây chỉ tồn tại qua các lời gọi đệ quy.

## Kiến thức nền

- **Đệ quy và ngăn xếp lời gọi:** mỗi lời gọi là một nút của cây; độ sâu đệ quy bằng độ cao của cây.
- **Khuôn mẫu ba bước:** *chọn* (thêm vào `path`, đánh dấu đã dùng) → *khám phá* (gọi đệ quy) → *hoàn tác* (bỏ khỏi `path`, bỏ đánh dấu). Quên hoàn tác là lỗi số một.
- **Sao chép khi ghi kết quả:** `path` được dùng chung, nên khi lưu đáp án phải lưu một bản sao (`path[:]`, `[...path]`, `new List<int>(path)`).
- **Kích thước cây:** tập con 2ⁿ, hoán vị n!, tổ hợp C(n, k). Độ phức tạp thường được tính bằng *số đáp án × chi phí sao chép mỗi đáp án*.
- **Cắt tỉa (pruning):** loại bỏ sớm một nhánh khi biết chắc nó không dẫn tới đáp án. Cắt tỉa tốt có thể biến bài "không chạy nổi" thành chạy tức thì.

## Các mẫu tư duy thường gặp

1. **Mỗi vị trí chọn một trong vài phương án:** chữ cái cho từng chữ số ([17. Letter Combinations of a Phone Number](#p0017)), độ dài từng phần địa chỉ IP ([93. Restore IP Addresses](#p0093)), cột cho quân hậu ở từng hàng ([51. N-Queens](#p0051), [52. N-Queens II](#p0052)), chữ số cho từng ô Sudoku ([37. Sudoku Solver](#p0037)).
2. **Tổ hợp / tập con, tránh lặp thứ tự bằng chỉ số `start`:** chỉ chọn phần tử ở sau phần tử vừa chọn ([77. Combinations](#p0077), [78. Subsets](#p0078), [39. Combination Sum](#p0039)). Được dùng lại thì đệ quy từ `i`, không được dùng lại thì từ `i + 1`.
3. **Hoán vị với mảng `used`:** mỗi vị trí thử mọi phần tử chưa dùng ([46. Permutations](#p0046)).
4. **Input có phần tử trùng:** sắp xếp, rồi ở **cùng một tầng** chỉ thử mỗi giá trị một lần ([40. Combination Sum II](#p0040), [90. Subsets II](#p0090), [47. Permutations II](#p0047)).
5. **Chỉ sinh tiền tố hợp lệ:** đặt luật sao cho mỗi bước đều giữ trạng thái hợp lệ, không cần lọc ở cuối ([22. Generate Parentheses](#p0022)).
6. **Tìm đường trên lưới:** DFS từ mỗi ô, đánh dấu ô trên đường đi và khôi phục khi quay lui ([79. Word Search](#p0079)).
7. **Ràng buộc chặt, chỉ cần một lời giải:** dùng bitmask để kiểm tra nhanh và chọn ô ít lựa chọn nhất trước ([37. Sudoku Solver](#p0037)).

```mermaid
flowchart TD
    P["Bài toán: liệt kê / đếm / tìm<br/>mọi cấu hình thỏa ràng buộc"] --> G{"Mỗi vị trí chọn từ<br/>một tập phương án cố định?"}
    G -- "Có" --> A4["Đệ quy theo vị trí:<br/>chữ số, hàng, ô, phần IP"]
    G -- "Không, chọn phần tử từ input" --> Q1{"Thứ tự các phần tử<br/>có quan trọng?"}
    Q1 -- "Có: hoán vị" --> A1["Mảng used,<br/>mỗi tầng thử mọi phần tử chưa dùng"]
    Q1 -- "Không: tổ hợp / tập con" --> Q2{"Một phần tử được<br/>dùng nhiều lần?"}
    Q2 -- "Có" --> A2["Vòng lặp từ start,<br/>đệ quy với i"]
    Q2 -- "Không" --> A3["Vòng lặp từ start,<br/>đệ quy với i + 1"]
    A1 --> Q3{"Input có giá trị trùng?"}
    A2 --> Q3
    A3 --> Q3
    Q3 -- "Có" --> D["Sắp xếp, bỏ qua giá trị trùng<br/>ở cùng một tầng"]
    Q3 -- "Không" --> Q4{"Có ràng buộc để<br/>loại nhánh sớm?"}
    D --> Q4
    A4 --> Q4
    Q4 -- "Có" --> PR["Cắt tỉa: tổng vượt đích,<br/>không đủ phần tử, ô bị tấn công, ..."]
    Q4 -- "Không" --> F["Quay lui thuần túy"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 17 | [Letter Combinations of a Phone Number](#p0017) · [▶ Hoạt hình](../../medium/0017-letter-combinations-of-a-phone-number/animation.html) | Trung bình | Backtracking: pick one letter per digit, recurse, undo |
| 22 | [Generate Parentheses](#p0022) · [▶ Hoạt hình](../../medium/0022-generate-parentheses/animation.html) | Trung bình | Backtracking with open/close counters that only build valid prefixes |
| 37 | [Sudoku Solver](#p0037) · [▶ Hoạt hình](../../hard/0037-sudoku-solver/animation.html) | Khó | Backtracking with bitmask candidates, filling the most constrained cell first |
| 39 | [Combination Sum](#p0039) · [▶ Hoạt hình](../../medium/0039-combination-sum/animation.html) | Trung bình | Backtracking over sorted candidates, reusing the current index |
| 40 | [Combination Sum II](#p0040) · [▶ Hoạt hình](../../medium/0040-combination-sum-ii/animation.html) | Trung bình | Backtracking over sorted input, skipping equal values at the same depth |
| 46 | [Permutations](#p0046) · [▶ Hoạt hình](../../medium/0046-permutations/animation.html) | Trung bình | Backtracking with a used[] flag per position |
| 47 | [Permutations II](#p0047) · [▶ Hoạt hình](../../medium/0047-permutations-ii/animation.html) | Trung bình | Sort, then backtrack using equal values only in index order |
| 51 | [N-Queens](#p0051) · [▶ Hoạt hình](../../hard/0051-n-queens/animation.html) | Khó | Row-by-row backtracking with column and diagonal occupancy sets |
| 52 | [N-Queens II](#p0052) · [▶ Hoạt hình](../../hard/0052-n-queens-ii/animation.html) | Khó | Row-by-row backtracking with bitmasks for attacked columns and diagonals |
| 77 | [Combinations](#p0077) · [▶ Hoạt hình](../../medium/0077-combinations/animation.html) | Trung bình | Backtracking over increasing numbers, pruned when too few remain |
| 78 | [Subsets](#p0078) · [▶ Hoạt hình](../../medium/0078-subsets/animation.html) | Trung bình | Iterative doubling: copy every subset so far and add the next number |
| 79 | [Word Search](#p0079) · [▶ Hoạt hình](../../medium/0079-word-search/animation.html) | Trung bình | DFS backtracking from every cell, marking cells on the current path |
| 90 | [Subsets II](#p0090) · [▶ Hoạt hình](../../medium/0090-subsets-ii/animation.html) | Trung bình | Sort, then backtrack, skipping a repeated value at the same depth |
| 93 | [Restore IP Addresses](#p0093) · [▶ Hoạt hình](../../medium/0093-restore-ip-addresses/animation.html) | Trung bình | Backtrack over four 1-3 digit parts, pruning by remaining length |
| 131 | [Palindrome Partitioning](#p0131) · [▶ Hoạt hình](../../medium/0131-palindrome-partitioning/animation.html) | Trung bình | Backtracking over cut points with a precomputed palindrome table |
| 216 | [Combination Sum III](#p0216) · [▶ Hoạt hình](../../medium/0216-combination-sum-iii/animation.html) | Trung bình | Backtracking over increasing digits with sum pruning |
| 282 | [Expression Add Operators](#p0282) · [▶ Hoạt hình](../../hard/0282-expression-add-operators/animation.html) | Khó | Backtracking that tracks the running value and the last term |
| 301 | [Remove Invalid Parentheses](#p0301) · [▶ Hoạt hình](../../hard/0301-remove-invalid-parentheses/animation.html) | Khó | Count the required removals, then backtrack keep/drop with a set |
| 473 | [Matchsticks to Square](#p0473) · [▶ Hoạt hình](../../medium/0473-matchsticks-to-square/animation.html) | Trung bình | Backtracking into four sides, longest sticks first, skipping equal sides |
| 491 | [Non-decreasing Subsequences](#p0491) · [▶ Hoạt hình](../../medium/0491-non-decreasing-subsequences/animation.html) | Trung bình | Backtracking with a per-level used set |
| 526 | [Beautiful Arrangement](#p0526) · [▶ Hoạt hình](../../medium/0526-beautiful-arrangement/animation.html) | Trung bình | Bitmask DP over the set of used numbers |
| 698 | [Partition to K Equal Sum Subsets](#p0698) · [▶ Hoạt hình](../../medium/0698-partition-to-k-equal-sum-subsets/animation.html) | Trung bình | Bitmask DP filling buckets one at a time |
| 756 | [Pyramid Transition Matrix](#p0756) · [▶ Hoạt hình](../../medium/0756-pyramid-transition-matrix/animation.html) | Trung bình | DFS building each row from allowed blocks, memoizing failed rows |
| 784 | [Letter Case Permutation](#p0784) · [▶ Hoạt hình](../../medium/0784-letter-case-permutation/animation.html) | Trung bình | Iterative expansion of prefixes |
| 949 | [Largest Time for Given Digits](#p0949) · [▶ Hoạt hình](../../medium/0949-largest-time-for-given-digits/animation.html) | Trung bình | Enumerate all digit permutations |
| 967 | [Numbers With Same Consecutive Differences](#p0967) · [▶ Hoạt hình](../../medium/0967-numbers-with-same-consecutive-differences/animation.html) | Trung bình | BFS that appends one digit per level |
| 980 | [Unique Paths III](#p0980) · [▶ Hoạt hình](../../hard/0980-unique-paths-iii/animation.html) | Khó | Backtracking DFS counting the cells still to visit |
| 996 | [Number of Squareful Arrays](#p0996) · [▶ Hoạt hình](../../hard/0996-number-of-squareful-arrays/animation.html) | Khó | Backtracking over distinct permutations with square-sum pruning |
| 1079 | [Letter Tile Possibilities](#p1079) · [▶ Hoạt hình](../../medium/1079-letter-tile-possibilities/animation.html) | Trung bình | Backtracking over letter counts |
| 1096 | [Brace Expansion II](#p1096) · [▶ Hoạt hình](../../hard/1096-brace-expansion-ii/animation.html) | Khó | Recursive descent parser: union of concatenation products of sets |
| 1219 | [Path with Maximum Gold](#p1219) · [▶ Hoạt hình](../../medium/1219-path-with-maximum-gold/animation.html) | Trung bình | Backtracking DFS from every gold cell |
| 1239 | [Maximum Length of a Concatenated String with Unique Characters](#p1239) · [▶ Hoạt hình](../../medium/1239-maximum-length-of-a-concatenated-string-with-unique-characters/animation.html) | Trung bình | Backtracking over subsets with letter bitmasks |
| 1240 | [Tiling a Rectangle with the Fewest Squares](#p1240) · [▶ Hoạt hình](../../hard/1240-tiling-a-rectangle-with-the-fewest-squares/animation.html) | Khó | Skyline backtracking with branch-and-bound pruning |
| 1255 | [Maximum Score Words Formed by Letters](#p1255) · [▶ Hoạt hình](../../hard/1255-maximum-score-words-formed-by-letters/animation.html) | Khó | Backtracking over subsets of words with letter counts |
| 1307 | [Verbal Arithmetic Puzzle](#p1307) · [▶ Hoạt hình](../../hard/1307-verbal-arithmetic-puzzle/animation.html) | Khó | Column-by-column backtracking with carry, result digit forced |
| 1593 | [Split a String Into the Max Number of Unique Substrings](#p1593) · [▶ Hoạt hình](../../medium/1593-split-a-string-into-the-max-number-of-unique-substrings/animation.html) | Trung bình | Backtracking with a used set and pruning |
| 1601 | [Maximum Number of Achievable Transfer Requests](#p1601) · [▶ Hoạt hình](../../hard/1601-maximum-number-of-achievable-transfer-requests/animation.html) | Khó | Backtracking over request subsets with net-balance check and pruning |
| 1718 | [Construct the Lexicographically Largest Valid Sequence](#p1718) · [▶ Hoạt hình](../../medium/1718-construct-the-lexicographically-largest-valid-sequence/animation.html) | Trung bình | Backtracking left to right, trying the largest number first |
| 1723 | [Find Minimum Time to Finish All Jobs](#p1723) · [▶ Hoạt hình](../../hard/1723-find-minimum-time-to-finish-all-jobs/animation.html) | Khó | Binary search on the answer with a pruned backtracking feasibility check |
| 1774 | [Closest Dessert Cost](#p1774) · [▶ Hoạt hình](../../medium/1774-closest-dessert-cost/animation.html) | Trung bình | Backtracking over 0/1/2 of each topping with pruning |
| 1849 | [Splitting a String Into Descending Consecutive Values](#p1849) · [▶ Hoạt hình](../../medium/1849-splitting-a-string-into-descending-consecutive-values/animation.html) | Trung bình | Try every first piece, then backtrack with the next value forced |
| 1986 | [Minimum Number of Work Sessions to Finish the Tasks](#p1986) · [▶ Hoạt hình](../../medium/1986-minimum-number-of-work-sessions-to-finish-the-tasks/animation.html) | Trung bình | Bitmask DP storing (sessions, time used in the last session) |
| 2035 | [Partition Array Into Two Arrays to Minimize Sum Difference](#p2035) · [▶ Hoạt hình](../../hard/2035-partition-array-into-two-arrays-to-minimize-sum-difference/animation.html) | Khó | Meet in the middle grouped by subset size, binary search |
| 2056 | [Number of Valid Move Combinations On Chessboard](#p2056) · [▶ Hoạt hình](../../hard/2056-number-of-valid-move-combinations-on-chessboard/animation.html) | Khó | Backtracking over each piece's moves with a per-second collision check |
| 2065 | [Maximum Path Quality of a Graph](#p2065) · [▶ Hoạt hình](../../hard/2065-maximum-path-quality-of-a-graph/animation.html) | Khó | Backtracking DFS bounded by the time budget, with visit counts |
| 2212 | [Maximum Points in an Archery Competition](#p2212) · [▶ Hoạt hình](../../medium/2212-maximum-points-in-an-archery-competition/animation.html) | Trung bình | Bitmask enumeration of the sections to win |
| 2305 | [Fair Distribution of Cookies](#p2305) · [▶ Hoạt hình](../../medium/2305-fair-distribution-of-cookies/animation.html) | Trung bình | Backtracking with branch-and-bound pruning |
| 2397 | [Maximum Rows Covered by Columns](#p2397) · [▶ Hoạt hình](../../medium/2397-maximum-rows-covered-by-columns/animation.html) | Trung bình | Enumerate column subsets as bitmasks |
| 2698 | [Find the Punishment Number of an Integer](#p2698) · [▶ Hoạt hình](../../medium/2698-find-the-punishment-number-of-an-integer/animation.html) | Trung bình | Backtracking over digit splits of i squared |
| 2767 | [Partition String Into Minimum Beautiful Substrings](#p2767) · [▶ Hoạt hình](../../medium/2767-partition-string-into-minimum-beautiful-substrings/animation.html) | Trung bình | DP over cut positions with a set of powers |
| 2850 | [Minimum Moves to Spread Stones Over Grid](#p2850) · [▶ Hoạt hình](../../medium/2850-minimum-moves-to-spread-stones-over-grid/animation.html) | Trung bình | Backtracking assignment of surplus stones to empty cells |
| 3211 | [Generate Binary Strings Without Adjacent Zeros](#p3211) · [▶ Hoạt hình](../../medium/3211-generate-binary-strings-without-adjacent-zeros/animation.html) | Trung bình | Backtracking that never places two zeros in a row |
| 3483 | [Unique 3-Digit Even Numbers](#p3483) · [▶ Hoạt hình](../../easy/3483-unique-3-digit-even-numbers/animation.html) | Dễ | Enumerate candidates against digit counts |
| 3646 | [Next Special Palindrome Number](#p3646) · [▶ Hoạt hình](../../hard/3646-next-special-palindrome-number/animation.html) | Khó | Precompute all candidates + binary search |
| 3669 | [Balanced K-Factor Decomposition](#p3669) · [▶ Hoạt hình](../../medium/3669-balanced-k-factor-decomposition/animation.html) | Trung bình | Backtracking over divisors |
| 3680 | [Generate Schedule](#p3680) · [▶ Hoạt hình](../../medium/3680-generate-schedule/animation.html) | Trung bình | Construction by circular gap, with the gap-1 pairs reordered |
| 3799 | [Word Squares II](#p3799) · [▶ Hoạt hình](../../medium/3799-word-squares-ii/animation.html) | Trung bình | Enumerate ordered quadruples of distinct words |

---

## <a id="p0017"></a>17. Letter Combinations of a Phone Number

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) · [Lời giải 4 ngôn ngữ](../../medium/0017-letter-combinations-of-a-phone-number/) · **[▶ Xem hoạt hình](../../medium/0017-letter-combinations-of-a-phone-number/animation.html)**

### Bài toán hỏi gì

Trên bàn phím điện thoại cũ, mỗi chữ số từ 2 đến 9 ứng với ba hoặc bốn chữ cái. Cho một chuỗi chữ số như vậy, liệt kê mọi chuỗi chữ cái có thể tạo ra bằng cách chọn một chữ cái cho mỗi chữ số. Chuỗi rỗng cho kết quả rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `letterCombinations(digits: string) → string[]`

```text
digits = "23"
→ ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]

digits = ""
→ []

digits = "2"
→ ["a", "b", "c"]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Phím 2 mang các chữ `a`, `b`, `c`; phím 3 mang `d`, `e`, `f`. Ghép một chữ của phím 2 với một chữ của phím 3 theo đúng thứ tự được `3 × 3 = 9` chuỗi, từ `"ad"` đến `"cf"`.

### Giới hạn

- `0 ≤ digits.length ≤ 4`
- `digits[i]` là một chữ số trong khoảng `['2', '9']`

### Cách nghĩ

- **Ngây thơ:** nếu biết trước có đúng 2 chữ số, ta viết hai vòng `for` lồng nhau. Nhưng số chữ số thay đổi theo input, nên **số vòng lặp lồng nhau không cố định**. Đây là tín hiệu kinh điển: hãy thay các vòng lặp lồng nhau bằng **đệ quy**, mỗi tầng đệ quy đóng vai một vòng lặp.
- Về mặt toán, đáp án là **tích Descartes** của các nhóm chữ cái. Mọi đáp án đều hợp lệ, không có ràng buộc nào để cắt tỉa, nên bài này là "bài tập khởi động" thuần khuôn mẫu quay lui: chọn, khám phá, hoàn tác.
- Cây quyết định có độ sâu bằng số chữ số; mỗi nút ở tầng `i` có 3 hoặc 4 nhánh, ứng với các chữ cái của `digits[i]`. Mỗi lá là một đáp án.

### Kiến thức cần có trước

- Đệ quy cơ bản.
- Bảng băm hoặc mảng để ánh xạ chữ số → chuỗi chữ cái.

### Ý tưởng và sơ đồ

Cây quyết định cho `digits = "23"` (chữ số 2 → `abc`, 3 → `def`):

```mermaid
flowchart TD
    R["path rỗng<br/>i = 0, chữ số 2"] --> A["a"]
    R --> B["b"]
    R --> C["c"]
    A --> AD(["ad"])
    A --> AE(["ae"])
    A --> AF(["af"])
    B --> BD(["bd"])
    B --> BE(["be"])
    B --> BF(["bf"])
    C --> CD(["cd"])
    C --> CE(["ce"])
    C --> CF(["cf"])
```

Mỗi nút chạy cùng một vòng lặp chọn–khám phá–hoàn tác:

```mermaid
flowchart LR
    S["backtrack(i)"] --> Q{"i == len(digits)?"}
    Q -- "Có" --> SAVE(["Lưu path thành chuỗi"])
    Q -- "Không" --> L["Với mỗi chữ cái ch<br/>của digits[i]"]
    L --> CH["Chọn: path.append(ch)"] --> EX["Khám phá: backtrack(i + 1)"] --> UN["Hoàn tác: path.pop()"] --> L
```

### Các bước giải

1. Nếu `digits` rỗng, trả về danh sách rỗng.
2. Chuẩn bị bảng chữ số → chữ cái và bộ đệm `path`.
3. `backtrack(i)`: nếu `i == len(digits)` thì lưu `path`; ngược lại với mỗi chữ cái của `digits[i]`, thêm vào `path`, gọi `backtrack(i + 1)`, rồi bỏ ra.
4. Gọi `backtrack(0)`.

### Độ phức tạp

- **Thời gian:** O(4ⁿ · n): tối đa 4ⁿ chuỗi, mỗi chuỗi dài n khi ghép.
- **Bộ nhớ:** O(n) cho đệ quy và `path`, chưa kể kết quả.

### Sau bài này bạn nên biết

- **Số vòng lặp lồng nhau phụ thuộc input → đệ quy.** Đây là lý do quay lui tồn tại.
- Khuôn mẫu ba bước chọn → khám phá → hoàn tác; dùng một `path` chung rồi hoàn tác thì rẻ hơn tạo chuỗi mới ở mỗi tầng.
- Nhớ trường hợp input rỗng: đề muốn `[]`, không phải `[""]`.
- Có thể giải không đệ quy bằng BFS: bắt đầu từ `[""]`, với mỗi chữ số thì nhân mỗi chuỗi hiện có với các chữ cái của nó.

### Bài nâng cao gợi ý

- [22. Generate Parentheses](#p0022): vẫn chọn một ký tự cho mỗi vị trí, nhưng có ràng buộc hợp lệ để cắt tỉa.
- [784. Letter Case Permutation](#p0784): mỗi chữ cái có hai lựa chọn hoa/thường, cùng khuôn tích Descartes.
- [401. Binary Watch](05-toan-va-bit.md#p0401): liệt kê có ràng buộc trên số bit bật, giải được bằng quay lui hoặc duyệt.
- [39. Combination Sum](#p0039): chuyển từ "mỗi vị trí một nhóm cố định" sang tổ hợp có tổng đích.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Hash Table, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Backtracking, Hash Table, String)
- [756. Pyramid Transition Matrix](#p0756) (Backtracking, Hash Table, String)
- [1079. Letter Tile Possibilities](#p1079) (Backtracking, Hash Table, String)
- [1096. Brace Expansion II](#p1096) (Backtracking, Hash Table, String)

---

## <a id="p0022"></a>22. Generate Parentheses

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Backtracking, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/generate-parentheses/) · [Lời giải 4 ngôn ngữ](../../medium/0022-generate-parentheses/) · **[▶ Xem hoạt hình](../../medium/0022-generate-parentheses/animation.html)**

### Bài toán hỏi gì

Cho số `n`, liệt kê mọi chuỗi gồm `n` dấu mở ngoặc tròn và `n` dấu đóng ngoặc tròn sao cho các cặp ngoặc khớp đúng (cân bằng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `generateParenthesis(n: int) → string[]`

```text
n = 3
→ ["((()))", "(()())", "(())()", "()(())", "()()()"]

n = 1
→ ["()"]

n = 2
→ ["(())", "()()"]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Với 3 cặp ngoặc có đúng 5 cách viết cân bằng: lồng cả ba `((()))`, một cặp bao hai cặp cạnh nhau `(()())`, hai cặp lồng rồi một cặp rời `(())()`, một cặp rời rồi hai cặp lồng `()(())`, và ba cặp rời `()()()`.

### Giới hạn

- `1 ≤ n ≤ 8`

### Cách nghĩ

- **Ngây thơ:** sinh tất cả 2²ⁿ chuỗi gồm `(` và `)`, rồi lọc những chuỗi cân bằng. Với `n = 8` đã là 65 536 chuỗi, hầu hết bị bỏ đi, mỗi lần kiểm tra mất O(n).
- **Câu hỏi đúng:** thay vì "chuỗi này có hợp lệ không?" ở cuối, hãy hỏi ở **mỗi bước**: "thêm ký tự nào thì tiền tố **vẫn có thể** hoàn thành thành chuỗi hợp lệ?" Một tiền tố còn cứu được khi và chỉ khi:
  - số `(` đã dùng không vượt `n`;
  - số `)` không vượt số `(` (mỗi dấu đóng phải có dấu mở chưa khớp ở trước).
- Vậy chỉ cần hai bộ đếm `opened`, `closed`. Thêm `(` khi `opened < n`; thêm `)` khi `closed < opened`. Mọi nhánh đi tới độ dài `2n` đều là đáp án, **không có nhánh chết, không cần lọc, không có trùng lặp**.
- Đây là bài học cốt lõi của quay lui: **cắt tỉa bằng điều kiện hợp lệ của tiền tố** thay vì sinh hết rồi lọc.

### Kiến thức cần có trước

- Khuôn mẫu quay lui chọn → khám phá → hoàn tác ([17. Letter Combinations of a Phone Number](#p0017)).
- Kiểm tra chuỗi ngoặc hợp lệ ([20. Valid Parentheses](07-ngan-xep.md#p0020)): bộ đếm số ngoặc mở chưa khớp không bao giờ âm và kết thúc ở 0.

### Ý tưởng và sơ đồ

Cây quyết định cho `n = 2`. Mỗi nút ghi tiền tố cùng `(opened, closed)`; nhánh bị cấm không được vẽ ra vì ta không bao giờ đi vào:

```mermaid
flowchart TD
    R["'' (0,0)"] -- "(" --> A["( (1,0)"]
    A -- "(" --> B["(( (2,0)"]
    A -- ")" --> C["() (1,1)"]
    B -- ")" --> D["(() (2,1)"]
    D -- ")" --> E(["(()) ✓"])
    C -- "(" --> F["()( (2,1)"]
    F -- ")" --> G(["()() ✓"])
```

Ở gốc, `)` bị cấm vì `closed < opened` sai; ở `((`, `(` bị cấm vì đã dùng đủ `n`. Luật quyết định tại mỗi nút:

```mermaid
flowchart LR
    S["Nút (opened, closed)"] --> Q0{"len(path) == 2n?"}
    Q0 -- "Có" --> SAVE(["Lưu đáp án"])
    Q0 -- "Không" --> Q1{"opened < n?"}
    Q1 -- "Có" --> O["Thử thêm '('"]
    Q1 -- "Không" --> Q2
    O --> Q2{"closed < opened?"}
    Q2 -- "Có" --> C["Thử thêm ')'"]
    Q2 -- "Không" --> X(["Quay về"])
```

### Các bước giải

1. `backtrack(opened, closed)` với bộ đệm `path` dùng chung.
2. Nếu `path` dài `2n`, lưu lại và quay về.
3. Nếu `opened < n`: thêm `(`, gọi `backtrack(opened + 1, closed)`, bỏ ra.
4. Nếu `closed < opened`: thêm `)`, gọi `backtrack(opened, closed + 1)`, bỏ ra.
5. Bắt đầu bằng `backtrack(0, 0)`.

### Độ phức tạp

- **Thời gian:** O(Cₙ · n), với Cₙ là số Catalan thứ n (xấp xỉ 4ⁿ / n^1.5), chính là số đáp án; mỗi đáp án dài 2n.
- **Bộ nhớ:** O(n) cho đệ quy và `path`, chưa kể kết quả.

### Sau bài này bạn nên biết

- **Cắt tỉa theo tiền tố hợp lệ:** nếu luật đảm bảo mọi nhánh đều dẫn tới đáp án, thời gian tỉ lệ thuận với kích thước đáp án, tốt nhất có thể.
- Số chuỗi ngoặc cân bằng là **số Catalan**; dãy này còn đếm số cây nhị phân, số cách tam giác hóa đa giác ([96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096)).
- Trạng thái của chuỗi ngoặc gói gọn trong vài bộ đếm, không cần ngăn xếp khi chỉ có một loại ngoặc.
- Có thể giải bằng quy hoạch động: mọi chuỗi có dạng `(A)B` với A, B là các chuỗi cân bằng nhỏ hơn.

### Bài nâng cao gợi ý

- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032): tìm đoạn ngoặc cân bằng dài nhất, cùng phép đếm mở/đóng nhưng giải bằng ngăn xếp hoặc DP.
- [301. Remove Invalid Parentheses](#p0301): quay lui/BFS để xóa ít ký tự nhất cho chuỗi hợp lệ, cần cắt tỉa cẩn thận hơn nhiều.
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096): cũng ra số Catalan, nhìn từ góc độ quy hoạch động.
- [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921): dùng đúng hai bộ đếm của bài này để đo chuỗi "thiếu" bao nhiêu ngoặc.

### Bài liên quan (cùng tag)

- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Bracket Sequences, Dynamic Programming, String)
- [131. Palindrome Partitioning](#p0131) (Backtracking, Dynamic Programming, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Dynamic Programming, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Bracket Sequences, Dynamic Programming, String)
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Bracket Sequences, Dynamic Programming, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Backtracking, Dynamic Programming, String)

---

## <a id="p0037"></a>37. Sudoku Solver

**Độ khó:** Khó · **Tag:** Array, Hash Table, Backtracking, Matrix, Algorithm X, Dancing Links · [Đề bài trên LeetCode](https://leetcode.com/problems/sudoku-solver/) · [Lời giải 4 ngôn ngữ](../../hard/0037-sudoku-solver/) · **[▶ Xem hoạt hình](../../hard/0037-sudoku-solver/animation.html)**

### Bài toán hỏi gì

Điền vào mọi ô trống của một bàn Sudoku 9 × 9 (sửa trực tiếp trên bàn) sao cho mỗi hàng, mỗi cột và mỗi khối 3 × 3 chứa đủ các chữ số 1 đến 9, mỗi chữ số một lần. Đề đảm bảo có đúng một lời giải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `solveSudoku(board: string[][])`

```text
board = [["5", "3", ".", ".", "7", ".", ".", ".", "."],
         ["6", ".", ".", "1", "9", "5", ".", ".", "."],
         [".", "9", "8", ".", ".", ".", ".", "6", "."],
         ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
         ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
         ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
         [".", "6", ".", ".", ".", ".", "2", "8", "."],
         [".", ".", ".", "4", "1", "9", ".", ".", "5"],
         [".", ".", ".", ".", "8", ".", ".", "7", "9"]]
→ board = [["5", "3", "4", "6", "7", "8", "9", "1", "2"],
           ["6", "7", "2", "1", "9", "5", "3", "4", "8"],
           ["1", "9", "8", "3", "4", "2", "5", "6", "7"],
           ["8", "5", "9", "7", "6", "1", "4", "2", "3"],
           ["4", "2", "6", "8", "5", "3", "7", "9", "1"],
           ["7", "1", "3", "9", "2", "4", "8", "5", "6"],
           ["9", "6", "1", "5", "3", "7", "2", "8", "4"],
           ["2", "8", "7", "4", "1", "9", "6", "3", "5"],
           ["3", "4", "5", "2", "8", "6", "1", "7", "9"]]
```

- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Xét ô chính giữa bàn: hàng của nó đã có 4, 8, 3, 1 và cột của nó đã có 7, 9, 6, 2, 1, 8, nên chỉ còn chữ số 5 điền được, đúng như trong kết quả. Điền hết các ô trống thì mỗi hàng, cột và khối đều có đủ 1 đến 9; chẳng hạn hàng đầu thành `5 3 4 6 7 8 9 1 2`.

### Giới hạn

- `board.length = 9`
- `board[i].length = 9`
- `board[i][j]` là một chữ số hoặc `'.'`
- Dữ liệu đảm bảo bàn đầu vào chỉ có đúng một lời giải

### Cách nghĩ

- **Ngây thơ:** thử mọi chữ số cho mọi ô trống: 9^(số ô trống), với 50 ô trống là con số thiên văn.
- **Quay lui cơ bản:** điền từng ô theo thứ tự đọc, chỉ đặt chữ số **hợp lệ tại thời điểm đó**, và lùi lại khi một ô không còn chữ số nào. Đây đã là lời giải đúng, nhưng có hai chỗ chậm: kiểm tra hợp lệ bằng cách quét hàng, cột, khối (27 ô), và **thứ tự điền ô** ngây thơ khiến ta đoán bừa ở những ô còn nhiều khả năng trong khi một ô khác chỉ còn một khả năng.
- **Cải tiến 1, bitmask cho tính hợp lệ:** mỗi hàng, cột, khối giữ một số 9 bit (bit `d` bật = chữ số `d` đã dùng). Tập chữ số còn được phép ở ô `(r, c)` là một biểu thức: `ALL & ~(rows[r] | cols[c] | boxes[b])`. Đặt hay gỡ một chữ số là một phép OR/XOR trên ba số.
- **Cải tiến 2, ô bị ràng buộc nhiều nhất trước** (heuristic MRV, "minimum remaining values"): luôn chọn ô trống có **ít ứng viên nhất**. Ô một ứng viên thì điền không cần đoán; ô không ứng viên báo bế tắc ngay lập tức, trước khi ta lãng phí công sức ở các ô khác. Đây là nguyên lý chung của bài toán thỏa mãn ràng buộc: *thất bại càng sớm càng tốt*.
- Với hai cải tiến này, ngay cả các đề "khó nhất" cũng chỉ cần vài trăm tới vài nghìn bước.

### Kiến thức cần có trước

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): kiểm tra một bàn Sudoku có hợp lệ không, và công thức chỉ số khối `(r // 3) * 3 + c // 3`.
- Quay lui với hoàn tác ([51. N-Queens](#p0051)).
- Thao tác bit: OR, AND, phần bù, `x & -x`, đếm số bit bật (xem [52. N-Queens II](#p0052)).

### Ý tưởng và sơ đồ

Tính ứng viên của một ô bằng bitmask:

```mermaid
flowchart LR
    R["rows[r]: đã dùng 1, 5, 9"] --> U["Hợp: đã dùng<br/>1, 2, 5, 7, 8, 9"]
    C["cols[c]: đã dùng 2, 5, 8"] --> U
    B["boxes[b]: đã dùng 7, 9"] --> U
    U --> K["Ứng viên = ALL and not hợp<br/>= {3, 4, 6}"]
```

Một bước của `fill(k)`:

```mermaid
flowchart TD
    S["fill(k)"] --> D{"k == số ô trống?"}
    D -- "Có" --> OK(["true: đã điền xong"])
    D -- "Không" --> P["Trong các ô còn trống,<br/>chọn ô ít ứng viên nhất,<br/>đổi chỗ nó về vị trí k"]
    P --> Z{"Ô đó có 0 ứng viên?"}
    Z -- "Có" --> NO(["false: bế tắc, quay lui"])
    Z -- "Không" --> L["Lấy ứng viên thấp nhất: bit = mask and -mask"]
    L --> PUT["Bật bit ở hàng, cột, khối;<br/>ghi chữ số vào ô"]
    PUT --> REC{"fill(k + 1)?"}
    REC -- "true" --> OK
    REC -- "false" --> UNDO["Tắt bit ở hàng, cột, khối"]
    UNDO --> MORE{"Còn ứng viên?"}
    MORE -- "Có" --> L
    MORE -- "Không" --> RESET["Trả ô về '.'"] --> NO
```

So với điền theo thứ tự đọc, MRV làm cây tìm kiếm hẹp lại đáng kể: phần lớn các bước chỉ có một nhánh.

### Các bước giải

1. Duyệt bàn cờ: ghi danh sách ô trống, bật bit cho mọi chữ số có sẵn ở mask hàng, cột, khối tương ứng.
2. `fill(k)` điền các ô trống từ vị trí `k` trở đi, như sơ đồ trên.
3. Gọi `fill(0)`; bàn cờ được giải tại chỗ.

### Độ phức tạp

- **Thời gian:** cấp số mũ trong trường hợp xấu (đây là bài tìm kiếm), nhưng bị chặn vì bàn cờ cố định 9 × 9; với bitmask và MRV, đề thông thường chỉ cần vài trăm đến vài nghìn bước.
- **Bộ nhớ:** O(81) = O(1) cho các mask, danh sách ô trống và độ sâu đệ quy.

### Sau bài này bạn nên biết

- **Thứ tự lựa chọn quan trọng ngang với việc cắt tỉa:** chọn biến có ít giá trị nhất trước (MRV) là heuristic mạnh nhất cho bài toán thỏa mãn ràng buộc.
- **Bitmask cho tập nhỏ cố định** (9 chữ số, n cột) biến kiểm tra O(n) thành O(1).
- Khi chỉ cần **một** lời giải, cho đệ quy trả về `bool` và dừng ngay khi `true`, đừng duyệt tiếp.
- Nhớ khôi phục ô về trống khi mọi ứng viên đều thất bại, để tầng trên thấy đúng trạng thái.
- Phiên bản tổng quát hơn là bài toán phủ chính xác, giải bằng Algorithm X với Dancing Links của Knuth.

### Bài nâng cao gợi ý

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036): bản chỉ kiểm tra tính hợp lệ, nền cho bài này.
- [52. N-Queens II](#p0052): cùng kỹ thuật bitmask + quay lui trên bàn cờ.
- [51. N-Queens](#p0051): quay lui thỏa mãn ràng buộc có thứ tự hàng cố định, để so sánh với cách chọn ô động.
- [980. Unique Paths III](#p0980): quay lui trên lưới với điều kiện phủ mọi ô, luyện thêm cắt tỉa.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table, Matrix)
- [51. N-Queens](#p0051) (Algorithm X, Array, Backtracking)
- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073) (Array, Hash Table, Matrix)
- [79. Word Search](#p0079) (Array, Backtracking, Matrix)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, Hash Table)
- [212. Word Search II](16-cay-tien-to-trie.md#p0212) (Array, Backtracking, Matrix)

---

## <a id="p0039"></a>39. Combination Sum

**Độ khó:** Trung bình · **Tag:** Array, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/combination-sum/) · [Lời giải 4 ngôn ngữ](../../medium/0039-combination-sum/) · **[▶ Xem hoạt hình](../../medium/0039-combination-sum/animation.html)**

### Bài toán hỏi gì

Cho một tập số nguyên dương đôi một khác nhau và một tổng đích. Liệt kê mọi tổ hợp (mỗi số được chọn bao nhiêu lần cũng được) có tổng đúng bằng đích; mỗi tổ hợp chỉ xuất hiện một lần, thứ tự tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `combinationSum(candidates: int[], target: int) → int[][]`

```text
candidates = [2, 3, 6, 7], target = 7
→ [[2, 2, 3], [7]]

candidates = [2, 3, 5], target = 8
→ [[2, 2, 2, 2], [2, 3, 3], [3, 5]]

candidates = [2], target = 1
→ []
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Có hai cách tạo tổng 7: `2 + 2 + 3` (số 2 được dùng hai lần) và dùng riêng số 7. Số 6 không tham gia được vì còn thiếu 1, mà không ứng viên nào nhỏ hơn 2.

### Giới hạn

- `1 ≤ candidates.length ≤ 30`
- `2 ≤ candidates[i] ≤ 40`
- Các phần tử của `candidates` đôi một khác nhau
- `1 ≤ target ≤ 40`

### Cách nghĩ

- **Ngây thơ:** ở mỗi bước thử thêm *bất kỳ* số nào, dừng khi tổng ≥ đích. Cách này sinh `[2, 3]` và `[3, 2]` như hai đáp án khác nhau; phải lọc trùng ở cuối, và cây tìm kiếm phình to vô ích.
- **Dạng chuẩn để tránh trùng:** như [77. Combinations](#p0077), viết tổ hợp theo thứ tự chỉ số không giảm. Sau khi chọn `candidates[i]`, lần chọn kế tiếp chỉ được lấy từ chỉ số `i` trở đi.
- **Điểm khác với tổ hợp thường:** được dùng lại một số nhiều lần, nên lời gọi đệ quy tiếp tục từ **chính `i`**, không phải `i + 1`. Một ký tự trong code quyết định ngữ nghĩa "có lặp" hay "không lặp".
- **Cắt tỉa nhờ sắp xếp:** nếu mảng tăng dần và `candidates[i]` đã lớn hơn phần còn thiếu, mọi số sau nó cũng vậy; `break` ngay thay vì `continue`. Trạng thái của nút chỉ cần `(start, remaining)`.

### Kiến thức cần có trước

- Tổ hợp với chỉ số `start` ([77. Combinations](#p0077)).
- Sắp xếp và lý do sắp xếp giúp cắt tỉa.

### Ý tưởng và sơ đồ

Cây cho `candidates = [2, 3, 6, 7]`, `target = 7`. Nhãn nút là `path` và phần còn thiếu:

```mermaid
flowchart TD
    R["[ ] còn 7"] --> A["[2] còn 5"]
    R --> B["[3] còn 4"]
    R --> C["[6] còn 1"]
    R --> D(["[7] còn 0 ✓"])
    A --> A2["[2,2] còn 3"]
    A --> A3["[2,3] còn 2"]
    A2 --> A22["[2,2,2] còn 1"]
    A2 --> A23(["[2,2,3] còn 0 ✓"])
    A22 -.-> X1["2 > 1: break"]
    A3 -.-> X2["chỉ được chọn từ 3: 3 > 2, break"]
    B --> B3["[3,3] còn 1"]
    B3 -.-> X3["3 > 1: break"]
    C -.-> X4["6 > 1: break"]
```

Nhánh `[3]` không quay lại chọn 2, nên `[3, 2, 2]` không bao giờ được sinh ra lần nữa. Quyết định ở mỗi nút:

```mermaid
flowchart LR
    S["backtrack(start, remaining)"] --> Q{"remaining == 0?"}
    Q -- "Có" --> SAVE(["Lưu bản sao path"])
    Q -- "Không" --> L["Với i từ start"]
    L --> P{"candidates[i] > remaining?"}
    P -- "Có" --> BR(["break: các số sau còn lớn hơn"])
    P -- "Không" --> GO["Thêm, backtrack(i, remaining - c),<br/>bỏ ra"] --> L
```

### Các bước giải

1. Sắp xếp `candidates`.
2. `backtrack(start, remaining)`: nếu `remaining == 0` thì lưu bản sao `path`.
3. Với `i` từ `start`: nếu `candidates[i] > remaining` thì dừng vòng lặp; ngược lại thêm, gọi `backtrack(i, remaining − candidates[i])`, bỏ ra.
4. Gọi `backtrack(0, target)`.

### Độ phức tạp

- **Thời gian:** cấp số mũ trong trường hợp xấu; cây sâu tối đa `target / min(candidates)`, mỗi đáp án tốn O(độ dài) để sao chép. Cắt tỉa trên mảng đã sắp xếp loại phần lớn nhánh chết.
- **Bộ nhớ:** O(target / min(candidates)) cho đệ quy và `path`, chưa kể kết quả.

### Sau bài này bạn nên biết

- **`i` hay `i + 1`** trong lời gọi đệ quy = "được dùng lại" hay "mỗi phần tử một lần".
- Sắp xếp biến `continue` thành `break`: cắt cả dải nhánh thay vì từng nhánh.
- Nếu đề chỉ hỏi **số lượng** tổ hợp thì không cần liệt kê: đó là bài quy hoạch động kiểu "đổi tiền".
- Truyền `remaining` (giảm dần) thay vì `sum` (tăng dần) cho điều kiện dừng gọn hơn.

### Bài nâng cao gợi ý

- [40. Combination Sum II](#p0040): mỗi phần tử dùng một lần và input có giá trị trùng.
- [216. Combination Sum III](#p0216): thêm ràng buộc đúng `k` số.
- [518. Coin Change II](10-quy-hoach-dong.md#p0518): chỉ đếm số tổ hợp, giải bằng quy hoạch động thay vì liệt kê.
- [377. Combination Sum IV](10-quy-hoach-dong.md#p0377): đếm số **dãy có thứ tự**, cho thấy khác biệt giữa tổ hợp và hoán vị trong DP.

### Bài liên quan (cùng tag)

- [37. Sudoku Solver](#p0037) (Array, Backtracking)
- [40. Combination Sum II](#p0040) (Array, Backtracking)
- [46. Permutations](#p0046) (Array, Backtracking)
- [47. Permutations II](#p0047) (Array, Backtracking)
- [51. N-Queens](#p0051) (Array, Backtracking)
- [78. Subsets](#p0078) (Array, Backtracking)

---

## <a id="p0040"></a>40. Combination Sum II

**Độ khó:** Trung bình · **Tag:** Array, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/combination-sum-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0040-combination-sum-ii/) · **[▶ Xem hoạt hình](../../medium/0040-combination-sum-ii/animation.html)**

### Bài toán hỏi gì

Cho một danh sách số nguyên dương có thể có giá trị lặp lại và một tổng đích. Liệt kê mọi tổ hợp phân biệt có tổng bằng đích, trong đó mỗi phần tử của danh sách chỉ được dùng tối đa một lần, và không tổ hợp nào được lặp lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `combinationSum2(candidates: int[], target: int) → int[][]`

```text
candidates = [10, 1, 2, 7, 6, 1, 5], target = 8
→ [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]

candidates = [2, 5, 2, 1, 2], target = 5
→ [[1, 2, 2], [5]]

candidates = [1], target = 2
→ []
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Bốn tổ hợp có tổng 8 là `1 + 1 + 6`, `1 + 2 + 5`, `1 + 7` và `2 + 6`. Tổ hợp đầu dùng được hai số 1 vì danh sách có số 1 ở hai vị trí. Còn `1 + 7` dù ghép được với số 1 nào cũng chỉ ghi một lần.

### Giới hạn

- `1 ≤ candidates.length ≤ 100`
- `1 ≤ candidates[i] ≤ 50`
- `1 ≤ target ≤ 30`

### Cách nghĩ

- Bắt đầu từ [39. Combination Sum](#p0039) và hỏi: hai thay đổi của đề ảnh hưởng gì?
- **Thay đổi 1, mỗi phần tử một lần:** sau khi chọn chỉ số `i`, đệ quy tiếp từ `i + 1` thay vì `i`. Chỉ một ký tự.
- **Thay đổi 2, input có trùng:** với `[1, 1, 2, 5, 6, 7, 10]`, đích 8, chọn "số 1 thứ nhất" rồi 7 hay "số 1 thứ hai" rồi 7 đều cho `[1, 7]`. Đây đúng là tình huống của [90. Subsets II](#p0090): cùng một giá trị bị thử hai lần **ở cùng một vị trí** trong tổ hợp.
- **Cách sửa:** sắp xếp; trong một vòng lặp, bỏ qua `candidates[i]` nếu `i > start` và nó bằng phần tử ngay trước. Lưu ý `i > start`, không phải `i > 0`: lấy số 1 thứ hai **ngay sau** số 1 thứ nhất (tầng sâu hơn) là hợp lệ và tạo ra `[1, 1, 6]`.
- Cắt tỉa `break` khi phần tử lớn hơn phần còn thiếu, như bài 39.
- Có thể dùng `set` để lọc trùng ở cuối, nhưng khi input có nhiều số lặp, số nhánh trùng tăng theo cấp số mũ: khử trùng lúc sinh mới là lời giải đúng.

### Kiến thức cần có trước

- [39. Combination Sum](#p0039): khung quay lui với `start`, `remaining` và cắt tỉa.
- [90. Subsets II](#p0090): mẫu khử trùng "bỏ qua giá trị trùng ở cùng tầng".

### Ý tưởng và sơ đồ

Ví dụ nhỏ `candidates = [1, 1, 2]` (gọi hai số 1 là `1a`, `1b`), `target = 3`:

```mermaid
flowchart TD
    R["[ ] còn 3<br/>start = 0"] --> A["[1a] còn 2"]
    R -.-> RX["1b cùng tầng với 1a:<br/>bỏ qua"]
    R --> C["[2] còn 1"]
    A --> A1["[1a,1b] còn 1<br/>(i == start: được phép)"]
    A --> A2(["[1a,2] còn 0 ✓"])
    A1 -.-> X1["2 > 1: break"]
    C -.-> X2["hết phần tử"]
```

Nếu không có luật bỏ qua, nhánh `[1b]` sẽ sinh lại `[1b, 2]`, trùng với `[1a, 2]`. Hai luật lọc trong vòng lặp:

```mermaid
flowchart LR
    S["Xét chỉ số i ≥ start"] --> P{"candidates[i] > remaining?"}
    P -- "Có" --> BR(["break"])
    P -- "Không" --> Q{"i > start và<br/>bằng phần tử trước?"}
    Q -- "Có" --> SK["continue"]
    Q -- "Không" --> GO["Thêm, backtrack(i + 1, ...),<br/>bỏ ra"]
```

### Các bước giải

1. Sắp xếp `candidates`.
2. `backtrack(start, remaining)`: nếu `remaining == 0` thì lưu bản sao `path`.
3. Với `i` từ `start`: nếu `candidates[i] > remaining` thì `break`; nếu `i > start` và `candidates[i] == candidates[i − 1]` thì `continue`; ngược lại thêm, gọi `backtrack(i + 1, remaining − candidates[i])`, bỏ ra.
4. Gọi `backtrack(0, target)`.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n) trong trường hợp xấu (mỗi phần tử lấy hoặc bỏ, mỗi đáp án sao chép O(n)); sắp xếp và cắt tỉa khiến thực tế nhanh hơn nhiều.
- **Bộ nhớ:** O(n) cho đệ quy và `path`, chưa kể kết quả.

### Sau bài này bạn nên biết

- Một bài "mới" thường là bài cũ cộng vài thay đổi; xác định từng thay đổi tác động vào **dòng code nào**.
- Thứ tự hai điều kiện trong vòng lặp: `break` (cắt cả dải) trước, `continue` (bỏ một phần tử) sau.
- Mẫu `i > start && a[i] == a[i-1]` là chung cho mọi bài tổ hợp/tập con có trùng.

### Bài nâng cao gợi ý

- [90. Subsets II](#p0090): cùng mẫu khử trùng nhưng không có tổng đích, mọi nút đều là đáp án.
- [47. Permutations II](#p0047): khử trùng cho hoán vị.
- [216. Combination Sum III](#p0216): tổ hợp không lặp trên 1..9 với số phần tử cố định.
- [698. Partition to K Equal Sum Subsets](#p0698): chia mảng thành k nhóm có tổng bằng nhau, quay lui với cắt tỉa mạnh hơn.

### Bài liên quan (cùng tag)

- [37. Sudoku Solver](#p0037) (Array, Backtracking)
- [39. Combination Sum](#p0039) (Array, Backtracking)
- [46. Permutations](#p0046) (Array, Backtracking)
- [47. Permutations II](#p0047) (Array, Backtracking)
- [51. N-Queens](#p0051) (Array, Backtracking)
- [78. Subsets](#p0078) (Array, Backtracking)

---

## <a id="p0046"></a>46. Permutations

**Độ khó:** Trung bình · **Tag:** Array, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/permutations/) · [Lời giải 4 ngôn ngữ](../../medium/0046-permutations/) · **[▶ Xem hoạt hình](../../medium/0046-permutations/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên đôi một khác nhau, trả về mọi cách sắp xếp thứ tự (hoán vị) các phần tử của nó, theo thứ tự tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `permute(nums: int[]) → int[][]`

```text
nums = [1, 2, 3]
→ [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]

nums = [0, 1]
→ [[0, 1], [1, 0]]

nums = [1]
→ [[1]]
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Vị trí đầu có 3 cách chọn, vị trí thứ hai còn 2 cách, vị trí cuối còn 1 cách, nên có `3 × 2 × 1 = 6` hoán vị. Mỗi số 1, 2, 3 đứng đầu ở đúng hai hoán vị.

### Giới hạn

- `1 ≤ nums.length ≤ 6`
- `-10 ≤ nums[i] ≤ 10`
- Các số nguyên trong `nums` đôi một khác nhau

### Cách nghĩ

- Có n! hoán vị, nên không có lời giải nào nhanh hơn O(n · n!): câu hỏi là làm sao sinh **đủ và không trùng** một cách gọn gàng.
- **Khác tổ hợp ở đâu?** Ở tổ hợp ([77. Combinations](#p0077)), `[1, 2]` và `[2, 1]` là một nên ta ép thứ tự tăng bằng `start`. Ở hoán vị, chúng là hai đáp án khác nhau, nên tại **mỗi vị trí ta được chọn bất kỳ phần tử nào chưa dùng**, kể cả phần tử đứng trước trong mảng. `start` không còn dùng được.
- Thứ cần nhớ giờ là "phần tử nào đã nằm trong `path`". Tìm trong `path` mất O(n); một mảng boolean `used` trả lời trong O(1). Khi quay lui, ta hoàn tác cả `path` lẫn `used`.
- Cách thứ hai không cần `used`: **hoán đổi tại chỗ**. Ở vị trí `k`, đổi `nums[k]` với từng `nums[i]` (`i ≥ k`), đệ quy cho `k + 1`, rồi đổi lại. Phần đầu `nums[0..k-1]` là đoạn đã chọn, phần sau là các phần tử còn lại. Hai cách duyệt cùng một cây.

### Kiến thức cần có trước

- Khuôn mẫu quay lui chọn → khám phá → hoàn tác ([17. Letter Combinations of a Phone Number](#p0017)).
- n! và vì sao số hoán vị tăng rất nhanh (10! ≈ 3,6 triệu).

### Ý tưởng và sơ đồ

Cây cho `nums = [1, 2, 3]`: tầng 1 có 3 lựa chọn, tầng 2 có 2, tầng 3 có 1, tổng 3! = 6 lá:

```mermaid
flowchart TD
    R["[ ]"] --> A["[1]"]
    R --> B["[2]"]
    R --> C["[3]"]
    A --> A2["[1,2]"] --> A23(["[1,2,3]"])
    A --> A3["[1,3]"] --> A32(["[1,3,2]"])
    B --> B1["[2,1]"] --> B13(["[2,1,3]"])
    B --> B3["[2,3]"] --> B31(["[2,3,1]"])
    C --> C1["[3,1]"] --> C12(["[3,1,2]"])
    C --> C2["[3,2]"] --> C21(["[3,2,1]"])
```

Vòng đời của cờ `used` trong một lần thử:

```mermaid
sequenceDiagram
    participant L as Vòng lặp ở tầng k
    participant S as path và used
    participant D as Tầng k + 1
    L->>S: used[i] = true, path.append(nums[i])
    L->>D: backtrack()
    D-->>L: đã thử hết các nhánh con
    L->>S: path.pop(), used[i] = false
    Note over L,S: Trạng thái trở lại như trước,<br/>sẵn sàng thử i tiếp theo
```

### Các bước giải

1. Chuẩn bị `path` rỗng và `used` gồm `n` giá trị `false`.
2. `backtrack()`: nếu `path` đủ `n` phần tử, lưu bản sao.
3. Ngược lại, với mỗi `i` chưa `used`: đánh dấu, thêm `nums[i]`, gọi `backtrack()`, bỏ ra và bỏ đánh dấu.
4. Gọi `backtrack()` một lần.

### Độ phức tạp

- **Thời gian:** O(n · n!): n! hoán vị, mỗi cái sao chép O(n); công việc ở các nút trong chỉ thêm một hằng số.
- **Bộ nhớ:** O(n) cho đệ quy, `path` và `used`, cộng O(n · n!) cho kết quả.

### Sau bài này bạn nên biết

- **Tổ hợp dùng `start`, hoán vị dùng `used`.** Hỏi "thứ tự có quan trọng không?" để chọn.
- Hoàn tác phải đối xứng với thao tác chọn: thứ gì đã đổi trước lời gọi thì phải khôi phục sau lời gọi.
- Cách hoán đổi tại chỗ tiết kiệm bộ nhớ nhưng thứ tự đầu ra không theo từ điển.
- Hoán vị theo thứ tự từ điển có thể sinh từng cái một bằng thuật toán "hoán vị kế tiếp" ([31. Next Permutation](02-hai-con-tro.md#p0031)), không cần đệ quy.

### Bài nâng cao gợi ý

- [47. Permutations II](#p0047): hoán vị khi mảng có giá trị trùng.
- [31. Next Permutation](02-hai-con-tro.md#p0031): sinh hoán vị kế tiếp theo thứ tự từ điển, O(n) mỗi bước.
- [60. Permutation Sequence](05-toan-va-bit.md#p0060): tìm thẳng hoán vị thứ k mà không liệt kê, dùng hệ đếm giai thừa.
- [784. Letter Case Permutation](#p0784): một bài "hoán vị" mà thực chất là tích Descartes, để luyện phân biệt.

### Bài liên quan (cùng tag)

- [37. Sudoku Solver](#p0037) (Array, Backtracking)
- [39. Combination Sum](#p0039) (Array, Backtracking)
- [40. Combination Sum II](#p0040) (Array, Backtracking)
- [47. Permutations II](#p0047) (Array, Backtracking)
- [51. N-Queens](#p0051) (Array, Backtracking)
- [78. Subsets](#p0078) (Array, Backtracking)

---

## <a id="p0047"></a>47. Permutations II

**Độ khó:** Trung bình · **Tag:** Array, Backtracking, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/permutations-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0047-permutations-ii/) · **[▶ Xem hoạt hình](../../medium/0047-permutations-ii/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên có thể chứa giá trị lặp lại, trả về mọi hoán vị **phân biệt** của nó, mỗi hoán vị đúng một lần, theo thứ tự tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `permuteUnique(nums: int[]) → int[][]`

```text
nums = [1, 1, 2]
→ [[1, 1, 2], [1, 2, 1], [2, 1, 1]]

nums = [1, 2, 3]
→ [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]

nums = [1]
→ [[1]]
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Hai số 1 giống hệt nhau nên đổi chỗ chúng không tạo ra hoán vị mới. Chỉ còn việc số 2 đứng ở vị trí nào: cuối, giữa hay đầu, cho ba kết quả `[1, 1, 2]`, `[1, 2, 1]` và `[2, 1, 1]`.

### Giới hạn

- `1 ≤ nums.length ≤ 8`
- `-10 ≤ nums[i] ≤ 10`

### Cách nghĩ

- **Ngây thơ:** chạy lời giải [46. Permutations](#p0046) rồi cho kết quả vào một tập băm để loại trùng. Với `[1, 1, 1, 1, 1, 1, 2]` có 7! = 5040 dãy được sinh ra nhưng chỉ có 7 hoán vị phân biệt: gần như toàn bộ công sức bị vứt đi.
- **Vì sao trùng?** Hai số 1 hoán đổi vị trí cho nhau tạo ra cùng một dãy. Nếu đặt tên `1a`, `1b`, thì `[1a, 1b, 2]` và `[1b, 1a, 2]` là hai đường đi khác nhau trong cây nhưng cho cùng đáp án.
- **Ý tưởng then chốt:** quy định một **thứ tự bắt buộc giữa các bản sao bằng nhau**: `1a` luôn được đặt trước `1b`. Khi đó mỗi hoán vị phân biệt ứng với đúng một đường đi. Sau khi sắp xếp, luật này viết thành: chỉ được dùng `nums[i]` nếu bản ngay trước nó (`nums[i-1]` cùng giá trị) **đã được dùng**.
- Tương đương với nói: ở một tầng, nếu `nums[i-1]` cùng giá trị và **chưa dùng**, thì `nums[i-1]` vừa được thử ở tầng này rồi bị hoàn tác. Thử `nums[i]` bây giờ chỉ lặp lại đúng nhánh đó. Đây chính là luật "bỏ qua giá trị trùng ở cùng tầng" của [90. Subsets II](#p0090), phát biểu lại cho trường hợp dùng `used` thay vì `start`.

### Kiến thức cần có trước

- [46. Permutations](#p0046): hoán vị với mảng `used`.
- [90. Subsets II](#p0090) hoặc [40. Combination Sum II](#p0040): mẫu khử trùng sau khi sắp xếp.

### Ý tưởng và sơ đồ

Cây cho `nums = [1a, 1b, 2]` (đã sắp xếp). Nhánh đứt nét bị cắt bởi luật "`1b` chỉ được dùng khi `1a` đã dùng":

```mermaid
flowchart TD
    R["[ ]"] --> A["[1a]"]
    R -.-> BX["[1b]: 1a chưa dùng,<br/>bỏ qua"]
    R --> C["[2]"]
    A --> A1["[1a,1b]"] --> A12(["[1,1,2]"])
    A --> A2["[1a,2]"] --> A21(["[1,2,1]"])
    C --> C1["[2,1a]"] --> C11(["[2,1,1]"])
    C -.-> CX["[2,1b]: 1a chưa dùng,<br/>bỏ qua"]
```

Đúng 3 hoán vị, không sinh ra bản trùng nào. Điều kiện bỏ qua trong vòng lặp:

```mermaid
flowchart LR
    S["Xét chỉ số i"] --> U{"used[i]?"}
    U -- "Có" --> SK1["Bỏ qua"]
    U -- "Không" --> Q{"i > 0, nums[i] == nums[i-1]<br/>và used[i-1] là false?"}
    Q -- "Có" --> SK2["Bỏ qua: sẽ lặp lại<br/>nhánh của nums[i-1]"]
    Q -- "Không" --> GO["Đặt nums[i], đệ quy, hoàn tác"]
```

### Các bước giải

1. Sắp xếp `nums` để các giá trị bằng nhau nằm cạnh nhau.
2. `backtrack()`: nếu `path` đủ `n`, lưu bản sao.
3. Với mỗi `i`: bỏ qua nếu `used[i]`; bỏ qua nếu `i > 0`, `nums[i] == nums[i − 1]` và `used[i − 1]` là `false`; ngược lại đánh dấu, thêm, đệ quy, hoàn tác.
4. Gọi `backtrack()`.

### Độ phức tạp

- **Thời gian:** O(n · n!) trong trường hợp xấu (mọi giá trị khác nhau); khi có trùng, chỉ các hoán vị phân biệt được tạo ra.
- **Bộ nhớ:** O(n) cho đệ quy, `path` và `used`, chưa kể kết quả.

### Sau bài này bạn nên biết

- **Khử trùng bằng cách áp thứ tự lên các bản sao bằng nhau** là kỹ thuật tổng quát: chọn một "đại diện chuẩn" cho mỗi lớp tương đương.
- Có một biến thể dùng `used[i-1]` là `true` thay vì `false`: nó cũng đúng (ép thứ tự ngược lại) nhưng cắt tỉa muộn hơn nhiều. Dùng `!used[i-1]`.
- Một cách khác không cần sắp xếp: ở mỗi tầng giữ một tập băm các giá trị đã thử, hoặc đệ quy trên bảng đếm tần suất (giá trị → số lần còn lại).
- Số hoán vị phân biệt = n! chia cho tích giai thừa số lần lặp của từng giá trị.

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): thuật toán hoán vị kế tiếp tự nhiên bỏ qua trùng lặp, cho một cách khác liệt kê hoán vị phân biệt.
- [1079. Letter Tile Possibilities](#p1079): đếm mọi dãy khác rỗng tạo từ các ô chữ có trùng, dùng bảng đếm tần suất.
- [491. Non-decreasing Subsequences](#p0491): khử trùng ở từng tầng khi không được sắp xếp input.

### Bài liên quan (cùng tag)

- [2597. The Number of Beautiful Subsets](10-quy-hoach-dong.md#p2597) (Array, Backtracking, Sorting)
- [2708. Maximum Strength of a Group](11-tham-lam.md#p2708) (Array, Backtracking, Sorting)
- [3799. Word Squares II](#p3799) (Array, Backtracking, Sorting)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)

---

## <a id="p0051"></a>51. N-Queens

**Độ khó:** Khó · **Tag:** Array, Backtracking, Algorithm X · [Đề bài trên LeetCode](https://leetcode.com/problems/n-queens/) · [Lời giải 4 ngôn ngữ](../../hard/0051-n-queens/) · **[▶ Xem hoạt hình](../../hard/0051-n-queens/animation.html)**

### Bài toán hỏi gì

Đặt `n` quân hậu lên bàn cờ `n × n` sao cho không hai quân nào ăn được nhau (cùng hàng, cùng cột hoặc cùng đường chéo). Trả về mọi cách đặt, mỗi cách được vẽ bằng `n` chuỗi, `Q` là quân hậu và `.` là ô trống.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `solveNQueens(n: int) → string[][]`

```text
n = 4
→ [[".Q..", "...Q", "Q...", "..Q."],
   ["..Q.", "Q...", "...Q", ".Q.."]]

n = 1
→ [["Q"]]

n = 2
→ []
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Ở cách thứ nhất, các quân hậu của bốn hàng nằm ở cột 2, 4, 1, 3; ở cách thứ hai là cột 3, 1, 4, 2 (ảnh gương của cách đầu). Cả hai cách đều không có hai quân nào cùng cột hay cùng đường chéo. Quân ở hàng đầu mà đứng ở góc thì không thể xếp đủ bốn quân.

### Giới hạn

- `1 ≤ n ≤ 9`

### Cách nghĩ

- **Ngây thơ:** chọn `n` ô trong `n²` ô rồi kiểm tra: C(64, 8) ≈ 4,4 tỷ cách với `n = 8`. Không khả thi.
- **Bỏ đi bậc tự do thừa:** mỗi hàng phải có **đúng một** quân hậu (n quân, n hàng, không hai quân cùng hàng). Vậy chỉ cần chọn **một cột cho mỗi hàng**, đi từng hàng một. Không gian giảm còn nⁿ, và ràng buộc hàng được thỏa tự động.
- **Kiểm tra sớm thay vì kiểm tra cuối:** khi đặt quân ở hàng `r`, chỉ cần biết nó có bị các quân ở hàng trên tấn công không. Nếu một hàng không còn cột an toàn nào, cả nhánh chết, quay lui ngay. Cắt tỉa này mạnh tới mức với `n = 8` chỉ có vài nghìn nút được thăm.
- **Kiểm tra trong O(1):** mọi ô trên một đường chéo `\` có cùng `row − col`, mọi ô trên đường chéo `/` có cùng `row + col`. Ba tập hợp (cột, `row − col`, `row + col`) trả lời "ô này có bị tấn công?" mà không cần quét bàn cờ.

### Kiến thức cần có trước

- Khuôn mẫu quay lui chọn → khám phá → hoàn tác ([17. Letter Combinations of a Phone Number](#p0017)), hoán vị với `used` ([46. Permutations](#p0046)): chọn cột cho từng hàng mà không trùng cột chính là sinh hoán vị có thêm ràng buộc.
- Hình học lưới: đặc trưng của đường chéo theo `r − c` và `r + c`.

### Ý tưởng và sơ đồ

Đặc trưng đường chéo trên bàn 4 × 4: ô `(1, 2)` nằm trên chéo `\` có `r − c = −1` và chéo `/` có `r + c = 3`. Mọi ô có cùng một trong hai giá trị đó đều bị quân ở `(1, 2)` tấn công theo đường chéo.

```mermaid
flowchart LR
    Q["Quân hậu ở (1, 2)"] --> C["Cột 2 bị chiếm"]
    Q --> D["Chéo r - c = -1 bị chiếm:<br/>(0,1), (2,3)"]
    Q --> A["Chéo r + c = 3 bị chiếm:<br/>(0,3), (2,1), (3,0)"]
```

Tìm kiếm với `n = 4` (cột được chọn ở mỗi hàng; nhánh bế tắc được quay lui):

```mermaid
flowchart TD
    R["hàng 0"] --> A["cột 0"]
    R --> B["cột 1"]
    A --> A2["hàng 1: cột 2"]
    A --> A3["hàng 1: cột 3"]
    A2 --> A2X["hàng 2: không còn cột<br/>quay lui"]
    A3 --> A31["hàng 2: cột 1"]
    A31 --> A31X["hàng 3: không còn cột<br/>quay lui"]
    B --> B3["hàng 1: cột 3"]
    B3 --> B30["hàng 2: cột 0"]
    B30 --> B302(["hàng 3: cột 2<br/>.Q.. / ...Q / Q... / ..Q."])
    R -.-> CD["cột 2, cột 3: đối xứng,<br/>cột 2 cho lời giải thứ hai"]
```

### Các bước giải

1. Mảng `cols[r]` lưu cột của quân ở hàng `r`; ba tập: cột đã dùng, `row − col` đã dùng, `row + col` đã dùng.
2. `place(row)`: nếu `row == n`, dựng bàn cờ từ `cols` và lưu.
3. Ngược lại, với mỗi cột `c` không nằm trong cả ba tập: ghi `cols[row] = c`, thêm vào ba tập, gọi `place(row + 1)`, rồi xóa khỏi ba tập.
4. Gọi `place(0)`.

### Độ phức tạp

- **Thời gian:** O(n!) trong trường hợp xấu (hàng `r` có tối đa `n − r` cột trống), thực tế ít hơn nhiều nhờ cắt theo đường chéo; mỗi lời giải dựng bàn cờ mất O(n²).
- **Bộ nhớ:** O(n) cho các tập và đệ quy, chưa kể kết quả.

### Sau bài này bạn nên biết

- **Giảm không gian tìm kiếm bằng cấu trúc của đề** (mỗi hàng một quân) trước khi nghĩ tới cắt tỉa.
- **Mã hóa đường chéo bằng `r − c` và `r + c`**: dùng lại trong mọi bài lưới có đường chéo. Nếu dùng mảng thay cho tập, dời `r − c` thêm `n − 1` để chỉ số không âm.
- Kiểm tra ràng buộc **tăng dần** (chỉ so với các quân đã đặt) rẻ hơn nhiều so với kiểm tra cả bàn cờ ở cuối.
- Có thể dùng đối xứng (chỉ thử nửa số cột ở hàng đầu rồi lật gương) để giảm một nửa công việc.

### Bài nâng cao gợi ý

- [52. N-Queens II](#p0052): chỉ đếm số cách, cho phép thu gọn trạng thái thành bitmask.
- [37. Sudoku Solver](#p0037): cũng là bài thỏa mãn ràng buộc trên lưới, nhưng có thêm heuristic chọn ô.
- [1001. Grid Illumination](01-mang-va-bang-bam.md#p1001): dùng đúng mẹo khóa `r − c`, `r + c` để đếm ô bị chiếu sáng theo hàng, cột, chéo.

### Bài liên quan (cùng tag)

- [37. Sudoku Solver](#p0037) (Algorithm X, Array, Backtracking)
- [39. Combination Sum](#p0039) (Array, Backtracking)
- [40. Combination Sum II](#p0040) (Array, Backtracking)
- [46. Permutations](#p0046) (Array, Backtracking)
- [47. Permutations II](#p0047) (Array, Backtracking)
- [52. N-Queens II](#p0052) (Algorithm X, Backtracking)

---

## <a id="p0052"></a>52. N-Queens II

**Độ khó:** Khó · **Tag:** Backtracking, Algorithm X · [Đề bài trên LeetCode](https://leetcode.com/problems/n-queens-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0052-n-queens-ii/) · **[▶ Xem hoạt hình](../../hard/0052-n-queens-ii/animation.html)**

### Bài toán hỏi gì

Đếm số cách đặt `n` quân hậu lên bàn cờ `n × n` sao cho không hai quân nào ăn được nhau. Chỉ cần con số, không cần vẽ bàn cờ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `totalNQueens(n: int) → int`

```text
n = 4
→ 2

n = 1
→ 1

n = 2
→ 0
```

### Giải thích ví dụ

Với bàn 4 × 4, chỉ có hai cách: các quân hậu từ hàng 1 đến hàng 4 đứng ở cột 2, 4, 1, 3, hoặc ở cột 3, 1, 4, 2. Ở ví dụ thứ ba, trên bàn 2 × 2 hai quân đặt ở đâu cũng ăn được nhau nên đáp án là 0.

### Giới hạn

- `1 ≤ n ≤ 9`

### Cách nghĩ

- Cây tìm kiếm giống hệt [51. N-Queens](#p0051): mỗi hàng một quân, đi từng hàng, quay lui khi hàng không còn cột an toàn. Câu hỏi mới: khi **chỉ đếm**, ta có thể làm trạng thái **nhỏ và nhanh hơn** không?
- **Nhìn từ góc của hàng hiện tại:** thứ ta thực sự cần biết không phải "những đường chéo nào đã bị chiếm" mà là "**những cột nào của hàng này** đang bị tấn công". Đó là một tập con của `n` cột, nên một số nguyên `n` bit là đủ.
- Ba nguồn tấn công, ba bitmask:
  - `cols`: cột đã có quân. Không đổi khi xuống hàng.
  - `diag`: các ô bị tấn công theo chéo đi xuống về một phía. Xuống một hàng, mỗi tấn công dịch đi một cột: **dịch trái 1 bit**.
  - `anti`: chéo đi xuống về phía kia: **dịch phải 1 bit**.
- Cột trống của hàng hiện tại là `free = full & ~(cols | diag | anti)`. Lấy từng cột trống bằng `free & -free` (bit thấp nhất), không cần vòng lặp qua mọi cột. Toàn bộ trạng thái là ba số nguyên truyền theo tham số, nên "hoàn tác" là miễn phí: chỉ cần không sửa biến của tầng cha.

### Kiến thức cần có trước

- [51. N-Queens](#p0051): quay lui theo hàng và lý do cắt tỉa theo cột, đường chéo.
- Thao tác bit: `&`, `|`, `~`, dịch bit, mẹo `x & -x` lấy bit thấp nhất (xem chương Toán học và thao tác bit, ví dụ [89. Gray Code](05-toan-va-bit.md#p0089)).

### Ý tưởng và sơ đồ

Một quân ở cột 2 (bit `00100`, `n = 5`) tấn công hàng kế tiếp như thế nào:

```mermaid
flowchart TD
    Q["Hàng r: quân ở bit 00100"] --> C["cols: 00100<br/>cột 2 vẫn bị chiếm"]
    Q --> D["diag dịch trái: 01000<br/>cột 3 bị chéo tấn công"]
    Q --> A["anti dịch phải: 00010<br/>cột 1 bị chéo tấn công"]
    C --> F["Hàng r + 1: bị chặn 01110<br/>free = 11111 and not 01110 = 10001"]
    D --> F
    A --> F
```

Vòng lặp tại mỗi tầng:

```mermaid
flowchart TD
    S["count(cols, diag, anti)"] --> E{"cols == full?"}
    E -- "Có: đã đặt đủ n quân" --> ONE(["return 1"])
    E -- "Không" --> F["free = full and not (cols or diag or anti)"]
    F --> L{"free ≠ 0?"}
    L -- "Không" --> RET(["return total"])
    L -- "Có" --> B["bit = free and -free<br/>free = free xor bit"]
    B --> REC["total += count(cols or bit,<br/>((diag or bit) shl 1) and full,<br/>(anti or bit) shr 1)"]
    REC --> L
```

Phép `and full` sau khi dịch trái loại bỏ các tấn công đã "trượt ra ngoài" mép bàn cờ; dịch phải thì bit tự rơi mất.

### Các bước giải

1. `full = (1 << n) − 1`.
2. `count(cols, diag, anti)`: nếu `cols == full` trả 1.
3. Tính `free`; với mỗi bit trống, cộng dồn `count(cols | bit, ((diag | bit) << 1) & full, (anti | bit) >> 1)`.
4. Trả về `count(0, 0, 0)`.

### Độ phức tạp

- **Thời gian:** O(n!) trong trường hợp xấu, với cắt tỉa rất mạnh; mỗi bước chỉ vài phép toán bit.
- **Bộ nhớ:** O(n) cho đệ quy.

### Sau bài này bạn nên biết

- **Chọn trạng thái theo câu hỏi:** đếm thì không cần lưu lời giải, nên trạng thái co lại thành ba số nguyên.
- **Bitmask như một tập nhỏ:** hợp, giao, phần bù, lấy phần tử nhỏ nhất đều O(1).
- Tư duy "tấn công trượt theo hàng" (dịch bit) thay cho "đường chéo cố định" (`r ± c`) là cùng một thông tin, nhìn từ góc khác.
- Trạng thái truyền theo giá trị thì không cần bước hoàn tác.

### Bài nâng cao gợi ý

- [51. N-Queens](#p0051): bản liệt kê đầy đủ bàn cờ.
- [37. Sudoku Solver](#p0037): dùng bitmask theo hàng, cột, khối để tìm chữ số hợp lệ cho Sudoku.
- [698. Partition to K Equal Sum Subsets](#p0698): quay lui trên bitmask các phần tử đã dùng, có thể ghi nhớ trạng thái.
- [473. Matchsticks to Square](#p0473): cùng họ bài phân hoạch, luyện cắt tỉa và bitmask.

### Bài liên quan (cùng tag)

- [37. Sudoku Solver](#p0037) (Algorithm X, Backtracking)
- [51. N-Queens](#p0051) (Algorithm X, Backtracking)
- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking)
- [22. Generate Parentheses](#p0022) (Backtracking)
- [39. Combination Sum](#p0039) (Backtracking)
- [40. Combination Sum II](#p0040) (Backtracking)

---

## <a id="p0077"></a>77. Combinations

**Độ khó:** Trung bình · **Tag:** Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/combinations/) · [Lời giải 4 ngôn ngữ](../../medium/0077-combinations/) · **[▶ Xem hoạt hình](../../medium/0077-combinations/animation.html)**

### Bài toán hỏi gì

Cho hai số `n` và `k`, liệt kê mọi cách chọn `k` số khác nhau trong `1..n`. Thứ tự bên trong một cách chọn không quan trọng: `[1, 2]` và `[2, 1]` là một.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `combine(n: int, k: int) → int[][]`

```text
n = 4, k = 2
→ [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]

n = 1, k = 1
→ [[1]]

n = 3, k = 3
→ [[1, 2, 3]]
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Từ các số 1 đến 4 có 6 cặp: số 1 ghép với 2, 3, 4; số 2 ghép với 3, 4; số 3 ghép với 4. Cặp `[2, 1]` không ghi thêm vì trùng với `[1, 2]`.

### Giới hạn

- `1 ≤ n ≤ 20`
- `1 ≤ k ≤ n`

### Cách nghĩ

- **Ngây thơ:** sinh mọi dãy `k` số (có thứ tự) rồi loại các dãy trùng tập hợp. Một tổ hợp bị sinh ra `k!` lần, quá lãng phí.
- **Câu hỏi đúng:** làm sao để mỗi tổ hợp **chỉ có đúng một cách được sinh ra**? Chọn một "dạng chuẩn" cho nó: viết các số **theo thứ tự tăng dần**. Khi đó sau khi chọn `i`, số tiếp theo chỉ được lấy từ `i + 1..n`. Tham số `start` của đệ quy chính là cách mã hóa quy tắc này.
- **Cắt tỉa:** nếu `path` còn thiếu `r = k − len(path)` số, thì số tiếp theo không được lớn hơn `n − r + 1`, vì sau nó phải còn đủ `r − 1` số. Các nhánh vượt mốc này chắc chắn chết. Cắt chúng đi khiến **mọi lá ta chạm tới đều là đáp án**.
- Ý tưởng "dạng chuẩn + chỉ số `start`" là chìa khóa chung của mọi bài tổ hợp/tập con ([39. Combination Sum](#p0039), [40. Combination Sum II](#p0040), [78. Subsets](#p0078), [90. Subsets II](#p0090)).

### Kiến thức cần có trước

- Khuôn mẫu quay lui ([17. Letter Combinations of a Phone Number](#p0017)).
- Số tổ hợp C(n, k) = n! / (k!·(n − k)!).

### Ý tưởng và sơ đồ

Cây cho `n = 4`, `k = 2`. Ở tầng đầu, mốc cuối là `4 − 2 + 1 = 3`, nên nhánh bắt đầu bằng 4 bị cắt:

```mermaid
flowchart TD
    R["[ ]<br/>start = 1, tối đa 3"] --> A["[1]"]
    R --> B["[2]"]
    R --> C["[3]"]
    R -.-> X["[4]: bị cắt,<br/>không còn số nào sau 4"]
    A --> A2(["[1,2]"])
    A --> A3(["[1,3]"])
    A --> A4(["[1,4]"])
    B --> B3(["[2,3]"])
    B --> B4(["[2,4]"])
    C --> C4(["[3,4]"])
```

Mốc cắt tỉa được tính lại ở mỗi nút:

```mermaid
flowchart LR
    S["backtrack(start)"] --> Q{"len(path) == k?"}
    Q -- "Có" --> SAVE(["Lưu bản sao path"])
    Q -- "Không" --> L["last = n - (k - len(path)) + 1"]
    L --> F["Với i từ start tới last:<br/>thêm i, backtrack(i + 1), bỏ i"]
```

### Các bước giải

1. `backtrack(start)`: nếu `path` đủ `k` số, lưu bản sao và quay về.
2. Tính `last = n − (k − len(path)) + 1`.
3. Với `i` từ `start` tới `last`: thêm `i`, gọi `backtrack(i + 1)`, bỏ `i`.
4. Gọi `backtrack(1)`.

### Độ phức tạp

- **Thời gian:** O(k · C(n, k)): có C(n, k) đáp án, mỗi lần sao chép O(k); nhờ cắt tỉa, số nút trong cũng bị chặn bởi cùng bậc đó.
- **Bộ nhớ:** O(k) cho đệ quy và `path`, chưa kể kết quả.

### Sau bài này bạn nên biết

- **Tránh trùng bằng dạng chuẩn:** chỉ sinh các tổ hợp có thứ tự tăng; tham số `start` là công cụ để làm vậy.
- **Cắt tỉa theo "còn đủ chỗ không":** đếm số phần tử còn lại trước khi đi sâu.
- Lưu **bản sao** của `path`, không lưu chính `path`, nếu không mọi đáp án sẽ cùng trỏ tới một danh sách rỗng ở cuối.
- Phân biệt tổ hợp (C(n, k)) và hoán vị (n!/(n − k)!): khác nhau ở chỗ có dùng `start` hay `used`.

### Bài nâng cao gợi ý

- [78. Subsets](#p0078): liệt kê mọi tập con, tức tổ hợp với mọi `k` cùng lúc.
- [216. Combination Sum III](#p0216): chọn `k` số trong 1..9 có tổng đích, thêm một điều kiện cắt tỉa theo tổng.
- [39. Combination Sum](#p0039): tổ hợp có tổng đích và được dùng lại phần tử.
- [1286. Iterator for Combination](15-thiet-ke-cau-truc-du-lieu.md#p1286): sinh tổ hợp theo thứ tự từ điển, từng cái một, thay vì liệt kê hết.

### Bài liên quan (cùng tag)

- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking)
- [22. Generate Parentheses](#p0022) (Backtracking)
- [37. Sudoku Solver](#p0037) (Backtracking)
- [39. Combination Sum](#p0039) (Backtracking)
- [40. Combination Sum II](#p0040) (Backtracking)
- [46. Permutations](#p0046) (Backtracking)

---

## <a id="p0078"></a>78. Subsets

**Độ khó:** Trung bình · **Tag:** Array, Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/subsets/) · [Lời giải 4 ngôn ngữ](../../medium/0078-subsets/) · **[▶ Xem hoạt hình](../../medium/0078-subsets/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên đôi một khác nhau, trả về mọi tập con của nó (tập lũy thừa), kể cả tập rỗng và toàn bộ mảng. Thứ tự liệt kê tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subsets(nums: int[]) → int[][]`

```text
nums = [1, 2, 3]
→ [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]

nums = [0]
→ [[], [0]]

nums = [-1, 1]
→ [[], [-1], [1], [-1, 1]]
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Xếp theo kích thước, mảng ba phần tử có 1 tập rỗng, 3 tập một phần tử, 3 tập hai phần tử `[1, 2]`, `[1, 3]`, `[2, 3]` và 1 tập đủ ba phần tử, tổng cộng 8 tập con.

### Giới hạn

- `1 ≤ nums.length ≤ 10`
- `-10 ≤ nums[i] ≤ 10`
- Các số trong `nums` đôi một khác nhau

### Cách nghĩ

- Mỗi phần tử có đúng hai trạng thái: **có mặt hoặc vắng mặt** trong tập con. `n` phần tử cho 2ⁿ tập con. Không có lời giải nào nhanh hơn O(2ⁿ), vì riêng việc in đáp án đã tốn chừng đó. Câu hỏi thật sự là: cách nào **gọn và không sót, không trùng**?
- Có ba góc nhìn, cùng một độ phức tạp:
  1. **Quay lui có/không:** cây nhị phân độ sâu `n`, mỗi tầng quyết định lấy hay bỏ một phần tử; mỗi lá là một tập con.
  2. **Bitmask:** số `mask` từ `0` tới `2ⁿ − 1`, bit `j` bật nghĩa là lấy `nums[j]`.
  3. **Nhân đôi lặp (lời giải của kho):** giả sử đã có mọi tập con của `i` phần tử đầu. Tập con của `i + 1` phần tử đầu gồm chính chúng (không có `nums[i]`) và bản sao của từng cái có thêm `nums[i]`. Danh sách nhân đôi sau mỗi phần tử.
- Cách 3 là **quy nạp** biến thành code: không đệ quy, không `path`, không hoàn tác, rất khó viết sai. Nó cũng là góc nhìn quy hoạch động: lời giải cho `i + 1` được xây từ lời giải cho `i`.

### Kiến thức cần có trước

- Tập lũy thừa và vì sao có 2ⁿ phần tử.
- Biểu diễn nhị phân của số nguyên (cho cách bitmask).
- Quay lui với chỉ số `start` ([77. Combinations](#p0077)).

### Ý tưởng và sơ đồ

Nhân đôi với `nums = [1, 2, 3]`:

```mermaid
flowchart LR
    S["[ [ ] ]"] -- "thêm 1" --> A["[ ], [1]"]
    A -- "thêm 2" --> B["[ ], [1],<br/>[2], [1,2]"]
    B -- "thêm 3" --> C["[ ], [1], [2], [1,2],<br/>[3], [1,3], [2,3], [1,2,3]"]
```

Cùng tập kết quả nhìn bằng cây có/không, mỗi tầng một phần tử:

```mermaid
flowchart TD
    R["Bắt đầu"] -- "lấy 1" --> A["[1]"]
    R -- "bỏ 1" --> B["[ ]"]
    A -- "lấy 2" --> A1["[1,2]"]
    A -- "bỏ 2" --> A0["[1]"]
    B -- "lấy 2" --> B1["[2]"]
    B -- "bỏ 2" --> B0["[ ]"]
    A1 --> L1(["[1,2,3] / [1,2]"])
    A0 --> L2(["[1,3] / [1]"])
    B1 --> L3(["[2,3] / [2]"])
    B0 --> L4(["[3] / [ ]"])
```

Mỗi tầng của cây tương ứng với một lần "nhân đôi" ở sơ đồ trên.

### Các bước giải

1. `result = [[]]`.
2. Với mỗi `x` trong `nums`: với từng tập con hiện có trong `result`, thêm một bản sao có `x` ở cuối vào `result`.
3. Trả về `result`.

Lưu ý khi tự viết: lấy kích thước `result` **trước** khi thêm (hoặc dựng danh sách mới rồi nối vào), nếu không vòng lặp sẽ chạy cả vào các phần tử vừa thêm.

### Độ phức tạp

- **Thời gian:** O(n · 2ⁿ): 2ⁿ tập con, mỗi lần sao chép tối đa O(n).
- **Bộ nhớ:** O(n · 2ⁿ) cho kết quả; O(1) phụ trợ.

### Sau bài này bạn nên biết

- **Một bài, ba cách:** quay lui, bitmask, nhân đôi. Biết đổi qua lại giúp chọn cách gọn nhất cho từng biến thể.
- Bitmask `0..2ⁿ − 1` là cách liệt kê tập con chuẩn khi `n ≤ 20`; nó cũng là nền cho DP trên tập con.
- Khi số đáp án là cấp số mũ, độ phức tạp tối ưu là *số đáp án × kích thước mỗi đáp án*, đừng cố làm nhanh hơn.
- Nếu input có phần tử trùng, cả ba cách đều sinh ra tập con trùng: xem [90. Subsets II](#p0090).

### Bài nâng cao gợi ý

- [90. Subsets II](#p0090): tập con khi mảng có giá trị lặp lại.
- [1863. Sum of All Subset XOR Totals](05-toan-va-bit.md#p1863): duyệt mọi tập con (hoặc dùng tính chất bit) để tính tổng XOR.
- [698. Partition to K Equal Sum Subsets](#p0698): quay lui/bitmask trên tập con với ràng buộc tổng, khó hơn nhiều.
- [89. Gray Code](05-toan-va-bit.md#p0089): mã Gray, một cách khác để đi qua mọi bitmask, mỗi bước đổi đúng một bit.

### Bài liên quan (cùng tag)

- [90. Subsets II](#p0090) (Array, Backtracking, Bit Manipulation)
- [473. Matchsticks to Square](#p0473) (Array, Backtracking, Bit Manipulation)
- [491. Non-decreasing Subsequences](#p0491) (Array, Backtracking, Bit Manipulation)
- [526. Beautiful Arrangement](#p0526) (Array, Backtracking, Bit Manipulation)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Bit Manipulation)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation)

---

## <a id="p0079"></a>79. Word Search

**Độ khó:** Trung bình · **Tag:** Array, String, Backtracking, Depth-First Search, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/word-search/) · [Lời giải 4 ngôn ngữ](../../medium/0079-word-search/) · **[▶ Xem hoạt hình](../../medium/0079-word-search/animation.html)**

### Bài toán hỏi gì

Cho một lưới chữ cái và một từ. Hỏi có thể đánh vần từ đó bằng một đường đi qua các ô kề nhau (lên, xuống, trái, phải) hay không, với điều kiện không ô nào được dùng hai lần trong cùng một đường đi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `exist(board: string[][], word: string) → bool`

```text
board = [["A", "B", "C", "E"],
         ["S", "F", "C", "S"],
         ["A", "D", "E", "E"]]
word = "ABCCED"
→ true

board = [["A", "B", "C", "E"],
         ["S", "F", "C", "S"],
         ["A", "D", "E", "E"]]
word = "SEE"
→ true

board = [["A", "B", "C", "E"],
         ["S", "F", "C", "S"],
         ["A", "D", "E", "E"]]
word = "ABCB"
→ false
```

### Giải thích ví dụ

Bắt đầu ở `A` góc trên trái, đi sang phải qua `B`, `C`, xuống `C`, xuống `E`, rồi sang trái tới `D`, đánh vần được `"ABCCED"`. Ở ví dụ thứ ba, `"ABCB"` cần hai chữ `B` nhưng lưới chỉ có một ô `B` và không được dùng lại.

### Giới hạn

- `m = board.length`
- `n = board[i].length`
- `1 ≤ m, n ≤ 6`
- `1 ≤ word.length ≤ 15`
- `board` và `word` chỉ gồm chữ cái tiếng Anh viết thường và viết hoa

### Cách nghĩ

- Không có cấu trúc nào để "nhảy thẳng" tới đáp án: đường đi có thể bắt đầu ở bất kỳ ô nào và rẽ bất kỳ hướng nào. Đây là bài **tìm kiếm**, và câu hỏi là làm sao tìm kiếm **có kỷ luật** và **cắt tỉa sớm**.
- **Mô hình:** mỗi trạng thái là `(ô hiện tại, đã khớp bao nhiêu ký tự)`. Từ một trạng thái, chỉ có tối đa 4 bước đi, và chỉ những ô chứa đúng ký tự tiếp theo mới đáng đi. DFS đi sâu theo một đường; khi bế tắc thì lùi lại đúng một bước và thử hướng khác: chính là quay lui trên lưới.
- **Ràng buộc "không dùng lại ô"** chỉ áp dụng cho đường đi hiện tại, không phải toàn cục: một ô bị cấm trong nhánh này vẫn được dùng ở nhánh khác. Vì vậy dấu "đã thăm" phải được **gỡ ra khi quay lui**. Mẹo gọn: ghi đè ô bằng một ký tự đánh dấu khi đi vào và khôi phục khi đi ra, khỏi cần mảng `visited` riêng.
- **Cắt tỉa rẻ mà hiệu quả** (lời giải của kho):
  - *Đếm chữ cái:* nếu lưới có ít bản sao của một chữ cái hơn số từ cần, trả `false` ngay, không cần tìm.
  - *Bắt đầu từ đầu hiếm hơn:* đánh vần ngược cũng cho cùng tập đường đi. Nếu chữ cái cuối hiếm hơn chữ cái đầu trong lưới, đảo từ lại: ít điểm xuất phát hơn, ít nhánh hơn. Với các test đối kháng kiểu `AAAA...AB`, mẹo này cứu cả bài.

### Kiến thức cần có trước

- DFS trên lưới, tọa độ hàng–cột và bốn hướng đi.
- Khuôn mẫu quay lui chọn → khám phá → hoàn tác ([17. Letter Combinations of a Phone Number](#p0017)).
- Đếm tần suất bằng bảng băm (chương 1).

### Ý tưởng và sơ đồ

Một DFS trên lưới 2 × 3 với từ `ABCB` (không được dùng lại chữ `B` đầu tiên):

```mermaid
flowchart TD
    G["Lưới:<br/>A B C<br/>D E B"] --> S["Xuất phát (0,0) = A, khớp 1"]
    S --> B1["(0,1) = B, khớp 2"]
    B1 --> C1["(0,2) = C, khớp 3"]
    C1 --> X1["(0,1) = B nhưng đang trên đường đi:<br/>bị chặn bởi dấu đánh dấu"]
    C1 --> B2(["(1,2) = B, khớp 4: tìm thấy"])
```

Những gì xảy ra trong một lời gọi `dfs(r, c, i)`:

```mermaid
flowchart TD
    A{"i == len(word)?"} -- "Có" --> T(["true"])
    A -- "Không" --> B{"Ngoài lưới hoặc<br/>board[r][c] ≠ word[i]?"}
    B -- "Có" --> F(["false"])
    B -- "Không" --> M["Đánh dấu ô (ghi đè bằng ký tự lạ)"]
    M --> N["Thử 4 ô kề với i + 1"]
    N --> R["Khôi phục ô về word[i]"]
    R --> O(["Trả về: có hướng nào thành công?"])
```

Ô đánh dấu không bao giờ bằng một chữ cái của từ, nên phép so sánh `board[r][c] ≠ word[i]` tự động chặn việc đi lại ô cũ.

### Các bước giải

1. Đếm chữ cái trong lưới và trong từ; nếu thiếu chữ nào thì trả `false`.
2. Nếu chữ cái đầu của từ phổ biến hơn chữ cái cuối trong lưới, đảo ngược từ.
3. `dfs(r, c, i)` như sơ đồ trên.
4. Trả `true` nếu `dfs(r, c, 0)` thành công ở bất kỳ ô nào.

### Độ phức tạp

- **Thời gian:** O(m · n · 3^L) với lưới m × n và từ dài L: sau bước đầu, mỗi ô có tối đa 3 hướng chưa đi.
- **Bộ nhớ:** O(L) cho đệ quy; lưới được đánh dấu tại chỗ.

### Sau bài này bạn nên biết

- **Đánh dấu tại chỗ + khôi phục** là cách quay lui trên lưới tiết kiệm bộ nhớ. Nhớ khôi phục **trước khi return**, kể cả khi đã tìm thấy, nếu lưới cần giữ nguyên.
- Dừng sớm: `or` ngắn mạch giữa bốn hướng giúp thoát ngay khi một hướng thành công.
- "Đã thăm" trong quay lui là **theo đường đi**, khác "đã thăm" trong BFS/DFS duyệt đồ thị là **toàn cục**.
- Kiểm tra điều kiện cần (đếm chữ cái) trước khi tìm kiếm cấp số mũ thường rẻ và rất đáng.

### Bài nâng cao gợi ý

- [212. Word Search II](16-cay-tien-to-trie.md#p0212): tìm nhiều từ cùng lúc, kết hợp quay lui trên lưới với cây tiền tố (Trie).
- [1219. Path with Maximum Gold](#p1219): quay lui trên lưới, tìm đường có tổng lớn nhất thay vì khớp từ.
- [980. Unique Paths III](#p0980): đếm đường đi qua mọi ô trống đúng một lần, cùng kỹ thuật đánh dấu–khôi phục.

### Bài liên quan (cùng tag)

- [212. Word Search II](16-cay-tien-to-trie.md#p0212) (Array, Backtracking, Matrix, String)
- [37. Sudoku Solver](#p0037) (Array, Backtracking, Matrix)
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130) (Array, Depth-First Search, Matrix)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, String)
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200) (Array, Depth-First Search, Matrix)
- [257. Binary Tree Paths](13-cay-nhi-phan.md#p0257) (Backtracking, Depth-First Search, String)

---

## <a id="p0090"></a>90. Subsets II

**Độ khó:** Trung bình · **Tag:** Array, Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/subsets-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0090-subsets-ii/) · **[▶ Xem hoạt hình](../../medium/0090-subsets-ii/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên có thể chứa giá trị lặp lại, liệt kê mọi tập con của nó. Hai tập con có cùng các giá trị (bất kể thứ tự) được coi là một, nên mỗi tập chỉ được xuất hiện một lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subsetsWithDup(nums: int[]) → int[][]`

```text
nums = [1, 2, 2]
→ [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]

nums = [0]
→ [[], [0]]

nums = [4, 4, 4, 1, 4]
→ [[], [1], [1, 4], [1, 4, 4], [1, 4, 4, 4], [1, 4, 4, 4, 4], [4], [4, 4], [4, 4, 4], [4, 4, 4, 4]]
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Hai số 2 giống nhau nên một tập con chỉ khác nhau ở chỗ có số 1 hay không và có mấy số 2 (không, một hoặc hai). Vậy có `2 × 3 = 6` tập; `[1, 2]` chỉ ghi một lần dù lấy số 2 nào.

### Giới hạn

- `1 ≤ nums.length ≤ 10`
- `-10 ≤ nums[i] ≤ 10`

### Cách nghĩ

- **Ngây thơ:** sinh mọi tập con như [78. Subsets](#p0078), sắp xếp từng tập, cho vào một `set` để loại trùng. Đúng, nhưng vẫn sinh ra mọi bản trùng rồi mới vứt đi, và phải băm từng danh sách.
- **Trùng lặp sinh ra từ đâu?** Với `[1, 2, 2]`, chọn "số 2 thứ nhất" hay "số 2 thứ hai" làm phần tử tiếp theo cho ra cùng một tập con. Gốc rễ là: **ở cùng một vị trí trong tập con, ta thử cùng một giá trị hai lần**.
- **Cách sửa tận gốc:** sắp xếp để các giá trị bằng nhau nằm cạnh nhau. Trong **một tầng** của cây (một vòng `for` của một lời gọi), chỉ cho phép chọn **bản đầu tiên** của mỗi giá trị; các bản sau ở cùng tầng bị bỏ qua. Tầng sâu hơn vẫn được chọn bản kế tiếp, đó là cách `[2, 2]` được tạo ra.
- Điều kiện là `i > start` chứ không phải `i > 0`: `i == start` nghĩa là phần tử này là lựa chọn đầu tiên ở tầng hiện tại, luôn hợp lệ, kể cả khi nó bằng phần tử ngay trước (phần tử đó đã được chọn ở tầng trên).
- Khác với [77. Combinations](#p0077), ở đây **mọi nút** của cây đều là một tập con (không chỉ lá), nên ta ghi kết quả ngay khi vào hàm.

### Kiến thức cần có trước

- Liệt kê tập con không trùng ([78. Subsets](#p0078)) và chỉ số `start` ([77. Combinations](#p0077)).
- Sắp xếp để gom các giá trị bằng nhau.

### Ý tưởng và sơ đồ

Cây cho `nums = [1, 2, 2]` (đã sắp xếp; `2a`, `2b` là hai bản của số 2). Mỗi nút là một tập con được ghi lại:

```mermaid
flowchart TD
    R["[ ]"] --> A["[1]"]
    R --> B["[2a]"]
    R -.-> BX["2b ở cùng tầng với 2a:<br/>bỏ qua"]
    A --> A1["[1,2a]"]
    A -.-> AX["2b: bỏ qua"]
    A1 --> A2(["[1,2a,2b]"])
    B --> B2(["[2a,2b]"])
```

Kết quả: `[ ]`, `[1]`, `[1,2]`, `[1,2,2]`, `[2]`, `[2,2]`, đúng 6 tập, không trùng. Luật bỏ qua tại mỗi vòng lặp:

```mermaid
flowchart LR
    S["Trong backtrack(start),<br/>xét chỉ số i"] --> Q{"i > start và<br/>nums[i] == nums[i-1]?"}
    Q -- "Có: giá trị này đã thử ở tầng này" --> SK["Bỏ qua i"]
    Q -- "Không" --> GO["Thêm nums[i],<br/>backtrack(i + 1), bỏ ra"]
```

### Các bước giải

1. Sắp xếp `nums`.
2. `backtrack(start)`: ghi bản sao của `path` vào kết quả.
3. Với `i` từ `start` tới hết: nếu `i > start` và `nums[i] == nums[i − 1]` thì bỏ qua; ngược lại thêm `nums[i]`, gọi `backtrack(i + 1)`, bỏ ra.
4. Gọi `backtrack(0)`.

### Độ phức tạp

- **Thời gian:** O(n · 2ⁿ) trong trường hợp xấu nhất (mọi giá trị khác nhau); ít hơn khi có trùng vì chỉ sinh tập con phân biệt.
- **Bộ nhớ:** O(n) cho đệ quy và `path`, chưa kể kết quả.

### Sau bài này bạn nên biết

- **Mẫu khử trùng chuẩn:** sắp xếp + "bỏ qua giá trị trùng ở cùng tầng" (`i > start && nums[i] == nums[i-1]`). Thuộc lòng dòng này, nó dùng cho [40. Combination Sum II](#p0040) và (với biến thể `used`) cho [47. Permutations II](#p0047).
- Phân biệt "cùng tầng" (anh em trong cây, phải khử trùng) với "khác tầng" (cha–con, được phép).
- Khử trùng ngay khi sinh tốt hơn lọc bằng `set` ở cuối: nhanh hơn và không cần băm danh sách.
- Cách nhân đôi của [78. Subsets](#p0078) cũng sửa được: khi gặp giá trị lặp, chỉ nhân đôi phần vừa được thêm ở bước trước.

### Bài nâng cao gợi ý

- [40. Combination Sum II](#p0040): cùng mẫu khử trùng, thêm điều kiện tổng bằng đích.
- [47. Permutations II](#p0047): khử trùng cho hoán vị, nơi không có `start` mà dùng mảng `used`.
- [491. Non-decreasing Subsequences](#p0491): không được sắp xếp input, phải khử trùng mỗi tầng bằng một tập băm cục bộ.

### Bài liên quan (cùng tag)

- [78. Subsets](#p0078) (Array, Backtracking, Bit Manipulation)
- [473. Matchsticks to Square](#p0473) (Array, Backtracking, Bit Manipulation)
- [491. Non-decreasing Subsequences](#p0491) (Array, Backtracking, Bit Manipulation)
- [526. Beautiful Arrangement](#p0526) (Array, Backtracking, Bit Manipulation)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Bit Manipulation)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation)

---

## <a id="p0093"></a>93. Restore IP Addresses

**Độ khó:** Trung bình · **Tag:** String, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/restore-ip-addresses/) · [Lời giải 4 ngôn ngữ](../../medium/0093-restore-ip-addresses/) · **[▶ Xem hoạt hình](../../medium/0093-restore-ip-addresses/animation.html)**

### Bài toán hỏi gì

Một chuỗi chữ số là một địa chỉ IPv4 đã bị mất các dấu chấm. Liệt kê mọi cách đặt lại ba dấu chấm để được địa chỉ hợp lệ: bốn số, mỗi số từ 0 đến 255, không có số 0 đứng đầu (riêng `0` thì được). Không được thêm, bớt hay đổi chỗ chữ số.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `restoreIpAddresses(s: string) → string[]`

```text
s = "25525511135"
→ ["255.255.11.135", "255.255.111.35"]

s = "0000"
→ ["0.0.0.0"]

s = "101023"
→ ["1.0.10.23", "1.0.102.3", "10.1.0.23", "10.10.2.3", "101.0.2.3"]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Chuỗi có 11 chữ số mà mỗi số dài nhất 3 chữ số, nên trong bốn số chỉ một số được dài 2, còn lại đều dài 3. Hai số đầu buộc phải là `255.255`, vì tách khác đi sẽ ra 525 hoặc 511, vượt quá 255. Phần cuối `11135` tách thành `11.135` hoặc `111.35`.

### Giới hạn

- `1 ≤ s.length ≤ 20`
- `s` chỉ gồm chữ số

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt ba dấu chấm vào `len(s) − 1` khe: C(len − 1, 3) cách, rồi kiểm tra. Chạy được vì chuỗi ngắn, nhưng đa số cách vô nghĩa (phần dài 5 chữ số, ...).
- **Đổi góc nhìn:** địa chỉ là **4 phần, mỗi phần dài 1 đến 3 chữ số**. Vậy chỉ có tối đa 3⁴ = 81 cách cắt. Quay lui: ở mỗi bước chọn độ dài phần tiếp theo (1, 2 hoặc 3) và **kiểm tra ngay** phần đó.
- **Cắt tỉa theo độ dài còn lại:** nếu còn `k` phần phải đặt, số chữ số còn lại phải nằm trong `[k, 3k]`. Ngoài khoảng này thì nhánh chết chắc. Một hệ quả dễ chịu: chuỗi dài hơn 12 hoặc ngắn hơn 4 bị loại ngay ở gốc.
- **Cắt tỉa theo tính đơn điệu:** nếu một phần bắt đầu bằng `0` mà dài hơn 1, hoặc giá trị vượt 255, thì phần dài hơn bắt đầu cùng chỗ cũng sai. Vì thế dùng `break` thay vì `continue`.
- Bài này cho thấy một kiểu quay lui khác với tổ hợp/hoán vị: lựa chọn ở mỗi bước là **vị trí cắt**, giống bài phân hoạch chuỗi.

### Kiến thức cần có trước

- Khuôn mẫu quay lui ([17. Letter Combinations of a Phone Number](#p0017)).
- Cắt chuỗi con và chuyển sang số nguyên.

### Ý tưởng và sơ đồ

Một phần cây cho `s = "25525511135"` (11 chữ số). Nhãn nút là các phần đã chọn; phần lớn nhánh bị cắt bởi luật độ dài:

```mermaid
flowchart TD
    R["còn 11 chữ số, 4 phần<br/>cần 4..12: tiếp tục"] --> A["255"]
    R -.-> R1["2: còn 10 cho 3 phần,<br/>vượt 9: cắt"]
    R --> R2["25: còn 9 cho 3 phần,<br/>đi tiếp nhưng '525' > 255<br/>nên không ra đáp án"]
    A --> B["255.255<br/>còn 5 cho 2 phần"]
    B --> C1["255.255.11<br/>còn 3 cho 1 phần"]
    B --> C2["255.255.111<br/>còn 2 cho 1 phần"]
    C1 --> D1(["255.255.11.135 ✓"])
    C2 --> D2(["255.255.111.35 ✓"])
```

Kiểm tra một phần ứng viên:

```mermaid
flowchart LR
    P["piece = s[start : start + len]"] --> Z{"len > 1 và<br/>bắt đầu bằng 0?"}
    Z -- "Có" --> BR(["break: dài hơn cũng sai"])
    Z -- "Không" --> V{"giá trị > 255?"}
    V -- "Có" --> BR
    V -- "Không" --> GO["Thêm vào parts,<br/>đệ quy, bỏ ra"]
```

### Các bước giải

1. `backtrack(start)` với danh sách `parts` đã chọn.
2. Nếu đã đủ 4 phần: chỉ ghi kết quả (nối bằng dấu chấm) khi đã dùng hết chuỗi; quay về.
3. Với `k` phần còn thiếu, nếu số chữ số còn lại không thuộc `[k, 3k]`, quay về.
4. Với độ dài 1, 2, 3: lấy `piece`; nếu có số 0 đứng đầu hoặc vượt 255 thì dừng vòng lặp; ngược lại thêm, đệ quy với `start + len`, bỏ ra.

### Độ phức tạp

- **Thời gian:** O(1): tối đa 81 cách cắt, mỗi phần độ dài hằng số (chuỗi chỉ có ích tới 12 chữ số).
- **Bộ nhớ:** O(1) ngoài kết quả.

### Sau bài này bạn nên biết

- **Cắt tỉa theo "còn đủ / không quá nhiều"** là mẫu chung khi số phần và độ dài mỗi phần bị giới hạn.
- Để ý tính đơn điệu trong vòng lặp lựa chọn: nếu lựa chọn này hỏng thì các lựa chọn "lớn hơn" cũng hỏng, dùng `break`.
- Luật số 0 đứng đầu là cái bẫy kinh điển: `"0"` hợp lệ, `"01"`, `"00"` thì không.
- Với kích thước bị chặn bởi hằng số, độ phức tạp là O(1), nhưng hãy vẫn nói rõ hằng số đó là bao nhiêu.

### Bài nâng cao gợi ý

- [131. Palindrome Partitioning](#p0131): cùng khuôn "chọn vị trí cắt tiếp theo", điều kiện mỗi phần là palindrome.
- [306. Additive Number](04-xu-ly-chuoi.md#p0306): chọn độ dài hai số đầu, phần còn lại bị xác định, kiểm tra luật số 0 đứng đầu.
- [842. Split Array into Fibonacci Sequence](04-xu-ly-chuoi.md#p0842): cắt chuỗi thành dãy Fibonacci, quay lui với cắt tỉa theo giá trị.
- [468. Validate IP Address](04-xu-ly-chuoi.md#p0468): chỉ kiểm tra tính hợp lệ, nhưng phủ cả IPv6, luyện kỹ các điều kiện biên.

### Bài liên quan (cùng tag)

- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking, String)
- [22. Generate Parentheses](#p0022) (Backtracking, String)
- [79. Word Search](#p0079) (Backtracking, String)
- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, String)
- [131. Palindrome Partitioning](#p0131) (Backtracking, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, String)

---

## <a id="p0131"></a>131. Palindrome Partitioning

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/palindrome-partitioning/) · [Lời giải 4 ngôn ngữ](../../medium/0131-palindrome-partitioning/) · **[▶ Xem hoạt hình](../../medium/0131-palindrome-partitioning/animation.html)**

### Bài toán hỏi gì

Cắt một chuỗi thành các đoạn liên tiếp sao cho **mọi đoạn** đều là palindrome, và liệt kê **tất cả** các cách cắt như vậy (thứ tự tùy ý).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `partition(s: string) → string[][]`

```text
s = "aab"
→ [["a", "a", "b"], ["aa", "b"]]

s = "a"
→ [["a"]]

s = "ab"
→ [["a", "b"]]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Có thể cắt rời từng chữ thành `a | a | b`, hoặc giữ `"aa"` thành một đoạn được `aa | b`. Hai cách còn lại đều hỏng vì chứa `"ab"` hoặc `"aab"`, những đoạn không đọc ngược giống đọc xuôi.

### Giới hạn

- `1 ≤ s.length ≤ 16`
- `s` chỉ chứa chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Nhận dạng:** đề yêu cầu "liệt kê tất cả" → gần như chắc chắn là **quay lui**. Số cách cắt có thể lên tới 2^(n-1) (chuỗi gồm một chữ cái lặp lại), nên không có cách nào nhanh hơn kích thước đầu ra.
- **Không gian lựa chọn:** một cách cắt là một tập các vị trí cắt. Quay lui theo kiểu: đứng ở vị trí `start`, chọn **đoạn tiếp theo** `s[start..end]`; chỉ đi tiếp khi đoạn đó là palindrome. Đây là **cắt tỉa sớm**: nhánh nào có đoạn không phải palindrome bị bỏ ngay, không cần sinh hết rồi lọc.
- **Câu hỏi then chốt:** trong quá trình tìm kiếm, cùng một đoạn `s[i..j]` được kiểm tra palindrome **rất nhiều lần** ở các nhánh khác nhau. Mỗi lần kiểm tra mất O(n). Có thể tính trước không?
- Có: `pal[i][j]` đúng khi `s[i] == s[j]` và phần bên trong `s[i+1..j-1]` là palindrome (hoặc có độ dài 0, 1). Đây là một **quy hoạch động** nhỏ; điền `i` từ phải sang trái để `pal[i+1][j-1]` đã có sẵn. Sau đó mỗi lần kiểm tra chỉ O(1).
- Kết hợp **DP tiền xử lý + quay lui** là mẫu hay gặp: DP trả lời nhanh các câu hỏi lặp lại, quay lui lo phần liệt kê.

### Kiến thức cần có trước

- Quay lui: chọn, đệ quy, hoàn tác ([17. Letter Combinations of a Phone Number](#p0017), [39. Combination Sum](#p0039), [78. Subsets](#p0078)).
- Kiểm tra palindrome và ý tưởng mở rộng từ trong ra ngoài ([5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005), [125. Valid Palindrome](02-hai-con-tro.md#p0125)).
- Bảng DP hai chiều theo khoảng `[i, j]`.

### Ý tưởng và sơ đồ

Cây quay lui cho `s = "aab"` (mỗi cạnh là một đoạn được chọn; đoạn không phải palindrome bị cắt tỉa):

```mermaid
flowchart TD
    R["start = 0<br/>parts = []"] -- "'a'" --> A["start = 1<br/>[a]"]
    R -- "'aa'" --> B["start = 2<br/>[aa]"]
    R -- "'aab' ✗" --> X1["bỏ"]
    A -- "'a'" --> C["start = 2<br/>[a, a]"]
    A -- "'ab' ✗" --> X2["bỏ"]
    C -- "'b'" --> D(["[a, a, b] ✓"])
    B -- "'b'" --> E(["[aa, b] ✓"])
```

Cách điền bảng `pal`: ô `[i][j]` phụ thuộc vào ô `[i+1][j-1]` nằm "bên trong", nên duyệt `i` giảm dần:

```mermaid
flowchart LR
    IN["pal[i+1][j-1]<br/>đoạn bên trong"] --> OUT["pal[i][j]"]
    EQ["s[i] == s[j]"] --> OUT
    LEN["j - i < 2<br/>(đoạn dài 1 hoặc 2)"] --> OUT
```

### Các bước giải

1. Điền `pal[i][j]` với `i` từ `n - 1` về 0, `j` từ `i` đến `n - 1`: `pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i+1][j-1])`.
2. Hàm `cut(start)`: nếu `start == n`, lưu bản sao của `parts`.
3. Ngược lại, với mỗi `end` từ `start` đến `n - 1` mà `pal[start][end]` đúng: thêm `s[start..end]` vào `parts`, gọi `cut(end + 1)`, rồi bỏ đoạn đó ra.
4. Gọi `cut(0)` và trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n·2^n) trong trường hợp xấu nhất (2^(n-1) cách cắt, mỗi cách sao chép O(n)); bảng DP tốn O(n²).
- **Bộ nhớ:** O(n²) cho bảng, O(n) cho độ sâu đệ quy, chưa tính đầu ra.

### Sau bài này bạn nên biết

- Bài "liệt kê mọi cách chia chuỗi" → quay lui theo **vị trí cắt tiếp theo**.
- **Tiền xử lý bằng DP** để mỗi bước kiểm tra trong quay lui là O(1).
- Nhớ **sao chép** danh sách khi lưu đáp án; lưu tham chiếu sẽ bị thay đổi khi hoàn tác.
- Thứ tự điền bảng DP theo khoảng: điền sao cho bài toán con (đoạn ngắn hơn bên trong) luôn có trước.
- Nếu chỉ cần **số lần cắt ít nhất**, đừng liệt kê: chuyển sang DP thuần ([132. Palindrome Partitioning II](10-quy-hoach-dong.md#p0132)).

### Bài nâng cao gợi ý

- [132. Palindrome Partitioning II](10-quy-hoach-dong.md#p0132): chỉ hỏi số lần cắt ít nhất, chuyển hẳn sang quy hoạch động.
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647): đếm mọi xâu con palindrome, dùng đúng bảng `pal` hoặc mở rộng từ tâm.
- [93. Restore IP Addresses](#p0093): cùng khung quay lui "chọn đoạn tiếp theo", với điều kiện hợp lệ khác (mỗi đoạn là một số 0-255).

### Bài liên quan (cùng tag)

- [22. Generate Parentheses](#p0022) (Backtracking, Dynamic Programming, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Dynamic Programming, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Backtracking, Dynamic Programming, String)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Backtracking, Dynamic Programming, String)
- [2002. Maximum Product of the Length of Two Palindromic Subsequences](04-xu-ly-chuoi.md#p2002) (Backtracking, Dynamic Programming, String)
- [2767. Partition String Into Minimum Beautiful Substrings](#p2767) (Backtracking, Dynamic Programming, String)

---

## <a id="p0216"></a>216. Combination Sum III

**Độ khó:** Trung bình · **Tag:** Array, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/combination-sum-iii/) · [Lời giải 4 ngôn ngữ](../../medium/0216-combination-sum-iii/) · **[▶ Xem hoạt hình](../../medium/0216-combination-sum-iii/animation.html)**

### Bài toán hỏi gì

Tìm mọi tập gồm đúng `k` chữ số **khác nhau** trong khoảng 1 đến 9 có tổng bằng `n`. Mỗi tập chỉ liệt kê một lần, thứ tự các tập không quan trọng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `combinationSum3(k: int, n: int) → int[][]`

```text
k = 3, n = 7
→ [[1, 2, 4]]

k = 3, n = 9
→ [[1, 2, 6], [1, 3, 5], [2, 3, 4]]

k = 4, n = 1
→ []
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Ở ví dụ thứ hai, ba tập có tổng 9 là `1 + 2 + 6`, `1 + 3 + 5` và `2 + 3 + 4`. Ở ví dụ thứ ba, bốn chữ số khác nhau nhỏ nhất đã có tổng `1 + 2 + 3 + 4 = 10`, vượt quá 1, nên không có tập nào.

### Giới hạn

- `2 ≤ k ≤ 9`
- `1 ≤ n ≤ 60`

### Cách nghĩ

- **Không gian tìm kiếm rất nhỏ:** chỉ có 2⁹ = 512 tập con của các chữ số 1..9. Thậm chí duyệt hết bằng bitmask cũng được. Vậy câu hỏi không phải "có kịp không" mà là "viết sao cho gọn, không trùng, và tỉa hợp lý".
- **Tránh trùng lặp:** `[1,2,4]` và `[2,1,4]` là cùng một tập. Cách chuẩn là **chỉ chọn chữ số tăng dần**: sau khi chọn `d`, lần chọn tiếp theo bắt đầu từ `d + 1`. Mỗi tập khi đó có đúng một cách sinh ra, và ràng buộc "khác nhau" cũng tự được thỏa.
- **Tỉa:** vì các chữ số được thử theo thứ tự tăng, khi chữ số `d` đã lớn hơn phần tổng còn lại thì mọi chữ số sau cũng lớn hơn. Ta `break` cả vòng lặp, không chỉ bỏ qua `d`.
- **Điều kiện dừng:** khi đã chọn đủ `k` chữ số thì dừng, ghi nhận nếu phần còn lại đúng bằng 0. Không cần đi sâu hơn `k` tầng.
- So với [39. Combination Sum](#p0039) (được dùng lại phần tử) và [40. Combination Sum II](#p0040) (mảng có trùng lặp), bài này là phiên bản sạch nhất của khuôn "tổ hợp có tổng cho trước": tập ứng viên cố định, không trùng, thêm ràng buộc về **số lượng**.

### Kiến thức cần có trước

- Khuôn quay lui chọn → khám phá → hoàn tác ([17. Letter Combinations of a Phone Number](#p0017), [78. Subsets](#p0078)).
- Sinh tổ hợp không trùng bằng chỉ số bắt đầu tăng dần ([77. Combinations](#p0077)).
- [39. Combination Sum](#p0039) và [40. Combination Sum II](#p0040) cho các biến thể tổng cho trước.

### Ý tưởng và sơ đồ

Cây quay lui cho `k = 3`, `n = 7` (chỉ vẽ các nhánh đáng kể; ✗ là nhánh bị tỉa hoặc thất bại):

```mermaid
flowchart TD
    R["[] còn 7"] --> A["[1] còn 6"]
    R --> B["[2] còn 5"]
    R --> C["[3] còn 4"]
    A --> A2["[1,2] còn 4"]
    A --> A3["[1,3] còn 3"]
    A2 --> A24(["[1,2,4] còn 0: ghi nhận"])
    A2 --> A23["[1,2,3] còn 1: đủ 3 số, ✗"]
    A3 --> A3x["d = 4 > 3: break ✗"]
    B --> B3["[2,3] còn 2"]
    B3 --> B3x["d = 4 > 2: break ✗"]
    C --> Cx["[3,4] còn 0: chưa đủ 3 số<br/>d = 5 > 0: break ✗"]
```

Quyết định tại mỗi lời gọi:

```mermaid
flowchart TD
    S{"Đã đủ k chữ số?"} -- "Có" --> Z{"remaining == 0?"}
    Z -- "Có" --> SAVE(["Ghi nhận bản sao path"])
    Z -- "Không" --> BACK(["Quay lui"])
    S -- "Chưa" --> L["Thử d = start .. 9"]
    L --> T{"d > remaining?"}
    T -- "Có" --> BACK
    T -- "Không" --> P["Thêm d, đệ quy (d + 1, remaining - d), bỏ d"]
    P --> L
```

### Các bước giải

1. Hàm `backtrack(start, remaining)` với danh sách `path` hiện tại.
2. Nếu `path` có đủ `k` phần tử: ghi nhận bản sao khi `remaining == 0`, rồi trả về.
3. Ngược lại thử `d` từ `start` đến 9; dừng hẳn khi `d > remaining`.
4. Thêm `d`, gọi `backtrack(d + 1, remaining - d)`, bỏ `d`.
5. Bắt đầu bằng `backtrack(1, n)`.

### Độ phức tạp

- **Thời gian:** O(C(9, k) · k), bị chặn bởi 2⁹ tập con; thực tế là hằng số nhỏ.
- **Bộ nhớ:** O(k) cho đệ quy và `path` (chưa kể kết quả).

### Sau bài này bạn nên biết

- **Chọn theo thứ tự tăng dần** là cách chuẩn để sinh tổ hợp không trùng mà không cần tập hợp để khử trùng.
- Khi ứng viên được sắp xếp, tỉa bằng `break` thay vì `continue`.
- Luôn ghi nhận **bản sao** của `path`, vì `path` còn bị sửa tiếp khi quay lui.
- Có thể tỉa mạnh hơn bằng cận: tổng nhỏ nhất và lớn nhất của các chữ số còn có thể chọn; với bài này không cần.

### Bài nâng cao gợi ý

- [39. Combination Sum](#p0039): được dùng lại một phần tử nhiều lần, chỉ số bắt đầu không tăng sau khi chọn.
- [40. Combination Sum II](#p0040): mảng có phần tử trùng, phải bỏ qua các giá trị bằng nhau ở cùng một tầng.
- [377. Combination Sum IV](10-quy-hoach-dong.md#p0377): đếm số **dãy** (có thứ tự) thay vì liệt kê tập, chuyển hẳn sang quy hoạch động.
- [698. Partition to K Equal Sum Subsets](#p0698): quay lui chia mảng thành `k` nhóm cùng tổng, cần tỉa kỹ hơn nhiều.

### Bài liên quan (cùng tag)

- [37. Sudoku Solver](#p0037) (Array, Backtracking)
- [39. Combination Sum](#p0039) (Array, Backtracking)
- [40. Combination Sum II](#p0040) (Array, Backtracking)
- [46. Permutations](#p0046) (Array, Backtracking)
- [47. Permutations II](#p0047) (Array, Backtracking)
- [51. N-Queens](#p0051) (Array, Backtracking)

---

## <a id="p0282"></a>282. Expression Add Operators

**Độ khó:** Khó · **Tag:** Math, String, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/expression-add-operators/) · [Lời giải 4 ngôn ngữ](../../hard/0282-expression-add-operators/) · **[▶ Xem hoạt hình](../../hard/0282-expression-add-operators/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ số và một số đích, liệt kê mọi cách chèn `+`, `-`, `*` (hoặc không chèn gì, để ghép các chữ số liền nhau thành một số dài hơn) sao cho biểu thức thu được có giá trị bằng số đích. Không được tạo ra toán hạng có số 0 ở đầu như `05`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `addOperators(num: string, target: int) → string[]`

```text
num = "123", target = 6
→ ["1*2*3", "1+2+3"]

num = "232", target = 8
→ ["2*3+2", "2+3*2"]

num = "3456237490", target = 9191
→ []
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Chèn hai dấu nhân được `1*2*3 = 6`, chèn hai dấu cộng được `1+2+3 = 6`. Các cách khác đều lệch, ví dụ `1+2*3 = 7`, `1*2+3 = 5` hay `12-3 = 9`, nên chỉ có hai biểu thức trong đáp án.

### Giới hạn

- `1 ≤ num.length ≤ 10`
- `num` chỉ gồm các chữ số
- `-2³¹ ≤ target ≤ 2³¹ - 1`

### Cách nghĩ

- **Không gian lựa chọn:** giữa hai chữ số liền nhau có đúng 4 khả năng: không chèn, `+`, `-`, `*`. Với n chữ số có 4ⁿ⁻¹ biểu thức. Đề yêu cầu **liệt kê tất cả**, nên không tránh được việc duyệt; câu hỏi là duyệt sao cho mỗi bước tốn O(1) chứ không phải tính lại cả biểu thức.
- **Cách ngây thơ:** sinh hết chuỗi biểu thức rồi đưa vào một bộ tính toán (như [227. Basic Calculator II](07-ngan-xep.md#p0227)). Mỗi biểu thức tốn O(n) để tính, lại phải viết bộ phân tích cú pháp. Chạy được nhưng vụng.
- **Chỗ khó thực sự là `*`:** phép nhân ưu tiên hơn cộng trừ, nên không thể tính từ trái sang phải một cách máy móc. Với `1 + 2 * 3`, khi gặp `* 3` thì số `2` đã lỡ được cộng vào tổng.
- **Câu hỏi mở khóa:** *"Khi thêm `* cur`, ta cần biết gì về quá khứ?"* Chỉ cần biết **hạng tử cuối cùng** (`last`, có dấu) đã được cộng vào. Ta "rút lại" nó rồi cộng `last * cur`:
  `value' = value - last + last * cur`, `last' = last * cur`.
  Với `+ cur` thì `last' = cur`, với `- cur` thì `last' = -cur`. Chuỗi nhân liên tiếp như `2*3*4` vẫn đúng, vì `last` tích lũy cả cụm nhân.
- Vậy trạng thái quay lui là bộ bốn `(i, expr, value, last)`. Đây là mẫu "mang theo đủ thông tin để không phải nhìn lại", rất hay gặp khi quay lui trên biểu thức.
- **Số 0 đứng đầu:** khi tách toán hạng `num[i..j]`, nếu `num[i] == '0'` thì chỉ được lấy đúng một chữ số `0`. Đây là cùng quy tắc với [93. Restore IP Addresses](#p0093) (địa chỉ IP).
- **Tràn số:** toán hạng có thể dài 10 chữ số (vượt int 32 bit), nên C# phải dùng `long`.

### Kiến thức cần có trước

- Khuôn quay lui chọn → khám phá → hoàn tác ([17. Letter Combinations of a Phone Number](#p0017), [22. Generate Parentheses](#p0022)).
- Tách chuỗi thành các đoạn và quy tắc số 0 đứng đầu ([93. Restore IP Addresses](#p0093)).
- Thứ tự ưu tiên phép toán; ý tưởng giữ "hạng tử cuối" như trong [227. Basic Calculator II](07-ngan-xep.md#p0227).

### Ý tưởng và sơ đồ

Mỗi lời gọi chọn toán hạng tiếp theo rồi rẽ ba nhánh toán tử. Một phần cây cho `num = "123"`, `target = 6` (mỗi nút ghi `expr | value | last`):

```mermaid
flowchart TD
    R["bắt đầu"] --> A["'1' | 1 | 1"]
    R --> AB["'12' | 12 | 12"]
    R --> ABC["'123' | 123: ✗"]
    A --> P2["'1+2' | 3 | 2"]
    A --> M2["'1-2' | -1 | -2"]
    A --> X2["'1*2' | 2 | 2"]
    A --> P23["'1+23' | 24: ✗"]
    P2 --> P23b(["'1+2+3' | 6: ghi nhận"])
    P2 --> X23["'1+2*3' | 3 - 2 + 6 = 7: ✗"]
    X2 --> X23b(["'1*2*3' | 2 - 2 + 6 = 6: ghi nhận"])
    X2 --> X2P["'1*2+3' | 5: ✗"]
```

Công thức cập nhật cho từng toán tử, đây là toàn bộ "bộ tính toán":

```mermaid
flowchart LR
    S["Trạng thái (value, last)<br/>toán hạng mới cur"] --> P["+ : value + cur<br/>last = cur"]
    S --> M["- : value - cur<br/>last = -cur"]
    S --> X["* : value - last + last*cur<br/>last = last*cur"]
```

Ví dụ `1+2*3`: sau `1+2` có `value = 3`, `last = 2`. Gặp `*3`: bỏ `2` ra (còn 1), cộng `2*3 = 6`, được 7, đúng với thứ tự ưu tiên.

### Các bước giải

1. Gọi `backtrack(0, "", 0, 0)`.
2. Nếu `i == n`: ghi nhận `expr` khi `value == target`, rồi quay về.
3. Với mỗi `j` từ `i` đến `n - 1`: nếu `j > i` và `num[i] == '0'` thì dừng vòng lặp; lấy `cur = num[i..j]`.
4. Nếu `i == 0`: gọi tiếp với `expr = cur`, `value = last = cur` (không có toán tử phía trước).
5. Ngược lại rẽ ba nhánh `+`, `-`, `*` theo công thức ở sơ đồ trên.

### Độ phức tạp

- **Thời gian:** O(4ⁿ · n): mỗi khe giữa hai chữ số có 4 lựa chọn, và mỗi lần ghép chuỗi tốn O(n).
- **Bộ nhớ:** O(n) cho độ sâu đệ quy, chưa kể kết quả trả về.

### Sau bài này bạn nên biết

- Khi quay lui trên biểu thức, hãy **mang theo trạng thái đủ để cập nhật O(1)** thay vì tính lại từ đầu.
- Mẹo "rút lại hạng tử cuối" xử lý ưu tiên của phép nhân mà không cần ngăn xếp; nó cũng là lõi của [227. Basic Calculator II](07-ngan-xep.md#p0227).
- Đừng quên quy tắc số 0 đứng đầu: `"05"` không hợp lệ nhưng `"0"` thì hợp lệ.
- Cẩn thận tràn số: toán hạng 10 chữ số và tích của chúng cần kiểu 64 bit.
- Chuỗi chỉ có một chữ số vẫn là một biểu thức hợp lệ (không có toán tử nào).

### Bài nâng cao gợi ý

- [227. Basic Calculator II](07-ngan-xep.md#p0227): tính biểu thức có `+ - * /` bằng đúng ý tưởng giữ hạng tử cuối.
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241): cũng liệt kê mọi kết quả của biểu thức, nhưng chia để trị theo vị trí toán tử.
- [494. Target Sum](10-quy-hoach-dong.md#p0494): gán dấu `+`/`-` cho từng số để đạt đích; từ quay lui chuyển sang quy hoạch động.
- [224. Basic Calculator](07-ngan-xep.md#p0224): thêm dấu ngoặc, cần ngăn xếp để lưu trạng thái.

### Bài liên quan (cùng tag)

- [1307. Verbal Arithmetic Puzzle](#p1307) (Backtracking, Math, String)
- [3348. Smallest Divisible Digit Product II](05-toan-va-bit.md#p3348) (Backtracking, Math, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking, String)
- [22. Generate Parentheses](#p0022) (Backtracking, String)

---

## <a id="p0301"></a>301. Remove Invalid Parentheses

**Độ khó:** Khó · **Tag:** String, Backtracking, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-invalid-parentheses/) · [Lời giải 4 ngôn ngữ](../../hard/0301-remove-invalid-parentheses/) · **[▶ Xem hoạt hình](../../hard/0301-remove-invalid-parentheses/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi gồm dấu ngoặc `(`, `)` và chữ cái. Hãy xóa **ít dấu ngoặc nhất** để chuỗi trở nên cân bằng, rồi trả về **mọi** chuỗi khác nhau thu được với số lần xóa tối thiểu đó (thứ tự tùy ý).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeInvalidParentheses(s: string) → string[]`

```text
s = "()())()"
→ ["(())()", "()()()"]

s = "(a)())()"
→ ["(a())()", "(a)()()"]

s = ")("
→ [""]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Chuỗi có 4 dấu `)` nhưng chỉ có 3 dấu `(`, nên phải xóa ít nhất một dấu `)`. Xóa dấu `)` đầu tiên được `"(())()"`, xóa một trong hai dấu `)` đứng liền nhau được `"()()()"`. Xóa dấu cuối cùng thì chuỗi vẫn không cân bằng.

### Giới hạn

- `1 ≤ s.length ≤ 25`
- `s` gồm chữ cái tiếng Anh viết thường và các dấu ngoặc `'('` và `')'`
- `s` có tối đa `20` dấu ngoặc

### Cách nghĩ

- **Vét cạn:** thử mọi tập con ký tự cần xóa, kiểm tra từng chuỗi. Có 2ⁿ tập con, lại phải tìm đúng mức xóa nhỏ nhất, rất lãng phí.
- **BFS theo số lần xóa:** tầng 0 là chuỗi gốc, tầng k là mọi chuỗi xóa đúng k ký tự. Tầng đầu tiên có chuỗi hợp lệ chính là đáp án. Cách này đúng và dễ hiểu (đó là lý do đề gắn tag BFS), nhưng mỗi tầng có thể nổ ra rất nhiều chuỗi.
- **Câu hỏi mở khóa:** *"Có biết trước phải xóa bao nhiêu dấu mỗi loại không?"* Có! Quét trái sang phải với biến `open` đếm số `(` đang mở:
  - gặp `)` mà `open == 0`: dấu này chắc chắn thừa, tăng `removeRight`;
  - cuối chuỗi, `open` còn lại chính là số `(` thừa, `removeLeft = open`.
  Hai con số này là **tối thiểu** và **bắt buộc**: không chuỗi hợp lệ nào xóa ít hơn.
- Khi đã biết "ngân sách" xóa, bài toán chỉ còn là chọn **dấu nào** để xóa. Đây là quay lui giữ/bỏ quen thuộc, nhưng có ba lực cắt nhánh mạnh:
  1. không bỏ `(` khi `removeLeft` đã hết, tương tự với `)`;
  2. không giữ `)` khi `balance == 0` (nó sẽ đóng vào hư không);
  3. đến cuối, chỉ nhận khi `balance == 0` và cả hai ngân sách về 0.
- Các cách xóa khác nhau có thể cho cùng một chuỗi (xóa `)` thứ nhất hay thứ hai trong `())`), nên gom kết quả vào một **tập hợp**.

### Kiến thức cần có trước

- Kiểm tra ngoặc cân bằng bằng một biến đếm ([20. Valid Parentheses](07-ngan-xep.md#p0020)).
- Quay lui sinh chuỗi ngoặc có ràng buộc ([22. Generate Parentheses](#p0022)).
- Tập hợp (set) để loại trùng.

### Ý tưởng và sơ đồ

Bước 1 tính ngân sách xóa. Với `s = "()())()"`: quét đến dấu `)` ở chỉ số 4 thì `open = 0`, nên `removeRight = 1`; cuối chuỗi `open = 0`, nên `removeLeft = 0`.

```mermaid
flowchart LR
    S["s = '()())()'"] --> Q["Quét trái sang phải<br/>đếm open"]
    Q --> R1["')' tại chỉ số 4 khi open = 0<br/>removeRight = 1"]
    Q --> R2["Cuối chuỗi open = 0<br/>removeLeft = 0"]
    R1 --> B["Ngân sách: bỏ đúng 1 dấu ')'"]
    R2 --> B
```

Bước 2 là cây quyết định tại mỗi vị trí. Mỗi ký tự có tối đa hai nhánh, nhưng phần lớn nhánh bị cắt ngay:

```mermaid
flowchart TD
    C["Ký tự s[i]"] --> T{"Loại ký tự?"}
    T -- "chữ cái" --> K1["Chỉ giữ"]
    T -- "'('" --> L{"removeLeft > 0?"}
    L -- "có" --> L1["Thử bỏ, removeLeft - 1"]
    L --> L2["Thử giữ, balance + 1"]
    T -- "')'" --> RR{"removeRight > 0?"}
    RR -- "có" --> R1["Thử bỏ, removeRight - 1"]
    RR --> BAL{"balance > 0?"}
    BAL -- "có" --> R2["Thử giữ, balance - 1"]
    BAL -- "không" --> X(["Cắt nhánh giữ"])
```

Với ví dụ trên, ta phải bỏ đúng một trong ba dấu `)` ở vị trí 1, 3, 4. Bỏ dấu ở vị trí 1 cho `(())()`, bỏ ở vị trí 3 hoặc 4 đều cho `()()()`. Tập hợp giữ lại hai chuỗi.

### Các bước giải

1. Quét một lượt để tính `removeLeft` và `removeRight`.
2. Gọi `dfs(i, balance, rmLeft, rmRight)` với đường đi hiện tại:
   - nếu `i == n`: nhận đường đi khi `balance == 0` và hai ngân sách bằng 0;
   - nếu được phép, thử bỏ `s[i]` (giảm ngân sách tương ứng);
   - thử giữ `s[i]`, trừ trường hợp `)` khi `balance == 0`.
3. Trả về các chuỗi trong tập kết quả.

### Độ phức tạp

- **Thời gian:** xấu nhất O(2ⁿ · n), nhưng ngân sách xóa và điều kiện `balance` cắt gần hết nhánh trong thực tế.
- **Bộ nhớ:** O(n) cho đệ quy và đường đi, cộng với kết quả.

### Sau bài này bạn nên biết

- **Tính trước lượng tối thiểu rồi mới tìm kiếm**: biết chính xác cần xóa bao nhiêu biến bài "tìm tối thiểu" thành bài "liệt kê với ràng buộc cứng".
- Biến `balance` là cách kiểm tra ngoặc gọn nhất, và cũng là điều kiện cắt nhánh tự nhiên: tiền tố hợp lệ không bao giờ có `balance < 0`.
- Khi nhiều nhánh sinh cùng kết quả, dùng set; hoặc khéo hơn: chỉ cho phép bỏ ký tự đầu tiên trong một dãy ký tự giống nhau liên tiếp.
- BFS theo tầng là lời giải dự phòng tốt khi không tính được ngân sách: tầng đầu tiên có đáp án chính là mức tối thiểu.

### Bài nâng cao gợi ý

- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032): tìm đoạn ngoặc hợp lệ dài nhất, cùng ý tưởng đếm `balance` theo hai chiều.
- [1249. Minimum Remove to Make Valid Parentheses](07-ngan-xep.md#p1249): chỉ cần **một** chuỗi hợp lệ, giải tham lam bằng ngăn xếp trong O(n).
- [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921): chính bước 1 của bài này, đếm số ngoặc thiếu.
- [22. Generate Parentheses](#p0022): sinh mọi chuỗi ngoặc hợp lệ, luyện quay lui với cùng điều kiện cắt nhánh.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, Breadth-First Search, String)
- [1096. Brace Expansion II](#p1096) (Backtracking, Breadth-First Search, String)
- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking, String)
- [22. Generate Parentheses](#p0022) (Backtracking, String)
- [79. Word Search](#p0079) (Backtracking, String)
- [93. Restore IP Addresses](#p0093) (Backtracking, String)

---

## <a id="p0473"></a>473. Matchsticks to Square

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/matchsticks-to-square/) · [Lời giải 4 ngôn ngữ](../../medium/0473-matchsticks-to-square/) · **[▶ Xem hoạt hình](../../medium/0473-matchsticks-to-square/animation.html)**

### Bài toán hỏi gì

Cho độ dài các que diêm. Hỏi có thể dùng **tất cả** các que (không bẻ, mỗi que dùng đúng một lần) để xếp thành bốn cạnh của một hình vuông hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `makesquare(matchsticks: int[]) → bool`

```text
matchsticks = [1, 1, 2, 2, 2]
→ true

matchsticks = [3, 3, 3, 3, 4]
→ false

matchsticks = [5]
→ false
```

### Giải thích ví dụ

Tổng độ dài là `8` nên mỗi cạnh phải dài `2`. Ba que `2` làm ba cạnh, hai que `1` ghép thành cạnh thứ tư. Ở ví dụ thứ hai, mỗi cạnh phải dài `4` nhưng các que `3` không ghép được với nhau thành `4`.

### Giới hạn

- `1 ≤ matchsticks.length ≤ 15`
- `1 ≤ matchsticks[i] ≤ 10⁸`

### Cách nghĩ

- **Đổi bài toán:** mỗi cạnh phải dài đúng `tổng / 4`. Vậy câu hỏi là: có chia được các que thành **4 nhóm cùng tổng** `side` không?
- **Loại nhanh:** nếu tổng không chia hết cho 4, có ít hơn 4 que, hoặc một que dài hơn `side`, thì trả lời "không" ngay.
- **Ngây thơ:** thử gán mỗi que vào một trong 4 cạnh: 4¹⁵ ≈ 10⁹ cách. Quá nhiều nếu không cắt tỉa.
- **Cắt tỉa là trái tim của lời giải quay lui này:**
  1. **Que dài đặt trước.** Que dài có ít chỗ hợp lệ, nên nhánh sai bị phát hiện ngay gần gốc cây, cắt được cả cây con lớn bên dưới.
  2. **Không cạnh nào vượt `side`.**
  3. **Đối xứng:** nếu hai cạnh đang dài bằng nhau, đặt que vào cạnh nào cũng cho ra tình huống giống hệt. Chỉ thử cạnh đầu tiên trong nhóm bằng nhau. Đặc biệt, que đầu tiên chỉ được thử ở một cạnh rỗng thay vì bốn.
- Khi đặt xong mọi que mà không cạnh nào vượt `side`, bốn cạnh **tự động** bằng `side`, vì tổng của chúng bằng `4 · side`. Không cần kiểm tra lại ở cuối.
- Có một hướng khác là bitmask DP trên tập que đã dùng (O(2ⁿ · n)), cũng hợp với n ≤ 15. Quay lui có cắt tỉa thường nhanh hơn trong thực tế và dễ giải thích hơn.

### Kiến thức cần có trước

- Quay lui (backtracking): thử, đệ quy, hoàn tác.
- Bài chia tập thành hai phần bằng nhau [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416) để hiểu dạng "chia nhóm cùng tổng".

### Ý tưởng và sơ đồ

Quyết định tại mỗi que `i`:

```mermaid
flowchart TD
    S["place(i)"] --> D{"Đã đặt hết que?"}
    D -- "Có" --> OK(["Thành công"])
    D -- "Chưa" --> L["Thử cạnh s = 0..3"]
    L --> O{"sides[s] + que[i] > side?"}
    O -- "Có" --> NX["Bỏ qua, thử cạnh kế"]
    O -- "Không" --> E{"Có cạnh t < s<br/>dài bằng sides[s]?"}
    E -- "Có" --> NX
    E -- "Không" --> P["Đặt que vào cạnh s<br/>gọi place(i + 1)"]
    P -- "Thành công" --> OK
    P -- "Thất bại" --> U["Gỡ que ra"] --> NX
    NX --> L
    L -- "Hết cạnh" --> F(["Thất bại"])
```

Ví dụ `[1, 1, 2, 2, 2]`, tổng 8, `side = 2`. Sắp giảm dần: `[2, 2, 2, 1, 1]`:

```mermaid
flowchart LR
    A["Que 2 → cạnh 0<br/>[2,0,0,0]"] --> B["Que 2 → cạnh 1<br/>(cạnh 0 đầy)<br/>[2,2,0,0]"]
    B --> C["Que 2 → cạnh 2<br/>[2,2,2,0]"]
    C --> D["Que 1 → cạnh 3<br/>[2,2,2,1]"]
    D --> E(["Que 1 → cạnh 3<br/>[2,2,2,2]"])
```

Nhờ luật đối xứng, ở bước đầu ta không thử que 2 lần lượt vào bốn cạnh rỗng, mà chỉ thử một lần.

### Các bước giải

1. Tính tổng; nếu không chia hết cho 4 hoặc ít hơn 4 que thì trả về `false`. `side = tổng / 4`.
2. Sắp xếp giảm dần; nếu que dài nhất > `side` thì trả về `false`.
3. Quay lui `place(i)` với mảng `sides[4]`, áp dụng hai luật cắt tỉa ở trên.
4. Trả về `place(0)`.

### Độ phức tạp

- **Thời gian:** O(4ⁿ) trong trường hợp xấu nhất, nhưng cắt tỉa làm thực tế nhỏ hơn rất nhiều với n ≤ 15.
- **Bộ nhớ:** O(n) cho độ sâu đệ quy.

### Sau bài này bạn nên biết

- Quay lui nhanh hay chậm phụ thuộc gần như hoàn toàn vào **cắt tỉa**: thứ tự thử (lớn trước) và loại các nhánh **đối xứng**.
- Kiểm tra điều kiện cần (chia hết, que dài nhất) trước khi tìm kiếm.
- Trong C#, tổng các que có thể gần 1.5 · 10⁹; dùng `long` để chắc chắn không tràn khi cộng.
- Mẫu này tổng quát hóa thành "chia thành k nhóm cùng tổng".

### Bài nâng cao gợi ý

- [698. Partition to K Equal Sum Subsets](#p0698): tổng quát từ 4 cạnh lên k nhóm, cùng kỹ thuật cắt tỉa hoặc bitmask DP.
- [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416): hai nhóm cùng tổng, giải bằng DP balo vì giá trị nhỏ.
- [1723. Find Minimum Time to Finish All Jobs](#p1723): chia việc cho k người để tối thiểu hóa tải lớn nhất, quay lui với cắt tỉa tương tự.
- [2305. Fair Distribution of Cookies](#p2305): phiên bản nhỏ hơn của bài trên, tốt để luyện tập.

### Bài liên quan (cùng tag)

- [526. Beautiful Arrangement](#p0526) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [698. Partition to K Equal Sum Subsets](#p0698) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [996. Number of Squareful Arrays](#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p0491"></a>491. Non-decreasing Subsequences

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/non-decreasing-subsequences/) · [Lời giải 4 ngôn ngữ](../../medium/0491-non-decreasing-subsequences/) · **[▶ Xem hoạt hình](../../medium/0491-non-decreasing-subsequences/animation.html)**

### Bài toán hỏi gì

Liệt kê mọi dãy con (giữ nguyên thứ tự, không cần liền nhau) **khác nhau** của mảng có ít nhất hai phần tử và không bao giờ giảm. Thứ tự kết quả tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findSubsequences(nums: int[]) → int[][]`

```text
nums = [4, 6, 7, 7]
→ [[4, 6], [4, 6, 7], [4, 6, 7, 7], [4, 7], [4, 7, 7], [6, 7], [6, 7, 7], [7, 7]]

nums = [4, 4, 3, 2, 1]
→ [[4, 4]]

nums = [5]
→ []
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Mảng đã không giảm nên mọi cách chọn từ hai phần tử trở lên đều hợp lệ, chỉ cần bỏ các dãy trùng do có hai số `7`: 4 dãy dài 2, 3 dãy dài 3 và 1 dãy dài 4, tổng cộng 8 dãy. Ở ví dụ thứ hai, sau hai số `4` mảng giảm dần nên chỉ có `[4, 4]`.

### Giới hạn

- `1 ≤ nums.length ≤ 15`
- `-100 ≤ nums[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** sinh cả 2ⁿ dãy con, lọc dãy không giảm, rồi bỏ trùng bằng tập băm chứa tuple. Đúng, nhưng sinh rất nhiều bản trùng rồi mới bỏ.
- **Quay lui tự nhiên:** xây dãy từng phần tử; ở mỗi bước chọn phần tử tiếp theo trong các vị trí phía sau, miễn là không nhỏ hơn phần tử cuối của dãy đang xây. Mỗi nút của cây quay lui (có ≥ 2 phần tử) là một đáp án.
- **Trùng lặp đến từ đâu?** Khi ở cùng một nút, ta chọn **cùng một giá trị** cho cùng một vị trí của dãy từ hai chỉ số khác nhau. Ví dụ `[4, 7, 7]`: từ `[4]`, chọn 7 ở chỉ số 1 hay chỉ số 2 đều cho `[4, 7]`.
- Ở [90. Subsets II](#p0090) ta sắp xếp để các giá trị bằng nhau đứng cạnh nhau rồi bỏ qua. **Ở đây không được sắp xếp**, vì thứ tự là bản chất của dãy con.
- **Mở khóa:** mỗi tầng đệ quy giữ một tập `used` riêng ghi các giá trị đã thử cho vị trí hiện tại. Gặp lại giá trị đó ở tầng này thì bỏ qua. Chọn chỉ số **đầu tiên** của một giá trị là đủ, vì nó để lại nhiều lựa chọn phía sau nhất.

### Kiến thức cần có trước

- Quay lui sinh tập con / tổ hợp ([78. Subsets](#p0078), [90. Subsets II](#p0090)).
- Tập băm để kiểm tra "đã gặp chưa".

### Ý tưởng và sơ đồ

Cây quay lui với `nums = [4, 7, 7]` (nhánh gạch là nhánh bị `used` chặn):

```mermaid
flowchart TD
    R["[]"] --> A["[4]"]
    R --> B["[7] (chỉ số 1)"]
    R -.-> X1["7 ở chỉ số 2: đã dùng ở tầng này"]
    A --> A1["[4,7] ghi nhận"]
    A -.-> X2["7 ở chỉ số 2: đã dùng"]
    A1 --> A2["[4,7,7] ghi nhận"]
    B --> B1["[7,7] ghi nhận"]
```

Quyết định tại mỗi chỉ số `i` trong một tầng:

```mermaid
flowchart LR
    S["xét nums[i]"] --> Q1{"nums[i] < phần tử cuối?"}
    Q1 -- "Có" --> SK["Bỏ qua"]
    Q1 -- "Không" --> Q2{"nums[i] có trong used?"}
    Q2 -- "Có" --> SK
    Q2 -- "Không" --> GO["thêm vào used,<br/>đẩy vào dãy, đệ quy i + 1, gỡ ra"]
```

### Các bước giải

1. Hàm `backtrack(start)`: nếu dãy đang xây dài ≥ 2, lưu một bản sao.
2. Tạo tập rỗng `used` cho tầng này.
3. Với `i` từ `start`: bỏ qua nếu `nums[i]` nhỏ hơn phần tử cuối hoặc đã có trong `used`; ngược lại thêm vào `used`, đẩy vào dãy, gọi `backtrack(i + 1)`, rồi gỡ ra.
4. Gọi `backtrack(0)`.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n) trường hợp xấu nhất: tối đa 2ⁿ dãy con, mỗi dãy sao chép O(n).
- **Bộ nhớ:** O(n) cho đệ quy và dãy đang xây (chưa kể kết quả).

### Sau bài này bạn nên biết

- Hai cách khử trùng trong quay lui: **sắp xếp + bỏ qua phần tử kề bằng nhau** (khi thứ tự không quan trọng) và **tập `used` theo từng tầng** (khi không được sắp xếp).
- Tập `used` phải là **cục bộ của tầng**, không phải toàn cục: cùng giá trị vẫn được dùng ở tầng sâu hơn (như `[7, 7]`).
- Ghi nhận đáp án ở **mọi nút** chứ không chỉ ở lá khi bài hỏi mọi dãy con.

### Bài nâng cao gợi ý

- [90. Subsets II](#p0090): khử trùng tập con bằng sắp xếp, đối chiếu với cách dùng `used` ở đây.
- [47. Permutations II](#p0047): hoán vị có phần tử trùng, cũng phải khử trùng theo tầng.
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): thay vì liệt kê, chỉ hỏi độ dài dãy tăng dài nhất, giải bằng DP hoặc chặt nhị phân.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, Hash Table)
- [996. Number of Squareful Arrays](#p0996) (Array, Backtracking, Bit Manipulation, Hash Table)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Array, Backtracking, Bit Manipulation, Hash Table)
- [1655. Distribute Repeating Integers](10-quy-hoach-dong.md#p1655) (Array, Backtracking, Bit Manipulation, Hash Table)
- [37. Sudoku Solver](#p0037) (Array, Backtracking, Hash Table)
- [78. Subsets](#p0078) (Array, Backtracking, Bit Manipulation)

---

## <a id="p0526"></a>526. Beautiful Arrangement

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/beautiful-arrangement/) · [Lời giải 4 ngôn ngữ](../../medium/0526-beautiful-arrangement/) · **[▶ Xem hoạt hình](../../medium/0526-beautiful-arrangement/animation.html)**

### Bài toán hỏi gì

Đếm số cách xếp các số `1..n` vào `n` vị trí (đánh số từ 1) sao cho ở mọi vị trí `i`, số đặt ở đó chia hết cho `i` hoặc `i` chia hết cho nó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countArrangement(n: int) → int`

```text
n = 2
→ 2

n = 1
→ 1

n = 3
→ 3
```

### Giải thích ví dụ

Ở ví dụ thứ ba, có ba cách xếp hợp lệ: `[1, 2, 3]`, `[2, 1, 3]` và `[3, 2, 1]`. Ba cách còn lại đều hỏng: `[1, 3, 2]` và `[2, 3, 1]` đặt số 3 ở vị trí 2, còn `[3, 1, 2]` đặt số 2 ở vị trí 3, là các cặp không chia hết cho nhau.

### Giới hạn

- `1 ≤ n ≤ 15`

### Cách nghĩ

- **Vét cạn:** sinh mọi hoán vị (n! cách, với n = 15 là khoảng 1,3 nghìn tỷ) rồi kiểm tra. Không khả thi.
- **Quay lui có cắt tỉa:** điền vị trí 1, 2, 3... và chỉ thử những số hợp lệ ở vị trí hiện tại. Điều kiện chia hết loại bỏ rất nhiều nhánh, nên với n ≤ 15 cách này đã chạy được. Nhưng vẫn còn lãng phí: cùng một tình huống được giải lại nhiều lần.
- Câu hỏi mở khóa: *"Khi đã điền xong `p` vị trí đầu, phần còn lại phụ thuộc vào điều gì?"* Chỉ phụ thuộc vào **tập các số đã dùng**, không phụ thuộc thứ tự chúng được đặt. Vị trí tiếp theo luôn là `p + 1`, với `p` bằng số phần tử của tập.
- Ví dụ: đặt `[1, 2]` hay `[2, 1]` vào hai vị trí đầu đều để lại cùng một bài toán con: xếp `{3, ..., n}` vào vị trí `3..n`. Quay lui giải bài con này hai lần; DP chỉ giải một lần.
- Tập con của `n` phần tử biểu diễn bằng **bitmask** `n` bit, có 2ⁿ trạng thái (với n = 15 là 32768). Đây là **DP trên tập con** (bitmask DP).
- Thêm một bit luôn làm mặt nạ lớn hơn, nên duyệt mặt nạ theo thứ tự tăng dần là đúng thứ tự tính.

### Kiến thức cần có trước

- Sinh hoán vị bằng quay lui: [46. Permutations](#p0046).
- Thao tác bit: bật bit `1 << k`, kiểm tra `mask & bit`, đếm số bit 1 (popcount).

### Ý tưởng và sơ đồ

Nhiều nhánh quay lui hội tụ về cùng một trạng thái (n = 3):

```mermaid
flowchart TD
    E["mask = {} (vị trí 1)"] --> A["{1} (vị trí 2)"]
    E --> B["{2} (vị trí 2)"]
    E --> C["{3} (vị trí 2)"]
    A -- "đặt 2 ở vị trí 2" --> AB["{1, 2} (vị trí 3)"]
    B -- "đặt 1 ở vị trí 2" --> AB
    C -- "đặt 1 ở vị trí 2" --> AC["{1, 3} (vị trí 3)"]
    AB -- "đặt 3 ở vị trí 3" --> F["{1, 2, 3}"]
    AC -- "chỉ còn số 2, mà 2 và 3<br/>không chia hết nhau" --> X(["Bế tắc"])
```

Trạng thái `{1, 2}` được tới bằng hai đường, nên `dp[{1,2}] = 2`, rồi truyền tiếp một lần duy nhất. Với n = 3 có thêm cách `[3, 2, 1]` đi qua `{2, 3}`, tổng cộng 3 cách.

Quy tắc chuyển trạng thái:

```mermaid
flowchart LR
    M["dp[mask]<br/>pos = popcount(mask) + 1"] --> K{"số k chưa dùng và<br/>k % pos == 0 hoặc pos % k == 0?"}
    K -- "Có" --> N["dp[mask | bit(k)] += dp[mask]"]
    K -- "Không" --> S["bỏ qua k"]
```

### Các bước giải

1. Mảng `dp` kích thước 2ⁿ, `dp[0] = 1`.
2. Duyệt `mask` từ 0 đến 2ⁿ - 1; bỏ qua nếu `dp[mask] == 0`.
3. `pos = popcount(mask) + 1`.
4. Với mỗi số `k` chưa có trong `mask` thỏa điều kiện chia hết với `pos`, cộng `dp[mask]` vào `dp[mask | (1 << (k-1))]`.
5. Trả về `dp[2ⁿ - 1]`.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n), mỗi trạng thái thử n số.
- **Bộ nhớ:** O(2ⁿ).

### Sau bài này bạn nên biết

- Dấu hiệu của **bitmask DP**: n nhỏ (khoảng ≤ 20), và trạng thái là "đã dùng những phần tử nào" chứ không cần thứ tự.
- Khi quay lui giải lặp lại cùng một bài con, hãy tìm **trạng thái tối thiểu** để ghi nhớ.
- Vị trí hiện tại suy ra từ popcount, không cần lưu riêng.
- Quay lui có cắt tỉa cũng qua được bài này; bitmask DP ổn định hơn khi điều kiện cắt tỉa yếu.

### Bài nâng cao gợi ý

- [667. Beautiful Arrangement II](05-toan-va-bit.md#p0667): tên giống nhưng là bài xây dựng trực tiếp, không cần tìm kiếm.
- [698. Partition to K Equal Sum Subsets](#p0698): bitmask DP / quay lui trên tập các phần tử đã dùng.
- [847. Shortest Path Visiting All Nodes](14-do-thi-bfs-dfs.md#p0847): BFS trên trạng thái (đỉnh, tập đã thăm), mở rộng của bitmask.
- [46. Permutations](#p0046): hoán vị bằng quay lui, nền tảng cho cách vét cạn có cắt tỉa.

### Bài liên quan (cùng tag)

- [473. Matchsticks to Square](#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [698. Partition to K Equal Sum Subsets](#p0698) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [996. Number of Squareful Arrays](#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p0698"></a>698. Partition to K Equal Sum Subsets

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Memoization, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-to-k-equal-sum-subsets/) · [Lời giải 4 ngôn ngữ](../../medium/0698-partition-to-k-equal-sum-subsets/) · **[▶ Xem hoạt hình](../../medium/0698-partition-to-k-equal-sum-subsets/animation.html)**

### Bài toán hỏi gì

Cho một mảng tối đa 16 số dương và số `k`. Hỏi có thể chia **toàn bộ** các số thành `k` nhóm có tổng bằng nhau hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canPartitionKSubsets(nums: int[], k: int) → bool`

```text
nums = [4, 3, 2, 3, 5, 2, 1], k = 4
→ true

nums = [1, 2, 3, 4], k = 3
→ false

nums = [5], k = 1
→ true
```

### Giải thích ví dụ

Tổng các số là 20, chia 4 nhóm thì mỗi nhóm phải có tổng 5. Chia được thành `[5]`, `[4, 1]`, `[3, 2]`, `[3, 2]`. Ở ví dụ thứ hai, tổng 10 không chia hết cho 3 nên cho `false`.

### Giới hạn

- `1 ≤ k ≤ nums.length ≤ 16`
- `1 ≤ nums[i] ≤ 10⁴`
- Số lần xuất hiện của mỗi phần tử nằm trong khoảng `[1, 4]`

### Cách nghĩ

- **Điều kiện cần:** tổng phải chia hết cho `k`, mỗi nhóm có tổng `target = total / k`, và không số nào được lớn hơn `target`. Hai kiểm tra này loại nhanh nhiều trường hợp.
- **Quay lui ngây thơ:** đặt lần lượt từng số vào một trong `k` "thùng". Có tới `k^n` cách, cần nhiều mẹo cắt tỉa (sắp giảm dần, bỏ qua thùng có cùng mức đầy) mới chạy kịp, và thời gian khó đoán.
- **Câu hỏi then chốt:** nếu ta **lấp đầy từng thùng một**, theo thứ tự, thì trạng thái hiện tại cần những gì? Chỉ cần biết **tập các số đã dùng**. Từ tập đó suy ra được ngay mọi thứ khác: tổng các số đã dùng là `s`, số thùng đã đầy là `s / target`, thùng đang lấp có mức `s % target`.
- Với n ≤ 16, tập các số đã dùng là một **bitmask** trong 2¹⁶ = 65536 trạng thái. Ta lưu `fill[mask]` = mức của thùng đang lấp, hoặc -1 nếu không thể đạt tới tập này mà không có thùng nào bị tràn.
- Chuyển trạng thái: từ `mask` đạt được, thêm một số chưa dùng nếu nó **vừa chỗ trống** `target - fill[mask]`. Nếu thùng đầy đúng, mức quay về 0 và bắt đầu thùng mới (phép `% target` làm việc này tự động).
- Đáp án là có khi trạng thái "dùng hết" đạt được (khi đó mức là 0, mọi thùng đều đầy).
- **Cắt tỉa nhỏ:** sắp xếp tăng dần; khi một số không vừa thì mọi số sau cũng không vừa, dừng vòng trong.

### Kiến thức cần có trước

- Thao tác bitmask: kiểm tra, bật bit, duyệt mọi tập con.
- Bài một chiều đơn giản hơn: [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416) (k = 2).
- Ý tưởng DP trên tập con (xem [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691)).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 3, 4]` (đã sắp), `k = 2`, `target = 5`. Một đường đi qua các trạng thái:

```mermaid
flowchart LR
    S["mask 0000<br/>fill 0"] -- "thêm 1" --> A["0001<br/>fill 1"]
    A -- "thêm 4" --> B["1001<br/>fill 5 % 5 = 0<br/>(thùng 1 đầy)"]
    B -- "thêm 2" --> C["1011<br/>fill 2"]
    C -- "thêm 3" --> D["1111<br/>fill 0"]
    D --> OK(["Dùng hết, fill = 0: có thể chia"])
```

Thử thêm một số vào một trạng thái:

```mermaid
flowchart TD
    M["mask đạt được, room = target - fill[mask]"] --> L["Duyệt nums[i] tăng dần, bỏ qua số đã dùng"]
    L --> Q{"nums[i] > room?"}
    Q -- "Có" --> BR(["Dừng: các số sau còn lớn hơn"])
    Q -- "Không" --> SET["fill[mask | bit i] =<br/>(fill[mask] + nums[i]) % target"]
    SET --> L
```

### Các bước giải

1. Nếu `total % k != 0` hoặc số lớn nhất vượt `target`, trả về sai.
2. Sắp xếp tăng dần; `fill[0] = 0`, mọi mask khác là -1.
3. Duyệt `mask` tăng dần, bỏ qua mask chưa đạt; với mỗi số chưa dùng vừa chỗ trống, gán `fill` cho mask mới nếu chưa gán.
4. Trả về `fill[toàn bộ] == 0`.

### Độ phức tạp

- **Thời gian:** O(n · 2ⁿ): mỗi trạng thái thử tối đa n số.
- **Bộ nhớ:** O(2ⁿ) cho mảng `fill`.

### Sau bài này bạn nên biết

- Khi các nhóm là **không phân biệt**, hãy lấp từng nhóm theo thứ tự; trạng thái khi đó chỉ còn là "tập đã dùng".
- Nhiều thông tin tưởng cần lưu (số thùng đầy, mức hiện tại) thực ra **suy ra được** từ tập đã dùng; nhận ra điều này giúp trạng thái gọn.
- Phép `% target` là cách gọn để "đóng thùng và mở thùng mới".
- Giới hạn n ≤ 16 là lời gợi ý rõ ràng cho DP bitmask O(n · 2ⁿ).

### Bài nâng cao gợi ý

- [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416): trường hợp k = 2, giải bằng DP tổng con.
- [473. Matchsticks to Square](#p0473): chính là bài này với k = 4.
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691): DP bitmask theo tập vị trí đã phủ.
- [847. Shortest Path Visiting All Nodes](14-do-thi-bfs-dfs.md#p0847): bitmask kết hợp BFS trên đồ thị.

### Bài liên quan (cùng tag)

- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Memoization)
- [473. Matchsticks to Square](#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](#p0526) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [996. Number of Squareful Arrays](#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p0756"></a>756. Pyramid Transition Matrix

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/pyramid-transition-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/0756-pyramid-transition-matrix/) · **[▶ Xem hoạt hình](../../medium/0756-pyramid-transition-matrix/animation.html)**

### Bài toán hỏi gì

Xếp một kim tự tháp bằng các khối màu (chữ cái): mỗi khối nằm trên hai khối kề nhau ở hàng dưới, và chỉ một số bộ ba (trái, phải, trên) được phép. Cho hàng đáy, hỏi có xếp được tới đỉnh (một khối duy nhất) hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pyramidTransition(bottom: string, allowed: string[]) → bool`

```text
bottom = "BCD", allowed = ["BCC", "CDE", "CEA", "FFF"]
→ true

bottom = "AAAA", allowed = ["AAB", "AAC", "BCD", "BBE", "DEF"]
→ false

bottom = "AB", allowed = ["ABC"]
→ true
```

### Giải thích ví dụ

Trên cặp `BC` đặt `C` (theo `"BCC"`), trên cặp `CD` đặt `E` (theo `"CDE"`), được hàng hai là `CE`. Trên `CE` đặt `A` (theo `"CEA"`) là tới đỉnh, nên kết quả là `true`.

### Giới hạn

- `2 ≤ bottom.length ≤ 6`
- `0 ≤ allowed.length ≤ 216`
- `allowed[i].length = 3`
- Các chữ cái trong mọi chuỗi đầu vào thuộc tập `{'A', 'B', 'C', 'D', 'E', 'F'}`
- Các giá trị trong `allowed` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** với hàng đáy dài `n`, thử mọi cách chọn khối cho từng vị trí của mọi hàng phía trên. Số tổ hợp tăng theo hàm mũ của tổng số ô, quá nhiều nếu không cắt tỉa.
- **Cấu trúc bài toán:** hàng trên chỉ phụ thuộc vào hàng ngay dưới nó. Nói cách khác, **trạng thái** của bài toán chỉ là "hàng hiện tại là chuỗi gì". Hai cách xây khác nhau mà cùng tạo ra một hàng thì phần còn lại của bài toán giống hệt nhau.
- Đây là dấu hiệu của **quay lui có ghi nhớ**: thử từng hàng kế tiếp bằng DFS, và nhớ các hàng đã chứng minh là ngõ cụt để không bao giờ thử lại.
- **Tiền xử lý:** gom các bộ ba được phép theo cặp đáy, ví dụ `"AB" → ['C', 'D']`. Khi xây hàng kế tiếp, tại mỗi cặp kề nhau ta chỉ duyệt danh sách đỉnh hợp lệ, và nếu một cặp không có đỉnh nào thì nhánh đó dừng ngay.
- Hai tầng đệ quy lồng nhau: tầng ngoài đi lên từng hàng, tầng trong chọn từng khối trong một hàng. Hàng có tối đa 6 chữ cái A–F nên số hàng khác nhau là hữu hạn và nhỏ, bộ nhớ ghi nhớ rất hiệu quả.

### Kiến thức cần có trước

- Quay lui (backtracking): chọn, đệ quy, hoàn tác. Xem [46. Permutations](#p0046) và [79. Word Search](#p0079).
- Bảng băm để gom nhóm và tập hợp để ghi nhớ trạng thái.
- Ý tưởng ghi nhớ kết quả theo trạng thái như trong [139. Word Break](10-quy-hoach-dong.md#p0139).

### Ý tưởng và sơ đồ

Ví dụ đáy `"BCD"`, các bộ ba cho phép: `BCC`, `CDE`, `CEA`, `FFF`.

```mermaid
flowchart TD
    R0["Hàng 'BCD'"] --> P1{"Cặp BC → ?"}
    P1 -- "C" --> P2{"Cặp CD → ?"}
    P2 -- "E" --> R1["Hàng 'CE'"]
    R1 --> P3{"Cặp CE → ?"}
    P3 -- "A" --> R2(["Hàng 'A': tới đỉnh"])
```

Khi một hàng thất bại, nó vào tập `failed`. Lần sau, dù được tạo ra từ một con đường khác, ta trả lời "không" ngay:

```mermaid
flowchart LR
    X["Gọi solve(row)"] --> L{"Độ dài 1?"}
    L -- "Có" --> T(["true"])
    L -- "Không" --> F{"row trong failed?"}
    F -- "Có" --> N(["false"])
    F -- "Không" --> B["Thử mọi hàng kế tiếp<br/>bằng DFS từng khối"]
    B -- "Có hàng giải được" --> T
    B -- "Không hàng nào" --> S["Thêm row vào failed"] --> N
```

### Các bước giải

1. Tạo bảng `tops`: cặp hai chữ → danh sách chữ được đặt lên trên.
2. `solve(row)`: nếu `row` dài 1 thì trả về đúng; nếu `row` nằm trong `failed` thì trả về sai.
3. Dựng hàng kế tiếp bằng đệ quy `build(i)`: tại cặp `row[i..i+1]`, thử từng đỉnh hợp lệ, nối vào hàng mới, đi tiếp `i + 1`; khi đủ độ dài thì gọi `solve` cho hàng mới.
4. Nếu không hàng kế tiếp nào giải được, thêm `row` vào `failed` và trả về sai.

### Độ phức tạp

- **Thời gian:** hàm mũ theo độ dài đáy trong trường hợp xấu nhất (một hàng dài `m` có tới 6^(m-1) hàng kế tiếp), nhưng nhờ ghi nhớ mỗi hàng chỉ được mở rộng một lần và đáy dài tối đa 6 nên vẫn nhanh.
- **Bộ nhớ:** số hàng được ghi nhớ cộng độ sâu đệ quy O(n).

### Sau bài này bạn nên biết

- Hãy hỏi "trạng thái tối thiểu quyết định phần còn lại là gì?". Ở đây là chuỗi hàng hiện tại, không phải đường đi tạo ra nó. Có trạng thái gọn thì ghi nhớ được.
- Chỉ cần ghi nhớ các trạng thái **thất bại**: khi gặp trạng thái thành công ta dừng toàn bộ tìm kiếm ngay.
- Tiền xử lý dữ liệu thành dạng tra cứu (cặp → danh sách đỉnh) giúp cắt tỉa sớm: cặp không có đỉnh làm nhánh chết ngay lập tức.
- Nhớ hoàn tác (`pop`) sau mỗi lựa chọn khi dùng chung một danh sách tạm.

### Bài nâng cao gợi ý

- [698. Partition to K Equal Sum Subsets](#p0698): quay lui với ghi nhớ theo trạng thái bitmask.
- [403. Frog Jump](10-quy-hoach-dong.md#p0403): DFS có ghi nhớ trên trạng thái (vị trí, bước nhảy cuối).
- [473. Matchsticks to Square](#p0473): quay lui chia nhóm, cắt tỉa và ghi nhớ trạng thái.
- [118. Pascal's Triangle](10-quy-hoach-dong.md#p0118): dựng tam giác Pascal từng hàng, hàng sau chỉ phụ thuộc hàng trước, nhưng không có lựa chọn nên không cần quay lui.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Backtracking, Bit Manipulation, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Backtracking, Bit Manipulation, Hash Table, String)
- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking, Hash Table, String)
- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Hash Table, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Table, String)

---

## <a id="p0784"></a>784. Letter Case Permutation

**Độ khó:** Trung bình · **Tag:** String, Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/letter-case-permutation/) · [Lời giải 4 ngôn ngữ](../../medium/0784-letter-case-permutation/) · **[▶ Xem hoạt hình](../../medium/0784-letter-case-permutation/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi gồm chữ cái và chữ số. Liệt kê mọi chuỗi có thể có khi mỗi chữ cái được tự do chọn viết hoa hay viết thường (chữ số giữ nguyên). Thứ tự kết quả không quan trọng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `letterCasePermutation(s: string) → string[]`

```text
s = "a1b2"
→ ["a1b2", "a1B2", "A1b2", "A1B2"]

s = "3z4"
→ ["3z4", "3Z4"]

s = "12345"
→ ["12345"]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

`"a1b2"` có hai chữ cái là `a` và `b`, mỗi chữ có 2 lựa chọn viết hoa hoặc viết thường, nên có `2 · 2 = 4` chuỗi. Hai chữ số 1 và 2 không đổi. Với `"12345"` không có chữ cái nào nên chỉ có một chuỗi.

### Giới hạn

- `1 ≤ s.length ≤ 12`
- `s` gồm chữ cái tiếng Anh viết thường, chữ cái tiếng Anh viết hoa và chữ số

### Cách nghĩ

- **Đếm trước:** mỗi chữ cái là một lựa chọn hai khả năng, độc lập với nhau; chữ số không có lựa chọn. Với L chữ cái, có đúng **2^L** kết quả. Kết quả đã lớn cỡ hàm mũ, nên không thuật toán nào nhanh hơn kích thước đầu ra; việc cần làm là sinh chúng gọn gàng.
- Đây là bài **liệt kê tổ hợp** kinh điển, có ba cách nhìn tương đương:
  1. **Quay lui (DFS):** đi từng vị trí, gặp chữ cái thì rẽ hai nhánh, gặp chữ số thì đi thẳng; tới cuối chuỗi thì ghi kết quả.
  2. **Mở rộng theo tầng (BFS):** giữ danh sách mọi tiền tố đã sinh; mỗi ký tự mới nối vào mọi tiền tố (chữ cái làm danh sách gấp đôi). Đây là cách repo chọn vì không cần đệ quy.
  3. **Mặt nạ bit:** mỗi số từ 0 đến 2^L - 1 mô tả một cách chọn hoa/thường cho L chữ cái.
- Cả ba đều là cùng một cây quyết định nhị phân, chỉ khác thứ tự duyệt.

### Kiến thức cần có trước

- Quay lui sinh tập con: [78. Subsets](#p0078).
- Sinh tổ hợp từ các lựa chọn cho từng vị trí: [17. Letter Combinations of a Phone Number](#p0017).
- Chuyển chữ hoa/thường và kiểm tra một ký tự có phải chữ cái.

### Ý tưởng và sơ đồ

Cây quyết định cho `"a1b2"`:

```mermaid
flowchart TD
    R["''"] --> A1["a"]
    R --> A2["A"]
    A1 --> B1["a1"]
    A2 --> B2["A1"]
    B1 --> C1["a1b"]
    B1 --> C2["a1B"]
    B2 --> C3["A1b"]
    B2 --> C4["A1B"]
    C1 --> D1(["a1b2"])
    C2 --> D2(["a1B2"])
    C3 --> D3(["A1b2"])
    C4 --> D4(["A1B2"])
```

Cách mở rộng theo tầng xử lý từng ký tự cho cả danh sách:

```mermaid
flowchart LR
    S["['']"] -- "a: gấp đôi" --> T1["[a, A]"]
    T1 -- "1: nối thêm" --> T2["[a1, A1]"]
    T2 -- "b: gấp đôi" --> T3["[a1b, a1B, A1b, A1B]"]
    T3 -- "2: nối thêm" --> T4(["4 chuỗi kết quả"])
```

### Các bước giải

1. Bắt đầu với danh sách chỉ chứa chuỗi rỗng.
2. Với mỗi ký tự `ch`: nếu là chữ cái, thay mỗi tiền tố `p` bằng hai chuỗi `p + thường(ch)` và `p + hoa(ch)`; nếu là chữ số, nối `ch` vào mỗi tiền tố.
3. Trả về danh sách.

### Độ phức tạp

- **Thời gian:** O(2^L · n): có tối đa 2^L chuỗi, mỗi chuỗi dài n.
- **Bộ nhớ:** O(2^L · n) cho kết quả (không tránh được vì phải trả về hết).

### Sau bài này bạn nên biết

- Bài "liệt kê mọi khả năng" có độ phức tạp chặn dưới bởi **kích thước đầu ra**; hãy đếm trước để biết bao nhiêu là chấp nhận được.
- Quay lui, mở rộng theo tầng và mặt nạ bit là ba cách duyệt **cùng một cây quyết định**.
- Bẫy nhỏ: gọi đổi hoa/thường trên chữ số vẫn trả về chính nó; nếu không kiểm tra chữ cái mà cứ thêm cả hai phiên bản thì sẽ sinh kết quả trùng lặp.
- Mẹo bit: trong ASCII, chữ hoa và chữ thường chỉ khác nhau ở bit 5 (giá trị 32), nên `ch ^ 32` đổi hoa thường.

### Bài nâng cao gợi ý

- [78. Subsets](#p0078): sinh mọi tập con, cùng cây quyết định "chọn hay không".
- [17. Letter Combinations of a Phone Number](#p0017): mỗi vị trí có 3-4 lựa chọn thay vì 2.
- [22. Generate Parentheses](#p0022): quay lui có điều kiện cắt nhánh (số ngoặc mở và đóng).

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Backtracking, Bit Manipulation, String)
- [756. Pyramid Transition Matrix](#p0756) (Backtracking, Bit Manipulation, String)
- [1239. Maximum Length of a Concatenated String with Unique Characters](#p1239) (Backtracking, Bit Manipulation, String)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Backtracking, Bit Manipulation, String)
- [2002. Maximum Product of the Length of Two Palindromic Subsequences](04-xu-ly-chuoi.md#p2002) (Backtracking, Bit Manipulation, String)
- [3211. Generate Binary Strings Without Adjacent Zeros](#p3211) (Backtracking, Bit Manipulation, String)

---

## <a id="p0949"></a>949. Largest Time for Given Digits

**Độ khó:** Trung bình · **Tag:** Array, String, Backtracking, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-time-for-given-digits/) · [Lời giải 4 ngôn ngữ](../../medium/0949-largest-time-for-given-digits/) · **[▶ Xem hoạt hình](../../medium/0949-largest-time-for-given-digits/animation.html)**

### Bài toán hỏi gì

Cho bốn chữ số. Sắp chúng (mỗi chữ số dùng đúng một lần) thành thời điểm hợp lệ muộn nhất theo định dạng 24 giờ `HH:MM`. Nếu không có cách nào hợp lệ thì trả về chuỗi rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestTimeFromDigits(arr: int[]) → string`

```text
arr = [1, 2, 3, 4]
→ "23:41"

arr = [5, 5, 5, 5]
→ ""

arr = [0, 0, 0, 0]
→ "00:00"
```

### Giải thích ví dụ

Giờ muộn nhất ghép được từ 1, 2, 3, 4 là 23, vì 24 trở lên không hợp lệ. Hai chữ số còn lại là 1 và 4, xếp thành phút lớn nhất là 41, nên kết quả là `"23:41"`.

### Giới hạn

- `arr.length = 4`
- `0 ≤ arr[i] ≤ 9`

### Cách nghĩ

- **Cám dỗ tham lam:** chọn chữ số lớn nhất có thể cho vị trí đầu của giờ, rồi lớn nhất cho vị trí thứ hai, cứ thế. Cách này sai: với `[2, 0, 6, 6]`, chọn `2` rồi `0` cho giờ thì phút còn lại là `66`, không hợp lệ; trong khi `06:26` là đáp án đúng. Một lựa chọn tốt ở đầu có thể làm hỏng phần sau.
- **Quan sát quyết định:** chỉ có 4! = 24 cách sắp xếp. Với không gian nhỏ như vậy, **liệt kê hết** vừa đơn giản vừa chắc chắn đúng, không cần chứng minh gì thêm.
- **So sánh cho gọn:** quy mỗi thời điểm về số phút kể từ 00:00 (`giờ × 60 + phút`). "Muộn nhất" trở thành "số lớn nhất", tránh phải so sánh chuỗi.
- Mẹo chọn chỉ số thứ tư: bốn chỉ số `0 + 1 + 2 + 3 = 6`, nên chỉ số còn lại là `6 - i - j - k`.

### Kiến thức cần có trước

- Sinh hoán vị ([46. Permutations](#p0046)) hoặc ba vòng lặp lồng với điều kiện khác nhau.
- Định dạng số có đệm số 0 (`02d`, `padStart`, `D2`).
- Nhận biết khi nào **vét cạn** là lời giải tốt nhất: không gian tìm kiếm là hằng số.

### Ý tưởng và sơ đồ

Mỗi hoán vị đi qua cùng một bộ lọc:

```mermaid
flowchart TD
    P["Hoán vị (a, b, c, d)"] --> H["giờ = 10a + b<br/>phút = 10c + d"]
    H --> Q{"giờ < 24 và phút < 60?"}
    Q -- "Không" --> SKIP["Bỏ qua"]
    Q -- "Có" --> M["best = max(best, giờ × 60 + phút)"]
```

Ví dụ `[2, 0, 6, 6]` cho thấy vì sao tham lam thất bại:

```mermaid
flowchart LR
    G["Tham lam: giờ 20"] --> G2["phút 66: không hợp lệ"]
    G2 --> X(["Bế tắc"])
    V["Vét cạn: thử cả 24 cách"] --> V2["loại 20:66, 26:06, 06:62...<br/>chỉ còn 06:26 hợp lệ"]
    V2 --> OK(["06:26"])
```

### Các bước giải

1. `best = -1`.
2. Duyệt mọi bộ chỉ số khác nhau `i, j, k`; chỉ số thứ tư `m = 6 - i - j - k`.
3. Tính giờ và phút; nếu hợp lệ thì cập nhật `best` bằng số phút.
4. Nếu `best < 0` trả về `""`, ngược lại định dạng `HH:MM` với đệm số 0.

### Độ phức tạp

- **Thời gian:** O(1), tối đa 64 bộ chỉ số (24 bộ hợp lệ).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi nghĩ thuật toán thông minh, hãy **đếm không gian tìm kiếm**. Nếu nó nhỏ, vét cạn là lời giải đúng và dễ kiểm chứng nhất.
- Tham lam theo từng chữ số dễ sai khi ràng buộc giữa các phần (giờ và phút) phụ thuộc nhau.
- Chuẩn hóa đại lượng (thời gian → số phút) giúp so sánh và lấy cực trị đơn giản.

### Bài nâng cao gợi ý

- [46. Permutations](#p0046): sinh mọi hoán vị, nền tảng cho việc liệt kê.
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539): cũng quy thời gian về phút, rồi sắp xếp để so sánh.
- [1736. Latest Time by Replacing Hidden Digits](04-xu-ly-chuoi.md#p1736): tìm thời điểm muộn nhất nhưng ở đây tham lam theo vị trí lại đúng; so sánh để hiểu khi nào tham lam an toàn.

### Bài liên quan (cùng tag)

- [3799. Word Squares II](#p3799) (Array, Backtracking, Enumeration, String)
- [79. Word Search](#p0079) (Array, Backtracking, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, String)
- [212. Word Search II](16-cay-tien-to-trie.md#p0212) (Array, Backtracking, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, String)
- [816. Ambiguous Coordinates](04-xu-ly-chuoi.md#p0816) (Backtracking, Enumeration, String)

---

## <a id="p0967"></a>967. Numbers With Same Consecutive Differences

**Độ khó:** Trung bình · **Tag:** Backtracking, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/numbers-with-same-consecutive-differences/) · [Lời giải 4 ngôn ngữ](../../medium/0967-numbers-with-same-consecutive-differences/) · **[▶ Xem hoạt hình](../../medium/0967-numbers-with-same-consecutive-differences/animation.html)**

### Bài toán hỏi gì

Liệt kê mọi số có đúng `n` chữ số (không có số 0 đứng đầu) mà hai chữ số liền nhau bất kỳ đều chênh lệch nhau đúng `k`. Thứ tự kết quả không quan trọng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numsSameConsecDiff(n: int, k: int) → int[]`

```text
n = 3, k = 7
→ [181, 292, 707, 818, 929]

n = 2, k = 1
→ [10, 12, 21, 23, 32, 34, 43, 45, 54, 56, 65, 67, 76, 78, 87, 89, 98]

n = 2, k = 0
→ [11, 22, 33, 44, 55, 66, 77, 88, 99]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Các cặp chữ số chênh nhau 7 là 0 và 7, 1 và 8, 2 và 9. Số ba chữ số phải đi qua lại trong một cặp, nên có 181, 818, 292, 929 và 707. Số `070` bị loại vì có số 0 đứng đầu.

### Giới hạn

- `2 ≤ n ≤ 9`
- `0 ≤ k ≤ 9`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi số có `n` chữ số và kiểm tra. Có tới 9·10^(n-1) số, với n = 9 là gần một tỷ, quá chậm.
- **Câu hỏi then chốt:** một số hợp lệ được quyết định bởi những lựa chọn nào? Chữ số đầu (1 đến 9), rồi mỗi chữ số sau chỉ có **tối đa hai** khả năng: `cuối - k` hoặc `cuối + k`, miễn nằm trong 0..9. Không gian lời giải là một **cây lựa chọn** nhỏ, không phải toàn bộ các số.
- Vậy hãy **sinh trực tiếp** thay vì lọc: BFS theo độ dài, mỗi tầng nối thêm một chữ số vào mọi số của tầng trước. (Quay lui DFS cũng được, cùng một cây.)
- **Cạm bẫy:** khi `k = 0`, hai lựa chọn `cuối - k` và `cuối + k` trùng nhau; nếu không xử lý, mỗi số bị sinh hai lần và kết quả có phần tử trùng.

### Kiến thức cần có trước

- Sinh tổ hợp bằng quay lui hoặc BFS ([17. Letter Combinations of a Phone Number](#p0017)).
- Lấy chữ số cuối bằng `num % 10`, nối chữ số bằng `num * 10 + d`.

### Ý tưởng và sơ đồ

Cây sinh số với `n = 3`, `k = 7` (chỉ vẽ các nhánh sống sót):

```mermaid
flowchart TD
    R["Bắt đầu"] --> A1["1"] --> B1["18"] --> C1["181"]
    R --> A2["2"] --> B2["29"] --> C2["292"]
    R --> A7["7"] --> B7["70"] --> C7["707"]
    R --> A8["8"] --> B8["81"] --> C8["818"]
    R --> A9["9"] --> B9["92"] --> C9["929"]
    R --> A3["3, 4, 5, 6"] --> X["Không có chữ số tiếp theo<br/>(cuối ± 7 ra ngoài 0..9)"]
```

Quy tắc mở rộng một số:

```mermaid
flowchart LR
    N["Số num, chữ số cuối d"] --> Q{"k = 0?"}
    Q -- "Có" --> O1["Chỉ thử d"]
    Q -- "Không" --> O2["Thử d - k và d + k"]
    O1 --> V["Giữ chữ số trong 0..9<br/>thêm num * 10 + chữ số"]
    O2 --> V
```

### Các bước giải

1. Tầng đầu: `[1, 2, ..., 9]`.
2. Lặp `n - 1` lần: với mỗi số, lấy chữ số cuối `d`, với mỗi chữ số khác nhau `e` trong `{d - k, d + k}` thuộc 0..9, thêm `num * 10 + e` vào tầng mới.
3. Trả về tầng cuối cùng.

### Độ phức tạp

- **Thời gian:** O(9 · 2^(n-1)) trong trường hợp xấu nhất, bằng kích thước đầu ra; mỗi số sinh ra trong O(1).
- **Bộ nhớ:** O(9 · 2^(n-1)) cho các tầng.

### Sau bài này bạn nên biết

- **Sinh thay vì lọc**: khi ràng buộc chỉ phụ thuộc vào phần tử trước, hãy dựng lời giải từng bước để chỉ đi qua các ứng viên hợp lệ.
- BFS theo tầng hợp với bài "mọi đối tượng có đúng độ dài n": tầng thứ n chính là đáp án.
- Luôn kiểm tra trường hợp hai lựa chọn trùng nhau (`k = 0`) để tránh trùng lặp.
- Không có số 0 đứng đầu: chỉ cần bắt đầu tầng đầu từ 1.

### Bài nâng cao gợi ý

- [17. Letter Combinations of a Phone Number](#p0017): sinh tổ hợp theo từng vị trí, khung quay lui cơ bản.
- [22. Generate Parentheses](#p0022): sinh chuỗi với ràng buộc phụ thuộc vào trạng thái hiện tại.
- [1291. Sequential Digits](05-toan-va-bit.md#p1291): sinh trực tiếp các số có chữ số tăng liên tiếp thay vì duyệt cả khoảng.

### Bài liên quan (cùng tag)

- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, Breadth-First Search)
- [301. Remove Invalid Parentheses](#p0301) (Backtracking, Breadth-First Search)
- [773. Sliding Puzzle](14-do-thi-bfs-dfs.md#p0773) (Backtracking, Breadth-First Search)
- [797. All Paths From Source to Target](14-do-thi-bfs-dfs.md#p0797) (Backtracking, Breadth-First Search)
- [1096. Brace Expansion II](#p1096) (Backtracking, Breadth-First Search)
- [3376. Minimum Time to Break Locks I](10-quy-hoach-dong.md#p3376) (Backtracking, Breadth-First Search)

---

## <a id="p0980"></a>980. Unique Paths III

**Độ khó:** Khó · **Tag:** Array, Backtracking, Bit Manipulation, Matrix, Hamiltonian Path · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-paths-iii/) · [Lời giải 4 ngôn ngữ](../../hard/0980-unique-paths-iii/) · **[▶ Xem hoạt hình](../../hard/0980-unique-paths-iii/animation.html)**

### Bài toán hỏi gì

Trên một lưới nhỏ có một ô xuất phát, một ô đích, các ô trống và các ô tường. Đếm số đường đi theo bốn hướng từ ô xuất phát tới ô đích, **đi qua mọi ô không phải tường đúng một lần**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `uniquePathsIII(grid: int[][]) → int`

```text
grid = [[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 2, -1]]
→ 2

grid = [[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 2]]
→ 4

grid = [[0, 1], [2, 0]]
→ 0
```

### Giải thích ví dụ

Có 2 đường phủ hết 11 ô không phải tường. Đường thứ nhất đi hết hàng trên sang phải, xuống hàng giữa đi ngược về trái, rồi xuống hàng dưới đi sang phải tới đích. Đường thứ hai đi xuống hết cột đầu, sang phải một ô, đi lên hết cột thứ hai, sang phải tới góc trên, xuống hàng giữa, sang trái một ô rồi xuống đích.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 20`
- `1 ≤ m * n ≤ 20`
- `-1 ≤ grid[i][j] ≤ 2`
- Có đúng một ô xuất phát và một ô đích

### Cách nghĩ

- **Bản chất:** đây là đếm **đường đi Hamilton** trên đồ thị lưới, một bài toán không có lời giải đa thức tổng quát. Nhưng lưới có tối đa 20 ô, nên **vét cạn bằng quay lui** là đúng hướng; đừng tốn công tìm công thức.
- **Ba câu hỏi cần trả lời cho quay lui:**
  1. *Khi nào một đường đi là hợp lệ?* Khi tới ô đích **và** đã đi hết mọi ô cần đi. Ta đếm trước tổng số ô không phải tường (`todo`, gồm cả ô xuất phát và ô đích) rồi mang theo số ô còn phải đi; tới đích mà số đó bằng 1 (chỉ còn chính ô đích) thì hợp lệ.
  2. *Làm sao không đi lại ô cũ?* Đánh dấu ô hiện tại thành tường khi đi sâu, **khôi phục** khi quay ra. Đây là mẫu "chọn – khám phá – bỏ chọn".
  3. *Ô đích có được đi xuyên qua không?* Không: tới đích là dừng, dù hợp lệ hay không.
- **Cắt tỉa tự nhiên:** đánh dấu ô đã đi bằng giá trị tường khiến điều kiện "không phải tường" vừa chặn biên vừa chặn ô đã thăm. Với lưới nhỏ như vậy không cần cắt tỉa phức tạp hơn. Nếu lưới lớn hơn, ta sẽ nghĩ tới quy hoạch động trên bitmask (trạng thái = ô hiện tại + tập ô đã đi), đúng như nhãn "Bit Manipulation" gợi ý.

### Kiến thức cần có trước

- Quay lui (backtracking) với đánh dấu và khôi phục, như [79. Word Search](#p0079).
- Duyệt lưới bốn hướng và kiểm tra biên.
- Đếm đường đi trên lưới cơ bản: [62. Unique Paths](10-quy-hoach-dong.md#p0062), [63. Unique Paths II](10-quy-hoach-dong.md#p0063).

### Ý tưởng và sơ đồ

Khung của hàm `dfs(r, c, left)`, với `left` là số ô còn phải đi tính cả ô `(r, c)`:

```mermaid
flowchart TD
    S["dfs(r, c, left)"] --> Q{"(r, c) là đích?"}
    Q -- "Có" --> Q2{"left = 1?"}
    Q2 -- "Có" --> ONE(["trả 1"])
    Q2 -- "Không" --> ZERO(["trả 0"])
    Q -- "Không" --> M["Đánh dấu (r, c) là tường"]
    M --> N["Cộng dfs(ô kề, left - 1)<br/>cho mỗi ô kề hợp lệ"]
    N --> U["Khôi phục (r, c)"]
    U --> RET(["trả tổng"])
```

Ví dụ lưới 2 × 2 `[[1, 0], [0, 2]]` (xuất phát góc trên trái, đích góc dưới phải), `todo = 4`:

```mermaid
flowchart LR
    S["(0,0) left 4"] --> A["(0,1) left 3"]
    S --> B["(1,0) left 3"]
    A --> A1["(1,1) đích, left 2<br/>còn sót ô: 0"]
    B --> B1["(1,1) đích, left 2<br/>còn sót ô: 0"]
```

Cả hai nhánh đều tới đích quá sớm nên đáp án là 0. Ở lưới 3 × 4 của ví dụ đầu, cây tìm kiếm lớn hơn nhiều nhưng logic y hệt.

### Các bước giải

1. Quét lưới: tìm ô xuất phát, đếm `todo` = số ô khác tường.
2. Gọi `dfs(xuất phát, todo)`.
3. Trong `dfs`: nếu ở ô đích thì trả 1 khi `left = 1`, ngược lại 0.
4. Nếu không: đánh dấu ô là tường, cộng kết quả `dfs` của các ô kề nằm trong lưới và không phải tường với `left - 1`, khôi phục ô, trả tổng.

### Độ phức tạp

- **Thời gian:** O(3^k) trong trường hợp xấu nhất với `k` ô trống (mỗi bước có tối đa 3 hướng mới); `k ≤ 20` nên vẫn nhanh.
- **Bộ nhớ:** O(k) cho độ sâu đệ quy.

### Sau bài này bạn nên biết

- Nhận ra khi nào bài toán là **NP-khó nhưng kích thước nhỏ**: khi đó quay lui là lời giải đúng, không phải lời giải "lười".
- Đếm trước số bước cần đi giúp kiểm tra "đã thăm hết chưa" trong O(1) thay vì quét lại lưới.
- Dùng chính lưới làm tập "đã thăm" và luôn **khôi phục** sau khi quay lui; quên khôi phục là lỗi phổ biến nhất.
- Lưới lớn hơn thì chuyển sang quy hoạch động bitmask `dp[mask][ô]`.

### Bài nâng cao gợi ý

- [62. Unique Paths](10-quy-hoach-dong.md#p0062): đếm đường đi trên lưới khi chỉ được đi phải/xuống, giải bằng quy hoạch động.
- [79. Word Search](#p0079): quay lui trên lưới với đánh dấu và khôi phục.
- [847. Shortest Path Visiting All Nodes](14-do-thi-bfs-dfs.md#p0847): thăm mọi đỉnh của đồ thị, giải bằng BFS trên trạng thái (đỉnh, bitmask).

### Bài liên quan (cùng tag)

- [2397. Maximum Rows Covered by Columns](#p2397) (Array, Backtracking, Bit Manipulation, Matrix)
- [2850. Minimum Moves to Spread Stones Over Grid](#p2850) (Array, Backtracking, Bit Manipulation, Matrix)
- [37. Sudoku Solver](#p0037) (Array, Backtracking, Matrix)
- [78. Subsets](#p0078) (Array, Backtracking, Bit Manipulation)
- [79. Word Search](#p0079) (Array, Backtracking, Matrix)
- [90. Subsets II](#p0090) (Array, Backtracking, Bit Manipulation)

---

## <a id="p0996"></a>996. Number of Squareful Arrays

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-squareful-arrays/) · [Lời giải 4 ngôn ngữ](../../hard/0996-number-of-squareful-arrays/) · **[▶ Xem hoạt hình](../../hard/0996-number-of-squareful-arrays/animation.html)**

### Bài toán hỏi gì

Đếm số cách sắp xếp **khác nhau** của một mảng (tối đa 12 số, có thể trùng) sao cho mọi cặp số đứng cạnh nhau có tổng là số chính phương. Hai cách sắp nhìn giống hệt nhau chỉ tính một lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numSquarefulPerms(nums: int[]) → int`

```text
nums = [1, 17, 8]
→ 2

nums = [2, 2, 2]
→ 1

nums = [1]
→ 1
```

### Giải thích ví dụ

Ta có `1 + 8 = 9` và `8 + 17 = 25` là số chính phương, còn `1 + 17 = 18` thì không. Vì thế 1 và 17 không được đứng cạnh nhau, số 8 phải ở giữa: chỉ có `[1, 8, 17]` và `[17, 8, 1]`.

### Giới hạn

- `1 ≤ nums.length ≤ 12`
- `0 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị (12! ≈ 4,8·10^8), kiểm tra từng cái, rồi bỏ trùng bằng tập hợp. Quá chậm và tốn bộ nhớ.
- **Quan sát 1, cắt tỉa sớm:** ràng buộc chỉ liên quan tới **hai số kề nhau**. Khi dựng hoán vị từ trái sang phải, ta kiểm tra được ngay cặp mới khi đặt một số. Cặp sai thì cắt bỏ **cả cây con** phía sau. Vì số chính phương thưa, phần lớn nhánh chết rất sớm.
- **Quan sát 2, chống đếm trùng:** đây là bài "hoán vị có phần tử trùng" ([47. Permutations II](#p0047)) cộng thêm ràng buộc. Mẹo chuẩn: sắp xếp mảng, và với các bản sao bằng nhau, **chỉ cho phép dùng bản sao `i` khi bản sao `i − 1` đã được dùng**. Điều này cố định thứ tự sử dụng các bản sao, nên mỗi hoán vị khác nhau sinh ra đúng một lần.
- Một góc nhìn khác: dựng đồ thị nối hai chỉ số nếu tổng là chính phương, rồi đếm **đường đi Hamilton** bằng quy hoạch động bitmask O(2^n·n²), cuối cùng chia cho giai thừa số lần lặp của mỗi giá trị. Quay lui có cắt tỉa thì gọn hơn và đủ nhanh với n ≤ 12.

### Kiến thức cần có trước

- Quay lui sinh hoán vị ([46. Permutations](#p0046)) và hoán vị có phần tử trùng ([47. Permutations II](#p0047)).
- Kiểm tra số chính phương bằng căn bậc hai nguyên.
- Chú ý tràn số: tổng hai số tới 10^9 vượt `int` 32 bit.

### Ý tưởng và sơ đồ

Ví dụ `[1, 17, 8]`: đồ thị "tổng chính phương" (1+8 = 9, 8+17 = 25, 1+17 = 18 không chính phương):

```mermaid
flowchart LR
    A["1"] --- B["8"]
    B --- C["17"]
```

Chỉ có các đường đi qua đủ 3 đỉnh: `1-8-17` và `17-8-1`, đáp án 2.

Cây quay lui với `[2, 2, 2]` (sau sắp xếp, các bản sao là 2a, 2b, 2c). Quy tắc chống trùng loại mọi nhánh dùng bản sao sau trước bản sao trước:

```mermaid
flowchart TD
    R["Chỗ trống đầu tiên"] --> A["2a"]
    R -. "bỏ: 2a chưa dùng" .-> X1["2b"]
    R -. "bỏ: 2b chưa dùng" .-> X2["2c"]
    A --> B["2b (2+2 = 4 ✓)"]
    A -. "bỏ: 2b chưa dùng" .-> X3["2c"]
    B --> C["2c (2+2 = 4 ✓)"]
    C --> D(["1 hoán vị"])
```

### Các bước giải

1. Sắp xếp mảng, tạo mảng cờ `used`.
2. Hàm `build(prev, placed)`: nếu `placed == n` trả 1.
3. Với mỗi chỉ số `i` chưa dùng: bỏ qua nếu `nums[i] == nums[i−1]` và `i − 1` chưa dùng; bỏ qua nếu đã có số trước và `prev + nums[i]` không chính phương.
4. Đánh dấu, gọi đệ quy, bỏ đánh dấu; cộng dồn kết quả.
5. Trả `build(0, 0)`.

### Độ phức tạp

- **Thời gian:** O(n!) trong trường hợp xấu nhất về lý thuyết, nhưng cắt tỉa loại gần hết nhánh; với n ≤ 12 chạy rất nhanh.
- **Bộ nhớ:** O(n) cho đệ quy và cờ.

### Sau bài này bạn nên biết

- **Kiểm tra ràng buộc ngay khi đặt phần tử** thay vì đợi hoán vị hoàn chỉnh.
- Mẹo "sắp xếp + chỉ dùng bản sao khi bản trước đã dùng" là cách chuẩn để sinh mỗi hoán vị khác nhau một lần.
- Kiểm tra chính phương: `r = isqrt(x)` rồi so `r*r == x`; với số thực, làm tròn trước khi so để tránh sai số.
- Dùng `long` trong C# cho tổng hai số lớn.
- Bài này cũng là ví dụ về đếm đường đi Hamilton; khi n lớn hơn một chút, quy hoạch động bitmask là lựa chọn an toàn hơn.

### Bài nâng cao gợi ý

- [47. Permutations II](#p0047): hoán vị có phần tử trùng, nền tảng của mẹo chống trùng.
- [980. Unique Paths III](#p0980): đếm đường đi qua mọi ô đúng một lần, quay lui có cắt tỉa.
- [847. Shortest Path Visiting All Nodes](14-do-thi-bfs-dfs.md#p0847): quy hoạch động / BFS trên trạng thái bitmask.
- [526. Beautiful Arrangement](#p0526): đếm hoán vị thỏa ràng buộc theo vị trí, quay lui hoặc bitmask DP.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table, Math)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1655. Distribute Repeating Integers](10-quy-hoach-dong.md#p1655) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Math)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table, Math)

---

## <a id="p1079"></a>1079. Letter Tile Possibilities

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Backtracking, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/letter-tile-possibilities/) · [Lời giải 4 ngôn ngữ](../../medium/1079-letter-tile-possibilities/) · **[▶ Xem hoạt hình](../../medium/1079-letter-tile-possibilities/animation.html)**

### Bài toán hỏi gì

Có một số viên gạch, mỗi viên in một chữ cái in hoa (có thể trùng chữ). Đếm số chuỗi **khác nhau, khác rỗng** có thể xếp ra bằng cách chọn một số viên và sắp chúng thành hàng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numTilePossibilities(tiles: string) → int`

```text
tiles = "AAB"
→ 8

tiles = "AAABBC"
→ 188

tiles = "V"
→ 1
```

### Giải thích ví dụ

Có 2 chuỗi dài 1 là `A`, `B`; 3 chuỗi dài 2 là `AA`, `AB`, `BA`; và 3 chuỗi dài 3 là `AAB`, `ABA`, `BAA`. Tổng cộng `2 + 3 + 3 = 8`. Hai viên `A` giống hệt nhau nên đổi chỗ chúng không tạo ra chuỗi mới.

### Giới hạn

- `1 ≤ tiles.length ≤ 7`
- `tiles` chỉ gồm chữ cái tiếng Anh viết hoa

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị của mọi tập con các viên gạch rồi bỏ vào tập hợp để khử trùng. Đúng, nhưng sinh ra rất nhiều bản sao: với `"AAAAAAA"` có hàng nghìn cách sắp nhưng chỉ 7 chuỗi khác nhau.
- **Gốc của bản sao:** hai viên `A` là hai *vật* khác nhau nhưng cho cùng một *chữ*. Nếu ta rẽ nhánh theo **viên gạch**, đổi chỗ hai viên `A` sinh ra cùng một chuỗi hai lần.
- **Câu hỏi mở khóa:** điều ta thật sự chọn ở mỗi vị trí là gì? Là **một chữ cái** còn viên. Vậy đếm số viên theo từng chữ, và ở mỗi bước chỉ rẽ nhánh theo các chữ khác nhau còn lại. Hai nhánh khác chữ thì cho chuỗi khác nhau, nên không bao giờ sinh trùng và không cần tập hợp.
- **Đếm thay vì liệt kê:** mỗi lần đặt thêm một chữ, ta có đúng một chuỗi mới (tiền tố hiện tại), cộng với mọi chuỗi dài hơn mở rộng từ nó. Đó là công thức `1 + dfs()`.

### Kiến thức cần có trước

- Quay lui (backtracking): chọn, đệ quy, hoàn tác.
- Đếm tần suất bằng mảng 26 phần tử.
- Kỹ thuật khử trùng khi sinh hoán vị có phần tử lặp như trong [47. Permutations II](#p0047).

### Ý tưởng và sơ đồ

Cây quay lui cho `"AAB"` (đếm: A=2, B=1). Mỗi nút là một chuỗi khác nhau:

```mermaid
flowchart TD
    R["(rỗng)<br/>A:2 B:1"] --> A["A"]
    R --> B["B"]
    A --> AA["AA"]
    A --> AB["AB"]
    AA --> AAB["AAB"]
    AB --> ABA["ABA"]
    B --> BA["BA"]
    BA --> BAA["BAA"]
```

Có 8 nút khác gốc, đúng bằng đáp án 8. Thử so với cách rẽ nhánh theo viên gạch:

```mermaid
flowchart LR
    T["Rẽ nhánh theo viên gạch"] --> T1["A₁ rồi A₂"]
    T --> T2["A₂ rồi A₁"]
    T1 --> S["cùng chuỗi 'AA'<br/>bị đếm hai lần"]
    T2 --> S
    C["Rẽ nhánh theo chữ cái"] --> C1["A (còn 1) rồi A (còn 0)"]
    C1 --> S2["'AA' đúng một lần"]
```

### Các bước giải

1. Đếm số viên của từng chữ vào mảng `counts[26]`.
2. `dfs()`: `total = 0`; với mỗi chữ `c` có `counts[c] > 0`: giảm `counts[c]`, cộng `1 + dfs()` vào `total`, rồi tăng lại `counts[c]`.
3. Trả về `dfs()`.

### Độ phức tạp

- **Thời gian:** O(S × 26) với S là số chuỗi khác nhau; tối đa 13 699 chuỗi khi có 7 chữ đều khác nhau.
- **Bộ nhớ:** O(n) cho độ sâu đệ quy cộng 26 bộ đếm.

### Sau bài này bạn nên biết

- Khi đầu vào có phần tử lặp, hãy **rẽ nhánh theo giá trị** (qua bảng đếm), không theo vị trí: bản sao biến mất từ gốc.
- Mỗi nút của cây quay lui có thể tự là một lời giải; đếm nút (`1 + ...`) thay vì chỉ đếm lá.
- Có thể giải bằng tổ hợp (chọn bội số mỗi chữ rồi tính số hoán vị đa tập), nhưng với n ≤ 7 quay lui gọn và khó sai hơn.

### Bài nâng cao gợi ý

- [47. Permutations II](#p0047): hoán vị khác nhau của mảng có phần tử lặp, cùng mẹo khử trùng.
- [90. Subsets II](#p0090): tập con khác nhau khi có phần tử lặp.
- [40. Combination Sum II](#p0040): tổ hợp có tổng cho trước, mỗi phần tử dùng một lần, tránh lặp tổ hợp.
- [996. Number of Squareful Arrays](#p0996): hoán vị có lặp kèm ràng buộc giữa hai phần tử kề nhau.

### Bài liên quan (cùng tag)

- [1255. Maximum Score Words Formed by Letters](#p1255) (Backtracking, Counting, Hash Table, String)
- [2014. Longest Subsequence Repeated k Times](04-xu-ly-chuoi.md#p2014) (Backtracking, Counting, Hash Table, String)
- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking, Hash Table, String)
- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Hash Table, String)
- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, Hash Table, String)

---

## <a id="p1096"></a>1096. Brace Expansion II

**Độ khó:** Khó · **Tag:** Hash Table, String, Backtracking, Stack, Breadth-First Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/brace-expansion-ii/) · [Lời giải 4 ngôn ngữ](../../hard/1096-brace-expansion-ii/) · **[▶ Xem hoạt hình](../../hard/1096-brace-expansion-ii/animation.html)**

### Bài toán hỏi gì

Một biểu thức gồm chữ thường, dấu ngoặc nhọn và dấu phẩy mô tả một **tập từ**: dấu phẩy trong ngoặc nghĩa là "hoặc bên này hoặc bên kia" (hợp), hai phần viết liền nhau nghĩa là "mỗi từ của phần đầu ghép với mỗi từ của phần sau" (tích). Trả về các từ khác nhau, đã sắp xếp.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `braceExpansionII(expression: string) → string[]`

```text
expression = "{a,b}{c,{d,e}}"
→ ["ac", "ad", "ae", "bc", "bd", "be"]

expression = "{{a,z},a{b,c},{ab,z}}"
→ ["a", "ab", "ac", "z"]

expression = "a"
→ ["a"]
```

### Giải thích ví dụ

Phần `{c,{d,e}}` là tập `c, d, e`. Ghép mỗi từ trong `{a,b}` với mỗi từ của tập này được `2 * 3 = 6` từ: `ac`, `ad`, `ae`, `bc`, `bd`, `be`.

### Giới hạn

- `1 ≤ expression.length ≤ 60`
- `expression[i]` là `'{'`, `'}'`, `','` hoặc chữ cái tiếng Anh viết thường
- `expression` đã cho biểu diễn một tập từ theo đúng ngữ pháp nêu trong đề

### Cách nghĩ

- **Ngây thơ:** tìm cặp ngoặc trong cùng rồi bung dần ra bằng thao tác chuỗi. Dễ rối vì ngoặc lồng nhau và vì phép ghép áp dụng cho cả nhóm, không chỉ từng ký tự.
- **Câu hỏi mở khóa:** biểu thức này giống cái gì quen thuộc? Có hai phép toán: hợp (dấu phẩy) và tích (viết liền nhau), cộng thêm ngoặc. Dấu phẩy "lỏng" hơn phép viết liền: trong `a{b,c},d`, phép ghép `a{b,c}` được thực hiện trước rồi mới hợp với `d`. Đây chính là quan hệ giữa `+` và `×` trong biểu thức số học, chỉ khác là các "số" là **tập từ**.
- Khi đã thấy đây là một **ngữ pháp**, công cụ tự nhiên là **phân tích cú pháp đệ quy xuống (recursive descent)**: mỗi quy tắc ngữ pháp là một hàm, dùng chung một con trỏ vị trí.
  - `union := concat (',' concat)*`
  - `concat := part part ...`, với `part` là một chữ cái hoặc `'{' union '}'`
- **Dùng tập hợp làm giá trị trả về** giải quyết trùng lặp ngay tại chỗ: `{a,a}` cho `{"a"}`, và `{a,ab}{b,bb}` sinh `"abb"` hai lần nhưng chỉ giữ một.
- Phép tích bắt đầu từ `{""}` (phần tử đơn vị của phép ghép), giống như tích số bắt đầu từ 1.

### Kiến thức cần có trước

- Đệ quy và phân tích biểu thức có ngoặc, như trong [224. Basic Calculator](07-ngan-xep.md#p0224) hoặc [394. Decode String](07-ngan-xep.md#p0394).
- Tập hợp (set): hợp, khử trùng.
- Tích Descartes của hai tập chuỗi, như việc ghép chữ trong [17. Letter Combinations of a Phone Number](#p0017).

### Ý tưởng và sơ đồ

Cây phân tích của `{a,b}{c,{d,e}}`:

```mermaid
flowchart TD
    U["union"] --> C["concat"]
    C --> P1["part: { union }"]
    C --> P2["part: { union }"]
    P1 --> A["a"]
    P1 --> B["b"]
    P2 --> CC["c"]
    P2 --> P3["part: { union }"]
    P3 --> D["d"]
    P3 --> E["e"]
```

Giá trị đi ngược lên cây:

```mermaid
flowchart LR
    X["{a, b}"] --> M["tích"]
    Y["{c} ∪ {d, e} = {c, d, e}"] --> M
    M --> R(["{ac, ad, ae, bc, bd, be}"])
```

Luồng của hai hàm phân tích:

```mermaid
flowchart TD
    PU["parseUnion: kết quả = ∅"] --> PC["Gọi parseConcat, hợp vào kết quả"]
    PC --> Q{"Ký tự kế là ','?"}
    Q -- "Có" --> SK["Bỏ qua ','"] --> PC
    Q -- "Không" --> RU(["Trả tập hợp"])
    PS["parseConcat: kết quả = {''}"] --> L{"Ký tự kế là ',' / '}' / hết?"}
    L -- "Có" --> RC(["Trả tập tích"])
    L -- "'{'" --> IN["Bỏ '{', gọi parseUnion, bỏ '}'"] --> MUL["Kết quả = tích với phần vừa đọc"]
    L -- "chữ cái" --> CH["Phần = {chữ đó}"] --> MUL
    MUL --> L
```

### Các bước giải

1. Giữ một con trỏ `pos` dùng chung.
2. `parseUnion`: lặp gọi `parseConcat` và hợp kết quả; tiếp tục khi gặp dấu phẩy (bỏ qua nó).
3. `parseConcat`: bắt đầu với `{""}`; khi ký tự kế không phải `,`, `}` hay hết chuỗi: nếu là `{` thì bỏ qua, gọi `parseUnion`, bỏ qua `}`; nếu là chữ cái thì lấy tập một phần tử. Thay kết quả bằng mọi phép ghép `a + b`.
4. Gọi `parseUnion` cho cả biểu thức, sắp xếp kết quả.

### Độ phức tạp

- **Thời gian:** tỉ lệ với tổng độ dài các từ trung gian, bị chặn bởi (số từ kết quả × độ dài biểu thức); rất nhỏ với giới hạn 60 ký tự.
- **Bộ nhớ:** cùng bậc, cho các tập trung gian và ngăn xếp đệ quy theo độ sâu ngoặc.

### Sau bài này bạn nên biết

- Khi đề mô tả một "ngôn ngữ" có phép toán và ngoặc, hãy **viết ngữ pháp ra trước**, xác định phép nào ưu tiên, rồi mỗi quy tắc thành một hàm.
- Phần tử đơn vị (`{""}` cho phép ghép, `∅` cho phép hợp) giúp vòng lặp không cần xử lý riêng phần tử đầu.
- Trả về tập hợp thay vì danh sách để khử trùng tự nhiên; sắp xếp chỉ một lần ở cuối.
- Cùng khung phân tích này dùng được cho máy tính biểu thức, giải mã chuỗi lồng nhau, đọc JSON.

### Bài nâng cao gợi ý

- [17. Letter Combinations of a Phone Number](#p0017): tích Descartes của các nhóm chữ, phiên bản không có ngoặc lồng.
- [394. Decode String](07-ngan-xep.md#p0394): ngoặc lồng nhau với phép lặp, giải bằng ngăn xếp hoặc đệ quy.
- [224. Basic Calculator](07-ngan-xep.md#p0224): phân tích biểu thức có ngoặc và dấu, cùng tư duy ưu tiên phép toán.
- [22. Generate Parentheses](#p0022): sinh mọi chuỗi ngoặc hợp lệ, góc nhìn ngược lại (sinh thay vì phân tích).

### Bài liên quan (cùng tag)

- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, Breadth-First Search, Hash Table, String)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Breadth-First Search, Hash Table, Sorting, String)
- [726. Number of Atoms](04-xu-ly-chuoi.md#p0726) (Hash Table, Sorting, Stack, String)
- [1202. Smallest String With Swaps](14-do-thi-bfs-dfs.md#p1202) (Breadth-First Search, Hash Table, Sorting, String)
- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking, Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, Sorting, String)

---

## <a id="p1219"></a>1219. Path with Maximum Gold

**Độ khó:** Trung bình · **Tag:** Array, Backtracking, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/path-with-maximum-gold/) · [Lời giải 4 ngôn ngữ](../../medium/1219-path-with-maximum-gold/) · **[▶ Xem hoạt hình](../../medium/1219-path-with-maximum-gold/animation.html)**

### Bài toán hỏi gì

Một lưới chứa lượng vàng ở mỗi ô, ô bằng 0 thì không được bước vào. Bắt đầu từ một ô có vàng bất kỳ, đi lên/xuống/trái/phải qua các ô có vàng, không đi lại ô cũ, nhặt hết vàng trên đường. Hỏi tổng vàng lớn nhất có thể nhặt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getMaximumGold(grid: int[][]) → int`

```text
grid = [[0, 6, 0], [5, 8, 7], [0, 9, 0]]
→ 24

grid = [[1, 0, 7], [2, 0, 6], [3, 4, 5], [0, 3, 0], [9, 0, 20]]
→ 28

grid = [[0]]
→ 0
```

### Giải thích ví dụ

Bắt đầu từ ô 9, đi lên ô 8 rồi sang phải ô 7, nhặt được `9 + 8 + 7 = 24`. Mọi ô có vàng khác đều chỉ nối với nhau qua ô 8, nên mỗi đường chỉ lấy được ô 8 và hai ô quanh nó, và 9 với 7 là hai ô lớn nhất.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m, n ≤ 15`
- `0 ≤ grid[i][j] ≤ 100`
- Có tối đa 25 ô chứa vàng

### Cách nghĩ

- **Nhận dạng:** đây là bài tìm **đường đi đơn dài nhất** (theo tổng trọng số) trên đồ thị lưới. Bài toán này nói chung là NP-khó, không có thuật toán đa thức đẹp đẽ nào. Vậy đừng tìm mẹo tham lam hay DP: ràng buộc nhỏ chính là gợi ý.
- **Đọc ràng buộc:** lưới tối đa 15×15 nhưng **tối đa 25 ô có vàng**. Con số nhỏ như vậy là lời mời gọi **vét cạn bằng quay lui (backtracking)**.
- **Vì sao DP không hợp?** Tổng vàng tốt nhất từ một ô phụ thuộc vào *những ô nào đã đi qua* (không được quay lại). Trạng thái thật sự là (ô hiện tại, tập ô đã dùng), quá lớn để ghi nhớ; nhưng số đường đi thực tế bị giới hạn chặt bởi 25 ô.
- **Kỹ thuật đánh dấu tại chỗ:** thay vì một mảng `visited` riêng, tạm gán ô đang đứng về 0 (giống như ô trống), đệ quy, rồi trả lại giá trị cũ khi quay về. Đây là mẫu "làm - đệ quy - hoàn tác" của quay lui.

### Kiến thức cần có trước

- DFS trên lưới 4 hướng, kiểm tra biên.
- Quay lui với đánh dấu và hoàn tác, như trong [79. Word Search](#p0079) (Word Search).

### Ý tưởng và sơ đồ

Hàm `dfs(r, c)` trả về số vàng lớn nhất nhặt được khi đang đứng ở `(r, c)`, tính cả ô này, với điều kiện các ô trên đường hiện tại đã bị "khóa". Thử `dfs` từ mọi ô có vàng và lấy max.

Với lưới mẫu `[[0,6,0],[5,8,7],[0,9,0]]`, bắt đầu từ ô 9 cho đường tốt nhất 9 → 8 → 7 = 24. Một phần cây đệ quy từ ô 9:

```mermaid
flowchart TD
    S["dfs(9): khóa ô 9"] --> A["dfs(8): khóa ô 8"]
    A --> B["dfs(6)<br/>không còn lối đi<br/>trả 6"]
    A --> C["dfs(5)<br/>trả 5"]
    A --> D["dfs(7)<br/>trả 7"]
    B --> M["8 + max(6, 5, 7) = 15"]
    C --> M
    D --> M
    M --> R(["9 + 15 = 24<br/>mở khóa ô 9 khi quay về"])
```

Vòng đời của một ô trong một lần gọi:

```mermaid
stateDiagram-v2
    [*] --> CoVang: ô còn vàng
    CoVang --> DaKhoa: vào dfs, gán grid = 0
    DaKhoa --> DaKhoa: thử 4 hàng xóm còn vàng
    DaKhoa --> CoVang: trả lại giá trị cũ khi quay về
    CoVang --> [*]
```

Bước hoàn tác là bắt buộc: một ô bị khóa trên đường này phải sẵn sàng cho các đường khác thử sau.

### Các bước giải

1. Duyệt mọi ô; với mỗi ô có vàng, gọi `dfs(r, c)` và cập nhật đáp án lớn nhất.
2. Trong `dfs`: lưu `gold = grid[r][c]`, gán ô về 0.
3. Với mỗi hàng xóm trong lưới còn vàng, đệ quy và giữ kết quả lớn nhất `best` (mặc định 0).
4. Trả lại `grid[r][c] = gold`, trả về `gold + best`.

### Độ phức tạp

- **Thời gian:** O(k · 3^k) trong trường hợp xấu nhất với k ≤ 25 ô có vàng: sau bước đầu, mỗi bước chỉ còn tối đa 3 hướng mới. Thực tế nhanh hơn nhiều vì các ô vàng phải nối nhau theo đường hẹp.
- **Bộ nhớ:** O(k) cho độ sâu đệ quy; lưới được khôi phục nguyên vẹn sau khi xong.

### Sau bài này bạn nên biết

- **Đọc ràng buộc để chọn kỹ thuật:** "tối đa 25 ô" gần như nói thẳng "hãy vét cạn". Bài đường đi đơn dài nhất không có lời giải đa thức tổng quát.
- Mẫu quay lui **khóa - đệ quy - mở khóa** có thể làm ngay trên dữ liệu đầu vào để tiết kiệm bộ nhớ, miễn là luôn khôi phục.
- Thử bắt đầu từ **mọi** ô có vàng: đường tốt nhất có thể bắt đầu ở bất kỳ đâu.

### Bài nâng cao gợi ý

- [79. Word Search](#p0079): quay lui trên lưới với cùng kỹ thuật đánh dấu tạm thời.
- [980. Unique Paths III](#p0980): đếm đường đi qua mọi ô trống đúng một lần, quay lui trên lưới nhỏ.
- [212. Word Search II](16-cay-tien-to-trie.md#p0212): quay lui trên lưới kết hợp Trie để tỉa nhánh.
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200): DFS trên lưới nhưng không cần hoàn tác, để thấy khác biệt giữa "duyệt" và "quay lui".

### Bài liên quan (cùng tag)

- [37. Sudoku Solver](#p0037) (Array, Backtracking, Matrix)
- [79. Word Search](#p0079) (Array, Backtracking, Matrix)
- [212. Word Search II](16-cay-tien-to-trie.md#p0212) (Array, Backtracking, Matrix)
- [773. Sliding Puzzle](14-do-thi-bfs-dfs.md#p0773) (Array, Backtracking, Matrix)
- [980. Unique Paths III](#p0980) (Array, Backtracking, Matrix)
- [2397. Maximum Rows Covered by Columns](#p2397) (Array, Backtracking, Matrix)

---

## <a id="p1239"></a>1239. Maximum Length of a Concatenated String with Unique Characters

**Độ khó:** Trung bình · **Tag:** Array, String, Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/) · [Lời giải 4 ngôn ngữ](../../medium/1239-maximum-length-of-a-concatenated-string-with-unique-characters/) · **[▶ Xem hoạt hình](../../medium/1239-maximum-length-of-a-concatenated-string-with-unique-characters/animation.html)**

### Bài toán hỏi gì

Từ một danh sách từ chữ thường, chọn một số từ (giữ thứ tự) để nối lại sao cho chuỗi kết quả không có chữ nào lặp lại. Tìm độ dài lớn nhất có thể của chuỗi đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxLength(arr: string[]) → int`

```text
arr = ["un", "iq", "ue"]
→ 4

arr = ["cha", "r", "act", "ers"]
→ 6

arr = ["abcdefghijklmnopqrstuvwxyz"]
→ 26
```

### Giải thích ví dụ

Nối `"un"` với `"iq"` được `"uniq"`, dài 4 và không lặp chữ nào. Không thể lấy cả ba từ, vì `"un"` và `"ue"` cùng chứa chữ `u`.

### Giới hạn

- `1 ≤ arr.length ≤ 16`
- `1 ≤ arr[i].length ≤ 26`
- `arr[i]` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Quan sát 1:** thứ tự nối không ảnh hưởng tới việc chữ nào được dùng, nên đây thực chất là bài **chọn tập con**. Với tối đa 16 từ, có tối đa 2¹⁶ = 65 536 tập con: thử hết là chấp nhận được.
- **Quan sát 2:** một từ tự nó đã lặp chữ (như `"aa"`) thì không bao giờ dùng được, loại ngay từ đầu.
- **Câu hỏi mở khóa:** làm sao kiểm tra "hai nhóm chữ có trùng nhau không" thật nhanh? Bảng chữ cái chỉ có 26 chữ, vừa một số nguyên 32 bit. Biểu diễn mỗi từ bằng **mặt nạ bit** (bit thứ `c` bật nếu có chữ `c`). Khi đó:
  - trùng chữ ⇔ `a & b != 0`;
  - gộp hai nhóm ⇔ `a | b`;
  - độ dài chuỗi ⇔ số bit bật (popcount).
- Dùng **quay lui**: mỗi bước thử thêm một từ phía sau mà không trùng với tập đang có. Nhánh nào trùng thì cắt ngay, nên số trạng thái thực tế thường ít hơn nhiều so với 2ⁿ.

### Kiến thức cần có trước

- Sinh tập con bằng quay lui: [78. Subsets](#p0078).
- Phép toán bit: `&`, `|`, dịch bit, đếm bit bật.

### Ý tưởng và sơ đồ

Ví dụ `["un", "iq", "ue"]`. Cây quay lui, mỗi nút là tập chữ đã dùng:

```mermaid
flowchart TD
    R["{} : 0"] --> A["+un → {u,n} : 2"]
    R --> B["+iq → {i,q} : 2"]
    R --> C["+ue → {u,e} : 2"]
    A --> AB["+iq → {u,n,i,q} : 4"]
    A --> AC["+ue: trùng u, cắt"]
    AB --> ABC["+ue: trùng u, cắt"]
    B --> BC["+ue → {i,q,u,e} : 4"]
    AB --> M(["Tốt nhất: 4"])
    BC --> M
```

Kiểm tra trùng bằng mặt nạ bit:

```mermaid
flowchart LR
    U["'un' → bit u, n"] --> AND{"used & mask == 0?"}
    E["'ue' → bit u, e"] --> AND
    AND -- "Không (chung bit u)" --> X["Bỏ qua"]
    AND -- "Có" --> OR["used = used | mask<br/>đi sâu tiếp"]
```

### Các bước giải

1. Đổi mỗi từ thành mặt nạ 26 bit; bỏ những từ có chữ lặp.
2. Quay lui `dfs(i, used)`: cập nhật đáp án bằng popcount của `used`.
3. Với mỗi `k ≥ i` mà `used & mask[k] == 0`, gọi `dfs(k + 1, used | mask[k])`.
4. Trả về đáp án lớn nhất.

### Độ phức tạp

- **Thời gian:** O(2ⁿ) trong trường hợp xấu nhất với n ≤ 16 từ, mỗi bước O(1) nhờ phép toán bit.
- **Bộ nhớ:** O(n) cho các mặt nạ và độ sâu đệ quy.

### Sau bài này bạn nên biết

- Tập con của một bảng chữ cái nhỏ → **mặt nạ bit**: kiểm tra giao, hợp, đếm phần tử đều O(1).
- Giới hạn n ≤ 16 hoặc 20 là gợi ý mạnh cho duyệt tập con hoặc DP trên mặt nạ.
- Lọc sớm các phần tử "hỏng" (từ có chữ lặp) giúp quay lui gọn và đúng.

### Bài nâng cao gợi ý

- [78. Subsets](#p0078): sinh mọi tập con, khung quay lui của bài này.
- [1255. Maximum Score Words Formed by Letters](#p1255): chọn tập con từ với ràng buộc số lượng chữ, cũng quay lui.
- [1125. Smallest Sufficient Team](10-quy-hoach-dong.md#p1125): mặt nạ bit cho tập kỹ năng, DP trên mặt nạ.
- [1601. Maximum Number of Achievable Transfer Requests](#p1601): duyệt tập con yêu cầu với n nhỏ.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, String)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Array, Backtracking, Bit Manipulation, String)
- [78. Subsets](#p0078) (Array, Backtracking, Bit Manipulation)
- [79. Word Search](#p0079) (Array, Backtracking, String)
- [90. Subsets II](#p0090) (Array, Backtracking, Bit Manipulation)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, String)

---

## <a id="p1240"></a>1240. Tiling a Rectangle with the Fewest Squares

**Độ khó:** Khó · **Tag:** Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/) · [Lời giải 4 ngôn ngữ](../../hard/1240-tiling-a-rectangle-with-the-fewest-squares/) · **[▶ Xem hoạt hình](../../hard/1240-tiling-a-rectangle-with-the-fewest-squares/animation.html)**

### Bài toán hỏi gì

Lát kín một hình chữ nhật `n × m` (mỗi cạnh không quá 13) bằng các hình vuông có cạnh nguyên, không chồng lên nhau. Tìm số hình vuông ít nhất cần dùng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `tilingRectangle(n: int, m: int) → int`

```text
n = 2, m = 3
→ 3

n = 5, m = 8
→ 5

n = 11, m = 13
→ 6
```

### Giải thích ví dụ

Đặt một hình vuông cạnh 2, còn lại một dải `2 × 1`, lát bằng hai hình vuông cạnh 1. Tổng cộng 3 hình. Hình cạnh 2 chỉ đặt được một cái, nên không thể dùng ít hơn.

### Giới hạn

- `1 ≤ n, m ≤ 13`

### Cách nghĩ

- **Tham lam "vuông to nhất trước"** (như thuật toán Euclid: cắt hình vuông cạnh bằng cạnh ngắn, lặp lại với phần thừa) cho đáp án đúng ở nhiều ca, nhưng sai: với `2 × 3` nó cho 3 (đúng), nhưng với `5 × 8` nó cho 5 (đúng nhờ may), và với `11 × 13` nó cho 8 trong khi đáp án là 6.
- **Quy hoạch động cắt đôi:** `f(n, m) = min` của mọi cách cắt thẳng hình chữ nhật thành hai hình chữ nhật nhỏ. Cách này cũng sai với `11 × 13`: lời giải tối ưu có một hình vuông nhỏ ở **giữa**, không có đường cắt thẳng nào chạy suốt hình. Vậy phải **tìm kiếm thật sự**.
- **Câu hỏi mở khóa 1: lấp theo thứ tự nào để không bỏ sót và không trùng lặp?** Trong mọi cách lát, ô trống **thấp nhất, trái nhất** chắc chắn là góc dưới-trái của một hình vuông nào đó. Vậy mỗi bước chỉ cần quyết định **cạnh** của hình vuông đặt tại đó. Không cần thử mọi vị trí.
- **Câu hỏi mở khóa 2: lưu trạng thái thế nào cho gọn?** Vì luôn lấp từ dưới lên ở chỗ thấp nhất, phần đã lấp luôn có dạng **đường chân trời (skyline)**: chỉ cần mảng chiều cao đã lấp của từng cột.
- Cạnh tối đa ở vị trí đó bị chặn bởi độ dài **đoạn bằng phẳng** (các cột liền nhau cùng chiều cao thấp nhất) và khoảng trống còn lại phía trên.
- **Nhánh cận (branch and bound):** thử cạnh lớn trước để sớm có một đáp án tốt; nhánh nào số hình vuông đã đặt `≥ best` thì cắt ngay. Khởi tạo `best = n · m` (toàn ô 1×1) để luôn có đáp án.

### Kiến thức cần có trước

- Quay lui có hoàn tác (đặt, đệ quy, gỡ ra): [51. N-Queens](#p0051).
- Ý tưởng nhánh cận: cắt nhánh khi không thể tốt hơn đáp án hiện có.
- Hiểu vì sao tham lam và DP chia đôi đều có phản ví dụ.

### Ý tưởng và sơ đồ

Một bước của quá trình tìm kiếm trên skyline:

```mermaid
flowchart TD
    S["dfs(count)"] --> P{"count ≥ best?"}
    P -- "Có" --> C(["Cắt nhánh"])
    P -- "Không" --> L["Tìm cột thấp nhất, trái nhất<br/>chiều cao low"]
    L --> F{"low == chiều cao hình?"}
    F -- "Có" --> U(["best = count"])
    F -- "Không" --> W["Đo đoạn bằng phẳng từ đó<br/>cạnh tối đa = min(đoạn, cao - low)"]
    W --> T["Với s từ lớn đến 1:<br/>nâng s cột lên s, dfs(count+1), hạ xuống"]
```

Ví dụ `2 × 3` (cao 2, rộng 3), skyline ban đầu `[0, 0, 0]`:

```mermaid
flowchart LR
    A["[0,0,0]<br/>đặt vuông 2"] --> B["[2,2,0]<br/>cột 2 thấp nhất<br/>đặt vuông 1"]
    B --> C["[2,2,1]<br/>đặt vuông 1"]
    C --> D(["[2,2,2]: xong, 3 hình<br/>best = 3"])
    D --> E["Các nhánh khác<br/>bị cắt khi count ≥ 3"]
```

Với `11 × 13`, nhánh đầu tiên (luôn chọn cạnh lớn nhất) cho đúng cách lát của tham lam, 8 hình; sau đó tìm kiếm hạ dần xuống 6 hình, cắt bỏ phần lớn cây tìm kiếm. Trong thực tế mọi kích thước đến 13 chạy trong vài mili giây.

### Các bước giải

1. Lấy cạnh ngắn làm chiều cao (skyline ít cột hơn), mảng `heights` toàn 0, `best = n · m`.
2. `dfs(count)`: nếu `count ≥ best` thì dừng. Tìm cột thấp nhất bên trái nhất có chiều cao `low`; nếu `low` bằng chiều cao hình thì cập nhật `best = count`.
3. Đo đoạn cột liên tiếp cùng chiều cao `low`; cạnh lớn nhất là `min(đoạn, cao - low)`.
4. Với mỗi cạnh `s` từ lớn đến 1: tăng `s` cột lên `s`, gọi `dfs(count + 1)`, rồi trả lại.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** hàm mũ trong trường hợp xấu nhất, nhưng nhờ nhánh cận nên rất nhanh với cạnh đến 13.
- **Bộ nhớ:** O(m) cho skyline cộng độ sâu đệ quy (không quá số hình vuông của đáp án).

### Sau bài này bạn nên biết

- Khi tham lam và DP đều có phản ví dụ, giới hạn nhỏ (≤ 13) là tín hiệu cho **tìm kiếm vét cạn có cắt tỉa**.
- **Thứ tự lấp chuẩn tắc** (luôn lấp ô thấp nhất, trái nhất) loại bỏ việc sinh cùng một cách lát theo nhiều thứ tự.
- Thử lựa chọn "hứa hẹn" trước (cạnh lớn trước) giúp có đáp án tốt sớm, làm nhánh cận mạnh hơn.
- Một số lời giải dùng bảng đáp án tính sẵn cho trường hợp `11 × 13`; tìm kiếm có cắt tỉa thì không cần mẹo đó.

### Bài nâng cao gợi ý

- [473. Matchsticks to Square](#p0473): quay lui chia phần với cắt tỉa, sắp lựa chọn lớn trước.
- [698. Partition to K Equal Sum Subsets](#p0698): cùng kỹ thuật quay lui có nhánh cận.
- [37. Sudoku Solver](#p0037): quay lui lấp ô theo thứ tự cố định với ràng buộc chặt.
- [1723. Find Minimum Time to Finish All Jobs](#p1723): nhánh cận khi phân việc cho k người.

### Bài liên quan (cùng tag)

- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking)
- [22. Generate Parentheses](#p0022) (Backtracking)
- [37. Sudoku Solver](#p0037) (Backtracking)
- [39. Combination Sum](#p0039) (Backtracking)
- [40. Combination Sum II](#p0040) (Backtracking)
- [46. Permutations](#p0046) (Backtracking)

---

## <a id="p1255"></a>1255. Maximum Score Words Formed by Letters

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Dynamic Programming, Backtracking, Bit Manipulation, Counting, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-words-formed-by-letters/) · [Lời giải 4 ngôn ngữ](../../hard/1255-maximum-score-words-formed-by-letters/) · **[▶ Xem hoạt hình](../../hard/1255-maximum-score-words-formed-by-letters/animation.html)**

### Bài toán hỏi gì

Mỗi chữ cái có một điểm số, và ta có một túi chữ cái (có thể lặp). Chọn một tập các từ trong danh sách, mỗi từ dùng tối đa một lần, sao cho có thể ghép **tất cả** các từ đó cùng lúc từ túi chữ, và tổng điểm các chữ cái là lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxScoreWords(words: string[], letters: string[], score: int[]) → int`

```text
words = ["dog", "cat", "dad", "good"]
letters = ["a", "a", "c", "d", "d", "d", "g", "o", "o"]
score = [1, 0, 9, 5, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
→ 23

words = ["xxxz", "ax", "bx", "cx"]
letters = ["z", "a", "b", "c", "x", "x", "x"]
score = [4, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 10]
→ 27

words = ["leetcode"]
letters = ["l", "e", "t", "c", "o", "d"]
score = [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0]
→ 0
```

### Giải thích ví dụ

Chọn `"dad"` và `"good"`. Điểm của `"dad"` là `5 + 1 + 5 = 11`, của `"good"` là `3 + 2 + 2 + 5 = 12`, tổng là 23. Hai từ dùng hết ba chữ `d`, hai chữ `o`, một chữ `g` và một chữ `a`, vừa đủ với túi chữ.

### Giới hạn

- `1 ≤ words.length ≤ 14`
- `1 ≤ words[i].length ≤ 15`
- `1 ≤ letters.length ≤ 100`
- `letters[i].length = 1`
- `score.length = 26`
- `0 ≤ score[i] ≤ 10`
- `words[i]`, `letters[i]` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Đọc giới hạn trước:** số từ rất nhỏ (tối đa 14). `2^14 = 16384` tập con: vét cạn hoàn toàn khả thi. Đây là tín hiệu rõ ràng để nghĩ đến **quay lui / duyệt tập con**, không cần DP phức tạp.
- **Tham lam có được không?** Không. Chọn từ điểm cao nhất trước có thể "ăn" mất chữ của hai từ khác có tổng điểm cao hơn. Ví dụ từ `"good"` dùng hết hai chữ `o` mà `"dog"` cũng cần. Bài toán có dạng **cái túi nhiều chiều** (26 chiều là 26 chữ cái), không có thứ tự tham lam đúng.
- **Câu hỏi then chốt:** làm sao kiểm tra nhanh một từ có lấy được không? Biểu diễn túi chữ và mỗi từ bằng **mảng đếm 26 phần tử**. Từ lấy được khi mọi chữ trong từ có số lượng không vượt số còn lại trong túi.
- Quay lui theo từng từ: với từ `i`, hoặc **bỏ qua**, hoặc nếu vừa túi thì **lấy**: trừ mảng đếm, đệ quy, rồi **cộng trả lại** (hoàn tác). Nhánh "lấy" bị cắt ngay khi từ không vừa, nên thực tế duyệt ít hơn `2^n` nhiều.
- Có thể tính trước điểm mỗi từ để không phải cộng lại nhiều lần.

### Kiến thức cần có trước

- Sinh mọi tập con bằng quay lui ([78. Subsets](#p0078)).
- Mảng đếm tần suất 26 chữ cái thay cho bảng băm.
- Kỹ thuật "chọn, đệ quy, hoàn tác" của quay lui ([39. Combination Sum](#p0039)).

### Ý tưởng và sơ đồ

Cây quyết định với mỗi từ: lấy hoặc bỏ. Ví dụ túi `a a c d d d g o o`, các từ `dog, cat, dad, good`:

```mermaid
flowchart TD
    R["dog?"] -- "lấy" --> A["túi còn: a a c d d o<br/>cat?"]
    R -- "bỏ" --> B["cat?"]
    A -- "cat không vừa (thiếu t)" --> A2["dad?"]
    A2 -- "lấy" --> A3["túi còn: a c o<br/>good không vừa"]
    A3 --> S1(["dog + dad = 10 + 11 = 21"])
    B -- "cat không vừa" --> B2["dad?"]
    B2 -- "lấy" --> B3["túi còn: a c d g o o<br/>good?"]
    B3 -- "lấy" --> S2(["dad + good = 11 + 12 = 23"])
```

(Điểm: a=1, c=9, d=5, g=3, o=2. Nhánh tốt nhất cho 23.)

Một bước quay lui:

```mermaid
flowchart LR
    I["dfs(i)"] --> SK["best = dfs(i+1)<br/>(bỏ từ i)"]
    SK --> Q{"Từ i vừa túi?"}
    Q -- "Có" --> T["trừ chữ khỏi túi<br/>best = max(best, điểm(i) + dfs(i+1))<br/>cộng chữ trả lại"]
    Q -- "Không" --> RET(["trả về best"])
    T --> RET
```

### Các bước giải

1. Đếm chữ trong túi vào mảng `left[26]`.
2. Với mỗi từ, tính mảng đếm `need[i]` và điểm `value[i]`.
3. `dfs(i)`: nếu `i` bằng số từ thì trả về 0. Lấy `best = dfs(i + 1)`. Nếu `need[i] ≤ left` ở mọi chữ: trừ, tính `value[i] + dfs(i + 1)`, cộng trả lại, cập nhật `best`.
4. Trả về `dfs(0)`.

### Độ phức tạp

- **Thời gian:** O(2^w · 26) với w là số từ, cộng O(tổng độ dài) để tính trước.
- **Bộ nhớ:** O(w · 26) cho mảng đếm, độ sâu đệ quy O(w).

### Sau bài này bạn nên biết

- **Giới hạn nhỏ (n ≤ 15–20) là gợi ý vét cạn tập con**, bằng quay lui hoặc duyệt bitmask `0..2^n − 1`.
- Ràng buộc "dùng chung tài nguyên" (túi chữ) làm hỏng tham lam; khi đó hãy thử mọi tổ hợp nếu đủ nhỏ.
- Luôn **hoàn tác** đúng những gì đã thay đổi trước khi quay về nhánh khác.
- Cắt nhánh sớm (từ không vừa) giúp quay lui nhanh hơn duyệt bitmask thô.

### Bài nâng cao gợi ý

- [1239. Maximum Length of a Concatenated String with Unique Characters](#p1239): chọn tập từ không trùng chữ, cùng khung quay lui.
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691): ngược lại, dùng nhãn dán lặp lại để ghép một từ, cần DP trên trạng thái.
- [698. Partition to K Equal Sum Subsets](#p0698): quay lui chia tài nguyên, cắt nhánh là chìa khoá.
- [78. Subsets](#p0078): bài gốc về sinh tập con.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table, String)
- [1655. Distribute Repeating Integers](10-quy-hoach-dong.md#p1655) (Array, Backtracking, Bit Manipulation, Bitmask, Counting, Dynamic Programming, Hash Table)
- [996. Number of Squareful Arrays](#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Bit Manipulation, Bitmask, Counting, Dynamic Programming, Hash Table)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, Dynamic Programming, Hash Table, String)
- [473. Matchsticks to Square](#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1307"></a>1307. Verbal Arithmetic Puzzle

**Độ khó:** Khó · **Tag:** Array, Math, String, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/verbal-arithmetic-puzzle/) · [Lời giải 4 ngôn ngữ](../../hard/1307-verbal-arithmetic-puzzle/) · **[▶ Xem hoạt hình](../../hard/1307-verbal-arithmetic-puzzle/animation.html)**

### Bài toán hỏi gì

Mỗi chữ cái in hoa đại diện cho một chữ số khác nhau. Hỏi có cách gán nào để tổng các từ (đọc như số) bằng đúng từ kết quả, với điều kiện số có từ hai chữ số trở lên thì không bắt đầu bằng 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isSolvable(words: string[], result: string) → bool`

```text
words = ["SEND", "MORE"], result = "MONEY"
→ true

words = ["SIX", "SEVEN", "SEVEN"], result = "TWENTY"
→ true

words = ["LEET", "CODE"], result = "POINT"
→ false
```

### Giải thích ví dụ

Một cách gán là `S = 9`, `E = 5`, `N = 6`, `D = 7`, `M = 1`, `O = 0`, `R = 8`, `Y = 2`. Khi đó `9567 + 1085 = 10652`, đúng là `SEND + MORE = MONEY`, và không số nào bắt đầu bằng 0.

### Giới hạn

- `2 ≤ words.length ≤ 5`
- `1 ≤ words[i].length, result.length ≤ 7`
- `words[i], result` chỉ gồm chữ cái tiếng Anh viết hoa
- Số ký tự khác nhau dùng trong biểu thức không quá `10`

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị gán chữ số cho tối đa 10 chữ cái: tới 10! ≈ 3,6 triệu cách, mỗi cách phải đổi các từ thành số và cộng. Trên giấy thì được, nhưng mọi nhánh sai chỉ bị phát hiện **ở cuối cùng**, sau khi đã gán hết.
- **Câu hỏi then chốt:** con người giải câu đố kiểu `SEND + MORE = MONEY` thế nào? Ta **cộng từng cột từ phải sang trái, có nhớ**. Ở cột hàng đơn vị, khi đã biết `D` và `E` thì `Y` **bị ép**: `Y = (D + E) mod 10`, và số nhớ là `(D + E) / 10`. Ta không cần "thử" `Y`.
- Từ đó có thuật toán **quay lui theo cột**:
  - trong một cột, gán lần lượt các chữ cái *của các từ* chưa có giá trị, cộng dồn vào `total` (khởi đầu bằng số nhớ);
  - khi hết từ trong cột, chữ cái của kết quả ở cột đó phải bằng `total mod 10`. Nếu chữ cái đó đã có giá trị khác, hoặc chữ số đã bị chiếm, nhánh này **chết ngay**.
- Nhờ vậy một lựa chọn sai bị loại ở **cột kế tiếp** chứ không phải ở cuối, cây tìm kiếm bị cắt tỉa rất mạnh; và các chữ cái chỉ xuất hiện ở kết quả không bao giờ phải thử.
- **Cắt tỉa thêm từ độ dài:** tổng của các từ có số chữ số bằng từ dài nhất hoặc hơn đúng một (tối đa 5 từ, mỗi từ nhỏ hơn 10^L, tổng nhỏ hơn 5 · 10^L). Kết quả dài hơn hoặc ngắn hơn khoảng đó thì trả về `false` ngay.

### Kiến thức cần có trước

- Quay lui (backtracking) với đánh dấu và hoàn tác, như [46. Permutations](#p0046) hay [37. Sudoku Solver](#p0037).
- Phép cộng có nhớ theo từng chữ số, như [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002).
- Bảng ánh xạ chữ cái sang chữ số và mảng đánh dấu chữ số đã dùng.

### Ý tưởng và sơ đồ

Trạng thái đệ quy là `(cột, hàng, total)`. Các hàng `0..k-1` là các từ, "hàng k" là kết quả:

```mermaid
flowchart TD
    S["dfs(col, row, total)"] --> C0{"col == độ dài kết quả?"}
    C0 -- "Có" --> R0(["Thành công nếu total == 0<br/>(không còn số nhớ)"])
    C0 -- "Không" --> C1{"row == số từ?"}
    C1 -- "Có: tới hàng kết quả" --> F["chữ cái kết quả bị ép = total mod 10"]
    F --> F2{"Khớp hoặc gán được?"}
    F2 -- "Không" --> X(["Cắt nhánh"])
    F2 -- "Có" --> NX["dfs(col + 1, 0, total / 10)"]
    C1 -- "Không" --> W{"Từ đủ dài cho cột này?"}
    W -- "Không" --> SK["dfs(col, row + 1, total)"]
    W -- "Có" --> L{"Chữ cái đã có giá trị?"}
    L -- "Có" --> AD["dfs(col, row + 1, total + giá trị)"]
    L -- "Chưa" --> TRY["Thử từng chữ số còn trống<br/>(chữ cái đầu: bỏ số 0)<br/>quay lui nếu thất bại"]
```

Cột hàng đơn vị của `SEND + MORE = MONEY`: thử `D`, thử `E`, rồi `Y` bị ép.

```mermaid
flowchart LR
    A["Cột 0: total = 0"] --> B["Gán D = 7<br/>total = 7"]
    B --> C["Gán E = 5<br/>total = 12"]
    C --> D["Y bị ép = 2<br/>nhớ 1"]
    D --> E2["Cột 1: total = 1<br/>N, R chưa gán..."]
```

Nếu ở đâu đó trong nhánh này chữ số 2 đã bị một chữ cái khác chiếm, `Y` không gán được và ta quay lại thử giá trị khác cho `E` ngay, không phải đi hết các cột còn lại.

### Các bước giải

1. Nếu kết quả ngắn hơn từ dài nhất hoặc dài hơn nó quá một ký tự, trả về `false`.
2. Đánh dấu các chữ cái đứng đầu một từ (hoặc kết quả) có độ dài lớn hơn 1: chúng không được bằng 0.
3. Gọi `dfs(0, 0, 0)` với các quy tắc ở sơ đồ; mỗi lần gán chữ số phải đánh dấu đã dùng và hoàn tác khi quay lui.
4. Trả về kết quả của lời gọi đó.

### Độ phức tạp

- **Thời gian:** trường hợp xấu nhất vẫn bị chặn bởi số cách gán (≤ 10!), nhưng phép kiểm tra từng cột loại bỏ gần như mọi nhánh sai sớm; trên thực tế chạy trong vài chục mili giây.
- **Bộ nhớ:** O(L · W) cho độ sâu đệ quy (L cột, W từ), cộng bảng 26 chữ cái và 10 chữ số.

### Sau bài này bạn nên biết

- **Quay lui hiệu quả là quay lui kiểm tra sớm**: sắp xếp thứ tự gán sao cho ràng buộc được kiểm tra càng sớm càng tốt.
- **Biến bị ép** (forced variable): khi một giá trị suy ra được từ các giá trị khác thì tính nó, đừng thử nó.
- Đừng quên các ràng buộc phụ: không có số 0 đứng đầu (trừ số một chữ số), các chữ cái khác nhau phải mang chữ số khác nhau, và **không còn số nhớ** sau cột cuối.
- Một cách khác là gán "trọng số" cho mỗi chữ cái (tổng các lũy thừa 10 ở vế trái trừ vế phải) rồi tìm cách gán để tổng trọng số bằng 0; cách này cần thêm cận trên/cận dưới để cắt tỉa.

### Bài nâng cao gợi ý

- [37. Sudoku Solver](#p0037): quay lui với ràng buộc dày đặc, cũng thắng nhờ kiểm tra sớm.
- [51. N-Queens](#p0051): quay lui có cắt tỉa theo hàng, mẫu đánh dấu/hoàn tác kinh điển.
- [282. Expression Add Operators](#p0282): quay lui trên chuỗi chữ số với phép tính, phải mang theo giá trị đang tính.
- [1240. Tiling a Rectangle with the Fewest Squares](#p1240): quay lui khó với cắt tỉa theo cận.

### Bài liên quan (cùng tag)

- [79. Word Search](#p0079) (Array, Backtracking, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, String)
- [212. Word Search II](16-cay-tien-to-trie.md#p0212) (Array, Backtracking, String)
- [282. Expression Add Operators](#p0282) (Backtracking, Math, String)
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539) (Array, Math, String)
- [679. 24 Game](05-toan-va-bit.md#p0679) (Array, Backtracking, Math)

---

## <a id="p1593"></a>1593. Split a String Into the Max Number of Unique Substrings

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/1593-split-a-string-into-the-max-number-of-unique-substrings/) · **[▶ Xem hoạt hình](../../medium/1593-split-a-string-into-the-max-number-of-unique-substrings/animation.html)**

### Bài toán hỏi gì

Cắt một chuỗi ngắn (tối đa 16 ký tự) thành các đoạn liên tiếp, không rỗng, sao cho **không có hai đoạn nào giống nhau**. Hỏi số đoạn nhiều nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxUniqueSplit(s: string) → int`

```text
s = "ababccc"
→ 5

s = "aba"
→ 2

s = "aa"
→ 1
```

### Giải thích ví dụ

Cắt thành `a | b | ab | c | cc` được 5 đoạn khác nhau. Không thể có 6 đoạn: nhiều nhất ba đoạn dài 1 là `a`, `b`, `c`, ba đoạn còn lại dài ít nhất 2, tổng tối thiểu là 9 ký tự trong khi chuỗi chỉ có 7.

### Giới hạn

- `1 ≤ s.length ≤ 16`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Có công thức tham lam không?** Thử "luôn cắt đoạn ngắn nhất chưa dùng": với `"aba"` tham lam cắt `"a"`, `"b"`, rồi còn `"a"` bị trùng, buộc phải gộp. Không có quy tắc cục bộ nào đảm bảo tối ưu, vì việc dùng một đoạn bây giờ có thể chặn một lựa chọn tốt về sau.
- **Nhìn giới hạn:** `n ≤ 16` nên chỉ có 2¹⁵ = 32768 cách đặt vết cắt. Thử hết là khả thi, và đây là dấu hiệu của **quay lui** (backtracking).
- **Cấu trúc quay lui:** đứng ở vị trí `start`, thử mọi đoạn tiếp theo `s[start:end]`. Nếu đoạn chưa dùng: đánh dấu vào tập `used`, đệ quy từ `end`, rồi **gỡ đánh dấu** khi quay về. Tập `used` chính là trạng thái chung được "mượn rồi trả".
- **Cắt tỉa (pruning):** dù phần còn lại có cắt thành từng ký tự một thì số đoạn tối đa cũng chỉ là `count + (n - start)`. Nếu con số đó không vượt được kết quả tốt nhất hiện có, nhánh này vô ích. Một chặn trên đơn giản như vậy giúp bỏ rất nhiều nhánh.

### Kiến thức cần có trước

- Đệ quy và khuôn mẫu quay lui "chọn, đệ quy, bỏ chọn".
- Tập hợp băm để kiểm tra trùng trong O(1) trung bình.
- Cắt chuỗi con.
- Bài quay lui chia chuỗi: [131. Palindrome Partitioning](#p0131).

### Ý tưởng và sơ đồ

Cây quay lui (rút gọn) cho `s = "aba"`:

```mermaid
flowchart TD
    R["start = 0, used = {}"] --> A["chọn 'a'"]
    R --> AB["chọn 'ab'"]
    R --> ABA["chọn 'aba'<br/>hết chuỗi: 1 đoạn"]
    A --> AB2["chọn 'b'"]
    A --> BA["chọn 'ba'<br/>hết chuỗi: 2 đoạn"]
    AB2 --> X["'a' đã dùng: bỏ"]
    AB --> A3["chọn 'a'<br/>hết chuỗi: 2 đoạn"]
```

Kết quả tốt nhất là 2 (`"a" + "ba"` hoặc `"ab" + "a"`). Lưu ý nhánh `"a", "b"` bị chặn vì `"a"` đã dùng.

Luồng xử lý tại mỗi lời gọi:

```mermaid
flowchart TD
    S["dfs(start, count)"] --> P{"count + (n - start) <= best?"}
    P -- "Có" --> RET(["Cắt tỉa: quay về"])
    P -- "Không" --> E{"start == n?"}
    E -- "Có" --> UP(["best = count"])
    E -- "Không" --> L["Với mỗi end: piece = s[start:end]"]
    L --> U{"piece đã dùng?"}
    U -- "Chưa" --> GO["thêm piece, dfs(end, count + 1), gỡ piece"]
    U -- "Rồi" --> L
    GO --> L
```

### Các bước giải

1. Khởi tạo tập `used` rỗng và `best = 0`.
2. Viết `dfs(start, count)`: nếu `count + (n - start) <= best` thì quay về.
3. Nếu `start == n`, cập nhật `best = count`.
4. Ngược lại, với mỗi `end` từ `start + 1` tới `n`: nếu `s[start:end]` chưa dùng thì thêm vào `used`, gọi `dfs(end, count + 1)`, rồi xóa khỏi `used`.
5. Gọi `dfs(0, 0)` và trả về `best`.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · n) trường hợp xấu nhất (mọi cách cắt, mỗi đoạn tạo mất O(n)); cắt tỉa làm thực tế nhanh hơn nhiều.
- **Bộ nhớ:** O(n) cho độ sâu đệ quy cộng các đoạn đang nằm trong `used`.

### Sau bài này bạn nên biết

- Giới hạn nhỏ (`n ≤ 15` đến `20`) là lời mời dùng quay lui hoặc bitmask.
- Khuôn **"chọn, đệ quy, bỏ chọn"** với trạng thái dùng chung: quên bước bỏ chọn là lỗi kinh điển.
- **Cắt tỉa bằng chặn trên**: ước lượng lạc quan nhất của nhánh mà không vượt được kết quả hiện có thì dừng. Đây là ý tưởng của branch and bound.
- Bài tối đa hóa số đoạn **không** dùng quy hoạch động được dễ dàng, vì điều kiện "không trùng" phụ thuộc vào toàn bộ lịch sử các đoạn đã chọn, không chỉ vị trí hiện tại.

### Bài nâng cao gợi ý

- [131. Palindrome Partitioning](#p0131): chia chuỗi thành các đoạn đối xứng, cùng khung quay lui trên vị trí cắt.
- [140. Word Break II](10-quy-hoach-dong.md#p0140): liệt kê mọi cách tách chuỗi thành các từ trong từ điển.
- [1239. Maximum Length of a Concatenated String with Unique Characters](#p1239): quay lui chọn tập chuỗi với điều kiện không trùng ký tự.

### Bài liên quan (cùng tag)

- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking, Hash Table, String)
- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Hash Table, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Backtracking, Hash Table, String)
- [756. Pyramid Transition Matrix](#p0756) (Backtracking, Hash Table, String)
- [1079. Letter Tile Possibilities](#p1079) (Backtracking, Hash Table, String)

---

## <a id="p1601"></a>1601. Maximum Number of Achievable Transfer Requests

**Độ khó:** Khó · **Tag:** Array, Backtracking, Bit Manipulation, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/) · [Lời giải 4 ngôn ngữ](../../hard/1601-maximum-number-of-achievable-transfer-requests/) · **[▶ Xem hoạt hình](../../hard/1601-maximum-number-of-achievable-transfer-requests/animation.html)**

### Bài toán hỏi gì

Có `n` tòa nhà và một danh sách yêu cầu chuyển chỗ, mỗi yêu cầu đưa một nhân viên từ tòa này sang tòa kia (có thể chính tòa đó). Hãy chọn được **nhiều yêu cầu nhất** sao cho sau khi thực hiện, số người ở mỗi tòa không đổi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumRequests(n: int, requests: int[][]) → int`

```text
n = 5, requests = [[0, 1], [1, 0], [0, 1], [1, 2], [2, 0], [3, 4]]
→ 5

n = 3, requests = [[0, 0], [1, 2], [2, 1]]
→ 3

n = 4, requests = [[0, 3], [3, 1], [1, 2], [2, 0]]
→ 4
```

### Giải thích ví dụ

Nhận năm yêu cầu đầu: tòa 0 có 2 người đi, 2 người đến; tòa 1 cũng 2 đi, 2 đến; tòa 2 có 1 đi, 1 đến. Yêu cầu `[3, 4]` phải bỏ vì không ai chuyển từ tòa 4 về tòa 3 để bù lại. Vậy nhận được nhiều nhất 5 yêu cầu.

### Giới hạn

- `1 ≤ n ≤ 20`
- `1 ≤ requests.length ≤ 16`
- `requests[i].length = 2`
- `0 ≤ from_i, to_i < n`

### Cách nghĩ

- **Diễn đạt lại điều kiện:** "số người mỗi tòa không đổi" nghĩa là với mỗi tòa, số yêu cầu được chọn **đi ra** bằng số yêu cầu được chọn **đi vào**. Gọi `balance[b]` là chênh lệch vào trừ ra; tập yêu cầu hợp lệ khi mọi `balance` bằng 0.
- **Có cách tham lam nào không?** Nhìn theo đồ thị, mỗi yêu cầu là một cạnh có hướng, và tập hợp lệ là một tập cạnh mà mọi đỉnh có bậc vào bằng bậc ra, tức là hợp của các chu trình. Tìm tập cạnh lớn nhất như vậy trên đồ thị tổng quát là bài toán khó; không có quy tắc tham lam đơn giản nào đúng (chọn chu trình ngắn trước có thể chặn mất chu trình dài hơn).
- **Nhìn ràng buộc:** số yêu cầu rất nhỏ (tối đa 16). Đây là tín hiệu rõ ràng: **duyệt mọi tập con**, 2^16 = 65.536 tập, hoàn toàn chạy được.
- **Duyệt sao cho gọn:** thay vì với mỗi tập con lại cộng lại từ đầu, dùng **quay lui**: lần lượt quyết định "lấy" hay "bỏ" từng yêu cầu, cập nhật `balance` khi lấy và hoàn tác khi quay về. Đến lá chỉ cần kiểm tra mọi `balance` bằng 0.
- **Cắt tỉa:** nếu số đã lấy cộng với số yêu cầu còn chưa xét vẫn không vượt được kết quả tốt nhất hiện có, nhánh đó vô ích. Thử "lấy" trước "bỏ" giúp sớm gặp các tập lớn, nên nhát cắt này hoạt động rất thường xuyên.

### Kiến thức cần có trước

- Sinh tập con bằng quay lui hoặc bằng mặt nạ bit ([78. Subsets](#p0078)).
- Kỹ thuật "làm, gọi đệ quy, hoàn tác" của quay lui ([46. Permutations](#p0046)).
- Khái niệm bậc vào, bậc ra trong đồ thị có hướng.

### Ý tưởng và sơ đồ

Mỗi yêu cầu là một cạnh. Ví dụ `n = 3`, yêu cầu: `0→1`, `1→2`, `0→2`, `2→0`. Có hai chu trình: `0→2→0` (2 yêu cầu) và `0→1→2→0` (3 yêu cầu). Không lấy được cả bốn vì tòa 0 sẽ có hai người ra mà chỉ một người vào. Đáp án là 3.

```mermaid
flowchart LR
    B0["Tòa 0"] -- "y0" --> B1["Tòa 1"]
    B1 -- "y1" --> B2["Tòa 2"]
    B0 -- "y2" --> B2
    B2 -- "y3" --> B0
```

Cây quyết định của quay lui, kèm nhát cắt tỉa:

```mermaid
flowchart TD
    S["dfs(i, taken)"] --> P{"taken + (m - i) <= best?"}
    P -- "Đúng" --> X(["Cắt nhánh"])
    P -- "Sai" --> L{"i == m?"}
    L -- "Đúng" --> C{"Mọi balance = 0?"}
    C -- "Có" --> U(["best = taken"])
    C -- "Không" --> X2(["Bỏ qua"])
    L -- "Sai" --> T["Lấy yêu cầu i:<br/>balance[from] -1, balance[to] +1<br/>dfs(i+1, taken+1)"]
    T --> R["Hoàn tác, rồi bỏ yêu cầu i:<br/>dfs(i+1, taken)"]
```

Một yêu cầu từ tòa về chính nó không làm thay đổi `balance` nào, nên luôn được lấy; thuật toán xử lý trường hợp này tự nhiên, không cần điều kiện riêng.

### Các bước giải

1. Khởi tạo `balance` toàn 0 và `best = 0`.
2. Gọi `dfs(0, 0)`.
3. Trong `dfs(i, taken)`: nếu `taken + (m - i) <= best` thì dừng.
4. Nếu `i == m`: khi mọi `balance` bằng 0, gán `best = taken`.
5. Ngược lại: áp yêu cầu `i`, gọi `dfs(i + 1, taken + 1)`, hoàn tác, rồi gọi `dfs(i + 1, taken)`.
6. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(2^m · n) trong trường hợp xấu nhất (m ≤ 16 yêu cầu, n ≤ 20 tòa); cắt tỉa thường loại bỏ phần lớn nhánh.
- **Bộ nhớ:** O(n + m) cho mảng `balance` và ngăn xếp đệ quy.

### Sau bài này bạn nên biết

- **Đọc ràng buộc để chọn thuật toán:** khi một chiều dữ liệu nhỏ cỡ 15 đến 20, duyệt 2^m tập con thường là lời giải mong đợi.
- Điều kiện "cân bằng" (vào bằng ra) nên được mã hóa thành **một mảng hiệu số** cập nhật dần, thay vì tính lại từ đầu.
- Quay lui có **cận trên** (`taken + phần còn lại`) là dạng nhánh cận đơn giản nhất; thứ tự thử nhánh ảnh hưởng mạnh đến hiệu quả cắt tỉa.
- Cách khác tương đương: duyệt mặt nạ bit từ 0 đến 2^m - 1, bỏ qua mặt nạ có số bit 1 không vượt `best`.

### Bài nâng cao gợi ý

- [78. Subsets](#p0078): nền tảng sinh mọi tập con.
- [1239. Maximum Length of a Concatenated String with Unique Characters](#p1239): chọn tập con lớn nhất thỏa ràng buộc, cũng bằng quay lui có kiểm tra.
- [1255. Maximum Score Words Formed by Letters](#p1255): duyệt tập con với một "ngân sách" chữ cái cần cân đối.
- [698. Partition to K Equal Sum Subsets](#p0698): quay lui trên tập con với cắt tỉa mạnh hơn.

### Bài liên quan (cùng tag)

- [1863. Sum of All Subset XOR Totals](05-toan-va-bit.md#p1863) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2044. Count Number of Maximum Bitwise-OR Subsets](05-toan-va-bit.md#p2044) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2151. Maximum Good People Based on Statements](05-toan-va-bit.md#p2151) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2212. Maximum Points in an Archery Competition](#p2212) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2397. Maximum Rows Covered by Columns](#p2397) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2708. Maximum Strength of a Group](11-tham-lam.md#p2708) (Array, Backtracking, Bit Manipulation, Enumeration)

---

## <a id="p1718"></a>1718. Construct the Lexicographically Largest Valid Sequence

**Độ khó:** Trung bình · **Tag:** Array, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/) · [Lời giải 4 ngôn ngữ](../../medium/1718-construct-the-lexicographically-largest-valid-sequence/) · **[▶ Xem hoạt hình](../../medium/1718-construct-the-lexicographically-largest-valid-sequence/animation.html)**

### Bài toán hỏi gì

Với số `n`, dựng một mảng dài `2n - 1` trong đó số 1 xuất hiện một lần, mỗi số từ 2 đến `n` xuất hiện đúng hai lần và hai lần xuất hiện của số `v` cách nhau đúng `v` vị trí. Trong mọi mảng hợp lệ, trả về mảng lớn nhất theo thứ tự từ điển.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `constructDistancedSequence(n: int) → int[]`

```text
n = 3
→ [3, 1, 2, 3, 2]

n = 5
→ [5, 3, 1, 4, 3, 5, 2, 4, 2]

n = 1
→ [1]
```

### Giải thích ví dụ

Trong `[3, 1, 2, 3, 2]`, hai số 3 ở vị trí 0 và 3 cách nhau 3, hai số 2 ở vị trí 2 và 4 cách nhau 2, số 1 xuất hiện một lần. Không thể bắt đầu bằng `3, 2` vì số 2 thứ hai sẽ rơi đúng vào vị trí 3 đã dành cho số 3, nên đây là mảng lớn nhất.

### Giới hạn

- `1 ≤ n ≤ 20`

### Cách nghĩ

- **Ngây thơ:** sinh mọi mảng hợp lệ rồi chọn mảng lớn nhất. Số mảng hợp lệ có thể rất nhiều, và việc sinh hết là lãng phí vì ta chỉ cần một.
- **Câu hỏi then chốt:** *thứ tự từ điển được quyết định ở đâu?* Ở **vị trí đầu tiên khác nhau**. Vậy muốn lớn nhất, ta phải làm cho ô 0 lớn nhất có thể, rồi ô 1 lớn nhất có thể (với ô 0 đã chốt), và cứ thế.
- Điều này gợi ý **quay lui điền từ trái sang phải, thử số lớn trước**. Lời giải đầy đủ **đầu tiên** tìm được chắc chắn là lớn nhất, nên dừng ngay khi gặp.
- Mỗi lần đặt `v` ở ô `i` thì ô `i + v` cũng bị chiếm, nên khi đi tiếp phải nhảy qua các ô đã được điền sẵn.
- Với `n <= 20`, thứ tự "lớn trước" gần như luôn đi thẳng tới lời giải, gần như không phải quay lui nhiều.

### Kiến thức cần có trước

- Quay lui: chọn, đệ quy, hoàn tác; xem [46. Permutations](#p0046) và [51. N-Queens](#p0051).
- Thứ tự từ điển trên mảng.

### Ý tưởng và sơ đồ

Quyết định tại mỗi ô trống:

```mermaid
flowchart TD
    I["Tìm ô trống đầu tiên i"] --> F{"Hết mảng?"}
    F -- "Có" --> OK(["Thành công, dừng"])
    F -- "Không" --> V["Thử v từ n xuống 1, chưa dùng"]
    V --> J{"Ô j = i + v (hoặc i nếu v = 1)<br/>nằm trong mảng và trống?"}
    J -- "Không" --> V
    J -- "Có" --> P["Đặt v ở i và j, đệ quy"]
    P --> R{"Đệ quy thành công?"}
    R -- "Có" --> OK
    R -- "Không" --> U["Xóa v khỏi i và j"] --> V
```

Ví dụ `n = 3` (mảng dài 5):

```mermaid
flowchart LR
    A["Ô 0: đặt 3<br/>[3,_,_,3,_]"] --> B["Ô 1: 2 cần ô 3 (đã chiếm)<br/>đặt 1: [3,1,_,3,_]"]
    B --> C["Ô 2: đặt 2 ở ô 2 và 4<br/>[3,1,2,3,2]"]
    C --> D(["Đầy, trả về"])
```

Ở ô 1, số 2 không đặt được vì ô 3 đã có số 3, nên ta lùi xuống số 1. Không cần quay lui ở ví dụ này.

### Các bước giải

1. Tạo mảng `res` dài `2n - 1` toàn số 0 và mảng `used`.
2. Hàm `place(i)`: bỏ qua các ô đã điền; nếu vượt cuối mảng thì trả về đúng.
3. Thử `v` từ `n` xuống 1 chưa dùng: tính ô bạn `j`; nếu hợp lệ thì điền cả hai ô, gọi `place(i + 1)`; nếu thất bại thì xóa và thử số kế.
4. Gọi `place(0)` và trả về `res`.

### Độ phức tạp

- **Thời gian:** về lý thuyết là hàm mũ, nhưng với `n <= 20` và thứ tự thử "lớn trước", việc tìm kiếm kết thúc gần như tức thì.
- **Bộ nhớ:** O(n) cho mảng, cờ đánh dấu và ngăn xếp đệ quy.

### Sau bài này bạn nên biết

- **Lớn nhất theo từ điển + quay lui** = điền từ trái sang, thử lựa chọn lớn nhất trước, dừng ở lời giải đầu tiên.
- Khi một lựa chọn chiếm **nhiều ô cùng lúc**, nhớ nhảy qua ô đã điền thay vì đặt đè.
- Nhớ trường hợp đặc biệt: số 1 chỉ chiếm một ô.
- Hoàn tác đầy đủ (cả hai ô và cờ `used`) khi quay lui, nếu không trạng thái sẽ bị bẩn.

### Bài nâng cao gợi ý

- [51. N-Queens](#p0051): N-Queens, quay lui đặt quân với ràng buộc lẫn nhau.
- [37. Sudoku Solver](#p0037): Sudoku Solver, quay lui điền ô với nhiều ràng buộc hơn.
- [526. Beautiful Arrangement](#p0526): quay lui xây hoán vị thỏa điều kiện theo vị trí.
- [1415. The k-th Lexicographical String of All Happy Strings of Length n](04-xu-ly-chuoi.md#p1415): sinh chuỗi theo thứ tự từ điển bằng quay lui.

### Bài liên quan (cùng tag)

- [37. Sudoku Solver](#p0037) (Array, Backtracking)
- [39. Combination Sum](#p0039) (Array, Backtracking)
- [40. Combination Sum II](#p0040) (Array, Backtracking)
- [46. Permutations](#p0046) (Array, Backtracking)
- [47. Permutations II](#p0047) (Array, Backtracking)
- [51. N-Queens](#p0051) (Array, Backtracking)

---

## <a id="p1723"></a>1723. Find Minimum Time to Finish All Jobs

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/find-minimum-time-to-finish-all-jobs/) · [Lời giải 4 ngôn ngữ](../../hard/1723-find-minimum-time-to-finish-all-jobs/) · **[▶ Xem hoạt hình](../../hard/1723-find-minimum-time-to-finish-all-jobs/animation.html)**

### Bài toán hỏi gì

Có tối đa 12 công việc, mỗi việc có thời lượng, và `k` người làm. Mỗi việc giao cho đúng một người; thời gian làm của một người là tổng thời lượng các việc của họ. Hỏi giá trị nhỏ nhất có thể của thời gian làm **lớn nhất** trong số các người.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumTimeRequired(jobs: int[], k: int) → int`

```text
jobs = [3, 2, 3], k = 3
→ 3

jobs = [1, 2, 4, 7, 8], k = 2
→ 11

jobs = [5], k = 1
→ 5
```

### Giải thích ví dụ

Ở ví dụ thứ hai, giao việc 1, 2, 8 cho một người (tổng 11) và việc 4, 7 cho người kia (tổng 11). Tổng thời lượng là 22 chia cho hai người, nên người làm nhiều nhất không thể dưới 11.

### Giới hạn

- `1 ≤ k ≤ jobs.length ≤ 12`
- `1 ≤ jobs[i] ≤ 10⁷`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách giao, `k^n` khả năng (tới 12^12), quá nhiều.
- **Câu hỏi then chốt:** *"cực tiểu của cực đại" có gợi ý gì?* Đảo câu hỏi thành dạng có/không: **có thể giữ mọi người trong giới hạn `T` không?** Câu hỏi này đơn điệu theo `T` (giới hạn lớn hơn không bao giờ khó hơn), nên **tìm kiếm nhị phân trên đáp án** trong khoảng `[max(jobs), sum(jobs)]`.
- **Kiểm tra khả thi** bằng quay lui giao từng việc cho từng người, kèm ba nhát cắt tỉa mạnh:
  - **Việc lớn trước:** việc lớn khó xếp nhất, nên ngõ cụt lộ ra sớm, gần gốc cây tìm kiếm.
  - **Tải bằng nhau là như nhau:** hai người đang có cùng tổng tải thì giao việc cho ai cũng cho trạng thái đối xứng; chỉ thử một.
  - **Người trống thất bại thì dừng:** nếu giao việc cho một người đang trống mà thất bại, giao cho người trống khác cũng thất bại.
- Có lời giải khác bằng quy hoạch động trên bitmask tập con, O(k · 3^n); cách tìm nhị phân + cắt tỉa dễ viết hơn và rất nhanh với `n <= 12`.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án (hàm kiểm tra đơn điệu), xem [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069).
- Quay lui với hoàn tác trạng thái, xem [39. Combination Sum](#p0039).
- Kỹ thuật phá đối xứng khi tìm kiếm.

### Ý tưởng và sơ đồ

Khung tổng thể:

```mermaid
flowchart TD
    A["lo = max(jobs), hi = sum(jobs)"] --> B{"lo < hi?"}
    B -- "Không" --> R(["Trả về lo"])
    B -- "Có" --> C["mid = (lo + hi) / 2"]
    C --> D{"fits(mid)?<br/>quay lui có cắt tỉa"}
    D -- "Có" --> E["hi = mid"] --> B
    D -- "Không" --> F["lo = mid + 1"] --> B
```

Bên trong `fits(T)`, quyết định cho việc thứ `i`:

```mermaid
flowchart TD
    J["Việc i (đã sắp giảm dần)"] --> W["Xét người w lần lượt"]
    W --> Q1{"Tải w đã thử<br/>hoặc tải + việc > T?"}
    Q1 -- "Có" --> W
    Q1 -- "Không" --> P["Giao việc, đệ quy i + 1"]
    P --> Q2{"Thành công?"}
    Q2 -- "Có" --> OK(["Khả thi"])
    Q2 -- "Không" --> U["Gỡ việc ra"]
    U --> Q3{"Người w trống?"}
    Q3 -- "Có" --> NO(["Dừng thử việc i: thất bại"])
    Q3 -- "Không" --> W
```

Ví dụ `jobs = [1, 2, 4, 7, 8]`, `k = 2`: tổng 22, nên giới hạn ít nhất là 11. Với `T = 11`, xếp `8 + 2 + 1` và `7 + 4` vừa khít, nên đáp án là 11.

### Các bước giải

1. Sắp xếp các việc giảm dần.
2. Tìm nhị phân `T` trong `[max(jobs), sum(jobs)]`.
3. `fits(T)`: quay lui theo từng việc, thử từng người còn chỗ, bỏ qua tải đã thử, gỡ khi thất bại và dừng khi người trống thất bại.
4. Nếu `fits(mid)` đúng thì thu hẹp về nửa dưới, ngược lại nửa trên; trả về cận cuối.

### Độ phức tạp

- **Thời gian:** trường hợp xấu O(log(sum) · k^n), nhưng nhờ cắt tỉa, thực tế rất nhỏ với `n <= 12`.
- **Bộ nhớ:** O(n + k) cho mảng tải và ngăn xếp đệ quy.

### Sau bài này bạn nên biết

- **"Cực tiểu của giá trị lớn nhất"** gần như luôn gợi ý tìm nhị phân trên đáp án.
- **Phá đối xứng** (người có tải giống nhau, người trống) là chìa khóa làm quay lui nhanh.
- Sắp xếp giảm dần trước khi quay lui giúp thất bại đến sớm.
- Biết thêm phương án bitmask DP khi `n` nhỏ và cần độ phức tạp đảm bảo.

### Bài nâng cao gợi ý

- [698. Partition to K Equal Sum Subsets](#p0698): chia thành `k` nhóm tổng bằng nhau, cùng các nhát cắt tỉa.
- [473. Matchsticks to Square](#p0473): trường hợp `k = 4` của bài chia nhóm.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): tìm nhị phân trên đáp án, nhưng các phần phải liên tiếp nên kiểm tra tham lam.
- [2305. Fair Distribution of Cookies](#p2305): gần như cùng bài với dữ liệu nhỏ hơn.

### Bài liên quan (cùng tag)

- [473. Matchsticks to Square](#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](#p0526) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [698. Partition to K Equal Sum Subsets](#p0698) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [996. Number of Squareful Arrays](#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p1774"></a>1774. Closest Dessert Cost

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Knapsack Problem, Mixed Knapsack · [Đề bài trên LeetCode](https://leetcode.com/problems/closest-dessert-cost/) · [Lời giải 4 ngôn ngữ](../../medium/1774-closest-dessert-cost/) · **[▶ Xem hoạt hình](../../medium/1774-closest-dessert-cost/animation.html)**

### Bài toán hỏi gì

Một món tráng miệng gồm đúng một loại đế và, với mỗi loại topping, có thể lấy 0, 1 hoặc 2 phần. Hãy tìm tổng giá gần giá mục tiêu nhất; nếu hai tổng cách đều mục tiêu thì chọn tổng rẻ hơn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `closestCost(baseCosts: int[], toppingCosts: int[], target: int) → int`

```text
baseCosts = [1, 7], toppingCosts = [3, 4], target = 10
→ 10

baseCosts = [2, 3], toppingCosts = [4, 5, 100], target = 18
→ 17

baseCosts = [3, 10], toppingCosts = [2, 5], target = 9
→ 8
```

### Giải thích ví dụ

Chọn đế giá 7 và một phần topping giá 3, tổng là `7 + 3 = 10`, đúng bằng giá mục tiêu nên không thể gần hơn.

### Giới hạn

- `n = baseCosts.length`
- `m = toppingCosts.length`
- `1 ≤ n, m ≤ 10`
- `1 ≤ baseCosts[i], toppingCosts[i] ≤ 10⁴`
- `1 ≤ target ≤ 10⁴`

### Cách nghĩ

- **Đọc kỹ ràng buộc trước khi nghĩ thuật toán.** Có tối đa 10 đế và 10 loại topping. Mỗi topping có 3 lựa chọn, nên một đế chỉ có 3¹⁰ = 59 049 tổ hợp, nhân 10 đế là khoảng 600 nghìn. Con số này đủ nhỏ để **duyệt hết**. Đây là bài học quan trọng: không phải bài nào có tag "Knapsack" cũng cần DP.
- **Mô hình hoá thành cây quyết định:** ở tầng `i` ta quyết định topping thứ `i` lấy mấy phần. Mỗi lá là một món tráng miệng hoàn chỉnh. DFS đi qua mọi nút và cập nhật đáp án tốt nhất.
- **Cắt tỉa nhờ tính đơn điệu:** giá topping đều dương, nên dọc một nhánh giá chỉ **tăng**. Khi giá hiện tại đã `≥ target`, mọi thứ thêm vào chỉ đẩy nó ra xa hơn, nên dừng nhánh đó ngay. Cắt tỉa này không đổi độ phức tạp xấu nhất nhưng thường làm cây nhỏ đi rất nhiều.
- **Cách khác (DP kiểu knapsack):** đánh dấu mọi tổng đạt được tới khoảng `2·target` trong mảng boolean, mỗi topping xử lý như "0, 1 hoặc 2 vật". Cách này hợp khi số topping lớn nhưng giá nhỏ. Với ràng buộc hiện tại, quay lui đơn giản và đủ nhanh.
- **Đừng quên luật hoà:** so sánh theo cặp (khoảng cách tới target, giá). Khoảng cách nhỏ hơn thắng; bằng nhau thì giá nhỏ hơn thắng.

### Kiến thức cần có trước

- Đệ quy và quay lui: duyệt cây lựa chọn (xem [78. Subsets](#p0078), [39. Combination Sum](#p0039)).
- Ý tưởng cắt tỉa nhánh khi biết chắc nhánh đó không thể tốt hơn.
- Bài toán cái túi cơ bản, để hiểu lời giải DP thay thế.

### Ý tưởng và sơ đồ

Cây quyết định với đế giá 3, topping `[2, 5]`, target 9 (mỗi nút ghi giá hiện tại):

```mermaid
flowchart TD
    R["Đế: 3"] -- "0 × 2" --> A["3"]
    R -- "1 × 2" --> B["5"]
    R -- "2 × 2" --> C["7"]
    A -- "0 × 5" --> A0["3"]
    A -- "1 × 5" --> A1["8 ✔ cách 1"]
    A -- "2 × 5" --> A2["13"]
    B -- "0 × 5" --> B0["5"]
    B -- "1 × 5" --> B1["10 ✔ cách 1"]
    B -- "2 × 5" --> B2["15"]
    C -- "0 × 5" --> C0["7"]
    C -- "1 × 5" --> C1["12"]
    C -- "2 × 5" --> C2["17"]
```

Có hai tổng cùng cách 9 một đơn vị là 8 và 10; luật hoà chọn **8**. Với đế 10 thì ngay từ gốc giá đã `≥ 9`, nhánh dừng luôn mà không cần duyệt topping.

Quy tắc xử lý tại mỗi nút:

```mermaid
flowchart TD
    N["Nút (i, cur)"] --> U["So cur với best:<br/>khoảng cách nhỏ hơn thắng,<br/>bằng nhau thì giá nhỏ hơn thắng"]
    U --> Q{"i = số topping<br/>hoặc cur ≥ target?"}
    Q -- "Có" --> S(["Dừng nhánh"])
    Q -- "Không" --> K["Gọi dfs(i+1, cur + k·topping[i])<br/>với k = 0, 1, 2"]
```

### Các bước giải

1. Khởi tạo `best` bằng giá đế đầu tiên.
2. Với mỗi đế, gọi `dfs(0, giá đế)`.
3. Trong `dfs(i, cur)`: cập nhật `best` theo luật so sánh; nếu đã hết topping hoặc `cur ≥ target` thì quay về.
4. Ngược lại, gọi đệ quy với 0, 1, 2 phần topping `i`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n · 3^m) trong trường hợp xấu nhất (n đế, m topping), khoảng 600 nghìn nút.
- **Bộ nhớ:** O(m) cho ngăn xếp đệ quy.

### Sau bài này bạn nên biết

- **Ước lượng không gian tìm kiếm** từ ràng buộc: 3¹⁰ hay 2²⁰ đều duyệt hết được; đó là tín hiệu cho quay lui.
- **Cắt tỉa dựa trên tính đơn điệu:** khi giá trị chỉ tăng dọc nhánh, vượt ngưỡng là dừng.
- Mỗi món có "0, 1 hoặc 2 lần" là một dạng **knapsack bị chặn số lượng**; khi giá trị nhỏ thì DP trên tổng là lựa chọn thay thế.
- Cẩn thận luật hoà: so sánh theo cặp khoá thay vì chỉ một tiêu chí.

### Bài nâng cao gợi ý

- [39. Combination Sum](#p0039): quay lui chọn số lần dùng mỗi phần tử để đạt đúng một tổng.
- [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416): DP knapsack trên tổng, cách thay thế khi không duyệt hết được.
- [1755. Closest Subsequence Sum](10-quy-hoach-dong.md#p1755): tổng gần mục tiêu nhất nhưng với 40 phần tử, cần chia đôi (meet in the middle).
- [518. Coin Change II](10-quy-hoach-dong.md#p0518): đếm số cách đạt tổng, knapsack không giới hạn số lượng.

### Bài liên quan (cùng tag)

- [494. Target Sum](10-quy-hoach-dong.md#p0494) (Array, Backtracking, Dynamic Programming, Knapsack Problem)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Dynamic Programming, Knapsack Problem)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, Dynamic Programming)
- [322. Coin Change](10-quy-hoach-dong.md#p0322) (Array, Dynamic Programming, Knapsack Problem)
- [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416) (Array, Dynamic Programming, Knapsack Problem)
- [473. Matchsticks to Square](#p0473) (Array, Backtracking, Dynamic Programming)

---

## <a id="p1849"></a>1849. Splitting a String Into Descending Consecutive Values

**Độ khó:** Trung bình · **Tag:** String, Backtracking, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/) · [Lời giải 4 ngôn ngữ](../../medium/1849-splitting-a-string-into-descending-consecutive-values/) · **[▶ Xem hoạt hình](../../medium/1849-splitting-a-string-into-descending-consecutive-values/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ số. Hỏi có thể cắt nó thành **ít nhất hai** đoạn sao cho giá trị số của các đoạn (cho phép số 0 đứng đầu) **giảm đúng 1** từ đoạn này sang đoạn kế tiếp hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `splitString(s: string) → bool`

```text
s = "1234"
→ false

s = "050043"
→ true

s = "9080701"
→ false
```

### Giải thích ví dụ

Ở ví dụ thứ hai, cắt `"050043"` thành `"05"`, `"004"`, `"3"` thì giá trị các đoạn là 5, 4, 3, mỗi đoạn kém đoạn trước đúng 1, nên kết quả là `true`. Còn với `"1234"` không cách cắt nào cho dãy giảm 1, chẳng hạn `1 | 2 | 3 | 4` lại tăng dần.

### Giới hạn

- `1 ≤ s.length ≤ 20`
- `s` chỉ gồm các chữ số

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt vết cắt: có 2^(n-1) cách, với `n ≤ 20` là khoảng nửa triệu, mỗi cách lại phải kiểm tra. Chạy được nhưng thô.
- **Câu hỏi then chốt:** trong một cách cắt hợp lệ, có bao nhiêu thứ thật sự "được chọn"? Chỉ **đoạn đầu tiên**. Khi biết giá trị đầu là `v`, đoạn sau **bắt buộc** bằng `v - 1`, rồi `v - 2`... Mọi thứ sau đó bị ép.
- Vậy chỉ cần thử mọi tiền tố làm đoạn đầu (trừ cả chuỗi), rồi kiểm tra phần còn lại.
- **Cắt tỉa:** khi đọc thêm chữ số, giá trị chỉ **tăng hoặc giữ nguyên** (giữ nguyên khi đang đọc các số 0 đứng đầu). Nên vừa vượt quá giá trị cần tìm là dừng ngay.
- Vì sao vẫn cần **quay lui**? Do số 0 đứng đầu: `"0090"` và `"090"` cùng có giá trị 90, nên có thể có nhiều vị trí cắt cho cùng giá trị cần tìm; vị trí đầu tiên chưa chắc dẫn tới lời giải.
- **Bẫy tràn số:** đoạn đầu có thể dài 19 chữ số, vượt `long` có dấu (khoảng 9,22·10¹⁸). Python không lo; JS/TS dùng `BigInt`; C# dùng `decimal`.

### Kiến thức cần có trước

- Quay lui (backtracking) cơ bản: thử, đệ quy, quay lại.
- Đọc số từ chuỗi từng chữ số: `val = val * 10 + d`.
- Giới hạn kiểu số nguyên và cách tránh tràn.
- Bài chia chuỗi tương tự: [93. Restore IP Addresses](#p0093).

### Ý tưởng và sơ đồ

Với `s = "050043"`: thử đoạn đầu `"0"` (0), `"05"` (5)...

```mermaid
flowchart TD
    R["s = 050043"] --> A["đầu = 0<br/>cần -1: không thể"]
    R --> B["đầu = 05 = 5<br/>cần 4"]
    B --> B1["đọc 0: 0 ≤ 4"]
    B1 --> B2["đọc 00: 0 ≤ 4"]
    B2 --> B3["đọc 004: bằng 4<br/>cần 3"]
    B3 --> B4["đọc 3: bằng 3<br/>hết chuỗi"]
    B4 --> OK(["true"])
```

Logic của hàm kiểm tra phần còn lại:

```mermaid
flowchart TD
    S["restFits(i, prev)"] --> E{"i == n?"}
    E -- "Có" --> T(["true"])
    E -- "Không" --> L["Đọc thêm một chữ số vào val"]
    L --> G{"val > prev - 1?"}
    G -- "Có" --> F(["false: dừng sớm"])
    G -- "Không" --> Q{"val == prev - 1?"}
    Q -- "Có" --> REC{"restFits(j + 1, val)?"}
    REC -- "Có" --> T
    REC -- "Không" --> L
    Q -- "Không" --> L
```

### Các bước giải

1. Với mỗi điểm kết thúc `j` của đoạn đầu (chừa lại ít nhất một ký tự), tính giá trị `first`.
2. Gọi `restFits(j + 1, first)`:
   - Nếu đã hết chuỗi, thành công.
   - Đọc từng chữ số vào `val`; nếu `val > prev - 1` thì dừng; nếu `val == prev - 1` thì đệ quy từ vị trí kế tiếp với `val`.
3. Nếu có đoạn đầu nào thành công, trả về true; ngược lại false.

### Độ phức tạp

- **Thời gian:** O(n²) về số cặp (đoạn đầu, vị trí cắt) đáng kể; nhờ cắt tỉa nên rất nhỏ với `n ≤ 20`.
- **Bộ nhớ:** O(n) cho độ sâu đệ quy.

### Sau bài này bạn nên biết

- Trong bài quay lui, hãy tìm xem **bao nhiêu lựa chọn thật sự tự do**. Thường chỉ lựa chọn đầu tiên tự do, phần sau bị ép, làm không gian tìm kiếm co lại rất nhiều.
- Tính **đơn điệu** (đọc thêm chữ số không làm số nhỏ đi) cho phép dừng sớm.
- Số 0 đứng đầu là nguồn gây lỗi kinh điển trong các bài chia chuỗi số.
- Luôn ước lượng độ lớn số trước khi chọn kiểu dữ liệu: 20 chữ số không vừa `long`.
- Nhớ điều kiện "ít nhất hai đoạn": đoạn đầu không được là cả chuỗi.

### Bài nâng cao gợi ý

- [842. Split Array into Fibonacci Sequence](04-xu-ly-chuoi.md#p0842): chọn hai đoạn đầu, phần sau bị ép theo quy luật Fibonacci.
- [306. Additive Number](04-xu-ly-chuoi.md#p0306): cùng ý tưởng, chỉ hỏi có/không.
- [93. Restore IP Addresses](#p0093): chia chuỗi thành địa chỉ IP, có ràng buộc số 0 đứng đầu.
- [131. Palindrome Partitioning](#p0131): quay lui chia chuỗi thành các đoạn đối xứng.

### Bài liên quan (cùng tag)

- [816. Ambiguous Coordinates](04-xu-ly-chuoi.md#p0816) (Backtracking, Enumeration, String)
- [949. Largest Time for Given Digits](#p0949) (Backtracking, Enumeration, String)
- [2014. Longest Subsequence Repeated k Times](04-xu-ly-chuoi.md#p2014) (Backtracking, Enumeration, String)
- [3799. Word Squares II](#p3799) (Backtracking, Enumeration, String)
- [3955. Valid Binary Strings With Cost Limit](04-xu-ly-chuoi.md#p3955) (Backtracking, Enumeration, String)
- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking, String)

---

## <a id="p1986"></a>1986. Minimum Number of Work Sessions to Finish the Tasks

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/) · [Lời giải 4 ngôn ngữ](../../medium/1986-minimum-number-of-work-sessions-to-finish-the-tasks/) · **[▶ Xem hoạt hình](../../medium/1986-minimum-number-of-work-sessions-to-finish-the-tasks/animation.html)**

### Bài toán hỏi gì

Có tối đa 14 công việc, mỗi việc cần một số giờ nhất định và phải làm trọn trong **một** phiên làm việc; mỗi phiên dài tối đa `sessionTime` giờ. Tìm số phiên ít nhất để làm xong mọi việc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minSessions(tasks: int[], sessionTime: int) → int`

```text
tasks = [1, 2, 3], sessionTime = 3
→ 2

tasks = [3, 1, 3, 1, 1], sessionTime = 8
→ 2

tasks = [1, 2, 3, 4, 5], sessionTime = 15
→ 1
```

### Giải thích ví dụ

Phiên đầu làm hai việc 1 giờ và 2 giờ, vừa đủ 3 giờ; phiên sau làm việc 3 giờ. Tổng thời gian là 6 giờ mà mỗi phiên tối đa 3 giờ, nên không thể ít hơn 2 phiên.

### Giới hạn

- `n = tasks.length`
- `1 ≤ n ≤ 14`
- `1 ≤ tasks[i] ≤ 10`
- `max(tasks[i]) ≤ sessionTime ≤ 15`

### Cách nghĩ

- **Nhận dạng:** đây là bài **xếp thùng** (bin packing), bài toán NP-khó. Không có thuật toán tham lam đúng (ví dụ "việc lớn trước, nhét vào phiên đầu tiên còn chỗ" có thể sai).
- **Tín hiệu kích thước:** n ≤ 14 gợi ý duyệt **tập con** bằng bitmask: 2^14 = 16384 tập.
- **Cách thứ nhất (DP tập con thuần):** `dp[mask]` = số phiên ít nhất cho tập việc `mask`, chuyển bằng cách tách ra một tập con vừa một phiên. Phải duyệt mọi tập con của mọi mask: O(3^n), khoảng 4,8 triệu, chạy được nhưng nặng.
- **Cách thứ hai, gọn hơn:** tưởng tượng làm các việc **lần lượt** và xếp tham lam: việc mới vừa phiên hiện tại thì cho vào, không thì mở phiên mới. Mọi cách xếp đều tạo ra được bằng **một thứ tự** nào đó, nên chỉ cần tối ưu trên mọi thứ tự. Với mỗi tập `mask` đã làm, ghi lại cặp **(số phiên, giờ đã dùng ở phiên cuối)**, chọn cặp nhỏ nhất theo thứ tự từ điển.
- **Vì sao so sánh từ điển là đủ:** ít phiên hơn thì không bao giờ tệ hơn (cùng lắm mở thêm một phiên), và cùng số phiên thì phiên cuối càng trống càng có lợi.

### Kiến thức cần có trước

- Biểu diễn tập con bằng bitmask: kiểm tra `(mask >> i) & 1`, thêm phần tử `mask | (1 << i)`.
- DP trên tập con: duyệt mask tăng dần thì mọi tập con nhỏ hơn đã được tính.
- Bài xếp nhóm cùng loại: [698. Partition to K Equal Sum Subsets](#p0698).

### Ý tưởng và sơ đồ

Chuyển trạng thái khi thêm việc `i` vào tập `mask` có trạng thái `(c, u)`:

```mermaid
flowchart TD
    S["Trạng thái của mask: (c, u)<br/>c phiên, phiên cuối đã dùng u giờ"] --> Q{"u + t[i] ≤ sessionTime?"}
    Q -- "Có: vừa phiên hiện tại" --> A["(c, u + t[i])"]
    Q -- "Không: mở phiên mới" --> B["(c + 1, t[i])"]
    A --> M["So với best[mask | 1 << i]<br/>giữ cặp nhỏ hơn theo từ điển"]
    B --> M
```

Ví dụ `tasks = [1, 2, 3]`, `sessionTime = 3`. Một chuỗi chuyển trạng thái tốt nhất:

```mermaid
flowchart LR
    E["{} : (1, 0)"] -- "thêm 1" --> A["{1} : (1, 1)"]
    A -- "thêm 2" --> B["{1, 2} : (1, 3)"]
    B -- "thêm 3: 3 + 3 > 3" --> C["{1, 2, 3} : (2, 3)"]
    C --> R(["Đáp án: 2 phiên"])
```

### Các bước giải

1. `best[0] = (1, 0)` (một phiên rỗng đang mở); các mask khác là vô cực.
2. Duyệt `mask` tăng dần; với mỗi việc `i` chưa có trong `mask`, tính cặp mới như sơ đồ và cập nhật `best[mask | 1 << i]` nếu nhỏ hơn.
3. Trả về số phiên của `best[(1 << n) − 1]`.

### Độ phức tạp

- **Thời gian:** O(2^n · n), khoảng 230 nghìn bước với n = 14.
- **Bộ nhớ:** O(2^n) cho hai mảng (số phiên, giờ đã dùng).

### Sau bài này bạn nên biết

- n ≤ 15 đến 20 là tín hiệu mạnh cho **DP bitmask**.
- Mẹo "xếp lần lượt + trạng thái là cặp (số thùng, phần đã đầy của thùng cuối)" biến bài chia nhóm từ O(3^n) về O(2^n · n).
- Lập luận "trạng thái trội": chỉ cần giữ cặp tốt nhất vì mọi tương lai từ cặp tốt hơn đều không tệ hơn.
- Bẫy: tham lam theo một thứ tự cố định (kể cả sắp giảm dần) không đảm bảo tối ưu.

### Bài nâng cao gợi ý

- [698. Partition to K Equal Sum Subsets](#p0698): cùng mẹo trạng thái "phần đã đầy của nhóm hiện tại".
- [473. Matchsticks to Square](#p0473): chia que diêm thành 4 cạnh bằng nhau, cùng kỹ thuật.
- [1723. Find Minimum Time to Finish All Jobs](#p1723): chia việc cho k người để thời gian lớn nhất nhỏ nhất, DP tập con hoặc quay lui có cắt tỉa.
- [2305. Fair Distribution of Cookies](#p2305): phiên bản nhỏ hơn của bài trên, luyện quay lui.

### Bài liên quan (cùng tag)

- [473. Matchsticks to Square](#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](#p0526) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [698. Partition to K Equal Sum Subsets](#p0698) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [996. Number of Squareful Arrays](#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p2035"></a>2035. Partition Array Into Two Arrays to Minimize Sum Difference

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Binary Search, Dynamic Programming, Bit Manipulation, Meet in the Middle, Sorting, Ordered Set, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/) · [Lời giải 4 ngôn ngữ](../../hard/2035-partition-array-into-two-arrays-to-minimize-sum-difference/) · **[▶ Xem hoạt hình](../../hard/2035-partition-array-into-two-arrays-to-minimize-sum-difference/animation.html)**

### Bài toán hỏi gì

Mảng có `2n` số nguyên (có thể âm) phải chia thành hai mảng, mỗi mảng **đúng `n`** phần tử. Tìm giá trị nhỏ nhất của trị tuyệt đối hiệu hai tổng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumDifference(nums: int[]) → int`

```text
nums = [3, 9, 7, 3]
→ 2

nums = [-36, 36]
→ 72

nums = [2, -1, 0, 4, -2, -9]
→ 0
```

### Giải thích ví dụ

Chia thành `[3, 9]` và `[7, 3]` thì hai tổng là 12 và 10, lệch nhau 2. Cách chia khác về giá trị là `[3, 3]` và `[9, 7]` cho 6 và 16, lệch tới 10, nên đáp án là 2.

### Giới hạn

- `1 ≤ n ≤ 15`
- `nums.length = 2 * n`
- `-10⁷ ≤ nums[i] ≤ 10⁷`

### Cách nghĩ

- **Đổi bài:** nếu một nửa có tổng `S` thì hiệu là `|total - 2S|`. Vậy cần chọn `n` phần tử có tổng **gần `total / 2` nhất**.
- **Ngây thơ:** thử mọi cách chọn `n` trong `2n`: C(30, 15) ≈ 1,55·10^8 tổ hợp, mỗi cái lại phải cộng tổng, quá chậm.
- **DP theo tổng (kiểu cái túi)?** Giá trị tới ±10^7, có số âm, nên bảng theo tổng quá lớn. Đây là tín hiệu: `n` nhỏ (≤ 15) nhưng giá trị lớn, nghĩ tới **duyệt bitmask**.
- **2^30 vẫn quá nhiều, nhưng 2^15 = 32768 thì rất nhỏ.** Đó là ý tưởng **gặp nhau ở giữa (meet in the middle)**: chia mảng thành nửa trái và nửa phải, mỗi nửa `n` phần tử, liệt kê riêng mọi tập con của từng nửa, rồi ghép.
- **Câu hỏi mở khóa:** ghép thế nào để vẫn đảm bảo "đúng `n` phần tử"? Nếu lấy `k` phần tử từ nửa trái thì phải lấy **đúng `n - k`** từ nửa phải. Vì vậy ta **nhóm tổng tập con theo kích thước**: `left[k]` và `right[n - k]`.
- Với mỗi tổng trái `a` (kích thước `k`), cần tổng phải `b` gần `total/2 - a` nhất. Sắp xếp `right[n - k]` rồi **tìm kiếm nhị phân**, xét hai ứng viên kề vị trí tìm được.

### Kiến thức cần có trước

- Duyệt mọi tập con bằng bitmask.
- Tìm kiếm nhị phân (lower bound) trên mảng đã sắp xếp.
- [1. Two Sum](01-mang-va-bang-bam.md#p0001): tư duy "phần bù": biết `a`, phần còn thiếu là bao nhiêu.
- Bài chia tập con có tổng bằng nhau (cái túi) để thấy vì sao DP theo tổng không dùng được ở đây.

### Ý tưởng và sơ đồ

Sơ đồ gặp nhau ở giữa:

```mermaid
flowchart TD
    A["nums (2n phần tử)"] --> L["Nửa trái: n phần tử"]
    A --> R["Nửa phải: n phần tử"]
    L --> LS["2^n tổng tập con<br/>nhóm theo kích thước k"]
    R --> RS["2^n tổng tập con<br/>nhóm theo kích thước, sắp xếp"]
    LS --> M["Với mỗi a trong left[k]:<br/>tìm nhị phân trong right[n - k]<br/>giá trị gần total/2 - a"]
    RS --> M
    M --> O(["min |total - 2(a + b)|"])
```

Ví dụ `[3, 9, 7, 3]`, `n = 2`, `total = 22`, mục tiêu tổng 11. Trái `[3, 9]`, phải `[7, 3]`:

```mermaid
flowchart LR
    K0["k = 0: a = 0<br/>right[2] = {10}<br/>hiệu |22 - 20| = 2"] --> K1["k = 1: a ∈ {3, 9}<br/>right[1] = {3, 7}<br/>a=3,b=7 → 10 → hiệu 2<br/>a=9,b=3 → 12 → hiệu 2"]
    K1 --> K2["k = 2: a = 12<br/>right[0] = {0}<br/>hiệu 2"]
    K2 --> R(["Đáp án 2"])
```

### Các bước giải

1. Tách `nums` thành nửa trái và nửa phải, mỗi nửa `n` phần tử; tính `total`.
2. Với mỗi nửa, duyệt `2^n` mask, cộng tổng và đếm số bit, đưa tổng vào danh sách theo số bit.
3. Sắp xếp mọi danh sách của nửa phải.
4. Với mỗi `k` và mỗi `a` trong `left[k]`: tìm vị trí `j` của `(total - 2a) / 2` (làm tròn xuống) trong `right[n - k]`, thử `j - 1` và `j`, cập nhật `|total - 2(a + b)|`.
5. Trả về giá trị nhỏ nhất (dừng sớm khi gặp 0).

### Độ phức tạp

- **Thời gian:** O(2^n · n): sinh tổng O(2^n · n), sắp xếp và tìm nhị phân O(2^n · log 2^n) = O(2^n · n).
- **Bộ nhớ:** O(2^n) cho các danh sách tổng.

### Sau bài này bạn nên biết

- Dấu hiệu dùng **meet in the middle**: n khoảng 30–40, giá trị lớn (DP theo tổng không khả thi), và 2^n quá lớn nhưng 2^(n/2) thì nhỏ.
- Khi có ràng buộc số lượng phần tử, hãy **nhóm theo kích thước** trước khi ghép, thay vì ghép tùy ý.
- Với số âm, phép chia làm tròn xuống khác nhau giữa các ngôn ngữ (Python `//` làm tròn xuống, C# `/` làm tròn về 0). Hãy viết hàm chia làm tròn xuống riêng hoặc luôn xét cả hai ứng viên kề nhau.
- Ghép hai danh sách cũng có thể dùng hai con trỏ (một tăng, một giảm) thay cho tìm kiếm nhị phân.

### Bài nâng cao gợi ý

- [1755. Closest Subsequence Sum](10-quy-hoach-dong.md#p1755): meet in the middle thuần túy, không ràng buộc kích thước.
- [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416): chia tập khi giá trị nhỏ, giải bằng DP cái túi.
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805): chia tập có ràng buộc kích thước, cũng dùng gặp nhau ở giữa hoặc DP theo kích thước.
- [1049. Last Stone Weight II](10-quy-hoach-dong.md#p1049): thu nhỏ hiệu hai nhóm, giải bằng DP theo tổng.

### Bài liên quan (cùng tag)

- [1755. Closest Subsequence Sum](10-quy-hoach-dong.md#p1755) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Meet in the Middle, Sorting, Two Pointers)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Binary Search, Bit Manipulation, Dynamic Programming, Sorting, Two Pointers)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Meet in the Middle)
- [2713. Maximum Strictly Increasing Cells in a Matrix](14-do-thi-bfs-dfs.md#p2713) (Array, Binary Search, Dynamic Programming, Ordered Set, Sorting)
- [3186. Maximum Total Damage With Spell Casting](02-hai-con-tro.md#p3186) (Array, Binary Search, Dynamic Programming, Sorting, Two Pointers)
- [3801. Minimum Cost to Merge Sorted Lists](10-quy-hoach-dong.md#p3801) (Array, Binary Search, Bit Manipulation, Dynamic Programming, Two Pointers)

---

## <a id="p2056"></a>2056. Number of Valid Move Combinations On Chessboard

**Độ khó:** Khó · **Tag:** Array, String, Backtracking, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/) · [Lời giải 4 ngôn ngữ](../../hard/2056-number-of-valid-move-combinations-on-chessboard/) · **[▶ Xem hoạt hình](../../hard/2056-number-of-valid-move-combinations-on-chessboard/animation.html)**

### Bài toán hỏi gì

Trên bàn cờ 8 x 8 có tối đa bốn quân (xe, tượng, và nhiều nhất một hậu). Mỗi quân chọn một ô đích theo một hướng đi hợp lệ của nó (hoặc đứng yên), rồi tất cả cùng trượt mỗi giây một ô và dừng ở đích của mình. Đếm số cách chọn đích sao cho không lúc nào hai quân đứng chung một ô.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countCombinations(pieces: string[], positions: int[][]) → int`

```text
pieces = ["rook"], positions = [[1, 1]]
→ 15

pieces = ["queen"], positions = [[1, 1]]
→ 22

pieces = ["bishop"], positions = [[4, 3]]
→ 12
```

### Giải thích ví dụ

Chỉ có một quân xe ở góc bàn cờ nên không lo va chạm. Nó có thể đứng yên (1 cách), đi dọc tới 7 ô khác hoặc đi ngang tới 7 ô khác, tổng cộng `1 + 7 + 7 = 15` cách.

### Giới hạn

- `n = pieces.length`
- `n = positions.length`
- `1 ≤ n ≤ 4`
- `pieces` chỉ chứa các chuỗi `"rook"`, `"queen"` và `"bishop"`
- Trên bàn cờ có nhiều nhất một quân hậu
- `1 ≤ r_i, c_i ≤ 8`
- Các vị trí `positions[i]` đôi một khác nhau

### Cách nghĩ

- **Ước lượng không gian tìm kiếm trước:** hậu có tối đa 27 ô đích + đứng yên = 28 lựa chọn, xe luôn có 14 + 1 = 15, tượng tối đa 13 + 1 = 14. Bốn quân cho dưới 100 nghìn tổ hợp. Vậy **liệt kê hết là khả thi**; cái khó không nằm ở tốc độ mà ở việc kiểm tra va chạm cho đúng.
- **Cái khó thật sự là thời gian:** hai quân có thể va nhau giữa đường, hoặc một quân đã dừng và quân khác đi ngang qua ô đó sau này. So sánh chỉ ô đích là sai.
- **Câu hỏi then chốt:** làm sao biến "va chạm theo thời gian" thành phép so sánh đơn giản? Hãy mô tả mỗi nước đi bằng một **dòng thời gian**: ô mà quân đứng ở giây 1, 2, ..., 7. Không nước đi nào kéo dài quá 7 giây trên bàn 8 x 8, và sau khi tới đích quân giữ nguyên ô. Hai nước đi xung đột khi và chỉ khi hai dòng thời gian trùng nhau ở một giây nào đó.
- Với dòng thời gian tính sẵn, bài toán thành **quay lui** cổ điển: chọn nước cho quân 0, rồi quân 1 (chỉ nhận nước không xung đột với các nước đã chọn), ... Cắt nhánh ngay khi một cặp xung đột.
- Lưu ý: hai quân kề nhau đi ngược chiều và "đổi chỗ" giữa hai giây không bị tính là va chạm, vì đề chỉ xét vị trí ở các thời điểm nguyên. Dòng thời gian mô tả đúng quy tắc này.

### Kiến thức cần có trước

- Quay lui (backtracking) với cắt nhánh, như [46. Permutations](#p0046) hay [51. N-Queens](#p0051).
- Mô phỏng di chuyển theo vector hướng `(dr, dc)` trên lưới.

### Ý tưởng và sơ đồ

Dòng thời gian của một nước đi xuất phát từ `(r, c)`, hướng `(dr, dc)`, quãng `d`: ở giây `t`, quân đứng tại `(r + dr · min(t, d), c + dc · min(t, d))`.

```mermaid
flowchart LR
    A["Xe ở (1,1), đi phải 3 ô"] --> T1["t = 1: (1,2)"]
    T1 --> T2["t = 2: (1,3)"]
    T2 --> T3["t = 3: (1,4)"]
    T3 --> T4["t = 4..7: (1,4)<br/>đứng yên tại đích"]
```

Hai quân va chạm khi dòng thời gian trùng ở cùng một giây:

```mermaid
flowchart TD
    X["Xe A ở (1,1) đi phải 3 ô<br/>Xe B ở (1,2) đứng yên"] --> C{"Giây 1: A ở (1,2), B ở (1,2)?"}
    C -- "Trùng" --> BAD(["Tổ hợp không hợp lệ"])
    Y["Xe A ở (1,1) đứng yên<br/>Xe B ở (1,2) đi phải 2 ô"] --> D{"Có giây nào trùng ô?"}
    D -- "Không" --> GOOD(["Tổ hợp hợp lệ"])
```

Cây quay lui: mỗi tầng là một quân, mỗi nhánh là một nước đi, nhánh bị cắt ngay khi xung đột với nước đã chọn ở tầng trên.

```mermaid
flowchart TD
    R["Quân 0: thử từng nước"] --> M1["Nước a của quân 0"]
    R --> M2["Nước b của quân 0"]
    M1 --> Q1{"Nước x của quân 1<br/>xung đột với a?"}
    Q1 -- "Có" --> CUT["Cắt nhánh"]
    Q1 -- "Không" --> NEXT["Sang quân 2 ..."]
    NEXT --> LEAF(["Đủ quân: đếm 1"])
```

### Các bước giải

1. Với mỗi quân, lấy tập hướng: xe 4 hướng thẳng, tượng 4 hướng chéo, hậu cả 8.
2. Sinh các nước đi: "đứng yên" (ô hiện tại lặp 7 lần), và với mỗi hướng, mỗi quãng `d` còn nằm trong bàn, tạo dòng thời gian 7 ô theo công thức `min(t, d)`.
3. Quay lui theo thứ tự quân. Ở quân `i`, thử từng nước; chỉ nhận nếu dòng thời gian của nó khác mọi dòng đã chọn ở **mọi** giây.
4. Khi tất cả quân đều đã chọn, cộng 1 vào kết quả.

### Độ phức tạp

- **Thời gian:** O(M^k · k · 7) trong trường hợp xấu nhất, với M ≤ 28 nước mỗi quân và k ≤ 4 quân; cắt nhánh giảm đáng kể trên thực tế.
- **Bộ nhớ:** O(k · M · 7) cho các dòng thời gian và O(k) cho độ sâu đệ quy.

### Sau bài này bạn nên biết

- **Ước lượng kích thước không gian tìm kiếm trước khi tìm thuật toán thông minh.** Ở bài "Hard" này, lời giải là vét cạn; độ khó nằm ở mô hình hóa.
- **Biểu diễn chuyển động theo thời gian thành mảng vị trí** biến điều kiện va chạm phức tạp thành phép so sánh từng phần tử.
- Đừng quên các trường hợp: quân đứng yên bị quân khác đi qua, quân đến đích sớm rồi bị quân khác đi vào, hai quân cùng đích.
- Mã hóa ô `(r, c)` thành một số `r · 8 + c` cho so sánh nhanh.

### Bài nâng cao gợi ý

- [51. N-Queens](#p0051): N-Queens, quay lui đặt quân với kiểm tra xung đột.
- [37. Sudoku Solver](#p0037): Sudoku Solver, quay lui có cắt nhánh trên lưới.
- [1222. Queens That Can Attack the King](12-ma-tran-khoang-mo-phong.md#p1222): đi theo 8 hướng trên bàn cờ, luyện mô hình hướng `(dr, dc)`.
- [999. Available Captures for Rook](12-ma-tran-khoang-mo-phong.md#p0999): trượt theo hướng cho tới khi bị chặn.

### Bài liên quan (cùng tag)

- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation, String)
- [79. Word Search](#p0079) (Array, Backtracking, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, String)
- [212. Word Search II](16-cay-tien-to-trie.md#p0212) (Array, Backtracking, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, String)
- [949. Largest Time for Given Digits](#p0949) (Array, Backtracking, String)

---

## <a id="p2065"></a>2065. Maximum Path Quality of a Graph

**Độ khó:** Khó · **Tag:** Array, Backtracking, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-path-quality-of-a-graph/) · [Lời giải 4 ngôn ngữ](../../hard/2065-maximum-path-quality-of-a-graph/) · **[▶ Xem hoạt hình](../../hard/2065-maximum-path-quality-of-a-graph/animation.html)**

### Bài toán hỏi gì

Cho một đồ thị vô hướng, mỗi đỉnh có một giá trị và mỗi cạnh có thời gian đi qua. Ta xuất phát từ đỉnh 0, đi tùy ý (được quay lại đỉnh và cạnh cũ) rồi phải về lại đỉnh 0 trong giới hạn thời gian. Chất lượng của hành trình là tổng giá trị các đỉnh **khác nhau** đã ghé; tìm chất lượng lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximalPathQuality(values: int[], edges: int[][], maxTime: int) → int`

```text
values = [0, 32, 10, 43]
edges = [[0, 1, 10], [1, 2, 15], [0, 3, 10]]
maxTime = 49
→ 75

values = [5, 10, 15, 20]
edges = [[0, 1, 10], [1, 2, 10], [0, 3, 10]]
maxTime = 30
→ 25

values = [1, 2, 3, 4]
edges = [[0, 1, 10], [1, 2, 11], [2, 3, 12], [1, 3, 13]]
maxTime = 50
→ 7
```

### Giải thích ví dụ

Đi `0 → 1 → 0 → 3 → 0` mất `10 * 4 = 40` giây, không quá 49, và ghé các đỉnh 0, 1, 3 với tổng giá trị `0 + 32 + 43 = 75`. Không thể ghé thêm đỉnh 2, vì riêng việc đi tới đó rồi quay về đã mất `2 * (10 + 15) = 50` giây.

### Giới hạn

- `n = values.length`
- `1 ≤ n ≤ 1000`
- `0 ≤ values[i] ≤ 10⁸`
- `0 ≤ edges.length ≤ 2000`
- `edges[j].length = 3`
- `0 ≤ u_j < v_j ≤ n - 1`
- `10 ≤ time_j, maxTime ≤ 100`
- Các cặp `[u_j, v_j]` đôi một khác nhau
- Mỗi đỉnh có tối đa bốn cạnh nối với nó
- Đồ thị có thể không liên thông

### Cách nghĩ

- **Phản xạ đầu tiên thường sai hướng:** "đường đi tối ưu trên đồ thị có trọng số" khiến ta nghĩ tới Dijkstra hay quy hoạch động theo trạng thái. Nhưng điểm số phụ thuộc vào **tập** đỉnh đã ghé, nên trạng thái gồm cả một tập con: với n tới 1000 thì không thể quy hoạch động theo bitmask.
- **Đọc kỹ ràng buộc:** mỗi cạnh tốn ít nhất 10, tổng thời gian tối đa 100, nên một hành trình có **tối đa 10 cạnh**. Thêm nữa, mỗi đỉnh có tối đa 4 cạnh. Số hành trình xuất phát từ 0 vì vậy không quá 4^10 ≈ 10^6.
- Khi không gian tìm kiếm đã nhỏ như thế, **vét cạn bằng quay lui** là lời giải đúng và đủ nhanh. Đây là bài học chính: ràng buộc nhỏ một cách "kỳ lạ" là lời mời dùng tìm kiếm đầy đủ.
- **Chi tiết cần cẩn thận:** được đi lại đỉnh cũ, nên không thể dùng mảng `visited` kiểu true/false rồi cấm quay lại. Thay vào đó dùng **bộ đếm số lần đang có mặt trên đường đi**: chỉ cộng giá trị khi bộ đếm từ 0 lên 1, và khi quay lui thì giảm bộ đếm. Nhờ vậy một đỉnh ghé hai lần vẫn chỉ tính một lần, và quay lui khôi phục đúng trạng thái.
- Mỗi lần DFS đứng ở đỉnh 0 là một hành trình hợp lệ đã khép lại: cập nhật đáp án tại đó (kể cả hành trình rỗng chỉ có đỉnh 0).

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách kề.
- DFS đệ quy và quay lui (làm, đệ quy, hoàn tác), như ở [79. Word Search](#p0079).
- Kỹ năng ước lượng số trạng thái từ ràng buộc đề bài.

### Ý tưởng và sơ đồ

Đồ thị nhỏ: giá trị `[0, 32, 10, 43]`, cạnh 0-1 (10), 1-2 (15), 0-3 (10), thời gian 49. Một phần cây tìm kiếm:

```mermaid
flowchart TD
    R["Ở 0, còn 49, điểm 0"] --> A["Đến 1, còn 39, điểm 32"]
    R --> B["Đến 3, còn 39, điểm 43"]
    A --> A0["Về 0, còn 29, điểm 32<br/>ghi nhận 32"]
    A --> A2["Đến 2, còn 24, điểm 42<br/>không về kịp 0"]
    A0 --> A03["Đến 3, còn 19, điểm 75"]
    A03 --> A030(["Về 0, còn 9, điểm 75<br/>ghi nhận 75"])
    B --> B0["Về 0, còn 29, điểm 43"]
    B0 --> B01["Đến 1, còn 19, điểm 75"]
    B01 --> B010(["Về 0, còn 9, điểm 75"])
```

Quy tắc cộng điểm với bộ đếm lượt có mặt:

```mermaid
flowchart LR
    S["Đi sang đỉnh v qua cạnh tốn t"] --> C{"t không vượt thời gian còn lại?"}
    C -- "Không" --> X["Bỏ qua cạnh này"]
    C -- "Có" --> V{"visits[v] = 0?"}
    V -- "Có" --> G["Cộng values[v]"] --> U["visits[v]++, đệ quy"]
    V -- "Không" --> U
    U --> B["Quay lui: visits[v]--"]
```

### Các bước giải

1. Xây danh sách kề hai chiều từ các cạnh.
2. Khởi tạo `visits[0] = 1`, gọi `dfs(0, maxTime, values[0])`.
3. Trong `dfs(node, còn, điểm)`: nếu `node == 0` thì cập nhật đáp án bằng `điểm`.
4. Với mỗi láng giềng `v` có thời gian cạnh `t ≤ còn`: tính phần cộng thêm (giá trị nếu `visits[v] == 0`), tăng `visits[v]`, đệ quy với `còn - t`, rồi giảm `visits[v]`.
5. Trả về đáp án lớn nhất.

### Độ phức tạp

- **Thời gian:** O(d^L) với `d ≤ 4` là bậc lớn nhất và `L ≤ maxTime / 10 ≤ 10` là số cạnh tối đa của một hành trình, tức khoảng 10^6 bước.
- **Bộ nhớ:** O(n + e) cho đồ thị, cộng O(L) cho ngăn xếp đệ quy.

### Sau bài này bạn nên biết

- **Đọc ràng buộc trước khi chọn thuật toán:** cận dưới của trọng số cạnh chặn độ sâu, bậc tối đa chặn độ rộng. Tích của chúng cho ra kích thước cây tìm kiếm.
- **Bộ đếm thay cho cờ visited** khi được phép ghé lại: tránh cộng trùng mà vẫn quay lui chính xác.
- Có thể tỉa nhánh mạnh hơn bằng khoảng cách ngắn nhất từ mỗi đỉnh về 0 (tính bằng Dijkstra): nếu thời gian còn lại không đủ để về thì dừng nhánh đó sớm. Với ràng buộc của bài này thì không bắt buộc.

### Bài nâng cao gợi ý

- [1219. Path with Maximum Gold](#p1219): quay lui trên lưới, cộng giá trị ô và hoàn tác khi lùi.
- [980. Unique Paths III](#p0980): vét cạn mọi đường đi phải phủ hết ô trống, cũng dựa vào kích thước nhỏ.
- [79. Word Search](#p0079): mẫu quay lui kinh điển với đánh dấu và bỏ đánh dấu.

### Bài liên quan (cùng tag)

- [37. Sudoku Solver](#p0037) (Array, Backtracking)
- [39. Combination Sum](#p0039) (Array, Backtracking)
- [40. Combination Sum II](#p0040) (Array, Backtracking)
- [46. Permutations](#p0046) (Array, Backtracking)
- [47. Permutations II](#p0047) (Array, Backtracking)
- [51. N-Queens](#p0051) (Array, Backtracking)

---

## <a id="p2212"></a>2212. Maximum Points in an Archery Competition

**Độ khó:** Trung bình · **Tag:** Array, Backtracking, Bit Manipulation, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-points-in-an-archery-competition/) · [Lời giải 4 ngôn ngữ](../../medium/2212-maximum-points-in-an-archery-competition/) · **[▶ Xem hoạt hình](../../medium/2212-maximum-points-in-an-archery-competition/animation.html)**

### Bài toán hỏi gì

Bia có 12 vòng, vòng `k` đáng giá `k` điểm. Alice đã bắn xong và ta biết số mũi tên của cô ở từng vòng. Bob giành được một vòng chỉ khi bắn vào đó **nhiều hơn hẳn** Alice. Hãy chia toàn bộ `numArrows` mũi tên của Bob vào 12 vòng sao cho tổng điểm của Bob lớn nhất, và trả về cách chia đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumBobPoints(numArrows: int, aliceArrows: int[]) → int[]`

```text
numArrows = 9, aliceArrows = [1, 1, 0, 1, 0, 0, 2, 1, 0, 1, 2, 0]
→ [0, 0, 0, 0, 1, 1, 0, 0, 1, 2, 3, 1]

numArrows = 3, aliceArrows = [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2]
→ [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0]

numArrows = 1, aliceArrows = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]
→ [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Bob bắn vào vòng 4, 5, 8, 11 mỗi vòng 1 mũi (Alice có 0), vòng 9 hai mũi (Alice có 1) và vòng 10 ba mũi (Alice có 2), vừa hết 9 mũi. Bob thắng cả sáu vòng đó, được `4 + 5 + 8 + 9 + 10 + 11 = 47` điểm.

### Giới hạn

- `1 ≤ numArrows ≤ 10⁵`
- `aliceArrows.length = bobArrows.length = 12`
- `0 ≤ aliceArrows[i], bobArrows[i] ≤ numArrows`
- `sum(aliceArrows[i]) = numArrows`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia `numArrows` mũi tên vào 12 vòng. Số cách chia là tổ hợp có lặp, với 100.000 mũi tên thì không thể duyệt.
- **Câu hỏi then chốt:** *ở mỗi vòng, Bob có lý do gì để bắn nhiều hơn mức `aliceArrows[k] + 1` không?* Không. Bắn ít hơn thì thua vòng đó, bắn nhiều hơn thì phí mũi tên mà điểm không tăng. Vậy mỗi vòng chỉ có **hai lựa chọn có ý nghĩa**: bỏ (0 mũi tên) hoặc thắng (đúng `aliceArrows[k] + 1` mũi tên).
- Đến đây bài toán đã thành **cái túi 0/1**: 12 món đồ, món `k` nặng `aliceArrows[k] + 1`, giá trị `k`, sức chứa `numArrows`. Bình thường cái túi giải bằng quy hoạch động theo sức chứa, nhưng sức chứa tới 10^5 trong khi **chỉ có 12 món**.
- Khi số món nhỏ như vậy, cách gọn nhất là **duyệt mọi tập con**: `2^12 = 4096` tập, mỗi tập biểu diễn bằng một số nguyên 12 bit (bitmask), bit `k` bật nghĩa là "thắng vòng `k`". Với mỗi mask tính tổng chi phí và tổng điểm, giữ mask tốt nhất mà chi phí không vượt `numArrows`.
- **Chi tiết dễ quên:** đề đòi dùng **hết** mũi tên. Số mũi tên thừa cứ đổ vào vòng 0 (vòng không có điểm); đổ vào vòng nào cũng không làm giảm điểm, nên có nhiều đáp án đúng.

### Kiến thức cần có trước

- Phép toán bit: kiểm tra bit `(mask >> k) & 1`, duyệt `mask` từ `0` tới `2^n - 1`.
- Liệt kê tập con, như [78. Subsets](#p0078) (Subsets).
- Bài toán cái túi 0/1 ở mức ý tưởng.

### Ý tưởng và sơ đồ

Mô hình hóa mỗi vòng thành một quyết định nhị phân:

```mermaid
flowchart LR
    K["Vòng k"] --> Q{"Thắng vòng k?"}
    Q -- "Không" --> Z["0 mũi tên<br/>0 điểm"]
    Q -- "Có" --> W["aliceArrows[k] + 1 mũi tên<br/>k điểm"]
    Z --> M["12 quyết định = 12 bit<br/>4096 mask"]
    W --> M
```

Vòng lặp chính trên các mask và bước dựng đáp án:

```mermaid
flowchart TD
    S["mask = 0 .. 4095"] --> C["cost = tổng aliceArrows[k] + 1<br/>score = tổng k<br/>trên các bit k đang bật"]
    C --> F{"cost <= numArrows<br/>và score > best?"}
    F -- "Có" --> U["best = score, bestMask = mask"]
    F -- "Không" --> N["mask tiếp theo"]
    U --> N
    N --> S
    N -- "hết mask" --> B["bob[k] = aliceArrows[k] + 1 với bit k của bestMask<br/>mũi tên thừa dồn vào bob[0]"]
    B --> R(["trả về bob"])
```

Ví dụ: `numArrows = 3`, Alice có 1 mũi tên ở vòng 2 và 2 mũi tên ở vòng 11. Thắng vòng 11 tốn 3 mũi tên, được 11 điểm. Thắng ba vòng 8, 9, 10 cũng tốn 3 mũi tên (mỗi vòng 1) nhưng được 27 điểm, nên đó là lựa chọn tốt nhất.

### Các bước giải

1. Với mỗi `mask` từ 0 đến 4095, tính `cost` và `score` theo các bit bật.
2. Nếu `cost <= numArrows` và `score` lớn hơn kỷ lục, lưu `mask`.
3. Dựng mảng `bob`: vòng thuộc mask tốt nhất nhận `aliceArrows[k] + 1`, phần còn lại cộng vào `bob[0]`.
4. Trả về `bob`.

### Độ phức tạp

- **Thời gian:** O(2^12 · 12), khoảng 49.000 bước, là hằng số không phụ thuộc `numArrows`.
- **Bộ nhớ:** O(1) ngoài mảng kết quả 12 phần tử.

### Sau bài này bạn nên biết

- **Rút gọn lựa chọn:** trước khi tìm kiếm, hãy hỏi "giá trị nào của biến này mới có ý nghĩa?". Ở đây vô số cách bắn rút về đúng hai lựa chọn mỗi vòng.
- **Số món nhỏ thì duyệt bitmask:** khi `n` khoảng 20 trở xuống, `2^n` tập con vẫn chạy nhanh và mã đơn giản hơn quy hoạch động.
- Quy hoạch động cái túi theo sức chứa ở đây cũng làm được (O(12 · numArrows)) nhưng phải truy vết để dựng đáp án; bitmask cho đáp án ngay.
- Đừng quên điều kiện "dùng hết mũi tên": thiếu bước dồn phần thừa thì tổng không khớp.
- Bài có nhiều đáp án đúng, nên khi so kết quả phải kiểm tra tính chất (tổng mũi tên, điểm tối đa) chứ không so một mảng cố định.

### Bài nâng cao gợi ý

- [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416): cái túi 0/1 dạng tổng con, khi số món lớn hơn nên phải dùng quy hoạch động.
- [474. Ones and Zeroes](10-quy-hoach-dong.md#p0474): cái túi 0/1 với hai chiều sức chứa.
- [1255. Maximum Score Words Formed by Letters](#p1255): ít món, chọn tập con tối ưu dưới ràng buộc tài nguyên, giải bằng quay lui hoặc bitmask.

### Bài liên quan (cùng tag)

- [1601. Maximum Number of Achievable Transfer Requests](#p1601) (Array, Backtracking, Bit Manipulation, Enumeration)
- [1863. Sum of All Subset XOR Totals](05-toan-va-bit.md#p1863) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2044. Count Number of Maximum Bitwise-OR Subsets](05-toan-va-bit.md#p2044) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2151. Maximum Good People Based on Statements](05-toan-va-bit.md#p2151) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2397. Maximum Rows Covered by Columns](#p2397) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2708. Maximum Strength of a Group](11-tham-lam.md#p2708) (Array, Backtracking, Bit Manipulation, Enumeration)

---

## <a id="p2305"></a>2305. Fair Distribution of Cookies

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/fair-distribution-of-cookies/) · [Lời giải 4 ngôn ngữ](../../medium/2305-fair-distribution-of-cookies/) · **[▶ Xem hoạt hình](../../medium/2305-fair-distribution-of-cookies/animation.html)**

### Bài toán hỏi gì

Có tối đa 8 túi bánh, mỗi túi phải giao nguyên cho đúng một trong `k` đứa trẻ. Độ "bất công" của một cách chia là tổng bánh lớn nhất mà một đứa trẻ nhận được. Tìm độ bất công nhỏ nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `distributeCookies(cookies: int[], k: int) → int`

```text
cookies = [8, 15, 10, 20, 8], k = 2
→ 31

cookies = [6, 1, 3, 2, 2, 4, 1, 2], k = 3
→ 7

cookies = [5, 5], k = 2
→ 5
```

### Giải thích ví dụ

Một em nhận các túi `8, 15, 8`, tổng 31; em kia nhận `10, 20`, tổng 30. Độ bất công là 31. Tổng số bánh là 61, chia cho hai em thì luôn có em nhận ít nhất 31, nên không thể tốt hơn.

### Giới hạn

- `2 ≤ cookies.length ≤ 8`
- `1 ≤ cookies[i] ≤ 10⁵`
- `2 ≤ k ≤ cookies.length`

### Cách nghĩ

- **Nhìn ràng buộc trước:** chỉ có tối đa 8 túi. Mỗi túi có `k` lựa chọn, tổng cộng `kⁿ ≤ 8⁸ ≈ 16,7 triệu` cách chia. Con số nhỏ như vậy là lời mời gọi **quay lui (backtracking)**: thử từng cách giao túi, rồi cắt tỉa thật mạnh.
- **Không có tham lam đơn giản nào đúng.** Giao túi cho đứa đang ít nhất nghe hợp lý nhưng có thể sai: với `[3, 3, 2, 2, 2]` và `k = 2`, cách tham lam cho `7`, trong khi chia `3+3 | 2+2+2` chỉ là `6`. Bài toán thuộc họ NP-khó (phân hoạch), nên chỉ giải được vì `n` nhỏ.
- **Cắt tỉa 1, chặn trên (branch and bound):** giữ kết quả tốt nhất `best`. Nếu giao túi hiện tại cho một đứa khiến tổng của nó **đạt hoặc vượt** `best`, nhánh đó không thể cho kết quả tốt hơn, bỏ luôn.
- **Cắt tỉa 2, đối xứng:** những đứa trẻ **chưa nhận gì** là hoàn toàn giống nhau. Giao túi cho đứa trống thứ nhất hay thứ ba đều sinh ra các cách chia giống hệt nhau về bản chất. Vậy chỉ thử với **một** đứa trống đầu tiên.
- **Sắp xếp giảm dần:** đặt túi lớn trước khiến tổng tăng nhanh, `best` tốt sớm, và cắt tỉa 1 phát huy tác dụng ngay từ những tầng nông.
- **Cách khác:** quy hoạch động trên bitmask, `dp[i][mask]` = độ bất công nhỏ nhất khi chia tập túi `mask` cho `i` đứa đầu, duyệt tập con trong O(k·3ⁿ). Đúng và đáng học, nhưng quay lui có cắt tỉa ở đây vừa gọn vừa nhanh hơn.

### Kiến thức cần có trước

- Quay lui: thử, đệ quy, hoàn tác, như [46. Permutations](#p0046) hay [39. Combination Sum](#p0039).
- Ý tưởng chặn trên khi tối ưu (branch and bound).
- Nhận diện các lựa chọn đối xứng để loại bớt nhánh trùng.

### Ý tưởng và sơ đồ

Cây tìm kiếm (rút gọn) cho các túi `[20, 15, 10, 8, 8]` (đã sắp xếp giảm dần), `k = 2`. Nhờ cắt tỉa đối xứng, túi đầu tiên chỉ có **một** nhánh; đáp án là `31`:

```mermaid
flowchart TD
    R["Túi 20: chỉ thử đứa 1<br/>(đứa 2 cũng trống, đối xứng)"] --> A["[20, 0]"]
    A -- "15 → đứa 1" --> B1["[35, 0]"]
    A -- "15 → đứa 2" --> B2["[20, 15]"]
    B1 --> X["Mọi cách chia trong nhánh này<br/>có max ≥ 35: khi best đã là 31,<br/>giao thêm túi vào đứa 1 bị cắt ngay"]
    B2 -- "10 → đứa 1" --> C1["[30, 15]"]
    C1 -- "8, 8 → đứa 2" --> L1(["[30, 31]: best = 31"])
    B2 -- "10 → đứa 2" --> C2["[20, 25]"]
    C2 --> L2["Hai túi 8 còn lại:<br/>tốt nhất [28, 33] hoặc [36, 25],<br/>không hơn 31"]
```

Quyết định tại mỗi bước đặt túi `i`:

```mermaid
flowchart TD
    S["Xét đứa trẻ j"] --> Q1{"load[j] + túi[i] < best?"}
    Q1 -- "Có" --> G["Giao túi, đệ quy i + 1, hoàn tác"]
    Q1 -- "Không" --> Q2
    G --> Q2{"load[j] == 0?"}
    Q2 -- "Có" --> STOP(["Dừng vòng lặp:<br/>các đứa trống còn lại giống hệt"])
    Q2 -- "Không" --> NX["Sang đứa j + 1"] --> S
```

### Các bước giải

1. Sắp xếp túi giảm dần; `best` = tổng mọi túi; `load` = mảng `k` số 0.
2. Hàm `place(i)`: nếu `i` bằng số túi, cập nhật `best = min(best, max(load))` và quay về.
3. Ngược lại, với mỗi đứa trẻ `j`: nếu `load[j] + túi[i] < best` thì cộng túi, gọi `place(i + 1)`, rồi trừ lại. Sau đó, nếu `load[j] == 0` thì dừng vòng lặp.
4. Gọi `place(0)` và trả về `best`.

### Độ phức tạp

- **Thời gian:** O(kⁿ) trong trường hợp xấu nhất với `n ≤ 8`; thực tế nhỏ hơn rất nhiều nhờ hai kiểu cắt tỉa.
- **Bộ nhớ:** O(n + k) cho ngăn xếp đệ quy và mảng `load`.

### Sau bài này bạn nên biết

- Ràng buộc nhỏ (n ≤ 8, 12, 15...) là gợi ý mạnh về **quay lui** hoặc **bitmask DP**.
- Hai mẹo cắt tỉa đáng nhớ cho bài phân hoạch: **chặn bằng kết quả tốt nhất** và **phá đối xứng giữa các thùng rỗng**.
- Sắp xếp giảm dần trước khi quay lui thường giúp cắt tỉa sớm hơn.
- Đừng vội tin tham lam ở bài phân hoạch: hãy tìm phản ví dụ nhỏ trước.

### Bài nâng cao gợi ý

- [698. Partition to K Equal Sum Subsets](#p0698): chia thành k phần có tổng bằng nhau, cùng các mẹo cắt tỉa.
- [473. Matchsticks to Square](#p0473): trường hợp riêng với 4 cạnh, quay lui hoặc bitmask.
- [1723. Find Minimum Time to Finish All Jobs](#p1723): gần như cùng bài nhưng n lớn hơn, cần cắt tỉa mạnh hoặc tìm nhị phân kết quả.

### Bài liên quan (cùng tag)

- [473. Matchsticks to Square](#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](#p0526) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [698. Partition to K Equal Sum Subsets](#p0698) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [996. Number of Squareful Arrays](#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p2397"></a>2397. Maximum Rows Covered by Columns

**Độ khó:** Trung bình · **Tag:** Array, Backtracking, Bit Manipulation, Matrix, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-rows-covered-by-columns/) · [Lời giải 4 ngôn ngữ](../../medium/2397-maximum-rows-covered-by-columns/) · **[▶ Xem hoạt hình](../../medium/2397-maximum-rows-covered-by-columns/animation.html)**

### Bài toán hỏi gì

Cho một ma trận nhỏ gồm 0 và 1. Ta chọn đúng `numSelect` cột. Một hàng được "phủ" nếu mọi ô bằng 1 của nó đều nằm trong các cột đã chọn (hàng toàn 0 luôn được phủ). Tìm số hàng được phủ lớn nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumRows(matrix: int[][], numSelect: int) → int`

```text
matrix = [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 0, 1]], numSelect = 2
→ 3

matrix = [[1], [0]], numSelect = 1
→ 2

matrix = [[0, 0], [0, 0]], numSelect = 1
→ 2
```

### Giải thích ví dụ

Chọn cột 0 và cột 2 thì phủ được hàng 0 (toàn 0), hàng 1 (`[1, 0, 1]`) và hàng 3 (`[0, 0, 1]`), tổng 3 hàng. Không thể phủ cả 4 hàng, vì hàng 1 và hàng 2 cộng lại cần cả ba cột.

### Giới hạn

- `m = matrix.length`
- `n = matrix[i].length`
- `1 ≤ m, n ≤ 12`
- `matrix[i][j]` là `0` hoặc `1`
- `1 ≤ numSelect ≤ n`

### Cách nghĩ

- **Ràng buộc là chìa khóa:** ma trận tối đa 12 × 12. Số cách chọn tập cột là 2¹² = 4096, quá nhỏ. Khi kích thước nhỏ như vậy, hãy nghĩ ngay tới **duyệt toàn bộ** các tập con.
- **Tham lam có được không?** Thử chọn các cột "chứa nhiều số 1 nhất" sẽ sai: một cột phổ biến có thể không giúp phủ trọn vẹn hàng nào. Phủ một hàng đòi hỏi **toàn bộ** cột của nó được chọn, kiểu điều kiện "tất cả hoặc không" này rất khó tham lam.
- **Biểu diễn bằng bitmask:** mã hóa mỗi hàng thành một số nguyên `rowMask`, bit `j` bật nếu ô cột `j` bằng 1. Tập cột đã chọn cũng là một bitmask `mask`.
- Khi đó "hàng được phủ" ⇔ hàng **không có bit 1 nào nằm ngoài** `mask` ⇔ `rowMask & ~mask == 0`. Một phép tính thay cho một vòng lặp qua các cột.
- Chỉ xét các `mask` có đúng `numSelect` bit bật (đếm bằng popcount).

### Kiến thức cần có trước

- Phép toán bit: `&`, `|`, `~`, dịch bit `1 << j`, đếm số bit bật.
- Liệt kê tập con bằng bitmask, như trong [78. Subsets](#p0078).
- Tổ hợp chập `k`: có thể sinh bằng quay lui như [77. Combinations](#p0077).

### Ý tưởng và sơ đồ

Ví dụ ma trận 4 × 3, chọn 2 cột. Các hàng thành bitmask (bit 0 là cột 0):

```mermaid
flowchart LR
    R0["Hàng 0: 000"] --> M["Chọn mask = 101<br/>(cột 0 và 2)"]
    R1["Hàng 1: 101"] --> M
    R2["Hàng 2: 110"] --> M
    R3["Hàng 3: 100"] --> M
    M --> C0["000 & ~101 = 0 → phủ"]
    M --> C1["101 & ~101 = 0 → phủ"]
    M --> C2["110 & ~101 = 010 → không"]
    M --> C3["100 & ~101 = 0 → phủ"]
    C3 --> S(["3 hàng được phủ"])
```

(Ở đây hàng được viết với bit cột 2 bên trái, cột 0 bên phải.)

Vòng duyệt tổng quát:

```mermaid
flowchart TD
    A["mask = 0 .. 2ⁿ − 1"] --> B{"popcount(mask) = numSelect?"}
    B -- "Không" --> A
    B -- "Có" --> C["Đếm hàng có rowMask & ~mask = 0"]
    C --> D["best = max(best, đếm)"]
    D --> A
```

### Các bước giải

1. Chuyển mỗi hàng thành `rows[i]`, bitmask các cột chứa 1.
2. Duyệt mọi `mask` từ 0 tới `2ⁿ − 1`; bỏ qua nếu số bit bật khác `numSelect`.
3. Với mỗi `mask` hợp lệ, đếm số hàng thỏa `rows[i] & ~mask == 0`.
4. Trả về số đếm lớn nhất.

### Độ phức tạp

- **Thời gian:** O(2ⁿ · m), với `n, m ≤ 12` là khoảng 50 nghìn phép kiểm tra.
- **Bộ nhớ:** O(m) cho các bitmask hàng.

### Sau bài này bạn nên biết

- **Đọc ràng buộc trước:** `n ≤ 20` thường là gợi ý duyệt bitmask 2ⁿ.
- Kiểm tra "A là tập con của B" bằng bit: `A & ~B == 0` (hoặc `A | B == B`).
- Có thể duyệt thẳng các mask đúng `k` bit (mẹo Gosper) để bỏ phần lọc, nhưng với 2¹² thì lọc bằng popcount đã đủ.
- Trong JS/TS, `~mask` cho số âm nhưng phép `&` vẫn đúng vì chỉ các bit thấp quan trọng.

### Bài nâng cao gợi ý

- [78. Subsets](#p0078): liệt kê mọi tập con, nền tảng của duyệt bitmask.
- [1239. Maximum Length of a Concatenated String with Unique Characters](#p1239): biểu diễn tập ký tự bằng bitmask và duyệt tổ hợp.
- [1601. Maximum Number of Achievable Transfer Requests](#p1601): duyệt mọi tập con yêu cầu với ràng buộc nhỏ.
- [1125. Smallest Sufficient Team](10-quy-hoach-dong.md#p1125): bài khó, phủ tập kỹ năng bằng DP trên bitmask.

### Bài liên quan (cùng tag)

- [980. Unique Paths III](#p0980) (Array, Backtracking, Bit Manipulation, Matrix)
- [1601. Maximum Number of Achievable Transfer Requests](#p1601) (Array, Backtracking, Bit Manipulation, Enumeration)
- [1863. Sum of All Subset XOR Totals](05-toan-va-bit.md#p1863) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2044. Count Number of Maximum Bitwise-OR Subsets](05-toan-va-bit.md#p2044) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2151. Maximum Good People Based on Statements](05-toan-va-bit.md#p2151) (Array, Backtracking, Bit Manipulation, Enumeration)
- [2212. Maximum Points in an Archery Competition](#p2212) (Array, Backtracking, Bit Manipulation, Enumeration)

---

## <a id="p2698"></a>2698. Find the Punishment Number of an Integer

**Độ khó:** Trung bình · **Tag:** Math, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-punishment-number-of-an-integer/) · [Lời giải 4 ngôn ngữ](../../medium/2698-find-the-punishment-number-of-an-integer/) · **[▶ Xem hoạt hình](../../medium/2698-find-the-punishment-number-of-an-integer/animation.html)**

### Bài toán hỏi gì

Gọi `i` là số "đặc biệt" nếu các chữ số của `i²` có thể cắt thành những đoạn liên tiếp mà tổng giá trị các đoạn bằng `i` (ví dụ 9² = 81 và 8 + 1 = 9). Cho `n`, hãy tính tổng `i²` của mọi số đặc biệt `i` từ 1 đến `n`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `punishmentNumber(n: int) → int`

```text
n = 10
→ 182

n = 37
→ 1478

n = 1
→ 1
```

### Giải thích ví dụ

Từ 1 đến 10 có ba số đặc biệt: `1` (`1² = 1`), `9` (`81` cắt thành `8 + 1`) và `10` (`100` cắt thành `10 + 0`). Tổng các bình phương là `1 + 81 + 100 = 182`.

### Giới hạn

- `1 ≤ n ≤ 1000`

### Cách nghĩ

- **Hai tầng của bài:** tầng ngoài duyệt `i` từ 1 đến `n` (n tới 1000, rất nhỏ); tầng trong kiểm tra một số `i²` có cắt được hay không. Toàn bộ độ khó nằm ở tầng trong.
- **Kiểm tra bằng quay lui:** một chuỗi `d` chữ số có `d - 1` chỗ có thể cắt, tức `2^(d-1)` cách cắt. `i² ≤ 10^6` có tối đa 7 chữ số, nên tối đa 64 cách: thử hết là hoàn toàn được.
- **Cắt bằng số học thay vì chuỗi:** đoạn cuối của `num` gồm `t` chữ số chính là `num % 10^t`, phần còn lại là `num / 10^t`. Đệ quy trên phần còn lại với mục tiêu giảm đi giá trị đoạn cuối. Không cần tạo chuỗi con.
- **Cắt tỉa:** dừng khi mục tiêu âm; và nếu `num < target` thì chắc chắn thất bại, vì tổng các đoạn của một số không bao giờ vượt quá chính số đó.
- Kết quả của mỗi `i` không đổi, nên có thể tính sẵn một lần; nhưng với `n ≤ 1000` thì tính trực tiếp đã đủ nhanh.

### Kiến thức cần có trước

- Quay lui (backtracking): thử một lựa chọn, đệ quy, quay lại thử lựa chọn khác.
- Tách chữ số bằng `% 10^t` và `/ 10^t`.
- Bài sinh mọi cách cắt chuỗi, như [131. Palindrome Partitioning](#p0131).

### Ý tưởng và sơ đồ

Kiểm tra `i = 36`, `i² = 1296`. Cây quay lui (mỗi nhánh là một cách chọn đoạn cuối):

```mermaid
flowchart TD
    R["canSplit(1296, 36)"] --> A["Đoạn cuối 6<br/>canSplit(129, 30)"]
    R --> B["Đoạn cuối 96<br/>canSplit(12, -60): âm, dừng"]
    R --> C["Đoạn cuối 296<br/>canSplit(1, -260): âm, dừng"]
    A --> A1["Đoạn cuối 9<br/>canSplit(12, 21)<br/>12 < 21: dừng"]
    A --> A2["Đoạn cuối 29<br/>canSplit(1, 1): bằng nhau"]
    A2 --> OK(["Thành công: 1 + 29 + 6 = 36"])
```

Thực tế hàm trả về ngay khi gặp nhánh thành công đầu tiên, nên nhiều nhánh không cần thử. Logic của một lời gọi:

```mermaid
flowchart TD
    S["canSplit(num, target)"] --> E{"num == target?"}
    E -- "Có" --> T(["true"])
    E -- "Không" --> P{"target < 0 hoặc num < target?"}
    P -- "Có" --> F(["false"])
    P -- "Không" --> L["Với p = 10, 100, ... ≤ num:<br/>thử canSplit(num / p, target - num % p)"]
    L --> T2(["true nếu một nhánh đúng, ngược lại false"])
```

### Các bước giải

1. Viết `canSplit(num, target)`: trả về `true` nếu `num == target`; `false` nếu `target < 0` hoặc `num < target`.
2. Ngược lại, với `p = 10, 100, ...` khi `p ≤ num`, nếu `canSplit(num / p, target - num % p)` đúng thì trả về `true`.
3. Hết lựa chọn thì trả về `false`.
4. Cộng `i²` cho mọi `i` từ 1 đến `n` thoả `canSplit(i², i)`.

### Độ phức tạp

- **Thời gian:** O(n · 2^d), với `d ≤ 7` là số chữ số của `n²`; thực tế gần O(n) nhờ cắt tỉa.
- **Bộ nhớ:** O(d) cho độ sâu đệ quy.

### Sau bài này bạn nên biết

- Khi không gian tìm kiếm nhỏ (ở đây 64 cách cắt), quay lui thẳng là lời giải đúng đắn, không cần tìm công thức.
- Cắt số bằng phép chia và chia lấy dư nhanh và gọn hơn tạo chuỗi con.
- Cận "tổng các đoạn ≤ chính số đó" là một nhận xét cắt tỉa đơn giản mà hiệu quả.
- Đoạn có số 0 đứng đầu vẫn hợp lệ (ví dụ 100 → 10 + 0); cách cắt bằng `% p` tự nhiên xử lý được.

### Bài nâng cao gợi ý

- [1593. Split a String Into the Max Number of Unique Substrings](#p1593): quay lui trên mọi cách cắt chuỗi với ràng buộc khác.
- [282. Expression Add Operators](#p0282): cắt chuỗi chữ số và chèn phép toán để đạt mục tiêu, không gian tìm kiếm lớn hơn nhiều.
- [306. Additive Number](04-xu-ly-chuoi.md#p0306): cắt chuỗi chữ số thành dãy thoả quan hệ cộng, cũng quay lui trên vị trí cắt.

### Bài liên quan (cùng tag)

- [89. Gray Code](05-toan-va-bit.md#p0089) (Backtracking, Math)
- [282. Expression Add Operators](#p0282) (Backtracking, Math)
- [357. Count Numbers with Unique Digits](05-toan-va-bit.md#p0357) (Backtracking, Math)
- [679. 24 Game](05-toan-va-bit.md#p0679) (Backtracking, Math)
- [996. Number of Squareful Arrays](#p0996) (Backtracking, Math)
- [1238. Circular Permutation in Binary Representation](05-toan-va-bit.md#p1238) (Backtracking, Math)

---

## <a id="p2767"></a>2767. Partition String Into Minimum Beautiful Substrings

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Dynamic Programming, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/2767-partition-string-into-minimum-beautiful-substrings/) · **[▶ Xem hoạt hình](../../medium/2767-partition-string-into-minimum-beautiful-substrings/animation.html)**

### Bài toán hỏi gì

Cắt một chuỗi nhị phân thành ít mảnh nhất sao cho mỗi mảnh bắt đầu bằng `1` và, khi đọc như số nhị phân, là một luỹ thừa của 5. Trả về số mảnh ít nhất, hoặc `-1` nếu không cắt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumBeautifulSubstrings(s: string) → int`

```text
s = "1011"
→ 2

s = "111"
→ 3

s = "0"
→ -1
```

### Giải thích ví dụ

Cắt thành `"101"` và `"1"`, đọc ở nhị phân là 5 và 1, tức `5¹` và `5⁰`. Để nguyên cả chuỗi thì được 11, không phải lũy thừa của 5, nên cần ít nhất 2 mảnh.

### Giới hạn

- `1 ≤ s.length ≤ 15`
- `s[i]` là `'0'` hoặc `'1'`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách cắt. Chuỗi dài n có 2^(n-1) cách cắt; với n ≤ 15 thì vẫn chạy được, nhưng ta muốn một lời giải có cấu trúc, dùng lại được cho chuỗi dài hơn.
- **Quan sát 1, tập từ hợp lệ rất nhỏ:** chuỗi tối đa 15 ký tự nên mỗi mảnh nhỏ hơn 2^15 = 32768. Chỉ có bảy luỹ thừa của 5 dưới ngưỡng đó: 1, 5, 25, 125, 625, 3125, 15625. Bỏ chúng vào một tập hợp để tra O(1).
- **Quan sát 2, đây là Word Break:** "cắt chuỗi thành các từ thuộc một từ điển, ít từ nhất" là dạng quy hoạch động theo vị trí cắt. Gọi `dp[i]` là số mảnh ít nhất để phủ `i` ký tự đầu. Mảnh cuối cùng là `s[j..i-1]` với một `j` nào đó, nên `dp[i] = min(dp[j] + 1)` trên mọi `j` mà mảnh đó hợp lệ.
- **Mẹo tính giá trị:** đi từ một điểm cắt `j` sang phải, cập nhật `value = value * 2 + bit`. Không cần cắt chuỗi con hay gọi hàm đổi cơ số.
- **Số 0 đứng đầu:** mảnh bắt đầu bằng `0` luôn sai (kể cả mảnh `"0"`, vì 0 không phải luỹ thừa của 5), nên bỏ qua luôn những `j` có `s[j] == '0'`.

### Kiến thức cần có trước

- Đổi số nhị phân sang thập phân bằng cách dịch trái và cộng bit.
- Quy hoạch động trên tiền tố của chuỗi, như [139. Word Break](10-quy-hoach-dong.md#p0139) (Word Break).
- Tập băm để kiểm tra thuộc tập hợp trong O(1).

### Ý tưởng và sơ đồ

Với `s = "1011"`: các mảnh hợp lệ có thể là `"1"` (1), `"101"` (5); `"1011"` là 11 nên không được.

```mermaid
flowchart LR
    D0["dp[0] = 0"] -- "'1' = 1" --> D1["dp[1] = 1"]
    D0 -- "'101' = 5" --> D3["dp[3] = 1"]
    D1 -- "'0...' bị loại" --> X["không mở mảnh"]
    D3 -- "'1' = 1" --> D4["dp[4] = 2"]
    D4 --> R(["Đáp án 2"])
```

Luồng xử lý tại mỗi điểm cắt:

```mermaid
flowchart TD
    J["Điểm cắt j"] --> Q1{"dp[j] hữu hạn<br/>và s[j] == '1'?"}
    Q1 -- "Không" --> SKIP["Bỏ qua j"]
    Q1 -- "Có" --> EXT["Kéo dài i = j, j+1, ...<br/>value = value*2 + bit"]
    EXT --> Q2{"value là luỹ thừa của 5?"}
    Q2 -- "Có" --> UP["dp[i+1] = min(dp[i+1], dp[j] + 1)"]
    Q2 -- "Không" --> EXT
    UP --> EXT
```

### Các bước giải

1. Tạo tập các luỹ thừa của 5 nhỏ hơn 2^15.
2. Khởi tạo `dp[0] = 0`, các ô khác là "vô cùng" (ví dụ `n + 1`).
3. Với mỗi `j` có `dp[j]` hữu hạn và `s[j] == '1'`: cho `i` chạy từ `j` đến cuối, cập nhật `value`, nếu `value` thuộc tập thì cập nhật `dp[i + 1]`.
4. Trả về `dp[n]`, hoặc `-1` nếu vẫn là vô cùng.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi cặp (đầu mảnh, cuối mảnh) xét một lần.
- **Bộ nhớ:** O(n) cho mảng `dp`.

### Sau bài này bạn nên biết

- "Chia chuỗi thành các mảnh hợp lệ, tối ưu số mảnh" gần như luôn là **DP theo điểm cắt** kiểu Word Break.
- Khi ràng buộc nhỏ, hãy **liệt kê trước** tập giá trị hợp lệ thay vì kiểm tra tính chất mỗi lần.
- Xây giá trị tăng dần khi kéo dài mảnh để tránh tạo chuỗi con mới.
- Đừng quên các ràng buộc phụ như "không có số 0 đứng đầu": xử lý chúng sớm sẽ cắt bớt nhiều nhánh.

### Bài nâng cao gợi ý

- [139. Word Break](10-quy-hoach-dong.md#p0139): Word Break, khung DP gốc của bài này.
- [132. Palindrome Partitioning II](10-quy-hoach-dong.md#p0132): chia chuỗi thành ít đoạn đối xứng nhất, cùng dạng DP theo điểm cắt.
- [326. Power of Three](05-toan-va-bit.md#p0326): kiểm tra một số có phải luỹ thừa của một cơ số.
- [91. Decode Ways](10-quy-hoach-dong.md#p0091): đếm số cách giải mã chuỗi số, cũng là DP theo mảnh với điều kiện về số 0 đứng đầu.

### Bài liên quan (cùng tag)

- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Backtracking, Dynamic Programming, Hash Table, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Backtracking, Dynamic Programming, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Backtracking, Dynamic Programming, Hash Table, String)
- [17. Letter Combinations of a Phone Number](#p0017) (Backtracking, Hash Table, String)
- [22. Generate Parentheses](#p0022) (Backtracking, Dynamic Programming, String)
- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, Hash Table, String)

---

## <a id="p2850"></a>2850. Minimum Moves to Spread Stones Over Grid

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Backtracking, Bit Manipulation, Matrix, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/) · [Lời giải 4 ngôn ngữ](../../medium/2850-minimum-moves-to-spread-stones-over-grid/) · **[▶ Xem hoạt hình](../../medium/2850-minimum-moves-to-spread-stones-over-grid/animation.html)**

### Bài toán hỏi gì

Bàn cờ 3 × 3 có tổng cộng 9 viên đá, có ô chứa nhiều viên, có ô trống. Mỗi nước đi chuyển một viên đá sang ô kề cạnh. Tìm số nước ít nhất để mỗi ô có đúng một viên.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumMoves(grid: int[][]) → int`

```text
grid = [[1, 1, 0], [1, 1, 1], [1, 2, 1]]
→ 3

grid = [[1, 3, 0], [1, 0, 0], [1, 0, 3]]
→ 4

grid = [[1, 1, 1], [1, 1, 1], [1, 1, 1]]
→ 0
```

### Giải thích ví dụ

Ô thừa đá là `(2, 1)` với 2 viên, ô trống là `(0, 2)`. Viên đá phải đi lên 2 hàng và sang phải 1 cột, tức `2 + 1 = 3` nước.

### Giới hạn

- `grid.length = grid[i].length = 3`
- `0 ≤ grid[i][j] ≤ 9`
- Tổng các giá trị trong `grid` bằng `9`

### Cách nghĩ

- **Ngây thơ 1, BFS trên trạng thái bàn cờ:** mỗi trạng thái là cách chia 9 viên vào 9 ô. Số trạng thái `C(17, 8) = 24310` nên BFS vẫn chạy, nhưng phải mã hóa trạng thái, sinh nước đi, khá cồng kềnh.
- **Câu hỏi mở khóa:** các viên đá có cản đường nhau không? Không: một ô chứa bao nhiêu viên cũng được, nên di chuyển một viên từ ô A đến ô B tốn đúng **khoảng cách Manhattan** giữa A và B, độc lập với các viên khác.
- Vậy bài toán chỉ còn: mỗi viên **thừa** (ô có `x` viên thừa `x - 1` viên) phải đi đến một ô **trống**, mỗi ô trống nhận đúng một viên. Đó là **bài toán ghép cặp chi phí nhỏ nhất** (assignment).
- Số ô trống `m ≤ 8`, nên thử mọi cách ghép: tối đa `8! = 40320` hoán vị, quay lui là đủ nhanh. Thêm cắt tỉa "chi phí hiện tại đã ≥ kết quả tốt nhất thì dừng" giúp nhanh hơn nữa.
- Với `m` lớn hơn (tới khoảng 15–20), thay quay lui bằng **QHĐ bitmask**: `dp[mask]` = chi phí nhỏ nhất khi các ô trống trong `mask` đã được lấp. Đó là lý do bài có thẻ Bitmask.

### Kiến thức cần có trước

- Khoảng cách Manhattan trên lưới.
- Quay lui sinh hoán vị, như [46. Permutations](#p0046).
- (Mở rộng) QHĐ bitmask cho bài ghép cặp.

### Ý tưởng và sơ đồ

Quy về danh sách "viên thừa" và "ô trống". Ví dụ lưới `[[1,3,0],[1,0,0],[1,0,3]]`:

```mermaid
flowchart LR
    X1["Thừa: (0,1)"] --> Y1["Trống: (0,2)"]
    X2["Thừa: (0,1)"] --> Y2["Trống: (1,1)"]
    X3["Thừa: (2,2)"] --> Y3["Trống: (1,2)"]
    X4["Thừa: (2,2)"] --> Y4["Trống: (2,1)"]
```

Mỗi mũi tên tốn 1 bước, tổng 4, đúng là tối ưu.

Cây quay lui: viên thừa thứ `i` lần lượt thử mọi ô trống chưa dùng.

```mermaid
flowchart TD
    R["i = 0, cost = 0"] --> A["viên 0 → ô trống a"]
    R --> B["viên 0 → ô trống b"]
    A --> A1["viên 1 → ô còn lại"]
    B --> B1["viên 1 → ô còn lại"]
    A1 --> D1(["Đủ m viên: cập nhật best"])
    B1 --> P{"cost >= best?"}
    P -- "có" --> CUT["Cắt tỉa nhánh"]
    P -- "không" --> D2(["Đi tiếp"])
```

### Các bước giải

1. Duyệt 9 ô: ô trống đưa vào `empty`; ô có `x > 1` viên đưa `x - 1` bản sao vào `extra`.
2. Quay lui `dfs(i, cost)`: nếu `cost ≥ best` thì dừng; nếu `i = m` thì cập nhật `best`.
3. Với mỗi ô trống `j` chưa dùng: đánh dấu, gọi `dfs(i + 1, cost + Manhattan(extra[i], empty[j]))`, bỏ đánh dấu.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(m!) với `m ≤ 8`, coi như hằng số.
- **Bộ nhớ:** O(m) cho đệ quy.

### Sau bài này bạn nên biết

- Khi các vật thể **không tương tác**, chi phí di chuyển tách rời thành tổng khoảng cách, và bài toán mô phỏng trở thành bài **ghép cặp**.
- Ghép cặp kích thước nhỏ: quay lui hoán vị (≤ 8–10) hoặc QHĐ bitmask (≤ 20); lớn hơn thì cần thuật toán Hungary hoặc luồng chi phí nhỏ nhất.
- Biểu diễn "ô có nhiều viên" bằng cách lặp lại ô đó nhiều lần trong danh sách là mẹo đơn giản hóa hay.

### Bài nâng cao gợi ý

- [1947. Maximum Compatibility Score Sum](10-quy-hoach-dong.md#p1947): ghép cặp học sinh và người hướng dẫn, quay lui hoặc QHĐ bitmask.
- [1723. Find Minimum Time to Finish All Jobs](#p1723): phân công có cắt tỉa, mạnh hơn về kỹ thuật quay lui.
- [2172. Maximum AND Sum of Array](05-toan-va-bit.md#p2172): ghép cặp bằng QHĐ bitmask.

### Bài liên quan (cùng tag)

- [473. Matchsticks to Square](#p0473) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](#p0526) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [698. Partition to K Equal Sum Subsets](#p0698) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [996. Number of Squareful Arrays](#p0996) (Array, Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p3211"></a>3211. Generate Binary Strings Without Adjacent Zeros

**Độ khó:** Trung bình · **Tag:** String, Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/) · [Lời giải 4 ngôn ngữ](../../medium/3211-generate-binary-strings-without-adjacent-zeros/) · **[▶ Xem hoạt hình](../../medium/3211-generate-binary-strings-without-adjacent-zeros/animation.html)**

### Bài toán hỏi gì

Liệt kê mọi chuỗi nhị phân độ dài `n` không có hai chữ số `0` đứng cạnh nhau (tức là mọi cặp ký tự kề nhau chứa ít nhất một `1`). Thứ tự kết quả tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `validStrings(n: int) → string[]`

```text
n = 3
→ ["010", "011", "101", "110", "111"]

n = 1
→ ["0", "1"]

n = 2
→ ["01", "10", "11"]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Có 8 chuỗi nhị phân độ dài 3. Loại `000`, `001` và `100` vì có hai chữ số 0 đứng cạnh nhau, còn lại đúng 5 chuỗi. Chuỗi `010` vẫn hợp lệ vì hai chữ số 0 bị số 1 ngăn cách.

### Giới hạn

- `1 ≤ n ≤ 18`

### Cách nghĩ

- **Ngây thơ:** sinh cả 2^n chuỗi rồi lọc những chuỗi không chứa `"00"`. Đúng, và với `n ≤ 18` vẫn chạy được, nhưng phần lớn công sức bị bỏ đi khi số chuỗi hợp lệ chỉ cỡ Fibonacci, ít hơn 2^n nhiều.
- **Cắt tỉa từ gốc:** xây chuỗi từ trái sang phải, kiểm tra ràng buộc **ngay khi đặt ký tự**:
  - `1` luôn đặt được;
  - `0` chỉ đặt được ở đầu chuỗi hoặc ngay sau một `1`.
- Như vậy mọi nhánh của đệ quy đều dẫn tới một chuỗi hợp lệ, không có nhánh chết: công việc tỉ lệ với kích thước đầu ra.
- **Đếm thử:** gọi `f(n)` là số chuỗi hợp lệ. Chuỗi kết thúc bằng `1` thì phần trước tùy ý hợp lệ (`f(n-1)`); kết thúc bằng `0` thì ký tự trước phải là `1` (`f(n-2)`). Vậy `f(n) = f(n-1) + f(n-2)`, đúng là dãy Fibonacci, giống [70. Climbing Stairs](10-quy-hoach-dong.md#p0070).
- Cách khác dùng bit: duyệt mọi mặt nạ `m` từ 0 tới 2^n - 1, giữ những `m` mà phần bù `~m` (trong n bit) không có hai bit 1 kề nhau, tức `(x & (x >> 1)) == 0` với `x` là phần bù. Ngắn gọn nhưng vẫn duyệt 2^n.

### Kiến thức cần có trước

- Quay lui (backtracking): thêm, đệ quy, gỡ ra. Xem [22. Generate Parentheses](#p0022) và [78. Subsets](#p0078).
- Truyền bộ đệm chung thay vì tạo chuỗi mới ở mỗi bước.

### Ý tưởng và sơ đồ

Cây đệ quy với `n = 3`; nhánh `0` chỉ mở khi ký tự trước là `1` hoặc đang ở đầu:

```mermaid
flowchart TD
    R["''"] --> A["'0'"]
    R --> B["'1'"]
    A --> A1["'01'"]
    B --> B0["'10'"]
    B --> B1["'11'"]
    A1 --> L1(["010"])
    A1 --> L2(["011"])
    B0 --> L3(["101"])
    B1 --> L4(["110"])
    B1 --> L5(["111"])
```

Năm lá ứng với `f(3) = 5`. Nút `'0'` chỉ có một con (`'01'`) vì `'00'` bị cắt ngay.

Quyết định ở mỗi nút:

```mermaid
flowchart LR
    S["Tiền tố độ dài i"] --> D{"i == n?"}
    D -- "Có" --> O(["Ghi nhận chuỗi"])
    D -- "Không" --> Z{"i == 0 hoặc<br/>ký tự cuối là '1'?"}
    Z -- "Có" --> T0["Thử thêm '0'"]
    Z -- "Không" --> T1["Chỉ thử '1'"]
    T0 --> T1
```

### Các bước giải

1. Dùng bộ đệm `buf` và danh sách kết quả.
2. Hàm `build(i)`: nếu `i == n`, ghi `buf` vào kết quả.
3. Nếu `i == 0` hoặc `buf[i-1] == '1'`: thêm `'0'`, gọi `build(i + 1)`, gỡ ra.
4. Thêm `'1'`, gọi `build(i + 1)`, gỡ ra.

### Độ phức tạp

- **Thời gian:** O(n · F(n + 2)): có F(n + 2) chuỗi, mỗi chuỗi tốn O(n) để ghi.
- **Bộ nhớ:** O(n) cho đệ quy và bộ đệm, chưa kể đầu ra.

### Sau bài này bạn nên biết

- Kiểm tra ràng buộc **khi chọn** thay vì **khi đã xong** loại bỏ toàn bộ nhánh chết.
- Ràng buộc "không có hai X kề nhau" thường sinh ra dãy Fibonacci; nhận ra điều này giúp ước lượng kích thước đầu ra.
- Mẹo bit `x & (x >> 1) == 0` kiểm tra "không có hai bit 1 kề nhau".
- Khi đề cho phép thứ tự tùy ý, đừng tốn công sắp xếp.

### Bài nâng cao gợi ý

- [600. Non-negative Integers without Consecutive Ones](10-quy-hoach-dong.md#p0600): đếm (không liệt kê) số không có hai bit 1 kề nhau, cần quy hoạch động theo chữ số.
- [22. Generate Parentheses](#p0022): quay lui với ràng buộc kiểm tra ngay khi đặt ký tự.
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070): công thức Fibonacci đứng sau số lượng chuỗi ở bài này.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Backtracking, Bit Manipulation, String)
- [756. Pyramid Transition Matrix](#p0756) (Backtracking, Bit Manipulation, String)
- [784. Letter Case Permutation](#p0784) (Backtracking, Bit Manipulation, String)
- [1239. Maximum Length of a Concatenated String with Unique Characters](#p1239) (Backtracking, Bit Manipulation, String)
- [1255. Maximum Score Words Formed by Letters](#p1255) (Backtracking, Bit Manipulation, String)
- [2002. Maximum Product of the Length of Two Palindromic Subsequences](04-xu-ly-chuoi.md#p2002) (Backtracking, Bit Manipulation, String)

---

## <a id="p3483"></a>3483. Unique 3-Digit Even Numbers

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Recursion, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-3-digit-even-numbers/) · [Lời giải 4 ngôn ngữ](../../easy/3483-unique-3-digit-even-numbers/) · **[▶ Xem hoạt hình](../../easy/3483-unique-3-digit-even-numbers/animation.html)**

### Bài toán hỏi gì

Cho một mảng chữ số, mỗi chữ số (theo vị trí) dùng tối đa một lần. Đếm xem có bao nhiêu số chẵn **khác nhau** gồm ba chữ số (không bắt đầu bằng 0) có thể ghép được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `totalNumbers(digits: int[]) → int`

```text
digits = [1, 2, 3, 4]
→ 12

digits = [0, 2, 2]
→ 2

digits = [6, 6, 6]
→ 1
```

### Giải thích ví dụ

Chữ số cuối phải là `2` hoặc `4`. Cuối `2`: hai chữ số đầu lấy từ `1, 3, 4` có `3 · 2 = 6` cách; cuối `4`: lấy từ `1, 2, 3` cũng có 6 cách. Các số này đều khác nhau, tổng là `12`.

### Giới hạn

- `3 ≤ digits.length ≤ 10`
- `0 ≤ digits[i] ≤ 9`

### Cách nghĩ

- **Hướng 1 (sinh):** sinh mọi hoán vị ba chữ số từ mảng, lọc số hợp lệ, cho vào tập hợp để bỏ trùng. Được, nhưng phải xử lý trùng lặp cẩn thận (chữ số lặp sinh ra cùng một số nhiều lần).
- **Hướng 2 (kiểm tra ứng viên):** đảo chiều suy nghĩ. Không gian đáp án rất nhỏ: chỉ có **450** số chẵn từ 100 tới 998. Với mỗi ứng viên, hỏi: "mảng có đủ chữ số để ghép nó không?". Câu trả lời chỉ cần so sánh bảng đếm chữ số.
- Hướng 2 tự động loại trùng (mỗi ứng viên chỉ đếm một lần) và tự động xử lý chữ số lặp (`[0, 2, 2]` ghép được `220` vì có hai chữ số 2, `202` cũng vậy).
- Bài học chung: khi **tập đáp án nhỏ và dễ liệt kê**, liệt kê đáp án rồi kiểm tra thường đơn giản và ít lỗi hơn sinh từ dữ liệu vào.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 10 phần tử.
- Tách chữ số: hàng trăm `num // 100`, hàng chục `num // 10 % 10`, hàng đơn vị `num % 10`.
- Hoán vị có phần tử lặp ([47. Permutations II](#p0047)) nếu muốn đi theo hướng sinh.

### Ý tưởng và sơ đồ

So sánh hai hướng:

```mermaid
flowchart TD
    P["Đếm số chẵn 3 chữ số ghép được"] --> G["Hướng sinh:<br/>hoán vị 3 chữ số + tập hợp bỏ trùng"]
    P --> C["Hướng kiểm tra:<br/>duyệt 450 ứng viên"]
    C --> Q{"Mọi chữ số của ứng viên<br/>đều đủ trong mảng?"}
    Q -- "Có" --> Y["Đếm +1"]
    Q -- "Không" --> N["Bỏ qua"]
```

Ví dụ `digits = [0, 2, 2]`, bảng đếm `{0: 1, 2: 2}`:

```mermaid
flowchart LR
    A["200: cần 0 hai lần<br/>chỉ có 1 → loại"] --> B["202: cần 2 hai lần, 0 một lần<br/>đủ → đếm"]
    B --> C2["220: đủ → đếm"]
    C2 --> D["222: cần 2 ba lần → loại"]
    D --> R(["Kết quả: 2"])
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi chữ số trong mảng.
2. Với mỗi số chẵn `num` từ 100 tới 998 (bước 2), đếm chữ số của `num`.
3. Nếu mọi chữ số cần dùng đều không vượt quá số lượng sẵn có, tăng biến đếm.
4. Trả về biến đếm.

### Độ phức tạp

- **Thời gian:** O(n + 450·10), tuyến tính theo kích thước đầu vào.
- **Bộ nhớ:** O(1), chỉ hai mảng 10 phần tử.

### Sau bài này bạn nên biết

- Khi không gian đáp án nhỏ, **liệt kê đáp án và kiểm tra** thay vì sinh từ dữ liệu.
- So sánh hai bảng đếm là cách chuẩn để hỏi "có đủ nguyên liệu không".
- Ràng buộc "không có số 0 đứng đầu" được xử lý miễn phí khi bắt đầu từ 100.

### Bài nâng cao gợi ý

- [2094. Finding 3-Digit Even Numbers](01-mang-va-bang-bam.md#p2094): cùng ý tưởng nhưng trả về danh sách số đã sắp xếp.
- [47. Permutations II](#p0047): sinh hoán vị có phần tử lặp, hướng tiếp cận còn lại.
- [1291. Sequential Digits](05-toan-va-bit.md#p1291): một bài khác dùng kỹ thuật liệt kê đáp án trong không gian nhỏ.

### Bài liên quan (cùng tag)

- [2094. Finding 3-Digit Even Numbers](01-mang-va-bang-bam.md#p2094) (Array, Enumeration, Hash Table, Recursion)
- [1995. Count Special Quadruplets](01-mang-va-bang-bam.md#p1995) (Array, Enumeration, Hash Table)
- [2025. Maximum Number of Ways to Partition an Array](18-mang-cong-don-va-cay-fenwick.md#p2025) (Array, Enumeration, Hash Table)
- [2122. Recover the Original Array](01-mang-va-bang-bam.md#p2122) (Array, Enumeration, Hash Table)
- [2249. Count Lattice Points Inside a Circle](05-toan-va-bit.md#p2249) (Array, Enumeration, Hash Table)
- [2261. K Divisible Elements Subarrays](16-cay-tien-to-trie.md#p2261) (Array, Enumeration, Hash Table)

---

## <a id="p3646"></a>3646. Next Special Palindrome Number

**Độ khó:** Khó · **Tag:** Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/next-special-palindrome-number/) · [Lời giải 4 ngôn ngữ](../../hard/3646-next-special-palindrome-number/) · **[▶ Xem hoạt hình](../../hard/3646-next-special-palindrome-number/animation.html)**

### Bài toán hỏi gì

Một số được gọi là "đặc biệt" nếu nó là số đối xứng (palindrome) và mỗi chữ số `d` có mặt trong nó xuất hiện đúng `d` lần. Cho `n`, tìm số đặc biệt nhỏ nhất lớn hơn hẳn `n`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `specialPalindrome(n: int) → int`

```text
n = 2
→ 22

n = 33
→ 212

n = 0
→ 1
```

### Giải thích ví dụ

Số `22` đối xứng và chữ số 2 xuất hiện đúng 2 lần. Các số từ 3 đến 21 đều không được: số một chữ số `d ≥ 3` chỉ có một lần xuất hiện, còn số đối xứng `11` thì có hai chữ số 1.

### Giới hạn

- `0 ≤ n ≤ 10¹⁵`

### Cách nghĩ

- **Ngây thơ:** tăng dần từ `n + 1` và kiểm tra từng số. Với `n` tới 10¹⁵, khoảng cách tới số đặc biệt kế tiếp có thể cực lớn, không thể đếm từng số.
- **Đổi góc nhìn: đếm xem có bao nhiêu số đặc biệt.** Một số đặc biệt được quyết định bởi **tập chữ số** nó dùng: độ dài bằng tổng các chữ số trong tập. Chữ số 0 không thể dùng (phải xuất hiện 0 lần).
- **Ràng buộc đối xứng:** trong số đối xứng, nhiều nhất một chữ số có số lần xuất hiện lẻ (nó nằm giữa). Chữ số `d` xuất hiện `d` lần, nên số lần lẻ khi `d` lẻ: tập chữ số chứa **tối đa một chữ số lẻ**.
- **Giới hạn độ dài:** `n ≤ 10¹⁵` có tối đa 16 chữ số. Số 16 chữ số với tập `{2, 6, 8}` (tổng 16, toàn chữ số chẵn) là số đặc biệt và lớn hơn mọi `n` hợp lệ, nên chỉ cần xét độ dài tối đa 16.
- **Sinh tất cả:** với mỗi tập hợp lệ, nửa trái gồm mỗi chữ số `d` lặp `d / 2` lần; sinh mọi hoán vị khác nhau của nửa trái bằng quay lui, ghép `nửa + giữa + đảo(nửa)`. Tổng cộng chỉ khoảng 2.300 số. Sắp xếp một lần, mỗi truy vấn tìm nhị phân.

### Kiến thức cần có trước

- Số đối xứng: [9. Palindrome Number](05-toan-va-bit.md#p0009).
- Duyệt tập con bằng mặt nạ bit.
- Quay lui sinh hoán vị của đa tập (tránh trùng).
- Tìm kiếm nhị phân cận trên (upper bound).

### Ý tưởng và sơ đồ

Quy trình tiền xử lý:

```mermaid
flowchart TD
    M["Mỗi tập con của chữ số 1..9"] --> C1{"Tổng ≤ 16?"}
    C1 -- "Không" --> SKIP["Bỏ qua"]
    C1 -- "Có" --> C2{"Tối đa một chữ số lẻ?"}
    C2 -- "Không" --> SKIP
    C2 -- "Có" --> H["Nửa trái: chữ số d lặp d/2 lần<br/>giữa: chữ số lẻ (nếu có)"]
    H --> P["Quay lui: mọi hoán vị khác nhau của nửa trái"]
    P --> NUM["Số = nửa + giữa + đảo(nửa)"]
    NUM --> L["Danh sách đã sắp (≈ 2.300 số)"]
```

Ví dụ với tập `{1, 2}`: nửa trái là `"2"`, giữa là `"1"`, cho số `212`. Với `n = 33`, các số đặc biệt nhỏ nhất là `1, 22, 212, 333, ...`; số đầu tiên lớn hơn 33 là 212.

```mermaid
flowchart LR
    A["1"] --> B["22"] --> C["212"] --> D["333"] --> E["4444"]
    Q["n = 33"] -. "cận trên" .-> C
```

### Các bước giải

1. Duyệt mọi mặt nạ tập chữ số 1..9; giữ tập có tổng ≤ 16 và tối đa một chữ số lẻ.
2. Với mỗi tập, sinh mọi hoán vị khác nhau của nửa trái (chữ số `d` dùng `d / 2` lần) bằng quay lui với bảng đếm.
3. Ghép thành số đối xứng, thêm vào tập kết quả.
4. Sắp xếp; mỗi truy vấn trả về phần tử đầu tiên lớn hơn `n`.

### Độ phức tạp

- **Thời gian:** tiền xử lý tỉ lệ với số lượng số đặc biệt (khoảng 2.300) nhân độ dài; mỗi truy vấn O(log C).
- **Bộ nhớ:** O(C) để lưu danh sách.

### Sau bài này bạn nên biết

- Khi đối tượng thỏa điều kiện rất "hiếm", hãy **sinh hết chúng** thay vì quét không gian số.
- Phân tích tổ hợp trước (tập chữ số, tính chẵn lẻ) giúp cắt không gian tìm kiếm cực mạnh.
- Sinh số đối xứng: chỉ sinh nửa trái rồi phản chiếu.
- Lưu ý kiểu số: số 16 chữ số cần `long` trong C#; trong JS mọi số ở đây đều dưới 2⁵³ nên vẫn chính xác.

### Bài nâng cao gợi ý

- [9. Palindrome Number](05-toan-va-bit.md#p0009): kiểm tra số đối xứng, nền tảng.
- [564. Find the Closest Palindrome](05-toan-va-bit.md#p0564): tìm số đối xứng gần nhất bằng cách thao tác nửa trái.
- [906. Super Palindromes](05-toan-va-bit.md#p0906): sinh số đối xứng từ nửa trái thay vì quét cả dải số.
- [2081. Sum of k-Mirror Numbers](05-toan-va-bit.md#p2081): sinh số đối xứng theo thứ tự tăng dần và kiểm tra ở cơ số khác.

### Bài liên quan (cùng tag)

- [78. Subsets](#p0078) (Backtracking, Bit Manipulation)
- [89. Gray Code](05-toan-va-bit.md#p0089) (Backtracking, Bit Manipulation)
- [90. Subsets II](#p0090) (Backtracking, Bit Manipulation)
- [401. Binary Watch](05-toan-va-bit.md#p0401) (Backtracking, Bit Manipulation)
- [473. Matchsticks to Square](#p0473) (Backtracking, Bit Manipulation)
- [491. Non-decreasing Subsequences](#p0491) (Backtracking, Bit Manipulation)

---

## <a id="p3669"></a>3669. Balanced K-Factor Decomposition

**Độ khó:** Trung bình · **Tag:** Math, Backtracking, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/balanced-k-factor-decomposition/) · [Lời giải 4 ngôn ngữ](../../medium/3669-balanced-k-factor-decomposition/) · **[▶ Xem hoạt hình](../../medium/3669-balanced-k-factor-decomposition/animation.html)**

### Bài toán hỏi gì

Viết `n` thành tích của đúng `k` số nguyên dương sao cho hiệu giữa số lớn nhất và số nhỏ nhất là nhỏ nhất. Trả về một bộ như vậy (bộ tối ưu nào cũng được chấp nhận).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDifference(n: int, k: int) → int[]`

```text
n = 100, k = 2
→ [10, 10]

n = 44, k = 3
→ [2, 2, 11]

n = 16, k = 3
→ [2, 2, 4]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Ở ví dụ thứ hai, `2 · 2 · 11 = 44` có hiệu `11 - 2 = 9`. Các cách viết khác gồm `1 · 4 · 11` (hiệu 10), `1 · 2 · 22` (hiệu 21) và `1 · 1 · 44` (hiệu 43) đều kém hơn.

### Giới hạn

- `4 ≤ n ≤ 10⁵`
- `2 ≤ k ≤ 5`
- `k` nhỏ hơn hẳn số ước dương của `n`

### Cách nghĩ

- **Trực giác:** các thừa số càng gần `ⁿ√` (căn bậc k của n) càng tốt, nhưng chúng phải là ước của `n` nên không thể chọn tùy ý. Tham lam "lấy ước gần căn nhất" dễ sai.
- **Ràng buộc nhỏ** (`k ≤ 5`, `n ≤ 10⁵`) gợi ý **liệt kê toàn bộ** cách phân tích bằng quay lui.
- **Tránh trùng lặp:** sinh thừa số theo thứ tự **không giảm**. Mỗi bộ chỉ được sinh một lần, và ta biết ngay số nhỏ nhất (phần tử đầu) và lớn nhất (phần tử cuối).
- **Cắt tỉa mạnh:** còn `parts` thừa số, thừa số tiếp theo ít nhất là `f`, thì tích còn lại ít nhất `f^parts`. Vậy dừng vòng lặp khi `f^parts > rem`. Thừa số cuối cùng là phần còn lại, hợp lệ nếu nó không nhỏ hơn thừa số trước.
- Số thừa số được phép là 1, nên luôn có lời giải (ví dụ `n` nguyên tố cho `[1, ..., 1, n]`).

### Kiến thức cần có trước

- Quay lui sinh tổ hợp không giảm: [39. Combination Sum](#p0039), [77. Combinations](#p0077).
- Liệt kê ước số và cắt tỉa theo chặn dưới.

### Ý tưởng và sơ đồ

Cây quay lui cho `n = 44`, `k = 3` (`44 = 2·2·11`):

```mermaid
flowchart TD
    R["rem = 44, cần 3 số, f >= 1"] --> A["f = 1: rem = 44, cần 2"]
    R --> B["f = 2: rem = 22, cần 2"]
    A --> A1["[1, 1, 44]: hiệu 43"]
    A --> A2["[1, 2, 22]: hiệu 21"]
    A --> A3["[1, 4, 11]: hiệu 10"]
    B --> B1["[2, 2, 11]: hiệu 9"]
    B1 --> BEST(["Tốt nhất: [2, 2, 11]"])
```

Nhánh `f = 3` bị loại ngay vì 3 không chia hết 44; nhánh `f = 4` bị cắt vì `4³ = 64 > 44`.

Điều kiện cắt tỉa tại mỗi nút:

```mermaid
flowchart LR
    N["Nút (rem, parts, low)"] --> P{"parts = 1?"}
    P -- "Có" --> L["Nếu rem >= low: ghi nhận bộ"]
    P -- "Không" --> F["f chạy từ low khi f^parts <= rem"]
    F --> D{"rem chia hết cho f?"}
    D -- "Có" --> REC["Đệ quy (rem/f, parts-1, f)"]
    D -- "Không" --> F
```

### Các bước giải

1. Đệ quy `go(rem, parts, low)` với danh sách hiện tại `cur`.
2. Khi `parts = 1`: nếu `rem ≥ low`, bộ `cur + [rem]` hoàn chỉnh; cập nhật đáp án nếu `rem − cur[0]` nhỏ hơn.
3. Ngược lại, với `f` từ `low` trong khi `f^parts ≤ rem`: nếu `f` chia hết `rem`, thêm `f`, gọi `go(rem/f, parts−1, f)`, rồi bỏ `f`.
4. Gọi `go(n, k, 1)` và trả về bộ tốt nhất.

### Độ phức tạp

- **Thời gian:** nhỏ: số bộ phân tích không giảm của `n` thành `k` phần nhân với vòng quét ước, dưới một triệu bước với giới hạn đề.
- **Bộ nhớ:** O(k) cho độ sâu đệ quy.

### Sau bài này bạn nên biết

- Sinh tổ hợp theo thứ tự không giảm vừa **tránh trùng** vừa cho **chặn dưới** để cắt tỉa.
- Cắt tỉa kiểu `f^parts > rem` là công cụ chuẩn khi phân tích thành tích.
- Bài có nhiều đáp án: kiểm thử phải chấp nhận mọi bộ tối ưu (ở repo dùng danh sách `accept` và so sánh không phân biệt thứ tự).

### Bài nâng cao gợi ý

- [254. Factor Combinations](https://leetcode.com/problems/factor-combinations/): liệt kê mọi cách phân tích thành tích, cùng kỹ thuật quay lui không giảm.
- [1492. The kth Factor of n](05-toan-va-bit.md#p1492): liệt kê ước số hiệu quả.
- [39. Combination Sum](#p0039): quay lui sinh tổ hợp không giảm, khuôn mẫu cho bài này.

### Bài liên quan (cùng tag)

- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Backtracking, Math, Number Theory)
- [3348. Smallest Divisible Digit Product II](05-toan-va-bit.md#p3348) (Backtracking, Math, Number Theory)
- [89. Gray Code](05-toan-va-bit.md#p0089) (Backtracking, Math)
- [204. Count Primes](05-toan-va-bit.md#p0204) (Math, Number Theory)
- [258. Add Digits](05-toan-va-bit.md#p0258) (Math, Number Theory)
- [282. Expression Add Operators](#p0282) (Backtracking, Math)

---

## <a id="p3680"></a>3680. Generate Schedule

**Độ khó:** Trung bình · **Tag:** Array, Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/generate-schedule/) · [Lời giải 4 ngôn ngữ](../../medium/3680-generate-schedule/) · **[▶ Xem hoạt hình](../../medium/3680-generate-schedule/animation.html)**

### Bài toán hỏi gì

Có `n` đội bóng; mỗi cặp đội gặp nhau hai lần (một trận sân nhà, một trận sân khách). Mỗi ngày đá đúng một trận và không đội nào được đá hai ngày liền. Hãy xếp một lịch như vậy (dạng danh sách `[đội nhà, đội khách]`), hoặc trả về danh sách rỗng nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `generateSchedule(n: int) → int[][]`

```text
n = 3
→ []

n = 5
→ [[0, 2], [1, 3], [2, 4], [3, 0], [4, 1], [0, 3], [1, 4], [2, 0], [3, 1], [4, 2], [0, 1], [2, 3], [4, 0], [1, 2], [3, 4], [1, 0], [3, 2], [0, 4], [2, 1], [4, 3]]

n = 2
→ []
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Với `n = 3`, mỗi trận dùng 2 trong 3 đội, nên hai trận ở hai ngày liền nhau luôn có chung ít nhất một đội. Vì không đội nào được đá hai ngày liền, không thể xếp lịch và kết quả là danh sách rỗng.

### Giới hạn

- `2 ≤ n ≤ 50`

### Cách nghĩ

- **Ngây thơ:** quay lui, thử xếp từng trận vào từng ngày. Có `n(n-1)` trận nên không gian tìm kiếm khổng lồ; quay lui có thể "kẹt" ở cuối lịch và phải lùi rất xa.
- **Bước 1, khi nào không thể?** Hai trận ở hai ngày liền nhau cần 4 đội khác nhau. Với `n <= 3` thì không đủ đội. Với `n = 4`, trận ngày mai bị ép là hai đội vừa nghỉ, ngày kia lại bị ép về cặp ban đầu, nên chỉ có hai cặp đấu được lặp đi lặp lại. Từ `n = 5` trở đi thì xếp được, và cách dựng dưới đây là bằng chứng.
- **Bước 2, đổi câu hỏi:** thay vì tìm kiếm, hãy **dựng** lịch theo một quy luật. Xếp các đội trên một vòng tròn và gọi *khoảng cách* của trận `(nhà, khách)` là `d = (khách - nhà) mod n`. Mỗi cặp có thứ tự có đúng một `d` trong `1..n-1`, và mỗi `d` ứng với đúng `n` trận `(i, i + d)`.
- **Bước 3, khoảng cách "an toàn":** với `2 <= d <= n - 2`, liệt kê `(0, d), (1, 1+d), ...`: hai trận liên tiếp `(i, i+d)` và `(i+1, i+1+d)` chỉ chung đội khi `d = 1` hoặc `d = n - 1`. Chỗ nối giữa hai khối `d` và `d + 1` là `(n-1, d-1)` rồi `(0, d+1)`, cũng không chung đội.
- **Bước 4, khoảng cách khó:** `d = 1` và `d = n - 1` chính là các cạnh kề trên vòng tròn `{e, e+1}`, mỗi cạnh hai chiều. Hai cạnh chỉ xung đột khi chúng kề nhau, nên ta đi theo **bước nhảy 2**. Với `n` lẻ, dãy `0, 2, 4, ...` (mod `n`) đi qua hết mọi cạnh, đi hai vòng: vòng đầu chiều `(e, e+1)`, vòng sau chiều `(e+1, e)`. Với `n` chẵn, cạnh chẵn và cạnh lẻ là hai vòng riêng, nên đi chẵn rồi lẻ, sau đó chẵn và lẻ mỗi dãy xoay đi một bước để các chỗ nối luôn cách nhau ít nhất 2.

### Kiến thức cần có trước

- Số học modulo trên vòng tròn.
- Tư duy "dựng" (constructive): chứng minh tồn tại bằng cách đưa ra quy luật, rồi kiểm tra quy luật.
- Bài xếp phần tử sao cho hai phần tử kề nhau không xung đột: [767. Reorganize String](11-tham-lam.md#p0767).

### Ý tưởng và sơ đồ

Cấu trúc lịch gồm các khối nối tiếp nhau:

```mermaid
flowchart LR
    A["Khối d = 2<br/>(i, i+2), i = 0..n-1"] --> B["Khối d = 3"] --> C["..."] --> D["Khối d = n-2"]
    D --> E["Cạnh kề chiều thuận<br/>(e, e+1), bước nhảy 2"]
    E --> F["Cạnh kề chiều ngược<br/>(e+1, e), bước nhảy 2"]
```

Với `n = 5` (lẻ), thứ tự các cạnh kề là `0, 2, 4, 1, 3`; hai cạnh liên tiếp luôn cách nhau 2 trên vòng tròn nên không chung đội:

```mermaid
flowchart LR
    E0["{0,1}"] --> E2["{2,3}"] --> E4["{4,0}"] --> E1["{1,2}"] --> E3["{3,4}"] --> L(["lặp lại, đổi chiều"])
```

Với `n = 6` (chẵn): chiều thuận đi `0, 2, 4, 1, 3, 5`, chiều ngược đi `2, 4, 0, 3, 5, 1`. Chỗ nối `5 → 2` (cạnh `{5,0}` và `{2,3}`) không chung đội.

Repo kiểm tra lịch bằng một bộ kiểm định chạy lại toàn bộ lịch (mỗi cặp có thứ tự đúng một lần, không đội nào đá hai ngày liền), và cách dựng đã được kiểm với mọi `n` từ 5 đến 50.

### Các bước giải

1. Nếu `n < 5`, trả về `[]`.
2. Với `d = 2 .. n-2` và `i = 0 .. n-1`, thêm `[i, (i + d) mod n]`.
3. Dựng thứ tự cạnh: `n` lẻ thì `2k mod n` cho `k = 0..n-1`, dùng cho cả hai chiều; `n` chẵn thì chẵn + lẻ cho chiều thuận, chẵn xoay một bước + lẻ xoay một bước cho chiều ngược.
4. Thêm `[e, e+1]` theo thứ tự thứ nhất rồi `[e+1, e]` theo thứ tự thứ hai (mod `n`).

### Độ phức tạp

- **Thời gian:** O(n²), mỗi trận sinh ra trong O(1).
- **Bộ nhớ:** O(n²) cho kết quả.

### Sau bài này bạn nên biết

- Bài "trả về một cấu hình bất kỳ thỏa mãn" thường có lời giải **dựng** gọn hơn nhiều so với tìm kiếm.
- Phân loại đối tượng theo một đại lượng bất biến (ở đây là khoảng cách trên vòng tròn) giúp xử lý từng nhóm riêng và chỉ lo các chỗ nối.
- Trường hợp nhỏ (`n <= 4`) phải lập luận riêng; hãy chứng minh vì sao không thể thay vì đoán.

### Bài nâng cao gợi ý

- [767. Reorganize String](11-tham-lam.md#p0767): xếp ký tự sao cho hai ký tự kề nhau khác nhau.
- [1054. Distant Barcodes](11-tham-lam.md#p1054): cùng ý, trên mảng số, với cách điền vị trí chẵn trước.
- [621. Task Scheduler](11-tham-lam.md#p0621): xếp lịch với khoảng nghỉ bắt buộc giữa hai lần làm cùng một việc.

### Bài liên quan (cùng tag)

- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Array, Greedy, Math)
- [910. Smallest Range II](05-toan-va-bit.md#p0910) (Array, Greedy, Math)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Array, Greedy, Math)
- [1217. Minimum Cost to Move Chips to The Same Position](05-toan-va-bit.md#p1217) (Array, Greedy, Math)
- [1330. Reverse Subarray To Maximize Array Value](05-toan-va-bit.md#p1330) (Array, Greedy, Math)
- [1363. Largest Multiple of Three](05-toan-va-bit.md#p1363) (Array, Greedy, Math)

---

## <a id="p3799"></a>3799. Word Squares II

**Độ khó:** Trung bình · **Tag:** Array, String, Backtracking, Sorting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/word-squares-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3799-word-squares-ii/) · **[▶ Xem hoạt hình](../../medium/3799-word-squares-ii/animation.html)**

### Bài toán hỏi gì

Từ một danh sách các từ khác nhau dài 4 chữ cái, chọn bốn từ khác nhau để làm khung của một hình vuông 4 × 4: một từ ở cạnh trên, một từ dọc cạnh trái, một từ dọc cạnh phải và một từ ở cạnh dưới, sao cho bốn góc khớp chữ cái. Trả về mọi khung hợp lệ dưới dạng `[trên, trái, phải, dưới]`, sắp xếp theo thứ tự từ điển.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `wordSquares(words: string[]) → string[][]`

```text
words = ["able", "area", "echo", "also"]
→ [["able", "area", "echo", "also"],
   ["area", "able", "also", "echo"]]

words = ["code", "cafe", "eden", "edge"]
→ []

words = ["aaaa", "bbbb", "cccc", "dddd"]
→ []
```

### Giải thích ví dụ

Với trên `"able"`, trái `"area"`, phải `"echo"`, dưới `"also"`: góc trên trái cùng là `a`, góc trên phải cùng là `e`, góc dưới trái cùng là `a`, góc dưới phải cùng là `o`. Đổi vai hai từ trên và trái, đồng thời đổi vai hai từ phải và dưới, được khung thứ hai.

### Giới hạn

- `4 ≤ words.length ≤ 15`
- `words[i].length = 4`
- `words[i]` chỉ gồm chữ cái tiếng Anh viết thường
- Các từ `words[i]` đôi một khác nhau

### Cách nghĩ

- **Chỉ bốn góc là ràng buộc.** Viết rõ ra:
  - góc trên trái: `top[0] == left[0]`;
  - góc trên phải: `top[3] == right[0]`;
  - góc dưới trái: `bottom[0] == left[3]`;
  - góc dưới phải: `bottom[3] == right[3]`.
- **Kích thước đầu vào rất nhỏ** (tối đa khoảng 15 từ), nên thử mọi bộ bốn có thứ tự gồm các từ phân biệt: nhiều nhất 15 · 14 · 13 · 12 = 32 760 bộ. Vét cạn là lựa chọn đúng; mọi cấu trúc phức tạp hơn (trie, bảng băm theo chữ cái đầu) đều không đáng.
- **Cắt nhánh sớm:** kiểm tra góc trên trái ngay khi có `top` và `left`, góc trên phải ngay khi có `right`; vòng lặp trong cùng chỉ chạy với các bộ ba còn hy vọng.
- **Không cần sắp xếp kết quả:** sắp xếp danh sách từ trước, rồi duyệt theo thứ tự đó. Các bộ bốn sinh ra theo đúng thứ tự từ điển của `(top, left, right, bottom)`, vì vòng ngoài cùng ứng với khóa so sánh đầu tiên.

### Kiến thức cần có trước

- Vét cạn có cắt nhánh, sinh hoán vị chập: [46. Permutations](#p0046).
- So sánh từ điển của bộ nhiều thành phần.

### Ý tưởng và sơ đồ

Khung và bốn góc:

```mermaid
flowchart LR
    TL["Góc trên trái<br/>top[0] = left[0]"] --- TR["Góc trên phải<br/>top[3] = right[0]"]
    TL --- BL["Góc dưới trái<br/>left[3] = bottom[0]"]
    TR --- BR["Góc dưới phải<br/>right[3] = bottom[3]"]
    BL --- BR
```

Ví dụ với `able, area, echo, also`: chọn `top = able`, `left = area` (cùng chữ `a`), `right = echo` (bắt đầu bằng `e`, chữ cuối của `able`), `bottom = also` (bắt đầu bằng `a`, chữ cuối của `area`; kết thúc bằng `o`, chữ cuối của `echo`).

```mermaid
flowchart TD
    A["Chọn top (theo thứ tự đã sắp)"] --> B["Chọn left ≠ top<br/>với left[0] = top[0]"]
    B --> C["Chọn right khác hai từ trên<br/>với right[0] = top[3]"]
    C --> D["Chọn bottom khác ba từ trên"]
    D --> Q{"bottom[0] = left[3] và<br/>bottom[3] = right[3]?"}
    Q -- "Có" --> R["Thêm [top, left, right, bottom]"]
    Q -- "Không" --> S["Bỏ qua"]
```

### Các bước giải

1. Sắp xếp các từ theo thứ tự từ điển (so sánh thứ tự mã ký tự).
2. Bốn vòng lặp lồng nhau trên các chỉ số phân biệt cho `top`, `left`, `right`, `bottom`, cắt nhánh bằng hai góc trên.
3. Giữ lại các bộ khớp cả hai góc dưới; kết quả đã đúng thứ tự.

### Độ phức tạp

- **Thời gian:** O(n^4) trong trường hợp xấu nhất, với `n ≤ 15` chỉ vài chục nghìn bộ.
- **Bộ nhớ:** O(1) ngoài kết quả.

### Sau bài này bạn nên biết

- Đọc giới hạn trước khi nghĩ thuật toán: `n ≤ 15` cho phép O(n^4) thoải mái.
- Sắp xếp đầu vào rồi duyệt theo thứ tự là cách rẻ để có đầu ra đã sắp xếp.
- Nhớ điều kiện "bốn từ phân biệt": không chỉ so sánh với từ ngay trước mà với mọi từ đã chọn.
- C# nên sắp xếp bằng `string.CompareOrdinal` để khớp thứ tự của Python và JavaScript.

### Bài nâng cao gợi ý

- [425. Word Squares](https://leetcode.com/problems/word-squares/): hình vuông chữ đầy đủ, mọi hàng khớp mọi cột; cần trie để cắt nhánh theo tiền tố.
- [212. Word Search II](16-cay-tien-to-trie.md#p0212): quay lui trên lưới với trie, khi vét cạn thô không còn đủ nhanh.
- [46. Permutations](#p0046): khung sinh hoán vị, nền tảng của việc chọn các phần tử phân biệt có thứ tự.

### Bài liên quan (cùng tag)

- [949. Largest Time for Given Digits](#p0949) (Array, Backtracking, Enumeration, String)
- [2708. Maximum Strength of a Group](11-tham-lam.md#p2708) (Array, Backtracking, Enumeration, Sorting)
- [47. Permutations II](#p0047) (Array, Backtracking, Sorting)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting, String)
- [79. Word Search](#p0079) (Array, Backtracking, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, String)
