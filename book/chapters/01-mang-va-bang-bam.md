# Chương 1. Mảng và bảng băm

Mảng là cấu trúc dữ liệu cơ bản nhất: các phần tử nằm liền nhau trong bộ nhớ, truy cập theo chỉ số mất O(1). Bảng băm (hash table) bổ sung khả năng còn lại mà mảng thiếu: **tra cứu theo giá trị** trong thời gian trung bình O(1).

## Kiến thức nền

- **Mảng:** đọc/ghi theo chỉ số O(1); chèn hoặc xóa ở giữa O(n); duyệt tuần tự O(n).
- **Bảng băm:** hàm băm biến khóa thành vị trí trong bảng. Thêm, xóa, tra cứu trung bình O(1), xấu nhất O(n) khi nhiều khóa đụng nhau.
- **Tập hợp (set)** là bảng băm chỉ có khóa, dùng để hỏi "đã gặp chưa?".
- Trong code: Python `dict`/`set`, JS/TS `Map`/`Set`, C# `Dictionary`/`HashSet`.

## Các mẫu tư duy thường gặp

1. **Ghi nhớ những gì đã thấy:** khi lời giải ngây thơ cần vòng lặp lồng nhau để "tìm lại" một phần tử trước đó, hãy lưu phần tử đó vào bảng băm.
2. **Đếm tần suất:** đếm số lần xuất hiện để so sánh hai tập (anagram), tìm phần tử trùng, phần tử xuất hiện nhiều nhất.
3. **Chuẩn hóa khóa:** biến các đối tượng "tương đương" về cùng một khóa (ví dụ sắp xếp chữ cái của một từ) để gom nhóm.
4. **Dùng chính mảng làm bảng băm:** khi giá trị nằm trong khoảng `1..n`, có thể đánh dấu ngay trên mảng để tiết kiệm bộ nhớ.

```mermaid
flowchart TD
    P["Bài toán trên mảng"] --> Q1{"Cần tìm lại phần tử<br/>đã gặp trước đó?"}
    Q1 -- "Có" --> H["Bảng băm: giá trị → chỉ số / số lần"]
    Q1 -- "Không" --> Q2{"Giá trị nằm trong 1..n?"}
    Q2 -- "Có" --> IN["Đánh dấu ngay trên mảng (O(1) bộ nhớ)"]
    Q2 -- "Không" --> Q3{"Các phần tử 'tương đương'<br/>cần gom nhóm?"}
    Q3 -- "Có" --> K["Chuẩn hóa thành khóa chung"]
    Q3 -- "Không" --> O["Xem các chương khác:<br/>hai con trỏ, sắp xếp, ..."]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 1 | [Two Sum](#p0001) | Dễ | One pass with a hash map from value to index |
| 12 | [Integer to Roman](#p0012) | Trung bình | Greedy over a value table that includes the subtractive pairs |
| 13 | [Roman to Integer](#p0013) | Dễ | Add each symbol, subtract it when a larger symbol follows |
| 14 | [Longest Common Prefix](#p0014) | Dễ | Vertical scan, column by column against the first word |
| 36 | [Valid Sudoku](#p0036) | Trung bình | One pass with seen-sets (bitmasks) per row, column and box |
| 41 | [First Missing Positive](#p0041) | Khó | In-place cyclic placement: value v goes to index v - 1 |
| 49 | [Group Anagrams](#p0049) | Trung bình | Hash map keyed by each word's sorted letters |
| 66 | [Plus One](#p0066) | Dễ | Carry from the last digit; all nines grow by one digit |
| 73 | [Set Matrix Zeroes](#p0073) | Trung bình | First row and column as zero markers (O(1) extra space) |
| 128 | [Longest Consecutive Sequence](#p0128) | Trung bình | Hash set, counting runs only from their smallest value |
| 169 | [Majority Element](#p0169) | Dễ | Boyer-Moore majority vote |
| 187 | [Repeated DNA Sequences](#p0187) | Trung bình | Sliding window with a 2-bit rolling encoding and hash sets |
| 205 | [Isomorphic Strings](#p0205) | Dễ | Two hash maps checking the character mapping in both directions |
| 217 | [Contains Duplicate](#p0217) | Dễ | Hash set of values seen so far |
| 219 | [Contains Duplicate II](#p0219) | Dễ | Hash map of each value's latest index |
| 228 | [Summary Ranges](#p0228) | Dễ | Linear scan grouping runs of consecutive values |
| 229 | [Majority Element II](#p0229) | Trung bình | Boyer-Moore voting with two candidates, then a verification pass |
| 238 | [Product of Array Except Self](#p0238) | Trung bình | Prefix and suffix products in two passes, no division |
| 242 | [Valid Anagram](#p0242) | Dễ | Letter count array: add for one string, subtract for the other |
| 268 | [Missing Number](#p0268) | Dễ | XOR of indices and values |
| 274 | [H-Index](#p0274) | Trung bình | Counting sort with counts capped at n |
| 290 | [Word Pattern](#p0290) | Dễ | Two hash maps enforcing a one-to-one mapping |
| 299 | [Bulls and Cows](#p0299) | Trung bình | One pass with a signed digit balance |
| 347 | [Top K Frequent Elements](#p0347) | Trung bình | Count with a hash map, then bucket sort by frequency |
| 349 | [Intersection of Two Arrays](#p0349) | Dễ | Hash set of one array, remove on first match |
| 350 | [Intersection of Two Arrays II](#p0350) | Dễ | Count the shorter array, consume counts while scanning the other |
| 383 | [Ransom Note](#p0383) | Dễ | Letter counting with a 26-slot array |
| 387 | [First Unique Character in a String](#p0387) | Dễ | Two passes with a letter count |
| 409 | [Longest Palindrome](#p0409) | Dễ | Count letters, use all pairs plus one center |
| 414 | [Third Maximum Number](#p0414) | Dễ | One pass keeping the top three distinct values |
| 423 | [Reconstruct Original Digits from English](#p0423) | Trung bình | Letter counting with letters unique to each digit word |
| 442 | [Find All Duplicates in an Array](#p0442) | Trung bình | Mark seen values by flipping the sign at index value - 1 |
| 447 | [Number of Boomerangs](#p0447) | Trung bình | Hash map of squared distances per anchor point |
| 448 | [Find All Numbers Disappeared in an Array](#p0448) | Dễ | In-place sign marking |
| 454 | [4Sum II](#p0454) | Trung bình | Hash map of pair sums (meet in the middle) |
| 485 | [Max Consecutive Ones](#p0485) | Dễ | Single pass counting the current run |
| 500 | [Keyboard Row](#p0500) | Dễ | Map each letter to its keyboard row |
| 506 | [Relative Ranks](#p0506) | Dễ | Sort indices by score, write each place back |
| 532 | [K-diff Pairs in an Array](#p0532) | Trung bình | Frequency map; look up x + k for each distinct value |
| 554 | [Brick Wall](#p0554) | Trung bình | Hash map counting brick-edge positions |
| 565 | [Array Nesting](#p0565) | Trung bình | Cycle decomposition of a permutation |
| 575 | [Distribute Candies](#p0575) | Dễ | Count distinct values with a hash set |
| 594 | [Longest Harmonious Subsequence](#p0594) | Dễ | Count values, then pair each x with x + 1 |
| 599 | [Minimum Index Sum of Two Lists](#p0599) | Dễ | Hash map of first-list indices, track the minimum sum |
| 609 | [Find Duplicate File in System](#p0609) | Trung bình | Parse each entry and group full paths in a hash map keyed by content |
| 624 | [Maximum Distance in Arrays](#p0624) | Trung bình | One pass pairing each array's ends with the running min and max of earlier arrays |
| 645 | [Set Mismatch](#p0645) | Dễ | Counting array over values 1..n |
| 692 | [Top K Frequent Words](#p0692) | Trung bình | Count with a hash map, order by (count desc, word asc) |
| 697 | [Degree of an Array](#p0697) | Dễ | One pass tracking first index and count per value |
| 717 | [1-bit and 2-bit Characters](#p0717) | Dễ | Linear decode, jump 1 or 2 bits |
| 747 | [Largest Number At Least Twice of Others](#p0747) | Dễ | One pass tracking the largest and second largest |
| 748 | [Shortest Completing Word](#p0748) | Dễ | Letter count comparison |
| 771 | [Jewels and Stones](#p0771) | Dễ | Hash set membership count |
| 781 | [Rabbits in Forest](#p0781) | Trung bình | Greedy grouping by answer value |
| 791 | [Custom Sort String](#p0791) | Trung bình | Counting sort over a custom alphabet |
| 792 | [Number of Matching Subsequences](#p0792) | Trung bình | One scan of s with words waiting in buckets by their next letter |
| 804 | [Unique Morse Code Words](#p0804) | Dễ | Hash set of encoded strings |
| 811 | [Subdomain Visit Count](#p0811) | Trung bình | Hash map counting over domain suffixes |
| 819 | [Most Common Word](#p0819) | Dễ | Normalize, split on non-letters, count with a hash map |
| 822 | [Card Flipping Game](#p0822) | Trung bình | Hash set of numbers on both sides of a card; smallest other number |
| 840 | [Magic Squares In Grid](#p0840) | Trung bình | Check every 3x3 window, filtering on the centre 5 |
| 849 | [Maximize Distance to Closest Person](#p0849) | Trung bình | One pass over gaps between occupied seats, with the two walls as special cases |
| 859 | [Buddy Strings](#p0859) | Dễ | Count mismatched positions; equal strings need a repeated letter |
| 884 | [Uncommon Words from Two Sentences](#p0884) | Dễ | Word counting across both sentences |
| 888 | [Fair Candy Swap](#p0888) | Dễ | Fixed difference y - x from the sums, then a hash-set lookup |
| 890 | [Find and Replace Pattern](#p0890) | Trung bình | Two hash maps to check a letter bijection |
| 893 | [Groups of Special-Equivalent Strings](#p0893) | Trung bình | Canonical key: sorted even-index letters plus sorted odd-index letters |
| 914 | [X of a Kind in a Deck of Cards](#p0914) | Dễ | GCD of the card counts |
| 916 | [Word Subsets](#p0916) | Trung bình | Merge requirements into per-letter max counts |
| 929 | [Unique Email Addresses](#p0929) | Dễ | Normalize local part, count with a hash set |
| 953 | [Verifying an Alien Dictionary](#p0953) | Dễ | Rank map and adjacent-pair comparison |
| 954 | [Array of Doubled Pairs](#p0954) | Trung bình | Greedy pairing by absolute value with counts |
| 961 | [N-Repeated Element in Size 2N Array](#p0961) | Dễ | Hash set: first value seen twice |
| 966 | [Vowel Spellchecker](#p0966) | Trung bình | Three hash lookups: exact, lowercase, vowel-masked |
| 997 | [Find the Town Judge](#p0997) | Dễ | In-degree minus out-degree counting |
| 1001 | [Grid Illumination](#p1001) | Khó | Hash counters per row, column and both diagonals |
| 1002 | [Find Common Characters](#p1002) | Dễ | Minimum of per-word letter counts |
| 1007 | [Minimum Domino Rotations For Equal Row](#p1007) | Trung bình | Try the two values of the first domino |
| 1010 | [Pairs of Songs With Total Durations Divisible by 60](#p1010) | Trung bình | Count remainders mod 60 and pair complements |
| 1072 | [Flip Columns For Maximum Number of Equal Rows](#p1072) | Trung bình | Normalise each row (row or its complement) and count patterns in a hash map |
| 1090 | [Largest Values From Labels](#p1090) | Trung bình | Sort by value, greedily take items whose label still has room |
| 1128 | [Number of Equivalent Domino Pairs](#p1128) | Dễ | Normalize each domino to a sorted key and count earlier equal keys |
| 1160 | [Find Words That Can Be Formed by Characters](#p1160) | Dễ | Letter count arrays |
| 1169 | [Invalid Transactions](#p1169) | Trung bình | Group by name, pairwise check within each group |
| 1189 | [Maximum Number of Balloons](#p1189) | Dễ | Letter counting, bottleneck letter |
| 1207 | [Unique Number of Occurrences](#p1207) | Dễ | Count with a hash map, check counts are distinct with a set |
| 1224 | [Maximum Equal Frequency](#p1224) | Khó | Counts of counts, checking three shapes per prefix |
| 1282 | [Group the People Given the Group Size They Belong To](#p1282) | Trung bình | Greedy bucketing by group size |
| 1287 | [Element Appearing More Than 25% In Sorted Array](#p1287) | Dễ | Compare each element with the one a quarter further on |
| 1299 | [Replace Elements with Greatest Element on Right Side](#p1299) | Dễ | Right-to-left scan with a running maximum |
| 1313 | [Decompress Run-Length Encoded List](#p1313) | Dễ | Walk the (freq, val) pairs and expand each |
| 1331 | [Rank Transform of an Array](#p1331) | Dễ | Sort distinct values, map value to rank |
| 1346 | [Check If N and Its Double Exist](#p1346) | Dễ | Hash set of seen values, look up double and half |
| 1347 | [Minimum Number of Steps to Make Two Strings Anagram](#p1347) | Trung bình | Letter count difference, sum the positive part |
| 1365 | [How Many Numbers Are Smaller Than the Current Number](#p1365) | Dễ | Counting array with prefix sums |
| 1366 | [Rank Teams by Votes](#p1366) | Trung bình | Per-position vote counts as a sort key |
| 1370 | [Increasing Decreasing String](#p1370) | Dễ | Letter counts swept up and down alternately |
| 1375 | [Number of Times Binary String Is Prefix-Aligned](#p1375) | Trung bình | Running prefix maximum |
| 1389 | [Create Target Array in the Given Order](#p1389) | Dễ | Simulate list insertions |
| 1394 | [Find Lucky Integer in an Array](#p1394) | Dễ | Frequency count |
| 1399 | [Count Largest Group](#p1399) | Dễ | Count group sizes by digit sum |
| 1418 | [Display Table of Food Orders in a Restaurant](#p1418) | Trung bình | Count per (table, food) in nested hash maps, then sort tables numerically and foods by name |
| 1431 | [Kids With the Greatest Number of Candies](#p1431) | Dễ | Compare each value against the maximum |
| 1436 | [Destination City](#p1436) | Dễ | Hash set of starting cities; find the end city not in it |
| 1437 | [Check If All 1's Are at Least Length K Places Away](#p1437) | Dễ | One pass remembering the index of the previous 1 |
| 1450 | [Number of Students Doing Homework at a Given Time](#p1450) | Dễ | Count intervals containing the query point |
| 1452 | [People Whose List of Favorite Companies Is Not a Subset of Another List](#p1452) | Trung bình | Hash sets with pairwise subset checks |
| 1460 | [Make Two Arrays Equal by Reversing Subarrays](#p1460) | Dễ | Compare value counts |
| 1464 | [Maximum Product of Two Elements in an Array](#p1464) | Dễ | One pass keeping the two largest values |
| 1470 | [Shuffle the Array](#p1470) | Dễ | Interleave the two halves by index |
| 1480 | [Running Sum of 1d Array](#p1480) | Dễ | In-place prefix sum |
| 1481 | [Least Number of Unique Integers after K Removals](#p1481) | Trung bình | Count frequencies, remove the rarest values first |
| 1486 | [XOR Operation in an Array](#p1486) | Dễ | Simulate the XOR fold |
| 1487 | [Making File Names Unique](#p1487) | Trung bình | Hash map remembering the next suffix to try for each name |
| 1491 | [Average Salary Excluding the Minimum and Maximum Salary](#p1491) | Dễ | One pass tracking sum, minimum and maximum |
| 1496 | [Path Crossing](#p1496) | Dễ | Simulate the walk with a hash set of visited points |
| 1497 | [Check If Array Pairs Are Divisible by k](#p1497) | Trung bình | Count remainders and match r with k - r |
| 1512 | [Number of Good Pairs](#p1512) | Dễ | Running count of earlier equal values |
| 1518 | [Water Bottles](#p1518) | Dễ | Simulate exchanges, carrying leftover empties |
| 1525 | [Number of Good Ways to Split a String](#p1525) | Trung bình | Sweep the split point, tracking distinct letters on each side |
| 1528 | [Shuffle String](#p1528) | Dễ | Write each character directly into its target index |
| 1556 | [Thousand Separator](#p1556) | Dễ | Cut the decimal string into groups of three from the right |
| 1557 | [Minimum Number of Vertices to Reach All Nodes](#p1557) | Trung bình | Collect the vertices with in-degree zero |
| 1560 | [Most Visited Sector in a Circular Track](#p1560) | Dễ | Only the first and last sectors matter: full laps cancel out |
| 1592 | [Rearrange Spaces Between Words](#p1592) | Dễ | Count spaces, divide evenly |
| 1598 | [Crawler Log Folder](#p1598) | Dễ | Depth counter as an implicit stack |
| 1604 | [Alert Using Same Key-Card Three or More Times in a One Hour Period](#p1604) | Trung bình | Group times by name, sort, compare each time with the one two places back |
| 1636 | [Sort Array by Increasing Frequency](#p1636) | Dễ | Count frequencies, sort with a two-key comparator |
| 1640 | [Check Array Formation Through Concatenation](#p1640) | Dễ | Hash map from first value to piece |
| 1652 | [Defuse the Bomb](#p1652) | Dễ | Circular sliding window sum |
| 1657 | [Determine if Two Strings Are Close](#p1657) | Trung bình | Compare letter sets and sorted frequency lists |
| 1662 | [Check If Two String Arrays are Equivalent](#p1662) | Dễ | Two pointers over the concatenations |
| 1672 | [Richest Customer Wealth](#p1672) | Dễ | Row sums, keep the maximum |
| 1679 | [Max Number of K-Sum Pairs](#p1679) | Trung bình | Hash map of unmatched values (complement counting) |
| 1684 | [Count the Number of Consistent Strings](#p1684) | Dễ | Bitmask of allowed letters |
| 1688 | [Count of Matches in Tournament](#p1688) | Dễ | Math: every match eliminates one team |
| 1700 | [Number of Students Unable to Eat Lunch](#p1700) | Dễ | Count preferences; stop at the first sandwich nobody wants |
| 1711 | [Count Good Meals](#p1711) | Trung bình | Hash map complement lookup over the 22 possible powers of two |
| 1725 | [Number Of Rectangles That Can Form The Largest Square](#p1725) | Dễ | One pass tracking the maximum and its count |
| 1726 | [Tuple with Same Product](#p1726) | Trung bình | Count pair products in a hash map, 8 tuples per matching pair of pairs |
| 1742 | [Maximum Number of Balls in a Box](#p1742) | Dễ | Count by digit sum |
| 1743 | [Restore the Array From Adjacent Pairs](#p1743) | Trung bình | Adjacency map, walk from an end |
| 1748 | [Sum of Unique Elements](#p1748) | Dễ | Frequency count |
| 1773 | [Count Items Matching a Rule](#p1773) | Dễ | Map the rule key to a column index and count |
| 1790 | [Check if One String Swap Can Make Strings Equal](#p1790) | Dễ | Collect mismatched positions |
| 1791 | [Find Center of Star Graph](#p1791) | Dễ | Common endpoint of two edges |
| 1796 | [Second Largest Digit in a String](#p1796) | Dễ | Track the top two distinct values |
| 1805 | [Number of Different Integers in a String](#p1805) | Dễ | Split on letters, strip leading zeros, hash set |
| 1814 | [Count Nice Pairs in an Array](#p1814) | Trung bình | Hash map counting of x - rev(x) |
| 1817 | [Finding the Users Active Minutes](#p1817) | Trung bình | Hash map of sets, then count by set size |
| 1832 | [Check if the Sentence Is Pangram](#p1832) | Dễ | 26-bit letter mask |
| 1844 | [Replace All Digits with Characters](#p1844) | Dễ | Simulation: shift the previous letter by the digit |
| 1848 | [Minimum Distance to the Target Element](#p1848) | Dễ | Expand outwards from start until the target is hit |
| 1859 | [Sorting the Sentence](#p1859) | Dễ | Place words by their index digit |
| 1897 | [Redistribute Characters to Make All Strings Equal](#p1897) | Dễ | Count letters, check divisibility by the word count |
| 1913 | [Maximum Product Difference Between Two Pairs](#p1913) | Dễ | One pass tracking the two largest and two smallest |
| 1920 | [Build Array from Permutation](#p1920) | Dễ | In-place encoding of two values per slot |
| 1929 | [Concatenation of Array](#p1929) | Dễ | Fill ans[i] and ans[i + n] in one pass |
| 1935 | [Maximum Number of Words You Can Type](#p1935) | Dễ | Set of broken letters, check each word |
| 1941 | [Check if All Characters Have Equal Number of Occurrences](#p1941) | Dễ | Count letters, then check the non-zero counts are all equal |
| 1967 | [Number of Strings That Appear as Substrings in Word](#p1967) | Dễ | Substring search for each pattern |
| 1995 | [Count Special Quadruplets](#p1995) | Dễ | Meet in the middle: count d - c, match a + b |
| 1996 | [The Number of Weak Characters in the Game](#p1996) | Trung bình | Sort by attack desc / defense asc, track max defense |
| 2000 | [Reverse Prefix of Word](#p2000) | Dễ | Find first occurrence, reverse the prefix |
| 2001 | [Number of Pairs of Interchangeable Rectangles](#p2001) | Trung bình | Reduce each ratio by its gcd and count equal ratios |
| 2006 | [Count Number of Pairs With Absolute Difference K](#p2006) | Dễ | Hash map counting of value plus and minus k |
| 2007 | [Find Original Array From Doubled Array](#p2007) | Trung bình | Greedy matching from the smallest value with a counter |
| 2011 | [Final Value of Variable After Performing Operations](#p2011) | Dễ | Simulation by the middle character |
| 2023 | [Number of Pairs of Strings With Concatenation Equal to Target](#p2023) | Trung bình | Count strings, look up the suffix each prefix needs |
| 2032 | [Two Out of Three](#p2032) | Dễ | Bitmask of source arrays per value |
| 2037 | [Minimum Number of Moves to Seat Everyone](#p2037) | Dễ | Sort both and pair in order |
| 2053 | [Kth Distinct String in an Array](#p2053) | Dễ | Count occurrences, then scan in order |
| 2057 | [Smallest Index With Equal Value](#p2057) | Dễ | Linear scan with a modulo check |
| 2068 | [Check Whether Two Strings are Almost Equivalent](#p2068) | Dễ | One 26-slot array of count differences |
| 2085 | [Count Common Words With One Occurrence](#p2085) | Dễ | Two frequency maps |
| 2089 | [Find Target Indices After Sorting Array](#p2089) | Dễ | Counting smaller and equal values instead of sorting |
| 2094 | [Finding 3-Digit Even Numbers](#p2094) | Dễ | Enumerate the 450 candidates and check digit counts |
| 2110 | [Number of Smooth Descent Periods of a Stock](#p2110) | Trung bình | Count runs ending at each day |
| 2121 | [Intervals Between Identical Elements](#p2121) | Trung bình | Group indices by value, prefix sums of indices |
| 2122 | [Recover the Original Array](#p2122) | Khó | Enumerate 2k from the smallest value, then greedy two-pointer matching |
| 2133 | [Check if Every Row and Column Contains All Numbers](#p2133) | Dễ | Seen-array per row and column |
| 2150 | [Find All Lonely Numbers in the Array](#p2150) | Trung bình | Frequency map, check value and both neighbours |
| 2154 | [Keep Multiplying Found Values by Two](#p2154) | Dễ | Hash set lookup while doubling |
| 2170 | [Minimum Operations to Make the Array Alternating](#p2170) | Trung bình | Top-two frequencies on even and odd positions |
| 2176 | [Count Equal and Divisible Pairs in an Array](#p2176) | Dễ | Check every pair |
| 2190 | [Most Frequent Number Following Key In an Array](#p2190) | Dễ | Count the successors of key with a hash map |
| 2201 | [Count Artifacts That Can Be Extracted](#p2201) | Trung bình | Hash set of dug cells, check each artifact's cells |
| 2206 | [Divide Array Into Equal Pairs](#p2206) | Dễ | Counting: every value must occur an even number of times |
| 2215 | [Find the Difference of Two Arrays](#p2215) | Dễ | Hash sets |
| 2225 | [Find Players With Zero or One Losses](#p2225) | Trung bình | Count losses per player in a hash map |
| 2239 | [Find Closest Number to Zero](#p2239) | Dễ | Single pass keeping the best by (absolute value, then larger value) |
| 2244 | [Minimum Rounds to Complete All Tasks](#p2244) | Trung bình | Count each difficulty, then ceil(count / 3) rounds |
| 2248 | [Intersection of Multiple Arrays](#p2248) | Dễ | Count occurrences over all arrays; keep values seen in every array |
| 2260 | [Minimum Consecutive Cards to Pick Up](#p2260) | Trung bình | Hash map of last seen index per value |
| 2273 | [Find Resultant Array After Removing Anagrams](#p2273) | Dễ | Compare sorted-letter keys with the last kept word |
| 2283 | [Check if Number Has Equal Digit Count and Digit Value](#p2283) | Dễ | Digit frequency array compared position by position |
| 2284 | [Sender With Largest Word Count](#p2284) | Trung bình | Hash map of word totals with a tie-break by name |
| 2287 | [Rearrange Characters to Make Target String](#p2287) | Dễ | Letter counts, minimum ratio over needed letters |
| 2295 | [Replace Elements in an Array](#p2295) | Trung bình | Hash map from value to index, updated per operation |
| 2306 | [Naming a Company](#p2306) | Khó | Group suffixes by first letter and count pairs of letter groups |
| 2341 | [Maximum Number of Pairs in Array](#p2341) | Dễ | Count occurrences, pairs = sum of count / 2 |
| 2342 | [Max Sum of a Pair With Equal Sum of Digits](#p2342) | Trung bình | Hash map from digit sum to the largest value seen |
| 2347 | [Best Poker Hand](#p2347) | Dễ | Check suits, then the highest rank count |
| 2357 | [Make Array Zero by Subtracting Equal Amounts](#p2357) | Dễ | Count distinct positive values |
| 2363 | [Merge Similar Items](#p2363) | Dễ | Counting array indexed by value |
| 2364 | [Count Number of Bad Pairs](#p2364) | Trung bình | Rewrite as nums[i] - i, count good pairs with a hash map |
| 2367 | [Number of Arithmetic Triplets](#p2367) | Dễ | Hash set lookup of x - diff and x - 2*diff |
| 2395 | [Find Subarrays With Equal Sum](#p2395) | Dễ | Hash set of adjacent pair sums |
| 2404 | [Most Frequent Even Element](#p2404) | Dễ | Counting with a hash map, ties to the smallest |
| 2423 | [Remove Letter To Equalize Frequency](#p2423) | Dễ | Count letters, then try removing each letter once |
| 2441 | [Largest Positive Integer That Exists With Its Negative](#p2441) | Dễ | Hash set lookup |
| 2442 | [Count Number of Distinct Integers After Reverse Operations](#p2442) | Trung bình | Hash set + digit reversal |
| 2451 | [Odd String Difference](#p2451) | Dễ | Difference arrays as hash keys, find the unique one |
| 2453 | [Destroy Sequential Targets](#p2453) | Trung bình | Count values by remainder modulo space |
| 2475 | [Number of Unequal Triplets in Array](#p2475) | Dễ | Count values, then before x group x after for each group |
| 2488 | [Count Subarrays With Median K](#p2488) | Khó | Balance counting around k's position |
| 2501 | [Longest Square Streak in an Array](#p2501) | Trung bình | Hash set: follow the chain x, x^2, x^4, ... |
| 2506 | [Count Pairs Of Similar Strings](#p2506) | Dễ | Bitmask of letters + counting equal masks |
| 2512 | [Reward Top K Students](#p2512) | Trung bình | Hash map of word weights + sort by (score desc, id asc) |
| 2531 | [Make Number of Distinct Characters Equal](#p2531) | Trung bình | Try all 26 x 26 letter swaps on count arrays |
| 2549 | [Count Distinct Numbers on Board](#p2549) | Dễ | Math: x - 1 always divides x mod (x - 1) = 1 |
| 2570 | [Merge Two 2D Arrays by Summing Values](#p2570) | Dễ | Two pointers merge of sorted lists |
| 2605 | [Form Smallest Number From Two Digit Arrays](#p2605) | Dễ | Common digit if any, otherwise the two minimum digits |
| 2610 | [Convert an Array Into a 2D Array With Conditions](#p2610) | Trung bình | Counting: the k-th copy of a value goes to row k |
| 2639 | [Find the Width of Columns of a Grid](#p2639) | Dễ | Column-wise maximum of string lengths |
| 2643 | [Row With Maximum Ones](#p2643) | Dễ | Count ones per row, keep the first maximum |
| 2644 | [Find the Maximum Divisibility Score](#p2644) | Dễ | Brute-force count per divisor with tie-break |
| 2657 | [Find the Prefix Common Array of Two Arrays](#p2657) | Trung bình | Counting seen values in one pass |
| 2661 | [First Completely Painted Row or Column](#p2661) | Trung bình | Position lookup plus row/column counters |
| 2670 | [Find the Distinct Difference Array](#p2670) | Dễ | Prefix and suffix distinct counts with sets |
| 2672 | [Number of Adjacent Elements With the Same Color](#p2672) | Trung bình | Incremental counting: update only the two neighbouring pairs |
| 2678 | [Number of Senior Citizens](#p2678) | Dễ | Parse fixed-position digits |
| 2682 | [Find the Losers of the Circular Game](#p2682) | Dễ | Simulation with a visited array |
| 2711 | [Difference of Number of Distinct Values on Diagonals](#p2711) | Trung bình | Walk each diagonal twice with a set: prefix and suffix distinct counts |
| 2716 | [Minimize String Length](#p2716) | Dễ | Count distinct characters with a set |
| 2718 | [Sum of Matrix After Queries](#p2718) | Trung bình | Process queries backwards, counting untouched rows and columns |
| 2729 | [Check if The Number is Fascinating](#p2729) | Dễ | Concatenate n, 2n, 3n and check the digits 1-9 appear once |
| 2733 | [Neither Minimum nor Maximum](#p2733) | Dễ | Median of the first three elements |
| 2735 | [Collecting Chocolates](#p2735) | Trung bình | Enumerate the rotation count with running minimums |
| 2740 | [Find the Value of the Partition](#p2740) | Trung bình | Sort and take the smallest adjacent gap |
| 2744 | [Find Maximum Number of String Pairs](#p2744) | Dễ | Hash set of words seen, look up each reversal |
| 2748 | [Number of Beautiful Pairs](#p2748) | Dễ | Count leading digits seen so far, check gcd against the last digit |
| 2763 | [Sum of Imbalance Numbers of All Subarrays](#p2763) | Khó | Extend each start, count runs of consecutive values incrementally |
| 2765 | [Longest Alternating Subarray](#p2765) | Dễ | Linear scan over maximal +1/-1 runs |
| 2766 | [Relocate Marbles](#p2766) | Trung bình | Hash set of occupied positions |
| 2768 | [Number of Black Blocks](#p2768) | Trung bình | Hash map over the 2x2 blocks each black cell touches |
| 2778 | [Sum of Squares of Special Elements](#p2778) | Dễ | Enumerate the divisors of n |
| 2780 | [Minimum Index of a Valid Split](#p2780) | Trung bình | Majority vote and a prefix count sweep |
| 2784 | [Check if Array is Good](#p2784) | Dễ | Counting with the length fixing the maximum |
| 2788 | [Split Strings by Separator](#p2788) | Dễ | Split each string and drop empty pieces |
| 2798 | [Number of Employees Who Met the Target](#p2798) | Dễ | Single pass count |

---

## <a id="p0001"></a>1. Two Sum

**Độ khó:** Dễ · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/two-sum/) · [Lời giải 4 ngôn ngữ](../../easy/0001-two-sum/)

### Bài toán hỏi gì

Cho một mảng số nguyên và một giá trị đích, tìm **chỉ số** của hai phần tử có tổng bằng giá trị đích. Đề đảm bảo có đúng một cặp như vậy.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, hai vòng lặp lồng nhau, mất O(n²). Đúng nhưng chậm khi n lớn.
- **Đặt câu hỏi đúng:** khi đứng ở phần tử `x`, ta không cần "mọi cặp", ta chỉ cần biết: *giá trị `target - x` đã xuất hiện trước đó chưa, và ở đâu?*
- Câu hỏi "đã gặp giá trị này chưa?" là dấu hiệu kinh điển của **bảng băm**: tra cứu trung bình O(1).
- Vậy chỉ cần đi một lượt, vừa đi vừa ghi nhớ các giá trị đã gặp.

### Kiến thức cần có trước

- Mảng và chỉ số.
- Bảng băm (`dict` trong Python, `Map` trong JS/TS, `Dictionary` trong C#): thêm và tra cứu trung bình O(1).

### Ý tưởng và sơ đồ

Với `nums = [2, 7, 11, 15]`, `target = 9`:

```mermaid
flowchart LR
    S["Bắt đầu: seen = {}"] --> A["i = 0, x = 2<br/>cần 7: chưa có<br/>lưu 2 → 0"]
    A --> B["i = 1, x = 7<br/>cần 2: có ở chỉ số 0"]
    B --> R(["Trả về [0, 1]"])
```

Điểm mấu chốt: ta **tra cứu trước, lưu sau**. Nhờ vậy một phần tử không bao giờ ghép với chính nó, nhưng hai phần tử bằng nhau (ví dụ `[3, 3]`, đích 6) vẫn ghép được với nhau.

```mermaid
flowchart TD
    X["Lấy phần tử x tại chỉ số i"] --> Q{"target - x có trong seen?"}
    Q -- "Có, tại j" --> OK(["Trả về [j, i]"])
    Q -- "Không" --> SAVE["seen[x] = i"] --> NEXT["Sang phần tử tiếp theo"] --> X
```

### Các bước giải

1. Tạo bảng băm rỗng `seen` (giá trị → chỉ số).
2. Duyệt mảng; với phần tử `x` tại `i`, tra `target - x` trong `seen`.
3. Nếu có (tại `j`), trả về `[j, i]`.
4. Nếu không, lưu `seen[x] = i` rồi đi tiếp.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử được xét một lần.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Mẫu **"phần bù" (complement)**: thay vì tìm cặp, hãy hỏi "phần còn thiếu là gì và nó đã xuất hiện chưa".
- Đánh đổi bộ nhớ lấy thời gian: thêm O(n) bộ nhớ để giảm từ O(n²) xuống O(n).
- Nếu mảng **đã sắp xếp**, có thể dùng hai con trỏ với O(1) bộ nhớ (xem chương Hai con trỏ).

### Bài nâng cao gợi ý

- [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167): cùng bài nhưng mảng đã sắp xếp, giải bằng hai con trỏ.
- [15. 3Sum](02-hai-con-tro.md#p0015): tìm bộ ba có tổng bằng 0; cố định một phần tử rồi đưa về bài toán hai số.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): cùng mẫu "phần bù", nhưng áp dụng trên tổng tiền tố.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105) (Array, Hash Table)

---

## <a id="p0012"></a>12. Integer to Roman

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/integer-to-roman/) · [Lời giải 4 ngôn ngữ](../../medium/0012-integer-to-roman/)

### Bài toán hỏi gì

Đổi một số nguyên từ 1 đến 3999 sang chữ số La Mã, dùng đúng các dạng "trừ" chuẩn như `IV` (4), `IX` (9), `XL` (40), `CM` (900).

### Cách nghĩ

- **Ngây thơ:** xử lý từng chữ số thập phân (nghìn, trăm, chục, đơn vị) với một loạt `if` cho các trường hợp 1-3, 4, 5-8, 9. Làm được nhưng dài, dễ sai và lặp lại cùng một logic bốn lần.
- **Quan sát:** người La Mã viết số theo kiểu **tham lam**: luôn lấy ký hiệu lớn nhất còn "vừa" với phần còn lại. `2800` là `MM` (2000), rồi `D` (500), rồi `CCC`. Đó chính là cách trả tiền lẻ bằng ít tờ nhất.
- **Chỗ vướng** là các dạng trừ: 4 không phải `IIII` mà là `IV`. Câu hỏi mở khóa: *nếu coi `IV`, `IX`, `XL`, `XC`, `CD`, `CM` là những "ký hiệu" riêng thì sao?* Khi đó bảng có 13 ký hiệu, và thuật toán tham lam trên bảng này luôn cho đúng dạng chuẩn, không cần trường hợp đặc biệt nào.
- Vì sao tham lam đúng? Hệ La Mã được thiết kế sao cho mỗi giá trị trong bảng 13 phần tử có đúng một cách biểu diễn chuẩn, và trong từng hàng thập phân, chọn ký hiệu lớn nhất trước không bao giờ "chặn" lựa chọn tốt hơn (giống hệ tiền 1-2-5).

Đây là bài thuộc chương mảng và bảng băm vì toàn bộ "trí tuệ" nằm trong **bảng tra** giá trị → ký hiệu; code chỉ là một vòng lặp đi qua bảng.

### Kiến thức cần có trước

- Mảng song song hoặc danh sách cặp (giá trị, ký hiệu).
- Phép chia lấy nguyên và lấy dư (`divmod`).
- Quy tắc viết số La Mã cơ bản; bài ngược lại là [13. Roman to Integer](#p0013).

### Ý tưởng và sơ đồ

Bảng 13 ký hiệu, xếp từ lớn đến nhỏ:

`1000 M, 900 CM, 500 D, 400 CD, 100 C, 90 XC, 50 L, 40 XL, 10 X, 9 IX, 5 V, 4 IV, 1 I`

Vết chạy với `1994`:

```mermaid
flowchart LR
    A["1994"] -- "lấy M (1000)" --> B["994"]
    B -- "lấy CM (900)" --> C["94"]
    C -- "lấy XC (90)" --> D["4"]
    D -- "lấy IV (4)" --> E["0"]
    E --> R(["MCMXCIV"])
```

Vòng lặp tham lam trên bảng:

```mermaid
flowchart TD
    S["Bắt đầu ở ký hiệu lớn nhất"] --> Q{"num ≥ giá trị hiện tại?"}
    Q -- "Có" --> T["Ghi ký hiệu<br/>num = num - giá trị"] --> Q
    Q -- "Không" --> N{"Còn ký hiệu nhỏ hơn?"}
    N -- "Có" --> M["Sang ký hiệu kế tiếp"] --> Q
    N -- "Không" --> R(["Trả về chuỗi đã ghép"])
```

Lời giải trong repo gộp "lặp trong khi còn vừa" thành một phép `divmod`: số lần lặp lại ký hiệu là thương, phần còn lại là số dư.

### Các bước giải

1. Chuẩn bị hai mảng song song: 13 giá trị và 13 ký hiệu, xếp giảm dần.
2. Với từng cặp (giá trị, ký hiệu): `count = num // giá trị`, `num = num % giá trị`.
3. Ghép `ký hiệu × count` vào kết quả.
4. Trả về chuỗi đã ghép.

### Độ phức tạp

- **Thời gian:** O(1), bảng cố định 13 phần tử và kết quả dài tối đa 15 ký tự.
- **Bộ nhớ:** O(1), ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- **Biến ngoại lệ thành dữ liệu:** thay vì viết `if` cho các trường hợp đặc biệt, hãy thêm chúng vào bảng tra. Code ngắn hơn và khó sai hơn.
- **Tham lam trên hệ "tiền tệ chuẩn"**: lấy mệnh giá lớn nhất còn vừa. Chỉ đúng với một số hệ mệnh giá; với mệnh giá tùy ý (ví dụ 1, 3, 4 để đổi 6) phải dùng quy hoạch động.
- Thứ tự trong bảng quan trọng: `CM` phải đứng trước `D`, nếu không 900 sẽ thành `DCCCC`.

### Bài nâng cao gợi ý

- [13. Roman to Integer](#p0013): chiều ngược lại, đọc chuỗi La Mã ra số; luyện quy tắc "nhỏ đứng trước lớn thì trừ".
- [273. Integer to English Words](04-xu-ly-chuoi.md#p0273): cùng tinh thần bảng tra theo từng nhóm chữ số, nhưng nhiều trường hợp hơn.
- [322. Coin Change](10-quy-hoach-dong.md#p0322): khi tham lam theo mệnh giá không còn đúng, cần quy hoạch động.

### Bài liên quan (cùng tag)

- [13. Roman to Integer](#p0013) (Hash Table, Math, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Hash Table, Math, String)
- [423. Reconstruct Original Digits from English](#p0423) (Hash Table, Math, String)
- [770. Basic Calculator IV](04-xu-ly-chuoi.md#p0770) (Hash Table, Math, String)
- [1830. Minimum Number of Operations to Make String Sorted](05-toan-va-bit.md#p1830) (Hash Table, Math, String)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Hash Table, Math, String)

---

## <a id="p0013"></a>13. Roman to Integer

**Độ khó:** Dễ · **Tag:** Hash Table, Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/roman-to-integer/) · [Lời giải 4 ngôn ngữ](../../easy/0013-roman-to-integer/)

### Bài toán hỏi gì

Cho một chuỗi số La Mã hợp lệ (giá trị từ 1 đến 3999), tính ra số nguyên tương ứng.

### Cách nghĩ

- **Ngây thơ:** liệt kê sẵn các cặp đặc biệt (`IV`, `IX`, `XL`, `XC`, `CD`, `CM`), mỗi bước thử khớp hai ký tự trước rồi mới tới một ký tự. Làm được, nhưng phải nhớ sáu trường hợp và xử lý con trỏ nhảy 1 hay 2 bước.
- **Quan sát:** trong số La Mã chuẩn, các ký hiệu được viết **từ lớn đến nhỏ** và cộng lại. Chỗ duy nhất "lạ" là khi một ký hiệu nhỏ đứng ngay **trước** một ký hiệu lớn hơn: khi đó nó mang dấu trừ. `IV` = −1 + 5, `CM` = −100 + 1000.
- **Câu hỏi mở khóa:** *để biết dấu của một ký hiệu, ta cần nhìn bao xa?* Chỉ cần nhìn **một ký tự bên phải**. Không cần ghép cặp, không cần danh sách ngoại lệ: mỗi ký hiệu tự quyết định dấu của mình.
- Bảng băm 7 phần tử (ký hiệu → giá trị) lo phần tra cứu.

### Kiến thức cần có trước

- Bảng băm/từ điển để tra giá trị của từng ký hiệu.
- Duyệt chuỗi theo chỉ số và kiểm tra phần tử kế tiếp mà không vượt biên.

### Ý tưởng và sơ đồ

Mỗi ký hiệu chỉ hỏi một câu:

```mermaid
flowchart TD
    X["Ký hiệu s[i], giá trị v"] --> Q{"Có s[i+1] và<br/>v nhỏ hơn giá trị của s[i+1]?"}
    Q -- "Có" --> SUB["total = total - v"]
    Q -- "Không" --> ADD["total = total + v"]
    SUB --> NEXT["Sang i + 1"]
    ADD --> NEXT
```

Vết chạy với `MCMXCIV`:

```mermaid
flowchart LR
    M1["M<br/>+1000"] --> C1["C trước M<br/>-100"] --> M2["M<br/>+1000"] --> X1["X trước C<br/>-10"] --> C2["C<br/>+100"] --> I1["I trước V<br/>-1"] --> V1["V<br/>+5"] --> R(["1994"])
```

Một cách nghĩ tương đương: duyệt **từ phải sang trái**, giữ giá trị lớn nhất đã gặp; ký hiệu nào nhỏ hơn ký hiệu ngay bên phải thì trừ. Cả hai cách đều một lượt.

### Các bước giải

1. Tạo bảng `I=1, V=5, X=10, L=50, C=100, D=500, M=1000`.
2. `total = 0`. Duyệt `i` từ 0 tới cuối chuỗi.
3. Nếu `i + 1` còn trong chuỗi và giá trị `s[i]` nhỏ hơn giá trị `s[i+1]`, trừ giá trị `s[i]`; ngược lại cộng.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n) với n là độ dài chuỗi (tối đa 15).
- **Bộ nhớ:** O(1), bảng tra chỉ có 7 khóa.

### Sau bài này bạn nên biết

- **Quyết định cục bộ bằng hàng xóm:** nhiều bài phân tích chuỗi chỉ cần nhìn trước một ký tự (lookahead) thay vì liệt kê mọi tổ hợp.
- Luôn kiểm tra `i + 1 < n` trước khi đọc `s[i+1]`: lỗi tràn chỉ số ở ký tự cuối là lỗi hay gặp nhất của bài này.
- Bảng băm nhỏ, cố định vẫn là bảng băm: đổi ký tự thành giá trị là việc "tra cứu theo khóa" điển hình. Với 7 ký tự, một `switch` cũng được.

### Bài nâng cao gợi ý

- [12. Integer to Roman](#p0012): chiều ngược lại, dùng tham lam trên bảng 13 ký hiệu.
- [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008): phân tích chuỗi thành số với nhiều quy tắc hơn (dấu, khoảng trắng, tràn số).
- [273. Integer to English Words](04-xu-ly-chuoi.md#p0273): bài chuyển đổi số sang chữ, phức tạp hơn về trường hợp.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](#p0012) (Hash Table, Math, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Hash Table, Math, String)
- [423. Reconstruct Original Digits from English](#p0423) (Hash Table, Math, String)
- [770. Basic Calculator IV](04-xu-ly-chuoi.md#p0770) (Hash Table, Math, String)
- [1830. Minimum Number of Operations to Make String Sorted](05-toan-va-bit.md#p1830) (Hash Table, Math, String)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Hash Table, Math, String)

---

## <a id="p0014"></a>14. Longest Common Prefix

**Độ khó:** Dễ · **Tag:** Array, String, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-common-prefix/) · [Lời giải 4 ngôn ngữ](../../easy/0014-longest-common-prefix/)

### Bài toán hỏi gì

Cho một danh sách các từ, tìm chuỗi dài nhất mà **mọi** từ đều bắt đầu bằng nó; nếu không có thì trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** sinh mọi tiền tố của từ đầu tiên, với mỗi tiền tố kiểm tra tất cả các từ có bắt đầu bằng nó không. Mỗi lần kiểm tra lại so sánh từ đầu, tổng chi phí có thể tới O(n · L²).
- **Quan sát:** nếu tiền tố độ dài `i` đã chung, thì tiền tố độ dài `i + 1` chung khi và chỉ khi **cột thứ `i`** của mọi từ giống nhau. Không cần so lại từ đầu.
- **Hình dung:** xếp các từ chồng lên nhau như các dòng của một bảng, rồi đọc **theo cột** từ trái sang phải. Cột đầu tiên có ký tự khác nhau (hoặc có từ đã hết chữ) là chỗ tiền tố dừng. Gọi là **quét dọc**.
- Tiền tố chung không thể dài hơn bất kỳ từ nào, nên lấy từ đầu tiên làm "thước đo" là đủ.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số, cắt chuỗi con.
- Vòng lặp lồng nhau và thoát sớm (`return` ngay trong vòng lặp).

### Ý tưởng và sơ đồ

Với `["flower", "flow", "flight"]`, đọc theo cột:

```mermaid
flowchart LR
    C0["Cột 0<br/>f f f<br/>giống"] --> C1["Cột 1<br/>l l l<br/>giống"] --> C2["Cột 2<br/>o o i<br/>KHÁC"] --> R(["Trả về 'fl'"])
```

Quyết định ở mỗi ô:

```mermaid
flowchart TD
    S["Cột i của từ đầu: ký tự ch"] --> W["Xét từng từ còn lại"]
    W --> Q{"Từ đã hết chữ ở cột i<br/>hoặc ký tự khác ch?"}
    Q -- "Có" --> R(["Trả về first[0:i]"])
    Q -- "Không" --> MORE{"Còn từ khác?"}
    MORE -- "Có" --> W
    MORE -- "Không" --> NEXT["Sang cột i + 1"] --> S
```

Nếu đi hết từ đầu tiên mà không gặp khác biệt, cả từ đầu tiên là đáp án.

### Các bước giải

1. Lấy `first = strs[0]`.
2. Với mỗi cột `i` và ký tự `ch = first[i]`:
   - với mọi từ khác `w`: nếu `i == len(w)` hoặc `w[i] != ch`, trả về `first[:i]`.
3. Hết vòng lặp: trả về `first`.

### Độ phức tạp

- **Thời gian:** O(S), S là tổng số ký tự; thực tế chỉ đọc khoảng n × (độ dài tiền tố + 1) ký tự vì dừng ngay ở cột khác biệt.
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- **Đổi chiều duyệt** (theo cột thay vì theo từ) thường biến một bài lồng nhau rườm rà thành một lượt quét đơn giản.
- **Thoát sớm** ngay khi biết kết quả: không đọc ký tự nào sau đáp án.
- Hai lỗi hay gặp: quên kiểm tra từ ngắn hơn (đọc tràn chỉ số), và quên trường hợp danh sách có chuỗi rỗng.
- Các cách khác: sắp xếp rồi chỉ so từ nhỏ nhất với từ lớn nhất; chia để trị; hoặc dựng **trie**. Trie đáng giá khi phải trả lời nhiều truy vấn tiền tố, còn ở đây là quá tay.

### Bài nâng cao gợi ý

- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208): cấu trúc dữ liệu chuyên cho các câu hỏi về tiền tố.
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028): tìm một chuỗi trong chuỗi khác, cũng so sánh từng ký tự nhưng ở mọi vị trí bắt đầu.
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720): kết hợp trie với tìm từ dài nhất dựng được từng chữ một.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String, Trie)
- [212. Word Search II](16-cay-tien-to-trie.md#p0212) (Array, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, String, Trie)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, String, Trie)
- [648. Replace Words](16-cay-tien-to-trie.md#p0648) (Array, String, Trie)

---

## <a id="p0036"></a>36. Valid Sudoku

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-sudoku/) · [Lời giải 4 ngôn ngữ](../../medium/0036-valid-sudoku/)

### Bài toán hỏi gì

Cho một bảng Sudoku 9×9 đã điền một phần (ô trống là `.`), kiểm tra các chữ số **đã điền** có vi phạm luật không: mỗi hàng, mỗi cột và mỗi ô vuông 3×3 không được có chữ số lặp lại. Không cần biết bảng có giải được hay không.

### Cách nghĩ

- **Ngây thơ:** kiểm tra từng hàng, rồi từng cột, rồi từng ô 3×3, mỗi lần đi lại toàn bộ nhóm. Vẫn chỉ O(81) cho bảng cố định, nhưng code ba lần gần giống nhau và phần duyệt ô 3×3 dễ sai chỉ số.
- **Đặt lại bài toán:** đây chỉ là bài **"có phần tử trùng không?"** chạy trên 27 nhóm (9 hàng, 9 cột, 9 ô vuông). Câu hỏi "đã gặp chưa?" là dấu hiệu của tập hợp băm.
- **Câu hỏi mở khóa:** *mỗi ô thuộc về những nhóm nào?* Mỗi ô `(r, c)` thuộc đúng ba nhóm: hàng `r`, cột `c` và ô vuông `b`. Nếu tính được `b` từ `(r, c)`, ta chỉ cần **một lượt** qua 81 ô, mỗi ô kiểm tra và cập nhật ba tập.
- Công thức đánh số ô vuông: `b = (r // 3) * 3 + c // 3`. `r // 3` cho biết "dải ngang" (0..2), `c // 3` cho biết "dải dọc" (0..2), ghép lại thành số 0..8.
- Vì chữ số chỉ từ 1 đến 9, mỗi tập có thể là một số nguyên 10 bit: bit `d` bật nghĩa là đã gặp chữ số `d`. Đây vẫn là "tập hợp", chỉ gọn và nhanh hơn.

### Kiến thức cần có trước

- Tập hợp băm và câu hỏi "đã gặp chưa?" (như [1. Two Sum](#p0001)).
- Chia lấy nguyên để gom chỉ số thành khối.
- Thao tác bit cơ bản: `1 << d`, `&` để kiểm tra, `|=` để bật bit.

### Ý tưởng và sơ đồ

Cách đánh số 9 ô vuông từ tọa độ ô:

```mermaid
flowchart LR
    RC["Ô (r, c) = (4, 7)"] --> BR["r // 3 = 1<br/>(dải ngang giữa)"]
    RC --> BC["c // 3 = 2<br/>(dải dọc phải)"]
    BR --> B["b = 1 × 3 + 2 = 5"]
    BC --> B
```

Xử lý một ô có chữ số:

```mermaid
flowchart TD
    C["Ô (r, c) có chữ số d"] --> K["bit = 1 << d<br/>b = (r // 3) * 3 + c // 3"]
    K --> Q{"bit đã có trong rows[r],<br/>cols[c] hoặc boxes[b]?"}
    Q -- "Có" --> F(["Trả về false"])
    Q -- "Không" --> SET["Bật bit trong cả ba"] --> N["Sang ô tiếp theo"]
```

Nếu đi hết 81 ô mà không phát hiện trùng, bảng hợp lệ.

### Các bước giải

1. Tạo ba mảng `rows`, `cols`, `boxes`, mỗi mảng 9 số nguyên bằng 0.
2. Duyệt mọi ô `(r, c)`; bỏ qua ô `.`.
3. Với chữ số `d`: tính `bit = 1 << d` và `b`.
4. Nếu `bit` đã bật ở một trong ba nơi, trả về `false`; ngược lại bật nó ở cả ba.
5. Kết thúc vòng lặp: trả về `true`.

### Độ phức tạp

- **Thời gian:** O(81) = O(1) với bảng cố định; tổng quát O(n²) cho bảng n×n.
- **Bộ nhớ:** O(1), 27 số nguyên nhỏ.

### Sau bài này bạn nên biết

- **Một phần tử, nhiều nhóm:** khi mỗi phần tử thuộc vài nhóm, hãy tính "mã nhóm" trực tiếp từ tọa độ và kiểm tra mọi nhóm trong cùng một lượt.
- **Bitmask thay cho set** khi miền giá trị nhỏ (≤ 64): nhanh, gọn, dễ sao chép.
- Bài này chỉ kiểm tra **tính hợp lệ hiện tại**, không phải tính giải được; đừng làm thừa.

### Bài nâng cao gợi ý

- [37. Sudoku Solver](09-quay-lui.md#p0037): giải Sudoku bằng quay lui, dùng đúng ba bitmask này để biết chữ số nào còn đặt được.
- [51. N-Queens](09-quay-lui.md#p0051): N quân hậu, cũng đánh dấu hàng, cột và hai đường chéo bằng mã nhóm tính từ tọa độ.
- [73. Set Matrix Zeroes](#p0073): một bài ma trận khác dùng "dấu hiệu theo hàng và cột", lần này phải tiết kiệm bộ nhớ.

### Bài liên quan (cùng tag)

- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table, Matrix)
- [840. Magic Squares In Grid](#p0840) (Array, Hash Table, Matrix)
- [959. Regions Cut By Slashes](14-do-thi-bfs-dfs.md#p0959) (Array, Hash Table, Matrix)
- [1072. Flip Columns For Maximum Number of Equal Rows](#p1072) (Array, Hash Table, Matrix)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Hash Table, Matrix)

---

## <a id="p0041"></a>41. First Missing Positive

**Độ khó:** Khó · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/first-missing-positive/) · [Lời giải 4 ngôn ngữ](../../hard/0041-first-missing-positive/)

### Bài toán hỏi gì

Cho một mảng số nguyên chưa sắp xếp, tìm số nguyên dương nhỏ nhất **không** có mặt trong mảng. Yêu cầu chạy O(n) thời gian và chỉ dùng O(1) bộ nhớ phụ.

### Cách nghĩ

- **Ngây thơ 1:** sắp xếp rồi duyệt tìm chỗ hổng: O(n log n), vi phạm yêu cầu thời gian.
- **Ngây thơ 2:** bỏ mọi số vào một tập băm, rồi thử 1, 2, 3, ... cho tới khi gặp số không có: O(n) thời gian nhưng O(n) bộ nhớ.
- Lời giải 2 gần đúng rồi; vấn đề chỉ là **bộ nhớ của tập băm**. Câu hỏi mở khóa: *đáp án có thể lớn đến đâu?*
- Với n phần tử, mảng chứa nhiều nhất n số dương khác nhau. Trường hợp "tốt nhất" là mảng chứa đúng `1..n`, khi đó đáp án là `n + 1`. Vậy **đáp án luôn nằm trong `1..n+1`**, và chỉ những giá trị trong `1..n` là đáng quan tâm. Số âm, số 0, số lớn hơn n đều vô dụng.
- n giá trị đáng quan tâm, n ô trong mảng: **dùng chính mảng làm bảng băm**. Giá trị `v` có "nhà" ở chỉ số `v - 1`. Đổi chỗ từng giá trị về nhà của nó; sau đó ô đầu tiên không chứa đúng "chủ nhà" cho ta đáp án.
- Vì sao vẫn O(n) dù có vòng `while` bên trong vòng `for`? Mỗi lần đổi chỗ đưa **một giá trị về đúng nhà vĩnh viễn**, nên tổng số lần đổi chỗ không vượt quá n.

### Kiến thức cần có trước

- Bảng băm như một ánh xạ giá trị → vị trí ([1. Two Sum](#p0001)).
- Hoán đổi phần tử trong mảng.
- Phân tích khấu hao (amortized): đếm tổng số thao tác trên toàn bộ thuật toán thay vì trên từng vòng lặp.

### Ý tưởng và sơ đồ

Vì sao chỉ cần xét `1..n`:

```mermaid
flowchart TD
    A["Mảng có n phần tử"] --> B["Chứa tối đa n số dương khác nhau"]
    B --> C{"Mảng chứa đủ 1..n?"}
    C -- "Có" --> D(["Đáp án = n + 1"])
    C -- "Không" --> E(["Đáp án là số đầu tiên bị thiếu trong 1..n"])
    B --> F["Số ≤ 0 hoặc lớn hơn n:<br/>không ảnh hưởng đáp án"]
```

Đặt từng giá trị về nhà với `nums = [3, 4, -1, 1]` (n = 4):

```mermaid
flowchart TD
    S0["[3, 4, -1, 1]"] -- "i=0: 3 về chỉ số 2" --> S1["[-1, 4, 3, 1]"]
    S1 -- "i=0: -1 ngoài miền, dừng<br/>i=1: 4 về chỉ số 3" --> S2["[-1, 1, 3, 4]"]
    S2 -- "i=1: 1 về chỉ số 0" --> S3["[1, -1, 3, 4]"]
    S3 -- "i=1: -1 dừng; i=2, i=3 đã đúng nhà" --> S4["Quét lại: chỉ số 1 chứa -1, không phải 2"]
    S4 --> R(["Đáp án = 2"])
```

Điều kiện dừng của vòng `while` có hai vế: giá trị nằm ngoài `1..n`, **hoặc** nhà của nó đã có đúng giá trị đó. Vế thứ hai chặn vòng lặp vô hạn khi có số trùng, ví dụ `[1, 1]`.

### Các bước giải

1. `n = len(nums)`.
2. Với mỗi `i`: trong khi `1 ≤ nums[i] ≤ n` và `nums[nums[i] - 1] != nums[i]`:
   - `j = nums[i] - 1` (đọc ra biến **trước** khi đổi chỗ), đổi `nums[i]` với `nums[j]`.
3. Duyệt lại: chỉ số `i` đầu tiên có `nums[i] != i + 1` cho đáp án `i + 1`.
4. Nếu mọi ô đều đúng, trả về `n + 1`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi lần đổi chỗ chốt một giá trị vào đúng nhà, nên tổng cộng tối đa n lần đổi; cộng thêm hai lượt duyệt.
- **Bộ nhớ:** O(1) phụ; mảng đầu vào bị sắp xếp lại tại chỗ.

### Sau bài này bạn nên biết

- **Giới hạn miền đáp án trước:** câu hỏi "đáp án lớn nhất có thể là bao nhiêu?" thường làm bài toán nhỏ lại đáng kể.
- **Mảng làm bảng băm** khi giá trị nằm trong `1..n`: có hai biến thể, đổi chỗ về nhà (cyclic sort, như ở đây) hoặc đánh dấu bằng dấu âm.
- Bẫy kinh điển: trong nhiều ngôn ngữ, viết `nums[i], nums[nums[i]-1] = ...` sẽ đọc lại `nums[i]` sau khi nó đã đổi. Lưu `j` ra biến trước.
- Bẫy thứ hai: quên điều kiện "nhà đã có cùng giá trị" và bị lặp vô hạn với số trùng.

### Bài nâng cao gợi ý

- [268. Missing Number](#p0268): dạng dễ hơn, mảng chứa `0..n` thiếu đúng một số; có thể dùng tổng hoặc XOR.
- [448. Find All Numbers Disappeared in an Array](#p0448): cùng ý "mảng làm bảng băm", tìm mọi số bị thiếu.
- [442. Find All Duplicates in an Array](#p0442): đánh dấu tại chỗ để tìm các số xuất hiện hai lần.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): không được sửa mảng; nhìn mảng như danh sách liên kết và tìm chu trình.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105) (Array, Hash Table)

---

## <a id="p0049"></a>49. Group Anagrams

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/group-anagrams/) · [Lời giải 4 ngôn ngữ](../../medium/0049-group-anagrams/)

### Bài toán hỏi gì

Cho một danh sách từ viết thường, chia chúng thành các nhóm sao cho các từ trong cùng nhóm là hoán vị chữ cái của nhau (anagram). Thứ tự các nhóm và thứ tự từ trong nhóm tùy ý.

### Cách nghĩ

- **Ngây thơ:** so từng cặp từ xem có là anagram không (đếm chữ cái hoặc sắp xếp rồi so), rồi gom nhóm như "union". Có n² cặp, mỗi cặp tốn O(k): O(n² · k), chậm với hàng nghìn từ.
- **Câu hỏi mở khóa:** *thay vì hỏi "hai từ này có cùng nhóm không?", có thể tính ngay "từ này thuộc nhóm nào" không?* Nếu mỗi từ có một **khóa chuẩn** giống hệt nhau cho mọi anagram của nó và khác nhau giữa các nhóm, thì gom nhóm chỉ còn là đưa từ vào bảng băm theo khóa.
- Hai từ là anagram khi và chỉ khi chúng có **cùng tập chữ cái với cùng số lần**. Có hai khóa tự nhiên thể hiện đúng điều đó:
  - Chuỗi chữ cái đã sắp xếp: `eat`, `tea`, `ate` đều thành `aet`. Đơn giản, O(k log k) mỗi từ.
  - Bộ đếm 26 chữ cái: `(1,0,0,0,1,...,1,...)`. O(k) mỗi từ, đáng dùng khi từ dài.
- Lời giải trong repo dùng khóa sắp xếp vì ngắn gọn và đủ nhanh.

### Kiến thức cần có trước

- Bảng băm với giá trị là danh sách (`defaultdict(list)`, `Map<string, string[]>`, `Dictionary<string, List<string>>`).
- Sắp xếp ký tự của một chuỗi.
- Ý niệm "đếm tần suất" của chương này.

### Ý tưởng và sơ đồ

Mỗi từ đi qua "máy tạo khóa" rồi rơi vào đúng ngăn:

```mermaid
flowchart LR
    W1["eat"] --> K1["aet"]
    W2["tea"] --> K1
    W3["tan"] --> K2["ant"]
    W4["ate"] --> K1
    W5["nat"] --> K2
    W6["bat"] --> K3["abt"]
    K1 --> G1(["[eat, tea, ate]"])
    K2 --> G2(["[tan, nat]"])
    K3 --> G3(["[bat]"])
```

So sánh hai cách tạo khóa:

```mermaid
flowchart TD
    Q{"Từ dài hay ngắn?"} -- "Ngắn (vài chục ký tự)" --> S["Khóa = chữ cái đã sắp xếp<br/>O(k log k), code ngắn"]
    Q -- "Dài, hoặc bảng chữ cái nhỏ cố định" --> C["Khóa = bộ đếm 26 chữ<br/>O(k), khóa dài cố định"]
```

Từ rỗng không cần xử lý riêng: mọi chuỗi rỗng có khóa `""` và rơi vào cùng một nhóm.

### Các bước giải

1. Tạo bảng băm `groups` từ khóa → danh sách từ.
2. Với mỗi từ: tính khóa bằng cách sắp xếp chữ cái, thêm từ vào `groups[khóa]`.
3. Trả về danh sách các giá trị của `groups`.

### Độ phức tạp

- **Thời gian:** O(n · k log k) với n từ, mỗi từ dài tối đa k; dùng khóa đếm thì O(n · k).
- **Bộ nhớ:** O(n · k) cho các khóa và các nhóm.

### Sau bài này bạn nên biết

- **Chuẩn hóa khóa** (canonical form): biến mọi đối tượng "tương đương" về cùng một đại diện, rồi để bảng băm làm phần còn lại. Mẫu này xuất hiện ở rất nhiều bài gom nhóm.
- Khóa phải **băm được**: trong Python, list không làm khóa được, phải đổi sang `tuple` hoặc chuỗi; trong JS, mảng làm khóa của `Map` so theo tham chiếu, nên phải nối thành chuỗi.
- Khi nối bộ đếm thành chuỗi, cần dấu phân cách (`1#0#2...`) để `1,12` và `11,2` không trùng khóa.

### Bài nâng cao gợi ý

- [242. Valid Anagram](#p0242): bài nền, kiểm tra hai từ có là anagram không bằng đếm tần suất.
- [438. Find All Anagrams in a String](03-cua-so-truot.md#p0438): tìm mọi vị trí anagram bằng cửa sổ trượt và bộ đếm 26 chữ.

### Bài liên quan (cùng tag)

- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, String)
- [692. Top K Frequent Words](#p0692) (Array, Hash Table, Sorting, String)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, Sorting, String)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Hash Table, Sorting, String)
- [792. Number of Matching Subsequences](#p0792) (Array, Hash Table, Sorting, String)
- [833. Find And Replace in String](04-xu-ly-chuoi.md#p0833) (Array, Hash Table, Sorting, String)

---

## <a id="p0066"></a>66. Plus One

**Độ khó:** Dễ · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/plus-one/) · [Lời giải 4 ngôn ngữ](../../easy/0066-plus-one/)

### Bài toán hỏi gì

Một số nguyên không âm được cho dưới dạng mảng các chữ số thập phân, chữ số hàng cao nhất đứng đầu. Cộng thêm 1 vào số đó và trả về mảng chữ số của kết quả.

### Cách nghĩ

- **Ngây thơ:** ghép mảng thành một số nguyên, cộng 1, rồi tách lại thành chữ số. Hỏng ngay khi mảng dài (tới 100 chữ số): vượt xa giới hạn số nguyên 64 bit trong C#, JS, TS.
- **Quan sát:** cộng 1 chính là **phép cộng có nhớ** ở cột cuối cùng, giống hệt cách làm trên giấy. Câu hỏi đáng đặt: *khi nào phép nhớ dừng lại?*
- Chữ số nhỏ hơn 9: cộng 1 xong là hết, không nhớ, **trả về ngay**. Chữ số 9: thành 0 và nhớ 1 sang trái.
- Trường hợp duy nhất làm mảng dài ra là khi phép nhớ chạy qua hết mảng, tức là **mọi chữ số đều là 9**. Khi đó kết quả luôn là `1` theo sau toàn số 0.

### Kiến thức cần có trước

- Phép cộng có nhớ theo cột.
- Duyệt mảng từ cuối về đầu.
- Giới hạn của kiểu số nguyên trong từng ngôn ngữ (vì sao không đổi sang số được).

### Ý tưởng và sơ đồ

Quyết định ở mỗi chữ số, đi từ phải sang trái:

```mermaid
flowchart TD
    S["i = chữ số cuối"] --> Q{"digits[i] nhỏ hơn 9?"}
    Q -- "Có" --> INC["digits[i] += 1"] --> R1(["Trả về digits"])
    Q -- "Không, là 9" --> Z["digits[i] = 0, nhớ 1"] --> L{"Còn chữ số bên trái?"}
    L -- "Có" --> M["i = i - 1"] --> Q
    L -- "Không" --> R2(["Trả về [1] + digits"])
```

Hai vết chạy:

```mermaid
flowchart LR
    A1["1 9 9"] -- "9 thành 0, nhớ" --> A2["1 9 0"] -- "9 thành 0, nhớ" --> A3["1 0 0"] -- "1 thành 2, dừng" --> A4(["2 0 0"])
    B1["9 9"] -- "nhớ" --> B2["9 0"] -- "nhớ" --> B3["0 0"] -- "hết mảng" --> B4(["1 0 0"])
```

Trong đa số trường hợp, vòng lặp dừng ngay ở chữ số cuối, nên thực tế rất nhanh.

### Các bước giải

1. Duyệt `i` từ chỉ số cuối về 0.
2. Nếu `digits[i] < 9`: tăng nó lên 1 và trả về `digits`.
3. Nếu không: gán `digits[i] = 0` và đi tiếp sang trái.
4. Ra khỏi vòng lặp nghĩa là mọi chữ số là 9: trả về `[1]` nối với `digits` (toàn 0).

### Độ phức tạp

- **Thời gian:** O(n) trong trường hợp xấu nhất (toàn 9), thường là O(1).
- **Bộ nhớ:** O(1) phụ, trừ mảng mới khi toàn chữ số 9.

### Sau bài này bạn nên biết

- **Số lớn là mảng chữ số:** khi số vượt giới hạn kiểu dữ liệu, mô phỏng phép tính theo cột như trên giấy.
- **Thoát sớm khi hết nhớ:** biến nhớ không cần là biến riêng nếu bạn `return` ngay khi phép nhớ dừng.
- Trường hợp biên cần thử: `[0]`, `[9]`, `[9, 9, 9]`, `[1, 2, 9]`.
- Mẫu "cộng có nhớ từ hàng thấp" dùng lại y nguyên cho cộng hai số dạng chuỗi, nhị phân, hay danh sách liên kết.

### Bài nâng cao gợi ý

- [67. Add Binary](04-xu-ly-chuoi.md#p0067): cộng hai số nhị phân dạng chuỗi, nhớ theo cơ số 2.
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002): cộng hai số lưu trong danh sách liên kết, chữ số thấp đứng đầu.
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043): nhân hai số dạng chuỗi, mở rộng phép nhớ cho phép nhân.
- [415. Add Strings](04-xu-ly-chuoi.md#p0415): cộng hai số thập phân dạng chuỗi tổng quát.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Math)
- [268. Missing Number](#p0268) (Array, Math)

---

## <a id="p0073"></a>73. Set Matrix Zeroes

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/set-matrix-zeroes/) · [Lời giải 4 ngôn ngữ](../../medium/0073-set-matrix-zeroes/)

### Bài toán hỏi gì

Trong một ma trận m×n, ở đâu có số 0 thì cả hàng và cả cột của ô đó phải thành 0. Sửa trực tiếp trên ma trận; câu hỏi mở rộng yêu cầu chỉ dùng O(1) bộ nhớ phụ.

### Cách nghĩ

- **Sai lầm đầu tiên:** vừa duyệt vừa xóa hàng và cột. Các số 0 mới tạo ra trông y như số 0 ban đầu, nên chúng lại lan tiếp, và cuối cùng cả ma trận có thể thành 0.
- **Bài học:** phải tách thành hai pha: **ghi lại** hàng/cột nào cần xóa, rồi mới **xóa**.
- **Cách đơn giản:** sao chép cả ma trận (O(m·n) bộ nhớ), hoặc tốt hơn, dùng hai tập (hai mảng boolean) đánh dấu hàng và cột: O(m + n) bộ nhớ.
- **Câu hỏi mở khóa cho O(1):** *có chỗ nào trong ma trận mà ta được phép ghi đè vì đằng nào nó cũng sẽ thành 0?* Có: nếu ô `(i, j)` bằng 0 thì `matrix[i][0]` và `matrix[0][j]` chắc chắn sẽ bị xóa. Vậy **hàng 0 có thể làm mảng đánh dấu cột, cột 0 làm mảng đánh dấu hàng**, ghi đè không mất thông tin gì.
- **Cái giá phải trả:** hàng 0 và cột 0 vừa là dữ liệu vừa là dấu hiệu. Vì vậy phải nhớ riêng trong hai biến boolean xem bản thân chúng có số 0 ban đầu không, và xóa chúng **sau cùng**.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng, cột.
- Ý tưởng "đánh dấu rồi xử lý" (hai pha).
- Mẫu "dùng chính mảng làm bộ nhớ" của chương này (như [41. First Missing Positive](#p0041)).

### Ý tưởng và sơ đồ

Ba pha trên một ví dụ 3×3 có số 0 ở giữa:

```mermaid
flowchart LR
    A["Ban đầu<br/>1 1 1<br/>1 0 1<br/>1 1 1"] -- "Đánh dấu vào<br/>hàng 0 và cột 0" --> B["Sau đánh dấu<br/>1 0 1<br/>0 0 1<br/>1 1 1"]
    B -- "Áp dấu cho<br/>các ô bên trong" --> C["Kết quả<br/>1 0 1<br/>0 0 0<br/>1 0 1"]
```

Thứ tự các pha và vì sao phải đúng thứ tự này:

```mermaid
flowchart TD
    P1["1. Ghi firstRowZero, firstColZero<br/>(hàng 0 / cột 0 có số 0 gốc?)"] --> P2["2. Ô trong (i, j) bằng 0<br/>thì matrix[i][0] = 0, matrix[0][j] = 0"]
    P2 --> P3["3. Ô trong (i, j): nếu matrix[i][0] = 0<br/>hoặc matrix[0][j] = 0 thì gán 0"]
    P3 --> P4["4. Xóa hàng 0 nếu firstRowZero,<br/>xóa cột 0 nếu firstColZero"]
    P4 --> W(["Xong"])
    P1 -. "Nếu bỏ bước 1" .-> X["Không phân biệt được số 0 gốc<br/>với dấu hiệu"]
    P4 -. "Nếu làm bước 4 trước bước 3" .-> Y["Xóa mất dấu hiệu<br/>hoặc tạo dấu hiệu giả"]
```

### Các bước giải

1. `firstRowZero` = hàng 0 có số 0; `firstColZero` = cột 0 có số 0.
2. Với mọi ô `(i, j)` có `i, j ≥ 1` và bằng 0: gán `matrix[i][0] = 0`, `matrix[0][j] = 0`.
3. Với mọi ô `(i, j)` có `i, j ≥ 1`: nếu `matrix[i][0] == 0` hoặc `matrix[0][j] == 0` thì gán 0.
4. Nếu `firstRowZero`, xóa hàng 0; nếu `firstColZero`, xóa cột 0.

### Độ phức tạp

- **Thời gian:** O(m · n), vài lượt duyệt toàn ma trận.
- **Bộ nhớ:** O(1) phụ, chỉ hai biến boolean.

### Sau bài này bạn nên biết

- **Không sửa dữ liệu khi còn đang đọc nó** nếu thay đổi ảnh hưởng tới các quyết định sau: tách pha đánh dấu và pha áp dụng.
- **Mượn chỗ trong dữ liệu đầu vào** để lưu dấu hiệu, miễn chỗ đó "đằng nào cũng bị ghi đè" hoặc có thể khôi phục.
- Khi mượn chỗ, luôn hỏi: *chỗ mượn có còn là dữ liệu cần đọc không?* Nếu có, lưu riêng trạng thái gốc của nó.

### Bài nâng cao gợi ý

- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289): cập nhật ma trận tại chỗ, mã hóa cả trạng thái cũ và mới trong cùng một ô.
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048): xoay ma trận tại chỗ, một bài khác về thao tác ma trận không dùng bộ nhớ phụ.
- [36. Valid Sudoku](#p0036): dấu hiệu theo hàng, cột và khối, nhưng được phép dùng bộ nhớ riêng.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [840. Magic Squares In Grid](#p0840) (Array, Hash Table, Matrix)
- [959. Regions Cut By Slashes](14-do-thi-bfs-dfs.md#p0959) (Array, Hash Table, Matrix)
- [1072. Flip Columns For Maximum Number of Equal Rows](#p1072) (Array, Hash Table, Matrix)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Hash Table, Matrix)

---

## <a id="p0128"></a>128. Longest Consecutive Sequence

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Union-Find · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-consecutive-sequence/) · [Lời giải 4 ngôn ngữ](../../medium/0128-longest-consecutive-sequence/)

### Bài toán hỏi gì

Cho một mảng số nguyên chưa sắp xếp, tìm độ dài dãy dài nhất gồm các giá trị liên tiếp nhau (như 4, 5, 6, 7), các phần tử có thể nằm ở bất kỳ vị trí nào trong mảng. Lời giải mong đợi chạy trong thời gian tuyến tính.

### Cách nghĩ

- **Ngây thơ:** sắp xếp rồi đếm các đoạn liên tiếp, bỏ qua phần tử trùng. O(n log n): dễ, đúng, nhưng chưa đạt yêu cầu tuyến tính.
- **Bỏ sắp xếp:** cho tất cả vào **tập băm** để hỏi "giá trị `v` có mặt không?" trong O(1). Từ mỗi số `x`, đi lên `x+1, x+2, ...` để đo dãy.
- Nhưng nếu đi lên từ **mọi** số thì với mảng `1..n`, ta đi n + (n-1) + ... bước: O(n²).
- **Câu hỏi then chốt:** dãy nào cần đo, và đo từ đâu? Mỗi dãy liên tiếp có **đúng một điểm bắt đầu**: số `x` mà `x - 1` **không** có trong tập. Chỉ đo từ những điểm đó.
- Khi đó mỗi số chỉ được bước qua bởi đúng một lần đi lên (của dãy chứa nó), nên tổng công việc là O(n). Đây là phép **phân tích khấu hao** (amortized): vòng `while` bên trong trông như lồng nhau, nhưng tổng số bước của nó qua cả chương trình bị chặn bởi n.

### Kiến thức cần có trước

- Tập băm và tra cứu O(1) trung bình ([1. Two Sum](#p0001), [217. Contains Duplicate](#p0217)).
- Ý tưởng phân tích khấu hao: đếm tổng công việc thay vì nhân số vòng lặp.

### Ý tưởng và sơ đồ

Với `[100, 4, 200, 1, 3, 2]`, chỉ ba số là điểm bắt đầu:

```mermaid
flowchart LR
    subgraph R1["Dãy bắt đầu từ 1"]
        A1["1"] --> A2["2"] --> A3["3"] --> A4["4"]
    end
    subgraph R2["Dãy bắt đầu từ 100"]
        B1["100"]
    end
    subgraph R3["Dãy bắt đầu từ 200"]
        C1["200"]
    end
```

Các số 2, 3, 4 có số liền trước trong tập nên bị bỏ qua ở vòng ngoài; chúng chỉ được thăm khi đi lên từ 1. Đáp án là 4.

Quyết định cho mỗi số `x`:

```mermaid
flowchart TD
    X["Lấy x trong tập"] --> Q{"x - 1 có trong tập?"}
    Q -- "Có" --> SKIP["Bỏ qua: x không phải điểm bắt đầu"]
    Q -- "Không" --> W["end = x<br/>tăng end khi end + 1 có trong tập"]
    W --> U["best = max(best, end - x + 1)"]
```

### Các bước giải

1. Tạo tập `values` từ mảng (tự loại trùng).
2. Với mỗi `x` trong tập: nếu `x - 1` có trong tập thì bỏ qua.
3. Ngược lại, tăng `end` từ `x` khi `end + 1` còn trong tập; cập nhật `best = max(best, end - x + 1)`.
4. Trả về `best` (0 với mảng rỗng).

### Độ phức tạp

- **Thời gian:** O(n) trung bình: vòng ngoài n lần, tổng các bước đi lên cũng tối đa n.
- **Bộ nhớ:** O(n) cho tập băm.

### Sau bài này bạn nên biết

- Mẹo **"chỉ bắt đầu từ đầu dãy"**: tránh đếm lặp bằng cách chọn một đại diện duy nhất cho mỗi nhóm.
- Vòng lặp lồng nhau chưa chắc là O(n²); hãy đếm tổng số bước của vòng trong.
- Duyệt trên **tập**, không trên mảng gốc, để phần tử trùng không gây thêm việc.
- Tràn số: với C#, `x + 1` tại `int.MaxValue` bị quay về số âm; lời giải dùng `long`.
- Cách khác: Union-Find gộp `x` với `x + 1`, cũng gần tuyến tính nhưng phức tạp hơn.

### Bài nâng cao gợi ý

- [41. First Missing Positive](#p0041): tìm số nguyên dương nhỏ nhất bị thiếu, O(n) thời gian và O(1) bộ nhớ.
- [547. Number of Provinces](14-do-thi-bfs-dfs.md#p0547): luyện Union-Find, cách thứ hai để gom các giá trị liên tiếp.
- [674. Longest Continuous Increasing Subsequence](12-ma-tran-khoang-mo-phong.md#p0674): dãy tăng liên tiếp theo vị trí trong mảng, phân biệt với bài này.

### Bài liên quan (cùng tag)

- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Hash Table, Union-Find)
- [839. Similar String Groups](14-do-thi-bfs-dfs.md#p0839) (Array, Hash Table, Union-Find)
- [924. Minimize Malware Spread](14-do-thi-bfs-dfs.md#p0924) (Array, Hash Table, Union-Find)
- [928. Minimize Malware Spread II](14-do-thi-bfs-dfs.md#p0928) (Array, Hash Table, Union-Find)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Array, Hash Table, Union-Find)
- [959. Regions Cut By Slashes](14-do-thi-bfs-dfs.md#p0959) (Array, Hash Table, Union-Find)

---

## <a id="p0169"></a>169. Majority Element

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Divide and Conquer, Sorting, Counting, Boyer–Moore Majority Vote Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/majority-element/) · [Lời giải 4 ngôn ngữ](../../easy/0169-majority-element/)

### Bài toán hỏi gì

Một mảng chắc chắn có một giá trị chiếm **hơn một nửa** số phần tử. Hãy tìm giá trị đó.

### Cách nghĩ

- **Cách 1, đếm bằng bảng băm:** đếm số lần xuất hiện của từng giá trị, trả về giá trị có số đếm lớn hơn n/2. O(n) thời gian nhưng O(n) bộ nhớ.
- **Cách 2, sắp xếp:** sau khi sắp xếp, phần tử ở giữa chắc chắn là đa số (vì nó chiếm hơn nửa mảng, nên đoạn của nó phải đi qua vị trí giữa). O(n log n).
- **Câu hỏi mở khóa:** có cách nào O(1) bộ nhớ không? Hãy nghĩ theo kiểu **"bầu cử loại trừ"**: mỗi lần ghép một phiếu của giá trị A với một phiếu của giá trị khác B rồi bỏ cả hai đi. Mỗi lần bỏ như vậy, phe đa số mất nhiều nhất một phiếu, còn các phe khác mất ít nhất một phiếu. Vì phe đa số đông hơn tất cả phe còn lại cộng lại, nó không thể bị triệt tiêu hết.
- Thuật toán **Boyer-Moore** làm việc "ghép cặp loại trừ" này trong một lượt chỉ với hai biến: một ứng viên và một bộ đếm. Bộ đếm là số phiếu của ứng viên **chưa bị ghép cặp**.

### Kiến thức cần có trước

- Duyệt mảng và bảng băm (đếm tần suất), như ở [1. Two Sum](#p0001).
- Lập luận bằng bất biến: một tính chất được giữ đúng sau mỗi bước.

### Ý tưởng và sơ đồ

Quy tắc mỗi bước:

```mermaid
flowchart TD
    X["Đọc phần tử x"] --> Z{"count == 0?"}
    Z -- "Có" --> C["candidate = x"] --> E
    Z -- "Không" --> E{"x == candidate?"}
    E -- "Có" --> P["count + 1"]
    E -- "Không" --> M["count - 1<br/>(ghép cặp và loại bỏ)"]
```

Lần theo với `[2, 2, 1, 1, 1, 2, 2]`:

```mermaid
flowchart LR
    A["2: cand=2, c=1"] --> B["2: c=2"]
    B --> C["1: c=1"]
    C --> D["1: c=0"]
    D --> E["1: cand=1, c=1"]
    E --> F["2: c=0"]
    F --> G["2: cand=2, c=1"]
    G --> R(["Kết quả: 2"])
```

Để ý ở bước 5 ứng viên tạm thời là 1, nhưng phe 2 vẫn còn đủ phiếu để giành lại. Ứng viên giữa chừng có thể sai, chỉ ứng viên **cuối cùng** mới đảm bảo đúng, và chỉ khi đề hứa chắc chắn có phần tử đa số.

### Các bước giải

1. `candidate = 0`, `count = 0`.
2. Với mỗi `x`: nếu `count == 0` thì `candidate = x`; sau đó `count += 1` nếu `x == candidate`, ngược lại `count -= 1`.
3. Trả về `candidate`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- **Boyer-Moore voting**: tìm phần tử đa số bằng cách triệt tiêu từng cặp khác nhau.
- Nếu đề **không** đảm bảo tồn tại phần tử đa số, phải thêm một lượt thứ hai để đếm lại và xác nhận ứng viên.
- Cùng một bài có nhiều lời giải với các đánh đổi khác nhau: bảng băm (dễ nghĩ, tốn bộ nhớ), sắp xếp (gọn, chậm hơn), chia để trị, và Boyer-Moore (tối ưu).

### Bài nâng cao gợi ý

- [229. Majority Element II](#p0229): tìm mọi giá trị xuất hiện hơn n/3 lần; mở rộng Boyer-Moore với hai ứng viên và bắt buộc có lượt xác nhận.
- [136. Single Number](05-toan-va-bit.md#p0136): một ý tưởng "triệt tiêu" khác, dùng XOR để các cặp giống nhau tự khử nhau.
- [1157. Online Majority Element In Subarray](18-mang-cong-don-va-cay-fenwick.md#p1157): hỏi phần tử đa số trên nhiều đoạn con, cần thêm cấu trúc dữ liệu.

### Bài liên quan (cùng tag)

- [229. Majority Element II](#p0229) (Array, Boyer–Moore Majority Vote Algorithm, Counting, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Divide and Conquer, Hash Table, Sorting)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table, Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table, Sorting)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, Sorting)
- [923. 3Sum With Multiplicity](02-hai-con-tro.md#p0923) (Array, Counting, Hash Table, Sorting)

---

## <a id="p0187"></a>187. Repeated DNA Sequences

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Bit Manipulation, Sliding Window, Rolling Hash, Hash Function, Z Algorithm, Boyer–Moore String-Search Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/repeated-dna-sequences/) · [Lời giải 4 ngôn ngữ](../../medium/0187-repeated-dna-sequences/)

### Bài toán hỏi gì

Cho một chuỗi ADN chỉ gồm bốn chữ `A`, `C`, `G`, `T`, liệt kê mọi chuỗi con dài đúng 10 ký tự xuất hiện **từ hai lần trở lên** (các lần xuất hiện được phép chồng lên nhau). Mỗi chuỗi chỉ liệt kê một lần, thứ tự tùy ý.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí, so sánh đoạn 10 ký tự ở đó với mọi đoạn khác: O(n²·10). Quá chậm với n tới 10⁵.
- **Câu hỏi "đã gặp chưa?"** lại là tín hiệu của **bảng băm**. Trượt một cửa sổ dài 10 qua chuỗi, đưa từng đoạn vào một tập hợp `seen`. Gặp lại đoạn đã có thì đó là đoạn lặp. Dùng thêm tập `added` để mỗi đoạn chỉ được báo một lần. Như vậy đã đạt O(n·10).
- **Còn có thể tốt hơn:** mỗi bước, cắt chuỗi con dài 10 và băm nó đều tốn O(10). Câu hỏi: có cách biểu diễn cửa sổ mà cập nhật được trong O(1) khi trượt không?
- **Quan sát then chốt:** bảng chữ cái chỉ có **4 ký tự**, mỗi ký tự vừa khít **2 bit** (`A=00, C=01, G=10, T=11`). Một cửa sổ 10 ký tự là một số nguyên **20 bit**, hai đoạn khác nhau cho hai số khác nhau (không có va chạm băm). Khi trượt: dịch trái 2 bit, OR ký tự mới vào, rồi AND với mặt nạ `2²⁰ − 1` để bỏ ký tự cũ rơi ra ngoài. Đây là một dạng **băm cuộn (rolling hash)** hoàn hảo.

### Kiến thức cần có trước

- Cửa sổ trượt cố định độ dài, như ở [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (cửa sổ thay đổi) hay [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030).
- Tập hợp băm để kiểm tra "đã gặp chưa" trong O(1), như ở [1. Two Sum](#p0001).
- Phép dịch bit, OR, AND với mặt nạ.

### Ý tưởng và sơ đồ

Một bước trượt cửa sổ, minh họa với cửa sổ ngắn 3 ký tự (6 bit) cho dễ nhìn. Cửa sổ `"ACG"` = `00 01 10`, thêm `T`:

```mermaid
flowchart LR
    A["window = 00 01 10<br/>('ACG')"] -- "dịch trái 2 bit" --> B["00 01 10 00"]
    B -- "OR với T = 11" --> C["00 01 10 11"]
    C -- "AND mặt nạ 6 bit" --> D["01 10 11<br/>('CGT')"]
```

Quy trình cho mỗi ký tự (cửa sổ thật dài 10):

```mermaid
flowchart TD
    X["Đọc ký tự thứ i"] --> U["window = ((window << 2) | mã) & mask"]
    U --> F{"i ≥ 9?<br/>(cửa sổ đủ 10)"}
    F -- "Chưa" --> X
    F -- "Rồi" --> S{"window trong seen?"}
    S -- "Chưa" --> AS["thêm vào seen"] --> X
    S -- "Có" --> AD{"window trong added?"}
    AD -- "Chưa" --> OUT["thêm vào added<br/>ghi chuỗi con vào kết quả"] --> X
    AD -- "Có" --> X
```

Với chuỗi 13 chữ `A`, cửa sổ `"AAAAAAAAAA"` xuất hiện ở vị trí 0, 1, 2, 3; lần thứ hai được ghi vào kết quả, lần thứ ba và tư bị chặn bởi `added`.

### Các bước giải

1. Nếu chuỗi dài không quá 10, trả về danh sách rỗng.
2. Mã hóa `A, C, G, T` thành `0, 1, 2, 3`; `mask = 2²⁰ − 1`.
3. Duyệt từng ký tự, cập nhật `window` như sơ đồ.
4. Khi cửa sổ đã đủ 10 ký tự: nếu chưa có trong `seen` thì thêm vào; nếu đã có và chưa có trong `added` thì thêm vào `added` và ghi đoạn con kết thúc ở `i`.
5. Trả về danh sách kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xử lý O(1), cộng O(10) cho mỗi đoạn được báo.
- **Bộ nhớ:** O(n) cho hai tập hợp (lưu số nguyên thay vì chuỗi nên nhẹ hơn nhiều).

### Sau bài này bạn nên biết

- **Băm cuộn**: biểu diễn cửa sổ bằng một con số cập nhật được trong O(1) khi trượt. Ở đây bảng chữ cái nhỏ nên mã hóa bit không có va chạm; với bảng chữ cái lớn, dùng Rabin-Karp (đa thức modulo) và phải tính đến va chạm.
- Mẫu **hai tập hợp** (`seen` và `added`) để báo mỗi phần tử lặp đúng một lần.
- Chú ý trường hợp chuỗi ngắn hơn hoặc bằng độ dài cửa sổ.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028): tìm chuỗi con, có thể giải bằng Rabin-Karp với băm cuộn.
- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044): tìm chuỗi con lặp dài nhất; kết hợp tìm kiếm nhị phân theo độ dài với băm cuộn.
- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718): đoạn con chung dài nhất của hai mảng; giải được bằng DP hoặc băm cuộn kèm tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044) (Boyer–Moore String-Search Algorithm, Hash Function, Rolling Hash, Sliding Window, String, Z Algorithm)
- [1461. Check If a String Contains All Binary Codes of Size K](04-xu-ly-chuoi.md#p1461) (Bit Manipulation, Hash Function, Hash Table, Rolling Hash, String)
- [214. Shortest Palindrome](04-xu-ly-chuoi.md#p0214) (Hash Function, Rolling Hash, String, Z Algorithm)
- [1016. Binary String With Substrings Representing 1 To N](04-xu-ly-chuoi.md#p1016) (Bit Manipulation, Hash Table, Sliding Window, String)
- [1392. Longest Happy Prefix](04-xu-ly-chuoi.md#p1392) (Hash Function, Rolling Hash, String, Z Algorithm)
- [1763. Longest Nice Substring](04-xu-ly-chuoi.md#p1763) (Bit Manipulation, Hash Table, Sliding Window, String)

---

## <a id="p0205"></a>205. Isomorphic Strings

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/isomorphic-strings/) · [Lời giải 4 ngôn ngữ](../../easy/0205-isomorphic-strings/)

### Bài toán hỏi gì

Cho hai chuỗi cùng độ dài. Hỏi có thể biến chuỗi thứ nhất thành chuỗi thứ hai bằng cách **đổi tên ký tự** không: mỗi ký tự luôn được đổi thành cùng một ký tự mới, và hai ký tự khác nhau không được đổi thành cùng một ký tự.

### Cách nghĩ

- **Hiểu đúng yêu cầu:** "đổi tên" ở đây là một **song ánh** giữa các ký tự xuất hiện trong `s` và các ký tự xuất hiện trong `t`. Có hai điều kiện:
  - **nhất quán**: cùng một ký tự của `s` luôn đi với cùng một ký tự của `t`;
  - **không trùng đích**: hai ký tự khác nhau của `s` không được dùng chung một ký tự của `t`.
- **Cách sai thường gặp:** chỉ kiểm tra chiều `s → t`. Với `s = "ab"`, `t = "aa"`: `a → a`, `b → a` là nhất quán, nhưng hai ký tự trùng đích, nên đáp án là sai. Kiểm tra cả chiều `t → s` sẽ bắt được lỗi này (`a` của `t` vừa ứng với `a` vừa ứng với `b`).
- **Câu hỏi then chốt:** làm sao kiểm tra song ánh trong một lượt? Giữ **hai bảng băm**, mỗi chiều một bảng. Khi đi qua từng cặp `(s[i], t[i])`, cặp đó phải khớp với cả hai bảng (hoặc ghi mới nếu ký tự chưa xuất hiện).
- **Góc nhìn khác:** hai chuỗi đẳng cấu khi chúng có cùng **"mẫu hình"**, ví dụ `"paper"` và `"title"` đều có dạng `0 1 0 2 3` (đánh số ký tự theo thứ tự xuất hiện lần đầu). So sánh hai mẫu hình cũng là một lời giải.

### Kiến thức cần có trước

- Bảng băm (`dict`, `Map`, `Dictionary`) và thao tác tra/ghi: [1. Two Sum](#p0001).
- Khái niệm ánh xạ, đơn ánh, song ánh.
- Chuẩn hóa chuỗi về một "khóa" chung, như trong [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

Với `s = "badc"`, `t = "baba"`, chiều `s → t` vẫn ổn ở bước cuối nhưng chiều ngược lại phát hiện xung đột:

```mermaid
flowchart LR
    A["b-b: ghi b→b, b→b"] --> B["a-a: ghi a→a, a→a"]
    B --> C["d-b: ghi d→b<br/>nhưng t đã có b→b"]
    C --> R(["Xung đột: trả về false"])
```

Quyết định tại mỗi vị trí:

```mermaid
flowchart TD
    X["Cặp (a, b) = (s[i], t[i])"] --> Q1{"a đã ánh xạ<br/>tới ký tự khác b?"}
    Q1 -- "Có" --> F(["false"])
    Q1 -- "Không" --> Q2{"b đã thuộc về<br/>ký tự khác a?"}
    Q2 -- "Có" --> F
    Q2 -- "Không" --> W["Ghi a→b và b→a<br/>sang vị trí kế"] --> X
```

Nếu đi hết chuỗi mà không xung đột, trả về true.

### Các bước giải

1. Tạo hai bảng `sToT` và `tToS`.
2. Với mỗi vị trí `i`, đặt `a = s[i]`, `b = t[i]`:
   - nếu `a` đã ánh xạ tới ký tự khác `b`, trả về false;
   - nếu `b` đã được ký tự khác `a` chiếm, trả về false;
   - ngược lại ghi `a → b` và `b → a`.
3. Trả về true.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(k), k là số ký tự khác nhau (bị chặn bởi kích thước bảng chữ cái).

### Sau bài này bạn nên biết

- Kiểm tra **song ánh** cần hai chiều; một bảng chỉ đảm bảo tính nhất quán, không đảm bảo không trùng đích.
- Mẫu **"chuẩn hóa về mẫu hình"**: đánh số theo thứ tự xuất hiện lần đầu để so sánh cấu trúc thay vì giá trị.
- Khi bảng chữ cái nhỏ và cố định (ASCII), có thể thay bảng băm bằng mảng 256 phần tử cho nhanh hơn.
- Đề cho phép mọi ký tự ASCII hợp lệ, kể cả chữ số, khoảng trắng và ký hiệu; đừng giả định chỉ có chữ thường.

### Bài nâng cao gợi ý

- [290. Word Pattern](#p0290): cùng ý tưởng song ánh, nhưng giữa ký tự và từ.
- [890. Find and Replace Pattern](#p0890): áp dụng kiểm tra đẳng cấu cho nhiều từ với một mẫu.
- [49. Group Anagrams](#p0049): nhóm chuỗi theo một khóa chuẩn hóa, cùng tư duy "đưa về dạng chung".
- [242. Valid Anagram](#p0242): một kiểu so sánh hai chuỗi khác, dựa trên đếm tần suất.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

---

## <a id="p0217"></a>217. Contains Duplicate

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/contains-duplicate/) · [Lời giải 4 ngôn ngữ](../../easy/0217-contains-duplicate/)

### Bài toán hỏi gì

Cho một mảng số nguyên, cho biết có giá trị nào xuất hiện từ hai lần trở lên hay không.

### Cách nghĩ

- **Ngây thơ:** so sánh mọi cặp `(i, j)`: O(n²). Với 10⁵ phần tử là khoảng 5·10⁹ phép so sánh, quá chậm.
- **Câu hỏi đúng:** khi đứng ở phần tử `x`, ta chỉ cần biết *`x` đã từng xuất hiện chưa?* Đây là dấu hiệu kinh điển của **tập hợp băm**: thêm và tra cứu trung bình O(1). Đi một lượt, gặp lại giá trị đã có thì dừng ngay.
- **Cách thứ hai:** sắp xếp rồi so sánh các cặp kề nhau, vì các giá trị bằng nhau sẽ đứng cạnh nhau. O(n log n) thời gian, O(1) bộ nhớ thêm nếu sắp xếp tại chỗ. Đây là lựa chọn khi bộ nhớ khan hiếm hoặc khi không được dùng bảng băm.
- Đánh đổi quen thuộc: bảng băm mua tốc độ bằng bộ nhớ, sắp xếp làm ngược lại. Biết cả hai và lý do chọn quan trọng hơn bản thân lời giải.
- Viết gọn kiểu `len(set(nums)) != len(nums)` cũng đúng, nhưng luôn duyệt hết mảng; vòng lặp với dừng sớm nhanh hơn khi trùng lặp xuất hiện sớm.

### Kiến thức cần có trước

- Tập hợp băm: `set` trong Python, `Set` trong JS/TS, `HashSet` trong C# (phương thức `Add` trả về `false` nếu phần tử đã có).
- Mẫu "ghi nhớ những gì đã thấy" của [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Vòng lặp với dừng sớm:

```mermaid
flowchart TD
    A["Lấy phần tử x tiếp theo"] --> Q{"x có trong seen?"}
    Q -- "Có" --> T(["Trả về true"])
    Q -- "Không" --> S["Thêm x vào seen"]
    S --> M{"Còn phần tử?"}
    M -- "Có" --> A
    M -- "Không" --> F(["Trả về false"])
```

Vết chạy với `[1, 2, 3, 1]`:

```mermaid
flowchart LR
    S0["seen = {}"] --> S1["x = 1<br/>seen = {1}"]
    S1 --> S2["x = 2<br/>seen = {1,2}"]
    S2 --> S3["x = 3<br/>seen = {1,2,3}"]
    S3 --> S4(["x = 1: đã có, true"])
```

### Các bước giải

1. Tạo tập rỗng `seen`.
2. Duyệt từng giá trị: nếu đã có trong `seen` thì trả về `true`, ngược lại thêm vào.
3. Hết vòng lặp, trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n) trung bình, mỗi phần tử một lần tra cứu và một lần thêm.
- **Bộ nhớ:** O(n) cho tập hợp.

### Sau bài này bạn nên biết

- Câu hỏi "đã gặp chưa?" gần như luôn dẫn tới tập hợp băm.
- Biết phương án thay thế bằng sắp xếp và đánh đổi thời gian–bộ nhớ của nó.
- Tận dụng giá trị trả về của thao tác thêm (`HashSet.Add` trong C#) để gộp kiểm tra và chèn làm một.
- Dừng sớm khi đã có câu trả lời.

### Bài nâng cao gợi ý

- [219. Contains Duplicate II](#p0219): hai phần tử trùng phải cách nhau không quá `k` vị trí, dùng cửa sổ trượt với tập hợp.
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220): thêm ràng buộc chênh lệch giá trị, giải bằng chia thùng (bucket) hoặc tập có thứ tự.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): tìm giá trị trùng với O(1) bộ nhớ và không sửa mảng, bằng thuật toán rùa và thỏ.
- [128. Longest Consecutive Sequence](#p0128): cũng dựa vào tập hợp băm để tra cứu O(1), nhưng hỏi về dãy số liên tiếp.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Hash Table, Sorting)
- [349. Intersection of Two Arrays](#p0349) (Array, Hash Table, Sorting)

---

## <a id="p0219"></a>219. Contains Duplicate II

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/contains-duplicate-ii/) · [Lời giải 4 ngôn ngữ](../../easy/0219-contains-duplicate-ii/)

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k`, kiểm tra xem có hai vị trí khác nhau mang **cùng giá trị** mà khoảng cách giữa hai chỉ số không vượt quá `k` hay không.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí `i`, so với `k` vị trí tiếp theo: O(n·k), thành O(n²) khi `k` lớn.
- **Câu hỏi then chốt:** đứng ở vị trí `i` với giá trị `x`, trong các lần xuất hiện **trước đó** của `x`, lần nào đáng xét? Chỉ lần **gần nhất**. Nếu lần gần nhất đã cách quá `k` thì các lần cũ hơn còn cách xa hơn nữa.
- Vậy chỉ cần nhớ, cho mỗi giá trị, **chỉ số gần nhất** đã gặp. "Nhớ theo giá trị, tra cứu nhanh" là việc của **bảng băm**, giống bài [1. Two Sum](#p0001).
- Góc nhìn thứ hai, **cửa sổ trượt**: tại vị trí `i`, chỉ `k` giá trị ngay trước nó có ý nghĩa. Giữ một tập hợp đúng `k` giá trị đó; nếu `x` đã có trong tập thì có cặp hợp lệ. Cách này giới hạn bộ nhớ ở O(k), và là nền tảng cho bài khó hơn [220. Contains Duplicate III](03-cua-so-truot.md#p0220).

### Kiến thức cần có trước

- Bảng băm ([1. Two Sum](#p0001)).
- Ý tưởng cửa sổ trượt kích thước cố định ([3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003)).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 1]`, `k = 3`, bảng `last` lưu giá trị → chỉ số gần nhất:

```mermaid
flowchart LR
    A["i = 0, x = 1<br/>chưa có, last = {1: 0}"] --> B["i = 1, x = 2<br/>last = {1: 0, 2: 1}"]
    B --> C["i = 2, x = 3<br/>last thêm 3: 2"]
    C --> D["i = 3, x = 1<br/>có ở 0, 3 - 0 = 3 ≤ k"]
    D --> R(["true"])
```

Khi một cặp ở quá xa, ta vẫn phải **cập nhật** chỉ số mới, vì lần xuất hiện mới gần hơn với các vị trí phía sau:

```mermaid
flowchart TD
    X["Đọc x tại i"] --> Q{"x có trong last?"}
    Q -- "Không" --> U["last[x] = i"]
    Q -- "Có" --> K{"i - last[x] ≤ k?"}
    K -- "Có" --> T(["trả về true"])
    K -- "Không" --> U
    U --> NX["sang i + 1"] --> X
```

### Các bước giải

1. Tạo bảng băm rỗng `last` (giá trị → chỉ số gần nhất).
2. Duyệt mảng; tại `i` với giá trị `x`: nếu `x` có trong `last` và `i - last[x] <= k` thì trả về true.
3. Cập nhật `last[x] = i` rồi đi tiếp.
4. Hết mảng mà không thấy thì trả về false.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử tra cứu và cập nhật bảng băm một lần.
- **Bộ nhớ:** O(n) cho bảng băm; O(min(n, k)) nếu dùng biến thể tập hợp trượt.

### Sau bài này bạn nên biết

- Khi điều kiện là "gần nhau trong khoảng k", thường chỉ cần **ứng viên gần nhất** chứ không cần mọi ứng viên.
- Cập nhật chỉ số **kể cả khi** cặp hiện tại không đạt; đây là lỗi hay gặp.
- Bảng "giá trị → chỉ số gần nhất" và "tập hợp k phần tử cuối" là hai cách nhìn của cùng một ý; cách thứ hai mở rộng được khi điều kiện "bằng nhau" được nới lỏng thành "gần bằng nhau".

### Bài nâng cao gợi ý

- [217. Contains Duplicate](#p0217): phiên bản không giới hạn khoảng cách, chỉ cần một tập hợp.
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220): giá trị chỉ cần chênh nhau không quá một ngưỡng; cửa sổ trượt kết hợp chia xô.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): cửa sổ trượt với bảng băm lưu vị trí gần nhất của mỗi ký tự, cùng một kỹ thuật.

### Bài liên quan (cùng tag)

- [480. Sliding Window Median](03-cua-so-truot.md#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](03-cua-so-truot.md#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Sliding Window)
- [992. Subarrays with K Different Integers](03-cua-so-truot.md#p0992) (Array, Hash Table, Sliding Window)

---

## <a id="p0228"></a>228. Summary Ranges

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/summary-ranges/) · [Lời giải 4 ngôn ngữ](../../easy/0228-summary-ranges/)

### Bài toán hỏi gì

Cho một mảng số nguyên đã sắp xếp tăng dần và không trùng lặp, hãy mô tả nó bằng danh sách ngắn nhất các khoảng số liên tiếp: khoảng nhiều số viết `"a->b"`, khoảng một số viết `"a"`.

### Cách nghĩ

- Vì mảng **đã sắp xếp và không trùng**, các số thuộc cùng một khoảng luôn nằm **liền nhau** trong mảng. Bài toán quy về: chia mảng thành các đoạn con tối đa mà mỗi phần tử lớn hơn phần tử trước đúng 1.
- Đây là mẫu **"gom nhóm theo đoạn chạy" (run grouping)**: giữ chỉ số bắt đầu đoạn, đi tiếp khi điều kiện nối còn đúng, đóng đoạn khi điều kiện gãy.
- Không cần cấu trúc dữ liệu nào; điều duy nhất cần cẩn thận là **cách viết điều kiện nối** để không tràn số và không sót đoạn cuối.
- **Câu hỏi then chốt về tràn số:** `nums[i+1] - nums[i] == 1` hay `nums[i+1] == nums[i] + 1`? Với `int` 32 bit, hiệu của `-2147483648` và `2147483647` bị tràn. Còn `nums[i] + 1` an toàn vì `nums[i]` luôn nhỏ hơn hẳn phần tử kế tiếp, tức nhỏ hơn giá trị lớn nhất của `int`.

### Kiến thức cần có trước

- Duyệt mảng với hai chỉ số (đầu đoạn, cuối đoạn).
- Ghép chuỗi / định dạng chuỗi trong từng ngôn ngữ.
- Giới hạn của kiểu `int` 32 bit và hiện tượng tràn số.

### Ý tưởng và sơ đồ

Với `[0, 1, 2, 4, 5, 7]`:

```mermaid
flowchart LR
    A["0, 1, 2<br/>liên tiếp"] -- "4 ≠ 2 + 1: gãy" --> B["4, 5<br/>liên tiếp"]
    B -- "7 ≠ 5 + 1: gãy" --> C["7<br/>đứng một mình"]
    A -.-> RA["'0->2'"]
    B -.-> RB["'4->5'"]
    C -.-> RC["'7'"]
```

Vòng lặp tổng quát:

```mermaid
flowchart TD
    S["i = 0"] --> L{"i < n?"}
    L -- "Không" --> R(["Trả về danh sách"])
    L -- "Có" --> ST["start = i"]
    ST --> EX{"nums[i+1] == nums[i] + 1?"}
    EX -- "Có" --> INC["i += 1"] --> EX
    EX -- "Không / hết mảng" --> OUT["Thêm 'a' hoặc 'a->b'<br/>i += 1"]
    OUT --> L
```

### Các bước giải

1. `i = 0`, danh sách kết quả rỗng.
2. Khi `i < n`: đặt `start = i`; trong khi `i + 1 < n` và `nums[i+1] == nums[i] + 1` thì tăng `i`.
3. Nếu `start == i` thêm `"nums[i]"`, ngược lại thêm `"nums[start]->nums[i]"`. Tăng `i` thêm 1.
4. Trả về danh sách.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử được xét một lần.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Mẫu gom đoạn chạy: "mở đoạn, kéo dài khi còn thỏa, đóng đoạn" dùng lại ở nén chuỗi, đếm chuỗi ký tự lặp, gộp khoảng.
- Viết vòng lặp sao cho đoạn **cuối cùng** cũng được đóng; cách lồng hai vòng `while` như trên tự lo việc này, còn cách "đóng khi gặp phần tử gãy" thì phải nhớ xử lý sau vòng lặp.
- Tránh phép trừ có thể tràn số; chuyển về phép so sánh hoặc phép cộng an toàn.
- Mảng rỗng phải trả về danh sách rỗng, không phải lỗi.

### Bài nâng cao gợi ý

- [163. Missing Ranges](https://leetcode.com/problems/missing-ranges/): ngược lại, liệt kê các khoảng **bị thiếu** trong một miền cho trước.
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp các khoảng chồng nhau, cùng tư duy "mở rộng khoảng hiện tại hay đóng lại".
- [352. Data Stream as Disjoint Intervals](12-ma-tran-khoang-mo-phong.md#p0352): duy trì các khoảng liên tiếp khi số đến dần theo luồng.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p0229"></a>229. Majority Element II

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sorting, Counting, Boyer–Moore Majority Vote Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/majority-element-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0229-majority-element-ii/)

### Bài toán hỏi gì

Tìm tất cả các giá trị xuất hiện **nhiều hơn** `⌊n / 3⌋` lần trong một mảng số nguyên, trả về theo thứ tự bất kỳ; mục tiêu là thời gian tuyến tính và bộ nhớ hằng số.

### Cách nghĩ

- **Ngây thơ:** đếm tần suất bằng bảng băm, O(n) thời gian nhưng O(n) bộ nhớ. Hoặc sắp xếp rồi đếm đoạn, O(n log n).
- **Câu hỏi đầu tiên:** có thể có **bao nhiêu** đáp án? Nếu ba giá trị cùng xuất hiện hơn `n/3` lần thì tổng số phần tử vượt `n`, vô lý. Vậy có **tối đa hai** đáp án. Đây là chìa khóa: chỉ cần theo dõi hai ứng viên.
- **Nhớ lại [169. Majority Element](#p0169):** thuật toán bỏ phiếu Boyer–Moore cho đa số `> n/2` hoạt động bằng cách cho **hai phần tử khác nhau triệt tiêu nhau**. Phần tử đa số không thể bị triệt tiêu hết.
- **Tổng quát hóa:** với ngưỡng `n/3`, hãy cho **ba phần tử đôi một khác nhau** triệt tiêu nhau. Giữ hai ứng viên và hai bộ đếm; gặp phần tử thứ ba khác cả hai khi cả hai bộ đếm dương thì trừ mỗi bộ đếm 1 (bỏ đi một bộ ba khác nhau). Một giá trị xuất hiện hơn `n/3` lần, mỗi lần bị loại lại kéo theo hai phần tử khác, nên không thể bị loại hết và sẽ còn lại làm ứng viên.
- **Cạm bẫy:** Boyer–Moore chỉ đảm bảo đáp án **nằm trong** các ứng viên, không đảm bảo ứng viên là đáp án. Bắt buộc có lượt đếm thứ hai để kiểm tra.

### Kiến thức cần có trước

- Bỏ phiếu Boyer–Moore cho đa số `> n/2`: [169. Majority Element](#p0169).
- Nguyên lý chuồng bồ câu / lập luận đếm: tối đa `k - 1` giá trị có thể vượt ngưỡng `n/k`.
- Bảng băm đếm tần suất (cách làm O(n) bộ nhớ để đối chiếu).

### Ý tưởng và sơ đồ

Xử lý mỗi phần tử `x` trong lượt thứ nhất:

```mermaid
flowchart TD
    X["Đọc x"] --> A{"x == cand1?"}
    A -- "Có" --> A1["cnt1 += 1"]
    A -- "Không" --> B{"x == cand2?"}
    B -- "Có" --> B1["cnt2 += 1"]
    B -- "Không" --> C{"cnt1 == 0?"}
    C -- "Có" --> C1["cand1 = x, cnt1 = 1"]
    C -- "Không" --> D{"cnt2 == 0?"}
    D -- "Có" --> D1["cand2 = x, cnt2 = 1"]
    D -- "Không" --> E["cnt1 -= 1, cnt2 -= 1<br/>(loại một bộ ba khác nhau)"]
```

Lần theo `[1, 1, 1, 2, 2, 2, 3, 3]` (n = 8, ngưỡng > 2):

```mermaid
flowchart LR
    S1["1,1,1: cand1 = 1, cnt1 = 3"] --> S2["2,2,2: cand2 = 2, cnt2 = 3"]
    S2 --> S3["3: triệt tiêu → 2 và 2"]
    S3 --> S4["3: triệt tiêu → 1 và 1"]
    S4 --> V["Lượt 2: đếm 1 → 3 lần, 2 → 3 lần"]
    V --> R(["Cả hai > 2: trả về [1, 2]"])
```

### Các bước giải

1. Khởi tạo hai ứng viên **khác nhau** (ví dụ 0 và 1) với bộ đếm 0, để một giá trị không chiếm cả hai chỗ.
2. Lượt 1: với mỗi `x`, áp dụng sơ đồ trên. Thứ tự kiểm tra quan trọng: so khớp ứng viên **trước** khi xét bộ đếm bằng 0.
3. Lượt 2: đếm số lần xuất hiện thật của hai ứng viên.
4. Trả về các ứng viên có số lần `> n / 3`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1), chỉ bốn biến.

### Sau bài này bạn nên biết

- Tổng quát: với ngưỡng `> n/k`, có tối đa `k - 1` đáp án, và bỏ phiếu với `k - 1` ứng viên (triệt tiêu theo nhóm `k` phần tử khác nhau) tìm được chúng.
- Thuật toán bỏ phiếu cho **ứng viên**, không cho **đáp án**: luôn có lượt kiểm tra, trừ khi đề bảo đảm đáp án tồn tại như ở [169. Majority Element](#p0169).
- Nếu khởi tạo hai ứng viên bằng nhau, cùng một giá trị có thể chiếm cả hai chỗ và bị trả về hai lần.
- Đề cho phép trả về theo thứ tự bất kỳ, nên bộ kiểm thử so sánh không theo thứ tự.

### Bài nâng cao gợi ý

- [169. Majority Element](#p0169): phiên bản ngưỡng `n/2`, nền tảng của bài này.
- [347. Top K Frequent Elements](#p0347): khi cần các phần tử xuất hiện nhiều nhất mà không có ngưỡng cố định, dùng đếm + heap hoặc bucket.
- [1157. Online Majority Element In Subarray](18-mang-cong-don-va-cay-fenwick.md#p1157): truy vấn đa số trên nhiều đoạn con, kết hợp bỏ phiếu với cấu trúc dữ liệu.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Boyer–Moore Majority Vote Algorithm, Counting, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table, Sorting)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table, Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table, Sorting)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, Sorting)
- [923. 3Sum With Multiplicity](02-hai-con-tro.md#p0923) (Array, Counting, Hash Table, Sorting)

---

## <a id="p0238"></a>238. Product of Array Except Self

**Độ khó:** Trung bình · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/product-of-array-except-self/) · [Lời giải 4 ngôn ngữ](../../medium/0238-product-of-array-except-self/)

### Bài toán hỏi gì

Cho một mảng số nguyên, tạo mảng mới mà phần tử thứ `i` bằng tích của **mọi phần tử khác** trong mảng (trừ chính phần tử thứ `i`). Yêu cầu thời gian tuyến tính và **không dùng phép chia**.

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, nhân tất cả phần tử còn lại: O(n²).
- **Mẹo chia:** tính tích toàn mảng rồi chia cho `nums[i]`. Đề cấm phép chia, và dù không cấm thì số 0 cũng phá hỏng cách này (chia cho 0, phải tách trường hợp có một hay nhiều số 0).
- **Câu hỏi then chốt:** "mọi phần tử trừ `i`" gồm những gì? Chính là **phần bên trái `i`** và **phần bên phải `i`**. Hai phần này độc lập với nhau:

  `answer[i] = (tích các phần tử trước i) × (tích các phần tử sau i)`

- Tích bên trái của mọi vị trí tính được trong **một lượt từ trái sang**, vì tích trái của `i + 1` chỉ là tích trái của `i` nhân thêm `nums[i]`. Tương tự, tích bên phải tính trong một lượt từ phải sang. Đây chính là ý tưởng **tổng tiền tố**, chỉ thay phép cộng bằng phép nhân.
- **Tiết kiệm bộ nhớ:** không cần hai mảng riêng. Lượt đầu ghi tích trái thẳng vào `answer`; lượt sau dùng một biến `suffix` chạy ngược và nhân dồn vào `answer`.
- Số 0 tự được xử lý đúng mà không cần trường hợp đặc biệt.

### Kiến thức cần có trước

- Tổng tiền tố (prefix sum) và ý tưởng "đáp án tại `i` ghép từ phần trước và phần sau".
- Duyệt mảng theo hai chiều.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 4]`:

```mermaid
flowchart LR
    subgraph P["Lượt 1: trái sang phải"]
        P0["i=0: ans=1<br/>prefix=1"] --> P1["i=1: ans=1<br/>prefix=2"] --> P2["i=2: ans=2<br/>prefix=6"] --> P3["i=3: ans=6<br/>prefix=24"]
    end
    subgraph S["Lượt 2: phải sang trái"]
        S3["i=3: ans=6·1=6<br/>suffix=4"] --> S2["i=2: ans=2·4=8<br/>suffix=12"] --> S1["i=1: ans=1·12=12<br/>suffix=24"] --> S0["i=0: ans=1·24=24"]
    end
    P --> S
    S --> R(["[24, 12, 8, 6]"])
```

Mỗi ô đáp án là tích của hai "mảnh" không chứa chính nó:

```mermaid
flowchart TD
    L["Tích bên trái i<br/>nums[0..i-1]"] --> X["answer[i]"]
    R["Tích bên phải i<br/>nums[i+1..n-1]"] --> X
    N["nums[i]"] -. "không tham gia" .-> X
```

### Các bước giải

1. Tạo mảng `answer` độ dài `n`.
2. `prefix = 1`; duyệt `i` từ 0 tới `n - 1`: `answer[i] = prefix`, rồi `prefix *= nums[i]`.
3. `suffix = 1`; duyệt `i` từ `n - 1` về 0: `answer[i] *= suffix`, rồi `suffix *= nums[i]`.
4. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Mẫu **"trái × phải"** (hoặc "trái + phải"): khi đáp án tại `i` phụ thuộc vào mọi phần tử khác, hãy tách thành phần trước và phần sau rồi tính bằng hai lượt quét.
- Thứ tự "ghi trước, nhân sau" trong mỗi lượt là để loại chính `nums[i]` ra khỏi tích; đảo thứ tự là sai.
- Tránh phép chia giúp tránh luôn các trường hợp đặc biệt với số 0.
- Trong JavaScript, `0 * -3` cho ra `-0`; tuy in ra vẫn là 0 nhưng có thể gây khác biệt khi so sánh nghiêm ngặt, nên lời giải chuẩn hóa về `0`.

### Bài nâng cao gợi ý

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): nước đọng tại mỗi cột phụ thuộc vào cột cao nhất bên trái và bên phải, đúng mẫu hai lượt quét.
- [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152): tích trên đoạn con, phải theo dõi cả giá trị lớn nhất và nhỏ nhất vì số âm.
- [724. Find Pivot Index](18-mang-cong-don-va-cay-fenwick.md#p0724): so sánh tổng bên trái và bên phải tại mỗi vị trí.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): tổng tiền tố kết hợp bảng băm.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Prefix Sum)

---

## <a id="p0242"></a>242. Valid Anagram

**Độ khó:** Dễ · **Tag:** Hash Table, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-anagram/) · [Lời giải 4 ngôn ngữ](../../easy/0242-valid-anagram/)

### Bài toán hỏi gì

Cho hai chuỗi chữ thường, kiểm tra xem chuỗi này có phải là một cách sắp xếp lại các chữ cái của chuỗi kia không (hai chuỗi dùng đúng cùng những chữ cái, cùng số lần).

### Cách nghĩ

- **Ngây thơ:** với mỗi chữ của chuỗi thứ nhất, tìm và gạch một chữ giống nó trong chuỗi thứ hai: O(n²).
- **Cách thứ hai:** sắp xếp cả hai chuỗi rồi so sánh: O(n log n). Đúng, vì hai hoán vị của cùng một tập chữ sau khi sắp xếp sẽ giống hệt nhau.
- **Câu hỏi then chốt:** thứ tự có quan trọng không? Không. Điều duy nhất quan trọng là **mỗi chữ xuất hiện bao nhiêu lần**. Vậy chỉ cần **đếm**.
- Chỉ có 26 chữ thường, nên một mảng 26 ô là bảng đếm hoàn hảo. Mẹo gọn: **cộng** cho chữ của `s`, **trừ** cho chữ của `t`. Hai chuỗi là đảo chữ khi và chỉ khi mọi ô quay về 0.
- **Lọc nhanh:** hai chuỗi khác độ dài thì chắc chắn không phải đảo chữ.

### Kiến thức cần có trước

- Mảng đếm tần suất; chuyển ký tự thành chỉ số bằng `ký_tự - 'a'`.
- Bảng băm (cho trường hợp tập ký tự lớn).

### Ý tưởng và sơ đồ

Với `s = "rat"`, `t = "car"`, bảng đếm sau khi duyệt (chỉ ghi các ô khác 0 khi kết thúc):

```mermaid
flowchart LR
    A["i=0: +r, -c"] --> B["i=1: +a, -a"]
    B --> C["i=2: +t, -r"]
    C --> D["Còn lại: c = -1, t = +1"]
    D --> E(["Có ô khác 0: không phải đảo chữ"])
```

Toàn bộ quy trình:

```mermaid
flowchart TD
    S["Nhận s, t"] --> L{"Cùng độ dài?"}
    L -- "Không" --> F(["Sai"])
    L -- "Có" --> C["Duyệt i: count[s[i]]++, count[t[i]]--"]
    C --> Z{"Mọi ô đều bằng 0?"}
    Z -- "Có" --> T(["Đúng"])
    Z -- "Không" --> F
```

### Các bước giải

1. Nếu độ dài khác nhau, trả về sai.
2. Tạo mảng `count` 26 ô bằng 0.
3. Với mỗi `i`, tăng ô của `s[i]` và giảm ô của `t[i]`.
4. Trả về đúng nếu mọi ô bằng 0.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt và một lượt kiểm tra 26 ô.
- **Bộ nhớ:** O(1), mảng cố định 26 ô.

### Sau bài này bạn nên biết

- Khi thứ tự không quan trọng, hãy nghĩ tới **đếm tần suất** thay vì sắp xếp.
- Mẹo **cộng một bên, trừ bên kia** dùng một bảng đếm thay vì hai.
- Bảng chữ cái nhỏ và cố định: dùng mảng. Bảng chữ cái lớn (Unicode): dùng bảng băm, và cẩn thận ký tự được ghép từ nhiều đơn vị mã (ví dụ emoji trong JavaScript).
- Mảng đếm (hoặc chuỗi đã sắp xếp) có thể làm **khóa** đại diện cho cả một nhóm đảo chữ.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom nhóm các chuỗi là đảo chữ của nhau, dùng bảng đếm hoặc chuỗi sắp xếp làm khóa.
- [438. Find All Anagrams in a String](03-cua-so-truot.md#p0438): tìm mọi đoạn con là đảo chữ, kết hợp mảng đếm với cửa sổ trượt.
- [567. Permutation in String](03-cua-so-truot.md#p0567): biến thể chỉ cần trả lời có hay không.
- [383. Ransom Note](#p0383): đếm tần suất nhưng chỉ cần một chiều "đủ dùng".

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Hash Table, Sorting, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Hash Table, Sorting, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Hash Table, Sorting, String)
- [692. Top K Frequent Words](#p0692) (Hash Table, Sorting, String)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Hash Table, Sorting, String)

---

## <a id="p0268"></a>268. Missing Number

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Math, Binary Search, Bit Manipulation, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/missing-number/) · [Lời giải 4 ngôn ngữ](../../easy/0268-missing-number/)

### Bài toán hỏi gì

Mảng độ dài `n` chứa các số khác nhau lấy từ đoạn `0..n`, nên đúng một số trong đoạn bị thiếu. Tìm số đó với thời gian tuyến tính và bộ nhớ phụ hằng số.

### Cách nghĩ

- **Ngây thơ 1:** sắp xếp rồi tìm chỗ `nums[i] != i`: O(n log n).
- **Ngây thơ 2:** bỏ mọi số vào tập hợp rồi kiểm tra từng số trong `0..n`: O(n) thời gian nhưng O(n) bộ nhớ.
- **Câu hỏi then chốt:** ta biết chính xác "đáng lẽ phải có" những số nào (toàn bộ `0..n`). Vậy so sánh **tập đầy đủ** với **tập thực tế** bằng một phép gộp có thể "trừ" được: lấy tổng đầy đủ trừ tổng thực tế, phần chênh chính là số thiếu.
- Phép tổng dùng công thức `n(n+1)/2`, nhưng với n lớn có thể tràn số ở ngôn ngữ dùng số nguyên cố định. **XOR** là phiên bản "cộng không nhớ": `x ^ x = 0`, nên XOR toàn bộ `0..n` cùng toàn bộ mảng thì mọi số có mặt triệt tiêu theo cặp, chỉ còn số thiếu. XOR không bao giờ tràn.
- Mẹo nhỏ: các chỉ số `0..n-1` của mảng cộng thêm `n` chính là đoạn `0..n`, nên một vòng lặp là đủ.

### Kiến thức cần có trước

- Tính chất XOR (xem [136. Single Number](05-toan-va-bit.md#p0136)).
- Công thức tổng cấp số cộng `0 + 1 + ... + n = n(n+1)/2`.

### Ý tưởng và sơ đồ

Với `nums = [3, 0, 1]`, `n = 3`:

```mermaid
flowchart LR
    S["missing = n = 3"] --> A["i = 0: ^ 0 ^ 3"]
    A --> B["i = 1: ^ 1 ^ 0"]
    B --> C["i = 2: ^ 2 ^ 1"]
    C --> R(["3^0^3^1^0^2^1 = 2"])
```

Gom lại: `0, 1, 3` mỗi số xuất hiện hai lần (một lần là chỉ số hoặc `n`, một lần là giá trị) và triệt tiêu; số `2` chỉ xuất hiện một lần (là chỉ số) nên còn lại.

### Các bước giải

1. Gán `missing = n`.
2. Với mỗi chỉ số `i`, cập nhật `missing ^= i ^ nums[i]`.
3. Trả về `missing`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"đầy đủ trừ thực tế"**: khi biết trước tập lý tưởng, gộp hai tập bằng phép có nghịch đảo (cộng/trừ hoặc XOR) để lộ ra phần chênh.
- XOR là lựa chọn an toàn hơn tổng khi lo tràn số.
- Khi giá trị nằm trong đoạn `0..n`, chỉ số mảng chính là "tập lý tưởng" miễn phí. Cùng tư duy này dẫn tới mẹo đặt mỗi số vào đúng vị trí của nó (cyclic sort).

### Bài nâng cao gợi ý

- [41. First Missing Positive](#p0041): tìm số dương nhỏ nhất bị thiếu khi mảng có cả số rác; dùng chính mảng làm bảng băm.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): đảo ngược bài toán (một số bị lặp) với ràng buộc không sửa mảng.
- [448. Find All Numbers Disappeared in an Array](#p0448): nhiều số bị thiếu, đánh dấu bằng dấu âm ngay trong mảng.
- [260. Single Number III](05-toan-va-bit.md#p0260): XOR làm dính hai đáp án, cần tách theo một bit.

### Bài liên quan (cùng tag)

- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Binary Search, Hash Table, Math, Sorting)
- [349. Intersection of Two Arrays](#p0349) (Array, Binary Search, Hash Table, Sorting)
- [350. Intersection of Two Arrays II](#p0350) (Array, Binary Search, Hash Table, Sorting)
- [532. K-diff Pairs in an Array](#p0532) (Array, Binary Search, Hash Table, Sorting)
- [645. Set Mismatch](#p0645) (Array, Bit Manipulation, Hash Table, Sorting)
- [792. Number of Matching Subsequences](#p0792) (Array, Binary Search, Hash Table, Sorting)

---

## <a id="p0274"></a>274. H-Index

**Độ khó:** Trung bình · **Tag:** Array, Sorting, Counting Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/h-index/) · [Lời giải 4 ngôn ngữ](../../medium/0274-h-index/)

### Bài toán hỏi gì

Cho số lần được trích dẫn của từng bài báo của một nhà nghiên cứu, tìm giá trị `h` lớn nhất sao cho có ít nhất `h` bài, mỗi bài được trích dẫn ít nhất `h` lần.

### Cách nghĩ

- **Hiểu định nghĩa trước:** với mỗi `h`, đếm số bài có từ `h` trích dẫn trở lên; `h` hợp lệ nếu số đó `>= h`. Khi `h` tăng, số bài đạt chuẩn giảm, còn ngưỡng `h` tăng, nên tồn tại một điểm "giao nhau": đó là đáp án.
- **Ngây thơ:** thử mọi `h` từ `n` xuống 0, mỗi lần đếm lại cả mảng: O(n²).
- **Cách quen thuộc:** sắp xếp giảm dần. Bài thứ `i` (đếm từ 1) có `c[i]` trích dẫn; nếu `c[i] >= i` thì `i` bài đầu đều có ít nhất `i` trích dẫn. Đáp án là `i` lớn nhất thỏa mãn. Mất O(n log n).
- **Câu hỏi then chốt:** có cần sắp xếp đầy đủ không? Quan sát: đáp án **không thể vượt quá `n`** (chỉ có `n` bài). Vì vậy một bài có 1000 trích dẫn hay `n` trích dẫn đều "có giá trị như nhau" với bài toán. **Chặn trên mọi giá trị ở `n`**, ta chỉ còn `n + 1` giá trị khả dĩ, đủ nhỏ để dùng **sắp xếp đếm** (counting sort) trong O(n).
- Sau khi đếm, đi từ `h = n` xuống, cộng dồn số bài có đúng `h` trích dẫn (đã chặn) vào tổng "số bài có ít nhất `h` trích dẫn". Lần đầu tổng `>= h` là đáp án lớn nhất.

### Kiến thức cần có trước

- Sắp xếp đếm / mảng tần suất.
- Tổng dồn (prefix sum), ở đây là tổng dồn từ cuối (suffix sum).
- Kỹ thuật chặn giá trị để thu nhỏ miền đếm.

### Ý tưởng và sơ đồ

Với `citations = [3, 0, 6, 1, 5]`, `n = 5`. Chặn ở 5: `[3, 0, 5, 1, 5]`. Mảng đếm `count[0..5] = [1, 1, 0, 1, 0, 2]`.

```mermaid
flowchart TD
    H5["h = 5: papers = 2<br/>2 < 5"] --> H4["h = 4: papers = 2 + 0 = 2<br/>2 < 4"]
    H4 --> H3["h = 3: papers = 2 + 1 = 3<br/>3 >= 3"]
    H3 --> R(["Trả về 3"])
```

Vì sao điểm dừng đầu tiên là đáp án lớn nhất:

```mermaid
flowchart LR
    A["h giảm dần từ n"] --> B["papers(h) tăng dần<br/>(thêm bài vào nhóm đạt chuẩn)"]
    B --> C{"papers(h) >= h?"}
    C -- "Chưa" --> A
    C -- "Rồi" --> D(["h đầu tiên thỏa mãn<br/>= h lớn nhất"])
```

### Các bước giải

1. Tạo `count` kích thước `n + 1`; với mỗi `c`, tăng `count[min(c, n)]`.
2. `papers = 0`. Với `h` từ `n` xuống 0: `papers += count[h]`; nếu `papers >= h`, trả về `h`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm và một lượt quét.
- **Bộ nhớ:** O(n) cho mảng đếm.

### Sau bài này bạn nên biết

- Khi đáp án bị chặn bởi một giá trị nhỏ (ở đây là `n`), mọi giá trị lớn hơn có thể **gộp lại**; điều này mở đường cho sắp xếp đếm thay cho sắp xếp so sánh.
- Định nghĩa dạng "ít nhất `h` phần tử có giá trị ít nhất `h`" là một điều kiện đơn điệu; hãy tìm điểm giao nhau thay vì thử mù.
- Biên: mảng toàn số 0 (đáp án 0), một bài duy nhất có nhiều trích dẫn (đáp án 1).

### Bài nâng cao gợi ý

- [275. H-Index II](08-tim-kiem-nhi-phan.md#p0275): mảng đã sắp xếp sẵn, yêu cầu O(log n), dùng tìm kiếm nhị phân trên cùng điều kiện.
- [1608. Special Array With X Elements Greater Than or Equal X](05-toan-va-bit.md#p1608): gần như cùng định nghĩa, nhưng cần giá trị đúng bằng số phần tử.
- [347. Top K Frequent Elements](#p0347): một ứng dụng khác của sắp xếp theo thùng với miền giá trị bị chặn bởi `n`.
- [164. Maximum Gap](17-sap-xep-heap-chia-de-tri.md#p0164): dùng thùng (bucket) để vượt giới hạn O(n log n) của sắp xếp so sánh.

### Bài liên quan (cùng tag)

- [561. Array Partition](05-toan-va-bit.md#p0561) (Array, Counting Sort, Sorting)
- [912. Sort an Array](17-sap-xep-heap-chia-de-tri.md#p0912) (Array, Counting Sort, Sorting)
- [1051. Height Checker](17-sap-xep-heap-chia-de-tri.md#p1051) (Array, Counting Sort, Sorting)
- [1122. Relative Sort Array](17-sap-xep-heap-chia-de-tri.md#p1122) (Array, Counting Sort, Sorting)
- [1365. How Many Numbers Are Smaller Than the Current Number](#p1365) (Array, Counting Sort, Sorting)
- [1833. Maximum Ice Cream Bars](11-tham-lam.md#p1833) (Array, Counting Sort, Sorting)

---

## <a id="p0290"></a>290. Word Pattern

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/word-pattern/) · [Lời giải 4 ngôn ngữ](../../easy/0290-word-pattern/)

### Bài toán hỏi gì

Cho một mẫu gồm các chữ cái và một câu gồm các từ cách nhau bởi dấu cách, kiểm tra xem câu có "theo đúng mẫu" không: mỗi chữ cái ứng với đúng một từ, và hai chữ cái khác nhau phải ứng với hai từ khác nhau.

### Cách nghĩ

- **Phát biểu lại bằng ngôn ngữ toán:** "theo đúng mẫu" nghĩa là tồn tại một **song ánh** (ánh xạ một-một) giữa tập chữ cái và tập từ, giữ nguyên vị trí.
- **Cái bẫy:** chỉ dùng một bảng băm `chữ → từ` sẽ phát hiện được một chữ cái bị gán cho hai từ khác nhau, nhưng **bỏ sót** hai chữ cái khác nhau cùng ứng với một từ: mẫu `"ab"` với câu `"dog dog"` sẽ bị nhận nhầm là hợp lệ.
- **Câu hỏi đúng:** *"Ánh xạ có đơn ánh theo cả hai chiều không?"* Vậy dùng **hai bảng băm**: `chữ → từ` và `từ → chữ`, và từ chối ngay khi một trong hai mâu thuẫn.
- **Kiểm tra sớm:** số từ khác độ dài mẫu thì chắc chắn sai, trả về `false` trước khi làm gì khác.
- Đây là "anh em sinh đôi" của [205. Isomorphic Strings](#p0205): ở đó là ký tự ↔ ký tự, ở đây là ký tự ↔ từ.

### Kiến thức cần có trước

- Bảng băm: thêm và tra cứu trung bình O(1) ([1. Two Sum](#p0001)).
- Tách chuỗi thành các từ theo dấu cách.
- Khái niệm đơn ánh, toàn ánh, song ánh.

### Ý tưởng và sơ đồ

Vì sao cần hai chiều, với mẫu `"ab"` và câu `"dog dog"`:

```mermaid
flowchart LR
    A["a"] --> D["dog"]
    B["b"] --> D
    D -. "chiều ngược: dog đã ứng với a,<br/>nay lại gặp b → sai" .-> A
```

Quy trình kiểm tra từng cặp:

```mermaid
flowchart TD
    S{"Số từ == độ dài mẫu?"} -- "Không" --> F(["false"])
    S -- "Có" --> L["Lấy cặp (ch, word) tiếp theo"]
    L --> Q1{"ch đã ánh xạ<br/>tới từ khác?"}
    Q1 -- "Có" --> F
    Q1 -- "Không" --> Q2{"word đã ánh xạ<br/>tới chữ khác?"}
    Q2 -- "Có" --> F
    Q2 -- "Không" --> R["Ghi cả hai chiều"]
    R --> M{"Còn cặp?"}
    M -- "Còn" --> L
    M -- "Hết" --> T(["true"])
```

### Các bước giải

1. Tách câu thành danh sách từ; nếu số từ khác độ dài mẫu, trả về `false`.
2. Duyệt song song chữ cái `ch` và từ `word`.
3. Nếu `ch` đã gắn với một từ khác `word`, trả về `false`.
4. Nếu `word` đã gắn với một chữ khác `ch`, trả về `false`.
5. Ghi nhận cả hai chiều rồi đi tiếp; hết vòng lặp thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n + L), với n là độ dài mẫu và L là độ dài câu (tách từ và băm các từ).
- **Bộ nhớ:** O(n + L) cho hai bảng băm và danh sách từ.

### Sau bài này bạn nên biết

- Kiểm tra "cùng cấu trúc" giữa hai dãy là kiểm tra **song ánh**: cần ràng buộc theo **cả hai chiều**.
- Cách khác: so sánh "vị trí xuất hiện đầu tiên" của mỗi phần tử ở hai dãy; hai dãy cùng mẫu khi và chỉ khi dãy chỉ số đó giống nhau.
- Cẩn thận khi tách chuỗi trong JavaScript: `split(" ")` sinh chuỗi rỗng nếu có dấu cách thừa; dùng `Map` thay vì object thường để không đụng các khóa như `"constructor"`.
- Luôn kiểm tra độ dài trước để tránh lỗi chỉ số và trả lời sớm.

### Bài nâng cao gợi ý

- [205. Isomorphic Strings](#p0205): cùng ý tưởng song ánh, giữa ký tự và ký tự.
- [890. Find and Replace Pattern](#p0890): áp dụng kiểm tra song ánh cho cả một danh sách từ.
- [49. Group Anagrams](#p0049): gom nhóm theo một "chữ ký" chuẩn hóa, một cách nhìn khác về "cùng cấu trúc".

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

---

## <a id="p0299"></a>299. Bulls and Cows

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/bulls-and-cows/) · [Lời giải 4 ngôn ngữ](../../medium/0299-bulls-and-cows/)

### Bài toán hỏi gì

So sánh một chuỗi chữ số bí mật với một chuỗi đoán cùng độ dài và trả về gợi ý dạng `xAyB`: `x` là số vị trí đoán đúng cả chữ số lẫn chỗ ("bò đực"), `y` là số chữ số có mặt ở cả hai chuỗi nhưng sai chỗ ("bò cái"), mỗi lần xuất hiện của một chữ số chỉ được ghép một lần.

### Cách nghĩ

- **Bulls rất dễ:** so từng vị trí. Cái khó nằm ở **cows** khi có chữ số lặp, ví dụ bí mật `"1123"` và đoán `"0111"`: vị trí 1 là bull; trong phần còn lại, bí mật có một số `1` dư và đoán có hai số `1` dư, nên chỉ có **một** cow chứ không phải hai.
- **Câu hỏi đúng:** *"Với mỗi chữ số d, có bao nhiêu cặp ghép được?"* Chỉ xét các vị trí **không phải bull**, và số cows của `d` là `min(số d dư trong bí mật, số d dư trong đoán)`. Đây là phép giao hai **multiset**.
- **Cách hai lượt:** đếm hai mảng tần suất 10 phần tử, rồi cộng `min` theo từng chữ số. Đã là O(n).
- **Cách một lượt tinh tế hơn:** dùng **một** mảng `balance[d]` có dấu: dương nghĩa là bí mật đang có `d` chờ được ghép, âm nghĩa là đoán đang có `d` chờ. Tại vị trí không phải bull với chữ số bí mật `a`, chữ số đoán `b`:
  - nếu `balance[a] < 0` thì có một chữ `a` của đoán đang chờ: thêm một cow;
  - nếu `balance[b] > 0` thì có một chữ `b` của bí mật đang chờ: thêm một cow;
  - rồi `balance[a]++`, `balance[b]--`.
  Mỗi lần ghép "tiêu thụ" đúng một phần tử đang chờ, nên không bao giờ đếm trùng.

### Kiến thức cần có trước

- Mảng đếm tần suất như một bảng băm cho miền khóa nhỏ (chữ số 0..9).
- Giao hai multiset bằng `min` của số đếm, như kiểm tra đảo chữ [242. Valid Anagram](#p0242).

### Ý tưởng và sơ đồ

Theo dõi với bí mật `"1807"`, đoán `"7810"` (chỉ ghi các ô `balance` khác 0):

```mermaid
flowchart TD
    S["bulls = 0, cows = 0"] --> P0["i = 0: a = 1, b = 7<br/>không cow; balance: 1→+1, 7→-1"]
    P0 --> P1["i = 1: a = 8, b = 8<br/>bull, bulls = 1"]
    P1 --> P2["i = 2: a = 0, b = 1<br/>balance[1] = +1 > 0: cow<br/>balance: 0→+1, 1→0, 7→-1"]
    P2 --> P3["i = 3: a = 7, b = 0<br/>balance[7] = -1 < 0: cow<br/>balance[0] = +1 > 0: cow"]
    P3 --> R(["1A3B"])
```

Quyết định tại mỗi vị trí:

```mermaid
flowchart TD
    X["Cặp (a, b) tại vị trí i"] --> Q{"a == b?"}
    Q -- "Có" --> BU["bulls++"]
    Q -- "Không" --> C1{"balance[a] < 0?"}
    C1 -- "Có" --> I1["cows++"] --> C2
    C1 -- "Không" --> C2{"balance[b] > 0?"}
    C2 -- "Có" --> I2["cows++"] --> U
    C2 -- "Không" --> U["balance[a]++, balance[b]--"]
```

### Các bước giải

1. Khởi tạo `bulls = cows = 0` và mảng `balance` gồm 10 số 0.
2. Duyệt từng vị trí; nếu hai chữ số bằng nhau thì tăng `bulls`.
3. Nếu khác nhau, áp dụng hai phép kiểm tra cow như trên rồi cập nhật `balance`.
4. Trả về chuỗi `"{bulls}A{cows}B"`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1), chỉ 10 bộ đếm.

### Sau bài này bạn nên biết

- Khi miền giá trị nhỏ và cố định (chữ số, chữ cái), **mảng đếm** nhanh và gọn hơn bảng băm.
- "Số phần tử chung của hai multiset" = tổng `min` của các số đếm.
- Mẹo **một bộ đếm có dấu** (dương cho bên này, âm cho bên kia) giúp ghép cặp trực tuyến trong một lượt.
- Phải loại các vị trí bull ra trước khi đếm cows, nếu không sẽ đếm một chữ số hai lần.

### Bài nâng cao gợi ý

- [242. Valid Anagram](#p0242): so sánh hai multiset bằng một mảng đếm có cộng có trừ.
- [350. Intersection of Two Arrays II](#p0350): giao hai multiset, đúng phép `min` số đếm.
- [383. Ransom Note](#p0383): kiểm tra một multiset có chứa trong multiset kia không.

### Bài liên quan (cùng tag)

- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Counting, Hash Table, String)

---

## <a id="p0347"></a>347. Top K Frequent Elements

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Divide and Conquer, Sorting, Heap (Priority Queue), Bucket Sort, Counting, Quickselect · [Đề bài trên LeetCode](https://leetcode.com/problems/top-k-frequent-elements/) · [Lời giải 4 ngôn ngữ](../../medium/0347-top-k-frequent-elements/)

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k`, trả về `k` giá trị xuất hiện **nhiều lần nhất** (thứ tự tùy ý). Đề đảm bảo đáp án là duy nhất.

### Cách nghĩ

- **Bước bắt buộc:** đếm tần suất bằng bảng băm, O(n). Câu hỏi còn lại là chọn k giá trị có tần suất lớn nhất trong m giá trị phân biệt.
- **Cách 1, sắp xếp:** sắp các giá trị theo tần suất giảm dần, lấy k đầu. O(m log m).
- **Cách 2, heap kích thước k:** duyệt các giá trị, giữ một min-heap theo tần suất có tối đa k phần tử. O(m log k), tốt khi k nhỏ.
- **Câu hỏi mở khóa:** *"Tần suất có thể nhận những giá trị nào?"* Chỉ là số nguyên từ 1 đến n. Miền giá trị nhỏ và rời rạc như vậy là tín hiệu của **sắp xếp đếm / bucket sort**: tạo n + 1 "xô", xô thứ f chứa các giá trị xuất hiện đúng f lần. Đọc các xô từ f = n xuống 1 là có ngay thứ tự giảm dần theo tần suất, O(n).
- Cách 4 là **quickselect** trên tần suất, trung bình O(m), nhưng phức tạp hơn và có trường hợp xấu O(m²).

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm: [1. Two Sum](#p0001), [49. Group Anagrams](#p0049).
- Ý tưởng sắp xếp đếm (counting sort).
- Heap / hàng đợi ưu tiên, để hiểu cách 2 (xem [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023)).

### Ý tưởng và sơ đồ

Với `nums = [1, 1, 1, 2, 2, 3]`, `k = 2`:

```mermaid
flowchart LR
    N["nums"] --> C["Đếm:<br/>1 → 3, 2 → 2, 3 → 1"]
    C --> B["Xô theo tần suất:<br/>xô 3: [1]<br/>xô 2: [2]<br/>xô 1: [3]"]
    B --> S["Đọc từ xô 6 xuống:<br/>lấy 1, rồi 2"]
    S --> R(["Đủ k = 2: [1, 2]"])
```

So sánh ba hướng sau khi đã đếm:

```mermaid
flowchart TD
    Q{"Chọn k giá trị<br/>tần suất cao nhất"} --> A["Sắp xếp theo tần suất<br/>O(m log m)"]
    Q --> H["Min-heap giữ k phần tử<br/>O(m log k)"]
    Q --> K["Bucket theo tần suất<br/>O(n), vì tần suất ≤ n"]
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi giá trị.
2. Tạo `n + 1` xô rỗng; đưa mỗi giá trị `x` vào `buckets[count[x]]`.
3. Duyệt `f` từ `n` xuống 1, thêm các giá trị trong `buckets[f]` vào đáp án; dừng ngay khi đủ `k`.

### Độ phức tạp

- **Thời gian:** O(n): đếm, chia xô và quét đều tuyến tính.
- **Bộ nhớ:** O(n) cho bảng băm và các xô.

### Sau bài này bạn nên biết

- Bài "top k" có ba công cụ chuẩn: **sắp xếp**, **heap kích thước k**, **quickselect**; và khi khóa so sánh là số nguyên nhỏ, thêm **bucket sort**.
- Heap kích thước k để lấy k lớn nhất là **min-heap** (đẩy ra phần tử nhỏ nhất khi vượt k), điều hay bị nhầm.
- Khi có thể **hòa** tần suất, đề thường cần tiêu chí phụ (xem bài 692); ở đây đáp án duy nhất nên không cần.

### Bài nâng cao gợi ý

- [692. Top K Frequent Words](#p0692): thêm tiêu chí phụ theo thứ tự từ điển, hợp với heap.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): luyện quickselect và heap kích thước k.
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): cùng bucket theo tần suất, xuất toàn bộ.
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): top k theo khoảng cách.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](#p0692) (Array, Bucket Sort, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [169. Majority Element](#p0169) (Array, Counting, Divide and Conquer, Hash Table, Sorting)
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Bucket Sort, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [912. Sort an Array](17-sap-xep-heap-chia-de-tri.md#p0912) (Array, Bucket Sort, Divide and Conquer, Heap (Priority Queue), Sorting)

---

## <a id="p0349"></a>349. Intersection of Two Arrays

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/intersection-of-two-arrays/) · [Lời giải 4 ngôn ngữ](../../easy/0349-intersection-of-two-arrays/)

### Bài toán hỏi gì

Cho hai mảng số nguyên, trả về các giá trị **phân biệt** xuất hiện ở cả hai mảng, thứ tự tùy ý.

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử của mảng thứ hai, quét toàn bộ mảng thứ nhất, O(n·m), rồi còn phải lọc trùng.
- **Câu hỏi mở khóa:** câu hỏi lặp lại liên tục là *"giá trị `x` có trong mảng thứ nhất không?"*. Đó là câu hỏi của **tập hợp băm**: đưa mảng thứ nhất vào một set thì mỗi lần hỏi chỉ mất O(1).
- Còn chuyện trùng lặp: nếu mảng thứ hai có `2, 2` thì ta chỉ được báo `2` một lần. Mẹo gọn: khi tìm thấy `x` trong set, ghi vào đáp án rồi **xóa `x` khỏi set**. Lần sau gặp lại `x` thì nó không còn nữa, nên không bị ghi hai lần, và không cần set thứ hai cho kết quả.
- **Hướng khác:** sắp xếp cả hai mảng rồi đi hai con trỏ, O(n log n + m log m), bộ nhớ O(1) ngoài đầu ra. Phù hợp khi mảng đã sắp sẵn hoặc bộ nhớ hạn chế. Cũng có thể sắp một mảng và tìm nhị phân cho từng phần tử của mảng kia.

### Kiến thức cần có trước

- Tập hợp băm: thêm, tra cứu, xóa trung bình O(1) (xem [1. Two Sum](#p0001), [217. Contains Duplicate](#p0217)).
- Hai con trỏ trên mảng đã sắp xếp, cho hướng thay thế (xem [88. Merge Sorted Array](02-hai-con-tro.md#p0088)).

### Ý tưởng và sơ đồ

Với `nums1 = [4, 9, 5]`, `nums2 = [9, 4, 9, 8, 4]`:

```mermaid
flowchart LR
    S["seen = {4, 9, 5}"] --> A["9: có → ghi 9, xóa<br/>seen = {4, 5}"]
    A --> B["4: có → ghi 4, xóa<br/>seen = {5}"]
    B --> C["9: không còn → bỏ qua"]
    C --> D["8: không có"]
    D --> E["4: không còn"]
    E --> R(["[9, 4]"])
```

Quyết định cho mỗi phần tử:

```mermaid
flowchart TD
    X["x thuộc nums2"] --> Q{"x có trong seen?"}
    Q -- "Có" --> W["Ghi x vào đáp án<br/>xóa x khỏi seen"]
    Q -- "Không" --> K["Bỏ qua"]
```

### Các bước giải

1. Tạo set `seen` từ `nums1`.
2. Với mỗi `x` trong `nums2`: nếu `x` thuộc `seen`, thêm vào đáp án và xóa khỏi `seen`.
3. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n + m).
- **Bộ nhớ:** O(n) cho set.

### Sau bài này bạn nên biết

- "Có tồn tại không?" ⇒ set; "xuất hiện bao nhiêu lần?" ⇒ map đếm (bài 350).
- Mẹo **xóa sau khi dùng** giúp khử trùng mà không cần cấu trúc phụ.
- Nên đưa mảng **ngắn hơn** vào set để tiết kiệm bộ nhớ.
- Nhiều ngôn ngữ có sẵn phép giao tập hợp (`set(a) & set(b)` trong Python, `IntersectWith` trong C#), nhưng hiểu cách tự làm vẫn quan trọng.

### Bài nâng cao gợi ý

- [350. Intersection of Two Arrays II](#p0350): giữ cả số lần lặp, chuyển từ set sang map đếm.
- [2215. Find the Difference of Two Arrays](#p2215): phần bù thay vì phần giao, vẫn bằng set.
- [217. Contains Duplicate](#p0217): bài set cơ bản nhất.

### Bài liên quan (cùng tag)

- [350. Intersection of Two Arrays II](#p0350) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](#p0532) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [1346. Check If N and Its Double Exist](#p1346) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [268. Missing Number](#p0268) (Array, Binary Search, Hash Table, Sorting)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p0350"></a>350. Intersection of Two Arrays II

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/intersection-of-two-arrays-ii/) · [Lời giải 4 ngôn ngữ](../../easy/0350-intersection-of-two-arrays-ii/)

### Bài toán hỏi gì

Cho hai mảng số nguyên, trả về phần chung **tính cả số lần lặp**: một giá trị xuất hiện trong đáp án bằng số lần nhỏ hơn trong hai mảng. Thứ tự tùy ý.

### Cách nghĩ

- Khác [349. Intersection of Two Arrays](#p0349), ở đây trùng lặp **có ý nghĩa**: `[1, 2, 2, 1]` và `[2, 2]` cho `[2, 2]`. Một set chỉ trả lời "có hay không" nên không đủ; ta cần biết **còn bao nhiêu bản**.
- **Câu hỏi mở khóa:** *"Mỗi phần tử ở mảng hai ghép được với một bản sao còn dư ở mảng một không?"* Hình dung mảng một là một túi đồ: đếm sẵn số bản của từng giá trị, rồi khi duyệt mảng hai, gặp giá trị nào còn trong túi thì lấy ra một bản. Mỗi giá trị sẽ được ghép đúng `min(đếm1, đếm2)` lần.
- Nên đếm **mảng ngắn hơn**: bảng băm nhỏ hơn, và mảng dài có thể được đọc tuần tự (kể cả khi nó nằm trên đĩa và không vừa bộ nhớ, đây là một câu hỏi mở rộng của đề).
- Nếu hai mảng **đã sắp xếp**: dùng hai con trỏ, giá trị nhỏ hơn tiến lên, bằng nhau thì ghi và cùng tiến; không cần bảng băm.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm: [49. Group Anagrams](#p0049), [242. Valid Anagram](#p0242).
- Phiên bản không lặp: [349. Intersection of Two Arrays](#p0349).

### Ý tưởng và sơ đồ

Với `nums1 = [1, 2, 2, 1]` (đếm sẵn: 1 → 2, 2 → 2) và `nums2 = [2, 2]`:

```mermaid
flowchart LR
    C["count = {1: 2, 2: 2}"] --> A["2: còn 2 bản<br/>ghi 2, còn 1"]
    A --> B["2: còn 1 bản<br/>ghi 2, còn 0"]
    B --> R(["[2, 2]"])
```

Hướng hai con trỏ khi cả hai mảng đã sắp xếp:

```mermaid
flowchart TD
    Q{"a[i] so với b[j]"} -- "a[i] < b[j]" --> I["i++"]
    Q -- "a[i] > b[j]" --> J["j++"]
    Q -- "bằng nhau" --> W["Ghi giá trị<br/>i++, j++"]
```

### Các bước giải

1. Hoán đổi để `nums1` là mảng ngắn hơn.
2. Đếm số lần xuất hiện của mỗi giá trị trong `nums1`.
3. Với mỗi `x` trong `nums2`: nếu `count[x] > 0` thì ghi `x` và giảm `count[x]`.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n + m).
- **Bộ nhớ:** O(min(n, m)) cho bảng đếm.

### Sau bài này bạn nên biết

- Mẫu **đếm rồi tiêu thụ**: đếm một bên, trừ dần khi ghép với bên kia. Dùng cho bài anagram, ransom note, ghép cặp.
- Chọn cấu trúc theo câu hỏi: tồn tại ⇒ set, số lượng ⇒ map đếm, mảng đã sắp ⇒ hai con trỏ.
- Khi một mảng quá lớn để nạp vào bộ nhớ, đếm mảng nhỏ và **đọc luồng** mảng lớn.

### Bài nâng cao gợi ý

- [383. Ransom Note](#p0383): đếm một bên, tiêu thụ bên kia, kiểm tra có đủ không.
- [1002. Find Common Characters](#p1002): phần giao có lặp của nhiều chuỗi, lấy min số đếm.
- [242. Valid Anagram](#p0242): so sánh hai bảng đếm.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](#p0349) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](#p0532) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [1346. Check If N and Its Double Exist](#p1346) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [268. Missing Number](#p0268) (Array, Binary Search, Hash Table, Sorting)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p0383"></a>383. Ransom Note

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/ransom-note/) · [Lời giải 4 ngôn ngữ](../../easy/0383-ransom-note/)

### Bài toán hỏi gì

Cho hai chuỗi chữ thường: một "lá thư" và một "tờ báo". Hỏi có thể cắt chữ từ tờ báo để ghép thành lá thư hay không, biết mỗi chữ trên báo chỉ dùng được một lần.

### Cách nghĩ

- **Ngây thơ:** với mỗi chữ của lá thư, tìm một chữ giống nó trên tờ báo chưa dùng rồi đánh dấu. Mất O(m · n).
- **Câu hỏi mở khóa:** thứ tự chữ có quan trọng không? Không. Chỉ có **số lượng** mỗi chữ là quan trọng. Lá thư ghép được khi và chỉ khi với mọi chữ cái, số lần xuất hiện trong lá thư không vượt quá số lần trong tờ báo.
- Bảng chữ cái chỉ có 26 chữ thường, nên thay vì bảng băm, dùng **mảng đếm 26 ô**: nhanh và bộ nhớ cố định.
- Mẹo nhỏ: lá thư dài hơn tờ báo thì chắc chắn không ghép được, trả lời ngay.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm hoặc mảng (như [49. Group Anagrams](#p0049) gom nhóm theo tần suất chữ cái).
- Đổi chữ cái thành chỉ số: `ch - 'a'`.

### Ý tưởng và sơ đồ

Ví dụ lá thư `"aa"`, tờ báo `"aab"`:

```mermaid
flowchart LR
    M["Đếm tờ báo:<br/>a = 2, b = 1"] --> N1["Dùng 'a': a = 1"]
    N1 --> N2["Dùng 'a': a = 0"]
    N2 --> R(["Không ô nào âm: true"])
```

Quy trình tổng quát: "nạp" kho chữ từ tờ báo, rồi "tiêu" dần theo lá thư.

```mermaid
flowchart TD
    A["Đếm chữ của tờ báo vào count[26]"] --> B["Lấy chữ tiếp theo của lá thư"]
    B --> C["count[chữ] -= 1"]
    C --> Q{"count[chữ] < 0?"}
    Q -- "Có" --> F(["false: hết chữ này"])
    Q -- "Không" --> D{"Còn chữ trong lá thư?"}
    D -- "Có" --> B
    D -- "Không" --> T(["true"])
```

### Các bước giải

1. Nếu lá thư dài hơn tờ báo, trả về false.
2. Tạo mảng `count` 26 ô, cộng 1 cho mỗi chữ của tờ báo.
3. Với mỗi chữ của lá thư, trừ 1 ở ô tương ứng; nếu ô âm, trả về false.
4. Duyệt xong, trả về true.

### Độ phức tạp

- **Thời gian:** O(m + n), mỗi chuỗi duyệt một lần.
- **Bộ nhớ:** O(1), mảng 26 ô cố định.

### Sau bài này bạn nên biết

- Khi bài chỉ quan tâm "có đủ bao nhiêu cái mỗi loại", hãy nghĩ ngay đến **đếm tần suất** và bỏ qua thứ tự.
- Bảng chữ cái nhỏ và cố định thì mảng đếm nhanh hơn bảng băm.
- Mẫu "nạp rồi tiêu" (cộng ở một chuỗi, trừ ở chuỗi kia) dùng lại được cho bài kiểm tra hoán vị chữ (anagram).

### Bài nâng cao gợi ý

- [242. Valid Anagram](#p0242): hai chuỗi có cùng bộ đếm chữ cái hay không.
- [387. First Unique Character in a String](#p0387): đếm tần suất rồi tìm chữ chỉ xuất hiện một lần.
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): đếm rồi sắp xếp theo tần suất.
- [76. Minimum Window Substring](03-cua-so-truot.md#p0076): cửa sổ trượt kết hợp bộ đếm "còn thiếu bao nhiêu", phiên bản khó của ý tưởng này.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Counting, Hash Table, String)

---

## <a id="p0387"></a>387. First Unique Character in a String

**Độ khó:** Dễ · **Tag:** Hash Table, String, Queue, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/first-unique-character-in-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/0387-first-unique-character-in-a-string/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường, trả về vị trí của ký tự **xuất hiện đúng một lần** nằm xa về bên trái nhất. Nếu mọi ký tự đều lặp lại thì trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí `i`, quét cả chuỗi để đếm xem `s[i]` xuất hiện mấy lần. Mỗi lần đếm tốn O(n), tổng O(n²).
- **Nhận xét:** "duy nhất" là tính chất của **cả chuỗi**, không phải của phần đã đi qua. Khi đứng ở vị trí `i`, ta chưa thể biết phía sau còn ký tự `s[i]` nào nữa hay không. Vì vậy không thể quyết định trong một lượt duyệt đơn giản; cần **một lượt để thu thập thông tin**, rồi **một lượt để trả lời**.
- **Câu hỏi mở khóa:** *"Mỗi chữ cái xuất hiện bao nhiêu lần?"* Đây là bài toán đếm, và vì bảng chữ cái chỉ có 26 chữ, một mảng 26 ô là đủ, nhanh hơn cả bảng băm.
- Lượt thứ hai đi lại **theo thứ tự của chuỗi** (không phải theo thứ tự bảng chữ cái), nên vị trí đầu tiên có số đếm bằng 1 chính là đáp án "xa về bên trái nhất".

### Kiến thức cần có trước

- Duyệt chuỗi, chuyển ký tự thành chỉ số `c - 'a'`.
- Đếm tần suất bằng mảng hoặc bảng băm (xem [1. Two Sum](#p0001) về bảng băm).

### Ý tưởng và sơ đồ

Với `s = "loveleetcode"`: lượt một đếm, lượt hai tìm ký tự đầu tiên có số đếm 1.

```mermaid
flowchart LR
    A["Lượt 1: đếm<br/>l:2 o:2 v:1 e:4<br/>t:1 c:1 d:1"] --> B["Lượt 2: i = 0, 'l' đếm 2"]
    B --> C["i = 1, 'o' đếm 2"]
    C --> D["i = 2, 'v' đếm 1"]
    D --> R(["Trả về 2"])
```

Quy trình tổng quát:

```mermaid
flowchart TD
    S["Đếm mọi chữ cái"] --> L["Duyệt i từ trái sang phải"]
    L --> Q{"count[s[i]] == 1?"}
    Q -- "Có" --> OK(["Trả về i"])
    Q -- "Không" --> N{"Còn ký tự?"}
    N -- "Còn" --> L
    N -- "Hết" --> F(["Trả về -1"])
```

### Các bước giải

1. Tạo mảng `count` 26 phần tử bằng 0.
2. Duyệt chuỗi, tăng `count[s[i] - 'a']`.
3. Duyệt lại chuỗi từ trái; gặp `i` đầu tiên có `count[s[i]] == 1` thì trả về `i`.
4. Không tìm thấy thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt tuyến tính.
- **Bộ nhớ:** O(1), mảng đếm có kích thước cố định 26.

### Sau bài này bạn nên biết

- Mẫu **"hai lượt"**: khi câu trả lời cho từng phần tử phụ thuộc vào toàn bộ dữ liệu, hãy thu thập thống kê trước rồi mới trả lời.
- Bảng chữ cái nhỏ và cố định thì dùng **mảng đếm** thay cho bảng băm: gọn, nhanh và O(1) bộ nhớ.
- Lượt thứ hai phải đi theo **thứ tự chuỗi**, không phải theo thứ tự bảng chữ cái, nếu không sẽ trả về sai vị trí.
- Nếu dữ liệu đến dạng **luồng** (không thể đọc lại), có thể dùng hàng đợi giữ các ứng viên còn duy nhất và bỏ đầu hàng khi nó bị lặp.

### Bài nâng cao gợi ý

- [242. Valid Anagram](#p0242): cùng kỹ thuật mảng đếm 26 chữ cái, so sánh tần suất hai chuỗi.
- [383. Ransom Note](#p0383): đếm chữ cái của một chuỗi rồi "tiêu" dần bằng chuỗi kia.
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): đếm tần suất rồi sắp xếp theo số đếm.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): theo dõi ký tự lặp trong một cửa sổ trượt, bước tiếp theo sau bài đếm tần suất.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Counting, Hash Table, String)

---

## <a id="p0409"></a>409. Longest Palindrome

**Độ khó:** Dễ · **Tag:** Hash Table, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-palindrome/) · [Lời giải 4 ngôn ngữ](../../easy/0409-longest-palindrome/)

### Bài toán hỏi gì

Từ các chữ cái của một chuỗi (phân biệt hoa thường, mỗi chữ dùng tối đa một lần), dựng được chuỗi đối xứng dài nhất là bao nhiêu ký tự?

### Cách nghĩ

- **Ngây thơ:** sinh các cách sắp xếp rồi kiểm tra đối xứng. Hoàn toàn không cần thiết.
- **Câu hỏi then chốt:** ta được tự do sắp xếp, vậy **thứ tự không quan trọng**, chỉ **số lượng** mỗi chữ cái quan trọng. Một chuỗi đối xứng trông như thế nào nếu chỉ nhìn số lượng?
- Nó gồm các **cặp** chữ giống nhau đặt đối xứng hai bên, cộng **tối đa một** chữ đơn ở chính giữa. Vậy:
  - mỗi chữ cái đóng góp mọi cặp trọn vẹn của nó: `count - count % 2`;
  - nếu còn ít nhất một chữ cái có số lượng lẻ, đặt một chữ thừa vào giữa: cộng thêm 1.
- Đây là tham lam đơn giản: dùng được cặp nào thì dùng, vì thêm cặp không bao giờ làm hỏng tính đối xứng.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm hoặc mảng ([1. Two Sum](#p0001), [242. Valid Anagram](#p0242)).
- Cấu trúc của chuỗi đối xứng ([125. Valid Palindrome](02-hai-con-tro.md#p0125)).

### Ý tưởng và sơ đồ

Với `s = "abccccdd"`:

```mermaid
flowchart LR
    S["abccccdd"] --> C["Đếm: a=1, b=1, c=4, d=2"]
    C --> P["Cặp: c góp 4, d góp 2<br/>a, b góp 0"]
    P --> O["Có chữ lẻ (a hoặc b)<br/>thêm 1 ở giữa"]
    O --> R(["6 + 1 = 7, ví dụ dccaccd"])
```

Quy tắc cho từng chữ cái:

```mermaid
flowchart TD
    X["Chữ cái với số lượng cnt"] --> A["length += cnt - cnt % 2"]
    A --> Q{"cnt lẻ?"}
    Q -- "Có" --> F["hasOdd = true"]
    Q -- "Không" --> N["Tiếp tục"]
    F --> N
    N --> E["Cuối cùng: length + (hasOdd ? 1 : 0)"]
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi ký tự.
2. Cộng phần chẵn của mỗi số đếm vào `length`.
3. Nếu có số đếm lẻ, cộng thêm 1.
4. Trả `length`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), bảng chữ cái cố định (52 chữ).

### Sau bài này bạn nên biết

- Khi được tự do sắp xếp, hãy nghĩ theo **tần suất**, bỏ qua thứ tự.
- Chuỗi đối xứng = các cặp + tối đa một phần tử ở giữa; mẫu này dùng lại khi hỏi "có hoán vị nào đối xứng không" (tối đa một chữ lẻ).
- Phân biệt hoa thường: `'A'` và `'a'` là hai ký tự khác nhau.

### Bài nâng cao gợi ý

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005): chuỗi con đối xứng dài nhất, lần này phải giữ thứ tự, cần mở rộng từ tâm.
- [516. Longest Palindromic Subsequence](10-quy-hoach-dong.md#p0516): dãy con đối xứng dài nhất, quy hoạch động trên khoảng.
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131): cùng ý "cặp + một phần tử giữa" nhưng với từ hai chữ cái.

### Bài liên quan (cùng tag)

- [763. Partition Labels](11-tham-lam.md#p0763) (Greedy, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Greedy, Hash Table, String)
- [1400. Construct K Palindrome Strings](04-xu-ly-chuoi.md#p1400) (Greedy, Hash Table, String)
- [1520. Maximum Number of Non-Overlapping Substrings](04-xu-ly-chuoi.md#p1520) (Greedy, Hash Table, String)
- [1647. Minimum Deletions to Make Character Frequencies Unique](11-tham-lam.md#p1647) (Greedy, Hash Table, String)
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131) (Greedy, Hash Table, String)

---

## <a id="p0414"></a>414. Third Maximum Number

**Độ khó:** Dễ · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/third-maximum-number/) · [Lời giải 4 ngôn ngữ](../../easy/0414-third-maximum-number/)

### Bài toán hỏi gì

Trả về giá trị lớn thứ ba trong các giá trị **khác nhau** của một mảng số nguyên; nếu không có đủ ba giá trị khác nhau thì trả về giá trị lớn nhất.

### Cách nghĩ

- **Ngây thơ:** khử trùng lặp rồi sắp xếp giảm dần, lấy phần tử thứ ba. O(n log n), đúng, nhưng có thể làm tốt hơn.
- **Quan sát:** ta chỉ cần **ba** giá trị lớn nhất, không cần thứ tự cả mảng. Giữ ba "ô" `first > second > third` và cập nhật trong một lượt, giống như chèn vào một danh sách đã sắp xếp dài 3.
- **Hai bẫy:**
  - **Trùng lặp:** `[2, 2, 3, 1]` có giá trị lớn thứ ba là 1, không phải 2. Gặp giá trị đã nằm trong một ô thì bỏ qua.
  - **Giá trị canh gác:** khởi tạo ba ô bằng số nhỏ nhất của `int` là sai, vì chính `-2³¹` có thể là đáp án hợp lệ (`[1, 2, -2147483648]`). Dùng "ô rỗng" (`null`, `None`, `int?`) để phân biệt "chưa có" với "có giá trị nhỏ nhất".
- Cách tổng quát cho "lớn thứ k" là min-heap kích thước k; với k = 3 cố định, ba biến là đủ và nhanh nhất.

### Kiến thức cần có trước

- Duyệt mảng một lượt, cập nhật giá trị lớn nhất.
- Kiểu có thể rỗng (nullable) trong từng ngôn ngữ.

### Ý tưởng và sơ đồ

Cập nhật ba ô khi gặp `x`:

```mermaid
flowchart TD
    X["Giá trị x"] --> D{"x trùng một ô?"}
    D -- "Có" --> SKIP["Bỏ qua"]
    D -- "Không" --> Q1{"x > first<br/>(hoặc first rỗng)?"}
    Q1 -- "Có" --> A["third = second<br/>second = first<br/>first = x"]
    Q1 -- "Không" --> Q2{"x > second?"}
    Q2 -- "Có" --> B["third = second<br/>second = x"]
    Q2 -- "Không" --> Q3{"x > third?"}
    Q3 -- "Có" --> C["third = x"]
```

Vết chạy với `[2, 2, 3, 1]`:

```mermaid
flowchart LR
    S1["2: first=2"] --> S2["2: trùng, bỏ"]
    S2 --> S3["3: first=3, second=2"]
    S3 --> S4["1: third=1"]
    S4 --> R(["third có giá trị: trả 1"])
```

### Các bước giải

1. Khởi tạo `first`, `second`, `third` rỗng.
2. Với mỗi `x`: bỏ qua nếu trùng một ô đã có giá trị.
3. Chèn `x` vào đúng ô, đẩy các ô nhỏ hơn xuống.
4. Trả `third` nếu có, ngược lại trả `first`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Dùng **giá trị rỗng** thay cho giá trị canh gác khi canh gác có thể trùng dữ liệu thật.
- "Khác nhau" là yêu cầu dễ bỏ sót; luôn hỏi lại đề có tính trùng lặp không.
- Mẫu "giữ top k trong một lượt": k nhỏ cố định dùng biến, k tổng quát dùng heap.

### Bài nâng cao gợi ý

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): lớn thứ k tổng quát, dùng heap hoặc Quickselect.
- [703. Kth Largest Element in a Stream](15-thiet-ke-cau-truc-du-lieu.md#p0703): giữ min-heap kích thước k khi dữ liệu đến liên tục.
- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628): giữ ba số lớn nhất và hai số nhỏ nhất trong một lượt.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p0423"></a>423. Reconstruct Original Digits from English

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/reconstruct-original-digits-from-english/) · [Lời giải 4 ngôn ngữ](../../medium/0423-reconstruct-original-digits-from-english/)

### Bài toán hỏi gì

Một chuỗi được tạo bằng cách viết một số chữ số bằng tiếng Anh ("zero", "one", ..., "nine") rồi xáo trộn toàn bộ các chữ cái. Hãy khôi phục các chữ số và trả về chúng theo thứ tự tăng dần.

### Cách nghĩ

- **Ngây thơ:** quay lui, thử gỡ từng từ ra khỏi kho chữ cái. Đúng nhưng có thể rất chậm, và không cần thiết.
- **Quan sát thứ nhất:** thứ tự chữ cái đã bị xáo, nên chỉ **số lần xuất hiện** của mỗi chữ cái là quan trọng. Bài toán trở thành giải một hệ phương trình đếm.
- **Quan sát then chốt:** có những chữ cái chỉ thuộc đúng một từ: `z` chỉ có trong zero, `w` trong two, `u` trong four, `x` trong six, `g` trong eight. Đếm các chữ này là biết ngay số lượng 0, 2, 4, 6, 8.
- **Bóc lớp:** khi đã biết các chữ số đó, lại có chữ cái trở thành "riêng": `h` chỉ còn ở three (eight đã biết), `f` ở five (four đã biết), `s` ở seven (six đã biết), `o` ở one (zero, two, four đã biết), `i` ở nine (five, six, eight đã biết). Đây giống như khử Gauss trên một hệ đã được sắp sẵn thứ tự.

### Kiến thức cần có trước

- Đếm tần suất ký tự bằng mảng 26 phần tử, như ở [242. Valid Anagram](#p0242).
- Ý tưởng "đồng nhất theo số đếm" của anagram ở [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

Thứ tự suy ra các chữ số, mỗi mũi tên nghĩa là "cần biết trước":

```mermaid
flowchart LR
    Z["z → 0"] --> O["o − 0 − 2 − 4 → 1"]
    W["w → 2"] --> O
    U["u → 4"] --> O
    U --> F["f − 4 → 5"]
    X["x → 6"] --> S["s − 6 → 7"]
    G["g → 8"] --> H["h − 8 → 3"]
    F --> I["i − 5 − 6 − 8 → 9"]
    X --> I
    G --> I
```

Ví dụ `"owoztneoer"`: đếm được `z = 1`, `w = 1`, `o = 3`. Vậy có một 0, một 2, và số 1 bằng `3 − 1 − 1 − 0 = 1`. Kết quả `"012"`.

### Các bước giải

1. Đếm số lần xuất hiện của từng chữ cái.
2. Gán `d0 = z`, `d2 = w`, `d4 = u`, `d6 = x`, `d8 = g`.
3. Gán `d3 = h − d8`, `d5 = f − d4`, `d7 = s − d6`.
4. Gán `d1 = o − d0 − d2 − d4`, `d9 = i − d5 − d6 − d8`.
5. Ghép mỗi chữ số `i` lặp lại `d_i` lần, từ 0 đến 9.

### Độ phức tạp

- **Thời gian:** O(n) để đếm, cộng độ dài đầu ra.
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi thứ tự bị xáo trộn, hãy nghĩ ngay tới **bảng tần suất**.
- Tìm "đặc trưng duy nhất" rồi **bóc dần từng lớp** là cách giải các hệ đếm mà không cần quay lui.
- Bẫy: chọn sai thứ tự suy luận (ví dụ tính `1` từ `o` trước khi biết `0, 2, 4`) sẽ cho kết quả âm hoặc sai.

### Bài nâng cao gợi ý

- [1189. Maximum Number of Balloons](#p1189): đếm chữ cái để biết ghép được bao nhiêu lần một từ.
- [383. Ransom Note](#p0383): so sánh hai bảng tần suất.
- [49. Group Anagrams](#p0049): nhóm các chuỗi theo chữ ký đếm ký tự.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](#p0012) (Hash Table, Math, String)
- [13. Roman to Integer](#p0013) (Hash Table, Math, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Hash Table, Math, String)
- [770. Basic Calculator IV](04-xu-ly-chuoi.md#p0770) (Hash Table, Math, String)
- [1830. Minimum Number of Operations to Make String Sorted](05-toan-va-bit.md#p1830) (Hash Table, Math, String)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Hash Table, Math, String)

---

## <a id="p0442"></a>442. Find All Duplicates in an Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-all-duplicates-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/0442-find-all-duplicates-in-an-array/)

### Bài toán hỏi gì

Một mảng dài `n` chứa các giá trị trong khoảng `1..n`, mỗi giá trị xuất hiện một hoặc hai lần. Hãy trả về các giá trị xuất hiện hai lần, với thời gian tuyến tính và bộ nhớ phụ hằng số (không tính mảng kết quả).

### Cách nghĩ

- **Cách thông thường:** dùng bảng băm hoặc mảng đếm, O(n) thời gian nhưng O(n) bộ nhớ. Sắp xếp rồi so sánh liền kề thì O(1) bộ nhớ nhưng O(n log n) thời gian. Đề muốn cả hai tốt.
- **Quan sát then chốt:** giá trị nằm trong `1..n`, khớp hoàn hảo với chỉ số `0..n−1`. Vậy **chính mảng đầu vào** có thể đóng vai bảng đánh dấu: giá trị `v` "sở hữu" ô `v − 1`.
- **Lưu thông tin ở đâu mà không làm mất dữ liệu?** Ở **dấu** của số. Các giá trị đều dương, nên dấu âm là một bit trống. Lần đầu gặp `v`, đổi `nums[v−1]` thành âm. Lần sau gặp `v`, ô đó đã âm: `v` là số trùng.
- Vì ô có thể đã bị đổi dấu bởi giá trị khác, luôn đọc giá trị bằng `|x|`.

### Kiến thức cần có trước

- Ánh xạ giá trị → chỉ số khi miền giá trị là `1..n`, xem [41. First Missing Positive](#p0041).
- Ý tưởng "đánh dấu đã gặp" của bảng băm ở [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Với `nums = [4, 3, 2, 7, 8, 2, 3, 1]`:

```mermaid
flowchart LR
    A["4: ô 3 dương<br/>đổi âm"] --> B["3: ô 2 dương<br/>đổi âm"] --> C["2: ô 1 dương<br/>đổi âm"] --> D["7: ô 6 dương<br/>đổi âm"]
    D --> E["8: ô 7 dương<br/>đổi âm"] --> F["|−2| = 2: ô 1 đã âm<br/>ghi 2"] --> G["|−3| = 3: ô 2 đã âm<br/>ghi 3"] --> H["|−1| = 1: ô 0 dương<br/>đổi âm"]
    H --> R(["[2, 3]"])
```

```mermaid
flowchart TD
    X["Đọc x, v = |x|"] --> Q{"nums[v − 1] âm?"}
    Q -- "Có: đã gặp v" --> D["Thêm v vào kết quả"]
    Q -- "Không: lần đầu" --> M["nums[v − 1] = −nums[v − 1]"]
```

### Các bước giải

1. Duyệt từng phần tử `x`, đặt `v = |x|`.
2. Nếu `nums[v − 1] < 0`, thêm `v` vào kết quả.
3. Ngược lại, đổi dấu `nums[v − 1]`.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1) phụ, vì dùng lại mảng đầu vào làm nơi đánh dấu.

### Sau bài này bạn nên biết

- Khi giá trị nằm trong `1..n`, mảng chính là một **bảng băm tự nhiên**; dấu của phần tử là một bit nhớ miễn phí.
- Các biến thể của kỹ thuật này: đánh dấu bằng dấu âm, cộng thêm `n`, hoặc đặt mỗi số về đúng vị trí của nó (cyclic sort).
- Bẫy: luôn lấy trị tuyệt đối trước khi dùng làm chỉ số; và nhớ rằng mảng đầu vào bị thay đổi (khôi phục lại nếu bên gọi cần).

### Bài nâng cao gợi ý

- [448. Find All Numbers Disappeared in an Array](#p0448): cùng kỹ thuật đổi dấu, tìm các số bị thiếu.
- [41. First Missing Positive](#p0041): đặt mỗi số về đúng vị trí để tìm số dương nhỏ nhất bị thiếu.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): chỉ có một số trùng nhưng không được sửa mảng, cần ý tưởng chu trình của Floyd.
- [645. Set Mismatch](#p0645): vừa tìm số trùng vừa tìm số thiếu.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Hash Table, Sorting)

---

## <a id="p0447"></a>447. Number of Boomerangs

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-boomerangs/) · [Lời giải 4 ngôn ngữ](../../medium/0447-number-of-boomerangs/)

### Bài toán hỏi gì

Cho các điểm phân biệt trên mặt phẳng, đếm số bộ ba **có thứ tự** `(i, j, k)` sao cho khoảng cách từ `i` tới `j` bằng khoảng cách từ `i` tới `k`. Đổi chỗ `j` và `k` được tính là một bộ khác.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba, O(n³). Với vài trăm điểm vẫn tạm được, nhưng lãng phí.
- **Điểm nào là "trung tâm" của bài?** Điểm `i`: nó là đỉnh mà hai cạnh bằng nhau cùng xuất phát. Khi **cố định `i`**, câu hỏi không còn là "bộ ba" nữa mà là: *có bao nhiêu cặp điểm khác cùng nằm trên một đường tròn tâm `i`?*
- Câu hỏi "bao nhiêu điểm có cùng khoảng cách" là câu hỏi **nhóm theo khóa**, việc của **bảng băm đếm tần suất**: khóa là khoảng cách, giá trị là số điểm.
- Nếu một nhóm có `c` điểm, số cặp **có thứ tự** chọn từ nhóm là `c · (c - 1)` (chọn `j` có `c` cách, `k` còn `c - 1` cách). Không cần liệt kê từng cặp.
- **Tránh số thực:** so sánh **bình phương khoảng cách** `dx² + dy²`, luôn là số nguyên, nên không có sai số làm tròn.
- Bản thân `i` rơi vào nhóm khoảng cách 0 một mình (các điểm phân biệt), góp `1 · 0 = 0`, nên không cần xử lý riêng.

### Kiến thức cần có trước

- Bảng băm đếm tần suất ([1. Two Sum](#p0001), [49. Group Anagrams](#p0049)).
- Tổ hợp cơ bản: số cặp có thứ tự từ `c` phần tử là `c(c - 1)`.
- Khoảng cách Euclid và mẹo dùng bình phương để giữ số nguyên.

### Ý tưởng và sơ đồ

Năm điểm: tâm `O = (0,0)` và bốn điểm `(±1, 0)`, `(0, ±1)`. Lấy `O` làm điểm cố định:

```mermaid
flowchart LR
    O["Điểm cố định O = (0,0)"] --> G0["khoảng cách² = 0: {O}<br/>c = 1 → 0 bộ"]
    O --> G1["khoảng cách² = 1: 4 điểm<br/>c = 4 → 4 · 3 = 12 bộ"]
```

Với mỗi điểm ngoài, ví dụ `(1, 0)`: khoảng cách² tới `O` là 1, tới `(-1, 0)` là 4, tới `(0, 1)` và `(0, -1)` đều là 2, nên nhóm "2" góp `2 · 1 = 2`. Bốn điểm ngoài góp 8, tổng cộng 20.

Quy trình cho mỗi điểm cố định:

```mermaid
flowchart TD
    A["Chọn điểm cố định a"] --> B["Xóa bảng đếm"]
    B --> C["Với mọi điểm b: d = (ax-bx)² + (ay-by)²<br/>count[d] += 1"]
    C --> D["total += c · (c - 1) cho mọi c trong bảng"]
    D --> E{"Còn điểm cố định?"}
    E -- "Có" --> A
    E -- "Không" --> R(["Trả về total"])
```

### Các bước giải

1. `total = 0`.
2. Với mỗi điểm `a`: tạo bảng băm `count` rỗng; với mỗi điểm `b`, tăng `count[khoảng cách² (a, b)]`.
3. Cộng `c · (c - 1)` cho mọi giá trị `c` trong `count` vào `total`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi điểm cố định quét qua mọi điểm còn lại.
- **Bộ nhớ:** O(n) cho bảng đếm của một điểm cố định.

### Sau bài này bạn nên biết

- **Cố định một phần tử "đặc biệt"** để biến bài đếm bộ ba thành bài đếm cặp, rồi bài đếm cặp thành bài đếm nhóm.
- Đếm cặp trong nhóm bằng công thức (`c(c-1)` có thứ tự, `c(c-1)/2` không thứ tự) thay vì vòng lặp lồng.
- Trong hình học tính toán, hãy giữ mọi thứ là **số nguyên** khi có thể (bình phương khoảng cách, tích chéo) để tránh sai số.
- Đọc kỹ "có thứ tự hay không": nhân hay không nhân 2 là lỗi thường gặp.

### Bài nâng cao gợi ý

- [149. Max Points on a Line](05-toan-va-bit.md#p0149): cũng cố định một điểm rồi nhóm các điểm khác bằng bảng băm, nhưng khóa là **độ dốc** (cần chuẩn hóa phân số).
- [454. 4Sum II](#p0454): một bài "đếm bằng bảng băm" khác, ghép hai nửa bằng khóa là tổng.
- [2001. Number of Pairs of Interchangeable Rectangles](#p2001): nhóm theo một khóa tỉ lệ rồi đếm cặp trong mỗi nhóm.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Hash Table, Math)
- [268. Missing Number](#p0268) (Array, Hash Table, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Array, Hash Table, Math)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Array, Hash Table, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Hash Table, Math)
- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523) (Array, Hash Table, Math)

---

## <a id="p0448"></a>448. Find All Numbers Disappeared in an Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/0448-find-all-numbers-disappeared-in-an-array/)

### Bài toán hỏi gì

Một mảng dài `n` chỉ chứa các giá trị từ 1 tới `n`, có giá trị lặp lại nên chắc chắn có giá trị bị thiếu. Liệt kê (theo thứ tự tăng dần) mọi giá trị trong đoạn `1..n` không xuất hiện, lý tưởng là không dùng thêm bộ nhớ ngoài kết quả.

### Cách nghĩ

- **Cách hiển nhiên:** cho mọi phần tử vào một tập hợp (hoặc mảng đánh dấu `seen` dài `n`), rồi duyệt `1..n` tìm giá trị chưa có. O(n) thời gian nhưng O(n) bộ nhớ phụ.
- **Câu hỏi then chốt:** mảng đánh dấu `seen` có `n` ô, đánh chỉ số theo giá trị. Mảng đầu vào **cũng** có đúng `n` ô, và mọi giá trị đều là một chỉ số hợp lệ (trừ 1). Có thể **mượn chính mảng đầu vào** làm `seen` không?
- Muốn mượn thì phải ghi thêm một bit thông tin vào mỗi ô **mà không làm mất** giá trị đang nằm ở đó (vì ta còn cần đọc nó). Mọi giá trị đều dương, nên **dấu** là một bit còn trống: đổi ô thành số âm nghĩa là "đã thấy", còn `abs` vẫn trả lại giá trị gốc.
- Sau một lượt đánh dấu, ô nào **vẫn dương** là ô chưa ai chỉ tới, và chỉ số + 1 của nó là giá trị bị thiếu. Thứ tự tăng dần có sẵn vì ta quét chỉ số từ nhỏ tới lớn.

### Kiến thức cần có trước

- Mảng và chỉ số, quan hệ "giá trị ↔ chỉ số" khi giá trị nằm trong `1..n`.
- Ý tưởng dùng tập hợp để đánh dấu đã thấy ([217. Contains Duplicate](#p0217)).
- Bài cùng họ dùng hoán đổi tại chỗ: [41. First Missing Positive](#p0041).

### Ý tưởng và sơ đồ

Mỗi giá trị `v` "chỉ" vào ô `v - 1` và lật dấu ô đó (chỉ lật một lần):

```mermaid
flowchart LR
    V["Đọc x tại vị trí bất kỳ"] --> I["i = |x| - 1"]
    I --> Q{"nums[i] > 0?"}
    Q -- "Có" --> F["nums[i] = -nums[i]<br/>(đánh dấu: giá trị i+1 đã xuất hiện)"]
    Q -- "Không" --> S["Đã đánh dấu rồi, bỏ qua<br/>(giá trị lặp lại)"]
```

Lần theo `[4, 3, 2, 7, 8, 2, 3, 1]` (n = 8):

```mermaid
flowchart TD
    A["Ban đầu: 4 3 2 7 8 2 3 1"] --> B["Đọc 4, 3, 2, 7: lật ô 3, 2, 1, 6<br/>4 -3 -2 -7 8 2 -3 1"]
    B --> C["Đọc 8, 2, 3, 1: lật ô 7, (1 đã âm), (2 đã âm), 0<br/>-4 -3 -2 -7 8 2 -3 -1"]
    C --> D["Ô còn dương: chỉ số 4 và 5"]
    D --> R(["Thiếu: 5 và 6"])
```

### Các bước giải

1. Với mỗi phần tử `x`: tính `i = |x| - 1`; nếu `nums[i] > 0` thì đổi thành `-nums[i]`.
2. Duyệt `i` từ 0 tới `n - 1`; nếu `nums[i] > 0` thì thêm `i + 1` vào kết quả.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét.
- **Bộ nhớ:** O(1) ngoài mảng kết quả (đầu vào bị sửa đổi).

### Sau bài này bạn nên biết

- Khi giá trị nằm trong `1..n`, **mảng đầu vào có thể làm bảng băm** của chính nó: chỉ số = giá trị - 1.
- Đánh dấu bằng **dấu âm** chỉ an toàn khi mọi giá trị dương; luôn đọc lại giá trị bằng `abs` vì ô có thể đã bị lật.
- Một biến thể khác là cộng thêm `n` vào ô (rồi đọc bằng `% n`); hãy chọn cách mã hóa không phá hủy thông tin còn cần.
- Đánh đổi: thuật toán sửa đầu vào. Nếu người gọi cần mảng nguyên vẹn, hãy lật dấu ngược lại sau khi xong.

### Bài nâng cao gợi ý

- [442. Find All Duplicates in an Array](#p0442): cùng kỹ thuật lật dấu, nhưng thu những giá trị gặp ô **đã âm**.
- [41. First Missing Positive](#p0041): tìm số dương nhỏ nhất bị thiếu, giá trị không còn gọn trong `1..n`, cần đặt mỗi số về đúng ô của nó.
- [645. Set Mismatch](#p0645): một số bị lặp và một số bị thiếu cùng lúc, giải được bằng đúng mẹo này.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): không được sửa mảng, phải chuyển sang tìm chu trình hoặc tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p0454"></a>454. 4Sum II

**Độ khó:** Trung bình · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/4sum-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0454-4sum-ii/)

### Bài toán hỏi gì

Cho bốn mảng cùng độ dài `n`. Đếm số bộ chỉ số `(i, j, k, l)`, mỗi chỉ số lấy từ một mảng, sao cho tổng bốn giá trị tương ứng bằng 0.

### Cách nghĩ

- **Ngây thơ:** bốn vòng lặp lồng nhau, O(n⁴). Với `n = 200` là 1,6 tỉ bộ, quá chậm.
- **Bớt một vòng:** cố định ba phần tử, tra phần tử thứ tư trong bảng băm: O(n³). Vẫn chậm.
- **Câu hỏi then chốt:** đẳng thức `a + b + c + d = 0` có thể **tách đôi** không? Có: `a + b = -(c + d)`. Hai vế độc lập với nhau, mỗi vế chỉ có `n²` khả năng. Đây là kỹ thuật **gặp nhau ở giữa** (meet in the middle): thay vì duyệt `n⁴` tổ hợp, duyệt hai nửa `n²` rồi ghép chúng bằng tra cứu.
- Ghép bằng gì? Đây chính là bài [1. Two Sum](#p0001) ("tìm phần bù") nhưng trên **tổng cặp**: đếm mọi tổng `a + b` vào bảng băm, rồi với mỗi `c + d` tra xem `-(c + d)` xuất hiện bao nhiêu lần.
- Phải **đếm** chứ không chỉ "có hay không": các cặp chỉ số khác nhau cho cùng một tổng là những bộ khác nhau.
- Đề chỉ hỏi **số lượng**, không cần liệt kê, nên không cần lo chuyện trùng lặp như ở [18. 4Sum](02-hai-con-tro.md#p0018).

### Kiến thức cần có trước

- Bảng băm và mẫu "phần bù" ([1. Two Sum](#p0001)).
- Đếm tần suất bằng bảng băm.
- Họ bài k-Sum ([15. 3Sum](02-hai-con-tro.md#p0015), [18. 4Sum](02-hai-con-tro.md#p0018)) để so sánh cách tiếp cận.

### Ý tưởng và sơ đồ

Hai nửa độc lập, ghép bằng bảng băm:

```mermaid
flowchart LR
    subgraph H1["Nửa đầu: nums1, nums2"]
        A["mọi a + b<br/>(n² tổng)"] --> M["pairSums: tổng → số lần"]
    end
    subgraph H2["Nửa sau: nums3, nums4"]
        C["mọi c + d<br/>(n² tổng)"]
    end
    C -- "tra -(c + d)" --> M
    M --> R["total += pairSums[-(c + d)]"]
```

Ví dụ `nums1 = [1, 2]`, `nums2 = [-2, -1]`, `nums3 = [-1, 2]`, `nums4 = [0, 2]`:

```mermaid
flowchart TD
    P["Tổng nửa đầu: 1-2 = -1, 1-1 = 0, 2-2 = 0, 2-1 = 1<br/>pairSums = {-1: 1, 0: 2, 1: 1}"] --> Q["Nửa sau: -1+0 = -1 cần 1 → 1<br/>-1+2 = 1 cần -1 → 1<br/>2+0 = 2 cần -2 → 0<br/>2+2 = 4 cần -4 → 0"]
    Q --> R(["Kết quả: 2"])
```

### Các bước giải

1. Với mọi `a` trong `nums1` và `b` trong `nums2`, tăng `pairSums[a + b]`.
2. Với mọi `c` trong `nums3` và `d` trong `nums4`, cộng `pairSums[-(c + d)]` (mặc định 0) vào `total`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n²) cho mỗi nửa.
- **Bộ nhớ:** O(n²) cho bảng băm các tổng cặp.

### Sau bài này bạn nên biết

- **Gặp nhau ở giữa:** chia bài toán thành hai nửa độc lập, liệt kê mỗi nửa, ghép bằng tra cứu; độ phức tạp từ `N` xuống khoảng `√N` mỗi nửa.
- Mẫu "phần bù" của [1. Two Sum](#p0001) áp dụng được trên **bất kỳ đại lượng tổng hợp nào** (tổng cặp, tổng tiền tố...), không chỉ phần tử đơn.
- Đếm bộ chỉ số (bài này) và liệt kê bộ giá trị khác nhau ([18. 4Sum](02-hai-con-tro.md#p0018)) là hai bài khác hẳn: cái đầu dùng bảng đếm, cái sau cần sắp xếp và khử trùng.
- Đánh đổi bộ nhớ O(n²) lấy thời gian; với `n` vài trăm thì hoàn toàn chấp nhận được.

### Bài nâng cao gợi ý

- [18. 4Sum](02-hai-con-tro.md#p0018): liệt kê các bộ bốn giá trị khác nhau trong **một** mảng, cần sắp xếp và hai con trỏ.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): mẫu "phần bù trong bảng đếm" áp dụng lên tổng tiền tố.
- [1. Two Sum](#p0001): bài gốc của mẫu phần bù.
- [1755. Closest Subsequence Sum](10-quy-hoach-dong.md#p1755): gặp nhau ở giữa ở mức tập con, liệt kê 2^(n/2) tổng mỗi nửa.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p0485"></a>485. Max Consecutive Ones

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/max-consecutive-ones/) · [Lời giải 4 ngôn ngữ](../../easy/0485-max-consecutive-ones/)

### Bài toán hỏi gì

Cho một mảng chỉ gồm 0 và 1, tìm độ dài đoạn liên tiếp dài nhất toàn số 1.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí bắt đầu, đi sang phải đếm số 1 liên tiếp. Trường hợp xấu (toàn số 1) mất O(n²).
- **Nhận xét:** độ dài đoạn số 1 **kết thúc tại vị trí `i`** chỉ phụ thuộc vào vị trí `i - 1`: nếu `nums[i] = 1` thì bằng độ dài trước đó cộng 1, ngược lại về 0.
- Vậy chỉ cần một biến `run` mang thông tin "đoạn hiện tại dài bao nhiêu", và một biến `best` nhớ giá trị lớn nhất từng thấy. Đây là dạng đơn giản nhất của tư duy **trạng thái kết thúc tại i**, cùng gốc với thuật toán Kadane.

### Kiến thức cần có trước

- Duyệt mảng một lượt và cập nhật giá trị lớn nhất.

### Ý tưởng và sơ đồ

Với `nums = [1, 1, 0, 1, 1, 1]`:

```mermaid
flowchart LR
    A["1: run=1<br/>best=1"] --> B["1: run=2<br/>best=2"]
    B --> C["0: run=0<br/>best=2"]
    C --> D["1: run=1<br/>best=2"]
    D --> E["1: run=2<br/>best=2"]
    E --> F["1: run=3<br/>best=3"]
    F --> R(["Trả về 3"])
```

Quy tắc ở mỗi phần tử rất gọn: gặp 1 thì nối dài, gặp 0 thì cắt đứt.

### Các bước giải

1. Khởi tạo `best = 0`, `run = 0`.
2. Duyệt từng phần tử `x`: nếu `x = 1` thì `run += 1`, ngược lại `run = 0`.
3. Cập nhật `best = max(best, run)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"đoạn kết thúc tại i"**: giữ trạng thái của đoạn đang mở thay vì xét lại mọi đoạn.
- Cập nhật `best` **sau mỗi phần tử** (không chỉ khi gặp 0), nếu không sẽ bỏ sót đoạn nằm ở cuối mảng.
- Khi được phép "lật" một số số 0, bài toán trở thành cửa sổ trượt.

### Bài nâng cao gợi ý

- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): được đổi tối đa `k` số 0, giải bằng cửa sổ trượt.
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): cùng tư duy "trạng thái kết thúc tại i" nhưng với tổng lớn nhất.
- [674. Longest Continuous Increasing Subsequence](12-ma-tran-khoang-mo-phong.md#p0674): đếm đoạn liên tiếp với điều kiện so sánh thay vì giá trị cố định.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p0500"></a>500. Keyboard Row

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/keyboard-row/) · [Lời giải 4 ngôn ngữ](../../easy/0500-keyboard-row/)

### Bài toán hỏi gì

Cho danh sách từ, trả về những từ có thể gõ chỉ bằng các chữ cái của **một hàng phím** trên bàn phím QWERTY (không phân biệt hoa thường). Thứ tự kết quả tùy ý.

### Cách nghĩ

- **Ngây thơ:** với mỗi từ, lần lượt thử từng hàng phím và kiểm tra mọi chữ có nằm trong chuỗi hàng đó không. Mỗi phép "nằm trong chuỗi" tốn thêm O(10), vẫn chạy được nhưng vụng.
- **Đảo chiều câu hỏi:** thay vì hỏi "hàng này có chứa chữ này không", hãy hỏi "**chữ này thuộc hàng nào**". Lập sẵn bảng 26 chữ cái → số hàng (0, 1, 2).
- Một từ hợp lệ khi mọi chữ (đã đổi về chữ thường) cho **cùng một số hàng**, tức tập số hàng của nó có đúng một phần tử.

### Kiến thức cần có trước

- Bảng băm / mảng 26 phần tử ánh xạ ký tự.
- Đổi chữ hoa thành chữ thường.

### Ý tưởng và sơ đồ

Với `["Hello", "Alaska", "Dad", "Peace"]`:

```mermaid
flowchart TD
    H["Hello → h:1, e:0, l:1, o:0<br/>hàng {0, 1}"] --> X1["loại"]
    A["Alaska → a,l,s,k đều hàng 1<br/>hàng {1}"] --> K1["giữ"]
    D["Dad → d, a đều hàng 1<br/>hàng {1}"] --> K2["giữ"]
    P["Peace → p:0, e:0, a:1, c:2<br/>hàng {0, 1, 2}"] --> X2["loại"]
    K1 --> R(["[Alaska, Dad]"])
    K2 --> R
```

### Các bước giải

1. Ánh xạ mỗi chữ của `qwertyuiop`, `asdfghjkl`, `zxcvbnm` tới 0, 1, 2.
2. Với mỗi từ, đổi về chữ thường và gom tập số hàng của các chữ.
3. Giữ từ nếu tập chỉ có một phần tử.

### Độ phức tạp

- **Thời gian:** O(tổng số chữ cái của mọi từ).
- **Bộ nhớ:** O(1) cho bảng 26 chữ, cộng kết quả.

### Sau bài này bạn nên biết

- **Tiền xử lý** một bảng tra cứu nhỏ thường gọn hơn kiểm tra lặp đi lặp lại.
- Đảo chiều câu hỏi ("chữ thuộc nhóm nào" thay vì "nhóm có chứa chữ không") là mẹo hay khi phân loại.
- Nhớ chuẩn hóa chữ hoa / thường trước khi tra.

### Bài nâng cao gợi ý

- [242. Valid Anagram](#p0242): đếm tần suất ký tự bằng mảng 26 phần tử.
- [1160. Find Words That Can Be Formed by Characters](#p1160): kiểm tra từ có gõ được từ một kho chữ cái, dùng bảng đếm.
- [771. Jewels and Stones](#p0771): tra cứu tập ký tự bằng bảng băm.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)
- [599. Minimum Index Sum of Two Lists](#p0599) (Array, Hash Table, String)

---

## <a id="p0506"></a>506. Relative Ranks

**Độ khó:** Dễ · **Tag:** Array, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/relative-ranks/) · [Lời giải 4 ngôn ngữ](../../easy/0506-relative-ranks/)

### Bài toán hỏi gì

Mỗi vận động viên có một điểm số riêng (không trùng). Hãy trả về thứ hạng của từng người **theo thứ tự ban đầu**: ba người đứng đầu nhận chuỗi "Gold Medal", "Silver Medal", "Bronze Medal", những người còn lại nhận số thứ hạng dưới dạng chuỗi.

### Cách nghĩ

- **Ngây thơ:** với mỗi người, đếm xem có bao nhiêu người điểm cao hơn; thứ hạng là số đó cộng 1. O(n²).
- **Sắp xếp điểm** cho ngay thứ hạng, nhưng có một vấn đề: sau khi sắp xếp ta **không còn biết điểm đó của ai**.
- **Câu hỏi mở khóa:** *làm sao sắp xếp mà vẫn giữ được danh tính?* Sắp xếp **chỉ số** theo điểm, chứ không sắp xếp điểm. Phần tử thứ `p` trong danh sách chỉ số đã sắp xếp là người đứng hạng `p + 1`, và ta ghi nhãn thẳng vào `result[chỉ số]`.
- Max-heap cũng cho ra thứ tự đó, từng người một, nhưng một lần sắp xếp là đủ và gọn hơn.

### Kiến thức cần có trước

- Sắp xếp với hàm so sánh / khóa tùy chỉnh.
- Ý tưởng "sắp xếp chỉ số" (argsort) để giữ liên kết với vị trí ban đầu.

### Ý tưởng và sơ đồ

Với `score = [10, 3, 8, 9, 4]`:

```mermaid
flowchart LR
    A["chỉ số: 0,1,2,3,4<br/>điểm: 10,3,8,9,4"] --> B["sắp chỉ số theo điểm giảm<br/>0,3,2,4,1"]
    B --> C["hạng 1: người 0 → Gold<br/>hạng 2: người 3 → Silver<br/>hạng 3: người 2 → Bronze<br/>hạng 4: người 4 → '4'<br/>hạng 5: người 1 → '5'"]
    C --> R(["['Gold Medal','5',<br/>'Bronze Medal','Silver Medal','4']"])
```

Ý chính là **hai chiều ánh xạ**: danh sách đã sắp xếp đi từ *hạng → người*, còn mảng kết quả lưu *người → hạng*. Ghi `result[order[p]] = nhãn(p)` chính là đảo chiều ánh xạ đó.

### Các bước giải

1. Tạo danh sách chỉ số `0..n-1`, sắp xếp theo điểm giảm dần.
2. Duyệt danh sách đã sắp xếp; với vị trí `p` và người `i`: nếu `p < 3` thì `result[i]` là tên huy chương tương ứng, ngược lại là chuỗi `p + 1`.
3. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho danh sách chỉ số và kết quả.

### Sau bài này bạn nên biết

- Mẫu **argsort**: khi cần kết quả theo thứ tự ban đầu nhưng phải xử lý theo thứ tự sắp xếp, hãy sắp xếp chỉ số.
- Đảo ánh xạ "hạng → người" thành "người → hạng" chỉ bằng một phép gán vào mảng.
- Trong JS, `sort` mặc định so sánh như chuỗi: luôn truyền hàm so sánh số `(a, b) => score[b] - score[a]`.
- Nếu điểm có thể trùng, phải hỏi lại đề: hai người cùng điểm có cùng hạng không? (bài này đảm bảo không trùng).

### Bài nâng cao gợi ý

- [1331. Rank Transform of an Array](#p1331): gán hạng có xử lý giá trị trùng.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): chỉ cần một thứ hạng, có thể dùng heap hoặc chọn nhanh.
- [347. Top K Frequent Elements](#p0347): sắp xếp/heap theo tần suất thay vì theo giá trị.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Heap (Priority Queue), Sorting)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Heap (Priority Queue), Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue), Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Heap (Priority Queue), Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Sorting)
- [502. IPO](11-tham-lam.md#p0502) (Array, Heap (Priority Queue), Sorting)

---

## <a id="p0532"></a>532. K-diff Pairs in an Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/k-diff-pairs-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/0532-k-diff-pairs-in-an-array/)

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k >= 0`, đếm xem có bao nhiêu cặp **giá trị khác nhau** `(a, b)`, lấy từ hai vị trí khác nhau trong mảng, có hiệu tuyệt đối đúng bằng `k`. Hai cặp có cùng giá trị chỉ tính một lần.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, tính `|nums[i] - nums[j]|`, rồi bỏ cặp trùng bằng một tập hợp các cặp đã đếm. O(n²) thời gian và rắc rối khi khử trùng.
- **Nhận xét 1:** đề đếm theo **giá trị**, không theo vị trí. Vậy vị trí không quan trọng, chỉ cần biết "giá trị nào có mặt, và có mặt mấy lần". Một bảng đếm tần suất là đủ thông tin.
- **Nhận xét 2:** để không đếm một cặp hai lần, hãy **đặt tên cặp theo giá trị nhỏ hơn**. Nếu nhỏ hơn là `x` thì lớn hơn bắt buộc là `x + k`. Câu hỏi trở thành: "với mỗi giá trị phân biệt `x`, `x + k` có trong bảng không?" Đây chính là mẫu "phần bù" của [1. Two Sum](#p0001), nhưng trên tập giá trị phân biệt.
- **Trường hợp đặc biệt `k = 0`:** cặp là `(x, x)`, mà `x + 0 = x` luôn "có trong bảng". Phải đổi điều kiện thành "`x` xuất hiện ít nhất hai lần". Đây là cái bẫy khiến nhiều lời giải sai.
- Cách khác: sắp xếp rồi dùng hai con trỏ, O(n log n). Bảng băm cho O(n) và code ngắn hơn.

### Kiến thức cần có trước

- Bảng băm và bảng đếm tần suất (`Counter`, `Map`, `Dictionary`).
- Mẫu "phần bù" trong [1. Two Sum](#p0001).
- Kỹ thuật khử trùng bằng cách chọn một đại diện chuẩn (ở đây: phần tử nhỏ hơn của cặp).

### Ý tưởng và sơ đồ

Với `nums = [3, 1, 4, 1, 5]`, `k = 2`, bảng đếm là `{3:1, 1:2, 4:1, 5:1}`. Duyệt từng giá trị phân biệt:

```mermaid
flowchart LR
    C["Bảng đếm<br/>1:2, 3:1, 4:1, 5:1"] --> A["x = 1<br/>có 3? có → cặp (1,3)"]
    A --> B["x = 3<br/>có 5? có → cặp (3,5)"]
    B --> D["x = 4<br/>có 6? không"]
    D --> E["x = 5<br/>có 7? không"]
    E --> R(["Kết quả: 2"])
```

Số `1` xuất hiện hai lần nhưng chỉ được xét một lần, nên cặp `(1, 3)` không bị đếm đôi. Quyết định tại mỗi giá trị phụ thuộc vào `k`:

```mermaid
flowchart TD
    X["Giá trị phân biệt x, tần suất c"] --> Q{"k = 0?"}
    Q -- "Có" --> Z{"c >= 2?"}
    Z -- "Có" --> P["Đếm 1 cặp (x, x)"]
    Z -- "Không" --> S["Bỏ qua"]
    Q -- "Không" --> H{"x + k có trong bảng?"}
    H -- "Có" --> P2["Đếm 1 cặp (x, x + k)"]
    H -- "Không" --> S
```

### Các bước giải

1. Đếm tần suất mọi giá trị vào bảng băm.
2. Nếu `k = 0`: đếm số giá trị có tần suất từ 2 trở lên.
3. Nếu `k > 0`: đếm số giá trị phân biệt `x` sao cho `x + k` có trong bảng.
4. Trả về số đếm được.

### Độ phức tạp

- **Thời gian:** O(n), một lượt dựng bảng và một lượt duyệt các khóa.
- **Bộ nhớ:** O(n) cho bảng đếm.

### Sau bài này bạn nên biết

- Khi đề đếm "cặp phân biệt theo giá trị", hãy chuyển sang làm việc trên **tập giá trị phân biệt**, vấn đề trùng lặp tự biến mất.
- Chọn một **đại diện chuẩn** cho mỗi cặp (phần tử nhỏ hơn) để mỗi cặp được đếm đúng một lần.
- Luôn kiểm tra riêng giá trị biên của tham số: `k = 0` làm thay đổi ý nghĩa của điều kiện.
- Chỉ tìm `x + k`, không tìm thêm `x - k`, nếu không sẽ đếm mỗi cặp hai lần.

### Bài nâng cao gợi ý

- [2006. Count Number of Pairs With Absolute Difference K](#p2006): cùng hiệu `k` nhưng đếm theo cặp chỉ số, nên phải nhân tần suất.
- [1679. Max Number of K-Sum Pairs](#p1679): ghép cặp theo tổng, mỗi phần tử dùng một lần.
- [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167): phiên bản hai con trỏ trên mảng đã sắp xếp.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](#p0349) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](#p0350) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [1346. Check If N and Its Double Exist](#p1346) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [268. Missing Number](#p0268) (Array, Binary Search, Hash Table, Sorting)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p0554"></a>554. Brick Wall

**Độ khó:** Trung bình · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/brick-wall/) · [Lời giải 4 ngôn ngữ](../../medium/0554-brick-wall/)

### Bài toán hỏi gì

Một bức tường gồm nhiều hàng gạch, các hàng có cùng tổng chiều rộng nhưng gạch dài ngắn khác nhau. Kẻ một đường thẳng đứng từ trên xuống dưới (không được trùng hai mép ngoài của tường) sao cho số viên gạch bị cắt là ít nhất; trả về con số đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí `x` từ 1 đến chiều rộng tường, với mỗi `x` đếm số hàng bị cắt. Chiều rộng có thể cỡ hàng tỷ, không thể duyệt từng vị trí.
- **Đảo ngược câu hỏi:** thay vì đếm gạch **bị cắt**, hãy đếm hàng **không bị cắt**. Đường thẳng đi qua một hàng mà không cắt gạch khi và chỉ khi nó đi đúng vào **khe** giữa hai viên gạch của hàng đó.
- Vậy chỉ những vị trí có khe mới đáng xét. Vị trí nào có **nhiều khe nhất** (tính trên mọi hàng) là vị trí tốt nhất, và số gạch bị cắt là `số hàng - số khe tại đó`.
- Vị trí khe của một hàng là **tổng tiền tố** độ rộng gạch (bỏ viên cuối vì khe cuối là mép tường). Đếm tần suất bằng bảng băm, giống bài [1. Two Sum](#p0001) nhưng đếm thay vì tra.

### Kiến thức cần có trước

- Tổng tiền tố trên một mảng.
- Bảng băm đếm tần suất (`dict`, `Map`, `Dictionary`).

### Ý tưởng và sơ đồ

Ví dụ ba hàng `[1,2,2,1]`, `[3,1,2]`, `[1,3,2]` (tường rộng 6). Các khe của từng hàng:

```mermaid
flowchart LR
    R1["Hàng 1: gạch 1,2,2,1<br/>khe tại 1, 3, 5"] --> M["Bảng đếm khe<br/>1 → 2<br/>3 → 2<br/>4 → 2<br/>5 → 1"]
    R2["Hàng 2: gạch 3,1,2<br/>khe tại 3, 4"] --> M
    R3["Hàng 3: gạch 1,3,2<br/>khe tại 1, 4"] --> M
    M --> B(["best = 2<br/>cắt 3 - 2 = 1 viên"])
```

Khe phổ biến nhất xuất hiện ở 2 trong 3 hàng (có ba vị trí hòa nhau: 1, 3 và 4), nên đường thẳng tốt nhất chỉ cắt 1 viên. Khe tại 6 là mép phải của tường nên không được tính.

Quy trình xử lý từng viên gạch:

```mermaid
flowchart TD
    A["Lấy hàng tiếp theo, pos = 0"] --> B{"Còn gạch, trừ viên cuối?"}
    B -- "Có" --> C["pos += độ rộng<br/>edges[pos] += 1<br/>cập nhật best"]
    C --> B
    B -- "Không" --> D{"Còn hàng?"}
    D -- "Có" --> A
    D -- "Không" --> E(["Trả về số hàng - best"])
```

### Các bước giải

1. Tạo bảng băm `edges` (vị trí → số hàng có khe tại đó), `best = 0`.
2. Với mỗi hàng, cộng dồn độ rộng các viên trừ viên cuối; mỗi tổng là một khe, tăng `edges[pos]` và cập nhật `best`.
3. Trả về `số hàng - best`. Nếu không hàng nào có khe bên trong, `best = 0` và đường thẳng cắt mọi hàng.

### Độ phức tạp

- **Thời gian:** O(tổng số viên gạch).
- **Bộ nhớ:** O(số vị trí khe khác nhau).

### Sau bài này bạn nên biết

- Mẹo **đếm phần bù**: "ít bị cắt nhất" tương đương "nhiều khe trùng nhất", và đếm cái sau dễ hơn nhiều.
- Khi miền giá trị quá rộng để duyệt, chỉ xét những **điểm sự kiện** thật sự xuất hiện trong dữ liệu.
- Nhớ bỏ khe cuối của mỗi hàng; quên điều này sẽ cho đáp án 0 sai.
- Tổng độ rộng một hàng vừa với số nguyên 32 bit, nên tổng tiền tố trong một hàng không tràn.

### Bài nâng cao gợi ý

- [149. Max Points on a Line](05-toan-va-bit.md#p0149): tìm đường thẳng đi qua nhiều điểm nhất, cũng là "đếm khóa phổ biến nhất" bằng bảng băm.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): kết hợp tổng tiền tố với bảng băm đếm tần suất.
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525): tổng tiền tố cộng bảng băm, khóa là giá trị tiền tố.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p0565"></a>565. Array Nesting

**Độ khó:** Trung bình · **Tag:** Array, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/array-nesting/) · [Lời giải 4 ngôn ngữ](../../medium/0565-array-nesting/)

### Bài toán hỏi gì

Mảng `nums` là một hoán vị của `0..n-1`. Bắt đầu từ một chỉ số, liên tục nhảy đến chỉ số được ghi tại vị trí hiện tại, thu thập các giá trị gặp được cho đến khi sắp lặp lại. Tìm số giá trị lớn nhất thu được khi chọn điểm xuất phát tốt nhất.

### Cách nghĩ

- **Ngây thơ:** từ mỗi chỉ số, đi theo chuỗi nhảy và đếm. Mỗi lần đi tốn đến O(n), tổng O(n²).
- **Câu hỏi then chốt:** phép nhảy `i → nums[i]` có cấu trúc gì? Vì `nums` là hoán vị, mỗi chỉ số có **đúng một** mũi tên đi ra và **đúng một** mũi tên đi vào. Đồ thị như vậy luôn tách thành các **chu trình rời nhau**.
- Xuất phát từ bất kỳ điểm nào trên một chu trình đều đi hết đúng chu trình đó. Vậy đáp án là **độ dài chu trình dài nhất**.
- Hệ quả quan trọng: khi đã đi qua một chu trình, mọi chỉ số trên đó đã có câu trả lời. Đánh dấu chúng và **không bao giờ đi lại**. Mỗi chỉ số chỉ bị thăm một lần, tổng O(n).

### Kiến thức cần có trước

- Hoán vị và phân tích hoán vị thành chu trình.
- Duyệt đồ thị với mảng đánh dấu `visited`.

### Ý tưởng và sơ đồ

Với `nums = [5, 4, 0, 3, 1, 6, 2]`, các mũi tên `i → nums[i]` tạo ra ba chu trình:

```mermaid
flowchart LR
    I0["0"] --> I5["5"] --> I6["6"] --> I2["2"] --> I0
    I1["1"] --> I4["4"] --> I1
    I3["3"] --> I3
```

Chu trình dài nhất là `0 → 5 → 6 → 2`, dài 4, nên đáp án là 4.

Vòng lặp chính bỏ qua mọi chỉ số đã thuộc một chu trình đã biết:

```mermaid
flowchart TD
    S["Lấy chỉ số start tiếp theo"] --> Q{"start đã thăm?"}
    Q -- "Có" --> S
    Q -- "Không" --> W["Đi theo i = nums[i]<br/>đánh dấu và đếm<br/>đến khi gặp chỉ số đã thăm"]
    W --> U["best = max(best, độ dài)"]
    U --> S
```

### Các bước giải

1. Tạo mảng `visited` toàn `false`, `best = 0`.
2. Với mỗi `start`, đặt `i = start`, `length = 0`.
3. Khi `visited[i]` còn `false`: đánh dấu, nhảy `i = nums[i]`, tăng `length`.
4. Cập nhật `best = max(best, length)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được đánh dấu đúng một lần.
- **Bộ nhớ:** O(n) cho `visited`. Có thể đánh dấu ngay trong `nums` để đạt O(1), nhưng sẽ làm hỏng đầu vào.

### Sau bài này bạn nên biết

- **Hoán vị = tập các chu trình rời nhau.** Nhận ra cấu trúc này giúp giải nhiều bài về mảng chỉ số.
- Mẫu "đánh dấu để không xử lý lại": khi kết quả của cả một nhóm phần tử được biết cùng lúc.
- Mảng mà giá trị là chỉ số có thể xem như **đồ thị hàm** (mỗi đỉnh một cạnh ra); với hoán vị thì đồ thị chỉ toàn chu trình.

### Bài nâng cao gợi ý

- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): mảng giá trị-là-chỉ-số nhưng không phải hoán vị, có "đuôi" dẫn vào chu trình; dùng thuật toán rùa và thỏ.
- [41. First Missing Positive](#p0041): đưa mỗi số về đúng vị trí của nó bằng cách đổi chỗ theo chu trình.
- [442. Find All Duplicates in an Array](#p0442): đánh dấu ngay trong mảng bằng dấu âm.
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): tìm điểm vào chu trình trên danh sách liên kết, cùng tư duy đồ thị hàm.

### Bài liên quan (cùng tag)

- [79. Word Search](09-quay-lui.md#p0079) (Array, Depth-First Search)
- [130. Surrounded Regions](14-do-thi-bfs-dfs.md#p0130) (Array, Depth-First Search)
- [200. Number of Islands](14-do-thi-bfs-dfs.md#p0200) (Array, Depth-First Search)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Depth-First Search)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Depth-First Search)
- [399. Evaluate Division](14-do-thi-bfs-dfs.md#p0399) (Array, Depth-First Search)

---

## <a id="p0575"></a>575. Distribute Candies

**Độ khó:** Dễ · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/distribute-candies/) · [Lời giải 4 ngôn ngữ](../../easy/0575-distribute-candies/)

### Bài toán hỏi gì

Có một số chẵn `n` viên kẹo, mỗi viên thuộc một loại. Một người chỉ được ăn đúng `n / 2` viên. Hỏi người đó ăn được **nhiều loại khác nhau nhất** là bao nhiêu.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn `n / 2` viên rồi đếm số loại: số tổ hợp khổng lồ, không khả thi.
- **Đặt câu hỏi đúng:** cái gì *giới hạn* số loại ăn được? Có đúng hai giới hạn:
  1. Chỉ ăn `n / 2` viên, mỗi viên góp tối đa một loại mới, nên số loại không vượt quá `n / 2`.
  2. Không thể ăn nhiều loại hơn số loại đang có, gọi là `k`.
- Vậy đáp án không vượt quá `min(k, n / 2)`. Câu hỏi còn lại: **chạm tới được không?** Được: mỗi loại lấy một viên cho tới khi đủ `n / 2` viên hoặc hết loại; nếu hết loại mà chưa đủ viên thì lấy thêm viên bất kỳ (không làm giảm số loại).
- Bài "tối ưu" này hóa ra chỉ là **đếm số giá trị phân biệt**, việc của tập hợp băm.

### Kiến thức cần có trước

- Tập hợp băm (`set`, `Set`, `HashSet`) để đếm số giá trị phân biệt.
- Lập luận "cận trên + chỉ ra cách đạt cận trên" để chứng minh một đáp án tham lam là tối ưu.

### Ý tưởng và sơ đồ

Ví dụ `[1, 1, 2, 3]`: `n / 2 = 2`, có `k = 3` loại, nên đáp án là `min(3, 2) = 2`.

```mermaid
flowchart LR
    A["Mảng kẹo, n viên"] --> B["Tập hợp các loại<br/>k = số loại"]
    A --> C["Được ăn n / 2 viên"]
    B --> D{"k và n / 2<br/>cái nào nhỏ hơn?"}
    C --> D
    D --> R(["Đáp án = min(k, n / 2)"])
```

Hai trường hợp, mỗi trường hợp một giới hạn "thắng":

```mermaid
flowchart TD
    Q{"k ≤ n / 2?"} -- "Có: ít loại" --> X["Ăn mỗi loại một viên,<br/>phần còn lại ăn tùy ý<br/>đáp án = k"]
    Q -- "Không: nhiều loại" --> Y["Mỗi viên một loại khác,<br/>vẫn còn loại chưa ăn<br/>đáp án = n / 2"]
```

### Các bước giải

1. Đưa toàn bộ mảng vào một tập hợp, lấy kích thước `k`.
2. Trả về `min(k, n / 2)`.

### Độ phức tạp

- **Thời gian:** O(n) để dựng tập hợp.
- **Bộ nhớ:** O(n) cho tập hợp (trường hợp mọi viên khác loại).

### Sau bài này bạn nên biết

- Trước khi tìm kiếm, hãy hỏi **"cái gì chặn đáp án?"**. Khi các cận trên đều chạm được, đáp án là cận nhỏ nhất.
- Đếm phân biệt là thao tác O(n) với tập băm; nếu các giá trị nằm trong một khoảng nhỏ đã biết, một mảng đánh dấu cũng dùng được.

### Bài nâng cao gợi ý

- [217. Contains Duplicate](#p0217): bài tập băm cơ bản nhất, nền của việc đếm phân biệt.
- [594. Longest Harmonious Subsequence](#p0594): cũng chỉ cần đếm tần suất giá trị, rồi ghép các giá trị liền kề.
- [1189. Maximum Number of Balloons](#p1189): đáp án là cận nhỏ nhất trong nhiều cận tạo bởi tần suất ký tự, cùng kiểu lập luận `min`.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p0594"></a>594. Longest Harmonious Subsequence

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sliding Window, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-harmonious-subsequence/) · [Lời giải 4 ngôn ngữ](../../easy/0594-longest-harmonious-subsequence/)

### Bài toán hỏi gì

Gọi một dãy là **hài hòa** khi giá trị lớn nhất và nhỏ nhất của nó chênh nhau **đúng 1**. Tìm độ dài dãy con hài hòa dài nhất của một mảng, hoặc 0 nếu không có.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi dãy con: `2^n` dãy, không khả thi.
- **Quan sát 1: thứ tự không quan trọng.** Dãy con được bỏ phần tử tùy ý, còn điều kiện "max - min = 1" chỉ phụ thuộc vào *giá trị nào* được chọn, không phụ thuộc vị trí. Vậy bài là bài về **tần suất giá trị**.
- **Quan sát 2: chỉ có hai giá trị.** Max - min = 1 với số nguyên nghĩa là dãy chỉ chứa `x` và `x + 1`, và phải có **cả hai** (nếu chỉ có `x` thì chênh lệch là 0).
- **Quan sát 3: lấy hết.** Đã chọn cặp `(x, x + 1)` thì lấy mọi bản sao của cả hai giá trị; độ dài là `count[x] + count[x + 1]`.
- Vậy: đếm tần suất bằng bảng băm, rồi thử mọi `x`. Đây là ví dụ điển hình về việc **đọc kỹ định nghĩa** để thấy bài "dãy con" thực ra là bài "đếm".
- Cách khác: sắp xếp rồi dùng cửa sổ trượt trên các giá trị (do đó có tag Sliding Window), O(n log n).

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm (`Counter`, `Map`, `Dictionary`).
- Phân biệt **dãy con** (subsequence, bỏ phần tử tùy ý) với **đoạn con** (subarray, liên tiếp).

### Ý tưởng và sơ đồ

Với `[1, 3, 2, 2, 5, 2, 3, 7]`, bảng tần suất là `1:1, 2:3, 3:2, 5:1, 7:1`:

```mermaid
flowchart LR
    C1["x = 1<br/>1 + 3 = 4"] --> C2["x = 2<br/>3 + 2 = 5"]
    C2 --> C3["x = 3<br/>không có 4"]
    C3 --> C5["x = 5<br/>không có 6"]
    C5 --> C7["x = 7<br/>không có 8"]
    C7 --> R(["Đáp án 5: dãy 3, 2, 2, 2, 3"])
```

Quy trình tổng quát:

```mermaid
flowchart TD
    A["Đếm tần suất mọi giá trị"] --> B["Duyệt từng giá trị x"]
    B --> Q{"x + 1 có trong bảng?"}
    Q -- "Có" --> U["best = max(best, count[x] + count[x+1])"]
    Q -- "Không" --> B
    U --> B
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi giá trị.
2. Với mỗi giá trị `x` trong bảng, nếu có `x + 1` thì cập nhật `best` bằng `count[x] + count[x + 1]`.
3. Trả về `best` (mặc định 0).

### Độ phức tạp

- **Thời gian:** O(n) với bảng băm.
- **Bộ nhớ:** O(n) cho bảng tần suất.

### Sau bài này bạn nên biết

- Khi điều kiện chỉ phụ thuộc vào tập giá trị, "dãy con" thường quy về **đếm tần suất**.
- Chỉ xét cặp `(x, x + 1)` (một chiều) là đủ, tránh đếm trùng cặp.
- Cẩn thận `x + 1` khi `x` là giá trị lớn nhất của `int`: trong C#, khóa `long` hoặc kiểm tra trước để tránh tràn.
- Kết quả 0 khi mọi phần tử bằng nhau: một giá trị duy nhất không phải dãy hài hòa.

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](#p0128): dãy giá trị liên tiếp dài nhất, cũng tra `x + 1` trong tập băm.
- [575. Distribute Candies](#p0575): một bài đếm giá trị phân biệt khác.
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](03-cua-so-truot.md#p1438): điều kiện max - min nhưng trên **đoạn con liên tiếp**, cần cửa sổ trượt với hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table, Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table, Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Hash Table, Sliding Window, Sorting)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, Sorting)

---

## <a id="p0599"></a>599. Minimum Index Sum of Two Lists

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-index-sum-of-two-lists/) · [Lời giải 4 ngôn ngữ](../../easy/0599-minimum-index-sum-of-two-lists/)

### Bài toán hỏi gì

Hai danh sách chuỗi (mỗi danh sách không có chuỗi trùng) có ít nhất một chuỗi chung. Trong các chuỗi chung, trả về **mọi** chuỗi có tổng "vị trí trong danh sách 1 + vị trí trong danh sách 2" nhỏ nhất, theo thứ tự bất kỳ.

### Cách nghĩ

- **Ngây thơ:** so mọi cặp chuỗi giữa hai danh sách, O(m · n) phép so chuỗi.
- **Câu hỏi đúng:** khi đứng ở chuỗi `s` trong danh sách 2, ta chỉ cần biết *`s` có trong danh sách 1 không, và ở vị trí nào?*, đúng kiểu câu hỏi của bảng băm (giống [1. Two Sum](#p0001)).
- Lưu `chuỗi → chỉ số` của danh sách 1, rồi duyệt danh sách 2: mỗi chuỗi chung cho ngay tổng chỉ số `i + j`.
- **Giữ tất cả các chuỗi hòa:** duy trì `best` và danh sách kết quả. Tổng **nhỏ hơn hẳn** thì xóa danh sách cũ và bắt đầu lại; tổng **bằng** thì thêm vào. Đây là mẫu "tìm mọi phần tử đạt cực trị" trong một lượt.
- (Tối ưu nhỏ: khi `j` đã lớn hơn `best` thì không chuỗi nào sau đó thắng được nữa, có thể dừng sớm; lời giải trong kho giữ vòng lặp đơn giản.)

### Kiến thức cần có trước

- Bảng băm ánh xạ giá trị sang chỉ số: [1. Two Sum](#p0001).
- Mẫu cập nhật "cực trị + danh sách hòa" trong một lần duyệt.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Lấy chuỗi s ở vị trí j của danh sách 2"] --> B{"s có trong bảng<br/>của danh sách 1?"}
    B -- "Không" --> A
    B -- "Có, ở vị trí i" --> C{"So i + j với best"}
    C -- "Nhỏ hơn" --> D["best = i + j<br/>kết quả = [s]"]
    C -- "Bằng" --> E["Thêm s vào kết quả"]
    C -- "Lớn hơn" --> A
    D --> A
    E --> A
```

Ví dụ `["happy","sad","good"]` và `["sad","happy","good"]`:

```mermaid
flowchart LR
    J0["j=0: sad, i=1<br/>tổng 1, kết quả [sad]"] --> J1["j=1: happy, i=0<br/>tổng 1, hòa: [sad, happy]"]
    J1 --> J2["j=2: good, i=2<br/>tổng 4, bỏ qua"]
    J2 --> R(["[sad, happy]"])
```

### Các bước giải

1. Dựng bảng băm `chuỗi → chỉ số` cho danh sách 1.
2. `best = vô cực`, kết quả rỗng.
3. Duyệt danh sách 2 với chỉ số `j`; với chuỗi có trong bảng ở vị trí `i`:
   1. `i + j < best`: `best = i + j`, kết quả chỉ còn chuỗi này.
   2. `i + j == best`: thêm chuỗi vào kết quả.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(m + n) thao tác bảng băm (mỗi thao tác tốn thêm độ dài chuỗi để băm).
- **Bộ nhớ:** O(m) cho bảng băm.

### Sau bài này bạn nên biết

- Mẫu "tìm cặp khớp giữa hai danh sách": băm danh sách này, duyệt danh sách kia.
- Khi đề yêu cầu **mọi** đáp án tối ưu, cập nhật theo hai nhánh: nhỏ hơn thì làm lại, bằng thì thêm vào.
- Chuỗi phân biệt hoa thường: `"A"` và `"a"` là hai chuỗi khác nhau.

### Bài nâng cao gợi ý

- [1. Two Sum](#p0001): mẫu băm giá trị sang chỉ số gốc.
- [349. Intersection of Two Arrays](#p0349): giao của hai mảng bằng tập băm.
- [350. Intersection of Two Arrays II](#p0350): giao có tính số lần xuất hiện, dùng bảng đếm.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p0609"></a>609. Find Duplicate File in System

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/find-duplicate-file-in-system/) · [Lời giải 4 ngôn ngữ](../../medium/0609-find-duplicate-file-in-system/)

### Bài toán hỏi gì

Mỗi chuỗi đầu vào mô tả một thư mục cùng các tệp bên trong, mỗi tệp viết dạng `tên(nội_dung)`. Hãy tìm mọi nhóm gồm từ hai tệp trở lên có nội dung giống hệt nhau và trả về đường dẫn đầy đủ của chúng; thứ tự các nhóm và thứ tự trong nhóm không quan trọng.

### Cách nghĩ

- **Ngây thơ:** so sánh từng cặp tệp, O(F²) phép so chuỗi với F là số tệp. Thừa thãi, vì ta không cần biết *cặp nào* giống nhau mà chỉ cần biết *nhóm nào*.
- **Câu hỏi then chốt:** "các tệp có cùng nội dung" là bài toán **gom nhóm theo khóa**. Khóa ở đây chính là chuỗi nội dung. Gom nhóm bằng bảng băm thì mỗi tệp chỉ cần một lần tra cứu.
- Phần còn lại là **tách chuỗi** cho đúng: tách theo dấu cách, mảnh đầu là thư mục, mỗi mảnh sau tách tại dấu `(` đầu tiên thành tên và nội dung (bỏ dấu `)` cuối).
- Đây là cùng một khuôn tư duy với [49. Group Anagrams](#p0049): tìm "dạng chuẩn" làm khóa, rồi mọi thứ có cùng khóa rơi vào cùng một xô.

### Kiến thức cần có trước

- Bảng băm ánh xạ khóa → danh sách.
- Các thao tác chuỗi: tách theo ký tự, tìm vị trí ký tự, cắt chuỗi con.
- Mẫu gom nhóm của [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

Luồng xử lý cho một dòng đầu vào:

```mermaid
flowchart LR
    I["'root/a 1.txt(abcd) 2.txt(efgh)'"] --> S["Tách theo dấu cách"]
    S --> D["Thư mục: root/a"]
    S --> F1["1.txt(abcd)"]
    S --> F2["2.txt(efgh)"]
    F1 --> K1["khóa 'abcd' ← root/a/1.txt"]
    F2 --> K2["khóa 'efgh' ← root/a/2.txt"]
```

Sau khi xử lý hết đầu vào của ví dụ đầu tiên, bảng băm trông như sau, và ta chỉ giữ các xô có từ hai phần tử:

```mermaid
flowchart TD
    M["Bảng băm nội dung → đường dẫn"] --> A["'abcd': root/a/1.txt, root/c/3.txt"]
    M --> B["'efgh': root/a/2.txt, root/c/d/4.txt, root/4.txt"]
    A --> Q{"Kích thước ≥ 2?"}
    B --> Q
    Q -- "Có" --> R(["Đưa vào kết quả"])
    Q -- "Không" --> X(["Bỏ qua"])
```

### Các bước giải

1. Tạo bảng băm `nội dung → danh sách đường dẫn`.
2. Với mỗi dòng, tách theo dấu cách; mảnh đầu là `dir`.
3. Với mỗi mảnh tệp, tìm `(`: phần trước là tên, phần giữa `(` và `)` cuối là nội dung. Thêm `dir + "/" + tên` vào xô của nội dung đó.
4. Trả về mọi xô có ít nhất hai đường dẫn.

### Độ phức tạp

- **Thời gian:** O(L) với L là tổng độ dài đầu vào; mỗi ký tự được quét và băm một số lần không đổi.
- **Bộ nhớ:** O(L) cho bảng băm.

### Sau bài này bạn nên biết

- "Tìm các phần tử giống nhau" gần như luôn là gom nhóm bằng bảng băm, không phải so từng cặp.
- Câu hỏi mở rộng hay gặp khi phỏng vấn: nếu tệp thật nằm trên đĩa và rất lớn thì sao? Hãy lọc dần: gom theo **kích thước** trước, rồi theo **mã băm** (của đoạn đầu, rồi của cả tệp), cuối cùng mới so từng byte trong các nhóm trùng băm để loại trừ đụng độ.
- Đọc kỹ định dạng: tên tệp và thư mục không chứa dấu cách, nên tách theo dấu cách là an toàn.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom các từ là hoán vị của nhau, cùng khuôn "khóa chuẩn + xô".
- [652. Find Duplicate Subtrees](13-cay-nhi-phan.md#p0652): khóa là chuỗi tuần tự hóa của cây con thay vì nội dung tệp.
- [71. Simplify Path](07-ngan-xep.md#p0071): luyện thêm kỹ năng tách và xử lý đường dẫn thư mục.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p0624"></a>624. Maximum Distance in Arrays

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-distance-in-arrays/) · [Lời giải 4 ngôn ngữ](../../medium/0624-maximum-distance-in-arrays/)

### Bài toán hỏi gì

Cho nhiều mảng, mỗi mảng đã sắp xếp tăng dần. Chọn hai số thuộc **hai mảng khác nhau** sao cho hiệu tuyệt đối của chúng lớn nhất, và trả về hiệu đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp mảng, mọi cặp phần tử. Quá chậm. Nhận xét đầu tiên: vì mỗi mảng đã sắp xếp, chỉ **phần tử đầu (nhỏ nhất)** và **phần tử cuối (lớn nhất)** của nó có thể tạo nên khoảng cách lớn nhất. Vậy mỗi mảng chỉ cần hai số.
- **Cái bẫy:** lấy "lớn nhất toàn cục trừ nhỏ nhất toàn cục" sai khi cả hai cùng nằm trong một mảng, ví dụ `[[1, 5], [3, 4]]`: đáp án là 3, không phải 4.
- **Câu hỏi then chốt:** làm sao bảo đảm hai đầu đến từ hai mảng khác nhau mà không cần thử mọi cặp? Hãy duyệt các mảng theo thứ tự và chỉ ghép mảng hiện tại với **các mảng đứng trước nó**. Giữ `lo` = nhỏ nhất và `hi` = lớn nhất của các mảng trước. Mảng hiện tại chỉ có hai ứng viên: `last - lo` và `hi - first`.
- Mỗi cặp mảng đều được xét đúng một lần (mảng sau "nhìn thấy" mảng trước), và không bao giờ ghép một mảng với chính nó vì ta cập nhật `lo`, `hi` **sau** khi tính. Đây là cùng khuôn "tính trước, ghi nhớ sau" như [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121) và [1. Two Sum](#p0001).

### Kiến thức cần có trước

- Mẫu "giá trị tốt nhất của tiền tố" (min/max chạy) như trong [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121).
- Nhận xét về mảng đã sắp xếp: phần tử cực trị nằm ở hai đầu.

### Ý tưởng và sơ đồ

Ví dụ `[[1,2,3], [4,5], [1,2,3]]`:

```mermaid
flowchart LR
    S["Mảng 0: lo = 1, hi = 3<br/>best = 0"] --> A["Mảng 1 (4..5):<br/>5 - 1 = 4, 3 - 4 = -1<br/>best = 4; lo = 1, hi = 5"]
    A --> B["Mảng 2 (1..3):<br/>3 - 1 = 2, 5 - 1 = 4<br/>best = 4"]
    B --> R(["Trả về 4"])
```

Vì sao phải tính trước rồi mới cập nhật:

```mermaid
flowchart TD
    X["Mảng hiện tại: first, last"] --> C["Ứng viên: last - lo, hi - first<br/>(lo, hi chỉ gồm các mảng trước)"]
    C --> U["Cập nhật best"]
    U --> V["Sau đó mới gộp first, last vào lo, hi"]
    V --> N["Mảng kế tiếp"]
```

### Các bước giải

1. `lo`, `hi` = hai đầu của mảng đầu tiên; `best = 0`.
2. Với mỗi mảng tiếp theo có hai đầu `first`, `last`: `best = max(best, last - lo, hi - first)`.
3. Cập nhật `lo = min(lo, first)`, `hi = max(hi, last)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(m) với m là số mảng; mỗi mảng chỉ đọc hai phần tử.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi ràng buộc là "hai phần tử thuộc hai nhóm khác nhau", hãy duyệt tuần tự và chỉ so với **những gì đã qua**; điều này tự loại bỏ việc ghép một nhóm với chính nó.
- Đáp án toàn cục "max trừ min" là bẫy kinh điển; luôn thử phản ví dụ hai cực trị cùng nhóm.
- Không cần giá trị tuyệt đối: hai ứng viên `last - lo` và `hi - first` đã bao hai chiều.

### Bài nâng cao gợi ý

- [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): lợi nhuận lớn nhất = giá hiện tại trừ giá nhỏ nhất trước đó, cùng khuôn min chạy.
- [1014. Best Sightseeing Pair](10-quy-hoach-dong.md#p1014): tối đa một biểu thức của cặp `i < j` bằng cách giữ giá trị tốt nhất của tiền tố.
- [2016. Maximum Difference Between Increasing Elements](11-tham-lam.md#p2016): biến thể trực tiếp của khuôn "trừ min trước đó".

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (Array, Greedy)
- [134. Gas Station](11-tham-lam.md#p0134) (Array, Greedy)
- [135. Candy](11-tham-lam.md#p0135) (Array, Greedy)

---

## <a id="p0645"></a>645. Set Mismatch

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Bit Manipulation, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/set-mismatch/) · [Lời giải 4 ngôn ngữ](../../easy/0645-set-mismatch/)

### Bài toán hỏi gì

Một mảng lẽ ra chứa mỗi số từ 1 đến n đúng một lần, nhưng một số đã bị ghi đè thành bản sao của số khác. Trả về số bị lặp và số bị mất, theo thứ tự đó.

### Cách nghĩ

- **Ngây thơ:** với mỗi số từ 1 đến n, đếm số lần xuất hiện bằng cách quét cả mảng: O(n²).
- **Sắp xếp:** sau khi sắp xếp, số lặp nằm cạnh nhau và số mất là chỗ "nhảy cóc". O(n log n), đúng nhưng chưa tối ưu.
- **Câu hỏi mở khóa:** giá trị nằm gọn trong `1..n`. Khi khóa là số nguyên nhỏ và liên tục, một **mảng đếm** chính là bảng băm hoàn hảo: `count[v]` truy cập O(1), không va chạm.
- Sau khi đếm, ô có giá trị 2 là số lặp, ô có giá trị 0 là số mất.
- **Các cách O(1) bộ nhớ** (đáng biết):
  - Đánh dấu âm ngay trên mảng: gặp `v` thì lật dấu `nums[v-1]`; nếu đã âm thì `v` là số lặp; vị trí còn dương ở cuối là số mất.
  - Toán: gọi lặp là `d`, mất là `m`. Hiệu tổng cho `d - m`, hiệu tổng bình phương cho `d² - m²`, chia ra được `d + m`, từ đó giải hệ.
  - XOR: XOR mọi phần tử với `1..n` được `d ⊕ m`, rồi tách theo một bit khác nhau.

### Kiến thức cần có trước

- Mảng đếm (đếm tần suất), như trong chương mảng và bảng băm.
- Ý tưởng dùng chính chỉ số mảng làm khóa, như [41. First Missing Positive](#p0041).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 2, 4]`:

```mermaid
flowchart LR
    N["nums = [1, 2, 2, 4]"] --> C["count[1..4] = [1, 2, 0, 1]"]
    C --> D["count = 2 tại 2<br/>→ số lặp = 2"]
    C --> M["count = 0 tại 3<br/>→ số mất = 3"]
    D --> R(["[2, 3]"])
    M --> R
```

Chọn cách giải theo yêu cầu bộ nhớ:

```mermaid
flowchart TD
    Q{"Được dùng thêm O(n) bộ nhớ?"} -- "Có" --> CNT["Mảng đếm: rõ ràng nhất"]
    Q -- "Không" --> Q2{"Được sửa mảng đầu vào?"}
    Q2 -- "Có" --> NEG["Đánh dấu âm tại nums[v - 1]"]
    Q2 -- "Không" --> MATH["Tổng và tổng bình phương<br/>hoặc XOR"]
```

### Các bước giải

1. Tạo mảng `count` kích thước `n + 1` toàn 0.
2. Duyệt `nums`, tăng `count[v]`.
3. Duyệt `v` từ 1 đến n: `count[v] == 2` là số lặp, `count[v] == 0` là số mất.
4. Trả về `[số lặp, số mất]`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(n) cho mảng đếm.

### Sau bài này bạn nên biết

- Giá trị trong khoảng `1..n` là tín hiệu mạnh: dùng mảng đếm, hoặc dùng chính mảng làm bảng băm bằng cách đánh dấu.
- Một bài "tìm số" thường có nhiều lời giải với đánh đổi khác nhau (bộ nhớ, sửa đầu vào, tràn số); hãy nêu được ít nhất hai.
- Với cách dùng tổng bình phương, cẩn thận tràn số khi n lớn.

### Bài nâng cao gợi ý

- [268. Missing Number](#p0268): chỉ có số mất, giải bằng tổng hoặc XOR.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): tìm số lặp với O(1) bộ nhớ và không sửa mảng (Floyd).
- [448. Find All Numbers Disappeared in an Array](#p0448): kỹ thuật đánh dấu âm cho nhiều số mất.
- [41. First Missing Positive](#p0041): dùng chính mảng làm bảng băm ở mức khó hơn.

### Bài liên quan (cùng tag)

- [268. Missing Number](#p0268) (Array, Bit Manipulation, Hash Table, Sorting)
- [2135. Count Words Obtained After Adding a Letter](05-toan-va-bit.md#p2135) (Array, Bit Manipulation, Hash Table, Sorting)
- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)

---

## <a id="p0692"></a>692. Top K Frequent Words

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Trie, Sorting, Heap (Priority Queue), Bucket Sort, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/top-k-frequent-words/) · [Lời giải 4 ngôn ngữ](../../medium/0692-top-k-frequent-words/)

### Bài toán hỏi gì

Cho một danh sách từ và số `k`. Trả về `k` từ xuất hiện nhiều nhất, xếp từ nhiều đến ít; các từ có cùng số lần xuất hiện thì xếp theo thứ tự bảng chữ cái.

### Cách nghĩ

- Bài chia làm hai phần rõ ràng: **đếm** rồi **chọn top k**.
- **Đếm:** câu hỏi "từ này đã gặp bao nhiêu lần?" là việc của bảng băm, O(n) cho toàn bộ danh sách.
- **Chọn top k:** cái khó không nằm ở thuật toán mà ở **thứ tự**: hai tiêu chí, ngược chiều nhau (số lần giảm dần, từ tăng dần). Cách gọn nhất là sắp xếp theo **khóa ghép** `(-số lần, từ)`: so khóa đầu trước, bằng nhau mới so khóa sau.
- Có ba lựa chọn cho phần chọn top k:
  - **Sắp xếp** mọi từ phân biệt: O(m log m), đơn giản nhất.
  - **Heap kích thước k**: O(m log k), tốt hơn khi `k` rất nhỏ so với `m`. Cẩn thận: heap giữ k phần tử "tốt nhất" cần đặt phần tử **tệ nhất** ở đỉnh, nên phải đảo cả hai chiều so sánh.
  - **Bucket theo số lần** (số lần ≤ n), trong mỗi bucket sắp các từ: gần tuyến tính.
  Lời giải của repo chọn sắp xếp vì dễ đúng và đủ nhanh.
- **Cạm bẫy so sánh chuỗi:** dùng so sánh theo mã ký tự (ordinal), không dùng so sánh theo ngôn ngữ (`localeCompare`, so sánh văn hóa trong C#), vì hai cách có thể cho thứ tự khác nhau.

### Kiến thức cần có trước

- Bảng băm đếm tần suất ([1. Two Sum](#p0001), [49. Group Anagrams](#p0049)).
- Sắp xếp với khóa tùy chỉnh / hàm so sánh.
- Heap (hàng đợi ưu tiên), nếu muốn làm phiên bản O(m log k).

### Ý tưởng và sơ đồ

Ví dụ `["the","day","is","sunny","the","the","the","sunny","is","is"]`, `k = 4`:

```mermaid
flowchart LR
    W["Danh sách từ"] --> C["Đếm<br/>the: 4, is: 3<br/>sunny: 2, day: 1"]
    C --> S["Sắp theo (-số lần, từ)<br/>the, is, sunny, day"]
    S --> K(["Lấy 4 từ đầu"])
```

Khi hai từ cùng số lần, ví dụ `"i"` và `"love"` đều xuất hiện 2 lần, khóa thứ hai quyết định:

```mermaid
flowchart TD
    A["So sánh từ x và y"] --> Q1{"count[x] khác count[y]?"}
    Q1 -- "Có" --> R1(["Từ có số lần lớn hơn đứng trước"])
    Q1 -- "Không" --> R2(["Từ nhỏ hơn theo bảng chữ cái đứng trước"])
```

### Các bước giải

1. Đếm số lần xuất hiện của từng từ bằng bảng băm.
2. Lấy danh sách các từ phân biệt.
3. Sắp xếp: số lần giảm dần, nếu bằng thì từ tăng dần.
4. Trả về `k` phần tử đầu.

### Độ phức tạp

- **Thời gian:** O(n + m log m), n là tổng số từ, m là số từ phân biệt.
- **Bộ nhớ:** O(m) cho bảng đếm và danh sách sắp xếp.

### Sau bài này bạn nên biết

- Mẫu **"đếm rồi chọn top k"** xuất hiện rất thường; biết ba cách (sắp xếp, heap k, bucket) và khi nào dùng cách nào.
- **Khóa ghép** là cách sạch nhất để sắp theo nhiều tiêu chí, kể cả khi các tiêu chí ngược chiều.
- Với heap top-k, thứ tự trong heap **ngược** với thứ tự kết quả; cuối cùng phải đảo lại.
- Luôn để ý cách so sánh chuỗi của ngôn ngữ đang dùng.

### Bài nâng cao gợi ý

- [347. Top K Frequent Elements](#p0347): cùng bài với số nguyên, không có luật hòa; thử bucket sort O(n).
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): sắp ký tự theo tần suất, luyện bucket.
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): top k theo khoảng cách, luyện heap kích thước k hoặc quickselect.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): chọn phần tử thứ k, nền tảng của quickselect.

### Bài liên quan (cùng tag)

- [347. Top K Frequent Elements](#p0347) (Array, Bucket Sort, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Bucket Sort, Counting, Hash Table, Heap (Priority Queue), Sorting, String)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table, Heap (Priority Queue), Sorting)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, Sorting, String, Trie)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, Heap (Priority Queue), Sorting, String)
- [792. Number of Matching Subsequences](#p0792) (Array, Hash Table, Sorting, String, Trie)

---

## <a id="p0697"></a>697. Degree of an Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/degree-of-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/0697-degree-of-an-array/)

### Bài toán hỏi gì

**Bậc** của một mảng là số lần xuất hiện nhiều nhất của một giá trị trong mảng. Tìm độ dài của đoạn con liên tiếp ngắn nhất có cùng bậc với cả mảng.

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn con, tính bậc của từng đoạn: O(n²) đoạn, rất chậm với n = 5 · 10⁴.
- **Câu hỏi then chốt:** một đoạn con có bậc bằng bậc `d` của cả mảng thì phải chứa gì? Phải có một giá trị xuất hiện `d` lần trong đoạn. Nhưng không giá trị nào xuất hiện quá `d` lần trong cả mảng, nên giá trị đó phải là một giá trị **có tần suất lớn nhất** `x`, và đoạn phải chứa **mọi** lần xuất hiện của `x`.
- Đoạn ngắn nhất chứa mọi lần xuất hiện của `x` là từ **lần đầu** tới **lần cuối** của `x`. Vậy đáp án là `min(last[x] - first[x] + 1)` trên các giá trị `x` có tần suất bằng bậc.
- Chỉ cần ba thông tin cho mỗi giá trị: số lần, vị trí đầu, vị trí cuối. Tất cả lấy được trong một lượt bằng bảng băm.
- **Làm gọn trong một lượt:** khi gặp `x` tại `i`, `i` chính là vị trí cuối **tính đến lúc này**, nên độ dài `i - first[x] + 1` là đoạn chứa mọi bản sao đã gặp. Cập nhật đáp án ngay nếu số lần của `x` vượt bậc hiện tại, hoặc bằng bậc nhưng đoạn ngắn hơn.

### Kiến thức cần có trước

- Bảng băm đếm tần suất và ghi vị trí xuất hiện đầu tiên ([1. Two Sum](#p0001)).
- Lập luận "điều kiện cần": suy ra đoạn phải chứa những gì trước khi tìm kiếm.

### Ý tưởng và sơ đồ

Ví dụ `[1, 2, 2, 3, 1, 4, 2]`: bậc là 3 (giá trị 2).

```mermaid
flowchart LR
    T["Đếm và ghi vị trí"] --> V1["1: 2 lần<br/>đầu 0, cuối 4"]
    T --> V2["2: 3 lần<br/>đầu 1, cuối 6"]
    T --> V3["3: 1 lần, 4: 1 lần"]
    V2 --> R(["Bậc 3 chỉ có giá trị 2<br/>độ dài 6 - 1 + 1 = 6"])
```

Cách cập nhật trong một lượt:

```mermaid
flowchart TD
    S["Gặp x tại i"] --> A["Ghi first[x] nếu lần đầu<br/>count[x] += 1<br/>span = i - first[x] + 1"]
    A --> Q1{"count[x] > degree?"}
    Q1 -- "Có" --> U["degree = count[x]<br/>best = span"]
    Q1 -- "Không" --> Q2{"count[x] == degree<br/>và span < best?"}
    Q2 -- "Có" --> U2["best = span"]
    Q2 -- "Không" --> K["Giữ nguyên"]
```

### Các bước giải

1. Tạo hai bảng băm `first` và `count`; `degree = 0`, `best = 0`.
2. Với mỗi `x` tại chỉ số `i`: ghi `first[x]` nếu chưa có, tăng `count[x]`, tính `span = i - first[x] + 1`.
3. Nếu `count[x] > degree`, hoặc bằng nhưng `span < best`, cập nhật `degree` và `best`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt, thao tác bảng băm trung bình O(1).
- **Bộ nhớ:** O(n) cho hai bảng băm.

### Sau bài này bạn nên biết

- Trước khi tìm kiếm, hãy hỏi **đáp án bắt buộc phải chứa gì**; điều kiện cần thường thu hẹp bài toán rất mạnh.
- Mẫu "**vị trí đầu, vị trí cuối, số lần**" cho mỗi giá trị giải được nhiều bài về đoạn con.
- Khi có nhiều giá trị cùng tần suất lớn nhất, phải lấy **min** độ dài trên tất cả, không chỉ giá trị gặp đầu tiên.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): bảng băm theo tổng tiền tố để đếm đoạn con.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): đoạn con dài nhất không lặp, dùng bảng băm lưu vị trí gần nhất.
- [76. Minimum Window Substring](03-cua-so-truot.md#p0076): đoạn ngắn nhất chứa đủ các ký tự, cửa sổ trượt với bảng đếm.
- [645. Set Mismatch](#p0645): luyện thêm kỹ năng đếm tần suất trên mảng.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p0717"></a>717. 1-bit and 2-bit Characters

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/1-bit-and-2-bit-characters/) · [Lời giải 4 ngôn ngữ](../../easy/0717-1-bit-and-2-bit-characters/)

### Bài toán hỏi gì

Có hai loại ký tự được mã hóa bằng bit: ký tự một bit là `0`, ký tự hai bit là `10` hoặc `11`. Cho một mảng bit luôn kết thúc bằng `0`, hỏi bit `0` cuối cùng có buộc phải được đọc như một ký tự một bit đứng riêng không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia mảng thành các ký tự (quay lui). Nhưng thật ra không có "nhiều cách chia" nào cả.
- **Quan sát then chốt:** đọc từ trái sang, mã này **không mập mờ**. Gặp `0` thì chắc chắn đó là một ký tự trọn vẹn (không ký tự hai bit nào bắt đầu bằng `0`). Gặp `1` thì chắc chắn nó kéo theo bit kế tiếp. Đây là một **mã tiền tố** (prefix code): không mã nào là phần đầu của mã khác, nên chỉ có đúng một cách giải mã.
- Vậy cứ giải mã thử: đứng ở `i`, nhảy 1 bước nếu `bits[i] == 0`, nhảy 2 bước nếu `bits[i] == 1`, tức là nhảy `bits[i] + 1`.
- Dừng khi `i` chạm hoặc vượt chỉ số cuối. Nếu **dừng đúng tại** chỉ số cuối, bit `0` cuối là ký tự riêng. Nếu **nhảy qua** nó, bit đó là nửa sau của một cặp `10`.
- Một lối nghĩ khác, còn gọn hơn: chỉ cần đếm số bit `1` liên tiếp ngay trước bit cuối. Số chẵn thì chúng tự ghép cặp với nhau và bit cuối đứng riêng; số lẻ thì bit `1` cuối cùng nuốt bit `0` cuối.

### Kiến thức cần có trước

- Duyệt mảng với bước nhảy thay đổi.
- Ý niệm về mã hóa có độ dài thay đổi (như UTF-8).

### Ý tưởng và sơ đồ

Hai ví dụ, mỗi mũi tên là một ký tự được đọc:

```mermaid
flowchart LR
    subgraph A["bits = 1 0 0"]
        A0["i=0, bit 1<br/>đọc '10'"] --> A2(["i=2 = chỉ số cuối<br/>đứng riêng: true"])
    end
    subgraph B["bits = 1 1 1 0"]
        B0["i=0, bit 1<br/>đọc '11'"] --> B2["i=2, bit 1<br/>đọc '10'"] --> B4(["i=4, đã vượt chỉ số cuối 3<br/>false"])
    end
```

Vòng lặp giải mã:

```mermaid
flowchart TD
    S["i = 0, last = n - 1"] --> Q{"i < last?"}
    Q -- "Có" --> J["i += bits[i] + 1"] --> Q
    Q -- "Không" --> R(["trả về i == last"])
```

### Các bước giải

1. Đặt `i = 0` và `last = n - 1`.
2. Trong khi `i < last`, cộng `bits[i] + 1` vào `i`.
3. Trả về `i == last`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bit được đọc tối đa một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi quay lui, hãy hỏi: **có thật sự nhiều lựa chọn không?** Mã tiền tố chỉ có một cách giải mã, nên một lượt tham lam là đủ.
- Mẹo "nhảy theo giá trị" (`i += bits[i] + 1`) gặp lại ở các bài giải mã độ dài thay đổi.
- Lối đếm số `1` liền trước bit cuối cho thấy: nhiều khi chỉ phần **cuối** của dữ liệu mới quyết định đáp án.

### Bài nâng cao gợi ý

- [393. UTF-8 Validation](04-xu-ly-chuoi.md#p0393): giải mã một mã độ dài thay đổi thật sự, mỗi ký tự 1 đến 4 byte.
- [91. Decode Ways](10-quy-hoach-dong.md#p0091): mã có thể đọc theo nhiều cách, phải đếm số cách bằng quy hoạch động.
- [55. Jump Game](11-tham-lam.md#p0055): nhảy trong mảng theo giá trị phần tử, nhưng được chọn độ dài bước.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p0747"></a>747. Largest Number At Least Twice of Others

**Độ khó:** Dễ · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-number-at-least-twice-of-others/) · [Lời giải 4 ngôn ngữ](../../easy/0747-largest-number-at-least-twice-of-others/)

### Bài toán hỏi gì

Trong một mảng có giá trị lớn nhất là duy nhất. Trả về chỉ số của giá trị lớn nhất nếu nó **lớn hơn hoặc bằng hai lần** mọi phần tử khác, ngược lại trả về -1.

### Cách nghĩ

- **Ngây thơ:** tìm giá trị lớn nhất, rồi duyệt lại để so với từng phần tử khác. Hai lượt, O(n), vẫn ổn. Hoặc sắp xếp rồi so hai phần tử cuối, mất O(n log n) và làm mất chỉ số gốc.
- **Quan sát then chốt:** "lớn hơn gấp đôi **mọi** phần tử khác" tương đương "lớn hơn gấp đôi phần tử **lớn thứ hai**". Phần tử lớn thứ hai là đối thủ khó nhất; vượt qua nó thì vượt qua tất cả.
- Vậy chỉ cần một lượt duyệt, giữ hai giá trị lớn nhất và chỉ số của giá trị lớn nhất. Đây là mẫu "theo dõi top-2" rất hay gặp.
- Khởi tạo hai giá trị bằng -1 (nhỏ hơn mọi phần tử không âm) để không phải xử lý riêng phần tử đầu.

### Kiến thức cần có trước

- Duyệt mảng và cập nhật giá trị lớn nhất.
- Cách cập nhật đồng thời "lớn nhất" và "lớn nhì" mà không làm mất giá trị cũ.

### Ý tưởng và sơ đồ

Với `nums = [3, 6, 1, 0]`:

```mermaid
flowchart LR
    S["best = -1, second = -1"] --> A["x = 3: best = 3, idx = 0"]
    A --> B["x = 6: second = 3<br/>best = 6, idx = 1"]
    B --> C["x = 1, x = 0: không đổi"]
    C --> D{"6 ≥ 2 × 3?"}
    D -- "Có" --> R(["Trả về 1"])
```

Quy tắc cập nhật cho mỗi phần tử:

```mermaid
flowchart TD
    X["Phần tử x tại i"] --> Q1{"x > best?"}
    Q1 -- "Có" --> U1["second = best<br/>best = x, idx = i"]
    Q1 -- "Không" --> Q2{"x > second?"}
    Q2 -- "Có" --> U2["second = x"]
    Q2 -- "Không" --> N["Bỏ qua"]
```

Thứ tự gán quan trọng: phải chuyển `best` cũ xuống `second` **trước** khi ghi đè `best`.

### Các bước giải

1. Đặt `best = second = idx = -1`.
2. Với mỗi `x` tại chỉ số `i`: nếu `x > best` thì `second = best`, `best = x`, `idx = i`; ngược lại nếu `x > second` thì `second = x`.
3. Nếu `best >= 2 * second` trả về `idx`, ngược lại trả về -1.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Điều kiện "so với mọi phần tử khác" thường thu gọn về "so với phần tử cực trị kế tiếp".
- Mẫu **top-2 trong một lượt** và thứ tự cập nhật đúng.
- Không cần sắp xếp khi chỉ cần một vài phần tử lớn nhất; với k phần tử lớn nhất tổng quát, nghĩ tới heap.
- Dấu `>=` (chứ không phải `>`): "ít nhất gấp đôi" cho phép bằng.

### Bài nâng cao gợi ý

- [414. Third Maximum Number](#p0414): mở rộng mẫu lên top-3 với giá trị phân biệt.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): tổng quát lên phần tử lớn thứ k, dùng heap hoặc quickselect.
- [169. Majority Element](#p0169): một lượt duyệt với ít biến trạng thái (thuật toán bỏ phiếu Boyer-Moore).

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p0748"></a>748. Shortest Completing Word

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-completing-word/) · [Lời giải 4 ngôn ngữ](../../easy/0748-shortest-completing-word/)

### Bài toán hỏi gì

Từ một biển số xe, lấy ra các chữ cái (bỏ qua chữ số, khoảng trắng, không phân biệt hoa thường). Trong danh sách từ, tìm từ **ngắn nhất** chứa đủ các chữ cái đó kể cả số lần lặp; nếu nhiều từ cùng độ dài thì lấy từ xuất hiện trước.

### Cách nghĩ

- **Ngây thơ:** với mỗi từ, lần lượt "gạch" từng chữ của biển số khỏi một bản sao của từ. Mỗi lần gạch phải tìm trong chuỗi, tốn O(P · L) mỗi từ.
- **Câu hỏi then chốt:** "chứa đủ các chữ cái kể cả số lần lặp" không quan tâm thứ tự, chỉ quan tâm **số lượng từng chữ**. Vậy biểu diễn cả biển số lẫn từ bằng **mảng đếm 26 phần tử**, rồi so sánh từng vị trí: từ hợp lệ khi `have[c] ≥ need[c]` với mọi chữ `c`.
- Đây là phép so sánh **đa tập (multiset)**: một đa tập chứa đa tập kia.
- **Xử lý hòa:** duyệt từ theo thứ tự và chỉ nhận từ mới khi nó **ngắn hơn hẳn** đáp án hiện tại. Nhờ vậy từ đầu tiên ở mỗi độ dài được giữ lại, không cần thêm logic. Cũng có thể bỏ qua sớm những từ không ngắn hơn để khỏi đếm.

### Kiến thức cần có trước

- Đếm tần suất ký tự bằng mảng 26 phần tử (`ord(ch) - ord('a')`).
- Chuẩn hóa chuỗi: chuyển chữ thường, lọc ký tự không phải chữ cái.
- Bài so sánh đếm ký tự cơ bản: [242. Valid Anagram](#p0242).

### Ý tưởng và sơ đồ

Với biển số `"1s3 PSt"`: các chữ cái là `s, p, s, t`, tức cần `s: 2, p: 1, t: 1`.

```mermaid
flowchart TD
    N["need: s=2, p=1, t=1"] --> W1["step: s=1 → thiếu s"]
    N --> W2["steps: s=2, t=1, p=1 → đủ<br/>đáp án = steps (5 ký tự)"]
    N --> W3["stripe: 6 ký tự, không ngắn hơn → bỏ qua"]
    N --> W4["stepple: 7 ký tự → bỏ qua"]
    W2 --> R(["Kết quả: steps"])
```

Xử lý mỗi từ:

```mermaid
flowchart TD
    X["Từ w"] --> Q1{"Đã có đáp án và<br/>len(w) ≥ len(đáp án)?"}
    Q1 -- "Có" --> SK(["Bỏ qua"])
    Q1 -- "Không" --> C["Đếm chữ của w vào have"]
    C --> Q2{"have[c] ≥ need[c] với mọi c?"}
    Q2 -- "Có" --> A(["đáp án = w"])
    Q2 -- "Không" --> SK
```

### Các bước giải

1. Duyệt biển số, với mỗi ký tự là chữ cái: chuyển thường và tăng `need`.
2. Duyệt các từ theo thứ tự; bỏ qua từ không ngắn hơn đáp án hiện tại.
3. Đếm chữ của từ vào `have`; nếu `have` phủ `need` ở cả 26 vị trí thì cập nhật đáp án.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(P + tổng độ dài các từ + 26 · số từ).
- **Bộ nhớ:** O(1), hai mảng 26 phần tử.

### Sau bài này bạn nên biết

- Bài "chứa đủ các ký tự" không phụ thuộc thứ tự nên quy về **so sánh mảng đếm**.
- Chuẩn hóa đầu vào (hoa/thường, ký tự không phải chữ) trước khi đếm.
- Điều kiện "ngắn hơn hẳn" cộng với duyệt theo thứ tự là cách tự nhiên để chọn phần tử **xuất hiện đầu tiên** khi hòa.
- Mảng đếm cố định 26 phần tử nhanh và gọn hơn bảng băm khi bảng chữ cái nhỏ.

### Bài nâng cao gợi ý

- [383. Ransom Note](#p0383): kiểm tra một đa tập ký tự có nằm trong đa tập kia.
- [76. Minimum Window Substring](03-cua-so-truot.md#p0076): tìm cửa sổ ngắn nhất chứa đủ ký tự, kết hợp mảng đếm với cửa sổ trượt.
- [438. Find All Anagrams in a String](03-cua-so-truot.md#p0438): so sánh mảng đếm trên cửa sổ trượt cố định.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p0771"></a>771. Jewels and Stones

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/jewels-and-stones/) · [Lời giải 4 ngôn ngữ](../../easy/0771-jewels-and-stones/)

### Bài toán hỏi gì

Có một chuỗi liệt kê các loại "đá quý" (mỗi ký tự là một loại) và một chuỗi các viên đá bạn đang giữ (mỗi ký tự là một viên). Đếm xem trong số đá bạn giữ có bao nhiêu viên là đá quý. Chữ hoa và chữ thường được coi là khác nhau.

### Cách nghĩ

- **Ngây thơ:** với mỗi viên đá, quét lại cả chuỗi đá quý để xem nó có nằm trong đó không. Mất O(j · s). Với dữ liệu nhỏ thì vẫn chạy, nhưng đây là thói quen xấu.
- **Câu hỏi đúng:** với mỗi viên đá, ta chỉ hỏi đúng một điều: *ký tự này có thuộc tập đá quý không?* Đó là câu hỏi **thành viên của tập hợp**.
- Câu hỏi "có thuộc tập không" là việc của **tập băm (hash set)**: tra cứu trung bình O(1). Dựng tập một lần, rồi quét đá một lượt.
- Vì chỉ có tối đa 52 chữ cái, ta cũng có thể dùng một mảng đánh dấu 128 ô theo mã ASCII; về bản chất vẫn là "bảng tra cứu".

### Kiến thức cần có trước

- Duyệt từng ký tự của chuỗi.
- Tập băm: `set` (Python), `Set` (JS/TS), `HashSet<char>` (C#).
- Mẫu "ghi nhớ để tra cứu nhanh" như ở [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Với `jewels = "aA"`, `stones = "aAAbbbb"`:

```mermaid
flowchart LR
    J["jewels = aA"] --> S["Tập đá quý {a, A}"]
    S --> C1["a: có → 1"]
    C1 --> C2["A: có → 2"]
    C2 --> C3["A: có → 3"]
    C3 --> C4["b, b, b, b: không"]
    C4 --> R(["Kết quả 3"])
```

Mỗi viên đá chỉ đi qua một câu hỏi:

```mermaid
flowchart TD
    X["Lấy viên đá c"] --> Q{"c có trong tập đá quý?"}
    Q -- "Có" --> INC["count += 1"] --> N["Viên tiếp theo"]
    Q -- "Không" --> N
    N --> X
```

### Các bước giải

1. Đưa mọi ký tự của `jewels` vào một tập băm.
2. Duyệt `stones`, đếm các ký tự có trong tập.
3. Trả về số đếm.

### Độ phức tạp

- **Thời gian:** O(j + s): dựng tập O(j), quét đá O(s).
- **Bộ nhớ:** O(j) cho tập (tối đa 52 phần tử, nên thực chất là hằng số).

### Sau bài này bạn nên biết

- Khi phải hỏi lặp đi lặp lại "phần tử này có thuộc nhóm kia không", hãy **dựng tập trước**, đừng quét lại mỗi lần.
- Bảng chữ cái nhỏ và cố định thì mảng đánh dấu theo mã ký tự cũng là một bảng băm "hoàn hảo".
- Chú ý phân biệt hoa thường: đề bài coi `a` và `A` là hai loại khác nhau, nên không được chuẩn hóa về chữ thường.

### Bài nâng cao gợi ý

- [383. Ransom Note](#p0383): thay vì "có hay không", phải đếm số lần xuất hiện của từng ký tự.
- [242. Valid Anagram](#p0242): so sánh hai bảng đếm tần suất.
- [349. Intersection of Two Arrays](#p0349): giao của hai tập, cùng ý dựng tập rồi tra cứu.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

---

## <a id="p0781"></a>781. Rabbits in Forest

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/rabbits-in-forest/) · [Lời giải 4 ngôn ngữ](../../medium/0781-rabbits-in-forest/)

### Bài toán hỏi gì

Trong rừng có một số con thỏ, mỗi con có một màu. Hỏi vài con thỏ: "có bao nhiêu con **khác** cùng màu với bạn?", các câu trả lời nằm trong một mảng. Tìm số thỏ ít nhất có thể có trong rừng.

### Cách nghĩ

- **Dịch câu trả lời:** con thỏ trả lời `a` nghĩa là nhóm màu của nó có **đúng `a + 1` con** (tính cả nó).
- Để ít thỏ nhất, ta muốn các con trả lời giống nhau **dùng chung nhóm màu** càng nhiều càng tốt. Nhưng một nhóm kích thước `a + 1` chỉ chứa được tối đa `a + 1` con đã được hỏi.
- Hai con trả lời khác nhau **không thể** cùng màu (vì nhóm của chúng có kích thước khác nhau). Vậy bài toán tách độc lập theo từng giá trị câu trả lời.
- Với `c` con cùng trả lời `a`: cần ít nhất `ceil(c / (a + 1))` nhóm, mỗi nhóm đóng góp đủ `a + 1` con (kể cả những con không được hỏi). Đây là phép **tham lam lấp đầy từng nhóm**: lấp đầy nhóm trước rồi mới mở nhóm mới không bao giờ tệ hơn.
- Ví dụ `[10, 10, 10]`: ba con cùng một nhóm 11 con, đáp án 11, không phải 33.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm.
- Phép chia làm tròn lên với số nguyên: `ceil(c / s) = (c + s - 1) / s`.
- Lập luận tham lam đơn giản: gom nhóm tối đa.

### Ý tưởng và sơ đồ

Với `answers = [1, 1, 2]`:

```mermaid
flowchart TD
    A["Đếm: {1: 2 con, 2: 1 con}"] --> B["Câu trả lời 1: nhóm cỡ 2<br/>2 con → 1 nhóm → 2 thỏ"]
    A --> C["Câu trả lời 2: nhóm cỡ 3<br/>1 con → 1 nhóm → 3 thỏ"]
    B --> S(["Tổng 2 + 3 = 5"])
    C --> S
```

Khi số con vượt sức chứa một nhóm, ví dụ năm con trả lời `1` (nhóm cỡ 2):

```mermaid
flowchart LR
    R["5 con trả lời 1"] --> G1["Nhóm 1: 2 con"]
    R --> G2["Nhóm 2: 2 con"]
    R --> G3["Nhóm 3: 1 con + 1 con chưa hỏi"]
    G1 --> T(["3 nhóm x 2 = 6 thỏ"])
    G2 --> T
    G3 --> T
```

### Các bước giải

1. Đếm số con cho mỗi câu trả lời `a`.
2. Với mỗi cặp `(a, c)`: `size = a + 1`, `groups = (c + size - 1) / size`, cộng `groups * size` vào tổng.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm và một lượt qua các giá trị khác nhau.
- **Bộ nhớ:** O(m), m là số câu trả lời khác nhau.

### Sau bài này bạn nên biết

- Đọc kỹ câu chữ: "bao nhiêu con **khác**" nên kích thước nhóm là `a + 1`, không phải `a`. Đây là lỗi lệch một hay gặp.
- Khi các phần tử chỉ có thể kết hợp với phần tử **cùng loại**, hãy tách bài theo từng loại rồi cộng lại.
- Công thức chia làm tròn lên bằng số nguyên tránh lỗi số thực.

### Bài nâng cao gợi ý

- [1282. Group the People Given the Group Size They Belong To](#p1282): cùng ý gom người theo kích thước nhóm, nhưng phải xuất ra các nhóm cụ thể.
- [846. Hand of Straights](11-tham-lam.md#p0846): chia các lá bài thành các nhóm liên tiếp, tham lam kết hợp đếm tần suất.
- [621. Task Scheduler](11-tham-lam.md#p0621): lập luận đếm theo nhóm và khe trống để tìm giá trị nhỏ nhất.

### Bài liên quan (cùng tag)

- [2598. Smallest Missing Non-negative Integer After Operations](05-toan-va-bit.md#p2598) (Array, Greedy, Hash Table, Math)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Hash Table, Math)
- [268. Missing Number](#p0268) (Array, Hash Table, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Array, Hash Table, Math)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Array, Hash Table, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Hash Table, Math)

---

## <a id="p0791"></a>791. Custom Sort String

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/custom-sort-string/) · [Lời giải 4 ngôn ngữ](../../medium/0791-custom-sort-string/)

### Bài toán hỏi gì

Chuỗi `order` liệt kê một số chữ cái khác nhau theo một thứ tự tùy chọn. Hãy hoán vị chuỗi `s` sao cho các chữ của `s` có mặt trong `order` xuất hiện theo đúng thứ tự đó; các chữ không có trong `order` đứng ở đâu cũng được.

### Cách nghĩ

- **Cách thẳng:** sắp `s` bằng một hàm so sánh tùy chỉnh, khóa của mỗi chữ là vị trí của nó trong `order` (chữ không có thì cho khóa tùy ý, ví dụ 26). O(n log n), đúng và ngắn gọn.
- **Câu hỏi giúp làm tốt hơn:** bảng chữ cái chỉ có 26 chữ. Khi số loại giá trị rất nhỏ, sắp xếp bằng so sánh là thừa: dùng **sắp xếp đếm** (counting sort). Đếm mỗi chữ xuất hiện bao nhiêu lần trong `s`, rồi **in ra theo thứ tự của `order`**, mỗi chữ lặp lại đúng số lần đếm được.
- Các chữ không có trong `order` được viết nối vào cuối (đầu hay giữa cũng hợp lệ). Vì thế bài có nhiều đáp án đúng; bộ kiểm thử của repo kiểm tra tính chất: kết quả là hoán vị của `s`, và các chữ có trong `order` đi theo đúng thứ tự tương đối của `order`.
- Bài này là ví dụ nhỏ cho một ý lớn: **"thứ tự" chỉ là một ánh xạ từ giá trị sang hạng**, có thể thay bảng chữ cái chuẩn bằng bất kỳ bảng nào.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử hoặc bảng băm.
- Sắp xếp đếm và sắp xếp với khóa tùy chỉnh.
- [242. Valid Anagram](#p0242): so hai chuỗi bằng bảng đếm.

### Ý tưởng và sơ đồ

Với `order = "cba"`, `s = "abcdab"`:

```mermaid
flowchart LR
    C["Đếm s:<br/>a:2, b:2, c:1, d:1"] --> O1["theo order: c → 'c'"]
    O1 --> O2["b → 'bb'"] --> O3["a → 'aa'"]
    O3 --> REST["chữ còn lại: d → 'd'"]
    REST --> R(["'cbbaad'"])
```

Hai cách nghĩ và chi phí của chúng:

```mermaid
flowchart TD
    Q{"Số loại giá trị nhỏ<br/>(26 chữ cái)?"} -- "Không" --> SORT["sắp xếp với khóa = hạng trong order<br/>O(n log n)"]
    Q -- "Có" --> CNT["đếm rồi in theo order<br/>O(|order| + n)"]
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi chữ trong `s`.
2. Duyệt `order`: với mỗi chữ, nối nó `count` lần vào kết quả rồi đặt `count = 0`.
3. Nối mọi chữ còn `count > 0`, mỗi chữ `count` lần.

### Độ phức tạp

- **Thời gian:** O(|order| + |s|).
- **Bộ nhớ:** O(26) cho bảng đếm, cộng chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi miền giá trị nhỏ (chữ cái, chữ số, điểm số), **sắp xếp đếm** thắng sắp xếp so sánh.
- "Thứ tự tùy chỉnh" = ánh xạ giá trị → hạng; dùng được cả cho sắp xếp lẫn kiểm tra một danh sách đã đúng thứ tự chưa.
- Nhớ đặt lại bảng đếm về 0 sau khi in chữ trong `order`, nếu không chữ đó bị in hai lần ở bước cuối.
- Bài có nhiều đáp án: kiểm tra bằng tính chất (hoán vị + thứ tự tương đối), không so chuỗi cứng.

### Bài nâng cao gợi ý

- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): sắp theo tần suất, cũng dùng bảng đếm (hoặc bucket sort).
- [1122. Relative Sort Array](17-sap-xep-heap-chia-de-tri.md#p1122): cùng ý tưởng trên mảng số, phần không có trong thứ tự thì sắp tăng dần.
- [953. Verifying an Alien Dictionary](#p0953): dùng bảng hạng tùy chỉnh để kiểm tra một danh sách từ đã đúng thứ tự chưa.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Hash Table, Sorting, String)
- [242. Valid Anagram](#p0242) (Hash Table, Sorting, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Hash Table, Sorting, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Hash Table, Sorting, String)
- [692. Top K Frequent Words](#p0692) (Hash Table, Sorting, String)

---

## <a id="p0792"></a>792. Number of Matching Subsequences

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Binary Search, Dynamic Programming, Trie, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-matching-subsequences/) · [Lời giải 4 ngôn ngữ](../../medium/0792-number-of-matching-subsequences/)

### Bài toán hỏi gì

Cho chuỗi `s` và một danh sách từ. Đếm xem bao nhiêu từ là **dãy con** của `s`, tức là lấy được từ `s` bằng cách xóa bớt ký tự mà không đổi thứ tự (từ trùng lặp được đếm riêng).

### Cách nghĩ

- **Ngây thơ:** với mỗi từ, chạy hai con trỏ như [392. Is Subsequence](02-hai-con-tro.md#p0392). Mỗi lần kiểm tra quét lại cả `s`, tổng O(|s| · số từ): với `s` dài 5·10⁴ và 5000 từ thì quá chậm.
- **Quan sát 1:** so khớp dãy con theo kiểu **tham lam** (gặp ký tự cần thì lấy ngay) luôn tối ưu. Vậy trạng thái của một từ chỉ là **vị trí ký tự tiếp theo nó đang chờ**.
- **Quan sát 2:** việc quét `s` là giống nhau cho mọi từ. Thay vì quét `s` một lần cho mỗi từ, hãy quét `s` **một lần duy nhất** và cho tất cả các từ cùng tiến.
- **Câu hỏi then chốt:** khi `s` hiện ra ký tự `c`, những từ nào tiến được? Chính là những từ đang chờ `c`. Nên ta xếp các từ vào **26 "phòng chờ"** theo ký tự chúng đang chờ. Gặp `c`, ta mở phòng `c`, cho từng từ trong đó tiến một bước rồi chuyển sang phòng của ký tự kế tiếp (hoặc đếm nếu từ đã khớp hết).
- Mỗi từ chỉ di chuyển một lần cho mỗi ký tự của nó, nên tổng công việc là |s| cộng tổng độ dài các từ.
- **Cách khác:** lưu danh sách vị trí của mỗi ký tự trong `s` rồi tìm nhị phân vị trí kế tiếp cho từng ký tự của từ; cũng nhanh, thêm thừa số log.

### Kiến thức cần có trước

- Kiểm tra dãy con bằng hai con trỏ: [392. Is Subsequence](02-hai-con-tro.md#p0392).
- Gom nhóm bằng mảng 26 danh sách (bucket theo chữ cái).

### Ý tưởng và sơ đồ

Ví dụ `s = "abcde"`, từ: `a`, `bb`, `acd`, `ace`. Ghi `từ@vị trí` để chỉ ký tự đang chờ:

```mermaid
flowchart TD
    S0["Ban đầu<br/>phòng a: a@0, acd@0, ace@0<br/>phòng b: bb@0"] --> S1["Đọc 'a'<br/>a xong (đếm 1)<br/>acd@1 sang phòng c, ace@1 sang phòng c"]
    S1 --> S2["Đọc 'b'<br/>bb@1 vẫn chờ b, vào phòng b mới"]
    S2 --> S3["Đọc 'c'<br/>acd@2 sang phòng d, ace@2 sang phòng e"]
    S3 --> S4["Đọc 'd'<br/>acd xong (đếm 2)"]
    S4 --> S5["Đọc 'e'<br/>ace xong (đếm 3)"]
    S5 --> R(["Kết quả 3, bb còn chờ 'b'"])
```

Xử lý một ký tự của `s`:

```mermaid
flowchart TD
    C["Đọc ký tự c của s"] --> T["Lấy toàn bộ phòng c<br/>thay bằng phòng rỗng"]
    T --> W["Với mỗi (từ i, vị trí p)"]
    W --> P["p = p + 1"]
    P --> Q{"p = độ dài từ?"}
    Q -- "Có" --> CNT["count + 1"]
    Q -- "Không" --> MV["Đưa (i, p) vào phòng words[i][p]"]
```

Lưu ý thay phòng `c` bằng phòng **mới** trước khi duyệt: từ như `bb` cần `b` lần nữa phải chờ ký tự `b` **sau**, không được dùng lại ký tự hiện tại.

### Các bước giải

1. Đưa mỗi từ vào phòng của ký tự đầu tiên với vị trí 0.
2. Duyệt từng ký tự `c` của `s`: lấy phòng `c` ra, gán phòng `c` thành rỗng.
3. Với mỗi cặp `(i, p)` vừa lấy: tăng `p`; nếu hết từ thì đếm, nếu không thì đưa vào phòng của `words[i][p]`.
4. Trả về số đếm.

### Độ phức tạp

- **Thời gian:** O(|s| + tổng độ dài các từ).
- **Bộ nhớ:** O(số từ) cho các phòng chờ.

### Sau bài này bạn nên biết

- Khi nhiều truy vấn cùng quét một chuỗi, hãy **xử lý song song** chúng trong một lần quét, mỗi truy vấn giữ trạng thái nhỏ.
- Mẫu "phòng chờ theo sự kiện kế tiếp" (bucket theo ký tự chờ) là phiên bản đơn giản của ý tưởng automat.
- Bẫy: cập nhật phòng đang duyệt tại chỗ dễ khiến một từ dùng một ký tự hai lần.

### Bài nâng cao gợi ý

- [524. Longest Word in Dictionary through Deleting](02-hai-con-tro.md#p0524): cũng kiểm tra nhiều từ là dãy con, thêm tiêu chí chọn từ tốt nhất.
- [1023. Camelcase Matching](02-hai-con-tro.md#p1023): so khớp dãy con có thêm ràng buộc về chữ hoa.
- [115. Distinct Subsequences](10-quy-hoach-dong.md#p0115): đếm số cách một chuỗi xuất hiện như dãy con, cần quy hoạch động.
- [2486. Append Characters to String to Make Subsequence](11-tham-lam.md#p2486): so khớp tham lam để biết phần còn thiếu.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Dynamic Programming, Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Dynamic Programming, Hash Table, String, Trie)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Dynamic Programming, Sorting, String, Trie)
- [692. Top K Frequent Words](#p0692) (Array, Hash Table, Sorting, String, Trie)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, Sorting, String, Trie)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, Dynamic Programming, Hash Table, Sorting, String)

---

## <a id="p0804"></a>804. Unique Morse Code Words

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-morse-code-words/) · [Lời giải 4 ngôn ngữ](../../easy/0804-unique-morse-code-words/)

### Bài toán hỏi gì

Mỗi chữ cái thường có một mã Morse. Viết mỗi từ thành chuỗi Morse bằng cách nối mã của từng chữ, rồi đếm xem có bao nhiêu chuỗi Morse **khác nhau**.

### Cách nghĩ

- Điều thú vị: hai từ khác nhau vẫn có thể cho **cùng** một chuỗi Morse, vì khi nối các mã lại ta không chèn dấu ngăn cách. Ví dụ `"gin"` và `"zen"` đều thành `--...-.`.
- Vậy ta không thể đếm số từ khác nhau, mà phải đếm số **bản mã hóa** khác nhau.
- "Đếm số giá trị khác nhau" là việc của **tập hợp băm**: mã hóa từng từ, cho vào tập, kích thước tập là đáp án.
- Không cần mẹo gì thêm; bài này luyện thói quen **chuẩn hóa dữ liệu thành một khóa** rồi để bảng băm lo phần so sánh.

### Kiến thức cần có trước

- Bảng tra theo chữ cái: chỉ số `ch - 'a'`.
- Tập hợp băm (`set`, `Set`, `HashSet`).
- Ý tưởng "khóa chuẩn hóa" như trong [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

```mermaid
flowchart LR
    W1["gin"] --> C1["--. .. -."] --> K1["--...-."]
    W2["zen"] --> C2["--.. . -."] --> K1
    W3["gig"] --> C3["--. .. --."] --> K2["--...--."]
    W4["msg"] --> C4["-- ... --."] --> K2
    K1 --> S(["Tập có 2 phần tử"])
    K2 --> S
```

Mỗi từ đi qua cùng một "máy mã hóa", và tập hợp tự loại bỏ trùng lặp:

```mermaid
flowchart TD
    A["Lấy từ w"] --> B["Nối MORSE[ch] cho mọi ch trong w"]
    B --> C["Thêm chuỗi vào tập codes"]
    C --> Q{"Còn từ?"}
    Q -- "Có" --> A
    Q -- "Không" --> R(["Trả về số phần tử của codes"])
```

### Các bước giải

1. Lưu 26 mã Morse trong một mảng theo thứ tự chữ cái.
2. Với mỗi từ, nối mã của từng chữ thành một chuỗi.
3. Thêm chuỗi vào tập hợp.
4. Trả về kích thước tập hợp.

### Độ phức tạp

- **Thời gian:** O(L), L là tổng số chữ cái (mỗi mã dài tối đa 4 ký hiệu).
- **Bộ nhớ:** O(L) cho các chuỗi đã mã hóa.

### Sau bài này bạn nên biết

- Mã hóa không có dấu ngăn cách thì **không còn đơn ánh**: hai đầu vào khác nhau có thể trùng đầu ra.
- Mẫu "biến mỗi phần tử thành một khóa chuẩn, rồi đếm hoặc gom nhóm theo khóa" xuất hiện rất thường xuyên.
- Trong vòng lặp nối chuỗi dài, dùng `join` hoặc `StringBuilder` thay vì cộng chuỗi lặp lại.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom các từ là hoán vị của nhau bằng khóa chuẩn hóa.
- [290. Word Pattern](#p0290): kiểm tra ánh xạ một-một giữa chữ và từ.
- [205. Isomorphic Strings](#p0205): cùng chủ đề ánh xạ ký tự, cần kiểm tra cả hai chiều.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p0811"></a>811. Subdomain Visit Count

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/subdomain-visit-count/) · [Lời giải 4 ngôn ngữ](../../medium/0811-subdomain-visit-count/)

### Bài toán hỏi gì

Mỗi dòng dữ liệu cho số lượt truy cập và một tên miền như `a.b.c`. Một lượt truy cập vào tên miền cũng được tính cho mọi tên miền cha của nó (`b.c` và `c`). Trả về tổng lượt truy cập của từng tên miền dưới dạng chuỗi `"số tên_miền"`, thứ tự tùy ý.

### Cách nghĩ

- Bài này là **đếm gom nhóm**: cộng dồn số lượt theo khóa là tên miền. Câu hỏi duy nhất là mỗi dòng đóng góp vào **những khóa nào**.
- Tên miền cha của `discuss.leetcode.com` là `leetcode.com` và `com`: chính là các **hậu tố** của tên miền bắt đầu ngay sau mỗi dấu chấm.
- Vậy tách tên miền theo dấu `.`, rồi với mỗi vị trí bắt đầu `i`, ghép các phần từ `i` trở đi thành một khóa và cộng số lượt vào bảng băm.
- Một tên miền có tối đa 3 phần, nên mỗi dòng chỉ sinh tối đa 3 khóa.

### Kiến thức cần có trước

- Tách và ghép chuỗi (`split`, `join`).
- Bảng băm đếm tần suất (`Counter`, `Map`, `Dictionary`).

### Ý tưởng và sơ đồ

Một dòng sinh ra các khóa như sau:

```mermaid
flowchart LR
    L["900 google.mail.com"] --> P["Các phần:<br/>google | mail | com"]
    P --> K1["google.mail.com += 900"]
    P --> K2["mail.com += 900"]
    P --> K3["com += 900"]
```

Gộp nhiều dòng vào cùng một bảng:

```mermaid
flowchart TD
    A["900 google.mail.com"] --> M["Bảng đếm"]
    B["50 yahoo.com"] --> M
    C["1 intel.mail.com"] --> M
    D["5 wiki.org"] --> M
    M --> R(["com: 951, mail.com: 901, google.mail.com: 900,<br/>yahoo.com: 50, wiki.org: 5, org: 5, intel.mail.com: 1"])
```

### Các bước giải

1. Với mỗi dòng, tách thành số lượt và tên miền.
2. Tách tên miền theo `.`; với mỗi chỉ số bắt đầu `i`, ghép các phần từ `i` tới cuối và cộng số lượt vào bảng.
3. Duyệt bảng, sinh chuỗi `"số tên_miền"` cho mỗi khóa.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài dữ liệu vào), vì mỗi tên miền có tối đa 3 phần.
- **Bộ nhớ:** O(số tên miền khác nhau).

### Sau bài này bạn nên biết

- Nhiều bài "phân cấp" (tên miền, đường dẫn thư mục, gói phần mềm) quy về **liệt kê mọi tiền tố hoặc hậu tố** rồi đếm.
- Đọc kỹ cấu trúc chuỗi đầu vào: ở đây dấu cách ngăn số và tên miền, dấu chấm ngăn các cấp.
- Khi đề cho trả về "thứ tự tùy ý", không cần sắp xếp, tiết kiệm O(k log k).

### Bài nâng cao gợi ý

- [609. Find Duplicate File in System](#p0609): phân tích chuỗi đường dẫn rồi gom nhóm bằng bảng băm.
- [929. Unique Email Addresses](#p0929): chuẩn hóa chuỗi theo quy tắc rồi đếm giá trị khác nhau.
- [692. Top K Frequent Words](#p0692): đếm tần suất rồi chọn k phần tử lớn nhất.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, String)
- [819. Most Common Word](#p0819) (Array, Counting, Hash Table, String)
- [1160. Find Words That Can Be Formed by Characters](#p1160) (Array, Counting, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Counting, Hash Table, String)
- [1366. Rank Teams by Votes](#p1366) (Array, Counting, Hash Table, String)
- [1684. Count the Number of Consistent Strings](#p1684) (Array, Counting, Hash Table, String)

---

## <a id="p0819"></a>819. Most Common Word

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/most-common-word/) · [Lời giải 4 ngôn ngữ](../../easy/0819-most-common-word/)

### Bài toán hỏi gì

Cho một đoạn văn có chữ hoa, chữ thường và dấu câu, cùng danh sách từ bị cấm. Trả về từ (viết thường) xuất hiện nhiều nhất mà không bị cấm; đề đảm bảo đáp án duy nhất.

### Cách nghĩ

- Bài gồm hai phần rõ ràng: **chuẩn hoá** văn bản thành danh sách từ sạch, rồi **đếm tần suất**.
- **Chuẩn hoá:** từ không phân biệt hoa thường, và mọi dấu câu đều là ranh giới giữa các từ. Vậy hạ hết về chữ thường và coi **mọi ký tự không phải chữ cái** là dấu phân cách.
- **Bẫy thường gặp:** chỉ tách theo dấu cách. Khi đó `"b,b,b"` thành một từ duy nhất thay vì ba lần chữ `b`, và `"ball,"` khác `"ball"`.
- **Đếm:** bảng băm `từ → số lần`; tập băm cho danh sách cấm để kiểm tra O(1). Có thể giữ luôn từ tốt nhất trong lúc đếm để khỏi duyệt lại bảng.

### Kiến thức cần có trước

- Bảng băm để đếm tần suất, như [242. Valid Anagram](#p0242).
- Xử lý chuỗi cơ bản: chuyển chữ thường, tách chuỗi, biểu thức chính quy đơn giản.

### Ý tưởng và sơ đồ

Luồng xử lý:

```mermaid
flowchart LR
    P["Đoạn văn gốc"] --> L["Hạ chữ thường"]
    L --> S["Tách theo mọi<br/>ký tự không phải chữ"]
    S --> F["Bỏ chuỗi rỗng<br/>và từ bị cấm"]
    F --> C["Đếm bằng bảng băm"]
    C --> M(["Từ có số đếm lớn nhất"])
```

Với đoạn văn mẫu có từ cấm `hit`: sau khi tách, `ball` xuất hiện 2 lần (`ball,` và `BALL`), `hit` 3 lần nhưng bị cấm, các từ khác 1 lần, nên đáp án là `ball`.

### Các bước giải

1. Đưa danh sách từ cấm vào tập băm.
2. Hạ đoạn văn về chữ thường, tách theo các dãy ký tự không phải chữ cái, bỏ phần rỗng.
3. Với mỗi từ không bị cấm, tăng số đếm và cập nhật từ tốt nhất nếu số đếm vượt kỷ lục.
4. Trả về từ tốt nhất.

### Độ phức tạp

- **Thời gian:** O(P + B), với P là độ dài đoạn văn và B là tổng độ dài các từ cấm.
- **Bộ nhớ:** O(P + B) cho các từ, bảng đếm và tập cấm.

### Sau bài này bạn nên biết

- Bài xử lý văn bản hãy **chuẩn hoá trước** (hoa thường, dấu câu) rồi mới đếm; phần lớn lỗi nằm ở bước tách từ.
- Mẫu **"đếm bằng bảng băm, lọc bằng tập băm"** dùng lại ở rất nhiều bài.
- Khi tự cài bộ tách từ trong vòng lặp, nhớ xử lý từ cuối cùng (thêm ký tự phân cách "lính canh" ở cuối).

### Bài nâng cao gợi ý

- [692. Top K Frequent Words](#p0692): không chỉ một từ mà k từ, kèm luật phá hoà theo thứ tự từ điển.
- [347. Top K Frequent Elements](#p0347): đếm tần suất rồi chọn k phần tử, dùng heap hoặc bucket sort.
- [290. Word Pattern](#p0290): tách từ rồi kiểm tra song ánh bằng hai bảng băm.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Array, Counting, Hash Table, String)
- [1160. Find Words That Can Be Formed by Characters](#p1160) (Array, Counting, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Counting, Hash Table, String)
- [1366. Rank Teams by Votes](#p1366) (Array, Counting, Hash Table, String)
- [1684. Count the Number of Consistent Strings](#p1684) (Array, Counting, Hash Table, String)

---

## <a id="p0822"></a>822. Card Flipping Game

**Độ khó:** Trung bình · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/card-flipping-game/) · [Lời giải 4 ngôn ngữ](../../medium/0822-card-flipping-game/)

### Bài toán hỏi gì

Mỗi lá bài có một số ở mặt trước và một số ở mặt sau. Sau khi lật tùy ý các lá, một số được gọi là "tốt" nếu nó nằm ở mặt úp của ít nhất một lá và không nằm ở mặt ngửa của lá nào. Tìm số tốt nhỏ nhất có thể đạt được, hoặc 0 nếu không có.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách lật, 2ⁿ khả năng. Không khả thi, và cũng không cần: đây là bài **lập luận**, không phải bài tìm kiếm.
- **Đảo câu hỏi:** thay vì hỏi "số nào tốt được", hãy hỏi "số nào **không bao giờ** tốt được?". Nếu một lá có cùng số `x` ở cả hai mặt, thì dù lật thế nào `x` cũng ngửa lên, nên `x` bị loại vĩnh viễn.
- **Chứng minh phần còn lại đều được:** lấy số `x` xuất hiện ở đâu đó và không bị loại. Lật mọi lá có chứa `x` sao cho `x` úp xuống. Không lá nào có `x` ở cả hai mặt, nên việc này không bao giờ đẩy `x` lên mặt ngửa; các lá khác không liên quan tới `x`. Vậy `x` tốt.
- Kết luận: đáp án là số nhỏ nhất trên mọi mặt bài mà không thuộc tập "hai mặt giống nhau". Chỉ cần một tập băm và một lượt quét.

### Kiến thức cần có trước

- Tập băm để loại trừ phần tử, như [217. Contains Duplicate](#p0217).
- Kỹ năng lập luận "điều kiện cần và đủ": chỉ ra cái gì bị cấm, rồi chứng minh mọi thứ khác đều làm được.

### Ý tưởng và sơ đồ

Với mặt trước `[1, 2, 4, 4, 7]`, mặt sau `[1, 3, 4, 1, 3]`:

```mermaid
flowchart TD
    C["Các lá: (1,1) (2,3) (4,4) (4,1) (7,3)"] --> B["Hai mặt giống nhau:<br/>tập cấm = {1, 4}"]
    C --> A["Mọi số xuất hiện:<br/>{1, 2, 3, 4, 7}"]
    B --> F["Bỏ số cấm: {2, 3, 7}"]
    A --> F
    F --> R(["Nhỏ nhất: 2"])
```

Vì sao số 2 tốt được: lá `(2, 3)` lật cho 2 úp xuống, không lá nào khác có số 2 ngửa.

```mermaid
flowchart LR
    X["Số x không bị cấm"] --> S["Lật mọi lá chứa x<br/>để x úp xuống"]
    S --> Q{"Lá nào có x<br/>ở cả hai mặt?"}
    Q -- "Không (vì x không bị cấm)" --> G(["x ngửa ở đâu cũng không có: x tốt"])
```

### Các bước giải

1. Duyệt các lá, thu tập `both` gồm các số `x` có mặt trước bằng mặt sau.
2. Duyệt mọi số ở mặt trước và mặt sau, giữ số nhỏ nhất không thuộc `both`.
3. Trả về số đó, hoặc 0 nếu không có.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho tập băm.

### Sau bài này bạn nên biết

- Bài có đề dài và nhiều thao tác đôi khi rút về một **điều kiện đơn giản**; hãy tìm cái bị cấm tuyệt đối trước.
- Luôn chứng minh chiều ngược lại ("mọi thứ không bị cấm đều đạt được") để tin rằng điều kiện là đủ.
- Đọc kỹ định nghĩa: số tốt phải úp trên ít nhất một lá, nên chỉ xét các số thực sự xuất hiện.

### Bài nâng cao gợi ý

- [41. First Missing Positive](#p0041): tìm giá trị nhỏ nhất thỏa điều kiện "không có mặt", cần mẹo đánh dấu tại chỗ.
- [645. Set Mismatch](#p0645): dùng tập băm hoặc đánh dấu để tìm số bị lặp và số bị thiếu.
- [1. Two Sum](#p0001): bài khởi đầu của mẫu tập băm làm bộ lọc tra cứu.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p0840"></a>840. Magic Squares In Grid

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/magic-squares-in-grid/) · [Lời giải 4 ngôn ngữ](../../medium/0840-magic-squares-in-grid/)

### Bài toán hỏi gì

Cho một lưới số nguyên. Đếm số ô vuông con 3 × 3 là **ma phương**: chứa mỗi số từ 1 đến 9 đúng một lần, và tổng mỗi hàng, mỗi cột, hai đường chéo đều bằng nhau.

### Cách nghĩ

- Lưới tối đa 10 × 10 nên chỉ có tối đa 64 ô 3 × 3; kiểm tra trực tiếp từng ô là đủ. Thử thách nằm ở việc kiểm tra **đúng và đủ**, không sót điều kiện.
- **Tổng chung là bao nhiêu?** `1 + 2 + … + 9 = 45`, chia đều cho ba hàng nên mỗi hàng (và mỗi cột, mỗi đường chéo) phải bằng 15.
- **Câu hỏi then chốt: ô giữa có thể là gì?** Cộng hàng giữa, cột giữa và hai đường chéo: bốn đường này phủ ô giữa **bốn lần** và mỗi ô khác đúng một lần. Vậy `4 · 15 = 45 + 3 · giữa`, suy ra ô giữa bắt buộc là **5**. Đây là bộ lọc rẻ, loại ngay đa số ô.
- **Bẫy:** tổng các đường bằng 15 chưa đủ. Ô `[[5,5,5],[5,5,5],[5,5,5]]` hay ô có số 0 và 10 vẫn cho tổng 15 ở mọi đường. Phải kiểm tra riêng điều kiện "đủ 1..9, không trùng". Lưới có thể chứa số tới 15 nên kiểm tra miền giá trị trước khi dùng làm chỉ số mảng.
- Khi giữa là 5, một đường chéo bằng 15 khi và chỉ khi hai góc đối nhau cộng lại bằng 10.

### Kiến thức cần có trước

- Duyệt mọi cửa sổ cố định trên ma trận.
- Đánh dấu đã gặp bằng mảng boolean, như khi kiểm tra Sudoku ở [36. Valid Sudoku](#p0036).
- Lập luận đếm đơn giản (tổng các đường).

### Ý tưởng và sơ đồ

Vì sao ô giữa phải là 5:

```mermaid
flowchart LR
    A["hàng giữa + cột giữa<br/>+ 2 đường chéo = 4 · 15"] --> B["phủ ô giữa 4 lần<br/>các ô khác 1 lần"]
    B --> C["60 = 45 + 3 · giữa"]
    C --> D(["giữa = 5"])
```

Thứ tự kiểm tra một cửa sổ (rẻ trước, đắt sau):

```mermaid
flowchart TD
    S["Cửa sổ 3x3 tại (r, c)"] --> Q1{"Ô giữa = 5?"}
    Q1 -- "Không" --> N(["Loại"])
    Q1 -- "Có" --> Q2{"9 số khác nhau<br/>và đều trong 1..9?"}
    Q2 -- "Không" --> N
    Q2 -- "Có" --> Q3{"3 hàng, 3 cột = 15<br/>góc đối cộng = 10?"}
    Q3 -- "Không" --> N
    Q3 -- "Có" --> Y(["Đếm +1"])
```

Ví dụ `[[4,3,8,4],[9,5,1,9],[2,7,6,2]]`: cửa sổ bắt đầu ở cột 0 có giữa 5 và qua mọi kiểm tra; cửa sổ ở cột 1 có giữa 1 nên bị loại ngay. Đáp án 1.

### Các bước giải

1. Với mỗi góc trên trái `(r, c)` của cửa sổ 3 × 3:
2. Loại nếu ô giữa khác 5.
3. Loại nếu có số ngoài `1..9` hoặc có số lặp lại.
4. Loại nếu một hàng hay một cột có tổng khác 15, hoặc một cặp góc đối có tổng khác 10.
5. Đếm các cửa sổ còn lại.

### Độ phức tạp

- **Thời gian:** O(R · C), mỗi cửa sổ tốn hằng số bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Một lập luận toán học nhỏ (ô giữa = 5) có thể trở thành bộ lọc mạnh.
- Kiểm tra "là hoán vị của 1..9" và "các tổng bằng nhau" là hai điều kiện độc lập; thiếu cái nào cũng sai.
- Đặt kiểm tra rẻ và hay loại trước để chương trình nhanh hơn.
- Luôn kiểm tra miền giá trị trước khi dùng một số làm chỉ số mảng.

### Bài nâng cao gợi ý

- [36. Valid Sudoku](#p0036): kiểm tra điều kiện "không trùng" theo hàng, cột và ô con.
- [1895. Largest Magic Square](12-ma-tran-khoang-mo-phong.md#p1895): ma phương kích thước bất kỳ, cần tổng tiền tố theo hàng, cột và đường chéo.
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tổng tiền tố 2D để tính tổng vùng nhanh.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math, Matrix)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table, Matrix)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Hash Table, Math)
- [268. Missing Number](#p0268) (Array, Hash Table, Math)

---

## <a id="p0849"></a>849. Maximize Distance to Closest Person

**Độ khó:** Trung bình · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-distance-to-closest-person/) · [Lời giải 4 ngôn ngữ](../../medium/0849-maximize-distance-to-closest-person/)

### Bài toán hỏi gì

Một dãy ghế, mỗi ghế có người (1) hoặc trống (0), có ít nhất một ghế mỗi loại. Chọn một ghế trống sao cho khoảng cách tới người ngồi gần nhất là **lớn nhất**, và trả về khoảng cách đó.

### Cách nghĩ

- **Ngây thơ:** với mỗi ghế trống, tìm người gần nhất bằng cách quét sang hai bên: O(n²). Cải tiến: tính trước khoảng cách tới người gần nhất bên trái và bên phải (hai mảng, hai lượt quét), rồi lấy min của hai: O(n) thời gian, O(n) bộ nhớ.
- **Quan sát then chốt:** ghế trống tạo thành các **dãy trống liên tiếp**, và ghế tốt nhất trong mỗi dãy là hiển nhiên. Chỉ có ba loại dãy:
  - Dãy **giữa** hai người tại `p` và `q`: ngồi chính giữa, khoảng cách `(q - p) / 2` (làm tròn xuống).
  - Dãy **sát tường trái** trước người đầu tiên tại `q`: ngồi ghế 0, khoảng cách `q`.
  - Dãy **sát tường phải** sau người cuối cùng tại `p`: ngồi ghế cuối, khoảng cách `n - 1 - p`.
- Khác biệt giữa dãy giữa và dãy sát tường là điểm hay bị sai: ở tường chỉ có **một** người láng giềng, nên ta ngồi sát tường chứ không ngồi giữa.
- Vì mỗi loại chỉ cần vị trí người ngồi trước đó, một lượt duyệt với biến `prev` là đủ, bộ nhớ O(1).

### Kiến thức cần có trước

- Duyệt mảng và nhớ "phần tử đặc biệt gần nhất trước đó".
- Phép chia nguyên và làm tròn xuống.

### Ý tưởng và sơ đồ

Với `seats = [1, 0, 0, 0, 1, 0, 1]`:

```mermaid
flowchart LR
    P0(["người tại 0"]) --> G1["dãy trống 1..3<br/>ngồi 2, khoảng cách (4-0)/2 = 2"]
    G1 --> P4(["người tại 4"])
    P4 --> G2["dãy trống 5<br/>khoảng cách (6-4)/2 = 1"]
    G2 --> P6(["người tại 6"])
    P6 --> W["tường phải: n-1-6 = 0"]
```

Kết quả là 2. Ba loại ứng viên:

```mermaid
flowchart TD
    X["Gặp người tại i"] --> Q{"prev == -1?<br/>(người đầu tiên)"}
    Q -- "Có" --> L["Ứng viên tường trái: i"]
    Q -- "Không" --> M["Ứng viên giữa: (i - prev) / 2"]
    L --> U["prev = i"]
    M --> U
    U --> E["Sau vòng lặp:<br/>ứng viên tường phải n - 1 - prev"]
```

### Các bước giải

1. `prev = -1`, `best = 0`.
2. Với mỗi ghế có người `i`: nếu `prev == -1` thì `best = i`; ngược lại `best = max(best, (i - prev) / 2)`. Đặt `prev = i`.
3. Trả về `max(best, n - 1 - prev)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "khoảng cách tới phần tử gần nhất" thường giải bằng **hai lượt quét** (trái sang, phải sang) hoặc bằng cách **xét từng khoảng trống** giữa các phần tử đặc biệt.
- Luôn kiểm tra riêng **hai đầu biên**: chúng chỉ có một láng giềng nên công thức khác với khoảng giữa.
- Bài này là bản tĩnh của [855. Exam Room](15-thiet-ke-cau-truc-du-lieu.md#p0855), nơi người đến và đi liên tục.

### Bài nâng cao gợi ý

- [855. Exam Room](15-thiet-ke-cau-truc-du-lieu.md#p0855): cùng quy tắc chọn ghế, nhưng phải trả lời nhiều lần khi người vào ra.
- [821. Shortest Distance to a Character](02-hai-con-tro.md#p0821): khoảng cách tới ký tự gần nhất, mẫu hai lượt quét.
- [1437. Check If All 1's Are at Least Length K Places Away](#p1437): cũng chỉ cần nhớ vị trí số 1 trước đó.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p0859"></a>859. Buddy Strings

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/buddy-strings/) · [Lời giải 4 ngôn ngữ](../../easy/0859-buddy-strings/)

### Bài toán hỏi gì

Cho hai chuỗi `s` và `goal`. Hỏi có thể hoán đổi đúng một cặp ký tự ở hai vị trí khác nhau trong `s` để thu được `goal` hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, đổi chỗ rồi so sánh với `goal`: O(n²) cặp, mỗi lần so sánh O(n), tổng O(n³).
- **Câu hỏi then chốt:** một lần hoán đổi chạm vào **đúng hai vị trí**. Vậy các vị trí mà `s` và `goal` khác nhau phải nằm gọn trong hai vị trí đó. Chỉ cần so sánh từng vị trí một lần.
- Có ba trường hợp tách bạch:
  - Độ dài khác nhau: không bao giờ được.
  - Hai chuỗi **đã bằng nhau**: vẫn bắt buộc phải đổi một lần, nên chỉ được khi đổi hai ký tự **giống nhau**, tức `s` có một chữ cái lặp lại. Đây là bẫy chính của bài.
  - Ngược lại: phải có **đúng hai** vị trí lệch `i`, `j` và chúng phải "chéo nhau": `s[i] == goal[j]` và `s[j] == goal[i]`.

### Kiến thức cần có trước

- Duyệt và so sánh chuỗi theo chỉ số.
- Tập hợp (set) để kiểm tra có phần tử lặp: [217. Contains Duplicate](#p0217).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A{"Cùng độ dài?"} -- "Không" --> F1(["false"])
    A -- "Có" --> B{"s == goal?"}
    B -- "Có" --> C{"s có chữ cái lặp?"}
    C -- "Có" --> T1(["true: đổi hai chữ giống nhau"])
    C -- "Không" --> F2(["false"])
    B -- "Không" --> D["Ghi các vị trí lệch"]
    D --> E{"Đúng 2 vị trí i, j<br/>và chéo nhau?"}
    E -- "Có" --> T2(["true"])
    E -- "Không" --> F3(["false"])
```

Ví dụ `s = "abcd"`, `goal = "badc"`: có bốn vị trí lệch, vượt quá hai nên dừng ngay với `false` (cần hai lần đổi chứ không phải một).

### Các bước giải

1. Nếu độ dài khác nhau, trả về `false`.
2. Nếu `s == goal`, trả về `true` khi và chỉ khi `s` có chữ cái xuất hiện ít nhất hai lần.
3. Duyệt song song, ghi lại các chỉ số lệch (dừng sớm khi vượt quá hai).
4. Trả về `true` chỉ khi có đúng hai chỉ số và chúng chéo nhau.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1) ngoài tập chữ cái (tối đa 26 chữ).

### Sau bài này bạn nên biết

- Khi một thao tác chỉ thay đổi một số **ít** vị trí, hãy đếm chỗ khác biệt thay vì thử mọi thao tác.
- Luôn kiểm tra trường hợp "đã bằng nhau nhưng vẫn bắt buộc thao tác": đề hỏi đổi **đúng một** lần, không phải "nhiều nhất một".
- Dừng sớm khi số chỗ lệch vượt ngưỡng giúp tiết kiệm trên chuỗi dài.

### Bài nâng cao gợi ý

- [1790. Check if One String Swap Can Make Strings Equal](#p1790): biến thể cho phép không đổi lần nào.
- [242. Valid Anagram](#p0242): so sánh hai chuỗi theo tần số chữ cái thay vì theo vị trí.
- [839. Similar String Groups](14-do-thi-bfs-dfs.md#p0839): dùng đúng phép kiểm tra "khác nhau ở hai vị trí" làm cạnh của đồ thị, rồi đếm thành phần liên thông.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

---

## <a id="p0884"></a>884. Uncommon Words from Two Sentences

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/uncommon-words-from-two-sentences/) · [Lời giải 4 ngôn ngữ](../../easy/0884-uncommon-words-from-two-sentences/)

### Bài toán hỏi gì

Cho hai câu, mỗi câu là các từ cách nhau bởi dấu cách. Một từ là "không chung" nếu nó xuất hiện đúng một lần ở một câu và không xuất hiện ở câu kia. Liệt kê mọi từ như vậy, theo thứ tự tùy ý.

### Cách nghĩ

- **Cách hiển nhiên:** đếm từ riêng cho mỗi câu bằng hai bảng băm, rồi kiểm tra từng từ: "đếm ở câu này bằng 1 và đếm ở câu kia bằng 0". Đúng, nhưng có thể gọn hơn.
- **Quan sát then chốt:** điều kiện "đúng một lần ở câu này và không có ở câu kia" tương đương với "**tổng số lần xuất hiện ở cả hai câu bằng 1**". Thật vậy:
  - xuất hiện một lần ở mỗi câu → tổng 2, bị loại;
  - xuất hiện hai lần trong cùng một câu → tổng 2, bị loại;
  - chỉ một lần ở đúng một câu → tổng 1, được chọn.
- Vậy chỉ cần **ghép hai câu lại** và đếm trong một bảng băm duy nhất.

### Kiến thức cần có trước

- Tách chuỗi theo dấu cách.
- Đếm tần suất bằng bảng băm (`Counter`, `Map`, `Dictionary`), như [387. First Unique Character in a String](#p0387).

### Ý tưởng và sơ đồ

Ví dụ `s1 = "this apple is sweet"`, `s2 = "this apple is sour"`:

```mermaid
flowchart LR
    A["Ghép: this apple is sweet<br/>this apple is sour"] --> B["Đếm:<br/>this 2, apple 2, is 2<br/>sweet 1, sour 1"]
    B --> C(["Giữ từ có số đếm 1:<br/>sweet, sour"])
```

Quy trình tổng quát:

```mermaid
flowchart TD
    S["Tách s1 và s2 thành các từ"] --> C["Đếm mọi từ trong một bảng băm"]
    C --> Q{"Số đếm của từ = 1?"}
    Q -- "Có" --> K["Đưa vào kết quả"]
    Q -- "Không" --> X["Bỏ qua"]
```

### Các bước giải

1. Tách cả hai câu thành danh sách từ.
2. Đếm số lần xuất hiện của mỗi từ trên cả hai danh sách trong cùng một bảng băm.
3. Trả về các từ có số đếm bằng 1.

### Độ phức tạp

- **Thời gian:** O(L), L là tổng độ dài hai câu.
- **Bộ nhớ:** O(L) cho bảng đếm.

### Sau bài này bạn nên biết

- Trước khi code nhiều điều kiện, hãy thử **viết lại điều kiện** cho gọn; ở đây hai điều kiện trên hai tập gộp thành một điều kiện trên hợp của chúng.
- Đếm tần suất bằng bảng băm là công cụ nền của rất nhiều bài chuỗi.
- Khi đề cho phép "thứ tự tùy ý", đừng tốn công sắp xếp kết quả.

### Bài nâng cao gợi ý

- [2085. Count Common Words With One Occurrence](#p2085): biến thể ngược lại, đếm từ xuất hiện đúng một lần ở **mỗi** mảng.
- [387. First Unique Character in a String](#p0387): đếm tần suất rồi tìm phần tử xuất hiện đúng một lần.
- [819. Most Common Word](#p0819): đếm từ trong đoạn văn, có thêm bước làm sạch chuỗi và loại từ cấm.
- [49. Group Anagrams](#p0049): nhóm các từ bằng bảng băm với khóa được chuẩn hóa.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p0888"></a>888. Fair Candy Swap

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/fair-candy-swap/) · [Lời giải 4 ngôn ngữ](../../easy/0888-fair-candy-swap/)

### Bài toán hỏi gì

Hai bạn mỗi người có vài hộp kẹo (cho dưới dạng số kẹo trong từng hộp), tổng số kẹo của hai người khác nhau. Mỗi người đưa cho người kia **đúng một hộp** sao cho sau khi đổi, tổng của hai người bằng nhau. Trả về kích thước hai hộp được đổi; nếu có nhiều đáp án, trả về đáp án nào cũng được.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp hộp `(x, y)`, mỗi cặp kiểm tra tổng mới. O(a · b), với 10^4 hộp mỗi bên là 10^8 phép thử.
- **Câu hỏi then chốt:** điều kiện "tổng bằng nhau sau khi đổi" thực sự đòi hỏi gì ở `x` và `y`?
  - Alice: `sumA - x + y`; Bob: `sumB - y + x`.
  - Cho bằng nhau: `y - x = (sumB - sumA) / 2`. Gọi số này là `delta`.
- Hóa ra điều kiện chỉ phụ thuộc vào **hiệu** `y - x`, một hằng số! Bài toán biến thành: tìm `x` của Alice sao cho `x + delta` có trong túi của Bob.
- Đây chính là mẫu **"phần bù"** của Two Sum ([1. Two Sum](#p0001)): với mỗi `x`, giá trị cần tìm đã xác định, tra bằng tập băm trong O(1).

### Kiến thức cần có trước

- Biến đổi đại số đơn giản để rút điều kiện.
- Tập băm (`set`, `Set`, `HashSet`) và mẫu phần bù trong [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Ví dụ Alice `[1, 2, 5]` (tổng 8), Bob `[2, 4]` (tổng 6): `delta = (6 - 8) / 2 = -1`, tức là Bob đưa hộp nhỏ hơn hộp nhận 1 kẹo.

```mermaid
flowchart TD
    S["delta = (sumB - sumA) / 2 = -1<br/>bob = {2, 4}"] --> A["x = 1: cần 0, không có"]
    A --> B["x = 2: cần 1, không có"]
    B --> C["x = 5: cần 4, có"]
    C --> R(["Trả về [5, 4]"])
```

Kiểm tra lại: Alice còn `8 - 5 + 4 = 7`, Bob còn `6 - 4 + 5 = 7`.

```mermaid
flowchart LR
    X["Mỗi x của Alice"] --> Q{"x + delta có trong tập của Bob?"}
    Q -- "Có" --> OK(["[x, x + delta]"])
    Q -- "Không" --> NX["x tiếp theo"]
```

### Các bước giải

1. Tính `delta = (tổng của Bob - tổng của Alice) / 2` (đề đảm bảo có đáp án nên hiệu này chẵn).
2. Bỏ các kích thước hộp của Bob vào một tập băm.
3. Duyệt từng `x` của Alice; nếu `x + delta` có trong tập, trả về `[x, x + delta]`.

### Độ phức tạp

- **Thời gian:** O(a + b): tính tổng, dựng tập và một lượt duyệt.
- **Bộ nhớ:** O(b) cho tập băm.

### Sau bài này bạn nên biết

- Trước khi tìm kiếm, hãy **viết điều kiện thành phương trình**: nhiều bài "chọn một cặp" rút gọn về "hiệu cố định" hoặc "tổng cố định".
- Khi điều kiện cố định một phía theo phía kia, dùng tập băm (hoặc sắp xếp + hai con trỏ / tìm kiếm nhị phân nếu muốn O(1) bộ nhớ thêm).
- Bài có nhiều đáp án hợp lệ: đừng cố tìm "đáp án đẹp nhất" khi đề không yêu cầu.

### Bài nâng cao gợi ý

- [1. Two Sum](#p0001): gốc của mẫu phần bù với bảng băm.
- [349. Intersection of Two Arrays](#p0349): luyện tra cứu chéo giữa hai mảng bằng tập băm.
- [1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013): lại là bài rút điều kiện từ tổng trước khi duyệt.

### Bài liên quan (cùng tag)

- [268. Missing Number](#p0268) (Array, Binary Search, Hash Table, Sorting)
- [349. Intersection of Two Arrays](#p0349) (Array, Binary Search, Hash Table, Sorting)
- [350. Intersection of Two Arrays II](#p0350) (Array, Binary Search, Hash Table, Sorting)
- [532. K-diff Pairs in an Array](#p0532) (Array, Binary Search, Hash Table, Sorting)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Binary Search, Hash Table, Sorting)
- [792. Number of Matching Subsequences](#p0792) (Array, Binary Search, Hash Table, Sorting)

---

## <a id="p0890"></a>890. Find and Replace Pattern

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/find-and-replace-pattern/) · [Lời giải 4 ngôn ngữ](../../medium/0890-find-and-replace-pattern/)

### Bài toán hỏi gì

Cho danh sách từ và một mẫu. Giữ lại những từ có cùng "hình dạng" với mẫu: tồn tại một cách đổi tên chữ cái **một-đối-một** biến mẫu thành từ đó. Thứ tự kết quả không quan trọng.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đổi tên chữ cái (hoán vị của 26 chữ) rồi so sánh. Không khả thi.
- **Quan sát:** ta không cần đoán cách đổi tên, vì nó **bị ép** theo từng vị trí: chữ thứ `i` của mẫu phải biến thành chữ thứ `i` của từ. Chỉ cần kiểm tra những ép buộc này có mâu thuẫn hay không.
- **Hai loại mâu thuẫn:**
  - một chữ của mẫu gặp hai chữ khác nhau trong từ (ví dụ mẫu `abb`, từ `abc`: `b` gặp cả `b` lẫn `c`);
  - hai chữ khác nhau của mẫu gặp cùng một chữ của từ (mẫu `abc`, từ `ccc`).
- Loại thứ hai rất hay bị quên. Một bảng băm chỉ chặn được loại thứ nhất, nên cần **hai bảng băm** (hai chiều), tức là kiểm tra một **song ánh**.

### Kiến thức cần có trước

- Bảng băm và thao tác "chèn nếu chưa có".
- Khái niệm ánh xạ đơn ánh / song ánh.
- Bài cùng mẫu: [205. Isomorphic Strings](#p0205).

### Ý tưởng và sơ đồ

Mẫu `abb` với hai từ `mee` và `ccc`:

```mermaid
flowchart LR
    subgraph W1["Từ 'mee'"]
        A1["m ↔ a"] --> A2["e ↔ b"] --> A3["e ↔ b: khớp"] --> R1(["Giữ"])
    end
    subgraph W2["Từ 'ccc'"]
        B1["c ↔ a"] --> B2["c ↔ b?<br/>c đã ứng với a"] --> R2(["Loại"])
    end
```

Quy trình kiểm tra tại mỗi vị trí:

```mermaid
flowchart TD
    P["Cặp (chữ của từ w, chữ của mẫu p)"] --> Q1{"fwd[w] đã có và khác p?"}
    Q1 -- "Có" --> F(["Không khớp"])
    Q1 -- "Không" --> Q2{"back[p] đã có và khác w?"}
    Q2 -- "Có" --> F
    Q2 -- "Không" --> S["Ghi fwd[w] = p, back[p] = w<br/>sang vị trí kế"]
```

### Các bước giải

1. Với mỗi từ (cùng độ dài với mẫu), tạo hai bảng `fwd` (chữ của từ → chữ của mẫu) và `back` (chiều ngược lại).
2. Duyệt từng vị trí; nếu một bảng đã lưu đối tác khác với cặp hiện tại thì loại từ.
3. Ghi nhận cặp mới; đi hết từ mà không mâu thuẫn thì giữ từ.
4. Trả về danh sách từ được giữ.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ).
- **Bộ nhớ:** O(1) cho mỗi từ (tối đa 26 mục mỗi bảng), cộng kết quả.

### Sau bài này bạn nên biết

- "Cùng hình dạng" = tồn tại **song ánh**; kiểm tra bằng hai bảng băm hoặc bằng cách **chuẩn hóa**: thay mỗi chữ bằng chỉ số lần xuất hiện đầu tiên của nó (`abb` → `0 1 1`), rồi so sánh dạng chuẩn.
- Cách chuẩn hóa còn cho phép **nhóm** nhiều từ theo hình dạng bằng một bảng băm, giống nhóm anagram trong [49. Group Anagrams](#p0049).
- Quên chiều ngược là lỗi kinh điển của dạng bài này.

### Bài nâng cao gợi ý

- [205. Isomorphic Strings](#p0205): phiên bản hai chuỗi, cùng kỹ thuật hai chiều.
- [290. Word Pattern](#p0290): song ánh giữa chữ cái và cả một từ.
- [49. Group Anagrams](#p0049): nhóm theo khóa chuẩn hóa, ý tưởng mở rộng của dạng chuẩn.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p0893"></a>893. Groups of Special-Equivalent Strings

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/groups-of-special-equivalent-strings/) · [Lời giải 4 ngôn ngữ](../../medium/0893-groups-of-special-equivalent-strings/)

### Bài toán hỏi gì

Một phép biến đổi được phép hoán đổi hai chữ cái nằm ở hai vị trí **cùng tính chẵn lẻ** (cùng chẵn hoặc cùng lẻ). Hai từ tương đương nếu biến đổi được từ này thành từ kia. Đếm số nhóm tương đương trong một danh sách các từ cùng độ dài.

### Cách nghĩ

- **Ngây thơ:** với mỗi cặp từ, thử tìm chuỗi phép hoán đổi; hoặc dùng Union-Find với một phép kiểm tra tương đương cho từng cặp. Vẫn cần một cách kiểm tra "tương đương" nhanh, và O(n²) cặp.
- **Câu hỏi then chốt:** phép hoán đổi **giữ nguyên** điều gì? Một chữ ở vị trí chẵn chỉ có thể đi tới vị trí chẵn khác. Vậy **tập nhiều phần tử (multiset) các chữ ở vị trí chẵn** không đổi, tương tự cho vị trí lẻ. Đây là **bất biến**.
- **Chiều ngược lại:** hoán đổi tùy ý trong một nhóm vị trí sinh ra **mọi** hoán vị của nhóm đó. Nên hai từ có cùng hai multiset thì chắc chắn biến đổi được sang nhau.
- Kết luận: tương đương ⇔ cùng (multiset chẵn, multiset lẻ). Biến mỗi từ thành một **khóa chuẩn** rồi đếm số khóa khác nhau, không cần so từng cặp.

### Kiến thức cần có trước

- Nhóm anagram bằng khóa chuẩn: [49. Group Anagrams](#p0049).
- Tập băm để đếm giá trị phân biệt.
- Ý niệm "bất biến" của một phép biến đổi.

### Ý tưởng và sơ đồ

Từ `"abcd"`: vị trí chẵn có `a, c`, vị trí lẻ có `b, d`, khóa `"ac|bd"`. Từ `"cdab"`: chẵn `c, a` → `"ac"`, lẻ `d, b` → `"bd"`, cùng khóa.

```mermaid
flowchart LR
    W1["abcd"] --> K1["ac | bd"]
    W2["cdab"] --> K1
    W3["cbad"] --> K1
    W4["xyzz"] --> K2["xz | yz"]
    W5["zzxy"] --> K2
    W6["zzyx"] --> K3["yz | xz"]
```

Ba khóa khác nhau `ac|bd`, `xz|yz`, `yz|xz` nên có 3 nhóm. Chú ý `zzxy` và `zzyx` rơi vào hai nhóm khác nhau: tuy cùng bộ chữ nhưng phân bố chẵn/lẻ khác nhau.

```mermaid
flowchart TD
    A["Từ w"] --> B["Tách chữ theo chỉ số chẵn / lẻ"]
    B --> C["Sắp xếp mỗi phần"]
    C --> D["Khóa = chẵn + '|' + lẻ"]
    D --> E["Thêm vào tập"]
    E --> F(["Số nhóm = kích thước tập"])
```

### Các bước giải

1. Với mỗi từ, gom các chữ ở chỉ số chẵn và ở chỉ số lẻ thành hai danh sách.
2. Sắp xếp từng danh sách, nối lại với một ký tự phân cách làm khóa.
3. Thêm khóa vào tập băm.
4. Trả về kích thước tập.

### Độ phức tạp

- **Thời gian:** O(n · L log L) với `n` từ dài `L`; đếm tần suất 26 chữ thay cho sắp xếp sẽ còn O(n · L).
- **Bộ nhớ:** O(n · L) cho các khóa.

### Sau bài này bạn nên biết

- Bài "đếm lớp tương đương" thường giải bằng **khóa chuẩn**: tìm bất biến đặc trưng đầy đủ cho lớp, rồi băm.
- Luôn kiểm tra **hai chiều**: bất biến phải được giữ (điều kiện cần) và đủ để biến đổi qua lại (điều kiện đủ).
- Dấu phân cách trong khóa giúp tránh hai cặp khác nhau ghép thành cùng một chuỗi.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): nhóm anagram, khóa chuẩn là chuỗi đã sắp xếp.
- [1657. Determine if Two Strings Are Close](#p1657): tìm đúng bất biến của hai phép biến đổi khác nhau.
- [839. Similar String Groups](14-do-thi-bfs-dfs.md#p0839): tương đương **không** có khóa chuẩn đơn giản, phải dùng Union-Find.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, String)
- [692. Top K Frequent Words](#p0692) (Array, Hash Table, Sorting, String)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, Sorting, String)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Hash Table, Sorting, String)
- [792. Number of Matching Subsequences](#p0792) (Array, Hash Table, Sorting, String)

---

## <a id="p0914"></a>914. X of a Kind in a Deck of Cards

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Math, Counting, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/) · [Lời giải 4 ngôn ngữ](../../easy/0914-x-of-a-kind-in-a-deck-of-cards/)

### Bài toán hỏi gì

Cho một bộ bài, mỗi lá ghi một số. Hỏi có thể chia **toàn bộ** bộ bài thành các nhóm có cùng kích thước `x ≥ 2`, sao cho mọi lá trong một nhóm ghi cùng một số hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi `x` từ 2 tới `n` và kiểm tra `x` có chia hết số lượng của mọi loại không: O(n · số loại), vẫn chạy được nhưng chưa thấy bản chất.
- **Quan sát:** các lá cùng số phải chia thành những nhóm đủ `x` lá, nên `x` phải **chia hết** số lượng của loại đó. Một `x` duy nhất phải chia hết **mọi** số lượng, tức `x` là **ước chung** của tất cả số lượng.
- **Câu hỏi then chốt:** *khi nào tồn tại ước chung `≥ 2`?* Mọi ước chung đều là ước của **ước chung lớn nhất (GCD)**, và chính GCD cũng là ước chung. Vậy chỉ cần GCD của các số lượng `≥ 2`.
- GCD tính bằng **thuật toán Euclid**: `gcd(a, b) = gcd(b, a mod b)`, và `gcd(0, c) = c` nên có thể bắt đầu gộp từ 0.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm.
- Ước chung lớn nhất và thuật toán Euclid.
- Tính chất: GCD của nhiều số tính được bằng cách gộp lần lượt từng cặp.

### Ý tưởng và sơ đồ

Ví dụ `deck = [1, 2, 3, 4, 4, 3, 2, 1]`:

```mermaid
flowchart LR
    A["Đếm: 1→2, 2→2, 3→2, 4→2"] --> B["g = gcd(0, 2) = 2"]
    B --> C["gcd(2, 2) = 2 ... = 2"]
    C --> R(["2 ≥ 2: chia được, x = 2"])
```

Ví dụ `deck = [1, 1, 1, 2, 2, 2, 3, 3]`: số lượng là 3, 3, 2.

```mermaid
flowchart TD
    S["Số lượng: 3, 3, 2"] --> G1["gcd(0, 3) = 3"]
    G1 --> G2["gcd(3, 3) = 3"]
    G2 --> G3["gcd(3, 2) = 1"]
    G3 --> Q{"g ≥ 2?"}
    Q -- "Không" --> F(["false"])
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi giá trị.
2. Đặt `g = 0`; với mỗi số lượng `c`, gán `g = gcd(g, c)`.
3. Trả về `g ≥ 2`.

### Độ phức tạp

- **Thời gian:** O(n + m log n): đếm O(n), mỗi lần gọi GCD trên `m` số lượng tốn O(log n).
- **Bộ nhớ:** O(m) cho bảng đếm, với `m` là số giá trị khác nhau.

### Sau bài này bạn nên biết

- "Một số phải chia hết tất cả" → nghĩ ngay tới **GCD**. Ngược lại, "một số phải là bội của tất cả" → **LCM**.
- Gộp GCD bắt đầu từ 0 là mẹo gọn vì `gcd(0, c) = c`.
- Có thể dừng sớm khi `g` về 1 vì GCD không bao giờ tăng lại.
- Trường hợp biên: một lá bài duy nhất (số lượng 1) luôn cho false.

### Bài nâng cao gợi ý

- [1071. Greatest Common Divisor of Strings](04-xu-ly-chuoi.md#p1071): GCD áp dụng cho độ dài chuỗi.
- [365. Water and Jug Problem](05-toan-va-bit.md#p0365): định lý Bézout, lượng nước đo được là bội của GCD.
- [1979. Find Greatest Common Divisor of Array](05-toan-va-bit.md#p1979): bài GCD cơ bản giữa min và max của mảng.

### Bài liên quan (cùng tag)

- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183) (Array, Counting, Euclidean Algorithm, Greatest Common Divisor, Hash Table, Math, Number Theory)
- [1819. Number of Different Subsequences GCDs](05-toan-va-bit.md#p1819) (Array, Counting, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [2521. Distinct Prime Factors of Product of Array](05-toan-va-bit.md#p2521) (Array, Euclidean Algorithm, Greatest Common Divisor, Hash Table, Math, Number Theory)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Euclidean Algorithm, Greatest Common Divisor, Hash Table, Math)
- [1250. Check If It Is a Good Array](05-toan-va-bit.md#p1250) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1979. Find Greatest Common Divisor of Array](05-toan-va-bit.md#p1979) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)

---

## <a id="p0916"></a>916. Word Subsets

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/word-subsets/) · [Lời giải 4 ngôn ngữ](../../medium/0916-word-subsets/)

### Bài toán hỏi gì

Có hai danh sách từ. Một từ của danh sách thứ nhất được gọi là "phủ hết" nếu với **mỗi** từ của danh sách thứ hai, nó chứa đủ từng chữ cái với số lần ít nhất bằng số lần trong từ đó. Liệt kê mọi từ phủ hết (thứ tự tùy ý).

### Cách nghĩ

- **Ngây thơ:** với mỗi cặp (từ của `words1`, từ của `words2`) đếm chữ và so sánh. Nếu mỗi danh sách có tới 10⁴ từ thì có 10⁸ cặp, quá chậm.
- **Quan sát:** mọi yêu cầu đều có dạng "chữ `c` xuất hiện ít nhất `k` lần". Hai yêu cầu "ít nhất 1 chữ `o`" và "ít nhất 2 chữ `o`" gộp lại chỉ còn "ít nhất 2 chữ `o`". Tức là nhiều yêu cầu trên **cùng một chữ** gộp thành **yêu cầu lớn nhất**.
- Vậy cả danh sách `words2` co lại thành **một** mảng 26 số `need[c] = max` số lần chữ `c` trong từng từ. Bài toán từ "so với mọi từ" thành "so với một mảng cố định".
- Chú ý: **không** được cộng dồn các từ của `words2` (từ `"e"` và từ `"e"` không đòi hai chữ `e`), mà phải lấy **max**, vì mỗi từ được kiểm tra riêng.

### Kiến thức cần có trước

- Đếm tần suất chữ cái bằng mảng 26 phần tử.
- So sánh "đa tập con": tần suất của A không vượt tần suất của B ở mọi chữ ([242. Valid Anagram](#p0242), [383. Ransom Note](#p0383)).

### Ý tưởng và sơ đồ

Gộp yêu cầu với `words2 = ["lo", "eo"]`:

```mermaid
flowchart LR
    A["'lo': l=1, o=1"] --> M["need = max từng chữ<br/>l=1, o=1, e=1"]
    B["'eo': e=1, o=1"] --> M
    M --> C{"Từ có đủ l, o, e?"}
    C -- "'google': l=1, o=2, e=1" --> Y(["Giữ"])
    C -- "'apple': thiếu o" --> X(["Bỏ"])
```

Toàn bộ quy trình:

```mermaid
flowchart TD
    S["words2"] --> N["Tính need[26] = max tần suất"]
    W["words1"] --> F["Với mỗi từ: đếm tần suất have[26]"]
    N --> K{"have[c] >= need[c] với mọi c?"}
    F --> K
    K -- "Có" --> R["Thêm vào kết quả"]
    K -- "Không" --> Z["Bỏ qua"]
```

### Các bước giải

1. Tạo `need[26] = 0`. Với mỗi từ của `words2`, đếm chữ và cập nhật `need[c] = max(need[c], count[c])`.
2. Với mỗi từ của `words1`, đếm chữ thành `have`.
3. Nếu `have[c] >= need[c]` với cả 26 chữ thì thêm từ vào kết quả.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(A + B), với A, B là tổng độ dài hai danh sách; phép so 26 chữ mỗi từ là hằng số.
- **Bộ nhớ:** O(1) ngoài kết quả.

### Sau bài này bạn nên biết

- Khi phải thỏa **mọi** yêu cầu cùng loại, hãy tìm cách **gộp** chúng thành một yêu cầu tương đương trước, thay vì kiểm tra từng cặp.
- Phân biệt **max** (mỗi yêu cầu được kiểm tra riêng) với **tổng** (các yêu cầu cần dùng đồng thời những chữ khác nhau).
- Mảng 26 phần tử nhanh và gọn hơn bảng băm khi bảng chữ cái nhỏ và cố định.

### Bài nâng cao gợi ý

- [383. Ransom Note](#p0383): một phép so "đa tập con" duy nhất, bài khởi động cho kỹ thuật đếm.
- [1160. Find Words That Can Be Formed by Characters](#p1160): chiều ngược lại, kiểm tra từ có ghép được từ một kho chữ.
- [49. Group Anagrams](#p0049): dùng chữ ký tần suất chữ cái làm khóa để nhóm từ.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p0929"></a>929. Unique Email Addresses

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-email-addresses/) · [Lời giải 4 ngôn ngữ](../../easy/0929-unique-email-addresses/)

### Bài toán hỏi gì

Máy chủ thư bỏ qua dấu chấm trong phần trước `@` và bỏ qua mọi thứ từ dấu `+` đầu tiên tới `@`. Cho danh sách địa chỉ, đếm xem thực sự có bao nhiêu hộp thư khác nhau nhận thư. Phần tên miền (sau `@`) giữ nguyên.

### Cách nghĩ

- **Ngây thơ:** so từng cặp địa chỉ theo luật trên: O(m²) phép so, rườm rà và chậm.
- **Câu hỏi then chốt:** hai địa chỉ "giống nhau" khi nào? Khi chúng có cùng **dạng chuẩn**. Nếu viết được một hàm biến mỗi địa chỉ thành dạng chuẩn duy nhất, bài toán đếm lớp tương đương thành bài đếm **giá trị khác nhau** bằng tập hợp băm.
- **Dạng chuẩn:** tách ở `@`; với phần trước `@`, cắt bỏ từ `+` đầu tiên, rồi xóa mọi dấu `.`; ghép lại với tên miền nguyên vẹn.
- **Bẫy:** luật chỉ áp cho phần trước `@`. Dấu chấm trong tên miền có nghĩa (`a@b.com` khác `a@bcom`), nên không được xóa dấu chấm trên cả chuỗi.

### Kiến thức cần có trước

- Xử lý chuỗi cơ bản: tách, cắt, thay thế.
- Tập hợp băm để đếm phần tử khác nhau.
- Ý tưởng "dạng chuẩn" làm khóa, như trong [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

Chuẩn hóa một địa chỉ:

```mermaid
flowchart LR
    A["test.e.mail+bob.cathy@leetcode.com"] --> B["Tách ở '@'<br/>local = test.e.mail+bob.cathy<br/>domain = leetcode.com"]
    B --> C["Cắt từ '+': test.e.mail"]
    C --> D["Xóa '.': testemail"]
    D --> E(["testemail@leetcode.com"])
```

Đếm bằng tập hợp:

```mermaid
flowchart TD
    S["Với mỗi địa chỉ"] --> N["Chuẩn hóa"]
    N --> T["Thêm vào tập seen"]
    T --> S
    T --> R(["Kết quả = kích thước seen"])
```

Với ba địa chỉ mẫu, hai địa chỉ đầu cùng chuẩn hóa thành `testemail@leetcode.com`, địa chỉ thứ ba có tên miền `lee.tcode.com` khác hẳn, nên đáp án là 2.

### Các bước giải

1. Tạo tập `seen` rỗng.
2. Với mỗi địa chỉ: tách thành `local` và `domain` ở `@`.
3. Giữ `local` tới trước dấu `+` đầu tiên (nếu có), rồi xóa mọi `.`.
4. Thêm `local + "@" + domain` vào `seen`.
5. Trả về kích thước của `seen`.

### Độ phức tạp

- **Thời gian:** O(L), L là tổng độ dài các địa chỉ.
- **Bộ nhớ:** O(L) cho tập hợp.

### Sau bài này bạn nên biết

- Mẫu **chuẩn hóa rồi băm**: khi đề định nghĩa "hai thứ được coi là như nhau", hãy tìm dạng chuẩn rồi đếm bằng tập hợp.
- Áp luật đúng **phạm vi**: chỉ phần trước `@`. Tách chuỗi trước rồi mới biến đổi.
- `split("+")` chỉ cần phần đầu; dấu chấm sau dấu `+` không quan trọng vì đã bị cắt bỏ.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): nhóm các từ theo dạng chuẩn (chữ cái đã sắp xếp hoặc bảng tần suất).
- [811. Subdomain Visit Count](#p0811): xử lý tên miền theo từng cấp và cộng dồn bằng bảng băm.
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721): gộp tài khoản chung email, cần Union-Find trên chuỗi.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p0953"></a>953. Verifying an Alien Dictionary

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/verifying-an-alien-dictionary/) · [Lời giải 4 ngôn ngữ](../../easy/0953-verifying-an-alien-dictionary/)

### Bài toán hỏi gì

Một ngôn ngữ ngoài hành tinh dùng 26 chữ cái thường nhưng theo một thứ tự khác, cho dưới dạng chuỗi 26 ký tự. Kiểm tra xem danh sách từ đã cho có được sắp xếp theo thứ tự từ điển của ngôn ngữ đó không.

### Cách nghĩ

- **Ngây thơ:** sắp xếp lại danh sách theo thứ tự mới rồi so với danh sách ban đầu. Đúng nhưng tốn O(n log n) phép so sánh chuỗi không cần thiết.
- **Quan sát:** một dãy được sắp xếp khi và chỉ khi **mọi cặp liền kề** đúng thứ tự (tính bắc cầu của thứ tự). Chỉ cần so `n - 1` cặp.
- **So hai từ theo kiểu từ điển:**
  - tìm vị trí đầu tiên hai từ khác nhau; chữ cái ở đó quyết định thứ tự, phần sau không còn quan trọng;
  - nếu không có vị trí khác nhau trong phần chung, từ ngắn hơn (là tiền tố) phải đứng trước. Ví dụ `"apple"` trước `"app"` là sai.
- Để so hai chữ cái theo thứ tự lạ, đổi mỗi chữ thành **hạng** của nó bằng một bảng tra 26 phần tử.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển.
- Bảng tra (mảng 26 phần tử hoặc bảng băm) để ánh xạ ký tự sang thứ hạng.
- Tính bắc cầu: kiểm tra cặp liền kề là đủ.

### Ý tưởng và sơ đồ

Với thứ tự `"worldabcef..."` và các từ `"word"`, `"world"`, `"row"`:

```mermaid
flowchart LR
    A["'word' vs 'world'<br/>w, o, r giống<br/>d vs l: hạng d = 4, l = 3"] --> B["4 > 3: sai thứ tự"]
    B --> R(["Trả false"])
```

So sánh một cặp liền kề:

```mermaid
flowchart TD
    S["Cặp (a, b)"] --> L["Duyệt i trong phần chung"]
    L --> D{"a[i] ≠ b[i]?"}
    D -- "Có" --> C{"rank[a[i]] > rank[b[i]]?"}
    C -- "Có" --> F(["false"])
    C -- "Không" --> OK(["Cặp này đúng"])
    D -- "Không, hết phần chung" --> P{"len(a) > len(b)?"}
    P -- "Có" --> F
    P -- "Không" --> OK
```

### Các bước giải

1. Xây `rank[c]` = vị trí của chữ `c` trong chuỗi thứ tự.
2. Với mỗi cặp liền kề `(a, b)`, tìm vị trí khác nhau đầu tiên.
3. Có vị trí đó: nếu hạng chữ của `a` lớn hơn của `b` thì trả false.
4. Không có: nếu `a` dài hơn `b` thì trả false.
5. Mọi cặp đều qua: trả true.

### Độ phức tạp

- **Thời gian:** O(C), với C là tổng số ký tự của các từ.
- **Bộ nhớ:** O(1), bảng hạng có 26 phần tử.

### Sau bài này bạn nên biết

- Kiểm tra "đã sắp xếp chưa" chỉ cần so các **cặp liền kề**.
- Thứ tự tùy biến = ánh xạ phần tử sang **khóa số** rồi so sánh khóa; mẫu này dùng cho mọi comparator tự định nghĩa.
- Đừng quên trường hợp **tiền tố**: đó là lỗi hay gặp nhất của bài này.

### Bài nâng cao gợi ý

- [791. Custom Sort String](#p0791): sắp xếp lại chuỗi theo một thứ tự ký tự cho trước.
- [179. Largest Number](11-tham-lam.md#p0179): sắp xếp với comparator tự định nghĩa trên chuỗi.
- [14. Longest Common Prefix](#p0014): so sánh tiền tố chung, củng cố phần "hết phần chung thì sao".

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p0954"></a>954. Array of Doubled Pairs

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/array-of-doubled-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/0954-array-of-doubled-pairs/)

### Bài toán hỏi gì

Cho một mảng số nguyên có độ dài chẵn (có thể âm, có thể trùng). Hỏi có thể chia toàn bộ mảng thành các cặp có dạng `(x, 2x)` không.

### Cách nghĩ

- **Ngây thơ:** thử ghép mỗi phần tử với mọi ứng viên rồi quay lui. Số cách ghép bùng nổ theo cấp số.
- **Câu hỏi then chốt:** có phần tử nào mà **cách ghép bị ép buộc** không? Xét phần tử có **giá trị tuyệt đối nhỏ nhất** `x`. Nửa của nó, `x / 2`, có giá trị tuyệt đối nhỏ hơn nên không thể có trong mảng. Vậy `x` bắt buộc phải ghép với `2x`.
- Ghép xong, bỏ các cặp đó đi, phần tử có giá trị tuyệt đối nhỏ nhất mới lại bị ép buộc như vậy. Lặp lại là được thuật toán tham lam.
- **Vì sao sắp theo giá trị tuyệt đối, không theo giá trị:** với số âm, "gấp đôi" làm số **nhỏ hơn** (`-4 → -8`). Sắp theo giá trị thông thường sẽ gặp `-8` trước `-4` và ghép sai. Sắp theo `|x|` xử lý âm và dương cùng một cách.
- **Số 0** chỉ ghép được với 0, nên số lượng số 0 phải chẵn.
- Dùng **bảng đếm** thay vì xóa phần tử: mỗi giá trị khác nhau được xử lý một lần, trừ hết số lượng của nó khỏi `count[2x]`.

### Kiến thức cần có trước

- Bảng băm đếm tần suất.
- Sắp xếp với khóa tùy biến (ở đây là `abs`).
- Lập luận tham lam "phần tử cực trị có lựa chọn bị ép buộc".

### Ý tưởng và sơ đồ

Với `arr = [4, -2, 2, -4]`: đếm `{4: 1, -2: 1, 2: 1, -4: 1}`, thứ tự theo `|x|` là `-2, 2, -4, 4`.

```mermaid
flowchart LR
    A["x = -2, cần -4<br/>count[-4] = 1 ≥ 1<br/>count[-4] = 0"] --> B["x = 2, cần 4<br/>count[4] = 1 ≥ 1<br/>count[4] = 0"]
    B --> C["x = -4: count = 0, bỏ qua<br/>x = 4: count = 0, bỏ qua"]
    C --> R(["true"])
```

Xử lý một giá trị:

```mermaid
flowchart TD
    S["Giá trị x theo thứ tự |x| tăng"] --> Z{"x = 0 hoặc count[x] = 0?"}
    Z -- "Có" --> NX["Sang giá trị tiếp"]
    Z -- "Không" --> Q{"count[2x] ≥ count[x]?"}
    Q -- "Không" --> F(["false"])
    Q -- "Có" --> U["count[2x] -= count[x]"] --> NX
```

### Các bước giải

1. Đếm tần suất mọi giá trị. Nếu số lượng số 0 lẻ, trả false.
2. Sắp các giá trị khác nhau theo giá trị tuyệt đối tăng dần.
3. Với mỗi giá trị khác 0 còn `count[x] > 0`: nếu `count[2x] < count[x]` trả false, ngược lại trừ `count[x]` khỏi `count[2x]`.
4. Trả true.

### Độ phức tạp

- **Thời gian:** O(n + k log k), với k là số giá trị khác nhau.
- **Bộ nhớ:** O(k) cho bảng đếm.

### Sau bài này bạn nên biết

- Tìm phần tử mà **lựa chọn bị ép buộc** (nhỏ nhất, lớn nhất, ở biên) là chìa khóa của nhiều bài ghép cặp tham lam.
- Với số âm, các phép như "gấp đôi" đảo chiều thứ tự; sắp theo `|x|` là cách thống nhất.
- Xử lý riêng số 0 và các giá trị trùng; dùng bảng đếm để xử lý theo nhóm thay vì từng phần tử.

### Bài nâng cao gợi ý

- [2007. Find Original Array From Doubled Array](#p2007): gần như cùng bài nhưng phải trả về mảng gốc.
- [846. Hand of Straights](11-tham-lam.md#p0846): phần tử nhỏ nhất bị ép buộc phải mở đầu một nhóm liên tiếp, cùng kỹ thuật bảng đếm.
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659): tham lam với bảng đếm, khó hơn một bậc.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Hash Table, Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Sorting)
- [846. Hand of Straights](11-tham-lam.md#p0846) (Array, Greedy, Hash Table, Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Greedy, Hash Table, Sorting)
- [1090. Largest Values From Labels](#p1090) (Array, Greedy, Hash Table, Sorting)
- [1296. Divide Array in Sets of K Consecutive Numbers](11-tham-lam.md#p1296) (Array, Greedy, Hash Table, Sorting)

---

## <a id="p0961"></a>961. N-Repeated Element in Size 2N Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Pigeonhole Principle · [Đề bài trên LeetCode](https://leetcode.com/problems/n-repeated-element-in-size-2n-array/) · [Lời giải 4 ngôn ngữ](../../easy/0961-n-repeated-element-in-size-2n-array/)

### Bài toán hỏi gì

Một mảng có `2n` phần tử gồm `n + 1` giá trị khác nhau, trong đó đúng một giá trị chiếm một nửa mảng. Tìm giá trị đó.

### Cách nghĩ

- **Cách ngây thơ:** đếm tần suất mọi giá trị rồi tìm giá trị có tần suất `n`. Đúng, O(n), nhưng làm nhiều hơn cần thiết.
- **Quan sát then chốt (đếm chỗ):** có `2n` ô. Giá trị lặp chiếm `n` ô, còn `n` ô cho `n` giá trị khác, tức mỗi giá trị khác **xuất hiện đúng một lần**. Vậy giá trị lặp là giá trị **duy nhất** xuất hiện từ hai lần trở lên.
- Câu hỏi trở thành "giá trị nào xuất hiện lần thứ hai đầu tiên?", câu hỏi kinh điển của **tập băm**: đi một lượt, gặp giá trị đã có trong tập thì trả về ngay.
- **Nâng cao (nguyên lý chuồng bồ câu):** nếu muốn O(1) bộ nhớ, để ý rằng `n` bản sao của đáp án trải trên `2n` ô thì phải có hai bản sao cách nhau **không quá 3 vị trí** (với n ≥ 2). Chỉ cần so `nums[i]` với `nums[i + 1]`, `nums[i + 2]`, `nums[i + 3]`.

### Kiến thức cần có trước

- Tập băm: thêm và kiểm tra có mặt trung bình O(1) ([1. Two Sum](#p0001)).
- Nguyên lý chuồng bồ câu (Dirichlet) ở mức cơ bản.

### Ý tưởng và sơ đồ

Với `nums = [2, 1, 2, 5, 3, 2]`:

```mermaid
flowchart LR
    S["seen = {}"] --> A["2: chưa có<br/>seen = {2}"]
    A --> B["1: chưa có<br/>seen = {1, 2}"]
    B --> C["2: đã có"]
    C --> R(["Trả về 2"])
```

Vì sao lần lặp đầu tiên chắc chắn là đáp án:

```mermaid
flowchart TD
    T["2n ô, n + 1 giá trị khác nhau"] --> X["Đáp án chiếm n ô"]
    X --> Y["Còn n ô cho n giá trị khác"]
    Y --> Z["Mỗi giá trị khác xuất hiện đúng 1 lần"]
    Z --> K(["Giá trị nào gặp lần 2 đều là đáp án"])
```

### Các bước giải

1. Tạo tập rỗng `seen`.
2. Duyệt mảng; nếu `x` đã có trong `seen`, trả về `x`.
3. Ngược lại thêm `x` vào `seen` và đi tiếp.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(n) cho tập (biến thể so khoảng cách chỉ cần O(1)).

### Sau bài này bạn nên biết

- Trước khi viết code, hãy **đếm** từ dữ kiện đề: đôi khi phép đếm cho thấy bài dễ hơn vẻ ngoài rất nhiều.
- Mẫu "giá trị đầu tiên gặp lại" bằng tập băm xuất hiện ở rất nhiều bài tìm phần tử trùng.
- Nguyên lý chuồng bồ câu cho phép đổi bộ nhớ O(n) lấy một quan sát về khoảng cách.

### Bài nâng cao gợi ý

- [217. Contains Duplicate](#p0217): chỉ hỏi có trùng hay không, cùng mẫu tập băm.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): tìm phần tử trùng với O(1) bộ nhớ và không sửa mảng.
- [169. Majority Element](#p0169): phần tử chiếm hơn nửa mảng, giải bằng thuật toán bỏ phiếu Boyer-Moore.
- [442. Find All Duplicates in an Array](#p0442): dùng chính mảng làm bảng đánh dấu.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523) (Array, Hash Table, Pigeonhole Principle)
- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)

---

## <a id="p0966"></a>966. Vowel Spellchecker

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/vowel-spellchecker/) · [Lời giải 4 ngôn ngữ](../../medium/0966-vowel-spellchecker/)

### Bài toán hỏi gì

Cho một danh sách từ đúng chính tả và các truy vấn. Với mỗi truy vấn, trả về từ sửa lỗi theo các luật ưu tiên giảm dần: khớp chính xác; nếu không thì từ **đầu tiên** trong danh sách khớp khi bỏ qua hoa thường; nếu không thì từ đầu tiên khớp khi bỏ qua hoa thường và coi mọi nguyên âm là như nhau; nếu không nữa thì chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, duyệt cả danh sách và kiểm tra lần lượt ba luật. O(Q · W · L), quá chậm với 5000 từ và 5000 truy vấn.
- **Câu hỏi then chốt:** mỗi luật thực chất là gì? Là **so sánh bằng sau khi chuẩn hóa**:
  - luật 1: chuẩn hóa là giữ nguyên;
  - luật 2: chuẩn hóa là chuyển chữ thường;
  - luật 3: chuyển chữ thường rồi **thay mọi nguyên âm bằng `*`** (vì nguyên âm nào cũng thay được cho nguyên âm nào).
- So sánh bằng sau chuẩn hóa là việc của **bảng băm**: dựng sẵn ba bảng từ danh sách, mỗi truy vấn chỉ cần tối đa ba lần tra cứu.
- **Chi tiết dễ sai:** luật "từ đầu tiên". Khi dựng bảng, chỉ ghi một khóa **lần đầu** gặp (không ghi đè), nhờ vậy bảng luôn trỏ về từ xuất hiện sớm nhất.

### Kiến thức cần có trước

- Bảng băm và tập băm ([1. Two Sum](#p0001)).
- Mẫu "khóa chuẩn hóa" để gom nhóm, như sắp xếp chữ cái trong [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

Dựng ba bảng từ danh sách `["KiTe", "kite", "hare", "Hare"]`:

```mermaid
flowchart LR
    W["KiTe, kite, hare, Hare"] --> E["exact: {KiTe, kite, hare, Hare}"]
    W --> L["byLower: kite → KiTe, hare → hare"]
    W --> V["byShape: k*t* → KiTe, h*r* → hare"]
```

Quyết định cho một truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn q"] --> A{"q trong exact?"}
    A -- "Có" --> R1(["Trả về q"])
    A -- "Không" --> B{"lower(q) trong byLower?"}
    B -- "Có" --> R2(["Từ đầu tiên cùng chữ thường"])
    B -- "Không" --> C{"shape(q) trong byShape?"}
    C -- "Có" --> R3(["Từ đầu tiên cùng hình dạng"])
    C -- "Không" --> R4(["Chuỗi rỗng"])
```

Ví dụ `keti`: không khớp chính xác, `keti` không có trong `byLower`, hình dạng `k*t*` khớp nên trả về `KiTe`. Còn `keet` có hình dạng `k**t`, không khớp gì, trả về chuỗi rỗng.

### Các bước giải

1. Dựng `exact` (tập các từ), `byLower` và `byShape` (chỉ thêm khóa khi chưa có).
2. Với mỗi truy vấn, lần lượt tra `exact`, `byLower[lower(q)]`, `byShape[shape(lower(q))]`; không có thì trả `""`.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ và truy vấn).
- **Bộ nhớ:** O(tổng độ dài danh sách từ) cho ba bảng.

### Sau bài này bạn nên biết

- "Khớp khi bỏ qua X" = "bằng nhau sau khi xóa X khỏi biểu diễn": hãy thiết kế **hàm chuẩn hóa** làm khóa băm.
- Luật ưu tiên nhiều tầng: tra lần lượt từ chặt đến lỏng, dừng ở tầng đầu tiên khớp.
- "Lấy phần tử đầu tiên" khi dựng bảng băm: dùng `setdefault`, `TryAdd`, hoặc kiểm tra trước khi ghi.
- Chú ý độ dài: thay nguyên âm bằng `*` giữ nguyên độ dài, nên từ khác độ dài không bao giờ khớp.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom nhóm theo khóa chuẩn hóa (chữ cái đã sắp xếp).
- [290. Word Pattern](#p0290): so khớp cấu trúc bằng hai bảng băm.
- [890. Find and Replace Pattern](#p0890): chuẩn hóa từ thành mẫu để so khớp.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p0997"></a>997. Find the Town Judge

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-town-judge/) · [Lời giải 4 ngôn ngữ](../../easy/0997-find-the-town-judge/)

### Bài toán hỏi gì

Có `n` người đánh số 1 tới n và danh sách cặp `[a, b]` nghĩa là `a` tin tưởng `b`. "Thẩm phán" (nếu có) không tin ai và được mọi người khác tin. Trả về số hiệu của thẩm phán, hoặc `-1`.

### Cách nghĩ

- **Ngây thơ:** với mỗi người, duyệt cả danh sách để kiểm tra hai điều kiện: O(n·t).
- **Nhìn dưới dạng đồ thị:** mỗi cặp là một cạnh có hướng `a → b`. Thẩm phán là đỉnh có **bậc ra 0** và **bậc vào n − 1**. Chỉ cần đếm bậc, một lần duyệt danh sách là đủ.
- **Gộp hai bộ đếm thành một:** điểm = bậc vào − bậc ra. Một người được tin bởi nhiều nhất n − 1 người khác (các cặp không trùng và không ai tự tin mình), nên điểm đạt `n − 1` **chỉ khi** bậc vào là n − 1 và bậc ra là 0. Đó chính xác là thẩm phán.
- Tự nhiên cũng thấy không thể có hai thẩm phán: thẩm phán thứ nhất phải tin thẩm phán thứ hai, mâu thuẫn.

### Kiến thức cần có trước

- Đồ thị có hướng, bậc vào và bậc ra.
- Mảng đếm đánh chỉ số theo số hiệu người.

### Ý tưởng và sơ đồ

Ví dụ `n = 4`, các cặp `[1,3] [1,4] [2,3] [2,4] [4,3]`:

```mermaid
flowchart LR
    P1["1<br/>điểm -2"] --> P3["3<br/>điểm +3"]
    P1 --> P4["4<br/>điểm +1"]
    P2["2<br/>điểm -2"] --> P3
    P2 --> P4
    P4 --> P3
```

Người 3 có điểm 3 = n − 1, nên là thẩm phán. Người 4 được tin bởi hai người nhưng lại tin người 3, nên điểm bị trừ.

```mermaid
flowchart TD
    S["score[1..n] = 0"] --> L["Với mỗi cặp [a, b]:<br/>score[a]--, score[b]++"]
    L --> Q{"Có người với score = n - 1?"}
    Q -- "Có" --> R(["Trả người đó"])
    Q -- "Không" --> N(["Trả -1"])
```

### Các bước giải

1. Tạo mảng `score` kích thước `n + 1`.
2. Với mỗi cặp `[a, b]`: giảm `score[a]`, tăng `score[b]`.
3. Duyệt người 1..n, trả người đầu tiên có `score == n − 1`; không có thì trả `-1`.

### Độ phức tạp

- **Thời gian:** O(n + t) với t cặp tin tưởng.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Nhiều bài "tìm người đặc biệt" thực chất là **đếm bậc** trên đồ thị có hướng.
- Gộp hai đại lượng thành một hiệu số khi chỉ giá trị cực trị mới quan trọng, nhưng phải kiểm tra rằng cực trị đó chỉ đạt được trong đúng trường hợp mong muốn.
- Trường hợp `n = 1` không có cặp nào: người duy nhất là thẩm phán (điểm 0 = n − 1).

### Bài nâng cao gợi ý

- [277. Find the Celebrity](https://leetcode.com/problems/find-the-celebrity/): cùng khái niệm nhưng chỉ được hỏi "a có biết b không", phải loại ứng viên khéo léo để dùng O(n) câu hỏi.
- [1557. Minimum Number of Vertices to Reach All Nodes](#p1557): đáp án là các đỉnh có bậc vào 0.
- [207. Course Schedule](14-do-thi-bfs-dfs.md#p0207): bậc vào là nền tảng của sắp xếp tô-pô (thuật toán Kahn).

### Bài liên quan (cùng tag)

- [924. Minimize Malware Spread](14-do-thi-bfs-dfs.md#p0924) (Array, Graph Theory, Hash Table)
- [928. Minimize Malware Spread II](14-do-thi-bfs-dfs.md#p0928) (Array, Graph Theory, Hash Table)
- [1311. Get Watched Videos by Your Friends](14-do-thi-bfs-dfs.md#p1311) (Array, Graph Theory, Hash Table)
- [1719. Number Of Ways To Reconstruct A Tree](14-do-thi-bfs-dfs.md#p1719) (Array, Graph Theory, Hash Table)
- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Graph Theory, Hash Table)
- [2115. Find All Possible Recipes from Given Supplies](14-do-thi-bfs-dfs.md#p2115) (Array, Graph Theory, Hash Table)

---

## <a id="p1001"></a>1001. Grid Illumination

**Độ khó:** Khó · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/grid-illumination/) · [Lời giải 4 ngôn ngữ](../../hard/1001-grid-illumination/)

### Bài toán hỏi gì

Trên một lưới vuông n × n (n có thể tới 10⁹) có một số đèn; mỗi đèn đang bật chiếu sáng cả hàng, cả cột và hai đường chéo đi qua nó. Với từng truy vấn một ô, cho biết ô đó có đang được chiếu sáng không, rồi tắt mọi đèn nằm ở ô đó hoặc tám ô kề quanh nó.

### Cách nghĩ

- **Ngây thơ 1:** dựng lưới và tô sáng. Với n = 10⁹ thì lưới có 10¹⁸ ô, không thể lưu.
- **Ngây thơ 2:** với mỗi truy vấn, duyệt mọi đèn xem có đèn nào cùng hàng, cột hay chéo không. Mất O(L) mỗi truy vấn, tổng O(L · Q), quá chậm khi cả hai cỡ 2 · 10⁴.
- **Đặt câu hỏi đúng:** ô `(r, c)` sáng khi nào? Khi **có ít nhất một đèn** chung một trong bốn "đường": hàng `r`, cột `c`, đường chéo chính có `r - c` cố định, đường chéo phụ có `r + c` cố định. Ta không cần biết đèn *nào*, chỉ cần biết *bao nhiêu* đèn trên mỗi đường.
- Vậy mỗi đường được đại diện bởi một con số (chỉ số hàng, cột, hiệu, tổng) và ta chỉ cần **bộ đếm** cho từng đường, lưu trong bảng băm vì toạ độ rất lớn và thưa.
- Việc tắt đèn chỉ là giảm bốn bộ đếm. Để biết ô nào có đèn, giữ thêm một tập hợp vị trí đèn.
- **Bẫy:** cùng một đèn có thể được liệt kê hai lần. Nếu đếm hai lần thì khi tắt chỉ trừ một lần, để lại "đèn ma". Phải khử trùng lặp khi thêm.

### Kiến thức cần có trước

- Bảng băm và tập hợp: thêm, xoá, tra cứu trung bình O(1) (xem [1. Two Sum](#p0001)).
- Nhận dạng đường chéo trên lưới bằng `r - c` và `r + c`, như trong [51. N-Queens](09-quay-lui.md#p0051).

### Ý tưởng và sơ đồ

Mỗi đèn "góp một phiếu" cho bốn đường. Một ô sáng nếu một trong bốn đường của nó có phiếu dương.

```mermaid
flowchart LR
    L["Đèn tại (r, c)"] --> R["rows[r] += 1"]
    L --> C["cols[c] += 1"]
    L --> D["diag[r - c] += 1"]
    L --> A["anti[r + c] += 1"]
```

Xử lý một truy vấn gồm hai pha: hỏi rồi tắt.

```mermaid
flowchart TD
    Q["Truy vấn (r, c)"] --> K{"rows[r], cols[c],<br/>diag[r - c], anti[r + c]<br/>có số nào > 0?"}
    K -- "Có" --> ONE["Ghi 1"]
    K -- "Không" --> ZERO["Ghi 0"]
    ONE --> OFF["Duyệt 9 ô quanh (r, c)"]
    ZERO --> OFF
    OFF --> H{"Ô này có đèn?"}
    H -- "Có" --> DEL["Xoá khỏi tập,<br/>trừ 1 ở bốn bộ đếm"]
    H -- "Không" --> NX["Ô kế tiếp"]
```

Ví dụ n = 5, đèn ở `(0,0)` và `(4,4)`. Cả hai cùng đường chéo `r - c = 0`, nên `diag[0] = 2`. Truy vấn `(1,1)` thấy `diag[0] > 0`, trả 1, rồi tắt `(0,0)` vì nó kề `(1,1)`; còn `diag[0] = 1`. Truy vấn `(1,0)`: hàng 1, cột 0, `diag[1]`, `anti[1]` đều bằng 0, trả 0.

### Các bước giải

1. Với mỗi đèn chưa có trong tập `on`: thêm vào tập, tăng `rows[r]`, `cols[c]`, `diag[r - c]`, `anti[r + c]`.
2. Với mỗi truy vấn `(r, c)`: ghi 1 nếu một trong bốn bộ đếm dương, ngược lại ghi 0.
3. Duyệt 3 × 3 ô quanh `(r, c)`; ô nào có trong `on` thì xoá và giảm bốn bộ đếm của nó.
4. Trả về danh sách kết quả.

### Độ phức tạp

- **Thời gian:** O(L + Q): mỗi đèn thêm một lần, mỗi truy vấn làm 4 phép tra và 9 phép kiểm tra tập.
- **Bộ nhớ:** O(L) cho tập đèn và bốn bảng đếm.

### Sau bài này bạn nên biết

- Khi lưới quá lớn, đừng lưu lưới: lưu **thông tin tổng hợp theo đường** (hàng, cột, chéo) bằng bảng băm.
- Đường chéo chính có `r - c` không đổi, đường chéo phụ có `r + c` không đổi; đây là mẹo dùng lại ở N-Queens và nhiều bài lưới.
- Đếm số lượng thay vì cờ đúng/sai, để tắt một đèn không vô tình làm tối một đường còn đèn khác.
- Khử trùng lặp đầu vào trước khi đếm.
- Khoá ô: Python dùng tuple; JS/TS dùng chuỗi `"r,c"` vì `r * n + c` có thể vượt 2⁵³; C# dùng `long r * n + c` và phải bỏ qua ô hàng xóm nằm ngoài lưới, nếu không `c = -1` sẽ trùng khoá với ô cuối của hàng trước.

### Bài nâng cao gợi ý

- [51. N-Queens](09-quay-lui.md#p0051): đặt quân hậu, kiểm tra hàng, cột và hai đường chéo bằng cùng mẹo `r - c`, `r + c`.
- [52. N-Queens II](09-quay-lui.md#p0052): biến thể đếm số cách của N-Queens, luyện các tập đường chéo.
- [36. Valid Sudoku](#p0036): kiểm tra ràng buộc theo hàng, cột và khối bằng tập hợp.
- [1222. Queens That Can Attack the King](12-ma-tran-khoang-mo-phong.md#p1222): quét theo 8 hướng trên lưới nhỏ, cùng tư duy "đường tấn công".

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p1002"></a>1002. Find Common Characters

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/find-common-characters/) · [Lời giải 4 ngôn ngữ](../../easy/1002-find-common-characters/)

### Bài toán hỏi gì

Cho một danh sách từ gồm chữ cái thường. Liệt kê những chữ cái có mặt trong **mọi** từ, mỗi chữ lặp lại đúng số lần nó xuất hiện chung ở tất cả các từ. Thứ tự kết quả không quan trọng.

### Cách nghĩ

- **Ngây thơ:** lấy từng ký tự của từ đầu tiên, tìm và "gạch" nó trong mọi từ còn lại. Phải xoá ký tự khỏi chuỗi, rối và tốn O(độ dài²).
- **Đặt câu hỏi đúng:** chữ `l` có thể xuất hiện bao nhiêu lần trong đáp án? Không thể nhiều hơn số lần nó xuất hiện ở **từ nghèo `l` nhất**. Và đúng bằng con số đó, vì mọi từ đều có ít nhất ngần ấy chữ `l`.
- Vậy đây là **giao của các đa tập**: với mỗi chữ cái, lấy **min** số lần đếm qua mọi từ. Bảng chữ cái chỉ có 26 ký tự, nên một mảng 26 ô thay cho bảng băm.

### Kiến thức cần có trước

- Đếm tần suất ký tự bằng mảng 26 phần tử (xem [242. Valid Anagram](#p0242)).
- Khái niệm đa tập (multiset): tập hợp cho phép phần tử lặp lại.

### Ý tưởng và sơ đồ

Với `["bella", "label", "roller"]`, chỉ cần nhìn các chữ có mặt ở cả ba từ:

```mermaid
flowchart LR
    W1["bella<br/>e:1 l:2"] --> M1["common<br/>e:1 l:2"]
    W2["label<br/>e:1 l:2"] --> M2["min<br/>e:1 l:2"]
    M1 --> M2
    W3["roller<br/>e:1 l:2"] --> M3["min<br/>e:1 l:2"]
    M2 --> M3
    M3 --> R(["e, l, l"])
```

Các chữ `a`, `b` ở hai từ đầu sẽ có min bằng 0 vì `roller` không có chúng, nên tự biến mất. Quy trình chung:

```mermaid
flowchart TD
    S["common = [vô cùng] × 26"] --> W["Lấy từ tiếp theo"]
    W --> C["Đếm 26 chữ cái của từ"]
    C --> M["common[i] = min(common[i], cnt[i])"]
    M --> Q{"Còn từ?"}
    Q -- "Có" --> W
    Q -- "Không" --> O(["Xuất chữ i đúng common[i] lần"])
```

### Các bước giải

1. Khởi tạo `common` gồm 26 giá trị vô cùng.
2. Với mỗi từ: đếm tần suất 26 chữ cái vào `cnt`, rồi cập nhật `common[i] = min(common[i], cnt[i])`.
3. Với mỗi chữ cái `i`, thêm nó vào kết quả `common[i]` lần.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ + 26 · số từ).
- **Bộ nhớ:** O(1) ngoài kết quả: hai mảng 26 ô.

### Sau bài này bạn nên biết

- Giao của hai đa tập = min theo từng phần tử; hợp = max. Đây là phép toán trên bảng tần suất, không cần sắp xếp hay xoá ký tự.
- Bảng chữ cái cố định thì dùng mảng 26 ô thay bảng băm: nhanh và gọn.
- Khởi tạo bằng vô cùng (hoặc bằng bảng đếm của từ đầu) để phép min đầu tiên không bị sai.

### Bài nâng cao gợi ý

- [349. Intersection of Two Arrays](#p0349): giao tập hợp thuần tuý, không tính lặp.
- [350. Intersection of Two Arrays II](#p0350): giao đa tập của hai mảng, đúng phép min tần suất ở bài này.
- [383. Ransom Note](#p0383): so sánh hai bảng tần suất để biết một đa tập có chứa đa tập kia không.
- [49. Group Anagrams](#p0049): dùng bảng tần suất làm khoá để gom các từ đảo chữ.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p1007"></a>1007. Minimum Domino Rotations For Equal Row

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/) · [Lời giải 4 ngôn ngữ](../../medium/1007-minimum-domino-rotations-for-equal-row/)

### Bài toán hỏi gì

Có một hàng quân domino, mỗi quân có số ở nửa trên và nửa dưới; xoay một quân là đổi chỗ hai số đó. Tìm số lần xoay ít nhất để cả hàng trên (hoặc cả hàng dưới) cùng một giá trị, hoặc trả -1 nếu không làm được.

### Cách nghĩ

- **Ngây thơ:** thử mọi giá trị từ 1 đến 6, với mỗi giá trị đếm số lần xoay cho hàng trên và hàng dưới. Thực ra cách này đã là O(6n), chấp nhận được; nhưng có một quan sát làm lời giải gọn và tổng quát hơn.
- **Quan sát then chốt:** giá trị cuối cùng phải xuất hiện trên **mọi** quân, trong đó có **quân đầu tiên**. Vậy chỉ có hai ứng viên: `tops[0]` và `bottoms[0]`. Điều này đúng kể cả khi giá trị có thể lớn tuỳ ý, không chỉ 1..6.
- Với một ứng viên `t`: quân nào không có `t` ở cả hai mặt thì loại ngay. Các quân còn lại, đếm số quân có `t` **không** ở trên (phải xoay để đưa lên) và số quân có `t` **không** ở dưới. Lấy số nhỏ hơn.
- Một quân có `t` ở cả hai mặt không cần xoay cho hàng nào; cần xử lý để không đếm thừa.
- Đây là kiểu tham lam "chọn ứng viên rồi kiểm tra", giống ý tưởng bỏ phiếu: thu hẹp tập ứng viên bằng một phần tử bắt buộc.

### Kiến thức cần có trước

- Duyệt mảng song song hai dãy.
- Tư duy thu hẹp ứng viên, như trong [169. Majority Element](#p0169).

### Ý tưởng và sơ đồ

Dò `tops = [2, 1, 2, 4, 2, 2]`, `bottoms = [5, 2, 6, 2, 3, 2]`. Ứng viên: 2 và 5.

```mermaid
flowchart TD
    C["Ứng viên từ quân đầu: 2, 5"] --> T2["t = 2"]
    C --> T5["t = 5"]
    T2 --> K2["Mọi quân đều có 2<br/>đưa lên trên: xoay quân 1, 3 = 2 lần<br/>đưa xuống dưới: xoay quân 0, 2, 4 = 3 lần"]
    K2 --> M2["Chi phí 2"]
    T5 --> K5["Quân 1 là (1, 2): không có 5"]
    K5 --> M5["Loại"]
    M2 --> R(["Kết quả 2"])
    M5 --> R
```

Kiểm tra một quân với ứng viên `t`:

```mermaid
flowchart TD
    D["Quân (top, bottom)"] --> A{"top khác t và bottom khác t?"}
    A -- "Đúng" --> X(["Ứng viên thất bại"])
    A -- "Sai" --> B{"top khác t?"}
    B -- "Đúng" --> RT["rotTop += 1"]
    B -- "Sai" --> C2{"bottom khác t?"}
    C2 -- "Đúng" --> RB["rotBottom += 1"]
    C2 -- "Sai" --> NO["Hai mặt đều là t: không xoay"]
```

### Các bước giải

1. Với mỗi ứng viên `t` trong `{tops[0], bottoms[0]}`:
   - Đặt `rotTop = rotBottom = 0`.
   - Duyệt từng quân: không có `t` ở mặt nào thì ứng viên thất bại; trên khác `t` thì `rotTop++`; ngược lại dưới khác `t` thì `rotBottom++`.
   - Chi phí của ứng viên là `min(rotTop, rotBottom)`.
2. Trả về chi phí nhỏ nhất trong các ứng viên không thất bại, hoặc -1.

### Độ phức tạp

- **Thời gian:** O(n), tối đa hai lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đáp án phải "có mặt ở mọi phần tử", phần tử đầu tiên đã giới hạn ứng viên. Mẹo này giảm không gian tìm kiếm rất mạnh.
- Đếm riêng chi phí cho từng mục tiêu (hàng trên, hàng dưới) rồi lấy min, thay vì cố quyết định quân nào xoay ngay lúc duyệt.
- Cẩn thận quân có giá trị đích ở cả hai mặt: không cộng vào bộ đếm nào.
- Nếu `tops[0] == bottoms[0]` thì chỉ có một ứng viên; thử hai lần vẫn đúng nhưng thừa.

### Bài nâng cao gợi ý

- [169. Majority Element](#p0169): tìm phần tử chiếm đa số, cũng là "chọn ứng viên rồi kiểm tra".
- [229. Majority Element II](#p0229): mở rộng sang nhiều ứng viên với thuật toán bỏ phiếu.
- [1128. Number of Equivalent Domino Pairs](#p1128): cùng chủ đề domino, chuẩn hoá quân bằng cách sắp hai mặt.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (Array, Greedy)
- [134. Gas Station](11-tham-lam.md#p0134) (Array, Greedy)
- [135. Candy](11-tham-lam.md#p0135) (Array, Greedy)

---

## <a id="p1010"></a>1010. Pairs of Songs With Total Durations Divisible by 60

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/) · [Lời giải 4 ngôn ngữ](../../medium/1010-pairs-of-songs-with-total-durations-divisible-by-60/)

### Bài toán hỏi gì

Cho danh sách độ dài các bài hát (tính bằng giây), đếm số cặp bài hát khác vị trí mà tổng thời lượng của chúng chia hết cho 60.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)` và kiểm tra `(time[i] + time[j]) % 60 == 0`. Đúng nhưng mất O(n²); với vài chục nghìn bài hát là quá chậm.
- **Quan sát then chốt:** tổng có chia hết cho 60 hay không chỉ phụ thuộc vào **số dư** của từng bài khi chia cho 60. Bài dài 150 giây và bài dài 30 giây "giống nhau" theo nghĩa này: cùng dư 30.
- Vậy câu hỏi trở thành: bài hiện tại dư `r`, cần một bài trước đó dư bao nhiêu? Đáp: dư `(60 - r) % 60`. Đây chính là mẫu **"phần bù"** của bài [1. Two Sum](#p0001), chỉ khác là ta đếm số lần xuất hiện chứ không lưu chỉ số.
- Chỉ có 60 loại số dư, nên thay vì bảng băm ta dùng một mảng đếm 60 ô.
- Chú ý hai trường hợp đặc biệt: dư 0 ghép với dư 0, dư 30 ghép với dư 30. Phép `% 60` ở ngoài `(60 - r) % 60` lo việc này: khi `r = 0` ta tra ô 0 chứ không phải ô 60.

### Kiến thức cần có trước

- Phép chia lấy dư và tính chất `(a + b) % m == ((a % m) + (b % m)) % m`.
- Mẫu đếm cặp bằng "phần bù" trong một lượt duyệt, như [1. Two Sum](#p0001).
- Mảng đếm (counting array) khi miền giá trị nhỏ.

### Ý tưởng và sơ đồ

Duyệt từng bài; **tra trước, đếm sau**: cộng số bài đã gặp có số dư bù, rồi mới tăng ô đếm của bài hiện tại. Như vậy mỗi cặp được đếm đúng một lần (lúc gặp phần tử đứng sau) và một bài không bao giờ ghép với chính nó.

Lần theo ví dụ `[30, 20, 150, 100, 40]`:

```mermaid
flowchart LR
    A["30: dư 30<br/>cần dư 30: 0 bài<br/>cặp = 0"] --> B["20: dư 20<br/>cần dư 40: 0 bài<br/>cặp = 0"]
    B --> C["150: dư 30<br/>cần dư 30: 1 bài<br/>cặp = 1"]
    C --> D["100: dư 40<br/>cần dư 20: 1 bài<br/>cặp = 2"]
    D --> E["40: dư 40<br/>cần dư 20: 1 bài<br/>cặp = 3"]
    E --> R(["Kết quả 3"])
```

Cách ghép các số dư với nhau:

```mermaid
flowchart TD
    R{"Số dư r của bài hiện tại"} -- "r = 0" --> Z["Ghép với dư 0"]
    R -- "r = 30" --> T["Ghép với dư 30"]
    R -- "r khác" --> O["Ghép với dư 60 - r"]
    Z --> F["Tra count[(60 - r) % 60]<br/>rồi count[r] += 1"]
    T --> F
    O --> F
```

### Các bước giải

1. Tạo mảng `count` gồm 60 số 0 và biến `pairs = 0`.
2. Với mỗi độ dài `t`: tính `r = t % 60`.
3. Cộng `count[(60 - r) % 60]` vào `pairs`.
4. Tăng `count[r]` lên 1.
5. Trả về `pairs`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bài xét đúng một lần với thao tác O(1).
- **Bộ nhớ:** O(1), mảng đếm cố định 60 ô.

### Sau bài này bạn nên biết

- Khi đề hỏi về **chia hết**, hãy nghĩ ngay tới việc đổi mỗi số thành số dư của nó: không gian bài toán co lại còn `m` trạng thái.
- Mẫu "tra trước, ghi sau" vừa tránh đếm trùng vừa tránh ghép phần tử với chính nó.
- Cẩn thận ô `60`: luôn lấy `% 60` thêm một lần để dư 0 tự ghép với dư 0.
- Số cặp có thể lớn (tới khoảng n²/2); với n = 60 000 vẫn vừa kiểu `int` 32 bit nhưng sát giới hạn, nên trong C# ta cộng dồn bằng `long` cho chắc.

### Bài nâng cao gợi ý

- [974. Subarray Sums Divisible by K](18-mang-cong-don-va-cay-fenwick.md#p0974): cùng ý tưởng đếm số dư, nhưng áp dụng trên tổng tiền tố để đếm mảng con.
- [1497. Check If Array Pairs Are Divisible by k](#p1497): thay vì đếm, phải chia **toàn bộ** mảng thành các cặp có tổng chia hết cho k.
- [1. Two Sum](#p0001): bài gốc của mẫu "phần bù" với bảng băm.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p1072"></a>1072. Flip Columns For Maximum Number of Equal Rows

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/) · [Lời giải 4 ngôn ngữ](../../medium/1072-flip-columns-for-maximum-number-of-equal-rows/)

### Bài toán hỏi gì

Cho một ma trận 0/1. Được lật (đổi 0 thành 1 và ngược lại) bất kỳ tập cột nào. Hỏi sau khi lật, nhiều nhất bao nhiêu hàng có tất cả các ô bằng nhau (toàn 0 hoặc toàn 1).

### Cách nghĩ

- **Ngây thơ:** thử mọi tập cột để lật: 2^n tập, với n tới 300 là bất khả thi.
- **Đổi góc nhìn: thay vì chọn cột, hãy hỏi mỗi hàng "cần" gì.** Muốn một hàng thành toàn 0, ta phải lật đúng các cột mà hàng đó có số 1. Muốn nó thành toàn 1, ta phải lật đúng các cột nó có số 0. Vậy mỗi hàng chỉ chấp nhận **đúng hai** tập cột lật, và hai tập này bù nhau.
- Hai hàng cùng trở thành đồng nhất bằng một tập lật chung **khi và chỉ khi** chúng giống hệt nhau hoặc là phần bù của nhau. Ví dụ `010` và `101`: lật cột giữa thì hàng đầu thành `000`, hàng sau thành `111`.
- Bài toán giờ chỉ là **gom nhóm**: các hàng thuộc cùng nhóm nếu bằng nhau hoặc bù nhau, đáp án là kích thước nhóm lớn nhất. Để gom nhóm bằng bảng băm, ta cần một **khóa chuẩn hóa** giống nhau cho một hàng và phần bù của nó: chẳng hạn "lật hàng sao cho ô đầu tiên là 0".

### Kiến thức cần có trước

- Bảng băm để đếm tần suất.
- Kỹ thuật chuẩn hóa khóa để gom các đối tượng "tương đương" ([49. Group Anagrams](#p0049)).

### Ý tưởng và sơ đồ

Chuẩn hóa: viết `0` ở ô bằng ô đầu hàng, `1` ở ô khác ô đầu hàng. Một hàng và phần bù của nó cho cùng khóa.

```mermaid
flowchart LR
    R1["Hàng 1 0 1"] --> K["Khóa 010"]
    R2["Hàng 0 1 0"] --> K
    R3["Hàng 1 1 1"] --> K2["Khóa 000"]
    K --> C["Đếm: 010 xuất hiện 2 lần<br/>000 xuất hiện 1 lần"]
    K2 --> C
    C --> A(["Đáp án 2"])
```

Vì sao khóa này đúng:

```mermaid
flowchart TD
    A["Chọn một tập cột để lật"] --> B{"Hàng sau khi lật<br/>toàn 0 hoặc toàn 1?"}
    B -- "Toàn 0" --> C["Tập lật = vị trí số 1 của hàng"]
    B -- "Toàn 1" --> D["Tập lật = vị trí số 0 của hàng"]
    C --> E["Các hàng cùng thành công<br/>= bằng nhau hoặc bù nhau"]
    D --> E
    E --> F["Cùng khóa chuẩn hóa"]
```

### Các bước giải

1. Với mỗi hàng, dựng khóa: `0` nếu ô bằng ô đầu hàng, `1` nếu khác.
2. Đếm số lần mỗi khóa xuất hiện trong bảng băm.
3. Trả về số đếm lớn nhất.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô được đọc một lần để dựng khóa.
- **Bộ nhớ:** O(m · n) cho các khóa trong bảng băm.

### Sau bài này bạn nên biết

- Khi lựa chọn có không gian mũ (mọi tập cột), hãy lật lại: hỏi **mỗi đối tượng đòi hỏi lựa chọn nào**, rồi đếm các đối tượng có cùng đòi hỏi.
- **Chuẩn hóa khóa** để coi các biến thể tương đương (ở đây là phần bù) như một: chọn đại diện duy nhất của mỗi lớp.
- Một hàng luôn tự đồng nhất được, nên đáp án ít nhất là 1.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom nhóm anagram bằng khóa chuẩn hóa, cùng mẫu tư duy.
- [861. Score After Flipping Matrix](11-tham-lam.md#p0861): cũng lật hàng/cột trên ma trận 0/1, nhưng tối ưu tổng nhị phân bằng tham lam.
- [1128. Number of Equivalent Domino Pairs](#p1128): chuẩn hóa mỗi quân domino rồi đếm cặp cùng khóa.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table, Matrix)
- [840. Magic Squares In Grid](#p0840) (Array, Hash Table, Matrix)
- [959. Regions Cut By Slashes](14-do-thi-bfs-dfs.md#p0959) (Array, Hash Table, Matrix)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Hash Table, Matrix)

---

## <a id="p1090"></a>1090. Largest Values From Labels

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-values-from-labels/) · [Lời giải 4 ngôn ngữ](../../medium/1090-largest-values-from-labels/)

### Bài toán hỏi gì

Mỗi món đồ có một giá trị và một nhãn. Chọn nhiều nhất `numWanted` món, mỗi nhãn dùng không quá `useLimit` lần, sao cho tổng giá trị lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con thỏa ràng buộc, O(2ⁿ), không khả thi với n tới 20 000.
- **Nghĩ như người đi chợ có hạn mức:** muốn tổng lớn, ta ưu tiên món đắt nhất. Câu hỏi là: có lúc nào bỏ qua một món đắt, dù nhãn của nó còn chỗ, lại có lợi không?
- **Lập luận đổi chỗ (exchange argument):** xét các món theo giá trị giảm dần và giả sử (theo quy nạp) có một lời giải tối ưu trùng với lựa chọn tham lam ở mọi món đắt hơn `x`. Nếu nhãn của `x` còn chỗ theo tham lam mà lời giải tối ưu không chọn `x`: nếu lời giải còn chỗ trống và nhãn của `x` trong đó chưa đầy, thêm `x` vào không làm tổng giảm; ngược lại, đổi một món rẻ hơn lấy `x` (nếu nhãn của `x` đã đầy trong lời giải thì món bị đổi phải cùng nhãn, và nó chắc chắn rẻ hơn vì các món đắt hơn của nhãn đó đều trùng với tham lam). Tổng không giảm và mọi ràng buộc vẫn đúng. Vậy chọn `x` luôn an toàn.
- Hệ quả: **sắp xếp giảm dần rồi tham lam**, giữ một bộ đếm cho mỗi nhãn. Món nào nhãn đã đầy thì bỏ qua, vì mọi món sau cũng không thể "giải phóng" chỗ cho nó.

### Kiến thức cần có trước

- Sắp xếp theo khóa (sắp xếp chỉ số theo giá trị).
- Bảng băm đếm số lần dùng mỗi nhãn.
- Ý tưởng chứng minh tham lam bằng đổi chỗ.

### Ý tưởng và sơ đồ

Ví dụ `values = [5, 4, 3, 2, 1]`, `labels = [1, 1, 2, 2, 3]`, `numWanted = 3`, `useLimit = 1`:

```mermaid
flowchart LR
    A["5 (nhãn 1)<br/>nhãn 1: 0/1 → lấy"] --> B["4 (nhãn 1)<br/>nhãn 1: 1/1 → bỏ"]
    B --> C["3 (nhãn 2)<br/>nhãn 2: 0/1 → lấy"]
    C --> D["2 (nhãn 2)<br/>nhãn 2 đầy → bỏ"]
    D --> E["1 (nhãn 3)<br/>lấy, đủ 3 món"]
    E --> R(["Tổng = 9"])
```

Quyết định cho mỗi món sau khi sắp xếp:

```mermaid
flowchart TD
    I["Món tiếp theo (giá trị lớn nhất còn lại)"] --> F{"Đã lấy đủ numWanted?"}
    F -- "Rồi" --> STOP(["Dừng, trả tổng"])
    F -- "Chưa" --> L{"used[nhãn] < useLimit?"}
    L -- "Có" --> T["Lấy: cộng giá trị,<br/>tăng used[nhãn], tăng taken"] --> I
    L -- "Không" --> S["Bỏ qua"] --> I
```

### Các bước giải

1. Sắp xếp chỉ số các món theo giá trị giảm dần.
2. Khởi tạo `used` (nhãn → số lần đã dùng), `taken = 0`, `total = 0`.
3. Duyệt theo thứ tự đó; dừng khi `taken == numWanted`. Nếu nhãn còn chỗ thì lấy món, ngược lại bỏ qua.
4. Trả `total`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, lượt tham lam O(n).
- **Bộ nhớ:** O(n) cho mảng chỉ số và bảng đếm.

### Sau bài này bạn nên biết

- Bài chọn tập con có **ràng buộc đếm theo nhóm** và hàm mục tiêu là tổng thường giải được bằng tham lam sau khi sắp xếp; hãy kiểm tra bằng lập luận đổi chỗ trước khi tin.
- "Tối đa `numWanted` món" chứ không phải "đúng": khi hết món hợp lệ thì dừng, không cần đủ số lượng.
- Sắp xếp **chỉ số** thay vì cặp giúp giữ được liên kết giữa giá trị và nhãn ở mọi ngôn ngữ.

### Bài nâng cao gợi ý

- [1029. Two City Scheduling](11-tham-lam.md#p1029): tham lam sau khi sắp xếp theo một khóa khéo chọn.
- [502. IPO](11-tham-lam.md#p0502): chọn tối đa k dự án, tham lam với hàng đợi ưu tiên.
- [857. Minimum Cost to Hire K Workers](11-tham-lam.md#p0857): chọn k phần tử dưới ràng buộc, sắp xếp kết hợp heap.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Greedy, Hash Table, Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Counting, Greedy, Hash Table, Sorting)
- [1481. Least Number of Unique Integers after K Removals](#p1481) (Array, Counting, Greedy, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Counting, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table, Sorting)

---

## <a id="p1128"></a>1128. Number of Equivalent Domino Pairs

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-equivalent-domino-pairs/) · [Lời giải 4 ngôn ngữ](../../easy/1128-number-of-equivalent-domino-pairs/)

### Bài toán hỏi gì

Hai quân domino được coi là giống nhau nếu chúng mang cùng hai con số, kể cả khi lật ngược. Hãy đếm số cặp vị trí `i < j` mà hai quân domino tại đó giống nhau.

### Cách nghĩ

- **Ngây thơ:** so mọi cặp `(i, j)`, mỗi cặp kiểm tra `(a, b) == (c, d)` hoặc `(a, b) == (d, c)`. Mất O(n²), chậm khi có tới 4 · 10⁴ quân.
- **Câu hỏi đúng:** làm sao để hai quân giống nhau có **cùng một dạng biểu diễn**? Đưa mỗi quân về **dạng chuẩn**: số nhỏ đứng trước. Khi đó "giống nhau" chỉ còn là "khóa bằng nhau", và bài toán trở thành đếm cặp có khóa trùng.
- **Khóa gọn:** các số chỉ từ 1 tới 9, nên `nhỏ * 10 + lớn` là một số có hai chữ số, đủ dùng một mảng 100 ô thay cho bảng băm.
- **Đếm cặp trong một lượt:** khi gặp một quân, nó tạo cặp mới với mỗi quân cùng khóa đã xuất hiện trước đó. Vậy cộng số đếm hiện tại vào đáp án **rồi mới** tăng số đếm. Tổng cộng lại đúng bằng `k(k-1)/2` cho khóa xuất hiện `k` lần.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng hoặc bảng băm.
- Công thức số cặp `k(k-1)/2`.
- Ý tưởng chuẩn hóa dữ liệu thành khóa, giống [49. Group Anagrams](#p0049) sắp xếp chữ cái để gom từ đảo chữ.

### Ý tưởng và sơ đồ

Ví dụ `[[1,2], [2,1], [3,4], [5,6]]`:

```mermaid
flowchart LR
    A["[1,2] → khóa 12<br/>pairs += 0, count[12]=1"] --> B["[2,1] → khóa 12<br/>pairs += 1, count[12]=2"]
    B --> C["[3,4] → khóa 34<br/>pairs += 0"]
    C --> D["[5,6] → khóa 56<br/>pairs += 0"]
    D --> R(["Đáp án 1"])
```

Luồng xử lý mỗi quân:

```mermaid
flowchart TD
    X["Quân (a, b)"] --> K["key = min(a,b) * 10 + max(a,b)"]
    K --> P["pairs += count[key]"]
    P --> C["count[key] += 1"]
    C --> N["Quân tiếp theo"]
```

### Các bước giải

1. Tạo mảng `count` 100 phần tử bằng 0 và `pairs = 0`.
2. Với mỗi quân `(a, b)`, tính `key` từ số nhỏ và số lớn.
3. Cộng `count[key]` vào `pairs`, rồi tăng `count[key]`.
4. Trả về `pairs`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi quân xử lý O(1).
- **Bộ nhớ:** O(1), mảng cố định 100 ô.

### Sau bài này bạn nên biết

- Mẫu **chuẩn hóa rồi đếm**: khi "bằng nhau" có nghĩa lỏng (lật, hoán vị, xoay), hãy biến mỗi phần tử về một dạng chuẩn duy nhất.
- Đếm cặp trong một lượt bằng "cộng trước, tăng sau" tránh được bước tính `k(k-1)/2` riêng và không bao giờ ghép một phần tử với chính nó.
- Khi miền giá trị nhỏ, mảng đếm nhanh và gọn hơn bảng băm.

### Bài nâng cao gợi ý

- [1512. Number of Good Pairs](#p1512): cùng kỹ thuật đếm cặp bằng nhau, không cần chuẩn hóa.
- [49. Group Anagrams](#p0049): chuẩn hóa mỗi từ thành khóa để gom nhóm.
- [1. Two Sum](#p0001): cũng là đếm/tra "đã gặp chưa" trong một lượt bằng bảng băm.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p1160"></a>1160. Find Words That Can Be Formed by Characters

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/) · [Lời giải 4 ngôn ngữ](../../easy/1160-find-words-that-can-be-formed-by-characters/)

### Bài toán hỏi gì

Có một "kho" chữ cái và một danh sách từ. Một từ ghép được nếu mỗi chữ cái trong kho chỉ dùng tối đa một lần cho từ đó (mỗi từ được dùng lại toàn bộ kho). Hãy cộng độ dài của mọi từ ghép được.

### Cách nghĩ

- **Ngây thơ:** với mỗi từ, sao chép kho thành danh sách, rồi lần lượt tìm và xóa từng chữ cái. Mỗi lần tìm-xóa tốn O(|kho|), tổng khá chậm và dễ sai.
- **Câu hỏi đúng:** thứ tự chữ cái có quan trọng không? Không. Chỉ **số lượng** của từng chữ cái quan trọng. Một từ ghép được khi và chỉ khi với mọi chữ `c`, số lần `c` xuất hiện trong từ không vượt quá số lần `c` có trong kho.
- Bảng chữ cái chỉ có 26 chữ thường, nên "bảng băm" tốt nhất là **mảng đếm 26 ô**: nhanh, gọn, không phải băm.
- Cải tiến nhỏ: đếm chữ của từ và so sánh ngay lúc tăng; vượt kho là dừng sớm.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử (`ord(c) - ord('a')`).
- Ý tưởng "hai chuỗi so bằng nhau theo đa tập" như ở bài kiểm tra đảo chữ (anagram).

### Ý tưởng và sơ đồ

Ví dụ kho `"atach"`: `a:2, t:1, c:1, h:1`. Xét các từ:

```mermaid
flowchart TD
    K["have: a=2, t=1, c=1, h=1"] --> W1["'cat': c=1, a=1, t=1<br/>đều ≤ kho → +3"]
    K --> W2["'bt': b=1 > 0<br/>dừng ngay → bỏ"]
    K --> W3["'hat': h=1, a=1, t=1<br/>đều ≤ kho → +3"]
    K --> W4["'tree': t=1, r=1 > 0<br/>dừng ngay → bỏ"]
    W1 --> T(["Tổng = 6"])
    W3 --> T
```

Kiểm tra từng chữ trong một từ:

```mermaid
flowchart LR
    C["Lấy chữ c của từ"] --> I["need[c] += 1"]
    I --> Q{"need[c] > have[c]?"}
    Q -- "Có" --> X(["Từ không ghép được"])
    Q -- "Không" --> N{"Còn chữ?"}
    N -- "Còn" --> C
    N -- "Hết" --> OK(["Cộng độ dài từ"])
```

### Các bước giải

1. Đếm chữ cái của `chars` vào `have[26]`.
2. Với mỗi từ, tạo `need[26]` toàn 0, duyệt từng chữ và tăng `need`.
3. Nếu có chữ vượt `have`, bỏ từ này; nếu đi hết từ, cộng độ dài vào tổng.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(|chars| + tổng độ dài các từ), cộng 26 thao tác khởi tạo cho mỗi từ.
- **Bộ nhớ:** O(1), chỉ hai mảng 26 ô.

### Sau bài này bạn nên biết

- Khi chỉ số lượng quan trọng, **đếm** thay vì tìm-xóa.
- Bảng chữ cái nhỏ và cố định → dùng mảng đếm thay bảng băm.
- "A chứa được B" theo đa tập nghĩa là `countB[c] ≤ countA[c]` với mọi `c`; dừng sớm ngay khi một chữ vượt.
- Nhớ tạo lại `need` cho mỗi từ (hoặc sao chép `have`): kho được dùng lại từ đầu cho từng từ.

### Bài nâng cao gợi ý

- [383. Ransom Note](#p0383): cùng phép kiểm tra "kho đủ chữ cho một chuỗi".
- [242. Valid Anagram](#p0242): so sánh hai bảng đếm phải bằng nhau hoàn toàn.
- [1189. Maximum Number of Balloons](#p1189): kho ghép được bao nhiêu lần một từ cố định, chia số lượng cho nhu cầu.
- [438. Find All Anagrams in a String](03-cua-so-truot.md#p0438): bảng đếm kết hợp cửa sổ trượt.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Array, Counting, Hash Table, String)
- [819. Most Common Word](#p0819) (Array, Counting, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Counting, Hash Table, String)
- [1366. Rank Teams by Votes](#p1366) (Array, Counting, Hash Table, String)
- [1684. Count the Number of Consistent Strings](#p1684) (Array, Counting, Hash Table, String)

---

## <a id="p1169"></a>1169. Invalid Transactions

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/invalid-transactions/) · [Lời giải 4 ngôn ngữ](../../medium/1169-invalid-transactions/)

### Bài toán hỏi gì

Mỗi giao dịch là một chuỗi `tên,thời gian,số tiền,thành phố`. Một giao dịch bị coi là đáng ngờ nếu số tiền vượt 1000, hoặc cùng người đó có một giao dịch khác ở thành phố khác, cách nhau không quá 60 phút (trước hay sau đều tính). Trả về mọi giao dịch đáng ngờ, thứ tự tùy ý.

### Cách nghĩ

- **Ngây thơ:** so mọi cặp giao dịch, O(n²) với n tối đa 1000: khoảng một triệu phép so, thực ra vẫn chấp nhận được. Nhưng có thể làm gọn hơn.
- **Quan sát:** quy tắc thứ hai chỉ so hai giao dịch **cùng tên**. Vậy hãy **nhóm theo tên** bằng bảng băm; chỉ so trong từng nhóm. Khi tên phân bố đều, số phép so giảm mạnh.
- **Hai chi tiết dễ sai:**
  - Một giao dịch bị đánh dấu bởi một cặp thì **cả hai** phía đều đáng ngờ; ta kiểm tra từ góc nhìn của từng giao dịch nên tự nhiên đánh dấu cả hai.
  - Có thể có **chuỗi trùng nhau** hoàn toàn. Mỗi bản sao là một giao dịch riêng và phải xuất hiện trong kết quả. Vì vậy làm việc theo **chỉ số**, không dùng tập hợp chuỗi.
- Nếu cần nhanh hơn nữa, có thể sắp xếp mỗi nhóm theo thời gian rồi dùng cửa sổ trượt 60 phút; nhưng với giới hạn của bài, so trong nhóm là đủ và dễ đúng.

### Kiến thức cần có trước

- Tách chuỗi theo dấu phẩy, đổi chuỗi sang số.
- Bảng băm ánh xạ khóa → danh sách (nhóm theo khóa), như [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

Quyết định cho một giao dịch:

```mermaid
flowchart TD
    T["Giao dịch t (tên, thời gian, tiền, thành phố)"] --> A{"tiền > 1000?"}
    A -- "Có" --> BAD(["Đáng ngờ"])
    A -- "Không" --> G["Xét các giao dịch cùng tên trong byName[tên]"]
    G --> C{"có giao dịch khác thành phố<br/>và |Δ thời gian| ≤ 60?"}
    C -- "Có" --> BAD
    C -- "Không" --> OK(["Hợp lệ"])
```

Ví dụ với `["bob,100,5,paris", "bob,100,5,paris", "bob,130,7,rome", "ann,110,9,oslo"]`:

```mermaid
flowchart LR
    N["byName:<br/>bob → 0, 1, 2<br/>ann → 3"] --> B0["0 (paris, 100) vs 2 (rome, 130)<br/>Δ = 30 → đáng ngờ"]
    N --> B1["1: bản sao của 0<br/>cũng đáng ngờ"]
    N --> B2["2 (rome) vs 0 (paris)<br/>→ đáng ngờ"]
    N --> A3["3: ann chỉ có một giao dịch<br/>→ hợp lệ"]
```

Kết quả có hai lần chuỗi `"bob,100,5,paris"`: đó là lý do phải đánh dấu theo chỉ số.

### Các bước giải

1. Tách mỗi giao dịch thành bốn trường; thêm chỉ số vào `byName[tên]`.
2. Với mỗi giao dịch `i`: nếu tiền > 1000 thì đánh dấu.
3. Ngược lại, duyệt các chỉ số cùng tên; nếu có giao dịch khác thành phố với chênh lệch thời gian ≤ 60, đánh dấu.
4. Trả về chuỗi gốc của mọi chỉ số bị đánh dấu.

### Độ phức tạp

- **Thời gian:** O(n · g) với g là số giao dịch lớn nhất của một tên; xấu nhất O(n²) khi mọi giao dịch cùng tên.
- **Bộ nhớ:** O(n) cho dữ liệu đã tách và các nhóm.

### Sau bài này bạn nên biết

- **Nhóm theo khóa** trước khi so cặp: chỉ những phần tử có cùng khóa mới cần so với nhau.
- Đọc kỹ điều kiện "cách nhau không quá" là `≤`, và hai chiều thời gian đều tính (dùng giá trị tuyệt đối).
- Có trùng lặp thì làm việc theo chỉ số, đừng gom vào tập hợp.
- Khi giới hạn lớn hơn: sắp xếp nhóm theo thời gian và dùng cửa sổ trượt.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): mẫu nhóm theo khóa bằng bảng băm.
- [981. Time Based Key-Value Store](08-tim-kiem-nhi-phan.md#p0981): lưu theo khóa kèm mốc thời gian, tra cứu bằng tìm nhị phân.
- [1604. Alert Using Same Key-Card Three or More Times in a One Hour Period](#p1604): nhóm theo tên, sắp xếp thời gian, xét cửa sổ một giờ.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, String)
- [692. Top K Frequent Words](#p0692) (Array, Hash Table, Sorting, String)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, Sorting, String)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Hash Table, Sorting, String)
- [792. Number of Matching Subsequences](#p0792) (Array, Hash Table, Sorting, String)

---

## <a id="p1189"></a>1189. Maximum Number of Balloons

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-balloons/) · [Lời giải 4 ngôn ngữ](../../easy/1189-maximum-number-of-balloons/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường. Mỗi ký tự chỉ được dùng một lần; hỏi ghép được tối đa bao nhiêu từ "balloon" hoàn chỉnh.

### Cách nghĩ

- **Ngây thơ:** lặp lại việc "tìm và gạch bỏ" từng chữ của "balloon" trong chuỗi cho đến khi thiếu chữ. Mỗi lần ghép tốn O(n), tổng O(n²) và rườm rà.
- **Câu hỏi mở khóa:** thứ tự các ký tự trong chuỗi có quan trọng không? **Không**: ta chỉ lấy ký tự ra để ghép, nên chỉ có **số lượng** mỗi chữ là đáng kể. Bài toán chuỗi biến thành bài toán đếm.
- Từ "balloon" cần `b, a, n` mỗi chữ 1 lần, còn `l, o` mỗi chữ **2 lần**. Với chữ cần `k` lần mà chuỗi có `c` lần, chữ đó cho phép ghép `c / k` (chia lấy nguyên) từ.
- Số từ ghép được bị giới hạn bởi chữ **khan hiếm nhất**: lấy `min` của các tỉ lệ đó. Đây là mẫu "nút cổ chai" (bottleneck), giống như số chiếc bánh nướng được bị giới hạn bởi nguyên liệu ít nhất.

### Kiến thức cần có trước

- Đếm tần suất ký tự bằng mảng 26 phần tử hoặc bảng băm (xem [1. Two Sum](#p0001) cho bảng băm cơ bản).
- Phép chia lấy phần nguyên.

### Ý tưởng và sơ đồ

Với chuỗi `"loonbalxballpoon"`:

```mermaid
flowchart LR
    T["Đếm chuỗi<br/>b:2 a:2 l:4 o:4 n:2"] --> B["b: 2 / 1 = 2"]
    T --> A["a: 2 / 1 = 2"]
    T --> L["l: 4 / 2 = 2"]
    T --> O["o: 4 / 2 = 2"]
    T --> N["n: 2 / 1 = 2"]
    B --> M(["min = 2"])
    A --> M
    L --> M
    O --> M
    N --> M
```

Nếu chuỗi có 3 chữ `l` thay vì 4, tỉ lệ của `l` là `3 / 2 = 1` và đáp án tụt xuống 1: một chữ `l` lẻ không ghép được gì.

### Các bước giải

1. Đếm số lần xuất hiện của từng chữ trong chuỗi.
2. Với mỗi chữ của "balloon" và số lần cần `k`, tính `đếm / k`.
3. Trả về giá trị nhỏ nhất.

### Độ phức tạp

- **Thời gian:** O(n) để đếm, phần còn lại là hằng số.
- **Bộ nhớ:** O(1), tối đa 26 bộ đếm.

### Sau bài này bạn nên biết

- Khi chỉ "lấy ra để dùng", thứ tự không quan trọng: hãy chuyển sang **đếm**.
- Mẫu "nút cổ chai": số sản phẩm làm được = min qua mọi nguyên liệu của (số có / số cần).
- Đừng quên chữ cần nhiều lần (`l`, `o`); chia sai ở đây là lỗi phổ biến nhất của bài.

### Bài nâng cao gợi ý

- [383. Ransom Note](#p0383): kiểm tra một chuỗi có ghép được từ các chữ của chuỗi khác không, cùng kỹ thuật đếm.
- [1160. Find Words That Can Be Formed by Characters](#p1160): áp dụng cùng phép kiểm tra cho nhiều từ.
- [49. Group Anagrams](#p0049): dùng bộ đếm (hoặc chuỗi đã sắp xếp) làm khóa để gom nhóm các từ đảo chữ.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p1207"></a>1207. Unique Number of Occurrences

**Độ khó:** Dễ · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-number-of-occurrences/) · [Lời giải 4 ngôn ngữ](../../easy/1207-unique-number-of-occurrences/)

### Bài toán hỏi gì

Cho một mảng số nguyên. Hỏi số lần xuất hiện của các giá trị khác nhau có đôi một khác nhau không, tức là không có hai giá trị nào xuất hiện cùng số lần.

### Cách nghĩ

- **Ngây thơ:** với mỗi giá trị, đếm số lần xuất hiện bằng cách quét mảng, rồi so sánh các số đếm từng cặp: O(n²).
- **Hai câu hỏi "đếm" và "có trùng không"** đều là việc của bảng băm:
  - Đếm tần suất: bảng băm `giá trị → số lần`, một lượt O(n).
  - Kiểm tra một dãy số đếm có trùng nhau không: bỏ chúng vào một **tập hợp**. Nếu có trùng, tập sẽ nhỏ hơn dãy.
- Bài này là ví dụ của việc **áp dụng cùng một kỹ thuật hai lần ở hai tầng**: lần đầu trên giá trị, lần sau trên chính các số đếm.

### Kiến thức cần có trước

- Bảng băm và tập hợp ([1. Two Sum](#p0001), [217. Contains Duplicate](#p0217)).
- Đếm tần suất bằng `Counter` (Python), `Map` (JS/TS), `Dictionary` (C#).

### Ý tưởng và sơ đồ

Ví dụ `[1, 2, 2, 1, 1, 3]`:

```mermaid
flowchart LR
    A["Mảng: 1, 2, 2, 1, 1, 3"] --> B["Đếm:<br/>1 → 3, 2 → 2, 3 → 1"]
    B --> C["Tập số đếm: {3, 2, 1}"]
    C --> D{"Kích thước tập = số giá trị?<br/>3 = 3"}
    D -- "Bằng" --> T(["true"])
```

Với `[1, 2]`: đếm `1 → 1`, `2 → 1`, tập số đếm `{1}` có 1 phần tử nhưng có 2 giá trị nên kết quả là false.

### Các bước giải

1. Đếm tần suất mỗi giá trị vào bảng băm.
2. Cho tất cả số đếm vào một tập hợp.
3. Trả về true nếu kích thước tập bằng số khóa của bảng băm.

### Độ phức tạp

- **Thời gian:** O(n): một lượt đếm, một lượt dựng tập.
- **Bộ nhớ:** O(n) cho bảng băm và tập hợp.

### Sau bài này bạn nên biết

- Mẫu "**có phần tử trùng không?**" = so kích thước tập hợp với kích thước danh sách.
- Đếm tần suất rồi phân tích **chính các tần suất** là bước đệm cho nhiều bài khó hơn (sắp xếp theo tần suất, làm tần suất trở nên duy nhất).
- Giá trị âm không ảnh hưởng gì khi dùng bảng băm; nếu dùng mảng đếm thì phải dời chỉ số.

### Bài nâng cao gợi ý

- [1394. Find Lucky Integer in an Array](#p1394): đếm tần suất rồi so sánh tần suất với chính giá trị.
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): đếm tần suất rồi sắp xếp theo tần suất.
- [1647. Minimum Deletions to Make Character Frequencies Unique](11-tham-lam.md#p1647): phiên bản tối ưu hóa của bài này, phải xóa ít nhất để các tần suất khác nhau.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p1224"></a>1224. Maximum Equal Frequency

**Độ khó:** Khó · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-equal-frequency/) · [Lời giải 4 ngôn ngữ](../../hard/1224-maximum-equal-frequency/)

### Bài toán hỏi gì

Tìm tiền tố dài nhất của mảng sao cho, nếu xóa **đúng một** phần tử khỏi tiền tố đó, mọi giá trị còn lại đều xuất hiện cùng số lần (xóa xong mà rỗng cũng được tính là hợp lệ).

### Cách nghĩ

- **Ngây thơ:** với mỗi tiền tố, thử xóa từng phần tử rồi đếm tần suất: O(n³), hoặc O(n²) nếu khéo. Với n tới 10^5 thì không được.
- **Câu hỏi thứ nhất:** khi tiền tố dài thêm một phần tử, cái gì thay đổi? Chỉ tần suất của **một** giá trị tăng 1. Vậy ta có thể duy trì thông tin tăng dần (incremental) thay vì tính lại.
- **Câu hỏi thứ hai:** cần thông tin gì để biết "xóa một phần tử thì đều nhau"? Không cần biết giá trị nào có tần suất bao nhiêu, mà cần biết **có bao nhiêu giá trị mang mỗi tần suất**. Đây là kỹ thuật **"đếm của đếm"**: `count[x]` và `freqCount[f]`, cùng với `maxF` là tần suất lớn nhất.
- **Câu hỏi thứ ba:** sau khi xóa một phần tử mà mọi tần suất bằng nhau, tiền tố ban đầu có thể trông như thế nào? Chỉ có ba hình dạng:
  1. Mọi giá trị xuất hiện đúng 1 lần (`maxF == 1`): xóa phần tử nào cũng được.
  2. Mọi giá trị xuất hiện `maxF` lần, **trừ một** giá trị xuất hiện 1 lần: xóa nó đi. Kiểm tra: `freqCount[maxF] · maxF + 1 == L`.
  3. **Một** giá trị xuất hiện `maxF` lần, các giá trị còn lại `maxF - 1` lần: xóa một bản của giá trị đó. Kiểm tra: `freqCount[maxF - 1] · (maxF - 1) + maxF == L`. Trường hợp chỉ có một giá trị lặp lại cũng rơi vào đây.
- **Vì sao kiểm tra bằng tổng là đủ?** Tổng mọi tần suất đúng bằng `L`. Nếu các nhóm ta liệt kê đã "ăn hết" `L` phần tử thì không còn chỗ cho tần suất nào khác.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm (xem chương Mảng và bảng băm, ví dụ [1. Two Sum](#p0001)).
- Bài [1207. Unique Number of Occurrences](#p1207) để quen với việc nhìn vào "tần suất của tần suất".

### Ý tưởng và sơ đồ

Ba hình dạng hợp lệ, nhìn qua biểu đồ tần suất:

```mermaid
flowchart TD
    P["Tiền tố độ dài L<br/>đã có count, freqCount, maxF"] --> C1{"maxF == 1?"}
    C1 -- "Có" --> OK(["Hợp lệ: ghi nhận L"])
    C1 -- "Không" --> C2{"freqCount[maxF] · maxF + 1 == L?<br/>(dư đúng một giá trị xuất hiện 1 lần)"}
    C2 -- "Có" --> OK
    C2 -- "Không" --> C3{"freqCount[maxF-1] · (maxF-1) + maxF == L?<br/>(đúng một giá trị trội hơn 1)"}
    C3 -- "Có" --> OK
    C3 -- "Không" --> NO(["Không hợp lệ, đi tiếp"])
```

Chạy tay với `nums = [2, 2, 1, 1, 5, 3, 3, 5]` (đáp án 7):

```mermaid
flowchart LR
    A["L = 4: 2,2,1,1<br/>tần suất {2: 2 giá trị}<br/>maxF = 2, không khớp"] --> B["L = 5: thêm 5<br/>{2: 2 giá trị, 1: 1 giá trị}<br/>2·2 + 1 = 5, khớp hình 2"]
    B --> C["L = 6: thêm 3<br/>{2: 2, 1: 2}<br/>không khớp"]
    C --> D["L = 7: thêm 3<br/>{2: 3 giá trị, 1: 1 giá trị}<br/>3·2 + 1 = 7, khớp hình 2"]
    D --> E["L = 8: thêm 5<br/>{2: 4 giá trị}<br/>không khớp"]
    E --> R(["Đáp án 7"])
```

Với `L = 7` (tiền tố `2,2,1,1,5,3,3`), xóa phần tử `5` thì 2, 1, 3 đều xuất hiện 2 lần.

### Các bước giải

1. Khởi tạo `count` (giá trị → tần suất), `freqCount` (tần suất → số giá trị), `maxF = 0`, `best = 0`.
2. Với mỗi `x` tại chỉ số `i`:
   - `old = count[x]`; nếu `old > 0` thì giảm `freqCount[old]`.
   - Tăng `count[x]`, tăng `freqCount[old + 1]`, cập nhật `maxF`.
   - Với `L = i + 1`, nếu một trong ba điều kiện đúng thì `best = L`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước cập nhật và kiểm tra O(1).
- **Bộ nhớ:** O(n) cho hai bảng.

### Sau bài này bạn nên biết

- **Đếm của đếm** (`freqCount`) là công cụ mạnh khi điều kiện nói về "các tần suất bằng nhau" thay vì về giá trị cụ thể.
- `maxF` chỉ tăng chứ không giảm khi tiền tố dài ra, nên duy trì nó rất rẻ.
- Liệt kê **hình dạng** của đáp án (ba trường hợp) rồi biến mỗi hình dạng thành một đẳng thức đếm là cách tư duy chắc chắn hơn là gom thành một điều kiện mơ hồ.
- Bẫy: đừng quên trường hợp chỉ một giá trị (ví dụ `[1, 1, 1]`) và trường hợp mọi giá trị khác nhau; cả hai đều hợp lệ với mọi độ dài.

### Bài nâng cao gợi ý

- [1207. Unique Number of Occurrences](#p1207): làm quen với việc đếm tần suất của tần suất.
- [2423. Remove Letter To Equalize Frequency](#p2423): phiên bản nhỏ của bài này trên chuỗi, chỉ hỏi cho toàn bộ chuỗi.
- [895. Maximum Frequency Stack](15-thiet-ke-cau-truc-du-lieu.md#p0895): duy trì cấu trúc theo tần suất khi dữ liệu thay đổi dần.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p1282"></a>1282. Group the People Given the Group Size They Belong To

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/) · [Lời giải 4 ngôn ngữ](../../medium/1282-group-the-people-given-the-group-size-they-belong-to/)

### Bài toán hỏi gì

Mỗi người `i` biết nhóm của mình phải có đúng `groupSizes[i]` người. Hãy chia tất cả mọi người thành các nhóm sao cho kích thước mỗi nhóm khớp với con số mà từng thành viên của nhóm đó mong đợi. Đề bảo đảm luôn có cách chia; trả về một cách bất kỳ.

### Cách nghĩ

- **Ngây thơ:** thử ghép người vào nhóm rồi quay lui khi sai. Không cần thiết, vì cấu trúc bài rất chặt.
- **Quan sát 1:** hai người mong đợi kích thước **khác nhau** không bao giờ chung nhóm, vì một nhóm chỉ có một kích thước. Vậy bài tách thành các bài con độc lập theo từng kích thước `k`.
- **Quan sát 2:** trong cùng kích thước `k`, mọi người **hoán đổi được** cho nhau. Chỉ cần cắt danh sách những người mong đợi `k` thành từng khúc `k` người.
- **Vì sao chắc chắn cắt vừa?** Đề bảo đảm có nghiệm, nên số người mong đợi `k` là bội của `k`; không có khúc nào bị thiếu.
- **Làm trong một lượt:** thay vì gom hết rồi mới cắt, giữ một "nhóm đang mở" cho mỗi kích thước. Thêm người vào nhóm mở của kích thước đó; đủ `k` người thì đóng nhóm, đưa vào đáp án và mở nhóm mới. Đây là tham lam thuần: không quyết định nào cần xem lại.

### Kiến thức cần có trước

- Bảng băm ánh xạ khóa sang danh sách (gom nhóm theo khóa): [49. Group Anagrams](#p0049).
- Tư duy tham lam khi các phần tử hoán đổi được cho nhau.

### Ý tưởng và sơ đồ

Xử lý một người:

```mermaid
flowchart TD
    P["người p, kích thước k = groupSizes[p]"] --> A["thêm p vào nhóm mở của k"]
    A --> Q{"nhóm mở của k<br/>đã đủ k người?"}
    Q -- "Có" --> C["đưa nhóm vào đáp án<br/>mở nhóm mới rỗng cho k"]
    Q -- "Chưa" --> W(["chờ người tiếp theo"])
    C --> W
```

Ví dụ `groupSizes = [3, 3, 3, 3, 3, 1, 3]`:

```mermaid
flowchart LR
    S0["p0, p1, p2 (k = 3)<br/>nhóm mở: [0, 1, 2] đủ → đóng"] --> S1["p3, p4 (k = 3)<br/>nhóm mở: [3, 4]"]
    S1 --> S2["p5 (k = 1)<br/>[5] đủ → đóng"]
    S2 --> S3["p6 (k = 3)<br/>[3, 4, 6] đủ → đóng"]
    S3 --> R(["[[0, 1, 2], [5], [3, 4, 6]]"])
```

Có nhiều cách chia đúng (thứ tự nhóm, thứ tự trong nhóm, ai ghép với ai), nên bộ kiểm thử dùng bộ kiểm tra riêng: mỗi người xuất hiện đúng một lần, và mỗi nhóm có kích thước bằng con số của từng thành viên.

### Các bước giải

1. Tạo bảng băm từ kích thước sang nhóm đang mở, và danh sách đáp án rỗng.
2. Với mỗi người `p`, lấy `k = groupSizes[p]`, thêm `p` vào nhóm mở của `k`.
3. Nếu nhóm đó có `k` người, đưa vào đáp án và thay bằng nhóm rỗng mới.
4. Trả đáp án.

### Độ phức tạp

- **Thời gian:** O(n), mỗi người được xử lý một lần với thao tác băm O(1).
- **Bộ nhớ:** O(n) cho các nhóm.

### Sau bài này bạn nên biết

- Khi ràng buộc chỉ phụ thuộc vào một thuộc tính (ở đây là kích thước mong đợi), **gom theo thuộc tính** để tách bài thành các bài con độc lập.
- Phần tử hoán đổi được cho nhau thì tham lam "đủ thì đóng" là đủ, không cần quay lui.
- Nhớ **tạo danh sách mới** sau khi đóng nhóm, đừng xóa danh sách cũ đã đưa vào đáp án (lỗi chia sẻ tham chiếu rất hay gặp).
- Nếu đề không bảo đảm có nghiệm, cuối cùng phải kiểm tra không còn nhóm mở nào dang dở.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom nhóm theo khóa bằng bảng băm, cùng khung với bài này.
- [846. Hand of Straights](11-tham-lam.md#p0846): chia thành các nhóm kích thước cố định nhưng phải liên tiếp, tham lam từ số nhỏ nhất.
- [1296. Divide Array in Sets of K Consecutive Numbers](11-tham-lam.md#p1296): biến thể của bài trên với `k` tổng quát.
- [2610. Convert an Array Into a 2D Array With Conditions](#p2610): phân phối phần tử vào các hàng theo số lần xuất hiện, cùng tư duy đếm và rải.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Hash Table)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table)
- [659. Split Array into Consecutive Subsequences](11-tham-lam.md#p0659) (Array, Greedy, Hash Table)
- [781. Rabbits in Forest](#p0781) (Array, Greedy, Hash Table)
- [846. Hand of Straights](11-tham-lam.md#p0846) (Array, Greedy, Hash Table)
- [954. Array of Doubled Pairs](#p0954) (Array, Greedy, Hash Table)

---

## <a id="p1287"></a>1287. Element Appearing More Than 25% In Sorted Array

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/) · [Lời giải 4 ngôn ngữ](../../easy/1287-element-appearing-more-than-25-in-sorted-array/)

### Bài toán hỏi gì

Một mảng số nguyên đã sắp xếp có đúng một giá trị chiếm hơn một phần tư số phần tử. Tìm giá trị đó.

### Cách nghĩ

- **Ngây thơ:** đếm tần suất bằng bảng băm rồi chọn giá trị có tần suất lớn hơn `n / 4`. Đúng, O(n) thời gian nhưng tốn O(n) bộ nhớ, và hoàn toàn bỏ phí thông tin "mảng đã sắp xếp".
- **Cải tiến nhỏ:** vì mảng sắp xếp, các giá trị bằng nhau đứng thành **một đoạn liền**. Chỉ cần đếm độ dài đoạn đang chạy, gặp đoạn dài hơn `n / 4` thì trả về. Đã hết bảng băm, chỉ còn O(1) bộ nhớ.
- **Câu hỏi mở khóa:** có cách nào khỏi đếm không? Một đoạn liền có **hơn** `n / 4` phần tử thì có ít nhất `n // 4 + 1` phần tử. Nếu nó bắt đầu ở `i`, nó chắc chắn còn phủ tới vị trí `i + n // 4`. Vậy chỉ cần so sánh `arr[i]` với `arr[i + n // 4]`.
- Chiều ngược lại cũng đúng: nếu `arr[i] == arr[i + n // 4]` thì vì mảng sắp xếp, mọi phần tử ở giữa đều bằng giá trị đó, tức có ít nhất `n // 4 + 1` bản sao, nhiều hơn `n / 4`. Phép so sánh vừa đủ vừa cần.
- Nâng cao hơn: đáp án phải nằm ở một trong các vị trí `n/4`, `n/2`, `3n/4`; với mỗi ứng viên dùng tìm kiếm nhị phân đếm số lần xuất hiện, được O(log n). Với bài dễ này, một lượt O(n) là đủ gọn.

### Kiến thức cần có trước

- Tính chất của mảng đã sắp xếp: phần tử bằng nhau đứng liền nhau.
- Đếm tần suất bằng bảng băm: [1. Two Sum](#p0001) (cách dùng bảng băm cơ bản).
- Tìm vị trí đầu, cuối của một giá trị bằng tìm kiếm nhị phân: [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034) (cho phương án O(log n)).

### Ý tưởng và sơ đồ

Với `arr = [1, 2, 2, 6, 6, 6, 6, 7, 10]`, `n = 9`, bước nhảy `n // 4 = 2`:

```mermaid
flowchart LR
    A["i = 0: arr[0] = 1<br/>arr[2] = 2<br/>khác"] --> B["i = 1: arr[1] = 2<br/>arr[3] = 6<br/>khác"]
    B --> C["i = 2: arr[2] = 2<br/>arr[4] = 6<br/>khác"]
    C --> D["i = 3: arr[3] = 6<br/>arr[5] = 6<br/>bằng"]
    D --> R(["Trả về 6"])
```

Vì sao phép so sánh "nhảy một phần tư" là đủ:

```mermaid
flowchart TD
    X["Đoạn giá trị v dài ≥ n//4 + 1"] --> Y["Bắt đầu tại i thì<br/>phủ cả i và i + n//4"]
    Y --> Z["arr[i] == arr[i + n//4]"]
    Z --> W["Mảng sắp xếp nên mọi phần tử<br/>giữa hai vị trí đều bằng v"]
    W --> X
```

### Các bước giải

1. Tính `step = n // 4`.
2. Duyệt `i` từ 0 khi `i + step < n`: nếu `arr[i] == arr[i + step]` thì trả về `arr[i]`.
3. (Với `n < 4`, `step = 0` và phần tử đầu tiên được trả về ngay, đúng vì một phần tử đã chiếm hơn 25%.)

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mảng đã sắp xếp biến câu hỏi "tần suất" thành câu hỏi "độ dài đoạn liền", và độ dài đoạn liền kiểm tra được bằng **so sánh hai đầu cách nhau một khoảng cố định**.
- Lập luận "hơn n/k phần tử" thường dẫn tới chỉ có ít ứng viên (ở đây: các vị trí bội của n/4), mở đường cho lời giải O(log n).
- Cẩn thận lỗi lệch một: "hơn một phần tư" nghĩa là ít nhất `n // 4 + 1` phần tử, nên khoảng cách so sánh là `n // 4`, không phải `n // 4 + 1`.

### Bài nâng cao gợi ý

- [169. Majority Element](#p0169): phần tử chiếm hơn một nửa trong mảng **chưa** sắp xếp; thuật toán bỏ phiếu Boyer-Moore.
- [229. Majority Element II](#p0229): mọi phần tử chiếm hơn n/3, mở rộng Boyer-Moore với hai ứng viên.
- [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034): tìm đoạn của một giá trị trong mảng sắp xếp bằng tìm kiếm nhị phân, dùng cho phương án O(log n).

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1299"></a>1299. Replace Elements with Greatest Element on Right Side

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/) · [Lời giải 4 ngôn ngữ](../../easy/1299-replace-elements-with-greatest-element-on-right-side/)

### Bài toán hỏi gì

Thay mỗi phần tử của mảng bằng giá trị lớn nhất đứng **sau** nó (không tính chính nó); phần tử cuối cùng thay bằng -1. Trả về mảng sau khi thay.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí `i`, quét phần còn lại bên phải để tìm max: O(n²).
- **Câu hỏi mở khóa:** đi từ trái sang phải thì "phần bên phải" cứ co lại, max của nó khó cập nhật (bỏ đi một phần tử có thể làm max thay đổi). Nhưng nếu **đi từ phải sang trái**, "phần bên phải" chỉ **lớn thêm** một phần tử mỗi bước, và max của một tập chỉ lớn thêm thì cập nhật bằng một phép `max`.
- Vậy giữ một biến `best` là max của mọi thứ đã đi qua (ở bên phải). Tại vị trí `i`: ghi `best` vào `arr[i]`, rồi mới gộp giá trị cũ của `arr[i]` vào `best`.
- Khởi tạo `best = -1` thì phần tử cuối tự nhận -1, không cần trường hợp đặc biệt.

### Kiến thức cần có trước

- Duyệt mảng ngược.
- Ý tưởng "giá trị chạy" (running max/min), như trong [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121).

### Ý tưởng và sơ đồ

Với `arr = [17, 18, 5, 4, 6, 1]`, duyệt từ phải sang trái:

```mermaid
flowchart RL
    A["i = 5: ghi -1<br/>best = 1"] --> B["i = 4: ghi 1<br/>best = 6"]
    B --> C["i = 3: ghi 6<br/>best = 6"]
    C --> D["i = 2: ghi 6<br/>best = 6"]
    D --> E["i = 1: ghi 6<br/>best = 18"]
    E --> F["i = 0: ghi 18<br/>best = 18"]
    F --> R(["[18, 6, 6, 6, 1, -1]"])
```

Thứ tự hai thao tác tại mỗi bước là chỗ dễ sai:

```mermaid
flowchart TD
    S["cur = arr[i]"] --> W["arr[i] = best<br/>(max của phần bên phải)"]
    W --> U["best = max(best, cur)<br/>(gộp chính nó cho các vị trí bên trái)"]
    U --> N["i = i - 1"]
```

Nếu cập nhật `best` trước khi ghi, mỗi phần tử sẽ tính cả chính nó, sai yêu cầu "đứng sau".

### Các bước giải

1. Đặt `best = -1`.
2. Với `i` từ `n - 1` về 0: lưu `cur = arr[i]`, gán `arr[i] = best`, rồi `best = max(best, cur)`.
3. Trả về `arr`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1) thêm, sửa ngay trên mảng.

### Sau bài này bạn nên biết

- Khi câu hỏi là "max/min của phần bên phải", hãy duyệt ngược để phần đó **tăng dần** thay vì co lại.
- Đây là dạng đơn giản nhất của **mảng max hậu tố** (suffix max). Bài [42. Trapping Rain Water](02-hai-con-tro.md#p0042) dùng cả max tiền tố lẫn max hậu tố.
- Cẩn thận thứ tự "ghi trước, cập nhật sau" khi đề loại trừ chính phần tử đang xét. Trong Python có thể viết gọn bằng gán song song `arr[i], best = best, max(best, arr[i])`.
- Nếu đề hỏi "phần tử lớn hơn **đầu tiên** bên phải" thay vì "lớn nhất", running max không đủ: cần ngăn xếp đơn điệu.

### Bài nâng cao gợi ý

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): lượng nước đọng tại mỗi cột phụ thuộc vào max bên trái và max bên phải.
- [496. Next Greater Element I](07-ngan-xep.md#p0496): tìm phần tử lớn hơn đầu tiên bên phải, cần ngăn xếp đơn điệu.
- [1475. Final Prices With a Special Discount in a Shop](07-ngan-xep.md#p1475): tìm phần tử nhỏ hơn hoặc bằng đầu tiên bên phải, cùng kỹ thuật ngăn xếp.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1313"></a>1313. Decompress Run-Length Encoded List

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/decompress-run-length-encoded-list/) · [Lời giải 4 ngôn ngữ](../../easy/1313-decompress-run-length-encoded-list/)

### Bài toán hỏi gì

Mảng đầu vào là các cặp `(tần suất, giá trị)` đặt liên tiếp nhau. Hãy dựng lại danh sách gốc, trong đó mỗi giá trị được lặp đúng số lần ghi trong cặp của nó, theo đúng thứ tự các cặp.

### Cách nghĩ

- Đây là **giải nén mã độ dài loạt** (run-length encoding, RLE): thay vì ghi `5, 5, 5` người ta ghi gọn thành `3, 5`. Giải nén là làm ngược lại.
- Không có gì cần tìm kiếm hay tối ưu: chỉ cần đọc mảng **theo bước 2**, phần tử chẵn là số lần, phần tử lẻ ngay sau là giá trị, và ghi giá trị đó ra bấy nhiêu lần.
- Điều đáng nghĩ duy nhất là chi phí: độ dài kết quả bằng **tổng các tần suất**, có thể lớn hơn nhiều so với độ dài đầu vào. Không thuật toán nào nhanh hơn kích thước đầu ra, nên cách làm trực tiếp đã là tối ưu.
- Nếu muốn cấp phát đúng một lần, có thể duyệt trước để tính tổng các tần suất rồi tạo mảng đúng kích thước.

### Kiến thức cần có trước

- Duyệt mảng với bước nhảy 2 và truy cập phần tử kế tiếp.
- Khái niệm nén RLE; chiều nén ngược lại xuất hiện trong [443. String Compression](02-hai-con-tro.md#p0443) và [38. Count and Say](04-xu-ly-chuoi.md#p0038).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 4]`:

```mermaid
flowchart LR
    A["Cặp (1, 2)"] --> B["Ghi 2 một lần<br/>[2]"]
    B --> C["Cặp (3, 4)"]
    C --> D["Ghi 4 ba lần<br/>[2, 4, 4, 4]"]
    D --> R(["Kết quả [2, 4, 4, 4]"])
```

Vòng lặp tổng quát:

```mermaid
flowchart TD
    S["k = 0"] --> Q{"k < n?"}
    Q -- "Có" --> P["freq = nums[k], val = nums[k+1]"]
    P --> W["Thêm val vào kết quả freq lần"]
    W --> K["k = k + 2"]
    K --> Q
    Q -- "Hết" --> R(["Trả về kết quả"])
```

Lưu ý hai cặp liền nhau có thể mang cùng giá trị, ví dụ `[2, 5, 1, 5]` cho `[5, 5, 5]`. Đề không yêu cầu gộp, chỉ cần ghi lần lượt.

### Các bước giải

1. Tạo danh sách kết quả rỗng.
2. Với `k = 0, 2, 4, ...`: đặt `freq = nums[k]`, `val = nums[k + 1]`.
3. Thêm `val` vào kết quả `freq` lần.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n + m), với `m` là độ dài kết quả (tổng các tần suất).
- **Bộ nhớ:** O(m) cho kết quả.

### Sau bài này bạn nên biết

- **RLE** là dạng nén đơn giản nhất, hiệu quả khi dữ liệu có nhiều loạt giá trị lặp liền nhau.
- Khi kết quả có thể lớn hơn đầu vào, độ phức tạp cần tính theo **kích thước đầu ra**.
- Duyệt theo cặp: bước nhảy 2 và chỉ số `k + 1`; đề đảm bảo độ dài chẵn nên không lo vượt biên.
- Python có thể dùng `[val] * freq` để tạo nhanh một loạt; ngôn ngữ khác dùng vòng lặp hoặc hàm tạo mảng lặp.

### Bài nâng cao gợi ý

- [443. String Compression](02-hai-con-tro.md#p0443): chiều ngược lại, nén chuỗi tại chỗ theo RLE.
- [38. Count and Say](04-xu-ly-chuoi.md#p0038): mỗi số hạng là mô tả RLE của số hạng trước.
- [900. RLE Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0900): duyệt một dãy RLE mà không giải nén, tiêu thụ dần các loạt.
- [1309. Decrypt String from Alphabet to Integer Mapping](04-xu-ly-chuoi.md#p1309): một bài giải mã tuần tự khác, cần nhìn trước để phân biệt mã.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1331"></a>1331. Rank Transform of an Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/rank-transform-of-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/1331-rank-transform-of-an-array/)

### Bài toán hỏi gì

Thay mỗi phần tử của mảng bằng **thứ hạng** của nó: giá trị nhỏ nhất hạng 1, giá trị khác lớn kế tiếp hạng 2, và cứ thế. Các phần tử bằng nhau có cùng hạng.

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử, đếm xem có bao nhiêu giá trị **phân biệt** nhỏ hơn nó. Mất O(n²).
- **Quan sát:** hạng của một giá trị chính là **vị trí** của nó trong danh sách các giá trị phân biệt đã sắp xếp. Chỉ cần sắp xếp một lần.
- Sau đó cần trả lời nhanh "giá trị `x` ở vị trí nào?" cho từng phần tử. Đó là việc của **bảng băm**.
- Kỹ thuật này có tên là **nén tọa độ** (coordinate compression): đổi các giá trị lớn, rải rác (đến 10⁹, có số âm) thành các số nhỏ liên tiếp `1..k` mà vẫn giữ thứ tự. Nó là bước chuẩn bị cho rất nhiều cấu trúc dữ liệu như cây Fenwick.

### Kiến thức cần có trước

- Sắp xếp và loại trùng (dùng tập hợp).
- Bảng băm ánh xạ giá trị sang số, như trong [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Với `arr = [40, 10, 20, 30, 10]`:

```mermaid
flowchart LR
    A["arr = [40, 10, 20, 30, 10]"] --> D["giá trị phân biệt<br/>{10, 20, 30, 40}"]
    D --> S["sắp xếp<br/>[10, 20, 30, 40]"]
    S --> M["bảng hạng<br/>10→1, 20→2, 30→3, 40→4"]
    M --> R(["kết quả [4, 1, 2, 3, 1]"])
```

Điểm quan trọng: phải **loại trùng trước** khi đánh số. Nếu đánh số ngay trên mảng đã sắp xếp có trùng lặp, hai số `10` sẽ nhận hai hạng khác nhau.

```mermaid
flowchart TD
    Q{"Đánh số trên mảng nào?"} -- "mảng sắp xếp còn trùng" --> W["10 nhận hạng 1 và 2<br/>sai"]
    Q -- "mảng giá trị phân biệt" --> OK["mỗi giá trị đúng một hạng<br/>đúng"]
```

### Các bước giải

1. Lấy tập giá trị phân biệt và sắp xếp tăng dần.
2. Tạo bảng băm: giá trị ở vị trí `i` (từ 0) có hạng `i + 1`.
3. Duyệt mảng gốc, thay mỗi phần tử bằng hạng tra từ bảng.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp.
- **Bộ nhớ:** O(n) cho tập phân biệt và bảng băm.

### Sau bài này bạn nên biết

- Mẫu **nén tọa độ**: sắp xếp giá trị phân biệt, ánh xạ sang chỉ số. Dùng khi chỉ thứ tự quan trọng chứ không phải độ lớn.
- Luôn nghĩ đến phần tử trùng nhau và mảng rỗng.
- Nén tọa độ là bước đầu để dùng cây Fenwick hay cây phân đoạn trên giá trị lớn.

### Bài nâng cao gợi ý

- [506. Relative Ranks](#p0506): xếp hạng theo điểm, cũng là sắp xếp rồi ánh xạ ngược về vị trí gốc.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): nén tọa độ rồi dùng cây Fenwick để đếm.
- [1632. Rank Transform of a Matrix](14-do-thi-bfs-dfs.md#p1632): phiên bản ma trận, cần thêm Union-Find để gộp các ô bằng nhau cùng hàng hoặc cột.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Hash Table, Sorting)

---

## <a id="p1346"></a>1346. Check If N and Its Double Exist

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-n-and-its-double-exist/) · [Lời giải 4 ngôn ngữ](../../easy/1346-check-if-n-and-its-double-exist/)

### Bài toán hỏi gì

Kiểm tra xem trong mảng có hai vị trí khác nhau mà giá trị ở vị trí này đúng bằng gấp đôi giá trị ở vị trí kia hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, O(n²). Với mảng nhỏ vẫn được, nhưng có cách gọn hơn.
- **Đặt câu hỏi kiểu "phần bù"** như [1. Two Sum](#p0001): đứng ở `x`, ta cần biết trước đó đã gặp **`2x`** (x là một nửa) hoặc **`x / 2`** (x là gấp đôi) chưa. Câu hỏi "đã gặp chưa" là việc của **tập băm**.
- `x / 2` chỉ có nghĩa khi `x` chẵn; với `x` lẻ (kể cả số âm lẻ) thì bỏ qua vế này.
- **Bẫy số 0:** 0 = 2 · 0. Một số 0 đơn lẻ **không** được tự ghép với chính nó, nhưng hai số 0 thì được. Kiểm tra **trước**, thêm vào tập **sau** xử lý đúng cả hai trường hợp.

### Kiến thức cần có trước

- Tập băm: thêm và tra cứu trung bình O(1).
- Mẫu "tra trước, lưu sau" của [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Với `[10, 2, 5, 3]`:

```mermaid
flowchart LR
    A["x = 10<br/>cần 20 hoặc 5: chưa có<br/>seen = {10}"] --> B["x = 2<br/>cần 4 hoặc 1: chưa có<br/>seen = {10, 2}"]
    B --> C["x = 5<br/>cần 10: có!"]
    C --> R(["true"])
```

Quyết định cho mỗi phần tử:

```mermaid
flowchart TD
    X["Lấy x"] --> Q1{"2x có trong seen?"}
    Q1 -- "Có" --> T(["true"])
    Q1 -- "Không" --> Q2{"x chẵn và x / 2<br/>có trong seen?"}
    Q2 -- "Có" --> T
    Q2 -- "Không" --> S["Thêm x vào seen"] --> X
```

Với mảng `[0, 1, 3]`: lúc gặp số 0, tập còn rỗng nên không ghép được; sau đó không còn số 0 nào khác, đáp án `false`. Với `[0, 0]`: số 0 thứ hai tìm thấy số 0 thứ nhất, đáp án `true`.

### Các bước giải

1. Tạo tập rỗng `seen`.
2. Với mỗi `x`: nếu `2x ∈ seen`, hoặc `x` chẵn và `x / 2 ∈ seen`, trả về `true`.
3. Thêm `x` vào `seen`.
4. Hết mảng thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n) trung bình.
- **Bộ nhớ:** O(n) cho tập băm.

### Sau bài này bạn nên biết

- Mẫu "phần bù" không chỉ cho tổng mà cho mọi quan hệ một-một: hiệu, tích, gấp đôi...
- Xét hai chiều của quan hệ không đối xứng (`2x` và `x / 2`) khi duyệt một lượt.
- Luôn thử phần tử đặc biệt như 0 và số âm: `−3 / 2` trong nhiều ngôn ngữ bị làm tròn, nên phải kiểm tra tính chẵn trước.
- Cách khác: sắp xếp rồi tìm nhị phân `2x` cho từng phần tử, O(n log n), không cần bộ nhớ phụ.

### Bài nâng cao gợi ý

- [954. Array of Doubled Pairs](#p0954): ghép **toàn bộ** mảng thành các cặp (x, 2x), cần đếm tần suất và xử lý theo giá trị tuyệt đối.
- [2007. Find Original Array From Doubled Array](#p2007): dựng lại mảng gốc từ mảng đã nhân đôi và trộn.
- [1. Two Sum](#p0001): bài gốc của mẫu "phần bù" bằng bảng băm.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](#p0349) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](#p0350) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](#p0532) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [268. Missing Number](#p0268) (Array, Binary Search, Hash Table, Sorting)
- [475. Heaters](02-hai-con-tro.md#p0475) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p1347"></a>1347. Minimum Number of Steps to Make Two Strings Anagram

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/) · [Lời giải 4 ngôn ngữ](../../medium/1347-minimum-number-of-steps-to-make-two-strings-anagram/)

### Bài toán hỏi gì

Hai chuỗi chữ thường cùng độ dài. Mỗi bước được thay một ký tự của `t` bằng bất kỳ chữ cái nào. Tìm số bước ít nhất để `t` trở thành một hoán vị (anagram) của `s`.

### Cách nghĩ

- Anagram chỉ quan tâm **số lần xuất hiện** của mỗi chữ cái, không quan tâm thứ tự. Vậy hãy bỏ hẳn vị trí, chỉ nhìn bảng đếm.
- Với mỗi chữ `c`, đặt `diff[c] = đếm_s[c] − đếm_t[c]`. Dương nghĩa là `t` **thiếu** chữ đó; âm nghĩa là `t` **thừa**.
- Hai chuỗi cùng độ dài nên tổng phần thiếu bằng tổng phần thừa. Mỗi bước thay đổi một ký tự thừa thành một ký tự thiếu, nên giảm thiếu đúng 1.
- **Cận dưới:** một bước chỉ bù được tối đa một chữ thiếu, nên cần ít nhất `tổng phần dương` bước. **Đạt được:** mỗi bước thay một chữ thừa bằng một chữ thiếu. Hai điều này cho đáp án chính xác.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử.
- Kiểm tra anagram ([242. Valid Anagram](#p0242)).

### Ý tưởng và sơ đồ

Với `s = "leetcode"`, `t = "practice"`:

```mermaid
flowchart LR
    S["Đếm s: l1 e3 t1 c1 o1 d1"] --> D["diff = đếm s − đếm t"]
    T["Đếm t: p1 r1 a1 c2 t1 i1 e1"] --> D
    D --> P["Dương (t thiếu):<br/>l1, e2, o1, d1 → tổng 5"]
    D --> N["Âm (t thừa):<br/>p, r, a, c, i → tổng 5"]
    P --> R(["Đáp án 5"])
```

Phần thiếu và phần thừa luôn bằng nhau, nên chỉ cần cộng một phía:

```mermaid
flowchart TD
    A["Mảng count[26] = 0"] --> B["Với mỗi i: count[s[i]]++, count[t[i]]--"]
    B --> C["steps = tổng các count[c] > 0"]
    C --> R(["Trả về steps"])
```

### Các bước giải

1. Tạo 26 bộ đếm bằng 0.
2. Duyệt hai chuỗi cùng lúc: cộng 1 cho chữ của `s`, trừ 1 cho chữ của `t`.
3. Cộng các bộ đếm dương, đó là đáp án.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), chỉ 26 bộ đếm.

### Sau bài này bạn nên biết

- Bài anagram hầu như luôn quy về **bảng tần suất**.
- Một bảng hiệu duy nhất (`+` cho chuỗi này, `−` cho chuỗi kia) gọn hơn hai bảng riêng.
- Kỹ thuật chứng minh tối ưu: tìm **cận dưới** (mỗi bước sửa tối đa một lỗi) rồi chỉ ra **cách đạt** cận đó.

### Bài nâng cao gợi ý

- [242. Valid Anagram](#p0242): bài nền, kiểm tra bảng hiệu có toàn 0 không.
- [2186. Minimum Number of Steps to Make Two Strings Anagram II](04-xu-ly-chuoi.md#p2186): được thêm ký tự vào cả hai chuỗi, đáp án là tổng trị tuyệt đối của hiệu.
- [438. Find All Anagrams in a String](03-cua-so-truot.md#p0438): bảng tần suất kết hợp cửa sổ trượt.
- [49. Group Anagrams](#p0049): gom nhóm các chuỗi là anagram của nhau.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p1365"></a>1365. How Many Numbers Are Smaller Than the Current Number

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting, Counting Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/) · [Lời giải 4 ngôn ngữ](../../easy/1365-how-many-numbers-are-smaller-than-the-current-number/)

### Bài toán hỏi gì

Với mỗi phần tử của mảng, đếm xem có bao nhiêu phần tử trong mảng **nhỏ hơn hẳn** nó. Giá trị các phần tử nằm trong khoảng 0 đến 100.

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử, duyệt cả mảng để đếm: O(n²). Với n nhỏ thì chấp nhận được, nhưng ta muốn tận dụng thông tin có sẵn.
- **Cách thứ hai, sắp xếp:** sắp xếp một bản sao; vị trí **xuất hiện đầu tiên** của `x` trong mảng đã sắp xếp chính là số phần tử nhỏ hơn `x`. Mất O(n log n).
- **Quan sát then chốt:** giá trị chỉ nằm trong 0..100. Khi miền giá trị nhỏ, hãy nghĩ tới **mảng đếm**. Câu trả lời cho `x` là "tổng số lần xuất hiện của các giá trị `0, 1, ..., x - 1`", tức một **tổng tiền tố** trên mảng đếm.
- **Mẹo lệch chỉ số:** ghi số lần xuất hiện của `x` vào ô `x + 1`. Sau khi cộng dồn, ô `x` chứa đúng tổng các giá trị **nhỏ hơn hẳn** `x`, không cần trừ đi.

### Kiến thức cần có trước

- Mảng đếm và counting sort.
- Tổng tiền tố (prefix sum).

### Ý tưởng và sơ đồ

Với `nums = [8, 1, 2, 2, 3]`:

```mermaid
flowchart LR
    A["Đếm (ô x+1)<br/>ô 2: 1, ô 3: 2,<br/>ô 4: 1, ô 9: 1"] --> B["Cộng dồn<br/>count[1] = 0, count[2] = 1,<br/>count[3] = 3, count[8] = 4"]
    B --> C["Tra từng phần tử<br/>8 → 4, 1 → 0, 2 → 1,<br/>2 → 1, 3 → 3"]
    C --> R(["[4, 0, 1, 1, 3]"])
```

Ba cách tiếp cận và chi phí:

```mermaid
flowchart TD
    Q{"Miền giá trị nhỏ?"} -- "Có (0..100)" --> C1["Mảng đếm + tiền tố<br/>O(n + V)"]
    Q -- "Không" --> Q2{"Cần nhanh hơn O(n²)?"}
    Q2 -- "Có" --> C2["Sắp xếp bản sao,<br/>lấy vị trí đầu tiên<br/>O(n log n)"]
    Q2 -- "Không" --> C3["Hai vòng lặp<br/>O(n²)"]
```

### Các bước giải

1. Tạo mảng `count` kích thước 102, toàn 0.
2. Với mỗi `x`, tăng `count[x + 1]`.
3. Cộng dồn: `count[v] += count[v - 1]` với `v` từ 1 đến 101.
4. Kết quả cho `x` là `count[x]`.

### Độ phức tạp

- **Thời gian:** O(n + V) với V = 101 giá trị có thể có.
- **Bộ nhớ:** O(V) cho mảng đếm (không tính mảng kết quả).

### Sau bài này bạn nên biết

- Miền giá trị nhỏ là dấu hiệu để dùng **mảng đếm** thay cho sắp xếp hoặc so sánh từng cặp.
- "Có bao nhiêu phần tử nhỏ hơn `x`" = **tổng tiền tố** của mảng đếm tại `x - 1`. Lệch chỉ số một ô giúp code gọn và tránh lỗi off-by-one.
- Các phần tử bằng nhau tự động nhận cùng đáp án, vì phép so sánh là "nhỏ hơn hẳn".

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): chỉ đếm phần tử nhỏ hơn **nằm bên phải**; cần cây Fenwick hoặc sắp xếp trộn.
- [1122. Relative Sort Array](17-sap-xep-heap-chia-de-tri.md#p1122): một ứng dụng khác của mảng đếm với miền giá trị nhỏ.
- [274. H-Index](#p0274): đếm theo "thùng" giá trị rồi cộng dồn từ trên xuống.

### Bài liên quan (cùng tag)

- [1122. Relative Sort Array](17-sap-xep-heap-chia-de-tri.md#p1122) (Array, Counting Sort, Hash Table, Sorting)
- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Hash Table, Sorting)

---

## <a id="p1366"></a>1366. Rank Teams by Votes

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/rank-teams-by-votes/) · [Lời giải 4 ngôn ngữ](../../medium/1366-rank-teams-by-votes/)

### Bài toán hỏi gì

Mỗi người bỏ phiếu xếp hạng toàn bộ các đội (mỗi đội là một chữ cái in hoa). Xếp các đội theo số phiếu hạng nhất nhận được; nếu hòa thì so số phiếu hạng nhì, rồi hạng ba, và cứ thế; nếu hòa ở mọi hạng thì đội có chữ cái nhỏ hơn đứng trước. Trả về chuỗi thứ tự các đội.

### Cách nghĩ

- **Nhận dạng:** đây là bài **sắp xếp theo khóa nhiều tầng**. Luật xếp hạng chính là phép so sánh **từ điển** (lexicographic) trên dãy số phiếu theo từng vị trí, rồi tới chữ cái.
- **Biểu diễn đúng dữ liệu:** với mỗi đội, lập vector `cnt[0..m-1]`, trong đó `cnt[p]` là số người đặt đội ở vị trí `p`. Sau đó:
  - đội A đứng trước đội B nếu ở vị trí `p` đầu tiên mà hai vector khác nhau, `cntA[p] > cntB[p]`;
  - nếu hai vector giống hệt nhau, so chữ cái.
- **Không cần mô phỏng từng vòng loại:** đọc đề dễ tưởng phải "xét hạng nhất, tách nhóm hòa, rồi xét hạng nhì trong nhóm"... Thực ra đó chính là định nghĩa của so sánh từ điển, và hàm sắp xếp có sẵn làm hết việc đó.
- **Cài đặt khóa:** trong Python, khóa là `(vector số phiếu đổi dấu, chữ cái)`: đổi dấu để "nhiều phiếu hơn" thành "nhỏ hơn". Trong JS/TS/C#, viết hàm so sánh duyệt từng vị trí.
- Số đội tối đa 26 nên chi phí sắp xếp không đáng kể; phần chính là đếm phiếu O(n · m).

### Kiến thức cần có trước

- Đếm tần suất bằng mảng hoặc bảng băm.
- Sắp xếp với khóa tùy biến / hàm so sánh tùy biến, như [179. Largest Number](11-tham-lam.md#p0179).
- So sánh từ điển giữa hai dãy.

### Ý tưởng và sơ đồ

Với các phiếu `["ABC", "ACB", "ABC", "ACB", "ACB"]`, bảng số phiếu theo vị trí:

```mermaid
flowchart LR
    V["5 phiếu"] --> A["A: [5, 0, 0]"]
    V --> B["B: [0, 2, 3]"]
    V --> C["C: [0, 3, 2]"]
    A --> S["So từ điển (giảm dần)<br/>A > C > B"]
    B --> S
    C --> S
    S --> R(["'ACB'"])
```

Hàm so sánh hai đội X và Y:

```mermaid
flowchart TD
    P["p = 0"] --> Q{"p < m?"}
    Q -- "Không" --> L["So chữ cái:<br/>nhỏ hơn đứng trước"]
    Q -- "Có" --> E{"cntX[p] = cntY[p]?"}
    E -- "Có" --> N["p = p + 1"] --> Q
    E -- "Không" --> W["Đội có cnt[p] lớn hơn<br/>đứng trước"]
```

### Các bước giải

1. Gọi `m` là số đội (độ dài một phiếu). Tạo bảng `cnt[đội][vị trí]` toàn 0.
2. Với mỗi phiếu và mỗi vị trí `p`, tăng `cnt[phiếu[p]][p]`.
3. Sắp xếp các đội (lấy từ phiếu đầu tiên) bằng phép so sánh ở trên.
4. Ghép các chữ cái theo thứ tự đã sắp.

### Độ phức tạp

- **Thời gian:** O(n · m + m² log m) với `n` phiếu và `m` đội: đếm phiếu, rồi sắp xếp `m` đội, mỗi phép so sánh tốn tối đa `m` bước.
- **Bộ nhớ:** O(m²) cho bảng đếm (tối đa 26 × 26).

### Sau bài này bạn nên biết

- Luật "so tiêu chí 1, hòa thì so tiêu chí 2, ..." chính là **so sánh từ điển**; hãy biểu diễn mỗi đối tượng thành một **bộ khóa** rồi để hàm sắp xếp lo phần còn lại.
- Muốn sắp **giảm dần** theo một phần của khóa mà tăng dần theo phần khác, đổi dấu phần cần giảm (Python) hoặc đảo thứ tự trừ trong hàm so sánh.
- Hàm so sánh phải nhất quán (bắc cầu, phản xứng), nếu không kết quả sắp xếp không xác định.

### Bài nâng cao gợi ý

- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): sắp xếp theo tần suất, một dạng khóa đơn giản hơn.
- [1636. Sort Array by Increasing Frequency](#p1636): khóa hai tầng, tần suất tăng dần rồi giá trị giảm dần.
- [179. Largest Number](11-tham-lam.md#p0179): hàm so sánh tùy biến không hiển nhiên (so `a + b` với `b + a`).

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, Sorting, String)
- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting, String)
- [169. Majority Element](#p0169) (Array, Counting, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table, Sorting)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, Sorting, String)

---

## <a id="p1370"></a>1370. Increasing Decreasing String

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/increasing-decreasing-string/) · [Lời giải 4 ngôn ngữ](../../easy/1370-increasing-decreasing-string/)

### Bài toán hỏi gì

Xây lại một chuỗi bằng cách lặp lại hai pha: lấy các chữ cái còn lại theo thứ tự **tăng dần** (mỗi chữ cái khác nhau lấy một bản), rồi lấy theo thứ tự **giảm dần**, cho tới khi dùng hết mọi ký tự.

### Cách nghĩ

- **Mô phỏng trực tiếp trên chuỗi:** mỗi lần chọn "chữ cái nhỏ nhất lớn hơn chữ vừa lấy" bằng cách quét và xóa khỏi chuỗi: O(n²), lại phức tạp khi xử lý xóa.
- **Quan sát:** quy trình chỉ hỏi *"chữ cái nào còn bản để lấy?"*. Thứ tự ký tự ban đầu không quan trọng. Vậy **mảng đếm 26 ô** là đủ để mô tả trạng thái.
- **Một pha tăng = một lượt quét `a → z`:** lấy một bản của mỗi chữ có số đếm dương. Đây đúng là "lấy nhỏ nhất, rồi nhỏ nhất lớn hơn nó, ..." của đề. Pha giảm là lượt quét `z → a`.
- Lặp xen kẽ hai lượt quét cho tới khi kết quả đủ độ dài. Không cần cấu trúc dữ liệu phức tạp, chỉ cần đếm.

### Kiến thức cần có trước

- Đếm tần suất chữ cái bằng mảng 26 phần tử.
- Chuyển giữa ký tự và chỉ số (`ch - 'a'`).

### Ý tưởng và sơ đồ

Với `s = "aaaabbbbcccc"`, mảng đếm `a: 4, b: 4, c: 4`:

```mermaid
flowchart LR
    S["a:4 b:4 c:4"] --> U1["Lên: 'abc'<br/>a:3 b:3 c:3"]
    U1 --> D1["Xuống: 'cba'<br/>a:2 b:2 c:2"]
    D1 --> U2["Lên: 'abc'<br/>a:1 b:1 c:1"]
    U2 --> D2["Xuống: 'cba'<br/>hết"]
    D2 --> R(["'abccbaabccba'"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    C{"Kết quả đủ dài?"} -- "Có" --> R(["Trả về"])
    C -- "Không" --> U["Quét a → z:<br/>chữ nào còn thì lấy 1 bản"]
    U --> D["Quét z → a:<br/>chữ nào còn thì lấy 1 bản"]
    D --> C
```

### Các bước giải

1. Đếm số lần xuất hiện của 26 chữ cái.
2. Khi kết quả còn ngắn hơn `s`:
   - quét `a` tới `z`, với chữ có số đếm dương: nối vào kết quả và giảm số đếm;
   - quét `z` tới `a` theo cùng cách.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n + 26 · k), với `k` là số vòng (bằng số lần xuất hiện lớn nhất của một chữ), tối đa O(26 · n).
- **Bộ nhớ:** O(26) cho mảng đếm, không tính chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi một quy trình chỉ phụ thuộc vào **số lượng** từng loại phần tử, hãy bỏ chuỗi gốc và làm việc trên **mảng đếm**.
- "Lấy phần tử nhỏ nhất, rồi nhỏ nhất lớn hơn nó..." trên bảng chữ cái nhỏ chính là một lượt quét theo thứ tự.
- Dùng `StringBuilder` (C#) hoặc mảng rồi `join` (JS/Python) để nối chuỗi trong vòng lặp, tránh tạo chuỗi mới mỗi lần.

### Bài nâng cao gợi ý

- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): xây chuỗi từ bảng tần suất, theo thứ tự tần suất.
- [767. Reorganize String](11-tham-lam.md#p0767): sắp xếp lại sao cho không có hai ký tự giống nhau đứng cạnh; cần tham lam theo tần suất.
- [791. Custom Sort String](#p0791): xuất ký tự theo một thứ tự cho trước dựa trên mảng đếm.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p1375"></a>1375. Number of Times Binary String Is Prefix-Aligned

**Độ khó:** Trung bình · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/) · [Lời giải 4 ngôn ngữ](../../medium/1375-number-of-times-binary-string-is-prefix-aligned/)

### Bài toán hỏi gì

Có một dãy bit dài `n` ban đầu toàn 0. Lần lượt bật từng bit theo thứ tự cho bởi một hoán vị của `1..n`. Đếm xem có bao nhiêu thời điểm mà các bit 1 nằm gọn thành một **tiền tố** liên tục từ vị trí 1.

### Cách nghĩ

- **Ngây thơ:** sau mỗi bước, quét lại dãy để kiểm tra các bit 1 có liền nhau từ đầu không. Mỗi lần quét O(n), tổng O(n²), quá chậm với n = 5·10⁴.
- **Đặt câu hỏi đúng:** sau bước thứ `i` (đếm từ 0) ta đã bật đúng `i + 1` vị trí **khác nhau**. Khi nào `i + 1` vị trí khác nhau phủ kín `1..i+1`? Khi **không có vị trí nào vượt quá `i + 1`**.
- "Không có phần tử nào vượt quá ngưỡng" tương đương "phần tử **lớn nhất** không vượt quá ngưỡng". Và vì có đúng `i + 1` giá trị khác nhau, max không thể nhỏ hơn `i + 1`. Vậy điều kiện gọn lại thành: `max(flips[0..i]) == i + 1`.
- Một biến **max chạy** là đủ, không cần lưu dãy bit. Đây là kiểu bài "đổi một điều kiện về tập hợp thành một con số tóm tắt": đếm + max thay cho cả mảng.

### Kiến thức cần có trước

- Hoán vị: các giá trị khác nhau, nằm trong `1..n`.
- Duy trì giá trị lớn nhất của tiền tố trong một lượt duyệt.

### Ý tưởng và sơ đồ

Với `flips = [3, 2, 4, 1, 5]`:

```mermaid
flowchart LR
    S0["i=0, bật 3<br/>max=3, cần 1<br/>không"] --> S1["i=1, bật 2<br/>max=3, cần 2<br/>không"]
    S1 --> S2["i=2, bật 4<br/>max=4, cần 3<br/>không"]
    S2 --> S3["i=3, bật 1<br/>max=4, cần 4<br/>có, đếm=1"]
    S3 --> S4["i=4, bật 5<br/>max=5, cần 5<br/>có, đếm=2"]
    S4 --> R(["Kết quả 2"])
```

Vì sao chỉ cần max? Hãy hình dung `i + 1` cái lỗ được lấp, mỗi lỗ một vị trí khác nhau:

```mermaid
flowchart TD
    A["Đã bật i+1 vị trí khác nhau"] --> Q{"max ≤ i+1 ?"}
    Q -- "Có" --> P["Mọi vị trí nằm trong 1..i+1<br/>đủ i+1 chỗ, i+1 phần tử<br/>nên phủ kín tiền tố"]
    Q -- "Không" --> N["Có một vị trí ở ngoài tiền tố<br/>nên tiền tố còn lỗ trống"]
```

### Các bước giải

1. Khởi tạo `highest = 0`, `count = 0`.
2. Với mỗi bước `i`, cập nhật `highest = max(highest, flips[i])`.
3. Nếu `highest == i + 1` thì tăng `count`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- Mẫu **"k phần tử khác nhau trong `1..k` ⇔ max = k"**: rất hay gặp với hoán vị. Tương tự, có thể dùng tổng: `k` giá trị khác nhau có tổng `k(k+1)/2` thì đúng là `1..k`, nhưng max gọn và không lo tràn số.
- Khi đề hỏi về "trạng thái của cả dãy" sau mỗi bước, hãy tìm một **đại lượng tóm tắt** cập nhật được O(1).
- Đừng nhầm chỉ số: bước `i` (từ 0) đã bật `i + 1` bit.

### Bài nâng cao gợi ý

- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769): cùng đúng điều kiện "max tiền tố bằng chỉ số", đếm số khúc cắt được.
- [768. Max Chunks To Make Sorted II](07-ngan-xep.md#p0768): có phần tử trùng, phải so max bên trái với min bên phải hoặc dùng ngăn xếp đơn điệu.
- [763. Partition Labels](11-tham-lam.md#p0763): cắt chuỗi khi vị trí xa nhất đã gặp bằng chỉ số hiện tại, cùng tư duy "biên phải chạy".

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1389"></a>1389. Create Target Array in the Given Order

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/create-target-array-in-the-given-order/) · [Lời giải 4 ngôn ngữ](../../easy/1389-create-target-array-in-the-given-order/)

### Bài toán hỏi gì

Bắt đầu từ một danh sách rỗng, lần lượt xét từng cặp `(giá trị, vị trí)` lấy từ hai mảng cùng độ dài: chèn giá trị vào đúng vị trí đó, đẩy các phần tử đang đứng từ vị trí ấy trở đi lùi sang phải một ô. Trả về danh sách sau cùng.

### Cách nghĩ

- Đây là bài **mô phỏng thuần túy**: đề đã mô tả chính xác thao tác, việc của ta là thực hiện đúng thứ tự.
- Câu hỏi đáng đặt ra là: *cấu trúc dữ liệu nào làm "chèn vào giữa" dễ nhất?* Mảng động trong mọi ngôn ngữ đều có sẵn thao tác chèn có dịch chuyển: `list.insert` (Python), `splice` (JS/TS), `List<T>.Insert` (C#).
- Mỗi lần chèn tốn O(n) vì phải dịch phần đuôi, nên tổng là O(n²). Với tối đa 100 phần tử, chi phí này không đáng kể; tối ưu thêm chỉ làm code phức tạp vô ích.
- Đề đảm bảo vị trí chèn luôn hợp lệ (không vượt quá độ dài hiện tại), nên không cần kiểm tra biên.

### Kiến thức cần có trước

- Mảng động và thao tác chèn có dịch chuyển phần tử.
- Duyệt song song hai mảng theo cùng chỉ số.

### Ý tưởng và sơ đồ

Với `nums = [0, 1, 2, 3, 4]`, `index = [0, 1, 2, 2, 1]`:

```mermaid
flowchart LR
    S["[]"] --> A["chèn 0 ở 0<br/>[0]"]
    A --> B["chèn 1 ở 1<br/>[0, 1]"]
    B --> C["chèn 2 ở 2<br/>[0, 1, 2]"]
    C --> D["chèn 3 ở 2<br/>[0, 1, 3, 2]"]
    D --> E["chèn 4 ở 1<br/>[0, 4, 1, 3, 2]"]
```

Ở bước chèn `3` vào vị trí 2, phần tử `2` đang đứng đó bị đẩy sang phải. Đó chính là điểm khác với phép **gán** `target[i] = x`, vốn ghi đè chứ không dịch.

```mermaid
flowchart TD
    X["Lấy cặp (nums[k], index[k])"] --> I["Dịch các phần tử từ index[k] sang phải 1 ô"]
    I --> W["Đặt nums[k] vào index[k]"]
    W --> Q{"Còn cặp nào?"}
    Q -- "Còn" --> X
    Q -- "Hết" --> R(["Trả về danh sách"])
```

### Các bước giải

1. Tạo danh sách rỗng `target`.
2. Với mỗi `k`, chèn `nums[k]` vào vị trí `index[k]`.
3. Trả về `target`.

### Độ phức tạp

- **Thời gian:** O(n²) trong trường hợp xấu nhất, vì mỗi lần chèn có thể dịch tới n phần tử.
- **Bộ nhớ:** O(n) cho kết quả.

### Sau bài này bạn nên biết

- Phân biệt **chèn** (dịch phần đuôi) và **gán** (ghi đè). Nhầm hai thao tác này là lỗi phổ biến nhất của bài.
- Chèn vào giữa mảng động tốn O(n). Nếu n lớn (hàng trăm nghìn), cần cấu trúc khác như cây Fenwick để tìm "ô trống thứ k" khi xử lý ngược từ cuối, hoặc danh sách liên kết khối.
- Với ràng buộc nhỏ, lời giải trực tiếp và dễ đọc là lựa chọn tốt nhất.

### Bài nâng cao gợi ý

- [406. Queue Reconstruction by Height](11-tham-lam.md#p0406): cũng dựng mảng bằng cách chèn vào vị trí cho trước, nhưng phải tự chọn thứ tự chèn cho đúng.
- [1409. Queries on a Permutation With Key](18-mang-cong-don-va-cay-fenwick.md#p1409): mô phỏng di chuyển phần tử lên đầu danh sách, có thể tăng tốc bằng cây Fenwick.
- [27. Remove Element](02-hai-con-tro.md#p0027): thao tác tại chỗ trên mảng, luyện cách nghĩ về dịch chuyển phần tử.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Simulation)
- [495. Teemo Attacking](12-ma-tran-khoang-mo-phong.md#p0495) (Array, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Simulation)

---

## <a id="p1394"></a>1394. Find Lucky Integer in an Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-lucky-integer-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/1394-find-lucky-integer-in-an-array/)

### Bài toán hỏi gì

Một giá trị được gọi là "may mắn" khi số lần nó xuất hiện trong mảng đúng bằng chính nó. Trả về giá trị may mắn lớn nhất, hoặc -1 nếu không có.

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử, đếm lại xem nó xuất hiện bao nhiêu lần trong cả mảng: O(n²). Với mảng nhỏ vẫn chạy được, nhưng ta đếm đi đếm lại cùng một giá trị.
- **Câu hỏi đúng:** điều kiện "may mắn" chỉ phụ thuộc vào **tần suất** của từng giá trị. Vậy hãy đếm tần suất **một lần** cho mọi giá trị, rồi mới xét điều kiện.
- Đếm tần suất là việc của **bảng băm** (hoặc mảng đếm, vì giá trị chỉ tới 500).
- Sau khi có bảng đếm, chỉ cần duyệt các cặp `(giá trị, số lần)` và giữ giá trị lớn nhất thỏa `giá trị == số lần`.

### Kiến thức cần có trước

- Bảng băm hoặc mảng đếm để thống kê tần suất.
- Duyệt các cặp khóa - giá trị của bảng băm.

### Ý tưởng và sơ đồ

Với `arr = [1, 2, 2, 3, 3, 3]`:

```mermaid
flowchart LR
    A["arr = [1, 2, 2, 3, 3, 3]"] --> C["Đếm:<br/>1 → 1 lần<br/>2 → 2 lần<br/>3 → 3 lần"]
    C --> K["Cả 1, 2, 3 đều may mắn"]
    K --> R(["Lớn nhất: 3"])
```

Với `arr = [2, 2, 2, 3, 3]`: 2 xuất hiện 3 lần, 3 xuất hiện 2 lần, không giá trị nào khớp nên trả về -1.

```mermaid
flowchart TD
    S["best = -1"] --> L["Lấy cặp (v, c) trong bảng đếm"]
    L --> Q{"v == c và v > best?"}
    Q -- "Có" --> U["best = v"] --> N{"Còn cặp?"}
    Q -- "Không" --> N
    N -- "Còn" --> L
    N -- "Hết" --> R(["Trả về best"])
```

### Các bước giải

1. Đếm số lần xuất hiện của từng giá trị.
2. Đặt `best = -1`.
3. Với mỗi cặp `(v, c)` mà `v == c`, cập nhật `best = max(best, v)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n) để đếm và duyệt bảng.
- **Bộ nhớ:** O(k) với k là số giá trị khác nhau.

### Sau bài này bạn nên biết

- Khi điều kiện bài toán chỉ phụ thuộc vào **số lần xuất hiện**, hãy đếm trước rồi xử lý trên bảng đếm.
- Giá trị nhỏ và bị chặn thì mảng đếm thay được bảng băm, nhanh và đơn giản hơn.
- Giá trị khởi tạo `-1` đồng thời là đáp án "không tìm thấy", tránh phải xử lý riêng.

### Bài nâng cao gợi ý

- [169. Majority Element](#p0169): cũng dựa vào tần suất, có thêm cách Boyer-Moore O(1) bộ nhớ.
- [347. Top K Frequent Elements](#p0347): đếm tần suất rồi chọn k giá trị xuất hiện nhiều nhất.
- [1207. Unique Number of Occurrences](#p1207): kiểm tra các tần suất có đôi một khác nhau.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p1399"></a>1399. Count Largest Group

**Độ khó:** Dễ · **Tag:** Hash Table, Math, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-largest-group/) · [Lời giải 4 ngôn ngữ](../../easy/1399-count-largest-group/)

### Bài toán hỏi gì

Chia các số nguyên từ 1 đến `n` thành nhóm theo **tổng các chữ số** của chúng. Hỏi có bao nhiêu nhóm cùng đạt kích thước lớn nhất.

### Cách nghĩ

- Đây là bài **gom nhóm rồi đếm**: khóa của nhóm là tổng chữ số, việc cần làm là đếm kích thước từng nhóm.
- **Câu hỏi đáng đặt:** khóa có thể nhận bao nhiêu giá trị? Với `n ≤ 10⁴`, số lớn nhất có tổng chữ số là 9999, tổng bằng 36. Vậy chỉ có tối đa 37 khóa (0 đến 36), một **mảng đếm 37 ô** thay được bảng băm.
- Sau khi đếm xong, đáp án tách thành hai bước đơn giản: tìm kích thước lớn nhất, rồi đếm số ô đạt đúng kích thước đó. Các ô rỗng có giá trị 0 không bao giờ bằng giá trị lớn nhất (vì luôn có ít nhất một nhóm khác rỗng), nên không cần lọc riêng.
- Tính tổng chữ số bằng vòng lặp `% 10` và `/ 10` là cách quen thuộc, không cần chuyển sang chuỗi.

### Kiến thức cần có trước

- Tách chữ số của một số bằng chia lấy dư cho 10.
- Mảng đếm khi miền khóa nhỏ và bị chặn.

### Ý tưởng và sơ đồ

Với `n = 13`:

```mermaid
flowchart LR
    N["1..13"] --> G1["tổng 1: 1, 10"]
    N --> G2["tổng 2: 2, 11"]
    N --> G3["tổng 3: 3, 12"]
    N --> G4["tổng 4: 4, 13"]
    N --> G5["tổng 5..9: mỗi nhóm 1 số"]
    G1 --> R(["Kích thước lớn nhất 2,<br/>có 4 nhóm đạt"])
    G2 --> R
    G3 --> R
    G4 --> R
```

Quy trình tổng quát:

```mermaid
flowchart TD
    A["size = mảng 37 số 0"] --> B["Với x từ 1 đến n:<br/>size[tổng chữ số của x] += 1"]
    B --> C["largest = max(size)"]
    C --> D(["Đếm số ô có size == largest"])
```

### Các bước giải

1. Tạo mảng `size` gồm 37 phần tử 0.
2. Với mỗi `x` từ 1 đến `n`, tính tổng chữ số `s` và tăng `size[s]`.
3. Lấy `largest = max(size)`.
4. Trả về số ô có giá trị bằng `largest`.

### Độ phức tạp

- **Thời gian:** O(n · d) với d là số chữ số (tối đa 5), coi như O(n).
- **Bộ nhớ:** O(1), mảng cố định 37 ô.

### Sau bài này bạn nên biết

- Trước khi dùng bảng băm, hãy ước lượng **miền giá trị của khóa**; nếu nhỏ, mảng đếm nhanh và gọn hơn.
- Mẫu "tìm giá trị lớn nhất rồi đếm số lần đạt" có thể làm trong một lượt duyệt (cập nhật cả max và số lần), nhưng hai lượt trên mảng 37 ô thì rõ ràng hơn.
- Tổng chữ số tăng rất chậm so với số, nên các bài gom nhóm theo tổng chữ số thường có ít nhóm.

### Bài nâng cao gợi ý

- [1394. Find Lucky Integer in an Array](#p1394): một bài đếm tần suất khác.
- [258. Add Digits](05-toan-va-bit.md#p0258): lặp lại phép lấy tổng chữ số cho tới khi còn một chữ số, có công thức O(1).
- [202. Happy Number](05-toan-va-bit.md#p0202): lặp phép biến đổi trên các chữ số của một số, phát hiện vòng lặp.

### Bài liên quan (cùng tag)

- [869. Reordered Power of 2](05-toan-va-bit.md#p0869) (Counting, Hash Table, Math)
- [914. X of a Kind in a Deck of Cards](#p0914) (Counting, Hash Table, Math)
- [1512. Number of Good Pairs](#p1512) (Counting, Hash Table, Math)
- [1742. Maximum Number of Balls in a Box](#p1742) (Counting, Hash Table, Math)
- [1814. Count Nice Pairs in an Array](#p1814) (Counting, Hash Table, Math)
- [1830. Minimum Number of Operations to Make String Sorted](05-toan-va-bit.md#p1830) (Counting, Hash Table, Math)

---

## <a id="p1418"></a>1418. Display Table of Food Orders in a Restaurant

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Sorting, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/) · [Lời giải 4 ngôn ngữ](../../medium/1418-display-table-of-food-orders-in-a-restaurant/)

### Bài toán hỏi gì

Cho danh sách các lượt gọi món, mỗi lượt gồm tên khách, số bàn và tên món. Hãy dựng bảng tổng hợp: dòng tiêu đề là `"Table"` rồi tên mọi món theo thứ tự chữ cái, sau đó mỗi bàn một dòng (theo số bàn tăng dần) ghi số lượng từng món bàn đó đã gọi, tất cả dưới dạng chuỗi.

### Cách nghĩ

- Bài không có thuật toán khó; cái khó là **đọc đúng yêu cầu định dạng**. Đây là thao tác "group by rồi pivot" quen thuộc trong bảng tính hay SQL: nhóm theo bàn, mỗi món thành một cột, ô là số đếm.
- **Một lượt duyệt là đủ:** dùng bảng băm lồng nhau `bàn → (món → số lượng)` và một tập hợp chứa mọi tên món. Tên khách hoàn toàn không dùng tới.
- **Hai kiểu sắp xếp khác nhau là cái bẫy:**
  - Tên món sắp theo **chuỗi** (so mã ký tự, nên chữ hoa đứng trước chữ thường).
  - Số bàn phải sắp theo **số**: nếu sắp như chuỗi thì `"10"` đứng trước `"3"`. Vì vậy chuyển số bàn sang số nguyên ngay khi làm khóa.
- Ô trống (bàn không gọi món đó) phải ghi `"0"`, nên khi in mỗi dòng ta duyệt theo danh sách món của tiêu đề chứ không theo các món bàn đó có.

### Kiến thức cần có trước

- Bảng băm và đếm tần suất, xem [1. Two Sum](#p0001) và [49. Group Anagrams](#p0049).
- Sắp xếp chuỗi và sắp xếp số; trong C# nhớ dùng `StringComparer.Ordinal` để so theo mã ký tự, vì phép so mặc định phụ thuộc ngôn ngữ.

### Ý tưởng và sơ đồ

Luồng dữ liệu từ danh sách lượt gọi món tới bảng:

```mermaid
flowchart LR
    O["orders<br/>(khách, bàn, món)"] --> G["Đếm counts[bàn][món]<br/>gom tập tên món"]
    G --> F["Sắp tên món<br/>theo mã ký tự"]
    G --> T["Sắp số bàn<br/>theo giá trị số"]
    F --> H["Dòng tiêu đề:<br/>Table + các món"]
    T --> R["Mỗi bàn một dòng:<br/>số bàn + đếm từng món, thiếu ghi 0"]
    H --> OUT(["Bảng kết quả"])
    R --> OUT
```

Ví dụ nhỏ: bàn 3 gọi `Ceviche` hai lần và `Fried Chicken` một lần, bàn 10 gọi `Beef Burrito`, bàn 5 gọi `Water` và `Ceviche`. Sau khi đếm:

```mermaid
flowchart TD
    C["counts"] --> T3["bàn 3: Ceviche 2, Fried Chicken 1"]
    C --> T5["bàn 5: Ceviche 1, Water 1"]
    C --> T10["bàn 10: Beef Burrito 1"]
    T3 --> L["Thứ tự dòng: 3, 5, 10<br/>(không phải 10, 3, 5)"]
    T5 --> L
    T10 --> L
```

### Các bước giải

1. Duyệt mọi lượt gọi món: thêm tên món vào tập `foods`, tăng `counts[int(bàn)][món]`.
2. Sắp `foods` theo thứ tự chuỗi; dòng đầu là `["Table"] + foods`.
3. Duyệt các bàn theo số tăng dần; mỗi dòng là `[str(bàn)]` nối với số lượng của từng món theo thứ tự `foods` (không có thì `"0"`).

### Độ phức tạp

- **Thời gian:** O(N + D log D + T log T + T · D) với `N` lượt gọi món, `D` món, `T` bàn.
- **Bộ nhớ:** O(T · D) cho bảng đếm và kết quả.

### Sau bài này bạn nên biết

- Bài "tạo báo cáo" thường là **group by + pivot**: bảng băm lồng nhau là công cụ tự nhiên.
- Luôn tự hỏi khóa nên sắp như **số** hay như **chuỗi**; đây là lỗi hay gặp nhất của dạng bài này.
- Sắp xếp chuỗi "theo thứ tự từ điển" trên LeetCode là so mã ký tự. Python và JS mặc định làm vậy; C# phải chỉ rõ `StringComparer.Ordinal`.
- Khi xuất bảng, duyệt theo danh sách cột cố định để không sót ô bằng 0.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom nhóm bằng bảng băm với khóa được chuẩn hóa, bước "group by" thuần túy.
- [1366. Rank Teams by Votes](#p1366): đếm phiếu theo từng vị trí rồi sắp với khóa nhiều tầng, khó hơn ở phần sắp xếp.
- [1396. Design Underground System](15-thiet-ke-cau-truc-du-lieu.md#p1396): gom dữ liệu theo cặp khóa trong bảng băm để trả lời truy vấn trung bình.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, String)
- [692. Top K Frequent Words](#p0692) (Array, Hash Table, Sorting, String)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, Sorting, String)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Hash Table, Sorting, String)
- [792. Number of Matching Subsequences](#p0792) (Array, Hash Table, Sorting, String)

---

## <a id="p1431"></a>1431. Kids With the Greatest Number of Candies

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/) · [Lời giải 4 ngôn ngữ](../../easy/1431-kids-with-the-greatest-number-of-candies/)

### Bài toán hỏi gì

Mỗi đứa trẻ đang có một số kẹo. Với từng đứa, hỏi: nếu dồn **toàn bộ** số kẹo thêm cho riêng đứa đó, nó có bằng hoặc vượt đứa nhiều kẹo nhất hiện tại không? Trả về một mảng đúng/sai.

### Cách nghĩ

- **Ngây thơ:** với mỗi đứa `i`, cộng kẹo thêm rồi so với **tất cả** các đứa còn lại. Hai vòng lặp, O(n²).
- **Quan sát:** khi kẹo thêm chỉ đến tay đứa `i`, các đứa khác giữ nguyên. Vậy "vượt mọi đứa khác" chỉ còn là "vượt đứa lớn nhất trong số còn lại". Mà đứa lớn nhất toàn mảng thì luôn ≥ đứa lớn nhất trong số còn lại, và nếu `i` chính là đứa lớn nhất thì nó hiển nhiên đạt. Nên ta chỉ cần so với **một con số duy nhất**: `max(candies)`.
- Đây là mẫu tư duy rất hay gặp: khi điều kiện là "so với mọi phần tử", hãy hỏi xem có **một đại diện** (max, min, tổng) thay được cho cả nhóm không. Tính đại diện một lần, rồi mỗi truy vấn chỉ còn O(1).
- Chú ý dấu bằng: "nhiều nhất" cho phép **hòa**, nên dùng `>=`.

### Kiến thức cần có trước

- Duyệt mảng, tìm giá trị lớn nhất.
- Biểu thức so sánh trả về kiểu boolean.

### Ý tưởng và sơ đồ

Với `candies = [2, 3, 5, 1, 3]`, kẹo thêm `3`, giá trị lớn nhất là `5`:

```mermaid
flowchart LR
    M["Tính best = max = 5"] --> A["2 + 3 = 5 ≥ 5<br/>true"]
    M --> B["3 + 3 = 6 ≥ 5<br/>true"]
    M --> C["5 + 3 = 8 ≥ 5<br/>true"]
    M --> D["1 + 3 = 4 < 5<br/>false"]
    M --> E["3 + 3 = 6 ≥ 5<br/>true"]
```

Hai lượt duyệt: lượt đầu tìm `best`, lượt sau trả lời từng đứa.

```mermaid
flowchart TD
    S["Lượt 1: best = max(candies)"] --> L["Lượt 2: lấy c tiếp theo"]
    L --> Q{"c + extra ≥ best?"}
    Q -- "Có" --> T["Ghi true"]
    Q -- "Không" --> F["Ghi false"]
    T --> L
    F --> L
```

### Các bước giải

1. Tính `best = max(candies)`.
2. Với mỗi `c` trong `candies`, ghi kết quả `c + extraCandies >= best`.
3. Trả về mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt tuyến tính.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Mẫu **"thay cả nhóm bằng một đại diện"**: tính trước max/min/tổng để mỗi phép so sánh còn O(1), thay vì so với từng phần tử.
- Đọc kỹ điều kiện hòa: "nhiều nhất" thường bao gồm cả bằng nhau.
- Tiền xử lý một lần rồi trả lời nhiều truy vấn là ý tưởng nền của mảng cộng dồn, bảng thưa, v.v.

### Bài nâng cao gợi ý

- [1299. Replace Elements with Greatest Element on Right Side](#p1299): cũng là "so với max", nhưng max của phần bên phải thay đổi theo vị trí, cần duyệt ngược.
- [1464. Maximum Product of Two Elements in an Array](#p1464): cần hai giá trị lớn nhất thay vì một, luyện tìm top-2 trong một lượt.
- [414. Third Maximum Number](#p0414): tìm giá trị lớn thứ ba phân biệt, chú ý trùng lặp.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1436"></a>1436. Destination City

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/destination-city/) · [Lời giải 4 ngôn ngữ](../../easy/1436-destination-city/)

### Bài toán hỏi gì

Cho danh sách các tuyến đường một chiều giữa các thành phố; các tuyến nối nhau thành **một đường thẳng duy nhất**, không có vòng. Tìm thành phố ở cuối đường, tức nơi không có tuyến nào đi ra.

### Cách nghĩ

- **Ngây thơ:** với mỗi thành phố đích của một tuyến, quét lại toàn bộ danh sách xem nó có làm điểm xuất phát lần nào không. O(n²) phép so sánh chuỗi.
- **Nhìn bằng đồ thị:** mỗi tuyến là một cạnh có hướng. Trong một đường thẳng, mọi đỉnh trừ đỉnh cuối đều có đúng một cạnh đi ra. Vậy đích đến là đỉnh có **bậc ra bằng 0**.
- Câu hỏi "thành phố này có từng là điểm xuất phát không?" là câu hỏi **thuộc tập hợp**, nên dùng **tập băm**: cho tất cả điểm xuất phát vào một tập, rồi tìm điểm đến nào không có trong tập.
- Đề đảm bảo đáp án duy nhất, nên gặp điểm đến đầu tiên không thuộc tập là trả về ngay.

### Kiến thức cần có trước

- Tập băm (`set`, `Set`, `HashSet`) với thao tác thêm và kiểm tra O(1) trung bình.
- Khái niệm bậc vào, bậc ra của đỉnh trong đồ thị có hướng.

### Ý tưởng và sơ đồ

Ví dụ ba tuyến: `B → C`, `D → B`, `C → A`. Xếp lại thành đường:

```mermaid
flowchart LR
    D["D<br/>bậc ra 1"] --> B["B<br/>bậc ra 1"]
    B --> C["C<br/>bậc ra 1"]
    C --> A(["A<br/>bậc ra 0: đích"])
```

Thuật toán không cần dựng lại đường, chỉ cần tập điểm xuất phát:

```mermaid
flowchart TD
    S["starts = {B, D, C}"] --> X["Duyệt các điểm đến: C, B, A"]
    X --> Q{"Điểm đến có trong starts?"}
    Q -- "Có (C, B)" --> X
    Q -- "Không (A)" --> R(["Trả về A"])
```

### Các bước giải

1. Đưa mọi `path[0]` (điểm xuất phát) vào một tập băm.
2. Duyệt lại danh sách; trả về `path[1]` đầu tiên không có trong tập.

### Độ phức tạp

- **Thời gian:** O(n · L), với L là độ dài tên thành phố (chi phí băm chuỗi).
- **Bộ nhớ:** O(n · L) cho tập điểm xuất phát.

### Sau bài này bạn nên biết

- Mô hình hóa dữ liệu "từ A đến B" thành **đồ thị có hướng** và đọc đáp án từ **bậc** của đỉnh.
- Tập băm biến câu hỏi "đã xuất hiện ở vai trò X chưa" thành O(1).
- Mẫu tương tự: đỉnh có bậc vào 0 là điểm bắt đầu, dùng trong sắp xếp tô-pô.

### Bài nâng cao gợi ý

- [997. Find the Town Judge](#p0997): tìm đỉnh có bậc vào n − 1 và bậc ra 0, đếm bậc thay vì dùng tập.
- [1557. Minimum Number of Vertices to Reach All Nodes](#p1557): chọn mọi đỉnh có bậc vào 0, cùng tư duy "đọc đáp án từ bậc".
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332): dựng lại cả hành trình từ các vé, cần đường đi Euler.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p1437"></a>1437. Check If All 1's Are at Least Length K Places Away

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-all-1s-are-at-least-length-k-places-away/) · [Lời giải 4 ngôn ngữ](../../easy/1437-check-if-all-1s-are-at-least-length-k-places-away/)

### Bài toán hỏi gì

Cho một mảng chỉ gồm 0 và 1 cùng số `k`. Kiểm tra xem giữa **mọi** cặp số 1 có ít nhất `k` số 0 ngăn cách hay không.

### Cách nghĩ

- **Ngây thơ:** lấy mọi cặp vị trí chứa 1 và kiểm tra khoảng cách. O(m²) với m là số lượng số 1.
- **Quan sát:** nếu mọi cặp số 1 **liền kề** (không có số 1 nào ở giữa) đã cách nhau đủ xa, thì mọi cặp xa hơn còn cách nhau xa hơn nữa. Vậy chỉ cần kiểm tra các cặp liền kề.
- Do đó chỉ cần duyệt một lượt và **nhớ vị trí số 1 gần nhất** vừa gặp. Khi gặp số 1 mới tại `i`, số lượng số 0 ở giữa là `i − last − 1`; nếu nhỏ hơn `k` thì trả về sai ngay.
- Lưu ý: số 1 đầu tiên không có số 1 trước nó, nên không có gì để kiểm tra. Mảng không có số 1 nào thì hiển nhiên đúng.

### Kiến thức cần có trước

- Duyệt mảng với biến trạng thái ("phần tử đáng chú ý gần nhất").
- Tính số phần tử nằm giữa hai chỉ số: `j − i − 1`.

### Ý tưởng và sơ đồ

Với `nums = [1, 0, 0, 1, 0, 1]`, `k = 2`:

```mermaid
flowchart LR
    A["i = 0: gặp 1<br/>chưa có last<br/>last = 0"] --> B["i = 3: gặp 1<br/>khoảng 3 − 0 − 1 = 2 ≥ 2<br/>last = 3"]
    B --> C["i = 5: gặp 1<br/>khoảng 5 − 3 − 1 = 1 < 2"]
    C --> R(["Trả về false"])
```

Logic tổng quát:

```mermaid
flowchart TD
    S["last = chưa có"] --> L["Xét nums[i]"]
    L --> Q{"nums[i] = 1?"}
    Q -- "Không" --> L
    Q -- "Có" --> G{"Có last và<br/>i − last − 1 < k?"}
    G -- "Có" --> F(["Trả về false"])
    G -- "Không" --> U["last = i"] --> L
```

### Các bước giải

1. Khởi tạo `last` là "chưa có" (ví dụ −1).
2. Duyệt `i` từ trái sang; khi `nums[i] = 1`: nếu đã có `last` và `i − last − 1 < k` thì trả về sai; sau đó gán `last = i`.
3. Hết mảng thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Điều kiện "mọi cặp" có tính bắc cầu theo khoảng cách thì chỉ cần kiểm tra **cặp liền kề**.
- Mẫu "nhớ vị trí gần nhất" giúp thay hai vòng lặp bằng một.
- Cẩn thận lệch một: số phần tử **ở giữa** hai chỉ số là hiệu trừ 1. Trường hợp `k = 0` luôn đúng.

### Bài nâng cao gợi ý

- [605. Can Place Flowers](11-tham-lam.md#p0605): cũng là ràng buộc khoảng cách giữa các số 1, nhưng phải tự đặt thêm số 1.
- [849. Maximize Distance to Closest Person](#p0849): tìm khoảng trống lớn nhất giữa các số 1, chú ý hai đầu mảng.
- [485. Max Consecutive Ones](#p0485): duyệt một lượt với biến đếm đoạn liên tiếp.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1450"></a>1450. Number of Students Doing Homework at a Given Time

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/) · [Lời giải 4 ngôn ngữ](../../easy/1450-number-of-students-doing-homework-at-a-given-time/)

### Bài toán hỏi gì

Mỗi học sinh làm bài tập trong một khoảng thời gian `[startTime[i], endTime[i]]` (tính cả hai đầu). Đếm xem tại thời điểm `queryTime` có bao nhiêu học sinh đang làm bài.

### Cách nghĩ

- Học sinh `i` đang làm bài đúng khi `startTime[i] <= queryTime <= endTime[i]`: một phép kiểm tra **điểm thuộc đoạn**.
- Chỉ có **một** truy vấn, nên duyệt qua tất cả các đoạn một lần là tối ưu: mọi cách tiền xử lý (sắp xếp, mảng hiệu) đều tốn ít nhất O(n) và không giúp gì thêm.
- Bài sẽ thú vị hơn khi có **nhiều** truy vấn: lúc đó ta sắp xếp các điểm đầu, điểm cuối rồi tìm kiếm nhị phân, hoặc dùng mảng hiệu. Biết khi nào **không** cần tối ưu cũng là một kỹ năng.

### Kiến thức cần có trước

- Duyệt song song hai mảng cùng độ dài.
- Đoạn đóng `[a, b]`: chú ý dấu `<=` ở cả hai đầu.

### Ý tưởng và sơ đồ

Với `startTime = [1, 2, 3]`, `endTime = [3, 2, 7]`, `queryTime = 4`:

```mermaid
flowchart TD
    S0["Học sinh 0: [1, 3]<br/>4 nằm ngoài"] --> S1["Học sinh 1: [2, 2]<br/>4 nằm ngoài"]
    S1 --> S2["Học sinh 2: [3, 7]<br/>4 nằm trong, đếm 1"]
    S2 --> R(["Trả về 1"])
```

### Các bước giải

1. Đặt bộ đếm bằng 0.
2. Với mỗi học sinh, nếu `startTime[i] <= queryTime <= endTime[i]` thì tăng bộ đếm.
3. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Kiểm tra điểm thuộc đoạn đóng cần `<=` ở cả hai phía; sai một dấu là lệch đúng các trường hợp biên.
- Một truy vấn: duyệt thẳng. Nhiều truy vấn: sắp xếp + tìm kiếm nhị phân hoặc mảng hiệu (sweep line).

### Bài nâng cao gợi ý

- [1854. Maximum Population Year](18-mang-cong-don-va-cay-fenwick.md#p1854): nhiều đoạn, tìm thời điểm có nhiều đoạn phủ nhất, dùng mảng hiệu.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): sweep line với số khách lên xuống tại các điểm.
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251): đúng bài này nhưng với nhiều truy vấn, cần sắp xếp và tìm kiếm nhị phân.
- [57. Insert Interval](12-ma-tran-khoang-mo-phong.md#p0057): thao tác chèn đoạn vào danh sách đoạn đã sắp xếp.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1452"></a>1452. People Whose List of Favorite Companies Is Not a Subset of Another List

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/) · [Lời giải 4 ngôn ngữ](../../medium/1452-people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/)

### Bài toán hỏi gì

Mỗi người có một danh sách tên công ty yêu thích (các tên trong một danh sách không trùng nhau, và không có hai danh sách giống hệt nhau). Trả về, theo thứ tự tăng dần, chỉ số của những người mà danh sách của họ **không nằm trọn** trong danh sách của bất kỳ người nào khác.

### Cách nghĩ

- **Ngây thơ:** với mỗi cặp `(i, j)`, duyệt từng tên của `i` rồi tìm tuyến tính trong danh sách của `j`. Mỗi lần kiểm tra mất O(m²) phép so sánh chuỗi, tổng cộng O(n²·m²): với 100 người và 500 tên mỗi người thì quá chậm.
- **Câu hỏi đúng:** "A có phải tập con của B không?" thực chất là "mọi phần tử của A có **thuộc** B không?". Câu hỏi "thuộc hay không" là việc của **bảng băm (tập hợp)**: mỗi lần tra chỉ O(1) trung bình. Đổi mỗi danh sách thành một `set` một lần, sau đó mỗi phép kiểm tra tập con chỉ còn O(|A|).
- **Cắt tỉa bằng kích thước:** vì tên trong danh sách không trùng và không có hai danh sách bằng nhau, A chỉ có thể nằm trong B khi **|B| > |A|**. Một phép so sánh kích thước O(1) loại bỏ rất nhiều cặp trước khi phải tra từng tên.
- Không cần sắp xếp kết quả: duyệt `i` từ nhỏ đến lớn và thêm vào ngay thì danh sách tự tăng dần.
- **Tối ưu thêm (tùy chọn):** gán cho mỗi tên công ty một số nguyên rồi biểu diễn mỗi danh sách bằng bitset; khi đó "A ⊆ B" là `A & B == A`, rất nhanh. Với giới hạn của bài, cách dùng `set` là đủ và dễ đọc hơn.

### Kiến thức cần có trước

- Tập hợp băm (`set` trong Python, `Set` trong JS/TS, `HashSet` trong C#) và phép tra cứu O(1) trung bình.
- Định nghĩa tập con: mọi phần tử của A đều có trong B.
- Bài dùng bảng băm để gom/so sánh chuỗi, như [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

Ví dụ với 5 người: `0: {leetcode, google, facebook}`, `1: {google, microsoft}`, `2: {google, facebook}`, `3: {google}`, `4: {amazon}`.

```mermaid
flowchart LR
    P2["Người 2<br/>{google, facebook}"] -- "nằm trong" --> P0["Người 0<br/>{leetcode, google, facebook}"]
    P3["Người 3<br/>{google}"] -- "nằm trong" --> P0
    P3 -- "nằm trong" --> P1["Người 1<br/>{google, microsoft}"]
    P4["Người 4<br/>{amazon}"]
    P0 --> R(["Không ai chứa 0, 1, 4<br/>kết quả [0, 1, 4]"])
    P1 --> R
    P4 --> R
```

Với mỗi cặp `(i, j)`, ta đi qua một chuỗi kiểm tra từ rẻ đến đắt:

```mermaid
flowchart TD
    A["Xét cặp (i, j)"] --> B{"j khác i?"}
    B -- "Không" --> N["Bỏ qua j"]
    B -- "Có" --> C{"|set j| > |set i|?"}
    C -- "Không" --> N
    C -- "Có" --> D{"Mọi tên của i<br/>đều có trong set j?"}
    D -- "Không" --> N
    D -- "Có" --> E(["i bị bao: dừng, không lấy i"])
```

### Các bước giải

1. Đổi mỗi danh sách thành một tập hợp băm.
2. Với mỗi người `i` (theo thứ tự tăng dần), duyệt mọi người `j ≠ i`.
3. Nếu tập của `j` lớn hơn hẳn và chứa mọi tên của `i`, đánh dấu `i` là "bị bao" và dừng vòng `j`.
4. Nếu không có `j` nào bao `i`, thêm `i` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n²·m) phép tra băm (mỗi phép băm một chuỗi), với `n` người và `m` là độ dài danh sách lớn nhất.
- **Bộ nhớ:** O(tổng độ dài các tên) cho các tập hợp.

### Sau bài này bạn nên biết

- Kiểm tra tập con nhanh nhất bằng cách **đổi bên lớn thành bảng băm** rồi tra từng phần tử của bên nhỏ.
- Dùng **điều kiện cần rẻ** (so sánh kích thước) để cắt tỉa trước khi làm phép kiểm tra đắt.
- Khi phần tử là chuỗi và cần nhiều phép tập hợp, có thể **mã hóa chuỗi thành số** rồi dùng bitset hoặc mặt nạ bit.
- Cẩn thận: dùng `>` chứ không phải `>=` khi so kích thước chỉ an toàn vì đề đảm bảo không có hai danh sách giống nhau.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom chuỗi theo khóa băm, cùng tư duy "biến dữ liệu thành khóa để so sánh nhanh".
- [318. Maximum Product of Word Lengths](05-toan-va-bit.md#p0318): biểu diễn tập chữ cái bằng mặt nạ bit để kiểm tra "rời nhau" trong O(1).
- [1239. Maximum Length of a Concatenated String with Unique Characters](09-quay-lui.md#p1239): phép toán tập hợp trên mặt nạ bit kết hợp quay lui.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p1460"></a>1460. Make Two Arrays Equal by Reversing Subarrays

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/) · [Lời giải 4 ngôn ngữ](../../easy/1460-make-two-arrays-equal-by-reversing-subarrays/)

### Bài toán hỏi gì

Cho hai mảng cùng độ dài `target` và `arr`. Ta được phép đảo ngược một đoạn liên tiếp bất kỳ của `arr`, bao nhiêu lần cũng được. Hỏi có biến `arr` thành `target` được không.

### Cách nghĩ

- **Phản xạ sai:** cố mô phỏng chuỗi phép đảo, hoặc tìm thuật toán đảo tối ưu. Đề không hỏi số bước, chỉ hỏi **có làm được không**, nên hãy hỏi: phép đảo cho phép đạt tới **những thứ tự nào**?
- **Quan sát then chốt:** đảo một đoạn độ dài 2 chính là **đổi chỗ hai phần tử kề nhau**. Mà chỉ với các phép đổi chỗ kề nhau ta đã sắp được mọi thứ tự (đó chính là sắp xếp nổi bọt). Vậy phép đảo đủ mạnh để tạo ra **mọi hoán vị** của `arr`.
- Ngược lại, phép đảo không thêm, không bớt, không đổi giá trị nào. Nên điều kiện cần và đủ là: **hai mảng có cùng tập giá trị với cùng số lần xuất hiện** (cùng đa tập).
- Bài "dễ" này dạy một kỹ năng quan trọng: trước khi mô phỏng, hãy tìm **bất biến** (thứ không đổi qua phép biến đổi) và **sức mạnh** của phép biến đổi (đạt được những trạng thái nào).
- Kiểm tra đa tập bằng **bảng đếm** O(n), hoặc sắp xếp hai mảng rồi so sánh O(n log n).

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm (hoặc mảng đếm khi miền giá trị nhỏ).
- Ý tưởng sắp xếp nổi bọt: đổi chỗ kề nhau đủ để sắp mọi dãy.
- Bài so sánh đa tập kinh điển [242. Valid Anagram](#p0242).

### Ý tưởng và sơ đồ

Lập luận "phép đảo đủ mạnh":

```mermaid
flowchart LR
    A["Đảo đoạn độ dài 2"] --> B["= đổi chỗ hai phần tử kề nhau"]
    B --> C["Đổi chỗ kề nhau đủ để<br/>tạo mọi hoán vị (nổi bọt)"]
    C --> D(["arr thành target được<br/>⇔ cùng đa tập giá trị"])
```

Kiểm tra bằng bảng đếm với `target = [1, 2, 3, 4]`, `arr = [2, 4, 1, 3]`:

```mermaid
flowchart TD
    T["Đếm target:<br/>1:1, 2:1, 3:1, 4:1"] --> W["Duyệt arr, trừ dần:<br/>2 → 0, 4 → 0, 1 → 0, 3 → 0"]
    W --> Q{"Có số đếm nào<br/>bị âm?"}
    Q -- "Không" --> Y(["true"])
    Q -- "Có" --> N(["false"])
```

### Các bước giải

1. Nếu độ dài khác nhau, trả về `false` (đề đảm bảo bằng nhau, nhưng kiểm tra cho chắc).
2. Đếm số lần xuất hiện của từng giá trị trong `target`.
3. Duyệt `arr`: với mỗi giá trị, nếu số đếm còn lại bằng 0 thì trả về `false`, ngược lại trừ đi 1.
4. Duyệt hết thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho bảng đếm (hoặc O(1) với mảng đếm cố định nếu giá trị nằm trong miền nhỏ).

### Sau bài này bạn nên biết

- Với bài "biến đổi A thành B được không", hãy tìm **bất biến** và xác định **tập trạng thái đạt được**; thường không cần mô phỏng.
- Đổi chỗ kề nhau sinh ra mọi hoán vị; nhiều phép biến đổi khác (đảo đoạn, xoay vòng có điều kiện...) quy về điều này.
- Hai cách kiểm tra đa tập: đếm tần suất O(n) hoặc sắp xếp O(n log n).

### Bài nâng cao gợi ý

- [242. Valid Anagram](#p0242): cùng phép kiểm tra đa tập trên chuỗi.
- [1347. Minimum Number of Steps to Make Two Strings Anagram](#p1347): không chỉ hỏi có bằng không mà hỏi cần sửa bao nhiêu ký tự.
- [1790. Check if One String Swap Can Make Strings Equal](#p1790): khi phép biến đổi bị giới hạn (chỉ một lần đổi chỗ), bất biến không còn đủ và phải xét vị trí.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Hash Table, Sorting)

---

## <a id="p1464"></a>1464. Maximum Product of Two Elements in an Array

**Độ khó:** Dễ · **Tag:** Array, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/1464-maximum-product-of-two-elements-in-an-array/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương, chọn hai vị trí khác nhau sao cho tích `(giá trị thứ nhất - 1) × (giá trị thứ hai - 1)` lớn nhất, và trả về tích đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, O(n²). Đúng, nhưng bỏ qua cấu trúc rất đơn giản của biểu thức.
- **Câu hỏi đúng:** biểu thức thay đổi thế nào khi một giá trị tăng? Vì mọi giá trị đều ≥ 1 nên cả hai thừa số đều **không âm**, và tích hai số không âm chỉ tăng khi một thừa số tăng. Vậy chỉ cần **hai số lớn nhất**.
- Sắp xếp rồi lấy hai phần tử cuối là đủ (O(n log n)), nhưng ta không cần thứ tự của cả mảng, chỉ cần hai giá trị đứng đầu. Một lượt duyệt giữ "lớn nhất" và "lớn nhì" cho O(n).
- Lưu ý: nếu đề cho phép số âm, lập luận này sẽ sai (hai số âm rất nhỏ có tích lớn). Luôn kiểm tra dấu trước khi kết luận "lấy hai số lớn nhất".

### Kiến thức cần có trước

- Duyệt mảng và cập nhật biến theo điều kiện.
- Tính đơn điệu của phép nhân với số không âm.

### Ý tưởng và sơ đồ

Mỗi phần tử `x` rơi vào một trong ba trường hợp so với `first` (lớn nhất) và `second` (lớn nhì):

```mermaid
flowchart TD
    X["Đọc x"] --> Q1{"x > first ?"}
    Q1 -- "Có" --> A["second = first<br/>first = x"]
    Q1 -- "Không" --> Q2{"x > second ?"}
    Q2 -- "Có" --> B["second = x"]
    Q2 -- "Không" --> C["Bỏ qua"]
    A --> N["Phần tử tiếp theo"]
    B --> N
    C --> N
```

Với `[3, 4, 5, 2]`: sau khi duyệt, `first = 5`, `second = 4`, kết quả `(5-1)(4-1) = 12`. Với `[1, 5, 4, 5]`: số 5 thứ hai không lớn hơn `first = 5` nhưng lớn hơn `second = 4`, nên `second = 5`, kết quả 16. Nhờ nhánh thứ hai, giá trị trùng nhau vẫn được tính đúng.

### Các bước giải

1. Khởi tạo `first = second = 0`.
2. Duyệt từng `x`: nếu `x > first` thì đẩy `first` xuống `second` rồi `first = x`; ngược lại nếu `x > second` thì `second = x`.
3. Trả về `(first - 1) × (second - 1)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"top-k trong một lượt"**: với k nhỏ (1, 2, 3), giữ k biến và cập nhật dây chuyền nhanh và gọn hơn sắp xếp.
- Thứ tự cập nhật quan trọng: phải chuyển `first` xuống `second` **trước** khi ghi đè `first`.
- Trước khi tối ưu theo kiểu "lấy số lớn nhất", hãy kiểm tra dấu của các số; với số âm cần xét cả hai số nhỏ nhất.

### Bài nâng cao gợi ý

- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628): có số âm, phải so sánh giữa ba số lớn nhất và hai số nhỏ nhất nhân số lớn nhất.
- [414. Third Maximum Number](#p0414): mở rộng mẫu giữ top-k biến lên ba giá trị phân biệt.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): khi k lớn, chuyển sang heap hoặc quickselect.

### Bài liên quan (cùng tag)

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Heap (Priority Queue), Sorting)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Heap (Priority Queue), Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue), Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Heap (Priority Queue), Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Heap (Priority Queue), Sorting)
- [502. IPO](11-tham-lam.md#p0502) (Array, Heap (Priority Queue), Sorting)

---

## <a id="p1470"></a>1470. Shuffle the Array

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/shuffle-the-array/) · [Lời giải 4 ngôn ngữ](../../easy/1470-shuffle-the-array/)

### Bài toán hỏi gì

Một mảng dài `2n` gồm `n` phần tử "x" rồi đến `n` phần tử "y". Trả về mảng xen kẽ: x đầu tiên, y đầu tiên, x thứ hai, y thứ hai, và cứ thế.

### Cách nghĩ

- Đây là bài luyện **ánh xạ chỉ số**: thay vì nghĩ "di chuyển phần tử", hãy hỏi "ô thứ `k` của kết quả lấy từ đâu?".
- Ô chẵn `2i` lấy `nums[i]` (nửa đầu), ô lẻ `2i + 1` lấy `nums[i + n]` (nửa sau). Có công thức rồi thì một vòng lặp theo `i` là xong.
- Cũng có thể làm **tại chỗ** với O(1) bộ nhớ phụ bằng cách nén hai giá trị vào một số (vì giá trị nhỏ) hoặc đi theo chu trình hoán vị, nhưng phức tạp hơn nhiều và chỉ đáng khi đề yêu cầu.

### Kiến thức cần có trước

- Mảng và chỉ số, chia mảng thành hai nửa.
- Tạo mảng mới với kích thước biết trước.

### Ý tưởng và sơ đồ

Với `nums = [2, 5, 1, 3, 4, 7]`, `n = 3`:

```mermaid
flowchart LR
    subgraph X["Nửa đầu (x)"]
        X0["2"]
        X1["5"]
        X2["1"]
    end
    subgraph Y["Nửa sau (y)"]
        Y0["3"]
        Y1["4"]
        Y2["7"]
    end
    X0 --> R0["kq[0]"]
    Y0 --> R1["kq[1]"]
    X1 --> R2["kq[2]"]
    Y1 --> R3["kq[3]"]
    X2 --> R4["kq[4]"]
    Y2 --> R5["kq[5]"]
```

Kết quả `[2, 3, 5, 4, 1, 7]`. Mỗi bước `i` ghi đúng hai ô:

```mermaid
flowchart TD
    I["i = 0 .. n-1"] --> A["kq[2i] = nums[i]"]
    A --> B["kq[2i + 1] = nums[i + n]"]
    B --> I
```

### Các bước giải

1. Tạo mảng kết quả dài `2n`.
2. Với `i` từ 0 đến `n - 1`: `kq[2i] = nums[i]`, `kq[2i + 1] = nums[i + n]`.
3. Trả về mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho mảng kết quả (O(1) phụ ngoài đầu ra).

### Sau bài này bạn nên biết

- Mẫu **"ô đích lấy từ đâu"**: viết công thức chỉ số cho đầu ra thường đơn giản và ít lỗi hơn mô phỏng việc dời phần tử.
- Kiểm tra công thức trên ví dụ nhỏ nhất (`n = 1`) để tránh lệch một.
- Biết rằng có cách làm tại chỗ (nén giá trị, đi theo chu trình) khi bộ nhớ bị giới hạn.

### Bài nâng cao gợi ý

- [1920. Build Array from Permutation](#p1920): lại là ánh xạ chỉ số, với phiên bản nâng cao làm tại chỗ bằng cách nén hai giá trị.
- [2149. Rearrange Array Elements by Sign](02-hai-con-tro.md#p2149): xen kẽ hai nhóm nhưng nhóm không nằm sẵn ở hai nửa, cần hai con trỏ ghi.
- [1528. Shuffle String](#p1528): ánh xạ ngược, mỗi phần tử biết vị trí đích của mình.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1480"></a>1480. Running Sum of 1d Array

**Độ khó:** Dễ · **Tag:** Array, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/running-sum-of-1d-array/) · [Lời giải 4 ngôn ngữ](../../easy/1480-running-sum-of-1d-array/)

### Bài toán hỏi gì

Cho một mảng số nguyên, tạo mảng mới trong đó mỗi vị trí chứa tổng của tất cả phần tử từ đầu mảng đến chính vị trí đó.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí `i`, cộng lại từ `0` đến `i`. Tổng số phép cộng là `1 + 2 + ... + n`, tức O(n²).
- **Quan sát mấu chốt:** tổng đến `i` chỉ khác tổng đến `i - 1` đúng một số hạng, `nums[i]`. Ta đã tính tổng đến `i - 1` ở bước trước, vậy đừng tính lại: **dùng lại kết quả vừa có**.
- Đây là dạng quy hoạch động đơn giản nhất: `ans[i] = ans[i - 1] + nums[i]`, mỗi trạng thái chỉ phụ thuộc trạng thái liền trước.
- Bài này tuy dễ nhưng là nền móng của kỹ thuật **tổng tiền tố (prefix sum)**: khi đã có mảng tổng tiền tố `P`, tổng của mọi đoạn `[l, r]` tính được trong O(1) bằng `P[r] - P[l - 1]`.

### Kiến thức cần có trước

- Duyệt mảng bằng chỉ số.
- Biết rằng số nguyên trong C# có giới hạn 32 bit (ở đây tổng tối đa 10⁹ nên vẫn an toàn).

### Ý tưởng và sơ đồ

Với `nums = [3, 1, 2, 10, 1]`, mỗi ô mới bằng ô trước cộng phần tử hiện tại:

```mermaid
flowchart LR
    A["ans[0] = 3"] -- "+1" --> B["ans[1] = 4"]
    B -- "+2" --> C["ans[2] = 6"]
    C -- "+10" --> D["ans[3] = 16"]
    D -- "+1" --> E["ans[4] = 17"]
```

Vì sao mảng tổng tiền tố quan trọng: một lần chuẩn bị O(n), sau đó mọi truy vấn tổng đoạn đều O(1).

```mermaid
flowchart TD
    N["Mảng nums"] --> P["Tính P một lần: O(n)"]
    P --> Q1["Tổng đoạn [l, r]<br/>= P[r] - P[l-1]"]
    P --> Q2["Đếm đoạn có tổng k<br/>(kết hợp bảng băm)"]
    P --> Q3["Tìm điểm cân bằng<br/>trái = phải"]
```

### Các bước giải

1. Sao chép `nums` sang `ans` (hoặc ghi đè trực tiếp nếu được phép).
2. Với `i` từ 1 đến cuối mảng: `ans[i] += ans[i - 1]`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(n) cho bản sao; O(1) bộ nhớ phụ nếu sửa ngay trên mảng đầu vào.

### Sau bài này bạn nên biết

- Mẫu **"dùng lại kết quả vừa tính"**: nếu lời giải ngây thơ lặp lại cùng một phép tính, hãy tìm quan hệ giữa bước `i` và bước `i - 1`.
- Tổng tiền tố là bước chuẩn bị cho rất nhiều bài về đoạn con: tổng đoạn, đếm đoạn, điểm cân bằng.
- Cẩn thận tràn số khi tổng có thể vượt 2³¹ − 1: khi đó dùng `long` trong C#.
- Có hai quy ước: `P[i]` gồm cả `nums[i]` (như bài này) hoặc `P` dài `n + 1` với `P[0] = 0`. Quy ước thứ hai giúp tránh trường hợp đặc biệt `l = 0`.

### Bài nâng cao gợi ý

- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303): dùng trực tiếp mảng tổng tiền tố để trả lời nhiều truy vấn tổng đoạn.
- [724. Find Pivot Index](18-mang-cong-don-va-cay-fenwick.md#p0724): so sánh tổng bên trái với tổng bên phải tại mỗi vị trí.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): tổng tiền tố kết hợp bảng băm để đếm số đoạn con có tổng cho trước.
- [1413. Minimum Value to Get Positive Step by Step Sum](18-mang-cong-don-va-cay-fenwick.md#p1413): tìm giá trị nhỏ nhất của tổng chạy.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Prefix Sum)
- [238. Product of Array Except Self](#p0238) (Array, Prefix Sum)
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303) (Array, Prefix Sum)
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304) (Array, Prefix Sum)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Prefix Sum)
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410) (Array, Prefix Sum)

---

## <a id="p1481"></a>1481. Least Number of Unique Integers after K Removals

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/) · [Lời giải 4 ngôn ngữ](../../medium/1481-least-number-of-unique-integers-after-k-removals/)

### Bài toán hỏi gì

Từ một mảng số nguyên, xóa đúng `k` phần tử sao cho số **giá trị khác nhau** còn lại là ít nhất. Trả về số giá trị khác nhau đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn `k` phần tử để xóa, số tổ hợp khổng lồ.
- **Đặt lại câu hỏi:** khi nào một giá trị biến mất khỏi mảng? Chỉ khi **mọi bản sao** của nó bị xóa. Xóa một phần bản sao của một giá trị không làm giảm số giá trị khác nhau, tức là phí lượt xóa.
- Vậy mỗi giá trị là một "món hàng" có **giá** bằng tần suất của nó, và **lợi ích** luôn là 1 (giảm một giá trị khác nhau). Với ngân sách `k`, muốn mua được nhiều món nhất thì **mua món rẻ nhất trước**. Đây là lập luận tham lam kinh điển.
- Vì sao tham lam đúng: giả sử một cách tối ưu loại bỏ giá trị tần suất lớn `B` nhưng giữ giá trị tần suất nhỏ hơn `A`. Đổi chỗ (loại `A`, giữ `B`) tốn ít lượt hơn mà vẫn loại cùng số giá trị, nên không bao giờ tệ hơn (lập luận **trao đổi**).
- Lượt xóa thừa (khi không đủ để loại thêm giá trị nào) có thể dùng xóa bớt bản sao bất kỳ mà không làm thay đổi đáp án.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm.
- Sắp xếp và lập luận tham lam bằng phép trao đổi.
- Bài đếm tần suất cơ bản: [1. Two Sum](#p0001) (bảng băm), [49. Group Anagrams](#p0049) (gom nhóm theo khóa).

### Ý tưởng và sơ đồ

Với `arr = [4, 3, 1, 1, 3, 3, 2]`, `k = 3`:

```mermaid
flowchart LR
    A["Đếm tần suất<br/>4:1, 2:1, 1:2, 3:3"] --> B["Sắp xếp tần suất<br/>[1, 1, 2, 3]"]
    B --> C["Loại 4 (giá 1)<br/>k còn 2"]
    C --> D["Loại 2 (giá 1)<br/>k còn 1"]
    D --> E["Giá tiếp theo là 2 > 1<br/>dừng"]
    E --> R(["Còn 2 giá trị: 1 và 3"])
```

Quy tắc tham lam tại mỗi bước:

```mermaid
flowchart TD
    S["Lấy tần suất nhỏ nhất f còn lại"] --> Q{"k ≥ f?"}
    Q -- "Có" --> T["k -= f<br/>số giá trị còn lại -1"] --> S
    Q -- "Không" --> R(["Dừng: các giá trị sau đều đắt hơn"])
```

### Các bước giải

1. Đếm tần suất từng giá trị.
2. Lấy danh sách tần suất và sắp xếp tăng dần.
3. Duyệt danh sách: nếu `k ≥ f` thì `k -= f` và giảm số giá trị còn lại; ngược lại dừng.
4. Trả về số giá trị còn lại.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp tần suất. Có thể đạt O(n) bằng sắp xếp đếm (bucket theo tần suất, vì tần suất không vượt quá `n`).
- **Bộ nhớ:** O(n) cho bảng đếm.

### Sau bài này bạn nên biết

- Khi mọi lựa chọn có **lợi ích bằng nhau** và chi phí khác nhau, tham lam chọn **rẻ nhất trước** để tối đa số lựa chọn.
- Chứng minh tham lam bằng **phép trao đổi**: nếu lời giải tối ưu không theo tham lam, đổi chỗ để thấy không tệ hơn.
- Chuyển bài toán về **tần suất** thay vì phần tử cụ thể giúp loại bỏ chi tiết thừa.
- Có thể dừng ngay khi gặp tần suất đầu tiên không đủ ngân sách, vì danh sách đã sắp xếp.

### Bài nâng cao gợi ý

- [1338. Reduce Array Size to The Half](11-tham-lam.md#p1338): ngược lại, loại các giá trị **phổ biến nhất** trước để giảm kích thước nhanh nhất.
- [347. Top K Frequent Elements](#p0347): đếm tần suất rồi chọn theo thứ tự, có thể dùng bucket sort để đạt O(n).
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): sắp xếp theo tần suất, luyện kỹ thuật bucket theo số lần xuất hiện.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Greedy, Hash Table, Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Counting, Greedy, Hash Table, Sorting)
- [1090. Largest Values From Labels](#p1090) (Array, Counting, Greedy, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Counting, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table, Sorting)

---

## <a id="p1486"></a>1486. XOR Operation in an Array

**Độ khó:** Dễ · **Tag:** Math, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/xor-operation-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/1486-xor-operation-in-an-array/)

### Bài toán hỏi gì

Xét dãy `n` số cách đều nhau 2 đơn vị, bắt đầu từ `start` (tức `start, start + 2, start + 4, ...`). Tính XOR của tất cả các số trong dãy.

### Cách nghĩ

- **Đọc kỹ dữ liệu:** dãy hoàn toàn được xác định bởi `n` và `start`, nên không cần tạo mảng. Số hạng thứ `i` là `start + 2i`.
- **Cách trực tiếp:** gộp dần từng số hạng vào một biến kết quả bằng phép XOR. Vì XOR có tính **giao hoán** và **kết hợp**, thứ tự gộp không ảnh hưởng, và giá trị khởi đầu là `0` (phần tử trung hòa: `x ^ 0 = x`).
- Với `n ≤ 1000`, O(n) là quá đủ. Đây là lời giải ta dùng.
- **Muốn đi xa hơn?** Có công thức O(1): rút thừa số 2 ra, dãy trở thành `s, s + 1, ..., s + n - 1` với `s = start / 2` (lấy phần nguyên), còn bit thấp nhất của kết quả bằng bit thấp nhất của `start` nhân với tính chẵn lẻ của `n`. XOR của một đoạn liên tiếp `a..b` lại bằng `f(b) ^ f(a - 1)`, trong đó `f(x) = 0 ^ 1 ^ ... ^ x` lặp theo chu kỳ 4: `x, 1, x + 1, 0`. Biết điều này rất hữu ích cho bài khó hơn, nhưng ở bài này nó chỉ làm code khó đọc hơn.

### Kiến thức cần có trước

- Phép XOR theo bit và các tính chất: `x ^ x = 0`, `x ^ 0 = x`, giao hoán, kết hợp.
- Bài XOR kinh điển: [136. Single Number](05-toan-va-bit.md#p0136).

### Ý tưởng và sơ đồ

Với `n = 4`, `start = 3`, dãy là `3, 5, 7, 9`:

```mermaid
flowchart LR
    Z["ans = 0"] -- "^ 3" --> A["ans = 3<br/>(0011)"]
    A -- "^ 5" --> B["ans = 6<br/>(0110)"]
    B -- "^ 7" --> C["ans = 1<br/>(0001)"]
    C -- "^ 9" --> D(["ans = 8<br/>(1000)"])
```

Chu kỳ 4 của `f(x) = 0 ^ 1 ^ ... ^ x`, nền tảng cho lời giải O(1):

```mermaid
flowchart TD
    X{"x mod 4 = ?"} -- "0" --> R0["f(x) = x"]
    X -- "1" --> R1["f(x) = 1"]
    X -- "2" --> R2["f(x) = x + 1"]
    X -- "3" --> R3["f(x) = 0"]
```

### Các bước giải

1. Đặt `ans = 0`.
2. Với `i` từ `0` đến `n - 1`: `ans ^= start + 2 * i`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), không cần tạo mảng.

### Sau bài này bạn nên biết

- Khi dữ liệu được sinh theo quy luật, hãy **sinh trực tiếp** thay vì lưu mảng.
- Giá trị khởi đầu của phép gộp phải là phần tử trung hòa: `0` cho cộng và XOR, `1` cho nhân.
- XOR của một đoạn liên tiếp tính được trong O(1) nhờ chu kỳ 4, giống cách tổng tiền tố cho tổng đoạn: `xor(a..b) = f(b) ^ f(a - 1)`.
- Đừng vội tối ưu khi giới hạn nhỏ: lời giải rõ ràng thường tốt hơn.

### Bài nâng cao gợi ý

- [136. Single Number](05-toan-va-bit.md#p0136): dùng `x ^ x = 0` để tìm số xuất hiện một lần.
- [268. Missing Number](#p0268): XOR các chỉ số với các giá trị để tìm số bị thiếu.
- [389. Find the Difference](05-toan-va-bit.md#p0389): cùng mẹo triệt tiêu bằng XOR, áp dụng trên ký tự.
- [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310): "XOR tiền tố" trả lời truy vấn XOR đoạn trong O(1).

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](05-toan-va-bit.md#p0029) (Bit Manipulation, Math)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)
- [89. Gray Code](05-toan-va-bit.md#p0089) (Bit Manipulation, Math)
- [231. Power of Two](05-toan-va-bit.md#p0231) (Bit Manipulation, Math)
- [268. Missing Number](#p0268) (Bit Manipulation, Math)
- [342. Power of Four](05-toan-va-bit.md#p0342) (Bit Manipulation, Math)

---

## <a id="p1487"></a>1487. Making File Names Unique

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/making-file-names-unique/) · [Lời giải 4 ngôn ngữ](../../medium/1487-making-file-names-unique/)

### Bài toán hỏi gì

Hệ thống tạo lần lượt các thư mục theo một danh sách tên. Nếu tên đã bị dùng, hệ thống gắn thêm hậu tố `(k)` với `k` nhỏ nhất (từ 1) sao cho tên mới chưa ai dùng. Trả về tên thực tế của từng thư mục.

### Cách nghĩ

- **Ngây thơ:** giữ một tập tên đã dùng; khi trùng thì thử `k = 1, 2, 3, ...` cho tới khi gặp tên trống. Đúng, nhưng nếu cùng một tên lặp lại `n` lần thì lần thứ `i` phải thử lại `i` hậu tố, tổng cộng O(n²) lần tra cứu (mỗi lần còn phải dựng chuỗi).
- **Câu hỏi mở khóa:** lần trước ta đã thử tới `k` nào cho tên `name`? Mọi hậu tố nhỏ hơn đã chắc chắn bị chiếm và **sẽ mãi bị chiếm** (tên không bao giờ được giải phóng). Vậy không có lý do gì để bắt đầu lại từ 1.
- Do đó bảng băm không chỉ trả lời "đã dùng chưa" mà còn **nhớ `k` tiếp theo cần thử** cho mỗi tên. Một bảng băm làm hai việc: khóa có mặt nghĩa là tên đã bị dùng, giá trị là điểm bắt đầu cho lần trùng sau.
- Cái bẫy tinh tế: tên mới sinh ra như `gta(2)` cũng là một tên bình thường. Nó phải được đăng ký vào bảng, vì sau này có thể có yêu cầu đúng `gta(2)`, và khi đó nó lại nhận hậu tố riêng thành `gta(2)(1)`.
- Ngược lại, một tên như `x(1)` được yêu cầu **trực tiếp** cũng chiếm chỗ, nên khi `x` trùng lần nữa, vòng `while` phải nhảy qua nó. Vì `nextK` chỉ tăng, mỗi hậu tố bị nhảy qua nhiều nhất một lần cho mỗi tên gốc.

### Kiến thức cần có trước

- Bảng băm: kiểm tra tồn tại và gán giá trị trung bình O(1) (xem [1. Two Sum](#p0001)).
- Ghép chuỗi / chuỗi nội suy (f-string, template literal, `$"..."` trong C#).

### Ý tưởng và sơ đồ

Theo dõi với danh sách `["gta", "gta(1)", "gta", "gta(2)"]`:

```mermaid
flowchart TD
    A["'gta': chưa có<br/>giữ nguyên, nextK[gta] = 1"] --> B["'gta(1)': chưa có<br/>giữ nguyên, nextK[gta(1)] = 1"]
    B --> C["'gta': đã có, thử từ k = 1<br/>gta(1) bị chiếm, k = 2<br/>gta(2) trống"]
    C --> D["Trả 'gta(2)'<br/>nextK[gta] = 3, nextK[gta(2)] = 1"]
    D --> E["'gta(2)': đã có (do bước trước)<br/>k = nextK[gta(2)] = 1"]
    E --> F(["Trả 'gta(2)(1)'"])
```

Quy trình cho mỗi tên yêu cầu:

```mermaid
flowchart LR
    S["Tên yêu cầu name"] --> Q{"name có trong bảng?"}
    Q -- "Chưa" --> U["Dùng name<br/>bảng[name] = 1"]
    Q -- "Rồi" --> K["k = bảng[name]"]
    K --> W{"name(k) có trong bảng?"}
    W -- "Có" --> INC["k = k + 1"] --> W
    W -- "Không" --> G["Dùng name(k)<br/>bảng[name] = k + 1<br/>bảng[name(k)] = 1"]
```

### Các bước giải

1. Tạo bảng băm `nextK`: tên đang dùng → hậu tố tiếp theo nên thử.
2. Với mỗi `name`: nếu chưa có trong bảng, dùng nguyên tên và gán `nextK[name] = 1`.
3. Nếu đã có, đặt `k = nextK[name]`, tăng `k` khi `name(k)` còn trong bảng.
4. Dùng `name(k)`, gán `nextK[name] = k + 1` và `nextK[name(k)] = 1`.
5. Trả về danh sách tên kết quả.

### Độ phức tạp

- **Thời gian:** O(L) khấu hao, với L là tổng độ dài các tên: mỗi giá trị hậu tố của một tên gốc chỉ bị bỏ qua tối đa một lần vì `nextK` chỉ tăng.
- **Bộ nhớ:** O(L) cho bảng băm.

### Sau bài này bạn nên biết

- Mẫu **"nhớ con trỏ tìm kiếm"**: khi một tập chỉ lớn dần (không xóa), lần tìm "giá trị trống nhỏ nhất" sau có thể tiếp tục từ chỗ lần trước dừng, biến O(n²) thành khấu hao O(n).
- Một bảng băm có thể vừa làm **tập** (khóa có mặt) vừa làm **bộ nhớ trạng thái** (giá trị).
- Mọi tên được sinh ra phải được đăng ký như tên thường, nếu không sẽ xuất hiện hai thư mục trùng tên.
- Kiểm thử các trường hợp xen kẽ: tên có sẵn dạng `x(1)` được yêu cầu trước khi `x` bị trùng.

### Bài nâng cao gợi ý

- [609. Find Duplicate File in System](#p0609): dùng bảng băm gom tệp theo nội dung, cùng chủ đề hệ thống tệp và xử lý chuỗi.
- [388. Longest Absolute File Path](07-ngan-xep.md#p0388): phân tích chuỗi đường dẫn thư mục, luyện kỹ năng xử lý tên tệp.
- [49. Group Anagrams](#p0049): dùng bảng băm với khóa được "chuẩn hóa" để gom nhóm chuỗi.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p1491"></a>1491. Average Salary Excluding the Minimum and Maximum Salary

**Độ khó:** Dễ · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/) · [Lời giải 4 ngôn ngữ](../../easy/1491-average-salary-excluding-the-minimum-and-maximum-salary/)

### Bài toán hỏi gì

Cho danh sách lương đôi một khác nhau (ít nhất ba người). Tính trung bình cộng của tất cả các mức lương sau khi loại đúng một mức thấp nhất và một mức cao nhất.

### Cách nghĩ

- **Cách hiển nhiên:** sắp xếp, bỏ phần tử đầu và cuối, cộng phần giữa rồi chia. Đúng, nhưng tốn O(n log n) chỉ để biết hai giá trị cực trị.
- **Câu hỏi đúng:** ta có thật sự cần thứ tự của cả mảng không? Không, ta chỉ cần **tổng**, **min** và **max**. Cả ba đều là đại lượng "gộp" được tính trong **một lượt duyệt**.
- Vì lương khác nhau từng đôi, min và max là hai phần tử khác nhau, nên số phần tử còn lại luôn là `n - 2`.
- Điểm dễ sai duy nhất: **phép chia nguyên**. Trong C# (và nhiều ngôn ngữ khác), `int / int` cắt phần thập phân; phải ép sang số thực trước khi chia.

### Kiến thức cần có trước

- Duyệt mảng và cập nhật giá trị lớn nhất / nhỏ nhất.
- Khác biệt giữa phép chia nguyên và chia thực.

### Ý tưởng và sơ đồ

Với lương `[4000, 3000, 1000, 2000]`:

```mermaid
flowchart LR
    A["4000<br/>tổng 4000<br/>min 4000, max 4000"] --> B["3000<br/>tổng 7000<br/>min 3000"]
    B --> C["1000<br/>tổng 8000<br/>min 1000"]
    C --> D["2000<br/>tổng 10000"]
    D --> R(["(10000 - 1000 - 4000) / 2 = 2500"])
```

```mermaid
flowchart TD
    S["Một lượt duyệt"] --> T["tổng"]
    S --> L["min"]
    S --> H["max"]
    T --> F(["(tổng - min - max) / (n - 2)<br/>chia số thực"])
    L --> F
    H --> F
```

### Các bước giải

1. Khởi tạo `total = 0`, `lo = hi = salary[0]`.
2. Duyệt từng mức lương: cộng vào `total`, cập nhật `lo`, `hi`.
3. Trả về `(total - lo - hi) / (n - 2)` dưới dạng số thực.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi sắp xếp, hãy hỏi: mình cần **thứ tự** hay chỉ cần vài **thống kê** (tổng, min, max, đếm)? Thống kê thường tính được trong O(n).
- Cẩn thận phép chia nguyên và tràn số khi cộng dồn (C# dùng `long` cho tổng là thói quen tốt).
- Khi so sánh kết quả số thực, kiểm thử dùng sai số cho phép chứ không so sánh tuyệt đối.

### Bài nâng cao gợi ý

- [643. Maximum Average Subarray I](03-cua-so-truot.md#p0643): trung bình trên cửa sổ trượt độ dài cố định.
- [414. Third Maximum Number](#p0414): giữ nhiều cực trị trong một lượt duyệt, xử lý trùng lặp.
- [1464. Maximum Product of Two Elements in an Array](#p1464): tìm hai giá trị lớn nhất mà không cần sắp xếp.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p1496"></a>1496. Path Crossing

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/path-crossing/) · [Lời giải 4 ngôn ngữ](../../easy/1496-path-crossing/)

### Bài toán hỏi gì

Một người bắt đầu ở gốc tọa độ và đi theo chuỗi bước đơn vị `N`, `S`, `E`, `W`. Hỏi đường đi có lúc nào bước lại vào một điểm đã đứng trước đó (kể cả gốc tọa độ) hay không.

### Cách nghĩ

- **Ngây thơ:** lưu danh sách các điểm đã đi, mỗi bước quét lại toàn bộ danh sách. O(n²).
- **Câu hỏi đúng:** mỗi bước ta chỉ hỏi "điểm này **đã gặp chưa**?". Đó chính là việc của **tập băm**: kiểm tra và thêm trung bình O(1).
- **Chọn khóa cho điểm 2D:** Python dùng tuple `(x, y)`, C# dùng value tuple `(int, int)` (có sẵn so sánh và băm theo giá trị). Trong JS/TS, mảng `[x, y]` so sánh theo tham chiếu nên **không** dùng được làm khóa của `Set`; phải chuyển thành chuỗi `"x,y"` (hoặc mã hóa thành một số).
- Đừng quên đưa **gốc tọa độ** vào tập ngay từ đầu, vì quay về điểm xuất phát cũng là cắt đường.

### Kiến thức cần có trước

- Tập băm (set): thêm và kiểm tra tồn tại.
- Biểu diễn hướng đi bằng vectơ dịch chuyển `(dx, dy)`.

### Ý tưởng và sơ đồ

Với chuỗi `"NESWW"`:

```mermaid
flowchart LR
    O["(0, 0)<br/>xuất phát"] -- "N" --> A["(0, 1)"]
    A -- "E" --> B["(1, 1)"]
    B -- "S" --> C["(1, 0)"]
    C -- "W" --> D["(0, 0)<br/>đã gặp!"]
    D --> R(["Trả true"])
```

```mermaid
flowchart TD
    S["seen = {(0, 0)}"] --> M["Đọc bước tiếp theo<br/>cập nhật (x, y)"]
    M --> Q{"(x, y) có trong seen?"}
    Q -- "Có" --> T(["true"])
    Q -- "Không" --> ADD["Thêm (x, y) vào seen"]
    ADD --> MORE{"Còn bước?"}
    MORE -- "Còn" --> M
    MORE -- "Hết" --> F(["false"])
```

### Các bước giải

1. Đặt `x = y = 0`, `seen = {(0, 0)}`.
2. Với mỗi ký tự, cộng vectơ dịch chuyển tương ứng vào `(x, y)`.
3. Nếu `(x, y)` đã có trong `seen` thì trả về `true`; nếu chưa thì thêm vào.
4. Đi hết chuỗi mà không gặp lại điểm cũ: trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước một thao tác tập băm trung bình O(1).
- **Bộ nhớ:** O(n) cho các điểm đã thăm.

### Sau bài này bạn nên biết

- Mô phỏng + tập băm là cách chuẩn để phát hiện "trạng thái lặp lại".
- Mỗi ngôn ngữ có cách riêng để làm khóa cho cặp số: tuple (Python), value tuple (C#), chuỗi hoặc số mã hóa (JS/TS).
- Trong C#, `HashSet.Add` trả về `false` khi phần tử đã có, gộp được bước kiểm tra và thêm.

### Bài nâng cao gợi ý

- [657. Robot Return to Origin](04-xu-ly-chuoi.md#p0657): mô phỏng đi bộ, chỉ cần biết điểm cuối.
- [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874): mô phỏng có chướng ngại vật lưu trong tập băm.
- [1041. Robot Bounded In Circle](12-ma-tran-khoang-mo-phong.md#p1041): suy luận chu kỳ của đường đi lặp lại.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

---

## <a id="p1497"></a>1497. Check If Array Pairs Are Divisible by k

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/) · [Lời giải 4 ngôn ngữ](../../medium/1497-check-if-array-pairs-are-divisible-by-k/)

### Bài toán hỏi gì

Cho một mảng có số phần tử chẵn và số nguyên `k`. Hỏi có thể chia mảng thành các cặp sao cho tổng mỗi cặp đều chia hết cho `k` hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách ghép cặp (quay lui), số cách ghép tăng theo giai thừa. Không khả thi.
- **Quan sát then chốt:** tổng `a + b` chia hết cho `k` chỉ phụ thuộc vào **số dư** của `a` và `b` khi chia cho `k`. Hai số dư `r` và `s` ghép được khi `r + s` bằng 0 hoặc `k`. Vậy ta chỉ cần **đếm** mỗi lớp số dư có bao nhiêu phần tử.
- **Điều kiện cần:** mỗi phần tử dư `r` phải ghép với một phần tử dư `k - r`, nên `count[r] == count[k - r]`. Hai lớp "tự ghép với chính mình" là dư `0` và (khi `k` chẵn) dư `k / 2`: số lượng của chúng phải **chẵn**.
- **Điều kiện đủ:** nếu mọi điều kiện trên đúng, ghép tùy ý bên trong các lớp tương ứng là xong. Không cần dựng cặp cụ thể.
- **Bẫy số âm:** trong JS, TS, C#, `-1 % 3 == -1`, không phải 2. Phải chuẩn hóa `((x % k) + k) % k`. Python thì `%` đã cho kết quả không âm khi `k > 0`.

### Kiến thức cần có trước

- Số học đồng dư: `(a + b) mod k = ((a mod k) + (b mod k)) mod k`.
- Đếm tần suất bằng mảng hoặc bảng băm.
- [1. Two Sum](#p0001): ý tưởng "phần bù" khi tìm cặp.

### Ý tưởng và sơ đồ

Với `arr = [1, 2, 3, 4, 5, 10, 6, 7, 8, 9]`, `k = 5`, đếm số dư:

```mermaid
flowchart LR
    R0["dư 0: {5, 10}<br/>2 phần tử, chẵn"] --> OK0(["Ổn"])
    R1["dư 1: {1, 6}"] <--> R4["dư 4: {4, 9}"]
    R2["dư 2: {2, 7}"] <--> R3["dư 3: {3, 8}"]
```

Lớp 1 ghép với lớp 4 (2 = 2), lớp 2 ghép với lớp 3 (2 = 2), lớp 0 có số lượng chẵn: trả về `true`.

```mermaid
flowchart TD
    C["Đếm count[r] với r = ((x % k) + k) % k"] --> Z{"count[0] chẵn?"}
    Z -- "Không" --> F(["false"])
    Z -- "Có" --> L["Xét r = 1 .. k/2"]
    L --> H{"r == k - r?"}
    H -- "Có" --> EV{"count[r] chẵn?"}
    H -- "Không" --> EQ{"count[r] == count[k - r]?"}
    EV -- "Không" --> F
    EQ -- "Không" --> F
    EV -- "Có" --> L
    EQ -- "Có" --> L
    L -- "Xét hết" --> T(["true"])
```

### Các bước giải

1. Tạo mảng `count` độ dài `k`; với mỗi `x`, tăng `count[((x % k) + k) % k]`.
2. Nếu `count[0]` lẻ, trả về `false`.
3. Với `r` từ 1 tới `k / 2`: nếu `r == k - r` thì `count[r]` phải chẵn; ngược lại `count[r]` phải bằng `count[k - r]`.
4. Mọi kiểm tra đều qua: trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n + k): một lượt đếm, một lượt so sánh các lớp.
- **Bộ nhớ:** O(k) cho mảng đếm.

### Sau bài này bạn nên biết

- Bài "chia hết cho `k`" gần như luôn quy về **làm việc trên số dư**.
- Ghép cặp theo điều kiện bù nhau: đếm tần suất rồi so sánh lớp `r` với lớp bù, nhớ xử lý riêng lớp tự bù.
- Toán tử `%` với số âm khác nhau giữa các ngôn ngữ; luôn chuẩn hóa khi dùng làm chỉ số mảng.

### Bài nâng cao gợi ý

- [1010. Pairs of Songs With Total Durations Divisible by 60](#p1010): đếm số cặp có tổng chia hết, cùng kỹ thuật lớp số dư.
- [974. Subarray Sums Divisible by K](18-mang-cong-don-va-cay-fenwick.md#p0974): số dư của tổng tiền tố, chuẩn hóa số âm.
- [954. Array of Doubled Pairs](#p0954): ghép cặp theo quan hệ khác (gấp đôi) bằng đếm tần suất và thứ tự xử lý.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p1512"></a>1512. Number of Good Pairs

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Math, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-good-pairs/) · [Lời giải 4 ngôn ngữ](../../easy/1512-number-of-good-pairs/)

### Bài toán hỏi gì

Cho một mảng số nguyên, đếm số cặp chỉ số `i < j` mà hai phần tử tại đó bằng nhau.

### Cách nghĩ

- **Ngây thơ:** hai vòng lặp thử mọi cặp, O(n²). Với mảng nhỏ thì vẫn chạy, nhưng không mở rộng được.
- **Đếm theo đầu phải của cặp:** mỗi cặp tốt có đúng một phần tử đứng sau (chỉ số `j`). Vậy khi đứng ở `j` với giá trị `x`, số cặp nhận `j` làm đầu phải chính là **số lần `x` đã xuất hiện trước đó**. Câu hỏi "đã gặp bao nhiêu lần?" lại là việc của **bảng băm đếm**.
- **Góc nhìn tổ hợp:** một giá trị xuất hiện `c` lần tạo ra `C(c, 2) = c(c − 1)/2` cặp. Cách đếm tích lũy ở trên thực chất là cộng dần `0 + 1 + ... + (c − 1)`, đúng bằng công thức này. Hai góc nhìn cho cùng đáp án, nhưng cách tích lũy chỉ cần **một lượt duyệt**.

### Kiến thức cần có trước

- Bảng băm đếm tần suất (như trong [1. Two Sum](#p0001)).
- Tổ hợp chập 2: số cách chọn 2 phần tử từ `c` phần tử là `c(c − 1)/2`.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 1, 1, 3]`:

```mermaid
flowchart LR
    A["x = 1: đã gặp 0<br/>cộng 0, đếm[1] = 1"] --> B["x = 2: đã gặp 0<br/>cộng 0"]
    B --> C["x = 3: đã gặp 0<br/>cộng 0"]
    C --> D["x = 1: đã gặp 1<br/>tổng = 1, đếm[1] = 2"]
    D --> E["x = 1: đã gặp 2<br/>tổng = 3, đếm[1] = 3"]
    E --> F["x = 3: đã gặp 1<br/>tổng = 4"]
    F --> R(["Đáp án 4"])
```

Kiểm tra bằng công thức: giá trị 1 xuất hiện 3 lần cho `3` cặp, giá trị 3 xuất hiện 2 lần cho `1` cặp, tổng `4`.

### Các bước giải

1. Tạo bảng băm `seen` (giá trị → số lần đã gặp) và `pairs = 0`.
2. Với mỗi phần tử `x`: cộng `seen[x]` (mặc định 0) vào `pairs`, rồi tăng `seen[x]` thêm 1.
3. Trả về `pairs`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử một lần tra và một lần cập nhật.
- **Bộ nhớ:** O(k), `k` là số giá trị khác nhau.

### Sau bài này bạn nên biết

- Mẫu **"đếm cặp theo đầu phải"**: cộng số phần tử phù hợp đã gặp trước đó. Mẫu này xuất hiện rất nhiều, chỉ khác điều kiện "phù hợp" (bằng nhau, tổng bằng k, hiệu chia hết...).
- **Thứ tự cộng rồi mới tăng** đảm bảo không ghép phần tử với chính nó.
- Khi đáp án có thể lớn (mảng dài, nhiều phần tử trùng), cần chú ý tràn số: `n = 10^5` phần tử giống nhau cho khoảng `5 · 10^9` cặp, vượt `int` 32 bit.

### Bài nâng cao gợi ý

- [1. Two Sum](#p0001): cùng ý tưởng tra bảng băm, nhưng điều kiện là "tổng bằng target".
- [1711. Count Good Meals](#p1711): đếm cặp có tổng là lũy thừa của 2; với mỗi phần tử thử mọi lũy thừa và tra bảng băm.
- [2364. Count Number of Bad Pairs](#p2364): biến đổi điều kiện về dạng `nums[i] − i` bằng nhau, rồi đếm phần bù.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](#p0914) (Array, Counting, Hash Table, Math)
- [1814. Count Nice Pairs in an Array](#p1814) (Array, Counting, Hash Table, Math)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Counting, Hash Table, Math)
- [2001. Number of Pairs of Interchangeable Rectangles](#p2001) (Array, Counting, Hash Table, Math)
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183) (Array, Counting, Hash Table, Math)
- [2364. Count Number of Bad Pairs](#p2364) (Array, Counting, Hash Table, Math)

---

## <a id="p1518"></a>1518. Water Bottles

**Độ khó:** Dễ · **Tag:** Math, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/water-bottles/) · [Lời giải 4 ngôn ngữ](../../easy/1518-water-bottles/)

### Bài toán hỏi gì

Bạn có một số chai nước đầy; cứ một số lượng cố định vỏ chai rỗng thì đổi được một chai đầy. Hỏi tổng cộng uống được bao nhiêu chai.

### Cách nghĩ

- **Mô phỏng trực tiếp:** uống hết, gom vỏ, đổi được bao nhiêu thì đổi, lại uống, lại gom vỏ... Câu hỏi duy nhất cần trả lời đúng là: **sau mỗi lần đổi, còn bao nhiêu vỏ?**
- **Bẫy hay gặp:** quên các vỏ **dư** sau khi đổi. Nếu có 15 vỏ và cần 4 vỏ cho một chai, ta đổi được 3 chai và còn dư 3 vỏ. Sau khi uống 3 chai mới, số vỏ là `3 + 3 = 6`, không phải 3.
- **Vì sao vòng lặp ngắn:** mỗi vòng số vỏ giảm xuống còn khoảng `1/numExchange` (cộng phần dư), nên chỉ có O(log n) vòng.
- **Góc nhìn toán học (tuỳ chọn):** mỗi lần đổi, bạn đưa `numExchange` vỏ và nhận lại một chai, mà chai đó sau khi uống lại thành một vỏ. Vậy mỗi lần đổi thực chất "tốn" `numExchange − 1` vỏ. Vì phải còn ít nhất một vỏ ở cuối, số lần đổi là `(numBottles − 1) / (numExchange − 1)` (chia nguyên). Công thức đẹp, nhưng mô phỏng thì dễ đúng và dễ giải thích hơn.

### Kiến thức cần có trước

- Phép chia nguyên và phép lấy dư.
- Vòng lặp `while` với điều kiện dừng rõ ràng.

### Ý tưởng và sơ đồ

Với `numBottles = 15`, `numExchange = 4`:

```mermaid
flowchart LR
    S["Uống 15<br/>vỏ = 15"] --> A["Đổi 15 / 4 = 3 chai<br/>dư 3, uống 3<br/>vỏ = 3 + 3 = 6, đã uống 18"]
    A --> B["Đổi 6 / 4 = 1 chai<br/>dư 2, uống 1<br/>vỏ = 2 + 1 = 3, đã uống 19"]
    B --> C{"3 < 4"}
    C --> R(["Đáp án 19"])
```

Vòng lặp tổng quát:

```mermaid
flowchart TD
    I["drunk = empty = numBottles"] --> Q{"empty >= numExchange?"}
    Q -- "Có" --> X["fresh = empty / numExchange<br/>drunk += fresh<br/>empty = empty % numExchange + fresh"]
    X --> Q
    Q -- "Không" --> R(["Trả về drunk"])
```

### Các bước giải

1. Gán `drunk = empty = numBottles`.
2. Khi `empty >= numExchange`: tính `fresh = empty / numExchange`, cộng vào `drunk`, cập nhật `empty = empty % numExchange + fresh`.
3. Trả về `drunk`.

### Độ phức tạp

- **Thời gian:** O(log n) vòng (cơ số `numExchange`).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi mô phỏng quá trình "đổi", luôn theo dõi **phần dư** mang sang vòng sau.
- Thử tìm **đại lượng bất biến** (mỗi lần đổi tốn `numExchange − 1` vỏ) để rút ra công thức đóng, nhưng kiểm tra lại bằng mô phỏng.
- Trường hợp biên: `numBottles < numExchange` thì không đổi được lần nào.

### Bài nâng cao gợi ý

- [3100. Water Bottles II](https://leetcode.com/problems/water-bottles-ii/): tỉ lệ đổi tăng sau mỗi lần đổi, nên công thức đóng không còn dùng được, phải mô phỏng.
- [1342. Number of Steps to Reduce a Number to Zero](05-toan-va-bit.md#p1342): một bài mô phỏng khác có số bước logarit.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation)
- [258. Add Digits](05-toan-va-bit.md#p0258) (Math, Simulation)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Math, Simulation)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Math, Simulation)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Math, Simulation)

---

## <a id="p1525"></a>1525. Number of Good Ways to Split a String

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Dynamic Programming, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-good-ways-to-split-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/1525-number-of-good-ways-to-split-a-string/)

### Bài toán hỏi gì

Cắt xâu thành hai phần khác rỗng (trái và phải). Đếm số vị trí cắt mà hai phần có **số chữ cái khác nhau** bằng nhau.

### Cách nghĩ

- **Ngây thơ:** với mỗi trong n − 1 vị trí cắt, dựng tập chữ cái của hai bên: O(n) mỗi lần, tổng O(n²). Với n tới 10⁵ thì quá chậm.
- **Quan sát:** khi dời vết cắt sang phải một ô, chỉ **một** ký tự chuyển từ bên phải sang bên trái. Hai đại lượng cần theo dõi thay đổi rất ít:
  - Bên trái chỉ **thêm** chữ: số chữ khác nhau tăng 1 khi chữ đó lần đầu xuất hiện bên trái.
  - Bên phải chỉ **bớt** chữ: số chữ khác nhau giảm 1 khi số lần còn lại của chữ đó về 0.
- Vậy giữ một mảng đếm 26 ô cho bên phải (khởi tạo bằng cả xâu) và một mảng đánh dấu cho bên trái, cập nhật O(1) mỗi bước. Đây là kỹ thuật "quét vết cắt" thay cho việc tính lại từ đầu.
- Cách tương đương: tính trước `leftDistinct[i]` và `rightDistinct[i]` bằng hai lượt tiền tố/hậu tố rồi so sánh. Cách quét một lượt gọn hơn.

### Kiến thức cần có trước

- Đếm tần suất ký tự bằng mảng 26 ô.
- Ý tưởng tiền tố/hậu tố: thông tin của nửa trái và nửa phải được cập nhật dần ([238. Product of Array Except Self](#p0238)).

### Ý tưởng và sơ đồ

Với `s = "aacaba"`, bên phải ban đầu có `a:4, b:1, c:1` (3 chữ khác nhau):

```mermaid
flowchart TD
    C1["Cắt sau 'a' (i=0)<br/>trái {a}=1, phải a:3,b,c = 3"] --> C2["Cắt sau 'a' (i=1)<br/>trái 1, phải a:2,b,c = 3"]
    C2 --> C3["Cắt sau 'c' (i=2)<br/>trái {a,c}=2, phải a:2,b = 2 ✔"]
    C3 --> C4["Cắt sau 'a' (i=3)<br/>trái 2, phải a:1,b = 2 ✔"]
    C4 --> C5["Cắt sau 'b' (i=4)<br/>trái {a,b,c}=3, phải a = 1"]
    C5 --> R(["Đáp án 2"])
```

Mỗi bước dời vết cắt chỉ làm đúng hai việc:

```mermaid
flowchart LR
    M["Ký tự k sang trái"] --> L{"k mới ở trái?"}
    L -- "Có" --> L1["leftDistinct += 1"]
    L -- "Không" --> R0["giữ nguyên"]
    M --> RR{"right[k] - 1 == 0?"}
    RR -- "Có" --> R1["rightDistinct -= 1"]
    RR -- "Không" --> R2["giữ nguyên"]
```

### Các bước giải

1. Đếm mọi ký tự vào `right`, đặt `rightDistinct` = số ô khác 0.
2. Với `i` từ 0 tới n − 2 (vết cắt nằm sau `s[i]`): nếu `s[i]` chưa có bên trái thì đánh dấu và tăng `leftDistinct`; giảm `right[s[i]]`, nếu về 0 thì giảm `rightDistinct`.
3. Nếu `leftDistinct == rightDistinct` thì tăng biến đếm.
4. Trả về biến đếm.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm và một lượt quét.
- **Bộ nhớ:** O(1), hai mảng 26 ô.

### Sau bài này bạn nên biết

- Mẫu **"quét vết cắt"**: khi xét mọi cách chia đôi, hãy cập nhật hai nửa từng bước thay vì tính lại.
- Số chữ khác nhau của bên trái không giảm, của bên phải không tăng; tính đơn điệu này còn cho phép tìm kiếm nhị phân vị trí cắt nếu cần.
- Bẫy: vết cắt chỉ đi tới n − 2, vì cả hai phần phải khác rỗng.

### Bài nâng cao gợi ý

- [1422. Maximum Score After Splitting a String](04-xu-ly-chuoi.md#p1422): quét vết cắt với hai bộ đếm trái/phải, bài dễ cùng dạng.
- [2780. Minimum Index of a Valid Split](#p2780): quét vết cắt, theo dõi tần suất phần tử trội ở hai bên.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): theo dõi tập ký tự khác nhau trong cửa sổ trượt, tư duy tương tự.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Bit Manipulation, Dynamic Programming, Hash Table, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Bit Manipulation, Dynamic Programming, Hash Table, String)
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1930. Unique Length-3 Palindromic Subsequences](02-hai-con-tro.md#p1930) (Bit Manipulation, Hash Table, Prefix Sum, String)

---

## <a id="p1528"></a>1528. Shuffle String

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/shuffle-string/) · [Lời giải 4 ngôn ngữ](../../easy/1528-shuffle-string/)

### Bài toán hỏi gì

Mỗi ký tự của `s` đi kèm vị trí mà nó phải đứng trong xâu kết quả (`indices` là một hoán vị). Hãy dựng xâu sau khi sắp lại.

### Cách nghĩ

- **Hiểu đúng chiều của mảng:** `indices[k]` cho biết ký tự `s[k]` **đi tới đâu**, không phải ô thứ k **lấy từ đâu**. Nhầm chiều là lỗi phổ biến nhất của bài này: viết `out[k] = s[indices[k]]` sẽ ra hoán vị ngược.
- Khi biết "đi tới đâu", cách tự nhiên là **rải (scatter)**: tạo bộ đệm rỗng rồi đặt `s[k]` vào ô `indices[k]`.
- **Chi phí ẩn:** xâu là bất biến trong Python, JS, C#. Ghép xâu từng ký tự có thể tốn O(n²). Dùng mảng ký tự rồi nối một lần ở cuối.
- Có cách làm tại chỗ bằng chu trình hoán vị (đổi chỗ cho tới khi mỗi phần tử về đúng vị trí), hữu ích khi cấm dùng thêm bộ nhớ, nhưng ở đây xâu bất biến nên bộ đệm O(n) là hợp lý.

### Kiến thức cần có trước

- Mảng, chỉ số, hoán vị.
- Xâu bất biến và cách dựng xâu hiệu quả (mảng ký tự, `join`, `new string(char[])`).

### Ý tưởng và sơ đồ

Với `s = "art"`, `indices = [1, 0, 2]`:

```mermaid
flowchart LR
    A["s[0] = 'a'"] -- "tới ô 1" --> O1["out[1] = 'a'"]
    R["s[1] = 'r'"] -- "tới ô 0" --> O0["out[0] = 'r'"]
    T["s[2] = 't'"] -- "tới ô 2" --> O2["out[2] = 't'"]
    O0 --> J(["Nối lại: 'rat'"])
    O1 --> J
    O2 --> J
```

Phân biệt hai cách đọc hoán vị:

```mermaid
flowchart TD
    Q{"indices[k] nghĩa là gì?"} -- "s[k] đi tới đâu (đúng)" --> S["out[indices[k]] = s[k]"]
    Q -- "ô k lấy từ đâu (sai ở bài này)" --> G["out[k] = s[indices[k]]"]
```

### Các bước giải

1. Tạo bộ đệm `out` có `len(s)` ô.
2. Với mỗi `k`: `out[indices[k]] = s[k]`.
3. Nối `out` thành xâu và trả về.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho bộ đệm (chính là kết quả).

### Sau bài này bạn nên biết

- Phân biệt **scatter** (`out[p[k]] = a[k]`) và **gather** (`out[k] = a[p[k]]`); hai cách cho hai hoán vị nghịch đảo của nhau.
- Dựng xâu bằng mảng ký tự rồi nối một lần thay vì cộng xâu liên tục.
- Ý tưởng "đưa mỗi phần tử về đúng vị trí của nó" là nền tảng của sắp xếp theo chu trình (cyclic sort).

### Bài nâng cao gợi ý

- [1470. Shuffle the Array](#p1470): một bài dễ khác về sắp lại phần tử theo quy luật chỉ số.
- [41. First Missing Positive](#p0041): đưa mỗi số về đúng ô của nó ngay tại chỗ, phiên bản khó của ý tưởng "về đúng vị trí".
- [442. Find All Duplicates in an Array](#p0442): dùng chính mảng làm bảng đánh dấu theo chỉ số.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](#p0014) (Array, String)
- [49. Group Anagrams](#p0049) (Array, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p1556"></a>1556. Thousand Separator

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/thousand-separator/) · [Lời giải 4 ngôn ngữ](../../easy/1556-thousand-separator/)

### Bài toán hỏi gì

Cho một số nguyên không âm, hãy viết nó ở dạng thập phân và chèn dấu chấm giữa các nhóm ba chữ số, tính nhóm **từ phải sang trái** (giống cách viết số tiền ở Việt Nam: `1.234.567`).

### Cách nghĩ

- **Ngây thơ:** duyệt chuỗi từ trái sang phải và đặt dấu chấm "sau mỗi ba chữ số". Cách này sai ngay với `1234` (sẽ ra `123.4`), vì các nhóm được **neo ở bên phải**, không phải bên trái.
- **Quan sát mấu chốt:** chỉ có **nhóm ngoài cùng bên trái** được phép ngắn hơn ba chữ số. Vậy hoặc ta cắt từ phải sang, hoặc ta tính trước độ dài nhóm đầu là `len % 3` (nếu bằng 0 thì là 3).
- Cắt từ phải là cách tự nhiên nhất: lặp lại "lấy ba ký tự cuối, bỏ chúng đi" cho đến khi còn không quá ba ký tự; phần còn lại chính là nhóm đầu.
- Đây là bài xử lý chuỗi thuần, nhưng nó dạy một thói quen quan trọng: **xác định điểm neo** của việc chia nhóm trước khi viết vòng lặp.

### Kiến thức cần có trước

- Chuyển số thành chuỗi và cắt chuỗi con (`slice`, `Substring`).
- Nối danh sách chuỗi bằng một ký tự phân cách (`join`).

### Ý tưởng và sơ đồ

Với `n = 1234567`, chuỗi là `"1234567"`, cắt từ phải:

```mermaid
flowchart LR
    S["'1234567'<br/>còn 7 ký tự"] --> A["cắt '567'<br/>còn '1234'"]
    A --> B["cắt '234'<br/>còn '1'"]
    B --> C["còn ≤ 3 ký tự:<br/>nhóm đầu '1'"]
    C --> R(["Đảo thứ tự và nối:<br/>'1.234.567'"])
```

Vòng lặp chỉ có một câu hỏi:

```mermaid
flowchart TD
    X["Chuỗi còn lại s"] --> Q{"len(s) > 3?"}
    Q -- "Có" --> CUT["Lưu 3 ký tự cuối<br/>bỏ chúng khỏi s"] --> X
    Q -- "Không" --> LAST["Lưu phần còn lại"] --> J(["Nối các nhóm<br/>từ trái sang bằng '.'"])
```

Trường hợp `n = 0` hay `n < 1000` tự động đúng: vòng lặp không chạy lần nào và kết quả là chính chuỗi số.

### Các bước giải

1. Đổi `n` thành chuỗi `s`.
2. Trong khi `s` còn hơn ba ký tự: lấy ba ký tự cuối làm một nhóm, bỏ chúng khỏi `s`.
3. Phần còn lại (1 đến 3 ký tự) là nhóm đầu.
4. Đảo danh sách nhóm về thứ tự từ trái sang phải và nối bằng `"."`.

### Độ phức tạp

- **Thời gian:** O(d), với d là số chữ số; mỗi chữ số được chép một lần.
- **Bộ nhớ:** O(d) cho kết quả.

### Sau bài này bạn nên biết

- Khi chia nhóm cố định, hãy hỏi **nhóm được neo ở đầu nào**; neo bên phải thì duyệt từ phải hoặc tính `len % 3` cho nhóm đầu.
- Đừng quên các trường hợp biên: số có đúng 3 chữ số (không có dấu chấm), số `0`, số có độ dài chia hết cho 3 (`100.000`).
- Thư viện thường có sẵn định dạng số (ví dụ `f"{n:,}"` trong Python rồi thay `,` bằng `.`), nhưng tự viết giúp hiểu rõ logic.

### Bài nâng cao gợi ý

- [273. Integer to English Words](04-xu-ly-chuoi.md#p0273): cũng tách số thành các nhóm ba chữ số từ phải, rồi đọc thành chữ.
- [12. Integer to Roman](#p0012): đổi số sang chữ số La Mã, một bài "chia số thành các phần" khác.
- [1694. Reformat Phone Number](04-xu-ly-chuoi.md#p1694): chia chuỗi chữ số thành nhóm, nhưng có luật đặc biệt cho nhóm cuối.
- [415. Add Strings](04-xu-ly-chuoi.md#p0415): xử lý số dưới dạng chuỗi từ phải sang trái, giống cách ta cắt nhóm ở đây.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String)
- [6. Zigzag Conversion](04-xu-ly-chuoi.md#p0006) (String)
- [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](#p0012) (String)

---

## <a id="p1557"></a>1557. Minimum Number of Vertices to Reach All Nodes

**Độ khó:** Trung bình · **Tag:** Graph Theory, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/) · [Lời giải 4 ngôn ngữ](../../medium/1557-minimum-number-of-vertices-to-reach-all-nodes/)

### Bài toán hỏi gì

Cho một đồ thị có hướng không chu trình (DAG) với `n` đỉnh, hãy chọn tập đỉnh xuất phát **nhỏ nhất** sao cho từ chúng đi theo cạnh có thể tới được mọi đỉnh. Tập này là duy nhất, trả về theo thứ tự nào cũng được.

### Cách nghĩ

- **Ngây thơ:** thử từng tập con, hoặc chạy DFS từ mỗi đỉnh để xem nó phủ được những gì rồi chọn tham lam. Tốn kém và khó chứng minh đúng.
- **Đặt câu hỏi ngược:** thay vì hỏi "đỉnh nào phủ được nhiều nhất", hãy hỏi "**đỉnh nào bắt buộc phải chọn**?". Một đỉnh không có cạnh nào đi vào (bậc vào bằng 0) thì không ai tới được nó, nên **bắt buộc** phải xuất phát từ chính nó.
- **Và chừng đó là đủ:** lấy một đỉnh `v` bất kỳ có bậc vào dương. Đi ngược theo một cạnh vào của `v`, rồi lại đi ngược tiếp... Vì đồ thị **không có chu trình**, đường đi ngược này không thể kéo dài mãi, nó phải dừng ở một đỉnh có bậc vào 0. Đỉnh đó tới được `v`.
- Vậy đáp án chính xác là **tập các đỉnh có bậc vào bằng 0**: vừa cần, vừa đủ. Không cần duyệt đồ thị gì cả, chỉ cần đếm.

### Kiến thức cần có trước

- Đồ thị có hướng, khái niệm **bậc vào** (in-degree) và **bậc ra**.
- DAG: đồ thị có hướng không chu trình; mọi DAG đều có ít nhất một đỉnh bậc vào 0 (nền tảng của sắp xếp tô pô).

### Ý tưởng và sơ đồ

Với `n = 6`, các cạnh `0→1, 0→2, 2→5, 3→4, 4→2`:

```mermaid
flowchart LR
    N0["0<br/>bậc vào 0"] --> N1["1"]
    N0 --> N2["2"]
    N2 --> N5["5"]
    N3["3<br/>bậc vào 0"] --> N4["4"]
    N4 --> N2
```

Chỉ có `0` và `3` không bị cạnh nào trỏ vào, nên đáp án là `[0, 3]`. Từ hai đỉnh này mọi đỉnh khác đều tới được.

Lập luận "đi ngược" cho một đỉnh bất kỳ, ví dụ đỉnh `5`:

```mermaid
flowchart RL
    V5["5: có cạnh vào"] -- "đi ngược" --> V2["2: có cạnh vào"]
    V2 -- "đi ngược" --> V4["4: có cạnh vào"]
    V4 -- "đi ngược" --> V3(["3: bậc vào 0<br/>dừng, 3 tới được 5"])
```

Không có chu trình nên mỗi bước đi ngược gặp một đỉnh mới, và sau tối đa `n` bước phải dừng.

### Các bước giải

1. Tạo mảng đánh dấu `hasIncoming` cỡ `n`, ban đầu toàn `false`.
2. Với mỗi cạnh `u → v`, đặt `hasIncoming[v] = true`.
3. Trả về mọi đỉnh `v` có `hasIncoming[v] == false`.

### Độ phức tạp

- **Thời gian:** O(n + e), một lượt qua các cạnh và một lượt qua các đỉnh.
- **Bộ nhớ:** O(n) cho mảng đánh dấu.

### Sau bài này bạn nên biết

- Với bài "chọn ít nhất", hãy tìm những phần tử **bắt buộc** trước; đôi khi chúng đã đủ.
- Trong DAG, **bậc vào 0** là "nguồn": mọi đỉnh đều tới được từ ít nhất một nguồn. Đây cũng là điểm khởi đầu của thuật toán Kahn (sắp xếp tô pô).
- Lập luận dựa trên **không có chu trình** rất mạnh: một chuỗi đi ngược (hay đi xuôi) luôn phải dừng.
- Nếu đồ thị **có** chu trình, kết quả này không còn đúng (cả một chu trình có thể không có đỉnh nguồn nào); khi đó cần gom thành phần liên thông mạnh.

### Bài nâng cao gợi ý

- [207. Course Schedule](14-do-thi-bfs-dfs.md#p0207): sắp xếp tô pô bắt đầu từ các đỉnh bậc vào 0 để phát hiện chu trình.
- [210. Course Schedule II](14-do-thi-bfs-dfs.md#p0210): in ra một thứ tự tô pô bằng thuật toán Kahn.
- [997. Find the Town Judge](#p0997): một bài khác chỉ cần đếm bậc vào và bậc ra.
- [1361. Validate Binary Tree Nodes](14-do-thi-bfs-dfs.md#p1361): dùng bậc vào để tìm gốc duy nhất của cây.

### Bài liên quan (cùng tag)

- [207. Course Schedule](14-do-thi-bfs-dfs.md#p0207) (Directed Acyclic Graph, Graph Theory)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Directed Acyclic Graph, Graph Theory)
- [797. All Paths From Source to Target](14-do-thi-bfs-dfs.md#p0797) (Directed Acyclic Graph, Graph Theory)
- [851. Loud and Rich](14-do-thi-bfs-dfs.md#p0851) (Directed Acyclic Graph, Graph Theory)
- [1203. Sort Items by Groups Respecting Dependencies](14-do-thi-bfs-dfs.md#p1203) (Directed Acyclic Graph, Graph Theory)
- [1494. Parallel Courses II](10-quy-hoach-dong.md#p1494) (Directed Acyclic Graph, Graph Theory)

---

## <a id="p1560"></a>1560. Most Visited Sector in a Circular Track

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/most-visited-sector-in-a-circular-track/) · [Lời giải 4 ngôn ngữ](../../easy/1560-most-visited-sector-in-a-circular-track/)

### Bài toán hỏi gì

Một đường chạy vòng tròn có `n` khu vực đánh số `1..n`. Người chạy luôn đi theo chiều số tăng (hết `n` thì quay về `1`) và lần lượt đi qua một dãy khu vực cho trước. Hãy liệt kê, theo thứ tự tăng dần, các khu vực được ghé qua **nhiều lần nhất**.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng bước, đếm số lần ghé mỗi khu vực rồi lấy max. Đúng, nhưng tốn thời gian tỉ lệ với tổng quãng đường (có thể là nhiều vòng).
- **Quan sát 1:** các điểm mốc ở giữa không quan trọng. Người chạy chỉ đơn giản **đi liên tục từ điểm đầu tới điểm cuối**, có thể vòng qua nhiều lần.
- **Quan sát 2:** mỗi **vòng trọn vẹn** cộng đúng một lượt ghé cho **mọi** khu vực, nên không làm thay đổi ai dẫn đầu. Bỏ hết các vòng trọn, chỉ còn đoạn đi từ `start` tới `finish` (tính cả hai đầu), và đó chính là các khu vực được ghé nhiều nhất.
- Còn lại chỉ là xử lý vòng tròn: nếu `start ≤ finish` thì là đoạn `start..finish`; ngược lại đoạn bị "gập" qua điểm `n → 1`, thành `1..finish` cộng `start..n`.

### Kiến thức cần có trước

- Duyệt mảng, đoạn liên tiếp trên vòng tròn (chỉ số quay vòng).
- Tư duy "loại bỏ phần đóng góp đều cho tất cả", thường gặp trong bài mô phỏng.

### Ý tưởng và sơ đồ

Với `n = 4`, dãy `[1, 3, 1, 2]`: người chạy đi `1 → 2 → 3 → 4 → 1 → 2`.

```mermaid
flowchart LR
    S1["1"] --> S2["2"] --> S3["3"] --> S4["4"] --> T1["1"] --> T2(["2<br/>điểm cuối"])
```

Đếm: khu vực 1 và 2 được ghé 2 lần, 3 và 4 chỉ 1 lần. Đúng bằng đoạn từ `start = 1` tới `finish = 2`: `[1, 2]`.

Quyết định chỉ dựa vào hai số:

```mermaid
flowchart TD
    A["start = rounds[0]<br/>finish = rounds[cuối]"] --> Q{"start <= finish?"}
    Q -- "Có" --> R1(["start, ..., finish"])
    Q -- "Không, đoạn vòng qua n" --> R2(["1, ..., finish<br/>rồi start, ..., n"])
```

Trường hợp thứ hai tự nhiên đã tăng dần vì `finish < start`.

### Các bước giải

1. Lấy `start = rounds[0]`, `finish = rounds[m]` (phần tử cuối).
2. Nếu `start ≤ finish`: trả về các số từ `start` tới `finish`.
3. Ngược lại: trả về các số từ `1` tới `finish`, nối với các số từ `start` tới `n`.

### Độ phức tạp

- **Thời gian:** O(n) để tạo kết quả; không cần mô phỏng.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy hỏi phần nào của quá trình **đóng góp đều** cho mọi phần tử; phần đó có thể bỏ đi.
- Đoạn trên vòng tròn khi `start > finish` tách thành **hai đoạn thẳng**; đây là mẹo chung cho mọi bài chỉ số quay vòng.
- Nếu đề hỏi số lần ghé chính xác của từng khu vực (không chỉ ai nhiều nhất), dùng **mảng hiệu** để cộng theo đoạn trong O(1) mỗi đoạn.

### Bài nâng cao gợi ý

- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): cộng theo đoạn bằng mảng hiệu, khi cần số đếm chính xác.
- [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109): một bài mảng hiệu kinh điển khác.
- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823): mô phỏng trên vòng tròn, có lời giải toán học gọn hơn mô phỏng.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Simulation)
- [495. Teemo Attacking](12-ma-tran-khoang-mo-phong.md#p0495) (Array, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Simulation)

---

## <a id="p1592"></a>1592. Rearrange Spaces Between Words

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/rearrange-spaces-between-words/) · [Lời giải 4 ngôn ngữ](../../easy/1592-rearrange-spaces-between-words/)

### Bài toán hỏi gì

Cho một chuỗi gồm các từ và dấu cách. Giữ nguyên thứ tự các từ và tổng số dấu cách, nhưng xếp lại sao cho mọi khoảng giữa hai từ liền nhau có số dấu cách bằng nhau và lớn nhất có thể; dấu cách thừa dồn hết về cuối chuỗi.

### Cách nghĩ

- **Ngây thơ:** cố gắng "dời" từng dấu cách trong chuỗi gốc. Rối và dễ sai.
- **Đặt câu hỏi đúng:** kết quả phụ thuộc vào những gì? Chỉ vào **danh sách từ** và **tổng số dấu cách**. Vị trí ban đầu của dấu cách không quan trọng.
- Với `w` từ thì có `w - 1` khoảng trống. Chia đều `spaces` dấu cách cho `w - 1` khoảng: mỗi khoảng được `spaces // (w - 1)`, phần dư `spaces % (w - 1)` đặt ở cuối. Đây đúng là phép chia lấy nguyên và lấy dư.
- **Trường hợp đặc biệt:** chỉ có một từ thì không có khoảng nào, chia cho `w - 1 = 0` sẽ lỗi. Khi đó mọi dấu cách đi về cuối.

### Kiến thức cần có trước

- Tách chuỗi thành các từ, bỏ qua phần rỗng khi có nhiều dấu cách liền nhau.
- Phép chia nguyên và phép lấy dư.
- Nối danh sách chuỗi bằng một chuỗi phân cách (`join`).

### Ý tưởng và sơ đồ

Ví dụ: chuỗi có 4 từ và 9 dấu cách. Có 3 khoảng, mỗi khoảng 9 // 3 = 3 dấu cách, dư 0.

```mermaid
flowchart LR
    A["Chuỗi gốc"] --> B["Đếm dấu cách: 9"]
    A --> C["Tách từ: 4 từ"]
    B --> D["gap = 9 // 3 = 3<br/>extra = 9 % 3 = 0"]
    C --> D
    D --> E(["Nối từ bằng 3 dấu cách<br/>thêm 0 dấu cách ở cuối"])
```

Quyết định duy nhất cần cẩn thận là trường hợp một từ:

```mermaid
flowchart TD
    S["w = số từ"] --> Q{"w == 1?"}
    Q -- "Có" --> ONE(["Từ đó + mọi dấu cách"])
    Q -- "Không" --> DIV["gap, extra = divmod(spaces, w - 1)"]
    DIV --> OUT(["join với gap dấu cách + extra dấu cách"])
```

### Các bước giải

1. Đếm số dấu cách trong chuỗi.
2. Tách chuỗi thành các từ không rỗng.
3. Nếu chỉ có một từ, trả về từ đó nối với toàn bộ dấu cách.
4. Ngược lại tính `gap` và `extra` bằng chia nguyên và lấy dư cho `w - 1`.
5. Nối các từ bằng `gap` dấu cách rồi thêm `extra` dấu cách ở cuối.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước đếm, tách, nối đều tuyến tính.
- **Bộ nhớ:** O(n) cho danh sách từ và chuỗi kết quả.

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy hỏi **"kết quả thực sự phụ thuộc vào đại lượng nào?"**; thường chỉ cần vài con số tổng hợp.
- Chia đều một tổng vào `k` ngăn: mỗi ngăn `total // k`, phần dư `total % k` đi đâu thì tùy đề.
- Luôn kiểm tra mẫu số bằng 0 (ở đây là trường hợp một từ).
- Ở JavaScript, `split(" ")` sinh ra chuỗi rỗng khi có dấu cách liền nhau; cần lọc bỏ. Python `split()` không đối số tự làm việc này.

### Bài nâng cao gợi ý

- [68. Text Justification](04-xu-ly-chuoi.md#p0068): căn đều văn bản theo độ rộng dòng, cùng ý chia đều dấu cách nhưng phần dư dồn về bên trái và phải xử lý nhiều dòng.
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): tách và đảo thứ tự từ, luyện kỹ năng xử lý dấu cách thừa.
- [58. Length of Last Word](04-xu-ly-chuoi.md#p0058): bài khởi động về tách từ và dấu cách cuối chuỗi.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String)
- [6. Zigzag Conversion](04-xu-ly-chuoi.md#p0006) (String)
- [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](#p0012) (String)

---

## <a id="p1598"></a>1598. Crawler Log Folder

**Độ khó:** Dễ · **Tag:** Array, String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/crawler-log-folder/) · [Lời giải 4 ngôn ngữ](../../easy/1598-crawler-log-folder/)

### Bài toán hỏi gì

Một chương trình ghi lại chuỗi thao tác thư mục, bắt đầu từ thư mục gốc: đi vào một thư mục con, đi lên thư mục cha (nếu đã ở gốc thì đứng yên), hoặc đứng yên tại chỗ. Sau khi thực hiện hết, cần bao nhiêu thao tác "đi lên" để trở về thư mục gốc?

### Cách nghĩ

- **Mô hình tự nhiên:** đường dẫn hiện tại là một **ngăn xếp** tên thư mục. Vào thư mục con thì đẩy tên vào, đi lên thì lấy ra, đứng yên thì không làm gì. Đáp án là kích thước ngăn xếp.
- **Câu hỏi tối giản:** ta có cần biết **tên** các thư mục không? Không. Đề chỉ hỏi độ sâu. Khi chỉ dùng kích thước của ngăn xếp, có thể thay cả ngăn xếp bằng **một biến đếm**.
- **Chi tiết cần cẩn thận:** đi lên khi đã ở gốc thì phải đứng yên, nên độ sâu không bao giờ âm: `depth = max(0, depth - 1)`.

### Kiến thức cần có trước

- So sánh chuỗi.
- Ngăn xếp và ý nghĩa của nó với đường dẫn thư mục ([71. Simplify Path](07-ngan-xep.md#p0071)).

### Ý tưởng và sơ đồ

Mỗi thao tác tác động lên `depth` như sau:

```mermaid
flowchart TD
    S["Đọc thao tác op"] --> Q1{"op == '../'?"}
    Q1 -- "Có" --> UP["depth = max(0, depth - 1)"]
    Q1 -- "Không" --> Q2{"op == './'?"}
    Q2 -- "Có" --> STAY["Giữ nguyên depth"]
    Q2 -- "Không" --> DOWN["depth += 1"]
```

Dò với dãy `d1/`, `d2/`, `../`, `d21/`, `./`:

```mermaid
flowchart LR
    A["Gốc<br/>depth 0"] -- "d1/" --> B["depth 1"]
    B -- "d2/" --> C["depth 2"]
    C -- "../" --> D["depth 1"]
    D -- "d21/" --> E["depth 2"]
    E -- "./" --> F(["depth 2: cần 2 lần đi lên"])
```

### Các bước giải

1. Đặt `depth = 0`.
2. Duyệt từng thao tác: `"../"` thì `depth = max(0, depth - 1)`; `"./"` thì bỏ qua; còn lại thì `depth += 1`.
3. Trả về `depth`.

### Độ phức tạp

- **Thời gian:** O(n) với n là số thao tác.
- **Bộ nhớ:** O(1), chỉ một biến đếm.

### Sau bài này bạn nên biết

- Khi chỉ cần **kích thước** của ngăn xếp, một biến đếm là đủ (giống kiểm tra ngoặc chỉ có một loại).
- Luôn xử lý **biên dưới**: thao tác "pop" trên ngăn xếp rỗng cần được định nghĩa rõ (ở đây là đứng yên).
- Thứ tự kiểm tra các trường hợp đặc biệt trước trường hợp chung giúp code gọn và ít lỗi.

### Bài nâng cao gợi ý

- [71. Simplify Path](07-ngan-xep.md#p0071): rút gọn đường dẫn Unix, cần ngăn xếp thật vì phải giữ tên thư mục.
- [20. Valid Parentheses](07-ngan-xep.md#p0020): ngăn xếp kiểm tra ngoặc, khi có nhiều loại ngoặc thì biến đếm không còn đủ.
- [844. Backspace String Compare](02-hai-con-tro.md#p0844): mô phỏng phím xóa, lại một bài "đẩy và lấy" có thể tối ưu bộ nhớ.
- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): ngăn xếp khử cặp ký tự liền kề.

### Bài liên quan (cùng tag)

- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Array, Stack, String)
- [14. Longest Common Prefix](#p0014) (Array, String)
- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Stack, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Stack, String)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Stack)
- [49. Group Anagrams](#p0049) (Array, String)

---

## <a id="p1604"></a>1604. Alert Using Same Key-Card Three or More Times in a One Hour Period

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/) · [Lời giải 4 ngôn ngữ](../../medium/1604-alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/)

### Bài toán hỏi gì

Có một nhật ký quẹt thẻ ra vào trong một ngày: mỗi dòng gồm tên nhân viên và giờ quẹt dạng `"HH:MM"`. Hãy trả về (theo thứ tự bảng chữ cái) tên những người đã quẹt thẻ từ ba lần trở lên trong một khoảng thời gian không quá một tiếng.

### Cách nghĩ

- **Ngây thơ:** với mỗi người, thử mọi bộ ba lần quẹt và kiểm tra lần muộn nhất trừ lần sớm nhất có ≤ 60 phút không. Một người có k lần quẹt thì tốn O(k³), quá chậm khi một người quẹt hàng nghìn lần.
- **Tách bài toán:** điều kiện chỉ liên quan tới *từng người riêng rẽ*, nên việc đầu tiên là **gom nhóm theo tên** bằng bảng băm. Giờ dạng chuỗi rất khó so sánh, vậy đổi luôn sang **số phút kể từ nửa đêm**.
- **Câu hỏi mở khóa:** nếu có ba lần quẹt nằm trong một giờ, thì sau khi sắp xếp, có phải ba lần **liên tiếp** nào đó cũng nằm trong một giờ không? Có. Giả sử ba lần đó ở vị trí `p < q < r` trong mảng đã sắp xếp với `t[r] - t[p] ≤ 60`. Khi đó `t[r] - t[r-2] ≤ t[r] - t[p] ≤ 60` vì `r - 2 ≥ p`. Các lần quẹt kẹp giữa chỉ làm khoảng cách ngắn lại.
- Vậy chỉ cần một vòng duyệt: với mỗi `i ≥ 2`, kiểm tra `t[i] - t[i-2] ≤ 60`. Đây là một **cửa sổ trượt cố định kích thước 3** trên dãy đã sắp xếp.

### Kiến thức cần có trước

- Bảng băm để gom nhóm theo khóa (giống ý gom nhóm trong [49. Group Anagrams](#p0049)).
- Sắp xếp mảng số và sắp xếp chuỗi theo thứ tự từ điển.
- Chuyển chuỗi giờ sang số: `HH * 60 + MM`.

### Ý tưởng và sơ đồ

Toàn bộ quy trình gồm ba pha: gom nhóm, sắp xếp từng nhóm, quét cửa sổ ba phần tử.

```mermaid
flowchart LR
    L["Nhật ký<br/>(tên, HH:MM)"] --> G["Gom theo tên<br/>đổi giờ ra phút"]
    G --> S["Sắp xếp phút<br/>của từng người"]
    S --> W{"Có i ≥ 2 mà<br/>t[i] - t[i-2] ≤ 60?"}
    W -- "Có" --> A["Thêm tên vào kết quả"]
    W -- "Không" --> N["Bỏ qua người này"]
    A --> R(["Sắp xếp tên, trả về"])
    N --> R
```

Ví dụ một người quẹt lúc `09:00, 10:30, 09:59, 10:00`. Đổi ra phút rồi sắp xếp: `540, 599, 600, 630`.

```mermaid
flowchart LR
    T0["540"] --- T1["599"] --- T2["600"] --- T3["630"]
    C1["i = 2: 600 - 540 = 60 ≤ 60<br/>→ báo động"]
    T2 -.-> C1
```

Lưu ý dấu **≤**: 10:00 và 11:00 vẫn được tính là "trong vòng một giờ".

### Các bước giải

1. Duyệt nhật ký, đổi mỗi giờ thành số phút và thêm vào danh sách của tên tương ứng trong bảng băm.
2. Với mỗi tên, sắp xếp danh sách phút.
3. Nếu tồn tại `i ≥ 2` với `t[i] - t[i-2] ≤ 60`, thêm tên vào kết quả.
4. Sắp xếp kết quả theo bảng chữ cái và trả về.

### Độ phức tạp

- **Thời gian:** O(n log n), chi phí chủ yếu là sắp xếp thời gian và danh sách tên.
- **Bộ nhớ:** O(n) cho bảng băm chứa các mốc thời gian.

### Sau bài này bạn nên biết

- **Chuẩn hóa dữ liệu trước khi xử lý:** giờ dạng chuỗi → số phút giúp so sánh và trừ trực tiếp.
- **"k phần tử trong một khoảng" trên dãy đã sắp xếp** quy về kiểm tra các phần tử cách nhau `k - 1` vị trí, không cần thử mọi tổ hợp.
- Cẩn thận biên: điều kiện là **≤ 60**, không phải < 60. Đầu ra phải **sắp xếp theo tên**, không theo thứ tự xuất hiện.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): luyện kỹ năng gom nhóm bằng bảng băm theo một khóa chuẩn hóa.
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220): cũng hỏi về các phần tử gần nhau cả về vị trí lẫn giá trị, cần cửa sổ trượt kèm cấu trúc dữ liệu.
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): cửa sổ trượt trên dãy số, nhưng phải trả lời câu hỏi "lớn nhất" cho mỗi cửa sổ.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): xử lý các sự kiện theo thời gian, đếm số chuyến đồng thời tại mỗi thời điểm.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, String)
- [692. Top K Frequent Words](#p0692) (Array, Hash Table, Sorting, String)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, Sorting, String)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Hash Table, Sorting, String)
- [792. Number of Matching Subsequences](#p0792) (Array, Hash Table, Sorting, String)

---

## <a id="p1636"></a>1636. Sort Array by Increasing Frequency

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-array-by-increasing-frequency/) · [Lời giải 4 ngôn ngữ](../../easy/1636-sort-array-by-increasing-frequency/)

### Bài toán hỏi gì

Sắp xếp lại một mảng số nguyên sao cho giá trị xuất hiện **ít lần hơn** đứng trước; nếu hai giá trị xuất hiện số lần bằng nhau thì giá trị **lớn hơn** đứng trước.

### Cách nghĩ

- Thứ tự mong muốn phụ thuộc vào một đại lượng **không nằm sẵn trong phần tử**: tần suất. Vậy trước hết phải tính tần suất bằng bảng băm, sau đó mới sắp xếp được.
- Đây là bài **sắp xếp theo khóa ghép**: khóa chính là tần suất (tăng dần), khóa phụ là giá trị (giảm dần). Cách gọn nhất là dùng bộ khóa `(tần_suất, -giá_trị)`; đổi dấu giá trị để biến "giảm dần" thành "tăng dần".
- Tại sao các giá trị bằng nhau tự đứng cạnh nhau? Vì chúng có **cả hai khóa giống hệt nhau**, và mọi giá trị khác đều khác ít nhất một khóa, nên không chen vào giữa được.
- Với miền giá trị nhỏ có thể dùng sắp xếp đếm, nhưng n nhỏ nên một phép sắp xếp thông thường là đủ và rõ ràng nhất.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm (`Counter`, `Map`, `Dictionary`).
- Sắp xếp với hàm so sánh hoặc hàm khóa tùy chỉnh; khóa ghép nhiều tầng.

### Ý tưởng và sơ đồ

Với mảng `[2, 3, 1, 3, 2]`: tần suất là `1 → 1`, `2 → 2`, `3 → 2`.

```mermaid
flowchart LR
    A["[2, 3, 1, 3, 2]"] --> B["Đếm: 1→1, 2→2, 3→2"]
    B --> C["Khóa (tần suất, -giá trị):<br/>1: (1, -1)<br/>3: (2, -3)<br/>2: (2, -2)"]
    C --> D(["[1, 3, 3, 2, 2]"])
```

Hàm so sánh hai phần tử `a`, `b`:

```mermaid
flowchart TD
    Q{"freq[a] khác freq[b]?"} -- "Có" --> F["Tần suất nhỏ hơn đứng trước"]
    Q -- "Không" --> V["Giá trị lớn hơn đứng trước"]
```

### Các bước giải

1. Đếm số lần xuất hiện của từng giá trị.
2. Sắp xếp mảng theo khóa `(tần_suất, -giá_trị)` (hoặc so sánh tần suất trước, hòa thì so giá trị theo chiều giảm).
3. Trả về mảng đã sắp.

### Độ phức tạp

- **Thời gian:** O(n log n) cho phép sắp xếp; đếm tần suất O(n).
- **Bộ nhớ:** O(n) cho bảng tần suất và bản sao đã sắp.

### Sau bài này bạn nên biết

- Mẫu **"đếm trước, sắp sau"**: khi tiêu chí sắp xếp phụ thuộc vào thống kê của cả mảng, hãy tính thống kê đó trước.
- Khóa ghép và mẹo **đổi dấu** để đảo chiều một khóa số. Với chuỗi không đổi dấu được, hãy dùng hàm so sánh.
- Trong JavaScript, `a - b || b - a` là cách viết gọn so sánh nhiều tầng: vế đầu bằng 0 thì mới xét vế sau.
- Trong C#, `OrderBy(...).ThenByDescending(...)` diễn đạt đúng ý này và là sắp xếp ổn định.

### Bài nâng cao gợi ý

- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): cùng ý tưởng trên ký tự, theo tần suất giảm dần.
- [347. Top K Frequent Elements](#p0347): chỉ cần k phần tử nhiều nhất, dùng heap hoặc bucket sort để nhanh hơn O(n log n).
- [1122. Relative Sort Array](17-sap-xep-heap-chia-de-tri.md#p1122): sắp xếp theo thứ tự do một mảng khác quy định, cũng là khóa tùy chỉnh.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Hash Table, Sorting)

---

## <a id="p1640"></a>1640. Check Array Formation Through Concatenation

**Độ khó:** Dễ · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/check-array-formation-through-concatenation/) · [Lời giải 4 ngôn ngữ](../../easy/1640-check-array-formation-through-concatenation/)

### Bài toán hỏi gì

Mọi số nguyên trong đề đều khác nhau. Hỏi có thể tạo ra mảng đích bằng cách nối các mảnh (mỗi mảnh là một dãy số) theo một thứ tự nào đó hay không, với điều kiện không được đảo thứ tự các số **bên trong** một mảnh.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị của các mảnh rồi nối lại so sánh. Có p! hoán vị, quá chậm, và nghe giống bài quay lui kiểu Word Break.
- **Câu hỏi mở khóa:** tại vị trí hiện tại của mảng đích, có bao nhiêu mảnh **có thể** bắt đầu ở đây? Vì mọi giá trị khác nhau, số `arr[i]` là phần tử đầu của **nhiều nhất một** mảnh. Không bao giờ có lựa chọn, nên không cần quay lui.
- Vậy chỉ cần tra "mảnh nào bắt đầu bằng `arr[i]`" thật nhanh, đó là việc của bảng băm từ phần tử đầu tới mảnh. Tìm được thì so khớp cả mảnh rồi nhảy qua; không tìm được hoặc lệch giữa chừng thì trả về sai.
- Mảnh có số đúng nhưng sai thứ tự (ví dụ mảnh `[16, 18, 49]` cho đích `[49, 18, 16]`) bị loại ngay ở bước tra phần tử đầu.

### Kiến thức cần có trước

- Bảng băm tra cứu O(1), như [1. Two Sum](#p0001).
- Duyệt mảng bằng chỉ số tự quản lý (nhảy nhiều bước một lần).

### Ý tưởng và sơ đồ

Với đích `[91, 4, 64, 78]` và các mảnh `[78]`, `[4, 64]`, `[91]`:

```mermaid
flowchart LR
    M["Bảng: 78 → [78]<br/>4 → [4, 64]<br/>91 → [91]"] --> A["i = 0: 91 → [91] khớp<br/>i = 1"]
    A --> B["i = 1: 4 → [4, 64] khớp<br/>i = 3"]
    B --> C["i = 3: 78 → [78] khớp<br/>i = 4"]
    C --> R(["Hết mảng: true"])
```

```mermaid
flowchart TD
    S["Đứng ở arr[i]"] --> Q{"Có mảnh bắt đầu bằng arr[i]?"}
    Q -- "Không" --> F(["false"])
    Q -- "Có" --> K{"Cả mảnh khớp với arr[i..]?"}
    K -- "Không" --> F
    K -- "Có" --> J["i += độ dài mảnh"]
    J --> E{"i = n?"}
    E -- "Có" --> T(["true"])
    E -- "Chưa" --> S
```

### Các bước giải

1. Tạo bảng băm: phần tử đầu của mỗi mảnh → mảnh đó.
2. Đặt `i = 0`. Khi `i < n`: tra `arr[i]` trong bảng; không có thì trả về sai.
3. So từng phần tử của mảnh với `arr[i]`, `arr[i+1]`, ...; lệch thì trả về sai, khớp thì tăng `i`.
4. Ra khỏi vòng lặp nghĩa là đã ghép xong, trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử của mảng đích được so đúng một lần.
- **Bộ nhớ:** O(p) cho bảng băm theo số mảnh.

### Sau bài này bạn nên biết

- Ràng buộc **"các giá trị khác nhau"** thường là chìa khóa: nó biến bài tìm kiếm có nhiều lựa chọn thành bài không có lựa chọn.
- Khi mỗi bước chỉ có một khả năng, thuật toán tham lam một lượt là đủ; quay lui chỉ cần khi có nhánh.
- Khi tự tăng chỉ số trong vòng lặp con, nhớ kiểm tra không vượt quá cuối mảng.
- Nếu bỏ điều kiện khác nhau (mảnh có thể trùng phần đầu), bài trở thành dạng Word Break cần quy hoạch động.

### Bài nâng cao gợi ý

- [139. Word Break](10-quy-hoach-dong.md#p0139): Word Break, phiên bản có nhiều lựa chọn tại mỗi vị trí, cần quy hoạch động.
- [1662. Check If Two String Arrays are Equivalent](#p1662): so sánh hai cách nối các mảnh xâu.
- [1. Two Sum](#p0001): bài nhập môn về tra cứu bằng bảng băm.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p1652"></a>1652. Defuse the Bomb

**Độ khó:** Dễ · **Tag:** Array, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/defuse-the-bomb/) · [Lời giải 4 ngôn ngữ](../../easy/1652-defuse-the-bomb/)

### Bài toán hỏi gì

Cho một mảng vòng và số `k`. Thay đồng thời mỗi phần tử bằng tổng của `k` phần tử ngay sau nó (nếu `k > 0`), tổng của `|k|` phần tử ngay trước nó (nếu `k < 0`), hoặc bằng 0 (nếu `k = 0`).

### Cách nghĩ

- **Ngây thơ:** với mỗi chỉ số, cộng lại `|k|` phần tử, O(n · |k|). Với giới hạn nhỏ thì vẫn chạy, nhưng đây là dịp tốt để luyện cửa sổ trượt.
- **Quan sát:** mọi chỉ số dùng một cửa sổ **cùng độ dài** và **cùng độ lệch** so với chính nó. Khi đi từ `i` sang `i + 1`, cửa sổ chỉ dịch đúng một ô: một phần tử rời khỏi bên trái, một phần tử vào bên phải.
- Vậy chỉ cần tính tổng cửa sổ cho chỉ số 0, rồi mỗi bước "trừ một, cộng một".
- **Mảng vòng:** thay vì nối đôi mảng, dùng chỉ số `% n`. Cửa sổ của chỉ số 0 là các vị trí `1..k` khi `k > 0`, và `n + k .. n - 1` khi `k < 0`. Hai trường hợp khác nhau chỉ ở **điểm bắt đầu**, phần trượt giống hệt nhau.

### Kiến thức cần có trước

- Cửa sổ trượt độ dài cố định: [643. Maximum Average Subarray I](03-cua-so-truot.md#p0643).
- Chỉ số vòng bằng phép chia lấy dư.

### Ý tưởng và sơ đồ

Với `code = [5, 7, 1, 4]`, `k = 3`:

```mermaid
flowchart LR
    A["i = 0: cửa sổ vị trí 1, 2, 3<br/>7 + 1 + 4 = 12"] --> B["i = 1: bỏ vị trí 1 (7), thêm vị trí 4 % 4 = 0 (5)<br/>12 - 7 + 5 = 10"]
    B --> C["i = 2: bỏ 1, thêm 7<br/>10 - 1 + 7 = 16"]
    C --> D["i = 3: bỏ 4, thêm 1<br/>16 - 4 + 1 = 13"]
    D --> R(["[12, 10, 16, 13]"])
```

Chọn cửa sổ ban đầu theo dấu của `k`:

```mermaid
flowchart TD
    K{"k?"} -- "k = 0" --> Z(["Trả về toàn số 0"])
    K -- "k > 0" --> P["start = 1, end = k"]
    K -- "k < 0" --> N["start = n + k, end = n - 1"]
    P --> S["Tính tổng cửa sổ rồi trượt n lần<br/>trừ code[start % n], cộng code[(end + 1) % n]"]
    N --> S
```

### Các bước giải

1. Nếu `k = 0`, trả về mảng toàn 0.
2. Đặt `start`, `end` theo dấu của `k`; tính `window` là tổng `code[j % n]` với `j` từ `start` tới `end`.
3. Với `i` từ 0 tới `n - 1`: ghi `res[i] = window`; trừ `code[start % n]`; tăng `start`, `end`; cộng `code[end % n]`.
4. Trả về `res`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước trượt O(1).
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Khi mọi chỉ số dùng cửa sổ cùng hình dạng, nghĩ ngay tới **cửa sổ trượt**: trừ phần tử ra, cộng phần tử vào.
- Mảng vòng xử lý gọn bằng `% n`, không cần sao chép mảng.
- Ghi kết quả vào **mảng mới**: đề yêu cầu thay "đồng thời", sửa tại chỗ sẽ làm sai các ô sau.

### Bài nâng cao gợi ý

- [643. Maximum Average Subarray I](03-cua-so-truot.md#p0643): cửa sổ trượt độ dài cố định cơ bản.
- [1423. Maximum Points You Can Obtain from Cards](03-cua-so-truot.md#p1423): cửa sổ "quấn vòng" qua hai đầu mảng.
- [503. Next Greater Element II](07-ngan-xep.md#p0503): một bài khác trên mảng vòng, dùng chỉ số `% n`.

### Bài liên quan (cùng tag)

- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Sliding Window)
- [219. Contains Duplicate II](#p0219) (Array, Sliding Window)
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220) (Array, Sliding Window)
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Sliding Window)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Sliding Window)
- [480. Sliding Window Median](03-cua-so-truot.md#p0480) (Array, Sliding Window)

---

## <a id="p1657"></a>1657. Determine if Two Strings Are Close

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/determine-if-two-strings-are-close/) · [Lời giải 4 ngôn ngữ](../../medium/1657-determine-if-two-strings-are-close/)

### Bài toán hỏi gì

Có hai phép biến đổi trên một chuỗi: đổi chỗ hai ký tự bất kỳ, hoặc chọn hai chữ cái đang có mặt rồi đổi **toàn bộ** lần xuất hiện của chữ này thành chữ kia và ngược lại. Hỏi có thể biến chuỗi thứ nhất thành chuỗi thứ hai bằng các phép này không.

### Cách nghĩ

- **Ngây thơ:** thử tìm kiếm (BFS) qua mọi chuỗi có thể đạt được. Không gian trạng thái bùng nổ, hoàn toàn không khả thi.
- **Câu hỏi đúng: phép biến đổi giữ nguyên điều gì?** Đây là cách nghĩ về **bất biến** (invariant), rất mạnh cho các bài "có biến được A thành B không".
  - Phép đổi chỗ: thứ tự không còn quan trọng, chỉ còn **số lần xuất hiện** của mỗi chữ.
  - Phép đổi chữ hàng loạt: hoán đổi tần suất của hai chữ đang có mặt. Lặp lại nhiều lần thì có thể **hoán vị tùy ý** các tần suất giữa những chữ có mặt.
  - Nhưng không phép nào **thêm** một chữ mới hay **xóa hẳn** một chữ.
- Vậy hai bất biến là: **tập chữ cái** xuất hiện, và **đa tập các tần suất**. Ngược lại, khi hai bất biến này khớp, ta luôn dựng được cách biến đổi (đổi chữ để khớp tần suất, rồi đổi chỗ để khớp thứ tự). Bất biến đủ để kết luận.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử.
- Sắp xếp để so sánh hai đa tập.
- Bài đếm chữ cơ bản: [242. Valid Anagram](#p0242).

### Ý tưởng và sơ đồ

Ví dụ `word1 = "cabbba"` và `word2 = "abbccc"`:

```mermaid
flowchart LR
    W1["word1: a=2, b=3, c=1"] --> S1["tập chữ {a, b, c}<br/>tần suất sắp xếp [1, 2, 3]"]
    W2["word2: a=1, b=2, c=3"] --> S2["tập chữ {a, b, c}<br/>tần suất sắp xếp [1, 2, 3]"]
    S1 --> C{"cả hai khớp?"}
    S2 --> C
    C -- "Có" --> T(["true"])
```

Quy trình quyết định:

```mermaid
flowchart TD
    A{"độ dài bằng nhau?"} -- "Không" --> F(["false"])
    A -- "Có" --> B["đếm 26 chữ cho mỗi chuỗi"]
    B --> C{"mỗi chữ có mặt ở cả hai<br/>hoặc vắng ở cả hai?"}
    C -- "Không" --> F
    C -- "Có" --> D{"hai mảng tần suất<br/>sau khi sắp xếp bằng nhau?"}
    D -- "Không" --> F
    D -- "Có" --> T(["true"])
```

Ví dụ phản: `"aab"` và `"bbc"` có cùng tần suất [1, 2] nhưng chữ `a` chỉ có ở chuỗi đầu, chữ `c` chỉ có ở chuỗi sau, nên câu trả lời là false.

### Các bước giải

1. Nếu độ dài khác nhau, trả về false.
2. Đếm tần suất từng chữ của hai chuỗi vào hai mảng 26 ô.
3. Với mỗi chữ: nếu có mặt ở một chuỗi mà vắng ở chuỗi kia, trả về false.
4. Sắp xếp hai mảng tần suất và so sánh từng phần tử.

### Độ phức tạp

- **Thời gian:** O(n), sắp xếp chỉ trên 26 phần tử nên là hằng số.
- **Bộ nhớ:** O(1), hai mảng 26 ô.

### Sau bài này bạn nên biết

- Với bài "biến A thành B được không", hãy tìm **bất biến** của các phép biến đổi, rồi kiểm tra bất biến đó có **đủ** (không chỉ cần) hay không.
- So sánh **đa tập** bằng cách sắp xếp hoặc đếm "tần suất của tần suất".
- Đừng quên điều kiện tập chữ: chỉ so tần suất là thiếu, đó là lỗi hay gặp.

### Bài nâng cao gợi ý

- [205. Isomorphic Strings](#p0205): một dạng ánh xạ chữ sang chữ khác, nhưng phải giữ nguyên vị trí.
- [890. Find and Replace Pattern](#p0890): kiểm tra song ánh giữa chữ cái của mẫu và của từ.
- [1347. Minimum Number of Steps to Make Two Strings Anagram](#p1347): từ "có biến được không" chuyển sang "cần ít nhất bao nhiêu bước", vẫn dựa trên đếm tần suất.

### Bài liên quan (cùng tag)

- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, Sorting, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, Sorting, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, Sorting, String)
- [1366. Rank Teams by Votes](#p1366) (Counting, Hash Table, Sorting, String)
- [49. Group Anagrams](#p0049) (Hash Table, Sorting, String)
- [169. Majority Element](#p0169) (Counting, Hash Table, Sorting)

---

## <a id="p1662"></a>1662. Check If Two String Arrays are Equivalent

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/) · [Lời giải 4 ngôn ngữ](../../easy/1662-check-if-two-string-arrays-are-equivalent/)

### Bài toán hỏi gì

Cho hai danh sách chuỗi. Hỏi nếu nối các chuỗi trong mỗi danh sách lại theo thứ tự, ta có được hai chuỗi giống hệt nhau không.

### Cách nghĩ

- **Ngây thơ:** nối từng danh sách thành một chuỗi rồi so sánh. Hoàn toàn đúng và đủ nhanh ở bài dễ này, nhưng tốn O(tổng độ dài) bộ nhớ để sao chép.
- **Câu hỏi để luyện tư duy:** có cần dựng chuỗi nối thật không, hay chỉ cần "đi" trên nó? Một chuỗi nối có thể được duyệt bằng một **con trỏ hai cấp**: (chỉ số từ, chỉ số ký tự trong từ).
- Dùng hai con trỏ như thế, tiến song song từng ký tự. Khi một con trỏ đi hết một từ, nó nhảy sang đầu từ kế tiếp. Ngay khi gặp ký tự khác nhau thì dừng sớm.
- Kết thúc: hai chuỗi bằng nhau khi và chỉ khi **cả hai con trỏ cùng đi hết** một lúc. Nếu một bên hết trước, độ dài khác nhau.
- Kỹ thuật này hữu ích khi dữ liệu lớn hoặc ở dạng dòng (stream), nơi việc ghép trước là tốn kém hoặc không thể.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số.
- Mẫu hai con trỏ trên hai dãy song song (như trộn hai mảng đã sắp xếp, [88. Merge Sorted Array](02-hai-con-tro.md#p0088)).

### Ý tưởng và sơ đồ

Ví dụ `word1 = ["ab", "c"]`, `word2 = ["a", "bc"]`:

```mermaid
flowchart LR
    S1["(0,0)='a' vs (0,0)='a'"] --> S2["(0,1)='b' vs (1,0)='b'"]
    S2 --> S3["(1,0)='c' vs (1,1)='c'"]
    S3 --> D["cả hai con trỏ đều đi hết"]
    D --> T(["true"])
```

Luật di chuyển một con trỏ:

```mermaid
flowchart TD
    A["so ký tự hiện tại của hai bên"] --> Q{"giống nhau?"}
    Q -- "Không" --> F(["false"])
    Q -- "Có" --> M["tăng chỉ số ký tự"]
    M --> W{"đã hết từ hiện tại?"}
    W -- "Có" --> N["sang từ kế tiếp, ký tự 0"] --> C{"còn ký tự ở cả hai bên?"}
    W -- "Không" --> C
    C -- "Có" --> A
    C -- "Không" --> E{"cả hai cùng hết?"}
    E -- "Có" --> T(["true"])
    E -- "Không" --> F
```

### Các bước giải

1. Đặt `(i, a) = (0, 0)` cho danh sách thứ nhất và `(j, b) = (0, 0)` cho danh sách thứ hai.
2. Trong khi `i` và `j` còn trong phạm vi: so `word1[i][a]` với `word2[j][b]`; khác thì trả về false.
3. Tăng `a`; nếu `a` bằng độ dài `word1[i]` thì `i++`, `a = 0`. Làm tương tự với `b`, `j`.
4. Trả về true khi và chỉ khi `i` và `j` đều đã đi hết danh sách.

### Độ phức tạp

- **Thời gian:** O(tổng số ký tự).
- **Bộ nhớ:** O(1) ngoài dữ liệu vào.

### Sau bài này bạn nên biết

- Một chuỗi "ảo" ghép từ nhiều mảnh có thể duyệt bằng **con trỏ hai cấp**, không cần dựng ra.
- Đừng quên kiểm tra **kết thúc cùng lúc**: `["abc"]` so với `["ab"]` khớp mọi ký tự đã so nhưng vẫn khác nhau.
- Khi đề cho phép mảnh rỗng (bài này không có), vòng nhảy từ phải là `while` chứ không phải `if` để bỏ qua các từ rỗng liên tiếp.

### Bài nâng cao gợi ý

- [1768. Merge Strings Alternately](04-xu-ly-chuoi.md#p1768): cũng hai con trỏ trên hai chuỗi, xử lý phần dư khi một bên hết trước.
- [844. Backspace String Compare](02-hai-con-tro.md#p0844): so sánh hai chuỗi "ảo" sau khi xử lý ký tự xóa, bằng hai con trỏ đi ngược, O(1) bộ nhớ.
- [165. Compare Version Numbers](02-hai-con-tro.md#p0165): so sánh hai chuỗi phiên bản theo từng mảnh, cũng là duyệt song song có điều kiện dừng khác nhau.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](#p0014) (Array, String)
- [49. Group Anagrams](#p0049) (Array, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p1672"></a>1672. Richest Customer Wealth

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/richest-customer-wealth/) · [Lời giải 4 ngôn ngữ](../../easy/1672-richest-customer-wealth/)

### Bài toán hỏi gì

Có một bảng số: mỗi hàng là một khách hàng, mỗi ô là số tiền khách đó gửi ở một ngân hàng. Tài sản của khách là tổng cả hàng. Hãy cho biết tài sản lớn nhất.

### Cách nghĩ

- Định nghĩa đã chỉ thẳng lời giải: tài sản = **tổng một hàng**. Câu hỏi chỉ còn là "hàng nào có tổng lớn nhất".
- Không có lối tắt: bất kỳ ô nào chưa đọc cũng có thể là ô làm thay đổi đáp án, nên phải đọc mọi ô một lần. Vì vậy O(m · n) đã là tối ưu.
- Bài này luyện một mẫu rất hay gặp: **gộp từng nhóm thành một số (tổng), rồi lấy cực trị trên các số đó**, tất cả trong một lượt duyệt, không cần lưu mảng tổng trung gian.

### Kiến thức cần có trước

- Mảng hai chiều và vòng lặp lồng nhau.
- Mẫu "giữ giá trị lớn nhất đến hiện tại" khi duyệt.

### Ý tưởng và sơ đồ

Với bảng `[[1, 5], [7, 3], [3, 5]]`:

```mermaid
flowchart LR
    R0["Hàng 0: 1 + 5 = 6"] --> M0["best = 6"]
    M0 --> R1["Hàng 1: 7 + 3 = 10"] --> M1["best = 10"]
    M1 --> R2["Hàng 2: 3 + 5 = 8"] --> M2["best vẫn 10"]
    M2 --> OUT(["Trả về 10"])
```

Mỗi hàng chỉ cần một biến `total` tạm; sau khi cộng xong thì so với `best` và bỏ đi.

### Các bước giải

1. Đặt `best = 0` (mọi số tiền đều dương nên tổng luôn ≥ 1).
2. Với mỗi hàng, cộng các ô vào `total`.
3. Cập nhật `best = max(best, total)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(m · n): mỗi ô được cộng đúng một lần.
- **Bộ nhớ:** O(1): chỉ hai biến `total` và `best`.

### Sau bài này bạn nên biết

- Mẫu **"gộp rồi lấy cực trị"**: tính một đại lượng cho từng nhóm, giữ cực trị trên đường đi.
- Khởi tạo `best` phải an toàn: ở đây 0 được vì số tiền dương; nếu dữ liệu có thể âm thì khởi tạo bằng tổng hàng đầu tiên hoặc âm vô cùng.
- Trong Python, `max(sum(row) for row in accounts)` viết gọn cùng ý; trong C# chú ý tổng có thể vượt `int` ở bài khác, khi đó dùng `long`.

### Bài nâng cao gợi ý

- [1572. Matrix Diagonal Sum](12-ma-tran-khoang-mo-phong.md#p1572): cũng duyệt ma trận để cộng, nhưng chỉ trên hai đường chéo và tránh cộng trùng ô giữa.
- [1480. Running Sum of 1d Array](#p1480): tổng cộng dồn, bước đầu tiên tới kỹ thuật tổng tiền tố.
- [1351. Count Negative Numbers in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p1351): ma trận có thứ tự cho phép không cần đọc mọi ô.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Matrix)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Matrix)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p1679"></a>1679. Max Number of K-Sum Pairs

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/max-number-of-k-sum-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/1679-max-number-of-k-sum-pairs/)

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k`. Mỗi lần ta được rút ra hai phần tử có tổng bằng `k`. Hỏi rút được nhiều nhất bao nhiêu lần.

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử, quét cả mảng tìm bạn ghép chưa dùng: O(n²). Còn có một nỗi lo: ghép "tham lam" như vậy liệu có làm lỡ một cách ghép tốt hơn?
- **Câu hỏi then chốt:** giá trị `x` chỉ có thể ghép với đúng một giá trị là `k - x`. Vậy các giá trị chia thành những "cặp lớp" độc lập `{x, k - x}`, lớp này không tranh giành gì với lớp khác. Trong một lớp, số cặp tối đa hiển nhiên là `min(đếm[x], đếm[k - x])` (hoặc `đếm[x] / 2` khi `x = k - x`).
- Từ đó thấy ghép tham lam **không bao giờ sai**: cứ gặp bạn đang chờ là ghép ngay, kết quả vẫn đạt đúng con số tối đa của từng lớp.
- Câu hỏi "giá trị `k - x` có đang chờ không?" là câu hỏi của **bảng băm**, giống hệt mẫu "phần bù" của [1. Two Sum](#p0001). Khác biệt duy nhất: ở đây phải **đếm số bản sao** đang chờ, vì một giá trị có thể lặp lại và mỗi bản chỉ dùng một lần.
- Cách thay thế: sắp xếp rồi dùng hai con trỏ từ hai đầu như [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167), tốn O(n log n) nhưng O(1) bộ nhớ.

### Kiến thức cần có trước

- Bảng băm đếm tần suất (`dict`, `Map`, `Dictionary`).
- Mẫu "phần bù" trong [1. Two Sum](#p0001).
- Hai con trỏ trên mảng đã sắp xếp ([167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167)), để hiểu lời giải thay thế.

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 1, 3, 4, 3]`, `k = 6`:

```mermaid
flowchart LR
    S["waiting = {}"] --> A["x = 3, cần 3: không có<br/>waiting = {3: 1}"]
    A --> B["x = 1, cần 5: không có<br/>waiting = {3: 1, 1: 1}"]
    B --> C["x = 3, cần 3: có!<br/>ops = 1, waiting = {3: 0, 1: 1}"]
    C --> D["x = 4, cần 2: không có<br/>thêm 4"]
    D --> E["x = 3, cần 3: đã hết<br/>waiting[3] = 1"]
    E --> R(["Trả về 1"])
```

Quy tắc ở mỗi phần tử:

```mermaid
flowchart TD
    X["Lấy x"] --> Q{"waiting[k - x] > 0?"}
    Q -- "Có" --> P["waiting[k - x] -= 1<br/>ops += 1"]
    Q -- "Không" --> W["waiting[x] += 1"]
    P --> N["Phần tử tiếp theo"]
    W --> N
```

Chú ý trường hợp `x = k - x` (ví dụ `3 + 3 = 6`): bản đầu tiên vào hàng chờ, bản thứ hai ghép với nó. Nhờ "tra trước, thêm sau", một phần tử không tự ghép với chính nó.

### Các bước giải

1. Tạo bảng băm `waiting` (giá trị → số bản chưa ghép), `ops = 0`.
2. Duyệt từng `x`: nếu `waiting[k - x] > 0` thì giảm nó và tăng `ops`.
3. Ngược lại tăng `waiting[x]`.
4. Trả về `ops`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử một thao tác bảng băm.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Khi mỗi phần tử chỉ có **đúng một** loại bạn ghép, bài toán tách thành các lớp độc lập và tham lam là tối ưu. Hãy luôn tìm lập luận này trước khi nghĩ tới quy hoạch động hay so khớp tổng quát.
- Mẫu "phần bù" có thể mở rộng từ "đã thấy chưa" sang "còn bao nhiêu bản": dùng bảng đếm thay vì tập hợp.
- Hai cách giải, hai đánh đổi: bảng băm O(n) thời gian / O(n) bộ nhớ, sắp xếp + hai con trỏ O(n log n) / O(1).

### Bài nâng cao gợi ý

- [1. Two Sum](#p0001): gốc của mẫu "phần bù", tìm một cặp thay vì đếm.
- [1010. Pairs of Songs With Total Durations Divisible by 60](#p1010): phần bù theo số dư, đếm số cặp.
- [1711. Count Good Meals](#p1711): mỗi phần tử có nhiều "phần bù" (mọi lũy thừa của 2), phải thử từng cái.
- [2342. Max Sum of a Pair With Equal Sum of Digits](#p2342): ghép theo một khóa băm khác (tổng chữ số).

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](#p0349) (Array, Hash Table, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](#p0350) (Array, Hash Table, Sorting, Two Pointers)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](#p0532) (Array, Hash Table, Sorting, Two Pointers)
- [923. 3Sum With Multiplicity](02-hai-con-tro.md#p0923) (Array, Hash Table, Sorting, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, Hash Table, Sorting, Two Pointers)

---

## <a id="p1684"></a>1684. Count the Number of Consistent Strings

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String, Bit Manipulation, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-consistent-strings/) · [Lời giải 4 ngôn ngữ](../../easy/1684-count-the-number-of-consistent-strings/)

### Bài toán hỏi gì

Cho một chuỗi gồm các chữ cái thường "được phép" và một danh sách từ. Đếm xem có bao nhiêu từ chỉ dùng toàn chữ cái được phép.

### Cách nghĩ

- **Ngây thơ:** với mỗi chữ của mỗi từ, tìm nó trong chuỗi `allowed` bằng cách quét: mỗi lần tra tốn tới 26 bước. Vẫn qua được, nhưng là thói quen xấu.
- **Câu hỏi đúng:** ta cần thao tác "chữ `c` có thuộc tập được phép không?" thật nhanh. Một tập hợp (`set`) cho O(1) trung bình.
- **Quan sát thêm:** bảng chữ cái chỉ có 26 chữ, nên tập được phép vừa khít trong **26 bit của một số nguyên**. Bit thứ `c - 'a'` bật nghĩa là `c` được phép. Kiểm tra là một phép dịch và AND, không cần băm, không cấp phát.
- Dừng sớm ngay ở chữ đầu tiên không hợp lệ.

### Kiến thức cần có trước

- Duyệt chuỗi, mã ký tự (`ord`, `charCodeAt`).
- Phép bit: `1 << b`, `|`, `&`, `>>`.
- Tập hợp và bảng băm.

### Ý tưởng và sơ đồ

Với `allowed = "ab"`: mask = `...0011` (bit 0 cho `a`, bit 1 cho `b`).

```mermaid
flowchart LR
    M["mask = 0b11<br/>(a, b)"] --> W1["'baa': b ok, a ok, a ok<br/>→ đếm"]
    M --> W2["'ad': a ok, d: bit 3 tắt<br/>→ dừng, bỏ"]
    M --> W3["'badab': b ok, a ok, d tắt<br/>→ bỏ"]
```

Quy trình kiểm tra một từ:

```mermaid
flowchart TD
    S["Lấy chữ c tiếp theo của từ"] --> Q{"bit (c - 'a') của mask bật?"}
    Q -- "Không" --> F(["Từ không hợp lệ"])
    Q -- "Có" --> L{"còn chữ nào?"}
    L -- "Còn" --> S
    L -- "Hết" --> T(["Từ hợp lệ, count += 1"])
```

### Các bước giải

1. Dựng `mask`: với mỗi chữ `c` trong `allowed`, `mask |= 1 << (c - 'a')`.
2. Với mỗi từ, kiểm tra từng chữ; gặp chữ có bit tắt thì bỏ từ đó.
3. Đếm các từ qua được hết.

### Độ phức tạp

- **Thời gian:** O(|allowed| + tổng độ dài các từ).
- **Bộ nhớ:** O(1), chỉ một số nguyên.

### Sau bài này bạn nên biết

- Khi miền giá trị nhỏ (26 chữ cái, ≤ 32 hay 64 phần tử), **tập hợp có thể là một số nguyên**: hợp là `|`, giao là `&`, kiểm tra thành viên là dịch và AND.
- Mask chữ cái còn cho phép so sánh cả tập trong O(1), ví dụ "từ A không có chữ chung với từ B" là `maskA & maskB == 0`.
- Bài dễ nhưng là bước đệm cho kỹ thuật bitmask trong các bài khó hơn.

### Bài nâng cao gợi ý

- [1832. Check if the Sentence Is Pangram](#p1832): dựng mask 26 bit và kiểm tra đủ cả 26.
- [318. Maximum Product of Word Lengths](05-toan-va-bit.md#p0318): so sánh tập chữ cái của hai từ bằng một phép AND.
- [1178. Number of Valid Words for Each Puzzle](05-toan-va-bit.md#p1178): đếm mask của từ rồi duyệt các tập con của mask câu đố.
- [771. Jewels and Stones](#p0771): cùng câu hỏi "chữ này có thuộc tập không".

### Bài liên quan (cùng tag)

- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Counting, Hash Table, String)
- [2506. Count Pairs Of Similar Strings](#p2506) (Array, Bit Manipulation, Counting, Hash Table, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Array, Counting, Hash Table, String)
- [819. Most Common Word](#p0819) (Array, Counting, Hash Table, String)

---

## <a id="p1688"></a>1688. Count of Matches in Tournament

**Độ khó:** Dễ · **Tag:** Math, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/count-of-matches-in-tournament/) · [Lời giải 4 ngôn ngữ](../../easy/1688-count-of-matches-in-tournament/)

### Bài toán hỏi gì

Một giải đấu loại trực tiếp: mỗi vòng các đội đấu theo cặp, đội lẻ ra (nếu có) được vào thẳng vòng sau. Cứ thế cho đến khi còn một đội vô địch. Đếm tổng số trận đã đấu.

### Cách nghĩ

- **Mô phỏng:** mỗi vòng có `n / 2` trận (chia nguyên), còn `(n + 1) / 2` đội đi tiếp; lặp đến khi `n = 1`. Đúng, O(log n), không có gì sai.
- **Đổi góc nhìn:** thay vì đếm trận theo vòng, hãy hỏi *mỗi trận làm gì?* Mỗi trận loại **đúng một** đội. Cuối giải còn một đội, nghĩa là `n - 1` đội đã bị loại. Vậy có đúng `n - 1` trận, bất kể đội lẻ được vào thẳng bao nhiêu lần.
- Đây là kiểu lập luận **bất biến / song ánh**: ghép mỗi trận với đúng một đội bị loại, rồi đếm đội bị loại thay vì đếm trận.

### Kiến thức cần có trước

- Phép chia nguyên và số dư.
- Tư duy đếm bằng song ánh: hai tập có tương ứng một-một thì cùng số phần tử.

### Ý tưởng và sơ đồ

Mô phỏng với `n = 7` để kiểm chứng:

```mermaid
flowchart LR
    A["7 đội<br/>3 trận, 1 đội vào thẳng"] --> B["4 đội<br/>2 trận"]
    B --> C["2 đội<br/>1 trận"]
    C --> D(["1 đội vô địch<br/>tổng 3 + 2 + 1 = 6 = 7 - 1"])
```

Lập luận ngắn gọn:

```mermaid
flowchart TD
    M["Mỗi trận"] --> E["loại đúng 1 đội"]
    E --> T["Tổng số trận = số đội bị loại"]
    T --> N(["= n - 1, vì chỉ còn 1 đội"])
```

### Các bước giải

1. Trả về `n - 1`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy hỏi "mỗi bước thay đổi đại lượng nào đúng một đơn vị?". Đếm đại lượng đó thường cho công thức đóng.
- Cùng lập luận: một cây có `n` lá trong giải loại trực tiếp có `n - 1` nút trong; bẻ thanh sô-cô-la `n` ô thành từng ô cần `n - 1` lần bẻ.
- Lời giải mô phỏng vẫn có ích để **kiểm tra** công thức trên vài ví dụ nhỏ.

### Bài nâng cao gợi ý

- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823): loại dần người chơi, nhưng phải biết **ai** còn lại chứ không chỉ đếm.
- [292. Nim Game](05-toan-va-bit.md#p0292): bài trò chơi có lời giải đóng nhờ quan sát bất biến.
- [1025. Divisor Game](05-toan-va-bit.md#p1025): lại một bài "mô phỏng thì được, nhưng lập luận cho công thức O(1)".

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation)
- [258. Add Digits](05-toan-va-bit.md#p0258) (Math, Simulation)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Math, Simulation)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Math, Simulation)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Math, Simulation)

---

## <a id="p1700"></a>1700. Number of Students Unable to Eat Lunch

**Độ khó:** Dễ · **Tag:** Array, Stack, Queue, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/) · [Lời giải 4 ngôn ngữ](../../easy/1700-number-of-students-unable-to-eat-lunch/)

### Bài toán hỏi gì

Một hàng học sinh, mỗi em chỉ thích một trong hai loại bánh, và một chồng bánh. Em đứng đầu hàng lấy chiếc bánh trên cùng nếu đúng loại mình thích, nếu không thì quay xuống cuối hàng. Quá trình dừng khi không em nào trong hàng muốn chiếc bánh trên cùng. Hỏi còn bao nhiêu em không được ăn.

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như mô tả bằng một hàng đợi, kèm bộ đếm "đã xoay bao nhiêu lượt liên tiếp mà không ai lấy bánh" để phát hiện bế tắc. Đúng, chi phí O(n²) trong trường hợp xấu, vẫn chạy được vì n nhỏ, nhưng có cách hay hơn.
- **Câu hỏi then chốt:** *thứ tự trong hàng có thực sự quan trọng không?* Hàng cứ xoay vòng, nên mọi em còn lại sớm muộn đều lên đầu hàng. Chiếc bánh trên cùng sẽ được lấy **khi và chỉ khi còn ít nhất một em thích loại đó**, bất kể em ấy đứng ở đâu.
- **Hệ quả:** chỉ cần **đếm** số em thích loại 0 và loại 1. Đi dọc chồng bánh từ trên xuống: chiếc nào có người thích thì giảm bộ đếm tương ứng; chiếc đầu tiên mà bộ đếm của loại đó bằng 0 sẽ chặn đứng mọi thứ.
- Lúc bị chặn, số bánh còn lại bằng số học sinh còn lại (mỗi em đã ăn lấy đúng một chiếc), nên đáp án là số bánh còn trong chồng.

### Kiến thức cần có trước

- Hàng đợi (queue) và ngăn xếp (stack) để hiểu mô hình ban đầu.
- Đếm tần suất bằng mảng nhỏ.

### Ý tưởng và sơ đồ

Mô phỏng ban đầu so với cách đếm:

```mermaid
flowchart LR
    A["Hàng xoay vòng:<br/>mọi em đều lần lượt lên đầu"] --> B["Thứ tự hàng không quan trọng"]
    B --> C["Chỉ cần đếm<br/>count[0], count[1]"]
```

Duyệt chồng bánh với bộ đếm:

```mermaid
flowchart TD
    S["Đếm count[0], count[1]"] --> N["Xét chiếc bánh trên cùng loại t"]
    N --> Q{"count[t] = 0?"}
    Q -- "Có" --> R1(["Trả về số bánh còn lại"])
    Q -- "Không" --> D["count[t] -= 1<br/>bỏ chiếc bánh"]
    D --> M{"Hết bánh?"}
    M -- "Chưa" --> N
    M -- "Rồi" --> R2(["Trả về 0"])
```

Ví dụ học sinh `[1, 1, 1, 0, 0, 1]` (bốn em thích loại 1, hai em thích loại 0), bánh `[1, 0, 0, 0, 1, 1]`: chiếc 1 được ăn (còn 3 em thích loại 1), hai chiếc 0 được ăn (còn 0 em thích loại 0), chiếc 0 thứ ba không ai muốn. Còn 3 chiếc bánh, nên 3 em nhịn đói.

### Các bước giải

1. Đếm `count[0]` và `count[1]` từ danh sách học sinh.
2. Duyệt bánh từ trên xuống với chỉ số `i`: nếu `count[loại]` bằng 0 thì trả về `n - i`; ngược lại giảm `count[loại]`.
3. Nếu duyệt hết mà không bị chặn, trả về 0.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm và một lượt duyệt bánh.
- **Bộ nhớ:** O(1), chỉ hai bộ đếm.

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy hỏi **thông tin nào thực sự quyết định kết quả**. Ở đây thứ tự hàng bị "xóa nhòa" bởi việc xoay vòng, chỉ còn số lượng.
- Mô phỏng vẫn có ích để kiểm tra lời giải nhanh trên các ví dụ nhỏ (kiểm thử đối chiếu).
- Tìm **bất biến**: mỗi lần ăn, số học sinh và số bánh cùng giảm 1, nên khi bị chặn hai số này bằng nhau.

### Bài nâng cao gợi ý

- [950. Reveal Cards In Increasing Order](12-ma-tran-khoang-mo-phong.md#p0950): mô phỏng hàng đợi theo chiều ngược để dựng thứ tự ban đầu.
- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823): hàng xoay vòng loại dần người chơi, có cả lời giải toán học.
- [2073. Time Needed to Buy Tickets](12-ma-tran-khoang-mo-phong.md#p2073): lại là hàng xoay vòng mà có thể đếm thẳng thay vì mô phỏng.
- [232. Implement Queue using Stacks](15-thiet-ke-cau-truc-du-lieu.md#p0232): ôn lại hàng đợi và ngăn xếp.

### Bài liên quan (cùng tag)

- [682. Baseball Game](07-ngan-xep.md#p0682) (Array, Simulation, Stack)
- [735. Asteroid Collision](07-ngan-xep.md#p0735) (Array, Simulation, Stack)
- [946. Validate Stack Sequences](07-ngan-xep.md#p0946) (Array, Simulation, Stack)
- [950. Reveal Cards In Increasing Order](12-ma-tran-khoang-mo-phong.md#p0950) (Array, Queue, Simulation)
- [1441. Build an Array With Stack Operations](07-ngan-xep.md#p1441) (Array, Simulation, Stack)
- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823) (Array, Queue, Simulation)

---

## <a id="p1711"></a>1711. Count Good Meals

**Độ khó:** Trung bình · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/count-good-meals/) · [Lời giải 4 ngôn ngữ](../../medium/1711-count-good-meals/)

### Bài toán hỏi gì

Cho mảng độ ngon của các món ăn. Đếm số cặp món (khác chỉ số) có tổng độ ngon là một lũy thừa của 2. Kết quả lấy phần dư khi chia cho `10^9 + 7`.

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp, O(n²) với `n` tới `10^5`: quá chậm.
- **Nhìn ngược lại như bài [1. Two Sum](#p0001):** đứng ở món `x`, món ghép cặp phải có giá trị đúng bằng `2^p - x` với một lũy thừa `2^p` nào đó. Thay vì hỏi "món nào ghép với `x`", ta hỏi "**giá trị bù** `2^p - x` đã xuất hiện bao nhiêu lần?".
- **Có bao nhiêu lũy thừa cần thử?** Mỗi giá trị tối đa `2^20`, nên tổng tối đa `2^21`. Chỉ có 22 lũy thừa từ `2^0` tới `2^21`. Vậy mỗi món chỉ cần 22 lần tra bảng băm.
- **Đếm mỗi cặp đúng một lần:** chỉ ghép món hiện tại với các món **đứng trước** nó (tra trước, ghi sau). Nhờ vậy không đếm trùng, không ghép món với chính nó, nhưng hai món cùng giá trị ở hai chỉ số khác nhau vẫn được đếm.
- Kết quả có thể vượt `2^31` (gần `5·10^9` với mảng toàn số 1): dùng `long` trong C# rồi mới lấy phần dư.

### Kiến thức cần có trước

- Bảng băm đếm tần suất (`dict`, `Map`, `Dictionary`).
- Mẫu "phần bù" của [1. Two Sum](#p0001).
- Lũy thừa của 2 và phép dịch bit `1 << p`.

### Ý tưởng và sơ đồ

Mỗi món đi qua một vòng nhỏ 22 lần tra cứu:

```mermaid
flowchart TD
    X["Món x"] --> P["Với p = 0..21"]
    P --> Q["need = 2^p - x"]
    Q --> C{"need có trong seen?"}
    C -- "Có, k lần" --> A["pairs += k"]
    C -- "Không" --> N["Bỏ qua"]
    A --> P
    N --> P
    P -- "Hết 22 lũy thừa" --> S["seen[x] += 1"]
```

Lần theo `[1, 3, 5, 7, 9]`:

```mermaid
flowchart LR
    A["x=1<br/>chưa có gì<br/>pairs=0"] --> B["x=3<br/>cần 1 (tổng 4): có<br/>pairs=1"]
    B --> C["x=5<br/>cần 3 (tổng 8): có<br/>pairs=2"]
    C --> D["x=7<br/>cần 1 (tổng 8): có<br/>pairs=3"]
    D --> E["x=9<br/>cần 7 (tổng 16): có<br/>pairs=4"]
    E --> R(["Đáp án 4"])
```

### Các bước giải

1. Tạo bảng băm `seen` (giá trị → số lần đã gặp).
2. Với mỗi món `x`, cộng `seen[2^p - x]` vào tổng với mọi `p` từ 0 đến 21.
3. Tăng `seen[x]` thêm 1.
4. Trả về tổng chia lấy dư `10^9 + 7`.

### Độ phức tạp

- **Thời gian:** O(22·n), mỗi món 22 lần tra bảng băm.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Khi tập "tổng hợp lệ" **nhỏ** (ở đây 22 giá trị), hãy duyệt qua từng tổng đích và quay về bài Two Sum.
- **Tra trước, ghi sau** để đếm cặp không trùng và không tự ghép.
- Chú ý `0` không phải lũy thừa của 2: cặp `(0, 0)` không hợp lệ, nhưng `(0, 1)` thì có.
- Để ý tràn số khi đếm cặp; lấy phần dư ở cuối là đủ nếu biến đếm là 64 bit.

### Bài nâng cao gợi ý

- [1. Two Sum](#p0001): bài gốc của mẫu "phần bù".
- [1010. Pairs of Songs With Total Durations Divisible by 60](#p1010): đếm cặp có tổng chia hết, cùng kỹ thuật tra trước ghi sau.
- [454. 4Sum II](#p0454): đếm bộ bốn bằng cách gộp hai mảng vào bảng băm.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): mẫu phần bù áp dụng trên tổng tiền tố.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p1725"></a>1725. Number Of Rectangles That Can Form The Largest Square

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/) · [Lời giải 4 ngôn ngữ](../../easy/1725-number-of-rectangles-that-can-form-the-largest-square/)

### Bài toán hỏi gì

Mỗi hình chữ nhật có thể được cắt thành một hình vuông có cạnh không vượt quá cạnh ngắn của nó. Tìm cạnh hình vuông lớn nhất mà một hình chữ nhật nào đó cho được, rồi đếm xem có bao nhiêu hình chữ nhật đạt đúng cạnh đó.

### Cách nghĩ

- **Quy về một con số:** hình vuông lớn nhất cắt từ hình chữ nhật `(dài, rộng)` có cạnh `min(dài, rộng)`. Sau bước này, mỗi hình chữ nhật chỉ còn là một số nguyên, chi tiết còn lại không quan trọng.
- **Bài toán trở thành:** "giá trị lớn nhất xuất hiện bao nhiêu lần?". Cách ngây thơ là đi hai lượt: lượt đầu tìm max, lượt sau đếm. Vẫn O(n), hoàn toàn ổn.
- **Gộp thành một lượt:** giữ `best` (max hiện tại) và `count`. Gặp giá trị lớn hơn thì max cũ hết ý nghĩa, đặt lại `count = 1`; gặp giá trị bằng thì tăng `count`; nhỏ hơn thì bỏ qua.
- Đây là mẫu "theo dõi cực trị kèm thông tin phụ" rất hay gặp: số lần xuất hiện, vị trí đầu tiên, giá trị lớn thứ hai...

### Kiến thức cần có trước

- Duyệt mảng và tìm giá trị lớn nhất.
- Hàm `min` của hai số.

### Ý tưởng và sơ đồ

Với `[[5,8],[3,9],[5,12],[16,5]]`, các cạnh vuông là `5, 3, 5, 5`:

```mermaid
flowchart LR
    A["[5,8] → 5<br/>best=5, count=1"] --> B["[3,9] → 3<br/>nhỏ hơn, bỏ qua"]
    B --> C["[5,12] → 5<br/>bằng, count=2"]
    C --> D["[16,5] → 5<br/>bằng, count=3"]
    D --> R(["Trả về 3"])
```

Quy tắc cập nhật cho mỗi giá trị `side`:

```mermaid
flowchart TD
    S["side = min(dài, rộng)"] --> Q1{"side > best?"}
    Q1 -- "Có" --> U["best = side<br/>count = 1"]
    Q1 -- "Không" --> Q2{"side = best?"}
    Q2 -- "Có" --> I["count += 1"]
    Q2 -- "Không" --> K["Bỏ qua"]
```

### Các bước giải

1. Khởi tạo `best = 0`, `count = 0`.
2. Với mỗi hình chữ nhật, tính `side = min(dài, rộng)`.
3. Nếu `side > best`: đặt `best = side`, `count = 1`. Nếu `side == best`: tăng `count`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi hình chữ nhật xét một lần.
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- Trước khi giải, hãy **rút gọn mỗi phần tử về đại lượng thực sự quyết định** (ở đây là cạnh ngắn).
- Mẫu một lượt "max và số lần đạt max": khi max đổi thì **đặt lại** bộ đếm, đừng quên bước này.
- Khởi tạo `best = 0` an toàn vì mọi cạnh đều dương; nếu dữ liệu có thể âm, hãy khởi tạo bằng phần tử đầu tiên.

### Bài nâng cao gợi ý

- [414. Third Maximum Number](#p0414): theo dõi nhiều cực trị cùng lúc trong một lượt.
- [169. Majority Element](#p0169): đếm phần tử xuất hiện nhiều nhất bằng một lượt với bộ đếm.
- [221. Maximal Square](10-quy-hoach-dong.md#p0221): hình vuông lớn nhất trong ma trận, cần quy hoạch động.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1726"></a>1726. Tuple with Same Product

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/tuple-with-same-product/) · [Lời giải 4 ngôn ngữ](../../medium/1726-tuple-with-same-product/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương đôi một khác nhau. Đếm số bộ bốn có thứ tự `(a, b, c, d)` gồm bốn phần tử khác nhau sao cho `a * b = c * d`.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ bốn, O(n⁴). Với n = 1000 là 10¹² phép thử, không thể.
- **Đổi góc nhìn:** đẳng thức `a * b = c * d` nói rằng **hai cặp** có cùng tích. Vậy thay vì chọn bốn phần tử, hãy chọn **hai cặp**. Có khoảng n²/2 cặp, và hai cặp "khớp nhau" khi tích bằng nhau: đây đúng là việc của bảng băm (nhóm theo tích).
- **Có cần lo hai cặp dùng chung phần tử?** Không. Nếu `x * y = x * z` thì `y = z` (các số dương), mà các phần tử khác nhau, nên hai cặp khác nhau cùng tích luôn rời nhau. Tính chất "đôi một khác nhau" của đề chính là để bảo đảm điều này.
- **Đếm thứ tự:** mỗi cách chọn hai cặp `{a, b}` và `{c, d}` sinh ra 2 (cặp nào đứng trước) × 2 (thứ tự trong cặp đầu) × 2 (thứ tự trong cặp sau) = **8** bộ có thứ tự.
- Nếu một tích có `k` cặp, số cách chọn hai cặp là `k(k-1)/2`. Có thể cộng dần: mỗi cặp mới ghép được với tất cả cặp cũ cùng tích, cộng `8 × số cặp cũ`.

### Kiến thức cần có trước

- Bảng băm để đếm tần suất.
- Tổ hợp chập 2: `C(k, 2) = k(k-1)/2`, và quy tắc nhân khi đếm hoán vị.

### Ý tưởng và sơ đồ

Với `[2, 3, 4, 6]`, các tích của từng cặp:

```mermaid
flowchart LR
    P1["2×3 = 6"] --> G6["tích 6: 1 cặp"]
    P2["2×4 = 8"] --> G8["tích 8: 1 cặp"]
    P3["2×6 = 12"] --> G12["tích 12: 2 cặp<br/>(2,6) và (3,4)"]
    P4["3×4 = 12"] --> G12
    P5["3×6 = 18"] --> G18["tích 18: 1 cặp"]
    P6["4×6 = 24"] --> G24["tích 24: 1 cặp"]
    G12 --> R(["C(2,2) × 8 = 8"])
```

Vì sao mỗi cặp hai cặp cho đúng 8 bộ:

```mermaid
flowchart TD
    S["Hai cặp {2,6} và {3,4}"] --> A["Cặp nào đứng trước: 2 cách"]
    A --> B["Thứ tự trong cặp trước: 2 cách"]
    B --> C["Thứ tự trong cặp sau: 2 cách"]
    C --> R(["2 × 2 × 2 = 8 bộ"])
```

### Các bước giải

1. Tạo bảng băm `seen`: tích → số cặp đã gặp.
2. Duyệt mọi cặp `i < j`, tính `p = nums[i] * nums[j]`.
3. Cộng `8 × seen[p]` vào đáp án, rồi tăng `seen[p]`.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi cặp xử lý O(1) trung bình.
- **Bộ nhớ:** O(n²) trong trường hợp xấu nhất, khi mọi tích đều khác nhau.

### Sau bài này bạn nên biết

- Mẫu **"gặp nhau ở giữa"**: phương trình bốn biến `f(a,b) = g(c,d)` thường giải bằng cách liệt kê các cặp rồi nhóm theo giá trị, hạ từ O(n⁴) xuống O(n²).
- Đếm **không thứ tự trước, nhân hệ số thứ tự sau** giúp tránh đếm trùng.
- Đọc kỹ giả thiết: "đôi một khác nhau" loại bỏ trường hợp hai cặp chung phần tử. Nếu có số 0 hoặc số trùng, lập luận này sẽ sai.
- Tích lớn nhất là 10⁴ × 10⁴ = 10⁸, vẫn vừa kiểu `int`; với giới hạn lớn hơn phải dùng `long`.

### Bài nâng cao gợi ý

- [454. 4Sum II](#p0454): cùng mẫu gặp nhau ở giữa, nhóm tổng của từng cặp từ hai mảng.
- [18. 4Sum](02-hai-con-tro.md#p0018): bộ bốn có tổng cho trước, giải bằng sắp xếp và hai con trỏ.
- [1512. Number of Good Pairs](#p1512): đếm cặp bằng nhau với công thức `k(k-1)/2`.
- [1. Two Sum](#p0001): dạng đơn giản nhất của "tra phần còn lại trong bảng băm".

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p1742"></a>1742. Maximum Number of Balls in a Box

**Độ khó:** Dễ · **Tag:** Hash Table, Math, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-balls-in-a-box/) · [Lời giải 4 ngôn ngữ](../../easy/1742-maximum-number-of-balls-in-a-box/)

### Bài toán hỏi gì

Các quả bóng được đánh số liên tiếp trong một khoảng; mỗi quả được bỏ vào hộp mang số bằng **tổng các chữ số** của nó. Hỏi hộp đầy nhất chứa bao nhiêu quả.

### Cách nghĩ

- Đây là bài **đếm theo khóa**: khóa của mỗi quả bóng là tổng chữ số, ta cần biết khóa nào xuất hiện nhiều nhất.
- Thông thường ta dùng bảng băm. Nhưng hãy hỏi: **khóa lớn đến đâu?** Số lớn nhất là 100000, tổng chữ số lớn nhất là của 99999, tức 45. Vậy chỉ cần một **mảng 46 ô** làm bộ đếm, gọn và nhanh hơn bảng băm.
- Tính tổng chữ số bằng vòng lặp `% 10` và `/ 10`, không cần đổi sang chuỗi.

### Kiến thức cần có trước

- Tách chữ số bằng `% 10` và chia nguyên cho 10.
- Đếm tần suất bằng mảng khi miền giá trị nhỏ.

### Ý tưởng và sơ đồ

Với khoảng 5 đến 15:

```mermaid
flowchart LR
    A["5..9: hộp 5..9<br/>mỗi hộp 1 quả"] --> B["10: hộp 1<br/>11: hộp 2<br/>12: hộp 3"]
    B --> C["13: hộp 4<br/>14: hộp 5<br/>15: hộp 6"]
    C --> D(["Hộp 5 và 6 có 2 quả<br/>đáp án 2"])
```

Quy trình cho mỗi quả bóng:

```mermaid
flowchart TD
    X["Quả bóng x"] --> S["s = tổng chữ số của x"]
    S --> I["boxes[s] += 1"]
    I --> N{"Còn quả bóng?"}
    N -- "Có" --> X
    N -- "Không" --> R(["Trả về max(boxes)"])
```

### Các bước giải

1. Tạo mảng `boxes` gồm 46 số 0.
2. Với mỗi `x` từ `lowLimit` đến `highLimit`: cộng các chữ số của `x` thành `s`, tăng `boxes[s]`.
3. Trả về phần tử lớn nhất của `boxes`.

### Độ phức tạp

- **Thời gian:** O(N · d), với `N` là số quả bóng và `d <= 6` là số chữ số.
- **Bộ nhớ:** O(1): mảng cố định 46 ô.

### Sau bài này bạn nên biết

- Trước khi dùng bảng băm, hãy ước lượng **miền giá trị của khóa**: nếu nhỏ, mảng là đủ.
- Mẫu tách chữ số `while x > 0: s += x % 10; x //= 10` dùng lại ở rất nhiều bài.
- Có thể tối ưu thêm: khi tăng `x` lên 1, tổng chữ số tăng 1 trừ khi có nhớ; nhưng với giới hạn này cách thẳng là đủ.

### Bài nâng cao gợi ý

- [1399. Count Largest Group](#p1399): cũng gom số theo tổng chữ số, nhưng đếm số nhóm có kích thước lớn nhất.
- [2342. Max Sum of a Pair With Equal Sum of Digits](#p2342): gom theo tổng chữ số rồi chọn cặp tốt nhất trong từng nhóm.
- [258. Add Digits](05-toan-va-bit.md#p0258): lặp lại phép cộng chữ số, có lời giải O(1) bằng đồng dư 9.

### Bài liên quan (cùng tag)

- [869. Reordered Power of 2](05-toan-va-bit.md#p0869) (Counting, Hash Table, Math)
- [914. X of a Kind in a Deck of Cards](#p0914) (Counting, Hash Table, Math)
- [1399. Count Largest Group](#p1399) (Counting, Hash Table, Math)
- [1512. Number of Good Pairs](#p1512) (Counting, Hash Table, Math)
- [1814. Count Nice Pairs in an Array](#p1814) (Counting, Hash Table, Math)
- [1830. Minimum Number of Operations to Make String Sorted](05-toan-va-bit.md#p1830) (Counting, Hash Table, Math)

---

## <a id="p1743"></a>1743. Restore the Array From Adjacent Pairs

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/1743-restore-the-array-from-adjacent-pairs/)

### Bài toán hỏi gì

Một mảng gồm các số nguyên đôi một khác nhau đã bị "xé" thành tất cả các cặp phần tử đứng cạnh nhau; các cặp bị xáo trộn thứ tự, và trong mỗi cặp cũng không biết số nào đứng trước. Hãy dựng lại mảng ban đầu (đọc xuôi hay ngược đều được chấp nhận).

### Cách nghĩ

- **Ngây thơ:** thử ghép các cặp với nhau như ghép domino: lấy một cặp, đi tìm cặp nào có chung một đầu, nối thêm, lặp lại. Mỗi lần tìm phải quét toàn bộ danh sách, tốn O(n²).
- **Đổi góc nhìn:** mỗi giá trị là một **đỉnh**, mỗi cặp là một **cạnh**. Vì các giá trị khác nhau, đồ thị thu được chính là một **đường thẳng** (path): mỗi phần tử ở giữa có đúng hai hàng xóm, hai phần tử ở đầu mút chỉ có một.
- Từ đó có hai câu hỏi dễ trả lời: *bắt đầu ở đâu?* Ở đỉnh có bậc 1. *Đi tiếp thế nào?* Sang hàng xóm **không phải đỉnh vừa đi qua**. Không cần quay lui, không cần đánh dấu "đã thăm" cho cả đồ thị.
- Dùng bảng băm từ giá trị tới danh sách hàng xóm để mỗi bước tra cứu O(1).

### Kiến thức cần có trước

- Bảng băm và cách xây danh sách kề cho đồ thị vô hướng.
- Khái niệm bậc của đỉnh; nhận ra đồ thị là một đường đi.
- Duyệt đồ thị cơ bản (DFS), ví dụ [133. Clone Graph](14-do-thi-bfs-dfs.md#p0133).

### Ý tưởng và sơ đồ

Với các cặp `[2,1], [3,4], [3,2]`, danh sách kề là `1: [2]`, `2: [1, 3]`, `3: [4, 2]`, `4: [3]`. Đỉnh 1 và 4 có bậc 1, đó là hai đầu mút.

```mermaid
flowchart LR
    N1(["1<br/>bậc 1"]) --- N2["2<br/>bậc 2"] --- N3["3<br/>bậc 2"] --- N4(["4<br/>bậc 1"])
```

Đi từ đầu mút, mỗi bước chọn hàng xóm khác với đỉnh trước:

```mermaid
flowchart TD
    S["cur = đỉnh bậc 1, prev = rỗng"] --> Q{"Đã đủ n phần tử?"}
    Q -- "Rồi" --> R(["Trả về mảng kết quả"])
    Q -- "Chưa" --> P["Xem hàng xóm của cur"]
    P --> C{"hàng xóm đầu tiên khác prev?"}
    C -- "Có" --> A["next = hàng xóm đầu tiên"]
    C -- "Không" --> B["next = hàng xóm thứ hai"]
    A --> U["Thêm next vào kết quả<br/>prev = cur, cur = next"]
    B --> U
    U --> Q
```

Điều kiện "khác prev" an toàn chính vì các giá trị không trùng nhau; nếu có trùng, bài sẽ trở thành tìm đường đi Euler, khó hơn hẳn.

### Các bước giải

1. Xây bảng băm `giá trị → danh sách hàng xóm` từ các cặp (thêm cả hai chiều).
2. Tìm một giá trị có đúng một hàng xóm làm điểm bắt đầu.
3. Lặp `n - 1` lần: chọn hàng xóm của phần tử hiện tại khác phần tử trước đó, thêm vào kết quả, dịch hai biến `prev`, `cur`.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n) kỳ vọng, mỗi cặp được thêm vào bảng băm một lần và mỗi đỉnh được đi qua một lần.
- **Bộ nhớ:** O(n) cho danh sách kề và mảng kết quả.

### Sau bài này bạn nên biết

- Khi đề cho "các cặp liên kết" bị xáo trộn, hãy nghĩ ngay tới **mô hình đồ thị** và nhìn vào **bậc của đỉnh**: bậc 1 thường là điểm đầu/cuối.
- Trên một đường đi (hoặc cây), chỉ cần nhớ đỉnh cha `prev` để không đi ngược, thay vì một tập `visited`.
- Bài có hai đáp án hợp lệ (xuôi và ngược); khi viết test cần chấp nhận cả hai.

### Bài nâng cao gợi ý

- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332): dựng lại hành trình từ các vé, cho phép đi lại một sân bay nhiều lần, cần đường đi Euler.
- [2097. Valid Arrangement of Pairs](14-do-thi-bfs-dfs.md#p2097): sắp xếp các cặp có hướng thành chuỗi liền mạch, cũng là đường đi Euler (thuật toán Hierholzer).
- [1971. Find if Path Exists in Graph](14-do-thi-bfs-dfs.md#p1971): luyện xây danh sách kề và duyệt đồ thị vô hướng cơ bản.

### Bài liên quan (cùng tag)

- [690. Employee Importance](14-do-thi-bfs-dfs.md#p0690) (Array, Depth-First Search, Hash Table)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Depth-First Search, Hash Table)
- [839. Similar String Groups](14-do-thi-bfs-dfs.md#p0839) (Array, Depth-First Search, Hash Table)
- [924. Minimize Malware Spread](14-do-thi-bfs-dfs.md#p0924) (Array, Depth-First Search, Hash Table)
- [928. Minimize Malware Spread II](14-do-thi-bfs-dfs.md#p0928) (Array, Depth-First Search, Hash Table)
- [959. Regions Cut By Slashes](14-do-thi-bfs-dfs.md#p0959) (Array, Depth-First Search, Hash Table)

---

## <a id="p1748"></a>1748. Sum of Unique Elements

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-unique-elements/) · [Lời giải 4 ngôn ngữ](../../easy/1748-sum-of-unique-elements/)

### Bài toán hỏi gì

Tính tổng những giá trị chỉ xuất hiện **đúng một lần** trong mảng; giá trị lặp lại thì bị bỏ qua hoàn toàn.

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử, đếm lại số lần nó xuất hiện bằng một vòng lặp: O(n²). Chạy được với mảng nhỏ nhưng lãng phí.
- **Câu hỏi đúng:** ta cần biết *mỗi giá trị xuất hiện bao nhiêu lần*. Đó là việc của **bảng đếm tần suất**: một lượt để đếm, một lượt để cộng những giá trị có tần suất bằng 1.
- Miền giá trị nhỏ (1 đến 100) nên mảng 101 ô cũng làm được việc của bảng băm; lời giải trong repo dùng bảng băm cho tổng quát.

### Kiến thức cần có trước

- Bảng băm đếm tần suất (`dict`, `Map`, `Dictionary`).
- Duyệt các cặp khóa và giá trị của bảng băm.

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 3, 2]`:

```mermaid
flowchart LR
    N["nums = [1, 2, 3, 2]"] --> C["Đếm:<br/>1 xuất hiện 1 lần<br/>2 xuất hiện 2 lần<br/>3 xuất hiện 1 lần"]
    C --> F["Giữ giá trị có đếm = 1:<br/>1 và 3"]
    F --> R(["Tổng = 4"])
```

Quyết định cho mỗi giá trị trong bảng đếm:

```mermaid
flowchart TD
    V["Giá trị v với số lần c"] --> Q{"c == 1?"}
    Q -- "Có" --> ADD["sum += v"]
    Q -- "Không" --> SKIP["Bỏ qua"]
```

### Các bước giải

1. Duyệt mảng, tăng `count[x]` cho mỗi phần tử `x`.
2. Duyệt bảng đếm, cộng các giá trị `v` có `count[v] == 1`.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n): hai lượt duyệt tuyến tính.
- **Bộ nhớ:** O(n) cho bảng băm (O(1) nếu dùng mảng cố định 101 ô).

### Sau bài này bạn nên biết

- Mẫu "đếm trước, xử lý sau" giải gọn mọi câu hỏi kiểu "xuất hiện đúng k lần".
- Có thể làm trong **một lượt**: khi đếm lên 1 thì cộng vào tổng, lên 2 thì trừ ra, từ 3 trở đi không làm gì.
- Chọn mảng hay bảng băm tùy miền giá trị.

### Bài nâng cao gợi ý

- [136. Single Number](05-toan-va-bit.md#p0136): tìm phần tử xuất hiện một lần khi mọi phần tử khác xuất hiện hai lần, giải bằng XOR với O(1) bộ nhớ.
- [387. First Unique Character in a String](#p0387): đếm tần suất rồi tìm phần tử duy nhất đầu tiên theo thứ tự.
- [1207. Unique Number of Occurrences](#p1207): đếm tần suất, rồi hỏi tiếp về chính các tần suất.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p1773"></a>1773. Count Items Matching a Rule

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/count-items-matching-a-rule/) · [Lời giải 4 ngôn ngữ](../../easy/1773-count-items-matching-a-rule/)

### Bài toán hỏi gì

Mỗi món đồ được mô tả bằng ba thông tin: loại, màu và tên. Cho một quy tắc gồm tên trường (một trong ba thông tin) và giá trị cần có, đếm số món đồ thỏa quy tắc.

### Cách nghĩ

- Cách viết dễ nghĩ nhất là ba nhánh `if` lồng trong vòng lặp: nếu khóa là loại thì so cột 0, là màu thì so cột 1... Chạy đúng, nhưng lặp lại logic ba lần.
- **Câu hỏi đơn giản hóa:** khóa của quy tắc thực chất chỉ để **chọn cột**. Hãy dịch khóa sang chỉ số cột **một lần** trước vòng lặp (dùng một bảng tra), rồi vòng lặp chỉ còn một phép so sánh.
- Đây là thói quen tốt: **đưa quyết định không đổi ra ngoài vòng lặp**, và thay chuỗi `if/else` bằng bảng ánh xạ khi các nhánh chỉ khác nhau ở dữ liệu.

### Kiến thức cần có trước

- Duyệt mảng hai chiều và truy cập theo chỉ số.
- Bảng tra (dict/Map/object) từ chuỗi sang số.

### Ý tưởng và sơ đồ

```mermaid
flowchart LR
    K["ruleKey"] --> T{"Bảng tra"}
    T -- "'type'" --> C0["cột 0"]
    T -- "'color'" --> C1["cột 1"]
    T -- "'name'" --> C2["cột 2"]
    C0 --> L["Duyệt items:<br/>đếm item[col] == ruleValue"]
    C1 --> L
    C2 --> L
    L --> R(["Số món thỏa"])
```

Ví dụ: quy tắc `("color", "silver")` với ba món `phone/blue`, `computer/silver`, `phone/gold`: cột 1 lần lượt là `blue`, `silver`, `gold`, chỉ một món khớp, đáp án 1.

### Các bước giải

1. Đổi `ruleKey` thành chỉ số cột: `type` → 0, `color` → 1, `name` → 2.
2. Đếm các món có giá trị tại cột đó bằng `ruleValue`.
3. Trả về số đếm.

### Độ phức tạp

- **Thời gian:** O(n), một phép so sánh cho mỗi món (coi độ dài chuỗi là hằng số).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Dùng **bảng tra** thay cho chuỗi `if/else` khi các nhánh chỉ khác nhau ở một tham số.
- Tính những gì không đổi **trước** vòng lặp.
- So sánh chuỗi phải so theo giá trị (`==` trong C# với `string` là so giá trị; `===` trong JS/TS cũng vậy với chuỗi nguyên thủy).

### Bài nâng cao gợi ý

- [1436. Destination City](#p1436): duyệt danh sách các cặp chuỗi và dùng tập để trả lời câu hỏi.
- [1512. Number of Good Pairs](#p1512): đếm theo điều kiện, nâng lên đếm cặp bằng bảng tần suất.
- [1365. How Many Numbers Are Smaller Than the Current Number](#p1365): đếm có điều kiện cho từng phần tử, tối ưu bằng mảng đếm.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](#p0014) (Array, String)
- [49. Group Anagrams](#p0049) (Array, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p1790"></a>1790. Check if One String Swap Can Make Strings Equal

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-one-string-swap-can-make-strings-equal/) · [Lời giải 4 ngôn ngữ](../../easy/1790-check-if-one-string-swap-can-make-strings-equal/)

### Bài toán hỏi gì

Cho hai chuỗi cùng độ dài. Hỏi có thể làm chúng giống hệt nhau bằng cách hoán đổi **nhiều nhất một cặp** ký tự bên trong một chuỗi hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp vị trí `(i, j)` trong `s1`, đổi chỗ rồi so với `s2`: O(n²) cặp, mỗi lần so O(n), tổng O(n³). Quá thừa.
- **Câu hỏi đúng:** một phép hoán đổi thay đổi được **bao nhiêu vị trí**? Đúng hai. Vậy những vị trí mà hai chuỗi đã khớp nhau thì không được đụng tới; chỉ cần nhìn vào các vị trí **lệch nhau**.
- Có ba khả năng:
  - Không có vị trí lệch: hai chuỗi đã bằng nhau, đáp án đúng.
  - Đúng hai vị trí lệch `i`, `j`: phải "chéo nhau", tức `s1[i] == s2[j]` và `s1[j] == s2[i]`.
  - Một vị trí lệch, hoặc từ ba trở lên: một lần đổi không thể sửa hết.
- Chỉ đếm số ký tự giống nhau (anagram) là **chưa đủ**: `"abcd"` và `"dcba"` có cùng tập ký tự nhưng lệch ở bốn chỗ.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số.
- Ý tưởng "chỉ quan tâm phần khác biệt" (diff) giữa hai dãy.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Duyệt i, ghi các vị trí s1[i] != s2[i]"] --> Q{"Số vị trí lệch?"}
    Q -- "0" --> T(["true: đã bằng nhau"])
    Q -- "1 hoặc từ 3 trở lên" --> F(["false"])
    Q -- "2: i và j" --> C{"s1[i] == s2[j]<br/>và s1[j] == s2[i]?"}
    C -- "Có" --> T2(["true"])
    C -- "Không" --> F2(["false"])
```

Ví dụ `s1 = "bank"`, `s2 = "kanb"`: lệch ở vị trí 0 (`b`/`k`) và 3 (`k`/`b`), hai cặp chéo nhau nên đổi `b` và `k` trong `s1` là xong. Còn `"aa"` và `"ac"` chỉ lệch một vị trí, không phép đổi nào cứu được.

### Các bước giải

1. Duyệt cả hai chuỗi, lưu chỉ số các vị trí khác nhau; dừng sớm nếu đã quá 2.
2. Không có vị trí lệch: trả về `true`.
3. Số vị trí lệch khác 2: trả về `false`.
4. Với hai vị trí `i`, `j`: trả về `s1[i] == s2[j] && s1[j] == s2[i]`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), giữ tối đa ba chỉ số.

### Sau bài này bạn nên biết

- Khi một thao tác chỉ chạm tới một số ít vị trí, hãy **đếm phần khác biệt** thay vì thử mọi thao tác.
- Phân biệt "cùng tập ký tự" (anagram) với "chỉ khác một lần đổi": điều kiện thứ hai chặt hơn nhiều.
- Dừng sớm khi số vị trí lệch vượt quá 2 giúp tiết kiệm trên chuỗi dài.

### Bài nâng cao gợi ý

- [859. Buddy Strings](#p0859): gần giống nhưng **bắt buộc** đổi đúng một lần, nên trường hợp hai chuỗi bằng nhau cần có ký tự lặp.
- [1657. Determine if Two Strings Are Close](#p1657): cho phép nhiều loại thao tác hơn, phải lý luận bằng tần suất ký tự.
- [242. Valid Anagram](#p0242): kiểm tra anagram, điều kiện cần nhưng chưa đủ của bài này.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p1791"></a>1791. Find Center of Star Graph

**Độ khó:** Dễ · **Tag:** Graph Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/find-center-of-star-graph/) · [Lời giải 4 ngôn ngữ](../../easy/1791-find-center-of-star-graph/)

### Bài toán hỏi gì

Một đồ thị vô hướng có dạng **hình sao**: một đỉnh trung tâm nối với tất cả các đỉnh còn lại, ngoài ra không có cạnh nào khác. Cho danh sách cạnh, hãy tìm đỉnh trung tâm.

### Cách nghĩ

- **Cách tổng quát:** đếm bậc của mọi đỉnh, đỉnh có bậc `n - 1` là tâm. Mất O(n) thời gian và bộ nhớ. Đúng, nhưng chưa tận dụng hết cấu trúc đặc biệt.
- **Câu hỏi đúng:** đỉnh nào nằm trên **mọi** cạnh? Chỉ có tâm. Mọi đỉnh khác chỉ nằm trên đúng một cạnh.
- Vậy chỉ cần **hai cạnh bất kỳ**: đỉnh chung của chúng chính là tâm. Lấy hai cạnh đầu tiên là đủ, không cần đọc phần còn lại.
- Bài học ở đây là: trước khi áp dụng thuật toán tổng quát, hãy hỏi cấu trúc của dữ liệu đảm bảo điều gì.

### Kiến thức cần có trước

- Biểu diễn đồ thị bằng danh sách cạnh.
- Khái niệm bậc của đỉnh.

### Ý tưởng và sơ đồ

Với các cạnh `[1,2], [2,3], [4,2]`:

```mermaid
flowchart LR
    E1["Cạnh 1: (1, 2)"] --> Q{"1 có nằm trong<br/>cạnh 2 = (2, 3)?"}
    Q -- "Không" --> R(["Tâm là 2"])
    Q -- "Có" --> R2(["Tâm là 1"])
```

```mermaid
flowchart TD
    C["2 (tâm)"] --- A["1"]
    C --- B["3"]
    C --- D["4"]
```

Đỉnh 2 xuất hiện ở cả hai cạnh đầu, còn 1 và 3 thì mỗi đỉnh chỉ xuất hiện một lần.

### Các bước giải

1. Lấy hai đầu mút `a`, `b` của cạnh thứ nhất.
2. Nếu `a` là một đầu mút của cạnh thứ hai, trả về `a`.
3. Ngược lại trả về `b`.

### Độ phức tạp

- **Thời gian:** O(1), chỉ đọc hai cạnh.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc kỹ **bảo đảm của đề** (ở đây: đồ thị chắc chắn là hình sao) có thể biến lời giải O(n) thành O(1).
- Cách tổng quát đếm bậc vẫn đáng nhớ vì nó dùng được khi đồ thị không chắc là hình sao.
- Đỉnh có bậc lớn nhất, đỉnh có bậc 0, đỉnh được mọi đỉnh trỏ tới... đều là các câu hỏi "đếm bậc" thường gặp.

### Bài nâng cao gợi ý

- [997. Find the Town Judge](#p0997): tìm đỉnh đặc biệt bằng bậc vào và bậc ra trên đồ thị có hướng.
- [1557. Minimum Number of Vertices to Reach All Nodes](#p1557): đáp án là các đỉnh có bậc vào bằng 0.
- [1615. Maximal Network Rank](14-do-thi-bfs-dfs.md#p1615): dùng bậc của từng cặp đỉnh, phải trừ cạnh chung.

### Bài liên quan (cùng tag)

- [133. Clone Graph](14-do-thi-bfs-dfs.md#p0133) (Graph Theory)
- [207. Course Schedule](14-do-thi-bfs-dfs.md#p0207) (Graph Theory)
- [210. Course Schedule II](14-do-thi-bfs-dfs.md#p0210) (Graph Theory)
- [310. Minimum Height Trees](14-do-thi-bfs-dfs.md#p0310) (Graph Theory)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Graph Theory)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Graph Theory)

---

## <a id="p1796"></a>1796. Second Largest Digit in a String

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/second-largest-digit-in-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/1796-second-largest-digit-in-a-string/)

### Bài toán hỏi gì

Cho một chuỗi gồm chữ thường và chữ số. Trả về chữ số **lớn thứ hai** trong các chữ số **khác nhau** xuất hiện trong chuỗi, hoặc -1 nếu chuỗi có ít hơn hai chữ số khác nhau.

### Cách nghĩ

- **Cách dễ nghĩ:** gom các chữ số vào một tập hợp, sắp xếp giảm dần rồi lấy phần tử thứ hai. Đúng, và vì chỉ có 10 chữ số nên cũng đủ nhanh.
- **Gọn hơn:** ta chỉ cần **hai giá trị lớn nhất khác nhau**, nên giữ hai biến `first` và `second` khi duyệt một lượt. Đây là mẫu "top 2" dùng lại được ở rất nhiều bài.
- Chỗ dễ sai là chữ **khác nhau**: với chuỗi `"abc1111"` đáp án là -1, không phải 1. Vì vậy khi gặp chữ số **bằng** `first` thì bỏ qua, không đẩy nó xuống làm `second`.
- Khởi tạo cả hai bằng -1 giúp trả về đúng -1 khi không đủ chữ số, khỏi xử lý riêng.

### Kiến thức cần có trước

- Nhận biết ký tự chữ số và đổi sang giá trị (`ch - '0'`).
- Mẫu cập nhật giá trị lớn nhất khi duyệt mảng.

### Ý tưởng và sơ đồ

Quy tắc cập nhật cho mỗi chữ số `d`:

```mermaid
flowchart TD
    D["Gặp chữ số d"] --> Q1{"d > first?"}
    Q1 -- "Có" --> A["second = first<br/>first = d"]
    Q1 -- "Không" --> Q2{"second < d < first?"}
    Q2 -- "Có" --> B["second = d"]
    Q2 -- "Không (d = first hoặc d <= second)" --> C["Bỏ qua"]
```

Ví dụ `"dfa12321afd"`: các chữ số lần lượt 1, 2, 3, 2, 1.

```mermaid
flowchart LR
    S["first=-1, second=-1"] --> A["1: first=1, second=-1"]
    A --> B["2: first=2, second=1"]
    B --> C["3: first=3, second=2"]
    C --> D["2, 1: không đổi"]
    D --> R(["Trả về 2"])
```

### Các bước giải

1. Đặt `first = second = -1`.
2. Duyệt chuỗi; bỏ qua chữ cái.
3. Với chữ số `d`: nếu `d > first` thì `second = first`, `first = d`; nếu `second < d < first` thì `second = d`.
4. Trả về `second`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **giữ top k khi duyệt** (k nhỏ): cập nhật theo thứ tự từ lớn xuống, đẩy giá trị cũ xuống một bậc.
- Luôn đọc kỹ chữ "khác nhau" (distinct): nó quyết định có so sánh `>` hay `>=`.
- Giá trị khởi tạo -1 vừa là "chưa có", vừa là đáp án mặc định, giúp code gọn.

### Bài nâng cao gợi ý

- [414. Third Maximum Number](#p0414): cùng mẫu nhưng giữ ba giá trị khác nhau, và có quy tắc dự phòng khi không đủ.
- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628): giữ đồng thời ba số lớn nhất và hai số nhỏ nhất.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): khi k lớn, chuyển sang heap hoặc quickselect.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

---

## <a id="p1805"></a>1805. Number of Different Integers in a String

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-different-integers-in-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/1805-number-of-different-integers-in-a-string/)

### Bài toán hỏi gì

Một chuỗi gồm chữ thường và chữ số. Mỗi dãy chữ số liên tiếp dài nhất được xem là một số nguyên; đếm xem có bao nhiêu số nguyên **khác nhau**, biết rằng các số 0 ở đầu không làm số khác đi.

### Cách nghĩ

- **Ngây thơ:** tách các dãy chữ số, chuyển sang kiểu số nguyên rồi bỏ vào tập hợp. Vấn đề: một dãy có thể dài hàng trăm chữ số, vượt xa `int` hay `long`. Python thì ổn, các ngôn ngữ khác sẽ tràn hoặc mất độ chính xác.
- **Câu hỏi đúng:** ta có thật sự cần **giá trị** của số không? Không, ta chỉ cần biết hai số có **bằng nhau** không. Hai dãy chữ số biểu diễn cùng một số khi và chỉ khi chúng giống nhau sau khi bỏ số 0 ở đầu.
- Vậy hãy **chuẩn hóa** mỗi dãy thành dạng chuỗi chuẩn (bỏ số 0 đầu, nhưng giữ lại ít nhất một chữ số để `"000"` thành `"0"`), rồi đếm bằng tập hợp chuỗi.

### Kiến thức cần có trước

- Duyệt chuỗi bằng hai chỉ số để cắt ra các đoạn liên tiếp cùng loại.
- Tập hợp băm (`set`, `Set`, `HashSet`) để đếm phần tử khác nhau.

### Ý tưởng và sơ đồ

Với `word = "a1b01c001"`:

```mermaid
flowchart LR
    A["Dãy '1'"] --> N1["chuẩn hóa: '1'"]
    B["Dãy '01'"] --> N2["chuẩn hóa: '1'"]
    C["Dãy '001'"] --> N3["chuẩn hóa: '1'"]
    N1 --> S["Tập hợp {'1'}"]
    N2 --> S
    N3 --> S
    S --> R(["Kết quả 1"])
```

Quy trình xử lý từng vị trí:

```mermaid
flowchart TD
    X["Đứng ở vị trí i"] --> Q{"word[i] là chữ số?"}
    Q -- "Không" --> SKIP["i += 1"] --> X
    Q -- "Có" --> J["Kéo j đến hết dãy chữ số"]
    J --> Z["Bỏ số 0 đầu khi còn hơn 1 chữ số"]
    Z --> ADD["Thêm word[i..j) vào tập"] --> NEXT["i = j"] --> X
```

### Các bước giải

1. Tạo tập hợp rỗng.
2. Duyệt chuỗi; gặp chữ cái thì bỏ qua.
3. Gặp chữ số: tìm `j` là vị trí kết thúc dãy, dời `i` qua các số 0 đầu khi `i < j - 1`.
4. Thêm chuỗi con `word[i..j)` vào tập, gán `i = j`.
5. Trả về kích thước tập.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xét một số lần không đổi (kể cả khi băm chuỗi con).
- **Bộ nhớ:** O(n) cho tập hợp.

### Sau bài này bạn nên biết

- Khi chỉ cần **so sánh bằng nhau**, hãy chuẩn hóa về một dạng chuẩn thay vì tính giá trị: tránh được tràn số.
- Ca biên của chuẩn hóa: dãy toàn số 0 phải thành `"0"`, không phải chuỗi rỗng.
- Mẫu "cắt chuỗi thành các đoạn liên tiếp cùng loại" bằng hai chỉ số xuất hiện rất thường xuyên.

### Bài nâng cao gợi ý

- [1796. Second Largest Digit in a String](#p1796): cùng kiểu duyệt chuỗi lẫn chữ và số, đơn giản hơn.
- [929. Unique Email Addresses](#p0929): chuẩn hóa chuỗi theo quy tắc rồi đếm bằng tập hợp.
- [1985. Find the Kth Largest Integer in the Array](04-xu-ly-chuoi.md#p1985): so sánh các số dạng chuỗi rất dài mà không chuyển sang số.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

---

## <a id="p1814"></a>1814. Count Nice Pairs in an Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-nice-pairs-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/1814-count-nice-pairs-in-an-array/)

### Bài toán hỏi gì

Gọi `rev(x)` là số viết ngược của `x`. Đếm số cặp chỉ số `i < j` thỏa `nums[i] + rev(nums[j]) = nums[j] + rev(nums[i])`, lấy kết quả theo modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp, O(n²). Với `n` tới 10^5 là khoảng 5·10^9 cặp, quá chậm.
- **Mẹo then chốt: tách biến.** Điều kiện trộn lẫn `i` và `j` ở cả hai vế. Chuyển vế để mỗi vế chỉ chứa một chỉ số: `nums[i] - rev(nums[i]) = nums[j] - rev(nums[j])`.
- Giờ mỗi phần tử có một **khóa** riêng `key(x) = x - rev(x)`, và một cặp "đẹp" đúng khi hai phần tử có **cùng khóa**. Bài toán đếm cặp phức tạp biến thành bài **đếm cặp bằng nhau**, như [1512. Number of Good Pairs](#p1512).
- Đếm cặp bằng nhau trong một lượt: khi gặp phần tử có khóa `k`, nó ghép được với mọi phần tử **trước đó** có cùng khóa. Bảng băm lưu số lần đã gặp mỗi khóa.

### Kiến thức cần có trước

- Đảo chữ số của một số bằng `% 10` và `/ 10`.
- Bảng băm đếm tần suất.
- Đếm cặp bằng nhau: một nhóm `c` phần tử cho `c(c-1)/2` cặp.

### Ý tưởng và sơ đồ

Với `nums = [42, 11, 1, 97]`:

```mermaid
flowchart LR
    A["42: 42 - 24 = 18"] --> K18["khóa 18"]
    D["97: 97 - 79 = 18"] --> K18
    B["11: 11 - 11 = 0"] --> K0["khóa 0"]
    C["1: 1 - 1 = 0"] --> K0
    K18 --> R(["1 + 1 = 2 cặp"])
    K0 --> R
```

Duyệt một lượt và cộng dồn:

```mermaid
flowchart TD
    X["Lấy x"] --> K["key = x - rev(x)"]
    K --> A["ans += seen[key]<br/>(ghép với các phần tử trước cùng khóa)"]
    A --> U["seen[key] += 1"]
    U --> N{"Còn phần tử?"}
    N -- "Còn" --> X
    N -- "Hết" --> R(["Trả về ans mod 10^9+7"])
```

### Các bước giải

1. Tạo bảng băm `seen` (khóa → số lần đã gặp), `ans = 0`.
2. Với mỗi `x`: tính `key = x - rev(x)`.
3. Cộng `seen[key]` vào `ans` (lấy modulo), rồi tăng `seen[key]`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n · d), d ≤ 10 là số chữ số khi đảo số.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Mẫu **tách biến**: khi điều kiện cặp có dạng `f(i, j) = g(i, j)`, hãy thử chuyển vế thành `h(i) = h(j)`. Khi đó đếm cặp chỉ còn là gom nhóm theo khóa.
- Đếm cặp cùng khóa trong một lượt: "cộng số đã gặp rồi mới tăng" để mỗi cặp được đếm đúng một lần.
- Bẫy: số cặp có thể vượt 32 bit (tới khoảng 5·10^9), nên lấy modulo khi cộng hoặc dùng `long`.

### Bài nâng cao gợi ý

- [1512. Number of Good Pairs](#p1512): phiên bản cơ bản nhất của đếm cặp bằng nhau.
- [2364. Count Number of Bad Pairs](#p2364): cùng mẹo tách biến với khóa `nums[i] - i`.
- [2342. Max Sum of a Pair With Equal Sum of Digits](#p2342): gom nhóm theo khóa là tổng chữ số, rồi tối ưu trong mỗi nhóm.
- [2006. Count Number of Pairs With Absolute Difference K](#p2006): đếm cặp bằng bảng băm với điều kiện chênh lệch.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](#p0914) (Array, Counting, Hash Table, Math)
- [1512. Number of Good Pairs](#p1512) (Array, Counting, Hash Table, Math)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Counting, Hash Table, Math)
- [2001. Number of Pairs of Interchangeable Rectangles](#p2001) (Array, Counting, Hash Table, Math)
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183) (Array, Counting, Hash Table, Math)
- [2364. Count Number of Bad Pairs](#p2364) (Array, Counting, Hash Table, Math)

---

## <a id="p1817"></a>1817. Finding the Users Active Minutes

**Độ khó:** Trung bình · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/finding-the-users-active-minutes/) · [Lời giải 4 ngôn ngữ](../../medium/1817-finding-the-users-active-minutes/)

### Bài toán hỏi gì

Có một danh sách nhật ký, mỗi dòng gồm mã người dùng và phút họ thao tác. Số "phút hoạt động" của một người là số phút **khác nhau** mà họ xuất hiện. Trả về mảng độ dài `k`, ô thứ `j` (đếm từ 1) là số người có đúng `j` phút hoạt động.

### Cách nghĩ

- **Ngây thơ:** với mỗi người, quét lại toàn bộ nhật ký để gom phút rồi loại trùng: O(n²).
- **Hai câu hỏi tách rời:** (1) mỗi người có bao nhiêu phút khác nhau? (2) có bao nhiêu người cho mỗi con số đó?
- Câu (1) là bài toán **gom nhóm theo khóa và loại trùng**: bảng băm từ người dùng đến một tập (set) các phút. Set tự xử lý chuyện cùng một phút xuất hiện nhiều lần.
- Câu (2) là **đếm theo kích thước**: duyệt các set, tăng ô `size - 1`. Đề đảm bảo kích thước không vượt quá `k`.

### Kiến thức cần có trước

- Bảng băm và tập hợp (`dict`/`set`, `Map`/`Set`, `Dictionary`/`HashSet`).
- Mẫu gom nhóm theo khóa như trong [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

Ví dụ nhật ký `[[0,5],[1,2],[0,2],[0,5],[1,3]]`, `k = 5`:

```mermaid
flowchart LR
    L["Nhật ký"] --> U0["người 0: {5, 2}<br/>(phút 5 lặp bị loại)"]
    L --> U1["người 1: {2, 3}"]
    U0 -- "kích thước 2" --> A["answer[1] += 1"]
    U1 -- "kích thước 2" --> A
    A --> R(["[0, 2, 0, 0, 0]"])
```

```mermaid
flowchart TD
    S["Mỗi dòng (user, phút)"] --> M["minutes[user].add(phút)"]
    M --> D{"Hết nhật ký?"}
    D -- "Chưa" --> S
    D -- "Rồi" --> C["Với mỗi set: answer[size - 1]++"]
    C --> R(["Trả về answer"])
```

### Các bước giải

1. Tạo bảng băm `minutes`: mã người dùng → tập phút.
2. Duyệt nhật ký, thêm phút vào tập của người tương ứng.
3. Tạo mảng `answer` gồm `k` số 0.
4. Với mỗi tập, tăng `answer[kích thước - 1]`.
5. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n) trung bình, mỗi dòng nhật ký một thao tác băm.
- **Bộ nhớ:** O(n) cho các tập.

### Sau bài này bạn nên biết

- Mẫu **"map của set"**: gom theo khóa đồng thời loại trùng trong một bước.
- Mẫu **đếm tần suất của tần suất**: sau khi có số đo cho mỗi đối tượng, đếm xem mỗi số đo xuất hiện bao nhiêu lần.
- Cẩn thận lệch chỉ số: ô `j` (đếm từ 1) nằm ở chỉ số `j - 1`.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom nhóm theo khóa chuẩn hóa bằng bảng băm.
- [347. Top K Frequent Elements](#p0347): đếm tần suất rồi gom theo tần suất (bucket).
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): cũng là đếm rồi xếp theo tần suất.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p1832"></a>1832. Check if the Sentence Is Pangram

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-the-sentence-is-pangram/) · [Lời giải 4 ngôn ngữ](../../easy/1832-check-if-the-sentence-is-pangram/)

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm chữ thường tiếng Anh. Kiểm tra xem chuỗi có chứa đủ cả 26 chữ cái (mỗi chữ ít nhất một lần) hay không.

### Cách nghĩ

- **Ngây thơ:** với từng chữ từ `a` tới `z`, quét cả chuỗi xem có chữ đó không: O(26 · n). Vẫn chạy được, nhưng quét lặp lại 26 lần là thừa.
- **Câu hỏi đúng:** ta chỉ cần biết mỗi chữ **có xuất hiện hay không**, không cần đếm bao nhiêu lần. Vậy chỉ cần một "tập" 26 cờ đúng/sai, cập nhật trong một lượt duyệt.
- **Tập nhỏ cố định thì dùng bit:** 26 cờ vừa khít trong các bit của một số nguyên 32 bit. Bật bit `ch - 'a'` cho mỗi ký tự; cuối cùng chuỗi đủ chữ khi cả 26 bit thấp đều bật, tức `seen == 2^26 - 1`.
- Có thể dùng `set` hay mảng boolean 26 phần tử: cùng ý tưởng. Mặt nạ bit chỉ gọn và nhanh hơn, và là kỹ thuật dùng lại ở nhiều bài khó.

### Kiến thức cần có trước

- Mã ký tự: `ch - 'a'` cho chỉ số 0..25.
- Phép bit: dịch trái `1 << i`, OR `|`, so sánh với mặt nạ `(1 << 26) - 1`.
- Ý niệm về tập hợp (hash set).

### Ý tưởng và sơ đồ

Mỗi ký tự bật một bit; bit đã bật thì bật lại không đổi gì:

```mermaid
flowchart TD
    C["Lấy ký tự ch"] --> B["seen = seen | (1 << (ch - 'a'))"]
    B --> M{"Còn ký tự?"}
    M -- "Còn" --> C
    M -- "Hết" --> Q{"seen == 2^26 - 1 ?"}
    Q -- "Đúng" --> T(["true: đủ 26 chữ"])
    Q -- "Sai" --> F(["false: thiếu chữ"])
```

Ví dụ thu nhỏ với bảng chữ chỉ 4 chữ `a..d` (mặt nạ đầy là `1111`), chuỗi `"badcab"`:

```mermaid
flowchart LR
    S["0000"] --> A["b: 0010"] --> B["a: 0011"] --> C["d: 1011"] --> D["c: 1111"]
    D --> R(["Đã đầy, các ký tự sau không đổi gì"])
```

### Các bước giải

1. Khởi tạo `seen = 0`.
2. Với mỗi ký tự `ch`, thực hiện `seen |= 1 << (ch - 'a')`.
3. Trả về `seen == (1 << 26) - 1`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xét một lần.
- **Bộ nhớ:** O(1), chỉ một số nguyên.

### Sau bài này bạn nên biết

- **"Có hay không" thì dùng tập, không cần bộ đếm.** Đọc kỹ đề để chọn cấu trúc vừa đủ.
- **Tập con của một tập nhỏ cố định (≤ 32 hoặc ≤ 64 phần tử) biểu diễn bằng mặt nạ bit**: hợp là `|`, giao là `&`, kiểm tra phần tử là `(mask >> i) & 1`.
- Có thể dừng sớm ngay khi mặt nạ đầy, hữu ích khi chuỗi rất dài.
- Bài giả định chỉ có chữ thường; nếu có chữ hoa hay ký tự khác phải chuẩn hóa hoặc lọc trước, nếu không phép dịch bit sẽ sai.

### Bài nâng cao gợi ý

- [242. Valid Anagram](#p0242): cũng đếm chữ cái, nhưng phải so sánh số lần xuất hiện chứ không chỉ có/không.
- [318. Maximum Product of Word Lengths](05-toan-va-bit.md#p0318): mỗi từ thành một mặt nạ 26 bit, kiểm tra hai từ không chung chữ bằng `a & b == 0`.
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915): mặt nạ bit chẵn lẻ kết hợp tổng tiền tố, bước nâng cao của kỹ thuật này.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

---

## <a id="p1844"></a>1844. Replace All Digits with Characters

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/replace-all-digits-with-characters/) · [Lời giải 4 ngôn ngữ](../../easy/1844-replace-all-digits-with-characters/)

### Bài toán hỏi gì

Chuỗi có chữ cái ở các vị trí chẵn và chữ số ở các vị trí lẻ. Thay mỗi chữ số bằng chữ cái đứng ngay trước nó **dịch tới** trong bảng chữ cái đúng bằng giá trị chữ số đó, rồi trả về chuỗi mới.

### Cách nghĩ

- Mỗi chữ số chỉ phụ thuộc vào **hàng xóm bên trái**, và hàng xóm đó luôn là một chữ cái gốc (chữ cái không bao giờ bị thay). Vì thế các vị trí độc lập với nhau, không có hiệu ứng dây chuyền.
- Vậy chỉ cần đi qua các vị trí lẻ, mỗi vị trí làm một phép tính.
- Phép "dịch chữ cái" chính là **cộng trên mã ký tự**: `'a'` có mã 97, `'a' + 3` là mã 100, tức `'d'`. Đề đảm bảo kết quả không vượt quá `'z'`, nên không cần quay vòng.
- Điểm kỹ thuật duy nhất: chuỗi trong Python, JS, C# là **bất biến**, nên ta chép ra mảng ký tự, sửa rồi ghép lại, thay vì nối chuỗi từng bước.

### Kiến thức cần có trước

- Mã ký tự: `ord`/`chr` trong Python, `charCodeAt`/`String.fromCharCode` trong JS/TS, ép kiểu `(char)` trong C#.
- Đổi chữ số thành số: `c - '0'`.
- Chuỗi bất biến và cách dùng mảng ký tự để sửa.

### Ý tưởng và sơ đồ

Với `s = "a1b2c3"`:

```mermaid
flowchart LR
    S["a 1 b 2 c 3"] --> P1["i = 1: a + 1 = b"]
    P1 --> P2["i = 3: b + 2 = d"]
    P2 --> P3["i = 5: c + 3 = f"]
    P3 --> R(["abbdcf"])
```

Quy tắc cho từng vị trí:

```mermaid
flowchart TD
    X["Vị trí i"] --> Q{"i lẻ?"}
    Q -- "Không" --> K["Giữ nguyên chữ cái"]
    Q -- "Có" --> T["chars[i] = chr(code(chars[i-1]) + digit)"]
```

### Các bước giải

1. Chép chuỗi vào mảng ký tự `chars`.
2. Với mỗi chỉ số lẻ `i`, đặt `chars[i]` bằng ký tự có mã `mã(chars[i-1]) + chữ số chars[i]`.
3. Ghép mảng thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi vị trí xử lý một lần.
- **Bộ nhớ:** O(n) cho mảng ký tự (cần thiết vì chuỗi bất biến).

### Sau bài này bạn nên biết

- Phép biến đổi chữ cái (mã Caesar, dịch chữ) quy về **số học trên mã ký tự**.
- Trước khi lo "hiệu ứng dây chuyền", hãy kiểm tra xem kết quả mới có bị dùng lại không. Ở đây không, nên một lượt là đủ.
- Nối chuỗi trong vòng lặp có thể tốn O(n²) ở một số ngôn ngữ; dùng mảng ký tự hoặc `StringBuilder`.
- Nếu đề cho phép vượt `'z'`, cần lấy dư 26 để quay vòng.

### Bài nâng cao gợi ý

- [848. Shifting Letters](18-mang-cong-don-va-cay-fenwick.md#p0848): mỗi chữ bị dịch nhiều lần, cần tổng hậu tố và quay vòng mod 26.
- [1309. Decrypt String from Alphabet to Integer Mapping](04-xu-ly-chuoi.md#p1309): giải mã chuỗi số thành chữ cái, có ký hiệu đặc biệt.
- [709. To Lower Case](04-xu-ly-chuoi.md#p0709): một phép biến đổi khác trên mã ký tự.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String)
- [6. Zigzag Conversion](04-xu-ly-chuoi.md#p0006) (String)
- [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](#p0012) (String)

---

## <a id="p1848"></a>1848. Minimum Distance to the Target Element

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-distance-to-the-target-element/) · [Lời giải 4 ngôn ngữ](../../easy/1848-minimum-distance-to-the-target-element/)

### Bài toán hỏi gì

Cho mảng số nguyên, một giá trị đích chắc chắn có trong mảng, và một vị trí xuất phát `start`. Trả về khoảng cách nhỏ nhất `|i - start|` trong các vị trí `i` chứa giá trị đích.

### Cách nghĩ

- **Cách thẳng:** duyệt toàn bộ mảng, mỗi khi gặp giá trị đích thì cập nhật min của `|i - start|`. O(n), hoàn toàn đủ tốt.
- **Câu hỏi hay hơn:** ta có cần nhìn hết mảng không? Nếu xét các vị trí theo **khoảng cách tăng dần** từ `start` (0, rồi 1, rồi 2...), thì lần đầu tiên gặp đích chính là đáp án, có thể dừng ngay.
- Đây là ý tưởng "lan ra từ tâm", giống BFS trên một đường thẳng: mỗi "vòng" `d` chỉ có hai ô là `start - d` và `start + d`.
- Trường hợp xấu nhất vẫn O(n), nhưng khi đích ở gần `start` thì nhanh hơn nhiều. Quan trọng hơn: cách nghĩ này dùng lại được cho các bài "tìm thứ gần nhất".

### Kiến thức cần có trước

- Duyệt mảng, kiểm tra chỉ số nằm trong biên.
- Giá trị tuyệt đối và khái niệm khoảng cách trên trục số.

### Ý tưởng và sơ đồ

Với `nums = [5, 3, 6, 3, 5]`, đích `5`, `start = 2`:

```mermaid
flowchart LR
    D0["d = 0: ô 2 là 6"] --> D1["d = 1: ô 1 là 3, ô 3 là 3"]
    D1 --> D2["d = 2: ô 0 là 5"]
    D2 --> R(["Trả về 2"])
```

Mỗi vòng kiểm tra hai phía, nhớ kiểm tra biên trước khi đọc:

```mermaid
flowchart TD
    A["d = 0, 1, 2, ..."] --> L{"start - d hợp lệ<br/>và bằng đích?"}
    L -- "Có" --> OK(["Trả về d"])
    L -- "Không" --> R{"start + d hợp lệ<br/>và bằng đích?"}
    R -- "Có" --> OK
    R -- "Không" --> A
```

### Các bước giải

1. Cho `d` chạy từ 0 đến `n - 1`.
2. Nếu `start - d >= 0` và `nums[start - d]` bằng đích, trả về `d`.
3. Nếu `start + d < n` và `nums[start + d]` bằng đích, trả về `d`.
4. (Không bao giờ tới đây vì đích luôn tồn tại; trả về -1 để phòng.)

### Độ phức tạp

- **Thời gian:** O(n) trong trường hợp xấu nhất, thường ít hơn.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"lan ra từ tâm"**: khi cần phần tử gần nhất, duyệt theo khoảng cách tăng dần để dừng sớm.
- Luôn kiểm tra biên **trước** khi truy cập mảng, nhất là khi đi về hai phía.
- Với nhiều truy vấn trên cùng một mảng, nên tiền xử lý (ví dụ lưu danh sách vị trí của mỗi giá trị rồi tìm nhị phân) thay vì quét lại.

### Bài nâng cao gợi ý

- [821. Shortest Distance to a Character](02-hai-con-tro.md#p0821): khoảng cách gần nhất cho **mọi** vị trí, giải bằng hai lượt trái và phải.
- [1779. Find Nearest Point That Has the Same X or Y Coordinate](12-ma-tran-khoang-mo-phong.md#p1779): tìm điểm gần nhất theo khoảng cách Manhattan.
- [2515. Shortest Distance to Target String in a Circular Array](04-xu-ly-chuoi.md#p2515): cùng ý tưởng nhưng trên mảng vòng.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1859"></a>1859. Sorting the Sentence

**Độ khó:** Dễ · **Tag:** String, Sorting, Bubble Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/sorting-the-sentence/) · [Lời giải 4 ngôn ngữ](../../easy/1859-sorting-the-sentence/)

### Bài toán hỏi gì

Một câu có tối đa chín từ đã bị xáo trộn, và mỗi từ được gắn thêm ở cuối một chữ số cho biết vị trí ban đầu của nó (đếm từ 1). Hãy khôi phục câu gốc.

### Cách nghĩ

- **Ngây thơ:** tách câu thành các từ, sắp xếp theo chữ số cuối, rồi bỏ chữ số và nối lại. O(k log k) với k từ, hoàn toàn chạy được.
- **Câu hỏi tốt hơn:** ta có thực sự cần *so sánh* các từ với nhau không? Không: mỗi từ đã **tự khai** vị trí đích của nó. Khi khóa sắp xếp là các số nguyên nhỏ, khác nhau và phủ kín `1..k`, việc "sắp xếp" chỉ là **đặt mỗi phần tử vào đúng ô**.
- Đây là tư tưởng của sắp xếp đếm (counting sort) ở dạng đơn giản nhất: khóa chính là chỉ số.
- Chi tiết nhỏ: chữ số chỉ có một ký tự (vì tối đa 9 từ), nên vị trí là ký tự cuối, phần còn lại là từ gốc.

### Kiến thức cần có trước

- Tách chuỗi theo dấu cách và nối mảng chuỗi.
- Chuyển ký tự chữ số thành số (`int(c)`, `Number(c)`, `c - '0'`).

### Ý tưởng và sơ đồ

Ví dụ `"is2 sentence4 This1 a3"`:

```mermaid
flowchart LR
    W1["is2"] -- "ô 2" --> R2["[_, is, _, _]"]
    W2["sentence4"] -- "ô 4" --> R4["[_, is, _, sentence]"]
    W3["This1"] -- "ô 1" --> R1["[This, is, _, sentence]"]
    W4["a3"] -- "ô 3" --> R3["[This, is, a, sentence]"]
    R2 --> R4 --> R1 --> R3 --> OUT(["'This is a sentence'"])
```

```mermaid
flowchart TD
    S["Tách câu thành các từ"] --> L["Lấy từ w"]
    L --> P["p = chữ số cuối của w"]
    P --> PUT["result[p - 1] = w bỏ ký tự cuối"]
    PUT --> Q{"Còn từ?"}
    Q -- "Còn" --> L
    Q -- "Hết" --> J(["Nối result bằng dấu cách"])
```

### Các bước giải

1. Tách chuỗi thành mảng từ.
2. Tạo mảng `result` cùng độ dài.
3. Với mỗi từ, đọc ký tự cuối làm vị trí `p`, đặt phần còn lại vào `result[p - 1]`.
4. Nối `result` bằng một dấu cách.

### Độ phức tạp

- **Thời gian:** O(L), L là độ dài chuỗi: mỗi ký tự được xử lý hằng số lần.
- **Bộ nhớ:** O(L) cho các từ và chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi khóa là **chỉ số đích** (hoán vị của `1..k`), sắp xếp chỉ là phân phối vào ô: O(k) thay vì O(k log k).
- Nhớ chuyển vị trí đếm từ 1 sang chỉ số đếm từ 0.
- Nếu vị trí có thể nhiều chữ số, phải tách phần số ở cuối cẩn thận (đọc ngược đến khi gặp ký tự không phải chữ số).

### Bài nâng cao gợi ý

- [1528. Shuffle String](#p1528): cùng ý tưởng "đặt mỗi ký tự vào ô chỉ số của nó".
- [1451. Rearrange Words in a Sentence](04-xu-ly-chuoi.md#p1451): sắp xếp từ theo độ dài, cần sắp xếp ổn định thật sự.
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): thao tác tách và nối từ trong câu, xử lý dấu cách thừa.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Sorting, String)
- [75. Sort Colors](02-hai-con-tro.md#p0075) (Bubble Sort, Sorting)
- [179. Largest Number](11-tham-lam.md#p0179) (Sorting, String)
- [242. Valid Anagram](#p0242) (Sorting, String)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Sorting, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Sorting, String)

---

## <a id="p1897"></a>1897. Redistribute Characters to Make All Strings Equal

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/) · [Lời giải 4 ngôn ngữ](../../easy/1897-redistribute-characters-to-make-all-strings-equal/)

### Bài toán hỏi gì

Cho một danh sách chuỗi. Mỗi thao tác được lấy một ký tự từ chuỗi bất kỳ và chèn vào vị trí bất kỳ của chuỗi khác. Hỏi có thể làm cho tất cả các chuỗi giống hệt nhau hay không.

### Cách nghĩ

- **Ngây thơ:** tìm cách mô phỏng các bước di chuyển ký tự. Không cần thiết và rất rối.
- **Câu hỏi mở khóa:** thao tác cho phép đặt ký tự **ở bất kỳ đâu**, vậy điều gì **không đổi** qua mọi thao tác? Tổng số lần xuất hiện của mỗi chữ cái trên toàn bộ danh sách. Thứ tự ký tự thì hoàn toàn tự do.
- Cuối cùng, `n` chuỗi giống nhau nên mỗi chữ cái phải được chia **đều** cho `n` chuỗi. Điều kiện cần: số lần xuất hiện của mỗi chữ cái chia hết cho `n`.
- Điều kiện này cũng đủ: nếu mọi chữ cái chia hết, ta chia mỗi chữ cái thành `n` phần bằng nhau và sắp xếp mỗi chuỗi theo cùng thứ tự.
- Vậy bài toán chỉ còn là **đếm tần suất**.

### Kiến thức cần có trước

- Đếm tần suất ký tự bằng mảng 26 ô (hoặc bảng băm), như [242. Valid Anagram](#p0242).
- Tư duy **bất biến**: tìm đại lượng không đổi qua các thao tác.

### Ý tưởng và sơ đồ

Với `["abc", "aabc", "bc"]` (n = 3): `a` xuất hiện 3 lần, `b` 3 lần, `c` 3 lần, đều chia hết cho 3, mỗi chuỗi sẽ thành `"abc"`.

```mermaid
flowchart LR
    W["abc, aabc, bc"] --> C["Đếm toàn bộ:<br/>a = 3, b = 3, c = 3"]
    C --> Q{"Mọi số đếm<br/>chia hết cho n = 3?"}
    Q -- "Có" --> T(["true: mỗi chuỗi là abc"])
```

Ngược lại với `["ab", "a"]` (n = 2): `a` = 2 chia hết, nhưng `b` = 1 thì không, nên trả về false.

```mermaid
flowchart TD
    S["counts[26] = 0"] --> A["Với mỗi chuỗi, mỗi ký tự:<br/>counts[ký tự] += 1"]
    A --> Q{"Có counts[x] mod n ≠ 0?"}
    Q -- "Có" --> F(["false"])
    Q -- "Không" --> T(["true"])
```

### Các bước giải

1. Đếm số lần xuất hiện của từng chữ cái trên mọi chuỗi.
2. Gọi `n` là số chuỗi.
3. Trả về true nếu mọi số đếm chia hết cho `n`, ngược lại false.

### Độ phức tạp

- **Thời gian:** O(L), L là tổng độ dài các chuỗi.
- **Bộ nhớ:** O(1), mảng 26 phần tử.

### Sau bài này bạn nên biết

- **Tìm bất biến:** khi thao tác cho phép sắp xếp lại tự do, chỉ còn tần suất là quan trọng.
- Chứng minh cả hai chiều: điều kiện chia hết là **cần** (vì chia đều) và **đủ** (vì dựng được lời giải).
- Đếm bằng mảng 26 ô nhanh và gọn hơn bảng băm khi bảng chữ cái nhỏ và cố định.

### Bài nâng cao gợi ý

- [242. Valid Anagram](#p0242): so sánh tần suất của hai chuỗi, mẫu đếm cơ bản nhất.
- [383. Ransom Note](#p0383): kiểm tra một kho ký tự có đủ để ghép một chuỗi khác.
- [1657. Determine if Two Strings Are Close](#p1657): bất biến phức tạp hơn, gồm tập chữ cái và đa tập các tần suất.
- [1347. Minimum Number of Steps to Make Two Strings Anagram](#p1347): từ "có làm được không" sang "cần ít nhất bao nhiêu bước", vẫn dựa trên chênh lệch tần suất.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p1913"></a>1913. Maximum Product Difference Between Two Pairs

**Độ khó:** Dễ · **Tag:** Array, Sorting, Quicksort · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-product-difference-between-two-pairs/) · [Lời giải 4 ngôn ngữ](../../easy/1913-maximum-product-difference-between-two-pairs/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương có ít nhất bốn phần tử. Chọn bốn vị trí khác nhau, chia thành hai cặp sao cho tích cặp thứ nhất trừ tích cặp thứ hai lớn nhất có thể, rồi trả về hiệu đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn bốn chỉ số và mọi cách chia cặp: O(n⁴), không thể dùng với n = 10^4.
- **Câu hỏi mở khóa:** muốn `a·b − c·d` lớn nhất thì cần gì? Số bị trừ `a·b` **lớn nhất**, số trừ `c·d` **nhỏ nhất**. Hai yêu cầu này độc lập với nhau.
- Với các số **dương**, tích lớn nhất của hai phần tử là tích của **hai số lớn nhất**, tích nhỏ nhất là tích của **hai số nhỏ nhất**. Khi mảng có ít nhất bốn phần tử, hai cặp này dùng bốn vị trí khác nhau, nên không có xung đột.
- Sắp xếp rồi lấy hai đầu là đủ (O(n log n)). Nhưng ta chỉ cần bốn giá trị, nên một lượt duyệt giữ "top 2" và "bottom 2" đạt O(n).

### Kiến thức cần có trước

- Tính chất của tích các số dương: số lớn hơn cho tích lớn hơn.
- Kỹ thuật cập nhật "hai giá trị lớn nhất" trong một lần duyệt (đẩy giá trị cũ xuống khi có giá trị mới lớn hơn).

### Ý tưởng và sơ đồ

Duyệt `nums = [5, 6, 2, 7, 4]`, theo dõi `big1 ≥ big2` và `small1 ≤ small2`:

```mermaid
flowchart LR
    A["x = 5<br/>big: 5, 0<br/>small: 5, ∞"] --> B["x = 6<br/>big: 6, 5<br/>small: 5, 6"]
    B --> C["x = 2<br/>big: 6, 5<br/>small: 2, 5"]
    C --> D["x = 7<br/>big: 7, 6<br/>small: 2, 5"]
    D --> E["x = 4<br/>big: 7, 6<br/>small: 2, 4"]
    E --> R(["7·6 − 2·4 = 34"])
```

Cách cập nhật "top 2" cho mỗi `x`:

```mermaid
flowchart TD
    X["Phần tử x"] --> Q1{"x > big1?"}
    Q1 -- "Có" --> U1["big2 = big1, big1 = x"]
    Q1 -- "Không" --> Q2{"x > big2?"}
    Q2 -- "Có" --> U2["big2 = x"]
    Q2 -- "Không" --> K["Giữ nguyên"]
```

"Bottom 2" cập nhật đối xứng với dấu `<`.

### Các bước giải

1. Khởi tạo `big1 = big2 = 0`, `small1 = small2 = +∞`.
2. Với mỗi `x`: cập nhật cặp lớn nhất và cặp nhỏ nhất như sơ đồ.
3. Trả về `big1·big2 − small1·small2`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài toán tối ưu một **hiệu** thường tách được thành hai bài: cực đại số bị trừ và cực tiểu số trừ.
- Khi chỉ cần k phần tử lớn hoặc nhỏ nhất với k rất nhỏ, theo dõi trực tiếp trong một lượt nhanh hơn sắp xếp.
- Cẩn thận: nếu mảng có số âm, tích nhỏ nhất có thể đến từ một số âm lớn nhân một số dương lớn; lời giải này dựa vào giả thiết mọi số đều dương.
- Giá trị tối đa 10^4 · 10^4 = 10^8 vẫn nằm trong kiểu `int` 32 bit.

### Bài nâng cao gợi ý

- [1464. Maximum Product of Two Elements in an Array](#p1464): cùng kỹ thuật giữ hai giá trị lớn nhất.
- [628. Maximum Product of Three Numbers](05-toan-va-bit.md#p0628): có số âm, phải cân nhắc cả hai số nhỏ nhất.
- [414. Third Maximum Number](#p0414): mở rộng sang "top 3" với giá trị phân biệt.

### Bài liên quan (cùng tag)

- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Quicksort, Sorting)
- [75. Sort Colors](02-hai-con-tro.md#p0075) (Array, Quicksort, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Quicksort, Sorting)
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976) (Array, Quicksort, Sorting)
- [1122. Relative Sort Array](17-sap-xep-heap-chia-de-tri.md#p1122) (Array, Quicksort, Sorting)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)

---

## <a id="p1920"></a>1920. Build Array from Permutation

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/build-array-from-permutation/) · [Lời giải 4 ngôn ngữ](../../easy/1920-build-array-from-permutation/)

### Bài toán hỏi gì

Cho một hoán vị của các số `0 .. n-1`. Tạo mảng mới mà phần tử thứ `i` là giá trị nhận được khi "nhảy" theo mảng hai lần từ `i`, tức `nums[nums[i]]`.

### Cách nghĩ

- **Cách thẳng:** tạo mảng kết quả mới, điền `ans[i] = nums[nums[i]]`. O(n) thời gian và O(n) bộ nhớ, hoàn toàn chấp nhận được.
- **Câu hỏi mở rộng:** làm được **tại chỗ** với O(1) bộ nhớ phụ không? Khó khăn là: nếu ghi đè `nums[i]` ngay, các vị trí sau còn cần giá trị cũ để tra cứu.
- **Mẹo mở khóa:** mọi giá trị đều nhỏ hơn `n`. Vậy một ô có thể chứa **hai số cùng lúc** dưới dạng `cũ + n · mới`:
  - `ô % n` vẫn cho giá trị cũ, để các bước sau tra cứu.
  - `ô / n` (chia nguyên) cho giá trị mới, đọc ra ở lượt cuối.
- Đây là kỹ thuật **mã hóa hai giá trị trong một số** theo hệ cơ số `n`, rất hay gặp khi bài yêu cầu O(1) bộ nhớ.

### Kiến thức cần có trước

- Phép chia nguyên và chia lấy dư.
- Ý tưởng dùng chính mảng làm nơi lưu trữ phụ, như trong [41. First Missing Positive](#p0041).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 0]` (`n = 3`), mỗi ô đổi thành `cũ + 3 · mới`, và luôn đọc giá trị cũ bằng `% 3`:

```mermaid
flowchart TD
    S["nums = [1, 2, 0]"] --> A["i = 0: mới = nums[1] % 3 = 2<br/>nums[0] = 1 + 3·2 = 7"]
    A --> B["i = 1: mới = nums[2] % 3 = 0<br/>nums[1] = 2 + 3·0 = 2"]
    B --> C["i = 2: mới = nums[0] % 3 = 7 % 3 = 1<br/>nums[2] = 0 + 3·1 = 3"]
    C --> D["Lượt 2: chia 3<br/>[7, 2, 3] → [2, 0, 1]"]
    D --> R(["Kết quả [2, 0, 1]"])
```

Ở bước `i = 2`, ô `nums[0]` đã bị ghi đè thành 7, nhưng `7 % 3 = 1` vẫn trả lại đúng giá trị cũ. Đó là lý do mẹo này an toàn.

### Các bước giải

1. Lượt 1: với mỗi `i`, cộng `n · (nums[nums[i]] % n)` vào `nums[i]`.
2. Lượt 2: với mỗi `i`, gán `nums[i] = nums[i] / n` (chia nguyên).
3. Trả về `nums`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1) phụ ngoài mảng đầu vào.

### Sau bài này bạn nên biết

- **Mã hóa hai giá trị nhỏ hơn `n` trong một ô**: `a + n · b`, đọc lại bằng `% n` và `/ n`.
- Luôn đọc giá trị cũ qua `% n`, kể cả khi ô đó chưa bị sửa (khi đó `% n` không làm gì).
- Kiểm tra tràn số: giá trị lớn nhất cỡ `n²`, ở đây rất nhỏ; với `n` lớn cần kiểu 64 bit.
- Lời giải tạo mảng mới vẫn là lựa chọn rõ ràng nhất khi không bị giới hạn bộ nhớ.

### Bài nâng cao gợi ý

- [41. First Missing Positive](#p0041): dùng chính mảng để đánh dấu, đạt O(1) bộ nhớ.
- [442. Find All Duplicates in an Array](#p0442): đánh dấu tại chỗ trên mảng giá trị `1..n`.
- [565. Array Nesting](#p0565): đi theo chuỗi `nums[nums[i]]...` thành các chu trình của hoán vị.
- [73. Set Matrix Zeroes](#p0073): lưu thông tin phụ ngay trong ma trận để tiết kiệm bộ nhớ.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Simulation)
- [495. Teemo Attacking](12-ma-tran-khoang-mo-phong.md#p0495) (Array, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Simulation)

---

## <a id="p1929"></a>1929. Concatenation of Array

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/concatenation-of-array/) · [Lời giải 4 ngôn ngữ](../../easy/1929-concatenation-of-array/)

### Bài toán hỏi gì

Cho một mảng độ dài `n`, tạo mảng độ dài `2n` gồm mảng ban đầu lặp lại hai lần liên tiếp.

### Cách nghĩ

- Bài khởi động: không có bẫy thuật toán, chỉ cần nhìn ra **quan hệ chỉ số**.
- Ô `i` và ô `i + n` của kết quả đều chứa `nums[i]`. Vậy một vòng lặp duy nhất điền được cả hai nửa.
- **Cấp phát một lần** mảng `2n` phần tử rồi điền vào tốt hơn việc nối dần từng phần tử (tránh cấp phát lại nhiều lần trong một số ngôn ngữ). Trong Python, `nums + nums` làm đúng việc đó.

### Kiến thức cần có trước

- Mảng, chỉ số, cấp phát mảng có kích thước cho trước.
- Phép nối danh sách trong Python (`+`).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 1]`, `n = 3`, mỗi phần tử được ghi vào hai vị trí:

```mermaid
flowchart LR
    N0["nums[0] = 1"] --> A0["ans[0]"]
    N0 --> A3["ans[3]"]
    N1["nums[1] = 2"] --> A1["ans[1]"]
    N1 --> A4["ans[4]"]
    N2["nums[2] = 1"] --> A2["ans[2]"]
    N2 --> A5["ans[5]"]
```

Kết quả: `[1, 2, 1, 1, 2, 1]`.

### Các bước giải

1. Tạo mảng `ans` độ dài `2n`.
2. Với mỗi `i` từ 0 đến `n − 1`: gán `ans[i] = nums[i]` và `ans[i + n] = nums[i]`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho mảng kết quả.

### Sau bài này bạn nên biết

- Viết được công thức chỉ số trực tiếp (`i` và `i + n`) thay vì mô phỏng từng bước.
- Biết trước kích thước kết quả thì cấp phát một lần.
- Mẫu "chỉ số vòng" `i % n` là bước tiếp theo tự nhiên: mảng nối đôi thường được dùng để xử lý mảng vòng tròn mà không cần nhân đôi thật.

### Bài nâng cao gợi ý

- [1470. Shuffle the Array](#p1470): cũng là bài sắp xếp lại theo công thức chỉ số, nhưng xen kẽ hai nửa.
- [189. Rotate Array](02-hai-con-tro.md#p0189): quay mảng tại chỗ, dùng tư duy chỉ số vòng `(i + k) % n`.
- [503. Next Greater Element II](07-ngan-xep.md#p0503): mảng vòng tròn, xử lý bằng cách duyệt "như thể" mảng đã nối đôi.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Simulation)
- [495. Teemo Attacking](12-ma-tran-khoang-mo-phong.md#p0495) (Array, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Simulation)

---

## <a id="p1935"></a>1935. Maximum Number of Words You Can Type

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-words-you-can-type/) · [Lời giải 4 ngôn ngữ](../../easy/1935-maximum-number-of-words-you-can-type/)

### Bài toán hỏi gì

Một câu gồm các từ chữ thường cách nhau bởi đúng một dấu cách, và một số phím chữ cái bị hỏng. Đếm xem có bao nhiêu từ trong câu gõ được trọn vẹn.

### Cách nghĩ

- Một từ gõ được khi và chỉ khi **không chứa** chữ cái hỏng nào.
- **Ngây thơ:** với mỗi ký tự của từ, quét lại cả chuỗi phím hỏng: O(độ dài câu · 26). Vẫn chạy được, nhưng câu hỏi "ký tự này có thuộc tập hỏng không?" là câu hỏi **thành viên tập hợp**, nên dùng tập băm hoặc mảng 26 ô boolean để trả lời trong O(1).
- Có thể dừng sớm ở ký tự hỏng đầu tiên của mỗi từ.

### Kiến thức cần có trước

- Tách chuỗi theo dấu cách (`split`).
- Tập hợp (`set`) hoặc mảng đánh dấu 26 chữ cái.

### Ý tưởng và sơ đồ

Với câu `"hello world"`, phím hỏng `"ad"`:

```mermaid
flowchart TD
    S["Tập hỏng = {a, d}"] --> W1["'hello': không có a, d"]
    S --> W2["'world': có d"]
    W1 --> R1(["gõ được: +1"])
    W2 --> R2(["không gõ được"])
    R1 --> T(["Kết quả 1"])
    R2 --> T
```

### Các bước giải

1. Đưa các chữ cái hỏng vào một tập (hoặc mảng đánh dấu).
2. Tách câu thành các từ.
3. Với mỗi từ, kiểm tra từng ký tự; gặp ký tự hỏng thì bỏ qua từ đó.
4. Đếm số từ không bị bỏ qua.

### Độ phức tạp

- **Thời gian:** O(độ dài câu + số phím hỏng).
- **Bộ nhớ:** O(1) cho tập tối đa 26 chữ cái (không tính các từ sau khi tách).

### Sau bài này bạn nên biết

- Câu hỏi "có thuộc tập không?" → bảng băm hoặc mảng đánh dấu theo bảng chữ cái.
- Với bảng chữ cái nhỏ cố định, mảng 26 phần tử (hoặc một số nguyên 26 bit) thường nhanh và gọn hơn `set`.
- Trường hợp biên: tập phím hỏng rỗng (mọi từ đều gõ được), hoặc mọi chữ đều hỏng.

### Bài nâng cao gợi ý

- [771. Jewels and Stones](#p0771): cùng mẫu đếm phần tử thuộc một tập cho trước.
- [1684. Count the Number of Consistent Strings](#p1684): ngược lại, chỉ cho phép các chữ trong tập; luyện thêm mặt nạ bit.
- [1832. Check if the Sentence Is Pangram](#p1832): đánh dấu 26 chữ cái để kiểm tra đủ bảng chữ cái.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

---

## <a id="p1941"></a>1941. Check if All Characters Have Equal Number of Occurrences

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-all-characters-have-equal-number-of-occurrences/) · [Lời giải 4 ngôn ngữ](../../easy/1941-check-if-all-characters-have-equal-number-of-occurrences/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường, kiểm tra xem mọi chữ cái **có xuất hiện** trong chuỗi có cùng số lần xuất hiện hay không.

### Cách nghĩ

- **Ngây thơ:** với mỗi ký tự, đếm lại số lần nó xuất hiện bằng cách quét cả chuỗi rồi so với ký tự đầu tiên: O(n²).
- **Câu hỏi đúng:** ta không cần biết vị trí, chỉ cần **tần suất**. Đếm một lượt vào mảng 26 ô là đủ.
- **Cái bẫy nhỏ:** các chữ cái không xuất hiện có tần suất 0 và **không được** tính vào phép so sánh. Nếu so mọi ô với nhau, chuỗi `"abab"` sẽ bị kết luận sai vì 24 ô bằng 0.
- Sau khi bỏ các số 0, điều kiện trở thành: tập các tần suất khác 0 chỉ có **một giá trị duy nhất**.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng cố định 26 phần tử (chỉ số `ch - 'a'`).
- Tập hợp (`set`) để đếm số giá trị phân biệt.
- Mẫu đếm tương tự trong [1207. Unique Number of Occurrences](#p1207).

### Ý tưởng và sơ đồ

Với `s = "abacbc"`: tần suất `a = 2, b = 2, c = 2`, các chữ khác bằng 0.

```mermaid
flowchart LR
    S["s = 'abacbc'"] --> C["Đếm: a=2, b=2, c=2<br/>23 chữ còn lại = 0"]
    C --> F["Bỏ số 0: {2}"]
    F --> Q{"Chỉ một giá trị?"}
    Q -- "Có" --> T(["true"])
    Q -- "Không" --> N(["false"])
```

Với `s = "aaabb"`: tập tần suất khác 0 là `{3, 2}`, có hai giá trị nên trả về `false`.

### Các bước giải

1. Tạo mảng `counts` gồm 26 số 0.
2. Duyệt chuỗi, tăng `counts[ch - 'a']`.
3. Lấy các phần tử khác 0, đưa vào một tập (hoặc so từng phần tử với phần tử khác 0 đầu tiên).
4. Trả về `true` khi tập chỉ có một phần tử.

### Độ phức tạp

- **Thời gian:** O(n + 26), một lượt đếm và một lượt quét mảng đếm.
- **Bộ nhớ:** O(26), hằng số.

### Sau bài này bạn nên biết

- Bảng chữ cái cố định thì mảng 26 ô nhanh và gọn hơn bảng băm.
- Luôn tự hỏi "giá trị mặc định (0) có làm sai điều kiện không?" khi dùng mảng đếm.
- Câu hỏi "mọi thứ có bằng nhau không" tương đương "số giá trị phân biệt bằng 1".

### Bài nâng cao gợi ý

- [1207. Unique Number of Occurrences](#p1207): ngược lại, đòi hỏi các tần suất phải **khác nhau** từng đôi.
- [1224. Maximum Equal Frequency](#p1224): hỏi tiền tố dài nhất mà xóa một phần tử thì mọi tần suất bằng nhau; cần đếm "tần suất của tần suất".
- [387. First Unique Character in a String](#p0387): cùng kỹ thuật đếm 26 ô, sau đó quét lại theo thứ tự.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p1967"></a>1967. Number of Strings That Appear as Substrings in Word

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/) · [Lời giải 4 ngôn ngữ](../../easy/1967-number-of-strings-that-appear-as-substrings-in-word/)

### Bài toán hỏi gì

Cho một danh sách các chuỗi mẫu và một từ. Đếm xem có bao nhiêu chuỗi mẫu xuất hiện **liền mạch** ở đâu đó bên trong từ. Mẫu trùng nhau trong danh sách thì mỗi lần đều được tính.

### Cách nghĩ

- Câu hỏi cho từng mẫu là độc lập: "mẫu này có phải chuỗi con của từ không?". Đáp án chỉ là đếm số câu trả lời "có".
- **Nhìn giới hạn trước khi tối ưu:** tối đa 100 mẫu, mỗi chuỗi dài tối đa 100 ký tự. Kể cả tìm kiếm ngây thơ O(|word| · |p|) cho mỗi mẫu cũng chỉ cỡ 10^6 phép so sánh. Hàm tìm chuỗi con có sẵn của ngôn ngữ (`in`, `includes`, `Contains`) là đủ.
- Đừng nhầm "chuỗi con" (substring, liền mạch) với "dãy con" (subsequence, có thể nhảy cóc). Bài này là chuỗi con.
- **Nếu giới hạn lớn hơn nhiều** thì sao? Khi đó quét lại từ cho từng mẫu là lãng phí. Có hai hướng: KMP / Z-function cho từng mẫu với chi phí tuyến tính, hoặc **Aho-Corasick** để tìm mọi mẫu trong một lượt quét duy nhất. Biết bài toán "phình to" sẽ cần gì là một phần của tư duy, dù bài này không cần.

### Kiến thức cần có trước

- Khái niệm chuỗi con và hàm tìm chuỗi con có sẵn.
- (Tùy chọn) Tìm chuỗi con bằng KMP: [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028).

### Ý tưởng và sơ đồ

Với các mẫu `["a", "abc", "bc", "d"]` và từ `"abc"`:

```mermaid
flowchart LR
    W["word = abc"] --> P1["'a': có"]
    W --> P2["'abc': có"]
    W --> P3["'bc': có"]
    W --> P4["'d': không"]
    P1 --> C(["Đếm = 3"])
    P2 --> C
    P3 --> C
    P4 -.-> C
```

Vòng lặp cho mỗi mẫu:

```mermaid
flowchart TD
    S["count = 0"] --> N["Lấy mẫu p kế tiếp"]
    N --> Q{"word chứa p?"}
    Q -- "Có" --> INC["count += 1"] --> M{"Còn mẫu?"}
    Q -- "Không" --> M
    M -- "Còn" --> N
    M -- "Hết" --> R(["Trả về count"])
```

### Các bước giải

1. Đặt `count = 0`.
2. Với mỗi mẫu, nếu từ chứa mẫu thì tăng `count`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(P · |word| · |p|) trong trường hợp xấu nhất với tìm kiếm ngây thơ, rất nhỏ với giới hạn của bài.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đọc giới hạn trước khi chọn thuật toán:** đôi khi lời giải đơn giản nhất đã là lời giải tốt nhất.
- Phân biệt **chuỗi con** (liền mạch) và **dãy con** (giữ thứ tự, có thể bỏ ký tự).
- Bản đồ công cụ tìm chuỗi: tìm ngây thơ → KMP / Z / băm lăn cho một mẫu → Aho-Corasick cho nhiều mẫu.
- Mẫu trùng lặp vẫn được đếm riêng: đừng đưa danh sách vào tập hợp.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028): tìm vị trí xuất hiện đầu tiên, nơi để luyện KMP.
- [1408. String Matching in an Array](04-xu-ly-chuoi.md#p1408): kiểm tra chuỗi nào là chuỗi con của chuỗi khác trong cùng danh sách.
- [459. Repeated Substring Pattern](04-xu-ly-chuoi.md#p0459): một mẹo đẹp dùng chính phép tìm chuỗi con.
- [1032. Stream of Characters](16-cay-tien-to-trie.md#p1032): nhiều mẫu trên một dòng ký tự, nơi trie và tư duy Aho-Corasick phát huy.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](#p0014) (Array, String)
- [49. Group Anagrams](#p0049) (Array, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p1995"></a>1995. Count Special Quadruplets

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/count-special-quadruplets/) · [Lời giải 4 ngôn ngữ](../../easy/1995-count-special-quadruplets/)

### Bài toán hỏi gì

Đếm số bộ chỉ số `a < b < c < d` sao cho tổng ba giá trị ở ba vị trí đầu bằng giá trị ở vị trí cuối.

### Cách nghĩ

- **Ngây thơ:** bốn vòng lặp lồng nhau, O(n^4). Với n ≤ 50 thì vẫn qua được (khoảng 230 nghìn bộ), đây là lý do bài được xếp Dễ. Nhưng cách nghĩ hay hơn đáng để học.
- **Chuyển vế:** `nums[a] + nums[b] + nums[c] = nums[d]` tương đương `nums[a] + nums[b] = nums[d] - nums[c]`. Vế trái chỉ dính tới các chỉ số **≤ b**, vế phải chỉ dính tới các chỉ số **> b**. Đây là ý tưởng **gặp nhau ở giữa** (meet in the middle): tách bài toán bốn phần tử thành hai bài toán hai phần tử, rồi khớp bằng bảng băm.
- **Giữ đúng thứ tự chỉ số:** cố định điểm cắt `b`. Ta cần bảng đếm các hiệu `nums[d] - nums[c]` với `b < c < d`. Nếu duyệt `b` từ **phải sang trái**, mỗi lần lùi `b` thì chỉ có thêm đúng một giá trị `c = b + 1` mới hợp lệ; ta thêm mọi hiệu của `c` đó với các `d > c` vào bảng. Bảng tăng dần, không cần xây lại.
- Sau đó với mỗi `a < b`, số cặp `(c, d)` khớp chính là `bảng[nums[a] + nums[b]]`. Tổng thời gian O(n^2).

### Kiến thức cần có trước

- Bảng băm đếm tần suất, mẫu "phần bù" của [1. Two Sum](#p0001).
- Ý tưởng tách tổng nhiều số thành hai nửa, như [18. 4Sum](02-hai-con-tro.md#p0018) (4Sum).

### Ý tưởng và sơ đồ

Phân chia các chỉ số quanh điểm cắt `b`:

```mermaid
flowchart LR
    L["Bên trái điểm cắt<br/>a nhỏ hơn b<br/>tính nums[a] + nums[b]"] -- "tra bảng" --> H["Bảng băm<br/>hiệu nums[d] - nums[c]<br/>với b nhỏ hơn c nhỏ hơn d"]
    R["Bên phải điểm cắt<br/>c = b + 1 mới được mở<br/>thêm mọi hiệu với d lớn hơn c"] -- "cập nhật" --> H
```

Vết chạy với `nums = [1, 1, 1, 3, 5]` (n = 5):

```mermaid
flowchart TD
    B2["b = 2: c = 3, thêm 5 - 3 = 2<br/>bảng {2: 1}<br/>a = 0, 1: tra 1 + 1 = 2, cộng 1 + 1"] --> B1["b = 1: c = 2, thêm 3 - 1 = 2, 5 - 1 = 4<br/>bảng {2: 2, 4: 1}<br/>a = 0: tra 1 + 1 = 2, cộng 2"]
    B1 --> R(["Tổng = 4"])
```

### Các bước giải

1. Tạo bảng băm rỗng `diff` (hiệu → số lần).
2. Với `b` từ `n - 3` lùi về 1: đặt `c = b + 1`, với mọi `d > c` tăng `diff[nums[d] - nums[c]]`.
3. Với mọi `a < b`, cộng `diff[nums[a] + nums[b]]` vào đáp án.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n^2): mỗi cặp `(c, d)` được thêm một lần, mỗi cặp `(a, b)` được tra một lần.
- **Bộ nhớ:** O(n^2) cho bảng băm trong trường hợp xấu nhất (thực tế số hiệu khác nhau bị chặn bởi miền giá trị).

### Sau bài này bạn nên biết

- **Chuyển vế để tách biến:** biến phương trình bốn ẩn thành "hai ẩn = hai ẩn" rồi dùng bảng băm khớp hai nửa.
- **Duyệt điểm cắt theo hướng giúp bảng chỉ tăng:** ở đây đi từ phải sang trái để mỗi bước chỉ thêm một `c` mới, giữ đúng ràng buộc thứ tự chỉ số.
- Khi n nhỏ, lời giải vét cạn vẫn hợp lệ; nhưng hãy luôn hỏi "có thể tách thành hai nửa không?".

### Bài nâng cao gợi ý

- [18. 4Sum](02-hai-con-tro.md#p0018): tìm các bộ bốn khác nhau có tổng bằng đích, dùng sắp xếp và hai con trỏ.
- [454. 4Sum II](#p0454): bốn mảng riêng biệt, gặp nhau ở giữa bằng bảng băm thuần túy.
- [15. 3Sum](02-hai-con-tro.md#p0015): cố định một phần tử, đưa về hai số.

### Bài liên quan (cùng tag)

- [2025. Maximum Number of Ways to Partition an Array](18-mang-cong-don-va-cay-fenwick.md#p2025) (Array, Enumeration, Hash Table)
- [2094. Finding 3-Digit Even Numbers](#p2094) (Array, Enumeration, Hash Table)
- [2122. Recover the Original Array](#p2122) (Array, Enumeration, Hash Table)
- [2249. Count Lattice Points Inside a Circle](05-toan-va-bit.md#p2249) (Array, Enumeration, Hash Table)
- [2261. K Divisible Elements Subarrays](16-cay-tien-to-trie.md#p2261) (Array, Enumeration, Hash Table)
- [2306. Naming a Company](#p2306) (Array, Enumeration, Hash Table)

---

## <a id="p1996"></a>1996. The Number of Weak Characters in the Game

**Độ khó:** Trung bình · **Tag:** Array, Stack, Greedy, Sorting, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/) · [Lời giải 4 ngôn ngữ](../../medium/1996-the-number-of-weak-characters-in-the-game/)

### Bài toán hỏi gì

Mỗi nhân vật có hai chỉ số: tấn công và phòng thủ. Một nhân vật là "yếu" nếu tồn tại nhân vật khác lớn hơn nó **nghiêm ngặt** ở cả hai chỉ số. Đếm số nhân vật yếu.

### Cách nghĩ

- **Ngây thơ:** với mỗi nhân vật, so với tất cả nhân vật khác: O(n^2), quá chậm với n tới 10^5.
- **Giảm một chiều bằng sắp xếp:** nếu xếp theo tấn công giảm dần, thì khi đứng ở một nhân vật, mọi người đứng trước đều có tấn công **lớn hơn hoặc bằng**. Câu hỏi "có ai mạnh hơn ở cả hai chiều" thu gọn thành "phòng thủ lớn nhất của những người đứng trước có lớn hơn phòng thủ của mình không?". Chỉ cần một biến `best`.
- **Cái bẫy: tấn công bằng nhau.** Hai nhân vật cùng tấn công không thể "thắng" nhau. Nếu `best` được tạo ra bởi người có cùng tấn công, ta sẽ đếm sai.
- **Mẹo sắp xếp phụ:** trong cùng mức tấn công, xếp phòng thủ **tăng dần**. Khi đó, người cùng tấn công đứng trước luôn có phòng thủ ≤ mình, nên họ không bao giờ khiến `best` vượt phòng thủ của mình. Mọi lần `best` lớn hơn phòng thủ hiện tại đều đến từ một người có tấn công lớn hơn hẳn.
- Đây là kỹ thuật kinh điển "sắp xếp một chiều, chiều còn lại xử lý tham lam, và chọn thứ tự phụ để vô hiệu hóa các cặp bằng nhau".

### Kiến thức cần có trước

- Sắp xếp với khóa so sánh tùy chỉnh (nhiều tiêu chí).
- Mẫu "giữ giá trị lớn nhất đã gặp" khi duyệt một lượt.

### Ý tưởng và sơ đồ

Ví dụ `[[1,5],[10,4],[4,3]]`, sau khi sắp xếp thành `[[10,4],[4,3],[1,5]]`:

```mermaid
flowchart LR
    S["best = 0"] --> A["(10, 4)<br/>4 không nhỏ hơn 0<br/>best = 4"]
    A --> B["(4, 3)<br/>3 nhỏ hơn 4: YẾU"]
    B --> C["(1, 5)<br/>5 không nhỏ hơn 4<br/>best = 5"]
    C --> R(["Đáp án 1"])
```

Vì sao phòng thủ phải xếp tăng trong cùng mức tấn công:

```mermaid
flowchart TD
    T["Hai nhân vật cùng tấn công 5:<br/>(5, 2) và (5, 8)"] --> Q{"Thứ tự trong nhóm?"}
    Q -- "Phòng thủ giảm: (5,8) trước" --> W["best = 8, rồi (5,2) bị đếm là yếu<br/>SAI: cùng tấn công"]
    Q -- "Phòng thủ tăng: (5,2) trước" --> OK["best = 2, rồi (5,8) cập nhật best = 8<br/>không đếm sai"]
```

### Các bước giải

1. Sắp xếp theo tấn công giảm dần; nếu bằng nhau thì phòng thủ tăng dần.
2. Đặt `best = 0`, `weak = 0`.
3. Duyệt từng nhân vật: nếu phòng thủ nhỏ hơn `best` thì `weak += 1`; ngược lại cập nhật `best` bằng phòng thủ đó.
4. Trả về `weak`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần duyệt O(n).
- **Bộ nhớ:** O(1) ngoài chi phí sắp xếp.

### Sau bài này bạn nên biết

- **Bài hai chiều "trội nghiêm ngặt":** sắp xếp theo một chiều để biến bài toán thành truy vấn trên chiều còn lại.
- **Thứ tự phụ quyết định tính đúng:** khi so sánh nghiêm ngặt, hãy sắp xếp chiều phụ theo hướng ngược lại để các phần tử bằng nhau ở chiều chính không ảnh hưởng nhau. Đây cũng là mẹo cốt lõi của Russian Doll Envelopes.
- Có cách khác: đếm theo "phòng thủ lớn nhất của các mức tấn công lớn hơn" bằng mảng hậu tố, hoặc dùng ngăn xếp đơn điệu; cả hai cùng ý tưởng.

### Bài nâng cao gợi ý

- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354): cùng mẹo sắp xếp ngược chiều phụ, kết hợp dãy con tăng dài nhất.
- [406. Queue Reconstruction by Height](11-tham-lam.md#p0406): sắp xếp hai tiêu chí rồi chèn tham lam.
- [1029. Two City Scheduling](11-tham-lam.md#p1029): sắp xếp theo một đại lượng khéo chọn để tham lam đúng.

### Bài liên quan (cùng tag)

- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [768. Max Chunks To Make Sorted II](07-ngan-xep.md#p0768) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Monotonic Stack, Stack)
- [853. Car Fleet](07-ngan-xep.md#p0853) (Array, Monotonic Stack, Sorting, Stack)
- [975. Odd Even Jump](10-quy-hoach-dong.md#p0975) (Array, Monotonic Stack, Sorting, Stack)

---

## <a id="p2000"></a>2000. Reverse Prefix of Word

**Độ khó:** Dễ · **Tag:** Two Pointers, String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-prefix-of-word/) · [Lời giải 4 ngôn ngữ](../../easy/2000-reverse-prefix-of-word/)

### Bài toán hỏi gì

Cho một từ và một ký tự. Đảo ngược đoạn đầu của từ, tính từ đầu tới **lần xuất hiện đầu tiên** của ký tự đó (bao gồm cả nó). Nếu ký tự không có trong từ, giữ nguyên từ.

### Cách nghĩ

- Chỉ lần xuất hiện **đầu tiên** quan trọng, nên một lần tìm kiếm (`find`/`indexOf`) cho ngay điểm cắt `k`.
- Phần còn lại là thao tác đảo một đoạn: dùng hai con trỏ từ hai đầu tiến vào giữa và hoán đổi, hoặc dùng hàm đảo có sẵn của ngôn ngữ. Phần sau `k` giữ nguyên.
- Có thể nghĩ theo ngăn xếp (đẩy các ký tự tới `k` rồi lấy ra), nhưng hai con trỏ đơn giản và không tốn thêm cấu trúc.
- Trường hợp biên: không tìm thấy (trả nguyên từ), ký tự ở vị trí 0 (đảo một ký tự, không đổi gì), ký tự ở cuối (đảo cả từ).

### Kiến thức cần có trước

- Tìm kiếm ký tự trong chuỗi.
- Đảo mảng bằng hai con trỏ, như [344. Reverse String](02-hai-con-tro.md#p0344).
- Chuỗi là bất biến trong Python, JavaScript, TypeScript và C#: phải tạo chuỗi mới (hoặc chuyển sang mảng ký tự).

### Ý tưởng và sơ đồ

Ví dụ `word = "abcdefd"`, `ch = 'd'`: lần đầu `d` ở vị trí 3.

```mermaid
flowchart LR
    W["a b c d | e f d"] --> K["k = 3<br/>tiền tố 'abcd'"]
    K --> R["đảo tiền tố: 'dcba'"]
    R --> A(["'dcba' + 'efd' = 'dcbaefd'"])
```

Hai con trỏ trên tiền tố:

```mermaid
flowchart TD
    S["i = 0, j = k"] --> Q{"i nhỏ hơn j?"}
    Q -- "Có" --> W["đổi chỗ s[i], s[j]<br/>i tăng, j giảm"] --> Q
    Q -- "Không" --> D(["Xong, ghép phần sau k"])
```

### Các bước giải

1. Tìm `k`, vị trí đầu tiên của `ch` trong `word`.
2. Nếu không có, trả về `word`.
3. Ngược lại, đảo đoạn `word[0..k]` và nối với `word[k+1..]`.

### Độ phức tạp

- **Thời gian:** O(n): một lần tìm và một lần đảo.
- **Bộ nhớ:** O(n) cho chuỗi kết quả (chuỗi bất biến).

### Sau bài này bạn nên biết

- **Đảo một đoạn bằng hai con trỏ** là viên gạch cơ bản cho nhiều bài khó hơn (đảo từ, xoay mảng bằng ba lần đảo).
- Chú ý "lần xuất hiện đầu tiên" so với "lần cuối": đọc kỹ đề để chọn `indexOf` hay `lastIndexOf`.
- Trong C#, `Array.Reverse(arr, start, length)` đảo một đoạn tại chỗ; đừng dùng `arr.Reverse()` như một giá trị.

### Bài nâng cao gợi ý

- [344. Reverse String](02-hai-con-tro.md#p0344): đảo toàn bộ mảng ký tự tại chỗ.
- [541. Reverse String II](02-hai-con-tro.md#p0541): đảo nhiều đoạn có quy luật.
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): đảo thứ tự các từ, dùng kỹ thuật đảo đoạn hai lần.
- [189. Rotate Array](02-hai-con-tro.md#p0189): xoay mảng bằng ba lần đảo đoạn.

### Bài liên quan (cùng tag)

- [844. Backspace String Compare](02-hai-con-tro.md#p0844) (Stack, String, Two Pointers)
- [1963. Minimum Number of Swaps to Make the String Balanced](07-ngan-xep.md#p1963) (Stack, String, Two Pointers)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Stack, String)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Stack, String)

---

## <a id="p2001"></a>2001. Number of Pairs of Interchangeable Rectangles

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Counting, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-pairs-of-interchangeable-rectangles/) · [Lời giải 4 ngôn ngữ](../../medium/2001-number-of-pairs-of-interchangeable-rectangles/)

### Bài toán hỏi gì

Mỗi hình chữ nhật cho bằng chiều rộng và chiều cao. Hai hình được coi là "hoán đổi được" khi tỉ lệ rộng/cao của chúng bằng nhau. Đếm số cặp chỉ số `i < j` hoán đổi được.

### Cách nghĩ

- **Ngây thơ:** so mọi cặp, O(n²). Với n cỡ 10^5 là khoảng 5·10^9 phép so sánh, quá chậm.
- **Đổi góc nhìn:** "đếm cặp bằng nhau" luôn quy về **gom nhóm**: nếu một nhóm có `c` phần tử giống nhau thì nó góp `c·(c-1)/2` cặp. Vậy câu hỏi thật sự là: *làm sao gán cho mỗi hình một "khóa" sao cho hai hình cùng tỉ lệ thì cùng khóa?*
- **Khóa tự nhiên là `w / h`**, nhưng số thực có sai số làm tròn: hai phân số bằng nhau về toán học vẫn có thể cho hai giá trị `double` lệch nhau ở chữ số cuối. Đây là cái bẫy kinh điển.
- **Khóa chính xác:** mỗi phân số có đúng một dạng tối giản. Chia cả `w` và `h` cho `gcd(w, h)` ta được cặp số nguyên `(w', h')`, và hai tỉ lệ bằng nhau khi và chỉ khi hai cặp tối giản trùng nhau.
- Thay vì đếm nhóm xong mới cộng `c·(c-1)/2`, ta có thể cộng dồn khi đi: hình mới ghép được với **mọi** hình cùng khóa đã gặp trước đó. Đây chính là mẫu đếm cặp của [1512. Number of Good Pairs](#p1512).

### Kiến thức cần có trước

- Bảng băm đếm tần suất, như [1. Two Sum](#p0001) và [1512. Number of Good Pairs](#p1512).
- Thuật toán Euclid tìm ước chung lớn nhất (gcd).
- Ý thức về tràn số: số cặp có thể vượt 2^31.

### Ý tưởng và sơ đồ

Với bốn hình `[4,8], [3,6], [10,20], [15,30]`, mọi hình đều tối giản về `(1, 2)`:

```mermaid
flowchart LR
    A["[4,8]<br/>gcd 4 → (1,2)<br/>đã có 0 → +0"] --> B["[3,6]<br/>gcd 3 → (1,2)<br/>đã có 1 → +1"]
    B --> C["[10,20]<br/>gcd 10 → (1,2)<br/>đã có 2 → +2"]
    C --> D["[15,30]<br/>gcd 15 → (1,2)<br/>đã có 3 → +3"]
    D --> R(["Tổng 6 cặp"])
```

Vì sao không dùng số thực làm khóa:

```mermaid
flowchart TD
    Q{"Khóa cho tỉ lệ w/h?"} -- "w / h kiểu double" --> X["Có thể lệch ở chữ số cuối<br/>khi số lớn → đếm sai"]
    Q -- "(w/g, h/g) với g = gcd" --> Y["Cặp số nguyên duy nhất<br/>cho mỗi tỉ lệ → chính xác"]
```

### Các bước giải

1. Tạo bảng băm `seen` từ khóa tối giản đến số hình đã gặp.
2. Với mỗi hình `(w, h)`: tính `g = gcd(w, h)`, khóa `(w/g, h/g)`.
3. Cộng `seen[khóa]` vào đáp án, rồi tăng `seen[khóa]` thêm 1.
4. Trả về tổng (dùng số nguyên 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log M), mỗi hình tốn một lần gcd với M là cạnh lớn nhất.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- **Chuẩn hóa về dạng chính tắc** trước khi băm: phân số tối giản, chuỗi đã sắp xếp (nhóm anagram), vector hướng chia gcd... là cùng một ý tưởng.
- Tránh so sánh số thực khi có thể biểu diễn chính xác bằng số nguyên.
- Đếm cặp "trực tuyến": cộng số phần tử cùng nhóm đã gặp, khỏi cần công thức tổ hợp.
- Số cặp tới cỡ 5·10^9: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [149. Max Points on a Line](05-toan-va-bit.md#p0149): cũng chuẩn hóa độ dốc bằng gcd để gom các điểm thẳng hàng, khó hơn vì phải xử lý dấu và đường thẳng đứng.
- [1010. Pairs of Songs With Total Durations Divisible by 60](#p1010): đếm cặp theo phần dư, mẫu "phần bù" thay vì "bằng nhau".
- [2006. Count Number of Pairs With Absolute Difference K](#p2006): đếm cặp bằng bảng băm với điều kiện hiệu bằng k.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](#p0914) (Array, Counting, Hash Table, Math, Number Theory)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Counting, Hash Table, Math, Number Theory)
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183) (Array, Counting, Hash Table, Math, Number Theory)
- [2748. Number of Beautiful Pairs](#p2748) (Array, Counting, Hash Table, Math, Number Theory)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Array, Hash Table, Math, Number Theory)
- [1512. Number of Good Pairs](#p1512) (Array, Counting, Hash Table, Math)

---

## <a id="p2006"></a>2006. Count Number of Pairs With Absolute Difference K

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/) · [Lời giải 4 ngôn ngữ](../../easy/2006-count-number-of-pairs-with-absolute-difference-k/)

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k ≥ 1`, đếm số cặp chỉ số `i < j` mà hai giá trị chênh nhau đúng `k` (theo trị tuyệt đối).

### Cách nghĩ

- **Ngây thơ:** hai vòng lặp thử mọi cặp, O(n²). Với giới hạn nhỏ của đề vẫn qua, nhưng đây là dịp tốt để luyện mẫu tổng quát hơn.
- **Đặt câu hỏi kiểu "phần bù":** đứng ở phần tử `x`, đối tác đứng **trước** nó phải là `x - k` hoặc `x + k`. Câu hỏi "giá trị này đã xuất hiện bao nhiêu lần?" là việc của **bảng đếm**.
- Mỗi cặp được đếm đúng một lần: tại phần tử đứng sau. Vì `k ≥ 1` nên `x - k` và `x + k` khác nhau, không lo đếm trùng.
- Khác với [1. Two Sum](#p0001) (chỉ cần biết "có hay không"), ở đây cần **số lần**, nên bảng băm lưu tần suất thay vì chỉ số.

### Kiến thức cần có trước

- Bảng băm và mẫu "phần bù" của [1. Two Sum](#p0001).
- Đếm cặp bằng tần suất, như [1512. Number of Good Pairs](#p1512).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 2, 1]`, `k = 1`:

```mermaid
flowchart LR
    A["x = 1<br/>tra 0, 2: 0 + 0<br/>cnt = {1:1}"] --> B["x = 2<br/>tra 1, 3: 1 + 0<br/>cnt = {1:1, 2:1}"]
    B --> C["x = 2<br/>tra 1, 3: 1 + 0<br/>cnt = {1:1, 2:2}"]
    C --> D["x = 1<br/>tra 0, 2: 0 + 2"]
    D --> R(["Tổng 0+1+1+2 = 4"])
```

```mermaid
flowchart TD
    X["Lấy x"] --> Q["cộng cnt[x - k] + cnt[x + k]"]
    Q --> U["cnt[x] += 1"]
    U --> N{"Còn phần tử?"}
    N -- "Có" --> X
    N -- "Không" --> E(["Trả về tổng"])
```

### Các bước giải

1. Tạo bảng `cnt` rỗng.
2. Duyệt từng `x`: cộng `cnt[x - k] + cnt[x + k]` vào đáp án.
3. Tăng `cnt[x]`.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho bảng đếm (hoặc mảng cố định nếu miền giá trị nhỏ).

### Sau bài này bạn nên biết

- Mẫu **"tra trước, ghi sau"** đảm bảo mỗi cặp `i < j` được đếm đúng một lần và không tự ghép với chính nó.
- Điều kiện trị tuyệt đối tách thành hai lần tra: `x - k` và `x + k`.
- Nếu `k` có thể bằng 0 thì hai lần tra trùng nhau, phải xử lý riêng.

### Bài nâng cao gợi ý

- [532. K-diff Pairs in an Array](#p0532): đếm cặp **giá trị khác nhau** có hiệu k, phải cẩn thận với trùng lặp và k = 0.
- [2001. Number of Pairs of Interchangeable Rectangles](#p2001): đếm cặp cùng khóa sau khi chuẩn hóa bằng gcd.
- [1010. Pairs of Songs With Total Durations Divisible by 60](#p1010): cùng mẫu đếm phần bù nhưng theo phần dư.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p2007"></a>2007. Find Original Array From Doubled Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-original-array-from-doubled-array/) · [Lời giải 4 ngôn ngữ](../../medium/2007-find-original-array-from-doubled-array/)

### Bài toán hỏi gì

Có một mảng gốc; người ta thêm vào đó bản nhân đôi của từng phần tử rồi xáo trộn tất cả. Cho mảng đã xáo trộn, hãy khôi phục các giá trị của mảng gốc (thứ tự tuỳ ý), hoặc trả về mảng rỗng nếu mảng này không thể được tạo ra theo cách đó.

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử, thử ghép nó với một phần tử khác bằng đúng gấp đôi, nếu bế tắc thì quay lui. Số cách ghép bùng nổ, và khó biết nên ghép `4` với `2` (4 là bản đôi) hay với `8` (4 là bản gốc).
- **Câu hỏi mở khoá:** có phần tử nào mà vai trò của nó **chắc chắn**, không cần đoán không? Có: phần tử **nhỏ nhất** còn lại. Không còn số nào nhỏ hơn để nó làm bản đôi của, nên nó bắt buộc là phần tử gốc, và bạn của nó bắt buộc là đúng `2x`.
- Gỡ phần tử nhỏ nhất cùng bạn của nó ra, phần tử nhỏ nhất mới lại có vai trò chắc chắn. Mọi lựa chọn đều bị ép, nên tham lam là đúng, không cần quay lui.
- Để làm nhanh, không gỡ từng phần tử mà gom theo **giá trị**: dùng bộ đếm, duyệt các giá trị khác nhau theo thứ tự tăng dần; `c` bản của `x` cần `c` bản của `2x`.
- **Trường hợp đặc biệt:** `0` là bản đôi của chính nó, nên các số 0 ghép với nhau: số lượng phải chẵn, một nửa là gốc. Độ dài lẻ thì chắc chắn không hợp lệ.

### Kiến thức cần có trước

- Bảng băm dùng làm bộ đếm (đếm tần suất), như ở [1. Two Sum](#p0001).
- Sắp xếp và tư duy tham lam: chứng minh một lựa chọn là bắt buộc.
- Kỹ thuật ghép cặp theo thứ tự, giống [954. Array of Doubled Pairs](#p0954).

### Ý tưởng và sơ đồ

Ví dụ `changed = [1, 3, 4, 2, 6, 8]`, bộ đếm `{1:1, 2:1, 3:1, 4:1, 6:1, 8:1}`, duyệt giá trị tăng dần:

```mermaid
flowchart LR
    A["x = 1<br/>lấy 1 bản của 2<br/>gốc: [1]"] --> B["x = 2<br/>đếm còn 0: bỏ qua"]
    B --> C["x = 3<br/>lấy 1 bản của 6<br/>gốc: [1, 3]"]
    C --> D["x = 4<br/>lấy 1 bản của 8<br/>gốc: [1, 3, 4]"]
    D --> E["x = 6, x = 8<br/>đếm còn 0: bỏ qua"]
    E --> R(["Trả về [1, 3, 4]"])
```

Quyết định cho mỗi giá trị `x` có đếm `c`:

```mermaid
flowchart TD
    S["Giá trị x, đếm c"] --> Z{"c = 0?"}
    Z -- "có" --> K["Bỏ qua"]
    Z -- "không" --> O{"x = 0?"}
    O -- "có" --> E{"c chẵn?"}
    E -- "có" --> H["Thêm c/2 số 0 vào đáp án"]
    E -- "không" --> F(["Trả về []"])
    O -- "không" --> D{"đếm của 2x >= c?"}
    D -- "có" --> T["Trừ c khỏi đếm của 2x<br/>thêm c bản x vào đáp án"]
    D -- "không" --> F
```

### Các bước giải

1. Nếu độ dài lẻ, trả về `[]`.
2. Đếm tần suất từng giá trị.
3. Duyệt các giá trị khác nhau theo thứ tự tăng dần, bỏ qua giá trị có đếm bằng 0.
4. Với `0`: đếm lẻ thì trả về `[]`, chẵn thì thêm một nửa số đó vào đáp án.
5. Với `x > 0` có đếm `c`: nếu `2x` có ít hơn `c` bản thì trả về `[]`; ngược lại trừ `c` khỏi đếm của `2x` và thêm `c` bản `x` vào đáp án.
6. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n log n), do sắp xếp các giá trị khác nhau; phần còn lại tuyến tính.
- **Bộ nhớ:** O(n) cho bộ đếm và đáp án.

### Sau bài này bạn nên biết

- **Tìm phần tử có vai trò bị ép:** khi ghép cặp mà không biết ai là "gốc", ai là "bản sao", hãy bắt đầu từ cực trị (nhỏ nhất hoặc lớn nhất), nơi không còn sự mơ hồ.
- **Gom theo giá trị:** xử lý cả `c` bản cùng lúc bằng bộ đếm thay vì từng phần tử một; tránh xoá khỏi danh sách tốn O(n).
- **Số 0 là bẫy:** `2 * 0 = 0`, nên nếu không xử lý riêng, một số 0 sẽ "tự ghép với chính nó".
- Nếu có số âm (như ở bài 954), thứ tự an toàn là theo **giá trị tuyệt đối**, vì với số âm, bản đôi lại nhỏ hơn.
- Đáp án có thể theo thứ tự bất kỳ, nên kiểm thử so sánh không theo thứ tự.

### Bài nâng cao gợi ý

- [954. Array of Doubled Pairs](#p0954): cùng ý tưởng nhưng có số âm, phải duyệt theo giá trị tuyệt đối.
- [846. Hand of Straights](11-tham-lam.md#p0846): ghép thành các nhóm liên tiếp, cũng bắt đầu tham lam từ giá trị nhỏ nhất.
- [2122. Recover the Original Array](#p2122): khôi phục mảng gốc khi độ lệch `k` chưa biết, phải thử nhiều ứng viên rồi ghép tham lam.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Hash Table, Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Sorting)
- [846. Hand of Straights](11-tham-lam.md#p0846) (Array, Greedy, Hash Table, Sorting)
- [954. Array of Doubled Pairs](#p0954) (Array, Greedy, Hash Table, Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Greedy, Hash Table, Sorting)
- [1090. Largest Values From Labels](#p1090) (Array, Greedy, Hash Table, Sorting)

---

## <a id="p2011"></a>2011. Final Value of Variable After Performing Operations

**Độ khó:** Dễ · **Tag:** Array, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/final-value-of-variable-after-performing-operations/) · [Lời giải 4 ngôn ngữ](../../easy/2011-final-value-of-variable-after-performing-operations/)

### Bài toán hỏi gì

Một biến bắt đầu bằng 0. Cho một danh sách thao tác, mỗi thao tác là một trong bốn chuỗi tăng/giảm trước hoặc sau (`++X`, `X++`, `--X`, `X--`). Tính giá trị cuối cùng của biến.

### Cách nghĩ

- **Mô phỏng thẳng** là đủ: mỗi thao tác cộng hoặc trừ 1.
- **Tăng trước hay tăng sau có khác gì không?** Trong ngôn ngữ lập trình, `++X` và `X++` khác nhau ở giá trị **trả về** của biểu thức. Nhưng ở đây không ai đọc giá trị giữa chừng, chỉ quan tâm trạng thái cuối, nên hai dạng là như nhau.
- **Quan sát gọn:** cả bốn chuỗi dài 3 ký tự và ký tự **ở giữa** luôn là dấu. Chỉ cần nhìn `op[1]` là biết cộng hay trừ, khỏi so sánh với bốn chuỗi.

### Kiến thức cần có trước

- Duyệt mảng chuỗi và truy cập ký tự theo chỉ số.
- Phân biệt giá trị trả về và hiệu ứng phụ của `++`/`--`.

### Ý tưởng và sơ đồ

Với `["--X", "X++", "X++"]`:

```mermaid
flowchart LR
    S["x = 0"] --> A["'--X'<br/>giữa là '-'<br/>x = -1"]
    A --> B["'X++'<br/>giữa là '+'<br/>x = 0"]
    B --> C["'X++'<br/>giữa là '+'<br/>x = 1"]
    C --> R(["Kết quả 1"])
```

```mermaid
flowchart TD
    O["Thao tác op"] --> Q{"op[1] == '+'?"}
    Q -- "Có" --> P["x += 1"]
    Q -- "Không" --> M["x -= 1"]
```

### Các bước giải

1. Đặt `x = 0`.
2. Với mỗi thao tác, nếu ký tự giữa là `+` thì cộng 1, ngược lại trừ 1.
3. Trả về `x`.

### Độ phức tạp

- **Thời gian:** O(n) với n là số thao tác.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tìm **đặc điểm chung tối thiểu** của dữ liệu (ở đây là ký tự giữa) để rút gọn điều kiện.
- Chỉ quan tâm trạng thái cuối thì thứ tự "trước/sau" của từng phép không quan trọng; các phép cộng trừ có tính giao hoán.

### Bài nâng cao gợi ý

- [682. Baseball Game](07-ngan-xep.md#p0682): mô phỏng danh sách thao tác nhưng cần ngăn xếp để nhớ các giá trị trước.
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150): đánh giá biểu thức hậu tố, bước tiếp theo của việc "chạy" một dãy lệnh.
- [1480. Running Sum of 1d Array](#p1480): tích lũy giá trị theo thời gian, nền tảng của tổng tiền tố.

### Bài liên quan (cùng tag)

- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation, String)
- [1324. Print Words Vertically](04-xu-ly-chuoi.md#p1324) (Array, Simulation, String)
- [2056. Number of Valid Move Combinations On Chessboard](09-quay-lui.md#p2056) (Array, Simulation, String)
- [2109. Adding Spaces to a String](04-xu-ly-chuoi.md#p2109) (Array, Simulation, String)
- [2744. Find Maximum Number of String Pairs](#p2744) (Array, Simulation, String)
- [14. Longest Common Prefix](#p0014) (Array, String)

---

## <a id="p2023"></a>2023. Number of Pairs of Strings With Concatenation Equal to Target

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/) · [Lời giải 4 ngôn ngữ](../../medium/2023-number-of-pairs-of-strings-with-concatenation-equal-to-target/)

### Bài toán hỏi gì

Cho một danh sách chuỗi chữ số và một chuỗi đích. Đếm số cặp **có thứ tự** `(i, j)` với `i ≠ j` sao cho nối `nums[i]` rồi `nums[j]` được đúng chuỗi đích.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp và nối chuỗi, O(n²) phép nối. Với danh sách vừa phải thì chạy được, nhưng có cách gọn hơn.
- **Cố định chuỗi đứng trước:** nếu `nums[i]` là **tiền tố** của đích thì chuỗi đứng sau đã bị xác định hoàn toàn: nó phải bằng phần còn lại `target[len(nums[i]):]`. Câu hỏi "ghép với ai?" trở thành "có bao nhiêu chuỗi bằng phần còn lại?".
- Đây chính là mẫu **"phần bù"** của [1. Two Sum](#p0001), chỉ khác là phép cộng được thay bằng phép nối chuỗi. Một bảng đếm tần suất trả lời câu hỏi trong O(1).
- **Cái bẫy:** không được ghép một vị trí với chính nó. Nếu phần còn lại bằng đúng `nums[i]` (đích là một chuỗi viết hai lần, như `"11"` = `"1"` + `"1"`), bảng đếm đã tính cả `nums[i]`, nên phải trừ đi 1. Các chuỗi **giống nhau ở vị trí khác nhau** vẫn được tính là các cặp khác nhau.

### Kiến thức cần có trước

- Bảng băm đếm tần suất (`Counter`, `Map`, `Dictionary`).
- Kiểm tra tiền tố và cắt hậu tố của chuỗi.
- Mẫu phần bù của [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Với `nums = ["777", "7", "77", "77"]`, đích `"7777"`, bảng đếm là `{777: 1, 7: 1, 77: 2}`:

```mermaid
flowchart LR
    A["'777' là tiền tố<br/>cần '7': có 1"] --> S["Tổng = 1 + 1 + 1 + 1 = 4"]
    B["'7' là tiền tố<br/>cần '777': có 1"] --> S
    C["'77' (vị trí 2)<br/>cần '77': có 2, trừ chính nó còn 1"] --> S
    D["'77' (vị trí 3)<br/>cần '77': có 2, trừ chính nó còn 1"] --> S
```

Quyết định cho từng chuỗi:

```mermaid
flowchart TD
    X["Chuỗi s trong nums"] --> P{"target bắt đầu bằng s?"}
    P -- "Không" --> SKIP["Bỏ qua"]
    P -- "Có" --> REST["rest = phần còn lại của target"]
    REST --> SAME{"rest == s?"}
    SAME -- "Có" --> ADD1["cộng count[rest] - 1"]
    SAME -- "Không" --> ADD2["cộng count[rest]"]
```

### Các bước giải

1. Đếm tần suất mọi chuỗi trong `nums`.
2. Với mỗi `s` trong `nums` là tiền tố của `target`, lấy `rest = target[len(s):]`.
3. Cộng `count[rest]`, trừ 1 nếu `rest == s`.
4. Trả về tổng.

### Độ phức tạp

Với `n` chuỗi và đích dài `L`:

- **Thời gian:** O(n · L) cho kiểm tra tiền tố, cắt chuỗi và băm.
- **Bộ nhớ:** O(n · L) cho bảng đếm.

### Sau bài này bạn nên biết

- Mẫu **phần bù** không chỉ dành cho phép cộng: bất kỳ phép kết hợp nào mà "biết một nửa thì suy ra nửa kia" đều dùng được bảng băm.
- Khi đếm cặp có thứ tự với `i ≠ j`, hãy nghĩ ngay tới trường hợp phần tử tự ghép với chính nó và trừ ra.
- Chuỗi rỗng không bao giờ là một phần tử hợp lệ ở đây, nên khi `s` bằng cả đích thì phần còn lại rỗng và đóng góp 0.

### Bài nâng cao gợi ý

- [1. Two Sum](#p0001): mẫu phần bù gốc với phép cộng.
- [1010. Pairs of Songs With Total Durations Divisible by 60](#p1010): đếm cặp bằng bảng tần suất của phần bù theo modulo.
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336): cũng ghép hai chuỗi, nhưng điều kiện là kết quả đối xứng, cần tách mỗi chuỗi thành tiền tố / hậu tố.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Array, Counting, Hash Table, String)
- [819. Most Common Word](#p0819) (Array, Counting, Hash Table, String)
- [1160. Find Words That Can Be Formed by Characters](#p1160) (Array, Counting, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Counting, Hash Table, String)
- [1366. Rank Teams by Votes](#p1366) (Array, Counting, Hash Table, String)

---

## <a id="p2032"></a>2032. Two Out of Three

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/two-out-of-three/) · [Lời giải 4 ngôn ngữ](../../easy/2032-two-out-of-three/)

### Bài toán hỏi gì

Cho ba mảng số nguyên, liệt kê (không lặp, thứ tự tùy ý) mọi giá trị xuất hiện trong ít nhất hai trong ba mảng.

### Cách nghĩ

- **Ngây thơ:** với mỗi giá trị của mảng này, quét hai mảng kia để kiểm tra: O(n²) và còn phải lo khử trùng lặp.
- **Đặt câu hỏi đúng:** với một giá trị, điều ta cần biết không phải "nó xuất hiện bao nhiêu lần" mà là "nó xuất hiện **trong những mảng nào**". Đếm số lần sẽ sai: `[1, 1]` trong cùng một mảng không được tính là hai mảng.
- Tập "những mảng nào" chỉ có 3 phần tử, nên biểu diễn bằng **bitmask 3 bit**: mảng thứ `b` ứng với bit `1 << b`. Phép OR tự động khử trùng lặp trong cùng mảng (OR cùng một bit nhiều lần không đổi gì).
- Một giá trị hợp lệ khi mask có từ hai bit trở lên. Mẹo: `m & (m - 1)` xóa bit thấp nhất; kết quả khác 0 nghĩa là còn ít nhất một bit nữa.
- Cách khác tương đương: chuyển mỗi mảng thành tập hợp rồi đếm mỗi giá trị nằm trong bao nhiêu tập.

### Kiến thức cần có trước

- Bảng băm và tập hợp.
- Phép toán bit cơ bản: OR, dịch bit, mẹo `m & (m - 1)`.

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [1, 1, 3, 2]`, `nums2 = [2, 3]`, `nums3 = [3]`:

```mermaid
flowchart LR
    A["nums1 (bit 001)<br/>1 → 001, 3 → 001, 2 → 001"] --> B["nums2 (bit 010)<br/>2 → 011, 3 → 011"]
    B --> C["nums3 (bit 100)<br/>3 → 111"]
    C --> D["1: 001 → loại<br/>2: 011 → giữ<br/>3: 111 → giữ"]
    D --> R(["Kết quả [3, 2]"])
```

Kiểm tra "ít nhất hai bit":

```mermaid
flowchart TD
    M["mask m"] --> Q{"m & (m - 1) khác 0?"}
    Q -- "Có: còn bit sau khi xóa bit thấp nhất" --> K(["Thuộc ≥ 2 mảng"])
    Q -- "Không: m là lũy thừa của 2" --> X(["Chỉ thuộc 1 mảng"])
```

### Các bước giải

1. Tạo bảng băm `mask` từ giá trị sang bitmask.
2. Với mảng thứ `b` (0, 1, 2), với mỗi giá trị `v`: `mask[v] |= 1 << b`.
3. Trả về các `v` có `mask[v] & (mask[v] - 1) != 0`.

### Độ phức tạp

- **Thời gian:** O(n1 + n2 + n3).
- **Bộ nhớ:** O(số giá trị phân biệt).

### Sau bài này bạn nên biết

- Khi cần biết phần tử thuộc **những nhóm nào** (với số nhóm nhỏ), bitmask gọn hơn nhiều so với đếm.
- OR là phép toán lũy đẳng: lặp lại không làm sai, nên tự xử lý trùng lặp.
- Mẹo `m & (m - 1)`: kiểm tra lũy thừa của 2, đếm số bit (Brian Kernighan).
- Vì giá trị nhỏ (tới 100), có thể thay bảng băm bằng mảng cố định 101 phần tử.

### Bài nâng cao gợi ý

- [349. Intersection of Two Arrays](#p0349): phiên bản hai mảng, dùng tập hợp.
- [350. Intersection of Two Arrays II](#p0350): giao có tính bội số, lúc này phải đếm số lần chứ không chỉ "có hay không".
- [1002. Find Common Characters](#p1002): giao của nhiều chuỗi, giữ số lần nhỏ nhất của mỗi ký tự.
- [191. Number of 1 Bits](05-toan-va-bit.md#p0191): luyện mẹo `n & (n - 1)` để đếm bit.

### Bài liên quan (cùng tag)

- [268. Missing Number](#p0268) (Array, Bit Manipulation, Hash Table)
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421) (Array, Bit Manipulation, Hash Table)
- [491. Non-decreasing Subsequences](09-quay-lui.md#p0491) (Array, Bit Manipulation, Hash Table)
- [645. Set Mismatch](#p0645) (Array, Bit Manipulation, Hash Table)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Hash Table)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Bit Manipulation, Hash Table)

---

## <a id="p2037"></a>2037. Minimum Number of Moves to Seat Everyone

**Độ khó:** Dễ · **Tag:** Array, Greedy, Sorting, Counting Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/) · [Lời giải 4 ngôn ngữ](../../easy/2037-minimum-number-of-moves-to-seat-everyone/)

### Bài toán hỏi gì

Có số ghế bằng số học sinh, tất cả nằm trên một trục số. Mỗi lần dịch một học sinh đi một đơn vị tốn một bước. Tìm tổng số bước ít nhất để mỗi học sinh ngồi một ghế riêng.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách ghép học sinh với ghế: n! cách, hoặc dùng thuật toán ghép cặp tổng quát (Hungarian) O(n³). Quá nặng cho một bài trên trục số.
- **Câu hỏi mở khóa:** trên một đường thẳng, hai cặp ghép có nên **bắt chéo** nhau không? Giả sử học sinh `a < b` lần lượt đi tới ghế `s > t` (bắt chéo). Đổi lại cho `a` tới `t`, `b` tới `s`: tổng quãng đường không bao giờ tăng (có thể kiểm tra qua vài trường hợp vị trí tương đối, hoặc vẽ ra là thấy).
- Vậy luôn tồn tại một cách ghép tối ưu **không bắt chéo**, tức là: học sinh nhỏ thứ `i` ghép với ghế nhỏ thứ `i`. Chỉ cần **sắp xếp cả hai mảng** rồi ghép theo thứ tự.
- Đây là lập luận **trao đổi (exchange argument)**, công cụ chứng minh quen thuộc nhất cho thuật toán tham lam.

### Kiến thức cần có trước

- Sắp xếp.
- Giá trị tuyệt đối như khoảng cách trên trục số.
- Ý tưởng chứng minh tham lam bằng hoán đổi.

### Ý tưởng và sơ đồ

Ví dụ `seats = [3, 1, 5]`, `students = [2, 7, 4]`. Sau khi sắp xếp: ghế `[1, 3, 5]`, học sinh `[2, 4, 7]`:

```mermaid
flowchart LR
    A["Học sinh 2 → ghế 1<br/>1 bước"] --> B["Học sinh 4 → ghế 3<br/>1 bước"]
    B --> C["Học sinh 7 → ghế 5<br/>2 bước"]
    C --> R(["Tổng 4 bước"])
```

Lập luận hoán đổi cho hai cặp bắt chéo:

```mermaid
flowchart TD
    X["Học sinh a < b<br/>ghép bắt chéo: a → s, b → t với t < s"] --> S["Đổi thành a → t, b → s"]
    S --> Q{"Tổng |a - t| + |b - s|<br/>so với |a - s| + |b - t|"}
    Q -- "luôn nhỏ hơn hoặc bằng" --> OK(["Ghép theo thứ tự đã sắp xếp là tối ưu"])
```

### Các bước giải

1. Sắp xếp `seats` và `students`.
2. Cộng dồn `|seats[i] - students[i]|` với mọi `i`.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp. Vì vị trí nhỏ (≤ 100), sắp xếp đếm cho O(n + 100).
- **Bộ nhớ:** O(1) ngoài chi phí sắp xếp (hoặc O(n) nếu sao chép mảng).

### Sau bài này bạn nên biết

- **Ghép cặp trên một đường thẳng** để tối thiểu tổng khoảng cách: sắp xếp hai phía và ghép theo thứ tự.
- **Lập luận trao đổi**: chứng minh rằng mọi lời giải "sai thứ tự" có thể sửa thành "đúng thứ tự" mà không tệ hơn.
- Khi giá trị nằm trong phạm vi nhỏ, sắp xếp đếm thay được sắp xếp so sánh.
- Bài sửa đổi đầu vào (sắp xếp tại chỗ) có thể ảnh hưởng người gọi; sao chép nếu cần giữ nguyên.

### Bài nâng cao gợi ý

- [455. Assign Cookies](02-hai-con-tro.md#p0455): ghép tham lam sau khi sắp xếp hai mảng.
- [870. Advantage Shuffle](11-tham-lam.md#p0870): ghép để thắng nhiều nhất, cũng dựa trên sắp xếp và tham lam.
- [462. Minimum Moves to Equal Array Elements II](05-toan-va-bit.md#p0462): tổng khoảng cách tuyệt đối trên trục số, đáp án ở trung vị.
- [1029. Two City Scheduling](11-tham-lam.md#p1029): tham lam sau khi sắp xếp theo một khóa khéo chọn.

### Bài liên quan (cùng tag)

- [561. Array Partition](05-toan-va-bit.md#p0561) (Array, Counting Sort, Greedy, Sorting)
- [1833. Maximum Ice Cream Bars](11-tham-lam.md#p1833) (Array, Counting Sort, Greedy, Sorting)
- [179. Largest Number](11-tham-lam.md#p0179) (Array, Greedy, Sorting)
- [274. H-Index](#p0274) (Array, Counting Sort, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Greedy, Sorting)

---

## <a id="p2053"></a>2053. Kth Distinct String in an Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-distinct-string-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/2053-kth-distinct-string-in-an-array/)

### Bài toán hỏi gì

Cho một mảng chuỗi và số `k`. Trong các chuỗi chỉ xuất hiện **đúng một lần**, lấy chuỗi thứ `k` theo thứ tự xuất hiện trong mảng; nếu không đủ `k` chuỗi như vậy thì trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** với mỗi chuỗi, đếm lại số lần nó xuất hiện bằng cách quét cả mảng: O(n²) phép so sánh chuỗi. Với mảng nhỏ vẫn chạy, nhưng đây là thói quen xấu.
- **Câu hỏi then chốt:** "chuỗi này có duy nhất không?" phụ thuộc vào **toàn bộ** mảng, kể cả phần chưa đọc tới. Vì vậy không thể quyết định ngay trong một lượt quét từ trái sang phải: một chuỗi trông như duy nhất ở chỉ số 2 có thể lặp lại ở chỉ số 9.
- **Tách làm hai pha:** pha 1 thu thập thông tin toàn cục (đếm bằng bảng băm), pha 2 trả lời câu hỏi theo thứ tự gốc. Mẫu "đếm trước, duyệt sau" này xuất hiện ở rất nhiều bài về phần tử duy nhất.
- Pha 2 phải duyệt **mảng gốc**, không duyệt bảng băm, vì đề yêu cầu thứ tự xuất hiện.

### Kiến thức cần có trước

- Bảng băm đếm tần suất (`Counter` trong Python, `Map` trong JS/TS, `Dictionary` trong C#).
- Mẫu tra cứu bằng bảng băm như ở [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Với `arr = ["d","b","c","b","c","a"]`, `k = 2`: bảng đếm là `d:1, b:2, c:2, a:1`. Pha 2 duyệt lại mảng gốc và đếm lùi `k`:

```mermaid
flowchart LR
    S["k = 2"] --> D["'d': đếm 1<br/>k = 1"]
    D --> B["'b': đếm 2<br/>bỏ qua"]
    B --> C["'c': đếm 2<br/>bỏ qua"]
    C --> B2["'b', 'c': bỏ qua"]
    B2 --> A["'a': đếm 1<br/>k = 0"]
    A --> R(["Trả về 'a'"])
```

Toàn bộ thuật toán là hai lượt quét nối tiếp nhau:

```mermaid
flowchart TD
    P1["Pha 1: duyệt mảng<br/>count[s] += 1"] --> P2["Pha 2: duyệt lại mảng gốc"]
    P2 --> Q{"count[s] == 1?"}
    Q -- "Không" --> P2
    Q -- "Có" --> K["k -= 1"]
    K --> Z{"k == 0?"}
    Z -- "Có" --> OK(["Trả về s"])
    Z -- "Không" --> P2
    P2 -- "Hết mảng" --> E(["Trả về chuỗi rỗng"])
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi chuỗi vào bảng băm `count`.
2. Duyệt mảng gốc theo thứ tự; gặp chuỗi có `count == 1` thì giảm `k`.
3. Khi `k` về 0, trả về chuỗi đang xét.
4. Nếu duyệt hết mà `k` chưa về 0, trả về `""`.

### Độ phức tạp

- **Thời gian:** O(n · L) với L là độ dài chuỗi, vì mỗi chuỗi được băm hai lần.
- **Bộ nhớ:** O(n) cho bảng đếm.

### Sau bài này bạn nên biết

- **Đếm trước, duyệt sau:** khi tính chất của một phần tử phụ thuộc vào cả mảng, hãy thu thập thông tin toàn cục ở lượt đầu, rồi trả lời ở lượt hai.
- Muốn giữ **thứ tự xuất hiện** thì duyệt lại mảng gốc, đừng dựa vào thứ tự của bảng băm (trong C# và Java, thứ tự duyệt `Dictionary`/`HashMap` không được đảm bảo).
- Đếm lùi `k` gọn hơn việc gom các chuỗi duy nhất vào một danh sách rồi lấy phần tử `k - 1`, và dừng sớm được.

### Bài nâng cao gợi ý

- [387. First Unique Character in a String](#p0387): cùng mẫu đếm trước rồi tìm phần tử duy nhất đầu tiên, trên ký tự.
- [1748. Sum of Unique Elements](#p1748): đếm tần suất rồi chỉ cộng các phần tử xuất hiện một lần.
- [2085. Count Common Words With One Occurrence](#p2085): hai bảng đếm cho hai mảng, giữ từ duy nhất ở cả hai.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Array, Counting, Hash Table, String)
- [819. Most Common Word](#p0819) (Array, Counting, Hash Table, String)
- [1160. Find Words That Can Be Formed by Characters](#p1160) (Array, Counting, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Counting, Hash Table, String)
- [1366. Rank Teams by Votes](#p1366) (Array, Counting, Hash Table, String)

---

## <a id="p2057"></a>2057. Smallest Index With Equal Value

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-index-with-equal-value/) · [Lời giải 4 ngôn ngữ](../../easy/2057-smallest-index-with-equal-value/)

### Bài toán hỏi gì

Tìm chỉ số `i` nhỏ nhất sao cho chữ số hàng đơn vị của `i` (tức `i mod 10`) bằng giá trị tại vị trí đó. Nếu không có chỉ số nào như vậy, trả về -1.

### Cách nghĩ

- Điều kiện chỉ liên quan đến **một chỉ số và giá trị của chính nó**, không phụ thuộc phần tử nào khác. Vậy không cần cấu trúc phụ nào cả.
- Đề hỏi chỉ số **nhỏ nhất**, nên quét từ trái sang phải và dừng ở kết quả đầu tiên là đủ: không có gì để tối ưu hơn O(n) vì trong trường hợp xấu nhất phải nhìn mọi phần tử.
- Bài học thật sự ở đây là thói quen: đọc kỹ điều kiện để nhận ra khi nào bài toán **không** cần kỹ thuật gì phức tạp, và viết vòng lặp có điểm dừng sớm.

### Kiến thức cần có trước

- Duyệt mảng có chỉ số.
- Phép chia lấy dư `%`.

### Ý tưởng và sơ đồ

Với `nums = [4, 3, 2, 1]`:

```mermaid
flowchart LR
    A["i = 0: 0 mod 10 = 0<br/>nums[0] = 4, khác"] --> B["i = 1: 1 mod 10 = 1<br/>nums[1] = 3, khác"]
    B --> C["i = 2: 2 mod 10 = 2<br/>nums[2] = 2, bằng"]
    C --> R(["Trả về 2"])
```

Vòng lặp tổng quát với điểm dừng sớm:

```mermaid
flowchart TD
    S["i = 0"] --> Q{"i nhỏ hơn n?"}
    Q -- "Không" --> NO(["Trả về -1"])
    Q -- "Có" --> C{"i mod 10 == nums[i]?"}
    C -- "Có" --> YES(["Trả về i"])
    C -- "Không" --> INC["i = i + 1"] --> Q
```

Vì giá trị trong mảng chỉ từ 0 đến 9, phép `mod 10` đưa chỉ số về cùng miền giá trị; chỉ số 10, 11, ... lại có thể khớp với 0, 1, ...

### Các bước giải

1. Duyệt `i` từ 0 đến `n - 1`.
2. Nếu `i % 10 == nums[i]`, trả về `i` ngay.
3. Kết thúc vòng lặp mà không thấy, trả về -1.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử xét tối đa một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Dừng sớm** khi đề hỏi "phần tử đầu tiên/nhỏ nhất thỏa điều kiện".
- Mối quan hệ giữa **chỉ số và giá trị** là một manh mối hay gặp; ở các bài khó hơn, người ta dùng chính chỉ số làm "khóa" để đánh dấu giá trị (xem các bài gợi ý).
- Đừng nhầm `i % 10` với chữ số đầu tiên của `i`.

### Bài nâng cao gợi ý

- [268. Missing Number](#p0268): tận dụng quan hệ giữa chỉ số và giá trị để tìm số bị thiếu.
- [442. Find All Duplicates in an Array](#p0442): dùng chỉ số làm bảng đánh dấu ngay trong mảng.
- [41. First Missing Positive](#p0041): First Missing Positive, đặt mỗi giá trị về đúng chỉ số của nó trong O(1) bộ nhớ.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p2068"></a>2068. Check Whether Two Strings are Almost Equivalent

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/check-whether-two-strings-are-almost-equivalent/) · [Lời giải 4 ngôn ngữ](../../easy/2068-check-whether-two-strings-are-almost-equivalent/)

### Bài toán hỏi gì

Cho hai từ cùng độ dài gồm chữ thường. Hai từ được coi là "gần tương đương" nếu với mọi chữ cái, số lần xuất hiện của nó trong hai từ chênh nhau không quá 3. Hãy kiểm tra điều đó.

### Cách nghĩ

- Thứ tự chữ cái trong từ hoàn toàn không quan trọng; chỉ **số lần xuất hiện** của từng chữ là có ý nghĩa. Đó là dấu hiệu của bài **đếm tần suất**.
- Cách thẳng: đếm hai bảng tần suất rồi so từng chữ. Gọn hơn: chỉ dùng **một** mảng chênh lệch 26 ô, cộng 1 cho mỗi chữ của từ thứ nhất và trừ 1 cho mỗi chữ của từ thứ hai. Cuối cùng mỗi ô chính là hiệu số lần xuất hiện.
- Bảng chữ cái cố định 26 ký tự nên mảng tĩnh vừa nhanh vừa đơn giản hơn bảng băm.

### Kiến thức cần có trước

- Đếm tần suất ký tự bằng mảng 26 phần tử (chỉ số `c - 'a'`).
- Bài cùng mẫu: [242. Valid Anagram](#p0242).

### Ý tưởng và sơ đồ

Ví dụ `word1 = "aaaa"`, `word2 = "bccb"`:

```mermaid
flowchart LR
    S["diff = 0 cho mọi chữ"] --> A["Duyệt 'aaaa': diff[a] = 4"]
    A --> B["Duyệt 'bccb': diff[b] = -2, diff[c] = -2"]
    B --> C{"Có ô nào có trị tuyệt đối lớn hơn 3?"}
    C -- "diff[a] = 4" --> F(["false"])
```

### Các bước giải

1. Tạo mảng `diff` 26 số 0.
2. Với mỗi chữ trong `word1`, tăng ô tương ứng; với mỗi chữ trong `word2`, giảm ô tương ứng.
3. Nếu có ô nào có `|diff| > 3` thì trả về false, ngược lại true.

### Độ phức tạp

- **Thời gian:** O(n + 26), một lượt qua mỗi từ và một lượt qua bảng chữ cái.
- **Bộ nhớ:** O(1), mảng 26 phần tử cố định.

### Sau bài này bạn nên biết

- **Mảng chênh lệch tần suất:** một mảng, cộng bên này trừ bên kia, là mẹo chung cho mọi bài so sánh hai đa tập ký tự.
- Nhớ dùng **giá trị tuyệt đối**: chữ xuất hiện nhiều hơn ở từ thứ hai cho hiệu âm, cũng phải bị kiểm tra.
- Chữ không có mặt trong cả hai từ có hiệu 0, nên duyệt cả 26 ô không gây sai.

### Bài nâng cao gợi ý

- [383. Ransom Note](#p0383): cũng là trừ tần suất, nhưng chỉ kiểm tra một chiều.
- [1657. Determine if Two Strings Are Close](#p1657): so sánh tập chữ cái và đa tập các tần suất, cần suy nghĩ thêm một tầng.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p2085"></a>2085. Count Common Words With One Occurrence

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-common-words-with-one-occurrence/) · [Lời giải 4 ngôn ngữ](../../easy/2085-count-common-words-with-one-occurrence/)

### Bài toán hỏi gì

Cho hai danh sách từ. Đếm số từ xuất hiện **đúng một lần** trong danh sách thứ nhất và cũng **đúng một lần** trong danh sách thứ hai.

### Cách nghĩ

- **Ngây thơ:** với mỗi từ của danh sách 1, đếm số lần nó xuất hiện trong cả hai danh sách bằng cách duyệt lại: O(n · m) phép so sánh chuỗi.
- **Câu hỏi đúng:** điều kiện chỉ nói về **số lần xuất hiện** trong từng danh sách. Mà "đếm số lần xuất hiện" là việc của **bảng đếm** (bảng băm từ → số lần).
- Đếm riêng từng danh sách, sau đó một từ thỏa mãn khi cả hai số đếm đều bằng `1`. Chỉ cần duyệt bảng thứ nhất và tra bảng thứ hai, mỗi từ ứng viên được xét đúng một lần.
- **Bẫy:** không được dùng phép giao tập hợp đơn thuần, vì tập hợp làm mất thông tin "xuất hiện mấy lần". Từ xuất hiện hai lần ở một bên phải bị loại.

### Kiến thức cần có trước

- Bảng băm và bảng đếm tần suất (`Counter` trong Python, `Map` trong JS/TS, `Dictionary` trong C#).
- Giao hai tập hợp (xem [349. Intersection of Two Arrays](#p0349)).

### Ý tưởng và sơ đồ

Với `words1 = ["leetcode", "is", "amazing", "as", "is"]` và `words2 = ["amazing", "leetcode", "is"]`:

```mermaid
flowchart LR
    W1["words1"] --> C1["c1: leetcode 1, is 2,<br/>amazing 1, as 1"]
    W2["words2"] --> C2["c2: amazing 1,<br/>leetcode 1, is 1"]
    C1 --> J{"c1[w] = 1 và c2[w] = 1?"}
    C2 --> J
    J --> A["leetcode ✓, amazing ✓<br/>is ✗ (2 lần ở words1)<br/>as ✗ (không có ở words2)"]
    A --> R(["2"])
```

### Các bước giải

1. Đếm tần suất từng từ của `words1` vào `c1`, của `words2` vào `c2`.
2. Duyệt các cặp `(w, cnt)` trong `c1`: nếu `cnt == 1` và `c2[w] == 1` (từ vắng mặt xem như 0), tăng kết quả.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(L), với `L` là tổng độ dài các từ (băm phải đọc từng ký tự).
- **Bộ nhớ:** O(L) cho hai bảng đếm.

### Sau bài này bạn nên biết

- Khi điều kiện nói về **số lần xuất hiện**, hãy nghĩ ngay đến bảng đếm thay vì tập hợp.
- Tra giá trị vắng mặt an toàn: `get(w, 0)`, `GetValueOrDefault`, hoặc so sánh `=== 1` (với `undefined` sẽ ra `false`).
- So sánh chuỗi phân biệt hoa thường: `"Ab"` và `"ab"` là hai từ khác nhau.

### Bài nâng cao gợi ý

- [350. Intersection of Two Arrays II](#p0350): giao hai mảng có tính số lần xuất hiện, dùng bảng đếm.
- [2215. Find the Difference of Two Arrays](#p2215): phần tử có ở bên này mà không có ở bên kia.
- [2001. Number of Pairs of Interchangeable Rectangles](#p2001): đếm tần suất theo khóa rồi tổ hợp.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Array, Counting, Hash Table, String)
- [819. Most Common Word](#p0819) (Array, Counting, Hash Table, String)
- [1160. Find Words That Can Be Formed by Characters](#p1160) (Array, Counting, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Counting, Hash Table, String)
- [1366. Rank Teams by Votes](#p1366) (Array, Counting, Hash Table, String)

---

## <a id="p2089"></a>2089. Find Target Indices After Sorting Array

**Độ khó:** Dễ · **Tag:** Array, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-target-indices-after-sorting-array/) · [Lời giải 4 ngôn ngữ](../../easy/2089-find-target-indices-after-sorting-array/)

### Bài toán hỏi gì

Cho một mảng số nguyên và giá trị đích. Nếu sắp xếp mảng tăng dần, giá trị đích sẽ nằm ở những vị trí nào? Trả về danh sách các vị trí đó theo thứ tự tăng.

### Cách nghĩ

- **Ngây thơ:** sắp xếp mảng rồi duyệt tìm các vị trí bằng đích, mất O(n log n). Hoặc sắp xếp rồi tìm kiếm nhị phân hai biên (như [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034)), vẫn O(n log n) vì bước sắp xếp.
- **Câu hỏi đúng:** ta có thật sự cần mảng đã sắp xếp không? Trong mảng sắp xếp, mọi phần tử **nhỏ hơn** đích đứng trước, sau đó là tất cả các bản sao của đích. Vị trí đầu tiên của đích chính bằng **số phần tử nhỏ hơn nó**.
- Vậy chỉ cần đếm `less` (số phần tử nhỏ hơn) và `equal` (số phần tử bằng đích). Đáp án là dãy liên tiếp `less, less+1, ..., less+equal-1`.
- Đây là ý tưởng của **sắp xếp đếm / thứ hạng**: vị trí của một giá trị sau khi sắp xếp được xác định bởi số giá trị nhỏ hơn nó.

### Kiến thức cần có trước

- Duyệt mảng và đếm.
- Hiểu rằng vị trí sau sắp xếp = số phần tử nhỏ hơn (thứ hạng).
- (Tuỳ chọn) Tìm kiếm nhị phân biên trái/phải như [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034) nếu mảng đã sắp xếp sẵn.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 5, 2, 3]`, đích `2`:

```mermaid
flowchart LR
    N["nums = 1 2 5 2 3"] --> C["nhỏ hơn 2: {1} → less = 1<br/>bằng 2: {2, 2} → equal = 2"]
    C --> S["Mảng sắp xếp: 1 | 2 2 | 3 5<br/>vị trí 1 và 2"]
    S --> R(["Trả về [1, 2]"])
```

Mỗi phần tử chỉ rơi vào một trong ba nhóm:

```mermaid
flowchart TD
    X["Phần tử x"] --> Q{"So x với đích"}
    Q -- "x nhỏ hơn" --> L["less += 1"]
    Q -- "x bằng" --> E["equal += 1"]
    Q -- "x lớn hơn" --> G["bỏ qua"]
```

### Các bước giải

1. Duyệt mảng một lượt, đếm `less` và `equal`.
2. Trả về các chỉ số từ `less` đến `less + equal - 1`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Khi đề nói "sau khi sắp xếp", hãy tự hỏi: có cần sắp xếp thật không, hay chỉ cần **thứ hạng**?
- Vị trí đầu tiên của `x` trong mảng sắp xếp = số phần tử nhỏ hơn `x`; vị trí sau cùng + 1 = số phần tử nhỏ hơn hoặc bằng `x`.
- Nếu đích không có trong mảng, `equal = 0` và kết quả rỗng một cách tự nhiên, không cần xử lý riêng.

### Bài nâng cao gợi ý

- [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034): tìm biên trái và phải của một giá trị trong mảng đã sắp xếp bằng tìm kiếm nhị phân.
- [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035): vị trí chèn, chính là "số phần tử nhỏ hơn đích".
- [1365. How Many Numbers Are Smaller Than the Current Number](#p1365): tính thứ hạng cho mọi phần tử bằng đếm tần suất.

### Bài liên quan (cùng tag)

- [268. Missing Number](#p0268) (Array, Binary Search, Sorting)
- [349. Intersection of Two Arrays](#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](#p0350) (Array, Binary Search, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Sorting)
- [436. Find Right Interval](08-tim-kiem-nhi-phan.md#p0436) (Array, Binary Search, Sorting)

---

## <a id="p2094"></a>2094. Finding 3-Digit Even Numbers

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Recursion, Sorting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/finding-3-digit-even-numbers/) · [Lời giải 4 ngôn ngữ](../../easy/2094-finding-3-digit-even-numbers/)

### Bài toán hỏi gì

Cho một tập (có thể lặp) các chữ số. Liệt kê theo thứ tự tăng mọi số chẵn có ba chữ số, không có số 0 đứng đầu, ghép được từ các chữ số đó (mỗi chữ số dùng tối đa bằng số lần nó xuất hiện), không trùng lặp.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba chỉ số khác nhau `(a, b, c)`: O(n³) bộ, sinh nhiều số trùng, cần thêm tập hợp để khử trùng và sắp xếp ở cuối.
- **Đảo chiều câu hỏi:** thay vì hỏi "từ các chữ số ghép được số nào?", hãy hỏi "trong các số có thể là đáp án, số nào ghép được?". Chỉ có **450 số chẵn** từ 100 đến 998.
- Với mỗi ứng viên, đếm số lần mỗi chữ số xuất hiện trong nó (`need`) và so với số lần có trong đầu vào (`have`). Đủ thì nhận.
- Lợi ích phụ: duyệt ứng viên theo thứ tự tăng nên kết quả **tự động đã sắp xếp và không trùng**.
- Bài học: khi **không gian đáp án nhỏ hơn không gian tổ hợp**, hãy liệt kê đáp án rồi kiểm tra.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 10 phần tử.
- Tách chữ số: hàng trăm `num / 100`, hàng chục `num / 10 % 10`, hàng đơn vị `num % 10`.
- So sánh hai bảng đếm (mẫu "đủ nguyên liệu" như [383. Ransom Note](#p0383)).

### Ý tưởng và sơ đồ

Kiểm tra một ứng viên với `digits = [2, 2, 8, 8, 2]` (`have`: 2 → 3, 8 → 2):

```mermaid
flowchart TD
    C["Ứng viên num (chẵn, 100..998)"] --> N["need = đếm 3 chữ số của num"]
    N --> Q{"need[d] ≤ have[d]<br/>với mọi d?"}
    Q -- "Có" --> A["thêm num vào kết quả"]
    Q -- "Không" --> S["bỏ qua"]
```

```mermaid
flowchart LR
    X["222: cần 2×3<br/>có 3 → nhận"] --> Y["228: cần 2×2, 8×1<br/>→ nhận"]
    Y --> Z["888: cần 8×3<br/>chỉ có 2 → loại"]
    Z --> R(["222, 228, 282, 288, 822, 828, 882"])
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi chữ số trong đầu vào vào `have`.
2. Với `num` = 100, 102, ..., 998: đếm các chữ số của `num` vào `need`; nếu với mọi `d`, `need[d] ≤ have[d]` thì thêm `num`.
3. Trả về danh sách đã thu.

### Độ phức tạp

- **Thời gian:** O(n + 450 · 10), tức O(n) (phần liệt kê là hằng số).
- **Bộ nhớ:** O(1) ngoài kết quả.

### Sau bài này bạn nên biết

- **Liệt kê đáp án thay vì liệt kê tổ hợp** khi tập đáp án nhỏ và dễ kiểm tra.
- Duyệt ứng viên theo thứ tự tăng cho kết quả đã sắp xếp, không trùng lặp, không cần `set` hay `sort`.
- Các điều kiện "chẵn" và "không có số 0 đứng đầu" được mã hoá luôn vào phạm vi duyệt (bước 2, bắt đầu từ 100).
- Cách sinh tổ hợp vẫn đúng nếu dùng đếm tần suất để không trùng, như kỹ thuật trong [47. Permutations II](09-quay-lui.md#p0047).

### Bài nâng cao gợi ý

- [383. Ransom Note](#p0383): kiểm tra "đủ nguyên liệu" bằng hai bảng đếm.
- [2287. Rearrange Characters to Make Target String](#p2287): hỏi ghép được bao nhiêu bản của một từ, cùng ý so bảng đếm.
- [47. Permutations II](09-quay-lui.md#p0047): sinh hoán vị không trùng khi có phần tử lặp, cách tiếp cận ngược lại.

### Bài liên quan (cùng tag)

- [2122. Recover the Original Array](#p2122) (Array, Enumeration, Hash Table, Sorting)
- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Hash Table, Sorting)

---

## <a id="p2110"></a>2110. Number of Smooth Descent Periods of a Stock

**Độ khó:** Trung bình · **Tag:** Array, Math, Two Pointers, Dynamic Programming, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-smooth-descent-periods-of-a-stock/) · [Lời giải 4 ngôn ngữ](../../medium/2110-number-of-smooth-descent-periods-of-a-stock/)

### Bài toán hỏi gì

Một chuỗi ngày liên tiếp được gọi là "giảm đều" nếu giá mỗi ngày đúng bằng giá ngày trước trừ 1 (một ngày đơn lẻ cũng tính). Đếm tổng số chuỗi ngày giảm đều trong lịch sử giá.

### Cách nghĩ

- **Ngây thơ:** với mỗi ngày bắt đầu, kéo dài sang phải chừng nào còn giảm đúng 1: O(n²) trong trường hợp cả mảng giảm đều.
- **Cách 1, đếm theo đoạn tối đại:** chia mảng thành các đoạn giảm đều dài nhất; một đoạn dài `L` chứa `L(L+1)/2` đoạn con. Cộng lại là xong.
- **Cách 2, đếm theo ngày kết thúc (gọn hơn):** gọi `run` là độ dài chuỗi giảm đều dài nhất **kết thúc tại ngày `i`**. Có đúng `run` chuỗi kết thúc tại `i` (bắt đầu ở mỗi ngày trong `run` ngày đó). Và `run` tính được từ ngày trước: nếu giá giảm đúng 1 thì `run + 1`, ngược lại về 1.
- Cách 2 chính là một **DP một chiều** chỉ cần một biến, và nó ngầm cộng đúng `1 + 2 + ... + L` cho mỗi đoạn tối đại, tức là trùng với cách 1.
- Chú ý: "giảm đều" nghĩa là **giảm đúng 1**, không phải giảm bất kỳ. Giá bằng nhau hay giảm 2 đều làm đứt chuỗi.

### Kiến thức cần có trước

- Mẫu "độ dài chuỗi liên tiếp kết thúc tại i" (DP một chiều).
- Công thức `1 + 2 + ... + L = L(L+1)/2`.
- Kết quả có thể tới khoảng n²/2 ≈ 5·10^9: C# trả về `long`.

### Ý tưởng và sơ đồ

Ví dụ `prices = [3, 2, 1, 4]`:

```mermaid
flowchart LR
    A["ngày 0: giá 3<br/>run = 1, total = 1"] --> B["ngày 1: 3 → 2 giảm 1<br/>run = 2, total = 3"]
    B --> C["ngày 2: 2 → 1 giảm 1<br/>run = 3, total = 6"]
    C --> D["ngày 3: 1 → 4 tăng<br/>run = 1, total = 7"]
    D --> R(["Đáp án 7"])
```

Vì sao cộng `run` lại đếm đủ: tại ngày 2, ba chuỗi kết thúc ở đó là `[1]`, `[2,1]`, `[3,2,1]`.

```mermaid
flowchart TD
    Q{"i > 0 và prices[i-1] − prices[i] == 1?"}
    Q -- "Có" --> I["run = run + 1"]
    Q -- "Không" --> Z["run = 1"]
    I --> T["total += run"]
    Z --> T
```

### Các bước giải

1. `run = 0`, `total = 0`.
2. Với mỗi ngày `i`: nếu `i > 0` và giá giảm đúng 1 so với hôm trước thì `run += 1`, ngược lại `run = 1`.
3. `total += run`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đếm số đoạn con thoả điều kiện "liên tiếp" thường quy về **đếm theo điểm kết thúc**: cộng độ dài chuỗi hợp lệ dài nhất kết thúc tại mỗi vị trí.
- Hai cách nhìn (đoạn tối đại với `L(L+1)/2`, hoặc cộng dồn `run`) cho cùng kết quả; cách cộng dồn ít lỗi biên hơn.
- Đọc kỹ điều kiện: "giảm đúng 1" khác với "giảm".
- Luôn ước lượng độ lớn của kết quả đếm để chọn kiểu số phù hợp.

### Bài nâng cao gợi ý

- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413): cùng kỹ thuật đếm theo điểm kết thúc, điều kiện là cấp số cộng.
- [1513. Number of Substrings With Only 1s](05-toan-va-bit.md#p1513): đếm đoạn con toàn số 1, công thức `L(L+1)/2`.
- [2348. Number of Zero-Filled Subarrays](05-toan-va-bit.md#p2348): phiên bản với số 0, kết quả cũng cần kiểu 64 bit.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Two Pointers)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math, Two Pointers)
- [313. Super Ugly Number](17-sap-xep-heap-chia-de-tri.md#p0313) (Array, Dynamic Programming, Math)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Dynamic Programming, Math)
- [396. Rotate Function](05-toan-va-bit.md#p0396) (Array, Dynamic Programming, Math)
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413) (Array, Dynamic Programming, Sliding Window)

---

## <a id="p2121"></a>2121. Intervals Between Identical Elements

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/intervals-between-identical-elements/) · [Lời giải 4 ngôn ngữ](../../medium/2121-intervals-between-identical-elements/)

### Bài toán hỏi gì

Với mỗi vị trí của mảng, tính tổng khoảng cách (hiệu chỉ số) từ vị trí đó tới tất cả các vị trí khác có **cùng giá trị**. Trả về mảng các tổng này.

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, duyệt cả mảng tìm các `j` có `arr[j] == arr[i]` rồi cộng `|i − j|`: O(n²), quá chậm với n = 10^5.
- **Bước 1, tách bài toán:** chỉ các vị trí cùng giá trị ảnh hưởng tới nhau. Gom chỉ số theo giá trị bằng bảng băm; mỗi nhóm là một danh sách chỉ số **tăng dần** (vì ta gom từ trái sang phải).
- **Bước 2, bỏ dấu trị tuyệt đối:** trong nhóm `p0 < p1 < ... < p(c−1)`, với phần tử thứ `k`:
  - các chỉ số bên trái đều nhỏ hơn: tổng là `k · pk − (p0 + ... + p(k−1))`;
  - các chỉ số bên phải đều lớn hơn: tổng là `(p(k+1) + ... + p(c−1)) − (c − k − 1) · pk`.
- Cả hai chỉ cần **tổng tiền tố** của các chỉ số trong nhóm. Thế là mỗi phần tử tính trong O(1), cả bài O(n).
- Đây là mẫu "tổng khoảng cách tới mọi điểm trên một đường thẳng" kinh điển, giống [1685. Sum of Absolute Differences in a Sorted Array](18-mang-cong-don-va-cay-fenwick.md#p1685).

### Kiến thức cần có trước

- Bảng băm gom nhóm (giá trị → danh sách chỉ số), như [1. Two Sum](#p0001).
- Tổng tiền tố.
- Phá trị tuyệt đối khi biết thứ tự hai số.

### Ý tưởng và sơ đồ

Ví dụ `arr = [2, 1, 3, 1, 2, 3, 3]`:

```mermaid
flowchart LR
    A["arr = 2 1 3 1 2 3 3"] --> G2["giá trị 2: chỉ số 0, 4"]
    A --> G1["giá trị 1: chỉ số 1, 3"]
    A --> G3["giá trị 3: chỉ số 2, 5, 6"]
    G3 --> K["xét chỉ số 5 (k = 1, c = 3)"]
    K --> L["trái: 1·5 − 2 = 3"]
    K --> R["phải: 6 − 1·5 = 1"]
    L --> S(["answer[5] = 4"])
    R --> S
```

Công thức cho một phần tử trong nhóm, nhìn trên trục số:

```mermaid
flowchart LR
    subgraph Trai["k chỉ số bên trái"]
        P0["p0"] --- P1["..."] --- PK1["p(k-1)"]
    end
    PK["pk"]
    subgraph Phai["c - k - 1 chỉ số bên phải"]
        Q1["p(k+1)"] --- Q2["..."] --- QC["p(c-1)"]
    end
    Trai -- "k·pk − tổng trái" --> PK
    PK -- "tổng phải − (c−k−1)·pk" --> Phai
```

### Các bước giải

1. Gom chỉ số theo giá trị.
2. Với mỗi nhóm: tính `total` là tổng các chỉ số; duyệt nhóm với biến `before` là tổng các chỉ số đã qua.
3. Với phần tử thứ `k` có chỉ số `pk`: `after = total − before − pk`, đặt `answer[pk] = (k·pk − before) + (after − (c−k−1)·pk)`, rồi `before += pk`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số được gom một lần và xử lý một lần.
- **Bộ nhớ:** O(n) cho các nhóm.

### Sau bài này bạn nên biết

- **Tổng khoảng cách tới mọi điểm** trên một trục đã sắp xếp = phần trái + phần phải, mỗi phần tính bằng tổng tiền tố.
- Gom nhóm trước rồi xử lý từng nhóm là cách tách bài toán lớn thành nhiều bài nhỏ độc lập.
- **Tràn số:** với 10^5 phần tử bằng nhau, tổng có thể vượt 2^31 (khoảng 5·10^9), nên C# phải dùng `long`, đúng như kiểu trả về `long[]` của đề.

### Bài nâng cao gợi ý

- [1685. Sum of Absolute Differences in a Sorted Array](18-mang-cong-don-va-cay-fenwick.md#p1685): cùng công thức trái/phải trên mảng đã sắp xếp.
- [2615. Sum of Distances](18-mang-cong-don-va-cay-fenwick.md#p2615): gần như cùng bài, luyện lại để thuộc mẫu.
- [1. Two Sum](#p0001): nền tảng về bảng băm để gom và tra cứu theo giá trị.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](18-mang-cong-don-va-cay-fenwick.md#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p2122"></a>2122. Recover the Original Array

**Độ khó:** Khó · **Tag:** Array, Hash Table, Two Pointers, Sorting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/recover-the-original-array/) · [Lời giải 4 ngôn ngữ](../../hard/2122-recover-the-original-array/)

### Bài toán hỏi gì

Có một mảng ẩn `arr` và một số nguyên dương ẩn `k`. Người ta tạo ra hai mảng: mọi phần tử trừ đi `k`, và mọi phần tử cộng thêm `k`, rồi trộn lẫn tất cả thành một mảng `nums`. Từ `nums`, hãy khôi phục một mảng `arr` bất kỳ có thể đã sinh ra nó.

### Cách nghĩ

- **Ngây thơ:** đoán `k` từ 1 tới giá trị lớn nhất. Giá trị lên tới 10^9 nên không thể thử hết.
- **Câu hỏi then chốt:** *có phần tử nào mà ta chắc chắn biết vai trò của nó không?* Có: **phần tử nhỏ nhất** của `nums` bắt buộc là một phần tử "thấp" (`arr[i] - k`), vì nếu nó là phần tử "cao" thì phần tử thấp tương ứng còn nhỏ hơn nó.
- Phần tử nhỏ nhất ghép với một phần tử lớn hơn nó đúng `2k`. Vậy `2k` phải là `nums[i] - nums[0]` với một `i` nào đó: **chỉ còn tối đa n - 1 ứng viên**. Đây là kỹ thuật **liệt kê có định hướng**: thay vì thử mọi giá trị, chỉ thử những giá trị mà một phần tử "chắc chắn" cho phép.
- Loại ngay ứng viên bằng 0 hoặc lẻ (vì `k` là số nguyên dương), và ứng viên trùng lặp.
- **Kiểm tra một ứng viên `d = 2k`:** lặp lại cùng lập luận. Trong các phần tử chưa dùng, phần tử nhỏ nhất lại phải là phần tử thấp, nên nó phải ghép với một phần tử chưa dùng bằng đúng nó cộng `d`. Ghép tham lam như vậy hoặc thành công, hoặc lộ ra mâu thuẫn ngay.
- Vì phần tử thấp được xét theo thứ tự tăng dần, phần tử cao tương ứng cũng tăng dần, nên một **con trỏ thứ hai chỉ tiến không lùi** đủ để tìm chúng: mỗi ứng viên chỉ tốn O(n).

### Kiến thức cần có trước

- Sắp xếp và kỹ thuật hai con trỏ trên mảng đã sắp xếp.
- Lập luận tham lam "phần tử nhỏ nhất bị ép vai trò".
- Bài ghép cặp tương tự [954. Array of Doubled Pairs](#p0954) và [2007. Find Original Array From Doubled Array](#p2007).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 10, 6, 4, 8, 12]`, sau khi sắp xếp: `[2, 4, 6, 8, 10, 12]`. Phần tử nhỏ nhất là 2.

```mermaid
flowchart TD
    S["Sắp xếp: 2, 4, 6, 8, 10, 12"] --> C1["d = 4 - 2 = 2 (k = 1)"]
    C1 --> T1["2 ghép 4, 6 ghép 8, 10 ghép 12"]
    T1 --> OK(["Thành công: arr = 3, 7, 11"])
    S --> C2["d = 6 - 2 = 4 (k = 2)"]
    C2 --> T2["2 ghép 6, 4 ghép 8<br/>10 cần 14: không có"]
    T2 --> FAIL["Thất bại, thử d tiếp theo"]
```

Với `d = 2`, quá trình ghép bằng hai con trỏ (`lo` chỉ phần tử thấp, `j` tìm phần tử cao):

```mermaid
flowchart LR
    A["lo = 2<br/>j tiến tới 4: khớp"] --> B["lo = 6 (4 đã dùng)<br/>j tiến tới 8: khớp"]
    B --> C["lo = 10<br/>j tiến tới 12: khớp"]
    C --> D(["Mọi phần tử thấp đều có cặp"])
```

Đề chỉ cần **một** đáp án: thử ứng viên theo thứ tự và dừng ở ứng viên đầu tiên hợp lệ.

### Các bước giải

1. Sắp xếp `nums`.
2. Với mỗi `i` từ 1 tới `n - 1`: đặt `d = nums[i] - nums[0]`; bỏ qua nếu `d` bằng 0, lẻ, hoặc đã thử.
3. Đánh dấu tất cả chưa dùng. Duyệt `lo` tăng dần, bỏ qua chỉ số đã dùng; cho `j` tiến qua các chỉ số đã dùng và các giá trị nhỏ hơn `nums[lo] + d`.
4. Nếu `nums[j]` không đúng bằng `nums[lo] + d` thì ứng viên này thất bại. Ngược lại đánh dấu `j`, ghi `nums[lo] + d/2` vào kết quả.
5. Ứng viên nào ghép trọn vẹn thì trả về kết quả của nó.

### Độ phức tạp

- **Thời gian:** O(n log n + n²): tối đa `n - 1` ứng viên, mỗi ứng viên kiểm tra trong O(n) nhờ hai con trỏ.
- **Bộ nhớ:** O(n) cho mảng đánh dấu và kết quả.

### Sau bài này bạn nên biết

- **Tìm phần tử bị ép vai trò** (nhỏ nhất, lớn nhất) để thu hẹp không gian đoán từ 10^9 xuống còn n.
- **Liệt kê ứng viên + kiểm tra tham lam** là mẫu mạnh cho bài "khôi phục dữ liệu bị trộn".
- Ghép cặp trên mảng đã sắp xếp: con trỏ tìm phần tử cao chỉ tiến, nên mỗi lần kiểm tra là tuyến tính, không cần bảng băm.
- Nhớ điều kiện `k > 0`: hiệu bằng 0 cho `k = 0`, không hợp lệ dù mọi phần tử đều ghép được.
- Hiệu lẻ cho `k` không nguyên; bỏ qua sớm tiết kiệm cả một lượt kiểm tra.
- Bỏ qua hiệu trùng lặp khi mảng có nhiều giá trị bằng nhau, nếu không độ phức tạp vẫn đúng nhưng làm thừa nhiều việc.

### Bài nâng cao gợi ý

- [954. Array of Doubled Pairs](#p0954): ghép mỗi phần tử với phần tử gấp đôi nó, cũng bắt đầu từ phần tử bị ép vai trò.
- [2007. Find Original Array From Doubled Array](#p2007): khôi phục mảng gốc từ mảng đã trộn với bản nhân đôi.
- [532. K-diff Pairs in an Array](#p0532): đếm các cặp có hiệu đúng bằng k, nền tảng của bước ghép.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](#p0349) (Array, Hash Table, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](#p0350) (Array, Hash Table, Sorting, Two Pointers)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](#p0532) (Array, Hash Table, Sorting, Two Pointers)
- [923. 3Sum With Multiplicity](02-hai-con-tro.md#p0923) (Array, Hash Table, Sorting, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, Hash Table, Sorting, Two Pointers)

---

## <a id="p2133"></a>2133. Check if Every Row and Column Contains All Numbers

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/) · [Lời giải 4 ngôn ngữ](../../easy/2133-check-if-every-row-and-column-contains-all-numbers/)

### Bài toán hỏi gì

Cho một ma trận vuông `n × n` chứa các số từ 1 đến `n`. Kiểm tra xem mỗi hàng và mỗi cột có chứa đủ tất cả các số từ 1 đến `n` hay không.

### Cách nghĩ

- **Ngây thơ:** với mỗi hàng, với mỗi số `v` từ 1 đến `n`, quét hàng tìm `v`. Mỗi hàng tốn O(n²), cả ma trận O(n³).
- **Đổi câu hỏi:** "có đủ mọi số" khó kiểm tra trực tiếp, nhưng một dòng có đúng `n` ô và mọi giá trị đều nằm trong `1..n`. Theo **nguyên lý chuồng bồ câu**, dòng đó chứa đủ `n` số **khi và chỉ khi** không có số nào lặp lại. Vậy chỉ cần phát hiện trùng lặp.
- Phát hiện trùng lặp là việc của bảng băm, nhưng vì giá trị nhỏ và liên tiếp (`1..n`), một **mảng boolean** kích thước `n + 1` là đủ và nhanh hơn.
- **Gộp hai việc trong một vòng:** ở bước `i`, đọc `matrix[i][j]` cho hàng `i` và `matrix[j][i]` cho cột `i` cùng lúc.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng và theo cột (đổi vai trò chỉ số).
- Dùng mảng làm "bảng băm" khi khoá là số nguyên nhỏ, như trong [36. Valid Sudoku](#p0036).
- Nguyên lý chuồng bồ câu.

### Ý tưởng và sơ đồ

Với mỗi chỉ số `i`, kiểm tra hàng `i` và cột `i` song song:

```mermaid
flowchart TD
    I["Chọn i, tạo rowSeen và colSeen rỗng"] --> J["Với j = 0..n-1:<br/>r = matrix[i][j], c = matrix[j][i]"]
    J --> Q{"rowSeen[r] hoặc colSeen[c]<br/>đã đánh dấu?"}
    Q -- "Có" --> F(["false: có số lặp"])
    Q -- "Không" --> M["Đánh dấu rowSeen[r], colSeen[c]"]
    M --> J
    J -- "hết j" --> N["Sang i tiếp theo"]
    N --> I
    N -- "hết i" --> T(["true"])
```

Ví dụ `[[1,1,1],[1,2,3],[1,2,3]]`: ngay hàng 0, số 1 xuất hiện lần thứ hai ở `j = 1`, trả về `false` mà không cần xét tiếp.

### Các bước giải

1. Với mỗi `i` từ 0 đến `n - 1`, tạo hai mảng boolean `rowSeen`, `colSeen` kích thước `n + 1`.
2. Với mỗi `j`, lấy `r = matrix[i][j]` và `c = matrix[j][i]`.
3. Nếu `r` đã có trong `rowSeen` hoặc `c` đã có trong `colSeen`, trả về `false`; ngược lại đánh dấu.
4. Duyệt xong mà không gặp trùng, trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô được đọc hai lần (một lần cho hàng, một lần cho cột).
- **Bộ nhớ:** O(n) cho hai mảng đánh dấu.

### Sau bài này bạn nên biết

- "Chứa đủ `1..n`" trong một dãy dài `n` với giá trị trong `1..n` tương đương "không trùng lặp". Biến điều kiện "có đủ" thành điều kiện "không trùng" thường dễ kiểm tra hơn.
- Khi khoá là số nguyên nhỏ, mảng đánh dấu thay cho bảng băm.
- Đọc `matrix[j][i]` là cách duyệt cột mà không cần chuyển vị ma trận.
- Nếu đề không đảm bảo giá trị trong `1..n`, phải kiểm tra thêm phạm vi trước khi dùng làm chỉ số.

### Bài nâng cao gợi ý

- [36. Valid Sudoku](#p0036): kiểm tra hàng, cột và cả ô 3×3 của bảng Sudoku, cùng kỹ thuật đánh dấu.
- [37. Sudoku Solver](09-quay-lui.md#p0037): giải Sudoku bằng quay lui, dùng lại các mảng đánh dấu để kiểm tra nhanh.
- [268. Missing Number](#p0268): một cách nhìn khác về "dãy `0..n` thiếu số nào", giải bằng tổng hoặc XOR.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table, Matrix)
- [840. Magic Squares In Grid](#p0840) (Array, Hash Table, Matrix)
- [959. Regions Cut By Slashes](14-do-thi-bfs-dfs.md#p0959) (Array, Hash Table, Matrix)
- [1072. Flip Columns For Maximum Number of Equal Rows](#p1072) (Array, Hash Table, Matrix)

---

## <a id="p2150"></a>2150. Find All Lonely Numbers in the Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/) · [Lời giải 4 ngôn ngữ](../../medium/2150-find-all-lonely-numbers-in-the-array/)

### Bài toán hỏi gì

Một giá trị được gọi là "cô đơn" nếu nó xuất hiện đúng một lần trong mảng, đồng thời giá trị nhỏ hơn nó 1 và lớn hơn nó 1 đều không có mặt. Trả về mọi giá trị cô đơn, thứ tự tùy ý.

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử, quét lại cả mảng để đếm số lần xuất hiện của nó và tìm hai "hàng xóm" `x - 1`, `x + 1`. Mất O(n²).
- **Nhìn lại điều kiện:** cả hai điều kiện đều là câu hỏi về **tần suất**: "`x` xuất hiện mấy lần?" và "`x ± 1` có xuất hiện không?". Không câu nào quan tâm đến vị trí.
- Khi mọi câu hỏi chỉ xoay quanh "có mặt / bao nhiêu lần", hãy dựng **bảng đếm** một lần rồi trả lời mỗi câu trong O(1).
- **Phương án khác:** sắp xếp rồi so với phần tử đứng trước và sau. Cũng đúng, nhưng O(n log n) và phải xử lý riêng hai đầu mảng; bảng đếm gọn hơn.

### Kiến thức cần có trước

- Bảng băm đếm tần suất (`Counter`, `Map`, `Dictionary`).
- Tư duy "giá trị lân cận" như trong [128. Longest Consecutive Sequence](#p0128).

### Ý tưởng và sơ đồ

Với `nums = [10, 6, 5, 8]`, bảng đếm là `{10: 1, 6: 1, 5: 1, 8: 1}`. Xét từng giá trị:

```mermaid
flowchart TD
    X["Lấy giá trị x trong bảng đếm"] --> C1{"count[x] == 1?"}
    C1 -- "Không" --> NO["Không cô đơn"]
    C1 -- "Có" --> C2{"x - 1 hoặc x + 1<br/>có trong bảng?"}
    C2 -- "Có" --> NO
    C2 -- "Không" --> YES(["Thêm x vào kết quả"])
```

```mermaid
flowchart LR
    A["10: không có 9, 11<br/>cô đơn"] --> B["6: có 5<br/>loại"]
    B --> C["5: có 6<br/>loại"]
    C --> D["8: không có 7, 9<br/>cô đơn"]
    D --> R(["Kết quả: 10, 8"])
```

Chú ý: một giá trị xuất hiện hai lần (như `3` trong `[1, 3, 5, 3]`) vẫn đủ để làm "hàng xóm" chặn `2` hoặc `4`, dù bản thân nó không cô đơn.

### Các bước giải

1. Đếm tần suất mọi giá trị vào bảng băm.
2. Duyệt các khóa `x` của bảng: giữ `x` nếu `count[x] == 1` và cả `x - 1`, `x + 1` đều không phải khóa.
3. Trả về các giá trị đã giữ.

### Độ phức tạp

- **Thời gian:** O(n): một lượt đếm và một lượt duyệt khóa.
- **Bộ nhớ:** O(n) cho bảng đếm.

### Sau bài này bạn nên biết

- Khi điều kiện chỉ phụ thuộc **tần suất và sự có mặt**, bảng đếm là công cụ đầu tiên nên nghĩ tới.
- Duyệt **khóa của bảng** thay vì duyệt mảng gốc để không xét một giá trị nhiều lần.
- Phân biệt hai câu hỏi "xuất hiện đúng một lần" và "có xuất hiện": hàng xóm chỉ cần có mặt, không cần cô đơn.
- Giá trị 0 không có hàng xóm âm trong mảng, nhưng tra cứu `-1` trong bảng băm vẫn an toàn; với mảng đếm theo chỉ số thì phải chặn biên.

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](#p0128): cũng tra cứu `x - 1`, `x + 1` trong tập hợp, nhưng để nối thành dãy liên tiếp dài nhất.
- [387. First Unique Character in a String](#p0387): bảng đếm rồi tìm phần tử xuất hiện đúng một lần.
- [2154. Keep Multiplying Found Values by Two](#p2154): tra cứu sự có mặt của giá trị liên quan trong một tập hợp.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p2154"></a>2154. Keep Multiplying Found Values by Two

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/keep-multiplying-found-values-by-two/) · [Lời giải 4 ngôn ngữ](../../easy/2154-keep-multiplying-found-values-by-two/)

### Bài toán hỏi gì

Cho một mảng số nguyên và một số ban đầu `original`. Chừng nào số hiện tại còn xuất hiện trong mảng thì nhân đôi nó; trả về giá trị cuối cùng khi số đó không còn trong mảng nữa.

### Cách nghĩ

- **Ngây thơ:** mỗi lần cần kiểm tra "số này có trong mảng không" lại quét cả mảng, mất O(n) mỗi lần. Số lần nhân đôi ít (vì giá trị tăng gấp đôi mỗi bước), nên tổng chi phí O(n · log(max)) vẫn chạy được, nhưng ta có thể làm gọn hơn.
- **Câu hỏi lặp lại là gì?** Chỉ có một câu: *"giá trị x có nằm trong mảng không?"*. Khi một câu hỏi tra cứu thành viên được hỏi nhiều lần trên cùng một tập dữ liệu, hãy dựng **tập băm** một lần rồi trả lời mỗi câu trong O(1).
- **Vì sao vòng lặp chắc chắn dừng?** Giá trị luôn tăng gấp đôi nên sớm muộn sẽ vượt giá trị lớn nhất trong mảng; số bước chỉ khoảng log₂(max / original).
- Thứ tự phần tử trong mảng không quan trọng, chỉ tập giá trị là quan trọng; vì vậy tập băm (bỏ trùng lặp) là đủ.

### Kiến thức cần có trước

- Tập băm (`set` trong Python, `Set` trong JS/TS, `HashSet` trong C#): kiểm tra thành viên trung bình O(1).
- Mẫu "tra trước khi duyệt" như ở [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Với `nums = [5, 3, 6, 1, 12]`, `original = 3`:

```mermaid
flowchart LR
    S["set = {1, 3, 5, 6, 12}"] --> A["3 có trong set<br/>→ 6"]
    A --> B["6 có trong set<br/>→ 12"]
    B --> C["12 có trong set<br/>→ 24"]
    C --> D{"24 có trong set?"}
    D -- "Không" --> R(["Trả về 24"])
```

Vòng lặp tổng quát rất ngắn:

```mermaid
flowchart TD
    X["x = original"] --> Q{"x thuộc set?"}
    Q -- "Có" --> M["x = 2 · x"] --> Q
    Q -- "Không" --> OK(["Trả về x"])
```

### Các bước giải

1. Dựng tập `present` từ các phần tử của `nums`.
2. Trong khi `original` thuộc `present`, gán `original = original * 2`.
3. Trả về `original`.

### Độ phức tạp

- **Thời gian:** O(n + log(max / original)): dựng tập một lần, sau đó mỗi bước nhân đôi tra cứu O(1).
- **Bộ nhớ:** O(n) cho tập băm.

### Sau bài này bạn nên biết

- Khi cùng một câu hỏi "có hay không" được hỏi nhiều lần, hãy **tiền xử lý thành tập băm**.
- Một quá trình mà giá trị tăng theo cấp số nhân chỉ chạy O(log) bước; không cần lo vòng lặp vô hạn.
- Cách khác là sắp xếp mảng rồi đi một lượt, mỗi khi gặp đúng giá trị hiện tại thì nhân đôi (vì giá trị cần tìm tiếp theo luôn lớn hơn). Cách đó dùng O(1) bộ nhớ phụ nhưng tốn O(n log n).
- Với dữ liệu lớn hơn, nhân đôi có thể tràn số; ở bài này giá trị bị chặn nên `int` vẫn an toàn.

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](#p0128): cũng dùng tập băm để "đi theo chuỗi" giá trị liên tiếp, nhưng phải biết bắt đầu chuỗi ở đâu để giữ O(n).
- [202. Happy Number](05-toan-va-bit.md#p0202): lặp một phép biến đổi trên số, dùng tập băm để phát hiện vòng lặp.
- [954. Array of Doubled Pairs](#p0954): quan hệ "gấp đôi" giữa các phần tử, kết hợp đếm bằng bảng băm và sắp xếp.

### Bài liên quan (cùng tag)

- [2357. Make Array Zero by Subtracting Equal Amounts](#p2357) (Array, Hash Table, Simulation, Sorting)
- [2402. Meeting Rooms III](17-sap-xep-heap-chia-de-tri.md#p2402) (Array, Hash Table, Simulation, Sorting)
- [2593. Find Score of an Array After Marking All Elements](17-sap-xep-heap-chia-de-tri.md#p2593) (Array, Hash Table, Simulation, Sorting)
- [2766. Relocate Marbles](#p2766) (Array, Hash Table, Simulation, Sorting)
- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)

---

## <a id="p2170"></a>2170. Minimum Operations to Make the Array Alternating

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-the-array-alternating/) · [Lời giải 4 ngôn ngữ](../../medium/2170-minimum-operations-to-make-the-array-alternating/)

### Bài toán hỏi gì

Cho mảng số nguyên dương. Mỗi thao tác đổi một phần tử thành giá trị dương bất kỳ. Tìm số thao tác ít nhất để mọi vị trí chẵn có cùng một giá trị, mọi vị trí lẻ có cùng một giá trị, và hai giá trị đó khác nhau.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp giá trị `(x, y)` với `x ≠ y` cho vị trí chẵn và lẻ, đếm số phần tử phải đổi. Với giá trị tới 10^5 thì số cặp là 10^10.
- **Tách nhóm:** các vị trí chẵn và các vị trí lẻ hoàn toàn độc lập, trừ một ràng buộc duy nhất là hai giá trị chọn phải khác nhau.
- **Trong một nhóm:** muốn đổi ít nhất thì giữ lại giá trị xuất hiện **nhiều nhất**; mọi phần tử khác phải đổi. Số thao tác của nhóm là `kích thước nhóm - tần suất giá trị được giữ`.
- **Xử lý ràng buộc khác nhau:** nếu giá trị phổ biến nhất của hai nhóm khác nhau thì chọn luôn. Nếu trùng nhau, một nhóm phải lùi về giá trị **phổ biến thứ hai** của nó. Thử cả hai khả năng, lấy cái tốt hơn.
- Vì vậy mỗi nhóm chỉ cần nhớ **hai giá trị có tần suất cao nhất**. Nếu nhóm chỉ có một giá trị (hoặc rỗng), coi giá trị thứ hai có tần suất 0, nghĩa là đổi hết nhóm đó sang một giá trị mới.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm.
- Tìm hai phần tử lớn nhất trong một lượt duyệt.
- Ý tưởng tách bài toán thành các phần độc lập rồi xử lý ràng buộc chung.

### Ý tưởng và sơ đồ

Luồng quyết định:

```mermaid
flowchart TD
    A["Đếm tần suất ở vị trí chẵn và vị trí lẻ"] --> B["Lấy top 2 mỗi nhóm:<br/>(e1, ec1), ec2 và (o1, oc1), oc2"]
    B --> Q{"e1 khác o1?"}
    Q -- "Có" --> R1(["n - ec1 - oc1"])
    Q -- "Không" --> R2(["n - max(ec1 + oc2, ec2 + oc1)"])
```

Ví dụ `nums = [1, 2, 2, 2, 2]`:

```mermaid
flowchart LR
    E["Chẵn (0, 2, 4): 1 2 2<br/>top: 2 (2 lần), 1 (1 lần)"] --> C{"Cả hai nhóm<br/>đều thích 2"}
    O["Lẻ (1, 3): 2 2<br/>top: 2 (2 lần), thứ hai 0"] --> C
    C --> X["Chẵn giữ 2, lẻ đổi hết: 2 + 0 = 2"]
    C --> Y["Chẵn giữ 1, lẻ giữ 2: 1 + 2 = 3"]
    Y --> R(["Giữ tối đa 3, đáp án 5 - 3 = 2"])
```

### Các bước giải

1. Đếm tần suất giá trị trên các chỉ số chẵn và trên các chỉ số lẻ.
2. Với mỗi nhóm, lấy giá trị phổ biến nhất cùng tần suất, và tần suất lớn thứ hai (mặc định 0).
3. Nếu hai giá trị phổ biến nhất khác nhau: trả về `n - ec1 - oc1`.
4. Ngược lại: trả về `n - max(ec1 + oc2, ec2 + oc1)`.

### Độ phức tạp

- **Thời gian:** O(n) cho việc đếm và duyệt bảng băm.
- **Bộ nhớ:** O(n) cho hai bảng tần suất.

### Sau bài này bạn nên biết

- "Ít thao tác nhất" thường tương đương "**giữ lại nhiều nhất**": đổi góc nhìn giúp bài đơn giản hơn.
- Khi lựa chọn tham lam bị một ràng buộc chặn, thường chỉ cần dự phòng **ứng viên thứ hai**: không cần xét mọi ứng viên.
- Đừng quên trường hợp mảng một phần tử (nhóm lẻ rỗng, đáp án 0) và nhóm chỉ có một giá trị (tần suất thứ hai là 0).
- Giá trị "giả" dùng để đệm phải không trùng với giá trị thật nào (ở đây 0, vì mọi phần tử đều dương).

### Bài nâng cao gợi ý

- [169. Majority Element](#p0169): tìm phần tử xuất hiện nhiều nhất, nền tảng của bài này.
- [229. Majority Element II](#p0229): cũng giữ hai ứng viên tốt nhất cùng lúc.
- [1144. Decrease Elements To Make Array Zigzag](11-tham-lam.md#p1144): tách vị trí chẵn/lẻ rồi tính chi phí từng phương án.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Greedy, Hash Table)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Counting, Greedy, Hash Table)
- [1090. Largest Values From Labels](#p1090) (Array, Counting, Greedy, Hash Table)
- [1481. Least Number of Unique Integers after K Removals](#p1481) (Array, Counting, Greedy, Hash Table)
- [1775. Equal Sum Arrays With Minimum Number of Operations](11-tham-lam.md#p1775) (Array, Counting, Greedy, Hash Table)
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131) (Array, Counting, Greedy, Hash Table)

---

## <a id="p2176"></a>2176. Count Equal and Divisible Pairs in an Array

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/2176-count-equal-and-divisible-pairs-in-an-array/)

### Bài toán hỏi gì

Cho mảng số nguyên và số `k`. Đếm số cặp chỉ số `i < j` sao cho hai phần tử bằng nhau và tích `i × j` chia hết cho `k`.

### Cách nghĩ

- **Đọc giới hạn trước:** mảng có tối đa 100 phần tử, tức chỉ khoảng 4950 cặp. Duyệt mọi cặp là hoàn toàn đủ nhanh.
- **Đừng tối ưu quá sớm:** có cách nhanh hơn (gom chỉ số theo giá trị, rồi đếm cặp qua ƯCLN với `k`), nhưng ở kích thước này nó chỉ thêm độ phức tạp và rủi ro sai.
- **Thứ tự kiểm tra:** so sánh giá trị trước, chỉ khi bằng nhau mới tính tích và lấy dư. Đây là thói quen tốt: kiểm tra điều kiện rẻ và hay loại bỏ trước.
- **Chi tiết dễ quên:** chỉ số 0 làm tích bằng 0, mà 0 chia hết cho mọi `k`. Vậy phần tử đầu tiên luôn ghép được với mọi phần tử bằng nó phía sau.

### Kiến thức cần có trước

- Hai vòng lặp lồng nhau duyệt cặp `i < j`.
- Phép chia lấy dư để kiểm tra chia hết.
- Đánh giá độ phức tạp từ giới hạn đầu vào (như cách nghĩ ở [1. Two Sum](#p0001)).

### Ý tưởng và sơ đồ

Kiểm tra một cặp:

```mermaid
flowchart TD
    P["Cặp (i, j), i nhỏ hơn j"] --> Q1{"nums[i] = nums[j]?"}
    Q1 -- "Không" --> N["Bỏ qua"]
    Q1 -- "Có" --> Q2{"(i × j) mod k = 0?"}
    Q2 -- "Có" --> C["count + 1"]
    Q2 -- "Không" --> N
```

Ví dụ `nums = [3, 1, 2, 2, 2, 1, 3]`, `k = 2`: nhóm theo giá trị rồi xét các cặp chỉ số:

```mermaid
flowchart LR
    V3["Giá trị 3: chỉ số 0, 6"] --> A["(0,6): 0 ✓"]
    V1["Giá trị 1: chỉ số 1, 5"] --> B["(1,5): 5 ✗"]
    V2["Giá trị 2: chỉ số 2, 3, 4"] --> C["(2,3): 6 ✓<br/>(2,4): 8 ✓<br/>(3,4): 12 ✓"]
    A --> R(["Tổng 4 cặp"])
    B --> R
    C --> R
```

### Các bước giải

1. `count = 0`.
2. Với mỗi `i`, với mỗi `j > i`: nếu `nums[i] == nums[j]` và `(i × j) % k == 0` thì tăng `count`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n²), với n ≤ 100 là khoảng 5000 phép kiểm tra.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đọc giới hạn để chọn thuật toán:** n nhỏ thì vét cạn là lời giải đúng đắn, không phải lười biếng.
- Đặt điều kiện rẻ (so sánh giá trị) trước điều kiện đắt hơn.
- Chỉ số 0 là trường hợp đặc biệt cho mọi điều kiện kiểu "tích chia hết".
- Khi n lớn, hướng tối ưu là: `i × j` chia hết cho `k` khi và chỉ khi `gcd(i, k) × gcd(j, k)` chia hết cho `k`, từ đó đếm theo ước của `k`.

### Bài nâng cao gợi ý

- [1512. Number of Good Pairs](#p1512): chỉ đếm cặp bằng nhau, giải O(n) bằng bảng băm.
- [2006. Count Number of Pairs With Absolute Difference K](#p2006): đếm cặp với một điều kiện khác, cũng từ vét cạn tới bảng băm.
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183): điều kiện chia hết trên tích giá trị với n lớn, buộc phải dùng ƯCLN và ước của `k`.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p2190"></a>2190. Most Frequent Number Following Key In an Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/most-frequent-number-following-key-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/2190-most-frequent-number-following-key-in-an-array/)

### Bài toán hỏi gì

Cho một mảng và một giá trị `key`. Xét mọi vị trí mà `key` đứng ngay trước một phần tử khác; hỏi giá trị nào xuất hiện nhiều nhất ở vị trí "ngay sau `key`". Đề đảm bảo đáp án là duy nhất.

### Cách nghĩ

- **Ngây thơ:** với mỗi giá trị ứng viên `t`, đếm lại số lần cặp `(key, t)` xuất hiện: O(n²) hoặc O(n · số giá trị khác nhau).
- **Quan sát:** ta không cần biết trước các ứng viên. Chỉ những **cặp kề nhau** `(nums[i], nums[i+1])` với `nums[i] == key` mới có ý nghĩa, và mỗi cặp như thế "bỏ một phiếu" cho `nums[i+1]`.
- Bài toán biến thành **đếm phiếu bầu**: một bảng băm `giá trị → số phiếu` là đủ.
- Mẹo nhỏ: cập nhật "người dẫn đầu" ngay khi tăng phiếu, nên không cần duyệt lại bảng băm ở cuối.

### Kiến thức cần có trước

- Bảng băm để đếm tần suất, như trong [1. Two Sum](#p0001) hay [169. Majority Element](#p0169).
- Duyệt cặp phần tử kề nhau mà không vượt chỉ số: dừng ở `n - 2`.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 100, 200, 1, 100]`, `key = 1`:

```mermaid
flowchart LR
    A["i = 0: (1, 100)<br/>phiếu 100 = 1"] --> B["i = 1: (100, 200)<br/>bỏ qua"]
    B --> C["i = 2: (200, 1)<br/>bỏ qua"]
    C --> D["i = 3: (1, 100)<br/>phiếu 100 = 2"]
    D --> R(["Đáp án: 100"])
```

Quy trình cho mỗi bước:

```mermaid
flowchart TD
    S["Cặp (nums[i], nums[i+1])"] --> Q{"nums[i] == key?"}
    Q -- "Không" --> N["Sang i tiếp theo"]
    Q -- "Có" --> U["count[nums[i+1]] += 1"]
    U --> B{"Vượt người dẫn đầu?"}
    B -- "Có" --> L["Ghi nhận nums[i+1] là đáp án tạm"]
    B -- "Không" --> N
```

### Các bước giải

1. Tạo bảng băm `count`, biến `best` và `bestCount = 0`.
2. Duyệt `i` từ `0` tới `n - 2`; nếu `nums[i] == key` thì tăng `count[nums[i+1]]`.
3. Nếu số đếm mới lớn hơn `bestCount`, cập nhật `best` và `bestCount`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): một lượt duyệt, mỗi bước O(1) trung bình.
- **Bộ nhớ:** O(n) cho bảng đếm trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- Nhiều bài "giá trị nào xuất hiện nhiều nhất trong ngữ cảnh X" chỉ là **đếm tần suất có điều kiện**.
- Theo dõi phần tử dẫn đầu ngay khi đếm giúp tiết kiệm một lượt duyệt.
- Cẩn thận biên: phần tử cuối cùng không có "phần tử ngay sau", nên vòng lặp dừng ở `n - 2`.
- Khi `key` đứng liền nhau (`[2, 2, 2]`), chính `key` cũng có thể là đáp án; cách đếm theo cặp xử lý tự nhiên.

### Bài nâng cao gợi ý

- [169. Majority Element](#p0169): tìm phần tử chiếm đa số, có thể giải bằng đếm hoặc bằng thuật toán bỏ phiếu Boyer-Moore.
- [347. Top K Frequent Elements](#p0347): mở rộng từ "phổ biến nhất" sang "k phổ biến nhất".
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): đếm tần suất rồi sắp xếp theo số đếm.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p2201"></a>2201. Count Artifacts That Can Be Extracted

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/count-artifacts-that-can-be-extracted/) · [Lời giải 4 ngôn ngữ](../../medium/2201-count-artifacts-that-can-be-extracted/)

### Bài toán hỏi gì

Trên một lưới `n x n` có chôn các cổ vật hình chữ nhật (không chồng lên nhau), mỗi cổ vật chiếm tối đa 4 ô. Cho danh sách các ô đã được đào; đếm xem có bao nhiêu cổ vật đã lộ ra **toàn bộ**, tức mọi ô của nó đều đã được đào.

### Cách nghĩ

- **Ngây thơ:** với mỗi cổ vật, với mỗi ô của nó, quét cả danh sách ô đã đào để xem ô đó có trong danh sách không. Chi phí O(A · D), với A, D tới 10^5 thì quá chậm.
- **Câu hỏi mấu chốt:** thao tác lặp đi lặp lại ở đây là *"ô (r, c) đã được đào chưa?"*. Đó chính là câu hỏi thành viên, việc của **tập băm**: đưa tất cả ô đã đào vào một tập, tra cứu O(1).
- **Mã hoá tọa độ:** thay vì lưu cặp `(r, c)`, ta lưu một số duy nhất `r * n + c`. Cách này nhanh hơn với `Set` của JS (vốn so sánh mảng theo tham chiếu, không theo giá trị) và gọn trong mọi ngôn ngữ.
- **Vì sao không cần tối ưu hơn:** đề đảm bảo mỗi cổ vật chỉ phủ tối đa 4 ô, nên duyệt hết ô của từng cổ vật tổng cộng chỉ O(4A). Đôi khi "mô phỏng thẳng" đã là tối ưu, miễn là thao tác tra cứu bên trong đủ nhanh.

### Kiến thức cần có trước

- Tập băm (`set` / `Set` / `HashSet`) và tra cứu trung bình O(1), như ở [1. Two Sum](#p0001).
- Mã hoá ô lưới 2 chiều thành một số: `id = r * n + c`.

### Ý tưởng và sơ đồ

Ví dụ `n = 2`, cổ vật A = ô `(0,0)`, cổ vật B = các ô `(0,1)`, `(1,1)`; đã đào `(0,0)`, `(0,1)`:

```mermaid
flowchart LR
    D["Ô đã đào<br/>(0,0) → 0<br/>(0,1) → 1"] --> S["dug = {0, 1}"]
    S --> A["Cổ vật A: ô 0<br/>có trong dug"]
    S --> B["Cổ vật B: ô 1, ô 3<br/>ô 3 chưa đào"]
    A --> R(["Đếm được 1"])
    B -. "không tính" .-> R
```

Luồng kiểm tra cho một cổ vật:

```mermaid
flowchart TD
    X["Lấy cổ vật [r1, c1, r2, c2]"] --> L["Duyệt từng ô (r, c) trong hình chữ nhật"]
    L --> Q{"r * n + c có trong dug?"}
    Q -- "Không" --> NO["Cổ vật chưa lộ hết, bỏ qua"]
    Q -- "Có" --> M{"Còn ô nào?"}
    M -- "Còn" --> L
    M -- "Hết" --> YES(["Tăng bộ đếm"])
```

Có thể dừng ngay khi gặp ô đầu tiên chưa đào: một ô thiếu là đủ để loại cổ vật.

### Các bước giải

1. Tạo tập `dug` chứa `r * n + c` cho mọi ô đã đào.
2. Với mỗi cổ vật `[r1, c1, r2, c2]`, duyệt hàng `r1..r2`, cột `c1..c2`.
3. Nếu mọi ô đều có trong `dug`, tăng đáp án thêm 1.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(D + A): dựng tập mất O(D), mỗi cổ vật kiểm tra tối đa 4 ô.
- **Bộ nhớ:** O(D) cho tập ô đã đào.

### Sau bài này bạn nên biết

- Khi bài toán quy về câu hỏi "phần tử này có trong tập kia không", hãy nghĩ ngay tới tập băm.
- Mã hoá tọa độ `(r, c)` thành `r * n + c` là mẹo dùng lại rất nhiều trong bài lưới. Với C#, nếu `n` lớn thì nên nhân bằng `long` để tránh tràn số.
- Đọc kỹ ràng buộc: "mỗi cổ vật tối đa 4 ô" là chi tiết cho phép mô phỏng thẳng mà không cần mảng cộng dồn 2 chiều.
- Nếu cổ vật có thể rất lớn, hướng thay thế là đếm ngược: với mỗi ô đã đào, tìm cổ vật chứa nó (qua bảng ô → cổ vật) rồi giảm số ô còn thiếu của cổ vật đó.

### Bài nâng cao gợi ý

- [36. Valid Sudoku](#p0036): dùng tập băm để kiểm tra trùng lặp theo hàng, cột và khối trên lưới.
- [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874): mô phỏng trên lưới, tra chướng ngại vật bằng tập tọa độ đã mã hoá.
- [1496. Path Crossing](#p1496): lưu các tọa độ đã đi qua trong tập để phát hiện điểm lặp.

### Bài liên quan (cùng tag)

- [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874) (Array, Hash Table, Simulation)
- [1275. Find Winner on a Tic Tac Toe Game](12-ma-tran-khoang-mo-phong.md#p1275) (Array, Hash Table, Simulation)
- [1562. Find Latest Group of Size M](12-ma-tran-khoang-mo-phong.md#p1562) (Array, Hash Table, Simulation)
- [1719. Number Of Ways To Reconstruct A Tree](14-do-thi-bfs-dfs.md#p1719) (Array, Hash Table, Simulation)
- [2043. Simple Bank System](15-thiet-ke-cau-truc-du-lieu.md#p2043) (Array, Hash Table, Simulation)
- [2154. Keep Multiplying Found Values by Two](#p2154) (Array, Hash Table, Simulation)

---

## <a id="p2206"></a>2206. Divide Array Into Equal Pairs

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Bit Manipulation, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/divide-array-into-equal-pairs/) · [Lời giải 4 ngôn ngữ](../../easy/2206-divide-array-into-equal-pairs/)

### Bài toán hỏi gì

Cho mảng có độ dài chẵn. Hỏi có thể chia toàn bộ phần tử thành các cặp, mỗi cặp gồm hai giá trị bằng nhau, hay không.

### Cách nghĩ

- **Ngây thơ:** sắp xếp rồi kiểm tra từng cặp liền kề `(nums[0], nums[1])`, `(nums[2], nums[3])`... Đúng, nhưng tốn O(n log n).
- **Câu hỏi mấu chốt:** một cặp không bao giờ trộn hai giá trị khác nhau, nên mỗi giá trị chỉ được ghép với các bản sao của chính nó. Vậy điều kiện cần và đủ là: **mỗi giá trị xuất hiện một số chẵn lần**.
- Bài toán chia cặp thu về bài toán **đếm**. Vì giá trị nằm trong khoảng nhỏ (1 tới 500), một mảng đếm cố định là đủ, không cần bảng băm.
- Một cách nhìn khác theo bit: đảo trạng thái "lẻ/chẵn" của giá trị mỗi khi gặp nó; cuối cùng mọi trạng thái phải là "chẵn".

### Kiến thức cần có trước

- Đếm tần suất bằng mảng hoặc bảng băm.
- Tính chẵn lẻ (`c % 2`).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 2, 3, 2, 2, 2]`:

```mermaid
flowchart LR
    A["Đếm:<br/>2 xuất hiện 4 lần<br/>3 xuất hiện 2 lần"] --> B{"Mọi số đếm đều chẵn?"}
    B -- "Có" --> R(["true:<br/>(2,2), (2,2), (3,3)"])
```

Với `[1, 2, 3, 4]` mỗi giá trị xuất hiện 1 lần, lẻ, nên trả về `false`.

```mermaid
flowchart TD
    X["Duyệt nums, counts[x]++"] --> L["Duyệt counts"]
    L --> Q{"counts[v] lẻ?"}
    Q -- "Có" --> F(["false"])
    Q -- "Không, còn giá trị" --> L
    Q -- "Không, hết" --> T(["true"])
```

### Các bước giải

1. Tạo mảng `counts` kích thước 501.
2. Với mỗi `x` trong `nums`, tăng `counts[x]`.
3. Nếu có `counts[v]` lẻ, trả về `false`; ngược lại trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n + 500).
- **Bộ nhớ:** O(500), hằng số.

### Sau bài này bạn nên biết

- Nhiều bài "ghép cặp / chia nhóm" thật ra chỉ là điều kiện về **tần suất**; đừng vội mô phỏng việc ghép.
- Khi miền giá trị nhỏ, mảng đếm nhanh và gọn hơn bảng băm.
- Tính chẵn lẻ có thể theo dõi bằng XOR hoặc bằng một tập: thêm khi gặp lần lẻ, xoá khi gặp lần chẵn; cuối cùng tập phải rỗng.

### Bài nâng cao gợi ý

- [136. Single Number](05-toan-va-bit.md#p0136): dùng XOR để khử các cặp bằng nhau, tìm phần tử lẻ loi.
- [2341. Maximum Number of Pairs in Array](#p2341): cũng đếm cặp bằng nhau nhưng trả về số cặp và số dư.
- [954. Array of Doubled Pairs](#p0954): ghép cặp theo quan hệ `x` và `2x`, cần sắp xếp và đếm khéo hơn.

### Bài liên quan (cùng tag)

- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Counting, Hash Table)
- [1655. Distribute Repeating Integers](10-quy-hoach-dong.md#p1655) (Array, Bit Manipulation, Counting, Hash Table)
- [1684. Count the Number of Consistent Strings](#p1684) (Array, Bit Manipulation, Counting, Hash Table)
- [1787. Make the XOR of All Segments Equal to Zero](10-quy-hoach-dong.md#p1787) (Array, Bit Manipulation, Counting, Hash Table)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Bit Manipulation, Counting, Hash Table)
- [2275. Largest Combination With Bitwise AND Greater Than Zero](05-toan-va-bit.md#p2275) (Array, Bit Manipulation, Counting, Hash Table)

---

## <a id="p2215"></a>2215. Find the Difference of Two Arrays

**Độ khó:** Dễ · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-difference-of-two-arrays/) · [Lời giải 4 ngôn ngữ](../../easy/2215-find-the-difference-of-two-arrays/)

### Bài toán hỏi gì

Cho hai mảng số nguyên. Trả về hai danh sách: các giá trị (không lặp) có trong mảng thứ nhất mà không có trong mảng thứ hai, và các giá trị (không lặp) có trong mảng thứ hai mà không có trong mảng thứ nhất.

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử của mảng này, quét toàn bộ mảng kia để xem nó có mặt không. Mất O(n · m), và còn phải tự loại trùng lặp trong kết quả.
- **Câu hỏi then chốt:** thao tác lặp đi lặp lại là *"x có thuộc mảng kia không?"*. Câu hỏi thành viên lặp lại nhiều lần là tín hiệu dùng **tập hợp băm** (hash set): mỗi lần hỏi chỉ O(1).
- Tập hợp còn giải luôn yêu cầu thứ hai là **không lặp**: đưa mảng vào tập hợp thì mỗi giá trị chỉ còn một bản.
- Về mặt toán học, đáp án chính là hai **hiệu tập hợp** `A \ B` và `B \ A`. Nhiều ngôn ngữ có sẵn phép này (Python `set1 - set2`), nhưng viết vòng lọc tay giúp thấy rõ bản chất.
- Lưu ý thứ tự: trong mỗi danh sách, thứ tự phần tử không quan trọng, nhưng danh sách của mảng thứ nhất phải đứng trước.

### Kiến thức cần có trước

- Cấu trúc tập hợp băm và độ phức tạp O(1) trung bình của phép kiểm tra thành viên.
- Bài khởi động với bảng băm: [1. Two Sum](#p0001) (Two Sum), [217. Contains Duplicate](#p0217).

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [1, 2, 3, 3]`, `nums2 = [1, 1, 2, 2]`:

```mermaid
flowchart LR
    A["nums1 = 1, 2, 3, 3"] --> SA["set1 = 1, 2, 3"]
    B["nums2 = 1, 1, 2, 2"] --> SB["set2 = 1, 2"]
    SA --> D1["set1 trừ set2 = 3"]
    SB --> D1
    SB --> D2["set2 trừ set1 = rỗng"]
    SA --> D2
    D1 --> R(["kết quả: [3], []"])
    D2 --> R
```

Hai tập hợp giống như hai vòng tròn Venn; ta lấy phần "chỉ thuộc riêng" của từng vòng:

```mermaid
flowchart TD
    U["Mọi giá trị xuất hiện"] --> O1["chỉ trong nums1<br/>-> danh sách 0"]
    U --> C["trong cả hai<br/>-> bỏ"]
    U --> O2["chỉ trong nums2<br/>-> danh sách 1"]
```

### Các bước giải

1. Tạo `set1` từ `nums1`, `set2` từ `nums2`.
2. Lọc các giá trị của `set1` không có trong `set2`.
3. Lọc các giá trị của `set2` không có trong `set1`.
4. Trả về hai danh sách theo đúng thứ tự đó.

### Độ phức tạp

- **Thời gian:** O(n + m): dựng hai tập hợp và duyệt chúng một lần.
- **Bộ nhớ:** O(n + m) cho hai tập hợp.

### Sau bài này bạn nên biết

- Khi thuật toán cứ hỏi "phần tử này có ở đó không?", hãy nghĩ tới **hash set** để đổi O(n) thành O(1) mỗi lần hỏi.
- Đưa dữ liệu vào tập hợp là cách loại trùng lặp gọn nhất.
- Phép hiệu, giao, hợp tập hợp là nền tảng của nhiều bài so sánh hai mảng.
- Khi viết test cho bài có thứ tự tự do, phải phân biệt phần nào được tráo (trong danh sách) và phần nào không (thứ tự hai danh sách).

### Bài nâng cao gợi ý

- [349. Intersection of Two Arrays](#p0349): phép giao thay vì phép hiệu, cũng dùng tập hợp.
- [350. Intersection of Two Arrays II](#p0350): giao có tính số lần xuất hiện, phải chuyển từ tập hợp sang bảng đếm.
- [2248. Intersection of Multiple Arrays](#p2248): mở rộng sang nhiều mảng, đếm số mảng chứa mỗi giá trị.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p2225"></a>2225. Find Players With Zero or One Losses

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-players-with-zero-or-one-losses/) · [Lời giải 4 ngôn ngữ](../../medium/2225-find-players-with-zero-or-one-losses/)

### Bài toán hỏi gì

Mỗi trận đấu được ghi lại dưới dạng `[người thắng, người thua]`. Trong số những người đã thi đấu ít nhất một trận, trả về hai danh sách đã sắp xếp: những người chưa thua trận nào và những người thua đúng một trận.

### Cách nghĩ

- **Ngây thơ:** với mỗi người chơi, quét lại toàn bộ danh sách trận để đếm số trận thua: O(p·m), quá chậm khi có 10⁵ trận.
- **Câu hỏi đúng:** thông tin duy nhất cần về mỗi người là **số trận thua**. Đó là bài toán **đếm tần suất**, dùng bảng băm (hoặc mảng vì mã người chơi ≤ 10⁵).
- **Cái bẫy:** người chưa từng thua không bao giờ xuất hiện ở cột "người thua". Nếu chỉ đếm người thua thì sẽ quên họ. Vì vậy khi gặp người thắng cũng phải ghi nhận họ với số trận thua 0 (nếu chưa có).
- Sau khi đếm, lọc theo số trận thua bằng 0 và bằng 1 rồi sắp xếp. Nếu dùng mảng đếm theo mã, chỉ cần duyệt mã tăng dần là danh sách tự được sắp xếp.

### Kiến thức cần có trước

- Bảng băm và đếm tần suất, như [1. Two Sum](#p0001) dùng bảng băm để tra cứu.
- Sắp xếp một danh sách số nguyên.

### Ý tưởng và sơ đồ

Xử lý một trận đấu:

```mermaid
flowchart LR
    M["Trận [w, l]"] --> W{"w đã có trong bảng?"}
    W -- "Chưa" --> W0["losses[w] = 0"]
    W -- "Rồi" --> L["losses[l] += 1"]
    W0 --> L
```

Ví dụ nhỏ `[[1, 2], [2, 3], [3, 1], [1, 3]]`:

```mermaid
flowchart TD
    A["[1,2]: 1→0, 2→1"] --> B["[2,3]: 3→1"]
    B --> C["[3,1]: 1→1"]
    C --> D["[1,3]: 3→2"]
    D --> R["Bảng: 1→1, 2→1, 3→2"]
    R --> O(["Chưa thua: []<br/>Thua một trận: [1, 2]"])
```

### Các bước giải

1. Tạo bảng `losses` rỗng.
2. Với mỗi trận `[w, l]`: nếu `w` chưa có thì gán `losses[w] = 0`; tăng `losses[l]` thêm 1.
3. Lấy các người chơi có số thua bằng 0 và bằng 1.
4. Sắp xếp hai danh sách và trả về.

### Độ phức tạp

- **Thời gian:** O(m + p log p), với `m` trận và `p` người chơi khác nhau.
- **Bộ nhớ:** O(p) cho bảng đếm.

### Sau bài này bạn nên biết

- Khi chỉ cần một con số tổng hợp cho mỗi đối tượng, hãy **đếm một lần** thay vì quét lại nhiều lần.
- Cẩn thận với đối tượng "không xuất hiện ở chỗ đang đếm": phải ghi nhận cả người thắng với số đếm 0.
- Khi khoá là số nguyên nhỏ, mảng đếm thay bảng băm và cho thứ tự tăng dần miễn phí (giống sắp xếp đếm).

### Bài nâng cao gợi ý

- [997. Find the Town Judge](#p0997): đếm bậc vào và bậc ra của mỗi người, cùng mẫu đếm theo cạnh.
- [1436. Destination City](#p1436): tìm đỉnh không có cạnh đi ra, tư duy "ai không xuất hiện ở một phía".
- [347. Top K Frequent Elements](#p0347): đếm tần suất rồi chọn theo tần suất bằng heap hoặc bucket.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table, Sorting)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table, Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table, Sorting)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, Sorting)

---

## <a id="p2239"></a>2239. Find Closest Number to Zero

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/find-closest-number-to-zero/) · [Lời giải 4 ngôn ngữ](../../easy/2239-find-closest-number-to-zero/)

### Bài toán hỏi gì

Cho một mảng số nguyên, trả về phần tử gần 0 nhất. Nếu có một số âm và một số dương cách 0 bằng nhau, chọn số dương.

### Cách nghĩ

- Đây là bài **tìm cực trị** quen thuộc, chỉ khác ở **thứ tự so sánh hai tầng**: trước hết so khoảng cách tới 0 (`|x|`), nếu bằng nhau thì so giá trị, ưu tiên số lớn hơn.
- Có người sẽ sắp xếp mảng theo `(|x|, -x)` rồi lấy phần tử đầu: đúng nhưng tốn O(n log n) cho một việc chỉ cần một lượt duyệt.
- Cách tự nhiên: giữ một biến `best`, đi qua từng phần tử và thay `best` khi phần tử mới "tốt hơn" theo đúng quy tắc hai tầng.
- Bẫy nhỏ: nếu chỉ viết `|x| < |best|` thì trường hợp hòa (`-3` và `3`) sẽ giữ phần tử gặp trước, có thể là số âm. Phải xử lý rõ nhánh `|x| == |best|`.

### Kiến thức cần có trước

- Duyệt mảng tìm giá trị nhỏ nhất / lớn nhất với một biến chạy.
- Giá trị tuyệt đối.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, -1, 1]`:

```mermaid
flowchart LR
    S["best = 2"] --> A["x = -1<br/>|-1| < |2|<br/>best = -1"]
    A --> B["x = 1<br/>|1| == |-1| và 1 > -1<br/>best = 1"]
    B --> R(["Trả về 1"])
```

Quy tắc thay thế:

```mermaid
flowchart TD
    X["Phần tử x"] --> Q1{"|x| < |best|?"}
    Q1 -- "Có" --> U["best = x"]
    Q1 -- "Không" --> Q2{"|x| == |best| và x > best?"}
    Q2 -- "Có" --> U
    Q2 -- "Không" --> K["Giữ best"]
```

### Các bước giải

1. Gán `best = nums[0]`.
2. Với mỗi `x`: nếu `|x| < |best|`, hoặc `|x| == |best|` và `x > best`, thì `best = x`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi tiêu chí chọn có nhiều tầng, hãy viết rõ từng tầng; tầng "hòa thì sao" là nơi hay sai nhất.
- Tìm cực trị không cần sắp xếp: một lượt duyệt O(n) là đủ.
- Có thể gộp tiêu chí thành một khóa so sánh, ví dụ cặp `(|x|, -x)` lấy nhỏ nhất.

### Bài nâng cao gợi ý

- [16. 3Sum Closest](02-hai-con-tro.md#p0016): tìm tổng ba số gần một đích nhất, cũng là "gần nhất" nhưng cần sắp xếp và hai con trỏ.
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658): lấy k phần tử gần một giá trị nhất, với cùng quy tắc phá hòa.
- [414. Third Maximum Number](#p0414): tìm cực trị nhiều bậc trong một lượt duyệt, cẩn thận với giá trị trùng.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p2244"></a>2244. Minimum Rounds to Complete All Tasks

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-rounds-to-complete-all-tasks/) · [Lời giải 4 ngôn ngữ](../../medium/2244-minimum-rounds-to-complete-all-tasks/)

### Bài toán hỏi gì

Mỗi nhiệm vụ có một mức độ khó. Mỗi vòng ta làm xong đúng 2 hoặc 3 nhiệm vụ **cùng mức độ**. Hỏi cần ít nhất bao nhiêu vòng để làm hết, hoặc trả về `-1` nếu không thể.

### Cách nghĩ

- **Tách bài toán:** các mức độ khác nhau không ảnh hưởng nhau, nên chỉ cần biết mỗi mức có bao nhiêu nhiệm vụ. Đếm bằng bảng băm rồi giải bài con: "viết `c` thành tổng các số 2 và 3 với ít số hạng nhất".
- **Khi nào không thể?** Chỉ khi `c = 1`. Mọi `c ≥ 2` đều viết được: số chẵn là toàn 2, số lẻ ≥ 3 là một số 3 cộng toàn 2.
- **Cận dưới:** mỗi vòng xử lý tối đa 3 nhiệm vụ, nên cần ít nhất `⌈c/3⌉` vòng.
- **Đạt được cận dưới không?** Tham lam dùng nhiều số 3 nhất rồi vá phần dư:
  - dư 0: `c/3` vòng;
  - dư 2: thêm một vòng 2 nhiệm vụ, được `⌊c/3⌋ + 1`;
  - dư 1: đổi một vòng 3 thành hai vòng 2 (3 + 1 = 4 = 2 + 2), được `⌊c/3⌋ + 1`.
  Cả ba trường hợp đều bằng `⌈c/3⌉`. Vậy công thức là `(c + 2) / 3` với phép chia nguyên.
- So với cách quy hoạch động kiểu đổi tiền (giống [322. Coin Change](10-quy-hoach-dong.md#p0322) với hai đồng 2 và 3), nhận xét toán học cho công thức O(1) mỗi mức.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm.
- Phép chia làm tròn lên bằng số nguyên: `⌈a/b⌉ = (a + b - 1) / b`.
- Lập luận tham lam bằng **cận dưới + cách đạt cận**.

### Ý tưởng và sơ đồ

Ví dụ `tasks = [2,2,3,3,2,4,4,4,4,4]`: mức 2 có 3 việc, mức 3 có 2 việc, mức 4 có 5 việc.

```mermaid
flowchart LR
    T["tasks"] --> C["đếm:<br/>2 → 3, 3 → 2, 4 → 5"]
    C --> A["mức 2: ⌈3/3⌉ = 1 vòng (3)"]
    C --> B["mức 3: ⌈2/3⌉ = 1 vòng (2)"]
    C --> D["mức 4: ⌈5/3⌉ = 2 vòng (3 + 2)"]
    A --> S(["tổng 4 vòng"])
    B --> S
    D --> S
```

Quyết định cho từng số đếm `c`:

```mermaid
flowchart TD
    Q{"c == 1?"} -- "Có" --> X(["trả về -1"])
    Q -- "Không" --> R{"c mod 3"}
    R -- "0" --> R0["c/3 vòng ba"]
    R -- "1" --> R1["(c-4)/3 vòng ba + 2 vòng hai"]
    R -- "2" --> R2["(c-2)/3 vòng ba + 1 vòng hai"]
    R0 --> F(["luôn bằng ⌈c/3⌉"])
    R1 --> F
    R2 --> F
```

### Các bước giải

1. Đếm số nhiệm vụ của từng mức độ.
2. Với mỗi số đếm `c`: nếu `c == 1` trả về `-1`, ngược lại cộng `(c + 2) / 3` vào đáp án.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n) để đếm và cộng.
- **Bộ nhớ:** O(d) với d là số mức độ khác nhau.

### Sau bài này bạn nên biết

- Khi các nhóm độc lập, hãy **đếm trước rồi giải từng nhóm**.
- Chứng minh tham lam gọn nhất là: chỉ ra cận dưới và chỉ ra cách đạt cận đó.
- Bài toán biểu diễn số bằng các "đồng xu" nhỏ đôi khi có công thức đóng, không cần DP.
- Cẩn thận trường hợp không biểu diễn được (ở đây là `c = 1`).

### Bài nâng cao gợi ý

- [322. Coin Change](10-quy-hoach-dong.md#p0322): dạng tổng quát, phải dùng quy hoạch động khi mệnh giá tuỳ ý.
- [1953. Maximum Number of Weeks for Which You Can Work](11-tham-lam.md#p1953): lập luận cận trên/dưới trên số đếm của từng nhóm.
- [2007. Find Original Array From Doubled Array](#p2007): đếm tần suất rồi ghép cặp tham lam.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Greedy, Hash Table)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Counting, Greedy, Hash Table)
- [1090. Largest Values From Labels](#p1090) (Array, Counting, Greedy, Hash Table)
- [1481. Least Number of Unique Integers after K Removals](#p1481) (Array, Counting, Greedy, Hash Table)
- [1775. Equal Sum Arrays With Minimum Number of Operations](11-tham-lam.md#p1775) (Array, Counting, Greedy, Hash Table)
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131) (Array, Counting, Greedy, Hash Table)

---

## <a id="p2248"></a>2248. Intersection of Multiple Arrays

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/intersection-of-multiple-arrays/) · [Lời giải 4 ngôn ngữ](../../easy/2248-intersection-of-multiple-arrays/)

### Bài toán hỏi gì

Cho nhiều mảng số nguyên dương, mỗi mảng không có phần tử lặp. Liệt kê theo thứ tự tăng dần các giá trị có mặt trong **tất cả** các mảng.

### Cách nghĩ

- **Cách thẳng:** lấy tập của mảng đầu, lần lượt giao với tập của các mảng sau, cuối cùng sắp xếp. Đúng và đủ nhanh, nhưng cần sắp xếp ở bước cuối.
- **Nhận xét then chốt:** vì trong một mảng không có giá trị lặp, mỗi mảng góp **nhiều nhất 1** lần đếm cho một giá trị. Vậy giá trị nằm trong mọi mảng **khi và chỉ khi** số lần đếm của nó bằng số mảng.
- **Tận dụng miền giá trị nhỏ:** giá trị chỉ từ 1 đến 1000, nên dùng **mảng đếm** thay cho bảng băm. Duyệt mảng đếm từ nhỏ đến lớn thì kết quả tự nhiên đã được sắp xếp, không cần bước sort.
- Nếu đề cho phép lặp trong một mảng, ta phải khử trùng trước (dùng tập) để mỗi mảng chỉ đếm một lần.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng hoặc bảng băm.
- Giao hai tập hợp, như [349. Intersection of Two Arrays](#p0349).
- Ý tưởng counting sort: duyệt mảng đếm theo thứ tự cho ra dãy đã sắp.

### Ý tưởng và sơ đồ

Ví dụ `[[3,1,2,4,5], [1,2,3,4], [3,4,5,6]]` (3 mảng):

```mermaid
flowchart LR
    A["mảng 1: 3 1 2 4 5"] --> C["bảng đếm<br/>1:2 2:2 3:3 4:3 5:2 6:1"]
    B["mảng 2: 1 2 3 4"] --> C
    D["mảng 3: 3 4 5 6"] --> C
    C --> F["giữ giá trị có đếm = 3"]
    F --> R(["[3, 4]"])
```

```mermaid
flowchart TD
    S["duyệt v = 0..1000"] --> Q{"count[v] == số mảng?"}
    Q -- "Có" --> P["thêm v vào kết quả"]
    Q -- "Không" --> N["bỏ qua"]
    P --> S
    N --> S
```

### Các bước giải

1. Tạo mảng đếm kích thước 1001.
2. Với mỗi phần tử của mỗi mảng, tăng bộ đếm tương ứng.
3. Duyệt `v` từ nhỏ đến lớn, thêm `v` khi `count[v]` bằng số mảng.

### Độ phức tạp

- **Thời gian:** O(N + V), N là tổng số phần tử, V = 1001.
- **Bộ nhớ:** O(V) cho mảng đếm.

### Sau bài này bạn nên biết

- "Có mặt trong mọi nhóm" = "đếm bằng số nhóm", **với điều kiện** mỗi nhóm không lặp.
- Khi miền giá trị nhỏ, mảng đếm vừa nhanh hơn bảng băm vừa cho thứ tự sắp xếp miễn phí.
- Đọc kỹ giả thiết "phần tử phân biệt"; thiếu nó thì phải khử trùng trước khi đếm.

### Bài nâng cao gợi ý

- [349. Intersection of Two Arrays](#p0349): giao hai mảng bằng tập hợp.
- [350. Intersection of Two Arrays II](#p0350): giao có tính số lần lặp.
- [2032. Two Out of Three](#p2032): đếm số mảng chứa mỗi giá trị, ngưỡng là 2 thay vì tất cả.
- [2215. Find the Difference of Two Arrays](#p2215): phép hiệu tập hợp thay cho giao.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table, Sorting)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table, Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table, Sorting)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, Sorting)

---

## <a id="p2260"></a>2260. Minimum Consecutive Cards to Pick Up

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/) · [Lời giải 4 ngôn ngữ](../../medium/2260-minimum-consecutive-cards-to-pick-up/)

### Bài toán hỏi gì

Cho dãy lá bài, mỗi lá có một giá trị. Cần nhặt một đoạn lá liên tiếp sao cho trong đó có hai lá cùng giá trị; tìm độ dài ngắn nhất của đoạn như vậy, hoặc `-1` nếu không có giá trị nào lặp lại.

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn `[i, j]` và kiểm tra có lặp không: O(n²) đoạn, quá chậm với n tới 10^5.
- **Quan sát 1:** đoạn ngắn nhất chắc chắn **bắt đầu và kết thúc bằng cặp lá trùng nhau**: phần nào thừa ở hai đầu đều có thể bỏ đi.
- **Quan sát 2:** với một cặp ngắn nhất, giữa hai lá không thể có lá nào cùng giá trị nữa (nếu có thì đã có cặp ngắn hơn). Vậy với mỗi lá chỉ cần ghép với **lá cùng giá trị gần nhất phía trước**.
- Câu hỏi "lá cùng giá trị gần nhất phía trước nằm ở đâu" là câu hỏi tra cứu: dùng **bảng băm** lưu chỉ số gần nhất của từng giá trị. Một lượt duyệt là đủ.
- Bài được gắn thẻ cửa sổ trượt; cửa sổ trượt cũng giải được (co cửa sổ khi có lặp), nhưng bảng băm "lần cuối gặp" gọn hơn.

### Kiến thức cần có trước

- Bảng băm: thêm và tra cứu trung bình O(1), xem [1. Two Sum](#p0001).
- Ý tưởng "lần cuối gặp" như trong [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003).

### Ý tưởng và sơ đồ

Lần vết với `cards = [3, 4, 2, 3, 4, 7]`:

```mermaid
flowchart LR
    A["i = 0, lá 3<br/>last = {3: 0}"] --> B["i = 1, lá 4<br/>last = {3: 0, 4: 1}"]
    B --> C["i = 2, lá 2<br/>thêm 2: 2"]
    C --> D["i = 3, lá 3<br/>đã gặp ở 0<br/>độ dài 4"]
    D --> E["i = 4, lá 4<br/>đã gặp ở 1<br/>độ dài 4"]
    E --> F["i = 5, lá 7<br/>chưa gặp"]
    F --> R(["Đáp án 4"])
```

Quy tắc ở mỗi bước:

```mermaid
flowchart TD
    X["Lá v tại chỉ số i"] --> Q{"v có trong last?"}
    Q -- "Có" --> U["best = min(best, i - last[v] + 1)"]
    Q -- "Không" --> S["Bỏ qua"]
    U --> W["last[v] = i"]
    S --> W
```

Lưu ý phải **ghi đè** `last[v] = i` sau khi so sánh, để lần sau ghép với lá gần nhất chứ không phải lá xa nhất.

### Các bước giải

1. Tạo bảng băm `last` rỗng và `best = n + 1`.
2. Duyệt từng lá `v` tại `i`; nếu `v` đã có trong `last`, cập nhật `best` bằng `i - last[v] + 1`.
3. Gán `last[v] = i`.
4. Trả về `best` nếu đã cập nhật, ngược lại `-1`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi lá xử lý một lần.
- **Bộ nhớ:** O(n) cho bảng băm trong trường hợp mọi giá trị khác nhau.

### Sau bài này bạn nên biết

- Bài "khoảng cách ngắn nhất giữa hai phần tử bằng nhau" luôn quy về **ghép với lần xuất hiện gần nhất trước đó**.
- Bảng băm "giá trị → chỉ số cuối" là công cụ đa năng, dùng lại trong rất nhiều bài về đoạn con.
- Độ dài đoạn tính cả hai đầu: `i - j + 1`, cẩn thận lệch một.

### Bài nâng cao gợi ý

- [219. Contains Duplicate II](#p0219): hỏi có cặp trùng cách nhau không quá k, cùng bảng "lần cuối gặp".
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): đoạn dài nhất không lặp, mặt đối ngẫu của bài này, giải bằng cửa sổ trượt.
- [1695. Maximum Erasure Value](03-cua-so-truot.md#p1695): đoạn không lặp có tổng lớn nhất, cửa sổ trượt với bảng băm.

### Bài liên quan (cùng tag)

- [219. Contains Duplicate II](#p0219) (Array, Hash Table, Sliding Window)
- [480. Sliding Window Median](03-cua-so-truot.md#p0480) (Array, Hash Table, Sliding Window)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Hash Table, Sliding Window)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Hash Table, Sliding Window)
- [904. Fruit Into Baskets](03-cua-so-truot.md#p0904) (Array, Hash Table, Sliding Window)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Sliding Window)

---

## <a id="p2273"></a>2273. Find Resultant Array After Removing Anagrams

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/) · [Lời giải 4 ngôn ngữ](../../easy/2273-find-resultant-array-after-removing-anagrams/)

### Bài toán hỏi gì

Lặp lại việc xóa một từ nếu nó là đảo chữ (anagram) của từ đứng ngay trước nó, cho tới khi không còn cặp kề nhau nào như vậy, rồi trả về danh sách còn lại.

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như mô tả: tìm một cặp kề nhau là đảo chữ, xóa, rồi quét lại từ đầu. Mỗi lần xóa tốn O(n), có thể tới O(n²) lần so sánh.
- **Câu hỏi then chốt:** thứ tự xóa có ảnh hưởng tới kết quả không? Không. Quan hệ "là đảo chữ của nhau" có tính **bắc cầu**: nếu `x ~ y` và `y ~ z` thì `x ~ z`. Vì vậy một dãy liên tiếp các từ đôi một là đảo chữ luôn co lại còn **từ đầu tiên** của dãy, dù xóa theo thứ tự nào.
- Từ đó chỉ cần một lượt quét: giữ một từ khi nó **không** phải đảo chữ của từ được giữ gần nhất.
- Kiểm tra đảo chữ: hai từ là đảo chữ khi chuỗi chữ cái đã sắp xếp của chúng bằng nhau, nên dùng chuỗi sắp xếp làm "khóa".

### Kiến thức cần có trước

- Định nghĩa đảo chữ và cách kiểm tra bằng sắp xếp hoặc đếm tần suất: [242. Valid Anagram](#p0242).
- Ý tưởng chuẩn hóa một từ thành khóa, như trong [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

Với `["abba", "baba", "bbaa", "cd", "cd"]`:

```mermaid
flowchart LR
    W1["'abba'<br/>khóa 'aabb'<br/>giữ"] --> W2["'baba'<br/>khóa 'aabb'<br/>trùng: bỏ"]
    W2 --> W3["'bbaa'<br/>khóa 'aabb'<br/>trùng: bỏ"]
    W3 --> W4["'cd'<br/>khóa 'cd'<br/>khác: giữ"]
    W4 --> W5["'cd'<br/>khóa 'cd'<br/>trùng: bỏ"]
    W5 --> R(["['abba', 'cd']"])
```

Quyết định cho mỗi từ chỉ phụ thuộc vào khóa của từ được giữ gần nhất:

```mermaid
flowchart TD
    A["Lấy từ w, tính key = sắp xếp chữ cái của w"] --> Q{"key == khóa của từ giữ gần nhất?"}
    Q -- "Có" --> D["Bỏ w"]
    Q -- "Không" --> K["Giữ w, cập nhật khóa"]
```

Chú ý: so sánh với từ **được giữ** gần nhất, không phải từ đứng trước trong mảng gốc. Ở đây hai cách cho cùng kết quả nhờ tính bắc cầu, nhưng tư duy theo "từ được giữ" khớp với quá trình xóa.

### Các bước giải

1. Tạo danh sách kết quả rỗng, `prevKey = null`.
2. Với mỗi từ `w`: tính `key` là chuỗi chữ cái của `w` đã sắp xếp.
3. Nếu `key != prevKey`: thêm `w` vào kết quả và đặt `prevKey = key`.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n · L log L) với `n` từ, mỗi từ dài tối đa `L`.
- **Bộ nhớ:** O(L) ngoài phần kết quả.

### Sau bài này bạn nên biết

- Trước khi mô phỏng một quá trình "lặp đến khi ổn định", hãy hỏi kết quả có phụ thuộc thứ tự không; thường có một lượt quét đơn giản thay thế.
- Quan hệ tương đương (phản xạ, đối xứng, bắc cầu) cho phép gộp cả nhóm liên tiếp về một đại diện.
- Khóa sắp xếp là cách gọn nhất để so đảo chữ; với từ dài, đếm 26 tần suất nhanh hơn.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom nhóm đảo chữ bằng cùng ý tưởng khóa chuẩn hóa.
- [438. Find All Anagrams in a String](03-cua-so-truot.md#p0438): tìm đảo chữ bằng cửa sổ trượt với bảng tần suất.
- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): xóa các cặp kề nhau, nhưng việc xóa làm lộ ra cặp mới nên cần ngăn xếp.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, String)
- [692. Top K Frequent Words](#p0692) (Array, Hash Table, Sorting, String)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, Sorting, String)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Hash Table, Sorting, String)
- [792. Number of Matching Subsequences](#p0792) (Array, Hash Table, Sorting, String)

---

## <a id="p2283"></a>2283. Check if Number Has Equal Digit Count and Digit Value

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/) · [Lời giải 4 ngôn ngữ](../../easy/2283-check-if-number-has-equal-digit-count-and-digit-value/)

### Bài toán hỏi gì

Cho một chuỗi chữ số. Kiểm tra xem với mọi vị trí `i`, chữ số đứng ở vị trí đó có đúng bằng số lần chữ số `i` xuất hiện trong cả chuỗi hay không (một kiểu chuỗi "tự mô tả").

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí `i`, đếm lại số lần chữ số `i` xuất hiện bằng cách duyệt cả chuỗi: O(n²). Chuỗi ngắn (tối đa 10 ký tự) nên vẫn chạy được, nhưng có cách gọn hơn.
- **Quan sát:** câu hỏi "chữ số `d` xuất hiện bao nhiêu lần" được hỏi lặp lại cho nhiều `d`. Đếm **một lần cho tất cả** bằng mảng tần suất 10 ô, rồi mỗi câu hỏi chỉ còn là tra mảng O(1).
- Chỉ các vị trí `0..n-1` cần kiểm tra. Chữ số lớn hơn hoặc bằng `n` không có vị trí riêng để "khai báo", nhưng nếu nó xuất hiện thì vẫn làm tăng tổng số đếm, và sẽ khiến một vị trí nào đó không khớp; phép so sánh theo vị trí đã tự bắt được điều này.
- Một nhận xét thú vị: tổng các chữ số của chuỗi hợp lệ phải bằng `n` (vì tổng tần suất bằng độ dài). Có thể dùng để loại sớm, nhưng không cần thiết.

### Kiến thức cần có trước

- Mảng đếm tần suất cho bảng chữ cái nhỏ (ở đây 10 chữ số).
- Chuyển ký tự chữ số thành số: `c - '0'`.

### Ý tưởng và sơ đồ

Ví dụ `num = "1210"`:

```mermaid
flowchart LR
    A["Đếm tần suất<br/>0:1, 1:2, 2:1, 3:0"] --> B["i=0: num[0]=1, freq[0]=1 ✓"]
    B --> C["i=1: num[1]=2, freq[1]=2 ✓"]
    C --> D["i=2: num[2]=1, freq[2]=1 ✓"]
    D --> E["i=3: num[3]=0, freq[3]=0 ✓"]
    E --> R(["true"])
```

Ví dụ `num = "030"`: tần suất `0:2, 3:1`; ngay ở `i = 0` ta có `num[0] = 0` nhưng `freq[0] = 2`, nên trả về `false`.

```mermaid
flowchart TD
    X["Vị trí i"] --> Q{"freq[i] == num[i]?"}
    Q -- "Có" --> N["Sang i + 1"]
    Q -- "Không" --> F(["false"])
    N --> DONE{"Hết chuỗi?"}
    DONE -- "Chưa" --> X
    DONE -- "Rồi" --> T(["true"])
```

### Các bước giải

1. Tạo mảng `freq` 10 phần tử, duyệt chuỗi để đếm mỗi chữ số.
2. Với mỗi vị trí `i`, nếu `freq[i]` khác chữ số `num[i]` thì trả về `false`.
3. Trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt chuỗi.
- **Bộ nhớ:** O(1), mảng cố định 10 ô.

### Sau bài này bạn nên biết

- Khi cần trả lời "xuất hiện bao nhiêu lần" cho nhiều giá trị, hãy **đếm trước một lần** bằng mảng tần suất.
- Với bảng ký tự nhỏ và cố định, mảng nhanh và gọn hơn bảng băm.
- Phân biệt rõ hai vai trò của một chữ số trong bài: làm **chỉ số** và làm **giá trị đếm**.

### Bài nâng cao gợi ý

- [1207. Unique Number of Occurrences](#p1207): đếm tần suất rồi kiểm tra tính chất trên các tần suất.
- [383. Ransom Note](#p0383): so sánh hai mảng tần suất.
- [2287. Rearrange Characters to Make Target String](#p2287): dùng mảng tần suất để tính số lần ghép được.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p2284"></a>2284. Sender With Largest Word Count

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/sender-with-largest-word-count/) · [Lời giải 4 ngôn ngữ](../../medium/2284-sender-with-largest-word-count/)

### Bài toán hỏi gì

Có danh sách tin nhắn và tên người gửi tương ứng. Tìm người gửi có tổng số từ nhiều nhất trong các tin nhắn của mình; nếu hoà, chọn tên lớn nhất theo thứ tự ký tự thuần tuý (chữ hoa luôn đứng trước chữ thường).

### Cách nghĩ

- Đây là bài **gom nhóm và cộng dồn**: khoá là tên người gửi, giá trị là tổng số từ. Bảng băm là công cụ tự nhiên.
- **Đếm từ không cần tách chuỗi:** các từ cách nhau đúng một dấu cách và không có dấu cách thừa ở đầu hay cuối, nên `số từ = số dấu cách + 1`. Tránh `split` giúp không tạo mảng tạm.
- Sau khi cộng dồn, duyệt bảng băm để chọn người tốt nhất theo cặp khoá (số từ, tên): số từ lớn hơn thì thắng, bằng nhau thì tên lớn hơn thắng.
- **Cái bẫy là phép so sánh chuỗi:** đề yêu cầu so sánh theo mã ký tự (`'A' < 'Z' < 'a'`). Python, JS/TS so sánh chuỗi theo mã ký tự sẵn. Còn C# `string.Compare` mặc định dùng quy tắc văn hoá (culture), sắp `"alice"` trước `"Alice"`, dẫn tới sai; phải dùng `string.CompareOrdinal`.
- Không cần sắp xếp; một lượt duyệt chọn max là đủ.

### Kiến thức cần có trước

- Bảng băm đếm/cộng dồn theo khoá.
- So sánh chuỗi theo thứ tự từ điển và sự khác nhau giữa so sánh theo mã ký tự với so sánh theo ngôn ngữ.

### Ý tưởng và sơ đồ

Ví dụ tự đặt: An gửi `"hi there"` và `"ok"`, Binh gửi `"good morning all"`.

```mermaid
flowchart LR
    M1["'hi there' (An)<br/>1 dấu cách → 2 từ"] --> H["Bảng băm<br/>An: 3<br/>Binh: 3"]
    M2["'ok' (An)<br/>0 dấu cách → 1 từ"] --> H
    M3["'good morning all' (Binh)<br/>2 dấu cách → 3 từ"] --> H
    H --> T{"Hoà 3 - 3<br/>so 'Binh' với 'An'"}
    T --> R(["'B' > 'A': chọn Binh"])
```

Quy tắc chọn khi duyệt bảng băm:

```mermaid
flowchart TD
    X["Ứng viên (tên, số từ)"] --> Q1{"Số từ > tốt nhất?"}
    Q1 -- "Có" --> U["Cập nhật tốt nhất"]
    Q1 -- "Không" --> Q2{"Số từ bằng nhau<br/>và tên lớn hơn (so mã ký tự)?"}
    Q2 -- "Có" --> U
    Q2 -- "Không" --> K["Giữ nguyên"]
```

### Các bước giải

1. Với mỗi tin nhắn, đếm số dấu cách, cộng `dấu cách + 1` vào tổng của người gửi trong bảng băm.
2. Duyệt bảng băm, giữ người có số từ lớn nhất; khi bằng nhau, giữ tên lớn hơn theo mã ký tự.
3. Trả về tên đó.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các tin nhắn + số người gửi × độ dài tên).
- **Bộ nhớ:** O(số người gửi khác nhau).

### Sau bài này bạn nên biết

- Đếm từ trong chuỗi có định dạng chuẩn bằng cách đếm dấu phân cách, không cần tách.
- Chọn max theo **khoá kép** (tiêu chí chính, tiêu chí phụ) trong một lượt duyệt.
- So sánh chuỗi phụ thuộc ngôn ngữ lập trình: trong C# dùng `CompareOrdinal` khi đề nói thứ tự theo mã ký tự.

### Bài nâng cao gợi ý

- [692. Top K Frequent Words](#p0692): đếm tần suất rồi chọn k phần tử với quy tắc hoà theo thứ tự từ điển.
- [819. Most Common Word](#p0819): đếm từ trong văn bản có dấu câu, phải chuẩn hoá trước khi đếm.
- [2085. Count Common Words With One Occurrence](#p2085): hai bảng băm đếm từ và so sánh.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Array, Counting, Hash Table, String)
- [819. Most Common Word](#p0819) (Array, Counting, Hash Table, String)
- [1160. Find Words That Can Be Formed by Characters](#p1160) (Array, Counting, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Counting, Hash Table, String)
- [1366. Rank Teams by Votes](#p1366) (Array, Counting, Hash Table, String)

---

## <a id="p2287"></a>2287. Rearrange Characters to Make Target String

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/rearrange-characters-to-make-target-string/) · [Lời giải 4 ngôn ngữ](../../easy/2287-rearrange-characters-to-make-target-string/)

### Bài toán hỏi gì

Có một kho chữ cái là xâu `s`; mỗi chữ chỉ dùng được một lần. Hỏi ghép được nhiều nhất bao nhiêu bản sao **đầy đủ** của từ `target`.

### Cách nghĩ

- **Ngây thơ:** lặp lại việc "cắt" từng chữ của `target` ra khỏi `s` cho tới khi thiếu chữ. Đúng, nhưng mỗi lần cắt phải tìm và xoá trong xâu, rất vụng.
- **Quan sát:** thứ tự các chữ không quan trọng, xâu chỉ còn là một **túi chữ cái**. Ta chỉ cần biết mỗi chữ có bao nhiêu.
- Nếu `target` dùng chữ `c` đúng `k` lần, thì riêng chữ `c` đủ cho `have[c] // k` bản. Một bản cần **mọi** chữ của `target`, nên số bản bị giới hạn bởi chữ "khan hiếm" nhất: lấy **min** của các tỉ lệ đó.
- Đây là mẫu "nút thắt cổ chai" rất hay gặp: tài nguyên nhiều loại, mỗi sản phẩm tiêu một lượng cố định từng loại, số sản phẩm là min của các thương.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử hoặc bảng băm, như ở [383. Ransom Note](#p0383).
- Phép chia lấy phần nguyên.

### Ý tưởng và sơ đồ

Ví dụ `s = "ilovecodingonleetcode"`, `target = "code"`. Mỗi chữ của `target` cho một "trần" riêng, và đáp án là trần thấp nhất:

```mermaid
flowchart LR
    C["c: có 2, cần 1<br/>→ 2 bản"] --> M{"min"}
    O["o: có 4, cần 1<br/>→ 4 bản"] --> M
    D["d: có 2, cần 1<br/>→ 2 bản"] --> M
    E["e: có 4, cần 1<br/>→ 4 bản"] --> M
    M --> R(["Đáp án: 2"])
```

Khi `target` lặp chữ (ví dụ `"aaaaa"`), mẫu số không còn là 1: có 6 chữ `a` mà mỗi bản cần 5 thì chỉ được `6 // 5 = 1` bản.

### Các bước giải

1. Đếm số lần xuất hiện của từng chữ trong `s` (`have`) và trong `target` (`need`).
2. Với mỗi chữ `c` có `need[c] > 0`, tính `have[c] // need[c]`.
3. Trả về giá trị nhỏ nhất (bằng 0 nếu `s` thiếu hẳn một chữ nào đó).

### Độ phức tạp

- **Thời gian:** O(|s| + |target|): hai lượt đếm và một vòng 26 chữ.
- **Bộ nhớ:** O(1): hai mảng 26 bộ đếm.

### Sau bài này bạn nên biết

- Khi thứ tự không quan trọng, hãy chuyển xâu thành **bảng tần suất**; bài toán thường trở nên tầm thường.
- Mẫu "min của các thương" để đếm số sản phẩm làm được từ nhiều loại nguyên liệu.
- Nhớ chia cho `need[c]`, không phải chỉ so sánh `have[c]` với `need[c]`: lỗi hay gặp khi `target` có chữ lặp.
- Chỉ xét các chữ **có trong `target`**; chữ thừa của `s` không ảnh hưởng.

### Bài nâng cao gợi ý

- [1189. Maximum Number of Balloons](#p1189): đúng mẫu này với từ cố định "balloon" (có chữ lặp).
- [383. Ransom Note](#p0383): câu hỏi có/không thay vì đếm số bản.
- [1160. Find Words That Can Be Formed by Characters](#p1160): so bảng tần suất cho nhiều từ.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p2295"></a>2295. Replace Elements in an Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/replace-elements-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/2295-replace-elements-in-an-array/)

### Bài toán hỏi gì

Một mảng gồm các số đôi một khác nhau nhận một danh sách thao tác, mỗi thao tác nói "thay giá trị `a` (đang có trong mảng) bằng giá trị `b` (chưa có)". Trả về mảng sau khi thực hiện hết.

### Cách nghĩ

- **Ngây thơ:** với mỗi thao tác, quét mảng tìm `a` rồi thay. Mỗi lần tìm O(n), tổng O(n·m), quá chậm khi cả hai cỡ 10⁵.
- **Câu hỏi đúng:** điều tốn kém là *"giá trị `a` đang nằm ở đâu?"*. Câu hỏi "giá trị này ở vị trí nào" là dấu hiệu của **bảng băm giá trị → chỉ số**.
- Điều kiện quan trọng làm cách này đúng: tại mọi thời điểm các giá trị **đôi một khác nhau** (đề đảm bảo `b` chưa có mặt), nên mỗi giá trị ứng với đúng một chỉ số, bảng băm không bao giờ bị "đè".
- Mỗi thao tác chỉ dời một mục trong bảng băm: xoá khoá `a`, ghi `b` vào cùng chỉ số, thêm khoá `b`.

### Kiến thức cần có trước

- Bảng băm: thêm, tra, xoá trung bình O(1).
- Ý tưởng "chỉ mục ngược" (reverse index) đã gặp ở [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 4, 6]`, thao tác `[[1,3],[4,7],[6,1]]`:

```mermaid
flowchart TD
    A["nums = [1, 2, 4, 6]<br/>where = {1:0, 2:1, 4:2, 6:3}"] --> B["(1 → 3): i = 0<br/>nums = [3, 2, 4, 6]<br/>where = {3:0, 2:1, 4:2, 6:3}"]
    B --> C["(4 → 7): i = 2<br/>nums = [3, 2, 7, 6]"]
    C --> D["(6 → 1): i = 3<br/>nums = [3, 2, 7, 1]<br/>(giá trị 1 được dùng lại, hợp lệ vì đã bị thay trước đó)"]
    D --> R(["[3, 2, 7, 1]"])
```

Một thao tác:

```mermaid
flowchart LR
    O["Thao tác (a, b)"] --> L["i = where[a]"]
    L --> D["Xoá khoá a"]
    D --> S["nums[i] = b"]
    S --> P["where[b] = i"]
```

### Các bước giải

1. Sao chép `nums` và dựng `where[giá trị] = chỉ số`.
2. Với mỗi thao tác `(a, b)`: `i = where[a]`; xoá `a` khỏi bảng; `nums[i] = b`; `where[b] = i`.
3. Trả về mảng.

### Độ phức tạp

- **Thời gian:** O(n + m) trung bình, với n phần tử và m thao tác.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Khi phải tìm "vị trí của một giá trị" lặp đi lặp lại, hãy duy trì **bảng băm giá trị → chỉ số** song song với mảng.
- Cách này dựa vào tính **duy nhất** của giá trị; nếu giá trị có thể trùng, cần bảng băm giá trị → tập chỉ số.
- Phải **xoá** khoá cũ: một giá trị đã bị thay có thể xuất hiện lại ở thao tác sau (ví dụ trên, giá trị 1).
- Một cách khác: xử lý thao tác **từ cuối lên** để biết mỗi giá trị ban đầu cuối cùng biến thành gì; thú vị nhưng không cần thiết ở đây.

### Bài nâng cao gợi ý

- [1. Two Sum](#p0001): bảng băm giá trị → chỉ số ở dạng đơn giản nhất.
- [2349. Design a Number Container System](15-thiet-ke-cau-truc-du-lieu.md#p2349): chỉ số ↔ giá trị hai chiều, giá trị được phép trùng.
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380): bảng băm giá trị → chỉ số kết hợp mảng để xoá O(1).

### Bài liên quan (cùng tag)

- [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874) (Array, Hash Table, Simulation)
- [1275. Find Winner on a Tic Tac Toe Game](12-ma-tran-khoang-mo-phong.md#p1275) (Array, Hash Table, Simulation)
- [1562. Find Latest Group of Size M](12-ma-tran-khoang-mo-phong.md#p1562) (Array, Hash Table, Simulation)
- [1719. Number Of Ways To Reconstruct A Tree](14-do-thi-bfs-dfs.md#p1719) (Array, Hash Table, Simulation)
- [2043. Simple Bank System](15-thiet-ke-cau-truc-du-lieu.md#p2043) (Array, Hash Table, Simulation)
- [2154. Keep Multiplying Found Values by Two](#p2154) (Array, Hash Table, Simulation)

---

## <a id="p2306"></a>2306. Naming a Company

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Bit Manipulation, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/naming-a-company/) · [Lời giải 4 ngôn ngữ](../../hard/2306-naming-a-company/)

### Bài toán hỏi gì

Cho danh sách các từ khác nhau. Một cặp có thứ tự gồm hai từ là "tên hợp lệ" nếu sau khi **đổi chữ cái đầu** của hai từ cho nhau, cả hai từ mới đều **không** có trong danh sách. Đếm số cặp như vậy.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp từ, đổi chữ đầu, tra hai từ mới trong tập hợp: O(n²) cặp với n cỡ 5·10⁴, tức khoảng 2,5 tỉ phép thử. Quá chậm.
- **Tách từ thành hai phần:** chữ cái đầu và **phần đuôi** (phần còn lại). Đổi chữ đầu thực chất là ghép đuôi của từ này với chữ đầu của từ kia. Hai từ cùng chữ đầu thì đổi xong vẫn y nguyên, nên luôn không hợp lệ.
- **Gom nhóm theo chữ đầu:** `A` = tập đuôi của các từ bắt đầu bằng chữ `a`, `B` = tập đuôi của các từ bắt đầu bằng `b`. Một đuôi `s` trong `A` sau khi đổi sẽ thành `b + s`; từ này đã tồn tại **khi và chỉ khi** `s` cũng nằm trong `B`.
- **Câu hỏi then chốt:** vậy với hai chữ `a ≠ b`, đuôi nào "dùng được"? Chính là các đuôi **không chung** giữa hai nhóm. Một đuôi chung làm hỏng mọi cặp chứa nó; còn mọi đuôi riêng của `A` ghép với mọi đuôi riêng của `B` đều hợp lệ. Số cặp có thứ tự là `2 · (|A| − chung) · (|B| − chung)`.
- **Từ n² xuống 26²:** thay vì xét từng cặp từ, ta chỉ xét từng **cặp chữ cái** (325 cặp) và tính phần giao của hai tập. Đây là sức mạnh của việc **đếm theo nhóm** thay vì liệt kê từng phần tử.

### Kiến thức cần có trước

- Tập hợp (hash set) và phép giao.
- Gom nhóm bằng khóa, như trong [49. Group Anagrams](#p0049).
- Nguyên lý nhân khi đếm: số cặp giữa hai tập độc lập là tích kích thước.

### Ý tưởng và sơ đồ

Ví dụ `["coffee", "donuts", "time", "toffee"]`: nhóm `c = {offee}`, `d = {onuts}`, `t = {ime, offee}`.

```mermaid
flowchart TD
    W["Các từ"] --> G["Nhóm theo chữ đầu<br/>c: {offee}<br/>d: {onuts}<br/>t: {ime, offee}"]
    G --> P1["c–d: chung 0<br/>2·1·1 = 2"]
    G --> P2["c–t: chung 1 (offee)<br/>2·0·1 = 0"]
    G --> P3["d–t: chung 0<br/>2·1·2 = 4"]
    P1 --> S(["Tổng 6"])
    P2 --> S
    P3 --> S
```

Vì sao đuôi chung bị loại: đuôi `offee` có ở cả nhóm `c` và `t`.

```mermaid
flowchart LR
    X["coffee ↔ time"] --> Y["toffee, cime"]
    Y --> Z{"toffee đã có<br/>trong danh sách?"}
    Z -- "Có" --> N(["Không hợp lệ"])
```

### Các bước giải

1. Tạo 26 tập hợp; với mỗi từ, thêm phần đuôi vào tập của chữ cái đầu.
2. Với mỗi cặp chữ `a < b` mà cả hai tập khác rỗng: đếm số đuôi chung `common`.
3. Cộng `2 · (|A| − common) · (|B| − common)` vào kết quả (nhân 2 vì cặp có thứ tự).
4. Trả về tổng (dùng số nguyên 64 bit).

### Độ phức tạp

- **Thời gian:** O(26 · n · L) trong trường hợp xấu nhất: mỗi đuôi được so với tối đa 25 nhóm khác, mỗi lần băm chuỗi dài tối đa `L`.
- **Bộ nhớ:** O(n · L) cho các tập đuôi.

### Sau bài này bạn nên biết

- Khi thao tác chỉ chạm vào **một phần nhỏ** của đối tượng (ở đây là chữ cái đầu), hãy tách phần đó ra làm khóa và gom nhóm.
- **Đếm theo nhóm thay vì theo cặp phần tử:** nếu điều kiện chỉ phụ thuộc vào nhóm và một phép giao, tích kích thước cho ngay số cặp.
- Kết quả có thể vượt 2³¹, dùng `long` trong C#.
- Cẩn thận "cặp có thứ tự" so với "cặp không thứ tự": thiếu hệ số 2 là lỗi rất phổ biến.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): gom nhóm chuỗi theo một khóa chuẩn hóa, nền tảng của kỹ thuật ở đây.
- [318. Maximum Product of Word Lengths](05-toan-va-bit.md#p0318): xét cặp từ theo tập chữ cái, dùng bitmask để kiểm tra giao nhanh.
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131): ghép cặp từ dựa trên đếm theo nhóm.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Hash Table, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Bit Manipulation, Hash Table, String)
- [1178. Number of Valid Words for Each Puzzle](05-toan-va-bit.md#p1178) (Array, Bit Manipulation, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Hash Table, String)
- [1684. Count the Number of Consistent Strings](#p1684) (Array, Bit Manipulation, Hash Table, String)
- [2135. Count Words Obtained After Adding a Letter](05-toan-va-bit.md#p2135) (Array, Bit Manipulation, Hash Table, String)

---

## <a id="p2341"></a>2341. Maximum Number of Pairs in Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-pairs-in-array/) · [Lời giải 4 ngôn ngữ](../../easy/2341-maximum-number-of-pairs-in-array/)

### Bài toán hỏi gì

Lặp lại việc rút ra hai số bằng nhau khỏi mảng cho tới khi không rút được nữa. Trả về số cặp đã rút và số phần tử còn lại.

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như đề: tìm hai số bằng nhau, xoá, lặp lại. Mỗi lần tìm tốn O(n²) hoặc O(n), cả quá trình chậm và rườm rà.
- **Câu hỏi đúng:** thứ tự rút có ảnh hưởng không? Không. Một cặp chỉ gồm hai số **cùng giá trị**, nên các giá trị khác nhau hoàn toàn độc lập.
- Một giá trị xuất hiện `c` lần thì ghép được đúng `c / 2` cặp (chia lấy phần nguyên), còn dư `c mod 2` phần tử.
- Vậy chỉ cần **đếm tần suất**. Số phần tử còn lại không cần đếm riêng: đó là `n − 2 · số cặp`.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm hoặc mảng đếm, như trong [1. Two Sum](#p0001).
- Phép chia nguyên và phép lấy dư.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 3, 2, 1, 3, 2, 2]`:

```mermaid
flowchart LR
    N["nums = [1, 3, 2, 1, 3, 2, 2]"] --> C1["giá trị 1: 2 lần → 1 cặp"]
    N --> C3["giá trị 3: 2 lần → 1 cặp"]
    N --> C2["giá trị 2: 3 lần → 1 cặp, dư 1"]
    C1 --> R(["số cặp = 3<br/>còn lại = 7 − 2·3 = 1"])
    C3 --> R
    C2 --> R
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi giá trị.
2. Cộng `c / 2` (chia nguyên) qua mọi giá trị để được `pairs`.
3. Trả về `[pairs, n − 2 · pairs]`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm và một lượt qua các giá trị khác nhau.
- **Bộ nhớ:** O(k) với `k` là số giá trị khác nhau (có thể dùng mảng 101 ô vì giá trị nhỏ).

### Sau bài này bạn nên biết

- Khi một quá trình "xoá dần" chỉ phụ thuộc vào **số lượng** của từng loại, đừng mô phỏng: hãy đếm rồi tính thẳng.
- Mẫu "ghép cặp cùng loại" luôn là `c / 2` cặp và `c mod 2` phần dư.
- Tính đại lượng thứ hai từ đại lượng thứ nhất (`n − 2 · pairs`) giúp giảm lỗi.

### Bài nâng cao gợi ý

- [1512. Number of Good Pairs](#p1512): cũng đếm tần suất, nhưng đếm *mọi* cặp chỉ số bằng nhau, tức `c · (c − 1) / 2`.
- [2342. Max Sum of a Pair With Equal Sum of Digits](#p2342): ghép cặp theo một "khoá" khác (tổng chữ số) và tìm cặp tốt nhất.
- [1679. Max Number of K-Sum Pairs](#p1679): ghép cặp có tổng bằng `k`, cần cân đối tần suất của `x` và `k − x`.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p2342"></a>2342. Max Sum of a Pair With Equal Sum of Digits

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/max-sum-of-a-pair-with-equal-sum-of-digits/) · [Lời giải 4 ngôn ngữ](../../medium/2342-max-sum-of-a-pair-with-equal-sum-of-digits/)

### Bài toán hỏi gì

Trong các cặp số ở hai vị trí khác nhau mà **tổng các chữ số** của chúng bằng nhau, tìm tổng lớn nhất của hai số. Nếu không có cặp nào như vậy, trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, so tổng chữ số rồi lấy max: O(n²), quá chậm với n tới 10⁵.
- **Nhóm theo khoá:** điều kiện ghép cặp chỉ phụ thuộc một "khoá" là tổng chữ số. Các số khác khoá không bao giờ ghép với nhau, nên bài toán tách thành từng nhóm.
- **Trong một nhóm**, cặp tốt nhất hiển nhiên là **hai số lớn nhất** của nhóm.
- **Không cần lưu cả nhóm:** đi một lượt, với mỗi khoá chỉ nhớ **số lớn nhất đã gặp**. Khi gặp số `x` có khoá `s`, bạn tốt nhất của `x` trong các số trước nó chính là `best[s]`, nên `best[s] + x` là một ứng viên. Mọi cặp đều được xét đúng lúc phần tử sau của cặp xuất hiện. Đây chính là mẫu "tra trước, lưu sau" của [1. Two Sum](#p0001).
- Số nhỏ hơn `10⁹` có tổng chữ số tối đa 81, nên "bảng băm" chỉ cần một mảng 82 ô.

### Kiến thức cần có trước

- Mẫu tra cứu bằng bảng băm trong một lượt duyệt, như [1. Two Sum](#p0001).
- Tính tổng chữ số bằng `% 10` và `/ 10`.

### Ý tưởng và sơ đồ

Ví dụ `nums = [18, 43, 36, 13, 7]`, tổng chữ số lần lượt là 9, 7, 9, 4, 7:

```mermaid
flowchart TD
    A["18 (khoá 9): chưa có → best[9] = 18"] --> B["43 (khoá 7): chưa có → best[7] = 43"]
    B --> C["36 (khoá 9): ứng viên 18 + 36 = 54<br/>best[9] = 36"]
    C --> D["13 (khoá 4): chưa có → best[4] = 13"]
    D --> E["7 (khoá 7): ứng viên 43 + 7 = 50<br/>best[7] = 43"]
    E --> R(["Đáp án: max(54, 50) = 54"])
```

Quy tắc ở mỗi phần tử:

```mermaid
flowchart LR
    X["Số x, khoá s = tổng chữ số"] --> Q{"best[s] đã có?"}
    Q -- "Có" --> U["ans = max(ans, best[s] + x)"] --> S["best[s] = max(best[s], x)"]
    Q -- "Chưa" --> S
```

### Các bước giải

1. Tạo `best` (khoá → số lớn nhất đã gặp) và `ans = -1`.
2. Với mỗi `x`, tính tổng chữ số `s`.
3. Nếu `best[s]` đã có, cập nhật `ans` bằng `best[s] + x`.
4. Gán `best[s] = max(best[s], x)`.
5. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n · d) với `d ≤ 10` là số chữ số của mỗi số.
- **Bộ nhớ:** O(1), tối đa 82 khoá.

### Sau bài này bạn nên biết

- Khi điều kiện ghép cặp là "cùng khoá", hãy **nhóm theo khoá**; mỗi nhóm thường chỉ cần vài giá trị đại diện (ở đây là số lớn nhất).
- Mẫu "duyệt một lượt, ghép phần tử hiện tại với phần tử tốt nhất đã gặp" thay cho việc xét mọi cặp.
- Tổng hai số có thể gần `2 · 10⁹`; vẫn vừa `int` 32 bit có dấu vì `2³¹ − 1 ≈ 2,147 · 10⁹`, nhưng luôn nên kiểm tra giới hạn kiểu dữ liệu trước khi cộng.

### Bài nâng cao gợi ý

- [2341. Maximum Number of Pairs in Array](#p2341): ghép cặp cùng giá trị, chỉ cần đếm.
- [1399. Count Largest Group](#p1399): nhóm các số theo tổng chữ số, bài khởi động cho kỹ thuật này.
- [1679. Max Number of K-Sum Pairs](#p1679): ghép cặp theo điều kiện tổng, dùng bảng băm hoặc hai con trỏ.

### Bài liên quan (cùng tag)

- [347. Top K Frequent Elements](#p0347) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [692. Top K Frequent Words](#p0692) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [1338. Reduce Array Size to The Half](11-tham-lam.md#p1338) (Array, Hash Table, Heap (Priority Queue), Sorting)

---

## <a id="p2347"></a>2347. Best Poker Hand

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/best-poker-hand/) · [Lời giải 4 ngôn ngữ](../../easy/2347-best-poker-hand/)

### Bài toán hỏi gì

Cho năm lá bài, mỗi lá có hạng và chất. Gọi tên tay bài tốt nhất trong bốn loại đơn giản: `"Flush"` (cùng chất), `"Three of a Kind"` (ba lá cùng hạng), `"Pair"` (hai lá cùng hạng), `"High Card"` (không có gì).

### Cách nghĩ

- Đây là bài **phân loại theo thứ tự ưu tiên**: kiểm tra loại tốt nhất trước, gặp loại nào thoả thì trả về ngay.
- Flush chỉ phụ thuộc vào chất: mọi chất bằng chất của lá đầu tiên.
- Ba loại còn lại chỉ phụ thuộc vào **số lá cùng hạng nhiều nhất**. Đếm tần suất hạng rồi lấy giá trị lớn nhất `most`.
- Bẫy nhỏ: bốn hoặc năm lá cùng hạng vẫn tính là `"Three of a Kind"`, nên điều kiện phải là `most ≥ 3`, không phải `most == 3`.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng đếm hoặc bảng băm.
- Chuỗi `if` theo thứ tự ưu tiên (trả về sớm).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Năm lá bài"] --> F{"Mọi chất giống nhau?"}
    F -- "Có" --> R1(["Flush"])
    F -- "Không" --> C["Đếm hạng, most = tần suất lớn nhất"]
    C --> T{"most ≥ 3?"}
    T -- "Có" --> R2(["Three of a Kind"])
    T -- "Không" --> P{"most == 2?"}
    P -- "Có" --> R3(["Pair"])
    P -- "Không" --> R4(["High Card"])
```

Ví dụ hạng `[4, 4, 2, 4, 4]` với chất khác nhau: không phải flush, hạng 4 xuất hiện 4 lần, `most = 4 ≥ 3` nên trả về `"Three of a Kind"`.

### Các bước giải

1. Nếu mọi chất bằng chất đầu tiên, trả về `"Flush"`.
2. Đếm số lần xuất hiện của từng hạng, lấy `most`.
3. `most ≥ 3` → `"Three of a Kind"`; `most == 2` → `"Pair"`; còn lại → `"High Card"`.

### Độ phức tạp

- **Thời gian:** O(1), chỉ có năm lá.
- **Bộ nhớ:** O(1), mảng đếm 14 ô cho hạng 1..13.

### Sau bài này bạn nên biết

- Bài phân loại nhiều mức: sắp các điều kiện từ **ưu tiên cao xuống thấp** và trả về sớm.
- Đọc kỹ điều kiện "ít nhất" và "đúng bằng": ở đây là `≥ 3` chứ không phải `== 3`.
- Nhiều bài đếm chỉ cần **một con số tóm tắt** (tần suất lớn nhất), không cần giữ cả bảng.

### Bài nâng cao gợi ý

- [2341. Maximum Number of Pairs in Array](#p2341): cũng đếm tần suất để ghép các phần tử cùng giá trị.
- [914. X of a Kind in a Deck of Cards](#p0914): chia bộ bài thành các nhóm cùng hạng, dùng tần suất và GCD.
- [846. Hand of Straights](11-tham-lam.md#p0846): xếp các lá thành dãy liên tiếp, đếm tần suất kết hợp tham lam.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p2357"></a>2357. Make Array Zero by Subtracting Equal Amounts

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/) · [Lời giải 4 ngôn ngữ](../../easy/2357-make-array-zero-by-subtracting-equal-amounts/)

### Bài toán hỏi gì

Cho một mảng số nguyên không âm. Mỗi thao tác chọn một lượng `x` dương không vượt quá phần tử dương nhỏ nhất hiện tại, rồi trừ `x` khỏi **mọi** phần tử dương. Hỏi cần ít nhất bao nhiêu thao tác để toàn bộ mảng về 0.

### Cách nghĩ

- **Mô phỏng:** lặp lại "tìm số dương nhỏ nhất, trừ nó khỏi các số dương" cho tới khi hết. Mỗi vòng O(n), có tới n vòng: O(n²). Đúng nhưng chưa thấy bản chất.
- **Tham lam:** nên chọn `x` bằng **đúng** số dương nhỏ nhất. Chọn nhỏ hơn thì số nhỏ nhất vẫn còn dương, phải tốn thêm thao tác cho nó mà không được lợi gì.
- **Quan sát then chốt:** trừ cùng một lượng cho mọi số dương thì **khoảng cách giữa chúng giữ nguyên**. Các số bằng nhau vẫn bằng nhau, các số khác nhau vẫn khác nhau. Mỗi thao tác chỉ xóa đúng **một giá trị phân biệt** (giá trị nhỏ nhất, cùng mọi bản sao của nó).
- Vậy đáp án chính là **số giá trị dương phân biệt** trong mảng. Không cần mô phỏng gì cả.

### Kiến thức cần có trước

- Tập hợp để đếm số giá trị phân biệt.
- Lập luận tham lam: chứng minh lựa chọn cục bộ không làm hỏng lời giải tối ưu.

### Ý tưởng và sơ đồ

Mô phỏng `[1, 5, 0, 3, 5]` để thấy mỗi bước xóa đúng một giá trị phân biệt:

```mermaid
flowchart TD
    A["[1, 5, 0, 3, 5]<br/>giá trị dương: {1, 3, 5}"] -- "trừ 1" --> B["[0, 4, 0, 2, 4]<br/>còn {2, 4}"]
    B -- "trừ 2" --> C["[0, 2, 0, 0, 2]<br/>còn {2}"]
    C -- "trừ 2" --> D(["[0, 0, 0, 0, 0]<br/>3 thao tác = |{1, 3, 5}|"])
```

Hai số 5 luôn đi cùng nhau (5 → 4 → 2 → 0), nên chúng chỉ tốn chung một thao tác.

```mermaid
flowchart LR
    N["nums"] --> F{"x > 0?"}
    F -- "Có" --> S["Thêm x vào tập"]
    F -- "Không" --> K["Bỏ qua"]
    S --> R(["Đáp án = kích thước tập"])
    K --> R
```

### Các bước giải

1. Duyệt mảng, đưa mọi phần tử dương vào một tập hợp.
2. Trả về số phần tử của tập.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(n) cho tập hợp (hoặc O(1) với mảng đánh dấu 101 phần tử vì giá trị nhỏ).

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy hỏi **thao tác bảo toàn điều gì**. Ở đây là khoảng cách giữa các phần tử, nên số giá trị phân biệt giảm đúng 1 mỗi bước.
- Nhiều bài "số thao tác tối thiểu" có đáp án đóng kín sau khi tìm ra bất biến.
- Đừng quên loại số 0: chúng không cần thao tác nào.

### Bài nâng cao gợi ý

- [2341. Maximum Number of Pairs in Array](#p2341): lại một bài đếm theo giá trị thay vì mô phỏng.
- [1647. Minimum Deletions to Make Character Frequencies Unique](11-tham-lam.md#p1647): tham lam trên tập giá trị phân biệt của tần suất.
- [1846. Maximum Element After Decreasing and Rearranging](05-toan-va-bit.md#p1846): sắp xếp và lập luận tham lam về các giá trị phân biệt.

### Bài liên quan (cùng tag)

- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [1338. Reduce Array Size to The Half](11-tham-lam.md#p1338) (Array, Greedy, Hash Table, Heap (Priority Queue), Sorting)
- [2402. Meeting Rooms III](17-sap-xep-heap-chia-de-tri.md#p2402) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)
- [2593. Find Score of an Array After Marking All Elements](17-sap-xep-heap-chia-de-tri.md#p2593) (Array, Hash Table, Heap (Priority Queue), Simulation, Sorting)

---

## <a id="p2363"></a>2363. Merge Similar Items

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-similar-items/) · [Lời giải 4 ngôn ngữ](../../easy/2363-merge-similar-items/)

### Bài toán hỏi gì

Cho hai danh sách vật phẩm dạng `[giá trị, khối lượng]`; trong mỗi danh sách các giá trị đều khác nhau. Gộp hai danh sách sao cho mỗi giá trị chỉ còn một dòng với tổng khối lượng, và kết quả sắp xếp tăng dần theo giá trị.

### Cách nghĩ

- **Hai việc cần làm:** cộng dồn khối lượng theo giá trị (việc của bảng băm), và xuất ra theo thứ tự giá trị (việc của sắp xếp).
- **Cách phổ thông:** dùng bảng băm `giá trị → tổng khối lượng`, rồi sắp xếp các khóa: O(k log k) với `k` giá trị phân biệt.
- **Tận dụng miền giá trị nhỏ:** giá trị chỉ từ 1 tới 1000. Một **mảng đếm** chỉ số theo giá trị làm được cả hai việc cùng lúc: cộng dồn bằng `weight[v] += w`, và duyệt mảng từ 1 tới 1000 tự nhiên cho thứ tự tăng dần. Đây là tư tưởng của **sắp xếp đếm**.
- Khối lượng luôn dương, nên ô khác 0 nghĩa là giá trị đó có xuất hiện.
- **Cách khác:** sắp xếp từng danh sách theo giá trị rồi trộn hai con trỏ như trộn hai dãy đã sắp xếp.

### Kiến thức cần có trước

- Bảng băm cộng dồn theo khóa.
- Sắp xếp đếm (counting sort) khi miền giá trị nhỏ.
- Trộn hai dãy đã sắp xếp, như [88. Merge Sorted Array](02-hai-con-tro.md#p0088) hay [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021).

### Ý tưởng và sơ đồ

Ví dụ `items1 = [[1,1],[4,5],[3,8]]`, `items2 = [[3,1],[1,5]]`:

```mermaid
flowchart LR
    subgraph IN["Cộng vào mảng weight"]
        A1["[1,1] → w[1] = 1"]
        A2["[4,5] → w[4] = 5"]
        A3["[3,8] → w[3] = 8"]
        B1["[3,1] → w[3] = 9"]
        B2["[1,5] → w[1] = 6"]
    end
    IN --> OUT["Duyệt v = 1..1000<br/>lấy ô khác 0"]
    OUT --> R(["[[1,6], [3,9], [4,5]]"])
```

So sánh hai hướng tiếp cận theo miền giá trị:

```mermaid
flowchart TD
    Q{"Miền giá trị nhỏ<br/>(vài nghìn)?"}
    Q -- "Có" --> C["Mảng đếm theo giá trị<br/>O(n + V), đã có thứ tự"]
    Q -- "Không" --> H["Bảng băm + sắp xếp khóa<br/>O(n + k log k)"]
```

### Các bước giải

1. Tạo mảng `weight` gồm 1001 số 0.
2. Với mỗi `[v, w]` trong cả hai danh sách, `weight[v] += w`.
3. Duyệt `v` từ 1 tới 1000, với ô dương thêm `[v, weight[v]]` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n + m + V) với V = 1000.
- **Bộ nhớ:** O(V) cho mảng đếm.

### Sau bài này bạn nên biết

- Khi khóa là số nguyên trong miền nhỏ, **mảng chỉ số theo giá trị** thay được cả bảng băm lẫn bước sắp xếp.
- "Gộp theo khóa rồi xuất có thứ tự" là mẫu rất phổ biến; ngoài mảng đếm còn có bảng băm + sắp xếp, hoặc cây có thứ tự (`TreeMap`, `SortedDictionary`).
- Nếu khối lượng có thể bằng 0, phải dùng mảng đánh dấu riêng thay vì kiểm tra "ô khác 0".

### Bài nâng cao gợi ý

- [2570. Merge Two 2D Arrays by Summing Values](#p2570): gần như cùng bài, đầu vào đã sắp xếp nên trộn hai con trỏ rất tự nhiên.
- [88. Merge Sorted Array](02-hai-con-tro.md#p0088): trộn hai mảng đã sắp xếp tại chỗ.
- [1636. Sort Array by Increasing Frequency](#p1636): cộng dồn theo giá trị rồi sắp xếp theo tiêu chí tùy chỉnh.

### Bài liên quan (cùng tag)

- [1418. Display Table of Food Orders in a Restaurant](#p1418) (Array, Hash Table, Ordered Set, Sorting)
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251) (Array, Hash Table, Ordered Set, Sorting)
- [2713. Maximum Strictly Increasing Cells in a Matrix](14-do-thi-bfs-dfs.md#p2713) (Array, Hash Table, Ordered Set, Sorting)
- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)

---

## <a id="p2364"></a>2364. Count Number of Bad Pairs

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-bad-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/2364-count-number-of-bad-pairs/)

### Bài toán hỏi gì

Cho một mảng số nguyên. Một cặp chỉ số `i < j` gọi là "xấu" nếu khoảng cách giữa hai chỉ số khác khoảng cách giữa hai giá trị, tức `j − i ≠ nums[j] − nums[i]`. Đếm số cặp xấu.

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp: O(n²), với `n` tới 10⁵ là khoảng 5·10⁹ phép so sánh, quá chậm.
- **Đếm phần bù:** đếm cặp "xấu" trực tiếp khó, vì điều kiện là "khác". Đếm cặp "tốt" (thỏa đẳng thức) rồi lấy tổng số cặp trừ đi thường dễ hơn nhiều.
- **Tách biến:** điều kiện tốt `j − i = nums[j] − nums[i]` đang trộn `i` và `j`. Chuyển vế để mỗi bên chỉ còn một chỉ số:

  `nums[i] − i = nums[j] − j`.

  Đặt `key[k] = nums[k] − k`. Cặp tốt chính là cặp có **cùng khóa**. Điều kiện về cặp biến thành điều kiện trên từng phần tử.
- Đếm cặp cùng khóa thì dùng bảng băm tần suất: đi từ trái sang phải, tại chỉ số `j` có `j` chỉ số đứng trước, trong đó `map[key[j]]` chỉ số là tốt, còn lại `j − map[key[j]]` là xấu. Cộng dồn ngay trong một lượt.

### Kiến thức cần có trước

- Bảng băm đếm tần suất và mẫu "đếm cặp bằng cách cộng số phần tử cùng khóa đã gặp", như [1512. Number of Good Pairs](#p1512).
- Kỹ thuật đếm phần bù: số cặp xấu = tổng số cặp − số cặp tốt.
- Biến đổi đại số để tách biến, như trong [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Ví dụ `nums = [4, 1, 3, 3]`, khóa `nums[k] − k`:

```mermaid
flowchart LR
    J0["j = 0: khóa 4<br/>trước: 0, tốt: 0<br/>xấu +0"] --> J1["j = 1: khóa 0<br/>trước: 1, tốt: 0<br/>xấu +1"]
    J1 --> J2["j = 2: khóa 1<br/>trước: 2, tốt: 0<br/>xấu +2"]
    J2 --> J3["j = 3: khóa 0<br/>trước: 3, tốt: 1<br/>xấu +2"]
    J3 --> R(["Tổng xấu = 5"])
```

Tại `j = 3`, khóa 0 đã gặp một lần (ở `j = 1`), nên cặp (1, 3) là tốt: `3 − 1 = 2 = 3 − 1`.

Luồng xử lý cho mỗi chỉ số:

```mermaid
flowchart TD
    A["key = nums[j] − j"] --> B["good = map.get(key, 0)"]
    B --> C["bad += j − good"]
    C --> D["map[key] = good + 1"]
    D --> E{"Còn phần tử?"}
    E -- "Có" --> A
    E -- "Không" --> R(["Trả về bad"])
```

### Các bước giải

1. Khởi tạo bảng `map` rỗng và `bad = 0`.
2. Với mỗi `j`: `key = nums[j] − j`, `good = map[key]` (0 nếu chưa có).
3. Cộng `j − good` vào `bad`, rồi tăng `map[key]`.
4. Trả về `bad`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử một lần tra và cập nhật bảng băm.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Khi điều kiện của cặp có dạng `f(i, j) = g(i, j)`, hãy thử **chuyển vế để tách biến** thành `h(i) = h(j)`; khi đó bài đếm cặp quy về đếm phần tử cùng khóa.
- Điều kiện "khác" thường nên đếm qua **phần bù**.
- Đáp án tới khoảng `n²/2 ≈ 5·10⁹`, vượt `int` 32 bit: dùng `long` trong C#.
- Khóa `nums[k] − k` có thể âm; bảng băm xử lý được, nhưng nếu dùng mảng thì phải dịch chỉ số.

### Bài nâng cao gợi ý

- [1814. Count Nice Pairs in an Array](#p1814): cùng kỹ thuật tách biến, khóa là `nums[i] − rev(nums[i])`.
- [2006. Count Number of Pairs With Absolute Difference K](#p2006): đếm cặp bằng bảng tần suất, tra giá trị `x ± k`.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): biến điều kiện trên đoạn con thành điều kiện trên hai tổng tiền tố, rồi tra bảng băm.
- [2354. Number of Excellent Pairs](05-toan-va-bit.md#p2354): điều kiện cặp tách được thành đặc trưng riêng của từng phần tử.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](#p0914) (Array, Counting, Hash Table, Math)
- [1512. Number of Good Pairs](#p1512) (Array, Counting, Hash Table, Math)
- [1814. Count Nice Pairs in an Array](#p1814) (Array, Counting, Hash Table, Math)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Counting, Hash Table, Math)
- [2001. Number of Pairs of Interchangeable Rectangles](#p2001) (Array, Counting, Hash Table, Math)
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183) (Array, Counting, Hash Table, Math)

---

## <a id="p2367"></a>2367. Number of Arithmetic Triplets

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Two Pointers, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-arithmetic-triplets/) · [Lời giải 4 ngôn ngữ](../../easy/2367-number-of-arithmetic-triplets/)

### Bài toán hỏi gì

Cho một mảng tăng ngặt và một bước nhảy `diff`. Đếm số bộ ba chỉ số `i < j < k` sao cho giá trị tăng đúng `diff` từ `i` sang `j` và thêm đúng `diff` từ `j` sang `k`.

### Cách nghĩ

- **Ngây thơ:** ba vòng lặp lồng nhau thử mọi bộ ba, O(n³). Với `n ≤ 200` vẫn chạy được, nhưng ta có thể làm tốt hơn nhiều và học được một mẫu hữu ích.
- **Quan sát:** khi biết phần tử **lớn nhất** `x` của bộ ba, hai phần tử còn lại bị **xác định hoàn toàn**: `x − diff` và `x − 2·diff`. Không còn gì để chọn.
- Mảng tăng ngặt nên các giá trị khác nhau, và giá trị nhỏ hơn luôn đứng bên trái. Vậy điều kiện chỉ số `i < j < k` tự động đúng; ta chỉ cần hỏi: *hai giá trị kia có xuất hiện không?*
- Câu hỏi "giá trị này có xuất hiện không?" chính là việc của **tập hợp băm**, giống mẫu "phần bù" của [1. Two Sum](#p0001).

### Kiến thức cần có trước

- Tập hợp (set) và tra cứu O(1) trung bình.
- Mẫu "phần bù" của [1. Two Sum](#p0001): thay vì tìm cặp, hỏi phần còn thiếu đã xuất hiện chưa.

### Ý tưởng và sơ đồ

Ví dụ `nums = [0, 1, 4, 6, 7, 10]`, `diff = 3`. Coi mỗi phần tử là phần tử cuối của bộ ba:

```mermaid
flowchart LR
    A["x = 6: cần 3 và 0<br/>3 chưa có"] --> B["x = 7: cần 4 và 1<br/>có cả hai → +1"]
    B --> C["x = 10: cần 7 và 4<br/>có cả hai → +1"]
    C --> R(["Kết quả 2"])
```

Quy trình cho mỗi phần tử:

```mermaid
flowchart TD
    X["Lấy x"] --> Q{"x − diff và x − 2·diff<br/>đều có trong seen?"}
    Q -- "Có" --> C["count += 1"]
    Q -- "Không" --> S["Bỏ qua"]
    C --> A["Thêm x vào seen"]
    S --> A
```

Một cách khác không cần bộ nhớ thêm là **ba con trỏ** chạy cùng chiều trên mảng đã sắp xếp: con trỏ giữa và con trỏ đầu chỉ tiến lên, nên cũng O(n).

### Các bước giải

1. Tập `seen` rỗng, `count = 0`.
2. Duyệt từng `x`: nếu `x − diff` và `x − 2·diff` đều trong `seen` thì tăng `count`.
3. Thêm `x` vào `seen`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho tập hợp.

### Sau bài này bạn nên biết

- Khi một phần tử **xác định** các phần tử còn lại, hãy liệt kê theo phần tử đó và tra cứu phần còn lại: giảm một bậc (hoặc hai bậc) của vòng lặp.
- Tính chất "tăng ngặt" cho hai điều miễn phí: giá trị không trùng và thứ tự chỉ số khớp với thứ tự giá trị.
- Với mảng đã sắp xếp, nhiều con trỏ cùng chiều là lựa chọn O(1) bộ nhớ.

### Bài nâng cao gợi ý

- [15. 3Sum](02-hai-con-tro.md#p0015): bộ ba có tổng bằng 0, cố định một phần tử rồi dùng hai con trỏ.
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413): đếm đoạn con liên tiếp là cấp số cộng.
- [1027. Longest Arithmetic Subsequence](10-quy-hoach-dong.md#p1027): dãy con cấp số cộng dài nhất, công sai tự do, cần quy hoạch động.
- [1534. Count Good Triplets](05-toan-va-bit.md#p1534): đếm bộ ba theo điều kiện khoảng cách, dạng liệt kê tương tự.

### Bài liên quan (cùng tag)

- [2122. Recover the Original Array](#p2122) (Array, Enumeration, Hash Table, Two Pointers)
- [349. Intersection of Two Arrays](#p0349) (Array, Hash Table, Two Pointers)
- [350. Intersection of Two Arrays II](#p0350) (Array, Hash Table, Two Pointers)
- [457. Circular Array Loop](02-hai-con-tro.md#p0457) (Array, Hash Table, Two Pointers)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Two Pointers)
- [532. K-diff Pairs in an Array](#p0532) (Array, Hash Table, Two Pointers)

---

## <a id="p2395"></a>2395. Find Subarrays With Equal Sum

**Độ khó:** Dễ · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/find-subarrays-with-equal-sum/) · [Lời giải 4 ngôn ngữ](../../easy/2395-find-subarrays-with-equal-sum/)

### Bài toán hỏi gì

Kiểm tra xem có hai **mảng con độ dài 2** (gồm hai phần tử liền kề) bắt đầu ở hai vị trí **khác nhau** mà có tổng bằng nhau hay không.

### Cách nghĩ

- **Ngây thơ:** so sánh mọi cặp mảng con độ dài 2: có `n − 1` mảng con, so từng cặp mất O(n²). Với `n ≤ 1000` vẫn chạy được, nhưng có cách gọn hơn.
- **Đổi góc nhìn:** mỗi mảng con độ dài 2 được xác định duy nhất bởi **vị trí bắt đầu**, và chỉ cần biết **tổng** của nó. Vậy ta có một dãy `n − 1` con số `sums[i] = nums[i] + nums[i+1]`.
- Câu hỏi trở thành: **dãy này có giá trị nào lặp lại không?** Đó chính là bài "Contains Duplicate" quen thuộc, giải bằng **tập băm** trong một lượt.
- Lưu ý: hai mảng con được phép **chồng lên nhau** (ví dụ `[0, 0, 0]` có hai cửa sổ `[0,0]` dùng chung phần tử giữa), chỉ cần vị trí bắt đầu khác nhau. Cách đếm theo vị trí bắt đầu tự động xử lý đúng.

### Kiến thức cần có trước

- Tập băm (`set`, `Set`, `HashSet`): thêm và kiểm tra trung bình O(1).
- Mẫu "đã gặp giá trị này chưa?" như ở [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Với `nums = [4, 2, 4]`: các tổng kề nhau là `6` (vị trí 0) và `6` (vị trí 1).

```mermaid
flowchart LR
    S["seen = {}"] --> A["i = 1: 4 + 2 = 6<br/>chưa có, thêm 6"]
    A --> B["i = 2: 2 + 4 = 6<br/>đã có trong seen"]
    B --> R(["Trả về true"])
```

Vòng lặp tổng quát:

```mermaid
flowchart TD
    X["Tính s = nums[i-1] + nums[i]"] --> Q{"s đã có trong seen?"}
    Q -- "Có" --> T(["Trả về true"])
    Q -- "Không" --> A["Thêm s vào seen"]
    A --> N{"Còn i tiếp theo?"}
    N -- "Có" --> X
    N -- "Không" --> F(["Trả về false"])
```

### Các bước giải

1. Tạo tập băm rỗng `seen`.
2. Với `i` từ 1 đến `n − 1`: tính `s = nums[i−1] + nums[i]`.
3. Nếu `s` đã có trong `seen` thì trả về `true`; ngược lại thêm `s`.
4. Hết vòng lặp, trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi cửa sổ xét một lần.
- **Bộ nhớ:** O(n) cho tập băm.

### Sau bài này bạn nên biết

- Nhiều bài "so sánh các đoạn" thực chất là "tìm giá trị trùng" sau khi **biến mỗi đoạn thành một con số đại diện** (tổng, băm...).
- `HashSet.Add` trong C# trả về `false` nếu phần tử đã có: kiểm tra và thêm trong một bước.
- Tổng hai số cỡ 10⁹ có thể vượt `int` 32 bit: trong C# nên cộng bằng `long`.
- Đọc kỹ "khác nhau" nghĩa là khác **vị trí**, không phải khác **nội dung**.

### Bài nâng cao gợi ý

- [217. Contains Duplicate](#p0217): bài gốc của mẫu "có giá trị lặp không".
- [219. Contains Duplicate II](#p0219): thêm ràng buộc khoảng cách giữa hai vị trí lặp.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): mở rộng sang mảng con độ dài bất kỳ bằng tổng tiền tố và bảng băm.
- [1726. Tuple with Same Product](#p1726): đếm các cặp có cùng tích bằng bảng băm.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p2404"></a>2404. Most Frequent Even Element

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/most-frequent-even-element/) · [Lời giải 4 ngôn ngữ](../../easy/2404-most-frequent-even-element/)

### Bài toán hỏi gì

Trong các giá trị **chẵn** của mảng, tìm giá trị xuất hiện nhiều lần nhất; nếu hòa thì lấy giá trị nhỏ hơn; nếu mảng không có số chẵn nào thì trả về -1.

### Cách nghĩ

- **Ngây thơ:** với mỗi số chẵn, đếm lại số lần nó xuất hiện bằng một vòng lặp nữa: O(n²). Chạy được với n nhỏ nhưng lãng phí.
- **Câu hỏi "mỗi giá trị xuất hiện bao nhiêu lần?"** là tín hiệu của **đếm bằng bảng băm**: đi một lượt, tăng bộ đếm, xong.
- Điều kiện lọc (chỉ số chẵn) áp dụng **ngay khi đếm**, để bảng chỉ chứa các ứng viên hợp lệ.
- Phần còn lại là chọn "tốt nhất" theo **hai tiêu chí**: tần suất lớn hơn thắng; tần suất bằng nhau thì giá trị nhỏ hơn thắng. Viết đúng phép so sánh kép này là chỗ dễ sai nhất.
- Mẹo khởi tạo: `best = -1`, `bestCount = 0`. Mọi giá trị trong bảng có tần suất ít nhất 1 nên sẽ thắng giá trị khởi tạo; nếu bảng rỗng, -1 được trả về đúng như yêu cầu, không cần nhánh riêng.

### Kiến thức cần có trước

- Bảng băm và mẫu đếm tần suất.
- Kiểm tra chẵn lẻ bằng `x % 2`.

### Ý tưởng và sơ đồ

Với `nums = [0, 1, 2, 2, 4, 4, 1]`:

```mermaid
flowchart LR
    A["Lọc số chẵn:<br/>0, 2, 2, 4, 4"] --> B["Bảng đếm:<br/>0 → 1, 2 → 2, 4 → 2"]
    B --> C{"Tần suất lớn nhất = 2<br/>ứng viên: 2 và 4"}
    C --> D(["Hòa → lấy nhỏ hơn: 2"])
```

Quy tắc chọn khi duyệt bảng:

```mermaid
flowchart TD
    E["Mục (x, c)"] --> Q1{"c > bestCount?"}
    Q1 -- "Có" --> T["best = x, bestCount = c"]
    Q1 -- "Không" --> Q2{"c == bestCount<br/>và x < best?"}
    Q2 -- "Có" --> T
    Q2 -- "Không" --> K["Giữ nguyên"]
```

### Các bước giải

1. Duyệt mảng, với mỗi số chẵn tăng bộ đếm của nó trong bảng băm.
2. Khởi tạo `best = -1`, `bestCount = 0`.
3. Duyệt bảng; cập nhật nếu tần suất lớn hơn, hoặc bằng nhưng giá trị nhỏ hơn.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho bảng đếm trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- Mẫu **đếm rồi chọn**: một lượt để đếm, một lượt để chọn theo tiêu chí.
- Với tiêu chí hòa, hãy viết so sánh kép rõ ràng; đừng phụ thuộc vào thứ tự duyệt của bảng băm (thứ tự này khác nhau giữa các ngôn ngữ).
- Chọn giá trị khởi tạo khéo để gộp luôn trường hợp "không có đáp án".
- Lưu ý số 0 cũng là số chẵn.

### Bài nâng cao gợi ý

- [169. Majority Element](#p0169): tìm phần tử xuất hiện quá nửa; có cách đếm O(1) bộ nhớ (Boyer-Moore).
- [347. Top K Frequent Elements](#p0347): không chỉ phần tử nhiều nhất mà k phần tử nhiều nhất.
- [1636. Sort Array by Increasing Frequency](#p1636): sắp xếp theo tần suất với tiêu chí phụ khi hòa.

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p2423"></a>2423. Remove Letter To Equalize Frequency

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-letter-to-equalize-frequency/) · [Lời giải 4 ngôn ngữ](../../easy/2423-remove-letter-to-equalize-frequency/)

### Bài toán hỏi gì

Bắt buộc xóa đúng một ký tự khỏi một từ chữ thường. Hỏi có cách xóa nào để mọi chữ cái còn lại xuất hiện cùng số lần không (chữ cái bị xóa hết thì coi như biến mất, không đem ra so).

### Cách nghĩ

- **Cách "thông minh" dễ sai:** phân tích các trường hợp của bảng tần suất: mọi tần suất bằng 1; có một chữ tần suất 1 còn lại bằng nhau; có một chữ nhiều hơn các chữ khác đúng 1; chỉ có một loại chữ... Rất dễ quên một trường hợp. Đây là bài "Easy" có tỉ lệ nộp sai cao chính vì vậy.
- **Câu hỏi then chốt:** không gian lựa chọn lớn đến đâu? Xóa một ký tự chỉ làm **giảm 1 tần suất của đúng một chữ cái**, và chỉ có tối đa **26 chữ cái**. Xóa hai lần xuất hiện của cùng một chữ cho kết quả như nhau.
- Vậy chỉ có tối đa 26 trường hợp thật sự khác nhau. Thử hết: giảm tần suất của chữ `c`, kiểm tra các tần suất khác 0 có bằng nhau không, rồi trả lại.
- Khi không gian lựa chọn nhỏ và cố định, **vét cạn có kiểm soát** vừa đúng vừa đủ nhanh, và tránh được lập luận theo trường hợp.
- **Bẫy:** việc xóa là bắt buộc. Từ `"aazz"` vốn đã cân bằng, nhưng sau khi xóa thì không còn cân bằng: đáp án là sai.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử ([1941. Check if All Characters Have Equal Number of Occurrences](#p1941)).
- Tập hợp (`set`) để kiểm tra "mọi giá trị bằng nhau": tập các giá trị có tối đa 1 phần tử.

### Ý tưởng và sơ đồ

Với `"abcc"`, tần suất `a:1, b:1, c:2`:

```mermaid
flowchart LR
    F["a:1 b:1 c:2"] --> TA["Xóa a: b:1 c:2<br/>{1, 2}: không"]
    F --> TB["Xóa b: a:1 c:2<br/>{1, 2}: không"]
    F --> TC["Xóa c: a:1 b:1 c:1<br/>{1}: có"]
    TC --> R(["true"])
```

Quy trình cho mỗi chữ cái:

```mermaid
flowchart TD
    S["Chữ c có tần suất > 0"] --> D["Giảm count[c] đi 1"]
    D --> SET["Lấy tập các tần suất > 0"]
    SET --> Q{"Tập có ≤ 1 phần tử?"}
    Q -- "Có" --> T(["Trả về true"])
    Q -- "Không" --> B["Tăng lại count[c], thử chữ kế tiếp"]
```

Tập rỗng xảy ra khi từ chỉ có một ký tự: xóa xong không còn gì, vẫn coi là cân bằng.

### Các bước giải

1. Đếm tần suất từng chữ cái.
2. Với mỗi chữ `c` có tần suất dương: giảm 1, dựng tập các tần suất dương, tăng lại 1.
3. Nếu tập có tối đa một phần tử thì trả về true.
4. Thử hết mà không được thì trả về false.

### Độ phức tạp

- **Thời gian:** O(n + 26 · 26): đếm một lượt, sau đó tối đa 26 lần thử, mỗi lần quét 26 ô.
- **Bộ nhớ:** O(26).

### Sau bài này bạn nên biết

- Trước khi suy luận theo trường hợp, hãy **đếm số lựa chọn**. Nếu chỉ vài chục, cứ thử hết.
- Gộp các lựa chọn tương đương (xóa bất kỳ lần xuất hiện nào của cùng chữ cái đều như nhau) để thu nhỏ không gian tìm kiếm.
- Đọc kỹ chữ "bắt buộc": trạng thái ban đầu tốt chưa chắc là đáp án.

### Bài nâng cao gợi ý

- [1224. Maximum Equal Frequency](#p1224): phiên bản khó, phải trả lời cho mọi tiền tố nên không thể vét cạn; cần theo dõi "tần suất của tần suất".
- [2531. Make Number of Distinct Characters Equal](#p2531): cũng thử mọi cặp chữ cái (26 × 26) thay vì mọi vị trí.
- [1941. Check if All Characters Have Equal Number of Occurrences](#p1941): phần kiểm tra cân bằng ở dạng đơn giản nhất.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p2441"></a>2441. Largest Positive Integer That Exists With Its Negative

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/) · [Lời giải 4 ngôn ngữ](../../easy/2441-largest-positive-integer-that-exists-with-its-negative/)

### Bài toán hỏi gì

Cho một mảng số nguyên khác 0. Tìm số dương `k` lớn nhất sao cho cả `k` và `−k` đều có trong mảng; nếu không có thì trả về `−1`.

### Cách nghĩ

- **Ngây thơ:** với mỗi số dương, quét cả mảng tìm số đối của nó: O(n²).
- **Câu hỏi đúng:** với mỗi `x`, ta chỉ cần biết *"`−x` có trong mảng không?"*. Đây đúng là câu hỏi "đã gặp giá trị này chưa" của [1. Two Sum](#p0001), nên dùng **bảng băm (tập hợp)** để trả lời trong O(1).
- Một mẹo gọn: khởi tạo `best = −1` và chỉ nhận `x` khi `x > best`. Điều kiện này tự loại số âm và đồng thời cho sẵn đáp án "không tìm thấy".
- Cách khác: sắp xếp rồi dùng **hai con trỏ** ở hai đầu, so `−nums[trái]` với `nums[phải]`. Tốn O(n log n) nhưng chỉ O(1) bộ nhớ phụ.

### Kiến thức cần có trước

- Tập hợp băm: thêm và tra cứu trung bình O(1).
- Mẫu "tìm phần bù" của [1. Two Sum](#p0001).

### Ý tưởng và sơ đồ

Với `nums = [−1, 10, 6, 7, −7, 1]`, tập hợp là `{−1, 10, 6, 7, −7, 1}`:

```mermaid
flowchart LR
    A["x = 10<br/>có −10? không"] --> B["x = 6<br/>có −6? không"]
    B --> C["x = 7<br/>có −7? có<br/>best = 7"]
    C --> D["x = 1<br/>1 > 7? không, bỏ qua"]
    D --> R(["Trả về 7"])
```

Quyết định cho từng phần tử:

```mermaid
flowchart TD
    X["Phần tử x"] --> Q1{"x > best?"}
    Q1 -- "Không" --> N(["Bỏ qua"])
    Q1 -- "Có" --> Q2{"−x có trong tập?"}
    Q2 -- "Không" --> N
    Q2 -- "Có" --> U(["best = x"])
```

### Các bước giải

1. Cho mọi phần tử vào một tập hợp.
2. Đặt `best = −1`.
3. Với mỗi `x`: nếu `x > best` và `−x` có trong tập, gán `best = x`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): dựng tập một lượt, kiểm tra một lượt.
- **Bộ nhớ:** O(n) cho tập hợp.

### Sau bài này bạn nên biết

- Câu hỏi "có tồn tại phần tử ghép cặp với `x`" (tổng, hiệu, số đối, gấp đôi) gần như luôn giải bằng bảng băm.
- Chọn giá trị khởi đầu khéo (`−1`) giúp gộp điều kiện lọc và trường hợp không tìm thấy.
- Nếu cần tiết kiệm bộ nhớ, sắp xếp và hai con trỏ là phương án thay thế.

### Bài nâng cao gợi ý

- [1. Two Sum](#p0001): bài gốc của mẫu "tra phần bù trong bảng băm".
- [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167): cùng ý ghép cặp nhưng trên mảng đã sắp xếp, dùng hai con trỏ.
- [1346. Check If N and Its Double Exist](#p1346): tra cứu giá trị gấp đôi, cẩn thận với số 0.
- [2215. Find the Difference of Two Arrays](#p2215): luyện thao tác với tập hợp băm.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](#p0349) (Array, Hash Table, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](#p0350) (Array, Hash Table, Sorting, Two Pointers)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](#p0532) (Array, Hash Table, Sorting, Two Pointers)
- [923. 3Sum With Multiplicity](02-hai-con-tro.md#p0923) (Array, Hash Table, Sorting, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, Hash Table, Sorting, Two Pointers)

---

## <a id="p2442"></a>2442. Count Number of Distinct Integers After Reverse Operations

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/) · [Lời giải 4 ngôn ngữ](../../medium/2442-count-number-of-distinct-integers-after-reverse-operations/)

### Bài toán hỏi gì

Với mỗi số trong mảng số nguyên dương, ta viết ngược các chữ số của nó (bỏ số 0 ở đầu) và thêm kết quả vào cuối mảng. Hỏi mảng sau khi thêm có bao nhiêu giá trị **khác nhau**.

### Cách nghĩ

- **Ngây thơ:** dựng mảng mới dài `2n`, sắp xếp rồi đếm số giá trị khác nhau: O(n log n). Đúng, nhưng làm thừa việc.
- **Quan sát:** đề chỉ hỏi số giá trị khác nhau, không cần mảng. "Đếm giá trị khác nhau" là việc của **tập hợp băm**.
- **Đảo số:** dùng vòng lặp `r = r · 10 + x % 10; x = x / 10`. Các số 0 ở cuối `x` trở thành số 0 ở đầu `r` và tự biến mất, đúng yêu cầu. Không cần chuyển sang chuỗi.
- **Bẫy nhỏ:** chỉ đảo các số **ban đầu**. Nếu duyệt trên tập đang lớn dần, ta sẽ đảo cả các số vừa thêm vào. Vì vậy hãy duyệt mảng gốc.

### Kiến thức cần có trước

- Tách chữ số bằng `% 10` và `/ 10`, như trong [7. Reverse Integer](05-toan-va-bit.md#p0007).
- Tập hợp băm để loại trùng.

### Ý tưởng và sơ đồ

Với `nums = [1, 13, 10, 12, 31]`:

```mermaid
flowchart LR
    S["Tập ban đầu<br/>{1, 13, 10, 12, 31}"] --> A["đảo 1 → 1<br/>đã có"]
    A --> B["đảo 13 → 31<br/>đã có"]
    B --> C["đảo 10 → 1<br/>đã có"]
    C --> D["đảo 12 → 21<br/>thêm mới"]
    D --> E["đảo 31 → 13<br/>đã có"]
    E --> R(["Kích thước tập = 6"])
```

Quá trình đảo một số, ví dụ `120`:

```mermaid
flowchart LR
    X0["x = 120, r = 0"] --> X1["lấy 0<br/>x = 12, r = 0"]
    X1 --> X2["lấy 2<br/>x = 1, r = 2"]
    X2 --> X3["lấy 1<br/>x = 0, r = 21"]
    X3 --> Done(["reverse(120) = 21"])
```

### Các bước giải

1. Cho mọi số của `nums` vào tập hợp.
2. Với mỗi số gốc `x`, tính `r` là số đảo của `x` và thêm `r` vào tập.
3. Trả về kích thước tập.

### Độ phức tạp

- **Thời gian:** O(n · d), với `d ≤ 7` là số chữ số.
- **Bộ nhớ:** O(n) cho tập hợp.

### Sau bài này bạn nên biết

- Khi đề mô tả một mảng "được mở rộng" nhưng chỉ hỏi một thống kê (số giá trị khác nhau, tổng...), thường không cần dựng mảng đó.
- Đảo số bằng phép toán tự xử lý số 0 ở đầu; đảo bằng chuỗi cũng được nhưng phải chuyển ngược lại thành số.
- Cẩn thận khi vừa duyệt vừa sửa cùng một tập dữ liệu.

### Bài nâng cao gợi ý

- [7. Reverse Integer](05-toan-va-bit.md#p0007): đảo chữ số của số nguyên có xử lý tràn số.
- [9. Palindrome Number](05-toan-va-bit.md#p0009): kiểm tra số đối xứng bằng cách đảo một nửa chữ số.
- [2443. Sum of Number and Its Reverse](05-toan-va-bit.md#p2443): bài kế tiếp, tìm số mà tổng với số đảo của nó bằng giá trị cho trước.
- [1814. Count Nice Pairs in an Array](#p1814): biến đổi `x − reverse(x)` rồi đếm cặp bằng bảng băm.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](#p0914) (Array, Counting, Hash Table, Math)
- [1512. Number of Good Pairs](#p1512) (Array, Counting, Hash Table, Math)
- [1814. Count Nice Pairs in an Array](#p1814) (Array, Counting, Hash Table, Math)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Counting, Hash Table, Math)
- [2001. Number of Pairs of Interchangeable Rectangles](#p2001) (Array, Counting, Hash Table, Math)
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183) (Array, Counting, Hash Table, Math)

---

## <a id="p2451"></a>2451. Odd String Difference

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/odd-string-difference/) · [Lời giải 4 ngôn ngữ](../../easy/2451-odd-string-difference/)

### Bài toán hỏi gì

Có một danh sách các từ cùng độ dài. Mỗi từ được mô tả bằng dãy "khoảng cách" giữa hai chữ cái liền kề (tính theo vị trí trong bảng chữ cái). Tất cả các từ có chung một dãy khoảng cách, trừ đúng một từ; hãy tìm từ lạc loài đó.

### Cách nghĩ

- **Ngây thơ:** so từng cặp từ với nhau để xem từ nào "khác tất cả": O(m²·n), vẫn chạy được vì dữ liệu nhỏ, nhưng rối và dễ sai khi chỉ có ba từ.
- **Câu hỏi đúng:** hai từ "giống nhau" theo nghĩa của bài khi nào? Khi dãy khoảng cách của chúng bằng nhau. Vậy dãy khoảng cách chính là một **dấu vân tay** (khóa) của từ.
- Khi đã có khóa, bài toán trở thành: *nhóm các từ theo khóa, nhóm nào chỉ có một phần tử?* Đây là mẫu "nhóm theo khóa chuẩn hóa" quen thuộc của bảng băm, giống như nhóm các từ đảo chữ ở [49. Group Anagrams](#p0049).
- Vì đề bảo đảm chỉ có đúng một từ lạc, sẽ có đúng hai nhóm: một nhóm lớn và một nhóm một phần tử.

### Kiến thức cần có trước

- Bảng băm với khóa là tuple (Python) hoặc chuỗi ghép (JS/TS/C#).
- Mã ký tự: `ord('c') - ord('a')`, `charCodeAt`.
- Mẫu "nhóm theo khóa" như [49. Group Anagrams](#p0049).

### Ý tưởng và sơ đồ

Ví dụ `["adc", "wzy", "abc"]`: tính khóa cho từng từ rồi gom nhóm.

```mermaid
flowchart LR
    A["adc<br/>d−a=3, c−d=−1"] --> K1["khóa (3, −1)"]
    B["wzy<br/>z−w=3, y−z=−1"] --> K1
    C["abc<br/>b−a=1, c−b=1"] --> K2["khóa (1, 1)"]
    K1 --> G1["nhóm 2 từ"]
    K2 --> G2(["nhóm 1 từ:<br/>trả về abc"])
```

Lưu ý: khoảng cách có thể **âm** (chữ sau đứng trước trong bảng chữ cái), nên khi ghép thành chuỗi cần dấu phân cách như dấu phẩy để `1,-1` không bị nhầm với `1-1` hay `11`.

```mermaid
flowchart TD
    W["Lấy từ w"] --> K["Tính khóa = dãy w[i+1] − w[i]"]
    K --> M["groups[khóa].append(w)"]
    M --> Q{"Còn từ?"}
    Q -- "Còn" --> W
    Q -- "Hết" --> R(["Trả về từ duy nhất<br/>trong nhóm có kích thước 1"])
```

### Các bước giải

1. Với mỗi từ, tạo khóa là dãy hiệu mã ký tự của các cặp chữ liền kề.
2. Đưa từ vào bảng băm theo khóa.
3. Duyệt các nhóm, trả về từ của nhóm chỉ có một phần tử.

### Độ phức tạp

- **Thời gian:** O(m·n) với m từ, mỗi từ dài n: mỗi chữ cái được xét một lần.
- **Bộ nhớ:** O(m·n) để lưu khóa.

### Sau bài này bạn nên biết

- **Chuẩn hóa rồi băm:** khi định nghĩa "giống nhau" phức tạp, hãy biến mỗi phần tử thành một khóa chuẩn, rồi so sánh khóa.
- Dãy hiệu là một dạng chuẩn hóa **bất biến với phép dịch** (từ `abc` và `xyz` có cùng khóa), hữu ích trong các bài về chuỗi "dịch chuyển".
- Khi ghép số thành chuỗi khóa, luôn dùng **dấu phân cách** để tránh hai dãy khác nhau cho cùng một chuỗi.
- Cũng có thể giải không cần bảng băm: so ba từ đầu để biết khóa "đa số", rồi tìm từ khác khóa đó.

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): nhóm các từ đảo chữ, cùng mẫu khóa chuẩn hóa.
- [249. Group Shifted Strings](https://leetcode.com/problems/group-shifted-strings/): nhóm các chuỗi bằng đúng dãy khoảng cách như bài này (có xử lý vòng quanh bảng chữ cái).
- [136. Single Number](05-toan-va-bit.md#p0136): tìm phần tử "lạc" xuất hiện một lần trong mảng, bằng XOR thay vì bảng băm.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p2453"></a>2453. Destroy Sequential Targets

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/destroy-sequential-targets/) · [Lời giải 4 ngôn ngữ](../../medium/2453-destroy-sequential-targets/)

### Bài toán hỏi gì

Có một dãy mục tiêu (số nguyên dương) và một bước nhảy `space`. Chọn một phần tử của dãy làm "hạt giống" `s`; máy sẽ phá hủy mọi mục tiêu có giá trị `s`, `s + space`, `s + 2·space`, ... Hãy chọn hạt giống phá được nhiều mục tiêu nhất; nếu hòa, chọn hạt giống nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** thử từng phần tử làm hạt giống, rồi đếm các mục tiêu `x ≥ s` mà `(x − s)` chia hết cho `space`: O(n²), quá chậm với n = 10⁵.
- **Câu hỏi đúng:** khi nào hai mục tiêu `a` và `b` bị phá bởi **cùng** một hạt giống? Khi cả hai cách `s` một bội số của `space`, tức là `a mod space = b mod space`. Vậy các mục tiêu chia thành các **lớp đồng dư** theo `space`.
- Trong một lớp, nếu chọn phần tử **nhỏ nhất** làm hạt giống thì nó với tới được mọi phần tử khác của lớp (vì chúng đều lớn hơn hoặc bằng và cùng số dư). Một hạt giống không bao giờ với tới lớp khác.
- Kết luận: số mục tiêu bị phá khi chọn hạt giống tối ưu trong một lớp = **kích thước lớp**. Bài toán rút về: đếm kích thước mỗi lớp, tìm lớp lớn nhất, rồi lấy phần tử nhỏ nhất trong các lớp lớn nhất.

### Kiến thức cần có trước

- Phép chia lấy dư và khái niệm đồng dư.
- Đếm tần suất bằng bảng băm (`Counter`, `Map`, `Dictionary`).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 7, 8, 1, 1, 5]`, `space = 2`: chia theo số dư khi chia cho 2.

```mermaid
flowchart LR
    subgraph R1["Dư 1: 5 phần tử"]
        a1["3"]
        a2["7"]
        a3["1"]
        a4["1"]
        a5["5"]
    end
    subgraph R0["Dư 0: 1 phần tử"]
        b1["8"]
    end
    R1 --> ANS(["Lớp lớn nhất là dư 1<br/>phần tử nhỏ nhất: 1"])
```

Chọn `s = 1` thì phá được 1, 1, 3, 5, 7: đúng 5 mục tiêu, bằng kích thước lớp dư 1.

```mermaid
flowchart TD
    C["Đếm count[x mod space]<br/>cho mọi x"] --> M["best = giá trị đếm lớn nhất"]
    M --> F["Duyệt lại nums:<br/>giữ x nhỏ nhất có count[x mod space] = best"]
    F --> R(["Trả về x đó"])
```

### Các bước giải

1. Đếm số phần tử theo từng số dư `x mod space`.
2. Tìm số đếm lớn nhất `best`.
3. Duyệt lại mảng, trả về `x` nhỏ nhất có lớp đồng dư đạt `best`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt mảng.
- **Bộ nhớ:** O(n) cho bảng đếm (tối đa n số dư khác nhau).

### Sau bài này bạn nên biết

- Câu "cách nhau một bội số của k" gần như luôn là tín hiệu **nhóm theo số dư modulo k**.
- Khi lựa chọn tối ưu trong nhóm là hiển nhiên (ở đây: phần tử nhỏ nhất), bài toán tối ưu hóa biến thành bài **đếm**.
- Chú ý tiêu chí phụ khi hòa: phải lấy **giá trị** nhỏ nhất, không phải số dư nhỏ nhất hay chỉ số nhỏ nhất.
- `space` có thể lớn hơn mọi giá trị; khi đó mỗi số là một lớp riêng, đáp án là phần tử nhỏ nhất (nếu không có trùng lặp).

### Bài nâng cao gợi ý

- [974. Subarray Sums Divisible by K](18-mang-cong-don-va-cay-fenwick.md#p0974): đếm theo số dư của tổng tiền tố.
- [1010. Pairs of Songs With Total Durations Divisible by 60](#p1010): ghép cặp dựa trên số dư bù nhau.
- [2342. Max Sum of a Pair With Equal Sum of Digits](#p2342): cùng ý "nhóm theo một khóa rồi tối ưu trong nhóm".

### Bài liên quan (cùng tag)

- [169. Majority Element](#p0169) (Array, Counting, Hash Table)
- [229. Majority Element II](#p0229) (Array, Counting, Hash Table)
- [347. Top K Frequent Elements](#p0347) (Array, Counting, Hash Table)
- [594. Longest Harmonious Subsequence](#p0594) (Array, Counting, Hash Table)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Hash Table)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table)

---

## <a id="p2475"></a>2475. Number of Unequal Triplets in Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-unequal-triplets-in-array/) · [Lời giải 4 ngôn ngữ](../../easy/2475-number-of-unequal-triplets-in-array/)

### Bài toán hỏi gì

Đếm số bộ ba chỉ số `i < j < k` mà ba giá trị tương ứng **đôi một khác nhau**.

### Cách nghĩ

- **Ngây thơ:** ba vòng lặp lồng nhau, O(n³). Với `n ≤ 100` thì vẫn chạy được, nhưng có cách đếm thông minh hơn và tổng quát cho `n` lớn.
- **Quan sát 1: thứ tự chỉ số không quan trọng.** Chọn bất kỳ ba phần tử có ba giá trị khác nhau, luôn có đúng một cách xếp chúng theo chỉ số tăng dần. Vậy chỉ cần đếm **tập ba phần tử** thuộc ba **nhóm giá trị** khác nhau.
- **Quan sát 2: đếm theo nhóm ở giữa.** Gom các phần tử theo giá trị và xếp các nhóm theo một thứ tự cố định bất kỳ. Mỗi bộ ba hợp lệ lấy từ ba nhóm khác nhau, và có đúng một nhóm đứng **giữa** trong thứ tự đó. Với nhóm kích thước `c`, có `before` phần tử ở các nhóm trước và `after = n − before − c` phần tử ở các nhóm sau, nhóm này là nhóm giữa của đúng `before · c · after` bộ ba.
- Cộng qua mọi nhóm, mỗi bộ ba được đếm đúng một lần: O(n).

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm.
- Nguyên lý nhân trong tổ hợp: chọn độc lập từ ba nhóm thì nhân số cách.
- Kỹ thuật "cố định phần tử giữa", như [15. 3Sum](02-hai-con-tro.md#p0015).

### Ý tưởng và sơ đồ

Ví dụ `nums = [4, 4, 2, 4, 3]`, `n = 5`. Các nhóm: `4` (3 phần tử), `2` (1 phần tử), `3` (1 phần tử):

```mermaid
flowchart LR
    G1["Nhóm 4: c = 3<br/>before 0, after 2<br/>0 · 3 · 2 = 0"] --> G2["Nhóm 2: c = 1<br/>before 3, after 1<br/>3 · 1 · 1 = 3"]
    G2 --> G3["Nhóm 3: c = 1<br/>before 4, after 0<br/>4 · 1 · 0 = 0"]
    G3 --> R(["Tổng 3"])
```

Vì sao mỗi bộ ba chỉ được đếm một lần:

```mermaid
flowchart TD
    T["Bộ ba giá trị khác nhau<br/>thuộc nhóm A, B, C"] --> O["Theo thứ tự nhóm cố định,<br/>đúng một nhóm đứng giữa"]
    O --> M["Bộ ba chỉ được tính<br/>khi xét nhóm giữa đó"]
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi giá trị.
2. Duyệt các tần suất, giữ biến `before` = tổng phần tử của các nhóm đã xét.
3. Với tần suất `c`: cộng `before · c · (n − before − c)` vào đáp án, rồi `before += c`.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho bảng tần suất.

### Sau bài này bạn nên biết

- Khi điều kiện chỉ phụ thuộc **giá trị** mà không phụ thuộc vị trí, ràng buộc `i < j < k` thường "miễn phí": đếm tập rồi xếp thứ tự.
- Mẫu **"đếm theo phần tử giữa"**: với mỗi ứng viên ở giữa, nhân số lựa chọn bên trái với bên phải.
- Cách khác: lấy tổng số bộ ba `C(n, 3)` trừ đi các bộ có ít nhất hai giá trị bằng nhau (phần bù). Cũng O(n), nhưng dễ đếm trùng hơn.

### Bài nâng cao gợi ý

- [1395. Count Number of Teams](18-mang-cong-don-va-cay-fenwick.md#p1395): đếm bộ ba tăng hoặc giảm, cũng cố định phần tử giữa rồi nhân trái với phải.
- [2367. Number of Arithmetic Triplets](#p2367): bộ ba theo điều kiện giá trị, dùng bảng băm.
- [1512. Number of Good Pairs](#p1512): phiên bản cặp, đếm theo tần suất.
- [15. 3Sum](02-hai-con-tro.md#p0015): tìm bộ ba có tổng bằng 0, cố định một phần tử rồi dùng hai con trỏ.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Hash Table, Sorting)

---

## <a id="p2488"></a>2488. Count Subarrays With Median K

**Độ khó:** Khó · **Tag:** Array, Hash Table, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-subarrays-with-median-k/) · [Lời giải 4 ngôn ngữ](../../hard/2488-count-subarrays-with-median-k/)

### Bài toán hỏi gì

Mảng `nums` là một hoán vị của `1..n`. Đếm số mảng con liên tiếp có **trung vị** đúng bằng `k`, trong đó trung vị là phần tử ở giữa sau khi sắp xếp (độ dài chẵn thì lấy phần tử giữa bên trái).

### Cách nghĩ

- **Ngây thơ:** duyệt mọi mảng con, sắp xếp rồi lấy phần tử giữa: O(n³ log n). Cải tiến bằng cách mở rộng dần và giữ cấu trúc dữ liệu có thứ tự vẫn còn O(n² log n), quá chậm với n = 10⁵.
- **Câu hỏi mở khóa:** để biết `k` có phải trung vị hay không, ta có cần biết **giá trị cụ thể** của các phần tử khác không? Không. Ta chỉ cần biết mỗi phần tử **lớn hơn** hay **nhỏ hơn** `k`. Vì là hoán vị nên không có phần tử nào bằng `k` ngoài chính nó.
- Thay mỗi phần tử bằng `+1` (lớn hơn `k`) hoặc `-1` (nhỏ hơn `k`). Gọi tổng này là **độ cân bằng**. Mảng con chứa `k` có trung vị `k` khi và chỉ khi:
  - độ dài lẻ: số lớn hơn = số nhỏ hơn, tức cân bằng **0**;
  - độ dài chẵn: phần tử giữa bên trái là `k` nghĩa là số lớn hơn nhiều hơn số nhỏ hơn đúng 1, tức cân bằng **1**.
- Mảng con bắt buộc phải chứa vị trí `p` của `k`. Ta tách nó thành **phần trái** (kết thúc ngay trước `p`, có thể rỗng) và **phần phải** (bắt đầu tại `p`). Độ cân bằng tổng = `L + R`. Yêu cầu `L + R ∈ {0, 1}` tức `L = -R` hoặc `L = 1 - R`.
- Đây đúng là mẫu **"phần bù" với bảng băm** của bài Two Sum, chỉ khác là ta đếm thay vì tìm chỉ số: đếm tần suất mọi `L` có thể, rồi với mỗi `R` cộng số lần xuất hiện của hai giá trị cần thiết.

### Kiến thức cần có trước

- Định nghĩa trung vị và cách đếm "bao nhiêu phần tử lớn hơn / nhỏ hơn".
- Mẫu phần bù với bảng băm như [1. Two Sum](#p0001).
- Đếm mảng con bằng tổng tiền tố và bảng băm, như [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 2, 1, 4, 5]`, `k = 4`, nên `p = 3`. Đổi dấu: `3 → -1`, `2 → -1`, `1 → -1`, `5 → +1`.

```mermaid
flowchart LR
    subgraph T["Phần trái: đi từ p-1 về 0"]
        L0["rỗng: L = 0"] --> L1["thêm 1: L = -1"] --> L2["thêm 2: L = -2"] --> L3["thêm 3: L = -3"]
    end
    subgraph P["Phần phải: đi từ p tới cuối"]
        R0["[4]: R = 0<br/>cần L = 0 hoặc 1<br/>+1"] --> R1["[4,5]: R = 1<br/>cần L = -1 hoặc 0<br/>+2"]
    end
    T --> C["Bảng đếm L:<br/>{0:1, -1:1, -2:1, -3:1}"] --> P
    P --> A(["Tổng = 3"])
```

Ba mảng con đó là `[4]`, `[4, 5]` và `[1, 4, 5]`. Sơ đồ quyết định cho mỗi đầu phải:

```mermaid
flowchart TD
    S["Đầu phải j ≥ p, cân bằng R"] --> Q1{"Có bao nhiêu đầu trái cho L = -R?"}
    Q1 --> A1["Mảng con độ dài lẻ<br/>có trung vị k"]
    S --> Q2{"Có bao nhiêu đầu trái cho L = 1 - R?"}
    Q2 --> A2["Mảng con độ dài chẵn<br/>có trung vị k"]
    A1 --> SUM["ans += count[-R] + count[1 - R]"]
    A2 --> SUM
```

Vì sao hai trường hợp không trùng nhau? Độ cân bằng 0 và 1 khác tính chẵn lẻ, tương ứng độ dài lẻ và chẵn, nên mỗi mảng con được đếm đúng một lần.

### Các bước giải

1. Tìm `p` là chỉ số của `k`.
2. Khởi tạo `count = {0: 1}` (phần trái rỗng), `bal = 0`.
3. Đi `i` từ `p - 1` về 0: cộng `+1` nếu `nums[i] > k`, ngược lại `-1`; tăng `count[bal]`.
4. Đặt lại `bal = 0`. Đi `j` từ `p` đến cuối: với `j > p` cập nhật `bal` như trên; cộng `count[-bal] + count[1 - bal]` vào đáp án.
5. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử được xét một lần ở một trong hai phía.
- **Bộ nhớ:** O(n) cho bảng đếm (độ cân bằng nằm trong khoảng `[-n, n]`, có thể thay bảng băm bằng mảng dịch chỉ số).

### Sau bài này bạn nên biết

- **Rút gọn về dấu so sánh:** khi chỉ có thứ tự tương đối với một mốc là quan trọng, thay giá trị bằng `+1/-1` sẽ biến bài toán thứ tự thành bài toán tổng.
- **Tách tại điểm bắt buộc:** nếu mọi mảng con hợp lệ phải đi qua một vị trí cố định, hãy đếm riêng hai phía rồi ghép bằng bảng băm thay vì dùng tổng tiền tố toàn mảng.
- Cẩn thận định nghĩa trung vị của độ dài chẵn: ở đây là phần tử **giữa bên trái**, nên giá trị cho phép là 0 và **1**, không phải 0 và -1.
- Tính chất "các phần tử khác nhau" là điều kiện quan trọng; nếu có phần tử trùng `k` thì lập luận cần sửa lại.

### Bài nâng cao gợi ý

- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525): cùng mẹo đổi phần tử thành `+1/-1` rồi tìm đoạn có tổng 0.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): nền tảng đếm mảng con bằng tổng tiền tố và bảng băm.
- [480. Sliding Window Median](03-cua-so-truot.md#p0480): trung vị trên cửa sổ trượt, cần cấu trúc dữ liệu giữ thứ tự.
- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): duy trì trung vị khi phần tử đến liên tục bằng hai heap.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523) (Array, Hash Table, Prefix Sum)
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525) (Array, Hash Table, Prefix Sum)
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560) (Array, Hash Table, Prefix Sum)
- [930. Binary Subarrays With Sum](03-cua-so-truot.md#p0930) (Array, Hash Table, Prefix Sum)
- [974. Subarray Sums Divisible by K](18-mang-cong-don-va-cay-fenwick.md#p0974) (Array, Hash Table, Prefix Sum)
- [1074. Number of Submatrices That Sum to Target](18-mang-cong-don-va-cay-fenwick.md#p1074) (Array, Hash Table, Prefix Sum)

---

## <a id="p2501"></a>2501. Longest Square Streak in an Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Binary Search, Dynamic Programming, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-square-streak-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/2501-longest-square-streak-in-an-array/)

### Bài toán hỏi gì

Chọn một dãy con của mảng sao cho khi sắp xếp lại, mỗi phần tử bằng **bình phương** phần tử đứng trước, và dãy dài ít nhất 2. Trả về độ dài lớn nhất của dãy như vậy, hoặc `-1` nếu không có.

### Cách nghĩ

- **Ngây thơ:** thử mọi dãy con: số dãy con là 2^n, không khả thi.
- **Quan sát 1:** vì được phép sắp xếp phần tử đã chọn, **thứ tự trong mảng gốc không quan trọng**. Chỉ cần biết giá trị nào có mặt, tức là một **tập hợp**.
- **Quan sát 2:** khi đã biết phần tử nhỏ nhất `x` của chuỗi, cả chuỗi bị **ép buộc**: `x, x², x⁴, x⁸, ...`. Không có lựa chọn nào khác, nên không cần quy hoạch động phức tạp, chỉ cần "đi theo xích".
- **Quan sát 3:** giá trị tối đa là 10^5. Bắt đầu từ 2 thì `2 → 4 → 16 → 256 → 65536 → 4·10^9`, tức xích dài tối đa khoảng 5 mắt. Vậy đi theo xích từ **mọi** giá trị vẫn chỉ tốn O(n · 5).
- Câu hỏi "giá trị này có mặt không?" lặp đi lặp lại là dấu hiệu của **bảng băm / tập hợp băm**.

### Kiến thức cần có trước

- Tập hợp băm (`set`, `Set`, `HashSet`): tra cứu trung bình O(1).
- Ý tưởng "đi theo xích" giống [128. Longest Consecutive Sequence](#p0128) (dãy số liên tiếp dài nhất), nhưng bước nhảy là bình phương thay vì cộng 1.
- Tràn số: `10^5 · 10^5 = 10^10` vượt kiểu `int` 32 bit.

### Ý tưởng và sơ đồ

Ví dụ `nums = [4, 3, 6, 16, 8, 2]`, tập hợp `{2, 3, 4, 6, 8, 16}`:

```mermaid
flowchart LR
    A["2 (có)"] --> B["4 (có)"]
    B --> C["16 (có)"]
    C --> D["256 (không có)"]
    D --> R(["Xích từ 2 dài 3"])
    E["3 (có)"] --> F["9 (không có)"]
    F --> R2(["Xích từ 3 dài 1"])
```

Quy trình cho mỗi giá trị khởi đầu:

```mermaid
flowchart TD
    S["cur = x, len = 0"] --> Q{"cur có trong tập?"}
    Q -- "có" --> U["len = len + 1<br/>cur = cur * cur"]
    U --> Q
    Q -- "không" --> M["best = max(best, len)"]
    M --> K{"best >= 2?"}
    K -- "có" --> O1(["trả về best"])
    K -- "không" --> O2(["trả về -1"])
```

### Các bước giải

1. Đưa mọi giá trị vào một tập hợp băm (phần tử trùng không giúp ích).
2. Với mỗi giá trị `x` trong tập, bình phương liên tục chừng nào giá trị hiện tại còn trong tập, đếm số mắt xích.
3. Giữ độ dài lớn nhất; nếu nó ít nhất 2 thì trả về, ngược lại trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(n), vì mỗi xích dài tối đa khoảng 5 mắt khi giá trị không vượt 10^5.
- **Bộ nhớ:** O(n) cho tập hợp.

### Sau bài này bạn nên biết

- Khi đề cho "dãy con, được sắp xếp lại", hãy coi dữ liệu là **tập hợp giá trị**, bỏ qua vị trí.
- Một quan hệ "phần tử sau được xác định duy nhất từ phần tử trước" biến bài toán thành **đi theo xích** trên bảng băm.
- Ràng buộc giá trị nhỏ (10^5) kết hợp với tăng trưởng cực nhanh (bình phương) cho giới hạn độ dài xích rất nhỏ; luôn ước lượng điều này trước khi lo về độ phức tạp.
- Dùng `long` khi bình phương trong C#/Java, nếu không `cur * cur` sẽ tràn và có thể "trúng" nhầm một giá trị trong tập.
- Có thể tránh tính lại bằng cách chỉ bắt đầu từ `x` không phải bình phương của phần tử nào khác, nhưng ở đây không cần.

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](#p0128): cùng kỹ thuật "chỉ bắt đầu xích từ đầu xích" trên tập băm, bước nhảy là +1.
- [1218. Longest Arithmetic Subsequence of Given Difference](10-quy-hoach-dong.md#p1218): xích có bước cố định nhưng phải giữ thứ tự, cần DP với bảng băm.
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048): xích giữa các chuỗi, mỗi bước thêm một ký tự, DP trên giá trị đã sắp xếp.
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): dạng tổng quát khi bước kế tiếp không bị ép buộc.

### Bài liên quan (cùng tag)

- [792. Number of Matching Subsequences](#p0792) (Array, Binary Search, Dynamic Programming, Hash Table, Sorting)
- [2008. Maximum Earnings From Taxi](10-quy-hoach-dong.md#p2008) (Array, Binary Search, Dynamic Programming, Hash Table, Sorting)
- [2713. Maximum Strictly Increasing Cells in a Matrix](14-do-thi-bfs-dfs.md#p2713) (Array, Binary Search, Dynamic Programming, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Binary Search, Hash Table, Sorting)
- [349. Intersection of Two Arrays](#p0349) (Array, Binary Search, Hash Table, Sorting)
- [350. Intersection of Two Arrays II](#p0350) (Array, Binary Search, Hash Table, Sorting)

---

## <a id="p2506"></a>2506. Count Pairs Of Similar Strings

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String, Bit Manipulation, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-pairs-of-similar-strings/) · [Lời giải 4 ngôn ngữ](../../easy/2506-count-pairs-of-similar-strings/)

### Bài toán hỏi gì

Hai từ gọi là "giống nhau" nếu chúng dùng **cùng một tập chữ cái** (không quan tâm mỗi chữ xuất hiện bao nhiêu lần). Đếm số cặp chỉ số `i < j` mà hai từ giống nhau.

### Cách nghĩ

- **Ngây thơ:** so sánh mọi cặp, mỗi lần dựng tập chữ cái của hai từ: O(n² · L). Với n nhỏ thì vẫn chạy, nhưng có cách đẹp hơn.
- **Câu hỏi đúng:** "hai từ giống nhau" là một **quan hệ tương đương**: nó chỉ phụ thuộc vào một "dấu vân tay" của từng từ (tập chữ cái). Vậy ta chuẩn hóa mỗi từ thành dấu vân tay, rồi bài toán chỉ còn là **đếm cặp giá trị bằng nhau**.
- **Biểu diễn tập chữ cái thế nào?** Chỉ có 26 chữ thường, nên một số nguyên 26 bit là đủ: bit `c` bật khi chữ `c` xuất hiện. So sánh hai tập chỉ còn là so sánh hai số.
- **Đếm cặp bằng nhau:** đi một lượt, mỗi từ ghép cặp với **mọi từ trước đó** có cùng mặt nạ. Dùng bảng băm đếm số lần gặp từng mặt nạ, giống [1512. Number of Good Pairs](#p1512).

### Kiến thức cần có trước

- Phép toán bit: `1 << k`, phép OR `|`.
- Bảng băm đếm tần suất.
- Đếm cặp bằng nhau trong một lượt: cộng số lần đã gặp trước khi tăng.

### Ý tưởng và sơ đồ

Ví dụ `["aba", "aabb", "abcd", "bac", "aabc"]`:

```mermaid
flowchart LR
    W1["aba"] --> M1["mặt nạ {a,b}"]
    W2["aabb"] --> M1
    W3["abcd"] --> M2["mặt nạ {a,b,c,d}"]
    W4["bac"] --> M3["mặt nạ {a,b,c}"]
    W5["aabc"] --> M3
    M1 --> C1["2 từ: 1 cặp"]
    M2 --> C2["1 từ: 0 cặp"]
    M3 --> C3["2 từ: 1 cặp"]
    C1 --> R(["Tổng = 2"])
    C2 --> R
    C3 --> R
```

Một nhóm có `t` từ cùng mặt nạ đóng góp `t·(t-1)/2` cặp; cách cộng dồn "số từ đã gặp" trong một lượt cho đúng con số này.

### Các bước giải

1. Tạo bảng băm `count` từ mặt nạ sang số từ đã gặp.
2. Với mỗi từ, dựng mặt nạ bằng cách OR `1 << (chữ - 'a')` cho từng ký tự.
3. Cộng `count[mặt nạ]` vào đáp án, rồi tăng `count[mặt nạ]` thêm 1.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ).
- **Bộ nhớ:** O(n) cho bảng băm (tối đa n mặt nạ khác nhau).

### Sau bài này bạn nên biết

- Với quan hệ tương đương, hãy tìm một **khóa chuẩn hóa** cho từng phần tử rồi nhóm theo khóa; đây cũng là ý tưởng của [49. Group Anagrams](#p0049) (khóa là từ đã sắp xếp).
- Tập con của một bảng chữ cái nhỏ biểu diễn gọn bằng **mặt nạ bit**: so sánh, hợp, giao đều O(1).
- Mẫu "đếm cặp bằng nhau": cộng số lần đã gặp **trước** khi tăng bộ đếm, để không ghép một phần tử với chính nó.
- Phân biệt "cùng tập chữ cái" (mặt nạ) với "cùng số lượng từng chữ" (anagram, cần mảng đếm 26 phần tử).

### Bài nâng cao gợi ý

- [49. Group Anagrams](#p0049): nhóm từ theo khóa chuẩn hóa, ở đây khóa là bộ đếm/từ đã sắp xếp.
- [318. Maximum Product of Word Lengths](05-toan-va-bit.md#p0318): dùng mặt nạ chữ cái để kiểm tra hai từ không chung chữ nào trong O(1).
- [1512. Number of Good Pairs](#p1512): phiên bản gốc của đếm cặp bằng nhau.
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915): mặt nạ bit kết hợp đếm tiền tố, khó hơn đáng kể.

### Bài liên quan (cùng tag)

- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Counting, Hash Table, String)
- [1684. Count the Number of Consistent Strings](#p1684) (Array, Bit Manipulation, Counting, Hash Table, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Array, Counting, Hash Table, String)
- [811. Subdomain Visit Count](#p0811) (Array, Counting, Hash Table, String)
- [819. Most Common Word](#p0819) (Array, Counting, Hash Table, String)

---

## <a id="p2512"></a>2512. Reward Top K Students

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/reward-top-k-students/) · [Lời giải 4 ngôn ngữ](../../medium/2512-reward-top-k-students/)

### Bài toán hỏi gì

Mỗi học sinh có một bản nhận xét. Mỗi từ khen trong đó được **+3 điểm**, mỗi từ chê bị **-1 điểm**. Xếp hạng học sinh theo điểm giảm dần (bằng điểm thì mã số nhỏ hơn đứng trước) và trả về mã số của `k` học sinh đứng đầu.

### Cách nghĩ

- **Ngây thơ:** với mỗi từ trong bản nhận xét, quét cả danh sách từ khen và từ chê để xem nó thuộc loại nào: O(L · (P + N)), chậm khi danh sách dài.
- **Câu hỏi lặp lại** "từ này là khen, chê hay không là gì?" là dấu hiệu của **bảng băm**. Gộp hai danh sách vào một bảng từ → trọng số (`+3` hoặc `-1`), mỗi lần tra O(1). Đề đảm bảo không có từ nào vừa khen vừa chê nên một bảng là an toàn.
- Sau khi có điểm, phần còn lại là **sắp xếp với khóa hai thành phần**: điểm giảm dần, mã số tăng dần. Lấy `k` phần tử đầu.
- Có thể dùng heap kích thước `k` để được O(n log k), nhưng sắp xếp toàn bộ đơn giản hơn và đủ nhanh với n tới 10^4.

### Kiến thức cần có trước

- Bảng băm ánh xạ chuỗi sang số.
- Tách chuỗi theo khoảng trắng.
- Sắp xếp với bộ so sánh tùy chỉnh (khóa nhiều cấp).

### Ý tưởng và sơ đồ

Luồng xử lý tổng quát:

```mermaid
flowchart LR
    P["Từ khen: +3"] --> W["Bảng băm<br/>từ → trọng số"]
    N["Từ chê: -1"] --> W
    W --> S["Chấm điểm từng<br/>bản nhận xét"]
    R["Các bản nhận xét"] --> S
    S --> O["Sắp xếp theo<br/>(điểm giảm, mã tăng)"]
    O --> K(["Lấy k mã đầu tiên"])
```

Ví dụ: khen = `{smart, brilliant, studious}`, chê = `{not}`, học sinh 1: "this student is not studious", học sinh 2: "the student is smart":

```mermaid
flowchart TD
    A["HS 1: not (-1), studious (+3)"] --> A2["điểm 2"]
    B["HS 2: smart (+3)"] --> B2["điểm 3"]
    A2 --> C["Xếp hạng: HS 2 (3), HS 1 (2)"]
    B2 --> C
    C --> D(["k = 2: [2, 1]"])
```

### Các bước giải

1. Tạo bảng `weight`: mỗi từ khen gán 3, mỗi từ chê gán -1.
2. Với mỗi bản nhận xét, tách theo dấu cách và cộng trọng số các từ có trong bảng.
3. Tạo danh sách cặp `(điểm, mã số)`, sắp xếp theo điểm giảm dần, mã số tăng dần.
4. Trả về mã số của `k` cặp đầu.

### Độ phức tạp

- **Thời gian:** O(P + N + L + n log n), với `L` là tổng độ dài các bản nhận xét.
- **Bộ nhớ:** O(P + N + n).

### Sau bài này bạn nên biết

- Biến "tra cứu trong danh sách" thành "tra cứu trong bảng băm" là bước tối ưu hóa đầu tiên nên nghĩ tới.
- Sắp xếp khóa nhiều cấp: trong Python dùng `(-điểm, mã)`; trong JS/C# viết bộ so sánh rõ ràng cho cả hai cấp.
- Chú ý **chiều** của từng khóa (điểm giảm, mã tăng); đảo nhầm một chiều là lỗi phổ biến.
- Bài "top k" có thể dùng heap kích thước `k` khi `n` rất lớn và `k` nhỏ.
- So khớp **nguyên từ**, không phải chuỗi con: tách theo dấu cách rồi tra bảng, đừng dùng `includes`.

### Bài nâng cao gợi ý

- [692. Top K Frequent Words](#p0692): top k với khóa hai cấp (tần suất giảm, từ điển tăng), giải bằng sắp xếp hoặc heap.
- [347. Top K Frequent Elements](#p0347): top k bằng heap hoặc bucket sort.
- [1636. Sort Array by Increasing Frequency](#p1636): thêm một ví dụ về sắp xếp với khóa nhiều cấp.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](#p0692) (Array, Hash Table, Heap (Priority Queue), Sorting, String)
- [2456. Most Popular Video Creator](17-sap-xep-heap-chia-de-tri.md#p2456) (Array, Hash Table, Heap (Priority Queue), Sorting, String)
- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting, String)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue), Sorting, String)
- [347. Top K Frequent Elements](#p0347) (Array, Hash Table, Heap (Priority Queue), Sorting)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Hash Table, Heap (Priority Queue), Sorting, String)

---

## <a id="p2531"></a>2531. Make Number of Distinct Characters Equal

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/make-number-of-distinct-characters-equal/) · [Lời giải 4 ngôn ngữ](../../medium/2531-make-number-of-distinct-characters-equal/)

### Bài toán hỏi gì

Có hai chuỗi chữ thường. Bắt buộc thực hiện đúng một lần hoán đổi: lấy một ký tự ở chuỗi thứ nhất đổi với một ký tự ở chuỗi thứ hai. Hỏi có cách đổi nào khiến hai chuỗi có **số chữ cái khác nhau** bằng nhau không.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp vị trí `(i, j)`, đổi thật, đếm lại số chữ khác nhau: O(n·m·(n + m)), quá chậm với chuỗi dài 10^5.
- **Quan sát 1:** vị trí không quan trọng, chỉ **chữ cái** quan trọng. Đổi `a` ở vị trí 3 hay `a` ở vị trí 7 cho kết quả như nhau. Vậy chỉ có tối đa 26 × 26 = 676 trường hợp thật sự khác nhau.
- **Quan sát 2:** không cần đổi thật rồi đếm lại. Từ bảng đếm ta suy ra ngay số chữ khác nhau mới:
  - chuỗi 1 mất một chữ khác nhau nếu `a` chỉ xuất hiện đúng 1 lần ở đó;
  - chuỗi 1 được thêm một chữ khác nhau nếu `b` chưa từng có ở đó;
  - chuỗi 2 tương tự với `b` đi ra và `a` đi vào.
- **Bẫy:** khi `a == b` thì phép đổi không làm gì cả; không được áp công thức trên (nó sẽ trừ rồi cộng sai). Xét riêng: chỉ cần `d1 == d2` sẵn.

### Kiến thức cần có trước

- Mảng đếm 26 phần tử cho chữ cái thường.
- Tư duy "thu gọn không gian thử" từ vị trí sang giá trị.
- Bài đếm chữ cơ bản: [242. Valid Anagram](#p0242).

### Ý tưởng và sơ đồ

Với mỗi cặp chữ `(a, b)`, `a` có trong chuỗi 1 và `b` có trong chuỗi 2:

```mermaid
flowchart TD
    S["Cặp chữ (a, b)"] --> E{"a == b?"}
    E -- "Có" --> T{"d1 == d2?"}
    T -- "Có" --> Y(["true"])
    T -- "Không" --> N["Thử cặp khác"]
    E -- "Không" --> C["n1 = d1 - [c1(a) = 1] + [c1(b) = 0]<br/>n2 = d2 - [c2(b) = 1] + [c2(a) = 0]"]
    C --> Q{"n1 == n2?"}
    Q -- "Có" --> Y
    Q -- "Không" --> N
```

Ví dụ `word1 = "abcc"`, `word2 = "aab"`: `d1 = 3`, `d2 = 2`. Thử `a = 'c'`, `b = 'a'`: `c` xuất hiện 2 lần ở chuỗi 1 nên không mất; `a` đã có ở chuỗi 1 nên không thêm, `n1 = 3`. Ở chuỗi 2, `a` xuất hiện 2 lần nên không mất; `c` chưa có nên thêm, `n2 = 3`. Bằng nhau, trả về `true`.

### Các bước giải

1. Đếm chữ cái của hai chuỗi vào `c1`, `c2`; tính `d1`, `d2`.
2. Duyệt mọi `a` có `c1[a] > 0` và mọi `b` có `c2[b] > 0`.
3. Nếu `a == b`: thành công khi `d1 == d2`.
4. Ngược lại tính `n1`, `n2` theo công thức; thành công khi bằng nhau.
5. Không cặp nào được thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n + m + 26²).
- **Bộ nhớ:** O(26).

### Sau bài này bạn nên biết

- Khi phép biến đổi chỉ phụ thuộc vào **giá trị** chứ không phụ thuộc vị trí, hãy duyệt trên tập giá trị (thường rất nhỏ).
- Cập nhật đại lượng tổng hợp (ở đây là số chữ khác nhau) theo kiểu **delta**, thay vì tính lại từ đầu.
- Luôn kiểm tra trường hợp hai đối tượng trùng nhau (`a == b`), nơi công thức delta thường sai.

### Bài nâng cao gợi ý

- [1657. Determine if Two Strings Are Close](#p1657): so sánh hai chuỗi qua tập chữ và đa tập tần suất.
- [859. Buddy Strings](#p0859): đúng một lần hoán đổi trong cùng một chuỗi, cũng có bẫy chữ trùng.
- [1347. Minimum Number of Steps to Make Two Strings Anagram](#p1347): so sánh hai bảng đếm để suy ra số thao tác.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p2549"></a>2549. Count Distinct Numbers on Board

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Math, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/count-distinct-numbers-on-board/) · [Lời giải 4 ngôn ngữ](../../easy/2549-count-distinct-numbers-on-board/)

### Bài toán hỏi gì

Trên bảng ban đầu chỉ có số `n`. Mỗi ngày, với mỗi số `x` trên bảng, ta viết thêm mọi số `i` trong khoảng `1..n` thỏa `x % i == 1`. Sau một thời gian rất dài, trên bảng có bao nhiêu số khác nhau?

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng ngày bằng một tập hợp cho tới khi không còn số mới. Với n ≤ 100 cách này chạy được, nhưng ta bỏ lỡ bài học chính.
- **Câu hỏi đúng:** với một số `x`, có số nào **luôn** thỏa `x % i == 1` không? Có: `i = x - 1`, vì `x = 1·(x - 1) + 1`, miễn là `x - 1 ≥ 2` (khi `x - 1 = 1` thì `x % 1 = 0`).
- Vậy từ `n` ta sinh ra `n - 1`, từ `n - 1` sinh ra `n - 2`, ..., cho tới 2. Số 1 không bao giờ xuất hiện vì mọi số chia cho 1 đều dư 0.
- Kết quả: bảng chứa đúng các số `2..n`, tức `n - 1` số. Trường hợp đặc biệt `n = 1`: bảng chỉ có số 1, đáp án là 1.

### Kiến thức cần có trước

- Phép chia lấy dư và đẳng thức `x = q·d + r`.
- Ý tưởng "mô phỏng nhỏ để tìm quy luật".

### Ý tưởng và sơ đồ

Chuỗi sinh số với `n = 5`:

```mermaid
flowchart LR
    A["5"] -- "5 % 4 = 1" --> B["4"]
    B -- "4 % 3 = 1" --> C["3"]
    C -- "3 % 2 = 1" --> D["2"]
    D -- "2 % i = 1 không có i nào mới" --> E(["Bảng: 2, 3, 4, 5"])
```

Quyết định cuối cùng:

```mermaid
flowchart TD
    Q{"n == 1?"} -- "Có" --> R1(["1"])
    Q -- "Không" --> R2(["n - 1"])
```

### Các bước giải

1. Nếu `n == 1`, trả về 1.
2. Ngược lại trả về `n - 1`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhiều bài "mô phỏng" có lời giải đóng; hãy chạy tay vài giá trị nhỏ (n = 1, 2, 3, 5) để thấy quy luật trước khi viết code.
- Luôn kiểm tra trường hợp biên: ở đây `n = 1` phá vỡ công thức chung.
- Nếu chưa chắc về quy luật, mô phỏng bằng tập hợp là một cách tốt để kiểm chứng.

### Bài nâng cao gợi ý

- [1025. Divisor Game](05-toan-va-bit.md#p1025): trò chơi với ước số, đáp án rút gọn về tính chẵn lẻ của n.
- [292. Nim Game](05-toan-va-bit.md#p0292): một bài "tưởng phải mô phỏng" nhưng chỉ cần một phép chia lấy dư.
- [319. Bulb Switcher](05-toan-va-bit.md#p0319): quan sát số ước để đưa mô phỏng về công thức căn bậc hai.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Hash Table, Math)
- [268. Missing Number](#p0268) (Array, Hash Table, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Array, Hash Table, Math)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Array, Hash Table, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Hash Table, Math)
- [447. Number of Boomerangs](#p0447) (Array, Hash Table, Math)

---

## <a id="p2570"></a>2570. Merge Two 2D Arrays by Summing Values

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-two-2d-arrays-by-summing-values/) · [Lời giải 4 ngôn ngữ](../../easy/2570-merge-two-2d-arrays-by-summing-values/)

### Bài toán hỏi gì

Mỗi đầu vào là danh sách các cặp `[id, giá trị]` đã sắp tăng theo `id`, không trùng `id` trong cùng một danh sách. Gộp hai danh sách thành một danh sách sắp theo `id`; `id` có mặt ở cả hai thì giá trị là tổng của hai giá trị.

### Cách nghĩ

- **Cách đơn giản:** dùng bảng băm cộng dồn giá trị theo `id`, rồi sắp xếp các khóa. Đúng, nhưng tốn O((n + m) log(n + m)) cho bước sắp xếp và bỏ phí thông tin "đã sắp xếp sẵn".
- **Câu hỏi đúng:** hai danh sách đã có thứ tự, vậy đây chính là **bước trộn (merge) của merge sort**. Hai con trỏ đi song song, mỗi bước lấy `id` nhỏ hơn.
- Điểm khác duy nhất so với trộn thường: khi hai `id` **bằng nhau**, ta không lấy hai lần mà gộp thành một cặp có giá trị cộng lại và tiến cả hai con trỏ.
- Vì `id` nằm trong khoảng nhỏ (tới 1000), cũng có thể dùng mảng đếm kích thước 1001; nhưng kỹ thuật hai con trỏ tổng quát hơn và không phụ thuộc vào giới hạn giá trị.

### Kiến thức cần có trước

- Hai con trỏ trên hai mảng đã sắp xếp.
- Bước trộn của merge sort, như trong [88. Merge Sorted Array](02-hai-con-tro.md#p0088) và [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021).

### Ý tưởng và sơ đồ

Quyết định ở mỗi bước:

```mermaid
flowchart TD
    S["Còn phần tử ở ít nhất một danh sách"] --> Q{"So sánh id1 và id2"}
    Q -- "id1 nhỏ hơn hoặc danh sách 2 hết" --> A["Lấy cặp từ danh sách 1<br/>i tăng 1"]
    Q -- "id2 nhỏ hơn hoặc danh sách 1 hết" --> B["Lấy cặp từ danh sách 2<br/>j tăng 1"]
    Q -- "Bằng nhau" --> C["Thêm [id, v1 + v2]<br/>i và j cùng tăng"]
    A --> S
    B --> S
    C --> S
```

Ví dụ `nums1 = [[1,2],[2,3],[4,5]]`, `nums2 = [[1,4],[3,2],[4,1]]`:

```mermaid
flowchart LR
    A["id 1 ở cả hai<br/>→ [1, 6]"] --> B["id 2 chỉ ở nums1<br/>→ [2, 3]"]
    B --> C["id 3 chỉ ở nums2<br/>→ [3, 2]"]
    C --> D["id 4 ở cả hai<br/>→ [4, 6]"]
```

### Các bước giải

1. Đặt `i = 0`, `j = 0`, danh sách kết quả rỗng.
2. Trong khi còn phần tử ở ít nhất một bên:
   - Nếu bên 2 đã hết hoặc `id` bên 1 nhỏ hơn: thêm cặp bên 1, tăng `i`.
   - Nếu bên 1 đã hết hoặc `id` bên 2 nhỏ hơn: thêm cặp bên 2, tăng `j`.
   - Ngược lại (bằng nhau): thêm `[id, v1 + v2]`, tăng cả `i` và `j`.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi cặp được xét đúng một lần.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Khi đầu vào **đã sắp xếp**, hãy nghĩ tới hai con trỏ trước khi nghĩ tới bảng băm hay sắp xếp lại.
- Trộn có "gộp khi bằng nhau" là một biến thể hay gặp: hợp hai đa thức thưa, cộng hai vector thưa, gộp hai bảng tần suất đã sắp xếp.
- Cẩn thận điều kiện "một bên đã hết": kiểm tra chỉ số trước khi đọc phần tử để tránh truy cập ngoài mảng.

### Bài nâng cao gợi ý

- [2363. Merge Similar Items](#p2363): cùng ý tưởng gộp theo khóa, nhưng đầu vào chưa sắp xếp.
- [986. Interval List Intersections](02-hai-con-tro.md#p0986): hai con trỏ trên hai danh sách khoảng đã sắp xếp.
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn k danh sách đã sắp xếp, cần thêm hàng đợi ưu tiên.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](#p0349) (Array, Hash Table, Two Pointers)
- [350. Intersection of Two Arrays II](#p0350) (Array, Hash Table, Two Pointers)
- [457. Circular Array Loop](02-hai-con-tro.md#p0457) (Array, Hash Table, Two Pointers)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Two Pointers)
- [532. K-diff Pairs in an Array](#p0532) (Array, Hash Table, Two Pointers)
- [923. 3Sum With Multiplicity](02-hai-con-tro.md#p0923) (Array, Hash Table, Two Pointers)

---

## <a id="p2605"></a>2605. Form Smallest Number From Two Digit Arrays

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/form-smallest-number-from-two-digit-arrays/) · [Lời giải 4 ngôn ngữ](../../easy/2605-form-smallest-number-from-two-digit-arrays/)

### Bài toán hỏi gì

Cho hai mảng gồm các chữ số khác 0, không lặp trong mỗi mảng. Tìm số nguyên dương nhỏ nhất mà trong các chữ số của nó có ít nhất một chữ số thuộc mảng thứ nhất và ít nhất một chữ số thuộc mảng thứ hai.

### Cách nghĩ

- **Ngây thơ:** thử lần lượt 1, 2, 3, ... và kiểm tra từng số. Chạy được vì đáp án không quá 2 chữ số, nhưng không nói lên vì sao.
- **Câu hỏi đúng:** đáp án có thể có **một chữ số** không? Có, khi và chỉ khi có một chữ số nằm trong **cả hai** mảng. Mọi số một chữ số đều nhỏ hơn mọi số hai chữ số, nên nếu có chữ số chung thì lấy chữ số chung nhỏ nhất.
- Không có chữ số chung thì cần ít nhất hai chữ số. Số hai chữ số nhỏ nhất ghép từ `a = min(nums1)` và `b = min(nums2)`, đặt chữ số nhỏ hơn lên hàng chục.
- Bài nhỏ nhưng dạy cách **chia trường hợp theo độ dài đáp án**: so sánh độ dài trước, giá trị sau.

### Kiến thức cần có trước

- Tập hợp (set) để kiểm tra phần tử chung nhanh.
- So sánh số theo số chữ số: số ít chữ số hơn thì nhỏ hơn (khi không có số 0 đứng đầu).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Đưa nums1 vào set"] --> Q{"Có chữ số chung?"}
    Q -- "Có" --> C(["Trả về chữ số chung nhỏ nhất"])
    Q -- "Không" --> M["a = min(nums1), b = min(nums2)"]
    M --> R(["Trả về min(a, b)·10 + max(a, b)"])
```

Ví dụ `nums1 = [4, 1, 3]`, `nums2 = [5, 7]`: không có chữ số chung, `a = 1`, `b = 5`, đáp án `15`. Còn với `[3, 5, 2, 6]` và `[3, 1, 7]` thì chữ số 3 nằm ở cả hai, đáp án là `3`.

### Các bước giải

1. Tạo set từ `nums1`.
2. Duyệt `nums2`, giữ chữ số nhỏ nhất có trong set.
3. Nếu tìm được thì trả về nó.
4. Ngược lại trả về `min(a, b)·10 + max(a, b)` với `a`, `b` là chữ số nhỏ nhất của mỗi mảng.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi mảng duyệt một lần.
- **Bộ nhớ:** O(n) cho set (tối đa 9 phần tử, coi như hằng số).

### Sau bài này bạn nên biết

- Khi tìm "số nhỏ nhất", hãy ưu tiên **ít chữ số** trước rồi mới tới giá trị.
- Phép giao hai tập là bước đầu tiên tự nhiên khi một đối tượng phải thỏa điều kiện của cả hai nhóm.
- Đáp án luôn tồn tại và tối đa 2 chữ số, nên không cần lo tràn số hay trường hợp rỗng.

### Bài nâng cao gợi ý

- [349. Intersection of Two Arrays](#p0349): phép giao hai mảng bằng set.
- [2578. Split With Minimum Sum](05-toan-va-bit.md#p2578): ghép chữ số tham lam để được số nhỏ nhất.
- [179. Largest Number](11-tham-lam.md#p0179): sắp xếp chữ số / số để ghép thành số lớn nhất, so sánh thứ tự khó hơn.

### Bài liên quan (cùng tag)

- [1995. Count Special Quadruplets](#p1995) (Array, Enumeration, Hash Table)
- [2025. Maximum Number of Ways to Partition an Array](18-mang-cong-don-va-cay-fenwick.md#p2025) (Array, Enumeration, Hash Table)
- [2094. Finding 3-Digit Even Numbers](#p2094) (Array, Enumeration, Hash Table)
- [2122. Recover the Original Array](#p2122) (Array, Enumeration, Hash Table)
- [2249. Count Lattice Points Inside a Circle](05-toan-va-bit.md#p2249) (Array, Enumeration, Hash Table)
- [2261. K Divisible Elements Subarrays](16-cay-tien-to-trie.md#p2261) (Array, Enumeration, Hash Table)

---

## <a id="p2610"></a>2610. Convert an Array Into a 2D Array With Conditions

**Độ khó:** Trung bình · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/convert-an-array-into-a-2d-array-with-conditions/) · [Lời giải 4 ngôn ngữ](../../medium/2610-convert-an-array-into-a-2d-array-with-conditions/)

### Bài toán hỏi gì

Cho một mảng số nguyên, hãy xếp **toàn bộ** phần tử vào các hàng sao cho trong mỗi hàng không có giá trị nào lặp lại, và dùng **ít hàng nhất** có thể. Thứ tự trong hàng và giữa các hàng tùy ý.

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử, duyệt qua các hàng đã có, tìm hàng đầu tiên chưa chứa giá trị đó (mỗi hàng giữ một tập hợp). Đúng, nhưng mỗi phần tử có thể phải dò qua nhiều hàng.
- **Đặt câu hỏi đúng:** số hàng tối thiểu là bao nhiêu? Một giá trị xuất hiện `c` lần thì `c` bản sao của nó phải nằm ở `c` hàng **khác nhau**, nên cần ít nhất `max(c)` hàng. Đây là một **cận dưới**.
- Cận dưới này có đạt được không? Có: bản sao thứ nhất của mọi giá trị vào hàng 0, bản sao thứ hai vào hàng 1, ... Hai bản sao của cùng một giá trị luôn có số thứ tự khác nhau, nên không bao giờ chung hàng; số hàng sinh ra đúng bằng tần suất lớn nhất.
- Vậy "hàng của phần tử này" chính là **số lần giá trị đó đã xuất hiện trước nó**, một câu hỏi mà bảng băm đếm trả lời trong O(1). Không cần tìm kiếm gì cả.

### Kiến thức cần có trước

- Bảng băm dùng để đếm tần suất ([1. Two Sum](#p0001) cho kỹ năng tra cứu bằng bảng băm).
- Lập luận "cận dưới + cách xây dựng đạt cận dưới" để chứng minh một cách làm là tối ưu.

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 4, 1, 2, 3, 1]`, mỗi phần tử đi tới hàng có số thứ tự bằng số lần giá trị đó đã được xếp:

```mermaid
flowchart LR
    A["1: đếm 0 → hàng 0"] --> B["3: đếm 0 → hàng 0"] --> C["4: đếm 0 → hàng 0"] --> D["1: đếm 1 → hàng 1<br/>(mở hàng 1)"]
    D --> E["2: đếm 0 → hàng 0"] --> F["3: đếm 1 → hàng 1"] --> G["1: đếm 2 → hàng 2<br/>(mở hàng 2)"]
    G --> R(["[[1,3,4,2],[1,3],[1]]"])
```

Quyết định cho từng phần tử chỉ có một nhánh rẽ: có cần mở hàng mới không.

```mermaid
flowchart TD
    X["Lấy phần tử x"] --> K["k = count[x] (0 nếu chưa gặp)"]
    K --> Q{"k bằng số hàng hiện có?"}
    Q -- "Có" --> N["Thêm một hàng rỗng"] --> P["Đưa x vào hàng k"]
    Q -- "Không" --> P
    P --> U["count[x] = k + 1"] --> X
```

Hàng mới chỉ được mở khi một giá trị đạt tới số đếm mà chưa giá trị nào đạt, nên tổng số hàng bằng đúng tần suất lớn nhất: vừa khớp cận dưới.

### Các bước giải

1. Tạo bảng băm `count` (giá trị → số bản sao đã xếp) và danh sách hàng rỗng.
2. Duyệt mảng; với `x`, lấy `k = count[x]`.
3. Nếu `k` bằng số hàng hiện có, thêm một hàng rỗng.
4. Đưa `x` vào hàng `k`, tăng `count[x]`.
5. Trả về danh sách hàng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử một lần tra và cập nhật bảng băm.
- **Bộ nhớ:** O(n) cho bảng đếm và kết quả.

### Sau bài này bạn nên biết

- Khi bài hỏi "ít nhất bao nhiêu nhóm", hãy tìm **cận dưới** trước (ở đây là tần suất lớn nhất), rồi tìm cách xây dựng đạt đúng cận đó.
- Mẹo "bản sao thứ k vào nhóm k" phân phối các phần tử trùng nhau ra các nhóm khác nhau mà không cần tìm kiếm.
- Bài có nhiều đáp án đúng: đừng cố khớp một đáp án mẫu, hãy kiểm tra theo tính chất (mỗi hàng không trùng, đủ phần tử, đúng số hàng).

### Bài nâng cao gợi ý

- [621. Task Scheduler](11-tham-lam.md#p0621): tần suất lớn nhất cũng quyết định số "vòng" tối thiểu, thêm ràng buộc khoảng cách.
- [846. Hand of Straights](11-tham-lam.md#p0846): chia mảng thành các nhóm có cấu trúc chặt hơn (dãy liên tiếp), vẫn dựa trên bảng đếm.
- [1054. Distant Barcodes](11-tham-lam.md#p1054): sắp xếp lại để hai phần tử kề nhau khác nhau, lại xoay quanh giá trị có tần suất cao nhất.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p2639"></a>2639. Find the Width of Columns of a Grid

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/) · [Lời giải 4 ngôn ngữ](../../easy/2639-find-the-width-of-columns-of-a-grid/)

### Bài toán hỏi gì

Với mỗi cột của một ma trận số nguyên, cho biết số ký tự cần để viết số "dài" nhất trong cột đó dưới dạng thập phân, biết rằng dấu trừ của số âm cũng tính là một ký tự.

### Cách nghĩ

- Độ rộng của một số chính là **độ dài chuỗi** của nó: `str(-15)` là `"-15"`, dài 3. Không cần tự đếm chữ số hay xử lý riêng số 0, số âm.
- Mỗi cột độc lập với cột khác, nên đáp án của cột `j` là **giá trị lớn nhất** của độ dài chuỗi trên các hàng.
- Nếu muốn tránh tạo chuỗi, có thể đếm chữ số bằng phép chia cho 10 (nhớ cộng 1 cho số âm và coi số 0 có một chữ số), nhưng với dữ liệu nhỏ, chuyển sang chuỗi là cách rõ ràng và ít lỗi nhất.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng và cột.
- Chuyển số sang chuỗi trong từng ngôn ngữ (`str`, `String`, `ToString`).
- Mẫu "giữ cực đại chạy" cho từng cột.

### Ý tưởng và sơ đồ

Ví dụ `[[-15, 1, 3], [15, 7, 12], [5, 6, -2]]`:

```mermaid
flowchart LR
    C0["Cột 0: '-15', '15', '5'<br/>độ dài 3, 2, 1"] --> R0(["3"])
    C1["Cột 1: '1', '7', '6'<br/>độ dài 1, 1, 1"] --> R1(["1"])
    C2["Cột 2: '3', '12', '-2'<br/>độ dài 1, 2, 2"] --> R2(["2"])
```

```mermaid
flowchart TD
    S["ans[j] = 0 cho mọi cột"] --> L["Duyệt từng ô (i, j)"]
    L --> W["w = độ dài chuỗi của grid[i][j]"]
    W --> U["ans[j] = max(ans[j], w)"]
    U --> L
    U --> R(["Duyệt xong: trả về ans"])
```

### Các bước giải

1. Tạo mảng `ans` dài bằng số cột, toàn 0.
2. Với mỗi ô `(i, j)`, tính độ dài chuỗi của giá trị.
3. Cập nhật `ans[j]` bằng giá trị lớn hơn.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi số có tối đa 11 ký tự nên việc tạo chuỗi là hằng số.
- **Bộ nhớ:** O(n) cho kết quả.

### Sau bài này bạn nên biết

- Khi đề bài định nghĩa "độ rộng", "số chữ số", hãy nghĩ ngay tới độ dài chuỗi, nhưng nhớ kiểm tra dấu trừ có được tính hay không.
- Nếu tự đếm chữ số bằng phép chia, số 0 là trường hợp biên dễ sai (vòng lặp `while x > 0` cho 0 chữ số).
- Duyệt theo hàng nhưng gom kết quả theo cột là mẫu rất hay gặp với ma trận.

### Bài nâng cao gợi ý

- [1295. Find Numbers with Even Number of Digits](05-toan-va-bit.md#p1295): cũng là đếm số chữ số của từng phần tử.
- [2643. Row With Maximum Ones](#p2643): tổng hợp theo hàng thay vì theo cột, có xử lý hoà.
- [867. Transpose Matrix](12-ma-tran-khoang-mo-phong.md#p0867): luyện việc chuyển góc nhìn giữa hàng và cột.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Matrix)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Matrix)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p2643"></a>2643. Row With Maximum Ones

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/row-with-maximum-ones/) · [Lời giải 4 ngôn ngữ](../../easy/2643-row-with-maximum-ones/)

### Bài toán hỏi gì

Trong một ma trận chỉ gồm 0 và 1, tìm hàng chứa nhiều số 1 nhất; trả về chỉ số hàng và số lượng số 1 đó. Nếu nhiều hàng hoà nhau, chọn hàng có chỉ số nhỏ nhất.

### Cách nghĩ

- Số lượng số 1 của một hàng chỉ đơn giản là **tổng** của hàng đó, vì mọi phần tử là 0 hoặc 1.
- Duyệt các hàng theo thứ tự tăng dần và giữ "hàng tốt nhất". Điểm tinh tế là quy tắc hoà: chỉ thay khi số lượng **lớn hơn hẳn** (`>`), không thay khi bằng (`>=`). Vì đi từ trên xuống, hàng sớm hơn được giữ lại khi hoà.
- Khởi tạo số lượng tốt nhất bằng -1 (thay vì 0) để hàng 0 luôn được nhận, kể cả khi toàn bộ ma trận là số 0. Khi đó đáp án là `[0, 0]`.
- Hàng không được sắp xếp nên không có mẹo tìm nhị phân; phải đọc hết các ô.

### Kiến thức cần có trước

- Duyệt ma trận, tính tổng một hàng.
- Mẫu "giữ cực đại kèm vị trí" và cách xử lý hoà bằng `>` hay `>=`.

### Ý tưởng và sơ đồ

Ví dụ `[[0, 0], [1, 1], [0, 0]]`:

```mermaid
flowchart LR
    S["best = (0, -1)"] --> A["Hàng 0: 0 số 1<br/>0 > -1 → best = (0, 0)"]
    A --> B["Hàng 1: 2 số 1<br/>2 > 0 → best = (1, 2)"]
    B --> C["Hàng 2: 0 số 1<br/>không thay"]
    C --> R(["Trả về [1, 2]"])
```

```mermaid
flowchart TD
    H["Lấy hàng i"] --> O["ones = tổng hàng i"]
    O --> Q{"ones > bestCount?"}
    Q -- "Có" --> U["bestRow = i<br/>bestCount = ones"]
    Q -- "Không, kể cả bằng" --> N["giữ nguyên"]
    U --> H
    N --> H
```

### Các bước giải

1. Đặt `bestRow = 0`, `bestCount = -1`.
2. Với mỗi hàng `i`, tính `ones = sum(row)`.
3. Nếu `ones > bestCount` thì cập nhật cả hai.
4. Trả về `[bestRow, bestCount]`.

### Độ phức tạp

- **Thời gian:** O(m · n), đọc mỗi ô một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Chọn `>` hay `>=` quyết định phần tử **đầu tiên** hay **cuối cùng** thắng khi hoà; đọc kỹ đề trước khi viết.
- Giá trị khởi tạo của "cực đại" phải nhỏ hơn mọi giá trị có thể xuất hiện (ở đây -1), nếu không trường hợp toàn 0 sẽ sai.
- Nếu mỗi hàng đã được sắp xếp, có thể dùng tìm nhị phân hoặc đi theo bậc thang để nhanh hơn.

### Bài nâng cao gợi ý

- [1337. The K Weakest Rows in a Matrix](17-sap-xep-heap-chia-de-tri.md#p1337): đếm số 1 của từng hàng (đã sắp) rồi xếp hạng, có quy tắc hoà theo chỉ số.
- [1351. Count Negative Numbers in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p1351): tận dụng tính sắp xếp để đếm nhanh theo kiểu bậc thang.
- [2639. Find the Width of Columns of a Grid](#p2639): tổng hợp theo cột, cùng mẫu cực đại chạy.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Matrix)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Matrix)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p2644"></a>2644. Find the Maximum Divisibility Score

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-maximum-divisibility-score/) · [Lời giải 4 ngôn ngữ](../../easy/2644-find-the-maximum-divisibility-score/)

### Bài toán hỏi gì

Mỗi số trong danh sách ước được chấm điểm bằng số phần tử của `nums` mà nó chia hết. Trả về ước có điểm cao nhất; nếu hoà điểm thì chọn ước **nhỏ nhất**.

### Cách nghĩ

- Kích thước nhỏ (mỗi danh sách tối đa 1000 phần tử), nên duyệt mọi cặp (ước, số) chỉ khoảng một triệu phép chia lấy dư. Không cần tối ưu thêm.
- Phần dễ sai nằm ở **quy tắc chọn**: so sánh theo điểm trước, rồi mới so sánh theo giá trị ước. Danh sách ước không được sắp xếp và có thể có giá trị trùng, nên không thể dựa vào thứ tự duyệt như bài "giữ phần tử đầu tiên khi hoà".
- Khởi tạo điểm tốt nhất bằng -1 để chắc chắn chọn được một ước ngay cả khi mọi điểm đều bằng 0.
- Nếu muốn tối ưu: có thể đếm tần suất các giá trị của `nums` để tránh xét trùng, nhưng không cần thiết ở đây.

### Kiến thức cần có trước

- Phép chia lấy dư và khái niệm chia hết.
- Mẫu "chọn cực đại theo khoá gồm hai tiêu chí" (điểm giảm dần, giá trị tăng dần).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 9, 15, 50]`, `divisors = [5, 3, 7, 2]`:

```mermaid
flowchart LR
    A["d = 5: chia hết 15, 50<br/>điểm 2 → best = 5"] --> B["d = 3: chia hết 9, 15<br/>điểm 2, hoà, 3 < 5 → best = 3"]
    B --> C["d = 7: điểm 0<br/>giữ nguyên"]
    C --> D["d = 2: chia hết 2, 50<br/>điểm 2, hoà, 2 < 3 → best = 2"]
    D --> R(["Trả về 2"])
```

```mermaid
flowchart TD
    D["Lấy ước d, đếm score"] --> Q1{"score > bestScore?"}
    Q1 -- "Có" --> U["cập nhật best"]
    Q1 -- "Không" --> Q2{"score == bestScore<br/>và d < bestDiv?"}
    Q2 -- "Có" --> U
    Q2 -- "Không" --> K["giữ nguyên"]
```

### Các bước giải

1. Đặt `bestDiv = 0`, `bestScore = -1`.
2. Với mỗi ước `d`, đếm số `x` trong `nums` có `x % d == 0`.
3. Nếu điểm lớn hơn, hoặc bằng nhưng `d` nhỏ hơn, cập nhật `bestDiv` và `bestScore`.
4. Trả về `bestDiv`.

### Độ phức tạp

- **Thời gian:** O(n · k), n số và k ước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi ràng buộc nhỏ, cách vét cạn rõ ràng là lựa chọn tốt; dành công sức cho việc xử lý đúng các tiêu chí hoà.
- So sánh theo **khoá nhiều tầng** (điểm, rồi giá trị) là mẫu chung; có thể viết gọn bằng tuple `(-score, d)` rồi lấy min.
- Giá trị trùng trong danh sách ước không gây lỗi vì điều kiện hoà dùng `<` nghiêm ngặt.

### Bài nâng cao gợi ý

- [2427. Number of Common Factors](05-toan-va-bit.md#p2427): cũng duyệt ước và kiểm tra chia hết.
- [1979. Find Greatest Common Divisor of Array](05-toan-va-bit.md#p1979): luyện thêm về ước và phép chia lấy dư.
- [204. Count Primes](05-toan-va-bit.md#p0204): khi cần xét chia hết với số lượng lớn, sàng là bước nâng cấp tự nhiên.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p2657"></a>2657. Find the Prefix Common Array of Two Arrays

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/) · [Lời giải 4 ngôn ngữ](../../medium/2657-find-the-prefix-common-array-of-two-arrays/)

### Bài toán hỏi gì

Cho hai hoán vị `A` và `B` của `1..n`. Với mỗi độ dài tiền tố, đếm xem có bao nhiêu giá trị xuất hiện trong **cả hai** tiền tố.

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, dựng hai tập tiền tố rồi giao nhau: O(n²).
- **Quan sát:** một giá trị đã là "chung" thì mãi mãi là chung khi tiền tố dài thêm. Đáp án chỉ tăng, và mỗi bước chỉ có hai giá trị mới xuất hiện (`A[i]` và `B[i]`).
- **Câu hỏi đúng:** *giá trị vừa thêm đã từng xuất hiện ở mảng kia chưa?* Thay vì nhớ hai tập riêng, chỉ cần đếm mỗi giá trị đã được "nhìn thấy" bao nhiêu lần tính cả hai mảng. Vì mỗi mảng là hoán vị, mỗi giá trị xuất hiện đúng một lần trong mỗi mảng, nên bộ đếm đạt 2 nghĩa là giá trị đó vừa trở thành chung.
- Giá trị nằm trong `1..n` nên dùng mảng đếm thay cho bảng băm.

### Kiến thức cần có trước

- Mảng đếm tần suất (counting array).
- Khái niệm hoán vị: mỗi giá trị xuất hiện đúng một lần.
- [1. Two Sum](#p0001): dùng cấu trúc "đã gặp" để trả lời câu hỏi tức thì.

### Ý tưởng và sơ đồ

Ví dụ `A = [1, 3, 2, 4]`, `B = [3, 1, 2, 4]`:

```mermaid
flowchart LR
    I0["i = 0: thêm 1, 3<br/>seen[1]=1, seen[3]=1<br/>common = 0"] --> I1["i = 1: thêm 3, 1<br/>seen[3]=2, seen[1]=2<br/>common = 2"]
    I1 --> I2["i = 2: thêm 2, 2<br/>seen[2]=2<br/>common = 3"]
    I2 --> I3["i = 3: thêm 4, 4<br/>common = 4"]
    I3 --> R(["[0, 2, 3, 4]"])
```

Lưu ý trường hợp `A[i] == B[i]`: bộ đếm tăng hai lần trong cùng một bước và đạt 2 ngay, đúng như mong muốn.

```mermaid
flowchart TD
    X["Giá trị v vừa thêm"] --> P["seen[v] += 1"]
    P --> Q{"seen[v] == 2?"}
    Q -- "Có" --> C["common += 1"]
    Q -- "Không" --> N["Chưa chung"]
```

### Các bước giải

1. Tạo mảng `seen` cỡ `n + 1`, biến `common = 0`.
2. Tại mỗi `i`: tăng `seen[A[i]]`, nếu bằng 2 thì tăng `common`; làm tương tự với `B[i]`.
3. Ghi `common` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước O(1).
- **Bộ nhớ:** O(n) cho mảng đếm.

### Sau bài này bạn nên biết

- Khi một đại lượng chỉ tăng dần, hãy cập nhật **tăng dần** thay vì tính lại từ đầu.
- Đếm "số lần gặp" là cách gọn để phát hiện phần tử chung giữa hai nguồn.
- Có thể thay mảng đếm bằng hai bitmask (khi `n ≤ 50`) và lấy số bit 1 của phép AND; cùng ý tưởng, khác cài đặt.

### Bài nâng cao gợi ý

- [349. Intersection of Two Arrays](#p0349): giao hai mảng bằng tập hợp.
- [2215. Find the Difference of Two Arrays](#p2215): phần khác nhau giữa hai mảng, mặt kia của cùng câu hỏi.
- [2670. Find the Distinct Difference Array](#p2670): cũng duy trì số giá trị phân biệt theo tiền tố.

### Bài liên quan (cùng tag)

- [268. Missing Number](#p0268) (Array, Bit Manipulation, Hash Table)
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421) (Array, Bit Manipulation, Hash Table)
- [491. Non-decreasing Subsequences](09-quay-lui.md#p0491) (Array, Bit Manipulation, Hash Table)
- [645. Set Mismatch](#p0645) (Array, Bit Manipulation, Hash Table)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Hash Table)
- [805. Split Array With Same Average](05-toan-va-bit.md#p0805) (Array, Bit Manipulation, Hash Table)

---

## <a id="p2661"></a>2661. First Completely Painted Row or Column

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/first-completely-painted-row-or-column/) · [Lời giải 4 ngôn ngữ](../../medium/2661-first-completely-painted-row-or-column/)

### Bài toán hỏi gì

Ma trận `m x n` chứa các số `1..m·n`, mỗi số một lần. Lần lượt tô các ô theo thứ tự giá trị trong mảng `arr`. Tìm chỉ số nhỏ nhất trong `arr` mà sau khi tô, có một hàng hoặc một cột được tô kín.

### Cách nghĩ

- **Ngây thơ:** mỗi lần tô, tìm ô trong ma trận (O(m·n)) rồi kiểm tra cả hàng và cột của nó (O(m + n)). Tổng O((m·n)²) trong trường hợp xấu, quá chậm.
- **Nút thắt 1, tìm vị trí:** câu hỏi "giá trị v nằm ở đâu?" lặp lại nhiều lần trên dữ liệu không đổi → **tiền xử lý** một bảng tra `giá trị → (hàng, cột)`. Vì giá trị là `1..m·n`, dùng mảng thay cho bảng băm.
- **Nút thắt 2, kiểm tra hàng/cột kín:** không cần nhìn lại cả hàng. Chỉ cần **đếm** số ô đã tô trong mỗi hàng và mỗi cột. Hàng `r` kín khi bộ đếm của nó đạt `n` (số cột); cột `c` kín khi bộ đếm đạt `m` (số hàng).
- Mỗi lần tô chỉ thay đổi đúng một hàng và một cột, nên chỉ cần kiểm tra hai bộ đếm đó.

### Kiến thức cần có trước

- Mảng đếm và bảng tra ngược (inverse index).
- [36. Valid Sudoku](#p0036): dùng bộ đếm/tập riêng cho từng hàng và từng cột.
- [73. Set Matrix Zeroes](#p0073): tư duy theo hàng và cột của ma trận.

### Ý tưởng và sơ đồ

Ví dụ `mat = [[3,2,5],[1,4,6],[8,7,9]]`, `arr = [2,8,7,4,1,3,5,6,9]`, ma trận 3 x 3 nên cần đếm tới 3.

```mermaid
flowchart LR
    A["i=0: 2 ở (0,1)<br/>hàng0=1, cột1=1"] --> B["i=1: 8 ở (2,0)<br/>hàng2=1, cột0=1"]
    B --> C["i=2: 7 ở (2,1)<br/>hàng2=2, cột1=2"]
    C --> D["i=3: 4 ở (1,1)<br/>cột1=3 = m"]
    D --> R(["Trả về 3"])
```

```mermaid
flowchart TD
    P["Tiền xử lý: rowOf[v], colOf[v]"] --> L["Lấy arr[i]: r = rowOf, c = colOf"]
    L --> U["rowCnt[r]++, colCnt[c]++"]
    U --> Q{"rowCnt[r] == n<br/>hoặc colCnt[c] == m?"}
    Q -- "Có" --> R(["Trả về i"])
    Q -- "Không" --> L
```

Chú ý đừng nhầm: hàng có `n` ô (số cột), cột có `m` ô (số hàng).

### Các bước giải

1. Duyệt ma trận, ghi `rowOf[v] = r`, `colOf[v] = c`.
2. Tạo `rowCnt` cỡ `m`, `colCnt` cỡ `n`.
3. Với mỗi `i`, lấy vị trí của `arr[i]`, tăng hai bộ đếm.
4. Trả về `i` đầu tiên có `rowCnt[r] == n` hoặc `colCnt[c] == m`.

### Độ phức tạp

- **Thời gian:** O(m·n): một lần tiền xử lý, một lần duyệt `arr`.
- **Bộ nhớ:** O(m·n) cho bảng vị trí.

### Sau bài này bạn nên biết

- Truy vấn lặp lại trên dữ liệu tĩnh → tiền xử lý bảng tra ngược.
- "Đã đầy chưa?" thường trả lời bằng **bộ đếm** chứ không cần duyệt lại.
- Cẩn thận hoán đổi `m` và `n` khi so sánh với số ô của hàng/cột, nhất là với ma trận không vuông.

### Bài nâng cao gợi ý

- [1275. Find Winner on a Tic Tac Toe Game](12-ma-tran-khoang-mo-phong.md#p1275): cùng ý tưởng đếm theo hàng, cột và đường chéo.
- [73. Set Matrix Zeroes](#p0073): đánh dấu theo hàng và cột trên ma trận.
- [2133. Check if Every Row and Column Contains All Numbers](#p2133): kiểm tra từng hàng/cột bằng tập hợp.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table, Matrix)
- [840. Magic Squares In Grid](#p0840) (Array, Hash Table, Matrix)
- [959. Regions Cut By Slashes](14-do-thi-bfs-dfs.md#p0959) (Array, Hash Table, Matrix)
- [1072. Flip Columns For Maximum Number of Equal Rows](#p1072) (Array, Hash Table, Matrix)

---

## <a id="p2670"></a>2670. Find the Distinct Difference Array

**Độ khó:** Dễ · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-distinct-difference-array/) · [Lời giải 4 ngôn ngữ](../../easy/2670-find-the-distinct-difference-array/)

### Bài toán hỏi gì

Với mỗi chỉ số `i`, lấy số giá trị phân biệt trong tiền tố kết thúc tại `i` trừ đi số giá trị phân biệt trong hậu tố bắt đầu ngay sau `i`. Trả về mảng các hiệu đó.

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, dựng hai tập từ đầu: O(n²). Với giới hạn nhỏ của bài thì vẫn chạy, nhưng có cách tốt hơn và đáng học.
- **Quan sát:** tập giá trị của tiền tố chỉ **lớn dần** khi `i` tăng, còn hậu tố thì lớn dần khi `i` giảm. Cả hai đều xây được tăng dần bằng một tập hợp.
- **Kỹ thuật tiền tố/hậu tố:** quét từ phải sang trái để lưu `suffix[i]` = số giá trị phân biệt của `nums[i..]`. Sau đó quét từ trái sang phải với một tập cho tiền tố; đáp án tại `i` là `|tập tiền tố| - suffix[i + 1]`.
- Đây là cùng mẫu với "tích các phần tử trừ chính nó": tính trước một phía, quét phía còn lại.

### Kiến thức cần có trước

- Tập hợp (set) và kích thước của nó.
- Mẫu mảng tiền tố / hậu tố.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): dùng tập để theo dõi các giá trị đã gặp.

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 2, 3, 4, 2]`:

```mermaid
flowchart LR
    S["Quét phải → trái<br/>suffix = [3, 3, 3, 2, 1, 0]"] --> P["Quét trái → phải<br/>tiền tố phân biệt = 1, 2, 2, 3, 3"]
    P --> R(["1-3, 2-3, 2-2, 3-1, 3-0<br/>= [-2, -1, 0, 2, 3]"])
```

```mermaid
flowchart TD
    A["i chạy từ 0"] --> B["Thêm nums[i] vào tập tiền tố"]
    B --> C["ans[i] = size(tập) - suffix[i + 1]"]
    C --> D{"Còn phần tử?"}
    D -- "Còn" --> A
    D -- "Hết" --> R(["Trả về ans"])
```

`suffix[n] = 0` là lính canh: hậu tố sau phần tử cuối rỗng.

### Các bước giải

1. Tạo `suffix` dài `n + 1`, `suffix[n] = 0`.
2. Quét `i` từ `n - 1` về 0, thêm `nums[i]` vào tập, gán `suffix[i] = size`.
3. Xóa tập (hoặc tạo tập mới), quét `i` từ 0, thêm `nums[i]`, ghi `size - suffix[i + 1]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi thao tác trên tập trung bình O(1).
- **Bộ nhớ:** O(n) cho tập và mảng hậu tố.

### Sau bài này bạn nên biết

- Đại lượng tính trên "tiền tố + hậu tố" → tính trước một phía, quét phía kia.
- Phần tử lính canh `suffix[n] = 0` giúp tránh if ở biên.
- Chú ý hậu tố ở đây bắt đầu từ `i + 1`, không phải `i`: lỗi lệch một rất dễ gặp.

### Bài nâng cao gợi ý

- [2574. Left and Right Sum Differences](18-mang-cong-don-va-cay-fenwick.md#p2574): cùng khung tiền tố/hậu tố nhưng với tổng.
- [238. Product of Array Except Self](#p0238): tích tiền tố và hậu tố, không dùng phép chia.
- [2657. Find the Prefix Common Array of Two Arrays](#p2657): theo dõi giá trị theo tiền tố của hai mảng.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p2672"></a>2672. Number of Adjacent Elements With the Same Color

**Độ khó:** Trung bình · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/) · [Lời giải 4 ngôn ngữ](../../medium/2672-number-of-adjacent-elements-with-the-same-color/)

### Bài toán hỏi gì

Một mảng dài `n` ban đầu chưa tô màu (giá trị 0). Mỗi truy vấn tô một vị trí bằng một màu (có thể ghi đè màu cũ). Sau mỗi truy vấn, cho biết có bao nhiêu cặp phần tử kề nhau cùng một màu khác 0.

### Cách nghĩ

- **Ngây thơ:** sau mỗi truy vấn đếm lại toàn bộ `n - 1` cặp: O(n·q), với n và q tới 10⁵ là quá chậm.
- **Câu hỏi then chốt:** *một truy vấn thay đổi được những cặp nào?* Đổi màu ô `i` chỉ ảnh hưởng hai cặp chạm vào nó: `(i-1, i)` và `(i, i+1)`. Mọi cặp khác giữ nguyên.
- **Cập nhật tăng dần (delta):** giữ một biến đếm `same`. Trước khi đổi màu, **gỡ** đóng góp cũ của hai cặp lân cận; sau khi đổi, **cộng** đóng góp mới. Mỗi truy vấn O(1).
- **Cạm bẫy màu 0:** hai ô chưa tô kề nhau (0 và 0) không được tính. Khi gỡ, chỉ trừ nếu màu cũ khác 0. Khi cộng, màu mới luôn khác 0 nên không cần kiểm tra thêm.
- Tô lại đúng màu cũ vẫn đúng: trừ rồi cộng lại, kết quả không đổi.

### Kiến thức cần có trước

- Mô hình "biến đếm toàn cục + cập nhật cục bộ" khi dữ liệu thay đổi từng chút.
- Xử lý biên mảng (ô đầu và ô cuối chỉ có một hàng xóm).

### Ý tưởng và sơ đồ

Ví dụ `n = 4`, truy vấn `[[0,2],[1,2],[3,1],[1,1],[2,1]]`:

```mermaid
flowchart LR
    Q1["[0,2]: 2 0 0 0<br/>same = 0"] --> Q2["[1,2]: 2 2 0 0<br/>cặp (0,1) khớp → 1"]
    Q2 --> Q3["[3,1]: 2 2 0 1<br/>same = 1"]
    Q3 --> Q4["[1,1]: 2 1 0 1<br/>mất cặp (0,1) → 0"]
    Q4 --> Q5["[2,1]: 2 1 1 1<br/>thêm (1,2), (2,3) → 2"]
```

Xử lý một truy vấn `(i, c)`:

```mermaid
flowchart TD
    A["old = colors[i]"] --> B["Với mỗi hàng xóm j của i"]
    B --> C{"old khác 0 và colors[j] == old?"}
    C -- "Có" --> D["same -= 1"]
    C -- "Không" --> E{"colors[j] == c?"}
    D --> E
    E -- "Có" --> F["same += 1"]
    E -- "Không" --> G["Bỏ qua"]
    F --> H["colors[i] = c, ghi same"]
    G --> H
```

### Các bước giải

1. Tạo mảng `colors` toàn 0 và `same = 0`.
2. Với truy vấn `(i, c)`, lưu `old = colors[i]`.
3. Với mỗi hàng xóm `j` hợp lệ: nếu `old != 0` và `colors[j] == old` thì giảm `same`; nếu `colors[j] == c` thì tăng `same`.
4. Gán `colors[i] = c`, ghi `same` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n + q): khởi tạo mảng và O(1) cho mỗi truy vấn.
- **Bộ nhớ:** O(n) cho mảng màu (không tính kết quả).

### Sau bài này bạn nên biết

- Khi một cập nhật chỉ chạm vào vài phần tử, hãy duy trì đáp án bằng **delta**: gỡ đóng góp cũ, thêm đóng góp mới.
- Thứ tự "gỡ trước, cộng sau" giúp xử lý đúng cả trường hợp tô lại cùng màu.
- Giá trị đặc biệt (ở đây là 0 = chưa tô) luôn cần một điều kiện riêng.

### Bài nâng cao gợi ý

- [2671. Frequency Tracker](15-thiet-ke-cau-truc-du-lieu.md#p2671): duy trì thống kê tăng dần khi thêm/xóa phần tử.
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307): cập nhật điểm và truy vấn, khi delta đơn giản không còn đủ.
- [2382. Maximum Segment Sum After Removals](18-mang-cong-don-va-cay-fenwick.md#p2382): cập nhật cục bộ theo đoạn, giải ngược bằng Union-Find.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p2678"></a>2678. Number of Senior Citizens

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-senior-citizens/) · [Lời giải 4 ngôn ngữ](../../easy/2678-number-of-senior-citizens/)

### Bài toán hỏi gì

Mỗi hành khách được mô tả bằng một chuỗi mã dài 15 ký tự, trong đó có một ô cố định gồm hai chữ số ghi tuổi. Hãy đếm số hành khách có tuổi lớn hơn 60.

### Cách nghĩ

- **Ngây thơ:** tách chuỗi theo từng trường bằng các hàm cắt chuỗi, đổi sang số rồi so sánh. Cách này đúng, chỉ hơi dài dòng.
- **Quan sát:** định dạng chuỗi là **cố định**: 10 chữ số điện thoại, 1 ký tự giới tính, 2 chữ số tuổi, 2 chữ số ghế. Vậy tuổi luôn nằm ở chỉ số 11 và 12, không cần tìm kiếm hay tách chuỗi gì cả.
- Đổi hai ký tự số thành giá trị bằng phép `ký tự - '0'`, ghép lại `10 * a + b`. Đây là kỹ thuật đọc số "thủ công" rất hay gặp khi xử lý chuỗi có định dạng cố định (giờ, ngày tháng, mã số).
- Bẫy duy nhất: điều kiện là **lớn hơn** 60, không phải "lớn hơn hoặc bằng".

### Kiến thức cần có trước

- Truy cập ký tự theo chỉ số trong chuỗi.
- Đổi ký tự chữ số thành số: `c - '0'` (C#), `charCodeAt(i) - 48` (JS/TS), `int(s[i])` (Python).

### Ý tưởng và sơ đồ

Cấu trúc một mã, ví dụ `7868190130M7522`:

```mermaid
flowchart LR
    P["Chỉ số 0..9<br/>số điện thoại<br/>7868190130"] --> G["Chỉ số 10<br/>giới tính<br/>M"]
    G --> A["Chỉ số 11..12<br/>tuổi<br/>75"]
    A --> S["Chỉ số 13..14<br/>số ghế<br/>22"]
```

Với mỗi mã ta chỉ cần nhìn vào ô tuổi:

```mermaid
flowchart TD
    X["Lấy mã d"] --> AGE["age = 10 * d[11] + d[12]"]
    AGE --> Q{"age > 60?"}
    Q -- "Có" --> C["count += 1"]
    Q -- "Không" --> N["Bỏ qua"]
    C --> NEXT["Mã tiếp theo"]
    N --> NEXT
```

### Các bước giải

1. Khởi tạo `count = 0`.
2. Với mỗi mã `d`, tính `age = 10 * (d[11] - '0') + (d[12] - '0')`.
3. Nếu `age > 60` thì tăng `count`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi mã chỉ đọc hai ký tự.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với dữ liệu có **định dạng cố định**, hãy đọc thẳng theo vị trí thay vì tách chuỗi tổng quát.
- Cách ghép chữ số thành số `value = value * 10 + digit` là nền tảng cho mọi bài tự viết hàm đổi chuỗi sang số.
- Đọc kỹ dấu so sánh (`>` hay `>=`) trong đề; đây là lỗi lệch một đơn vị rất phổ biến.

### Bài nâng cao gợi ý

- [1154. Day of the Year](05-toan-va-bit.md#p1154): đọc năm, tháng, ngày ở vị trí cố định trong chuỗi rồi tính toán.
- [2224. Minimum Number of Operations to Convert Time](11-tham-lam.md#p2224): tách giờ và phút từ chuỗi `HH:MM`, sau đó tham lam.
- [2437. Number of Valid Clock Times](04-xu-ly-chuoi.md#p2437): chuỗi giờ cố định có dấu `?`, đếm số cách điền hợp lệ.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](#p0014) (Array, String)
- [49. Group Anagrams](#p0049) (Array, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p2682"></a>2682. Find the Losers of the Circular Game

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-losers-of-the-circular-game/) · [Lời giải 4 ngôn ngữ](../../easy/2682-find-the-losers-of-the-circular-game/)

### Bài toán hỏi gì

Có `n` người ngồi thành vòng tròn, người 1 cầm bóng trước. Ở lần chuyền thứ `i`, bóng đi tiếp `i · k` ghế theo chiều kim đồng hồ. Trò chơi dừng khi có người nhận bóng lần thứ hai. Hãy liệt kê, theo thứ tự tăng dần, những người chưa từng cầm bóng.

### Cách nghĩ

- **Mô phỏng là đủ:** không có công thức đẹp cho các vị trí `k · (1 + 2 + ... + i) mod n`, nhưng cũng không cần. Câu hỏi quan trọng là: mô phỏng có thể kéo dài bao lâu?
- **Giới hạn số bước:** mỗi lần chuyền mà trò chơi chưa dừng thì bóng rơi vào một ghế **mới**. Chỉ có `n` ghế, nên sau tối đa `n` lần chuyền phải có ghế lặp lại. Vậy mô phỏng chạy O(n), hoàn toàn chấp nhận được.
- **Cấu trúc dữ liệu:** "người này đã cầm bóng chưa?" là câu hỏi tra cứu tập hợp. Vì người được đánh số liên tiếp, một **mảng boolean** là đủ, nhanh hơn bảng băm.
- Đánh số từ 0 bên trong để dùng phép `mod n` cho vòng tròn, cuối cùng cộng 1 khi xuất kết quả.

### Kiến thức cần có trước

- Phép chia lấy dư để đi vòng trên mảng tròn: `(pos + bước) mod n`.
- Mảng đánh dấu đã thăm.

### Ý tưởng và sơ đồ

Ví dụ `n = 5`, `k = 2` (vị trí đánh số từ 0):

```mermaid
flowchart LR
    A["Lượt 1: ghế 0 (người 1)<br/>chuyền 1·2 = 2"] --> B["Ghế 2 (người 3)<br/>chuyền 2·2 = 4"]
    B --> C["Ghế (2+4) mod 5 = 1 (người 2)<br/>chuyền 3·2 = 6"]
    C --> D["Ghế (1+6) mod 5 = 2<br/>đã cầm rồi: dừng"]
    D --> R(["Người 4, 5 chưa cầm bóng"])
```

Vòng lặp mô phỏng:

```mermaid
flowchart TD
    S["pos = 0, step = 1"] --> Q{"got[pos] đã đánh dấu?"}
    Q -- "Chưa" --> M["got[pos] = true<br/>pos = (pos + step · k) mod n<br/>step += 1"]
    M --> Q
    Q -- "Rồi" --> R(["Trả về mọi i + 1 có got[i] = false"])
```

### Các bước giải

1. Tạo mảng `got` gồm `n` giá trị `false`, đặt `pos = 0`, `step = 1`.
2. Trong khi `got[pos]` còn `false`: đánh dấu, rồi `pos = (pos + step · k) mod n`, tăng `step`.
3. Duyệt `i` từ 0 đến `n - 1`, thu các `i + 1` có `got[i] = false`; thứ tự duyệt đã cho kết quả tăng dần.

### Độ phức tạp

- **Thời gian:** O(n), tối đa `n` lần chuyền và một lượt quét.
- **Bộ nhớ:** O(n) cho mảng đánh dấu.

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy **chặn trên số bước** (ở đây là nguyên lý chuồng bồ câu: tối đa `n` ghế mới).
- Mảng boolean là "bảng băm" nhanh nhất khi khoá là số nguyên liên tiếp nhỏ.
- `step · k` có thể lớn; với C# nên tính bằng `long` trước khi lấy dư cho an toàn.

### Bài nâng cao gợi ý

- [1823. Find the Winner of the Circular Game](05-toan-va-bit.md#p1823): vòng tròn loại người, từ mô phỏng tiến tới công thức Josephus.
- [1652. Defuse the Bomb](#p1652): thao tác trên mảng tròn bằng chỉ số modulo và cửa sổ trượt.
- [1920. Build Array from Permutation](#p1920): lần theo chỉ số trong mảng, luyện thao tác đi theo "con trỏ" chỉ số.

### Bài liên quan (cùng tag)

- [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874) (Array, Hash Table, Simulation)
- [1275. Find Winner on a Tic Tac Toe Game](12-ma-tran-khoang-mo-phong.md#p1275) (Array, Hash Table, Simulation)
- [1562. Find Latest Group of Size M](12-ma-tran-khoang-mo-phong.md#p1562) (Array, Hash Table, Simulation)
- [1719. Number Of Ways To Reconstruct A Tree](14-do-thi-bfs-dfs.md#p1719) (Array, Hash Table, Simulation)
- [2043. Simple Bank System](15-thiet-ke-cau-truc-du-lieu.md#p2043) (Array, Hash Table, Simulation)
- [2154. Keep Multiplying Found Values by Two](#p2154) (Array, Hash Table, Simulation)

---

## <a id="p2711"></a>2711. Difference of Number of Distinct Values on Diagonals

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/difference-of-number-of-distinct-values-on-diagonals/) · [Lời giải 4 ngôn ngữ](../../medium/2711-difference-of-number-of-distinct-values-on-diagonals/)

### Bài toán hỏi gì

Với mỗi ô của ma trận, xét đường chéo đi từ góc trên trái xuống góc dưới phải chứa ô đó. Đếm số giá trị phân biệt nằm **trước** ô (phía trên trái) và **sau** ô (phía dưới phải) trên đường chéo, rồi ghi hiệu tuyệt đối của hai số đếm vào ô tương ứng của ma trận kết quả.

### Cách nghĩ

- **Ngây thơ:** với từng ô, đi ngược lên và đi xuôi xuống theo đường chéo, gom giá trị vào hai tập. Mỗi ô tốn O(min(m, n)), tổng O(m · n · min(m, n)). Với ma trận 50 × 50 vẫn qua, nhưng có cách tuyến tính gọn hơn.
- **Quan sát 1:** một ô chỉ quan tâm tới **đường chéo của chính nó**. Vậy hãy tách ma trận thành các đường chéo độc lập, mỗi đường chéo là một danh sách.
- **Quan sát 2:** trên một danh sách, "số giá trị phân biệt đứng trước vị trí k" chính là một **đại lượng tiền tố**: đi từ đầu, giữ một tập lớn dần, kích thước tập trước khi thêm phần tử k là đáp án. Tương tự, đi từ cuối cho phần hậu tố.
- Đây là mẫu **tiền tố + hậu tố** quen thuộc (như [238. Product of Array Except Self](#p0238)), chỉ khác là đại lượng tích lũy là "số phần tử phân biệt" thay vì tích.

### Kiến thức cần có trước

- Duyệt ma trận theo đường chéo: các ô `(r + k, c + k)`; mọi đường chéo bắt đầu ở hàng đầu hoặc cột đầu.
- Tập băm để đếm số giá trị phân biệt.
- Mẫu tiền tố/hậu tố, xem [238. Product of Array Except Self](#p0238).

### Ý tưởng và sơ đồ

Mỗi đường chéo bắt đầu ở một ô của hàng 0 hoặc cột 0. Với ma trận `[[1,2,3],[3,1,5],[3,2,1]]`, đường chéo chính là `1, 1, 1`:

```mermaid
flowchart LR
    subgraph FW["Lượt xuôi: số phân biệt phía trước"]
        A1["(0,0): 0"] --> A2["(1,1): 1"] --> A3["(2,2): 1"]
    end
    subgraph BW["Lượt ngược: số phân biệt phía sau"]
        B3["(2,2): 0"] --> B2["(1,1): 1"] --> B1["(0,0): 1"]
    end
```

Hiệu tuyệt đối: ô `(0,0)` là `|0 - 1| = 1`, ô `(1,1)` là `|1 - 1| = 0`, ô `(2,2)` là `|1 - 0| = 1`.

```mermaid
flowchart TD
    S["Chọn điểm đầu đường chéo<br/>(hàng 0 hoặc cột 0)"] --> C["Gom các ô của đường chéo"]
    C --> F["Lượt xuôi: ghi kích thước tập<br/>rồi thêm giá trị"]
    F --> B["Lượt ngược với tập mới:<br/>ghi trị tuyệt đối của hiệu<br/>rồi thêm giá trị"]
    B --> N{"Còn đường chéo?"}
    N -- "Có" --> S
    N -- "Không" --> R(["Trả về ma trận kết quả"])
```

### Các bước giải

1. Liệt kê điểm bắt đầu: mọi ô `(0, c)` và mọi ô `(r, 0)` với `r ≥ 1`.
2. Với mỗi điểm bắt đầu, đi chéo xuống để lấy danh sách các ô.
3. Lượt xuôi: tại mỗi ô, ghi `answer = |tập|`, rồi thêm giá trị ô vào tập.
4. Lượt ngược với tập rỗng mới: tại mỗi ô, ghi `answer = |answer - |tập||`, rồi thêm giá trị.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi ô được thăm đúng hai lần.
- **Bộ nhớ:** O(min(m, n)) cho danh sách ô và tập của một đường chéo, ngoài ma trận kết quả.

### Sau bài này bạn nên biết

- Bài trên ma trận mà mỗi ô chỉ "nhìn" theo một hướng cố định thường tách được thành các dãy một chiều độc lập.
- Đại lượng "về phía trước" và "về phía sau" của mọi vị trí tính được bằng hai lượt quét: tiền tố và hậu tố.
- Cách liệt kê đường chéo bằng điểm bắt đầu ở hàng 0 và cột 0 tránh trùng lặp, nhớ bỏ ô góc `(0, 0)` khỏi một trong hai danh sách.

### Bài nâng cao gợi ý

- [238. Product of Array Except Self](#p0238): mẫu tiền tố/hậu tố gốc trên mảng một chiều.
- [1329. Sort the Matrix Diagonally](12-ma-tran-khoang-mo-phong.md#p1329): cũng tách ma trận thành các đường chéo rồi xử lý từng đường.
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498): luyện cách đi theo đường chéo và quản lý chỉ số.
- [766. Toeplitz Matrix](12-ma-tran-khoang-mo-phong.md#p0766): kiểm tra một tính chất trên mọi đường chéo.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table, Matrix)
- [840. Magic Squares In Grid](#p0840) (Array, Hash Table, Matrix)
- [959. Regions Cut By Slashes](14-do-thi-bfs-dfs.md#p0959) (Array, Hash Table, Matrix)
- [1072. Flip Columns For Maximum Number of Equal Rows](#p1072) (Array, Hash Table, Matrix)

---

## <a id="p2716"></a>2716. Minimize String Length

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-string-length/) · [Lời giải 4 ngôn ngữ](../../easy/2716-minimize-string-length/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường. Mỗi bước, ta chọn một ký tự rồi xóa bản sao gần nhất của chính ký tự đó ở bên trái hoặc bên phải nó. Lặp lại tùy ý; hỏi chuỗi có thể ngắn nhất là bao nhiêu.

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi cách xóa có thể. Không gian trạng thái rất lớn, và thật ra không cần.
- **Câu hỏi then chốt:** phép xóa cần gì? Cần **hai bản sao** của cùng một chữ: chữ được chọn và bản sao bị xóa. Vậy nó luôn để lại ít nhất một bản sao.
- Từ đó suy ra hai chiều:
  - **Không thể xóa hết** một chữ cái: bản sao cuối cùng không còn "bạn" để ghép, nên mỗi chữ cái xuất hiện còn ít nhất 1 lần.
  - **Luôn xóa được mọi bản sao thừa**: chừng nào một chữ còn từ hai bản sao trở lên, chọn một bản và xóa bản gần nhất của nó.
- Vậy đáp án đúng bằng **số chữ cái phân biệt** trong chuỗi. Đây là ví dụ điển hình của việc tìm **bất biến** thay vì mô phỏng.

### Kiến thức cần có trước

- Tập băm (hoặc mảng đếm 26 phần tử) để đếm số ký tự phân biệt.
- Tư duy bất biến: điều gì không bao giờ thay đổi sau mỗi thao tác.

### Ý tưởng và sơ đồ

Ví dụ `s = "aaabc"`:

```mermaid
flowchart LR
    A["aaabc"] -- "chọn a ở giữa,<br/>xóa a bên trái" --> B["aabc"]
    B -- "chọn a đầu,<br/>xóa a bên phải" --> C["abc"]
    C --> R(["Không còn chữ lặp<br/>độ dài 3"])
```

```mermaid
flowchart TD
    Q{"Chữ x còn ít nhất 2 bản?"}
    Q -- "Có" --> D["Xóa được 1 bản của x"]
    D --> Q
    Q -- "Không, còn đúng 1" --> K(["Bản cuối của x<br/>không bao giờ bị xóa"])
```

### Các bước giải

1. Đưa mọi ký tự của chuỗi vào một tập.
2. Trả về kích thước của tập.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), tập có tối đa 26 phần tử.

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy hỏi: thao tác này **giữ nguyên** điều gì, và **làm được** tới đâu? Hai câu trả lời ghép lại thường cho ngay công thức.
- Nhiều bài "Easy" có phát biểu dài dòng nhưng đáp án chỉ là một phép đếm.

### Bài nâng cao gợi ý

- [387. First Unique Character in a String](#p0387): đếm tần suất ký tự để tìm chữ chỉ xuất hiện một lần.
- [1832. Check if the Sentence Is Pangram](#p1832): cũng là đếm số chữ cái phân biệt, so với 26.
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316): giữ mỗi chữ đúng một lần nhưng còn yêu cầu kết quả nhỏ nhất theo thứ tự từ điển, cần ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

---

## <a id="p2718"></a>2718. Sum of Matrix After Queries

**Độ khó:** Trung bình · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-matrix-after-queries/) · [Lời giải 4 ngôn ngữ](../../medium/2718-sum-of-matrix-after-queries/)

### Bài toán hỏi gì

Một ma trận `n × n` ban đầu toàn số 0. Mỗi truy vấn ghi đè **cả một hàng** hoặc **cả một cột** bằng một giá trị. Sau khi thực hiện hết các truy vấn, trả về tổng mọi phần tử của ma trận.

### Cách nghĩ

- **Ngây thơ:** dựng ma trận và thực hiện từng truy vấn, mỗi truy vấn O(n). Với n và số truy vấn tới 10^4 · 5 · 10^4 thì tới 5 · 10^8 thao tác, cộng thêm O(n²) bộ nhớ, quá nặng.
- **Câu hỏi then chốt:** giá trị cuối của một ô do ai quyết định? Do **truy vấn cuối cùng** chạm vào nó. Mọi truy vấn trước đó đều vô nghĩa với ô ấy.
- Vậy hãy **duyệt ngược** các truy vấn. Khi gặp một hàng lần đầu (trong chiều ngược), lần ghi này là lần cuối cùng thật sự của hàng đó. Nhưng không phải cả `n` ô của hàng đều giữ giá trị này: những ô thuộc các cột đã gặp trước đó (tức là bị ghi đè **sau** trong thời gian thật) đã có chủ.
- Do đó đóng góp của hàng là `val × (n − số cột đã gặp)`. Cột thì đối xứng. Một hàng gặp lần thứ hai trở đi (trong chiều ngược) bị bỏ qua vì đã có lần ghi muộn hơn thắng.
- Chỉ cần hai tập (hoặc hai mảng đánh dấu) cho hàng và cột đã gặp.

### Kiến thức cần có trước

- Tập băm hoặc mảng đánh dấu.
- Kỹ thuật **xử lý ngược thời gian**: khi thao tác sau ghi đè thao tác trước, đi ngược để thao tác đầu tiên gặp được là thao tác có hiệu lực.

### Ý tưởng và sơ đồ

Ví dụ `n = 3`, truy vấn theo thứ tự: hàng 0 = 1, cột 2 = 2, hàng 2 = 3, cột 0 = 4. Duyệt ngược:

```mermaid
flowchart LR
    Q4["cột 0 = 4<br/>hàng đã gặp: 0<br/>+4 · 3 = 12"] --> Q3["hàng 2 = 3<br/>cột đã gặp: 1<br/>+3 · 2 = 6"]
    Q3 --> Q2["cột 2 = 2<br/>hàng đã gặp: 1<br/>+2 · 2 = 4"]
    Q2 --> Q1["hàng 0 = 1<br/>cột đã gặp: 2<br/>+1 · 1 = 1"]
    Q1 --> R(["Tổng 23"])
```

```mermaid
flowchart TD
    S["Lấy truy vấn tiếp theo<br/>(từ cuối về đầu)"] --> T{"Hàng hay cột?"}
    T -- "Hàng r" --> RS{"r đã gặp?"}
    RS -- "Rồi" --> S
    RS -- "Chưa" --> RA["Đánh dấu r<br/>cộng val · (n - số cột đã gặp)"] --> S
    T -- "Cột c" --> CS{"c đã gặp?"}
    CS -- "Rồi" --> S
    CS -- "Chưa" --> CA["Đánh dấu c<br/>cộng val · (n - số hàng đã gặp)"] --> S
```

### Các bước giải

1. Tạo hai tập rỗng cho hàng và cột đã gặp; `total = 0`.
2. Duyệt truy vấn từ cuối về đầu.
3. Truy vấn hàng chưa gặp: đánh dấu, cộng `val * (n - số cột đã gặp)`. Truy vấn cột chưa gặp: đánh dấu, cộng `val * (n - số hàng đã gặp)`. Truy vấn đã gặp: bỏ qua.
4. Trả về `total` (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O(q), q là số truy vấn.
- **Bộ nhớ:** O(min(q, n)) cho hai tập.

### Sau bài này bạn nên biết

- Khi thao tác sau **ghi đè** thao tác trước, duyệt ngược biến "ghi đè" thành "lấp chỗ trống": lần đầu gặp là lần thắng.
- Đếm "phần còn trống" của một hàng bằng số cột **chưa** bị chiếm, không cần dựng ma trận.
- Nhớ dùng 64 bit: tổng có thể tới 10^4 · 10^4 · 10^5 = 10^13.

### Bài nâng cao gợi ý

- [1252. Cells with Odd Values in a Matrix](05-toan-va-bit.md#p1252): cũng là thao tác trên cả hàng/cột, chỉ cần đếm số lần mỗi hàng, mỗi cột bị chạm.
- [2661. First Completely Painted Row or Column](#p2661): theo dõi số ô đã tô của từng hàng và cột thay vì dựng lại ma trận.
- [803. Bricks Falling When Hit](14-do-thi-bfs-dfs.md#p0803): một bài khó dùng ý tưởng xử lý ngược thời gian kết hợp Union-Find.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)

---

## <a id="p2729"></a>2729. Check if The Number is Fascinating

**Độ khó:** Dễ · **Tag:** Hash Table, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-the-number-is-fascinating/) · [Lời giải 4 ngôn ngữ](../../easy/2729-check-if-the-number-is-fascinating/)

### Bài toán hỏi gì

Cho một số có ba chữ số `n`. Viết liền nhau `n`, `2n` và `3n` thành một chuỗi. Kiểm tra xem chuỗi đó có chứa mỗi chữ số từ 1 đến 9 **đúng một lần** và không có chữ số 0 hay không.

### Cách nghĩ

- **Trực tiếp:** ghép ba số thành chuỗi rồi kiểm tra. Không cần mẹo gì, chỉ cần diễn đạt điều kiện "mỗi chữ số 1..9 đúng một lần" cho gọn.
- **Diễn đạt điều kiện:** "đúng một lần mỗi chữ số trong 9 chữ số, không có gì khác" tương đương với ba điều: chuỗi dài **đúng 9** ký tự, **không có** `'0'`, và có **9 ký tự phân biệt**. Nếu có chữ số lặp, số ký tự phân biệt sẽ nhỏ hơn 9; nếu dài hơn 9, độ dài đã sai.
- **Quan sát phụ:** `3n` với `n ≥ 334` có 4 chữ số, nên chuỗi dài hơn 9 và tự động sai; điều kiện độ dài đã bao phủ trường hợp này.

### Kiến thức cần có trước

- Chuyển số thành chuỗi và ghép chuỗi.
- Tập băm (hoặc mảng đếm 10 phần tử) để kiểm tra tính phân biệt.

### Ý tưởng và sơ đồ

Ví dụ `n = 192`:

```mermaid
flowchart LR
    A["n = 192"] --> B["2n = 384"] --> C["3n = 576"]
    C --> D["Ghép: 192384576"]
    D --> R(["Đủ 1..9, mỗi số một lần:<br/>đúng"])
```

```mermaid
flowchart TD
    S["joined = n + 2n + 3n<br/>(ghép chuỗi)"] --> L{"Độ dài bằng 9?"}
    L -- "Không" --> F(["Sai"])
    L -- "Có" --> Z{"Có chữ số 0?"}
    Z -- "Có" --> F
    Z -- "Không" --> D{"9 ký tự phân biệt?"}
    D -- "Không" --> F
    D -- "Có" --> T(["Đúng"])
```

Với `n = 100`, chuỗi là `100200300`, có chữ số 0 nên sai ngay.

### Các bước giải

1. Ghép chuỗi `joined` từ `n`, `2n`, `3n`.
2. Nếu độ dài khác 9, trả về sai.
3. Nếu có `'0'`, trả về sai.
4. Trả về đúng khi số ký tự phân biệt bằng 9.

### Độ phức tạp

- **Thời gian:** O(1), chuỗi dài không quá 12 ký tự.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Là một hoán vị của tập X" có thể kiểm tra bằng: cùng độ dài, mọi phần tử thuộc X, và không lặp.
- Viết điều kiện thành các phép kiểm tra rẻ, loại trường hợp sai sớm nhất có thể.
- Có thể so sánh chuỗi đã sắp xếp với `"123456789"` như một cách khác, gọn nhưng tốn O(k log k).

### Bài nâng cao gợi ý

- [36. Valid Sudoku](#p0036): kiểm tra mỗi hàng, cột, ô 3 × 3 chứa các chữ số 1..9 không lặp, cùng ý tưởng dùng tập.
- [242. Valid Anagram](#p0242): kiểm tra hai chuỗi là hoán vị của nhau bằng đếm tần suất.
- [1832. Check if the Sentence Is Pangram](#p1832): kiểm tra đủ 26 chữ cái, dạng "đủ mặt mọi phần tử".

### Bài liên quan (cùng tag)

- [12. Integer to Roman](#p0012) (Hash Table, Math)
- [13. Roman to Integer](#p0013) (Hash Table, Math)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Hash Table, Math)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Hash Table, Math)
- [202. Happy Number](05-toan-va-bit.md#p0202) (Hash Table, Math)
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264) (Hash Table, Math)

---

## <a id="p2733"></a>2733. Neither Minimum nor Maximum

**Độ khó:** Dễ · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/neither-minimum-nor-maximum/) · [Lời giải 4 ngôn ngữ](../../easy/2733-neither-minimum-nor-maximum/)

### Bài toán hỏi gì

Cho một mảng các số nguyên dương khác nhau, trả về một giá trị bất kỳ không phải nhỏ nhất cũng không phải lớn nhất, hoặc `-1` nếu không có giá trị như vậy.

### Cách nghĩ

- **Ngây thơ:** tìm min và max của cả mảng (O(n)) rồi trả về phần tử đầu tiên khác cả hai. Đúng và đã đủ nhanh.
- **Câu hỏi hay hơn:** có cần nhìn cả mảng không? Đề cho phép trả về **bất kỳ** đáp án nào. Chỉ cần ba phần tử khác nhau là có một phần tử "ở giữa": có số nhỏ hơn nó và số lớn hơn nó, nên nó không thể là min hay max của cả mảng.
- Vậy chỉ nhìn ba phần tử đầu là đủ, độ phức tạp O(1).
- Ít hơn ba phần tử thì mọi giá trị đều là min hoặc max, trả về `-1`.

### Kiến thức cần có trước

- Định nghĩa min, max và trung vị của ba số.
- Thói quen đọc kỹ đề: "trả về bất kỳ" thường là gợi ý để làm ít việc hơn.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Mảng nums"] --> Q{"Độ dài < 3?"}
    Q -- "Có" --> N(["Trả về -1"])
    Q -- "Không" --> T["Lấy a, b, c là ba phần tử đầu"]
    T --> M(["Trả về a + b + c - min - max"])
```

Ví dụ `nums = [3, 2, 1, 4]`: ba phần tử đầu là 3, 2, 1, trung vị là 2. Số 2 có 1 nhỏ hơn và 3 lớn hơn, nên chắc chắn không phải min hay max của cả mảng (đáp án 3 cũng đúng).

### Các bước giải

1. Nếu mảng có ít hơn 3 phần tử, trả về `-1`.
2. Lấy `a, b, c` là ba phần tử đầu.
3. Trả về phần tử giữa: `a + b + c - min(a, b, c) - max(a, b, c)`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đề cho phép "bất kỳ đáp án nào", hãy tìm **bằng chứng cục bộ** đủ để kết luận thay vì tính toàn cục.
- Trung vị của ba số khác nhau luôn có một số nhỏ hơn và một số lớn hơn nó.
- Điều kiện "các phần tử khác nhau" là then chốt; nếu có trùng lặp, ba phần tử đầu có thể đều bằng min.

### Bài nâng cao gợi ý

- [2148. Count Elements With Strictly Smaller and Greater Elements](18-mang-cong-don-va-cay-fenwick.md#p2148): đếm tất cả phần tử như vậy, khi có trùng lặp.
- [1200. Minimum Absolute Difference](17-sap-xep-heap-chia-de-tri.md#p1200): một bài dễ khác dựa vào thứ tự của các giá trị.
- [2780. Minimum Index of a Valid Split](#p2780): chia mảng dựa trên tính chất toàn cục, cần suy luận kỹ hơn.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p2735"></a>2735. Collecting Chocolates

**Độ khó:** Trung bình · **Tag:** Array, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/collecting-chocolates/) · [Lời giải 4 ngôn ngữ](../../medium/2735-collecting-chocolates/)

### Bài toán hỏi gì

Có `n` loại sô-cô-la đặt trên `n` ô xếp vòng tròn, ô `i` có giá `nums[i]`. Mỗi lần trả phí `x`, mọi loại dịch sang ô kế tiếp. Mua một viên tốn giá của ô nó đang nằm. Tìm tổng chi phí nhỏ nhất để có đủ mỗi loại một viên.

### Cách nghĩ

- **Ngây thơ:** tìm kiếm mọi thứ tự xen kẽ giữa "mua" và "xoay". Không gian quá lớn.
- **Quan sát 1:** thứ tự không quan trọng, chỉ **tổng số lần xoay `k`** là quan trọng. Nếu xoay `k` lần, mỗi loại lần lượt đi qua `k + 1` ô liên tiếp trên vòng tròn, và ta mua nó lúc nó ở ô rẻ nhất trong số đó.
- **Quan sát 2:** xoay từ `n` lần trở lên là vô ích, vì đã đi hết vòng. Vậy chỉ cần thử `k = 0..n-1`: chi phí là `k * x + tổng các min trên cửa sổ độ dài k + 1`.
- **Quan sát 3:** cửa sổ ứng với `k` chính là cửa sổ ứng với `k - 1` thêm một ô. Giữ mảng `best[i]` là giá rẻ nhất đã gặp của loại `i`, mỗi lần tăng `k` chỉ cần cập nhật với một ô mới. Mỗi `k` tốn O(n), tổng O(n²) với n ≤ 1000 là ổn.

### Kiến thức cần có trước

- Chỉ số vòng tròn với phép lấy dư `(i + k) % n`.
- Liệt kê theo một tham số rồi tính chi phí cho từng giá trị.
- Min cộng dồn (running minimum).

### Ý tưởng và sơ đồ

Ví dụ `nums = [20, 1, 15]`, `x = 5`:

```mermaid
flowchart TD
    K0["k = 0: best = [20, 1, 15]<br/>chi phí 0 + 36 = 36"] --> K1["k = 1: best = [1, 1, 15]<br/>chi phí 5 + 17 = 22"]
    K1 --> K2["k = 2: best = [1, 1, 1]<br/>chi phí 10 + 3 = 13"]
    K2 --> R(["Đáp án: min = 13"])
```

Đánh đổi bên trong mỗi bước:

```mermaid
flowchart LR
    A["Tăng k thêm 1"] --> B["Phí xoay tăng thêm x"]
    A --> C["Mỗi loại có thêm một ô để chọn<br/>best[i] = min(best[i], nums[(i+k) % n])"]
    B --> D["Chi phí(k) = k·x + Σ best"]
    C --> D
    D --> E["answer = min(answer, chi phí(k))"]
```

### Các bước giải

1. `best = nums` (sao chép), `answer = tổng nums`.
2. Với `k = 1..n-1`: cập nhật `best[i] = min(best[i], nums[(i + k) % n])` cho mọi `i`; tính `k * x + Σ best` và cập nhật `answer`.
3. Trả về `answer`.

### Độ phức tạp

- **Thời gian:** O(n²): n giá trị `k`, mỗi giá trị cập nhật n loại.
- **Bộ nhớ:** O(n) cho mảng `best`.

### Sau bài này bạn nên biết

- Khi lời giải phụ thuộc vào một "tham số toàn cục" nhỏ (ở đây là số lần xoay), hãy **liệt kê tham số đó** và giải bài con dễ hơn cho mỗi giá trị.
- Các bài con liên tiếp thường lồng nhau; tận dụng kết quả của bước trước để mỗi bước chỉ tốn O(n).
- Tổng có thể vượt 32 bit (`n * 10^9`), dùng `long` trong C#.

### Bài nâng cao gợi ý

- [2809. Minimum Time to Make Array Sum At Most x](https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/): cũng liệt kê số bước thời gian, nhưng kết hợp sắp xếp và DP.
- [1423. Maximum Points You Can Obtain from Cards](03-cua-so-truot.md#p1423): cửa sổ trên mảng coi như vòng tròn.
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): lấy cực trị trên mọi cửa sổ độ dài cố định bằng hàng đợi đơn điệu, gợi ý cách tăng tốc khi n lớn hơn nhiều.

### Bài liên quan (cùng tag)

- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Enumeration)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Array, Enumeration)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Array, Enumeration)
- [1534. Count Good Triplets](05-toan-va-bit.md#p1534) (Array, Enumeration)
- [1566. Detect Pattern of Length M Repeated K or More Times](03-cua-so-truot.md#p1566) (Array, Enumeration)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Enumeration)

---

## <a id="p2740"></a>2740. Find the Value of the Partition

**Độ khó:** Trung bình · **Tag:** Array, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-value-of-the-partition/) · [Lời giải 4 ngôn ngữ](../../medium/2740-find-the-value-of-the-partition/)

### Bài toán hỏi gì

Chia mảng thành hai nhóm khác rỗng sao cho `|max(nhóm 1) - min(nhóm 2)|` nhỏ nhất, và trả về giá trị nhỏ nhất đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia, có 2^n cách. Không thể.
- **Hỏi ngược lại:** giá trị của một cách chia là khoảng cách giữa **hai phần tử khác nhau** của mảng (max của nhóm này và min của nhóm kia). Vậy đáp án không thể nhỏ hơn khoảng cách nhỏ nhất giữa hai phần tử bất kỳ.
- Khoảng cách nhỏ nhất giữa hai phần tử luôn nằm ở **hai phần tử kề nhau sau khi sắp xếp**.
- Và giới hạn dưới đó luôn đạt được: nếu sau khi sắp xếp, khoảng cách nhỏ nhất nằm giữa vị trí `i` và `i + 1`, cho nhóm 1 là mọi phần tử tới `i`, nhóm 2 là phần còn lại. Khi đó max nhóm 1 là `sorted[i]`, min nhóm 2 là `sorted[i+1]`.
- Bài toán chia nhóm phức tạp rút gọn thành "sắp xếp rồi tìm hiệu kề nhỏ nhất".

### Kiến thức cần có trước

- Sắp xếp và tính chất: cặp gần nhau nhất luôn kề nhau trong thứ tự đã sắp.
- Lập luận "giới hạn dưới + cách đạt được" để chứng minh tối ưu.

### Ý tưởng và sơ đồ

Ví dụ `nums = [100, 1, 10]`:

```mermaid
flowchart LR
    A["Sắp xếp: 1, 10, 100"] --> B["Hiệu kề: 9 và 90"]
    B --> C["Nhỏ nhất 9 tại giữa 1 và 10"]
    C --> D(["Nhóm 1 = {1}, nhóm 2 = {10, 100}<br/>giá trị 10 - 1 = 9"])
```

```mermaid
flowchart TD
    L["Mọi cách chia: giá trị = |a - b|<br/>với a, b là hai phần tử khác nhau"] --> G["≥ hiệu kề nhỏ nhất sau khi sắp xếp"]
    C["Cắt mảng đã sắp tại hiệu kề nhỏ nhất"] --> E["Đạt đúng giá trị đó"]
    G --> R(["Đáp án = hiệu kề nhỏ nhất"])
    E --> R
```

### Các bước giải

1. Sắp xếp (một bản sao của) mảng.
2. Duyệt và lấy min của `sorted[i + 1] - sorted[i]`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao (O(1) thêm nếu được sắp tại chỗ).

### Sau bài này bạn nên biết

- Nhiều bài "chia nhóm tối ưu" có lời giải đơn giản khi nhìn qua thứ tự đã sắp: một cách chia tối ưu là **cắt một nhát** trên mảng đã sắp.
- Chứng minh tối ưu bằng cặp lập luận: giới hạn dưới cho mọi phương án, và một phương án cụ thể đạt giới hạn đó.
- Giá trị trùng nhau cho hiệu 0, vẫn hợp lệ.

### Bài nâng cao gợi ý

- [1200. Minimum Absolute Difference](17-sap-xep-heap-chia-de-tri.md#p1200): cùng ý tưởng hiệu kề nhỏ nhất, nhưng phải liệt kê mọi cặp đạt nó.
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539): hiệu kề nhỏ nhất trên vòng tròn, cần xét thêm cặp đầu–cuối.
- [1984. Minimum Difference Between Highest and Lowest of K Scores](03-cua-so-truot.md#p1984): sắp xếp rồi trượt cửa sổ độ dài k.

### Bài liên quan (cùng tag)

- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
- [47. Permutations II](09-quay-lui.md#p0047) (Array, Sorting)
- [49. Group Anagrams](#p0049) (Array, Sorting)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Sorting)

---

## <a id="p2744"></a>2744. Find Maximum Number of String Pairs

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-maximum-number-of-string-pairs/) · [Lời giải 4 ngôn ngữ](../../easy/2744-find-maximum-number-of-string-pairs/)

### Bài toán hỏi gì

Cho các từ khác nhau, mỗi từ gồm hai chữ cái. Ghép một từ với một từ khác là dạng đảo ngược của nó; mỗi từ thuộc nhiều nhất một cặp. Đếm số cặp ghép được nhiều nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, kiểm tra từ này có phải đảo của từ kia không, O(n²). Với n ≤ 50 là đủ, nhưng đây là dịp luyện mẫu bảng băm.
- **Có cần "tối đa hóa" không?** Vì các từ khác nhau, mỗi từ chỉ có đúng **một** từ có thể ghép với nó (dạng đảo của nó). Các cặp không tranh giành nhau, nên không có lựa chọn nào cần tối ưu: chỉ cần đếm.
- Câu hỏi "dạng đảo của từ này đã xuất hiện chưa?" là câu hỏi tra cứu, dùng **tập hợp**: duyệt một lượt, kiểm tra trước, thêm sau.
- Từ như `"zz"` là dạng đảo của chính nó, nhưng không được ghép với chính mình. Kiểm tra **trước khi** thêm từ hiện tại vào tập tự động xử lý trường hợp này.

### Kiến thức cần có trước

- Tập hợp băm: thêm và tra cứu trung bình O(1).
- Mẫu "tra cứu trước, lưu sau" của [1. Two Sum](#p0001).
- Đảo ngược chuỗi.

### Ý tưởng và sơ đồ

Ví dụ `words = ["cd", "ac", "dc", "ca", "zz"]`:

```mermaid
flowchart LR
    A["'cd': tìm 'dc', chưa có<br/>lưu 'cd'"] --> B["'ac': tìm 'ca', chưa có<br/>lưu 'ac'"]
    B --> C["'dc': tìm 'cd', có<br/>cặp 1"]
    C --> D["'ca': tìm 'ac', có<br/>cặp 2"]
    D --> E["'zz': tìm 'zz', chưa có<br/>lưu 'zz'"]
    E --> R(["Đáp án 2"])
```

```mermaid
flowchart TD
    W["Lấy từ w"] --> Q{"Đảo của w có trong seen?"}
    Q -- "Có" --> P["pairs += 1"] --> S["Thêm w vào seen"]
    Q -- "Không" --> S
    S --> W
```

### Các bước giải

1. Tạo tập `seen` rỗng và biến đếm `pairs = 0`.
2. Với mỗi từ `w`: nếu dạng đảo của `w` có trong `seen` thì tăng `pairs`.
3. Thêm `w` vào `seen`.
4. Trả về `pairs`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi từ chỉ có hai chữ cái.
- **Bộ nhớ:** O(n) cho tập hợp.

### Sau bài này bạn nên biết

- Trước khi tối ưu một bài "ghép cặp tối đa", hãy kiểm tra xem các cặp có tranh nhau không; nếu không, chỉ cần đếm.
- Mẫu "tra cứu trước, lưu sau" ngăn một phần tử ghép với chính nó.
- Nếu đề cho phép từ trùng nhau, cần đếm tần suất thay vì dùng tập hợp.

### Bài nâng cao gợi ý

- [1679. Max Number of K-Sum Pairs](#p1679): ghép cặp có phần tử trùng, cần đếm tần suất.
- [2441. Largest Positive Integer That Exists With Its Negative](#p2441): tra cứu "phần đối" trong tập hợp.
- [532. K-diff Pairs in an Array](#p0532): đếm cặp theo điều kiện, phải cẩn thận trường hợp tự ghép (k = 0).

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](#p0500) (Array, Hash Table, String)

---

## <a id="p2748"></a>2748. Number of Beautiful Pairs

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Math, Counting, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-beautiful-pairs/) · [Lời giải 4 ngôn ngữ](../../easy/2748-number-of-beautiful-pairs/)

### Bài toán hỏi gì

Đếm số cặp chỉ số `i < j` sao cho **chữ số đầu** của `nums[i]` và **chữ số cuối** của `nums[j]` nguyên tố cùng nhau (ước chung lớn nhất bằng 1).

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, tính chữ số đầu, chữ số cuối rồi gọi `gcd`. Mất O(n²); với n ≤ 100 vẫn chạy được, nhưng ta có thể làm tốt hơn và cách tốt hơn mới là bài học.
- **Quan sát:** một cặp chỉ phụ thuộc vào **hai chữ số**, mỗi chữ số trong khoảng 1..9 (đề đảm bảo chữ số cuối khác 0). Số "loại" phần tử rất nhỏ, trong khi số phần tử có thể lớn.
- Khi gặp số liệt kê theo kiểu "cặp `i < j`", mẫu quen thuộc là **đi từ trái sang phải và đếm những gì đã gặp**, giống [1. Two Sum](#p0001): đứng ở `j`, ta chỉ cần biết có bao nhiêu phần tử phía trước có chữ số đầu là 1, là 2, ..., là 9.
- Với mỗi `j`, cộng `first[d]` cho mọi `d` mà `gcd(d, chữ số cuối của nums[j]) = 1`. Sau đó ghi nhận chữ số đầu của `nums[j]` vào bảng.

### Kiến thức cần có trước

- Lấy chữ số cuối bằng `% 10`, chữ số đầu bằng cách chia 10 đến khi còn một chữ số.
- Thuật toán Euclid tính `gcd`.
- Mẫu "đếm cặp `i < j` bằng bảng tần suất các phần tử đã đi qua", như [1512. Number of Good Pairs](#p1512).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 5, 1, 4]`:

```mermaid
flowchart LR
    A["x = 2, cuối 2<br/>bảng trống, +0<br/>first[2] = 1"] --> B["x = 5, cuối 5<br/>gcd(2,5) = 1, +1<br/>first[5] = 1"]
    B --> C["x = 1, cuối 1<br/>2 và 5 đều hợp, +2<br/>first[1] = 1"]
    C --> D["x = 4, cuối 4<br/>5 và 1 hợp, 2 không, +2"]
    D --> R(["Tổng 5"])
```

```mermaid
flowchart TD
    X["Lấy x"] --> L["last = x % 10"]
    L --> Q{"Với d = 1..9:<br/>gcd(d, last) == 1?"}
    Q -- "Có" --> ADD["ans += first[d]"]
    Q -- "Không" --> SKIP["Bỏ qua"]
    ADD --> F["Tính chữ số đầu của x<br/>first[đầu]++"]
    SKIP --> F
    F --> X
```

Thứ tự **cộng trước, ghi nhận sau** đảm bảo chỉ đếm cặp có `i < j` và không ghép một phần tử với chính nó.

### Các bước giải

1. Tạo mảng `first[10]` toàn 0.
2. Với mỗi `x`: lấy `last = x % 10`; cộng `first[d]` cho mọi `d` từ 1 đến 9 nguyên tố cùng nhau với `last`.
3. Rút gọn `x` còn chữ số đầu rồi tăng `first` tương ứng.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n · (9 + số chữ số)), thực tế là tuyến tính.
- **Bộ nhớ:** O(1), bảng 10 ô.

### Sau bài này bạn nên biết

- Khi điều kiện của cặp chỉ phụ thuộc vào vài "đặc trưng" có ít giá trị, hãy **gom phần tử theo đặc trưng** rồi đếm theo nhóm thay vì theo từng cặp.
- Mẫu "đếm cặp `i < j`": duyệt một lượt, tra bảng trước, cập nhật bảng sau.
- `gcd(d, 1) = 1` với mọi `d`, còn `gcd(1, x) = 1` với mọi `x`: chữ số 1 luôn tạo cặp đẹp.

### Bài nâng cao gợi ý

- [1512. Number of Good Pairs](#p1512): mẫu đếm cặp bằng bảng tần suất ở dạng đơn giản nhất.
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183): cũng gom theo đặc trưng (ước chung với k) nhưng số nhóm lớn hơn.
- [1979. Find Greatest Common Divisor of Array](05-toan-va-bit.md#p1979): luyện thuật toán Euclid.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](#p0914) (Array, Counting, Hash Table, Math, Number Theory)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Counting, Hash Table, Math, Number Theory)
- [2001. Number of Pairs of Interchangeable Rectangles](#p2001) (Array, Counting, Hash Table, Math, Number Theory)
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183) (Array, Counting, Hash Table, Math, Number Theory)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Array, Hash Table, Math, Number Theory)
- [1512. Number of Good Pairs](#p1512) (Array, Counting, Hash Table, Math)

---

## <a id="p2763"></a>2763. Sum of Imbalance Numbers of All Subarrays

**Độ khó:** Khó · **Tag:** Array, Hash Table, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/) · [Lời giải 4 ngôn ngữ](../../hard/2763-sum-of-imbalance-numbers-of-all-subarrays/)

### Bài toán hỏi gì

"Độ mất cân bằng" của một dãy là số vị trí mà sau khi sắp xếp, hai phần tử kề nhau chênh nhau **hơn 1**. Tính tổng độ mất cân bằng của mọi đoạn con liên tiếp.

### Cách nghĩ

- **Ngây thơ:** với mỗi đoạn con (O(n²) đoạn), sắp xếp rồi đếm. Tổng cộng O(n³ log n), với n = 1000 là quá chậm.
- **Đổi góc nhìn:** đặt các giá trị **phân biệt** của đoạn lên trục số. Chúng tạo thành những "cụm" số nguyên liên tiếp (ví dụ `{1, 2, 3, 5, 6, 9}` có ba cụm `1-3`, `5-6`, `9`). Mỗi khoảng trống giữa hai cụm đúng là một chỗ "chênh hơn 1" sau khi sắp xếp. Vậy **độ mất cân bằng = số cụm - 1**. Phần tử lặp lại không ảnh hưởng gì.
- **Tính tăng dần:** cố định điểm đầu `i`, kéo dài điểm cuối `j` từng bước. Khi thêm giá trị `x`:
  - `x` đã có: số cụm không đổi.
  - `x` mới: tạo một cụm mới (+1); nếu `x - 1` đã có thì `x` nhập vào cụm bên dưới (-1); nếu `x + 1` đã có thì nhập vào cụm bên trên (-1). Nếu cả hai đều có, `x` nối hai cụm thành một.
- Mỗi bước cập nhật O(1), tổng O(n²): với n ≤ 1000 là khoảng một triệu thao tác, rất nhanh.
- Vì giá trị nằm trong `1..n`, dùng mảng đánh dấu kích thước `n + 2` thay cho bảng băm (khỏi lo biên `x - 1`, `x + 1`).

### Kiến thức cần có trước

- Liệt kê mọi đoạn con bằng cách cố định đầu trái và kéo dài đầu phải, cập nhật đáp án tăng dần.
- Tư duy về "cụm số liên tiếp", như trong [128. Longest Consecutive Sequence](#p0128).
- Bảng đánh dấu / bảng băm để kiểm tra "đã có chưa".

### Ý tưởng và sơ đồ

Thêm một giá trị mới `x` vào tập hiện có làm số cụm thay đổi như sau:

```mermaid
flowchart TD
    X["Thêm x"] --> S{"x đã có?"}
    S -- "Có" --> K["Số cụm giữ nguyên"]
    S -- "Không" --> N["cụm + 1"]
    N --> A{"x - 1 đã có?"}
    A -- "Có" --> A1["cụm - 1 (nhập cụm dưới)"]
    A -- "Không" --> B{"x + 1 đã có?"}
    A1 --> B
    B -- "Có" --> B1["cụm - 1 (nhập cụm trên)"]
    B -- "Không" --> R["Cộng (cụm - 1) vào đáp án"]
    B1 --> R
    K --> R
```

Ví dụ `nums = [2, 3, 1, 4]` với điểm đầu `i = 0`:

```mermaid
flowchart LR
    A["thêm 2<br/>{2}: 1 cụm<br/>+0"] --> B["thêm 3<br/>{2,3}: 1 cụm<br/>+0"]
    B --> C["thêm 1<br/>{1,2,3}: 1 cụm<br/>+0"]
    C --> D["thêm 4<br/>{1..4}: 1 cụm<br/>+0"]
```

Với `i = 1`: `{3}` rồi `{1, 3}` (2 cụm, +1) rồi `{1, 3, 4}` (2 cụm, +1). Với `i = 2`: `{1}` rồi `{1, 4}` (+1). Tổng là 3.

### Các bước giải

1. Với mỗi điểm đầu `i`: tạo mảng `seen` toàn `false`, `groups = 0`.
2. Với mỗi `j` từ `i` đến `n - 1`, gọi `x = nums[j]`: nếu `x` chưa có thì đánh dấu, `groups += 1`, trừ 1 cho mỗi hàng xóm `x - 1`, `x + 1` đã có.
3. Cộng `groups - 1` vào đáp án.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi cặp `(i, j)` xử lý O(1).
- **Bộ nhớ:** O(n) cho mảng đánh dấu (tạo lại cho mỗi `i`).

### Sau bài này bạn nên biết

- Một đại lượng định nghĩa qua "sắp xếp rồi đếm" thường có cách diễn đạt khác không cần sắp xếp; ở đây là **số cụm - 1**.
- Mẫu "cố định đầu trái, kéo dài đầu phải, cập nhật O(1)" đưa bài toán mọi đoạn con về O(n²).
- Khi thêm một điểm vào tập số nguyên, chỉ hai hàng xóm `x ± 1` quyết định cụm thay đổi thế nào.
- Bài này còn có lời giải O(n) bằng cách đếm đóng góp của từng phần tử, đáng thử sau khi nắm lời giải O(n²).

### Bài nâng cao gợi ý

- [128. Longest Consecutive Sequence](#p0128): tìm cụm số liên tiếp dài nhất, cùng tư duy "hàng xóm x ± 1".
- [2104. Sum of Subarray Ranges](07-ngan-xep.md#p2104): tính tổng một đại lượng trên mọi đoạn con, có cả lời giải O(n²) lẫn O(n).
- [828. Count Unique Characters of All Substrings of a Given String](10-quy-hoach-dong.md#p0828): đếm đóng góp của từng phần tử vào mọi đoạn con.
- [2262. Total Appeal of A String](10-quy-hoach-dong.md#p2262): cùng mẫu đóng góp, bản dễ hơn.

### Bài liên quan (cùng tag)

- [1995. Count Special Quadruplets](#p1995) (Array, Enumeration, Hash Table)
- [2025. Maximum Number of Ways to Partition an Array](18-mang-cong-don-va-cay-fenwick.md#p2025) (Array, Enumeration, Hash Table)
- [2094. Finding 3-Digit Even Numbers](#p2094) (Array, Enumeration, Hash Table)
- [2122. Recover the Original Array](#p2122) (Array, Enumeration, Hash Table)
- [2249. Count Lattice Points Inside a Circle](05-toan-va-bit.md#p2249) (Array, Enumeration, Hash Table)
- [2261. K Divisible Elements Subarrays](16-cay-tien-to-trie.md#p2261) (Array, Enumeration, Hash Table)

---

## <a id="p2765"></a>2765. Longest Alternating Subarray

**Độ khó:** Dễ · **Tag:** Array, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-alternating-subarray/) · [Lời giải 4 ngôn ngữ](../../easy/2765-longest-alternating-subarray/)

### Bài toán hỏi gì

Tìm đoạn con liên tiếp dài nhất (ít nhất 2 phần tử) mà hiệu giữa các phần tử kề nhau lần lượt là `+1, -1, +1, -1, ...`, tức là đoạn "nhảy qua lại" giữa hai giá trị `a` và `a + 1`, bắt đầu từ `a`. Trả về độ dài, hoặc -1 nếu không có.

### Cách nghĩ

- **Ngây thơ:** thử mọi điểm đầu, kéo dài đến khi vi phạm. O(n²), với n ≤ 100 là đủ nhanh.
- **Tìm cách tuyến tính:** một đoạn hợp lệ phải bắt đầu bằng bước `+1`. Từ một điểm như vậy, kéo dài đến khi mẫu bị phá: ta được một **đoạn tối đại**.
- **Câu hỏi then chốt:** sau khi đoạn tối đại `[i, j]` kết thúc, điểm đầu tiếp theo nên thử ở đâu?
  - Bên trong đoạn, các bước `+1` nằm ở các vị trí cùng tính chẵn lẻ với `i`. Đoạn bắt đầu từ đó chỉ là **hậu tố** của đoạn hiện tại, nên không thể dài hơn.
  - Nhưng phần tử cuối `j` có thể mở đầu một đoạn mới: ví dụ `1 2 1 2 3`, mẫu bị phá ở bước `2 → 3` (cần -1), nhưng chính `2 3` lại bắt đầu đoạn mới.
- Vậy nhảy `i = j` rồi tiếp tục. Mỗi chỉ số được đi qua tối đa hai lần, tổng O(n).

### Kiến thức cần có trước

- Duyệt mảng với hai chỉ số `i` (đầu đoạn) và `j` (cuối đoạn).
- Mẫu "đoạn tối đại rồi nhảy", như khi đếm các đoạn tăng liên tiếp.
- Bài [2760. Longest Even Odd Subarray With Threshold](03-cua-so-truot.md#p2760) với mẫu luân phiên tương tự.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 3, 4, 3, 4]`:

```mermaid
flowchart LR
    A["i = 0: 2 → 3 là +1<br/>3 → 4 cần -1, sai<br/>đoạn [2, 3], dài 2"] --> B["i = 1: 3 → 4 là +1<br/>4 → 3 là -1<br/>3 → 4 là +1"]
    B --> C["đoạn [3, 4, 3, 4]<br/>dài 4"]
    C --> R(["best = 4"])
```

Quy tắc kéo dài: bước thứ `t` (đếm từ 1) tính từ `i` phải là `+1` nếu `t` lẻ, `-1` nếu `t` chẵn.

```mermaid
flowchart TD
    S["i = 0"] --> Q{"nums[i+1] - nums[i] == 1?"}
    Q -- "Không" --> I1["i = i + 1"] --> Q
    Q -- "Có" --> J["j = i + 1"]
    J --> E{"Bước tiếp theo đúng<br/>dấu luân phiên?"}
    E -- "Có" --> J2["j = j + 1"] --> E
    E -- "Không" --> U["best = max(best, j - i + 1)<br/>i = j"]
    U --> Q
```

### Các bước giải

1. Khởi tạo `best = -1`, `i = 0`.
2. Trong khi `i < n - 1`: nếu bước từ `i` không phải `+1`, tăng `i` và tiếp tục.
3. Ngược lại, đặt `j = i + 1` và kéo dài `j` khi bước kế tiếp là `+1` (nếu `j + 1 - i` lẻ) hoặc `-1` (nếu chẵn).
4. Cập nhật `best` với `j - i + 1`, rồi gán `i = j`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được duyệt tối đa hai lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi tìm đoạn tối đại, hãy tự hỏi **điểm đầu tiếp theo có thể nằm ở đâu**: thường chỉ cần nhảy tới cuối đoạn vừa tìm (hoặc ngay sau nó), giữ thuật toán tuyến tính.
- Mẫu luân phiên có "pha": cần biết mình đang ở bước chẵn hay lẻ kể từ điểm đầu.
- Đừng quên trường hợp không có đoạn nào: đáp án là -1 chứ không phải 0 hay 1.

### Bài nâng cao gợi ý

- [978. Longest Turbulent Subarray](03-cua-so-truot.md#p0978): đoạn có chiều so sánh đổi liên tục, cùng mẫu luân phiên nhưng không cố định hiệu.
- [2760. Longest Even Odd Subarray With Threshold](03-cua-so-truot.md#p2760): luân phiên về tính chẵn lẻ, kèm ngưỡng.
- [376. Wiggle Subsequence](11-tham-lam.md#p0376): luân phiên trên dãy con (không liên tiếp), giải bằng tham lam hoặc DP.

### Bài liên quan (cùng tag)

- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Enumeration)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Array, Enumeration)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Array, Enumeration)
- [1534. Count Good Triplets](05-toan-va-bit.md#p1534) (Array, Enumeration)
- [1566. Detect Pattern of Length M Repeated K or More Times](03-cua-so-truot.md#p1566) (Array, Enumeration)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Enumeration)

---

## <a id="p2766"></a>2766. Relocate Marbles

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sorting, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/relocate-marbles/) · [Lời giải 4 ngôn ngữ](../../medium/2766-relocate-marbles/)

### Bài toán hỏi gì

Có một số viên bi đặt ở các vị trí nguyên. Mỗi lượt di chuyển lấy **toàn bộ** bi đang nằm ở một vị trí và chuyển chúng sang vị trí khác. Sau mọi lượt, liệt kê theo thứ tự tăng dần các vị trí còn ít nhất một viên bi.

### Cách nghĩ

- **Ngây thơ:** giữ một bảng đếm "vị trí → số bi" và cộng trừ theo từng lượt. Cách này đúng, nhưng thừa thông tin.
- **Câu hỏi then chốt:** đề chỉ hỏi vị trí nào **có bi**, không hỏi có bao nhiêu bi. Và mỗi lượt lại dời **tất cả** bi ở vị trí nguồn, nên sau lượt đó vị trí nguồn chắc chắn trống, vị trí đích chắc chắn có bi.
- Vậy trạng thái chỉ cần là **một tập hợp** các vị trí đang có bi. Mỗi lượt: xoá nguồn, thêm đích. Cuối cùng sắp xếp tập.
- Bẫy nhỏ: lượt có nguồn trùng đích. Nếu **xoá trước rồi thêm sau** thì vị trí vẫn còn trong tập, đúng như thực tế. Làm ngược lại (thêm trước, xoá sau) sẽ làm mất vị trí đó.

### Kiến thức cần có trước

- Tập hợp băm (`set`, `Set`, `HashSet`): thêm, xoá, kiểm tra trung bình O(1).
- Sắp xếp một danh sách số (trong JS nhớ truyền hàm so sánh số).

### Ý tưởng và sơ đồ

Với `nums = [1, 6, 7, 8]`, các lượt `1→2`, `7→9`, `2→5`:

```mermaid
flowchart LR
    S["Tập ban đầu<br/>{1, 6, 7, 8}"] --> A["1 → 2<br/>{2, 6, 7, 8}"]
    A --> B["7 → 9<br/>{2, 6, 8, 9}"]
    B --> C["2 → 5<br/>{5, 6, 8, 9}"]
    C --> R(["Sắp xếp: [5, 6, 8, 9]"])
```

Thứ tự xoá rồi thêm quan trọng khi nguồn bằng đích:

```mermaid
flowchart TD
    M["Lượt from → to"] --> D["Xoá from khỏi tập"]
    D --> AD["Thêm to vào tập"]
    AD --> Q{"from == to?"}
    Q -- "Có" --> OK["Vị trí vẫn còn trong tập: đúng"]
    Q -- "Không" --> OK2["from trống, to có bi"]
```

Một điều đáng chú ý: nhiều viên bi ở cùng chỗ (ví dụ `[1, 1, 3, 3]`) không gây khó khăn gì, vì tập hợp tự gộp chúng lại thành một phần tử.

### Các bước giải

1. Đưa mọi vị trí ban đầu vào tập `occupied`.
2. Với mỗi cặp `(moveFrom[i], moveTo[i])`: xoá nguồn, rồi thêm đích.
3. Trả về các phần tử của tập, sắp xếp tăng dần.

### Độ phức tạp

- **Thời gian:** O(n + m + k log k), với m là số lượt và k là số vị trí còn bi; phần đắt nhất là sắp xếp ở cuối.
- **Bộ nhớ:** O(n + m) cho tập hợp.

### Sau bài này bạn nên biết

- Trước khi mô phỏng, hãy hỏi: **trạng thái tối thiểu** cần lưu là gì? Ở đây "có hay không" đủ thay cho "bao nhiêu".
- Khi một thao tác gồm cả xoá lẫn thêm, kiểm tra trường hợp hai đầu trùng nhau để chọn thứ tự đúng.
- Trong JavaScript, `sort()` mặc định so sánh theo chuỗi; luôn dùng `sort((a, b) => a - b)` cho số.

### Bài nâng cao gợi ý

- [217. Contains Duplicate](#p0217): bài nhập môn về tập băm, ý tưởng "có hay không".
- [2215. Find the Difference of Two Arrays](#p2215): thao tác hiệu tập hợp trên hai mảng.
- [705. Design HashSet](15-thiet-ke-cau-truc-du-lieu.md#p0705): tự cài đặt cấu trúc tập băm mà bài này dùng.

### Bài liên quan (cùng tag)

- [2154. Keep Multiplying Found Values by Two](#p2154) (Array, Hash Table, Simulation, Sorting)
- [2357. Make Array Zero by Subtracting Equal Amounts](#p2357) (Array, Hash Table, Simulation, Sorting)
- [2402. Meeting Rooms III](17-sap-xep-heap-chia-de-tri.md#p2402) (Array, Hash Table, Simulation, Sorting)
- [2593. Find Score of an Array After Marking All Elements](17-sap-xep-heap-chia-de-tri.md#p2593) (Array, Hash Table, Simulation, Sorting)
- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)

---

## <a id="p2768"></a>2768. Number of Black Blocks

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-black-blocks/) · [Lời giải 4 ngôn ngữ](../../medium/2768-number-of-black-blocks/)

### Bài toán hỏi gì

Một lưới `m x n` rất lớn có một số ô đen. Xét mọi khối 2 x 2 của lưới, đếm xem có bao nhiêu khối chứa đúng 0, 1, 2, 3 và 4 ô đen.

### Cách nghĩ

- **Ngây thơ:** duyệt từng khối 2 x 2 và đếm ô đen bên trong. Lưới tới 10^5 x 10^5 nghĩa là khoảng 10^10 khối: không thể.
- **Đổi góc nhìn:** thay vì hỏi "khối này có bao nhiêu ô đen?", hãy hỏi "ô đen này nằm trong những khối nào?". Một ô `(x, y)` chỉ thuộc tối đa **bốn** khối, là các khối có góc trên trái ở `(x-1, y-1)`, `(x-1, y)`, `(x, y-1)`, `(x, y)` (nếu góc đó hợp lệ).
- Như vậy chỉ những khối "bị ô đen chạm tới" mới có số đếm khác 0, và số khối như thế không quá 4k với k là số ô đen. Đếm chúng bằng **bảng băm** với khoá là góc trên trái.
- **Phần còn lại tính bằng phép trừ:** tổng số khối là `(m - 1) * (n - 1)`; số khối có 0 ô đen là tổng trừ đi số khối đã chạm tới. Ta không bao giờ phải liệt kê chúng.
- **Bẫy tràn số:** `(m - 1) * (n - 1)` có thể gần 10^10, vượt quá `int` 32 bit. Trong C# phải dùng `long` (và LeetCode yêu cầu kiểu trả về `long[]`).

### Kiến thức cần có trước

- Bảng băm đếm tần suất, như [1. Two Sum](#p0001).
- Mã hoá một cặp toạ độ thành một khoá số: `a * n + b`.
- Kỹ thuật "đếm phần bù": đếm thứ hiếm rồi lấy tổng trừ đi.

### Ý tưởng và sơ đồ

Một ô đen đóng góp vào bốn khối xung quanh nó:

```mermaid
flowchart TD
    C["Ô đen (x, y)"] --> K1["Khối góc (x-1, y-1)"]
    C --> K2["Khối góc (x-1, y)"]
    C --> K3["Khối góc (x, y-1)"]
    C --> K4["Khối góc (x, y)"]
    K1 --> V{"0 ≤ a < m-1<br/>và 0 ≤ b < n-1?"}
    K2 --> V
    K3 --> V
    K4 --> V
    V -- "Có" --> CNT["blocks[a*n + b] += 1"]
    V -- "Không" --> NO["Bỏ qua: khối nằm ngoài lưới"]
```

Ví dụ `m = 3, n = 3`, ô đen `(0,0), (1,1), (0,2)`; lưới có 4 khối với góc `(0,0), (0,1), (1,0), (1,1)`:

```mermaid
flowchart LR
    A["(0,0) chạm khối (0,0)"] --> T["Đếm:<br/>(0,0): 2<br/>(0,1): 2<br/>(1,0): 1<br/>(1,1): 1"]
    B["(1,1) chạm cả 4 khối"] --> T
    D["(0,2) chạm khối (0,1)"] --> T
    T --> R(["Kết quả [0, 2, 2, 0, 0]<br/>khối 0 ô đen: 4 - 4 = 0"])
```

### Các bước giải

1. Tạo bảng băm `blocks` (góc trên trái → số ô đen).
2. Với mỗi ô đen `(x, y)`, với `a` trong `{x-1, x}` và `b` trong `{y-1, y}`: nếu góc hợp lệ, tăng `blocks[a*n + b]`.
3. Với mỗi giá trị `c` trong bảng, tăng `result[c]`.
4. `result[0] = (m - 1) * (n - 1) - số khoá trong bảng`, tính bằng số 64 bit.

### Độ phức tạp

- **Thời gian:** O(k), mỗi ô đen xét bốn góc.
- **Bộ nhớ:** O(k) cho bảng băm.

### Sau bài này bạn nên biết

- Khi không gian rất lớn nhưng dữ liệu **thưa**, hãy duyệt theo dữ liệu (ô đen) chứ đừng duyệt theo không gian (khối).
- "Mỗi phần tử ảnh hưởng tới vài đối tượng lân cận" → đếm đóng góp bằng bảng băm.
- Đối tượng không bị chạm tới thì tính gộp bằng phép trừ.
- Luôn ước lượng độ lớn kết quả để chọn kiểu số đủ rộng.

### Bài nâng cao gợi ý

- [1001. Grid Illumination](#p1001): lưới khổng lồ, đèn thưa, cũng đếm bằng bảng băm theo hàng, cột, đường chéo.
- [2013. Detect Squares](15-thiet-ke-cau-truc-du-lieu.md#p2013): đếm hình vuông từ các điểm thưa bằng bảng băm toạ độ.
- [221. Maximal Square](10-quy-hoach-dong.md#p0221): khi lưới nhỏ và dày, DP trên toàn lưới mới là lựa chọn đúng.

### Bài liên quan (cùng tag)

- [1995. Count Special Quadruplets](#p1995) (Array, Enumeration, Hash Table)
- [2025. Maximum Number of Ways to Partition an Array](18-mang-cong-don-va-cay-fenwick.md#p2025) (Array, Enumeration, Hash Table)
- [2094. Finding 3-Digit Even Numbers](#p2094) (Array, Enumeration, Hash Table)
- [2122. Recover the Original Array](#p2122) (Array, Enumeration, Hash Table)
- [2249. Count Lattice Points Inside a Circle](05-toan-va-bit.md#p2249) (Array, Enumeration, Hash Table)
- [2261. K Divisible Elements Subarrays](16-cay-tien-to-trie.md#p2261) (Array, Enumeration, Hash Table)

---

## <a id="p2778"></a>2778. Sum of Squares of Special Elements

**Độ khó:** Dễ · **Tag:** Array, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-squares-of-special-elements/) · [Lời giải 4 ngôn ngữ](../../easy/2778-sum-of-squares-of-special-elements/)

### Bài toán hỏi gì

Đánh số vị trí trong mảng từ 1. Một phần tử là "đặc biệt" khi số thứ tự của nó chia hết độ dài mảng. Tính tổng bình phương các phần tử đặc biệt.

### Cách nghĩ

- Bài này không có bẫy thuật toán: chỉ cần duyệt mọi vị trí `i` từ 1 đến `n`, kiểm tra `n % i == 0`, cộng bình phương phần tử tại đó.
- **Điểm dễ sai duy nhất:** vị trí trong đề đếm từ 1, còn mảng trong code đánh chỉ số từ 0. Vị trí `i` ứng với `nums[i - 1]`.
- **Có thể nhanh hơn?** Các ước của n luôn đi theo cặp `(d, n / d)` với `d ≤ √n`, nên có thể chỉ duyệt tới √n. Nhưng n rất nhỏ (≤ 50) và đằng nào cũng phải đọc mảng, nên cách duyệt thẳng O(n) là rõ ràng và đủ.

### Kiến thức cần có trước

- Phép chia lấy dư để kiểm tra chia hết.
- Chuyển đổi giữa chỉ số bắt đầu từ 1 và từ 0.

### Ý tưởng và sơ đồ

Với `nums = [2, 7, 1, 19, 18, 3]`, `n = 6`, các ước của 6 là 1, 2, 3, 6:

```mermaid
flowchart LR
    D1["vị trí 1: 2² = 4"] --> S["Tổng 4 + 49 + 1 + 9"]
    D2["vị trí 2: 7² = 49"] --> S
    D3["vị trí 3: 1² = 1"] --> S
    D6["vị trí 6: 3² = 9"] --> S
    S --> R(["63"])
```

```mermaid
flowchart TD
    I["i = 1 .. n"] --> Q{"n % i == 0?"}
    Q -- "Có" --> A["total += nums[i-1]²"]
    Q -- "Không" --> NX["i + 1"]
    A --> NX
```

### Các bước giải

1. `total = 0`, `n` là độ dài mảng.
2. Với `i` từ 1 đến `n`: nếu `n % i == 0` thì cộng `nums[i - 1] * nums[i - 1]` vào `total`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Luôn để ý đề đếm vị trí từ 0 hay từ 1; lỗi lệch một là lỗi phổ biến nhất trong bài dễ.
- Ước số đi theo cặp quanh √n: mẹo này cần thiết khi n lớn, như khi kiểm tra số nguyên tố hay đếm ước.

### Bài nâng cao gợi ý

- [1492. The kth Factor of n](05-toan-va-bit.md#p1492): liệt kê ước số theo thứ tự, có thể làm trong O(√n).
- [507. Perfect Number](05-toan-va-bit.md#p0507): tổng các ước, dùng cặp ước quanh √n.
- [204. Count Primes](05-toan-va-bit.md#p0204): sàng Eratosthenes, bước tiếp theo khi làm việc với chia hết trên cả một dải số.

### Bài liên quan (cùng tag)

- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Enumeration)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Array, Enumeration)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Array, Enumeration)
- [1534. Count Good Triplets](05-toan-va-bit.md#p1534) (Array, Enumeration)
- [1566. Detect Pattern of Length M Repeated K or More Times](03-cua-so-truot.md#p1566) (Array, Enumeration)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Enumeration)

---

## <a id="p2780"></a>2780. Minimum Index of a Valid Split

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-index-of-a-valid-split/) · [Lời giải 4 ngôn ngữ](../../medium/2780-minimum-index-of-a-valid-split/)

### Bài toán hỏi gì

Mảng có một giá trị "trội", tức chiếm hơn một nửa số phần tử. Tìm chỉ số `i` nhỏ nhất để khi cắt mảng thành phần `[0..i]` và `[i+1..n-1]`, **cùng một giá trị** là giá trị trội ở cả hai phần. Không có thì trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** với mỗi điểm cắt, đếm lại tần suất của từng phần rồi tìm giá trị trội: O(n²).
- **Câu hỏi then chốt:** giá trị nào có thể trội ở cả hai phần? Nếu `x` chiếm hơn nửa phần trái và hơn nửa phần phải, thì nó chiếm hơn nửa **toàn mảng**. Nên `x` bắt buộc là giá trị trội của cả mảng, và chỉ có một ứng viên duy nhất.
- **Tìm giá trị trội:** dùng bảng đếm, hoặc gọn hơn là **thuật toán bỏ phiếu Boyer-Moore** với O(1) bộ nhớ: giữ một ứng viên và số phiếu; gặp cùng giá trị thì cộng phiếu, khác thì trừ, phiếu về 0 thì đổi ứng viên. Đề đảm bảo có giá trị trội nên ứng viên cuối cùng chính là nó.
- **Quét điểm cắt:** biết tổng số lần xuất hiện `total` của `d`, đi từ trái sang phải đếm `left` (số lần `d` ở phần trái). Phần phải có `total - left`. Mỗi điểm cắt kiểm tra trong O(1): `2·left > i + 1` và `2·(total - left) > n - i - 1`.
- Điểm cắt đầu tiên thoả mãn là đáp án vì ta quét từ trái.

### Kiến thức cần có trước

- Định nghĩa phần tử trội và thuật toán Boyer-Moore: [169. Majority Element](#p0169).
- Tổng tiền tố / đếm tiền tố để biết số lần xuất hiện ở hai phía của một điểm cắt.
- So sánh "hơn một nửa" bằng số nguyên: `2 * count > length` (tránh chia).

### Ý tưởng và sơ đồ

Hai pha của lời giải:

```mermaid
flowchart TD
    P1["Pha 1: Boyer-Moore<br/>tìm giá trị trội d"] --> P2["Đếm total = số lần d"]
    P2 --> P3["Pha 2: quét i = 0 .. n-2<br/>left += (nums[i] == d)"]
    P3 --> Q{"2·left > i+1 và<br/>2·(total-left) > n-i-1?"}
    Q -- "Có" --> R(["Trả về i"])
    Q -- "Không" --> P3
    P3 --> NO(["Hết mảng: -1"])
```

Ví dụ `nums = [2, 1, 3, 1, 1, 1, 7, 1, 2, 1]`: `d = 1`, `total = 6`, `n = 10`. Ghi theo dạng "số lần d / độ dài phần":

```mermaid
flowchart LR
    C0["i = 0<br/>trái 0/1"] --> C1["i = 1<br/>trái 1/2: chưa quá nửa"]
    C1 --> C2["i = 2<br/>trái 1/3"]
    C2 --> C3["i = 3<br/>trái 2/4: chưa quá nửa"]
    C3 --> C4["i = 4<br/>trái 3/5 trội<br/>phải 3/5 trội"]
    C4 --> R(["Trả về 4"])
```

Lưu ý điều kiện "hơn một nửa" là **nghiêm ngặt**: 2 trên 4 chưa đủ.

### Các bước giải

1. Chạy Boyer-Moore để lấy giá trị trội `d`, rồi đếm `total` là số lần `d` xuất hiện.
2. `left = 0`; với `i` từ 0 đến `n - 2`: nếu `nums[i] == d` thì tăng `left`.
3. Nếu `2 * left > i + 1` và `2 * (total - left) > n - i - 1` thì trả về `i`.
4. Hết vòng lặp, trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(n): một lượt bỏ phiếu, một lượt đếm, một lượt quét.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tính chất "trội ở cả hai phần ⇒ trội ở toàn bộ" giúp thu hẹp ứng viên còn đúng một giá trị.
- Boyer-Moore tìm phần tử trội trong O(n) thời gian, O(1) bộ nhớ; nhưng nếu đề không đảm bảo có phần tử trội thì phải đếm lại để xác nhận.
- Bài "điểm cắt" thường giải bằng đếm tiền tố: biết phía trái thì suy ra phía phải bằng phép trừ.
- Dùng `2 * count > length` để so sánh "hơn nửa" mà không lo làm tròn.

### Bài nâng cao gợi ý

- [169. Majority Element](#p0169): Majority Element, nơi Boyer-Moore xuất hiện lần đầu.
- [229. Majority Element II](#p0229): mở rộng bỏ phiếu cho các giá trị chiếm hơn n/3.
- [2270. Number of Ways to Split Array](18-mang-cong-don-va-cay-fenwick.md#p2270): quét điểm cắt với tổng tiền tố.
- [1157. Online Majority Element In Subarray](18-mang-cong-don-va-cay-fenwick.md#p1157): truy vấn phần tử trội trên nhiều đoạn con, cần cấu trúc dữ liệu mạnh hơn.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Hash Table, Sorting)

---

## <a id="p2784"></a>2784. Check if Array is Good

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-array-is-good/) · [Lời giải 4 ngôn ngữ](../../easy/2784-check-if-array-is-good/)

### Bài toán hỏi gì

Mảng "chuẩn" bậc `n` chứa mỗi số từ 1 đến `n - 1` đúng một lần và số `n` đúng hai lần. Hỏi mảng cho trước có phải là một cách xáo trộn của một mảng chuẩn nào đó không.

### Cách nghĩ

- **Ngây thơ:** tìm giá trị lớn nhất làm `n`, sắp xếp mảng rồi so từng vị trí với `[1, 2, ..., n-1, n, n]`. Đúng, tốn O(n log n).
- **Câu hỏi mở khóa:** `n` là bao nhiêu? Mảng chuẩn bậc `n` có độ dài `n + 1`, nên **độ dài mảng đã quyết định `n`**: `n = len(nums) - 1`. Không cần đi tìm giá trị lớn nhất.
- Khi đã biết `n`, câu hỏi còn lại là "mỗi giá trị xuất hiện bao nhiêu lần?", đúng dạng **đếm tần suất**. Các giá trị nằm trong `1..n`, nên một mảng đếm cỡ `n + 1` là đủ, không cần bảng băm.
- Vì tổng các số đếm luôn bằng độ dài mảng, nếu `1..n-1` mỗi số đúng một lần và `n` đúng hai lần thì không còn chỗ cho giá trị lạ nào; chỉ cần chặn sớm các giá trị nằm ngoài `1..n`.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng khi miền giá trị nhỏ.
- Ý tưởng "dùng thông tin có sẵn (độ dài) để suy ra tham số ẩn", tương tự [41. First Missing Positive](#p0041) hay [268. Missing Number](#p0268).

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 3, 2]`: độ dài 4 nên `n = 3`. Đếm được `1 → 1`, `2 → 1`, `3 → 2`, khớp mảng chuẩn.

```mermaid
flowchart TD
    S["n = len(nums) - 1"] --> A{"n < 1?"}
    A -- "Có" --> F1(["false"])
    A -- "Không" --> B["Đếm từng giá trị x"]
    B --> C{"x nằm ngoài 1..n?"}
    C -- "Có" --> F2(["false"])
    C -- "Không" --> D{"cnt[1..n-1] đều = 1<br/>và cnt[n] = 2?"}
    D -- "Có" --> T(["true"])
    D -- "Không" --> F3(["false"])
```

Ví dụ `[2, 1, 3]`: độ dài 3 nên `n = 2`, nhưng có giá trị 3 vượt quá `n`, trả về false ngay.

### Các bước giải

1. Đặt `n = len(nums) - 1`; nếu `n < 1` trả về false.
2. Tạo mảng đếm `cnt` cỡ `n + 1`; gặp giá trị ngoài `1..n` thì trả về false.
3. Kiểm tra `cnt[v] = 1` với mọi `v` trong `1..n-1` và `cnt[n] = 2`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm và một lượt kiểm tra.
- **Bộ nhớ:** O(n) cho mảng đếm.

### Sau bài này bạn nên biết

- Trước khi tìm kiếm, hãy hỏi: **tham số ẩn có suy ra được từ dữ liệu sẵn có không?** Ở đây độ dài mảng cho ngay `n`.
- Miền giá trị nhỏ và liên tục thì mảng đếm gọn và nhanh hơn bảng băm.
- Cẩn thận trường hợp biên: mảng một phần tử (`n = 0`) không bao giờ là mảng chuẩn.

### Bài nâng cao gợi ý

- [268. Missing Number](#p0268): dùng độ dài mảng để biết miền giá trị, tìm số bị thiếu.
- [645. Set Mismatch](#p0645): một số lặp và một số thiếu, cũng giải bằng đếm.
- [442. Find All Duplicates in an Array](#p0442): tìm mọi số lặp với bộ nhớ O(1) bằng cách đánh dấu tại chỗ.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): một số lặp, không được sửa mảng, cần ý tưởng sâu hơn.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](#p0049) (Array, Hash Table, Sorting)
- [169. Majority Element](#p0169) (Array, Hash Table, Sorting)
- [217. Contains Duplicate](#p0217) (Array, Hash Table, Sorting)
- [229. Majority Element II](#p0229) (Array, Hash Table, Sorting)
- [268. Missing Number](#p0268) (Array, Hash Table, Sorting)
- [347. Top K Frequent Elements](#p0347) (Array, Hash Table, Sorting)

---

## <a id="p2788"></a>2788. Split Strings by Separator

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/split-strings-by-separator/) · [Lời giải 4 ngôn ngữ](../../easy/2788-split-strings-by-separator/)

### Bài toán hỏi gì

Cho một danh sách chuỗi và một ký tự phân cách. Cắt mỗi chuỗi tại mọi vị trí có ký tự đó, rồi trả về tất cả các mảnh **khác rỗng**, giữ đúng thứ tự xuất hiện.

### Cách nghĩ

- Bài này là bài tập dùng đúng công cụ: hàm `split` của thư viện đã cắt chuỗi sẵn.
- **Chỗ dễ sai:** hai ký tự phân cách đứng liền nhau, hoặc ký tự phân cách ở đầu/cuối chuỗi, sẽ sinh ra **mảnh rỗng**. Ví dụ `"$easy$".split("$")` cho `["", "easy", ""]`. Đề chỉ muốn các mảnh khác rỗng, nên phải lọc.
- Không cần tự viết vòng lặp tìm ký tự; nhưng nếu tự viết thì ý tưởng vẫn vậy: gom ký tự vào một bộ đệm, gặp ký tự phân cách thì đẩy bộ đệm ra nếu nó không rỗng.
- Trong C#, `Split(separator, StringSplitOptions.RemoveEmptyEntries)` làm cả hai việc trong một lần gọi.

### Kiến thức cần có trước

- Hàm tách chuỗi của từng ngôn ngữ và cách nó xử lý ký tự phân cách liền nhau.
- Duyệt danh sách và nối kết quả.

### Ý tưởng và sơ đồ

Với `words = ["a..b", ".c."]`, ký tự `.`:

```mermaid
flowchart LR
    W1["'a..b'"] --> S1["split: 'a', '', 'b'"] --> K1["giữ 'a', 'b'"]
    W2["'.c.'"] --> S2["split: '', 'c', ''"] --> K2["giữ 'c'"]
    K1 --> R(["['a', 'b', 'c']"])
    K2 --> R
```

### Các bước giải

1. Tạo danh sách kết quả rỗng.
2. Với mỗi chuỗi, tách theo ký tự phân cách.
3. Thêm vào kết quả mọi mảnh khác rỗng, theo thứ tự.

### Độ phức tạp

- **Thời gian:** O(L), với L là tổng độ dài các chuỗi.
- **Bộ nhớ:** O(L) cho các mảnh.

### Sau bài này bạn nên biết

- `split` sinh **mảnh rỗng** khi ký tự phân cách đứng liền nhau hoặc ở hai đầu; luôn tự hỏi đề có muốn giữ chúng không.
- Python `str.split()` **không tham số** gộp khoảng trắng liên tiếp, còn `split(" ")` thì không: hai hành vi khác nhau.
- Thứ tự kết quả phải giữ đúng thứ tự chuỗi và thứ tự mảnh trong mỗi chuỗi.

### Bài nâng cao gợi ý

- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): tách từ theo khoảng trắng (có khoảng trắng thừa) rồi đảo thứ tự.
- [58. Length of Last Word](04-xu-ly-chuoi.md#p0058): tìm độ dài từ cuối, cũng phải bỏ qua khoảng trắng thừa ở cuối.
- [1816. Truncate Sentence](04-xu-ly-chuoi.md#p1816): tách theo khoảng trắng rồi ghép lại `k` từ đầu.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](#p0014) (Array, String)
- [49. Group Anagrams](#p0049) (Array, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p2798"></a>2798. Number of Employees Who Met the Target

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-employees-who-met-the-target/) · [Lời giải 4 ngôn ngữ](../../easy/2798-number-of-employees-who-met-the-target/)

### Bài toán hỏi gì

Mỗi nhân viên có số giờ làm việc; cho một mức tối thiểu, đếm có bao nhiêu nhân viên làm **ít nhất** bằng mức đó.

### Cách nghĩ

- Mỗi nhân viên được xét độc lập với những người khác, nên không cần sắp xếp hay cấu trúc dữ liệu gì: một lượt duyệt với một bộ đếm là đủ.
- **Chỗ dễ sai:** "ít nhất bằng" nghĩa là so sánh `>=`, không phải `>`. Người làm đúng bằng mức tối thiểu vẫn được tính.
- Nếu cần trả lời **nhiều** câu hỏi với các mức khác nhau trên cùng một mảng, khi đó mới đáng sắp xếp rồi tìm kiếm nhị phân; với một câu hỏi thì O(n) là tối ưu vì phải nhìn mỗi phần tử ít nhất một lần.

### Kiến thức cần có trước

- Duyệt mảng và đếm theo điều kiện.

### Ý tưởng và sơ đồ

Với `hours = [0, 1, 2, 3, 4]`, `target = 2`:

```mermaid
flowchart LR
    A["0 < 2: bỏ"] --> B["1 < 2: bỏ"] --> C["2 ≥ 2: đếm = 1"] --> D["3 ≥ 2: đếm = 2"] --> E["4 ≥ 2: đếm = 3"] --> R(["Trả về 3"])
```

### Các bước giải

1. Khởi tạo bộ đếm bằng 0.
2. Duyệt `hours`; mỗi giá trị `>= target` thì tăng bộ đếm.
3. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc kỹ dấu so sánh trong đề: "ít nhất", "không vượt quá", "nhiều hơn" dẫn đến `>=`, `<=`, `>`.
- Một câu hỏi trên dữ liệu chưa sắp thì quét tuyến tính; nhiều câu hỏi thì cân nhắc tiền xử lý (sắp xếp + tìm kiếm nhị phân).

### Bài nâng cao gợi ý

- [1365. How Many Numbers Are Smaller Than the Current Number](#p1365): đếm theo ngưỡng cho **mọi** phần tử, cần đếm tần suất hoặc sắp xếp.
- [1295. Find Numbers with Even Number of Digits](05-toan-va-bit.md#p1295): cũng đếm theo điều kiện, nhưng điều kiện là số chữ số.
- [1431. Kids With the Greatest Number of Candies](#p1431): so từng phần tử với một ngưỡng tính từ cả mảng.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)
