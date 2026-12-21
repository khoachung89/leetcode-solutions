# Chương 4. Xử lý chuỗi

Chuỗi là mảng ký tự, nhưng bài toán chuỗi có "khẩu vị" riêng: phân tích cú pháp (đọc số, kiểm tra định dạng), so khớp mẫu, đối xứng (palindrome), làm toán trên số viết dưới dạng chuỗi, và mô phỏng việc trình bày văn bản. Phần lớn không cần thuật toán cao siêu; cái khó nằm ở việc **mô hình hóa đúng** và **không bỏ sót trường hợp biên**.

## Kiến thức nền

- **Chuỗi bất biến:** trong Python, JavaScript/TypeScript và C#, chuỗi không sửa tại chỗ được. Cộng chuỗi trong vòng lặp có thể tốn O(n²); hãy gom vào `list` rồi `"".join(...)` (Python), mảng rồi `join("")` (JS/TS), hoặc `StringBuilder` (C#).
- **Ký tự và mã số:** `ord(c) - ord('0')` (Python), `c.charCodeAt(0) - 48` (JS/TS), `c - '0'` (C#) đổi chữ số thành giá trị.
- **Hai con trỏ trên chuỗi:** đọc từ hai đầu vào giữa, hoặc từ giữa ra hai đầu (palindrome).
- **Giới hạn số nguyên 32 bit:** `[-2^31, 2^31 - 1]`. Nhiều bài "đọc số" yêu cầu phát hiện tràn **trước khi** nó xảy ra.
- **So khớp chuỗi:** cách thử mọi vị trí tốn O(n·m); các thuật toán như KMP đạt O(n + m) nhờ không đọc lại văn bản.

## Các mẫu tư duy thường gặp

1. **Máy trạng thái / quét một lượt:** khi đầu vào theo một "ngữ pháp" nhỏ (khoảng trắng, dấu, chữ số, dấu chấm, số mũ), đọc trái sang phải một lần và giữ vài cờ trạng thái [8. String to Integer (atoi)](#p0008), [65. Valid Number](#p0065).
2. **Mở rộng từ tâm:** mọi palindrome đối xứng quanh một tâm; thử từng tâm và mở rộng ra hai phía [5. Longest Palindromic Substring](#p0005).
3. **Làm toán theo cột:** cộng, nhân số lớn dưới dạng chuỗi như làm trên giấy, giữ số nhớ [43. Multiply Strings](#p0043), [67. Add Binary](#p0067).
4. **Mã hóa độ dài loạt (run-length):** gom các ký tự giống nhau liên tiếp thành cặp (số lần, ký tự) [38. Count and Say](#p0038).
5. **Mô phỏng có quy tắc:** khi đề mô tả chính xác cách bố trí (zigzag, căn lề), đừng vẽ cả lưới; chỉ tính mỗi ký tự rơi vào đâu [6. Zigzag Conversion](#p0006), [68. Text Justification](#p0068).
6. **Đọc từ cuối:** khi chỉ phần cuối quan trọng, duyệt ngược để khỏi xử lý phần đầu [58. Length of Last Word](#p0058).
7. **Tiền tố trùng hậu tố (KMP):** khi so khớp thất bại, dùng thông tin đã khớp để nhảy, không lùi con trỏ văn bản [28. Find the Index of the First Occurrence in a String](#p0028).

```mermaid
flowchart TD
    P["Bài toán trên chuỗi"] --> Q1{"Kiểm tra / đọc theo<br/>một định dạng?"}
    Q1 -- "Có" --> SM["Quét một lượt với cờ trạng thái<br/>(máy trạng thái hữu hạn)"]
    Q1 -- "Không" --> Q2{"Tìm một mẫu trong văn bản?"}
    Q2 -- "Có" --> KMP["KMP / bảng LPS: O(n + m)"]
    Q2 -- "Không" --> Q3{"Liên quan đối xứng?"}
    Q3 -- "Có" --> PAL["Mở rộng từ tâm, hoặc DP,<br/>hoặc Manacher"]
    Q3 -- "Không" --> Q4{"Số quá lớn, cho dạng chuỗi?"}
    Q4 -- "Có" --> COL["Tính theo cột từ phải sang,<br/>giữ số nhớ"]
    Q4 -- "Không" --> Q5{"Đề mô tả cách bố trí<br/>hoặc biến đổi từng bước?"}
    Q5 -- "Có" --> SIM["Mô phỏng: tính vị trí của từng ký tự,<br/>gom bằng builder"]
    Q5 -- "Không" --> O["Xem chương Cửa sổ trượt,<br/>Hai con trỏ, Bảng băm"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 5 | [Longest Palindromic Substring](#p0005) | Trung bình | Expand around every centre (odd and even) |
| 6 | [Zigzag Conversion](#p0006) | Trung bình | Simulate the row index bouncing between top and bottom |
| 8 | [String to Integer (atoi)](#p0008) | Trung bình | Single left-to-right scan with an overflow clamp |
| 28 | [Find the Index of the First Occurrence in a String](#p0028) | Dễ | Knuth–Morris–Pratt with a prefix-function (LPS) table |
| 38 | [Count and Say](#p0038) | Trung bình | Iterative run-length encoding of the previous term |
| 43 | [Multiply Strings](#p0043) | Trung bình | Grade-school multiplication into an array of m + n digit positions |
| 58 | [Length of Last Word](#p0058) | Dễ | Scan from the end: skip trailing spaces, then count letters |
| 65 | [Valid Number](#p0065) | Khó | Single scan with flags for digit, dot and exponent |
| 67 | [Add Binary](#p0067) | Trung bình | Column addition from the right with a carry bit |
| 68 | [Text Justification](#p0068) | Khó | Greedy line packing, then spread spaces with divmod (extra to the left) |
| 214 | [Shortest Palindrome](#p0214) | Khó | KMP failure function on s + '#' + reverse(s) |
| 273 | [Integer to English Words](#p0273) | Khó | Split into 3-digit groups with scale words |
| 306 | [Additive Number](#p0306) | Trung bình | Try every length of the first two numbers, then the sequence is forced |
| 331 | [Verify Preorder Serialization of a Binary Tree](#p0331) | Trung bình | Count open child slots |
| 336 | [Palindrome Pairs](#p0336) | Khó | Hash map of reversed words, split each word at every cut |
| 393 | [UTF-8 Validation](#p0393) | Trung bình | Count pending continuation bytes with bit masks |
| 415 | [Add Strings](#p0415) | Dễ | Digit-by-digit addition with carry |
| 420 | [Strong Password Checker](#p0420) | Khó | Case analysis on length with greedy deletions on runs by length mod 3 |
| 434 | [Number of Segments in a String](#p0434) | Dễ | Count positions where a segment starts |
| 459 | [Repeated Substring Pattern](#p0459) | Dễ | KMP prefix function |
| 468 | [Validate IP Address](#p0468) | Trung bình | Split on the separator and check each part |
| 482 | [License Key Formatting](#p0482) | Dễ | Strip dashes, then group from the right |
| 520 | [Detect Capital](#p0520) | Dễ | Count capitals and check the three allowed patterns |
| 521 | [Longest Uncommon Subsequence I](#p0521) | Dễ | Case analysis: equal strings or the longer string |
| 537 | [Complex Number Multiplication](#p0537) | Trung bình | Parse both parts, apply (ac - bd) + (ad + bc)i |
| 551 | [Student Attendance Record I](#p0551) | Dễ | One pass counting absences and the current late streak |
| 591 | [Tag Validator](#p0591) | Khó | Left-to-right parser with a stack of open tags |
| 606 | [Construct String from Binary Tree](#p0606) | Trung bình | Preorder DFS that keeps empty () only before a right child |
| 640 | [Solve the Equation](#p0640) | Trung bình | Parse each side into (x coefficient, constant) |
| 657 | [Robot Return to Origin](#p0657) | Dễ | Track the net displacement on both axes |
| 686 | [Repeated String Match](#p0686) | Trung bình | KMP over the virtually repeated string |
| 709 | [To Lower Case](#p0709) | Dễ | ASCII offset for 'A'..'Z' |
| 722 | [Remove Comments](#p0722) | Trung bình | Character scan with a block-comment state |
| 726 | [Number of Atoms](#p0726) | Khó | Stack of counters for nested groups |
| 736 | [Parse Lisp Expression](#p0736) | Khó | Recursive descent parser with a scope stack |
| 761 | [Special Binary String](#p0761) | Khó | Divide and conquer: split into top-level special blocks, recurse, sort descending |
| 770 | [Basic Calculator IV](#p0770) | Khó | Recursive descent parser over polynomials keyed by sorted variable lists |
| 796 | [Rotate String](#p0796) | Dễ | Search goal inside s + s |
| 816 | [Ambiguous Coordinates](#p0816) | Trung bình | Enumerate the comma split, then the valid decimal forms of each side |
| 824 | [Goat Latin](#p0824) | Dễ | String simulation word by word |
| 830 | [Positions of Large Groups](#p0830) | Dễ | Single scan over runs of equal letters |
| 831 | [Masking Personal Information](#p0831) | Trung bình | Case analysis and string building |
| 833 | [Find And Replace in String](#p0833) | Trung bình | Mark matches by position, then rebuild in one scan |
| 838 | [Push Dominoes](#p0838) | Trung bình | Segments between pushed dominoes with virtual ends |
| 842 | [Split Array into Fibonacci Sequence](#p0842) | Trung bình | Backtracking where the first two numbers fix the rest |
| 856 | [Score of Parentheses](#p0856) | Trung bình | Count depth: each innermost "()" adds 2^depth |
| 880 | [Decoded String at Index](#p0880) | Trung bình | Track decoded length, then unwind backwards with modulo |
| 899 | [Orderly Queue](#p0899) | Khó | Case split: k = 1 gives the minimal rotation, k >= 2 allows sorting |
| 936 | [Stamping The Sequence](#p0936) | Khó | Reverse greedy: un-stamp matching windows with a queue |
| 937 | [Reorder Data in Log Files](#p0937) | Trung bình | Partition, then sort with a composite key |
| 944 | [Delete Columns to Make Sorted](#p0944) | Dễ | Check each column independently |
| 955 | [Delete Columns to Make Sorted II](#p0955) | Trung bình | Greedy columns with settled-pair flags |
| 972 | [Equal Rational Numbers](#p0972) | Khó | Convert each decimal to an exact reduced fraction |
| 984 | [String Without AAA or BBB](#p0984) | Trung bình | Greedy: write the more plentiful letter unless it would make three in a row |
| 1016 | [Binary String With Substrings Representing 1 To N](#p1016) | Trung bình | Collect all substring values up to 30 bits in a set |
| 1044 | [Longest Duplicate Substring](#p1044) | Khó | Binary search on length with a Rabin-Karp rolling hash |
| 1071 | [Greatest Common Divisor of Strings](#p1071) | Dễ | Concatenation test, then Euclid's gcd on the lengths |
| 1078 | [Occurrences After Bigram](#p1078) | Dễ | Split into words and slide a window of three |
| 1108 | [Defanging an IP Address](#p1108) | Dễ | Build a new string, replacing each dot |
| 1138 | [Alphabet Board Path](#p1138) | Trung bình | Grid coordinates with a safe move order |
| 1147 | [Longest Chunked Palindrome Decomposition](#p1147) | Khó | Greedy: match the shortest equal prefix and suffix, then recurse inward |
| 1156 | [Swap For Longest Repeated Character Substring](#p1156) | Trung bình | Group runs, then extend one run or join two runs split by one character |
| 1163 | [Last Substring in Lexicographical Order](#p1163) | Khó | Two candidate starts with skip-ahead comparison |
| 1221 | [Split a String in Balanced Strings](#p1221) | Dễ | Greedy cut whenever the running balance hits zero |
| 1233 | [Remove Sub-Folders from the Filesystem](#p1233) | Trung bình | Sort, then compare with the last kept folder plus a slash |
| 1247 | [Minimum Swaps to Make Strings Equal](#p1247) | Trung bình | Count the two kinds of mismatch and pair them greedily |
| 1309 | [Decrypt String from Alphabet to Integer Mapping](#p1309) | Dễ | Left-to-right scan, look two characters ahead for '#' |
| 1316 | [Distinct Echo Substrings](#p1316) | Khó | Longest-common-prefix DP with first-occurrence test |
| 1324 | [Print Words Vertically](#p1324) | Trung bình | Column-wise simulation with right trim |
| 1328 | [Break a Palindrome](#p1328) | Trung bình | Greedy: first non-'a' in the left half, else last char to 'b' |
| 1374 | [Generate a String With Characters That Have Odd Counts](#p1374) | Dễ | Parity case split: n of one letter, or n - 1 of one and 1 of another |
| 1392 | [Longest Happy Prefix](#p1392) | Khó | KMP prefix function |
| 1400 | [Construct K Palindrome Strings](#p1400) | Trung bình | Count letters with odd frequency |
| 1404 | [Number of Steps to Reduce a Number in Binary Representation to One](#p1404) | Trung bình | Right-to-left scan with a carry |
| 1405 | [Longest Happy String](#p1405) | Trung bình | Greedy: write the most plentiful letter that does not make a triple |
| 1408 | [String Matching in an Array](#p1408) | Dễ | Check every word against every longer word |
| 1410 | [HTML Entity Parser](#p1410) | Trung bình | Single left-to-right scan matching entities at each '&' |
| 1415 | [The k-th Lexicographical String of All Happy Strings of Length n](#p1415) | Trung bình | Direct construction by counting block sizes (2^(n-1) per first letter) |
| 1417 | [Reformat The String](#p1417) | Dễ | Split letters and digits, interleave starting with the larger group |
| 1419 | [Minimum Number of Frogs Croaking](#p1419) | Trung bình | Count frogs waiting at each stage of 'croak'; answer is the peak number of unfinished croaks |
| 1422 | [Maximum Score After Splitting a String](#p1422) | Dễ | Slide the cut left to right, updating zeros-left and ones-right counts |
| 1433 | [Check If a String Can Break Another String](#p1433) | Trung bình | Sort both strings (counting sort) and compare position by position |
| 1446 | [Consecutive Characters](#p1446) | Dễ | Single pass tracking the current run length |
| 1451 | [Rearrange Words in a Sentence](#p1451) | Trung bình | Stable sort of words by length |
| 1455 | [Check If a Word Occurs As a Prefix of Any Word in a Sentence](#p1455) | Dễ | Split into words and test prefixes |
| 1461 | [Check If a String Contains All Binary Codes of Size K](#p1461) | Trung bình | Rolling bitmask over fixed windows |
| 1507 | [Reformat Date](#p1507) | Dễ | Split into parts and map the month name to its number |
| 1520 | [Maximum Number of Non-Overlapping Substrings](#p1520) | Khó | Closed intervals per letter, then greedy by earliest end |
| 1531 | [String Compression II](#p1531) | Khó | DP over (position, deletions left), choosing which run the current character starts |
| 1541 | [Minimum Insertions to Balance a Parentheses String](#p1541) | Trung bình | Greedy scan counting open brackets, reading ')' in pairs |
| 1544 | [Make The String Great](#p1544) | Dễ | Stack that cancels a letter against its opposite case |
| 1576 | [Replace All ?'s to Avoid Consecutive Repeating Characters](#p1576) | Dễ | Greedy left to right, picking one of 'a', 'b', 'c' unlike both neighbours |
| 1614 | [Maximum Nesting Depth of the Parentheses](#p1614) | Dễ | Counter of open brackets in place of a stack |
| 1624 | [Largest Substring Between Two Equal Characters](#p1624) | Dễ | Remember the first index of each letter |
| 1625 | [Lexicographically Smallest String After Applying Operations](#p1625) | Trung bình | BFS over every reachable string |
| 1629 | [Slowest Key](#p1629) | Dễ | One pass tracking the longest duration |
| 1638 | [Count Substrings That Differ by One Character](#p1638) | Trung bình | Fix the mismatch, multiply left and right match runs |
| 1668 | [Maximum Repeating Substring](#p1668) | Dễ | Grow the repetition while it is still a substring |
| 1678 | [Goal Parser Interpretation](#p1678) | Dễ | Single left-to-right scan over the tokens |
| 1694 | [Reformat Phone Number](#p1694) | Dễ | Split into blocks of 3, handle the last 4 digits as 2+2 |
| 1704 | [Determine if String Halves Are Alike](#p1704) | Dễ | Count vowels with a single +1/-1 balance |
| 1717 | [Maximum Score From Removing Substrings](#p1717) | Trung bình | Greedy: remove the higher-scoring pair first, counting like a stack |
| 1736 | [Latest Time by Replacing Hidden Digits](#p1736) | Dễ | Greedy digit by digit, largest digit that keeps a valid time |
| 1754 | [Largest Merge Of Two Strings](#p1754) | Trung bình | Greedy: take from the lexicographically larger remaining suffix |
| 1758 | [Minimum Changes To Make Alternating Binary String](#p1758) | Dễ | Count mismatches against one alternating pattern |
| 1759 | [Count Number of Homogenous Substrings](#p1759) | Trung bình | Run lengths: add the current run length at each character |
| 1763 | [Longest Nice Substring](#p1763) | Dễ | Divide and conquer on characters missing their other case |
| 1768 | [Merge Strings Alternately](#p1768) | Dễ | Two pointers taking one character from each string in turn |
| 1781 | [Sum of Beauty of All Substrings](#p1781) | Trung bình | Extend each start, keep 26 running counts |
| 1784 | [Check if Binary String Has at Most One Segment of Ones](#p1784) | Dễ | Look for the pattern "01" |
| 1807 | [Evaluate the Bracket Pairs of a String](#p1807) | Trung bình | Single scan with a hash map for bracket keys |
| 1816 | [Truncate Sentence](#p1816) | Dễ | Count spaces until the k-th one |
| 1864 | [Minimum Number of Swaps to Make the Binary String Alternating](#p1864) | Trung bình | Count mismatches against both alternating patterns |
| 1869 | [Longer Contiguous Segments of Ones than Zeros](#p1869) | Dễ | One pass tracking the current run length |
| 1880 | [Check if Word Equals Summation of Two Words](#p1880) | Dễ | Read each word as a base-10 number (Horner's rule) |
| 1881 | [Maximum Value after Insertion](#p1881) | Trung bình | Greedy: insert at the first digit the new digit beats |
| 1903 | [Largest Odd Number in String](#p1903) | Dễ | Scan from the right for the last odd digit |
| 1904 | [The Number of Full Rounds You Have Played](#p1904) | Trung bình | Round login up and logout down to 15-minute marks |
| 1945 | [Sum of Digits of String After Convert](#p1945) | Dễ | Simulation with digit sums, skipping the long digit string |
| 1946 | [Largest Number After Mutating Substring](#p1946) | Trung bình | Greedy: start at the first improvable digit, stop at the first worse one |
| 1957 | [Delete Characters to Make Fancy String](#p1957) | Dễ | Greedy one-pass build, compare with last two kept |
| 1960 | [Maximum Product of the Length of Two Palindromic Substrings](#p1960) | Khó | Manacher plus best-prefix / best-suffix arrays |
| 1961 | [Check If String Is a Prefix of Array](#p1961) | Dễ | Match words one by one with a position pointer |
| 1974 | [Minimum Time to Type Word Using Special Typewriter](#p1974) | Dễ | Greedy: shorter arc on a circle of 26 letters |
| 1977 | [Number of Ways to Separate Numbers](#p1977) | Khó | Suffix DP over (start, minimum length) with LCP comparisons and suffix sums |
| 1980 | [Find Unique Binary String](#p1980) | Trung bình | Cantor's diagonal argument: flip the i-th bit of the i-th string |
| 1985 | [Find the Kth Largest Integer in the Array](#p1985) | Trung bình | Sort numeric strings by (length, text) descending |
| 1987 | [Number of Unique Good Subsequences](#p1987) | Khó | Count distinct subsequences by their last character |
| 2002 | [Maximum Product of the Length of Two Palindromic Subsequences](#p2002) | Trung bình | Bitmask enumeration with best-palindrome-in-submask DP |
| 2014 | [Longest Subsequence Repeated k Times](#p2014) | Khó | BFS over candidate subsequences built from frequent characters |
| 2027 | [Minimum Moves to Convert String](#p2027) | Dễ | Greedy: start a 3-wide move at the leftmost remaining X |
| 2030 | [Smallest K-Length Subsequence With Occurrences of a Letter](#p2030) | Khó | Monotonic stack with quota guards |
| 2038 | [Remove Colored Pieces if Both Neighbors are the Same Color](#p2038) | Trung bình | Count each player's independent moves |
| 2042 | [Check if Numbers Are Ascending in a Sentence](#p2042) | Dễ | Split into tokens and track the previous number |
| 2047 | [Number of Valid Words in a Sentence](#p2047) | Dễ | Split into tokens and validate each with one scan |
| 2060 | [Check if an Original String Exists Given Two Encoded Strings](#p2060) | Khó | Memoized DFS on (i, j, length difference) |
| 2063 | [Vowels of All Substrings](#p2063) | Trung bình | Contribution counting: each vowel appears in (i + 1) * (n - i) substrings |
| 2075 | [Decode the Slanted Ciphertext](#p2075) | Trung bình | Read the matrix along diagonals, trim trailing spaces |
| 2103 | [Rings and Rods](#p2103) | Dễ | Colour bitmask per rod |
| 2108 | [Find First Palindromic String in the Array](#p2108) | Dễ | Two-pointer palindrome check |
| 2109 | [Adding Spaces to a String](#p2109) | Trung bình | Copy slices between consecutive space indices |
| 2114 | [Maximum Number of Words Found in Sentences](#p2114) | Dễ | Count spaces per sentence |
| 2124 | [Check if All A's Appears Before All B's](#p2124) | Dễ | Look for the pattern "ba" |
| 2129 | [Capitalize the Title](#p2129) | Dễ | Split, normalise case per word, join |
| 2138 | [Divide a String Into Groups of Size k](#p2138) | Dễ | Chunk by k, pad the last chunk |
| 2182 | [Construct String With Repeat Limit](#p2182) | Trung bình | Greedy over letter counts, largest letter first with one-letter separators |
| 2185 | [Counting Words With a Given Prefix](#p2185) | Dễ | Check each word's prefix directly |
| 2186 | [Minimum Number of Steps to Make Two Strings Anagram II](#p2186) | Trung bình | Letter count difference |
| 2194 | [Cells in a Range on an Excel Sheet](#p2194) | Dễ | Nested loops over column and row characters |
| 2207 | [Maximize Number of Subsequences in a String](#p2207) | Trung bình | Count pairs in one pass; insert at the front or the end |
| 2223 | [Sum of Scores of Built Strings](#p2223) | Khó | Z-function |
| 2232 | [Minimize Result by Adding Parentheses to Expression](#p2232) | Trung bình | Enumerate both parenthesis positions |
| 2243 | [Calculate Digit Sum of a String](#p2243) | Dễ | Simulate rounds of grouping and summing digits |
| 2255 | [Count Prefixes of a Given String](#p2255) | Dễ | Check each word with a prefix test |
| 2259 | [Remove Digit From Number to Maximize Result](#p2259) | Dễ | Greedy: first occurrence followed by a larger digit, else the last one |
| 2264 | [Largest 3-Same-Digit Number in String](#p2264) | Dễ | Scan every window of three characters |
| 2278 | [Percentage of Letter in String](#p2278) | Dễ | Count then integer division |
| 2288 | [Apply Discount to Prices](#p2288) | Trung bình | Word-by-word parsing with exact integer cents |
| 2299 | [Strong Password Checker II](#p2299) | Dễ | Single scan with category flags |
| 2301 | [Match Substring After Replacement](#p2301) | Khó | Brute-force window check with a replacement lookup table |
| 2309 | [Greatest English Letter in Upper and Lower Case](#p2309) | Dễ | Character set, scan letters from Z down |
| 2315 | [Count Asterisks](#p2315) | Dễ | Single scan with an inside-pair flag |
| 2325 | [Decode the Message](#p2325) | Dễ | Hash map built from first occurrences |
| 2343 | [Query Kth Smallest Trimmed Number](#p2343) | Trung bình | LSD radix sort, keeping the order after each digit |
| 2351 | [First Letter to Appear Twice](#p2351) | Dễ | Seen-set as a 26-bit mask |
| 2384 | [Largest Palindromic Number](#p2384) | Trung bình | Count digits, greedy pairs from 9 down, best odd digit in the middle |
| 2390 | [Removing Stars From a String](#p2390) | Trung bình | Stack of kept characters |
| 2399 | [Check Distances Between Same Letters](#p2399) | Dễ | Remember each letter's first index |
| 2414 | [Length of the Longest Alphabetical Continuous Substring](#p2414) | Trung bình | One pass tracking the current run of consecutive letters |
| 2437 | [Number of Valid Clock Times](#p2437) | Dễ | Count matching hours and minutes separately, then multiply |
| 2446 | [Determine if Two Events Have Conflict](#p2446) | Dễ | Interval overlap via string comparison |
| 2452 | [Words Within Two Edits of Dictionary](#p2452) | Trung bình | Brute-force comparison counting mismatched positions |
| 2468 | [Split Message Based on Limit](#p2468) | Khó | Enumerate the part count with a running digit total, then cut greedily |
| 2490 | [Circular Sentence](#p2490) | Dễ | Check characters around each space |
| 2496 | [Maximum Value of a String in an Array](#p2496) | Dễ | Direct evaluation |
| 2515 | [Shortest Distance to Target String in a Circular Array](#p2515) | Dễ | Linear scan with circular distance min(d, n - d) |
| 2522 | [Partition String Into Substrings With Values at Most K](#p2522) | Trung bình | Greedy: extend each piece as long as it stays <= k |
| 2564 | [Substring XOR Queries](#p2564) | Trung bình | XOR inversion plus a table of short substrings |
| 2573 | [Find the String with LCP](#p2573) | Khó | Greedy letter assignment, then DP verification of the LCP table |
| 2586 | [Count the Number of Vowel Strings in Range](#p2586) | Dễ | Linear scan checking first and last character |
| 2609 | [Find the Longest Balanced Substring of a Binary String](#p2609) | Dễ | Scan runs of zeros followed by ones |
| 2710 | [Remove Trailing Zeros From a String](#p2710) | Dễ | Scan from the end past the zeros |
| 2785 | [Sort Vowels in a String](#p2785) | Trung bình | Extract, sort and write back into the vowel slots |
| 2800 | [Shortest String That Contains Three Strings](#p2800) | Trung bình | Try all 6 orders, merging with maximum overlap |
| 2810 | [Faulty Keyboard](#p2810) | Dễ | Lazy reversal: double-ended buffer plus a direction flag |
| 2851 | [String Transformation](#p2851) | Khó | KMP rotation matching plus closed-form rotation counting |
| 2914 | [Minimum Number of Changes to Make Binary String Beautiful](#p2914) | Trung bình | Count mismatched aligned pairs |
| 2947 | [Count Beautiful Substrings I](#p2947) | Trung bình | Enumerate substrings with running vowel and consonant counts |
| 2949 | [Count Beautiful Substrings II](#p2949) | Khó | Prefix balance plus length modulo 2d in a hash map |
| 2983 | [Palindrome Rearrangement Queries](#p2983) | Khó | Prefix letter counts with interval case analysis |
| 3006 | [Find Beautiful Indices in the Given Array I](#p3006) | Trung bình | KMP matching plus two pointers |
| 3008 | [Find Beautiful Indices in the Given Array II](#p3008) | Khó | KMP matching plus two pointers |
| 3029 | [Minimum Time to Revert Word to Initial State I](#p3029) | Trung bình | Try each shift: is the suffix at t*k a prefix of the word? |
| 3031 | [Minimum Time to Revert Word to Initial State II](#p3031) | Khó | Z-function on suffixes at multiples of k |
| 3034 | [Number of Subarrays That Match a Pattern I](#p3034) | Trung bình | Brute-force window check on comparison signs |
| 3036 | [Number of Subarrays That Match a Pattern II](#p3036) | Khó | KMP over the sign sequence |
| 3213 | [Construct String with Minimum Cost](#p3213) | Khó | Aho-Corasick matches feeding a prefix DP |
| 3234 | [Count the Number of Substrings With Dominant Ones](#p3234) | Trung bình | Enumerate the zero count up to sqrt(n) |
| 3291 | [Minimum Number of Valid Strings to Form Target I](#p3291) | Trung bình | Z-function per word plus greedy jumps |
| 3292 | [Minimum Number of Valid Strings to Form Target II](#p3292) | Khó | Z-function per word plus greedy jumps |
| 3303 | [Find the Occurrence of First Almost Equal Substring](#p3303) | Khó | Z-function on the string and its reverse (prefix + suffix match) |
| 3327 | [Check if DFS Strings Are Palindromes](#p3327) | Khó | Post-order string plus Manacher |
| 3388 | [Count Beautiful Splits in an Array](#p3388) | Trung bình | Z-function plus rolling LCP rows |
| 3407 | [Substring Matching Pattern](#p3407) | Dễ | Greedy: earliest match of the left part, then search the right part after it |
| 3442 | [Maximum Difference Between Even and Odd Frequency I](#p3442) | Dễ | Frequency count |
| 3456 | [Find Special Substring of Length K](#p3456) | Dễ | Scan maximal runs |
| 3474 | [Lexicographically Smallest Generated String](#p3474) | Khó | Greedy fill then break windows from the right |
| 3498 | [Reverse Degree of a String](#p3498) | Dễ | Single pass with weighted sum |
| 3499 | [Maximize Active Section with Trade I](#p3499) | Trung bình | Run-length encoding, best adjacent pair of zero runs |
| 3503 | [Longest Palindrome After Substring Concatenation I](#p3503) | Trung bình | Mirror-match DP + longest palindrome at each boundary |
| 3517 | [Smallest Palindromic Rearrangement I](#p3517) | Trung bình | Counting sort of the first half |
| 3529 | [Count Cells in Overlapping Horizontal and Vertical Substrings](#p3529) | Trung bình | KMP on row-major and column-major strings, difference array coverage |
| 3541 | [Find Most Frequent Vowel and Consonant](#p3541) | Dễ | Letter counting |
| 3545 | [Minimum Deletions for At Most K Distinct Characters](#p3545) | Dễ | Greedy: delete the rarest letters |
| 3556 | [Sum of Largest Prime Substrings](#p3556) | Trung bình | Enumerate substrings, trial-division primality |
| 3582 | [Generate Tag for Video Caption](#p3582) | Dễ | String building and filtering |
| 3598 | [Longest Common Prefix Between Adjacent Strings After Removals](#p3598) | Trung bình | Prefix and suffix maxima of adjacent LCPs |
| 3602 | [Hexadecimal and Hexatrigesimal Conversion](#p3602) | Dễ | Base conversion by repeated division |
| 3612 | [Process String with Special Operations I](#p3612) | Trung bình | Direct simulation |
| 3614 | [Process String with Special Operations II](#p3614) | Khó | Track lengths forward, map the index backward |
| 3675 | [Minimum Operations to Transform String](#p3675) | Trung bình | Greedy: distance of the smallest non-'a' letter |
| 3692 | [Majority Frequency Characters](#p3692) | Dễ | Count letters, then group letters by count |
| 3707 | [Equal Score Substrings](#p3707) | Dễ | Prefix sum split |
| 3713 | [Longest Balanced Substring I](#p3713) | Trung bình | Enumerate start, extend end with counts |
| 3714 | [Longest Balanced Substring II](#p3714) | Trung bình | Prefix count differences in a hash map |
| 3720 | [Lexicographically Smallest Permutation Greater Than Target](#p3720) | Trung bình | Greedy longest matching prefix with counts |
| 3734 | [Lexicographically Smallest Palindromic Permutation Greater Than Target](#p3734) | Khó | Enumerate the first position that exceeds target in the first half |
| 3750 | [Minimum Number of Flips to Reverse Binary String](#p3750) | Dễ | Compare mirrored bits |
| 3760 | [Maximum Substrings With Distinct Start](#p3760) | Trung bình | Count distinct characters |
| 3784 | [Minimum Deletion Cost to Make All Characters Equal](#p3784) | Trung bình | Total cost minus the largest per-character cost sum |
| 3798 | [Largest Even Number](#p3798) | Dễ | Cut after the last even digit |
| 3800 | [Minimum Cost to Make Two Binary Strings Equal](#p3800) | Trung bình | Greedy pairing of mismatch types |

---

## <a id="p0005"></a>5. Longest Palindromic Substring

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Dynamic Programming, Manacher · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-palindromic-substring/) · [Lời giải 4 ngôn ngữ](../../medium/0005-longest-palindromic-substring/)

### Bài toán hỏi gì

Cho một chuỗi, tìm đoạn con liên tiếp dài nhất đọc xuôi và đọc ngược giống nhau (palindrome). Nếu có nhiều đoạn cùng độ dài lớn nhất, trả về đoạn nào cũng được.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đoạn `s[i..j]` (O(n²) đoạn) và kiểm tra từng đoạn có đối xứng không (O(n)). Tổng O(n³), quá chậm khi n cỡ 1000.
- **Nhìn từ bên trong ra:** `s[i..j]` là palindrome khi và chỉ khi `s[i] == s[j]` **và** `s[i+1..j-1]` là palindrome. Tức là mọi palindrome được "xây" từ một palindrome nhỏ hơn ở giữa, thêm một cặp ký tự bằng nhau ở hai đầu.
- Hệ quả: mọi palindrome có một **tâm**. Thay vì đoán hai đầu, hãy chọn tâm rồi mở rộng ra hai phía chừng nào hai ký tự vẫn bằng nhau. Lần đầu tiên khác nhau là dừng: không thể có palindrome dài hơn cùng tâm.
- **Có bao nhiêu tâm?** Palindrome độ dài lẻ (`"aba"`) có tâm là một ký tự; độ dài chẵn (`"abba"`) có tâm là khe giữa hai ký tự. Chuỗi dài n có n + (n - 1) = 2n - 1 tâm. Quên tâm chẵn là lỗi phổ biến nhất của bài này.
- Mỗi tâm mở rộng tối đa O(n), tổng O(n²) thời gian và chỉ O(1) bộ nhớ. Bảng quy hoạch động `dp[i][j]` cũng O(n²) nhưng tốn O(n²) bộ nhớ; thuật toán Manacher đạt O(n) nhưng khó viết hơn nhiều.

### Kiến thức cần có trước

- Hai con trỏ đi ngược chiều nhau (chương Hai con trỏ, ví dụ [11. Container With Most Water](02-hai-con-tro.md#p0011)).
- Định nghĩa palindrome và quan hệ đệ quy "bỏ hai đầu vẫn là palindrome".
- Cắt chuỗi con theo `start` và `length`.

### Ý tưởng và sơ đồ

Hai loại tâm:

```mermaid
flowchart LR
    subgraph ODD["Tâm lẻ: expand(c, c)"]
        O1["a"] --- O2["b (tâm)"] --- O3["a"]
    end
    subgraph EVEN["Tâm chẵn: expand(c, c+1)"]
        E1["a"] --- E2["b"] --- E3["b"] --- E4["a"]
    end
```

Mở rộng từ tâm chẵn giữa hai chữ `b` của `"cabbad"`:

```mermaid
flowchart TD
    S["lo = 2, hi = 3<br/>s[2]='b', s[3]='b' bằng nhau"] --> A["lo = 1, hi = 4<br/>s[1]='a', s[4]='a' bằng nhau"]
    A --> B["lo = 0, hi = 5<br/>s[0]='c', s[5]='d' khác nhau → dừng"]
    B --> R(["Palindrome s[1..4] = 'abba'<br/>độ dài hi - lo - 1 = 4"])
```

Khi vòng mở rộng dừng, `lo` và `hi` đã đi **quá** một bước, nên palindrome thật là `s[lo+1 .. hi-1]`, độ dài `hi - lo - 1`.

### Các bước giải

1. Lưu đáp án tốt nhất dưới dạng `start` và `length` (ban đầu 0).
2. Với mỗi chỉ số `c`: gọi `expand(c, c)` cho tâm lẻ và `expand(c, c + 1)` cho tâm chẵn.
3. Trong `expand(lo, hi)`: chừng nào `lo >= 0`, `hi < n` và `s[lo] == s[hi]`, giảm `lo`, tăng `hi`.
4. Nếu `hi - lo - 1 > length`, cập nhật `start = lo + 1`, `length = hi - lo - 1`.
5. Trả về `s[start : start + length]`.

### Độ phức tạp

- **Thời gian:** O(n²) trong trường hợp xấu nhất (ví dụ mọi ký tự giống nhau, tâm nào cũng mở rộng xa).
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- Mẫu **mở rộng từ tâm**: dùng cho mọi bài palindrome trên đoạn con liên tiếp; nhớ cả tâm lẻ và tâm chẵn.
- Chỉ lưu chỉ số, cắt chuỗi một lần ở cuối; cắt chuỗi trong vòng lặp làm tăng chi phí.
- Biết ba lời giải và đánh đổi: mở rộng từ tâm (O(n²), O(1)), DP (O(n²), O(n²)), Manacher (O(n)).
- Lỗi lệch một (off-by-one) ở `lo + 1` và `hi - lo - 1` rất dễ mắc; tự chạy tay một ví dụ nhỏ để kiểm tra.

### Bài nâng cao gợi ý

- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647): đếm số đoạn palindrome; cùng cách mở rộng từ tâm, mỗi bước mở rộng là một đoạn.
- [516. Longest Palindromic Subsequence](10-quy-hoach-dong.md#p0516): dãy con (không liên tiếp) nên phải dùng quy hoạch động.
- [214. Shortest Palindrome](#p0214): thêm ký tự vào đầu chuỗi; giải đẹp bằng bảng LPS của KMP ([28. Find the Index of the First Occurrence in a String](#p0028)).
- [131. Palindrome Partitioning](09-quay-lui.md#p0131): chia chuỗi thành các palindrome, kết hợp quay lui với bảng palindrome.

### Bài liên quan (cùng tag)

- [392. Is Subsequence](02-hai-con-tro.md#p0392) (Dynamic Programming, String, Two Pointers)
- [466. Count The Repetitions](02-hai-con-tro.md#p0466) (Dynamic Programming, String, Two Pointers)
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647) (Dynamic Programming, String, Two Pointers)
- [838. Push Dominoes](#p0838) (Dynamic Programming, String, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Dynamic Programming, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](#p1147) (Dynamic Programming, String, Two Pointers)

---

## <a id="p0006"></a>6. Zigzag Conversion

**Độ khó:** Trung bình · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/zigzag-conversion/) · [Lời giải 4 ngôn ngữ](../../medium/0006-zigzag-conversion/)

### Bài toán hỏi gì

Viết các ký tự của một chuỗi lần lượt đi xuống rồi đi lên qua một số hàng cho trước, tạo thành hình răng cưa (zigzag). Sau đó đọc từng hàng từ trái sang phải, hàng trên cùng trước, và trả về chuỗi thu được.

### Cách nghĩ

- **Ngây thơ:** dựng hẳn một lưới hai chiều đủ rộng, đặt từng ký tự vào đúng ô (đi xuống một cột, rồi đi chéo lên), sau đó đọc lưới theo hàng và bỏ ô trống. Đúng, nhưng tốn bộ nhớ cho cả lưới và phải tính tọa độ cột rắc rối.
- **Câu hỏi đúng:** kết quả cuối cùng chỉ phụ thuộc vào **hàng** của mỗi ký tự và thứ tự các ký tự trong cùng một hàng. Cột không quan trọng! Trong mỗi hàng, ký tự xuất hiện theo đúng thứ tự trong chuỗi gốc.
- Vậy chỉ cần biết chỉ số hàng thay đổi thế nào: `0, 1, ..., numRows-1, numRows-2, ..., 1, 0, 1, ...`. Đó là một con trỏ "nảy" giữa hàng đầu và hàng cuối, đổi hướng khi chạm biên.
- Mỗi hàng là một bộ đệm; đi một lượt, thả ký tự vào bộ đệm của hàng hiện tại, cuối cùng nối các bộ đệm lại.
- Cách khác là công thức chu kỳ `2·numRows - 2` để tính trực tiếp chỉ số, nhưng mô phỏng hàng nảy dễ đúng hơn và cùng độ phức tạp.

### Kiến thức cần có trước

- Gom chuỗi bằng danh sách/`StringBuilder` thay vì cộng chuỗi lặp lại.
- Mô phỏng một con trỏ đổi hướng ở biên (giống ý tưởng đổi hướng trong bài ma trận xoắn ốc [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054)).

### Ý tưởng và sơ đồ

Chuỗi `"PAYPALISHIRING"`, 3 hàng. Chỉ số hàng của từng ký tự:

```mermaid
flowchart LR
    P["P→0"] --> A["A→1"] --> Y["Y→2"] --> P2["P→1"] --> A2["A→0"] --> L["L→1"] --> I["I→2"] --> S["S→1"] --> H["H→0"] --> MORE["..."]
```

Con trỏ hàng nảy giữa hai biên:

```mermaid
stateDiagram-v2
    [*] --> Xuong
    Xuong: Đi xuống (step = +1)
    Len: Đi lên (step = -1)
    Xuong --> Len: chạm hàng cuối
    Len --> Xuong: chạm hàng 0
```

Ghép các hàng: hàng 0 `PAHN`, hàng 1 `APLSIIG`, hàng 2 `YIR`, kết quả `PAHNAPLSIIGYIR`.

### Các bước giải

1. Nếu `numRows == 1` hoặc chuỗi không dài hơn `numRows`, trả về nguyên chuỗi.
2. Tạo `numRows` bộ đệm rỗng, `row = 0`, `step = +1`.
3. Với mỗi ký tự: thêm vào `rows[row]`; nếu `row == 0` thì `step = +1`, nếu `row == numRows - 1` thì `step = -1`; rồi `row += step`.
4. Nối các bộ đệm theo thứ tự hàng và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đặt đúng một lần.
- **Bộ nhớ:** O(n) cho các bộ đệm.

### Sau bài này bạn nên biết

- Khi đề mô tả một hình vẽ, hãy hỏi: **thông tin nào thực sự ảnh hưởng tới đầu ra?** Thường chỉ cần một phần tọa độ.
- Mẫu "con trỏ nảy" (bouncing index) với biến `step` đổi dấu ở biên.
- Trường hợp biên `numRows == 1` cực kỳ quan trọng: nếu thiếu, `step` đổi dấu liên tục và chỉ số hàng chạy ra ngoài phạm vi.
- Gom kết quả bằng builder, nối một lần ở cuối.

### Bài nâng cao gợi ý

- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498): duyệt ma trận theo đường chéo, đổi hướng ở biên, cùng tư duy mô phỏng.
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054): duyệt xoắn ốc, quản lý bốn biên thay vì hai.
- [68. Text Justification](#p0068): một bài mô phỏng trình bày văn bản khác, nhiều quy tắc hơn.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (String)

---

## <a id="p0008"></a>8. String to Integer (atoi)

**Độ khó:** Trung bình · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/string-to-integer-atoi/) · [Lời giải 4 ngôn ngữ](../../medium/0008-string-to-integer-atoi/)

### Bài toán hỏi gì

Đọc phần đầu của một chuỗi thành số nguyên 32 bit có dấu, theo cách hàm `atoi` của C làm: bỏ khoảng trắng đầu, nhận tối đa một dấu `+` hoặc `-`, đọc chữ số tới khi gặp ký tự không phải số, và ép kết quả vào khoảng `[-2^31, 2^31 - 1]`. Không đọc được chữ số nào thì trả về 0.

### Cách nghĩ

- Bài này không có "lời giải ngây thơ chậm"; cái khó là **đúng**. Rất nhiều lần nộp sai vì bỏ sót trường hợp: `"   -42"`, `"+-12"`, `"42abc"`, `"abc42"`, `"-91283472332"`, `"00000123"`.
- **Mô hình hóa đúng:** đầu vào đi qua các pha theo thứ tự cố định: khoảng trắng → dấu → chữ số → dừng. Không bao giờ quay lại pha trước. Đó là một **máy trạng thái** nhỏ, và một con trỏ đi trái sang phải đúng một lần là đủ.
- Mọi thứ sau ký tự không phải số đầu tiên đều bị bỏ qua, nên không cần nhìn lại hay kiểm tra phần còn lại.
- **Vấn đề tràn số:** chuỗi có thể có hàng chục chữ số. Nếu cứ tính `result * 10 + digit` rồi mới so, trong C# phép tính đã tràn trước khi kịp so. Câu hỏi đúng: *trước khi* nhân, kiểm tra `result > (INT_MAX - digit) / 10`. Nếu đúng, kết quả chắc chắn vượt giới hạn, trả ngay `INT_MAX` hoặc `INT_MIN` theo dấu.
- Vì sao dùng cùng một ngưỡng cho cả số âm? Độ lớn `2^31` chỉ đạt được khi đã vượt `INT_MAX`, và mọi độ lớn từ `2^31` trở lên khi mang dấu âm đều bị ép về `INT_MIN`, nên kết quả vẫn đúng.

### Kiến thức cần có trước

- Đổi ký tự chữ số thành giá trị (`ord(c) - ord('0')`).
- Giới hạn số nguyên 32 bit và cách kiểm tra tràn trước khi tính (cùng kỹ thuật ở [7. Reverse Integer](05-toan-va-bit.md#p0007)).
- Khái niệm máy trạng thái hữu hạn.

### Ý tưởng và sơ đồ

Các pha của máy trạng thái:

```mermaid
stateDiagram-v2
    [*] --> KhoangTrang
    KhoangTrang: Bỏ khoảng trắng
    Dau: Đọc dấu (tối đa một)
    ChuSo: Đọc chữ số
    Dung: Dừng, trả sign * result
    KhoangTrang --> KhoangTrang: ' '
    KhoangTrang --> Dau: '+' hoặc '-'
    KhoangTrang --> ChuSo: chữ số
    KhoangTrang --> Dung: ký tự khác
    Dau --> ChuSo: chữ số
    Dau --> Dung: ký tự khác
    ChuSo --> ChuSo: chữ số, chưa tràn
    ChuSo --> Dung: ký tự khác hoặc hết chuỗi
    ChuSo --> Dung: sắp tràn, ép về giới hạn
```

Kiểm tra tràn khi đọc `"2147483648"` (lớn hơn `INT_MAX = 2147483647` một đơn vị):

```mermaid
flowchart TD
    A["result = 214748364, digit = 8"] --> Q{"result lớn hơn (INT_MAX - 8) / 10<br/>= 214748363 ?"}
    Q -- "Có" --> C(["Trả INT_MAX (dấu dương)<br/>hoặc INT_MIN (dấu âm)"])
    Q -- "Không" --> N["result = result * 10 + digit"]
```

### Các bước giải

1. Bỏ qua các ký tự `' '` ở đầu (chỉ dấu cách, không phải mọi loại khoảng trắng).
2. Nếu ký tự tiếp theo là `+` hoặc `-`, ghi nhận dấu và tiến một bước. Chỉ nhận một dấu.
3. Chừng nào ký tự hiện tại là chữ số:
   - nếu `result > (INT_MAX - digit) / 10`, trả `INT_MAX` khi dấu dương, `INT_MIN` khi dấu âm;
   - ngược lại `result = result * 10 + digit`.
4. Trả về `sign * result`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duy nhất.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "phân tích chuỗi" nên bắt đầu bằng việc **liệt kê các pha** và các trường hợp biên, trước khi viết code.
- Kiểm tra tràn **trước** phép tính: `result > (MAX - digit) / 10` là công thức dùng lại được ở nhiều bài.
- Số 0 ở đầu không cần xử lý riêng, chúng giữ `result` bằng 0.
- Phân biệt "khoảng trắng" theo đề (chỉ `' '`) với hàm `isspace` của thư viện (còn nhận tab, xuống dòng).

### Bài nâng cao gợi ý

- [65. Valid Number](#p0065): kiểm tra một chuỗi có phải số hợp lệ đầy đủ (dấu chấm, số mũ); máy trạng thái lớn hơn.
- [7. Reverse Integer](05-toan-va-bit.md#p0007): đảo chữ số của số nguyên, cùng kỹ thuật chặn tràn.
- [468. Validate IP Address](#p0468): thêm một bài phân tích định dạng với nhiều trường hợp biên.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (String)

---

## <a id="p0028"></a>28. Find the Index of the First Occurrence in a String

**Độ khó:** Dễ · **Tag:** Two Pointers, String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/0028-find-the-index-of-the-first-occurrence-in-a-string/)

### Bài toán hỏi gì

Cho một văn bản và một mẫu, trả về vị trí đầu tiên mà mẫu xuất hiện trong văn bản, hoặc `-1` nếu không xuất hiện.

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí bắt đầu `i`, so từng ký tự của mẫu. Trường hợp xấu là O(n·m): tìm `"aaab"` trong `"aaaaaaaa..."`, lần nào cũng khớp gần hết rồi mới hỏng ở ký tự cuối, rồi lại lùi về `i + 1` và so lại gần như y hệt.
- **Lãng phí nằm ở đâu?** Khi đã khớp `k` ký tự rồi mới hỏng, ta **đã biết** `k` ký tự văn bản vừa đọc chính là `needle[0..k-1]`. Cách ngây thơ vứt bỏ thông tin đó và đọc lại.
- **Câu hỏi then chốt:** sau khi hỏng, vị trí bắt đầu tiếp theo còn có hy vọng phải khiến một **tiền tố** của mẫu trùng với một **hậu tố** của phần đã khớp. Tiền tố dài nhất như vậy chỉ phụ thuộc vào mẫu, không phụ thuộc văn bản, nên tính trước được.
- Đó là bảng **LPS** (longest proper prefix which is also suffix): `lps[i]` là độ dài tiền tố thật dài nhất của `needle[0..i]` đồng thời là hậu tố của nó. Khi hỏng sau `k` ký tự khớp, ta đặt `k = lps[k-1]` và so tiếp, **không lùi con trỏ văn bản**.
- Nhờ con trỏ văn bản chỉ tiến, tổng thời gian là O(n + m). Đây là thuật toán Knuth–Morris–Pratt (KMP). Điều thú vị: việc dựng bảng LPS chính là chạy KMP của mẫu trên chính nó.

### Kiến thức cần có trước

- So khớp chuỗi ngây thơ và lý do nó chậm.
- Khái niệm tiền tố thật (proper prefix) và hậu tố.
- Phân tích khấu hao: một vòng `while` lùi `k` không làm tổng chi phí vượt O(n), vì mỗi lần lùi "trả lại" một lần tăng trước đó.

### Ý tưởng và sơ đồ

Bảng LPS của `needle = "ababc"`:

```mermaid
flowchart LR
    A["i=0 'a'<br/>lps=0"] --> B["i=1 'b'<br/>lps=0"] --> C["i=2 'a'<br/>'a' vừa là đầu vừa là đuôi<br/>lps=1"] --> D["i=3 'b'<br/>'ab' ... 'ab'<br/>lps=2"] --> E["i=4 'c'<br/>không khớp, lùi k: 2 → 0<br/>lps=0"]
```

Khi quét văn bản `"abababc"` và hỏng sau khi đã khớp `"abab"`:

```mermaid
flowchart TD
    S["Đã khớp k = 4 ký tự 'abab'<br/>văn bản tiếp: 'a', mẫu cần 'c' → hỏng"] --> F["Lùi k = lps[3] = 2<br/>(giữ lại 'ab' đã khớp)"]
    F --> Q{"needle[2] = 'a'<br/>bằng ký tự văn bản 'a'?"}
    Q -- "Có" --> K["k = 3, đọc tiếp, KHÔNG lùi i"]
    K --> M["... khớp 'b', 'c' → k = 5 = m"]
    M --> R(["Trả về i - m + 1 = 2"])
```

### Các bước giải

1. Dựng `lps` cho mẫu với biến `k` (độ dài đường viền hiện tại), `i` chạy từ 1:
   - chừng nào `k > 0` và `needle[i] != needle[k]`, đặt `k = lps[k-1]`;
   - nếu `needle[i] == needle[k]` thì tăng `k`; ghi `lps[i] = k`.
2. Quét văn bản với `k = 0`, với mỗi ký tự `ch` tại `i`:
   - chừng nào `k > 0` và `ch != needle[k]`, đặt `k = lps[k-1]`;
   - nếu `ch == needle[k]` thì tăng `k`;
   - nếu `k == m`, trả về `i - m + 1`.
3. Quét hết mà không khớp đủ, trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(n + m). Mỗi lần lùi `k` hoàn tác một lần tăng trước đó, nên tổng số lần lùi không vượt số lần tăng.
- **Bộ nhớ:** O(m) cho bảng LPS.

### Sau bài này bạn nên biết

- Ý tưởng cốt lõi của KMP: **không bao giờ đọc lại văn bản**; mọi "lùi" chỉ xảy ra trên mẫu, nhờ bảng tính trước.
- Bảng LPS (hàm tiền tố) là công cụ riêng hữu ích: tìm chu kỳ của chuỗi, tiền tố đồng thời là hậu tố, palindrome ngắn nhất.
- Trong phỏng vấn, cách ngây thơ O(n·m) thường được chấp nhận cho bài dễ này; KMP là điểm cộng và là nền cho các bài khó hơn.
- Các lựa chọn khác: Z-algorithm (cũng O(n + m)), Rabin–Karp (băm cuộn, trung bình O(n + m)).

### Bài nâng cao gợi ý

- [459. Repeated Substring Pattern](#p0459): dùng `lps[m-1]` để biết chuỗi có lặp từ một khối nhỏ hơn không.
- [1392. Longest Happy Prefix](#p1392): đáp án chính là `lps` của phần tử cuối.
- [214. Shortest Palindrome](#p0214): chạy hàm tiền tố trên `s + '#' + reverse(s)`.
- [686. Repeated String Match](#p0686): lặp văn bản đủ số lần rồi tìm mẫu, kết hợp với so khớp nhanh.

### Bài liên quan (cùng tag)

- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Boyer–Moore String-Search Algorithm, Knuth–Morris–Pratt Algorithm, String, String Matching, Two Pointers, Z Algorithm)
- [3008. Find Beautiful Indices in the Given Array II](#p3008) (Boyer–Moore String-Search Algorithm, Knuth–Morris–Pratt Algorithm, String, String Matching, Two Pointers, Z Algorithm)
- [686. Repeated String Match](#p0686) (Boyer–Moore String-Search Algorithm, Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [214. Shortest Palindrome](#p0214) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [459. Repeated Substring Pattern](#p0459) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [1392. Longest Happy Prefix](#p1392) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)

---

## <a id="p0038"></a>38. Count and Say

**Độ khó:** Trung bình · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/count-and-say/) · [Lời giải 4 ngôn ngữ](../../medium/0038-count-and-say/)

### Bài toán hỏi gì

Dãy bắt đầu bằng `"1"`. Mỗi số hạng tiếp theo có được bằng cách "đọc to" số hạng trước theo từng nhóm chữ số giống nhau liên tiếp: bao nhiêu chữ số, là chữ số gì. Cho `n`, trả về số hạng thứ `n`.

### Cách nghĩ

- Đề nghe có vẻ đánh đố, nhưng câu hỏi đúng là: *"đọc to" thực chất là phép biến đổi nào?* Đọc `"1211"` thành "một số 1, một số 2, hai số 1" chính là **mã hóa độ dài loạt** (run-length encoding): chia chuỗi thành các loạt ký tự giống nhau dài nhất, thay mỗi loạt bằng (độ dài, ký tự).
- Vậy bài toán chỉ là: bắt đầu từ `"1"`, áp dụng run-length encoding `n - 1` lần. Không có công thức đóng cho số hạng thứ n, nên mô phỏng là cách tự nhiên.
- **Tìm một loạt thế nào cho gọn?** Dùng hai chỉ số: `i` đánh dấu đầu loạt, `j` chạy tới chừng nào `s[j] == s[i]`. Độ dài loạt là `j - i`, sau đó nhảy `i = j`. Mỗi ký tự được nhìn đúng một lần.
- **Bẫy hiệu năng:** số hạng dài dần (tăng khoảng 30% mỗi bước). Nếu cộng chuỗi trong vòng lặp, mỗi lần cộng sao chép lại cả chuỗi, dễ thành O(L²). Gom các mảnh vào danh sách hoặc `StringBuilder` rồi nối một lần.

### Kiến thức cần có trước

- Duyệt chuỗi bằng hai chỉ số (một chỉ số đứng, một chỉ số chạy).
- Gom chuỗi hiệu quả bằng builder.
- Đổi số nguyên thành chuỗi (`str(k)`, `String(k)`, `k.ToString()`).

### Ý tưởng và sơ đồ

Năm số hạng đầu:

```mermaid
flowchart LR
    A["1"] -- "một 1" --> B["11"] -- "hai 1" --> C["21"] -- "một 2, một 1" --> D["1211"] -- "một 1, một 2, hai 1" --> E["111221"]
```

Cách hai chỉ số tách loạt khi biến `"1211"` thành số hạng kế:

```mermaid
flowchart TD
    S["i = 0, s[i] = '1'"] --> A["j chạy tới 1 (s[1] = '2' khác)<br/>loạt dài 1 → ghi '11'"]
    A --> B["i = 1, s[i] = '2'<br/>j chạy tới 2 → ghi '12'"]
    B --> C["i = 2, s[i] = '1'<br/>j chạy tới 4 (hết chuỗi) → ghi '21'"]
    C --> R(["Nối: '11' + '12' + '21' = '111221'"])
```

### Các bước giải

1. Đặt `s = "1"`.
2. Lặp `n - 1` lần:
   - tạo builder rỗng, `i = 0`;
   - chừng nào `i < len(s)`: cho `j = i`, tăng `j` chừng nào `s[j] == s[i]`; thêm `str(j - i)` và `s[i]` vào builder; đặt `i = j`;
   - gán `s` bằng chuỗi vừa dựng.
3. Trả về `s`.

### Độ phức tạp

- **Thời gian:** O(L₁ + L₂ + ... + Lₙ), tổng độ dài các số hạng. Vì độ dài tăng theo cấp số nhân, tổng này bị chi phối bởi độ dài số hạng cuối.
- **Bộ nhớ:** O(Lₙ) cho số hạng hiện tại và số hạng đang dựng.

### Sau bài này bạn nên biết

- Nhận ra **run-length encoding** ẩn sau mô tả bằng lời; đây là phép biến đổi xuất hiện trong nén dữ liệu và nhiều bài chuỗi.
- Mẫu "hai chỉ số tách loạt": `i` đầu loạt, `j` cuối loạt, nhảy `i = j`. Không cần trường hợp đặc biệt cho loạt cuối.
- Luôn gom chuỗi bằng builder khi dựng trong vòng lặp.
- Một sự thật thú vị: trong dãy này không bao giờ xuất hiện chữ số lớn hơn 3, nên mỗi "độ dài" chỉ là một chữ số.

### Bài nâng cao gợi ý

- [443. String Compression](02-hai-con-tro.md#p0443): run-length encoding tại chỗ trên mảng ký tự, chỉ dùng O(1) bộ nhớ thêm.
- [1531. String Compression II](#p1531): được xóa tối đa k ký tự để chuỗi nén ngắn nhất; cần quy hoạch động.
- [6. Zigzag Conversion](#p0006): một bài mô phỏng trên chuỗi khác, cũng xây kết quả bằng builder.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0043"></a>43. Multiply Strings

**Độ khó:** Trung bình · **Tag:** Math, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/multiply-strings/) · [Lời giải 4 ngôn ngữ](../../medium/0043-multiply-strings/)

### Bài toán hỏi gì

Cho hai số nguyên không âm viết dưới dạng chuỗi thập phân, có thể dài hơn mọi kiểu số có sẵn. Trả về tích của chúng, cũng dạng chuỗi, mà không đổi cả số sang kiểu số nguyên và không dùng thư viện số lớn.

### Cách nghĩ

- **Cách trên giấy:** nhân số thứ nhất với từng chữ số của số thứ hai, viết mỗi kết quả lệch một cột, rồi cộng tất cả các hàng. Làm đúng như vậy trên máy được, nhưng phải tạo nhiều chuỗi trung gian và viết thêm hàm cộng chuỗi.
- **Câu hỏi then chốt:** tích của chữ số `num1[i]` và `num2[j]` **rơi vào cột nào** của kết quả? Nếu biết điều đó, ta cộng thẳng mọi tích nhỏ vào một mảng, khỏi dựng từng hàng.
- Tích của số `m` chữ số và số `n` chữ số có **tối đa `m + n` chữ số**. Đánh chỉ số từ trái, tích `num1[i] * num2[j]` có hàng đơn vị nằm ở vị trí `i + j + 1` và phần nhớ đẩy sang vị trí `i + j`. (Kiểm tra với chữ số cuối của cả hai số: `i = m-1`, `j = n-1`, hàng đơn vị ở `m + n - 1`, đúng là ô cuối.)
- Duyệt từ phải sang trái, mỗi bước: cộng tích mới với giá trị đang có ở `i + j + 1`, giữ lại chữ số hàng đơn vị, đẩy phần còn lại sang `i + j`. Ô `i + j` có thể tạm vượt quá 9, nhưng nó sẽ được chuẩn hóa khi sau này đóng vai `i' + j' + 1`; riêng ô 0 không bao giờ vượt 9 vì tích có tối đa `m + n` chữ số.
- Ở cuối, có thể có đúng một số 0 ở đầu; bỏ nó đi. Trường hợp một thừa số là `"0"` xử lý riêng để tránh kết quả kiểu `"0000"`.

### Kiến thức cần có trước

- Phép nhân nhiều chữ số trên giấy và khái niệm số nhớ.
- Cộng hai số dạng chuỗi theo cột ([67. Add Binary](#p0067) với hệ 2, [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) với danh sách liên kết).
- Đổi ký tự chữ số thành giá trị.

### Ý tưởng và sơ đồ

Ví dụ `"12" × "34"`, mảng kết quả có `2 + 2 = 4` ô:

```mermaid
flowchart TD
    A["i=1 '2', j=1 '4': 2·4 = 8<br/>cộng vào ô 3 → [0, 0, 0, 8]"] --> B["i=1 '2', j=0 '3': 2·3 = 6<br/>cộng vào ô 2 → [0, 0, 6, 8]"]
    B --> C["i=0 '1', j=1 '4': 1·4 + ô 2 (6) = 10<br/>ô 2 = 0, nhớ 1 sang ô 1 → [0, 1, 0, 8]"]
    C --> D["i=0 '1', j=0 '3': 1·3 + ô 1 (1) = 4<br/>ô 1 = 4 → [0, 4, 0, 8]"]
    D --> R(["Bỏ số 0 đầu → '408'"])
```

Quy tắc vị trí, nhìn như một lưới:

```mermaid
flowchart LR
    P["num1[i] × num2[j]"] --> U["hàng đơn vị → ô i + j + 1"]
    P --> CA["số nhớ → ô i + j"]
```

### Các bước giải

1. Nếu một trong hai chuỗi là `"0"`, trả về `"0"`.
2. Tạo mảng `digits` gồm `m + n` số 0.
3. Với `i` từ `m - 1` về 0, và `j` từ `n - 1` về 0:
   - `total = num1[i] * num2[j] + digits[i + j + 1]`;
   - `digits[i + j + 1] = total % 10`;
   - `digits[i + j] += total // 10`.
4. Bỏ số 0 ở `digits[0]` nếu có, nối các chữ số còn lại thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(m · n), mỗi cặp chữ số nhân đúng một lần.
- **Bộ nhớ:** O(m + n) cho mảng chữ số.

### Sau bài này bạn nên biết

- **Tích có tối đa `m + n` chữ số**, tổng có tối đa `max(m, n) + 1` chữ số: biết trước kích thước giúp cấp phát một mảng duy nhất.
- Mẫu "cộng dồn theo vị trí rồi chuẩn hóa số nhớ" là nền của nhân số lớn; các thuật toán nhanh hơn như Karatsuba hay FFT chỉ thay cách tính tổng theo vị trí.
- Bẫy: số 0 ở đầu kết quả, và đầu vào `"0"`.
- Đảo ngược chuỗi trước khi tính (để chỉ số tăng theo hàng) là cách khác, cũng đúng; chọn cách nào bạn ít nhầm hơn.

### Bài nâng cao gợi ý

- [415. Add Strings](#p0415): phép cộng số lớn dạng chuỗi, nền tảng trước khi nhân.
- [67. Add Binary](#p0067): cộng nhị phân theo cột, cùng mẫu số nhớ.
- [989. Add to Array-Form of Integer](05-toan-va-bit.md#p0989): cộng một số vào mảng chữ số, xử lý số nhớ kéo dài.
- [66. Plus One](01-mang-va-bang-bam.md#p0066): cộng 1 vào mảng chữ số, phiên bản đơn giản nhất của số nhớ.

### Bài liên quan (cùng tag)

- [67. Add Binary](#p0067) (Math, Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Math, Simulation, String)
- [415. Add Strings](#p0415) (Math, Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Math, Simulation, String)
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592) (Math, Simulation, String)
- [640. Solve the Equation](#p0640) (Math, Simulation, String)

---

## <a id="p0058"></a>58. Length of Last Word

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/length-of-last-word/) · [Lời giải 4 ngôn ngữ](../../easy/0058-length-of-last-word/)

### Bài toán hỏi gì

Cho một chuỗi gồm các từ cách nhau bởi dấu cách, có thể có thêm dấu cách ở đầu, ở cuối hoặc giữa các từ. Trả về số ký tự của từ cuối cùng.

### Cách nghĩ

- **Cách dễ nghĩ nhất:** tách chuỗi thành danh sách từ (`split`) rồi lấy độ dài phần tử cuối. Đúng và ngắn, nhưng tạo ra **mọi** từ chỉ để nhìn từ cuối, tốn O(n) bộ nhớ.
- **Câu hỏi đúng:** thông tin cần nằm ở đâu? Chỉ ở **cuối** chuỗi. Vậy hãy đọc từ cuối về.
- Từ cuối có thể bị theo sau bởi vài dấu cách, nên có hai pha: bỏ qua dấu cách cuối, rồi đếm ký tự cho tới khi gặp dấu cách hoặc hết chuỗi. Hai vòng `while` nối tiếp là đủ.
- Cách này dùng O(1) bộ nhớ và chỉ đọc phần đuôi cần thiết.

### Kiến thức cần có trước

- Duyệt chuỗi bằng chỉ số, kể cả duyệt ngược.
- Điều kiện dừng an toàn `i >= 0` trước khi truy cập `s[i]`.

### Ý tưởng và sơ đồ

Với `s = "fly me   to   the moon  "`:

```mermaid
flowchart LR
    A["i ở cuối, gặp ' '"] --> B["Pha 1: bỏ 2 dấu cách cuối"] --> C["Pha 2: đếm n, o, o, m<br/>length = 4"] --> D["Gặp ' ' → dừng"] --> R(["Trả về 4"])
```

```mermaid
flowchart TD
    S["i = len(s) - 1"] --> Q1{"i ≥ 0 và s[i] là ' '?"}
    Q1 -- "Có" --> D1["i -= 1"] --> Q1
    Q1 -- "Không" --> Q2{"i ≥ 0 và s[i] không phải ' '?"}
    Q2 -- "Có" --> D2["length += 1, i -= 1"] --> Q2
    Q2 -- "Không" --> R(["Trả về length"])
```

### Các bước giải

1. Đặt `i` ở chỉ số cuối.
2. Chừng nào `i >= 0` và `s[i]` là dấu cách, giảm `i`.
3. Chừng nào `i >= 0` và `s[i]` không phải dấu cách, tăng `length` và giảm `i`.
4. Trả về `length`.

### Độ phức tạp

- **Thời gian:** O(n) trong trường hợp xấu nhất (một từ rất dài hoặc rất nhiều dấu cách cuối), nhưng thường chỉ đọc phần đuôi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Hỏi "thông tin cần nằm ở đâu?" trước khi xử lý cả đầu vào; nhiều bài chỉ cần đọc một phần.
- Mẫu "bỏ qua rồi đếm" với hai vòng `while` nối tiếp, mỗi vòng có kiểm tra biên `i >= 0`.
- `split` tiện nhưng tốn bộ nhớ; trong JS, `s.split(" ")` còn sinh các chuỗi rỗng khi có nhiều dấu cách liền nhau, cần cẩn thận.

### Bài nâng cao gợi ý

- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): tách và đảo thứ tự từ, xử lý dấu cách thừa ở mọi nơi.
- [557. Reverse Words in a String III](02-hai-con-tro.md#p0557): đảo ký tự trong từng từ, dùng cùng kỹ thuật tìm biên của từ.
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014): một bài chuỗi dễ khác, so sánh theo cột giữa nhiều chuỗi.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0065"></a>65. Valid Number

**Độ khó:** Khó · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-number/) · [Lời giải 4 ngôn ngữ](../../hard/0065-valid-number/)

### Bài toán hỏi gì

Kiểm tra một chuỗi có phải là một số thập phân viết đúng chuẩn hay không: có thể có dấu ở đầu, phần chữ số với tối đa một dấu chấm thập phân (và phải có ít nhất một chữ số), sau đó có thể có `e` hoặc `E` theo sau là một số nguyên (có thể có dấu). Không được có ký tự nào khác.

### Cách nghĩ

- **Cách dễ sa lầy:** viết hàng loạt `if` cho từng trường hợp gặp phải (`".1"`, `"1."`, `"."`, `"e3"`, `"1e"`, `"+.8"`, `"-+3"`, `"99e2.5"`...). Danh sách trường hợp dài mãi, code rối và dễ sót.
- **Đổi góc nhìn:** đây là một **ngôn ngữ chính quy** (regular language) có ngữ pháp nhỏ:

  `số = [dấu] (chữ số+ [. chữ số*] | . chữ số+) [ (e|E) [dấu] chữ số+ ]`

  Mọi ngôn ngữ chính quy đều kiểm tra được bằng một **máy trạng thái hữu hạn** đọc trái sang phải một lần. Câu hỏi còn lại: cần nhớ những gì khi đọc?
- **Trạng thái tối thiểu:** chỉ ba cờ là đủ:
  - `seenDigit`: phần hiện tại (phần định trị, hoặc phần mũ sau khi gặp `e`) đã có chữ số chưa;
  - `seenDot`: đã gặp dấu chấm chưa;
  - `seenExp`: đã gặp `e`/`E` chưa.
- Tính hợp lệ của mỗi ký tự chỉ phụ thuộc vào ba cờ này và ký tự ngay trước nó. Mẹo đẹp nhất: khi gặp `e`, **đặt lại `seenDigit = false`**, buộc phần mũ phải có chữ số riêng. Cuối cùng, chuỗi hợp lệ khi và chỉ khi `seenDigit` đúng.

### Kiến thức cần có trước

- Máy trạng thái hữu hạn và cách đọc chuỗi một lượt, như ở [8. String to Integer (atoi)](#p0008).
- Biểu thức chính quy cơ bản (để viết ngữ pháp ra giấy trước khi code).

### Ý tưởng và sơ đồ

Quy tắc cho từng loại ký tự:

```mermaid
flowchart TD
    C["Đọc ký tự c"] --> D{"c là chữ số?"}
    D -- "Có" --> D1["seenDigit = true"]
    D -- "Không" --> S{"c là '+' hoặc '-'?"}
    S -- "Có" --> S1{"Ở vị trí 0 hoặc<br/>ngay sau e/E?"}
    S1 -- "Không" --> F(["Sai"])
    S1 -- "Có" --> OK["Đi tiếp"]
    S -- "Không" --> E{"c là e hoặc E?"}
    E -- "Có" --> E1{"Chưa có mũ và<br/>đã có chữ số?"}
    E1 -- "Không" --> F
    E1 -- "Có" --> E2["seenExp = true<br/>seenDigit = false"]
    E -- "Không" --> P{"c là '.'?"}
    P -- "Có" --> P1{"Chưa có chấm và<br/>chưa có mũ?"}
    P1 -- "Không" --> F
    P1 -- "Có" --> P2["seenDot = true"]
    P -- "Không" --> F
```

Một vài chuỗi và lý do:

```mermaid
flowchart LR
    A["'2e10'<br/>mũ có chữ số → đúng"] --- B["'1e'<br/>mũ chưa có chữ số<br/>seenDigit = false → sai"]
    B --- C["'.'<br/>không có chữ số → sai"]
    C --- D["'99e2.5'<br/>chấm sau mũ → sai"]
    D --- E["'-.9'<br/>dấu ở đầu, có chữ số → đúng"]
```

Máy trạng thái "đầy đủ" có các trạng thái rõ ràng (dấu, phần nguyên, dấu chấm, phần thập phân, e, dấu mũ, chữ số mũ); ba cờ chỉ là cách mã hóa gọn của chính các trạng thái đó.

### Các bước giải

1. Đặt cả ba cờ là `false`.
2. Duyệt từng ký tự `c` tại vị trí `i`:
   - chữ số: `seenDigit = true`;
   - `+`/`-`: nếu `i > 0` và ký tự trước không phải `e`/`E`, trả `false`;
   - `e`/`E`: nếu đã có mũ hoặc chưa có chữ số, trả `false`; ngược lại `seenExp = true`, `seenDigit = false`;
   - `.`: nếu đã có chấm hoặc đã có mũ, trả `false`; ngược lại `seenDot = true`;
   - ký tự khác: trả `false`.
3. Trả về `seenDigit`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1), ba cờ.

### Sau bài này bạn nên biết

- Khi số trường hợp biên "nổ tung", hãy **viết ngữ pháp ra** rồi chuyển thành máy trạng thái; đừng vá từng `if`.
- Câu hỏi thiết kế quan trọng: *trạng thái tối thiểu cần nhớ là gì?* Ở đây chỉ ba bit thông tin.
- Mẹo "đặt lại cờ khi sang phần mới" (reset `seenDigit` ở `e`) giúp tái sử dụng một kiểm tra cho hai phần.
- Biểu thức chính quy cũng giải được trong một dòng, nhưng phỏng vấn thường muốn thấy bạn tự xây máy trạng thái.

### Bài nâng cao gợi ý

- [8. String to Integer (atoi)](#p0008): phiên bản nhẹ hơn: đọc số nguyên kèm chặn tràn.
- [468. Validate IP Address](#p0468): kiểm tra hai định dạng IPv4 và IPv6 với nhiều quy tắc nhỏ.
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010): so khớp biểu thức chính quy tổng quát, cần quy hoạch động thay vì máy trạng thái cố định.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0067"></a>67. Add Binary

**Độ khó:** Trung bình · **Tag:** Math, String, Bit Manipulation, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/add-binary/) · [Lời giải 4 ngôn ngữ](../../medium/0067-add-binary/)

### Bài toán hỏi gì

Cho hai số nguyên không âm viết bằng chuỗi các chữ `0` và `1`. Trả về tổng của chúng, cũng dưới dạng chuỗi nhị phân không có số 0 thừa ở đầu.

### Cách nghĩ

- **Cách lười:** đổi hai chuỗi sang số nguyên, cộng, rồi đổi lại sang nhị phân. Trong Python chạy được vì số nguyên không giới hạn, nhưng chuỗi có thể dài hàng nghìn ký tự, vượt xa 64 bit trong C#, JavaScript và TypeScript. Đây cũng không phải điều bài muốn kiểm tra.
- **Quay về phép cộng trên giấy:** cộng từng cột từ phải sang trái, mang số nhớ sang cột kế. Khác duy nhất so với hệ 10 là cơ số 2.
- Ở mỗi cột, `total = carry + bitA + bitB` nằm trong khoảng 0..3. Chữ số viết xuống là `total % 2` (tức `total & 1`), số nhớ là `total // 2` (tức `total >> 1`). Hai phép bit này là cách nhìn nhị phân của phép chia lấy dư và chia nguyên cho 2.
- **Hai chuỗi lệch độ dài:** dùng hai con trỏ từ cuối, con trỏ nào hết thì coi chữ số đó là 0. Vòng lặp chạy chừng nào **còn chữ số ở một bên hoặc còn số nhớ**; điều kiện "còn số nhớ" lo cho trường hợp kết quả dài thêm một chữ số (`"1" + "1" = "10"`).
- Các bit được sinh từ hàng thấp lên hàng cao, nên phải đảo ngược ở cuối.

### Kiến thức cần có trước

- Hệ nhị phân, quan hệ giữa `% 2`, `// 2` và `& 1`, `>> 1`.
- Phép cộng theo cột với số nhớ (cùng mẫu với [66. Plus One](01-mang-va-bang-bam.md#p0066) và [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002)).
- Gom chuỗi bằng builder rồi đảo ngược.

### Ý tưởng và sơ đồ

Cộng `a = "1011"` và `b = "111"`:

```mermaid
flowchart TD
    A["Cột 0: 1 + 1 + nhớ 0 = 2<br/>ghi 0, nhớ 1"] --> B["Cột 1: 1 + 1 + nhớ 1 = 3<br/>ghi 1, nhớ 1"]
    B --> C["Cột 2: 0 + 1 + nhớ 1 = 2<br/>ghi 0, nhớ 1"]
    C --> D["Cột 3: 1 + (b hết, 0) + nhớ 1 = 2<br/>ghi 0, nhớ 1"]
    D --> E["Hết cả hai chuỗi, còn nhớ 1<br/>ghi 1"]
    E --> R(["Bit sinh ra: 0,1,0,0,1<br/>đảo ngược → '10010'"])
```

Kiểm tra: 1011₂ = 11, 111₂ = 7, tổng 18 = 10010₂.

```mermaid
flowchart LR
    T["total trong 0..3"] --> W["bit ghi = total & 1"]
    T --> CR["carry mới = total >> 1"]
```

### Các bước giải

1. Đặt `i` ở cuối `a`, `j` ở cuối `b`, `carry = 0`, danh sách kết quả rỗng.
2. Chừng nào `i >= 0` hoặc `j >= 0` hoặc `carry != 0`:
   - `total = carry`; nếu `i >= 0` cộng thêm chữ số `a[i]` rồi giảm `i`; tương tự với `j`;
   - thêm bit `total & 1` vào kết quả; đặt `carry = total >> 1`.
3. Đảo ngược danh sách, nối thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(max(m, n)), mỗi cột xử lý một lần.
- **Bộ nhớ:** O(max(m, n)) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Mẫu **cộng theo cột với số nhớ** dùng được cho mọi cơ số và mọi cách biểu diễn (chuỗi, mảng, danh sách liên kết).
- Đưa `carry` vào điều kiện vòng lặp thay vì xử lý riêng sau vòng lặp: gọn và khó sót.
- Với cơ số 2, `& 1` và `>> 1` thay cho `% 2` và `// 2`.
- Đừng đổi sang số nguyên khi đầu vào có thể dài tùy ý.

### Bài nâng cao gợi ý

- [415. Add Strings](#p0415): cùng bài nhưng hệ 10.
- [43. Multiply Strings](#p0043): nhân hai số dạng chuỗi, mở rộng mẫu số nhớ sang phép nhân.
- [371. Sum of Two Integers](05-toan-va-bit.md#p0371): cộng hai số không dùng `+`, chỉ dùng XOR (tổng không nhớ) và AND dịch trái (số nhớ).
- [989. Add to Array-Form of Integer](05-toan-va-bit.md#p0989): cộng một số nguyên vào mảng chữ số.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Math, Simulation, String)
- [405. Convert a Number to Hexadecimal](05-toan-va-bit.md#p0405) (Bit Manipulation, Math, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Math, Simulation, String)
- [415. Add Strings](#p0415) (Math, Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Math, Simulation, String)
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592) (Math, Simulation, String)

---

## <a id="p0068"></a>68. Text Justification

**Độ khó:** Khó · **Tag:** Array, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/text-justification/) · [Lời giải 4 ngôn ngữ](../../hard/0068-text-justification/)

### Bài toán hỏi gì

Sắp một danh sách từ thành các dòng có đúng `maxWidth` ký tự. Mỗi dòng chứa nhiều từ nhất có thể (giữa hai từ ít nhất một dấu cách). Mọi dòng trừ dòng cuối phải căn đều hai bên: chia dấu cách giữa các khe, khe bên trái nhận phần dư. Dòng cuối, và dòng chỉ có một từ, căn trái và thêm dấu cách vào bên phải cho đủ độ rộng.

### Cách nghĩ

- Bài "Khó" này không cần tìm kiếm hay tối ưu gì: **quy tắc quyết định mọi thứ**. Cái khó là mô phỏng chính xác và không lẫn các trường hợp. Vì vậy chiến lược là **tách bài toán thành hai phần độc lập**: chọn từ cho mỗi dòng, rồi chia dấu cách cho dòng đó.
- **Chọn từ (tham lam):** đề yêu cầu nhét nhiều từ nhất có thể, nên cứ lấy từ kế tiếp chừng nào `width + 1 + len(từ mới) <= maxWidth`, trong đó `width` đã tính một dấu cách giữa mỗi cặp từ. Không cần thử phương án khác vì đề đã cố định cách chọn.
- **Chia dấu cách:** một dòng có `count` từ thì có `gaps = count - 1` khe, và cần đặt `spaces = maxWidth - letters` dấu cách (`letters` là tổng số chữ). Câu hỏi "chia đều, dư thì dồn sang trái" chính là phép chia có dư: mỗi khe nhận `base = spaces // gaps`, và `extra = spaces % gaps` khe đầu tiên nhận thêm một.
- **Gộp trường hợp đặc biệt:** dòng cuối và dòng một từ cùng một quy tắc: nối bằng một dấu cách rồi đệm bên phải. Dòng một từ có `gaps = 0`, nên nếu không tách riêng sẽ chia cho 0. Một nhánh `if` xử lý cả hai.

### Kiến thức cần có trước

- Phép chia có dư (`divmod`) và cách dùng nó để chia đều một lượng cho k phần.
- Thuật toán tham lam đơn giản: lấy nhiều nhất có thể.
- Gom chuỗi bằng builder.

### Ý tưởng và sơ đồ

Luồng xử lý một dòng:

```mermaid
flowchart TD
    S["Bắt đầu dòng tại từ i"] --> G["Tham lam: lấy từ [i, j)<br/>chừng nào còn vừa"]
    G --> Q{"j == n (dòng cuối)<br/>hoặc chỉ một từ?"}
    Q -- "Có" --> L["Nối bằng một dấu cách<br/>đệm dấu cách bên phải"]
    Q -- "Không" --> D["gaps = số từ - 1<br/>spaces = maxWidth - letters<br/>base, extra = divmod(spaces, gaps)"]
    D --> B["Khe k nhận base + 1 nếu k nhỏ hơn extra,<br/>ngược lại nhận base"]
    L --> N["i = j, sang dòng mới"]
    B --> N
```

Ví dụ `maxWidth = 16`, dòng gồm `"example"`, `"of"`, `"text"`:

```mermaid
flowchart LR
    A["letters = 7 + 2 + 4 = 13<br/>spaces = 3, gaps = 2"] --> B["base = 1, extra = 1"]
    B --> C["khe 0: 2 dấu cách<br/>khe 1: 1 dấu cách"]
    C --> R(["'example··of·text'<br/>(· là dấu cách)"])
```

### Các bước giải

1. `i = 0`. Chừng nào `i < n`:
   1. Đặt `j = i + 1`, `width = len(words[i])`; chừng nào `j < n` và `width + 1 + len(words[j]) <= maxWidth`, cộng vào `width` và tăng `j`.
   2. Tính `gaps = j - i - 1`.
   3. Nếu `j == n` hoặc `gaps == 0`: nối các từ bằng một dấu cách, đệm bên phải cho đủ `maxWidth`.
   4. Ngược lại: `letters = width - gaps`, `spaces = maxWidth - letters`, `base, extra = divmod(spaces, gaps)`; dựng dòng, khe thứ `k` nhận `base + 1` dấu cách nếu `k < extra`, ngược lại `base`.
   5. Thêm dòng vào kết quả, `i = j`.
2. Trả về danh sách dòng.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài đầu ra), tức O(số dòng · maxWidth); mỗi từ được xét một số lần cố định.
- **Bộ nhớ:** O(maxWidth) ngoài kết quả.

### Sau bài này bạn nên biết

- Bài mô phỏng dài: **tách thành các bước độc lập** (đóng gói dòng, chia khoảng trắng) và kiểm thử từng bước.
- Mẫu **chia đều có dư bằng `divmod`**: `q, r = divmod(total, k)`, r phần đầu nhận `q + 1`. Gặp lại trong chia việc, phân trang, cân bằng tải.
- Tìm các trường hợp đặc biệt có **cùng quy tắc** để gộp chúng, giảm số nhánh.
- Cẩn thận chia cho 0 khi dòng chỉ có một từ.

### Bài nâng cao gợi ý

- [1592. Rearrange Spaces Between Words](01-mang-va-bang-bam.md#p1592): phiên bản một dòng của bước chia dấu cách, dư dồn về cuối.
- [6. Zigzag Conversion](#p0006): một bài mô phỏng bố trí chuỗi khác.
- [58. Length of Last Word](#p0058): bài dễ về tách từ và xử lý dấu cách.

### Bài liên quan (cùng tag)

- [1324. Print Words Vertically](#p1324) (Array, Simulation, String)
- [2011. Final Value of Variable After Performing Operations](01-mang-va-bang-bam.md#p2011) (Array, Simulation, String)
- [2056. Number of Valid Move Combinations On Chessboard](09-quay-lui.md#p2056) (Array, Simulation, String)
- [2109. Adding Spaces to a String](#p2109) (Array, Simulation, String)
- [2744. Find Maximum Number of String Pairs](01-mang-va-bang-bam.md#p2744) (Array, Simulation, String)
- [3248. Snake in Matrix](01-mang-va-bang-bam.md#p3248) (Array, Simulation, String)

---

## <a id="p0214"></a>214. Shortest Palindrome

**Độ khó:** Khó · **Tag:** String, Rolling Hash, String Matching, Hash Function, Manacher, Z Algorithm, Knuth–Morris–Pratt Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-palindrome/) · [Lời giải 4 ngôn ngữ](../../hard/0214-shortest-palindrome/)

### Bài toán hỏi gì

Chỉ được thêm ký tự vào **đầu** một chuỗi. Hãy tạo ra chuỗi đối xứng (palindrome) ngắn nhất có thể theo cách đó.

### Cách nghĩ

- **Quy về câu hỏi đơn giản hơn:** kết quả có dạng `X + s` và phải đối xứng. Phần thêm vào `X` phải là ảnh gương của đuôi `s`. Đuôi nào? Phần nằm sau **tiền tố đối xứng dài nhất** của `s`. Nếu `s = p + t` với `p` đối xứng dài nhất, đáp án là `đảo(t) + p + t`.
  - Ví dụ `s = "aacecaaa"`: tiền tố đối xứng dài nhất là `"aacecaa"`, đuôi là `"a"`, đáp án `"a" + s`.
- **Ngây thơ:** thử từng tiền tố từ dài đến ngắn, kiểm tra đối xứng: O(n²). Với `n` đến 5·10⁴ và chuỗi như `"aaaa...ab"` thì chậm.
- **Câu hỏi mở khóa:** tiền tố `p` của `s` đối xứng khi và chỉ khi `p` bằng chính nó đọc ngược, tức `p` xuất hiện như một **hậu tố** của `đảo(s)`. Vậy ta cần: *tiền tố dài nhất của `s` đồng thời là hậu tố của `đảo(s)`*. "Tiền tố dài nhất cũng là hậu tố" chính là định nghĩa của **hàm thất bại (failure function) của KMP**.
- Ghép `s + "#" + đảo(s)` và tính hàm thất bại; giá trị ở vị trí cuối là độ dài cần tìm. Dấu `#` (không có trong `s`) chặn việc khớp tràn qua ranh giới, nếu không kết quả có thể dài hơn `n`.
- Các cách khác cùng tag: băm lăn (rolling hash) so sánh tiền tố với bản đảo ngược, Z-algorithm, Manacher. KMP được chọn vì tuyến tính tuyệt đối, không có rủi ro đụng độ băm.

### Kiến thức cần có trước

- Định nghĩa chuỗi đối xứng; [5. Longest Palindromic Substring](#p0005) để quen với các bài palindrome.
- Thuật toán KMP và mảng thất bại (xem [28. Find the Index of the First Occurrence in a String](#p0028)).

### Ý tưởng và sơ đồ

Từ câu hỏi về palindrome sang câu hỏi khớp chuỗi:

```mermaid
flowchart TD
    A["Tìm tiền tố đối xứng dài nhất của s"] --> B["Tiền tố p đối xứng<br/>⇔ p là hậu tố của đảo(s)"]
    B --> C["Ghép t = s + '#' + đảo(s)"]
    C --> D["Hàm thất bại KMP tại cuối t<br/>= độ dài p"]
    D --> E(["Đáp án = đảo(s)[0 : n - |p|] + s"])
```

Ví dụ `s = "abab"`: `t = "abab#baba"`. Hàm thất bại từng vị trí:

```mermaid
flowchart LR
    T0["a:0"] --> T1["b:0"] --> T2["a:1"] --> T3["b:2"] --> T4["#:0"] --> T5["b:0"] --> T6["a:1"] --> T7["b:2"] --> T8["a:3"]
```

Giá trị cuối là 3: tiền tố đối xứng dài nhất là `"aba"`. Đuôi còn lại `"b"`, nên thêm `"b"` lên đầu: `"babab"`.

### Các bước giải

1. `rev = đảo(s)`, `combined = s + "#" + rev`.
2. Tính mảng thất bại `fail` của `combined`: với mỗi `i`, lùi `k = fail[k-1]` khi ký tự không khớp, tăng `k` khi khớp.
3. `keep = fail[cuối]` là độ dài tiền tố đối xứng dài nhất.
4. Trả về `rev[0 : n - keep] + s`.

### Độ phức tạp

- **Thời gian:** O(n), mảng thất bại tính trong thời gian tuyến tính (tổng số lần lùi `k` không vượt quá số lần tăng).
- **Bộ nhớ:** O(n) cho chuỗi ghép và mảng thất bại.

### Sau bài này bạn nên biết

- **Đổi câu hỏi:** "tiền tố đối xứng" thành "tiền tố khớp hậu tố của chuỗi đảo" biến bài palindrome thành bài khớp chuỗi.
- Hàm thất bại KMP trả lời câu hỏi "tiền tố dài nhất cũng là hậu tố" cho mọi tiền tố của chuỗi, không chỉ để tìm mẫu.
- Mẹo **ghép với ký tự phân cách** (`mẫu + "#" + văn bản`) dùng được cho cả KMP lẫn Z-algorithm.
- Kiểm tra ca biên: chuỗi rỗng, chuỗi đã đối xứng, chuỗi toàn một ký tự.

### Bài nâng cao gợi ý

- [1392. Longest Happy Prefix](#p1392): chính là giá trị cuối của hàm thất bại, luyện KMP thuần túy.
- [459. Repeated Substring Pattern](#p0459): dùng hàm thất bại để phát hiện chu kỳ của chuỗi.
- [336. Palindrome Pairs](#p0336): ghép hai từ thành palindrome, phải xét tiền tố và hậu tố đối xứng của từng từ.
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647): đếm mọi đoạn đối xứng, cửa ngõ vào thuật toán Manacher.

### Bài liên quan (cùng tag)

- [1392. Longest Happy Prefix](#p1392) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [2223. Sum of Scores of Built Strings](#p2223) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [3008. Find Beautiful Indices in the Given Array II](#p3008) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Hash Function, Rolling Hash, String, String Matching, Z Algorithm)
- [28. Find the Index of the First Occurrence in a String](#p0028) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)

---

## <a id="p0273"></a>273. Integer to English Words

**Độ khó:** Khó · **Tag:** Math, String, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/integer-to-english-words/) · [Lời giải 4 ngôn ngữ](../../hard/0273-integer-to-english-words/)

### Bài toán hỏi gì

Đọc một số nguyên không âm 32 bit thành chữ tiếng Anh: mỗi từ viết hoa chữ cái đầu, các từ cách nhau đúng một dấu cách, không dùng chữ "and".

### Cách nghĩ

- Đây là bài "khó" không phải vì thuật toán mà vì **nhiều trường hợp đặc biệt**. Cách tiếp cận ngây thơ là viết một chuỗi `if` dài cho từng độ dài số, rất dễ sót.
- **Câu hỏi then chốt:** người bản xứ đọc số lớn như thế nào? Họ chia số thành **nhóm ba chữ số** từ phải sang trái (dấu phẩy trong `2,147,483,647`), đọc từng nhóm như một số nhỏ hơn 1000 rồi gắn từ chỉ hàng: "Billion", "Million", "Thousand". Tiếng Việt cũng vậy: "hai tỷ một trăm bốn mươi bảy triệu...".
- Vậy bài toán tách thành hai tầng độc lập:
  1. **Hàm nhỏ** đọc số từ 1 tới 999: chữ số hàng trăm + "Hundred", rồi phần dưới 100. Phần dưới 100 lại có hai trường hợp: từ 10 tới 19 có tên riêng ("Thirteen"), từ 20 trở lên ghép "Forty" + "Two".
  2. **Vòng lặp ngoài** bóc từng nhóm `num % 1000`, gắn từ chỉ hàng theo vị trí nhóm.
- **Bẫy chính:** nhóm bằng 0 phải không sinh ra gì, kể cả từ chỉ hàng. `1,000,010` đọc "One Million Ten", không phải "One Million Thousand Ten". Và số 0 là đầu vào duy nhất đọc "Zero".
- Để tránh dấu cách thừa, gom các từ vào danh sách rồi nối một lần ở cuối, thay vì cộng chuỗi kèm dấu cách.

### Kiến thức cần có trước

- Tách chữ số bằng `%` và `/`.
- Bảng tra (mảng chuỗi) để ánh xạ số sang chữ, như trong [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) và [13. Roman to Integer](01-mang-va-bang-bam.md#p0013).
- Chia bài toán lớn thành hàm con tự lặp lại cấu trúc (tư duy đệ quy).

### Ý tưởng và sơ đồ

Tách `1234567` thành các nhóm ba chữ số:

```mermaid
flowchart TD
    N["1234567"] --> G0["nhóm 0: 567<br/>Five Hundred Sixty Seven"]
    N --> G1["nhóm 1: 234 + Thousand<br/>Two Hundred Thirty Four Thousand"]
    N --> G2["nhóm 2: 1 + Million<br/>One Million"]
    G2 --> J(["Ghép từ nhóm cao xuống thấp"])
    G1 --> J
    G0 --> J
```

Hàm đọc một nhóm `n` trong `1..999`:

```mermaid
flowchart TD
    S["n"] --> H{"n >= 100?"}
    H -- "Có" --> H1["thêm BELOW_20[n / 100] + 'Hundred'<br/>n = n % 100"]
    H -- "Không" --> T
    H1 --> T{"n >= 20?"}
    T -- "Có" --> T1["thêm TENS[n / 10]<br/>n = n % 10"]
    T -- "Không" --> U
    T1 --> U{"n > 0?"}
    U -- "Có" --> U1["thêm BELOW_20[n]"]
    U -- "Không" --> R(["trả danh sách từ"])
    U1 --> R
```

Nhánh `n >= 20` bị bỏ qua với 10..19, nên các số này rơi thẳng xuống `BELOW_20` và lấy đúng tên riêng.

### Các bước giải

1. Nếu `num = 0`, trả về `"Zero"`.
2. `scale = 0`. Khi `num > 0`:
   - `group = num % 1000`; nếu khác 0, đọc nhóm bằng hàm nhỏ, thêm `SCALES[scale]` nếu không rỗng, rồi đặt các từ này lên **trước** kết quả hiện có;
   - `num /= 1000`, `scale += 1`.
3. Nối các từ bằng một dấu cách.

### Độ phức tạp

- **Thời gian:** O(1) với số 32 bit (tối đa 4 nhóm, mỗi nhóm vài từ); tổng quát là O(log n).
- **Bộ nhớ:** O(1) theo cùng lý do.

### Sau bài này bạn nên biết

- Bài "nhiều trường hợp" nên được **phân tầng**: tìm đơn vị lặp lại (nhóm ba chữ số), viết hàm cho đơn vị đó, rồi ghép.
- Dùng bảng tra thay cho chuỗi `if`/`switch` dài; lỗi chính tả trong bảng (ví dụ "Fourty") là lỗi hay gặp, nên kiểm thử đủ mọi chữ số.
- Kiểm thử biên: 0, số tròn (100, 1000, 1000000), nhóm giữa bằng 0 (1000010), số lớn nhất `2^31 - 1`.
- Gom từ vào danh sách rồi nối một lần để không bao giờ có dấu cách thừa.

### Bài nâng cao gợi ý

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012): chuyển số sang số La Mã, cùng kiểu bảng tra và tách theo hàng.
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013): chiều ngược lại, đọc số La Mã thành số.
- [168. Excel Sheet Column Title](05-toan-va-bit.md#p0168): đổi số sang tên cột Excel, một hệ cơ số "lệch" cần cẩn thận biên.
- [8. String to Integer (atoi)](#p0008): phân tích chuỗi thành số với nhiều trường hợp biên (dấu, khoảng trắng, tràn số).

### Bài liên quan (cùng tag)

- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Recursion, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Math, Recursion, String)
- [770. Basic Calculator IV](#p0770) (Math, Recursion, String)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)

---

## <a id="p0306"></a>306. Additive Number

**Độ khó:** Trung bình · **Tag:** String, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/additive-number/) · [Lời giải 4 ngôn ngữ](../../medium/0306-additive-number/)

### Bài toán hỏi gì

Cho một chuỗi chữ số. Hỏi có thể cắt nó thành **ít nhất ba số** (không số nào có số 0 đứng đầu, trừ chính số `0`) sao cho từ số thứ ba trở đi, mỗi số bằng tổng hai số đứng ngay trước hay không.

### Cách nghĩ

- **Vét cạn:** thử mọi cách cắt chuỗi thành nhiều đoạn rồi kiểm tra. Số cách cắt là 2ⁿ⁻¹, quá nhiều.
- **Quan sát then chốt:** dãy kiểu Fibonacci được **quyết định hoàn toàn bởi hai số đầu**. Đã có `a` và `b` thì số kế tiếp bắt buộc là `a + b`, rồi `b + (a + b)`, ... Không còn lựa chọn nào khác.
- Vậy "quay lui" ở đây thực chất chỉ có hai tầng lựa chọn: độ dài số thứ nhất `i` và độ dài số thứ hai `j`. Có O(n²) cặp, mỗi cặp kiểm tra tuyến tính phần còn lại.
- **Cắt nhánh sớm:** nếu số bắt đầu bằng `0` thì nó chỉ được dài 1 chữ số; tăng độ dài thêm là vô ích, nên `break` luôn.
- **Bẫy tràn số:** chuỗi có thể dài vài chục chữ số, vượt kiểu 64 bit. Thay vì đổi sang số, ta **cộng hai chuỗi như cộng tay**, rồi so sánh chuỗi tổng với phần tiếp theo của đầu vào. Cách này đúng với mọi độ dài và giống nhau ở cả bốn ngôn ngữ.

### Kiến thức cần có trước

- Cộng hai số lớn dạng chuỗi, có nhớ ([2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) cộng theo chữ số, [67. Add Binary](#p0067) cộng chuỗi nhị phân).
- Quay lui và cắt nhánh ([93. Restore IP Addresses](09-quay-lui.md#p0093) cắt chuỗi thành địa chỉ IP cũng có luật số 0 đứng đầu).

### Ý tưởng và sơ đồ

Với `"199100199"`: thử số đầu `1`, số thứ hai `99`, mọi thứ sau đó bị ép buộc:

```mermaid
flowchart LR
    A["a = '1'"] --> C1["1 + 99 = '100'<br/>khớp tại vị trí 3"]
    B["b = '99'"] --> C1
    C1 --> C2["99 + 100 = '199'<br/>khớp tại vị trí 6"]
    C2 --> R(["Hết chuỗi: true"])
```

Toàn bộ thuật toán là hai vòng lặp chọn độ dài, mỗi lần gọi một hàm kiểm tra tuyến tính:

```mermaid
flowchart TD
    S["Chọn độ dài i của số đầu"] --> Z1{"i > 1 và num[0] = '0'?"}
    Z1 -- "có" --> F(["Dừng: không còn cách nào"])
    Z1 -- "không" --> T["Chọn độ dài j của số thứ hai"]
    T --> Z2{"j > 1 và num[i] = '0'?"}
    Z2 -- "có" --> S2["Sang i tiếp theo"]
    Z2 -- "không" --> K{"follows(a, b, i + j)?"}
    K -- "có" --> OK(["true"])
    K -- "không" --> T
```

### Các bước giải

1. Duyệt `i` từ 1 đến `n - 1` (độ dài số đầu); nếu `i > 1` và `num[0] == '0'` thì dừng.
2. Duyệt `j` sao cho `i + j < n` (luôn chừa ít nhất một chữ số cho số thứ ba); nếu `j > 1` và `num[i] == '0'` thì thoát vòng `j`.
3. `follows(a, b, start)`: lặp khi `start < n`, tính `c = a + b` bằng cộng chuỗi; nếu `num` không bắt đầu bằng `c` tại `start` thì trả về false; ngược lại dịch `start`, gán `a, b = b, c`.
4. Có cặp nào đi được đến cuối thì trả về true, không thì false.

### Độ phức tạp

- **Thời gian:** O(n³): O(n²) cặp độ dài, mỗi cặp kiểm tra O(n) chữ số.
- **Bộ nhớ:** O(n) cho các chuỗi trung gian.

### Sau bài này bạn nên biết

- Trước khi quay lui, hỏi: *có phần nào của lời giải bị ép buộc không?* Nếu chọn vài giá trị đầu là đủ quyết định phần còn lại, không gian tìm kiếm co lại đáng kể.
- Luật "không có số 0 đứng đầu" là điều kiện cắt nhánh rất phổ biến khi tách chuỗi thành số.
- Khi số có thể vượt 64 bit, cộng trên chuỗi là giải pháp an toàn và không phụ thuộc ngôn ngữ.
- Phải có **ít nhất ba số**: điều kiện `i + j < n` đảm bảo điều này.

### Bài nâng cao gợi ý

- [842. Split Array into Fibonacci Sequence](#p0842): cùng ý tưởng nhưng phải trả về dãy và giới hạn trong 32 bit.
- [93. Restore IP Addresses](09-quay-lui.md#p0093): tách chuỗi thành bốn số với luật số 0 đứng đầu, quay lui có cắt nhánh.
- [415. Add Strings](#p0415): luyện riêng phép cộng hai chuỗi số.

### Bài liên quan (cùng tag)

- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Backtracking, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Backtracking, String)
- [79. Word Search](09-quay-lui.md#p0079) (Backtracking, String)
- [93. Restore IP Addresses](09-quay-lui.md#p0093) (Backtracking, String)
- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, String)
- [131. Palindrome Partitioning](09-quay-lui.md#p0131) (Backtracking, String)

---

## <a id="p0331"></a>331. Verify Preorder Serialization of a Binary Tree

**Độ khó:** Trung bình · **Tag:** String, Stack, Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0331-verify-preorder-serialization-of-a-binary-tree/)

### Bài toán hỏi gì

Một cây nhị phân được ghi theo thứ tự duyệt trước (preorder) thành chuỗi các token cách nhau bởi dấu phẩy, với `#` đánh dấu nút rỗng. Cho một chuỗi như vậy, kiểm tra xem nó có mô tả một cây hợp lệ hay không, mà không được dựng lại cây.

### Cách nghĩ

- **Cách trực tiếp:** viết bộ phân tích đệ quy: đọc một token, nếu là nút thật thì đọc tiếp cây con trái rồi cây con phải. Đúng, nhưng cần đệ quy (hoặc ngăn xếp) và dễ sai ở chỗ kiểm tra "đã đọc hết chuỗi chưa".
- **Cách dùng ngăn xếp:** gặp mẫu "nút, #, #" thì gộp nó thành một `#`, lặp cho đến khi chỉ còn một `#`. Đúng nhưng vẫn rườm rà.
- **Câu hỏi mở khóa:** *"Tại mỗi thời điểm, cây đang 'chờ' bao nhiêu token nữa?"* Gọi đó là số **chỗ trống** (slot). Ban đầu có 1 chỗ cho gốc. Mỗi token lấp một chỗ. Nút thật mở thêm 2 chỗ cho hai con; `#` không mở thêm gì.
- Chuỗi hợp lệ khi và chỉ khi: **không bao giờ có token đến lúc không còn chỗ** (cây đã đủ mà vẫn còn token thừa) và **cuối cùng số chỗ bằng 0** (không còn con nào bị bỏ dở).
- Đây là phiên bản "đếm" của ý: cây nhị phân đầy đủ với các lá rỗng luôn có số `#` nhiều hơn số nút thật đúng 1.

### Kiến thức cần có trước

- Duyệt cây theo thứ tự trước ([144. Binary Tree Preorder Traversal](13-cay-nhi-phan.md#p0144)).
- Cách tuần tự hóa cây với ký hiệu nút rỗng.

### Ý tưởng và sơ đồ

Ví dụ `9,3,4,#,#,1,#,#,2,#,6,#,#`, theo dõi số chỗ trống:

```mermaid
flowchart LR
    S["bắt đầu: 1"] --> A["9: 2"] --> B["3: 3"] --> C["4: 4"] --> D["#: 3"] --> E["#: 2"]
    E --> F["1: 3"] --> G["#: 2"] --> H["#: 1"] --> I["2: 2"] --> J["#: 1"]
    J --> K["6: 2"] --> L["#: 1"] --> M["#: 0"] --> R(["Hết chuỗi, còn 0: hợp lệ"])
```

Quy tắc cho từng token:

```mermaid
flowchart TD
    T["Đọc token"] --> Z{"Số chỗ trống = 0?"}
    Z -- "Có" --> F(["false: token thừa"])
    Z -- "Không" --> D["Lấp một chỗ: slots -= 1"]
    D --> N{"Token là #?"}
    N -- "Không" --> P["Nút thật mở 2 chỗ: slots += 2"]
    N -- "Có" --> X["Không mở thêm"]
    P --> T
    X --> T
```

Chuỗi `1,#` kết thúc với 1 chỗ trống (con phải bị thiếu) nên sai; chuỗi `9,#,#,1` gặp token `1` lúc số chỗ đã về 0 nên sai.

### Các bước giải

1. `slots = 1`.
2. Với mỗi token: nếu `slots == 0` thì trả về false; giảm `slots` đi 1; nếu token khác `#` thì cộng 2.
3. Trả về `slots == 0`.

### Độ phức tạp

- **Thời gian:** O(L), L là độ dài chuỗi.
- **Bộ nhớ:** O(L) cho danh sách token sau khi tách; có thể giảm về O(1) nếu quét từng ký tự.

### Sau bài này bạn nên biết

- Nhiều bài "kiểm tra cấu trúc hợp lệ" giải được bằng **một bộ đếm bất biến**, giống bài kiểm tra ngoặc ([20. Valid Parentheses](07-ngan-xep.md#p0020)).
- Phải kiểm tra **cả hai điều kiện**: không âm giữa chừng và bằng 0 ở cuối. Bỏ kiểm tra giữa chừng sẽ chấp nhận nhầm chuỗi `#,1,#`: tổng cuối cùng vẫn về 0, nhưng token `1` đến khi cây (chỉ gồm một gốc rỗng) đã xong.
- Token có thể có nhiều chữ số (`100`), nên tách theo dấu phẩy chứ đừng xét từng ký tự như một nút.

### Bài nâng cao gợi ý

- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297): tự thiết kế cách ghi và đọc lại cây, mặt kia của bài này.
- [105. Construct Binary Tree from Preorder and Inorder Traversal](13-cay-nhi-phan.md#p0105): dựng cây từ preorder và inorder, cần hiểu sâu thứ tự duyệt trước.
- [255. Verify Preorder Sequence in Binary Search Tree](https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/): kiểm tra dãy preorder của cây tìm kiếm nhị phân bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Binary Tree, Stack, Tree)
- [114. Flatten Binary Tree to Linked List](13-cay-nhi-phan.md#p0114) (Binary Tree, Stack, Tree)
- [144. Binary Tree Preorder Traversal](13-cay-nhi-phan.md#p0144) (Binary Tree, Stack, Tree)
- [145. Binary Tree Postorder Traversal](13-cay-nhi-phan.md#p0145) (Binary Tree, Stack, Tree)
- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173) (Binary Tree, Stack, Tree)
- [257. Binary Tree Paths](13-cay-nhi-phan.md#p0257) (Binary Tree, String, Tree)

---

## <a id="p0336"></a>336. Palindrome Pairs

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Trie, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/palindrome-pairs/) · [Lời giải 4 ngôn ngữ](../../hard/0336-palindrome-pairs/)

### Bài toán hỏi gì

Cho danh sách các từ khác nhau, tìm mọi cặp chỉ số có thứ tự `[i, j]` với `i ≠ j` sao cho ghép `words[i] + words[j]` được một chuỗi đối xứng (palindrome). Thứ tự các cặp trong kết quả không quan trọng.

### Cách nghĩ

- **Vét cạn:** thử mọi cặp và kiểm tra chuỗi ghép, O(n² · k) với n từ, mỗi từ dài tới k. Với n cỡ 5000, quá chậm.
- **Đổi góc nhìn:** thay vì hỏi "cặp nào", hãy cố định một từ `w` và hỏi *"từ bạn đi kèm phải trông như thế nào?"*. Nếu `w` dài hơn bạn của nó, phần "thừa" của `w` phải tự đối xứng, phần còn lại phải là ảnh gương của từ bạn.
- **Câu hỏi mở khóa:** cắt `w` tại mọi vị trí thành `prefix + suffix`:
  - Nếu `prefix` đối xứng và có từ bằng `reverse(suffix)`, đặt từ đó **trước** `w`: `reverse(suffix) + prefix + suffix` đối xứng. Cặp là `[từ đó, w]`.
  - Nếu `suffix` đối xứng và có từ bằng `reverse(prefix)`, đặt từ đó **sau** `w`: `prefix + suffix + reverse(prefix)` đối xứng. Cặp là `[w, từ đó]`.
- Câu hỏi "có từ nào bằng `reverse(x)` không" được trả lời O(1) (cộng chi phí băm) bằng **bảng băm từ từ đảo ngược tới chỉ số**: chỉ cần tra `x`.
- **Hai cái bẫy:**
  - Từ rỗng: được xử lý tự nhiên ở các vết cắt đầu và cuối (ghép từ rỗng với mọi từ tự đối xứng).
  - Đếm trùng: nếu hai từ là đảo ngược của nhau, cặp sẽ được tìm thấy hai lần (vết cắt cuối của từ này và vết cắt đầu của từ kia). Bỏ vết cắt cuối ở trường hợp thứ hai để mỗi cặp chỉ xuất hiện một lần.
- Cách khác dùng **trie** của các từ đảo ngược, cùng độ phức tạp nhưng phức tạp hơn khi cài đặt.

### Kiến thức cần có trước

- Kiểm tra chuỗi đối xứng bằng hai con trỏ ([125. Valid Palindrome](02-hai-con-tro.md#p0125)).
- Bảng băm ([1. Two Sum](01-mang-va-bang-bam.md#p0001)) và tư duy "phần bù": tìm thứ còn thiếu thay vì thử mọi cặp.

### Ý tưởng và sơ đồ

Với mỗi vết cắt của `w`, hai câu hỏi độc lập:

```mermaid
flowchart TD
    W["Từ w, cắt thành prefix + suffix"] --> P{"prefix đối xứng?"}
    P -- "Có" --> P2{"Bảng băm có suffix?<br/>(tức có từ = reverse(suffix))"}
    P2 -- "Có, tại j khác i" --> R1(["Thêm [j, i]"])
    W --> S{"cut < len(w) và<br/>suffix đối xứng?"}
    S -- "Có" --> S2{"Bảng băm có prefix?"}
    S2 -- "Có, tại j khác i" --> R2(["Thêm [i, j]"])
```

Ví dụ `w = "lls"` (chỉ số 2) với danh sách có `"s"` (chỉ số 3) và `"sssll"` (chỉ số 4):

```mermaid
flowchart LR
    A["cắt 'll' + 's'<br/>'ll' đối xứng"] --> B["cần từ 's':<br/>có ở chỉ số 3"]
    B --> C(["[3, 2]: 's' + 'lls' = 'slls'"])
    D["cắt '' + 'lls'<br/>'' đối xứng"] --> E["cần từ 'sll':<br/>không có"]
```

Còn cặp `[2, 4]` (`"lls" + "sssll"` = `"llssssll"`) được tìm thấy khi xét từ `"sssll"`: cắt thành `"ss" + "sll"`, phần đầu `"ss"` đối xứng và `reverse("sll")` = `"lls"` có ở chỉ số 2, nên đặt `"lls"` phía trước và thêm `[2, 4]`.

### Các bước giải

1. Tạo bảng băm `reverse(words[i]) → i`.
2. Với mỗi từ `w` tại chỉ số `i`, với mỗi vết cắt `cut` từ 0 đến `len(w)`:
   1. Nếu `w[:cut]` đối xứng và `w[cut:]` có trong bảng tại `j ≠ i`, thêm `[j, i]`.
   2. Nếu `cut < len(w)`, `w[cut:]` đối xứng và `w[:cut]` có trong bảng tại `j ≠ i`, thêm `[i, j]`.
3. Trả về danh sách cặp.

### Độ phức tạp

- **Thời gian:** O(n · k²): mỗi từ có k + 1 vết cắt, mỗi vết cắt tốn O(k) để kiểm tra đối xứng và băm chuỗi con.
- **Bộ nhớ:** O(n · k) cho bảng băm (chưa tính kết quả).

### Sau bài này bạn nên biết

- Mẫu **"cố định một phần tử, mô tả phần tử bạn cần, rồi tra bảng băm"** biến O(n²) thành gần tuyến tính theo n.
- Lưu **khóa đảo ngược** trong bảng băm giúp câu hỏi "có từ nào là ảnh gương của x" thành một lần tra.
- Luôn nghĩ tới **chuỗi rỗng** và **đếm trùng** khi bài toán có tính đối xứng.
- Cặp `[i, j]` có thứ tự: `[i, j]` và `[j, i]` là hai đáp án khác nhau, có thể cùng hợp lệ (như `"bat"` và `"tab"`).

### Bài nâng cao gợi ý

- [5. Longest Palindromic Substring](#p0005): tìm chuỗi con đối xứng dài nhất, luyện kỹ năng mở rộng từ tâm.
- [214. Shortest Palindrome](#p0214): thêm ký tự vào đầu chuỗi để thành đối xứng, dùng KMP hoặc băm.
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208): nền tảng cho cách giải bằng trie của bài này.

### Bài liên quan (cùng tag)

- [1948. Delete Duplicate Folders in System](16-cay-tien-to-trie.md#p1948) (Array, Hash Function, Hash Table, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String, Trie)
- [648. Replace Words](16-cay-tien-to-trie.md#p0648) (Array, Hash Table, String, Trie)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, String, Trie)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, String, Trie)

---

## <a id="p0393"></a>393. UTF-8 Validation

**Độ khó:** Trung bình · **Tag:** Array, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/utf-8-validation/) · [Lời giải 4 ngôn ngữ](../../medium/0393-utf-8-validation/)

### Bài toán hỏi gì

Cho một mảng số nguyên, mỗi số đại diện cho một byte (chỉ 8 bit thấp có ý nghĩa). Hãy kiểm tra dãy byte này có phải là một chuỗi mã hóa UTF-8 hợp lệ hay không, với ký tự dài từ 1 đến 4 byte.

### Cách nghĩ

- Đây không phải bài thuật toán khó mà là bài **đọc kỹ đặc tả** và **thao tác bit** cẩn thận. Cái khó là tổ chức logic sao cho không sót trường hợp.
- **Nhận xét:** byte đầu của mỗi ký tự cho biết **có bao nhiêu byte tiếp nối** phải theo sau, qua các bit cao:
  - `0xxxxxxx`: ký tự 1 byte, không cần byte tiếp nối.
  - `110xxxxx`: cần 1 byte tiếp nối.
  - `1110xxxx`: cần 2.
  - `11110xxx`: cần 3.
  - `10xxxxxx`: là byte tiếp nối, chỉ hợp lệ khi đang "nợ" byte tiếp nối.
- **Câu hỏi mở khóa:** *"Khi đọc từng byte, ta cần nhớ gì?"* Chỉ một con số: **còn nợ bao nhiêu byte tiếp nối** (`pending`). Đó là một **máy trạng thái hữu hạn** với 4 trạng thái 0..3.
- Kiểm tra bit cao bằng phép dịch phải: `b >> 5 == 0b110` nghĩa là ba bit cao là `110`. Cách này gọn và tránh nhầm hơn so với tự dựng mặt nạ.
- Đừng quên cuối cùng `pending` phải bằng 0: ký tự cuối bị cắt dở là không hợp lệ.

### Kiến thức cần có trước

- Biểu diễn nhị phân của một byte, phép dịch bit `>>` và phép AND `&`.
- Đếm/kiểm tra bit như ở [191. Number of 1 Bits](05-toan-va-bit.md#p0191).

### Ý tưởng và sơ đồ

Máy trạng thái theo `pending`:

```mermaid
stateDiagram-v2
    [*] --> P0
    P0 --> P0: 0xxxxxxx
    P0 --> P1: 110xxxxx
    P0 --> P2: 1110xxxx
    P0 --> P3: 11110xxx
    P3 --> P2: 10xxxxxx
    P2 --> P1: 10xxxxxx
    P1 --> P0: 10xxxxxx
    P0 --> [*]: hết dữ liệu, hợp lệ
```

Mọi chuyển trạng thái không có trên sơ đồ (ví dụ gặp `10xxxxxx` khi `pending = 0`, hay gặp byte đầu khi `pending > 0`) đều là **không hợp lệ**.

Theo dõi `[197, 130, 1]`:

```mermaid
flowchart LR
    A["197 = 11000101<br/>byte đầu, cần 1"] --> B["130 = 10000010<br/>tiếp nối, pending 1 → 0"]
    B --> C["1 = 00000001<br/>ký tự 1 byte"]
    C --> R(["pending = 0 → true"])
```

### Các bước giải

1. `pending = 0`.
2. Với mỗi byte `b` (lấy `b & 0xFF`):
   - Nếu `pending > 0`: yêu cầu `b >> 6 == 0b10`, sai thì trả về false; đúng thì giảm `pending`.
   - Ngược lại phân loại theo `b >> 7`, `b >> 5`, `b >> 4`, `b >> 3` để đặt `pending` là 0, 1, 2, 3; không khớp loại nào thì trả về false.
3. Trả về `pending == 0`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi byte xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "kiểm tra định dạng" thường là một **máy trạng thái**; hãy xác định trạng thái tối thiểu cần nhớ.
- Kiểm tra các bit cao bằng **dịch phải rồi so sánh** gọn hơn tự dựng mặt nạ.
- Bẫy: thứ tự kiểm tra quan trọng. Phải kiểm tra `0xxxxxxx` trước, và một byte `11111xxx` là không hợp lệ.
- Bẫy: chuỗi kết thúc khi còn nợ byte tiếp nối phải trả về false.

### Bài nâng cao gợi ý

- [65. Valid Number](#p0065): kiểm tra một chuỗi có phải là số hợp lệ, máy trạng thái phức tạp hơn nhiều.
- [468. Validate IP Address](#p0468): thêm một bài đọc kỹ đặc tả và kiểm tra từng trường hợp.
- [190. Reverse Bits](05-toan-va-bit.md#p0190): luyện tiếp các phép dịch và mặt nạ bit.

### Bài liên quan (cùng tag)

- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Array, Bit Manipulation)
- [136. Single Number](05-toan-va-bit.md#p0136) (Array, Bit Manipulation)
- [137. Single Number II](05-toan-va-bit.md#p0137) (Array, Bit Manipulation)
- [260. Single Number III](05-toan-va-bit.md#p0260) (Array, Bit Manipulation)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation)

---

## <a id="p0415"></a>415. Add Strings

**Độ khó:** Dễ · **Tag:** Math, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/add-strings/) · [Lời giải 4 ngôn ngữ](../../easy/0415-add-strings/)

### Bài toán hỏi gì

Cộng hai số nguyên không âm được cho dưới dạng chuỗi chữ số thập phân và trả về tổng cũng dưới dạng chuỗi, không chuyển cả chuỗi thành số (chúng có thể dài hàng nghìn chữ số).

### Cách nghĩ

- **Ngây thơ:** `int(num1) + int(num2)`. Đề cấm, và trong C#/JS các số dài như vậy cũng tràn kiểu số thường.
- **Làm như cộng tay ở tiểu học:** đặt hai số thẳng hàng theo **hàng đơn vị**, cộng từ phải sang trái, mỗi cột viết `tổng % 10` và nhớ `tổng / 10` sang cột kế tiếp.
- Ba chi tiết cần lo:
  - hai số dài khác nhau: số ngắn hết chữ số thì coi như góp 0;
  - còn **nhớ** sau cột cuối (ví dụ 9999 + 1) thì thêm một chữ số;
  - chữ số sinh ra từ phải sang trái, nên cuối cùng phải **đảo ngược**.
- Gộp cả ba vào một điều kiện vòng lặp `while i >= 0 or j >= 0 or carry` cho mã gọn, không cần xử lý riêng phần đuôi.

### Kiến thức cần có trước

- Chuyển ký tự chữ số thành số: `c - '0'`.
- Cộng có nhớ, cùng khung với cộng hai danh sách liên kết [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) và cộng nhị phân [67. Add Binary](#p0067).

### Ý tưởng và sơ đồ

Với `num1 = "456"`, `num2 = "77"`:

```mermaid
flowchart LR
    A["Cột 1: 6 + 7 = 13<br/>viết 3, nhớ 1"] --> B["Cột 2: 5 + 7 + 1 = 13<br/>viết 3, nhớ 1"]
    B --> C["Cột 3: 4 + 0 + 1 = 5<br/>viết 5, nhớ 0"]
    C --> R(["Đảo '335' → '533'"])
```

Điều kiện tiếp tục vòng lặp:

```mermaid
flowchart TD
    Q{"Còn chữ số ở num1<br/>hoặc num2, hoặc carry > 0?"} -- "Có" --> S["total = carry + chữ số có sẵn<br/>viết total % 10<br/>carry = total / 10"]
    S --> Q
    Q -- "Không" --> R(["Đảo ngược và trả về"])
```

### Các bước giải

1. `i`, `j` trỏ vào chữ số cuối của hai chuỗi; `carry = 0`.
2. Trong khi còn chữ số hoặc còn nhớ: cộng các chữ số có sẵn với `carry`, ghi `total % 10`, cập nhật `carry`, lùi `i`, `j`.
3. Đảo ngược các chữ số đã ghi và trả về.

### Độ phức tạp

- **Thời gian:** O(max(m, n)).
- **Bộ nhớ:** O(max(m, n)) cho kết quả.

### Sau bài này bạn nên biết

- Khung **cộng có nhớ** dùng chung cho chuỗi, danh sách liên kết, mảng chữ số, nhị phân: chỉ đổi cơ số và cách đọc chữ số.
- Đặt `carry` vào điều kiện vòng lặp để không quên chữ số nhớ cuối cùng.
- Ghi vào cuối rồi đảo một lần nhanh hơn chèn vào đầu chuỗi mỗi bước (chèn đầu là O(n) mỗi lần).

### Bài nâng cao gợi ý

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002): cộng hai số lưu ngược trong danh sách liên kết.
- [67. Add Binary](#p0067): cùng khung với cơ số 2.
- [43. Multiply Strings](#p0043): nhân hai chuỗi số, mở rộng phép cộng có nhớ thành nhân theo cột.
- [989. Add to Array-Form of Integer](05-toan-va-bit.md#p0989): cộng một số nguyên vào mảng chữ số.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Math, Simulation, String)
- [67. Add Binary](#p0067) (Math, Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Math, Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Math, Simulation, String)
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592) (Math, Simulation, String)
- [640. Solve the Equation](#p0640) (Math, Simulation, String)

---

## <a id="p0420"></a>420. Strong Password Checker

**Độ khó:** Khó · **Tag:** String, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/strong-password-checker/) · [Lời giải 4 ngôn ngữ](../../hard/0420-strong-password-checker/)

### Bài toán hỏi gì

Một mật khẩu được coi là mạnh khi dài từ 6 đến 20 ký tự, có ít nhất một chữ thường, một chữ hoa, một chữ số, và không có ký tự nào lặp lại ba lần liên tiếp. Cho một mật khẩu, tìm số thao tác ít nhất (chèn, xóa hoặc thay một ký tự) để nó trở thành mạnh.

### Cách nghĩ

- **Ngây thơ:** coi mỗi chuỗi là một trạng thái và chạy BFS theo từng thao tác. Không gian trạng thái bùng nổ theo cấp số mũ, không khả thi.
- **Tách các "khuyết tật" ra:** có ba loại lỗi độc lập nhau: thiếu loại ký tự (`missing`, từ 0 đến 3), các dãy lặp dài (một dãy độ dài `L ≥ 3` cần `L // 3` lần thay để phá), và độ dài sai. Câu hỏi đúng là: *một thao tác có thể sửa đồng thời bao nhiêu lỗi?*
- **Quá ngắn (n < 6):** mỗi lần chèn vừa tăng độ dài, vừa có thể bổ sung một loại ký tự còn thiếu, vừa có thể chèn vào giữa một dãy lặp để cắt nó. Chuỗi ngắn như vậy có nhiều nhất một dãy lặp dài (3 đến 5 ký tự), và các thao tác chèn/thay vốn bắt buộc phải làm luôn đặt được vào giữa dãy đó, nên dãy lặp không làm tăng đáp án: `max(missing, 6 - n)`.
- **Độ dài vừa (6 ≤ n ≤ 20):** chèn hay xóa đều phí; thay một ký tự trong dãy lặp đồng thời có thể biến nó thành loại còn thiếu. Đáp án `max(missing, replace)`.
- **Quá dài (n > 20):** bắt buộc phải xóa `n - 20` ký tự. Điểm tinh tế: xóa **bên trong dãy lặp** có thể làm giảm số lần thay cần thiết. Một dãy độ dài `L` cần `L // 3` lần thay; xóa một ký tự chỉ giảm con số này khi `L` đang là bội của 3. Vậy dãy có `L % 3 == 0` chỉ cần **1** lần xóa để tiết kiệm 1 lần thay, dãy có `L % 3 == 1` cần **2** lần, còn lại cần **3** lần. Tham lam: tiêu lượt xóa vào chỗ "rẻ" nhất trước.
- Sau khi tiêu hết lượt xóa, phần thay còn lại vẫn có thể kiêm luôn việc bổ sung loại ký tự thiếu, nên cộng `delete + max(missing, replace)`.

### Kiến thức cần có trước

- Duyệt chuỗi theo từng **dãy ký tự giống nhau** (run), giống cách đếm ở [38. Count and Say](#p0038).
- Lập luận tham lam: chứng minh lựa chọn rẻ nhất trước không làm hỏng phương án tối ưu.
- Kỹ năng phân tích theo trường hợp, như ở [8. String to Integer (atoi)](#p0008) hay [65. Valid Number](#p0065).

### Ý tưởng và sơ đồ

Toàn bộ lời giải là một cây phân nhánh theo độ dài:

```mermaid
flowchart TD
    S["Đếm missing, replace,<br/>mod0, mod1"] --> Q{"Độ dài n?"}
    Q -- "n nhỏ hơn 6" --> A(["max(missing, 6 - n)"])
    Q -- "6 ≤ n ≤ 20" --> B(["max(missing, replace)"])
    Q -- "n lớn hơn 20" --> C["delete = n - 20"]
    C --> D["Dùng xóa cho dãy L%3==0<br/>1 xóa bớt 1 thay"]
    D --> E["Rồi cho dãy L%3==1<br/>2 xóa bớt 1 thay"]
    E --> F["Phần còn lại<br/>3 xóa bớt 1 thay"]
    F --> G(["delete + max(missing, replace)"])
```

Vì sao phần dư theo 3 quan trọng? Xét số lần thay cần cho một dãy khi ta xóa dần:

```mermaid
flowchart LR
    L6["L = 6<br/>cần 2 thay"] -- "xóa 1" --> L5["L = 5<br/>cần 1 thay"]
    L5 -- "xóa 1" --> L4["L = 4<br/>cần 1 thay"]
    L4 -- "xóa 1" --> L3["L = 3<br/>cần 1 thay"]
    L3 -- "xóa 1" --> L2["L = 2<br/>cần 0 thay"]
```

Chỉ những bước đi qua một bội của 3 mới có lời. Dãy đang ở bội của 3 thì lời ngay ở lần xóa đầu tiên.

### Các bước giải

1. Tính `missing` = 3 trừ số loại ký tự (thường, hoa, số) đang có.
2. Duyệt các dãy lặp; với dãy dài `L ≥ 3`: cộng `L // 3` vào `replace`, đếm `mod0` nếu `L % 3 == 0`, `mod1` nếu `L % 3 == 1`.
3. Nếu `n < 6`: trả về `max(missing, 6 - n)`.
4. Nếu `n ≤ 20`: trả về `max(missing, replace)`.
5. Ngược lại `delete = n - 20`; giảm `replace` lần lượt `min(delete, mod0)`, rồi `min(còn lại, 2·mod1) // 2`, rồi `còn lại // 3`.
6. Trả về `delete + max(missing, replace)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt để đếm.
- **Bộ nhớ:** O(1), chỉ vài biến đếm.

### Sau bài này bạn nên biết

- Với bài "số thao tác tối thiểu" có nhiều loại lỗi, hãy hỏi **một thao tác sửa được mấy lỗi cùng lúc**; đáp án thường là `max(...)` của các nhu cầu.
- Phân loại theo **số dư** (ở đây `L % 3`) là cách xếp hạng độ "rẻ" của từng lựa chọn tham lam.
- Thẻ Heap trên LeetCode gợi ý một cách khác: luôn xóa ở dãy có `L % 3` nhỏ nhất bằng hàng đợi ưu tiên. Đếm `mod0`, `mod1` như trên cho cùng kết quả mà gọn hơn.
- Bẫy: quên rằng thay ký tự có thể kiêm việc bổ sung loại thiếu, dẫn tới cộng dồn thay vì lấy `max`.

### Bài nâng cao gợi ý

- [1578. Minimum Time to Make Rope Colorful](11-tham-lam.md#p1578): cũng xử lý từng dãy ký tự giống nhau, quyết định xóa tham lam trong mỗi dãy.
- [1576. Replace All ?'s to Avoid Consecutive Repeating Characters](#p1576): phiên bản dễ của việc phá dãy lặp bằng cách thay ký tự.
- [65. Valid Number](#p0065): luyện kỹ năng phân tích trường hợp cẩn thận trên chuỗi.

### Bài liên quan (cùng tag)

- [767. Reorganize String](11-tham-lam.md#p0767) (Greedy, Heap (Priority Queue), String)
- [1405. Longest Happy String](#p1405) (Greedy, Heap (Priority Queue), String)
- [2182. Construct String With Repeat Limit](#p2182) (Greedy, Heap (Priority Queue), String)
- [3081. Replace Question Marks in String to Minimize Its Value](11-tham-lam.md#p3081) (Greedy, Heap (Priority Queue), String)
- [3170. Lexicographically Minimum String After Removing Stars](07-ngan-xep.md#p3170) (Greedy, Heap (Priority Queue), String)
- [3781. Maximum Score After Binary Swaps](11-tham-lam.md#p3781) (Greedy, Heap (Priority Queue), String)

---

## <a id="p0434"></a>434. Number of Segments in a String

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-segments-in-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/0434-number-of-segments-in-a-string/)

### Bài toán hỏi gì

Đếm số "đoạn" trong một chuỗi, trong đó một đoạn là một dãy liên tiếp dài nhất gồm các ký tự không phải dấu cách.

### Cách nghĩ

- **Cách nhanh:** tách chuỗi theo khoảng trắng rồi đếm. Phải cẩn thận với dấu cách ở đầu, ở cuối và nhiều dấu cách liền nhau, vì một số hàm `split` sinh ra chuỗi rỗng; ngoài ra còn tốn bộ nhớ cho danh sách kết quả.
- **Câu hỏi đúng:** mỗi đoạn được nhận diện bằng điều gì? Bằng **ký tự đầu tiên** của nó: một ký tự khác dấu cách mà đứng ở vị trí 0 hoặc ngay sau một dấu cách. Mỗi đoạn có đúng một điểm bắt đầu như vậy.
- Đếm điểm bắt đầu thay vì đếm đoạn: không cần tách chuỗi, O(1) bộ nhớ, và tự động đúng với mọi kiểu khoảng trắng thừa.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số và so sánh với ký tự đứng trước.
- Bài cùng chủ đề "từ" trong chuỗi: [58. Length of Last Word](#p0058).

### Ý tưởng và sơ đồ

Với chuỗi `"  ab  c "`, mũi tên đánh dấu nơi một đoạn bắt đầu:

```mermaid
flowchart LR
    S0["' '"] --> S1["' '"] --> A["'a'<br/>trước là ' '<br/>đếm = 1"] --> B["'b'<br/>trước là 'a'<br/>bỏ qua"] --> S4["' '"] --> S5["' '"] --> C["'c'<br/>trước là ' '<br/>đếm = 2"] --> S7["' '"]
```

Quy tắc tại mỗi vị trí:

```mermaid
flowchart TD
    X["Ký tự s[i]"] --> Q{"s[i] khác ' ' và<br/>(i = 0 hoặc s[i−1] = ' ')?"}
    Q -- "Có" --> C["đếm += 1"]
    Q -- "Không" --> N["Sang i + 1"]
    C --> N
```

### Các bước giải

1. `count = 0`.
2. Duyệt `i` từ 0 tới cuối chuỗi.
3. Nếu `s[i]` không phải dấu cách và (`i == 0` hoặc `s[i−1]` là dấu cách), tăng `count`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **đếm biên**: muốn đếm các khối liên tiếp, hãy đếm điểm bắt đầu (hoặc kết thúc) của khối.
- Chuỗi rỗng và chuỗi toàn dấu cách đều có 0 đoạn; hãy luôn thử những trường hợp này.
- Dấu câu như `,` hay `!` vẫn là một phần của đoạn; chỉ dấu cách mới phân tách.

### Bài nâng cao gợi ý

- [58. Length of Last Word](#p0058): độ dài từ cuối cùng, cũng phải xử lý dấu cách thừa.
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): đảo thứ tự các từ, cần tách đoạn chính xác.
- [557. Reverse Words in a String III](02-hai-con-tro.md#p0557): đảo từng từ tại chỗ, dựa trên việc nhận diện biên của từ.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0459"></a>459. Repeated Substring Pattern

**Độ khó:** Dễ · **Tag:** String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/repeated-substring-pattern/) · [Lời giải 4 ngôn ngữ](../../easy/0459-repeated-substring-pattern/)

### Bài toán hỏi gì

Kiểm tra xem một chuỗi có được tạo bằng cách nối hai hay nhiều bản sao của **một chuỗi con** của nó hay không, ví dụ `"xyxyxy"` là ba lần `"xy"`.

### Cách nghĩ

- **Ngây thơ:** độ dài khối lặp `L` phải chia hết `n` và nhỏ hơn `n`. Thử mọi ước `L` đó, so sánh chuỗi với `s[:L]` lặp lại. Mỗi lần thử O(n), số ước nhỏ, nên thực tế khá nhanh. Nhưng có một góc nhìn sâu hơn, dùng lại được ở nhiều bài chuỗi.
- **Khái niệm chu kỳ:** chuỗi có chu kỳ `p` nếu `s[i] = s[i + p]` với mọi `i` hợp lệ, nghĩa là dịch chuỗi đi `p` vị trí thì phần chồng lên khớp nhau. Chuỗi là "khối lặp" khi và chỉ khi nó có chu kỳ `p < n` **chia hết** `n`.
- **Câu hỏi then chốt:** làm sao tìm chu kỳ nhỏ nhất trong O(n)? Chu kỳ `p` tương ứng với một **đường biên** (border) dài `n - p`: tiền tố thật sự đồng thời là hậu tố. Đường biên **dài nhất** cho chu kỳ **nhỏ nhất**. Và đường biên dài nhất chính là giá trị cuối của **hàm tiền tố KMP**, `pi[n - 1]`.
- Vậy chỉ cần: `border = pi[n - 1]`, `p = n - border`; trả về true khi `border > 0` và `n % p == 0`.
- Vì sao chỉ cần chu kỳ **nhỏ nhất**? Nếu có một chu kỳ chia hết `n` thì chu kỳ nhỏ nhất cũng chia hết `n` (bổ đề Fine–Wilf), nên kiểm tra nó là đủ.
- Mẹo đẹp tương đương: `s` là khối lặp khi và chỉ khi `s` xuất hiện trong `(s + s)` sau khi bỏ ký tự đầu và cuối.

### Kiến thức cần có trước

- Tìm chuỗi con ([28. Find the Index of the First Occurrence in a String](#p0028)) và ý tưởng của thuật toán KMP.
- Hàm tiền tố: `pi[i]` = độ dài tiền tố thật dài nhất của `s[0..i]` cũng là hậu tố của nó.
- Ước số và phép chia hết.

### Ý tưởng và sơ đồ

Hàm tiền tố của `"abcabcabcabc"` tăng dần sau khối đầu, và `pi[11] = 9`:

```mermaid
flowchart LR
    S["s = abcabcabcabc<br/>n = 12"] --> P["pi = 0 0 0 1 2 3 4 5 6 7 8 9"]
    P --> B["border = 9<br/>chu kỳ p = 12 - 9 = 3"]
    B --> Q{"12 chia hết cho 3?"}
    Q -- "Có" --> T(["true: 4 lần 'abc'"])
```

So sánh với `"abcabcab"` (n = 8): `pi[7] = 5`, chu kỳ 3, nhưng 8 không chia hết cho 3, nên false.

Cách tính một bước của hàm tiền tố:

```mermaid
flowchart TD
    A["k = pi[i - 1]"] --> Q{"k > 0 và s[i] != s[k]?"}
    Q -- "Có" --> F["k = pi[k - 1]<br/>(lùi về đường biên ngắn hơn)"] --> Q
    Q -- "Không" --> M{"s[i] == s[k]?"}
    M -- "Có" --> I["k += 1"] --> W["pi[i] = k"]
    M -- "Không" --> W
```

### Các bước giải

1. Tính hàm tiền tố: với mỗi `i ≥ 1`, bắt đầu từ `k = pi[i - 1]`, lùi `k = pi[k - 1]` khi `s[i] != s[k]`, tăng `k` nếu khớp, lưu `pi[i] = k`.
2. `border = pi[n - 1]`.
3. Trả về `border > 0 && n % (n - border) == 0`.

### Độ phức tạp

- **Thời gian:** O(n), các bước lùi được "trả trước" bởi các bước tăng.
- **Bộ nhớ:** O(n) cho mảng `pi`.

### Sau bài này bạn nên biết

- **Đường biên ↔ chu kỳ:** đường biên dài `b` nghĩa là chu kỳ `n - b`; đây là cầu nối giữa KMP và các bài về tính lặp của chuỗi.
- Hàm tiền tố là công cụ đa năng: tìm mẫu, tìm chu kỳ, tìm tiền tố đối xứng dài nhất.
- Mẹo `s in (s + s)[1:-1]` ngắn gọn, nhưng nên hiểu vì sao nó đúng (dịch vòng trùng với chính nó).
- Trường hợp biên: chuỗi một ký tự không phải khối lặp (cần ít nhất hai bản sao).

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](#p0028): bài tìm chuỗi con, nơi KMP và hàm tiền tố xuất hiện lần đầu.
- [214. Shortest Palindrome](#p0214): dùng hàm tiền tố trên `s + '#' + đảo(s)` để tìm tiền tố đối xứng dài nhất.
- [686. Repeated String Match](#p0686): lặp một chuỗi bao nhiêu lần để chứa chuỗi kia, kết hợp tìm mẫu.
- [1392. Longest Happy Prefix](#p1392): hỏi thẳng đường biên dài nhất, chính là `pi[n - 1]`.

### Bài liên quan (cùng tag)

- [28. Find the Index of the First Occurrence in a String](#p0028) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [214. Shortest Palindrome](#p0214) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [686. Repeated String Match](#p0686) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [1392. Longest Happy Prefix](#p1392) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [2223. Sum of Scores of Built Strings](#p2223) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)

---

## <a id="p0468"></a>468. Validate IP Address

**Độ khó:** Trung bình · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/validate-ip-address/) · [Lời giải 4 ngôn ngữ](../../medium/0468-validate-ip-address/)

### Bài toán hỏi gì

Cho một chuỗi, hãy cho biết nó là địa chỉ IPv4 hợp lệ (`"IPv4"`), IPv6 hợp lệ (`"IPv6"`) hay không phải cả hai (`"Neither"`).

### Cách nghĩ

- Bài này không có mẹo thuật toán; cái khó là **không bỏ sót luật nào**. Cách tiếp cận đúng là biến mô tả bằng lời thành một **danh sách kiểm tra** rõ ràng cho từng phần.
- **Tách theo dấu phân cách và giữ lại phần rỗng.** Nhờ vậy, dấu chấm thừa ở đầu, ở cuối hoặc hai dấu liền nhau (`"1..1.1"`, `"1.1.1.1."`) đều tạo ra một phần rỗng, và phần rỗng tự động trượt kiểm tra độ dài. Không cần viết luật riêng cho các trường hợp này.
- **IPv4:** đúng 4 phần ngăn bởi `.`; mỗi phần dài 1 đến 3 ký tự, chỉ gồm chữ số thập phân, không có số 0 đứng đầu (trừ khi phần đó chính là `"0"`), và giá trị không vượt 255.
- **IPv6:** đúng 8 phần ngăn bởi `:`; mỗi phần dài 1 đến 4 ký tự, chỉ gồm chữ số hệ 16 (`0-9`, `a-f`, `A-F`). Số 0 đứng đầu được phép; cách viết rút gọn `::` thì không.
- **Bẫy thường gặp:** dùng hàm đổi chuỗi sang số có sẵn (`int()`, `parseInt`) mà không kiểm tra ký tự trước. `parseInt("1e1")` trả về 1, `int(" 1")` chấp nhận dấu cách... Hãy kiểm tra **mọi ký tự là chữ số** trước, rồi mới đổi sang số, và kiểm tra độ dài trước để số không quá lớn.

### Kiến thức cần có trước

- Tách chuỗi (`split`) và hành vi giữ phần rỗng của nó trong từng ngôn ngữ.
- Chữ số thập phân và thập lục phân.
- Bài kiểm tra định dạng chuỗi kiểu [65. Valid Number](#p0065) (Valid Number) dùng cùng tư duy liệt kê luật.

### Ý tưởng và sơ đồ

Luồng quyết định tổng thể:

```mermaid
flowchart TD
    S["queryIP"] --> A{"Tách theo '.'<br/>được đúng 4 phần?"}
    A -- "Có" --> B{"Mọi phần hợp lệ<br/>kiểu IPv4?"}
    B -- "Có" --> V4(["IPv4"])
    A -- "Không" --> C{"Tách theo ':'<br/>được đúng 8 phần?"}
    B -- "Không" --> C
    C -- "Có" --> D{"Mọi phần hợp lệ<br/>kiểu IPv6?"}
    D -- "Có" --> V6(["IPv6"])
    C -- "Không" --> N(["Neither"])
    D -- "Không" --> N
```

Danh sách kiểm tra một phần IPv4, theo thứ tự rẻ trước:

```mermaid
flowchart LR
    P["phần p"] --> L{"1 ≤ độ dài ≤ 3?"}
    L -- "Không" --> F(["Sai"])
    L -- "Có" --> D{"Toàn chữ số?"}
    D -- "Không" --> F
    D -- "Có" --> Z{"Có số 0 đứng đầu<br/>và dài hơn 1?"}
    Z -- "Có" --> F
    Z -- "Không" --> V{"Giá trị ≤ 255?"}
    V -- "Không" --> F
    V -- "Có" --> T(["Đúng"])
```

Ví dụ: `"192.168.01.1"` trượt vì phần `"01"` có số 0 đứng đầu; `"2001:db8:85a3:0::8a2E:0370:7334"` trượt vì `::` tạo ra phần rỗng.

### Các bước giải

1. Tách theo `.`; nếu có đúng 4 phần và phần nào cũng qua kiểm tra IPv4 thì trả về `"IPv4"`.
2. Tách theo `:`; nếu có đúng 8 phần và phần nào cũng qua kiểm tra IPv6 thì trả về `"IPv6"`.
3. Còn lại trả về `"Neither"`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xem một số lần không đổi.
- **Bộ nhớ:** O(n) cho các phần sau khi tách.

### Sau bài này bạn nên biết

- Với bài kiểm tra định dạng: viết luật thành **danh sách kiểm tra cho từng phần**, kiểm tra rẻ trước (độ dài, ký tự), đắt sau (giá trị).
- Đừng tin hàm đổi chuỗi sang số của thư viện: chúng thường dễ dãi hơn đề bài.
- Tận dụng hành vi `split` giữ phần rỗng để bắt các dấu phân cách thừa.
- Thử nghĩ ra các ca biên: chuỗi rỗng, dấu phân cách ở hai đầu, số 0 đứng đầu, `256`, chữ cái `g` trong IPv6, chữ hoa lẫn chữ thường.

### Bài nâng cao gợi ý

- [93. Restore IP Addresses](09-quay-lui.md#p0093): sinh mọi địa chỉ IPv4 hợp lệ từ một chuỗi chữ số, dùng lại đúng luật kiểm tra từng phần.
- [65. Valid Number](#p0065): kiểm tra một chuỗi có phải số hợp lệ hay không, nhiều luật hơn hẳn; hợp với máy trạng thái.
- [8. String to Integer (atoi)](#p0008): đổi chuỗi sang số nguyên, luyện xử lý ký tự và tràn số cẩn thận.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0482"></a>482. License Key Formatting

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/license-key-formatting/) · [Lời giải 4 ngôn ngữ](../../easy/0482-license-key-formatting/)

### Bài toán hỏi gì

Một mã khóa gồm chữ cái, chữ số và dấu gạch ngang. Hãy viết lại mã bằng chữ in hoa, chia thành các nhóm đúng `k` ký tự ngăn bởi một dấu gạch, trong đó chỉ **nhóm đầu tiên** được phép ngắn hơn (nhưng không rỗng).

### Cách nghĩ

- **Dấu gạch cũ không mang thông tin:** vị trí của chúng sẽ bị thay hoàn toàn. Bước đầu tiên là bỏ hết dấu gạch và đổi sang chữ in hoa.
- **Điểm dễ sai:** nhóm ngắn nằm ở **đầu**, không phải ở cuối. Nghĩa là các nhóm được **canh theo đầu bên phải**. Nếu chia từ trái sang như thói quen, nhóm cuối sẽ bị ngắn, sai yêu cầu.
- **Hai cách xử lý:**
  - Duyệt từ **phải sang trái**, cứ đủ `k` ký tự thì chèn dấu gạch, cuối cùng đảo ngược.
  - Hoặc tính trước **độ dài nhóm đầu** = `len % k` (nếu bằng 0 thì là `k`), cắt nhóm đầu, phần còn lại chia đều từng `k`. Lời giải của chúng ta dùng cách này vì không cần đảo chuỗi.
- **Ca biên:** chuỗi chỉ gồm dấu gạch thì sau khi làm sạch là rỗng, đáp án là chuỗi rỗng (không được trả về một dấu gạch hay nhóm rỗng).
- Khi ghép chuỗi trong vòng lặp, nên gom các nhóm vào danh sách rồi `join` một lần, tránh nối chuỗi lặp đi lặp lại tốn O(n²) ở một số ngôn ngữ.

### Kiến thức cần có trước

- Thao tác chuỗi cơ bản: thay thế, đổi chữ hoa, cắt chuỗi con, `join`.
- Phép chia lấy dư để tính độ dài phần lẻ.

### Ý tưởng và sơ đồ

Luồng xử lý:

```mermaid
flowchart TD
    S["Chuỗi gốc"] --> C["Bỏ dấu gạch, đổi chữ hoa"]
    C --> E{"Rỗng?"}
    E -- "Có" --> R0(["Trả về chuỗi rỗng"])
    E -- "Không" --> F["first = len mod k<br/>nếu 0 thì first = k"]
    F --> G["Nhóm đầu = first ký tự đầu<br/>phần còn lại cắt từng k"]
    G --> J(["Nối các nhóm bằng '-'"])
```

Ví dụ `s = "2-5g-3-J"`, `k = 2`:

```mermaid
flowchart LR
    A["Làm sạch: '25G3J'<br/>dài 5"] --> B["first = 5 mod 2 = 1"]
    B --> C["Nhóm: '2' | '5G' | '3J'"]
    C --> D(["'2-5G-3J'"])
```

### Các bước giải

1. Bỏ mọi dấu `-` và đổi sang chữ in hoa, được `chars`.
2. Nếu `chars` rỗng, trả về `""`.
3. `first = len(chars) % k`, nếu bằng 0 thì `first = k`. Nhóm đầu là `chars[0:first]`.
4. Cắt phần còn lại thành từng đoạn dài `k`, nối tất cả nhóm bằng `-`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xử lý một số lần không đổi.
- **Bộ nhớ:** O(n) cho chuỗi đã làm sạch và kết quả.

### Sau bài này bạn nên biết

- Khi nhóm "lẻ" nằm ở đầu, hãy nghĩ tới **canh phải**: duyệt từ cuối hoặc tính trước độ dài phần lẻ bằng phép chia dư.
- Mẫu `len % k or k` (độ dài phần lẻ, nhưng là `k` nếu chia hết) xuất hiện ở nhiều bài định dạng, ví dụ chèn dấu phân cách hàng nghìn vào số.
- Gom phần tử vào danh sách rồi `join` thay vì nối chuỗi trong vòng lặp.
- Luôn thử chuỗi đầu vào toàn ký tự phân cách.

### Bài nâng cao gợi ý

- [6. Zigzag Conversion](#p0006): Zigzag Conversion, một bài sắp xếp lại ký tự theo khuôn mẫu cố định.
- [443. String Compression](02-hai-con-tro.md#p0443): ghi lại chuỗi theo nhóm ký tự liên tiếp bằng hai con trỏ.
- [929. Unique Email Addresses](01-mang-va-bang-bam.md#p0929): làm sạch chuỗi theo luật (bỏ dấu chấm, phần sau dấu cộng) trước khi so sánh.
- [165. Compare Version Numbers](02-hai-con-tro.md#p0165): Compare Version Numbers, tách chuỗi theo dấu phân cách và xử lý từng phần.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0520"></a>520. Detect Capital

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/detect-capital/) · [Lời giải 4 ngôn ngữ](../../easy/0520-detect-capital/)

### Bài toán hỏi gì

Kiểm tra một từ có viết hoa "đúng kiểu" hay không. Chỉ có ba kiểu được chấp nhận: viết hoa toàn bộ, viết thường toàn bộ, hoặc chỉ viết hoa chữ cái đầu tiên.

### Cách nghĩ

- **Cách thẳng thắn:** viết ba hàm kiểm tra cho ba kiểu, rồi lấy "hoặc". Đúng, nhưng phải duyệt từ nhiều lần và dễ viết sai điều kiện biên (từ chỉ có một chữ).
- **Câu hỏi mở khóa:** *"Có một con số nào mô tả được cả ba kiểu không?"* Có: **số chữ hoa**.
  - Viết hoa toàn bộ: số chữ hoa bằng độ dài từ.
  - Viết thường toàn bộ: số chữ hoa bằng 0.
  - Chỉ viết hoa chữ đầu: số chữ hoa bằng 1 **và** chữ đầu là chữ hoa.
- Như vậy chỉ cần **đếm một lần** rồi so sánh. Từ một chữ cái luôn thỏa (rơi vào kiểu 1 hoặc 2).
- Bài dễ, nhưng bài học quan trọng là: thay vì kiểm tra từng hình dạng, hãy tìm **một đại lượng đặc trưng** (ở đây là số đếm) rồi diễn đạt điều kiện qua nó.

### Kiến thức cần có trước

- Duyệt chuỗi và nhận biết chữ hoa (so sánh với khoảng `'A'..'Z'` hoặc dùng hàm có sẵn).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Đếm caps = số chữ hoa"] --> B{"caps == độ dài?"}
    B -- "Có" --> T(["Đúng: toàn chữ hoa"])
    B -- "Không" --> C{"caps == 0?"}
    C -- "Có" --> T2(["Đúng: toàn chữ thường"])
    C -- "Không" --> D{"caps == 1 và chữ đầu viết hoa?"}
    D -- "Có" --> T3(["Đúng: chỉ hoa chữ đầu"])
    D -- "Không" --> F(["Sai"])
```

Ví dụ: `"FlaG"` có 2 chữ hoa, không bằng 4, không bằng 0, không bằng 1, nên sai. `"Google"` có 1 chữ hoa ở đầu, nên đúng. `"mL"` có 1 chữ hoa nhưng không ở đầu, nên sai.

### Các bước giải

1. Đếm số chữ hoa `caps` trong từ.
2. Trả về đúng nếu `caps == len(word)`, hoặc `caps == 0`, hoặc (`caps == 1` và `word[0]` là chữ hoa).

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Rút gọn nhiều điều kiện hình dạng về **một đại lượng đếm** giúp lời giải ngắn và ít lỗi.
- Luôn thử điều kiện với **trường hợp biên**: từ một chữ cái, từ toàn chữ hoa có độ dài 1.
- Trong C#/JS, so sánh ký tự với `'A'..'Z'` là đủ khi đề chỉ có chữ Latinh; hàm như `isupper` xử lý được cả bảng chữ khác.

### Bài nâng cao gợi ý

- [709. To Lower Case](#p0709): thao tác cơ bản với mã ký tự hoa/thường.
- [2129. Capitalize the Title](#p2129): chiều ngược lại, tự viết hoa theo quy tắc cho từng từ.
- [125. Valid Palindrome](02-hai-con-tro.md#p0125): duyệt chuỗi có lọc ký tự và bỏ qua hoa/thường.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0521"></a>521. Longest Uncommon Subsequence I

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-uncommon-subsequence-i/) · [Lời giải 4 ngôn ngữ](../../easy/0521-longest-uncommon-subsequence-i/)

### Bài toán hỏi gì

Cho hai chuỗi `a` và `b`. Tìm độ dài của chuỗi dài nhất là dãy con của **đúng một** trong hai chuỗi (là dãy con của chuỗi này nhưng không phải của chuỗi kia). Nếu không có, trả về -1.

### Cách nghĩ

- **Vét cạn:** liệt kê mọi dãy con của `a` và `b` (2ⁿ mỗi chuỗi), kiểm tra từng cái. Quá đắt và hoàn toàn không cần thiết.
- **Câu hỏi mở khóa:** *"Ứng viên dài nhất có thể là gì?"* Dãy con dài nhất của một chuỗi là **chính chuỗi đó**. Vậy chỉ cần xét hai ứng viên: cả `a` và cả `b`.
- Phân tích trường hợp:
  - `a == b`: mọi dãy con của chuỗi này cũng là dãy con của chuỗi kia, nên không có đáp án: -1.
  - Độ dài khác nhau: chuỗi dài hơn không thể nằm gọn trong chuỗi ngắn hơn, nên nó là đáp án.
  - Cùng độ dài nhưng khác nhau: một dãy con có cùng độ dài với chuỗi chứa nó thì phải bằng chính chuỗi đó, mà hai chuỗi khác nhau, nên chuỗi nào cũng là đáp án.
- Gộp lại: `a == b` thì -1, ngược lại là `max(len(a), len(b))`.
- Đây là bài "đánh đố": thoạt nhìn giống DP về dãy con, nhưng **suy luận** đúng thì chỉ còn một dòng.

### Kiến thức cần có trước

- Định nghĩa dãy con (xóa bớt ký tự, giữ thứ tự).
- Thói quen phân tích trường hợp trước khi viết thuật toán.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Hai chuỗi a, b"] --> Q{"a == b?"}
    Q -- "Có" --> N(["-1: mọi dãy con đều chung"])
    Q -- "Không" --> L{"Độ dài khác nhau?"}
    L -- "Có" --> M(["Chuỗi dài hơn không nằm trong chuỗi ngắn"])
    L -- "Không" --> E(["Cùng độ dài, khác nhau:<br/>không chuỗi nào chứa chuỗi kia"])
    M --> R["Đáp án = max(len(a), len(b))"]
    E --> R
```

### Các bước giải

1. Nếu `a == b`, trả về -1.
2. Ngược lại trả về `max(len(a), len(b))`.

### Độ phức tạp

- **Thời gian:** O(n) cho phép so sánh hai chuỗi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi lao vào DP, hãy hỏi **"ứng viên tốt nhất có thể trông như thế nào?"**. Nhiều khi chỉ có vài ứng viên.
- Lập luận "dãy con dài bằng chuỗi gốc thì là chính chuỗi gốc" sẽ được dùng lại ở phiên bản nhiều chuỗi.
- Đừng để tên bài (dãy con dài nhất) dẫn mình đến lời giải phức tạp hơn mức cần.

### Bài nâng cao gợi ý

- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522): cùng ý tưởng nhưng với nhiều chuỗi, cần kiểm tra dãy con thật sự.
- [392. Is Subsequence](02-hai-con-tro.md#p0392): kiểm tra dãy con bằng hai con trỏ, công cụ cho bài II.
- [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143): bài "dãy con chung" thật sự cần DP.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0537"></a>537. Complex Number Multiplication

**Độ khó:** Trung bình · **Tag:** Math, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/complex-number-multiplication/) · [Lời giải 4 ngôn ngữ](../../medium/0537-complex-number-multiplication/)

### Bài toán hỏi gì

Hai số phức được cho dưới dạng chuỗi `"a+bi"` (phần thực và phần ảo đều là số nguyên, có thể âm, phần ảo âm được viết kiểu `"+-"`). Trả về tích của chúng, cũng dưới dạng chuỗi như vậy.

### Cách nghĩ

- Phần toán chỉ có một dòng: khai triển `(a + bi)(c + di) = ac + adi + bci + bd·i²`, và vì `i² = -1` nên kết quả là `(ac - bd) + (ad + bc)i`.
- **Cái khó nằm ở chuỗi**, không ở toán. Câu hỏi đúng là: *tách phần thực và phần ảo ở đâu cho an toàn?*
- Dấu `-` có thể đứng đầu chuỗi (phần thực âm) hoặc ngay sau `+` (phần ảo âm), nên không thể tách theo dấu `-`. Nhưng dấu `+` **chỉ xuất hiện đúng một lần**, làm dấu nối giữa hai phần. Tách tại dấu `+` đầu tiên là luôn đúng; phần sau bỏ ký tự `i` cuối là phần ảo.
- Khi in kết quả, đề yêu cầu luôn có `+` kể cả khi phần ảo âm (`"0+-2i"`). Mẫu `"{thực}+{ảo}i"` tự cho đúng định dạng, không cần xử lý riêng.
- Đây là bài "mô phỏng": hiểu đúng định dạng vào/ra quan trọng hơn mọi thuật toán.

### Kiến thức cần có trước

- Số phức và quy tắc `i² = -1`.
- Thao tác chuỗi cơ bản: tìm vị trí ký tự, cắt chuỗi, chuyển chuỗi thành số (kể cả số âm).

### Ý tưởng và sơ đồ

Luồng xử lý cho `"1+-1i" × "1+-1i"`:

```mermaid
flowchart LR
    S1["'1+-1i'"] --> P1["Tách tại '+' đầu tiên<br/>a = 1, b = -1"]
    S2["'1+-1i'"] --> P2["Tách tại '+' đầu tiên<br/>c = 1, d = -1"]
    P1 --> M["thực = ac - bd = 1 - 1 = 0<br/>ảo = ad + bc = -1 - 1 = -2"]
    P2 --> M
    M --> R(["'0+-2i'"])
```

Cách tách một chuỗi:

```mermaid
flowchart TD
    A["Chuỗi 'a+bi'"] --> B["Tìm vị trí p của '+' đầu tiên"]
    B --> C["Phần thực = chuỗi[0 .. p-1]<br/>có thể có '-' ở đầu"]
    B --> D["Phần ảo = chuỗi[p+1 .. trước 'i']<br/>có thể có '-' ở đầu"]
```

### Các bước giải

1. Với mỗi chuỗi, tìm dấu `+` đầu tiên; đổi phần trước nó thành `a` (hoặc `c`), phần giữa nó và ký tự `i` cuối thành `b` (hoặc `d`).
2. Tính `ac - bd` và `ad + bc`.
3. Ghép thành chuỗi `"{thực}+{ảo}i"`.

### Độ phức tạp

- **Thời gian:** O(L), với L là độ dài hai chuỗi đầu vào.
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- Trong bài phân tích chuỗi, hãy tìm **ký tự phân cách duy nhất** (ở đây là `+`) thay vì cố đoán theo ký tự có thể xuất hiện nhiều vị trí (`-`).
- Đọc kỹ định dạng đầu ra: `"0+-2i"` trông lạ nhưng là yêu cầu bắt buộc.
- Công thức nhân số phức `(ac - bd) + (ad + bc)i` cũng là cơ sở của các phép quay điểm trong hình học tọa độ.

### Bài nâng cao gợi ý

- [43. Multiply Strings](#p0043): nhân hai số lớn dạng chuỗi, phần "toán" phức tạp hơn nhiều.
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592): phân tích chuỗi phân số có dấu rồi cộng dồn.
- [640. Solve the Equation](#p0640): phân tích biểu thức tuyến tính có dấu, gom hệ số.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Math, Simulation, String)
- [67. Add Binary](#p0067) (Math, Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Math, Simulation, String)
- [415. Add Strings](#p0415) (Math, Simulation, String)
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592) (Math, Simulation, String)
- [640. Solve the Equation](#p0640) (Math, Simulation, String)

---

## <a id="p0551"></a>551. Student Attendance Record I

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/student-attendance-record-i/) · [Lời giải 4 ngôn ngữ](../../easy/0551-student-attendance-record-i/)

### Bài toán hỏi gì

Bảng điểm danh là chuỗi gồm `A` (vắng), `L` (muộn) và `P` (có mặt). Học sinh được khen nếu tổng số `A` ít hơn 2 và không bao giờ có từ 3 chữ `L` liên tiếp trở lên. Trả về học sinh có được khen hay không.

### Cách nghĩ

- Hai điều kiện có bản chất khác nhau: một là **đếm toàn cục** (tổng số `A`), một là **đếm cục bộ liên tiếp** (độ dài dải `L` hiện tại).
- Cả hai đều kiểm tra được trong **một lượt duyệt** với hai bộ đếm:
  - `absences` chỉ tăng, không bao giờ về 0;
  - `lateStreak` tăng khi gặp `L` và **về 0** khi gặp ký tự khác, vì dải liên tiếp đã bị cắt.
- Ngay khi một điều kiện bị vi phạm, kết luận được luôn, không cần đọc tiếp (dừng sớm).
- Cách viết một dòng cũng đúng: `s.count('A') < 2 and 'LLL' not in s`. Nhưng mô hình "bộ đếm + đặt lại" mới là thứ dùng lại được ở bài khó hơn.

### Kiến thức cần có trước

- Duyệt chuỗi từng ký tự.
- Mẫu đếm dải liên tiếp (tăng khi khớp, đặt lại khi không khớp).

### Ý tưởng và sơ đồ

Duyệt `"PPALLL"`:

```mermaid
flowchart LR
    A["P P<br/>A = 0, L liên tiếp = 0"] --> B["A<br/>A = 1, L = 0"]
    B --> C["L L<br/>A = 1, L = 2"]
    C --> D["L<br/>L = 3 → vi phạm"]
    D --> R(["false"])
```

Xử lý một ký tự:

```mermaid
flowchart TD
    X["Ký tự ch"] --> QA{"ch = 'A'?"}
    QA -- "Có" --> IA["absences += 1"] --> CA{"absences >= 2?"}
    CA -- "Có" --> F(["false"])
    CA -- "Không" --> RS["lateStreak = 0"]
    QA -- "Không" --> QL{"ch = 'L'?"}
    QL -- "Có" --> IL["lateStreak += 1"] --> CL{"lateStreak >= 3?"}
    CL -- "Có" --> F
    QL -- "Không" --> RS
```

### Các bước giải

1. `absences = 0`, `lateStreak = 0`.
2. Với mỗi ký tự: gặp `A` thì tăng `absences`; gặp `L` thì tăng `lateStreak`, gặp ký tự khác thì đặt `lateStreak = 0`.
3. Trả `false` ngay khi `absences >= 2` hoặc `lateStreak >= 3`; hết chuỗi thì trả `true`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Phân biệt điều kiện **toàn cục** (đếm tổng) và **liên tiếp** (đếm dải, cần đặt lại).
- Dừng sớm khi đã có kết luận là thói quen tốt với bài kiểm tra điều kiện.
- Bộ đếm trạng thái nhỏ (số `A`, độ dài dải `L`) chính là các "trạng thái" sẽ dùng trong phiên bản đếm số chuỗi hợp lệ bằng DP.

### Bài nâng cao gợi ý

- [552. Student Attendance Record II](10-quy-hoach-dong.md#p0552): đếm số chuỗi độ dài n được khen, DP với đúng hai bộ đếm trạng thái của bài này.
- [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485): mẫu đếm dải liên tiếp và đặt lại.
- [1446. Consecutive Characters](#p1446): độ dài dải ký tự giống nhau dài nhất.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0591"></a>591. Tag Validator

**Độ khó:** Khó · **Tag:** String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/tag-validator/) · [Lời giải 4 ngôn ngữ](../../hard/0591-tag-validator/)

### Bài toán hỏi gì

Kiểm tra một đoạn mã có hợp lệ theo một ngữ pháp kiểu XML thu nhỏ hay không: toàn bộ đoạn mã phải nằm trong **một** thẻ đóng mở đầy đủ; tên thẻ gồm 1 tới 9 chữ cái in hoa; các thẻ phải lồng nhau đúng thứ tự; vùng `CDATA` chứa văn bản thô không được phân tích; và một dấu `<` không mở ra thẻ hay `CDATA` hợp lệ nào thì làm đoạn mã sai.

### Cách nghĩ

- **Bản chất:** bỏ hết các luật phụ đi thì đây là bài **dấu ngoặc khớp nhau** ([20. Valid Parentheses](07-ngan-xep.md#p0020)), chỉ là "ngoặc" có tên. Ngăn xếp lưu tên các thẻ đang mở; gặp thẻ đóng thì so với đỉnh.
- Cái khó của bài Hard này không nằm ở thuật toán mà ở **thứ tự xét các trường hợp**. Tại mỗi vị trí, hỏi "ở đây bắt đầu cái gì?" và thử mẫu **cụ thể nhất trước**:
  1. `<![CDATA[`: phải thử trước vì nó cũng bắt đầu bằng `<`.
  2. `</`: thẻ đóng.
  3. `<`: thẻ mở.
  4. còn lại: ký tự văn bản thường.
- **Một thẻ bao ngoài duy nhất:** mã như `<A></A><B></B>` có các thẻ khớp nhau nhưng vẫn sai. Ta bắt điều này bằng một kiểm tra đơn giản: nếu sau vị trí 0 mà ngăn xếp đã rỗng thì đã ra khỏi thẻ ngoài cùng, không được có gì thêm. Kiểm tra này cũng loại luôn văn bản hay `CDATA` đứng ở đầu.
- `CDATA` được nhảy qua nguyên khối: tìm `]]>` đầu tiên sau nó. Bên trong có `<`, `</A>` hay gì cũng không ảnh hưởng.
- Một dấu `<` lạc (không theo sau bởi tên hợp lệ và `>`) sẽ rơi vào trường hợp 3 và bị bắt bởi phép kiểm tra tên, nên không cần luật riêng.

### Kiến thức cần có trước

- Ngăn xếp cho bài khớp ngoặc: [20. Valid Parentheses](07-ngan-xep.md#p0020).
- Thao tác chuỗi: kiểm tra tiền tố tại vị trí `i`, tìm chuỗi con từ một vị trí.

### Ý tưởng và sơ đồ

Bộ phân tích là một vòng lặp, mỗi vòng quyết định "ở `i` bắt đầu cái gì":

```mermaid
flowchart TD
    S["Vị trí i"] --> G{"i lớn hơn 0 và<br/>ngăn xếp rỗng?"}
    G -- "Có" --> F(["false: ngoài thẻ bao"])
    G -- "Không" --> C{"Bắt đầu bằng CDATA?"}
    C -- "Có" --> C1["Cần có thẻ đang mở<br/>nhảy tới sau dấu đóng CDATA"]
    C -- "Không" --> E{"Bắt đầu bằng dấu mở thẻ đóng?"}
    E -- "Có" --> E1["Tên phải bằng đỉnh ngăn xếp<br/>pop"]
    E -- "Không" --> O{"Ký tự là dấu nhỏ hơn?"}
    O -- "Có" --> O1["Tên 1..9 chữ in hoa<br/>push"]
    O -- "Không" --> T1["Cần có thẻ đang mở<br/>i += 1"]
    C1 --> S
    E1 --> S
    O1 --> S
    T1 --> S
```

Lần theo ngăn xếp với mã `<A><B></B></A>`:

```mermaid
sequenceDiagram
    participant P as Bộ phân tích
    participant K as Ngăn xếp
    P->>K: thẻ mở A: push A
    P->>K: thẻ mở B: push B
    P->>K: thẻ đóng B: đỉnh là B, pop
    P->>K: thẻ đóng A: đỉnh là A, pop
    Note over P,K: Hết chuỗi, ngăn xếp rỗng: hợp lệ
```

### Các bước giải

1. `i = 0`, ngăn xếp rỗng.
2. Trong khi `i < n`: nếu `i > 0` và ngăn xếp rỗng thì trả về `false`.
3. Nếu tại `i` là `<![CDATA[`: cần ngăn xếp khác rỗng; tìm `]]>` phía sau, không có thì `false`; nhảy qua.
4. Nếu là `</`: đọc tên tới `>` kế tiếp; tên phải bằng đỉnh ngăn xếp; pop.
5. Nếu là `<`: đọc tên tới `>` kế tiếp; tên phải dài 1..9 và chỉ gồm `A`-`Z`; push.
6. Ngược lại: cần ngăn xếp khác rỗng; `i += 1`.
7. Hết chuỗi: hợp lệ khi chuỗi khác rỗng và ngăn xếp rỗng.

### Độ phức tạp

- **Thời gian:** O(n): mỗi lần tìm `>` hay `]]>` bắt đầu từ vị trí hiện tại và con trỏ nhảy qua đoạn vừa tìm.
- **Bộ nhớ:** O(n) cho ngăn xếp tên thẻ.

### Sau bài này bạn nên biết

- Bài "đặc tả dài" thường có lõi đơn giản; tách lõi (khớp ngoặc) khỏi các luật bề mặt.
- Khi phân tích cú pháp, **thử mẫu dài/cụ thể trước mẫu ngắn/chung** nếu chúng có chung tiền tố.
- Một bất biến gọn (ngăn xếp rỗng sau vị trí 0 là sai) có thể thay cho nhiều luật rời rạc.
- Test các ca biên: tên 9 và 10 ký tự, chữ thường, `<` lạc, `CDATA` không đóng, văn bản sau thẻ ngoài cùng.

### Bài nâng cao gợi ý

- [20. Valid Parentheses](07-ngan-xep.md#p0020): khớp ngoặc, lõi của bài này.
- [71. Simplify Path](07-ngan-xep.md#p0071): phân tích đường dẫn bằng ngăn xếp, cũng là bài "đọc từng token".
- [394. Decode String](07-ngan-xep.md#p0394): phân tích cấu trúc lồng nhau bằng ngăn xếp.
- [385. Mini Parser](07-ngan-xep.md#p0385): tự viết bộ phân tích cho một ngữ pháp lồng nhau nhỏ.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Stack, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Stack, String)
- [71. Simplify Path](07-ngan-xep.md#p0071) (Stack, String)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Stack, String)
- [227. Basic Calculator II](07-ngan-xep.md#p0227) (Stack, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Stack, String)

---

## <a id="p0606"></a>606. Construct String from Binary Tree

**Độ khó:** Trung bình · **Tag:** String, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-string-from-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0606-construct-string-from-binary-tree/)

### Bài toán hỏi gì

Chuyển một cây nhị phân thành chuỗi theo thứ tự tiền thứ tự (preorder): mỗi cây con được bọc trong một cặp ngoặc tròn, và bỏ đi mọi cặp ngoặc rỗng không cần thiết, miễn là từ chuỗi vẫn dựng lại được đúng cây.

### Cách nghĩ

- **Phần dễ:** tiền thứ tự cho ngay khuôn `giá_trị(trái)(phải)`. Viết đệ quy là xong.
- **Phần cần suy nghĩ:** cặp ngoặc rỗng nào bỏ được? Hãy đặt mình vào vị trí người **đọc lại** chuỗi. Sau một giá trị, người đọc gặp 0, 1 hoặc 2 nhóm ngoặc.
  - Không nhóm nào: nút lá. Vậy lá không cần ngoặc.
  - Một nhóm: người đọc mặc định hiểu đó là **con trái**. Vậy thiếu con phải thì bỏ luôn, không mơ hồ.
  - Nếu thiếu con trái nhưng có con phải mà ta bỏ `()`, người đọc sẽ tưởng con phải là con trái. Vì thế đây là **trường hợp duy nhất** phải giữ `()` rỗng.
- Bài học: khi thiết kế một định dạng tuần tự hóa (serialization), hãy kiểm tra tính **giải mã được duy nhất** từ góc nhìn của bộ đọc.

### Kiến thức cần có trước

- Duyệt cây theo tiền thứ tự (đệ quy).
- Xây chuỗi hiệu quả: gom vào danh sách / `StringBuilder` rồi nối một lần, tránh nối chuỗi liên tục tốn O(n²).

### Ý tưởng và sơ đồ

Quy tắc quyết định cho mỗi nút:

```mermaid
flowchart TD
    N["Ghi giá trị nút"] --> L{"Là lá?"}
    L -- "Có" --> X(["Xong, không ngoặc"])
    L -- "Không" --> A["Ghi '(' + cây trái + ')'<br/>(giữ cả khi trái rỗng)"]
    A --> R{"Có con phải?"}
    R -- "Có" --> B["Ghi '(' + cây phải + ')'"]
    R -- "Không" --> X
    B --> X
```

Hai ví dụ cho thấy sự khác biệt:

```mermaid
flowchart LR
    subgraph T1["Cây [1,2,3,4]"]
      A1["1"] --> B1["2"]
      A1 --> C1["3"]
      B1 --> D1["4 (con trái)"]
    end
    subgraph T2["Cây [1,2,3,null,4]"]
      A2["1"] --> B2["2"]
      A2 --> C2["3"]
      B2 --> D2["4 (con phải)"]
    end
    T1 --> S1(["1(2(4))(3)"])
    T2 --> S2(["1(2()(4))(3)"])
```

Ở cây thứ hai, nút 2 không có con trái nên phải ghi `()` trước `(4)` để giữ 4 ở bên phải.

### Các bước giải

1. Nếu cây rỗng, trả về chuỗi rỗng.
2. Hàm đệ quy `build(node)`: ghi giá trị; nếu là lá thì dừng.
3. Ghi `(`, gọi `build` cho con trái nếu có, ghi `)`.
4. Nếu có con phải: ghi `(`, gọi `build` cho con phải, ghi `)`.
5. Nối các mảnh lại thành kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được ghi một lần, mỗi nút sinh tối đa 4 ký tự ngoặc.
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy (h là chiều cao cây), cộng O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Tuần tự hóa cây = duyệt cây + quy ước đánh dấu chỗ trống. Câu hỏi luôn là: thông tin nào **bắt buộc** để giải mã duy nhất?
- Số âm vẫn ổn vì dấu `-` không trùng với ký tự ngoặc.
- Gom mảnh rồi nối một lần là thói quen tốt cho mọi bài sinh chuỗi lớn.

### Bài nâng cao gợi ý

- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297): tự thiết kế cả bộ mã hóa lẫn bộ giải mã.
- [331. Verify Preorder Serialization of a Binary Tree](#p0331): kiểm tra một chuỗi tiền thứ tự có hợp lệ không mà không dựng cây.
- [652. Find Duplicate Subtrees](13-cay-nhi-phan.md#p0652): dùng chuỗi tuần tự hóa của cây con làm khóa băm để tìm cây con trùng.

### Bài liên quan (cùng tag)

- [257. Binary Tree Paths](13-cay-nhi-phan.md#p0257) (Binary Tree, Depth-First Search, String, Tree)
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Binary Tree, Depth-First Search, String, Tree)
- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449) (Binary Tree, Depth-First Search, String, Tree)
- [988. Smallest String Starting From Leaf](13-cay-nhi-phan.md#p0988) (Binary Tree, Depth-First Search, String, Tree)
- [1028. Recover a Tree From Preorder Traversal](13-cay-nhi-phan.md#p1028) (Binary Tree, Depth-First Search, String, Tree)
- [2096. Step-By-Step Directions From a Binary Tree Node to Another](13-cay-nhi-phan.md#p2096) (Binary Tree, Depth-First Search, String, Tree)

---

## <a id="p0640"></a>640. Solve the Equation

**Độ khó:** Trung bình · **Tag:** Math, String, Simulation, Linear Algebra · [Đề bài trên LeetCode](https://leetcode.com/problems/solve-the-equation/) · [Lời giải 4 ngôn ngữ](../../medium/0640-solve-the-equation/)

### Bài toán hỏi gì

Cho một phương trình bậc nhất ẩn `x` viết dưới dạng chuỗi (gồm số nguyên, hạng tử `x`, dấu `+`, `-` và một dấu `=`). Trả về `x=<giá trị>` nếu có nghiệm nguyên duy nhất, `Infinite solutions` nếu mọi `x` đều thỏa, `No solution` nếu không có nghiệm.

### Cách nghĩ

- Đây là bài **phân tích chuỗi** khoác áo toán. Phần toán rất đơn giản; phần khó là đọc đúng các hạng tử như `x`, `-x`, `0x`, `12x`, `-3`.
- **Quan sát:** mỗi vế của phương trình bậc nhất, dù dài đến đâu, đều rút gọn được thành `a·x + b`. Vậy chỉ cần một hàm đọc một vế và trả về cặp (hệ số của `x`, hằng số).
- Chuyển vế: `a₁·x + b₁ = a₂·x + b₂` tương đương `(a₁ - a₂)·x = b₂ - b₁`, đặt là `A·x = B`. Ba trường hợp:
  - `A ≠ 0`: nghiệm duy nhất `B / A` (đề bảo đảm là số nguyên).
  - `A = 0` và `B = 0`: vô số nghiệm.
  - `A = 0` và `B ≠ 0`: vô nghiệm.
- **Cách đọc một vế:** mỗi hạng tử có dạng `[dấu][chữ số][x]`. Đọc dấu (nếu có), đọc dãy chữ số, rồi xem ký tự kế tiếp có phải `x` không. Bẫy: `x` không có chữ số nghĩa là hệ số 1, còn `0x` là hệ số 0 (không được coi chuỗi số rỗng và số 0 là một).

### Kiến thức cần có trước

- Duyệt chuỗi bằng chỉ số và đọc số nhiều chữ số, như [8. String to Integer (atoi)](#p0008).
- Giải phương trình bậc nhất và biện luận theo hệ số.

### Ý tưởng và sơ đồ

Ví dụ `x+5-3+x=6+x-2`:

```mermaid
flowchart LR
    E["x+5-3+x = 6+x-2"] --> L["Vế trái: 2x + 2"]
    E --> R["Vế phải: 1x + 4"]
    L --> AB["A = 2 - 1 = 1<br/>B = 4 - 2 = 2"]
    R --> AB
    AB --> OUT(["x=2"])
```

Máy trạng thái đọc một hạng tử:

```mermaid
flowchart TD
    S["Vị trí i"] --> SG{"Ký tự là + hoặc -?"}
    SG -- "Có" --> SG1["Ghi dấu, i++"]
    SG -- "Không" --> SG2["Dấu +"]
    SG1 --> D["Đọc hết các chữ số"]
    SG2 --> D
    D --> X{"Ký tự tiếp theo là x?"}
    X -- "Có" --> CX["hệ số += dấu · (số, hoặc 1 nếu không có chữ số)"]
    X -- "Không" --> CC["hằng số += dấu · số"]
    CX --> S
    CC --> S
```

### Các bước giải

1. Tách chuỗi tại dấu `=` thành vế trái và vế phải.
2. Đọc mỗi vế thành `(a, b)` theo máy trạng thái trên.
3. Tính `A = a_trái - a_phải`, `B = b_phải - b_trái`.
4. Biện luận ba trường hợp và trả về chuỗi tương ứng.

### Độ phức tạp

- **Thời gian:** O(n), duyệt chuỗi một lần.
- **Bộ nhớ:** O(1) ngoài hai chuỗi con sau khi tách.

### Sau bài này bạn nên biết

- Với bài phân tích biểu thức, hãy **chuẩn hóa** sớm: rút mỗi phần về một dạng nhỏ gọn (ở đây là cặp `(a, b)`), rồi xử lý toán trên dạng đó.
- Phân biệt "không có chữ số" với "chữ số 0" là lỗi kinh điển khi đọc hệ số.
- Kiểm thử các trường hợp biên: `x=x`, `0x=0`, `-x=-1`, hằng số chỉ ở một vế.

### Bài nâng cao gợi ý

- [224. Basic Calculator](07-ngan-xep.md#p0224): phân tích biểu thức có ngoặc và dấu, cần ngăn xếp.
- [227. Basic Calculator II](07-ngan-xep.md#p0227): thêm nhân chia và thứ tự ưu tiên toán tử.
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592): cùng kỹ thuật đọc từng hạng tử có dấu, nhưng với phân số.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Math, Simulation, String)
- [67. Add Binary](#p0067) (Math, Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Math, Simulation, String)
- [415. Add Strings](#p0415) (Math, Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Math, Simulation, String)
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592) (Math, Simulation, String)

---

## <a id="p0657"></a>657. Robot Return to Origin

**Độ khó:** Dễ · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/robot-return-to-origin/) · [Lời giải 4 ngôn ngữ](../../easy/0657-robot-return-to-origin/)

### Bài toán hỏi gì

Một robot xuất phát ở gốc toạ độ và đi theo một chuỗi lệnh lên, xuống, trái, phải (mỗi lệnh một bước). Hỏi cuối cùng robot có quay về đúng điểm xuất phát không.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng bước, ghi lại toạ độ. Cách này đã là O(n) và hoàn toàn ổn.
- **Quan sát:** **thứ tự** các lệnh không quan trọng, chỉ **độ dời tổng** mới quan trọng. Mỗi `U` triệt tiêu một `D`, mỗi `R` triệt tiêu một `L`.
- Vì vậy chỉ cần hai biến đếm `x`, `y` (hoặc đếm số lần mỗi ký tự): về gốc khi và chỉ khi `#U = #D` và `#L = #R`.
- Bài học tư duy: trước khi mô phỏng, hãy hỏi "kết quả phụ thuộc vào **cái gì**?" Ở đây nó chỉ phụ thuộc số lượng từng loại lệnh, nên ta có thể bỏ qua đường đi chi tiết.

### Kiến thức cần có trước

- Duyệt chuỗi ký tự.
- Hệ toạ độ hai chiều, vectơ dịch chuyển.

### Ý tưởng và sơ đồ

Chuỗi `"RRDDLLUU"`, theo dõi `(x, y)`:

```mermaid
flowchart LR
    S["(0, 0)"] --> A["RR → (2, 0)"]
    A --> B["DD → (2, -2)"]
    B --> C["LL → (0, -2)"]
    C --> D["UU → (0, 0)"]
    D --> R(["Về gốc: đúng"])
```

Xử lý mỗi lệnh:

```mermaid
flowchart TD
    M["Lệnh m"] --> Q{"m là gì?"}
    Q -- "U" --> U["y = y + 1"]
    Q -- "D" --> D["y = y - 1"]
    Q -- "R" --> R["x = x + 1"]
    Q -- "L" --> L["x = x - 1"]
```

Cuối cùng kiểm tra `x == 0` và `y == 0`.

### Các bước giải

1. Khởi tạo `x = 0`, `y = 0`.
2. Duyệt từng lệnh, cập nhật `x` hoặc `y`.
3. Trả về `x == 0 && y == 0`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt qua chuỗi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhiều bài mô phỏng chỉ cần **trạng thái cuối**, và trạng thái cuối nhiều khi là tổng các bước, không phụ thuộc thứ tự (tính giao hoán).
- Đếm tần suất là một cách nén thông tin: từ cả chuỗi chỉ cần 4 con số.
- Mẹo nhanh: chuỗi có độ dài lẻ thì chắc chắn không về gốc được (mỗi lần về cần số bước chẵn).

### Bài nâng cao gợi ý

- [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874): robot có hướng quay và vật cản, phải mô phỏng thật.
- [1041. Robot Bounded In Circle](12-ma-tran-khoang-mo-phong.md#p1041): lặp lại chuỗi lệnh vô hạn lần, hỏi robot có bị giới hạn trong một vòng tròn không.
- [1496. Path Crossing](01-mang-va-bang-bam.md#p1496): hỏi đường đi có đi qua một điểm hai lần không, khi đó thứ tự lại quan trọng.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Simulation, String)
- [67. Add Binary](#p0067) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Simulation, String)
- [415. Add Strings](#p0415) (Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Simulation, String)

---

## <a id="p0686"></a>686. Repeated String Match

**Độ khó:** Trung bình · **Tag:** String, String Matching, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/repeated-string-match/) · [Lời giải 4 ngôn ngữ](../../medium/0686-repeated-string-match/)

### Bài toán hỏi gì

Cho hai chuỗi `a` và `b`. Hỏi cần ghép ít nhất bao nhiêu bản sao của `a` nối đuôi nhau để `b` trở thành một chuỗi con của kết quả; nếu không thể thì trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** cứ nối thêm `a` và gọi hàm tìm chuỗi con cho đến khi tìm thấy. Nhưng dừng khi nào để kết luận `-1`? Nếu không có giới hạn, vòng lặp có thể chạy mãi.
- **Câu hỏi then chốt:** nếu `b` xuất hiện trong chuỗi vô hạn `aaaa...` thì nó **bắt đầu ở đâu**? Chuỗi vô hạn tuần hoàn với chu kỳ `|a|`, nên mọi lần xuất hiện bắt đầu ở vị trí `p` đều có bản sao bắt đầu ở `p mod |a|`. Vậy chỉ cần xét các điểm bắt đầu **trong bản sao đầu tiên** của `a`.
- Hệ quả: lần xuất hiện sớm nhất kết thúc trước chỉ số `|a| + |b|`. Chỉ cần tìm trong tiền tố dài `|a| + |b|` của chuỗi vô hạn; không thấy thì chắc chắn `-1`. Đây cũng là lý do lời giải quen thuộc "thử `ceil(|b|/|a|)` và thêm một bản sao" là đủ.
- Lần xuất hiện kết thúc ở chỉ số `i` cần `i / |a| + 1` bản sao (chia lấy phần nguyên). Lần xuất hiện **sớm nhất** cho số bản sao ít nhất.
- **Chọn công cụ tìm kiếm:** hàm tìm chuỗi con có sẵn thường đủ nhanh, nhưng trong trường hợp xấu (như `a = "aaa...ab"`) có thể chậm. **KMP** đảm bảo O(|a| + |b|). Hơn nữa KMP đọc văn bản từng ký tự một, nên ta đọc ký tự thứ `i` là `a[i % |a|]` mà **không cần dựng** chuỗi lặp.

### Kiến thức cần có trước

- Tìm chuỗi con và thuật toán KMP với bảng "tiền tố cũng là hậu tố" ([28. Find the Index of the First Occurrence in a String](#p0028)).
- Phép chia lấy dư để đi vòng trên một chuỗi tuần hoàn.

### Ý tưởng và sơ đồ

Ví dụ `a = "abcd"`, `b = "cdabcdab"`. Chuỗi vô hạn là `abcd|abcd|abcd|...`; `b` bắt đầu ở chỉ số 2 (trong bản sao đầu) và kết thúc ở chỉ số 9.

```mermaid
flowchart LR
    C1["Bản sao 1<br/>chỉ số 0..3<br/>ab[cd]"] --> C2["Bản sao 2<br/>chỉ số 4..7<br/>[abcd]"]
    C2 --> C3["Bản sao 3<br/>chỉ số 8..11<br/>[ab]cd"]
    C3 --> R(["Khớp kết thúc ở i = 9<br/>9 / 4 + 1 = 3 bản sao"])
```

Vòng lặp KMP trên văn bản "ảo":

```mermaid
flowchart TD
    S["i = 0, j = 0"] --> L{"i < |a| + |b|?"}
    L -- "Không" --> NO(["Trả về -1"])
    L -- "Có" --> CH["c = a[i mod |a|]"]
    CH --> FB["Khi j > 0 và c khác b[j]:<br/>j = fail[j - 1]"]
    FB --> EQ{"c == b[j]?"}
    EQ -- "Có" --> INC["j = j + 1"]
    EQ -- "Không" --> FULL
    INC --> FULL{"j == |b|?"}
    FULL -- "Có" --> YES(["Trả về i / |a| + 1"])
    FULL -- "Không" --> NX["i = i + 1"] --> L
```

### Các bước giải

1. Dựng bảng `fail` của `b`: `fail[i]` là độ dài tiền tố dài nhất của `b[0..i]` đồng thời là hậu tố.
2. Duyệt `i` từ 0 đến `|a| + |b| - 1`, ký tự hiện tại là `a[i % |a|]`, cập nhật `j` theo KMP.
3. Khi `j == |b|`, trả về `i // |a| + 1`.
4. Hết vòng mà chưa khớp thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(|a| + |b|): dựng bảng O(|b|), quét văn bản O(|a| + |b|).
- **Bộ nhớ:** O(|b|) cho bảng `fail`, không dựng chuỗi lặp.

### Sau bài này bạn nên biết

- Với cấu trúc **tuần hoàn**, hãy dùng tính tuần hoàn để **giới hạn không gian tìm kiếm** (chỉ xét điểm bắt đầu trong một chu kỳ).
- Thuật toán xử lý văn bản theo luồng như KMP cho phép làm việc với văn bản "ảo" qua phép chia lấy dư, tiết kiệm bộ nhớ.
- Cạm bẫy: chỉ thử đúng `ceil(|b|/|a|)` bản sao là thiếu; `b` có thể bắt đầu giữa bản sao đầu và cần thêm một bản nữa.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](#p0028): bài gốc về tìm chuỗi con, nơi luyện KMP.
- [459. Repeated Substring Pattern](#p0459): kiểm tra chuỗi có phải do một khúc lặp lại tạo thành, cũng dựa vào tính tuần hoàn và bảng KMP.
- [214. Shortest Palindrome](#p0214): dùng bảng tiền tố-hậu tố của KMP trên chuỗi ghép.
- [1044. Longest Duplicate Substring](#p1044): bài khó hơn về chuỗi con lặp lại, dùng băm lăn kết hợp tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [28. Find the Index of the First Occurrence in a String](#p0028) (Boyer–Moore String-Search Algorithm, Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Boyer–Moore String-Search Algorithm, Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [3008. Find Beautiful Indices in the Given Array II](#p3008) (Boyer–Moore String-Search Algorithm, Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [214. Shortest Palindrome](#p0214) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [459. Repeated Substring Pattern](#p0459) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [1392. Longest Happy Prefix](#p1392) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)

---

## <a id="p0709"></a>709. To Lower Case

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/to-lower-case/) · [Lời giải 4 ngôn ngữ](../../easy/0709-to-lower-case/)

### Bài toán hỏi gì

Cho một chuỗi ký tự ASCII in được, trả về chuỗi mới trong đó mọi chữ cái in hoa được đổi thành chữ thường; các ký tự khác giữ nguyên.

### Cách nghĩ

- Cách nhanh nhất là gọi hàm có sẵn (`lower()`, `toLowerCase()`, `ToLower()`). Bài dễ này có giá trị ở chỗ khác: hiểu **ký tự thực chất là số**.
- **Quan sát then chốt:** trong bảng ASCII, `A`..`Z` có mã 65..90 và `a`..`z` có mã 97..122. Hai dãy song song và cách nhau đúng **32**. Vậy một chữ in hoa thành chữ thường chỉ bằng cách cộng 32 vào mã của nó.
- Phải kiểm tra ký tự có nằm trong `A`..`Z` không. Nếu cộng 32 cho mọi ký tự, `@` (64) sẽ thành `` ` `` (96), `[` sẽ thành `{`: sai.
- Thú vị: 32 = 2⁵, nên đổi sang chữ thường cũng là **bật bit thứ 5** (`c | 32`). Đây là lý do bảng ASCII được thiết kế như vậy.

### Kiến thức cần có trước

- Mã ASCII của ký tự: `ord`/`chr` trong Python, `charCodeAt`/`String.fromCharCode` trong JS, ép kiểu `char` ↔ `int` trong C#.
- Chuỗi bất biến (immutable) trong Python, JS, C#: phải tạo chuỗi mới hoặc dùng mảng ký tự.

### Ý tưởng và sơ đồ

Mỗi ký tự đi qua một phép kiểm tra duy nhất:

```mermaid
flowchart TD
    C["ký tự c"] --> Q{"'A' <= c <= 'Z'?<br/>(mã 65 đến 90)"}
    Q -- "Có" --> L["c = c + 32"] --> OUT["ghi vào kết quả"]
    Q -- "Không" --> OUT
```

Ví dụ với `"Hi @Z"`:

```mermaid
flowchart LR
    H["'H' (72)"] -- "+32" --> h["'h' (104)"]
    I["'i' (105)"] -- "giữ nguyên" --> i2["'i'"]
    AT["'@' (64)"] -- "ngoài A..Z, giữ" --> at2["'@'"]
    Z["'Z' (90)"] -- "+32" --> z["'z' (122)"]
```

### Các bước giải

1. Duyệt từng ký tự của chuỗi.
2. Nếu ký tự nằm giữa `A` và `Z`, cộng 32 vào mã của nó.
3. Ghép ký tự (đã đổi hoặc không) vào kết quả và trả về.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Ký tự là số; nhiều bài chuỗi dùng phép trừ `c - 'a'` để biến chữ cái thành chỉ số 0..25 (đếm tần suất bằng mảng 26 ô).
- Luôn kiểm tra **khoảng** trước khi biến đổi mã ký tự, để không làm hỏng ký tự đặc biệt.
- Cộng chuỗi trong vòng lặp có thể tốn O(n²) ở một số ngôn ngữ; dùng mảng ký tự rồi ghép một lần (`join`, `new string(chars)`) là thói quen tốt.
- Ngoài ASCII (tiếng Việt có dấu, tiếng Đức...), đổi hoa/thường phức tạp hơn nhiều; khi đó hãy dùng hàm thư viện.

### Bài nâng cao gợi ý

- [125. Valid Palindrome](02-hai-con-tro.md#p0125): phải chuẩn hóa chữ hoa/thường và bỏ ký tự không phải chữ/số trước khi so sánh.
- [242. Valid Anagram](01-mang-va-bang-bam.md#p0242): dùng `c - 'a'` làm chỉ số mảng đếm.
- [344. Reverse String](02-hai-con-tro.md#p0344): thao tác trên mảng ký tự tại chỗ.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0722"></a>722. Remove Comments

**Độ khó:** Trung bình · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-comments/) · [Lời giải 4 ngôn ngữ](../../medium/0722-remove-comments/)

### Bài toán hỏi gì

Cho mã nguồn C++ dưới dạng danh sách các dòng. Hãy xóa chú thích dòng `//` và chú thích khối `/* ... */` (có thể kéo dài nhiều dòng), rồi trả về các dòng còn lại không rỗng.

### Cách nghĩ

- **Ngây thơ:** dùng tìm-thay thế từng dòng một: tìm `//`, tìm `/*`, cắt chuỗi. Cách này vỡ ngay ở các trường hợp chồng nhau: `//` nằm trong chú thích khối, `/*` nằm sau `//`, hay `/*/` (dấu `*` của `/*` không thể dùng lại để đóng khối).
- **Quan sát then chốt:** ý nghĩa của mỗi ký tự chỉ phụ thuộc vào **một bit trạng thái**: ta đang ở **trong** hay **ngoài** chú thích khối. Đây là một **máy trạng thái hữu hạn** hai trạng thái; quét trái sang phải một lần là đủ.
  - Ngoài khối: gặp `/*` thì vào khối (nhảy 2 ký tự), gặp `//` thì bỏ phần còn lại của dòng, ký tự khác thì giữ lại.
  - Trong khối: chỉ `*/` có ý nghĩa (thoát khối, nhảy 2 ký tự); mọi thứ khác bị bỏ.
- **Bẫy nối dòng:** chú thích khối có thể "nuốt" ký tự xuống dòng, nên phần trước `/*` và phần sau `*/` ở dòng khác **ghép thành một dòng**. Vì vậy bộ đệm chỉ được xả ra kết quả ở cuối dòng nguồn **khi không còn ở trong khối**.
- Ưu tiên theo thứ tự xuất hiện: cái nào bắt đầu trước thì thắng. Quét tuần tự đảm bảo điều đó một cách tự nhiên.

### Kiến thức cần có trước

- Duyệt chuỗi bằng chỉ số, so khớp hai ký tự liên tiếp.
- Ý niệm máy trạng thái ([8. String to Integer (atoi)](#p0008), [65. Valid Number](#p0065) là các bài phân tích chuỗi theo trạng thái).

### Ý tưởng và sơ đồ

Máy trạng thái khi đọc từng ký tự:

```mermaid
stateDiagram-v2
    state "Ngoài khối" as Ngoai
    state "Trong khối" as Trong
    state "Bỏ hết phần còn lại của dòng" as BoDong
    [*] --> Ngoai
    Ngoai --> Trong: gặp /*
    Trong --> Ngoai: gặp */
    Ngoai --> Ngoai: ký tự thường (giữ lại)
    Trong --> Trong: ký tự khác (bỏ)
    Ngoai --> BoDong: gặp //
    BoDong --> Ngoai: sang dòng mới
```

Ví dụ nối dòng với nguồn `["p/*q", "*/", "r"]`:

```mermaid
flowchart LR
    A["Dòng 1: giữ 'p'<br/>gặp /*: vào khối<br/>chưa xả bộ đệm"] --> B["Dòng 2: gặp */<br/>thoát khối<br/>bộ đệm 'p' được xả"]
    B --> C["Dòng 3: giữ 'r'<br/>xả 'r'"]
    C --> R(["Kết quả ['p', 'r']"])
```

Nếu thay bằng `["a/*x", "y*/b"]` thì sau khi thoát khối ta còn đọc thêm `b` trên cùng dòng nên kết quả là một dòng `"ab"`.

### Các bước giải

1. `in_block = False`, bộ đệm rỗng, danh sách kết quả rỗng.
2. Với mỗi dòng, duyệt `i` từ đầu:
   - trong khối: nếu thấy `*/` thì `in_block = False`, `i += 2`; không thì `i += 1`;
   - ngoài khối: `/*` thì vào khối, `i += 2`; `//` thì dừng dòng này; còn lại thêm ký tự vào bộ đệm.
3. Cuối dòng, nếu không trong khối và bộ đệm khác rỗng: đẩy bộ đệm vào kết quả rồi xóa bộ đệm.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(tổng số ký tự), mỗi ký tự được xét một lần.
- **Bộ nhớ:** O(tổng số ký tự) cho kết quả.

### Sau bài này bạn nên biết

- Bài phân tích cú pháp nhỏ thường gọn nhất khi viết thành **máy trạng thái**: liệt kê trạng thái, rồi mỗi trạng thái phản ứng với ký tự nào.
- Luôn tự hỏi: *ký tự này có thể được dùng cho hai vai trò cùng lúc không?* (`/*/` không đóng khối).
- Trạng thái có thể **vượt qua ranh giới dòng**; đừng reset nó khi sang dòng mới.

### Bài nâng cao gợi ý

- [71. Simplify Path](07-ngan-xep.md#p0071): xử lý đường dẫn bằng cách tách và dùng ngăn xếp.
- [591. Tag Validator](#p0591): phân tích cú pháp phức tạp hơn với thẻ lồng nhau và vùng CDATA.
- [65. Valid Number](#p0065): kiểm tra số hợp lệ bằng máy trạng thái.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p0726"></a>726. Number of Atoms

**Độ khó:** Khó · **Tag:** Hash Table, String, Stack, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-atoms/) · [Lời giải 4 ngôn ngữ](../../hard/0726-number-of-atoms/)

### Bài toán hỏi gì

Cho một công thức hóa học gồm tên nguyên tố (một chữ hoa, có thể theo sau bởi chữ thường), số đếm và các cặp ngoặc lồng nhau có hệ số nhân. Trả về chuỗi liệt kê từng nguyên tố theo thứ tự từ điển kèm tổng số nguyên tử, bỏ số 1.

### Cách nghĩ

- **Ngây thơ:** khai triển ngoặc bằng cách lặp lại chuỗi bên trong nhiều lần rồi đếm. Hệ số có thể lớn và lồng nhiều tầng, chuỗi khai triển phình theo cấp số nhân.
- **Quan sát then chốt:** ta không cần chuỗi khai triển, chỉ cần **số đếm**. Một nhóm trong ngoặc tương đương với một **bảng đếm** (nguyên tố → số lượng); hệ số sau `)` chỉ việc **nhân** mọi số trong bảng đó.
- Ngoặc lồng nhau, nhóm trong phải xong trước nhóm ngoài: đúng cấu trúc **ngăn xếp**. Gặp `(` thì đẩy một bảng đếm mới; gặp `)` thì lấy bảng trên đỉnh ra, nhân hệ số, rồi **cộng dồn vào bảng ngay dưới**.
- Phần còn lại là **đọc token** cẩn thận: tên nguyên tố = một chữ hoa + các chữ thường; số đếm có thể nhiều chữ số; thiếu số nghĩa là 1. Hệ số sau `)` đọc bằng cùng hàm.
- Cuối cùng sắp xếp tên theo mã ký tự (H trước He, vì "H" là tiền tố của "He").

### Kiến thức cần có trước

- Ngăn xếp và bài ngoặc hợp lệ ([20. Valid Parentheses](07-ngan-xep.md#p0020)).
- Bảng băm đếm tần suất.
- Đọc số nhiều chữ số khi duyệt chuỗi ([8. String to Integer (atoi)](#p0008)).

### Ý tưởng và sơ đồ

Công thức `Mg(OH)2`:

```mermaid
flowchart LR
    A["Đọc Mg<br/>đáy: Mg 1"] --> B["Gặp (<br/>đẩy bảng mới"]
    B --> C["Đọc O, H<br/>đỉnh: O 1, H 1"]
    C --> D["Gặp ) và hệ số 2<br/>nhân: O 2, H 2"]
    D --> E["Cộng vào đáy<br/>Mg 1, O 2, H 2"]
    E --> R(["Sắp xếp: H2MgO2"])
```

Cách xử lý từng loại ký tự:

```mermaid
flowchart TD
    X["Ký tự hiện tại"] --> Q{"Loại?"}
    Q -- "(" --> P["Đẩy bảng đếm rỗng"]
    Q -- ")" --> C["Đọc hệ số m (mặc định 1)<br/>lấy bảng đỉnh ra<br/>cộng count · m vào bảng dưới"]
    Q -- "Chữ hoa" --> N["Đọc tên + số đếm<br/>cộng vào bảng đỉnh"]
    P --> X
    C --> X
    N --> X
```

### Các bước giải

1. Ngăn xếp ban đầu chứa một bảng đếm rỗng.
2. Duyệt chuỗi:
   - `(`: đẩy bảng mới.
   - `)`: đọc hệ số, lấy bảng đỉnh ra, cộng từng mục nhân hệ số vào bảng mới trên đỉnh.
   - chữ hoa: đọc tên nguyên tố và số đếm, cộng vào bảng đỉnh.
3. Lấy bảng còn lại, sắp xếp tên theo mã ký tự, ghép tên với số đếm (bỏ số 1).

### Độ phức tạp

- **Thời gian:** O(n · d + m log m), d là độ sâu lồng ngoặc, m số nguyên tố khác nhau: mỗi lần đóng ngoặc gộp một bảng không quá m mục.
- **Bộ nhớ:** O(n) cho ngăn xếp các bảng.

### Sau bài này bạn nên biết

- Với cấu trúc lồng nhau, ngăn xếp có thể chứa **cả một trạng thái** (ở đây là bảng đếm), không chỉ ký tự.
- **Tránh khai triển**: làm việc với dạng nén (số đếm, hệ số) thay vì sinh ra chuỗi thật.
- Tách riêng hàm đọc số dùng chung cho số đếm sau nguyên tố và hệ số sau `)`.
- Thứ tự sắp xếp chuỗi phải là thứ tự mã ký tự; trong C# dùng `StringComparer.Ordinal`.

### Bài nâng cao gợi ý

- [394. Decode String](07-ngan-xep.md#p0394): ngăn xếp với hệ số lặp, nhưng phải sinh chuỗi thật.
- [224. Basic Calculator](07-ngan-xep.md#p0224): ngăn xếp xử lý ngoặc và dấu trong biểu thức.
- [736. Parse Lisp Expression](#p0736): phân tích biểu thức lồng nhau có thêm phạm vi biến.
- [385. Mini Parser](07-ngan-xep.md#p0385): dựng cấu trúc lồng từ chuỗi bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [1096. Brace Expansion II](09-quay-lui.md#p1096) (Hash Table, Sorting, Stack, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, Sorting, String)
- [242. Valid Anagram](01-mang-va-bang-bam.md#p0242) (Hash Table, Sorting, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Hash Table, Sorting, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Hash Table, Sorting, String)

---

## <a id="p0736"></a>736. Parse Lisp Expression

**Độ khó:** Khó · **Tag:** Hash Table, String, Stack, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/parse-lisp-expression/) · [Lời giải 4 ngôn ngữ](../../hard/0736-parse-lisp-expression/)

### Bài toán hỏi gì

Tính giá trị một biểu thức viết theo kiểu Lisp gồm số nguyên, biến và ba dạng: `add` (cộng hai biểu thức), `mult` (nhân hai biểu thức) và `let` (gán lần lượt các biến rồi tính biểu thức cuối). Biến trong `let` bên trong che biến cùng tên ở ngoài, và hết `let` thì phạm vi đó biến mất.

### Cách nghĩ

- Văn phạm này **đệ quy**: một biểu thức là một số, một biến, hoặc một cặp ngoặc chứa từ khóa và các **biểu thức con**. Cách tự nhiên nhất là viết **bộ phân tích đệ quy xuống** (recursive descent): mỗi lần gặp `(` thì gọi hàm đệ quy, hàm trả về giá trị và vị trí đọc tiến lên ngay sau `)` tương ứng.
- Đánh giá **ngay khi đọc** (không dựng cây cú pháp) là đủ, vì mỗi biểu thức chỉ được tính một lần.
- **Phạm vi biến:** `let` lồng nhau đúng kiểu vào sau ra trước, nên dùng **ngăn xếp các bảng băm**: vào `let` thì đẩy một bảng mới; phép gán ghi vào bảng trên đỉnh; tra biến thì tìm từ đỉnh xuống đáy (bảng trong cùng thắng); ra khỏi `let` thì bỏ bảng.
- **Chỗ dễ sai:** trong `let`, làm sao phân biệt "tên biến sắp được gán" với "biểu thức cuối cùng là một biến"? Đọc token tên; nếu ngay sau nó là `)` thì đó là biểu thức cuối, lùi vị trí về đầu token và tính nó như một biểu thức. Nếu sau nó là dấu cách thì là phép gán. Biểu thức cuối là số hoặc ngoặc thì không bắt đầu bằng chữ thường nên tự thoát vòng.
- Phép gán dùng giá trị **tại thời điểm gán**, kể cả khi vế phải nhắc tới chính biến đó (`x (add x 1)` đọc `x` cũ).

### Kiến thức cần có trước

- Đệ quy và ngăn xếp ([20. Valid Parentheses](07-ngan-xep.md#p0020), [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150)).
- Phân tích chuỗi theo token, đọc số âm.
- Phạm vi biến (scope) và hiện tượng che tên (shadowing).

### Ý tưởng và sơ đồ

Biểu thức `(let x 2 (mult x (let x 3 y 4 (add x y))))`:

```mermaid
flowchart TD
    L1["let: phạm vi 1<br/>x = 2"] --> M["mult x (...)"]
    M --> X1["x tra được 2 (phạm vi 1)"]
    M --> L2["let: phạm vi 2<br/>x = 3, y = 4"]
    L2 --> A["add x y<br/>x = 3 (phạm vi 2 che phạm vi 1)<br/>= 7"]
    X1 --> R(["2 · 7 = 14"])
    A --> R
```

Bên trong hàm `parse()`:

```mermaid
flowchart TD
    S{"Ký tự hiện tại là '('?"} -- "Không" --> T{"Token là số?"}
    T -- "Có" --> N(["Trả về số"])
    T -- "Không" --> V(["Tra biến từ phạm vi trong cùng"])
    S -- "Có" --> K{"Từ khóa"}
    K -- "add / mult" --> AM["parse() hai lần, cộng hoặc nhân"]
    K -- "let" --> P["Đẩy phạm vi mới"]
    P --> Q{"Token chữ thường<br/>và không theo sau bởi ')'?"}
    Q -- "Có" --> G["Gán biến = parse()"] --> Q
    Q -- "Không" --> F["Giá trị = parse() biểu thức cuối<br/>bỏ phạm vi"]
```

### Các bước giải

1. Giữ vị trí đọc `pos` và ngăn xếp phạm vi.
2. `parse()`: nếu không phải `(`, đọc token tới dấu cách hoặc `)`; là số thì trả số, không thì tra biến từ trong ra ngoài.
3. Nếu là `(`: đọc từ khóa. `add`/`mult`: tính hai biểu thức con, bỏ qua dấu cách và `)`, trả kết quả.
4. `let`: đẩy phạm vi; lặp đọc cặp (tên, giá trị) chừng nào token kế tiếp là tên không đứng ngay trước `)`; sau đó tính biểu thức cuối, bỏ `)`, bỏ phạm vi và trả giá trị.

### Độ phức tạp

- **Thời gian:** O(n · d), n là độ dài chuỗi, d độ sâu lồng: mỗi ký tự đọc một lần, mỗi lần tra biến có thể duyệt qua d phạm vi.
- **Bộ nhớ:** O(n) cho đệ quy và các bảng phạm vi.

### Sau bài này bạn nên biết

- Văn phạm đệ quy → hàm đệ quy, mỗi luật một nhánh; đây là cách viết trình thông dịch nhỏ.
- Phạm vi lồng nhau = **ngăn xếp bảng băm**; tra từ đỉnh xuống cho hiệu ứng che tên.
- Khi cú pháp mơ hồ cục bộ, **nhìn trước một ký tự** (lookahead) hoặc lùi lại vị trí là kỹ thuật chuẩn.
- Token số có thể âm: kiểm tra dấu `-` trước khi coi là tên biến.

### Bài nâng cao gợi ý

- [224. Basic Calculator](07-ngan-xep.md#p0224): phân tích biểu thức trung tố có ngoặc.
- [726. Number of Atoms](#p0726): phân tích công thức lồng nhau bằng ngăn xếp.
- [394. Decode String](07-ngan-xep.md#p0394): đệ quy hoặc ngăn xếp trên cấu trúc lồng.
- [385. Mini Parser](07-ngan-xep.md#p0385): dựng cấu trúc lồng từ chuỗi.

### Bài liên quan (cùng tag)

- [770. Basic Calculator IV](#p0770) (Hash Table, Recursion, Stack, String)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Recursion, Stack, String)
- [394. Decode String](07-ngan-xep.md#p0394) (Recursion, Stack, String)
- [726. Number of Atoms](#p0726) (Hash Table, Stack, String)
- [1096. Brace Expansion II](09-quay-lui.md#p1096) (Hash Table, Stack, String)
- [1106. Parsing A Boolean Expression](07-ngan-xep.md#p1106) (Recursion, Stack, String)

---

## <a id="p0761"></a>761. Special Binary String

**Độ khó:** Khó · **Tag:** String, Divide and Conquer, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/special-binary-string/) · [Lời giải 4 ngôn ngữ](../../hard/0761-special-binary-string/)

### Bài toán hỏi gì

Một chuỗi nhị phân "đặc biệt" có số chữ 1 bằng số chữ 0 và mọi tiền tố đều có số chữ 1 không ít hơn số chữ 0. Được phép đổi chỗ hai chuỗi con đặc biệt **liền kề** bao nhiêu lần tùy ý; tìm chuỗi lớn nhất theo thứ tự từ điển có thể đạt được.

### Cách nghĩ

- **Đổi góc nhìn:** coi `1` là dấu mở ngoặc và `0` là dấu đóng ngoặc. Chuỗi đặc biệt chính là một **dãy ngoặc hợp lệ**. Bài toán trở thành sắp xếp lại cấu trúc ngoặc lồng nhau.
- **Ngây thơ:** BFS trên mọi chuỗi đạt được bằng các phép đổi chỗ. Số trạng thái bùng nổ, chỉ dùng được để kiểm tra với chuỗi rất ngắn.
- **Phân rã:** cắt chuỗi tại mỗi điểm số dư (số 1 trừ số 0) trở về 0. Ta được các **khối cấp cao nhất**, mỗi khối có dạng `1 + bên_trong + 0`, và `bên_trong` lại là một chuỗi đặc biệt (có thể rỗng).
- **Hai mức tự do độc lập:**
  1. Các khối cấp cao liền kề nhau, đổi chỗ được, mà đổi chỗ kề nhau sinh ra mọi hoán vị, nên ta sắp các khối theo thứ tự tùy ý.
  2. Bên trong một khối, ta chỉ có thể sắp lại phần `bên_trong`, và đó chính là bài toán gốc nhỏ hơn.
- Vậy đây là **chia để trị**: tối ưu từng phần bên trong bằng đệ quy, bọc lại thành `1...0`, rồi sắp các khối giảm dần và nối lại.
- **Vì sao sắp giảm dần là tối ưu?** Một khối cấp cao chỉ trở về số dư 0 ở cuối, nên không khối nào là tiền tố thật sự của khối khác. Với các mảnh không là tiền tố của nhau, đặt mảnh lớn hơn trước luôn cho chuỗi ghép lớn hơn.

### Kiến thức cần có trước

- Dãy ngoặc hợp lệ và kỹ thuật đếm số dư, xem [20. Valid Parentheses](07-ngan-xep.md#p0020) và [22. Generate Parentheses](09-quay-lui.md#p0022).
- Đệ quy, chia để trị.
- So sánh chuỗi theo thứ tự từ điển và sắp xếp chuỗi.

### Ý tưởng và sơ đồ

Ví dụ `"11011000"`: số dư chỉ về 0 ở cuối nên cả chuỗi là một khối, bên trong là `"101100"`.

```mermaid
flowchart TD
    A["'11011000' = 1 + '101100' + 0"] --> B["Giải '101100'"]
    B --> C["Khối cấp cao: '10' và '1100'"]
    C --> D["'1100' = 1 + '10' + 0<br/>bên trong đã tối ưu"]
    D --> E["Sắp giảm dần: '1100', '10'"]
    E --> F["Ghép: '110010'"]
    F --> G(["Bọc lại: '1' + '110010' + '0'<br/>= '11100100'"])
```

Cây đệ quy giống như cây của cấu trúc ngoặc: mỗi khối là một nút, các khối con nằm trong `bên_trong` là con của nó. Ở mỗi nút ta sắp các con giảm dần.

```mermaid
flowchart LR
    S["Duyệt, cộng 1 cho '1', trừ 1 cho '0'"] --> Z{"Số dư = 0?"}
    Z -- "Chưa" --> S
    Z -- "Rồi" --> K["Cắt khối, đệ quy phần bên trong"]
    K -- "Còn ký tự" --> S
    K -- "Hết chuỗi" --> SORT["Sắp khối giảm dần, nối lại"]
```

### Các bước giải

1. Duyệt chuỗi với biến `số_dư` và vị trí bắt đầu khối `start`.
2. Khi `số_dư` về 0 tại `i`, khối là `s[start..i]`; thêm `"1" + giải(s[start+1..i-1]) + "0"` vào danh sách và đặt `start = i + 1`.
3. Sắp danh sách khối giảm dần, nối lại và trả về.

### Độ phức tạp

- **Thời gian:** O(n²) trong trường hợp xấu nhất: mỗi tầng lồng nhau quét lại chuỗi con của nó và tạo chuỗi mới.
- **Bộ nhớ:** O(n²) cho các chuỗi con trong trường hợp lồng sâu, độ sâu đệ quy O(n).

### Sau bài này bạn nên biết

- Chuỗi 0/1 cân bằng với điều kiện tiền tố chính là dãy ngoặc. Nhận ra điều này mở ra cả kho công cụ về ngoặc.
- Phép "đổi chỗ phần tử kề nhau" tùy ý nghĩa là được sắp xếp tùy ý. Bài toán biến thành chọn thứ tự tốt nhất.
- Khi cấu trúc lồng nhau, hãy tách thành "cấp cao nhất" và "phần bên trong", rồi xem hai phần có độc lập không.
- Sắp chuỗi giảm dần để có phép ghép lớn nhất chỉ đúng khi không mảnh nào là tiền tố của mảnh khác; trường hợp tổng quát cần bộ so sánh `x + y` với `y + x`.

### Bài nâng cao gợi ý

- [179. Largest Number](11-tham-lam.md#p0179): ghép các mảnh để được số lớn nhất, cần bộ so sánh `x + y` với `y + x`.
- [856. Score of Parentheses](#p0856): tính giá trị trên cấu trúc ngoặc lồng nhau bằng đệ quy hoặc ngăn xếp.
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032): dùng số dư và ngăn xếp để tìm đoạn ngoặc hợp lệ dài nhất.
- [1111. Maximum Nesting Depth of Two Valid Parentheses Strings](07-ngan-xep.md#p1111): chia một dãy ngoặc thành hai dãy hợp lệ dựa trên độ sâu.

### Bài liên quan (cùng tag)

- [1985. Find the Kth Largest Integer in the Array](#p1985) (Divide and Conquer, Sorting, String)
- [2343. Query Kth Smallest Trimmed Number](#p2343) (Divide and Conquer, Sorting, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Sorting, String)
- [148. Sort List](06-danh-sach-lien-ket.md#p0148) (Divide and Conquer, Sorting)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Divide and Conquer, Sorting)
- [179. Largest Number](11-tham-lam.md#p0179) (Sorting, String)

---

## <a id="p0770"></a>770. Basic Calculator IV

**Độ khó:** Khó · **Tag:** Hash Table, Math, String, Stack, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/basic-calculator-iv/) · [Lời giải 4 ngôn ngữ](../../hard/0770-basic-calculator-iv/)

### Bài toán hỏi gì

Rút gọn một biểu thức gồm số nguyên, biến chữ thường, các phép `+`, `-`, `*` và dấu ngoặc, sau khi thay một số biến bằng giá trị cho trước. Kết quả là một đa thức, xuất ra dưới dạng danh sách hạng tử như `"-2*a*b"` theo thứ tự quy định: bậc cao trước, cùng bậc thì so danh sách biến theo thứ tự từ điển, hằng số cuối cùng, bỏ mọi hạng tử có hệ số 0.

### Cách nghĩ

- **Khó ở đâu?** Không thể "tính ra một số" như các bài máy tính trước, vì còn biến chưa biết. Nhưng ta vẫn tính được nếu đổi **kiểu giá trị**: mỗi biểu thức con không phải là một số mà là một **đa thức**.
- **Biểu diễn đa thức:** bảng băm từ "hạng tử" sang hệ số. Hạng tử là danh sách biến đã sắp (ví dụ `a*a*b` là `["a", "a", "b"]`), hằng số là danh sách rỗng. Sắp biến bên trong hạng tử giúp `a*b` và `b*a` trở thành cùng một khóa.
- **Các phép toán trên đa thức:**
  - Cộng, trừ: gộp hai bảng, cộng hoặc trừ hệ số theo khóa.
  - Nhân: nhân mọi cặp hạng tử, nối hai danh sách biến rồi sắp lại, nhân hệ số.
- **Phân tích cú pháp:** dùng **đệ quy xuống** (recursive descent) theo độ ưu tiên quen thuộc:
  - `biểu_thức = hạng (('+' | '-') hạng)*`
  - `hạng = nhân_tử ('*' nhân_tử)*`
  - `nhân_tử = số | tên | '(' biểu_thức ')'`
  
  Mỗi hàm trả về một đa thức. Biến có giá trị cho trước được thay bằng hằng số ngay khi đọc.
- **Định dạng đầu ra:** lọc hệ số 0, sắp theo khóa `(−bậc, danh sách biến)`. Mẹo cài đặt: nếu nối danh sách biến bằng `*` thì so sánh chuỗi cũng cho cùng thứ tự, vì ký tự `*` nhỏ hơn mọi chữ cái.

### Kiến thức cần có trước

- Phân tích biểu thức có ngoặc và độ ưu tiên, xem [224. Basic Calculator](07-ngan-xep.md#p0224) và [227. Basic Calculator II](07-ngan-xep.md#p0227).
- Bảng băm với khóa là chuỗi hoặc bộ (tuple).
- Nhân đa thức: phân phối mọi hạng tử của đa thức này với mọi hạng tử của đa thức kia.

### Ý tưởng và sơ đồ

Cây phân tích của `(e + 8) * (e - 8)` và đa thức tại mỗi nút:

```mermaid
flowchart TD
    M["*<br/>→ e·e − 64"] --> L["+<br/>→ e + 8"]
    M --> R["−<br/>→ e − 8"]
    L --> L1["e → {[e]: 1}"]
    L --> L2["8 → {[]: 8}"]
    R --> R1["e → {[e]: 1}"]
    R --> R2["8 → {[]: 8}"]
```

Phép nhân tạo ra bốn hạng tử `e·e`, `−8e`, `8e`, `−64`; hai hạng tử bậc 1 triệt tiêu và bị lọc vì hệ số 0. Kết quả: `["1*e*e", "-64"]`.

Quy trình tổng thể:

```mermaid
flowchart LR
    T["Tách token:<br/>tên, số, ( ) + - *"] --> P["Đệ quy xuống<br/>mỗi hàm trả về đa thức"]
    P --> F["Lọc hệ số 0"]
    F --> S["Sắp theo (−bậc, danh sách biến)"]
    S --> O(["Định dạng 'hệ_số*biến*...'"])
```

### Các bước giải

1. Tách biểu thức thành token: dãy chữ/số liền nhau là một token, mỗi ký tự `( ) + - *` là một token, bỏ khoảng trắng.
2. `nhân_tử()`: gặp `(` thì gọi `biểu_thức()` rồi bỏ qua `)`; gặp số thì trả về hằng; gặp tên đã biết giá trị thì trả về hằng; ngược lại trả về `{[tên]: 1}`.
3. `hạng()`: nhân liên tiếp các nhân tử nối bằng `*`.
4. `biểu_thức()`: cộng hoặc trừ liên tiếp các hạng nối bằng `+`, `-`.
5. Lọc hạng tử hệ số 0, sắp bậc giảm dần rồi theo danh sách biến, định dạng thành chuỗi.

### Độ phức tạp

- **Thời gian:** phân tích cú pháp O(độ dài biểu thức); mỗi phép nhân tốn O(|p| · |q| · d log d) với `d` là số biến trong một hạng tử. Tổng chi phí bị chặn bởi kích thước các đa thức trung gian.
- **Bộ nhớ:** tỉ lệ với số hạng tử nhân với bậc của đa thức lớn nhất, cộng độ sâu đệ quy theo số tầng ngoặc.

### Sau bài này bạn nên biết

- Một bộ phân tích biểu thức không quan tâm "giá trị" là gì: chỉ cần định nghĩa được cộng, trừ, nhân cho kiểu giá trị mới (số, đa thức, ma trận...), toàn bộ khung phân tích giữ nguyên.
- Chuẩn hóa khóa (sắp danh sách biến) để các hạng tử bằng nhau về mặt toán học trùng khóa.
- Đọc kỹ đặc tả đầu ra: thứ tự sắp, cách ghi hệ số `1*` và `-1*`, hằng số đứng cuối, bỏ hệ số 0 kể cả khi kết quả rỗng.
- Đệ quy xuống với ba hàm `biểu_thức / hạng / nhân_tử` là khung chuẩn cho mọi bài có độ ưu tiên toán tử.

### Bài nâng cao gợi ý

- [224. Basic Calculator](07-ngan-xep.md#p0224): cộng trừ với ngoặc, nền tảng cho phần phân tích cú pháp.
- [227. Basic Calculator II](07-ngan-xep.md#p0227): thêm nhân chia và độ ưu tiên toán tử.
- [736. Parse Lisp Expression](#p0736): phân tích biểu thức lồng nhau có biến và phạm vi.
- [1096. Brace Expansion II](09-quay-lui.md#p1096): đổi kiểu giá trị thành tập chuỗi, phép "nhân" là ghép tích Descartes, cùng khung đệ quy xuống.

### Bài liên quan (cùng tag)

- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Recursion, Stack, String)
- [736. Parse Lisp Expression](#p0736) (Hash Table, Recursion, Stack, String)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Hash Table, Math, Stack, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Hash Table, Math, String)

---

## <a id="p0796"></a>796. Rotate String

**Độ khó:** Dễ · **Tag:** String, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/rotate-string/) · [Lời giải 4 ngôn ngữ](../../easy/0796-rotate-string/)

### Bài toán hỏi gì

Cho hai chuỗi `s` và `goal`. Hỏi có thể biến `s` thành `goal` bằng cách liên tục chuyển ký tự đầu của `s` xuống cuối hay không.

### Cách nghĩ

- **Ngây thơ:** thử cả `n` phép xoay, mỗi lần tạo chuỗi mới và so sánh với `goal`. O(n²), với chuỗi ngắn thì vẫn ổn.
- **Quan sát then chốt:** một phép xoay cắt `s` thành `A + B` rồi ghép thành `B + A`. Nếu viết `s` hai lần liền: `A + B + A + B`, thì `B + A` nằm ngay ở giữa.
- Vậy **mọi phép xoay của `s` đều là chuỗi con của `s + s`**, và ngược lại mỗi cửa sổ dài `n` trong `s + s` đều là một phép xoay. Bài toán trở thành: hai chuỗi cùng độ dài và `goal` xuất hiện trong `s + s`.
- Đừng quên kiểm tra độ dài: `goal = "a"` nằm trong `"aaaa"` nhưng không phải là phép xoay của `"aa"`.

### Kiến thức cần có trước

- Tìm chuỗi con (hàm có sẵn, hoặc KMP như ở [28. Find the Index of the First Occurrence in a String](#p0028)).
- Thao tác cắt ghép chuỗi.

### Ý tưởng và sơ đồ

Với `s = "abcde"`, `goal = "cdeab"`:

```mermaid
flowchart LR
    S["s = abcde<br/>A = ab, B = cde"] --> D["s + s = ab|cdeab|cde"]
    D --> F["Cửa sổ giữa:<br/>cdeab = B + A"]
    F --> R(["goal có trong s + s: đúng"])
```

Quy trình:

```mermaid
flowchart TD
    I["Nhận s, goal"] --> Q1{"Cùng độ dài?"}
    Q1 -- "Không" --> N(["Sai"])
    Q1 -- "Có" --> Q2{"goal là chuỗi con của s + s?"}
    Q2 -- "Có" --> Y(["Đúng"])
    Q2 -- "Không" --> N
```

### Các bước giải

1. Nếu độ dài khác nhau, trả về sai.
2. Trả về `goal` có xuất hiện trong `s + s` hay không.

### Độ phức tạp

- **Thời gian:** O(n²) với tìm chuỗi con đơn giản, O(n) nếu dùng KMP; với n ≤ 100 thì không đáng kể.
- **Bộ nhớ:** O(n) cho chuỗi `s + s`.

### Sau bài này bạn nên biết

- Mẹo **nhân đôi chuỗi/mảng** để biến bài vòng tròn thành bài tuyến tính: mọi phép xoay thành một cửa sổ liên tiếp.
- Luôn kiểm tra điều kiện độ dài trước khi dùng mẹo chuỗi con.
- Muốn đảm bảo O(n) trong mọi trường hợp, kết hợp với KMP hoặc Z-function.

### Bài nâng cao gợi ý

- [459. Repeated Substring Pattern](#p0459): cũng dùng mẹo `s + s` để kiểm tra chuỗi có tuần hoàn không.
- [686. Repeated String Match](#p0686): lặp chuỗi đủ số lần rồi tìm chuỗi con.
- [189. Rotate Array](02-hai-con-tro.md#p0189): xoay mảng tại chỗ bằng ba lần đảo ngược.
- [503. Next Greater Element II](07-ngan-xep.md#p0503): mảng vòng tròn xử lý bằng cách duyệt hai vòng (nhân đôi ngầm).

### Bài liên quan (cùng tag)

- [28. Find the Index of the First Occurrence in a String](#p0028) (String, String Matching)
- [214. Shortest Palindrome](#p0214) (String, String Matching)
- [459. Repeated Substring Pattern](#p0459) (String, String Matching)
- [686. Repeated String Match](#p0686) (String, String Matching)
- [1023. Camelcase Matching](02-hai-con-tro.md#p1023) (String, String Matching)
- [1392. Longest Happy Prefix](#p1392) (String, String Matching)

---

## <a id="p0816"></a>816. Ambiguous Coordinates

**Độ khó:** Trung bình · **Tag:** String, Backtracking, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/ambiguous-coordinates/) · [Lời giải 4 ngôn ngữ](../../medium/0816-ambiguous-coordinates/)

### Bài toán hỏi gì

Một điểm `(x, y)` bị viết lại sau khi xoá hết dấu phẩy, dấu cách và dấu thập phân, chỉ còn ngoặc và chữ số. Liệt kê mọi cách khôi phục hợp lệ, biết rằng số gốc không có chữ số 0 thừa (không có `01`, không có `1.0`, không có `.5`).

### Cách nghĩ

- **Tách quyết định:** có hai loại lựa chọn độc lập: dấu phẩy đặt ở đâu, và mỗi bên đặt dấu chấm ở đâu (hoặc không đặt). Bài toán liệt kê kiểu này giải bằng **vét cạn có cấu trúc**: thử mọi vị trí phẩy, với mỗi bên liệt kê các số hợp lệ, rồi ghép **tích Descartes** hai danh sách.
- **Phần khó nằm ở luật số 0.** Thay vì sinh mọi cách đặt dấu chấm rồi kiểm tra từng chuỗi, hãy hỏi: *chuỗi chữ số `p` có thể là những số nào?* Câu trả lời chỉ phụ thuộc vào chữ số **đầu** và **cuối**:
  - một chữ số: chính nó (kể cả `0`);
  - đầu là 0 **và** cuối là 0 (dài từ 2): không có cách nào, vì `00` thừa 0 đầu còn `0.0` thừa 0 cuối;
  - đầu là 0: chỉ có `0.` + phần còn lại;
  - cuối là 0: chỉ có số nguyên `p`, vì số thập phân nào cũng sẽ kết thúc bằng 0;
  - còn lại: số nguyên `p` và mọi cách chèn dấu chấm sau 1, 2, ..., len - 1 chữ số đầu.
- Chuỗi ngắn (tối đa khoảng 10 chữ số), nên vét cạn là đủ; chi phí bằng kích thước đầu ra.

### Kiến thức cần có trước

- Duyệt mọi cách chia chuỗi thành hai phần, như khi liệt kê cách tách chuỗi ở [93. Restore IP Addresses](09-quay-lui.md#p0093).
- Tích Descartes của hai danh sách (hai vòng lặp lồng nhau).
- Định dạng số chuẩn: số 0 đứng đầu, số 0 đứng cuối phần thập phân.

### Ý tưởng và sơ đồ

Phân loại một phần chữ số `p` theo chữ số đầu và cuối:

```mermaid
flowchart TD
    P["Phần chữ số p"] --> Q1{"len(p) = 1?"}
    Q1 -- "Có" --> A1(["[p]"])
    Q1 -- "Không" --> Q2{"Đầu 0 và cuối 0?"}
    Q2 -- "Có" --> A2(["[] (không hợp lệ)"])
    Q2 -- "Không" --> Q3{"Đầu là 0?"}
    Q3 -- "Có" --> A3(["['0.' + phần sau]"])
    Q3 -- "Không" --> Q4{"Cuối là 0?"}
    Q4 -- "Có" --> A4(["[p]"])
    Q4 -- "Không" --> A5(["p và mọi cách chèn dấu chấm"])
```

Với `"(0123)"`, chữ số là `0123`, thử ba vị trí phẩy:

```mermaid
flowchart LR
    D["0123"] --> C1["0 | 123<br/>[0] × [1.23, 12.3, 123]<br/>3 kết quả"]
    D --> C2["01 | 23<br/>[0.1] × [2.3, 23]<br/>2 kết quả"]
    D --> C3["012 | 3<br/>[0.12] × [3]<br/>1 kết quả"]
```

Tổng cộng 6 tọa độ.

### Các bước giải

1. Bỏ hai dấu ngoặc để có chuỗi chữ số.
2. Với mỗi vị trí cắt từ 1 tới len - 1, tính danh sách số hợp lệ của phần trái và phần phải.
3. Ghép mọi cặp thành chuỗi `"(x, y)"` (có một dấu cách sau phẩy).
4. Trả về danh sách (thứ tự không quan trọng).

### Độ phức tạp

- **Thời gian:** O(n⁴) với n chữ số: n vị trí phẩy, O(n²) cặp mỗi vị trí, O(n) để dựng mỗi chuỗi; đây cũng là cỡ đầu ra.
- **Bộ nhớ:** O(n) ngoài đầu ra.

### Sau bài này bạn nên biết

- Bài liệt kê có nhiều lựa chọn **độc lập** thì tách ra: liệt kê từng phần rồi lấy tích, thay vì quay lui chung một khối.
- Thay "sinh rồi lọc" bằng "chỉ sinh cái hợp lệ" khi luật hợp lệ đơn giản (ở đây chỉ phụ thuộc chữ số đầu, cuối).
- Cẩn thận định dạng đầu ra: dấu cách sau phẩy, và trường hợp số `0` đứng một mình vẫn hợp lệ.

### Bài nâng cao gợi ý

- [93. Restore IP Addresses](09-quay-lui.md#p0093): liệt kê cách chia chuỗi thành địa chỉ IP, cũng vướng luật số 0 đứng đầu.
- [282. Expression Add Operators](09-quay-lui.md#p0282): chèn toán tử giữa các chữ số, quay lui với cùng bẫy số 0 đứng đầu.
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017): tích Descartes kinh điển giữa các nhóm lựa chọn.

### Bài liên quan (cùng tag)

- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Backtracking, Enumeration, String)
- [1849. Splitting a String Into Descending Consecutive Values](09-quay-lui.md#p1849) (Backtracking, Enumeration, String)
- [2014. Longest Subsequence Repeated k Times](#p2014) (Backtracking, Enumeration, String)
- [3799. Word Squares II](09-quay-lui.md#p3799) (Backtracking, Enumeration, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Backtracking, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Backtracking, String)

---

## <a id="p0824"></a>824. Goat Latin

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/goat-latin/) · [Lời giải 4 ngôn ngữ](../../easy/0824-goat-latin/)

### Bài toán hỏi gì

Biến một câu gồm các từ cách nhau bởi dấu cách sang một "ngôn ngữ dê" theo luật: từ bắt đầu bằng nguyên âm giữ nguyên, từ bắt đầu bằng phụ âm chuyển chữ đầu xuống cuối; sau đó mọi từ thêm đuôi `ma`, và từ thứ k (đếm từ 1) thêm k chữ `a`.

### Cách nghĩ

- Đây là bài **mô phỏng**: chỉ cần làm đúng từng luật. Mỗi từ biến đổi độc lập, chỉ dựa vào chính nó và **vị trí** của nó trong câu.
- **Các điểm dễ sai:**
  - nguyên âm phải xét cả chữ hoa (`A`, `E`, ...);
  - từ một chữ cái bắt đầu bằng phụ âm thì sau khi chuyển vẫn như cũ;
  - số chữ `a` thêm vào dựa trên chỉ số **bắt đầu từ 1**, không phải 0.
- **Hiệu năng:** đừng cộng dồn vào một chuỗi đang lớn dần trong vòng lặp (mỗi lần cộng có thể sao chép lại toàn bộ). Gom các từ vào danh sách rồi `join`, hoặc dùng `StringBuilder`.

### Kiến thức cần có trước

- Tách và nối chuỗi, cắt chuỗi con.
- Tập ký tự để kiểm tra nguyên âm, như trong [345. Reverse Vowels of a String](02-hai-con-tro.md#p0345).

### Ý tưởng và sơ đồ

Luật áp dụng cho từ thứ `i` (bắt đầu từ 0):

```mermaid
flowchart TD
    W["Từ thứ i"] --> Q{"Chữ đầu là nguyên âm?<br/>(xét cả hoa và thường)"}
    Q -- "Có" --> K["Giữ nguyên"]
    Q -- "Không" --> M["Chuyển chữ đầu xuống cuối"]
    K --> A["Thêm 'ma'"]
    M --> A
    A --> N(["Thêm i + 1 chữ 'a'"])
```

Ví dụ câu `I speak Goat Latin`:

```mermaid
flowchart LR
    W1["I"] --> R1["Imaa"]
    W2["speak"] --> R2["peaksmaaa"]
    W3["Goat"] --> R3["oatGmaaaa"]
    W4["Latin"] --> R4["atinLmaaaaa"]
```

### Các bước giải

1. Tách câu theo dấu cách.
2. Với từ thứ `i`: nếu chữ đầu là phụ âm, chuyển nó xuống cuối.
3. Thêm `ma` và `i + 1` chữ `a`.
4. Nối các từ lại bằng một dấu cách.

### Độ phức tạp

- **Thời gian:** O(n + w²), với n là độ dài câu và w là số từ; số hạng w² đến từ các chữ `a` thêm vào.
- **Bộ nhớ:** O(n + w²) cho kết quả.

### Sau bài này bạn nên biết

- Bài mô phỏng chuỗi: liệt kê đủ các luật và các trường hợp biên (chữ hoa, từ một ký tự, chỉ số từ 1) trước khi viết code.
- Xây chuỗi kết quả bằng danh sách + `join` hoặc builder để giữ độ phức tạp tuyến tính.
- Đầu ra có thể lớn hơn đầu vào nhiều (ở đây bậc hai theo số từ); phân tích độ phức tạp phải tính cả nó.

### Bài nâng cao gợi ý

- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): tách từ và xử lý dấu cách thừa, nối lại theo thứ tự ngược.
- [557. Reverse Words in a String III](02-hai-con-tro.md#p0557): biến đổi từng từ độc lập rồi nối lại.
- [58. Length of Last Word](#p0058): thao tác cơ bản trên từ cuối cùng của câu.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0830"></a>830. Positions of Large Groups

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/positions-of-large-groups/) · [Lời giải 4 ngôn ngữ](../../easy/0830-positions-of-large-groups/)

### Bài toán hỏi gì

Một chuỗi được chia thành các **nhóm** ký tự giống nhau liền nhau, mỗi nhóm dài tối đa có thể. Trả về vị trí bắt đầu và kết thúc của mọi nhóm có từ 3 ký tự trở lên, theo thứ tự xuất hiện.

### Cách nghĩ

- Ta không cần cấu trúc dữ liệu nào: chỉ cần biết **nhóm hiện tại bắt đầu ở đâu**.
- **Câu hỏi then chốt:** khi nào một nhóm kết thúc? Khi ký tự tiếp theo khác ký tự đầu nhóm, hoặc khi hết chuỗi. Tại thời điểm đó độ dài nhóm đã biết, ta quyết định giữ hay bỏ.
- Duyệt từ trái sang phải nên các nhóm tự nhiên đã đúng thứ tự, không cần sắp xếp.
- Mẹo gọn: cho chỉ số chạy tới `n` (một bước sau cuối) và coi `i == n` là "ký tự khác". Nhờ vậy nhóm cuối cùng được xử lý trong cùng vòng lặp, không cần đoạn code riêng sau vòng lặp.

### Kiến thức cần có trước

- Duyệt chuỗi với chỉ số.
- Mẫu "đếm các đoạn chạy" (run-length), như ở [38. Count and Say](#p0038).

### Ý tưởng và sơ đồ

Với `"abbxxxxzzy"`:

```mermaid
flowchart LR
    A["a: [0,0]<br/>dài 1, bỏ"] --> B["bb: [1,2]<br/>dài 2, bỏ"]
    B --> X["xxxx: [3,6]<br/>dài 4, giữ"]
    X --> Z["zz: [7,8]<br/>dài 2, bỏ"]
    Z --> Y["y: [9,9]<br/>dài 1, bỏ"]
    Y --> R(["Kết quả [[3,6]]"])
```

Quyết định tại mỗi bước:

```mermaid
flowchart TD
    S["Xét i"] --> Q{"i == n hoặc s[i] ≠ s[start]?"}
    Q -- "Không" --> N["nhóm còn tiếp, i++"]
    Q -- "Có" --> L{"i - start ≥ 3?"}
    L -- "Có" --> K["thêm [start, i-1]"]
    L -- "Không" --> M["bỏ qua"]
    K --> U["start = i"]
    M --> U
```

### Các bước giải

1. `start = 0`.
2. Với `i` từ 1 đến `n` (tính cả `n`): nếu `i == n` hoặc `s[i] ≠ s[start]` thì nhóm `[start, i-1]` vừa kết thúc.
3. Nếu `i - start ≥ 3`, thêm `[start, i-1]` vào kết quả; sau đó `start = i`.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Mẫu "đoạn chạy": giữ chỉ số đầu đoạn, đóng đoạn khi giá trị đổi.
- Cho vòng lặp chạy thêm một bước tới `n` là cách gọn để không quên đoạn cuối, lỗi rất hay gặp.
- Độ dài đoạn `[start, i-1]` là `i - start`; cẩn thận lệch một đơn vị.

### Bài nâng cao gợi ý

- [443. String Compression](02-hai-con-tro.md#p0443): cùng mẫu đoạn chạy nhưng ghi đè tại chỗ.
- [1446. Consecutive Characters](#p1446): chỉ cần độ dài đoạn chạy dài nhất.
- [1869. Longer Contiguous Segments of Ones than Zeros](#p1869): so sánh đoạn chạy dài nhất của hai ký tự.
- [38. Count and Say](#p0038): sinh chuỗi mới từ các đoạn chạy của chuỗi trước.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0831"></a>831. Masking Personal Information

**Độ khó:** Trung bình · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/masking-personal-information/) · [Lời giải 4 ngôn ngữ](../../medium/0831-masking-personal-information/)

### Bài toán hỏi gì

Đầu vào là **một** thông tin cá nhân: hoặc địa chỉ email, hoặc số điện thoại có lẫn các ký tự phân cách. Trả về dạng đã che theo một khuôn cố định: email thì viết thường và chỉ để lộ chữ đầu, chữ cuối của phần tên (giữa luôn là năm dấu sao); số điện thoại thì chỉ để lộ bốn số cuối, mã quốc gia (nếu có) thay bằng dấu sao.

### Cách nghĩ

- Đây là bài **phân tích trường hợp** thuần: không có thuật toán khó, cái khó là đọc kỹ quy tắc và không bỏ sót chi tiết.
- **Câu hỏi đầu tiên:** làm sao phân biệt hai loại? Email luôn có `@`, số điện thoại thì không. Một phép tìm ký tự là đủ.
- **Email:** tên có độ dài bao nhiêu thì vẫn che thành đúng `*****`, nên không cần đếm. Chỉ cần ký tự đầu, rồi `*****`, rồi phần từ **ký tự cuối của tên** (ngay trước `@`) tới hết. Viết thường toàn bộ trước để khỏi xử lý riêng.
- **Số điện thoại:** bỏ hết ký tự không phải chữ số. Mười chữ số cuối là số nội hạt, phần còn lại (0 đến 3 chữ số) là mã quốc gia. Vậy số dấu sao của mã quốc gia là `số chữ số - 10`. Các ký tự phân cách ban đầu (`+`, `-`, `(`, `)`, dấu cách) không ảnh hưởng gì vì ta tự dựng lại khuôn.
- **Bẫy:** khi không có mã quốc gia thì **không** có dấu `+` và dấu `-` đứng đầu.

### Kiến thức cần có trước

- Tìm ký tự, cắt chuỗi con, chuyển chữ thường.
- Lọc ký tự số (`isdigit`, `char.IsDigit`, hoặc biểu thức chính quy `\D`).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Chuỗi s"] --> Q{"Có '@'?"}
    Q -- "Có" --> E["Viết thường<br/>s[0] + '*****' + s[at-1:]"]
    Q -- "Không" --> D["Lọc lấy chữ số"]
    D --> L["local = '***-***-' + 4 số cuối"]
    L --> C{"Số chữ số - 10 = 0?"}
    C -- "Có" --> R1(["local"])
    C -- "Không" --> R2(["'+' + sao·(số chữ số - 10) + '-' + local"])
```

Ví dụ số điện thoại `"86-(10)12345678"`:

```mermaid
flowchart LR
    A["86-(10)12345678"] -- "lọc số" --> B["861012345678<br/>12 chữ số"]
    B -- "mã quốc gia 2 số" --> C["+**-"]
    B -- "4 số cuối 5678" --> D["***-***-5678"]
    C --> R(["+**-***-***-5678"])
    D --> R
```

### Các bước giải

1. Tìm vị trí `at` của `@`.
2. Nếu có: viết thường `s`, trả về `s[0] + "*****" + s[at-1:]`.
3. Nếu không: lấy các chữ số; `local = "***-***-" + bốn số cuối`.
4. Nếu có đúng 10 chữ số trả về `local`, ngược lại trả về `"+" + "*" · (số chữ số - 10) + "-" + local`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Bài "định dạng" thường dễ sai ở chi tiết nhỏ; hãy viết ra từng trường hợp (0, 1, 2, 3 chữ số mã quốc gia) và kiểm thử từng cái.
- Chuẩn hóa đầu vào trước (viết thường, lọc ký tự) để phần còn lại đơn giản.
- Khi đầu ra có khuôn cố định, dựng lại khuôn thay vì cố sửa chuỗi gốc.

### Bài nâng cao gợi ý

- [929. Unique Email Addresses](01-mang-va-bang-bam.md#p0929): chuẩn hóa email theo quy tắc rồi đếm.
- [468. Validate IP Address](#p0468): phân tích trường hợp chuỗi phức tạp hơn nhiều.
- [1108. Defanging an IP Address](#p1108): biến đổi chuỗi theo khuôn, bản rất nhẹ.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p0833"></a>833. Find And Replace in String

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-and-replace-in-string/) · [Lời giải 4 ngôn ngữ](../../medium/0833-find-and-replace-in-string/)

### Bài toán hỏi gì

Cho chuỗi `s` và một loạt thao tác thay thế, thao tác `k` gồm vị trí `indices[k]`, chuỗi nguồn `sources[k]` và chuỗi đích `targets[k]`. Nếu ở chuỗi **gốc**, tại vị trí đó có đúng chuỗi nguồn thì thay bằng chuỗi đích. Mọi thao tác diễn ra **đồng thời**, các vùng khớp không chồng nhau, và các vị trí có thể cho theo thứ tự bất kỳ.

### Cách nghĩ

- **Cách sai thường gặp:** thực hiện thay thế lần lượt trên chuỗi. Sau mỗi lần thay, độ dài thay đổi nên các vị trí phía sau bị lệch, và có thể khớp nhầm với phần chữ vừa chèn vào.
- **Cách vá:** sắp xếp thao tác theo vị trí giảm dần rồi thay từ phải sang trái, để thay đổi phía sau không làm lệch phía trước. Đúng, nhưng mỗi lần thay tạo chuỗi mới nên có thể tốn O(n · số thao tác).
- **Câu hỏi then chốt:** vì mọi phép kiểm tra đều nhìn vào chuỗi gốc, ta có thể **tách hai pha**: pha 1 chỉ kiểm tra và **đánh dấu** ở mỗi vị trí thao tác nào khớp; pha 2 dựng chuỗi mới trong một lượt từ trái sang phải.
- Đánh dấu theo vị trí (mảng `match` dài `n`) thay cho việc sắp xếp: khi quét tới `i`, ta biết ngay có thao tác nào bắt đầu ở đây không.

### Kiến thức cần có trước

- So khớp chuỗi con tại một vị trí (`startswith` có tham số vị trí), như ở [28. Find the Index of the First Occurrence in a String](#p0028).
- Dựng chuỗi bằng danh sách mảnh rồi nối (hoặc `StringBuilder`).
- Mảng làm bảng tra theo chỉ số.

### Ý tưởng và sơ đồ

Với `s = "abcd"`, thao tác `(0, "a", "eee")` và `(2, "cd", "ffff")`:

```mermaid
flowchart LR
    P1["Pha 1: đánh dấu<br/>match = [0, -1, 1, -1]"] --> I0["i = 0: thao tác 0<br/>ghi 'eee', nhảy 1"]
    I0 --> I1["i = 1: không có<br/>chép 'b'"]
    I1 --> I2["i = 2: thao tác 1<br/>ghi 'ffff', nhảy 2"]
    I2 --> R(["'eeebffff'"])
```

Logic của pha 2:

```mermaid
flowchart TD
    S["Xét vị trí i"] --> Q{"match[i] = k ≥ 0?"}
    Q -- "Có" --> W["thêm targets[k]<br/>i += len(sources[k])"]
    Q -- "Không" --> C["thêm s[i]<br/>i += 1"]
    W --> N{"i < n?"}
    C --> N
    N -- "Có" --> S
    N -- "Không" --> R(["nối các mảnh"])
```

Nếu đổi thao tác thứ hai thành `(2, "ec", ...)`, pha 1 không đánh dấu vị trí 2 vì `s` tại đó là `"cd"`, nên đoạn này được chép nguyên.

### Các bước giải

1. Tạo `match` dài `n`, toàn `-1`.
2. Với mỗi thao tác `k`: nếu `s` có `sources[k]` bắt đầu tại `indices[k]` thì `match[indices[k]] = k`.
3. Quét `i` từ 0: nếu `match[i] = k` thì thêm `targets[k]` và tăng `i` thêm `len(sources[k])`; ngược lại thêm `s[i]` và tăng `i` một.
4. Nối các mảnh và trả về.

### Độ phức tạp

- **Thời gian:** O(n + tổng độ dài các chuỗi nguồn và đích).
- **Bộ nhớ:** O(n) cho mảng đánh dấu và kết quả.

### Sau bài này bạn nên biết

- Với các thao tác "đồng thời", hãy tách **pha quyết định** (đọc dữ liệu gốc) khỏi **pha áp dụng** (ghi dữ liệu mới).
- Đánh dấu theo chỉ số thường thay được việc sắp xếp khi miền chỉ số nhỏ.
- Sửa chuỗi tại chỗ khi độ dài thay đổi là nguồn lỗi lệch chỉ số; dựng chuỗi mới an toàn hơn.
- Trong C# kiểm tra `index + len ≤ n` trước khi so sánh để không vượt biên.

### Bài nâng cao gợi ý

- [1528. Shuffle String](01-mang-va-bang-bam.md#p1528): đặt ký tự theo chỉ số cho trước, bài khởi động cho ý "tra theo vị trí".
- [2381. Shifting Letters II](18-mang-cong-don-va-cay-fenwick.md#p2381): nhiều thao tác trên các đoạn, áp dụng một lần nhờ mảng hiệu.
- [28. Find the Index of the First Occurrence in a String](#p0028): nền tảng so khớp chuỗi con.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, Sorting, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, Sorting, String)
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720) (Array, Hash Table, Sorting, String)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Hash Table, Sorting, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Hash Table, Sorting, String)

---

## <a id="p0838"></a>838. Push Dominoes

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/push-dominoes/) · [Lời giải 4 ngôn ngữ](../../medium/0838-push-dominoes/)

### Bài toán hỏi gì

Một hàng domino được mô tả bằng chuỗi: `L` là quân bị đẩy sang trái, `R` là quân bị đẩy sang phải, `.` là quân đang đứng. Mỗi giây, quân đang đổ làm quân đứng kề nó (theo hướng đổ) đổ theo; quân bị đẩy từ cả hai phía cùng lúc thì vẫn đứng. Trả về trạng thái cuối cùng.

### Cách nghĩ

- **Mô phỏng từng giây:** mỗi giây quét cả chuỗi, có thể cần tới `n` giây, tổng O(n²).
- **Câu hỏi then chốt:** số phận của một quân đứng phụ thuộc vào gì? Chỉ vào quân đã bị đẩy **gần nhất bên trái** và **gần nhất bên phải** của nó. Vậy chia chuỗi thành các đoạn dấu chấm nằm giữa hai chữ cái liên tiếp, và xử lý từng đoạn độc lập.
- Có đúng bốn cặp (trái, phải):
  - `R ... R`: mọi quân giữa đổ sang phải.
  - `L ... L`: mọi quân giữa đổ sang trái.
  - `R ... L`: nửa trái đổ sang phải, nửa phải đổ sang trái; nếu số quân lẻ, quân chính giữa bị đẩy từ hai phía cùng lúc nên đứng yên.
  - `L ... R`: hai lực quay lưng nhau, không ai chạm tới đoạn giữa.
- **Mẹo biên:** thêm một `L` ảo trước đầu chuỗi và một `R` ảo sau cuối chuỗi. Cả hai đều "đẩy ra ngoài", nên không làm thay đổi gì, nhưng giúp mọi đoạn đều có hai đầu và không cần xử lý riêng hai mép.

### Kiến thức cần có trước

- Hai con trỏ đi vào giữa ([125. Valid Palindrome](02-hai-con-tro.md#p0125)).
- Chia mảng thành các đoạn giữa những "mốc" đặc biệt.

### Ý tưởng và sơ đồ

Bảng quyết định cho một đoạn chấm giữa hai chữ cái:

```mermaid
flowchart TD
    S["Đoạn chấm giữa a và b"] --> Q1{"a == b?"}
    Q1 -- "Có" --> F1["tô cả đoạn bằng a"]
    Q1 -- "Không" --> Q2{"a = R và b = L?"}
    Q2 -- "Có" --> F2["hai con trỏ từ hai đầu<br/>ghi R bên trái, L bên phải<br/>quân giữa (nếu có) đứng"]
    Q2 -- "Không" --> F3["a = L, b = R<br/>giữ nguyên"]
```

Áp dụng cho `".L.R...LR..L.."` (thêm `L` ảo ở đầu, `R` ảo ở cuối):

```mermaid
flowchart LR
    A["L ảo . L<br/>L…L: 'L'"] --> B["L . R<br/>L…R: '.'"]
    B --> C["R ... L<br/>R…L: 'R.L'"]
    C --> D["L R<br/>không có chấm"]
    D --> E["R .. L<br/>R…L: 'RL'"]
    E --> F["L .. R ảo<br/>L…R: '..'"]
    F --> R(["LL.RR.LLRRLL.."])
```

### Các bước giải

1. Đặt `prev = -1`, `prevC = 'L'` (quân ảo bên trái).
2. Với `j = 0..n`, lấy `c = s[j]`, hoặc `'R'` khi `j == n`; bỏ qua dấu chấm.
3. Xử lý đoạn `(prev, j)` theo cặp `(prevC, c)`: cùng hướng thì tô hết; `R…L` thì hai con trỏ `lo`, `hi` đi vào, ghi `R` và `L` cho tới khi `lo ≥ hi`; `L…R` thì để nguyên.
4. Gán `prev = j`, `prevC = c`. Cuối cùng nối mảng ký tự thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(n), mỗi vị trí được ghi tối đa một lần.
- **Bộ nhớ:** O(n) cho bản sao có thể sửa.

### Sau bài này bạn nên biết

- Khi một mô phỏng "lan truyền" chỉ phụ thuộc vào nguồn gần nhất hai bên, hãy xử lý theo đoạn thay vì theo thời gian.
- Phần tử canh ảo ở hai đầu xóa bỏ trường hợp biên.
- Một cách khác cũng O(n): quét trái sang phải tính "lực" từ `R` giảm dần theo khoảng cách, quét phải sang trái cho `L`, rồi so sánh hai lực.
- Đừng quên quân chính giữa của đoạn `R…L` có số chấm lẻ.

### Bài nâng cao gợi ý

- [821. Shortest Distance to a Character](02-hai-con-tro.md#p0821): hai lượt quét trái và phải để tìm nguồn gần nhất.
- [2211. Count Collisions on a Road](07-ngan-xep.md#p2211): phân tích theo hướng di chuyển, bỏ qua phần "thoát ra ngoài" ở hai mép.
- [735. Asteroid Collision](07-ngan-xep.md#p0735): va chạm theo hướng, giải bằng ngăn xếp.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): kết hợp thông tin từ hai phía cho mỗi vị trí.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](#p0005) (Dynamic Programming, String, Two Pointers)
- [392. Is Subsequence](02-hai-con-tro.md#p0392) (Dynamic Programming, String, Two Pointers)
- [466. Count The Repetitions](02-hai-con-tro.md#p0466) (Dynamic Programming, String, Two Pointers)
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647) (Dynamic Programming, String, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Dynamic Programming, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](#p1147) (Dynamic Programming, String, Two Pointers)

---

## <a id="p0842"></a>842. Split Array into Fibonacci Sequence

**Độ khó:** Trung bình · **Tag:** String, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/split-array-into-fibonacci-sequence/) · [Lời giải 4 ngôn ngữ](../../medium/0842-split-array-into-fibonacci-sequence/)

### Bài toán hỏi gì

Cho một chuỗi chữ số, hãy cắt nó thành ít nhất ba số sao cho từ số thứ ba trở đi, mỗi số bằng tổng hai số đứng ngay trước. Mỗi số phải vừa trong kiểu `int` 32 bit có dấu và không được có số 0 ở đầu (riêng số `0` đứng một mình thì được). Trả về một cách cắt bất kỳ, hoặc danh sách rỗng nếu không cắt được.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt "vết cắt" giữa các chữ số. Chuỗi dài `n` có `2^(n-1)` cách cắt, với `n` tới 200 thì không thể duyệt hết.
- **Câu hỏi then chốt:** *có bao nhiêu thứ thật sự được tự do chọn?* Khi đã chọn xong hai số đầu, số thứ ba **bắt buộc** là tổng của chúng, số thứ tư bắt buộc là tổng số thứ hai và thứ ba... Cả dãy bị "khóa" bởi hai số đầu.
- Vì mỗi số không vượt quá `2^31 - 1` (tối đa 10 chữ số), hai số đầu chỉ có khoảng 10 × 10 lựa chọn độ dài. Không gian tìm kiếm thật ra rất nhỏ.
- **Quay lui** diễn đạt điều này tự nhiên: ở mỗi vị trí, đọc thêm từng chữ số vào giá trị hiện tại. Từ số thứ ba trở đi, ta so với tổng cần có: nhỏ hơn thì đọc tiếp, bằng thì nhận và đi sâu, lớn hơn thì dừng nhánh vì đọc thêm chỉ làm số lớn hơn. Nhờ vậy từ số thứ ba, mỗi vị trí có nhiều nhất **một** ứng viên, đệ quy không còn rẽ nhánh.
- **Hai cái bẫy:** số 0 đứng đầu (một mẩu bắt đầu bằng `0` chỉ được là `0`) và tràn số (giá trị vượt `2^31 - 1` thì dừng; trong C# dùng `long` khi cộng hai số).

### Kiến thức cần có trước

- Quay lui: chọn, đi sâu, hoàn tác (xem [93. Restore IP Addresses](09-quay-lui.md#p0093) và [131. Palindrome Partitioning](09-quay-lui.md#p0131) về cắt chuỗi).
- Chuyển chuỗi số thành số nguyên từng chữ một: `val = val * 10 + digit`.
- Giới hạn của `int` 32 bit và cách phát hiện tràn số.

### Ý tưởng và sơ đồ

Với chuỗi `"1101111"`, sau khi thử `1, 1` thất bại, cặp `11, 0` khóa cả phần còn lại:

```mermaid
flowchart TD
    S["Chuỗi '1101111'"] --> A["số 1 = 1"]
    S --> B["số 1 = 11"]
    A --> A1["số 2 = 1<br/>cần 2, gặp '0': thất bại"]
    A --> A2["số 2 = 10<br/>cần 11, gặp '1' rồi '11': nhận 11<br/>cần 21, gặp '1','11': nhỏ hơn rồi hết chuỗi"]
    B --> B1["số 2 = 0 (không đọc '01')"]
    B1 --> B2["cần 11: đọc '1' nhỏ hơn, '11' bằng: nhận"]
    B2 --> B3["cần 11: '11' bằng: nhận, hết chuỗi"]
    B3 --> R(["[11, 0, 11, 11]"])
```

Quyết định tại mỗi bước đọc thêm một chữ số:

```mermaid
flowchart TD
    D["Đọc thêm chữ số j vào val"] --> Z{"mẩu dài hơn 1 và bắt đầu bằng '0'?"}
    Z -- "Có" --> STOP(["Dừng vòng lặp"])
    Z -- "Không" --> O{"val > 2^31 - 1?"}
    O -- "Có" --> STOP
    O -- "Không" --> K{"đã có ít nhất 2 số?"}
    K -- "Chưa" --> TRY["Nhận val, đệ quy từ j + 1"]
    K -- "Rồi" --> C{"so val với tổng hai số cuối"}
    C -- "nhỏ hơn" --> D
    C -- "bằng" --> TRY
    C -- "lớn hơn" --> STOP
```

### Các bước giải

1. Hàm `dfs(i)`: nếu `i` bằng độ dài chuỗi, thành công khi dãy có ít nhất 3 số.
2. Với `j` từ `i`, ghép chữ số thứ `j` vào `val`; dừng nếu gặp số 0 ở đầu hoặc tràn.
3. Nếu đã có hai số trở lên: `val` nhỏ hơn tổng thì đọc tiếp, lớn hơn thì dừng.
4. Thêm `val` vào dãy, gọi `dfs(j + 1)`; nếu thất bại thì bỏ `val` ra và đọc tiếp.
5. Trả về dãy nếu `dfs(0)` thành công, ngược lại trả về `[]`.

### Độ phức tạp

- **Thời gian:** O(100 · n): khoảng 10 lựa chọn cho mỗi số trong hai số đầu, sau đó phần còn lại được kiểm tra tuyến tính vì không còn rẽ nhánh.
- **Bộ nhớ:** O(n) cho dãy kết quả và ngăn xếp đệ quy.

### Sau bài này bạn nên biết

- **Tìm "bậc tự do" thật sự** trước khi quay lui: nếu vài lựa chọn đầu quyết định toàn bộ phần sau, không gian tìm kiếm co lại rất mạnh.
- Cắt tỉa theo tính đơn điệu: đọc thêm chữ số chỉ làm số lớn lên, nên "lớn hơn tổng cần có" nghĩa là cả nhánh đó hết hy vọng.
- Luôn xử lý riêng **số 0 đứng đầu** và **tràn số** trong các bài cắt chuỗi số.
- Bài này có nhiều đáp án đúng; khi kiểm thử, hãy kiểm tra tính chất của đáp án (là dãy Fibonacci, ghép lại đúng chuỗi) thay vì so với một đáp án cố định.

### Bài nâng cao gợi ý

- [306. Additive Number](#p0306): cùng ý tưởng nhưng chỉ hỏi có cắt được hay không, và số có thể rất lớn.
- [93. Restore IP Addresses](09-quay-lui.md#p0093): cắt chuỗi thành bốn phần với ràng buộc số 0 đứng đầu, luyện quay lui trên chuỗi.
- [873. Length of Longest Fibonacci Subsequence](10-quy-hoach-dong.md#p0873): dãy kiểu Fibonacci trên mảng, giải bằng quy hoạch động theo cặp hai số cuối.

### Bài liên quan (cùng tag)

- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Backtracking, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Backtracking, String)
- [79. Word Search](09-quay-lui.md#p0079) (Backtracking, String)
- [93. Restore IP Addresses](09-quay-lui.md#p0093) (Backtracking, String)
- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, String)
- [131. Palindrome Partitioning](09-quay-lui.md#p0131) (Backtracking, String)

---

## <a id="p0856"></a>856. Score of Parentheses

**Độ khó:** Trung bình · **Tag:** String, Stack, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/score-of-parentheses/) · [Lời giải 4 ngôn ngữ](../../medium/0856-score-of-parentheses/)

### Bài toán hỏi gì

Cho một chuỗi ngoặc cân bằng. Điểm được tính theo ba luật: `()` được 1 điểm; hai chuỗi cân bằng đặt cạnh nhau thì cộng điểm; bọc một chuỗi cân bằng trong một cặp ngoặc thì nhân đôi điểm của nó. Tính điểm của chuỗi.

### Cách nghĩ

- **Cách 1, đệ quy theo định nghĩa:** tách chuỗi thành các khối cân bằng ở tầng ngoài cùng, mỗi khối `(X)` có điểm `2 · điểm(X)` (hoặc 1 nếu `X` rỗng). Đúng nhưng có thể O(n²) khi quét lại chuỗi con.
- **Cách 2, ngăn xếp:** mỗi `(` mở một "khung điểm" mới bằng 0; mỗi `)` đóng khung trên cùng với giá trị `max(2 · v, 1)` và cộng vào khung bên dưới. O(n) thời gian, O(n) bộ nhớ.
- **Cách 3, quan sát đẹp nhất:** khai triển các luật. Nhân đôi phân phối qua phép cộng: `2 · (A + B) = 2A + 2B`. Vậy điểm cuối cùng là **tổng đóng góp của các cặp lõi `()`**, chỗ duy nhất sinh ra giá trị, và mỗi cặp lõi bị nhân đôi **một lần cho mỗi cặp ngoặc bao quanh nó**. Một cặp lõi ở độ sâu `d` đóng góp `2^d`.
- Nhận diện cặp lõi rất dễ: một `)` đứng **ngay sau** `(`. Sau khi đóng nó, biến `depth` đúng bằng số cặp bao quanh. Chỉ cần một biến đếm, không cần ngăn xếp.

### Kiến thức cần có trước

- Chuỗi ngoặc cân bằng và độ sâu lồng nhau, như trong [20. Valid Parentheses](07-ngan-xep.md#p0020).
- Tính phân phối của phép nhân với phép cộng.
- Dịch bit: `1 << d` bằng `2^d`.

### Ý tưởng và sơ đồ

Ví dụ `"(()(()))"`: có hai cặp lõi, ở độ sâu 1 và 2.

```mermaid
flowchart TD
    R["( ... ) ngoài cùng: nhân 2"] --> A["() lõi, độ sâu 1<br/>đóng góp 2^1 = 2"]
    R --> B["( ... ): nhân 2"]
    B --> C["() lõi, độ sâu 2<br/>đóng góp 2^2 = 4"]
    A --> S(["Tổng 2 + 4 = 6"])
    C --> S
```

Kiểm tra với định nghĩa: `2 · (1 + 2 · 1) = 6`. Vòng xử lý từng ký tự:

```mermaid
flowchart TD
    X["Ký tự s[i]"] --> Q{"s[i] == '('?"}
    Q -- "Có" --> U["depth++"]
    Q -- "Không" --> D["depth--"]
    D --> C{"s[i-1] == '('?<br/>(cặp lõi)"}
    C -- "Có" --> ADD["score += 2^depth"]
    C -- "Không" --> SKIP["không cộng gì"]
```

### Các bước giải

1. `depth = 0`, `score = 0`.
2. Gặp `(`: tăng `depth`.
3. Gặp `)`: giảm `depth`; nếu ký tự trước là `(`, cộng `2^depth` vào `score`.
4. Trả về `score`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài định nghĩa đệ quy có thể giải bằng **ngăn xếp** (mô phỏng đệ quy) hoặc, nếu khai triển được công thức, bằng **đếm trực tiếp đóng góp** của từng phần tử.
- Mẫu **"đóng góp"**: thay vì tính giá trị từ trong ra ngoài, hỏi mỗi phần tử nhỏ nhất đóng góp bao nhiêu vào tổng.
- Với chuỗi ngoặc, **độ sâu** thường thay được ngăn xếp khi ta chỉ cần biết "đang ở tầng mấy".
- Bẫy: chỉ cộng tại cặp **lõi**; một `)` đóng khung lớn không cộng thêm gì vì giá trị đã được tính qua các lõi bên trong.

### Bài nâng cao gợi ý

- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032): chuỗi ngoặc hợp lệ dài nhất, dùng ngăn xếp chỉ số hoặc đếm hai chiều.
- [1021. Remove Outermost Parentheses](07-ngan-xep.md#p1021): dùng độ sâu để nhận diện cặp ngoặc ngoài cùng.
- [394. Decode String](07-ngan-xep.md#p0394): ngăn xếp cho cấu trúc lồng nhau có phép nhân lặp.
- [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921): đếm độ sâu để sửa chuỗi ngoặc.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Bracket Sequences, Stack, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Bracket Sequences, Stack, String)
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Bracket Sequences, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921) (Bracket Sequences, Stack, String)
- [1021. Remove Outermost Parentheses](07-ngan-xep.md#p1021) (Bracket Sequences, Stack, String)
- [1111. Maximum Nesting Depth of Two Valid Parentheses Strings](07-ngan-xep.md#p1111) (Bracket Sequences, Stack, String)

---

## <a id="p0880"></a>880. Decoded String at Index

**Độ khó:** Trung bình · **Tag:** String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/decoded-string-at-index/) · [Lời giải 4 ngôn ngữ](../../medium/0880-decoded-string-at-index/)

### Bài toán hỏi gì

Một chuỗi mã hóa được giải từ trái sang phải trên một "băng": gặp chữ cái thì viết thêm chữ đó vào cuối băng, gặp chữ số `d` thì băng được thay bằng `d` bản sao nối tiếp của chính nó. Cho `k`, trả về chữ cái thứ `k` (đếm từ 1) của băng sau khi giải. Băng có thể dài tới mức không thể lưu.

### Cách nghĩ

- **Ngây thơ:** giải mã thật rồi lấy ký tự. Với chuỗi như `a2345678999999999999999`, độ dài băng là con số khổng lồ: không bộ nhớ nào chứa nổi.
- **Quan sát 1:** ta không cần nội dung băng, chỉ cần **độ dài** của nó sau mỗi bước. Độ dài thì tính được: chữ cái `+1`, chữ số `×d`.
- **Quan sát 2, then chốt:** sau chữ số `d`, băng là `d` bản sao của băng ngắn hơn có độ dài `size / d`. Vậy vị trí `k` trên băng dài **giống hệt** vị trí `k mod (size / d)` trên băng ngắn. Ta có thể "tua ngược" từng bước, thu nhỏ `k` dần mà không đổi đáp án.
- Khi tua ngược gặp một chữ cái mà `k` rơi đúng vào **cuối** băng hiện tại (`k mod size == 0`), thì ký tự đó chính là đáp án, vì chữ cái vừa được viết vào cuối băng.
- **Mẹo an toàn:** lượt đi xuôi dừng ngay khi `size >= k`; phần sau không ảnh hưởng ký tự thứ `k`. Nhờ vậy `size` không vượt quá `9k`, vừa vặn trong số nguyên 64 bit (và trong số thực của JS).

### Kiến thức cần có trước

- Phép chia lấy dư và tư duy về chuỗi tuần hoàn: ký tự thứ `k` của chuỗi lặp chu kỳ `L` là ký tự thứ `k mod L`.
- Bài giải mã chuỗi bằng ngăn xếp [394. Decode String](07-ngan-xep.md#p0394) để thấy cách tiếp cận "giải thật" và vì sao nó không dùng được ở đây.

### Ý tưởng và sơ đồ

Ví dụ `s = "leet2code3"`, `k = 10`. Lượt xuôi: `l e e t` cho độ dài 4, `2` cho 8, rồi `c` cho 9, `o` cho 10 ≥ 10 nên dừng ngay tại `o`.

```mermaid
flowchart LR
    A["Xuôi: size = 1, 2, 3, 4<br/>×2 = 8, rồi 9, 10"] --> B["Dừng tại 'o' (size = 10 ≥ 10)"]
    B --> C["Ngược: 'o': k = 10 mod 10 = 0<br/>là chữ cái → đáp án 'o'"]
```

Một ví dụ cần tua qua chữ số: `s = "ha22"`, `k = 5`. Xuôi: `h` 1, `a` 2, `2` → 4, `2` → 8 ≥ 5, dừng ở chữ số cuối.

```mermaid
flowchart LR
    A["'2' cuối: k = 5 mod 8 = 5<br/>size = 8 / 2 = 4"] --> B["'2' đầu: k = 5 mod 4 = 1<br/>size = 4 / 2 = 2"]
    B --> C["'a': k = 1 mod 2 = 1<br/>size = 1"]
    C --> D["'h': k = 1 mod 1 = 0<br/>→ đáp án 'h'"]
```

Quyết định ở mỗi bước tua ngược:

```mermaid
flowchart TD
    S["Ký tự c, độ dài size"] --> M["k = k mod size"]
    M --> Q{"k = 0 và c là chữ cái?"}
    Q -- "Có" --> R(["Trả về c"])
    Q -- "Không" --> D{"c là chữ số?"}
    D -- "Có" --> X["size = size / d"]
    D -- "Không" --> Y["size = size - 1"]
    X --> N["Sang ký tự bên trái"]
    Y --> N
```

### Các bước giải

1. Đi xuôi, cập nhật `size` (chữ cái `+1`, chữ số `×d`), dừng tại chỉ số đầu tiên có `size >= k`.
2. Từ chỉ số đó đi ngược về đầu: `k %= size`; nếu `k == 0` và ký tự là chữ cái thì trả về nó; ngược lại hoàn tác bước (`size /= d` hoặc `size -= 1`).

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xét tối đa hai lần.
- **Bộ nhớ:** O(1), không bao giờ dựng băng.

### Sau bài này bạn nên biết

- Khi đối tượng quá lớn để xây dựng, hãy **chỉ theo dõi kích thước** rồi **tua ngược** để định vị.
- Phép `mod` "gấp" một vị trí trong chuỗi lặp về chu kỳ gốc.
- `k mod size == 0` nghĩa là "phần tử cuối cùng", không phải "phần tử đầu": dễ lệch một đơn vị ở đây.
- Dừng lượt xuôi sớm để tránh tràn số.

### Bài nâng cao gợi ý

- [394. Decode String](07-ngan-xep.md#p0394): giải mã chuỗi lồng nhau bằng ngăn xếp khi kết quả đủ nhỏ để dựng.
- [779. K-th Symbol in Grammar](05-toan-va-bit.md#p0779): tìm ký tự thứ k của chuỗi tự sinh bằng đệ quy ngược, không dựng chuỗi.
- [1545. Find Kth Bit in Nth Binary String](05-toan-va-bit.md#p1545): cùng ý "chuỗi sinh theo quy tắc gấp đôi", định vị bằng đối xứng.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Stack, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Stack, String)
- [71. Simplify Path](07-ngan-xep.md#p0071) (Stack, String)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Stack, String)
- [227. Basic Calculator II](07-ngan-xep.md#p0227) (Stack, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Stack, String)

---

## <a id="p0899"></a>899. Orderly Queue

**Độ khó:** Khó · **Tag:** Math, String, Sorting, Lexicographically Minimal String Rotation · [Đề bài trên LeetCode](https://leetcode.com/problems/orderly-queue/) · [Lời giải 4 ngôn ngữ](../../hard/0899-orderly-queue/)

### Bài toán hỏi gì

Mỗi bước được chọn một trong `k` chữ cái đầu tiên của chuỗi và chuyển nó xuống cuối. Thực hiện bao nhiêu bước tùy ý, hỏi chuỗi nhỏ nhất theo thứ tự từ điển có thể đạt được là gì.

### Cách nghĩ

- **Ngây thơ:** coi mỗi chuỗi là một trạng thái, BFS qua các nước đi. Số trạng thái có thể tới `n!`, không khả thi.
- **Câu hỏi then chốt:** với mỗi `k`, **tập các chuỗi đạt được** là gì? Đừng tìm đường đi, hãy mô tả tập đích.
- **Trường hợp `k = 1`:** nước đi duy nhất là chuyển chữ đầu xuống cuối, tức là **xoay vòng**. Các chuỗi đạt được đúng là `n` phép xoay của `s`. Đáp án: phép xoay nhỏ nhất.
- **Trường hợp `k ≥ 2`:** ta **hoán đổi được hai chữ liền kề bất kỳ**:
  - xoay cho tới khi cặp `a b` cần đổi nằm ở đầu chuỗi;
  - chuyển `b` xuống cuối (nó là chữ thứ hai, được phép vì `k ≥ 2`), rồi chuyển `a` xuống cuối: đuôi chuỗi giờ là `b a`;
  - xoay tiếp phần còn lại cho đến khi về vị trí cũ.
  Hoán đổi kề nhau sinh ra **mọi hoán vị** (đó chính là cách sắp xếp nổi bọt hoạt động). Vậy chuỗi đã sắp xếp đạt được, và hiển nhiên nó là nhỏ nhất.
- Bài "Khó" nhưng lời giải hai dòng: độ khó nằm ở **lập luận**, không ở cài đặt.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển.
- Phép xoay chuỗi ([796. Rotate String](#p0796)).
- Hoán đổi kề nhau sinh ra mọi hoán vị (sắp xếp nổi bọt).

### Ý tưởng và sơ đồ

Phân nhánh theo `k`:

```mermaid
flowchart TD
    S["Chuỗi s, số k"] --> Q{"k == 1?"}
    Q -- "Có" --> R1["Chỉ xoay được<br/>thử mọi phép xoay, lấy nhỏ nhất"]
    Q -- "Không" --> R2["Hoán đổi kề nhau được<br/>mọi hoán vị đạt được"]
    R2 --> R3(["Trả về s đã sắp xếp"])
    R1 --> R4(["Trả về phép xoay nhỏ nhất"])
```

Vì sao `k = 2` hoán đổi được cặp đầu `a b` trong chuỗi `a b c d`:

```mermaid
flowchart LR
    A["a b c d"] -- "chuyển b" --> B["a c d b"]
    B -- "chuyển a" --> C["c d b a"]
    C -- "chuyển c" --> D["d b a c"]
    D -- "chuyển d" --> E["b a c d"]
```

Ví dụ `k = 1`, `s = "cba"`: các phép xoay `cba`, `bac`, `acb`; nhỏ nhất là `acb`.

### Các bước giải

1. Nếu `k == 1`: duyệt mọi `i`, tạo `s[i:] + s[:i]`, giữ chuỗi nhỏ nhất.
2. Ngược lại: trả về các chữ của `s` sau khi sắp xếp.

### Độ phức tạp

- **Thời gian:** O(n²) khi `k = 1` (n phép xoay, so sánh O(n) mỗi phép); O(n log n) khi `k ≥ 2`.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Với bài "áp dụng thao tác bao nhiêu lần tùy ý", hãy hỏi **tập trạng thái đạt được** là gì, thay vì tìm kiếm.
- Chỉ cần chứng minh thao tác cho phép **hoán đổi kề nhau** là suy ra được mọi hoán vị.
- Tìm phép xoay nhỏ nhất có thuật toán tuyến tính (Booth, hoặc dùng chuỗi `s + s` với hai con trỏ), hữu ích khi `n` lớn; ở đây `n ≤ 1000` nên O(n²) là đủ.

### Bài nâng cao gợi ý

- [796. Rotate String](#p0796): kiểm tra một chuỗi có phải phép xoay của chuỗi kia không, mẹo `s + s`.
- [1163. Last Substring in Lexicographical Order](#p1163): so sánh hậu tố lớn nhất bằng hai con trỏ, gần với thuật toán xoay nhỏ nhất tuyến tính.
- [1625. Lexicographically Smallest String After Applying Operations](#p1625): lại phải mô tả tập trạng thái đạt được dưới hai loại thao tác.

### Bài liên quan (cùng tag)

- [539. Minimum Time Difference](05-toan-va-bit.md#p0539) (Math, Sorting, String)
- [2842. Count K-Subsequences of a String With Maximum Beauty](11-tham-lam.md#p2842) (Math, Sorting, String)
- [3556. Sum of Largest Prime Substrings](#p3556) (Math, Sorting, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](#p0043) (Math, String)

---

## <a id="p0936"></a>936. Stamping The Sequence

**Độ khó:** Khó · **Tag:** String, Stack, Greedy, Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/stamping-the-sequence/) · [Lời giải 4 ngôn ngữ](../../hard/0936-stamping-the-sequence/)

### Bài toán hỏi gì

Có một dải `len(target)` ô trống. Mỗi lượt ta đặt con dấu `stamp` vào một vị trí (con dấu phải nằm trọn trong dải), các chữ của nó ghi đè lên các ô bên dưới. Hãy tìm một dãy vị trí, không quá `10 * len(target)` lượt, để cuối cùng dải chữ đúng bằng `target`; nếu không thể thì trả về mảng rỗng. Dãy nào hợp lệ cũng được.

### Cách nghĩ

- **Nghĩ xuôi rất khó:** lượt đóng dấu sau ghi đè lượt trước, nên ở bước đầu ta không biết chữ nào sẽ "sống sót". Thử mọi thứ tự là bùng nổ tổ hợp.
- **Đảo ngược thời gian:** nhìn vào kết quả cuối. Lượt đóng dấu **cuối cùng** để lại một cửa sổ khớp **y hệt** `stamp`. Gỡ lượt đó ra: những ô ấy trước đó có thể là bất cứ gì, nên biến chúng thành ký tự đại diện `?`.
- Bây giờ có thể có cửa sổ khác khớp `stamp` ở mọi ô **trừ các ô `?`**: nó có thể là lượt áp chót. Gỡ tiếp, cứ thế cho đến khi mọi ô đều là `?`. Đảo ngược thứ tự gỡ ta được thứ tự đóng dấu.
- **Vì sao tham lam đúng?** Gỡ một cửa sổ chỉ biến thêm ô thành `?`, mà `?` chỉ làm các cửa sổ khác **dễ khớp hơn**, không bao giờ khó hơn. Nên gỡ được thì cứ gỡ; nếu bị kẹt khi vẫn còn chữ thật thì không có lời giải nào.
- Một cửa sổ chỉ cần gỡ một lần, nên tổng số lượt không quá `n - m + 1`, thoải mái dưới giới hạn `10n`.
- **Tăng tốc:** thay vì quét lại mọi cửa sổ sau mỗi lần gỡ, giữ cho mỗi cửa sổ `todo[i]`, số ô còn **lệch** với `stamp` và chưa bị xóa. Khi một ô `p` bị xóa, chỉ tối đa `m` cửa sổ chứa `p` thay đổi. Cửa sổ nào về 0 thì gỡ được, đẩy các ô mới bị xóa vào hàng đợi. Cách lan truyền này giống thuật toán Kahn trong sắp xếp tô pô.

### Kiến thức cần có trước

- Cửa sổ trượt trên chuỗi và so khớp ký tự.
- Hàng đợi và tư duy lan truyền theo "bậc vào" như sắp xếp tô pô ([207. Course Schedule](14-do-thi-bfs-dfs.md#p0207)).
- Tư duy tham lam và lập luận "bước này không bao giờ làm hại".

### Ý tưởng và sơ đồ

Với `stamp = "abc"`, `target = "ababc"`, gỡ ngược:

```mermaid
flowchart LR
    S["ababc"] --> A["cửa sổ 2 = abc khớp<br/>gỡ: ab???"]
    A --> B["cửa sổ 0 = ab? khớp abc<br/>gỡ: ?????"]
    B --> R(["thứ tự gỡ [2, 0]<br/>đảo lại: đóng dấu [0, 2]"])
```

Kiểm tra theo chiều xuôi: đóng ở 0 được `abc??`, rồi ở 2 được `ababc`.

Cơ chế hàng đợi với bộ đếm `todo`:

```mermaid
flowchart TD
    I["Đếm todo[i] cho mọi cửa sổ"] --> Z["Gỡ mọi cửa sổ có todo = 0<br/>ô mới bị xóa vào hàng đợi"]
    Z --> Q{"Hàng đợi rỗng?"}
    Q -- "Chưa" --> P["Lấy ô p ra"] --> W["Với mỗi cửa sổ i chứa p<br/>mà target[p] khác stamp[p - i]:<br/>todo[i] giảm 1"]
    W --> Z2{"todo[i] = 0?"}
    Z2 -- "Có" --> G["Gỡ cửa sổ i, đẩy ô mới xóa"] --> Q
    Z2 -- "Không" --> Q
    Q -- "Rồi" --> F{"Mọi ô đã xóa?"}
    F -- "Có" --> OK(["Trả về thứ tự gỡ, đảo ngược"])
    F -- "Không" --> NO(["Trả về mảng rỗng"])
```

### Các bước giải

1. Với mỗi cửa sổ `i`, đếm `todo[i]`: số vị trí mà `target[i + k]` khác `stamp[k]`.
2. Gỡ mọi cửa sổ có `todo[i] = 0`: ghi lại `i`, đánh dấu các ô của nó là đã xóa, đẩy ô mới xóa vào hàng đợi.
3. Lấy ô `p` khỏi hàng đợi; với mỗi cửa sổ `i` chứa `p` mà `target[p] != stamp[p - i]`, giảm `todo[i]`; nếu về 0 thì gỡ cửa sổ `i` như bước 2.
4. Khi hàng đợi rỗng: nếu mọi ô đã xóa, trả về danh sách gỡ đảo ngược; ngược lại trả về `[]`.

### Độ phức tạp

- **Thời gian:** O(n · m): đếm ban đầu O(n · m), mỗi ô bị xóa một lần và chạm tối đa `m` cửa sổ.
- **Bộ nhớ:** O(n) cho bộ đếm, cờ và hàng đợi.

### Sau bài này bạn nên biết

- **Đảo ngược thời gian** là vũ khí mạnh cho bài "ghi đè": thao tác cuối cùng luôn lộ diện rõ nhất.
- Ký tự đại diện `?` biến "đã bị ghi đè" thành "khớp với mọi thứ", giúp lập luận tham lam đơn điệu: điều kiện chỉ dễ dần.
- Mẫu **bộ đếm + hàng đợi** (giảm bậc, về 0 thì xử lý) tái sử dụng trong sắp xếp tô pô, lan truyền ràng buộc, mô phỏng phản ứng dây chuyền.
- Lời giải trả về có thể khác ví dụ của đề; kiểm thử bằng cách **phát lại** các lượt đóng dấu.

### Bài nâng cao gợi ý

- [1591. Strange Printer II](14-do-thi-bfs-dfs.md#p1591): cũng là bài in đè, giải bằng cách gỡ ngược từng màu hoặc tìm chu trình.
- [664. Strange Printer](10-quy-hoach-dong.md#p0664): in đè trên một dòng, nhưng hỏi số lượt tối thiểu, chuyển sang quy hoạch động khoảng.
- [207. Course Schedule](14-do-thi-bfs-dfs.md#p0207): mẫu bộ đếm bậc vào và hàng đợi ở dạng thuần túy.

### Bài liên quan (cùng tag)

- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, Stack, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, Stack, String)
- [649. Dota2 Senate](11-tham-lam.md#p0649) (Greedy, Queue, String)
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Greedy, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921) (Greedy, Stack, String)
- [1081. Smallest Subsequence of Distinct Characters](07-ngan-xep.md#p1081) (Greedy, Stack, String)

---

## <a id="p0937"></a>937. Reorder Data in Log Files

**Độ khó:** Trung bình · **Tag:** Array, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/reorder-data-in-log-files/) · [Lời giải 4 ngôn ngữ](../../medium/0937-reorder-data-in-log-files/)

### Bài toán hỏi gì

Mỗi dòng nhật ký gồm một mã định danh và phần nội dung chỉ toàn chữ thường hoặc chỉ toàn chữ số. Sắp xếp lại sao cho mọi dòng chữ đứng trước mọi dòng số; các dòng chữ xếp theo nội dung, trùng nội dung thì theo mã định danh; các dòng số giữ nguyên thứ tự ban đầu.

### Cách nghĩ

- Đây không phải bài thuật toán khó mà là bài **diễn đạt quy tắc sắp xếp cho chính xác**. Có ba quy tắc lồng nhau, và cách nghĩ gọn nhất là tách chúng ra.
- **Tách nhóm trước:** dòng số không cần sắp, chỉ cần giữ thứ tự. Vậy đưa chúng vào một danh sách riêng theo đúng thứ tự gặp, không động vào nữa. Điều này tránh phải dựa vào việc hàm sắp xếp có ổn định hay không.
- **Khóa sắp xếp ghép:** với dòng chữ, khóa là cặp `(nội dung, mã định danh)`. So sánh cặp theo thứ tự từ điển là đúng quy tắc "theo nội dung, trùng thì theo mã".
- **Phân loại chỉ cần một ký tự:** tách dòng tại **dấu cách đầu tiên**; ký tự ngay sau đó là chữ hay số quyết định loại dòng.
- **Bẫy ngôn ngữ:** `localeCompare` trong JS hay so sánh mặc định theo văn hóa trong C# có thể xếp dấu cách, chữ hoa/thường khác với thứ tự mã ký tự. Dùng so sánh thuần (`<` trong JS/TS, `string.CompareOrdinal` trong C#).

### Kiến thức cần có trước

- Sắp xếp với hàm so sánh tùy chỉnh hoặc khóa là bộ (tuple).
- Tách chuỗi tại lần xuất hiện đầu tiên của một ký tự.
- Khái niệm sắp xếp ổn định.

### Ý tưởng và sơ đồ

Luồng phân loại cho mỗi dòng:

```mermaid
flowchart TD
    L["Dòng nhật ký"] --> S["Tách tại dấu cách đầu tiên<br/>ident | rest"]
    S --> Q{"rest bắt đầu bằng chữ số?"}
    Q -- "Có" --> DG["Thêm vào digits<br/>(giữ thứ tự)"]
    Q -- "Không" --> LT["Thêm (rest, ident) vào letters"]
    LT --> SORT["Sắp letters theo rest, rồi ident"]
    SORT --> OUT(["letters + digits"])
    DG --> OUT
```

So sánh nội dung đi từng ký tự, ví dụ `art can` và `art zero` giống nhau tới ký tự thứ năm:

```mermaid
flowchart LR
    A["let1 | art can"] --> C{"So rest:<br/>'art can' vs 'art zero'<br/>khác ở 'c' < 'z'"}
    B["let3 | art zero"] --> C
    C --> R["let1 đứng trước let3"]
```

### Các bước giải

1. Với mỗi dòng, tách thành `ident` và `rest` tại dấu cách đầu tiên.
2. Nếu ký tự đầu của `rest` là chữ số, thêm cả dòng vào `digits`; ngược lại thêm `(rest, ident, dòng)` vào `letters`.
3. Sắp `letters` theo `rest`, rồi theo `ident`, bằng so sánh thứ tự mã ký tự.
4. Trả về các dòng của `letters` nối với `digits`.

### Độ phức tạp

- **Thời gian:** O(n log n · m), với m là độ dài một dòng, vì mỗi phép so sánh có thể duyệt cả chuỗi.
- **Bộ nhớ:** O(n · m) cho các phần đã tách.

### Sau bài này bạn nên biết

- Quy tắc sắp xếp nhiều tầng ⇒ **tách nhóm** cho phần "giữ nguyên thứ tự", và **khóa ghép** cho phần còn lại.
- Hiểu rõ hàm so sánh chuỗi của ngôn ngữ bạn dùng: theo văn hóa hay theo mã ký tự.
- Chỉ tách tại dấu cách **đầu tiên**: nội dung có thể chứa nhiều dấu cách.

### Bài nâng cao gợi ý

- [179. Largest Number](11-tham-lam.md#p0179): sắp xếp với hàm so sánh tự định nghĩa (ghép hai chuỗi theo hai thứ tự).
- [791. Custom Sort String](01-mang-va-bang-bam.md#p0791): sắp xếp theo một bảng thứ tự cho trước.
- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): khóa ghép (tần suất tăng, giá trị giảm).

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Array, Sorting, String)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Sorting, String)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Sorting, String)
- [524. Longest Word in Dictionary through Deleting](02-hai-con-tro.md#p0524) (Array, Sorting, String)

---

## <a id="p0944"></a>944. Delete Columns to Make Sorted

**Độ khó:** Dễ · **Tag:** Array, String, Longest Increasing Subsequence · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-columns-to-make-sorted/) · [Lời giải 4 ngôn ngữ](../../easy/0944-delete-columns-to-make-sorted/)

### Bài toán hỏi gì

Cho nhiều chuỗi cùng độ dài, xếp chồng lên nhau thành một lưới ký tự. Đếm số cột **không** được sắp theo thứ tự không giảm từ trên xuống (đó là số cột cần xóa).

### Cách nghĩ

- Tên bài nghe như phải chọn khéo cột nào để xóa, nhưng hãy hỏi: *việc xóa một cột có ảnh hưởng tới cột khác không?* Không. Mỗi cột được xét **độc lập**: nó tự sắp xếp hoặc không, bất kể các cột khác.
- Vậy không có lựa chọn nào cả: cột nào hỏng thì phải xóa, cột nào tốt thì giữ. Bài toán chỉ còn là **duyệt từng cột** và tìm một chỗ "đi xuống".
- Một cột hỏng khi tồn tại hàng `r` với ký tự nhỏ hơn hàng `r-1`. Gặp chỗ đầu tiên là đủ kết luận, dừng sớm.
- Bài học thật sự nằm ở so sánh với các bản khó hơn (II và III): khi các cột **phụ thuộc nhau**, bài toán trở thành tham lam hay quy hoạch động. Ở đây sự độc lập làm nó trở nên tầm thường.

### Kiến thức cần có trước

- Duyệt mảng hai chiều theo cột thay vì theo hàng.
- So sánh ký tự theo thứ tự bảng chữ cái.

### Ý tưởng và sơ đồ

Với `["cba", "daf", "ghi"]`, xét từng cột từ trên xuống:

```mermaid
flowchart LR
    C0["Cột 0: c → d → g<br/>không giảm: giữ"] --> C1["Cột 1: b → a<br/>giảm: xóa (đếm 1)"]
    C1 --> C2["Cột 2: a → f → i<br/>không giảm: giữ"]
    C2 --> R(["Kết quả 1"])
```

Quy trình cho mỗi cột:

```mermaid
flowchart TD
    C["Cột c, r = 1"] --> Q{"strs[r][c] < strs[r-1][c]?"}
    Q -- "Có" --> D["deleted += 1, sang cột kế"]
    Q -- "Không" --> N{"Còn hàng?"}
    N -- "Có" --> I["r += 1"] --> Q
    N -- "Không" --> K["Cột tốt, sang cột kế"]
```

### Các bước giải

1. Với mỗi chỉ số cột `c`:
2. So `strs[r][c]` với `strs[r-1][c]` cho `r` từ 1.
3. Gặp chỗ giảm đầu tiên thì tăng bộ đếm và chuyển sang cột kế.
4. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n · m) với n chuỗi, mỗi chuỗi dài m.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi nghĩ tới tối ưu, hãy kiểm tra các lựa chọn có **độc lập** với nhau không; nếu có, bài toán tách thành nhiều bài nhỏ.
- Duyệt theo cột trên mảng chuỗi: vòng ngoài theo cột, vòng trong theo hàng.
- Thứ tự "không giảm" cho phép hai ký tự bằng nhau đứng liền nhau.

### Bài nâng cao gợi ý

- [955. Delete Columns to Make Sorted II](#p0955): các cột phụ thuộc nhau theo thứ tự từ điển của cả hàng, cần tham lam.
- [960. Delete Columns to Make Sorted III](10-quy-hoach-dong.md#p0960): mỗi hàng phải tự sắp xếp, đưa về dãy con tăng dài nhất.
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): nền tảng cho bản III.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p0955"></a>955. Delete Columns to Make Sorted II

**Độ khó:** Trung bình · **Tag:** Array, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-columns-to-make-sorted-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0955-delete-columns-to-make-sorted-ii/)

### Bài toán hỏi gì

Các chuỗi cùng độ dài được xếp thành từng hàng. Ta được xóa một số chỉ số cột (xóa ở mọi chuỗi cùng lúc). Tìm số cột ít nhất cần xóa để các chuỗi còn lại xếp theo thứ tự từ điển không giảm từ trên xuống.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập cột để giữ, 2^m tập, mỗi tập kiểm tra O(n · m). Không khả thi khi m tới 100.
- **Khác với bài 944:** ở [944. Delete Columns to Make Sorted](#p0944), mỗi cột phải tự nó không giảm. Ở đây thứ tự từ điển được quyết định bởi **cột đầu tiên mà hai chuỗi khác nhau**, nên một cột "xấu" vẫn có thể giữ nếu các cặp bị nó đảo đã được phân định từ trước.
- **Khái niệm "đã phân định" (settled):** với cặp hàng liền kề `(i, i + 1)`, nếu trong các cột đã giữ có một cột làm `strs[i] < strs[i+1]` thì cặp này **vĩnh viễn đúng thứ tự**, các cột sau không phá được.
- **Quy tắc tham lam đi từ trái sang phải:**
  - một cột **bắt buộc xóa** nếu nó đảo thứ tự một cặp **chưa phân định** (giữ lại thì cặp đó sai ngay);
  - ngược lại, **giữ cột là an toàn** và chỉ có lợi: nó không làm hỏng gì và có thể phân định thêm các cặp, nới lỏng ràng buộc cho các cột sau.
- Vì giữ cột không bao giờ làm tình hình tệ đi, chiến lược "giữ khi được" cho số cột xóa ít nhất.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển: cột khác nhau đầu tiên quyết định.
- Kiểm tra "đã sắp xếp" bằng các cặp liền kề ([953. Verifying an Alien Dictionary](01-mang-va-bang-bam.md#p0953)).
- Tư duy tham lam: một lựa chọn "không bao giờ làm tệ đi" thì cứ chọn.

### Ý tưởng và sơ đồ

Với `strs = ["xga", "xfb", "yfa"]`, có hai cặp: (0,1) và (1,2):

```mermaid
flowchart LR
    C0["Cột 0: x, x, y<br/>không đảo cặp nào<br/>giữ; cặp (1,2) phân định vì x < y"] --> C1["Cột 1: g, f, f<br/>cặp (0,1) chưa phân định, g > f<br/>xóa"]
    C1 --> C2["Cột 2: a, b, a<br/>cặp (0,1): a < b, ổn<br/>cặp (1,2) đã phân định<br/>giữ"]
    C2 --> R(["Xóa 1 cột"])
```

Quyết định cho mỗi cột:

```mermaid
flowchart TD
    S["Cột col"] --> Q{"Có cặp chưa phân định i<br/>với strs[i][col] > strs[i+1][col]?"}
    Q -- "Có" --> D["Xóa cột, deleted + 1"]
    Q -- "Không" --> K["Giữ cột"]
    K --> M["Đánh dấu phân định mọi cặp<br/>có strs[i][col] < strs[i+1][col]"]
    D --> N(["Cột tiếp theo"])
    M --> N
```

### Các bước giải

1. Mảng `settled` cho `n - 1` cặp liền kề, ban đầu đều false.
2. Duyệt các cột từ trái sang phải.
3. Nếu cột đảo thứ tự một cặp chưa phân định: tăng `deleted`, bỏ qua cột.
4. Ngược lại: giữ cột, đánh dấu `settled[i] = true` cho các cặp có ký tự trên nhỏ hơn hẳn ký tự dưới.
5. Trả về `deleted`.

### Độ phức tạp

- **Thời gian:** O(n · m) với n chuỗi độ dài m.
- **Bộ nhớ:** O(n) cho mảng đánh dấu.

### Sau bài này bạn nên biết

- Thứ tự từ điển có tính **"quyết định sớm"**: một khi đã khác nhau ở một vị trí, phần sau không còn ảnh hưởng. Theo dõi trạng thái "đã phân định" là cách khai thác tính chất đó.
- Tham lam an toàn khi lựa chọn đó **không làm thu hẹp** không gian các lựa chọn tương lai.
- Chú ý: chỉ đánh dấu phân định khi **giữ** cột; cột bị xóa không đóng góp gì.

### Bài nâng cao gợi ý

- [944. Delete Columns to Make Sorted](#p0944): phiên bản dễ, mỗi cột xét độc lập.
- [960. Delete Columns to Make Sorted III](10-quy-hoach-dong.md#p0960): yêu cầu mỗi chuỗi tự không giảm, chuyển thành bài dãy con tăng dài nhất trên cột.
- [953. Verifying an Alien Dictionary](01-mang-va-bang-bam.md#p0953): luyện so sánh từ điển theo cặp liền kề.

### Bài liên quan (cùng tag)

- [179. Largest Number](11-tham-lam.md#p0179) (Array, Greedy, String)
- [942. DI String Match](02-hai-con-tro.md#p0942) (Array, Greedy, String)
- [1578. Minimum Time to Make Rope Colorful](11-tham-lam.md#p1578) (Array, Greedy, String)
- [1946. Largest Number After Mutating Substring](#p1946) (Array, Greedy, String)
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131) (Array, Greedy, String)
- [2573. Find the String with LCP](#p2573) (Array, Greedy, String)

---

## <a id="p0972"></a>972. Equal Rational Numbers

**Độ khó:** Khó · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/equal-rational-numbers/) · [Lời giải 4 ngôn ngữ](../../hard/0972-equal-rational-numbers/)

### Bài toán hỏi gì

Hai số được viết ở dạng thập phân, có thể kèm một **khối lặp** trong ngoặc, ví dụ `0.1(6)` nghĩa là `0.1666...`. Kiểm tra hai chuỗi có biểu diễn cùng một số hữu tỉ hay không.

### Cách nghĩ

- **So sánh chuỗi** chắc chắn sai: `0.(52)` và `0.5(25)` cùng là `0.525252...`; `0.9(9)` lại bằng đúng `1`.
- **Khai triển dài rồi so:** viết mỗi số ra 20 chữ số rồi so. Vẫn hỏng với `0.(9)` so với `1`, và phải chọn độ dài khai triển cẩn thận.
- **Chuyển sang số thực:** khai triển rồi so với dung sai. Thường chạy được nhưng dựa vào dung sai, không chặt chẽ.
- **Câu hỏi then chốt:** số thập phân tuần hoàn chính là **phân số**. Vậy hãy đổi mỗi chuỗi thành **phân số chính xác** rồi so phân số đã rút gọn. Không còn trường hợp đặc biệt nào.
- **Công thức:** `0.(R)` với `R` có `b` chữ số bằng `R / (10^b - 1)` (ví dụ `0.(52) = 52/99`). Đặt nó sau phần không lặp `N` có `a` chữ số thì chia thêm `10^a`. Vậy `I.N(R) = ((I · 10^a + N) · (10^b - 1) + R) / (10^a · (10^b - 1))`; không có phần lặp thì là `(I · 10^a + N) / 10^a`.
- Mỗi phần tối đa 4 chữ số nên tử và mẫu nhỏ hơn khoảng 10^12: vừa với số nguyên 64 bit, và vẫn chính xác với số của JavaScript (nhỏ hơn 2^53).

### Kiến thức cần có trước

- Đổi số thập phân tuần hoàn sang phân số (toán phổ thông).
- Ước chung lớn nhất và rút gọn phân số.
- Tách chuỗi theo dấu `.` và `(` cẩn thận với phần rỗng.

### Ý tưởng và sơ đồ

Quy trình xử lý một chuỗi:

```mermaid
flowchart TD
    S["Chuỗi I.N(R)"] --> P["Tách: phần nguyên I,<br/>phần không lặp N (a chữ số),<br/>phần lặp R (b chữ số)"]
    P --> Q{"Có phần lặp?"}
    Q -- "Không" --> F1["tử = I · 10^a + N<br/>mẫu = 10^a"]
    Q -- "Có" --> F2["tử = (I · 10^a + N)(10^b - 1) + R<br/>mẫu = 10^a (10^b - 1)"]
    F1 --> G["Chia cả hai cho gcd"]
    F2 --> G
    G --> O(["Phân số tối giản"])
```

Ví dụ `0.9(9)` và `1.`:

```mermaid
flowchart LR
    A["0.9(9)<br/>I = 0, N = 9, R = 9"] --> A1["tử = 9 · 9 + 9 = 90<br/>mẫu = 10 · 9 = 90"] --> A2["1 / 1"]
    B["1.<br/>I = 1, không có N, R"] --> B1["tử = 1, mẫu = 1"] --> B2["1 / 1"]
    A2 --> E(["Bằng nhau"])
    B2 --> E
```

### Các bước giải

1. Tách chuỗi thành `I`, `N` (có thể rỗng), `R` (có thể rỗng).
2. Tính tử và mẫu theo công thức, rút gọn bằng gcd.
3. So sánh hai cặp (tử, mẫu) đã rút gọn.

### Độ phức tạp

- **Thời gian:** O(1), chuỗi chỉ dài vài ký tự.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một đối tượng có **nhiều cách viết**, hãy đưa về **dạng chuẩn duy nhất** (ở đây là phân số tối giản) rồi mới so sánh.
- Tránh số thực khi có thể làm việc chính xác với số nguyên; luôn ước lượng độ lớn tử và mẫu để chọn kiểu dữ liệu.
- Kiểm tra các trường hợp biên khi tách chuỗi: `"1"`, `"1."`, `"0.(0)"`, phần không lặp có số 0 ở đầu như `"0.0001(9999)"`.

### Bài nâng cao gợi ý

- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166): chiều ngược lại, đổi phân số thành số thập phân có khối lặp.
- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592): cộng trừ phân số từ chuỗi, cũng rút gọn bằng gcd.
- [65. Valid Number](#p0065): phân tích cú pháp chuỗi số với nhiều trường hợp biên.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](#p0043) (Math, String)
- [67. Add Binary](#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Math, String)
- [168. Excel Sheet Column Title](05-toan-va-bit.md#p0168) (Math, String)

---

## <a id="p0984"></a>984. String Without AAA or BBB

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/string-without-aaa-or-bbb/) · [Lời giải 4 ngôn ngữ](../../medium/0984-string-without-aaa-or-bbb/)

### Bài toán hỏi gì

Cho hai số `a` và `b`, hãy tạo một chuỗi có đúng `a` chữ `a` và `b` chữ `b` sao cho không có ba chữ giống nhau đứng liền nhau. Đề đảm bảo luôn có lời giải, và chuỗi nào hợp lệ cũng được.

### Cách nghĩ

- **Ngây thơ:** viết xen kẽ `ab` rồi đổ phần dư vào cuối. Sai ngay khi một chữ nhiều hơn hẳn: phần dư dồn lại thành chuỗi dài như `aaaa`.
- **Câu hỏi đúng:** chữ nào đang **nguy hiểm**? Chính là chữ còn **nhiều hơn**. Nếu giữ nó lại quá lâu, cuối cùng nó sẽ phải đứng thành cụm dài.
- **Tham lam:** mỗi bước viết chữ còn nhiều hơn, để tiêu nó càng sớm càng tốt. Chỉ có một trường hợp cấm: hai chữ cuối đã là chữ đó. Khi ấy buộc phải viết chữ kia để ngắt cụm.
- **Vì sao không bị kẹt?** Viết chữ nhiều hơn trước giữ cho hai số đếm gần nhau. Đề đảm bảo có lời giải, tức chữ nhiều hơn không vượt quá hai lần chữ ít hơn cộng hai, nên mỗi lần bị buộc chuyển, chữ kia vẫn còn.

### Kiến thức cần có trước

- Xây chuỗi từng ký tự (dùng mảng hoặc StringBuilder để tránh nối chuỗi O(n²)).
- Tư duy tham lam: ưu tiên tài nguyên khan hiếm hoặc dư thừa nhất.
- Bài sắp xếp lại ký tự không trùng liền kề như [767. Reorganize String](11-tham-lam.md#p0767).

### Ý tưởng và sơ đồ

Với `a = 4`, `b = 1`:

```mermaid
flowchart LR
    S["a = 4, b = 1"] --> A1["a nhiều hơn: viết a<br/>'a'"]
    A1 --> A2["a nhiều hơn: viết a<br/>'aa'"]
    A2 --> B1["hai chữ cuối là aa<br/>buộc viết b: 'aab'"]
    B1 --> A3["viết a: 'aaba'"]
    A3 --> A4["viết a: 'aabaa'"]
    A4 --> R(["'aabaa'"])
```

Quyết định ở mỗi bước:

```mermaid
flowchart TD
    Q{"Hai chữ cuối giống nhau?"} -- "Có" --> O["Viết chữ còn lại<br/>để ngắt cụm"]
    Q -- "Không" --> M{"a ≥ b?"}
    M -- "Có" --> WA["Viết a, a -= 1"]
    M -- "Không" --> WB["Viết b, b -= 1"]
    O --> L["Lặp tới khi a = b = 0"]
    WA --> L
    WB --> L
```

### Các bước giải

1. Khi còn chữ để viết:
   1. nếu hai chữ cuối giống nhau, viết chữ kia;
   2. ngược lại, viết `a` nếu `a ≥ b`, nếu không thì viết `b`;
   3. giảm số đếm của chữ vừa viết.
2. Ghép các chữ thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(a + b), mỗi bước viết đúng một chữ.
- **Bộ nhớ:** O(a + b) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Mẫu **"tiêu thứ nhiều nhất trước, trừ khi bị cấm"** dùng được cho nhiều bài sắp xếp ký tự có ràng buộc liền kề.
- Luôn kiểm tra điều kiện tồn tại lời giải; nếu đầu vào không hợp lệ, vòng lặp tham lam có thể chạy mãi hoặc ra số âm. Ở bài này đề đã đảm bảo.
- Bài nhiều đáp án: kiểm thử bằng tính chất (đếm đủ chữ, không có `aaa` hay `bbb`).

### Bài nâng cao gợi ý

- [1405. Longest Happy String](#p1405): ba chữ `a`, `b`, `c` và không bắt buộc dùng hết, cần hàng đợi ưu tiên.
- [767. Reorganize String](11-tham-lam.md#p0767): không cho hai chữ giống nhau liền kề, với bảng chữ cái đầy đủ.
- [621. Task Scheduler](11-tham-lam.md#p0621): cùng ý tưởng xếp thứ nhiều nhất trước, có khoảng cách bắt buộc.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](#p0420) (Greedy, String)

---

## <a id="p1016"></a>1016. Binary String With Substrings Representing 1 To N

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Bit Manipulation, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/) · [Lời giải 4 ngôn ngữ](../../medium/1016-binary-string-with-substrings-representing-1-to-n/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân `s` và số nguyên `n`. Hỏi dạng nhị phân của **mọi** số từ 1 tới `n` có đều xuất hiện trong `s` như một chuỗi con liên tiếp hay không.

### Cách nghĩ

- **Ngây thơ:** với từng số `x` từ 1 tới `n`, đổi sang nhị phân rồi tìm trong `s`. Nhưng `n` có thể tới 10⁹, không thể duyệt hết.
- **Đảo chiều câu hỏi:** thay vì hỏi "số `x` có trong `s` không" cho `n` số, hãy hỏi "`s` **chứa được** những số nào?". Chuỗi `s` chỉ dài tối đa 1000, nên số chuỗi con là có hạn.
- **Giới hạn độ dài:** số `<= 10⁹ < 2³⁰` có tối đa 30 bit. Vậy từ mỗi vị trí bắt đầu chỉ cần mở rộng tối đa 30 ký tự. Tổng cộng tối đa `30 · |s|` = 30 000 chuỗi con, mỗi chuỗi tính giá trị trong O(1) bằng cách nhân 2 cộng bit.
- **Bỏ số 0 đứng đầu:** chuỗi con bắt đầu bằng `0` chỉ cho lại những giá trị đã có khi bắt đầu từ chữ số `1` kế tiếp, nên bỏ qua.
- Gom các giá trị trong khoảng `1..n` vào một tập; đáp án đúng khi tập có đủ `n` phần tử. Với `n` lớn hơn nhiều so với 30 · |s|, tập không thể đủ và câu trả lời `false` đến tự nhiên.

### Kiến thức cần có trước

- Biểu diễn nhị phân và cách xây giá trị từ trái sang: `value = 2 · value + bit`.
- Tập hợp (bảng băm) để gom các giá trị phân biệt.
- Ước lượng độ lớn từ ràng buộc đề bài để chọn hướng tiếp cận.

### Ý tưởng và sơ đồ

Ví dụ `s = "0110"`, `n = 3`:

```mermaid
flowchart LR
    I0["i = 0: ký tự 0<br/>bỏ qua"] --> I1["i = 1: '1' → 1<br/>'11' → 3<br/>'110' → 6 > 3, dừng"]
    I1 --> I2["i = 2: '1' → 1<br/>'10' → 2"]
    I2 --> I3["i = 3: ký tự 0<br/>bỏ qua"]
    I3 --> R(["Tập {1, 2, 3}: đủ 3 số<br/>true"])
```

Với `n = 4` cùng chuỗi đó, tập vẫn chỉ là `{1, 2, 3}`, thiếu 4 (`100`), nên trả `false`.

Vòng lặp cho mỗi vị trí bắt đầu:

```mermaid
flowchart TD
    S{"s[i] == '1'?"} -- "Không" --> N["Sang i + 1"]
    S -- "Có" --> E["value = 0; j = i"]
    E --> B["value = 2 · value + s[j]"]
    B --> Q{"value > n<br/>hoặc đã đủ 30 bit?"}
    Q -- "Có" --> N
    Q -- "Không" --> A["Thêm value vào tập; j += 1"] --> B
```

### Các bước giải

1. Tạo tập rỗng `found`.
2. Với mỗi `i` mà `s[i] == '1'`: đặt `value = 0`, mở rộng `j` từ `i` tối đa 30 ký tự, cập nhật `value = 2 · value + bit`.
3. Nếu `value > n` thì dừng mở rộng; ngược lại thêm `value` vào `found`.
4. Trả về `found.size == n`.

### Độ phức tạp

- **Thời gian:** O(30 · |s|).
- **Bộ nhớ:** O(30 · |s|) cho tập.

### Sau bài này bạn nên biết

- Khi một tham số rất lớn (`n`) nhưng tham số kia nhỏ (`|s|`), hãy liệt kê theo phía **nhỏ**.
- Ràng buộc về giá trị (tới 10⁹) cho biết độ dài nhị phân tối đa (30 bit): một mẹo để chặn vòng lặp trong.
- Xây giá trị dần theo từng bit tránh tạo chuỗi con mới và tránh chuyển đổi tốn kém.
- Một lời giải khác cũng đúng: chỉ kiểm tra các số từ `n / 2 + 1` tới `n`, vì nếu số `x` lớn có mặt thì `x / 2` (bỏ bit cuối) cũng có mặt; nhưng lời giải dùng tập ở trên gọn và không cần lập luận này.

### Bài nâng cao gợi ý

- [1461. Check If a String Contains All Binary Codes of Size K](#p1461): cùng ý tưởng gom mọi chuỗi con độ dài cố định vào tập và đếm, với cửa sổ trượt.
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187): tìm các chuỗi con độ dài 10 xuất hiện nhiều lần; cũng mã hóa chuỗi con thành số bằng phép dịch bit.
- [1018. Binary Prefix Divisible By 5](05-toan-va-bit.md#p1018): xây giá trị nhị phân dần theo từng bit, nhưng chỉ giữ số dư.

### Bài liên quan (cùng tag)

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Table, Sliding Window, String)
- [1763. Longest Nice Substring](#p1763) (Bit Manipulation, Hash Table, Sliding Window, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](03-cua-so-truot.md#p0076) (Hash Table, Sliding Window, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Bit Manipulation, Hash Table, String)

---

## <a id="p1044"></a>1044. Longest Duplicate Substring

**Độ khó:** Khó · **Tag:** String, Binary Search, Sliding Window, Rolling Hash, Suffix Array, Hash Function, Suffix Automaton, Suffix Tree, Z Algorithm, Boyer–Moore String-Search Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-duplicate-substring/) · [Lời giải 4 ngôn ngữ](../../hard/1044-longest-duplicate-substring/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường, tìm một chuỗi con **dài nhất** xuất hiện ít nhất hai lần (hai lần xuất hiện được phép chồng lên nhau). Nếu không có chuỗi con nào lặp lại, trả về chuỗi rỗng. Khi có nhiều đáp án cùng độ dài, trả về đáp án nào cũng được.

### Cách nghĩ

- **Ngây thơ:** với mọi độ dài `L` và mọi vị trí, đưa chuỗi con vào tập hợp để phát hiện trùng. Có O(n²) chuỗi con, mỗi chuỗi tốn O(L) để băm hoặc so sánh, tổng O(n³), quá chậm với n = 3·10⁴.
- **Quan sát 1, tính đơn điệu:** nếu có chuỗi con độ dài `L` lặp lại thì tiền tố độ dài `L - 1` của nó cũng lặp lại. Vậy câu hỏi "có chuỗi lặp độ dài `L` không?" đúng cho mọi `L` nhỏ hơn một ngưỡng và sai sau ngưỡng đó. **Tìm kiếm nhị phân trên đáp án** chỉ cần O(log n) lần kiểm tra.
- **Quan sát 2, kiểm tra một độ dài nhanh:** với `L` cố định, các chuỗi con độ dài `L` là các **cửa sổ trượt**. Băm Rabin-Karp cho phép cập nhật giá trị băm khi trượt cửa sổ trong O(1): bỏ ký tự trái, thêm ký tự phải. Mỗi lần kiểm tra chỉ còn O(n).
- **Đừng tin băm mù quáng:** hai chuỗi khác nhau có thể trùng băm. Lời giải trong repo lưu danh sách vị trí theo từng giá trị băm và **so sánh chuỗi thật** khi băm trùng, nên đáp án luôn đúng; va chạm hiếm nên chi phí thêm không đáng kể.
- Chọn cơ số 26 và mô-đun 10⁹ + 7 để mọi tích trung gian dưới 2⁵³, nên JavaScript dùng số thực vẫn chính xác.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án ([69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069), [875. Koko Eating Bananas](08-tim-kiem-nhi-phan.md#p0875)).
- Băm đa thức và Rabin-Karp ([28. Find the Index of the First Occurrence in a String](#p0028)).
- Cửa sổ trượt độ dài cố định và bảng băm.
- Số học mô-đun: giữ giá trị không âm khi trừ.

### Ý tưởng và sơ đồ

Tìm kiếm nhị phân trên độ dài với `s = "banana"` (n = 6, thử `L` trong `1..5`):

```mermaid
flowchart TD
    A["lo = 1, hi = 5<br/>thử L = 3"] -- "'ana' lặp lại" --> B["Lưu 'ana'<br/>lo = 4, thử L = 4"]
    B -- "không có chuỗi dài 4 nào lặp" --> C["hi = 3, lo = 4 > hi"]
    C --> R(["Đáp án 'ana'"])
```

Trượt cửa sổ băm cho một độ dài `L`:

```mermaid
flowchart TD
    S["Băm cửa sổ đầu, tính 26^L"] --> N["Trượt sang phải:<br/>h = h·26 + ký tự mới - ký tự cũ·26^L"]
    N --> Q{"h đã có trong bảng?"}
    Q -- "Chưa" --> P["Lưu h với vị trí hiện tại"] --> N
    Q -- "Có" --> V{"So sánh chuỗi thật:<br/>bằng nhau?"}
    V -- "Có" --> F(["Tìm thấy: trả vị trí"])
    V -- "Không, va chạm" --> P
```

### Các bước giải

1. Tìm kiếm nhị phân `L` trong `1..n-1`, ghi nhớ đáp án tốt nhất (ban đầu rỗng).
2. Hàm `find(L)`: băm cửa sổ đầu, tính `26^L mod M`; với mỗi cửa sổ tiếp theo cập nhật băm, tra bảng; nếu trùng băm thì so sánh chuỗi thật với các vị trí đã lưu, bằng nhau thì trả vị trí; nếu không thì lưu vị trí. Hết chuỗi trả -1.
3. Nếu `find(mid) >= 0`: lưu chuỗi con, `lo = mid + 1`; ngược lại `hi = mid - 1`.
4. Trả chuỗi con đã lưu.

### Độ phức tạp

- **Thời gian:** O(n log n) kỳ vọng: O(log n) lần kiểm tra, mỗi lần O(n) cộng chi phí so sánh khi va chạm (hiếm).
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- **Tìm kiếm nhị phân trên đáp án** áp dụng được khi tính chất "khả thi" đơn điệu theo đáp án; ở đây là "lặp lại được" theo độ dài.
- **Rolling hash** biến so sánh chuỗi con O(L) thành O(1); nhớ xử lý số âm khi trừ và giữ tích trong giới hạn kiểu số.
- Luôn **xác minh khi băm trùng** (hoặc dùng hai mô-đun) nếu cần đáp án chắc chắn đúng.
- Cách tất định khác: mảng hậu tố kèm mảng LCP, đáp án là LCP lớn nhất giữa hai hậu tố kề nhau.

### Bài nâng cao gợi ý

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187): cùng ý tưởng cửa sổ băm nhưng độ dài cố định, bài khởi động tốt.
- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718): tìm đoạn chung dài nhất của hai mảng, giải bằng DP hoặc nhị phân kèm rolling hash.
- [1316. Distinct Echo Substrings](#p1316): đếm chuỗi con dạng `aa` bằng băm tiền tố.
- [214. Shortest Palindrome](#p0214): một ứng dụng khác của băm chuỗi (hoặc KMP).

### Bài liên quan (cùng tag)

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Boyer–Moore String-Search Algorithm, Hash Function, Rolling Hash, Sliding Window, String, Z Algorithm)
- [1316. Distinct Echo Substrings](#p1316) (Hash Function, Rolling Hash, String, Suffix Array, Suffix Automaton, Suffix Tree)
- [1923. Longest Common Subpath](05-toan-va-bit.md#p1923) (Binary Search, Hash Function, Rolling Hash, Suffix Array, Suffix Automaton, Suffix Tree)
- [2223. Sum of Scores of Built Strings](#p2223) (Binary Search, Hash Function, Rolling Hash, String, Suffix Array, Z Algorithm)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Binary Search, Boyer–Moore String-Search Algorithm, Hash Function, Rolling Hash, String, Z Algorithm)
- [3008. Find Beautiful Indices in the Given Array II](#p3008) (Binary Search, Boyer–Moore String-Search Algorithm, Hash Function, Rolling Hash, String, Z Algorithm)

---

## <a id="p1071"></a>1071. Greatest Common Divisor of Strings

**Độ khó:** Dễ · **Tag:** Math, String, Euclidean Algorithm, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/greatest-common-divisor-of-strings/) · [Lời giải 4 ngôn ngữ](../../easy/1071-greatest-common-divisor-of-strings/)

### Bài toán hỏi gì

Một chuỗi `x` "chia hết" chuỗi `s` nếu `s` là `x` viết lặp lại một hoặc nhiều lần liên tiếp. Cho hai chuỗi, tìm chuỗi dài nhất chia hết cả hai; nếu không có thì trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** thử mọi tiền tố của chuỗi ngắn hơn, từ dài đến ngắn, kiểm tra xem nó có lặp lại thành cả hai chuỗi không. Có tới `min(n, m)` ứng viên, mỗi lần kiểm tra O(n + m): O(min(n, m) · (n + m)).
- **Cải thiện bằng toán:** nếu `x` chia hết cả hai chuỗi thì độ dài của `x` phải chia hết cả `n` và `m`. Đây là bản sao của bài **ước chung lớn nhất** trên số nguyên.
- **Câu hỏi then chốt: khi nào có ước chung?** Nếu cả hai chuỗi đều là các bản sao của cùng một khối `x`, thì `str1 + str2` và `str2 + str1` đều là cùng số bản sao của `x`, nên **bằng nhau**. Chiều ngược lại cũng đúng: hai chuỗi "giao hoán được" khi ghép thì luôn là lũy thừa của cùng một khối. Vậy một phép so sánh duy nhất quyết định có đáp án hay không.
- Khi đã có khối chung, khối dài nhất có độ dài đúng bằng `gcd(n, m)`, và vì nó là tiền tố của cả hai, chỉ cần cắt `str1[0 : gcd]`.

### Kiến thức cần có trước

- Thuật toán Euclid: `gcd(a, b) = gcd(b, a mod b)`.
- Nối và so sánh chuỗi.

### Ý tưởng và sơ đồ

Toàn bộ lời giải là hai câu hỏi:

```mermaid
flowchart TD
    A["str1, str2"] --> B{"str1 + str2 = str2 + str1?"}
    B -- "Không" --> E(["Trả về chuỗi rỗng"])
    B -- "Có" --> C["g = gcd(len1, len2)"]
    C --> D(["Trả về str1[0 : g]"])
```

Ví dụ `"ABABAB"` (6) và `"ABAB"` (4): hai cách ghép đều là `"ABABABABAB"`, `gcd(6, 4) = 2`, đáp án `"AB"`. Euclid trên độ dài:

```mermaid
flowchart LR
    S["(6, 4)"] --> T["(4, 2)"] --> U["(2, 0)"] --> R(["gcd = 2"])
```

Với `"ABAB"` và `"ABA"`: `"ABABABA"` khác `"ABAABAB"`, nên không có ước chung, dù gcd của độ dài là 1.

### Các bước giải

1. Nếu `str1 + str2 != str2 + str1`, trả về `""`.
2. Tính `g = gcd(len(str1), len(str2))` bằng thuật toán Euclid.
3. Trả về `g` ký tự đầu của `str1`.

### Độ phức tạp

- **Thời gian:** O(n + m) cho phép ghép và so sánh; gcd chỉ mất O(log) bước.
- **Bộ nhớ:** O(n + m) cho hai chuỗi ghép.

### Sau bài này bạn nên biết

- Nhiều khái niệm số học (ước, gcd, lũy thừa) có bản tương tự trên chuỗi; hãy thử "dịch" bài toán sang số.
- **Mẹo giao hoán:** `a + b == b + a` khi và chỉ khi `a` và `b` là lũy thừa của cùng một chuỗi.
- Đừng bỏ qua bước kiểm tra; chỉ tính gcd độ dài sẽ cho đáp án sai khi hai chuỗi không cùng khối.

### Bài nâng cao gợi ý

- [459. Repeated Substring Pattern](#p0459): hỏi một chuỗi có phải là lặp của một khối ngắn hơn không, có mẹo ghép chuỗi tương tự.
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914): dùng gcd của các tần suất để chia bộ bài thành nhóm bằng nhau.
- [1979. Find Greatest Common Divisor of Array](05-toan-va-bit.md#p1979): luyện thuật toán Euclid trên số.

### Bài liên quan (cùng tag)

- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592) (Euclidean Algorithm, Greatest Common Divisor, Math, String)
- [1447. Simplified Fractions](05-toan-va-bit.md#p1447) (Euclidean Algorithm, Greatest Common Divisor, Math, String)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [365. Water and Jug Problem](05-toan-va-bit.md#p0365) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [780. Reaching Points](05-toan-va-bit.md#p0780) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Euclidean Algorithm, Greatest Common Divisor, Math)

---

## <a id="p1078"></a>1078. Occurrences After Bigram

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/occurrences-after-bigram/) · [Lời giải 4 ngôn ngữ](../../easy/1078-occurrences-after-bigram/)

### Bài toán hỏi gì

Cho một câu gồm các từ cách nhau bởi dấu cách và hai từ `first`, `second`. Liệt kê theo thứ tự xuất hiện mọi từ đứng **ngay sau** một cặp liên tiếp "`first` `second`".

### Cách nghĩ

- **Đổi đơn vị xử lý:** đề nói về từ, không phải ký tự. Việc đầu tiên là tách câu thành mảng từ; sau đó bài toán trên chuỗi trở thành bài toán trên mảng.
- **Câu hỏi đúng:** một từ nằm trong đáp án khi và chỉ khi hai từ đứng ngay trước nó là `first` rồi `second`. Vậy chỉ cần nhìn qua một **cửa sổ ba từ** trượt dọc mảng.
- Có cần lo các lần khớp chồng lên nhau không? Ví dụ `"a a a a"` với cặp `("a", "a")`. Mỗi cửa sổ được xét độc lập nên các lần khớp chồng nhau tự động được đếm đúng, không cần xử lý đặc biệt.
- Cách tìm chuỗi con `"first second "` trực tiếp trong văn bản dễ sai: có thể khớp giữa chừng một từ dài hơn (ví dụ `"ba good"` chứa `"a good"`). Làm việc trên mảng từ loại bỏ hẳn lỗi này.

### Kiến thức cần có trước

- Tách chuỗi theo dấu cách (`split`).
- Duyệt mảng với chỉ số và cửa sổ cố định độ dài, như trong [1. Two Sum](01-mang-va-bang-bam.md#p0001) ta duyệt một lượt và nhìn quanh phần tử hiện tại.

### Ý tưởng và sơ đồ

Với câu `"we will we will rock you"`, cặp `("we", "will")`:

```mermaid
flowchart LR
    W0["i = 0<br/>we · will · we"] -- "khớp" --> R0["lấy 'we'"]
    W1["i = 1<br/>will · we · will"] -- "không khớp" --> X1["bỏ qua"]
    W2["i = 2<br/>we · will · rock"] -- "khớp" --> R2["lấy 'rock'"]
    W3["i = 3<br/>will · rock · you"] -- "không khớp" --> X3["bỏ qua"]
```

Kết quả là `["we", "rock"]`. Lưu ý từ `we` ở vị trí 2 vừa là **đáp án** của cửa sổ đầu, vừa là **phần đầu** của cửa sổ thứ ba: đó chính là hiện tượng chồng lấn mà cửa sổ trượt xử lý tự nhiên.

### Các bước giải

1. Tách câu thành mảng `words`.
2. Với mỗi `i` từ `0` đến `len(words) - 3`: nếu `words[i] == first` và `words[i + 1] == second` thì thêm `words[i + 2]` vào kết quả.
3. Trả về danh sách kết quả.

### Độ phức tạp

- **Thời gian:** O(n) theo độ dài câu: tách một lần, duyệt một lần.
- **Bộ nhớ:** O(n) cho mảng từ.

### Sau bài này bạn nên biết

- Chọn đúng **đơn vị** (từ thay vì ký tự) thường làm bài toán chuỗi đơn giản và ít lỗi hơn hẳn.
- Cửa sổ kích thước cố định: điều kiện dừng là `i + k - 1 < n`; sai một đơn vị ở đây là lỗi phổ biến nhất.
- Câu có ít hơn ba từ thì vòng lặp không chạy và đáp án rỗng, không cần xử lý riêng.

### Bài nâng cao gợi ý

- [58. Length of Last Word](#p0058): một bài tách từ đơn giản khác, chú ý dấu cách ở cuối.
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): tách và đảo thứ tự từ, có dấu cách thừa.
- [884. Uncommon Words from Two Sentences](01-mang-va-bang-bam.md#p0884): tách từ rồi đếm tần suất bằng bảng băm.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1108"></a>1108. Defanging an IP Address

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/defanging-an-ip-address/) · [Lời giải 4 ngôn ngữ](../../easy/1108-defanging-an-ip-address/)

### Bài toán hỏi gì

Cho một địa chỉ IPv4 dạng có dấu chấm, trả về chuỗi giống hệt nhưng mỗi dấu `.` được thay bằng `[.]`.

### Cách nghĩ

- Bài rất đơn giản, nhưng có một điểm đáng học: **chuỗi là bất biến** trong Python, JavaScript, TypeScript và C#. Không thể "sửa tại chỗ" một ký tự thành ba ký tự; ta phải **dựng chuỗi mới**.
- **Cách dựng chuỗi kém:** nối từng mảnh bằng `s = s + ...` trong vòng lặp. Ở nhiều ngôn ngữ, mỗi phép nối tạo một chuỗi mới và sao chép toàn bộ, nên tổng chi phí có thể thành O(n²). Với chuỗi ngắn như địa chỉ IP thì không đáng kể, nhưng thói quen này gây hại ở bài lớn.
- **Cách dựng chuỗi tốt:** gom các mảnh vào một danh sách (hoặc `StringBuilder` trong C#) rồi nối **một lần** ở cuối, O(n).
- Thư viện chuẩn cũng có sẵn: `address.replace(".", "[.]")` (Python), `address.replaceAll(".", "[.]")` (JS/TS), `address.Replace(".", "[.]")` (C#). Trong thực tế dùng hàm có sẵn là hợp lý; lời giải viết vòng lặp để thấy rõ cơ chế.

### Kiến thức cần có trước

- Chuỗi bất biến và chi phí của phép nối chuỗi.
- `StringBuilder` (C#) hoặc mẫu "gom vào mảng rồi `join`" (Python, JS).

### Ý tưởng và sơ đồ

Mỗi ký tự đi qua một quyết định đơn giản:

```mermaid
flowchart TD
    C["Đọc ký tự ch"] --> Q{"ch là '.'?"}
    Q -- "Có" --> A["Thêm '[.]' vào danh sách"]
    Q -- "Không" --> B["Thêm ch vào danh sách"]
    A --> N["Ký tự tiếp theo"]
    B --> N
    N --> J(["Hết chuỗi: nối danh sách một lần"])
```

Ví dụ `1.1.1.1`:

```mermaid
flowchart LR
    S["1 . 1 . 1 . 1"] --> P["1, [.], 1, [.], 1, [.], 1"]
    P --> R(["1[.]1[.]1[.]1"])
```

### Các bước giải

1. Tạo danh sách rỗng (hoặc `StringBuilder`).
2. Duyệt từng ký tự: nếu là `.` thì thêm `[.]`, ngược lại thêm chính ký tự đó.
3. Nối danh sách thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xử lý một lần và nối một lần.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Chuỗi bất biến: thay đổi độ dài nghĩa là dựng chuỗi mới.
- Tránh nối chuỗi lặp đi lặp lại trong vòng lặp; dùng danh sách + `join` hoặc `StringBuilder`.
- Biết các hàm thay thế có sẵn và để ý: một số hàm nhận **biểu thức chính quy**, trong đó dấu `.` khớp với mọi ký tự (ví dụ `replace` với regex trong JS phải viết `/\./g`).

### Bài nâng cao gợi ý

- [93. Restore IP Addresses](09-quay-lui.md#p0093): khôi phục mọi địa chỉ IP hợp lệ từ một chuỗi số, dùng quay lui.
- [468. Validate IP Address](#p0468): kiểm tra một chuỗi là IPv4, IPv6 hay không hợp lệ; luyện tách chuỗi và xử lý trường hợp biên.
- [929. Unique Email Addresses](01-mang-va-bang-bam.md#p0929): chuẩn hóa chuỗi theo quy tắc rồi đếm bằng tập hợp.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1138"></a>1138. Alphabet Board Path

**Độ khó:** Trung bình · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/alphabet-board-path/) · [Lời giải 4 ngôn ngữ](../../medium/1138-alphabet-board-path/)

### Bài toán hỏi gì

Các chữ cái `a` đến `z` được xếp năm chữ một hàng, nên hàng cuối chỉ có mỗi `z`. Con trỏ bắt đầu ở `a`, có thể đi lên, xuống, trái, phải hoặc bấm `!` để gõ chữ đang đứng. Hãy tạo chuỗi thao tác ngắn nhất gõ ra một từ cho trước mà không bao giờ đi ra ngoài bảng; chuỗi ngắn nhất nào cũng được chấp nhận.

### Cách nghĩ

- **Ngây thơ:** chạy BFS trên bảng giữa mỗi cặp chữ liên tiếp để tìm đường ngắn nhất. Đúng nhưng thừa: bảng gần như là lưới chữ nhật đầy đủ.
- **Quan sát:** chữ `ch` nằm ở hàng `(ch - 'a') / 5`, cột `(ch - 'a') % 5`. Trên lưới không vật cản, số bước ít nhất giữa hai ô là **khoảng cách Manhattan**, nên đáp án chỉ là một "cú nhảy thẳng" cho mỗi chữ cộng một `!`.
- **Câu hỏi then chốt:** chỗ nào lưới không đầy đủ? Chỉ hàng cuối: ô `(5, 0)` là `z`, các ô `(5, 1..4)` không tồn tại. Đường đi chỉ hỏng nếu nó bước vào hàng 5 ở cột lớn hơn 0.
- Hai tình huống nguy hiểm: **đi tới** `z` từ cột lớn (đi xuống trước sẽ rơi ra ngoài) và **rời khỏi** `z` sang cột lớn (đi phải trước sẽ rơi ra ngoài).
- **Một thứ tự cố định giải quyết cả hai:** luôn đi **lên và trái trước**, **xuống và phải sau**. Đi lên hay trái chỉ làm toạ độ nhỏ đi nên không thể ra ngoài; khi bắt đầu đi xuống hàng 5 thì ta đã ở cột 0 rồi. Thứ tự đổi không làm đường dài thêm, nên vẫn là ngắn nhất.

### Kiến thức cần có trước

- Đổi chỉ số một chiều sang toạ độ lưới bằng phép chia nguyên và chia lấy dư.
- Khoảng cách Manhattan trên lưới bốn hướng.
- Lặp chuỗi ký tự (`"U" * k`, `repeat`, `StringBuilder.Append(c, k)`).

### Ý tưởng và sơ đồ

Mỗi chữ cái xử lý theo cùng một khuôn:

```mermaid
flowchart TD
    S["Đang ở (r, c), chữ tiếp theo ở (nr, nc)"] --> U{"nr < r?"}
    U -- "Có" --> UM["thêm 'U' × (r - nr)"]
    U -- "Không" --> L
    UM --> L{"nc < c?"}
    L -- "Có" --> LM["thêm 'L' × (c - nc)"]
    L -- "Không" --> D
    LM --> D{"nr > r?"}
    D -- "Có" --> DM["thêm 'D' × (nr - r)"]
    D -- "Không" --> R
    DM --> R{"nc > c?"}
    R -- "Có" --> RM["thêm 'R' × (nc - c)"]
    R -- "Không" --> P
    RM --> P["thêm '!', cập nhật (r, c) = (nr, nc)"]
```

Vì sao thứ tự quan trọng: đi từ `e` ở `(0, 4)` tới `z` ở `(5, 0)`.

```mermaid
flowchart LR
    E["e (0, 4)"] -- "sai: xuống trước" --> BAD["(5, 4): không tồn tại"]
    E -- "đúng: trái 4 bước" --> A["a (0, 0)"]
    A -- "xuống 5 bước" --> Z["z (5, 0)"]
```

Cả hai đường đều dài 9 bước, nhưng chỉ đường "trái trước, xuống sau" nằm trong bảng. Chiều ngược lại, từ `z` về `e`: "lên trước, phải sau".

### Các bước giải

1. Bắt đầu tại `(r, c) = (0, 0)`.
2. Với mỗi chữ trong từ, tính `(nr, nc)`.
3. Thêm các bước `U` nếu `nr < r`, rồi `L` nếu `nc < c`.
4. Thêm các bước `D` nếu `nr > r`, rồi `R` nếu `nc > c`.
5. Thêm `!` và gán `(r, c) = (nr, nc)`.
6. Ghép tất cả thành chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chữ tốn tối đa 9 bước di chuyển cộng một `!`.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi lưới gần như đầy đủ, đừng vội BFS: khoảng cách Manhattan đã cho đáp án, chỉ cần xử lý riêng **vùng khuyết**.
- Mẹo **chọn thứ tự di chuyển an toàn** (giảm toạ độ trước, tăng sau) tránh được ô không tồn tại mà không cần thêm điều kiện đặc biệt cho `z`.
- Trường hợp biên: chữ lặp lại (chỉ thêm `!`), từ bắt đầu bằng `a`, đi vào rồi ra khỏi `z` liên tiếp.
- Bài có nhiều đáp án đúng; kiểm thử nên mô phỏng đường đi và so độ dài với tổng khoảng cách, không so với một chuỗi cố định.

### Bài nâng cao gợi ý

- [1320. Minimum Distance to Type a Word Using Two Fingers](10-quy-hoach-dong.md#p1320): cùng kiểu bảng chữ và khoảng cách Manhattan, nhưng hai ngón tay nên cần quy hoạch động.
- [514. Freedom Trail](10-quy-hoach-dong.md#p0514): gõ chữ bằng vòng xoay, chọn vị trí tối ưu bằng quy hoạch động.
- [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874): mô phỏng di chuyển trên lưới có vật cản.
- [657. Robot Return to Origin](#p0657): bài nhập môn về chuỗi lệnh U/D/L/R.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)

---

## <a id="p1147"></a>1147. Longest Chunked Palindrome Decomposition

**Độ khó:** Khó · **Tag:** Two Pointers, String, Dynamic Programming, Greedy, Rolling Hash, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-chunked-palindrome-decomposition/) · [Lời giải 4 ngôn ngữ](../../hard/1147-longest-chunked-palindrome-decomposition/)

### Bài toán hỏi gì

Cắt một chuỗi thành nhiều mảnh nhất có thể sao cho dãy mảnh "đối xứng": mảnh đầu bằng mảnh cuối, mảnh thứ hai bằng mảnh áp chót, và cứ thế (mảnh ở giữa có thể đứng một mình). Trả về số mảnh lớn nhất.

### Cách nghĩ

- **Ngây thơ:** quy hoạch động trên đoạn `[i, j)`: thử mọi độ dài cho cặp mảnh ngoài cùng rồi đệ quy vào trong. Có O(n) trạng thái (vì `i + j` luôn bằng `n`, đoạn còn lại luôn nằm giữa), mỗi trạng thái thử O(n) độ dài và so sánh O(n): O(n³). Chạy được nhưng nặng.
- **Câu hỏi then chốt:** ở mỗi bước, có cần thử **mọi** độ dài không? Hay luôn chọn được cặp **ngắn nhất** khớp nhau?
- **Lý do tham lam đúng:** giả sử phương án tốt nhất dùng cặp dài `P ... P`, trong khi tồn tại tiền tố ngắn hơn `p` bằng hậu tố cùng độ dài. Khi đó `p` vừa là tiền tố vừa là hậu tố của `P` (gọi là một **biên**, border, của `P`). Biên ngắn nhất của một chuỗi luôn không quá nửa độ dài chuỗi (nếu dài hơn, nó tự chồng lên mình và sinh ra một biên ngắn hơn). Vậy `P = p + giữa + p`, và ở mỗi đầu ta tách `P` thành ba mảnh `p`, `giữa`, `p` (hai mảnh `p`, `p` nếu `giữa` rỗng). Dãy mảnh vẫn đối xứng mà số mảnh chỉ tăng, nên chọn cặp ngắn nhất không bao giờ thiệt.
- **Kết quả:** đi từ hai đầu vào trong, mỗi lần tìm độ dài nhỏ nhất `L` để tiền tố bằng hậu tố, cộng 2, thu hẹp. Không độ dài nào khớp thì phần giữa là một mảnh cuối. Với n ≤ 1000, so sánh trực tiếp cho O(n²) là đủ; băm cuộn (rolling hash) đưa mỗi lần so sánh về O(1).

### Kiến thức cần có trước

- Hai con trỏ đi từ hai đầu vào giữa, như [125. Valid Palindrome](02-hai-con-tro.md#p0125).
- Khái niệm tiền tố, hậu tố và biên (border) của chuỗi; tiền đề cho KMP ở [28. Find the Index of the First Occurrence in a String](#p0028).
- Tư duy tham lam và cách chứng minh "lựa chọn tham lam không làm hỏng phương án tối ưu".

### Ý tưởng và sơ đồ

Vết chạy trên `"ghiabcdefhelloadamhelloabcdefghi"`:

```mermaid
flowchart TD
    S0["toàn chuỗi"] --> A["L = 3: 'ghi' = 'ghi'<br/>+2, còn 'abcdefhelloadamhelloabcdef'"]
    A --> B["L = 6: 'abcdef' = 'abcdef'<br/>+2, còn 'helloadamhello'"]
    B --> C["L = 5: 'hello' = 'hello'<br/>+2, còn 'adam'"]
    C --> D["L = 1: 'a' vs 'm' khác<br/>L = 2: 'ad' vs 'am' khác<br/>2L vượt quá phần còn lại"]
    D --> R(["'adam' là một mảnh: tổng 7"])
```

Vòng lặp tham lam ở mỗi bước:

```mermaid
flowchart TD
    M["Phần giữa text[i:j]"] --> E{"i < j?"}
    E -- "Không" --> DONE(["Trả số mảnh"])
    E -- "Có" --> T["L = 1"]
    T --> F{"2L ≤ j - i?"}
    F -- "Không" --> ONE(["Cộng 1 cho phần giữa, dừng"])
    F -- "Có" --> K{"text[i:i+L] = text[j-L:j]?"}
    K -- "Có" --> P["Cộng 2, i += L, j -= L"] --> M
    K -- "Không" --> INC["L += 1"] --> F
```

### Các bước giải

1. Đặt `i = 0`, `j = n`, `count = 0`.
2. Khi `i < j`: thử `L = 1, 2, ...` với `2L ≤ j - i`.
3. Gặp `L` đầu tiên có `text[i:i+L] == text[j-L:j]`: `count += 2`, `i += L`, `j -= L`, quay lại bước 2.
4. Không có `L` nào khớp: trả `count + 1`.
5. Phần giữa rỗng: trả `count`.

### Độ phức tạp

- **Thời gian:** O(n²) trong trường hợp xấu, do so sánh chuỗi con trực tiếp; O(n) kỳ vọng với băm cuộn.
- **Bộ nhớ:** O(n) cho các chuỗi con tạm (O(1) nếu so sánh tại chỗ như bản C#).

### Sau bài này bạn nên biết

- Bài gắn nhãn "Dynamic Programming" vẫn có thể có lời giải tham lam đẹp hơn; hãy luôn hỏi "lựa chọn nhỏ nhất có an toàn không?".
- Cách chứng minh tham lam bằng **lập luận trao đổi**: biến một phương án tối ưu bất kỳ thành phương án bắt đầu bằng lựa chọn tham lam mà không tệ hơn.
- Biên (border) của chuỗi là khái niệm trung tâm của KMP và hàm tiền tố; tính chất "biên ngắn nhất không quá nửa chuỗi" rất hữu ích.
- Điều kiện `2L ≤ j - i` ngăn hai mảnh chồng nhau; quên nó sẽ đếm sai với chuỗi như `"aaa"`.

### Bài nâng cao gợi ý

- [1392. Longest Happy Prefix](#p1392): tìm biên dài nhất của chuỗi bằng hàm tiền tố hoặc băm cuộn.
- [214. Shortest Palindrome](#p0214): dùng tiền tố/hậu tố khớp nhau (KMP) để tìm tiền tố đối xứng dài nhất.
- [1316. Distinct Echo Substrings](#p1316): băm cuộn để so sánh hai nửa chuỗi con trong O(1).
- [28. Find the Index of the First Occurrence in a String](#p0028): nền tảng so khớp chuỗi, nơi KMP xuất hiện lần đầu.

### Bài liên quan (cùng tag)

- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Dynamic Programming, Greedy, Hash Function, Rolling Hash, String)
- [3292. Minimum Number of Valid Strings to Form Target II](#p3292) (Dynamic Programming, Greedy, Hash Function, Rolling Hash, String)
- [1960. Maximum Product of the Length of Two Palindromic Substrings](#p1960) (Hash Function, Rolling Hash, String, Two Pointers)
- [2430. Maximum Deletions on a String](10-quy-hoach-dong.md#p2430) (Dynamic Programming, Hash Function, Rolling Hash, String)
- [2472. Maximum Number of Non-overlapping Palindrome Substrings](10-quy-hoach-dong.md#p2472) (Dynamic Programming, Greedy, String, Two Pointers)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Hash Function, Rolling Hash, String, Two Pointers)

---

## <a id="p1156"></a>1156. Swap For Longest Repeated Character Substring

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/swap-for-longest-repeated-character-substring/) · [Lời giải 4 ngôn ngữ](../../medium/1156-swap-for-longest-repeated-character-substring/)

### Bài toán hỏi gì

Được đổi chỗ hai ký tự của chuỗi nhiều nhất một lần. Trả về độ dài lớn nhất của một đoạn liên tiếp chỉ gồm một loại ký tự sau khi đổi.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp vị trí để đổi (O(n²) cặp), mỗi lần đo đoạn dài nhất O(n): O(n³). Quá chậm với n tới 2·10⁴.
- **Thu gọn chuỗi:** điều quan trọng không phải từng ký tự mà là các **khối liền nhau** (run) của cùng một ký tự. Ví dụ `"aaabaaa"` là `aaa | b | aaa`.
- **Một lần đổi giúp được gì?** Chỉ hai kiểu:
  1. **Nối dài một khối** thêm 1: mang một ký tự `c` từ chỗ khác đặt cạnh khối `c`. Được `len + 1`, nhưng chỉ khi còn ký tự `c` ở ngoài khối.
  2. **Hàn hai khối** cách nhau đúng một ký tự khác (`ccc x ccc`): đổi `x` với một `c` ở chỗ khác, được `trái + phải + 1`. Nếu không còn `c` thứ ba, buộc phải lấy `c` từ chính một trong hai khối, chỉ được `trái + phải`.
- **Mẹo gộp điều kiện:** cả hai trường hợp đều viết được là `min(ứng viên, tổng số c)`, vì ta không thể có đoạn `c` dài hơn số ký tự `c` hiện có. Một phép `min` xử lý gọn mọi trường hợp "không đủ ký tự để mượn".
- Không đổi gì cũng đã được bao: `min(len + 1, tổng) ≥ len`.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm hoặc mảng 26 ô.
- Nén chuỗi thành các khối (run-length encoding).
- Tư duy cửa sổ trượt "cho phép một lỗi", như [424. Longest Repeating Character Replacement](03-cua-so-truot.md#p0424).

### Ý tưởng và sơ đồ

Nén `"aaabaaa"` thành các khối và xét hai kiểu đổi:

```mermaid
flowchart LR
    R1["a × 3"] --> R2["b × 1"] --> R3["a × 3"]
    R2 -. "khối dài 1, hai bên cùng là 'a'" .-> J["Hàn: 3 + 3 + 1 = 7<br/>nhưng tổng 'a' = 6"]
    J --> A(["min(7, 6) = 6"])
```

Với `"aaabaaaca"` có thêm một `a` ở cuối để mượn, nên hàn được trọn 3 + 3 + 1 = 7.

Quyết định cho mỗi khối:

```mermaid
flowchart TD
    K["Khối (c, len) ở vị trí i"] --> E["Ứng viên 1: min(len + 1, tổng[c])"]
    K --> Q{"len = 1 và khối i-1, i+1<br/>cùng ký tự d?"}
    Q -- "Có" --> J["Ứng viên 2:<br/>min(trái + phải + 1, tổng[d])"]
    Q -- "Không" --> S["Bỏ qua"]
    E --> B["Cập nhật đáp án"]
    J --> B
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi ký tự.
2. Nén chuỗi thành danh sách khối `(ký tự, độ dài)`.
3. Với mỗi khối, cập nhật đáp án bằng `min(len + 1, tổng[ký tự])`.
4. Với mỗi khối dài 1 mà hai khối hai bên cùng ký tự `d`, cập nhật bằng `min(trái + phải + 1, tổng[d])`.
5. Trả đáp án.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm, một lượt nén, một lượt duyệt khối.
- **Bộ nhớ:** O(n) cho danh sách khối, O(1) cho bảng đếm 26 ô.

### Sau bài này bạn nên biết

- **Nén thành khối** thường biến bài chuỗi rối rắm thành vài trường hợp rõ ràng trên các khối.
- Dùng `min(ứng viên, tổng số)` để xử lý gọn trường hợp "không có ký tự để mượn", thay vì nhiều nhánh `if`.
- Cạm bẫy: chỉ hàn được hai khối khi khoảng cách giữa chúng **đúng một** ký tự; khoảng cách hai ký tự trở lên thì một lần đổi không đủ.
- Cách khác là cửa sổ trượt cho mỗi ký tự với tối đa một ký tự lạ, rồi cũng chặn bằng tổng số ký tự đó.

### Bài nâng cao gợi ý

- [424. Longest Repeating Character Replacement](03-cua-so-truot.md#p0424): thay tối đa `k` ký tự thay vì một lần đổi chỗ; cửa sổ trượt kinh điển.
- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): cửa sổ trượt cho phép tối đa `k` số 0.
- [2024. Maximize the Confusion of an Exam](03-cua-so-truot.md#p2024): cùng mẫu cửa sổ với hai loại ký tự.
- [1446. Consecutive Characters](#p1446): bài khởi động về đo khối ký tự liền nhau.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](03-cua-so-truot.md#p0076) (Hash Table, Sliding Window, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Hash Table, Sliding Window, String)
- [424. Longest Repeating Character Replacement](03-cua-so-truot.md#p0424) (Hash Table, Sliding Window, String)

---

## <a id="p1163"></a>1163. Last Substring in Lexicographical Order

**Độ khó:** Khó · **Tag:** Two Pointers, String, Lyndon Factorization · [Đề bài trên LeetCode](https://leetcode.com/problems/last-substring-in-lexicographical-order/) · [Lời giải 4 ngôn ngữ](../../hard/1163-last-substring-in-lexicographical-order/)

### Bài toán hỏi gì

Trong mọi chuỗi con của một chuỗi, hãy trả về chuỗi con đứng **cuối cùng** theo thứ tự từ điển.

### Cách nghĩ

- **Quan sát đầu tiên:** đáp án luôn là một **hậu tố**. Nếu chuỗi con `s[i..j]` chưa chạm cuối chuỗi, kéo dài nó đến hết chuỗi chỉ làm nó lớn hơn (một chuỗi đứng sau tiền tố của nó trong từ điển). Vậy chỉ cần so sánh n hậu tố.
- **Ngây thơ:** so từng hậu tố với hậu tố tốt nhất hiện tại. Mỗi lần so sánh tới O(n), tổng O(n²): với chuỗi như `"aaaa...a"` dài 4·10^5 thì quá chậm.
- Cải tiến hiển nhiên: hậu tố tốt nhất phải bắt đầu bằng chữ cái lớn nhất. Nhưng khi chữ cái lớn nhất xuất hiện nhiều lần (`"zazbz..."`), vẫn phải so sánh nhiều ứng viên.
- **Câu hỏi mở khóa:** khi so hai ứng viên `i` và `j` và thấy chúng giống nhau `k` ký tự rồi khác ở vị trí thứ `k`, ta học được gì *ngoài* việc ai thắng?
  - Giả sử `s[i+k] < s[j+k]`, tức `j` thắng `i`. Xét bất kỳ điểm bắt đầu `i + t` với `0 ≤ t ≤ k`: nó có cùng phần còn lại như `j + t` cho tới vị trí khác biệt, rồi cũng thua ở đúng ký tự đó. Vậy **mọi điểm từ `i` đến `i + k` đều bị loại**, không chỉ riêng `i`.
  - Ngược lại, mọi điểm từ `j` đến `j + k` đều bị loại.
- Nhờ nhảy qua cả khối `k + 1` vị trí, tổng công việc là tuyến tính, giống tinh thần của KMP: không bao giờ so lại những gì đã biết.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển.
- Kỹ thuật hai con trỏ trên chuỗi.
- (Không bắt buộc) ý tưởng "không so lại phần đã khớp" của KMP ([28. Find the Index of the First Occurrence in a String](#p0028)).

### Ý tưởng và sơ đồ

Ba biến: `i` (ứng viên tốt nhất), `j` (kẻ thách đấu), `k` (độ dài phần chung).

```mermaid
flowchart TD
    S["i = 0, j = 1, k = 0"] --> L{"j + k < n?"}
    L -- "Không" --> R(["trả s[i:]"])
    L -- "Có" --> C{"so s[i+k] với s[j+k]"}
    C -- "bằng" --> K["k += 1"] --> L
    C -- "s[i+k] nhỏ hơn" --> A["loại i..i+k<br/>i = max(i+k+1, j)<br/>j = i+1, k = 0"] --> L
    C -- "s[i+k] lớn hơn" --> B["loại j..j+k<br/>j = j+k+1, k = 0"] --> L
```

Lần theo `s = "cacacb"` (n = 6):

```mermaid
flowchart LR
    P1["i=0, j=1<br/>'c' > 'a' → j = 2"] --> P2["i=0, j=2<br/>khớp 'cac' (k=3)<br/>s[3]='a' < s[5]='b'"]
    P2 --> P3["loại 0..3<br/>i = max(4, 2) = 4, j = 5"]
    P3 --> P4["i=4, j=5<br/>'c' > 'b' → j = 6"]
    P4 --> P5(["j + k = 6 → trả 'cb'"])
```

Để ý bước P3: một lần so sánh thua đã loại cả bốn điểm bắt đầu 0, 1, 2, 3. Vì sao lấy `max(i+k+1, j)`? Nếu `j` nằm trong khối bị loại thì nhảy qua khối; nếu `j` nằm xa hơn (đã vượt qua) thì chính `j` là ứng viên tiếp theo tốt nhất.

### Các bước giải

1. Đặt `i = 0`, `j = 1`, `k = 0`.
2. Khi `j + k < n`:
   - Nếu `s[i+k] == s[j+k]`: tăng `k`.
   - Nếu `s[i+k] < s[j+k]`: `i = max(i+k+1, j)`, `j = i+1`, `k = 0`.
   - Ngược lại: `j = j+k+1`, `k = 0`.
3. Trả về `s[i:]`.

### Độ phức tạp

- **Thời gian:** O(n). Mỗi bước khớp làm tăng `k`, và lần nhảy sau đó đưa `i` hoặc `j` tiến ít nhất `k + 1`, nên tổng số bước bị chặn bởi khoảng 2n đến 3n.
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- "Chuỗi con lớn nhất theo từ điển" luôn là một **hậu tố**; thu gọn không gian tìm kiếm trước khi tối ưu.
- Khi một phép so sánh thất bại sau `k` ký tự khớp, hãy hỏi: *thông tin này loại được những ứng viên nào khác?* Đây là gốc của các thuật toán tuyến tính trên chuỗi (KMP, Z-function, chuỗi xoay nhỏ nhất).
- Thuật toán này là "anh em" của thuật toán tìm phép xoay nhỏ nhất (minimum rotation) và liên quan đến phân tích Lyndon.
- Bẫy: quên `max(..., j)` khi cập nhật `i` có thể làm `i` lùi về vị trí đã bị loại.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](#p0028): KMP, cùng tư tưởng không so lại phần đã khớp.
- [899. Orderly Queue](#p0899): tìm chuỗi nhỏ nhất qua các phép xoay, liên quan trực tiếp đến kỹ thuật này.
- [1754. Largest Merge Of Two Strings](#p1754): quyết định tham lam dựa trên so sánh hậu tố.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](#p0028) (String, Two Pointers)
- [125. Valid Palindrome](02-hai-con-tro.md#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](02-hai-con-tro.md#p0165) (String, Two Pointers)
- [344. Reverse String](02-hai-con-tro.md#p0344) (String, Two Pointers)

---

## <a id="p1221"></a>1221. Split a String in Balanced Strings

**Độ khó:** Dễ · **Tag:** String, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/split-a-string-in-balanced-strings/) · [Lời giải 4 ngôn ngữ](../../easy/1221-split-a-string-in-balanced-strings/)

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm `L` và `R`, số chữ `L` bằng số chữ `R`. Cắt chuỗi thành các đoạn liên tiếp sao cho mỗi đoạn cũng có số `L` bằng số `R`, và trả về số đoạn nhiều nhất có thể.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt vết cắt, hoặc DP "số đoạn tối đa cho tiền tố i". Làm được nhưng thừa.
- **Câu hỏi mở khóa:** làm sao biết nhanh một đoạn có cân bằng không? Đếm `R` là +1, `L` là -1; một đoạn cân bằng khi tổng của nó bằng 0. Vậy với **số dư chạy** (running balance) từ đầu chuỗi, đoạn từ vết cắt trước đến vị trí `i` cân bằng đúng khi số dư tại `i` trở về 0.
- **Vì sao tham lam đúng?** Cắt ngay lần đầu số dư về 0 không bao giờ thiệt: phần còn lại vẫn có tổng 0 nên vẫn cắt tiếp được, và mọi điểm cắt mà một phương án khác dùng (đều là chỗ số dư bằng 0) vẫn còn nguyên cho ta dùng. Thực chất đáp án chính là **số lần số dư chạm 0**.
- Đây là cùng ý tưởng với kiểm tra ngoặc: `R` như mở ngoặc, `L` như đóng ngoặc (dù ở đây số dư được phép âm).

### Kiến thức cần có trước

- Tổng tiền tố / số dư chạy.
- Tư duy tham lam: vì sao lựa chọn sớm nhất không làm mất phương án tốt hơn.
- Bài ngoặc [20. Valid Parentheses](07-ngan-xep.md#p0020) (Valid Parentheses) cho trực giác về "số dư về 0".

### Ý tưởng và sơ đồ

Chạy tay với `s = "RLRRLLRLRL"`:

```mermaid
flowchart LR
    S(["Số dư 0"]) --> A["R: 1"] --> B["L: 0<br/>cắt, đếm 1"]
    B --> C["R: 1"] --> D["R: 2"] --> E["L: 1"] --> F["L: 0<br/>cắt, đếm 2"]
    F --> G["R: 1"] --> H["L: 0<br/>cắt, đếm 3"]
    H --> I["R: 1"] --> J["L: 0<br/>cắt, đếm 4"]
```

Bốn đoạn: `RL`, `RRLL`, `RL`, `RL`.

Quyết định tại mỗi ký tự rất đơn giản:

```mermaid
flowchart TD
    X["Đọc ký tự"] --> Q{"Là R?"}
    Q -- "Có" --> P["balance += 1"]
    Q -- "Không" --> M["balance -= 1"]
    P --> Z{"balance == 0?"}
    M --> Z
    Z -- "Có" --> C["pieces += 1"]
    Z -- "Không" --> X
    C --> X
```

### Các bước giải

1. Khởi tạo `balance = 0`, `pieces = 0`.
2. Duyệt từng ký tự: `R` thì cộng 1, `L` thì trừ 1.
3. Mỗi khi `balance` bằng 0, tăng `pieces`.
4. Trả về `pieces`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Biến "hai loại ký hiệu cân bằng" thành **+1 / -1** và theo dõi số dư chạy: đoạn cân bằng tương ứng với hai vị trí có cùng số dư.
- Khi muốn **tối đa số đoạn**, cắt ngay khi có thể thường là đúng; hãy luôn tự hỏi "cắt sớm có làm mất lựa chọn nào không?".
- Đề đảm bảo cả chuỗi cân bằng nên số dư cuối cùng là 0, đáp án luôn ít nhất 1.

### Bài nâng cao gợi ý

- [1021. Remove Outermost Parentheses](07-ngan-xep.md#p1021): cũng tách chuỗi ngoặc thành các khối nguyên thủy theo điểm số dư về 0.
- [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921): số dư chạy nhưng có xử lý khi số dư âm.
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769): cùng tư duy "cắt tham lam khi điều kiện khép kín được thỏa".
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525): đổi 0/1 thành -1/+1 rồi tìm đoạn dài nhất có tổng 0 bằng bảng băm tổng tiền tố.

### Bài liên quan (cùng tag)

- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Greedy, String)
- [1400. Construct K Palindrome Strings](#p1400) (Counting, Greedy, String)
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131) (Counting, Greedy, String)
- [2182. Construct String With Repeat Limit](#p2182) (Counting, Greedy, String)
- [2384. Largest Palindromic Number](#p2384) (Counting, Greedy, String)
- [3016. Minimum Number of Pushes to Type Word II](01-mang-va-bang-bam.md#p3016) (Counting, Greedy, String)

---

## <a id="p1233"></a>1233. Remove Sub-Folders from the Filesystem

**Độ khó:** Trung bình · **Tag:** Array, String, Depth-First Search, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/) · [Lời giải 4 ngôn ngữ](../../medium/1233-remove-sub-folders-from-the-filesystem/)

### Bài toán hỏi gì

Cho danh sách các đường dẫn thư mục tuyệt đối khác nhau, bỏ đi mọi thư mục nằm bên trong một thư mục khác cũng có trong danh sách, trả về phần còn lại theo thứ tự bất kỳ.

### Cách nghĩ

- **Ngây thơ:** với mỗi đường dẫn, so với mọi đường dẫn khác xem có phải thư mục cha không: O(n²) phép so sánh chuỗi, quá chậm với 4·10⁴ đường dẫn.
- **Cái bẫy đầu tiên:** "là thư mục con" **không** giống "bắt đầu bằng chuỗi". `/a/bc` bắt đầu bằng `/a/b` nhưng không nằm trong `/a/b`. Điều kiện đúng là bắt đầu bằng `cha + "/"`.
- **Câu hỏi mở khóa:** nếu sắp xếp các đường dẫn theo thứ tự từ điển, các thư mục con của `P` sẽ đứng ở đâu? Chúng đều có tiền tố `P/`, nên đứng **liền ngay sau** `P` thành một khối. Đường dẫn chỉ gồm chữ thường và `/`, mà `/` nhỏ hơn mọi chữ cái, nên `/a/...` luôn đứng trước `/ab`: không có đường dẫn lạ nào chen vào giữa `P` và khối con của nó.
- Vậy chỉ cần so mỗi đường dẫn với **thư mục cuối cùng được giữ lại**. Sắp xếp biến bài toán "so với tất cả" thành "so với một".
- Cách khác: dựng **trie** theo từng thành phần của đường dẫn, đánh dấu nút kết thúc thư mục; khi duyệt gặp nút đã đánh dấu thì dừng nhánh đó. Cách này không cần lập luận về thứ tự ký tự.

### Kiến thức cần có trước

- Sắp xếp chuỗi theo thứ tự từ điển và so sánh tiền tố.
- Trie (cây tiền tố): [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208), nếu muốn làm theo cách thứ hai.

### Ý tưởng và sơ đồ

Ví dụ `["/c/f", "/a/b", "/c/d/e", "/a", "/c/d"]`, sau khi sắp xếp:

```mermaid
flowchart LR
    S1["/a<br/>giữ (danh sách rỗng)"] --> S2["/a/b<br/>bắt đầu bằng '/a/'<br/>bỏ"]
    S2 --> S3["/c/d<br/>không bắt đầu bằng '/a/'<br/>giữ"]
    S3 --> S4["/c/d/e<br/>bắt đầu bằng '/c/d/'<br/>bỏ"]
    S4 --> S5["/c/f<br/>không bắt đầu bằng '/c/d/'<br/>giữ"]
    S5 --> R(["/a, /c/d, /c/f"])
```

Quy tắc cho mỗi đường dẫn:

```mermaid
flowchart TD
    X["Đường dẫn p (theo thứ tự đã sắp)"] --> Q{"Danh sách giữ rỗng<br/>hoặc p không bắt đầu bằng last + '/'?"}
    Q -- "Đúng" --> K["Giữ p, p thành last mới"]
    Q -- "Sai" --> D["Bỏ p: nằm trong last"]
```

Vì sao `/abc/d` không bị bỏ khi `last = /ab`? Vì nó không bắt đầu bằng `/ab/`. Dấu `/` nối thêm chính là chốt chặn.

### Các bước giải

1. Sắp xếp các đường dẫn.
2. Duyệt lần lượt; giữ đường dẫn `p` nếu danh sách giữ đang rỗng hoặc `p` không bắt đầu bằng `last + "/"`.
3. Trả về danh sách đã giữ.

### Độ phức tạp

- **Thời gian:** O(n · L · log n) cho việc sắp xếp n chuỗi dài tối đa L, cộng O(n · L) cho các phép so tiền tố.
- **Bộ nhớ:** O(n · L) cho bản sao đã sắp và kết quả.

### Sau bài này bạn nên biết

- **Sắp xếp để gom nhóm:** sau khi sắp, những thứ "có quan hệ" (ở đây là cha và con) nằm cạnh nhau, chỉ cần so với phần tử trước.
- Kiểm tra quan hệ cha-con trên đường dẫn phải kèm dấu phân cách, nếu không sẽ nhầm `/a/b` với `/a/bc`.
- Lập luận về thứ tự từ điển phụ thuộc vào tập ký tự; khi tập ký tự rộng hơn, trie là cách an toàn.

### Bài nâng cao gợi ý

- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208): nền tảng cho cách giải bằng trie.
- [1268. Search Suggestions System](16-cay-tien-to-trie.md#p1268): cũng kết hợp sắp xếp với tiền tố chung.
- [609. Find Duplicate File in System](01-mang-va-bang-bam.md#p0609): thêm một bài xử lý chuỗi đường dẫn trong hệ thống tệp.

### Bài liên quan (cùng tag)

- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Depth-First Search, String, Trie)
- [1948. Delete Duplicate Folders in System](16-cay-tien-to-trie.md#p1948) (Array, Depth-First Search, String, Trie)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String, Trie)
- [79. Word Search](09-quay-lui.md#p0079) (Array, Depth-First Search, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String, Trie)

---

## <a id="p1247"></a>1247. Minimum Swaps to Make Strings Equal

**Độ khó:** Trung bình · **Tag:** Math, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-swaps-to-make-strings-equal/) · [Lời giải 4 ngôn ngữ](../../medium/1247-minimum-swaps-to-make-strings-equal/)

### Bài toán hỏi gì

Hai chuỗi cùng độ dài, chỉ gồm chữ `x` và `y`. Mỗi lượt được đổi chỗ một ký tự của chuỗi thứ nhất với một ký tự của chuỗi thứ hai (vị trí bất kỳ). Tìm số lượt ít nhất để hai chuỗi giống nhau, hoặc -1 nếu không thể.

### Cách nghĩ

- **Ngây thơ:** coi mỗi cặp chuỗi là một trạng thái và BFS theo các phép đổi chỗ. Số trạng thái bùng nổ theo cấp số mũ, không khả thi.
- **Quan sát 1:** các vị trí đã khớp không bao giờ cần động tới. Chỉ có hai loại vị trí lệch: `x` trên `y` (gọi số lượng là `xy`) và `y` trên `x` (gọi là `yx`). Thứ tự các vị trí không quan trọng, chỉ quan trọng hai con số này.
- **Quan sát 2 (thử tay với hai cột):**
  - Hai cột **cùng loại**, ví dụ `x/y` và `x/y`: đổi `x` trên của cột này với `y` dưới của cột kia, cả hai cột thành `y/y` và `x/x`. **1 lượt** sửa 2 cột.
  - Hai cột **khác loại**, `x/y` và `y/x`: không có lượt nào sửa được cả hai ngay. Đổi trên-dưới trong một cột để biến nó thành cùng loại với cột kia, rồi áp dụng trường hợp trên. **2 lượt** sửa 2 cột.
- Mỗi lượt sửa được nhiều nhất 2 cột, nên tham lam: ghép càng nhiều cặp cùng loại càng tốt, chỉ để lại tối đa một cặp khác loại.
- **Khi nào vô vọng?** Hai chuỗi bằng nhau thì tổng số chữ `x` phải chẵn; phép đổi chỗ không đổi tổng này. Điều đó tương đương `xy + yx` chẵn. Khi đó `xy` và `yx` cùng chẵn hoặc cùng lẻ; nếu cùng lẻ thì đúng một cặp khác loại còn sót.

### Kiến thức cần có trước

- Tư duy tham lam: chứng minh mỗi bước làm "nhiều nhất có thể".
- Bất biến (invariant) để chứng minh không có lời giải: ở đây là tính chẵn lẻ của tổng số `x`.

### Ý tưởng và sơ đồ

Hai cách sửa cột lệch:

```mermaid
flowchart LR
    A["Cột i: x/y<br/>Cột j: x/y"] -- "đổi s1[i] với s2[j]" --> B["Cột i: y/y<br/>Cột j: x/x<br/>1 lượt"]
    C["Cột i: x/y<br/>Cột j: y/x"] -- "đổi s1[i] với s2[i]" --> D["Cột i: y/x<br/>Cột j: y/x"]
    D -- "cùng loại: 1 lượt" --> E["Xong sau 2 lượt"]
```

Quyết định cuối cùng chỉ dựa vào hai con số:

```mermaid
flowchart TD
    S["Đếm xy, yx"] --> Q{"xy + yx lẻ?"}
    Q -- "Có" --> N(["-1"])
    Q -- "Không" --> P["xy/2 + yx/2 lượt cho các cặp cùng loại"]
    P --> O{"xy lẻ?"}
    O -- "Có" --> T(["cộng thêm 2"])
    O -- "Không" --> F(["giữ nguyên"])
```

Ví dụ `s1 = "xxxy"`, `s2 = "yyyx"`: `xy = 3`, `yx = 1`. Ghép một cặp `x/y` (1 lượt), còn một `x/y` và một `y/x` (2 lượt): tổng 3.

### Các bước giải

1. Duyệt song song hai chuỗi, đếm `xy` và `yx`.
2. Nếu `xy + yx` lẻ, trả về -1.
3. Trả về `xy / 2 + yx / 2 + 2 · (xy % 2)` (chia lấy phần nguyên).

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Rút bài toán về **vài con số đếm**: khi thứ tự vị trí không ảnh hưởng, chỉ cần đếm các loại phần tử.
- Thử tay với 2 phần tử để phát hiện "chi phí của một cặp", rồi tham lam ghép cặp rẻ nhất.
- Dùng **bất biến chẵn lẻ** để nhận ra trường hợp không có lời giải.

### Bài nâng cao gợi ý

- [1790. Check if One String Swap Can Make Strings Equal](01-mang-va-bang-bam.md#p1790): phiên bản dễ, đổi chỗ trong cùng một chuỗi.
- [854. K-Similar Strings](14-do-thi-bfs-dfs.md#p0854): số lần đổi chỗ ít nhất để biến chuỗi này thành chuỗi kia, cần BFS có cắt tỉa.
- [765. Couples Holding Hands](11-tham-lam.md#p0765): số lần đổi chỗ ít nhất, lập luận bằng ghép cặp và chu trình.

### Bài liên quan (cùng tag)

- [1903. Largest Odd Number in String](#p1903) (Greedy, Math, String)
- [1927. Sum Game](11-tham-lam.md#p1927) (Greedy, Math, String)
- [2038. Remove Colored Pieces if Both Neighbors are the Same Color](#p2038) (Greedy, Math, String)
- [2842. Count K-Subsequences of a String With Maximum Beauty](11-tham-lam.md#p2842) (Greedy, Math, String)
- [2844. Minimum Operations to Make a Special Number](10-quy-hoach-dong.md#p2844) (Greedy, Math, String)
- [2864. Maximum Odd Binary Number](05-toan-va-bit.md#p2864) (Greedy, Math, String)

---

## <a id="p1309"></a>1309. Decrypt String from Alphabet to Integer Mapping

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/decrypt-string-from-alphabet-to-integer-mapping/) · [Lời giải 4 ngôn ngữ](../../easy/1309-decrypt-string-from-alphabet-to-integer-mapping/)

### Bài toán hỏi gì

Một chuỗi gồm chữ số và ký tự `#` mã hóa các chữ cái thường: một chữ số `1` đến `9` ứng với `a` đến `i`, còn hai chữ số kèm `#` phía sau (`10#` đến `26#`) ứng với `j` đến `z`. Hãy giải mã chuỗi.

### Cách nghĩ

- **Chỗ khó duy nhất:** khi gặp chữ số `1`, ta chưa biết nó là chữ `a` hay là chữ số đầu của `1x#`. Đọc tuần tự mà chỉ nhìn ký tự hiện tại thì không phân biệt được.
- **Quan sát:** mã hai chữ số luôn có `#` nằm **đúng hai vị trí sau** chữ số đầu của nó. Vậy chỉ cần **nhìn trước** `s[i + 2]`: nếu là `#` thì đọc ba ký tự, ngược lại đọc một ký tự. Mỗi quyết định là chắc chắn, không cần quay lui.
- **Cách tương đương:** đọc **từ phải sang trái**: gặp `#` thì biết ngay hai ký tự trước nó là một mã, còn lại là mã một chữ số; sau đó đảo kết quả.
- Khác với [91. Decode Ways](10-quy-hoach-dong.md#p0091) (nhiều cách giải mã nên phải đếm bằng DP), ở đây ký tự `#` làm cho mã **không mơ hồ**, nên chỉ cần một lượt quét tham lam.

### Kiến thức cần có trước

- Duyệt chuỗi bằng chỉ số và nhảy nhiều bước một lúc.
- Đổi số thành chữ cái bằng mã ký tự: `chr(ord('a') + k - 1)`.
- So sánh với [91. Decode Ways](10-quy-hoach-dong.md#p0091) để hiểu khi nào giải mã cần DP, khi nào chỉ cần quét.

### Ý tưởng và sơ đồ

Quyết định tại mỗi vị trí `i`:

```mermaid
flowchart TD
    A["Đứng ở vị trí i"] --> Q{"i + 2 < n và s[i+2] == '#'?"}
    Q -- "Có" --> T["mã = s[i..i+1] (10 đến 26)<br/>i = i + 3"]
    Q -- "Không" --> O["mã = s[i] (1 đến 9)<br/>i = i + 1"]
    T --> W["Thêm chữ cái thứ 'mã'"]
    O --> W
    W --> E{"i < n?"}
    E -- "Còn" --> A
    E -- "Hết" --> R(["Ghép kết quả"])
```

Thử với `s = "10#11#12"`:

```mermaid
flowchart LR
    S0["i=0: s[2]='#'<br/>mã 10 → j"] --> S1["i=3: s[5]='#'<br/>mã 11 → k"]
    S1 --> S2["i=6: s[8] không có<br/>mã 1 → a"]
    S2 --> S3["i=7: s[9] không có<br/>mã 2 → b"]
    S3 --> R(["'jkab'"])
```

Lưu ý ở `i = 6`, ký tự `1` không phải đầu của mã `12` vì sau `12` không có `#`.

### Các bước giải

1. Đặt `i = 0`, danh sách kết quả rỗng.
2. Nếu `i + 2 < n` và `s[i + 2] == '#'`: mã là hai chữ số `s[i]s[i+1]`, tăng `i` thêm 3.
3. Ngược lại: mã là `s[i]`, tăng `i` thêm 1.
4. Thêm chữ cái `'a' + mã - 1`; lặp tới hết chuỗi rồi ghép lại.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đọc một lần.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Kỹ thuật **nhìn trước (lookahead)** cố định một vài ký tự giúp phân tích chuỗi không mơ hồ chỉ bằng một lượt.
- Khi ký hiệu kết thúc nằm **sau** mã, duyệt **ngược** thường tự nhiên hơn.
- Kiểm tra biên `i + 2 < n` trước khi truy cập để không vượt chỉ số.
- Trong ngôn ngữ có chuỗi bất biến, gom vào danh sách hoặc `StringBuilder` rồi ghép một lần, tránh nối chuỗi O(n²).

### Bài nâng cao gợi ý

- [91. Decode Ways](10-quy-hoach-dong.md#p0091): giải mã số thành chữ khi **không** có dấu phân cách, phải đếm số cách bằng DP.
- [394. Decode String](07-ngan-xep.md#p0394): giải mã có lồng nhau, cần stack.
- [1313. Decompress Run-Length Encoded List](01-mang-va-bang-bam.md#p1313): một dạng giải nén đơn giản khác, đọc theo cặp.
- [443. String Compression](02-hai-con-tro.md#p0443): chiều ngược lại, nén chuỗi tại chỗ.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1316"></a>1316. Distinct Echo Substrings

**Độ khó:** Khó · **Tag:** String, Trie, Rolling Hash, Suffix Array, Hash Function, Suffix Automaton, Suffix Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/distinct-echo-substrings/) · [Lời giải 4 ngôn ngữ](../../hard/1316-distinct-echo-substrings/)

### Bài toán hỏi gì

Đếm số chuỗi con **khác nhau** (không rỗng) của một chuỗi mà có dạng `xx`, tức là một chuỗi `x` nào đó viết lặp lại hai lần liền nhau. Cùng một nội dung xuất hiện ở nhiều vị trí chỉ tính một lần.

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí bắt đầu `i` và mọi nửa độ dài `L`, so sánh hai nửa ký tự-theo-ký tự, rồi bỏ chuỗi tìm được vào một tập hợp. Có O(n²) cặp `(i, L)`, mỗi lần so sánh và băm chuỗi tốn O(n), tổng O(n³): với `n = 2000` là quá chậm, nhất là với chuỗi như `"aaaa..."`.
- Có **hai câu hỏi** tách biệt cần trả lời nhanh:
  1. `text[i : i + 2L]` có phải dạng `xx` không?
  2. Nếu có, nội dung này đã được đếm ở một vị trí trước đó chưa?
- **Chìa khóa:** cả hai câu hỏi đều quy về **độ dài tiền tố chung dài nhất** (LCP) của hai hậu tố. Gọi `lcp(i, j)` là số ký tự đầu trùng nhau của `text[i:]` và `text[j:]`.
  1. Hai nửa bằng nhau khi và chỉ khi `lcp(i, i + L) ≥ L`.
  2. Chuỗi con độ dài `m` bắt đầu ở `p` đã xuất hiện trước đó khi và chỉ khi có `q < p` với `lcp(q, p) ≥ m`. Vậy chỉ cần biết `best[p] = max lcp(q, p)` trên mọi `q < p`: nó là **lần xuất hiện đầu tiên** khi `best[p] < m`. Chỉ đếm lần xuất hiện đầu tiên thì mỗi nội dung được đếm đúng một lần.
- `lcp` có công thức quy hoạch động rất gọn: nếu `text[i] == text[j]` thì `lcp(i, j) = lcp(i + 1, j + 1) + 1`, ngược lại bằng 0. Hàng `i` chỉ phụ thuộc hàng `i + 1`, nên chỉ cần giữ hai mảng, bộ nhớ O(n).
- Nhiều lời giải dùng **băm lăn** (rolling hash); cách LCP ở đây chậm ngang bằng nhưng **tất định**, không có rủi ro va chạm băm.

### Kiến thức cần có trước

- Quy hoạch động trên hai chỉ số và kỹ thuật giữ hai hàng để tiết kiệm bộ nhớ, như trong [72. Edit Distance](10-quy-hoach-dong.md#p0072).
- Khái niệm hậu tố, tiền tố chung dài nhất.
- (Tùy chọn) Băm lăn để so sánh chuỗi con trong O(1).

### Ý tưởng và sơ đồ

Với `text = "abab"`: `lcp(0, 2) = 2` (cả hai hậu tố bắt đầu bằng `"ab"`). Lấy `i = 0`, `L = 2`: `lcp(0, 2) = 2 ≥ 2` nên `"abab"` là dạng `xx`, và vì `best[0] = 0 < 4` nó là lần đầu xuất hiện.

```mermaid
flowchart TD
    A["Xét i, L với i + 2L ≤ n"] --> B{"lcp(i, i + L) ≥ L?"}
    B -- "Không" --> N["Không phải dạng xx"]
    B -- "Có" --> C{"best[i] < 2L?"}
    C -- "Không" --> D["Đã xuất hiện ở vị trí sớm hơn<br/>bỏ qua"]
    C -- "Có" --> E(["Lần đầu xuất hiện: đếm + 1"])
```

Hàng `lcp` được tính từ dưới lên, mỗi ô dựa vào ô chéo dưới-phải:

```mermaid
flowchart LR
    R1["Hàng i + 1<br/>lcp(i+1, j+1)"] -- "nếu text[i] == text[j]: + 1" --> R0["Hàng i<br/>lcp(i, j)"]
    R0 -- "cập nhật" --> B["best[j] = max(best[j], lcp(i, j))"]
```

Vì `best[i]` cần mọi hàng `q < i` mà ta lại đi từ dưới lên, lời giải chạy **hai lượt**: lượt 1 tính xong mảng `best`, lượt 2 tính lại các hàng và đếm.

Ví dụ `"aaaa"`: các chuỗi dạng `xx` là `"aa"` (ở 0, 1, 2) và `"aaaa"` (ở 0). Ở vị trí 1, `best[1] = lcp(0, 1) = 3 ≥ 2` nên `"aa"` không bị đếm lại. Đáp án là 2.

### Các bước giải

1. Lượt 1: với `i` từ `n - 1` về 0, tính hàng `lcp(i, ·)` từ hàng trước; với mỗi `j > i`, cập nhật `best[j]`.
2. Lượt 2: tính lại các hàng theo cùng thứ tự. Với hàng `i` và mỗi `L` sao cho `i + 2L ≤ n`, nếu `lcp(i, i + L) ≥ L` và `best[i] < 2L` thì tăng biến đếm.
3. Trả về biến đếm.

### Độ phức tạp

- **Thời gian:** O(n²): hai lượt qua mọi cặp `i < j`, cộng O(n) giá trị `L` cho mỗi `i`.
- **Bộ nhớ:** O(n): hai hàng `lcp` và mảng `best`.

### Sau bài này bạn nên biết

- **Đếm phần tử khác nhau** không nhất thiết cần tập hợp: chỉ đếm "lần xuất hiện đầu tiên" là một mẹo chống trùng rất mạnh.
- Bảng LCP giữa mọi cặp hậu tố là công cụ đa năng: kiểm tra chuỗi lặp, so sánh chuỗi con, tìm chuỗi con lặp lại dài nhất.
- Khi một hàng DP chỉ phụ thuộc hàng kề, hãy nén về hai mảng; nếu cần thông tin "tổng hợp từ mọi hàng", cân nhắc chạy hai lượt.
- Băm lăn nhanh và phổ biến, nhưng nhớ rằng nó có xác suất va chạm; lời giải tất định đôi khi đáng giá hơn.

### Bài nâng cao gợi ý

- [459. Repeated Substring Pattern](#p0459): kiểm tra cả chuỗi có phải một mẫu lặp nhiều lần hay không, bước đệm cho tư duy "chuỗi lặp".
- [1044. Longest Duplicate Substring](#p1044): tìm chuỗi con xuất hiện ít nhất hai lần dài nhất, cần băm lăn kết hợp tìm kiếm nhị phân hoặc mảng hậu tố.
- [1461. Check If a String Contains All Binary Codes of Size K](#p1461): đếm chuỗi con khác nhau có độ dài cố định, luyện kỹ năng mã hóa cửa sổ trượt.

### Bài liên quan (cùng tag)

- [1044. Longest Duplicate Substring](#p1044) (Hash Function, Rolling Hash, String, Suffix Array, Suffix Automaton, Suffix Tree)
- [1923. Longest Common Subpath](05-toan-va-bit.md#p1923) (Hash Function, Rolling Hash, Suffix Array, Suffix Automaton, Suffix Tree)
- [2223. Sum of Scores of Built Strings](#p2223) (Hash Function, Rolling Hash, String, Suffix Array)
- [3042. Count Prefix and Suffix Pairs I](16-cay-tien-to-trie.md#p3042) (Hash Function, Rolling Hash, String, Trie)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Hash Function, Rolling Hash, String, Trie)
- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Hash Function, Rolling Hash, String, Trie)

---

## <a id="p1324"></a>1324. Print Words Vertically

**Độ khó:** Trung bình · **Tag:** Array, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/print-words-vertically/) · [Lời giải 4 ngôn ngữ](../../medium/1324-print-words-vertically/)

### Bài toán hỏi gì

Cho một câu gồm các từ cách nhau bởi dấu cách. Viết mỗi từ theo chiều dọc thành một cột (giữ thứ tự các từ), rồi trả về danh sách các hàng đọc từ trái sang phải. Từ ngắn để lại khoảng trống bằng dấu cách, nhưng không hàng nào được kết thúc bằng dấu cách.

### Cách nghĩ

- Đây là bài **mô phỏng**: không có thuật toán ẩn, cái khó nằm ở việc mô tả chính xác đầu ra.
- **Câu hỏi đúng:** hàng thứ `i` của kết quả gồm những gì? Đó là **chữ cái thứ `i` của từng từ**, theo thứ tự từ. Từ nào không đủ dài thì góp một dấu cách. Nói cách khác, ta đang **chuyển vị** một ma trận ký tự có các hàng dài ngắn khác nhau.
- Số hàng của kết quả bằng độ dài từ dài nhất.
- **Chi tiết dễ sai:** dấu cách ở giữa hàng là bắt buộc (giữ đúng cột cho các từ phía sau), còn dấu cách ở cuối hàng thì phải bỏ. Dấu cách cuối hàng chỉ đến từ các từ ngắn nằm ở cuối câu, nên chỉ cần **cắt khoảng trắng bên phải** mỗi hàng sau khi dựng xong.

### Kiến thức cần có trước

- Tách chuỗi thành các từ (`split`).
- Duyệt ma trận theo cột thay vì theo hàng (chuyển vị).
- Hàm cắt khoảng trắng bên phải: `rstrip` trong Python, `TrimEnd` trong C#, biểu thức chính quy `/ +$/` trong JS/TS.

### Ý tưởng và sơ đồ

Với câu `"TO BE OR NOT TO BE"`, xếp các từ thành cột:

```mermaid
flowchart LR
    W["Các từ: TO, BE, OR, NOT, TO, BE<br/>độ dài lớn nhất = 3"] --> R0["Hàng 0: chữ đầu mỗi từ<br/>'TBONTB'"]
    W --> R1["Hàng 1: chữ thứ hai<br/>'OEROOE'"]
    W --> R2["Hàng 2: chỉ NOT có chữ thứ ba<br/>'   T  ' → cắt phải → '   T'"]
```

Quy trình dựng một hàng:

```mermaid
flowchart TD
    A["Hàng i, chuỗi rỗng"] --> B["Lấy từ kế tiếp w"]
    B --> C{"i < len(w)?"}
    C -- "Có" --> D["Thêm w[i]"]
    C -- "Không" --> E["Thêm dấu cách"]
    D --> F{"Còn từ?"}
    E --> F
    F -- "Còn" --> B
    F -- "Hết" --> G(["Cắt dấu cách bên phải, thêm vào kết quả"])
```

Để ý hàng 2: ba dấu cách đầu phải giữ nguyên, vì nhờ chúng chữ `T` mới nằm đúng cột của từ `NOT`.

### Các bước giải

1. Tách câu thành danh sách từ; tính `h` = độ dài từ dài nhất.
2. Với mỗi `i` từ 0 đến `h - 1`: dựng hàng bằng cách lấy `w[i]` hoặc dấu cách cho từng từ `w`.
3. Cắt các dấu cách ở cuối hàng rồi thêm vào kết quả.
4. Trả về danh sách các hàng.

### Độ phức tạp

- **Thời gian:** O(w · h), với `w` là số từ và `h` là độ dài từ dài nhất.
- **Bộ nhớ:** O(w · h) cho kết quả.

### Sau bài này bạn nên biết

- Nhiều bài "in theo kiểu lạ" thực chất là **chuyển vị** hoặc duyệt ma trận theo thứ tự khác; hãy xác định công thức cho phần tử ở hàng `i`, cột `j`.
- Xử lý điều kiện "không có khoảng trắng thừa" **sau cùng** thường đơn giản hơn là cố tránh nó trong lúc dựng.
- Dùng `StringBuilder` (C#) hoặc `join` (Python, JS) để nối chuỗi trong vòng lặp, tránh tạo chuỗi mới liên tục.

### Bài nâng cao gợi ý

- [6. Zigzag Conversion](#p0006): sắp lại ký tự theo hình zigzag, cũng là bài tìm công thức hàng cho từng ký tự.
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498): duyệt ma trận theo đường chéo, luyện cách đổi thứ tự duyệt.
- [68. Text Justification](#p0068): căn đều văn bản, mô phỏng chuỗi với nhiều quy tắc về khoảng trắng hơn hẳn.

### Bài liên quan (cùng tag)

- [68. Text Justification](#p0068) (Array, Simulation, String)
- [2011. Final Value of Variable After Performing Operations](01-mang-va-bang-bam.md#p2011) (Array, Simulation, String)
- [2056. Number of Valid Move Combinations On Chessboard](09-quay-lui.md#p2056) (Array, Simulation, String)
- [2109. Adding Spaces to a String](#p2109) (Array, Simulation, String)
- [2744. Find Maximum Number of String Pairs](01-mang-va-bang-bam.md#p2744) (Array, Simulation, String)
- [3248. Snake in Matrix](01-mang-va-bang-bam.md#p3248) (Array, Simulation, String)

---

## <a id="p1328"></a>1328. Break a Palindrome

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/break-a-palindrome/) · [Lời giải 4 ngôn ngữ](../../medium/1328-break-a-palindrome/)

### Bài toán hỏi gì

Cho một chuỗi đối xứng (palindrome) gồm chữ thường. Hãy đổi **đúng một** ký tự để chuỗi không còn đối xứng, và chuỗi kết quả phải nhỏ nhất theo thứ tự từ điển. Nếu không làm được thì trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí `i` và mọi chữ cái `c`, tạo chuỗi mới, kiểm tra có còn đối xứng không, giữ chuỗi nhỏ nhất. Mất O(26 · n²). Đúng nhưng thừa.
- **Muốn nhỏ nhất theo từ điển thì nghĩ gì?** Chuỗi nhỏ hơn khi ký tự **đầu tiên khác nhau** nhỏ hơn. Vậy ta muốn hạ một ký tự càng sớm càng tốt, và hạ xuống mức thấp nhất là `'a'`.
- **Câu hỏi then chốt:** đổi ở đâu thì chắc chắn phá được tính đối xứng? Nếu đổi ở nửa trái, ký tự đối xứng bên phải vẫn giữ giá trị cũ, nên chuỗi chắc chắn hết đối xứng. Riêng **ký tự giữa** của chuỗi độ dài lẻ là ảnh gương của chính nó: đổi nó thì chuỗi vẫn đối xứng, nên bỏ qua.
- **Trường hợp xấu:** nếu nửa trái toàn `'a'` thì không có cách nào làm chuỗi nhỏ hơn. Khi đó buộc phải làm nó lớn hơn, và lớn lên ít nhất là tăng ký tự **cuối cùng** từ `'a'` thành `'b'`.
- Chuỗi một ký tự luôn đối xứng dù đổi thế nào, nên trả về rỗng.

### Kiến thức cần có trước

- Thứ tự từ điển: so sánh từ ký tự đầu tiên khác nhau.
- Chuỗi đối xứng và vị trí đối xứng `i ↔ n - 1 - i`, như trong [125. Valid Palindrome](02-hai-con-tro.md#p0125).
- Tư duy tham lam: chọn thay đổi sớm nhất có lợi.

### Ý tưởng và sơ đồ

Cây quyết định của lời giải:

```mermaid
flowchart TD
    S["Chuỗi đối xứng độ dài n"] --> L{"n = 1?"}
    L -- "Có" --> E1(["Trả về chuỗi rỗng"])
    L -- "Không" --> F{"Nửa trái có ký tự khác 'a'?"}
    F -- "Có, tại vị trí i đầu tiên" --> A(["Đổi s[i] thành 'a'"])
    F -- "Không" --> B(["Đổi ký tự cuối thành 'b'"])
```

Ba ví dụ nhỏ:

```mermaid
flowchart LR
    X1["abccba"] --> Y1["vị trí 1 là 'b'<br/>đổi thành 'a'"] --> Z1(["aaccba"])
    X2["aba"] --> Y2["nửa trái chỉ có 'a'<br/>chữ 'b' ở giữa không tính"] --> Z2(["abb"])
    X3["aaaa"] --> Y3["nửa trái toàn 'a'"] --> Z3(["aaab"])
```

Ví dụ `"aba"` cho thấy vì sao phải bỏ qua ký tự giữa: đổi `'b'` thành `'a'` cho `"aaa"`, vẫn đối xứng.

### Các bước giải

1. Nếu độ dài là 1, trả về `""`.
2. Duyệt `i` từ `0` đến `n/2 - 1`. Gặp ký tự đầu tiên khác `'a'` thì đổi thành `'a'` và trả về.
3. Nếu không gặp, đổi ký tự cuối thành `'b'` và trả về.

### Độ phức tạp

- **Thời gian:** O(n), duyệt nửa chuỗi một lần.
- **Bộ nhớ:** O(n) cho bản sao có thể sửa của chuỗi (chuỗi bất biến trong Python, JS, C#).

### Sau bài này bạn nên biết

- Bài "nhỏ nhất theo từ điển" thường giải bằng tham lam: cải thiện vị trí **sớm nhất** có thể.
- Với chuỗi đối xứng, chỉ cần xét nửa trái; ký tự giữa của độ dài lẻ là trường hợp đặc biệt.
- Luôn kiểm tra trường hợp "không thể cải thiện": khi đó chọn cách làm xấu đi **ít nhất** (ở vị trí muộn nhất).

### Bài nâng cao gợi ý

- [680. Valid Palindrome II](02-hai-con-tro.md#p0680): được xóa tối đa một ký tự để thành đối xứng, cũng là tư duy "một thay đổi".
- [1312. Minimum Insertion Steps to Make a String Palindrome](10-quy-hoach-dong.md#p1312): theo chiều ngược lại, thêm ít ký tự nhất để thành đối xứng, giải bằng quy hoạch động.
- [5. Longest Palindromic Substring](#p0005): tìm chuỗi con đối xứng dài nhất, luyện thêm cách nhìn vị trí đối xứng.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](#p0420) (Greedy, String)

---

## <a id="p1374"></a>1374. Generate a String With Characters That Have Odd Counts

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/) · [Lời giải 4 ngôn ngữ](../../easy/1374-generate-a-string-with-characters-that-have-odd-counts/)

### Bài toán hỏi gì

Tạo một chuỗi gồm đúng `n` chữ cái thường sao cho mỗi chữ cái xuất hiện trong chuỗi đều xuất hiện một **số lẻ** lần. Đáp án nào thỏa cũng được chấp nhận.

### Cách nghĩ

- **Đừng vội tìm kiếm:** bài không cho dữ liệu nào ngoài `n`, và ta được chọn chữ cái tùy ý. Đây là bài **xây dựng**; câu hỏi là *cách chia `n` thành các số lẻ đơn giản nhất là gì?*
- Chuỗi là tổng các số lần xuất hiện của từng chữ cái, mỗi số phải lẻ. Vậy bài toán thực chất là: **viết `n` thành tổng các số lẻ**.
- **Quan sát về chẵn lẻ:** tổng của một số lẻ các số lẻ là lẻ, tổng của một số chẵn các số lẻ là chẵn.
  - `n` lẻ: một số hạng là đủ, chính `n`. Chuỗi là `n` chữ `a`.
  - `n` chẵn: một chữ cái không đủ (số lần sẽ chẵn). Cần ít nhất hai số hạng lẻ: `(n - 1) + 1`. Chuỗi là `n - 1` chữ `a` rồi một chữ `b`.
- Không cần đếm, không cần thử: chỉ một phép kiểm tra `n % 2`.

### Kiến thức cần có trước

- Tính chẵn lẻ: lẻ + lẻ = chẵn, chẵn - 1 = lẻ.
- Tạo chuỗi lặp ký tự (`"a" * k` trong Python, `"a".repeat(k)` trong JS/TS, `new string('a', k)` trong C#).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    N["n"] --> P{"n % 2 == 1?"}
    P -- "Lẻ" --> O["n lần 'a'<br/>'a' xuất hiện n lần (lẻ)"]
    P -- "Chẵn" --> E["(n - 1) lần 'a' + 1 lần 'b'<br/>n - 1 lẻ, 1 lẻ"]
    O --> R(["Trả về chuỗi"])
    E --> R
```

Ví dụ cụ thể:

```mermaid
flowchart LR
    A["n = 4"] --> A2["'aaab'<br/>a: 3, b: 1"]
    B["n = 7"] --> B2["'aaaaaaa'<br/>a: 7"]
    C["n = 2"] --> C2["'ab'<br/>a: 1, b: 1"]
```

### Các bước giải

1. Nếu `n` lẻ, trả về `n` chữ `'a'`.
2. Ngược lại, trả về `n - 1` chữ `'a'` nối với một chữ `'b'`.

### Độ phức tạp

- **Thời gian:** O(n) để tạo chuỗi kết quả.
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- Nhiều bài "xây dựng" quy về một lập luận **chẵn lẻ** ngắn gọn; hãy viết điều kiện thành phương trình về số lượng trước khi viết code.
- Đếm số lần xuất hiện và tính chẵn lẻ của chúng là chìa khóa ở nhiều bài chuỗi, đặc biệt các bài về palindrome (một palindrome có tối đa một ký tự xuất hiện lẻ lần).
- Với `n = 2`, đáp án `"ab"` dùng hai chữ cái khác nhau, mỗi chữ một lần: kiểm tra biên nhỏ cho chắc.

### Bài nâng cao gợi ý

- [1304. Find N Unique Integers Sum up to Zero](05-toan-va-bit.md#p1304): bài xây dựng cùng kiểu, tách trường hợp theo chẵn lẻ của `n`.
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409): dùng chẵn lẻ của số lần xuất hiện để tính độ dài palindrome dài nhất.
- [1400. Construct K Palindrome Strings](#p1400): số ký tự xuất hiện lẻ lần quyết định có chia được thành `k` palindrome không.
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): mã hóa chẵn lẻ của số lần xuất hiện thành bitmask, kết hợp tổng tiền tố.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1392"></a>1392. Longest Happy Prefix

**Độ khó:** Khó · **Tag:** String, Rolling Hash, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-happy-prefix/) · [Lời giải 4 ngôn ngữ](../../hard/1392-longest-happy-prefix/)

### Bài toán hỏi gì

Tìm chuỗi dài nhất vừa là **tiền tố** vừa là **hậu tố** của `s`, nhưng không được là chính `s`. Nếu không có, trả về chuỗi rỗng. Chuỗi như vậy thường gọi là **biên** (border) của `s`.

### Cách nghĩ

- **Ngây thơ:** thử mọi độ dài `L` từ `n - 1` xuống 1 và so sánh `s[0..L)` với `s[n-L..n)`. Mỗi phép so sánh O(n), tổng O(n²): với n = 10⁵ là quá chậm, nhất là với chuỗi như `"aaaa...ab"`.
- **Câu hỏi đúng:** thay vì chỉ hỏi biên của cả chuỗi, hãy hỏi biên của **mọi tiền tố** `s[0..i]`. Đó chính là **hàm tiền tố** `pi[i]` của thuật toán KMP, và nó có thể tính tăng dần.
- **Vì sao tính tăng dần được:** nếu biên của `s[0..i-1]` dài `k` và `s[i] == s[k]`, biên mới dài `k + 1`. Nếu không khớp, ứng viên tiếp theo không phải `k - 1` mà là **biên của biên**, tức `pi[k - 1]`: mọi biên của một chuỗi chính là biên dài nhất, biên của biên đó, và cứ thế.
- **Vì sao tuyến tính:** mỗi bước `i`, `k` tăng tối đa 1; mỗi lần lùi `k` giảm ít nhất 1. Tổng số lần lùi không vượt quá tổng số lần tăng, nên toàn bộ O(n).
- Đáp án là `s[0 .. pi[n-1])`.
- Cách khác: **băm lăn** (rolling hash) so sánh hash của tiền tố và hậu tố cùng độ dài, cũng O(n) nhưng có rủi ro va chạm hash. Thuật toán Z cũng giải được. KMP thì chính xác tuyệt đối.

### Kiến thức cần có trước

- Khái niệm tiền tố, hậu tố của chuỗi.
- Ý tưởng tìm chuỗi con của [28. Find the Index of the First Occurrence in a String](#p0028), nơi hàm tiền tố KMP thường được giới thiệu.
- Phân tích độ phức tạp khấu hao (amortized).

### Ý tưởng và sơ đồ

Tính `pi` cho `s = "ababab"`:

```mermaid
flowchart LR
    I1["i = 1, 'b' vs s[0] = 'a'<br/>không khớp, pi = 0"] --> I2["i = 2, 'a' vs s[0]<br/>khớp, pi = 1"]
    I2 --> I3["i = 3, 'b' vs s[1]<br/>khớp, pi = 2"]
    I3 --> I4["i = 4, 'a' vs s[2]<br/>khớp, pi = 3"]
    I4 --> I5["i = 5, 'b' vs s[3]<br/>khớp, pi = 4"]
    I5 --> R(["Đáp án: s[0..4) = 'abab'"])
```

Khi không khớp, ta nhảy theo chuỗi biên thay vì bắt đầu lại từ đầu:

```mermaid
flowchart TD
    A["Đang có k = pi[i-1]"] --> B{"k > 0 và s[i] khác s[k]?"}
    B -- "Có" --> C["k = pi[k - 1]<br/>(thử biên ngắn hơn)"] --> B
    B -- "Không" --> D{"s[i] == s[k]?"}
    D -- "Có" --> E["k = k + 1"]
    D -- "Không" --> F["k giữ 0"]
    E --> G["pi[i] = k"]
    F --> G
```

Ví dụ `s = "aabaaab"`: tới `i = 5`, `k = 2` ("aa") nhưng `s[5] = 'a'` khác `s[2] = 'b'`; nhảy về `k = pi[1] = 1`, lúc này `s[5] == s[1]`, nên `pi[5] = 2`. Rồi `pi[6] = 3`, đáp án `"aab"`.

### Các bước giải

1. Tạo `pi` dài `n`, toàn 0; đặt `k = 0`.
2. Với `i` từ 1 đến `n - 1`: trong khi `k > 0` và `s[i] != s[k]`, gán `k = pi[k - 1]`; nếu `s[i] == s[k]` thì tăng `k`; lưu `pi[i] = k`.
3. Trả về `s[:pi[n - 1]]`.

### Độ phức tạp

- **Thời gian:** O(n), lập luận khấu hao như trên.
- **Bộ nhớ:** O(n) cho mảng `pi`.

### Sau bài này bạn nên biết

- **Hàm tiền tố** là công cụ gốc của nhiều bài chuỗi: tìm mẫu, đếm chu kỳ, tìm biên, xây automaton KMP.
- Chuỗi biên của một chuỗi là `pi[n-1]`, `pi[pi[n-1]-1]`, ... ; đây là ý tưởng "nhảy theo biên".
- Chu kỳ nhỏ nhất của `s` là `n - pi[n-1]`; nếu nó chia hết `n`, chuỗi là lặp của một khối.
- Băm lăn nhanh và dễ viết nhưng cần chọn cơ số, modulo cẩn thận và chấp nhận rủi ro va chạm.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](#p0028): dùng hàm tiền tố để tìm mẫu trong O(n + m).
- [459. Repeated Substring Pattern](#p0459): kiểm tra chuỗi có phải lặp của một khối, dùng `n - pi[n-1]`.
- [214. Shortest Palindrome](#p0214): ghép `s + '#' + reverse(s)` rồi lấy biên dài nhất.
- [1397. Find All Good Strings](10-quy-hoach-dong.md#p1397): dùng automaton KMP bên trong một DP chữ số.

### Bài liên quan (cùng tag)

- [214. Shortest Palindrome](#p0214) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [2223. Sum of Scores of Built Strings](#p2223) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [3008. Find Beautiful Indices in the Given Array II](#p3008) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Hash Function, Rolling Hash, String, String Matching, Z Algorithm)
- [28. Find the Index of the First Occurrence in a String](#p0028) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)

---

## <a id="p1400"></a>1400. Construct K Palindrome Strings

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-k-palindrome-strings/) · [Lời giải 4 ngôn ngữ](../../medium/1400-construct-k-palindrome-strings/)

### Bài toán hỏi gì

Hỏi có thể dùng **tất cả** các chữ cái của `s` (mỗi chữ đúng một lần, được sắp xếp lại tùy ý) để tạo ra đúng `k` chuỗi palindrome không rỗng hay không.

### Cách nghĩ

- **Ngây thơ:** thử chia chữ cái vào `k` nhóm theo mọi cách rồi kiểm tra từng nhóm: bùng nổ tổ hợp.
- **Câu hỏi đúng:** vì được sắp xếp lại tự do, thứ duy nhất quan trọng là **số lượng mỗi chữ cái**. Vậy một palindrome đòi hỏi gì ở số lượng? Mọi chữ phải đi theo **cặp** đối xứng, trừ tối đa **một** chữ đứng ở tâm. Nói cách khác, một palindrome chứa tối đa một chữ có số lần lẻ.
- Gọi `odd` là số chữ cái xuất hiện lẻ lần trong `s`. Mỗi chữ như vậy phải có ít nhất một bản nằm ở tâm của một palindrome riêng, nên cần **ít nhất `odd`** palindrome: điều kiện `odd ≤ k`.
- Mỗi palindrome phải có ít nhất một chữ, nên cần `k ≤ len(s)`.
- **Hai điều kiện đó cũng đủ.** Tách ra `k - 1` palindrome một chữ cái: trước hết lấy một bản của mỗi chữ lẻ (nếu `odd = k` thì chừa lại một chữ lẻ), sau đó tách các cặp thành hai chữ đơn, và nếu còn thiếu đúng một thì lấy một chữ từ một cặp. Phần còn lại không rỗng (vì `k ≤ len(s)`) và có tối đa một chữ lẻ, nên xếp được thành palindrome cuối cùng.
- Đây là kiểu bài **tham lam / đếm** điển hình: lý luận về cận dưới và cận trên, rồi chứng minh mọi giá trị ở giữa đều đạt được.

### Kiến thức cần có trước

- Tính chất đếm của palindrome: tối đa một ký tự có tần suất lẻ, như trong [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409).
- Đếm tần suất bằng mảng 26 ô.

### Ý tưởng và sơ đồ

Với `s = "annabelle"`, `k = 2`:

```mermaid
flowchart LR
    S["annabelle"] --> C["Đếm: a 2, n 2, b 1, e 2, l 2"]
    C --> O["odd = 1 (chỉ có b)"]
    O --> Q["1 ≤ 2 ≤ 9"]
    Q --> R(["true, ví dụ 'anna' và 'elble'"])
```

Với `s = "leetcode"`, `k = 3`: `l, t, c, o, d` đều xuất hiện lẻ lần, `odd = 5 > 3`, nên không thể.

Cây quyết định:

```mermaid
flowchart TD
    A{"k > len(s)?"} -- "Có" --> F(["false: không đủ chữ cho k chuỗi"])
    A -- "Không" --> B["Đếm odd = số chữ có tần suất lẻ"]
    B --> C{"odd ≤ k?"}
    C -- "Có" --> T(["true"])
    C -- "Không" --> F2(["false: quá nhiều tâm lẻ"])
```

### Các bước giải

1. Nếu `k > len(s)`, trả về `false`.
2. Đếm tần suất của từng chữ cái.
3. Tính `odd` là số chữ có tần suất lẻ.
4. Trả về `odd ≤ k`.

### Độ phức tạp

- **Thời gian:** O(n) để đếm.
- **Bộ nhớ:** O(1), 26 bộ đếm.

### Sau bài này bạn nên biết

- Khi được **sắp xếp lại tự do**, hãy quy bài toán về **tần suất** ký tự.
- Đặc trưng của palindrome theo tần suất: số ký tự lẻ quyết định số "tâm" cần dùng.
- Mẫu chứng minh tham lam: tìm cận dưới và cận trên, rồi chỉ ra một cách xây dựng cho mọi giá trị nằm giữa.
- Đừng quên các điều kiện biên tầm thường như `k > len(s)`.

### Bài nâng cao gợi ý

- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409): dùng đúng tính chất "tối đa một chữ lẻ" để dựng palindrome dài nhất.
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177): cùng ý tưởng đếm chữ lẻ nhưng trên nhiều đoạn con, dùng tổng tiền tố bit.
- [131. Palindrome Partitioning](09-quay-lui.md#p0131): chia chuỗi (không sắp xếp lại) thành palindrome, cần quay lui.

### Bài liên quan (cùng tag)

- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Greedy, Hash Table, String)
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131) (Counting, Greedy, Hash Table, String)
- [2182. Construct String With Repeat Limit](#p2182) (Counting, Greedy, Hash Table, String)
- [2384. Largest Palindromic Number](#p2384) (Counting, Greedy, Hash Table, String)
- [3016. Minimum Number of Pushes to Type Word II](01-mang-va-bang-bam.md#p3016) (Counting, Greedy, Hash Table, String)
- [3035. Maximum Palindromes After Operations](01-mang-va-bang-bam.md#p3035) (Counting, Greedy, Hash Table, String)

---

## <a id="p1404"></a>1404. Number of Steps to Reduce a Number in Binary Representation to One

**Độ khó:** Trung bình · **Tag:** String, Bit Manipulation, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/) · [Lời giải 4 ngôn ngữ](../../medium/1404-number-of-steps-to-reduce-a-number-in-binary-representation-to-one/)

### Bài toán hỏi gì

Một số nguyên dương được cho dưới dạng **chuỗi nhị phân** (có thể dài hàng trăm bit). Lặp lại: số chẵn thì chia đôi, số lẻ thì cộng 1, cho tới khi còn 1. Đếm số thao tác.

### Cách nghĩ

- **Ngây thơ:** đổi chuỗi sang số rồi mô phỏng. Chuỗi dài tới 500 bit thì không vừa kiểu số nguyên thường; dùng số lớn thì được nhưng mỗi thao tác tốn O(n), tổng O(n²).
- **Câu hỏi đúng:** trong hệ nhị phân, hai thao tác này trông như thế nào?
  - **Chia đôi** = xóa bit cuối. Tức là ta luôn "ăn" chuỗi từ phải sang trái.
  - **Cộng 1** vào số lẻ = bit cuối 1 thành 0 và sinh ra **một số nhớ (carry)** chuyển sang bit bên trái.
- Vậy thứ duy nhất cần mang theo khi đi từ phải sang trái là **carry**. Tại mỗi vị trí, bit thực tế là `bit gốc + carry`:
  - bằng 1 (số lẻ): cộng 1 rồi chia: **2 bước**, carry thành 1;
  - bằng 0 hoặc 2 (số chẵn; 2 nghĩa là bit 0 và carry vẫn còn): **1 bước**.
- Quan sát thú vị: một khi carry đã xuất hiện thì nó **không bao giờ mất**, vì 0 + 1 = 1 lại sinh carry, còn 1 + 1 = 2 giữ carry.
- Khi tới bit đầu (luôn là 1): nếu còn carry thì nó thành `10`, cần thêm **một lần chia** nữa. Đáp án = tổng bước + carry.

### Kiến thức cần có trước

- Biểu diễn nhị phân: chia 2 là dịch phải, số lẻ có bit cuối bằng 1.
- Cộng nhị phân có nhớ, như trong [67. Add Binary](#p0067).

### Ý tưởng và sơ đồ

Với `s = "1101"` (13): 13 → 14 → 7 → 8 → 4 → 2 → 1, tổng 6 bước. Quét từ phải sang trái:

```mermaid
flowchart LR
    S["steps = 0, carry = 0"] --> A["i = 3: bit 1 + 0 = 1<br/>lẻ: +2 bước, carry = 1<br/>steps = 2"]
    A --> B["i = 2: bit 0 + 1 = 1<br/>lẻ: +2 bước<br/>steps = 4"]
    B --> C["i = 1: bit 1 + 1 = 2<br/>chẵn: +1 bước<br/>steps = 5"]
    C --> D["Bit đầu + carry = 10<br/>thêm 1 bước"]
    D --> R(["6"])
```

Quyết định tại mỗi bit:

```mermaid
flowchart TD
    X["bit = s[i] + carry"] --> Q{"bit == 1?"}
    Q -- "Có (số lẻ)" --> O["steps += 2<br/>carry = 1"]
    Q -- "Không (0 hoặc 2)" --> E["steps += 1<br/>carry giữ nguyên"]
    O --> N["i giảm 1"]
    E --> N
    N --> X
```

### Các bước giải

1. Khởi tạo `steps = 0`, `carry = 0`.
2. Với `i` chạy từ chỉ số cuối về 1: tính `bit = s[i] + carry`.
3. Nếu `bit == 1`: `steps += 2`, `carry = 1`. Ngược lại: `steps += 1`.
4. Trả về `steps + carry`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bit xét đúng một lần.
- **Bộ nhớ:** O(1), không tạo số lớn hay chuỗi mới.

### Sau bài này bạn nên biết

- Khi số quá lớn, hãy hỏi mỗi phép toán **làm gì với các chữ số**, rồi mô phỏng trực tiếp trên chuỗi.
- **Carry** là trạng thái nhỏ gọn thay cho cả con số: mẫu này gặp lại trong mọi bài cộng số dạng chuỗi hoặc danh sách liên kết.
- Cẩn thận trường hợp `"1"` (0 bước) và bước cuối khi carry chạm bit đầu.

### Bài nâng cao gợi ý

- [1342. Number of Steps to Reduce a Number to Zero](05-toan-va-bit.md#p1342): phiên bản dễ với số nhỏ, cùng ý tưởng đọc bit.
- [397. Integer Replacement](05-toan-va-bit.md#p0397): số lẻ được chọn cộng hoặc trừ 1, cần tham lam theo hai bit cuối.
- [991. Broken Calculator](05-toan-va-bit.md#p0991): suy ngược từ đích, lập luận chẵn/lẻ tương tự.
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002): cộng hai số dạng danh sách liên kết, cùng kỹ thuật mang carry.

### Bài liên quan (cùng tag)

- [67. Add Binary](#p0067) (Bit Manipulation, Simulation, String)
- [43. Multiply Strings](#p0043) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, String)
- [318. Maximum Product of Word Lengths](05-toan-va-bit.md#p0318) (Bit Manipulation, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Bit Manipulation, String)

---

## <a id="p1405"></a>1405. Longest Happy String

**Độ khó:** Trung bình · **Tag:** String, Greedy, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-happy-string/) · [Lời giải 4 ngôn ngữ](../../medium/1405-longest-happy-string/)

### Bài toán hỏi gì

Có tối đa `a` chữ `'a'`, `b` chữ `'b'` và `c` chữ `'c'`. Hãy ghép thành chuỗi **dài nhất** mà không có chữ cái nào đứng liền nhau ba lần. Chuỗi dài nhất nào cũng được chấp nhận; không ghép được gì thì trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** quay lui thử mọi chuỗi, hoặc DP trên `(a, b, c, hai ký tự cuối)`. DP đúng nhưng có tới 100³ trạng thái, quá nặng cho một bài chỉ có ba loại ký tự.
- **Đặt câu hỏi đúng:** cái gì khiến chuỗi phải dừng sớm? Luôn là **chữ cái nhiều nhất**: nó bị cấm đứng ba lần liền, nên cần các chữ khác chen vào làm "vách ngăn". Chữ ít thì đặt đâu cũng được.
- Vậy chiến lược là **tiêu chữ nhiều nhất càng sớm càng tốt**, và chỉ dùng chữ khác khi luật cấm. Mỗi bước: viết chữ còn nhiều nhất; nếu hai ký tự cuối đã là chữ đó, viết chữ nhiều thứ hai (một vách ngăn), rồi bước sau lại quay về chữ nhiều nhất.
- **Khi nào dừng?** Khi chữ được phép viết tiếp theo đã hết. Lúc đó mọi chữ còn lại đều là cùng một loại và đã đứng hai lần ở cuối: không thể kéo dài thêm.
- **Vì sao tối ưu?** Sắp số lượng `x ≥ y ≥ z`. Nếu `x ≤ 2·(y + z + 1)` thì dùng được hết mọi chữ. Ngược lại `y + z` chữ khác chỉ tạo ra `y + z + 1` khe, mỗi khe chứa tối đa hai chữ lớn, nên độ dài tối đa là `2·(y + z + 1) + y + z`. Thuật toán tham lam đạt đúng giới hạn này vì nó luôn đặt "hai chữ lớn, một vách ngăn".

### Kiến thức cần có trước

- Tham lam "xử lý phần tử khó nhất trước", như trong [767. Reorganize String](11-tham-lam.md#p0767).
- Hàng đợi ưu tiên (heap) để lấy phần tử lớn nhất; với ba phần tử thì sắp xếp ba số mỗi bước là đủ.
- Bài nhỏ hơn cùng ý: [984. String Without AAA or BBB](#p0984) với hai chữ cái.

### Ý tưởng và sơ đồ

Mỗi bước là một quyết định nhỏ:

```mermaid
flowchart TD
    S["Sắp các chữ theo số lượng còn lại, giảm dần"] --> Q1{"Chữ nhiều nhất còn không?"}
    Q1 -- "Hết" --> STOP(["Trả về chuỗi"])
    Q1 -- "Còn" --> Q2{"Hai ký tự cuối đều là chữ đó?"}
    Q2 -- "Không" --> W1["Viết chữ nhiều nhất"] --> S
    Q2 -- "Có" --> Q3{"Chữ nhiều thứ hai còn không?"}
    Q3 -- "Hết" --> STOP
    Q3 -- "Còn" --> W2["Viết chữ nhiều thứ hai<br/>làm vách ngăn"] --> S
```

Lần theo với `a = 1, b = 1, c = 7`:

```mermaid
flowchart LR
    A["c c<br/>c còn 5"] --> B["c c a<br/>vách ngăn"]
    B --> C2["c c a c c<br/>c còn 3"]
    C2 --> D["c c a c c b<br/>vách ngăn"]
    D --> E["c c a c c b c c<br/>c còn 1"]
    E --> F(["a, b đã hết: dừng<br/>độ dài 8 = 2·(1+1+1) + 2"])
```

### Các bước giải

1. Lưu số lượng còn lại của `'a'`, `'b'`, `'c'`.
2. Lặp: sắp ba chữ theo số lượng giảm dần.
3. Duyệt theo thứ tự đó, gặp chữ đã hết thì dừng toàn bộ; gặp chữ làm thành ba liền thì bỏ qua sang chữ kế; còn lại thì viết chữ đó, giảm số lượng và sang vòng lặp mới.
4. Không viết được chữ nào thì trả về chuỗi đã xây.

### Độ phức tạp

- **Thời gian:** O(a + b + c): mỗi vòng viết một ký tự, sắp xếp ba số là hằng số.
- **Bộ nhớ:** O(a + b + c) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Mẫu tham lam **"đặt phần tử nhiều nhất trước, xen vách ngăn khi bị luật cấm"** áp dụng cho nhiều bài sắp xếp lại chuỗi có ràng buộc kề nhau.
- Khi chứng minh tham lam, hãy tìm **cận trên** (ở đây là số khe giữa các vách ngăn) rồi chỉ ra thuật toán đạt cận đó.
- Bẫy: khi chữ nhiều nhất bị cấm, đừng dừng ngay; hãy thử chữ thứ hai. Và nhớ rằng đề cho phép **không dùng hết** chữ cái, khác với [767. Reorganize String](11-tham-lam.md#p0767) (phải dùng hết hoặc trả về rỗng).
- Với ba loại ký tự, sắp xếp ba số mỗi bước gọn hơn heap; với nhiều loại thì dùng heap.

### Bài nâng cao gợi ý

- [984. String Without AAA or BBB](#p0984): phiên bản hai chữ cái, phải dùng hết mọi chữ.
- [767. Reorganize String](11-tham-lam.md#p0767): không cho hai chữ giống nhau đứng cạnh, dùng heap theo số lượng.
- [1054. Distant Barcodes](11-tham-lam.md#p1054): cùng ý tưởng trên mảng số, xếp phần tử nhiều nhất vào các vị trí cách quãng.
- [621. Task Scheduler](11-tham-lam.md#p0621): phần tử nhiều nhất quyết định độ dài lịch, với khoảng cách nguội tổng quát.

### Bài liên quan (cùng tag)

- [420. Strong Password Checker](#p0420) (Greedy, Heap (Priority Queue), String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Greedy, Heap (Priority Queue), String)
- [2182. Construct String With Repeat Limit](#p2182) (Greedy, Heap (Priority Queue), String)
- [3081. Replace Question Marks in String to Minimize Its Value](11-tham-lam.md#p3081) (Greedy, Heap (Priority Queue), String)
- [3170. Lexicographically Minimum String After Removing Stars](07-ngan-xep.md#p3170) (Greedy, Heap (Priority Queue), String)
- [3781. Maximum Score After Binary Swaps](11-tham-lam.md#p3781) (Greedy, Heap (Priority Queue), String)

---

## <a id="p1408"></a>1408. String Matching in an Array

**Độ khó:** Dễ · **Tag:** Array, String, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/string-matching-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/1408-string-matching-in-an-array/)

### Bài toán hỏi gì

Cho một danh sách các từ khác nhau, trả về (theo thứ tự bất kỳ) những từ là **chuỗi con liên tiếp** của một từ khác trong danh sách.

### Cách nghĩ

- **Ngây thơ và đủ tốt:** với mỗi từ, so với mọi từ khác bằng hàm tìm chuỗi con có sẵn. Có tối đa 100 từ, mỗi từ dài tối đa 30 ký tự, nên kể cả O(n² · L²) vẫn chỉ vài triệu phép so sánh.
- **Điểm cần nghĩ:** đọc kỹ giới hạn trước khi tối ưu. Ở đây "giải pháp thông minh" (trie hậu tố, Aho-Corasick) chỉ làm code dài thêm mà không đem lại gì.
- **Lọc rẻ:** các từ khác nhau, nên một từ chỉ có thể nằm trong một từ **dài hơn hẳn**. So độ dài trước giúp bỏ qua nhiều phép tìm kiếm.
- **Tránh trùng:** một từ có thể nằm trong nhiều từ khác (ví dụ `"a"` nằm trong `"ab"` và `"abc"`). Ngay khi tìm thấy một từ chứa nó, ghi nhận rồi **dừng vòng trong**.

### Kiến thức cần có trước

- Phép kiểm tra chuỗi con: `in` (Python), `includes` (JS/TS), `Contains` (C#).
- Ước lượng độ phức tạp từ giới hạn đề bài.
- Tìm chuỗi con cổ điển như [28. Find the Index of the First Occurrence in a String](#p0028).

### Ý tưởng và sơ đồ

Với `words = ["mass", "as", "hero", "superhero"]`:

```mermaid
flowchart LR
    W1["mass: không nằm trong từ nào dài hơn"] --> R1["bỏ qua"]
    W2["as: nằm trong mass"] --> R2["thêm as"]
    W3["hero: nằm trong superhero"] --> R3["thêm hero"]
    W4["superhero: không có từ nào dài hơn"] --> R4["bỏ qua"]
```

Vòng lặp kiểm tra một từ:

```mermaid
flowchart TD
    A["Từ w tại i"] --> B["Xét từ other tại j"]
    B --> C{"j khác i và other dài hơn w?"}
    C -- "Không" --> NX["Sang j tiếp theo"] --> B
    C -- "Có" --> D{"other chứa w?"}
    D -- "Có" --> ADD(["Thêm w, dừng vòng trong"])
    D -- "Không" --> NX
```

### Các bước giải

1. Với mỗi từ `w` ở chỉ số `i`:
2. Duyệt mọi từ `other` ở chỉ số `j ≠ i`; nếu `other` dài hơn `w` và chứa `w`, thêm `w` vào kết quả và chuyển sang từ kế tiếp.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n² · L²) trong trường hợp xấu với tìm chuỗi con đơn giản; rất nhỏ với giới hạn đã cho.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- **Đọc giới hạn trước khi tối ưu**: lời giải vét cạn rõ ràng thường là lựa chọn đúng khi dữ liệu nhỏ.
- Bộ lọc rẻ (so độ dài) đặt trước phép kiểm tra đắt.
- Nhớ `break` để mỗi đáp án chỉ xuất hiện một lần khi nhiều từ cùng chứa nó.
- Nếu dữ liệu lớn, có thể ghép mọi từ thành một chuỗi với ký tự phân cách rồi đếm số lần xuất hiện (từ xuất hiện ít nhất hai lần là đáp án), hoặc dùng KMP/Aho-Corasick.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](#p0028): tìm vị trí xuất hiện đầu tiên của chuỗi con, nền tảng để học KMP.
- [796. Rotate String](#p0796): kiểm tra phép xoay bằng mẹo chuỗi con của `s + s`.
- [459. Repeated Substring Pattern](#p0459): lại là mẹo chuỗi con, kết hợp lý luận chu kỳ.

### Bài liên quan (cùng tag)

- [1023. Camelcase Matching](02-hai-con-tro.md#p1023) (Array, String, String Matching)
- [2185. Counting Words With a Given Prefix](#p2185) (Array, String, String Matching)
- [2301. Match Substring After Replacement](#p2301) (Array, String, String Matching)
- [3042. Count Prefix and Suffix Pairs I](16-cay-tien-to-trie.md#p3042) (Array, String, String Matching)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Array, String, String Matching)
- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Array, String, String Matching)

---

## <a id="p1410"></a>1410. HTML Entity Parser

**Độ khó:** Trung bình · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/html-entity-parser/) · [Lời giải 4 ngôn ngữ](../../medium/1410-html-entity-parser/)

### Bài toán hỏi gì

Thay sáu thực thể HTML quen thuộc (dấu ngoặc kép, nháy đơn, dấu và, lớn hơn, nhỏ hơn, gạch chéo; viết dạng `&quot;`, `&apos;`, `&amp;`, `&gt;`, `&lt;`, `&frasl;`) trong văn bản bằng ký tự thật mà chúng đại diện. Mọi thứ khác, kể cả các "thực thể" lạ, giữ nguyên.

### Cách nghĩ

- **Ngây thơ:** gọi hàm "thay tất cả" sáu lần, mỗi lần một thực thể. Trông đúng, nhưng có **bẫy giải mã hai lần**: với `&amp;gt;`, nếu thay `&amp;` trước thì được `&gt;`, rồi lần thay `&gt;` lại biến nó thành `>`. Đáp án đúng là `&gt;`, vì mỗi đoạn của văn bản **gốc** chỉ được giải mã một lần.
- Có thể sửa bằng cách thay `&amp;` **sau cùng**, nhưng cách đó dựa vào một mẹo thứ tự dễ quên.
- **Cách chắc chắn:** quét **một lượt từ trái sang phải**. Ký tự nào đã ghi ra kết quả thì không bao giờ bị đọc lại, nên không thể giải mã hai lần.
- Tại mỗi dấu `&`, thử khớp lần lượt sáu thực thể ngay tại vị trí đó. Khớp thì ghi ký tự tương ứng và nhảy qua cả thực thể; không khớp thì ghi `&` và đi tiếp một bước.
- Đây là ý tưởng của mọi **bộ phân tích từ vựng (lexer)** đơn giản: đọc tuần tự, mỗi lần tiêu thụ một "token".

### Kiến thức cần có trước

- Duyệt chuỗi bằng chỉ số và so khớp tiền tố tại một vị trí (`startswith(prefix, i)`).
- Bảng băm/danh sách cặp để ánh xạ thực thể sang ký tự.
- Dựng chuỗi kết quả bằng mảng ký tự hoặc `StringBuilder` thay vì cộng chuỗi liên tục.

### Ý tưởng và sơ đồ

Vì sao "thay tất cả" lần lượt bị sai, còn quét một lượt thì đúng (ví dụ đầu vào là dấu và, chữ `amp;gt;`):

```mermaid
flowchart TD
    IN["Đầu vào: #38;amp;gt;"] --> W1["Thay tất cả #38;amp; trước"]
    W1 --> W2["Được #38;gt;"]
    W2 --> W3["Thay tất cả #38;gt;"]
    W3 --> BAD(["Ra ký tự lớn hơn: SAI"])
    IN --> S1["Quét một lượt: tại vị trí 0 khớp #38;amp;"]
    S1 --> S2["Ghi #38;, nhảy tới sau dấu chấm phẩy"]
    S2 --> S3["Phần còn lại gt; chép nguyên"]
    S3 --> OK(["Ra #38;gt;: ĐÚNG"])
```

Vòng quét tại mỗi vị trí:

```mermaid
flowchart TD
    A["Vị trí i"] --> Q{"text[i] là dấu #38;?"}
    Q -- "Không" --> C["Chép text[i], i += 1"]
    Q -- "Có" --> M{"Một trong sáu thực thể<br/>bắt đầu tại i?"}
    M -- "Có" --> E["Ghi ký tự tương ứng<br/>i += độ dài thực thể"]
    M -- "Không" --> K["Ghi dấu #38;, i += 1"]
    C --> A
    E --> A
    K --> A
```

### Các bước giải

1. Chuẩn bị danh sách sáu cặp (thực thể, ký tự).
2. Duyệt `text` với chỉ số `i`, dựng chuỗi kết quả.
3. Nếu `text[i]` là `&`: thử từng thực thể; khớp thì ghi ký tự và tăng `i` theo độ dài thực thể, không thì ghi `&` và tăng `i` thêm 1.
4. Ký tự khác thì chép nguyên và tăng `i`.
5. Nối kết quả và trả về.

### Độ phức tạp

- **Thời gian:** O(n · k) với k là tổng độ dài sáu thực thể, một hằng số, nên thực chất O(n).
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- **Thay thế tuần tự nhiều mẫu có thể chồng nhau** là nguồn lỗi kinh điển; một lượt quét trái sang phải tránh được hoàn toàn.
- Mẫu lexer: tại mỗi vị trí, thử các token có thể bắt đầu ở đó, tiêu thụ token khớp, rồi tiếp tục.
- Kiểm tra biên khi so khớp gần cuối chuỗi (ví dụ chuỗi kết thúc bằng `&fras`).
- Dựng chuỗi bằng mảng hoặc `StringBuilder` để tránh O(n²) do cộng chuỗi.

### Bài nâng cao gợi ý

- [1108. Defanging an IP Address](#p1108): bài thay thế chiều ngược lại, rất đơn giản, để so sánh.
- [394. Decode String](07-ngan-xep.md#p0394): phân tích chuỗi có cấu trúc lồng nhau bằng ngăn xếp.
- [722. Remove Comments](#p0722): quét một lượt với trạng thái (đang trong khối chú thích hay không).
- [468. Validate IP Address](#p0468): phân tích và kiểm tra định dạng chuỗi cẩn thận từng trường hợp.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)

---

## <a id="p1415"></a>1415. The k-th Lexicographical String of All Happy Strings of Length n

**Độ khó:** Trung bình · **Tag:** String, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/) · [Lời giải 4 ngôn ngữ](../../medium/1415-the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/)

### Bài toán hỏi gì

Một chuỗi "vui" chỉ gồm các chữ `a`, `b`, `c` và không có hai chữ giống nhau đứng cạnh nhau. Xếp mọi chuỗi vui độ dài `n` theo thứ tự từ điển, trả về chuỗi thứ `k`; nếu không đủ `k` chuỗi thì trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** quay lui sinh lần lượt mọi chuỗi vui theo thứ tự `a < b < c`, đếm tới chuỗi thứ `k` thì dừng. Cách này đúng và đủ nhanh với `n` nhỏ, nhưng trong trường hợp xấu phải sinh gần hết `3 · 2^(n-1)` chuỗi.
- **Đếm trước khi sinh:** chữ đầu có 3 lựa chọn, mỗi chữ sau chỉ còn đúng **2** lựa chọn (khác chữ liền trước). Vậy khi đã cố định một tiền tố dài `i`, số cách hoàn thành luôn là `2^(n-i)`, không phụ thuộc tiền tố cụ thể là gì.
- **Câu hỏi then chốt:** "chuỗi thứ `k` nằm trong khối nào?" Các chuỗi bắt đầu bằng `a` chiếm khối đầu dài `2^(n-1)`, rồi đến khối `b`, rồi khối `c`. Biết kích thước từng khối thì chia lấy phần nguyên là ra chữ cái, chia lấy dư là ra thứ hạng bên trong khối. Lặp lại cho từng vị trí, khối nhỏ đi một nửa mỗi lần.
- Đây là cùng tư duy với việc đọc các chữ số của một số trong **hệ cơ số hỗn hợp** (cơ số 3 cho chữ đầu, cơ số 2 cho các chữ sau), giống [60. Permutation Sequence](05-toan-va-bit.md#p0060).

### Kiến thức cần có trước

- Quay lui sinh tổ hợp theo thứ tự, xem [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) và [22. Generate Parentheses](09-quay-lui.md#p0022).
- Đổi thứ hạng (rank) sang đối tượng bằng phép chia và chia dư, như [60. Permutation Sequence](05-toan-va-bit.md#p0060).
- Phép dịch bit: `1 << (n - 1)` là `2^(n-1)`.

### Ý tưởng và sơ đồ

Cây các chuỗi vui với `n = 3`: mỗi nút có 2 con (trừ gốc có 3), mỗi lá là một chuỗi. Với `k = 9`, thứ hạng tính từ 0 là 8.

```mermaid
flowchart TD
    R["gốc<br/>rank = 8, khối = 4"] -- "8 / 4 = 2 → c" --> C["c<br/>rank = 0, khối = 2"]
    R -.-> A["a (rank 0..3)"]
    R -.-> B["b (rank 4..7)"]
    C -- "lựa chọn [a, b]<br/>0 / 2 = 0 → a" --> CA["ca<br/>rank = 0, khối = 1"]
    C -.-> CB["cb"]
    CA -- "lựa chọn [b, c]<br/>0 / 1 = 0 → b" --> CAB(["cab"])
```

Ta chỉ đi **một đường** từ gốc xuống lá, bỏ qua cả nhánh con mà không cần thăm. Mỗi bước là một quyết định như sau:

```mermaid
flowchart LR
    S["rank, khối, chữ trước"] --> H["khối = khối / 2"]
    H --> O["options = 2 chữ khác chữ trước,<br/>theo thứ tự abc"]
    O --> P["chọn options[rank / khối]"]
    P --> M["rank = rank mod khối"]
    M --> S
```

### Các bước giải

1. `khối = 2^(n-1)`. Nếu `k > 3 · khối`, trả về `""`.
2. Đặt `rank = k - 1`. Chữ đầu là `"abc"[rank / khối]`, rồi `rank = rank mod khối`.
3. Với mỗi vị trí tiếp theo: chia đôi `khối`, lập danh sách 2 chữ khác chữ liền trước (theo thứ tự chữ cái), chọn `options[rank / khối]`, cập nhật `rank = rank mod khối`.
4. Ghép các chữ lại.

### Độ phức tạp

- **Thời gian:** O(n), mỗi vị trí một phép chọn hằng số.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi số cách hoàn thành một tiền tố **không phụ thuộc vào tiền tố đó**, có thể nhảy thẳng tới phần tử thứ `k` thay vì liệt kê: "đếm để bỏ qua cả khối".
- Luôn chuyển `k` sang chỉ số tính từ 0 trước khi chia, nếu không sẽ lệch một ở ranh giới các khối.
- Kiểm tra `k` vượt tổng số chuỗi ngay từ đầu; nếu bỏ quên, phép chia đầu tiên sẽ cho chỉ số 3 ngoài phạm vi `"abc"`.
- Quay lui vẫn là lời giải chấp nhận được với `n ≤ 10`; cách đếm khối là phiên bản tổng quát hơn khi `n` lớn.

### Bài nâng cao gợi ý

- [60. Permutation Sequence](05-toan-va-bit.md#p0060): tìm hoán vị thứ `k` bằng đúng kỹ thuật đếm khối, nhưng kích thước khối là giai thừa.
- [1286. Iterator for Combination](15-thiet-ke-cau-truc-du-lieu.md#p1286): sinh tổ hợp theo thứ tự từ điển, luyện cách đi "tiếp theo" trong không gian tổ hợp.
- [1641. Count Sorted Vowel Strings](05-toan-va-bit.md#p1641): đếm chuỗi thỏa điều kiện về thứ tự chữ, là bước "đếm" của bài này nhưng tách riêng.
- [1220. Count Vowels Permutation](10-quy-hoach-dong.md#p1220): đếm chuỗi có ràng buộc giữa hai chữ cạnh nhau bằng DP, khi số lựa chọn phụ thuộc vào chữ trước.

### Bài liên quan (cùng tag)

- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Backtracking, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Backtracking, String)
- [79. Word Search](09-quay-lui.md#p0079) (Backtracking, String)
- [93. Restore IP Addresses](09-quay-lui.md#p0093) (Backtracking, String)
- [126. Word Ladder II](14-do-thi-bfs-dfs.md#p0126) (Backtracking, String)
- [131. Palindrome Partitioning](09-quay-lui.md#p0131) (Backtracking, String)

---

## <a id="p1417"></a>1417. Reformat The String

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/reformat-the-string/) · [Lời giải 4 ngôn ngữ](../../easy/1417-reformat-the-string/)

### Bài toán hỏi gì

Chuỗi vào gồm chữ cái thường và chữ số. Hãy sắp lại các ký tự sao cho không có hai chữ cái nào và không có hai chữ số nào đứng cạnh nhau; nếu không làm được thì trả về chuỗi rỗng. Cách sắp hợp lệ nào cũng được chấp nhận.

### Cách nghĩ

- **Ngây thơ:** thử các hoán vị cho tới khi gặp cách hợp lệ: O(n!), vô nghĩa.
- **Đặt câu hỏi đúng:** điều kiện chỉ nói về **loại** ký tự (chữ hay số), không quan tâm ký tự cụ thể là gì. Vậy hãy gom thành hai đống: đống chữ và đống số. Trong đống, thứ tự tùy ý.
- Chuỗi xen kẽ hai loại thì hai loại thay phiên nhau, nên số lượng của chúng **chênh nhau tối đa 1**. Chênh từ 2 trở lên thì chắc chắn không làm được.
- Khi làm được, đống **lớn hơn** phải đứng đầu (và nếu nhiều hơn một ký tự thì cũng đứng cuối). Cứ lấy một ký tự đống lớn, một ký tự đống nhỏ, lặp lại.
- Bài này là phiên bản dễ của dạng "sắp lại để hai phần tử kề nhau khác loại": khi chỉ có hai loại, điều kiện có/không có lời giải là một phép so sánh số lượng.

### Kiến thức cần có trước

- Phân loại ký tự: `isdigit` / `isalpha` (Python), so sánh với `'0'`..`'9'` (JS/TS), `char.IsDigit` (C#).
- Đếm và so sánh số lượng hai nhóm; ghép xen kẽ hai mảng.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Chuỗi s"] --> SPLIT["Tách: đống chữ L, đống số D"]
    SPLIT --> Q{"Số chữ cái và số chữ số<br/>chênh nhau ≤ 1?"}
    Q -- "Không" --> E(["Trả về chuỗi rỗng"])
    Q -- "Có" --> B["big = đống lớn hơn<br/>small = đống còn lại"]
    B --> W["Lần lượt: big[i], rồi small[i] nếu có"]
    W --> R(["Trả về chuỗi xen kẽ"])
```

Ví dụ `"covid2019"`: đống chữ `c o v i d` (5), đống số `2 0 1 9` (4). Chênh 1, đống chữ lớn hơn nên đứng đầu: `c2o0v1i9d`. Còn `"leetcode"` có 8 chữ và 0 số, chênh 8, trả về rỗng.

### Các bước giải

1. Tách các chữ cái và các chữ số thành hai danh sách.
2. Nếu độ dài chênh nhau quá 1, trả về `""`.
3. Gọi danh sách dài hơn là `big`, danh sách kia là `small`.
4. Với mỗi chỉ số `i` của `big`, thêm `big[i]`, rồi thêm `small[i]` nếu tồn tại.
5. Ghép lại và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xét và ghi một lần.
- **Bộ nhớ:** O(n) cho hai đống và chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi ràng buộc chỉ phụ thuộc vào **loại** phần tử, hãy gom theo loại trước; bài toán thường nhỏ đi hẳn.
- Hai loại xen kẽ: điều kiện tồn tại là `|đếm1 - đếm2| ≤ 1`, và loại nhiều hơn phải đứng đầu. Quên chọn đúng đống đứng đầu là lỗi hay gặp khi số lượng lệch 1.
- Biên cần thử: chuỗi một ký tự (luôn hợp lệ), chuỗi toàn chữ hoặc toàn số dài từ 2 ký tự (trả về rỗng).

### Bài nâng cao gợi ý

- [767. Reorganize String](11-tham-lam.md#p0767): nhiều loại ký tự, không cho hai ký tự giống nhau kề nhau; điều kiện tồn tại dựa trên ký tự nhiều nhất.
- [922. Sort Array By Parity II](02-hai-con-tro.md#p0922): đặt số chẵn và lẻ xen kẽ theo vị trí, cùng ý "hai loại thay phiên".
- [1405. Longest Happy String](#p1405): ba loại ký tự, ràng buộc không ba ký tự giống nhau liền nhau, giải bằng tham lam.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1419"></a>1419. Minimum Number of Frogs Croaking

**Độ khó:** Trung bình · **Tag:** String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-frogs-croaking/) · [Lời giải 4 ngôn ngữ](../../medium/1419-minimum-number-of-frogs-croaking/)

### Bài toán hỏi gì

Nhiều chú ếch cùng kêu từ `croak`, mỗi chú phát lần lượt từng chữ theo đúng thứ tự, và các chữ của nhiều chú có thể xen kẽ nhau thành một chuỗi. Tìm số ếch ít nhất có thể tạo ra chuỗi đó, hoặc trả về `-1` nếu chuỗi không thể tách thành các tiếng `croak` trọn vẹn.

### Cách nghĩ

- **Ngây thơ:** lặp nhiều lần, mỗi lần quét chuỗi để rút ra một tiếng `croak` theo thứ tự rồi xóa đi. Vừa chậm (O(n²)) vừa khó chứng minh số ếch tìm được là ít nhất.
- **Coi mỗi con ếch là một máy trạng thái** đi qua `c → r → o → a → k`. Ta không cần biết con nào là con nào, chỉ cần biết **có bao nhiêu con đang chờ nói chữ nào**. Đó là bài toán đếm, không phải ghép cặp.
- **Câu hỏi then chốt 1:** gặp chữ `r`, có ai đang chờ nói `r` không? Nếu không thì chuỗi sai ngay, vì `r` không thể xuất hiện khi chưa có `c` tương ứng. Tương tự cho `o`, `a`, `k`.
- **Câu hỏi then chốt 2:** gặp chữ `c`, có cần ếch mới không? Một con ếch đã kêu xong `k` có thể kêu lại. Vì thế số ếch cần là **số tiếng kêu đang dở dang lớn nhất tại cùng một thời điểm**, giống bài đếm số phòng họp cần dùng cùng lúc.
- Cuối chuỗi, mọi tiếng kêu phải xong; nếu còn ai dở dang thì trả `-1`.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng nhỏ.
- Ý tưởng "số khoảng chồng nhau lớn nhất" (mỗi tiếng kêu là một khoảng từ `c` tới `k`).
- Kiểm tra tính hợp lệ khi đi từng ký tự, như [20. Valid Parentheses](07-ngan-xep.md#p0020) với ngoặc.

### Ý tưởng và sơ đồ

Một con ếch đi qua các trạng thái sau; `waiting[i]` là số ếch đang đứng ở mũi tên dẫn tới chữ thứ `i`:

```mermaid
stateDiagram-v2
    [*] --> ChoR: c (active + 1)
    ChoR --> ChoO: r
    ChoO --> ChoA: o
    ChoA --> ChoK: a
    ChoK --> [*]: k (active - 1)
```

Vết chạy với `"crcoakroak"`: `active` là số tiếng kêu đang dở, `best` là đỉnh của nó.

```mermaid
flowchart LR
    A["c<br/>active 1, best 1"] --> B["r<br/>active 1"]
    B --> C["c<br/>active 2, best 2"]
    C --> D["o, a, k<br/>ếch 1 xong<br/>active 1"]
    D --> E["r, o, a, k<br/>ếch 2 xong<br/>active 0"]
    E --> R(["Trả về best = 2"])
```

Chữ `c` thứ hai đến khi ếch thứ nhất mới nói tới `r`, nên bắt buộc phải có con thứ hai.

### Các bước giải

1. Ánh xạ `c, r, o, a, k` thành `0..4`; tạo `waiting = [0]*5`, `active = best = 0`.
2. Với mỗi chữ có số thứ tự `i`:
   - Nếu chữ không thuộc `croak`, trả `-1`.
   - `i = 0`: tăng `active`, cập nhật `best`.
   - `i > 0`: nếu `waiting[i] = 0` thì trả `-1`; ngược lại giảm `waiting[i]`.
   - Nếu `i = 4`, giảm `active` (ếch rảnh lại); ngược lại tăng `waiting[i + 1]`.
3. Nếu `active = 0` trả `best`, ngược lại trả `-1`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chữ cập nhật vài biến đếm.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi các thực thể giống hệt nhau, đừng theo dõi từng cá thể; **đếm số cá thể ở mỗi trạng thái** là đủ.
- "Số tài nguyên tối thiểu" khi tài nguyên được tái sử dụng = **mức sử dụng đồng thời cao nhất**.
- Đừng quên kiểm tra cuối: chuỗi có thể hợp lệ từng bước nhưng kết thúc giữa chừng (ví dụ `"croakc"`).
- Kiểm tra `len % 5` hay số lượng từng chữ bằng nhau là điều kiện cần nhưng **chưa đủ**; thứ tự mới là điều quyết định.

### Bài nâng cao gợi ý

- [20. Valid Parentheses](07-ngan-xep.md#p0020): kiểm tra ngoặc hợp lệ, cùng ý "mỗi ký tự đóng phải có ký tự mở đang chờ".
- [1541. Minimum Insertions to Balance a Parentheses String](#p1541): đếm trạng thái đang chờ, nhưng thay vì báo sai thì phải sửa với chi phí nhỏ nhất.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): tính mức sử dụng đồng thời lớn nhất của các khoảng thời gian.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, String)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Counting, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, String)

---

## <a id="p1422"></a>1422. Maximum Score After Splitting a String

**Độ khó:** Dễ · **Tag:** String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-after-splitting-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/1422-maximum-score-after-splitting-a-string/)

### Bài toán hỏi gì

Cắt một chuỗi nhị phân thành hai phần khác rỗng. Điểm của một cách cắt là số chữ `'0'` ở phần trái cộng số chữ `'1'` ở phần phải. Tìm điểm lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí cắt, mỗi lần đếm lại hai phần: O(n²). Với chuỗi ngắn vẫn chạy, nhưng có cách gọn hơn nhiều.
- **Quan sát:** khi dịch vị trí cắt sang phải một ô, đúng **một ký tự** chuyển từ phần phải sang phần trái. Nếu ký tự đó là `'0'`, phần trái thêm một số 0; nếu là `'1'`, phần phải mất một số 1. Mọi thứ khác giữ nguyên.
- Vậy chỉ cần đếm trước tổng số `'1'` (lúc phần phải là cả chuỗi), rồi trượt vị trí cắt và cập nhật hai biến đếm trong O(1). Đây là tư duy **tổng tiền tố** ở dạng gọn nhất: không cần lưu mảng, chỉ cần biến chạy.
- **Bẫy biên:** cả hai phần phải khác rỗng, nên vị trí cắt chỉ đi tới trước ký tự cuối cùng. Với `"11"`, câu trả lời là 1 chứ không phải 2.

### Kiến thức cần có trước

- Duyệt chuỗi và đếm ký tự.
- Ý tưởng tổng tiền tố: giá trị của một tiền tố suy ra từ tiền tố ngắn hơn một phần tử.

### Ý tưởng và sơ đồ

Vết chạy với `s = "011101"`: ban đầu `onesRight = 4`, `zerosLeft = 0`.

```mermaid
flowchart LR
    A["cắt sau '0'<br/>zeros 1, ones 4<br/>điểm 5"] --> B["cắt sau '1'<br/>zeros 1, ones 3<br/>điểm 4"]
    B --> C["cắt sau '1'<br/>zeros 1, ones 2<br/>điểm 3"]
    C --> D["cắt sau '1'<br/>zeros 1, ones 1<br/>điểm 2"]
    D --> E["cắt sau '0'<br/>zeros 2, ones 1<br/>điểm 3"]
    E --> R(["Lớn nhất: 5"])
```

Ký tự cuối `'1'` không bao giờ được chuyển sang trái, vì phần phải phải còn ít nhất một ký tự.

### Các bước giải

1. `onesRight` = số chữ `'1'` trong `s`; `zerosLeft = 0`; `best = 0`.
2. Với mỗi chỉ số `i` từ `0` tới `n - 2`:
   - Nếu `s[i] = '0'`, tăng `zerosLeft`; ngược lại giảm `onesRight`.
   - `best = max(best, zerosLeft + onesRight)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm và một lượt trượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi thử mọi "điểm chia" của mảng, hãy xem lúc dịch điểm chia thì **cái gì thay đổi**; thường chỉ một phần tử, nên cập nhật O(1).
- Có thể làm trong một lượt duy nhất bằng biến đổi đại số: điểm = `zerosLeft - onesLeft + tổng số 1`, nên chỉ cần tối đa hóa `zerosLeft - onesLeft`.
- Luôn kiểm tra điều kiện "khác rỗng" ở hai đầu, nguồn lỗi lệch một phổ biến.

### Bài nâng cao gợi ý

- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525): cũng thử mọi điểm chia, nhưng phải duy trì số ký tự khác nhau ở hai bên.
- [1653. Minimum Deletions to Make String Balanced](11-tham-lam.md#p1653): cùng khung "đếm bên trái, đếm bên phải" để tìm điểm chia tối ưu.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): tích của mọi phần tử trừ chính nó, kết hợp thông tin tiền tố và hậu tố.

### Bài liên quan (cùng tag)

- [848. Shifting Letters](18-mang-cong-don-va-cay-fenwick.md#p0848) (Prefix Sum, String)
- [903. Valid Permutations for DI Sequence](10-quy-hoach-dong.md#p0903) (Prefix Sum, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Prefix Sum, String)
- [1208. Get Equal Substrings Within Budget](03-cua-so-truot.md#p1208) (Prefix Sum, String)
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371) (Prefix Sum, String)
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Prefix Sum, String)

---

## <a id="p1433"></a>1433. Check If a String Can Break Another String

**Độ khó:** Trung bình · **Tag:** String, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-a-string-can-break-another-string/) · [Lời giải 4 ngôn ngữ](../../medium/1433-check-if-a-string-can-break-another-string/)

### Bài toán hỏi gì

Cho hai chuỗi chữ thường cùng độ dài. Hỏi có cách hoán vị hai chuỗi sao cho một chuỗi **không nhỏ hơn** chuỗi kia tại **mọi** vị trí (so từng ký tự) hay không. Chiều nào thắng cũng được.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị của cả hai chuỗi: n! × n!, hoàn toàn bất khả thi.
- **Câu hỏi đúng:** nếu muốn `a` "đè" được `b` ở mọi vị trí, ta nên ghép ký tự nào của `a` với ký tự nào của `b`? Trực giác: ký tự nhỏ nhất của `a` phải đỡ được ký tự nhỏ nhất của `b`, ký tự nhỏ thứ hai đỡ ký tự nhỏ thứ hai, và cứ thế.
- **Lập luận đổi chỗ (exchange argument):** giả sử có một cách ghép hợp lệ mà trong đó hai cặp "bắt chéo" (ký tự nhỏ của `a` ghép với ký tự lớn của `b` và ngược lại). Đổi chỗ để ghép nhỏ với nhỏ, lớn với lớn thì vẫn hợp lệ. Lặp lại đến khi không còn cặp chéo, ta được đúng cách ghép **sắp xếp với sắp xếp**. Vậy: tồn tại cách ghép hợp lệ ⇔ cách ghép theo thứ tự sắp xếp hợp lệ.
- Thế là bài trở thành: sắp xếp hai chuỗi, kiểm tra `a[i] ≥ b[i]` với mọi `i`, hoặc `b[i] ≥ a[i]` với mọi `i`.
- **Tối ưu thêm:** chỉ có 26 chữ cái, nên "sắp xếp" là **đếm**. Và phép so sánh từng vị trí có thể làm trên **số đếm cộng dồn**: chuỗi đã sắp xếp `a` đè được `b` khi và chỉ khi, với mọi chữ cái `c`, số ký tự `≤ c` trong `a` **không nhiều hơn** trong `b`. (Nếu `a` có nhiều ký tự nhỏ hơn thì ở vị trí nào đó `a` buộc phải đặt một ký tự nhỏ đối diện ký tự lớn hơn của `b`.)

### Kiến thức cần có trước

- Sắp xếp và sắp xếp đếm (counting sort) trên bảng chữ cái nhỏ.
- Lập luận tham lam bằng đổi chỗ, giống [455. Assign Cookies](02-hai-con-tro.md#p0455).
- Mảng cộng dồn.

### Ý tưởng và sơ đồ

Với `s1 = "abc"`, `s2 = "xya"`: sắp xếp được `abc` và `axy`.

```mermaid
flowchart LR
    A["s1 sắp xếp: a b c"] --> P1["a ≤ a"]
    B["s2 sắp xếp: a x y"] --> P1
    A --> P2["b ≤ x"]
    B --> P2
    A --> P3["c ≤ y"]
    B --> P3
    P1 --> R(["s2 đè s1 ở mọi vị trí: true"])
    P2 --> R
    P3 --> R
```

Ví dụ thất bại `s1 = "abe"`, `s2 = "acd"`: so từng vị trí `a=a`, `b<c`, `e>d`, chiều so đổi dấu giữa chừng, nên không chuỗi nào đè được chuỗi kia.

Kiểm tra bằng số đếm cộng dồn:

```mermaid
flowchart TD
    S["p1 = p2 = 0<br/>s1Ge = s2Ge = true"] --> L["Chữ cái tiếp theo c<br/>p1 += cnt1[c], p2 += cnt2[c]"]
    L --> Q1{"p1 > p2?"}
    Q1 -- "Có" --> X1["s1Ge = false"]
    Q1 -- "Không" --> Q2{"p2 > p1?"}
    X1 --> Q2
    Q2 -- "Có" --> X2["s2Ge = false"]
    Q2 -- "Không" --> N["Sang chữ cái sau"]
    X2 --> N
    N --> L
```

### Các bước giải

1. Đếm số lần xuất hiện của từng chữ cái trong `s1` và `s2`.
2. Duyệt `a` đến `z`, giữ tổng cộng dồn `p1`, `p2`.
3. Nếu có lúc `p1 > p2` thì `s1` không thể đè `s2`; nếu có lúc `p2 > p1` thì `s2` không thể đè `s1`.
4. Trả về đúng nếu ít nhất một chiều còn hợp lệ sau khi duyệt hết.

(Cách đơn giản hơn để viết: sắp xếp hai chuỗi rồi so từng vị trí, O(n log n).)

### Độ phức tạp

- **Thời gian:** O(n + 26) với cách đếm; O(n log n) nếu sắp xếp thông thường.
- **Bộ nhớ:** O(26).

### Sau bài này bạn nên biết

- Bài "ghép cặp để thắng ở mọi vị trí" thường giải bằng **sắp xếp cả hai rồi ghép theo thứ tự**; chứng minh bằng lập luận đổi chỗ.
- Bảng chữ cái nhỏ ⇒ thay sắp xếp bằng đếm.
- So sánh hai dãy đã sắp xếp có thể chuyển thành so sánh **hàm phân phối tích lũy** (số đếm cộng dồn).
- Đừng quên kiểm tra **cả hai chiều**.

### Bài nâng cao gợi ý

- [870. Advantage Shuffle](11-tham-lam.md#p0870): chỉ cần thắng ở nhiều vị trí nhất, tham lam ghép giá trị nhỏ nhất đủ thắng.
- [455. Assign Cookies](02-hai-con-tro.md#p0455): ghép hai mảng đã sắp xếp bằng hai con trỏ để thỏa nhiều nhất.
- [2410. Maximum Matching of Players With Trainers](11-tham-lam.md#p2410): cùng mẫu ghép tham lam sau khi sắp xếp.

### Bài liên quan (cùng tag)

- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, Sorting, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Greedy, Sorting, String)
- [1520. Maximum Number of Non-Overlapping Substrings](#p1520) (Greedy, Sorting, String)
- [1585. Check If String Is Transformable With Substring Sort Operations](02-hai-con-tro.md#p1585) (Greedy, Sorting, String)
- [1647. Minimum Deletions to Make Character Frequencies Unique](11-tham-lam.md#p1647) (Greedy, Sorting, String)
- [2842. Count K-Subsequences of a String With Maximum Beauty](11-tham-lam.md#p2842) (Greedy, Sorting, String)

---

## <a id="p1446"></a>1446. Consecutive Characters

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/consecutive-characters/) · [Lời giải 4 ngôn ngữ](../../easy/1446-consecutive-characters/)

### Bài toán hỏi gì

Cho một chuỗi khác rỗng, tìm độ dài của khối dài nhất gồm một chữ cái lặp lại liên tiếp.

### Cách nghĩ

- **Ngây thơ:** từ mỗi vị trí, đếm xem chữ đó lặp lại bao xa: O(n²) trong trường hợp xấu.
- **Câu hỏi đúng:** khi đứng ở vị trí `i`, ta chỉ cần biết **khối đang kết thúc ở `i` dài bao nhiêu**. Nếu `s[i]` giống `s[i-1]`, khối đó dài thêm 1; nếu khác, một khối mới bắt đầu với độ dài 1.
- Mỗi khối được "đếm dần" đúng một lần, nên một lượt duyệt là đủ. Đáp án là độ dài lớn nhất từng thấy.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số và so sánh ký tự liền kề.
- Ý tưởng "trạng thái kết thúc tại i", nền móng của nhiều bài DP và cửa sổ trượt.

### Ý tưởng và sơ đồ

Với `s = "abbcccd"`:

```mermaid
flowchart LR
    A["a: run 1"] --> B["b: khác, run 1"]
    B --> C["b: giống, run 2"]
    C --> D["c: khác, run 1"]
    D --> E["c: run 2"]
    E --> F["c: run 3, best 3"]
    F --> G["d: run 1"]
    G --> R(["Trả về 3"])
```

### Các bước giải

1. Đặt `best = run = 1`.
2. Với mỗi `i` từ 1: nếu `s[i] == s[i-1]` thì `run += 1`, ngược lại `run = 1`.
3. Cập nhật `best = max(best, run)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"độ dài chuỗi chạy" (run length)**: giữ độ dài khối hiện tại, reset khi điều kiện bị phá.
- Đừng quên cập nhật kết quả cả khi khối kéo dài tới cuối chuỗi (cập nhật mỗi bước sẽ tránh lỗi này).
- Đây là phiên bản đơn giản của cửa sổ trượt: cửa sổ chỉ co về 1 khi gặp ký tự khác.

### Bài nâng cao gợi ý

- [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485): cùng mẫu trên mảng nhị phân.
- [674. Longest Continuous Increasing Subsequence](12-ma-tran-khoang-mo-phong.md#p0674): thay điều kiện "bằng" bằng "tăng".
- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): cho phép lật tối đa k số 0, cần cửa sổ trượt thật sự.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): cửa sổ trượt với điều kiện "không lặp ký tự".

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1451"></a>1451. Rearrange Words in a Sentence

**Độ khó:** Trung bình · **Tag:** String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/rearrange-words-in-a-sentence/) · [Lời giải 4 ngôn ngữ](../../medium/1451-rearrange-words-in-a-sentence/)

### Bài toán hỏi gì

Một câu gồm các từ viết thường cách nhau một dấu cách, chữ cái đầu câu viết hoa. Sắp xếp lại các từ theo độ dài tăng dần; các từ dài bằng nhau giữ nguyên thứ tự ban đầu. Trả về câu mới, chỉ chữ cái đầu tiên viết hoa.

### Cách nghĩ

- Yêu cầu "các từ bằng độ dài giữ thứ tự cũ" chính là định nghĩa của **sắp xếp ổn định (stable sort)**. Không cần tự gắn chỉ số làm khóa phụ nếu thư viện đã đảm bảo tính ổn định.
- Thư viện nào ổn định? `list.sort` của Python (Timsort), `Array.prototype.sort` của JavaScript (bắt buộc ổn định từ ES2019), `OrderBy` của LINQ trong C#. Lưu ý: `Array.Sort` / `List.Sort` của C# **không** ổn định, nên ở đây dùng `OrderBy`.
- Phần còn lại là xử lý chữ hoa: từ đầu tiên của câu gốc mang chữ hoa, nhưng có thể bị đẩy ra giữa câu. Cách gọn nhất là **viết thường toàn bộ trước**, sắp xếp, rồi viết hoa ký tự đầu của kết quả.
- Nếu ngôn ngữ không có sắp xếp ổn định, thay khóa bằng cặp `(độ dài, chỉ số ban đầu)`, hoặc dùng đếm phân phối theo độ dài (độ dài từ bị chặn), cũng ổn định một cách tự nhiên.

### Kiến thức cần có trước

- Tách và nối chuỗi theo dấu cách.
- Sắp xếp với hàm khóa / hàm so sánh, và khái niệm sắp xếp ổn định.

### Ý tưởng và sơ đồ

Với `"Keep calm and code on"`:

```mermaid
flowchart LR
    A["Keep calm and code on"] --> B["viết thường, tách:<br/>keep, calm, and, code, on"]
    B --> C["sắp ổn định theo độ dài:<br/>on(2), and(3), keep(4), calm(4), code(4)"]
    C --> D(["On and keep calm code"])
```

Ba từ dài 4 giữ đúng thứ tự `keep, calm, code` như trong câu gốc. Nếu dùng sắp xếp không ổn định, thứ tự này có thể bị xáo trộn.

### Các bước giải

1. Viết thường toàn bộ câu và tách theo dấu cách.
2. Sắp xếp ổn định các từ theo độ dài.
3. Nối lại bằng một dấu cách.
4. Viết hoa ký tự đầu tiên rồi trả về.

### Độ phức tạp

- **Thời gian:** O(m log m) cho việc sắp xếp `m` từ, cộng O(L) cho xử lý chuỗi độ dài `L`.
- **Bộ nhớ:** O(L).

### Sau bài này bạn nên biết

- Nhận ra yêu cầu "giữ thứ tự ban đầu khi hòa" là tín hiệu dùng **sắp xếp ổn định**.
- Biết thư viện nào ổn định: Python `sort`, JS `sort` (ES2019+), C# `OrderBy`; C# `Array.Sort` thì không.
- Chuẩn hóa dữ liệu (viết thường) **trước** khi biến đổi giúp tránh nhiều trường hợp đặc biệt.

### Bài nâng cao gợi ý

- [1859. Sorting the Sentence](01-mang-va-bang-bam.md#p1859): sắp xếp lại các từ theo chỉ số gắn ở cuối mỗi từ.
- [937. Reorder Data in Log Files](#p0937): sắp xếp với khóa nhiều tầng và yêu cầu giữ thứ tự một nhóm.
- [791. Custom Sort String](01-mang-va-bang-bam.md#p0791): sắp xếp theo một thứ tự tùy chỉnh.
- [179. Largest Number](11-tham-lam.md#p0179): sắp xếp với hàm so sánh tự định nghĩa trên chuỗi.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Sorting, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Sorting, String)
- [242. Valid Anagram](01-mang-va-bang-bam.md#p0242) (Sorting, String)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Sorting, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Sorting, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Sorting, String)

---

## <a id="p1455"></a>1455. Check If a Word Occurs As a Prefix of Any Word in a Sentence

**Độ khó:** Dễ · **Tag:** Two Pointers, String, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-a-word-occurs-as-a-prefix-of-any-word-in-a-sentence/) · [Lời giải 4 ngôn ngữ](../../easy/1455-check-if-a-word-occurs-as-a-prefix-of-any-word-in-a-sentence/)

### Bài toán hỏi gì

Một câu gồm các từ cách nhau đúng một dấu cách. Tìm vị trí (đánh số từ 1) của **từ đầu tiên** bắt đầu bằng một từ khóa cho trước; nếu không có từ nào như vậy thì trả về `-1`.

### Cách nghĩ

- Từ khóa phải là **tiền tố** của một từ, tức là khớp ngay từ ký tự đầu của từ đó. Vậy chỉ cần quan tâm tới **điểm bắt đầu của mỗi từ**, không cần tìm khắp câu như bài tìm chuỗi con.
- Cách tự nhiên nhất: tách câu theo dấu cách, rồi kiểm tra từng từ theo thứ tự bằng phép "bắt đầu bằng" (`startswith`). Từ đầu tiên khớp chính là đáp án, nên dừng ngay khi gặp.
- **Bẫy thường gặp:** dùng tìm chuỗi con trên cả câu (như `sentence.find(searchWord)`) sẽ sai, vì từ khóa có thể xuất hiện ở **giữa** một từ (ví dụ "ab" nằm trong "bab" nhưng không phải tiền tố). Phải kiểm tra tại đầu từ.
- Nếu muốn không tốn bộ nhớ cho danh sách từ, có thể dùng hai con trỏ: một con trỏ chạy trên câu, mỗi khi đứng ở đầu từ thì so khớp với từ khóa. Ý tưởng giống hệt, chỉ khác cách cài đặt.

### Kiến thức cần có trước

- Tách chuỗi (`split`) và kiểm tra tiền tố (`startswith` / `startsWith` / `StartsWith`).
- Đánh số từ 1 hay từ 0: đề yêu cầu vị trí bắt đầu từ 1.
- Khái niệm tiền tố chung, như trong [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014).

### Ý tưởng và sơ đồ

Với câu `"this problem is an easy problem"` và từ khóa `"pro"`:

```mermaid
flowchart LR
    W1["1: this<br/>không khớp"] --> W2["2: problem<br/>bắt đầu bằng 'pro'"]
    W2 --> R(["Trả về 2<br/>(bỏ qua lần khớp ở từ 6)"])
```

Quy trình kiểm tra từng từ:

```mermaid
flowchart TD
    S["Tách câu thành các từ"] --> L["Lấy từ thứ i (từ 1)"]
    L --> Q{"Từ bắt đầu bằng searchWord?"}
    Q -- "Có" --> OK(["Trả về i"])
    Q -- "Không" --> N{"Còn từ?"}
    N -- "Có" --> L
    N -- "Không" --> NO(["Trả về -1"])
```

### Các bước giải

1. Tách câu theo dấu cách thành danh sách từ.
2. Duyệt các từ với chỉ số bắt đầu từ 1.
3. Gặp từ đầu tiên có tiền tố là `searchWord` thì trả về chỉ số đó.
4. Duyệt hết mà không gặp thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(L), với `L` là độ dài câu: tách câu đọc mỗi ký tự một lần, mỗi phép kiểm tra tiền tố dừng sau tối đa `len(searchWord)` ký tự.
- **Bộ nhớ:** O(L) cho danh sách từ (cách hai con trỏ đưa về O(1)).

### Sau bài này bạn nên biết

- Phân biệt **tiền tố** và **chuỗi con**: tiền tố phải khớp tại vị trí bắt đầu.
- Khi cần "phần tử đầu tiên thỏa điều kiện", dừng sớm ngay khi gặp.
- Nếu phải trả lời **rất nhiều** truy vấn tiền tố trên cùng một tập từ, hãy nghĩ tới **cây tiền tố (Trie)**.

### Bài nâng cao gợi ý

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014): tìm tiền tố chung dài nhất của nhiều chuỗi.
- [28. Find the Index of the First Occurrence in a String](#p0028): tìm chuỗi con trong chuỗi; nền tảng cho các thuật toán so khớp như KMP.
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208): cấu trúc dữ liệu chuyên trả lời truy vấn tiền tố.
- [1408. String Matching in an Array](#p1408): kiểm tra chuỗi nào là chuỗi con của chuỗi khác trong một mảng.

### Bài liên quan (cùng tag)

- [28. Find the Index of the First Occurrence in a String](#p0028) (String, String Matching, Two Pointers)
- [1023. Camelcase Matching](02-hai-con-tro.md#p1023) (String, String Matching, Two Pointers)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (String, String Matching, Two Pointers)
- [3008. Find Beautiful Indices in the Given Array II](#p3008) (String, String Matching, Two Pointers)
- [3455. Shortest Matching Substring](02-hai-con-tro.md#p3455) (String, String Matching, Two Pointers)
- [5. Longest Palindromic Substring](#p0005) (String, Two Pointers)

---

## <a id="p1461"></a>1461. Check If a String Contains All Binary Codes of Size K

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Bit Manipulation, Rolling Hash, Hash Function, Directed Acyclic Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/) · [Lời giải 4 ngôn ngữ](../../medium/1461-check-if-a-string-contains-all-binary-codes-of-size-k/)

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm `0` và `1` cùng số nguyên `k`. Hỏi mọi chuỗi nhị phân độ dài `k` (có `2^k` chuỗi như vậy) có đều xuất hiện trong chuỗi đã cho dưới dạng chuỗi con hay không.

### Cách nghĩ

- **Ngây thơ:** sinh từng chuỗi trong `2^k` chuỗi rồi tìm trong `s`: với `k = 20` có hơn một triệu chuỗi, mỗi lần tìm O(n·k), quá chậm.
- **Lật ngược câu hỏi:** thay vì tìm từng mã trong `s`, hãy **liệt kê các cửa sổ** độ dài `k` của `s` (chỉ có `n − k + 1` cái) và đếm xem có bao nhiêu cửa sổ **khác nhau**. Đáp án là `true` khi số này bằng `2^k`.
- **Cắt nhanh:** nếu số cửa sổ `n − k + 1` còn nhỏ hơn `2^k` thì chắc chắn không đủ, trả về `false` ngay. Điều này cũng giữ cho thuật toán không bao giờ phải cấp phát mảng lớn vô ích.
- **Tránh cắt chuỗi:** bỏ từng cửa sổ (chuỗi con độ dài `k`) vào tập hợp tốn O(k) mỗi lần. Tốt hơn, coi mỗi cửa sổ là một **số nhị phân `k` bit**. Khi trượt sang phải: dịch trái một bit, thêm bit mới, rồi xóa bit vừa rời cửa sổ bằng mặt nạ `2^k − 1`. Đây là **băm cuộn (rolling hash)** đơn giản nhất: mã băm là chính giá trị số, không bao giờ va chạm.
- Vì mã nằm trong `[0, 2^k)`, dùng một **mảng boolean** độ dài `2^k` thay cho tập băm: nhanh và gọn.

### Kiến thức cần có trước

- Biểu diễn nhị phân, dịch bit và phép AND với mặt nạ.
- Cửa sổ trượt độ dài cố định, như [1456. Maximum Number of Vowels in a Substring of Given Length](03-cua-so-truot.md#p1456).
- Ý tưởng băm cuộn trong [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187).

### Ý tưởng và sơ đồ

Với `s = "00110110"`, `k = 2` (mặt nạ `11`):

```mermaid
flowchart LR
    A["'00' → 0"] --> B["'01' → 1"]
    B --> C["'11' → 3"]
    C --> D["'10' → 2"]
    D --> E(["Đã thấy 0, 1, 3, 2<br/>đủ 4 = 2² mã → true"])
```

Một bước cập nhật mã cuộn:

```mermaid
flowchart TD
    S["code = mã của cửa sổ trước"] --> SH["code = code << 1<br/>(dịch trái, chừa chỗ)"]
    SH --> OR["code = code | bit mới"]
    OR --> AND["code = code & (2^k − 1)<br/>(bỏ bit đã rời cửa sổ)"]
    AND --> Q{"Đã đọc đủ k ký tự<br/>và seen[code] chưa đánh dấu?"}
    Q -- "Có" --> M["Đánh dấu, found += 1<br/>found = 2^k thì trả về true"]
    Q -- "Không" --> NX["Sang ký tự tiếp theo"]
```

### Các bước giải

1. Đặt `need = 2^k`; nếu `n − k + 1 < need` thì trả về `false`.
2. Tạo mảng `seen` độ dài `need`, biến `code = 0`, `found = 0`.
3. Với mỗi ký tự ở vị trí `i`: `code = ((code << 1) | bit) & (need − 1)`.
4. Khi `i ≥ k − 1` và `seen[code]` chưa đánh dấu: đánh dấu, tăng `found`; nếu `found == need` thì trả về `true`.
5. Hết chuỗi thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự O(1).
- **Bộ nhớ:** O(2^k) cho mảng đánh dấu (khoảng một triệu phần tử khi `k = 20`).

### Sau bài này bạn nên biết

- Khi phải kiểm tra "mọi thứ trong một tập lớn có xuất hiện không", hãy **liệt kê những gì thật sự xuất hiện** và đếm, thay vì tìm từng thứ.
- Cửa sổ nhị phân độ dài cố định = một số nguyên `k` bit; cập nhật bằng dịch bit và mặt nạ.
- Một **điều kiện đếm** rẻ (đủ số cửa sổ hay không) thường cho phép thoát sớm.
- Khi miền giá trị nhỏ và liên tục, **mảng đánh dấu** tốt hơn bảng băm.

### Bài nâng cao gợi ý

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187): băm cuộn trên bảng chữ cái 4 ký tự, tìm cửa sổ lặp lại.
- [753. Cracking the Safe](14-do-thi-bfs-dfs.md#p0753): bài ngược lại, xây chuỗi ngắn nhất chứa mọi mã (dãy de Bruijn).
- [89. Gray Code](05-toan-va-bit.md#p0089): liệt kê mọi mã `k` bit theo thứ tự đặc biệt, luyện thêm tư duy về không gian `2^k` mã.

### Bài liên quan (cùng tag)

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Function, Hash Table, Rolling Hash, String)
- [214. Shortest Palindrome](#p0214) (Hash Function, Rolling Hash, String)
- [336. Palindrome Pairs](#p0336) (Hash Function, Hash Table, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Bit Manipulation, Hash Table, String)
- [535. Encode and Decode TinyURL](15-thiet-ke-cau-truc-du-lieu.md#p0535) (Hash Function, Hash Table, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Bit Manipulation, Hash Table, String)

---

## <a id="p1507"></a>1507. Reformat Date

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/reformat-date/) · [Lời giải 4 ngôn ngữ](../../easy/1507-reformat-date/)

### Bài toán hỏi gì

Một ngày được viết bằng chữ theo dạng "ngày kèm hậu tố thứ tự, tên tháng viết tắt ba chữ cái, năm" (kiểu tiếng Anh). Hãy đổi nó sang dạng chuẩn ISO `YYYY-MM-DD`, tháng và ngày luôn có hai chữ số.

### Cách nghĩ

- **Đừng vội nghĩ tới thư viện ngày giờ:** `datetime.strptime` hay `Date.parse` có thể làm được, nhưng hậu tố `st`, `nd`, `rd`, `th` không phải định dạng chuẩn, và việc phụ thuộc vào locale dễ gây lỗi ngầm. Bài này nhỏ, tự xử lý sẽ rõ ràng hơn.
- **Quan sát cấu trúc:** đầu vào luôn có đúng **ba phần cách nhau bởi dấu cách**, theo thứ tự cố định. Không cần phân tích cú pháp phức tạp, chỉ cần `split`.
- **Mỗi phần một phép biến đổi nhỏ:**
  - Ngày: hậu tố luôn dài đúng **2 ký tự**, nên cắt bỏ 2 ký tự cuối là còn con số. Không cần quan tâm hậu tố là gì.
  - Tháng: chỉ có 12 giá trị cố định, nên một **bảng tra** (mảng hoặc bảng băm) từ tên sang số là đủ.
  - Năm: đã đúng dạng 4 chữ số, giữ nguyên.
- **Chi tiết dễ quên:** đệm số 0 ở đầu cho tháng và ngày một chữ số (`6` thành `06`).

### Kiến thức cần có trước

- Tách chuỗi (`split`) và cắt chuỗi con (`slice`, `Substring`).
- Mảng tra cứu hoặc bảng băm (xem [1. Two Sum](01-mang-va-bang-bam.md#p0001) cho bảng băm).
- Định dạng số có đệm số 0: `f"{m:02d}"` (Python), `padStart` (JS/TS), `{m:D2}` (C#).

### Ý tưởng và sơ đồ

Với đầu vào `"6th Jun 1933"`:

```mermaid
flowchart LR
    IN["'6th Jun 1933'"] --> SP["split theo dấu cách"]
    SP --> D["'6th'<br/>bỏ 2 ký tự cuối: 6<br/>đệm: '06'"]
    SP --> M["'Jun'<br/>vị trí trong Jan..Dec: 5<br/>cộng 1, đệm: '06'"]
    SP --> Y["'1933'<br/>giữ nguyên"]
    D --> OUT(["'1933-06-06'"])
    M --> OUT
    Y --> OUT
```

Điểm đáng học là cách **chia bài toán theo từng trường dữ liệu**: mỗi trường có quy tắc riêng, xử lý độc lập rồi ghép lại. Đây cũng là cách nghĩ khi viết bộ chuyển đổi định dạng lớn hơn (log, CSV, ngày giờ).

### Các bước giải

1. Tách chuỗi thành `day`, `month`, `year`.
2. Lấy `day` bỏ hai ký tự cuối, đổi sang số.
3. Tìm vị trí của `month` trong danh sách `Jan..Dec`, cộng 1.
4. Ghép `year-MM-DD`, đệm số 0 cho tháng và ngày.

### Độ phức tạp

- **Thời gian:** O(1), độ dài đầu vào bị chặn bởi một hằng số nhỏ.
- **Bộ nhớ:** O(1), chỉ có bảng 12 tháng.

### Sau bài này bạn nên biết

- Với chuỗi có **định dạng cố định**, hãy khai thác cấu trúc (số phần, độ dài hậu tố) thay vì viết bộ phân tích tổng quát.
- Bảng tra nhỏ cố định (tháng, thứ, chữ số La Mã) là công cụ đơn giản nhưng hiệu quả.
- Luôn kiểm tra trường hợp cần **đệm số 0**: đây là lỗi hay gặp nhất ở các bài định dạng.
- Thư viện ngày giờ mạnh nhưng phụ thuộc locale; trong phỏng vấn, tự xử lý thường an toàn và dễ giải thích hơn.

### Bài nâng cao gợi ý

- [1154. Day of the Year](05-toan-va-bit.md#p1154): từ chuỗi `YYYY-MM-DD` tính ngày thứ mấy trong năm, phải xử lý năm nhuận.
- [1185. Day of the Week](05-toan-va-bit.md#p1185): tính thứ trong tuần từ ngày, tháng, năm; luyện đếm ngày qua nhiều năm.
- [1360. Number of Days Between Two Dates](05-toan-va-bit.md#p1360): quy mỗi ngày về số ngày kể từ một mốc rồi trừ nhau.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1520"></a>1520. Maximum Number of Non-Overlapping Substrings

**Độ khó:** Khó · **Tag:** Hash Table, String, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/) · [Lời giải 4 ngôn ngữ](../../hard/1520-maximum-number-of-non-overlapping-substrings/)

### Bài toán hỏi gì

Chọn nhiều nhất có thể các xâu con rời nhau của `s`, sao cho mỗi xâu con được chọn chứa **toàn bộ** các lần xuất hiện của mọi chữ cái có mặt trong nó. Nếu có nhiều cách đạt số lượng lớn nhất, chọn cách có tổng độ dài nhỏ nhất (đề đảm bảo duy nhất). Thứ tự trả về không quan trọng.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi xâu con hợp lệ (O(n²) xâu, kiểm tra mỗi xâu tốn thêm thời gian) rồi chọn tập rời nhau tốt nhất. Quá chậm với n tới 10⁵.
- **Quan sát 1, chữ cái kéo theo chữ cái:** nếu xâu con chứa `c` thì nó phải phủ từ lần xuất hiện đầu tiên tới lần cuối cùng của `c`. Nhưng trong đoạn đó có thể có chữ `d` mà `d` lại kéo dài sang phải, nên đoạn phải nới rộng. Đây là quá trình "đóng" một đoạn: nới mãi tới khi mọi chữ bên trong đều nằm gọn.
- **Quan sát 2, chỉ có tối đa 26 ứng viên:** với mỗi chữ `c`, xét đoạn hợp lệ **nhỏ nhất bắt đầu tại `first[c]`**. Nếu trong lúc nới có chữ nào xuất hiện trước `first[c]`, thì không có đoạn hợp lệ nào bắt đầu ở đây, bỏ ứng viên này. Mọi đoạn hợp lệ "tối tiểu" đều nằm trong 26 ứng viên đó.
- **Quan sát 3, các ứng viên lồng nhau hoặc rời nhau:** hai đoạn hợp lệ không thể giao nhau một phần, vì khi đó một chữ cái nằm ở phần giao sẽ có lần xuất hiện ở ngoài một trong hai đoạn. Họ đoạn như vậy gọi là "laminar".
- **Quan sát 4, tham lam theo đầu mút phải:** đây là bài chọn nhiều đoạn rời nhau nhất kinh điển, sắp theo đầu phải rồi chọn tham lam. Với họ lồng nhau, đoạn trong cùng luôn kết thúc sớm nhất nên được ưu tiên, nhờ đó tổng độ dài cũng nhỏ nhất.

### Kiến thức cần có trước

- Ghi lại vị trí xuất hiện đầu và cuối của từng ký tự (giống [763. Partition Labels](11-tham-lam.md#p0763)).
- Bài toán xếp lịch khoảng: chọn nhiều đoạn rời nhau nhất bằng tham lam theo đầu mút phải ([435. Non-overlapping Intervals](11-tham-lam.md#p0435)).
- Sắp xếp mảng cặp số.

### Ý tưởng và sơ đồ

Với `s = "adefaddaccc"` (chỉ số 0..10): `a` ở 0..7, `d` ở 1..6, `e` ở 2, `f` ở 3, `c` ở 8..10.

```mermaid
flowchart TD
    A["c = 'a': [0, 7], quét thấy d (1..6), e, f<br/>không nới thêm → [0, 7] hợp lệ"]
    D["c = 'd': [1, 6], quét thấy a ở 4<br/>first[a] = 0 < 1 → bỏ"]
    E["c = 'e': [2, 2] hợp lệ"]
    F["c = 'f': [3, 3] hợp lệ"]
    C["c = 'c': [8, 10] hợp lệ"]
    A --> S["Ứng viên: [2,2], [3,3], [0,7], [8,10]"]
    D --> S
    E --> S
    F --> S
    C --> S
```

Sắp theo đầu phải và chọn tham lam:

```mermaid
flowchart LR
    S1["[2,2] 'e'<br/>chọn, prevEnd = 2"] --> S2["[3,3] 'f'<br/>3 > 2, chọn, prevEnd = 3"]
    S2 --> S3["[0,7]<br/>0 ≤ 3, bỏ"]
    S3 --> S4["[8,10] 'ccc'<br/>chọn"]
    S4 --> R(["Kết quả: e, f, ccc"])
```

Đoạn `[0, 7]` chứa cả `e` lẫn `f`; lấy hai đoạn nhỏ bên trong được nhiều hơn, đúng tinh thần "đoạn trong cùng kết thúc sớm nhất".

### Các bước giải

1. Ghi `first[c]`, `last[c]` cho mọi chữ cái xuất hiện.
2. Với mỗi chữ `c`: `lo = first[c]`, `hi = last[c]`; quét `i` từ `lo` tới `hi` (với `hi` có thể tăng dần): nếu `first[s[i]] < lo` thì loại; nếu không thì `hi = max(hi, last[s[i]])`.
3. Thu các đoạn còn lại, sắp theo `hi` tăng dần.
4. Duyệt, chọn đoạn nếu `lo > prevEnd`, cập nhật `prevEnd = hi`.
5. Trả về các xâu con tương ứng.

### Độ phức tạp

- **Thời gian:** O(26·n): mỗi chữ cái quét tối đa một phần của xâu; sắp 26 đoạn là hằng số.
- **Bộ nhớ:** O(1) ngoài kết quả (26 cặp vị trí, tối đa 26 đoạn).

### Sau bài này bạn nên biết

- Kỹ thuật **"đóng đoạn"**: nới một đoạn cho tới khi nó tự khép kín theo một ràng buộc, rất hay gặp với bài về ký tự.
- Bảng chữ cái nhỏ (26) biến bài tưởng O(n²) thành O(26·n): luôn hỏi "có bao nhiêu ứng viên thật sự?".
- Họ đoạn **lồng nhau hoặc rời nhau** làm cho tham lam theo đầu phải tối ưu cả số lượng lẫn tổng độ dài.
- Bẫy: phải kiểm tra `first[s[i]] < lo` **trong lúc** nới, không phải chỉ ở đầu đoạn.

### Bài nâng cao gợi ý

- [763. Partition Labels](11-tham-lam.md#p0763): cùng ý tưởng first/last, nhưng phải chia hết cả xâu thay vì chọn đoạn.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): nền tảng của bước tham lam theo đầu mút phải.
- [452. Minimum Number of Arrows to Burst Balloons](11-tham-lam.md#p0452): một biến thể khác của tham lam trên đoạn sắp theo đầu phải.

### Bài liên quan (cùng tag)

- [767. Reorganize String](11-tham-lam.md#p0767) (Greedy, Hash Table, Sorting, String)
- [1647. Minimum Deletions to Make Character Frequencies Unique](11-tham-lam.md#p1647) (Greedy, Hash Table, Sorting, String)
- [2842. Count K-Subsequences of a String With Maximum Beauty](11-tham-lam.md#p2842) (Greedy, Hash Table, Sorting, String)
- [3016. Minimum Number of Pushes to Type Word II](01-mang-va-bang-bam.md#p3016) (Greedy, Hash Table, Sorting, String)
- [3035. Maximum Palindromes After Operations](01-mang-va-bang-bam.md#p3035) (Greedy, Hash Table, Sorting, String)
- [3081. Replace Question Marks in String to Minimize Its Value](11-tham-lam.md#p3081) (Greedy, Hash Table, Sorting, String)

---

## <a id="p1531"></a>1531. String Compression II

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/string-compression-ii/) · [Lời giải 4 ngôn ngữ](../../hard/1531-string-compression-ii/)

### Bài toán hỏi gì

Một chuỗi được nén theo kiểu mã hóa độ dài loạt: loạt một ký tự giữ nguyên chữ cái, loạt dài hơn ghi chữ cái kèm số lần lặp. Được xóa tối đa `k` ký tự trước khi nén; tìm độ dài chuỗi nén ngắn nhất có thể.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập ký tự cần xóa, có tới C(n, k) cách, không khả thi với `n = 100`.
- **Tham lam theo từng loạt không đúng:** xóa một ký tự "lạc loài" có thể **nối** hai loạt cách xa nhau. Với `aabaa`, xóa `b` biến hai loạt `a2` thành một loạt `a4`. Vậy quyết định xóa ở đâu ảnh hưởng đến cả những loạt phía sau.
- **Đặt câu hỏi cho ký tự đầu tiên còn lại `s[i]`:** hoặc ta **xóa** nó, hoặc ta **giữ** nó và nó mở đầu một loạt. Nếu giữ, câu hỏi tiếp theo là: loạt này kéo dài tới đâu?
- **Chọn điểm kết thúc loạt:** quét `j` từ `i`, giữ mọi ký tự bằng `s[i]` và xóa mọi ký tự khác ở giữa. Chi phí loạt chỉ phụ thuộc số ký tự giống nhau đã gom, phần còn lại `s[j+1:]` là **cùng bài toán trên hậu tố** với số lượt xóa ít hơn. Đây chính là cấu trúc con tối ưu cho quy hoạch động.
- **Độ dài một loạt `c` ký tự:** 1 nếu `c = 1`; 2 nếu `c < 10`; 3 nếu `c < 100`; 4 nếu `c = 100`. Độ dài chỉ "nhảy" ở các mốc 2, 10, 100.

### Kiến thức cần có trước

- Quy hoạch động trên hậu tố với một chiều "ngân sách" (số lượt xóa còn lại), giống [72. Edit Distance](10-quy-hoach-dong.md#p0072).
- Mã hóa độ dài loạt, xem [443. String Compression](02-hai-con-tro.md#p0443).
- Kỹ thuật "chọn phần tử đầu rồi quyết định nhóm của nó kéo dài tới đâu".

### Ý tưởng và sơ đồ

Gọi `dp[i][r]` là độ dài nén ngắn nhất của `s[i:]` khi còn được xóa tối đa `r` ký tự. Các lựa chọn tại `(i, r)`:

```mermaid
flowchart TD
    S["Trạng thái (i, r)"] --> D["Xóa s[i]<br/>dp[i + 1][r - 1]"]
    S --> K["Giữ s[i], mở loạt mới"]
    K --> J["Quét j = i, i + 1, ...<br/>same: số ký tự bằng s[i]<br/>deleted: số ký tự khác phải xóa"]
    J --> C{"deleted > r?"}
    C -- "Có" --> STOP["Dừng quét"]
    C -- "Không" --> V["Ứng viên:<br/>runLen(same) + dp[j + 1][r - deleted]"]
    V --> J
```

Ví dụ `s = "aaabcccd"`, `k = 2`. Lựa chọn tốt nhất là xóa `b` và `d`:

```mermaid
flowchart LR
    A["aaa: giữ cả 3<br/>a3, độ dài 2"] --> B["b: xóa<br/>còn r = 1"]
    B --> C["ccc: giữ cả 3<br/>c3, độ dài 2"]
    C --> D["d: xóa<br/>còn r = 0"]
    D --> R(["Tổng 4: a3c3"])
```

Vì sao chỉ cần thử `j` tại các vị trí bất kỳ trong quét? Mỗi `j` tương ứng một cách cắt loạt, và việc dừng ngay tại ký tự giống `s[i]` không bao giờ tệ hơn dừng ngay trước nó, nên mọi phương án tối ưu đều được xét tới.

### Các bước giải

1. Khởi tạo `dp[n][r] = 0` với mọi `r`.
2. Duyệt `i` từ `n - 1` về 0, với mỗi `r` từ 0 tới `k`:
   - ứng viên xóa: `dp[i + 1][r - 1]` nếu `r > 0`;
   - ứng viên giữ: quét `j` từ `i`, đếm `same` và `deleted`, dừng khi `deleted > r`; mỗi `j` cho `runLen(same) + dp[j + 1][r - deleted]`.
3. `dp[i][r]` là nhỏ nhất trong các ứng viên; đáp án `dp[0][k]`.

### Độ phức tạp

- **Thời gian:** O(n² · k), tối đa khoảng một triệu phép tính.
- **Bộ nhớ:** O(n · k) cho bảng DP.

### Sau bài này bạn nên biết

- Khi một thao tác (ở đây là xóa) có thể **nối** các nhóm lại, tham lam cục bộ thường sai; hãy tìm cách diễn đạt bằng "phần tử đầu tiên thuộc nhóm nào, nhóm kéo dài tới đâu".
- Chiều "ngân sách còn lại" (`r` lượt xóa) là chiều thứ hai rất hay gặp trong DP.
- Hàm chi phí bậc thang (`runLen`) không cần xử lý riêng: chỉ việc tính trong vòng quét.
- Kiểm tra lời giải bằng một hàm vét cạn trên chuỗi ngắn là cách tốt để bắt lỗi ở loại DP này.

### Bài nâng cao gợi ý

- [443. String Compression](02-hai-con-tro.md#p0443): phần nén cơ bản, không có xóa.
- [1278. Palindrome Partitioning III](10-quy-hoach-dong.md#p1278): DP chia chuỗi thành nhóm, mỗi nhóm có chi phí riêng.
- [72. Edit Distance](10-quy-hoach-dong.md#p0072): DP hai chiều trên chuỗi với các thao tác chỉnh sửa.
- [1335. Minimum Difficulty of a Job Schedule](10-quy-hoach-dong.md#p1335): cùng mẫu "phần tử đầu mở nhóm, chọn điểm kết thúc nhóm".

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, String)
- [72. Edit Distance](10-quy-hoach-dong.md#p0072) (Dynamic Programming, String)

---

## <a id="p1541"></a>1541. Minimum Insertions to Balance a Parentheses String

**Độ khó:** Trung bình · **Tag:** String, Stack, Greedy, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-insertions-to-balance-a-parentheses-string/) · [Lời giải 4 ngôn ngữ](../../medium/1541-minimum-insertions-to-balance-a-parentheses-string/)

### Bài toán hỏi gì

Trong biến thể này, mỗi `(` phải được đóng bằng **hai** dấu `)` liên tiếp nằm sau nó. Tìm số ký tự ít nhất cần chèn để chuỗi trở nên cân bằng theo quy tắc đó.

### Cách nghĩ

- **Từ bài ngoặc quen thuộc:** với ngoặc thường, chỉ cần một bộ đếm số `(` đang chờ đóng. Ngăn xếp chỉ chứa một loại phần tử thì thay được bằng một con số.
- **Điểm khác:** dấu đóng phải đi theo cặp `))`. Vậy khi gặp `)`, hãy đọc **theo cặp**: nếu ký tự kế tiếp cũng là `)` thì có một cặp hoàn chỉnh; nếu không, buộc phải chèn một `)` ngay tại đây, vì ta chỉ được chèn chứ không được xóa, và không ký tự nào phía sau có thể ghép vào dấu `)` lẻ loi này.
- **Mỗi cặp `))` hoàn chỉnh** đóng một `(` đang chờ gần nhất; nếu không còn `(` nào chờ, phải chèn một `(` phía trước nó.
- **Cuối chuỗi:** mỗi `(` còn chờ cần thêm hai `)`.
- Tại sao tham lam đúng? Mỗi quyết định chèn đều là **bắt buộc**: dấu `)` lẻ không thể được ghép về sau, và cặp `))` không có `(` nào trước nó không thể được đóng bởi ký tự nào phía sau.

### Kiến thức cần có trước

- Kiểm tra chuỗi ngoặc hợp lệ bằng ngăn xếp, xem [20. Valid Parentheses](07-ngan-xep.md#p0020).
- Bài chèn tối thiểu cho ngoặc thường: [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921).

### Ý tưởng và sơ đồ

Ví dụ `s = "))())("`:

```mermaid
flowchart LR
    A["i = 0, 1: '))'<br/>không có '(' chờ<br/>chèn '(', inserted = 1"] --> B["i = 2: '('<br/>open = 1"]
    B --> C["i = 3, 4: '))'<br/>đóng '(' đang chờ<br/>open = 0"]
    C --> D["i = 5: '('<br/>open = 1"]
    D --> R(["Cuối: inserted + 2 * open<br/>= 1 + 2 = 3"])
```

Xử lý một dấu `)`:

```mermaid
flowchart TD
    S["Gặp ')' tại i"] --> Q{"s[i + 1] cũng là ')'?"}
    Q -- "Có" --> P["Bước qua 2 ký tự"]
    Q -- "Không" --> I["Chèn một ')'<br/>inserted += 1, bước qua 1"]
    P --> O{"open > 0?"}
    I --> O
    O -- "Có" --> D["open -= 1"]
    O -- "Không" --> L["Chèn một '('<br/>inserted += 1"]
```

### Các bước giải

1. `open = 0`, `inserted = 0`, `i = 0`.
2. Gặp `(`: tăng `open`, sang ký tự kế.
3. Gặp `)`: nếu ký tự kế là `)` thì bước qua hai ký tự, ngược lại `inserted += 1` và bước qua một. Sau đó nếu `open > 0` thì giảm `open`, ngược lại `inserted += 1`.
4. Trả về `inserted + 2 · open`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đọc một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Ngăn xếp chỉ chứa một loại phần tử luôn thay được bằng **một bộ đếm**.
- Khi một "đơn vị" gồm nhiều ký tự (ở đây là `))`), hãy đọc theo đơn vị đó thay vì từng ký tự.
- Bài chèn tối thiểu thường giải bằng tham lam: chỉ chèn khi **bắt buộc**, và chứng minh từng lần chèn là không tránh được.
- Cẩn thận chuỗi như `")()"`: dấu `)` lẻ ở đầu phải được sửa ngay, không được ghép với `)` sau dấu `(`.

### Bài nâng cao gợi ý

- [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921): phiên bản ngoặc thường của cùng ý tưởng.
- [1249. Minimum Remove to Make Valid Parentheses](07-ngan-xep.md#p1249): xóa thay vì chèn, cần nhớ vị trí.
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032): tìm đoạn ngoặc hợp lệ dài nhất, khó hơn.

### Bài liên quan (cùng tag)

- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Bracket Sequences, Greedy, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921) (Bracket Sequences, Greedy, Stack, String)
- [1963. Minimum Number of Swaps to Make the String Balanced](07-ngan-xep.md#p1963) (Bracket Sequences, Greedy, Stack, String)
- [2116. Check if a Parentheses String Can Be Valid](07-ngan-xep.md#p2116) (Bracket Sequences, Greedy, Stack, String)
- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Bracket Sequences, Stack, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Bracket Sequences, Stack, String)

---

## <a id="p1544"></a>1544. Make The String Great

**Độ khó:** Dễ · **Tag:** String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/make-the-string-great/) · [Lời giải 4 ngôn ngữ](../../easy/1544-make-the-string-great/)

### Bài toán hỏi gì

Cho một chuỗi chữ cái, liên tục xoá hai ký tự kề nhau là cùng một chữ nhưng khác hoa/thường (như `a` và `A`) cho đến khi không còn cặp nào như vậy, rồi trả về phần còn lại.

### Cách nghĩ

- **Ngây thơ:** quét chuỗi, thấy cặp nào thì xoá rồi quét lại từ đầu. Mỗi lần xoá có thể tốn O(n), tổng cộng O(n²).
- **Quan sát:** sau khi xoá một cặp, hai ký tự vốn bị ngăn cách giờ đứng cạnh nhau và có thể tạo cặp mới. Hiện tượng "xoá ở giữa làm lộ ra cặp mới" chính là cách dấu ngoặc khớp nhau trong [20. Valid Parentheses](07-ngan-xep.md#p0020).
- Vì vậy ta giữ các ký tự **còn sống** trong một **ngăn xếp**: ký tự mới chỉ cần so với đỉnh ngăn xếp, tức ký tự sống gần nhất bên trái. Nếu khớp thì cả hai cùng biến mất; nếu không thì đẩy vào.
- Kết quả cuối cùng không phụ thuộc thứ tự xoá, nên cách quét một lượt từ trái sang phải là đủ.

### Kiến thức cần có trước

- Ngăn xếp: đẩy, lấy ra, xem đỉnh trong O(1).
- Mã ký tự ASCII: chữ hoa và chữ thường của cùng một chữ cách nhau đúng 32.
- Bài khớp ngoặc [20. Valid Parentheses](07-ngan-xep.md#p0020).

### Ý tưởng và sơ đồ

Mỗi ký tự đi qua một quyết định duy nhất:

```mermaid
flowchart TD
    C["Đọc ký tự c"] --> Q{"Ngăn xếp không rỗng và<br/>|đỉnh - c| = 32?"}
    Q -- "Có" --> P["Lấy đỉnh ra<br/>(hai ký tự triệt tiêu)"]
    Q -- "Không" --> U["Đẩy c vào"]
    P --> N["Ký tự tiếp theo"]
    U --> N
```

Lần theo `"abBAcC"`:

```mermaid
flowchart LR
    S0["[]"] -- "a" --> S1["[a]"]
    S1 -- "b" --> S2["[a, b]"]
    S2 -- "B khớp b" --> S3["[a]"]
    S3 -- "A khớp a" --> S4["[]"]
    S4 -- "c" --> S5["[c]"]
    S5 -- "C khớp c" --> S6(["[] → chuỗi rỗng"])
```

Chú ý `"aa"` không bị xoá: hai ký tự giống hệt nhau (cùng chữ thường) có hiệu bằng 0, không phải 32.

### Các bước giải

1. Tạo ngăn xếp rỗng (trong C# dùng `StringBuilder` làm ngăn xếp).
2. Với mỗi ký tự `c`: nếu đỉnh ngăn xếp có mã lệch đúng 32 so với `c`, lấy đỉnh ra; ngược lại đẩy `c` vào.
3. Nối các ký tự trong ngăn xếp thành chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đẩy và lấy ra nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Mẫu **"triệt tiêu kề nhau"**: khi xoá một cặp làm lộ ra cặp mới, ngăn xếp biến bài toán O(n²) thành O(n).
- So sánh "cùng chữ, khác hoa/thường" bằng `abs(a - b) == 32` gọn hơn gọi `lower()` hai lần, nhưng chỉ đúng với chữ cái ASCII.
- Ngăn xếp cũng chính là chuỗi kết quả đang xây, không cần cấu trúc phụ.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): cùng mẫu, nhưng triệt tiêu hai ký tự giống hệt nhau.
- [1209. Remove All Adjacent Duplicates in String II](07-ngan-xep.md#p1209): triệt tiêu khi có `k` ký tự giống nhau liên tiếp; ngăn xếp lưu cặp (ký tự, số lượng).
- [2696. Minimum String Length After Removing Substrings](07-ngan-xep.md#p2696): xoá lặp lại các chuỗi con "AB" và "CD", cũng giải bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Stack, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Stack, String)
- [71. Simplify Path](07-ngan-xep.md#p0071) (Stack, String)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Stack, String)
- [227. Basic Calculator II](07-ngan-xep.md#p0227) (Stack, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Stack, String)

---

## <a id="p1576"></a>1576. Replace All ?'s to Avoid Consecutive Repeating Characters

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/replace-all-s-to-avoid-consecutive-repeating-characters/) · [Lời giải 4 ngôn ngữ](../../easy/1576-replace-all-s-to-avoid-consecutive-repeating-characters/)

### Bài toán hỏi gì

Một chuỗi chữ thường có chứa một số dấu `'?'`. Hãy thay mỗi `'?'` bằng một chữ cái thường sao cho không có hai ký tự kề nhau nào giống nhau; các chữ cái sẵn có giữ nguyên. Có nhiều đáp án đúng, trả về một đáp án bất kỳ.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách điền 26 chữ cái cho các dấu `'?'` rồi kiểm tra: 26 mũ số dấu hỏi, bùng nổ.
- **Câu hỏi mở khoá:** một vị trí có thể bị "cấm" bao nhiêu chữ cái? Nó chỉ có tối đa **hai** hàng xóm, nên bị cấm tối đa hai chữ. Vì vậy trong ba chữ `'a'`, `'b'`, `'c'` luôn còn ít nhất một chữ dùng được. 26 chữ cái là thừa.
- **Tham lam có an toàn không?** Đi từ trái sang phải. Hàng xóm trái đã cố định (chữ gốc hoặc chữ ta vừa chọn). Hàng xóm phải hoặc là chữ gốc (ta tránh nó ngay), hoặc là một `'?'` — mà `'?'` đó, khi tới lượt, sẽ tự tránh chữ ta vừa chọn. Vậy lựa chọn cục bộ không bao giờ phải sửa lại.
- Đề đảm bảo các chữ cái gốc không đứng cạnh nhau giống nhau, nên bài luôn có lời giải.

### Kiến thức cần có trước

- Duyệt chuỗi và chuyển chuỗi thành mảng ký tự để sửa (chuỗi trong Python, JS, C# là bất biến).
- Tư duy tham lam: chứng minh lựa chọn cục bộ không làm hỏng các bước sau.

### Ý tưởng và sơ đồ

Ví dụ `s = "?ab??ba?"`:

```mermaid
flowchart LR
    S["? a b ? ? b a ?"] --> A["i = 0: phải là 'a'<br/>'a' ✗ → 'b'"]
    A --> B["i = 3: trái 'b'<br/>'a' ✓"]
    B --> C["i = 4: trái 'a', phải 'b'<br/>→ 'c'"]
    C --> D["i = 7: trái 'a'<br/>→ 'b'"]
    D --> R(["b a b a c b a b"])
```

Quyết định tại mỗi dấu hỏi:

```mermaid
flowchart TD
    Q["Gặp '?' tại i"] --> C1{"'a' khác cả hai hàng xóm?"}
    C1 -- "Có" --> PA["Điền 'a'"]
    C1 -- "Không" --> C2{"'b' khác cả hai hàng xóm?"}
    C2 -- "Có" --> PB["Điền 'b'"]
    C2 -- "Không" --> PC["Điền 'c'<br/>(chắc chắn hợp lệ)"]
```

### Các bước giải

1. Chuyển chuỗi thành mảng ký tự.
2. Duyệt từ trái sang phải; tại mỗi `'?'` thử lần lượt `'a'`, `'b'`, `'c'`, lấy chữ đầu tiên khác ký tự bên trái (nếu có) và khác ký tự bên phải (nếu có).
3. Ghép mảng thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi vị trí thử tối đa ba chữ.
- **Bộ nhớ:** O(n) cho mảng ký tự.

### Sau bài này bạn nên biết

- **Đếm ràng buộc trước khi tìm kiếm:** nếu mỗi vị trí chỉ bị cấm ít lựa chọn hơn số lựa chọn có sẵn, tham lam thường là đủ. Đây cũng là ý của tô màu đồ thị bậc nhỏ: bậc tối đa `D` thì `D + 1` màu là đủ.
- Khi so sánh với hàng xóm phải là `'?'`, việc so sánh với chính ký tự `'?'` là vô hại vì nó không trùng chữ cái nào.
- Bài có nhiều đáp án đúng; khi kiểm thử phải kiểm tra **tính chất** (giữ chữ gốc, không có hai ký tự kề giống nhau) thay vì so với một chuỗi cố định.

### Bài nâng cao gợi ý

- [767. Reorganize String](11-tham-lam.md#p0767): cũng tránh hai ký tự kề giống nhau, nhưng phải sắp xếp lại toàn bộ chuỗi; cần tham lam theo tần suất.
- [1405. Longest Happy String](#p1405): tránh ba ký tự giống nhau liên tiếp và tối đa độ dài; tham lam bằng hàng đợi ưu tiên.
- [1042. Flower Planting With No Adjacent](14-do-thi-bfs-dfs.md#p1042): tô màu đồ thị bậc tối đa 3 bằng 4 màu, cùng lập luận "luôn còn một lựa chọn".

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1614"></a>1614. Maximum Nesting Depth of the Parentheses

**Độ khó:** Dễ · **Tag:** String, Stack, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/) · [Lời giải 4 ngôn ngữ](../../easy/1614-maximum-nesting-depth-of-the-parentheses/)

### Bài toán hỏi gì

Cho một biểu thức hợp lệ gồm chữ số, phép toán và dấu ngoặc tròn. Hãy cho biết độ sâu lồng nhau lớn nhất của các cặp ngoặc trong biểu thức.

### Cách nghĩ

- **Phản xạ đầu tiên** với dấu ngoặc là dùng **ngăn xếp**: gặp `(` thì đẩy vào, gặp `)` thì lấy ra. Độ sâu tại một thời điểm chính là chiều cao ngăn xếp, và đáp án là chiều cao lớn nhất từng đạt.
- **Câu hỏi tối ưu:** ta có cần biết *nội dung* ngăn xếp không? Không. Chỉ có một loại ngoặc và chuỗi đã hợp lệ, nên mọi phần tử trong ngăn xếp đều là `(`. Thứ duy nhất có ích là **chiều cao**.
- Vậy thay ngăn xếp bằng **một biến đếm** `depth`: `(` tăng, `)` giảm, mọi ký tự khác bỏ qua. Bộ nhớ giảm từ O(n) xuống O(1).
- Cập nhật `best` ngay sau khi tăng `depth`, vì độ sâu chỉ có thể đạt đỉnh mới tại một dấu `(`.

### Kiến thức cần có trước

- Ngăn xếp và cách dùng nó với dấu ngoặc ([20. Valid Parentheses](07-ngan-xep.md#p0020)).
- Duyệt chuỗi từng ký tự.

### Ý tưởng và sơ đồ

Theo dõi `depth` trên chuỗi `(1)+((2))+(((3)))`:

```mermaid
flowchart LR
    A["( → 1"] --> B[") → 0"] --> C["(( → 2"] --> D[")) → 0"] --> E["((( → 3"] --> F["))) → 0"]
    F --> R(["best = 3"])
```

Quy tắc xử lý mỗi ký tự:

```mermaid
flowchart TD
    X["Ký tự ch"] --> Q{"ch là gì?"}
    Q -- "(" --> U["depth += 1<br/>best = max(best, depth)"]
    Q -- ")" --> D["depth -= 1"]
    Q -- "khác" --> S["Bỏ qua"]
```

### Các bước giải

1. Khởi tạo `depth = 0`, `best = 0`.
2. Duyệt từng ký tự: gặp `(` thì tăng `depth` và cập nhật `best`; gặp `)` thì giảm `depth`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), duyệt chuỗi một lần.
- **Bộ nhớ:** O(1), chỉ hai biến đếm.

### Sau bài này bạn nên biết

- Khi chỉ có **một loại ngoặc**, ngăn xếp có thể thu gọn thành **một biến đếm**; với nhiều loại ngoặc thì vẫn cần ngăn xếp để biết loại nào đang mở.
- Biến đếm cũng dùng để **kiểm tra hợp lệ**: không bao giờ được âm và phải về 0 ở cuối.
- "Độ sâu" của ngoặc tương ứng với độ sâu của cây biểu thức, một cách nhìn hữu ích cho các bài phân tích cú pháp.

### Bài nâng cao gợi ý

- [20. Valid Parentheses](07-ngan-xep.md#p0020): nhiều loại ngoặc, buộc phải dùng ngăn xếp thật.
- [1021. Remove Outermost Parentheses](07-ngan-xep.md#p1021): dùng cùng biến đếm độ sâu để nhận ra ngoặc ở tầng ngoài cùng.
- [1111. Maximum Nesting Depth of Two Valid Parentheses Strings](07-ngan-xep.md#p1111): tách chuỗi ngoặc thành hai phần để giảm độ sâu lớn nhất, dựa trên độ sâu tại từng vị trí.
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032): chuỗi ngoặc hợp lệ dài nhất, khó hơn nhiều vì chuỗi đầu vào không còn hợp lệ.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](07-ngan-xep.md#p0020) (Bracket Sequences, Stack, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Bracket Sequences, Stack, String)
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Bracket Sequences, Stack, String)
- [856. Score of Parentheses](#p0856) (Bracket Sequences, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921) (Bracket Sequences, Stack, String)
- [1021. Remove Outermost Parentheses](07-ngan-xep.md#p1021) (Bracket Sequences, Stack, String)

---

## <a id="p1624"></a>1624. Largest Substring Between Two Equal Characters

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-substring-between-two-equal-characters/) · [Lời giải 4 ngôn ngữ](../../easy/1624-largest-substring-between-two-equal-characters/)

### Bài toán hỏi gì

Cho một chuỗi chữ cái thường. Tìm độ dài lớn nhất của đoạn ký tự nằm **giữa** hai ký tự giống nhau (không tính hai ký tự đó); nếu không có ký tự nào lặp lại thì trả về -1.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp vị trí `(i, j)` có cùng ký tự, tính `j - i - 1`. Mất O(n²); với chuỗi ngắn thì vẫn qua, nhưng có cách tốt hơn rất tự nhiên.
- **Câu hỏi đúng:** với một ký tự cố định, cặp nào cho khoảng cách xa nhất? Hiển nhiên là **lần xuất hiện đầu tiên** và **lần xuất hiện cuối cùng**. Các cặp khác đều nằm lọt bên trong.
- Vậy khi đi từ trái sang phải và gặp lại một ký tự ở vị trí `i`, ta chỉ cần biết nó xuất hiện **lần đầu** ở đâu. Lưu chỉ số đầu tiên của mỗi chữ cái là đủ; lần gặp cuối sẽ tự động được xét khi ta đi tới nó.
- Chỉ có 26 chữ cái nên "bảng băm" có thể là một mảng 26 phần tử.

### Kiến thức cần có trước

- Duyệt chuỗi và chuyển ký tự thành chỉ số `c - 'a'`.
- Ghi nhớ vị trí đã gặp bằng bảng băm hoặc mảng đếm, như trong [1. Two Sum](01-mang-va-bang-bam.md#p0001).

### Ý tưởng và sơ đồ

Với `s = "abca"`:

```mermaid
flowchart LR
    A["i=0 'a'<br/>first[a] = 0"] --> B["i=1 'b'<br/>first[b] = 1"]
    B --> C["i=2 'c'<br/>first[c] = 2"]
    C --> D["i=3 'a' đã gặp ở 0<br/>khoảng = 3 - 0 - 1 = 2"]
    D --> R(["Trả về 2"])
```

Quyết định tại mỗi vị trí:

```mermaid
flowchart TD
    X["Ký tự c tại i"] --> Q{"first[c] đã có?"}
    Q -- "Có" --> U["best = max(best, i - first[c] - 1)"]
    Q -- "Chưa" --> S["first[c] = i"]
    U --> N["Sang i + 1"]
    S --> N
```

Lưu ý: khi gặp lại ký tự ta **không** ghi đè `first[c]`, vì vị trí đầu tiên luôn cho khoảng xa nhất.

### Các bước giải

1. Tạo mảng `first` 26 phần tử, giá trị -1; `best = -1`.
2. Duyệt chuỗi; với ký tự `c` tại `i`: nếu `first[c] ≥ 0` thì cập nhật `best = max(best, i - first[c] - 1)`, ngược lại gán `first[c] = i`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), mảng cố định 26 phần tử.

### Sau bài này bạn nên biết

- Với bài "khoảng cách xa nhất giữa hai phần tử bằng nhau", chỉ cần **vị trí xuất hiện đầu tiên** (hoặc đầu và cuối).
- Bảng chữ cái nhỏ thì dùng **mảng cố định** thay cho bảng băm: nhanh và gọn.
- Khởi tạo đáp án bằng giá trị "không có" (-1) giúp tự xử lý trường hợp không ký tự nào lặp.
- Chú ý trừ 1 vì hai ký tự hai đầu không được tính.

### Bài nâng cao gợi ý

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): cũng ghi nhớ vị trí ký tự, nhưng dùng để co giãn cửa sổ trượt.
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387): đếm tần suất ký tự với mảng 26 phần tử.
- [763. Partition Labels](11-tham-lam.md#p0763): dùng vị trí xuất hiện cuối cùng của mỗi ký tự để chia chuỗi.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)

---

## <a id="p1625"></a>1625. Lexicographically Smallest String After Applying Operations

**Độ khó:** Trung bình · **Tag:** String, Depth-First Search, Breadth-First Search, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/) · [Lời giải 4 ngôn ngữ](../../medium/1625-lexicographically-smallest-string-after-applying-operations/)

### Bài toán hỏi gì

Cho một chuỗi chữ số có độ dài chẵn và hai số `a`, `b`. Được làm hai thao tác bao nhiêu lần tùy ý, theo thứ tự tùy ý: cộng `a` vào mọi chữ số ở vị trí lẻ (9 cộng tiếp thì quay về 0), hoặc xoay chuỗi sang phải `b` vị trí. Tìm chuỗi nhỏ nhất theo thứ tự từ điển có thể đạt được.

### Cách nghĩ

- **Phản xạ đầu tiên là tham lam:** cố làm chữ số đầu nhỏ nhất trước. Nhưng hai thao tác đan xen nhau (xoay làm đổi vị trí chẵn/lẻ, cộng ảnh hưởng nhiều chữ số cùng lúc), rất khó chứng minh một chiến lược tham lam là đúng.
- **Đếm số trạng thái thay vì đoán chiến lược:** cộng `a` mười lần thì mỗi chữ số quay về như cũ, nên mỗi nhóm chữ số chỉ có tối đa 10 mức dịch. Xoay `b` vị trí chỉ cho ra `n / gcd(n, b)` độ lệch khác nhau. Nhân lại, số chuỗi có thể đạt tới không vượt quá khoảng `100 · n`, với n ≤ 100 là cỡ 10⁴ chuỗi.
- **Khi không gian trạng thái nhỏ, hãy duyệt hết:** coi mỗi chuỗi là một đỉnh của đồ thị, mỗi thao tác là một cạnh. **BFS** (hoặc DFS) từ chuỗi ban đầu với tập `seen` sẽ thăm mọi chuỗi đạt được đúng một lần; chuỗi nhỏ nhất trong số đó là đáp án.
- **Tối ưu thêm (không bắt buộc):** nếu `b` chẵn thì xoay không đổi tính chẵn lẻ của vị trí, nên các chữ số ở vị trí chẵn không bao giờ bị cộng; nếu `b` lẻ thì cả hai nhóm đều cộng được độc lập. Từ đó có thể liệt kê trực tiếp (độ lệch xoay × số lần cộng mỗi nhóm). Lời giải BFS đơn giản hơn và vẫn đủ nhanh.

### Kiến thức cần có trước

- BFS trên đồ thị ẩn (đỉnh sinh ra khi cần) và tập `seen` để tránh lặp.
- Thao tác chuỗi: xoay, so sánh theo thứ tự từ điển.
- Phép cộng theo modulo 10.

### Ý tưởng và sơ đồ

Mỗi chuỗi có đúng hai "hàng xóm":

```mermaid
flowchart TD
    C["Chuỗi hiện tại cur"] --> M{"cur < best?"}
    M -- "Có" --> U["best = cur"]
    M -- "Không" --> G
    U --> G["Sinh hai hàng xóm"]
    G --> A1["Cộng a vào các vị trí lẻ"]
    G --> R1["Xoay phải b vị trí"]
    A1 --> S{"Đã có trong seen?"}
    R1 --> S
    S -- "Chưa" --> Q["Thêm vào seen và hàng đợi"]
    S -- "Rồi" --> SK["Bỏ qua"]
```

Một phần cây BFS với `s = "5525"`, `a = 9`, `b = 2`:

```mermaid
flowchart LR
    S0["5525"] -- "cộng" --> S1["5424"]
    S0 -- "xoay" --> S2["2555"]
    S1 -- "cộng" --> S3["5323"]
    S2 -- "cộng" --> S4["2454"]
    S4 -- "..." --> SN["... 2050"]
    SN --> R(["Nhỏ nhất trong 20 chuỗi: 2050"])
```

### Các bước giải

1. Hàng đợi bắt đầu với `s`, tập `seen = {s}`, `best = s`.
2. Lấy `cur` ra; nếu `cur < best` thì cập nhật `best`.
3. Tạo `added` (cộng `a` vào vị trí lẻ, lấy modulo 10) và `rotated` (xoay phải `b`).
4. Với mỗi hàng xóm chưa có trong `seen`, thêm vào `seen` và hàng đợi.
5. Hàng đợi rỗng thì trả về `best`.

### Độ phức tạp

- **Thời gian:** O(100 · n · n): tối đa khoảng `100n` trạng thái, mỗi trạng thái tốn O(n) để tạo và băm chuỗi.
- **Bộ nhớ:** O(100 · n · n) cho tập `seen`.

### Sau bài này bạn nên biết

- Khi các thao tác **có chu kỳ** (cộng modulo 10, xoay vòng), không gian trạng thái thường nhỏ: hãy **ước lượng số trạng thái** trước khi tìm mẹo.
- "Thử mọi cách" có thể làm gọn gàng bằng BFS/DFS trên **đồ thị ẩn**, với `seen` đảm bảo dừng.
- Tính chẵn lẻ của bước xoay quyết định nhóm nào bị ảnh hưởng: đó là chìa khóa của lời giải liệt kê trực tiếp nhanh hơn.

### Bài nâng cao gợi ý

- [752. Open the Lock](14-do-thi-bfs-dfs.md#p0752): BFS trên các chuỗi chữ số, mỗi bước xoay một bánh xe.
- [899. Orderly Queue](#p0899): tìm chuỗi nhỏ nhất theo thứ tự từ điển khi được phép xoay/đưa ký tự ra cuối.
- [796. Rotate String](#p0796): bài cơ bản về phép xoay chuỗi.
- [1202. Smallest String With Swaps](14-do-thi-bfs-dfs.md#p1202): chuỗi nhỏ nhất theo thứ tự từ điển khi các thao tác tạo thành các thành phần liên thông.

### Bài liên quan (cùng tag)

- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Breadth-First Search, Depth-First Search, String)
- [399. Evaluate Division](14-do-thi-bfs-dfs.md#p0399) (Breadth-First Search, Depth-First Search, String)
- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449) (Breadth-First Search, Depth-First Search, String)
- [514. Freedom Trail](10-quy-hoach-dong.md#p0514) (Breadth-First Search, Depth-First Search, String)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Breadth-First Search, Depth-First Search, String)
- [839. Similar String Groups](14-do-thi-bfs-dfs.md#p0839) (Breadth-First Search, Depth-First Search, String)

---

## <a id="p1629"></a>1629. Slowest Key

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/slowest-key/) · [Lời giải 4 ngôn ngữ](../../easy/1629-slowest-key/)

### Bài toán hỏi gì

Cho một dãy lần bấm phím: chuỗi các phím đã bấm và thời điểm nhả của từng phím. Mỗi lần bấm bắt đầu ngay khi lần trước kết thúc (lần đầu bắt đầu từ thời điểm 0). Tìm phím có thời gian bấm một lần lâu nhất; nếu hòa thì chọn phím lớn nhất theo bảng chữ cái.

### Cách nghĩ

- **Chuyển dữ liệu về đúng dạng:** đề cho thời điểm nhả, không cho thời lượng. Thời lượng lần bấm thứ `i` là hiệu hai thời điểm liên tiếp `releaseTimes[i] - releaseTimes[i-1]`, riêng lần đầu là `releaseTimes[0]`.
- **Một lượt là đủ:** ta chỉ cần giá trị lớn nhất theo một tiêu chí kép (thời lượng, rồi phím). Duyệt một lần, giữ cặp tốt nhất, so sánh theo thời lượng trước, nếu bằng thì so phím.
- **Không cần gom theo phím:** cùng một phím có thể bấm nhiều lần, nhưng đề hỏi về **một lần bấm** dài nhất, không phải tổng thời gian của phím. Nên không cần bảng băm cộng dồn.

### Kiến thức cần có trước

- Duyệt mảng tìm giá trị lớn nhất.
- So sánh ký tự theo thứ tự bảng chữ cái.
- Ý tưởng hiệu của hai phần tử liên tiếp (ngược với tổng tiền tố).

### Ý tưởng và sơ đồ

Dò với `releaseTimes = [9, 29, 49, 50]`, `keysPressed = "cbcd"`:

```mermaid
flowchart LR
    K0["'c': 9"] --> K1["'b': 29 - 9 = 20<br/>tốt nhất: b, 20"]
    K1 --> K2["'c': 49 - 29 = 20<br/>bằng 20, 'c' > 'b'<br/>tốt nhất: c, 20"]
    K2 --> K3["'d': 50 - 49 = 1"]
    K3 --> R(["Trả về 'c'"])
```

Quy tắc cập nhật:

```mermaid
flowchart TD
    X["Lần bấm i: dur, key"] --> A{"dur > bestDur?"}
    A -- "Có" --> U["best = (key, dur)"]
    A -- "Không" --> B{"dur == bestDur và key > bestKey?"}
    B -- "Có" --> U
    B -- "Không" --> K["Giữ nguyên"]
```

### Các bước giải

1. Khởi tạo `bestKey = keysPressed[0]`, `bestDur = releaseTimes[0]`.
2. Với `i` từ 1: tính `dur = releaseTimes[i] - releaseTimes[i-1]`.
3. Nếu `dur > bestDur`, hoặc bằng nhau mà phím lớn hơn, thì cập nhật.
4. Trả về `bestKey`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi dữ liệu là **mốc thời gian**, thời lượng là **hiệu hai mốc liên tiếp**; nhớ trường hợp phần tử đầu tiên.
- Tìm cực đại theo **tiêu chí kép** bằng một điều kiện so sánh gộp, không cần sắp xếp.
- Đọc kỹ đề: "một lần bấm" khác với "tổng thời gian của phím".

### Bài nâng cao gợi ý

- [1446. Consecutive Characters](#p1446): tìm đoạn ký tự giống nhau dài nhất trong một lượt duyệt.
- [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485): cùng mẫu theo dõi giá trị lớn nhất khi duyệt.
- [1732. Find the Highest Altitude](12-ma-tran-khoang-mo-phong.md#p1732): chiều ngược lại, từ các hiệu dựng lại các mốc bằng tổng tiền tố.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p1638"></a>1638. Count Substrings That Differ by One Character

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Dynamic Programming, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/count-substrings-that-differ-by-one-character/) · [Lời giải 4 ngôn ngữ](../../medium/1638-count-substrings-that-differ-by-one-character/)

### Bài toán hỏi gì

Đếm số cặp (một xâu con của `s`, một xâu con của `t`) có cùng độ dài và **khác nhau đúng ở một vị trí**. Các cặp lấy ở vị trí khác nhau được tính riêng.

### Cách nghĩ

- **Ngây thơ:** chọn điểm bắt đầu `i` trong `s`, `j` trong `t`, rồi kéo dài dần và đếm số chỗ khác nhau. Có O(n·m) cặp điểm bắt đầu, mỗi cặp kéo dài tới O(min(n, m)), tổng O(n·m·min). Với giới hạn nhỏ vẫn qua được, nhưng có cách đẹp hơn.
- **Đổi góc nhìn, đếm theo "điểm khác biệt":** mỗi cặp hợp lệ có **đúng một** vị trí lệch. Thay vì liệt kê cặp, hãy liệt kê vị trí lệch: một cặp chỉ số `(i, j)` với `s[i] != t[j]`. Mỗi cặp xâu hợp lệ được đếm đúng một lần qua vị trí lệch duy nhất của nó.
- **Câu hỏi mở khóa:** với vị trí lệch `(i, j)` cố định, có bao nhiêu cặp xâu nhận nó làm chỗ lệch? Hai bên của chỗ lệch phải khớp hoàn toàn. Nếu đoạn khớp liên tiếp **ngay trước** dài `L` và **ngay sau** dài `R`, ta mở rộng sang trái `0..L` ký tự và sang phải `0..R` ký tự **độc lập** với nhau, nên có `(L + 1)·(R + 1)` cặp. Đây là **quy tắc nhân**.
- `L` và `R` tính bằng quy hoạch động theo đường chéo, giống bài xâu con chung dài nhất: `left[i][j] = left[i-1][j-1] + 1` nếu hai ký tự trước bằng nhau, ngược lại bằng 0; `right` tính đối xứng từ cuối lên.

### Kiến thức cần có trước

- Quy hoạch động trên hai xâu theo đường chéo, như [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718).
- Kỹ thuật **đếm theo đóng góp**: thay vì liệt kê đối tượng, cố định một phần tử đặc trưng rồi đếm có bao nhiêu đối tượng chứa nó.
- Quy tắc nhân trong tổ hợp.

### Ý tưởng và sơ đồ

Một vị trí lệch và hai "cánh tay" khớp hai bên:

```mermaid
flowchart LR
    L["Đoạn khớp phía trước<br/>dài L"] --> X["s[i] ≠ t[j]<br/>(chỗ lệch duy nhất)"]
    X --> R["Đoạn khớp phía sau<br/>dài R"]
    X --> K(["Đóng góp:<br/>(L + 1) · (R + 1)"])
```

Ví dụ `s = "ab"`, `t = "bb"`. Các cặp `(i, j)` lệch: `(0, 0)` vì `a ≠ b`, và `(0, 1)` vì `a ≠ b`.

```mermaid
flowchart TD
    A["(0,0): a vs b<br/>L = 0; sau đó s[1] = b, t[1] = b khớp, R = 1<br/>đóng góp 1 · 2 = 2"] --> S["Tổng"]
    B["(0,1): a vs b<br/>L = 0; t hết ký tự nên R = 0<br/>đóng góp 1 · 1 = 1"] --> S
    S --> T(["Đáp án 3"])
```

Ba cặp đó là `("a", "b")` ở `t[0]`, `("ab", "bb")`, và `("a", "b")` ở `t[1]`.

### Các bước giải

1. Tính `left[i][j]`: độ dài đoạn khớp liên tiếp kết thúc tại `s[i-1]`, `t[j-1]` (0 nếu hai ký tự khác nhau).
2. Tính `right[i][j]`: độ dài đoạn khớp liên tiếp bắt đầu tại `s[i]`, `t[j]`, duyệt từ cuối lên.
3. Với mọi `(i, j)` mà `s[i] != t[j]`, cộng `(left[i][j] + 1) · (right[i+1][j+1] + 1)` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n·m), mỗi bảng điền một lượt và một lượt cộng dồn.
- **Bộ nhớ:** O(n·m) cho hai bảng; có thể xuống O(1) nếu đi dọc từng đường chéo và giữ hai bộ đếm.

### Sau bài này bạn nên biết

- Khi đối tượng cần đếm có **đúng một** phần tử đặc biệt, hãy cố định phần tử đó: mỗi đối tượng được đếm đúng một lần, không trùng không sót.
- Hai lựa chọn độc lập (mở rộng trái, mở rộng phải) thì **nhân** số khả năng; nhớ cộng 1 cho lựa chọn "không mở rộng".
- Bảng `left`/`right` theo đường chéo là công cụ chung cho các bài so khớp đoạn con giữa hai xâu.
- Cẩn thận chỉ số lệch một: `left` dùng chỉ số dịch 1 để hàng/cột 0 làm biên, `right` cần kích thước `n + 1` × `m + 1` để truy cập `right[i+1][j+1]`.

### Bài nâng cao gợi ý

- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718): bảng đường chéo đo đoạn khớp dài nhất, chính là `left` của bài này.
- [828. Count Unique Characters of All Substrings of a Given String](10-quy-hoach-dong.md#p0828): đếm theo đóng góp, nhân số cách mở rộng trái và phải.
- [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143): quy hoạch động hai xâu kinh điển, nên phân biệt xâu con liên tiếp và dãy con.

### Bài liên quan (cùng tag)

- [2272. Substring With Largest Variance](10-quy-hoach-dong.md#p2272) (Dynamic Programming, Enumeration, Hash Table, String)
- [3389. Minimum Operations to Make Character Frequencies Equal](10-quy-hoach-dong.md#p3389) (Dynamic Programming, Enumeration, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Dynamic Programming, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Dynamic Programming, Hash Table, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Dynamic Programming, Hash Table, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Dynamic Programming, Hash Table, String)

---

## <a id="p1668"></a>1668. Maximum Repeating Substring

**Độ khó:** Dễ · **Tag:** String, Dynamic Programming, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-repeating-substring/) · [Lời giải 4 ngôn ngữ](../../easy/1668-maximum-repeating-substring/)

### Bài toán hỏi gì

Tìm số `k` lớn nhất sao cho chuỗi `word` viết liền `k` lần là một chuỗi con của `sequence` (bằng 0 nếu `word` không xuất hiện).

### Cách nghĩ

- **Ngây thơ, và có bẫy:** đi qua `sequence`, gặp `word` thì đếm liên tiếp, lệch thì đặt lại về 0 và đi tiếp từ chỗ lệch. Cách này **sai** với các từ tự chồng lấn như `aaaba`: một chuỗi lặp đúng có thể bắt đầu ở **giữa** một lần khớp hỏng, mà ta đã nhảy qua mất.
- **Quan sát đơn điệu:** nếu `word` lặp `k` lần là chuỗi con, thì lặp `k - 1` lần cũng là chuỗi con (nó là tiền tố của chuỗi dài hơn). Tính chất "đúng tới một ngưỡng rồi sai mãi" là **đơn điệu**.
- Vì đơn điệu, chỉ cần thử `k = 1, 2, 3, ...` và dừng ở lần đầu tiên không tìm thấy. Mỗi lần thử dùng phép tìm chuỗi con có sẵn của ngôn ngữ. Với độ dài tối đa 100 ký tự, cách này vừa đúng vừa nhanh.
- Nếu dữ liệu lớn hơn, có thể dùng DP: `dp[i]` = số lần lặp liên tiếp kết thúc tại `i`, bằng `dp[i - m] + 1` nếu đoạn dài m kết thúc tại i khớp `word`. Tính đơn điệu cũng cho phép **tìm nhị phân** trên k.

### Kiến thức cần có trước

- Tìm chuỗi con (`in`, `includes`, `Contains`) và cách nó hoạt động (xem [28. Find the Index of the First Occurrence in a String](#p0028)).
- Khái niệm tính chất đơn điệu, nền tảng của tìm nhị phân trên đáp án.

### Ý tưởng và sơ đồ

Ví dụ `sequence = "ababc"`, `word = "ab"`:

```mermaid
flowchart LR
    K1["k = 1: 'ab' có trong chuỗi"] --> K2["k = 2: 'abab' có trong chuỗi"]
    K2 --> K3["k = 3: 'ababab' không có"]
    K3 --> R(["đáp án 2"])
```

Vì sao đếm tham lam liên tiếp bị sai với từ tự chồng lấn:

```mermaid
flowchart TD
    A["đếm liên tiếp từ vị trí đầu"] --> B["khớp vài lần rồi gặp chỗ lệch"]
    B --> C["nhảy qua cả đoạn đã khớp"]
    C --> D["bỏ lỡ chuỗi lặp bắt đầu<br/>ở giữa đoạn vừa nhảy qua"]
    D --> W(["kết quả nhỏ hơn đáp án thật"])
    A2["thử trực tiếp: word lặp k lần<br/>có là chuỗi con không?"] --> OK(["xét mọi vị trí bắt đầu, luôn đúng"])
```

### Các bước giải

1. Đặt `k = 0`, `rep = word`.
2. Trong khi `rep` là chuỗi con của `sequence`: tăng `k`, nối thêm `word` vào `rep`.
3. Trả về `k`.

### Độ phức tạp

- **Thời gian:** tối đa n/m lần thử, mỗi lần tìm chuỗi con ngây thơ O(n·m) cho chuỗi dài đến n; với n ≤ 100 là rất nhỏ.
- **Bộ nhớ:** O(n) cho chuỗi lặp.

### Sau bài này bạn nên biết

- Tìm **tính đơn điệu** của đáp án: nó cho phép thử tăng dần hoặc tìm nhị phân.
- Cẩn thận với cách "khớp liên tiếp rồi đặt lại": với mẫu tự chồng lấn, phải xét lại từ các vị trí bên trong (đó là lý do thuật toán KMP tồn tại).
- Ở bài dễ, giải pháp đơn giản dựa trên hàm thư viện thường là lựa chọn đúng; hãy biết giới hạn của nó khi dữ liệu lớn lên.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](#p0028): tìm chuỗi con, nền tảng để hiểu KMP.
- [459. Repeated Substring Pattern](#p0459): kiểm tra một chuỗi có được tạo bằng cách lặp một chuỗi con.
- [686. Repeated String Match](#p0686): lặp một chuỗi ít lần nhất để chứa chuỗi kia, cùng ý tưởng "lặp rồi tìm chuỗi con".
- [1392. Longest Happy Prefix](#p1392): hàm tiền tố của KMP, công cụ xử lý mẫu tự chồng lấn.

### Bài liên quan (cùng tag)

- [1397. Find All Good Strings](10-quy-hoach-dong.md#p1397) (Dynamic Programming, String, String Matching)
- [2430. Maximum Deletions on a String](10-quy-hoach-dong.md#p2430) (Dynamic Programming, String, String Matching)
- [2851. String Transformation](#p2851) (Dynamic Programming, String, String Matching)
- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Dynamic Programming, String, String Matching)
- [3292. Minimum Number of Valid Strings to Form Target II](#p3292) (Dynamic Programming, String, String Matching)
- [5. Longest Palindromic Substring](#p0005) (Dynamic Programming, String)

---

## <a id="p1678"></a>1678. Goal Parser Interpretation

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/goal-parser-interpretation/) · [Lời giải 4 ngôn ngữ](../../easy/1678-goal-parser-interpretation/)

### Bài toán hỏi gì

Một chuỗi lệnh chỉ ghép từ ba mảnh: `"G"`, `"()"` và `"(al)"`. Hãy dịch lần lượt chúng thành `"G"`, `"o"` và `"al"` rồi trả về chuỗi kết quả.

### Cách nghĩ

- **Cách nhanh nhất để viết:** gọi hàm thay thế chuỗi hai lần: `"()"` thành `"o"`, `"(al)"` thành `"al"`. Đúng, và đủ tốt cho bài dễ, nhưng mỗi lần thay là một lượt quét và tạo chuỗi mới.
- **Câu hỏi để làm gọn hơn:** cần nhìn bao nhiêu ký tự để biết mình đang ở mảnh nào? Nếu ký tự hiện tại là `G` thì xong. Nếu là `(` thì chỉ cần nhìn **thêm một ký tự**: `)` nghĩa là mảnh `"()"`, `a` nghĩa là mảnh `"(al)"`.
- Vì đề đảm bảo chuỗi chỉ gồm ba mảnh hợp lệ, ta có một bộ phân tích (parser) rất nhỏ: mỗi lần nhận ra một mảnh thì ghi kết quả và **nhảy qua cả mảnh** (1, 2 hoặc 4 ký tự).
- Ghép kết quả bằng bộ đệm (danh sách rồi `join`, hoặc `StringBuilder`) thay vì cộng chuỗi liên tục.

### Kiến thức cần có trước

- Duyệt chuỗi bằng chỉ số và nhìn trước một ký tự (lookahead).
- Xây chuỗi hiệu quả: `"".join(...)` trong Python, mảng rồi `join` trong JS/TS, `StringBuilder` trong C#.

### Ý tưởng và sơ đồ

Với `command = "G()(al)"`:

```mermaid
flowchart LR
    A["i=0: 'G'<br/>ghi G, i += 1"] --> B["i=1: '(' và kế tiếp ')'<br/>ghi o, i += 2"]
    B --> C["i=3: '(' và kế tiếp 'a'<br/>ghi al, i += 4"]
    C --> D(["i=7: hết chuỗi<br/>kết quả 'Goal'"])
```

Quy tắc nhận diện mảnh:

```mermaid
flowchart TD
    S{"command[i] là 'G'?"} -- "Có" --> G["Ghi 'G', i += 1"]
    S -- "Không" --> T{"command[i+1] là ')'?"}
    T -- "Có" --> O["Ghi 'o', i += 2"]
    T -- "Không" --> AL["Ghi 'al', i += 4"]
```

### Các bước giải

1. Đặt `i = 0`, bộ đệm rỗng.
2. Nếu `command[i]` là `G`: ghi `G`, tăng `i` thêm 1.
3. Ngược lại, nếu `command[i + 1]` là `)`: ghi `o`, tăng `i` thêm 2.
4. Ngược lại: ghi `al`, tăng `i` thêm 4.
5. Lặp tới hết chuỗi rồi trả về nội dung bộ đệm.

### Độ phức tạp

- **Thời gian:** O(n): mỗi ký tự được xem số lần hằng số.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Nhiều bài "dịch chuỗi" là một **bộ phân tích từ vựng** thu nhỏ: xác định mảnh bằng ít ký tự nhất có thể, rồi nhảy qua cả mảnh.
- Nhìn trước một ký tự là kỹ thuật cơ bản của mọi bộ phân tích; luôn chắc chắn chỉ số `i + 1` còn nằm trong chuỗi (ở đây đề đảm bảo).
- Tránh cộng chuỗi trong vòng lặp ở những ngôn ngữ chuỗi bất biến; dùng bộ đệm.

### Bài nâng cao gợi ý

- [1108. Defanging an IP Address](#p1108): một bài thay thế ký tự đơn giản khác, luyện cách xây chuỗi.
- [1021. Remove Outermost Parentheses](07-ngan-xep.md#p1021): duyệt chuỗi ngoặc và theo dõi độ sâu.
- [20. Valid Parentheses](07-ngan-xep.md#p0020): bài ngoặc kinh điển, cần ngăn xếp khi các mảnh có thể lồng nhau.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1694"></a>1694. Reformat Phone Number

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/reformat-phone-number/) · [Lời giải 4 ngôn ngữ](../../easy/1694-reformat-phone-number/)

### Bài toán hỏi gì

Cho một chuỗi số điện thoại lẫn khoảng trắng và dấu gạch ngang. Hãy giữ lại các chữ số và chia chúng thành các nhóm 3 chữ số nối bằng dấu `-`, với điều kiện phần đuôi không được để lại một chữ số đứng lẻ: nếu còn đúng 4 chữ số thì chia thành hai nhóm 2.

### Cách nghĩ

- Đây là bài **mô phỏng**: không có thuật toán sâu, cái khó nằm ở việc xử lý đúng phần đuôi.
- **Ngây thơ:** cắt nhóm 3 cho tới hết rồi "sửa" nhóm cuối nếu chỉ còn 1 chữ số (mượn một chữ số từ nhóm trước). Cách này đúng nhưng dễ sai chỉ số khi sửa ngược.
- **Câu hỏi giúp đơn giản hóa:** khi nào thì phải dừng cắt nhóm 3? Nếu còn lại 4 chữ số mà vẫn cắt 3, sẽ còn 1 chữ số lẻ, điều bị cấm. Vậy chỉ cắt nhóm 3 **khi còn nhiều hơn 4 chữ số**.
- Khi vòng lặp dừng, số chữ số còn lại chỉ có thể là 2, 3 hoặc 4: 2 hoặc 3 thành một nhóm, 4 thành hai nhóm 2. Không còn trường hợp nào phải sửa ngược.

### Kiến thức cần có trước

- Duyệt chuỗi, lọc ký tự là chữ số.
- Cắt chuỗi con và nối danh sách chuỗi bằng dấu phân cách (`join`).

### Ý tưởng và sơ đồ

Quyết định ở mỗi bước dựa trên số chữ số còn lại `r`:

```mermaid
flowchart TD
    S["Lọc lấy các chữ số"] --> Q{"Còn r > 4 chữ số?"}
    Q -- "Có" --> C3["Cắt một nhóm 3"] --> Q
    Q -- "Không" --> T{"r = 4?"}
    T -- "Có" --> C22["Cắt hai nhóm 2"]
    T -- "Không" --> C1["r = 2 hoặc 3: một nhóm"]
    C22 --> J(["Nối các nhóm bằng '-'"])
    C1 --> J
```

Ví dụ với 8 chữ số `12345678`: còn 8 > 4 nên cắt `123`; còn 5 > 4 nên cắt `456`; còn 2 chữ số `78`, thành một nhóm. Kết quả `123-456-78`. Với 7 chữ số `1234567`: cắt `123`, còn 4 nên chia `45` và `67`, ra `123-45-67`.

### Các bước giải

1. Lọc lấy dãy chữ số từ chuỗi đầu vào.
2. Trong khi số chữ số còn lại lớn hơn 4, cắt một nhóm 3 và tiến chỉ số thêm 3.
3. Nếu còn đúng 4, thêm hai nhóm 2; nếu còn 2 hoặc 3, thêm một nhóm.
4. Nối các nhóm bằng `-` và trả về.

### Độ phức tạp

- **Thời gian:** O(n) với n là độ dài chuỗi.
- **Bộ nhớ:** O(n) cho dãy chữ số và kết quả.

### Sau bài này bạn nên biết

- Với bài mô phỏng, hãy chọn **điều kiện dừng** sao cho phần còn lại rơi vào ít trường hợp nhất, thay vì làm xong rồi sửa ngược.
- Liệt kê tường minh các giá trị có thể của phần dư (ở đây 2, 3, 4) và xử lý từng trường hợp.
- Nối bằng `join` tránh lỗi thừa dấu `-` ở đầu hoặc cuối.

### Bài nâng cao gợi ý

- [482. License Key Formatting](#p0482): cũng chia nhóm có dấu `-`, nhưng nhóm lệch nằm ở đầu chuỗi.
- [68. Text Justification](#p0068): căn lề văn bản, bài mô phỏng định dạng khó hơn nhiều với nhiều trường hợp biên.
- [1592. Rearrange Spaces Between Words](01-mang-va-bang-bam.md#p1592): chia đều khoảng trắng, phần dư dồn về cuối.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1704"></a>1704. Determine if String Halves Are Alike

**Độ khó:** Dễ · **Tag:** String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/determine-if-string-halves-are-alike/) · [Lời giải 4 ngôn ngữ](../../easy/1704-determine-if-string-halves-are-alike/)

### Bài toán hỏi gì

Cho một chuỗi có độ dài chẵn. Cắt đôi chuỗi, hỏi hai nửa có cùng số nguyên âm hay không (tính cả chữ hoa và chữ thường của `a, e, i, o, u`).

### Cách nghĩ

- **Cách thẳng:** đếm nguyên âm nửa đầu, đếm nguyên âm nửa sau, so sánh. Đã là O(n), hoàn toàn ổn.
- **Gọn hơn một chút:** ta không cần hai con số, chỉ cần **hiệu** của chúng. Dùng một biến cân bằng: gặp nguyên âm ở nửa đầu thì cộng 1, ở nửa sau thì trừ 1. Hai nửa giống nhau khi và chỉ khi cuối cùng biến này bằng 0.
- Việc kiểm tra "ký tự này có phải nguyên âm không" nên dùng một **tập hợp** chứa sẵn 10 ký tự, tránh viết chuỗi `if` dài và dễ quên chữ hoa.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số.
- Tập hợp (`set`) để tra cứu thành viên trong O(1).

### Ý tưởng và sơ đồ

Lần theo `"book"` (nửa đầu `"bo"`, nửa sau `"ok"`):

```mermaid
flowchart LR
    A["i=0 'b'<br/>không phải nguyên âm<br/>balance = 0"] --> B["i=1 'o'<br/>nửa đầu: +1<br/>balance = 1"]
    B --> C["i=2 'o'<br/>nửa sau: -1<br/>balance = 0"]
    C --> D["i=3 'k'<br/>balance = 0"]
    D --> R(["balance = 0: giống nhau"])
```

Mỗi ký tự đi qua đúng một quyết định:

```mermaid
flowchart TD
    X["Ký tự s[i]"] --> V{"Là nguyên âm?"}
    V -- "Không" --> N["Bỏ qua"]
    V -- "Có" --> H{"i < n/2?"}
    H -- "Có" --> P["balance += 1"]
    H -- "Không" --> M["balance -= 1"]
```

### Các bước giải

1. Tạo tập 10 nguyên âm (chữ thường và chữ hoa).
2. Duyệt chuỗi; với nguyên âm ở chỉ số `i < n/2` cộng 1, ngược lại trừ 1.
3. Trả về `balance == 0`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xét một lần.
- **Bộ nhớ:** O(1), tập nguyên âm có kích thước cố định.

### Sau bài này bạn nên biết

- Khi chỉ cần so sánh hai số đếm, hãy giữ **hiệu** thay vì hai biến: mẹo này dùng lại trong rất nhiều bài cân bằng (ngoặc, số 0 và số 1...).
- Đừng quên chữ hoa: lỗi phổ biến nhất của bài này.

### Bài nâng cao gợi ý

- [242. Valid Anagram](01-mang-va-bang-bam.md#p0242): so sánh tần suất ký tự của hai chuỗi bằng một mảng đếm cộng/trừ.
- [1456. Maximum Number of Vowels in a Substring of Given Length](03-cua-so-truot.md#p1456): đếm nguyên âm nhưng trên cửa sổ trượt.
- [345. Reverse Vowels of a String](02-hai-con-tro.md#p0345): cùng việc nhận diện nguyên âm, kết hợp hai con trỏ.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, String)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Counting, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, String)

---

## <a id="p1717"></a>1717. Maximum Score From Removing Substrings

**Độ khó:** Trung bình · **Tag:** String, Stack, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-from-removing-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/1717-maximum-score-from-removing-substrings/)

### Bài toán hỏi gì

Cho một chuỗi và hai mức điểm: xóa một cụm `"ab"` được `x` điểm, xóa một cụm `"ba"` được `y` điểm. Sau mỗi lần xóa, hai phần còn lại nối liền nhau và có thể tạo cụm mới. Hỏi tổng điểm lớn nhất có thể đạt.

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự xóa bằng đệ quy. Số khả năng bùng nổ theo cấp số mũ.
- **Quan sát 1:** chữ khác `a`, `b` không bao giờ bị xóa, nên chúng **cắt chuỗi** thành các đoạn độc lập chỉ gồm `a` và `b`.
- **Quan sát 2:** mỗi lần xóa lấy đi đúng một `a` và một `b`. Vậy trong một đoạn, tổng số lần xóa bị giới hạn bởi số chữ cái; điều ta điều khiển được là **bao nhiêu lần trong đó là loại đắt hơn**.
- **Tham lam:** ưu tiên xóa cặp đắt hơn càng nhiều càng tốt, rồi mới xóa cặp rẻ hơn. Giả sử `"ab"` đắt hơn. Sau khi đã xóa hết `"ab"`, phần còn lại không còn `a` nào đứng trước `b`, tức có dạng `bbb...aaa`. Từ đó xóa `"ba"` được đúng `min(số a, số b)` lần, và đó cũng là mọi chữ còn ghép được. Có thể chứng minh bằng lập luận trao đổi rằng không thứ tự nào khác cho nhiều lần xóa đắt hơn.
- **Cài đặt:** việc "xóa `ab` lặp lại" chính là một lượt **ngăn xếp** như bài ngoặc. Vì chỉ có hai loại chữ, ngăn xếp chỉ cần nhớ **số chữ đầu cặp đang chờ**, nên dùng hai bộ đếm thay cho ngăn xếp thật.

### Kiến thức cần có trước

- Ghép cặp bằng ngăn xếp như kiểm tra ngoặc, xem [20. Valid Parentheses](07-ngan-xep.md#p0020).
- Tư duy tham lam và lập luận trao đổi (exchange argument).

### Ý tưởng và sơ đồ

Máy trạng thái cho mỗi ký tự (gọi `first`, `second` là hai chữ của cặp đắt, `big`, `small` là điểm của cặp đắt và cặp rẻ):

```mermaid
flowchart TD
    C["Đọc ký tự c"] --> Q1{"c == first?"}
    Q1 -- "Có" --> A["cntFirst += 1"]
    Q1 -- "Không" --> Q2{"c == second?"}
    Q2 -- "Có" --> Q3{"cntFirst > 0?"}
    Q3 -- "Có" --> B["cntFirst -= 1<br/>điểm += big"]
    Q3 -- "Không" --> B2["cntSecond += 1"]
    Q2 -- "Không, chữ khác" --> D["điểm += min(cntFirst, cntSecond) · small<br/>đặt lại hai bộ đếm"]
```

Ví dụ `s = "cdbcbbaaabab"`, `x = 4`, `y = 5`: `"ba"` đắt hơn nên `first = b`, `second = a`. Các chữ `c`, `d` cắt chuỗi thành hai đoạn `b` và `bbaaabab`. Đoạn `b` đứng một mình, không ghép được gì. Theo dõi đoạn thứ hai:

```mermaid
flowchart LR
    S["b, b<br/>cntFirst = 2"] --> A1["a, a: ghép 2 lần<br/>+10, cntFirst = 0"]
    A1 --> A2["a: không có b chờ<br/>cntSecond = 1"]
    A2 --> A3["b rồi a: ghép<br/>+5"]
    A3 --> A4["b cuối<br/>cntFirst = 1"]
    A4 --> R(["Hết đoạn: min(1, 1) · 4 = +4<br/>tổng 19"])
```

Phần còn lại sau lượt ưu tiên là `a...b` (một `a` rồi một `b`), đúng dạng cặp rẻ `"ab"`, nên được thêm 4 điểm. Đây là lý do cần lượt thứ hai với cặp rẻ.

### Các bước giải

1. Xác định cặp đắt: nếu `x >= y` thì `first = 'a'`, `second = 'b'`, ngược lại đảo.
2. Duyệt chuỗi kèm một ký tự canh cuối. Gặp `first`: tăng `cntFirst`. Gặp `second`: nếu `cntFirst > 0` thì ghép (cộng `big`), không thì tăng `cntSecond`.
3. Gặp ký tự khác: cộng `min(cntFirst, cntSecond) · small`, đặt lại hai bộ đếm.
4. Trả về tổng điểm.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xét một lần.
- **Bộ nhớ:** O(1), chỉ vài biến đếm.

### Sau bài này bạn nên biết

- "Xóa cụm rồi nối lại" gần như luôn là **ngăn xếp**.
- Khi chỉ có hai loại ký hiệu, ngăn xếp thu gọn thành **bộ đếm**.
- Tham lam "lấy cái đắt trước" cần được biện minh; ở đây vì mỗi lần xóa tiêu đúng một `a` và một `b`.
- Đừng quên ký tự canh cuối (hoặc xử lý sau vòng lặp) để không bỏ sót đoạn cuối.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): xóa cụm kề nhau bằng ngăn xếp, dạng đơn giản nhất.
- [1003. Check If Word Is Valid After Substitutions](07-ngan-xep.md#p1003): xóa lặp lại cụm `"abc"` bằng ngăn xếp.
- [1653. Minimum Deletions to Make String Balanced](11-tham-lam.md#p1653): lại là chuỗi chỉ gồm `a`, `b`, đếm thay cho ngăn xếp.
- [20. Valid Parentheses](07-ngan-xep.md#p0020): gốc rễ của kỹ thuật ghép cặp bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, Stack, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, Stack, String)
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Greedy, Stack, String)
- [921. Minimum Add to Make Parentheses Valid](07-ngan-xep.md#p0921) (Greedy, Stack, String)
- [936. Stamping The Sequence](#p0936) (Greedy, Stack, String)
- [1081. Smallest Subsequence of Distinct Characters](07-ngan-xep.md#p1081) (Greedy, Stack, String)

---

## <a id="p1736"></a>1736. Latest Time by Replacing Hidden Digits

**Độ khó:** Dễ · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/latest-time-by-replacing-hidden-digits/) · [Lời giải 4 ngôn ngữ](../../easy/1736-latest-time-by-replacing-hidden-digits/)

### Bài toán hỏi gì

Một thời điểm dạng `hh:mm` (hệ 24 giờ) bị che một số chữ số bằng dấu `?`. Hãy điền các chữ số để được thời điểm hợp lệ muộn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi thời điểm từ `23:59` lùi về `00:00`, thời điểm đầu tiên khớp với mẫu là đáp án. Chỉ 1440 khả năng, chạy được, nhưng không dạy ta điều gì.
- **Quan sát:** so sánh hai thời điểm giống so sánh chuỗi: chữ số bên trái quan trọng hơn mọi chữ số bên phải. Vậy hãy **tham lam từ trái sang phải**: mỗi vị trí chọn chữ số lớn nhất mà vẫn còn cách hoàn thành thành thời điểm hợp lệ.
- **Chỗ tinh tế duy nhất** là hai chữ số giờ phụ thuộc nhau: giờ bắt đầu bằng `2` thì chữ số sau chỉ được `0..3`. Nên khi chọn chữ số đầu, phải "nhìn trước" chữ số thứ hai: nếu nó là `4..9` thì không thể đặt `2`, phải đặt `1`.
- Phút độc lập với giờ: `5` rồi `9` là lớn nhất.

### Kiến thức cần có trước

- Định dạng giờ 24 tiếng: giờ từ `00` đến `23`, phút từ `00` đến `59`.
- Ý tưởng tham lam theo thứ tự từ điển: chữ số càng trái càng nặng.

### Ý tưởng và sơ đồ

Quyết định cho hai chữ số giờ:

```mermaid
flowchart TD
    A{"Chữ số giờ thứ nhất là '?'"} -- "Có" --> B{"Chữ số thứ hai là '?' hoặc 0..3?"}
    B -- "Có" --> C["Đặt '2'"]
    B -- "Không (4..9)" --> D["Đặt '1'"]
    A -- "Không" --> E["Giữ nguyên"]
    C --> F{"Chữ số giờ thứ hai là '?'"}
    D --> F
    E --> F
    F -- "Có, giờ bắt đầu bằng 2" --> G["Đặt '3'"]
    F -- "Có, giờ bắt đầu bằng 0 hoặc 1" --> H["Đặt '9'"]
```

Vài ví dụ:

```mermaid
flowchart LR
    X1["'2?:?0'"] --> Y1["'23:50'"]
    X2["'?4:5?'"] --> Y2["'14:59'"]
    X3["'??:??'"] --> Y3["'23:59'"]
```

### Các bước giải

1. Chuyển chuỗi thành mảng ký tự.
2. Nếu vị trí 0 là `?`: đặt `2` khi vị trí 1 là `?` hoặc `0..3`, ngược lại đặt `1`.
3. Nếu vị trí 1 là `?`: đặt `3` khi vị trí 0 là `2`, ngược lại `9`.
4. Vị trí 3 là `?` thì đặt `5`; vị trí 4 là `?` thì đặt `9`.
5. Ghép lại và trả về.

### Độ phức tạp

- **Thời gian:** O(1), chỉ 5 ký tự.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Muốn kết quả "lớn nhất" theo thứ tự từ điển thì **tham lam từ trái sang**, nhưng phải đảm bảo lựa chọn hiện tại vẫn còn đường hoàn thành.
- Khi hai vị trí ràng buộc nhau, hãy **nhìn trước** vị trí phía sau trước khi quyết định vị trí phía trước.
- Thứ tự xử lý quan trọng: phải điền chữ số giờ đầu trước, rồi mới dùng nó để quyết định chữ số giờ sau.

### Bài nâng cao gợi ý

- [949. Largest Time for Given Digits](09-quay-lui.md#p0949): cùng ràng buộc giờ/phút, nhưng phải sắp xếp bốn chữ số cho trước.
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539): làm việc với thời gian dạng `hh:mm`, quy về phút.
- [1323. Maximum 69 Number](05-toan-va-bit.md#p1323): tham lam đổi chữ số bên trái nhất để được số lớn nhất.
- [670. Maximum Swap](05-toan-va-bit.md#p0670): tham lam theo chữ số, nhưng cần nhìn về phía sau để chọn cặp hoán đổi.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](#p0420) (Greedy, String)

---

## <a id="p1754"></a>1754. Largest Merge Of Two Strings

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-merge-of-two-strings/) · [Lời giải 4 ngôn ngữ](../../medium/1754-largest-merge-of-two-strings/)

### Bài toán hỏi gì

Có hai chuỗi. Mỗi bước, lấy ký tự đầu của một trong hai chuỗi và nối vào cuối kết quả, cho đến khi cả hai chuỗi hết. Tìm kết quả **lớn nhất theo thứ tự từ điển**.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách trộn bằng đệ quy. Số cách trộn là tổ hợp C(m + n, m), bùng nổ ngay với chuỗi dài vài chục.
- **Tham lam theo ký tự đầu:** nếu hai ký tự đầu khác nhau, rõ ràng lấy ký tự lớn hơn (ký tự đầu tiên khác nhau quyết định thứ tự từ điển). Vấn đề nằm ở khi **hai ký tự đầu bằng nhau**: lấy bên nào?
- Ví dụ `"ca"` và `"cb"`: nếu lấy `c` của `"ca"` trước thì phía trước còn `a` và `cb`, ta được `c c b a`; nếu lấy `c` của `"cb"` trước thì còn `ca` và `b`, ta được `c c a b`. Lấy từ `"ca"` tốt hơn, vì nó **giữ lại** `b` để dùng sớm.
- **Câu hỏi mở khóa:** đừng nhìn một ký tự, hãy nhìn **cả phần còn lại**. Lấy từ chuỗi có hậu tố còn lại lớn hơn theo thứ tự từ điển. Quy tắc này bao luôn trường hợp ký tự đầu khác nhau.
- Vì sao đúng? Khi hai hậu tố bằng nhau tới vị trí `t` rồi khác ở `t`, lấy từ hậu tố lớn hơn giúp ký tự lớn ở vị trí `t` của nó lên sớm, còn các ký tự trước đó của hai bên giống hệt nhau nên không mất gì. Nếu một hậu tố là tiền tố của hậu tố kia thì hậu tố ngắn được coi là nhỏ hơn, nên ta lấy từ chuỗi dài, giữ phần đuôi dài để dùng tiếp.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển và quy ước "tiền tố nhỏ hơn".
- Hai con trỏ trên hai dãy, như khi trộn hai mảng đã sắp: [88. Merge Sorted Array](02-hai-con-tro.md#p0088).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["i = 0, j = 0, kết quả rỗng"] --> C{"Cả hai chuỗi còn ký tự?"}
    C -- "Có" --> Q{"word1[i:] > word2[j:]?"}
    Q -- "Có" --> A["Nối word1[i], i += 1"] --> C
    Q -- "Không" --> B["Nối word2[j], j += 1"] --> C
    C -- "Không" --> R(["Nối phần còn lại của chuỗi chưa hết"])
```

Lần theo `"cabaa"` và `"bcaaa"` (đáp án `"cbcabaaaaa"`):

```mermaid
flowchart LR
    A["cabaa vs bcaaa<br/>lấy c"] --> B["abaa vs bcaaa<br/>lấy b"] --> C["abaa vs caaa<br/>lấy c"] --> D["abaa vs aaa<br/>abaa lớn hơn, lấy a"] --> E["baa vs aaa<br/>lấy b"] --> F["aa vs aaa<br/>aaa dài hơn, lấy a"] --> G["Còn aa và aa<br/>nối nốt: aaaa"]
```

Bước D là bước "hòa ký tự đầu": cả hai bắt đầu bằng `a`, nhưng `abaa > aaa` nên lấy từ `word1` để đẩy `b` lên sớm.

### Các bước giải

1. Đặt hai con trỏ `i`, `j` ở đầu hai chuỗi.
2. Trong khi cả hai còn ký tự: so sánh `word1[i:]` với `word2[j:]`, nối ký tự đầu của hậu tố lớn hơn và tăng con trỏ tương ứng.
3. Nối phần còn lại của chuỗi nào chưa hết.

### Độ phức tạp

- **Thời gian:** O((m + n)²) trong trường hợp xấu, vì mỗi lần so sánh hậu tố có thể quét O(m + n) ký tự; với chuỗi dài vài nghìn là đủ nhanh.
- **Bộ nhớ:** O(m + n) cho kết quả (Python/JS tạo thêm hậu tố tạm khi cắt chuỗi; C# so sánh tại chỗ bằng `CompareOrdinal`).

### Sau bài này bạn nên biết

- Khi tham lam bị **hòa**, hãy nhìn xa hơn: so sánh **toàn bộ phần còn lại** thay vì một phần tử.
- Mẫu "trộn hai dãy để được kết quả lớn nhất" dùng so sánh hậu tố; muốn nhanh hơn O(n²) thì cần mảng hậu tố hoặc băm chuỗi.
- Nhớ quy ước: chuỗi là tiền tố của chuỗi khác thì nhỏ hơn. Quy ước này tự động chọn đúng bên khi hai hậu tố trùng nhau một đoạn dài.

### Bài nâng cao gợi ý

- [321. Create Maximum Number](11-tham-lam.md#p0321): bước trộn hai dãy chữ số dùng đúng phép so sánh hậu tố này.
- [179. Largest Number](11-tham-lam.md#p0179): sắp xếp số để ghép thành số lớn nhất, so sánh theo cách ghép `a + b` với `b + a`.
- [1163. Last Substring in Lexicographical Order](#p1163): tìm hậu tố lớn nhất mà không phải so sánh mọi cặp.

### Bài liên quan (cùng tag)

- [680. Valid Palindrome II](02-hai-con-tro.md#p0680) (Greedy, String, Two Pointers)
- [763. Partition Labels](11-tham-lam.md#p0763) (Greedy, String, Two Pointers)
- [942. DI String Match](02-hai-con-tro.md#p0942) (Greedy, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](#p1147) (Greedy, String, Two Pointers)
- [1850. Minimum Adjacent Swaps to Reach the Kth Smallest Number](05-toan-va-bit.md#p1850) (Greedy, String, Two Pointers)
- [1963. Minimum Number of Swaps to Make the String Balanced](07-ngan-xep.md#p1963) (Greedy, String, Two Pointers)

---

## <a id="p1758"></a>1758. Minimum Changes To Make Alternating Binary String

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/) · [Lời giải 4 ngôn ngữ](../../easy/1758-minimum-changes-to-make-alternating-binary-string/)

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm `0` và `1`. Mỗi thao tác đảo một ký tự. Tìm số thao tác ít nhất để không còn hai ký tự kề nhau giống nhau.

### Cách nghĩ

- **Ngây thơ:** đi từ trái sang, gặp hai ký tự kề giống nhau thì đảo ký tự sau. Cách này không tối ưu: nó luôn giữ nguyên ký tự đầu. Với `"011010"` nó phải đảo 4 ký tự cuối, trong khi chỉ cần đảo 2 ký tự đầu để được `"101010"`. Tham lam cục bộ không thấy được lựa chọn "bắt đầu bằng gì".
- **Câu hỏi mở khóa:** chuỗi xen kẽ độ dài `n` trông như thế nào? Chỉ có **đúng hai** chuỗi: `0101...` và `1010...`. Một khi ký tự đầu được chọn, mọi ký tự còn lại bị ép theo.
- Vậy bài toán chỉ là: đếm số vị trí sai so với từng mẫu, lấy số nhỏ hơn.
- **Mẹo nhỏ:** mỗi vị trí sai so với `0101...` thì đúng so với `1010...` và ngược lại. Nếu `d` là số vị trí lệch với mẫu thứ nhất, mẫu thứ hai lệch đúng `n - d`. Chỉ cần đếm một lần.

### Kiến thức cần có trước

- Duyệt chuỗi và so sánh ký tự với `i % 2`.
- Ý tưởng "liệt kê một số ít ứng viên đáp án rồi chọn tốt nhất".

### Ý tưởng và sơ đồ

Với `s = "0100"`:

```mermaid
flowchart LR
    S["s = 0 1 0 0"] --> P1["Mẫu 0101<br/>lệch ở vị trí 3<br/>d = 1"]
    S --> P2["Mẫu 1010<br/>lệch ở vị trí 0, 1, 2<br/>n - d = 3"]
    P1 --> R(["min(1, 3) = 1"])
    P2 --> R
```

```mermaid
flowchart TD
    A["d = 0"] --> B["Với mỗi i: s[i] khác i % 2?"]
    B -- "Có" --> C["d += 1"]
    B -- "Không" --> D["Sang i tiếp theo"]
    C --> D
    D --> E(["Trả về min(d, n - d)"])
```

### Các bước giải

1. Đặt `d = 0`.
2. Với mỗi vị trí `i`, nếu chữ số `s[i]` khác `i % 2` thì tăng `d`.
3. Trả về `min(d, n - d)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi cấu trúc đích bị **ép hoàn toàn** bởi vài lựa chọn đầu tiên, hãy liệt kê các ứng viên đó thay vì sửa từng bước tham lam.
- Mẫu **"phần bù"**: hai ứng viên bổ sung cho nhau nên một lần đếm cho cả hai đáp án.
- `i % 2` là cách gọn để sinh mẫu `0101...` mà không cần tạo chuỗi.

### Bài nâng cao gợi ý

- [1888. Minimum Number of Flips to Make the Binary String Alternating](03-cua-so-truot.md#p1888): thêm thao tác xoay chuỗi, dùng cửa sổ trượt trên chuỗi nhân đôi.
- [1784. Check if Binary String Has at Most One Segment of Ones](#p1784): một bài nhận dạng cấu trúc đơn giản khác trên chuỗi nhị phân.
- [1759. Count Number of Homogenous Substrings](#p1759): cùng thao tác so sánh ký tự kề nhau, nhưng để đếm.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1759"></a>1759. Count Number of Homogenous Substrings

**Độ khó:** Trung bình · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-homogenous-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/1759-count-number-of-homogenous-substrings/)

### Bài toán hỏi gì

Đếm số chuỗi con **đồng nhất** (chỉ gồm một loại ký tự lặp lại) của một chuỗi, lấy kết quả modulo 10^9 + 7. Hai chuỗi con ở vị trí khác nhau được đếm riêng.

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp đầu - cuối và kiểm tra đồng nhất, O(n²) hoặc O(n³). Với chuỗi dài 10^5 là quá chậm.
- **Quan sát 1:** một chuỗi con đồng nhất không thể vắt qua ranh giới giữa hai ký tự khác nhau. Vậy chuỗi được chia thành các **khối** ký tự giống nhau liên tiếp, và mỗi chuỗi con đồng nhất nằm gọn trong đúng một khối.
- **Quan sát 2:** trong khối dài `L`, **mọi** chuỗi con đều đồng nhất, và có `L·(L+1)/2` chuỗi con như vậy.
- **Cách đếm gọn hơn:** đứng ở vị trí `i`, số chuỗi con đồng nhất **kết thúc tại `i`** đúng bằng độ dài khối hiện tại tính tới `i` (bắt đầu ở bất kỳ vị trí nào trong khối). Cộng dồn độ dài khối ở mỗi bước là ra `1 + 2 + ... + L` cho từng khối, đúng công thức trên mà không cần tách khối.

### Kiến thức cần có trước

- Tổng `1 + 2 + ... + L = L(L+1)/2`.
- Kỹ thuật "đếm theo điểm kết thúc" của chuỗi con / mảng con.
- Lấy modulo khi cộng dồn để tránh tràn số.

### Ý tưởng và sơ đồ

Với `s = "abbcccaa"`, biến `run` là độ dài khối hiện tại:

```mermaid
flowchart LR
    A["a: run 1<br/>tổng 1"] --> B["b: run 1<br/>tổng 2"] --> C["b: run 2<br/>tổng 4"] --> D["c: run 1<br/>tổng 5"] --> E["c: run 2<br/>tổng 7"] --> F["c: run 3<br/>tổng 10"] --> G["a: run 1<br/>tổng 11"] --> H["a: run 2<br/>tổng 13"]
```

Đáp án là 13. Nhìn theo khối: `a` (1), `bb` (3), `ccc` (6), `aa` (3), tổng 13.

```mermaid
flowchart TD
    S["Lấy ký tự s[i]"] --> Q{"i > 0 và s[i] == s[i-1]?"}
    Q -- "Có" --> A["run += 1"]
    Q -- "Không" --> B["run = 1"]
    A --> T["total = (total + run) mod 1e9+7"]
    B --> T
    T --> S
```

### Các bước giải

1. Đặt `total = 0`, `run = 0`.
2. Với mỗi vị trí `i`: nếu ký tự giống ký tự trước thì `run += 1`, ngược lại `run = 1`.
3. Cộng `run` vào `total` (modulo 10^9 + 7).
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đếm theo điểm kết thúc**: "có bao nhiêu chuỗi con tốt kết thúc tại `i`?" thường có câu trả lời O(1) từ trạng thái của bước trước.
- Bài đếm chuỗi con thường tách được thành các **khối độc lập**.
- Với chuỗi toàn một ký tự dài 10^5, đáp án khoảng 5·10^9, vượt `int` 32 bit: phải lấy modulo hoặc dùng `long`.

### Bài nâng cao gợi ý

- [1513. Number of Substrings With Only 1s](05-toan-va-bit.md#p1513): gần như cùng bài, chỉ đếm khối ký tự `1`.
- [2348. Number of Zero-Filled Subarrays](05-toan-va-bit.md#p2348): cùng mẫu cộng độ dài khối, trên mảng số.
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413): đếm mảng con cấp số cộng theo điểm kết thúc, độ dài khối thay bằng độ dài đoạn cùng công sai.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](#p0043) (Math, String)
- [67. Add Binary](#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Math, String)
- [168. Excel Sheet Column Title](05-toan-va-bit.md#p0168) (Math, String)

---

## <a id="p1763"></a>1763. Longest Nice Substring

**Độ khó:** Dễ · **Tag:** Hash Table, String, Divide and Conquer, Bit Manipulation, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-nice-substring/) · [Lời giải 4 ngôn ngữ](../../easy/1763-longest-nice-substring/)

### Bài toán hỏi gì

Một chuỗi con được gọi là "đẹp" nếu mọi chữ cái xuất hiện trong nó đều có mặt ở **cả dạng thường lẫn dạng hoa** ngay trong chuỗi con đó. Cần trả về chuỗi con đẹp dài nhất (nếu hòa thì lấy chuỗi xuất hiện sớm nhất), hoặc chuỗi rỗng nếu không có.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, kiểm tra chuỗi con `s[i..j]` có đẹp không. Có O(n²) chuỗi con, mỗi lần kiểm tra O(n) (hoặc O(52) nếu cập nhật tập dần), tổng O(n²) đến O(n³). Với n ≤ 100 vẫn chạy được, nhưng không dạy được gì.
- **Đặt câu hỏi ngược lại:** ký tự nào **chắc chắn không** nằm trong bất kỳ chuỗi đẹp nào? Nếu ký tự `c` xuất hiện trong `s` nhưng dạng hoa/thường còn lại của nó **không có ở đâu cả** trong `s`, thì mọi chuỗi con chứa `c` đều hỏng.
- Một ký tự "hỏng" như vậy giống một **bức tường**: đáp án phải nằm gọn hoàn toàn bên trái hoặc bên phải nó. Đây chính là tín hiệu của **chia để trị**: cắt tại bức tường, giải hai nửa độc lập, lấy kết quả dài hơn.
- Điều kiện dừng tự nhiên: nếu chuỗi hiện tại không có bức tường nào thì cả chuỗi đã đẹp.
- Vì sao nhanh? Mỗi lần cắt, mỗi mảnh mất hẳn ít nhất một chữ cái khỏi bảng chữ cái của nó, nên đệ quy sâu tối đa khoảng 52 tầng.

### Kiến thức cần có trước

- Tập hợp (set) để kiểm tra "có mặt hay không" trong O(1).
- Đệ quy và tư duy chia để trị.
- Đổi hoa/thường của một ký tự (`swapcase`, `toUpperCase`/`toLowerCase`).

### Ý tưởng và sơ đồ

Với `s = "YazaAay"`: tập ký tự là `{Y, a, z, A, y}`. Ký tự đầu tiên `Y` có `y`, nên ổn; `z` không có `Z`, đó là bức tường.

```mermaid
flowchart TD
    R["'YazaAay'<br/>z không có Z → cắt tại z"] --> L["'Ya'<br/>Y không có y trong mảnh này → cắt"]
    R --> RR["'aAay'<br/>y không có Y → cắt"]
    L --> L1["''"]
    L --> L2["'a' → quá ngắn → ''"]
    RR --> R1["'aAa'<br/>không còn tường → đẹp"]
    RR --> R2["''"]
    R1 --> ANS(["Đáp án 'aAa'"])
```

Lưu ý: tập ký tự phải tính lại **cho từng mảnh**, vì `Y` có `y` trong chuỗi gốc nhưng không có trong mảnh `"Ya"`.

Quyết định tại mỗi lời gọi:

```mermaid
flowchart TD
    A["Chuỗi t"] --> B{"độ dài < 2?"}
    B -- "Có" --> E1(["Trả về ''"])
    B -- "Không" --> C{"Có ký tự c mà<br/>dạng kia của c không có trong t?"}
    C -- "Không" --> E2(["t đã đẹp, trả về t"])
    C -- "Có, tại vị trí i" --> D["Giải t[0..i-1] và t[i+1..]"]
    D --> F(["Trả về mảnh dài hơn<br/>(hòa thì lấy bên trái)"])
```

### Các bước giải

1. Nếu độ dài chuỗi nhỏ hơn 2, trả về chuỗi rỗng.
2. Đưa mọi ký tự của chuỗi vào một tập.
3. Duyệt từ trái sang, tìm ký tự đầu tiên mà dạng hoa/thường còn lại không có trong tập.
4. Nếu tìm thấy tại `i`: đệ quy trên phần trước `i` và phần sau `i`, trả về kết quả dài hơn, ưu tiên bên trái khi bằng nhau.
5. Nếu không tìm thấy, trả về cả chuỗi.

### Độ phức tạp

- **Thời gian:** O(k · n) với k ≤ 52 là số chữ cái khác nhau: mỗi tầng đệ quy tốn tổng O(n), và mỗi lần cắt bớt ít nhất một chữ cái.
- **Bộ nhớ:** O(n) cho các chuỗi con và ngăn xếp đệ quy.

### Sau bài này bạn nên biết

- Mẫu **"phần tử phá hỏng làm điểm cắt"**: nếu một phần tử chắc chắn không thể nằm trong đáp án, hãy cắt bài toán tại đó.
- Khi chia để trị mà cần chọn đáp án **sớm nhất**, hãy so sánh bằng `>=` để ưu tiên nửa trái.
- Điều kiện "đẹp" phải kiểm tra **trên từng mảnh**, không dùng lại tập của chuỗi gốc.
- Có thể thay tập bằng hai mặt nạ bit 26 bit (một cho chữ thường, một cho chữ hoa): chuỗi đẹp khi hai mặt nạ bằng nhau.

### Bài nâng cao gợi ý

- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395): cùng kỹ thuật cắt tại ký tự "không đủ điều kiện", ở dạng khó hơn.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): chuỗi con dài nhất thỏa điều kiện, giải bằng cửa sổ trượt.
- [76. Minimum Window Substring](03-cua-so-truot.md#p0076): cửa sổ trượt với điều kiện "chứa đủ các ký tự", rèn cách đếm tần suất trong cửa sổ.
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): dùng mặt nạ bit để mô tả trạng thái của chuỗi con.

### Bài liên quan (cùng tag)

- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Table, Sliding Window, String)
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395) (Divide and Conquer, Hash Table, Sliding Window, String)
- [1016. Binary String With Substrings Representing 1 To N](#p1016) (Bit Manipulation, Hash Table, Sliding Window, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](03-cua-so-truot.md#p0076) (Hash Table, Sliding Window, String)

---

## <a id="p1768"></a>1768. Merge Strings Alternately

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-strings-alternately/) · [Lời giải 4 ngôn ngữ](../../easy/1768-merge-strings-alternately/)

### Bài toán hỏi gì

Cho hai chuỗi, ghép chúng thành một chuỗi mới bằng cách lấy **xen kẽ** từng ký tự, bắt đầu từ chuỗi thứ nhất. Khi một chuỗi hết ký tự, phần còn lại của chuỗi dài hơn được nối vào cuối.

### Cách nghĩ

- Bài dễ, nhưng là chỗ tốt để luyện cách xử lý **hai dãy có độ dài khác nhau** mà không viết nhiều nhánh `if`.
- **Cách hay viết:** hai con trỏ `i`, `j`, một vòng lặp khi cả hai còn ký tự, rồi hai vòng lặp nữa để nối phần thừa. Đúng nhưng dài và dễ sót.
- **Câu hỏi đơn giản hóa:** ở bước `i`, ta thêm gì? "Ký tự thứ `i` của chuỗi 1 **nếu có**, rồi ký tự thứ `i` của chuỗi 2 **nếu có**". Lặp `i` tới độ dài của chuỗi dài hơn là xong; phần đuôi tự xuất hiện vì chuỗi ngắn hơn không còn đóng góp.
- **Lưu ý hiệu năng:** đừng nối chuỗi bằng `+=` trong vòng lặp ở những ngôn ngữ mà chuỗi bất biến; hãy gom vào mảng hoặc `StringBuilder` rồi nối một lần.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số.
- Xây chuỗi hiệu quả: `"".join` (Python), `array.join` (JS/TS), `StringBuilder` (C#).
- Tư duy trộn hai dãy, như khi trộn hai danh sách: [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021).

### Ý tưởng và sơ đồ

Với `word1 = "ab"`, `word2 = "pqrs"`:

```mermaid
flowchart LR
    I0["i = 0<br/>thêm a, p"] --> I1["i = 1<br/>thêm b, q"]
    I1 --> I2["i = 2<br/>word1 hết, thêm r"]
    I2 --> I3["i = 3<br/>thêm s"]
    I3 --> R(["'apbqrs'"])
```

Quyết định tại mỗi bước chỉ gồm hai câu hỏi độc lập:

```mermaid
flowchart TD
    A["Bước i"] --> B{"i < len(word1)?"}
    B -- "Có" --> C["thêm word1[i]"] --> D{"i < len(word2)?"}
    B -- "Không" --> D
    D -- "Có" --> E["thêm word2[i]"] --> F["i += 1"]
    D -- "Không" --> F
```

### Các bước giải

1. Tạo bộ gom ký tự rỗng.
2. Cho `i` chạy từ 0 tới `max(len(word1), len(word2)) - 1`.
3. Nếu `i < len(word1)` thêm `word1[i]`; nếu `i < len(word2)` thêm `word2[i]`.
4. Nối bộ gom thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi ký tự được thêm một lần.
- **Bộ nhớ:** O(n + m) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Mẹo **"thêm nếu còn"** giúp gộp phần chính và phần đuôi vào một vòng lặp duy nhất.
- Luôn xây chuỗi bằng bộ gom thay vì nối lặp lại, tránh O(n²) ngầm.
- Mẫu trộn hai dãy xuất hiện lại trong trộn mảng đã sắp xếp, trộn danh sách liên kết, và bước trộn của merge sort.

### Bài nâng cao gợi ý

- [88. Merge Sorted Array](02-hai-con-tro.md#p0088): trộn hai mảng đã sắp xếp, phải chọn phần tử nhỏ hơn thay vì xen kẽ.
- [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021): cùng ý trộn, nhưng trên danh sách liên kết.
- [1662. Check If Two String Arrays are Equivalent](01-mang-va-bang-bam.md#p1662): duyệt song song hai dãy chuỗi bằng hai cặp con trỏ.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](#p0028) (String, Two Pointers)
- [125. Valid Palindrome](02-hai-con-tro.md#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](02-hai-con-tro.md#p0165) (String, Two Pointers)
- [344. Reverse String](02-hai-con-tro.md#p0344) (String, Two Pointers)

---

## <a id="p1781"></a>1781. Sum of Beauty of All Substrings

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-beauty-of-all-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/1781-sum-of-beauty-of-all-substrings/)

### Bài toán hỏi gì

"Độ đẹp" của một chuỗi là hiệu giữa số lần xuất hiện của chữ cái xuất hiện nhiều nhất và chữ cái xuất hiện ít nhất (chỉ tính những chữ cái có mặt). Tính tổng độ đẹp của mọi chuỗi con liên tiếp của một chuỗi chữ thường.

### Cách nghĩ

- **Ngây thơ:** liệt kê O(n²) chuỗi con, mỗi chuỗi đếm lại tần suất mất O(n), tổng O(n³). Với n = 500 là 125 triệu phép, chậm.
- **Câu hỏi then chốt:** chuỗi con `s[i..j]` và `s[i..j−1]` khác nhau đúng một ký tự. Vậy tại sao phải đếm lại từ đầu? Cố định điểm đầu `i`, **kéo dài** điểm cuối `j` và chỉ cộng thêm một vào bộ đếm của `s[j]`.
- **Lấy max và min tần suất:** chỉ có 26 bộ đếm, quét cả 26 mỗi lần là O(26), coi như hằng số. Tổng chi phí O(26·n²) ≈ 6,5 triệu phép, rất ổn.
- Có thể tinh hơn: max chỉ tăng nên cập nhật O(1); min thì khó vì một chữ cái mới xuất hiện có tần suất 1 và chữ cái đang ít nhất có thể tăng lên. Duy trì "số chữ cái theo từng tần suất" giúp lấy min nhanh hơn, nhưng với 26 chữ cái thì quét thẳng là đơn giản và đủ.
- Bài học chung: khi phải xét **mọi chuỗi con**, cách rẻ nhất thường là cố định đầu, mở rộng cuối và **cập nhật tăng dần** trạng thái.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử.
- Duyệt mọi chuỗi con bằng hai vòng lặp `i ≤ j`.
- Ý tưởng cập nhật tăng dần (incremental) thay vì tính lại.

### Ý tưởng và sơ đồ

Với `s = "aab"` và điểm đầu `i = 0`:

```mermaid
flowchart LR
    A["j = 0: 'a'<br/>a:1<br/>độ đẹp 1 − 1 = 0"] --> B["j = 1: 'aa'<br/>a:2<br/>độ đẹp 2 − 2 = 0"]
    B --> C["j = 2: 'aab'<br/>a:2 b:1<br/>độ đẹp 2 − 1 = 1"]
```

Các điểm đầu `i = 1` ("a", "ab") và `i = 2` ("b") đều cho 0, nên tổng là 1.

Cấu trúc hai vòng lặp:

```mermaid
flowchart TD
    I["Chọn điểm đầu i<br/>cnt = 26 số 0"] --> J["Kéo dài j: cnt[s[j]] += 1"]
    J --> M["Quét 26 bộ đếm:<br/>hi = max, lo = min khác 0"]
    M --> ADD["total += hi − lo"]
    ADD --> Q{"j còn tăng được?"}
    Q -- "Có" --> J
    Q -- "Không" --> I
```

### Các bước giải

1. Với mỗi điểm đầu `i`, tạo 26 bộ đếm bằng 0.
2. Với mỗi điểm cuối `j ≥ i`, tăng bộ đếm của `s[j]`.
3. Quét 26 bộ đếm lấy max và min khác 0, cộng hiệu vào tổng.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(26·n²): n²/2 chuỗi con, mỗi chuỗi quét 26 bộ đếm.
- **Bộ nhớ:** O(26) = O(1).

### Sau bài này bạn nên biết

- Mẫu **"cố định đầu, mở rộng cuối"** để duyệt mọi chuỗi con với chi phí cập nhật O(1).
- Khi bảng chữ cái nhỏ (26), một vòng quét "hằng số" thường đơn giản hơn cấu trúc dữ liệu phức tạp.
- Nhớ bỏ qua tần suất 0 khi lấy min, nếu không min luôn bằng 0 và kết quả sai.

### Bài nâng cao gợi ý

- [828. Count Unique Characters of All Substrings of a Given String](10-quy-hoach-dong.md#p0828): tổng trên mọi chuỗi con, nhưng cần đổi góc nhìn sang đóng góp của từng ký tự để đạt O(n).
- [2262. Total Appeal of A String](10-quy-hoach-dong.md#p2262): cùng kiểu "tổng trên mọi chuỗi con", giải O(n) bằng đóng góp.
- [1638. Count Substrings That Differ by One Character](#p1638): duyệt cặp chuỗi con bằng cách mở rộng dần, tránh tính lại.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p1784"></a>1784. Check if Binary String Has at Most One Segment of Ones

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/) · [Lời giải 4 ngôn ngữ](../../easy/1784-check-if-binary-string-has-at-most-one-segment-of-ones/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân bắt đầu bằng ký tự `1`. Hỏi tất cả các chữ số `1` có nằm trong **một khối liền nhau duy nhất** hay không.

### Cách nghĩ

- **Ngây thơ:** đếm số khối `1` bằng cách duyệt và tăng biến đếm mỗi khi gặp `1` mà ký tự trước là `0` hoặc là đầu chuỗi. Đúng, O(n), nhưng có cách nhìn gọn hơn.
- **Câu hỏi then chốt:** một khối `1` thứ hai **bắt đầu** như thế nào? Nó phải đứng ngay sau một số `0`. Nghĩa là trong chuỗi xuất hiện cặp liền kề `"01"`.
- Ngược lại, nếu không có `"01"` thì sau số `0` đầu tiên, mọi ký tự đều là `0`: chuỗi có dạng `1…10…0`, đúng một khối.
- Điều kiện "chuỗi bắt đầu bằng `1`" rất quan trọng: nếu chuỗi có thể bắt đầu bằng `0` thì `"01"` có thể chỉ là khởi đầu của khối duy nhất, và lập luận này sai.

### Kiến thức cần có trước

- Tìm chuỗi con trong chuỗi (`in`, `includes`, `Contains`).
- Tư duy về mẫu chuyển trạng thái giữa các ký tự liền kề.

### Ý tưởng và sơ đồ

Chuỗi hợp lệ chỉ đi qua hai trạng thái theo một chiều; gặp `1` khi đang ở vùng `0` chính là cặp `"01"`:

```mermaid
stateDiagram-v2
    [*] --> VungMot: ký tự đầu là 1
    VungMot --> VungMot: gặp 1
    VungMot --> VungKhong: gặp 0
    VungKhong --> VungKhong: gặp 0
    VungKhong --> SaiQuyTac: gặp 1 (cặp 01)
```

Ví dụ `"1001"` có cặp `"01"` ở vị trí 2–3 nên trả về false; `"110"` không có nên trả về true.

### Các bước giải

1. Kiểm tra chuỗi có chứa `"01"` hay không.
2. Trả về true nếu **không** chứa, false nếu có.

### Độ phức tạp

- **Thời gian:** O(n) cho phép tìm chuỗi con.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhiều câu hỏi về "khối liên tiếp" quy về việc tìm **điểm chuyển** giữa hai ký tự liền kề.
- Đọc kỹ điều kiện đầu vào (ở đây là "không có số 0 đứng đầu"): chính nó làm lời giải một dòng trở nên đúng.
- Có thể diễn đạt bằng máy trạng thái nhỏ; đây là cách tổng quát khi điều kiện phức tạp hơn.

### Bài nâng cao gợi ý

- [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485): đo độ dài khối `1` dài nhất, cùng thao tác theo dõi khối liên tiếp.
- [1869. Longer Contiguous Segments of Ones than Zeros](#p1869): so sánh khối `1` dài nhất và khối `0` dài nhất.
- [1446. Consecutive Characters](#p1446): khối ký tự giống nhau dài nhất trong chuỗi bất kỳ.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1807"></a>1807. Evaluate the Bracket Pairs of a String

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/1807-evaluate-the-bracket-pairs-of-a-string/)

### Bài toán hỏi gì

Chuỗi `s` chứa các khóa đặt trong cặp ngoặc tròn (không lồng nhau). Thay mỗi `(khóa)` bằng giá trị của khóa đó trong danh sách `knowledge`, hoặc bằng `?` nếu không biết khóa, rồi trả về chuỗi kết quả.

### Cách nghĩ

- **Ngây thơ:** với mỗi cặp khóa-giá trị, gọi hàm thay thế chuỗi `(khóa)` → giá trị trên toàn bộ `s`. Cách này tốn O(|knowledge| · |s|), và còn sai: các khóa không có trong danh sách vẫn phải thành `?`.
- **Câu hỏi đúng:** thay vì đi từ danh sách khóa vào chuỗi, hãy đi từ **chuỗi** ra: duyệt `s` một lần, mỗi lần gặp `(` thì đọc khóa đến `)` và **tra cứu** nó. Tra cứu "khóa này có giá trị không" là việc của **bảng băm**, O(1) trung bình.
- Vì ngoặc không lồng nhau, không cần ngăn xếp: chỉ cần tìm `)` gần nhất phía sau.
- Ghép kết quả bằng danh sách mảnh hoặc `StringBuilder` để tránh nối chuỗi lặp đi lặp lại (có thể thành O(n²)).

### Kiến thức cần có trước

- Bảng băm từ chuỗi sang chuỗi.
- Duyệt chuỗi bằng chỉ số và nhảy qua một đoạn con.
- Xây chuỗi hiệu quả: `"".join(list)`, `Array.join`, `StringBuilder`.

### Ý tưởng và sơ đồ

Với `s = "(name)is(age)yearsold"`, `knowledge = [["name","bob"],["age","two"]]`:

```mermaid
flowchart LR
    A["'(name)'<br/>tra: bob"] --> B["'is'<br/>chép nguyên"]
    B --> C["'(age)'<br/>tra: two"]
    C --> D["'yearsold'<br/>chép nguyên"]
    D --> R(["bobistwoyearsold"])
```

Mỗi bước của vòng duyệt:

```mermaid
flowchart TD
    X["Đứng ở vị trí i"] --> Q{"s[i] là '('?"}
    Q -- "Không" --> C["Chép s[i], i += 1"]
    Q -- "Có" --> J["j = vị trí ')' kế tiếp"]
    J --> K{"Khóa s[i+1..j-1] có trong bảng?"}
    K -- "Có" --> V["Chép giá trị"]
    K -- "Không" --> U["Chép '?'"]
    V --> N["i = j + 1"]
    U --> N
    C --> X
    N --> X
```

### Các bước giải

1. Dựng bảng băm `known` từ `knowledge`.
2. Duyệt `s` với chỉ số `i`.
3. Gặp `(`: tìm `)` tại `j`, thêm `known[khóa]` hoặc `?` vào kết quả, đặt `i = j + 1`.
4. Ký tự thường: thêm vào kết quả, tăng `i`.
5. Ghép các mảnh và trả về.

### Độ phức tạp

- **Thời gian:** O(|s| + tổng độ dài knowledge): mỗi ký tự của `s` được xét một lần, mỗi khóa được băm một lần.
- **Bộ nhớ:** O(|s| + tổng độ dài knowledge) cho bảng băm và chuỗi kết quả.

### Sau bài này bạn nên biết

- Mẫu **"thay thế mẫu tin"** (template substitution): duyệt văn bản một lượt và tra từ điển, thay vì lặp qua từ điển và thay thế nhiều lần.
- Ngoặc không lồng nhau thì chỉ cần tìm dấu đóng kế tiếp; ngoặc lồng nhau mới cần ngăn xếp.
- Tránh nối chuỗi trong vòng lặp ở các ngôn ngữ có chuỗi bất biến.

### Bài nâng cao gợi ý

- [1309. Decrypt String from Alphabet to Integer Mapping](#p1309): duyệt chuỗi một lượt và giải mã theo quy tắc nhìn trước.
- [1190. Reverse Substrings Between Each Pair of Parentheses](07-ngan-xep.md#p1190): ngoặc **lồng nhau**, cần ngăn xếp.
- [1096. Brace Expansion II](09-quay-lui.md#p1096): phân tích biểu thức ngoặc lồng nhau phức tạp hơn nhiều.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](01-mang-va-bang-bam.md#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p1816"></a>1816. Truncate Sentence

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/truncate-sentence/) · [Lời giải 4 ngôn ngữ](../../easy/1816-truncate-sentence/)

### Bài toán hỏi gì

Cho một câu gồm các từ cách nhau đúng một dấu cách, không có dấu cách thừa ở đầu hay cuối. Hãy giữ lại `k` từ đầu tiên.

### Cách nghĩ

- **Cách thẳng tay:** tách câu thành mảng từ (`split`), lấy `k` phần tử đầu rồi nối lại. Đúng và gọn, nhưng tạo ra cả mảng từ dù ta chỉ cần một tiền tố.
- **Quan sát:** vì các từ cách nhau **đúng một** dấu cách, `k` từ đầu kết thúc ngay trước dấu cách thứ `k`. Đáp án luôn là một **tiền tố** của chuỗi gốc.
- Vậy chỉ cần đếm dấu cách: gặp dấu cách thứ `k` thì cắt. Nếu không đủ `k` dấu cách, câu có ít hơn hoặc bằng `k` từ, trả về nguyên câu.

### Kiến thức cần có trước

- Duyệt chuỗi theo từng ký tự, lấy chuỗi con (`slice`, `Substring`).
- Bài khởi động xử lý từ trong chuỗi như [58. Length of Last Word](#p0058).

### Ý tưởng và sơ đồ

Ví dụ câu `"Hello how are you Contestant"`, `k = 4`:

```mermaid
flowchart LR
    A["Hello"] -- "dấu cách 1" --> B["how"]
    B -- "dấu cách 2" --> C["are"]
    C -- "dấu cách 3" --> D["you"]
    D -- "dấu cách 4: cắt ở đây" --> X(["Hello how are you"])
```

```mermaid
flowchart TD
    S["Duyệt ký tự s[i]"] --> Q{"s[i] là dấu cách?"}
    Q -- "Không" --> S
    Q -- "Có" --> K["k = k - 1"]
    K --> Z{"k == 0?"}
    Z -- "Có" --> R(["Trả về s[0..i)"])
    Z -- "Không" --> S
    S -- "hết chuỗi" --> W(["Trả về cả s"])
```

### Các bước giải

1. Duyệt chuỗi từ trái sang phải.
2. Mỗi lần gặp dấu cách, giảm `k`; khi `k` về 0, trả về phần chuỗi trước vị trí này.
3. Nếu duyệt hết mà chưa trả về, trả về cả chuỗi.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xem một lần.
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- Đọc kỹ ràng buộc định dạng ("đúng một dấu cách") vì nó cho phép lời giải đơn giản hơn; nếu có nhiều dấu cách liên tiếp, cách đếm này sai.
- Khi đáp án là một tiền tố, hãy tìm **điểm cắt** thay vì dựng lại chuỗi.
- `split` tiện nhưng tốn bộ nhớ O(n); với chuỗi dài và `k` nhỏ, dừng sớm rẻ hơn nhiều.

### Bài nâng cao gợi ý

- [58. Length of Last Word](#p0058): tìm độ dài từ cuối cùng, cũng xử lý ranh giới từ bằng dấu cách.
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): đảo thứ tự từ, phải xử lý dấu cách thừa.
- [434. Number of Segments in a String](#p0434): đếm số từ khi dấu cách có thể lặp lại.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p1864"></a>1864. Minimum Number of Swaps to Make the Binary String Alternating

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/) · [Lời giải 4 ngôn ngữ](../../medium/1864-minimum-number-of-swaps-to-make-the-binary-string-alternating/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân. Mỗi lần được đổi chỗ **hai ký tự bất kỳ** (không cần kề nhau). Hỏi cần ít nhất bao nhiêu lần đổi để không còn hai ký tự kề nhau giống nhau; nếu không thể thì trả về -1.

### Cách nghĩ

- **Ngây thơ:** BFS trên mọi chuỗi có thể đạt được, mỗi bước thử mọi cặp đổi chỗ. Số trạng thái bùng nổ theo cấp số mũ, vô vọng.
- **Quan sát 1, cái gì không đổi?** Phép đổi chỗ không thay đổi số lượng `0` và `1`. Một chuỗi xen kẽ độ dài `n` có số `0` và số `1` chênh nhau tối đa 1. Vậy nếu chênh lệch lớn hơn 1 thì trả -1 ngay, không cần thử gì.
- **Quan sát 2, đích đến rất ít:** chỉ có hai chuỗi xen kẽ: `0101...` và `1010...`. Thay vì tìm đường đi, ta **cố định đích** rồi tính chi phí đến từng đích.
- **Quan sát 3, chi phí đến một đích:** so `s` với đích, đánh dấu các vị trí sai. Vì số `0` và `1` của `s` khớp với đích, số vị trí "đang là `1` nhưng phải là `0`" đúng bằng số vị trí "đang là `0` nhưng phải là `1`". Mỗi lần đổi chỗ một cặp như vậy sửa được **hai** vị trí sai cùng lúc, và không phép đổi nào sửa được nhiều hơn. Vậy chi phí = số vị trí sai / 2.
- Đích nào hợp lệ do số lượng quyết định: bằng nhau thì thử cả hai, lệch thì chuỗi phải bắt đầu bằng ký tự chiếm đa số.

### Kiến thức cần có trước

- Duyệt chuỗi, đếm ký tự.
- Tư duy **bất biến**: tìm đại lượng mà phép biến đổi không làm thay đổi để loại nhanh trường hợp vô nghiệm.
- So khớp với một mẫu cố định theo chẵn lẻ của chỉ số.

### Ý tưởng và sơ đồ

Với `s = "111000"` (3 số `1`, 3 số `0`, nên thử cả hai đích):

```mermaid
flowchart LR
    S["s = 111000"] --> A["Đích 010101<br/>sai ở 0, 2, 3, 5<br/>4 chỗ sai → 2 lần đổi"]
    S --> B["Đích 101010<br/>sai ở 1, 4<br/>2 chỗ sai → 1 lần đổi"]
    A --> R(["min = 1"])
    B --> R
```

Ở đích `101010`, vị trí 1 đang là `1` nhưng cần `0`, vị trí 4 đang là `0` nhưng cần `1`: một lần đổi chỗ hai vị trí này là xong.

```mermaid
flowchart TD
    C["Đếm ones, zeros"] --> Q{"|ones - zeros| > 1?"}
    Q -- "Có" --> X(["Trả về -1"])
    Q -- "Không" --> T{"So sánh ones và zeros"}
    T -- "zeros > ones" --> Z["Chỉ đích 0101..."]
    T -- "ones > zeros" --> O["Chỉ đích 1010..."]
    T -- "bằng nhau" --> BOTH["Thử cả hai, lấy min"]
    Z --> H["Chi phí = số chỗ sai / 2"]
    O --> H
    BOTH --> H
```

### Các bước giải

1. Đếm `ones` và `zeros`. Nếu chênh lệch lớn hơn 1, trả về -1.
2. Hàm `swaps(first)`: đếm vị trí `i` mà `s[i]` khác ký tự mong đợi (`first` ở chỉ số chẵn, ký tự còn lại ở chỉ số lẻ), trả về số đó chia 2.
3. Nếu `zeros >= ones`, xét `swaps('0')`; nếu `ones >= zeros`, xét `swaps('1')`.
4. Trả về giá trị nhỏ nhất.

### Độ phức tạp

- **Thời gian:** O(n), tối đa hai lượt duyệt chuỗi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đích đến chỉ có vài khả năng, hãy **liệt kê đích** và tính chi phí đến từng cái, thay vì tìm kiếm trên không gian trạng thái.
- Đổi chỗ tùy ý (không cần kề nhau) nghĩa là chỉ cần đếm số chỗ sai; nếu chỉ được đổi chỗ **kề nhau** thì bài toán khác hẳn (phải tính khoảng cách di chuyển).
- Chú ý trường hợp số lượng lệch: thử nhầm đích không hợp lệ sẽ cho số chỗ sai lẻ và kết quả sai.

### Bài nâng cao gợi ý

- [1758. Minimum Changes To Make Alternating Binary String](#p1758): cùng hai đích xen kẽ nhưng phép biến đổi là lật ký tự.
- [1888. Minimum Number of Flips to Make the Binary String Alternating](03-cua-so-truot.md#p1888): thêm phép xoay vòng chuỗi, cần cửa sổ trượt trên chuỗi nhân đôi.
- [1653. Minimum Deletions to Make String Balanced](11-tham-lam.md#p1653): lại một bài "biến chuỗi nhị phân về dạng đích" với chi phí tính bằng đếm.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](#p0420) (Greedy, String)

---

## <a id="p1869"></a>1869. Longer Contiguous Segments of Ones than Zeros

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/) · [Lời giải 4 ngôn ngữ](../../easy/1869-longer-contiguous-segments-of-ones-than-zeros/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân, kiểm tra xem đoạn liên tiếp dài nhất toàn `1` có **dài hơn hẳn** đoạn liên tiếp dài nhất toàn `0` hay không. Nếu một ký tự không xuất hiện thì đoạn dài nhất của nó coi là 0.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí, đi tiếp sang phải cho đến khi gặp ký tự khác để đo độ dài đoạn. Trong trường hợp xấu (chuỗi toàn một ký tự) mất O(n²).
- **Quan sát:** độ dài đoạn kết thúc tại vị trí `i` suy ra ngay từ vị trí `i - 1`: nếu `s[i]` giống ký tự trước thì cộng thêm 1, nếu khác thì đoạn mới bắt đầu với độ dài 1. Không cần đi lại phần đã duyệt.
- Vậy chỉ cần một biến `run` cho đoạn hiện tại và hai biến lưu kỷ lục cho `0` và `1`. Một lượt duyệt là đủ.
- Chú ý chữ "dài hơn hẳn": bằng nhau thì trả về `false`.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số, so sánh với phần tử trước.
- Mẫu "đếm đoạn liên tiếp" (run length), giống bài [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485).

### Ý tưởng và sơ đồ

Với `s = "1101"`:

```mermaid
flowchart LR
    A["i=0 '1'<br/>run=1<br/>best1=1"] --> B["i=1 '1'<br/>giống trước: run=2<br/>best1=2"]
    B --> C["i=2 '0'<br/>khác: run=1<br/>best0=1"]
    C --> D["i=3 '1'<br/>khác: run=1"]
    D --> R(["2 > 1: true"])
```

```mermaid
flowchart TD
    X["Xét s[i]"] --> Q{"i > 0 và s[i] == s[i-1]?"}
    Q -- "Có" --> P["run = run + 1"]
    Q -- "Không" --> N["run = 1"]
    P --> U["best[s[i]] = max(best[s[i]], run)"]
    N --> U
```

### Các bước giải

1. Khởi tạo `best0 = best1 = 0`, `run = 0`.
2. Duyệt từng vị trí `i`: cập nhật `run` như sơ đồ, rồi cập nhật kỷ lục của ký tự `s[i]`.
3. Trả về `best1 > best0`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **đếm đoạn liên tiếp**: độ dài đoạn kết thúc tại `i` chỉ phụ thuộc vị trí `i - 1`. Đây là dạng DP đơn giản nhất, chỉ cần một biến.
- Khi phải theo dõi nhiều loại ký tự, dùng mảng hoặc bảng nhỏ đánh chỉ số theo ký tự thay vì nhiều nhánh `if`.
- Đọc kỹ "lớn hơn" hay "lớn hơn hoặc bằng" để tránh sai ở trường hợp hòa.

### Bài nâng cao gợi ý

- [1446. Consecutive Characters](#p1446): cùng mẫu đếm đoạn, nhưng cho mọi chữ cái.
- [1784. Check if Binary String Has at Most One Segment of Ones](#p1784): một câu hỏi khác về các đoạn `1` trong chuỗi nhị phân.
- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): được lật tối đa `k` số 0, chuyển sang cửa sổ trượt.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1880"></a>1880. Check if Word Equals Summation of Two Words

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/) · [Lời giải 4 ngôn ngữ](../../easy/1880-check-if-word-equals-summation-of-two-words/)

### Bài toán hỏi gì

Mỗi chữ cái từ `'a'` đến `'j'` ứng với một chữ số (vị trí trong bảng chữ cái, tính từ 0). Đọc mỗi từ như một số thập phân, hãy kiểm tra số của từ thứ nhất cộng số của từ thứ hai có bằng số của từ thứ ba hay không.

### Cách nghĩ

- **Cách vụng:** ghép các chữ số thành một chuỗi rồi gọi hàm chuyển chuỗi sang số. Làm được, nhưng tốn thêm chuỗi trung gian và phải để ý số 0 đứng đầu.
- **Quan sát:** đây chỉ là bài **đổi cơ số** quen thuộc: một dãy chữ số `d₀ d₁ ... dₖ` có giá trị `(((d₀)·10 + d₁)·10 + ...)`. Đó là **quy tắc Horner**: đi từ trái sang phải, mỗi bước nhân 10 rồi cộng chữ số mới.
- Chữ số của một chữ cái là `ch - 'a'`, nên không cần bảng tra.
- Các chữ `'a'` đứng đầu là số 0 đứng đầu, tự biến mất khi nhân 10 từ giá trị 0, không cần xử lý riêng.
- Mỗi từ tối đa 8 chữ cái nên giá trị dưới 10⁸, tổng hai số vẫn nằm gọn trong số nguyên 32 bit.

### Kiến thức cần có trước

- Mã ký tự: `ord(ch) - ord('a')` (Python), `charCodeAt` (JS/TS), `ch - 'a'` (C#).
- Cách đọc một chuỗi chữ số thành số, như trong [8. String to Integer (atoi)](#p0008).

### Ý tưởng và sơ đồ

Ví dụ `"acb"`: các chữ số là 0, 2, 1.

```mermaid
flowchart LR
    S["v = 0"] --> A["'a' → 0<br/>v = 0·10 + 0 = 0"]
    A --> B["'c' → 2<br/>v = 0·10 + 2 = 2"]
    B --> C["'b' → 1<br/>v = 2·10 + 1 = 21"]
    C --> R(["Giá trị 21"])
```

Với `"acb"` (21), `"cba"` (210) và `"cdb"` (231): 21 + 210 = 231, nên kết quả là đúng.

```mermaid
flowchart TD
    W1["value(first)"] --> P["Cộng"]
    W2["value(second)"] --> P
    P --> Q{"Bằng value(target)?"}
    W3["value(target)"] --> Q
    Q -- "Có" --> T(["true"])
    Q -- "Không" --> F(["false"])
```

### Các bước giải

1. Viết hàm `value(word)`: bắt đầu `v = 0`, với mỗi ký tự `v = v * 10 + (ch - 'a')`.
2. Trả về `value(first) + value(second) == value(target)`.

### Độ phức tạp

- **Thời gian:** O(L), L là tổng độ dài ba từ.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Quy tắc Horner**: cách chuẩn để đọc một dãy chữ số ở bất kỳ cơ số nào (thay 10 bằng b).
- Chữ số 0 đứng đầu không gây hại khi đọc theo Horner.
- Luôn ước lượng độ lớn giá trị để chọn kiểu số; ở bài khác với chuỗi dài, phải cộng trực tiếp trên chữ số như [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) hay [67. Add Binary](#p0067).

### Bài nâng cao gợi ý

- [67. Add Binary](#p0067): cộng hai số nhị phân dạng chuỗi, không chuyển sang số được khi chuỗi dài.
- [415. Add Strings](#p0415): cộng hai số thập phân dạng chuỗi bằng phép cộng có nhớ.
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013): đọc chuỗi ký hiệu thành số, nhưng với quy tắc trừ của số La Mã.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1881"></a>1881. Maximum Value after Insertion

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-value-after-insertion/) · [Lời giải 4 ngôn ngữ](../../medium/1881-maximum-value-after-insertion/)

### Bài toán hỏi gì

Cho một số nguyên (có thể âm) dưới dạng chuỗi và một chữ số `x` từ 1 đến 9. Chèn `x` vào đúng một vị trí giữa các chữ số (không được đặt trước dấu trừ) sao cho số thu được lớn nhất, trả về dạng chuỗi.

### Cách nghĩ

- **Ngây thơ:** thử chèn `x` vào từng vị trí, so sánh các chuỗi kết quả: có n + 1 ứng viên, mỗi lần tạo chuỗi O(n), tổng O(n²). Với n tới 10⁵ là quá chậm.
- **Quan sát 1:** mọi ứng viên có **cùng độ dài**, nên so sánh hai số chính là so sánh từ trái sang phải, và **vị trí khác nhau đầu tiên quyết định tất cả**.
- **Quan sát 2 (số dương):** muốn số lớn. Đi từ trái sang, nếu chữ số hiện tại `≥ x` thì giữ nó lại ở vị trí này tốt hơn (hoặc bằng) đặt `x` vào. Gặp chữ số đầu tiên `< x`, đặt `x` trước nó làm vị trí đó tăng lên, và không lựa chọn nào về sau thắng được điều này. Không gặp thì đặt `x` ở cuối.
- **Quan sát 3 (số âm):** số âm lớn nhất khi **giá trị tuyệt đối nhỏ nhất**. Lật ngược điều kiện: bỏ qua các chữ số `≤ x`, chèn trước chữ số đầu tiên `> x`.
- Đây là kiểu **tham lam theo thứ tự từ điển**: quyết định đúng ở vị trí sớm nhất, phần sau không thể bù lại.

### Kiến thức cần có trước

- So sánh hai chuỗi số cùng độ dài theo thứ tự từ điển.
- Tư duy tham lam: chứng minh rằng lựa chọn sớm nhất có lợi là tối ưu.
- So sánh ký tự chữ số trực tiếp (`'7' > '3'`) mà không cần đổi sang số.

### Ý tưởng và sơ đồ

Hai trường hợp đối xứng nhau:

```mermaid
flowchart TD
    S["Bắt đầu"] --> Q{"n[0] = '-'?"}
    Q -- "Không (số dương)" --> P["i = 0<br/>tiến khi n[i] ≥ x"]
    Q -- "Có (số âm)" --> N["i = 1<br/>tiến khi n[i] ≤ x"]
    P --> R(["Trả về n[:i] + x + n[i:]"])
    N --> R
```

Ví dụ số âm `n = "-13"`, `x = 2`:

```mermaid
flowchart LR
    A["i = 1: '1' ≤ '2'<br/>đi tiếp"] --> B["i = 2: '3' > '2'<br/>dừng"]
    B --> C(["Kết quả '-123'"])
```

Kiểm tra lại: các ứng viên là `-213`, `-123`, `-132`; lớn nhất là `-123`.

Khi gặp chữ số **bằng** `x`, chèn trước hay sau đều cho cùng một chuỗi, nên cứ đi qua cho đơn giản.

### Các bước giải

1. Nếu `n` bắt đầu bằng `-`: bắt đầu `i = 1`, tăng `i` khi `n[i] <= x`.
2. Ngược lại: bắt đầu `i = 0`, tăng `i` khi `n[i] >= x`.
3. Trả về `n[:i] + x + n[i:]`.

### Độ phức tạp

- **Thời gian:** O(n): một lần quét và một lần ghép chuỗi.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Muốn số lớn nhất/nhỏ nhất bằng cách chèn hoặc xoá chữ số: hãy nghĩ **"vị trí khác nhau đầu tiên quyết định"**.
- Với số âm, bài toán "lớn nhất" trở thành "giá trị tuyệt đối nhỏ nhất": lật dấu so sánh.
- Đừng chuyển chuỗi dài sang số: dễ tràn và không cần thiết.

### Bài nâng cao gợi ý

- [1323. Maximum 69 Number](05-toan-va-bit.md#p1323): cùng tư duy "sửa chữ số sớm nhất có lợi", bản dễ hơn.
- [670. Maximum Swap](05-toan-va-bit.md#p0670): tối đa hoá số bằng một lần đổi chỗ, vẫn dựa trên vị trí sớm nhất.
- [402. Remove K Digits](07-ngan-xep.md#p0402): xoá k chữ số để số nhỏ nhất, tham lam với ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](#p0420) (Greedy, String)

---

## <a id="p1903"></a>1903. Largest Odd Number in String

**Độ khó:** Dễ · **Tag:** Math, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-odd-number-in-string/) · [Lời giải 4 ngôn ngữ](../../easy/1903-largest-odd-number-in-string/)

### Bài toán hỏi gì

Cho một số nguyên rất lớn viết dưới dạng chuỗi chữ số (không có số 0 ở đầu). Tìm số lẻ lớn nhất là một **chuỗi con liên tiếp** của nó và trả về dưới dạng chuỗi; nếu không có, trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi chuỗi con, giữ lại chuỗi biểu diễn số lẻ, so sánh để lấy số lớn nhất. Có O(n²) chuỗi con, mỗi lần so sánh lại tốn O(n): quá chậm khi chuỗi dài 10^5 ký tự. Chuyển sang kiểu số nguyên cũng không được vì số quá lớn.
- **Câu hỏi mở khóa 1:** khi nào một số là số lẻ? Chỉ phụ thuộc **chữ số cuối cùng**. Phần đầu không ảnh hưởng tới tính chẵn lẻ.
- **Câu hỏi mở khóa 2:** giữa hai số không có số 0 ở đầu, số nào lớn hơn? Số **dài hơn** luôn lớn hơn. Chuỗi con bắt đầu từ vị trí 0 không có số 0 ở đầu (vì chuỗi gốc không có), và với một vị trí kết thúc cố định, bắt đầu từ 0 cho chuỗi dài nhất.
- Ghép lại: ta muốn chuỗi con dài nhất, bắt đầu ở 0 và kết thúc ở một chữ số lẻ. Vậy chỉ cần tìm **chữ số lẻ ở xa nhất bên phải**. Đây là một lựa chọn tham lam: kết thúc càng xa thì số càng lớn.

### Kiến thức cần có trước

- Tính chẵn lẻ của số nguyên được quyết định bởi chữ số hàng đơn vị.
- So sánh số lớn dưới dạng chuỗi: so sánh độ dài trước, rồi mới so từng chữ số.
- Cắt chuỗi con (`slice`, `Substring`).

### Ý tưởng và sơ đồ

Ví dụ `num = "35427"`: chữ số cuối 7 đã lẻ, nên cả chuỗi là đáp án. Với `num = "135792"`, chữ số cuối 2 chẵn, lùi một bước gặp 9 lẻ:

```mermaid
flowchart LR
    A["i = 5: '2' chẵn"] --> B["i = 4: '9' lẻ"]
    B --> R(["Trả về num[0..4] = '13579'"])
```

Quy trình tổng quát:

```mermaid
flowchart TD
    S["i = n − 1"] --> Q{"i ≥ 0?"}
    Q -- "Không" --> E(["Trả về chuỗi rỗng"])
    Q -- "Có" --> O{"num[i] là chữ số lẻ?"}
    O -- "Có" --> R(["Trả về num[0..i]"])
    O -- "Không" --> D["i = i − 1"] --> Q
```

### Các bước giải

1. Duyệt chỉ số `i` từ cuối chuỗi về đầu.
2. Nếu `num[i]` là chữ số lẻ, trả về tiền tố `num[0..i]`.
3. Hết vòng lặp mà không gặp chữ số lẻ thì trả về `""`.

### Độ phức tạp

- **Thời gian:** O(n) cho một lượt quét (cộng O(n) để tạo chuỗi kết quả).
- **Bộ nhớ:** O(1) ngoài chuỗi trả về.

### Sau bài này bạn nên biết

- Trước khi duyệt mọi khả năng, hãy hỏi **tính chất nào thực sự quyết định** điều kiện (ở đây: chữ số cuối quyết định tính lẻ).
- Với số lớn ở dạng chuỗi, **độ dài** là tiêu chí so sánh đầu tiên; đừng ép kiểu sang số nguyên kẻo tràn số.
- Mẫu "quét từ phải sang" hữu ích khi đáp án là một tiền tố có điểm kết thúc tốt nhất.

### Bài nâng cao gợi ý

- [2264. Largest 3-Same-Digit Number in String](#p2264): cũng tìm chuỗi con số lớn nhất thỏa điều kiện, luyện so sánh chuỗi số.
- [1323. Maximum 69 Number](05-toan-va-bit.md#p1323): tham lam trên chữ số, thay đổi chữ số có trọng số cao nhất.
- [402. Remove K Digits](07-ngan-xep.md#p0402): nâng cao hơn, dùng ngăn xếp đơn điệu để tạo số nhỏ nhất từ các chữ số.

### Bài liên quan (cùng tag)

- [1247. Minimum Swaps to Make Strings Equal](#p1247) (Greedy, Math, String)
- [1927. Sum Game](11-tham-lam.md#p1927) (Greedy, Math, String)
- [2038. Remove Colored Pieces if Both Neighbors are the Same Color](#p2038) (Greedy, Math, String)
- [2842. Count K-Subsequences of a String With Maximum Beauty](11-tham-lam.md#p2842) (Greedy, Math, String)
- [2844. Minimum Operations to Make a Special Number](10-quy-hoach-dong.md#p2844) (Greedy, Math, String)
- [2864. Maximum Odd Binary Number](05-toan-va-bit.md#p2864) (Greedy, Math, String)

---

## <a id="p1904"></a>1904. The Number of Full Rounds You Have Played

**Độ khó:** Trung bình · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/) · [Lời giải 4 ngôn ngữ](../../medium/1904-the-number-of-full-rounds-you-have-played/)

### Bài toán hỏi gì

Một trò chơi trực tuyến mở một ván mới mỗi 15 phút theo đồng hồ (phút `:00`, `:15`, `:30`, `:45`). Cho giờ đăng nhập và giờ đăng xuất dạng `"HH:MM"`, đếm số ván **trọn vẹn** người chơi tham gia được. Nếu giờ đăng xuất sớm hơn giờ đăng nhập thì phiên chơi kéo qua nửa đêm.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng phút hoặc duyệt từng mốc 15 phút trong ngày (96 mốc) và kiểm tra mốc nào nằm trọn trong phiên. Làm được, nhưng dễ sai ở các trường hợp qua nửa đêm.
- **Bước chuẩn hóa:** đổi giờ ra **số phút kể từ nửa đêm**. Nếu giờ đăng xuất nhỏ hơn giờ đăng nhập, cộng thêm 24 · 60 = 1440 phút. Từ đây mọi thứ là đoạn số `[start, finish]` trên một trục thẳng.
- **Câu hỏi mở khóa:** một ván trọn vẹn cần gì? Mốc bắt đầu ván phải **≥ start** và mốc kết thúc ván (mốc kế tiếp) phải **≤ finish**. Vậy:
  - làm tròn `start` **lên** bội số của 15 gần nhất: mốc đầu tiên có thể bắt đầu;
  - làm tròn `finish` **xuống** bội số của 15: mốc cuối cùng có thể kết thúc.
- Số ván = số khoảng 15 phút giữa hai mốc đó. Khi phiên chơi nằm gọn trong một ván, hai mốc "vượt qua nhau" cho hiệu âm, nên lấy `max(0, …)`.

### Kiến thức cần có trước

- Đổi giờ:phút sang phút: `h · 60 + m`.
- Làm tròn lên bằng phép chia nguyên: `ceil(a / b) = (a + b − 1) / b` với số không âm.
- Xử lý khoảng thời gian vòng qua nửa đêm bằng cách cộng thêm một ngày.

### Ý tưởng và sơ đồ

Ví dụ đăng nhập `09:31`, đăng xuất `10:14`: start = 571, finish = 614.

```mermaid
flowchart LR
    A["start = 571<br/>làm tròn lên: mốc 39 (09:45)"] --> B["finish = 614<br/>làm tròn xuống: mốc 40 (10:00)"]
    B --> R(["40 − 39 = 1 ván"])
```

Trường hợp qua nửa đêm và trường hợp phiên quá ngắn:

```mermaid
flowchart TD
    S["Đổi login, logout ra phút"] --> Q{"finish < start?"}
    Q -- "Có (qua nửa đêm)" --> P["finish += 1440"]
    Q -- "Không" --> C["first = ceil(start / 15)<br/>last = floor(finish / 15)"]
    P --> C
    C --> M{"last ≥ first?"}
    M -- "Có" --> R1(["last − first"])
    M -- "Không (phiên nằm trong một ván)" --> R0(["0"])
```

Ví dụ `21:30` đến `03:00`: start = 1290, finish = 180 + 1440 = 1620; first = 86, last = 108, đáp án 22.

### Các bước giải

1. Tính `start` và `finish` theo phút.
2. Nếu `finish < start` thì `finish += 1440`.
3. `first = (start + 14) // 15`, `last = finish // 15`.
4. Trả về `max(0, last − first)`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài thời gian nên **chuẩn hóa về một đơn vị** (phút, giây) trước khi suy nghĩ.
- Khoảng vòng qua nửa đêm: cộng thêm một chu kỳ (1440 phút) để "duỗi thẳng" vòng tròn thành đoạn thẳng.
- Đếm số mốc nằm trọn trong đoạn: làm tròn đầu lên, cuối xuống. Đừng quên kẹp về 0 khi hai mốc vượt nhau (ví dụ `00:01` đến `00:14`).

### Bài nâng cao gợi ý

- [539. Minimum Time Difference](05-toan-va-bit.md#p0539): cũng chuẩn hóa giờ ra phút và xử lý vòng qua nửa đêm.
- [2224. Minimum Number of Operations to Convert Time](11-tham-lam.md#p2224): làm việc với chênh lệch phút và các bước nhảy cố định.
- [1736. Latest Time by Replacing Hidden Digits](#p1736): luyện xử lý chuỗi giờ `"HH:MM"` và ràng buộc của từng chữ số.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](#p0043) (Math, String)
- [67. Add Binary](#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Math, String)
- [168. Excel Sheet Column Title](05-toan-va-bit.md#p0168) (Math, String)

---

## <a id="p1945"></a>1945. Sum of Digits of String After Convert

**Độ khó:** Dễ · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-digits-of-string-after-convert/) · [Lời giải 4 ngôn ngữ](../../easy/1945-sum-of-digits-of-string-after-convert/)

### Bài toán hỏi gì

Đổi mỗi chữ cái trong chuỗi thành số thứ tự của nó trong bảng chữ cái (a = 1, ..., z = 26) rồi ghép lại thành một dãy chữ số dài. Sau đó lặp `k` lần thao tác "thay số hiện tại bằng tổng các chữ số của nó" và trả về kết quả.

### Cách nghĩ

- **Ngây thơ:** dựng chuỗi chữ số thật, rồi mỗi lần biến đổi cộng các chữ số lại. Đúng, và với chuỗi tối đa 100 ký tự thì vẫn chạy được.
- **Nhưng đừng chuyển chuỗi ghép thành số nguyên:** chuỗi có thể dài tới 200 chữ số, vượt xa mọi kiểu số nguyên thông thường. Đây là cái bẫy dễ dính nhất.
- **Quan sát gọn hơn:** lần biến đổi đầu tiên chỉ cần **các chữ số** của từng số thứ tự. Một chữ cái có số thứ tự `v` (1..26) đóng góp đúng `v / 10 + v % 10`. Vậy ta làm luôn lần biến đổi thứ nhất trong lúc duyệt chuỗi, không cần dựng chuỗi dài.
- Sau lần đầu, tổng nhỏ (tối đa 100 · 10 = 1000), các lần còn lại là phép cộng chữ số trên số nguyên bình thường.
- Khi tổng đã còn một chữ số thì các lần sau không đổi gì nữa; vòng lặp vẫn đúng mà không cần xử lý riêng.

### Kiến thức cần có trước

- Lấy chữ số bằng `% 10` và `/ 10`.
- Mã ký tự: `ch - 'a' + 1`.
- Bài cộng chữ số lặp lại: [258. Add Digits](05-toan-va-bit.md#p0258).

### Ý tưởng và sơ đồ

Vết chạy với `s = "zbax"`, `k = 2`: số thứ tự là `26, 2, 1, 24`.

```mermaid
flowchart LR
    A["z=26 → 2+6 = 8"] --> B["b=2 → 2"]
    B --> C["a=1 → 1"]
    C --> D["x=24 → 2+4 = 6"]
    D --> T1["Lần 1: 8+2+1+6 = 17"]
    T1 --> T2["Lần 2: 1+7 = 8"]
    T2 --> R(["Kết quả 8"])
```

So với cách ngây thơ: chuỗi ghép là `"262124"`, tổng chữ số cũng là 17. Hai cách cho cùng kết quả nhưng cách gộp không cần lưu chuỗi trung gian.

```mermaid
flowchart TD
    S["total = tổng chữ số của từng số thứ tự"] --> L{"Còn lượt biến đổi?<br/>(đã làm 1 trên k)"}
    L -- "Còn" --> D["total = tổng chữ số của total"] --> L
    L -- "Hết" --> R(["Trả về total"])
```

### Các bước giải

1. Với mỗi chữ cái, tính `v = vị trí`, cộng `v / 10 + v % 10` vào `total` (đây là lần biến đổi 1).
2. Lặp `k - 1` lần: thay `total` bằng tổng chữ số thập phân của nó.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n + k · log total), thực tế là O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc kỹ kích thước trung gian: một "số" ghép từ chuỗi có thể tràn mọi kiểu nguyên.
- Gộp bước đầu của mô phỏng vào bước dựng dữ liệu để bỏ cấu trúc trung gian.
- Tổng chữ số giảm rất nhanh: sau vài lần đã còn một chữ số (liên hệ với căn số học trong [258. Add Digits](05-toan-va-bit.md#p0258)).

### Bài nâng cao gợi ý

- [258. Add Digits](05-toan-va-bit.md#p0258): lặp cộng chữ số tới khi còn một chữ số, có công thức O(1).
- [1629. Slowest Key](#p1629): một bài mô phỏng chuỗi dễ khác để luyện tay.
- [2243. Calculate Digit Sum of a String](#p2243): mô phỏng cộng chữ số theo nhóm, khó hơn một chút.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Simulation, String)
- [67. Add Binary](#p0067) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Simulation, String)
- [415. Add Strings](#p0415) (Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Simulation, String)

---

## <a id="p1946"></a>1946. Largest Number After Mutating Substring

**Độ khó:** Trung bình · **Tag:** Array, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-number-after-mutating-substring/) · [Lời giải 4 ngôn ngữ](../../medium/1946-largest-number-after-mutating-substring/)

### Bài toán hỏi gì

Cho một chuỗi chữ số và bảng `change` ánh xạ mỗi chữ số 0-9 sang một chữ số thay thế. Được chọn **một đoạn liên tiếp** (hoặc không chọn gì) và thay mọi chữ số trong đoạn theo bảng. Trả về số lớn nhất có thể thu được, dưới dạng chuỗi cùng độ dài.

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[i, j]`, biến đổi và so sánh: O(n³) hoặc O(n²) nếu khéo, quá chậm với 10^5 chữ số.
- **Hai số cùng độ dài so sánh ở chữ số khác nhau đầu tiên.** Vậy cải thiện ở vị trí càng sớm càng có giá trị, hơn hẳn mọi cải thiện về sau.
- **Bắt đầu ở đâu?** Tại vị trí đầu tiên mà `change[d] > d`. Bắt đầu sớm hơn thì các chữ số trước đó hoặc giữ nguyên (vô ích) hoặc bị giảm (hại); bắt đầu muộn hơn thì bỏ lỡ cải thiện sớm nhất.
- **Kết thúc ở đâu?** Tiếp tục khi `change[d] >= d`. Trường hợp bằng nhau không thay đổi gì nhưng **giữ cho đoạn còn mở** để tận dụng các cải thiện phía sau. Dừng ngay tại chữ số đầu tiên mà `change[d] < d`, vì đưa nó vào sẽ làm số nhỏ đi ở vị trí đó, và đoạn phải liên tiếp nên không thể "nhảy qua".
- Đây là **tham lam** đúng vì mỗi quyết định được bảo đảm bởi thứ tự từ điển: không có lựa chọn nào khác thắng ở vị trí khác nhau đầu tiên.

### Kiến thức cần có trước

- So sánh số dạng chuỗi cùng độ dài theo thứ tự từ điển.
- Tư duy tham lam "ưu tiên vị trí cao nhất", giống [670. Maximum Swap](05-toan-va-bit.md#p0670).
- Xử lý chuỗi như mảng ký tự có thể sửa.

### Ý tưởng và sơ đồ

Máy trạng thái của lượt quét duy nhất:

```mermaid
stateDiagram-v2
    [*] --> ChuaBatDau
    ChuaBatDau --> ChuaBatDau: change[d] <= d, giữ nguyên
    ChuaBatDau --> DangDoi: change[d] > d, thay
    DangDoi --> DangDoi: change[d] >= d, thay
    DangDoi --> DaXong: change[d] < d, dừng
    DaXong --> [*]
```

Vết chạy với `num = "12321"`, `change[1] = 2, change[2] = 2, change[3] = 3`:

```mermaid
flowchart LR
    A["'1' → 2 > 1<br/>bắt đầu, thay"] --> B["'2' → 2 = 2<br/>giữ đoạn mở"]
    B --> C["'3' → 3 = 3<br/>giữ đoạn mở"]
    C --> D["'2' → 2 = 2<br/>giữ đoạn mở"]
    D --> E["'1' → 2 > 1<br/>thay"]
    E --> R(["'22322'"])
```

Nếu dừng ngay khi gặp `change[d] == d`, ta chỉ được `"22321"`, nhỏ hơn. Điều này cho thấy vì sao điều kiện tiếp tục là `>=` chứ không phải `>`.

### Các bước giải

1. Đặt `i = 0`; bỏ qua mọi vị trí có `change[d] <= d`.
2. Từ vị trí đầu tiên có `change[d] > d`, thay chữ số bằng `change[d]` trong khi `change[d] >= d`.
3. Dừng khi gặp `change[d] < d` hoặc hết chuỗi; trả về chuỗi đã sửa.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chữ số được xét một lần.
- **Bộ nhớ:** O(n) cho bản sao có thể sửa của chuỗi.

### Sau bài này bạn nên biết

- Với bài "làm số lớn nhất/nhỏ nhất", hãy nghĩ theo **vị trí khác nhau đầu tiên**.
- Phân biệt `>` và `>=` ở hai đầu đoạn: điều kiện **bắt đầu** cần cải thiện thật sự, điều kiện **tiếp tục** chỉ cần không làm hại.
- Ràng buộc "đoạn liên tiếp" là lý do phải dừng hẳn ở chữ số đầu tiên bị giảm.
- Có thể dừng vòng lặp sớm; phần sau giữ nguyên.

### Bài nâng cao gợi ý

- [670. Maximum Swap](05-toan-va-bit.md#p0670): một lần hoán đổi để được số lớn nhất, cùng tư duy ưu tiên chữ số cao.
- [402. Remove K Digits](07-ngan-xep.md#p0402): xóa chữ số để được số nhỏ nhất, tham lam với ngăn xếp đơn điệu.
- [1053. Previous Permutation With One Swap](11-tham-lam.md#p1053): tham lam theo vị trí để được hoán vị liền trước.
- [2259. Remove Digit From Number to Maximize Result](#p2259): xóa một chữ số để được số lớn nhất.

### Bài liên quan (cùng tag)

- [179. Largest Number](11-tham-lam.md#p0179) (Array, Greedy, String)
- [942. DI String Match](02-hai-con-tro.md#p0942) (Array, Greedy, String)
- [955. Delete Columns to Make Sorted II](#p0955) (Array, Greedy, String)
- [1578. Minimum Time to Make Rope Colorful](11-tham-lam.md#p1578) (Array, Greedy, String)
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131) (Array, Greedy, String)
- [2573. Find the String with LCP](#p2573) (Array, Greedy, String)

---

## <a id="p1957"></a>1957. Delete Characters to Make Fancy String

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-characters-to-make-fancy-string/) · [Lời giải 4 ngôn ngữ](../../easy/1957-delete-characters-to-make-fancy-string/)

### Bài toán hỏi gì

Xóa ít ký tự nhất có thể khỏi một chuỗi sao cho **không có ba ký tự giống nhau đứng liền nhau**, rồi trả về chuỗi kết quả.

### Cách nghĩ

- **Ngây thơ:** lặp lại việc tìm một bộ ba giống nhau và xóa một ký tự, cho tới khi hết. Mỗi lần xóa trên chuỗi tốn O(n), tổng có thể O(n²).
- **Câu hỏi mở khóa:** việc xóa ở một **khối ký tự giống nhau** có ảnh hưởng tới khối khác không? Không. Một khối `m` ký tự giống nhau bắt buộc phải xóa ít nhất `m - 2` ký tự, và giữ lại đúng hai ký tự là đủ. Các khối độc lập với nhau.
- Vậy chỉ cần dựng chuỗi kết quả từ trái sang phải: một ký tự bị bỏ **khi và chỉ khi** hai ký tự cuối cùng đã giữ đều bằng nó.
- Ở bài này, so `s[i]` với hai ký tự đứng ngay trước trong chuỗi gốc cũng cho kết quả đúng. Nhưng thói quen tốt hơn là so với **đuôi của chuỗi kết quả**: mẫu này vẫn đúng ở những bài mà việc xóa làm các ký tự vốn xa nhau trở nên kề nhau.

### Kiến thức cần có trước

- Duyệt chuỗi một lượt.
- Dựng chuỗi hiệu quả: danh sách rồi `join` (Python, JS/TS) hoặc `StringBuilder` (C#), tránh nối chuỗi trong vòng lặp.

### Ý tưởng và sơ đồ

Lần theo `"aaabaaaa"`:

```mermaid
flowchart LR
    A["a: giữ<br/>'a'"] --> B["a: giữ<br/>'aa'"]
    B --> C["a: 2 ký tự cuối là 'aa'<br/>bỏ"]
    C --> D["b: giữ<br/>'aab'"]
    D --> E["a, a: giữ<br/>'aabaa'"]
    E --> F["a, a: bỏ cả hai"]
    F --> R(["'aabaa'"])
```

Quyết định cho mỗi ký tự:

```mermaid
flowchart TD
    X["Đọc ký tự ch"] --> Q{"Kết quả có ≥ 2 ký tự<br/>và hai ký tự cuối đều là ch?"}
    Q -- "Có" --> SKIP["Bỏ ch"]
    Q -- "Không" --> KEEP["Thêm ch vào kết quả"]
    SKIP --> X
    KEEP --> X
```

### Các bước giải

1. Tạo bộ đệm rỗng cho kết quả.
2. Với mỗi ký tự `ch`: nếu bộ đệm kết thúc bằng `ch, ch` thì bỏ qua, ngược lại thêm vào.
3. Trả về bộ đệm dưới dạng chuỗi.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Bài "xóa để không còn mẫu xấu" thường giải bằng cách **dựng kết quả và so với phần đuôi của kết quả**, giống cách dùng ngăn xếp.
- Khi các khối độc lập, tham lam theo từng khối là tối ưu.
- Đừng xóa trực tiếp trên chuỗi trong vòng lặp: chuỗi bất biến, mỗi lần xóa là một bản sao mới.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): so với đuôi kết quả bằng ngăn xếp, nhưng xóa có thể lan dây chuyền.
- [1209. Remove All Adjacent Duplicates in String II](07-ngan-xep.md#p1209): tổng quát hóa với `k` ký tự giống nhau, ngăn xếp lưu cặp (ký tự, số lần).
- [1446. Consecutive Characters](#p1446): đo độ dài khối ký tự giống nhau dài nhất.
- [1576. Replace All ?'s to Avoid Consecutive Repeating Characters](#p1576): tham lam theo ký tự đứng trước và sau để tránh lặp kề nhau.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p1960"></a>1960. Maximum Product of the Length of Two Palindromic Substrings

**Độ khó:** Khó · **Tag:** Two Pointers, String, Rolling Hash, Hash Function, Manacher, Palindromic Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-substrings/) · [Lời giải 4 ngôn ngữ](../../hard/1960-maximum-product-of-the-length-of-two-palindromic-substrings/)

### Bài toán hỏi gì

Chọn hai chuỗi con **không chồng lên nhau** của `s`, cả hai đều là palindrome có **độ dài lẻ**. Tìm tích độ dài lớn nhất có thể của hai chuỗi con đó.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi palindrome lẻ (O(n²) cặp đầu cuối) rồi ghép từng cặp không chồng nhau: O(n⁴) hoặc tệ hơn. Ngay cả "mở rộng từ tâm" cũng tốn O(n²), quá chậm với `n = 10^5`.
- **Câu hỏi mở khóa 1:** hai chuỗi con không chồng nhau thì luôn có một **điểm cắt** `i` tách chúng: chuỗi thứ nhất nằm trong `s[0..i]`, chuỗi thứ hai nằm trong `s[i+1..]`. Vậy nếu biết
  - `pre[i]`: palindrome lẻ dài nhất nằm trọn trong `s[0..i]`,
  - `suf[i]`: palindrome lẻ dài nhất nằm trọn trong `s[i..n-1]`,
  thì đáp án là `max pre[i] · suf[i + 1]`. Bài toán "chọn cặp" biến thành "tiền tố tốt nhất × hậu tố tốt nhất".
- **Câu hỏi mở khóa 2:** làm sao tính `pre` trong O(n)? Cần biết palindrome lẻ dài nhất tại **mọi tâm**: đó chính là **thuật toán Manacher**, cho bán kính `rad[c]` của mọi tâm trong thời gian tuyến tính.
- **Câu hỏi mở khóa 3:** từ `rad` sang `pre` thế nào? Palindrome dài nhất tại tâm `c` kết thúc ở `c + rad[c] - 1`. Nhưng tại vị trí `e` có thể kết thúc một palindrome ngắn hơn của tâm khác. Nhận xét: palindrome dài `L` kết thúc ở `i + 1` khi **cắt bớt hai đầu** sẽ thành palindrome dài `L - 2` kết thúc ở `i`, cùng tâm. Vậy quét từ phải sang trái với `pre[i] = max(pre[i], pre[i + 1] - 2)` là đủ để lan truyền, rồi lấy max tiền tố.
- Chỉ xét độ dài lẻ là chi tiết giúp Manacher đơn giản: không cần chèn ký tự phân cách.

### Kiến thức cần có trước

- Palindrome và kỹ thuật mở rộng từ tâm: [5. Longest Palindromic Substring](#p0005).
- Thuật toán Manacher (bán kính palindrome lẻ tại mọi tâm, tận dụng đối xứng trong "hộp" palindrome xa nhất bên phải).
- Mẫu "tốt nhất bên trái × tốt nhất bên phải" với mảng tiền tố và hậu tố.

### Ý tưởng và sơ đồ

Toàn bộ quy trình:

```mermaid
flowchart TD
    S["Chuỗi s"] --> M["Manacher: rad[c] cho mọi tâm c"]
    M --> P1["Ghi 2·rad[c]-1 tại đầu phải c+rad[c]-1"]
    M --> S1["Ghi 2·rad[c]-1 tại đầu trái c-rad[c]+1"]
    P1 --> P2["Quét phải → trái: pre[i] = max(pre[i], pre[i+1]-2)"]
    P2 --> P3["Max tiền tố trái → phải"]
    S1 --> S2["Quét trái → phải: suf[i] = max(suf[i], suf[i-1]-2)"]
    S2 --> S3["Max hậu tố phải → trái"]
    P3 --> A(["Đáp án = max pre[i] · suf[i+1]"])
    S3 --> A
```

Lần theo `s = "ababbb"` (chỉ số 0..5). Manacher cho `rad = [1, 2, 2, 1, 2, 1]`: tâm 1 có `"aba"`, tâm 2 có `"bab"`, tâm 4 có `"bbb"`.

```mermaid
flowchart LR
    A["pre = [1, 1, 3, 3, 3, 3]<br/>'aba' xong ở chỉ số 2"] --> C{"Điểm cắt i = 2"}
    B["suf = [3, 3, 3, 3, 1, 1]<br/>'bbb' bắt đầu ở chỉ số 3"] --> C
    C --> R(["pre[2] · suf[3] = 3 · 3 = 9"])
```

Vì sao trừ 2 là đúng? `"bab"` kết thúc ở chỉ số 3 với tâm 2; cắt hai đầu được `"a"` kết thúc ở chỉ số 2, cùng tâm. Quét lùi lan truyền thông tin này mà không cần duyệt lại từng tâm.

### Các bước giải

1. Chạy Manacher cho palindrome lẻ, được `rad[c]` với mọi `c`.
2. Dựng `pre`: ghi tại đầu phải, quét phải sang trái với `-2`, rồi lấy max tiền tố.
3. Dựng `suf`: ghi tại đầu trái, quét trái sang phải với `-2`, rồi lấy max hậu tố.
4. Trả về `max pre[i] · suf[i + 1]` với `i` từ 0 tới `n - 2`.

### Độ phức tạp

- **Thời gian:** O(n): Manacher tuyến tính vì biên phải `r` chỉ tăng, các bước còn lại là vài lượt quét.
- **Bộ nhớ:** O(n) cho `rad`, `pre`, `suf`.

### Sau bài này bạn nên biết

- Bài "chọn hai thứ không chồng nhau" thường quy về **điểm cắt** cộng mảng "tốt nhất bên trái" và "tốt nhất bên phải".
- Manacher là công cụ tiêu chuẩn khi cần thông tin palindrome tại **mọi tâm** trong O(n).
- Mẹo `pre[i + 1] - 2`: palindrome bị cắt hai đầu vẫn là palindrome cùng tâm. Nhờ vậy chỉ cần ghi palindrome dài nhất của mỗi tâm.
- Tích có thể vượt `2^31` (ví dụ `49999 · 50001`), cần `long` trong C#.

### Bài nâng cao gợi ý

- [5. Longest Palindromic Substring](#p0005): palindrome con dài nhất; nền tảng cho mở rộng từ tâm và Manacher.
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647): đếm mọi palindrome con, giải O(n) bằng tổng các bán kính Manacher.
- [214. Shortest Palindrome](#p0214): palindrome tiền tố dài nhất, giải bằng KMP hoặc Manacher.
- [1745. Palindrome Partitioning IV](10-quy-hoach-dong.md#p1745): chia chuỗi thành ba palindrome, cũng dựa vào thông tin palindrome theo tiền tố và hậu tố.

### Bài liên quan (cùng tag)

- [214. Shortest Palindrome](#p0214) (Hash Function, Manacher, Rolling Hash, String)
- [1147. Longest Chunked Palindrome Decomposition](#p1147) (Hash Function, Rolling Hash, String, Two Pointers)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Hash Function, Rolling Hash, String, Two Pointers)
- [3008. Find Beautiful Indices in the Given Array II](#p3008) (Hash Function, Rolling Hash, String, Two Pointers)
- [5. Longest Palindromic Substring](#p0005) (Manacher, String, Two Pointers)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Function, Rolling Hash, String)

---

## <a id="p1961"></a>1961. Check If String Is a Prefix of Array

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/) · [Lời giải 4 ngôn ngữ](../../easy/1961-check-if-string-is-a-prefix-of-array/)

### Bài toán hỏi gì

Cho chuỗi `s` và danh sách từ `words`. Hỏi `s` có bằng đúng phép nối của **vài từ đầu tiên** trong danh sách hay không (ít nhất một từ, và chỉ dùng trọn từ).

### Cách nghĩ

- **Ngây thơ:** với mỗi `k`, nối `k` từ đầu rồi so với `s`. Mỗi lần nối lại từ đầu, tổng chi phí có thể O(n · tổng độ dài).
- **Cải tiến:** nối dần dần, so sánh sau mỗi bước, dừng khi độ dài vượt `s`. Đã tốt hơn nhưng vẫn tạo chuỗi tạm.
- **Câu hỏi mở khóa:** cần tạo chuỗi nối không? Không. Chỉ cần một **con trỏ `pos`** trên `s`: từ tiếp theo phải khớp đúng tại `pos`. Khớp thì dời `pos` qua từ đó.
- Ba cách kết thúc:
  - `pos` chạm đúng cuối `s`: trả về `true`.
  - Một từ không khớp tại `pos` (hoặc dài quá phần còn lại): trả về `false`, vì không thể "dùng một phần từ".
  - Hết từ mà `pos` chưa tới cuối: `false`.
- Đây là mẫu **hai con trỏ** đơn giản: một con trỏ trên danh sách từ, một con trỏ trên chuỗi.

### Kiến thức cần có trước

- So khớp chuỗi tại một vị trí: `startswith(w, pos)` trong Python, `startsWith(w, pos)` trong JS/TS, `string.CompareOrdinal` trong C#.
- Tư duy hai con trỏ.

### Ý tưởng và sơ đồ

Với `s = "iloveleetcode"` và `words = ["i", "love", "leetcode", "apples"]`:

```mermaid
flowchart LR
    A["pos = 0<br/>'i' khớp"] --> B["pos = 1<br/>'love' khớp"]
    B --> C["pos = 5<br/>'leetcode' khớp"]
    C --> D(["pos = 13 = len(s)<br/>true"])
```

Quyết định cho mỗi từ:

```mermaid
flowchart TD
    W["Lấy từ w tiếp theo"] --> Q{"s có chứa w<br/>bắt đầu tại pos?"}
    Q -- "Không" --> F(["false"])
    Q -- "Có" --> U["pos += len(w)"]
    U --> E{"pos == len(s)?"}
    E -- "Có" --> T(["true"])
    E -- "Không" --> M{"Còn từ?"}
    M -- "Có" --> W
    M -- "Không" --> F
```

### Các bước giải

1. Đặt `pos = 0`.
2. Với mỗi từ `w`: nếu `s` không chứa `w` bắt đầu tại `pos`, trả về `false`.
3. Tăng `pos` thêm `len(w)`; nếu `pos == len(s)`, trả về `true`.
4. Hết vòng lặp, trả về `false`.

### Độ phức tạp

- **Thời gian:** O(len(s)): mỗi ký tự được so khớp làm `pos` tiến lên, và ta dừng ngay khi dùng hết `s`.
- **Bộ nhớ:** O(1), không tạo chuỗi nối.

### Sau bài này bạn nên biết

- Tránh dựng chuỗi trung gian khi chỉ cần so sánh: một con trỏ vị trí là đủ.
- Chú ý trường hợp từ dài hơn phần còn lại của `s`: đó là "dùng một phần từ", phải trả về `false`.
- Kiểm tra `pos == len(s)` **ngay sau** mỗi từ, không phải sau vòng lặp, vì các từ sau không được phép ảnh hưởng.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](#p0028): tìm vị trí xuất hiện đầu tiên của chuỗi con, nền tảng của so khớp chuỗi.
- [392. Is Subsequence](02-hai-con-tro.md#p0392): hai con trỏ trên hai chuỗi, nhưng cho phép bỏ ký tự.
- [2255. Count Prefixes of a Given String](#p2255): kiểm tra từ nào là tiền tố của một chuỗi.
- [2185. Counting Words With a Given Prefix](#p2185): ngược lại, đếm từ có một tiền tố cho trước.

### Bài liên quan (cùng tag)

- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, String, Two Pointers)
- [524. Longest Word in Dictionary through Deleting](02-hai-con-tro.md#p0524) (Array, String, Two Pointers)
- [809. Expressive Words](02-hai-con-tro.md#p0809) (Array, String, Two Pointers)
- [821. Shortest Distance to a Character](02-hai-con-tro.md#p0821) (Array, String, Two Pointers)
- [942. DI String Match](02-hai-con-tro.md#p0942) (Array, String, Two Pointers)
- [1023. Camelcase Matching](02-hai-con-tro.md#p1023) (Array, String, Two Pointers)

---

## <a id="p1974"></a>1974. Minimum Time to Type Word Using Special Typewriter

**Độ khó:** Dễ · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-type-word-using-special-typewriter/) · [Lời giải 4 ngôn ngữ](../../easy/1974-minimum-time-to-type-word-using-special-typewriter/)

### Bài toán hỏi gì

26 chữ cái thường xếp thành một vòng tròn, có một con trỏ bắt đầu ở `a`. Mỗi giây ta được xoay con trỏ một bước (theo chiều nào cũng được) hoặc gõ chữ đang được trỏ. Tìm số giây ít nhất để gõ xong một từ.

### Cách nghĩ

- Các chữ phải gõ **theo đúng thứ tự**, và sau khi gõ một chữ, con trỏ luôn nằm đúng tại chữ đó. Vậy chặng di chuyển giữa hai chữ liên tiếp **không ảnh hưởng** tới các chặng khác.
- Khi các chặng độc lập, tối ưu từng chặng riêng lẻ là tối ưu toàn cục: đây là kiểu tham lam "không có gì để đánh đổi".
- Mỗi chặng: từ chữ `x` tới chữ `y` trên vòng 26, có hai cung: đi xuôi `d = |x - y|` bước hoặc đi ngược `26 - d` bước. Lấy `min(d, 26 - d)`.
- Cộng thêm 1 giây cho mỗi lần gõ, tức là cộng độ dài từ.

### Kiến thức cần có trước

- Mã ký tự: đổi chữ thành số `0..25`.
- Khoảng cách trên vòng tròn (số học modulo).

### Ý tưởng và sơ đồ

Gõ `"bza"`:

```mermaid
flowchart LR
    S(["Bắt đầu ở a"]) --> B["a → b: d = 1<br/>1 bước + 1 gõ = 2"]
    B --> Z["b → z: d = 24<br/>đi ngược 2 bước + 1 gõ = 3"]
    Z --> A["z → a: d = 25<br/>đi ngược 1 bước + 1 gõ = 2"]
    A --> R(["Tổng 7 giây"])
```

Khoảng cách vòng tròn giữa hai chữ:

```mermaid
flowchart TD
    I["Vị trí hiện tại cur, chữ cần gõ nxt"] --> D["d = |nxt - cur|"]
    D --> Q{"d ≤ 13?"}
    Q -- "Có" --> F["Đi xuôi d bước"]
    Q -- "Không" --> G["Đi ngược 26 - d bước"]
    F --> T["Cộng thêm 1 giây gõ<br/>cur = nxt"]
    G --> T
```

### Các bước giải

1. Đặt `cur = 0` (chữ `a`), `total = 0`.
2. Với mỗi chữ: `d = |chữ - cur|`, cộng `min(d, 26 - d) + 1` vào `total`, rồi đặt `cur` bằng chữ đó.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chữ xử lý O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Khoảng cách trên vòng tròn** độ dài `L`: `min(d, L - d)` với `d = |a - b|`. Gặp lại ở đồng hồ, bánh xe số, mảng vòng.
- Khi trạng thái sau mỗi bước là **cố định** (con trỏ luôn ở chữ vừa gõ), các bước tách rời nhau và tham lam từng bước là đúng.
- Khi trạng thái sau mỗi bước **có nhiều khả năng** (ví dụ một chữ xuất hiện nhiều lần trên vòng), tham lam không còn đủ, phải dùng quy hoạch động như [514. Freedom Trail](10-quy-hoach-dong.md#p0514).

### Bài nâng cao gợi ý

- [514. Freedom Trail](10-quy-hoach-dong.md#p0514): vòng chữ có ký tự lặp lại, phải chọn vị trí dừng bằng quy hoạch động.
- [752. Open the Lock](14-do-thi-bfs-dfs.md#p0752): bốn bánh xe số vòng tròn, tìm số bước ít nhất bằng BFS.
- [1652. Defuse the Bomb](01-mang-va-bang-bam.md#p1652): mảng vòng tròn, luyện cách đi chỉ số theo modulo.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](#p0420) (Greedy, String)

---

## <a id="p1977"></a>1977. Number of Ways to Separate Numbers

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-separate-numbers/) · [Lời giải 4 ngôn ngữ](../../hard/1977-number-of-ways-to-separate-numbers/)

### Bài toán hỏi gì

Một chuỗi chữ số được tạo bằng cách viết liền nhau một dãy số nguyên dương **không giảm**, mỗi số không có chữ số 0 ở đầu. Hãy đếm xem có bao nhiêu dãy như vậy có thể tạo ra chuỗi đã cho, modulo `10^9 + 7`.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách cắt chuỗi (2^(n−1) cách) rồi kiểm tra dãy có không giảm. Với n tới 3500 thì không thể.
- **Cắt có nhớ:** nếu biết số đầu tiên bắt đầu ở `i` và dài `l`, phần còn lại chỉ phụ thuộc vào **vị trí tiếp theo** `j = i + l` và **số vừa cắt** (để số sau không nhỏ hơn). Số vừa cắt được mô tả bởi `(i, l)`, nên trạng thái DP tự nhiên là theo cặp (vị trí, độ dài): O(n²) trạng thái.
- **So sánh số mà không chuyển đổi:** vì không có số 0 ở đầu, số **dài hơn** luôn **lớn hơn**. Vậy số tiếp theo dài hơn `l` luôn hợp lệ, số ngắn hơn luôn không hợp lệ, chỉ trường hợp **cùng độ dài** `l` cần so sánh từng chữ số.
- **Gộp tổng để mỗi trạng thái O(1):** định nghĩa `g[i][l]` = số cách tách hậu tố `num[i:]` khi số đầu tiên dài **ít nhất** `l`. Khi đó "mọi độ dài lớn hơn `l`" chỉ là một ô `g[j][l + 1]`, và `g[i][l] = count(i, l) + g[i][l + 1]` là tổng hậu tố theo độ dài.
- **So sánh hai đoạn cùng độ dài trong O(1):** nếu so trực tiếp thì tốn O(n), tổng thành O(n³). Thay vào đó dùng **LCP** (tiền tố chung dài nhất) của hai hậu tố `num[i:]` và `num[j:]`: `lcp[i][j] = lcp[i+1][j+1] + 1` nếu `num[i] = num[j]`. Đoạn trái ≤ đoạn phải khi `lcp ≥ l` (bằng nhau) hoặc chữ số khác nhau đầu tiên bên trái nhỏ hơn.

### Kiến thức cần có trước

- DP đếm cách cắt chuỗi, như [91. Decode Ways](10-quy-hoach-dong.md#p0091) (Decode Ways).
- Kỹ thuật tổng tiền tố / tổng hậu tố để gộp một tổng trượt thành một ô.
- Bảng LCP của hai hậu tố, cùng dạng với DP "đoạn con chung dài nhất" trong [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718).

### Ý tưởng và sơ đồ

Chuyển trạng thái của `g[i][l]`, với `j = i + l` là nơi số tiếp theo bắt đầu:

```mermaid
flowchart TD
    S["Số đầu = num[i : i+l]<br/>num[i] khác '0'"] --> Q1{"j = n?"}
    Q1 -- "Có" --> O1(["count = 1"])
    Q1 -- "Không" --> Q2{"Còn đủ l chữ số<br/>và num[i:j] ≤ num[j:j+l]?"}
    Q2 -- "Có" --> O2(["count = g[j][l]<br/>số sau dài ≥ l"])
    Q2 -- "Không" --> O3(["count = g[j][l+1]<br/>số sau phải dài > l"])
    O1 --> R["g[i][l] = count + g[i][l+1]"]
    O2 --> R
    O3 --> R
```

Ví dụ `num = "327"`: các cách hợp lệ là `327` và `3, 27`. Cách `3, 2, 7` hỏng vì 2 < 3; cách `32, 7` hỏng vì 7 < 32. Thứ tự tính các bảng:

```mermaid
flowchart LR
    A["i = n − 1 → 0<br/>(từ phải sang trái)"] --> B["Cập nhật hàng LCP<br/>lcp[j] = lcp[j+1] + 1<br/>nếu num[i] = num[j]"]
    B --> C["l = n − i → 1<br/>tính g[i][l] dùng g[j][·] đã có"]
    C --> D(["Đáp án g[0][1]"])
```

Hàng LCP chỉ cần một mảng: duyệt `j` **tăng dần** thì `lcp[j + 1]` vẫn còn giữ giá trị của hàng `i + 1` khi ta ghi đè `lcp[j]`.

### Các bước giải

1. Duyệt `i` từ `n − 1` về `0`; cập nhật `lcp[j]` cho mọi `j > i`.
2. Nếu `num[i] = '0'`, cả hàng `g[i]` bằng 0.
3. Ngược lại, với `l` từ `n − i` về `1`: tính `count(i, l)` như sơ đồ, rồi `g[i][l] = (count + g[i][l + 1]) mod M` (ô `l = n − i + 1` là lính canh bằng 0).
4. Trả về `g[0][1]`.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi cặp `(i, l)` và mỗi ô LCP tốn O(1); với n = 3500 là khoảng 12 triệu bước.
- **Bộ nhớ:** O(n²) cho bảng tam giác `g` (dùng mảng số nguyên 32-bit để tiết kiệm), O(n) cho LCP.

### Sau bài này bạn nên biết

- Khi DP có dạng "cộng mọi độ dài lớn hơn ...", hãy định nghĩa trạng thái là **"ít nhất l"** để biến tổng thành một ô.
- So sánh hai chuỗi số không có số 0 ở đầu: so độ dài trước, cùng độ dài thì so như chuỗi.
- Bảng LCP giúp so sánh hai đoạn con bất kỳ trong O(1) sau O(n²) tiền xử lý; với chuỗi dài hơn nữa có thể dùng hash hoặc suffix array.
- Bẫy: chữ số `'0'` không được bắt đầu số nào, kể cả số đầu tiên (`"094"` cho 0 cách).

### Bài nâng cao gợi ý

- [91. Decode Ways](10-quy-hoach-dong.md#p0091): bài cắt chuỗi đếm cách cơ bản, nên làm trước.
- [1416. Restore The Array](10-quy-hoach-dong.md#p1416): cắt chuỗi thành các số trong một giới hạn, cùng mẫu DP theo vị trí cắt.
- [2478. Number of Beautiful Partitions](10-quy-hoach-dong.md#p2478): đếm cách chia chuỗi có ràng buộc độ dài, cũng cần tổng tiền tố để tăng tốc.
- [1044. Longest Duplicate Substring](#p1044): so sánh đoạn con hiệu quả bằng hash và tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [903. Valid Permutations for DI Sequence](10-quy-hoach-dong.md#p0903) (Dynamic Programming, Prefix Sum, String)
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Dynamic Programming, Prefix Sum, String)
- [1871. Jump Game VII](10-quy-hoach-dong.md#p1871) (Dynamic Programming, Prefix Sum, String)
- [2209. Minimum White Tiles After Covering With Carpets](10-quy-hoach-dong.md#p2209) (Dynamic Programming, Prefix Sum, String)
- [2222. Number of Ways to Select Buildings](10-quy-hoach-dong.md#p2222) (Dynamic Programming, Prefix Sum, String)
- [2478. Number of Beautiful Partitions](10-quy-hoach-dong.md#p2478) (Dynamic Programming, Prefix Sum, String)

---

## <a id="p1980"></a>1980. Find Unique Binary String

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/find-unique-binary-string/) · [Lời giải 4 ngôn ngữ](../../medium/1980-find-unique-binary-string/)

### Bài toán hỏi gì

Cho `n` chuỗi nhị phân khác nhau, mỗi chuỗi dài đúng `n` ký tự. Hãy tạo một chuỗi nhị phân dài `n` không trùng với chuỗi nào trong danh sách. Có nhiều đáp án, trả về một đáp án bất kỳ.

### Cách nghĩ

- **Ngây thơ:** sinh lần lượt mọi chuỗi dài `n` (có `2^n` chuỗi) và dừng ở chuỗi đầu tiên không có trong tập. Thật ra chỉ có `n` chuỗi bị chiếm nên thử tối đa `n + 1` chuỗi là gặp chỗ trống: O(n²) với tập băm. Đã đủ tốt.
- **Câu hỏi mở khoá:** có thể **xây thẳng** đáp án mà không cần tìm kiếm không? Muốn khác chuỗi thứ `i`, chỉ cần khác nó ở **một** vị trí. Có `n` chuỗi và `n` vị trí, nên giao cho mỗi chuỗi một vị trí riêng: vị trí `i`.
- **Đường chéo Cantor:** bit thứ `i` của đáp án là bit ngược với `nums[i][i]`. Đáp án khác chuỗi 0 ở vị trí 0, khác chuỗi 1 ở vị trí 1, ... nên khác tất cả.
- Đây chính là lập luận Cantor dùng để chứng minh tập số thực không đếm được, thu nhỏ lại cho `n` chuỗi.

### Kiến thức cần có trước

- Duyệt chuỗi, truy cập ký tự theo chỉ số.
- Tập băm (hash set) nếu làm theo cách thử lần lượt.
- Ý tưởng "khác ở ít nhất một vị trí là đủ để khác nhau".

### Ý tưởng và sơ đồ

Ví dụ `nums = ["111", "011", "001"]`: lấy các ký tự trên đường chéo rồi lật.

```mermaid
flowchart LR
    A["nums[0] = 1 1 1<br/>vị trí 0: '1'"] -- "lật" --> X0["'0'"]
    B["nums[1] = 0 1 1<br/>vị trí 1: '1'"] -- "lật" --> X1["'0'"]
    C["nums[2] = 0 0 1<br/>vị trí 2: '1'"] -- "lật" --> X2["'0'"]
    X0 --> R(["Đáp án '000'"])
    X1 --> R
    X2 --> R
```

Vì sao đáp án khác mọi chuỗi:

```mermaid
flowchart TD
    Q["Chuỗi bất kỳ nums[i]"] --> P["So ở vị trí i"]
    P --> D["Đáp án[i] = lật của nums[i][i]"]
    D --> R(["Khác nhau ít nhất ở vị trí i"])
```

### Các bước giải

1. Với mỗi `i` từ `0` đến `n - 1`, lấy `nums[i][i]` và lật (`'0'` thành `'1'` và ngược lại).
2. Ghép các bit lại thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chuỗi chỉ đọc một ký tự.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- **Đếm trước khi tìm:** chỉ có `n` chuỗi bị chiếm trong `2^n` khả năng, nên chỗ trống rất nhiều; bài toán dễ hơn vẻ ngoài.
- **Lập luận đường chéo:** để tạo một đối tượng khác với `n` đối tượng cho trước, cho nó khác đối tượng thứ `i` ở "toạ độ" thứ `i`. Mẹo này cần số toạ độ ít nhất bằng số đối tượng.
- Cách thử `0..n` rồi đổi sang nhị phân có độ dài cố định cũng đúng; nhớ đệm số 0 ở đầu cho đủ `n` ký tự.
- Có nhiều đáp án đúng, nên kiểm thử phải kiểm tra tính chất (độ dài `n`, chỉ có `0`/`1`, không nằm trong danh sách).

### Bài nâng cao gợi ý

- [268. Missing Number](01-mang-va-bang-bam.md#p0268): tìm số còn thiếu trong `0..n`, cùng tinh thần "đếm ra chỗ trống".
- [41. First Missing Positive](01-mang-va-bang-bam.md#p0041): tìm số nguyên dương nhỏ nhất bị thiếu, khó hơn vì phải làm trong O(1) bộ nhớ.
- [89. Gray Code](05-toan-va-bit.md#p0089): sinh có hệ thống mọi chuỗi bit theo thứ tự Gray.
- [1238. Circular Permutation in Binary Representation](05-toan-va-bit.md#p1238): mở rộng Gray code với điểm bắt đầu tuỳ ý.

### Bài liên quan (cùng tag)

- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, Hash Table, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Backtracking, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Backtracking, Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Backtracking, Hash Table, String)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Backtracking, Hash Table)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, String)

---

## <a id="p1985"></a>1985. Find the Kth Largest Integer in the Array

**Độ khó:** Trung bình · **Tag:** Array, String, Divide and Conquer, Sorting, Heap (Priority Queue), Quickselect · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/) · [Lời giải 4 ngôn ngữ](../../medium/1985-find-the-kth-largest-integer-in-the-array/)

### Bài toán hỏi gì

Mảng chứa các số nguyên không âm được viết dưới dạng **chuỗi**, có thể dài tới 100 chữ số. Trả về chuỗi của số lớn thứ `k` (các giá trị trùng nhau được đếm riêng).

### Cách nghĩ

- **Ngây thơ:** đổi từng chuỗi sang số rồi sắp xếp. Số dài 100 chữ số vượt xa `long` 64-bit; dùng số lớn (BigInt) được nhưng tốn chi phí chuyển đổi.
- **Câu hỏi mở khóa:** có so sánh được hai số mà **không cần đổi** sang số không? Đề đảm bảo không có số 0 ở đầu, nên:
  - chuỗi **dài hơn** là số **lớn hơn**;
  - hai chuỗi **cùng độ dài** so sánh như số đúng bằng cách so sánh theo thứ tự từ điển.
- Có hàm so sánh rồi thì bài trở thành "tìm phần tử lớn thứ k", có ba lựa chọn quen thuộc: sắp xếp toàn bộ, heap kích thước `k`, hoặc quickselect. Lời giải trong repo chọn sắp xếp vì ngắn gọn và đủ nhanh.

### Kiến thức cần có trước

- Viết hàm so sánh tùy chỉnh cho sắp xếp (`key` trong Python, comparator trong JS/TS/C#).
- So sánh chuỗi theo thứ tự từ điển; trong C# nên dùng `string.CompareOrdinal` để tránh so sánh theo văn hóa.
- Bài tìm phần tử lớn thứ k: [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215).

### Ý tưởng và sơ đồ

Hàm so sánh "số dưới dạng chuỗi":

```mermaid
flowchart TD
    A["So sánh chuỗi a và b"] --> Q{"Độ dài khác nhau?"}
    Q -- "Có" --> L(["Chuỗi dài hơn là số lớn hơn"])
    Q -- "Không" --> T(["So sánh từ điển:<br/>chữ số khác nhau đầu tiên quyết định"])
```

Ví dụ `nums = ["2", "21", "12", "1"]`, `k = 3`:

```mermaid
flowchart LR
    S["Sắp giảm dần theo (độ dài, chuỗi)"] --> O["'21', '12', '2', '1'"]
    O --> P(["Vị trí k − 1 = 2: '2'"])
```

Chú ý nếu chỉ so sánh từ điển thuần thì `"2"` sẽ đứng trước `"12"` và `"21"`: sai. Phải xét độ dài trước.

### Các bước giải

1. Sắp xếp bản sao của `nums` giảm dần với khóa `(độ dài, chuỗi)`.
2. Trả về phần tử ở chỉ số `k − 1`.

### Độ phức tạp

- **Thời gian:** O(n log n · L), với `L` là độ dài chuỗi, vì mỗi phép so sánh có thể đọc hết chuỗi.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- So sánh số lớn dạng chuỗi (không số 0 ở đầu): **độ dài trước, từ điển sau**. Mẹo này xuất hiện ở nhiều bài cộng, so sánh số lớn.
- "Lớn thứ k" có ba công cụ: sắp xếp O(n log n), heap nhỏ kích thước k O(n log k), quickselect trung bình O(n).
- Bẫy: so sánh chuỗi thuần (`"9" > "10"`) và so sánh theo văn hóa trong C# có thể cho kết quả bất ngờ.

### Bài nâng cao gợi ý

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): cùng mục tiêu trên số nguyên, luyện heap và quickselect.
- [179. Largest Number](11-tham-lam.md#p0179): sắp xếp chuỗi số bằng một hàm so sánh tùy chỉnh khác (ghép `a + b` so với `b + a`).
- [415. Add Strings](#p0415): tính toán trực tiếp trên số lớn dạng chuỗi.
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): chọn k phần tử tốt nhất theo một hàm so sánh, dùng heap hoặc quickselect.

### Bài liên quan (cùng tag)

- [2343. Query Kth Smallest Trimmed Number](#p2343) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting, String)
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Divide and Conquer, Heap (Priority Queue), Sorting)

---

## <a id="p1987"></a>1987. Number of Unique Good Subsequences

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-unique-good-subsequences/) · [Lời giải 4 ngôn ngữ](../../hard/1987-number-of-unique-good-subsequences/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân. Một dãy con được gọi là "tốt" nếu nó khác rỗng và không có số 0 ở đầu, tức là bắt đầu bằng `'1'` hoặc chính là `"0"`. Đếm số dãy con tốt **khác nhau** (tính theo nội dung chuỗi), modulo `10^9 + 7`.

### Cách nghĩ

- **Ngây thơ:** sinh mọi dãy con (2^n), bỏ vào tập hợp để khử trùng. Không khả thi với n tới 10^5.
- **Khó khăn thật sự là khử trùng:** cùng một chuỗi có thể chọn ra từ nhiều tập chỉ số khác nhau. Cần một cách đếm mà mỗi chuỗi chỉ được đếm **một lần**.
- **Tách trường hợp đặc biệt:** `"0"` được tính riêng (cộng 1 nếu chuỗi có chữ số 0). Phần còn lại là các dãy con **bắt đầu bằng '1'**.
- **Nhóm theo ký tự cuối:** gọi `end0`, `end1` là số dãy con khác nhau (bắt đầu bằng '1') tính tới vị trí hiện tại, kết thúc bằng `'0'` hoặc `'1'`.
- **Quan sát then chốt:** khi gặp một `'1'`, tập các dãy con kết thúc bằng `'1'` **bây giờ** chính xác là: mọi dãy con cũ (kết thúc bằng 0 hoặc 1) nối thêm `'1'` này, cộng chuỗi `"1"`. Những dãy cũ kết thúc bằng `'1'` không bị mất, vì dãy cũ `x1` trùng với `x` + `'1'` mới. Vậy `end1 = end0 + end1 + 1`, và nhóm `end1` cũ bị **thay thế**, không cộng dồn, nhờ đó không đếm trùng.
- Tương tự với `'0'`, nhưng `'0'` không được đứng đầu: `end0 = end0 + end1`.

### Kiến thức cần có trước

- DP đếm dãy con khác nhau theo ký tự cuối, như [940. Distinct Subsequences II](10-quy-hoach-dong.md#p0940).
- Phép cộng modulo.

### Ý tưởng và sơ đồ

Quy tắc cập nhật cho từng ký tự:

```mermaid
flowchart TD
    C["Đọc ký tự c"] --> Q{"c = '1'?"}
    Q -- "Có" --> A["end1 = end0 + end1 + 1<br/>(nối '1' vào mọi dãy, thêm chuỗi '1')"]
    Q -- "Không" --> B["end0 = end0 + end1<br/>hasZero = 1"]
    A --> N["Ký tự tiếp theo"]
    B --> N
    N --> F(["Kết quả = end0 + end1 + hasZero"])
```

Lần theo `binary = "101"`:

```mermaid
flowchart LR
    S["Bắt đầu<br/>end0 = 0, end1 = 0"] -- "'1'" --> A["end1 = 1<br/>{1}"]
    A -- "'0'" --> B["end0 = 1, hasZero = 1<br/>{1, 10}"]
    B -- "'1'" --> C["end1 = 1 + 1 + 1 = 3<br/>{1, 11, 101} và {10}"]
    C --> R(["1 + 3 + 1 = 5"])
```

Năm dãy con tốt là `0`, `1`, `10`, `11`, `101`.

### Các bước giải

1. Khởi tạo `end0 = end1 = 0`, `hasZero = 0`.
2. Duyệt từng ký tự: `'1'` thì `end1 = end0 + end1 + 1`; `'0'` thì `end0 = end0 + end1` và `hasZero = 1` (tất cả modulo `10^9 + 7`).
3. Trả về `(end0 + end1 + hasZero) mod 10^9 + 7`.

### Độ phức tạp

- **Thời gian:** O(n), một lần duyệt.
- **Bộ nhớ:** O(1), chỉ ba biến.

### Sau bài này bạn nên biết

- Mẫu **"đếm dãy con khác nhau theo ký tự cuối"**: lần xuất hiện **mới nhất** của một ký tự luôn có thể thay cho lần xuất hiện cũ, nên tính lại cả nhóm "kết thúc bằng c" mỗi khi gặp `c`.
- Ràng buộc "không có số 0 ở đầu" được xử lý bằng cách chỉ cho `'1'` mở một dãy mới (`+1`), còn `"0"` tính riêng.
- Bẫy: quên trường hợp `"0"`, hoặc cộng `hasZero` nhiều lần khi chuỗi có nhiều số 0.

### Bài nâng cao gợi ý

- [940. Distinct Subsequences II](10-quy-hoach-dong.md#p0940): bài gốc của kỹ thuật, đếm dãy con khác nhau trên bảng chữ cái 26 ký tự.
- [115. Distinct Subsequences](10-quy-hoach-dong.md#p0115): đếm số cách một chuỗi xuất hiện như dãy con của chuỗi khác (không khử trùng nội dung).
- [730. Count Different Palindromic Subsequences](10-quy-hoach-dong.md#p0730): khử trùng dãy con khó hơn, thêm điều kiện đối xứng.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, String)
- [72. Edit Distance](10-quy-hoach-dong.md#p0072) (Dynamic Programming, String)

---

## <a id="p2002"></a>2002. Maximum Product of the Length of Two Palindromic Subsequences

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-product-of-the-length-of-two-palindromic-subsequences/) · [Lời giải 4 ngôn ngữ](../../medium/2002-maximum-product-of-the-length-of-two-palindromic-subsequences/)

### Bài toán hỏi gì

Cho một chuỗi rất ngắn (tối đa 12 ký tự). Chọn hai dãy con **đối xứng** (palindrome) không dùng chung vị trí nào, sao cho tích độ dài hai dãy là lớn nhất.

### Cách nghĩ

- **Đọc giới hạn trước khi nghĩ thuật toán:** độ dài ≤ 12 là tín hiệu rõ ràng rằng ta được phép liệt kê mọi tập con vị trí: chỉ có 2^12 = 4096 tập. Mỗi dãy con ứng với một **bitmask**.
- **Ngây thơ với bitmask:** đánh dấu các mask là palindrome, rồi thử mọi cặp mask rời nhau (`a & b == 0`). Có tới 4096² ≈ 16 triệu cặp, vẫn chạy được nhưng thừa thãi.
- **Câu hỏi đúng:** khi đã chọn dãy thứ nhất là mask `m`, dãy thứ hai phải nằm trong phần bù `full ^ m`. Vậy ta chỉ cần biết: *palindrome dài nhất nằm gọn trong một tập vị trí cho trước là bao nhiêu?*
- **Trả lời cho mọi tập cùng lúc:** gọi `best[mask]` là độ dài palindrome dài nhất dùng các vị trí trong `mask`. Mọi tập con thật sự của `mask` đều nằm trong `mask` bỏ đi một bit nào đó, nên `best[mask] = max(palLen[mask], best[mask bỏ một bit])`. Duyệt mask tăng dần thì các mask nhỏ hơn đã tính xong.
- Kết quả: thay vì ghép cặp, mỗi mask palindrome chỉ cần một phép tra `best[full ^ m]`.

### Kiến thức cần có trước

- Biểu diễn tập con bằng bitmask: kiểm tra bit `mask >> i & 1`, bỏ bit `mask ^ (1 << i)`.
- Kiểm tra palindrome bằng hai con trỏ, như [125. Valid Palindrome](02-hai-con-tro.md#p0125).
- Khái niệm dãy con (giữ thứ tự, không cần liên tiếp), như [516. Longest Palindromic Subsequence](10-quy-hoach-dong.md#p0516).

### Ý tưởng và sơ đồ

Luồng tổng quát:

```mermaid
flowchart TD
    A["Mọi mask 1..2^n - 1"] --> B["palLen[mask]:<br/>độ dài nếu là palindrome, 0 nếu không"]
    B --> C["best[mask] = max(palLen[mask],<br/>best[mask bỏ một bit])"]
    C --> D["Với mỗi mask m là palindrome:<br/>palLen[m] × best[full ^ m]"]
    D --> E(["Lấy giá trị lớn nhất"])
```

Ví dụ nhỏ với `s = "abab"` (bit 0 là ký tự đầu). Chọn `m` = vị trí {0, 2} cho "aa", phần bù là {1, 3}:

```mermaid
flowchart LR
    M["m = 0101<br/>'aa', dài 2"] --> C["full ^ m = 1010<br/>vị trí 1, 3: 'bb'"]
    C --> B["best[1010] = 2"]
    B --> P(["Tích 2 × 2 = 4"])
```

Bảng `best` tự lan truyền: `best[1010]` xét `palLen[1010] = 2` ('bb'), đồng thời so với `best[1000]` và `best[0010]` (đều là 1).

### Các bước giải

1. Với mỗi mask, lấy các vị trí được chọn và kiểm tra palindrome bằng hai con trỏ; lưu `palLen[mask]`.
2. Sao chép sang `best`, duyệt mask tăng dần, với mỗi bit đang bật cập nhật `best[mask] = max(best[mask], best[mask ^ bit])`.
3. Với mỗi mask `m` có `palLen[m] > 0`, cập nhật đáp án bằng `palLen[m] * best[full ^ m]`.

### Độ phức tạp

- **Thời gian:** O(2^n · n), khoảng 50 nghìn bước khi n = 12.
- **Bộ nhớ:** O(2^n) cho hai bảng.

### Sau bài này bạn nên biết

- Giới hạn nhỏ (n ≤ 15–20) gợi ý **liệt kê tập con bằng bitmask**.
- Mẫu **"giá trị tốt nhất trên mọi tập con"** (họ hàng của DP trên tập con/SOS DP): tính một lần, sau đó mỗi truy vấn phần bù chỉ O(1).
- Biến "ghép cặp hai tập rời nhau" thành "một tập + phần bù của nó" để giảm từ bình phương xuống tuyến tính theo số mask.

### Bài nâng cao gợi ý

- [318. Maximum Product of Word Lengths](05-toan-va-bit.md#p0318): cũng tìm tích lớn nhất của hai thứ "rời nhau", dùng bitmask chữ cái.
- [516. Longest Palindromic Subsequence](10-quy-hoach-dong.md#p0516): palindrome dãy con dài nhất khi chuỗi dài, phải dùng DP khoảng thay vì bitmask.
- [1771. Maximize Palindrome Length From Subsequences](10-quy-hoach-dong.md#p1771): ghép dãy con từ hai chuỗi thành palindrome, mở rộng DP của 516.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Backtracking, Bit Manipulation, Bitmask, Dynamic Programming, String)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Backtracking, Bit Manipulation, Bitmask, Dynamic Programming)

---

## <a id="p2014"></a>2014. Longest Subsequence Repeated k Times

**Độ khó:** Khó · **Tag:** Hash Table, Two Pointers, String, Backtracking, Counting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-subsequence-repeated-k-times/) · [Lời giải 4 ngôn ngữ](../../hard/2014-longest-subsequence-repeated-k-times/)

### Bài toán hỏi gì

Tìm chuỗi `t` dài nhất sao cho `t` viết liền `k` lần là một **dãy con** của `s`. Nếu nhiều chuỗi cùng độ dài, lấy chuỗi lớn nhất theo thứ tự từ điển; nếu không có, trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi dãy con của `s` làm ứng viên, số lượng 2^n với n tới 2000, bất khả thi.
- **Đọc kỹ giới hạn:** đề có `n < 8k`. Vì `t` lặp `k` lần phải nằm trong `s`, ta có `|t| · k ≤ n < 8k`, nên **`|t| ≤ 7`**. Không gian đáp án bỗng nhỏ hẳn.
- **Lọc chữ cái:** mỗi bản sao của `t` cần riêng một lần xuất hiện của mỗi chữ trong nó, nên chữ nào xuất hiện ít hơn `k` lần trong `s` thì không thể có mặt trong `t`. Thường chỉ còn vài chữ.
- **Tính chất tiền tố:** nếu `t` hợp lệ thì mọi tiền tố của `t` cũng hợp lệ (bỏ bớt ký tự vẫn là dãy con). Vậy các ứng viên hợp lệ tạo thành một **cây** gốc là chuỗi rỗng, và ta chỉ cần mở rộng những nút hợp lệ: cắt tỉa rất mạnh.
- **Chọn BFS để có luôn thứ tự đúng:** BFS đi theo từng độ dài; nếu nối thêm chữ theo thứ tự tăng dần và các nút cha cũng ra theo thứ tự tăng dần, thì trong cùng độ dài các ứng viên xuất hiện theo thứ tự từ điển tăng. Ứng viên hợp lệ **cuối cùng** gặp được vừa dài nhất vừa lớn nhất, khỏi so sánh.
- **Kiểm tra một ứng viên:** duyệt `s` một lượt, so khớp tham lam với `t` theo kiểu vòng (hết `t` thì quay lại đầu và đếm một bản), đủ `k` bản là đạt. Tham lam là đúng vì khớp sớm nhất không bao giờ làm mất cơ hội về sau, như trong [392. Is Subsequence](02-hai-con-tro.md#p0392).

### Kiến thức cần có trước

- Kiểm tra dãy con bằng hai con trỏ tham lam, như [392. Is Subsequence](02-hai-con-tro.md#p0392).
- BFS bằng hàng đợi và tư duy cắt tỉa (chỉ mở rộng trạng thái hợp lệ).
- Đếm tần suất chữ cái.

### Ý tưởng và sơ đồ

Với `s = "letsleetcode"`, `k = 2`: các chữ xuất hiện ít nhất 2 lần là `e` (4 lần), `l`, `t`.

```mermaid
flowchart TD
    R0["''"] --> E["'e' ✓"]
    R0 --> L["'l' ✓"]
    R0 --> T["'t' ✓"]
    E --> EE["'ee' ✓"]
    E --> ET["'et' ✓"]
    L --> LE["'le' ✓"]
    L --> LT["'lt' ✓"]
    LE --> LET["'let' ✓"]
    LT --> X["'lte' ✗ ..."]
    LET --> F(["Không mở rộng được nữa<br/>đáp án 'let'"])
```

(Hình chỉ vẽ một phần cây; các nhánh không hợp lệ bị cắt ngay.)

Kiểm tra `"let"` lặp 2 lần trên `s` bằng con trỏ vòng:

```mermaid
flowchart LR
    A["l e t s l e e t c o d e"] --> B["khớp l, e, t → 1 bản"]
    B --> C["s bỏ qua; khớp l, e, (e bỏ), t → 2 bản"]
    C --> D(["Đủ k = 2: hợp lệ"])
```

### Các bước giải

1. Đếm tần suất; giữ các chữ có tần suất ít nhất `k`, sắp tăng dần.
2. Hàng đợi bắt đầu với `""`. Lấy `cur` ra; với mỗi chữ `c` đã giữ, thử `cur + c`.
3. Nếu `(cur + c)` lặp `k` lần là dãy con của `s`: ghi nhận làm đáp án và đưa vào hàng đợi.
4. Khi hàng đợi rỗng, trả về đáp án ghi nhận cuối cùng.

### Độ phức tạp

- **Thời gian:** O(C · n) với C là số ứng viên được thử; nhờ `|t| ≤ 7` và lọc chữ, C nhỏ, mỗi lần kiểm tra O(n).
- **Bộ nhớ:** O(C) cho hàng đợi.

### Sau bài này bạn nên biết

- **Ràng buộc kỳ lạ trong đề (như `n < 8k`) là gợi ý thuật toán:** nó giới hạn độ dài đáp án và mở đường cho liệt kê.
- **Tính đóng theo tiền tố** cho phép dựng ứng viên từng ký tự và cắt tỉa sớm.
- Sắp đặt thứ tự sinh ứng viên khéo léo để "đáp án cuối cùng" tự động thỏa tiêu chí phụ (dài nhất, rồi lớn nhất theo từ điển).
- Kiểm tra "t lặp k lần là dãy con" không cần tạo chuỗi `t * k`: dùng con trỏ vòng.

### Bài nâng cao gợi ý

- [392. Is Subsequence](02-hai-con-tro.md#p0392): kiểm tra dãy con, viên gạch cơ bản của bài này.
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): kiểm tra nhiều chuỗi cùng lúc có là dãy con hay không.
- [466. Count The Repetitions](02-hai-con-tro.md#p0466): đếm số lần một chuỗi lặp nằm trong chuỗi lặp khác, cũng dùng con trỏ vòng.
- [516. Longest Palindromic Subsequence](10-quy-hoach-dong.md#p0516): một bài "dãy con dài nhất" khác, giải bằng DP.

### Bài liên quan (cùng tag)

- [1079. Letter Tile Possibilities](09-quay-lui.md#p1079) (Backtracking, Counting, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Backtracking, Counting, Hash Table, String)
- [2048. Next Greater Numerically Balanced Number](05-toan-va-bit.md#p2048) (Backtracking, Counting, Enumeration, Hash Table)
- [3389. Minimum Operations to Make Character Frequencies Equal](10-quy-hoach-dong.md#p3389) (Counting, Enumeration, Hash Table, String)
- [3664. Two-Letter Card Game](01-mang-va-bang-bam.md#p3664) (Counting, Enumeration, Hash Table, String)
- [3713. Longest Balanced Substring I](#p3713) (Counting, Enumeration, Hash Table, String)

---

## <a id="p2027"></a>2027. Minimum Moves to Convert String

**Độ khó:** Dễ · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-convert-string/) · [Lời giải 4 ngôn ngữ](../../easy/2027-minimum-moves-to-convert-string/)

### Bài toán hỏi gì

Một chuỗi chỉ gồm `'X'` và `'O'`. Mỗi bước được chọn ba ký tự liên tiếp và biến cả ba thành `'O'`. Tìm số bước ít nhất để chuỗi không còn `'X'` nào.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập vị trí đặt bước, hoặc DP theo vị trí. Làm được nhưng thừa, vì bài có cấu trúc tham lam rất rõ.
- **Nhìn vào chữ `'X'` ngoài cùng bên trái:** chắc chắn có một bước phủ nó, và mọi thứ bên trái nó đã sạch. Trong các bước phủ được nó, bước **bắt đầu đúng tại nó** vươn xa nhất về bên phải, nên phủ được ít nhất là bằng mọi lựa chọn khác.
- Đây là lập luận **"trao đổi" (exchange argument)**: lấy một lời giải tối ưu bất kỳ, thay bước phủ `'X'` đầu tiên bằng bước bắt đầu tại nó; số bước không đổi và vẫn sạch. Lặp lại cho phần còn lại thì thuật toán tham lam là tối ưu.
- Vậy chỉ cần quét trái sang phải: gặp `'X'` thì đếm một bước và **nhảy 3 ô**; gặp `'O'` thì đi tiếp 1 ô. Không cần sửa chuỗi.

### Kiến thức cần có trước

- Duyệt chuỗi với chỉ số có thể nhảy nhiều bước.
- Ý tưởng tham lam "xử lý phần tử bên trái nhất chưa được phủ", như khi phủ các đoạn bằng ít điểm nhất.

### Ý tưởng và sơ đồ

Quyết định tại mỗi vị trí:

```mermaid
flowchart TD
    I["Đứng ở vị trí i"] --> Q{"s[i] == 'X'?"}
    Q -- "Có" --> M["moves++<br/>i += 3"]
    Q -- "Không" --> N["i += 1"]
    M --> C{"i < len(s)?"}
    N --> C
    C -- "Có" --> I
    C -- "Không" --> R(["Trả về moves"])
```

Trace với `"XOXOXOX"`:

```mermaid
flowchart LR
    A["i = 0: X<br/>bước 1 phủ 0..2"] --> B["i = 3: O<br/>đi tiếp"]
    B --> C["i = 4: X<br/>bước 2 phủ 4..6"]
    C --> D(["i = 7: hết, 2 bước"])
```

Bước 1 phủ luôn chữ `'X'` ở vị trí 2 mà không cần bước riêng; đó chính là lợi ích của việc bắt đầu bước tại `'X'` ngoài cùng bên trái.

### Các bước giải

1. `moves = 0`, `i = 0`.
2. Trong khi `i < len(s)`: nếu `s[i]` là `'X'` thì `moves++` và `i += 3`; ngược lại `i += 1`.
3. Trả về `moves`.

Một bước bắt đầu ở gần cuối chuỗi có thể "tràn" ra ngoài; trên thực tế ta dời nó sang trái cho vừa, và vì bên trái đã sạch nên số bước không đổi.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu tham lam **"phần tử chưa xử lý ngoài cùng bên trái quyết định bước tiếp theo"** và cách chứng minh bằng lập luận trao đổi.
- Không cần mô phỏng thay đổi trên chuỗi: chỉ cần nhảy chỉ số qua vùng đã được phủ.
- Khi độ rộng bước là `k` thay vì 3, thuật toán y hệt; khi phép biến đổi là **lật** (X thành O và O thành X) thì phải ghi nhớ thêm trạng thái lật, như trong bài lật bit liên tiếp.

### Bài nâng cao gợi ý

- [452. Minimum Number of Arrows to Burst Balloons](11-tham-lam.md#p0452): tham lam phủ các đoạn, xử lý theo đầu mút trái nhất chưa được phủ.
- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995): phép biến đổi là lật thay vì xóa, cần theo dõi các lần lật đang có hiệu lực.
- [1529. Minimum Suffix Flips](11-tham-lam.md#p1529): tham lam quét trái sang phải với phép lật cả hậu tố.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](#p0420) (Greedy, String)

---

## <a id="p2030"></a>2030. Smallest K-Length Subsequence With Occurrences of a Letter

**Độ khó:** Khó · **Tag:** String, Stack, Greedy, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/) · [Lời giải 4 ngôn ngữ](../../hard/2030-smallest-k-length-subsequence-with-occurrences-of-a-letter/)

### Bài toán hỏi gì

Chọn một dãy con độ dài đúng `k` của chuỗi `s`, trong đó một chữ cái cho trước xuất hiện ít nhất `repetition` lần, sao cho dãy con nhỏ nhất theo thứ tự từ điển.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi tổ hợp `k` vị trí: C(n, k), không khả thi với n tới 5·10^4.
- **Bài gốc quen thuộc:** bỏ ràng buộc chữ cái đi, ta có bài "dãy con nhỏ nhất độ dài k". Lời giải là **ngăn xếp đơn điệu tham lam**: gặp ký tự `c` nhỏ hơn đỉnh ngăn xếp thì bỏ đỉnh đi, miễn là phần còn lại vẫn đủ để gom đủ `k` ký tự. Lý do: ở vị trí sớm hơn, một ký tự nhỏ hơn luôn thắng về thứ tự từ điển, bất kể phía sau thế nào.
- **Câu hỏi mở khóa:** ràng buộc "ít nhất `repetition` chữ `letter`" phá vỡ thuật toán ở đâu? Ở đúng hai thời điểm:
  1. **Khi xóa:** nếu đỉnh là `letter`, xóa nó có thể làm ta không còn đủ chữ cái. Chỉ được xóa khi `số letter đang giữ - 1 + số letter còn ở phía sau ≥ repetition`.
  2. **Khi thêm:** nếu thêm một ký tự không phải `letter`, có thể ta chiếm mất chỗ dành cho các chữ cái bắt buộc. Chỉ thêm khi `k - kích thước hiện tại > repetition - số letter đang giữ`, tức là còn chỗ trống "tự do".
- `letter` thì luôn được thêm nếu ngăn xếp chưa đầy, vì nó không bao giờ làm mất tính khả thi.
- Hai "lính gác" này đảm bảo ngăn xếp luôn có thể hoàn thành thành một đáp án hợp lệ, còn quy tắc xóa tham lam đảm bảo mỗi vị trí nhỏ nhất có thể. Đó là lý do tham lam vẫn đúng.

### Kiến thức cần có trước

- Ngăn xếp đơn điệu (monotonic stack).
- Thứ tự từ điển: so sánh từ vị trí đầu tiên khác nhau.
- Bài "dãy con nhỏ nhất độ dài k" / "xóa k chữ số".

### Ý tưởng và sơ đồ

Ba điều kiện để được xóa đỉnh ngăn xếp khi gặp ký tự `c`:

```mermaid
flowchart TD
    C["Gặp ký tự c tại vị trí i"] --> Q1{"Đỉnh lớn hơn c?"}
    Q1 -- "Không" --> P["Xét việc thêm c"]
    Q1 -- "Có" --> Q2{"size - 1 + (n - i) ≥ k?<br/>còn đủ ký tự để đạt k"}
    Q2 -- "Không" --> P
    Q2 -- "Có" --> Q3{"Đỉnh là letter và<br/>xóa thì thiếu letter?"}
    Q3 -- "Có" --> P
    Q3 -- "Không" --> POP["Xóa đỉnh"] --> Q1
```

Theo dõi `s = "leet"`, `k = 3`, `letter = 'e'`, `repetition = 1`:

```mermaid
flowchart LR
    A["'l'<br/>chỗ tự do: 3 > 1<br/>stack = l"] --> B["'e' nhỏ hơn 'l'<br/>xóa l (vẫn đủ ký tự)<br/>stack = e"]
    B --> C["'e'<br/>stack = ee"]
    C --> D["'t'<br/>chỗ tự do: 1 > 0<br/>stack = eet"]
    D --> R(["Đáp án 'eet'"])
```

Với `"leetcode"`, `k = 4`, cần 2 chữ `e`: khi gặp `'c'`, ta không được xóa hai chữ `e` (vì phía sau chỉ còn một `e`), nhưng xóa được `'t'`. Kết quả là `"ecde"`.

### Các bước giải

1. Đếm `remaining` = số chữ `letter` trong `s`; `inStack = 0`.
2. Duyệt từng ký tự `c` tại `i`:
   - Trong khi đỉnh > `c`, còn đủ ký tự (`size - 1 + n - i ≥ k`), và nếu đỉnh là `letter` thì `inStack - 1 + remaining ≥ repetition`: xóa đỉnh (giảm `inStack` nếu là `letter`).
   - Nếu `size < k`: thêm `c` nếu nó là `letter` (tăng `inStack`), hoặc nếu `k - size > repetition - inStack`.
   - Nếu `c` là `letter`, giảm `remaining`.
3. Nối ngăn xếp thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được thêm và xóa tối đa một lần.
- **Bộ nhớ:** O(k) cho ngăn xếp.

### Sau bài này bạn nên biết

- Mẫu **ngăn xếp đơn điệu + điều kiện khả thi**: tham lam xóa phần tử lớn, nhưng chỉ khi vẫn còn đường tới một đáp án hợp lệ.
- Khi thêm ràng buộc vào một thuật toán tham lam quen thuộc, hãy hỏi: ràng buộc có thể bị vi phạm ở **thao tác nào**? Rồi đặt lính gác đúng ở đó.
- Cập nhật `remaining` **sau** khi xử lý ký tự hiện tại; làm sớm hơn sẽ đếm thiếu một chữ cái.
- Kiểm thử thuật toán tham lam bằng vét cạn trên chuỗi ngắn là cách nhanh nhất để bắt lỗi lệch một.

### Bài nâng cao gợi ý

- [402. Remove K Digits](07-ngan-xep.md#p0402): bài gốc của ngăn xếp đơn điệu chọn dãy con nhỏ nhất.
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316): thêm ràng buộc "mỗi chữ đúng một lần", cũng dùng điều kiện "còn xuất hiện phía sau không".
- [1081. Smallest Subsequence of Distinct Characters](07-ngan-xep.md#p1081): cùng bài với 316.
- [321. Create Maximum Number](11-tham-lam.md#p0321): ghép hai dãy con lớn nhất từ hai mảng, khó hơn một bậc.

### Bài liên quan (cùng tag)

- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, Monotonic Stack, Stack, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, Monotonic Stack, Stack, String)
- [1081. Smallest Subsequence of Distinct Characters](07-ngan-xep.md#p1081) (Greedy, Monotonic Stack, Stack, String)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Greedy, Monotonic Stack, Stack)
- [581. Shortest Unsorted Continuous Subarray](02-hai-con-tro.md#p0581) (Greedy, Monotonic Stack, Stack)
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Greedy, Stack, String)

---

## <a id="p2038"></a>2038. Remove Colored Pieces if Both Neighbors are the Same Color

**Độ khó:** Trung bình · **Tag:** Math, String, Greedy, Game Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/) · [Lời giải 4 ngôn ngữ](../../medium/2038-remove-colored-pieces-if-both-neighbors-are-the-same-color/)

### Bài toán hỏi gì

Một hàng quân cờ tô màu `A` hoặc `B`. Alice được xóa một quân `A` có cả hai hàng xóm đều là `A`; Bob làm tương tự với `B`. Hai người luân phiên, Alice đi trước, ai không còn nước đi thì thua. Hỏi Alice có thắng không.

### Cách nghĩ

- **Ngây thơ:** mô phỏng cây trò chơi với mọi lựa chọn xóa: số trạng thái bùng nổ.
- **Câu hỏi mở khóa:** nước đi của Alice có **ảnh hưởng** tới nước đi của Bob không?
  - Alice chỉ xóa `A` nằm **giữa** hai `A`. Một dãy `A` liên tiếp dài `L` sau khi xóa chỉ ngắn đi thành `L - 1`, nhưng hai quân `A` ở hai đầu dãy không bao giờ bị xóa.
  - Vì vậy hai dãy `B` ở hai bên luôn bị ngăn cách bởi ít nhất hai quân `A`; Alice không thể làm hai dãy `B` nhập lại, cũng không làm mất quân `B` nào.
  - Kết luận: hai người chơi trên hai "bàn cờ" độc lập.
- Vậy mỗi người có một **ngân sách nước đi cố định**: một dãy cùng màu dài `L` cho `max(0, L - 2)` nước. Cách đếm đơn giản: số vị trí mà cả hai hàng xóm cùng màu với nó.
- Không có chiến thuật gì: ai cũng chỉ đi đến khi hết ngân sách. Alice đi trước nên cô thắng khi và chỉ khi `alice > bob` (nếu bằng nhau, Alice hết nước trước).

### Kiến thức cần có trước

- Duyệt chuỗi với cửa sổ ba ký tự.
- Khái niệm trò chơi luân phiên: ai hết nước đi trước thì thua.

### Ý tưởng và sơ đồ

Ví dụ `"AAABABB"`: chỉ vị trí 1 có hai hàng xóm cùng là `A`. Alice có 1 nước, Bob có 0:

```mermaid
flowchart LR
    S["AAABABB<br/>alice = 1, bob = 0"] -- "Alice xóa A giữa" --> T["AABABB"]
    T -- "Bob không có BBB" --> R(["Bob thua, Alice thắng"])
```

Vì sao hai người không ảnh hưởng nhau:

```mermaid
flowchart TD
    A["Dãy: BBB AAAA BB"] --> X["Alice xóa A ở giữa"]
    X --> Y["BBB AAA BB<br/>hai đầu A vẫn còn"]
    Y --> Z["Các dãy B không đổi<br/>ngân sách của Bob giữ nguyên"]
    Z --> C(["Chỉ cần so sánh hai con số đếm"])
```

Trận đấu thực chất là: mỗi lượt, người chơi tiêu một đơn vị ngân sách. Nếu `alice = bob`, sau `bob` lượt mỗi bên, đến lượt Alice và cô hết nước.

### Các bước giải

1. Đặt `alice = bob = 0`.
2. Với mỗi vị trí `i` từ 1 đến n - 2: nếu `colors[i-1] == colors[i] == colors[i+1]` thì tăng biến đếm tương ứng với màu `colors[i]`.
3. Trả về `alice > bob`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi viết minimax, hãy hỏi: **nước đi của hai bên có độc lập không?** Nếu có, trò chơi chỉ là so sánh số nước đi.
- Đếm "số vị trí có cả hai hàng xóm cùng màu" tương đương cộng `L - 2` của mọi dãy dài `L ≥ 3`, nhưng gọn hơn và tránh lệch một.
- Người đi trước cần **nhiều hơn hẳn** số nước của đối thủ; bằng nhau là thua.
- Chuỗi ngắn hơn 3 ký tự: không ai có nước đi, Alice thua ngay.

### Bài nâng cao gợi ý

- [2029. Stone Game IX](05-toan-va-bit.md#p2029): một trò chơi khác cũng rút gọn về đếm và phân tích trường hợp.
- [292. Nim Game](05-toan-va-bit.md#p0292): bài trò chơi nhập môn với lời giải bằng một quan sát toán học.
- [1025. Divisor Game](05-toan-va-bit.md#p1025): trò chơi có thể giải bằng DP hoặc bằng nhận xét chẵn lẻ.
- [877. Stone Game](10-quy-hoach-dong.md#p0877): trò chơi tổng bằng không, minimax và lời giải toán học.

### Bài liên quan (cùng tag)

- [1927. Sum Game](11-tham-lam.md#p1927) (Game Theory, Greedy, Math, String)
- [843. Guess the Word](14-do-thi-bfs-dfs.md#p0843) (Game Theory, Math, String)
- [1247. Minimum Swaps to Make Strings Equal](#p1247) (Greedy, Math, String)
- [1561. Maximum Number of Coins You Can Get](11-tham-lam.md#p1561) (Game Theory, Greedy, Math)
- [1686. Stone Game VI](11-tham-lam.md#p1686) (Game Theory, Greedy, Math)
- [1903. Largest Odd Number in String](#p1903) (Greedy, Math, String)

---

## <a id="p2042"></a>2042. Check if Numbers Are Ascending in a Sentence

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-numbers-are-ascending-in-a-sentence/) · [Lời giải 4 ngôn ngữ](../../easy/2042-check-if-numbers-are-ascending-in-a-sentence/)

### Bài toán hỏi gì

Một câu gồm các "từ" cách nhau đúng một dấu cách; mỗi từ hoặc là một từ chữ thường, hoặc là một số nguyên dương không có số 0 ở đầu. Hãy kiểm tra xem các số trong câu, đọc từ trái sang phải, có **tăng ngặt** hay không.

### Cách nghĩ

- Các từ chữ chỉ là "nhiễu"; chỉ các số mới quan trọng.
- Dãy tăng ngặt nghĩa là **mỗi số lớn hơn số đứng ngay trước nó**. Không cần nhớ cả dãy, chỉ cần nhớ **một** giá trị: số vừa gặp gần nhất.
- Nhận biết một từ là số rất đơn giản: ký tự đầu của nó là chữ số (đề đảm bảo không có từ lẫn chữ và số).
- Khởi tạo "số trước" bằng `-1` (nhỏ hơn mọi số dương) để số đầu tiên luôn hợp lệ mà không cần xử lý riêng.

### Kiến thức cần có trước

- Tách chuỗi theo dấu cách (`split`) và chuyển chuỗi thành số.
- Mẫu "duyệt một lượt, nhớ phần tử trước", như kiểm tra dãy tăng.

### Ý tưởng và sơ đồ

Với câu `"a 1 b 3 c 3"`: số 1 lớn hơn -1, số 3 lớn hơn 1, nhưng số 3 tiếp theo **không** lớn hơn 3, nên kết quả là false.

```mermaid
flowchart LR
    P0["prev = -1"] --> T1["'a': bỏ qua"]
    T1 --> T2["'1': 1 > -1<br/>prev = 1"]
    T2 --> T3["'b': bỏ qua"]
    T3 --> T4["'3': 3 > 1<br/>prev = 3"]
    T4 --> T5["'c': bỏ qua"]
    T5 --> T6(["'3': 3 <= 3<br/>trả về false"])
```

```mermaid
flowchart TD
    A["Lấy từ tiếp theo"] --> B{"Bắt đầu bằng chữ số?"}
    B -- "Không" --> A
    B -- "Có" --> C{"giá trị <= prev?"}
    C -- "Có" --> F(["false"])
    C -- "Không" --> D["prev = giá trị"] --> A
```

### Các bước giải

1. Đặt `prev = -1`.
2. Tách câu theo dấu cách; với mỗi từ có ký tự đầu là chữ số, chuyển thành số `v`.
3. Nếu `v <= prev` thì trả về false; ngược lại gán `prev = v`.
4. Duyệt hết mà không vi phạm thì trả về true.

### Độ phức tạp

- **Thời gian:** O(n) với n là độ dài câu.
- **Bộ nhớ:** O(n) cho mảng các từ sau khi tách (có thể O(1) nếu tự quét ký tự).

### Sau bài này bạn nên biết

- "Tăng ngặt" so sánh bằng `<=` để bắt lỗi (hai số bằng nhau cũng là vi phạm); "không giảm" thì dùng `<`. Nhầm dấu ở đây là lỗi off-by-one phổ biến.
- Giá trị khởi tạo "lính canh" (`-1`) giúp bỏ được nhánh đặc biệt cho phần tử đầu tiên.
- Bài xử lý chuỗi dễ thường chỉ cần: tách token, phân loại token, và một biến trạng thái nhỏ.

### Bài nâng cao gợi ý

- [2047. Number of Valid Words in a Sentence](#p2047): cũng tách câu thành token nhưng luật kiểm tra mỗi token phức tạp hơn.
- [1859. Sorting the Sentence](01-mang-va-bang-bam.md#p1859): tách token và dùng chữ số trong token để xếp lại câu.
- [8. String to Integer (atoi)](#p0008): tự chuyển chuỗi thành số với đủ trường hợp biên (dấu, khoảng trắng, tràn số).

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2047"></a>2047. Number of Valid Words in a Sentence

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-valid-words-in-a-sentence/) · [Lời giải 4 ngôn ngữ](../../easy/2047-number-of-valid-words-in-a-sentence/)

### Bài toán hỏi gì

Một câu gồm các token cách nhau bởi một hoặc nhiều dấu cách; token chỉ chứa chữ thường, chữ số, dấu gạch nối `-` và các dấu câu `!`, `.`, `,`. Hãy đếm số token là "từ hợp lệ": không có chữ số, có tối đa một dấu gạch nối và nếu có thì nó phải nằm giữa hai chữ thường, có tối đa một dấu câu và nếu có thì nó phải đứng cuối token.

### Cách nghĩ

- Đây là bài **kiểm tra theo luật**; khó ở chỗ đọc kỹ và không bỏ sót trường hợp, chứ không phải thuật toán.
- **Mỗi luật đều là luật cục bộ:** chỉ cần nhìn một ký tự và hai hàng xóm của nó. Vì vậy một lần quét trái sang phải cho mỗi token là đủ:
  - gặp chữ số: hỏng ngay;
  - gặp `-`: tăng bộ đếm; hỏng nếu là dấu thứ hai, nếu nằm ở đầu hoặc cuối token, hoặc nếu hai bên không phải chữ thường;
  - gặp dấu câu: hỏng nếu không phải ký tự cuối.
- **Luật "tối đa một dấu câu" tự động thỏa:** chỉ ký tự cuối mới được là dấu câu, nên không thể có hai dấu câu. Nhận ra những luật "đã được bao hàm" giúp code gọn hơn.
- **Cái bẫy tách chuỗi:** giữa các token có thể có nhiều dấu cách, nên `split(" ")` sinh ra chuỗi rỗng; phải bỏ qua chúng (Python `split()` không đối số tự làm việc này).

### Kiến thức cần có trước

- Tách chuỗi và xử lý token rỗng.
- Kiểm tra loại ký tự (chữ thường, chữ số).
- Bài tách token đơn giản hơn: [2042. Check if Numbers Are Ascending in a Sentence](#p2042).

### Ý tưởng và sơ đồ

Luồng kiểm tra một ký tự `c` ở vị trí `i` của token:

```mermaid
flowchart TD
    C["Ký tự c tại vị trí i"] --> D{"Là chữ số?"}
    D -- "Có" --> BAD(["Token không hợp lệ"])
    D -- "Không" --> H{"Là dấu '-'?"}
    H -- "Có" --> H2{"Dấu thứ hai, ở đầu/cuối,<br/>hoặc hai bên không phải chữ thường?"}
    H2 -- "Có" --> BAD
    H2 -- "Không" --> NEXT["Sang ký tự tiếp theo"]
    H -- "Không" --> P{"Là dấu câu và<br/>không ở cuối?"}
    P -- "Có" --> BAD
    P -- "Không" --> NEXT
```

Vài token mẫu và kết quả:

```mermaid
flowchart LR
    A["'well-known'"] --> A1(["hợp lệ"])
    B["'a-b-c'"] --> B1(["hỏng: hai dấu gạch"])
    C["'ab-!'"] --> C1(["hỏng: sau gạch là dấu câu"])
    D["'x,y'"] --> D1(["hỏng: dấu câu giữa token"])
    E["'!'"] --> E1(["hợp lệ"])
```

### Các bước giải

1. Tách câu theo dấu cách, bỏ các phần rỗng.
2. Với mỗi token, quét từng ký tự theo sơ đồ trên; dừng ngay khi gặp vi phạm.
3. Đếm các token quét hết mà không vi phạm.

### Độ phức tạp

- **Thời gian:** O(n) với n là độ dài câu: mỗi ký tự được xét một lần.
- **Bộ nhớ:** O(n) cho danh sách token.

### Sau bài này bạn nên biết

- Với bài kiểm tra theo luật, hãy liệt kê luật thành danh sách rồi biến mỗi luật thành một điều kiện cục bộ; thứ tự kiểm tra rõ ràng giúp tránh truy cập ngoài chuỗi (kiểm tra "ở đầu/cuối" trước khi nhìn hàng xóm).
- Để ý luật nào đã bị luật khác bao hàm để khỏi viết thừa.
- Nhiều dấu cách liên tiếp là bẫy kinh điển của `split`.

### Bài nâng cao gợi ý

- [65. Valid Number](#p0065): kiểm tra chuỗi có phải số hợp lệ, nhiều luật hơn hẳn, nên dùng máy trạng thái.
- [468. Validate IP Address](#p0468): kiểm tra theo luật với hai định dạng khác nhau.
- [1859. Sorting the Sentence](01-mang-va-bang-bam.md#p1859): luyện thêm mẫu tách câu, phân tích từng token rồi ghép lại.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2060"></a>2060. Check if an Original String Exists Given Two Encoded Strings

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/) · [Lời giải 4 ngôn ngữ](../../hard/2060-check-if-an-original-string-exists-given-two-encoded-strings/)

### Bài toán hỏi gì

Một chuỗi chữ thường có thể được "mã hóa" bằng cách cắt thành nhiều đoạn rồi thay một số đoạn bằng độ dài của chúng (viết bằng chữ số). Cho hai chuỗi đã mã hóa, hỏi có tồn tại một chuỗi gốc nào mã hóa ra được **cả hai** hay không.

### Cách nghĩ

- **Ngây thơ:** sinh tất cả các chuỗi "mẫu" mà mỗi chuỗi mã hóa có thể biểu diễn (chữ cái + ký tự đại diện `?`), rồi so từng cặp. Một dãy chữ số như `123` có thể là 123, 1 + 23, 12 + 3 hoặc 1 + 2 + 3 ký tự, nên số mẫu tăng theo cấp số nhân. Không khả thi.
- **Câu hỏi then chốt:** khi đọc song song hai chuỗi từ trái sang phải, ta thật sự cần nhớ gì? Không cần nhớ các ký tự đại diện cụ thể, vì chúng khớp với mọi thứ. Chỉ cần biết **bên nào đang "đi trước" bao nhiêu ký tự**. Gọi đó là `diff` = số ký tự phần đã đọc của `s1` biểu diễn, trừ đi số ký tự phần đã đọc của `s2` biểu diễn.
- Với `diff`, mọi tình huống đều có luật rõ ràng:
  - Gặp chữ số ở `s1`: thử mọi cách đọc một tiền tố của dãy số (1, 2 hoặc 3 chữ số), cộng giá trị vào `diff`. Phần còn lại của dãy số sẽ được đọc ở bước sau, nên mọi cách tách đều được phủ.
  - Gặp chữ số ở `s2`: tương tự nhưng trừ khỏi `diff`.
  - `diff > 0`: `s1` đang "nợ" ký tự đại diện, chữ cái tiếp theo của `s2` được một ký tự đại diện nuốt mất, `diff - 1`.
  - `diff < 0`: đối xứng, chữ cái của `s1` bị nuốt, `diff + 1`.
  - `diff == 0`: hai bên thẳng hàng, hai chữ cái hiện tại **phải bằng nhau**.
- Trạng thái `(i, j, diff)` mô tả đầy đủ tình hình, nên dùng **DFS có ghi nhớ** (quy hoạch động trên trạng thái). Có tối đa 41 · 41 · khoảng 2000 trạng thái, đủ nhỏ.

### Kiến thức cần có trước

- Đệ quy có ghi nhớ (top-down DP) trên trạng thái nhiều chiều, như [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) hay [44. Wildcard Matching](10-quy-hoach-dong.md#p0044).
- Ý tưởng tách một dãy chữ số theo nhiều cách, như [91. Decode Ways](10-quy-hoach-dong.md#p0091).

### Ý tưởng và sơ đồ

Vết chạy với `s1 = "l123e"`, `s2 = "44"` theo một nhánh thành công (đọc mỗi chữ số `4` riêng, mỗi chữ số `1`, `2`, `3` riêng):

```mermaid
flowchart LR
    A["(0,0, 0)"] -- "s2 đọc 4" --> B["(0,1, -4)"]
    B -- "s2 đọc 4" --> C["(0,2, -8)"]
    C -- "diff âm: s1 nuốt 'l'" --> D["(1,2, -7)"]
    D -- "s1 đọc 1, 2, 3" --> E["(4,2, -1)"]
    E -- "diff âm: s1 nuốt 'e'" --> F["(5,2, 0)"]
    F --> R(["Hết cả hai, diff = 0: true"])
```

Quyết định tại mỗi trạng thái:

```mermaid
flowchart TD
    S["Trạng thái (i, j, diff)"] --> E{"Hết cả hai chuỗi?"}
    E -- "Có" --> Z(["Đúng khi diff == 0"])
    E -- "Không" --> D1{"s1[i] là chữ số?"}
    D1 -- "Có" --> A1["Thử từng tiền tố số v<br/>diff + v"]
    D1 -- "Không" --> D2{"s2[j] là chữ số?"}
    D2 -- "Có" --> A2["Thử từng tiền tố số v<br/>diff - v"]
    D2 -- "Không" --> D3{"Dấu của diff?"}
    D3 -- "dương" --> P["s2 bỏ một chữ cái<br/>diff - 1"]
    D3 -- "âm" --> N["s1 bỏ một chữ cái<br/>diff + 1"]
    D3 -- "bằng 0" --> M{"s1[i] == s2[j]?"}
    M -- "Có" --> MM["(i+1, j+1, 0)"]
    M -- "Không" --> F(["false"])
```

Vì sao `diff` bị chặn? Một bên chỉ vượt lên trước nhờ một dãy tối đa 3 chữ số (giá trị dưới 1000), và nó không thể đọc tiếp chữ cái của mình khi đang đi trước. Vậy `|diff|` luôn dưới khoảng 1000 cộng độ dài chuỗi, đủ để mã hóa khóa ghi nhớ.

### Các bước giải

1. Định nghĩa `dfs(i, j, diff)` trả về có thể khớp phần còn lại hay không.
2. Nếu `i == n1` và `j == n2`: trả về `diff == 0`.
3. Nếu `s1[i]` là chữ số: với mỗi số `v` tạo từ 1, 2, 3 chữ số tiếp theo, thử `dfs(sau dãy, j, diff + v)`.
4. Ngược lại nếu `s2[j]` là chữ số: tương tự với `diff - v`.
5. Ngược lại nếu `diff > 0`: cần `j < n2`, gọi `dfs(i, j + 1, diff - 1)`; nếu `diff < 0`: cần `i < n1`, gọi `dfs(i + 1, j, diff + 1)`.
6. Ngược lại (`diff == 0`): cần cả hai còn chữ cái và bằng nhau, gọi `dfs(i + 1, j + 1, 0)`.
7. Ghi nhớ kết quả theo `(i, j, diff)`; đáp án là `dfs(0, 0, 0)`.

### Độ phức tạp

- **Thời gian:** O(n1 · n2 · D) với D khoảng 2000 giá trị `diff`; mỗi trạng thái làm O(1) việc (tối đa 3 nhánh chữ số).
- **Bộ nhớ:** O(n1 · n2 · D) cho bảng ghi nhớ trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- **Nén thông tin thừa vào một con số:** thay vì nhớ các ký tự đại diện, chỉ nhớ độ lệch độ dài. Đây là kỹ năng thiết kế trạng thái quan trọng nhất của bài.
- **Đọc tiền tố từng phần** của một dãy số để phủ mọi cách tách mà không cần liệt kê trước.
- Luôn ưu tiên xử lý chữ số trước chữ cái để luật "nuốt chữ cái" chỉ áp dụng khi cả hai bên đều đang đứng ở chữ cái.
- Kiểm tra biên của `diff` trước khi chọn cách lưu ghi nhớ (mảng 3 chiều hay bảng băm).

### Bài nâng cao gợi ý

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044): Wildcard Matching, so khớp với ký tự đại diện bằng DP hai chiều.
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010): Regular Expression Matching, DP trên hai con trỏ với luật đặc biệt.
- [97. Interleaving String](10-quy-hoach-dong.md#p0097): Interleaving String, DP trên hai chỉ số của hai chuỗi.
- [91. Decode Ways](10-quy-hoach-dong.md#p0091): Decode Ways, các cách tách một dãy chữ số.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, String)
- [72. Edit Distance](10-quy-hoach-dong.md#p0072) (Dynamic Programming, String)

---

## <a id="p2063"></a>2063. Vowels of All Substrings

**Độ khó:** Trung bình · **Tag:** Math, String, Dynamic Programming, Combinatorics · [Đề bài trên LeetCode](https://leetcode.com/problems/vowels-of-all-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/2063-vowels-of-all-substrings/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường. Xét **mọi** chuỗi con liên tiếp, đếm số nguyên âm trong từng chuỗi con rồi cộng tất cả lại. Kết quả có thể vượt quá giới hạn số nguyên 32 bit.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi cặp (đầu, cuối), đếm nguyên âm bên trong: O(n³), hoặc O(n²) nếu dùng tổng tiền tố. Với n tới 10^5 thì vẫn quá chậm, vì riêng số chuỗi con đã khoảng 5·10^9.
- **Đảo chiều tổng (kỹ thuật "đóng góp"):** tổng kép "theo từng chuỗi con, đếm nguyên âm" bằng đúng tổng kép "theo từng nguyên âm, đếm số chuỗi con chứa nó". Câu hỏi khó trở thành câu hỏi dễ: *vị trí `i` nằm trong bao nhiêu chuỗi con?*
- Một chuỗi con chứa vị trí `i` khi và chỉ khi điểm đầu nằm trong `0..i` (có `i + 1` cách) **và** điểm cuối nằm trong `i..n-1` (có `n - i` cách). Hai lựa chọn độc lập, nên số chuỗi con là `(i + 1) · (n - i)`.
- Vậy đáp án là tổng `(i + 1) · (n - i)` trên các vị trí là nguyên âm: một vòng lặp O(n), không cần quy hoạch động.
- Cận trên của đáp án vào khoảng n³/6 ≈ 1,7·10^14 nên phải dùng số 64 bit (trong JS, `number` vẫn biểu diễn chính xác vì nhỏ hơn 2^53).

### Kiến thức cần có trước

- Khái niệm chuỗi con liên tiếp và cách đếm chúng: chuỗi độ dài n có n(n+1)/2 chuỗi con.
- Quy tắc nhân trong tổ hợp: hai lựa chọn độc lập thì nhân số cách.
- Ý thức về tràn số khi tích hai số cỡ 10^5.

### Ý tưởng và sơ đồ

Với `"aba"` (n = 3), chỉ hai chữ `a` ở vị trí 0 và 2 đóng góp:

```mermaid
flowchart LR
    W["word = 'aba', n = 3"] --> A0["i = 0, 'a'<br/>đầu: 1 cách, cuối: 3 cách<br/>đóng góp 1 x 3 = 3"]
    W --> B1["i = 1, 'b'<br/>không phải nguyên âm<br/>đóng góp 0"]
    W --> A2["i = 2, 'a'<br/>đầu: 3 cách, cuối: 1 cách<br/>đóng góp 3 x 1 = 3"]
    A0 --> S(["Tổng = 6"])
    B1 --> S
    A2 --> S
```

Vì sao lại là tích? Chuỗi con chứa `i` được xác định bởi hai quyết định tách rời:

```mermaid
flowchart TD
    Q["Chuỗi con [l, r] chứa vị trí i"] --> L{"Chọn điểm đầu l"}
    Q --> R{"Chọn điểm cuối r"}
    L -- "l thuộc 0..i" --> LC["i + 1 cách"]
    R -- "r thuộc i..n-1" --> RC["n - i cách"]
    LC --> P(["Số chuỗi con = (i + 1) x (n - i)"])
    RC --> P
```

### Các bước giải

1. Gán `n = len(word)`, `total = 0` (kiểu 64 bit).
2. Duyệt từng vị trí `i`; nếu ký tự là một trong `a, e, i, o, u` thì cộng `(i + 1) * (n - i)` vào `total`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Kỹ thuật đóng góp (contribution technique):** khi phải tính tổng một đại lượng trên mọi chuỗi con hoặc mảng con, hãy hỏi "mỗi phần tử góp vào bao nhiêu mảng con?" thay vì liệt kê mảng con. Đây là chìa khóa của cả một họ bài khó hơn.
- Số mảng con chứa vị trí `i` là `(i + 1)(n - i)`: công thức nên thuộc lòng.
- Ép kiểu trước khi nhân (`(long)(i + 1) * (n - i)` trong C#), nếu không phép nhân sẽ tràn ở kiểu `int` trước khi được gán sang `long`.
- Tag "Dynamic Programming" gợi ý một lời giải khác: `dp[i]` = tổng nguyên âm của các chuỗi con kết thúc tại `i`, `dp[i] = dp[i-1] + (i + 1 nếu word[i] là nguyên âm)`. Hai cách cho cùng kết quả; cách đóng góp trực tiếp hơn.

### Bài nâng cao gợi ý

- [828. Count Unique Characters of All Substrings of a Given String](10-quy-hoach-dong.md#p0828): vẫn là đóng góp, nhưng phạm vi của mỗi ký tự bị chặn bởi lần xuất hiện trước và sau của chính nó.
- [2262. Total Appeal of A String](10-quy-hoach-dong.md#p2262): biến thể gần, chỉ tính ký tự khác nhau, giải bằng vị trí xuất hiện gần nhất.
- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907): đóng góp của mỗi phần tử khi nó là nhỏ nhất, phạm vi tìm bằng ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [3343. Count Number of Balanced Permutations](10-quy-hoach-dong.md#p3343) (Combinatorics, Dynamic Programming, Math, String)
- [3352. Count K-Reducible Numbers Less Than N](05-toan-va-bit.md#p3352) (Combinatorics, Dynamic Programming, Math, String)
- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Combinatorics, Dynamic Programming, Math)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math, String)
- [458. Poor Pigs](05-toan-va-bit.md#p0458) (Combinatorics, Dynamic Programming, Math)
- [902. Numbers At Most N Given Digit Set](05-toan-va-bit.md#p0902) (Dynamic Programming, Math, String)

---

## <a id="p2075"></a>2075. Decode the Slanted Ciphertext

**Độ khó:** Trung bình · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/decode-the-slanted-ciphertext/) · [Lời giải 4 ngôn ngữ](../../medium/2075-decode-the-slanted-ciphertext/)

### Bài toán hỏi gì

Một thông điệp được viết theo **đường chéo** (đi xuống và sang phải) vào một ma trận có số hàng cho trước, các ô trống được lấp bằng dấu cách, rồi ma trận được đọc **theo từng hàng** thành chuỗi mã hóa. Từ chuỗi mã hóa và số hàng, hãy khôi phục thông điệp gốc (thông điệp gốc không kết thúc bằng dấu cách).

### Cách nghĩ

- **Đừng vội tìm quy luật phức tạp.** Đây là bài mô phỏng: quá trình mã hóa gồm hai bước (ghi chéo, đọc ngang), nên giải mã chỉ là làm ngược lại: dựng lại ma trận, rồi **đọc chéo**.
- **Câu hỏi đầu tiên:** ma trận có bao nhiêu cột? Chuỗi mã hóa là toàn bộ ma trận đọc theo hàng, nên `cols = len(encodedText) / rows`. Không cần dựng ma trận thật: ô `(r, c)` chính là ký tự ở vị trí `r * cols + c`.
- **Câu hỏi thứ hai:** thứ tự ghi chéo là gì? Đường chéo thứ nhất bắt đầu ở `(0, 0)`, đường chéo kế tiếp bắt đầu ở `(0, 1)`, rồi `(0, 2)`... Mỗi đường đi `(r + 1, c + 1)` cho tới khi ra khỏi ma trận. Đọc lại đúng thứ tự đó là ra thông điệp.
- **Bẫy:** ma trận có thêm các dấu cách đệm ở cuối các đường chéo sau cùng. Vì thông điệp gốc không kết thúc bằng dấu cách, ta chỉ cần cắt **dấu cách ở cuối**. Không được cắt dấu cách ở đầu hay ở giữa: chúng có thể thuộc thông điệp thật.

### Kiến thức cần có trước

- Ánh xạ chỉ số 2 chiều sang 1 chiều: `index = r * cols + c`.
- Duyệt ma trận theo đường chéo (xem [6. Zigzag Conversion](#p0006) với kiểu "viết theo hình rồi đọc theo hàng").
- Cắt khoảng trắng cuối chuỗi (`rstrip`, `TrimEnd`).

### Ý tưởng và sơ đồ

Với chuỗi `"ch   ie   pr"` và 3 hàng: dài 12 nên có 4 cột. Ma trận là:

```
c h . .
. i e .
. . p r
```

(dấu `.` là dấu cách). Đọc đường chéo bắt đầu từ từng cột của hàng 0:

```mermaid
flowchart LR
    D0["Chéo từ cột 0:<br/>(0,0) c → (1,1) i → (2,2) p"] --> D1["Chéo từ cột 1:<br/>(0,1) h → (1,2) e → (2,3) r"]
    D1 --> D2["Chéo từ cột 2:<br/>(0,2) ' ' → (1,3) ' '"]
    D2 --> D3["Chéo từ cột 3:<br/>(0,3) ' '"]
    D3 --> R(["'cipher' + 3 dấu cách<br/>cắt cuối → 'cipher'"])
```

Quy trình tổng quát chỉ là hai vòng lặp lồng nhau:

```mermaid
flowchart TD
    A["cols = độ dài / rows"] --> B["start = 0"]
    B --> C{"start < cols?"}
    C -- "Có" --> D["r = 0, c = start<br/>đi chéo khi r < rows và c < cols<br/>ghép encodedText[r*cols + c]"]
    D --> E["start = start + 1"] --> C
    C -- "Không" --> F(["Cắt dấu cách cuối, trả về"])
```

### Các bước giải

1. Tính `cols = len(encodedText) / rows`.
2. Với mỗi `start` từ `0` tới `cols - 1`: đặt `r = 0, c = start`, khi còn trong ma trận thì nối ký tự `encodedText[r * cols + c]` rồi tăng cả `r` lẫn `c`.
3. Cắt các dấu cách ở cuối kết quả và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ô của ma trận được đọc nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Với bài "mã hóa theo quy tắc", hãy **mô phỏng ngược** từng bước thay vì tìm công thức đóng.
- Một ma trận đọc theo hàng là một mảng phẳng; không cần cấp phát mảng 2 chiều.
- Phân biệt dữ liệu thật và **dữ liệu đệm**: chỉ cắt ở nơi đề đảm bảo là đệm (ở đây là cuối chuỗi).
- Trường hợp chuỗi rỗng: `cols = 0`, vòng lặp không chạy, kết quả là chuỗi rỗng.

### Bài nâng cao gợi ý

- [6. Zigzag Conversion](#p0006): viết chuỗi theo hình zigzag rồi đọc theo hàng, chiều ngược lại của cùng ý tưởng.
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498): duyệt ma trận theo đường chéo, đổi chiều xen kẽ.
- [1424. Diagonal Traverse II](12-ma-tran-khoang-mo-phong.md#p1424): duyệt chéo trên mảng răng cưa, cần nhóm theo `r + c`.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Simulation, String)
- [67. Add Binary](#p0067) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Simulation, String)
- [415. Add Strings](#p0415) (Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Simulation, String)

---

## <a id="p2103"></a>2103. Rings and Rods

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/rings-and-rods/) · [Lời giải 4 ngôn ngữ](../../easy/2103-rings-and-rods/)

### Bài toán hỏi gì

Có mười cây cột đánh số 0 đến 9 và các vòng màu đỏ, xanh lá, xanh dương được thả lên cột. Chuỗi đầu vào liệt kê từng vòng theo cặp "chữ màu + số cột". Đếm số cột có đủ cả ba màu.

### Cách nghĩ

- **Ngây thơ:** với mỗi cột, lưu một tập hợp (set) các màu rồi kiểm tra kích thước bằng 3. Hoàn toàn đúng, nhưng có cách gọn hơn.
- **Quan sát:** ta không quan tâm số lượng vòng, chỉ quan tâm **màu nào đã có mặt**. Với chỉ ba màu, tập hợp đó vừa khít trong **3 bit**: đỏ = 1, xanh lá = 2, xanh dương = 4.
- Thêm một màu vào tập = phép **OR** bit. Cột đủ màu khi mặt nạ bằng `1 | 2 | 4 = 7`.
- Đọc chuỗi theo bước 2: ký tự chẵn là màu, ký tự lẻ là số cột.

### Kiến thức cần có trước

- Duyệt chuỗi theo cặp ký tự.
- Phép toán bit `|` (OR) và ý tưởng dùng số nguyên làm tập hợp nhỏ.
- Chuyển chữ số thành số: `c - '0'`.

### Ý tưởng và sơ đồ

Ví dụ `"B0B6G0R6R0R6G9"`:

```mermaid
flowchart LR
    P["Cặp: B0 B6 G0 R6 R0 R6 G9"] --> C0["Cột 0: B|G|R = 4|2|1 = 7"]
    P --> C6["Cột 6: B|R = 5"]
    P --> C9["Cột 9: G = 2"]
    C0 --> K(["Chỉ cột 0 bằng 7 → đáp án 1"])
    C6 --> K
    C9 --> K
```

Xử lý mỗi cặp:

```mermaid
flowchart TD
    A["Đọc màu c = s[i], cột d = s[i+1]"] --> B["bit = 1 nếu R, 2 nếu G, 4 nếu B"]
    B --> C["mask[d] |= bit"]
    C --> D{"Còn cặp?"}
    D -- "Còn" --> A
    D -- "Hết" --> E(["Đếm mask bằng 7"])
```

### Các bước giải

1. Tạo mảng 10 số nguyên `mask`, đều bằng 0.
2. Duyệt `i = 0, 2, 4, ...`: lấy bit của màu `rings[i]`, OR vào `mask[rings[i+1]]`.
3. Đếm số phần tử bằng 7.

### Độ phức tạp

- **Thời gian:** O(n) với n là độ dài chuỗi.
- **Bộ nhớ:** O(1): đúng mười số nguyên.

### Sau bài này bạn nên biết

- Một tập hợp con của vài phần tử cố định có thể lưu bằng **mặt nạ bit**: thêm bằng OR, kiểm tra đủ bằng so sánh với "mặt nạ đầy".
- OR là thao tác **luỹ đẳng**: thêm cùng một màu nhiều lần không làm sai kết quả, nên không cần kiểm tra trùng.
- Khi khoá là một chữ số 0–9, mảng cố định nhanh và gọn hơn bảng băm.

### Bài nâng cao gợi ý

- [1832. Check if the Sentence Is Pangram](01-mang-va-bang-bam.md#p1832): cùng ý tưởng "đủ mọi phần tử" với 26 chữ cái, mặt nạ 26 bit.
- [318. Maximum Product of Word Lengths](05-toan-va-bit.md#p0318): dùng mặt nạ chữ cái để kiểm tra hai từ không có chữ chung trong O(1).
- [771. Jewels and Stones](01-mang-va-bang-bam.md#p0771): bài nhập môn về kiểm tra phần tử thuộc tập hợp.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)

---

## <a id="p2108"></a>2108. Find First Palindromic String in the Array

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/find-first-palindromic-string-in-the-array/) · [Lời giải 4 ngôn ngữ](../../easy/2108-find-first-palindromic-string-in-the-array/)

### Bài toán hỏi gì

Cho một danh sách từ viết thường, trả về từ **đầu tiên** đọc xuôi và đọc ngược giống nhau. Nếu không có từ nào như vậy, trả về chuỗi rỗng.

### Cách nghĩ

- **Cách thẳng nhất:** với mỗi từ, so sánh nó với bản đảo ngược (`w == w[::-1]`). Đúng và ngắn, nhưng mỗi lần tạo thêm một chuỗi mới.
- **Câu hỏi đúng:** một chuỗi là palindrome khi ký tự thứ `i` từ đầu bằng ký tự thứ `i` từ cuối, với mọi `i` tới giữa chuỗi. Đó đúng là việc của **hai con trỏ**: một ở đầu, một ở cuối, cùng tiến vào trong.
- Hai con trỏ còn có lợi thế **dừng sớm**: gặp cặp đầu tiên khác nhau là biết ngay từ đó không phải palindrome, không cần đọc hết.
- Vì đề hỏi từ **đầu tiên**, duyệt theo thứ tự và trả về ngay khi gặp.

### Kiến thức cần có trước

- Duyệt chuỗi bằng chỉ số.
- Mẫu hai con trỏ từ hai đầu, như trong [125. Valid Palindrome](02-hai-con-tro.md#p0125).

### Ý tưởng và sơ đồ

Kiểm tra từ `"racecar"`:

```mermaid
flowchart LR
    A["i=0 'r', j=6 'r': bằng"] --> B["i=1 'a', j=5 'a': bằng"]
    B --> C["i=2 'c', j=4 'c': bằng"]
    C --> D["i=3, j=3: gặp nhau"]
    D --> R(["palindrome"])
```

Luồng xử lý cả danh sách:

```mermaid
flowchart TD
    W["Lấy từ w tiếp theo"] --> P["i = 0, j = len − 1"]
    P --> Q{"i < j và w[i] == w[j]?"}
    Q -- "Có" --> M["i++, j--"] --> Q
    Q -- "Không" --> T{"i ≥ j?"}
    T -- "Có" --> R(["Trả về w"])
    T -- "Không" --> N{"Còn từ?"}
    N -- "Còn" --> W
    N -- "Hết" --> E(["Trả về chuỗi rỗng"])
```

### Các bước giải

1. Với mỗi từ `w` theo thứ tự: đặt `i = 0`, `j = len(w) − 1`.
2. Trong khi `i < j` và `w[i] == w[j]`, tiến `i`, lùi `j`.
3. Nếu `i ≥ j`, mọi cặp đã khớp: trả về `w`.
4. Hết danh sách mà chưa trả về thì trả về `""`.

### Độ phức tạp

- **Thời gian:** O(L), với L là tổng độ dài các từ (mỗi ký tự được so sánh nhiều nhất một lần).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Kiểm tra palindrome bằng hai con trỏ là viên gạch nền cho rất nhiều bài chuỗi.
- Điều kiện dừng `i ≥ j` xử lý gọn cả độ dài chẵn, lẻ và từ một ký tự.
- Khi đề hỏi phần tử "đầu tiên" thoả điều kiện, hãy **trả về sớm** thay vì gom tất cả rồi lọc.

### Bài nâng cao gợi ý

- [125. Valid Palindrome](02-hai-con-tro.md#p0125): palindrome có thêm việc bỏ qua ký tự không phải chữ/số và không phân biệt hoa thường.
- [680. Valid Palindrome II](02-hai-con-tro.md#p0680): được xoá tối đa một ký tự, hai con trỏ cộng một lần rẽ nhánh.
- [9. Palindrome Number](05-toan-va-bit.md#p0009): kiểm tra palindrome trên số nguyên mà không đổi sang chuỗi.

### Bài liên quan (cùng tag)

- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, String, Two Pointers)
- [524. Longest Word in Dictionary through Deleting](02-hai-con-tro.md#p0524) (Array, String, Two Pointers)
- [809. Expressive Words](02-hai-con-tro.md#p0809) (Array, String, Two Pointers)
- [821. Shortest Distance to a Character](02-hai-con-tro.md#p0821) (Array, String, Two Pointers)
- [942. DI String Match](02-hai-con-tro.md#p0942) (Array, String, Two Pointers)
- [1023. Camelcase Matching](02-hai-con-tro.md#p1023) (Array, String, Two Pointers)

---

## <a id="p2109"></a>2109. Adding Spaces to a String

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/adding-spaces-to-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/2109-adding-spaces-to-a-string/)

### Bài toán hỏi gì

Cho một chuỗi và danh sách chỉ số tăng ngặt. Chèn một dấu cách ngay trước ký tự ở mỗi chỉ số đã cho, trả về chuỗi kết quả.

### Cách nghĩ

- **Ngây thơ:** lần lượt chèn từng dấu cách vào chuỗi. Mỗi lần chèn phải dịch toàn bộ phần phía sau (và các chỉ số còn lại cũng bị lệch đi một), nên tổng chi phí là O(n · m), với chuỗi dài 3·10^5 thì quá chậm.
- **Đổi góc nhìn:** đừng sửa chuỗi cũ, hãy **xây chuỗi mới một lần**. Các chỉ số cắt chuỗi thành những lát liên tiếp; kết quả chính là các lát đó nối với nhau bởi đúng một dấu cách.
- Vì danh sách chỉ số đã tăng dần, ta chỉ cần một con trỏ `prev` trong chuỗi và duyệt danh sách chỉ số: đây là mẫu **hai con trỏ** đi song song trên hai dãy.
- Chỉ số 0 tạo ra một lát rỗng ở đầu, và khi nối lại sẽ cho một dấu cách đứng đầu, đúng như yêu cầu, không cần xử lý riêng.

### Kiến thức cần có trước

- Cắt chuỗi (slice) và nối chuỗi.
- Chi phí của việc nối chuỗi lặp lại: dùng `join` hoặc `StringBuilder` thay vì `+=` trong vòng lặp ở các ngôn ngữ có chuỗi bất biến.

### Ý tưởng và sơ đồ

Ví dụ `s = "icodeinpython"`, `spaces = [1, 5, 7, 9]`:

```mermaid
flowchart LR
    S["icodeinpython"] --> A["s[0:1] = 'i'"]
    S --> B["s[1:5] = 'code'"]
    S --> C["s[5:7] = 'in'"]
    S --> D["s[7:9] = 'py'"]
    S --> E["s[9:] = 'thon'"]
    A --> J(["nối bằng ' ' → 'i code in py thon'"])
    B --> J
    C --> J
    D --> J
    E --> J
```

Vòng lặp chính:

```mermaid
flowchart TD
    P["prev = 0"] --> Q{"Còn chỉ số idx?"}
    Q -- "Còn" --> A["thêm s[prev:idx]<br/>prev = idx"] --> Q
    Q -- "Hết" --> T["thêm s[prev:]"] --> R(["nối các lát bằng một dấu cách"])
```

### Các bước giải

1. `prev = 0`, danh sách `parts` rỗng (hoặc một `StringBuilder`).
2. Với mỗi `idx` trong `spaces`: thêm `s[prev:idx]`, gán `prev = idx`.
3. Thêm phần đuôi `s[prev:]`.
4. Nối các phần bằng một dấu cách.

### Độ phức tạp

- **Thời gian:** O(n + m), với n là độ dài chuỗi và m là số dấu cách.
- **Bộ nhớ:** O(n + m) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi phải chèn hoặc xoá nhiều chỗ trong một chuỗi/mảng, hãy **xây kết quả mới trong một lượt** thay vì sửa tại chỗ từng lần.
- Danh sách chỉ số đã sắp xếp cho phép duyệt song song bằng hai con trỏ, không cần tra cứu.
- Lát rỗng là bạn, không phải kẻ thù: nó tự xử lý trường hợp chỉ số 0.

### Bài nâng cao gợi ý

- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): tách và ghép lại các từ với đúng một dấu cách.
- [1592. Rearrange Spaces Between Words](01-mang-va-bang-bam.md#p1592): phân bổ lại dấu cách giữa các từ.
- [88. Merge Sorted Array](02-hai-con-tro.md#p0088): hai con trỏ đi song song trên hai dãy đã sắp xếp để xây kết quả.

### Bài liên quan (cùng tag)

- [68. Text Justification](#p0068) (Array, Simulation, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, String, Two Pointers)
- [524. Longest Word in Dictionary through Deleting](02-hai-con-tro.md#p0524) (Array, String, Two Pointers)
- [809. Expressive Words](02-hai-con-tro.md#p0809) (Array, String, Two Pointers)
- [821. Shortest Distance to a Character](02-hai-con-tro.md#p0821) (Array, String, Two Pointers)
- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Simulation, Two Pointers)

---

## <a id="p2114"></a>2114. Maximum Number of Words Found in Sentences

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-words-found-in-sentences/) · [Lời giải 4 ngôn ngữ](../../easy/2114-maximum-number-of-words-found-in-sentences/)

### Bài toán hỏi gì

Cho một danh sách các câu, mỗi câu gồm các từ cách nhau đúng một dấu cách và không có dấu cách thừa ở hai đầu. Hãy cho biết câu dài nhất (tính theo số từ) có bao nhiêu từ.

### Cách nghĩ

- **Ngây thơ:** tách mỗi câu bằng `split(" ")` rồi lấy độ dài. Cách này đúng và cũng là O(tổng độ dài), nhưng tạo ra rất nhiều chuỗi con chỉ để đếm.
- **Quan sát:** đề bảo đảm giữa hai từ liền kề có **đúng một** dấu cách và hai đầu không có dấu cách. Vậy số từ luôn bằng **số dấu cách + 1**, giống như số cột của hàng rào bằng số khoảng trống cộng một.
- Bài toán quy về đếm một ký tự trong chuỗi, rồi lấy giá trị lớn nhất. Không cần cấu trúc dữ liệu nào.
- Điều đáng học ở đây là **đọc kỹ ràng buộc định dạng**: chính lời bảo đảm "một dấu cách, không thừa ở đầu cuối" cho phép công thức đơn giản. Nếu đề cho phép nhiều dấu cách liên tiếp, công thức này sai và ta phải đếm "điểm bắt đầu từ" (xem [434. Number of Segments in a String](#p0434)).

### Kiến thức cần có trước

- Duyệt chuỗi theo từng ký tự.
- Lấy giá trị lớn nhất khi duyệt một danh sách.

### Ý tưởng và sơ đồ

Với câu `"i think so too"`: có 3 dấu cách nên có 4 từ.

```mermaid
flowchart LR
    S["i _ think _ so _ too"] --> C["đếm dấu cách: 3"]
    C --> W["số từ = 3 + 1 = 4"]
```

Toàn bộ thuật toán là một vòng lặp cập nhật giá trị lớn nhất:

```mermaid
flowchart TD
    A["best = 0"] --> B["Lấy câu tiếp theo"]
    B --> C["words = số dấu cách + 1"]
    C --> D{"words > best?"}
    D -- "Có" --> E["best = words"]
    D -- "Không" --> F{"Còn câu?"}
    E --> F
    F -- "Còn" --> B
    F -- "Hết" --> R(["Trả về best"])
```

### Các bước giải

1. Đặt `best = 0`.
2. Với mỗi câu, đếm số dấu cách, cộng 1 để được số từ.
3. Cập nhật `best` nếu số từ lớn hơn.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(L), với L là tổng độ dài các câu: mỗi ký tự được đọc một lần.
- **Bộ nhớ:** O(1), không tạo chuỗi con nào.

### Sau bài này bạn nên biết

- Khi các phần tử được phân cách bởi **đúng một** dấu phân cách, số phần tử = số dấu phân cách + 1.
- Luôn kiểm tra xem lời bảo đảm định dạng của đề có thật sự đúng không trước khi dùng công thức rút gọn; với dữ liệu "bẩn" (nhiều dấu cách, dấu cách đầu cuối) phải đếm theo ranh giới từ.
- `split` tiện nhưng tốn bộ nhớ; với bài chỉ cần đếm, đếm trực tiếp là đủ.

### Bài nâng cao gợi ý

- [58. Length of Last Word](#p0058): tìm độ dài từ cuối cùng, phải xử lý dấu cách thừa ở cuối.
- [434. Number of Segments in a String](#p0434): đếm từ khi có thể có nhiều dấu cách liên tiếp; đếm "vị trí bắt đầu một từ".
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): đảo thứ tự các từ, luyện tách từ cẩn thận khi định dạng không sạch.
- [1816. Truncate Sentence](#p1816): giữ k từ đầu, cũng dựa trên việc đếm dấu cách.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p2124"></a>2124. Check if All A's Appears Before All B's

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/) · [Lời giải 4 ngôn ngữ](../../easy/2124-check-if-all-as-appears-before-all-bs/)

### Bài toán hỏi gì

Một chuỗi chỉ gồm chữ `a` và `b`. Hỏi có phải mọi chữ `a` đều đứng bên trái mọi chữ `b` không (chuỗi chỉ có một loại chữ cũng tính là đúng).

### Cách nghĩ

- **Ngây thơ:** với mỗi `a`, kiểm tra không có `b` nào đứng trước nó: O(n²).
- **Cách tốt hơn:** chuỗi hợp lệ phải có dạng `aa...abb...b`. Ghi nhớ "đã gặp `b` chưa"; nếu đã gặp `b` mà lại thấy `a` thì sai. Một lần duyệt, O(n).
- **Quan sát gọn hơn nữa:** nếu có một `a` đứng sau một `b`, thì đi từ chữ `b` đó tới chữ `a` đó, chắc chắn có một chỗ chuỗi **đổi từ `b` sang `a`**, tức là xuất hiện cặp liền kề `"ba"`. Ngược lại, có `"ba"` thì hiển nhiên vi phạm. Vậy câu trả lời chỉ là: *chuỗi không chứa `"ba"`*.
- Đây là mẫu chung: điều kiện "toàn cục" về thứ tự trên một chuỗi hai loại ký tự thường tương đương với một điều kiện "cục bộ" giữa hai phần tử kề nhau.

### Kiến thức cần có trước

- Duyệt chuỗi và so sánh ký tự kề nhau.
- Hàm tìm chuỗi con có sẵn (`in`, `includes`, `Contains`).

### Ý tưởng và sơ đồ

Chuỗi hợp lệ chỉ đổi chữ đúng một lần, từ `a` sang `b`:

```mermaid
stateDiagram-v2
    [*] --> DangA : bắt đầu
    DangA --> DangA : gặp a
    DangA --> DangB : gặp b
    DangB --> DangB : gặp b
    DangB --> Sai : gặp a (cặp ba)
    DangA --> [*] : hết chuỗi, đúng
    DangB --> [*] : hết chuỗi, đúng
```

Ví dụ `"abab"`: cặp `"ba"` xuất hiện ở vị trí 1-2 nên trả về `false`.

```mermaid
flowchart LR
    A["a b a b"] --> B["các cặp kề: ab, ba, ab"]
    B --> C{"có ba?"}
    C -- "Có" --> F(["false"])
```

### Các bước giải

1. Kiểm tra chuỗi có chứa `"ba"` hay không.
2. Trả về `true` nếu không chứa, `false` nếu có.

### Độ phức tạp

- **Thời gian:** O(n): tìm một mẫu độ dài 2.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Chuỗi "được sắp xếp" (mọi `a` trước mọi `b`) tương đương với "không có cặp kề nào bị ngược", y như mảng đã sắp xếp khi mọi cặp kề đều đúng thứ tự.
- Cách nghĩ bằng **máy trạng thái** nhỏ (đang ở vùng `a` / vùng `b`) giúp giải các biến thể khó hơn.
- Khi điều kiện bị vi phạm, hãy hỏi: *đâu là chỗ nhỏ nhất mà vi phạm lộ ra?* Thường là một cặp kề.

### Bài nâng cao gợi ý

- [1784. Check if Binary String Has at Most One Segment of Ones](#p1784): cùng ý tưởng, kiểm tra một mẫu kề nhau.
- [1653. Minimum Deletions to Make String Balanced](11-tham-lam.md#p1653): không chỉ kiểm tra mà phải xoá ít nhất để chuỗi có dạng `a...ab...b`.
- [926. Flip String to Monotone Increasing](10-quy-hoach-dong.md#p0926): biến thể với phép lật bit, giải bằng DP hoặc tổng tiền tố.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2129"></a>2129. Capitalize the Title

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/capitalize-the-title/) · [Lời giải 4 ngôn ngữ](../../easy/2129-capitalize-the-title/)

### Bài toán hỏi gì

Cho một tiêu đề gồm các từ cách nhau bởi đúng một dấu cách. Viết lại tiêu đề sao cho từ ngắn (một hoặc hai chữ cái) viết thường toàn bộ, còn từ dài từ ba chữ cái trở lên thì viết hoa chữ đầu và viết thường phần còn lại.

### Cách nghĩ

- **Nhận ra tính độc lập:** cách viết của mỗi từ chỉ phụ thuộc vào chính từ đó (độ dài của nó), không phụ thuộc vị trí hay các từ xung quanh. Vậy bài toán tách thành "xử lý từng từ rồi ghép lại".
- **Chuẩn hoá trước, sửa sau:** thay vì xét từng ký tự xem đang hoa hay thường, ta hạ toàn bộ từ xuống chữ thường trước. Khi đó chỉ còn một quyết định duy nhất: có viết hoa chữ cái đầu hay không, dựa vào độ dài.
- **Cái bẫy nhỏ:** quy tắc là "độ dài ≤ 2 thì viết thường", nên từ ba chữ cái như `abc` phải thành `Abc`. Nhầm mốc 2 và 3 là lỗi phổ biến.
- Không cần cấu trúc dữ liệu đặc biệt; điều đáng học là thói quen **chuẩn hoá dữ liệu về một dạng** trước khi áp quy tắc, giúp số trường hợp phải xét giảm hẳn.

### Kiến thức cần có trước

- Tách chuỗi theo dấu cách và ghép lại (`split` / `join`).
- Đổi hoa thường: `lower()` / `toLowerCase()` / `ToLowerInvariant()` và tương tự cho chữ hoa.
- Chuỗi bất biến trong Python, JS, C#: mỗi lần "sửa" là tạo chuỗi mới, nên gom các mảnh rồi ghép một lần.

### Ý tưởng và sơ đồ

Mỗi từ đi qua cùng một "dây chuyền" nhỏ:

```mermaid
flowchart TD
    W["Lấy một từ w"] --> L["w = chữ thường của w"]
    L --> Q{"len(w) ≤ 2?"}
    Q -- "Có" --> K["Giữ nguyên w"]
    Q -- "Không" --> U["Viết hoa w[0]"]
    K --> J["Đưa vào danh sách kết quả"]
    U --> J
```

Ví dụ với tiêu đề `"i lOve leetcode"`:

```mermaid
flowchart LR
    A["'i'<br/>độ dài 1"] --> A2["'i'"]
    B["'lOve'<br/>độ dài 4"] --> B2["'Love'"]
    C["'leetcode'<br/>độ dài 8"] --> C2["'Leetcode'"]
    A2 --> R(["'i Love Leetcode'"])
    B2 --> R
    C2 --> R
```

### Các bước giải

1. Tách tiêu đề theo dấu cách thành danh sách từ.
2. Với mỗi từ: đổi toàn bộ sang chữ thường; nếu độ dài ≥ 3 thì viết hoa ký tự đầu.
3. Ghép các từ lại bằng một dấu cách và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xử lý một số lần cố định.
- **Bộ nhớ:** O(n) cho danh sách từ và chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi mỗi phần tử được xử lý độc lập, hãy viết một hàm nhỏ cho **một** phần tử rồi áp lên cả danh sách (`map`).
- **Chuẩn hoá trước** (đưa về chữ thường) giúp giảm số nhánh `if`.
- Đề đảm bảo các từ cách nhau đúng một dấu cách; nếu có nhiều dấu cách liên tiếp, `split(" ")` sẽ sinh ra từ rỗng, cần cẩn thận khi tái sử dụng mẫu này.
- Trong C#, dùng các hàm `...Invariant` để kết quả không phụ thuộc ngôn ngữ của máy.

### Bài nâng cao gợi ý

- [520. Detect Capital](#p0520): kiểm tra ngược lại, một từ có dùng chữ hoa đúng quy tắc hay không.
- [709. To Lower Case](#p0709): tự cài đặt phép hạ chữ thường để hiểu bản chất mã ký tự.
- [1816. Truncate Sentence](#p1816): một bài tách từ và ghép lại khác, luyện cùng thao tác `split`/`join`.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2138"></a>2138. Divide a String Into Groups of Size k

**Độ khó:** Dễ · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/) · [Lời giải 4 ngôn ngữ](../../easy/2138-divide-a-string-into-groups-of-size-k/)

### Bài toán hỏi gì

Cắt một xâu thành các nhóm liên tiếp, mỗi nhóm dài `k` ký tự. Nếu nhóm cuối không đủ `k` ký tự thì thêm ký tự lấp đầy cho trước vào bên phải cho đủ. Trả về danh sách các nhóm.

### Cách nghĩ

- Đây là bài **mô phỏng** trực tiếp; điều đáng học là cách viết gọn và không sai biên.
- **Có bao nhiêu nhóm?** `ceil(n / k)`, viết bằng số nguyên là `(n + k - 1) / k`. Công thức làm tròn lên này xuất hiện rất thường xuyên.
- **Nhóm nào cần lấp đầy?** Chỉ nhóm cuối có thể thiếu. Thay vì viết nhánh `if` riêng cho nhóm cuối, ta luôn thêm `k - len(nhóm)` ký tự lấp đầy: với nhóm đủ thì con số này bằng 0, nên một công thức xử lý mọi trường hợp.
- Các hàm cắt xâu (`s[i:i+k]`, `slice`) tự dừng ở cuối xâu nếu vượt quá, nên không cần `min` trong Python/JS; trong C#, `Substring` thì cần tính độ dài thật bằng `Math.Min`.

### Kiến thức cần có trước

- Cắt xâu con theo chỉ số.
- Lặp với bước nhảy `k` (`range(0, n, k)`).
- Phép chia làm tròn lên với số nguyên.

### Ý tưởng và sơ đồ

Ví dụ `s = "abcdefghij"`, `k = 3`, lấp bằng `'x'`:

```mermaid
flowchart LR
    S["'abcdefghij'<br/>n = 10, k = 3"] --> G1["i = 0: 'abc'"]
    S --> G2["i = 3: 'def'"]
    S --> G3["i = 6: 'ghi'"]
    S --> G4["i = 9: 'j'<br/>thiếu 2 → 'jxx'"]
    G1 --> R(["['abc', 'def', 'ghi', 'jxx']"])
    G2 --> R
    G3 --> R
    G4 --> R
```

Quy tắc cho mỗi nhóm:

```mermaid
flowchart TD
    A["part = s[i : i + k]"] --> B["pad = k - len(part)"]
    B --> C["Nhóm = part + fill × pad"]
    C --> D{"Còn i < n?"}
    D -- "Có, i += k" --> A
    D -- "Không" --> E(["Trả về danh sách"])
```

### Các bước giải

1. Duyệt `i = 0, k, 2k, ...` khi `i < n`.
2. Lấy `part = s[i : i + k]` (tự cắt ngắn ở cuối xâu).
3. Thêm `k - len(part)` ký tự `fill` vào cuối `part` và đưa vào kết quả.
4. Trả về danh sách nhóm.

### Độ phức tạp

- **Thời gian:** O(n + k): mỗi ký tự được chép một lần, cộng tối đa `k - 1` ký tự lấp đầy.
- **Bộ nhớ:** O(n + k) cho kết quả.

### Sau bài này bạn nên biết

- Số nhóm khi chia `n` phần tử thành nhóm `k`: `(n + k - 1) / k`.
- Viết một công thức dùng chung cho mọi nhóm (`pad` có thể bằng 0) thay vì nhánh riêng cho nhóm cuối giúp mã ngắn và ít lỗi.
- Biết hàm cắt xâu của từng ngôn ngữ xử lý chỉ số vượt biên ra sao: Python/JS cắt ngắn, C# `Substring` ném lỗi.
- C# có sẵn `PadRight(k, fill)`, Python/JS dùng phép nhân/`repeat` xâu.

### Bài nâng cao gợi ý

- [482. License Key Formatting](#p0482): chia nhóm từ phải sang trái và chèn dấu gạch, cần xử lý nhóm đầu ngắn.
- [1694. Reformat Phone Number](#p1694): chia thành nhóm 3 nhưng có luật đặc biệt cho phần đuôi.
- [68. Text Justification](#p0068): chia từ thành dòng và lấp khoảng trắng, phiên bản khó của việc "lấp đầy cho đủ độ dài".

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Simulation, String)
- [67. Add Binary](#p0067) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Simulation, String)
- [415. Add Strings](#p0415) (Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Simulation, String)

---

## <a id="p2182"></a>2182. Construct String With Repeat Limit

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Greedy, Heap (Priority Queue), Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-string-with-repeat-limit/) · [Lời giải 4 ngôn ngữ](../../medium/2182-construct-string-with-repeat-limit/)

### Bài toán hỏi gì

Dùng các chữ cái của chuỗi `s` (mỗi chữ không quá số lần nó xuất hiện, không bắt buộc dùng hết), hãy ghép thành chuỗi **lớn nhất theo thứ tự từ điển** sao cho không chữ nào lặp liên tiếp quá `repeatLimit` lần.

### Cách nghĩ

- **Ngây thơ:** sinh mọi cách sắp xếp rồi chọn chuỗi lớn nhất hợp lệ: bùng nổ giai thừa.
- **Thứ tự từ điển thưởng cho vị trí đầu:** chuỗi lớn hơn là chuỗi có ký tự lớn hơn ở vị trí khác nhau **đầu tiên**. Vậy ở mỗi vị trí, đặt ký tự lớn nhất còn được phép đặt luôn là đúng, đây là tín hiệu của **tham lam**.
- Áp dụng: viết chữ lớn nhất còn lại càng nhiều càng tốt, tức `min(số còn lại, repeatLimit)` lần.
- **Câu hỏi then chốt:** nếu chữ lớn nhất vẫn còn mà đã chạm giới hạn thì sao? Bắt buộc chen một chữ nhỏ hơn. Chen **chữ nào** và **bao nhiêu**? Chen đúng **một** chữ, và là chữ lớn nhất trong các chữ nhỏ hơn còn lại; chen nhiều hơn một chữ chỉ làm chậm việc quay lại chữ lớn, khiến chuỗi nhỏ đi.
- Nếu không còn chữ nhỏ hơn nào để chen, các bản sao còn lại của chữ lớn không thể đặt được nữa: dừng. Đây là lý do đề cho phép không dùng hết chữ cái.
- Chỉ có 26 chữ cái, nên thay vì hàng đợi ưu tiên, dùng **mảng đếm** với một con trỏ `i` đi từ `z` xuống `a`.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử.
- So sánh chuỗi theo thứ tự từ điển.
- Tư duy tham lam "đặt thứ tốt nhất có thể ở mỗi vị trí", như ở bài sắp xếp lại chuỗi để không có hai ký tự kề nhau trùng nhau.

### Ý tưởng và sơ đồ

Ví dụ `s = "cczazcc"`, `repeatLimit = 3`: đếm được `z:2, c:4, a:1`.

```mermaid
flowchart LR
    A["Viết zz<br/>z hết"] --> B["Viết ccc<br/>c còn 1"]
    B --> C["Chen một a<br/>a hết"]
    C --> D["Viết c<br/>c hết"]
    D --> R(["zzcccac"])
```

Vòng quyết định ở mỗi bước:

```mermaid
flowchart TD
    S["i = chữ lớn nhất"] --> Q{"cnt[i] = 0?"}
    Q -- "Có" --> DOWN["i giảm 1"] --> S
    Q -- "Không" --> W["Viết min(cnt[i], limit) chữ i"]
    W --> L{"cnt[i] còn?"}
    L -- "Không" --> S
    L -- "Còn" --> J{"Có chữ j nhỏ hơn i còn lại?"}
    J -- "Không" --> STOP(["Dừng, trả về chuỗi"])
    J -- "Có, lấy j lớn nhất" --> SEP["Viết đúng một chữ j"] --> S
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi chữ cái.
2. `i = 25`. Trong khi `i >= 0`:
   - nếu `cnt[i] = 0` thì giảm `i`;
   - ngược lại viết `min(cnt[i], repeatLimit)` chữ `i`, trừ số đếm;
   - nếu chữ `i` vẫn còn, tìm `j < i` lớn nhất có `cnt[j] > 0`; không có thì dừng, có thì viết một chữ `j`.
3. Trả về chuỗi đã ghép.

### Độ phức tạp

- **Thời gian:** O(26 · n) trong trường hợp xấu nhất (mỗi lần chen quét tối đa 26 chữ), thực tế gần O(n).
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- **Lớn nhất theo từ điển → tham lam từ trái sang phải**: chọn ký tự tốt nhất cho vị trí hiện tại mà vẫn không vi phạm ràng buộc.
- Khi bị ràng buộc buộc phải "nhường", hãy nhường **ít nhất có thể** (một ký tự) để sớm quay lại lựa chọn tốt nhất.
- Bảng chữ cái nhỏ (26) cho phép thay hàng đợi ưu tiên bằng mảng đếm và một con trỏ.
- Bẫy hay gặp: quên trường hợp không còn chữ nhỏ hơn để chen, dẫn đến vòng lặp vô hạn hoặc vi phạm giới hạn.

### Bài nâng cao gợi ý

- [767. Reorganize String](11-tham-lam.md#p0767): không cho hai ký tự kề nhau trùng nhau, cùng ý tưởng xen kẽ ký tự nhiều nhất.
- [984. String Without AAA or BBB](#p0984): giới hạn lặp liên tiếp với hai chữ cái, tham lam theo số lượng còn lại.
- [1405. Longest Happy String](#p1405): mở rộng lên ba chữ cái với giới hạn lặp, dùng hàng đợi ưu tiên.
- [621. Task Scheduler](11-tham-lam.md#p0621): ràng buộc khoảng cách giữa các tác vụ giống nhau, phải chen tác vụ khác hoặc thời gian nghỉ.

### Bài liên quan (cùng tag)

- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Greedy, Hash Table, Heap (Priority Queue), String)
- [3081. Replace Question Marks in String to Minimize Its Value](11-tham-lam.md#p3081) (Counting, Greedy, Hash Table, Heap (Priority Queue), String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, Heap (Priority Queue), String)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Counting, Greedy, Hash Table, Heap (Priority Queue))
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, Hash Table, Heap (Priority Queue), String)
- [1054. Distant Barcodes](11-tham-lam.md#p1054) (Counting, Greedy, Hash Table, Heap (Priority Queue))

---

## <a id="p2185"></a>2185. Counting Words With a Given Prefix

**Độ khó:** Dễ · **Tag:** Array, String, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/counting-words-with-a-given-prefix/) · [Lời giải 4 ngôn ngữ](../../easy/2185-counting-words-with-a-given-prefix/)

### Bài toán hỏi gì

Cho một danh sách từ và một chuỗi tiền tố, đếm xem có bao nhiêu từ **bắt đầu bằng** tiền tố đó.

### Cách nghĩ

- Mỗi từ chỉ cần trả lời một câu hỏi có/không: các ký tự đầu của nó có trùng với tiền tố không? Không có liên hệ nào giữa các từ, nên duyệt lần lượt là đủ.
- Mọi ngôn ngữ đều có sẵn phép kiểm tra tiền tố (`startswith`, `startsWith`, `StartsWith`). Phép này tự xử lý trường hợp từ ngắn hơn tiền tố (trả về sai).
- **Khi nào cần nhiều hơn?** Nếu phải hỏi **nhiều tiền tố khác nhau** trên cùng một danh sách từ, việc so sánh lại từng từ cho mỗi câu hỏi sẽ lặp công. Lúc đó hãy dựng **cây tiền tố (Trie)** một lần, mỗi nút lưu số từ đi qua nó; mỗi câu hỏi chỉ còn O(độ dài tiền tố). Với một câu hỏi duy nhất như bài này, Trie là thừa.

### Kiến thức cần có trước

- Duyệt mảng chuỗi và so sánh ký tự.
- Hàm kiểm tra tiền tố của thư viện chuẩn (C# nên dùng `StringComparison.Ordinal` để so sánh đúng từng ký tự).

### Ý tưởng và sơ đồ

Ví dụ danh sách `pay, attention, practice, attend` với tiền tố `at`:

```mermaid
flowchart LR
    A["pay: p khác a<br/>không"] --> B["attention: at<br/>có, đếm 1"]
    B --> C["practice: p khác a<br/>không"]
    C --> D["attend: at<br/>có, đếm 2"]
    D --> R(["Kết quả 2"])
```

So sánh với hướng dùng Trie khi có nhiều truy vấn:

```mermaid
flowchart TD
    Q{"Có bao nhiêu tiền tố cần hỏi?"} -- "Một" --> S["Duyệt từng từ, kiểm tra startsWith<br/>O(n · m)"]
    Q -- "Rất nhiều" --> T["Dựng Trie, mỗi nút đếm số từ đi qua<br/>mỗi truy vấn O(m)"]
```

### Các bước giải

1. `count = 0`.
2. Với mỗi từ, nếu nó bắt đầu bằng `pref` thì tăng `count`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n · m), n là số từ, m là độ dài tiền tố (mỗi lần so sánh dừng sau tối đa m ký tự).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Kiểm tra tiền tố chỉ cần so sánh m ký tự đầu, không phụ thuộc độ dài từ.
- Chọn cấu trúc dữ liệu theo **số lượng truy vấn**: một truy vấn thì duyệt thẳng, nhiều truy vấn thì tiền xử lý (Trie).
- Trong C#, `StartsWith(string)` mặc định so sánh theo văn hóa (culture); dùng `StringComparison.Ordinal` để vừa nhanh vừa đúng nghĩa.

### Bài nâng cao gợi ý

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014): tìm tiền tố chung dài nhất của cả danh sách.
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208): cấu trúc chuyên cho truy vấn tiền tố lặp lại.
- [1455. Check If a Word Occurs As a Prefix of Any Word in a Sentence](#p1455): cùng phép kiểm tra tiền tố, trên các từ của một câu.

### Bài liên quan (cùng tag)

- [1023. Camelcase Matching](02-hai-con-tro.md#p1023) (Array, String, String Matching)
- [1408. String Matching in an Array](#p1408) (Array, String, String Matching)
- [2301. Match Substring After Replacement](#p2301) (Array, String, String Matching)
- [3042. Count Prefix and Suffix Pairs I](16-cay-tien-to-trie.md#p3042) (Array, String, String Matching)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Array, String, String Matching)
- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Array, String, String Matching)

---

## <a id="p2186"></a>2186. Minimum Number of Steps to Make Two Strings Anagram II

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2186-minimum-number-of-steps-to-make-two-strings-anagram-ii/)

### Bài toán hỏi gì

Mỗi bước được **thêm** một chữ cái bất kỳ vào cuối một trong hai chuỗi. Tìm số bước ít nhất để hai chuỗi trở thành đảo chữ (anagram) của nhau, tức có cùng số lượng mỗi chữ cái.

### Cách nghĩ

- **Đảo chữ chỉ quan tâm số lượng**, không quan tâm thứ tự. Vì vậy cả bài thu về hai bảng đếm 26 chữ cái.
- **Câu hỏi then chốt:** với một chữ cái `c`, cần bao nhiêu bước? Ta chỉ được thêm, không được xóa. Nếu `s` có 3 chữ `e` còn `t` có 1, cách duy nhất để cân bằng là thêm 2 chữ `e` vào `t`. Thêm vào cả hai bên chỉ tốn thêm bước mà không có lợi.
- Các chữ cái **độc lập** nhau: thêm chữ `e` không ảnh hưởng chữ `a`. Vậy đáp án là tổng `|đếm trong s - đếm trong t|` qua 26 chữ cái.
- So sánh với bài phiên bản I (được thay ký tự trong một chuỗi cùng độ dài): ở đó mỗi bước sửa một chỗ thừa và một chỗ thiếu cùng lúc, nên đáp án chỉ bằng nửa tổng chênh lệch. Đọc kỹ "phép biến đổi được phép" quyết định công thức.

### Kiến thức cần có trước

- Đếm tần suất ký tự bằng mảng 26 phần tử.
- Khái niệm đảo chữ như ở [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) và bài kiểm tra hai chuỗi là đảo chữ của nhau.

### Ý tưởng và sơ đồ

Ví dụ `s = "leetcode"`, `t = "coats"`: chênh lệch từng chữ (s trừ t).

```mermaid
flowchart LR
    A["l: 1 - 0 = 1"] --> B["e: 3 - 0 = 3"]
    B --> C["t: 1 - 1 = 0"]
    C --> D["c: 1 - 1 = 0"]
    D --> E["o: 1 - 1 = 0"]
    E --> F["d: 1 - 0 = 1"]
    F --> G["a: 0 - 1 = -1"]
    G --> H["s: 0 - 1 = -1"]
    H --> R(["Tổng trị tuyệt đối = 7"])
```

Một mảng `diff` duy nhất là đủ: cộng khi gặp chữ trong `s`, trừ khi gặp chữ trong `t`.

```mermaid
flowchart TD
    S["diff = 26 số 0"] --> A["Duyệt s: diff[c] += 1"]
    A --> B["Duyệt t: diff[c] -= 1"]
    B --> C["Đáp án = tổng |diff[c]|"]
```

### Các bước giải

1. Tạo mảng `diff` 26 phần tử bằng 0.
2. Với mỗi ký tự của `s`, tăng `diff`; với mỗi ký tự của `t`, giảm `diff`.
3. Trả về tổng giá trị tuyệt đối của `diff`.

### Độ phức tạp

- **Thời gian:** O(|s| + |t|), mỗi ký tự xử lý một lần.
- **Bộ nhớ:** O(1), chỉ 26 bộ đếm.

### Sau bài này bạn nên biết

- Bài về đảo chữ hầu như luôn quy về **so sánh bảng đếm**.
- Một mảng chênh lệch (cộng bên này, trừ bên kia) gọn hơn hai bảng đếm riêng.
- Khi các thành phần độc lập, đáp án tối ưu tổng thể là tổng các đáp án tối ưu từng thành phần.
- Chú ý phép biến đổi: **thêm** (bài này) cho tổng chênh lệch, **thay thế** (bài phiên bản I) cho nửa tổng chênh lệch.

### Bài nâng cao gợi ý

- [242. Valid Anagram](01-mang-va-bang-bam.md#p0242): kiểm tra hai chuỗi có phải đảo chữ, nền tảng của bảng đếm.
- [1347. Minimum Number of Steps to Make Two Strings Anagram](01-mang-va-bang-bam.md#p1347): phiên bản I, mỗi bước thay một ký tự.
- [438. Find All Anagrams in a String](03-cua-so-truot.md#p0438): so sánh bảng đếm trên cửa sổ trượt.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p2194"></a>2194. Cells in a Range on an Excel Sheet

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/cells-in-a-range-on-an-excel-sheet/) · [Lời giải 4 ngôn ngữ](../../easy/2194-cells-in-a-range-on-an-excel-sheet/)

### Bài toán hỏi gì

Một vùng ô trên bảng tính được viết dạng `"B2:D5"` (cột một chữ cái, hàng một chữ số). Liệt kê mọi ô trong hình chữ nhật đó, đi hết cột này sang cột khác, trong mỗi cột thì từ hàng trên xuống hàng dưới.

### Cách nghĩ

- Chuỗi đầu vào có **khuôn cố định** `<cột><hàng>:<cột><hàng>`, nên không cần tách chuỗi phức tạp: bốn thông tin nằm ở các vị trí 0, 1, 3, 4.
- Chữ cái `A..Z` và chữ số `1..9` đều **liên tiếp trong bảng mã ký tự**, nên có thể lặp trực tiếp trên mã ký tự thay vì đổi qua lại giữa số và chữ.
- Thứ tự yêu cầu là "theo cột trước": vòng ngoài là cột, vòng trong là hàng. Đảo hai vòng sẽ cho thứ tự theo hàng, sai đề.

### Kiến thức cần có trước

- Mã ký tự: `ord`/`chr` trong Python, `charCodeAt`/`String.fromCharCode` trong JS, phép `++` trên `char` trong C#.
- Hai vòng lặp lồng nhau và ảnh hưởng của thứ tự lồng tới thứ tự kết quả.

### Ý tưởng và sơ đồ

Ví dụ `"K1:L2"`:

```mermaid
flowchart LR
    S["K1:L2<br/>cột K..L, hàng 1..2"] --> C1["cột K: K1, K2"]
    C1 --> C2["cột L: L1, L2"]
    C2 --> R(["[K1, K2, L1, L2]"])
```

Cấu trúc vòng lặp:

```mermaid
flowchart TD
    A["c = s[0]"] --> B{"c ≤ s[3]?"}
    B -- "Không" --> E(["Trả về danh sách"])
    B -- "Có" --> C["r = s[1]"]
    C --> D{"r ≤ s[4]?"}
    D -- "Có" --> F["thêm c + r, r += 1"]
    F --> D
    D -- "Không" --> G["c += 1"]
    G --> B
```

### Các bước giải

1. Đọc cột đầu `s[0]`, hàng đầu `s[1]`, cột cuối `s[3]`, hàng cuối `s[4]`.
2. Với mỗi cột từ đầu tới cuối, với mỗi hàng từ đầu tới cuối: thêm chuỗi cột + hàng.
3. Trả về danh sách.

### Độ phức tạp

- **Thời gian:** O(C · R), mỗi ô kết quả một bước (tối đa 26 · 9).
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Khi định dạng đầu vào cố định, đọc thẳng theo vị trí đơn giản và ít lỗi hơn tách chuỗi.
- Lặp trên mã ký tự là cách gọn để sinh dãy chữ cái hoặc chữ số liên tiếp.
- Thứ tự lồng vòng lặp quyết định thứ tự "theo cột" hay "theo hàng" (column-major và row-major).

### Bài nâng cao gợi ý

- [168. Excel Sheet Column Title](05-toan-va-bit.md#p0168): đổi số thứ tự cột sang tên cột Excel nhiều chữ cái.
- [171. Excel Sheet Column Number](05-toan-va-bit.md#p0171): chiều ngược lại, từ tên cột sang số.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2207"></a>2207. Maximize Number of Subsequences in a String

**Độ khó:** Trung bình · **Tag:** String, Greedy, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/2207-maximize-number-of-subsequences-in-a-string/)

### Bài toán hỏi gì

Cho một chuỗi `text` và một mẫu gồm hai ký tự `pattern = xy`. Được chèn **đúng một** ký tự (là `x` hoặc `y`) vào bất kỳ vị trí nào của `text`. Hãy làm cho số lần `xy` xuất hiện dưới dạng dãy con (không cần liền kề) là lớn nhất, và trả về con số đó.

### Cách nghĩ

- **Ngây thơ:** thử chèn từng ký tự vào từng vị trí (2 · (n + 1) cách), mỗi lần đếm lại dãy con trong O(n): tổng O(n²), quá chậm với n = 10^5.
- **Câu hỏi 1, đếm cặp có sẵn:** số dãy con `xy` bằng số cặp chỉ số `i < j` với `text[i] = x`, `text[j] = y`. Đi từ trái sang phải, giữ `cntX` = số `x` đã gặp; mỗi khi gặp `y`, nó ghép được với `cntX` chữ `x` phía trước. Đây là mẫu **"đóng góp của từng phần tử"**: không liệt kê cặp, chỉ cộng số lượng.
- **Câu hỏi 2, chèn ở đâu:** chèn thêm một `x` tạo ra thêm đúng số `y` nằm **sau** nó. Muốn tối đa thì đặt ở **đầu chuỗi**, được thêm `cntY`. Tương tự, chèn `y` ở **cuối chuỗi** được thêm `cntX`. Chọn cái lớn hơn: tham lam ở đây là hiển nhiên vì vị trí cực biên luôn thấy nhiều nhất.
- **Ca bẫy `x = y`:** ví dụ mẫu `"aa"`. Một ký tự không được ghép với chính nó, nên khi xử lý ký tự hiện tại phải **kiểm tra vai trò `y` trước**, rồi mới tính nó vào `cntX`. Khi đó kết quả là C(m, 2) + m = C(m + 1, 2), đúng với việc thêm một chữ `a`.

### Kiến thức cần có trước

- Đếm dãy con độ dài 2 bằng một lượt quét kèm bộ đếm (tư duy tổng tiền tố).
- Kiểu `long` trong C#: đáp án có thể vượt 2^31 (tới khoảng 5 · 10^9).

### Ý tưởng và sơ đồ

Ví dụ `text = "abdcdbc"`, `pattern = "ac"`:

```mermaid
flowchart LR
    A["a: cntX = 1"] --> B["b, d: bỏ qua"]
    B --> C["c: pairs += 1 → 1<br/>cntY = 1"]
    C --> D["d, b: bỏ qua"]
    D --> E["c: pairs += 1 → 2<br/>cntY = 2"]
    E --> R(["2 + max(cntX = 1, cntY = 2) = 4"])
```

Chèn `a` ở đầu chuỗi tạo thêm 2 cặp (với hai chữ `c`), tốt hơn chèn `c` ở cuối (chỉ thêm 1 cặp).

Thứ tự kiểm tra cho mỗi ký tự:

```mermaid
flowchart TD
    X["Ký tự ch"] --> Q1{"ch == pattern[1]?"}
    Q1 -- "Có" --> P["pairs += cntX<br/>cntY++"] --> Q2
    Q1 -- "Không" --> Q2{"ch == pattern[0]?"}
    Q2 -- "Có" --> C["cntX++"]
    Q2 -- "Không" --> N(["Ký tự tiếp theo"])
    C --> N
```

### Các bước giải

1. `pairs = cntX = cntY = 0`.
2. Với mỗi ký tự `ch`: nếu `ch == pattern[1]` thì `pairs += cntX`, `cntY++`; sau đó nếu `ch == pattern[0]` thì `cntX++`.
3. Trả về `pairs + max(cntX, cntY)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt quét.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đếm dãy con `xy` = tổng, trên mỗi `y`, số `x` đứng trước nó. Mở rộng cho dãy con dài hơn bằng chuỗi bộ đếm (`x`, `xy`, `xyz`...).
- Khi chèn một phần tử để tối đa đóng góp, hãy hỏi "nó đóng góp với những phần tử nào" rồi đặt ở vị trí thấy nhiều phần tử đó nhất.
- Luôn thử ca hai ký tự trùng nhau; thứ tự cập nhật bộ đếm quyết định đúng sai.

### Bài nâng cao gợi ý

- [115. Distinct Subsequences](10-quy-hoach-dong.md#p0115): đếm số lần một chuỗi bất kỳ xuất hiện dưới dạng dãy con, tổng quát hoá bằng quy hoạch động.
- [2222. Number of Ways to Select Buildings](10-quy-hoach-dong.md#p2222): đếm dãy con độ dài 3 như "010", "101" bằng bộ đếm tiền tố.
- [1930. Unique Length-3 Palindromic Subsequences](02-hai-con-tro.md#p1930): dãy con độ dài 3, kết hợp vị trí xuất hiện đầu và cuối.

### Bài liên quan (cùng tag)

- [3628. Maximum Number of Subsequences After One Inserting](10-quy-hoach-dong.md#p3628) (Greedy, Prefix Sum, String)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)

---

## <a id="p2223"></a>2223. Sum of Scores of Built Strings

**Độ khó:** Khó · **Tag:** String, Binary Search, Rolling Hash, Suffix Array, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-scores-of-built-strings/) · [Lời giải 4 ngôn ngữ](../../hard/2223-sum-of-scores-of-built-strings/)

### Bài toán hỏi gì

Chuỗi được dựng bằng cách lần lượt thêm ký tự vào **đầu**, nên các chuỗi trung gian chính là các hậu tố của chuỗi cuối. Điểm của mỗi hậu tố là độ dài tiền tố chung dài nhất giữa nó và chuỗi đầy đủ. Tính tổng điểm.

### Cách nghĩ

- **Ngây thơ:** với mỗi hậu tố, so từng ký tự với chuỗi gốc. Tệ nhất (chuỗi toàn `a`) mất O(n²), với n = 10⁵ là 5·10⁹ phép so sánh.
- **Nhận diện:** "độ dài tiền tố chung dài nhất của `s` và `s[i:]`" chính là định nghĩa của **mảng Z**, `z[i]`. Đáp án là `n + Σ z[i]` (hậu tố ở vị trí 0 là cả chuỗi, điểm `n`).
- **Vì sao thuật toán Z nhanh:** giữ "cửa sổ" `[left, right)` là đoạn khớp với tiền tố mà vươn xa nhất về bên phải. Với `i` nằm trong cửa sổ, đoạn `s[i..right)` giống hệt `s[i-left..right-left)`, nên ta đã biết trước ít nhất `min(right - i, z[i - left])` ký tự khớp mà không cần so. Chỉ những ký tự vượt quá `right` mới phải so thật, và mỗi lần so thành công thì `right` tiến lên, nên tổng số phép so là O(n).
- **Cách khác:** băm cuộn + tìm kiếm nhị phân cho mỗi `i` (O(n log n), có rủi ro va chạm), hoặc KMP với chuỗi tiền tố. Z-algorithm là gọn và chính xác nhất cho câu hỏi "khớp với tiền tố".

### Kiến thức cần có trước

- Khái niệm tiền tố, hậu tố.
- So khớp chuỗi cơ bản: [28. Find the Index of the First Occurrence in a String](#p0028). Biết KMP hoặc hàm tiền tố là lợi thế.
- Phân tích khấu hao: một con trỏ chỉ tiến, không lùi.

### Ý tưởng và sơ đồ

Mảng Z cho `s = "babab"`:

```mermaid
flowchart LR
    S["s = b a b a b"] --> Z0["i=0: cả chuỗi, điểm 5"]
    S --> Z1["i=1: 'abab' vs 'babab' → 0"]
    S --> Z2["i=2: 'bab' khớp 3 → z=3<br/>cửa sổ [2, 5)"]
    S --> Z3["i=3: trong cửa sổ<br/>z[1]=0 → z=0"]
    S --> Z4["i=4: trong cửa sổ<br/>min(1, z[2]=3)=1 → z=1"]
    Z0 --> T(["Tổng 5+0+3+0+1 = 9"])
    Z1 --> T
    Z2 --> T
    Z3 --> T
    Z4 --> T
```

Quyết định tại mỗi `i`:

```mermaid
flowchart TD
    I["Xét i"] --> Q{"i < right?"}
    Q -- "Có" --> C["z[i] = min(right - i, z[i - left])"]
    Q -- "Không" --> Z["z[i] = 0"]
    C --> E["So tiếp: s[z[i]] == s[i + z[i]]?<br/>khớp thì tăng z[i]"]
    Z --> E
    E --> U{"i + z[i] > right?"}
    U -- "Có" --> W["left = i, right = i + z[i]"]
    U -- "Không" --> A["total += z[i]"]
    W --> A
```

### Các bước giải

1. `total = n`, `left = right = 0`, mảng `z` toàn 0.
2. Với `i` từ 1 tới `n - 1`: nếu `i < right` thì `z[i] = min(right - i, z[i - left])`.
3. Kéo dài `z[i]` khi ký tự tiếp theo còn khớp với tiền tố.
4. Nếu `i + z[i] > right`, dời cửa sổ về `[i, i + z[i])`.
5. Cộng `z[i]` vào `total`; trả về `total` (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O(n), mỗi phép so thành công đẩy `right` lên một bước.
- **Bộ nhớ:** O(n) cho mảng Z.

### Sau bài này bạn nên biết

- Câu hỏi "khớp bao xa với **tiền tố**" tại mọi vị trí là tín hiệu dùng **Z-function**.
- Mẫu "cửa sổ vươn xa nhất" tái sử dụng kết quả cũ, giống thuật toán Manacher cho palindrome.
- Tổng có thể cỡ n²/2 ≈ 5·10⁹, vượt 32 bit: dùng `long`.
- Z-function và hàm tiền tố KMP chuyển đổi được cho nhau; nắm một cái là hiểu cái kia.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](#p0028): tìm mẫu trong chuỗi; ghép `pattern + '#' + text` rồi dùng mảng Z.
- [214. Shortest Palindrome](#p0214): tìm tiền tố đối xứng dài nhất bằng KMP hoặc Z trên chuỗi ghép.
- [1392. Longest Happy Prefix](#p1392): tiền tố đồng thời là hậu tố, dùng hàm tiền tố hoặc Z.
- [459. Repeated Substring Pattern](#p0459): kiểm tra chu kỳ của chuỗi bằng hàm tiền tố.

### Bài liên quan (cùng tag)

- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Binary Search, Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [3008. Find Beautiful Indices in the Given Array II](#p3008) (Binary Search, Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [214. Shortest Palindrome](#p0214) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [1044. Longest Duplicate Substring](#p1044) (Binary Search, Hash Function, Rolling Hash, String, Suffix Array, Z Algorithm)
- [1392. Longest Happy Prefix](#p1392) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Hash Function, Rolling Hash, String, String Matching, Z Algorithm)

---

## <a id="p2232"></a>2232. Minimize Result by Adding Parentheses to Expression

**Độ khó:** Trung bình · **Tag:** String, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-result-by-adding-parentheses-to-expression/) · [Lời giải 4 ngôn ngữ](../../medium/2232-minimize-result-by-adding-parentheses-to-expression/)

### Bài toán hỏi gì

Cho một biểu thức dạng `A+B` với hai số nguyên dương. Chèn một dấu `(` vào trước hoặc bên trong `A` và một dấu `)` vào bên trong hoặc sau `B` (dấu `+` phải nằm giữa hai ngoặc). Các chữ số dính vào ngoặc từ bên ngoài được hiểu là phép nhân. Tìm cách chèn cho giá trị nhỏ nhất và trả về biểu thức đã chèn ngoặc.

### Cách nghĩ

- Thoạt nhìn giống bài phân tích biểu thức, dễ nghĩ tới ngăn xếp hay đệ quy. Nhưng hãy đếm **có bao nhiêu cách đặt ngoặc**: ngoặc trái có tối đa `len(A)` vị trí, ngoặc phải có tối đa `len(B)` vị trí. Biểu thức dài tối đa 10 ký tự, nên chỉ có vài chục cách. **Liệt kê tất cả** là lời giải đúng đắn.
- Việc còn lại là mô tả giá trị của một cách đặt ngoặc thật gọn. Ngoặc trái cắt `A` thành **tiền tố ngoài** `p` và **phần trong** `a`; ngoặc phải cắt `B` thành **phần trong** `b` và **hậu tố ngoài** `s`. Giá trị là `p × (a + b) × s`.
- Chi tiết dễ sai: khi `p` hoặc `s` **rỗng** thì không có phép nhân, tức là nhân với **1**, chứ không phải 0. Còn `a` và `b` không bao giờ rỗng vì mỗi bên ngoặc phải chứa ít nhất một chữ số.
- Khi tìm được giá trị nhỏ hơn, ta lưu luôn chuỗi kết quả. Nếu nhiều cách cùng nhỏ nhất, trả về cách nào cũng được.

### Kiến thức cần có trước

- Cắt chuỗi (slice / substring) và chuyển chuỗi chữ số thành số.
- Tư duy **liệt kê toàn bộ** (brute force) khi không gian tìm kiếm nhỏ.

### Ý tưởng và sơ đồ

Một cách đặt ngoặc chia biểu thức thành bốn mảnh:

```mermaid
flowchart LR
    P["p: tiền tố ngoài của A<br/>(rỗng = 1)"] --> M["( a + b )<br/>phần trong ngoặc"]
    M --> S["s: hậu tố ngoài của B<br/>(rỗng = 1)"]
    S --> V(["Giá trị = p × (a + b) × s"])
```

Với `"12+34"`, liệt kê đủ 2 × 2 = 4 cách:

```mermaid
flowchart TD
    E["12+34"] --> C1["(12+3)4 = 15 × 4 = 60"]
    E --> C2["(12+34) = 46"]
    E --> C3["1(2+3)4 = 1 × 5 × 4 = 20"]
    E --> C4["1(2+34) = 1 × 36 = 36"]
    C3 --> R(["Nhỏ nhất: 1(2+3)4"])
```

Để ý cách `1(2+3)4` thắng vì nhân với 1 không làm tăng giá trị, còn việc thu nhỏ tổng bên trong (5 thay vì 46) có lợi hơn hệ số nhân 4 bên ngoài.

### Các bước giải

1. Tìm vị trí `plus` của dấu `+`.
2. Với mỗi `i` từ 0 tới `plus - 1` (ngoặc trái đặt trước ký tự `i`) và mỗi `j` từ `plus + 2` tới `n` (ngoặc phải đặt trước ký tự `j`):
   - `p` = số tạo từ `expression[0..i)` hoặc 1 nếu rỗng; `a` = `expression[i..plus)`.
   - `b` = `expression[plus+1..j)`; `s` = `expression[j..n)` hoặc 1 nếu rỗng.
   - Tính `p × (a + b) × s`; nếu nhỏ hơn giá trị tốt nhất thì lưu lại cùng chuỗi đã chèn ngoặc.
3. Trả về chuỗi tốt nhất.

### Độ phức tạp

- **Thời gian:** O(n³): O(n²) cách đặt ngoặc, mỗi cách tốn O(n) để cắt chuỗi và đổi sang số; với n ≤ 10 là rất nhỏ.
- **Bộ nhớ:** O(n) cho các chuỗi tạm.

### Sau bài này bạn nên biết

- **Đọc giới hạn trước khi nghĩ thuật toán**: n ≤ 10 là tín hiệu rằng liệt kê toàn bộ là đủ, đừng phức tạp hóa.
- Biểu diễn mỗi lựa chọn bằng vài tham số (`i`, `j`) rồi viết công thức giá trị theo tham số giúp code ngắn và ít lỗi.
- Phần tử trung lập của phép nhân là **1**: "không có thừa số" nghĩa là nhân 1.

### Bài nâng cao gợi ý

- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241): đặt ngoặc theo mọi cách cho biểu thức nhiều toán tử, cần chia để trị.
- [282. Expression Add Operators](09-quay-lui.md#p0282): liệt kê cách chèn toán tử vào chuỗi chữ số, quay lui có xử lý thứ tự ưu tiên của phép nhân.
- [227. Basic Calculator II](07-ngan-xep.md#p0227): tính giá trị biểu thức có `+ - * /`, nền tảng cho các bài phân tích biểu thức.

### Bài liên quan (cùng tag)

- [816. Ambiguous Coordinates](#p0816) (Enumeration, String)
- [906. Super Palindromes](05-toan-va-bit.md#p0906) (Enumeration, String)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Enumeration, String)
- [1625. Lexicographically Smallest String After Applying Operations](#p1625) (Enumeration, String)
- [1638. Count Substrings That Differ by One Character](#p1638) (Enumeration, String)
- [1849. Splitting a String Into Descending Consecutive Values](09-quay-lui.md#p1849) (Enumeration, String)

---

## <a id="p2243"></a>2243. Calculate Digit Sum of a String

**Độ khó:** Dễ · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/calculate-digit-sum-of-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/2243-calculate-digit-sum-of-a-string/)

### Bài toán hỏi gì

Cho một chuỗi chữ số và số `k`. Lặp lại thao tác: chia chuỗi thành từng khối `k` ký tự liên tiếp (khối cuối có thể ngắn hơn), thay mỗi khối bằng tổng các chữ số của nó viết dưới dạng thập phân, rồi nối lại. Dừng khi độ dài chuỗi không vượt quá `k` và trả về chuỗi đó.

### Cách nghĩ

- Đây là bài **mô phỏng**: đề đã mô tả sẵn quy trình, việc của ta là làm đúng từng bước, không cần mẹo.
- Câu hỏi đáng đặt ra trước khi viết vòng lặp `while`: **vòng lặp có chắc dừng không, và dừng nhanh không?** Một khối `k` chữ số có tổng tối đa `9k`, số này chỉ có khoảng `log10(9k) + 1` chữ số. Với `k ≥ 3`, mỗi vòng chuỗi ngắn đi rất nhiều. Với `k = 2`, khối `"99"` thành `"18"` (giữ nguyên độ dài) nhưng vòng sau `"18"` lại thành `"9"`, nên chuỗi vẫn co lại sau vài vòng.
- Chi tiết dễ sai: **khối cuối ngắn hơn `k`** vẫn phải được cộng. Dùng `min(i + k, len)` hoặc cắt chuỗi `s[i:i+k]` là an toàn.
- Một chi tiết nữa: tổng được ghi lại **dưới dạng chuỗi**, nên tổng `0` của khối `"000"` vẫn là ký tự `"0"`, không bị mất.

### Kiến thức cần có trước

- Duyệt chuỗi theo bước nhảy `k`, cắt chuỗi con.
- Chuyển ký tự chữ số thành số (`c - '0'`) và số thành chuỗi.
- Bài cộng chữ số lặp lại tương tự: [2180. Count Integers With Even Digit Sum](05-toan-va-bit.md#p2180) hay [258. Add Digits](05-toan-va-bit.md#p0258).

### Ý tưởng và sơ đồ

Ví dụ `s = "11111222223"`, `k = 3`:

```mermaid
flowchart TD
    A["'11111222223'<br/>khối: 111 | 112 | 222 | 23"] --> B["tổng: 3 | 4 | 6 | 5<br/>chuỗi mới '3465'"]
    B --> C["độ dài 4 > 3<br/>khối: 346 | 5"]
    C --> D["tổng: 13 | 5<br/>chuỗi mới '135'"]
    D --> E(["độ dài 3 ≤ 3: trả về '135'"])
```

Mỗi vòng lặp làm đúng một việc:

```mermaid
flowchart LR
    S{"len(s) > k?"} -- "Không" --> R(["trả về s"])
    S -- "Có" --> G["cắt thành khối k ký tự"]
    G --> T["cộng chữ số từng khối"]
    T --> J["nối các tổng thành chuỗi mới"]
    J --> S
```

### Các bước giải

1. Trong khi `len(s) > k`:
   1. Duyệt `i = 0, k, 2k, ...`.
   2. Cộng các chữ số của `s[i : i + k]`, nối tổng (dạng chuỗi) vào chuỗi mới.
   3. Gán `s` bằng chuỗi mới.
2. Trả về `s`.

### Độ phức tạp

- **Thời gian:** O(n) cho vòng đầu; các vòng sau làm việc trên chuỗi ngắn dần nên tổng cộng vẫn cỡ O(n) (n ≤ 100).
- **Bộ nhớ:** O(n) cho chuỗi mới của mỗi vòng.

### Sau bài này bạn nên biết

- Với bài mô phỏng, hãy tự hỏi **điều kiện dừng có đảm bảo không** trước khi viết `while`; đây là nơi dễ sinh vòng lặp vô hạn.
- Luôn xử lý **khối cuối không đủ độ dài** khi chia mảng/chuỗi thành nhóm.
- Trong C#/Java, nối chuỗi trong vòng lặp nên dùng `StringBuilder` để tránh tạo nhiều chuỗi tạm.
- Đếm chữ số của tổng giúp ước lượng nhanh tốc độ co lại của dữ liệu.

### Bài nâng cao gợi ý

- [258. Add Digits](05-toan-va-bit.md#p0258): cộng chữ số lặp đến khi còn một chữ số, có lời giải O(1) bằng đồng dư 9.
- [1945. Sum of Digits of String After Convert](#p1945): biến đổi chuỗi rồi cộng chữ số nhiều lần.
- [2180. Count Integers With Even Digit Sum](05-toan-va-bit.md#p2180): dùng tổng chữ số làm tiêu chí đếm.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Simulation, String)
- [67. Add Binary](#p0067) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Simulation, String)
- [415. Add Strings](#p0415) (Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Simulation, String)

---

## <a id="p2255"></a>2255. Count Prefixes of a Given String

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/count-prefixes-of-a-given-string/) · [Lời giải 4 ngôn ngữ](../../easy/2255-count-prefixes-of-a-given-string/)

### Bài toán hỏi gì

Cho danh sách từ (có thể lặp) và chuỗi `s`. Đếm số từ trong danh sách là tiền tố của `s`, từ lặp được tính riêng từng lần.

### Cách nghĩ

- Một từ `w` là tiền tố của `s` khi `len(w) ≤ len(s)` và `w` trùng với `len(w)` ký tự đầu của `s`. Hàm có sẵn `startsWith` kiểm tra đúng điều này.
- Mỗi từ được kiểm tra độc lập, nên chỉ cần một vòng lặp và một bộ đếm.
- **Khi nào cần nghĩ sâu hơn?** Nếu có rất nhiều chuỗi `s` truy vấn, ta sẽ dựng **cây tiền tố (trie)** từ danh sách từ và đi dọc `s` một lần để đếm. Với một chuỗi `s` duy nhất, kiểm tra trực tiếp đã tối ưu về độ phức tạp.
- Chi tiết: từ dài hơn `s` không bao giờ là tiền tố; `startsWith` tự xử lý trường hợp này. Trong C# nên truyền `StringComparison.Ordinal` để so sánh từng ký tự, không phụ thuộc văn hoá.

### Kiến thức cần có trước

- So sánh chuỗi và khái niệm tiền tố.
- Tiền tố chung dài nhất: [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014).

### Ý tưởng và sơ đồ

Ví dụ `words = ["a","b","c","ab","bc","abc"]`, `s = "abc"`:

```mermaid
flowchart LR
    W1["'a'"] -- "khớp" --> C(["đếm = 3"])
    W4["'ab'"] -- "khớp" --> C
    W6["'abc'"] -- "khớp" --> C
    W2["'b'"] -. "không" .-> X["bỏ qua"]
    W3["'c'"] -. "không" .-> X
    W5["'bc'"] -. "không" .-> X
```

```mermaid
flowchart TD
    S["với mỗi từ w"] --> Q{"s bắt đầu bằng w?"}
    Q -- "Có" --> I["đếm += 1"]
    Q -- "Không" --> N["bỏ qua"]
```

### Các bước giải

1. Khởi tạo bộ đếm bằng 0.
2. Với mỗi từ, nếu `s` bắt đầu bằng từ đó thì tăng bộ đếm.
3. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ), mỗi lần kiểm tra so sánh tối đa `len(w)` ký tự.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Dùng hàm `startsWith` của thư viện thay vì cắt chuỗi con (`s[:len(w)]` tạo chuỗi mới).
- Khi số truy vấn lớn, chuyển sang **trie** để chia sẻ phần tiền tố chung.
- Đề nói "tính cả lặp" thì không khử trùng danh sách từ.

### Bài nâng cao gợi ý

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014): tiền tố chung dài nhất của một tập chuỗi.
- [2185. Counting Words With a Given Prefix](#p2185): chiều ngược lại, đếm từ có một tiền tố cho trước.
- [1455. Check If a Word Occurs As a Prefix of Any Word in a Sentence](#p1455): kiểm tra tiền tố trong câu.
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208): cấu trúc dữ liệu cho truy vấn tiền tố số lượng lớn.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p2259"></a>2259. Remove Digit From Number to Maximize Result

**Độ khó:** Dễ · **Tag:** String, Greedy, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/) · [Lời giải 4 ngôn ngữ](../../easy/2259-remove-digit-from-number-to-maximize-result/)

### Bài toán hỏi gì

Cho một số dưới dạng chuỗi chữ số và một chữ số có xuất hiện trong đó. Xoá đúng một lần xuất hiện của chữ số này sao cho số còn lại lớn nhất, trả về dưới dạng chuỗi.

### Cách nghĩ

- **Ngây thơ:** thử xoá từng vị trí chứa chữ số đó, so sánh các chuỗi kết quả (cùng độ dài nên so sánh chuỗi chính là so sánh số). O(n²) nhưng n chỉ tới 100 nên vẫn chạy được. Tuy vậy, hiểu vì sao có lời giải tham lam mới là bài học.
- **Câu hỏi then chốt:** xoá ở vị trí `i` thay đổi số như thế nào? Mọi thứ bên trái `i` giữ nguyên, còn ô `i` bây giờ chứa `number[i + 1]`. Hai kết quả cùng độ dài được quyết định ở **vị trí khác nhau đầu tiên**.
- Nếu `number[i + 1] > digit`, xoá ở `i` làm số **tăng** ngay tại vị trí `i`. Tăng càng sớm (càng bên trái) càng có lợi, nên lần xuất hiện **đầu tiên** thoả điều kiện này là đáp án.
- Nếu không có vị trí nào như vậy, xoá ở đâu cũng làm số không tăng tại chỗ xoá. Khi đó nên xoá **càng về bên phải càng tốt**, để phần đầu giữ nguyên lâu nhất: chọn lần xuất hiện **cuối cùng**.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển; với chuỗi số cùng độ dài, thứ tự từ điển trùng với thứ tự giá trị.
- Lập luận tham lam bằng "vị trí khác nhau đầu tiên".

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Duyệt i từ trái sang phải"] --> B{"number[i] = digit?"}
    B -- "Không" --> A
    B -- "Có" --> C["last = i"]
    C --> D{"number[i + 1] > digit?"}
    D -- "Có" --> E(["Xoá tại i ngay"])
    D -- "Không" --> A
    A -- "Hết chuỗi" --> F(["Xoá tại last"])
```

Hai ví dụ:

```mermaid
flowchart LR
    subgraph X["number = 1231, digit = 1"]
        X1["i = 0: sau là 2 > 1"] --> X2(["Xoá i = 0: 231"])
    end
    subgraph Y["number = 551, digit = 5"]
        Y1["i = 0: sau là 5, không lớn hơn"] --> Y2["i = 1: sau là 1, không lớn hơn"] --> Y3(["Xoá last = 1: 51"])
    end
```

### Các bước giải

1. Duyệt chuỗi, mỗi khi gặp `digit` thì ghi `last = i`.
2. Nếu ký tự kế tiếp lớn hơn `digit`, dừng lại ngay.
3. Trả về chuỗi bỏ đi ký tự tại `last`.

### Độ phức tạp

- **Thời gian:** O(n): một lượt duyệt và một lần cắt ghép chuỗi.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Với số nhiều chữ số, **vị trí khác nhau đầu tiên** quyết định thứ tự: tối ưu chữ số bên trái trước.
- Mẫu "xoá chữ số khi chữ số sau lớn hơn" là hạt nhân của bài xoá k chữ số bằng ngăn xếp đơn điệu.
- Trường hợp không tìm được vị trí làm tăng: đừng quên quy tắc dự phòng "xoá lần cuối".

### Bài nâng cao gợi ý

- [402. Remove K Digits](07-ngan-xep.md#p0402): xoá k chữ số để số nhỏ nhất, tổng quát hoá bằng ngăn xếp đơn điệu.
- [1323. Maximum 69 Number](05-toan-va-bit.md#p1323): đổi một chữ số để số lớn nhất, cùng nguyên tắc ưu tiên bên trái.
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316): tham lam theo thứ tự từ điển với ngăn xếp, khó hơn nhiều.

### Bài liên quan (cùng tag)

- [2800. Shortest String That Contains Three Strings](#p2800) (Enumeration, Greedy, String)
- [2844. Minimum Operations to Make a Special Number](10-quy-hoach-dong.md#p2844) (Enumeration, Greedy, String)
- [3720. Lexicographically Smallest Permutation Greater Than Target](#p3720) (Enumeration, Greedy, String)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)

---

## <a id="p2264"></a>2264. Largest 3-Same-Digit Number in String

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-3-same-digit-number-in-string/) · [Lời giải 4 ngôn ngữ](../../easy/2264-largest-3-same-digit-number-in-string/)

### Bài toán hỏi gì

Trong một chuỗi chữ số, tìm chuỗi con dài 3 gồm cùng một chữ số lặp lại mà có giá trị lớn nhất; nếu không có thì trả về chuỗi rỗng.

### Cách nghĩ

- Mọi ứng viên đều dài đúng 3, nên chỉ cần xét **mọi cửa sổ 3 ký tự liên tiếp**: n - 2 cửa sổ, mỗi cửa sổ kiểm tra O(1).
- So sánh ứng viên: hai chuỗi `"ddd"` cùng độ dài, nên chuỗi có chữ số lớn hơn thì lớn hơn. Chỉ cần nhớ **chữ số lớn nhất** đã gặp.
- Bẫy duy nhất: `"000"` là một đáp án hợp lệ. Nếu dùng "chữ số lớn nhất = 0" làm giá trị khởi đầu thì không phân biệt được "tìm thấy 000" với "không tìm thấy gì". Hãy khởi đầu bằng `-1` hoặc chuỗi rỗng.

### Kiến thức cần có trước

- Duyệt chuỗi với cửa sổ kích thước cố định.
- So sánh chuỗi cùng độ dài theo thứ tự từ điển.

### Ý tưởng và sơ đồ

Với `num = "6777133339"`:

```mermaid
flowchart LR
    A["677: không"] --> B["777: có, best = 7"]
    B --> C["771, 713, 133: không"]
    C --> D["333: có, 3 < 7"]
    D --> E["333, 339: giữ 7"]
    E --> R(["Đáp án 777"])
```

Quy tắc cho mỗi cửa sổ:

```mermaid
flowchart TD
    W["Cửa sổ num[i..i+2]"] --> Q{"Ba ký tự bằng nhau?"}
    Q -- "Không" --> N["Sang i + 1"]
    Q -- "Có" --> M["best = max(best, num[i])"]
    M --> N
    N -- "Hết" --> F{"best = -1?"}
    F -- "Có" --> E1(["Chuỗi rỗng"])
    F -- "Không" --> E2(["best lặp 3 lần"])
```

### Các bước giải

1. Đặt `best = -1` (chưa tìm thấy).
2. Với mỗi `i` sao cho `i + 2 < n`, nếu `num[i] == num[i+1] == num[i+2]` thì cập nhật `best` bằng chữ số lớn hơn.
3. Trả về chữ số `best` lặp ba lần, hoặc chuỗi rỗng nếu `best = -1`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài có ứng viên **độ dài cố định** thường chỉ cần quét mọi cửa sổ, không cần thuật toán phức tạp.
- Chọn giá trị khởi đầu **nằm ngoài miền** đáp án (`-1`, rỗng, null) để phân biệt "không có" với giá trị nhỏ nhất hợp lệ.
- Có thể dừng sớm nếu gặp `"999"`, nhưng không thay đổi độ phức tạp.

### Bài nâng cao gợi ý

- [1446. Consecutive Characters](#p1446): độ dài đoạn ký tự giống nhau dài nhất, đếm theo nhóm.
- [830. Positions of Large Groups](#p0830): liệt kê các nhóm ký tự giống nhau dài từ 3 trở lên.
- [1869. Longer Contiguous Segments of Ones than Zeros](#p1869): so sánh đoạn liên tiếp dài nhất của hai loại ký tự.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2278"></a>2278. Percentage of Letter in String

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/percentage-of-letter-in-string/) · [Lời giải 4 ngôn ngữ](../../easy/2278-percentage-of-letter-in-string/)

### Bài toán hỏi gì

Cho một chuỗi và một chữ cái, tính xem chữ cái đó chiếm bao nhiêu phần trăm số ký tự của chuỗi, làm tròn xuống thành số nguyên.

### Cách nghĩ

- Chỉ cần hai con số: số lần chữ cái xuất hiện (`cnt`) và độ dài chuỗi (`n`). Một lượt duyệt là đủ.
- Điểm duy nhất cần cẩn thận là **thứ tự nhân và chia**. Nếu chia trước (`cnt / n`) bằng phép chia nguyên thì kết quả gần như luôn là 0. Hãy **nhân 100 trước rồi mới chia**: `cnt * 100 / n`.
- Phép chia nguyên của số không âm vốn đã làm tròn xuống, nên không cần `floor` hay số thực (trong JS/TS thì phép chia ra số thực, nên dùng `Math.floor`).
- Tránh dùng số thực rồi làm tròn kiểu `floor(cnt / n * 100)`: sai số dấu phẩy động có thể biến 57 thành 56,99999 và làm tròn xuống sai.

### Kiến thức cần có trước

- Duyệt chuỗi và đếm ký tự.
- Phép chia nguyên và cách nó làm tròn ở từng ngôn ngữ (Python `//`, C# `/` trên `int`, JS cần `Math.floor`).

### Ý tưởng và sơ đồ

Với chuỗi `"foobar"` và chữ `'o'`:

```mermaid
flowchart LR
    A["Đếm 'o' trong 'foobar'<br/>cnt = 2"] --> B["Nhân trước: 2 * 100 = 200"]
    B --> C["Chia nguyên cho n = 6<br/>200 / 6 = 33 (dư 2)"]
    C --> R(["Kết quả 33"])
```

So sánh hai cách viết công thức:

```mermaid
flowchart TD
    X["cnt = 2, n = 6"] --> P{"Thứ tự phép tính?"}
    P -- "Chia trước: 2 / 6 = 0" --> W["0 * 100 = 0 (sai)"]
    P -- "Nhân trước: 200 / 6" --> OK["33 (đúng)"]
```

### Các bước giải

1. Đếm số ký tự bằng `letter` trong `s`.
2. Trả về `cnt * 100 / len(s)` bằng phép chia nguyên.

### Độ phức tạp

- **Thời gian:** O(n), duyệt chuỗi một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi tính phần trăm hay tỉ lệ bằng số nguyên: **nhân trước, chia sau** để không mất phần lẻ.
- Phép chia nguyên trên số không âm là làm tròn xuống; với số âm thì mỗi ngôn ngữ làm tròn khác nhau (Python về âm vô cùng, C#/Java về 0).
- Tránh số thực khi bài toán yêu cầu kết quả nguyên chính xác.

### Bài nâng cao gợi ý

- [2283. Check if Number Has Equal Digit Count and Digit Value](01-mang-va-bang-bam.md#p2283): đếm tần suất bằng mảng nhỏ rồi so sánh theo vị trí.
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387): đếm tần suất ký tự rồi duyệt lại lần hai.
- [1897. Redistribute Characters to Make All Strings Equal](01-mang-va-bang-bam.md#p1897): đếm ký tự và kiểm tra tính chia hết.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2288"></a>2288. Apply Discount to Prices

**Độ khó:** Trung bình · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/apply-discount-to-prices/) · [Lời giải 4 ngôn ngữ](../../medium/2288-apply-discount-to-prices/)

### Bài toán hỏi gì

Trong một câu, một từ được coi là **giá tiền** khi nó gồm dấu `$` rồi tới ít nhất một chữ số và không có gì khác. Giảm mọi giá tiền theo một tỉ lệ phần trăm cho trước, viết lại với đúng hai chữ số thập phân; các từ khác giữ nguyên.

### Cách nghĩ

Bài chia làm hai việc độc lập, và cả hai đều có bẫy:

- **Nhận diện giá tiền.** Phải kiểm tra trọn vẹn cả từ: ký tự đầu là `$`, độ dài ít nhất 2, và **mọi** ký tự còn lại là chữ số. Các từ như `$`, `$1a`, `5$`, `$10$` đều không phải giá. Dùng biểu thức chính quy kiểu "tìm số sau dấu `$`" trên cả câu rất dễ bắt nhầm, nên tách câu thành từ rồi xét từng từ.
- **Tính và định dạng.** Cách ngây thơ là `price * (1 - d/100)` bằng số thực rồi làm tròn 2 chữ số. Với giá tới 10 chữ số, số thực dấu phẩy động có thể sai ở chữ số cuối, và mỗi ngôn ngữ làm tròn một kiểu.
- **Câu hỏi mở khoá:** có cách nào tính **chính xác** không? Có: đổi sang **xu**. Giá gốc là `price * 100` xu; giữ lại `(100 - d) / 100` phần, số 100 triệt tiêu, nên giá mới bằng đúng `price * (100 - d)` xu, một số nguyên. Phần nguyên là `cents // 100`, hai chữ số lẻ là `cents % 100` (đệm số 0 ở đầu). Không còn làm tròn gì cả.
- Kiểm tra độ lớn: `price < 10^10`, nhân với tối đa 100 được dưới `10^12`; vừa `long` của C# và vẫn chính xác trong `number` của JavaScript (tới khoảng `9·10^15`).

### Kiến thức cần có trước

- Tách xâu theo dấu cách và ghép lại.
- Kiểm tra một ký tự có phải chữ số.
- Ý tưởng "dùng số nguyên cho tiền" (đơn vị nhỏ nhất là xu) để tránh sai số dấu phẩy động.

### Ý tưởng và sơ đồ

Quyết định cho từng từ:

```mermaid
flowchart TD
    W["Từ w"] --> A{"w[0] là '$' và độ dài ≥ 2?"}
    A -- "Không" --> K["Giữ nguyên"]
    A -- "Có" --> B{"Mọi ký tự sau '$' đều là chữ số?"}
    B -- "Không" --> K
    B -- "Có" --> C["cents = price × (100 − d)"]
    C --> F["'$' + cents // 100 + '.' + cents % 100 (2 chữ số)"]
```

Một vài ví dụ với `d = 50` và `d = 33`:

```mermaid
flowchart LR
    P1["$1, d = 50"] --> Q1["cents = 1 × 50 = 50"] --> R1(["$0.50"])
    P2["$2, d = 50"] --> Q2["cents = 2 × 50 = 100"] --> R2(["$1.00"])
    P3["$3, d = 33"] --> Q3["cents = 3 × 67 = 201"] --> R3(["$2.01"])
```

### Các bước giải

1. Tách câu theo dấu cách thành danh sách từ.
2. Với mỗi từ là giá tiền: đọc `price` (số nguyên 64 bit), tính `cents = price * (100 - discount)`, thay từ bằng `$` + `cents // 100` + `.` + `cents % 100` đệm thành 2 chữ số.
3. Ghép các từ bằng một dấu cách và trả về.

### Độ phức tạp

- **Thời gian:** O(n) theo độ dài câu: mỗi ký tự được xét một số lần không đổi.
- **Bộ nhớ:** O(n) cho danh sách từ và chuỗi kết quả.

### Sau bài này bạn nên biết

- Với tiền tệ, hãy tính bằng **số nguyên đơn vị nhỏ nhất** thay vì số thực; định dạng chỉ là chia và lấy dư.
- Khi đề định nghĩa "một từ hợp lệ", kiểm tra **toàn bộ** từ, đừng chỉ tìm mẫu con.
- Cẩn thận tràn số: 10 chữ số đã vượt `int` 32 bit, phải dùng `long`.
- Nhớ đệm số 0: 5 xu phải in thành `.05`, không phải `.5`.

### Bài nâng cao gợi ý

- [592. Fraction Addition and Subtraction](05-toan-va-bit.md#p0592): lại tính chính xác bằng số nguyên (phân số) thay cho số thực.
- [2042. Check if Numbers Are Ascending in a Sentence](#p2042): tách câu và nhận diện từ là số.
- [1592. Rearrange Spaces Between Words](01-mang-va-bang-bam.md#p1592): luyện thêm tách và ghép từ.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2299"></a>2299. Strong Password Checker II

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/strong-password-checker-ii/) · [Lời giải 4 ngôn ngữ](../../easy/2299-strong-password-checker-ii/)

### Bài toán hỏi gì

Kiểm tra một mật khẩu có "mạnh" hay không: dài ít nhất 8 ký tự, có ít nhất một chữ thường, một chữ hoa, một chữ số và một ký tự đặc biệt thuộc tập `!@#$%^&*()-+`, đồng thời không có hai ký tự giống nhau đứng cạnh nhau.

### Cách nghĩ

- Đây là bài **kiểm tra nhiều điều kiện**. Cách viết vụng là mỗi điều kiện một vòng lặp (hoặc một biểu thức chính quy), vừa dài vừa dễ sót.
- **Quan sát:** mọi điều kiện đều **cục bộ**: điều kiện "có loại ký tự X" chỉ cần nhìn từng ký tự, điều kiện "không lặp kề nhau" chỉ cần so ký tự với ký tự ngay trước. Vậy **một lượt quét** là đủ, với bốn cờ boolean ghi nhận loại ký tự đã gặp.
- **Dừng sớm:** điều kiện độ dài kiểm tra ngay từ đầu; gặp hai ký tự kề nhau giống nhau thì trả `false` luôn, không cần quét tiếp.
- Cẩn thận định nghĩa "ký tự đặc biệt": chỉ những ký tự trong tập đề cho; ký tự khác (ví dụ dấu cách hay `?`) không đánh dấu cờ nào, nhưng cũng không làm mật khẩu sai.

### Kiến thức cần có trước

- Duyệt xâu và so sánh ký tự với ký tự trước nó.
- Phân loại ký tự: `islower`/`isupper`/`isdigit` hoặc so khoảng `'a'..'z'`, `'A'..'Z'`, `'0'..'9'`.

### Ý tưởng và sơ đồ

Luồng kiểm tra:

```mermaid
flowchart TD
    S["Mật khẩu p"] --> L{"|p| ≥ 8?"}
    L -- "Không" --> F(["false"])
    L -- "Có" --> X["Duyệt từng ký tự ch"]
    X --> A{"ch giống ký tự trước?"}
    A -- "Có" --> F
    A -- "Không" --> C["Bật cờ: thường / hoa / số / đặc biệt"]
    C --> M{"Còn ký tự?"}
    M -- "Có" --> X
    M -- "Không" --> K{"Cả 4 cờ đều bật?"}
    K -- "Có" --> T(["true"])
    K -- "Không" --> F
```

Vài ví dụ:

```mermaid
flowchart LR
    P1["'aB3!aB3!'"] --> R1(["true: đủ 4 loại, không lặp kề"])
    P2["'Me+You--IsMyDream'"] --> R2(["false: '--' lặp kề, cũng thiếu chữ số"])
    P3["'abcdefG1'"] --> R3(["false: thiếu ký tự đặc biệt"])
```

### Các bước giải

1. Nếu độ dài nhỏ hơn 8, trả về `false`.
2. Duyệt các ký tự; nếu ký tự bằng ký tự ngay trước, trả về `false`.
3. Bật cờ tương ứng: chữ thường, chữ hoa, chữ số, hoặc đặc biệt (chỉ khi thuộc tập đã cho).
4. Cuối cùng trả về `true` khi và chỉ khi cả bốn cờ đều bật.

### Độ phức tạp

- **Thời gian:** O(n), một lượt quét.
- **Bộ nhớ:** O(1), bốn cờ và tập ký tự đặc biệt cố định.

### Sau bài này bạn nên biết

- Gộp nhiều điều kiện cục bộ vào **một lượt quét với các cờ**: gọn, nhanh và dễ đọc.
- Kiểm tra điều kiện rẻ nhất (độ dài) trước, và **dừng sớm** khi đã chắc chắn sai.
- Định nghĩa "đặc biệt" theo **tập cho trước**, không phải "mọi ký tự không phải chữ hay số".
- Trong C#, `char.IsLower`/`IsUpper` nhận cả chữ Unicode; so khoảng ASCII tường minh an toàn hơn khi đề chỉ nói về chữ cái Latin.

### Bài nâng cao gợi ý

- [420. Strong Password Checker](#p0420): phiên bản khó, hỏi số thao tác tối thiểu để mật khẩu thành mạnh.
- [1784. Check if Binary String Has at Most One Segment of Ones](#p1784): luyện so sánh ký tự với ký tự trước.
- [2309. Greatest English Letter in Upper and Lower Case](#p2309): phân loại chữ hoa/thường trong một lượt.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2301"></a>2301. Match Substring After Replacement

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/match-substring-after-replacement/) · [Lời giải 4 ngôn ngữ](../../hard/2301-match-substring-after-replacement/)

### Bài toán hỏi gì

Cho chuỗi `s`, chuỗi mẫu `sub` và một danh sách phép thay ký tự một chiều `[cũ, mới]`. Mỗi vị trí của `sub` được thay **tối đa một lần**. Hỏi có cách thay nào khiến `sub` trở thành một đoạn con liên tiếp của `s` hay không.

### Cách nghĩ

- **Đọc kỹ ràng buộc trước khi nghĩ thuật toán.** Mỗi vị trí của `sub` được thay độc lập và chỉ một lần, nên không có chuỗi thay thế dây chuyền kiểu `a → b → c`. Vậy vị trí `j` của `sub` "khớp" với ký tự `c` của `s` khi và chỉ khi `sub[j] == c` **hoặc** cặp `(sub[j], c)` nằm trong danh sách phép thay.
- **So khớp bị "nới lỏng" thành phép so sánh từng ký tự.** Bài toán trở thành tìm chuỗi con quen thuộc như [28. Find the Index of the First Occurrence in a String](#p0028), chỉ khác ở chỗ phép "bằng nhau" giờ là một quan hệ cho trước. Các thuật toán như KMP không dùng được trực tiếp, vì quan hệ này không bắc cầu và không đối xứng (thay `a → b` không có nghĩa là thay `b → a`).
- **Kích thước nói lên cách làm.** Độ dài `s` và `sub` chỉ cỡ vài nghìn, nên thử mọi vị trí bắt đầu, mỗi vị trí so sánh tối đa `len(sub)` ký tự, là O(n·m), khoảng 25 triệu phép so sánh rất rẻ. Không cần gì phức tạp hơn.
- **Điều quan trọng là mỗi phép so sánh phải O(1).** Lưu các phép thay vào bảng boolean `can[128][128]` (hoặc tập hợp các cặp). Tra bảng thay vì duyệt lại danh sách phép thay mỗi lần.
- **Cẩn thận chiều thay:** ta chỉ được biến đổi ký tự **của `sub`**, nên phải tra `can[sub[j]][s[i+j]]`, không phải chiều ngược lại.

### Kiến thức cần có trước

- Tìm chuỗi con bằng cách thử mọi vị trí bắt đầu, như [28. Find the Index of the First Occurrence in a String](#p0028).
- Mã ASCII của ký tự và cách dùng mảng 2 chiều làm bảng tra cứu nhanh.
- Ý thức về quan hệ một chiều (không đối xứng) khi mô hình hóa dữ liệu.

### Ý tưởng và sơ đồ

Ví dụ `s = "fool3e7bar"`, `sub = "leet"`, phép thay `e→3`, `t→7`, `t→8`. Tại vị trí bắt đầu `i = 3`, đoạn của `s` là `"l3e7"`:

```mermaid
flowchart LR
    A["j=0: 'l' vs 'l'<br/>bằng nhau"] --> B["j=1: 'e' vs '3'<br/>có e→3"]
    B --> C["j=2: 'e' vs 'e'<br/>bằng nhau"]
    C --> D["j=3: 't' vs '7'<br/>có t→7"]
    D --> R(["Khớp: trả về true"])
```

Quy trình kiểm tra cho mỗi vị trí bắt đầu, dừng sớm ngay khi gặp một cặp không khớp:

```mermaid
flowchart TD
    I["Chọn vị trí bắt đầu i"] --> J["j = 0"]
    J --> Q{"sub[j] == s[i+j]<br/>hoặc can[sub[j]][s[i+j]]?"}
    Q -- "Không" --> N["Bỏ vị trí i,<br/>thử i + 1"]
    Q -- "Có" --> L{"j là ký tự cuối?"}
    L -- "Chưa" --> NJ["j = j + 1"] --> Q
    L -- "Rồi" --> OK(["Trả về true"])
    N --> I
```

### Các bước giải

1. Tạo bảng `can[128][128]` toàn `false`; với mỗi phép thay `[a, b]`, đặt `can[a][b] = true`.
2. Với mỗi vị trí bắt đầu `i` từ `0` đến `len(s) − len(sub)`:
   - so sánh lần lượt `sub[j]` với `s[i + j]`; cặp hợp lệ nếu hai ký tự bằng nhau hoặc `can[sub[j]][s[i + j]]` đúng;
   - gặp cặp không hợp lệ thì dừng, sang `i` tiếp theo;
   - nếu mọi cặp đều hợp lệ, trả về `true`.
3. Hết vị trí mà không khớp: trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n·m + số phép thay), với `n = len(s)`, `m = len(sub)`: mỗi vị trí bắt đầu so sánh tối đa `m` ký tự.
- **Bộ nhớ:** O(1), bảng có kích thước cố định 128 × 128.

### Sau bài này bạn nên biết

- Khi phép "bằng nhau" bị thay bằng một quan hệ tùy ý, các thuật toán so khớp tinh vi (KMP, Z-function) thường mất tác dụng, nhưng cách thử mọi vị trí vẫn luôn đúng.
- **Hãy nhìn ràng buộc kích thước** trước khi tìm thuật toán thông minh: O(n·m) với n, m cỡ 5000 là hoàn toàn chấp nhận được.
- Bảng tra 2 chiều theo mã ký tự là cách biến tập các cặp thành phép kiểm tra O(1), nhanh hơn băm chuỗi.
- Bẫy hay gặp: tra ngược chiều phép thay, hoặc quên rằng ký tự giống nhau thì không cần thay.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](#p0028): tìm chuỗi con với phép so sánh thông thường; nền tảng để hiểu khi nào KMP dùng được.
- [459. Repeated Substring Pattern](#p0459): so khớp chuỗi với cấu trúc lặp, luyện tư duy về chuỗi con.
- [1392. Longest Happy Prefix](#p1392): dùng hàm tiền tố của KMP, cho thấy sức mạnh của so khớp chính xác mà bài này không dùng được.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](01-mang-va-bang-bam.md#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p2309"></a>2309. Greatest English Letter in Upper and Lower Case

**Độ khó:** Dễ · **Tag:** Hash Table, String, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/) · [Lời giải 4 ngôn ngữ](../../easy/2309-greatest-english-letter-in-upper-and-lower-case/)

### Bài toán hỏi gì

Trong các chữ cái xuất hiện trong chuỗi **cả ở dạng hoa lẫn dạng thường**, trả về chữ đứng sau cùng trong bảng chữ cái (viết hoa). Nếu không có chữ nào như vậy, trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** với mỗi ký tự, quét lại cả chuỗi để tìm dạng kia của nó: O(n²). Không cần thiết.
- **Câu hỏi "ký tự này có xuất hiện không?"** gợi ý ngay một **tập hợp**: bỏ mọi ký tự vào set một lần, sau đó tra cứu O(1).
- **Muốn chữ "lớn nhất":** thay vì tìm mọi chữ hợp lệ rồi lấy max, hãy duyệt bảng chữ cái **từ `Z` ngược về `A`** và dừng ở chữ hợp lệ đầu tiên. Bảng chữ cái chỉ có 26 chữ, nên vòng lặp này coi như hằng số.
- Mẹo nhỏ: trong ASCII, chữ thường cách chữ hoa đúng 32 (`'a' − 'A' = 32`), nên đổi dạng chỉ là cộng một hằng số.

### Kiến thức cần có trước

- Tập hợp và tra cứu O(1).
- Mã ASCII của chữ hoa và chữ thường.
- Mẹo "duyệt theo thứ tự ưu tiên và dừng sớm" thay vì tìm tất cả rồi chọn.

### Ý tưởng và sơ đồ

Ví dụ `s = "arRAzFif"`, tập ký tự là `{a, r, R, A, z, F, i, f}`:

```mermaid
flowchart LR
    Z["Z: có Z? không"] --> Y["... (Y đến S) không"]
    Y --> R["R: có R và r"]
    R --> OUT(["Trả về 'R'"])
```

Quyết định cho mỗi chữ cái:

```mermaid
flowchart TD
    C["c từ 'Z' về 'A'"] --> Q{"c và chữ thường của c<br/>đều có trong tập?"}
    Q -- "Có" --> RET(["Trả về c"])
    Q -- "Không" --> N{"Còn chữ nào?"}
    N -- "Còn" --> C
    N -- "Hết" --> EMPTY(["Trả về chuỗi rỗng"])
```

### Các bước giải

1. Tạo tập hợp chứa mọi ký tự của `s`.
2. Duyệt `c` từ `'Z'` về `'A'`: nếu cả `c` và chữ thường tương ứng đều có trong tập, trả về `c`.
3. Không tìm thấy: trả về `""`.

### Độ phức tạp

- **Thời gian:** O(n + 26).
- **Bộ nhớ:** O(1), tập hợp chứa tối đa 52 chữ cái.

### Sau bài này bạn nên biết

- Khi tập giá trị có thể có rất nhỏ (26 chữ cái), duyệt **toàn bộ tập giá trị** thường đơn giản hơn duyệt dữ liệu.
- Duyệt theo thứ tự ưu tiên giảm dần và dừng ở kết quả đầu tiên là cách lấy "max thỏa điều kiện" gọn nhất.
- Có thể thay set bằng hai bitmask 26 bit (một cho chữ hoa, một cho chữ thường), rồi lấy bit cao nhất của phép AND.

### Bài nâng cao gợi ý

- [1832. Check if the Sentence Is Pangram](01-mang-va-bang-bam.md#p1832): dùng tập hợp chữ cái để kiểm tra đủ 26 chữ.
- [2351. First Letter to Appear Twice](#p2351): tập hợp ký tự đã gặp, dừng sớm.
- [1763. Longest Nice Substring](#p1763): cùng khái niệm "chữ có cả dạng hoa và thường", nhưng tìm đoạn con dài nhất, cần chia để trị.

### Bài liên quan (cùng tag)

- [1638. Count Substrings That Differ by One Character](#p1638) (Enumeration, Hash Table, String)
- [2014. Longest Subsequence Repeated k Times](#p2014) (Enumeration, Hash Table, String)
- [2272. Substring With Largest Variance](10-quy-hoach-dong.md#p2272) (Enumeration, Hash Table, String)
- [2306. Naming a Company](01-mang-va-bang-bam.md#p2306) (Enumeration, Hash Table, String)
- [2947. Count Beautiful Substrings I](#p2947) (Enumeration, Hash Table, String)
- [3389. Minimum Operations to Make Character Frequencies Equal](10-quy-hoach-dong.md#p3389) (Enumeration, Hash Table, String)

---

## <a id="p2315"></a>2315. Count Asterisks

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/count-asterisks/) · [Lời giải 4 ngôn ngữ](../../easy/2315-count-asterisks/)

### Bài toán hỏi gì

Các dấu `|` trong chuỗi được ghép thành từng cặp liên tiếp: cái thứ 1 với cái thứ 2, cái thứ 3 với cái thứ 4, v.v. Đếm số dấu `*` **không** nằm giữa hai vạch của một cặp.

### Cách nghĩ

- **Ngây thơ:** tìm vị trí mọi dấu `|`, rồi với mỗi dấu `*` kiểm tra xem nó có lọt vào khoảng của cặp nào không. Đúng nhưng rườm rà và tốn O(n · số cặp).
- **Quan sát:** đi từ trái sang phải, mỗi dấu `|` **lật trạng thái** "đang ở trong cặp" hay "đang ở ngoài": vạch lẻ mở, vạch chẵn đóng. Vậy chỉ cần **một biến cờ** boolean.
- Khi gặp `*`, chỉ đếm nếu cờ đang báo "ở ngoài". Đây là kỹ thuật "quét một lần với trạng thái", giống cách đếm độ sâu ngoặc nhưng chỉ có hai mức 0 và 1.

### Kiến thức cần có trước

- Duyệt chuỗi từng ký tự và giữ một biến trạng thái, như khi kiểm tra ngoặc ở [20. Valid Parentheses](07-ngan-xep.md#p0020).

### Ý tưởng và sơ đồ

Máy trạng thái hai trạng thái, mỗi `|` chuyển qua lại:

```mermaid
stateDiagram-v2
    Ngoai: Ngoài cặp (đếm *)
    Trong: Trong cặp (bỏ qua *)
    [*] --> Ngoai
    Ngoai --> Trong: gặp |
    Trong --> Ngoai: gặp |
    Ngoai --> Ngoai: gặp * (count++)
    Trong --> Trong: gặp *
```

Lần theo chuỗi `*|**|*`:

```mermaid
flowchart LR
    A["'*' ngoài → 1"] --> B["'|' vào trong"]
    B --> C["'**' bỏ qua"]
    C --> D["'|' ra ngoài"]
    D --> E["'*' ngoài → 2"]
    E --> F(["Kết quả 2"])
```

### Các bước giải

1. `inside = false`, `count = 0`.
2. Với mỗi ký tự: nếu là `|` thì đảo `inside`; nếu là `*` và `inside` là false thì tăng `count`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n): một lần duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhiều bài "đoạn được bao bởi dấu phân cách" chỉ cần một cờ bật/tắt, không cần lưu vị trí.
- Khi các cặp lồng nhau thì cờ không đủ, phải dùng bộ đếm độ sâu hoặc ngăn xếp.
- Đề đảm bảo số `|` là chẵn; nếu không, phần sau vạch lẻ cuối sẽ bị coi là "trong cặp", cần đọc kỹ quy ước.

### Bài nâng cao gợi ý

- [1614. Maximum Nesting Depth of the Parentheses](#p1614): nâng cờ hai mức thành bộ đếm độ sâu.
- [1021. Remove Outermost Parentheses](07-ngan-xep.md#p1021): quét một lần, dựa vào độ sâu để quyết định giữ ký tự.
- [2278. Percentage of Letter in String](#p2278): bài đếm ký tự đơn giản để luyện tay.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2325"></a>2325. Decode the Message

**Độ khó:** Dễ · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/decode-the-message/) · [Lời giải 4 ngôn ngữ](../../easy/2325-decode-the-message/)

### Bài toán hỏi gì

Một câu "khóa" định nghĩa bảng thay thế chữ cái: các chữ cái khác nhau trong khóa, theo thứ tự xuất hiện **lần đầu**, lần lượt ứng với `a`, `b`, `c`, ... Dùng bảng đó để giải mã một thông điệp; dấu cách giữ nguyên.

### Cách nghĩ

- **Ngây thơ:** với mỗi ký tự của thông điệp, quét lại khóa để tìm xem nó là chữ cái khác nhau thứ mấy. Mỗi lần quét tốn O(|key|), tổng O(|key| · |message|). Chạy được vì đầu vào nhỏ, nhưng lặp lại cùng một việc rất nhiều lần.
- **Câu hỏi đúng:** bảng giải mã **không phụ thuộc** vào thông điệp. Vậy hãy dựng bảng **một lần**, rồi tra cứu O(1) cho từng ký tự.
- Chỉ **lần xuất hiện đầu tiên** của mỗi chữ cái trong khóa có ý nghĩa; các lần sau bỏ qua. Câu hỏi "chữ này đã có trong bảng chưa?" chính là việc của bảng băm (hoặc mảng 26 ô).
- Mẹo nhỏ: cho sẵn `' ' → ' '` vào bảng, khi đó bước giải mã không cần nhánh riêng cho dấu cách.

### Kiến thức cần có trước

- Bảng băm hoặc mảng đánh chỉ số theo chữ cái (`ch - 'a'`).
- Chuyển đổi ký tự và mã số: `chr/ord` trong Python, `String.fromCharCode` trong JS, phép cộng trên `char` trong C#.
- Bài nhập môn về bảng ánh xạ ký tự: [205. Isomorphic Strings](01-mang-va-bang-bam.md#p0205).

### Ý tưởng và sơ đồ

Dựng bảng với khóa `"the quick ..."`: mỗi chữ mới nhận chữ cái thường kế tiếp, chữ đã gặp thì bỏ qua.

```mermaid
flowchart LR
    T["'t' mới<br/>t → a"] --> H["'h' mới<br/>h → b"] --> E["'e' mới<br/>e → c"] --> SP["' ' bỏ qua"] --> Q["'q' mới<br/>q → d"] --> DOT["..."] --> E2["'e' lần 2<br/>đã có, bỏ qua"]
```

Quy tắc xử lý từng ký tự của khóa:

```mermaid
flowchart TD
    C["Ký tự ch của khóa"] --> S{"ch là dấu cách?"}
    S -- "Có" --> SKIP["Bỏ qua"]
    S -- "Không" --> IN{"ch đã có trong bảng?"}
    IN -- "Có" --> SKIP
    IN -- "Không" --> ADD["bảng[ch] = chữ kế tiếp<br/>(a, b, c, ...)"]
```

Sau đó giải mã: thay mỗi ký tự của thông điệp bằng `bảng[ký tự]`.

### Các bước giải

1. Tạo bảng với cặp sẵn `' ' → ' '`.
2. Duyệt khóa; gặp chữ cái chưa có trong bảng thì gán cho nó chữ cái thường kế tiếp.
3. Duyệt thông điệp, nối `bảng[ch]` vào kết quả.
4. Trả về chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(|key| + |message|): mỗi ký tự được xét đúng một lần.
- **Bộ nhớ:** O(1) cho bảng 26 chữ cái (không kể chuỗi kết quả).

### Sau bài này bạn nên biết

- Tách việc **dựng bảng** (làm một lần) khỏi việc **tra cứu** (làm nhiều lần): mẫu tiền xử lý rất phổ biến.
- "Chỉ tính lần xuất hiện đầu tiên" = kiểm tra tồn tại trước khi ghi.
- Ghép chuỗi trong vòng lặp: dùng `"".join` (Python) hoặc `StringBuilder` (C#) để tránh O(n²) do chuỗi bất biến.
- Đưa trường hợp đặc biệt (dấu cách) vào chính bảng giúp code gọn, ít nhánh.

### Bài nâng cao gợi ý

- [205. Isomorphic Strings](01-mang-va-bang-bam.md#p0205): kiểm tra hai chuỗi có cùng một phép ánh xạ ký tự một-một hay không.
- [290. Word Pattern](01-mang-va-bang-bam.md#p0290): ánh xạ hai chiều giữa ký tự và từ.
- [890. Find and Replace Pattern](01-mang-va-bang-bam.md#p0890): chuẩn hóa mỗi từ theo thứ tự xuất hiện lần đầu, đúng ý tưởng của bài này.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)

---

## <a id="p2343"></a>2343. Query Kth Smallest Trimmed Number

**Độ khó:** Trung bình · **Tag:** Array, String, Divide and Conquer, Sorting, Heap (Priority Queue), Radix Sort, Quickselect · [Đề bài trên LeetCode](https://leetcode.com/problems/query-kth-smallest-trimmed-number/) · [Lời giải 4 ngôn ngữ](../../medium/2343-query-kth-smallest-trimmed-number/)

### Bài toán hỏi gì

Có một danh sách chuỗi chữ số cùng độ dài. Mỗi truy vấn giữ lại `trim` chữ số bên phải của mọi chuỗi, rồi hỏi chỉ số của số nhỏ thứ `k` trong các số đã cắt; hai số bằng nhau thì số có chỉ số nhỏ hơn được coi là nhỏ hơn.

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, cắt chuỗi, sắp xếp các cặp (chuỗi đã cắt, chỉ số), lấy phần tử thứ `k`. Chi phí O(q · n log n · L), chạy được với giới hạn nhỏ nhưng làm lại cùng một việc nhiều lần.
- **Quan sát 1:** các chuỗi đã cắt có cùng độ dài, nên **so sánh như số** cũng chính là **so sánh như chuỗi**; số 0 ở đầu không gây rắc rối. Không bao giờ cần đổi sang số (chuỗi dài 100 chữ số sẽ tràn mọi kiểu nguyên).
- **Quan sát 2:** "sắp xếp theo `t` chữ số cuối" với mọi `t` từ 1 tới `L` chính là các **trạng thái trung gian của radix sort LSD** (sắp từ chữ số hàng đơn vị trở lên). Sau lượt thứ `t`, các chỉ số đã được sắp theo `t` chữ số cuối.
- **Quan sát 3:** radix sort dùng các lượt phân thùng **ổn định**. Bắt đầu từ thứ tự chỉ số `0, 1, ..., n−1`, tính ổn định đảm bảo hai số bằng nhau giữ thứ tự chỉ số: đúng luật hoà mà đề yêu cầu, không cần xử lý thêm.
- Vậy chỉ cần chạy radix sort một lần, lưu thứ tự sau mỗi lượt, và mọi truy vấn trả lời trong O(1).

### Kiến thức cần có trước

- Sắp xếp đếm (counting sort) và tính **ổn định** của thuật toán sắp xếp.
- Radix sort LSD; bài [164. Maximum Gap](17-sap-xep-heap-chia-de-tri.md#p0164) là ví dụ kinh điển dùng radix sort để đạt thời gian tuyến tính.

### Ý tưởng và sơ đồ

Ví dụ `nums = ["102", "473", "251", "814"]`. Mỗi lượt phân 10 thùng theo một chữ số, đi từ phải sang trái:

```mermaid
flowchart TD
    S["orders[0] = [0, 1, 2, 3]"] --> P1["Lượt 1, chữ số cuối: 2, 3, 1, 4<br/>orders[1] = [2, 0, 1, 3]"]
    P1 --> P2["Lượt 2, hai chữ số cuối: 02, 73, 51, 14<br/>orders[2] = [0, 3, 2, 1]"]
    P2 --> P3["Lượt 3, đủ ba chữ số<br/>orders[3] = [0, 2, 1, 3]"]
    P3 --> Q(["Truy vấn k = 2, trim = 3 → orders[3][1] = 2"])
```

Một lượt phân thùng ổn định (ví dụ lượt 2, xét chữ số hàng chục, đầu vào `[2, 0, 1, 3]`):

```mermaid
flowchart LR
    IN["Thứ tự vào: 2, 0, 1, 3<br/>chữ số hàng chục: 5, 0, 7, 1"] --> B0["thùng 0: [0]"]
    IN --> B1["thùng 1: [3]"]
    IN --> B5["thùng 5: [2]"]
    IN --> B7["thùng 7: [1]"]
    B0 --> OUT(["Nối các thùng: 0, 3, 2, 1"])
    B1 --> OUT
    B5 --> OUT
    B7 --> OUT
```

### Các bước giải

1. Khởi tạo `order = [0, 1, ..., n−1]`, `orders = [order]`.
2. Với vị trí chữ số từ `L − 1` về `0`: duyệt `order`, bỏ mỗi chỉ số vào thùng theo chữ số ở vị trí đó (giữ thứ tự trong thùng), nối 10 thùng lại thành `order` mới và thêm vào `orders`.
3. Truy vấn `(k, trim)` có đáp án `orders[trim][k − 1]`.

### Độ phức tạp

- **Thời gian:** O(L · n + q): mỗi lượt radix tuyến tính theo `n`, có `L` lượt.
- **Bộ nhớ:** O(L · n) để lưu thứ tự sau mỗi lượt (có thể giảm bằng cách xử lý truy vấn theo `trim` tăng dần).

### Sau bài này bạn nên biết

- Radix sort LSD cho ra **miễn phí** thứ tự theo mọi hậu tố; nhận ra điều đó biến nhiều truy vấn thành tra bảng.
- Tính ổn định của phép sắp xếp có thể **thay thế luật hoà**: chỉ cần bắt đầu từ thứ tự chỉ số.
- Với chuỗi số cùng độ dài, so sánh chuỗi là so sánh số; tránh chuyển sang số nguyên khi chuỗi dài.
- Trong C#, nếu so sánh chuỗi trực tiếp hãy dùng so sánh ordinal; radix sort tránh hẳn vấn đề này.

### Bài nâng cao gợi ý

- [164. Maximum Gap](17-sap-xep-heap-chia-de-tri.md#p0164): radix sort hoặc chia xô để tìm khoảng cách lớn nhất trong thời gian tuyến tính.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): tìm phần tử thứ `k` bằng quickselect hoặc heap, hai kỹ thuật khác có trong tag của bài này.
- [1985. Find the Kth Largest Integer in the Array](#p1985): phần tử thứ `k` khi các số là chuỗi dài, cần so sánh theo độ dài rồi theo chuỗi.

### Bài liên quan (cùng tag)

- [1985. Find the Kth Largest Integer in the Array](#p1985) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting, String)
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [912. Sort an Array](17-sap-xep-heap-chia-de-tri.md#p0912) (Array, Divide and Conquer, Heap (Priority Queue), Radix Sort, Sorting)
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Divide and Conquer, Heap (Priority Queue), Quickselect, Sorting)

---

## <a id="p2351"></a>2351. First Letter to Appear Twice

**Độ khó:** Dễ · **Tag:** Hash Table, String, Bit Manipulation, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/first-letter-to-appear-twice/) · [Lời giải 4 ngôn ngữ](../../easy/2351-first-letter-to-appear-twice/)

### Bài toán hỏi gì

Cho một chuỗi chữ cái thường. Đọc từ trái sang phải, tìm chữ cái có **lần xuất hiện thứ hai** đến sớm nhất. Đề đảm bảo luôn có ít nhất một chữ cái lặp lại.

### Cách nghĩ

- **Đọc kỹ tiêu chí:** "lần xuất hiện thứ hai sớm nhất" không phải "chữ cái xuất hiện đầu tiên mà có lặp". Với `"abba"`, chữ `a` xuất hiện trước, nhưng lần thứ hai của `b` (vị trí 2) đến trước lần thứ hai của `a` (vị trí 3), nên đáp án là `b`.
- **Ngây thơ:** với mỗi vị trí `j`, quét lại đoạn `[0, j)` xem đã có ký tự này chưa: O(n²). Chạy được vì chuỗi ngắn, nhưng không cần thiết.
- **Đặt câu hỏi đúng:** khi đứng ở vị trí `j`, ta chỉ cần biết *"chữ này đã gặp chưa?"*. Vị trí `j` đầu tiên trả lời "rồi" chính là lần xuất hiện thứ hai sớm nhất, nên dừng ngay ở đó.
- Câu hỏi "đã gặp chưa" là việc của một **tập hợp**. Nhưng bảng chữ cái chỉ có 26 chữ, nên tập hợp có thể thu gọn thành **26 bit** của một số nguyên: bit `i` bật nghĩa là chữ thứ `i` đã xuất hiện. Kiểm tra và thêm phần tử chỉ là một phép AND và một phép OR.

### Kiến thức cần có trước

- Tập hợp / bảng băm để ghi nhớ phần tử đã gặp, như [217. Contains Duplicate](01-mang-va-bang-bam.md#p0217).
- Phép toán bit cơ bản: dịch trái `1 << i`, AND để kiểm tra bit, OR để bật bit.
- Chuyển ký tự thành chỉ số: `c - 'a'`.

### Ý tưởng và sơ đồ

Duyệt chuỗi `"abccbaacz"`, mặt nạ `seen` ghi các chữ đã gặp:

```mermaid
flowchart LR
    A["'a': chưa gặp<br/>seen = {a}"] --> B["'b': chưa gặp<br/>seen = {a, b}"]
    B --> C["'c': chưa gặp<br/>seen = {a, b, c}"]
    C --> D{"'c': bit đã bật?"}
    D -- "Có" --> R(["Trả về 'c'"])
```

Lưu ý `b` và `a` cũng lặp lại phía sau, nhưng lần thứ hai của chúng đến muộn hơn nên không bao giờ được xét tới.

Quyết định tại mỗi ký tự:

```mermaid
flowchart TD
    S["Ký tự c, bit = 1 << (c - 'a')"] --> Q{"seen AND bit khác 0?"}
    Q -- "Có" --> R(["Trả về c"])
    Q -- "Không" --> U["seen = seen OR bit"]
    U --> N["Sang ký tự kế tiếp"]
```

### Các bước giải

1. Khởi tạo `seen = 0`.
2. Với mỗi ký tự `c` từ trái sang phải, tính `bit = 1 << (c - 'a')`.
3. Nếu `seen & bit` khác 0 thì trả về `c`; ngược lại `seen |= bit`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xét một lần và dừng sớm khi gặp lặp.
- **Bộ nhớ:** O(1), chỉ một số nguyên (theo nguyên lý chuồng bồ câu, không bao giờ cần quá 27 bước).

### Sau bài này bạn nên biết

- Bài "tìm phần tử lặp đầu tiên" chỉ cần **một lượt duyệt + tập đã gặp**, dừng ngay lần đầu tập trả lời "rồi".
- Khi miền giá trị nhỏ (26 chữ cái), dùng **mặt nạ bit** hoặc mảng 26 phần tử thay cho bảng băm: nhanh và gọn hơn.
- Phân biệt rõ "phần tử xuất hiện đầu tiên có lặp" với "phần tử có lần lặp đến sớm nhất"; đọc sai tiêu chí là lỗi phổ biến.
- Trong C#, kiểu trả về là `char`; trong JS/TS trả về chuỗi một ký tự.

### Bài nâng cao gợi ý

- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387): bài ngược lại, cần đếm tần suất trước rồi quét lần hai.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): tập đã gặp kết hợp cửa sổ trượt để tìm đoạn con không lặp dài nhất.
- [2405. Optimal Partition of String](11-tham-lam.md#p2405): dùng mặt nạ 26 bit, mỗi lần gặp chữ lặp thì cắt một đoạn mới.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): tìm phần tử lặp nhưng không được dùng thêm bộ nhớ, cần ý tưởng khác hẳn.

### Bài liên quan (cùng tag)

- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Bit Manipulation, Counting, Hash Table, String)
- [1684. Count the Number of Consistent Strings](01-mang-va-bang-bam.md#p1684) (Bit Manipulation, Counting, Hash Table, String)
- [2506. Count Pairs Of Similar Strings](01-mang-va-bang-bam.md#p2506) (Bit Manipulation, Counting, Hash Table, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Table, String)
- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, Hash Table, String)

---

## <a id="p2384"></a>2384. Largest Palindromic Number

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-palindromic-number/) · [Lời giải 4 ngôn ngữ](../../medium/2384-largest-palindromic-number/)

### Bài toán hỏi gì

Cho một chuỗi chữ số. Chọn một số chữ số trong đó (mỗi bản sao dùng tối đa một lần, ít nhất một chữ số), sắp xếp lại để được **số palindrome lớn nhất** không có số 0 vô nghĩa ở đầu, và trả về dưới dạng chuỗi.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con và mọi cách sắp xếp: bùng nổ tổ hợp, không khả thi.
- **Quan sát 1:** vì được sắp xếp tùy ý, thứ tự trong chuỗi gốc vô nghĩa; chỉ **số lượng** mỗi chữ số là quan trọng. Đếm 10 con số là đủ.
- **Quan sát 2 (cấu trúc palindrome):** một palindrome gồm **nửa trái**, **tối đa một chữ số ở giữa**, và nửa phải là ảnh gương của nửa trái. Mỗi chữ số ở hai nửa phải đi theo **cặp**.
- **Tham lam:** số nhiều chữ số hơn thì lớn hơn, nên dùng **càng nhiều cặp càng tốt**. Với cùng độ dài, số lớn hơn khi chữ số đầu lớn hơn, nên xếp các cặp từ **9 xuống 0** ở nửa trái. Chữ số giữa: chọn **chữ số lớn nhất còn lẻ** một bản.
- **Cái bẫy:** số 0 ở đầu. Nếu nửa trái chỉ gồm toàn cặp số 0 (không có cặp nào khác), dùng chúng sẽ tạo số 0 ở đầu, nên phải **bỏ hết nửa trái**. Nếu nửa trái có ít nhất một cặp khác 0, chữ số 0 sẽ nằm sau nó (vì xếp giảm dần) nên vẫn hợp lệ.
- Nếu sau đó không còn gì (ví dụ chuỗi `"00"`), đáp án là `"0"`.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 10 phần tử.
- Cấu trúc palindrome và ý tưởng ghép cặp, như ở [9. Palindrome Number](05-toan-va-bit.md#p0009).

### Ý tưởng và sơ đồ

Ví dụ `num = "444947137"`: đếm được `4` ×4, `7` ×2, `9` ×1, `1` ×1, `3` ×1.

```mermaid
flowchart TD
    C["Đếm: 4→4, 7→2, 9→1, 1→1, 3→1"] --> H["Nửa trái từ 9 xuống 0:<br/>7 một cặp, 4 hai cặp<br/>half = '744'"]
    H --> M["Giữa: chữ số lẻ lớn nhất = 9"]
    M --> R(["'744' + '9' + '447' = '7449447'"])
```

Quyết định với các trường hợp có số 0:

```mermaid
flowchart TD
    S["Xây half từ 9 xuống 0"] --> Q{"half bắt đầu bằng '0'?"}
    Q -- "Có (chỉ có cặp 0)" --> E["half = ''"] --> M
    Q -- "Không" --> M["mid = chữ số lẻ lớn nhất (hoặc rỗng)"]
    M --> R{"half + mid + đảo(half) rỗng?"}
    R -- "Có" --> Z(["Trả về '0'"])
    R -- "Không" --> OK(["Trả về chuỗi đó"])
```

Ví dụ `"00011"`: half = `"10"`, mid = `"0"` (0 có 3 bản, còn lẻ một), kết quả `"10001"`: số 0 nằm bên trong nên hợp lệ.

### Các bước giải

1. Đếm số lần xuất hiện của mỗi chữ số.
2. Xây `half` bằng cách nối chữ số `d` lặp `count[d] / 2` lần, với `d` từ 9 xuống 0.
3. Nếu `half` bắt đầu bằng `0`, đặt `half` rỗng.
4. `mid` = chữ số lớn nhất có số lần lẻ, hoặc rỗng.
5. Trả về `half + mid + đảo(half)`, hoặc `"0"` nếu chuỗi này rỗng.

### Độ phức tạp

- **Thời gian:** O(n): đếm một lượt, xây kết quả dài tối đa n.
- **Bộ nhớ:** O(n) cho chuỗi kết quả (bảng đếm chỉ 10 ô).

### Sau bài này bạn nên biết

- Khi được **sắp xếp lại tùy ý**, hãy nghĩ theo **bảng đếm** thay vì theo vị trí.
- Palindrome = cặp + tối đa một phần tử lẻ ở giữa; mẫu này lặp lại ở nhiều bài.
- So sánh số dạng chuỗi: dài hơn thắng trước, cùng độ dài thì so chữ số đầu. Từ đó ra thứ tự tham lam.
- Luôn kiểm tra các trường hợp biên với số 0: toàn số 0, số 0 chỉ ở giữa, số 0 chỉ đi theo cặp.

### Bài nâng cao gợi ý

- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409): cùng ý tưởng cặp + một phần tử giữa, nhưng chỉ hỏi độ dài.
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131): ghép cặp các từ hai chữ cái thay vì từng ký tự.
- [179. Largest Number](11-tham-lam.md#p0179): xếp các số để ghép thành số lớn nhất, một bài tham lam khác trên chuỗi số.
- [1328. Break a Palindrome](#p1328): thao tác tham lam trên palindrome để được chuỗi nhỏ nhất.

### Bài liên quan (cùng tag)

- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Greedy, Hash Table, String)
- [1400. Construct K Palindrome Strings](#p1400) (Counting, Greedy, Hash Table, String)
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131) (Counting, Greedy, Hash Table, String)
- [2182. Construct String With Repeat Limit](#p2182) (Counting, Greedy, Hash Table, String)
- [3016. Minimum Number of Pushes to Type Word II](01-mang-va-bang-bam.md#p3016) (Counting, Greedy, Hash Table, String)
- [3035. Maximum Palindromes After Operations](01-mang-va-bang-bam.md#p3035) (Counting, Greedy, Hash Table, String)

---

## <a id="p2390"></a>2390. Removing Stars From a String

**Độ khó:** Trung bình · **Tag:** String, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/removing-stars-from-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/2390-removing-stars-from-a-string/)

### Bài toán hỏi gì

Cho một chuỗi gồm chữ cái và dấu `*`. Mỗi dấu `*` xóa chính nó cùng với chữ cái **gần nhất bên trái** còn đang tồn tại. Trả về chuỗi còn lại sau khi xử lý hết các dấu sao (đề đảm bảo luôn có chữ để xóa).

### Cách nghĩ

- **Ngây thơ:** mô phỏng trực tiếp trên chuỗi: gặp `*` thì cắt bỏ hai ký tự khỏi chuỗi. Mỗi lần cắt ở giữa chuỗi tốn O(n), tổng cộng O(n²) khi chuỗi dài 10⁵.
- **Câu hỏi then chốt:** dấu `*` xóa chữ nào? Chữ **còn sống gần nhất** bên trái, tức là chữ được "thêm vào" **muộn nhất** mà chưa bị xóa. "Vào sau, ra trước" chính là **ngăn xếp** (LIFO).
- Vậy chỉ cần giữ các chữ còn sống trong một ngăn xếp: gặp chữ thì đẩy vào, gặp sao thì lấy ra. Mỗi thao tác O(1).
- Cuối cùng ngăn xếp (đọc từ đáy lên đỉnh) chính là chuỗi kết quả theo đúng thứ tự.
- Bài này giống hệt cơ chế phím **Backspace** khi gõ chữ: `*` là phím xóa lùi.

### Kiến thức cần có trước

- Ngăn xếp: đẩy (push) và lấy ra (pop) ở đỉnh, O(1).
- Xây chuỗi hiệu quả: `list` + `join` trong Python, mảng + `join` trong JS/TS, `StringBuilder` trong C#.
- Bài nền về ngăn xếp: [20. Valid Parentheses](07-ngan-xep.md#p0020).

### Ý tưởng và sơ đồ

Mô phỏng với `s = "leet**cod*e"`:

```mermaid
flowchart LR
    A["l, e, e, t<br/>stack: leet"] --> B["* → bỏ t<br/>stack: lee"]
    B --> C["* → bỏ e<br/>stack: le"]
    C --> D["c, o, d<br/>stack: lecod"]
    D --> E["* → bỏ d<br/>stack: leco"]
    E --> F["e<br/>stack: lecoe"]
    F --> R(["Kết quả: lecoe"])
```

Quyết định cho từng ký tự rất đơn giản:

```mermaid
flowchart TD
    X["Đọc ký tự ch"] --> Q{"ch là dấu sao?"}
    Q -- "Có" --> P["Lấy ra đỉnh ngăn xếp"]
    Q -- "Không" --> U["Đẩy ch vào ngăn xếp"]
    P --> N["Ký tự tiếp theo"]
    U --> N
    N --> X
```

### Các bước giải

1. Tạo ngăn xếp rỗng (hoặc `StringBuilder`).
2. Duyệt từng ký tự: nếu là `*` thì bỏ phần tử đỉnh, ngược lại thì đẩy ký tự vào.
3. Nối các ký tự trong ngăn xếp từ đáy lên đỉnh và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đẩy hoặc lấy ra đúng một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp, cũng chính là kết quả.

### Sau bài này bạn nên biết

- Dấu hiệu nhận ra ngăn xếp: một thao tác tác động lên **phần tử gần nhất còn tồn tại** về một phía.
- Dùng chính chuỗi kết quả (`StringBuilder`, mảng ký tự) làm ngăn xếp: vừa đỡ tốn bộ nhớ vừa không cần đảo ngược ở cuối.
- Tránh nối chuỗi bằng `+` hoặc cắt chuỗi trong vòng lặp: chuỗi bất biến nên mỗi lần như vậy tốn O(n).
- Nếu đề **không** đảm bảo luôn có chữ để xóa, phải kiểm tra ngăn xếp rỗng trước khi lấy ra.

### Bài nâng cao gợi ý

- [844. Backspace String Compare](02-hai-con-tro.md#p0844): cùng cơ chế xóa lùi; có thêm lời giải hai con trỏ đi ngược với O(1) bộ nhớ.
- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): ngăn xếp loại bỏ các cặp ký tự kề nhau giống nhau.
- [735. Asteroid Collision](07-ngan-xep.md#p0735): ngăn xếp với quy tắc "va chạm" phức tạp hơn giữa phần tử mới và đỉnh.
- [71. Simplify Path](07-ngan-xep.md#p0071): ngăn xếp các thư mục, `..` đóng vai trò như dấu xóa.

### Bài liên quan (cùng tag)

- [844. Backspace String Compare](02-hai-con-tro.md#p0844) (Simulation, Stack, String)
- [1910. Remove All Occurrences of a Substring](07-ngan-xep.md#p1910) (Simulation, Stack, String)
- [2211. Count Collisions on a Road](07-ngan-xep.md#p2211) (Simulation, Stack, String)
- [2296. Design a Text Editor](15-thiet-ke-cau-truc-du-lieu.md#p2296) (Simulation, Stack, String)
- [2696. Minimum String Length After Removing Substrings](07-ngan-xep.md#p2696) (Simulation, Stack, String)
- [3174. Clear Digits](01-mang-va-bang-bam.md#p3174) (Simulation, Stack, String)

---

## <a id="p2399"></a>2399. Check Distances Between Same Letters

**Độ khó:** Dễ · **Tag:** Array, Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/check-distances-between-same-letters/) · [Lời giải 4 ngôn ngữ](../../easy/2399-check-distances-between-same-letters/)

### Bài toán hỏi gì

Mỗi chữ cái xuất hiện trong chuỗi đều xuất hiện **đúng hai lần**. Một bảng 26 số cho biết, với mỗi chữ cái, giữa hai lần xuất hiện của nó phải có bao nhiêu ký tự. Kiểm tra mọi chữ cái có mặt trong chuỗi đều đúng với bảng (chữ không xuất hiện thì bỏ qua).

### Cách nghĩ

- **Ngây thơ:** với mỗi chữ cái, tìm vị trí đầu và cuối bằng `indexOf` / `lastIndexOf`: 26 lần quét, O(26·n). Vẫn nhanh, nhưng có thể gọn hơn.
- **Câu hỏi đúng:** khoảng cách chỉ tính được khi gặp lần xuất hiện **thứ hai**, và khi đó ta chỉ cần biết **lần đầu ở đâu**. Vậy hãy ghi nhớ vị trí đầu tiên của mỗi chữ trong lúc duyệt.
- Bảng chữ cái chỉ có 26 chữ thường, nên "bảng băm" tốt nhất là một **mảng 26 phần tử** đánh chỉ số bằng `ch − 'a'`.
- Số ký tự **ở giữa** hai vị trí `i < j` là `j − i − 1`, không phải `j − i`. Đây là lỗi lệch một dễ gặp nhất của bài.
- Có thể dừng sớm ngay khi gặp một chữ sai.

### Kiến thức cần có trước

- Đổi ký tự sang chỉ số: `ord(ch) − ord('a')`, `charCodeAt(i) − 97`, `ch − 'a'`.
- Dùng mảng cố định làm bảng băm cho bảng chữ cái nhỏ.

### Ý tưởng và sơ đồ

Với `s = "abaccb"`, bảng yêu cầu `a → 1`, `b → 3`, `c → 0`:

```mermaid
flowchart LR
    A["i=0 'a': lưu first[a]=0"] --> B["i=1 'b': lưu first[b]=1"]
    B --> C["i=2 'a': 2−0−1 = 1 ✓"]
    C --> D["i=3 'c': lưu first[c]=3"]
    D --> E["i=4 'c': 4−3−1 = 0 ✓"]
    E --> F["i=5 'b': 5−1−1 = 3 ✓"]
    F --> R(["Trả về true"])
```

Xử lý mỗi ký tự:

```mermaid
flowchart TD
    X["Ký tự c tại i"] --> Q{"first[c] = −1?"}
    Q -- "Có, lần đầu" --> S["first[c] = i"]
    Q -- "Không, lần hai" --> K{"i − first[c] − 1 = distance[c]?"}
    K -- "Không" --> F(["Trả về false"])
    K -- "Có" --> N["Ký tự tiếp theo"]
    S --> N
```

### Các bước giải

1. Tạo mảng `first[26]` gán toàn `−1`.
2. Duyệt chuỗi; với chữ `c` ở vị trí `i`: nếu `first[c] = −1` thì lưu `i`; ngược lại so `i − first[c] − 1` với `distance[c]`, sai thì trả về `false`.
3. Duyệt xong mà không sai, trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), mảng 26 phần tử cố định.

### Sau bài này bạn nên biết

- Với bảng chữ cái nhỏ và cố định, **mảng đếm / mảng vị trí** nhanh và gọn hơn bảng băm tổng quát.
- Mẫu "**ghi nhớ lần xuất hiện đầu tiên**" để tính khoảng cách khi gặp lại: dùng trong rất nhiều bài về chuỗi.
- Cẩn thận lệch một: số phần tử **giữa** hai vị trí là `j − i − 1`, độ dài đoạn **bao gồm** hai đầu là `j − i + 1`.
- Dùng giá trị canh (sentinel) `−1` để phân biệt "chưa gặp" với vị trí 0.

### Bài nâng cao gợi ý

- [1624. Largest Substring Between Two Equal Characters](#p1624): cùng mẫu ghi nhớ vị trí đầu tiên, tìm khoảng cách lớn nhất.
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387): mảng đếm 26 phần tử cho chuỗi.
- [205. Isomorphic Strings](01-mang-va-bang-bam.md#p0205): ánh xạ giữa các ký tự bằng mảng / bảng băm.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](01-mang-va-bang-bam.md#p0500) (Array, Hash Table, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Array, Hash Table, String)

---

## <a id="p2414"></a>2414. Length of the Longest Alphabetical Continuous Substring

**Độ khó:** Trung bình · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/length-of-the-longest-alphabetical-continuous-substring/) · [Lời giải 4 ngôn ngữ](../../medium/2414-length-of-the-longest-alphabetical-continuous-substring/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường, tìm đoạn con liên tiếp dài nhất mà mỗi ký tự đứng ngay sau ký tự trước nó trong bảng chữ cái (như `"cde"`), rồi trả về độ dài đoạn đó.

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn con `(i, j)` và kiểm tra từng cặp ký tự kề nhau: O(n²) đoạn, mỗi đoạn tốn thêm O(n). Quá chậm khi chuỗi dài tới 10^5.
- **Câu hỏi then chốt:** một đoạn "liên tiếp theo bảng chữ cái" có tính chất gì? Nó được quyết định **hoàn toàn bởi từng cặp kề nhau**: đoạn hợp lệ khi và chỉ khi mọi cặp `s[k], s[k+1]` bên trong thỏa `s[k+1] = s[k] + 1`.
- Vì điều kiện chỉ nhìn cặp kề nhau, chuỗi bị **cắt thành các "đợt" (run)** ở những chỗ điều kiện bị vỡ. Đoạn tốt nhất luôn là một đợt trọn vẹn: kéo dài nó sang hai bên chỉ có lợi cho đến khi chạm chỗ vỡ.
- Vậy chỉ cần đi một lượt, giữ độ dài đợt đang kết thúc tại vị trí hiện tại: nối thêm 1 nếu điều kiện đúng, ngược lại đặt lại về 1. Đây là cùng khuôn với bài đếm dãy số 1 liên tiếp dài nhất.
- **Chi tiết nhỏ:** `"za"` không phải liên tiếp, vì sau `z` không còn chữ nào. So sánh mã ký tự (`ord`, `charCodeAt`) tự động xử lý đúng: mã của `a` không bằng mã của `z` cộng 1.

### Kiến thức cần có trước

- Mã ký tự: `ord` trong Python, `charCodeAt` trong JS/TS, phép cộng trên `char` trong C#.
- Mẫu "đếm đợt liên tiếp dài nhất" bằng một biến đếm và một biến lưu kỷ lục.

### Ý tưởng và sơ đồ

Lần theo chuỗi `"yzabcd"`: chỗ vỡ duy nhất là giữa `z` và `a`.

```mermaid
flowchart LR
    Y["y<br/>run = 1"] --> Z["z<br/>run = 2"]
    Z -- "a ≠ z + 1: vỡ" --> A["a<br/>run = 1"]
    A --> B["b<br/>run = 2"]
    B --> C["c<br/>run = 3"]
    C --> D["d<br/>run = 4"]
    D --> R(["best = 4"])
```

Quyết định tại mỗi bước chỉ phụ thuộc vào ký tự trước:

```mermaid
flowchart TD
    S["Xét s[i], i ≥ 1"] --> Q{"s[i] = s[i-1] + 1?"}
    Q -- "Có" --> I["run = run + 1"]
    Q -- "Không" --> Rs["run = 1"]
    I --> U["best = max(best, run)"]
    Rs --> U
```

### Các bước giải

1. Gán `run = best = 1` (chuỗi có ít nhất một ký tự).
2. Với mỗi `i` từ 1 đến `n - 1`: nếu `s[i]` có mã bằng mã `s[i-1]` cộng 1 thì tăng `run`, ngược lại đặt `run = 1`.
3. Cập nhật `best = max(best, run)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ vài biến.

### Sau bài này bạn nên biết

- Khi điều kiện của một đoạn chỉ phụ thuộc vào **các cặp kề nhau**, đoạn tối ưu là một đợt tối đa, và một lượt quét với biến đếm "đặt lại khi vỡ" là đủ.
- Đừng tạo chuỗi con hay mảng phụ khi chỉ cần so sánh hai phần tử kề nhau.
- Kiểm tra các trường hợp biên của bảng chữ cái (`z` rồi `a`) và chuỗi một ký tự.

### Bài nâng cao gợi ý

- [674. Longest Continuous Increasing Subsequence](12-ma-tran-khoang-mo-phong.md#p0674): cùng khuôn, điều kiện kề nhau là "tăng ngặt".
- [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485): phiên bản đơn giản nhất của mẫu đếm đợt.
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845): đợt có hai pha (lên rồi xuống), cần theo dõi trạng thái kỹ hơn.
- [128. Longest Consecutive Sequence](01-mang-va-bang-bam.md#p0128): "liên tiếp" theo giá trị nhưng không theo vị trí, phải đổi sang bảng băm.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2437"></a>2437. Number of Valid Clock Times

**Độ khó:** Dễ · **Tag:** String, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-valid-clock-times/) · [Lời giải 4 ngôn ngữ](../../easy/2437-number-of-valid-clock-times/)

### Bài toán hỏi gì

Một giờ dạng `"hh:mm"` (hệ 24 giờ) bị che một số chữ số bằng dấu `?`. Đếm xem có bao nhiêu thời điểm hợp lệ từ 00:00 đến 23:59 có thể tạo ra khi điền các dấu `?`.

### Cách nghĩ

- **Cách xét từng trường hợp:** "`?` ở hàng chục giờ: nếu hàng đơn vị ≤ 3 thì có 3 lựa chọn, ngược lại 2; nếu cả hai đều là `?` thì 24..." Cách này đúng nhưng dễ sai vì nhiều nhánh, đặc biệt ràng buộc chéo giữa hai chữ số của giờ.
- **Quan sát 1, tách độc lập:** phần giờ và phần phút không ảnh hưởng nhau. Số cách = (số giờ hợp lệ) × (số phút hợp lệ). Đây là **quy tắc nhân** trong tổ hợp.
- **Quan sát 2, đổi hướng liệt kê:** thay vì sinh ra các cách điền `?`, hãy **liệt kê đáp án tiềm năng** và kiểm tra: chỉ có 24 giờ và 60 phút. Mỗi giá trị viết dạng hai chữ số rồi so với mẫu: khớp nếu mỗi ký tự mẫu là `?` hoặc trùng chữ số.
- Tổng cộng 84 phép kiểm tra, không có nhánh đặc biệt nào, không thể sai trường hợp biên.

### Kiến thức cần có trước

- Quy tắc nhân: hai lựa chọn độc lập thì số tổ hợp là tích.
- Định dạng số có số 0 đứng đầu (`05`, `00`).
- So khớp chuỗi với ký tự đại diện đơn giản.

### Ý tưởng và sơ đồ

Tách bài toán thành hai phần độc lập rồi nhân:

```mermaid
flowchart LR
    T["time = 'hh:mm'"] --> H["Mẫu giờ: time[0..1]<br/>thử 00..23"]
    T --> M["Mẫu phút: time[3..4]<br/>thử 00..59"]
    H --> CH["hours = số giờ khớp"]
    M --> CM["minutes = số phút khớp"]
    CH --> R(["Đáp án = hours × minutes"])
    CM --> R
```

Kiểm tra một giá trị có khớp mẫu hay không, ví dụ mẫu giờ `"?4"`:

```mermaid
flowchart TD
    V["Giá trị h, viết 2 chữ số"] --> Q1{"Ký tự 0 của mẫu là '?'<br/>hoặc bằng chữ số đầu?"}
    Q1 -- "Không" --> NO["Không khớp"]
    Q1 -- "Có" --> Q2{"Ký tự 1 của mẫu là '?'<br/>hoặc bằng chữ số sau?"}
    Q2 -- "Không" --> NO
    Q2 -- "Có" --> YES["Khớp: đếm thêm 1"]
```

Với `"?4"`: chỉ `04` và `14` khớp (`24` vượt quá 23), nên có 2 giờ.

### Các bước giải

1. Viết hàm `matches(pattern, value)`: đổi `value` thành chuỗi hai chữ số, so từng vị trí.
2. Đếm `hours` = số `h` trong 0..23 khớp với `time[0..1]`.
3. Đếm `minutes` = số `m` trong 0..59 khớp với `time[3..4]`.
4. Trả về `hours × minutes`.

### Độ phức tạp

- **Thời gian:** O(1): đúng 84 lần kiểm tra.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi không gian đáp án nhỏ, **liệt kê đáp án và kiểm tra** thường đơn giản và an toàn hơn suy luận theo từng trường hợp.
- Tìm các phần **độc lập** để áp dụng quy tắc nhân, thu nhỏ không gian liệt kê (84 thay vì 1440).
- Luôn nhớ định dạng có số 0 đứng đầu khi so khớp chữ số theo vị trí.

### Bài nâng cao gợi ý

- [1736. Latest Time by Replacing Hidden Digits](#p1736): cùng dạng mẫu có `?`, nhưng tìm giờ lớn nhất thay vì đếm.
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949): liệt kê các hoán vị chữ số và kiểm tra tính hợp lệ của giờ.
- [539. Minimum Time Difference](05-toan-va-bit.md#p0539): xử lý giờ dạng chuỗi bằng cách đổi sang phút.

### Bài liên quan (cùng tag)

- [816. Ambiguous Coordinates](#p0816) (Enumeration, String)
- [906. Super Palindromes](05-toan-va-bit.md#p0906) (Enumeration, String)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Enumeration, String)
- [1625. Lexicographically Smallest String After Applying Operations](#p1625) (Enumeration, String)
- [1638. Count Substrings That Differ by One Character](#p1638) (Enumeration, String)
- [1849. Splitting a String Into Descending Consecutive Values](09-quay-lui.md#p1849) (Enumeration, String)

---

## <a id="p2446"></a>2446. Determine if Two Events Have Conflict

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/determine-if-two-events-have-conflict/) · [Lời giải 4 ngôn ngữ](../../easy/2446-determine-if-two-events-have-conflict/)

### Bài toán hỏi gì

Hai sự kiện diễn ra trong cùng một ngày, mỗi sự kiện có giờ bắt đầu và giờ kết thúc dạng `HH:MM` (tính cả hai đầu). Hỏi hai sự kiện có chung ít nhất một thời điểm hay không.

### Cách nghĩ

- **Cách thẳng:** đổi mỗi mốc giờ ra số phút rồi so sánh. Đúng, nhưng có một quan sát làm mọi thứ gọn hơn.
- **Quan sát 1: chuỗi `HH:MM` có đủ hai chữ số** nên thứ tự từ điển của chuỗi trùng với thứ tự thời gian. So sánh chuỗi trực tiếp là đủ, không cần tách giờ phút.
- **Quan sát 2: nghĩ theo phần bù.** Hai đoạn **không** giao nhau chỉ trong hai trường hợp: đoạn 1 kết thúc trước khi đoạn 2 bắt đầu, hoặc ngược lại. Vậy chúng giao nhau khi và chỉ khi **không** xảy ra trường hợp nào trong hai trường hợp đó.
- Vì hai đầu đều được tính, chạm nhau tại đúng một phút (`02:00` kết thúc, `02:00` bắt đầu) vẫn là xung đột; dùng so sánh **nhỏ hơn nghiêm ngặt** là xử lý đúng điều này.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển.
- Điều kiện giao của hai đoạn thẳng, như trong [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) và [57. Insert Interval](12-ma-tran-khoang-mo-phong.md#p0057).

### Ý tưởng và sơ đồ

Ba tình huống tương đối của hai đoạn:

```mermaid
flowchart TD
    Q1{"end1 < start2?"} -- "Có" --> N1(["Đoạn 1 nằm hẳn bên trái<br/>không xung đột"])
    Q1 -- "Không" --> Q2{"end2 < start1?"}
    Q2 -- "Có" --> N2(["Đoạn 2 nằm hẳn bên trái<br/>không xung đột"])
    Q2 -- "Không" --> Y(["Hai đoạn giao nhau<br/>xung đột"])
```

Ví dụ `["01:15", "02:00"]` và `["02:00", "03:00"]`:

```mermaid
flowchart LR
    A["01:15 → 02:00"] --> C["Chung mốc 02:00"]
    B["02:00 → 03:00"] --> C
    C --> R(["'02:00' < '02:00' sai ở cả hai phía<br/>→ true"])
```

### Các bước giải

1. Nếu `event1[1] < event2[0]` (so sánh chuỗi), trả về `false`.
2. Nếu `event2[1] < event1[0]`, trả về `false`.
3. Ngược lại trả về `true`.

Trong C#, dùng `string.CompareOrdinal` để so sánh theo mã ký tự, tránh ảnh hưởng của cài đặt ngôn ngữ.

### Độ phức tạp

- **Thời gian:** O(1), chỉ vài phép so sánh chuỗi độ dài 5.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Hai đoạn đóng `[a, b]` và `[c, d]` giao nhau khi và chỉ khi `a ≤ d` và `c ≤ b`, hay tương đương `max(a, c) ≤ min(b, d)`.
- Nghĩ theo **phần bù** (khi nào không giao) thường đơn giản hơn liệt kê mọi kiểu giao.
- Định dạng có độ dài cố định, đệm số 0 (ngày giờ ISO, `HH:MM`) cho phép so sánh chuỗi thay cho so sánh số.
- Đọc kỹ đầu mút đóng hay mở: nó quyết định dùng `<` hay `≤`.

### Bài nâng cao gợi ý

- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp các đoạn chồng lấn, dùng đúng điều kiện giao này sau khi sắp xếp.
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729): kiểm tra một lịch mới có xung đột với các lịch đã đặt.
- [986. Interval List Intersections](02-hai-con-tro.md#p0986): tính phần giao của hai danh sách đoạn bằng hai con trỏ.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): tham lam để loại ít đoạn nhất cho hết chồng lấn.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p2452"></a>2452. Words Within Two Edits of Dictionary

**Độ khó:** Trung bình · **Tag:** Array, String, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/words-within-two-edits-of-dictionary/) · [Lời giải 4 ngôn ngữ](../../medium/2452-words-within-two-edits-of-dictionary/)

### Bài toán hỏi gì

Có hai danh sách từ, tất cả cùng độ dài. Một lần sửa là thay một chữ cái bằng chữ khác. Hãy giữ lại (theo thứ tự ban đầu) những từ trong danh sách truy vấn có thể biến thành **một** từ nào đó của từ điển bằng tối đa hai lần sửa.

### Cách nghĩ

- Nhìn tên bài dễ nghĩ ngay tới khoảng cách sửa (edit distance) ở [72. Edit Distance](10-quy-hoach-dong.md#p0072) với chèn, xóa, thay. Nhưng ở đây **chỉ có thay**, và hai từ **cùng độ dài**, nên số lần sửa tối thiểu chính là **số vị trí khác nhau** (khoảng cách Hamming). Không cần quy hoạch động.
- **Ước lượng kích thước:** tối đa 100 truy vấn, 100 từ trong từ điển, mỗi từ dài tối đa 100. So mọi cặp tốn khoảng 10⁶ phép so sánh ký tự: rất nhẹ. Vì vậy vét cạn là lời giải đúng đắn, không cần Trie dù nhãn bài có Trie.
- **Cắt sớm:** chỉ cần biết số chỗ khác có vượt 2 hay không, nên dừng ngay khi thấy chỗ khác thứ ba. Và với mỗi truy vấn, dừng ngay khi tìm được một từ điển khớp.
- Bài học ở đây là **đọc kỹ ràng buộc trước khi chọn cấu trúc dữ liệu**: đôi khi cách đơn giản nhất đã đủ nhanh.

### Kiến thức cần có trước

- Duyệt song song hai chuỗi theo chỉ số.
- Khái niệm khoảng cách Hamming.
- Thoát vòng lặp sớm (`break`, `any`, `some`).

### Ý tưởng và sơ đồ

Ví dụ: truy vấn `word`, từ điển có `wood`, `joke`, `moat`. So `word` với `wood`:

```mermaid
flowchart LR
    P0["w = w<br/>khác: 0"] --> P1["o = o<br/>khác: 0"]
    P1 --> P2["r ≠ o<br/>khác: 1"]
    P2 --> P3["d = d<br/>khác: 1"]
    P3 --> OK(["1 ≤ 2: giữ word"])
```

Quy trình cho mỗi truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn q"] --> D["Lấy từ điển w kế tiếp"]
    D --> C["Đếm vị trí q[i] ≠ w[i]<br/>dừng khi đếm vượt 2"]
    C --> T{"Số chỗ khác ≤ 2?"}
    T -- "Có" --> K(["Thêm q vào kết quả"])
    T -- "Không" --> M{"Còn từ điển?"}
    M -- "Còn" --> D
    M -- "Hết" --> S(["Bỏ qua q"])
```

### Các bước giải

1. Viết hàm `close(a, b)`: duyệt từng vị trí, đếm số chỗ khác, trả về `false` khi vượt 2.
2. Với mỗi truy vấn theo thứ tự, nếu có từ điển `w` mà `close(q, w)` đúng thì thêm `q` vào kết quả.
3. Trả về danh sách kết quả (giữ cả các truy vấn trùng nhau).

### Độ phức tạp

- **Thời gian:** O(q·d·n) trong trường hợp xấu nhất, khoảng 10⁶ thao tác.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- **Chỉ có phép thay và cùng độ dài** thì khoảng cách sửa bằng khoảng cách Hamming: đừng dùng quy hoạch động không cần thiết.
- Luôn **ước lượng số phép toán** từ ràng buộc; dưới khoảng 10⁷ thì vét cạn thường ổn.
- **Thoát sớm** (ngưỡng 2, khớp đầu tiên) giúp vét cạn nhanh hơn nhiều trên thực tế.
- Nhãn "Trie" của bài chỉ là một hướng khả dĩ (duyệt Trie với tối đa 2 lần "rẽ sai"), hữu ích khi từ điển rất lớn.

### Bài nâng cao gợi ý

- [72. Edit Distance](10-quy-hoach-dong.md#p0072): khoảng cách sửa đầy đủ với chèn, xóa, thay, cần quy hoạch động.
- [461. Hamming Distance](05-toan-va-bit.md#p0461): khoảng cách Hamming giữa hai số nguyên bằng phép XOR.
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208): nền tảng để làm phiên bản dùng Trie khi từ điển lớn.
- [1638. Count Substrings That Differ by One Character](#p1638): đếm các cặp chuỗi con khác nhau đúng một ký tự.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String, Trie)
- [212. Word Search II](16-cay-tien-to-trie.md#p0212) (Array, String, Trie)
- [336. Palindrome Pairs](#p0336) (Array, String, Trie)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, String, Trie)

---

## <a id="p2468"></a>2468. Split Message Based on Limit

**Độ khó:** Khó · **Tag:** String, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/split-message-based-on-limit/) · [Lời giải 4 ngôn ngữ](../../hard/2468-split-message-based-on-limit/)

### Bài toán hỏi gì

Cắt một tin nhắn thành nhiều phần, mỗi phần được gắn thêm hậu tố dạng `<i/k>` (số thứ tự và tổng số phần). Mọi phần sau khi gắn hậu tố phải dài đúng `limit` ký tự, riêng phần cuối được phép ngắn hơn. Cần dùng ít phần nhất; nếu không thể thì trả về danh sách rỗng.

### Cách nghĩ

- **Khó ở đâu?** Độ dài hậu tố phụ thuộc vào `k`, mà `k` lại phụ thuộc vào cách cắt: một vòng luẩn quẩn. Phải phá vòng này.
- **Câu hỏi mở khóa:** nếu **biết trước `k`** thì sao? Khi đó hậu tố của phần `i` dài `3 + len(i) + len(k)` (ba ký tự `<`, `/`, `>` cộng số chữ số), nên phần `i` chứa đúng `limit − 3 − len(i) − len(k)` ký tự văn bản. Cách cắt bị ép hoàn toàn. Vậy chỉ cần **liệt kê `k`**.
- **Sức chứa với `k` phần:** `room(k) = k · (limit − 3 − len(k)) − (len(1) + len(2) + ... + len(k))`. Giữ tổng số chữ số dưới dạng tổng cộng dồn, mỗi ứng viên `k` chỉ tốn O(1). Chọn `k` nhỏ nhất có `room(k) ≥ n`.
- **Bẫy: `room(k)` không đơn điệu.** Khi `k` tăng thêm một chữ số (9 → 10, 99 → 100), **mọi** phần đều mất một ký tự chỗ trống, nên sức chứa có thể giảm đột ngột. Ví dụ 30 ký tự với `limit = 8`: 9 phần chỉ chứa 27 ký tự, nhưng 21 phần lại chứa vừa đủ 30. Vì vậy **không được tìm kiếm nhị phân** theo `k`; phải quét tuần tự.
- **Khi nào dừng và trả về rỗng?** Nếu `3 + 2 · len(k) ≥ limit` thì ngay phần 1 cũng không còn chỗ cho văn bản, và `k` lớn hơn chỉ tệ hơn. Ngược lại, mỗi phần chứa ít nhất 1 ký tự, nên vòng quét chắc chắn dừng trước `k = n`.
- **Phần cuối có rỗng không?** Không: với `k − 1` phần thì chưa đủ chỗ, mà `k − 1` phần đầu khi đánh số theo `k` còn ít chỗ hơn thế, nên phần thứ `k` luôn nhận ít nhất một ký tự.

### Kiến thức cần có trước

- Xử lý chuỗi: cắt chuỗi con, đếm số chữ số của một số.
- Tư duy **liệt kê đại lượng ẩn** (enumeration): cố định một tham số khiến phần còn lại trở nên tầm thường.
- Kỹ năng kiểm tra tính đơn điệu trước khi dùng tìm kiếm nhị phân, như [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).

### Ý tưởng và sơ đồ

Vòng lặp tìm `k`:

```mermaid
flowchart TD
    S["k = 0, tổng chữ số = 0"] --> I["k = k + 1<br/>cộng len(k) vào tổng chữ số"]
    I --> Q1{"3 + 2·len(k) ≥ limit?"}
    Q1 -- "Có" --> E(["Trả về rỗng"])
    Q1 -- "Không" --> Q2{"room(k) ≥ n?"}
    Q2 -- "Chưa" --> I
    Q2 -- "Đủ" --> B["Cắt tin nhắn với k phần"]
```

Vì sao không đơn điệu: ví dụ 30 ký tự, `limit = 8`.

```mermaid
flowchart LR
    A["k = 9: hậu tố i/9 dài 5<br/>mỗi phần 3 ký tự<br/>sức chứa 27, thiếu"] --> B["k = 10..20: hậu tố dài 7 hoặc 6<br/>mỗi phần chỉ 1 hoặc 2 ký tự<br/>vẫn thiếu"]
    B --> C["k = 21: 9 phần × 2 + 12 phần × 1<br/>sức chứa 30, vừa đủ"]
```

Với mẫu thứ hai, "short message" (13 ký tự) và `limit = 15`: `k = 1` chứa 10 ký tự (thiếu), `k = 2` chứa 20 (đủ), kết quả là `"short mess"` và `"age"` kèm hậu tố 1/2 và 2/2.

### Các bước giải

1. Với `k = 1, 2, ...`: cộng `len(k)` vào tổng chữ số; nếu `3 + 2 · len(k) ≥ limit` trả về rỗng; nếu `room(k) ≥ n` thì dừng.
2. Với `i` từ 1 tới `k`: dựng hậu tố `<i/k>`, lấy tiếp `limit − len(hậu tố)` ký tự (phần cuối lấy phần còn lại), nối hậu tố vào và thêm vào kết quả.
3. Trả về danh sách các phần.

### Độ phức tạp

- **Thời gian:** O(n + k log k): tối đa `n` ứng viên, mỗi ứng viên O(1); khi dựng kết quả, phần văn bản tổng cộng `n` ký tự và mỗi hậu tố O(log k) ký tự.
- **Bộ nhớ:** O(n + k log k) cho kết quả, O(1) phụ trợ.

### Sau bài này bạn nên biết

- Gặp vòng phụ thuộc ("kích thước phụ thuộc vào số lượng, số lượng phụ thuộc vào kích thước"), hãy **cố định một đại lượng** và liệt kê nó.
- Luôn **kiểm tra tính đơn điệu** trước khi tìm kiếm nhị phân; các bước nhảy số chữ số (9 → 10) là nguồn phá đơn điệu kinh điển.
- Có điều kiện dừng rõ ràng (`3 + 2 · len(k) ≥ limit`) để vòng lặp vô hạn không xảy ra.
- Đếm số chữ số bằng tổng cộng dồn thay vì tính lại từ đầu mỗi lần.

### Bài nâng cao gợi ý

- [68. Text Justification](#p0068): căn đều văn bản, một bài cắt chuỗi theo độ dài dòng với nhiều trường hợp biên.
- [2522. Partition String Into Substrings With Values at Most K](#p2522): chia chuỗi thành ít đoạn nhất dưới một ràng buộc, giải bằng tham lam.

### Bài liên quan (cùng tag)

- [816. Ambiguous Coordinates](#p0816) (Enumeration, String)
- [906. Super Palindromes](05-toan-va-bit.md#p0906) (Enumeration, String)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Enumeration, String)
- [1625. Lexicographically Smallest String After Applying Operations](#p1625) (Enumeration, String)
- [1638. Count Substrings That Differ by One Character](#p1638) (Enumeration, String)
- [1849. Splitting a String Into Descending Consecutive Values](09-quay-lui.md#p1849) (Enumeration, String)

---

## <a id="p2490"></a>2490. Circular Sentence

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/circular-sentence/) · [Lời giải 4 ngôn ngữ](../../easy/2490-circular-sentence/)

### Bài toán hỏi gì

Một câu gồm các từ cách nhau đúng một dấu cách. Câu được gọi là "vòng tròn" nếu ký tự cuối của mỗi từ trùng ký tự đầu của từ kế tiếp, và ký tự cuối của từ cuối cùng trùng ký tự đầu của từ đầu tiên. Chữ hoa và chữ thường được coi là khác nhau. Hãy kiểm tra điều đó.

### Cách nghĩ

- **Cách tự nhiên:** tách câu thành danh sách từ, rồi so `words[i][-1]` với `words[(i + 1) % m][0]`. Đúng, O(n), nhưng tốn thêm bộ nhớ cho danh sách từ.
- **Quan sát:** chỗ nối giữa hai từ chính là **dấu cách**. Ký tự ngay trước dấu cách là cuối từ trước, ký tự ngay sau là đầu từ sau. Vậy chỉ cần nhìn hai hàng xóm của mỗi dấu cách.
- Chỗ nối "vòng" từ từ cuối về từ đầu không có dấu cách nào, nhưng nó tương ứng với **ký tự đầu tiên và ký tự cuối cùng của cả câu**.
- Câu chỉ có một từ cũng tự nhiên được xử lý: không có dấu cách, chỉ còn phép so đầu cuối.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số và so sánh ký tự.
- Biết rằng so sánh ký tự phân biệt hoa thường theo mặc định.

### Ý tưởng và sơ đồ

Ví dụ câu `"ab ba"`: đầu câu `a`, cuối câu `a`, khớp. Dấu cách ở vị trí 2 có hàng xóm `b` và `b`, khớp. Kết quả đúng.

```mermaid
flowchart TD
    S["Câu đầu vào"] --> Q0{"ký tự đầu = ký tự cuối?"}
    Q0 -- "Không" --> F(["false"])
    Q0 -- "Có" --> L["Duyệt từng vị trí i"]
    L --> Q1{"sentence[i] là dấu cách?"}
    Q1 -- "Không" --> N["i tiếp theo"]
    Q1 -- "Có" --> Q2{"sentence[i-1] = sentence[i+1]?"}
    Q2 -- "Không" --> F
    Q2 -- "Có" --> N
    N --> L
    L -- "Hết chuỗi" --> T(["true"])
```

### Các bước giải

1. Nếu ký tự đầu khác ký tự cuối của câu, trả về `false`.
2. Duyệt mọi vị trí `i`; nếu `sentence[i]` là dấu cách mà `sentence[i - 1] != sentence[i + 1]` thì trả về `false`.
3. Trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n) với n là độ dài câu.
- **Bộ nhớ:** O(1), không cần tách từ.

### Sau bài này bạn nên biết

- Nhiều bài về "từ" có thể giải trực tiếp trên chuỗi bằng cách nhìn vào **ranh giới** (dấu cách) thay vì tách mảng.
- Điều kiện vòng tròn thường quy về so sánh phần tử đầu với phần tử cuối.
- Đề đảm bảo không có dấu cách ở đầu/cuối và không có hai dấu cách liền nhau, nên `i - 1` và `i + 1` luôn hợp lệ; nếu không có đảm bảo đó cần kiểm tra biên.

### Bài nâng cao gợi ý

- [58. Length of Last Word](#p0058): làm việc với ranh giới từ ở cuối chuỗi.
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): tách và đảo thứ tự từ, cần xử lý dấu cách cẩn thận hơn.
- [1859. Sorting the Sentence](01-mang-va-bang-bam.md#p1859): một bài dễ khác về thao tác trên các từ của câu.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2496"></a>2496. Maximum Value of a String in an Array

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/2496-maximum-value-of-a-string-in-an-array/)

### Bài toán hỏi gì

Mỗi chuỗi trong danh sách (gồm chữ số và chữ cái thường) có một "giá trị": nếu chuỗi chỉ toàn chữ số thì giá trị là số nguyên mà nó biểu diễn, còn lại thì giá trị là độ dài chuỗi. Trả về giá trị lớn nhất.

### Cách nghĩ

- Đây là bài mô phỏng trực tiếp: tính giá trị từng chuỗi theo đúng quy tắc rồi lấy max. Không có thuật toán ẩn nào.
- Điểm cần cẩn thận nằm ở **phân loại** chuỗi:
  - `"00012"` toàn chữ số nên giá trị là **12**, số 0 đứng đầu không làm hỏng việc đổi sang số.
  - `"alic3"` có chữ cái nên giá trị là **độ dài** 5, dù có chứa chữ số.
- Kiểm tra "toàn chữ số" nên dùng phép kiểm tra rõ ràng (biểu thức chính quy `^[0-9]+$`, `isdigit`, `char.IsAsciiDigit`) thay vì "thử đổi sang số rồi bắt lỗi", vì một số hàm đổi số (như `parseInt` trong JS) chấp nhận chuỗi kiểu `"12abc"`.
- Độ dài chuỗi tối đa 9 nên số tối đa là 999 999 999, vừa kiểu số nguyên 32 bit.

### Kiến thức cần có trước

- Duyệt mảng chuỗi, lấy độ dài chuỗi.
- Chuyển chuỗi chữ số sang số nguyên và kiểm tra một ký tự có phải chữ số không.

### Ý tưởng và sơ đồ

Với `["alic3", "bob", "3", "4", "00000"]`: giá trị lần lượt là 5, 3, 3, 4, 0, nên đáp án 5.

```mermaid
flowchart TD
    S["Lấy chuỗi s"] --> Q{"Mọi ký tự của s là chữ số?"}
    Q -- "Có" --> N["giá trị = số nguyên của s<br/>ví dụ '00012' → 12"]
    Q -- "Không" --> L["giá trị = độ dài s<br/>ví dụ 'alic3' → 5"]
    N --> M["best = max(best, giá trị)"]
    L --> M
    M --> S
```

### Các bước giải

1. Đặt `best = 0`.
2. Với mỗi chuỗi `s`: nếu mọi ký tự là chữ số thì `v = int(s)`, ngược lại `v = len(s)`.
3. Cập nhật `best = max(best, v)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các chuỗi).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài mô phỏng dễ sai ở **ranh giới phân loại**, hãy tự nghĩ ra ví dụ như `"0"`, `"00"`, `"a"` để thử.
- Hiểu hành vi của hàm đổi chuỗi sang số trong từng ngôn ngữ: `parseInt("12abc")` trả về 12 trong JS, còn `int("12abc")` báo lỗi trong Python.
- Số 0 ở đầu không ảnh hưởng tới giá trị số.

### Bài nâng cao gợi ý

- [8. String to Integer (atoi)](#p0008): đổi chuỗi sang số với đầy đủ quy tắc về dấu, khoảng trắng và tràn số.
- [1805. Number of Different Integers in a String](01-mang-va-bang-bam.md#p1805): tách các số trong chuỗi, xử lý số 0 đứng đầu.
- [1903. Largest Odd Number in String](#p1903): suy luận về giá trị số trực tiếp trên chuỗi chữ số.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p2515"></a>2515. Shortest Distance to Target String in a Circular Array

**Độ khó:** Dễ · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/) · [Lời giải 4 ngôn ngữ](../../easy/2515-shortest-distance-to-target-string-in-a-circular-array/)

### Bài toán hỏi gì

Các từ được xếp thành một **vòng tròn**: sau từ cuối là từ đầu. Đứng ở một chỉ số cho trước, mỗi bước sang trái hoặc phải một ô; tìm số bước ít nhất để tới một từ bằng `target`, hoặc `-1` nếu `target` không có trong mảng.

### Cách nghĩ

- **Ngây thơ:** mô phỏng đi từng bước sang hai phía cho tới khi gặp `target`, hoặc chạy BFS trên vòng. Đúng, nhưng phải cẩn thận với chỉ số vòng.
- **Câu hỏi đúng:** khoảng cách giữa hai vị trí `i` và `j` trên một vòng tròn kích thước `n` là bao nhiêu? Chỉ có **hai đường**: đi thẳng `d = |i - j|` bước, hoặc đi vòng qua đầu/cuối `n - d` bước. Vậy khoảng cách là `min(d, n - d)`.
- Có công thức đóng cho khoảng cách, bài toán chỉ còn: duyệt mọi vị trí chứa `target`, lấy khoảng cách nhỏ nhất.

### Kiến thức cần có trước

- Mảng vòng: chỉ số tiếp theo `(i + 1) % n`, trước đó `(i - 1 + n) % n`.
- Khoảng cách trên vòng tròn: `min(d, n - d)`.

### Ý tưởng và sơ đồ

Ví dụ `words = ["hello", "i", "am", "leetcode", "hello"]`, `target = "hello"`, bắt đầu ở chỉ số 1, `n = 5`:

```mermaid
flowchart LR
    S["Bắt đầu: chỉ số 1"] --> A["target ở chỉ số 0<br/>d = 1, n - d = 4<br/>khoảng cách 1"]
    S --> B["target ở chỉ số 4<br/>d = 3, n - d = 2<br/>khoảng cách 2"]
    A --> R(["Đáp án = min(1, 2) = 1"])
    B --> R
```

Hai đường đi giữa chỉ số 1 và chỉ số 4 trên vòng:

```mermaid
flowchart LR
    I1["1"] -- "đi thẳng" --> I2["2"] --> I3["3"] --> I4["4"]
    I1 -- "đi vòng" --> I0["0"] --> I4
```

### Các bước giải

1. Đặt `best = -1`.
2. Với mỗi chỉ số `i` có `words[i] == target`: tính `d = |i - startIndex|` và `min(d, n - d)`; cập nhật `best` nếu nhỏ hơn (hoặc `best` còn là `-1`).
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n · L), với `L` là độ dài tối đa khi so sánh chuỗi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trên vòng tròn, khoảng cách giữa hai điểm luôn là `min(d, n - d)`: thay mô phỏng bằng công thức.
- Một mẹo khác cho mảng vòng là "nhân đôi mảng" hoặc dùng chỉ số `% n`, hữu ích khi cần duyệt chứ không chỉ đo khoảng cách.
- Nhớ trường hợp `target` nằm ngay ở `startIndex` (đáp án 0) và trường hợp không có `target` (đáp án `-1`).

### Bài nâng cao gợi ý

- [821. Shortest Distance to a Character](02-hai-con-tro.md#p0821): khoảng cách tới ký tự gần nhất cho mọi vị trí, duyệt hai chiều.
- [1848. Minimum Distance to the Target Element](01-mang-va-bang-bam.md#p1848): cùng bài nhưng trên mảng thẳng.
- [503. Next Greater Element II](07-ngan-xep.md#p0503): xử lý mảng vòng bằng cách duyệt hai vòng với chỉ số `% n`.
- [2516. Take K of Each Character From Left and Right](03-cua-so-truot.md#p2516): lấy từ hai đầu mảng, tư duy "vòng" qua cửa sổ trượt.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p2522"></a>2522. Partition String Into Substrings With Values at Most K

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/) · [Lời giải 4 ngôn ngữ](../../medium/2522-partition-string-into-substrings-with-values-at-most-k/)

### Bài toán hỏi gì

Cho một chuỗi chữ số từ `1` đến `9` và số `k`. Cắt chuỗi thành các đoạn liên tiếp sao cho giá trị số của mỗi đoạn không vượt quá `k`. Tìm số đoạn ít nhất, hoặc `-1` nếu không cắt được.

### Cách nghĩ

- **Khi nào không cắt được?** Mỗi đoạn có ít nhất một chữ số, nên nếu có chữ số nào lớn hơn `k` thì vô vọng. Ngược lại, cắt mỗi chữ số thành một đoạn luôn hợp lệ.
- **Quy hoạch động:** `dp[i]` = số đoạn ít nhất cho tiền tố dài `i`, thử mọi đoạn cuối. Vì `k ≤ 10^9` nên đoạn dài tối đa 10 chữ số, DP chạy O(10n). Đúng, nhưng có cách gọn hơn.
- **Quan sát then chốt: tham lam.** Kéo dài đoạn hiện tại hết mức có thể (chừng nào còn ≤ `k`), chỉ cắt khi bắt buộc.
- **Vì sao tham lam đúng?** Gọi `f(i)` là số đoạn ít nhất cho hậu tố bắt đầu tại `i`. Bỏ bớt chữ số đầu của một đoạn chỉ làm giá trị nhỏ đi (không có chữ số 0), nên mọi cách cắt hậu tố dài vẫn cho ra cách cắt hợp lệ cho hậu tố ngắn hơn: `f` không tăng khi `i` tăng. Vậy đoạn đầu càng dài thì phần còn lại càng ngắn và càng dễ.
- **Tràn số:** giá trị đoạn luôn ≤ `k ≤ 10^9`, nhưng phép thử `cur × 10 + d` có thể tới khoảng `10^10`: phải dùng số 64 bit (`long` trong C#).

### Kiến thức cần có trước

- Xây dựng số từ chuỗi chữ số: `cur = cur × 10 + d`.
- Lập luận tham lam bằng tính đơn điệu của hàm chi phí.
- Quy hoạch động chia chuỗi như [91. Decode Ways](10-quy-hoach-dong.md#p0091) (cách giải thay thế).

### Ý tưởng và sơ đồ

Ví dụ `s = "165462"`, `k = 60`:

```mermaid
flowchart LR
    A["1 → 16<br/>165 > 60: cắt"] --> B["5 → 54<br/>546 > 60: cắt"]
    B --> C["6<br/>62 > 60: cắt"]
    C --> D["2"]
    D --> R(["4 đoạn: 16, 54, 6, 2"])
```

Quyết định tại mỗi chữ số:

```mermaid
flowchart TD
    X["Đọc chữ số d"] --> Q1{"d > k?"}
    Q1 -- "Có" --> F(["Trả về -1"])
    Q1 -- "Không" --> Q2{"cur × 10 + d > k?"}
    Q2 -- "Có" --> NEW["Mở đoạn mới: parts tăng 1, cur = d"]
    Q2 -- "Không" --> EXT["Nối vào đoạn: cur = cur × 10 + d"]
    NEW --> X
    EXT --> X
```

### Các bước giải

1. Đặt `parts = 1`, `cur = 0` (kiểu 64 bit).
2. Với mỗi chữ số `d`: nếu `d > k` trả về `-1`.
3. Nếu `cur × 10 + d > k` thì tăng `parts` và đặt `cur = d`; ngược lại `cur = cur × 10 + d`.
4. Trả về `parts`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi cắt chuỗi với ràng buộc "mỗi phần không vượt ngưỡng" và ràng buộc đó **đóng dưới phép bỏ bớt**, tham lam "kéo dài tối đa" thường tối ưu.
- Kiểm tra tràn số ở **phép thử**, không chỉ ở giá trị đã chấp nhận.
- Nếu chuỗi có chữ số 0, lập luận vẫn đúng (bỏ chữ số đầu vẫn không làm giá trị tăng), nhưng hãy tự kiểm chứng lại.

### Bài nâng cao gợi ý

- [91. Decode Ways](10-quy-hoach-dong.md#p0091): chia chuỗi chữ số thành các đoạn hợp lệ, nhưng đếm số cách bằng quy hoạch động.
- [1416. Restore The Array](10-quy-hoach-dong.md#p1416): đếm số cách chia chuỗi thành các số trong `[1, k]`, cần DP thay vì tham lam.
- [2311. Longest Binary Subsequence Less Than or Equal to K](10-quy-hoach-dong.md#p2311): tham lam với ràng buộc giá trị ≤ `k` trên chuỗi nhị phân.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy, String)
- [678. Valid Parenthesis String](07-ngan-xep.md#p0678) (Dynamic Programming, Greedy, String)
- [1147. Longest Chunked Palindrome Decomposition](#p1147) (Dynamic Programming, Greedy, String)
- [1578. Minimum Time to Make Rope Colorful](11-tham-lam.md#p1578) (Dynamic Programming, Greedy, String)
- [2086. Minimum Number of Food Buckets to Feed the Hamsters](11-tham-lam.md#p2086) (Dynamic Programming, Greedy, String)
- [2311. Longest Binary Subsequence Less Than or Equal to K](10-quy-hoach-dong.md#p2311) (Dynamic Programming, Greedy, String)

---

## <a id="p2564"></a>2564. Substring XOR Queries

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/substring-xor-queries/) · [Lời giải 4 ngôn ngữ](../../medium/2564-substring-xor-queries/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân và nhiều truy vấn `[first, second]`. Với mỗi truy vấn, tìm chuỗi con **ngắn nhất** (nếu bằng nhau thì lấy cái bắt đầu sớm nhất) có giá trị nhị phân `v` thỏa `v XOR first = second`; trả về hai đầu mút của nó, hoặc `[-1, -1]` nếu không có.

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn duyệt mọi chuỗi con: O(n²) mỗi truy vấn, không khả thi.
- **Quan sát 1: XOR tự đảo ngược.** `v XOR first = second` tương đương `v = first XOR second`. Vậy mỗi truy vấn chỉ là: "chuỗi con ngắn nhất có giá trị đúng bằng `t` nằm ở đâu?". Phần "XOR" của đề chỉ là lớp vỏ.
- **Quan sát 2: chuỗi con cần xét rất ngắn.** Giá trị truy vấn nhỏ hơn `2^30`, nên chuỗi con khớp (không có số 0 đứng đầu) dài tối đa 30 ký tự.
- **Quan sát 3: số 0 đứng đầu không bao giờ giúp ngắn hơn.** Bỏ chữ 0 đầu được chuỗi ngắn hơn có cùng giá trị. Ngoại lệ duy nhất là chuỗi `"0"` biểu diễn giá trị 0.
- Từ đó: với mỗi vị trí bắt đầu, sinh tối đa 30 chuỗi con và ghi vào bảng băm `giá trị → vị trí tốt nhất`. Tổng cộng chỉ khoảng `30n` mục, sau đó trả lời mỗi truy vấn trong O(1).

### Kiến thức cần có trước

- Tính chất của XOR: `a XOR b XOR b = a`.
- Đọc giá trị nhị phân dần từng bit: `val = val · 2 + bit`.
- Bảng băm để tra cứu, ý tưởng "phần bù" như [1. Two Sum](01-mang-va-bang-bam.md#p0001).

### Ý tưởng và sơ đồ

Ví dụ `s = "101101"`, truy vấn `[0, 5]` và `[1, 2]`:

```mermaid
flowchart LR
    Q1["[0, 5]: t = 0 XOR 5 = 5"] --> L1["Tra bảng: 5 là '101'<br/>ngắn nhất tại [0, 2]"]
    Q2["[1, 2]: t = 1 XOR 2 = 3"] --> L2["Tra bảng: 3 là '11'<br/>ngắn nhất tại [2, 3]"]
```

Cách dựng bảng từ mỗi vị trí bắt đầu `i`:

```mermaid
flowchart TD
    I["Vị trí bắt đầu i"] --> Z{"s[i] = '0'?"}
    Z -- "Có" --> Z0["Ghi giá trị 0 tại [i, i]<br/>nếu chưa có, rồi sang i + 1"]
    Z -- "Không" --> E["Kéo dài j = i .. i + 29<br/>val = val · 2 + s[j]"]
    E --> C{"val chưa có<br/>hoặc chuỗi cũ dài hơn?"}
    C -- "Đúng" --> W["Ghi best[val] = [i, j]"]
    C -- "Sai" --> K["Giữ chuỗi cũ<br/>(ngắn hơn hoặc sớm hơn)"]
```

Vì duyệt `i` từ trái sang phải và chỉ ghi đè khi **ngắn hơn hẳn**, khi hai chuỗi dài bằng nhau ta tự động giữ chuỗi bắt đầu sớm hơn.

### Các bước giải

1. Với mỗi `i`: nếu `s[i] = '0'` thì ghi giá trị 0 ở `[i, i]` (chỉ lần đầu) và bỏ qua.
2. Ngược lại kéo dài `j` từ `i` đến tối đa `i + 29`, cập nhật `val`, và ghi `[i, j]` nếu giá trị mới hoặc chuỗi đang lưu dài hơn.
3. Với mỗi truy vấn, tra `first XOR second` trong bảng; không có thì trả `[-1, -1]`.

### Độ phức tạp

- **Thời gian:** O(30 · n + q).
- **Bộ nhớ:** O(30 · n) cho bảng băm trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- Phương trình với XOR thường "giải" được ngay: chuyển vế bằng cách XOR hai vế.
- Ràng buộc nhỏ (giá trị < `2^30`) là gợi ý: số trường hợp cần xét bị chặn bởi hằng số 30.
- Tiền xử lý toàn bộ đáp án có thể có, sau đó trả lời truy vấn bằng tra bảng.
- Cẩn thận quy tắc chọn khi hòa (ngắn nhất, rồi trái nhất) và trường hợp đặc biệt của số 0.

### Bài nâng cao gợi ý

- [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310): truy vấn XOR trên đoạn con bằng tiền tố XOR.
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442): khai thác tính chất `a XOR a = 0`.
- [1. Two Sum](01-mang-va-bang-bam.md#p0001): cùng tinh thần "tính giá trị cần tìm rồi tra bảng băm".

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Hash Table, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Bit Manipulation, Hash Table, String)
- [1178. Number of Valid Words for Each Puzzle](05-toan-va-bit.md#p1178) (Array, Bit Manipulation, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Hash Table, String)
- [1684. Count the Number of Consistent Strings](01-mang-va-bang-bam.md#p1684) (Array, Bit Manipulation, Hash Table, String)
- [2135. Count Words Obtained After Adding a Letter](05-toan-va-bit.md#p2135) (Array, Bit Manipulation, Hash Table, String)

---

## <a id="p2573"></a>2573. Find the String with LCP

**Độ khó:** Khó · **Tag:** Array, String, Dynamic Programming, Greedy, Union-Find, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-string-with-lcp/) · [Lời giải 4 ngôn ngữ](../../hard/2573-find-the-string-with-lcp/)

### Bài toán hỏi gì

Cho ma trận `n x n` được cho là bảng **tiền tố chung dài nhất** (LCP) giữa mọi cặp hậu tố của một chuỗi chữ thường độ dài `n`: ô `lcp[i][j]` là độ dài phần đầu chung của hậu tố bắt đầu tại `i` và hậu tố bắt đầu tại `j`. Hãy dựng chuỗi nhỏ nhất theo thứ tự từ điển có đúng bảng này, hoặc trả về chuỗi rỗng nếu không tồn tại.

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi là bất khả thi (26ⁿ). Cần rút ra thông tin trực tiếp từ bảng.
- **Quan sát 1, bảng nói gì về từng cặp ký tự?** `lcp[i][j] > 0` nghĩa là hai hậu tố có ít nhất ký tự đầu chung, tức `word[i] == word[j]`; `lcp[i][j] == 0` nghĩa là `word[i] != word[j]`. Vậy chỉ riêng **mẫu 0 / khác 0** đã chia các vị trí thành các nhóm ký tự bằng nhau.
- **Quan sát 2, muốn nhỏ nhất theo từ điển:** đi từ trái sang phải. Vị trí đầu tiên chưa có chữ phải nhận chữ nhỏ nhất **chưa dùng**: nó không thể bằng chữ của nhóm nào trước đó (vì đã khác chúng), và dùng chữ nhỏ nhất còn lại là tốt nhất cho thứ tự từ điển. Mọi `j` phía sau có `lcp[i][j] > 0` nhận cùng chữ. Cần quá 26 nhóm thì vô nghiệm.
- **Quan sát 3, phải kiểm tra lại toàn bộ:** bước tham lam chỉ đọc một phần bảng (một số hàng, và chỉ chuyện bằng 0 hay không). Bảng có thể sai ở độ dài, mất đối xứng, sai đường chéo... Bảng LCP thật của một chuỗi thỏa công thức quy hoạch động quen thuộc: `lcp[i][j] = lcp[i+1][j+1] + 1` nếu `word[i] == word[j]`, bằng 0 nếu khác (ở hàng hoặc cột cuối thì là 1 khi bằng). Tính từ góc dưới phải lên và so từng ô.
- **Mẹo nhỏ khi kiểm tra:** ta dùng chính giá trị `lcp[i+1][j+1]` của đầu vào thay vì bảng tự tính. Vì duyệt từ dưới lên, ô đó đã được xác nhận đúng, nên không cần thêm bộ nhớ O(n²).

### Kiến thức cần có trước

- Khái niệm hậu tố và tiền tố chung dài nhất.
- Quy hoạch động trên đường chéo như [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718).
- Tư duy "các ràng buộc bằng nhau chia phần tử thành nhóm" như [990. Satisfiability of Equality Equations](14-do-thi-bfs-dfs.md#p0990) (union-find).
- Tham lam theo thứ tự từ điển: chọn nhỏ nhất ở vị trí sớm nhất.

### Ý tưởng và sơ đồ

Toàn bộ lời giải là "dựng rồi kiểm":

```mermaid
flowchart TD
    A["Duyệt i từ trái sang phải"] --> Q{"word[i] đã có chữ?"}
    Q -- "Có" --> A
    Q -- "Chưa" --> C{"Đã dùng đủ 26 chữ?"}
    C -- "Có" --> X(["Trả về chuỗi rỗng"])
    C -- "Chưa" --> G["Gán chữ mới cho i và mọi j > i<br/>có lcp[i][j] > 0"] --> A
    A -- "Hết vòng" --> V["Kiểm tra mọi ô từ góc dưới phải:<br/>khác chữ thì 0, cùng chữ thì lcp[i+1][j+1] + 1"]
    V --> OK{"Mọi ô khớp?"}
    OK -- "Có" --> R(["Trả về word"])
    OK -- "Không" --> X
```

Ví dụ bảng của `"abab"` (hàng `i`, cột `j`):

```mermaid
flowchart LR
    M["Hàng 0: 4 0 2 0<br/>Hàng 1: 0 3 0 1<br/>Hàng 2: 2 0 2 0<br/>Hàng 3: 0 1 0 1"] --> S1["i = 0: chữ a<br/>lcp[0][2] = 2 > 0 nên vị trí 2 cũng là a"]
    S1 --> S2["i = 1: chữ b<br/>lcp[1][3] = 1 > 0 nên vị trí 3 cũng là b"]
    S2 --> S3["Kiểm tra: lcp[0][2] = lcp[1][3] + 1 = 2, đúng<br/>lcp[0][1] = 0 vì a khác b, đúng"]
    S3 --> R2(["abab"])
```

Nếu thay ô cuối `lcp[3][3]` thành 3, bước dựng vẫn ra `abab`, nhưng bước kiểm tra phát hiện hậu tố cuối chỉ dài 1 nên trả về chuỗi rỗng. Đây là lý do bước kiểm tra là bắt buộc.

### Các bước giải

1. Tạo `word` gồm `n` vị trí chưa gán, `letter = 0`.
2. Với mỗi `i` chưa gán: nếu `letter == 26` trả về `""`; gán chữ thứ `letter` cho mọi `j >= i` có `lcp[i][j] > 0`; tăng `letter`.
3. Duyệt `i`, `j` từ `n - 1` về 0: giá trị mong đợi là 0 nếu `word[i] != word[j]`, là 1 nếu `i` hoặc `j` bằng `n - 1`, còn lại là `lcp[i+1][j+1] + 1`. Ô nào lệch thì trả về `""`.
4. Trả về `word`.

### Độ phức tạp

- **Thời gian:** O(n²): bước dựng và bước kiểm tra đều quét bảng tối đa một lần.
- **Bộ nhớ:** O(n) cho chuỗi kết quả, không tính đầu vào.

### Sau bài này bạn nên biết

- Mẫu **"dựng tham lam rồi kiểm tra"**: khi đầu vào có thể mâu thuẫn, hãy dùng một phần thông tin để dựng ứng viên duy nhất, sau đó kiểm chứng toàn bộ bằng định nghĩa.
- Bảng LCP của hậu tố tuân theo quy hoạch động trên đường chéo `(i, j) -> (i+1, j+1)`; đây cũng là nền tảng của mảng LCP trong mảng hậu tố.
- Chuỗi nhỏ nhất theo từ điển khi chỉ biết quan hệ bằng / khác: đánh số các nhóm theo thứ tự xuất hiện đầu tiên.
- Bẫy: quên giới hạn 26 chữ; chỉ kiểm tra nửa trên của ma trận (bảng có thể không đối xứng); quên đường chéo phải bằng `n - i`, điều mà công thức kiểm tra đã tự bao hàm.

### Bài nâng cao gợi ý

- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718): chính công thức `dp[i][j] = dp[i+1][j+1] + 1` dùng để kiểm tra bảng ở bài này.
- [990. Satisfiability of Equality Equations](14-do-thi-bfs-dfs.md#p0990): gom nhóm theo ràng buộc bằng nhau rồi kiểm tra ràng buộc khác nhau, cùng tinh thần "dựng rồi kiểm".
- [1044. Longest Duplicate Substring](#p1044): một bài về tiền tố chung của các hậu tố, giải bằng băm chuỗi hoặc mảng hậu tố.
- [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143): quy hoạch động hai chiều trên hai chuỗi, người anh em của bảng LCP.

### Bài liên quan (cùng tag)

- [1578. Minimum Time to Make Rope Colorful](11-tham-lam.md#p1578) (Array, Dynamic Programming, Greedy, String)
- [2617. Minimum Number of Visited Cells in a Grid](14-do-thi-bfs-dfs.md#p2617) (Array, Dynamic Programming, Matrix, Union-Find)
- [2900. Longest Unequal Adjacent Groups Subsequence I](01-mang-va-bang-bam.md#p2900) (Array, Dynamic Programming, Greedy, String)
- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Array, Dynamic Programming, Greedy, String)
- [3292. Minimum Number of Valid Strings to Form Target II](#p3292) (Array, Dynamic Programming, Greedy, String)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy, String)

---

## <a id="p2586"></a>2586. Count the Number of Vowel Strings in Range

**Độ khó:** Dễ · **Tag:** Array, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-vowel-strings-in-range/) · [Lời giải 4 ngôn ngữ](../../easy/2586-count-the-number-of-vowel-strings-in-range/)

### Bài toán hỏi gì

Trong các từ có chỉ số từ `left` đến `right` (tính cả hai đầu), đếm xem bao nhiêu từ vừa bắt đầu vừa kết thúc bằng một nguyên âm `a, e, i, o, u`.

### Cách nghĩ

- Mỗi từ được đánh giá chỉ dựa vào **ký tự đầu và ký tự cuối**, nên không cần đọc cả từ.
- Kiểm tra "ký tự có phải nguyên âm" là phép tra cứu trong một tập 5 phần tử: O(1).
- Vậy chỉ cần duyệt đúng đoạn chỉ số `[left, right]` một lần và đếm.
- Trường hợp dễ quên: từ một chữ cái như `"u"`: chữ đầu và chữ cuối là cùng một ký tự, vẫn được tính.
- Khi bài có **nhiều truy vấn** đoạn `[left, right]` trên cùng một mảng, ý tưởng sẽ đổi: đánh dấu mỗi từ 1/0 rồi dùng **tổng tiền tố** để trả lời mỗi truy vấn trong O(1).

### Kiến thức cần có trước

- Duyệt mảng theo đoạn chỉ số.
- Truy cập ký tự đầu/cuối của chuỗi.
- Tập hợp (`set`) để tra cứu nhanh.

### Ý tưởng và sơ đồ

Ví dụ `words = ["hey", "aeo", "mu", "ooo", "artro"]`, `left = 1`, `right = 4`:

```mermaid
flowchart LR
    W1["'aeo'<br/>a ... o<br/>✓"] --> W2["'mu'<br/>m ... u<br/>✗"] --> W3["'ooo'<br/>o ... o<br/>✓"] --> W4["'artro'<br/>a ... o<br/>✓"] --> R(["Đếm = 3"])
```

```mermaid
flowchart TD
    X["Từ w tại chỉ số i, left ≤ i ≤ right"] --> Q1{"w[0] là nguyên âm?"}
    Q1 -- "Không" --> SKIP["Bỏ qua"]
    Q1 -- "Có" --> Q2{"Ký tự cuối là nguyên âm?"}
    Q2 -- "Không" --> SKIP
    Q2 -- "Có" --> C["count = count + 1"]
```

### Các bước giải

1. Tạo tập nguyên âm `{a, e, i, o, u}`.
2. Duyệt `i` từ `left` đến `right`; nếu ký tự đầu và ký tự cuối của `words[i]` đều thuộc tập, tăng bộ đếm.
3. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(right - left + 1), mỗi từ kiểm tra O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc kỹ điều kiện để chỉ xử lý phần dữ liệu cần thiết (ở đây chỉ hai ký tự của mỗi từ).
- Đoạn chỉ số "tính cả hai đầu" nghĩa là vòng lặp dùng `<=`, và lát cắt Python là `words[left:right + 1]`.
- Một truy vấn thì duyệt thẳng; nhiều truy vấn thì nghĩ ngay tới tổng tiền tố.

### Bài nâng cao gợi ý

- [2559. Count Vowel Strings in Ranges](18-mang-cong-don-va-cay-fenwick.md#p2559): cùng điều kiện nhưng có nhiều truy vấn; giải bằng tổng tiền tố.
- [1704. Determine if String Halves Are Alike](#p1704): một bài đếm nguyên âm đơn giản khác.
- [1456. Maximum Number of Vowels in a Substring of Given Length](03-cua-so-truot.md#p1456): đếm nguyên âm trong cửa sổ trượt.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Counting, String)
- [811. Subdomain Visit Count](01-mang-va-bang-bam.md#p0811) (Array, Counting, String)
- [819. Most Common Word](01-mang-va-bang-bam.md#p0819) (Array, Counting, String)
- [1160. Find Words That Can Be Formed by Characters](01-mang-va-bang-bam.md#p1160) (Array, Counting, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Counting, String)
- [1366. Rank Teams by Votes](01-mang-va-bang-bam.md#p1366) (Array, Counting, String)

---

## <a id="p2609"></a>2609. Find the Longest Balanced Substring of a Binary String

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/) · [Lời giải 4 ngôn ngữ](../../easy/2609-find-the-longest-balanced-substring-of-a-binary-string/)

### Bài toán hỏi gì

Một xâu con nhị phân gọi là cân bằng nếu nó gồm một khối số 0 rồi tới một khối số 1 có cùng độ dài (mọi số 0 đứng trước mọi số 1). Tìm độ dài lớn nhất của một xâu con cân bằng; xâu rỗng cũng tính, nên đáp án ít nhất là 0.

### Cách nghĩ

- **Ngây thơ:** thử mọi xâu con và kiểm tra có dạng `0...01...1` cân bằng không: O(n³), hoặc O(n²) nếu kiểm tra khéo.
- **Câu hỏi đúng:** một xâu con cân bằng (khác rỗng) nằm ở đâu? Nó phải nằm vắt qua **ranh giới giữa một khối 0 và khối 1 ngay sau nó**. Không thể chứa hai ranh giới như thế, vì giữa chúng sẽ có số 1 đứng trước số 0.
- Tại một ranh giới với khối 0 dài `z` và khối 1 dài `o`, ta lấy được nhiều nhất `min(z, o)` số mỗi loại, tức độ dài `2·min(z, o)`.
- Vậy chỉ cần **duyệt xâu theo từng khối**, mỗi lần đọc một khối 0 rồi một khối 1.

### Kiến thức cần có trước

- Duyệt xâu theo các khối ký tự giống nhau liên tiếp (run-length).
- Hàm `min`, `max` cơ bản.

### Ý tưởng và sơ đồ

Ví dụ `s = "01000111"`:

```mermaid
flowchart LR
    A["Khối '0' dài 1<br/>khối '1' dài 1<br/>→ 2"] --> B["Khối '000' dài 3<br/>khối '111' dài 3<br/>→ 6"]
    B --> R(["Đáp án 6"])
```

Vòng lặp xử lý từng cặp khối:

```mermaid
flowchart TD
    S["i = 0, best = 0"] --> Q{"i < n?"}
    Q -- "Có" --> Z["Đếm số 0 liên tiếp: z"]
    Z --> O["Đếm số 1 liên tiếp ngay sau: o"]
    O --> U["best = max(best, 2·min(z, o))"] --> Q
    Q -- "Không" --> R(["Trả về best"])
```

Khi xâu bắt đầu bằng `1`, lượt đầu có `z = 0` nên đóng góp 0; vòng lặp vẫn tiến vì phần đếm số 1 tiêu thụ các ký tự đó.

### Các bước giải

1. `i = 0`, `best = 0`.
2. Trong khi `i < n`: đếm số 0 liên tiếp được `z`, rồi số 1 liên tiếp được `o`, đồng thời tăng `i`.
3. Cập nhật `best = max(best, 2·min(z, o))`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đọc đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi cấu trúc cần tìm có dạng "khối A rồi khối B", hãy nghĩ theo **khối** chứ không theo từng ký tự.
- Đáp án ở mỗi ranh giới chỉ phụ thuộc vào độ dài hai khối kề nhau.
- Cạm bẫy: xâu chỉ toàn 0 hoặc toàn 1, xâu bắt đầu bằng 1; đều phải trả về 0 chứ không lỗi.

### Bài nâng cao gợi ý

- [696. Count Binary Substrings](02-hai-con-tro.md#p0696): cùng ý tưởng khối kề nhau, nhưng đếm số xâu con và cho phép cả `1...10...0`.
- [1446. Consecutive Characters](#p1446): luyện duyệt theo khối ký tự.
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032): xâu con hợp lệ dài nhất với cấu trúc ngoặc phức tạp hơn.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2710"></a>2710. Remove Trailing Zeros From a String

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-trailing-zeros-from-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/2710-remove-trailing-zeros-from-a-string/)

### Bài toán hỏi gì

Cho một số nguyên dương viết dưới dạng chuỗi chữ số. Trả về chuỗi đó sau khi xóa hết các chữ số 0 ở cuối.

### Cách nghĩ

- **Ngây thơ:** chuyển chuỗi sang số rồi chia cho 10 tới khi hết chia hết. Không được, vì chuỗi có thể dài tới 1000 chữ số, vượt xa kiểu số nguyên thông thường.
- **Quan sát:** chỉ phần **đuôi** của chuỗi bị ảnh hưởng. Ta không cần hiểu giá trị của số, chỉ cần biết các ký tự cuối là `'0'` hay không.
- Vậy dùng một con trỏ đi lùi từ cuối, dừng ở ký tự khác `'0'` đầu tiên, rồi cắt lấy phần trước đó. Vì số dương nên chữ số đầu không phải 0, con trỏ chắc chắn dừng trước khi chuỗi rỗng.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số, đặc biệt là duyệt ngược từ cuối.
- Lấy chuỗi con (cắt tiền tố).

### Ý tưởng và sơ đồ

Ví dụ `num = "51230100"`:

```mermaid
flowchart LR
    A["end = 8<br/>num[7] = '0'"] --> B["end = 7<br/>num[6] = '0'"]
    B --> C["end = 6<br/>num[5] = '1', dừng"]
    C --> R(["Trả về '512301'"])
```

```mermaid
flowchart TD
    S["end = độ dài chuỗi"] --> Q{"num[end - 1] là '0'?"}
    Q -- "Có" --> D["end giảm 1"] --> Q
    Q -- "Không" --> R(["Trả về num[0:end]"])
```

### Các bước giải

1. Đặt `end` bằng độ dài chuỗi.
2. Trong khi ký tự ở vị trí `end - 1` là `'0'`, giảm `end`.
3. Trả về tiền tố độ dài `end`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xét nhiều nhất một lần.
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- Số "khổng lồ" cho dưới dạng chuỗi thì xử lý như chuỗi, đừng cố chuyển sang số.
- Mẫu "con trỏ đi lùi từ cuối" hữu ích cho mọi câu hỏi về phần đuôi: từ cuối cùng, số 0 cuối, cộng một vào số lớn.
- Hàm có sẵn như `rstrip('0')` trong Python làm đúng việc này; hiểu vòng lặp bên dưới giúp bạn dùng được trong mọi ngôn ngữ.

### Bài nâng cao gợi ý

- [58. Length of Last Word](#p0058): duyệt ngược từ cuối chuỗi để đo độ dài từ cuối cùng.
- [66. Plus One](01-mang-va-bang-bam.md#p0066): cộng một vào số biểu diễn bằng mảng chữ số, xử lý từ cuối và lan nhớ.
- [172. Factorial Trailing Zeroes](05-toan-va-bit.md#p0172): đếm số chữ số 0 ở cuối của n! mà không tính n! ra, bằng cách đếm thừa số 5.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2785"></a>2785. Sort Vowels in a String

**Độ khó:** Trung bình · **Tag:** String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-vowels-in-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/2785-sort-vowels-in-a-string/)

### Bài toán hỏi gì

Giữ nguyên vị trí mọi phụ âm của chuỗi, và sắp lại các nguyên âm (cả hoa lẫn thường) sao cho đọc từ trái sang phải chúng tăng dần theo mã ký tự.

### Cách nghĩ

- **Quan sát chính:** tập các **vị trí** chứa nguyên âm không đổi; chỉ có việc nguyên âm nào ngồi ở vị trí nào là thay đổi. Vậy bài toán tách làm hai phần độc lập: sắp các nguyên âm, rồi rót chúng trở lại đúng những ô cũ.
- Không cần sắp xếp "tại chỗ" phức tạp hay hoán đổi qua lại. Rút nguyên âm ra một danh sách, sắp, rồi duyệt chuỗi một lượt và thay lần lượt.
- **Thứ tự theo mã ASCII:** mọi chữ hoa (`A`=65 ... `U`=85) đứng trước mọi chữ thường (`a`=97 ...). Sắp xếp mặc định trên ký tự cho đúng thứ tự này, không cần bộ so sánh riêng.
- Muốn nhanh hơn O(k log k): chỉ có 10 loại nguyên âm, nên có thể **đếm tần suất** theo thứ tự `AEIOUaeiou` rồi rót ra, được O(n).

### Kiến thức cần có trước

- Chuỗi bất biến (Python, JS, C#): chuyển sang mảng ký tự để sửa.
- Sắp xếp, và thứ tự mã ASCII của chữ hoa so với chữ thường.
- Đếm tần suất trên tập giá trị nhỏ (tùy chọn).

### Ý tưởng và sơ đồ

Với `s = "lEetcOde"`, nguyên âm theo vị trí là `E, e, O, e`; sắp theo mã được `E, O, e, e`.

```mermaid
flowchart LR
    S["'lEetcOde'"] --> X["Rút nguyên âm<br/>E, e, O, e"]
    X --> Y["Sắp theo mã ký tự<br/>E, O, e, e"]
    Y --> Z["Rót lại vào ô 1, 2, 5, 7"]
    Z --> R(["'lEOtcede'"])
```

Sơ đồ rót lại: một con trỏ `k` chạy trên danh sách đã sắp, chỉ tiến khi gặp ô nguyên âm.

```mermaid
flowchart TD
    A["i = 0, k = 0"] --> B{"s[i] là nguyên âm?"}
    B -- "Có" --> C["chars[i] = picked[k]<br/>k = k + 1"]
    B -- "Không" --> D["giữ nguyên"]
    C --> E["i = i + 1"]
    D --> E
    E --> F{"i < n?"}
    F -- "Có" --> B
    F -- "Không" --> G(["Ghép chars thành chuỗi"])
```

### Các bước giải

1. Rút các nguyên âm của `s` ra danh sách `picked` và sắp theo mã ký tự.
2. Chuyển `s` thành mảng ký tự; duyệt, gặp nguyên âm thì gán `picked[k]` rồi tăng `k`.
3. Ghép mảng thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp (O(n) nếu dùng đếm 10 loại).
- **Bộ nhớ:** O(n) cho mảng ký tự và danh sách nguyên âm.

### Sau bài này bạn nên biết

- Mẫu **"rút ra, xử lý, rót lại"**: khi chỉ một nhóm phần tử thay đổi còn khung vị trí cố định.
- Chữ hoa có mã nhỏ hơn chữ thường; nhớ điều này khi đề nói "theo ASCII".
- Khi miền giá trị rất nhỏ, đếm tần suất thay được sắp xếp so sánh.

### Bài nâng cao gợi ý

- [345. Reverse Vowels of a String](02-hai-con-tro.md#p0345): cùng khung "chỉ động vào nguyên âm", nhưng đảo ngược bằng hai con trỏ.
- [917. Reverse Only Letters](02-hai-con-tro.md#p0917): giữ nguyên ký tự không phải chữ cái, đảo phần còn lại.
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): sắp ký tự theo tần suất, dùng đếm rồi sắp hoặc bucket.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Sorting, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Sorting, String)
- [242. Valid Anagram](01-mang-va-bang-bam.md#p0242) (Sorting, String)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Sorting, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Sorting, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Sorting, String)

---

## <a id="p2800"></a>2800. Shortest String That Contains Three Strings

**Độ khó:** Trung bình · **Tag:** String, Greedy, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-string-that-contains-three-strings/) · [Lời giải 4 ngôn ngữ](../../medium/2800-shortest-string-that-contains-three-strings/)

### Bài toán hỏi gì

Cho ba chuỗi, tìm chuỗi **ngắn nhất** chứa cả ba làm chuỗi con; nếu có nhiều chuỗi ngắn nhất, trả về chuỗi nhỏ nhất theo thứ tự từ điển.

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi theo độ dài tăng dần, quá chậm.
- **Quan sát 1:** trong bất kỳ đáp án nào, ba chuỗi bắt đầu ở ba vị trí nào đó, nên chúng xuất hiện theo một **thứ tự** nào đó. Chỉ có 3! = 6 thứ tự: đủ ít để **liệt kê hết**.
- **Quan sát 2:** với một thứ tự cố định, cách ghép ngắn nhất là ghép tham lam: khi thêm `t` vào chuỗi đã có `s`,
  - nếu `t` đã nằm trong `s` thì giữ nguyên `s`;
  - nếu không, chồng **hậu tố dài nhất** của `s` trùng **tiền tố** của `t`, rồi nối phần còn lại của `t`.
- Lấy chuỗi ngắn nhất trong 6 ứng viên, hòa thì so từ điển. Liệt kê toàn bộ giúp ta khỏi phải lý luận tham lam chọn thứ tự nào, vốn rất dễ sai.
- Bài tổng quát (nhiều chuỗi) là [943. Find the Shortest Superstring](10-quy-hoach-dong.md#p0943), NP-khó, phải dùng DP bitmask; với 3 chuỗi thì vét cạn là đủ.

### Kiến thức cần có trước

- Kiểm tra chuỗi con và so sánh hậu tố/tiền tố.
- Liệt kê hoán vị.
- So sánh hai chuỗi theo (độ dài, thứ tự từ điển).

### Ý tưởng và sơ đồ

Hàm `merge(s, t)`:

```mermaid
flowchart TD
    A["merge(s, t)"] --> Q{"t nằm trong s?"}
    Q -- "Có" --> R1(["Trả về s"])
    Q -- "Không" --> K["k từ min(|s|, |t|) giảm về 1"]
    K --> Q2{"s kết thúc bằng t[0..k)?"}
    Q2 -- "Có" --> R2(["Trả về s + t[k..]"])
    Q2 -- "Không, thử k nhỏ hơn" --> K
    K -- "Hết k" --> R3(["Trả về s + t"])
```

Với `a = "abc"`, `b = "bca"`, `c = "aaa"`, thứ tự `(c, a, b)` cho đáp án:

```mermaid
flowchart LR
    C["'aaa'"] --> M1["ghép 'abc': chồng 'a'<br/>'aaabc'"]
    M1 --> M2["ghép 'bca': chồng 'bc'<br/>'aaabca'"]
    M2 --> R(["độ dài 6, nhỏ nhất trong 6 thứ tự"])
```

### Các bước giải

1. Viết `merge(s, t)` như trên.
2. Với mỗi hoán vị `(x, y, z)` của `(a, b, c)`, tính `merge(merge(x, y), z)`.
3. Giữ ứng viên có cặp `(độ dài, chuỗi)` nhỏ nhất và trả về.

### Độ phức tạp

- **Thời gian:** O(L²) cho mỗi lần ghép với cách so hậu tố trực tiếp (L ≤ 300 là tổng độ dài), nhân 6 thứ tự: rất nhỏ.
- **Bộ nhớ:** O(L).

### Sau bài này bạn nên biết

- Khi số đối tượng rất nhỏ (3 chuỗi), **liệt kê mọi thứ tự** an toàn hơn cố tìm tham lam thông minh.
- Đừng quên trường hợp một chuỗi **đã nằm trong** chuỗi kia: chồng hậu tố/tiền tố không bắt được trường hợp này.
- Yêu cầu phụ "nhỏ nhất theo từ điển" xử lý bằng cách so theo cặp `(độ dài, chuỗi)`; trong C# dùng `string.CompareOrdinal`.
- Tìm chồng lấn dài nhất có thể tăng tốc bằng hàm tiền tố KMP trên `t + '#' + s`.

### Bài nâng cao gợi ý

- [943. Find the Shortest Superstring](10-quy-hoach-dong.md#p0943): bản tổng quát với nhiều chuỗi, DP bitmask trên thứ tự ghép.
- [214. Shortest Palindrome](#p0214): tìm tiền tố dài nhất là palindrome, dùng KMP để tìm chồng lấn.
- [28. Find the Index of the First Occurrence in a String](#p0028): tìm chuỗi con, nền tảng cho phép kiểm tra "t nằm trong s".
- [1408. String Matching in an Array](#p1408): kiểm tra chuỗi nào là chuỗi con của chuỗi khác.

### Bài liên quan (cùng tag)

- [2259. Remove Digit From Number to Maximize Result](#p2259) (Enumeration, Greedy, String)
- [2844. Minimum Operations to Make a Special Number](10-quy-hoach-dong.md#p2844) (Enumeration, Greedy, String)
- [3720. Lexicographically Smallest Permutation Greater Than Target](#p3720) (Enumeration, Greedy, String)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)

---

## <a id="p2810"></a>2810. Faulty Keyboard

**Độ khó:** Dễ · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/faulty-keyboard/) · [Lời giải 4 ngôn ngữ](../../easy/2810-faulty-keyboard/)

### Bài toán hỏi gì

Bàn phím hỏng: mỗi khi gõ chữ `i`, toàn bộ văn bản đã gõ bị đảo ngược (và chữ `i` không xuất hiện); các chữ khác được nối vào cuối như bình thường. Cho chuỗi đã gõ, trả về văn bản cuối cùng.

### Cách nghĩ

- **Ngây thơ:** giữ một mảng ký tự và đảo ngược thật mỗi khi gặp `i`. Mỗi lần đảo tốn O(độ dài hiện tại), tổng O(n²). Với n nhỏ vẫn chạy được, nhưng có cách gọn hơn.
- **Quan sát:** đảo ngược hai lần là như cũ, nên ta chỉ cần nhớ văn bản **đang bị lật hay không** (một cờ `flipped`). Khi văn bản đang lật, "nối vào cuối văn bản hiển thị" tương đương "chèn vào **đầu** văn bản lưu trữ".
- Vậy cần một cấu trúc chèn được cả hai đầu trong O(1): hàng đợi hai đầu, hoặc hai mảng `front` (lưu ngược) và `back`. Cuối cùng ghép `front` đảo ngược với `back`, và nếu cờ đang bật thì đảo cả chuỗi một lần.
- Đây là mẹo **đảo ngược lười**: không làm việc tốn kém ngay, chỉ ghi lại trạng thái và xử lý một lần ở cuối.

### Kiến thức cần có trước

- Hàng đợi hai đầu (deque) hoặc mô phỏng bằng hai mảng.
- Thao tác chuỗi cơ bản và phép đảo ngược, như [344. Reverse String](02-hai-con-tro.md#p0344).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    C["Đọc ký tự ch"] --> Q{"ch = 'i'?"}
    Q -- "Có" --> F["Đảo cờ flipped"]
    Q -- "Không" --> R{"flipped?"}
    R -- "Có" --> A["Thêm vào front<br/>(tức đầu văn bản lưu)"]
    R -- "Không" --> B["Thêm vào back<br/>(cuối văn bản lưu)"]
```

Lần theo `"poiinter"`:

```mermaid
flowchart LR
    S1["p, o: back = po"] --> S2["i, i: cờ bật rồi tắt"]
    S2 --> S3["n, t, e, r: back = ponter"]
    S3 --> S4(["Kết quả: ponter"])
```

### Các bước giải

1. `front = []`, `back = []`, `flipped = false`.
2. Với mỗi ký tự: nếu là `i` thì đảo cờ; nếu cờ bật thì thêm vào `front`, ngược lại thêm vào `back`.
3. Văn bản lưu = `front` đảo ngược nối `back`.
4. Nếu cờ đang bật, đảo ngược văn bản lưu. Trả về chuỗi.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được thêm một lần, đảo ngược cuối cùng một lần.
- **Bộ nhớ:** O(n) cho bộ đệm.

### Sau bài này bạn nên biết

- Thao tác "đảo ngược toàn bộ" lặp lại nhiều lần thường thay được bằng **một cờ hướng** cộng cấu trúc hai đầu.
- Kỹ thuật làm lười (lazy) là ý tưởng nền của nhiều cấu trúc nâng cao, như cây phân đoạn có lazy propagation.
- Kiểm tra biên: chuỗi kết thúc khi cờ đang bật, hoặc nhiều chữ `i` liên tiếp.

### Bài nâng cao gợi ý

- [1190. Reverse Substrings Between Each Pair of Parentheses](07-ngan-xep.md#p1190): đảo ngược lồng nhau, có lời giải O(n) cũng dựa trên đổi hướng đọc.
- [844. Backspace String Compare](02-hai-con-tro.md#p0844): mô phỏng gõ phím với thao tác đặc biệt.
- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): mô phỏng văn bản bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Simulation, String)
- [67. Add Binary](#p0067) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Simulation, String)
- [415. Add Strings](#p0415) (Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Simulation, String)

---

## <a id="p2851"></a>2851. String Transformation

**Độ khó:** Khó · **Tag:** Math, String, Dynamic Programming, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/string-transformation/) · [Lời giải 4 ngôn ngữ](../../hard/2851-string-transformation/)

### Bài toán hỏi gì

Mỗi thao tác cắt một hậu tố khác rỗng (và không phải cả chuỗi) rồi đưa nó lên đầu. Đếm số dãy gồm **đúng** `k` thao tác biến `s` thành `t`, lấy modulo `10⁹ + 7`; `k` có thể lớn tới khoảng 10¹⁵.

### Cách nghĩ

- **Ngây thơ:** QHĐ theo số bước và chuỗi hiện tại. Có tới `n` chuỗi (các phép quay) và `k` bước, `k` cỡ 10¹⁵ thì không thể lặp.
- **Bước 1, nhận ra cấu trúc:** đưa hậu tố lên đầu là một **phép quay vòng**. Sau nhiều thao tác, chuỗi luôn là `s` quay đi tổng `r` vị trí (mod `n`). Mỗi thao tác cộng vào `r` một lượng **khác 0** bất kỳ trong `1..n-1`. Chuỗi cụ thể không còn quan trọng, chỉ còn bài toán trên nhóm `Z_n`.
- **Bước 2, những phép quay nào cho ra `t`?** Phép quay `i` của `s` bằng `t` khi và chỉ khi `t` xuất hiện tại vị trí `i` của `s + s`. Dùng KMP (hoặc Z-function) trên `s + s[:-1]` tìm hết trong O(n). Với chuỗi tuần hoàn như `"ababab"` có thể có nhiều vị trí khớp.
- **Bước 3, đếm số dãy:** gọi `f0(k)` = số dãy `k` bước có tổng quay là 0, `f1(k)` = số dãy kết thúc ở **một** độ quay khác 0 cụ thể (mọi độ quay khác 0 đối xứng nhau nên có cùng giá trị). Mỗi bước phải cộng lượng khác 0:
  - từ 0 muốn về 0: không thể trong một bước, nên `f0(k+1) = (n-1)·f1(k)`;
  - đến một độ quay khác 0 cụ thể: từ 0 có 1 cách, từ mỗi độ quay khác 0 còn lại có 1 cách, nên `f1(k+1) = f0(k) + (n-2)·f1(k)`.
- Giải hệ truy hồi (hoặc nhận xét `f0 + (n-1)·f1 = (n-1)^k` và `f0 - f1` đổi dấu mỗi bước) được công thức đóng:
  - `f0(k) = ((n-1)^k + (n-1)·(-1)^k) / n`,
  - `f1(k) = ((n-1)^k - (-1)^k) / n`.
- Chia cho `n` theo modulo nguyên tố là nhân với nghịch đảo `n^(MOD-2)` (định lý Fermat nhỏ). Lũy thừa nhanh xử lý `k` khổng lồ trong O(log k).

### Kiến thức cần có trước

- Tìm chuỗi con bằng KMP, như [28. Find the Index of the First Occurrence in a String](#p0028); nhận biết phép quay qua `s + s`, như [796. Rotate String](#p0796).
- Truy hồi tuyến tính và cách giải bằng công thức đóng hoặc lũy thừa ma trận.
- Lũy thừa nhanh và nghịch đảo modulo, như [50. Pow(x, n)](05-toan-va-bit.md#p0050).

### Ý tưởng và sơ đồ

Máy trạng thái rút gọn chỉ còn hai loại trạng thái: "đang ở độ quay 0" và "đang ở một độ quay khác 0 cụ thể":

```mermaid
stateDiagram-v2
    Zero: Độ quay 0
    NonZero: Độ quay khác 0 cụ thể
    Zero --> NonZero: 1 cách
    NonZero --> Zero: 1 cách
    NonZero --> NonZero: n - 2 cách (sang khác 0 khác)
```

Toàn bộ lời giải:

```mermaid
flowchart TD
    A["KMP: tìm t trong s + s[:-1]"] --> B["zeroOk = khớp tại vị trí 0<br/>others = số vị trí khớp khác 0"]
    B --> C["pw = (n-1)^k, sign = (-1)^k, inv = n^(MOD-2)"]
    C --> D["f0 = (pw + (n-1)·sign)·inv<br/>f1 = (pw - sign)·inv"]
    D --> R(["đáp án = (zeroOk ? f0 : 0) + others·f1"])
```

Kiểm tra với `s = "abcd"`, `t = "cdab"`, `k = 2`: chỉ độ quay 2 khớp, `n = 4`, `f1(2) = (9 - 1)/4 = 2`. Đúng là có 2 cách: quay 1 rồi 1, hoặc 3 rồi 3.

### Các bước giải

1. Dựng bảng thất bại KMP của `t`, quét `s + s[:-1]`; mỗi lần khớp trọn ở vị trí `i`: nếu `i = 0` đặt `zeroOk`, ngược lại tăng `others`.
2. Tính `(n-1)^k` bằng lũy thừa nhanh, `sign = (-1)^k`, `inv = n^(MOD-2)`.
3. Tính `f0`, `f1` theo công thức, chuẩn hóa về số không âm.
4. Trả về `(zeroOk ? f0 : 0) + others · f1` theo modulo.

### Độ phức tạp

- **Thời gian:** O(n + log k).
- **Bộ nhớ:** O(n) cho bảng thất bại.

### Sau bài này bạn nên biết

- Thao tác "đưa đoạn cuối lên đầu" = phép quay; nhiều phép quay gộp lại = cộng các độ dịch trong `Z_n`.
- **Đối xứng giảm số trạng thái:** `n` trạng thái rút về 2 lớp, truy hồi 2 × 2 giải được bằng công thức đóng (hoặc lũy thừa ma trận 2 × 2).
- Kỹ thuật tìm mọi vị trí khớp của `t` trong `s + s` để liệt kê các phép quay hợp lệ.
- Chú ý dấu khi trừ trong modulo, và `k` vượt 32 bit (C# dùng `long`, JS dùng `BigInt` cho phép nhân).

### Bài nâng cao gợi ý

- [796. Rotate String](#p0796): bài khởi động về nhận diện phép quay qua `s + s`.
- [459. Repeated Substring Pattern](#p0459): liên hệ giữa chu kỳ của chuỗi và số phép quay trùng nhau.
- [935. Knight Dialer](10-quy-hoach-dong.md#p0935): đếm số đường đi độ dài `k` trên đồ thị nhỏ, cũng giải bằng truy hồi và lũy thừa.

### Bài liên quan (cùng tag)

- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math, String)
- [902. Numbers At Most N Given Digit Set](05-toan-va-bit.md#p0902) (Dynamic Programming, Math, String)
- [1397. Find All Good Strings](10-quy-hoach-dong.md#p1397) (Dynamic Programming, String, String Matching)
- [1668. Maximum Repeating Substring](#p1668) (Dynamic Programming, String, String Matching)
- [1896. Minimum Cost to Change the Final Value of Expression](07-ngan-xep.md#p1896) (Dynamic Programming, Math, String)
- [2019. The Score of Students Solving Math Expression](05-toan-va-bit.md#p2019) (Dynamic Programming, Math, String)

---

## <a id="p2914"></a>2914. Minimum Number of Changes to Make Binary String Beautiful

**Độ khó:** Trung bình · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-changes-to-make-binary-string-beautiful/) · [Lời giải 4 ngôn ngữ](../../medium/2914-minimum-number-of-changes-to-make-binary-string-beautiful/)

### Bài toán hỏi gì

Một chuỗi nhị phân độ dài chẵn được gọi là "đẹp" nếu cắt được thành các đoạn độ dài chẵn, mỗi đoạn chỉ gồm một loại ký tự. Tìm số lần lật bit ít nhất để chuỗi trở nên đẹp.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách cắt và tính chi phí từng đoạn bằng DP. Được, nhưng thừa.
- **Câu hỏi then chốt:** một đoạn chẵn toàn `0` (hoặc toàn `1`) có thể cắt nhỏ hơn nữa không? Có: `000000` = `00 | 00 | 00`. Vậy mọi cách cắt hợp lệ đều **tinh chỉnh được thành các khối độ dài 2**.
- Do mọi đoạn đều dài chẵn và bắt đầu từ vị trí 0, các khối độ dài 2 luôn **thẳng hàng**: `(0,1), (2,3), (4,5), ...`. Chuỗi đẹp khi và chỉ khi **mỗi cặp thẳng hàng gồm hai bit giống nhau**.
- Các cặp hoàn toàn độc lập: cặp `01` hoặc `10` cần đúng một lần lật, cặp `00` hoặc `11` không cần gì. Đáp án là số cặp lệch.

### Kiến thức cần có trước

- Duyệt chuỗi theo bước 2.
- Ý tưởng "rút gọn cấu trúc lớn thành đơn vị nhỏ nhất" khi điều kiện đóng dưới phép cắt.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Đoạn chẵn cùng ký tự"] --> B["luôn cắt được thành các khối '00' hoặc '11'"]
    B --> C["khối bắt đầu ở vị trí chẵn: (0,1), (2,3), ..."]
    C --> D{"cặp s[i], s[i+1] giống nhau?"}
    D -- "Có" --> E["0 lần lật"]
    D -- "Không" --> F["1 lần lật"]
```

Ví dụ `"1001"`:

```mermaid
flowchart LR
    P1["cặp '10': lệch, +1"] --> P2["cặp '01': lệch, +1"]
    P2 --> R(["Đáp án 2, ví dụ '1100' hoặc '0000'"])
```

### Các bước giải

1. Duyệt `i = 0, 2, 4, ...`.
2. Đếm các vị trí có `s[i] != s[i+1]`.
3. Trả về số đếm được.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi điều kiện "đẹp" được giữ nguyên khi cắt nhỏ, hãy tìm **đơn vị nhỏ nhất** thỏa điều kiện; bài toán thường trở nên tầm thường.
- Tính "thẳng hàng" đến từ việc mọi đoạn đều dài chẵn: nếu đề cho phép đoạn lẻ thì lập luận này không còn đúng.
- Một cặp lệch lật bit nào cũng được: không cần quan tâm kết quả cuối là `00` hay `11`.

### Bài nâng cao gợi ý

- [1758. Minimum Changes To Make Alternating Binary String](#p1758): đếm số lần đổi để chuỗi xen kẽ, cũng là so từng vị trí với mẫu.
- [926. Flip String to Monotone Increasing](10-quy-hoach-dong.md#p0926): lật ít nhất để chuỗi không giảm, cần tiền tố/DP.
- [1529. Minimum Suffix Flips](11-tham-lam.md#p1529): đếm số lần lật theo điểm thay đổi giữa các bit liền kề.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p2947"></a>2947. Count Beautiful Substrings I

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, String, Enumeration, Number Theory, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-beautiful-substrings-i/) · [Lời giải 4 ngôn ngữ](../../medium/2947-count-beautiful-substrings-i/)

### Bài toán hỏi gì

Đếm số chuỗi con (liên tiếp, khác rỗng) có số nguyên âm bằng số phụ âm, đồng thời tích của hai số đếm đó chia hết cho `k`. Chuỗi ngắn (tối đa 1000 ký tự).

### Cách nghĩ

- **Ngây thơ nhất:** liệt kê mọi cặp `(i, j)` rồi đếm lại nguyên âm trong `s[i..j]`: O(n³). Với n = 1000 là 10⁹ thao tác, quá chậm.
- **Bỏ việc đếm lại:** cố định điểm đầu `i`, kéo dài điểm cuối `j` từng ký tự và **cập nhật dần** hai biến đếm `v` (nguyên âm) và `c` (phụ âm). Mỗi chuỗi con giờ chỉ tốn O(1), tổng O(n²) = 10⁶, quá đủ.
- Đây là kỹ thuật "mở rộng dần" cơ bản: thông tin của `s[i..j]` có được từ `s[i..j-1]` cộng thêm một ký tự.
- Với chuỗi dài tới 5·10⁴ thì O(n²) không đủ; phiên bản khó [2949. Count Beautiful Substrings II](#p2949) cần thêm tổng tiền tố và một chút lý thuyết số. Bài này là bước đệm để hiểu điều kiện trước khi tối ưu.

### Kiến thức cần có trước

- Vòng lặp lồng nhau liệt kê chuỗi con.
- Phép chia lấy dư để kiểm tra chia hết.
- Ý tưởng cập nhật tăng dần thay vì tính lại từ đầu.

### Ý tưởng và sơ đồ

Lần theo `s = "baeyh"`, `k = 2`, chỉ xét các điểm đầu cho ra chuỗi đẹp:

```mermaid
flowchart LR
    A["i = 0: 'ba'<br/>v=1, c=1, tích 1"] -- "1 không chia hết 2" --> B["'baey'<br/>v=2, c=2, tích 4"]
    B -- "đẹp" --> C["i = 1: 'aeyh'<br/>v=2, c=2, tích 4"]
    C -- "đẹp" --> R(["Tổng = 2"])
```

Một bước kéo dài điểm cuối:

```mermaid
flowchart TD
    J["Thêm s[j]"] --> Q{"Nguyên âm?"}
    Q -- "Có" --> V["v = v + 1"]
    Q -- "Không" --> C["c = c + 1"]
    V --> T{"v == c và v·c chia hết k?"}
    C --> T
    T -- "Có" --> P["Đếm thêm 1"]
    T -- "Không" --> N["j = j + 1"]
    P --> N
```

### Các bước giải

1. Với mỗi điểm đầu `i`, đặt `v = c = 0`.
2. Với `j` chạy từ `i` tới cuối: tăng `v` nếu `s[j]` là nguyên âm, ngược lại tăng `c`.
3. Nếu `v == c` và `(v·c) mod k == 0` thì tăng đáp án.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi chuỗi con xử lý trong O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Cố định điểm đầu và mở rộng điểm cuối biến O(n³) thành O(n²) với gần như không tốn công.
- Khi hai đại lượng phải bằng nhau, hãy nghĩ tới hiệu `v - c` (số dư cân bằng): đó là chìa khóa của bản khó.
- Đọc ràng buộc để chọn mức tối ưu vừa đủ: n = 1000 thì O(n²) là hợp lý.

### Bài nâng cao gợi ý

- [2949. Count Beautiful Substrings II](#p2949): cùng điều kiện, chuỗi dài, cần tổng tiền tố và số học.
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525): mảng con dài nhất có số 0 và số 1 bằng nhau, dùng hiệu cân bằng.
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): tiền tố theo trạng thái nguyên âm, cùng họ.

### Bài liên quan (cùng tag)

- [2949. Count Beautiful Substrings II](#p2949) (Hash Table, Math, Number Theory, Prefix Sum, String)
- [3044. Most Frequent Prime](01-mang-va-bang-bam.md#p3044) (Enumeration, Hash Table, Math, Number Theory)
- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Hash Table, Math, Number Theory, Prefix Sum)
- [3556. Sum of Largest Prime Substrings](#p3556) (Hash Table, Math, Number Theory, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math, String)

---

## <a id="p2949"></a>2949. Count Beautiful Substrings II

**Độ khó:** Khó · **Tag:** Hash Table, Math, String, Number Theory, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-beautiful-substrings-ii/) · [Lời giải 4 ngôn ngữ](../../hard/2949-count-beautiful-substrings-ii/)

### Bài toán hỏi gì

Giống bài [2947. Count Beautiful Substrings I](#p2947): đếm chuỗi con có số nguyên âm bằng số phụ âm và tích hai số đó chia hết cho `k`. Khác biệt là chuỗi dài tới 5·10⁴ ký tự, nên O(n²) không còn chạy kịp.

### Cách nghĩ

- **Bước 1, viết lại điều kiện:** nếu nguyên âm bằng phụ âm và bằng `v`, thì tích là `v²`, độ dài là `2v`. Điều kiện thành: cân bằng bằng 0 **và** `v²` chia hết cho `k`.
- **Bước 2, biến điều kiện chia hết thành điều kiện trên `v`:** gọi `d` là số nguyên dương nhỏ nhất sao cho `d²` chia hết cho `k`. Khi đó `v²` chia hết cho `k` **khi và chỉ khi** `v` là bội của `d`. Lý do: với mỗi thừa số nguyên tố `p` có mũ `e` trong `k`, `v²` chứa `p^e` đúng khi `v` chứa `p` với mũ ít nhất ⌈e/2⌉, và `d` chính là tích các `p^⌈e/2⌉`. Ví dụ `k = 8 = 2³` thì `d = 4`; `k = 12` thì `d = 6`. Tìm `d` đơn giản bằng cách thử `d = 1, 2, ...` (tối đa `k` lần).
- **Bước 3, chuyển sang tiền tố:** chuỗi con `(i, j]` (giữa hai tiền tố độ dài `i` và `j`) đẹp khi:
  - cân bằng tiền tố (`+1` cho nguyên âm, `-1` cho phụ âm) tại `i` và `j` bằng nhau, và
  - độ dài `j - i` là bội của `2d`, tức `i ≡ j (mod 2d)`.
- Hai điều kiện đều là "hai tiền tố có cùng khóa", với khóa `(cân bằng, chỉ số mod 2d)`. Đếm số cặp cùng khóa bằng bảng băm trong một lượt, y như [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560).

Điểm mấu chốt của bài: một điều kiện trông "phi tuyến" (`v²` chia hết `k`) lại tương đương với một điều kiện **đồng dư** trên độ dài, và đồng dư thì nhét vào khóa băm được.

### Kiến thức cần có trước

- Tổng tiền tố kết hợp bảng băm đếm cặp, như [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560) và [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525).
- Phân tích thừa số nguyên tố, phép đồng dư.
- Lời giải bản dễ [2947. Count Beautiful Substrings I](#p2947) để hiểu điều kiện.

### Ý tưởng và sơ đồ

Chuỗi suy luận từ điều kiện gốc tới khóa băm:

```mermaid
flowchart TD
    A["v nguyên âm = v phụ âm<br/>v·v chia hết k"] --> B["Tìm d nhỏ nhất<br/>d·d chia hết k"]
    B --> C["v là bội của d<br/>độ dài là bội của 2d"]
    A --> E["Cân bằng tiền tố bằng nhau"]
    C --> F["Chỉ số tiền tố đồng dư mod 2d"]
    E --> G["Khóa = (cân bằng, i mod 2d)"]
    F --> G
    G --> H(["Đếm cặp tiền tố cùng khóa"])
```

Lần theo `s = "abba"`, `k = 1` (nên `d = 1`, bước `2d = 2`). Tiền tố rỗng có khóa `(0, 0)`:

```mermaid
flowchart LR
    P0["i=0: khóa (0,0)<br/>đã thấy 0"] --> P1["i=1 'a': (1,1)<br/>+0"]
    P1 --> P2["i=2 'b': (0,0)<br/>+1"]
    P2 --> P3["i=3 'b': (-1,1)<br/>+0"]
    P3 --> P4["i=4 'a': (0,0)<br/>+2"]
    P4 --> R(["Tổng = 3"])
```

Ba chuỗi đẹp là `"ab"`, `"ba"` và `"abba"`.

### Các bước giải

1. Tìm `d` nhỏ nhất với `d·d mod k == 0`; đặt `step = 2d`.
2. Khởi tạo bảng băm với khóa `(0, 0)` đếm 1, `balance = 0`, đáp án 0.
3. Với mỗi vị trí `i` từ 1 tới `n`: cập nhật `balance`; khóa là `(balance, i mod step)`; cộng số lần đã gặp khóa này vào đáp án, rồi tăng số đếm của khóa.
4. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n + k): một lượt qua chuỗi và vòng tìm `d`.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- "Hai đại lượng bằng nhau trên đoạn" nghĩa là hiệu tiền tố bằng nhau: luôn nghĩ tới cân bằng `+1/-1`.
- Điều kiện chia hết trên độ dài đoạn chuyển thành đồng dư của chỉ số tiền tố.
- `v²` chia hết `k` không tương đương `v` chia hết `k`; phải dùng `d` với mũ ⌈e/2⌉.
- Đáp án có thể vượt 2³¹ (cỡ n²/4): dùng kiểu 64 bit trong C#.
- Khi khóa là cặp số, có thể ghép thành một số nguyên `(balance + n)·step + r` để băm nhanh hơn.

### Bài nâng cao gợi ý

- [974. Subarray Sums Divisible by K](18-mang-cong-don-va-cay-fenwick.md#p0974): đếm cặp tiền tố cùng số dư, nền tảng của bước 3.
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525): cân bằng `+1/-1` với bảng băm, bản đơn giản nhất.
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): khóa tiền tố là trạng thái chẵn lẻ của nguyên âm.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): mẫu "tiền tố + bảng băm" gốc.

### Bài liên quan (cùng tag)

- [2947. Count Beautiful Substrings I](#p2947) (Hash Table, Math, Number Theory, Prefix Sum, String)
- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Hash Table, Math, Number Theory, Prefix Sum)
- [3556. Sum of Largest Prime Substrings](#p3556) (Hash Table, Math, Number Theory, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Hash Table, Math, String)

---

## <a id="p2983"></a>2983. Palindrome Rearrangement Queries

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/palindrome-rearrangement-queries/) · [Lời giải 4 ngôn ngữ](../../hard/2983-palindrome-rearrangement-queries/)

### Bài toán hỏi gì

Chuỗi `s` có độ dài chẵn. Mỗi truy vấn cho một đoạn ở nửa đầu và một đoạn ở nửa sau; được tùy ý sắp xếp lại ký tự **bên trong** hai đoạn đó. Với từng truy vấn (độc lập nhau), hỏi có thể biến `s` thành chuỗi đối xứng (palindrome) không.

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, thử sắp xếp lại rồi kiểm tra: số hoán vị bùng nổ. Ngay cả cách đếm ký tự O(n) mỗi truy vấn cũng quá chậm khi có nhiều truy vấn.
- **Gấp đôi chuỗi:** palindrome nghĩa là `s[i] = s[n-1-i]`. Đặt `s1` = nửa đầu, `s2` = nửa sau **đảo ngược**. Khi đó `s` là palindrome ⇔ `s1 = s2` từng vị trí. Đoạn ở nửa sau `[c, d]` trở thành đoạn `B = [n-1-d, n-1-c]` trên `s2`; đoạn ở nửa đầu là `A = [a, b]` trên `s1`.
- **Câu hỏi 1: phần cố định có khớp chưa?** Mọi vị trí nằm ngoài `A ∪ B` không thể thay đổi, nên phải đã khớp. Dùng **tổng tiền tố số vị trí lệch** và bao hàm - loại trừ: lệch ngoài = tổng lệch - lệch(A) - lệch(B) + lệch(A ∩ B). Mỗi truy vấn O(1).
- **Câu hỏi 2: phần tự do có đủ chữ cái không?** So **tập đa phần tử** chữ cái bằng tiền tố đếm 26 chữ cái. Có bốn tình huống hình học:
  - **Rời nhau:** `s1[A]` phải có cùng bộ chữ cái với `s2[A]` (phần cố định đối diện), và `s2[B]` cùng bộ với `s1[B]`.
  - **A chứa B:** chỉ cần `s1[A]` và `s2[A]` cùng bộ chữ cái. Phần `s2` trong `A` nhưng ngoài `B` cố định; `s1[A]` đáp ứng nó trước, phần dư khớp với `s2[B]` vốn tự do.
  - **B chứa A:** đối xứng.
  - **Chồng một phần** (A bắt đầu trước): `s1[A]` phải trả trước các chữ cái cố định `s2[a .. đầu B - 1]`; `s2[B]` phải trả trước `s1[cuối A + 1 .. cuối B]`. Hai phần dư đều không âm và phải **bằng nhau**, vì chúng cùng lấp phần giao. Trường hợp B bắt đầu trước làm tương tự.

### Kiến thức cần có trước

- Kiểm tra palindrome bằng hai con trỏ ([125. Valid Palindrome](02-hai-con-tro.md#p0125)).
- Tổng tiền tố cho truy vấn đoạn ([303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303)).
- Đếm tần suất 26 chữ cái và so sánh hai bộ đếm.
- Bao hàm - loại trừ trên hai đoạn.

### Ý tưởng và sơ đồ

Gấp chuỗi `s = "abcabc"` (n = 6): `s1 = "abc"`, `s2 = đảo("abc") = "cba"`. Truy vấn `[1, 1, 3, 5]` cho `A = [1, 1]`, `B = [0, 2]`: B chứa A, và `s1`, `s2` trên `[0, 2]` cùng bộ chữ cái → đúng.

```mermaid
flowchart LR
    S["s = abc | abc"] --> S1["s1 = abc (nửa đầu)"]
    S --> S2["s2 = cba (nửa sau đảo ngược)"]
    S1 --> P["Palindrome ⇔ s1 = s2 từng vị trí"]
    S2 --> P
    P --> Q["Đoạn [3, 5] ở nửa sau ↦ B = [0, 2] trên s2"]
```

Cây quyết định cho một truy vấn:

```mermaid
flowchart TD
    A0["Đổi [c, d] thành B = [n-1-d, n-1-c]"] --> Q1{"Còn vị trí lệch ngoài A ∪ B?"}
    Q1 -- "Có" --> F(["false"])
    Q1 -- "Không" --> Q2{"A và B quan hệ thế nào?"}
    Q2 -- "Rời nhau" --> R1["cnt1(A) = cnt2(A) và cnt1(B) = cnt2(B)"]
    Q2 -- "A chứa B" --> R2["cnt1(A) = cnt2(A)"]
    Q2 -- "B chứa A" --> R3["cnt1(B) = cnt2(B)"]
    Q2 -- "Chồng một phần" --> R4["Hai phần dư không âm<br/>và bằng nhau"]
```

### Các bước giải

1. Dựng `pre1`, `pre2`: tiền tố đếm 26 chữ cái của `s1` và `s2`; `mis`: tiền tố số vị trí `s1[i] ≠ s2[i]`.
2. Với mỗi truy vấn, đổi đoạn thứ hai sang tọa độ của `s2`.
3. Kiểm tra lệch ngoài hợp hai đoạn bằng bao hàm - loại trừ.
4. Phân loại quan hệ hai đoạn và so bộ đếm như trên.

### Độ phức tạp

- **Thời gian:** O(26 · (n + q)): dựng tiền tố một lần, mỗi truy vấn vài phép trừ 26 phần tử.
- **Bộ nhớ:** O(26 · n) cho hai bảng tiền tố.

### Sau bài này bạn nên biết

- **Gấp chuỗi** biến điều kiện palindrome thành so sánh hai chuỗi từng vị trí; rất hữu ích cho bài truy vấn.
- Bài nhiều truy vấn đoạn: tiền tố cho đếm, bao hàm - loại trừ cho hợp hai đoạn.
- Phân tích trường hợp hình học (rời, chứa, chồng một phần) phải đầy đủ; nên kiểm chứng bằng vét cạn trên chuỗi ngắn, như bộ test của bài này đã làm.

### Bài nâng cao gợi ý

- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177): truy vấn palindrome trên đoạn với tiền tố đếm chữ cái.
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409): điều kiện đếm chữ cái để ghép thành palindrome.
- [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303): nền tảng tổng tiền tố cho truy vấn đoạn.

### Bài liên quan (cùng tag)

- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Array, Hash Table, Prefix Sum, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](#p0336) (Array, Hash Table, String)
- [500. Keyboard Row](01-mang-va-bang-bam.md#p0500) (Array, Hash Table, String)

---

## <a id="p3006"></a>3006. Find Beautiful Indices in the Given Array I

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Binary Search, Rolling Hash, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-i/) · [Lời giải 4 ngôn ngữ](../../medium/3006-find-beautiful-indices-in-the-given-array-i/)

### Bài toán hỏi gì

Cho chuỗi `s`, hai mẫu `a`, `b` và số `k`. Liệt kê theo thứ tự tăng mọi vị trí `i` mà `a` bắt đầu tại `i`, đồng thời có một vị trí `j` nơi `b` bắt đầu với `|i - j| ≤ k`.

### Cách nghĩ

- **Ngây thơ:** với mỗi `i` khớp `a`, quét mọi `j` trong `[i - k, i + k]` và so sánh `b` tại đó. Chi phí O(n · k · |b|), dễ vượt giới hạn khi `k` lớn.
- **Tách bài thành hai việc độc lập:**
  1. Tìm **mọi** vị trí khớp của `a` và của `b` trong `s`.
  2. Với mỗi vị trí của `a`, hỏi: *có vị trí nào của `b` trong khoảng `[i - k, i + k]` không?*
- Việc 1: ở phiên bản này mẫu ngắn nên so sánh trực tiếp cũng qua, nhưng **KMP** cho O(|s| + |mẫu|) và dùng lại được cho phiên bản khó [3008. Find Beautiful Indices in the Given Array II](#p3008).
- Việc 2: hai danh sách vị trí đều **đã sắp xếp**. Khi `i` tăng, cận trái `i - k` cũng tăng, nên một vị trí `b` đã "quá xa bên trái" thì mãi mãi quá xa. Đó là tín hiệu của **hai con trỏ**: con trỏ vào danh sách `b` chỉ tiến, không lùi.
- Sau khi bỏ các `b` nhỏ hơn `i - k`, chỉ cần kiểm tra `b` gần nhất còn lại có `≤ i + k` không.

### Kiến thức cần có trước

- Tìm chuỗi con, đặc biệt KMP với bảng `fail` (xem [28. Find the Index of the First Occurrence in a String](#p0028)).
- Kỹ thuật hai con trỏ trên hai danh sách đã sắp xếp.

### Ý tưởng và sơ đồ

Ví dụ `s = "isawsquirrelnearmysquirrelhouseohmy"`, `a = "my"`, `b = "squirrel"`, `k = 15`:

```mermaid
flowchart LR
    S["s"] --> A["Vị trí của a: [16, 33]"]
    S --> B["Vị trí của b: [4, 18]"]
    A --> I1["i = 16: b gần nhất ≥ 1 là 4<br/>4 ≤ 31: đẹp"]
    A --> I2["i = 33: bỏ 4 (nhỏ hơn 18)<br/>còn 18 ≤ 48: đẹp"]
    I1 --> R(["[16, 33]"])
    I2 --> R
```

Con trỏ `p` chỉ đi tới:

```mermaid
flowchart TD
    X["Lấy i tiếp theo trong danh sách a"] --> W{"B[p] nhỏ hơn i - k?"}
    W -- "Có" --> INC["p++"] --> W
    W -- "Không" --> Q{"Còn B[p] và B[p] ≤ i + k?"}
    Q -- "Có" --> ADD["Thêm i vào kết quả"] --> X
    Q -- "Không" --> X
```

### Các bước giải

1. Dựng bảng `fail` của mẫu, quét `s` để lấy mọi vị trí bắt đầu khớp; làm cho `a` và `b`.
2. Đặt `p = 0`. Với mỗi vị trí `i` của `a` (tăng dần), tăng `p` khi `B[p] < i - k`.
3. Nếu `p` còn trong danh sách và `B[p] ≤ i + k`, thêm `i`.

### Độ phức tạp

- **Thời gian:** O(|s| + |a| + |b|): KMP tuyến tính, hai con trỏ mỗi con đi một lượt.
- **Bộ nhớ:** O(|s|) cho hai danh sách vị trí.

### Sau bài này bạn nên biết

- Bài "tìm vị trí thỏa điều kiện gần nhau" thường tách được thành *tìm vị trí* rồi *ghép vị trí*.
- Hai danh sách đã sắp xếp + cửa sổ khoảng cách ⇒ hai con trỏ (hoặc tìm kiếm nhị phân, O(log) mỗi truy vấn).
- KMP: khi khớp xong cả mẫu, đặt `j = fail[j - 1]` để bắt được các lần khớp **chồng lên nhau** (ví dụ `"aa"` trong `"aaaa"`).
- `a` và `b` có thể giống nhau, khi đó mọi vị trí của `a` đều đẹp với chính nó (`j = i`).

### Bài nâng cao gợi ý

- [3008. Find Beautiful Indices in the Given Array II](#p3008): cùng bài với chuỗi và mẫu dài hơn nhiều, bắt buộc so khớp tuyến tính.
- [28. Find the Index of the First Occurrence in a String](#p0028): bài nhập môn để luyện KMP.
- [1392. Longest Happy Prefix](#p1392): chính là bảng `fail` của KMP.
- [214. Shortest Palindrome](#p0214): dùng KMP trên chuỗi ghép để tìm tiền tố đối xứng dài nhất.

### Bài liên quan (cùng tag)

- [3008. Find Beautiful Indices in the Given Array II](#p3008) (Binary Search, Boyer–Moore String-Search Algorithm, Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Two Pointers, Z Algorithm)
- [2223. Sum of Scores of Built Strings](#p2223) (Binary Search, Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [28. Find the Index of the First Occurrence in a String](#p0028) (Boyer–Moore String-Search Algorithm, Knuth–Morris–Pratt Algorithm, String, String Matching, Two Pointers, Z Algorithm)
- [214. Shortest Palindrome](#p0214) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [1044. Longest Duplicate Substring](#p1044) (Binary Search, Boyer–Moore String-Search Algorithm, Hash Function, Rolling Hash, String, Z Algorithm)
- [1392. Longest Happy Prefix](#p1392) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)

---

## <a id="p3008"></a>3008. Find Beautiful Indices in the Given Array II

**Độ khó:** Khó · **Tag:** Two Pointers, String, Binary Search, Rolling Hash, String Matching, Hash Function, Z Algorithm, Knuth–Morris–Pratt Algorithm, Boyer–Moore String-Search Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3008-find-beautiful-indices-in-the-given-array-ii/)

### Bài toán hỏi gì

Giống [3006. Find Beautiful Indices in the Given Array I](#p3006): tìm mọi vị trí `i` nơi mẫu `a` bắt đầu trong `s` mà trong khoảng cách `k` có một vị trí bắt đầu của mẫu `b`. Khác biệt là chuỗi và cả hai mẫu đều có thể rất dài.

### Cách nghĩ

- **Ngây thơ:** so sánh mẫu tại mọi vị trí tốn O(|s| · |mẫu|). Khi mẫu dài tới hàng trăm nghìn ký tự, con số này lên tới cỡ 10^11, không thể chạy. Hàm `find`/`indexOf` lặp lại cũng có trường hợp xấu tương tự.
- **Điểm nghẽn là so khớp chuỗi**, không phải phần ghép cặp. Phần ghép cặp với hai con trỏ vốn đã tuyến tính.
- **Vì sao KMP tuyến tính?** Khi sai khớp sau khi đã khớp `j` ký tự, ta không lùi con trỏ trên `s`. Ta biết `j` ký tự vừa đọc chính là tiền tố của mẫu, nên chỉ cần nhảy `j` về độ dài **biên dài nhất** (vừa là tiền tố vừa là hậu tố) của tiền tố đó, lưu trong `fail[j - 1]`. Con trỏ trên `s` chỉ tiến, `j` chỉ giảm bao nhiêu lần thì trước đó đã tăng bấy nhiêu lần, nên tổng là O(|s|).
- Các lựa chọn tương đương: thuật toán Z trên chuỗi `mẫu + '#' + s`, hoặc băm lăn (rolling hash) nhưng phải lo va chạm. KMP chắc chắn và đơn giản.
- Sau khi có hai danh sách vị trí đã sắp xếp, dùng lại đúng lập luận hai con trỏ: con trỏ vào danh sách `b` chỉ tiến khi `B[p] < i - k`.

### Kiến thức cần có trước

- Bài [3006. Find Beautiful Indices in the Given Array I](#p3006) và kỹ thuật hai con trỏ.
- KMP: bảng `fail`, biên (border) của chuỗi; luyện ở [28. Find the Index of the First Occurrence in a String](#p0028).
- Phân tích khấu hao (amortized) để thấy vòng `while` bên trong không làm thuật toán thành bậc hai.

### Ý tưởng và sơ đồ

Bảng `fail` cho mẫu `"abab"`: `[0, 0, 1, 2]`. Khi quét `s = "ababab"`:

```mermaid
flowchart LR
    A["i=0..3: khớp đủ 'abab'<br/>ghi vị trí 0"] --> B["j = fail[3] = 2<br/>giữ lại 'ab' đã khớp"]
    B --> C["i=4,5: khớp tiếp 'ab'<br/>j = 4, ghi vị trí 2"]
    C --> R(["Vị trí: [0, 2]<br/>bắt được lần khớp chồng nhau"])
```

Trạng thái của KMP tại mỗi ký tự:

```mermaid
stateDiagram-v2
    [*] --> Doc: đọc ký tự s[i]
    Doc --> Lui: s[i] khác mẫu[j] và j > 0
    Lui --> Doc: j = fail[j-1]
    Doc --> Tang: s[i] bằng mẫu[j]
    Tang --> Ghi: j bằng độ dài mẫu
    Ghi --> Doc: ghi i-m+1, j = fail[j-1]
    Tang --> Doc: chưa đủ, sang ký tự sau
```

### Các bước giải

1. Dựng bảng `fail` cho `a` và cho `b`.
2. Quét `s` bằng KMP để lấy danh sách vị trí `A` và `B` (tự động tăng dần).
3. Hai con trỏ: với mỗi `i` trong `A`, bỏ qua `B[p] < i - k`; nếu `B[p] ≤ i + k` thì `i` là vị trí đẹp.

### Độ phức tạp

- **Thời gian:** O(|s| + |a| + |b|).
- **Bộ nhớ:** O(|s| + |a| + |b|) cho bảng `fail` và danh sách vị trí.

### Sau bài này bạn nên biết

- Khi phiên bản "II" chỉ khác giới hạn, hãy tìm xem bước nào của lời giải cũ thành điểm nghẽn; ở đây là so khớp chuỗi.
- Không tin vào `indexOf`/`find` lặp lại cho mẫu dài: trường hợp xấu là bậc hai.
- KMP, Z-function và rolling hash là ba công cụ chính cho so khớp tuyến tính; KMP không có rủi ro va chạm.
- Phân tích khấu hao: một vòng `while` lồng trong `for` vẫn có thể là tuyến tính nếu biến bị giảm luôn được "trả" bằng các lần tăng trước đó.

### Bài nâng cao gợi ý

- [214. Shortest Palindrome](#p0214): KMP trên chuỗi ghép `s + '#' + đảo(s)`.
- [1392. Longest Happy Prefix](#p1392): tính đúng giá trị cuối của bảng `fail`.
- [459. Repeated Substring Pattern](#p0459): dùng biên dài nhất để phát hiện chuỗi lặp.
- [686. Repeated String Match](#p0686): so khớp mẫu trên chuỗi lặp lại.

### Bài liên quan (cùng tag)

- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Binary Search, Boyer–Moore String-Search Algorithm, Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Two Pointers, Z Algorithm)
- [2223. Sum of Scores of Built Strings](#p2223) (Binary Search, Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [28. Find the Index of the First Occurrence in a String](#p0028) (Boyer–Moore String-Search Algorithm, Knuth–Morris–Pratt Algorithm, String, String Matching, Two Pointers, Z Algorithm)
- [214. Shortest Palindrome](#p0214) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)
- [1044. Longest Duplicate Substring](#p1044) (Binary Search, Boyer–Moore String-Search Algorithm, Hash Function, Rolling Hash, String, Z Algorithm)
- [1392. Longest Happy Prefix](#p1392) (Hash Function, Knuth–Morris–Pratt Algorithm, Rolling Hash, String, String Matching, Z Algorithm)

---

## <a id="p3029"></a>3029. Minimum Time to Revert Word to Initial State I

**Độ khó:** Trung bình · **Tag:** String, Rolling Hash, String Matching, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-i/) · [Lời giải 4 ngôn ngữ](../../medium/3029-minimum-time-to-revert-word-to-initial-state-i/)

### Bài toán hỏi gì

Mỗi giây, `k` ký tự đầu của một từ bị xóa và ta được thêm vào cuối `k` ký tự tùy ý. Tìm số giây dương nhỏ nhất để từ có thể trở lại đúng như ban đầu. Ở bản này từ dài tối đa 50.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn ký tự để thêm vào: không gian khổng lồ. Nhưng thực ra ta không cần "chọn" gì cả.
- **Câu hỏi đúng:** sau `t` giây, phần nào của từ ban đầu **còn sót lại**? Chính là hậu tố `word[t*k:]`, nay đã trượt lên đầu. Mọi ký tự phía sau nó đều do ta tự chọn, nên luôn có thể chọn cho khớp.
- Vậy tại thời điểm `t`, khôi phục được khi và chỉ khi:
  - `t * k ≥ n`: không còn ký tự gốc nào, ta tự viết lại cả từ; hoặc
  - `word[t*k:]` là **tiền tố** của `word`: phần còn sót đã đúng vị trí, chỉ cần thêm phần đuôi thiếu.
- Thử `t = 1, 2, ...` và dừng ở giá trị đầu tiên thỏa. Với `n ≤ 50`, so sánh trực tiếp là đủ.
- Điều kiện "hậu tố là tiền tố" chính là khái niệm **border** của chuỗi; bản lớn [3031. Minimum Time to Revert Word to Initial State II](#p3031) dùng hàm Z hoặc KMP để kiểm tra mọi vị trí trong O(n).

### Kiến thức cần có trước

- Cắt chuỗi và kiểm tra tiền tố (`startswith`).
- Khái niệm tiền tố, hậu tố, border ([1392. Longest Happy Prefix](#p1392)).

### Ý tưởng và sơ đồ

Ví dụ `word = "abacaba"`, `k = 3`:

```mermaid
flowchart TD
    A["t = 1: còn 'caba'<br/>'abacaba' bắt đầu bằng 'caba'? Không"] --> B["t = 2: còn 'a'<br/>'abacaba' bắt đầu bằng 'a'? Có"]
    B --> R(["Đáp án 2"])
```

Quy tắc tại mỗi thời điểm:

```mermaid
flowchart TD
    T["Thời điểm t"] --> Q1{"t * k ≥ n?"}
    Q1 -- "Có" --> OK(["Trả về t: tự viết lại cả từ"])
    Q1 -- "Không" --> Q2{"word[t*k:] là tiền tố của word?"}
    Q2 -- "Có" --> OK2(["Trả về t: thêm phần đuôi thiếu"])
    Q2 -- "Không" --> N["t = t + 1"] --> T
```

Với `k = 4` cùng từ đó: `t = 1` còn `"aba"`, là tiền tố của `"abacaba"`, nên đáp án 1.

### Các bước giải

1. `t = 1`.
2. Trong khi `t * k < n` và `word` không bắt đầu bằng `word[t*k:]`: tăng `t`.
3. Trả về `t`.

### Độ phức tạp

- **Thời gian:** O(n² / k): tối đa `n / k` lần thử, mỗi lần so sánh O(n).
- **Bộ nhớ:** O(n) cho chuỗi con.

### Sau bài này bạn nên biết

- Khi một phần dữ liệu "tự do", hãy tập trung vào phần **bị ràng buộc**: ở đây chỉ hậu tố còn sót mới quan trọng.
- "Hậu tố bắt đầu tại vị trí `p` là tiền tố của chuỗi" tương đương `Z[p] = n - p` trong hàm Z.
- Luôn có lời giải với `t = ceil(n / k)`, nên vòng lặp chắc chắn dừng.

### Bài nâng cao gợi ý

- [3031. Minimum Time to Revert Word to Initial State II](#p3031): cùng bài với từ dài tới 10^6, cần hàm Z hoặc băm lăn.
- [1392. Longest Happy Prefix](#p1392): tìm border dài nhất, nền tảng của KMP.
- [459. Repeated Substring Pattern](#p0459): lại là quan hệ giữa dịch chuyển chuỗi và tiền tố.
- [28. Find the Index of the First Occurrence in a String](#p0028): so khớp chuỗi, chỗ để học KMP và hàm Z.

### Bài liên quan (cùng tag)

- [214. Shortest Palindrome](#p0214) (Hash Function, Rolling Hash, String, String Matching)
- [1392. Longest Happy Prefix](#p1392) (Hash Function, Rolling Hash, String, String Matching)
- [2223. Sum of Scores of Built Strings](#p2223) (Hash Function, Rolling Hash, String, String Matching)
- [2430. Maximum Deletions on a String](10-quy-hoach-dong.md#p2430) (Hash Function, Rolling Hash, String, String Matching)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Hash Function, Rolling Hash, String, String Matching)
- [3008. Find Beautiful Indices in the Given Array II](#p3008) (Hash Function, Rolling Hash, String, String Matching)

---

## <a id="p3031"></a>3031. Minimum Time to Revert Word to Initial State II

**Độ khó:** Khó · **Tag:** String, Rolling Hash, String Matching, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3031-minimum-time-to-revert-word-to-initial-state-ii/)

### Bài toán hỏi gì

Mỗi giây, ta cắt bỏ `k` ký tự đầu của `word` rồi gắn thêm `k` ký tự tùy chọn vào cuối. Hỏi sau ít nhất bao nhiêu giây (lớn hơn 0) thì chuỗi có thể trở lại đúng như ban đầu.

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi cách chọn ký tự gắn thêm là vô vọng: số lựa chọn bùng nổ theo cấp số mũ.
- **Câu hỏi đúng:** sau `t` giây, phần nào của chuỗi là "của đề", phần nào là "của ta"? Phần đầu luôn là `word[t·k:]` (những ký tự gốc chưa bị cắt), còn toàn bộ phần sau là ký tự ta tự gắn, nên ta muốn gì cũng được.
- Vậy chuỗi có thể bằng `word` khi và chỉ khi **hậu tố `word[t·k:]` trùng với tiền tố cùng độ dài của `word`**. Phần còn lại ta cứ gắn đúng ký tự cần thiết.
- Nếu `t·k ≥ n` thì không còn ký tự gốc nào, ta tự viết lại toàn bộ: luôn được. Đây là cận trên `ceil(n / k)`.
- Bài I (n nhỏ) có thể so chuỗi trực tiếp. Bài II có `n` tới 10^6, so mỗi hậu tố mất O(n) sẽ thành O(n²/k). Câu hỏi "hậu tố bắt đầu tại `i` có phải tiền tố không?" chính là thứ **Z-function** trả lời trong O(1) sau khi dựng mảng O(n): `z[i] == n - i`.

### Kiến thức cần có trước

- Tiền tố, hậu tố của chuỗi.
- Z-function (mảng Z): `z[i]` là độ dài tiền tố chung dài nhất của `word` và `word[i:]`, dựng trong O(n) bằng "hộp Z" `[l, r)`.
- Hoặc thay thế: hàm tiền tố của KMP, hay rolling hash (đều trả lời được câu hỏi tiền tố = hậu tố).
- Bài khởi động về so khớp chuỗi: [28. Find the Index of the First Occurrence in a String](#p0028).

### Ý tưởng và sơ đồ

Ví dụ `word = "abacaba"`, `k = 3`, `n = 7`:

```mermaid
flowchart LR
    T1["t = 1: còn lại 'caba'<br/>z[3] = 0, khác 4"] --> T2["t = 2: còn lại 'a'<br/>z[6] = 1 = n - 6"]
    T2 --> R(["Trả về 2"])
```

Sau 2 giây chuỗi có dạng `a + 6 ký tự tự chọn`; ta chọn `"bacaba"` là xong.

Luồng kiểm tra:

```mermaid
flowchart TD
    A["Dựng mảng Z của word"] --> B["t = 1"]
    B --> Q1{"t·k nhỏ hơn n?"}
    Q1 -- "Không" --> C(["Trả về t: viết lại toàn bộ"])
    Q1 -- "Có" --> Q2{"z[t·k] == n - t·k?"}
    Q2 -- "Có" --> D(["Trả về t"])
    Q2 -- "Không" --> E["t = t + 1"] --> Q1
```

Vì sao chỉ cần kiểm tra các vị trí bội của `k`? Vì sau `t` giây đúng `t·k` ký tự đầu đã bị cắt, không hơn không kém; các vị trí khác không bao giờ trở thành đầu chuỗi.

### Các bước giải

1. Dựng mảng Z: duy trì đoạn `[l, r)` khớp với tiền tố xa nhất; với mỗi `i` khởi tạo `z[i]` từ `z[i - l]` nếu `i < r`, rồi mở rộng bằng so sánh trực tiếp.
2. Với `t = 1, 2, ...` khi `t·k < n`: nếu `z[t·k] == n - t·k` thì trả về `t`.
3. Nếu vòng lặp kết thúc, trả về `t` hiện tại (bằng `ceil(n / k)`).

### Độ phức tạp

- **Thời gian:** O(n): dựng mảng Z tuyến tính, sau đó tối đa `n / k` phép tra.
- **Bộ nhớ:** O(n) cho mảng Z.

### Sau bài này bạn nên biết

- Khi một phần của trạng thái "tự do" (ta chọn được), hãy tách nó ra và chỉ ràng buộc phần cố định. Bài toán mô phỏng phức tạp hóa ra chỉ là kiểm tra tiền tố = hậu tố.
- "Hậu tố tại `i` có là tiền tố không" ↔ `z[i] == n - i`. Đây là mẫu dùng Z-function rất phổ biến.
- Đừng quên trường hợp biên `t·k ≥ n`: đáp án không bao giờ vượt `ceil(n / k)`.
- Trong C#, phép nhân `t * k` có thể vượt `int` khi `k` lớn; ép sang `long` khi so sánh cho chắc.

### Bài nâng cao gợi ý

- [3029. Minimum Time to Revert Word to Initial State I](#p3029): cùng bài với ràng buộc nhỏ, luyện so sánh trực tiếp trước.
- [1392. Longest Happy Prefix](#p1392): tìm tiền tố dài nhất đồng thời là hậu tố, dùng KMP hoặc Z.
- [2223. Sum of Scores of Built Strings](#p2223): tổng toàn bộ mảng Z, bài Z-function thuần.
- [214. Shortest Palindrome](#p0214): ghép chuỗi với đảo ngược rồi dùng hàm tiền tố.

### Bài liên quan (cùng tag)

- [214. Shortest Palindrome](#p0214) (Hash Function, Rolling Hash, String, String Matching)
- [1392. Longest Happy Prefix](#p1392) (Hash Function, Rolling Hash, String, String Matching)
- [2223. Sum of Scores of Built Strings](#p2223) (Hash Function, Rolling Hash, String, String Matching)
- [2430. Maximum Deletions on a String](10-quy-hoach-dong.md#p2430) (Hash Function, Rolling Hash, String, String Matching)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Hash Function, Rolling Hash, String, String Matching)
- [3008. Find Beautiful Indices in the Given Array II](#p3008) (Hash Function, Rolling Hash, String, String Matching)

---

## <a id="p3034"></a>3034. Number of Subarrays That Match a Pattern I

**Độ khó:** Trung bình · **Tag:** Array, Rolling Hash, String Matching, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/) · [Lời giải 4 ngôn ngữ](../../medium/3034-number-of-subarrays-that-match-a-pattern-i/)

### Bài toán hỏi gì

`pattern` là một dãy các số `-1`, `0`, `1` mô tả từng bước "đi xuống", "đứng yên", "đi lên". Đếm số đoạn con liên tiếp của `nums` (dài hơn `pattern` một phần tử) mà các bước so sánh giữa hai phần tử kề nhau khớp đúng với `pattern`.

### Cách nghĩ

- Một đoạn con dài `m + 1` có `m` bước. Bước thứ `k` được mã hóa bằng dấu của `nums[s+k+1] - nums[s+k]`: `1` nếu tăng, `0` nếu bằng, `-1` nếu giảm.
- Bài I cho `n ≤ 100`: thử mọi vị trí bắt đầu, so `m` bước, dừng ngay khi gặp bước sai. O(n · m) là quá đủ.
- **Góc nhìn quan trọng cho bài sau:** nếu viết dấu của mọi bước thành một dãy `text` dài `n - 1`, thì "đoạn con khớp" chính là "`pattern` xuất hiện trong `text`". Đây là bài **tìm chuỗi con**, chỉ là bảng chữ cái có 3 ký tự. Bài II ([3036. Number of Subarrays That Match a Pattern II](#p3036)) dùng đúng góc nhìn này với KMP.

### Kiến thức cần có trước

- Hàm dấu (sign) của một hiệu.
- Kỹ thuật duyệt cửa sổ cố định độ dài và dừng sớm khi sai.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 4, 4, 1, 3, 5, 5, 3]`, `pattern = [1, 0, -1]`. Dãy dấu các bước:

```mermaid
flowchart LR
    A["1→4: 1"] --> B["4→4: 0"] --> C["4→1: -1"] --> D["1→3: 1"] --> E["3→5: 1"] --> F["5→5: 0"] --> G["5→3: -1"]
```

`pattern` khớp tại bước 0 (đoạn `[1, 4, 4, 1]`) và bước 4 (đoạn `[3, 5, 5, 3]`), đáp án 2.

Kiểm tra một vị trí bắt đầu `s`:

```mermaid
flowchart TD
    S["k = 0"] --> Q{"k nhỏ hơn m?"}
    Q -- "Không" --> OK(["Khớp: count++"])
    Q -- "Có" --> C{"sign(nums[s+k+1] - nums[s+k]) == pattern[k]?"}
    C -- "Có" --> N["k++"] --> Q
    C -- "Không" --> NO(["Không khớp, sang s + 1"])
```

### Các bước giải

1. Với mỗi `s` từ 0 tới `n - m - 1`:
2. So lần lượt `m` bước với `pattern`, dừng ở bước sai đầu tiên.
3. Nếu không có bước sai, tăng bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n · m), với ràng buộc nhỏ là tối đa khoảng 10^4 phép so.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Chuyển một dãy số thành dãy "ký hiệu" (dấu của hiệu) để đưa bài về so khớp chuỗi.
- Dừng sớm ở lần sai đầu tiên giúp brute force nhanh hơn trong thực tế.
- Cẩn thận biên: số vị trí bắt đầu là `n - m`, không phải `n - m + 1`, vì đoạn con dài `m + 1`.

### Bài nâng cao gợi ý

- [3036. Number of Subarrays That Match a Pattern II](#p3036): cùng đề nhưng `n` tới 10^6, cần KMP hoặc Z.
- [28. Find the Index of the First Occurrence in a String](#p0028): tìm chuỗi con, nơi học KMP.
- [686. Repeated String Match](#p0686): thêm một bài so khớp chuỗi con có biến tấu.

### Bài liên quan (cùng tag)

- [3036. Number of Subarrays That Match a Pattern II](#p3036) (Array, Hash Function, Rolling Hash, String Matching)
- [3042. Count Prefix and Suffix Pairs I](16-cay-tien-to-trie.md#p3042) (Array, Hash Function, Rolling Hash, String Matching)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Array, Hash Function, Rolling Hash, String Matching)
- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Array, Hash Function, Rolling Hash, String Matching)
- [3292. Minimum Number of Valid Strings to Form Target II](#p3292) (Array, Hash Function, Rolling Hash, String Matching)
- [3529. Count Cells in Overlapping Horizontal and Vertical Substrings](#p3529) (Array, Hash Function, Rolling Hash, String Matching)

---

## <a id="p3036"></a>3036. Number of Subarrays That Match a Pattern II

**Độ khó:** Khó · **Tag:** Array, Rolling Hash, String Matching, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3036-number-of-subarrays-that-match-a-pattern-ii/)

### Bài toán hỏi gì

Giống [3034. Number of Subarrays That Match a Pattern I](#p3034): đếm các đoạn con của `nums` có chuỗi bước tăng/bằng/giảm khớp `pattern`. Khác ở chỗ `nums` có thể dài tới 10^6 phần tử, nên không thể thử từng đoạn.

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí bắt đầu, so `m` bước: O(n · m), tới 10^12 phép so ở trường hợp xấu.
- **Đổi góc nhìn:** viết dấu của mỗi bước `sign(nums[i+1] - nums[i])` thành dãy `text` dài `n - 1`. Một đoạn con khớp ⇔ `pattern` xuất hiện trong `text` tại vị trí bắt đầu của đoạn. Bài toán thành **đếm số lần xuất hiện (cho phép chồng lấn) của một chuỗi trong chuỗi khác**.
- Đếm xuất hiện trong thời gian tuyến tính là việc của **KMP** (hoặc Z-function trên `pattern + # + text`, hoặc rolling hash). KMP còn có ưu điểm: đọc `text` từng ký tự một, nên không cần lưu dãy dấu, mỗi dấu tính ngay khi cần.
- Vì sao KMP không bỏ sót? Khi so sai, nó lùi trạng thái `j` về độ dài tiền tố-hậu tố dài nhất của phần đã khớp, nên mọi vị trí khớp tiềm năng vẫn được giữ. Khi khớp đủ `m`, lùi về `fail[m-1]` để bắt được cả lần xuất hiện chồng lấn.

### Kiến thức cần có trước

- Hàm tiền tố (failure function) của KMP và cách duyệt văn bản bằng nó.
- Bài tìm chuỗi con cơ bản: [28. Find the Index of the First Occurrence in a String](#p0028).
- Cách đưa dãy số về dãy ký hiệu (xem bài 3034).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 1, 2, 1, 2, 1]`, `pattern = [1, -1, 1]`. Dãy dấu là `1, -1, 1, -1, 1, -1`. `pattern` có `fail = [0, 0, 1]`.

```mermaid
flowchart LR
    A["i=0 c=1: j=1"] --> B["i=1 c=-1: j=2"] --> C["i=2 c=1: j=3 = m<br/>đếm 1, j = fail[2] = 1"]
    C --> D["i=3 c=-1: j=2"] --> E["i=4 c=1: j=3<br/>đếm 2, j = 1"] --> F["i=5 c=-1: j=2"]
    F --> R(["Kết quả 2"])
```

Hai lần khớp chồng lên nhau ở phần tử `nums[2..3]`; nhờ lùi về `fail[2] = 1` thay vì 0 mà lần thứ hai không bị bỏ sót.

Một bước của vòng KMP:

```mermaid
flowchart TD
    A["c = sign(nums[i+1] - nums[i])"] --> Q{"j lớn hơn 0 và c khác pattern[j]?"}
    Q -- "Có" --> F["j = fail[j-1]"] --> Q
    Q -- "Không" --> M{"c == pattern[j]?"}
    M -- "Có" --> I["j++"] --> FULL{"j == m?"}
    M -- "Không" --> NEXT(["sang i + 1"])
    FULL -- "Có" --> CNT["count++, j = fail[m-1]"] --> NEXT
    FULL -- "Không" --> NEXT
```

### Các bước giải

1. Dựng mảng `fail` cho `pattern`: `fail[i]` là độ dài tiền tố thật sự dài nhất của `pattern[0..i]` đồng thời là hậu tố.
2. Duyệt `i = 0..n-2`, tính dấu `c` của bước `i`, cập nhật trạng thái `j` như sơ đồ.
3. Mỗi lần `j == m`: tăng bộ đếm và đặt `j = fail[m-1]`.
4. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n + m): mỗi lần `j` lùi đều được "trả" bằng một lần `j` tăng trước đó.
- **Bộ nhớ:** O(m) cho mảng `fail`; dãy dấu không cần lưu.

### Sau bài này bạn nên biết

- KMP không chỉ dành cho chuỗi ký tự: bất kỳ dãy nào so sánh bằng nhau được đều dùng được.
- Biến đổi dữ liệu (ở đây là lấy dấu của hiệu) để lộ ra cấu trúc so khớp là kỹ năng quan trọng.
- Đếm xuất hiện chồng lấn: sau khi khớp đủ, lùi về `fail[m-1]`, đừng về 0.
- Khi tính dấu, dùng so sánh thay vì trừ nếu giá trị có thể tràn số (trong C# dùng `CompareTo`).

### Bài nâng cao gợi ý

- [1392. Longest Happy Prefix](#p1392): chính là mảng `fail` của cả chuỗi, hiểu sâu hàm tiền tố.
- [459. Repeated Substring Pattern](#p0459): dùng hàm tiền tố để phát hiện chu kỳ.
- [3008. Find Beautiful Indices in the Given Array II](#p3008): tìm mọi vị trí xuất hiện của hai mẫu bằng KMP rồi ghép bằng hai con trỏ.
- [214. Shortest Palindrome](#p0214): KMP trên chuỗi ghép với chuỗi đảo.

### Bài liên quan (cùng tag)

- [3034. Number of Subarrays That Match a Pattern I](#p3034) (Array, Hash Function, Rolling Hash, String Matching)
- [3042. Count Prefix and Suffix Pairs I](16-cay-tien-to-trie.md#p3042) (Array, Hash Function, Rolling Hash, String Matching)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Array, Hash Function, Rolling Hash, String Matching)
- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Array, Hash Function, Rolling Hash, String Matching)
- [3292. Minimum Number of Valid Strings to Form Target II](#p3292) (Array, Hash Function, Rolling Hash, String Matching)
- [3529. Count Cells in Overlapping Horizontal and Vertical Substrings](#p3529) (Array, Hash Function, Rolling Hash, String Matching)

---

## <a id="p3213"></a>3213. Construct String with Minimum Cost

**Độ khó:** Khó · **Tag:** Array, String, Dynamic Programming, Suffix Array · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-string-with-minimum-cost/) · [Lời giải 4 ngôn ngữ](../../hard/3213-construct-string-with-minimum-cost/)

### Bài toán hỏi gì

Bắt đầu từ chuỗi rỗng, mỗi lần được nối thêm một từ trong danh sách (mỗi từ có giá, dùng lại được nhiều lần), và phải thu được đúng chuỗi `target`. Tìm tổng giá nhỏ nhất, hoặc `-1` nếu không thể.

### Cách nghĩ

- **Khung quy hoạch động** khá rõ, giống [139. Word Break](10-quy-hoach-dong.md#p0139): `dp[i]` là giá rẻ nhất để dựng `target[:i]`, và
  `dp[i] = min(dp[i - len(w)] + cost(w))` trên mọi từ `w` **kết thúc đúng tại vị trí `i`** của `target`.
- **Cái khó là tìm các từ đó nhanh.** Thử mọi từ ở mọi vị trí: O(n · tổng độ dài), với n và tổng độ dài đều tới 5·10^4 là quá chậm.
- **Nhận xét giới hạn:** tổng độ dài các từ là `L`, nên số **độ dài khác nhau** không quá khoảng `sqrt(2L)` (khoảng 316). Tại mỗi vị trí, với mỗi độ dài chỉ có tối đa **một** đoạn kết thúc ở đó. Vậy mỗi vị trí chỉ có tối đa ~316 ứng viên.
- **Công cụ liệt kê đúng các từ kết thúc tại `i`:** automaton **Aho-Corasick**. Cho `target` chạy qua automaton; trạng thái tại `i` là tiền tố-của-từ dài nhất trùng với hậu tố của `target[:i]`. Đi theo **liên kết đầu ra** (output link: hậu tố gần nhất là một từ trọn vẹn) sẽ thăm đúng mọi từ kết thúc tại `i`, mỗi từ một lần, với độ sâu nút là độ dài từ.
- Các từ trùng nhau chỉ cần giữ giá rẻ nhất tại nút cuối.
- Cách khác phổ biến: băm cuộn (rolling hash), nhóm từ theo độ dài, tra bảng băm cho từng độ dài. Ý tưởng giống hệt (≤ sqrt độ dài khác nhau), nhưng phải lo va chạm băm và tràn số (đặc biệt trong JavaScript). Aho-Corasick cho kết quả tất định nên ở đây chọn cách này.

### Kiến thức cần có trước

- Quy hoạch động trên tiền tố chuỗi: [139. Word Break](10-quy-hoach-dong.md#p0139), [140. Word Break II](10-quy-hoach-dong.md#p0140).
- Cây tiền tố (trie): [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208).
- Hàm thất bại của KMP, nền tảng cho liên kết thất bại của Aho-Corasick: [28. Find the Index of the First Occurrence in a String](#p0028).
- Nhận xét "tổng độ dài L ⇒ chỉ O(sqrt L) độ dài khác nhau".

### Ý tưởng và sơ đồ

Toàn cảnh thuật toán:

```mermaid
flowchart TD
    W["Danh sách từ + giá"] --> T["Dựng trie<br/>nút cuối giữ giá rẻ nhất"]
    T --> B["BFS: liên kết thất bại,<br/>chuyển trạng thái đầy đủ,<br/>liên kết đầu ra"]
    B --> S["Chạy target qua automaton"]
    S --> C["Tại vị trí i: đi chuỗi liên kết đầu ra"]
    C --> D["dp[i] = min(dp[i - depth(v)] + cost(v))"]
    D --> R(["dp[n] hoặc -1"])
```

Ví dụ `target = "abcdef"`, các từ `abdef(100), abc(1), d(1), def(10), ef(5)`. Những từ kết thúc tại từng vị trí, và giá trị `dp`:

```mermaid
flowchart LR
    P0["dp[0] = 0"] --> P3["i=3: 'abc'<br/>dp[3] = 0 + 1 = 1"]
    P3 --> P4["i=4: 'd'<br/>dp[4] = 1 + 1 = 2"]
    P4 --> P6["i=6: 'def' từ dp[3]: 11<br/>'ef' từ dp[4]: 7"]
    P6 --> R(["dp[6] = 7"])
```

Tại `i = 6`, trạng thái automaton là nút `"def"`; liên kết đầu ra dẫn tới `"ef"` (hậu tố là một từ). Từ `"abdef"` không khớp vì `target` không chứa nó. Đáp án 7.

Vì sao liên kết đầu ra đi qua mỗi độ dài nhiều nhất một lần? Mỗi bước theo liên kết làm hậu tố **ngắn đi**, và mọi nút trên chuỗi đều là hậu tố của `target[:i]`; hai từ cùng độ dài cùng là hậu tố thì trùng nhau.

### Các bước giải

1. Chèn từng từ vào trie; tại nút cuối, `cost[u] = min(cost[u], giá)`; lưu `depth` mỗi nút.
2. BFS từ gốc: với nút `u` và ký tự `c`, nếu thiếu con thì `goto[u][c] = goto[fail[u]][c]`, ngược lại `fail[con] = goto[fail[u]][c]`.
3. `out[u] = fail[u]` nếu `fail[u]` kết thúc một từ, ngược lại `out[u] = out[fail[u]]` (0 là "không có").
4. `dp[0] = 0`; với `i` từ 1 tới `n`: `state = goto[state][target[i-1]]`; bắt đầu từ `state` (nếu là từ) hoặc `out[state]`; với mỗi nút `v` trên chuỗi, thử `dp[i - depth[v]] + cost[v]`.
5. Trả về `dp[n]`, hoặc `-1` nếu vẫn vô cực.

### Độ phức tạp

- **Thời gian:** O(26 · L + n · sqrt(L)): dựng automaton tuyến tính theo tổng độ dài từ, mỗi vị trí của `target` đi tối đa O(sqrt L) liên kết.
- **Bộ nhớ:** O(26 · L + n) cho bảng chuyển trạng thái và mảng `dp`.

### Sau bài này bạn nên biết

- "Tổng độ dài bị chặn bởi L" ⇒ "số độ dài khác nhau ≤ sqrt(2L)": một nhận xét căn bậc hai rất hay gặp.
- Aho-Corasick = trie + liên kết thất bại kiểu KMP; liên kết đầu ra giúp liệt kê mọi mẫu kết thúc tại một vị trí mà không duyệt các nút không phải từ.
- Bảng chuyển trạng thái đầy đủ (`goto` cho mọi ký tự) giúp bước chạy trên `target` là O(1) mỗi ký tự.
- Gộp từ trùng lặp bằng cách giữ giá nhỏ nhất ở nút cuối.
- Băm cuộn là phương án thay thế nhanh để viết, nhưng cần cẩn thận va chạm và tràn số.

### Bài nâng cao gợi ý

- [1032. Stream of Characters](16-cay-tien-to-trie.md#p1032): nhận ký tự từng cái và hỏi có từ nào kết thúc tại đó, đúng bài toán mà liên kết đầu ra giải quyết.
- [3291. Minimum Number of Valid Strings to Form Target I](#p3291): dựng `target` từ các tiền tố của từ, số mảnh ít nhất.
- [3292. Minimum Number of Valid Strings to Form Target II](#p3292): phiên bản lớn hơn, cần hàm Z hoặc băm để đạt tuyến tính.
- [140. Word Break II](10-quy-hoach-dong.md#p0140): liệt kê mọi cách tách chuỗi thành các từ.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Dynamic Programming, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Dynamic Programming, String)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Array, Dynamic Programming, String)
- [474. Ones and Zeroes](10-quy-hoach-dong.md#p0474) (Array, Dynamic Programming, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Dynamic Programming, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, String)

---

## <a id="p3234"></a>3234. Count the Number of Substrings With Dominant Ones

**Độ khó:** Trung bình · **Tag:** String, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-substrings-with-dominant-ones/) · [Lời giải 4 ngôn ngữ](../../medium/3234-count-the-number-of-substrings-with-dominant-ones/)

### Bài toán hỏi gì

Một chuỗi con nhị phân được gọi là "trội" khi số chữ 1 của nó lớn hơn hoặc bằng **bình phương** số chữ 0 của nó. Đếm số chuỗi con trội.

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp đầu, cuối với số đếm tích luỹ: O(n^2) = 1.6 * 10^9 với `n = 4 * 10^4`, quá chậm.
- **Khai thác bình phương:** một chuỗi con trội có `z` số 0 thì có ít nhất `z^2` số 1, nên độ dài ít nhất `z^2 + z`. Vì độ dài không vượt `n`, ta có `z <= sqrt(n) ≈ 200`. Số 0 trong chuỗi con trội **rất ít**.
- Vậy thay vì duyệt điểm cuối, với mỗi điểm đầu `i` ta duyệt **số lượng số 0** `z = 0, 1, 2, ...` chỉ tới khoảng 200.
- **Cố định `i` và `z`:** các điểm cuối có đúng `z` số 0 tạo thành một đoạn liên tục: từ vị trí số 0 thứ `z` (tính từ `i`) đến ngay trước số 0 thứ `z + 1`. Trong đoạn này số chữ 1 bằng `độ dài - z` và tăng theo điểm cuối, nên điều kiện trội chỉ là một **chặn dưới** của điểm cuối: `cuối >= i + z^2 + z - 1`.
- Mỗi cặp `(i, z)` đóng góp kích thước giao của hai đoạn, tính O(1). Tổng O(n sqrt n) ≈ 8 * 10^6 phép tính.

### Kiến thức cần có trước

- Lưu vị trí các số 0 vào một mảng để nhảy nhanh tới số 0 thứ `k`.
- Đếm chuỗi con theo điểm đầu, như [1513. Number of Substrings With Only 1s](05-toan-va-bit.md#p1513).
- Tư duy "giới hạn nhỏ ẩn": một tham số bị chặn bởi căn bậc hai nhờ ràng buộc của đề.

### Ý tưởng và sơ đồ

Với điểm đầu `i`, các điểm cuối được chia theo số 0 đã gặp:

```mermaid
flowchart LR
    I["Điểm đầu i"] --> Z0["z = 0<br/>cuối thuộc [i, zero1 - 1]"]
    Z0 --> Z1["z = 1<br/>cuối thuộc [zero1, zero2 - 1]<br/>và cuối >= i + 1"]
    Z1 --> Z2["z = 2<br/>cuối thuộc [zero2, zero3 - 1]<br/>và cuối >= i + 5"]
    Z2 --> ZK["... dừng khi i + z^2 + z - 1 >= n<br/>hoặc hết số 0"]
```

Ở đây `zero1, zero2, ...` là các số 0 đầu tiên, thứ hai, ... tính từ vị trí `i`.

Ví dụ `s = "00011"`, điểm đầu `i = 2`: số 0 duy nhất từ `i` trở đi là chỉ số 2.

```mermaid
flowchart TD
    A["i = 2, z = 0<br/>đoạn cuối [2, 1] rỗng: +0"] --> B["z = 1<br/>cuối thuộc [2, 4], cần cuối >= 3<br/>+2 (chuỗi '01' và '011')"]
    B --> C["z = 2: hết số 0, dừng"]
```

Cộng tất cả điểm đầu: `i = 0` và `i = 1` không đóng góp gì, `i = 2` góp 2, `i = 3` góp 2 (`"1"`, `"11"`), `i = 4` góp 1. Tổng 5.

### Các bước giải

1. Lưu vị trí các số 0 vào mảng `zeros`; giữ con trỏ `idx` tới số 0 đầu tiên ở vị trí `>= i` (chỉ tiến về phía trước).
2. Với `z = 0`: cộng số điểm cuối từ `i` đến ngay trước `zeros[idx]` (hoặc `n - 1`).
3. Với `z >= 1`: điểm cuối thuộc `[zeros[idx+z-1], zeros[idx+z] - 1]` (hoặc tới `n - 1`) và phải `>= i + z^2 + z - 1`; cộng kích thước phần giao.
4. Dừng tăng `z` khi hết số 0 hoặc `i + z^2 + z - 1 >= n`.

### Độ phức tạp

- **Thời gian:** O(n sqrt(n)), vì mỗi điểm đầu thử tối đa khoảng `sqrt(n)` giá trị `z`.
- **Bộ nhớ:** O(n) cho mảng vị trí số 0.

### Sau bài này bạn nên biết

- Ràng buộc dạng `a >= b^2` ngầm cho biết `b <= sqrt(n)`; đó là chìa khoá để đổi biến cần duyệt.
- Khi cố định đầu và "số phần tử đặc biệt" bên trong, các điểm cuối hợp lệ thường là một đoạn liên tục, đếm được trong O(1).
- Đáp án tối đa khoảng `n(n+1)/2 ≈ 8 * 10^8`, vẫn vừa số nguyên 32 bit, nhưng tính `z * z` trong C# nên dùng `long` cho chắc.

### Bài nâng cao gợi ý

- [1513. Number of Substrings With Only 1s](05-toan-va-bit.md#p1513): trường hợp `z = 0` thuần tuý, đếm chuỗi con toàn 1.
- [1358. Number of Substrings Containing All Three Characters](03-cua-so-truot.md#p1358): đếm chuỗi con theo điểm đầu với điểm cuối nhỏ nhất hợp lệ.
- [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525): so sánh số 0 và số 1 trong đoạn con, nhưng với điều kiện tuyến tính dùng tổng tiền tố.

### Bài liên quan (cùng tag)

- [816. Ambiguous Coordinates](#p0816) (Enumeration, String)
- [906. Super Palindromes](05-toan-va-bit.md#p0906) (Enumeration, String)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Enumeration, String)
- [1625. Lexicographically Smallest String After Applying Operations](#p1625) (Enumeration, String)
- [1638. Count Substrings That Differ by One Character](#p1638) (Enumeration, String)
- [1849. Splitting a String Into Descending Consecutive Values](09-quay-lui.md#p1849) (Enumeration, String)

---

## <a id="p3291"></a>3291. Minimum Number of Valid Strings to Form Target I

**Độ khó:** Trung bình · **Tag:** Array, String, Binary Search, Dynamic Programming, Greedy, Trie, Segment Tree, Rolling Hash, String Matching, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-i/) · [Lời giải 4 ngôn ngữ](../../medium/3291-minimum-number-of-valid-strings-to-form-target-i/)

### Bài toán hỏi gì

Một xâu được gọi là hợp lệ nếu nó là tiền tố của ít nhất một từ trong danh sách. Hãy cắt `target` thành ít mảnh hợp lệ nhất, hoặc trả về `-1` nếu không cắt được.

### Cách nghĩ

- **Ngây thơ, quy hoạch động kiểu Word Break:** `dp[i]` là số mảnh ít nhất để ghép `target[0..i)`. Từ mỗi `i` thử mọi độ dài mảnh, kiểm tra có phải tiền tố của một từ không. Dùng trie thì đi từ `i` theo trie đến khi rơi khỏi trie, tổng chi phí O(n · độ dài từ dài nhất), có thể tới 2,5·10^7.
- **Quan sát 1, tiền tố đóng với phép rút ngắn:** nếu tiền tố dài `L` của một từ khớp với `target` tại vị trí `i`, thì mọi tiền tố ngắn hơn của cùng từ đó cũng khớp. Vậy từ `i` ta nhảy được tới **mọi** vị trí trong đoạn `i+1 .. i+reach[i]`, với `reach[i]` là tiền tố từ dài nhất bắt đầu tại `i`.
- **Quan sát 2, đây chính là Jump Game II:** bước nhảy có dạng một đoạn liên tục, nên số mảnh ít nhất tính được bằng tham lam theo "tầng": đi hết vùng có thể tới với `c` mảnh, vùng xa nhất tiếp theo là vùng của `c + 1` mảnh.
- **Tính `reach[i]` nhanh:** với mỗi từ, chạy hàm Z trên `word + "#" + target`. Giá trị Z tại vị trí `i` của `target` là độ dài tiền tố chung dài nhất của từ và `target[i..]`, đúng thứ ta cần. Lấy max qua mọi từ. Dấu `#` không xuất hiện trong chữ thường nên giá trị Z tự bị chặn bởi độ dài từ.

### Kiến thức cần có trước

- Hàm Z (Z-function) cho so khớp xâu tuyến tính; liên quan [28. Find the Index of the First Occurrence in a String](#p0028).
- Bài nhảy ít bước nhất: [45. Jump Game II](11-tham-lam.md#p0045).
- Quy hoạch động tách xâu: [139. Word Break](10-quy-hoach-dong.md#p0139).

### Ý tưởng và sơ đồ

Toàn bộ lời giải có hai pha:

```mermaid
flowchart LR
    W["Mỗi từ w"] --> Z["Hàm Z trên w + '#' + target"]
    Z --> R["reach[i] = max độ dài khớp tại i"]
    R --> G["Tham lam Jump Game II<br/>trên các đoạn [i+1, i+reach[i]]"]
    G --> A(["Số mảnh ít nhất hoặc -1"])
```

Ví dụ `words = ["abc", "aaaaa", "bcdef"]`, `target = "aabcdabc"`: `reach` bắt đầu bằng `[2, 3, 3, ...]`. Từ vị trí 0 tới được 1..2, từ đó tới được tới 5 (`"bcd"` của `"bcdef"` bắt đầu ở 2), rồi `"abc"` phủ phần cuối. Ba mảnh: `"aa" + "bcd" + "abc"`.

Vòng tham lam:

```mermaid
flowchart TD
    I["i chạy từ 0"] --> F["far = max(far, i + reach[i])"]
    F --> Q{"i == end?"}
    Q -- "Không" --> I
    Q -- "Có" --> K{"far <= i?"}
    K -- "Có" --> NO(["Trả về -1"])
    K -- "Không" --> C["count += 1, end = far"]
    C --> D{"end >= n?"}
    D -- "Có" --> OK(["Trả về count"])
    D -- "Không" --> I
```

### Các bước giải

1. Với mỗi từ, dựng `s = word + "#" + target`, tính mảng Z, cập nhật `reach[i] = max(reach[i], z[len(word) + 1 + i])`.
2. Duyệt `i` từ 0, duy trì `far` (xa nhất tới được) và `end` (biên của số mảnh hiện tại).
3. Khi `i == end`: nếu `far <= i` thì kẹt, trả `-1`; ngược lại tăng số mảnh và đặt `end = far`; dừng khi `end >= n`.
4. Trả về số mảnh.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ + số từ · n).
- **Bộ nhớ:** O(n + độ dài từ dài nhất).

### Sau bài này bạn nên biết

- Khi tập "bước đi hợp lệ" từ một vị trí là **một đoạn liên tục**, đừng quy hoạch động O(n²): dùng tham lam kiểu Jump Game II.
- Tính chất "tiền tố của tiền tố vẫn là tiền tố" biến một bài nhiều lựa chọn thành một con số duy nhất `reach[i]`.
- Hàm Z trên `mẫu + ký tự phân cách + văn bản` là cách nhanh để biết độ khớp tiền tố tại mọi vị trí.
- Với phiên bản này, trie + quy hoạch động cũng qua được; phiên bản II buộc phải tuyến tính hơn.

### Bài nâng cao gợi ý

- [3292. Minimum Number of Valid Strings to Form Target II](#p3292): cùng bài với dữ liệu lớn gấp mười, phải dùng so khớp tuyến tính.
- [1326. Minimum Number of Taps to Open to Water a Garden](11-tham-lam.md#p1326): phủ đoạn bằng ít khoảng nhất, cùng tham lam theo tầng.
- [1024. Video Stitching](11-tham-lam.md#p1024): ghép các đoạn phim ít nhất để phủ một khoảng thời gian.
- [45. Jump Game II](11-tham-lam.md#p0045): bài gốc của vòng tham lam ở đây.

### Bài liên quan (cùng tag)

- [3292. Minimum Number of Valid Strings to Form Target II](#p3292) (Array, Binary Search, Dynamic Programming, Greedy, Hash Function, Rolling Hash, Segment Tree, String, String Matching)
- [3042. Count Prefix and Suffix Pairs I](16-cay-tien-to-trie.md#p3042) (Array, Hash Function, Rolling Hash, String, String Matching, Trie)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Array, Hash Function, Rolling Hash, String, String Matching, Trie)
- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718) (Array, Binary Search, Dynamic Programming, Hash Function, Rolling Hash)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, String, Trie)
- [1147. Longest Chunked Palindrome Decomposition](#p1147) (Dynamic Programming, Greedy, Hash Function, Rolling Hash, String)

---

## <a id="p3292"></a>3292. Minimum Number of Valid Strings to Form Target II

**Độ khó:** Khó · **Tag:** Array, String, Binary Search, Dynamic Programming, Greedy, Segment Tree, Rolling Hash, String Matching, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3292-minimum-number-of-valid-strings-to-form-target-ii/)

### Bài toán hỏi gì

Giống phiên bản I: một mảnh hợp lệ là tiền tố của một từ nào đó trong danh sách, cần ghép `target` từ ít mảnh hợp lệ nhất (hoặc `-1`). Khác biệt là `target` dài tới 5·10^4 và từng từ cũng có thể rất dài.

### Cách nghĩ

- **Vì sao cách của bản I dễ hỏng:** quy hoạch động thử mọi độ dài mảnh là O(n²) = 2,5·10^9; đi trie từ mỗi vị trí cũng O(n · độ dài từ), quá chậm khi từ dài. Cần tránh "thử từng độ dài".
- **Chỉ cần một con số mỗi vị trí:** vì tiền tố ngắn hơn của một tiền tố khớp vẫn khớp, mọi thông tin hữu ích tại vị trí `i` gói gọn trong `reach[i]`, độ dài tiền tố từ dài nhất bắt đầu ở `i`. Từ `i` nhảy được tới bất kỳ đâu trong `i+1 .. i+reach[i]`.
- **Tính `reach` tuyến tính:** hàm Z trên `word + "#" + target` cho độ khớp tiền tố tại mọi vị trí trong thời gian `len(word) + n`. Lặp qua tối đa 100 từ, tổng khoảng 5·10^6 bước, chấp nhận được.
- **Số mảnh ít nhất:** bài toán trở thành nhảy ít bước nhất trên các đoạn, giải bằng tham lam theo tầng O(n) như [45. Jump Game II](11-tham-lam.md#p0045).
- Các lối khác cũng đúng: băm lăn + tìm kiếm nhị phân độ dài (vì "khớp" đơn điệu theo độ dài), hoặc Aho–Corasick với nhận xét "số mảnh ít nhất không giảm theo độ dài tiền tố". Hàm Z đơn giản và tất định nhất.

### Kiến thức cần có trước

- Hàm Z và lời giải bản I: [3291. Minimum Number of Valid Strings to Form Target I](#p3291).
- Tham lam nhảy theo tầng: [45. Jump Game II](11-tham-lam.md#p0045).
- Hiểu vì sao một ràng buộc "đơn điệu" cho phép thay tập lựa chọn bằng một giá trị biên.

### Ý tưởng và sơ đồ

Cách hàm Z cho `reach` khi `word = "ab"`, `target = "abaab"`:

```mermaid
flowchart LR
    S["s = 'ab#abaab'"] --> Z["Z tại phần target:<br/>2, 0, 1, 2, 0"]
    Z --> R["reach = [2, 0, 1, 2, 0]"]
    R --> J["Từ 0 tới 1..2<br/>từ 2 tới 3<br/>từ 3 tới 4..5"]
    J --> A(["3 mảnh: 'ab' + 'a' + 'ab'"])
```

So sánh chi phí các hướng tiếp cận:

```mermaid
flowchart TD
    Q{"Từ vị trí i<br/>cần biết gì?"} --> A["Mọi độ dài mảnh khớp<br/>DP O(n²): quá chậm"]
    Q --> B["Chỉ độ dài khớp dài nhất<br/>reach[i]"]
    B --> C["Hàm Z mỗi từ<br/>O(len(word) + n)"]
    C --> D["Tham lam theo tầng O(n)"]
```

### Các bước giải

1. Khởi tạo `reach` toàn 0.
2. Với mỗi từ: tính Z của `word + "#" + target`, cập nhật `reach[i]` bằng giá trị lớn hơn.
3. Tham lam: duy trì `far` và `end`; mỗi khi `i` chạm `end`, nếu `far <= i` trả `-1`, ngược lại tăng số mảnh và đặt `end = far`.
4. Khi `end >= n`, trả về số mảnh.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ + số từ · n).
- **Bộ nhớ:** O(n + độ dài từ dài nhất).

### Sau bài này bạn nên biết

- Bản "II" của một bài thường đòi bạn tìm **đại lượng tóm tắt** thay cho việc liệt kê lựa chọn. Ở đây là `reach[i]`.
- Hàm Z, KMP, băm lăn đều trả lời "độ khớp tiền tố tại mọi vị trí"; chọn cái bạn viết đúng nhanh nhất.
- Tham lam theo tầng chỉ đúng khi bước nhảy là đoạn liên tục; hãy chứng minh điều đó trước khi dùng.
- Đừng quên trường hợp kẹt: một vị trí không khớp chữ cái đầu của từ nào thì `reach` bằng 0.

### Bài nâng cao gợi ý

- [2223. Sum of Scores of Built Strings](#p2223): ứng dụng trực tiếp của hàm Z.
- [1326. Minimum Number of Taps to Open to Water a Garden](11-tham-lam.md#p1326): phủ đoạn bằng ít khoảng nhất, cùng vòng tham lam.
- [139. Word Break](10-quy-hoach-dong.md#p0139): bài tách xâu gốc, nơi quy hoạch động thử mọi độ dài là đủ.

### Bài liên quan (cùng tag)

- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Array, Binary Search, Dynamic Programming, Greedy, Hash Function, Rolling Hash, Segment Tree, String, String Matching)
- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718) (Array, Binary Search, Dynamic Programming, Hash Function, Rolling Hash)
- [1147. Longest Chunked Palindrome Decomposition](#p1147) (Dynamic Programming, Greedy, Hash Function, Rolling Hash, String)
- [2223. Sum of Scores of Built Strings](#p2223) (Binary Search, Hash Function, Rolling Hash, String, String Matching)
- [2430. Maximum Deletions on a String](10-quy-hoach-dong.md#p2430) (Dynamic Programming, Hash Function, Rolling Hash, String, String Matching)
- [3006. Find Beautiful Indices in the Given Array I](#p3006) (Binary Search, Hash Function, Rolling Hash, String, String Matching)

---

## <a id="p3303"></a>3303. Find the Occurrence of First Almost Equal Substring

**Độ khó:** Khó · **Tag:** String, String Matching, Knuth–Morris–Pratt Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/) · [Lời giải 4 ngôn ngữ](../../hard/3303-find-the-occurrence-of-first-almost-equal-substring/)

### Bài toán hỏi gì

Cho chuỗi `s` và chuỗi mẫu `pattern`. Tìm chỉ số nhỏ nhất mà đoạn con của `s` bắt đầu tại đó, dài bằng mẫu, khác mẫu **nhiều nhất một ký tự**. Không có đoạn nào như vậy thì trả về -1.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí bắt đầu, so từng ký tự với mẫu và đếm chỗ khác. Mất O(n · m), quá chậm khi cả hai chuỗi dài tới 10^5.
- **Đổi góc nhìn:** "khác nhiều nhất một ký tự" nghĩa là gì? Nếu chỗ sai đầu tiên nằm ở vị trí `p`, thì mọi thứ **sau** `p` phải khớp hoàn toàn. Tức là: phần khớp từ **bên trái** cộng phần khớp từ **bên phải** phải phủ ít nhất `m - 1` ký tự.
- Vậy với cửa sổ bắt đầu ở `i`, ta cần hai con số:
  - `pre(i)`: tiền tố chung dài nhất của `s[i..]` và `pattern`;
  - `suf(i)`: hậu tố chung dài nhất của `s[..i+m-1]` và `pattern`.
  Điều kiện là `pre(i) + suf(i) >= m - 1`.
- "Tiền tố chung dài nhất của mẫu với mọi hậu tố của văn bản" chính là việc của **hàm Z** (Z-function) trên chuỗi `pattern + ký tự phân cách + s`. Hậu tố chung thì làm y hệt trên **hai chuỗi đảo ngược**.
- Hai lần hàm Z, mỗi lần O(n + m), rồi kiểm từng cửa sổ trong O(1). Câu hỏi mở rộng của đề (cho phép k chỗ sai) sẽ không còn dùng mẹo này được, nhưng với đúng một chỗ sai thì ghép trái và phải là đủ.

### Kiến thức cần có trước

- Hàm Z: `z[i]` là độ dài tiền tố chung dài nhất của chuỗi và hậu tố bắt đầu tại `i`, tính trong O(n) nhờ "hộp Z" `[l, r)`.
- So khớp chuỗi cơ bản như [28. Find the Index of the First Occurrence in a String](#p0028), và ý tưởng nối mẫu với văn bản bằng một ký tự phân cách.
- Đảo chuỗi để biến bài toán hậu tố thành bài toán tiền tố.

### Ý tưởng và sơ đồ

Với `s = "abcdefg"`, `pattern = "bcdffg"` (m = 6), xét cửa sổ `i = 1` là `"bcdefg"`:

```mermaid
flowchart LR
    W["Cửa sổ i = 1<br/>bcdefg"] --> P["Khớp từ trái: b c d<br/>pre = 3"]
    W --> S["Khớp từ phải: g f<br/>suf = 2"]
    P --> C{"pre + suf = 5 >= m - 1 = 5 ?"}
    S --> C
    C -- "Đúng" --> R(["Trả về 1"])
```

Cửa sổ `i = 0` là `"abcdef"`: `pre = 0` (a khác b), `suf = 0` (f khác g), tổng 0 < 5 nên bỏ qua.

Cách lấy hai con số từ hai mảng Z:

```mermaid
flowchart TD
    A["z1 = Z(pattern + sep + s)"] --> B["pre(i) = z1[m + 1 + i]"]
    C["z2 = Z(rev(pattern) + sep + rev(s))"] --> D["Cửa sổ kết thúc ở i + m - 1<br/>bắt đầu trong rev(s) tại n - i - m"]
    D --> E["suf(i) = z2[m + 1 + n - i - m]"]
    B --> F{"pre + suf >= m - 1 ?"}
    E --> F
    F -- "Có" --> G(["Trả về i"])
    F -- "Không" --> H["Sang i + 1"]
```

Ký tự phân cách (không xuất hiện trong hai chuỗi) bảo đảm giá trị Z không vượt quá `m`.

### Các bước giải

1. Tính `z1` trên `pattern + sep + s`.
2. Tính `z2` trên `rev(pattern) + sep + rev(s)`.
3. Với `i = 0 .. n - m`: lấy `pre = z1[m + 1 + i]`, `suf = z2[m + 1 + (n - i - m)]`.
4. Gặp `i` đầu tiên có `pre + suf >= m - 1` thì trả về `i`; hết vòng lặp thì trả về -1.

### Độ phức tạp

- **Thời gian:** O(n + m), hai lần hàm Z và một lượt quét.
- **Bộ nhớ:** O(n + m) cho chuỗi nối và mảng Z.

### Sau bài này bạn nên biết

- Mẫu **"khớp trái + khớp phải"**: một chỗ sai duy nhất chia cửa sổ thành hai phần khớp hoàn toàn.
- Hàm Z (hoặc KMP) trên `pattern + sep + text` cho độ dài khớp tiền tố tại mọi vị trí cùng lúc; đảo chuỗi để có hậu tố.
- Cẩn thận chỉ số khi đổi vị trí từ chuỗi gốc sang chuỗi đảo: cửa sổ `[i, i+m-1]` bắt đầu tại `n - i - m` trong chuỗi đảo.
- Khi `pre = m` (khớp hoàn toàn) điều kiện cũng đúng, nên không cần xử lý riêng.

### Bài nâng cao gợi ý

- [1392. Longest Happy Prefix](#p1392): luyện hàm Z / hàm tiền tố trên chính một chuỗi.
- [214. Shortest Palindrome](#p0214): nối chuỗi với bản đảo của nó rồi dùng KMP hoặc Z.
- [3031. Minimum Time to Revert Word to Initial State II](#p3031): dùng hàm Z để kiểm nhanh hậu tố nào trùng tiền tố.
- [3036. Number of Subarrays That Match a Pattern II](#p3036): đưa bài toán mảng về so khớp chuỗi tuyến tính.

### Bài liên quan (cùng tag)

- [28. Find the Index of the First Occurrence in a String](#p0028) (Knuth–Morris–Pratt Algorithm, String, String Matching)
- [214. Shortest Palindrome](#p0214) (Knuth–Morris–Pratt Algorithm, String, String Matching)
- [459. Repeated Substring Pattern](#p0459) (Knuth–Morris–Pratt Algorithm, String, String Matching)
- [686. Repeated String Match](#p0686) (Knuth–Morris–Pratt Algorithm, String, String Matching)
- [1392. Longest Happy Prefix](#p1392) (Knuth–Morris–Pratt Algorithm, String, String Matching)
- [2223. Sum of Scores of Built Strings](#p2223) (Knuth–Morris–Pratt Algorithm, String, String Matching)

---

## <a id="p3327"></a>3327. Check if DFS Strings Are Palindromes

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Tree, Depth-First Search, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-dfs-strings-are-palindromes/) · [Lời giải 4 ngôn ngữ](../../hard/3327-check-if-dfs-strings-are-palindromes/)

### Bài toán hỏi gì

Cho một cây có gốc 0, mỗi nút mang một chữ cái. Từ một nút, ta tạo chuỗi bằng cách duyệt hậu thứ tự: lần lượt đi vào các con theo chỉ số tăng dần, rồi ghi chữ của chính nút đó. Với **mỗi** nút, hỏi chuỗi tạo ra từ nút đó có phải palindrome không.

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, chạy DFS tạo chuỗi rồi kiểm tra palindrome. Mỗi lần tốn O(kích thước cây con), tổng O(n²) với cây dạng đường thẳng.
- **Quan sát 1, mọi chuỗi đều nằm sẵn trong một chuỗi lớn:** chạy hậu thứ tự **một lần** từ gốc. Chuỗi của nút `v` chính là một **đoạn liên tiếp** của chuỗi lớn này: bắt đầu từ chữ đầu tiên ghi được khi vào cây con `v`, kết thúc ở chữ của `v`. Vậy chỉ cần ghi `start[v]` và `end[v]`.
- Bài toán cây biến thành bài toán chuỗi: *với n đoạn `[start, end]` của một chuỗi, đoạn nào là palindrome?*
- **Quan sát 2, trả lời nhiều truy vấn palindrome:** thuật toán **Manacher** tính, cho mọi tâm, bán kính palindrome dài nhất quanh tâm đó trong O(n). Một đoạn là palindrome khi và chỉ khi palindrome dài nhất quanh **tâm của đoạn** dài ít nhất bằng đoạn.
- Cách khác là băm chuỗi xuôi và ngược (rolling hash); Manacher cho kết quả tất định, không lo đụng độ băm.

### Kiến thức cần có trước

- Duyệt cây hậu thứ tự và thứ tự Euler: cây con là một đoạn liên tiếp.
- Kiểm tra palindrome và ý tưởng mở rộng từ tâm, như [5. Longest Palindromic Substring](#p0005).
- Thuật toán Manacher (chèn `#` để gộp hai trường hợp độ dài chẵn và lẻ).

### Ý tưởng và sơ đồ

Cây của ví dụ đầu: `parent = [-1, 0, 0, 1, 1, 2]`, `s = "aababa"`.

```mermaid
flowchart TD
    N0["0: a"] --> N1["1: a"]
    N0 --> N2["2: b"]
    N1 --> N3["3: a"]
    N1 --> N4["4: b"]
    N2 --> N5["5: a"]
```

Hậu thứ tự từ gốc cho chuỗi lớn `"abaaba"` (3, 4, 1, 5, 2, 0). Mỗi cây con là một đoạn:

```mermaid
flowchart LR
    S["Chuỗi lớn: a b a a b a<br/>chỉ số 0..5"] --> C1["nút 1: đoạn [0, 2] = 'aba' → đúng"]
    S --> C2["nút 2: đoạn [3, 4] = 'ab' → sai"]
    S --> C0["nút 0: đoạn [0, 5] = 'abaaba' → đúng"]
    S --> C3["nút lá: đoạn 1 ký tự → luôn đúng"]
```

Kiểm tra bằng Manacher: trên chuỗi `t = #a#b#a#a#b#a#`, ký tự `s[i]` nằm ở `t[2i + 1]`, và đoạn `[l, r]` có tâm tại `t[l + r + 1]`. Đoạn là palindrome khi `rad[l + r + 1] ≥ r - l + 1`.

### Các bước giải

1. Lập danh sách con; duyệt `i` tăng dần nên các con tự động theo thứ tự tăng.
2. Duyệt hậu thứ tự bằng ngăn xếp `(nút, chỉ số con kế tiếp)`; khi vào nút ghi `start`, khi rời nút ghi chữ và `end`.
3. Chạy Manacher trên chuỗi đã chèn `#`, được mảng `rad`.
4. Với mỗi nút `v`, trả lời `rad[start[v] + end[v] + 1] ≥ end[v] - start[v] + 1`.

### Độ phức tạp

- **Thời gian:** O(n): một lần duyệt cây và một lần Manacher.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- **Làm phẳng cây:** thứ tự duyệt (tiền tự hoặc hậu tự) biến mỗi cây con thành một đoạn liên tiếp, đưa bài toán cây về bài toán mảng hoặc chuỗi.
- Manacher trả lời "đoạn `[l, r]` có phải palindrome không" trong O(1) sau O(n) tiền xử lý.
- Với cây sâu tới 10^5 tầng, phải duyệt bằng ngăn xếp tường minh thay cho đệ quy.

### Bài nâng cao gợi ý

- [5. Longest Palindromic Substring](#p0005): palindrome dài nhất, nơi Manacher thường được giới thiệu.
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647): đếm mọi chuỗi con palindrome, Manacher cho lời giải O(n).
- [214. Shortest Palindrome](#p0214): tiền tố palindrome dài nhất, giải bằng KMP hoặc băm.
- [3331. Find Subtree Sizes After Changes](14-do-thi-bfs-dfs.md#p3331): một bài cây khác cùng kỳ thi, cũng dựa trên duyệt DFS và chữ cái của nút.

### Bài liên quan (cùng tag)

- [1948. Delete Duplicate Folders in System](16-cay-tien-to-trie.md#p1948) (Array, Depth-First Search, Hash Function, Hash Table, String)
- [3331. Find Subtree Sizes After Changes](14-do-thi-bfs-dfs.md#p3331) (Array, Depth-First Search, Hash Table, String, Tree)
- [336. Palindrome Pairs](#p0336) (Array, Hash Function, Hash Table, String)
- [690. Employee Importance](14-do-thi-bfs-dfs.md#p0690) (Array, Depth-First Search, Hash Table, Tree)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Depth-First Search, Hash Table, String)
- [839. Similar String Groups](14-do-thi-bfs-dfs.md#p0839) (Array, Depth-First Search, Hash Table, String)

---

## <a id="p3388"></a>3388. Count Beautiful Splits in an Array

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/count-beautiful-splits-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/3388-count-beautiful-splits-in-an-array/)

### Bài toán hỏi gì

Đếm số cách cắt một mảng thành ba đoạn liên tiếp, đều khác rỗng, sao cho đoạn thứ nhất là tiền tố của đoạn thứ hai, hoặc đoạn thứ hai là tiền tố của đoạn thứ ba (thỏa một trong hai là đủ).

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp điểm cắt `(i, j)` (O(n²) cặp), mỗi cặp so sánh phần tử từng cái một (O(n)). Tổng O(n³), với n = 5000 là quá chậm.
- **Câu hỏi then chốt:** "đoạn A là tiền tố của đoạn B" nghĩa là gì nếu cả hai đều nằm trong cùng một mảng? Đoạn A bắt đầu ở vị trí `p`, đoạn B bắt đầu ở `q`; điều kiện là `len(A) <= len(B)` và **tiền tố chung dài nhất** của hai hậu tố `nums[p:]` và `nums[q:]` dài ít nhất `len(A)`.
- Vậy mọi phép so sánh quy về một đại lượng: `lcp(p, q)`. Nếu tra được `lcp` trong O(1), tổng chi phí chỉ còn O(n²).
- Với cắt tại `0 < i < j < n`:
  - đoạn 1 là tiền tố đoạn 2 ⇔ `j - i >= i` và `lcp(0, i) >= i`;
  - đoạn 2 là tiền tố đoạn 3 ⇔ `j - i <= n - j` và `lcp(i, j) >= j - i`.
- `lcp(0, i)` cho mọi `i` chính là **hàm Z** của mảng, tính trong O(n).
- `lcp(i, j)` có công thức quy hoạch động: nếu `nums[i] == nums[j]` thì `lcp(i, j) = lcp(i+1, j+1) + 1`, ngược lại bằng 0. Bảng đầy đủ là n² số (25 triệu), nhưng hàng `i` chỉ cần hàng `i+1`, nên giữ **hai hàng cuộn** là đủ.
- Dùng phép OR giữa hai điều kiện để một cách cắt thỏa cả hai chỉ được đếm một lần.

### Kiến thức cần có trước

- Hàm Z (Z-function) cho chuỗi/mảng.
- DP tiền tố chung dài nhất giữa hai hậu tố, giống bảng của [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143) nhưng chỉ đi chéo.
- Kỹ thuật cuộn hàng (rolling array) để giảm bộ nhớ DP.

### Ý tưởng và sơ đồ

Sự phụ thuộc trong bảng LCP: mỗi ô chỉ nhìn ô chéo dưới-phải, nên duyệt `i` từ lớn đến nhỏ:

```mermaid
flowchart LR
    A["lcp(i+1, j+1)<br/>hàng trước"] -- "nếu nums[i] == nums[j]: +1" --> B["lcp(i, j)<br/>hàng hiện tại"]
    C["nums[i] khác nums[j]"] --> Z["lcp(i, j) = 0"]
```

Ví dụ `nums = [1,1,2,1]` (n = 4). Các cách cắt `(i, j)`:

```mermaid
flowchart TD
    S["Các cặp cắt"] --> P1["(1,2): [1] [1] [2,1]<br/>đoạn 1 là tiền tố đoạn 2: có"]
    S --> P2["(1,3): [1] [1,2] [1]<br/>đoạn 1 là tiền tố đoạn 2: có"]
    S --> P3["(2,3): [1,1] [2] [1]<br/>đoạn 2 dài 1 nhưng đoạn 1 dài 2: không<br/>[2] với [1]: không"]
    P1 --> R(["Đếm được 2"])
    P2 --> R
    P3 --> R
```

Với `(1,2)`: `z[1] = lcp(0,1) = 1 >= 1` và `j - i = 1 >= 1`, nên thỏa điều kiện đầu.

### Các bước giải

1. Tính mảng Z: `z[i] = lcp(0, i)`.
2. Duyệt `i` từ `n-1` xuống `1`, dựng hàng `cur[j] = lcp(i, j)` cho `j > i` từ hàng trước `nxt`.
3. Với mỗi `j` từ `i+1` đến `n-1`, đặt `len = j - i`; đếm nếu `(z[i] >= i và len >= i)` hoặc `(len <= n - j và cur[j] >= len)`.
4. Đổi vai trò `cur`, `nxt` và tiếp tục.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi hàng O(n) để dựng và O(n) để đếm.
- **Bộ nhớ:** O(n): mảng Z và hai hàng cuộn.

### Sau bài này bạn nên biết

- Mọi câu hỏi "đoạn này có là tiền tố/bằng đoạn kia không" trong cùng một dãy đều quy về **LCP của hai hậu tố**.
- LCP với vị trí 0 là hàm Z; LCP giữa hai vị trí bất kỳ là DP chéo O(n²), hoặc mảng hậu tố + RMQ nếu cần nhanh hơn.
- Khi đếm "A hoặc B", kiểm tra cả hai trong cùng một vòng lặp với OR thay vì đếm riêng rồi cộng (tránh đếm trùng).
- Nhớ điều kiện độ dài: đoạn ngắn hơn mới có thể là tiền tố.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](#p0028): tìm mẫu trong chuỗi; luyện hàm Z hoặc KMP.
- [1392. Longest Happy Prefix](#p1392): tiền tố đồng thời là hậu tố, dùng hàm tiền tố hoặc Z.
- [2223. Sum of Scores of Built Strings](#p2223): tổng các giá trị Z, áp dụng trực tiếp hàm Z.
- [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143): luyện cách dựng và cuộn bảng DP hai chiều.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](10-quy-hoach-dong.md#p0064) (Array, Dynamic Programming)

---

## <a id="p3407"></a>3407. Substring Matching Pattern

**Độ khó:** Dễ · **Tag:** String, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/substring-matching-pattern/) · [Lời giải 4 ngôn ngữ](../../easy/3407-substring-matching-pattern/)

### Bài toán hỏi gì

Mẫu `p` chứa đúng một dấu `*`, có thể thay bằng chuỗi bất kỳ (kể cả rỗng). Hỏi có cách thay nào khiến `p` trở thành một chuỗi con liên tiếp của `s` không.

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí bắt đầu và mọi độ dài cho phần thay thế: O(n²) vị trí, mỗi lần so khớp thêm O(n). Không cần thiết.
- **Tách mẫu:** cắt `p` tại `*` được `left` và `right`. Yêu cầu trở thành: tìm một lần xuất hiện của `left` trong `s`, rồi một lần xuất hiện của `right` **bắt đầu sau khi `left` kết thúc**. Phần giữa chúng là thứ `*` đại diện.
- **Tham lam:** nên chọn lần xuất hiện nào của `left`? Lần **sớm nhất**, vì nó kết thúc sớm nhất, để lại phần đuôi dài nhất cho `right`. Mọi lựa chọn muộn hơn chỉ làm vùng tìm kiếm của `right` co lại.
- Vậy chỉ cần hai lần gọi hàm tìm chuỗi con có sẵn.

### Kiến thức cần có trước

- Hàm tìm chuỗi con: `find`/`indexOf`/`IndexOf`, kể cả tham số vị trí bắt đầu.
- Hành vi với chuỗi rỗng: tìm chuỗi rỗng luôn thành công tại vị trí bắt đầu.

### Ý tưởng và sơ đồ

Ví dụ `s = "leetcode"`, `p = "ee*e"`: `left = "ee"`, `right = "e"`.

```mermaid
flowchart LR
    A["Tìm 'ee' trong s<br/>sớm nhất tại 1"] --> B["Vùng còn lại bắt đầu từ 3<br/>'tcode'"]
    B --> C["Tìm 'e' từ vị trí 3<br/>thấy tại 7"]
    C --> R(["true: 'eetcode'"])
```

Luồng quyết định tổng quát:

```mermaid
flowchart TD
    S["Tách p thành left và right"] --> Q1{"left có trong s?"}
    Q1 -- "Không" --> F(["false"])
    Q1 -- "Có, sớm nhất tại i" --> Q2{"right có trong s<br/>từ vị trí i + len(left)?"}
    Q2 -- "Có" --> T(["true"])
    Q2 -- "Không" --> F
```

### Các bước giải

1. Tìm vị trí `*`, tách `left` và `right`.
2. `i = s.find(left)`; nếu `-1` thì trả về false.
3. Trả về `s.find(right, i + len(left)) != -1`.

### Độ phức tạp

- **Thời gian:** O(|s| · |p|) với hàm tìm kiếm có sẵn; dữ liệu rất nhỏ.
- **Bộ nhớ:** O(|p|) cho hai phần của mẫu.

### Sau bài này bạn nên biết

- Mẫu có ký tự đại diện "khớp mọi thứ" chia bài toán thành các **mảnh cố định phải xuất hiện theo thứ tự**.
- Khớp từng mảnh theo thứ tự bằng **lần xuất hiện sớm nhất** là tham lam đúng: nó không bao giờ làm mất khả năng khớp các mảnh sau.
- Chú ý chuỗi rỗng (dấu `*` ở đầu hoặc cuối mẫu): tìm chuỗi rỗng luôn thành công.

### Bài nâng cao gợi ý

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044): khớp toàn bộ chuỗi với mẫu có `*` và `?`, cần DP hoặc tham lam có quay lui.
- [28. Find the Index of the First Occurrence in a String](#p0028): tìm chuỗi con, nền tảng của bài này (có thể tự cài KMP).
- [392. Is Subsequence](02-hai-con-tro.md#p0392): kiểm tra dãy con bằng tham lam "khớp sớm nhất", cùng tinh thần.
- [1023. Camelcase Matching](02-hai-con-tro.md#p1023): khớp mẫu theo thứ tự với các ký tự chen giữa.

### Bài liên quan (cùng tag)

- [28. Find the Index of the First Occurrence in a String](#p0028) (String, String Matching)
- [214. Shortest Palindrome](#p0214) (String, String Matching)
- [459. Repeated Substring Pattern](#p0459) (String, String Matching)
- [686. Repeated String Match](#p0686) (String, String Matching)
- [796. Rotate String](#p0796) (String, String Matching)
- [1023. Camelcase Matching](02-hai-con-tro.md#p1023) (String, String Matching)

---

## <a id="p3442"></a>3442. Maximum Difference Between Even and Odd Frequency I

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/) · [Lời giải 4 ngôn ngữ](../../easy/3442-maximum-difference-between-even-and-odd-frequency-i/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường. Chọn một chữ có số lần xuất hiện **lẻ** và một chữ có số lần xuất hiện **chẵn** (khác 0), sao cho hiệu "tần suất lẻ trừ tần suất chẵn" lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp chữ (26 × 26), mỗi cặp kiểm tra tính chẵn lẻ: vẫn nhanh, nhưng có thể nghĩ gọn hơn.
- **Quan sát:** hai lựa chọn **độc lập** với nhau. Muốn hiệu `a - b` lớn nhất thì `a` lớn nhất có thể và `b` nhỏ nhất có thể.
- Vậy chỉ cần: tần suất lẻ lớn nhất và tần suất chẵn dương nhỏ nhất. Mọi thứ quy về một bảng đếm.
- Điểm dễ sai: chữ **không xuất hiện** có tần suất 0, là số chẵn, nhưng không được chọn. Vì vậy phải bỏ qua các ô bằng 0.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 ô.
- Tối ưu một hiệu `a - b` khi `a`, `b` chọn độc lập: max cái trước, min cái sau.

### Ý tưởng và sơ đồ

Ví dụ `s = "aaaaabbc"`: `a` xuất hiện 5 (lẻ), `b` 2 (chẵn), `c` 1 (lẻ).

```mermaid
flowchart LR
    S["Đếm: a=5, b=2, c=1"] --> O["Lẻ: 5, 1<br/>lớn nhất 5"]
    S --> E["Chẵn dương: 2<br/>nhỏ nhất 2"]
    O --> R(["5 - 2 = 3"])
    E --> R
```

Phân loại từng tần suất:

```mermaid
flowchart TD
    F["Tần suất v của một chữ"] --> Q0{"v = 0?"}
    Q0 -- "Có" --> SKIP["Bỏ qua: chữ không có mặt"]
    Q0 -- "Không" --> Q1{"v lẻ?"}
    Q1 -- "Có" --> MO["maxOdd = max(maxOdd, v)"]
    Q1 -- "Không" --> ME["minEven = min(minEven, v)"]
```

Đáp án có thể âm (ví dụ chỉ có tần suất lẻ 1 và tần suất chẵn 2), không cần xử lý gì đặc biệt.

### Các bước giải

1. Đếm số lần xuất hiện của 26 chữ cái.
2. Duyệt các tần suất dương: lẻ thì cập nhật `maxOdd`, chẵn thì cập nhật `minEven`.
3. Trả về `maxOdd - minEven`.

### Độ phức tạp

- **Thời gian:** O(n) để đếm, O(26) để duyệt bảng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi mục tiêu tách được thành các phần **độc lập**, hãy tối ưu từng phần riêng, khỏi phải duyệt tổ hợp.
- Phân biệt "tần suất 0" với "tần suất chẵn": chữ vắng mặt không phải là lựa chọn.
- Bài này là bước khởi động cho phần II, nơi điều kiện chẵn lẻ phải xét trên **mọi chuỗi con**.

### Bài nâng cao gợi ý

- [3445. Maximum Difference Between Even and Odd Frequency II](03-cua-so-truot.md#p3445): cùng câu hỏi nhưng trên chuỗi con dài ít nhất `k`, cần tổng tiền tố và trạng thái chẵn lẻ.
- [1394. Find Lucky Integer in an Array](01-mang-va-bang-bam.md#p1394): một bài đếm tần suất đơn giản khác.
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): luyện thao tác với bảng tần suất.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p3456"></a>3456. Find Special Substring of Length K

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/find-special-substring-of-length-k/) · [Lời giải 4 ngôn ngữ](../../easy/3456-find-special-substring-of-length-k/)

### Bài toán hỏi gì

Kiểm tra xem chuỗi `s` có một khối gồm đúng `k` ký tự giống nhau, mà ký tự ngay trước và ngay sau khối (nếu có) đều khác ký tự đó hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí bắt đầu, kiểm tra `k` ký tự và hai hàng xóm: O(n·k). Đủ nhanh với đề, nhưng có cách nhìn gọn hơn.
- **Đổi góc nhìn:** điều kiện "hai bên khác ký tự" có nghĩa là khối không thể kéo dài thêm. Một khối các ký tự giống nhau không kéo dài được chính là một **dãy chạy cực đại** (maximal run).
- Vậy câu hỏi trở thành: trong các dãy chạy cực đại của `s`, có dãy nào dài **đúng** `k` không? Một lượt quét chia chuỗi thành các dãy chạy là xong.
- Lưu ý: dãy chạy dài hơn `k` **không** tính, vì bất kỳ đoạn `k` ký tự nào bên trong nó cũng có hàng xóm cùng ký tự.

### Kiến thức cần có trước

- Duyệt chuỗi theo từng nhóm ký tự liên tiếp (run-length).
- Bài cùng kỹ thuật: [38. Count and Say](#p0038) (đếm và nói).

### Ý tưởng và sơ đồ

Ví dụ `s = "aaabaaa"`, `k = 3`:

```mermaid
flowchart LR
    A["Dãy 'aaa'<br/>độ dài 3"] --> B["Dãy 'b'<br/>độ dài 1"]
    B --> C["Dãy 'aaa'<br/>độ dài 3"]
    A -- "3 == k" --> R(["true"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    S["i = đầu dãy hiện tại"] --> M["Tăng j khi s[j] == s[i]"]
    M --> Q{"j - i == k ?"}
    Q -- "Có" --> T(["Trả về true"])
    Q -- "Không" --> N["i = j"]
    N --> E{"i < n ?"}
    E -- "Có" --> S
    E -- "Không" --> F(["Trả về false"])
```

### Các bước giải

1. Đặt `i = 0`.
2. Từ `i`, tăng `j` chừng nào `s[j] == s[i]`.
3. Nếu `j - i == k`, trả về `true`.
4. Gán `i = j`, lặp lại cho đến hết chuỗi; trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Điều kiện "hai bên khác" là dấu hiệu của **dãy chạy cực đại**; chia chuỗi thành các run thường đơn giản hóa bài.
- Phân biệt "có đoạn dài ít nhất k" với "có run dài đúng k".
- Mẫu hai con trỏ `i`, `j` nhảy theo nhóm dùng được cho rất nhiều bài nén chuỗi.

### Bài nâng cao gợi ý

- [1446. Consecutive Characters](#p1446): độ dài run dài nhất.
- [830. Positions of Large Groups](#p0830): liệt kê các run dài từ 3 trở lên.
- [443. String Compression](02-hai-con-tro.md#p0443): nén chuỗi theo run, làm tại chỗ.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p3474"></a>3474. Lexicographically Smallest Generated String

**Độ khó:** Khó · **Tag:** String, Greedy, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-generated-string/) · [Lời giải 4 ngôn ngữ](../../hard/3474-lexicographically-smallest-generated-string/)

### Bài toán hỏi gì

Cần dựng một chuỗi độ dài `n + m - 1`. Mỗi vị trí `i` của mẫu `str1` (gồm `T` và `F`) quy định cửa sổ độ dài `m` bắt đầu tại `i`: với `T` cửa sổ phải **trùng** `str2`, với `F` phải **khác** `str2`. Trả về chuỗi nhỏ nhất theo thứ tự từ điển, hoặc chuỗi rỗng nếu không thể.

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi là không tưởng (26 mũ độ dài). Quay lui từng ký tự cũng dễ bùng nổ vì ràng buộc `F` chỉ được kiểm khi cửa sổ đã đầy.
- **Phân loại ràng buộc:** ràng buộc `T` là **cứng**: nó viết thẳng `str2` vào chuỗi, không có lựa chọn nào. Nếu hai bản sao chồng nhau mà mâu thuẫn, kết luận ngay "không có đáp án".
- Các ô còn lại là **tự do**. Để chuỗi nhỏ nhất, ô tự do nên là `a`.
- Ràng buộc `F` là **mềm**: chỉ vi phạm khi cửa sổ vô tình bằng `str2`. Khi đó phải sửa một ô tự do trong cửa sổ. Sửa thế nào cho "thiệt hại" ít nhất về thứ tự từ điển?
  - Tăng **ít nhất**: `a → b` (ô tự do đang là `a`, và vì cửa sổ đang bằng `str2` nên ký tự tương ứng của `str2` là `a`; đổi thành `b` chắc chắn làm cửa sổ khác đi).
  - Tăng ở vị trí **xa nhất bên phải**: thay đổi càng về sau, chuỗi càng ít bị đẩy lớn lên.
- Quét các `F` từ trái sang phải và sửa ngay khi gặp. Ô `b` vừa đặt còn có thể "tiện tay" phá luôn các cửa sổ `F` phía sau. Nếu cửa sổ bằng `str2` mà không có ô tự do nào, không thể sửa: trả về rỗng.

### Kiến thức cần có trước

- So khớp chuỗi trên cửa sổ (xem [28. Find the Index of the First Occurrence in a String](#p0028)).
- Tư duy tham lam cho "chuỗi nhỏ nhất theo thứ tự từ điển": cố định càng nhỏ càng sớm, chỉ tăng khi buộc phải tăng và tăng càng muộn càng tốt.

### Ý tưởng và sơ đồ

Ví dụ `str1 = "TFTF"`, `str2 = "ab"`, độ dài chuỗi là 5:

```mermaid
flowchart TD
    S["Ban đầu: _ _ _ _ _"] --> T0["T tại 0: viết 'ab' → a b _ _ _"]
    T0 --> T2["T tại 2: viết 'ab' → a b a b _"]
    T2 --> FA["Ô tự do còn lại: vị trí 4 → 'a'<br/>a b a b a"]
    FA --> F1{"F tại 1: 'ba' == 'ab'?"}
    F1 -- "Không" --> F3{"F tại 3: 'ba' == 'ab'?"}
    F3 -- "Không" --> R(["Kết quả: ababa"])
```

Quy tắc sửa một cửa sổ `F` bị trùng:

```mermaid
flowchart TD
    W["Cửa sổ F tại i bằng str2"] --> Q{"Còn ô tự do trong [i, i+m-1]?"}
    Q -- "Không" --> E(["Trả về chuỗi rỗng"])
    Q -- "Có" --> P["Chọn ô tự do xa nhất bên phải"]
    P --> B["Đổi 'a' thành 'b'"]
    B --> N["Sang cửa sổ F tiếp theo"]
```

Với `str2 = "abc"` cùng mẫu `TFTF`, hai bản sao tại 0 và 2 đòi vị trí 2 vừa là `c` vừa là `a`: mâu thuẫn ngay ở bước ràng buộc cứng.

### Các bước giải

1. Với mỗi `T` tại `i`, chép `str2` vào `[i, i+m-1]`, đánh dấu cố định; gặp ô đã cố định khác ký tự thì trả về rỗng.
2. Gán `a` cho mọi ô chưa cố định.
3. Với mỗi `F` tại `i` (trái sang phải), nếu cửa sổ bằng `str2` thì đổi ô tự do xa nhất bên phải của nó thành `b`; không có ô tự do thì trả về rỗng.
4. Ghép mảng ký tự thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(n·m): mỗi chỉ số chép hoặc so sánh tối đa `m` ký tự.
- **Bộ nhớ:** O(n + m) cho chuỗi kết quả và mảng đánh dấu.

### Sau bài này bạn nên biết

- Tách ràng buộc **cứng** (chỉ có một cách thỏa) khỏi ràng buộc **mềm** (nhiều cách thỏa) và xử lý cứng trước.
- Mẫu tham lam cho thứ tự từ điển: giá trị nhỏ nhất mặc định, sửa bằng mức tăng nhỏ nhất ở vị trí muộn nhất.
- Một ô đã bị ràng buộc `T` cố định thì không được đụng tới khi sửa `F`.
- Có thể tăng tốc so sánh bằng Z-function hoặc băm, nhưng với `m` nhỏ thì so sánh trực tiếp là đủ.

### Bài nâng cao gợi ý

- [1663. Smallest String With A Given Numeric Value](11-tham-lam.md#p1663): tham lam dựng chuỗi nhỏ nhất, đẩy ký tự lớn về cuối.
- [2663. Lexicographically Smallest Beautiful String](11-tham-lam.md#p2663): sửa chuỗi sao cho tránh các mẫu cấm, tăng ở vị trí muộn nhất.
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316): một dạng tham lam khác cho thứ tự từ điển, dùng ngăn xếp.

### Bài liên quan (cùng tag)

- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Greedy, String, String Matching)
- [3292. Minimum Number of Valid Strings to Form Target II](#p3292) (Greedy, String, String Matching)
- [28. Find the Index of the First Occurrence in a String](#p0028) (String, String Matching)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [214. Shortest Palindrome](#p0214) (String, String Matching)

---

## <a id="p3498"></a>3498. Reverse Degree of a String

**Độ khó:** Dễ · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-degree-of-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/3498-reverse-degree-of-a-string/)

### Bài toán hỏi gì

Mỗi chữ cái được gán giá trị theo thứ tự **ngược** của bảng chữ cái (`a` = 26, `b` = 25, ..., `z` = 1). Nhân giá trị của mỗi ký tự với vị trí của nó trong chuỗi (đếm từ 1) rồi cộng tất cả lại.

### Cách nghĩ

- Đây là bài mô phỏng thuần túy: chỉ cần dịch đúng định nghĩa thành công thức.
- Giá trị ngược của ký tự `c` là `26 - (c - 'a')`: `a` cho `26 - 0 = 26`, `z` cho `26 - 25 = 1`.
- Vị trí đếm từ 1, nên với chỉ số `i` (đếm từ 0) phải nhân với `i + 1`. Đây là chỗ dễ sai một đơn vị nhất.
- Một vòng lặp duy nhất cộng dồn là đủ.

### Kiến thức cần có trước

- Chuyển ký tự thành số bằng mã ký tự (`ord` trong Python, `charCodeAt` trong JavaScript).
- Chỉ số bắt đầu từ 0 và vị trí bắt đầu từ 1.

### Ý tưởng và sơ đồ

Ví dụ `s = "abc"`:

```mermaid
flowchart LR
    A["'a': 26 × 1 = 26"] --> S["Tổng"]
    B["'b': 25 × 2 = 50"] --> S
    C["'c': 24 × 3 = 72"] --> S
    S --> R(["148"])
```

Với `"zaza"`: `1×1 + 26×2 + 1×3 + 26×4 = 160`.

### Các bước giải

1. Khởi tạo `total = 0`.
2. Với mỗi chỉ số `i`, cộng `(26 - (s[i] - 'a')) * (i + 1)`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Công thức "giá trị ngược" `26 - (c - 'a')` là mẫu quen thuộc khi đảo thứ tự bảng chữ cái.
- Luôn kiểm tra quy ước vị trí bắt đầu từ 0 hay 1.
- Với chuỗi rất dài, tổng có thể lớn; ở đây độ dài tối đa 1000 nên `int` là đủ.

### Bài nâng cao gợi ý

- [3110. Score of a String](01-mang-va-bang-bam.md#p3110): một phép tính điểm đơn giản khác trên mã ký tự.
- [1945. Sum of Digits of String After Convert](#p1945): chuyển chữ cái thành số rồi biến đổi tiếp.
- [1309. Decrypt String from Alphabet to Integer Mapping](#p1309): ánh xạ ngược giữa chữ cái và số.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Simulation, String)
- [67. Add Binary](#p0067) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Simulation, String)
- [415. Add Strings](#p0415) (Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Simulation, String)

---

## <a id="p3499"></a>3499. Maximize Active Section with Trade I

**Độ khó:** Trung bình · **Tag:** String, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-active-section-with-trade-i/) · [Lời giải 4 ngôn ngữ](../../medium/3499-maximize-active-section-with-trade-i/)

### Bài toán hỏi gì

Cho chuỗi nhị phân `s`, tưởng tượng có thêm một ký tự `'1'` ở mỗi đầu. Một lần "trao đổi" gồm hai bước: biến một khối `'1'` có `'0'` ở cả hai bên thành `'0'`, rồi biến một khối `'0'` có `'1'` ở cả hai bên thành `'1'`. Được làm tối đa một lần trao đổi; hỏi số ký tự `'1'` lớn nhất trong chuỗi gốc sau đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi khối `'1'` để xóa, rồi mọi khối `'0'` để lấp: O(n²) hoặc hơn, và chưa cho thấy cấu trúc.
- **Bước 1 thực chất làm gì?** Một khối `'1'` có `'0'` hai bên luôn nằm **giữa hai khối `'0'` liên tiếp** dài `a` và `b`. Xóa nó đi làm ba khối nhập thành một khối `'0'` dài `a + c + b` (với `c` là số `'1'` vừa xóa).
- **Bước 2 nên lấp khối nào?** Lấp chính khối vừa nhập: lấy lại `c` số `'1'` đã mất và **lời thêm `a + b`**. Lấp một khối khác dài `d` chỉ được `d - c`, luôn kém hơn `d` cộng với một khối `'0'` kề nó.
- **Kết luận:** lợi nhuận tốt nhất là **tổng lớn nhất của hai khối `'0'` liên tiếp**. Nếu có ít hơn hai khối `'0'` thì không trao đổi được gì có lợi. Hai ký tự `'1'` tưởng tượng ở hai đầu đảm bảo mọi khối `'1'` nằm giữa hai khối `'0'` thực sự được "bao" bởi `'0'`.

### Kiến thức cần có trước

- Mã hóa độ dài loạt (run-length encoding): tách chuỗi thành các khối ký tự giống nhau.
- Tư duy "biến đổi = hợp nhất các khối", như trong [1493. Longest Subarray of 1's After Deleting One Element](03-cua-so-truot.md#p1493).

### Ý tưởng và sơ đồ

Ví dụ `s = "1000100"`, chuỗi mở rộng `1|1000100|1`:

```mermaid
flowchart LR
    A["Khối 0: dài 3"] --> B["Khối 1: dài 1"] --> C["Khối 0: dài 2"]
    B -. "xóa khối 1" .-> D["Khối 0 gộp: dài 6"]
    D -. "lấp thành 1" .-> E(["Thêm 3 + 2 = 5"])
```

Chuỗi có 2 ký tự `'1'`, lợi nhuận tốt nhất 5, đáp án 7 (cả chuỗi thành `'1'`).

Quy trình duyệt các khối:

```mermaid
flowchart TD
    S["ones = số ký tự 1, prev = 0, best = 0"] --> R["Đọc khối tiếp theo"]
    R --> Z{"Khối 0 ?"}
    Z -- "Không" --> R
    Z -- "Có, độ dài run" --> P{"prev > 0 ?"}
    P -- "Có" --> U["best = max(best, prev + run)"] --> V["prev = run"]
    P -- "Không" --> V
    V --> R
    R -- "Hết chuỗi" --> E(["ones + best"])
```

### Các bước giải

1. Đếm số `'1'` trong `s`.
2. Duyệt các khối; với mỗi khối `'0'`, nếu đã có khối `'0'` trước đó thì cập nhật `best` bằng tổng hai độ dài.
3. Trả về `ones + best`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhiều bài về chuỗi nhị phân trở nên đơn giản khi nhìn theo **khối** thay vì từng ký tự.
- Khi một thao tác "phá" rồi "xây lại", hãy tính lợi nhuận ròng: ở đây phần phá được hoàn lại, chỉ còn `a + b`.
- Phần tử canh gác (hai `'1'` tưởng tượng) giúp tránh xử lý trường hợp biên ở hai đầu.
- Ghi nhớ kết quả "lợi nhuận = cặp khối 0 kề nhau lớn nhất": phiên bản II dùng lại đúng điều này cho từng đoạn con.

### Bài nâng cao gợi ý

- [3501. Maximize Active Section with Trade II](18-mang-cong-don-va-cay-fenwick.md#p3501): cùng phép trao đổi nhưng giới hạn trong nhiều đoạn con, cần tìm kiếm nhị phân và bảng thưa.
- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): lật tối đa k số 0 để có khối 1 dài nhất, cửa sổ trượt.
- [1493. Longest Subarray of 1's After Deleting One Element](03-cua-so-truot.md#p1493): ghép hai khối kề nhau, ý tưởng tương tự.

### Bài liên quan (cùng tag)

- [816. Ambiguous Coordinates](#p0816) (Enumeration, String)
- [906. Super Palindromes](05-toan-va-bit.md#p0906) (Enumeration, String)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Enumeration, String)
- [1625. Lexicographically Smallest String After Applying Operations](#p1625) (Enumeration, String)
- [1638. Count Substrings That Differ by One Character](#p1638) (Enumeration, String)
- [1849. Splitting a String Into Descending Consecutive Values](09-quay-lui.md#p1849) (Enumeration, String)

---

## <a id="p3503"></a>3503. Longest Palindrome After Substring Concatenation I

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Dynamic Programming, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-palindrome-after-substring-concatenation-i/) · [Lời giải 4 ngôn ngữ](../../medium/3503-longest-palindrome-after-substring-concatenation-i/)

### Bài toán hỏi gì

Chọn một chuỗi con của `s` (có thể rỗng) và một chuỗi con của `t` (có thể rỗng), ghép chuỗi của `s` đứng trước rồi tới chuỗi của `t`. Tìm độ dài lớn nhất của một xâu đối xứng (palindrome) tạo được theo cách này. Hai chuỗi dài tối đa 30.

### Cách nghĩ

- **Vét cạn:** mỗi chuỗi có khoảng 466 chuỗi con, thử mọi cặp và kiểm tra đối xứng: khoảng 2·10^5 cặp × 60 ký tự. Với độ dài 30 vẫn chạy được, nhưng không mở rộng được cho phiên bản II (độ dài 1000).
- **Nhìn vào hình dạng của đáp án:** một palindrome `X + Y` (X từ `s`, Y từ `t`) luôn có dạng `A + P + đảo(A)`, trong đó:
  - `A` là phần đầu của `X`, `đảo(A)` là phần cuối của `Y`, hai phần "soi gương" nhau;
  - `P` là phần giữa, cũng là palindrome, nằm **trọn trong `s`** (ngay sau `A`) hoặc **trọn trong `t`** (ngay trước `đảo(A)`).
  Nếu một phía rỗng thì đáp án chỉ là palindrome dài nhất trong một chuỗi.
- **Ba bảng tính sẵn:**
  - `startS[i]`: palindrome dài nhất trong `s` **bắt đầu** tại `i`;
  - `endT[j]`: palindrome dài nhất trong `t` **kết thúc** tại `j`;
  - `match[i][j]`: số `k` lớn nhất để `s[i..i+k-1]` bằng `t[j-k+1..j]` đọc ngược. Truy hồi: nếu `s[i] = t[j]` thì `match[i][j] = 1 + match[i+1][j-1]`, như bài xâu con chung dài nhất nhưng một chuỗi đi ngược.
- **Ứng viên:** với mỗi `(i, j)` có `k = match[i][j] > 0`, độ dài là `2k + max(startS[i+k], endT[j-k])`.
- **Vì sao dùng `k` lớn nhất là đủ?** Rút ngắn phần soi gương đi `d` ký tự chỉ trả lại tối đa `2d` ký tự cho phần giữa; mà cắt `d` ký tự ở mỗi đầu của palindrome giữa vẫn được palindrome. Nên phương án với `k` đầy đủ không bao giờ thua.

### Kiến thức cần có trước

- Mở rộng từ tâm để tìm palindrome: [5. Longest Palindromic Substring](#p0005) Longest Palindromic Substring.
- DP dạng xâu con chung dài nhất (longest common substring).
- Bài cùng ý tưởng hai chuỗi ghép đối xứng: [1771. Maximize Palindrome Length From Subsequences](10-quy-hoach-dong.md#p1771).

### Ý tưởng và sơ đồ

Ví dụ `s = "abcde"`, `t = "ecdba"`:

```mermaid
flowchart LR
    A["A = 'ab' (s[0..1])"] --> P["P = 'c' (s[2])"]
    P --> B["đảo(A) = 'ba' (t[3..4])"]
    B --> R(["'abcba', độ dài 5"])
```

Ở đây `match[0][4] = 2` (vì `s[0] = t[4] = 'a'`, `s[1] = t[3] = 'b'`, nhưng `s[2] = 'c'` khác `t[2] = 'd'`), và `startS[2] = 1`, nên ứng viên là `2·2 + 1 = 5`.

Quy trình tính:

```mermaid
flowchart TD
    S["Mở rộng từ tâm: startS cho s, endT cho t"] --> B["best = max(startS, endT)"]
    B --> L["Duyệt i từ n-1 xuống 0, j từ 0 lên m-1"]
    L --> C{"s[i] = t[j] ?"}
    C -- "Không" --> M0["match[i][j] = 0"] --> L
    C -- "Có" --> M["k = 1 + match[i+1][j-1]"]
    M --> U["best = max(best, 2k + max(startS[i+k], endT[j-k]))"]
    U --> L
    L -- "Xong" --> R(["Trả về best"])
```

### Các bước giải

1. Với mỗi tâm (lẻ và chẵn) của `s`, mở rộng và cập nhật `startS[lo]`; tương tự với `t`, cập nhật `endT[hi]`.
2. Khởi tạo `best` bằng palindrome dài nhất trong riêng `s` hoặc riêng `t`.
3. Tính `match` theo `i` giảm dần, `j` tăng dần; với mỗi ô có `k > 0`, cập nhật `best`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n² + m² + n·m).
- **Bộ nhớ:** O(n·m) cho bảng `match`.

### Sau bài này bạn nên biết

- Palindrome ghép từ hai nguồn có cấu trúc "phần soi gương + phần giữa nằm trọn một bên": hãy tách đúng cấu trúc đó.
- So khớp một chuỗi với **chuỗi kia đọc ngược** là biến thể của bài xâu con chung.
- Lưu "palindrome dài nhất bắt đầu tại i / kết thúc tại j" giúp ghép nhanh phần giữa.
- Cùng lời giải O(n·m) chạy được cho phiên bản II với độ dài 1000.

### Bài nâng cao gợi ý

- [3504. Longest Palindrome After Substring Concatenation II](10-quy-hoach-dong.md#p3504): cùng bài với chuỗi dài 1000, vét cạn không còn dùng được.
- [5. Longest Palindromic Substring](#p0005) Longest Palindromic Substring: kỹ thuật mở rộng từ tâm.
- [1771. Maximize Palindrome Length From Subsequences](10-quy-hoach-dong.md#p1771): ghép hai chuỗi thành palindrome, nhưng với dãy con.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](#p0005) (Dynamic Programming, String, Two Pointers)
- [392. Is Subsequence](02-hai-con-tro.md#p0392) (Dynamic Programming, String, Two Pointers)
- [466. Count The Repetitions](02-hai-con-tro.md#p0466) (Dynamic Programming, String, Two Pointers)
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647) (Dynamic Programming, String, Two Pointers)
- [838. Push Dominoes](#p0838) (Dynamic Programming, String, Two Pointers)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Dynamic Programming, Enumeration, Two Pointers)

---

## <a id="p3517"></a>3517. Smallest Palindromic Rearrangement I

**Độ khó:** Trung bình · **Tag:** String, Sorting, Counting Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-palindromic-rearrangement-i/) · [Lời giải 4 ngôn ngữ](../../medium/3517-smallest-palindromic-rearrangement-i/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường vốn đã là palindrome. Hãy sắp xếp lại các ký tự của nó thành palindrome nhỏ nhất theo thứ tự từ điển.

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị, lọc palindrome, lấy nhỏ nhất: giai thừa, không thể.
- **Palindrome được quyết định bởi nửa đầu:** biết nửa đầu (và ký tự giữa nếu độ dài lẻ) là biết cả chuỗi, vì nửa sau chỉ là nửa đầu đọc ngược.
- **Nửa đầu chứa gì?** Vì chuỗi gốc là palindrome, nửa đầu của nó chứa **đúng một nửa số lần** xuất hiện của mỗi chữ. Ký tự giữa (nếu có) là chữ duy nhất có số lần lẻ, và nó buộc phải đứng giữa. Vậy mọi palindrome sắp lại được đều có nửa đầu là một hoán vị của cùng một tập chữ.
- **Nhỏ nhất theo từ điển** ⇒ đặt chữ nhỏ càng sớm càng tốt trong nửa đầu, tức là **sắp xếp nửa đầu tăng dần**. Nửa sau tự động là phần đảo ngược.
- Chỉ có 26 chữ nên dùng **sắp xếp đếm** để được O(n).

### Kiến thức cần có trước

- Cấu trúc palindrome: nửa đầu, ký tự giữa, nửa sau đối xứng.
- Đếm tần suất ký tự và sắp xếp đếm.
- Bài đếm ký tự để dựng palindrome: [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409).

### Ý tưởng và sơ đồ

```mermaid
flowchart LR
    A["s = 'daccad'"] --> B["Nửa đầu 'dac'"]
    B --> C["Sắp xếp đếm: 'acd'"]
    C --> D["Ghép: 'acd' + '' + 'dca'"]
    D --> R(["'acddca'"])
```

Với độ dài lẻ, ký tự giữa giữ nguyên chỗ:

```mermaid
flowchart TD
    S["s = 'babab'"] --> H["Nửa đầu 'ba', giữa 'b'"]
    H --> O["Sắp xếp nửa đầu: 'ab'"]
    O --> R(["'ab' + 'b' + 'ba' = 'abbba'"])
```

### Các bước giải

1. Đếm số lần mỗi chữ trong `n / 2` ký tự đầu.
2. Viết các chữ theo thứ tự `a` đến `z` với số lần tương ứng: đó là nửa đầu mới.
3. Ký tự giữa là `s[n / 2]` nếu `n` lẻ.
4. Trả về nửa đầu + ký tự giữa + nửa đầu đảo ngược.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho chuỗi kết quả (bảng đếm chỉ 26 ô).

### Sau bài này bạn nên biết

- Mọi câu hỏi về "palindrome sắp lại" quy về **nửa đầu**: tối ưu nửa đầu là tối ưu cả chuỗi.
- Nhỏ nhất theo từ điển cho một đa tập ký tự là thứ tự tăng dần.
- Bảng chữ nhỏ (26) ⇒ sắp xếp đếm thay cho sắp xếp so sánh.

### Bài nâng cao gợi ý

- [3518. Smallest Palindromic Rearrangement II](05-toan-va-bit.md#p3518): tìm palindrome thứ k thay vì nhỏ nhất, cần đếm tổ hợp.
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409): dựng palindrome dài nhất từ đa tập ký tự.
- [1328. Break a Palindrome](#p1328): thay một ký tự để chuỗi hết là palindrome và nhỏ nhất theo từ điển.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Sorting, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Sorting, String)
- [242. Valid Anagram](01-mang-va-bang-bam.md#p0242) (Sorting, String)
- [274. H-Index](01-mang-va-bang-bam.md#p0274) (Counting Sort, Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Sorting, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Sorting, String)

---

## <a id="p3529"></a>3529. Count Cells in Overlapping Horizontal and Vertical Substrings

**Độ khó:** Trung bình · **Tag:** Array, String, Rolling Hash, String Matching, Matrix, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/3529-count-cells-in-overlapping-horizontal-and-vertical-substrings/)

### Bài toán hỏi gì

Một lưới chữ cái có thể đọc theo hai cách: theo hàng (hết một hàng thì đọc tiếp sang hàng sau) hoặc theo cột (hết một cột thì đọc tiếp sang cột sau). Đếm số ô vừa thuộc ít nhất một lần xuất hiện của `pattern` trong cách đọc theo hàng, vừa thuộc ít nhất một lần xuất hiện trong cách đọc theo cột.

### Cách nghĩ

- **Gỡ lớp vỏ "lưới":** đọc theo hàng có nối tiếp sang hàng sau chính là **trải phẳng theo hàng** (row-major) thành một chuỗi dài `m·n`; đọc theo cột là trải phẳng theo cột (column-major). Bài toán hai chiều tách thành hai bài một chiều độc lập, cộng một phép đổi chỉ số: ô `(r, c)` ở vị trí `r·n + c` trong chuỗi hàng và `c·m + r` trong chuỗi cột.
- **Mỗi bài một chiều hỏi gì?** "Vị trí nào của văn bản nằm trong ít nhất một lần khớp mẫu?". Tìm mọi lần khớp là bài **so khớp chuỗi** tuyến tính: KMP, Z-function hay rolling hash. So khớp ngây thơ O(văn bản × mẫu) có thể tới 10^10 khi cả hai dài 10^5.
- **Đánh dấu vùng phủ cũng phải nhanh:** các lần khớp có thể chồng nhau dày đặc (ví dụ mẫu `aaa` trên chuỗi toàn `a`). Tô từng ô cho mỗi lần khớp lại thành O(văn bản × mẫu). Dùng **mảng hiệu**: +1 tại đầu đoạn khớp, −1 ngay sau cuối, rồi cộng dồn; vị trí có tổng dương là được phủ.
- Ghép hai kết quả bằng phép đổi chỉ số và đếm.

### Kiến thức cần có trước

- Thuật toán KMP và mảng `fail` (prefix function): [28. Find the Index of the First Occurrence in a String](#p0028).
- Mảng hiệu (difference array) để cộng trên đoạn.
- Trải phẳng ma trận theo hàng và theo cột.

### Ý tưởng và sơ đồ

Toàn cảnh lời giải:

```mermaid
flowchart TD
    G["Lưới m x n"] --> H["Chuỗi theo hàng<br/>ô (r,c) ở vị trí r·n+c"]
    G --> V["Chuỗi theo cột<br/>ô (r,c) ở vị trí c·m+r"]
    H --> KH["KMP tìm mọi lần khớp<br/>mảng hiệu → covered_H"]
    V --> KV["KMP tìm mọi lần khớp<br/>mảng hiệu → covered_V"]
    KH --> C["Đếm ô có covered_H và covered_V"]
    KV --> C
```

Mảng hiệu với các lần khớp chồng nhau, văn bản `aaaa`, mẫu `aa` (khớp tại 0, 1, 2):

```mermaid
flowchart LR
    A["khớp tại 0: diff[0]+1, diff[2]-1"] --> B["khớp tại 1: diff[1]+1, diff[3]-1"]
    B --> C["khớp tại 2: diff[2]+1, diff[4]-1"]
    C --> D["diff = 1, 1, 0, -1<br/>cộng dồn = 1, 2, 2, 1"]
    D --> R(["Cả 4 vị trí đều được phủ"])
```

### Các bước giải

1. Tính mảng `fail` của KMP cho `pattern`.
2. Với mỗi chuỗi trải phẳng: chạy KMP, mỗi khi khớp trọn tại `i` thì `diff[i-p+1] += 1`, `diff[i+1] -= 1`; cộng dồn để có cờ "được phủ" cho từng vị trí.
3. Duyệt mọi ô `(r, c)`, đếm các ô có `horizontal[r·n + c]` và `vertical[c·m + r]` đều đúng.

### Độ phức tạp

- **Thời gian:** O(m·n + p), với p là độ dài mẫu.
- **Bộ nhớ:** O(m·n + p).

### Sau bài này bạn nên biết

- Đọc lưới "nối tiếp hàng" = trải phẳng row-major; nhận ra điều này biến bài lưới thành bài chuỗi.
- Khi cần "hợp các đoạn" trên một mảng, mảng hiệu cho O(1) mỗi đoạn, không phụ thuộc độ dài đoạn.
- Sau khi KMP khớp trọn, đặt `k = fail[k-1]` để tiếp tục tìm các lần khớp chồng nhau.

### Bài nâng cao gợi ý

- [1392. Longest Happy Prefix](#p1392): chính là mảng `fail` của KMP, giúp hiểu sâu prefix function.
- [214. Shortest Palindrome](#p0214): ứng dụng KMP trên chuỗi ghép.
- [3008. Find Beautiful Indices in the Given Array II](#p3008): tìm mọi lần khớp của hai mẫu rồi kết hợp vị trí, cùng tinh thần.

### Bài liên quan (cùng tag)

- [3042. Count Prefix and Suffix Pairs I](16-cay-tien-to-trie.md#p3042) (Array, Hash Function, Rolling Hash, String, String Matching)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Array, Hash Function, Rolling Hash, String, String Matching)
- [3291. Minimum Number of Valid Strings to Form Target I](#p3291) (Array, Hash Function, Rolling Hash, String, String Matching)
- [3292. Minimum Number of Valid Strings to Form Target II](#p3292) (Array, Hash Function, Rolling Hash, String, String Matching)
- [214. Shortest Palindrome](#p0214) (Hash Function, Rolling Hash, String, String Matching)
- [1392. Longest Happy Prefix](#p1392) (Hash Function, Rolling Hash, String, String Matching)

---

## <a id="p3541"></a>3541. Find Most Frequent Vowel and Consonant

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/) · [Lời giải 4 ngôn ngữ](../../easy/3541-find-most-frequent-vowel-and-consonant/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường. Lấy số lần xuất hiện lớn nhất của một nguyên âm và số lần xuất hiện lớn nhất của một phụ âm (bằng 0 nếu không có loại đó), rồi trả về tổng hai số này.

### Cách nghĩ

- **Ngây thơ:** với mỗi chữ cái, đếm lại trong cả chuỗi: O(26 · n). Vẫn chạy được nhưng lặp việc.
- **Đếm một lần:** chỉ cần một mảng đếm 26 ô, duyệt chuỗi một lượt.
- Sau đó chia 26 giá trị thành hai nhóm (5 nguyên âm `a e i o u` và 21 phụ âm), lấy max của mỗi nhóm. Nhóm nào không có chữ nào thì max tự nhiên là 0.

### Kiến thức cần có trước

- Mảng đếm tần suất theo `ord(c) - ord('a')`.
- Tìm giá trị lớn nhất trong một nhóm.

### Ý tưởng và sơ đồ

Với `s = "successes"`: đếm được `s: 4, u: 1, c: 2, e: 2`.

```mermaid
flowchart LR
    C["Đếm: s 4, c 2, e 2, u 1"] --> V["Nguyên âm: e 2, u 1<br/>max = 2"]
    C --> K["Phụ âm: s 4, c 2<br/>max = 4"]
    V --> R(["2 + 4 = 6"])
    K --> R
```

### Các bước giải

1. Đếm từng chữ cái vào mảng 26 phần tử.
2. Duyệt 26 chữ: nếu là nguyên âm thì cập nhật `vowel = max(vowel, count)`, ngược lại cập nhật `consonant`.
3. Trả về `vowel + consonant`.

### Độ phức tạp

- **Thời gian:** O(n + 26).
- **Bộ nhớ:** O(26).

### Sau bài này bạn nên biết

- Bảng chữ cái cố định thì **mảng đếm 26 ô** nhanh và gọn hơn bảng băm.
- Tách "đếm" và "truy vấn trên số đếm" thành hai bước giúp code rõ ràng.
- Khởi tạo max bằng 0 xử lý luôn trường hợp nhóm rỗng.

### Bài nâng cao gợi ý

- [1189. Maximum Number of Balloons](01-mang-va-bang-bam.md#p1189): đếm chữ cái rồi tính toán trên số đếm.
- [1704. Determine if String Halves Are Alike](#p1704): đếm nguyên âm ở hai nửa chuỗi.
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): sắp xếp chữ cái theo tần suất.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p3545"></a>3545. Minimum Deletions for At Most K Distinct Characters

**Độ khó:** Dễ · **Tag:** Hash Table, String, Greedy, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/) · [Lời giải 4 ngôn ngữ](../../easy/3545-minimum-deletions-for-at-most-k-distinct-characters/)

### Bài toán hỏi gì

Cho một chuỗi chữ thường và số `k`. Xóa ít ký tự nhất để chuỗi còn lại có nhiều nhất `k` chữ cái khác nhau; trả về số ký tự phải xóa.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập chữ cái để giữ lại (tới 2^26 tập): quá nhiều.
- **Quan sát:** xóa **một phần** các bản sao của một chữ không làm giảm số chữ khác nhau, nên chỉ phí công. Mỗi chữ hoặc giữ nguyên, hoặc xóa toàn bộ.
- Nếu có `D` chữ khác nhau và `D > k`, phải xóa đúng `D - k` chữ. Muốn ít ký tự bị xóa nhất thì chọn `D - k` chữ **hiếm nhất**: lập luận tham lam đơn giản.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm hoặc mảng 26 ô.
- Sắp xếp và tham lam chọn phần tử nhỏ nhất.

### Ý tưởng và sơ đồ

Với `s = "yyyzz"`, `k = 1`:

```mermaid
flowchart LR
    C["Đếm: y 3, z 2"] --> S["Sắp tăng dần: [2, 3]"]
    S --> D["D = 2, cần xóa D - k = 1 chữ"]
    D --> X["Xóa chữ hiếm nhất: z (2 ký tự)"]
    X --> R(["Đáp án 2"])
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi chữ.
2. Sắp xếp các số đếm tăng dần.
3. Cộng `D - k` số đếm đầu tiên (bằng 0 nếu `D ≤ k`).

### Độ phức tạp

- **Thời gian:** O(n + 26 log 26).
- **Bộ nhớ:** O(26).

### Sau bài này bạn nên biết

- Khi chi phí là "xóa cả nhóm", hãy suy nghĩ ở mức **nhóm** (chữ cái) chứ không phải từng ký tự.
- Tham lam "bỏ phần nhỏ nhất" đúng khi các nhóm độc lập và chỉ đếm số lượng nhóm.
- Nhớ trường hợp `D ≤ k`: không cần xóa gì.

### Bài nâng cao gợi ý

- [1481. Least Number of Unique Integers after K Removals](01-mang-va-bang-bam.md#p1481): bài ngược lại, xóa k phần tử để còn ít giá trị khác nhau nhất, cũng tham lam theo tần suất.
- [1647. Minimum Deletions to Make Character Frequencies Unique](11-tham-lam.md#p1647): xóa ký tự để các tần suất khác nhau.
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): luyện đếm và sắp xếp theo tần suất.

### Bài liên quan (cùng tag)

- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Greedy, Hash Table, Sorting, String)
- [3016. Minimum Number of Pushes to Type Word II](01-mang-va-bang-bam.md#p3016) (Counting, Greedy, Hash Table, Sorting, String)
- [3035. Maximum Palindromes After Operations](01-mang-va-bang-bam.md#p3035) (Counting, Greedy, Hash Table, Sorting, String)
- [3081. Replace Question Marks in String to Minimize Its Value](11-tham-lam.md#p3081) (Counting, Greedy, Hash Table, Sorting, String)
- [3085. Minimum Deletions to Make String K-Special](01-mang-va-bang-bam.md#p3085) (Counting, Greedy, Hash Table, Sorting, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, Sorting, String)

---

## <a id="p3556"></a>3556. Sum of Largest Prime Substrings

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, String, Sorting, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-largest-prime-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/3556-sum-of-largest-prime-substrings/)

### Bài toán hỏi gì

Đọc mọi chuỗi con của một chuỗi chữ số như một số nguyên (bỏ các số 0 ở đầu), giữ lại các số nguyên tố **khác nhau**, rồi trả về tổng của ba số lớn nhất (hoặc tổng tất cả nếu ít hơn ba; không có thì 0).

### Cách nghĩ

- **Đọc kỹ giới hạn trước:** chuỗi dài tối đa 10 ký tự. Số chuỗi con chỉ là 10·11/2 = 55. Không cần mẹo gì cho việc liệt kê.
- **Chỗ cần chú ý là kiểm tra nguyên tố:** giá trị có thể gần 10^10, vượt 32 bit. Sàng Eratosthenes tới 10^10 là không thể, nhưng **thử chia tới căn bậc hai** chỉ tốn tối đa 10^5 phép chia mỗi số; 55 số thì vài triệu phép tính, rất nhẹ.
- **Xây giá trị tăng dần:** cố định điểm đầu `i`, kéo dài điểm cuối `j` và cập nhật `value = value·10 + chữ số`. Số 0 ở đầu tự biến mất vì `0·10 + d = d`.
- **"Khác nhau":** cùng một số nguyên tố có thể xuất hiện ở nhiều chuỗi con (ví dụ `"111"` cho `11` hai lần), nên dùng tập hợp.
- Cuối cùng sắp xếp giảm dần và cộng ba phần tử đầu.

### Kiến thức cần có trước

- Kiểm tra số nguyên tố bằng thử chia tới √x (chỉ thử số lẻ sau khi loại 2).
- Duyệt mọi chuỗi con bằng hai vòng lặp.
- Tập hợp để khử trùng lặp.

### Ý tưởng và sơ đồ

Ví dụ `s = "12234"`: các số nguyên tố tìm được gồm 2, 3, 23, 223, 1223. Ba số lớn nhất: 1223 + 223 + 23 = 1469.

```mermaid
flowchart LR
    I["i = 0"] --> A["1"] --> B["12"] --> C["122"] --> D["1223 ✓ nguyên tố"] --> E["12234"]
    I2["i = 1"] --> F["2 ✓"] --> G["22"] --> H["223 ✓"] --> K["2234"]
```

Luồng xử lý tổng thể:

```mermaid
flowchart TD
    S["Mọi cặp (i, j)"] --> V["value = value·10 + s[j]"]
    V --> P{"value nguyên tố<br/>và chưa có trong tập?"}
    P -- "Có" --> ADD["thêm vào tập"]
    P -- "Không" --> NX["j tiếp theo"]
    ADD --> NX
    NX --> S
    S -- "xong" --> R(["Sắp giảm dần, cộng 3 số đầu"])
```

### Các bước giải

1. Với mỗi `i`, đặt `value = 0` và duyệt `j` từ `i` tới cuối, cập nhật `value`.
2. Nếu `value` chưa có trong tập và là số nguyên tố thì thêm vào.
3. Sắp tập giảm dần, lấy tối đa ba phần tử, cộng lại.

### Độ phức tạp

- **Thời gian:** O(L²·√V) với L ≤ 10, V < 10^10: khoảng 55 × 10^5 phép chia.
- **Bộ nhớ:** O(L²) cho tập số nguyên tố.

### Sau bài này bạn nên biết

- Luôn nhìn giới hạn đầu vào trước khi tối ưu: L = 10 cho phép liệt kê thẳng.
- Giá trị tới 10^10 cần kiểu 64 bit (`long` trong C#); trong JS số này vẫn chính xác vì nhỏ hơn 2^53.
- Thử chia tới √x là đủ cho từng số riêng lẻ; sàng chỉ đáng khi cần kiểm tra rất nhiều số trong một khoảng nhỏ.

### Bài nâng cao gợi ý

- [204. Count Primes](05-toan-va-bit.md#p0204): sàng Eratosthenes khi cần đếm nhiều số nguyên tố.
- [2523. Closest Prime Numbers in Range](05-toan-va-bit.md#p2523): kết hợp sàng và quét đoạn.
- [866. Prime Palindrome](05-toan-va-bit.md#p0866): sinh ứng viên thông minh rồi thử chia, giống tinh thần bài này.

### Bài liên quan (cùng tag)

- [2842. Count K-Subsequences of a String With Maximum Beauty](11-tham-lam.md#p2842) (Hash Table, Math, Sorting, String)
- [2947. Count Beautiful Substrings I](#p2947) (Hash Table, Math, Number Theory, String)
- [2949. Count Beautiful Substrings II](#p2949) (Hash Table, Math, Number Theory, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, Sorting, String)

---

## <a id="p3582"></a>3582. Generate Tag for Video Caption

**Độ khó:** Dễ · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/generate-tag-for-video-caption/) · [Lời giải 4 ngôn ngữ](../../easy/3582-generate-tag-for-video-caption/)

### Bài toán hỏi gì

Biến một câu chú thích thành hashtag: dấu `#` rồi các từ viết liền theo kiểu camelCase (từ đầu viết thường toàn bộ, các từ sau viết hoa chữ cái đầu và thường phần còn lại), chỉ giữ chữ cái tiếng Anh, và cắt kết quả còn tối đa 100 ký tự.

### Cách nghĩ

- Đây là bài **mô phỏng** thuần túy: không có thuật toán ẩn, chỉ cần làm đúng từng quy tắc và để ý các trường hợp biên.
- **Bẫy thường gặp:**
  - Nhiều dấu cách liên tiếp, hoặc dấu cách ở đầu/cuối: tách bằng `split(" ")` sẽ tạo ra từ rỗng. Phải lọc bỏ (Python `split()` không đối số tự làm việc này).
  - Từ đầu tiên phải viết thường **hoàn toàn**, kể cả khi trong câu nó viết hoa.
  - Các từ sau: viết thường hết rồi mới viết hoa chữ cái đầu, để `wORLD` thành `World`.
  - Câu chỉ toàn dấu cách cho kết quả `"#"`.
  - Cắt 100 ký tự **sau khi** đã ghép, và `#` cũng tính vào 100.

### Kiến thức cần có trước

- Các thao tác chuỗi cơ bản: tách từ, đổi hoa/thường, ghép chuỗi.
- Bài tách từ: [58. Length of Last Word](#p0058), [151. Reverse Words in a String](02-hai-con-tro.md#p0151).

### Ý tưởng và sơ đồ

Ví dụ `" can I Go There"`:

```mermaid
flowchart LR
    A["' can I Go There'"] --> B["Tách: can | I | Go | There"]
    B --> C["Từ đầu viết thường: can<br/>các từ sau viết hoa đầu: I, Go, There"]
    C --> D["Ghép: #canIGoThere"]
    D --> E(["Cắt 100 ký tự: giữ nguyên"])
```

Xử lý một từ:

```mermaid
flowchart TD
    W["Từ thứ i"] --> F["Giữ chữ cái, viết thường toàn bộ"]
    F --> Q{"i > 0 và từ khác rỗng ?"}
    Q -- "Có" --> U["Viết hoa ký tự đầu"]
    Q -- "Không" --> K["Giữ nguyên"]
    U --> J["Nối vào kết quả"]
    K --> J
```

### Các bước giải

1. Tách câu thành các từ khác rỗng.
2. Với mỗi từ: giữ chữ cái, viết thường; nếu không phải từ đầu thì viết hoa chữ cái đầu.
3. Ghép tất cả sau dấu `#`.
4. Trả về 100 ký tự đầu.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Với bài mô phỏng chuỗi, liệt kê trước các trường hợp biên: chuỗi rỗng, khoảng trắng thừa, hoa/thường lẫn lộn, giới hạn độ dài.
- Mỗi ngôn ngữ tách chuỗi khác nhau: `split()` của Python bỏ từ rỗng, còn JS cần `filter`, C# cần `RemoveEmptyEntries`.
- Dùng bộ dựng chuỗi (`StringBuilder`, `join`) thay vì nối nhiều lần.

### Bài nâng cao gợi ý

- [2129. Capitalize the Title](#p2129): quy tắc viết hoa theo độ dài từ, cùng kiểu mô phỏng.
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151): tách từ với khoảng trắng thừa.
- [58. Length of Last Word](#p0058): bài khởi động về tách từ cuối.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Simulation, String)
- [67. Add Binary](#p0067) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Simulation, String)
- [415. Add Strings](#p0415) (Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Simulation, String)

---

## <a id="p3598"></a>3598. Longest Common Prefix Between Adjacent Strings After Removals

**Độ khó:** Trung bình · **Tag:** Array, String · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-common-prefix-between-adjacent-strings-after-removals/) · [Lời giải 4 ngôn ngữ](../../medium/3598-longest-common-prefix-between-adjacent-strings-after-removals/)

### Bài toán hỏi gì

Với mỗi chỉ số `i`, xóa `words[i]` khỏi mảng rồi tìm độ dài tiền tố chung dài nhất giữa các cặp từ **kề nhau** trong mảng còn lại (0 nếu còn ít hơn hai từ). Trả về kết quả cho mọi `i`.

### Cách nghĩ

- **Ngây thơ:** với mỗi `i`, dựng lại mảng và tính tiền tố chung cho mọi cặp kề: O(n) lần, mỗi lần O(tổng độ dài), quá chậm.
- **Xóa một từ thay đổi những gì?** Chỉ hai cặp kề `(i−1, i)` và `(i, i+1)` biến mất, và đúng một cặp mới `(i−1, i+1)` xuất hiện. Mọi cặp khác giữ nguyên.
- Vậy với mỗi `i`, đáp án là max của ba nguồn:
  - cặp tốt nhất nằm hẳn bên trái `i` (các cặp `0..i−2`),
  - cặp tốt nhất nằm hẳn bên phải `i` (các cặp `i+1..`),
  - tiền tố chung của cặp mới `(i−1, i+1)`.
- Hai nguồn đầu là **max tiền tố** và **max hậu tố** trên mảng `pairs[j] = lcp(words[j], words[j+1])`, tính sẵn một lần. Nguồn thứ ba chỉ là một phép tính lcp.

### Kiến thức cần có trước

- Tiền tố chung dài nhất của hai chuỗi: [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014).
- Mảng max tiền tố / max hậu tố để "bỏ một phần tử" trong O(1): [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238).

### Ý tưởng và sơ đồ

Ví dụ `words = ["jump", "run", "run", "jump", "run"]`, `pairs = [0, 3, 0, 0]`:

```mermaid
flowchart LR
    W0["jump"] -- "0" --> W1["run"] -- "3" --> W2["run"] -- "0" --> W3["jump"] -- "0" --> W4["run"]
```

Khi xóa `i = 1`: bên trái không còn cặp nào, bên phải là `pairs[2..3] = 0`, cặp mới `lcp("jump", "run") = 0`, nên đáp án 0. Khi xóa `i = 3`: bên trái `pairs[0..1]` có max 3, nên đáp án 3.

```mermaid
flowchart TD
    I["Xóa words[i]"] --> L["Trái: prefix max của pairs[0..i-2]"]
    I --> R["Phải: suffix max của pairs[i+1..]"]
    I --> N["Cặp mới: lcp(words[i-1], words[i+1])<br/>nếu cả hai tồn tại"]
    L --> M(["Đáp án = max của ba giá trị"])
    R --> M
    N --> M
```

### Các bước giải

1. Tính `pairs[j]` cho mọi cặp kề.
2. Tính `prefix[i] = max(pairs[0..i−1])` và `suffix[i] = max(pairs[i..])`.
3. Với mỗi `i`, ghép ba nguồn ở trên, chú ý các biên `i = 0` và `i = n−1`.

### Độ phức tạp

- **Thời gian:** O(L), L là tổng độ dài các từ: mỗi từ chỉ tham gia hằng số phép lcp.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Bài "bỏ đi một phần tử rồi tính lại" thường giải bằng cách hỏi: thao tác bỏ **phá** những gì và **tạo** những gì.
- Max tiền tố + max hậu tố cho phép loại một đoạn ở giữa trong O(1).
- Cẩn thận chỉ số: các cặp hoàn toàn bên trái `i` là `0..i−2`, không phải `0..i−1`.

### Bài nâng cao gợi ý

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014): tiền tố chung của cả mảng, bài nền.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): mẫu "mọi phần tử trừ một" bằng tiền tố và hậu tố.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): dùng max tiền tố và max hậu tố để trả lời cho từng vị trí.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [68. Text Justification](#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String)

---

## <a id="p3602"></a>3602. Hexadecimal and Hexatrigesimal Conversion

**Độ khó:** Dễ · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/hexadecimal-and-hexatrigesimal-conversion/) · [Lời giải 4 ngôn ngữ](../../easy/3602-hexadecimal-and-hexatrigesimal-conversion/)

### Bài toán hỏi gì

Cho số nguyên dương `n`, viết `n²` ở hệ cơ số 16 và `n³` ở hệ cơ số 36 (chữ số `0-9` rồi chữ in hoa `A-Z`), sau đó nối hai chuỗi lại theo đúng thứ tự đó.

### Cách nghĩ

- Bài không có "mẹo" thuật toán; thứ cần luyện là **phép đổi cơ số tổng quát**. Ai đã viết hàm đổi sang hệ 2 hay hệ 16 thì chỉ cần nhận ra: hệ 36 hoạt động y hệt, chỉ khác bảng chữ số dài hơn.
- **Câu hỏi then chốt:** chữ số cuối cùng của `x` trong hệ `b` là gì? Chính là `x mod b`. Bỏ chữ số đó đi là `x div b`. Lặp lại cho tới khi `x = 0`, các chữ số thu được theo thứ tự **ngược**.
- Một bảng ký tự `"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"` phục vụ được mọi cơ số từ 2 đến 36: hệ 16 chỉ dùng 16 ký tự đầu.
- **Cẩn thận tràn số:** với `n` cỡ 1000, `n³` lên tới `10^9`, vẫn vừa số nguyên 32 bit có dấu nhưng sát giới hạn; trong C# nên tính bằng `long` cho chắc.
- Hàm có sẵn của ngôn ngữ (`toString(36)` trong JS) cho chữ thường, nên vẫn phải đổi sang chữ hoa; tự viết hàm thì kiểm soát được hoàn toàn.

### Kiến thức cần có trước

- Phép chia lấy dư và chia nguyên.
- Biểu diễn số theo cơ số: giá trị `= Σ chữ_số × b^vị_trí`.
- Ví dụ quen thuộc: [168. Excel Sheet Column Title](05-toan-va-bit.md#p0168) (đổi số sang tên cột Excel, một biến thể "cơ số 26 không có chữ số 0").

### Ý tưởng và sơ đồ

Với `n = 13`: `n² = 169`, `n³ = 2197`.

```mermaid
flowchart TD
    A["169 chia 16: thương 10, dư 9 → '9'"] --> B["10 chia 16: thương 0, dư 10 → 'A'"]
    B --> C["Đọc ngược: 'A9'"]
    D["2197 chia 36: thương 61, dư 1 → '1'"] --> E["61 chia 36: thương 1, dư 25 → 'P'"]
    E --> F["1 chia 36: thương 0, dư 1 → '1'"]
    F --> G["Đọc ngược: '1P1'"]
    C --> R(["Kết quả: 'A9' + '1P1' = 'A91P1'"])
    G --> R
```

Vòng lặp đổi cơ số dùng chung cho cả hai lần gọi:

```mermaid
flowchart LR
    S["x, b"] --> Q{"x = 0?"}
    Q -- "Có" --> O(["Đảo ngược danh sách chữ số"])
    Q -- "Không" --> D["Thêm ký tự digits[x mod b]<br/>x = x div b"] --> Q
```

### Các bước giải

1. Tính `n²` và `n³` (dùng số 64 bit nếu cần).
2. Viết hàm `toBase(x, b)`: lấy dư, chia nguyên, gom ký tự, đảo ngược.
3. Trả về `toBase(n², 16) + toBase(n³, 36)`.

### Độ phức tạp

- **Thời gian:** O(log n), bằng số chữ số của hai kết quả.
- **Bộ nhớ:** O(log n) cho chuỗi trả về.

### Sau bài này bạn nên biết

- Mẫu **"chia lấy dư lặp lại"** cho mọi phép đổi cơ số, và chữ số thu được theo thứ tự từ hàng đơn vị lên.
- Trường hợp `x = 0` phải trả về `"0"` chứ không phải chuỗi rỗng (ở bài này `n ≥ 1` nên không gặp, nhưng hàm tổng quát cần xử lý).
- Luôn ước lượng độ lớn trung gian (`n³`) trước khi chọn kiểu số.

### Bài nâng cao gợi ý

- [405. Convert a Number to Hexadecimal](05-toan-va-bit.md#p0405): đổi sang hệ 16 nhưng phải xử lý cả số âm theo bù hai.
- [504. Base 7](05-toan-va-bit.md#p0504): cùng vòng lặp chia lấy dư, thêm dấu âm.
- [1017. Convert to Base -2](05-toan-va-bit.md#p1017): cơ số âm, phần dư phải được chỉnh về không âm.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](#p0043) (Math, String)
- [67. Add Binary](#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Math, String)
- [168. Excel Sheet Column Title](05-toan-va-bit.md#p0168) (Math, String)

---

## <a id="p3612"></a>3612. Process String with Special Operations I

**Độ khó:** Trung bình · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/process-string-with-special-operations-i/) · [Lời giải 4 ngôn ngữ](../../medium/3612-process-string-with-special-operations-i/)

### Bài toán hỏi gì

Đọc một chuỗi gồm chữ thường và ba ký hiệu đặc biệt, vừa đọc vừa dựng chuỗi kết quả: chữ cái thì nối vào cuối, `*` xóa ký tự cuối (nếu có), `#` nối thêm một bản sao của toàn bộ kết quả, `%` đảo ngược kết quả. Trả về kết quả cuối cùng.

### Cách nghĩ

- Chuỗi đầu vào rất ngắn, nên **mô phỏng trực tiếp** là đủ; đừng tìm cấu trúc dữ liệu phức tạp.
- Nhưng hãy để ý độ dài kết quả: mỗi `#` **nhân đôi** nó. Với chuỗi vào dài 20 thì kết quả vẫn nhỏ, còn nếu chuỗi vào dài cỡ `10^5` thì kết quả có thể lớn khủng khiếp. Đó chính là lý do có bài phiên bản II ([3614. Process String with Special Operations II](#p3614)), nơi không được dựng chuỗi.
- Chọn cấu trúc: danh sách ký tự (mảng động) cho phép nối cuối, xóa cuối trong O(1); đảo ngược và nhân đôi tốn O(độ dài), chấp nhận được.
- Hai chi tiết dễ sai:
  - `*` trên kết quả rỗng thì **không làm gì** (không được lỗi);
  - `#` phải sao chép kết quả **trước khi** nối, ví dụ `res + res`, chứ không lặp vừa đọc vừa thêm vào chính danh sách đang duyệt.

### Kiến thức cần có trước

- Thao tác trên mảng động: thêm cuối, xóa cuối, đảo ngược, nối.
- Kỹ năng mô phỏng theo quy tắc: [844. Backspace String Compare](02-hai-con-tro.md#p0844) là một ví dụ với ký tự xóa.

### Ý tưởng và sơ đồ

Ví dụ `s = "a#b%*"`:

```mermaid
flowchart LR
    A["đọc a<br/>'a'"] --> B["đọc #, nhân đôi<br/>'aa'"]
    B --> C["đọc b<br/>'aab'"]
    C --> D["đọc %, đảo ngược<br/>'baa'"]
    D --> E["đọc *, xóa cuối<br/>'ba'"]
    E --> R(["Kết quả 'ba'"])
```

Bảng quyết định cho từng ký tự:

```mermaid
flowchart TD
    C["Ký tự ch"] --> S{"ch là gì?"}
    S -- "chữ cái" --> A["Nối ch vào cuối"]
    S -- "dấu sao" --> B{"Kết quả rỗng?"}
    B -- "Có" --> N["Bỏ qua"]
    B -- "Không" --> P["Xóa ký tự cuối"]
    S -- "dấu thăng" --> D["res = res + res"]
    S -- "dấu phần trăm" --> R["Đảo ngược res"]
```

### Các bước giải

1. Khởi tạo danh sách rỗng `res`.
2. Duyệt từng ký tự và áp dụng đúng quy tắc của nó.
3. Ghép danh sách thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n · |kết quả|) trong trường hợp xấu (mỗi phép đảo hay nhân đôi tốn tuyến tính), rất nhỏ với giới hạn của bài.
- **Bộ nhớ:** O(|kết quả|).

### Sau bài này bạn nên biết

- Trước khi mô phỏng, luôn ước lượng **kích thước trạng thái**: ở đây nó có thể tăng theo hàm mũ, nên mô phỏng chỉ ổn khi đầu vào ngắn.
- Các thao tác "tự tham chiếu" như nhân đôi cần chụp lại trạng thái trước khi sửa.
- Xử lý trường hợp rỗng cho thao tác xóa.

### Bài nâng cao gợi ý

- [3614. Process String with Special Operations II](#p3614): cùng quy tắc nhưng kết quả dài tới `10^15`, chỉ hỏi một ký tự.
- [880. Decoded String at Index](#p0880): chuỗi giải mã khổng lồ, tìm ký tự thứ `k` bằng cách đi ngược theo độ dài.
- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): mô phỏng bằng ngăn xếp với thao tác xóa cuối.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Simulation, String)
- [67. Add Binary](#p0067) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Simulation, String)
- [415. Add Strings](#p0415) (Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Simulation, String)

---

## <a id="p3614"></a>3614. Process String with Special Operations II

**Độ khó:** Khó · **Tag:** String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/process-string-with-special-operations-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3614-process-string-with-special-operations-ii/)

### Bài toán hỏi gì

Cùng quy tắc với [3612. Process String with Special Operations I](#p3612) (chữ cái nối vào, `*` xóa cuối, `#` nhân đôi, `%` đảo ngược), nhưng chuỗi vào dài tới `10^5` và kết quả có thể dài tới `10^15`. Chỉ cần trả về ký tự ở vị trí `k` (đếm từ 0) của kết quả cuối, hoặc `'.'` nếu `k` vượt quá độ dài.

### Cách nghĩ

- **Ngây thơ:** dựng kết quả như bản I. Không thể: `10^15` ký tự vượt xa mọi bộ nhớ.
- **Câu hỏi then chốt:** ta không cần cả chuỗi, chỉ cần **một vị trí**. Vậy hỏi ngược: ký tự đang ở vị trí `k` sau bước cuối cùng, **trước bước đó nó ở đâu?** Lặp câu hỏi này lùi về đầu, đến lúc gặp đúng bước chữ cái đã sinh ra nó.
- Để trả lời, chỉ cần biết **độ dài** kết quả sau mỗi bước, mà độ dài thì tính rẻ: chữ cái `+1`, `*` là `−1` (không dưới 0), `#` nhân 2, `%` giữ nguyên. Đề đảm bảo độ dài cuối không quá `10^15`, và vì tối đa `n` lần xóa nên độ dài trung gian cũng vừa số 64 bit (và vừa số thực double trong JS).
- Quy tắc lùi, với `L` là độ dài **trước** bước:
  - `#`: nếu `k ≥ L` thì ký tự nằm ở bản sao, trước đó là `k − L`;
  - `%`: trước đó ở vị trí `L − 1 − k`;
  - `*`: xóa ký tự cuối không làm dịch các ký tự khác, `k` giữ nguyên;
  - chữ cái `c` nối vào vị trí `L`: nếu `k = L` thì đáp án là `c`, ngược lại `k < L` và ký tự đã có từ trước.
- Vì `k` luôn là vị trí hợp lệ của kết quả hiện tại, vòng lùi chắc chắn dừng ở một chữ cái.

### Kiến thức cần có trước

- Bản mô phỏng trực tiếp: [3612. Process String with Special Operations I](#p3612).
- Tư duy "theo dõi độ dài thay vì nội dung": [880. Decoded String at Index](#p0880).
- Giới hạn của số nguyên 64 bit và số thực double.

### Ý tưởng và sơ đồ

Ví dụ `s = "cd%#*#"`, `k = 3`. Độ dài sau từng bước: `c` 1, `d` 2, `%` 2, `#` 4, `*` 3, `#` 6. Kết quả thật là `"dcddcd"`, vị trí 3 là `d`.

```mermaid
flowchart TD
    A["Bước 6 (#), L = 3: k = 3 ≥ 3 → k = 0"] --> B["Bước 5 (*): k giữ nguyên = 0"]
    B --> C["Bước 4 (#), L = 2: k = 0 < 2 → giữ 0"]
    C --> D["Bước 3 (%), L = 2: k = 2 − 1 − 0 = 1"]
    D --> E["Bước 2 (chữ d), L = 1: k = 1 = L"]
    E --> R(["Đáp án 'd'"])
```

Hai lượt duyệt của thuật toán:

```mermaid
flowchart LR
    F["Lượt xuôi:<br/>chỉ tính độ dài sau mỗi bước"] --> K{"k ≥ độ dài cuối?"}
    K -- "Có" --> D(["Trả về '.'"])
    K -- "Không" --> B["Lượt ngược:<br/>dịch k qua từng bước"]
    B --> C(["Dừng ở chữ cái sinh ra vị trí k"])
```

### Các bước giải

1. Lượt xuôi: lưu `lens[i]` là độ dài trước bước `i`, và độ dài cuối.
2. Nếu `k ≥` độ dài cuối, trả `'.'`.
3. Lượt ngược từ bước cuối về đầu, cập nhật `k` theo quy tắc của ký tự; gặp chữ cái với `k = lens[i]` thì trả chữ cái đó.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(n) cho mảng độ dài.

### Sau bài này bạn nên biết

- Mẫu **"tính độ dài xuôi, ánh xạ vị trí ngược"** cho các chuỗi được sinh bằng quy tắc lặp và quá dài để dựng.
- Mỗi phép biến đổi cần có hàm ngược trên **vị trí**: nhân đôi thì trừ `L`, đảo thì phản chiếu `L − 1 − k`, xóa cuối thì giữ nguyên.
- Kiểm tra giới hạn kiểu số: ở JS, số nguyên chính xác tới `2^53 ≈ 9·10^15`, vừa đủ cho bài này.

### Bài nâng cao gợi ý

- [880. Decoded String at Index](#p0880): bài gốc của kỹ thuật lùi vị trí theo độ dài.
- [1545. Find Kth Bit in Nth Binary String](05-toan-va-bit.md#p1545): chuỗi sinh bằng nối, đảo và đảo bit; tìm bit thứ `k` bằng cách lùi.
- [3307. Find the K-th Character in String Game II](05-toan-va-bit.md#p3307): chuỗi nhân đôi có biến đổi, đi ngược theo bit của `k`.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Simulation, String)
- [67. Add Binary](#p0067) (Simulation, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Simulation, String)
- [415. Add Strings](#p0415) (Simulation, String)
- [537. Complex Number Multiplication](#p0537) (Simulation, String)

---

## <a id="p3675"></a>3675. Minimum Operations to Transform String

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-transform-string/) · [Lời giải 4 ngôn ngữ](../../medium/3675-minimum-operations-to-transform-string/)

### Bài toán hỏi gì

Cho một xâu chữ cái thường. Mỗi thao tác chọn một chữ cái và đẩy **mọi** lần xuất hiện của nó lên chữ cái kế tiếp trong bảng chữ cái (`'z'` quay vòng về `'a'`). Tìm số thao tác ít nhất để cả xâu thành toàn chữ `'a'`.

### Cách nghĩ

- Chữ cái chỉ đi **một chiều** (tiến lên), nên chữ `c` muốn về `'a'` phải đi hết vòng: `26 - (c - 'a')` bước.
- **Cận dưới:** chữ nhỏ nhất khác `'a'` (gọi là `c`) cần ít nhất `26 - (c - 'a')` thao tác, vì mỗi thao tác chỉ đẩy nó tối đa một bước.
- **Cận dưới này đạt được:** cứ đẩy chữ nhỏ nhất lên từng bước. Mỗi khi nó chạm tới một chữ lớn hơn có trong xâu, hai nhóm **hòa làm một**, từ đó một thao tác đẩy cả hai. Các chữ lớn hơn được "đi nhờ" miễn phí.
- Vậy đáp án chỉ phụ thuộc chữ nhỏ nhất khác `'a'`. Bài là tham lam, nhưng lập luận "cận dưới = cận trên" mới là điều cần học.

### Kiến thức cần có trước

- Xử lý ký tự qua mã: `ch - 'a'` cho vị trí trong bảng chữ cái.
- Tư duy vòng tròn (modulo 26).
- Kỹ thuật chứng minh tham lam bằng cận dưới và cách xây dựng đạt cận.

### Ý tưởng và sơ đồ

Với `s = "yz"`: chữ nhỏ nhất khác `'a'` là `'y'`, cần `26 - 24 = 2` bước.

```mermaid
flowchart LR
    A["'yz'"] -- "đẩy y" --> B["'zz'<br/>y hòa vào z"]
    B -- "đẩy z" --> C(["'aa'<br/>2 thao tác"])
```

Quy tắc tổng quát:

```mermaid
flowchart TD
    S["Duyệt xâu"] --> Q{"Có chữ khác 'a'?"}
    Q -- "Không" --> Z(["Trả về 0"])
    Q -- "Có" --> M["c = chữ nhỏ nhất khác 'a'"]
    M --> R(["Trả về 26 - (c - 'a')"])
```

Mọi chữ khác `'a'` lớn hơn `c` có khoảng cách về `'a'` ngắn hơn và nằm trên đường đi của `c`, nên không tốn thêm thao tác nào.

### Các bước giải

1. Với mỗi ký tự khác `'a'`, tính `26 - (ch - 'a')`.
2. Trả về giá trị lớn nhất (tương ứng chữ nhỏ nhất), hoặc 0 nếu xâu toàn `'a'`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi các phần tử có thể **gộp** lại và sau đó di chuyển chung, chi phí thường do phần tử "xa nhất" quyết định.
- Chứng minh tham lam gọn nhất: chỉ ra cận dưới, rồi chỉ ra một cách làm đạt đúng cận đó.
- Cẩn thận với `'a'`: nó đã đúng đích, khoảng cách là 0 chứ không phải 26.

### Bài nâng cao gợi ý

- [848. Shifting Letters](18-mang-cong-don-va-cay-fenwick.md#p0848): dịch chữ cái theo vòng với tổng dồn.
- [1974. Minimum Time to Type Word Using Special Typewriter](#p1974): di chuyển trên bảng chữ cái vòng tròn.
- [2381. Shifting Letters II](18-mang-cong-don-va-cay-fenwick.md#p2381): dịch chữ trên nhiều đoạn, cần mảng hiệu.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](#p0420) (Greedy, String)

---

## <a id="p3692"></a>3692. Majority Frequency Characters

**Độ khó:** Dễ · **Tag:** Hash Table, String, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/majority-frequency-characters/) · [Lời giải 4 ngôn ngữ](../../easy/3692-majority-frequency-characters/)

### Bài toán hỏi gì

Gom các chữ cái của chuỗi theo số lần xuất hiện: những chữ xuất hiện cùng số lần thuộc một nhóm. Trả về các chữ của nhóm **đông chữ nhất**; nếu hai nhóm đông bằng nhau thì chọn nhóm có số lần xuất hiện lớn hơn. Thứ tự chữ trong kết quả tùy ý.

### Cách nghĩ

- Bài có **hai tầng đếm**. Tầng một: mỗi chữ xuất hiện bao nhiêu lần (bảng tần suất 26 ô). Tầng hai: mỗi tần suất có bao nhiêu chữ, tức là **đảo ngược** bảng tần suất thành bảng "tần suất → danh sách chữ".
- Sau khi có bảng nhóm, việc chọn nhóm thắng là so sánh theo **cặp khóa** `(số chữ trong nhóm, tần suất)`, ưu tiên khóa đầu, hòa thì xét khóa sau. Trong Python có thể dùng `max` với `key` là tuple; ở ngôn ngữ khác viết điều kiện so sánh hai bậc.
- Không cần sắp xếp gì phức tạp: chỉ có tối đa 26 chữ nên mọi thứ sau tầng đếm đều là hằng số.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử hoặc bảng băm.
- Đảo ngược ánh xạ (từ "chữ → số lần" sang "số lần → các chữ").
- So sánh theo nhiều tiêu chí (tie-break).

### Ý tưởng và sơ đồ

Với `s = "aaabbbccdddde"`: a:3, b:3, c:2, d:4, e:1.

```mermaid
flowchart LR
    S["Chuỗi s"] --> F["Tần suất<br/>a:3, b:3, c:2, d:4, e:1"]
    F --> G["Nhóm theo tần suất<br/>3: a, b<br/>2: c<br/>4: d<br/>1: e"]
    G --> W["Nhóm đông nhất: tần suất 3<br/>(2 chữ)"]
    W --> R(["Trả về 'ab'"])
```

Quy tắc chọn nhóm khi so sánh nhóm đang xét với nhóm tốt nhất hiện tại:

```mermaid
flowchart TD
    A["Nhóm f với c chữ<br/>so với nhóm tốt nhất"] --> B{"c lớn hơn?"}
    B -- "Có" --> W["Nhóm f thành tốt nhất"]
    B -- "Không" --> C{"c bằng nhau<br/>và f lớn hơn?"}
    C -- "Có" --> W
    C -- "Không" --> K["Giữ nhóm cũ"]
```

Ví dụ `"pfpfgi"`: nhóm tần suất 2 có `p, f`, nhóm tần suất 1 có `g, i`, hòa về số chữ nên chọn tần suất lớn hơn, kết quả `"fp"` (hoặc `"pf"`).

### Các bước giải

1. Đếm số lần xuất hiện của từng chữ.
2. Dựng bảng `groups[tần suất] = các chữ`.
3. Chọn tần suất có nhiều chữ nhất, hòa thì lấy tần suất lớn hơn.
4. Nối các chữ của nhóm đó thành chuỗi (ở đây theo thứ tự bảng chữ cái).

### Độ phức tạp

- **Thời gian:** O(n + 26): một lượt đếm, phần còn lại chỉ trên 26 chữ.
- **Bộ nhớ:** O(26).

### Sau bài này bạn nên biết

- Mẫu **"đếm của đếm"**: sau khi đếm tần suất, đếm tiếp xem mỗi tần suất xuất hiện bao nhiêu lần.
- Tie-break nhiều tầng nên viết thành một khóa so sánh dạng tuple để tránh lỗi điều kiện.
- Khi đề cho phép "thứ tự tùy ý", hãy chọn một thứ tự cố định (ví dụ bảng chữ cái) để kết quả dễ kiểm tra.

### Bài nâng cao gợi ý

- [1207. Unique Number of Occurrences](01-mang-va-bang-bam.md#p1207): kiểm tra các tần suất có khác nhau không, cũng là "đếm của đếm".
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451): sắp xếp chữ theo tần suất, có thể dùng gom nhóm theo tần suất (bucket).
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347): bucket theo tần suất để lấy k phần tử phổ biến nhất.
- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): sắp xếp với tie-break hai tầng theo tần suất rồi giá trị.

### Bài liên quan (cùng tag)

- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Counting, Hash Table, String)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Counting, Hash Table, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Hash Table, String)

---

## <a id="p3707"></a>3707. Equal Score Substrings

**Độ khó:** Dễ · **Tag:** String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/equal-score-substrings/) · [Lời giải 4 ngôn ngữ](../../easy/3707-equal-score-substrings/)

### Bài toán hỏi gì

Mỗi chữ cái có điểm bằng vị trí của nó trong bảng chữ cái (`a` = 1, ..., `z` = 26). Hỏi có thể cắt chuỗi thành một phần trái và một phần phải, cả hai khác rỗng, sao cho tổng điểm hai phần bằng nhau hay không.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí cắt, cộng lại điểm của phần trái và phần phải: O(n²). Với chuỗi ngắn thì vẫn chạy được, nhưng ta làm tốt hơn dễ dàng.
- **Quan sát:** tổng phần phải = tổng cả chuỗi − tổng phần trái. Hai phần bằng nhau khi và chỉ khi **tổng phần trái bằng đúng một nửa tổng**, tức `2 · trái = tổng`.
- Vậy chỉ cần tính tổng một lần, rồi kéo dần điểm cắt từ trái sang phải, cộng dồn phần trái (đây chính là **tổng tiền tố**).
- Dùng `2 · trái = tổng` thay vì `trái = tổng / 2` để không phải lo tổng lẻ và phép chia nguyên.

### Kiến thức cần có trước

- Tổng tiền tố: tổng một đoạn bằng hiệu hai tổng tiền tố.
- Đổi ký tự thành số: `ord(c) − ord('a') + 1`.

### Ý tưởng và sơ đồ

Ví dụ `s = "adcb"`: điểm `[1, 4, 3, 2]`, tổng 10.

```mermaid
flowchart LR
    A["Cắt sau 'a':<br/>trái = 1, 2·1 khác 10"] --> B["Cắt sau 'd':<br/>trái = 5, 2·5 = 10"]
    B --> R(["true"])
```

Với `"bace"`: điểm `[2, 1, 3, 5]`, tổng 11 là số lẻ nên không điểm cắt nào thỏa, kết quả `false`.

```mermaid
flowchart TD
    S["Tính tổng T"] --> L["trái = 0"]
    L --> K{"Còn điểm cắt<br/>(phải khác rỗng) ?"}
    K -- "Có" --> U["trái += điểm ký tự kế"]
    U --> Q{"2 · trái = T ?"}
    Q -- "Có" --> Y(["true"])
    Q -- "Không" --> K
    K -- "Không" --> N(["false"])
```

### Các bước giải

1. Tính tổng điểm `T` của cả chuỗi.
2. Duyệt các ký tự trừ ký tự cuối (để phần phải không rỗng), cộng điểm vào `trái`.
3. Nếu `2 · trái = T` thì trả về `true`.
4. Hết vòng lặp thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Chia thành hai phần có tổng bằng nhau" thường quy về "tổng tiền tố bằng một nửa tổng".
- Nhân hai vế thay vì chia để tránh lỗi làm tròn với tổng lẻ.
- Nhớ điều kiện khác rỗng: không xét điểm cắt ở hai đầu.

### Bài nâng cao gợi ý

- [724. Find Pivot Index](18-mang-cong-don-va-cay-fenwick.md#p0724): cùng ý tưởng tổng trái so với tổng phải, có loại trừ phần tử giữa.
- [2270. Number of Ways to Split Array](18-mang-cong-don-va-cay-fenwick.md#p2270): đếm điểm cắt thỏa bất đẳng thức giữa hai phần.
- [1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013): mở rộng ra ba phần bằng nhau.

### Bài liên quan (cùng tag)

- [848. Shifting Letters](18-mang-cong-don-va-cay-fenwick.md#p0848) (Prefix Sum, String)
- [903. Valid Permutations for DI Sequence](10-quy-hoach-dong.md#p0903) (Prefix Sum, String)
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Prefix Sum, String)
- [1208. Get Equal Substrings Within Budget](03-cua-so-truot.md#p1208) (Prefix Sum, String)
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371) (Prefix Sum, String)
- [1422. Maximum Score After Splitting a String](#p1422) (Prefix Sum, String)

---

## <a id="p3713"></a>3713. Longest Balanced Substring I

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Counting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-balanced-substring-i/) · [Lời giải 4 ngôn ngữ](../../medium/3713-longest-balanced-substring-i/)

### Bài toán hỏi gì

Một chuỗi con được gọi là cân bằng nếu mọi chữ cái khác nhau có mặt trong nó đều xuất hiện cùng số lần. Tìm độ dài chuỗi con cân bằng dài nhất của một chuỗi chữ thường (độ dài cỡ một nghìn).

### Cách nghĩ

- **Ngây thơ:** có O(n²) chuỗi con, mỗi chuỗi kiểm tra lại từ đầu tốn O(n): tổng O(n³), khoảng 10^9 bước, quá chậm.
- **Ràng buộc nhỏ** (n ≈ 1000) cho phép O(n²) chuỗi con, miễn là mỗi lần kiểm tra là O(1). Cố định điểm đầu `i`, kéo dài điểm cuối `j` từng ký tự và **cập nhật tăng dần** các thông tin cần thiết.
- **Kiểm tra O(1) bằng cách nào?** Giữ ba đại lượng: bảng đếm 26 chữ, `distinct` (số chữ khác nhau) và `top` (số lần lớn nhất). Chuỗi cân bằng khi và chỉ khi `top · distinct = độ dài`.
- **Vì sao đúng?** Độ dài là tổng các số đếm; mỗi số đếm ≤ `top`, nên tổng ≤ `top · distinct`, và dấu bằng xảy ra khi và chỉ khi mọi số đếm đều bằng `top`.
- Khi kéo dài `j`, `top` chỉ có thể tăng, nên cập nhật bằng `max` là đủ.

### Kiến thức cần có trước

- Đếm tần suất bằng mảng 26 phần tử.
- Kỹ thuật cố định điểm đầu, kéo dài điểm cuối và cập nhật tăng dần: [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003).

### Ý tưởng và sơ đồ

Ví dụ `s = "abbac"`, điểm đầu `i = 0`:

```mermaid
flowchart LR
    A["'a': a1<br/>top 1 · distinct 1 = 1 ✓"] --> B["'ab': a1 b1<br/>1 · 2 = 2 ✓"]
    B --> C["'abb': a1 b2<br/>2 · 2 = 4 khác 3"]
    C --> D["'abba': a2 b2<br/>2 · 2 = 4 ✓"]
    D --> E["'abbac': a2 b2 c1<br/>2 · 3 = 6 khác 5"]
```

Đáp án 4 với chuỗi `"abba"`. Bước cập nhật khi thêm một ký tự:

```mermaid
flowchart TD
    S["Thêm s[j]"] --> Q{"cnt[s[j]] đang là 0 ?"}
    Q -- "Có" --> D["distinct += 1"]
    Q -- "Không" --> C["giữ distinct"]
    D --> U["cnt[s[j]] += 1<br/>top = max(top, cnt[s[j]])"]
    C --> U
    U --> K{"top · distinct = j - i + 1 ?"}
    K -- "Có" --> B(["Cập nhật đáp án"])
    K -- "Không" --> N(["Sang j kế tiếp"])
```

### Các bước giải

1. Với mỗi điểm đầu `i`: đặt lại bảng đếm, `distinct = 0`, `top = 0`.
2. Với mỗi điểm cuối `j ≥ i`: cập nhật số đếm của `s[j]`, `distinct` và `top`.
3. Nếu `top · distinct = j − i + 1` thì cập nhật đáp án.

### Độ phức tạp

- **Thời gian:** O(n²).
- **Bộ nhớ:** O(1) (26 bộ đếm).

### Sau bài này bạn nên biết

- "Mọi số đếm bằng nhau" tương đương "max · số loại = tổng": một bất biến kiểm tra O(1) rất tiện.
- Với n cỡ vài nghìn, O(n²) với cập nhật tăng dần thường là lời giải mong đợi.
- Khi bảng chữ cái nhỏ hơn nhiều (chỉ vài chữ), có thể làm O(n) bằng tổng tiền tố, như phần II.

### Bài nâng cao gợi ý

- [3714. Longest Balanced Substring II](#p3714): cùng định nghĩa, chuỗi chỉ có ba chữ và dài hơn nhiều, cần tổng tiền tố.
- [395. Longest Substring with At Least K Repeating Characters](17-sap-xep-heap-chia-de-tri.md#p0395): chuỗi con dài nhất với điều kiện về số lần xuất hiện.
- [1224. Maximum Equal Frequency](01-mang-va-bang-bam.md#p1224): điều kiện "mọi tần suất bằng nhau" trên tiền tố, theo dõi tần suất của tần suất.

### Bài liên quan (cùng tag)

- [2014. Longest Subsequence Repeated k Times](#p2014) (Counting, Enumeration, Hash Table, String)
- [3389. Minimum Operations to Make Character Frequencies Equal](10-quy-hoach-dong.md#p3389) (Counting, Enumeration, Hash Table, String)
- [3664. Two-Letter Card Game](01-mang-va-bang-bam.md#p3664) (Counting, Enumeration, Hash Table, String)
- [3720. Lexicographically Smallest Permutation Greater Than Target](#p3720) (Counting, Enumeration, Hash Table, String)
- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, Hash Table, String)

---

## <a id="p3714"></a>3714. Longest Balanced Substring II

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-balanced-substring-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3714-longest-balanced-substring-ii/)

### Bài toán hỏi gì

Cùng định nghĩa "cân bằng" như phần I (mọi chữ cái có mặt đều xuất hiện số lần bằng nhau), nhưng chuỗi chỉ gồm ba chữ `a`, `b`, `c` và dài tới khoảng 10^5. Tìm độ dài chuỗi con cân bằng dài nhất.

### Cách nghĩ

- **Lời giải phần I** là O(n²), khoảng 10^10 bước ở đây: không được.
- **Bảng chữ cái chỉ có ba chữ** là gợi ý lớn: một chuỗi con cân bằng chỉ có thể chứa **đúng 1, 2 hoặc 3** chữ khác nhau. Tách thành ba trường hợp, mỗi trường hợp là một mẫu quen thuộc.
- **Một chữ:** chính là dãy ký tự giống nhau liên tiếp dài nhất.
- **Hai chữ `x`, `y`, không có `z`:** đây là bài "số 0 bằng số 1" quen thuộc. Gọi `cx`, `cy`, `cz` là số đếm trên tiền tố. Đoạn `(j, i]` có số `x` bằng số `y` khi `cx − cy` ở hai tiền tố bằng nhau; đoạn không chứa `z` khi `cz` ở hai tiền tố bằng nhau. Vậy dùng **khóa `(cx − cy, cz)`** và nhớ vị trí đầu tiên của mỗi khóa.
- **Ba chữ:** số đếm ba chữ bằng nhau trên đoạn khi cả `ca − cb` lẫn `cb − cc` giống nhau ở hai tiền tố: **khóa `(ca − cb, cb − cc)`**.
- **Vì sao không đếm nhầm?** Khóa lặp lại với đoạn khác rỗng nghĩa là các chữ liên quan tăng đều nhau và không đều bằng 0, nên các chữ đó thật sự có mặt. Mỗi chuỗi con cân bằng rơi đúng vào trường hợp ứng với tập chữ của nó.
- Để đoạn dài nhất, ta lưu **vị trí đầu tiên** của mỗi khóa (khóa `(0, 0)` ở vị trí `−1`).

### Kiến thức cần có trước

- Tổng tiền tố kết hợp bảng băm "vị trí đầu tiên của khóa": [525. Contiguous Array](18-mang-cong-don-va-cay-fenwick.md#p0525).
- Định nghĩa và lời giải O(n²) của [3713. Longest Balanced Substring I](#p3713).

### Ý tưởng và sơ đồ

Phân tích theo số chữ có mặt:

```mermaid
flowchart TD
    S["Chuỗi con cân bằng"] --> A{"Có mấy chữ khác nhau ?"}
    A -- "1" --> R1["Dãy ký tự giống nhau dài nhất"]
    A -- "2: x, y" --> R2["Khóa (cx - cy, cz)<br/>làm cho 3 cặp ab, ac, bc"]
    A -- "3" --> R3["Khóa (ca - cb, cb - cc)"]
    R1 --> M(["Lấy max của cả ba"])
    R2 --> M
    R3 --> M
```

Ví dụ `s = "aabcc"`, trường hợp ba chữ:

```mermaid
flowchart LR
    P0["tiền tố 0<br/>(0, 0)"] --> P1["'a'<br/>(1, 0)"]
    P1 --> P2["'aa'<br/>(2, 0)"]
    P2 --> P3["'aab'<br/>(1, 1)"]
    P3 --> P4["'aabc'<br/>(1, 0) lặp lại tiền tố 1"]
    P4 --> P5["'aabcc'<br/>(1, -1)"]
```

Khóa `(1, 0)` xuất hiện ở tiền tố 1 và 4, nên đoạn `"abc"` (độ dài 3) cân bằng. Trường hợp hai chữ và một chữ ở ví dụ này chỉ cho tối đa 2, đáp án là 3.

### Các bước giải

1. Quét một lượt tìm dãy ký tự giống nhau dài nhất.
2. Với mỗi cặp chữ `(x, y)`: quét tiền tố với khóa `(cx − cy, cz)`; khóa đã có thì cập nhật đáp án bằng `i − first[khóa]`, chưa có thì lưu `first[khóa] = i`.
3. Làm tương tự với khóa `(ca − cb, cb − cc)`.
4. Trả về độ dài lớn nhất.

Trong JS/TS/C#, khóa hai thành phần được mã hóa thành một số (dịch hiệu số thêm `n` cho không âm); trong C# phải dùng `long` vì tích có thể vượt 2^31.

### Độ phức tạp

- **Thời gian:** O(n), năm lượt quét với bảng băm.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- "Các số đếm bằng nhau trên đoạn" quy về "các hiệu số đếm bằng nhau ở hai tiền tố".
- Thêm một thành phần vào khóa (ở đây `cz`) là cách gọn để ép điều kiện "đoạn không chứa chữ này".
- Bảng chữ cái nhỏ cho phép tách bài theo tập chữ có mặt; với 26 chữ thì cách này bùng nổ tổ hợp.

### Bài nâng cao gợi ý

- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): khóa tiền tố là mặt nạ chẵn lẻ.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): nền tảng của mẫu "tiền tố + bảng băm".
- [1124. Longest Well-Performing Interval](18-mang-cong-don-va-cay-fenwick.md#p1124): đoạn dài nhất với điều kiện trên hiệu số đếm.

### Bài liên quan (cùng tag)

- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Hash Table, Prefix Sum, String)
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371) (Hash Table, Prefix Sum, String)
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Hash Table, Prefix Sum, String)
- [1737. Change Minimum Characters to Satisfy One of Three Conditions](18-mang-cong-don-va-cay-fenwick.md#p1737) (Hash Table, Prefix Sum, String)
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915) (Hash Table, Prefix Sum, String)
- [1930. Unique Length-3 Palindromic Subsequences](02-hai-con-tro.md#p1930) (Hash Table, Prefix Sum, String)

---

## <a id="p3720"></a>3720. Lexicographically Smallest Permutation Greater Than Target

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Greedy, Counting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/) · [Lời giải 4 ngôn ngữ](../../medium/3720-lexicographically-smallest-permutation-greater-than-target/)

### Bài toán hỏi gì

Sắp xếp lại các chữ cái của `s` để được chuỗi nhỏ nhất theo thứ tự từ điển mà vẫn **lớn hơn hẳn** chuỗi `target` cùng độ dài. Nếu mọi cách sắp xếp đều không lớn hơn `target`, trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị rồi chọn: n! cách, không thể với n tới 300.
- **Cấu trúc của chuỗi lớn hơn:** `x > target` khi và chỉ khi tại vị trí đầu tiên `i` hai chuỗi khác nhau thì `x[i] > target[i]`. Vậy đáp án luôn có dạng `target[:i] + c + phần còn lại` với `c > target[i]`.
- **Ba lựa chọn tham lam:**
  - **`i` càng lớn càng tốt**: giữ chung tiền tố dài hơn luôn cho chuỗi nhỏ hơn (với tiền tố ngắn hơn, ở vị trí khác nhau đầu tiên nó đã dùng chữ lớn hơn `target`).
  - với `i` đã chọn, `c` là **chữ nhỏ nhất còn lại lớn hơn `target[i]`**;
  - phần còn lại xếp **tăng dần**.
- **Điều kiện khả thi:** `target[:i]` phải ghép được từ các chữ của `s`. Tìm một lần tiền tố ghép được dài nhất `p`, rồi thử `i` từ `min(p, n − 1)` giảm dần, mỗi lần lùi thì **trả lại** chữ `target[i]` vào bảng đếm. `i` đầu tiên có chữ lớn hơn dùng được chính là đáp án.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển.
- Hoán vị kế tiếp: [31. Next Permutation](02-hai-con-tro.md#p0031).
- Bảng đếm 26 chữ cái.

### Ý tưởng và sơ đồ

Ví dụ `s = "abc"`, `target = "bba"`:

```mermaid
flowchart TD
    A["Đếm s: a1 b1 c1"] --> B["Ghép tiền tố target:<br/>'b' được, 'b' lần hai hết → p = 1"]
    B --> C["i = 1: còn a1 c1<br/>cần chữ lớn hơn 'b' → 'c'"]
    C --> D["Còn lại 'a', xếp tăng dần"]
    D --> R(["'b' + 'c' + 'a' = 'bca'"])
```

Ví dụ không có đáp án `s = "baba"`, `target = "bbaa"`: cả tiền tố dài 4 ghép được, nhưng ở mọi `i` không còn chữ nào lớn hơn `target[i]`:

```mermaid
flowchart LR
    I3["i = 3: còn {a}<br/>cần lớn hơn 'a': không"] --> I2["i = 2: còn {a, a}<br/>không"]
    I2 --> I1["i = 1: còn {a, a, b}<br/>cần lớn hơn 'b': không"]
    I1 --> I0["i = 0: còn {a, a, b, b}<br/>không"]
    I0 --> R(["Trả về chuỗi rỗng"])
```

### Các bước giải

1. Đếm chữ cái của `s`; tiêu thụ lần lượt `target[0], target[1], ...` khi còn đủ chữ để được `p`.
2. Với `i` từ `min(p, n − 1)` về 0: nếu `i < p`, trả `target[i]` lại bảng đếm; tìm chữ nhỏ nhất `c > target[i]` còn trong bảng.
3. Tìm được thì trả về `target[:i] + c + các chữ còn lại theo thứ tự tăng`.
4. Không `i` nào được thì trả về chuỗi rỗng.

### Độ phức tạp

- **Thời gian:** O(26 · n).
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- "Nhỏ nhất nhưng lớn hơn X": giữ tiền tố chung dài nhất, tăng tối thiểu tại một vị trí, phần sau nhỏ nhất có thể. Đây cũng là tư duy của hoán vị kế tiếp.
- Duyệt `i` giảm dần và trả chữ lại bảng đếm giúp tránh tính lại từ đầu.
- Nhớ rằng tiền tố phải **ghép được** từ các chữ sẵn có, không chỉ so sánh chuỗi.

### Bài nâng cao gợi ý

- [556. Next Greater Element III](05-toan-va-bit.md#p0556): hoán vị kế tiếp trên chữ số.
- [60. Permutation Sequence](05-toan-va-bit.md#p0060): xây hoán vị thứ k theo từng vị trí với bảng đếm.
- [1830. Minimum Number of Operations to Make String Sorted](05-toan-va-bit.md#p1830): đếm số hoán vị nhỏ hơn một chuỗi.

### Bài liên quan (cùng tag)

- [767. Reorganize String](11-tham-lam.md#p0767) (Counting, Greedy, Hash Table, String)
- [1400. Construct K Palindrome Strings](#p1400) (Counting, Greedy, Hash Table, String)
- [2014. Longest Subsequence Repeated k Times](#p2014) (Counting, Enumeration, Hash Table, String)
- [2131. Longest Palindrome by Concatenating Two Letter Words](11-tham-lam.md#p2131) (Counting, Greedy, Hash Table, String)
- [2182. Construct String With Repeat Limit](#p2182) (Counting, Greedy, Hash Table, String)
- [2384. Largest Palindromic Number](#p2384) (Counting, Greedy, Hash Table, String)

---

## <a id="p3734"></a>3734. Lexicographically Smallest Palindromic Permutation Greater Than Target

**Độ khó:** Khó · **Tag:** Two Pointers, String, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/) · [Lời giải 4 ngôn ngữ](../../hard/3734-lexicographically-smallest-palindromic-permutation-greater-than-target/)

### Bài toán hỏi gì

Sắp xếp lại các chữ cái của `s` thành một **chuỗi đối xứng** lớn hơn hẳn `target` theo thứ tự từ điển và nhỏ nhất có thể. Trả về chuỗi đó, hoặc chuỗi rỗng nếu không có.

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị đối xứng rồi lọc, số lượng bùng nổ theo giai thừa.
- **Giảm bậc tự do:** chuỗi đối xứng được xác định bởi **nửa đầu** (cộng chữ giữa nếu độ dài lẻ, chữ này bị ép là chữ có số lần lẻ). Nửa đầu dùng đúng một nửa số lượng mỗi chữ. Trước hết kiểm tra: có quá một chữ xuất hiện lẻ lần thì không có chuỗi đối xứng nào.
- **Chuỗi lớn hơn target khác target lần đầu ở đâu?** Có hai khả năng:
  1. Nửa đầu chép y hệt nửa đầu của `target`. Khi đó cả chuỗi đã cố định; chỉ cần so sánh trực tiếp.
  2. Khác lần đầu tại vị trí `i` trong nửa đầu, với chữ cái lớn hơn `target[i]`. Phần sau `i` của nửa đầu được tự do: xếp tăng dần để nhỏ nhất.
- **Chọn `i` nào?** Ứng viên có `i` lớn hơn trùng với `target` dài hơn, nên nhỏ hơn mọi ứng viên có `i` nhỏ hơn. Do đó thử trường hợp 1 trước, rồi `i` từ phải sang trái; thành công đầu tiên là đáp án.
- Tại mỗi `i`, tiền tố `target[0..i)` phải dựng được từ số lượng nửa đầu; ta tính trước tiền tố dài nhất dựng được, chỉ thử các `i` không vượt nó.

### Kiến thức cần có trước

- Điều kiện để có hoán vị đối xứng: tối đa một chữ lẻ lần.
- Hoán vị kế tiếp theo thứ tự từ điển: [31. Next Permutation](02-hai-con-tro.md#p0031).
- Phiên bản không yêu cầu đối xứng: [3720. Lexicographically Smallest Permutation Greater Than Target](#p3720).

### Ý tưởng và sơ đồ

Ví dụ `s = "abcabcd"`, `target = "abcdcba"`: nửa đầu dùng `a, b, c`, chữ giữa là `d`.

```mermaid
flowchart TD
    A["Chép nửa đầu abc → abcdcba<br/>bằng target, không lớn hơn"] --> B["i = 2: giữ ab, cần chữ > c<br/>còn lại chỉ có c → thất bại"]
    B --> C["i = 1: giữ a, cần chữ > b<br/>chọn c, phần còn lại b"]
    C --> R(["nửa đầu acb → acbdbca"])
```

Thứ tự thử các ứng viên:

```mermaid
flowchart LR
    S{"Có thể đối xứng?"} -- "không" --> E1(["Trả về rỗng"])
    S -- "có" --> F{"Chép được cả nửa đầu<br/>và kết quả > target?"}
    F -- "có" --> R1(["Trả về"])
    F -- "không" --> G["i từ phải sang trái"]
    G --> H{"Còn chữ > target[i]?"}
    H -- "có" --> R2(["Chữ đó + phần còn lại tăng dần,<br/>lật gương"])
    H -- "không" --> G
    G -- "hết i" --> E2(["Trả về rỗng"])
```

### Các bước giải

1. Đếm chữ cái; nếu số chữ lẻ lần nhiều hơn `n mod 2` thì trả về `""`.
2. Lấy chữ giữa (nếu có) và số lượng nửa đầu `half[c] = cnt[c] / 2`; `h = n / 2`.
3. Tìm `p`: tiền tố dài nhất của `target` (tối đa `h`) dựng được từ `half`.
4. Nếu `p = h`: dựng chuỗi từ `target[0..h)`, trả về nếu lớn hơn `target`.
5. Với `i` từ `min(p, h − 1)` về 0: trừ số lượng của `target[0..i)`, tìm chữ nhỏ nhất lớn hơn `target[i]` còn lại; nếu có, nối các chữ còn lại tăng dần, lật gương và trả về.
6. Không ứng viên nào thì trả về `""`.

### Độ phức tạp

- **Thời gian:** O(n² + 26·n) với n ≤ 300: mỗi vị trí `i` dựng lại bảng đếm.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Với chuỗi đối xứng, hãy làm việc trên nửa đầu; nửa sau chỉ là bản lật gương.
- Mẫu "nhỏ nhất mà lớn hơn target": liệt kê vị trí khác biệt đầu tiên, từ phải sang trái; tại đó đặt chữ nhỏ nhất lớn hơn, phần sau xếp tăng dần.
- Đừng quên trường hợp nửa đầu trùng hoàn toàn: phần chữ giữa và nửa sau vẫn có thể làm chuỗi lớn hơn `target`.

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): hoán vị kế tiếp, cùng tư duy "vị trí khác biệt đầu tiên từ phải".
- [3720. Lexicographically Smallest Permutation Greater Than Target](#p3720): bài anh em không cần đối xứng.
- [564. Find the Closest Palindrome](05-toan-va-bit.md#p0564): xây chuỗi đối xứng từ nửa đầu và xét các ứng viên lân cận.
- [1842. Next Palindrome Using Same Digits](https://leetcode.com/problems/next-palindrome-using-same-digits/): hoán vị kế tiếp trên nửa đầu của một số đối xứng.

### Bài liên quan (cùng tag)

- [2014. Longest Subsequence Repeated k Times](#p2014) (Enumeration, String, Two Pointers)
- [3403. Find the Lexicographically Largest String From the Box I](02-hai-con-tro.md#p3403) (Enumeration, String, Two Pointers)
- [3503. Longest Palindrome After Substring Concatenation I](#p3503) (Enumeration, String, Two Pointers)
- [5. Longest Palindromic Substring](#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](#p0028) (String, Two Pointers)
- [125. Valid Palindrome](02-hai-con-tro.md#p0125) (String, Two Pointers)

---

## <a id="p3750"></a>3750. Minimum Number of Flips to Reverse Binary String

**Độ khó:** Dễ · **Tag:** Math, Two Pointers, String, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/) · [Lời giải 4 ngôn ngữ](../../easy/3750-minimum-number-of-flips-to-reverse-binary-string/)

### Bài toán hỏi gì

Viết `n` ở dạng nhị phân (không có số 0 đứng đầu). Hỏi cần lật ít nhất bao nhiêu bit để chuỗi này trở thành chuỗi đảo ngược của chính nó lúc ban đầu.

### Cách nghĩ

- **Đích đã cố định:** chuỗi đích là đảo ngược của chuỗi **gốc**, không thay đổi trong lúc ta lật. Vị trí `i` phải trở thành bit gốc ở vị trí đối xứng `L − 1 − i`.
- Mỗi lần lật chỉ ảnh hưởng một vị trí, nên các vị trí độc lập nhau: vị trí `i` cần lật đúng một lần nếu `s[i] ≠ s[L−1−i]`, ngược lại không cần.
- Đây chính là đếm số vị trí "không đối xứng", giống phép kiểm tra palindrome bằng hai con trỏ.
- Nhận xét phụ: các chỗ lệch đi theo cặp (`i` và `L−1−i` cùng lệch), nên đáp án luôn chẵn. Bit giữa (khi L lẻ) không bao giờ phải lật.

### Kiến thức cần có trước

- Đổi số sang chuỗi nhị phân.
- Kỹ thuật hai con trỏ đối xứng như khi kiểm tra palindrome ([9. Palindrome Number](05-toan-va-bit.md#p0009)).

### Ý tưởng và sơ đồ

Với `n = 10`, chuỗi là `1010`, đảo ngược là `0101`:

```mermaid
flowchart LR
    P0["i=0: '1' vs '0'<br/>lệch"] --> P1["i=1: '0' vs '1'<br/>lệch"]
    P1 --> P2["i=2: '1' vs '0'<br/>lệch"]
    P2 --> P3["i=3: '0' vs '1'<br/>lệch"]
    P3 --> R(["4 lần lật"])
```

Với `n = 7` (`111`), mọi cặp đối xứng đều bằng nhau nên đáp án là 0.

```mermaid
flowchart TD
    A["Vị trí i"] --> Q{"s[i] == s[L-1-i]?"}
    Q -- "Có" --> K["Giữ nguyên"]
    Q -- "Không" --> F["Lật 1 lần"]
```

### Các bước giải

1. Lấy chuỗi nhị phân `s` của `n`, độ dài `L`.
2. Đếm số `i` có `s[i] != s[L−1−i]`.
3. Trả về số đếm được.

### Độ phức tạp

- **Thời gian:** O(log n), số bit của n.
- **Bộ nhớ:** O(log n) cho chuỗi.

### Sau bài này bạn nên biết

- Đọc kỹ đích được định nghĩa theo chuỗi **ban đầu** hay chuỗi **đang thay đổi**; ở đây là ban đầu nên bài rất đơn giản.
- Khi các thao tác độc lập theo vị trí, chi phí tối thiểu là số vị trí khác đích.
- Có thể làm trực tiếp trên bit (so bit thứ `i` và bit thứ `L−1−i`) mà không cần chuỗi.

### Bài nâng cao gợi ý

- [9. Palindrome Number](05-toan-va-bit.md#p0009): kiểm tra số đối xứng, cùng ý so sánh hai đầu.
- [190. Reverse Bits](05-toan-va-bit.md#p0190): thao tác đảo bit trên số 32 bit.
- [1312. Minimum Insertion Steps to Make a String Palindrome](10-quy-hoach-dong.md#p1312): biến chuỗi thành đối xứng bằng phép chèn, cần quy hoạch động.

### Bài liên quan (cùng tag)

- [67. Add Binary](#p0067) (Bit Manipulation, Math, String)
- [405. Convert a Number to Hexadecimal](05-toan-va-bit.md#p0405) (Bit Manipulation, Math, String)
- [556. Next Greater Element III](05-toan-va-bit.md#p0556) (Math, String, Two Pointers)
- [5. Longest Palindromic Substring](#p0005) (String, Two Pointers)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)

---

## <a id="p3760"></a>3760. Maximum Substrings With Distinct Start

**Độ khó:** Trung bình · **Tag:** Hash Table, String · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-substrings-with-distinct-start/) · [Lời giải 4 ngôn ngữ](../../medium/3760-maximum-substrings-with-distinct-start/)

### Bài toán hỏi gì

Cắt chuỗi thành càng nhiều đoạn liên tiếp càng tốt sao cho không có hai đoạn nào bắt đầu bằng cùng một ký tự. Trả về số đoạn lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt điểm cắt, 2^(n−1) khả năng. Rõ ràng không cần thiết.
- **Tìm cận trên:** mỗi đoạn được "đại diện" bởi ký tự đầu của nó, và các ký tự đầu phải khác nhau. Vậy số đoạn **không thể vượt quá** số ký tự phân biệt trong chuỗi.
- **Cận trên có đạt được không?** Cắt ngay tại **lần xuất hiện đầu tiên** của mỗi ký tự. Các vị trí đó đều là ký tự khác nhau, và vị trí 0 luôn là lần xuất hiện đầu tiên của `s[0]`, nên đoạn đầu tiên hợp lệ. Ta nhận được đúng (số ký tự phân biệt) đoạn.
- Cận trên trùng với một cấu trúc cụ thể, nên đó là đáp án. Đây là kiểu lập luận "chặn trên + xây dựng" rất hay gặp với bài tham lam.

### Kiến thức cần có trước

- Tập hợp (set) để đếm phần tử phân biệt.
- Lập luận cận trên và cấu trúc đạt cận: thường gặp trong các bài tham lam như [763. Partition Labels](11-tham-lam.md#p0763).

### Ý tưởng và sơ đồ

Ví dụ `s = "abab"`: ký tự phân biệt là `a`, `b`.

```mermaid
flowchart LR
    A["a: lần đầu ở 0<br/>bắt đầu đoạn 1"] --> B["b: lần đầu ở 1<br/>bắt đầu đoạn 2"]
    B --> C["a, b sau đó<br/>đã xuất hiện: nối vào đoạn 2"]
    C --> R(["'a' | 'bab': 2 đoạn"])
```

Hai mặt của lập luận:

```mermaid
flowchart TD
    U["Cận trên: mỗi đoạn một ký tự đầu khác nhau<br/>số đoạn ≤ số ký tự phân biệt"] --> E(["Đáp án = số ký tự phân biệt"])
    L["Xây dựng: cắt tại lần đầu của mỗi ký tự<br/>đạt đúng số ký tự phân biệt"] --> E
```

### Các bước giải

1. Đưa mọi ký tự của `s` vào một tập hợp.
2. Trả về kích thước tập hợp.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), tối đa 26 chữ cái.

### Sau bài này bạn nên biết

- Trước khi viết thuật toán phức tạp, hãy tìm **cận trên** rồi thử **xây dựng** lời giải đạt cận.
- "Lần xuất hiện đầu tiên" là điểm cắt tự nhiên khi điều kiện nói về ký tự mở đầu đoạn.
- Một bài "Medium" có thể chỉ cần một dòng nếu nhìn đúng cấu trúc.

### Bài nâng cao gợi ý

- [763. Partition Labels](11-tham-lam.md#p0763): cắt nhiều đoạn nhất sao cho mỗi ký tự chỉ nằm trong một đoạn, cần lần xuất hiện cuối.
- [2405. Optimal Partition of String](11-tham-lam.md#p2405): cắt ít đoạn nhất sao cho mỗi đoạn không có ký tự lặp.
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387): luyện đếm và vị trí xuất hiện của ký tự.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)

---

## <a id="p3784"></a>3784. Minimum Deletion Cost to Make All Characters Equal

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/) · [Lời giải 4 ngôn ngữ](../../medium/3784-minimum-deletion-cost-to-make-all-characters-equal/)

### Bài toán hỏi gì

Mỗi ký tự của một chuỗi có một giá phải trả nếu muốn xóa nó. Ta xóa một số ký tự sao cho phần còn lại khác rỗng và chỉ gồm một loại chữ cái lặp lại. Tìm tổng chi phí xóa nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập ký tự bị xóa, có 2^n khả năng. Vô vọng ngay cả với n nhỏ.
- **Đổi góc nhìn: hỏi cái gì được giữ lại.** Chuỗi cuối cùng chỉ gồm một chữ cái `c`. Mọi ký tự khác `c` bắt buộc phải xóa. Còn các bản sao của `c` thì sao? Xóa chúng chỉ tốn thêm tiền mà không giúp gì, nên **giữ hết**.
- Như vậy, một khi đã chọn `c`, chi phí bị khóa cứng: `tổng chi phí - tổng chi phí các vị trí chứa c`.
- Bài toán tối ưu trên 2^n tập con co lại thành **duyệt 26 chữ cái** (mẫu Enumeration): giữ chữ cái có tổng chi phí lớn nhất.
- Vì đề yêu cầu chuỗi còn lại khác rỗng, ta chỉ xét chữ cái thực sự xuất hiện; tự nhiên thỏa vì ta chỉ cộng dồn những chữ có mặt.

### Kiến thức cần có trước

- Bảng băm hoặc mảng đếm theo ký tự: [1. Two Sum](01-mang-va-bang-bam.md#p0001) (mẫu tra cứu bằng bảng băm).
- Ý tưởng "tối thiểu phần bỏ đi = tổng trừ tối đa phần giữ lại".

### Ý tưởng và sơ đồ

Với `s = "aabaac"`, `cost = [1, 2, 3, 4, 1, 10]`, tổng là 21:

```mermaid
flowchart LR
    S["Tổng chi phí = 21"] --> A["Giữ 'a'<br/>tổng a = 1+2+4+1 = 8<br/>xóa hết: 21 - 8 = 13"]
    S --> B["Giữ 'b'<br/>tổng b = 3<br/>xóa hết: 21 - 3 = 18"]
    S --> C["Giữ 'c'<br/>tổng c = 10<br/>xóa hết: 21 - 10 = 11"]
    C --> R(["Đáp án 11"])
```

Điều thú vị: chữ `a` xuất hiện nhiều nhất nhưng không phải lựa chọn tốt nhất. Thứ quyết định là **tổng chi phí** của từng chữ, không phải số lần xuất hiện.

```mermaid
flowchart TD
    X["Duyệt từng vị trí i"] --> Y["perChar[s[i]] += cost[i]<br/>total += cost[i]"]
    Y --> Z{"Hết chuỗi?"}
    Z -- "Chưa" --> X
    Z -- "Rồi" --> K(["total - max(perChar)"])
```

### Các bước giải

1. Duyệt chuỗi, cộng chi phí vào `perChar[ký tự]` và vào `total`.
2. Lấy giá trị lớn nhất trong `perChar`.
3. Trả về `total - max`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt cộng 26 phép so sánh.
- **Bộ nhớ:** O(1), chỉ 26 (hoặc 128) ô đếm.

### Sau bài này bạn nên biết

- Khi kết quả cuối cùng chỉ có vài "dạng" (ở đây: 26 chữ cái), hãy **liệt kê dạng của kết quả** thay vì liệt kê các thao tác.
- "Tối thiểu chi phí xóa" thường tương đương "tối đa giá trị giữ lại", và phép đổi này thường làm bài dễ hẳn.
- Chi phí có thể tới 10^9 mỗi phần tử, n tới 10^5: tổng vượt `int`, hãy dùng `long` trong C#.

### Bài nâng cao gợi ý

- [1578. Minimum Time to Make Rope Colorful](11-tham-lam.md#p1578): cùng ý "giữ phần đắt nhất", nhưng áp dụng riêng cho từng nhóm ký tự liền nhau.
- [1647. Minimum Deletions to Make Character Frequencies Unique](11-tham-lam.md#p1647): vẫn đếm theo ký tự, nhưng ràng buộc giữa các chữ cái khiến cần tham lam có sắp xếp.
- [1653. Minimum Deletions to Make String Balanced](11-tham-lam.md#p1653): xóa để đạt một dạng chuỗi cho trước, giải bằng duyệt điểm cắt với tiền tố/hậu tố.

### Bài liên quan (cùng tag)

- [2306. Naming a Company](01-mang-va-bang-bam.md#p2306) (Array, Enumeration, Hash Table, String)
- [3664. Two-Letter Card Game](01-mang-va-bang-bam.md#p3664) (Array, Enumeration, Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [336. Palindrome Pairs](#p0336) (Array, Hash Table, String)

---

## <a id="p3798"></a>3798. Largest Even Number

**Độ khó:** Dễ · **Tag:** String · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-even-number/) · [Lời giải 4 ngôn ngữ](../../easy/3798-largest-even-number/)

### Bài toán hỏi gì

Một chuỗi chỉ gồm các chữ số 1 và 2. Xóa một số ký tự (giữ nguyên thứ tự phần còn lại) để các chữ số còn lại tạo thành số chẵn lớn nhất có thể; trả về số đó dưới dạng chuỗi, hoặc chuỗi rỗng nếu không thể còn lại số chẵn nào.

### Cách nghĩ

- **Ngây thơ:** thử mọi dãy con: 2^n khả năng.
- **Số chẵn kết thúc bằng gì?** Ở đây chỉ có chữ số 1 và 2, nên số chẵn phải tận cùng bằng `2`.
- **So sánh số không có số 0 đứng đầu:** số nhiều chữ số hơn luôn lớn hơn. Vậy ưu tiên số 1 là **giữ càng nhiều chữ số càng tốt**.
- Chữ số cuối cùng được giữ phải là một `2`, nên mọi ký tự sau chữ số `2` **cuối cùng** của chuỗi đều không thể giữ. Mọi ký tự từ đầu tới chữ số `2` đó thì giữ được hết.
- Vậy tiền tố `s[0..vị trí 2 cuối]` là lựa chọn dài nhất, và là lựa chọn duy nhất có độ dài đó, nên nó lớn nhất. Không có chữ số `2` nào thì trả chuỗi rỗng.

### Kiến thức cần có trước

- So sánh số dưới dạng chuỗi: cùng không có số 0 đầu thì dài hơn là lớn hơn.
- Dãy con (subsequence) giữ nguyên thứ tự: [392. Is Subsequence](02-hai-con-tro.md#p0392).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Tìm p = vị trí chữ số '2' cuối cùng"] --> Q{"p tồn tại?"}
    Q -- "Không" --> E(["Trả về chuỗi rỗng"])
    Q -- "Có" --> K(["Trả về s[0..p]"])
```

Với `s = "1212111"`: chữ số `2` cuối ở vị trí 3. Ba chữ số `1` phía sau không thể giữ (số sẽ tận cùng bằng 1, là số lẻ), còn mọi thứ phía trước thì giữ được:

```mermaid
flowchart LR
    S["1 2 1 2 | 1 1 1"] --> K["Giữ: 1212"]
    S --> D["Bỏ: 111"]
    K --> R(["Kết quả 1212"])
```

### Các bước giải

1. Tìm chỉ số `p` của ký tự `'2'` cuối cùng (`-1` nếu không có).
2. Trả về `s[0..p]`, rỗng khi `p = -1`.

### Độ phức tạp

- **Thời gian:** O(n) cho một lần tìm từ cuối.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Tính chẵn lẻ của một số chỉ phụ thuộc chữ số cuối: nhiều bài "số lớn nhất chẵn/lẻ" quy về tìm chữ số cuối phù hợp.
- Khi so sánh số không có số 0 đầu, độ dài quyết định trước, nội dung chỉ quyết định khi độ dài bằng nhau.
- Hãy tự hỏi "phần tử nào bắt buộc phải bỏ" thay vì "chọn những gì": ở đây chỉ phần đuôi sau chữ số `2` cuối là bắt buộc bỏ.

### Bài nâng cao gợi ý

- [1903. Largest Odd Number in String](#p1903): bài đối ngẫu, cắt tại chữ số lẻ cuối cùng.
- [2259. Remove Digit From Number to Maximize Result](#p2259): xóa đúng một chữ số để số lớn nhất, cần so sánh tinh hơn.
- [402. Remove K Digits](07-ngan-xep.md#p0402): xóa `k` chữ số để số nhỏ nhất, dùng ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](#p0005) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (String)

---

## <a id="p3800"></a>3800. Minimum Cost to Make Two Binary Strings Equal

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-make-two-binary-strings-equal/) · [Lời giải 4 ngôn ngữ](../../medium/3800-minimum-cost-to-make-two-binary-strings-equal/)

### Bài toán hỏi gì

Hai chuỗi nhị phân cùng độ dài cần trở nên giống hệt nhau. Có ba thao tác có giá: lật một bit của một trong hai chuỗi, đổi chỗ hai vị trí bên trong cùng một chuỗi, và tráo ký tự của hai chuỗi tại cùng một vị trí. Tìm tổng chi phí nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** coi mỗi cặp chuỗi là một trạng thái và chạy Dijkstra: số trạng thái 4^n, chỉ dùng được để kiểm chứng với n rất nhỏ.
- **Chỉ các vị trí lệch quan trọng, và chỉ có hai loại lệch:**
  - loại A: `s` là `0`, `t` là `1`;
  - loại B: `s` là `1`, `t` là `0`.
- **Mỗi thao tác sửa được gì?**
  - Lật: sửa một vị trí lệch bất kỳ, giá `flipCost`.
  - Đổi chỗ trong `s` giữa một vị trí loại A và một vị trí loại B: sau khi đổi, cả hai vị trí đều khớp. Giá `swapCost` cho hai vị trí.
  - Hai vị trí **cùng loại** thì đổi chỗ không giúp gì. Nhưng tráo `s` với `t` tại một vị trí biến loại A thành loại B, sau đó đổi chỗ được. Giá `crossCost + swapCost` cho hai vị trí.
- **Tham lam ghép cặp:** cặp khác loại không bao giờ đắt hơn cặp cùng loại, và mỗi cặp không bao giờ nên đắt hơn hai lần lật. Vậy ghép càng nhiều cặp A-B càng tốt, phần dư (toàn một loại) ghép đôi với nhau, và nếu còn lẻ một vị trí thì lật.
- Repo đã so sánh công thức với Dijkstra vét cạn trên mọi cặp chuỗi nhỏ ngẫu nhiên và chúng khớp.

### Kiến thức cần có trước

- Phân loại các vị trí lệch rồi đếm: [1247. Minimum Swaps to Make Strings Equal](#p1247).
- Tham lam bằng lập luận trao đổi: phương án nào rẻ hơn cho cùng một "đơn vị công việc".

### Ý tưởng và sơ đồ

Ví dụ `s = 01000`, `t = 10111`, lật 10, đổi chỗ 2, tráo 2: có 4 vị trí loại A (0, 2, 3, 4) và 1 vị trí loại B (1).

```mermaid
flowchart LR
    A["A = 4, B = 1"] --> P1["1 cặp A-B<br/>min(2·10, 2) = 2"]
    P1 --> P2["Còn 3 vị trí A<br/>1 cặp A-A: min(20, 2 + 2) = 4"]
    P2 --> P3["Còn 1 vị trí A<br/>lật: 10"]
    P3 --> R(["Tổng 16"])
```

Ba cách xử lý và giá của chúng:

```mermaid
flowchart TD
    M["Các vị trí lệch"] --> X["Cặp A-B:<br/>đổi chỗ trong s hoặc lật cả hai<br/>min(2·flip, swap)"]
    M --> Y["Cặp cùng loại:<br/>tráo một vị trí rồi đổi chỗ, hoặc lật cả hai<br/>min(2·flip, swap + cross)"]
    M --> Z["Một vị trí lẻ còn lại:<br/>lật, giá flip"]
```

### Các bước giải

1. Đếm `a` (loại A) và `b` (loại B).
2. `mixed = min(a, b)` cặp, mỗi cặp `min(2·flipCost, swapCost)`.
3. `rest = |a - b|`: `rest / 2` cặp với giá `min(2·flipCost, swapCost + crossCost)`, cộng `rest % 2` lần lật.
4. Cộng lại bằng số nguyên 64-bit.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài làm hai chuỗi bằng nhau thường quy về **đếm các loại lệch** và ghép cặp chúng.
- Một thao tác "vô dụng" khi đứng một mình (tráo tại một vị trí không sửa được gì) có thể là cầu nối biến một loại lệch thành loại khác.
- Luôn so mỗi cách ghép với phương án dự phòng "lật từng cái", vì giá có thể khiến thao tác thông minh trở nên đắt.
- Giá tới 10^9 nhân với số vị trí: tổng phải dùng `long`.

### Bài nâng cao gợi ý

- [1247. Minimum Swaps to Make Strings Equal](#p1247): cùng kiểu đếm hai loại lệch xy/yx và ghép cặp.
- [2896. Apply Operations to Make Two Strings Equal](10-quy-hoach-dong.md#p2896): chỉ có lật, nhưng lật hai vị trí kề nhau rẻ hơn, cần quy hoạch động.
- [2546. Apply Bitwise Operations to Make Strings Equal](05-toan-va-bit.md#p2546): lập luận bất biến về sự có mặt của bit 1.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](#p0420) (Greedy, String)
