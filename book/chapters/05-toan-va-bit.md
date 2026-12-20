# Chương 5. Toán học và thao tác bit

Nhiều bài LeetCode có vẻ là "bài toán số học" nhưng thực ra kiểm tra hai thứ: bạn có hiểu **cách máy tính biểu diễn số** (giới hạn 32 bit, số bù hai, từng bit) không, và bạn có nhìn ra **cấu trúc toán học** giúp bỏ qua phần lớn công việc không (lũy thừa nhị phân, hệ đếm giai thừa, mã Gray). Lời giải thường ngắn, nhưng một chi tiết sai (tràn số, làm tròn số âm) là trượt.

## Kiến thức nền

- **Số nguyên 32 bit có dấu:** khoảng `[-2^31, 2^31 - 1] = [-2147483648, 2147483647]`. Không đối xứng: `-2^31` không có số đối dương trong 32 bit.
- **Kiểm tra tràn trước khi tính:** `result * 10 + d` tràn khi `result > (MAX - d) / 10`; hoặc so với `MAX / 10` và chữ số cuối `7` (`MAX = 214748364·10 + 7`).
- **Chia và lấy dư với số âm:** C#, JavaScript, TypeScript làm tròn về 0 (`-7 / 2 = -3`, `-7 % 2 = -1`); Python làm tròn xuống (`-7 // 2 = -4`, `-7 % 2 = 1`). Viết code đa ngôn ngữ phải để ý.
- **Phép toán bit:** `x & 1` (bit thấp nhất, chẵn lẻ), `x >> 1` (chia 2), `x << k` (nhân 2^k), `x ^ y` (khác nhau ở bit nào). Trong JavaScript, toán tử bit làm việc trên số nguyên 32 bit có dấu.
- **Biểu diễn nhị phân của số mũ:** `n = Σ bit_k · 2^k`, cơ sở của lũy thừa nhanh và phép chia bằng nhân đôi.
- **Giai thừa và đếm tổ hợp:** có `n!` hoán vị; cố định phần tử đầu còn `(n-1)!` hoán vị.

## Các mẫu tư duy thường gặp

1. **Tách chữ số bằng `% 10` và `/ 10`**, ghép lại bằng `r * 10 + d`, kèm chặn tràn trước mỗi bước ghép [7. Reverse Integer](#p0007), [9. Palindrome Number](#p0009).
2. **Chỉ làm một nửa:** khi bài có tính đối xứng, đảo nửa sau rồi so với nửa đầu thay vì đảo cả số [9. Palindrome Number](#p0009).
3. **Nhân đôi / bình phương lặp lại:** thay `n` bước cộng hay nhân bằng O(log n) bước dựa trên biểu diễn nhị phân [29. Divide Two Integers](#p0029), [50. Pow(x, n)](#p0050).
4. **Làm việc ở miền "rộng hơn"** để tránh tràn: chuyển cả hai số về âm (miền âm rộng hơn một đơn vị), hoặc nâng lên 64 bit trước khi đổi dấu [29. Divide Two Integers](#p0029), [50. Pow(x, n)](#p0050).
5. **Đếm theo khối để nhảy thẳng tới đáp án:** thay vì liệt kê từng đối tượng, tính mỗi lựa chọn "bao trọn" bao nhiêu đối tượng rồi chia [60. Permutation Sequence](#p0060).
6. **Công thức bit đóng:** nhận ra cấu trúc đệ quy (phản chiếu) và rút ra công thức như `i ^ (i >> 1)` [89. Gray Code](#p0089).

```mermaid
flowchart TD
    P["Bài toán số học / bit"] --> Q1{"Thao tác trên các chữ số<br/>của một số nguyên?"}
    Q1 -- "Có" --> D["Tách bằng % 10, / 10<br/>chặn tràn trước khi ghép"]
    Q1 -- "Không" --> Q2{"Lặp một phép tính n lần<br/>với n rất lớn?"}
    Q2 -- "Có" --> B["Dùng biểu diễn nhị phân của n:<br/>bình phương / nhân đôi, O(log n)"]
    Q2 -- "Không" --> Q3{"Cần phần tử thứ k<br/>trong một thứ tự đếm được?"}
    Q3 -- "Có" --> F["Đếm theo khối: chia cho kích thước khối<br/>(ví dụ hệ đếm giai thừa)"]
    Q3 -- "Không" --> Q4{"Quan hệ giữa các bit<br/>của các số liên tiếp?"}
    Q4 -- "Có" --> X["Tìm cấu trúc đệ quy,<br/>rút công thức XOR / dịch bit"]
    Q4 -- "Không" --> O["Mô phỏng cẩn thận,<br/>chú ý giới hạn kiểu số"]
    D --> W{"Có giá trị -2^31<br/>hoặc phép đổi dấu?"}
    B --> W
    W -- "Có" --> N["Làm việc ở miền âm<br/>hoặc nâng lên 64 bit"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 7 | [Reverse Integer](#p0007) | Trung bình | Pop and push digits with an overflow check before each push |
| 9 | [Palindrome Number](#p0009) | Dễ | Reverse the second half of the digits and compare |
| 29 | [Divide Two Integers](#p0029) | Trung bình | Repeated doubling of the divisor, computed in negative numbers to avoid overflow |
| 50 | [Pow(x, n)](#p0050) | Trung bình | Binary exponentiation (repeated squaring), negative n via 1/x |
| 60 | [Permutation Sequence](#p0060) | Khó | Factorial number system: pick each digit by dividing the rank by (n-1)! |
| 89 | [Gray Code](#p0089) | Trung bình | Reflected binary code: the i-th value is i XOR (i >> 1) |
| 136 | [Single Number](#p0136) | Dễ | XOR of all elements |
| 137 | [Single Number II](#p0137) | Trung bình | Per-bit counting modulo 3 with two bit masks |
| 149 | [Max Points on a Line](#p0149) | Khó | Fix an anchor point and count reduced slopes in a hash map |
| 166 | [Fraction to Recurring Decimal](#p0166) | Trung bình | Long division, remembering where each remainder first appeared |
| 168 | [Excel Sheet Column Title](#p0168) | Dễ | Bijective base-26 conversion (subtract 1 before each digit) |
| 171 | [Excel Sheet Column Number](#p0171) | Dễ | Horner's rule in bijective base 26 |
| 172 | [Factorial Trailing Zeroes](#p0172) | Trung bình | Count factors of 5 (Legendre's formula) |
| 190 | [Reverse Bits](#p0190) | Dễ | Shift bits out of n and into the result, 32 times |
| 191 | [Number of 1 Bits](#p0191) | Dễ | Clear the lowest set bit with n & (n - 1) until n is 0 |
| 201 | [Bitwise AND of Numbers Range](#p0201) | Trung bình | Common binary prefix of the two bounds |
| 202 | [Happy Number](#p0202) | Dễ | Floyd's cycle detection on the digit-square sequence |
| 204 | [Count Primes](#p0204) | Trung bình | Sieve of Eratosthenes starting each prime's sweep at its square |
| 223 | [Rectangle Area](#p0223) | Trung bình | Inclusion-exclusion with the clamped overlap rectangle |
| 231 | [Power of Two](#p0231) | Dễ | Single set bit check with n & (n - 1) |
| 233 | [Number of Digit One](#p0233) | Khó | Count ones per decimal position from the high, current and low parts |
| 258 | [Add Digits](#p0258) | Dễ | Digital root formula (mod 9) |
| 260 | [Single Number III](#p0260) | Trung bình | XOR, then split by the lowest differing bit |
| 263 | [Ugly Number](#p0263) | Dễ | Divide out the factors 2, 3 and 5 |
| 292 | [Nim Game](#p0292) | Dễ | Game theory: losing positions are multiples of 4 |
| 318 | [Maximum Product of Word Lengths](#p0318) | Trung bình | 26-bit letter masks; disjoint words have AND equal to 0 |
| 319 | [Bulb Switcher](#p0319) | Trung bình | Count perfect squares: answer is the integer square root of n |
| 326 | [Power of Three](#p0326) | Dễ | Divisor of the largest 32-bit power of three |
| 335 | [Self Crossing](#p0335) | Khó | Check the three local crossing patterns |
| 338 | [Counting Bits](#p0338) | Dễ | DP on bits: bits(i) = bits(i >> 1) + (i & 1) |
| 342 | [Power of Four](#p0342) | Dễ | Single set bit at an even position (bit mask 0x55555555) |
| 343 | [Integer Break](#p0343) | Trung bình | Greedy split into as many 3s as possible (derived from the DP) |
| 357 | [Count Numbers with Unique Digits](#p0357) | Trung bình | Counting by length: 9 * 9 * 8 * ... per number of digits |
| 365 | [Water and Jug Problem](#p0365) | Trung bình | Bézout's lemma: target must be a multiple of gcd and fit in both jugs |
| 367 | [Valid Perfect Square](#p0367) | Dễ | Binary search on the root |
| 371 | [Sum of Two Integers](#p0371) | Trung bình | XOR for the sum, AND-shift for the carry |
| 372 | [Super Pow](#p0372) | Trung bình | Modular exponentiation digit by digit (Horner on the exponent) |
| 389 | [Find the Difference](#p0389) | Dễ | XOR of all character codes |
| 390 | [Elimination Game](#p0390) | Trung bình | Track the head of an arithmetic sequence |
| 396 | [Rotate Function](#p0396) | Trung bình | Recurrence between consecutive rotations |
| 397 | [Integer Replacement](#p0397) | Trung bình | Greedy on the last two bits |
| 400 | [Nth Digit](#p0400) | Trung bình | Skip blocks of equal-length numbers |
| 401 | [Binary Watch](#p0401) | Dễ | Enumerate all times and count set bits |
| 405 | [Convert a Number to Hexadecimal](#p0405) | Dễ | Read 4 bits at a time from the unsigned 32-bit value |
| 453 | [Minimum Moves to Equal Array Elements](#p0453) | Trung bình | Math: raise n-1 equals lower one |
| 458 | [Poor Pigs](#p0458) | Khó | Math: each pig is a base-(T+1) digit |
| 461 | [Hamming Distance](#p0461) | Dễ | XOR and bit count |
| 462 | [Minimum Moves to Equal Array Elements II](#p0462) | Trung bình | Sort and move everything to the median |
| 476 | [Number Complement](#p0476) | Dễ | XOR with an all-ones mask of the same width |
| 477 | [Total Hamming Distance](#p0477) | Trung bình | Count ones per bit position |
| 479 | [Largest Palindrome Product](#p0479) | Khó | Enumerate palindromes from the top and solve a quadratic for the factors |
| 492 | [Construct the Rectangle](#p0492) | Dễ | Scan widths down from the square root |
| 504 | [Base 7](#p0504) | Dễ | Repeated division by 7 |
| 507 | [Perfect Number](#p0507) | Dễ | Sum divisors in pairs up to the square root |
| 509 | [Fibonacci Number](#p0509) | Dễ | Bottom-up DP with two rolling variables |
| 539 | [Minimum Time Difference](#p0539) | Trung bình | Bucket the 1440 minutes; compare neighbours and the wrap-around gap |
| 553 | [Optimal Division](#p0553) | Trung bình | Math observation: divide by the smallest denominator |
| 556 | [Next Greater Element III](#p0556) | Trung bình | Next permutation of the digits |
| 561 | [Array Partition](#p0561) | Dễ | Sort and sum every other element |
| 564 | [Find the Closest Palindrome](#p0564) | Khó | Candidate palindromes from the mirrored left half |
| 587 | [Erect the Fence](#p0587) | Khó | Andrew's monotone chain keeping collinear points |
| 592 | [Fraction Addition and Subtraction](#p0592) | Trung bình | Parse fractions and keep a reduced running sum with gcd |
| 593 | [Valid Square](#p0593) | Trung bình | Sort the six squared pairwise distances |
| 598 | [Range Addition II](#p0598) | Dễ | Intersect the rectangles: min rows times min columns |
| 628 | [Maximum Product of Three Numbers](#p0628) | Dễ | One pass tracking the three largest and two smallest values |
| 667 | [Beautiful Arrangement II](#p0667) | Trung bình | Constructive: ascending prefix, then a low-high zigzag for k distinct gaps |
| 670 | [Maximum Swap](#p0670) | Trung bình | Greedy: first digit that has a bigger digit later, swapped with that digit's last copy |
| 672 | [Bulb Switcher II](#p0672) | Trung bình | Only button parities matter; enumerate the 16 parity choices on the first 6 bulbs |
| 679 | [24 Game](#p0679) | Khó | Backtracking: merge any two numbers with any operation until one value is left |
| 693 | [Binary Number with Alternating Bits](#p0693) | Dễ | XOR with a shifted copy, then all-ones test |
| 728 | [Self Dividing Numbers](#p0728) | Dễ | Digit check by brute force |
| 738 | [Monotone Increasing Digits](#p0738) | Trung bình | Greedy digit scan from the right |
| 754 | [Reach a Number](#p0754) | Trung bình | Grow the sum 1+2+...+k until it reaches the target with even excess |
| 762 | [Prime Number of Set Bits in Binary Representation](#p0762) | Dễ | Popcount checked against a bitmask of small primes |
| 775 | [Global and Local Inversions](#p0775) | Trung bình | Distance of each value from its index |
| 779 | [K-th Symbol in Grammar](#p0779) | Trung bình | Parity of set bits in k - 1 |
| 780 | [Reaching Points](#p0780) | Khó | Work backwards with modulo (Euclid style) |
| 782 | [Transform to Chessboard](#p0782) | Khó | Row/column pattern checks and mismatch counting |
| 788 | [Rotated Digits](#p0788) | Trung bình | DP on numbers: classify x from x / 10 and its last digit |
| 789 | [Escape The Ghosts](#p0789) | Trung bình | Compare Manhattan distances to the target |
| 793 | [Preimage Size of Factorial Zeroes Function](#p0793) | Khó | Binary search on a monotone function (lower bounds of k and k + 1) |
| 805 | [Split Array With Same Average](#p0805) | Khó | Meet in the middle on shifted subset sums |
| 810 | [Chalkboard XOR Game](#p0810) | Khó | Parity argument (game theory) |
| 812 | [Largest Triangle Area](#p0812) | Dễ | Brute force over triples with the shoelace formula |
| 829 | [Consecutive Numbers Sum](#p0829) | Khó | Enumerate the length of the run up to sqrt(2n) |
| 836 | [Rectangle Overlap](#p0836) | Dễ | Intersect the x and y intervals separately |
| 858 | [Mirror Reflection](#p0858) | Trung bình | Unfold the reflections: reduce p and q by their gcd and check parities |
| 866 | [Prime Palindrome](#p0866) | Trung bình | Generate odd-length palindromes in increasing order and test primality |
| 868 | [Binary Gap](#p0868) | Dễ | Scan the bits, tracking the position of the previous 1 |
| 869 | [Reordered Power of 2](#p0869) | Trung bình | Compare the sorted digit signature with every power of two |
| 883 | [Projection Area of 3D Shapes](#p0883) | Dễ | Count cells and row/column maxima |
| 891 | [Sum of Subsequence Widths](#p0891) | Khó | Sort, then count each element's contribution as max minus as min with powers of two |
| 892 | [Surface Area of 3D Shapes](#p0892) | Dễ | Add each tower's area, subtract faces shared with right and lower neighbours |
| 898 | [Bitwise ORs of Subarrays](#p0898) | Trung bình | Set of ORs of subarrays ending here (at most ~30 values), rolled forward |
| 902 | [Numbers At Most N Given Digit Set](#p0902) | Khó | Count shorter numbers by powers, then walk the digits of n |
| 906 | [Super Palindromes](#p0906) | Khó | Enumerate palindromic roots from their halves and test the squares |
| 908 | [Smallest Range I](#p0908) | Dễ | Math: shrink the gap between max and min by 2k |
| 910 | [Smallest Range II](#p0910) | Trung bình | Sort, then try every split point between raised and lowered parts |
| 927 | [Three Equal Parts](#p0927) | Khó | Count ones, align three pointers from each part's first one |
| 932 | [Beautiful Array](#p0932) | Trung bình | Divide and conquer: odd half then even half, built by the maps 2x - 1 and 2x |
| 939 | [Minimum Area Rectangle](#p0939) | Trung bình | Diagonal pairs with a hash set of points |
| 957 | [Prison Cells After N Days](#p0957) | Trung bình | Bitmask simulation with cycle detection |
| 963 | [Minimum Area Rectangle II](#p0963) | Trung bình | Group point pairs as diagonals by midpoint and length |
| 964 | [Least Operators to Express Number](#p0964) | Khó | Digit DP in base x with exact and carry states |
| 970 | [Powerful Integers](#p0970) | Trung bình | Enumerate the few powers of each base into a set |
| 976 | [Largest Perimeter Triangle](#p0976) | Dễ | Sort descending and test consecutive triples |
| 982 | [Triples with Bitwise AND Equal To Zero](#p0982) | Khó | Count pair ANDs, then sum over subsets for the third element |
| 989 | [Add to Array-Form of Integer](#p0989) | Dễ | Digit-by-digit addition using k as the carry |
| 991 | [Broken Calculator](#p0991) | Trung bình | Greedy in reverse: halve the target when even, else add 1 |
| 1006 | [Clumsy Factorial](#p1006) | Trung bình | Simulation in groups of four terms |
| 1009 | [Complement of Base 10 Integer](#p1009) | Dễ | XOR with an all-ones mask of the same width |
| 1012 | [Numbers With Repeated Digits](#p1012) | Khó | Digit counting: count numbers with all distinct digits, subtract |
| 1015 | [Smallest Integer Divisible by K](#p1015) | Trung bình | Remainder iteration with the pigeonhole principle |
| 1017 | [Convert to Base -2](#p1017) | Trung bình | Repeated division by -2 with non-negative remainders |
| 1018 | [Binary Prefix Divisible By 5](#p1018) | Dễ | Running remainder mod 5 |
| 1025 | [Divisor Game](#p1025) | Dễ | Parity argument (checked against a win/lose DP) |
| 1033 | [Moving Stones Until Consecutive](#p1033) | Trung bình | Case analysis on the two gaps |
| 1037 | [Valid Boomerang](#p1037) | Dễ | Cross product is non-zero |
| 1073 | [Adding Two Negabinary Numbers](#p1073) | Trung bình | Column addition in base -2 with a carry of -(sum >> 1) |
| 1093 | [Statistics from a Large Sample](#p1093) | Trung bình | Statistics straight from the frequency table, median by cumulative counts |
| 1103 | [Distribute Candies to People](#p1103) | Dễ | Simulate the growing handouts round by round |
| 1104 | [Path In Zigzag Labelled Binary Tree](#p1104) | Trung bình | Mirror the label inside its row, then halve to climb |
| 1131 | [Maximum of Absolute Value Expression](#p1131) | Trung bình | Expand absolute values into 4 sign cases, max minus min |
| 1154 | [Day of the Year](#p1154) | Dễ | Sum month lengths with the Gregorian leap-year rule |
| 1175 | [Prime Arrangements](#p1175) | Dễ | Sieve to count primes, then p! times (n - p)! modulo 1e9+7 |
| 1177 | [Can Make Palindrome from Substring](#p1177) | Trung bình | Prefix XOR of letter-parity bitmasks |
| 1178 | [Number of Valid Words for Each Puzzle](#p1178) | Khó | Letter bitmasks counted in a hash map, then subset enumeration per puzzle |
| 1184 | [Distance Between Bus Stops](#p1184) | Dễ | One direction's sum versus the total minus it |
| 1185 | [Day of the Week](#p1185) | Dễ | Count days from a known Friday (1971-01-01), modulo 7 |
| 1201 | [Ugly Number III](#p1201) | Trung bình | Binary search on the answer with inclusion-exclusion counting |
| 1217 | [Minimum Cost to Move Chips to The Same Position](#p1217) | Dễ | Parity counting: odd vs even positions |
| 1227 | [Airplane Seat Assignment Probability](#p1227) | Trung bình | Symmetry argument (closed form) |
| 1232 | [Check If It Is a Straight Line](#p1232) | Dễ | Cross product against the first segment |
| 1238 | [Circular Permutation in Binary Representation](#p1238) | Trung bình | Gray code shifted by XOR with start |
| 1250 | [Check If It Is a Good Array](#p1250) | Khó | GCD of all numbers (Bezout's identity) |
| 1252 | [Cells with Odd Values in a Matrix](#p1252) | Dễ | Count odd rows and odd columns |
| 1266 | [Minimum Time Visiting All Points](#p1266) | Dễ | Chebyshev distance between consecutive points |
| 1276 | [Number of Burgers with No Waste of Ingredients](#p1276) | Trung bình | Solve a 2 x 2 linear system, check integrality and signs |
| 1281 | [Subtract the Product and Sum of Digits of an Integer](#p1281) | Dễ | Digit extraction with modulo and division |
| 1291 | [Sequential Digits](#p1291) | Trung bình | Enumerate windows of "123456789" by length |
| 1295 | [Find Numbers with Even Number of Digits](#p1295) | Dễ | Count digits by repeated division |
| 1304 | [Find N Unique Integers Sum up to Zero](#p1304) | Dễ | Symmetric pairs k and -k, plus 0 when n is odd |
| 1317 | [Convert Integer to the Sum of Two No-Zero Integers](#p1317) | Dễ | Try a = 1, 2, ... and check both parts digit by digit |
| 1318 | [Minimum Flips to Make a OR b Equal to c](#p1318) | Trung bình | Independent per-bit counting |
| 1323 | [Maximum 69 Number](#p1323) | Dễ | Greedy: flip the most significant 6 |
| 1330 | [Reverse Subarray To Maximize Array Value](#p1330) | Khó | Boundary-pair gain analysis (max of mins vs min of maxes) |
| 1342 | [Number of Steps to Reduce a Number to Zero](#p1342) | Dễ | Count bits: length plus ones minus one |
| 1344 | [Angle Between Hands of a Clock](#p1344) | Trung bình | Angular speed of each hand, take the smaller arc |
| 1356 | [Sort Integers by The Number of 1 Bits](#p1356) | Dễ | Sort with a composite key (popcount, value) |
| 1359 | [Count All Valid Pickup and Delivery Options](#p1359) | Khó | Counting by insertion: product of i(2i-1) |
| 1360 | [Number of Days Between Two Dates](#p1360) | Dễ | Convert each date to a day count from a fixed epoch |
| 1362 | [Closest Divisors](#p1362) | Trung bình | Scan divisors downward from the square root |
| 1363 | [Largest Multiple of Three](#p1363) | Khó | Digit counting with greedy removal by remainder mod 3 |
| 1390 | [Four Divisors](#p1390) | Trung bình | Divisor enumeration up to the square root |
| 1401 | [Circle and Rectangle Overlapping](#p1401) | Trung bình | Clamp the centre into the rectangle, compare squared distance |
| 1411 | [Number of Ways to Paint N × 3 Grid](#p1411) | Khó | Row-pattern DP with two classes (ABA and ABC) |
| 1414 | [Find the Minimum Number of Fibonacci Numbers Whose Sum Is K](#p1414) | Trung bình | Greedy: subtract the largest Fibonacci number that fits (Zeckendorf) |
| 1432 | [Max Difference You Can Get From Changing an Integer](#p1432) | Trung bình | Greedy digit replacement for the largest and smallest values |
| 1442 | [Count Triplets That Can Form Two Arrays of Equal XOR](#p1442) | Trung bình | Prefix XOR with count and index sum per value |
| 1447 | [Simplified Fractions](#p1447) | Trung bình | Enumerate pairs and keep those with gcd 1 |
| 1453 | [Maximum Number of Darts Inside of a Circular Dartboard](#p1453) | Khó | Candidate circles through pairs of points |
| 1467 | [Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) | Khó | Counting DP over colours with binomial weights |
| 1492 | [The kth Factor of n](#p1492) | Trung bình | Divisor pairs up to sqrt(n), small ones forward then large ones backward |
| 1503 | [Last Moment Before All Ants Fall Out of a Plank](#p1503) | Trung bình | Treat colliding ants as passing through each other |
| 1513 | [Number of Substrings With Only 1s](#p1513) | Trung bình | Count substrings ending at each position from the current run length |
| 1515 | [Best Position for a Service Centre](#p1515) | Khó | Nested ternary search on a convex function |
| 1521 | [Find a Value of a Mysterious Function Closest to Target](#p1521) | Khó | Set of distinct AND values of subarrays ending at each index |
| 1523 | [Count Odd Numbers in an Interval Range](#p1523) | Dễ | Prefix count of odd numbers: (high + 1) / 2 - low / 2 |
| 1534 | [Count Good Triplets](#p1534) | Dễ | Brute-force enumeration with early pruning on the first pair |
| 1545 | [Find Kth Bit in Nth Binary String](#p1545) | Trung bình | Mirror k into the left half, tracking inversions |
| 1550 | [Three Consecutive Odds](#p1550) | Dễ | Single pass counting the current run of odd values |
| 1551 | [Minimum Operations to Make Array Equal](#p1551) | Trung bình | Closed form: sum of distances to the mean |
| 1558 | [Minimum Numbers of Function Calls to Make Target Array](#p1558) | Trung bình | Count set bits, plus the shared doublings of the widest number |
| 1573 | [Number of Ways to Split a String](#p1573) | Trung bình | Count gaps between the boundary ones |
| 1588 | [Sum of All Odd Length Subarrays](#p1588) | Dễ | Count each element's odd-length subarrays (contribution) |
| 1599 | [Maximum Profit of Operating a Centennial Wheel](#p1599) | Trung bình | Step-by-step simulation tracking the best prefix |
| 1608 | [Special Array With X Elements Greater Than or Equal X](#p1608) | Dễ | Counting sort with values capped at n, suffix counts from n down |
| 1610 | [Maximum Number of Visible Points](#p1610) | Khó | Polar angles sorted and doubled, sliding window of width angle |
| 1611 | [Minimum One Bit Operations to Make Integers Zero](#p1611) | Khó | Inverse Gray code (prefix XOR of right shifts) |
| 1620 | [Coordinate With Maximum Network Quality](#p1620) | Trung bình | Brute-force scan of every grid point |
| 1621 | [Number of Sets of K Non-Overlapping Line Segments](#p1621) | Trung bình | Stars and bars: binomial C(n + k - 1, 2k) |
| 1641 | [Count Sorted Vowel Strings](#p1641) | Trung bình | Stars and bars: C(n + 4, 4) |
| 1646 | [Get Maximum in Generated Array](#p1646) | Dễ | Simulate the recurrence and track the maximum |
| 1680 | [Concatenation of Consecutive Binary Numbers](#p1680) | Trung bình | Shift-and-add with modulo, bit length grows at powers of two |
| 1689 | [Partitioning Into Minimum Number Of Deci-Binary Numbers](#p1689) | Trung bình | Greedy: the answer is the largest digit |
| 1702 | [Maximum Binary String After Change](#p1702) | Trung bình | Greedy: gather all zeros, keep exactly one |
| 1716 | [Calculate Money in Leetcode Bank](#p1716) | Dễ | Closed-form sum of arithmetic series over full weeks and the remainder |
| 1720 | [Decode XORed Array](#p1720) | Dễ | XOR is its own inverse: rebuild each element from the previous one |
| 1734 | [Decode XORed Permutation](#p1734) | Trung bình | XOR of 1..n against XOR of odd-indexed encoded values gives the first element |
| 1735 | [Count Ways to Make Array With Product](#p1735) | Khó | Prime factorization and stars and bars per prime |
| 1739 | [Building Boxes](#p1739) | Khó | Greedy staircase pyramid in a corner |
| 1752 | [Check if Array Is Sorted and Rotated](#p1752) | Dễ | Count descents around the circle |
| 1780 | [Check if Number is a Sum of Powers of Three](#p1780) | Trung bình | Base-3 digits must be 0 or 1 |
| 1785 | [Minimum Elements to Add to Form a Given Sum](#p1785) | Trung bình | Ceiling division of the gap by the limit |
| 1800 | [Maximum Ascending Subarray Sum](#p1800) | Dễ | One pass, reset the running sum on a non-increase |
| 1806 | [Minimum Number of Operations to Reinitialize a Permutation](#p1806) | Trung bình | Track one index through the inverse permutation |
| 1808 | [Maximize Number of Nice Divisors](#p1808) | Khó | Integer break into threes with fast modular power |
| 1812 | [Determine Color of a Chessboard Square](#p1812) | Dễ | Parity of file plus rank |
| 1819 | [Number of Different Subsequences GCDs](#p1819) | Khó | Enumerate each candidate gcd over its multiples (harmonic sum) |
| 1822 | [Sign of the Product of an Array](#p1822) | Dễ | Track the sign only, never the product |
| 1823 | [Find the Winner of the Circular Game](#p1823) | Trung bình | Josephus recurrence, iterative |
| 1828 | [Queries on Number of Points Inside a Circle](#p1828) | Trung bình | Squared-distance check per query |
| 1829 | [Maximum XOR for Each Query](#p1829) | Trung bình | Running XOR with a bit mask |
| 1830 | [Minimum Number of Operations to Make String Sorted](#p1830) | Khó | Permutation rank with multiset counting |
| 1835 | [Find XOR Sum of All Pairs Bitwise AND](#p1835) | Khó | AND distributes over XOR |
| 1837 | [Sum of Digits in Base K](#p1837) | Dễ | Repeated division by the base |
| 1846 | [Maximum Element After Decreasing and Rearranging](#p1846) | Trung bình | Sort, then greedily climb by at most one per element |
| 1850 | [Minimum Adjacent Swaps to Reach the Kth Smallest Number](#p1850) | Trung bình | Next permutation k times, then greedy bubbling of the nearest matching digit |
| 1863 | [Sum of All Subset XOR Totals](#p1863) | Dễ | Bitwise OR times 2^(n-1) |
| 1884 | [Egg Drop With 2 Eggs and N Floors](#p1884) | Trung bình | Reverse question: floors covered by k drops is k(k+1)/2 |
| 1886 | [Determine Whether Matrix Can Be Obtained By Rotation](#p1886) | Dễ | Compare all four rotations through index formulas in one pass |
| 1915 | [Number of Wonderful Substrings](#p1915) | Trung bình | Prefix parity bitmask with counts |
| 1916 | [Count Ways to Build Rooms in an Ant Colony](#p1916) | Khó | Tree topological orders: n! divided by subtree sizes |
| 1922 | [Count Good Numbers](#p1922) | Trung bình | Product rule with fast modular exponentiation |
| 1923 | [Longest Common Subpath](#p1923) | Khó | Binary search on length with double rolling hash |
| 1925 | [Count Square Sum Triples](#p1925) | Dễ | Enumerate (a, b) and test c with an integer square root |
| 1952 | [Three Divisors](#p1952) | Dễ | Square of a prime check |
| 1954 | [Minimum Garden Perimeter to Collect Enough Apples](#p1954) | Trung bình | Closed-form count plus binary search on the half side |
| 1969 | [Minimum Non-Zero Product of the Array Elements](#p1969) | Trung bình | Greedy bit swaps into (max-1, 1) pairs + fast modular exponentiation |
| 1979 | [Find Greatest Common Divisor of Array](#p1979) | Dễ | Euclid's algorithm on the minimum and maximum |
| 1994 | [The Number of Good Subsets](#p1994) | Khó | Bitmask DP over the 10 primes below 30 |
| 1998 | [GCD Sort of an Array](#p1998) | Khó | Union-find over prime factors (SPF sieve) |
| 2019 | [The Score of Students Solving Math Expression](#p2019) | Khó | Interval DP over value sets, capped above 1000 |
| 2028 | [Find Missing Observations](#p2028) | Trung bình | Arithmetic: compute the missing total and spread it evenly |
| 2029 | [Stone Game IX](#p2029) | Trung bình | Count residues mod 3 and case analysis |
| 2044 | [Count Number of Maximum Bitwise-OR Subsets](#p2044) | Trung bình | Include/exclude DFS with early count once the OR is full |
| 2048 | [Next Greater Numerically Balanced Number](#p2048) | Trung bình | Enumerate candidates upward with a digit count check |
| 2081 | [Sum of k-Mirror Numbers](#p2081) | Khó | Generate decimal palindromes in order from their halves, test base k |

---

## <a id="p0007"></a>7. Reverse Integer

**Độ khó:** Trung bình · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-integer/) · [Lời giải 4 ngôn ngữ](../../medium/0007-reverse-integer/)

### Bài toán hỏi gì

Đảo ngược thứ tự các chữ số thập phân của một số nguyên 32 bit có dấu, giữ nguyên dấu. Nếu kết quả không nằm trong phạm vi 32 bit có dấu thì trả về 0. Lời giải nên không dựa vào kiểu số rộng hơn (64 bit).

### Cách nghĩ

- **Cách lười:** đổi sang chuỗi, đảo chuỗi, đổi lại thành số rồi kiểm tra phạm vi. Chạy được, nhưng việc "đổi lại rồi kiểm tra" ngầm dùng kiểu rộng hơn, đúng điều đề muốn tránh.
- **Cách số học:** lấy chữ số cuối bằng `x % 10`, bỏ nó bằng `x / 10`, và đẩy nó vào kết quả bằng `result * 10 + digit`. Giống như lấy từng đĩa trên đỉnh một chồng đĩa và xếp sang chồng khác: thứ tự tự động bị đảo.
- **Chỗ khó thật sự là tràn số.** Phép `result * 10 + digit` có thể vượt `2^31 - 1`, và trong kiểu 32 bit, phép tính đó **đã tràn trước khi ta kịp so sánh**. Câu hỏi đúng: làm sao biết bước tiếp theo sẽ tràn mà **chỉ dùng các số vẫn nằm trong 32 bit**?
- Viết `INT_MAX = 2147483647 = 214748364 · 10 + 7`. Thêm một chữ số an toàn khi và chỉ khi `result < 214748364`, hoặc `result == 214748364` và `digit <= 7`. Phía âm, `INT_MIN = -2147483648 = -214748364 · 10 - 8`, cho phép kiểm tra đối xứng với `-8`. Cả hai phép so đều dùng số nằm trong phạm vi.
- **Khác biệt giữa các ngôn ngữ:** trong C#, JS, TS phép `%` giữ dấu của `x`, nên cùng một vòng lặp chạy được cho số âm. Python làm tròn xuống, nên bản Python làm trên `abs(x)` rồi gắn lại dấu; khi đó chỉ cần kiểm tra cận dương, vì độ lớn đúng bằng `2^31` sau khi đảo chỉ xảy ra với đầu vào `8463847412`, vốn không phải số 32 bit.

### Kiến thức cần có trước

- Phạm vi số nguyên 32 bit có dấu và tính không đối xứng của nó.
- Tách chữ số bằng `% 10` và `/ 10`; hành vi của chúng với số âm ở từng ngôn ngữ.

### Ý tưởng và sơ đồ

Đảo `x = 123`:

```mermaid
flowchart LR
    A["x = 123, r = 0"] -- "digit 3" --> B["x = 12, r = 3"]
    B -- "digit 2" --> C["x = 1, r = 32"]
    C -- "digit 1" --> D["x = 0, r = 321"]
    D --> R(["Trả về 321"])
```

Kiểm tra tràn trước mỗi lần ghép:

```mermaid
flowchart TD
    S["Lấy digit, bỏ chữ số cuối của x"] --> Q1{"r lớn hơn INT_MAX / 10<br/>hoặc (r bằng INT_MAX / 10 và digit lớn hơn 7)?"}
    Q1 -- "Có" --> Z(["Trả về 0"])
    Q1 -- "Không" --> Q2{"r nhỏ hơn INT_MIN / 10<br/>hoặc (r bằng INT_MIN / 10 và digit nhỏ hơn -8)?"}
    Q2 -- "Có" --> Z
    Q2 -- "Không" --> G["r = r * 10 + digit"]
    G --> S
```

Ví dụ `x = 1534236469`: sau 9 bước `r = 964632435`, lớn hơn `214748364`, nên bước thứ 10 bị chặn và trả về 0.

### Các bước giải

1. `result = 0`.
2. Chừng nào `x != 0`:
   - `digit = x % 10`; bỏ chữ số đó: `x = trunc(x / 10)`;
   - nếu bước ghép sẽ vượt `INT_MAX` hoặc `INT_MIN` (theo hai phép so ở trên), trả về 0;
   - `result = result * 10 + digit`.
3. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(log |x|), một bước cho mỗi chữ số (tối đa 10).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"lấy ra - đẩy vào"** chữ số: `digit = x % 10; x /= 10; r = r * 10 + digit`.
- Kiểm tra tràn **trước** khi tính, bằng cách so với `MAX / 10` và chữ số cuối của `MAX`. Đây là công thức dùng lại ở [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008).
- Phép chia, lấy dư với số âm khác nhau giữa các ngôn ngữ; đừng giả định Python giống C#.
- Số 0 ở cuối đầu vào (ví dụ 120) tự biến mất khi đảo vì `0 * 10 + ...`.

### Bài nâng cao gợi ý

- [9. Palindrome Number](#p0009): kiểm tra số đối xứng bằng cách đảo **một nửa** chữ số, tránh hẳn chuyện tràn.
- [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008): đọc số từ chuỗi với cùng kỹ thuật chặn tràn.
- [190. Reverse Bits](#p0190): đảo theo bit thay vì theo chữ số thập phân.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math)

---

## <a id="p0009"></a>9. Palindrome Number

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/palindrome-number/) · [Lời giải 4 ngôn ngữ](../../easy/0009-palindrome-number/)

### Bài toán hỏi gì

Cho một số nguyên, kiểm tra nó có đọc xuôi và đọc ngược giống nhau không (ví dụ 121 có, 123 không), tốt nhất là không đổi số thành chuỗi.

### Cách nghĩ

- **Cách dễ nhất:** đổi sang chuỗi, so với chuỗi đảo. Đúng, nhưng tốn bộ nhớ O(số chữ số) và đề khuyến khích không làm vậy.
- **Đảo cả số rồi so:** dùng kỹ thuật ở [7. Reverse Integer](#p0007). Được, nhưng số đảo có thể **tràn** (ví dụ đảo `2147483647` ra `7463847412`), và ta làm dư một nửa công việc.
- **Câu hỏi then chốt:** palindrome nghĩa là nửa sau, khi đảo, bằng nửa đầu. Vậy tại sao không chỉ đảo **nửa sau**? Nửa sau đảo có độ lớn không vượt quá số gốc, nên không bao giờ tràn.
- **Làm sao biết đã tới giữa mà không đếm chữ số trước?** Lấy dần chữ số cuối của `x` đẩy vào `reversedHalf`. Mỗi bước, `x` mất một chữ số còn `reversedHalf` thêm một chữ số. Khi `reversedHalf >= x`, ta đã đi qua giữa.
- Khi dừng: nếu số chữ số chẵn thì hai nửa bằng nhau; nếu lẻ thì chữ số giữa nằm ở cuối `reversedHalf`, bỏ nó đi bằng `/ 10` rồi so.
- **Hai trường hợp loại sớm:** số âm không bao giờ đối xứng (dấu `-` chỉ ở bên trái); số tận cùng bằng 0 (trừ chính 0) cũng không, vì chữ số đầu không thể là 0. Trường hợp thứ hai còn bắt buộc vì nó phá điều kiện dừng: với `10`, nếu không chặn trước thì `reversedHalf` thành `0` rồi `1`, `x` thành `1` rồi `0`, và phép so `x == reversedHalf / 10` cho `0 == 0`, trả về `true` sai.

### Kiến thức cần có trước

- Tách và ghép chữ số bằng `% 10`, `/ 10`, `* 10 +` ([7. Reverse Integer](#p0007)).
- Ý tưởng hai con trỏ so hai đầu của palindrome.

### Ý tưởng và sơ đồ

Số lẻ chữ số `12321`:

```mermaid
flowchart LR
    A["x = 12321<br/>rev = 0"] --> B["x = 1232<br/>rev = 1"] --> C["x = 123<br/>rev = 12"] --> D["x = 12<br/>rev = 123<br/>rev ≥ x: dừng"]
    D --> R(["x == rev / 10 → 12 == 12<br/>là palindrome"])
```

Số chẵn chữ số `1221`:

```mermaid
flowchart LR
    A["x = 1221<br/>rev = 0"] --> B["x = 122<br/>rev = 1"] --> C["x = 12<br/>rev = 12<br/>rev ≥ x: dừng"]
    C --> R(["x == rev → là palindrome"])
```

Quyết định cuối cùng:

```mermaid
flowchart TD
    S["Đầu vào x"] --> Q0{"x âm, hoặc x tận cùng 0<br/>mà x khác 0?"}
    Q0 -- "Có" --> F(["false"])
    Q0 -- "Không" --> L["Lặp chừng nào x lớn hơn rev:<br/>rev = rev * 10 + x % 10<br/>x = x / 10"]
    L --> Q1{"x == rev hoặc<br/>x == rev / 10?"}
    Q1 -- "Có" --> T(["true"])
    Q1 -- "Không" --> F
```

### Các bước giải

1. Nếu `x < 0`, hoặc `x % 10 == 0` và `x != 0`, trả về `false`.
2. `reversedHalf = 0`. Chừng nào `x > reversedHalf`: `reversedHalf = reversedHalf * 10 + x % 10`, `x = x / 10` (chia nguyên).
3. Trả về `x == reversedHalf || x == reversedHalf / 10`.

### Độ phức tạp

- **Thời gian:** O(log₁₀ x), chỉ xử lý khoảng một nửa số chữ số.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Chỉ làm một nửa** khi bài có tính đối xứng: vừa nhanh gấp đôi, vừa tránh tràn.
- Điều kiện dừng "nửa sau đảo đã lớn bằng phần còn lại" thay cho việc đếm số chữ số trước.
- Luôn nghĩ tới các trường hợp biên làm hỏng bất biến của thuật toán (ở đây: số tận cùng bằng 0).
- Xử lý số chữ số lẻ bằng cách bỏ chữ số giữa (`/ 10`), một mẹo tương tự tâm lẻ ở [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005).

### Bài nâng cao gợi ý

- [125. Valid Palindrome](02-hai-con-tro.md#p0125): palindrome trên chuỗi với ký tự cần bỏ qua, dùng hai con trỏ.
- [234. Palindrome Linked List](06-danh-sach-lien-ket.md#p0234): cùng ý tưởng "đảo nửa sau rồi so", nhưng trên danh sách liên kết.
- [7. Reverse Integer](#p0007): đảo cả số, nơi tràn số thực sự là vấn đề.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math)

---

## <a id="p0029"></a>29. Divide Two Integers

**Độ khó:** Trung bình · **Tag:** Math, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/divide-two-integers/) · [Lời giải 4 ngôn ngữ](../../medium/0029-divide-two-integers/)

### Bài toán hỏi gì

Tính thương nguyên của hai số nguyên 32 bit có dấu (làm tròn về phía 0) mà không dùng phép nhân, chia hay lấy dư. Nếu kết quả vượt phạm vi 32 bit thì ép về giới hạn; thực tế chỉ có trường hợp `-2^31 / -1`.

### Cách nghĩ

- **Ngây thơ:** trừ số chia khỏi số bị chia cho tới khi không trừ được nữa, đếm số lần. Với `2^31 / 1` cần khoảng hai tỷ phép trừ: quá chậm.
- **Câu hỏi then chốt:** thay vì trừ từng bản một, có thể trừ **nhiều bản cùng lúc** không? Có: `b, 2b, 4b, 8b, ...` đều tính được chỉ bằng phép cộng (`d + d`). Mỗi vòng, trừ đi bản nhân đôi **lớn nhất** còn vừa, cộng hệ số tương ứng (`1, 2, 4, 8, ...`) vào thương.
- Đây chính là phép chia dài trong hệ nhị phân: thương được dựng từ các lũy thừa của 2, giống cách [50. Pow(x, n)](#p0050) dựng lũy thừa từ các bit của số mũ. Mỗi vòng bỏ đi ít nhất một nửa phần còn lại, nên có O(log n) vòng, mỗi vòng O(log n) lần nhân đôi.
- **Cái bẫy tràn số:** trong 32 bit, `-2^31` **không có số đối dương**. Cách tự nhiên "đổi cả hai về dương" sẽ hỏng khi số bị chia là `-2^31`. Mẹo: đổi cả hai về **âm** và làm mọi phép tính ở miền âm, vốn rộng hơn miền dương một đơn vị. Thương cũng được tích lũy dưới dạng số âm, cuối cùng mới đổi dấu nếu cần.
- Khi làm ở miền âm, các phép so bị lật chiều: "|a| ≥ |b|" trở thành `a <= b`; và trước khi nhân đôi `d` phải chắc `d >= -2^30`, nếu không `d + d` sẽ tràn.

### Kiến thức cần có trước

- Phạm vi số nguyên 32 bit, tính không đối xứng của nó (xem phần mở đầu chương).
- Biểu diễn nhị phân: mọi số nguyên là tổng các lũy thừa của 2.
- Phép chia dài trên giấy.

### Ý tưởng và sơ đồ

Chia `43 / 3` (viết bằng số dương cho dễ đọc; code làm ở miền âm):

```mermaid
flowchart TD
    A["Còn 43. Nhân đôi 3: 6, 12, 24 (48 vượt)<br/>trừ 24, thương += 8"] --> B["Còn 19. Nhân đôi 3: 6, 12 (24 vượt)<br/>trừ 12, thương += 4"]
    B --> C["Còn 7. Nhân đôi 3: 6 (12 vượt)<br/>trừ 6, thương += 2"]
    C --> D["Còn 1, nhỏ hơn 3: dừng"]
    D --> R(["Thương = 8 + 4 + 2 = 14"])
```

Toàn bộ luồng xử lý dấu và tràn:

```mermaid
flowchart TD
    S["dividend, divisor"] --> Q0{"dividend = -2^31<br/>và divisor = -1?"}
    Q0 -- "Có" --> M(["Trả 2^31 - 1"])
    Q0 -- "Không" --> N["negative = hai dấu khác nhau<br/>a = -|dividend|, b = -|divisor|"]
    N --> L{"a ≤ b (còn trừ được)?"}
    L -- "Có" --> D["d = b, m = -1<br/>nhân đôi d, m chừng nào<br/>d ≥ -2^30 và d + d ≥ a"]
    D --> U["a -= d, q += m"] --> L
    L -- "Không" --> R(["Trả q nếu negative, ngược lại -q"])
```

### Các bước giải

1. Nếu `dividend == -2^31` và `divisor == -1`, trả `2^31 - 1`.
2. Ghi nhận `negative` khi hai số khác dấu.
3. Đặt `a = -|dividend|`, `b = -|divisor|` (cả hai ≤ 0), `q = 0`.
4. Chừng nào `a <= b`:
   - `d = b`, `m = -1`;
   - chừng nào `d >= -2^30` và `d + d >= a`: `d += d`, `m += m`;
   - `a -= d`, `q += m`.
5. Trả `q` nếu `negative`, ngược lại `-q`.

### Độ phức tạp

- **Thời gian:** O(log² n), tối đa khoảng 31 × 31 phép cộng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Nhân đôi lặp lại** thay `n` bước bằng O(log n) bước; đây là cùng một ý tưởng với lũy thừa nhanh.
- Khi phạm vi không đối xứng, hãy làm việc ở **phía rộng hơn** (miền âm) thay vì dùng kiểu 64 bit.
- Trường hợp tràn duy nhất của phép chia số nguyên có dấu là `MIN / -1`; nhớ nó cho mọi ngôn ngữ.
- Có thể cài đặt bằng dịch bit (`<<`) thay cho `d + d`; ý tưởng không đổi.

### Bài nâng cao gợi ý

- [50. Pow(x, n)](#p0050): lũy thừa nhanh, anh em của phép chia bằng nhân đôi.
- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069): căn bậc hai nguyên không dùng hàm thư viện, giải bằng tìm kiếm nhị phân.
- [371. Sum of Two Integers](#p0371): cộng hai số chỉ bằng phép bit, cũng phải để ý số âm và tràn.

### Bài liên quan (cùng tag)

- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)
- [89. Gray Code](#p0089) (Bit Manipulation, Math)
- [231. Power of Two](#p0231) (Bit Manipulation, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Bit Manipulation, Math)
- [342. Power of Four](#p0342) (Bit Manipulation, Math)
- [371. Sum of Two Integers](#p0371) (Bit Manipulation, Math)

---

## <a id="p0050"></a>50. Pow(x, n)

**Độ khó:** Trung bình · **Tag:** Math, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/powx-n/) · [Lời giải 4 ngôn ngữ](../../medium/0050-powx-n/)

### Bài toán hỏi gì

Tính `x` mũ `n`, với `x` là số thực và `n` là số nguyên 32 bit (có thể âm hoặc bằng 0), không dùng hàm lũy thừa có sẵn.

### Cách nghĩ

- **Ngây thơ:** nhân `x` với chính nó `|n|` lần. Với `n` khoảng hai tỷ, đó là hai tỷ phép nhân: quá chậm.
- **Quan sát then chốt:** `x^n = (x^(n/2))²` khi `n` chẵn, và thêm một thừa số `x` khi `n` lẻ. Mỗi bước giảm `n` một nửa, nên chỉ cần khoảng `log₂ n` bước.
- **Nhìn theo bit:** viết `n` dưới dạng nhị phân, ví dụ `13 = 1101₂ = 8 + 4 + 1`, nên `x^13 = x^8 · x^4 · x^1`. Dãy `x, x², x⁴, x⁸, ...` có được bằng cách bình phương liên tiếp; ta chỉ nhân vào kết quả những lũy thừa ứng với bit 1 của `n`. Đây là **lũy thừa nhị phân** (binary exponentiation), dạng lặp không cần đệ quy.
- **Số mũ âm:** `x^(-n) = (1/x)^n`, nên đổi `x` thành `1/x` và `n` thành `-n`.
- **Bẫy:** `n = -2^31` thì `-n = 2^31` không vừa kiểu `int` 32 bit. Trong C# phải nâng `n` lên `long` trước khi đổi dấu. Trong JavaScript, số `2^31` biểu diễn được, nhưng **toán tử bit** chỉ làm việc trên 32 bit có dấu, nên `n >> 1` sai với `2^31`; dùng `Math.floor(n / 2)` và `n % 2`.

### Kiến thức cần có trước

- Biểu diễn nhị phân của số nguyên, `n & 1` (bit thấp nhất) và `n >> 1` (bỏ bit thấp nhất).
- Quy tắc lũy thừa: `x^(a+b) = x^a · x^b`, `x^(2a) = (x^a)²`.
- Giới hạn số nguyên 32 bit.

### Ý tưởng và sơ đồ

Tính `x^13`, `13 = 1101₂`, đọc bit từ phải sang trái:

```mermaid
flowchart TD
    A["n = 13 (1101), bit 1<br/>result = x, base = x² "] --> B["n = 6 (110), bit 0<br/>result = x, base = x⁴"]
    B --> C["n = 3 (11), bit 1<br/>result = x · x⁴ = x⁵, base = x⁸"]
    C --> D["n = 1 (1), bit 1<br/>result = x⁵ · x⁸ = x¹³, base = x¹⁶"]
    D --> R(["n = 0: trả về x¹³<br/>chỉ 4 vòng thay vì 13 phép nhân"])
```

Dạng đệ quy "bình phương nửa lũy thừa" cho cùng kết quả, cây gọi chỉ có một nhánh:

```mermaid
flowchart LR
    P13["pow(x, 13)"] --> P6["pow(x, 6)"] --> P3["pow(x, 3)"] --> P1["pow(x, 1)"] --> P0["pow(x, 0) = 1"]
    P0 -. "trả 1" .-> P1
    P1 -. "trả 1² · x = x" .-> P3
    P3 -. "trả x² · x = x³" .-> P6
    P6 -. "trả (x³)² = x⁶" .-> P13
```

Mũi tên liền là lời gọi (n giảm một nửa), mũi tên đứt là giá trị trả về. Cuối cùng `pow(x, 13) = (x⁶)² · x = x¹³` vì 13 lẻ.

### Các bước giải

1. Nếu `n < 0`: `x = 1 / x`, `n = -n` (dùng kiểu 64 bit nếu ngôn ngữ cần).
2. `result = 1`.
3. Chừng nào `n > 0`:
   - nếu bit thấp nhất của `n` là 1, `result *= x`;
   - `x *= x`; bỏ bit thấp nhất của `n` (chia đôi).
4. Trả về `result`.

`n = 0` bỏ qua vòng lặp và trả 1. Kết quả quá lớn hoặc quá nhỏ sẽ thành vô cực hoặc 0 theo số thực, đúng như mong đợi.

### Độ phức tạp

- **Thời gian:** O(log |n|).
- **Bộ nhớ:** O(1) với bản lặp; bản đệ quy tốn O(log |n|) ngăn xếp.

### Sau bài này bạn nên biết

- **Lũy thừa nhị phân** là một trong những kỹ thuật dùng lại nhiều nhất: lũy thừa theo modulo, lũy thừa ma trận (tính Fibonacci thứ n trong O(log n)), mã hóa RSA.
- Mọi phép kết hợp có tính kết hợp (associative) đều "lũy thừa nhanh" được, không chỉ phép nhân số.
- Luôn kiểm tra `n = -2^31` khi đổi dấu số nguyên 32 bit.
- Trong JavaScript, toán tử bit cắt số về 32 bit có dấu.

### Bài nâng cao gợi ý

- [372. Super Pow](#p0372): lũy thừa theo modulo với số mũ rất lớn cho dưới dạng mảng chữ số.
- [29. Divide Two Integers](#p0029): phép chia bằng nhân đôi, cùng ý tưởng dựa trên biểu diễn nhị phân.
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070): bài leo cầu thang là dãy Fibonacci, có thể giải bằng lũy thừa ma trận 2×2 trong O(log n).

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [60. Permutation Sequence](#p0060) (Math, Recursion)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Recursion)
- [231. Power of Two](#p0231) (Math, Recursion)
- [233. Number of Digit One](#p0233) (Math, Recursion)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Math, Recursion)

---

## <a id="p0060"></a>60. Permutation Sequence

**Độ khó:** Khó · **Tag:** Math, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/permutation-sequence/) · [Lời giải 4 ngôn ngữ](../../hard/0060-permutation-sequence/)

### Bài toán hỏi gì

Xếp mọi hoán vị của các chữ số `1` tới `n` theo thứ tự từ điển. Trả về hoán vị ở vị trí thứ `k` (đếm từ 1) dưới dạng chuỗi.

### Cách nghĩ

- **Ngây thơ:** sinh hoán vị lần lượt (bằng quay lui, hoặc gọi "hoán vị kế tiếp" ở [31. Next Permutation](02-hai-con-tro.md#p0031) `k - 1` lần) cho tới hoán vị thứ `k`. Với `n = 9`, `k` có thể tới `9! = 362880`, mỗi hoán vị tốn O(n): chạy được nhưng lãng phí, và không mở rộng được khi n lớn hơn.
- **Câu hỏi then chốt:** không cần **liệt kê**, chỉ cần **đếm**. Có bao nhiêu hoán vị bắt đầu bằng chữ số `1`? Đúng `(n-1)!`. Bắt đầu bằng `2`? Cũng `(n-1)!`. Danh sách sắp xếp vì vậy chia thành `n` **khối** bằng nhau, mỗi khối `(n-1)!` hoán vị.
- Với hạng đếm từ 0 là `k - 1`, chữ số đầu tiên là chữ số thứ `(k-1) / (n-1)!` trong các chữ số chưa dùng, và vị trí bên trong khối là `(k-1) % (n-1)!`. Lặp lại với `(n-2)!`, `(n-3)!`, ..., `0!` trên các chữ số còn lại.
- Đây chính là viết `k - 1` trong **hệ đếm giai thừa** (factorial number system): mỗi "chữ số" của biểu diễn đó là chỉ số vào danh sách chữ số chưa dùng, danh sách này ngắn dần.
- **Vì sao đổi sang hạng từ 0?** Với hạng từ 1, hoán vị cuối của một khối cho thương lệch sang khối sau. Đổi sang 0 làm phép chia khớp tự nhiên với chỉ số mảng.

### Kiến thức cần có trước

- Số hoán vị của n phần tử là `n!`; cố định phần tử đầu còn `(n-1)!`.
- Thứ tự từ điển của hoán vị ([31. Next Permutation](02-hai-con-tro.md#p0031), [46. Permutations](09-quay-lui.md#p0046)).
- Chia lấy thương và dư (`divmod`).

### Ý tưởng và sơ đồ

Ví dụ `n = 4`, `k = 9`, hạng từ 0 là `8`. Các chữ số chưa dùng `[1, 2, 3, 4]`:

```mermaid
flowchart TD
    A["Hạng 8, khối cỡ 3! = 6<br/>8 / 6 = 1, dư 2<br/>lấy chỉ số 1 của [1,2,3,4] → 2"] --> B["Hạng 2, khối cỡ 2! = 2<br/>2 / 2 = 1, dư 0<br/>lấy chỉ số 1 của [1,3,4] → 3"]
    B --> C["Hạng 0, khối cỡ 1! = 1<br/>0 / 1 = 0, dư 0<br/>lấy chỉ số 0 của [1,4] → 1"]
    C --> D["Hạng 0, khối cỡ 0! = 1<br/>lấy chỉ số 0 của [4] → 4"]
    D --> R(["Kết quả '2314'"])
```

Nhìn theo khối ở mức đầu tiên: 24 hoán vị chia thành 4 khối, hạng 8 rơi vào khối thứ hai.

```mermaid
flowchart LR
    K1["Khối '1...'<br/>hạng 0-5"] --> K2["Khối '2...'<br/>hạng 6-11<br/>hạng 8 ở đây"] --> K3["Khối '3...'<br/>hạng 12-17"] --> K4["Khối '4...'<br/>hạng 18-23"]
```

### Các bước giải

1. Tạo danh sách chữ số `1..n` và bảng giai thừa `0!..(n-1)!`.
2. Đặt `k = k - 1`.
3. Với `pos` từ `n - 1` về 0: `index = k / pos!`, `k = k % pos!`; lấy (và xóa) chữ số tại `index` khỏi danh sách, nối vào kết quả.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n²) vì xóa phần tử khỏi danh sách tốn O(n); với `n ≤ 9` gần như tức thời.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- **Đếm thay vì liệt kê:** khi cần phần tử thứ k trong một thứ tự có cấu trúc, tính kích thước mỗi khối rồi chia để nhảy thẳng tới khối đúng.
- **Hệ đếm giai thừa** ánh xạ một-một giữa số `0..n!-1` và các hoán vị; chiều ngược lại cho "hạng của một hoán vị".
- Đổi về chỉ số từ 0 trước khi chia là mẹo tránh lỗi lệch một.
- Cùng tư duy "đếm theo khối" dùng được cho tổ hợp thứ k, chuỗi thứ k trong thứ tự từ điển.

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): hoán vị kế tiếp; cách sinh lần lượt mà bài này tránh được.
- [46. Permutations](09-quay-lui.md#p0046): sinh mọi hoán vị bằng quay lui.
- [47. Permutations II](09-quay-lui.md#p0047): hoán vị có phần tử trùng, cần đếm cẩn thận hơn nếu muốn tìm hoán vị thứ k.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [50. Pow(x, n)](#p0050) (Math, Recursion)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Recursion)
- [231. Power of Two](#p0231) (Math, Recursion)
- [233. Number of Digit One](#p0233) (Math, Recursion)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Math, Recursion)

---

## <a id="p0089"></a>89. Gray Code

**Độ khó:** Trung bình · **Tag:** Math, Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/gray-code/) · [Lời giải 4 ngôn ngữ](../../medium/0089-gray-code/)

### Bài toán hỏi gì

Liệt kê tất cả `2^n` số có `n` bit, bắt đầu từ 0, theo một thứ tự mà hai số liền nhau chỉ khác nhau đúng một bit, và số cuối cũng chỉ khác số đầu (0) đúng một bit. Thứ tự nào thỏa các điều kiện đó đều được chấp nhận.

### Cách nghĩ

- **Cách tìm kiếm:** coi mỗi số là một đỉnh, nối hai đỉnh khác nhau một bit, rồi quay lui tìm đường đi qua mọi đỉnh (chu trình Hamilton trên hình lập phương n chiều). Đúng, nhưng quay lui có thể tốn rất nhiều thời gian và không cho thấy cấu trúc.
- **Câu hỏi then chốt:** nếu đã có lời giải cho `n - 1` bit, có dựng lời giải cho `n` bit được không? Thử: lấy dãy `n - 1` bit, rồi nối thêm **chính dãy đó theo thứ tự ngược**, bật bit cao `2^(n-1)` cho mọi số ở nửa sau.
  - Trong mỗi nửa, hai số liền nhau khác một bit (theo quy nạp; bật cùng một bit cao không làm thay đổi điều đó).
  - Ở **chỗ nối**, số cuối của nửa đầu và số đầu của nửa sau là cùng một số, chỉ khác bit cao.
  - Số cuối cùng là `2^(n-1)` (số 0 được bật bit cao), khác 0 đúng một bit. Vòng khép kín.
- Cách xây "phản chiếu" (reflected) này tạo ra **mã Gray nhị phân phản chiếu**. Nó còn có công thức đóng: số thứ `i` là `i ^ (i >> 1)`.
- **Vì sao công thức đúng?** Đi từ `i` lên `i + 1` lật một loạt bit cuối (các bit 1 cuối thành 0, bit 0 kế tiếp thành 1). XOR với bản dịch phải một bit triệt tiêu tất cả các lần lật đó trừ đúng một, nên hai mã liền nhau khác đúng một bit.

### Kiến thức cần có trước

- Phép XOR và dịch bit; `1 << n` bằng `2^n`.
- Quy nạp toán học, cách dựng lời giải cỡ n từ lời giải cỡ n - 1.
- (Tùy chọn) Quay lui, để hiểu cách giải bằng tìm kiếm ([78. Subsets](09-quay-lui.md#p0078)).

### Ý tưởng và sơ đồ

Phản chiếu từ 1 bit lên 3 bit:

```mermaid
flowchart TD
    A["n = 1: 0, 1"] --> B["n = 2: 00, 01 | phản chiếu + bật bit 1 → 11, 10"]
    B --> C["n = 3: 000, 001, 011, 010 | 110, 111, 101, 100"]
    C --> R(["Thập phân: 0, 1, 3, 2, 6, 7, 5, 4"])
```

Công thức `i ^ (i >> 1)` cho cùng dãy:

```mermaid
flowchart LR
    I0["i=0: 000^000 = 000"] --> I1["i=1: 001^000 = 001"] --> I2["i=2: 010^001 = 011"] --> I3["i=3: 011^001 = 010"] --> I4["i=4: 100^010 = 110"] --> I5["i=5: 101^010 = 111"] --> I6["i=6: 110^011 = 101"] --> I7["i=7: 111^011 = 100"]
```

Ví dụ từ `i = 3` (`011`) lên `i = 4` (`100`): ba bit đều lật, nhưng sau XOR với bản dịch, mã chỉ đổi từ `010` thành `110`, khác đúng bit cao nhất.

### Các bước giải

1. Với `i` từ `0` tới `2^n - 1`, đưa `i ^ (i >> 1)` vào kết quả.
2. Trả về danh sách.

Cách xây phản chiếu (cùng kết quả): bắt đầu với `[0]`; với mỗi bit `b` từ 0 tới `n - 1`, duyệt danh sách hiện tại từ cuối về đầu và nối thêm `giá trị | (1 << b)`.

### Độ phức tạp

- **Thời gian:** O(2^n), một phép tính cho mỗi giá trị đầu ra.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- **Xây theo quy nạp:** hỏi "từ lời giải cỡ n - 1, làm sao có lời giải cỡ n?" thường mở ra cả lời giải lẫn chứng minh.
- **Mã Gray** `i ^ (i >> 1)` dùng trong bộ mã hóa vị trí, sửa lỗi, và để duyệt mọi tập con sao cho mỗi bước chỉ thêm hoặc bớt một phần tử.
- Muốn đổi ngược từ mã Gray về `i`: XOR dồn mọi bản dịch phải của mã (`g ^ (g >> 1) ^ (g >> 2) ^ ...`).
- Khi đề chấp nhận "thứ tự bất kỳ", hãy tìm cấu trúc có sẵn thay vì tìm kiếm.

### Bài nâng cao gợi ý

- [1238. Circular Permutation in Binary Representation](#p1238): mã Gray bắt đầu từ một số cho trước; XOR cả dãy với số đó.
- [78. Subsets](09-quay-lui.md#p0078): liệt kê mọi tập con; có thể dùng mặt nạ bit hoặc thứ tự mã Gray.
- [338. Counting Bits](#p0338): một bài quy hoạch động nhỏ dựa trên quan hệ giữa `i` và `i >> 1`.
- [191. Number of 1 Bits](#p0191): thao tác bit cơ bản, đếm số bit 1.

### Bài liên quan (cùng tag)

- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Backtracking, Bit Manipulation, Math)
- [1238. Circular Permutation in Binary Representation](#p1238) (Backtracking, Bit Manipulation, Math)
- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Backtracking, Bit Manipulation, Math)
- [1863. Sum of All Subset XOR Totals](#p1863) (Backtracking, Bit Manipulation, Math)
- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)

---

## <a id="p0136"></a>136. Single Number

**Độ khó:** Dễ · **Tag:** Array, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/single-number/) · [Lời giải 4 ngôn ngữ](../../easy/0136-single-number/)

### Bài toán hỏi gì

Trong một mảng số nguyên, mọi giá trị xuất hiện đúng hai lần, trừ một giá trị chỉ xuất hiện một lần. Tìm giá trị đó với thời gian tuyến tính và bộ nhớ phụ hằng số.

### Cách nghĩ

- **Cách dễ nghĩ:** đếm số lần xuất hiện bằng bảng băm rồi tìm khóa có đếm bằng 1. O(n) thời gian nhưng O(n) bộ nhớ, trái yêu cầu.
- **Sắp xếp rồi xét từng cặp:** O(1) bộ nhớ phụ (nếu sắp xếp tại chỗ) nhưng O(n log n).
- **Câu hỏi then chốt:** có phép toán nào khiến hai số **giống nhau tự triệt tiêu**, bất kể chúng nằm ở đâu trong mảng? Phép cộng thì không (`a + a = 2a`), nhưng **XOR** thì có: `a ^ a = 0`, `a ^ 0 = a`.
- XOR còn **giao hoán** và **kết hợp**, nên thứ tự không quan trọng: XOR cả mảng tương đương với việc gom từng cặp lại cạnh nhau, mỗi cặp thành 0, chỉ còn lại số lẻ loi.
- Nhìn theo từng bit: XOR là phép cộng **modulo 2** trên mỗi bit. Mỗi bit của đáp án bằng số lần bit đó bật trong mảng, lấy modulo 2. Cách nhìn này sẽ mở rộng được cho [137. Single Number II](#p0137).

### Kiến thức cần có trước

- Biểu diễn nhị phân và các phép toán bit `&`, `|`, `^`.
- Tính chất của XOR: `a ^ a = 0`, `a ^ 0 = a`, giao hoán, kết hợp.
- Số âm được biểu diễn bằng bù hai; XOR vẫn đúng với số âm.

### Ý tưởng và sơ đồ

Với `nums = [4, 1, 2, 1, 2]`:

```mermaid
flowchart LR
    S["result = 0"] --> A["^ 4 → 4"]
    A --> B["^ 1 → 5"]
    B --> C["^ 2 → 7"]
    C --> D["^ 1 → 6"]
    D --> E["^ 2 → 4"]
    E --> R(["Trả về 4"])
```

Các giá trị trung gian trông lộn xộn, nhưng nếu sắp lại thứ tự thì dễ thấy vì sao kết quả là 4:

```mermaid
flowchart TD
    X["4 ^ 1 ^ 2 ^ 1 ^ 2"] --> Y["= 4 ^ (1 ^ 1) ^ (2 ^ 2)<br/>nhờ giao hoán và kết hợp"]
    Y --> Z["= 4 ^ 0 ^ 0"]
    Z --> W(["= 4"])
```

### Các bước giải

1. Đặt `result = 0`.
2. Với mỗi phần tử `x`, gán `result = result ^ x`.
3. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- XOR là công cụ "**triệt tiêu theo cặp**": bất cứ khi nào đề nói "mọi thứ xuất hiện hai lần trừ...", hãy nghĩ tới XOR.
- XOR = cộng modulo 2 trên từng bit. Đổi modulo 2 thành modulo k là cách tổng quát hóa (xem [137. Single Number II](#p0137)).
- Mẹo này không cần biết khoảng giá trị và không lo tràn số, khác với cách dùng tổng.
- XOR cả mảng còn cho biết **XOR của hai số lẻ loi** khi có hai số như vậy; từ đó tách chúng ra bằng một bit khác nhau ([260. Single Number III](#p0260)).

### Bài nâng cao gợi ý

- [137. Single Number II](#p0137): mọi số xuất hiện ba lần trừ một; XOR không còn đủ, cần đếm bit modulo 3.
- [260. Single Number III](#p0260): có hai số lẻ loi; XOR toàn mảng rồi chia nhóm theo một bit khác nhau.
- [268. Missing Number](01-mang-va-bang-bam.md#p0268): XOR các chỉ số với các giá trị để tìm số bị thiếu.
- [389. Find the Difference](#p0389): cùng mẹo XOR, áp dụng trên ký tự của hai chuỗi.

### Bài liên quan (cùng tag)

- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Array, Bit Manipulation)
- [137. Single Number II](#p0137) (Array, Bit Manipulation)
- [260. Single Number III](#p0260) (Array, Bit Manipulation)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation)
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287) (Array, Bit Manipulation)

---

## <a id="p0137"></a>137. Single Number II

**Độ khó:** Trung bình · **Tag:** Array, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/single-number-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0137-single-number-ii/)

### Bài toán hỏi gì

Mọi giá trị trong mảng xuất hiện đúng ba lần, trừ một giá trị xuất hiện đúng một lần. Tìm giá trị đó trong thời gian tuyến tính, bộ nhớ phụ hằng số.

### Cách nghĩ

- **Bảng băm đếm số lần:** O(n) thời gian nhưng O(n) bộ nhớ.
- **XOR như [136. Single Number](#p0136)?** Không được: ba bản sao `a ^ a ^ a = a`, không triệt tiêu.
- **Câu hỏi then chốt:** XOR thực chất là gì? Là **đếm số lần mỗi bit bật, modulo 2**. Bài này cần đúng thứ đó nhưng **modulo 3**. Xét một vị trí bit: các giá trị xuất hiện ba lần đóng góp bội số của 3 vào số lần bit đó bật; số lẻ loi đóng góp thêm 0 hoặc 1. Vậy `count % 3` của mỗi bit chính là bit tương ứng của đáp án.
- **Cách 1 (dễ hiểu):** với mỗi bit từ 0 đến 31, đếm số phần tử có bit đó bật, giữ bit nếu `count % 3 == 1`. O(32n), O(1) bộ nhớ. Ở ngôn ngữ số nguyên cố định 32 bit phải xử lý bit dấu cẩn thận.
- **Cách 2 (cách repo dùng):** chạy **32 bộ đếm modulo 3 song song** bằng phép toán bit. Bộ đếm modulo 3 có ba trạng thái 0, 1, 2, cần hai bit để lưu: gom bit thấp của cả 32 bộ đếm vào số `ones`, bit cao vào số `twos`. Khi một bit của `x` bật, trạng thái tại vị trí đó đi vòng 0 → 1 → 2 → 0. Hai công thức sau thực hiện đúng vòng đó cho mọi bit cùng lúc:
  - `ones = (ones ^ x) & ~twos`
  - `twos = (twos ^ x) & ~ones`
- Cuối cùng mọi bộ đếm ở trạng thái 0 hoặc 1, nên `ones` chính là đáp án.

### Kiến thức cần có trước

- Mẹo XOR của [136. Single Number](#p0136) và cách hiểu "XOR = cộng modulo 2 theo từng bit".
- Phép toán bit `&`, `^`, `~` và biểu diễn bù hai.
- Khái niệm máy trạng thái hữu hạn (một bộ đếm vòng).

### Ý tưởng và sơ đồ

Máy trạng thái của **một** vị trí bit khi bit đó của `x` bằng 1 (khi bằng 0 thì đứng yên). Trạng thái được mã hóa bằng cặp bit (`twos`, `ones`):

```mermaid
stateDiagram-v2
    S0: Đếm 0, twos 0, ones 0
    S1: Đếm 1, twos 0, ones 1
    S2: Đếm 2, twos 1, ones 0
    [*] --> S0
    S0 --> S1: bit bật
    S1 --> S2: bit bật
    S2 --> S0: bit bật
```

Kiểm tra hai công thức trên một vị trí bit khi bit của `x` bật:

```mermaid
flowchart TD
    A["Đếm 0: ones 0, twos 0"] --> A1["ones = (0 ^ 1) & ~0 = 1<br/>twos = (0 ^ 1) & ~1 = 0"]
    A1 --> B["Đếm 1: ones 1, twos 0"]
    B --> B1["ones = (1 ^ 1) & ~0 = 0<br/>twos = (0 ^ 1) & ~0 = 1"]
    B1 --> C["Đếm 2: ones 0, twos 1"]
    C --> C1["ones = (0 ^ 1) & ~1 = 0<br/>twos = (1 ^ 1) & ~0 = 0"]
    C1 --> D(["Về đếm 0: ones 0, twos 0"])
```

Với `nums = [2, 2, 3, 2]` (nhị phân `10, 10, 11, 10`): bit 1 bật bốn lần, 4 mod 3 = 1; bit 0 bật một lần. Đáp án `11` = 3.

### Các bước giải

1. `ones = 0`, `twos = 0`.
2. Với mỗi `x`: `ones = (ones ^ x) & ~twos`, sau đó `twos = (twos ^ x) & ~ones` (thứ tự quan trọng: dòng thứ hai dùng `ones` mới).
3. Trả về `ones`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử hai phép gán.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Mọi thứ lặp k lần trừ một" → **đếm bit modulo k**. Với k = 2 đó là XOR.
- Một số nguyên có thể chứa **32 bộ đếm 1-bit song song**; hai số nguyên chứa 32 bộ đếm 2-bit. Đây là kỹ thuật "bit-slicing".
- Khi tự thiết kế công thức bit, hãy **kiểm chứng bằng bảng trạng thái** như sơ đồ trên thay vì đoán.
- Cách đếm từng bit dễ viết hơn trong phỏng vấn; nhớ xử lý bit 31 (bit dấu) ở C#/Java, và trong Python phải đổi kết quả về số âm nếu bit 31 bật.

### Bài nâng cao gợi ý

- [136. Single Number](#p0136): phiên bản "hai lần", nền tảng của bài này.
- [260. Single Number III](#p0260): hai số lẻ loi, mỗi số khác xuất hiện hai lần.
- [191. Number of 1 Bits](#p0191): luyện thao tác đếm bit cơ bản.
- [29. Divide Two Integers](#p0029): một bài khác cần tư duy theo từng bit và cẩn thận với bit dấu.

### Bài liên quan (cùng tag)

- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Array, Bit Manipulation)
- [136. Single Number](#p0136) (Array, Bit Manipulation)
- [260. Single Number III](#p0260) (Array, Bit Manipulation)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation)
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287) (Array, Bit Manipulation)

---

## <a id="p0149"></a>149. Max Points on a Line

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Geometry, Euclidean Algorithm, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/max-points-on-a-line/) · [Lời giải 4 ngôn ngữ](../../hard/0149-max-points-on-a-line/)

### Bài toán hỏi gì

Cho các điểm phân biệt có tọa độ nguyên trên mặt phẳng. Tìm số điểm lớn nhất cùng nằm trên một đường thẳng.

### Cách nghĩ

- **Ngây thơ:** mỗi cặp điểm xác định một đường thẳng; với mỗi cặp, đếm xem bao nhiêu điểm khác nằm trên đường đó. O(n²) cặp × O(n) kiểm tra = O(n³).
- **Câu hỏi then chốt:** nếu **cố định một điểm** `A`, làm sao biết nhanh những điểm nào thẳng hàng với `A`? Mọi đường thẳng qua `A` được xác định hoàn toàn bởi **hướng** của nó. Hai điểm `B`, `C` thẳng hàng với `A` khi và chỉ khi vector `AB` và `AC` cùng hướng (hoặc ngược hướng). Vậy: nhóm các điểm khác theo hướng nhìn từ `A` bằng **bảng băm**, nhóm lớn nhất cộng thêm `A` là đường tốt nhất qua `A`.
- Thử mọi điểm làm `A` là đủ, vì đường thẳng tốt nhất đi qua ít nhất một điểm. O(n²).
- **Khó ở đâu: biểu diễn hướng thế nào cho đúng?**
  - Dùng độ dốc dạng số thực `dy / dx`: dễ sai vì làm tròn (hai độ dốc rất gần nhau có thể bị coi là bằng), và phải xử lý riêng đường thẳng đứng (`dx = 0`).
  - Dùng cặp số nguyên `(dx, dy)` **rút gọn** bằng ước chung lớn nhất: `(2, 4)` và `(1, 2)` thành cùng một khóa. Chính xác tuyệt đối.
  - **Chuẩn hóa dấu:** `(1, 2)` và `(-1, -2)` là cùng một đường thẳng. Quy ước `dx > 0`, hoặc `dx = 0` thì `dy > 0`. Khi đó đường thẳng đứng thành `(0, 1)`, đường nằm ngang thành `(1, 0)`, không cần trường hợp riêng.
- Đề đảm bảo các điểm phân biệt, nên không cần xử lý điểm trùng (nếu có, phải đếm riêng và cộng vào mọi nhóm).
- Chỉ cần xét `j > i`: một đường chứa `i` và một điểm trước `i` đã được đếm khi cố định điểm đó.

### Kiến thức cần có trước

- Bảng băm để đếm nhóm ([1. Two Sum](01-mang-va-bang-bam.md#p0001), [49. Group Anagrams](01-mang-va-bang-bam.md#p0049)).
- Thuật toán Euclid tìm ước chung lớn nhất (gcd).
- Hình học cơ bản: hai vector cùng phương khi tỉ lệ tọa độ bằng nhau.

### Ý tưởng và sơ đồ

Cách tạo khóa hướng cho một cặp điểm:

```mermaid
flowchart TD
    P["Điểm A = (x1, y1), B = (x2, y2)"] --> D["dx = x2 - x1, dy = y2 - y1"]
    D --> G["g = gcd(|dx|, |dy|)<br/>dx = dx / g, dy = dy / g"]
    G --> Q{"dx < 0, hoặc<br/>dx = 0 và dy < 0?"}
    Q -- "Có" --> F["Đổi dấu cả hai"] --> K(["Khóa (dx, dy)"])
    Q -- "Không" --> K
```

Ví dụ cố định `A = (1, 1)` với các điểm `(3, 2), (5, 3), (4, 1), (2, 3), (1, 4)`:

```mermaid
flowchart LR
    A["A = (1, 1)"] --> K1["(3, 2): (2, 1)"]
    A --> K2["(5, 3): (4, 2) → (2, 1)"]
    A --> K3["(4, 1): (3, 0) → (1, 0)"]
    A --> K4["(2, 3): (1, 2)"]
    A --> K5["(1, 4): (0, 3) → (0, 1)"]
    K1 --> R["Nhóm (2, 1) có 2 điểm<br/>đường qua A tốt nhất: 3 điểm"]
    K2 --> R
```

Khi cố định `(3, 2)` thì `(4, 1)`, `(2, 3)`, `(1, 4)` cho các vector `(1, -1)`, `(-1, 1)` và `(-2, 2)`; sau khi rút gọn và chuẩn hóa dấu cả ba đều thành khóa `(1, -1)`. Ba điểm cộng thêm `(3, 2)` là **4**, chính là đáp án.

### Các bước giải

1. Nếu có không quá 2 điểm, trả về số điểm.
2. Với mỗi điểm `i`: tạo bảng băm rỗng; với mỗi `j > i`, tính khóa hướng rút gọn và chuẩn hóa dấu, tăng đếm của khóa đó, cập nhật `best = max(best, đếm + 1)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n² · log C), với log C là chi phí gcd trên tọa độ cỡ C.
- **Bộ nhớ:** O(n) cho bảng băm của một điểm cố định.

### Sau bài này bạn nên biết

- **Cố định một phần tử rồi đếm bằng bảng băm** biến nhiều bài O(n³) thành O(n²).
- Tránh số thực làm khóa băm; dùng **phân số rút gọn bằng gcd** kèm **chuẩn hóa dấu** để mỗi đối tượng có đúng một biểu diễn.
- Một biểu diễn chuẩn tốt sẽ tự lo các trường hợp biên (đường đứng, đường ngang) thay vì phải viết `if` riêng.
- Cẩn thận tràn số nếu tính tích chéo với tọa độ lớn; cách gcd chỉ dùng hiệu tọa độ nên an toàn với số nguyên 32 bit trong giới hạn của đề.

### Bài nâng cao gợi ý

- [1232. Check If It Is a Straight Line](#p1232): phiên bản dễ, kiểm tra mọi điểm có thẳng hàng không bằng tích chéo.
- [447. Number of Boomerangs](01-mang-va-bang-bam.md#p0447): cùng mẫu "cố định một điểm, đếm bằng bảng băm", nhưng nhóm theo khoảng cách.
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049): một bài khác cần tìm **biểu diễn chuẩn** làm khóa băm cho các phần tử tương đương.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Euclidean Algorithm, Greatest Common Divisor, Hash Table, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Hash Table, Math)
- [939. Minimum Area Rectangle](#p0939) (Array, Geometry, Hash Table, Math)
- [963. Minimum Area Rectangle II](#p0963) (Array, Geometry, Hash Table, Math)
- [1250. Check If It Is a Good Array](#p1250) (Array, Euclidean Algorithm, Greatest Common Divisor, Math)
- [1819. Number of Different Subsequences GCDs](#p1819) (Array, Euclidean Algorithm, Greatest Common Divisor, Math)

---

## <a id="p0166"></a>166. Fraction to Recurring Decimal

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/fraction-to-recurring-decimal/) · [Lời giải 4 ngôn ngữ](../../medium/0166-fraction-to-recurring-decimal/)

### Bài toán hỏi gì

Cho tử số và mẫu số nguyên, viết giá trị phân số dưới dạng chuỗi thập phân. Nếu phần thập phân lặp vô hạn, đặt **khối lặp** trong ngoặc đơn, ví dụ `1/6` thành `"0.1(6)"`.

### Cách nghĩ

- **Ý tưởng sai đầu tiên:** tính bằng số thực rồi đổi ra chuỗi. Số thực chỉ có khoảng 15-17 chữ số có nghĩa và không biết đâu là khối lặp, nên hướng này không dùng được.
- **Làm như trên giấy:** chia dài (long division). Sau phần nguyên, mỗi bước: nhân số dư với 10, viết chữ số `r*10 / d`, số dư mới là `r*10 % d`.
- **Câu hỏi then chốt:** khi nào các chữ số bắt đầu lặp? Chữ số tiếp theo và số dư tiếp theo **chỉ phụ thuộc vào số dư hiện tại**. Vậy nếu một số dư xuất hiện **lần thứ hai**, mọi thứ từ lần đầu nó xuất hiện sẽ lặp lại y hệt, mãi mãi.
- Điều đó biến bài toán thành **phát hiện chu trình** trên dãy số dư. Dùng bảng băm `số dư → vị trí chữ số nó sinh ra trong kết quả`; khi gặp lại số dư, chèn `(` tại vị trí đã lưu và thêm `)` ở cuối.
- **Vì sao chắc chắn dừng?** Số dư nằm trong `1..d-1`, nên sau tối đa `d - 1` bước, hoặc số dư về 0 (số thập phân hữu hạn), hoặc một số dư lặp lại.
- **Các bẫy biên:** dấu âm (chỉ thêm `-` khi đúng một trong hai số âm và kết quả khác 0); trị tuyệt đối của `-2^31` không vừa kiểu `int` 32 bit, nên trong C# phải dùng `long`.

### Kiến thức cần có trước

- Phép chia dài trên giấy, phép chia lấy nguyên và lấy dư.
- Bảng băm để ghi nhớ trạng thái đã gặp (xem [1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Ý thức về tràn số với số nguyên 32 bit (xem [7. Reverse Integer](#p0007), [29. Divide Two Integers](#p0029)).

### Ý tưởng và sơ đồ

Với `4 / 333`, dãy số dư lặp sau ba bước:

```mermaid
flowchart LR
    S["Phần nguyên 0<br/>r = 4"] --> A["r = 4 lưu vị trí 2<br/>40 / 333 = 0, r = 40"]
    A --> B["r = 40 lưu vị trí 3<br/>400 / 333 = 1, r = 67"]
    B --> C["r = 67 lưu vị trí 4<br/>670 / 333 = 2, r = 4"]
    C --> D["r = 4 đã gặp ở vị trí 2"]
    D --> R(["'0.(012)'"])
```

Ở đây "vị trí" là chỉ số trong danh sách ký tự kết quả `['0', '.', ...]`, nên chữ số đầu tiên sau dấu chấm có vị trí 2.

Vòng chia dài và điểm dừng:

```mermaid
flowchart TD
    I["Ghi dấu, phần nguyên n / d<br/>r = n % d"] --> Z{"r == 0?"}
    Z -- "Có" --> DONE(["Trả về kết quả"])
    Z -- "Không" --> DOT["Thêm dấu chấm"]
    DOT --> Q{"r đã có trong bảng?"}
    Q -- "Có, tại p" --> P["Chèn '(' tại p, thêm ')'"]
    P --> DONE
    Q -- "Chưa" --> W["Lưu r → vị trí hiện tại<br/>thêm chữ số r*10 / d<br/>r = r*10 % d"]
    W --> Z2{"r == 0?"}
    Z2 -- "Có" --> DONE
    Z2 -- "Không" --> Q
```

### Các bước giải

1. Tử số bằng 0 thì trả về `"0"`.
2. Thêm `-` nếu đúng một trong hai số âm; làm việc tiếp với trị tuyệt đối `n`, `d` (kiểu 64 bit nếu cần).
3. Thêm phần nguyên `n / d`; số dư `r = n % d`. Nếu `r == 0`, trả về.
4. Thêm dấu chấm. Khi `r != 0`:
   - Nếu `r` đã có trong bảng tại vị trí `p`: chèn `(` tại `p`, thêm `)`, dừng.
   - Lưu `r → độ dài hiện tại`, thêm chữ số `r * 10 / d`, gán `r = r * 10 % d`.
5. Ghép kết quả.

### Độ phức tạp

- **Thời gian:** O(d) trong trường hợp xấu nhất, mỗi số dư khác nhau xuất hiện tối đa một lần (thực tế độ dài chu kỳ nhỏ hơn `d`).
- **Bộ nhớ:** O(d) cho bảng băm và các chữ số.

### Sau bài này bạn nên biết

- Khi một quá trình có **trạng thái hữu hạn** và bước tiếp theo chỉ phụ thuộc trạng thái hiện tại, nó chắc chắn rơi vào chu trình. Phát hiện chu trình bằng bảng băm "trạng thái → thời điểm gặp".
- Lưu **vị trí** gặp lần đầu (không chỉ "đã gặp hay chưa") để biết chu trình bắt đầu từ đâu.
- Xử lý dấu tách riêng, làm việc với trị tuyệt đối, và nghĩ đến tràn số ở giá trị nhỏ nhất của `int`.
- Mẫu số chỉ có ước nguyên tố 2 và 5 thì phân số luôn là số thập phân hữu hạn; ngược lại nó lặp.

### Bài nâng cao gợi ý

- [202. Happy Number](#p0202): lại là dãy trạng thái hữu hạn, phát hiện chu trình bằng bảng băm hoặc hai con trỏ nhanh chậm.
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): tìm điểm bắt đầu chu trình trong danh sách liên kết, tương tự việc tìm chỗ đặt `(`.
- [29. Divide Two Integers](#p0029): chia số nguyên không dùng phép chia, cùng các bẫy về dấu và `-2^31`.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math, String)
- [423. Reconstruct Original Digits from English](01-mang-va-bang-bam.md#p0423) (Hash Table, Math, String)
- [770. Basic Calculator IV](04-xu-ly-chuoi.md#p0770) (Hash Table, Math, String)
- [1830. Minimum Number of Operations to Make String Sorted](#p1830) (Hash Table, Math, String)
- [2019. The Score of Students Solving Math Expression](#p2019) (Hash Table, Math, String)

---

## <a id="p0168"></a>168. Excel Sheet Column Title

**Độ khó:** Dễ · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/excel-sheet-column-title/) · [Lời giải 4 ngôn ngữ](../../easy/0168-excel-sheet-column-title/)

### Bài toán hỏi gì

Cho một số thứ tự cột (bắt đầu từ 1), trả về nhãn chữ cái mà bảng tính dùng cho cột đó: 1 là `A`, 26 là `Z`, 27 là `AA`, và cứ thế tiếp tục.

### Cách nghĩ

- **Ngây thơ:** đếm dần từ `A`, `B`, ... tăng nhãn như tăng một bộ đếm cho đến khi đủ số. Đúng, nhưng mất O(n) bước với n có thể lên tới hơn hai tỉ.
- **Quan sát:** nhãn trông giống một số viết trong **hệ cơ số 26**, mỗi chữ cái là một chữ số. Vậy chỉ cần đổi cơ số như đổi từ thập phân sang nhị phân: lấy phần dư làm chữ số cuối, chia nguyên để sang chữ số kế tiếp.
- **Cái bẫy:** hệ này **không có chữ số 0**. Các chữ cái biểu diễn 1..26 chứ không phải 0..25. Nếu làm thẳng `n % 26`, số 26 cho dư 0 (không có chữ nào ứng với 0) và sinh thêm một chữ số thừa ở đầu.
- **Chìa khóa:** trước mỗi bước, trừ đi 1. Khi đó chữ số cuối nằm trong 0..25, ánh xạ thẳng sang `A..Z`, và phép chia nguyên cho 26 đưa ta đúng về phần còn lại. Hệ đếm kiểu này gọi là **cơ số 26 song ánh** (bijective base-26).

### Kiến thức cần có trước

- Đổi cơ số bằng cách lặp `% b` và `// b`.
- Mã ký tự: `'A' + d` cho chữ cái thứ d (tính từ 0).
- Bài ngược lại: [171. Excel Sheet Column Number](#p0171).

### Ý tưởng và sơ đồ

So sánh hai cách với `n = 26`: cách sai cho dư 0, cách đúng trừ 1 trước rồi mới lấy dư.

```mermaid
flowchart TD
    N["n = 26"] --> W{"Lấy n % 26 ngay?"}
    W -- "Sai" --> W1["26 % 26 = 0<br/>không có chữ cái cho 0"]
    W -- "Đúng: trừ 1 trước" --> R1["n - 1 = 25<br/>25 % 26 = 25 → 'Z'"]
    R1 --> R2["n = 25 // 26 = 0<br/>dừng"]
    R2 --> OUT(["Kết quả: Z"])
```

Lần theo với `n = 701`:

```mermaid
flowchart LR
    A["n = 701<br/>n - 1 = 700<br/>700 % 26 = 24 → 'Y'<br/>n = 700 // 26 = 26"] --> B["n = 26<br/>n - 1 = 25<br/>25 % 26 = 25 → 'Z'<br/>n = 25 // 26 = 0"]
    B --> C(["Đảo lại: 'ZY'"])
```

Các chữ cái sinh ra từ phải sang trái (hàng đơn vị trước), nên cuối cùng phải đảo ngược.

### Các bước giải

1. Tạo danh sách chữ cái rỗng.
2. Trong khi `n > 0`:
   - `n = n - 1`.
   - Thêm chữ cái `'A' + n % 26`.
   - `n = n // 26`.
3. Đảo ngược danh sách và ghép thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(log₂₆ n), mỗi vòng lặp sinh một chữ cái.
- **Bộ nhớ:** O(log₂₆ n) cho kết quả (tối đa 7 chữ cái với số nguyên 32 bit).

### Sau bài này bạn nên biết

- Đổi cơ số là mẫu "lấy dư, chia nguyên" lặp lại; chữ số sinh ra theo thứ tự ngược.
- Khi chữ số bắt đầu từ 1 thay vì 0, hãy **dịch về 0** (trừ 1) trước khi lấy dư. Đây là lỗi lệch một (off-by-one) kinh điển.
- Kiểm thử ngay tại các biên chuyển chữ: 26 (`Z`), 27 (`AA`), 52 (`AZ`), 702 (`ZZ`), 703 (`AAA`).

### Bài nâng cao gợi ý

- [171. Excel Sheet Column Number](#p0171): chiều ngược lại, từ nhãn ra số; dùng quy tắc Horner.
- [405. Convert a Number to Hexadecimal](#p0405): đổi sang cơ số 16, thêm xử lý số âm bằng bù hai.
- [504. Base 7](#p0504): luyện lại mẫu đổi cơ số với số âm và số 0.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Math, String)
- [171. Excel Sheet Column Number](#p0171) (Math, String)

---

## <a id="p0171"></a>171. Excel Sheet Column Number

**Độ khó:** Dễ · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/excel-sheet-column-number/) · [Lời giải 4 ngôn ngữ](../../easy/0171-excel-sheet-column-number/)

### Bài toán hỏi gì

Cho nhãn cột của bảng tính (chuỗi chữ in hoa như `A`, `AB`, `ZY`), trả về số thứ tự của cột đó, bắt đầu từ 1. Đây là chiều ngược của bài [168. Excel Sheet Column Title](#p0168).

### Cách nghĩ

- **Ngây thơ:** sinh lần lượt các nhãn `A, B, ..., Z, AA, ...` và đếm cho đến khi gặp nhãn cần tìm. Chậm khủng khiếp với nhãn dài.
- **Quan sát:** nhãn là một số trong hệ cơ số 26 với các chữ số `A = 1` đến `Z = 26`. Muốn đổi ra số, ta làm giống hệt khi đọc chuỗi `"123"` thành số 123.
- **Quy tắc Horner:** đọc từ trái sang phải, mỗi khi gặp chữ số mới thì "đẩy" giá trị cũ sang trái một hàng (nhân với cơ số) rồi cộng chữ số mới. Không cần tính lũy thừa 26 riêng.
- Vì chữ số chạy từ 1 đến 26 (không có 0), công thức `c - 'A' + 1` là đủ, không có trường hợp đặc biệt nào. Khác với chiều ngược (bài 168), ở đây không có bẫy lệch một.

### Kiến thức cần có trước

- Biểu diễn số trong một cơ số bất kỳ.
- Mã ký tự: `c - 'A'` cho vị trí của chữ cái tính từ 0.
- Kinh nghiệm chuyển chuỗi chữ số thành số, như [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008).

### Ý tưởng và sơ đồ

Lần theo với nhãn `"ZY"`:

```mermaid
flowchart LR
    S["result = 0"] --> A["Đọc 'Z' = 26<br/>result = 0 × 26 + 26 = 26"]
    A --> B["Đọc 'Y' = 25<br/>result = 26 × 26 + 25 = 701"]
    B --> R(["Kết quả: 701"])
```

Horner thực chất là viết lại tổng `26·26¹ + 25·26⁰` theo kiểu lồng nhau `(26)·26 + 25`. Với nhãn dài hơn, ví dụ `"ABC"`: `((1)·26 + 2)·26 + 3 = 731`.

```mermaid
flowchart TD
    X["Lấy chữ cái tiếp theo c"] --> D["d = c - 'A' + 1"]
    D --> U["result = result × 26 + d"]
    U --> Q{"Còn chữ cái?"}
    Q -- "Có" --> X
    Q -- "Không" --> OUT(["Trả về result"])
```

### Các bước giải

1. `result = 0`.
2. Với mỗi chữ cái `c` từ trái sang phải: `result = result * 26 + (c - 'A' + 1)`.
3. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(L) với L là độ dài nhãn.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Quy tắc Horner** là cách chuẩn để đọc một chuỗi chữ số trong cơ số bất kỳ: `kết quả = kết quả × cơ số + chữ số`.
- Hai bài 168 và 171 là cặp "mã hóa / giải mã"; kiểm tra chéo bằng cách cho kết quả của bài này vào bài kia.
- Nhãn dài nhất trong giới hạn (`FXSHRXW`) cho đúng 2³¹ − 1; nhãn dài hơn sẽ tràn số nguyên 32 bit, nên trong bài toán tổng quát cần dùng kiểu 64 bit.

### Bài nâng cao gợi ý

- [168. Excel Sheet Column Title](#p0168): chiều ngược lại, có bẫy "không có chữ số 0".
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013): cũng là đọc chuỗi ký hiệu thành số, nhưng quy tắc cộng/trừ phức tạp hơn.
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043): thao tác trên số biểu diễn bằng chuỗi chữ số, không được chuyển thẳng sang số nguyên.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Math, String)
- [168. Excel Sheet Column Title](#p0168) (Math, String)

---

## <a id="p0172"></a>172. Factorial Trailing Zeroes

**Độ khó:** Trung bình · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/factorial-trailing-zeroes/) · [Lời giải 4 ngôn ngữ](../../medium/0172-factorial-trailing-zeroes/)

### Bài toán hỏi gì

Đếm xem `n!` có bao nhiêu chữ số 0 ở cuối, mà không tính trực tiếp giai thừa (vốn khổng lồ).

### Cách nghĩ

- **Ngây thơ:** tính `n!` rồi đếm số 0 ở cuối. Với `n = 10000`, `n!` có hơn 35 nghìn chữ số; số nguyên thường tràn ngay từ `n = 21`. Không khả thi.
- **Câu hỏi đúng:** số 0 ở cuối sinh ra từ đâu? Mỗi số 0 cuối là một thừa số 10 = 2 × 5. Vậy số chữ số 0 cuối bằng số **cặp (2, 5)** trong phân tích thừa số nguyên tố của `n!`.
- **Quan sát:** trong `1 × 2 × ... × n`, cứ hai số lại có một số chẵn, trong khi năm số mới có một bội của 5. Thừa số 2 luôn dư thừa, nên **thừa số 5 là thứ khan hiếm** quyết định đáp án.
- **Đếm thừa số 5:** mỗi bội của 5 góp một thừa số 5; nhưng bội của 25 góp **hai**, bội của 125 góp ba, ... Vì vậy đáp án là `⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...` (công thức Legendre). Cộng dồn từng tầng: tầng 1 đếm mọi bội của 5 một lần, tầng 2 đếm thêm một lần cho bội của 25, v.v.

### Kiến thức cần có trước

- Phân tích thừa số nguyên tố.
- Số bội của `d` trong `1..n` là `⌊n/d⌋`.
- Phép chia nguyên.

### Ý tưởng và sơ đồ

Vì sao chỉ cần đếm thừa số 5:

```mermaid
flowchart LR
    Z["Một số 0 ở cuối"] --> T["= một thừa số 10"]
    T --> P["= 2 × 5"]
    P --> Q{"Thừa số nào ít hơn<br/>trong n!?"}
    Q -- "Luôn là 5" --> A(["Đáp án = số thừa số 5"])
```

Lần theo với `n = 125`, chia liên tiếp cho 5 và cộng các thương:

```mermaid
flowchart LR
    A["125 // 5 = 25<br/>(bội của 5)"] --> B["25 // 5 = 5<br/>(bội của 25)"]
    B --> C["5 // 5 = 1<br/>(bội của 125)"]
    C --> D["1 // 5 = 0<br/>dừng"]
    D --> R(["25 + 5 + 1 = 31"])
```

Chia `n` liên tiếp cho 5 cho đúng các số `⌊n/5⌋, ⌊n/25⌋, ...`, vì `⌊⌊n/5⌋/5⌋ = ⌊n/25⌋`. Cách này cũng tránh phải tính lũy thừa của 5 (có thể tràn số).

### Các bước giải

1. `count = 0`.
2. Trong khi `n > 0`: `n = n // 5`, rồi `count += n`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(log₅ n), mỗi vòng chia `n` cho 5.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đề hỏi về một tính chất của một số khổng lồ, hãy hỏi tính chất đó **sinh ra từ đâu** và đếm trực tiếp nguồn gốc ấy.
- **Công thức Legendre**: số mũ của số nguyên tố `p` trong `n!` là `Σ ⌊n/pᵏ⌋`.
- Đếm theo tầng: một phần tử góp nhiều đơn vị (như 25 góp hai thừa số 5) thì được đếm ở nhiều tầng, mỗi tầng một lần.
- Chia `n` thay vì nhân lũy thừa để tránh tràn số.

### Bài nâng cao gợi ý

- [793. Preimage Size of Factorial Zeroes Function](#p0793): chiều ngược lại, có bao nhiêu `x` để `x!` có đúng K số 0 cuối; kết hợp hàm của bài này với tìm kiếm nhị phân.
- [204. Count Primes](#p0204): một bài số học khác về số nguyên tố, giải bằng sàng Eratosthenes.
- [2117. Abbreviating the Product of a Range](https://leetcode.com/problems/abbreviating-the-product-of-a-range/): tích của một đoạn số, cần vừa đếm số 0 cuối vừa giữ các chữ số đầu và cuối.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p0190"></a>190. Reverse Bits

**Độ khó:** Dễ · **Tag:** Divide and Conquer, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-bits/) · [Lời giải 4 ngôn ngữ](../../easy/0190-reverse-bits/)

### Bài toán hỏi gì

Coi một số là đúng 32 bit (kể cả các số 0 ở đầu), hãy trả về số nhận được khi đọc 32 bit đó theo thứ tự ngược lại. Đầu vào và đầu ra đều là số nguyên **không dấu** 32 bit.

### Cách nghĩ

- **Ngây thơ:** đổi số thành chuỗi nhị phân 32 ký tự, đảo chuỗi, rồi đổi lại thành số. Đúng, nhưng phải tạo chuỗi và phụ thuộc vào thư viện định dạng; trong phỏng vấn người ta muốn thấy bạn thao tác trực tiếp trên bit.
- **Câu hỏi then chốt:** đảo một dãy là gì? Là **lấy phần tử ở một đầu ra và đẩy vào đầu kia** của một dãy mới, giống như chuyển đĩa từ chồng này sang chồng khác. Với bit, "lấy bit cuối" là `n & 1` rồi `n >>= 1`; "đẩy vào cuối kết quả" là `result = (result << 1) | bit`.
- Bit đầu tiên lấy ra (bit thấp nhất của `n`) bị dịch trái thêm 31 lần nữa, nên cuối cùng nằm ở vị trí cao nhất: đúng là phép đảo.
- **Bẫy:** phải chạy đủ 32 vòng, kể cả khi `n` đã về 0 sớm. Các số 0 ở cuối `n` chính là các bit 0 ở đầu kết quả; dừng sớm sẽ làm kết quả bị "hụt" vị trí.
- **Bẫy ngôn ngữ:** trong JavaScript/TypeScript, toán tử bit làm việc trên số **có dấu** 32 bit, nên `1 << 31` ra số âm. Cần `>>> 0` để đưa về không dấu. C# dùng `uint`, Python không có giới hạn bit nên an toàn.

### Kiến thức cần có trước

- Biểu diễn nhị phân, các phép `&`, `|`, `<<`, `>>`.
- Số có dấu và không dấu 32 bit (bù hai).
- Bài khởi động về bit: [136. Single Number](#p0136) (XOR) để làm quen với tư duy thao tác bit.

### Ý tưởng và sơ đồ

Minh họa với 4 bit cho gọn, `n = 1101` (đảo thành `1011`):

```mermaid
flowchart LR
    S["n = 1101<br/>result = 0000"] --> A["lấy bit 1<br/>n = 0110<br/>result = 0001"]
    A --> B["lấy bit 0<br/>n = 0011<br/>result = 0010"]
    B --> C["lấy bit 1<br/>n = 0001<br/>result = 0101"]
    C --> D["lấy bit 1<br/>n = 0000<br/>result = 1011"]
```

Mỗi vòng lặp làm đúng một việc:

```mermaid
flowchart TD
    I["i = 0"] --> Q{"i < 32?"}
    Q -- "Có" --> B["bit = n & 1"]
    B --> R["result = (result << 1) | bit"]
    R --> N["n = n >> 1, i = i + 1"] --> Q
    Q -- "Không" --> OUT(["Trả về result"])
```

Có một cách khác theo tinh thần **chia để trị** (nên thẻ của bài có Divide and Conquer): đổi chỗ hai nửa 16 bit, rồi trong mỗi nửa đổi chỗ hai khối 8 bit, rồi 4, 2, 1 bit, dùng mặt nạ như `0xFF00FF00`. Chỉ 5 bước, hữu ích khi hàm được gọi rất nhiều lần.

### Các bước giải

1. Đặt `result = 0`.
2. Lặp đúng 32 lần: `result = (result << 1) | (n & 1)`, rồi `n >>= 1`.
3. Trả về `result` (trong JS/TS dùng `>>> 0` để giữ giá trị không dấu).

### Độ phức tạp

- **Thời gian:** O(1), luôn đúng 32 vòng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"rút bit ra, đẩy bit vào"**: `n & 1` + `n >> 1` để đọc từng bit; `(x << 1) | b` để ghi từng bit. Đây là phiên bản nhị phân của bài đảo chữ số thập phân ([7. Reverse Integer](#p0007)).
- Khi đề nói "32 bit", số vòng lặp là cố định, không phụ thuộc vào giá trị của `n`.
- Ngôn ngữ nào có số nguyên có dấu cho toán tử bit (JS, Java) thì phải để ý dấu; `>>>` là dịch phải không dấu.
- Kỹ thuật mặt nạ hoán đổi khối bit là ví dụ đẹp của chia để trị trên bit.

### Bài nâng cao gợi ý

- [191. Number of 1 Bits](#p0191): cũng đọc từng bit, nhưng chỉ đếm bit 1; có mẹo `n & (n - 1)`.
- [338. Counting Bits](#p0338): đếm bit cho mọi số từ 0 đến n, nối thao tác bit với quy hoạch động.
- [7. Reverse Integer](#p0007): cùng ý "rút ra một đầu, đẩy vào đầu kia" nhưng với chữ số thập phân và có kiểm tra tràn số.

### Bài liên quan (cùng tag)

- [191. Number of 1 Bits](#p0191) (Bit Manipulation, Divide and Conquer)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Bit Manipulation, Divide and Conquer)
- [1763. Longest Nice Substring](04-xu-ly-chuoi.md#p1763) (Bit Manipulation, Divide and Conquer)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Divide and Conquer)
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023) (Divide and Conquer)
- [29. Divide Two Integers](#p0029) (Bit Manipulation)

---

## <a id="p0191"></a>191. Number of 1 Bits

**Độ khó:** Dễ · **Tag:** Divide and Conquer, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-1-bits/) · [Lời giải 4 ngôn ngữ](../../easy/0191-number-of-1-bits/)

### Bài toán hỏi gì

Đếm số bit bằng 1 trong biểu diễn nhị phân của một số nguyên không âm 32 bit (còn gọi là trọng số Hamming hay "popcount").

### Cách nghĩ

- **Ngây thơ:** xét lần lượt 32 bit, mỗi lần `n & 1` rồi `n >>= 1`, cộng dồn. Luôn tốn 32 bước, kể cả khi số chỉ có một bit 1.
- **Câu hỏi then chốt:** có cách nào nhảy thẳng từ bit 1 này sang bit 1 kế tiếp, bỏ qua các bit 0 ở giữa không? Hãy nhìn xem phép `n - 1` làm gì với bit: nó biến **bit 1 thấp nhất** thành 0 và mọi bit 0 phía dưới thành 1, phần phía trên giữ nguyên.
- Vì vậy `n & (n - 1)` **xóa đúng bit 1 thấp nhất** và không đụng gì khác. Lặp lại cho tới khi `n = 0`: số lần lặp chính là số bit 1. Đây là mẹo của Brian Kernighan.
- Với số "thưa" (ít bit 1), cách này nhanh hơn hẳn; trường hợp xấu nhất vẫn là 32 bước.
- **Bẫy ngôn ngữ:** trong JS/TS, `&` trả về số có dấu 32 bit, nên với `n = 4294967295` biến `n` có thể thành số âm giữa chừng. Không sao: mẫu bit vẫn đúng và vòng lặp vẫn dừng ở 0. C# nhận `uint` để chứa trọn dải không dấu.

### Kiến thức cần có trước

- Phép `&`, phép trừ trên số nhị phân (mượn bit).
- Đọc từng bit bằng `n & 1` và `n >> 1` (xem [190. Reverse Bits](#p0190)).

### Ý tưởng và sơ đồ

Vì sao `n & (n - 1)` xóa bit 1 thấp nhất, với `n = 10110100`:

```mermaid
flowchart LR
    A["n = 1011 0100"] --> B["n - 1 = 1011 0011<br/>bit 1 thấp nhất thành 0<br/>các bit dưới nó thành 1"]
    B --> C["n & (n - 1) = 1011 0000<br/>chỉ mất đúng một bit 1"]
```

Chạy với `n = 11` (`1011`), cần 3 bước:

```mermaid
flowchart TD
    S["n = 1011, count = 0"] --> A["n = 1011 & 1010 = 1010<br/>count = 1"]
    A --> B["n = 1010 & 1001 = 1000<br/>count = 2"]
    B --> C["n = 1000 & 0111 = 0000<br/>count = 3"]
    C --> R(["n = 0, trả về 3"])
```

### Các bước giải

1. `count = 0`.
2. Khi `n != 0`: gán `n = n & (n - 1)` và tăng `count`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(k), với k là số bit 1 (tối đa 32).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- `n & (n - 1)`: xóa bit 1 thấp nhất. Hệ quả: `n > 0 && (n & (n - 1)) == 0` nghĩa là `n` là lũy thừa của 2.
- `n & (-n)`: tách riêng bit 1 thấp nhất (dùng nhiều trong cây Fenwick).
- Trong thực tế, đa số ngôn ngữ có sẵn hàm đếm bit (`int.bit_count()` trong Python 3.10+, `BitOperations.PopCount` trong C#), nhưng hiểu mẹo trên mới giúp bạn giải các bài biến thể.
- Chú ý số có dấu/không dấu khi ngôn ngữ dùng số 32 bit có dấu cho toán tử bit.

### Bài nâng cao gợi ý

- [231. Power of Two](#p0231): áp dụng trực tiếp `n & (n - 1)`.
- [338. Counting Bits](#p0338): đếm bit cho mọi số từ 0 tới n; `bits[i] = bits[i & (i - 1)] + 1` là quy hoạch động dựa đúng trên mẹo này.
- [461. Hamming Distance](#p0461): XOR hai số rồi đếm bit 1.
- [201. Bitwise AND of Numbers Range](#p0201): cũng dùng `n & (n - 1)` để "gọt" bit thấp cho tới khi gặp tiền tố chung.

### Bài liên quan (cùng tag)

- [190. Reverse Bits](#p0190) (Bit Manipulation, Divide and Conquer)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Bit Manipulation, Divide and Conquer)
- [1763. Longest Nice Substring](04-xu-ly-chuoi.md#p1763) (Bit Manipulation, Divide and Conquer)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Divide and Conquer)
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023) (Divide and Conquer)
- [29. Divide Two Integers](#p0029) (Bit Manipulation)

---

## <a id="p0201"></a>201. Bitwise AND of Numbers Range

**Độ khó:** Trung bình · **Tag:** Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/bitwise-and-of-numbers-range/) · [Lời giải 4 ngôn ngữ](../../medium/0201-bitwise-and-of-numbers-range/)

### Bài toán hỏi gì

Cho hai số `left ≤ right`, tính phép AND bit của **tất cả** các số nguyên từ `left` đến `right`, trong khi khoảng này có thể chứa tới khoảng hai tỷ số.

### Cách nghĩ

- **Ngây thơ:** AND lần lượt mọi số trong khoảng. Có thể dừng sớm khi kết quả về 0, nhưng với khoảng như `[1073741824, 2147483647]` kết quả không bao giờ về 0 và ta phải chạy cả tỷ vòng.
- **Quan sát:** phép AND chỉ có thể **tắt** bit, không bao giờ bật. Một bit còn sống trong kết quả khi và chỉ khi nó bằng 1 ở **mọi** số trong khoảng.
- **Câu hỏi then chốt:** khi đếm từ `left` lên `right`, những bit nào chắc chắn có lúc bằng 0? Viết `left` và `right` ở dạng nhị phân, tìm vị trí cao nhất mà chúng khác nhau (ở đó `left` có 0, `right` có 1). Để đi từ `left` lên `right`, phép đếm phải đi qua một số có dạng `tiền tố 1000...0` và số ngay trước nó `tiền tố 0111...1`. Hai số liền nhau này đã khiến **mọi bit từ vị trí khác nhau trở xuống** bằng 0 ở ít nhất một số.
- Còn các bit phía trên vị trí đó giống nhau ở `left` và `right`, nên cũng giống nhau ở mọi số kẹp giữa: chúng được giữ nguyên.
- Kết luận: **đáp án là tiền tố nhị phân chung của `left` và `right`, phần còn lại điền 0**. Tìm tiền tố chung rất dễ: dịch phải cả hai cho tới khi bằng nhau, nhớ số lần dịch, rồi dịch trái trở lại.

### Kiến thức cần có trước

- Phép AND, dịch bit; biểu diễn nhị phân của số liên tiếp.
- Mẹo `n & (n - 1)` xóa bit 1 thấp nhất: [191. Number of 1 Bits](#p0191).

### Ý tưởng và sơ đồ

Ví dụ `left = 26`, `right = 30`:

```mermaid
flowchart LR
    A["26 = 11010<br/>30 = 11110"] --> B["Tiền tố chung: 11<br/>khác nhau từ bit thứ 3 trở xuống"]
    B --> C["Giữ 11, điền 0:<br/>11000 = 24"]
```

Kiểm tra bằng tay: 26, 27, 28, 29, 30 là `11010, 11011, 11100, 11101, 11110`; AND tất cả ra `11000 = 24`. Cặp 27 (`11011`) và 28 (`11100`) chính là "số `...0111` và số `...1000`" đã xóa sạch ba bit thấp.

Thuật toán dịch bit:

```mermaid
flowchart TD
    S["shift = 0"] --> Q{"left == right?"}
    Q -- "Chưa" --> D["left >>= 1, right >>= 1<br/>shift += 1"] --> Q
    Q -- "Rồi" --> R(["Trả về left << shift"])
```

Với 26 và 30: `(26, 30) → (13, 15) → (6, 7) → (3, 3)`, dịch 3 lần, đáp án `3 << 3 = 24`.

### Các bước giải

1. `shift = 0`.
2. Khi `left != right`: dịch phải cả hai một bit, tăng `shift`.
3. Trả về `left << shift`.

Biến thể tương đương: khi `right > left`, gán `right = right & (right - 1)`; cuối cùng trả về `right`.

### Độ phức tạp

- **Thời gian:** O(1), tối đa 31 lần dịch với số 31 bit.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- AND chỉ tắt bit, OR chỉ bật bit: dùng điều này để suy luận "bit nào sống sót" thay vì mô phỏng.
- Trong một dãy số liên tiếp, bit càng thấp thì đổi giá trị càng thường xuyên; bit thấp nhất đổi ở mỗi bước.
- Kỹ thuật **tiền tố nhị phân chung** xuất hiện lại trong cây trie nhị phân và các bài về khoảng.
- Nếu `left = 0` thì đáp án luôn là 0; vòng lặp vẫn tự xử lý đúng trường hợp này.

### Bài nâng cao gợi ý

- [191. Number of 1 Bits](#p0191): luyện mẹo `n & (n - 1)` dùng trong biến thể của bài này.
- [190. Reverse Bits](#p0190): luyện đọc và ghi từng bit.
- [231. Power of Two](#p0231): một dòng `n & (n - 1)` nữa, củng cố trực giác về bit thấp nhất.
- [338. Counting Bits](#p0338): kết hợp quan sát về bit với quy hoạch động.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation)
- [78. Subsets](09-quay-lui.md#p0078) (Bit Manipulation)
- [89. Gray Code](#p0089) (Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Bit Manipulation)
- [136. Single Number](#p0136) (Bit Manipulation)

---

## <a id="p0202"></a>202. Happy Number

**Độ khó:** Dễ · **Tag:** Hash Table, Math, Two Pointers, Floyd's Cycle Finding Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/happy-number/) · [Lời giải 4 ngôn ngữ](../../easy/0202-happy-number/)

### Bài toán hỏi gì

Từ một số nguyên dương, lặp lại việc thay nó bằng tổng bình phương các chữ số. Số đó "hạnh phúc" nếu quá trình này đến được 1; ngược lại nó sẽ chạy mãi mà không bao giờ gặp 1. Hãy xác định số đã cho có hạnh phúc không.

### Cách nghĩ

- **Ngây thơ:** cứ mô phỏng cho tới khi gặp 1. Nhưng nếu không bao giờ gặp 1 thì sao? Ta cần biết lúc nào nên dừng.
- **Quan sát 1, dãy không thể tăng mãi:** số có tối đa 10 chữ số thì tổng bình phương tối đa là 10 · 81 = 810. Từ đó trở đi mọi giá trị đều nhỏ (dưới vài trăm). Dãy sống trong một tập **hữu hạn**, nên chắc chắn sẽ có lúc lặp lại một giá trị đã gặp.
- **Quan sát 2:** khi một giá trị lặp lại, dãy rơi vào một **chu trình**. 1 biến thành 1, nên "đến được 1" chính là rơi vào chu trình độ dài 1 tại số 1. Câu hỏi trở thành: **chu trình mà dãy rơi vào có chứa 1 không?**
- Đây đúng là bài toán phát hiện chu trình trong danh sách liên kết ([141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141)), chỉ khác là "nút kế tiếp" được tính bằng hàm `step(x)` thay vì con trỏ `next`.
- Hai cách: dùng **bảng băm** lưu các giá trị đã gặp (dừng khi gặp lại hoặc gặp 1), hoặc **thuật toán Floyd (rùa và thỏ)** với O(1) bộ nhớ: `slow` đi 1 bước, `fast` đi 2 bước. Nếu có 1, `fast` tới trước; nếu không, hai con trỏ gặp nhau trong chu trình.

### Kiến thức cần có trước

- Tách chữ số bằng `% 10` và `/ 10`.
- Bảng băm (tập hợp) để nhớ giá trị đã gặp.
- Phát hiện chu trình bằng hai con trỏ nhanh/chậm: [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141), [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142).

### Ý tưởng và sơ đồ

Số 19 là số hạnh phúc:

```mermaid
flowchart LR
    A["19"] -- "1 + 81" --> B["82"]
    B -- "64 + 4" --> C["68"]
    C -- "36 + 64" --> D["100"]
    D -- "1 + 0 + 0" --> E["1"]
    E -- "1" --> E
```

Số 2 không hạnh phúc: dãy rơi vào một vòng lặp tám số không chứa 1:

```mermaid
flowchart LR
    S["2"] --> F["4"]
    F --> G["16"] --> H["37"] --> I["58"] --> J["89"]
    J --> K["145"] --> L["42"] --> M["20"] --> F
```

Cấu trúc này giống chữ "rho" (ρ): một đoạn "đuôi" rồi đến một vòng. Floyd luôn phát hiện được vòng vì trong vòng, `fast` tiến lại gần `slow` thêm 1 bước sau mỗi lượt.

### Các bước giải

1. Viết hàm `step(x)`: tổng bình phương các chữ số của `x`.
2. `slow = n`, `fast = step(n)`.
3. Khi `fast != 1` và `slow != fast`: `slow = step(slow)`, `fast = step(step(fast))`.
4. Trả về `fast == 1`.

### Độ phức tạp

- **Thời gian:** O(log n) cho bước đầu (số chữ số), sau đó chỉ một số bước bị chặn vì các giá trị đều nhỏ.
- **Bộ nhớ:** O(1) với Floyd (O(số bước) nếu dùng bảng băm).

### Sau bài này bạn nên biết

- Mọi dãy `x → f(x)` trên một tập hữu hạn đều cuối cùng rơi vào chu trình. Đây là cách nhận ra bài toán "phát hiện chu trình" ẩn, không có danh sách liên kết nào cả.
- Floyd áp dụng cho **bất kỳ hàm lặp nào**, không chỉ con trỏ `next`.
- Đánh giá chặn trên (ở đây 810) là cách chứng minh thuật toán dừng; hãy tập thói quen này.
- Kiểm tra `fast == 1` ngay trong điều kiện vòng lặp để dừng sớm: con trỏ nhanh luôn chạm 1 trước con trỏ chậm.

### Bài nâng cao gợi ý

- [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141): phát hiện chu trình trong danh sách liên kết, nền tảng của Floyd.
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): tìm điểm bắt đầu của chu trình, bước thứ hai của Floyd.
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287): coi mảng là hàm `i → nums[i]` và dùng Floyd để tìm số trùng.
- [258. Add Digits](#p0258): một bài khác về lặp trên chữ số, có lời giải toán học O(1).

### Bài liên quan (cùng tag)

- [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141) (Floyd's Cycle Finding Algorithm, Hash Table, Two Pointers)
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142) (Floyd's Cycle Finding Algorithm, Hash Table, Two Pointers)
- [457. Circular Array Loop](02-hai-con-tro.md#p0457) (Floyd's Cycle Finding Algorithm, Hash Table, Two Pointers)
- [957. Prison Cells After N Days](#p0957) (Floyd's Cycle Finding Algorithm, Hash Table, Math)
- [1577. Number of Ways Where Square of Number Is Equal to Product of Two Numbers](18-mang-cong-don-va-cay-fenwick.md#p1577) (Hash Table, Math, Two Pointers)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math)

---

## <a id="p0204"></a>204. Count Primes

**Độ khó:** Trung bình · **Tag:** Array, Math, Enumeration, Number Theory, Primality Test, Sieve Theory, Prime Number Sieve · [Đề bài trên LeetCode](https://leetcode.com/problems/count-primes/) · [Lời giải 4 ngôn ngữ](../../medium/0204-count-primes/)

### Bài toán hỏi gì

Đếm có bao nhiêu số nguyên tố nhỏ hơn hẳn một số nguyên không âm `n` cho trước (`n` có thể tới vài triệu).

### Cách nghĩ

- **Ngây thơ:** với mỗi `x < n`, kiểm tra nguyên tố bằng cách thử chia cho các số từ 2 đến `√x`. Tổng chi phí khoảng O(n·√n); với `n = 5 000 000` là hàng tỷ phép chia, quá chậm.
- **Câu hỏi then chốt:** thay vì hỏi từng số "mày có phải nguyên tố không?", hãy để **mỗi số nguyên tố tự loại các bội của nó**. Số nào không bị ai loại thì là nguyên tố. Đó là **sàng Eratosthenes**: chia sẻ công việc giữa các số thay vì làm lại từ đầu cho từng số.
- **Tinh chỉnh 1:** số nguyên tố `p` chỉ cần bắt đầu loại từ `p·p`. Mọi bội nhỏ hơn `k·p` (với `k < p`) có một ước nguyên tố nhỏ hơn `p`, nên đã bị loại trước đó.
- **Tinh chỉnh 2:** hệ quả là khi `p·p ≥ n` thì không còn gì để loại; mọi số chưa bị loại còn lại đều là nguyên tố.
- Tổng số lần đánh dấu là `n/2 + n/3 + n/5 + ...` trên các số nguyên tố, xấp xỉ `n · log log n`: gần như tuyến tính.

### Kiến thức cần có trước

- Định nghĩa số nguyên tố, ước số, bội số.
- Mảng đánh dấu (boolean / byte) và vòng lặp với bước nhảy.
- Ý thức về tràn số khi tính `i * i` trong ngôn ngữ dùng `int` 32 bit.

### Ý tưởng và sơ đồ

Sàng với `n = 30` (chỉ ghi các số bị loại ở từng lượt):

```mermaid
flowchart TD
    S["Các số 2..29, chưa loại số nào"] --> P2["p = 2: loại 4, 6, 8, ..., 28"]
    P2 --> P3["p = 3: loại từ 9: 9, 15, 21, 27<br/>(12, 18, 24 đã bị 2 loại)"]
    P3 --> P5["p = 5: loại từ 25: chỉ còn 25"]
    P5 --> STOP["p = 7: 49 ≥ 30, dừng"]
    STOP --> R(["Còn lại 2, 3, 5, 7, 11, 13, 17, 19, 23, 29<br/>đáp án 10"])
```

Vì sao bắt đầu từ `p·p` là đủ:

```mermaid
flowchart LR
    A["Bội k·p với k < p"] --> B{"k có ước nguyên tố q < p"}
    B --> C["q đã loại k·p<br/>ở lượt của q"]
    C --> D["Không cần loại lại"]
```

### Các bước giải

1. Nếu `n < 3`, trả về 0 (không có số nguyên tố nào nhỏ hơn 2).
2. Tạo mảng đánh dấu kích thước `n`, ban đầu chưa số nào bị loại.
3. Duyệt `i` từ 2: nếu `i` chưa bị loại thì `i` là nguyên tố; đếm nó và loại `i·i, i·i + i, ...` (nhỏ hơn `n`).
4. Trả về số lượng đếm được.

### Độ phức tạp

- **Thời gian:** O(n log log n).
- **Bộ nhớ:** O(n) cho mảng đánh dấu (dùng byte hoặc bit để tiết kiệm).

### Sau bài này bạn nên biết

- Mẫu **"đảo chiều câu hỏi"**: thay vì kiểm tra từng phần tử, để mỗi "nguồn" lan ảnh hưởng tới các phần tử nó chi phối.
- Bắt đầu từ `p·p` vừa tiết kiệm thời gian vừa là lý do dừng ở `√n`.
- Bẫy tràn số: trong C#/Java, `i * i` có thể vượt `int` khi `i` lớn; dùng `long` hoặc kiểm tra `i ≤ n / i`.
- Bẫy biên: đề hỏi số nhỏ **hơn hẳn** `n`, nên `n` không được tính kể cả khi nó là nguyên tố; `n = 0, 1, 2` đều cho 0.
- Dùng mảng byte (`bytearray`, `Uint8Array`) thay cho danh sách đối tượng giúp tiết kiệm bộ nhớ và nhanh hơn rõ rệt.

### Bài nâng cao gợi ý

- [263. Ugly Number](#p0263): phân tích một số theo vài ước nguyên tố cố định.
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264): sinh dãy số theo thứ tự từ các ước nguyên tố, dùng nhiều con trỏ.
- [1175. Prime Arrangements](#p1175): dùng chính phép đếm số nguyên tố của bài này rồi kết hợp tổ hợp.

### Bài liên quan (cùng tag)

- [1175. Prime Arrangements](#p1175) (Math, Primality Test, Prime Number Sieve, Sieve Theory)
- [1952. Three Divisors](#p1952) (Enumeration, Math, Number Theory, Sieve Theory)
- [1994. The Number of Good Subsets](#p1994) (Array, Math, Number Theory, Sieve Theory)
- [866. Prime Palindrome](#p0866) (Math, Number Theory, Primality Test)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Math, Number Theory)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Array, Math, Number Theory)

---

## <a id="p0223"></a>223. Rectangle Area

**Độ khó:** Trung bình · **Tag:** Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/rectangle-area/) · [Lời giải 4 ngôn ngữ](../../medium/0223-rectangle-area/)

### Bài toán hỏi gì

Cho hai hình chữ nhật có cạnh song song với các trục, mỗi hình xác định bởi góc dưới trái và góc trên phải. Tính tổng diện tích mặt phẳng mà hai hình phủ lên, phần chồng nhau chỉ tính một lần.

### Cách nghĩ

- **Cách dễ sai:** liệt kê các kiểu vị trí tương đối (rời nhau, chồng một góc, lồng nhau, chồng một cạnh…) rồi xử lý từng trường hợp. Có rất nhiều trường hợp và gần như chắc chắn sót một cái.
- **Nguyên lý bù trừ:** diện tích hợp = diện tích A + diện tích B − diện tích giao. Bài toán quy về việc tính **phần giao**.
- **Quan sát then chốt:** giao của hai hình chữ nhật song song trục vẫn là một hình chữ nhật, và ta có thể xét **từng trục riêng biệt**. Trên trục x, phần giao là giao của hai đoạn `[ax1, ax2]` và `[bx1, bx2]`, tức từ `max(ax1, bx1)` tới `min(ax2, bx2)`. Trục y tương tự.
- Nếu đầu cuối nhỏ hơn đầu đầu thì hai đoạn không giao: kẹp độ dài về 0. Một dòng `max(0, …)` thay cho toàn bộ đống `if`.

### Kiến thức cần có trước

- Giao của hai đoạn thẳng trên một trục: `[max(trái), min(phải)]`.
- Nguyên lý bù trừ (inclusion–exclusion) với hai tập.
- Chú ý tràn số với kiểu số nguyên 32 bit.

### Ý tưởng và sơ đồ

Giao trên mỗi trục được tính độc lập:

```mermaid
flowchart LR
    X["Trục x:<br/>w = min(ax2, bx2) - max(ax1, bx1)"] --> CX["w = max(0, w)"]
    Y["Trục y:<br/>h = min(ay2, by2) - max(ay1, by1)"] --> CY["h = max(0, h)"]
    CX --> O["Giao = w · h"]
    CY --> O
    O --> R(["Kết quả = A + B - w · h"])
```

Ví dụ A = `(-3, 0)` đến `(3, 4)`, B = `(0, -1)` đến `(9, 2)`:

```mermaid
flowchart TD
    A1["A = 6 · 4 = 24"] --> S["Tổng 24 + 27 = 51"]
    B1["B = 9 · 3 = 27"] --> S
    I["Giao x: từ 0 đến 3, w = 3<br/>Giao y: từ 0 đến 2, h = 2"] --> G["Giao = 6"]
    S --> R(["51 - 6 = 45"])
    G --> R
```

### Các bước giải

1. Tính diện tích từng hình: `(x2 - x1) * (y2 - y1)`.
2. `w = max(0, min(ax2, bx2) - max(ax1, bx1))`.
3. `h = max(0, min(ay2, by2) - max(ay1, by1))`.
4. Trả về `A + B - w * h`.

### Độ phức tạp

- **Thời gian:** O(1), chỉ vài phép tính.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài hình học song song trục thường **tách được theo từng trục**: biến bài 2D thành hai bài 1D về giao đoạn.
- Dùng `max(0, …)` để gộp trường hợp "không giao" vào công thức chung thay vì viết nhánh riêng.
- Kiểm tra giới hạn: với tọa độ trong khoảng ±10⁴, mỗi diện tích tối đa 4·10⁸ và tổng tối đa 8·10⁸, vẫn vừa `int`. Nếu tọa độ lớn hơn, hãy dùng `long`; và đừng tính `min - max` theo cách có thể tràn khi hai đầu ở hai cực.

### Bài nâng cao gợi ý

- [836. Rectangle Overlap](#p0836): chỉ hỏi hai hình có giao (với diện tích dương) không, dùng đúng điều kiện `w > 0 và h > 0`.
- [850. Rectangle Area II](18-mang-cong-don-va-cay-fenwick.md#p0850): hợp của nhiều hình chữ nhật; cần nén tọa độ hoặc quét đường.
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391): kiểm tra nhiều hình nhỏ có ghép khít thành một hình lớn không.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Geometry, Math)
- [335. Self Crossing](#p0335) (Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Geometry, Math)
- [478. Generate Random Point in a Circle](19-ngau-nhien-va-lay-mau.md#p0478) (Geometry, Math)
- [587. Erect the Fence](#p0587) (Geometry, Math)
- [593. Valid Square](#p0593) (Geometry, Math)

---

## <a id="p0231"></a>231. Power of Two

**Độ khó:** Dễ · **Tag:** Math, Bit Manipulation, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/power-of-two/) · [Lời giải 4 ngôn ngữ](../../easy/0231-power-of-two/)

### Bài toán hỏi gì

Cho một số nguyên có dấu 32 bit `n`, kiểm tra xem `n` có bằng 2 mũ một số nguyên không âm nào đó hay không (1, 2, 4, 8, ...).

### Cách nghĩ

- **Ngây thơ:** chia `n` cho 2 liên tục khi còn chẵn, cuối cùng xem có còn lại đúng 1 không. Cách này đúng, mất O(log n), nhưng chưa khai thác bản chất của bài.
- **Đặt câu hỏi đúng:** lũy thừa của 2 trông như thế nào **trong hệ nhị phân**? `1 = 1`, `2 = 10`, `4 = 100`, `8 = 1000`... Luôn là **đúng một bit 1**, phía sau toàn bit 0.
- Vậy bài toán trở thành: "`n` dương và có đúng một bit 1?". Câu hỏi này có một mẹo kinh điển: phép `n & (n - 1)` **xóa bit 1 thấp nhất** của `n`.
  - Khi trừ 1, bit 1 thấp nhất biến thành 0, còn mọi bit 0 phía dưới nó biến thành 1. Các bit phía trên giữ nguyên.
  - AND với `n` thì phần phía dưới (và chính bit đó) thành 0, phần phía trên giữ nguyên.
- Nếu `n` chỉ có một bit 1 thì sau khi xóa, kết quả bằng 0. Nếu có từ hai bit 1 trở lên, vẫn còn bit sống sót nên kết quả khác 0.
- **Cạm bẫy:** số 0 và số âm không bao giờ là lũy thừa của 2. Đặc biệt số âm nhỏ nhất của kiểu 32 bit chỉ có duy nhất bit dấu bằng 1, nên nếu quên điều kiện `n > 0` nó sẽ "lọt" qua phép kiểm tra.

### Kiến thức cần có trước

- Biểu diễn nhị phân của số nguyên, bù hai cho số âm.
- Các phép toán bit: AND (`&`), dịch bit.

### Ý tưởng và sơ đồ

So sánh hai trường hợp `n = 8` và `n = 12`:

```mermaid
flowchart LR
    A["n = 8<br/>1000"] --> B["n - 1 = 7<br/>0111"]
    B --> C["n & (n-1)<br/>0000"]
    C --> D(["= 0: là lũy thừa của 2"])
    E["n = 12<br/>1100"] --> F["n - 1 = 11<br/>1011"]
    F --> G["n & (n-1)<br/>1000"]
    G --> H(["khác 0: không phải"])
```

Toàn bộ lời giải là một phép kiểm tra:

```mermaid
flowchart TD
    S["Nhận n"] --> Q1{"n > 0?"}
    Q1 -- "Không" --> F1(["Sai"])
    Q1 -- "Có" --> Q2{"n & (n - 1) == 0?"}
    Q2 -- "Có" --> T(["Đúng"])
    Q2 -- "Không" --> F2(["Sai"])
```

### Các bước giải

1. Nếu `n <= 0`, trả về sai.
2. Trả về kết quả của phép so sánh `(n & (n - 1)) == 0`.

### Độ phức tạp

- **Thời gian:** O(1), chỉ một phép trừ, một phép AND và một phép so sánh.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẹo `n & (n - 1)` xóa bit 1 thấp nhất. Lặp lại mẹo này cho tới khi `n` bằng 0 sẽ **đếm số bit 1** trong thời gian tỉ lệ với số bit 1.
- Mẹo đi kèm: `n & -n` giữ lại **chỉ** bit 1 thấp nhất.
- Khi một tính chất số học "đẹp" (lũy thừa của 2, chẵn lẻ, chia hết cho 2^k), hãy thử nhìn nó dưới dạng nhị phân.
- Luôn xét riêng 0 và số âm với các bài về bit.

### Bài nâng cao gợi ý

- [191. Number of 1 Bits](#p0191): đếm số bit 1, dùng đúng mẹo `n & (n - 1)`.
- [342. Power of Four](#p0342): thêm điều kiện bit 1 duy nhất phải nằm ở vị trí chẵn.
- [326. Power of Three](#p0326): không còn mẹo nhị phân, phải nghĩ cách khác (chia liên tục hoặc dùng ước của lũy thừa 3 lớn nhất).
- [338. Counting Bits](#p0338): đếm bit 1 cho mọi số từ 0 đến n bằng quy hoạch động trên bit.

### Bài liên quan (cùng tag)

- [342. Power of Four](#p0342) (Bit Manipulation, Math, Recursion)
- [779. K-th Symbol in Grammar](#p0779) (Bit Manipulation, Math, Recursion)
- [1611. Minimum One Bit Operations to Make Integers Zero](#p1611) (Bit Manipulation, Math, Recursion)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [50. Pow(x, n)](#p0050) (Math, Recursion)

---

## <a id="p0233"></a>233. Number of Digit One

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-digit-one/) · [Lời giải 4 ngôn ngữ](../../hard/0233-number-of-digit-one/)

### Bài toán hỏi gì

Viết ra tất cả các số nguyên từ 0 đến `n`. Hỏi chữ số `1` xuất hiện tổng cộng bao nhiêu lần trong tất cả các số đó.

### Cách nghĩ

- **Ngây thơ:** duyệt từng số từ 0 đến `n` và đếm chữ số 1 trong mỗi số. Mất O(n log n); với `n` cỡ 10^9 thì quá chậm.
- **Đổi góc nhìn:** thay vì hỏi "số này có bao nhiêu chữ số 1?", hãy hỏi theo **cột**: "ở **hàng đơn vị**, có bao nhiêu số trong `0..n` mang chữ số 1? Ở **hàng chục** thì sao? Hàng trăm?". Mỗi chữ số 1 được viết ra nằm ở đúng một hàng, nên cộng các cột lại là ra đáp án. Chỉ có khoảng 10 hàng, nên mỗi cột phải tính được bằng công thức.
- **Quan sát chu kỳ:** ở hàng có giá trị `m` (1, 10, 100, ...), chữ số tại hàng đó lặp lại theo chu kỳ độ dài `10m`: `m` số mang chữ số 0, rồi `m` số mang chữ số 1, rồi `m` số mang chữ số 2, ... Mỗi chu kỳ đầy đủ góp **đúng `m`** số có chữ số 1 ở hàng này.
- Tách `n` thành ba phần quanh hàng đang xét: `high` (các chữ số bên trái), `cur` (chữ số tại hàng), `low` (các chữ số bên phải).
  - Có `high` chu kỳ đầy đủ: góp `high * m`.
  - Chu kỳ cuối dở dang phụ thuộc `cur`:
    - `cur = 0`: chưa chạm tới khối chữ số 1, góp 0;
    - `cur = 1`: đang ở giữa khối, chỉ các số từ `...1000` tới `n` có chữ số 1, góp `low + 1`;
    - `cur >= 2`: đã đi qua trọn khối, góp `m`.
- Đây là dạng đơn giản nhất của **quy hoạch động theo chữ số (digit DP)**: đếm theo từng vị trí chữ số, phân biệt "đã nhỏ hơn hẳn" (phần `high` đầy đủ) và "đang bám sát giới hạn `n`" (chu kỳ cuối).

### Kiến thức cần có trước

- Hệ thập phân: giá trị theo hàng, chia nguyên và chia lấy dư để tách chữ số.
- Kỹ thuật đếm "theo cột" thay vì "theo hàng" (đổi thứ tự lấy tổng).
- Tràn số: `m * 10` có thể vượt giới hạn `int` khi `n` gần 10^9.

### Ý tưởng và sơ đồ

Ví dụ `n = 1314`, xét lần lượt từng hàng:

```mermaid
flowchart TD
    N["n = 1314"] --> U["Hàng đơn vị, m = 1<br/>high = 131, cur = 4, low = 0<br/>131·1 + 1 = 132"]
    N --> T["Hàng chục, m = 10<br/>high = 13, cur = 1, low = 4<br/>13·10 + (4 + 1) = 135"]
    N --> H["Hàng trăm, m = 100<br/>high = 1, cur = 3, low = 14<br/>1·100 + 100 = 200"]
    N --> K["Hàng nghìn, m = 1000<br/>high = 0, cur = 1, low = 314<br/>0 + (314 + 1) = 315"]
    U --> S(["Tổng = 132 + 135 + 200 + 315 = 782"])
    T --> S
    H --> S
    K --> S
```

Quyết định phần đóng góp của chu kỳ cuối ở mỗi hàng:

```mermaid
flowchart TD
    A["Tại hàng m: cộng high · m"] --> Q{"cur là bao nhiêu?"}
    Q -- "cur = 0" --> Z["Cộng 0"]
    Q -- "cur = 1" --> O["Cộng low + 1"]
    Q -- "cur >= 2" --> M["Cộng m"]
    Z --> NX["m = m · 10, sang hàng kế"]
    O --> NX
    M --> NX
```

Kiểm tra nhanh với `n = 13`: hàng đơn vị góp `1·1 + 1 = 2` (số 1 và 11), hàng chục góp `0 + (3 + 1) = 4` (10, 11, 12, 13). Tổng 6, khớp với đếm tay.

### Các bước giải

1. Đặt `total = 0`, `m = 1`.
2. Khi `m <= n`:
   1. `high = n / (10m)`, `cur = (n / m) % 10`, `low = n % m`.
   2. Cộng `high * m` vào `total`.
   3. Nếu `cur > 1` cộng thêm `m`; nếu `cur == 1` cộng thêm `low + 1`.
   4. `m = m * 10`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(log n), mỗi chữ số của `n` xử lý một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đếm theo cột:** khi phải cộng một đại lượng trên rất nhiều số, hãy đổi thứ tự lấy tổng: đếm theo từng vị trí (chữ số, bit) thay vì theo từng số.
- Mẫu tách `high / cur / low` quanh một vị trí xuất hiện ở nhiều bài đếm chữ số; thay chữ số 1 bằng chữ số `d` bất kỳ chỉ cần sửa ngưỡng so sánh (riêng `d = 0` phải cẩn thận với số 0 đứng đầu).
- Đây là cửa vào của **digit DP**: trạng thái gồm vị trí chữ số và cờ "đã nhỏ hơn giới hạn hay chưa".
- Luôn kiểm tra tràn số khi nhân giá trị hàng lên 10 (dùng `long` trong C#).

### Bài nâng cao gợi ý

- [172. Factorial Trailing Zeroes](#p0172): đếm số chữ số 0 ở cuối n!, cũng là đếm theo "cột" (số thừa số 5).
- [357. Count Numbers with Unique Digits](#p0357): đếm số có các chữ số khác nhau bằng tổ hợp theo từng vị trí.
- [902. Numbers At Most N Given Digit Set](#p0902): digit DP đầy đủ, bám sát giới hạn `n` theo từng chữ số.
- [600. Non-negative Integers without Consecutive Ones](10-quy-hoach-dong.md#p0600): cùng tư duy nhưng trên các bit nhị phân.

### Bài liên quan (cùng tag)

- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math, Recursion)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Dynamic Programming, Math, Recursion)
- [509. Fibonacci Number](#p0509) (Dynamic Programming, Math, Recursion)
- [1611. Minimum One Bit Operations to Make Integers Zero](#p1611) (Dynamic Programming, Math, Recursion)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Dynamic Programming, Recursion)

---

## <a id="p0258"></a>258. Add Digits

**Độ khó:** Dễ · **Tag:** Math, Simulation, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/add-digits/) · [Lời giải 4 ngôn ngữ](../../easy/0258-add-digits/)

### Bài toán hỏi gì

Cho một số nguyên không âm, cứ thay nó bằng tổng các chữ số của nó cho tới khi chỉ còn một chữ số, rồi trả về chữ số đó. Thử thách: làm trong O(1), không vòng lặp, không đệ quy.

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như mô tả: tách chữ số, cộng lại, lặp tới khi còn một chữ số. Với số 32 bit chỉ cần vài vòng, nên cách này đã đủ nhanh, nhưng đề muốn ta thấy quy luật đằng sau.
- **Câu hỏi then chốt:** phép "cộng các chữ số" giữ lại thông tin gì của số ban đầu? Viết `n = d_k·10^k + ... + d_1·10 + d_0`. Vì `10 ≡ 1 (mod 9)` nên mọi `10^k ≡ 1 (mod 9)`, suy ra `n ≡ d_k + ... + d_0 (mod 9)`. Tức là **số dư khi chia cho 9 không đổi** sau mỗi lần cộng chữ số.
- Quá trình dừng ở một chữ số từ 1 tới 9 (trừ khi `n = 0`). Chữ số đó có cùng số dư mod 9 với `n`, nên nó chính là `n mod 9`, riêng trường hợp số dư 0 thì kết quả là 9.
- Công thức gộp cả hai trường hợp: `1 + (n - 1) % 9` với `n > 0`. Đây gọi là **căn số** (digital root), chính là mẹo "bỏ số 9" mà người ta dùng để thử lại phép tính bằng tay.

### Kiến thức cần có trước

- Phép chia lấy dư, đồng dư `a ≡ b (mod m)`.
- Cách tách chữ số bằng `% 10` và `/ 10` (xem [7. Reverse Integer](#p0007), [9. Palindrome Number](#p0009)).

### Ý tưởng và sơ đồ

Với `n = 38`: mô phỏng và công thức cho cùng kết quả, vì số dư mod 9 được giữ suốt quá trình.

```mermaid
flowchart LR
    A["38<br/>38 mod 9 = 2"] -- "3 + 8" --> B["11<br/>11 mod 9 = 2"]
    B -- "1 + 1" --> C["2<br/>còn một chữ số"]
    C --> R(["Kết quả 2<br/>= 1 + (38 - 1) % 9"])
```

Phân nhánh của công thức:

```mermaid
flowchart TD
    S["Nhận n"] --> Q{"n = 0?"}
    Q -- "Có" --> Z(["Trả về 0"])
    Q -- "Không" --> F["r = n mod 9"]
    F --> Q2{"r = 0?"}
    Q2 -- "Có" --> N(["Trả về 9"])
    Q2 -- "Không" --> R(["Trả về r"])
```

Công thức `1 + (n - 1) % 9` làm gọn nhánh `r = 0 → 9`: dịch xuống 1, lấy dư (0..8), rồi dịch lên lại (1..9).

### Các bước giải

1. Nếu `n = 0`, trả về 0.
2. Ngược lại trả về `1 + (n - 1) % 9`.

### Độ phức tạp

- **Thời gian:** O(1), chỉ một phép chia lấy dư.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một phép biến đổi lặp đi lặp lại, hãy tìm **đại lượng bất biến** (ở đây là số dư mod 9). Bất biến thường cho lời giải O(1) thay cho mô phỏng.
- `10 ≡ 1 (mod 9)` và `10 ≡ -1 (mod 11)` là gốc của các dấu hiệu chia hết cho 9 và 11.
- Cẩn thận trường hợp biên `n = 0` và trường hợp số dư bằng 0 (phải ra 9, không ra 0).

### Bài nâng cao gợi ý

- [202. Happy Number](#p0202): cũng lặp phép biến đổi trên chữ số, nhưng không có bất biến đẹp nên phải phát hiện chu trình.
- [1945. Sum of Digits of String After Convert](04-xu-ly-chuoi.md#p1945): cộng chữ số lặp k lần, luyện phần mô phỏng.
- [263. Ugly Number](#p0263): một bài số học khác về cấu trúc thừa số của số nguyên.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation)
- [204. Count Primes](#p0204) (Math, Number Theory)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Math, Simulation)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Math, Simulation)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Math, Simulation)

---

## <a id="p0260"></a>260. Single Number III

**Độ khó:** Trung bình · **Tag:** Array, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/single-number-iii/) · [Lời giải 4 ngôn ngữ](../../medium/0260-single-number-iii/)

### Bài toán hỏi gì

Trong mảng, mọi giá trị xuất hiện đúng hai lần, chỉ có hai giá trị xuất hiện một lần. Hãy tìm hai giá trị đó (thứ tự tùy ý) trong thời gian tuyến tính và bộ nhớ phụ hằng số.

### Cách nghĩ

- **Ngây thơ:** đếm tần suất bằng bảng băm rồi lấy hai giá trị có số đếm 1. Đúng, O(n) thời gian, nhưng tốn O(n) bộ nhớ, vi phạm yêu cầu.
- **Nhớ lại [136. Single Number](#p0136):** khi chỉ có một số lẻ loi, XOR toàn mảng là xong vì `x ^ x = 0`. Áp dụng ở đây, XOR toàn mảng cho ra `a ^ b`, vẫn còn "dính" hai số vào nhau.
- **Câu hỏi then chốt:** từ `a ^ b`, ta biết được gì? Vì `a ≠ b` nên `a ^ b ≠ 0`, nghĩa là có ít nhất một bit mà **a và b khác nhau** tại đó: một số có bit này bằng 1, số kia bằng 0.
- Dùng đúng bit đó để **chia mảng thành hai nhóm**. `a` và `b` rơi vào hai nhóm khác nhau, còn hai bản sao của một giá trị cặp đôi luôn rơi cùng nhóm (vì giống hệt nhau). Mỗi nhóm giờ là bài [136. Single Number](#p0136): XOR nhóm đó ra đúng một số lẻ loi.
- Chọn bit nào? Bất kỳ bit 1 nào của `a ^ b` đều được; tiện nhất là bit thấp nhất, lấy bằng `x & -x`.

### Kiến thức cần có trước

- Tính chất XOR: giao hoán, kết hợp, `x ^ x = 0`, `x ^ 0 = x` (xem [136. Single Number](#p0136)).
- Biểu diễn bù hai và mẹo `x & -x` tách bit 1 thấp nhất (xem [191. Number of 1 Bits](#p0191)).

### Ý tưởng và sơ đồ

Với `nums = [1, 2, 1, 3, 2, 5]`: XOR toàn mảng ra `3 ^ 5 = 011 ^ 101 = 110`. Bit thấp nhất là `010`.

```mermaid
flowchart TD
    A["XOR toàn mảng = 3 ^ 5 = 110"] --> B["lowBit = 110 & -110 = 010"]
    B --> G1["Nhóm có bit 010<br/>2, 3, 2"]
    B --> G0["Nhóm không có bit 010<br/>1, 1, 5"]
    G1 --> R1["XOR nhóm = 3"]
    G0 --> R0["XOR nhóm = 5"]
    R1 --> R(["Trả về [3, 5]"])
    R0 --> R
```

Vì sao cặp đôi không bị tách? Quyết định chia nhóm chỉ phụ thuộc vào giá trị:

```mermaid
flowchart LR
    X["Phần tử x"] --> Q{"x & lowBit ≠ 0?"}
    Q -- "Có" --> A["a ^= x"]
    Q -- "Không" --> SKIP["bỏ qua<br/>(thuộc nhóm của b)"]
```

Hai bản sao của cùng một giá trị luôn đi cùng nhánh, nên chúng triệt tiêu trong nhóm đó. Ta chỉ cần XOR một nhóm để ra `a`; số kia là `(a ^ b) ^ a`.

### Các bước giải

1. `xorAll` = XOR của mọi phần tử (bằng `a ^ b`).
2. `lowBit = xorAll & -xorAll`.
3. `a` = XOR của các phần tử có bit `lowBit`.
4. Trả về `[a, xorAll ^ a]`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1), vài biến số nguyên.

### Sau bài này bạn nên biết

- Mẫu **"chia để XOR"**: khi XOR làm dính nhiều đáp án lại, tìm một bit phân biệt để tách chúng ra các nhóm riêng.
- `x & -x` cho bit 1 thấp nhất. Với số 32 bit, khi `x = -2^31` thì `-x` tràn về chính nó, kết quả vẫn đúng là bit dấu. Trong C# cần ngữ cảnh `unchecked`; trong JS phép `&` tự đưa về số 32 bit có dấu.
- Bài này có hai đáp án với thứ tự tùy ý, nên kiểm thử phải so sánh không theo thứ tự.

### Bài nâng cao gợi ý

- [136. Single Number](#p0136): bài gốc, một số lẻ loi, XOR toàn mảng.
- [137. Single Number II](#p0137): mọi số xuất hiện ba lần, cần đếm bit theo mod 3 thay vì XOR.
- [268. Missing Number](01-mang-va-bang-bam.md#p0268): XOR chỉ số với giá trị để tìm số thiếu.
- [645. Set Mismatch](01-mang-va-bang-bam.md#p0645): một số bị lặp và một số bị thiếu; có thể giải bằng đúng mẹo tách theo bit của bài này.

### Bài liên quan (cùng tag)

- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Array, Bit Manipulation)
- [136. Single Number](#p0136) (Array, Bit Manipulation)
- [137. Single Number II](#p0137) (Array, Bit Manipulation)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation)
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287) (Array, Bit Manipulation)

---

## <a id="p0263"></a>263. Ugly Number

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/ugly-number/) · [Lời giải 4 ngôn ngữ](../../easy/0263-ugly-number/)

### Bài toán hỏi gì

Kiểm tra một số nguyên có phải là số dương và chỉ có các thừa số nguyên tố 2, 3, 5 hay không. Theo quy ước, số 1 cũng được tính.

### Cách nghĩ

- **Ngây thơ:** phân tích thừa số nguyên tố đầy đủ (thử chia cho mọi số tới `√n`) rồi xem có thừa số nào khác 2, 3, 5 không. Tốn tới O(√n) và làm nhiều việc thừa.
- **Câu hỏi then chốt:** ta không cần biết các thừa số "lạ" là gì, chỉ cần biết **có** thừa số lạ hay không. Theo định lý phân tích duy nhất, nếu chia hết mọi thừa số 2, 3, 5 ra khỏi `n` thì phần còn lại là tích các thừa số nguyên tố khác. Phần còn lại bằng 1 khi và chỉ khi không có thừa số lạ nào.
- **Đừng quên biên:** số 0 chia hết cho mọi số, vòng `while n % 2 == 0` sẽ chạy mãi. Số âm thì theo định nghĩa không hợp lệ. Vì vậy phải loại `n <= 0` ngay từ đầu.

### Kiến thức cần có trước

- Phân tích thừa số nguyên tố, tính duy nhất của nó.
- Phép chia lấy dư `%` và chia nguyên.

### Ý tưởng và sơ đồ

Với `n = 60` và `n = 14`:

```mermaid
flowchart TD
    S["n = 60"] --> A["chia hết 2: 60 → 30 → 15"]
    A --> B["chia hết 3: 15 → 5"]
    B --> C["chia hết 5: 5 → 1"]
    C --> R1(["còn 1: là số xấu"])
    T["n = 14"] --> D["chia hết 2: 14 → 7"]
    D --> E["không chia hết 3, 5"]
    E --> R2(["còn 7: không phải"])
```

Thứ tự chia 2, 3, 5 không quan trọng; mỗi thừa số được "rút" hết trước khi sang thừa số tiếp theo.

### Các bước giải

1. Nếu `n <= 0`, trả về `false`.
2. Với mỗi `p` trong `2, 3, 5`: khi `n % p == 0` thì `n /= p`.
3. Trả về `n == 1`.

### Độ phức tạp

- **Thời gian:** O(log n), mỗi lần chia làm `n` nhỏ đi ít nhất một nửa.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"rút hết thừa số"**: muốn kiểm tra một số chỉ gồm các thừa số cho trước, chia hết chúng ra rồi xem phần còn lại.
- Luôn xét các giá trị đặc biệt `0`, `1` và số âm trước khi vào vòng lặp chia; thiếu kiểm tra `n <= 0` là lỗi treo chương trình phổ biến.
- Cùng ý tưởng cho kiểm tra lũy thừa của một số nguyên tố.

### Bài nâng cao gợi ý

- [264. Ugly Number II](10-quy-hoach-dong.md#p0264): không kiểm tra mà sinh ra số xấu thứ n, cần quy hoạch động với ba con trỏ.
- [313. Super Ugly Number](17-sap-xep-heap-chia-de-tri.md#p0313): tổng quát hóa với danh sách thừa số nguyên tố tùy ý.
- [326. Power of Three](#p0326): trường hợp riêng chỉ cho phép một thừa số.
- [231. Power of Two](#p0231): kiểm tra lũy thừa của 2, có thêm lời giải bằng thao tác bit.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p0292"></a>292. Nim Game

**Độ khó:** Dễ · **Tag:** Math, Brainteaser, Minimax, Game Theory, Nim Game, Impartial Game · [Đề bài trên LeetCode](https://leetcode.com/problems/nim-game/) · [Lời giải 4 ngôn ngữ](../../easy/0292-nim-game/)

### Bài toán hỏi gì

Hai người lần lượt bốc 1, 2 hoặc 3 viên sỏi từ một đống; ai bốc viên cuối cùng thì thắng. Bạn đi trước, cả hai đều chơi tối ưu. Với đống có `n` viên, hỏi bạn có chắc thắng không.

### Cách nghĩ

- **Cách ngây thơ:** đệ quy minimax, "tôi thắng nếu có một nước đi khiến đối thủ thua". Viết thành quy hoạch động `win[n] = not win[n-1] or not win[n-2] or not win[n-3]`. Đúng, nhưng `n` có thể tới khoảng 2³¹, nên O(n) thời gian và bộ nhớ là không chấp nhận được.
- **Câu hỏi mở khóa:** *"Bảng thắng/thua có quy luật gì?"* Khi một bài toán trò chơi có tham số khổng lồ, hãy tính tay vài giá trị đầu rồi tìm chu kỳ.
  - Gọi một vị trí là **T (thắng)** nếu người sắp đi có thể thắng, **B (bại)** nếu mọi nước đi đều dẫn đối thủ tới vị trí T.
  - n = 1, 2, 3: T (bốc hết). n = 4: mọi nước để lại 1, 2, 3, đều là T cho đối thủ, nên B. n = 5, 6, 7: T (đưa đối thủ về 4). n = 8: B. Chu kỳ 4 lộ ra.
- **Giải thích bằng chiến lược:** đứng trước bội của 4, bạn bốc `k` thì đối thủ bốc `4 - k`, trả lại cho bạn một bội của 4 nhỏ hơn, cho tới khi bạn gặp 0 viên. Ngược lại, nếu `n` không chia hết cho 4, bạn bốc `n % 4` viên và đẩy đối thủ vào thế đó.
- Kết luận: bạn thắng **khi và chỉ khi** `n % 4 != 0`.

### Kiến thức cần có trước

- Phép chia lấy dư.
- Tư duy minimax cơ bản: vị trí thắng là vị trí có **ít nhất một** nước đi tới vị trí thua.
- Quy hoạch động một chiều (để hiểu lời giải ngây thơ), ví dụ [70. Climbing Stairs](10-quy-hoach-dong.md#p0070).

### Ý tưởng và sơ đồ

Bảng thắng/thua cho các giá trị nhỏ, mũi tên là nước đi "đưa đối thủ vào thế bại":

```mermaid
flowchart LR
    N0["0: B"]
    N1["1: T"] -- "bốc 1" --> N0
    N2["2: T"] -- "bốc 2" --> N0
    N3["3: T"] -- "bốc 3" --> N0
    N4["4: B<br/>mọi nước tới 1, 2, 3"]
    N5["5: T"] -- "bốc 1" --> N4
    N6["6: T"] -- "bốc 2" --> N4
    N7["7: T"] -- "bốc 3" --> N4
    N8["8: B"]
```

Chiến lược "bù cho đủ 4" khi đối thủ đứng ở bội của 4:

```mermaid
sequenceDiagram
    participant D as Đối thủ (đứng ở 8)
    participant B as Bạn
    D->>B: bốc k viên (1..3), còn 8 - k
    B->>D: bốc 4 - k viên, còn 4
    D->>B: bốc k' viên, còn 4 - k'
    B->>D: bốc 4 - k' viên, còn 0: bạn thắng
```

### Các bước giải

1. Trả về `n % 4 != 0`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài trò chơi, hãy **phân loại vị trí T/B** cho các giá trị nhỏ; quy luật thường lộ ra rất nhanh.
- Mẹo **"bù cho đủ chu kỳ"** (đối thủ bốc `k` thì mình bốc `m - k`) là chiến lược kinh điển của trò Nim một đống với giới hạn bốc `m - 1`.
- Khi tham số lên tới 10⁹ trở lên, DP tuyến tính gần như chắc chắn sai hướng: cần công thức đóng hoặc chu kỳ.
- Tổng quát: nếu được bốc từ 1 đến `k` viên thì người đi trước thua khi và chỉ khi `n % (k + 1) == 0`.

### Bài nâng cao gợi ý

- [1025. Divisor Game](#p1025): lại một trò chơi có lời giải bằng tính chẵn lẻ, tìm ra qua bảng T/B.
- [877. Stone Game](10-quy-hoach-dong.md#p0877): minimax trên mảng; có lời giải DP và cả lời giải toán học.
- [464. Can I Win](10-quy-hoach-dong.md#p0464): trò chơi không có công thức đóng, cần minimax với ghi nhớ trên bitmask.
- [1510. Stone Game IV](10-quy-hoach-dong.md#p1510): bốc số chính phương, bảng T/B tính bằng DP.

### Bài liên quan (cùng tag)

- [810. Chalkboard XOR Game](#p0810) (Brainteaser, Game Theory, Impartial Game, Math)
- [1025. Divisor Game](#p1025) (Brainteaser, Game Theory, Impartial Game, Math)
- [1510. Stone Game IV](10-quy-hoach-dong.md#p1510) (Game Theory, Math, Minimax, Nim Game)
- [2029. Stone Game IX](#p2029) (Game Theory, Math, Minimax, Nim Game)
- [375. Guess Number Higher or Lower II](10-quy-hoach-dong.md#p0375) (Game Theory, Math, Minimax)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Game Theory, Math, Minimax)

---

## <a id="p0318"></a>318. Maximum Product of Word Lengths

**Độ khó:** Trung bình · **Tag:** Array, String, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-product-of-word-lengths/) · [Lời giải 4 ngôn ngữ](../../medium/0318-maximum-product-of-word-lengths/)

### Bài toán hỏi gì

Cho danh sách các từ chữ thường. Trong các cặp từ **không có chữ cái chung**, tìm giá trị lớn nhất của (độ dài từ thứ nhất) × (độ dài từ thứ hai); nếu không có cặp nào thì trả về 0.

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp, kiểm tra chữ chung bằng tập hợp hoặc hai vòng lặp. Số cặp là O(n²), mỗi lần kiểm tra tốn thêm O(độ dài), tổng chi phí lớn.
- Số cặp thì khó tránh, nên hỏi: *làm sao để phép kiểm tra "có chữ chung không" thật rẻ?*
- **Quan sát then chốt:** chỉ có 26 chữ cái, và ta chỉ quan tâm **tập** chữ của mỗi từ, không quan tâm số lần hay thứ tự. Một tập con của 26 phần tử vừa khít trong một số nguyên 32 bit: bit `k` bật nếu từ chứa chữ thứ `k`.
- Hai từ không có chữ chung ⇔ hai tập rời nhau ⇔ `mask1 & mask2 == 0`. Phép kiểm tra trở thành **một phép AND** O(1).
- Tối ưu thêm: nhiều từ có cùng mask (ví dụ `"ab"` và `"abab"`), chỉ cần giữ từ dài nhất cho mỗi mask.

### Kiến thức cần có trước

- Phép toán bit: dịch trái, OR để bật bit, AND để giao hai tập.
- Biểu diễn tập con bằng bitmask (như trong [78. Subsets](09-quay-lui.md#p0078)).

### Ý tưởng và sơ đồ

Mỗi từ được nén thành một mask 26 bit:

```mermaid
flowchart LR
    W1["'abcw'"] --> M1["bit a, b, c, w"]
    W2["'xtfn'"] --> M2["bit x, t, f, n"]
    M1 --> AND{"mask1 AND mask2 = 0?"}
    M2 --> AND
    AND -- "có, rời nhau" --> P(["4 x 4 = 16"])
```

Luồng xử lý tổng thể:

```mermaid
flowchart TD
    A["Tính mask cho từng từ<br/>O(tổng độ dài)"] --> B["Duyệt mọi cặp i < j"]
    B --> C{"masks[i] AND masks[j] = 0?"}
    C -- "có" --> D["best = max(best, len_i * len_j)"]
    C -- "không" --> B
    D --> B
    B --> R(["Trả về best"])
```

### Các bước giải

1. Với mỗi từ, `mask |= 1 << (ch - 'a')` cho từng chữ.
2. Với mọi cặp `i < j`: nếu `masks[i] & masks[j] == 0`, cập nhật `best` bằng tích hai độ dài.
3. Trả về `best` (0 nếu không có cặp nào).

### Độ phức tạp

- **Thời gian:** O(L + n²), với L là tổng số chữ cái.
- **Bộ nhớ:** O(n) cho các mask.

### Sau bài này bạn nên biết

- Khi vũ trụ nhỏ (≤ 32 hoặc ≤ 64 phần tử), **tập hợp = số nguyên**, các phép tập hợp thành phép bit O(1).
- AND bằng 0 nghĩa là hai tập rời nhau; OR là hợp; `mask & (1 << k)` kiểm tra phần tử.
- Gom các phần tử có cùng "chữ ký" (ở đây là mask) để giảm số cặp cần xét.

### Bài nâng cao gợi ý

- [1178. Number of Valid Words for Each Puzzle](#p1178): bitmask chữ cái kết hợp duyệt tập con của mask.
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187): mã hóa chuỗi DNA thành số nguyên bằng bit để so sánh nhanh.
- [78. Subsets](09-quay-lui.md#p0078): liệt kê tập con bằng bitmask, nền tảng của tư duy "tập = số".

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, String)
- [943. Find the Shortest Superstring](10-quy-hoach-dong.md#p0943) (Array, Bit Manipulation, String)
- [1177. Can Make Palindrome from Substring](#p1177) (Array, Bit Manipulation, String)
- [1178. Number of Valid Words for Each Puzzle](#p1178) (Array, Bit Manipulation, String)
- [1239. Maximum Length of a Concatenated String with Unique Characters](09-quay-lui.md#p1239) (Array, Bit Manipulation, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, String)

---

## <a id="p0319"></a>319. Bulb Switcher

**Độ khó:** Trung bình · **Tag:** Math, Brainteaser · [Đề bài trên LeetCode](https://leetcode.com/problems/bulb-switcher/) · [Lời giải 4 ngôn ngữ](../../medium/0319-bulb-switcher/)

### Bài toán hỏi gì

Có `n` bóng đèn ban đầu đều tắt. Ở vòng thứ `i` (từ 1 đến `n`), ta bật/tắt mọi bóng thứ `i`, `2i`, `3i`, ... Hỏi sau vòng cuối cùng còn bao nhiêu bóng sáng.

### Cách nghĩ

- **Mô phỏng:** n vòng, vòng `i` chạm `n / i` bóng, tổng O(n log n). Nhưng n có thể đến 10⁹, không khả thi.
- **Đổi góc nhìn: theo dõi một bóng thay vì một vòng.** Bóng số `k` bị bật/tắt ở vòng `i` khi và chỉ khi `i` **chia hết** `k`. Vậy số lần đổi trạng thái của bóng `k` bằng **số ước** của `k`.
- Bóng sáng cuối cùng ⇔ bị đổi trạng thái **số lẻ** lần ⇔ `k` có số ước lẻ.
- **Câu hỏi mở khóa:** *số nào có số ước lẻ?* Ước luôn đi theo cặp `(d, k / d)`. Cặp chỉ "gộp làm một" khi `d = k / d`, tức `k = d²`. Vậy chỉ **số chính phương** có số ước lẻ.
- Đáp án là số các số chính phương trong `1..n`, tức là `⌊√n⌋`.
- Chú ý khi lập trình: `sqrt` dấu phẩy động có thể lệch một chút với số lớn, nên chỉnh lại để chắc chắn `r² ≤ n < (r + 1)²`.

### Kiến thức cần có trước

- Ước số và cặp ước `(d, k / d)`.
- Căn bậc hai nguyên ([69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069)).

### Ý tưởng và sơ đồ

Chuỗi suy luận từ mô phỏng đến công thức:

```mermaid
flowchart TD
    A["Bóng k đổi trạng thái ở vòng i<br/>khi i chia hết k"] --> B["Số lần đổi = số ước của k"]
    B --> C{"Số ước lẻ?"}
    C -- "chỉ khi k là số chính phương" --> D["Bóng k sáng"]
    C -- "ngược lại, ước đi theo cặp" --> E["Bóng k tắt"]
    D --> R(["Đáp án = số chính phương ≤ n = floor(sqrt(n))"])
```

Ví dụ ước theo cặp với `k = 12` và `k = 16`:

```mermaid
flowchart LR
    K12["k = 12: (1,12) (2,6) (3,4)<br/>6 ước, chẵn: tắt"]
    K16["k = 16: (1,16) (2,8) (4,4)<br/>5 ước, lẻ: sáng"]
```

### Các bước giải

1. Tính `r = ⌊√n⌋`.
2. Nếu dùng căn dấu phẩy động: giảm `r` khi `r * r > n`, tăng `r` khi `(r + 1)² ≤ n`.
3. Trả về `r`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi mô phỏng quá chậm, hãy **đổi trục**: theo dõi một phần tử qua mọi bước thay vì một bước trên mọi phần tử.
- "Số lần bật/tắt" ⇒ chỉ **tính chẵn lẻ** là quan trọng.
- Số ước lẻ ⇔ số chính phương: một sự thật số học đáng nhớ.
- Cẩn thận sai số khi lấy căn của số lớn; dùng hàm căn nguyên (`math.isqrt`) nếu có.

### Bài nâng cao gợi ý

- [672. Bulb Switcher II](#p0672): biến thể với bốn thao tác, cũng giải bằng quan sát chu kỳ thay vì mô phỏng.
- [204. Count Primes](#p0204): sàng Eratosthenes, cùng cấu trúc "mỗi bước chạm các bội số".
- [367. Valid Perfect Square](#p0367): kiểm tra số chính phương bằng tìm nhị phân, không dùng `sqrt`.

### Bài liên quan (cùng tag)

- [292. Nim Game](#p0292) (Brainteaser, Math)
- [810. Chalkboard XOR Game](#p0810) (Brainteaser, Math)
- [1025. Divisor Game](#p1025) (Brainteaser, Math)
- [1033. Moving Stones Until Consecutive](#p1033) (Brainteaser, Math)
- [1227. Airplane Seat Assignment Probability](#p1227) (Brainteaser, Math)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)

---

## <a id="p0326"></a>326. Power of Three

**Độ khó:** Dễ · **Tag:** Math, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/power-of-three/) · [Lời giải 4 ngôn ngữ](../../easy/0326-power-of-three/)

### Bài toán hỏi gì

Cho một số nguyên 32 bit có dấu, kiểm tra xem nó có bằng `3^x` với `x` nguyên không âm nào đó hay không.

### Cách nghĩ

- **Cách tự nhiên:** chừng nào còn chia hết cho 3 thì chia cho 3; cuối cùng còn lại 1 thì là lũy thừa của 3. Mất O(log n), hoàn toàn ổn.
- **Đề hỏi thêm:** làm được mà không cần vòng lặp hay đệ quy không?
- **Câu hỏi mở khóa:** *"Trong phạm vi số nguyên 32 bit, có bao nhiêu lũy thừa của 3?"* Chỉ có 20 số, từ `3^0` đến `3^19 = 1162261467`. Số lớn nhất này chứa "tất cả" các số còn lại theo nghĩa chia hết.
- Vì 3 là **số nguyên tố**, các ước dương của `3^19` chỉ có thể là `3^0, 3^1, ..., 3^19`. Vậy một số dương `n` là lũy thừa của 3 khi và chỉ khi `n` chia hết `3^19`.
- Mẹo này **chỉ đúng với cơ số nguyên tố**. Với cơ số 4, số 2 cũng chia hết `4^15` nhưng 2 không phải lũy thừa của 4.

### Kiến thức cần có trước

- Phép chia lấy dư và phân tích thừa số nguyên tố.
- Giới hạn của kiểu số nguyên 32 bit có dấu.

### Ý tưởng và sơ đồ

Hai cách nghĩ cho cùng một câu hỏi:

```mermaid
flowchart TD
    N["Nhận n"] --> P{"n > 0?"}
    P -- "Không" --> F(["false"])
    P -- "Có" --> C{"1162261467 chia hết cho n?"}
    C -- "Có" --> T(["true"])
    C -- "Không" --> F
```

So sánh với cách lặp, ví dụ `n = 45`:

```mermaid
flowchart LR
    A["45"] -- "chia 3" --> B["15"] -- "chia 3" --> C["5"]
    C --> D{"5 chia hết cho 3?"}
    D -- "Không, và 5 khác 1" --> F(["false"])
```

### Các bước giải

1. Nếu `n <= 0`, trả về false (lũy thừa của 3 luôn dương).
2. Trả về `1162261467 % n == 0`.

### Độ phức tạp

- **Thời gian:** O(1), một phép chia lấy dư.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đừng quên các trường hợp `n = 0` và `n` âm: cả hai đều trả về false, và `n = 0` còn gây lỗi chia cho 0 nếu không chặn trước.
- `3^0 = 1` nên `n = 1` là đáp án đúng.
- Mẹo **"ước của lũy thừa lớn nhất"** chỉ dùng được khi cơ số là số nguyên tố.
- Tránh cách dùng logarit (`log(n) / log(3)`) vì sai số dấu phẩy động có thể cho kết quả sai với số lớn.

### Bài nâng cao gợi ý

- [231. Power of Two](#p0231): cơ số 2 có thêm mẹo bit `n & (n - 1) == 0`.
- [342. Power of Four](#p0342): cơ số không nguyên tố, phải kết hợp kiểm tra lũy thừa của 2 với vị trí bit.
- [1780. Check if Number is a Sum of Powers of Three](#p1780): biểu diễn số trong hệ cơ số 3.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [50. Pow(x, n)](#p0050) (Math, Recursion)
- [60. Permutation Sequence](#p0060) (Math, Recursion)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Recursion)
- [231. Power of Two](#p0231) (Math, Recursion)
- [233. Number of Digit One](#p0233) (Math, Recursion)

---

## <a id="p0335"></a>335. Self Crossing

**Độ khó:** Khó · **Tag:** Array, Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/self-crossing/) · [Lời giải 4 ngôn ngữ](../../hard/0335-self-crossing/)

### Bài toán hỏi gì

Xuất phát từ gốc tọa độ, ta lần lượt đi `distance[0]` về phía bắc, `distance[1]` về phía tây, `distance[2]` về phía nam, `distance[3]` về phía đông, rồi lặp lại, mỗi lần đều rẽ trái. Hỏi đường đi có bao giờ chạm hoặc cắt chính nó không.

### Cách nghĩ

- **Vét cạn hình học:** kiểm tra mọi cặp đoạn thẳng có giao nhau không, O(n²). Đề muốn O(1) bộ nhớ và một lượt duyệt.
- **Nhận xét then chốt:** vì luôn rẽ trái, đường đi chỉ có thể là xoắn ốc **nở ra**, xoắn ốc **co vào**, hoặc nở rồi chuyển sang co. Một đoạn mới `i` không thể "với tới" các đoạn quá xa trong quá khứ: những đoạn đó đã bị các đoạn gần hơn che chắn. Chỉ cần kiểm tra đoạn `i` với ba đoạn `i-3`, `i-4`, `i-5`.
- **Câu hỏi mở khóa:** *"Có những kiểu va chạm cục bộ nào?"* Đúng ba kiểu:
  1. **Cắt đoạn `i-3`:** đường đi đóng thành một hộp nhỏ. Điều kiện: `d[i] >= d[i-2]` và `d[i-1] <= d[i-3]`.
  2. **Chạm đoạn `i-4`:** đoạn `i-1` dài bằng đoạn `i-3` nên hai bước ngang triệt tiêu nhau, đoạn `i` nằm trên **cùng đường thẳng** với đoạn `i-4`, và nó đi đủ dài để chạm vào đoạn đó: `d[i-1] == d[i-3]` và `d[i] + d[i-4] >= d[i-2]`.
  3. **Cắt đoạn `i-5`:** xoắn ốc vừa nở xong quay đầu vào trong, cắt từ phía ngoài: `d[i-2] >= d[i-4]`, `d[i] + d[i-4] >= d[i-2]`, `d[i-1] <= d[i-3]` và `d[i-1] + d[i-5] >= d[i-3]`.
- Mỗi kiểu chỉ là vài phép so sánh độ dài, nhờ các đoạn luôn song song với trục tọa độ và hướng đi cố định.

### Kiến thức cần có trước

- Tọa độ trên mặt phẳng, đoạn thẳng song song với trục.
- Mô phỏng di chuyển theo hướng như [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (đi xoắn ốc trong ma trận).

### Ý tưởng và sơ đồ

Phân loại trường hợp ở mỗi bước `i`:

```mermaid
flowchart TD
    I["Đoạn i (i >= 3)"] --> C1{"d[i] >= d[i-2]<br/>và d[i-1] <= d[i-3]?"}
    C1 -- "Có" --> T1(["Cắt đoạn i-3"])
    C1 -- "Không" --> C2{"i >= 4, d[i-1] == d[i-3]<br/>và d[i] + d[i-4] >= d[i-2]?"}
    C2 -- "Có" --> T2(["Chạm đoạn i-4"])
    C2 -- "Không" --> C3{"i >= 5 và bốn điều kiện<br/>của kiểu 3?"}
    C3 -- "Có" --> T3(["Cắt đoạn i-5"])
    C3 -- "Không" --> N["Sang đoạn i + 1"]
```

Ví dụ kiểu 1 với `[2, 1, 1, 2]`: lên 2, trái 1, xuống 1, rồi sang phải 2. Đoạn cuối đi ngang qua đoạn đầu tiên:

```mermaid
flowchart LR
    A["(0,0)"] -- "bắc 2" --> B["(0,2)"]
    B -- "tây 1" --> C["(-1,2)"]
    C -- "nam 1" --> D["(-1,1)"]
    D -- "đông 2, cắt đoạn 0 tại (0,1)" --> E["(1,1)"]
```

Kiểu 2, ví dụ `[1, 1, 2, 1, 1]`: đoạn 1 (sang tây) và đoạn 3 (sang đông) cùng dài 1 nên đoạn 4 đi lên dọc đúng đường `x = 0` của đoạn 0, và chạm gốc (0,0), điểm đầu của đoạn 0. Kiểu 3 cần ít nhất 6 đoạn, ví dụ `[1, 1, 2, 2, 1, 1]`: xoắn ốc nở ra ở bốn đoạn đầu, rồi đoạn 4 và đoạn 5 quay vào trong và đoạn 5 chạm vào đoạn 0 từ bên ngoài.

### Các bước giải

1. Với `i` từ 3 đến `n - 1`:
   - kiểm tra kiểu 1, nếu đúng trả về true;
   - nếu `i >= 4`, kiểm tra kiểu 2;
   - nếu `i >= 5`, kiểm tra kiểu 3.
2. Không kiểu nào xảy ra thì trả về false.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước vài phép so sánh.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài hình học có cấu trúc chặt (rẽ trái, song song trục) thường chỉ cần **xét cục bộ một cửa sổ nhỏ** thay vì mọi cặp.
- Liệt kê trường hợp một cách có hệ thống: vẽ hình cho từng kiểu, rồi viết điều kiện độ dài.
- "Chạm" cũng tính là cắt, nên dùng `>=` và `<=`.
- Cộng hai độ dài có thể vượt `int` ở một số ngôn ngữ nếu giới hạn lớn; dùng `long` cho an toàn.

### Bài nâng cao gợi ý

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054): mô phỏng đi xoắn ốc, giúp hình dung hướng và độ dài các đoạn.
- [874. Walking Robot Simulation](12-ma-tran-khoang-mo-phong.md#p0874): mô phỏng di chuyển theo lệnh rẽ và vật cản.
- [1496. Path Crossing](01-mang-va-bang-bam.md#p1496): phiên bản đơn giản, đi từng bước đơn vị và dùng tập hợp các điểm đã qua.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)
- [587. Erect the Fence](#p0587) (Array, Geometry, Math)
- [812. Largest Triangle Area](#p0812) (Array, Geometry, Math)
- [883. Projection Area of 3D Shapes](#p0883) (Array, Geometry, Math)
- [892. Surface Area of 3D Shapes](#p0892) (Array, Geometry, Math)

---

## <a id="p0338"></a>338. Counting Bits

**Độ khó:** Dễ · **Tag:** Dynamic Programming, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/counting-bits/) · [Lời giải 4 ngôn ngữ](../../easy/0338-counting-bits/)

### Bài toán hỏi gì

Với mọi số nguyên từ 0 đến `n`, đếm số bit 1 trong biểu diễn nhị phân của nó và trả về tất cả dưới dạng một mảng.

### Cách nghĩ

- **Ngây thơ:** đếm bit từng số một (dịch phải cho tới khi bằng 0, hoặc dùng `x & (x - 1)`), tổng O(n log n). Đúng, nhưng bỏ phí việc mỗi số rất "giống" một số nhỏ hơn đã tính.
- **Câu hỏi mở khóa:** *"Số `i` liên hệ thế nào với một số nhỏ hơn mà ta đã biết đáp án?"* Dịch phải một bit: `i >> 1` chính là `i` bỏ đi bit thấp nhất. Mọi bit khác giữ nguyên.
- Vậy `bits(i) = bits(i >> 1) + (i & 1)`. Vì `i >> 1 < i`, đáp án của nó đã có khi ta đi từ nhỏ đến lớn: đây là **quy hoạch động** với công thức truy hồi trên bit.
- Một công thức tương đương: `bits(i) = bits(i & (i - 1)) + 1`, vì `i & (i - 1)` xóa bit 1 thấp nhất.

### Kiến thức cần có trước

- Phép dịch bit và phép AND: [191. Number of 1 Bits](#p0191).
- Ý tưởng DP dùng lại đáp án của bài toán con nhỏ hơn: [70. Climbing Stairs](10-quy-hoach-dong.md#p0070).

### Ý tưởng và sơ đồ

Mỗi số "trỏ về" số bằng một nửa nó:

```mermaid
flowchart LR
    A["0 → 0 bit"] --> B["1 = 0b1<br/>bits(0) + 1 = 1"]
    B --> C["2 = 0b10<br/>bits(1) + 0 = 1"]
    B --> D["3 = 0b11<br/>bits(1) + 1 = 2"]
    C --> E["4 = 0b100<br/>bits(2) + 0 = 1"]
    C --> F["5 = 0b101<br/>bits(2) + 1 = 2"]
    D --> G["6 = 0b110<br/>bits(3) + 0 = 2"]
    D --> H["7 = 0b111<br/>bits(3) + 1 = 3"]
```

Mũi tên đi từ `i >> 1` tới `i`. Mỗi số chẵn có cùng số bit với nửa của nó; mỗi số lẻ hơn nửa của nó đúng một bit.

### Các bước giải

1. Tạo mảng `ans` kích thước `n + 1`, `ans[0] = 0`.
2. Với `i` từ 1 đến `n`: `ans[i] = ans[i >> 1] + (i & 1)`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi số một phép tính.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Hai quan hệ cơ bản giữa một số và số nhỏ hơn: **bỏ bit thấp nhất** (`i >> 1`) và **xóa bit 1 thấp nhất** (`i & (i - 1)`). Cả hai đều cho truy hồi DP.
- Khi phải tính một đại lượng cho **mọi** số từ 0 đến n, hãy tìm quan hệ với số nhỏ hơn thay vì tính độc lập.
- Ưu tiên toán tử trong JS/C: luôn đặt ngoặc quanh `(i & 1)` khi cộng, vì `+` có độ ưu tiên cao hơn `&`.

### Bài nâng cao gợi ý

- [191. Number of 1 Bits](#p0191): đếm bit cho một số, nền tảng của bài này.
- [461. Hamming Distance](#p0461): đếm bit 1 của `x XOR y`.
- [477. Total Hamming Distance](#p0477): đếm theo từng vị trí bit thay vì từng cặp số.
- [231. Power of Two](#p0231): dùng mẹo `n & (n - 1)` để kiểm tra một bit.

### Bài liên quan (cùng tag)

- [397. Integer Replacement](#p0397) (Bit Manipulation, Dynamic Programming)
- [464. Can I Win](10-quy-hoach-dong.md#p0464) (Bit Manipulation, Dynamic Programming)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Bit Manipulation, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Bit Manipulation, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Bit Manipulation, Dynamic Programming)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Bit Manipulation, Dynamic Programming)

---

## <a id="p0342"></a>342. Power of Four

**Độ khó:** Dễ · **Tag:** Math, Bit Manipulation, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/power-of-four/) · [Lời giải 4 ngôn ngữ](../../easy/0342-power-of-four/)

### Bài toán hỏi gì

Cho một số nguyên 32 bit có dấu, kiểm tra xem nó có phải là lũy thừa của 4 (với số mũ nguyên không âm) hay không.

### Cách nghĩ

- **Ngây thơ:** chia liên tục cho 4 khi còn chia hết, cuối cùng xem có bằng 1 không. O(log n), đúng và dễ hiểu.
- **Nhìn qua lăng kính nhị phân:** `4^k = 2^(2k)`. Một lũy thừa của 2 có **đúng một** bit 1; lũy thừa của 4 thì bit đó còn phải nằm ở **vị trí chẵn** (0, 2, 4, ...).
- "Đúng một bit 1" với số dương: `n & (n - 1) == 0` (xóa bit thấp nhất thì không còn gì).
- "Bit ở vị trí chẵn": AND với mặt nạ `0x55555555` (nhị phân `0101...0101`), mặt nạ này có bit 1 đúng ở các vị trí chẵn. Nếu kết quả khác 0 thì bit duy nhất của `n` nằm ở vị trí chẵn.
- Số âm và 0 không bao giờ là lũy thừa của 4, nên phải kiểm tra `n > 0` trước (ví dụ `-2147483648` chỉ có một bit nhưng là số âm).

### Kiến thức cần có trước

- Kiểm tra lũy thừa của 2: [231. Power of Two](#p0231).
- Biểu diễn nhị phân, phép AND, mặt nạ bit.

### Ý tưởng và sơ đồ

Luồng kiểm tra:

```mermaid
flowchart TD
    A["n"] --> B{"n > 0 ?"}
    B -- "Không" --> F1(["false"])
    B -- "Có" --> C{"n & (n - 1) == 0 ?<br/>(chỉ một bit 1)"}
    C -- "Không" --> F2(["false"])
    C -- "Có" --> D{"n & 0x55555555 != 0 ?<br/>(bit ở vị trí chẵn)"}
    D -- "Không" --> F3(["false, ví dụ 2, 8, 32"])
    D -- "Có" --> T(["true, ví dụ 1, 4, 16"])
```

Ví dụ: `16 = 0b10000` có bit ở vị trí 4 (chẵn) nên đúng; `8 = 0b1000` có bit ở vị trí 3 (lẻ) nên sai.

### Các bước giải

1. Nếu `n <= 0`, trả về false.
2. Nếu `n & (n - 1) != 0`, trả về false.
3. Trả về `n & 0x55555555 != 0`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- `n & (n - 1)` là mẹo vạn năng: xóa bit 1 thấp nhất, kiểm tra lũy thừa của 2, đếm bit.
- Mặt nạ bit là cách "hỏi về vị trí": `0x55555555` cho vị trí chẵn, `0xAAAAAAAA` cho vị trí lẻ.
- Một cách khác: `n` là lũy thừa của 2 và `n % 3 == 1` (vì `4^k ≡ 1 (mod 3)` còn `2·4^k ≡ 2`).
- Luôn xử lý riêng 0 và số âm trong các bài kiểm tra lũy thừa.

### Bài nâng cao gợi ý

- [231. Power of Two](#p0231): phiên bản cơ bản với một bit.
- [326. Power of Three](#p0326): không có mẹo bit, dùng chia lặp hoặc ước của lũy thừa 3 lớn nhất.
- [191. Number of 1 Bits](#p0191): đếm bit, củng cố mẹo `n & (n - 1)`.

### Bài liên quan (cùng tag)

- [231. Power of Two](#p0231) (Bit Manipulation, Math, Recursion)
- [779. K-th Symbol in Grammar](#p0779) (Bit Manipulation, Math, Recursion)
- [1611. Minimum One Bit Operations to Make Integers Zero](#p1611) (Bit Manipulation, Math, Recursion)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [50. Pow(x, n)](#p0050) (Math, Recursion)

---

## <a id="p0343"></a>343. Integer Break

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/integer-break/) · [Lời giải 4 ngôn ngữ](../../medium/0343-integer-break/)

### Bài toán hỏi gì

Tách số nguyên dương `n` thành tổng của ít nhất hai số nguyên dương sao cho **tích** các phần là lớn nhất, và trả về tích đó.

### Cách nghĩ

- **Quy hoạch động:** gọi `best[i]` là tích lớn nhất khi tách `i` (ít nhất hai phần). Với phần đầu tiên là `j`, phần còn lại `i - j` có thể để nguyên hoặc tách tiếp: `best[i] = max over j of j * max(i - j, best[i - j])`. O(n²), dư sức với `n <= 58`. Đây là cách nghĩ "an toàn" khi chưa nhìn ra quy luật.
- **Câu hỏi mở khóa:** *"Trong phương án tối ưu, các phần trông như thế nào?"* Thử chứng minh từng tính chất:
  - Phần `p >= 5` luôn nên tách tiếp: `3 * (p - 3) > p` khi `p >= 5`. Phần 4 tách thành `2 + 2` cho tích bằng 4, không lợi không thiệt.
  - Phần 1 là lãng phí: gộp nó vào phần khác luôn làm tích tăng.
  - Vậy mọi phần đều là 2 hoặc 3. Ba số 2 (tích 8) thua hai số 3 (tích 9), nên dùng **tối đa hai số 2**.
- Kết luận **tham lam**: lấy càng nhiều số 3 càng tốt, nhưng không để dư 1 (nếu dư 4 thì giữ 4 = 2 + 2).
- Trường hợp đặc biệt: `n = 2` và `n = 3` **bắt buộc** phải tách, nên đáp án là `1` và `2`, nhỏ hơn chính `n`. Đây là lý do DP phải phân biệt "để nguyên" và "tách tiếp".

### Kiến thức cần có trước

- Quy hoạch động một chiều: [70. Climbing Stairs](10-quy-hoach-dong.md#p0070), [279. Perfect Squares](10-quy-hoach-dong.md#p0279).
- Lập luận trao đổi (exchange argument) để chứng minh tham lam.

### Ý tưởng và sơ đồ

Lập luận từ DP đến tham lam:

```mermaid
flowchart TD
    A["Một phần p trong phương án"] --> B{"p >= 5 ?"}
    B -- "Có" --> C["Tách thành 3 và p - 3<br/>vì 3(p - 3) > p"]
    B -- "Không" --> D{"p = 1 ?"}
    D -- "Có" --> E["Gộp vào phần khác<br/>tích tăng"]
    D -- "Không" --> F["p thuộc {2, 3, 4}"]
    F --> G["2 + 2 + 2 kém 3 + 3<br/>⇒ nhiều số 3, tối đa hai số 2"]
```

Chạy với `n = 10`:

```mermaid
flowchart LR
    S["n = 10, tích = 1"] --> A["lấy 3: tích = 3, còn 7"]
    A --> B["lấy 3: tích = 9, còn 4"]
    B --> C{"còn 4 <= 4: dừng"}
    C --> R(["9 × 4 = 36<br/>(3 + 3 + 2 + 2)"])
```

### Các bước giải

1. Nếu `n <= 3`, trả về `n - 1`.
2. `tích = 1`; khi `n > 4`: nhân tích với 3 và trừ `n` đi 3.
3. Trả về `tích * n` (phần dư là 2, 3 hoặc 4).

### Độ phức tạp

- **Thời gian:** O(n) (khoảng n/3 vòng lặp; dùng lũy thừa nhanh thì O(log n)).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Một DP đúng là **công cụ khám phá**: in bảng `best[i]` ra, quan sát quy luật, rồi chứng minh để có lời giải gọn hơn.
- Lập luận "nếu phần tử X xuất hiện thì thay nó bằng Y tốt hơn" là cách chuẩn để chứng minh tham lam.
- Coi chừng ràng buộc "ít nhất hai phần": nó tạo ra trường hợp biên `n = 2, 3`.
- Với `n = 58`, đáp án `3^18 × 4 = 1549681956` vẫn nằm trong int 32 bit; với `n` lớn hơn cần số lớn hoặc lấy modulo.

### Bài nâng cao gợi ý

- [279. Perfect Squares](10-quy-hoach-dong.md#p0279): DP "tách n thành các phần", tối thiểu số phần.
- [322. Coin Change](10-quy-hoach-dong.md#p0322): DP tách tổng với tập phần tử cho trước.
- [1808. Maximize Number of Nice Divisors](#p1808): cùng quy luật "nhiều số 3", với `n` rất lớn và lũy thừa modulo.

### Bài liên quan (cùng tag)

- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070) (Dynamic Programming, Math)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Dynamic Programming, Math)
- [233. Number of Digit One](#p0233) (Dynamic Programming, Math)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math)
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264) (Dynamic Programming, Math)

---

## <a id="p0357"></a>357. Count Numbers with Unique Digits

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/count-numbers-with-unique-digits/) · [Lời giải 4 ngôn ngữ](../../medium/0357-count-numbers-with-unique-digits/)

### Bài toán hỏi gì

Đếm có bao nhiêu số nguyên `x` với `0 <= x < 10^n` mà các chữ số thập phân của nó **đôi một khác nhau**.

### Cách nghĩ

- **Ngây thơ:** duyệt mọi số từ 0 đến `10^n - 1`, kiểm tra chữ số trùng. Với `n = 8` là 10⁸ số, quá chậm.
- **Quay lui:** sinh từng số bằng cách chọn lần lượt các chữ số chưa dùng. Đúng, nhưng vẫn phải "đi qua" từng số hợp lệ (khoảng 2,3 triệu với `n = 8`).
- **Câu hỏi mở khóa:** *"Ta cần liệt kê hay chỉ cần đếm?"* Chỉ cần đếm, nên dùng **tổ hợp**: chia theo số chữ số.
  - Số 0: 1 số.
  - Một chữ số: 1 đến 9, 9 số.
  - k chữ số (k ≥ 2): chữ số đầu có 9 lựa chọn (khác 0), chữ số thứ hai có 9 (được dùng 0 nhưng mất chữ số đầu), thứ ba có 8, ... Vậy `f(k) = 9 × 9 × 8 × ... × (11 - k)`.
- Mỗi `f(k)` bằng `f(k - 1)` nhân thêm một thừa số, nên chỉ cần một **tích chạy** (đây là phần "quy hoạch động" của bài). Đáp án là `1 + f(1) + ... + f(n)`.
- Từ 11 chữ số trở lên không thể có chữ số khác nhau (chỉ có 10 chữ số), thừa số khi đó bằng 0.

### Kiến thức cần có trước

- Quy tắc nhân trong tổ hợp, chỉnh hợp.
- Quay lui sinh hoán vị: [46. Permutations](09-quay-lui.md#p0046), để so sánh với cách đếm trực tiếp.

### Ý tưởng và sơ đồ

Đếm số có 3 chữ số khác nhau:

```mermaid
flowchart LR
    A["Chữ số 1:<br/>9 cách (1-9)"] --> B["Chữ số 2:<br/>9 cách (0-9 trừ chữ số 1)"]
    B --> C["Chữ số 3:<br/>8 cách"]
    C --> R(["9 × 9 × 8 = 648"])
```

Cộng dồn theo độ dài với `n = 3`:

```mermaid
flowchart TD
    S["total = 1 (số 0), count = 9"] --> A["độ dài 1: total = 1 + 9 = 10<br/>count = 9 × 9 = 81"]
    A --> B["độ dài 2: total = 10 + 81 = 91<br/>count = 81 × 8 = 648"]
    B --> C["độ dài 3: total = 91 + 648 = 739"]
    C --> R(["Đáp án 739"])
```

### Các bước giải

1. `total = 1` (số 0), `count = 9` (các số một chữ số).
2. Với `length` từ 1 đến `n`: cộng `count` vào `total`, rồi nhân `count` với `10 - length`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi liệt kê, hỏi: **có cần liệt kê không, hay chỉ cần đếm?** Đếm thường giải được bằng tổ hợp.
- Chữ số đầu **không được là 0** là chi tiết làm lệch thừa số đầu tiên (9 thay vì 10).
- Đây là bước đệm cho **DP chữ số** (digit DP): đếm số thỏa điều kiện nhỏ hơn một giới hạn bất kỳ, không chỉ `10^n`.

### Bài nâng cao gợi ý

- [2376. Count Special Integers](https://leetcode.com/problems/count-special-integers/): đếm số có chữ số khác nhau không vượt quá `n` bất kỳ, digit DP.
- [1012. Numbers With Repeated Digits](#p1012): phần bù của bài trên, cùng kỹ thuật.
- [60. Permutation Sequence](#p0060): dùng giai thừa để "nhảy" thẳng tới hoán vị thứ k thay vì liệt kê.

### Bài liên quan (cùng tag)

- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Backtracking, Dynamic Programming, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) (Backtracking, Dynamic Programming, Math)
- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Backtracking, Dynamic Programming, Math)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Backtracking, Dynamic Programming)
- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070) (Dynamic Programming, Math)

---

## <a id="p0365"></a>365. Water and Jug Problem

**Độ khó:** Trung bình · **Tag:** Math, Depth-First Search, Breadth-First Search, Bézout's Lemma, Euclidean Algorithm, Greatest Common Divisor, Extended Euclidean Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/water-and-jug-problem/) · [Lời giải 4 ngôn ngữ](../../medium/0365-water-and-jug-problem/)

### Bài toán hỏi gì

Có hai bình dung tích `x` và `y`, nguồn nước vô hạn. Mỗi bước được đổ đầy một bình, đổ hết một bình, hoặc rót từ bình này sang bình kia đến khi bình nhận đầy hoặc bình rót cạn. Hỏi có thể đạt được **tổng lượng nước** trong hai bình đúng bằng `target` hay không.

### Cách nghĩ

- **Cách tự nhiên:** coi mỗi trạng thái là cặp `(a, b)` lượng nước trong hai bình, mỗi thao tác là một cạnh, rồi BFS/DFS xem có trạng thái nào có `a + b = target`. Đúng, nhưng số trạng thái có thể lên tới `(x + 1)(y + 1)`, với dung tích cỡ 10⁶ thì quá lớn.
- **Đổi góc nhìn: theo dõi tổng thay vì từng bình.** Đổ đầy hay đổ hết một bình làm tổng thay đổi đúng `x` hoặc `y`; rót qua lại không đổi tổng. Vậy mọi tổng đạt được đều có dạng `p·x + q·y` với `p`, `q` nguyên.
- **Câu hỏi mở khóa:** *"Những số nào viết được dưới dạng `p·x + q·y`?"*. Bổ đề **Bézout** trả lời: đúng là các bội của `g = gcd(x, y)`.
- **Chiều ngược lại:** mọi bội của `g` trong khoảng `0..x + y` đều thực sự đạt được bằng cách lặp "đổ đầy bình nhỏ, rót sang bình lớn, bình lớn đầy thì đổ hết". Phần dư trong bình lớn lần lượt đi qua mọi bội của `g`.
- Thêm điều kiện vật lý: tổng không thể vượt `x + y`. Vậy đáp án: `target <= x + y` **và** `target % g == 0`.

### Kiến thức cần có trước

- Thuật toán Euclid tính ước chung lớn nhất: `gcd(a, b) = gcd(b, a mod b)`.
- Bổ đề Bézout: `p·x + q·y` (với `p`, `q` nguyên) nhận đúng các bội của `gcd(x, y)`.
- BFS trên đồ thị trạng thái, để hiểu lời giải ngây thơ.

### Ý tưởng và sơ đồ

Mô phỏng với `x = 3`, `y = 5`, `target = 4` (gcd = 1). Chiến lược: luôn đổ đầy bình 3 rồi rót sang bình 5; bình 5 đầy thì đổ hết.

```mermaid
flowchart LR
    S["(0, 0)"] -- "đầy bình 3" --> A["(3, 0)"]
    A -- "rót sang bình 5" --> B["(0, 3)"]
    B -- "đầy bình 3" --> C["(3, 3)"]
    C -- "rót đến khi bình 5 đầy" --> D["(1, 5)"]
    D -- "đổ hết bình 5" --> E["(1, 0)"]
    E -- "rót sang" --> F["(0, 1)"]
    F -- "đầy bình 3" --> G(["(3, 1): tổng 4"])
```

Lượng dư `1` xuất hiện chính là `gcd(3, 5)`. Cây quyết định của lời giải toán học rất ngắn:

```mermaid
flowchart TD
    Q1{"target > x + y?"} -- "Có" --> F(["false: không đủ chỗ chứa"])
    Q1 -- "Không" --> G["g = gcd(x, y)"]
    G --> Q2{"target chia hết cho g?"}
    Q2 -- "Có" --> T(["true"])
    Q2 -- "Không" --> F2(["false"])
```

### Các bước giải

1. Nếu `target > x + y`, trả về false.
2. Tính `g = gcd(x, y)` bằng Euclid.
3. Trả về `target % g == 0` (trường hợp `target = 0` tự động đúng).

### Độ phức tạp

- **Thời gian:** O(log min(x, y)) cho thuật toán Euclid.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi không gian trạng thái quá lớn, hãy tìm một **đại lượng bất biến** hoặc đại lượng thay đổi theo quy luật đơn giản (ở đây là tổng nước), rồi suy luận trên đại lượng đó.
- Bổ đề Bézout xuất hiện mỗi khi bài hỏi "tổ hợp nguyên của các số cho trước đạt được giá trị nào".
- Đừng quên ràng buộc vật lý (`target <= x + y`): toán học nói "đạt được về số học", bài toán còn đòi "chứa được".
- BFS trên trạng thái vẫn là phương án dự phòng đúng đắn khi chưa nhìn ra công thức; hãy viết nó để kiểm tra công thức trên dữ liệu nhỏ.

### Bài nâng cao gợi ý

- [1250. Check If It Is a Good Array](#p1250): Bézout cho nhiều số, chỉ cần gcd của cả mảng bằng 1.
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914): dùng gcd của các tần suất.
- [1979. Find Greatest Common Divisor of Array](#p1979): luyện thuật toán Euclid.
- [752. Open the Lock](14-do-thi-bfs-dfs.md#p0752): BFS trên không gian trạng thái, đúng hướng ngây thơ của bài này nhưng ở đó bắt buộc phải BFS.

### Bài liên quan (cùng tag)

- [1250. Check If It Is a Good Array](#p1250) (Bézout's Lemma, Euclidean Algorithm, Extended Euclidean Algorithm, Greatest Common Divisor, Math)
- [149. Max Points on a Line](#p0149) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [592. Fraction Addition and Subtraction](#p0592) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [672. Bulb Switcher II](#p0672) (Breadth-First Search, Depth-First Search, Math)
- [780. Reaching Points](#p0780) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Euclidean Algorithm, Greatest Common Divisor, Math)

---

## <a id="p0367"></a>367. Valid Perfect Square

**Độ khó:** Dễ · **Tag:** Math, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-perfect-square/) · [Lời giải 4 ngôn ngữ](../../easy/0367-valid-perfect-square/)

### Bài toán hỏi gì

Cho một số nguyên dương, kiểm tra xem nó có phải là bình phương của một số nguyên hay không, mà không dùng hàm căn bậc hai có sẵn.

### Cách nghĩ

- **Ngây thơ:** thử `r = 1, 2, 3, ...` cho đến khi `r² >= num`. Mất O(√num), khoảng 46 nghìn bước với số lớn nhất, chạy được nhưng chưa đẹp.
- **Câu hỏi mở khóa:** hàm `r → r²` **tăng** trên số dương. Khi một hàm đơn điệu và ta cần tìm giá trị làm nó bằng một số cho trước, đó là tín hiệu của **tìm nhị phân trên đáp án**.
- **Giới hạn khoảng tìm:** `num` nằm trong số nguyên 32 bit có dấu, nên căn (nếu có) không vượt quá 46340. Đặt `hi = min(num, 46340)` vừa thu hẹp khoảng tìm, vừa bảo đảm `mid * mid` không tràn 32 bit trong C# hay vượt độ chính xác trong JS.
- Một cách khác là phương pháp Newton (`r = (r + num / r) / 2`), hội tụ rất nhanh; nhưng tìm nhị phân dễ chứng minh đúng hơn.

### Kiến thức cần có trước

- Tìm nhị phân cơ bản trên khoảng số nguyên ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035), [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069)).
- Hiểu tràn số khi nhân hai số 32 bit.

### Ý tưởng và sơ đồ

Tìm với `num = 16`, khoảng ban đầu `[1, 16]`:

```mermaid
flowchart LR
    S["lo = 1, hi = 16"] --> A["mid = 8<br/>64 > 16: hi = 7"]
    A --> B["mid = 4<br/>16 = 16"]
    B --> R(["true"])
```

Với `num = 14`, khoảng thu hẹp đến rỗng mà không gặp bình phương bằng 14:

```mermaid
flowchart TD
    M["Lấy mid giữa lo và hi"] --> Q{"So sánh mid² với num"}
    Q -- "bằng" --> T(["true"])
    Q -- "nhỏ hơn" --> L["lo = mid + 1"] --> C{"lo <= hi?"}
    Q -- "lớn hơn" --> H["hi = mid - 1"] --> C
    C -- "Có" --> M
    C -- "Không" --> F(["false"])
```

### Các bước giải

1. Đặt `lo = 1`, `hi = min(num, 46340)`.
2. Lặp khi `lo <= hi`: tính `mid` và `sq = mid * mid`.
3. Nếu `sq == num` trả về true; nếu nhỏ hơn thì `lo = mid + 1`; ngược lại `hi = mid - 1`.
4. Hết vòng lặp mà chưa gặp, trả về false.

### Độ phức tạp

- **Thời gian:** O(log num), tối đa khoảng 16 vòng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tìm nhị phân trên đáp án:** không cần mảng, chỉ cần một hàm đơn điệu.
- Luôn ước lượng **cận trên hợp lý** cho khoảng tìm; nó vừa giảm số bước vừa tránh tràn số.
- Khi phải nhân trong vòng tìm nhị phân, kiểm tra kiểu dữ liệu: dùng `long` hoặc giới hạn khoảng như ở đây.

### Bài nâng cao gợi ý

- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069): lấy phần nguyên của căn bậc hai, cùng kỹ thuật nhưng trả về giá trị thay vì đúng/sai.
- [633. Sum of Square Numbers](02-hai-con-tro.md#p0633): kiểm tra một số có là tổng hai bình phương, kết hợp hai con trỏ hoặc kiểm tra bình phương.
- [279. Perfect Squares](10-quy-hoach-dong.md#p0279): số bình phương ít nhất có tổng bằng n, chuyển sang quy hoạch động.

### Bài liên quan (cùng tag)

- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) (Binary Search, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [400. Nth Digit](#p0400) (Binary Search, Math)
- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441) (Binary Search, Math)
- [483. Smallest Good Base](08-tim-kiem-nhi-phan.md#p0483) (Binary Search, Math)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Binary Search, Math)

---

## <a id="p0371"></a>371. Sum of Two Integers

**Độ khó:** Trung bình · **Tag:** Math, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-two-integers/) · [Lời giải 4 ngôn ngữ](../../medium/0371-sum-of-two-integers/)

### Bài toán hỏi gì

Tính tổng hai số nguyên 32 bit có dấu mà không được dùng phép `+` hay `-`.

### Cách nghĩ

- **Phép cộng thật sự là gì ở mức bit?** Khi cộng hai bit trong một cột, ta được hai thứ: **bit tổng** và **bit nhớ** sang cột bên trái. Mạch cộng trong phần cứng làm đúng như vậy.
- Áp dụng cho **mọi cột cùng lúc**:
  - `a ^ b` (XOR) là tổng khi **bỏ qua nhớ**: bit 1 khi đúng một trong hai bit là 1;
  - `(a & b) << 1` là **phần nhớ**: cột nào cả hai bit là 1 thì nhớ 1 sang cột bên trái.
- **Câu hỏi mở khóa:** *"Tổng thật bằng gì?"*. Bằng `(a ^ b) + ((a & b) << 1)`. Lại là một phép cộng, nhưng ta có thể **lặp lại** chính quy trình đó: gán `a = a ^ b`, `b = phần nhớ`, đến khi phần nhớ bằng 0.
- **Vì sao dừng?** Mỗi vòng, phần nhớ dịch trái ít nhất một bit; với số 32 bit, sau tối đa 32 vòng phần nhớ rơi ra ngoài và bằng 0. Số âm vẫn đúng nhờ biểu diễn **bù hai**.
- **Bẫy riêng của Python:** số nguyên Python không giới hạn bit, phần nhớ của số âm sẽ dịch trái mãi không dừng. Phải **che** mỗi bước bằng `0xFFFFFFFF` để mô phỏng thanh ghi 32 bit, và cuối cùng đổi mẫu bit có bit dấu bằng 1 về số âm bằng `~(a ^ mask)`. C#, JS, TS vốn làm việc với số 32 bit nên không cần.

### Kiến thức cần có trước

- Các phép bit: AND, XOR, dịch trái.
- Biểu diễn số âm bằng bù hai.
- Cộng nhị phân bằng tay có nhớ ([67. Add Binary](04-xu-ly-chuoi.md#p0067)).

### Ý tưởng và sơ đồ

Cộng `a = 5` (`101`) và `b = 3` (`011`):

```mermaid
flowchart LR
    S["a = 101, b = 011"] --> R1["XOR = 110<br/>nhớ = 001 << 1 = 010"]
    R1 --> R2["a = 110, b = 010<br/>XOR = 100<br/>nhớ = 010 << 1 = 100"]
    R2 --> R3["a = 100, b = 100<br/>XOR = 000<br/>nhớ = 100 << 1 = 1000"]
    R3 --> R4["a = 000, b = 1000<br/>XOR = 1000, nhớ = 0"]
    R4 --> E(["a = 1000 = 8"])
```

Vòng lặp tổng quát:

```mermaid
flowchart TD
    Q{"b == 0?"} -- "Có" --> R(["Trả về a"])
    Q -- "Không" --> C["carry = (a & b) << 1"]
    C --> X["a = a ^ b"]
    X --> B["b = carry<br/>(Python: che bằng 0xFFFFFFFF)"]
    B --> Q
```

### Các bước giải

1. (Python) che `a`, `b` bằng `0xFFFFFFFF`.
2. Khi `b != 0`: `carry = (a & b) << 1`, `a = a ^ b`, `b = carry`.
3. Trả về `a`; trong Python, nếu `a > 0x7FFFFFFF` thì trả về `~(a ^ 0xFFFFFFFF)` để khôi phục số âm.

### Độ phức tạp

- **Thời gian:** O(1), tối đa 32 vòng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **XOR là cộng không nhớ**, **AND rồi dịch trái là phần nhớ**. Hai đẳng thức này còn dùng trong nhiều bài thao tác bit khác.
- Mỗi ngôn ngữ xử lý số nguyên khác nhau: Python không có tràn số, nên khi mô phỏng số 32 bit phải tự che và tự đổi dấu.
- Bài tập kiểu "cấm toán tử" thường là bài kiểm tra hiểu biết về cách máy tính làm toán ở tầng thấp.

### Bài nâng cao gợi ý

- [29. Divide Two Integers](#p0029): chia hai số nguyên không dùng phép nhân, chia; dùng dịch bit và trừ.
- [67. Add Binary](04-xu-ly-chuoi.md#p0067): cộng hai chuỗi nhị phân, chính là mô phỏng cột nhớ bằng tay.
- [191. Number of 1 Bits](#p0191): luyện các phép bit cơ bản như `n & (n - 1)`.
- [136. Single Number](#p0136): XOR khử các cặp giống nhau, một tính chất khác của XOR.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)
- [89. Gray Code](#p0089) (Bit Manipulation, Math)
- [231. Power of Two](#p0231) (Bit Manipulation, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Bit Manipulation, Math)
- [342. Power of Four](#p0342) (Bit Manipulation, Math)

---

## <a id="p0372"></a>372. Super Pow

**Độ khó:** Trung bình · **Tag:** Math, Divide and Conquer, Euler's Totient Function, Euler's Theorem · [Đề bài trên LeetCode](https://leetcode.com/problems/super-pow/) · [Lời giải 4 ngôn ngữ](../../medium/0372-super-pow/)

### Bài toán hỏi gì

Tính `a` mũ `b` rồi lấy dư cho 1337, trong đó số mũ `b` cực lớn, được cho dưới dạng mảng các chữ số thập phân (có thể dài hàng nghìn chữ số).

### Cách nghĩ

- **Ngây thơ:** đổi `b` thành số rồi lũy thừa. Không làm được: `b` lớn hơn mọi kiểu số nguyên, và `a^b` thì càng không tưởng.
- **Nhắc lại:** phép lấy dư "đi xuyên qua" phép nhân: `(x · y) mod m = ((x mod m) · (y mod m)) mod m`. Nên ta luôn có thể giữ mọi kết quả trung gian nhỏ hơn 1337, và có thể thay `a` bằng `a mod 1337` ngay từ đầu.
- **Vấn đề còn lại là số mũ.** Câu hỏi mở khóa: *"Khi đọc thêm một chữ số của số mũ, lũy thừa thay đổi thế nào?"*. Nếu các chữ số đã đọc tạo thành `e`, thêm chữ số `d` thì số mũ mới là `10·e + d` (đúng như quy tắc Horner đọc một số). Do đó:

  `a^(10·e + d) = (a^e)^10 · a^d`.

- Vậy chỉ cần giữ `r = a^e mod 1337` và với mỗi chữ số cập nhật `r = r^10 · a^d mod 1337`. Mỗi bước chỉ cần lũy thừa với số mũ tối đa 10, làm bằng nhân lặp là đủ; tích lớn nhất dưới `1337²`, vừa trong số 32 bit.
- **Hướng khác:** định lý Euler cho phép rút gọn số mũ theo φ(1337) = 1140. Nhưng định lý chỉ áp dụng trực tiếp khi `a` nguyên tố cùng nhau với 1337 = 7 · 191, nên phải xử lý riêng các trường hợp còn lại. Cách đọc từng chữ số tránh được mọi rắc rối đó.

### Kiến thức cần có trước

- Số học đồng dư: lấy dư qua phép nhân.
- Lũy thừa nhanh ([50. Pow(x, n)](#p0050)).
- Quy tắc Horner: đọc một số từ trái sang phải bằng `giá_trị = giá_trị · 10 + chữ_số`.

### Ý tưởng và sơ đồ

Với `a = 2`, `b = [1, 0]` (số mũ 10):

```mermaid
flowchart LR
    S["r = 1<br/>(số mũ đã đọc: 0)"] -- "chữ số 1" --> A["r = 1^10 · 2^1 = 2<br/>(số mũ: 1)"]
    A -- "chữ số 0" --> B["r = 2^10 · 2^0 = 1024<br/>(số mũ: 10)"]
    B --> R(["1024 mod 1337 = 1024"])
```

Mỗi chữ số là một vòng của cùng một công thức:

```mermaid
flowchart TD
    A["a = a mod 1337, r = 1"] --> B["Lấy chữ số d tiếp theo của b"]
    B --> C["r = pow(r, 10) mod 1337"]
    C --> D["r = r · pow(a, d) mod 1337"]
    D --> Q{"Còn chữ số?"}
    Q -- "Có" --> B
    Q -- "Không" --> R(["Trả về r"])
```

### Các bước giải

1. Gán `a = a mod 1337`, `r = 1`.
2. Với mỗi chữ số `d` của `b` từ trái sang phải: `r = pow(r, 10) · pow(a, d) mod 1337`, trong đó `pow` là nhân lặp có lấy dư sau mỗi lần nhân.
3. Trả về `r`.

### Độ phức tạp

- **Thời gian:** O(L) với L là số chữ số của `b`; mỗi chữ số tốn tối đa khoảng 20 phép nhân.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một số quá lớn được cho dưới dạng **chữ số**, hãy xử lý dần từng chữ số theo kiểu Horner thay vì cố dựng lại số đó.
- Lấy dư sau **mỗi** phép nhân để không tràn số; ở đây tích luôn dưới `1337²`.
- Định lý Euler rút gọn số mũ rất mạnh nhưng có điều kiện nguyên tố cùng nhau; khi không chắc chắn, chọn cách không cần điều kiện.

### Bài nâng cao gợi ý

- [50. Pow(x, n)](#p0050): lũy thừa nhanh bằng chia đôi số mũ, nền tảng của mọi bài lũy thừa.
- [1922. Count Good Numbers](#p1922): đếm bằng lũy thừa modulo với số mũ rất lớn.
- [204. Count Primes](#p0204): luyện số học cơ bản (sàng nguyên tố), hữu ích khi tìm hiểu hàm φ của Euler.

### Bài liên quan (cùng tag)

- [932. Beautiful Array](#p0932) (Divide and Conquer, Math)
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Divide and Conquer, Math)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Divide and Conquer, Math)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Divide and Conquer)
- [7. Reverse Integer](#p0007) (Math)

---

## <a id="p0389"></a>389. Find the Difference

**Độ khó:** Dễ · **Tag:** Hash Table, String, Bit Manipulation, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-difference/) · [Lời giải 4 ngôn ngữ](../../easy/0389-find-the-difference/)

### Bài toán hỏi gì

Chuỗi `t` được tạo bằng cách xáo trộn chuỗi `s` rồi chèn thêm đúng một chữ cái. Hãy tìm chữ cái được thêm vào.

### Cách nghĩ

- **Cách 1, sắp xếp:** sắp xếp cả hai chuỗi rồi so từng vị trí, chỗ khác đầu tiên là đáp án. O(n log n).
- **Cách 2, đếm:** đếm chữ cái của `s`, rồi trừ dần theo `t`; chữ nào bị âm là chữ thêm. O(n) thời gian, O(26) bộ nhớ. Đã tốt.
- **Câu hỏi mở khóa:** *"Có phép toán nào mà hai bản sao giống nhau tự triệt tiêu, bất kể thứ tự?"* Có hai phép:
  - **Tổng:** `sum(t) - sum(s)` chính là mã của chữ thêm.
  - **XOR:** `a ^ a = 0`, `a ^ 0 = a`, và XOR có tính giao hoán, kết hợp. XOR tất cả mã ký tự của `s` và `t`, mọi cặp giống nhau triệt tiêu, chỉ còn lại chữ thêm.
- XOR được ưa chuộng vì không bao giờ tràn số và là mẫu chung cho cả họ bài "tìm phần tử lẻ loi".
- Điểm hay: thứ tự bị xáo trộn hoàn toàn không ảnh hưởng, và chữ thêm có trùng với một chữ đã có (ví dụ `s = "a"`, `t = "aa"`) cũng không sao.

### Kiến thức cần có trước

- Phép XOR và các tính chất: giao hoán, kết hợp, `x ^ x = 0`, `x ^ 0 = x`.
- Bài mẫu của họ này: [136. Single Number](#p0136).

### Ý tưởng và sơ đồ

Với `s = "abcd"`, `t = "abcde"`, gộp tất cả ký tự lại rồi XOR:

```mermaid
flowchart LR
    A["a ^ b ^ c ^ d<br/>(từ s)"] --> X["XOR tất cả"]
    B["a ^ b ^ c ^ d ^ e<br/>(từ t)"] --> X
    X --> P["(a^a) ^ (b^b) ^ (c^c) ^ (d^d) ^ e"]
    P --> Z["0 ^ 0 ^ 0 ^ 0 ^ e"]
    Z --> R(["Kết quả: 'e'"])
```

So sánh ba hướng tiếp cận:

```mermaid
flowchart TD
    Q{"Cần tìm phần tử thừa<br/>giữa hai tập gần giống nhau"} --> S["Sắp xếp rồi so<br/>O(n log n)"]
    Q --> C["Đếm tần suất<br/>O(n), O(26) bộ nhớ"]
    Q --> X["XOR hoặc hiệu tổng<br/>O(n), O(1) bộ nhớ"]
```

### Các bước giải

1. Đặt `x = 0`.
2. XOR `x` với mã của mọi ký tự trong `s`.
3. XOR tiếp với mã của mọi ký tự trong `t`.
4. Trả về ký tự có mã `x`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **XOR triệt tiêu cặp**: công cụ chuẩn khi "mọi thứ xuất hiện chẵn lần, trừ một".
- Hiệu tổng cũng dùng được, nhưng với số nguyên lớn phải coi chừng tràn; XOR thì không.
- Trong C#, trả về kiểu `char` bằng cách ép `(char)x`; trong JS/TS dùng `String.fromCharCode`.

### Bài nâng cao gợi ý

- [136. Single Number](#p0136): bài gốc của mẫu XOR triệt tiêu cặp.
- [268. Missing Number](01-mang-va-bang-bam.md#p0268): XOR các chỉ số với các giá trị để tìm số còn thiếu.
- [137. Single Number II](#p0137): mỗi số xuất hiện ba lần trừ một, XOR thuần không đủ, phải đếm bit theo modulo 3.
- [260. Single Number III](#p0260): có hai phần tử lẻ loi, tách chúng bằng một bit khác nhau.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, Sorting, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Table, String)
- [242. Valid Anagram](01-mang-va-bang-bam.md#p0242) (Hash Table, Sorting, String)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Bit Manipulation, Hash Table, Sorting)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Hash Table, Sorting, String)
- [522. Longest Uncommon Subsequence II](02-hai-con-tro.md#p0522) (Hash Table, Sorting, String)

---

## <a id="p0390"></a>390. Elimination Game

**Độ khó:** Trung bình · **Tag:** Math, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/elimination-game/) · [Lời giải 4 ngôn ngữ](../../medium/0390-elimination-game/)

### Bài toán hỏi gì

Viết các số `1..n` thành một hàng. Lần lượt xóa xen kẽ (xóa số đầu, giữ số sau, xóa số tiếp...) theo chiều trái sang phải, rồi phải sang trái, rồi lại trái sang phải, cho tới khi chỉ còn một số. Hãy cho biết số đó.

### Cách nghĩ

- **Ngây thơ:** mô phỏng thật bằng mảng. Mỗi lượt giảm một nửa nên tổng công việc là O(n), nhưng với n tới 10⁹ thì riêng việc tạo mảng đã không khả thi.
- **Nhận xét 1:** sau mỗi lượt, các số còn lại vẫn là một **cấp số cộng**, và công sai **gấp đôi**. Ban đầu `1, 2, 3, ...` (công sai 1); sau lượt trái-sang-phải còn `2, 4, 6, ...` (công sai 2); v.v.
- Một cấp số cộng được mô tả hoàn toàn bằng ba con số: **phần tử đầu** `head`, **công sai** `step`, và **số phần tử** `remaining`. Không cần giữ cả dãy.
- **Câu hỏi mở khóa:** *"Khi nào phần tử đầu bị xóa?"*
  - Lượt **trái sang phải**: luôn xóa phần tử đầu, nên `head += step`.
  - Lượt **phải sang trái**: bắt đầu xóa từ cuối. Nếu số phần tử **lẻ**, các vị trí bị xóa là 1, 3, 5... tính từ cuối, và cũng chạm tới phần tử đầu, nên `head += step`. Nếu **chẵn**, phần tử đầu sống sót.
- Mỗi lượt: `remaining` giảm một nửa (làm tròn xuống), `step` gấp đôi. Lặp tới khi còn một phần tử, đáp án là `head`.

### Kiến thức cần có trước

- Cấp số cộng: phần tử đầu, công sai, số hạng.
- Tư duy "rút gọn bài toán theo cấp số nhân" giống như lũy thừa nhanh ở [50. Pow(x, n)](#p0050).

### Ý tưởng và sơ đồ

Mô phỏng với `n = 9`:

```mermaid
flowchart TD
    A["1 2 3 4 5 6 7 8 9<br/>head = 1, step = 1, còn 9"] -- "trái → phải: head đổi" --> B["2 4 6 8<br/>head = 2, step = 2, còn 4"]
    B -- "phải → trái, 4 chẵn: head giữ" --> C["2 6<br/>head = 2, step = 4, còn 2"]
    C -- "trái → phải: head đổi" --> D["6<br/>head = 6, còn 1"]
    D --> R(["Trả về 6"])
```

Luật cập nhật `head` mỗi lượt:

```mermaid
flowchart TD
    S{"Chiều của lượt?"} -- "Trái → phải" --> M["head += step"]
    S -- "Phải → trái" --> O{"remaining lẻ?"}
    O -- "Có" --> M
    O -- "Không" --> K["head giữ nguyên"]
    M --> U["remaining /= 2, step *= 2, đổi chiều"]
    K --> U
```

### Các bước giải

1. `head = 1`, `step = 1`, `remaining = n`, chiều = trái sang phải.
2. Khi `remaining > 1`:
   - nếu đang đi trái sang phải hoặc `remaining` lẻ thì `head += step`;
   - `remaining //= 2`, `step *= 2`, đổi chiều.
3. Trả về `head`.

### Độ phức tạp

- **Thời gian:** O(log n), số phần tử giảm một nửa mỗi vòng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi dữ liệu sau mỗi bước vẫn giữ **một cấu trúc đều đặn** (cấp số cộng), hãy mô tả nó bằng vài tham số thay vì lưu cả dãy.
- Cách kiểm chứng an toàn: viết một hàm mô phỏng chậm, so với hàm nhanh trên n nhỏ (1 đến vài trăm).
- Bẫy: quên trường hợp lượt phải sang trái với số phần tử lẻ.
- Bài này còn có lời giải đệ quy kiểu Josephus: `f(n) = 2 · (1 + n/2 - f(n/2))`, khai thác tính đối xứng giữa hai chiều.

### Bài nâng cao gợi ý

- [1823. Find the Winner of the Circular Game](#p1823): bài Josephus kinh điển, cũng loại dần phần tử theo quy luật và có công thức đệ quy.
- [172. Factorial Trailing Zeroes](#p0172): thêm một bài toán đếm chỉ cần O(log n) bước nhờ chia liên tiếp.
- [60. Permutation Sequence](#p0060): xác định từng phần tử của hoán vị thứ k bằng cách bỏ qua cả khối, không sinh hết các hoán vị.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [50. Pow(x, n)](#p0050) (Math, Recursion)
- [60. Permutation Sequence](#p0060) (Math, Recursion)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Recursion)
- [231. Power of Two](#p0231) (Math, Recursion)
- [233. Number of Digit One](#p0233) (Math, Recursion)

---

## <a id="p0396"></a>396. Rotate Function

**Độ khó:** Trung bình · **Tag:** Array, Math, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/rotate-function/) · [Lời giải 4 ngôn ngữ](../../medium/0396-rotate-function/)

### Bài toán hỏi gì

Với mỗi cách xoay vòng mảng, tính tổng có trọng số trong đó phần tử ở vị trí `i` được nhân với `i`. Trả về giá trị lớn nhất trong tất cả các phép xoay.

### Cách nghĩ

- **Ngây thơ:** có n phép xoay, mỗi phép tính tổng O(n), tổng O(n²). Với n tới 10⁵ là 10¹⁰ phép tính, quá chậm.
- **Nhận xét:** hai phép xoay liên tiếp rất giống nhau. Hãy hỏi: *"Từ `F(k-1)` sang `F(k)` thì thay đổi gì?"* Đây là tư duy **tính gia tăng**, cùng họ với tổng tiền tố và cửa sổ trượt.
- Xoay sang phải một bước: mọi phần tử dịch lên một vị trí, nên mỗi phần tử được cộng thêm **một lần chính nó**. Tổng tăng thêm `total = sum(nums)`.
- Ngoại lệ duy nhất: phần tử ở vị trí cuối (`n-1`) quay về vị trí 0. Nó không được "+1 lần" mà mất đi `n-1` lần. So với việc đã cộng `total` (trong đó có tính phần tử này một lần), ta phải trừ nó **n** lần.
- Công thức: `F(k) = F(k-1) + total - n · nums[n-k]`. Mỗi bước O(1), cả bài O(n).

### Kiến thức cần có trước

- Phép xoay mảng và chỉ số vòng (`(i + k) % n`), xem [189. Rotate Array](02-hai-con-tro.md#p0189).
- Tư duy cập nhật gia tăng như tổng tiền tố ([303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303)).

### Ý tưởng và sơ đồ

Với `nums = [4, 3, 2, 6]`, `total = 15`, `n = 4`:

```mermaid
flowchart LR
    F0["F(0) = 0·4 + 1·3 + 2·2 + 3·6 = 25"] -- "+15 - 4·6" --> F1["F(1) = 16"]
    F1 -- "+15 - 4·2" --> F2["F(2) = 23"]
    F2 -- "+15 - 4·3" --> F3["F(3) = 26"]
    F3 --> R(["max = 26"])
```

Vì sao trừ `n` lần phần tử cuối:

```mermaid
flowchart TD
    A["Xoay phải 1 bước"] --> B["Phần tử không ở cuối:<br/>trọng số +1 → tổng +x"]
    A --> C["Phần tử cuối x:<br/>trọng số n-1 → 0"]
    B --> D["Cộng gộp: + total<br/>(tạm tính cả phần tử cuối +1)"]
    C --> E["Sửa lại: phải mất n-1, đã cộng 1<br/>→ trừ n·x"]
    D --> F["F(k) = F(k-1) + total - n·x"]
    E --> F
```

### Các bước giải

1. Tính `total = sum(nums)` và `F(0) = Σ i · nums[i]`.
2. `best = F(0)`.
3. Với `k` từ 1 tới `n-1`: `F = F + total - n · nums[n-k]`, cập nhật `best`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt tính `F(0)` và một lượt áp dụng công thức.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"tính trạng thái kế tiếp từ trạng thái trước"**: khi các ứng viên liên tiếp chỉ khác nhau chút ít, đừng tính lại từ đầu.
- Kỹ năng **lập công thức sai khác** bằng cách tách phần tử "bình thường" và phần tử "đặc biệt".
- Bẫy tràn số: các giá trị trung gian có thể vượt 32 bit, nên C# dùng `long` rồi mới ép về `int` ở cuối.
- Luôn kiểm chứng công thức bằng một hàm vét cạn trên mảng nhỏ ngẫu nhiên.

### Bài nâng cao gợi ý

- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): tính kết quả cho từng vị trí từ thông tin tích lũy, tránh O(n²).
- [1423. Maximum Points You Can Obtain from Cards](03-cua-so-truot.md#p1423): duyệt các lựa chọn liên tiếp và cập nhật tổng gia tăng.
- [1031. Maximum Sum of Two Non-Overlapping Subarrays](03-cua-so-truot.md#p1031): kết hợp tổng tiền tố với cập nhật dần để tìm cực đại.

### Bài liên quan (cùng tag)

- [313. Super Ugly Number](17-sap-xep-heap-chia-de-tri.md#p0313) (Array, Dynamic Programming, Math)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Dynamic Programming, Math)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Array, Dynamic Programming, Math)
- [553. Optimal Division](#p0553) (Array, Dynamic Programming, Math)
- [805. Split Array With Same Average](#p0805) (Array, Dynamic Programming, Math)
- [877. Stone Game](10-quy-hoach-dong.md#p0877) (Array, Dynamic Programming, Math)

---

## <a id="p0397"></a>397. Integer Replacement

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Greedy, Bit Manipulation, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/integer-replacement/) · [Lời giải 4 ngôn ngữ](../../medium/0397-integer-replacement/)

### Bài toán hỏi gì

Bắt đầu từ một số nguyên dương `n`. Mỗi bước: nếu `n` chẵn thì chia đôi; nếu lẻ thì được chọn cộng 1 hoặc trừ 1. Hỏi cần ít bước nhất bao nhiêu để về 1.

### Cách nghĩ

- **Ngây thơ:** BFS hoặc đệ quy thử cả hai nhánh khi gặp số lẻ, có ghi nhớ (memoization). Vì mỗi lần chia đôi làm số nhỏ đi nhanh, số trạng thái thực ra chỉ cỡ O(log n), nên cách này vẫn chạy được. Nhưng có thể làm gọn hơn nhiều.
- **Nhìn theo nhị phân:** chia đôi là **bỏ bit cuối** (bằng 0). Số lẻ có bit cuối là 1, và ta phải biến nó thành 0 bằng ±1.
- **Câu hỏi mở khóa:** *"Trong hai lựa chọn `n-1` và `n+1` (đều chẵn), cái nào cho phép chia đôi **nhiều lần liên tiếp** hơn?"* Cái chia hết cho 4.
  - `n` kết thúc bằng `01` (`n % 4 == 1`): `n - 1` kết thúc bằng `00`.
  - `n` kết thúc bằng `11` (`n % 4 == 3`): `n + 1` kết thúc bằng `00`, và còn **xóa sạch cả chuỗi bit 1 ở cuối** (ví dụ `0111 + 1 = 1000`), tạo ra nhiều số 0 liên tiếp.
- **Ngoại lệ duy nhất:** `n = 3`. Theo luật thì nên cộng (`11` → `100`), nhưng `3 → 2 → 1` chỉ mất 2 bước, còn `3 → 4 → 2 → 1` mất 3 bước. Lý do: đích là 1 chứ không phải 0, nên ở số nhỏ việc tạo thêm bit 0 không còn lợi.
- Có thể chứng minh luật tham lam bằng cách so hai nhánh đi tiếp hai bước: nhánh tạo bội của 4 không bao giờ tệ hơn.

### Kiến thức cần có trước

- Biểu diễn nhị phân; chia đôi tương đương dịch phải một bit.
- Đệ quy có ghi nhớ, như ở [70. Climbing Stairs](10-quy-hoach-dong.md#p0070), để hiểu lời giải thay thế.

### Ý tưởng và sơ đồ

Với `n = 7` (nhị phân `111`):

```mermaid
flowchart LR
    A["7 = 111<br/>đuôi 11 → +1"] --> B["8 = 1000"]
    B --> C["4 = 100"]
    C --> D["2 = 10"]
    D --> E["1"]
    E --> R(["4 bước"])
```

Nếu chọn trừ 1 ở bước đầu: `7 → 6 → 3 → 2 → 1` cũng 4 bước, nhưng với chuỗi bit 1 dài hơn (như `15 = 1111`) thì cộng 1 thắng rõ rệt: 5 bước so với 6.

Luật quyết định cho mỗi bước:

```mermaid
flowchart TD
    S{"n == 1?"} -- "Có" --> R(["Dừng"])
    S -- "Không" --> E{"n chẵn?"}
    E -- "Có" --> H["n = n / 2"]
    E -- "Không" --> T{"n == 3 hoặc n % 4 == 1?"}
    T -- "Có" --> M["n = n - 1"]
    T -- "Không" --> P["n = n + 1"]
    H --> S
    M --> S
    P --> S
```

### Các bước giải

1. `steps = 0`.
2. Khi `n != 1`:
   - nếu `n` chẵn: `n /= 2`;
   - nếu `n == 3` hoặc `n % 4 == 1`: `n -= 1`;
   - còn lại: `n += 1`;
   - tăng `steps`.
3. Trả về `steps`.

### Độ phức tạp

- **Thời gian:** O(log n), mỗi bit được xử lý bằng nhiều nhất hai bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài về "chia đôi / cộng trừ 1" thường sáng tỏ khi **nhìn số ở dạng nhị phân**.
- Tham lam dựa trên **hai bit cuối**, kèm một ngoại lệ ở số nhỏ: luôn kiểm tra các trường hợp biên nhỏ bằng vét cạn.
- Bẫy tràn số: với `n = 2³¹ - 1`, phép `n + 1` vượt `int`. C# phải dùng `long`; JS/TS phải dùng phép toán số học thay vì toán tử bit (toán tử bit trong JS ép về số 32 bit có dấu).

### Bài nâng cao gợi ý

- [991. Broken Calculator](#p0991): đi ngược từ đích về nguồn, tham lam tương tự với phép nhân đôi.
- [1342. Number of Steps to Reduce a Number to Zero](#p1342): bản dễ hơn, không có lựa chọn, chỉ đếm bit.
- [1404. Number of Steps to Reduce a Number in Binary Representation to One](04-xu-ly-chuoi.md#p1404): cùng quy tắc nhưng số cho dưới dạng chuỗi nhị phân rất dài.

### Bài liên quan (cùng tag)

- [464. Can I Win](10-quy-hoach-dong.md#p0464) (Bit Manipulation, Dynamic Programming, Memoization)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Bit Manipulation, Dynamic Programming, Memoization)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Bit Manipulation, Dynamic Programming, Memoization)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Bit Manipulation, Dynamic Programming, Memoization)
- [1611. Minimum One Bit Operations to Make Integers Zero](#p1611) (Bit Manipulation, Dynamic Programming, Memoization)
- [1659. Maximize Grid Happiness](10-quy-hoach-dong.md#p1659) (Bit Manipulation, Dynamic Programming, Memoization)

---

## <a id="p0400"></a>400. Nth Digit

**Độ khó:** Trung bình · **Tag:** Math, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/nth-digit/) · [Lời giải 4 ngôn ngữ](../../medium/0400-nth-digit/)

### Bài toán hỏi gì

Viết liền các số nguyên dương thành một dãy chữ số vô hạn `123456789101112...`. Cho vị trí `n` (đếm từ 1), hãy cho biết chữ số ở vị trí đó.

### Cách nghĩ

- **Ngây thơ:** nối các số cho tới khi đủ `n` chữ số. Với `n` tới khoảng 2·10⁹ thì không thể.
- **Nhận xét:** các số được chia thành **khối cùng độ dài**:
  - 9 số có 1 chữ số (1..9): 9 chữ số.
  - 90 số có 2 chữ số (10..99): 180 chữ số.
  - 900 số có 3 chữ số (100..999): 2700 chữ số.
  - Tổng quát: khối độ dài `L` có `9 · 10^(L-1)` số, bắt đầu từ `10^(L-1)`, đóng góp `L · 9 · 10^(L-1)` chữ số.
- **Câu hỏi mở khóa:** *"Vị trí `n` rơi vào khối nào?"* Trừ dần độ dài từng khối khỏi `n` cho tới khi `n` nằm gọn trong một khối. Số khối tối đa chỉ khoảng 10.
- Trong khối đó mọi số dài đúng `L` chữ số, nên vị trí tính được bằng **phép chia**: số thứ `(n - 1) / L` (tính từ đầu khối), chữ số thứ `(n - 1) % L` trong số đó. Dùng `n - 1` để chuyển sang đánh chỉ số từ 0, tránh lỗi lệch một.
- Đây là mẫu **"bỏ qua cả khối"**: thay vì đi từng bước, nhảy qua những nhóm có kích thước biết trước.

### Kiến thức cần có trước

- Lũy thừa của 10 và số chữ số của một số.
- Phép chia nguyên và chia lấy dư để định vị trong các khối bằng nhau (như đổi chỉ số 1 chiều sang 2 chiều ở [74. Search a 2D Matrix](08-tim-kiem-nhi-phan.md#p0074)).

### Ý tưởng và sơ đồ

Với `n = 1000`:

```mermaid
flowchart TD
    A["n = 1000"] -- "trừ khối 1 chữ số (9)" --> B["n = 991"]
    B -- "trừ khối 2 chữ số (180)" --> C["n = 811"]
    C -- "811 ≤ 2700: nằm trong khối 3 chữ số" --> D["số = 100 + (811 - 1) / 3 = 370"]
    D --> E["chỉ số chữ số = (811 - 1) % 3 = 0"]
    E --> R(["Chữ số '3' của 370"])
```

Vòng lặp tìm khối:

```mermaid
flowchart LR
    S["L = 1, count = 9, start = 1"] --> Q{"n > L · count?"}
    Q -- "Có" --> U["n -= L · count<br/>L += 1, count ·= 10, start ·= 10"]
    U --> Q
    Q -- "Không" --> F["số = start + (n-1) / L<br/>lấy chữ số (n-1) % L"]
```

### Các bước giải

1. `L = 1`, `count = 9`, `start = 1`.
2. Khi `n > L · count`: trừ `L · count` khỏi `n`; tăng `L`, nhân `count` và `start` với 10.
3. `number = start + (n - 1) / L`.
4. Trả về chữ số thứ `(n - 1) % L` (từ trái) của `number`.

### Độ phức tạp

- **Thời gian:** O(log n), mỗi vòng lặp ứng với một độ dài chữ số.
- **Bộ nhớ:** O(log n) nếu đổi số thành chuỗi; O(1) nếu lấy chữ số bằng phép chia.

### Sau bài này bạn nên biết

- Mẫu **bỏ qua khối có kích thước biết trước** rồi dùng chia/dư để định vị bên trong khối.
- Chuyển về **chỉ số từ 0** (`n - 1`) trước khi chia giúp tránh lỗi lệch một.
- Bẫy tràn số: `L · count` có thể vượt 32 bit (ví dụ `9 · 9 · 10⁸`), nên C# dùng `long`.
- Kiểm chứng bằng cách nối chuỗi thật cho vài trăm nghìn số đầu và so từng vị trí.

### Bài nâng cao gợi ý

- [60. Permutation Sequence](#p0060): tìm hoán vị thứ k bằng cách bỏ qua cả khối `(n-1)!` hoán vị.
- [233. Number of Digit One](#p0233): đếm chữ số theo từng vị trí thập phân, cùng tư duy chia khối theo lũy thừa 10.
- [440. K-th Smallest in Lexicographical Order](16-cay-tien-to-trie.md#p0440): bỏ qua cả cây con theo thứ tự từ điển, phiên bản khó của mẫu này.

### Bài liên quan (cùng tag)

- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) (Binary Search, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [367. Valid Perfect Square](#p0367) (Binary Search, Math)
- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441) (Binary Search, Math)
- [483. Smallest Good Base](08-tim-kiem-nhi-phan.md#p0483) (Binary Search, Math)
- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Binary Search, Math)

---

## <a id="p0401"></a>401. Binary Watch

**Độ khó:** Dễ · **Tag:** Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-watch/) · [Lời giải 4 ngôn ngữ](../../easy/0401-binary-watch/)

### Bài toán hỏi gì

Một chiếc đồng hồ nhị phân dùng 4 đèn cho giờ (0 đến 11) và 6 đèn cho phút (0 đến 59). Biết có đúng `turnedOn` đèn đang sáng, hãy liệt kê mọi thời điểm đồng hồ có thể đang hiển thị, theo dạng `h:mm`.

### Cách nghĩ

- **Hướng "tự nhiên" theo đề:** chọn `turnedOn` đèn trong 10 đèn bằng quay lui, ghép ra giờ và phút, rồi loại những tổ hợp vô nghĩa như giờ 12 hay phút 60. Làm được, nhưng phải viết hàm sinh tổ hợp và nhớ lọc giá trị không hợp lệ.
- **Đổi góc nhìn:** thay vì sinh **đèn**, hãy sinh **thời gian**. Chỉ có 12 × 60 = 720 thời điểm hợp lệ. Với mỗi thời điểm, số đèn sáng chính là số bit 1 của giờ cộng số bit 1 của phút.
- Không gian nhỏ và cố định thì **duyệt hết** là lời giải đơn giản nhất, khó sai nhất. Ta cũng không bao giờ sinh ra giá trị không hợp lệ, vì chỉ duyệt giờ 0..11 và phút 0..59.
- Bài học ở đây: trước khi lao vào quay lui, hãy hỏi "không gian đáp án thực sự lớn cỡ nào?". Đôi khi đáp án ít hơn nhiều so với số cách chọn đầu vào.

### Kiến thức cần có trước

- Biểu diễn nhị phân và phép đếm bit 1 (popcount).
- Định dạng chuỗi có đệm số 0 (`m:02d`, `D2`).
- Ý tưởng sinh tổ hợp bằng quay lui ([77. Combinations](09-quay-lui.md#p0077), [78. Subsets](09-quay-lui.md#p0078)) để so sánh với cách duyệt hết.

### Ý tưởng và sơ đồ

Mỗi thời điểm được kiểm tra bằng cùng một câu hỏi:

```mermaid
flowchart TD
    A["Duyệt h = 0..11, m = 0..59"] --> B["bits = popcount(h) + popcount(m)"]
    B --> Q{"bits == turnedOn?"}
    Q -- "Có" --> R["Thêm chuỗi h:mm<br/>(phút đệm 2 chữ số)"]
    Q -- "Không" --> S["Bỏ qua"]
    R --> A
    S --> A
```

Ví dụ với `turnedOn = 1`: chỉ những số là lũy thừa của 2 mới có đúng một bit 1. Phút có thể là 1, 2, 4, 8, 16, 32 (giờ 0), hoặc giờ là 1, 2, 4, 8 (phút 0). Tổng cộng 10 thời điểm.

```mermaid
flowchart LR
    T["turnedOn = 1"] --> H["giờ có 1 bit, phút = 0<br/>1:00, 2:00, 4:00, 8:00"]
    T --> M["giờ = 0, phút có 1 bit<br/>0:01, 0:02, 0:04, 0:08, 0:16, 0:32"]
```

Nếu `turnedOn` từ 9 trở lên thì không có đáp án: giờ tối đa 3 bit (11 = `1011`), phút tối đa 5 bit (59 = `111011`), cộng lại chỉ 8.

### Các bước giải

1. Tạo danh sách kết quả rỗng.
2. Với mọi `h` từ 0 đến 11 và `m` từ 0 đến 59, đếm bit 1 của `h` và `m`.
3. Nếu tổng bằng `turnedOn`, thêm `h:mm` vào kết quả.
4. Trả về danh sách (thứ tự không quan trọng).

### Độ phức tạp

- **Thời gian:** O(1), luôn đúng 720 lần kiểm tra.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Khi đáp án nằm trong một tập nhỏ, cố định, **duyệt toàn bộ đáp án rồi lọc** thường gọn hơn sinh từ đầu vào.
- Cách đếm bit 1: hàm có sẵn (`bin(x).count("1")`, `BitOperations.PopCount`) hoặc lặp `x & 1` rồi dịch phải; mẹo `x &= x - 1` xóa bit 1 thấp nhất.
- Đừng quên định dạng: phút luôn 2 chữ số, giờ không đệm số 0.

### Bài nâng cao gợi ý

- [191. Number of 1 Bits](#p0191): luyện riêng phép đếm bit 1.
- [338. Counting Bits](#p0338): đếm bit 1 cho mọi số từ 0 đến n bằng quy hoạch động.
- [78. Subsets](09-quay-lui.md#p0078): sinh mọi tập con, chính là hướng quay lui chọn đèn của bài này.

### Bài liên quan (cùng tag)

- [78. Subsets](09-quay-lui.md#p0078) (Backtracking, Bit Manipulation)
- [89. Gray Code](#p0089) (Backtracking, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Backtracking, Bit Manipulation)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Backtracking, Bit Manipulation)
- [491. Non-decreasing Subsequences](09-quay-lui.md#p0491) (Backtracking, Bit Manipulation)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Backtracking, Bit Manipulation)

---

## <a id="p0405"></a>405. Convert a Number to Hexadecimal

**Độ khó:** Dễ · **Tag:** Math, String, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/convert-a-number-to-hexadecimal/) · [Lời giải 4 ngôn ngữ](../../easy/0405-convert-a-number-to-hexadecimal/)

### Bài toán hỏi gì

Viết một số nguyên 32 bit có dấu dưới dạng thập lục phân chữ thường, không dùng hàm chuyển đổi có sẵn. Số âm dùng biểu diễn bù hai, không có số 0 thừa ở đầu (riêng số 0 là `"0"`).

### Cách nghĩ

- **Cách quen thuộc với số dương:** chia liên tiếp cho 16, lấy phần dư làm chữ số. Với số âm, phép chia và phép dư cho ra số âm, không dùng được.
- **Quan sát then chốt:** 16 = 2⁴, nên **một chữ số hex đúng bằng 4 bit**. Không cần số học, chỉ cần đọc từng nhóm 4 bit: `x & 15` lấy 4 bit thấp, `x >> 4` bỏ chúng đi.
- Số âm thì sao? Đề yêu cầu bù hai, tức là chính dãy 32 bit đang lưu trong máy. Ta chỉ cần **nhìn số đó như số không dấu 32 bit**: `-1` thành `0xffffffff`.
- Bẫy quan trọng: dịch phải **có dấu** (`>>` trên số âm) chèn bit 1 vào bên trái, vòng lặp `while x != 0` sẽ chạy mãi. Phải dùng dịch **không dấu** (`>>>` trong JS, kiểu `uint` trong C#) hoặc chuyển về không dấu trước (`num & 0xFFFFFFFF` trong Python, nơi số nguyên không giới hạn độ dài).
- Vòng lặp dừng khi giá trị về 0, nên tự nhiên không có số 0 thừa ở đầu; tối đa 8 chữ số.

### Kiến thức cần có trước

- Biểu diễn bù hai của số âm.
- Phép AND bit, dịch trái/phải, khác biệt giữa dịch có dấu và không dấu.
- Đổi cơ số bằng chia liên tiếp ([168. Excel Sheet Column Title](#p0168)).

### Ý tưởng và sơ đồ

Với `num = 26` (nhị phân `0001 1010`):

```mermaid
flowchart LR
    A["x = 26<br/>0001 1010"] -- "x & 15 = 10 → 'a'" --> B["x >>= 4<br/>x = 1"]
    B -- "x & 15 = 1 → '1'" --> C["x >>= 4<br/>x = 0"]
    C --> R(["Đọc ngược: '1a'"])
```

Với số âm, bước chuyển sang không dấu là bắt buộc:

```mermaid
flowchart TD
    N["num = -1"] --> U["Xem như không dấu 32 bit<br/>x = 0xFFFFFFFF"]
    U --> L["Lặp 8 lần: lấy 4 bit thấp<br/>mỗi lần được 'f'"]
    L --> R(["'ffffffff'"])
    N -- "nếu dịch có dấu" --> BAD["x luôn = -1<br/>vòng lặp không dừng"]
```

### Các bước giải

1. Nếu `num == 0`, trả `"0"`.
2. Chuyển sang không dấu 32 bit.
3. Khi `x != 0`: lấy ký tự `digits[x & 15]`, đặt vào đầu kết quả (hoặc thêm vào cuối rồi đảo), rồi dịch phải không dấu 4 bit.
4. Trả chuỗi kết quả.

### Độ phức tạp

- **Thời gian:** O(1), tối đa 8 vòng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Cơ số là lũy thừa của 2 (2, 8, 16) thì đổi cơ số bằng **nhóm bit**, không cần chia.
- Số âm trong máy chỉ là một dãy bit; "nhìn như không dấu" là cách xử lý chuẩn.
- Mỗi ngôn ngữ có cách riêng: Python số nguyên vô hạn nên phải tự che 32 bit; JS có `>>>`; C# ép kiểu `uint`.

### Bài nâng cao gợi ý

- [504. Base 7](#p0504): đổi cơ số không phải lũy thừa của 2, phải chia thật và xử lý dấu riêng.
- [168. Excel Sheet Column Title](#p0168): đổi sang "cơ số 26" không có chữ số 0, bẫy lệch một đơn vị.
- [190. Reverse Bits](#p0190): thao tác trên đúng 32 bit, cùng bẫy dịch có dấu.
- [191. Number of 1 Bits](#p0191): đọc từng bit của số 32 bit không dấu.

### Bài liên quan (cùng tag)

- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [89. Gray Code](#p0089) (Bit Manipulation, Math)

---

## <a id="p0453"></a>453. Minimum Moves to Equal Array Elements

**Độ khó:** Trung bình · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-equal-array-elements/) · [Lời giải 4 ngôn ngữ](../../medium/0453-minimum-moves-to-equal-array-elements/)

### Bài toán hỏi gì

Mỗi bước được tăng thêm 1 cho **mọi phần tử trừ một**. Tìm số bước ít nhất để tất cả phần tử trong mảng bằng nhau.

### Cách nghĩ

- **Mô phỏng ngây thơ:** mỗi bước tăng mọi phần tử trừ phần tử lớn nhất. Đúng hướng nhưng số bước có thể tới hàng tỉ, và mỗi bước tốn O(n).
- **Đổi góc nhìn:** "bằng nhau" chỉ phụ thuộc vào **khoảng cách giữa các phần tử**, không phụ thuộc vào giá trị tuyệt đối. Cộng 1 cho tất cả không làm thay đổi gì cả.
- **Câu hỏi then chốt:** một bước "tăng `n - 1` phần tử" tác động lên các khoảng cách thế nào? Đúng như bước "**giảm 1 phần tử còn lại**" (rồi cộng 1 cho tất cả, vốn vô hại). Bài toán tương đương: *mỗi bước giảm một phần tử đi 1; cần bao nhiêu bước để tất cả bằng nhau?*
- Ở bài tương đương, giảm thì không bao giờ có lợi khi xuống dưới phần tử nhỏ nhất (phần tử nhỏ nhất không thể tăng lên). Vậy đích là **giá trị nhỏ nhất**, và mỗi phần tử `x` cần đúng `x - min` bước.
- Đáp án: `Σ(x - min) = sum - n · min`. Một phép đổi góc nhìn biến bài mô phỏng thành một công thức O(n).
- **Tràn số:** một hiệu đơn lẻ có thể lên tới 2·10⁹, vượt `int`; C# cộng dồn bằng `long` (đáp án cuối vẫn vừa `int` theo đề).

### Kiến thức cần có trước

- Duyệt mảng tìm giá trị nhỏ nhất và tính tổng.
- Tư duy **bất biến** và **phép biến đổi tương đương** trong toán rời rạc.
- Ý thức tràn số khi cộng dồn.

### Ý tưởng và sơ đồ

Hai cách nhìn cùng một bước, với `[1, 2, 3]`:

```mermaid
flowchart LR
    subgraph G1["Đề bài: tăng n - 1 phần tử"]
        A1["1 2 3"] --> A2["2 3 3"] --> A3["3 4 3"] --> A4["4 4 4"]
    end
    subgraph G2["Tương đương: giảm 1 phần tử"]
        B1["1 2 3"] --> B2["1 2 2"] --> B3["1 1 2"] --> B4["1 1 1"]
    end
```

Cả hai đều mất 3 bước, và `(2 - 1) + (3 - 1) = 3`.

```mermaid
flowchart TD
    S["Tìm low = min(nums)"] --> T["moves = Σ (x - low)"]
    T --> R(["Trả về moves"])
```

### Các bước giải

1. Tìm `low`, giá trị nhỏ nhất của mảng.
2. Cộng dồn `x - low` cho mọi phần tử (dùng kiểu 64 bit khi cần).
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét (hoặc một lượt nếu gộp).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi chỉ **quan hệ tương đối** quan trọng, hãy tìm phép biến đổi tương đương đơn giản hơn ("tăng n - 1 cái" = "giảm 1 cái").
- Nhận ra **cận dưới đạt được**: mỗi phần tử ít nhất cần `x - min` bước, và có cách đạt đúng cận đó.
- Viết `Σ(x - min)` thay vì `sum - n·min` giúp tránh tràn số trung gian.
- Mô phỏng chỉ nên là bước để quan sát quy luật, không phải lời giải cuối.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](#p0462): mỗi bước tăng hoặc giảm một phần tử; đích tối ưu chuyển thành **trung vị**.
- [2033. Minimum Operations to Make a Uni-Value Grid](11-tham-lam.md#p2033): bước nhảy cố định `x`, kết hợp kiểm tra số dư và trung vị.
- [1551. Minimum Operations to Make Array Equal](#p1551): một bài "làm bằng nhau" khác giải hoàn toàn bằng công thức.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p0458"></a>458. Poor Pigs

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming, Combinatorics · [Đề bài trên LeetCode](https://leetcode.com/problems/poor-pigs/) · [Lời giải 4 ngôn ngữ](../../hard/0458-poor-pigs/)

### Bài toán hỏi gì

Trong nhiều xô nước có đúng một xô độc. Lợn có thể uống từ bất kỳ tập xô nào vào đầu mỗi lượt, và nếu đã uống phải xô độc thì chết khi lượt kết thúc. Biết thời gian một lượt và tổng thời gian cho phép, tìm số lợn ít nhất để **luôn** xác định được xô độc.

### Cách nghĩ

- **Cách nghĩ dễ sa đà:** thiết kế xem lợn nào uống xô nào, rồi thử các chiến lược. Rất rối và khó chứng minh tối ưu.
- **Đổi câu hỏi:** đừng hỏi "cho lợn uống gì", hãy hỏi **"một con lợn có thể cho ta biết bao nhiêu thông tin?"**. Với `T = minutesToTest / minutesToDie` lượt, kết cục của một con lợn chỉ có `T + 1` khả năng: chết sau lượt 1, sau lượt 2, ..., sau lượt T, hoặc sống sót.
- Với `p` con lợn, các kết cục kết hợp độc lập, nên có tối đa `(T + 1)^p` kết quả phân biệt được. Muốn phân biệt `buckets` xô thì cần `(T + 1)^p ≥ buckets`. Đây là **cận dưới theo lý thuyết thông tin**.
- **Cận đó có đạt được không?** Có, bằng một mã hóa đẹp: viết chỉ số mỗi xô thành số `p` chữ số trong **cơ số `T + 1`**. Ở lượt `r`, con lợn thứ `k` uống mọi xô có chữ số thứ `k` bằng `r`. Lợn chết ở lượt `r` cho biết chữ số của nó là `r`; lợn sống sót cho biết chữ số là 0. Cuối cùng biết đủ `p` chữ số, tức biết xô độc.
- Vậy đáp án là `p` nhỏ nhất với `(T + 1)^p ≥ buckets`. Tính bằng **vòng nhân số nguyên** thay vì `log` số thực, vì `log` có thể lệch một đơn vị đúng tại lũy thừa chính xác (125 xô với 5 trạng thái cần đúng 3 con).

### Kiến thức cần có trước

- Hệ cơ số: biểu diễn một số bằng các chữ số trong cơ số `b`.
- Đếm số kết quả của các sự kiện độc lập (quy tắc nhân).
- Phiên bản một lượt quen thuộc: tìm chai độc bằng biểu diễn nhị phân (mỗi lợn là một bit).

### Ý tưởng và sơ đồ

Một con lợn với `T = 2` lượt có 3 kết cục, tương ứng một chữ số cơ số 3:

```mermaid
stateDiagram-v2
    [*] --> Luot1: bắt đầu
    Luot1 --> ChetSauLuot1: uống phải độc ở lượt 1
    Luot1 --> Luot2: còn sống
    Luot2 --> ChetSauLuot2: uống phải độc ở lượt 2
    Luot2 --> SongSot: còn sống
    ChetSauLuot1 --> [*]
    ChetSauLuot2 --> [*]
    SongSot --> [*]
```

Hai con lợn, `T = 2` (9 xô, đánh số 00 tới 22 trong cơ số 3). Lợn A đọc chữ số đầu, lợn B đọc chữ số sau:

```mermaid
flowchart LR
    X["Xô độc = 21 (cơ số 3)"] --> A["Lợn A: uống các xô có chữ số đầu = 1 ở lượt 1<br/>và = 2 ở lượt 2 → chết sau lượt 2<br/>chữ số đầu = 2"]
    X --> B["Lợn B: uống các xô có chữ số sau = 1 ở lượt 1<br/>→ chết sau lượt 1<br/>chữ số sau = 1"]
    A --> R(["Ghép lại: 21 → xô số 7"])
    B --> R
```

### Các bước giải

1. `states = minutesToTest / minutesToDie + 1` (chia nguyên).
2. `pigs = 0`, `capacity = 1`; khi `capacity < buckets` thì nhân `capacity` với `states` và tăng `pigs`.
3. Trả về `pigs`.

### Độ phức tạp

- **Thời gian:** O(log buckets) vòng nhân.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Lập luận thông tin:** đếm số kết cục phân biệt được cho một cận dưới; sau đó tìm cấu trúc (ở đây là hệ cơ số) để đạt đúng cận đó.
- Một thực thể có `k` trạng thái quan sát được tương đương một chữ số cơ số `k`.
- Tránh `log` số thực cho bài cần đáp án nguyên chính xác; dùng vòng nhân hoặc so sánh lũy thừa nguyên.
- Trường hợp biên: chỉ có 1 xô thì không cần lợn nào.

### Bài nâng cao gợi ý

- [887. Super Egg Drop](10-quy-hoach-dong.md#p0887): cũng là bài "tối thiểu số phép thử trong trường hợp xấu nhất", đảo câu hỏi thành "với k trứng và m lần thả thì phủ được bao nhiêu tầng".
- [375. Guess Number Higher or Lower II](10-quy-hoach-dong.md#p0375): tối ưu trường hợp xấu nhất cho một trò chơi đoán, giải bằng quy hoạch động.
- [1884. Egg Drop With 2 Eggs and N Floors](#p1884): bản nhỏ của bài thả trứng, luyện cách nghĩ "mỗi phép thử cho bao nhiêu thông tin".

### Bài liên quan (cùng tag)

- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Combinatorics, Dynamic Programming, Math)
- [920. Number of Music Playlists](10-quy-hoach-dong.md#p0920) (Combinatorics, Dynamic Programming, Math)
- [1359. Count All Valid Pickup and Delivery Options](#p1359) (Combinatorics, Dynamic Programming, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) (Combinatorics, Dynamic Programming, Math)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Combinatorics, Dynamic Programming, Math)
- [1621. Number of Sets of K Non-Overlapping Line Segments](#p1621) (Combinatorics, Dynamic Programming, Math)

---

## <a id="p0461"></a>461. Hamming Distance

**Độ khó:** Dễ · **Tag:** Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/hamming-distance/) · [Lời giải 4 ngôn ngữ](../../easy/0461-hamming-distance/)

### Bài toán hỏi gì

Cho hai số nguyên không âm, đếm số vị trí bit mà tại đó hai số khác nhau (khoảng cách Hamming).

### Cách nghĩ

- **Ngây thơ:** so sánh từng bit: lấy `(x >> i) & 1` và `(y >> i) & 1` với `i` từ 0 tới 31, đếm số lần khác nhau. Đúng, 32 bước, không có gì sai.
- **Câu hỏi then chốt:** có phép toán nào **đánh dấu sẵn** mọi vị trí khác nhau không? Có: **XOR**. Bit của `x ^ y` bằng 1 đúng tại những vị trí hai số khác nhau. Bài toán quy về **đếm số bit 1** của một số (popcount).
- Đếm bit 1 thế nào cho gọn? Mẹo **`z & (z - 1)` xóa bit 1 thấp nhất**: phép trừ 1 lật bit 1 thấp nhất thành 0 và lật các bit 0 phía dưới thành 1; phép AND giữ lại phần phía trên và xóa sạch phần vừa lật. Vòng lặp chạy đúng bằng số bit 1, không phải 32 lần.
- Thư viện chuẩn thường có sẵn popcount (`int.bit_count()` trong Python 3.10+, `BitOperations.PopCount` trong C#); hiểu mẹo trên giúp ta tự viết khi cần và dùng nó cho nhiều bài khác.

### Kiến thức cần có trước

- Biểu diễn nhị phân và các phép toán bit `^`, `&`, `>>`.
- Đếm bit 1 ([191. Number of 1 Bits](#p0191)).

### Ý tưởng và sơ đồ

Với `x = 1` và `y = 4`:

```mermaid
flowchart LR
    X["x = 1 → 001"] --> Z["z = x ^ y = 101"]
    Y["y = 4 → 100"] --> Z
    Z --> C1["z & (z - 1) = 101 & 100 = 100<br/>count = 1"]
    C1 --> C2["100 & 011 = 000<br/>count = 2"]
    C2 --> R(["Khoảng cách Hamming = 2"])
```

Vì sao `z & (z - 1)` xóa đúng bit 1 thấp nhất:

```mermaid
flowchart TD
    A["z = ...1 0 0 0<br/>(bit 1 thấp nhất và các số 0 bên dưới)"] --> B["z - 1 = ...0 1 1 1<br/>(phần phía trên giữ nguyên)"]
    B --> C["z & (z - 1) = ...0 0 0 0<br/>phần trên giữ nguyên, bit 1 thấp nhất biến mất"]
```

### Các bước giải

1. `z = x ^ y`.
2. Khi `z != 0`: gán `z &= z - 1` và tăng bộ đếm.
3. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(số bit khác nhau), tối đa 31 với số không âm 32 bit.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **XOR = "khác nhau ở đâu"**: công cụ đầu tiên khi bài hỏi về sự khác biệt giữa hai dãy bit.
- **`z & (z - 1)`** xóa bit 1 thấp nhất; biến thể `z & -z` lấy riêng bit 1 thấp nhất. Cả hai xuất hiện rất thường xuyên.
- Kiểm tra lũy thừa của 2 là `z > 0 && (z & (z - 1)) == 0`, cùng một mẹo.
- Trong JS, phép toán bit làm việc trên số 32 bit có dấu; với đầu vào trong phạm vi `int` không âm thì an toàn.

### Bài nâng cao gợi ý

- [477. Total Hamming Distance](#p0477): tổng khoảng cách Hamming của mọi cặp, phải đếm theo từng cột bit thay vì từng cặp.
- [191. Number of 1 Bits](#p0191): chính phần popcount của bài này.
- [338. Counting Bits](#p0338): đếm bit 1 cho mọi số từ 0 tới n bằng quy hoạch động với `i & (i - 1)`.
- [231. Power of Two](#p0231): ứng dụng trực tiếp của mẹo `z & (z - 1)`.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation)
- [78. Subsets](09-quay-lui.md#p0078) (Bit Manipulation)
- [89. Gray Code](#p0089) (Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Bit Manipulation)
- [136. Single Number](#p0136) (Bit Manipulation)

---

## <a id="p0462"></a>462. Minimum Moves to Equal Array Elements II

**Độ khó:** Trung bình · **Tag:** Array, Math, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-moves-to-equal-array-elements-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0462-minimum-moves-to-equal-array-elements-ii/)

### Bài toán hỏi gì

Mỗi bước được tăng hoặc giảm **một** phần tử đi 1 đơn vị. Hỏi cần ít nhất bao nhiêu bước để mọi phần tử của mảng bằng nhau.

### Cách nghĩ

- **Ngây thơ:** thử mọi giá trị đích `t` trong khoảng từ min tới max, mỗi lần tính tổng `|x - t|`. Khoảng giá trị có thể rộng tới 2·10⁹, nên không thể thử hết.
- **Viết lại bài toán:** nếu mọi phần tử cùng về `t`, chi phí là `Σ |x - t|`, tức **tổng khoảng cách** từ `t` tới các điểm trên trục số. Câu hỏi trở thành: *đặt `t` ở đâu để tổng khoảng cách nhỏ nhất?*
- **Nhận xét mấu chốt:** dịch `t` sang phải 1 đơn vị thì mọi điểm bên trái `t` xa thêm 1, mọi điểm bên phải gần đi 1. Chi phí thay đổi đúng bằng `(số điểm bên trái) - (số điểm bên phải)`. Vậy chừng nào một phía còn đông hơn, ta nên dịch `t` về phía đó. Điểm dừng là khi hai phía cân bằng: chính là **trung vị**.
- Trung vị luôn là một phần tử của mảng, nên chỉ cần sắp xếp rồi lấy phần tử giữa. Với n chẵn, mọi điểm nằm giữa hai phần tử giữa đều tối ưu như nhau, lấy `sorted[n/2]` là đủ.
- Đừng nhầm với **trung bình cộng**: trung bình tối ưu cho tổng **bình phương** khoảng cách, còn trung vị tối ưu cho tổng khoảng cách tuyệt đối. Ví dụ `[1, 2, 10]` có trung bình 4.33 nhưng đáp án tốt nhất là về 2.

### Kiến thức cần có trước

- Sắp xếp mảng và khái niệm trung vị.
- Giá trị tuyệt đối như khoảng cách trên trục số.
- (Tùy chọn) Quickselect để tìm phần tử thứ k trong O(n) trung bình, như ở bài [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215).

### Ý tưởng và sơ đồ

Lập luận "dịch `t` về phía đông hơn" có thể vẽ thành một vòng quyết định:

```mermaid
flowchart TD
    T["Chọn một giá trị đích t"] --> C{"So sánh số điểm<br/>bên trái và bên phải t"}
    C -- "Bên phải đông hơn" --> R["Dịch t sang phải:<br/>chi phí giảm"]
    C -- "Bên trái đông hơn" --> L["Dịch t sang trái:<br/>chi phí giảm"]
    C -- "Hai bên bằng nhau" --> M(["t là trung vị: tối ưu"])
    R --> C
    L --> C
```

Ví dụ `nums = [1, 10, 2, 9]`, sau khi sắp xếp là `[1, 2, 9, 10]`, phần tử giữa `sorted[2] = 9`:

```mermaid
flowchart LR
    A["1 → 9: 8 bước"] --> S["Tổng = 8 + 7 + 0 + 1 = 16"]
    B["2 → 9: 7 bước"] --> S
    C["9 → 9: 0 bước"] --> S
    D["10 → 9: 1 bước"] --> S
```

Nếu chọn 2 (phần tử giữa còn lại) thì tổng là `1 + 0 + 7 + 8 = 16`, cũng bằng nhau, đúng như nhận xét rằng mọi điểm giữa hai phần tử giữa đều tối ưu.

### Các bước giải

1. Sắp xếp một bản sao của mảng.
2. Lấy `median = sorted[n / 2]`.
3. Cộng `|x - median|` cho mọi phần tử và trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; dùng quickselect sẽ còn O(n) trung bình.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(1) nếu được phép sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- **Tổng khoảng cách tuyệt đối nhỏ nhất đạt tại trung vị**: một kết quả dùng lại rất nhiều (chọn điểm gặp nhau, đặt kho hàng trên một con đường...).
- Cách chứng minh bằng "dịch một bước và xem chi phí thay đổi thế nào" là công cụ mạnh cho các bài tối ưu trên trục số.
- **Tràn số:** tổng có thể vượt 2³¹ trong lúc tính (n tới 10⁵, giá trị tới 10⁹), nên trong C# hãy cộng bằng `long`.
- Phân biệt với bài [453. Minimum Moves to Equal Array Elements](#p0453), nơi mỗi bước tăng n − 1 phần tử và đáp án lại liên quan tới giá trị nhỏ nhất.

### Bài nâng cao gợi ý

- [453. Minimum Moves to Equal Array Elements](#p0453): luật di chuyển khác, cần đổi góc nhìn để thấy nó tương đương giảm một phần tử.
- [2033. Minimum Operations to Make a Uni-Value Grid](11-tham-lam.md#p2033): cùng ý trung vị, thêm điều kiện mỗi bước cộng/trừ đúng `x`.
- [296. Best Meeting Point](https://leetcode.com/problems/best-meeting-point/): trung vị trên lưới hai chiều, tách riêng hàng và cột.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): luyện quickselect để lấy trung vị trong O(n) trung bình.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Math, Sorting)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Math, Sorting)
- [539. Minimum Time Difference](#p0539) (Array, Math, Sorting)
- [628. Maximum Product of Three Numbers](#p0628) (Array, Math, Sorting)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Math, Sorting)
- [891. Sum of Subsequence Widths](#p0891) (Array, Math, Sorting)

---

## <a id="p0476"></a>476. Number Complement

**Độ khó:** Dễ · **Tag:** Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/number-complement/) · [Lời giải 4 ngôn ngữ](../../easy/0476-number-complement/)

### Bài toán hỏi gì

Cho một số nguyên dương, lật mọi bit trong biểu diễn nhị phân của nó (bỏ qua các số 0 đứng đầu) và trả về số mới.

### Cách nghĩ

- **Ngây thơ:** đổi sang chuỗi nhị phân, thay `0` bằng `1` và ngược lại, rồi đổi về số. Đúng nhưng vòng vèo.
- **Phép NOT (`~`) không dùng thẳng được:** nó lật cả 32 bit, kể cả các số 0 đứng đầu, nên `~5` là một số âm chứ không phải 2.
- **Câu hỏi đúng:** *làm sao chỉ lật những bit mà số đang dùng?* XOR với 1 thì lật, XOR với 0 thì giữ. Vậy cần một **mặt nạ** có bit 1 đúng ở các vị trí từ bit cao nhất của `num` xuống bit 0, và bit 0 ở mọi chỗ khác. Đáp án là `num ^ mask`.
- Mặt nạ có dạng `2^k − 1` (`1`, `11`, `111`, ...). Bắt đầu từ `mask = 1`, chừng nào `mask < num` thì nối thêm một bit 1: `mask = (mask << 1) | 1`.
- **Tràn số:** với `num = 2³¹ − 1`, vòng lặp dừng đúng ở `mask = 2³¹ − 1`, không bao giờ vượt quá. Nếu làm kiểu "tìm lũy thừa 2 lớn hơn num rồi trừ 1" thì có thể tràn kiểu `int` 32 bit.

### Kiến thức cần có trước

- Biểu diễn nhị phân, phép dịch bit `<<`, OR `|` và XOR `^`.
- Bài [191. Number of 1 Bits](#p0191) để làm quen thao tác bit cơ bản.

### Ý tưởng và sơ đồ

Ví dụ `num = 5 = 101₂`:

```mermaid
flowchart LR
    M1["mask = 1 (1₂)<br/>1 < 5"] --> M2["mask = 3 (11₂)<br/>3 < 5"]
    M2 --> M3["mask = 7 (111₂)<br/>7 ≥ 5: dừng"]
    M3 --> X["101₂ XOR 111₂ = 010₂"]
    X --> R(["Kết quả 2"])
```

Tại sao XOR lật đúng các bit cần lật:

```mermaid
flowchart TD
    B["Một bit của num"] --> Q{"Bit tương ứng của mask?"}
    Q -- "1 (trong độ dài của num)" --> F["bit XOR 1: bị lật"]
    Q -- "0 (số 0 đứng đầu)" --> K["bit XOR 0: giữ nguyên là 0"]
```

### Các bước giải

1. `mask = 1`.
2. Khi `mask < num`: `mask = (mask << 1) | 1`.
3. Trả về `num ^ mask`.

### Độ phức tạp

- **Thời gian:** O(log num), mỗi vòng thêm một bit.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **XOR với mặt nạ** để lật một nhóm bit chọn lọc; AND với mặt nạ để giữ, OR để bật.
- Mặt nạ `2^k − 1` gồm k bit 1 thấp nhất. Vì mọi bit của `num` đều nằm trong mặt nạ, `mask ^ num` cũng bằng `mask − num`.
- Luôn nghĩ tới **tràn số** khi dịch bit gần giới hạn 32 bit, và tới hành vi của `~` với số có dấu.

### Bài nâng cao gợi ý

- [1009. Complement of Base 10 Integer](#p1009): cùng bài nhưng cho phép `n = 0`, đáp án phải là 1; chú ý ca biên đó.
- [191. Number of 1 Bits](#p0191): đếm bit 1, luyện thao tác bit cơ bản.
- [338. Counting Bits](#p0338): đếm bit 1 cho mọi số từ 0 tới n bằng DP trên bit.
- [190. Reverse Bits](#p0190): đảo thứ tự 32 bit, luyện dịch và mặt nạ.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation)
- [78. Subsets](09-quay-lui.md#p0078) (Bit Manipulation)
- [89. Gray Code](#p0089) (Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Bit Manipulation)
- [136. Single Number](#p0136) (Bit Manipulation)

---

## <a id="p0477"></a>477. Total Hamming Distance

**Độ khó:** Trung bình · **Tag:** Array, Math, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/total-hamming-distance/) · [Lời giải 4 ngôn ngữ](../../medium/0477-total-hamming-distance/)

### Bài toán hỏi gì

Khoảng cách Hamming giữa hai số nguyên là số vị trí bit mà chúng khác nhau. Tính tổng khoảng cách Hamming của **mọi cặp** số trong mảng.

### Cách nghĩ

- **Ngây thơ:** duyệt mọi cặp, mỗi cặp tính `popcount(a ^ b)`: O(n² · 32). Với n = 10⁴ là 5 · 10⁷ cặp, chậm.
- **Đổi thứ tự hai tổng:** tổng trên mọi cặp của (tổng trên mọi bit của "cặp này khác nhau ở bit này") bằng tổng trên mọi bit của (số cặp khác nhau ở bit đó). Thay vì nhìn từng cặp, nhìn **từng vị trí bit**.
- **Tại một vị trí bit**, một cặp khác nhau khi và chỉ khi một số có bit 1 và số kia có bit 0. Nếu có `ones` số mang bit 1 thì có `n − ones` số mang bit 0, và số cặp khác nhau là đúng `ones × (n − ones)`. Không cần biết cặp cụ thể nào.
- Đây là kỹ thuật **đếm theo đóng góp** (contribution technique): mỗi vị trí bit đóng góp một lượng tính được bằng công thức, cộng lại là đáp án. Chi phí giảm từ O(n²) xuống O(32 · n).

### Kiến thức cần có trước

- Lấy bit thứ k: `(x >> k) & 1`.
- Khoảng cách Hamming của hai số: [461. Hamming Distance](#p0461).
- Tổ hợp cơ bản: số cặp chọn một phần tử từ nhóm A và một từ nhóm B là `|A| × |B|`.

### Ý tưởng và sơ đồ

Ví dụ `nums = [4, 14, 2]` = `0100`, `1110`, `0010`:

```mermaid
flowchart LR
    B0["bit 0: ones = 0<br/>0 × 3 = 0"] --> S["Tổng = 0 + 2 + 2 + 2 = 6"]
    B1["bit 1: ones = 2<br/>2 × 1 = 2"] --> S
    B2["bit 2: ones = 2<br/>2 × 1 = 2"] --> S
    B3["bit 3: ones = 1<br/>1 × 2 = 2"] --> S
```

Kiểm tra bằng cách cặp: d(4, 14) = 2, d(4, 2) = 2, d(14, 2) = 2, tổng 6.

Hai cách đếm cùng một bảng "cặp × bit", chỉ khác thứ tự cộng:

```mermaid
flowchart TD
    T["Bảng: hàng = cặp, cột = bit<br/>ô = 1 nếu cặp khác nhau ở bit đó"] --> R["Cộng theo hàng:<br/>mỗi cặp một popcount, O(n²)"]
    T --> C["Cộng theo cột:<br/>mỗi bit ones × (n − ones), O(32n)"]
    R --> E(["Cùng một tổng"])
    C --> E
```

### Các bước giải

1. `total = 0`.
2. Với mỗi bit `k` từ 0 tới 31: đếm `ones` = số phần tử có bit `k` bằng 1.
3. `total += ones × (n − ones)`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(32 · n) = O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đổi thứ tự lấy tổng** (theo cặp ↔ theo bit) là một trong những mẹo mạnh nhất để thoát khỏi O(n²).
- Với các phép toán bit, các vị trí bit thường **độc lập**, nên có thể xử lý từng bit riêng.
- Đáp án lớn nhất khoảng 32 · (n/2)² ≈ 8 · 10⁸ với n = 10⁴, vẫn vừa `int` 32 bit; với n lớn hơn hãy dùng 64 bit.
- Trong JS nên dùng `>>>` khi lấy bit cao để tránh vấn đề dấu (ở đây giá trị không âm nên `>>` cũng được).

### Bài nâng cao gợi ý

- [461. Hamming Distance](#p0461): khoảng cách của một cặp, bước khởi động.
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421): xử lý theo từng bit từ cao xuống thấp, kết hợp trie hoặc tập tiền tố.
- [828. Count Unique Characters of All Substrings of a Given String](10-quy-hoach-dong.md#p0828): cùng kỹ thuật đếm theo đóng góp, áp dụng cho chuỗi con.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation, Math)
- [782. Transform to Chessboard](#p0782) (Array, Bit Manipulation, Math)
- [805. Split Array With Same Average](#p0805) (Array, Bit Manipulation, Math)
- [810. Chalkboard XOR Game](#p0810) (Array, Bit Manipulation, Math)
- [957. Prison Cells After N Days](#p0957) (Array, Bit Manipulation, Math)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Bit Manipulation, Math)

---

## <a id="p0479"></a>479. Largest Palindrome Product

**Độ khó:** Khó · **Tag:** Math, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-palindrome-product/) · [Lời giải 4 ngôn ngữ](../../hard/0479-largest-palindrome-product/)

### Bài toán hỏi gì

Trong mọi tích của hai số có đúng `n` chữ số (1 ≤ n ≤ 8), tìm tích lớn nhất là số đối xứng (palindrome), rồi trả về nó chia lấy dư cho 1337.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(a, b)` có n chữ số. Với n = 8 có khoảng 10¹⁶ cặp. Không thể.
- **Đảo chiều tìm kiếm:** thay vì sinh tích rồi kiểm tra đối xứng, hãy **sinh số đối xứng từ lớn xuống nhỏ** rồi kiểm tra nó có phân tích được thành hai thừa số n chữ số không. Số đầu tiên đạt chính là đáp án.
- Với n ≥ 2, đáp án có `2n` chữ số, nên mỗi số đối xứng được xác định bởi **nửa trái**: đặt `B = 10ⁿ`, `left = B − z` với `z = 1, 2, ...`, `right = đảo ngược(left)`, số đối xứng là `P = left · B + right`. Thứ tự `z` tăng chính là thứ tự `P` giảm. (Riêng n = 1 đáp án là 9 = 3 × 3, chỉ có 1 chữ số.)
- **Kiểm tra phân tích nhanh:** chia thử mọi ước vẫn chậm (khoảng 2.5 · 10⁷ phép chia với n = 8). Hãy viết hai thừa số dưới dạng `B − x` và `B − y` với `x, y ≥ 1`, rồi khai triển:
  `(B − x)(B − y) = B² − (x + y)·B + x·y`, còn `P = B² − z·B + right`.
- So sánh hai vế: `x + y = z + k` và `x · y = right + k·B`, trong đó `k ≥ 0` là phần **nhớ** khi `x·y` tràn sang nửa trên. Với mỗi `k`, `x` và `y` là nghiệm của phương trình bậc hai `u² − (z + k)u + (right + k·B) = 0`. Chúng là số nguyên khi **biệt thức** `(z + k)² − 4(right + k·B)` là số chính phương.
- Biệt thức **giảm dần** khi `k` tăng (mỗi bước bình phương tăng ít hơn `4B` còn ta trừ đi `4B`), nên chỉ cần thử `k` tới khi biệt thức âm: thường chỉ một vài giá trị. Với n = 8 chỉ cần khoảng 10⁴ số đối xứng, chạy tức thì.

### Kiến thức cần có trước

- Đảo ngược chữ số của một số, như ở [7. Reverse Integer](#p0007) và [9. Palindrome Number](#p0009).
- Công thức nghiệm và biệt thức của phương trình bậc hai, kiểm tra số chính phương bằng căn bậc hai nguyên.
- Tính chia dư từng phần: `(a·b + c) mod m = ((a mod m)(b mod m) + c) mod m`.

### Ý tưởng và sơ đồ

Luồng tìm kiếm:

```mermaid
flowchart TD
    Z["z = 1, 2, 3, ..."] --> P["left = B − z, right = đảo(left)<br/>P = left · B + right"]
    P --> K["k = 0, 1, 2, ..."]
    K --> D{"disc = (z + k)² − 4(right + k·B)<br/>disc ≥ 0?"}
    D -- "Không" --> Z
    D -- "Có" --> SQ{"disc là số chính phương r²<br/>và hai thừa số đủ n chữ số?"}
    SQ -- "Có" --> R(["Trả về P mod 1337"])
    SQ -- "Không" --> K2["k += 1"] --> D
```

Ví dụ n = 2, `B = 100`. Đáp án 9009 = 99 × 91:

```mermaid
flowchart LR
    A["z = 1: P = 9999<br/>disc âm"] --> B["z = 2..9: P = 9889 ... 9119<br/>không phân tích được"]
    B --> C["z = 10: left = 90, right = 9<br/>P = 9009"]
    C --> D["k = 0: disc = 10² − 4·9 = 64 = 8²"]
    D --> E["x = (10 − 8)/2 = 1, y = 9<br/>thừa số 99 và 91"]
    E --> F(["9009 mod 1337 = 987"])
```

### Các bước giải

1. Nếu `n == 1` trả về 9.
2. Với `z = 1, 2, ...`: `left = B − z`, `right = đảo(left)`.
3. Với `k = 0, 1, ...` khi `disc = (z + k)² − 4(right + k·B) ≥ 0`: nếu `disc = r²` thì `x = (z + k − r)/2`, `y = (z + k + r)/2`; nếu `x ≥ 1` và `B − y` còn đủ n chữ số thì trả về kết quả.
4. Tính dư bằng `(left mod 1337 · (B mod 1337) + right) mod 1337` để không cần số 16 chữ số.

### Độ phức tạp

- **Thời gian:** O(Z · (n + K)), với Z là số số đối xứng phải thử (khoảng 10⁴ khi n = 8) và K là số giá trị `k` ít ỏi cho mỗi số.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đảo chiều tìm kiếm:** sinh ứng viên của đáp án theo thứ tự tốt nhất trước, thay vì sinh dữ liệu đầu vào.
- Viết lại điều kiện bằng đại số (đặt `B − x`, khai triển, so sánh hệ số) có thể biến một vòng lặp chia thử thành một phép kiểm tra O(1).
- Chú ý **tràn số**: số đối xứng 16 chữ số vượt quá độ chính xác của `number` trong JS (2⁵³); lời giải giữ mọi giá trị trung gian nhỏ và tính dư từng phần.
- Đừng quên ca đặc biệt n = 1, nơi đáp án không có 2n chữ số.

### Bài nâng cao gợi ý

- [9. Palindrome Number](#p0009): kiểm tra số đối xứng mà không đổi sang chuỗi, luyện đảo chữ số.
- [564. Find the Closest Palindrome](#p0564): sinh số đối xứng từ nửa trái và xét các ứng viên lân cận.
- [866. Prime Palindrome](#p0866): sinh số đối xứng theo thứ tự tăng rồi kiểm tra nguyên tố.
- [906. Super Palindromes](#p0906): sinh số đối xứng làm căn, rồi kiểm tra bình phương cũng đối xứng.

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Enumeration, Math)
- [829. Consecutive Numbers Sum](#p0829) (Enumeration, Math)
- [869. Reordered Power of 2](#p0869) (Enumeration, Math)
- [906. Super Palindromes](#p0906) (Enumeration, Math)
- [970. Powerful Integers](#p0970) (Enumeration, Math)
- [1862. Sum of Floored Pairs](18-mang-cong-don-va-cay-fenwick.md#p1862) (Enumeration, Math)

---

## <a id="p0492"></a>492. Construct the Rectangle

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-the-rectangle/) · [Lời giải 4 ngôn ngữ](../../easy/0492-construct-the-rectangle/)

### Bài toán hỏi gì

Cho diện tích của một hình chữ nhật, tìm chiều dài `L` và chiều rộng `W` nguyên sao cho `L · W` bằng diện tích, `L ≥ W`, và hai cạnh chênh nhau ít nhất. Trả về `[L, W]`.

### Cách nghĩ

- **Ngây thơ:** thử mọi `W` từ 1 tới diện tích, giữ cặp có hiệu nhỏ nhất. Mất O(diện tích).
- **Nhận xét 1:** vì `W ≤ L` và `W · L = area` nên `W² ≤ area`, tức `W ≤ √area`. Không cần thử `W` lớn hơn căn bậc hai.
- **Nhận xét 2:** với `W ≤ √area`, khi `W` tăng thì `L = area / W` giảm, nên hiệu `L - W` giảm. Vậy cặp tốt nhất ứng với **ước lớn nhất không vượt quá √area**.
- Do đó đi **từ √area xuống**: ước đầu tiên gặp được chính là đáp án, dừng ngay. `W = 1` luôn là ước, nên vòng lặp chắc chắn kết thúc.

### Kiến thức cần có trước

- Ước số và phép chia lấy dư.
- Căn bậc hai nguyên (xem [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069)).

### Ý tưởng và sơ đồ

Với `area = 122122`, `√122122 ≈ 349.5`:

```mermaid
flowchart TD
    A["w = 349"] --> Q{"122122 % w == 0?"}
    Q -- "Không" --> D["w -= 1"] --> Q
    Q -- "Có, tại w = 286" --> R(["Trả về [122122 / 286, 286] = [427, 286]"])
```

### Các bước giải

1. `w = floor(√area)`.
2. Khi `area % w != 0`, giảm `w` đi 1.
3. Trả về `[area / w, w]`.

### Độ phức tạp

- **Thời gian:** O(√area) trường hợp xấu nhất (diện tích là số nguyên tố, phải lùi về 1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Các ước của một số đi theo **cặp đối xứng quanh căn bậc hai**: chỉ cần xét một nửa.
- Khi đáp án tốt nhất nằm ở một đầu của miền tìm kiếm, hãy **duyệt từ đầu đó** để dừng ở nghiệm đầu tiên.
- Dùng căn bậc hai nguyên (`math.isqrt` trong Python) để tránh sai số số thực với số lớn.

### Bài nâng cao gợi ý

- [367. Valid Perfect Square](#p0367): kiểm tra số chính phương bằng chặt nhị phân, cùng chủ đề căn bậc hai.
- [204. Count Primes](#p0204): cũng dựa trên việc chỉ xét tới căn bậc hai khi tìm ước.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p0504"></a>504. Base 7

**Độ khó:** Dễ · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/base-7/) · [Lời giải 4 ngôn ngữ](../../easy/0504-base-7/)

### Bài toán hỏi gì

Viết một số nguyên (có thể âm hoặc bằng 0) dưới dạng chuỗi trong **hệ cơ số 7**.

### Cách nghĩ

- Một số trong hệ cơ số `b` là tổng `d_k·b^k + ... + d_1·b + d_0`. Chia cho `b`, **phần dư** chính là chữ số cuối `d_0`, còn **thương** là con số có các chữ số còn lại.
- Vậy cứ lặp "lấy dư, chia nguyên" là bóc được từng chữ số **từ phải sang trái**; cuối cùng đảo ngược lại.
- Hai trường hợp cần nghĩ riêng:
  - **Số âm:** đổi giá trị tuyệt đối rồi thêm dấu `-`. Đừng lấy dư trực tiếp trên số âm, vì mỗi ngôn ngữ xử lý dấu của phép `%` khác nhau (Python cho dư dương, JS/C# cho dư âm).
  - **Số 0:** vòng lặp không chạy lần nào, phải trả về `"0"` ngay.

### Kiến thức cần có trước

- Phép chia nguyên và chia lấy dư.
- Biểu diễn số theo cơ số (thập phân, nhị phân).

### Ý tưởng và sơ đồ

Đổi 100 sang hệ 7:

```mermaid
flowchart LR
    A["100 chia 7<br/>thương 14, dư 2"] --> B["14 chia 7<br/>thương 2, dư 0"]
    B --> C["2 chia 7<br/>thương 0, dư 2"]
    C --> R(["đọc ngược các số dư<br/>'202'"])
```

Kiểm tra: 2·49 + 0·7 + 2 = 100.

```mermaid
flowchart TD
    S["num"] --> Z{"num == 0?"}
    Z -- "Có" --> R0(["trả về '0'"])
    Z -- "Không" --> ABS["n = |num|"] --> L{"n > 0?"}
    L -- "Có" --> D["ghi n % 7<br/>n = n / 7"] --> L
    L -- "Không" --> REV["đảo ngược chữ số"] --> SG{"num < 0?"}
    SG -- "Có" --> NEG(["thêm '-' phía trước"])
    SG -- "Không" --> POS(["trả về chuỗi"])
```

### Các bước giải

1. Nếu `num == 0`, trả về `"0"`.
2. Đặt `n = |num|`. Trong khi `n > 0`: ghi lại `n % 7`, rồi `n = n / 7` (chia nguyên).
3. Đảo ngược dãy chữ số; nếu `num < 0` thì thêm `-` vào đầu.

### Độ phức tạp

- **Thời gian:** O(log₇ |num|), mỗi vòng bóc một chữ số.
- **Bộ nhớ:** O(log₇ |num|) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Mẫu **đổi cơ số** chung cho mọi `b`: lấy dư để có chữ số cuối, chia để bỏ chữ số đó.
- Tách dấu ra xử lý riêng; đừng phụ thuộc vào cách ngôn ngữ chia số âm.
- Trường hợp 0 luôn cần kiểm tra riêng trong các vòng lặp "trong khi n > 0".
- Trong C#, `Math.Abs(int.MinValue)` gây tràn; ép sang `long` trước là thói quen tốt dù đề bài này giới hạn nhỏ.

### Bài nâng cao gợi ý

- [168. Excel Sheet Column Title](#p0168): đổi sang "cơ số 26" không có chữ số 0, cần chỉnh lệch một đơn vị.
- [405. Convert a Number to Hexadecimal](#p0405): cơ số 16 với số âm biểu diễn bù hai.
- [171. Excel Sheet Column Number](#p0171): chiều ngược lại, đọc chuỗi kiểu cơ số 26 thành số.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Math, String)
- [168. Excel Sheet Column Title](#p0168) (Math, String)

---

## <a id="p0507"></a>507. Perfect Number

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/perfect-number/) · [Lời giải 4 ngôn ngữ](../../easy/0507-perfect-number/)

### Bài toán hỏi gì

Kiểm tra một số nguyên dương có phải **số hoàn hảo** không, tức là bằng tổng các ước dương của nó (không tính chính nó). Ví dụ 28 = 1 + 2 + 4 + 7 + 14.

### Cách nghĩ

- **Ngây thơ:** thử mọi số từ 1 đến `num - 1`. Với `num` tới 10^8, đó là 10^8 phép chia: quá chậm.
- **Quan sát then chốt:** ước số đi **theo cặp**. Nếu `d` chia hết `num` thì `num / d` cũng vậy, và trong mỗi cặp luôn có một số `<= √num`. Vậy chỉ cần thử `d` đến `√num`, mỗi lần tìm được ước thì cộng **cả hai** số của cặp.
- Ba chi tiết dễ sai:
  - Số chính phương: khi `d · d == num`, hai số của cặp trùng nhau, chỉ cộng một lần.
  - Không cộng `num` vào tổng: nên bắt đầu tổng bằng 1 (ước của mọi số) và thử `d` từ 2, khi đó số đối ứng `num / d` luôn nhỏ hơn `num`.
  - `num = 1`: không có ước thật sự nào, tổng là 0, không hoàn hảo. Xử lý riêng.

### Kiến thức cần có trước

- Phép chia lấy dư để kiểm tra chia hết.
- Tính chất cặp ước số quanh căn bậc hai (cùng ý với kiểm tra số nguyên tố).

### Ý tưởng và sơ đồ

Các cặp ước của 28, chỉ cần dò `d` đến 5 (vì 5·5 = 25 ≤ 28 < 36):

```mermaid
flowchart LR
    S["tổng = 1"] --> A["d=2: chia hết<br/>cộng 2 và 14<br/>tổng = 17"]
    A --> B["d=3: không chia hết"]
    B --> C["d=4: chia hết<br/>cộng 4 và 7<br/>tổng = 28"]
    C --> D["d=5: không chia hết"]
    D --> R(["d=6: 36 > 28, dừng<br/>28 == 28: hoàn hảo"])
```

```mermaid
flowchart TD
    N["num"] --> O{"num <= 1?"}
    O -- "Có" --> F(["false"])
    O -- "Không" --> L{"d·d <= num?"}
    L -- "Không" --> CMP(["trả về tổng == num"])
    L -- "Có" --> DV{"num % d == 0?"}
    DV -- "Không" --> INC["d = d + 1"] --> L
    DV -- "Có" --> ADD["cộng d<br/>nếu d·d != num thì cộng num/d"] --> INC
```

### Các bước giải

1. Nếu `num <= 1`, trả về false.
2. `total = 1`; với `d = 2, 3, ...` trong khi `d · d <= num`: nếu `d` chia hết `num` thì cộng `d`, và cộng thêm `num / d` nếu khác `d`.
3. Trả về `total == num`.

### Độ phức tạp

- **Thời gian:** O(√num), khoảng 10^4 vòng cho `num = 10^8`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **duyệt ước đến căn bậc hai** và cộng theo cặp: dùng cho đếm ước, tổng ước, kiểm tra nguyên tố.
- Dùng điều kiện `d * d <= num` thay vì tính `sqrt` để tránh sai số số thực; trong C# dùng `long` để `d * d` không tràn.
- Luôn nghĩ đến trường hợp số chính phương (cặp trùng) và số 1.
- Mẹo thực tế: dưới 10^8 chỉ có năm số hoàn hảo (6, 28, 496, 8128, 33550336), nên tra bảng cũng được, nhưng cách duyệt ước mới là kỹ năng cần học.

### Bài nâng cao gợi ý

- [204. Count Primes](#p0204): từ kiểm tra một số sang sàng cho cả dãy số.
- [1390. Four Divisors](#p1390): duyệt ước theo cặp, đếm và cộng cùng lúc.
- [367. Valid Perfect Square](#p0367): cũng xoay quanh căn bậc hai nhưng giải bằng tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p0509"></a>509. Fibonacci Number

**Độ khó:** Dễ · **Tag:** Math, Dynamic Programming, Recursion, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/fibonacci-number/) · [Lời giải 4 ngôn ngữ](../../easy/0509-fibonacci-number/)

### Bài toán hỏi gì

Tính số Fibonacci thứ `n`, với F(0) = 0, F(1) = 1 và mỗi số sau bằng tổng hai số liền trước.

### Cách nghĩ

- **Ngây thơ:** viết đúng định nghĩa `F(n) = F(n-1) + F(n-2)` bằng đệ quy. Đúng, nhưng cây đệ quy **lặp lại** cùng một bài toán con rất nhiều lần: F(n-2) được tính hai lần, F(n-3) ba lần... tổng số lời gọi tăng theo hàm mũ (khoảng 1.6^n).
- **Câu hỏi mở khóa:** *ta thực sự cần bao nhiêu thông tin để đi tiếp?* Mỗi số chỉ phụ thuộc vào **hai số ngay trước**. Vậy:
  1. Ghi nhớ kết quả (memoization) để mỗi F(i) chỉ tính một lần: O(n).
  2. Tốt hơn nữa, tính **từ dưới lên** và chỉ giữ hai biến lăn: O(n) thời gian, O(1) bộ nhớ.
- Đây là bài nhập môn kinh điển của **quy hoạch động**: bài toán con chồng chéo + công thức truy hồi + chọn thứ tự tính hợp lý.

### Kiến thức cần có trước

- Đệ quy và cây lời gọi đệ quy.
- Khái niệm bài toán con chồng chéo (overlapping subproblems).

### Ý tưởng và sơ đồ

Cây đệ quy của F(4) cho thấy sự lặp lại (F(2) xuất hiện hai lần, F(1) ba lần):

```mermaid
flowchart TD
    F4["F(4)"] --> F3["F(3)"]
    F4 --> F2a["F(2)"]
    F3 --> F2b["F(2)"]
    F3 --> F1a["F(1)"]
    F2a --> F1b["F(1)"]
    F2a --> F0a["F(0)"]
    F2b --> F1c["F(1)"]
    F2b --> F0b["F(0)"]
```

Từ dưới lên với cặp `(a, b) = (F(i), F(i+1))`, mỗi bước chuyển thành `(b, a + b)`:

```mermaid
flowchart LR
    S0["(0, 1)"] --> S1["(1, 1)"] --> S2["(1, 2)"] --> S3["(2, 3)"] --> S4["(3, 5)"]
    S4 --> R(["sau 4 bước: a = F(4) = 3"])
```

### Các bước giải

1. Đặt `a = 0`, `b = 1`.
2. Lặp `n` lần: `(a, b) = (b, a + b)`.
3. Trả về `a`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- Nhận diện DP: công thức truy hồi + bài toán con lặp lại. Đệ quy thuần là điểm khởi đầu tốt để **tìm** công thức, không phải để **chạy**.
- Ba mức tối ưu: đệ quy (mũ) → ghi nhớ (O(n) thời gian, O(n) bộ nhớ) → từ dưới lên với biến lăn (O(1) bộ nhớ).
- Khi trạng thái chỉ phụ thuộc `k` trạng thái trước, chỉ cần giữ `k` biến.
- Với `n` rất lớn, có cách O(log n) bằng lũy thừa ma trận hoặc "fast doubling"; khi đó cũng phải lo tràn số (thường đề sẽ yêu cầu lấy dư).

### Bài nâng cao gợi ý

- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070): cùng công thức Fibonacci, khoác "áo" đếm số cách leo cầu thang.
- [1137. N-th Tribonacci Number](10-quy-hoach-dong.md#p1137): phụ thuộc ba số trước, giữ ba biến lăn.
- [746. Min Cost Climbing Stairs](10-quy-hoach-dong.md#p0746): truy hồi hai bước trước nhưng lấy min thay vì cộng.
- [198. House Robber](10-quy-hoach-dong.md#p0198): truy hồi hai trạng thái trước với lựa chọn lấy hoặc bỏ.

### Bài liên quan (cùng tag)

- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math, Memoization, Recursion)
- [1611. Minimum One Bit Operations to Make Integers Zero](#p1611) (Dynamic Programming, Math, Memoization, Recursion)
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070) (Dynamic Programming, Math, Memoization)
- [233. Number of Digit One](#p0233) (Dynamic Programming, Math, Recursion)
- [464. Can I Win](10-quy-hoach-dong.md#p0464) (Dynamic Programming, Math, Memoization)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Dynamic Programming, Math, Recursion)

---

## <a id="p0539"></a>539. Minimum Time Difference

**Độ khó:** Trung bình · **Tag:** Array, Math, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-difference/) · [Lời giải 4 ngôn ngữ](../../medium/0539-minimum-time-difference/)

### Bài toán hỏi gì

Cho danh sách các thời điểm dạng `"HH:MM"` trên đồng hồ 24 giờ, tìm khoảng cách nhỏ nhất (tính bằng phút) giữa hai thời điểm bất kỳ. Đồng hồ quay vòng, nên `23:59` và `00:00` chỉ cách nhau 1 phút.

### Cách nghĩ

- **Ngây thơ:** so mọi cặp, mỗi cặp lấy `min(|x - y|, 1440 - |x - y|)`: O(n²).
- **Đổi đơn vị trước:** đổi mỗi thời điểm sang "số phút từ nửa đêm", một số trong `[0, 1440)`. Bài toán chuỗi trở thành bài toán số.
- **Nhận xét then chốt:** trên một dãy đã sắp xếp, cặp gần nhau nhất luôn là **hai phần tử kề nhau**. Vì đồng hồ là vòng tròn, chỉ có thêm đúng **một** ứng viên nữa: khoảng vòng qua nửa đêm, từ thời điểm lớn nhất về thời điểm nhỏ nhất, bằng `nhỏ nhất + 1440 - lớn nhất`.
- **Tận dụng miền giá trị nhỏ:** chỉ có 1440 phút khả dĩ, nên thay vì sắp xếp O(n log n), đánh dấu từng phút vào một mảng 1440 ô rồi quét theo thứ tự (giống sắp xếp đếm).
- **Hai lối tắt:** gặp một phút bị đánh dấu hai lần thì đáp án là 0. Có hơn 1440 thời điểm thì chắc chắn có trùng (nguyên lý chuồng bồ câu), trả 0 ngay.

### Kiến thức cần có trước

- Đổi `"HH:MM"` sang phút: `HH * 60 + MM`.
- Sắp xếp, và ý tưởng sắp xếp đếm (counting sort) khi miền giá trị nhỏ.
- Khoảng cách trên vòng tròn (số học modulo).

### Ý tưởng và sơ đồ

Ví dụ `["05:31", "22:08", "00:35"]` đổi ra phút là 331, 1328, 35. Đặt lên vòng 1440 phút theo thứ tự:

```mermaid
flowchart LR
    A["35<br/>(00:35)"] -- "296" --> B["331<br/>(05:31)"]
    B -- "997" --> C["1328<br/>(22:08)"]
    C -- "vòng qua nửa đêm<br/>35 + 1440 - 1328 = 147" --> A
```

Đáp án là 147, đến từ cạnh vòng qua nửa đêm, chứ không phải từ hai phần tử kề nhau thông thường. Quên cạnh này là lỗi phổ biến nhất.

Quy trình quét mảng đánh dấu:

```mermaid
flowchart TD
    S["Đánh dấu từng phút<br/>trùng → trả 0"] --> L["Quét m = 0 .. 1439"]
    L --> Q{"Phút m được đánh dấu?"}
    Q -- "Không" --> L
    Q -- "Có" --> F{"Đã có prev?"}
    F -- "Chưa" --> FIRST["first = m"]
    F -- "Rồi" --> U["best = min(best, m - prev)"]
    FIRST --> P["prev = m"]
    U --> P
    P --> L
    L -- "hết vòng" --> W(["Trả min(best, first + 1440 - prev)"])
```

### Các bước giải

1. Nếu có hơn 1440 thời điểm, trả về 0.
2. Đổi từng thời điểm sang phút và đánh dấu; nếu đã đánh dấu rồi, trả về 0.
3. Quét các phút từ 0 đến 1439, nhớ phút đầu tiên `first` và phút trước đó `prev`, cập nhật `best = min(best, m - prev)`.
4. Trả về `min(best, first + 1440 - prev)`.

### Độ phức tạp

- **Thời gian:** O(n + 1440) = O(n).
- **Bộ nhớ:** O(1440) = O(1).

### Sau bài này bạn nên biết

- "Khoảng cách nhỏ nhất giữa hai phần tử" → sắp xếp rồi chỉ xét **các cặp kề nhau**.
- Dữ liệu **vòng tròn** (giờ, góc, chỉ số modulo) luôn có thêm một cặp kề: phần tử cuối với phần tử đầu.
- Miền giá trị nhỏ và cố định → mảng đánh dấu thay cho sắp xếp so sánh.
- Nguyên lý chuồng bồ câu cho phép kết luận sớm khi số phần tử vượt số giá trị khả dĩ.

### Bài nâng cao gợi ý

- [164. Maximum Gap](17-sap-xep-heap-chia-de-tri.md#p0164): khoảng cách lớn nhất giữa hai phần tử kề nhau sau sắp xếp, dùng ý tưởng chia ngăn (bucket).
- [1200. Minimum Absolute Difference](17-sap-xep-heap-chia-de-tri.md#p1200): cùng nhận xét "chỉ cặp kề nhau", nhưng liệt kê mọi cặp đạt giá trị nhỏ nhất.
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220): tìm cặp gần nhau về giá trị trong một cửa sổ chỉ số, dùng ngăn.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Array, Sorting, String)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Math, Sorting)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Sorting, String)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Math, Sorting)
- [462. Minimum Moves to Equal Array Elements II](#p0462) (Array, Math, Sorting)

---

## <a id="p0553"></a>553. Optimal Division

**Độ khó:** Trung bình · **Tag:** Array, Math, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/optimal-division/) · [Lời giải 4 ngôn ngữ](../../medium/0553-optimal-division/)

### Bài toán hỏi gì

Cho một dãy số nguyên dương, giữa các số đặt sẵn dấu chia `/` theo thứ tự trái sang phải. Hãy thêm dấu ngoặc để giá trị biểu thức lớn nhất và trả về biểu thức đó dưới dạng chuỗi, không có ngoặc thừa.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt ngoặc. Số cách đặt ngoặc tăng theo số Catalan, quá nhiều. Có thể dùng quy hoạch động theo đoạn (mỗi đoạn `[i, j]` lưu giá trị lớn nhất và nhỏ nhất), mất O(n³). Cách này đúng nhưng **thừa**.
- **Câu hỏi then chốt:** dù đặt ngoặc thế nào, số nào **chắc chắn** ở tử, số nào **chắc chắn** ở mẫu?
  - Số đầu tiên luôn ở tử: không có gì đứng trước để chia nó.
  - Số thứ hai luôn ở mẫu: nó luôn là số chia (trực tiếp hoặc là số đầu của một nhóm nằm sau dấu `/`).
  - Các số còn lại có thể lên tử hoặc xuống mẫu tùy cách đặt ngoặc.
- Vì mọi số đều dương và không nhỏ hơn 1, đưa thêm số lên tử không bao giờ làm giá trị giảm. Vậy tốt nhất là đưa **tất cả** các số từ thứ ba trở đi lên tử.
- Biểu thức `a/(b/c/d)` làm đúng điều đó: `b/c/d = b/(c·d)`, nên `a/(b/(c·d)) = a·c·d/b`. Đây là cận trên, không cách nào vượt qua được.
- Bài học: trước khi lao vào DP, hãy tìm **bất biến** của bài toán. Đôi khi một quan sát toán học xóa sạch phần tìm kiếm.

### Kiến thức cần có trước

- Tính chất phép chia: `a/(b/c) = a·c/b`, và chia liên tiếp `b/c/d = b/(c·d)`.
- Xử lý chuỗi cơ bản: nối các phần tử bằng dấu phân cách (`join`).

### Ý tưởng và sơ đồ

Với `[1000, 100, 10, 2]`, đặt ngoặc bao toàn bộ phần sau số đầu:

```mermaid
flowchart LR
    E["1000/(100/10/2)"] --> F["= 1000 / (100/20)"]
    F --> G["= 1000 / 5"]
    G --> R(["= 200"])
```

Phân loại vị trí các số dưới mọi cách đặt ngoặc:

```mermaid
flowchart TD
    P["Dãy a, b, c, d, ..."] --> A1["a: luôn ở tử"]
    P --> B1["b: luôn ở mẫu"]
    P --> C1["c, d, ...: tùy ngoặc"]
    C1 --> Q{"Muốn giá trị lớn nhất?"}
    Q -- "Đưa hết lên tử" --> R["a/(b/c/d/...)<br/>= a·c·d·.../b"]
```

Lưu ý hai trường hợp nhỏ: một số thì trả về chính nó; hai số thì `a/b`, đặt ngoặc `a/(b)` là thừa.

### Các bước giải

1. Nếu dãy có 1 phần tử, trả về chuỗi của nó.
2. Nếu có 2 phần tử, trả về `"a/b"`.
3. Ngược lại, trả về `nums[0] + "/(" + (nums[1..] nối bằng "/") + ")"`.

### Độ phức tạp

- **Thời gian:** O(n) để dựng chuỗi.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Bài gắn nhãn "Dynamic Programming" không có nghĩa bắt buộc phải dùng DP. Hãy hỏi: **phần nào của lời giải là cố định bất kể lựa chọn?**
- Kỹ thuật **chặn trên rồi chỉ ra cấu hình đạt chặn**: chứng minh không thể tốt hơn X, sau đó dựng một đáp án bằng X.
- Cẩn thận với yêu cầu định dạng đầu ra (không ngoặc thừa); trường hợp biên 1 và 2 phần tử dễ sai nhất.

### Bài nâng cao gợi ý

- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241): liệt kê mọi kết quả khi đặt ngoặc; ở đó thật sự cần chia để trị.
- [312. Burst Balloons](10-quy-hoach-dong.md#p0312): quy hoạch động theo đoạn kinh điển, cách tiếp cận "tổng quát" mà bài này né được.
- [1039. Minimum Score Triangulation of Polygon](10-quy-hoach-dong.md#p1039): thêm một bài DP theo đoạn để luyện dạng chọn điểm chia.

### Bài liên quan (cùng tag)

- [313. Super Ugly Number](17-sap-xep-heap-chia-de-tri.md#p0313) (Array, Dynamic Programming, Math)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Dynamic Programming, Math)
- [396. Rotate Function](#p0396) (Array, Dynamic Programming, Math)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Array, Dynamic Programming, Math)
- [805. Split Array With Same Average](#p0805) (Array, Dynamic Programming, Math)
- [877. Stone Game](10-quy-hoach-dong.md#p0877) (Array, Dynamic Programming, Math)

---

## <a id="p0556"></a>556. Next Greater Element III

**Độ khó:** Trung bình · **Tag:** Math, Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/next-greater-element-iii/) · [Lời giải 4 ngôn ngữ](../../medium/0556-next-greater-element-iii/)

### Bài toán hỏi gì

Cho số nguyên dương `n`, sắp xếp lại các chữ số của nó để được số **nhỏ nhất nhưng lớn hơn hẳn** `n`. Nếu không có số như vậy, hoặc số đó vượt quá giới hạn số nguyên có dấu 32 bit, trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị chữ số (tối đa 10! ≈ 3,6 triệu), lọc các số lớn hơn `n` và lấy nhỏ nhất. Chạy được nhưng lãng phí, và bỏ qua cấu trúc của bài.
- **Câu hỏi then chốt:** muốn số tăng **ít nhất có thể**, nên thay đổi ở đâu? Thay đổi ở hàng càng **bên phải** thì giá trị thay đổi càng nhỏ. Vậy ta tìm vị trí phải nhất còn có thể "nâng" được.
- Nhìn từ phải sang trái: nếu các chữ số **không tăng** khi đọc từ trái sang phải (ví dụ đuôi `...7 4 1`), đuôi đó đã là cách sắp xếp lớn nhất của chính nó, không nâng được. Điểm nâng đầu tiên là vị trí `i` với `d[i] < d[i+1]`.
- Tại `i`, thay `d[i]` bằng chữ số **nhỏ nhất mà vẫn lớn hơn** nó lấy từ đuôi. Sau khi đổi, đuôi phải nhỏ nhất có thể, tức là sắp tăng dần. Đuôi vốn đang giảm dần (và vẫn giảm dần sau khi đổi chỗ), nên chỉ cần **đảo ngược**.
- Đây chính là thuật toán **hoán vị kế tiếp** ([31. Next Permutation](02-hai-con-tro.md#p0031)) áp dụng trên chuỗi chữ số. Phần còn lại chỉ là kiểm tra tràn số.

### Kiến thức cần có trước

- Thuật toán hoán vị kế tiếp ([31. Next Permutation](02-hai-con-tro.md#p0031)).
- Chuyển số ↔ chuỗi chữ số.
- Giới hạn số nguyên 32 bit: 2^31 - 1 = 2147483647.

### Ý tưởng và sơ đồ

Ví dụ `n = 230241`:

```mermaid
flowchart TD
    A["Chữ số: 2 3 0 2 4 1"] --> B["Từ phải: 4 ≥ 1 đi tiếp; 2 < 4 dừng<br/>i = 3 (chữ số 2)"]
    B --> C["Đuôi: 4 1<br/>chữ số nhỏ nhất lớn hơn 2 là 4"]
    C --> D["Đổi chỗ: 2 3 0 4 2 1"]
    D --> E["Đảo đuôi 2 1 thành 1 2:<br/>2 3 0 4 1 2"]
    E --> R(["230412"])
```

Quy trình tổng quát và hai lối ra `-1`:

```mermaid
flowchart TD
    S["Tìm i lớn nhất với d[i] < d[i+1]"] --> Q1{"Có i?"}
    Q1 -- "Không: chữ số giảm dần" --> N1(["-1"])
    Q1 -- "Có" --> SW["Tìm j phải nhất với d[j] > d[i]<br/>đổi chỗ d[i], d[j]<br/>đảo ngược d[i+1..]"]
    SW --> Q2{"Kết quả ≤ 2147483647?"}
    Q2 -- "Không" --> N2(["-1"])
    Q2 -- "Có" --> OK(["Trả về kết quả"])
```

Vì sao lấy `j` **phải nhất**? Đuôi giảm dần, nên chữ số lớn hơn `d[i]` nằm phải nhất cũng là chữ số lớn hơn `d[i]` **nhỏ nhất**. Đổi chỗ với nó giữ được tính giảm dần của đuôi, nên bước đảo ngược vẫn đúng, kể cả khi có chữ số trùng.

### Các bước giải

1. Đổi `n` thành mảng chữ số `d`.
2. Tìm `i` lớn nhất sao cho `d[i] < d[i+1]`; nếu không có, trả về `-1`.
3. Tìm `j` lớn nhất sao cho `d[j] > d[i]`, đổi chỗ `d[i]` và `d[j]`.
4. Đảo ngược đoạn `d[i+1..]`.
5. Ghép lại thành số (C# dùng `long` để không tràn khi parse); nếu lớn hơn 2^31 - 1 trả về `-1`, ngược lại trả về số đó.

### Độ phức tạp

- **Thời gian:** O(k) với k là số chữ số (tối đa 10).
- **Bộ nhớ:** O(k) cho mảng chữ số.

### Sau bài này bạn nên biết

- Mẫu **hoán vị kế tiếp** xuất hiện trong nhiều vỏ bọc: số, chuỗi, mảng. Nhận ra nó là thắng nửa bài.
- Tư duy "thay đổi càng về phải càng nhỏ" là chìa khóa của mọi bài tìm phần tử kế tiếp theo thứ tự từ điển.
- **Cạm bẫy tràn số:** `n` vừa với `int` nhưng kết quả có thể không (ví dụ `1999999999` không có đáp án, `2147483486` có hoán vị kế tiếp `2147483648` vượt giới hạn). Parse bằng kiểu rộng hơn rồi mới so sánh.

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): thuật toán gốc trên mảng, nên làm trước bài này.
- [60. Permutation Sequence](#p0060): tìm hoán vị thứ k trực tiếp, không cần đi từng bước kế tiếp.
- [496. Next Greater Element I](07-ngan-xep.md#p0496): cùng tên "phần tử lớn hơn kế tiếp" nhưng là mẫu ngăn xếp đơn điệu, một ý tưởng khác hẳn.
- [564. Find the Closest Palindrome](#p0564): một bài khác thao tác trên chữ số của số lớn, cần cẩn thận tràn số.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)

---

## <a id="p0561"></a>561. Array Partition

**Độ khó:** Dễ · **Tag:** Array, Greedy, Sorting, Counting Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/array-partition/) · [Lời giải 4 ngôn ngữ](../../easy/0561-array-partition/)

### Bài toán hỏi gì

Cho một mảng có số phần tử chẵn. Ghép tất cả thành từng cặp sao cho tổng các **giá trị nhỏ hơn** trong mỗi cặp là lớn nhất, và trả về tổng đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách ghép cặp. Số cách ghép tăng theo giai thừa, không khả thi.
- **Câu hỏi then chốt:** phần tử **nhỏ nhất** của cả mảng sẽ ra sao? Dù ghép với ai, nó cũng là giá trị nhỏ hơn trong cặp, nên nó **luôn được tính**. Còn bạn cặp của nó thì **không bao giờ được tính**.
- Để mất ít nhất, bạn cặp của phần tử nhỏ nhất nên là phần tử **nhỏ thứ hai**: "hy sinh" một số nhỏ thay vì một số lớn.
- Bỏ cặp đó ra, lập luận lặp lại y hệt với phần còn lại. Kết luận: sắp xếp rồi ghép **hai phần tử liền nhau**; các giá trị được tính là những phần tử ở chỉ số chẵn.
- Đây là một lập luận **tham lam** kiểu "đổi chỗ" (exchange argument): mọi cách ghép khác đều có thể đổi về cách này mà tổng không giảm.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Ý tưởng tham lam và lập luận đổi chỗ để chứng minh tham lam đúng.

### Ý tưởng và sơ đồ

Với `[6, 2, 6, 5, 1, 2]`:

```mermaid
flowchart LR
    A["Sắp xếp:<br/>1 2 2 5 6 6"] --> B["Ghép liền nhau:<br/>(1,2) (2,5) (6,6)"]
    B --> C["Lấy phần nhỏ:<br/>1 + 2 + 6"]
    C --> R(["9"])
```

So sánh với một cách ghép tệ hơn: `(1,6) (2,6) (2,5)` cho `1 + 2 + 2 = 5`, vì hai số 6 bị "lãng phí" làm bạn cặp của số nhỏ.

### Các bước giải

1. Sắp xếp một bản sao của mảng.
2. Cộng các phần tử ở chỉ số 0, 2, 4, ...
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp. Vì miền giá trị nhỏ, có thể dùng sắp xếp đếm (counting sort) để đạt O(n + miền giá trị).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Hỏi "phần tử cực trị sẽ đi đâu?" thường mở ra lời giải tham lam.
- **Lập luận đổi chỗ**: chứng minh một cấu hình tối ưu bằng cách chỉ ra mọi cấu hình khác có thể đổi dần về nó mà không tệ đi.
- Sắp xếp là bước tiền xử lý mạnh cho các bài ghép cặp.
- Không sửa mảng đầu vào khi không cần: sắp xếp trên bản sao.

### Bài nâng cao gợi ý

- [455. Assign Cookies](02-hai-con-tro.md#p0455): ghép trẻ với bánh sau khi sắp xếp hai mảng, cũng là tham lam.
- [881. Boats to Save People](02-hai-con-tro.md#p0881): sắp xếp rồi ghép cặp bằng hai con trỏ ở hai đầu.
- [1877. Minimize Maximum Pair Sum in Array](02-hai-con-tro.md#p1877): ghép cặp ngược lại (lớn nhất với nhỏ nhất) để tối thiểu tổng cặp lớn nhất.

### Bài liên quan (cùng tag)

- [1833. Maximum Ice Cream Bars](11-tham-lam.md#p1833) (Array, Counting Sort, Greedy, Sorting)
- [2037. Minimum Number of Moves to Seat Everyone](01-mang-va-bang-bam.md#p2037) (Array, Counting Sort, Greedy, Sorting)
- [179. Largest Number](11-tham-lam.md#p0179) (Array, Greedy, Sorting)
- [274. H-Index](01-mang-va-bang-bam.md#p0274) (Array, Counting Sort, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Greedy, Sorting)

---

## <a id="p0564"></a>564. Find the Closest Palindrome

**Độ khó:** Khó · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-closest-palindrome/) · [Lời giải 4 ngôn ngữ](../../hard/0564-find-the-closest-palindrome/)

### Bài toán hỏi gì

Cho một số nguyên dương dạng chuỗi (tối đa 18 chữ số), tìm số **đối xứng** (palindrome) gần nó nhất, không tính chính nó. Nếu có hai số cách đều, chọn số nhỏ hơn.

### Cách nghĩ

- **Ngây thơ:** đi dần ra hai phía `n - 1, n + 1, n - 2, n + 2, ...` cho đến khi gặp số đối xứng. Khoảng cách đến số đối xứng gần nhất có thể cỡ 10^9 với số 18 chữ số, quá chậm.
- **Câu hỏi then chốt:** một số đối xứng được quyết định bởi cái gì? Bởi **nửa trái** của nó; nửa phải chỉ là bản soi gương.
- Vậy với cùng số chữ số, số đối xứng gần `n` nhất phải đến từ nửa trái của `n`:
  - soi gương nguyên nửa trái;
  - hoặc nửa trái **cộng 1** rồi soi gương (khi bản soi gương nhỏ hơn mà vẫn chưa đủ gần);
  - hoặc nửa trái **trừ 1** rồi soi gương.
  Thay đổi nửa trái nhiều hơn 1 chỉ đẩy kết quả ra xa thêm.
- **Trường hợp khác số chữ số:** khi `n` là `1000...` hoặc `999...`, đáp án có thể có ít hơn hoặc nhiều hơn một chữ số. Số đối xứng gần nhất với ít hơn một chữ số là `99...9`, với nhiều hơn một chữ số là `100...001`. Thêm hai ứng viên này là đủ.
- Tổng cộng chỉ có **5 ứng viên**. Loại bỏ chính `n`, chọn ứng viên gần nhất (bằng nhau thì lấy nhỏ hơn).
- **Cạm bẫy số lớn:** 18 chữ số vượt khỏi phạm vi chính xác của `Number` trong JavaScript (khoảng 9·10^15). JS/TS phải dùng `BigInt`; C# dùng `long` (10^18 + 1 vẫn vừa); Python có số nguyên không giới hạn.

### Kiến thức cần có trước

- Số đối xứng và cách dựng từ nửa trái ([9. Palindrome Number](#p0009)).
- Xử lý số lớn: `BigInt` trong JS/TS, `long` trong C#.
- Thao tác chuỗi: cắt, đảo, nối.

### Ý tưởng và sơ đồ

Năm ứng viên cho `n = 1213` (4 chữ số, nửa trái `12`):

```mermaid
flowchart TD
    N["n = 1213<br/>nửa trái = 12"] --> C1["12 - 1 = 11 → 1111<br/>cách 102"]
    N --> C2["12 → 1221<br/>cách 8"]
    N --> C3["12 + 1 = 13 → 1331<br/>cách 118"]
    N --> C4["99...9 ít chữ số hơn: 999<br/>cách 214"]
    N --> C5["10...01 nhiều chữ số hơn: 10001<br/>cách 8788"]
    C2 --> R(["Đáp án 1221"])
```

Quy trình chọn và hai chỗ dễ sai (loại chính `n`, xử lý hòa):

```mermaid
flowchart TD
    A["Dựng 5 ứng viên"] --> B{"Ứng viên dài đúng L chữ số<br/>hoặc là 99..9 / 10..01?"}
    B -- "Không" --> X["Bỏ (đã có ứng viên khác số chữ số)"]
    B -- "Có" --> C{"Bằng n?"}
    C -- "Có" --> X2["Bỏ: không được trả về chính n"]
    C -- "Không" --> D["So khoảng cách |p - n|<br/>bằng nhau thì lấy p nhỏ hơn"]
    D --> R(["Ứng viên tốt nhất"])
```

Ví dụ biên: `n = 11` đã đối xứng, nên ứng viên `11` bị loại; còn lại `9` cách 2 và `22` cách 11, nên đáp án là `9`. Với `n = 99`, đáp án là `101` (cách 2), tốt hơn `88` (cách 11).

### Các bước giải

1. Gọi `L` là độ dài, `half` là `ceil(L/2)` chữ số đầu của `n`.
2. Thêm hai ứng viên `10^(L-1) - 1` và `10^L + 1`.
3. Với `h` thuộc `half - 1`, `half`, `half + 1`: soi gương `h` (bỏ chữ số cuối của `h` khi `L` lẻ), giữ lại nếu kết quả có đúng `L` chữ số.
4. Loại ứng viên bằng `n`.
5. Chọn ứng viên có `|p - n|` nhỏ nhất, hòa thì chọn `p` nhỏ hơn; trả về dạng chuỗi.

### Độ phức tạp

- **Thời gian:** O(L), số ứng viên là hằng số, mỗi ứng viên dựng trong O(L).
- **Bộ nhớ:** O(L) cho các chuỗi.

### Sau bài này bạn nên biết

- Mẫu **liệt kê ứng viên**: khi không thể tìm kiếm trực tiếp, hãy chứng minh đáp án nằm trong một tập nhỏ rồi so sánh tất cả.
- Cấu trúc đối xứng giảm một nửa số bậc tự do: chỉ cần điều khiển nửa trái.
- Luôn kiểm tra **trường hợp đổi số chữ số** (`10`, `100`, `99`, `999...`) khi thao tác với chữ số.
- Tràn số khác nhau theo ngôn ngữ: biết giới hạn của `Number`, `int`, `long` trước khi chọn kiểu.
- Lọc ứng viên dài bất thường trong C# còn giúp tránh `long.Parse` một số 20 chữ số bị tràn.

### Bài nâng cao gợi ý

- [9. Palindrome Number](#p0009): kiểm tra số đối xứng, nền tảng của bài này.
- [479. Largest Palindrome Product](#p0479): dựng số đối xứng từ nửa trái theo thứ tự giảm dần rồi kiểm tra.
- [906. Super Palindromes](#p0906): liệt kê số đối xứng bằng nửa trái trong một khoảng rất lớn.
- [556. Next Greater Element III](#p0556): một bài khác về "số kế tiếp" trên chữ số, cũng phải lo tràn số.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Math, String)
- [168. Excel Sheet Column Title](#p0168) (Math, String)

---

## <a id="p0587"></a>587. Erect the Fence

**Độ khó:** Khó · **Tag:** Array, Math, Geometry, Convex Hull, Polygons · [Đề bài trên LeetCode](https://leetcode.com/problems/erect-the-fence/) · [Lời giải 4 ngôn ngữ](../../hard/0587-erect-the-fence/)

### Bài toán hỏi gì

Cho các điểm (cây trong vườn) có tọa độ nguyên, đôi một khác nhau. Cần dựng một hàng rào lồi ngắn nhất bao quanh tất cả, và trả về **mọi điểm nằm trên hàng rào**, kể cả những điểm nằm giữa một đoạn rào thẳng. Thứ tự trả về tùy ý.

### Cách nghĩ

- **Nhận dạng:** hàng rào ngắn nhất bao mọi điểm là **bao lồi** (convex hull). Bài này là bao lồi với một chi tiết khó chịu: phải giữ cả các điểm **thẳng hàng** trên cạnh, trong khi nhiều cài đặt sách giáo khoa bỏ chúng đi.
- **Cách ngây thơ:** một điểm `p` nằm trên rào khi và chỉ khi có một điểm `q` khác sao cho **mọi** điểm đều nằm về cùng một phía (hoặc trên) đường thẳng `pq`. Thử mọi cặp `(p, q)` và kiểm tra mọi điểm: O(n³). Đúng (repo dùng chính cách này để sinh đáp án kiểm thử), nhưng chậm.
- **Công cụ then chốt: tích có hướng.** `cross(o, a, b) = (a - o) × (b - o)` cho biết đi `o → a → b` là rẽ **trái** (> 0), rẽ **phải** (< 0) hay **thẳng** (= 0). Mọi câu hỏi hình học ở đây quy về dấu của số nguyên này, không cần số thực, không có sai số.
- **Thuật toán chuỗi đơn điệu (Andrew):** sắp điểm theo `(x, y)`. Đi từ trái sang phải dựng **nửa dưới**: với mỗi điểm mới, chừng nào hai điểm cuối của chuỗi và điểm mới tạo thành một cú rẽ phải thì bỏ điểm cuối (nó nằm "lõm vào trong"), rồi thêm điểm mới. Làm y hệt theo chiều ngược lại để có **nửa trên**. Mỗi điểm được thêm và bỏ nhiều nhất một lần mỗi chiều.
- **Giữ điểm thẳng hàng:** chỉ bỏ khi rẽ phải **thật sự** (`cross < 0`), giữ lại khi `cross = 0`. Đổi một dấu `<=` thành `<` là toàn bộ khác biệt với bản kinh điển.
- **Ca biên:** nếu mọi điểm thẳng hàng, cả hai nửa đều chứa tất cả các điểm; ghép hai nửa bằng một tập hợp để mỗi điểm chỉ xuất hiện một lần.

### Kiến thức cần có trước

- Tích có hướng 2 chiều và ý nghĩa hình học của dấu.
- Sắp xếp theo khóa ghép `(x, y)`.
- Ngăn xếp đơn điệu: thêm phần tử mới sau khi loại các phần tử vi phạm ở đỉnh ([84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084)).
- Kiểm tra ba điểm thẳng hàng ([149. Max Points on a Line](#p0149)).

### Ý tưởng và sơ đồ

Với các điểm `[1,1], [2,2], [2,0], [2,4], [3,3], [4,2]`, sắp xếp được `(1,1), (2,0), (2,2), (2,4), (3,3), (4,2)`. Dựng nửa dưới:

```mermaid
flowchart LR
    A["chuỗi [(1,1), (2,0)]"] -- "thêm (2,2): rẽ trái, giữ" --> B["[(1,1), (2,0), (2,2)]"]
    B -- "thêm (2,4): thẳng hàng, giữ" --> C["[(1,1), (2,0), (2,2), (2,4)]"]
    C -- "thêm (3,3): rẽ phải, bỏ (2,4);<br/>(2,0),(2,2),(3,3) vẫn rẽ phải, bỏ (2,2)" --> D["[(1,1), (2,0), (3,3)]"]
    D -- "thêm (4,2): (2,0),(3,3),(4,2) rẽ phải, bỏ (3,3)" --> E(["nửa dưới [(1,1), (2,0), (4,2)]"])
```

Nửa trên (đi ngược) cho `(4,2), (3,3), (2,4), (1,1)`. Hợp hai nửa là năm điểm; `(2,2)` nằm bên trong nên bị loại.

Quy tắc tại mỗi bước, với `h` là chuỗi đang dựng:

```mermaid
flowchart TD
    P["điểm mới p"] --> Q{"len(h) ≥ 2 và<br/>cross(h[-2], h[-1], p) < 0?"}
    Q -- "có: rẽ phải" --> POP["bỏ h[-1]"] --> Q
    Q -- "không: rẽ trái hoặc thẳng hàng" --> PUSH(["thêm p vào h"])
```

Bộ kiểm thử của repo chấp nhận mọi thứ tự điểm, và có các ca toàn điểm thẳng hàng, một điểm, hai điểm, lưới 3 x 3 (8 điểm biên), tam giác có điểm trên cạnh xiên, và các điểm ở biên tọa độ 0 và 100.

### Các bước giải

1. Sắp các điểm theo `x`, rồi theo `y`.
2. Nửa dưới: duyệt xuôi; với mỗi `p`, bỏ điểm cuối khi `cross(h[-2], h[-1], p) < 0`, rồi thêm `p`.
3. Nửa trên: làm y hệt trên danh sách đảo ngược.
4. Trả hợp của hai nửa, mỗi điểm một lần.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp; dựng mỗi nửa là O(n) vì mỗi điểm vào và ra khỏi chuỗi nhiều nhất một lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- **Tích có hướng** là công cụ số một của hình học tính toán: dấu cho biết hướng rẽ, giá trị bằng 0 cho biết thẳng hàng, và tất cả tính bằng số nguyên.
- Thuật toán chuỗi đơn điệu là một dạng **ngăn xếp đơn điệu** trên điểm đã sắp xếp.
- Phân biệt `< 0` (giữ điểm thẳng hàng) với `<= 0` (chỉ giữ đỉnh): đề bài quyết định dùng cái nào.
- Luôn thử ca suy biến: một điểm, mọi điểm thẳng hàng; đó là chỗ hai nửa trùng nhau và dễ sinh điểm trùng lặp.

### Bài nâng cao gợi ý

- [149. Max Points on a Line](#p0149): đếm số điểm nhiều nhất trên một đường thẳng, luyện kiểm tra thẳng hàng không dùng số thực.
- [593. Valid Square](#p0593): kiểm tra hình học bằng khoảng cách bình phương nguyên, cùng tinh thần tránh sai số.
- [812. Largest Triangle Area](#p0812): diện tích tam giác chính là nửa giá trị tuyệt đối của tích có hướng.
- [963. Minimum Area Rectangle II](#p0963): hình học trên tập điểm khó hơn, kết hợp vector và bảng băm.

### Bài liên quan (cùng tag)

- [812. Largest Triangle Area](#p0812) (Array, Geometry, Math, Polygons)
- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)
- [883. Projection Area of 3D Shapes](#p0883) (Array, Geometry, Math)
- [892. Surface Area of 3D Shapes](#p0892) (Array, Geometry, Math)

---

## <a id="p0592"></a>592. Fraction Addition and Subtraction

**Độ khó:** Trung bình · **Tag:** Math, String, Simulation, Euclidean Algorithm, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/fraction-addition-and-subtraction/) · [Lời giải 4 ngôn ngữ](../../medium/0592-fraction-addition-and-subtraction/)

### Bài toán hỏi gì

Một chuỗi chứa dãy phân số nối với nhau bằng dấu `+` và `-` (phân số đầu có thể có dấu). Tính giá trị biểu thức và trả về dưới dạng phân số tối giản `"p/q"` với `q` dương; kết quả nguyên thì viết mẫu là 1, nên số 0 là `"0/1"`.

### Cách nghĩ

- **Cái bẫy:** đổi sang số thực rồi cộng. Sai số làm tròn khiến không đổi ngược lại được thành phân số chính xác. Bài này cần **số học chính xác**.
- **Cách làm như ở trường:** giữ tổng hiện tại `num/den`; cộng thêm `a/b` theo quy tắc `num/den + a/b = (num·b + a·den) / (den·b)`, rồi **rút gọn** bằng ước chung lớn nhất.
- Vì sao rút gọn sau **mỗi bước** chứ không phải cuối cùng? Để số luôn nhỏ (không lo tràn), và để kết quả cuối tự động tối giản.
- **Dấu và số 0 tự xử lý:** tính `gcd(|num|, den)` với `den > 0` nên dấu luôn nằm ở tử. Khi tổng bằng 0, `gcd(0, den) = den` nên kết quả thành đúng `0/1`, không cần trường hợp đặc biệt.
- Phần còn lại là **đọc chuỗi**: dấu (nếu có), các chữ số của tử, bỏ `/`, các chữ số của mẫu. Chú ý mẫu có thể có hai chữ số (10), nên đọc tới khi gặp ký tự không phải chữ số.

### Kiến thức cần có trước

- Thuật toán Euclid tìm ước chung lớn nhất: `gcd(a, b) = gcd(b, a mod b)`.
- Cộng phân số và rút gọn.
- Đọc số nhiều chữ số từ chuỗi (như trong [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008)).

### Ý tưởng và sơ đồ

Mỗi phân số đọc được sẽ được "gộp" vào tổng:

```mermaid
flowchart LR
    R["Đọc dấu, a, b"] --> U["num = num·b + dấu·a·den<br/>den = den·b"]
    U --> G["g = gcd(abs(num), den)<br/>num /= g, den /= g"]
    G --> Q{"Hết chuỗi?"}
    Q -- "Chưa" --> R
    Q -- "Rồi" --> O(["Trả về num/den"])
```

Lần theo `"-1/2+1/2+1/3"`:

```mermaid
flowchart TD
    S["Bắt đầu 0/1"] --> A["cộng -1/2: (0·2 - 1·1)/(1·2) = -1/2"]
    A --> B["cộng 1/2: (-1·2 + 1·2)/(2·2) = 0/4<br/>gcd(0, 4) = 4, thành 0/1"]
    B --> C["cộng 1/3: (0·3 + 1·1)/(1·3) = 1/3"]
    C --> R(["1/3"])
```

### Các bước giải

1. `num = 0`, `den = 1`, `i = 0`.
2. Trong khi chưa hết chuỗi: đọc dấu (nếu có), đọc tử `a`, bỏ qua `/`, đọc mẫu `b`.
3. Cập nhật `num = num·b + dấu·a·den`, `den = den·b`.
4. Chia cả hai cho `gcd(|num|, den)`.
5. Trả về chuỗi `num + "/" + den`.

### Độ phức tạp

- **Thời gian:** O(n) để quét chuỗi; mỗi lần tính gcd chỉ trên số nhỏ.
- **Bộ nhớ:** O(1) ngoài chuỗi kết quả.

### Sau bài này bạn nên biết

- Bài cần kết quả **chính xác** thì tránh số thực; giữ tử và mẫu nguyên.
- Rút gọn thường xuyên vừa chống tràn số vừa giữ dạng chuẩn.
- Chuẩn hóa dấu về tử, mẫu luôn dương, để so sánh và in ra đơn giản.
- Có thể cộng tất cả theo **bội chung nhỏ nhất** của các mẫu có thể xuất hiện, nhưng cách rút gọn từng bước tổng quát hơn.

### Bài nâng cao gợi ý

- [166. Fraction to Recurring Decimal](#p0166): đổi phân số sang số thập phân tuần hoàn, cũng là số học chính xác với tử và mẫu.
- [640. Solve the Equation](04-xu-ly-chuoi.md#p0640): đọc biểu thức tuyến tính từ chuỗi, cùng kỹ năng tách dấu và số.
- [224. Basic Calculator](07-ngan-xep.md#p0224): tính biểu thức có dấu và ngoặc, bộ đọc chuỗi phức tạp hơn.
- [1071. Greatest Common Divisor of Strings](04-xu-ly-chuoi.md#p1071): ứng dụng thú vị của gcd trên chuỗi.

### Bài liên quan (cùng tag)

- [1071. Greatest Common Divisor of Strings](04-xu-ly-chuoi.md#p1071) (Euclidean Algorithm, Greatest Common Divisor, Math, String)
- [1447. Simplified Fractions](#p1447) (Euclidean Algorithm, Greatest Common Divisor, Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation, String)
- [149. Max Points on a Line](#p0149) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [365. Water and Jug Problem](#p0365) (Euclidean Algorithm, Greatest Common Divisor, Math)

---

## <a id="p0593"></a>593. Valid Square

**Độ khó:** Trung bình · **Tag:** Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-square/) · [Lời giải 4 ngôn ngữ](../../medium/0593-valid-square/)

### Bài toán hỏi gì

Cho bốn điểm có tọa độ nguyên, không theo thứ tự nào. Hỏi bốn điểm đó có phải là bốn đỉnh của một **hình vuông có diện tích dương** không (hình vuông có thể nằm nghiêng).

### Cách nghĩ

- **Hướng dễ sa lầy:** đoán thứ tự các đỉnh (điểm nào kề điểm nào), kiểm tra góc vuông bằng tích vô hướng... Có tới vài cách sắp xếp, dễ sót trường hợp.
- **Câu hỏi mở khóa:** có đại lượng nào **không phụ thuộc thứ tự** của các điểm không? Có: tập **sáu khoảng cách** giữa mọi cặp điểm.
- Với một hình vuông cạnh `s`, sáu khoảng cách gồm **bốn cạnh bằng nhau** và **hai đường chéo bằng nhau**, với `đường chéo² = 2·s²` (định lý Pytago).
- Ngược lại, nếu sáu khoảng cách có dạng "bốn số nhỏ bằng nhau và dương, hai số lớn bằng nhau và bằng hai lần" thì bốn điểm chắc chắn là hình vuông. Điều kiện "hai lần" là quan trọng: hình thoi cũng có bốn cạnh bằng nhau, nhưng hai đường chéo của nó khác nhau.
- Dùng **bình phương khoảng cách** để mọi thứ là số nguyên: không có căn, không có sai số.
- Điều kiện `d[0] > 0` loại các điểm trùng nhau (hình vuông suy biến diện tích 0).

### Kiến thức cần có trước

- Công thức khoảng cách giữa hai điểm và định lý Pytago.
- Đặc điểm hình học của hình vuông so với hình thoi, hình chữ nhật.

### Ý tưởng và sơ đồ

Sau khi sắp xếp sáu bình phương khoảng cách `d[0] ≤ ... ≤ d[5]`:

```mermaid
flowchart TD
    A["Tính 6 bình phương khoảng cách, sắp xếp"] --> B{"d[0] > 0?"}
    B -- "Không" --> N1(["false: có điểm trùng"])
    B -- "Có" --> C{"d[0] = d[1] = d[2] = d[3]?"}
    C -- "Không" --> N2(["false: cạnh không đều"])
    C -- "Có" --> D{"d[4] = d[5] = 2·d[0]?"}
    D -- "Không" --> N3(["false: ví dụ hình thoi"])
    D -- "Có" --> Y(["true: hình vuông"])
```

Ví dụ hình vuông nghiêng `(0,0), (2,1), (1,3), (-1,2)`: bốn cạnh có bình phương 5, hai đường chéo có bình phương 10 = 2 × 5, nên là hình vuông. Hình thoi `(0,0), (2,1), (3,3), (1,2)` có bốn cạnh bình phương 5 nhưng hai đường chéo là 18 và 2, bị loại.

```mermaid
flowchart LR
    S["Hình vuông nghiêng<br/>5, 5, 5, 5, 10, 10"] --> Y(["đạt"])
    R["Hình thoi<br/>2, 5, 5, 5, 5, 18"] --> N(["không đạt"])
    H["Hình chữ nhật 2 × 1<br/>1, 1, 4, 4, 5, 5"] --> N
```

### Các bước giải

1. Đưa bốn điểm vào mảng; với mỗi cặp `(i, j)`, `i < j`, tính `dx² + dy²`.
2. Sắp xếp sáu giá trị.
3. Trả về `d[0] > 0` và `d[0] == d[3]` và `d[4] == d[5]` và `d[4] == 2·d[0]`.

### Độ phức tạp

- **Thời gian:** O(1), chỉ có sáu khoảng cách.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đầu vào không có thứ tự, tìm một **đặc trưng bất biến theo thứ tự** (ở đây là tập khoảng cách) thay vì thử mọi hoán vị.
- Làm hình học với số nguyên: so sánh bình phương thay vì căn bậc hai.
- Luôn kiểm tra trường hợp suy biến: điểm trùng, ba điểm thẳng hàng.
- Bình phương khoảng cách với tọa độ tới cỡ 10^4 vẫn nằm trong `int`, nhưng dùng `long` cho chắc khi tọa độ lớn hơn.

### Bài nâng cao gợi ý

- [149. Max Points on a Line](#p0149): đếm điểm thẳng hàng, cũng là hình học trên tọa độ nguyên tránh số thực.
- [223. Rectangle Area](#p0223): hình học với hình chữ nhật song song trục.
- [939. Minimum Area Rectangle](#p0939): tìm hình chữ nhật song song trục từ một tập điểm.
- [963. Minimum Area Rectangle II](#p0963): hình chữ nhật có thể nghiêng, dùng đặc trưng đường chéo bằng nhau và chung trung điểm.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Geometry, Math)
- [223. Rectangle Area](#p0223) (Geometry, Math)
- [335. Self Crossing](#p0335) (Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Geometry, Math)
- [478. Generate Random Point in a Circle](19-ngau-nhien-va-lay-mau.md#p0478) (Geometry, Math)
- [587. Erect the Fence](#p0587) (Geometry, Math)

---

## <a id="p0598"></a>598. Range Addition II

**Độ khó:** Dễ · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/range-addition-ii/) · [Lời giải 4 ngôn ngữ](../../easy/0598-range-addition-ii/)

### Bài toán hỏi gì

Lưới `m × n` ban đầu toàn số 0. Mỗi thao tác `[a, b]` cộng thêm 1 vào mọi ô thuộc hình chữ nhật `a × b` ở **góc trên bên trái**. Sau mọi thao tác, đếm số ô đang mang giá trị lớn nhất.

### Cách nghĩ

- **Ngây thơ:** dựng lưới và mô phỏng từng thao tác. Với `m, n` tới hàng chục nghìn, lưới có hàng tỷ ô: không khả thi.
- **Câu hỏi mở khóa:** giá trị cuối của một ô là gì? Là **số hình chữ nhật chứa nó**. Vậy ô lớn nhất là ô nằm trong nhiều hình chữ nhật nhất.
- Mọi hình chữ nhật đều **neo ở cùng một góc** `(0, 0)`. Hình chữ nhật nhỏ nhất theo mỗi chiều nằm trong tất cả các hình còn lại, nên **giao** của tất cả là hình `min(a) × min(b)`, cũng neo ở góc đó.
- Các ô trong phần giao được cộng ở **mọi** thao tác, đạt giá trị tối đa có thể (bằng số thao tác); ô nào ngoài phần giao đều lỡ ít nhất một thao tác. Vậy đáp án là diện tích phần giao.
- Không có thao tác nào: cả lưới bằng 0, mọi ô cùng lớn nhất, đáp án `m · n`. Khởi tạo `rows = m`, `cols = n` xử lý luôn trường hợp này.

### Kiến thức cần có trước

- Giao của các khoảng/hình chữ nhật: giao của các khoảng `[0, a_i)` là `[0, min a_i)`.
- Tư duy "giá trị của ô = số lần được phủ" (nền tảng của mảng hiệu, mảng cộng dồn).

### Ý tưởng và sơ đồ

Với `m = n = 3`, thao tác `[2, 2]` và `[3, 3]`:

```mermaid
flowchart LR
    O1["Thao tác 3 × 3<br/>phủ cả lưới"] --> I["Giao = min hàng × min cột<br/>= 2 × 2"]
    O2["Thao tác 2 × 2<br/>phủ góc trên trái"] --> I
    I --> R(["4 ô mang giá trị 2"])
```

Lưới sau hai thao tác (mỗi ô ghi giá trị):

```mermaid
flowchart TD
    subgraph G["Lưới 3 × 3"]
        R0["2 2 1"]
        R1["2 2 1"]
        R2["1 1 1"]
    end
```

### Các bước giải

1. `rows = m`, `cols = n`.
2. Với mỗi thao tác `[a, b]`: `rows = min(rows, a)`, `cols = min(cols, b)`.
3. Trả về `rows · cols`.

### Độ phức tạp

- **Thời gian:** O(k) với k thao tác.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đừng mô phỏng khi chỉ cần **một đại lượng tổng hợp**; hỏi xem cấu trúc của các thao tác (ở đây: chung góc neo) cho phép tính thẳng không.
- Giao của các hình neo cùng góc là hình nhỏ nhất theo từng chiều.
- Tích `m · n` có thể chạm gần 1.6 tỷ: vẫn vừa `int` 32 bit, nhưng hãy luôn ước lượng trước khi chọn kiểu.
- Nếu các hình chữ nhật **không** chung góc, cần tới mảng hiệu hai chiều hoặc quét đường.

### Bài nâng cao gợi ý

- [836. Rectangle Overlap](#p0836): kiểm tra giao của hai hình chữ nhật bất kỳ bằng giao các khoảng.
- [223. Rectangle Area](#p0223): tính diện tích hợp của hai hình chữ nhật qua phần giao.
- [1109. Corporate Flight Bookings](18-mang-cong-don-va-cay-fenwick.md#p1109): nhiều thao tác cộng trên các khoảng bất kỳ, dùng mảng hiệu.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p0628"></a>628. Maximum Product of Three Numbers

**Độ khó:** Dễ · **Tag:** Array, Math, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-product-of-three-numbers/) · [Lời giải 4 ngôn ngữ](../../easy/0628-maximum-product-of-three-numbers/)

### Bài toán hỏi gì

Chọn ba phần tử trong một mảng số nguyên (có thể có số âm và số 0) sao cho tích của chúng lớn nhất, và trả về tích đó.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba, O(n³).
- **Trực giác đầu tiên:** lấy ba số lớn nhất. Đúng khi mọi số dương, nhưng sai với `[-10, -10, 1, 3, 2]`: ba số lớn nhất cho 6, còn `(-10) * (-10) * 3 = 300`.
- **Câu hỏi then chốt:** số âm giúp được khi nào? Chỉ khi đi **theo cặp**, vì tích hai số âm là số dương. Cặp có tích lớn nhất là hai số **nhỏ nhất** (âm nhất). Số thứ ba khi đó nên là số lớn nhất.
- Vậy chỉ có hai ứng viên: `max1 * max2 * max3` và `max1 * min1 * min2`. Mọi lựa chọn khác đều cải thiện được bằng cách thay một phần tử bằng một cực trị. (Nếu mọi số đều âm, ba số lớn nhất, tức gần 0 nhất, cho tích âm có trị tuyệt đối nhỏ nhất, vẫn nằm trong ứng viên thứ nhất.)
- Sắp xếp cho O(n log n). Nhưng ta chỉ cần **năm giá trị**, nên một lượt duyệt giữ ba số lớn nhất và hai số nhỏ nhất là đủ, O(n).

### Kiến thức cần có trước

- Quy tắc dấu của phép nhân.
- Kỹ thuật giữ k giá trị lớn nhất trong một lượt duyệt (dịch chuyển các biến).

### Ý tưởng và sơ đồ

Chọn giữa hai ứng viên:

```mermaid
flowchart TD
    A["Một lượt duyệt"] --> B["Ba số lớn nhất:<br/>max1 ≥ max2 ≥ max3"]
    A --> C["Hai số nhỏ nhất:<br/>min1 ≤ min2"]
    B --> P1["Ứng viên 1: max1 * max2 * max3"]
    B --> P2["Ứng viên 2: max1 * min1 * min2"]
    C --> P2
    P1 --> R(["Lấy giá trị lớn hơn"])
    P2 --> R
```

Cách cập nhật khi gặp số `x` (phần cực đại; phần cực tiểu tương tự với hai biến):

```mermaid
flowchart LR
    X["x"] --> Q1{"x > max1?"}
    Q1 -- "Có" --> S1["max3 = max2, max2 = max1, max1 = x"]
    Q1 -- "Không" --> Q2{"x > max2?"}
    Q2 -- "Có" --> S2["max3 = max2, max2 = x"]
    Q2 -- "Không" --> Q3{"x > max3?"}
    Q3 -- "Có" --> S3["max3 = x"]
```

Lưu ý một phần tử có thể cập nhật **cả** nhóm cực đại lẫn nhóm cực tiểu (ví dụ khi mảng chỉ có 3 phần tử), nên hai nhóm phải được kiểm tra độc lập, không dùng `else` nối chúng.

### Các bước giải

1. Khởi tạo `max1 = max2 = max3 = -∞`, `min1 = min2 = +∞`.
2. Với mỗi `x`, chèn vào đúng vị trí trong nhóm cực đại, rồi độc lập chèn vào nhóm cực tiểu.
3. Trả về `max(max1*max2*max3, max1*min1*min2)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), năm biến.

### Sau bài này bạn nên biết

- Với bài tích, luôn nghĩ đến **số âm đi theo cặp** và **số 0**.
- Liệt kê một số ít ứng viên rồi chứng minh không còn khả năng nào khác là kỹ thuật mạnh cho bài cực trị.
- Khi chỉ cần vài phần tử lớn/nhỏ nhất, tránh sắp xếp cả mảng: giữ biến hoặc dùng heap kích thước k.
- Với giới hạn giá trị của đề, tích vừa với số nguyên 32 bit; nếu giá trị lớn hơn thì cần kiểu 64 bit.

### Bài nâng cao gợi ý

- [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152): tích lớn nhất của mảng con liên tiếp, cũng phải theo dõi cả giá trị lớn nhất lẫn nhỏ nhất vì số âm đảo dấu.
- [414. Third Maximum Number](01-mang-va-bang-bam.md#p0414): giữ ba giá trị lớn nhất phân biệt trong một lượt.
- [1913. Maximum Product Difference Between Two Pairs](01-mang-va-bang-bam.md#p1913): cùng khuôn chỉ cần vài cực trị, không cần sắp xếp.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Math, Sorting)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Math, Sorting)
- [462. Minimum Moves to Equal Array Elements II](#p0462) (Array, Math, Sorting)
- [539. Minimum Time Difference](#p0539) (Array, Math, Sorting)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Math, Sorting)
- [891. Sum of Subsequence Widths](#p0891) (Array, Math, Sorting)

---

## <a id="p0667"></a>667. Beautiful Arrangement II

**Độ khó:** Trung bình · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/beautiful-arrangement-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0667-beautiful-arrangement-ii/)

### Bài toán hỏi gì

Sắp xếp các số `1..n` thành một dãy sao cho các hiệu tuyệt đối giữa hai phần tử kề nhau có **đúng `k` giá trị khác nhau** (`1 ≤ k < n`). Mọi dãy thoả mãn đều được chấp nhận.

### Cách nghĩ

- **Ngây thơ:** sinh hoán vị rồi kiểm tra ([526. Beautiful Arrangement](09-quay-lui.md#p0526) làm kiểu quay lui). Với `n` lên tới 10⁴ thì không thể.
- Đây là bài **xây dựng** (constructive): không cần tìm kiếm, chỉ cần một **mẫu** luôn đúng. Hãy thử tay với `n` nhỏ và hỏi: hai trường hợp cực đoan trông thế nào?
  - `k = 1`: dãy tăng `1, 2, ..., n`, mọi hiệu bằng 1.
  - `k = n - 1` (nhiều nhất có thể): **zigzag** giữa hai đầu, `1, n, 2, n-1, 3, ...`, cho các hiệu `n-1, n-2, ..., 1`, mỗi hiệu đúng một lần.
- **Quan sát then chốt:** ghép hai mẫu. Dùng dãy tăng cho phần đầu (chỉ sinh hiệu 1), rồi zigzag trên `k + 1` số cuối để sinh đúng `k` hiệu `k, k-1, ..., 1`. Hiệu 1 xuất hiện ở cả hai phần, nên tổng số hiệu khác nhau vẫn là `k`.
- Cụ thể: `1, 2, ..., n-k-1`, rồi `n-k, n, n-k+1, n-1, ...`. Bước nối từ `n-k-1` sang `n-k` có hiệu 1, không thêm giá trị mới.

### Kiến thức cần có trước

- Hoán vị và hiệu tuyệt đối.
- Hai con trỏ chạy từ hai đầu vào giữa.
- Tư duy xây dựng: thử trường hợp nhỏ, tìm mẫu, rồi chứng minh mẫu đúng.

### Ý tưởng và sơ đồ

Ví dụ `n = 6`, `k = 3`: phần tăng `1, 2`, rồi zigzag trên `3..6`.

```mermaid
flowchart LR
    A["1"] -- "1" --> B["2"]
    B -- "1" --> C["3"]
    C -- "3" --> D["6"]
    D -- "2" --> E["4"]
    E -- "1" --> F["5"]
```

Các hiệu là `{1, 3, 2}`: đúng 3 giá trị khác nhau.

Cách sinh phần zigzag bằng hai con trỏ:

```mermaid
flowchart TD
    S["lo = n - k, hi = n"] --> Q{"lo ≤ hi?"}
    Q -- "Có" --> P1["Thêm lo, lo = lo + 1"]
    P1 --> Q2{"lo ≤ hi?"}
    Q2 -- "Có" --> P2["Thêm hi, hi = hi - 1"]
    P2 --> Q
    Q2 -- "Không" --> DONE(["Xong"])
    Q -- "Không" --> DONE
```

Mỗi lần chuyển giữa `lo` và `hi`, khoảng cách giữa hai con trỏ giảm 1, nên các hiệu giảm dần `k, k-1, ..., 1`.

### Các bước giải

1. Thêm `1, 2, ..., n - k - 1` vào kết quả.
2. Đặt `lo = n - k`, `hi = n`.
3. Khi `lo ≤ hi`: thêm `lo` rồi tăng `lo`; nếu vẫn `lo ≤ hi`, thêm `hi` rồi giảm `hi`.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Bài "chỉ cần trả về **một** đáp án hợp lệ" thường là bài **xây dựng**: tìm mẫu thay vì tìm kiếm.
- Kỹ thuật: hiểu hai trường hợp cực đoan, rồi **ghép** chúng để phủ mọi trường hợp ở giữa.
- Zigzag hai đầu là công cụ quen thuộc để sinh các hiệu khác nhau (hoặc tổng xen kẽ).
- Khi kiểm thử bài có nhiều đáp án, phải kiểm tra **tính chất** của đầu ra (hoặc liệt kê mọi đáp án với `n` nhỏ), không so với một đáp án cố định.

### Bài nâng cao gợi ý

- [526. Beautiful Arrangement](09-quay-lui.md#p0526): bài anh em, giải bằng quay lui vì ràng buộc khác hẳn.
- [932. Beautiful Array](#p0932): một bài xây dựng nổi tiếng, dùng chia để trị theo lẻ/chẵn.
- [31. Next Permutation](02-hai-con-tro.md#p0031): sinh hoán vị kế tiếp, luyện thao tác trên hoán vị.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p0670"></a>670. Maximum Swap

**Độ khó:** Trung bình · **Tag:** Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-swap/) · [Lời giải 4 ngôn ngữ](../../medium/0670-maximum-swap/)

### Bài toán hỏi gì

Cho một số nguyên không âm, được phép đổi chỗ hai chữ số của nó **tối đa một lần**. Hỏi số lớn nhất có thể nhận được.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp vị trí `(i, j)`, đổi chỗ rồi so sánh. Số có tối đa 9 chữ số nên cách này vẫn chạy được, nhưng là O(d²) và không dạy ta điều gì.
- **Câu hỏi đúng:** so sánh hai số cùng độ dài là so sánh từ chữ số **cao nhất**. Vậy ta nên cải thiện chữ số càng bên trái càng tốt.
- Chữ số nào có thể cải thiện? Chữ số ở vị trí `i` tăng được khi **bên phải nó có chữ số lớn hơn**. Chữ số đầu tiên (từ trái sang) thỏa điều kiện này là chỗ cần đổi; mọi chữ số trước nó đã "tốt nhất có thể" vì không có gì lớn hơn ở phía sau.
- Đổi với chữ số nào? Với chữ số **lớn nhất** ở bên phải. Nếu chữ số lớn nhất xuất hiện nhiều lần, chọn **lần cuối cùng**: chữ số nhỏ bị đẩy về sau sẽ nằm càng xa bên phải càng tốt. Ví dụ `1993`: đổi `1` với `9` cuối cho `9913`, còn đổi với `9` đầu chỉ được `9193`.
- Để kiểm tra nhanh "có chữ số lớn hơn ở phía sau không", lưu **vị trí xuất hiện cuối cùng** của mỗi chữ số 0–9. Tại vị trí `i`, thử các chữ số từ 9 xuống `digits[i] + 1`: chữ số đầu tiên có vị trí cuối lớn hơn `i` là đối tác cần đổi.

### Kiến thức cần có trước

- Tách số thành mảng chữ số (qua chuỗi hoặc chia 10).
- Tư duy tham lam: tối ưu theo thứ tự ưu tiên từ cao xuống thấp.
- Bảng tra cứu cỡ cố định (10 chữ số) thay cho bảng băm.

### Ý tưởng và sơ đồ

Với `num = 2736`: vị trí cuối `last[2]=0, last[7]=1, last[3]=2, last[6]=3`.

```mermaid
flowchart LR
    A["i = 0, chữ số 2<br/>thử 9, 8: không có<br/>thử 7: last[7] = 1 > 0"] --> B["Đổi vị trí 0 và 1"]
    B --> R(["7236"])
```

Quyết định tại mỗi vị trí:

```mermaid
flowchart TD
    I["Vị trí i, chữ số d"] --> Q{"Có chữ số big > d<br/>với last[big] > i?<br/>(thử big từ 9 xuống)"}
    Q -- "Có" --> S["Đổi digits[i] với digits[last[big]]"] --> R(["Trả về số mới"])
    Q -- "Không" --> N["Sang i + 1"] --> I
    N -- "Hết chữ số" --> K(["Giữ nguyên số"])
```

### Các bước giải

1. Chuyển số thành mảng chữ số và ghi `last[d]` = vị trí cuối của chữ số `d`.
2. Duyệt `i` từ trái sang phải; với mỗi `i`, thử `big` từ 9 xuống `digits[i] + 1`.
3. Nếu `last[big] > i`, đổi `digits[i]` với `digits[last[big]]` và trả về số mới.
4. Nếu không tìm thấy lần đổi nào có lợi, trả về số ban đầu.

### Độ phức tạp

- **Thời gian:** O(d), mỗi chữ số thử tối đa 9 giá trị (d ≤ 9).
- **Bộ nhớ:** O(d) cho mảng chữ số.

### Sau bài này bạn nên biết

- Khi so sánh số theo thứ tự từ điển, **vị trí cao nhất thay đổi được** quyết định tất cả: tham lam từ trái sang.
- Khi có nhiều lựa chọn bằng nhau, hãy nghĩ xem lựa chọn nào để lại phần còn lại tốt nhất (ở đây: lấy bản sao cuối cùng).
- Bảng `last[0..9]` là mẹo quen thuộc cho bài về chữ số: tra cứu O(1) không cần bảng băm.
- Cẩn thận số `0` và các số đã giảm dần như `9973`: không đổi gì.

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): tìm hoán vị kế tiếp, cùng tư duy "vị trí nào đổi được và đổi với ai".
- [556. Next Greater Element III](#p0556): áp dụng hoán vị kế tiếp lên chữ số của một số.
- [402. Remove K Digits](07-ngan-xep.md#p0402): tham lam trên chữ số với ngăn xếp đơn điệu.
- [738. Monotone Increasing Digits](#p0738): một bài tham lam khác trên chữ số của số nguyên.

### Bài liên quan (cùng tag)

- [738. Monotone Increasing Digits](#p0738) (Greedy, Math)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Greedy, Math)
- [910. Smallest Range II](#p0910) (Greedy, Math)
- [976. Largest Perimeter Triangle](#p0976) (Greedy, Math)
- [991. Broken Calculator](#p0991) (Greedy, Math)
- [1217. Minimum Cost to Move Chips to The Same Position](#p1217) (Greedy, Math)

---

## <a id="p0672"></a>672. Bulb Switcher II

**Độ khó:** Trung bình · **Tag:** Math, Bit Manipulation, Depth-First Search, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/bulb-switcher-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0672-bulb-switcher-ii/)

### Bài toán hỏi gì

Có `n` bóng đèn xếp hàng, ban đầu đều bật. Bốn nút bấm lần lượt đảo trạng thái: mọi bóng, các bóng số chẵn, các bóng số lẻ, và các bóng số `3k + 1`. Sau **đúng** `presses` lần bấm, có bao nhiêu trạng thái bật/tắt khác nhau có thể xảy ra?

### Cách nghĩ

- **Ngây thơ:** thử mọi dãy bấm, có `4^presses` dãy, và mỗi trạng thái dài `n` bóng. Với `presses` và `n` tới 1000 thì không thể.
- **Quan sát 1, thứ tự không quan trọng:** mỗi nút là một phép XOR với một mặt nạ cố định. XOR có tính giao hoán, và XOR hai lần cùng một mặt nạ thì triệt tiêu. Vì vậy kết quả chỉ phụ thuộc vào **nút nào được bấm số lẻ lần**: chỉ có `2^4 = 16` lựa chọn.
- **Lựa chọn nào đạt được với đúng `presses` lần bấm?** Nếu lựa chọn dùng `c` nút (mỗi nút bấm lẻ lần), cần ít nhất `c` lần bấm; số lần còn lại phải ghép thành từng cặp bấm cùng một nút để triệt tiêu, tức là `presses - c` phải **chẵn** và không âm.
- **Quan sát 2, chu kỳ 6:** nút 2 và 3 lặp lại theo chu kỳ 2, nút 4 theo chu kỳ 3, nút 1 thì như nhau với mọi bóng. Vậy bóng `i` và bóng `i + 6` luôn cùng trạng thái: **6 bóng đầu quyết định cả hàng**. (Thật ra 3 bóng đầu đã đủ, nhưng dùng 6 thì lý do rõ ràng hơn.)
- Gộp lại: thử 16 lựa chọn trên tối đa 6 bóng, biểu diễn bằng mặt nạ bit, đếm số kết quả khác nhau. Không cần BFS hay DFS dù đề gắn nhãn như vậy.

### Kiến thức cần có trước

- Phép XOR: giao hoán, kết hợp, `a ^ a = 0`.
- Biểu diễn tập con bằng mặt nạ bit, duyệt `0..2^k - 1`, đếm số bit 1.
- Bài [319. Bulb Switcher](#p0319) để làm quen với tư duy "chỉ tính chẵn lẻ số lần đảo".

### Ý tưởng và sơ đồ

Rút gọn bài toán qua hai bước:

```mermaid
flowchart TD
    A["Dãy presses lần bấm<br/>4^presses khả năng"] -- "XOR giao hoán,<br/>bấm hai lần triệt tiêu" --> B["Chỉ cần biết nút nào bấm lẻ lần<br/>16 tập con"]
    B -- "Mẫu lặp chu kỳ 6" --> C["Chỉ xét min(n, 6) bóng đầu"]
    C --> D(["Đếm số mặt nạ khác nhau"])
```

Điều kiện để một tập con dùng `c` nút đạt được:

```mermaid
flowchart LR
    T["Tập con c nút"] --> Q1{"c ≤ presses?"}
    Q1 -- "Không" --> X(["Bỏ qua"])
    Q1 -- "Có" --> Q2{"presses - c chẵn?"}
    Q2 -- "Không" --> X
    Q2 -- "Có" --> OK(["XOR các mặt nạ, thêm vào tập kết quả"])
```

Ví dụ `n = 3`, `presses = 1`: bốn tập con một nút cho bốn trạng thái khác nhau, đáp án 4.

### Các bước giải

1. Đặt `m = min(n, 6)`; dựng mặt nạ cho 4 nút trên `m` bóng (bit `i` ứng với bóng `i + 1`).
2. Duyệt `choice` từ 0 tới 15; đếm `used` = số bit 1.
3. Bỏ qua nếu `used > presses` hoặc `(presses - used)` lẻ.
4. XOR mặt nạ của các nút được chọn, thêm kết quả vào tập.
5. Trả về kích thước tập.

### Độ phức tạp

- **Thời gian:** O(1), luôn 16 tập con trên tối đa 6 bóng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi các thao tác là **đảo bit** (XOR), thứ tự không quan trọng và chỉ chẵn lẻ số lần là đáng kể: không gian trạng thái co lại rất mạnh.
- Tìm **tính tuần hoàn** để thu nhỏ kích thước đầu vào (ở đây từ `n` bóng xuống 6).
- Đừng quên ràng buộc "đúng `presses` lần": lần bấm thừa phải ghép cặp, nên cần điều kiện chẵn lẻ, và `presses = 0` chỉ cho đúng một trạng thái.

### Bài nâng cao gợi ý

- [319. Bulb Switcher](#p0319): bài gốc, chỉ cần đếm số ước để biết bóng bị đảo chẵn hay lẻ lần.
- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995): đảo đoạn bit liên tiếp, cũng dựa vào "đảo hai lần là triệt tiêu".
- [78. Subsets](09-quay-lui.md#p0078): duyệt mọi tập con bằng mặt nạ bit, kỹ thuật dùng ở bước liệt kê 16 lựa chọn.

### Bài liên quan (cùng tag)

- [365. Water and Jug Problem](#p0365) (Breadth-First Search, Depth-First Search, Math)
- [1457. Pseudo-Palindromic Paths in a Binary Tree](13-cay-nhi-phan.md#p1457) (Bit Manipulation, Breadth-First Search, Depth-First Search)
- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483) (Bit Manipulation, Breadth-First Search, Depth-First Search)
- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)
- [89. Gray Code](#p0089) (Bit Manipulation, Math)

---

## <a id="p0679"></a>679. 24 Game

**Độ khó:** Khó · **Tag:** Array, Math, Backtracking · [Đề bài trên LeetCode](https://leetcode.com/problems/24-game/) · [Lời giải 4 ngôn ngữ](../../hard/0679-24-game/)

### Bài toán hỏi gì

Có bốn lá bài mang giá trị từ 1 đến 9. Hỏi có thể dùng `+`, `-`, `*`, `/` (chia số thực, không làm tròn) cùng dấu ngoặc để ghép cả bốn số thành một biểu thức bằng 24 hay không.

### Cách nghĩ

- **Ngây thơ:** sinh mọi biểu thức: hoán vị bốn số, chọn ba phép toán, chọn cách đặt ngoặc (5 dạng cây), rồi tính. Làm được nhưng liệt kê các dạng ngoặc rất dễ sót.
- **Câu hỏi đúng:** một biểu thức có ngoặc được tính như thế nào? Luôn là **lấy hai giá trị hiện có, gộp thành một**, lặp lại cho tới khi còn một giá trị. Mọi cách đặt ngoặc đều tương ứng với một thứ tự gộp như vậy.
- Vậy thay vì sinh biểu thức, ta **quay lui trên danh sách số**: chọn một cặp `(a, b)`, thay bằng một kết quả trong `a+b`, `a-b`, `b-a`, `a*b`, `a/b`, `b/a`, rồi đệ quy với danh sách ngắn hơn một phần tử. Khi còn một số, kiểm tra nó có bằng 24 không.
- Kích thước tìm kiếm cố định: 6 cặp × 6 phép, rồi 3 cặp × 6, rồi 1 × 6, tức khoảng 6·6 · 3·6 · 6 ≈ 3900 lá. Rất nhỏ.
- **Số thực:** phép chia tạo phân số (ví dụ `8 / (3 - 8/3) = 24`), nên so sánh với 24 bằng sai số `1e-6`, và bỏ qua phép chia cho số gần 0.

### Kiến thức cần có trước

- Quay lui (backtracking) và đệ quy trên danh sách ([46. Permutations](09-quay-lui.md#p0046), [39. Combination Sum](09-quay-lui.md#p0039)).
- Cách so sánh số thực với sai số (epsilon).
- Hiểu biểu thức như một cây nhị phân: lá là số, nút trong là phép toán.

### Ý tưởng và sơ đồ

Một nhánh thành công với `[4, 1, 8, 7]`, cạnh đó là một nhánh phải quay lui:

```mermaid
flowchart TD
    A["[4, 1, 8, 7]"] -- "gộp 8 và 4: 8 - 4 = 4" --> B["[1, 7, 4]"]
    B -- "gộp 7 và 1: 7 - 1 = 6" --> C["[4, 6]"]
    C -- "4 * 6" --> R(["24: thành công"])
    A -- "gộp 4 và 1: 4 + 1 = 5" --> F["[8, 7, 5]"]
    F -- "nếu không nhánh con nào ra 24" --> BT(["quay lui, thử cặp/phép khác"])
```

Khung đệ quy:

```mermaid
flowchart TD
    S["solve(nums)"] --> Q{"Còn 1 số?"}
    Q -- "Có" --> T(["|x - 24| < 1e-6 ?"])
    Q -- "Không" --> P["Chọn cặp (a, b), phần còn lại rest"]
    P --> O["Với mỗi kết quả r của a và b<br/>(bỏ chia cho 0)"]
    O --> REC["solve(rest + [r])"]
    REC -- "true" --> OK(["Trả về true"])
    REC -- "false" --> O
```

### Các bước giải

1. Chuyển bốn lá bài sang số thực.
2. Hàm `solve(nums)`: nếu chỉ còn một số, trả về `|nums[0] - 24| < 1e-6`.
3. Với mọi cặp `i < j`: tạo danh sách kết quả `a+b`, `a-b`, `b-a`, `a*b`, và `a/b`, `b/a` khi mẫu khác 0.
4. Với mỗi kết quả, gọi `solve` trên các số còn lại cộng kết quả; có nhánh đúng thì trả về true.
5. Hết mọi lựa chọn, trả về false.

### Độ phức tạp

- **Thời gian:** O(1), vì luôn có đúng bốn số, cây tìm kiếm có kích thước cố định (vài nghìn lá).
- **Bộ nhớ:** O(1), độ sâu đệ quy tối đa 4.

### Sau bài này bạn nên biết

- Đổi cách nhìn: thay vì sinh **biểu thức** (khó vì ngoặc), hãy mô phỏng **quá trình tính** (gộp hai giá trị một lần). Cách này tự động bao trọn mọi kiểu đặt ngoặc.
- Phép trừ và chia không giao hoán, nên phải thử cả `a - b` và `b - a`, `a / b` và `b / a`.
- Luôn so sánh số thực bằng sai số, và chặn chia cho 0.
- Với không gian tìm kiếm nhỏ cố định, vét cạn có cấu trúc là lời giải tốt nhất.

### Bài nâng cao gợi ý

- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241): liệt kê mọi kết quả của các cách đặt ngoặc, chia để trị theo phép toán.
- [282. Expression Add Operators](09-quay-lui.md#p0282): chèn phép toán giữa các chữ số để đạt đích, quay lui có xử lý thứ tự ưu tiên.
- [46. Permutations](09-quay-lui.md#p0046): hoán vị, nền tảng của việc chọn thứ tự trong quay lui.

### Bài liên quan (cùng tag)

- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Backtracking, Math)
- [1307. Verbal Arithmetic Puzzle](09-quay-lui.md#p1307) (Array, Backtracking, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) (Array, Backtracking, Math)
- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Array, Backtracking, Math)
- [1863. Sum of All Subset XOR Totals](#p1863) (Array, Backtracking, Math)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Backtracking)

---

## <a id="p0693"></a>693. Binary Number with Alternating Bits

**Độ khó:** Dễ · **Tag:** Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-number-with-alternating-bits/) · [Lời giải 4 ngôn ngữ](../../easy/0693-binary-number-with-alternating-bits/)

### Bài toán hỏi gì

Cho một số nguyên dương, kiểm tra trong dạng nhị phân của nó, mọi cặp bit kề nhau có **luôn khác nhau** hay không (như `101` hay `1010`).

### Cách nghĩ

- **Cách trực tiếp:** lấy từng bit từ phải sang trái (`n & 1`, rồi `n >>= 1`), so với bit trước. Tối đa 31 bước, hoàn toàn ổn. Nhưng bài này là dịp tốt để luyện tư duy **xử lý mọi bit cùng lúc**.
- **Câu hỏi then chốt:** "mọi cặp bit kề nhau khác nhau" có thể viết thành phép toán nào trên cả số? So số với **chính nó dịch phải một bit**: bit `i` của `n >> 1` là bit `i + 1` của `n`. Vậy `x = n ^ (n >> 1)` có bit `i` bằng 1 đúng khi bit `i` và bit `i + 1` của `n` khác nhau.
- Nếu `n` xen kẽ, `x` là một **khối toàn bit 1** từ bit 0 tới bit cao nhất của `n`, ví dụ `0b111`. Nếu không, `x` có một "lỗ" bit 0 ở giữa.
- **Kiểm tra một số là khối toàn 1:** cộng thêm 1 thì khối 1 biến thành một lũy thừa của 2 (`0b111 + 1 = 0b1000`), không chung bit nào với số cũ. Vậy điều kiện là `x & (x + 1) == 0`. Đây là anh em của mẹo kiểm tra lũy thừa của 2 `x & (x - 1) == 0`.

### Kiến thức cần có trước

- Các phép bit: AND, XOR, dịch phải.
- Mẹo `x & (x - 1)` xóa bit 1 thấp nhất ([231. Power of Two](#p0231), [191. Number of 1 Bits](#p0191)).

### Ý tưởng và sơ đồ

So sánh `n = 5` (xen kẽ) và `n = 11` (không xen kẽ):

```mermaid
flowchart TD
    A["n = 5 = 101<br/>n >> 1 = 010"] --> B["x = 111"]
    B --> C["x + 1 = 1000<br/>x & (x + 1) = 0"]
    C --> T(["Đúng"])
    D["n = 11 = 1011<br/>n >> 1 = 0101"] --> E["x = 1110"]
    E --> F["x + 1 = 1111<br/>x & (x + 1) = 1110"]
    F --> NO(["Sai"])
```

Với `n = 11`, bit 0 và bit 1 đều là 1, nên bit 0 của `x` là 0: khối 1 bị "thủng", phép kiểm tra phát hiện ngay.

### Các bước giải

1. Tính `x = n ^ (n >> 1)`.
2. Trả về `(x & (x + 1)) == 0`.

### Độ phức tạp

- **Thời gian:** O(1), vài phép bit.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **So một số với chính nó dịch một bit** là cách kiểm tra quan hệ giữa các bit kề nhau trên toàn bộ số chỉ bằng một phép XOR.
- Hai mẹo song sinh: `x & (x - 1) == 0` (x là lũy thừa của 2, hoặc 0) và `x & (x + 1) == 0` (x có dạng `0...0111...1`).
- Cạm bẫy tràn số: với `n` gần `2^31 - 1`, `x + 1` có thể vượt `int`. Trong C# tính bằng `long`; trong JavaScript phép AND 32 bit vẫn cho đúng kết quả.

### Bài nâng cao gợi ý

- [191. Number of 1 Bits](#p0191): đếm bit 1 bằng mẹo `x & (x - 1)`.
- [461. Hamming Distance](#p0461): XOR để tìm các vị trí bit khác nhau giữa hai số.
- [338. Counting Bits](#p0338): dùng quan hệ giữa `i` và `i >> 1` để đếm bit cho mọi số.
- [201. Bitwise AND of Numbers Range](#p0201): tư duy về tiền tố bit chung, khó hơn một bậc.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation)
- [78. Subsets](09-quay-lui.md#p0078) (Bit Manipulation)
- [89. Gray Code](#p0089) (Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Bit Manipulation)
- [136. Single Number](#p0136) (Bit Manipulation)

---

## <a id="p0728"></a>728. Self Dividing Numbers

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/self-dividing-numbers/) · [Lời giải 4 ngôn ngữ](../../easy/0728-self-dividing-numbers/)

### Bài toán hỏi gì

Liệt kê mọi số trong đoạn `[left, right]` chia hết cho từng chữ số của chính nó. Số có chữ số 0 thì không bao giờ thỏa (không chia cho 0 được).

### Cách nghĩ

- Đoạn số nhỏ (tối đa khoảng 10⁴), mỗi số có không quá 5 chữ số, nên **thử trực tiếp** là đủ nhanh. Không cần tìm công thức hay quy luật nào.
- Kỹ năng cần luyện ở đây là **tách chữ số** bằng `% 10` (lấy chữ số cuối) và `// 10` (bỏ chữ số cuối), thay vì đổi sang chuỗi.
- Kiểm tra chữ số 0 **trước** phép chia để tránh lỗi chia cho 0, và dừng sớm ngay khi một chữ số không chia hết.
- Lưu ý phải giữ lại số gốc `x` để chia, còn bản sao `y` thì bị cắt dần.

### Kiến thức cần có trước

- Phép chia lấy dư, chia nguyên.
- Tách chữ số của một số nguyên ([9. Palindrome Number](#p0009), [7. Reverse Integer](#p0007)).

### Ý tưởng và sơ đồ

Kiểm tra một số `x`:

```mermaid
flowchart TD
    S["y = x"] --> Q{"y > 0?"}
    Q -- "Không" --> OK(["x tự chia hết"])
    Q -- "Có" --> D["d = y % 10"]
    D --> Z{"d == 0 hoặc x % d != 0?"}
    Z -- "Có" --> NO(["Loại x"])
    Z -- "Không" --> C["y = y // 10"] --> Q
```

Ví dụ với `x = 128`: các chữ số 8, 2, 1 đều chia hết 128 nên nhận; với `x = 26`: chữ số 6 không chia hết 26 nên loại ngay ở bước đầu.

```mermaid
flowchart LR
    A["128 % 8 = 0"] --> B["128 % 2 = 0"] --> C["128 % 1 = 0"] --> R(["Nhận 128"])
```

### Các bước giải

1. Với mỗi `x` từ `left` tới `right`:
   - `y = x`; trong khi `y > 0`: lấy `d = y % 10`; nếu `d == 0` hoặc `x % d != 0` thì loại `x`; ngược lại `y //= 10`.
   - Không bị loại thì thêm `x` vào kết quả.
2. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O((right - left + 1) · số chữ số), tức O(n log₁₀ right).
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Vòng lặp `% 10` / `// 10` là "dao mổ" tiêu chuẩn cho mọi bài về chữ số.
- Khi miền tìm nhỏ, **vét cạn có kiểm soát** là lời giải đúng đắn; đừng phức tạp hóa.
- Luôn tự hỏi phép chia có thể gặp mẫu số 0 không.

### Bài nâng cao gợi ý

- [202. Happy Number](#p0202): lặp biến đổi trên các chữ số, kết hợp phát hiện chu trình.
- [507. Perfect Number](#p0507): kiểm tra tính chất chia hết với ước số, cần duyệt tới căn bậc hai.
- [258. Add Digits](#p0258): thao tác chữ số dẫn tới một công thức toán gọn.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p0738"></a>738. Monotone Increasing Digits

**Độ khó:** Trung bình · **Tag:** Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/monotone-increasing-digits/) · [Lời giải 4 ngôn ngữ](../../medium/0738-monotone-increasing-digits/)

### Bài toán hỏi gì

Cho số nguyên không âm `n`. Tìm số lớn nhất không vượt quá `n` mà các chữ số của nó **không giảm** khi đọc từ trái sang phải (ví dụ `1234`, `1129`, `999`).

### Cách nghĩ

- **Ngây thơ:** đếm lùi từ `n`, kiểm tra từng số. Khoảng cách tới đáp án có thể rất lớn: với `n = 989999999` đáp án là `899999999`, phải lùi khoảng 90 triệu bước.
- **Câu hỏi then chốt:** muốn số càng lớn càng tốt, ta phải giữ **tiền tố bên trái** của `n` càng dài càng tốt, vì chữ số bên trái có trọng số lớn nhất.
- Giả sử ở vị trí `i` lần đầu có `d[i-1] > d[i]` (một "chỗ tụt"). Tiền tố đến `i-1` không thể giữ nguyên, vì khi đó chữ số tiếp theo phải ≥ `d[i-1]` mà lại không được vượt `d[i]`. Cách tốt nhất là **giảm `d[i-1]` đi 1**: từ đó số đã chắc chắn nhỏ hơn `n`, và mọi chữ số phía sau được tự do, nên ta cho chúng bằng `9` cho lớn nhất.
- **Cái bẫy:** giảm `d[i-1]` có thể tạo chỗ tụt mới với chữ số bên trái nó. Ví dụ `332`: giảm chữ số `3` thứ hai thành `2` thì `3 > 2` lại tụt. Vì thế ta quét **từ phải sang trái**, để việc giảm "lan" dần sang trái, và nhớ vị trí trái nhất đã bị giảm (`mark`). Mọi chữ số từ `mark` trở đi đều thành `9`.
- Đây là một lập luận **tham lam** trên chữ số: mỗi quyết định giữ tối đa phần bên trái, phần bên phải lấp bằng giá trị lớn nhất có thể.

### Kiến thức cần có trước

- Tách một số thành mảng chữ số và ghép lại.
- Ý tưởng so sánh số theo thứ tự từ điển của chữ số (chữ số bên trái quyết định trước).

### Ý tưởng và sơ đồ

Lần theo `n = 332`, quét từ phải sang trái:

```mermaid
flowchart LR
    S["d = 3 3 2<br/>mark = 3"] --> A["i = 2: 3 > 2<br/>giảm d[1]: 3 2 2<br/>mark = 2"]
    A --> B["i = 1: 3 > 2<br/>giảm d[0]: 2 2 2<br/>mark = 1"]
    B --> C["Từ mark trở đi thành 9<br/>2 9 9"]
    C --> R(["Kết quả 299"])
```

Quyết định tại mỗi cặp chữ số kề nhau:

```mermaid
flowchart TD
    X["Xét cặp d[i-1], d[i] (i đi từ phải sang trái)"] --> Q{"d[i-1] > d[i]?"}
    Q -- "Có" --> D["d[i-1] giảm 1<br/>mark = i"] --> N["i giảm 1"]
    Q -- "Không" --> N
    N --> E{"i còn ≥ 1?"}
    E -- "Có" --> X
    E -- "Không" --> F(["Đặt d[mark..] = 9, ghép lại thành số"])
```

Với `n = 10`: chữ số `1` giảm thành `0`, phần sau thành `9`, được `09` tức `9`. Số 0 ở đầu tự biến mất khi đổi sang số nguyên.

### Các bước giải

1. Chuyển `n` thành mảng chữ số `d`, đặt `mark = len(d)`.
2. Với `i` từ `len(d) - 1` xuống `1`: nếu `d[i-1] > d[i]` thì `d[i-1] -= 1` và `mark = i`.
3. Gán `d[j] = 9` với mọi `j ≥ mark`.
4. Ghép mảng chữ số lại thành số và trả về.

### Độ phức tạp

- **Thời gian:** O(d) với d là số chữ số (tối đa 10), mỗi chữ số được xét hằng số lần.
- **Bộ nhớ:** O(d) cho mảng chữ số.

### Sau bài này bạn nên biết

- Với bài "số lớn nhất/nhỏ nhất thỏa điều kiện trên chữ số", hãy nghĩ theo **tiền tố**: giữ tiền tố dài nhất có thể, chỗ phải phá vỡ thì phá ít nhất, phần sau lấp bằng giá trị cực trị (`9` hoặc `0`).
- Khi một thay đổi có thể làm hỏng điều kiện ở phía trước, hãy **quét ngược** để hiệu ứng lan truyền tự nhiên.
- Cẩn thận số 0 ở đầu sau khi giảm chữ số (`10 → 09`).

### Bài nâng cao gợi ý

- [402. Remove K Digits](07-ngan-xep.md#p0402): tham lam trên chữ số với ngăn xếp đơn điệu, xóa chữ số để được số nhỏ nhất.
- [670. Maximum Swap](#p0670): một lần đổi chỗ hai chữ số để được số lớn nhất, cũng nghĩ theo tiền tố.
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316): tham lam theo thứ tự từ điển, giữ tiền tố nhỏ nhất có thể.

### Bài liên quan (cùng tag)

- [670. Maximum Swap](#p0670) (Greedy, Math)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Greedy, Math)
- [910. Smallest Range II](#p0910) (Greedy, Math)
- [976. Largest Perimeter Triangle](#p0976) (Greedy, Math)
- [991. Broken Calculator](#p0991) (Greedy, Math)
- [1217. Minimum Cost to Move Chips to The Same Position](#p1217) (Greedy, Math)

---

## <a id="p0754"></a>754. Reach a Number

**Độ khó:** Trung bình · **Tag:** Math, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/reach-a-number/) · [Lời giải 4 ngôn ngữ](../../medium/0754-reach-a-number/)

### Bài toán hỏi gì

Bạn đứng ở vị trí 0 trên trục số. Ở bước thứ `i` bạn phải đi đúng `i` đơn vị, sang trái hoặc sang phải tùy chọn. Hỏi cần ít nhất bao nhiêu bước để dừng đúng tại vị trí đích.

### Cách nghĩ

- **Ngây thơ:** duyệt BFS trên tập vị trí đạt được sau `k` bước. Tập này lớn lên rất nhanh (khoảng 2^k cách chọn hướng), không khả thi khi đích lên tới 10^9.
- **Đối xứng:** đi tới `-t` cũng khó y như đi tới `t` (chỉ cần đảo mọi hướng), nên chỉ xét `t = |target|`.
- **Câu hỏi then chốt:** nếu cứ đi sang phải cả `k` bước, ta tới `S = 1 + 2 + ... + k`. Đổi hướng bước `j` làm vị trí giảm đúng `2j`. Vậy sau `k` bước, mọi vị trí đạt được đều có dạng `S - 2·(tổng một tập con của {1..k})`.
- Hai hệ quả:
  1. Vị trí cuối luôn **cùng tính chẵn lẻ** với `S`, nên cần `S - t` chẵn.
  2. Mọi số chẵn `2m` với `0 ≤ m ≤ S` đều bớt được, vì tổng các tập con của `{1..k}` phủ kín mọi số từ 0 đến `S`.
- Vậy `k` hợp lệ khi và chỉ khi `S ≥ t` và `S - t` chẵn. Bài toán tìm đường biến thành bài toán **số học thuần túy**: tăng `k` cho tới khi điều kiện đúng.
- Khi `S` vừa vượt `t` mà phần dư lẻ, cộng thêm `k + 1` hoặc `k + 2` chắc chắn làm phần dư đổi sang chẵn trong tối đa hai bước, nên vòng lặp chỉ chạy thêm nhiều nhất 2 lần.

### Kiến thức cần có trước

- Tổng cấp số cộng `1 + 2 + ... + k = k(k+1)/2`.
- Lập luận chẵn lẻ (parity) để chứng minh "không thể".
- Tổng các tập con của `{1, 2, ..., k}` phủ mọi giá trị từ 0 đến `k(k+1)/2`.

### Ý tưởng và sơ đồ

Ví dụ `target = 5`:

```mermaid
flowchart LR
    K1["k = 1, S = 1<br/>S < 5"] --> K2["k = 2, S = 3<br/>S < 5"]
    K2 --> K3["k = 3, S = 6<br/>dư 1: lẻ"]
    K3 --> K4["k = 4, S = 10<br/>dư 5: lẻ"]
    K4 --> K5["k = 5, S = 15<br/>dư 10: chẵn"]
    K5 --> R(["Đảo hướng bước 5:<br/>1+2+3+4-5 = 5"])
```

Phần dư `S - t = 10` chẵn nên cần đảo các bước có tổng `10 / 2 = 5`, ở đây chính là bước 5. Quy tắc dừng gói gọn trong một câu hỏi:

```mermaid
flowchart TD
    A["Tăng k, cộng k vào S"] --> Q{"S ≥ t và<br/>S - t chẵn?"}
    Q -- "Chưa" --> A
    Q -- "Rồi" --> OK(["Trả về k"])
```

### Các bước giải

1. Đặt `t = |target|`, `k = 0`, `S = 0`.
2. Trong khi `S < t` hoặc `S - t` lẻ: tăng `k`, cộng `k` vào `S`.
3. Trả về `k`.

### Độ phức tạp

- **Thời gian:** O(√t), vì `S` tăng theo bình phương của `k` nên `k` chỉ khoảng `√(2t)`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi mỗi bước có hai lựa chọn đối xứng (cộng hoặc trừ), hãy bắt đầu từ cấu hình "tất cả cùng dấu" rồi hỏi: đổi một lựa chọn thì kết quả thay đổi bao nhiêu? Câu trả lời thường là một bội số cố định, dẫn tới lập luận chẵn lẻ.
- Chẵn lẻ là công cụ mạnh để chứng minh một số đáp án nhỏ hơn là **không thể**, từ đó biết đáp án tìm được là nhỏ nhất.
- Đừng quên trường hợp đích âm: tính đối xứng cho phép lấy trị tuyệt đối.
- Ở C#, `Math.Abs(int.MinValue)` tràn số; ở đây đích bị giới hạn nên an toàn, nhưng dùng `long` là thói quen tốt.

### Bài nâng cao gợi ý

- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441): cũng tìm `k` lớn nhất với `k(k+1)/2 ≤ n`, có thể giải bằng tìm kiếm nhị phân hoặc công thức.
- [494. Target Sum](10-quy-hoach-dong.md#p0494): gán dấu cộng hoặc trừ cho từng số để đạt đích; cùng phép biến đổi "tổng trừ hai lần tập con" nhưng các số tùy ý nên cần quy hoạch động.
- [991. Broken Calculator](#p0991): tìm số bước ít nhất bằng cách suy luận ngược từ đích thay vì tìm kiếm.
- [1798. Maximum Number of Consecutive Values You Can Make](11-tham-lam.md#p1798): lập luận "tổng các tập con phủ kín một đoạn liên tiếp", đúng nhận xét then chốt của bài này.

### Bài liên quan (cùng tag)

- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) (Binary Search, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [367. Valid Perfect Square](#p0367) (Binary Search, Math)
- [400. Nth Digit](#p0400) (Binary Search, Math)
- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441) (Binary Search, Math)
- [483. Smallest Good Base](08-tim-kiem-nhi-phan.md#p0483) (Binary Search, Math)

---

## <a id="p0762"></a>762. Prime Number of Set Bits in Binary Representation

**Độ khó:** Dễ · **Tag:** Math, Bit Manipulation, Primality Test · [Đề bài trên LeetCode](https://leetcode.com/problems/prime-number-of-set-bits-in-binary-representation/) · [Lời giải 4 ngôn ngữ](../../easy/0762-prime-number-of-set-bits-in-binary-representation/)

### Bài toán hỏi gì

Đếm trong đoạn số nguyên `[left, right]` có bao nhiêu số mà số bit 1 trong biểu diễn nhị phân của nó là một số nguyên tố.

### Cách nghĩ

- **Ngây thơ:** với mỗi số, đếm bit 1, rồi kiểm tra số đó có nguyên tố không bằng cách thử chia. Cách này đã đủ nhanh, vì đoạn chỉ dài tối đa khoảng 10^4.
- **Quan sát giúp gọn hơn:** `right ≤ 10^6 < 2^20`, nên số bit 1 không vượt quá 20. Các số nguyên tố trong khoảng đó chỉ có tám số: 2, 3, 5, 7, 11, 13, 17, 19. Không cần kiểm tra nguyên tố tổng quát.
- **Mẹo bitmask:** gom tám số nguyên tố vào một số nguyên `mask`, bật bit thứ `p` nếu `p` nguyên tố. Khi đó câu hỏi "số bit 1 có nguyên tố không?" chỉ là đọc một bit: `(mask >> số_bit) & 1`. Giá trị của `mask` là 665772.
- Đếm bit 1 có nhiều cách: hàm có sẵn (`bin(x).count("1")`, `BitOperations.PopCount`) hoặc mẹo `x &= x - 1` xóa bit 1 thấp nhất mỗi vòng.

### Kiến thức cần có trước

- Biểu diễn nhị phân và các phép toán bit `&`, `>>`.
- Mẹo `x & (x - 1)` xóa bit 1 thấp nhất, xem bài [191. Number of 1 Bits](#p0191).
- Định nghĩa số nguyên tố.

### Ý tưởng và sơ đồ

Với đoạn `[6, 10]`:

```mermaid
flowchart LR
    A["6 = 110<br/>2 bit: nguyên tố"] --> B["7 = 111<br/>3 bit: nguyên tố"]
    B --> C["8 = 1000<br/>1 bit: không"]
    C --> D["9 = 1001<br/>2 bit: nguyên tố"]
    D --> E["10 = 1010<br/>2 bit: nguyên tố"]
    E --> R(["Kết quả: 4"])
```

Bảng tra nguyên tố nằm gọn trong một số nguyên:

```mermaid
flowchart TD
    X["Số x"] --> P["Đếm bit 1: c"]
    P --> M["Đọc bit thứ c của mask<br/>mask có bit 2,3,5,7,11,13,17,19"]
    M --> Q{"Bit đó bằng 1?"}
    Q -- "Có" --> Y["Cộng 1 vào kết quả"]
    Q -- "Không" --> N["Bỏ qua"]
```

### Các bước giải

1. Tạo `mask = 665772` (bit `p` bật khi `p` nguyên tố, `p ≤ 19`).
2. Với mỗi `x` từ `left` đến `right`, đếm số bit 1 `c`.
3. Cộng `(mask >> c) & 1` vào kết quả.

### Độ phức tạp

- **Thời gian:** O((right − left) · log right) khi đếm bit bằng vòng lặp, hoặc O(right − left) với lệnh đếm bit của phần cứng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi miền giá trị cần tra rất nhỏ (ở đây là 0..20), hãy dùng bảng tra; một số nguyên 32 bit đã là một bảng tra boolean hoàn chỉnh.
- Luôn đọc ràng buộc để tìm giới hạn ẩn: `right ≤ 10^6` cho biết số bit 1 nhỏ hơn 21.
- Biết các cách đếm bit: hàm thư viện, `x & (x - 1)`, hoặc quy hoạch động `bits[x] = bits[x >> 1] + (x & 1)`.

### Bài nâng cao gợi ý

- [338. Counting Bits](#p0338): đếm bit 1 cho mọi số từ 0 tới n bằng quy hoạch động.
- [204. Count Primes](#p0204): khi miền số nguyên tố lớn, dùng sàng Eratosthenes thay vì bảng tra cố định.
- [461. Hamming Distance](#p0461): đếm bit 1 của `x xor y`.
- [401. Binary Watch](#p0401): liệt kê theo số bit 1 của giờ và phút.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)
- [89. Gray Code](#p0089) (Bit Manipulation, Math)
- [204. Count Primes](#p0204) (Math, Primality Test)
- [231. Power of Two](#p0231) (Bit Manipulation, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Bit Manipulation, Math)

---

## <a id="p0775"></a>775. Global and Local Inversions

**Độ khó:** Trung bình · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/global-and-local-inversions/) · [Lời giải 4 ngôn ngữ](../../medium/0775-global-and-local-inversions/)

### Bài toán hỏi gì

Cho một hoán vị của các số từ 0 đến n-1. "Nghịch thế toàn cục" là mọi cặp vị trí `i < j` mà số đứng trước lớn hơn số đứng sau; "nghịch thế cục bộ" là trường hợp riêng khi hai vị trí kề nhau. Hỏi hai số lượng này có bằng nhau không.

### Cách nghĩ

- **Ngây thơ:** đếm nghịch thế toàn cục bằng hai vòng lặp (O(n²)) hoặc bằng merge sort / cây Fenwick (O(n log n)), đếm cục bộ bằng một lượt, rồi so sánh. Đúng nhưng làm thừa rất nhiều.
- **Quan sát then chốt:** mỗi nghịch thế cục bộ **cũng là** một nghịch thế toàn cục. Vậy hai số bằng nhau khi và chỉ khi **không có nghịch thế "xa"**, tức không có cặp `i < j` với `j ≥ i + 2` mà `nums[i] > nums[j]`. Ta không cần đếm gì cả, chỉ cần kiểm tra sự tồn tại.
- **Câu hỏi tiếp:** với một hoán vị của 0..n-1, khi nào không có nghịch thế xa? Trong mảng đã sắp xếp, số `v` đứng đúng ở chỉ số `v`. Nếu `v` lệch khỏi chỗ của nó **từ 2 ô trở lên** thì chắc chắn có nghịch thế xa:
  - Nếu `v` đứng ở `i ≤ v - 2`: có `v` số nhỏ hơn `v`, nhưng chỉ có `i + 1` vị trí khác `i` với chỉ số ≤ `i + 1`; vậy ít nhất một số nhỏ hơn phải nằm từ `i + 2` trở đi.
  - Nếu `v` đứng ở `i ≥ v + 2`: đối xứng, có một số lớn hơn nằm ở chỉ số ≤ `i - 2`.
- Ngược lại, nếu mọi số chỉ lệch tối đa 1 ô thì mảng chỉ là các cặp kề nhau bị đổi chỗ, nên mọi nghịch thế đều cục bộ.
- Kết luận gọn: **đúng khi và chỉ khi `|nums[i] - i| ≤ 1` với mọi i**. Một lượt duyệt là xong.

### Kiến thức cần có trước

- Khái niệm hoán vị và nghịch thế.
- Lý luận "chuồng chim bồ câu" để chứng minh sự tồn tại.
- (Tùy chọn) cách đếm nghịch thế bằng merge sort, để thấy ta đã tránh được việc gì.

### Ý tưởng và sơ đồ

So sánh hai ví dụ: `[1, 0, 2]` (đúng) và `[1, 2, 0]` (sai):

```mermaid
flowchart LR
    subgraph A["[1, 0, 2]"]
        A0["i=0: 1, lệch 1"] --> A1["i=1: 0, lệch 1"] --> A2["i=2: 2, lệch 0"]
    end
    subgraph B["[1, 2, 0]"]
        B0["i=0: 1, lệch 1"] --> B1["i=1: 2, lệch 1"] --> B2["i=2: 0, lệch 2"]
    end
    A2 --> OK(["Mọi độ lệch ≤ 1: true"])
    B2 --> NO(["Có độ lệch 2: false<br/>cặp (1, 0) cách nhau 2 ô"])
```

Chuỗi suy luận rút gọn bài toán:

```mermaid
flowchart TD
    Q1["Cục bộ ⊆ Toàn cục"] --> Q2{"Có nghịch thế cách ≥ 2 ô?"}
    Q2 -- "Có" --> F(["Hai số khác nhau"])
    Q2 -- "Không" --> T(["Hai số bằng nhau"])
    Q2 -.-> E["Tương đương:<br/>có số lệch chỗ ≥ 2?"]
```

### Các bước giải

1. Duyệt `i` từ 0 đến n-1.
2. Nếu `|nums[i] - i| > 1`, trả về false.
3. Hết vòng lặp, trả về true.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đề hỏi "hai số đếm có bằng nhau không" và một tập **chứa** tập kia, hãy chuyển thành "phần chênh lệch có rỗng không": kiểm tra sự tồn tại thường dễ hơn đếm.
- Dữ liệu là **hoán vị của 0..n-1** là gợi ý mạnh: giá trị và chỉ số liên hệ trực tiếp với nhau.
- Một cách khác cũng O(n): duyệt từ phải sang, giữ giá trị nhỏ nhất của đoạn từ `i + 2` trở đi và kiểm tra `nums[i]` có lớn hơn nó không. Cách này không cần tính chất hoán vị.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): thật sự phải đếm nghịch thế cho từng vị trí, dùng merge sort hoặc cây Fenwick.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp nghịch thế có điều kiện, kỹ thuật merge sort.
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769): cũng khai thác quan hệ giá trị và chỉ số của hoán vị 0..n-1.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p0779"></a>779. K-th Symbol in Grammar

**Độ khó:** Trung bình · **Tag:** Math, Bit Manipulation, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/k-th-symbol-in-grammar/) · [Lời giải 4 ngôn ngữ](../../medium/0779-k-th-symbol-in-grammar/)

### Bài toán hỏi gì

Hàng 1 là `0`. Mỗi hàng sau được tạo từ hàng trước bằng cách thay mỗi `0` bằng `01` và mỗi `1` bằng `10`. Hỏi ký hiệu thứ k (đánh số từ 1) của hàng n là gì.

### Cách nghĩ

- **Ngây thơ:** sinh thật các hàng. Hàng n dài 2ⁿ⁻¹ ký tự; với n = 30 là khoảng nửa tỷ ký tự, không khả thi.
- **Quan sát 1: đây là một cây nhị phân đầy đủ.** Ký hiệu ở vị trí p (đánh số từ 0) của một hàng sinh ra hai con ở vị trí `2p` và `2p + 1` của hàng dưới. Con trái **giữ nguyên** ký hiệu của cha, con phải **đảo** ký hiệu.
- Vậy để biết ký hiệu ở vị trí p, ta chỉ cần biết **đường đi từ gốc xuống p** rẽ phải bao nhiêu lần. Mỗi lần rẽ phải là một lần đảo bit.
- **Quan sát 2: đường đi đó chính là biểu diễn nhị phân của p.** Đọc các bit của `p = k - 1` từ cao xuống thấp: bit 0 là rẽ trái, bit 1 là rẽ phải (vì vị trí con là `2p + bit`).
- Kết hợp lại: bắt đầu từ `0`, đảo một lần cho mỗi bit 1 của `k - 1`. **Đáp án là tính chẵn lẻ của số bit 1 trong `k - 1`.** Thú vị là n không ảnh hưởng tới đáp án, nó chỉ giới hạn k.
- Cách đệ quy phổ biến (ký hiệu thứ k của hàng n bằng ký hiệu của cha ở hàng n-1, đảo nếu k là con phải) cũng đúng, O(n); cách đếm bit chỉ là đệ quy đó "trải phẳng" ra.

### Kiến thức cần có trước

- Biểu diễn nhị phân, phép dịch bit và AND.
- Cây nhị phân đánh số theo mảng: con của p là `2p` và `2p + 1` (đánh số từ 0).
- Đếm số bit 1: [191. Number of 1 Bits](#p0191).

### Ý tưởng và sơ đồ

Cây của 4 hàng đầu (nhãn là ký hiệu, chỉ số trong hàng ghi sau dấu @):

```mermaid
flowchart TD
    R["0 @0"] --> A["0 @0"]
    R --> B["1 @1"]
    A --> A0["0 @0"]
    A --> A1["1 @1"]
    B --> B0["1 @2"]
    B --> B1["0 @3"]
    A1 --> X0["1 @2"]
    A1 --> X1["0 @3"]
    B1 --> Y0["0 @6"]
    B1 --> Y1["1 @7"]
```

Ví dụ n = 4, k = 8: `k - 1 = 7 = 111₂`, rẽ phải 3 lần, đảo 3 lần:

```mermaid
flowchart LR
    S["Gốc: 0"] -- "bit 1: rẽ phải, đảo" --> P1["1"]
    P1 -- "bit 1: rẽ phải, đảo" --> P2["0"]
    P2 -- "bit 1: rẽ phải, đảo" --> P3(["1"])
```

Hàng 4 thật sự là `01101001`, ký hiệu thứ 8 là `1`, khớp.

### Các bước giải

1. Tính `x = k - 1`.
2. Đếm số bit 1 của `x` (hoặc XOR dồn từng bit).
3. Trả về số đó modulo 2.

### Độ phức tạp

- **Thời gian:** O(log k), hoặc O(1) nếu dùng lệnh popcount của phần cứng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Dãy sinh bằng quy tắc "mỗi phần tử thành hai" là một **cây nhị phân ẩn**; vị trí trong hàng chính là đường đi từ gốc viết bằng nhị phân.
- Đừng sinh dữ liệu hàm mũ; hãy **truy ngược** từ vị trí cần hỏi về gốc.
- Dãy này là **dãy Thue-Morse**: phần tử thứ i bằng tính chẵn lẻ số bit 1 của i.
- Cẩn thận chỉ số: đề đánh số từ 1, công thức dùng `k - 1`.

### Bài nâng cao gợi ý

- [1545. Find Kth Bit in Nth Binary String](#p1545): chuỗi sinh đệ quy có đảo và lật ngược, cũng giải bằng truy ngược.
- [338. Counting Bits](#p0338): tính số bit 1 cho mọi số từ 0 đến n bằng quy hoạch động trên bit.
- [191. Number of 1 Bits](#p0191): các cách đếm bit 1 hiệu quả.

### Bài liên quan (cùng tag)

- [231. Power of Two](#p0231) (Bit Manipulation, Math, Recursion)
- [342. Power of Four](#p0342) (Bit Manipulation, Math, Recursion)
- [1611. Minimum One Bit Operations to Make Integers Zero](#p1611) (Bit Manipulation, Math, Recursion)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [50. Pow(x, n)](#p0050) (Math, Recursion)

---

## <a id="p0780"></a>780. Reaching Points

**Độ khó:** Khó · **Tag:** Math, Euclidean Algorithm, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/reaching-points/) · [Lời giải 4 ngôn ngữ](../../hard/0780-reaching-points/)

### Bài toán hỏi gì

Từ điểm `(x, y)` ta được đi tới `(x + y, y)` hoặc `(x, x + y)`. Cho điểm xuất phát `(sx, sy)` và điểm đích `(tx, ty)` (mọi tọa độ đều dương), hỏi có đi tới đích được không.

### Cách nghĩ

- **Ngây thơ:** đi xuôi từ điểm đầu, mỗi bước rẽ hai nhánh, như một cây nhị phân. Độ sâu có thể tới 10⁹ (ví dụ từ (1, 1) tới (10⁹, 1)), không thể duyệt.
- **Câu hỏi then chốt: đi ngược thì sao?** Ở điểm `(tx, ty)` với `tx > ty`, bước cuối cùng **bắt buộc** là cộng `ty` vào tọa độ x, vì nếu cộng vào y thì y phải lớn hơn x. Vậy điểm cha là duy nhất: `(tx - ty, ty)`. Đi ngược **không có nhánh**, chỉ là một con đường duy nhất về gốc.
- Nhưng đi ngược từng bước vẫn chậm: `(10⁹, 1)` cần 10⁹ phép trừ. **Nhận ra thuật toán Euclid:** trừ liên tục số nhỏ khỏi số lớn cho tới khi số lớn nhỏ hơn chính là phép **lấy dư**. Vậy `tx %= ty` gộp cả loạt bước giống nhau thành một.
- **Bẫy:** lấy dư có thể "nhảy qua" điểm xuất phát. Khi `ty == sy` (tọa độ nhỏ đã về đúng giá trị đầu), từ đó chỉ có tx giảm dần theo bước `ty`, nên chỉ cần kiểm tra `(tx - sx) % ty == 0`. Tương tự khi `tx == sx`.
- Nếu `tx == ty` mà chưa phải điểm đầu thì không có cha hợp lệ (cha sẽ có tọa độ 0), trả về false.

### Kiến thức cần có trước

- Thuật toán Euclid tìm ước chung lớn nhất bằng phép lấy dư.
- Tư duy **làm ngược từ đích** khi đi xuôi có nhiều nhánh nhưng đi ngược thì xác định duy nhất.

### Ý tưởng và sơ đồ

Ví dụ `(1, 1) → (3, 5)`, đi ngược từ đích:

```mermaid
flowchart LR
    T["(3, 5)"] -- "ty > tx: ty %= tx, 5 % 3 = 2" --> A["(3, 2)"]
    A -- "tx > ty: tx %= ty, 3 % 2 = 1" --> B["(1, 2)"]
    B -- "ty > tx, tx == sx:<br/>(2 - 1) % 1 == 0" --> R(["true"])
```

Ví dụ cần lấy dư: `(1, 1) → (10⁹, 1)`. Không cần 10⁹ - 1 bước; vì `ty == sy = 1`, kiểm tra ngay `(10⁹ - 1) % 1 == 0`.

Logic của một vòng lặp:

```mermaid
flowchart TD
    L{"tx ≥ sx và ty ≥ sy?"} -- "Không" --> F(["false"])
    L -- "Có" --> E{"(tx, ty) == (sx, sy)?"}
    E -- "Có" --> T(["true"])
    E -- "Không" --> C{"So sánh tx và ty"}
    C -- "tx > ty" --> X{"ty > sy?"}
    X -- "Có" --> XM["tx %= ty"] --> L
    X -- "Không" --> XR(["(tx - sx) % ty == 0"])
    C -- "ty > tx" --> Y{"tx > sx?"}
    Y -- "Có" --> YM["ty %= tx"] --> L
    Y -- "Không" --> YR(["(ty - sy) % tx == 0"])
    C -- "tx == ty" --> F
```

### Các bước giải

1. Lặp khi `tx ≥ sx` và `ty ≥ sy`.
2. Nếu đã trùng điểm đầu, trả về true.
3. Nếu `tx > ty`: khi `ty > sy` thì `tx %= ty`; ngược lại trả về `(tx - sx) % ty == 0`.
4. Nếu `ty > tx`: đối xứng.
5. Nếu `tx == ty`: trả về false.
6. Ra khỏi vòng lặp (một tọa độ đã nhỏ hơn giá trị đầu): trả về false.

### Độ phức tạp

- **Thời gian:** O(log max(tx, ty)), giống thuật toán Euclid.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đi xuôi rẽ nhánh mà đi ngược thì **duy nhất**, hãy làm ngược từ đích.
- Chuỗi phép trừ lặp lại giống nhau = một phép **lấy dư**; đó là bản chất của Euclid.
- Phép tăng tốc luôn cần kiểm tra lại điều kiện dừng: lấy dư có thể nhảy qua đích, nên phải xử lý riêng khi một tọa độ đã chạm giá trị đầu.
- Tọa độ tới 10⁹ vẫn vừa kiểu int 32 bit vì ta chỉ trừ và lấy dư, không cộng.

### Bài nâng cao gợi ý

- [991. Broken Calculator](#p0991): cũng làm ngược từ đích để biến lựa chọn thành quyết định duy nhất.
- [365. Water and Jug Problem](#p0365): khả năng đạt được một lượng nước quy về ước chung lớn nhất.
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914): ứng dụng trực tiếp của ước chung lớn nhất.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [365. Water and Jug Problem](#p0365) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [592. Fraction Addition and Subtraction](#p0592) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [1071. Greatest Common Divisor of Strings](04-xu-ly-chuoi.md#p1071) (Euclidean Algorithm, Greatest Common Divisor, Math)
- [1201. Ugly Number III](#p1201) (Euclidean Algorithm, Greatest Common Divisor, Math)

---

## <a id="p0782"></a>782. Transform to Chessboard

**Độ khó:** Khó · **Tag:** Array, Math, Bit Manipulation, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/transform-to-chessboard/) · [Lời giải 4 ngôn ngữ](../../hard/0782-transform-to-chessboard/)

### Bài toán hỏi gì

Cho một lưới vuông n x n gồm 0 và 1. Mỗi bước được đổi chỗ hai hàng bất kỳ hoặc hai cột bất kỳ. Tìm số bước ít nhất để lưới thành bàn cờ (không có hai ô kề cạnh nào bằng nhau), hoặc -1 nếu không thể.

### Cách nghĩ

- **Ngây thơ:** BFS trên các cấu hình lưới. Số cấu hình là n! x n! (hoán vị hàng x hoán vị cột), quá lớn ngay cả với n = 8.
- **Câu hỏi đúng: phép đổi hàng/cột giữ nguyên điều gì?** Đổi hàng chỉ sắp xếp lại các hàng; đổi cột hoán vị các phần tử **trong mọi hàng theo cùng một cách**. Vì vậy:
  1. Hai hàng giống nhau (hoặc bù nhau) thì mãi giống nhau (hoặc bù nhau).
  2. Số bit 1 trong mỗi hàng, mỗi cột không đổi.
- **Bàn cờ trông như thế nào?** Chỉ có **hai loại hàng**, loại này là phần bù của loại kia, xen kẽ nhau. Nên lưới ban đầu cũng phải chỉ có hai loại hàng bù nhau. Cách kiểm tra gọn: mọi ô phải thỏa `board[0][0] ^ board[i][0] ^ board[0][j] ^ board[i][j] == 0`, tức hàng i hoặc bằng hàng 0, hoặc là phần bù của nó.
- Thêm điều kiện đếm: hàng 0 phải có số bit 1 là `n/2` (n chẵn) hoặc `(n-1)/2` hay `(n+1)/2` (n lẻ); cột 0 cũng vậy. Khi đó số hàng mỗi loại cũng cân bằng.
- **Tách đôi bài toán:** khi hai điều kiện trên thỏa, thứ tự cột chỉ phụ thuộc hàng 0, thứ tự hàng chỉ phụ thuộc cột 0. Đổi hàng không ảnh hưởng tới việc hàng 0 có xen kẽ không (theo cột), và ngược lại. Vậy đáp án = (số bước sửa hàng 0 thành xen kẽ) + (số bước sửa cột 0 thành xen kẽ).
- **Sửa một dãy 0/1 thành xen kẽ bằng đổi chỗ:** đếm số vị trí sai so với mẫu `1010...`; mỗi lần đổi chỗ sửa đúng hai vị trí sai (một chỗ thừa 1, một chỗ thừa 0), nên số bước = số sai / 2.
  - n chẵn: được chọn mẫu `1010...` hoặc `0101...`, lấy `min(miss, n - miss)`.
  - n lẻ: chỉ một mẫu có đúng số bit 1; đó là mẫu cho số sai **chẵn**. Nếu `miss` lẻ thì dùng `n - miss`.

### Kiến thức cần có trước

- Phép XOR và tính chất `a ^ a = 0`.
- Tư duy **bất biến** dưới phép biến đổi (như [777. Swap Adjacent in LR String](02-hai-con-tro.md#p0777)).
- Đếm số lần đổi chỗ tối thiểu để đưa dãy về mẫu cho trước.

### Ý tưởng và sơ đồ

Chuỗi kiểm tra và tính toán:

```mermaid
flowchart TD
    A["Kiểm tra: mọi hàng bằng hàng 0<br/>hoặc là phần bù của hàng 0"] -- "Sai" --> F(["-1"])
    A -- "Đúng" --> B{"Số bit 1 ở hàng 0 và cột 0<br/>bằng n/2 hoặc (n+1)/2?"}
    B -- "Không" --> F
    B -- "Có" --> C["Đếm colMiss trên hàng 0<br/>đếm rowMiss trên cột 0<br/>so với mẫu 1010..."]
    C --> D{"n lẻ?"}
    D -- "Có" --> E["Số sai lẻ thì thay bằng n - số sai"]
    D -- "Không" --> G["Lấy min(số sai, n - số sai)"]
    E --> R(["(colMiss + rowMiss) / 2"])
    G --> R
```

Ví dụ 4 x 4: hàng 0 là `0110`, cột 0 là `0011`:

```mermaid
flowchart LR
    H["Hàng 0: 0110<br/>so với 1010: sai ở vị trí 0, 1<br/>colMiss = 2 → min(2, 2) = 2"] --> S["2 / 2 = 1 lần đổi cột"]
    V["Cột 0: 0011<br/>so với 1010: sai ở vị trí 0, 3<br/>rowMiss = 2 → min(2, 2) = 2"] --> T["2 / 2 = 1 lần đổi hàng"]
    S --> R(["Tổng 2 bước"])
    T --> R
```

### Các bước giải

1. Với mọi `i, j`, nếu `board[0][0] ^ board[i][0] ^ board[0][j] ^ board[i][j]` bằng 1 thì trả về -1.
2. Đếm số bit 1 ở hàng 0 và cột 0; nếu một trong hai nằm ngoài `[n/2, (n+1)/2]` (chia nguyên) thì trả về -1.
3. `colMiss` = số `j` có `board[0][j] == j % 2`; `rowMiss` = số `i` có `board[i][0] == i % 2`.
4. n lẻ: số nào lẻ thì thay bằng `n` trừ nó. n chẵn: mỗi số lấy `min(x, n - x)`.
5. Trả về `(colMiss + rowMiss) / 2`.

### Độ phức tạp

- **Thời gian:** O(n²) cho bước kiểm tra tính nhất quán; phần còn lại O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi không gian trạng thái khổng lồ, hãy tìm **bất biến** để loại trường hợp vô nghiệm và **tách bài toán** thành các phần độc lập.
- Phép đổi hàng và đổi cột **giao hoán** về tác dụng, nên có thể xử lý riêng.
- Đưa dãy 0/1 về mẫu xen kẽ: số lần đổi chỗ = số vị trí sai / 2, và phải chú ý tính chẵn lẻ khi n lẻ.
- Lỗi hay gặp: quên kiểm tra số bit 1, dẫn tới trả về số bước cho một lưới thực ra vô nghiệm.

### Bài nâng cao gợi ý

- [861. Score After Flipping Matrix](11-tham-lam.md#p0861): thao tác trên cả hàng và cột, tham lam theo từng chiều.
- [765. Couples Holding Hands](11-tham-lam.md#p0765): đếm số lần đổi chỗ tối thiểu, lập luận theo chu trình.
- [1284. Minimum Number of Flips to Convert Binary Matrix to Zero Matrix](14-do-thi-bfs-dfs.md#p1284): lưới nhỏ nên BFS trên trạng thái, đối lập với cách dùng bất biến ở bài này.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math, Matrix)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation, Math)
- [477. Total Hamming Distance](#p0477) (Array, Bit Manipulation, Math)
- [805. Split Array With Same Average](#p0805) (Array, Bit Manipulation, Math)
- [810. Chalkboard XOR Game](#p0810) (Array, Bit Manipulation, Math)
- [832. Flipping an Image](02-hai-con-tro.md#p0832) (Array, Bit Manipulation, Matrix)

---

## <a id="p0788"></a>788. Rotated Digits

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/rotated-digits/) · [Lời giải 4 ngôn ngữ](../../medium/0788-rotated-digits/)

### Bài toán hỏi gì

Khi xoay một số 180 độ, các chữ số 0, 1, 8 giữ nguyên, 2 đổi với 5, 6 đổi với 9, còn 3, 4, 7 thì không còn là chữ số. Một số là "tốt" nếu xoay xong vẫn hợp lệ và **khác** số ban đầu. Đếm các số tốt từ 1 đến `n`.

### Cách nghĩ

- **Đọc kỹ điều kiện:** xoay từng chữ số tại chỗ (không đảo thứ tự), nên số tốt khi và chỉ khi: **không có** chữ số nào trong {3, 4, 7} và **có ít nhất một** chữ số trong {2, 5, 6, 9}. Câu hỏi trở thành phân loại chữ số, không cần thực sự xoay.
- **Ngây thơ:** với mỗi số, duyệt các chữ số của nó. O(n log n), với n ≤ 10⁴ là đủ nhanh.
- **Câu hỏi then chốt để làm gọn hơn:** tính chất "tốt" có **ghép được từ phần nhỏ hơn** không? Có. Mỗi số thuộc một trong ba loại: hỏng (0), giữ nguyên (1), tốt (2). Số `x` gồm phần đầu `x / 10` và chữ số cuối `x % 10`; loại của `x` suy ra từ loại hai phần:
  - một phần hỏng thì `x` hỏng;
  - nếu không, loại của `x` là **giá trị lớn hơn** trong hai loại (chỉ cần một phần "tốt" là đủ khác đi).
- Vì `x / 10 < x`, tính theo thứ tự tăng dần thì phần đầu luôn có sẵn: đó là quy hoạch động trên chính các con số, mỗi số O(1).
- Với `n` cực lớn (ví dụ 10¹⁸) thì cần **digit DP**, nhưng ý tưởng phân loại ba trạng thái vẫn giữ nguyên.

### Kiến thức cần có trước

- Tách chữ số bằng `/ 10` và `% 10`.
- Quy hoạch động đơn giản: giá trị của trạng thái lớn xây từ trạng thái nhỏ đã tính.

### Ý tưởng và sơ đồ

Bảng loại của từng chữ số và cách ghép:

```mermaid
flowchart TD
    D["Chữ số"] --> A["0, 1, 8: loại 1<br/>(giữ nguyên)"]
    D --> B["2, 5, 6, 9: loại 2<br/>(đổi khác)"]
    D --> C["3, 4, 7: loại 0<br/>(hỏng)"]
    X["kind[x] từ kind[x / 10] và kind của x % 10"] --> Q{"Có phần nào loại 0?"}
    Q -- "Có" --> Z(["kind[x] = 0"])
    Q -- "Không" --> M(["kind[x] = max của hai loại"])
```

Ví dụ vài số:

```mermaid
flowchart LR
    N1["18: 1 và 8<br/>max(1, 1) = 1<br/>không tốt"] --> N2["25: 2 và 5<br/>max(2, 2) = 2<br/>tốt"]
    N2 --> N3["21: 2 và 1<br/>max(2, 1) = 2<br/>tốt"]
    N3 --> N4["23: có 3<br/>loại 0<br/>hỏng"]
```

### Các bước giải

1. Bảng loại chữ số: `[1, 1, 2, 0, 0, 2, 2, 0, 1, 2]` cho 0..9.
2. Duyệt `x` từ 0 đến `n`: nếu `x < 10` lấy từ bảng; nếu không, ghép `kind[x / 10]` với loại của `x % 10` theo quy tắc trên.
3. Đếm các `x ≥ 1` có loại 2.

### Độ phức tạp

- **Thời gian:** O(n), mỗi số tính trong O(1).
- **Bộ nhớ:** O(n) cho mảng `kind`.

### Sau bài này bạn nên biết

- Dịch đề thành **điều kiện trên tập chữ số** trước khi code: thường biến bài "mô phỏng" thành bài "đếm".
- Mẫu **trạng thái ba mức** (hỏng / trung tính / đạt) kết hợp bằng `max` có điều kiện xuất hiện nhiều trong digit DP.
- DP trên số nguyên qua `x / 10` là bước đệm tự nhiên trước khi học digit DP cho `n` rất lớn.
- Cẩn thận: số 0 không được tính (đếm từ 1), và số giữ nguyên như 818 không phải số tốt.

### Bài nâng cao gợi ý

- [902. Numbers At Most N Given Digit Set](#p0902): đếm số ≤ N chỉ dùng các chữ số cho trước, digit DP cơ bản.
- [233. Number of Digit One](#p0233): đếm theo từng vị trí chữ số với N tới 10⁹.
- [357. Count Numbers with Unique Digits](#p0357): đếm tổ hợp theo số chữ số.
- [600. Non-negative Integers without Consecutive Ones](10-quy-hoach-dong.md#p0600): digit DP trên biểu diễn nhị phân.

### Bài liên quan (cùng tag)

- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070) (Dynamic Programming, Math)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Dynamic Programming, Math)
- [233. Number of Digit One](#p0233) (Dynamic Programming, Math)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math)
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264) (Dynamic Programming, Math)

---

## <a id="p0789"></a>789. Escape The Ghosts

**Độ khó:** Trung bình · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/escape-the-ghosts/) · [Lời giải 4 ngôn ngữ](../../medium/0789-escape-the-ghosts/)

### Bài toán hỏi gì

Bạn đứng ở gốc tọa độ của một lưới vô hạn và muốn tới một ô đích; có vài con ma ở các vị trí khác. Mỗi lượt mọi người cùng lúc đi một bước theo bốn hướng hoặc đứng yên. Hỏi bạn có chắc chắn tới được đích mà không bao giờ đứng cùng ô với con ma nào không, khi ma đi tối ưu.

### Cách nghĩ

- **Ngây thơ:** mô phỏng trò rượt đuổi, xét mọi chiến lược của ma. Không gian trạng thái vô hạn, không khả thi.
- **Đổi góc nhìn:** đừng nghĩ ma đuổi theo bạn, hãy nghĩ ma **chặn ở đích**. Nếu một con ma tới đích nhanh bằng hoặc nhanh hơn bạn, nó chỉ cần đến đó rồi đứng yên chờ: bạn không bao giờ vào đích an toàn.
- **Chiều ngược lại:** nếu mọi con ma đều xa đích **hơn hẳn** bạn, bạn đi thẳng theo một đường ngắn nhất. Giả sử có con ma gặp bạn ở ô `P` giữa đường; từ `P` nó đi tiếp đúng phần đường còn lại của bạn và tới đích không muộn hơn bạn, tức là khoảng cách của nó tới đích không lớn hơn của bạn: mâu thuẫn. Vậy không con ma nào chặn được giữa đường.
- Trên lưới đi bốn hướng, số bước ngắn nhất giữa hai ô là **khoảng cách Manhattan** `|x1 - x2| + |y1 - y2|`.
- Kết luận: chỉ cần so sánh khoảng cách. Một bài "trò chơi" trở thành một phép so sánh nhờ tìm đúng **bất biến**.

### Kiến thức cần có trước

- Khoảng cách Manhattan trên lưới.
- Lập luận phản chứng đơn giản cho bài trò chơi hai bên.

### Ý tưởng và sơ đồ

Quy trình quyết định:

```mermaid
flowchart TD
    S["d_me = |tx| + |ty|"] --> L["Với mỗi con ma (gx, gy)"]
    L --> D["d_g = |gx - tx| + |gy - ty|"]
    D --> Q{"d_g ≤ d_me?"}
    Q -- "Có" --> F(["Thua: ma chờ sẵn ở đích"])
    Q -- "Không" --> N["Xét con ma tiếp theo"] --> L
    N -- "Hết ma" --> T(["Thắng"])
```

Vì sao ma không thể chặn giữa đường khi nó xa đích hơn:

```mermaid
flowchart LR
    M["Ma gặp bạn tại P<br/>sau t bước"] --> P["Từ P, ma đi tiếp<br/>đường còn lại của bạn"]
    P --> R["Ma tới đích sau<br/>đúng d_me bước"]
    R --> C(["Trái với giả thiết<br/>d_g > d_me"])
```

### Các bước giải

1. Tính khoảng cách của bạn tới đích: `|tx| + |ty|`.
2. Với mỗi con ma, tính khoảng cách Manhattan của nó tới đích.
3. Nếu có con ma nào không xa hơn bạn (≤), trả về sai; nếu không, trả về đúng.

### Độ phức tạp

- **Thời gian:** O(g) với g là số con ma.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài rượt đuổi hoặc trò chơi, hãy tìm **điểm then chốt** mà đối thủ chỉ cần chiếm trước (ở đây là ô đích), thay vì mô phỏng.
- Dấu bằng quan trọng: tới đích **cùng lúc** với ma vẫn là thua, nên phép so sánh là `≤`.
- Lập luận "nếu gặp giữa đường thì cũng tới đích sớm" là kỹ thuật chứng minh hay dùng cho bài đường đi ngắn nhất.

### Bài nâng cao gợi ý

- [1266. Minimum Time Visiting All Points](#p1266): khoảng cách trên lưới khi được đi chéo (khoảng cách Chebyshev).
- [292. Nim Game](#p0292): bài trò chơi giải bằng một quan sát toán học thay vì mô phỏng.
- [877. Stone Game](10-quy-hoach-dong.md#p0877): lại một bài trò chơi có lời giải gọn nhờ nhìn ra chiến lược bất biến.
- [1584. Min Cost to Connect All Points](14-do-thi-bfs-dfs.md#p1584): dùng khoảng cách Manhattan làm trọng số cạnh cho cây khung nhỏ nhất.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p0793"></a>793. Preimage Size of Factorial Zeroes Function

**Độ khó:** Khó · **Tag:** Math, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/) · [Lời giải 4 ngôn ngữ](../../hard/0793-preimage-size-of-factorial-zeroes-function/)

### Bài toán hỏi gì

Gọi `z(x)` là số chữ số 0 ở cuối của `x!`. Cho `k`, hỏi có bao nhiêu số nguyên không âm `x` thỏa `z(x) = k`.

### Cách nghĩ

- **Nền tảng từ [172. Factorial Trailing Zeroes](#p0172):** số 0 ở cuối `x!` đến từ các cặp 2·5, và thừa số 5 hiếm hơn, nên `z(x) = x/5 + x/25 + x/125 + ...` (chia nguyên).
- **Ngây thơ:** duyệt `x` từ 0 cho tới khi `z(x)` vượt `k`. Với `k` tới 10⁹ thì `x` cỡ 4·10⁹: quá chậm.
- **Quan sát 1:** `z(x)` **không giảm** khi `x` tăng. Nên tập các `x` có `z(x) = k` là một **đoạn liên tục** (có thể rỗng).
- **Quan sát 2:** đoạn đó chính là từ "`x` đầu tiên có `z(x) ≥ k`" tới trước "`x` đầu tiên có `z(x) ≥ k + 1`". Đây đúng là cặp **lower bound / upper bound** quen thuộc, chỉ khác là áp lên một hàm đơn điệu thay vì một mảng.
- **Quan sát 3:** `z` chỉ thay đổi khi `x` qua một bội của 5, nên đáp án chỉ có thể là **5 hoặc 0**. Đáp án 0 xảy ra khi `z` **nhảy cóc** qua `k`, ví dụ tại `x = 25` có thêm hai thừa số 5 nên `z` đi thẳng từ 4 lên 6 và không `x` nào có đúng 5 số 0.
- **Cận trên cho tìm kiếm:** `z(5t) ≥ 5t/5 = t`, nên `x` cần tìm nằm trong `[0, 5t]`.

### Kiến thức cần có trước

- Đếm số 0 cuối của giai thừa: [172. Factorial Trailing Zeroes](#p0172).
- Tìm kiếm nhị phân dạng "giá trị nhỏ nhất thỏa điều kiện": [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034), [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Nhận diện hàm đơn điệu để áp dụng tìm kiếm nhị phân trên miền giá trị.

### Ý tưởng và sơ đồ

Đồ thị bậc thang của `z(x)` quanh chỗ nhảy cóc:

```mermaid
flowchart LR
    A["x = 20..24<br/>z = 4"] --> B["x = 25..29<br/>z = 6"]
    B --> C["x = 30..34<br/>z = 7"]
    N["Không x nào có z = 5"] -.-> B
```

Quy trình tính đáp án:

```mermaid
flowchart TD
    K["Nhận k"] --> L1["lo = first(k)<br/>x nhỏ nhất có z(x) ≥ k"]
    K --> L2["hi = first(k + 1)<br/>x nhỏ nhất có z(x) ≥ k + 1"]
    L1 --> D["Đáp án = hi - lo"]
    L2 --> D
    D --> R(["5 nếu k đạt được, 0 nếu z nhảy qua k"])
```

Ví dụ `k = 5`: `first(5) = 25` và `first(6) = 25`, đáp án 0. Với `k = 3`: `first(3) = 15`, `first(4) = 20`, đáp án 5 (các số 15..19).

### Các bước giải

1. Viết hàm `z(x)`: liên tục chia `x` cho 5 và cộng thương.
2. Viết `first(t)`: tìm nhị phân trên `[0, 5t]` giá trị nhỏ nhất có `z(x) ≥ t`.
3. Trả về `first(k + 1) - first(k)`.

### Độ phức tạp

- **Thời gian:** O(log² k): hai lần tìm nhị phân trên miền cỡ 5k, mỗi bước tính `z` mất O(log k).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Đếm số `x` với `f(x) = k`" khi `f` đơn điệu luôn đưa về **hiệu hai lower bound**: `first(k + 1) - first(k)`.
- Tìm kiếm nhị phân không cần mảng: chỉ cần một hàm đơn điệu và một cận trên đúng.
- Cẩn thận tràn số: `5·(k + 1)` vượt `int` 32 bit khi `k` cỡ 10⁹, trong C# phải dùng `long`.

### Bài nâng cao gợi ý

- [878. Nth Magical Number](08-tim-kiem-nhi-phan.md#p0878): tìm nhị phân trên đáp án với hàm đếm dựa trên bao hàm loại trừ.
- [1201. Ugly Number III](#p1201): tương tự, đếm bội của ba số bằng bao hàm loại trừ.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): tìm nhị phân trên đáp án với hàm kiểm tra tham lam.
- [875. Koko Eating Bananas](08-tim-kiem-nhi-phan.md#p0875): bài nhập môn của mẫu "tìm giá trị nhỏ nhất thỏa điều kiện đơn điệu".

### Bài liên quan (cùng tag)

- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) (Binary Search, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [367. Valid Perfect Square](#p0367) (Binary Search, Math)
- [400. Nth Digit](#p0400) (Binary Search, Math)
- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441) (Binary Search, Math)
- [483. Smallest Good Base](08-tim-kiem-nhi-phan.md#p0483) (Binary Search, Math)

---

## <a id="p0805"></a>805. Split Array With Same Average

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Dynamic Programming, Bit Manipulation, Meet in the Middle, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/split-array-with-same-average/) · [Lời giải 4 ngôn ngữ](../../hard/0805-split-array-with-same-average/)

### Bài toán hỏi gì

Hỏi có thể chia mảng (tối đa 30 số) thành **hai nhóm khác rỗng** sao cho trung bình cộng của hai nhóm bằng nhau hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con, 2³⁰ ≈ 10⁹ trường hợp, quá chậm.
- **Quan sát toán học 1:** nếu nhóm A có trung bình bằng trung bình chung của cả mảng thì nhóm còn lại cũng vậy (tổng và số phần tử "trừ đi" vẫn giữ tỉ lệ). Vậy chỉ cần tìm **một** tập con khác rỗng, không phải toàn bộ, có trung bình bằng trung bình chung.
- **Quan sát toán học 2:** dịch mọi số để trung bình chung bằng 0. Thay `x` bằng `x·n - total` (nhân với n để tránh số thực). Khi đó "trung bình bằng trung bình chung" tương đương **tổng bằng 0**. Bài toán trở thành: có tập con khác rỗng, khác toàn bộ, tổng bằng 0 không?
- **Quan sát thuật toán:** 30 phần tử là con số kinh điển của **gặp nhau ở giữa** (meet in the middle): chia đôi, mỗi nửa 15 phần tử chỉ có 2¹⁵ = 32768 tổng con. Một tập con của cả mảng = một tập con của nửa trái ghép một tập con của nửa phải, nên ta tìm tổng `s` bên trái và `-s` bên phải bằng bảng băm.
- **Cái bẫy:** không được chọn rỗng, cũng không được chọn toàn bộ mảng. Cách xử lý gọn: chấp nhận tổng 0 từ riêng một nửa (khác rỗng); khi ghép hai bên thì loại tập "đầy" ở mỗi nửa. Một cặp có dùng nửa đầy thì phần bù của nó nằm gọn trong một nửa, và đã được phát hiện ở bước "riêng một nửa".

### Kiến thức cần có trước

- Duyệt tập con bằng mặt nạ bit, như [78. Subsets](09-quay-lui.md#p0078).
- Bảng băm để tra phần bù, như [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Bài tổng tập con: [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416).

### Ý tưởng và sơ đồ

Biến đổi bài toán:

```mermaid
flowchart LR
    A["Hai nhóm cùng trung bình"] --> B["Một tập con có trung bình<br/>bằng trung bình chung"]
    B --> C["Dịch x thành x·n - total"]
    C --> D["Tập con khác rỗng, khác toàn bộ<br/>có tổng bằng 0"]
    D --> E["Gặp nhau ở giữa:<br/>tổng trái s, tổng phải -s"]
```

Ví dụ `[1, 2, 3]`: `n = 3`, `total = 6`, giá trị dịch là `[-3, 0, 3]`. Trái `[-3]`, phải `[0, 3]`.

```mermaid
flowchart TD
    L["Nửa trái: tập con khác rỗng<br/>{-3}: tổng -3 (là tập đầy, không lưu)"] --> R1["Nửa phải: {0} có tổng 0"]
    R1 --> OK(["Tìm thấy: nhóm [2] có trung bình 2<br/>bằng trung bình [1, 3]"])
```

Cách tính tổng mọi mặt nạ trong O(1) mỗi cái: `sums[mask] = sums[mask bỏ bit thấp nhất] + giá trị của bit đó`.

### Các bước giải

1. Nếu `n < 2`, trả về false. Dịch mọi giá trị: `v = x·n - total`.
2. Chia thành nửa trái (n/2 phần tử đầu) và nửa phải; tính tổng của mọi mặt nạ ở mỗi nửa.
3. Với mỗi mặt nạ trái khác rỗng: tổng bằng 0 thì trả về true; nếu không phải mặt nạ đầy thì lưu tổng vào tập `seen`.
4. Với mỗi mặt nạ phải khác rỗng: tổng bằng 0 thì trả về true; nếu không phải mặt nạ đầy và `-tổng` có trong `seen` thì trả về true.
5. Trả về false.

### Độ phức tạp

- **Thời gian:** O(2^(n/2)), khoảng 65 nghìn phép tính với n = 30.
- **Bộ nhớ:** O(2^(n/2)) cho mảng tổng và tập băm.

### Sau bài này bạn nên biết

- Khi gặp "trung bình bằng nhau", hãy **dịch về trung bình 0** để biến thành bài tổng bằng 0.
- Nhân với n để tránh số thực; giá trị dịch vẫn vừa kiểu `int` (tối đa khoảng 4,5·10⁶ cho tổng một nửa).
- n ≈ 30 đến 40 là tín hiệu của **gặp nhau ở giữa**: 2ⁿ quá lớn nhưng 2^(n/2) thì vừa.
- Cẩn thận với điều kiện "khác rỗng" và "không lấy hết": đó là nơi lời giải hay sai nhất.

### Bài nâng cao gợi ý

- [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416): chia hai nhóm cùng tổng, giải bằng DP tổng con.
- [1755. Closest Subsequence Sum](10-quy-hoach-dong.md#p1755): gặp nhau ở giữa kết hợp sắp xếp và hai con trỏ.
- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035): gặp nhau ở giữa có ràng buộc số phần tử mỗi bên.
- [494. Target Sum](10-quy-hoach-dong.md#p0494): biến đổi bài gán dấu thành bài tổng tập con.

### Bài liên quan (cùng tag)

- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table, Math)
- [1994. The Number of Good Subsets](#p1994) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table, Math)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1655. Distribute Repeating Integers](10-quy-hoach-dong.md#p1655) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)
- [1681. Minimum Incompatibility](10-quy-hoach-dong.md#p1681) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)

---

## <a id="p0810"></a>810. Chalkboard XOR Game

**Độ khó:** Khó · **Tag:** Array, Math, Bit Manipulation, Brainteaser, Game Theory, Zero-Sum Game, Impartial Game · [Đề bài trên LeetCode](https://leetcode.com/problems/chalkboard-xor-game/) · [Lời giải 4 ngôn ngữ](../../hard/0810-chalkboard-xor-game/)

### Bài toán hỏi gì

Trên bảng có một dãy số. Alice và Bob lần lượt xóa một số, Alice đi trước. Ai xóa xong mà XOR của các số còn lại bằng 0 thì thua; ai bắt đầu lượt của mình khi XOR đã bằng 0 thì thắng. Hỏi Alice có thắng không nếu cả hai chơi tối ưu.

### Cách nghĩ

- **Ngây thơ:** minimax trên mọi tập con còn lại, 2ⁿ trạng thái với n tới 1000. Không thể.
- Bài trò chơi có nhãn "Hard" mà lời giải chỉ một dòng thường là dấu hiệu của một **lập luận bất biến**. Hãy thử các trường hợp nhỏ và hỏi: khi nào người đi **không thể tránh** thua?
- **Người đi buộc phải thua** khi mọi nước xóa đều làm XOR thành 0. Gọi XOR hiện tại là `X ≠ 0`. Xóa số `a` cho XOR mới `X ^ a`, bằng 0 khi và chỉ khi `a = X`. Vậy "mọi nước đều thua" nghĩa là **mọi số đều bằng X**.
- Nếu số lượng là **chẵn** và mọi số đều bằng `X`, thì XOR của chúng là 0, mâu thuẫn với `X ≠ 0`. Kết luận: **với số lượng chẵn và XOR khác 0, luôn có nước đi an toàn.**
- Alice bắt đầu với số lượng chẵn thì sau mỗi vòng (Alice xóa một, Bob xóa một) cô ấy lại gặp số lượng chẵn, nên luôn có nước an toàn. Trò chơi phải kết thúc: hoặc Bob làm XOR thành 0, hoặc bảng trống đúng lượt Alice (XOR của tập rỗng là 0) và cô ấy thắng.
- Nếu số lượng **lẻ** và XOR khác 0, sau nước của Alice thì Bob ở vị thế chẵn đó, nên Bob thắng.

### Kiến thức cần có trước

- Phép XOR: giao hoán, kết hợp, `x ^ x = 0`, `x ^ 0 = x`, như trong [136. Single Number](#p0136).
- Tư duy trò chơi đối kháng: vị thế thắng, vị thế thua.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Tính X = XOR mọi số"] --> Q1{"X == 0?"}
    Q1 -- "Có" --> W1(["Alice thắng ngay"])
    Q1 -- "Không" --> Q2{"Số lượng chẵn?"}
    Q2 -- "Có" --> W2(["Alice luôn có nước an toàn, thắng"])
    Q2 -- "Không" --> L(["Bob ở vị thế chẵn, Alice thua"])
```

Vì sao số lượng chẵn luôn có nước an toàn:

```mermaid
flowchart LR
    A["Giả sử mọi nước đều thua"] --> B["Mọi số a đều có X ^ a = 0<br/>tức a = X"]
    B --> C["Số chẵn lần X<br/>XOR lại bằng 0"]
    C --> D(["Mâu thuẫn với X khác 0"])
```

Ví dụ `[1, 1, 2]`: XOR = 2, số lượng lẻ, Alice thua. Thật vậy, xóa 1 còn `[1, 2]` (XOR 3, Bob xóa gì cũng còn một số khác 0, rồi Alice phải xóa số cuối và để lại bảng trống XOR 0, cô ấy thua); xóa 2 còn `[1, 1]` (XOR 0) thì thua ngay.

### Các bước giải

1. Tính XOR của toàn bộ mảng.
2. Trả về `xor == 0` hoặc `len(nums)` chẵn.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với trò chơi có không gian trạng thái khổng lồ, hãy tìm **bất biến** (ở đây là tính chẵn lẻ) thay vì tìm kiếm.
- Câu hỏi "khi nào người đi **bị ép** thua?" thường dễ trả lời hơn "khi nào người đi thắng?".
- Lập luận phản chứng gọn: giả sử mọi nước đều xấu, suy ra cấu trúc đặc biệt, rồi chỉ ra mâu thuẫn.

### Bài nâng cao gợi ý

- [292. Nim Game](#p0292): trò chơi lấy sỏi giải bằng quan sát modulo.
- [877. Stone Game](10-quy-hoach-dong.md#p0877): người đi trước luôn thắng nhờ lập luận chẵn lẻ chỉ số.
- [1025. Divisor Game](#p1025): lại là chẵn lẻ quyết định người thắng.
- [136. Single Number](#p0136): ôn lại tính chất XOR.

### Bài liên quan (cùng tag)

- [292. Nim Game](#p0292) (Brainteaser, Game Theory, Impartial Game, Math)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Array, Game Theory, Math, Zero-Sum Game)
- [877. Stone Game](10-quy-hoach-dong.md#p0877) (Array, Game Theory, Math, Zero-Sum Game)
- [1025. Divisor Game](#p1025) (Brainteaser, Game Theory, Impartial Game, Math)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Game Theory, Math, Zero-Sum Game)
- [1406. Stone Game III](10-quy-hoach-dong.md#p1406) (Array, Game Theory, Math, Zero-Sum Game)

---

## <a id="p0812"></a>812. Largest Triangle Area

**Độ khó:** Dễ · **Tag:** Array, Math, Geometry, Polygons · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-triangle-area/) · [Lời giải 4 ngôn ngữ](../../easy/0812-largest-triangle-area/)

### Bài toán hỏi gì

Cho tối đa 50 điểm phân biệt trên mặt phẳng tọa độ nguyên. Tìm diện tích lớn nhất của tam giác có ba đỉnh là ba điểm trong số đó.

### Cách nghĩ

- **Kích thước nhỏ là gợi ý:** với n ≤ 50, số bộ ba là C(50, 3) = 19600. Thử hết là quá đủ nhanh; không cần thuật toán hình học phức tạp.
- Vấn đề còn lại là **tính diện tích tam giác từ tọa độ** cho gọn và chính xác. Công thức Heron cần căn bậc hai và dễ sai số; cách tốt hơn là **tích có hướng** (công thức dây giày): với hai vectơ cạnh `(x2 - x1, y2 - y1)` và `(x3 - x1, y3 - y1)`, diện tích là một nửa trị tuyệt đối của tích có hướng.
- Tích có hướng của số nguyên là **số nguyên**: giữ "hai lần diện tích" dưới dạng số nguyên, chỉ chia 2 một lần ở cuối. Không có sai số trong lúc so sánh.
- Ba điểm thẳng hàng cho tích có hướng bằng 0, tự nhiên được xử lý đúng.
- Khi n lớn hơn nhiều, tam giác lớn nhất luôn có đỉnh trên **bao lồi**, có thể dùng bao lồi để giảm số điểm; ở đây không cần.

### Kiến thức cần có trước

- Vectơ và tích có hướng 2D: `u × v = ux·vy - uy·vx`.
- Ba vòng lặp lồng nhau với `i < j < k` để duyệt mỗi bộ ba một lần.

### Ý tưởng và sơ đồ

Từ ba điểm tới diện tích:

```mermaid
flowchart LR
    P["P1, P2, P3"] --> U["u = P2 - P1<br/>v = P3 - P1"]
    U --> C["cross = ux·vy - uy·vx"]
    C --> A(["Diện tích = |cross| / 2"])
```

Ví dụ với `(0,0), (2,0), (0,2)`: `u = (2, 0)`, `v = (0, 2)`, `cross = 2·2 - 0·0 = 4`, diện tích 2. Đây là tam giác lớn nhất trong mẫu thử đầu.

```mermaid
flowchart TD
    S["best = 0"] --> L["Duyệt mọi bộ ba i < j < k"]
    L --> T["twice = |cross|"]
    T --> M["best = max(best, twice)"]
    M --> Q{"Còn bộ ba?"}
    Q -- "Có" --> L
    Q -- "Không" --> R(["Trả về best / 2"])
```

### Các bước giải

1. Với mọi bộ ba chỉ số `i < j < k`, tính hai lần diện tích bằng tích có hướng.
2. Giữ giá trị lớn nhất.
3. Trả về giá trị đó chia 2.

### Độ phức tạp

- **Thời gian:** O(n³), khoảng 2·10⁴ bộ ba.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc giới hạn trước: n nhỏ cho phép vét cạn, đừng tối ưu sớm.
- Tích có hướng là công cụ hình học cơ bản nhất: diện tích, hướng quay (trái/phải), kiểm tra thẳng hàng.
- Giữ số nguyên càng lâu càng tốt, chỉ đổi sang số thực ở bước cuối để tránh sai số.

### Bài nâng cao gợi ý

- [149. Max Points on a Line](#p0149): đếm số điểm thẳng hàng nhiều nhất, cũng dùng quan hệ giữa các cặp điểm.
- [587. Erect the Fence](#p0587): dựng bao lồi, cách để xử lý khi số điểm rất lớn.
- [1037. Valid Boomerang](#p1037): kiểm tra ba điểm không thẳng hàng bằng tích có hướng.
- [223. Rectangle Area](#p0223): tính diện tích hợp của hai hình chữ nhật.

### Bài liên quan (cùng tag)

- [587. Erect the Fence](#p0587) (Array, Geometry, Math, Polygons)
- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)
- [883. Projection Area of 3D Shapes](#p0883) (Array, Geometry, Math)
- [892. Surface Area of 3D Shapes](#p0892) (Array, Geometry, Math)

---

## <a id="p0829"></a>829. Consecutive Numbers Sum

**Độ khó:** Khó · **Tag:** Math, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/consecutive-numbers-sum/) · [Lời giải 4 ngôn ngữ](../../hard/0829-consecutive-numbers-sum/)

### Bài toán hỏi gì

Cho số nguyên dương `n`. Đếm xem có bao nhiêu cách viết `n` thành tổng của một hoặc nhiều số nguyên dương **liên tiếp**.

### Cách nghĩ

- **Ngây thơ:** thử mọi điểm bắt đầu `a` từ 1 đến `n` và cộng dần cho tới khi vượt `n`. Với `n = 10⁹` thì quá chậm; ngay cả hai con trỏ trên dãy `1..n` cũng là O(n).
- **Đổi biến cần duyệt:** thay vì duyệt điểm đầu, hãy duyệt **độ dài** `k`. Dãy `k` số liên tiếp bắt đầu từ `a` có tổng `k·a + k(k-1)/2`. Cố định `k` thì `a` bị **ép buộc**: `a = (n - k(k-1)/2) / k`. Vậy với mỗi `k` chỉ cần một phép kiểm tra chia hết.
- **Câu hỏi then chốt:** `k` lớn tới đâu? Vì `a ≥ 1` nên `k(k-1)/2 < n`, tức `k` chỉ khoảng `√(2n)`, cỡ 45 000 khi `n = 10⁹`. Duyệt hết là đủ nhanh.
- **Góc nhìn số học (để hiểu sâu hơn):** đáp án bằng số **ước lẻ** của `n`. Ví dụ `15 = 3 · 5` có bốn ước lẻ `1, 3, 5, 15`, và đúng là có bốn cách. Lời giải duyệt `k` không cần biết điều này, nhưng nó giải thích vì sao lũy thừa của 2 chỉ có một cách.

### Kiến thức cần có trước

- Tổng cấp số cộng: `1 + 2 + … + (k-1) = k(k-1)/2`.
- Phép chia lấy dư để kiểm tra chia hết.
- Ước lượng căn bậc hai để biết vòng lặp chạy bao lâu ([69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069)).

### Ý tưởng và sơ đồ

Một dãy `k` số liên tiếp từ `a` là `k` lần `a` cộng với "phần bậc thang" `0 + 1 + … + (k-1)`:

```mermaid
flowchart LR
    N["n"] --> M["trừ phần bậc thang<br/>rest = n - k(k-1)/2"]
    M --> Q{"rest chia hết cho k?"}
    Q -- "Có" --> Y["a = rest / k ≥ 1<br/>thêm 1 cách"]
    Q -- "Không" --> X["độ dài k không dùng được"]
```

Với `n = 15`:

```mermaid
flowchart TD
    K1["k = 1: rest = 15, 15 / 1 = 15<br/>15"] --> K2["k = 2: rest = 14, a = 7<br/>7 + 8"]
    K2 --> K3["k = 3: rest = 12, a = 4<br/>4 + 5 + 6"]
    K3 --> K4["k = 4: rest = 9, không chia hết"]
    K4 --> K5["k = 5: rest = 5, a = 1<br/>1 + 2 + 3 + 4 + 5"]
    K5 --> K6["k = 6: 6·5/2 = 15 không nhỏ hơn 15<br/>dừng, đáp án 4"]
```

### Các bước giải

1. `count = 0`, `k = 1`.
2. Khi `k(k-1)/2 < n`: tính `rest = n - k(k-1)/2`; nếu `rest % k == 0` thì tăng `count`; tăng `k`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(√n), vì `k` không vượt quá khoảng `√(2n)`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một bài có hai tham số (điểm đầu, độ dài) và cố định một cái thì cái kia bị ép buộc, hãy duyệt **tham số có miền nhỏ hơn**.
- Điều kiện dương (`a ≥ 1`) thường chính là giới hạn vòng lặp.
- Trong C#, `k·(k-1)` có thể vượt `2³¹` ở những vòng cuối; dùng `long`.
- Đếm cách biểu diễn thường dẫn tới đếm ước; nhận ra mối liên hệ này giúp kiểm tra đáp án nhanh.

### Bài nâng cao gợi ý

- [1492. The kth Factor of n](#p1492): duyệt ước tới căn bậc hai.
- [507. Perfect Number](#p0507): tổng các ước, cũng chỉ cần duyệt tới `√n`.
- [1390. Four Divisors](#p1390): đếm và cộng ước cho nhiều số.
- [1952. Three Divisors](#p1952): suy luận về số ước từ cấu trúc của `n`.

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Enumeration, Math)
- [479. Largest Palindrome Product](#p0479) (Enumeration, Math)
- [869. Reordered Power of 2](#p0869) (Enumeration, Math)
- [906. Super Palindromes](#p0906) (Enumeration, Math)
- [970. Powerful Integers](#p0970) (Enumeration, Math)
- [1862. Sum of Floored Pairs](18-mang-cong-don-va-cay-fenwick.md#p1862) (Enumeration, Math)

---

## <a id="p0836"></a>836. Rectangle Overlap

**Độ khó:** Dễ · **Tag:** Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/rectangle-overlap/) · [Lời giải 4 ngôn ngữ](../../easy/0836-rectangle-overlap/)

### Bài toán hỏi gì

Cho hai hình chữ nhật có cạnh song song với trục tọa độ, mỗi hình cho bằng góc dưới trái và góc trên phải. Hỏi chúng có phần chung với **diện tích dương** không; chạm nhau ở cạnh hoặc ở góc không tính.

### Cách nghĩ

- **Cách dễ sai:** liệt kê các kiểu vị trí (góc này nằm trong hình kia, hình này chứa hình kia, cắt hình chữ thập...). Rất dễ sót trường hợp, ví dụ hai hình cắt nhau thành chữ thập mà không góc nào nằm trong hình kia.
- **Câu hỏi then chốt:** một hình chữ nhật song song trục chính là **tích** của một đoạn trên trục x và một đoạn trên trục y. Vậy hai hình chồng nhau khi và chỉ khi hình chiếu trên x chồng nhau **và** hình chiếu trên y chồng nhau. Bài 2D tách thành hai bài 1D.
- **Hai đoạn chồng nhau:** đoạn chung là `[max(đầu trái), min(đầu phải)]`; nó có độ dài dương khi `min(đầu phải) > max(đầu trái)`. Dấu `>` (ngặt) loại trường hợp chỉ chạm nhau.
- Chỉ dùng phép so sánh, không trừ tọa độ, nên không lo tràn số khi tọa độ cỡ ±10⁹.

### Kiến thức cần có trước

- Giao của hai đoạn trên trục số, như ở [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056).
- Tọa độ Descartes và hình chữ nhật song song trục.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["rec1, rec2"] --> X{"min(x2, x2') > max(x1, x1')?"}
    X -- "Không" --> F(["Không chồng nhau"])
    X -- "Có" --> Y{"min(y2, y2') > max(y1, y1')?"}
    Y -- "Không" --> F
    Y -- "Có" --> T(["Chồng nhau"])
```

Ví dụ `[0,0,1,1]` và `[1,0,2,1]`: trên trục x, `min(1, 2) = 1` không lớn hơn `max(0, 1) = 1`, hai hình chỉ chạm nhau theo cạnh `x = 1`, nên kết quả là không.

### Các bước giải

1. `widthOk = min(rec1[2], rec2[2]) > max(rec1[0], rec2[0])`.
2. `heightOk = min(rec1[3], rec2[3]) > max(rec1[1], rec2[1])`.
3. Trả về `widthOk && heightOk`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài hình học song song trục thường tách được theo từng trục.
- Công thức giao hai đoạn `[max(trái), min(phải)]` dùng lại ở rất nhiều bài khoảng.
- Chú ý ngặt hay không ngặt: "chạm" có tính là "chồng" không?
- Ưu tiên so sánh thay cho trừ khi tọa độ lớn để tránh tràn số.

### Bài nâng cao gợi ý

- [223. Rectangle Area](#p0223): tính diện tích hợp, dùng đúng công thức giao theo từng trục.
- [986. Interval List Intersections](02-hai-con-tro.md#p0986): giao của hai danh sách đoạn, bản 1D mở rộng.
- [850. Rectangle Area II](18-mang-cong-don-va-cay-fenwick.md#p0850): diện tích hợp của nhiều hình chữ nhật, cần quét và nén tọa độ.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Geometry, Math)
- [223. Rectangle Area](#p0223) (Geometry, Math)
- [335. Self Crossing](#p0335) (Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Geometry, Math)
- [478. Generate Random Point in a Circle](19-ngau-nhien-va-lay-mau.md#p0478) (Geometry, Math)
- [587. Erect the Fence](#p0587) (Geometry, Math)

---

## <a id="p0858"></a>858. Mirror Reflection

**Độ khó:** Trung bình · **Tag:** Math, Geometry, Number Theory, Least Common Multiple, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/mirror-reflection/) · [Lời giải 4 ngôn ngữ](../../medium/0858-mirror-reflection/)

### Bài toán hỏi gì

Một căn phòng vuông cạnh `p` có bốn tường là gương, ba góc có đầu thu đánh số 0 (đông nam), 1 (đông bắc), 2 (tây bắc). Tia laser bắn từ góc tây nam và chạm tường đông lần đầu ở độ cao `q`. Hỏi tia gặp đầu thu nào trước.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng lần phản xạ: tính điểm chạm tường, đổi hướng, lặp lại cho đến khi rơi đúng một góc. Làm được, nhưng phải xử lý hướng đi, tường trên dưới, và có thể lặp tới `p` lần.
- **Câu hỏi then chốt:** phản xạ có thật sự làm tia "bẻ cong" không? Thay vì bẻ tia, ta **lật căn phòng**: mỗi lần chạm gương, tưởng tượng tia đi thẳng sang một bản sao đối xứng của căn phòng. Khi đó tia là một **đường thẳng** trên một lưới các phòng vuông.
- Trên đường thẳng đó, cứ đi ngang thêm `p` thì leo thêm `q`. Tia chạm một góc của lưới khi độ cao đã leo là bội của `p`, lần đầu tiên tại `L = lcm(p, q)`. Lúc ấy tia đã đi qua `L / q = p / g` chiều rộng phòng và `L / p = q / g` chiều cao phòng (với `g = gcd(p, q)`).
- Góc nào? Chỉ phụ thuộc **tính chẵn lẻ**: mỗi lần qua một phòng, tường đông và tây đổi vai trò, sàn và trần cũng vậy. Số chiều rộng chẵn nghĩa là quay về phía tây; số chiều cao lẻ nghĩa là đang ở phía trên. Vì đã chia cho gcd nên hai số không thể cùng chẵn, góc tây nam (điểm xuất phát) không bao giờ là đáp án.

### Kiến thức cần có trước

- Ước chung lớn nhất, bội chung nhỏ nhất và thuật toán Euclid.
- Tính chẵn lẻ và phép đối xứng (lật hình qua một trục).
- Kỹ thuật "trải phẳng" (unfolding) để biến đường gấp khúc thành đường thẳng.

### Ý tưởng và sơ đồ

Bảng quyết định sau khi rút gọn `widths = p / g`, `heights = q / g`:

```mermaid
flowchart TD
    A["g = gcd(p, q)<br/>widths = p / g, heights = q / g"] --> B{"widths chẵn?"}
    B -- "Có: về tường tây" --> R2(["Đầu thu 2"])
    B -- "Không: ở tường đông" --> C{"heights lẻ?"}
    C -- "Có: ở trên" --> R1(["Đầu thu 1"])
    C -- "Không: ở dưới" --> R0(["Đầu thu 0"])
```

Dò vết với `p = 3, q = 2`: `g = 1`, `widths = 3`, `heights = 2`. Trải phẳng ra, tia đi qua 3 phòng theo chiều ngang trong khi leo 2 phòng theo chiều dọc:

```mermaid
flowchart LR
    S["Xuất phát góc tây nam"] --> A1["Qua phòng 1: chạm tường đông ở độ cao 2"]
    A1 --> A2["Qua phòng 2: lên tới độ cao 4<br/>tức đã lật qua trần một lần"]
    A2 --> A3["Qua phòng 3: độ cao 6 = 2p<br/>đúng một góc của lưới"]
    A3 --> R(["3 lẻ: phía đông; 2 chẵn: phía dưới<br/>đầu thu 0"])
```

### Các bước giải

1. Tính `g = gcd(p, q)`.
2. `widths = p / g`, `heights = q / g`.
3. Nếu `widths` chẵn, trả về 2.
4. Ngược lại trả về 1 nếu `heights` lẻ, 0 nếu `heights` chẵn.

### Độ phức tạp

- **Thời gian:** O(log min(p, q)) cho thuật toán Euclid.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài toán phản xạ (gương, bi-a, tia sáng), hãy **trải phẳng** không gian: đường gấp khúc trở thành đường thẳng, và điểm đến được quyết định bởi tính chẵn lẻ của số lần lật.
- "Lần đầu chạm một điểm lưới" thường là `lcm`, và rút gọn bằng `gcd` để lấy cặp số nguyên tố cùng nhau.
- Kiểm chứng công thức toán bằng một mô phỏng nhỏ (như bộ test của repo này) là thói quen tốt: rất dễ nhầm đông với tây.

### Bài nâng cao gợi ý

- [365. Water and Jug Problem](#p0365): một bài khác mà đáp án nằm ở `gcd`.
- [149. Max Points on a Line](#p0149): chuẩn hóa độ dốc bằng `gcd` để đếm điểm thẳng hàng.
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914): dùng `gcd` của các tần số để quyết định chia nhóm.

### Bài liên quan (cùng tag)

- [1201. Ugly Number III](#p1201) (Greatest Common Divisor, Least Common Multiple, Math, Number Theory)
- [149. Max Points on a Line](#p0149) (Geometry, Greatest Common Divisor, Math)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Greatest Common Divisor, Math, Number Theory)
- [1250. Check If It Is a Good Array](#p1250) (Greatest Common Divisor, Math, Number Theory)
- [1447. Simplified Fractions](#p1447) (Greatest Common Divisor, Math, Number Theory)
- [1819. Number of Different Subsequences GCDs](#p1819) (Greatest Common Divisor, Math, Number Theory)

---

## <a id="p0866"></a>866. Prime Palindrome

**Độ khó:** Trung bình · **Tag:** Math, Number Theory, Primality Test · [Đề bài trên LeetCode](https://leetcode.com/problems/prime-palindrome/) · [Lời giải 4 ngôn ngữ](../../medium/0866-prime-palindrome/)

### Bài toán hỏi gì

Tìm số nhỏ nhất không nhỏ hơn `n` vừa là số nguyên tố vừa là số đối xứng (đọc xuôi ngược như nhau).

### Cách nghĩ

- **Ngây thơ:** đếm lên từ `n`, với mỗi số kiểm tra đối xứng rồi kiểm tra nguyên tố. Nghe ổn, nhưng có một cái bẫy: **không có số nguyên tố đối xứng nào có 8 chữ số**. Với `n` khoảng 10^7, ta phải đếm qua gần 9 * 10^7 số mới tới đáp án `100030001`. Quá chậm.
- **Câu hỏi 1:** tại sao phải *kiểm tra* đối xứng khi có thể *sinh* ra số đối xứng? Một số đối xứng được quyết định hoàn toàn bởi nửa đầu. Lấy "gốc" `1, 2, 3, ...` rồi nối thêm phần đảo ngược bỏ chữ số cuối (`123 → 12321`), ta được mọi số đối xứng có **độ dài lẻ**, theo đúng thứ tự tăng dần. Chỉ cần khoảng 10^4 gốc để vượt qua 2 * 10^8.
- **Câu hỏi 2:** còn số đối xứng độ dài chẵn? Với số đối xứng độ dài chẵn, tổng đan dấu các chữ số bằng 0, mà đó chính là dấu hiệu chia hết cho 11. Vậy số nguyên tố đối xứng độ dài chẵn duy nhất là **11**. Đây cũng là lý do không có số nào 8 chữ số.
- Kết hợp lại: xử lý riêng trường hợp `8 ≤ n ≤ 11` (đáp án 11), còn lại chỉ sinh số đối xứng độ dài lẻ và kiểm tra nguyên tố bằng chia thử tới căn bậc hai.

### Kiến thức cần có trước

- Kiểm tra số đối xứng: [9. Palindrome Number](#p0009).
- Kiểm tra nguyên tố bằng chia thử, và sàng nguyên tố: [204. Count Primes](#p0204).
- Dấu hiệu chia hết cho 11 (tổng đan dấu các chữ số).

### Ý tưởng và sơ đồ

Cách sinh số đối xứng độ dài lẻ theo thứ tự tăng:

```mermaid
flowchart LR
    R1["gốc 1..9"] --> P1["1, 2, ..., 9<br/>1 chữ số"]
    R2["gốc 10..99"] --> P2["101, 111, ..., 999<br/>3 chữ số"]
    R3["gốc 100..999"] --> P3["10001, ..., 99999<br/>5 chữ số"]
    P1 --> P2 --> P3
```

Luồng tìm kiếm:

```mermaid
flowchart TD
    A{"8 ≤ n ≤ 11?"} -- "Có" --> E(["Trả về 11"])
    A -- "Không" --> B["root = 1"]
    B --> C["p = root + đảo(root bỏ chữ số cuối)"]
    C --> D{"p ≥ n và p nguyên tố?"}
    D -- "Có" --> F(["Trả về p"])
    D -- "Không" --> G["root + 1"] --> C
```

Ví dụ `n = 13`: các số 3 chữ số đầu tiên là 101, đã nguyên tố, nên đáp án là 101 (số 11 bị loại vì nhỏ hơn 13).

### Các bước giải

1. Nếu `8 ≤ n ≤ 11`, trả về 11.
2. Với `root = 1, 2, 3, ...`: dựng `p` bằng cách nối `root` với phần đảo ngược của `root` bỏ chữ số cuối.
3. Nếu `p ≥ n` và `p` là số nguyên tố, trả về `p`.

### Độ phức tạp

- **Thời gian:** khoảng 10^4 ứng viên, mỗi ứng viên kiểm tra nguyên tố tối đa O(√p) ≈ 1.4 * 10^4 phép chia; thực tế phần lớn ứng viên bị loại rất sớm.
- **Bộ nhớ:** O(1) ngoài chuỗi chữ số của ứng viên.

### Sau bài này bạn nên biết

- Khi điều kiện "hiếm" (số đối xứng), hãy **sinh** các ứng viên thỏa điều kiện hiếm rồi kiểm tra điều kiện còn lại, thay vì duyệt mọi số.
- Một tính chất toán học nhỏ (chia hết cho 11) có thể loại bỏ cả một nửa không gian tìm kiếm.
- Cẩn thận với các trường hợp biên `n = 1` (1 không phải số nguyên tố) và `n` trong khoảng 8 tới 11.

### Bài nâng cao gợi ý

- [564. Find the Closest Palindrome](#p0564): sinh số đối xứng từ nửa đầu, xử lý biên rất kỹ.
- [906. Super Palindromes](#p0906): sinh số đối xứng làm gốc rồi bình phương, cùng ý "sinh thay vì kiểm tra".
- [204. Count Primes](#p0204): sàng Eratosthenes khi cần nhiều phép kiểm tra nguyên tố.

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Math, Number Theory, Primality Test)
- [258. Add Digits](#p0258) (Math, Number Theory)
- [762. Prime Number of Set Bits in Binary Representation](#p0762) (Math, Primality Test)
- [858. Mirror Reflection](#p0858) (Math, Number Theory)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Math, Number Theory)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Math, Number Theory)

---

## <a id="p0868"></a>868. Binary Gap

**Độ khó:** Dễ · **Tag:** Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-gap/) · [Lời giải 4 ngôn ngữ](../../easy/0868-binary-gap/)

### Bài toán hỏi gì

Cho một số nguyên dương, xét dạng nhị phân của nó và trả về khoảng cách lớn nhất giữa hai bit 1 liên tiếp (giữa chúng chỉ có bit 0). Nếu có ít hơn hai bit 1 thì trả về 0.

### Cách nghĩ

- **Ngây thơ:** chuyển sang chuỗi nhị phân, lưu vị trí mọi bit 1 vào một danh sách, rồi lấy hiệu lớn nhất giữa hai phần tử kề nhau. Đúng, nhưng tốn bộ nhớ cho danh sách.
- **Nhận xét:** "liên tiếp" nghĩa là chỉ cần so mỗi bit 1 với **bit 1 ngay trước nó**. Vậy chỉ cần nhớ đúng một vị trí: vị trí bit 1 gần nhất đã gặp.
- Duyệt từng bit từ thấp lên cao bằng phép dịch phải: gặp bit 1 thì tính khoảng cách tới bit 1 trước, cập nhật kết quả, rồi ghi nhận vị trí mới.

### Kiến thức cần có trước

- Lấy bit thấp nhất bằng `n & 1` và dịch phải `n >> 1`: [191. Number of 1 Bits](#p0191).
- Biểu diễn nhị phân của số nguyên.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["last = -1, best = 0, pos = 0"] --> B{"n > 0?"}
    B -- "Không" --> R(["Trả về best"])
    B -- "Có" --> C{"bit thấp nhất là 1?"}
    C -- "Có" --> D["Nếu last ≥ 0: best = max(best, pos - last)<br/>last = pos"]
    C -- "Không" --> E["Dịch n sang phải, pos + 1"]
    D --> E
    E --> B
```

Dò vết với `n = 22` (nhị phân `10110`, đọc từ bit thấp: 0, 1, 1, 0, 1):

```mermaid
flowchart LR
    P0["pos 0: bit 0"] --> P1["pos 1: bit 1<br/>last = 1"]
    P1 --> P2["pos 2: bit 1<br/>khoảng 1, last = 2"]
    P2 --> P3["pos 3: bit 0"]
    P3 --> P4["pos 4: bit 1<br/>khoảng 2, last = 4"]
    P4 --> R(["best = 2"])
```

### Các bước giải

1. Khởi tạo `last = -1`, `best = 0`, `pos = 0`.
2. Khi `n > 0`: nếu bit thấp nhất là 1, cập nhật `best` với `pos - last` (nếu `last ≥ 0`), rồi `last = pos`.
3. Dịch `n` sang phải một bit, tăng `pos`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(log n), mỗi bit xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "khoảng cách giữa hai lần xuất hiện liên tiếp" chỉ cần nhớ **lần xuất hiện gần nhất**, không cần cả danh sách.
- Duyệt bit bằng `& 1` và `>> 1` là mẫu cơ bản; trong JS với số lớn hơn 2^31 nên dùng phép chia cho 2 thay vì `>>` (ở đây `n ≤ 10^9` nên cả hai đều an toàn).
- Khởi tạo `last = -1` để phân biệt "chưa gặp bit 1 nào".

### Bài nâng cao gợi ý

- [191. Number of 1 Bits](#p0191): đếm bit 1, cùng kỹ thuật duyệt bit.
- [693. Binary Number with Alternating Bits](#p0693): kiểm tra mẫu bit xen kẽ.
- [190. Reverse Bits](#p0190): thao tác từng bit để đảo thứ tự.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation)
- [78. Subsets](09-quay-lui.md#p0078) (Bit Manipulation)
- [89. Gray Code](#p0089) (Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Bit Manipulation)
- [136. Single Number](#p0136) (Bit Manipulation)

---

## <a id="p0869"></a>869. Reordered Power of 2

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, Sorting, Counting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/reordered-power-of-2/) · [Lời giải 4 ngôn ngữ](../../medium/0869-reordered-power-of-2/)

### Bài toán hỏi gì

Cho số nguyên dương `n`. Hỏi có thể sắp xếp lại các chữ số của `n` (không để chữ số 0 đứng đầu) để được một lũy thừa của 2 hay không.

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị chữ số của `n`, với mỗi hoán vị không có số 0 đứng đầu thì kiểm tra có phải lũy thừa của 2. Với 10 chữ số là 10! ≈ 3.6 triệu hoán vị: chạy được nhưng lãng phí và dễ sai.
- **Câu hỏi then chốt:** bên nào ít hơn, hoán vị của `n` hay lũy thừa của 2? Số lũy thừa của 2 có tối đa 10 chữ số chỉ là **31 số** (`2^0` tới `2^30`). Đảo chiều câu hỏi: với mỗi lũy thừa, hỏi "nó có phải là một hoán vị của `n` không?".
- Hai số là hoán vị chữ số của nhau khi và chỉ khi chúng có **cùng bộ chữ số**: cùng chuỗi chữ số sau khi sắp xếp (hoặc cùng bảng đếm 10 chữ số). Đây là ý tưởng "chữ ký" giống bài nhóm các từ đảo chữ.
- Điều kiện "không có số 0 đứng đầu" tự động thỏa: lũy thừa của 2 không bao giờ bắt đầu bằng 0, nên nếu khớp chữ ký thì chính lũy thừa đó là cách sắp xếp hợp lệ.

### Kiến thức cần có trước

- Lũy thừa của 2 và phép dịch bit `1 << e`: [231. Power of Two](#p0231).
- So sánh hai chuỗi theo bộ ký tự (anagram): [242. Valid Anagram](01-mang-va-bang-bam.md#p0242), [49. Group Anagrams](01-mang-va-bang-bam.md#p0049).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Chữ ký của n = các chữ số sắp xếp tăng"] --> B["e = 0"]
    B --> C{"Chữ ký của 2^e<br/>bằng chữ ký của n?"}
    C -- "Có" --> T(["true"])
    C -- "Không" --> D{"e < 30?"}
    D -- "Có" --> E["e + 1"] --> C
    D -- "Không" --> F(["false"])
```

Ví dụ `n = 46`: chữ ký là `"46"`. Duyệt các lũy thừa: `1, 2, 4, 8, 16, 32, 64`; chữ ký của 64 cũng là `"46"`, nên trả về `true`. Với `n = 10`, chữ ký `"01"` không khớp với lũy thừa nào (1, 2, 4, 8 chỉ có một chữ số; 16, 32, 64 khác bộ chữ số), nên trả về `false`.

### Các bước giải

1. Tính chữ ký của `n`: chuỗi các chữ số đã sắp xếp.
2. Với `e` từ 0 tới 30, tính chữ ký của `2^e` và so sánh.
3. Khớp thì trả về `true`; hết vòng thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(31 * d log d) với `d ≤ 10` chữ số, thực chất là hằng số.
- **Bộ nhớ:** O(d).

### Sau bài này bạn nên biết

- Khi không gian một phía khổng lồ (hoán vị) mà phía kia rất nhỏ (31 lũy thừa), hãy **duyệt phía nhỏ**.
- "Là hoán vị của nhau" ⇔ "cùng chữ ký" (sắp xếp hoặc đếm tần số): mẫu dùng lại ở rất nhiều bài anagram.
- Biết giới hạn: `2^30 ≈ 1.07 * 10^9` là lũy thừa cuối cùng có tối đa 10 chữ số, đủ cho `n ≤ 10^9`.

### Bài nâng cao gợi ý

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049): gom nhóm các từ có cùng chữ ký.
- [31. Next Permutation](02-hai-con-tro.md#p0031): sinh hoán vị kế tiếp, cách tiếp cận "duyệt hoán vị" nếu thật sự cần.
- [438. Find All Anagrams in a String](03-cua-so-truot.md#p0438): so chữ ký trên cửa sổ trượt.

### Bài liên quan (cùng tag)

- [2048. Next Greater Numerically Balanced Number](#p2048) (Counting, Enumeration, Hash Table, Math)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Counting, Hash Table, Sorting)
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229) (Counting, Hash Table, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Hash Table, Math, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Counting, Hash Table, Sorting)
- [451. Sort Characters By Frequency](17-sap-xep-heap-chia-de-tri.md#p0451) (Counting, Hash Table, Sorting)

---

## <a id="p0883"></a>883. Projection Area of 3D Shapes

**Độ khó:** Dễ · **Tag:** Array, Math, Geometry, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/projection-area-of-3d-shapes/) · [Lời giải 4 ngôn ngữ](../../easy/0883-projection-area-of-3d-shapes/)

### Bài toán hỏi gì

Một lưới vuông n × n, mỗi ô có một cột gồm một số khối lập phương đơn vị chồng lên nhau (giá trị ô là chiều cao). Tính tổng diện tích "bóng" của toàn khối khi chiếu lên ba mặt phẳng: nhìn từ trên xuống, nhìn từ phía trước và nhìn từ bên cạnh.

### Cách nghĩ

- Bài hình học 3D nghe có vẻ đáng sợ, nhưng câu hỏi đúng là: *mỗi hình chiếu thực chất "nhìn thấy" gì?* Hãy tách ba hình chiếu ra và xét riêng từng cái.
- **Từ trên xuống:** mỗi ô có ít nhất một khối tạo ra đúng một ô vuông bóng, bất kể cao bao nhiêu. Diện tích = số ô khác 0. (Bẫy: ô có giá trị 0 không đóng góp gì.)
- **Từ phía trước:** nhìn dọc theo một hướng, các cột trên cùng một hàng chồng lên nhau trong tầm nhìn; ta chỉ thấy cột **cao nhất** của hàng đó. Diện tích = tổng giá trị lớn nhất của từng hàng.
- **Từ bên cạnh:** tương tự nhưng theo cột: tổng giá trị lớn nhất của từng cột.
- Ba con số cộng lại là xong; không cần mô phỏng hình học gì cả.

### Kiến thức cần có trước

- Duyệt ma trận theo hàng và theo cột (chú ý `grid[i][j]` và `grid[j][i]`).
- Tư duy "chiếu": nhìn dọc một trục thì phần tử lớn nhất che các phần tử nhỏ hơn.

### Ý tưởng và sơ đồ

Ví dụ `grid = [[1, 2], [3, 4]]`:

```mermaid
flowchart TD
    G["grid = [[1, 2], [3, 4]]"] --> T["Trên xuống:<br/>4 ô khác 0 → 4"]
    G --> F["Theo hàng:<br/>max(1, 2) + max(3, 4) = 2 + 4 = 6"]
    G --> S["Theo cột:<br/>max(1, 3) + max(2, 4) = 3 + 4 = 7"]
    T --> R(["Tổng 4 + 6 + 7 = 17"])
    F --> R
    S --> R
```

Có thể gộp cả ba trong một vòng lặp đôi: với mỗi `i`, duyệt `j` để vừa đếm ô khác 0 của hàng `i`, vừa lấy max hàng `i` (`grid[i][j]`), vừa lấy max cột `i` (`grid[j][i]`).

```mermaid
flowchart LR
    I["Với mỗi i"] --> J["Duyệt j:<br/>đếm grid[i][j] > 0<br/>rowMax = max(rowMax, grid[i][j])<br/>colMax = max(colMax, grid[j][i])"]
    J --> A["total += rowMax + colMax"]
```

### Các bước giải

1. `total = 0`.
2. Với mỗi `i`: đặt `rowMax = colMax = 0`; duyệt `j`, tăng `total` nếu `grid[i][j] > 0`, cập nhật `rowMax` và `colMax`.
3. Cộng `rowMax + colMax` vào `total`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô đọc hai lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài hình học thường đơn giản đi rất nhiều khi **tách thành các thành phần độc lập** và hỏi mỗi phần thật sự phụ thuộc vào gì.
- Hình chiếu theo một trục = giá trị lớn nhất dọc trục đó.
- Đừng nhầm với **diện tích bề mặt** (bài 892), nơi các mặt bị che giữa các cột kề nhau phải trừ đi.

### Bài nâng cao gợi ý

- [892. Surface Area of 3D Shapes](#p0892): cùng lưới cột khối, nhưng tính diện tích bề mặt thật, phải trừ phần tiếp xúc giữa các cột.
- [807. Max Increase to Keep City Skyline](12-ma-tran-khoang-mo-phong.md#p0807): dùng chính max hàng và max cột ("đường chân trời") để giới hạn chiều cao mỗi ô.
- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463): đếm cạnh lộ ra trên lưới 2D, tư duy tương tự bài diện tích bề mặt.

### Bài liên quan (cùng tag)

- [892. Surface Area of 3D Shapes](#p0892) (Array, Geometry, Math, Matrix)
- [1030. Matrix Cells in Distance Order](12-ma-tran-khoang-mo-phong.md#p1030) (Array, Geometry, Math, Matrix)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math, Matrix)
- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)

---

## <a id="p0891"></a>891. Sum of Subsequence Widths

**Độ khó:** Khó · **Tag:** Array, Math, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-subsequence-widths/) · [Lời giải 4 ngôn ngữ](../../hard/0891-sum-of-subsequence-widths/)

### Bài toán hỏi gì

**Độ rộng** của một dãy con khác rỗng là giá trị lớn nhất trừ giá trị nhỏ nhất của nó. Tính tổng độ rộng của **mọi** dãy con của mảng, lấy theo modulo `10^9 + 7`.

### Cách nghĩ

- **Ngây thơ:** liệt kê `2^n` dãy con. Với `n` tới 10^5, không thể.
- **Đổi góc nhìn: đóng góp của từng phần tử.** Tổng độ rộng = (tổng các giá trị max) − (tổng các giá trị min). Thay vì hỏi "mỗi dãy con có max bao nhiêu", hãy hỏi: *phần tử `x` là max của bao nhiêu dãy con, là min của bao nhiêu dãy con?*
- **Sắp xếp được không?** Dãy con là một **tập chỉ số**, nhưng max và min chỉ phụ thuộc vào **tập giá trị** được chọn, không phụ thuộc thứ tự. Nên ta sắp xếp mảng mà không làm thay đổi đáp án.
- Trong mảng đã sắp xếp `a`, phần tử `a[i]`:
  - là max của các dãy con chứa nó và một tập con bất kỳ của `i` phần tử đứng trước: `2^i` dãy;
  - là min của các dãy con chứa nó và một tập con bất kỳ của `n-1-i` phần tử đứng sau: `2^(n-1-i)` dãy.
- Đáp án: `Σ a[i] · (2^i − 2^(n-1-i))`. Phần tử trùng giá trị không gây đếm trùng: mỗi dãy con có đúng một "chỉ số max" (chỉ số được chọn cuối cùng) và một "chỉ số min" (chỉ số được chọn đầu tiên).

### Kiến thức cần có trước

- Số tập con của `k` phần tử là `2^k`.
- Số học modulo, tính trước lũy thừa của 2.
- Tư duy đóng góp (contribution technique), như trong [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907).

### Ý tưởng và sơ đồ

Với `[2, 1, 3]` → sắp xếp thành `[1, 2, 3]`, `n = 3`:

```mermaid
flowchart TD
    A["a[0] = 1<br/>max của 2^0 = 1 dãy<br/>min của 2^2 = 4 dãy<br/>đóng góp 1·(1 - 4) = -3"] --> S["Tổng = -3 + 0 + 9 = 6"]
    B["a[1] = 2<br/>max của 2 dãy, min của 2 dãy<br/>đóng góp 0"] --> S
    C["a[2] = 3<br/>max của 4 dãy, min của 1 dãy<br/>đóng góp 3·(4 - 1) = 9"] --> S
```

Vì sao `a[i]` là max của `2^i` dãy:

```mermaid
flowchart LR
    L["i phần tử nhỏ hơn bên trái<br/>chọn tùy ý: 2^i cách"] --> X["a[i] bắt buộc có"]
    X --> R["n-1-i phần tử bên phải<br/>không được chọn"]
```

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Tính trước `pow2[i] = 2^i mod M` với `i = 0..n-1`.
3. Cộng dồn `a[i] · (pow2[i] − pow2[n−1−i])`, lấy modulo sau mỗi bước.
4. Đưa kết quả về số không âm rồi trả về.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; phần còn lại O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp và mảng lũy thừa.

### Sau bài này bạn nên biết

- Khi phải cộng một đại lượng trên **mọi** tập con / đoạn con, hãy lật lại: **mỗi phần tử đóng góp bao nhiêu lần**.
- Nếu đáp án chỉ phụ thuộc vào tập giá trị chứ không phụ thuộc vị trí, **sắp xếp** thường làm lộ ra công thức đếm.
- Cẩn thận với modulo của hiệu: `(pow2[i] − pow2[n−1−i])` có thể âm, cần chuẩn hóa ở cuối. Trong JavaScript, tích `a[i] · hiệu` vẫn dưới `2^53` nên an toàn; trong C# dùng `long`.

### Bài nâng cao gợi ý

- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907): đóng góp của từng phần tử nhưng cho **đoạn con liên tiếp**, cần ngăn xếp đơn điệu.
- [2104. Sum of Subarray Ranges](https://leetcode.com/problems/sum-of-subarray-ranges/): phiên bản "độ rộng" cho đoạn con, kết hợp max và min.
- [1498. Number of Subsequences That Satisfy the Given Sum Condition](02-hai-con-tro.md#p1498): sắp xếp + đếm dãy con bằng lũy thừa của 2.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Math, Sorting)
- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Math, Sorting)
- [462. Minimum Moves to Equal Array Elements II](#p0462) (Array, Math, Sorting)
- [539. Minimum Time Difference](#p0539) (Array, Math, Sorting)
- [628. Maximum Product of Three Numbers](#p0628) (Array, Math, Sorting)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Math, Sorting)

---

## <a id="p0892"></a>892. Surface Area of 3D Shapes

**Độ khó:** Dễ · **Tag:** Array, Math, Geometry, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/surface-area-of-3d-shapes/) · [Lời giải 4 ngôn ngữ](../../easy/0892-surface-area-of-3d-shapes/)

### Bài toán hỏi gì

Mỗi ô của một lưới vuông có một chồng (tháp) khối lập phương đơn vị với chiều cao cho trước. Các khối chạm nhau thì dính liền. Tính tổng diện tích mặt ngoài của toàn bộ hình, kể cả mặt đáy.

### Cách nghĩ

- **Ngây thơ:** xét từng khối lập phương, đếm xem mặt nào của nó không bị khối khác che. Đúng, nhưng phải duyệt từng khối (tới 50 khối mỗi ô) và sáu hướng.
- **Quan sát 1: tính theo tháp chứ không theo khối.** Một tháp cao `v > 0` đứng một mình có `4v` mặt bên, cộng một mặt đỉnh và một mặt đáy: `4v + 2`. Các mặt giữa hai khối chồng lên nhau trong cùng tháp đã tự động không được tính.
- **Quan sát 2: phần bị che giữa hai tháp kề nhau.** Hai tháp cao `v` và `w` cạnh nhau áp vào nhau trên `min(v, w)` ô vuông đơn vị. Mỗi ô vuông đó che **một mặt của mỗi tháp**, nên tổng diện tích giảm `2 · min(v, w)`.
- Đây là mẫu **"cộng hết rồi trừ phần trùng"**: tính từng phần như thể độc lập, rồi trừ đi phần tương tác giữa các cặp.
- Để mỗi cặp kề nhau chỉ bị trừ một lần, mỗi ô chỉ nhìn sang **phải** và **xuống dưới**.

### Kiến thức cần có trước

- Duyệt ma trận hai chiều và kiểm tra biên.
- Bài tương tự ở dạng phẳng: [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463).

### Ý tưởng và sơ đồ

Lưới `[[1, 2], [3, 4]]`:

```mermaid
flowchart TD
    A["Từng tháp riêng lẻ<br/>6 + 10 + 14 + 18 = 48"] --> B["Trừ cặp ngang<br/>(1,2): 2·1, (3,4): 2·3"]
    B --> C["Trừ cặp dọc<br/>(1,3): 2·1, (2,4): 2·2"]
    C --> R(["48 - 2 - 6 - 2 - 4 = 34"])
```

Xử lý tại mỗi ô:

```mermaid
flowchart TD
    S["Ô (i, j), chiều cao v"] --> Q{"v > 0?"}
    Q -- "Có" --> ADD["area += 4v + 2"]
    Q -- "Không" --> N1["Không cộng"]
    ADD --> D["Có ô dưới: area -= 2·min(v, dưới)"]
    N1 --> D
    D --> RT["Có ô phải: area -= 2·min(v, phải)"]
```

Chú ý: ô có chiều cao 0 không cộng gì, và `min(0, w) = 0` nên cũng không trừ gì. Lỗ trống giữa lưới vì thế tự xử lý đúng, các mặt quay vào lỗ trống vẫn được tính.

### Các bước giải

1. Khởi tạo `area = 0`.
2. Với mỗi ô có chiều cao `v`: nếu `v > 0` cộng `4v + 2`.
3. Nếu có ô bên dưới, trừ `2 · min(v, ô dưới)`; nếu có ô bên phải, trừ `2 · min(v, ô phải)`.
4. Trả về `area`.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **bao hàm - loại trừ** đơn giản: tổng riêng lẻ trừ phần chung của từng cặp.
- Chỉ xét láng giềng theo hai hướng (phải, dưới) để mỗi cặp được đếm đúng một lần.
- Phân biệt với "diện tích hình chiếu" ([883. Projection Area of 3D Shapes](#p0883)): ở đó chỉ cần max theo hàng/cột, không quan tâm mặt bị che.

### Bài nâng cao gợi ý

- [463. Island Perimeter](14-do-thi-bfs-dfs.md#p0463): cùng ý tưởng ở hai chiều, cộng 4 mỗi ô rồi trừ cạnh chung.
- [883. Projection Area of 3D Shapes](#p0883): cùng dữ liệu, hỏi diện tích ba hình chiếu.
- [407. Trapping Rain Water II](14-do-thi-bfs-dfs.md#p0407): tháp khối trên lưới, nhưng hỏi lượng nước giữ lại, cần hàng đợi ưu tiên.

### Bài liên quan (cùng tag)

- [883. Projection Area of 3D Shapes](#p0883) (Array, Geometry, Math, Matrix)
- [1030. Matrix Cells in Distance Order](12-ma-tran-khoang-mo-phong.md#p1030) (Array, Geometry, Math, Matrix)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math, Matrix)
- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)

---

## <a id="p0898"></a>898. Bitwise ORs of Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/bitwise-ors-of-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/0898-bitwise-ors-of-subarrays/)

### Bài toán hỏi gì

Lấy phép OR từng bit của **mọi đoạn con liên tiếp** khác rỗng của mảng. Hỏi có bao nhiêu kết quả **khác nhau**.

### Cách nghĩ

- **Ngây thơ:** có O(n²) đoạn con; với mỗi điểm đầu, kéo dài điểm cuối và OR dần, bỏ kết quả vào tập. O(n²) với `n` tới 5·10^4 là khoảng 10^9 phép, quá chậm.
- **Gom theo điểm cuối:** gọi `cur(i)` là tập các giá trị OR của những đoạn **kết thúc tại `i`**. Đoạn kết thúc tại `i + 1` hoặc là riêng `arr[i+1]`, hoặc là một đoạn kết thúc tại `i` kéo dài thêm một phần tử. Nên `cur(i+1) = { y | arr[i+1] : y ∈ cur(i) } ∪ { arr[i+1] }`. Đây là một bước quy hoạch động "lăn" tập hợp.
- **Câu hỏi then chốt: `cur` lớn cỡ nào?** Cố định điểm cuối và dịch điểm đầu sang trái: giá trị OR chỉ có thể **thêm bit**, không bao giờ mất bit. Một số 30 bit chỉ thêm bit được tối đa 30 lần, nên dãy giá trị này có tối đa khoảng 31 giá trị **khác nhau**.
- Vậy dù có `i + 1` đoạn kết thúc tại `i`, tập `cur` luôn nhỏ (≤ 31). Tổng chi phí chỉ O(30·n).
- Đáp án là kích thước hợp của mọi `cur(i)`.

### Kiến thức cần có trước

- Phép OR bit và tính chất "chỉ thêm bit" (đơn điệu).
- Tập băm.
- Ý tưởng "trạng thái = các đoạn kết thúc tại `i`", như Kadane trong [53. Maximum Subarray](10-quy-hoach-dong.md#p0053).

### Ý tưởng và sơ đồ

Với `[1, 2, 4]`:

```mermaid
flowchart LR
    A["i = 0, x = 1<br/>cur = {1}"] --> B["i = 1, x = 2<br/>cur = {1|2, 2} = {3, 2}"]
    B --> C["i = 2, x = 4<br/>cur = {3|4, 2|4, 4} = {7, 6, 4}"]
    C --> R(["seen = {1, 2, 3, 4, 6, 7}<br/>đáp án 6"])
```

Vì sao `cur` nhỏ: cố định điểm cuối, kéo điểm đầu sang trái, các giá trị OR là một chuỗi **bao hàm bit** tăng dần.

```mermaid
flowchart LR
    V1["arr[i]<br/>vd 0100"] --> V2["thêm 1 phần tử<br/>0110"] --> V3["thêm nữa<br/>0110 (không đổi)"] --> V4["thêm nữa<br/>1110"] --> V5["tối đa ~31 mức khác nhau"]
```

### Các bước giải

1. Khởi tạo `seen` rỗng (mọi kết quả) và `cur` rỗng.
2. Với mỗi phần tử `x`: tạo `cur` mới gồm `x` và `y | x` cho mọi `y` thuộc `cur` cũ.
3. Thêm mọi phần tử của `cur` vào `seen`.
4. Trả về kích thước `seen`.

### Độ phức tạp

- **Thời gian:** O(n · 30): mỗi bước xử lý tối đa khoảng 31 giá trị.
- **Bộ nhớ:** O(n · 30) trong trường hợp xấu cho `seen`, O(30) cho `cur`.

### Sau bài này bạn nên biết

- Với các phép **đơn điệu theo bit** (OR, AND), tập giá trị của "mọi đoạn kết thúc tại `i`" chỉ có O(số bit) phần tử. Đây là chìa khóa của nhiều bài đoạn con với phép bit.
- Mẫu "lăn trạng thái theo điểm cuối" biến O(n²) đoạn con thành O(n · kích thước trạng thái).
- Với AND thì ngược lại: kéo dài đoạn chỉ **mất bit**, cũng có tối đa ~31 giá trị.

### Bài nâng cao gợi ý

- [1521. Find a Value of a Mysterious Function Closest to Target](#p1521): cùng kỹ thuật nhưng với AND, tìm giá trị gần mục tiêu nhất.
- [2411. Smallest Subarrays With Maximum Bitwise OR](https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/): OR lớn nhất bắt đầu tại mỗi vị trí, theo dõi vị trí gần nhất của từng bit.
- [201. Bitwise AND of Numbers Range](#p0201): AND của một khoảng số liên tiếp, lại khai thác tính chất "mất bit".

### Bài liên quan (cùng tag)

- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Bit Manipulation, Dynamic Programming)
- [526. Beautiful Arrangement](09-quay-lui.md#p0526) (Array, Bit Manipulation, Dynamic Programming)
- [638. Shopping Offers](10-quy-hoach-dong.md#p0638) (Array, Bit Manipulation, Dynamic Programming)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Dynamic Programming)
- [698. Partition to K Equal Sum Subsets](09-quay-lui.md#p0698) (Array, Bit Manipulation, Dynamic Programming)
- [805. Split Array With Same Average](#p0805) (Array, Bit Manipulation, Dynamic Programming)

---

## <a id="p0902"></a>902. Numbers At Most N Given Digit Set

**Độ khó:** Khó · **Tag:** Array, Math, String, Binary Search, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/numbers-at-most-n-given-digit-set/) · [Lời giải 4 ngôn ngữ](../../hard/0902-numbers-at-most-n-given-digit-set/)

### Bài toán hỏi gì

Cho một tập chữ số khác nhau (từ 1 tới 9), mỗi chữ số dùng lại bao nhiêu lần cũng được. Đếm xem có bao nhiêu số nguyên dương **không vượt quá `n`** viết được chỉ bằng các chữ số đó.

### Cách nghĩ

- **Ngây thơ:** duyệt mọi số từ 1 tới `n` và kiểm tra từng chữ số. `n` có thể tới 10^9, quá chậm. Sinh mọi số từ tập chữ số cũng có thể tới 9^9 ≈ 3,9·10^8 số.
- **Đổi góc nhìn:** đây là bài **đếm**, không phải liệt kê. Ta chia các số hợp lệ theo **độ dài**:
  - Số có **ít chữ số hơn** `n` thì chắc chắn nhỏ hơn `n`. Với `k` chữ số được phép, có đúng `k^len` số dài `len`. Cộng lại cho `len = 1 .. L−1`.
  - Số có **cùng độ dài** `L` với `n`: so sánh từ chữ số cao nhất, giống cách so sánh hai chuỗi.
- **Câu hỏi then chốt ở phần cùng độ dài:** tại vị trí `i`, nếu ta đã viết giống hệt `n` ở mọi vị trí trước đó thì:
  - chọn một chữ số **nhỏ hơn** `n[i]`: số chắc chắn nhỏ hơn `n`, các vị trí sau tự do, được `k^(L−i−1)` số;
  - chọn chữ số **bằng** `n[i]`: vẫn "bám sát" `n`, xét tiếp vị trí `i+1`;
  - nếu `n[i]` không có trong tập thì không thể bám tiếp, dừng lại.
- Nếu bám được tới hết thì chính `n` hợp lệ, cộng thêm 1.
- Đây là dạng đơn giản nhất của **quy hoạch động theo chữ số (digit DP)** với trạng thái "còn bám sát giới hạn hay đã tự do".

### Kiến thức cần có trước

- Quy tắc nhân trong tổ hợp: `L` vị trí, mỗi vị trí `k` lựa chọn thì có `k^L` cách.
- So sánh hai số cùng độ dài theo thứ tự từ điển của chữ số.
- Ý niệm digit DP (cờ "tight"), sẽ gặp lại trong các bài đếm số có tính chất.

### Ý tưởng và sơ đồ

Ví dụ `digits = [1, 3, 5, 7]`, `n = 100` (`k = 4`, `L = 3`):

```mermaid
flowchart TD
    A["Độ dài 1: 4^1 = 4<br/>Độ dài 2: 4^2 = 16"] --> B["Tổng tạm = 20"]
    B --> C["Vị trí 0, n[0] = 1<br/>chữ số nhỏ hơn 1: 0 cái, cộng 0"]
    C --> D{"1 có trong tập?"}
    D -- "Có" --> E["Vị trí 1, n[1] = 0<br/>nhỏ hơn 0: 0 cái, cộng 0"]
    E --> F{"0 có trong tập?"}
    F -- "Không" --> G(["Dừng, trả 20"])
```

Cây quyết định tổng quát ở mỗi vị trí khi còn bám sát `n`:

```mermaid
flowchart LR
    T["Đang bám sát n<br/>tại vị trí i"] -- "chọn d nhỏ hơn n[i]" --> FREE["Tự do: k^(L-i-1) số"]
    T -- "chọn d = n[i]" --> NEXT["Bám sát tại i+1"]
    T -- "chọn d lớn hơn n[i]" --> BAD["Vượt n: loại"]
    NEXT -- "đi hết L vị trí" --> EQ["Chính n: cộng 1"]
```

### Các bước giải

1. Đặt `s = str(n)`, `L = len(s)`, `k = len(digits)`.
2. Cộng `k^1 + k^2 + ... + k^(L−1)`.
3. Với mỗi vị trí `i`: đếm số chữ số trong tập nhỏ hơn `s[i]`, cộng `(số đó) × k^(L−i−1)`. Nếu `s[i]` không có trong tập, trả về tổng.
4. Hết vòng lặp: trả về tổng + 1.

### Độ phức tạp

- **Thời gian:** O(L · k), với `L ≤ 10` chữ số của `n` và `k ≤ 9`.
- **Bộ nhớ:** O(L) cho chuỗi của `n`.

### Sau bài này bạn nên biết

- **Đếm theo độ dài trước, rồi bám sát giới hạn**: khuôn chung của mọi bài đếm số `≤ n` có tính chất về chữ số.
- Trạng thái "tight" (còn bằng tiền tố của `n`) chỉ có một nhánh đi tiếp; mọi nhánh rời khỏi nó đều thành "tự do" và đếm được bằng công thức.
- Đừng quên số 0: tập chữ số ở đây không có 0 nên mọi số đều không có số 0 đứng đầu. Bài có chữ số 0 phải xử lý riêng việc "đã bắt đầu viết số chưa".
- Kiểm tra lại trường hợp biên: `n` chỉ có một chữ số, `n` nằm trọn trong tập (phải cộng 1).

### Bài nâng cao gợi ý

- [233. Number of Digit One](#p0233): đếm số chữ số 1 xuất hiện trong mọi số từ 1 tới `n`, digit DP kinh điển.
- [357. Count Numbers with Unique Digits](#p0357): đếm số có các chữ số đôi một khác nhau, dùng quy tắc nhân.
- [600. Non-negative Integers without Consecutive Ones](10-quy-hoach-dong.md#p0600): digit DP trên biểu diễn nhị phân.
- [1012. Numbers With Repeated Digits](#p1012): đếm phần bù của số có chữ số khác nhau, cần trạng thái tập chữ số đã dùng.

### Bài liên quan (cùng tag)

- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, String)
- [2019. The Score of Students Solving Math Expression](#p2019) (Array, Dynamic Programming, Math, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Dynamic Programming, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Dynamic Programming, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math, String)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Math)

---

## <a id="p0906"></a>906. Super Palindromes

**Độ khó:** Khó · **Tag:** Math, String, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/super-palindromes/) · [Lời giải 4 ngôn ngữ](../../hard/0906-super-palindromes/)

### Bài toán hỏi gì

Một số nguyên dương được gọi là **siêu đối xứng** nếu nó là số đối xứng (palindrome) **và** là bình phương của một số đối xứng khác. Cho khoảng `[left, right]` dưới dạng chuỗi (giá trị nhỏ hơn 10^18), đếm số siêu đối xứng nằm trong khoảng.

### Cách nghĩ

- **Ngây thơ 1:** duyệt mọi số trong khoảng: tới 10^18 số, không thể.
- **Ngây thơ 2:** duyệt mọi căn `r` từ 1 tới 10^9 rồi kiểm tra cả `r` và `r²`: 10^9 phép thử, vẫn quá chậm.
- **Câu hỏi then chốt:** *ta có thực sự cần duyệt mọi `r` không?* Căn `r` cũng phải đối xứng, mà số đối xứng được **xác định hoàn toàn bởi nửa đầu**. Căn có tối đa 9 chữ số thì nửa đầu có tối đa 5 chữ số: chỉ khoảng 10^5 nửa.
- Mỗi nửa `k` sinh ra hai căn: độ dài lẻ (`123 → 12321`, phản chiếu bỏ chữ số giữa) và độ dài chẵn (`123 → 123321`). Bình phương lên rồi kiểm tra bình phương có đối xứng và nằm trong khoảng không.
- Với cùng một kiểu (lẻ hoặc chẵn), `k` tăng thì căn tăng, nên có thể **dừng sớm** khi bình phương vượt `right`.
- Tổng cộng chỉ khoảng 2·10^5 ứng viên: đây là kỹ thuật **liệt kê thông minh**, giảm không gian tìm kiếm bằng cấu trúc của đáp án.
- **Bẫy tràn số:** bình phương tới 10^18 vượt quá số nguyên an toàn của JavaScript (2^53), nên JS/TS dùng `BigInt`. C# dùng `ulong` và dừng khi căn vượt 10^9 để bình phương không tràn.

### Kiến thức cần có trước

- Kiểm tra số đối xứng ([9. Palindrome Number](#p0009)).
- Sinh số đối xứng từ nửa đầu.
- Giới hạn kiểu số nguyên trong từng ngôn ngữ (64 bit, `BigInt`).

### Ý tưởng và sơ đồ

Từ một nửa `k` tới kết luận:

```mermaid
flowchart TD
    K["Nửa đầu k, ví dụ 11"] --> O["Căn lẻ: 111"]
    K --> E["Căn chẵn: 1111"]
    O --> SO["111² = 12321"]
    E --> SE["1111² = 1234321"]
    SO --> Q1{"Đối xứng và<br/>trong khoảng?"}
    SE --> Q2{"Đối xứng và<br/>trong khoảng?"}
    Q1 -- "Có" --> C["Đếm thêm 1"]
    Q2 -- "Có" --> C
```

Vì sao phải dùng căn chứ không dùng bình phương: không gian tìm kiếm co lại theo từng tầng.

```mermaid
flowchart LR
    A["Mọi số tới 10^18"] -- "chỉ xét số chính phương" --> B["Mọi căn tới 10^9"]
    B -- "căn phải đối xứng" --> C["Mọi nửa đầu tới 10^5"]
    C --> D(["Khoảng 2·10^5 phép thử"])
```

Ví dụ khoảng `[4, 1000]`: các căn đối xứng 2, 3, 11, 22 cho 4, 9, 121, 484, đều đối xứng, đáp án 4. Căn 26 không đối xứng nên 676 bị bỏ qua dù 676 là số đối xứng.

### Các bước giải

1. Đọc `left`, `right` thành số nguyên 64 bit (hoặc `BigInt`).
2. Với mỗi kiểu (lẻ, chẵn), với `k = 1, 2, ...`: dựng căn `r` từ `k`, tính `sq = r²`.
3. Nếu `sq > right` thì dừng kiểu này.
4. Nếu `sq ≥ left` và chuỗi của `sq` đối xứng, tăng bộ đếm.
5. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(W · D), với W ≈ 10^5 nửa mỗi kiểu (căn bậc bốn của giới hạn) và D ≤ 18 chữ số cho mỗi lần kiểm tra đối xứng.
- **Bộ nhớ:** O(D) cho các chuỗi tạm.

### Sau bài này bạn nên biết

- Khi đáp án có **cấu trúc mạnh** (đối xứng, lũy thừa, chính phương...), hãy liệt kê theo cấu trúc đó thay vì duyệt toàn bộ khoảng.
- Số đối xứng sinh từ nửa đầu: nhớ cả hai trường hợp độ dài lẻ và chẵn.
- Luôn ước lượng độ lớn trung gian: `r²` có thể tràn `int` và vượt 2^53 của JavaScript.
- Dừng sớm chỉ đúng khi dãy ứng viên **đơn điệu**; hai kiểu lẻ/chẵn xen kẽ nhau nên phải xử lý riêng từng kiểu.

### Bài nâng cao gợi ý

- [564. Find the Closest Palindrome](#p0564): sinh số đối xứng gần nhất từ nửa đầu, nhiều trường hợp biên.
- [866. Prime Palindrome](#p0866): liệt kê số đối xứng rồi kiểm tra nguyên tố, cùng ý tưởng thu hẹp không gian.
- [9. Palindrome Number](#p0009): nền tảng kiểm tra số đối xứng không dùng chuỗi.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Math, String)
- [168. Excel Sheet Column Title](#p0168) (Math, String)

---

## <a id="p0908"></a>908. Smallest Range I

**Độ khó:** Dễ · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-range-i/) · [Lời giải 4 ngôn ngữ](../../easy/0908-smallest-range-i/)

### Bài toán hỏi gì

Mỗi số trong mảng được phép cộng thêm một lượng bất kỳ trong đoạn `[−k, k]` (mỗi số tối đa một lần). Sau khi điều chỉnh, hiệu giữa số lớn nhất và nhỏ nhất nhỏ nhất có thể là bao nhiêu?

### Cách nghĩ

- **Ngây thơ:** thử mọi cách điều chỉnh: vô hạn lựa chọn, rõ ràng không phải hướng đi.
- **Câu hỏi then chốt:** *giá trị nào quyết định đáp án?* Khoảng cách của cả mảng chỉ phụ thuộc vào **hai đầu mút**: `min` và `max`. Mọi số khác nằm giữa hai số này.
- Cách tốt nhất là kéo `min` lên `k` và đẩy `max` xuống `k`: khoảng cách giảm đi `2k`, còn `max − min − 2k`.
- Các số ở giữa có thể dịch tự do trong `[−k, k]` nên luôn đặt được vào trong khoảng mới, không làm khoảng rộng ra.
- Nếu `2k ≥ max − min` thì tất cả có thể dồn về cùng một điểm, đáp án là 0. Vậy đáp án là `max(0, max − min − 2k)`.

### Kiến thức cần có trước

- Tìm min và max của mảng trong một lượt duyệt.
- Lập luận "chỉ phần tử cực trị mới quan trọng".

### Ý tưởng và sơ đồ

Ví dụ `nums = [0, 10]`, `k = 2`:

```mermaid
flowchart LR
    A["min = 0, max = 10<br/>khoảng cách 10"] --> B["Kéo min lên 2<br/>đẩy max xuống 8"]
    B --> C(["Khoảng cách 10 − 4 = 6"])
```

Quyết định cuối cùng:

```mermaid
flowchart TD
    S["Tính d = max − min"] --> Q{"d lớn hơn 2k?"}
    Q -- "Có" --> A(["Trả d − 2k"])
    Q -- "Không" --> B(["Trả 0: mọi số dồn về một điểm"])
```

### Các bước giải

1. Tìm `min` và `max` của mảng.
2. Trả về `max(0, max − min − 2k)`.

### Độ phức tạp

- **Thời gian:** O(n) cho một lượt tìm min/max.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Trước khi viết vòng lặp phức tạp, hãy hỏi: đại lượng cần tối ưu phụ thuộc vào những phần tử nào? Ở đây chỉ hai phần tử.
- Đừng quên kẹp về 0: khoảng cách không thể âm.
- So sánh với [910. Smallest Range II](#p0910): khi bắt buộc cộng **đúng** `+k` hoặc `−k`, các số ở giữa không còn tự do, bài toán khó hơn hẳn.

### Bài nâng cao gợi ý

- [910. Smallest Range II](#p0910): biến thể bắt buộc chọn `+k` hoặc `−k`, cần sắp xếp và thử điểm chia.
- [945. Minimum Increment to Make Array Unique](11-tham-lam.md#p0945): một bài điều chỉnh giá trị khác, dùng sắp xếp và tham lam.
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632): "khoảng nhỏ nhất" ở mức khó, dùng heap.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p0910"></a>910. Smallest Range II

**Độ khó:** Trung bình · **Tag:** Array, Math, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-range-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0910-smallest-range-ii/)

### Bài toán hỏi gì

Mỗi số trong mảng **bắt buộc** phải cộng đúng `+k` hoặc đúng `−k`. Chọn dấu cho từng số sao cho hiệu giữa số lớn nhất và nhỏ nhất sau khi đổi là nhỏ nhất, và trả về hiệu đó.

### Cách nghĩ

- **Ngây thơ:** 2^n cách chọn dấu, không khả thi.
- **So với [908. Smallest Range I](#p0908):** ở đó các số ở giữa được dịch tự do nên chỉ cần nhìn `min` và `max`. Ở đây mỗi số chỉ có hai lựa chọn, các số ở giữa có thể "lòi ra" ngoài, nên không còn công thức một dòng.
- **Quan sát then chốt (lập luận hoán đổi):** sau khi sắp xếp, tồn tại một lời giải tối ưu có dạng *một tiền tố cộng `k`, phần còn lại trừ `k`*. Lý do: nếu có số `a ≤ b` mà `a` bị trừ còn `b` được cộng, đổi dấu hai số này (cộng `a`, trừ `b`) thì hai giá trị mới đều nằm trong đoạn `[a − k, b + k]` cũ, nên khoảng không thể rộng hơn.
- Vậy chỉ cần thử `n − 1` điểm chia (cộng thêm trường hợp tất cả cùng dấu, tức giữ nguyên khoảng `a[n−1] − a[0]`).
- Với điểm chia sau chỉ số `i` trên mảng đã sắp xếp `a`:
  - lớn nhất là `max(a[i] + k, a[n−1] − k)` (đỉnh của phần được cộng, hoặc đỉnh của phần bị trừ);
  - nhỏ nhất là `min(a[0] + k, a[i+1] − k)`.
- Mỗi điểm chia tính trong O(1), nên sau khi sắp xếp chỉ còn một lượt duyệt.

### Kiến thức cần có trước

- Sắp xếp và tư duy trên mảng đã sắp xếp.
- **Lập luận hoán đổi (exchange argument)** để chứng minh một dạng lời giải là đủ.
- [908. Smallest Range I](#p0908): phiên bản dễ hơn.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 3, 6]`, `k = 3` (đã sắp xếp):

```mermaid
flowchart TD
    A["Tất cả cùng dấu: 6 − 1 = 5"] --> B["Chia sau i = 0<br/>cộng [1] → 4, trừ [3, 6] → 0, 3<br/>max = 4, min = 0, khoảng 4"]
    B --> C["Chia sau i = 1<br/>cộng [1, 3] → 4, 6, trừ [6] → 3<br/>max = 6, min = 3, khoảng 3"]
    C --> R(["Đáp án 3"])
```

Vì sao chỉ cần tiền tố cộng, hậu tố trừ:

```mermaid
flowchart LR
    X["a ≤ b nhưng a − k và b + k<br/>(số nhỏ bị trừ, số lớn được cộng)"] -- "đổi dấu cả hai" --> Y["a + k và b − k<br/>đều nằm trong đoạn cũ"]
    Y --> Z(["Khoảng không tăng: luôn đổi được<br/>về dạng tiền tố cộng, hậu tố trừ"])
```

### Các bước giải

1. Sắp xếp mảng thành `a`.
2. Đặt `best = a[n−1] − a[0]`.
3. Với `i` từ 0 tới `n − 2`: `hi = max(a[i] + k, a[n−1] − k)`, `lo = min(a[0] + k, a[i+1] − k)`, cập nhật `best = min(best, hi − lo)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp, phần duyệt O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(log n) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi mỗi phần tử có hai lựa chọn và mục tiêu chỉ phụ thuộc vào cực trị, hãy sắp xếp và tìm **cấu trúc tiền tố/hậu tố** của lời giải tối ưu.
- Lập luận hoán đổi là công cụ chứng minh tham lam phổ biến: chỉ ra rằng đổi chỗ hai lựa chọn "ngược thứ tự" không làm tệ đi.
- Chỉ cần xét bốn giá trị ứng viên cho mỗi điểm chia; đừng duyệt lại cả mảng.
- Đừng quên trường hợp tất cả cùng dấu (khoảng giữ nguyên), nó có thể là tốt nhất, ví dụ khi `k` rất lớn.

### Bài nâng cao gợi ý

- [908. Smallest Range I](#p0908): phiên bản cho phép dịch tự do.
- [632. Smallest Range Covering Elements from K Lists](03-cua-so-truot.md#p0632): chọn mỗi danh sách một phần tử sao cho khoảng nhỏ nhất, dùng heap.
- [945. Minimum Increment to Make Array Unique](11-tham-lam.md#p0945): sắp xếp rồi tham lam trên các phần tử liền kề.

### Bài liên quan (cùng tag)

- [976. Largest Perimeter Triangle](#p0976) (Array, Greedy, Math, Sorting)
- [1363. Largest Multiple of Three](#p1363) (Array, Greedy, Math, Sorting)
- [1561. Maximum Number of Coins You Can Get](11-tham-lam.md#p1561) (Array, Greedy, Math, Sorting)
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Greedy, Math, Sorting)
- [1686. Stone Game VI](11-tham-lam.md#p1686) (Array, Greedy, Math, Sorting)
- [179. Largest Number](11-tham-lam.md#p0179) (Array, Greedy, Sorting)

---

## <a id="p0927"></a>927. Three Equal Parts

**Độ khó:** Khó · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/three-equal-parts/) · [Lời giải 4 ngôn ngữ](../../hard/0927-three-equal-parts/)

### Bài toán hỏi gì

Cho một mảng chỉ gồm 0 và 1. Cắt mảng thành ba đoạn liên tiếp khác rỗng sao cho ba đoạn, đọc như số nhị phân (cho phép số 0 ở đầu), có cùng giá trị. Trả về hai vị trí cắt `[i, j]` (đoạn đầu kết thúc ở `i`, đoạn cuối bắt đầu ở `j`), hoặc `[-1, -1]` nếu không làm được.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)` và so sánh ba đoạn: O(n³), hoặc O(n²) nếu so khéo. Với n = 3·10⁴ vẫn quá chậm. Đổi ra số nguyên cũng không được vì số có thể dài hàng chục nghìn bit.
- **Quan sát 1, đếm số 1:** ba số bằng nhau thì có **cùng số bit 1**. Tổng số bit 1 phải chia hết cho 3, mỗi đoạn có đúng `k = tổng / 3` bit 1. Nếu không chia hết, trả về `[-1, -1]` ngay. Nếu không có bit 1 nào, mọi cách cắt đều cho ba số 0.
- **Quan sát 2, số 0 ở đầu không quan trọng:** giá trị của mỗi đoạn bắt đầu từ bit 1 đầu tiên của nó. Vậy điểm bắt đầu "có nghĩa" của ba đoạn là bit 1 thứ 1, thứ `k + 1` và thứ `2k + 1` của mảng.
- **Quan sát 3, đoạn cuối quyết định tất cả:** đoạn thứ ba luôn chạy tới **cuối mảng**, nên mẫu bit của nó, **kể cả các số 0 ở đuôi**, là cố định. Hai đoạn đầu phải lặp lại đúng mẫu đó (số 0 ở đuôi của đoạn đầu không thể chuyển sang làm số 0 ở đầu đoạn sau, vì như vậy giá trị đoạn đầu sẽ đổi).
- Vậy đặt ba con trỏ ở ba bit 1 khởi đầu rồi **cho cùng chạy**: chừng nào ba bit bằng nhau thì tiến tiếp. Nếu con trỏ thứ ba chạm cuối mảng, hai đoạn trước đã khớp mẫu và vị trí của con trỏ 1, 2 cho ngay hai điểm cắt.

### Kiến thức cần có trước

- Biểu diễn nhị phân, vai trò của số 0 ở đầu và ở cuối một số.
- Kỹ thuật nhiều con trỏ chạy song song.
- Bài cắt ba phần theo tổng: [1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013).

### Ý tưởng và sơ đồ

Luồng quyết định:

```mermaid
flowchart TD
    S["Đếm số bit 1: ones"] --> A{"ones chia hết cho 3?"}
    A -- "Không" --> F(["[-1, -1]"])
    A -- "Có" --> B{"ones == 0?"}
    B -- "Có" --> Z(["[0, n-1]"])
    B -- "Không" --> C["p1, p2, p3 = bit 1 thứ 1, k+1, 2k+1"]
    C --> D{"p3 < n và ba bit bằng nhau?"}
    D -- "Có" --> E["p1++, p2++, p3++"] --> D
    D -- "Không" --> G{"p3 == n?"}
    G -- "Có" --> H(["[p1 - 1, p2]"])
    G -- "Không" --> F
```

Ví dụ `[0,1,0,0,1,0,0,1,0]`: có 3 bit 1, `k = 1`, ba điểm khởi đầu là chỉ số 1, 4, 7. Mẫu của đoạn cuối là `1 0`.

```mermaid
flowchart LR
    A["p1=1, p2=4, p3=7<br/>bit 1,1,1: khớp"] --> B["p1=2, p2=5, p3=8<br/>bit 0,0,0: khớp"]
    B --> C["p3 = 9 = n: dừng"]
    C --> R(["Cắt [p1-1, p2] = [2, 6]<br/>010 | 0010 | 10"])
```

### Các bước giải

1. Đếm số bit 1. Không chia hết cho 3 thì trả về `[-1, -1]`; bằng 0 thì trả về `[0, n - 1]`.
2. Với `k = ones / 3`, tìm chỉ số của bit 1 thứ 1, thứ `k + 1`, thứ `2k + 1`: `p1, p2, p3`.
3. Trong khi `p3 < n` và `arr[p1] == arr[p2] == arr[p3]`, tăng cả ba.
4. Nếu `p3 == n` trả về `[p1 - 1, p2]`, ngược lại `[-1, -1]`.

### Độ phức tạp

- **Thời gian:** O(n), đếm một lượt và ba con trỏ đi tối đa n bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Một **bất biến cần thiết** (cùng số bit 1) thường cắt giảm không gian tìm kiếm từ O(n²) xuống còn vài khả năng.
- Hãy tìm phần **bị cố định** của bài (ở đây là đoạn cuối, kéo tới hết mảng) và để nó áp mẫu cho các phần còn lại.
- Đừng đổi chuỗi bit dài ra số nguyên: dễ tràn. So sánh từng bit là đủ.
- Trường hợp toàn số 0 có nhiều đáp án đúng; nên xử lý riêng.

### Bài nâng cao gợi ý

- [1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013): cùng ý tưởng chia tổng thành ba phần bằng nhau, đơn giản hơn.
- [1573. Number of Ways to Split a String](#p1573): đếm số cách cắt chuỗi nhị phân thành ba phần có cùng số bit 1.
- [915. Partition Array into Disjoint Intervals](18-mang-cong-don-va-cay-fenwick.md#p0915): một bài cắt mảng khác dựa trên quan sát về max tiền tố.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p0932"></a>932. Beautiful Array

**Độ khó:** Trung bình · **Tag:** Array, Math, Divide and Conquer · [Đề bài trên LeetCode](https://leetcode.com/problems/beautiful-array/) · [Lời giải 4 ngôn ngữ](../../medium/0932-beautiful-array/)

### Bài toán hỏi gì

Cho `n`, hãy xếp các số `1..n` thành một dãy sao cho không có số nào là **trung bình cộng** của hai số nằm ở hai bên nó (không tồn tại `i < k < j` với `2 * a[k] = a[i] + a[j]`). Dãy nào thỏa cũng được.

### Cách nghĩ

- **Ngây thơ:** thử các hoán vị và kiểm tra, số hoán vị là n!, vô vọng ngay cả với n nhỏ.
- **Quan sát 1, chẵn lẻ:** nếu `a[i]` lẻ và `a[j]` chẵn thì tổng của chúng lẻ, **không thể** bằng `2 * a[k]` (luôn chẵn). Vậy nếu đặt **tất cả số lẻ trước, tất cả số chẵn sau**, mọi bộ ba vắt qua ranh giới đều an toàn. Chỉ còn phải lo các bộ ba nằm gọn trong một nửa.
- **Quan sát 2, biến đổi tuyến tính:** nếu dãy `a` "đẹp" thì dãy `2x - 1` và dãy `2x` (áp dụng cho từng phần tử) cũng đẹp, vì đẳng thức `2a[k] = a[i] + a[j]` đúng sau biến đổi khi và chỉ khi nó đúng trước biến đổi.
- **Ghép lại:** số lẻ trong `1..n` chính là `2x - 1` với `x` chạy trong `1..ceil(n/2)`; số chẵn là `2x` với `x` trong `1..floor(n/2)`. Nên lời giải cho `n` dựng được từ lời giải cho khoảng `n/2`: **chia để trị**.
- Làm từ dưới lên: bắt đầu từ `[1]`, mỗi vòng biến thành "các `2x - 1` rồi các `2x`", bỏ đi số lớn hơn `n` (xóa phần tử khỏi một dãy đẹp vẫn giữ nó đẹp).

### Kiến thức cần có trước

- Tính chẵn lẻ của tổng: lẻ + chẵn = lẻ.
- Tư duy chia để trị và quy nạp: giả sử đã có lời giải cho bài nhỏ hơn.
- Bất biến qua phép biến đổi affine `x → ax + b`.

### Ý tưởng và sơ đồ

Dựng dãy cho `n = 5` từ dưới lên:

```mermaid
flowchart TD
    A["[1]"] --> B["lẻ: 2x - 1 → [1]<br/>chẵn: 2x → [2]<br/>[1, 2]"]
    B --> C["lẻ: [1, 3]<br/>chẵn: [2, 4]<br/>[1, 3, 2, 4]"]
    C --> D2["lẻ: [1, 5, 3] (bỏ 7)<br/>chẵn: [2, 4] (bỏ 6, 8)<br/>[1, 5, 3, 2, 4]"]
```

Vì sao ghép "lẻ trước, chẵn sau" không tạo ra bộ ba xấu:

```mermaid
flowchart LR
    T{"a[i] và a[j] nằm ở đâu?"} -- "Cùng nửa lẻ" --> O["Nửa lẻ là ảnh của dãy đẹp<br/>qua 2x - 1, nên vẫn đẹp"]
    T -- "Cùng nửa chẵn" --> E["Nửa chẵn là ảnh của dãy đẹp<br/>qua 2x, nên vẫn đẹp"]
    T -- "Mỗi số một nửa" --> X["Tổng lẻ + chẵn là số lẻ<br/>không bằng 2 * a[k]"]
```

### Các bước giải

1. Đặt `res = [1]`.
2. Khi `len(res) < n`: `res = [2x - 1 với x trong res nếu 2x - 1 ≤ n] + [2x với x trong res nếu 2x ≤ n]`.
3. Trả về `res`.

### Độ phức tạp

- **Thời gian:** O(n log n): khoảng log n vòng, mỗi vòng O(n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi ràng buộc là một **đẳng thức số học**, hãy thử chẵn lẻ (hoặc đồng dư nói chung) để loại bỏ hàng loạt trường hợp.
- Tìm **phép biến đổi bảo toàn tính chất** để xây lời giải lớn từ lời giải nhỏ: một dạng quy nạp có tính xây dựng.
- Xóa phần tử khỏi một dãy đẹp vẫn giữ dãy đẹp, nhờ vậy có thể "làm dư rồi cắt bớt" mà không cần xử lý riêng `n` lẻ hay chẵn.
- Bài nhiều đáp án: kiểm tra bằng thuật toán O(n²) (với mỗi cặp `i, j`, xem trung bình có nằm giữa không) thay vì so khớp một dãy cố định.

### Bài nâng cao gợi ý

- [667. Beautiful Arrangement II](#p0667): một bài dựng hoán vị khác với ràng buộc trên hiệu liền kề.
- [526. Beautiful Arrangement](09-quay-lui.md#p0526): đếm hoán vị thỏa điều kiện chia hết, dùng quay lui.
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241): chia để trị trên biểu thức, ghép kết quả các nửa.

### Bài liên quan (cùng tag)

- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Array, Divide and Conquer, Math)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Divide and Conquer, Math)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array, Divide and Conquer)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (Array, Divide and Conquer)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)

---

## <a id="p0939"></a>939. Minimum Area Rectangle

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Geometry, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-area-rectangle/) · [Lời giải 4 ngôn ngữ](../../medium/0939-minimum-area-rectangle/)

### Bài toán hỏi gì

Cho một tập điểm nguyên phân biệt trên mặt phẳng, tìm diện tích nhỏ nhất của hình chữ nhật có các cạnh song song với hai trục và có cả bốn đỉnh thuộc tập điểm. Không có hình nào thì trả về 0.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ bốn điểm, O(n⁴). Với n = 500 là cỡ 6·10^10 bộ, quá chậm.
- **Câu hỏi then chốt:** cần bao nhiêu điểm để **xác định** một hình chữ nhật song song trục? Chỉ cần **một đường chéo**: hai điểm `(x1, y1)` và `(x2, y2)` với `x1 ≠ x2` và `y1 ≠ y2`. Hai đỉnh còn lại bị ép buộc là `(x1, y2)` và `(x2, y1)`.
- Vậy chỉ cần duyệt mọi cặp điểm làm đường chéo, O(n²), và **kiểm tra nhanh** hai đỉnh còn lại có trong tập không. "Có trong tập không?" ⇒ **tập băm**, O(1).
- Để băm một điểm, gộp hai tọa độ thành một số: `x * 40001 + y` (tọa độ không vượt 40000 nên mã là duy nhất). Gọn hơn và nhanh hơn băm chuỗi hay cặp.
- Mỗi hình chữ nhật được gặp hai lần (qua hai đường chéo), không sao vì ta chỉ lấy min.

### Kiến thức cần có trước

- Tập băm và tra cứu O(1) ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Mã hóa cặp số nguyên thành một số nguyên duy nhất.
- Hình học tọa độ cơ bản: hình chữ nhật song song trục.

### Ý tưởng và sơ đồ

Một đường chéo quyết định hai đỉnh còn lại:

```mermaid
flowchart LR
    P1["(x1, y1)"] -- "đường chéo" --> P2["(x2, y2)"]
    P1 -.-> C1["cần (x1, y2)"]
    P2 -.-> C2["cần (x2, y1)"]
    C1 --> Q{"Cả hai có trong tập?"}
    C2 --> Q
    Q -- "Có" --> A(["Diện tích |x1-x2|·|y1-y2|"])
    Q -- "Không" --> S(["Bỏ qua"])
```

Vòng lặp chính với cắt tỉa nhỏ: chỉ tra tập băm khi diện tích có thể làm kết quả tốt hơn.

```mermaid
flowchart TD
    I["Chọn cặp i < j"] --> D{"x1 = x2 hoặc y1 = y2?"}
    D -- "Có" --> I
    D -- "Không" --> AR["Tính area"]
    AR --> B{"area < best<br/>hoặc chưa có best?"}
    B -- "Không" --> I
    B -- "Có" --> H{"Hai đỉnh còn lại có trong tập?"}
    H -- "Có" --> U["best = area"] --> I
    H -- "Không" --> I
```

Ví dụ `[[1,1],[1,3],[3,1],[3,3],[4,1],[4,3]]`: cặp `(3,1)`–`(4,3)` cần `(3,3)` và `(4,1)`, đều có ⇒ diện tích 1·2 = 2, nhỏ hơn hình 2·2 = 4 của cặp `(1,1)`–`(3,3)`.

### Các bước giải

1. Đưa mọi điểm vào tập băm dưới dạng `x * 40001 + y`.
2. Với mỗi cặp điểm có `x` khác nhau và `y` khác nhau, tính diện tích.
3. Nếu diện tích tốt hơn kết quả hiện tại và hai đỉnh `(x1, y2)`, `(x2, y1)` đều có trong tập, cập nhật kết quả.
4. Trả về kết quả (0 nếu không tìm thấy).

### Độ phức tạp

- **Thời gian:** O(n²) cặp, mỗi cặp O(1).
- **Bộ nhớ:** O(n) cho tập băm.

### Sau bài này bạn nên biết

- Giảm số điểm cần đoán: tìm **tập con nhỏ nhất xác định cả cấu trúc** (ở đây là đường chéo), phần còn lại chỉ cần kiểm tra.
- Mã hóa tọa độ thành một số nguyên để băm nhanh; nhớ chọn hệ số lớn hơn giá trị tối đa của tọa độ.
- Diện tích có thể tới 1,6·10^9, sát giới hạn `int` 32 bit; trong C# tính bằng `long` cho an toàn.

### Bài nâng cao gợi ý

- [963. Minimum Area Rectangle II](#p0963): hình chữ nhật có thể xoay; nhóm các cặp theo trung điểm và độ dài đường chéo.
- [149. Max Points on a Line](#p0149): lại là bài "nhóm cặp điểm theo một khóa" (độ dốc).
- [2013. Detect Squares](15-thiet-ke-cau-truc-du-lieu.md#p2013): dùng đường chéo để đếm hình vuông với bảng đếm điểm.
- [223. Rectangle Area](#p0223): hình học hình chữ nhật song song trục, tính phần giao.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Array, Geometry, Hash Table, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Math, Sorting)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Hash Table, Math)
- [710. Random Pick with Blacklist](19-ngau-nhien-va-lay-mau.md#p0710) (Array, Hash Table, Math, Sorting)
- [963. Minimum Area Rectangle II](#p0963) (Array, Geometry, Hash Table, Math)
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Array, Geometry, Math, Sorting)

---

## <a id="p0957"></a>957. Prison Cells After N Days

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Bit Manipulation, Floyd's Cycle Finding Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/prison-cells-after-n-days/) · [Lời giải 4 ngôn ngữ](../../medium/0957-prison-cells-after-n-days/)

### Bài toán hỏi gì

Có 8 phòng giam xếp thành một hàng, mỗi phòng có người (1) hoặc trống (0). Mỗi ngày, một phòng ở giữa sẽ có người nếu hai phòng hai bên của nó hôm trước cùng trạng thái, ngược lại thì trống; hai phòng ở hai đầu luôn trở thành trống. Cho trạng thái ban đầu và số ngày `n` (tới 10^9), hãy cho biết trạng thái sau `n` ngày.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng ngày, O(n) với n = 10^9: quá chậm.
- **Quan sát then chốt:** chỉ có 8 ô nhị phân, tức **tối đa 2^8 = 256 trạng thái**. Quy tắc biến đổi là tất định, nên dãy trạng thái **chắc chắn lặp lại** sau không quá 256 bước (nguyên lý chuồng bồ câu). Khi đã vào chu trình, có thể nhảy qua rất nhiều vòng bằng phép chia lấy dư.
- **Phát hiện chu trình:** lưu mỗi trạng thái kèm số ngày còn lại khi gặp nó lần đầu. Gặp lại trạng thái đã thấy thì độ dài chu trình là hiệu hai số ngày còn lại; đặt `n %= độ dài chu trình` rồi mô phỏng nốt.
- (Thực tế, sau ngày đầu tiên hai đầu luôn bằng 0 và chu kỳ luôn chia hết 14, nhưng cách phát hiện chu trình tổng quát không cần biết điều này.)
- **Bit hóa:** gói 8 ô vào một byte, ô `i` là bit `i`. Bit `i` của `s << 1` là ô `i - 1`, bit `i` của `s >> 1` là ô `i + 1`. "Hai bên bằng nhau" là NOT của XOR, và mặt nạ `0b01111110` xóa hai đầu: `next = ~((s << 1) ^ (s >> 1)) & 0x7E`.

### Kiến thức cần có trước

- Thao tác bit: dịch, XOR, NOT, mặt nạ.
- Bảng băm để ghi nhớ trạng thái đã gặp.
- Phát hiện chu trình trong dãy tất định (ý tưởng giống [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141), [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142) hoặc [202. Happy Number](#p0202)).

### Ý tưởng và sơ đồ

Dãy trạng thái luôn có dạng "đoạn đầu rồi vòng lặp":

```mermaid
flowchart LR
    S0["Ngày 0"] --> S1["Ngày 1"]
    S1 --> S2["Ngày 2"]
    S2 --> D["..."]
    D --> SK["Ngày k + L - 1"]
    SK -- "quay lại" --> S1
```

Vòng lặp chính với bước nhảy chu trình:

```mermaid
flowchart TD
    A{"n > 0?"} -- "Không" --> R(["Giải nén 8 bit"])
    A -- "Có" --> B{"Chưa nhảy và<br/>state đã gặp?"}
    B -- "Có" --> J["n %= seen[state] - n<br/>đánh dấu đã nhảy"]
    J --> Z{"n = 0?"}
    Z -- "Có" --> R
    Z -- "Không" --> S
    B -- "Không" --> S["seen[state] = n<br/>state = next(state)<br/>n = n - 1"]
    S --> A
```

Một bước tính bằng bit, ví dụ hàng `0 1 0 1 1 0 0 1` (ô 0 bên trái):

```mermaid
flowchart LR
    X["Ô i lấy ô i-1 và ô i+1"] --> Y["XOR = 1 khi hai bên khác nhau"]
    Y --> Z["NOT rồi AND 0x7E<br/>giữ ô 1..6"]
    Z --> W(["Hàng mới: 0 1 1 0 0 0 0 0"])
```

### Các bước giải

1. Gói mảng thành số nguyên `state`.
2. Trong khi còn ngày: nếu chưa nhảy và `state` đã có trong `seen`, đặt `n %= seen[state] - n` (một lần duy nhất); nếu `n` về 0 thì dừng.
3. Ghi `seen[state] = n`, tính trạng thái ngày kế, giảm `n`.
4. Giải nén `state` thành 8 phần tử.

### Độ phức tạp

- **Thời gian:** O(256) bước nhiều nhất, không phụ thuộc vào `n`.
- **Bộ nhớ:** O(256) cho bảng trạng thái.

### Sau bài này bạn nên biết

- Số trạng thái hữu hạn + quy tắc tất định ⇒ **chắc chắn có chu trình**; khi `n` rất lớn, hãy tìm chu trình rồi lấy dư.
- Nén một hàng nhỏ vào số nguyên giúp băm và tính bước kế tiếp cực nhanh.
- Cẩn thận lệch một: ngày 0 (trạng thái ban đầu) có thể không nằm trong chu trình vì hai đầu ban đầu có thể là 1, nên không được giả sử chu trình bắt đầu từ ngày 0.

### Bài nâng cao gợi ý

- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289): quy tắc biến đổi theo hàng xóm trên lưới hai chiều.
- [202. Happy Number](#p0202): phát hiện chu trình trong một dãy tất định.
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): tìm điểm bắt đầu chu trình bằng hai con trỏ (Floyd).

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation, Hash Table, Math)
- [805. Split Array With Same Average](#p0805) (Array, Bit Manipulation, Hash Table, Math)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Bit Manipulation, Hash Table, Math)
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](#p1442) (Array, Bit Manipulation, Hash Table, Math)
- [1994. The Number of Good Subsets](#p1994) (Array, Bit Manipulation, Hash Table, Math)
- [149. Max Points on a Line](#p0149) (Array, Hash Table, Math)

---

## <a id="p0963"></a>963. Minimum Area Rectangle II

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-area-rectangle-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0963-minimum-area-rectangle-ii/)

### Bài toán hỏi gì

Cho một tập điểm phân biệt trên mặt phẳng, tìm diện tích nhỏ nhất của một hình chữ nhật có bốn đỉnh thuộc tập điểm, cạnh có thể **xoay theo hướng bất kỳ** (không bắt buộc song song trục). Không có hình chữ nhật nào thì trả về 0.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ bốn điểm, O(n⁴), rồi kiểm tra có phải hình chữ nhật. Với n = 50 vẫn chạy được, nhưng phần kiểm tra rắc rối (phải thử các thứ tự đỉnh) và không mở rộng được.
- **Cách khá hơn:** thử mọi bộ ba điểm `p, q, r` với góc vuông tại `p`, suy ra đỉnh thứ tư `q + r - p` và tra trong tập băm; O(n³).
- **Câu hỏi then chốt:** đặc trưng nào của hình chữ nhật chỉ phụ thuộc vào **cặp điểm**? Đó là **hai đường chéo**: một tứ giác là hình chữ nhật khi và chỉ khi hai đường chéo **cắt nhau tại trung điểm chung** và **dài bằng nhau**.
- Vậy coi mỗi cặp điểm là một ứng viên đường chéo, **gom nhóm** theo khóa `(trung điểm, độ dài)`. Hai cặp bất kỳ trong cùng nhóm là hai đường chéo của một hình chữ nhật. Để tránh số thực, dùng **tổng tọa độ** thay cho trung điểm và **bình phương độ dài** thay cho độ dài.
- Với hai đường chéo `p-q` và `r-s`, các đỉnh theo thứ tự là `p, r, q, s`; diện tích là `|pr| · |ps|`.

### Kiến thức cần có trước

- Bảng băm với khóa là bộ giá trị (tuple / chuỗi ghép).
- Hình học vectơ cơ bản: trung điểm, khoảng cách, tính chất đường chéo hình chữ nhật.
- Bài cùng họ song song trục: [939. Minimum Area Rectangle](#p0939).

### Ý tưởng và sơ đồ

Gom cặp điểm theo khóa rồi ghép trong từng nhóm:

```mermaid
flowchart TD
    P["Mọi cặp điểm (i, j)"] --> K["Khóa = (xi + xj, yi + yj, bình phương khoảng cách)"]
    K --> G1["Nhóm A: 1 cặp<br/>không tạo được gì"]
    K --> G2["Nhóm B: 2 cặp<br/>p-q và r-s"]
    G2 --> R["Hình chữ nhật p, r, q, s<br/>diện tích = |pr| · |ps|"]
    R --> M(["Giữ giá trị nhỏ nhất"])
```

Ví dụ `[[1,2],[2,1],[1,0],[0,1]]`: cặp `(1,2)-(1,0)` và cặp `(2,1)-(0,1)` cùng tổng tọa độ `(2, 2)` và cùng bình phương độ dài 4, nên là hai đường chéo của một hình vuông nghiêng cạnh √2, diện tích 2.

```mermaid
flowchart LR
    A["(1,2)"] --- B["(2,1)"]
    B --- C["(1,0)"]
    C --- D["(0,1)"]
    D --- A
    A -. "đường chéo" .- C
    B -. "đường chéo" .- D
```

### Các bước giải

1. Với mọi cặp `(i, j)`, thêm vào nhóm có khóa `(xi + xj, yi + yj, (xi - xj)² + (yi - yj)²)`.
2. Với mỗi nhóm, với mọi hai cặp `(p, q)` và `(r, s)` trong nhóm, tính `|pr| · |ps|` và giữ giá trị nhỏ nhất.
3. Trả về giá trị nhỏ nhất, hoặc 0 nếu không nhóm nào có từ hai cặp.

### Độ phức tạp

- **Thời gian:** O(n²) để gom nhóm, cộng số cặp đường chéo trong các nhóm; trường hợp xấu (nhiều điểm trên cùng một đường tròn) có thể lên O(n⁴), thực tế nhỏ hơn nhiều.
- **Bộ nhớ:** O(n²) cho các nhóm.

### Sau bài này bạn nên biết

- Tìm **đặc trưng của đối tượng qua các cặp** để giảm bậc: bốn điểm trở thành hai cặp khớp nhau.
- Khóa băm nên là số nguyên: nhân đôi trung điểm (dùng tổng), bình phương độ dài, tránh sai số dấu phẩy động.
- Kết quả là số thực; khi so sánh trong kiểm thử cần dung sai.
- Một đặc trưng khác: góc vuông qua tích vô hướng bằng 0 cũng là một đặc trưng hữu ích trong bài hình học lưới.

### Bài nâng cao gợi ý

- [939. Minimum Area Rectangle](#p0939): phiên bản song song trục, dùng cặp điểm làm đường chéo và tra đỉnh còn lại.
- [593. Valid Square](#p0593): kiểm tra bốn điểm có tạo hình vuông, dùng khoảng cách các cặp.
- [149. Max Points on a Line](#p0149): gom nhóm cặp điểm theo hệ số góc, cùng tinh thần "khóa băm từ cặp điểm".
- [812. Largest Triangle Area](#p0812): tính diện tích từ tọa độ bằng công thức tích có hướng.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Array, Geometry, Hash Table, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Hash Table, Math)
- [939. Minimum Area Rectangle](#p0939) (Array, Geometry, Hash Table, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Array, Hash Table, Math)

---

## <a id="p0964"></a>964. Least Operators to Express Number

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/least-operators-to-express-number/) · [Lời giải 4 ngôn ngữ](../../hard/0964-least-operators-to-express-number/)

### Bài toán hỏi gì

Chỉ dùng số `x` và các phép `+ - * /` (đúng thứ tự ưu tiên thông thường, không có ngoặc, không có dấu âm đứng đầu), viết một biểu thức có giá trị bằng `target`. Tìm số phép toán ít nhất cần dùng.

### Cách nghĩ

- **Ngây thơ:** tìm kiếm theo chiều rộng trên các biểu thức. Không gian quá lớn, lại vướng thứ tự ưu tiên.
- **Quan sát 1, biểu thức có hình dạng gì?** Không có ngoặc nên biểu thức là tổng và hiệu của các **hạng tử**, mỗi hạng tử là tích và thương của các số `x`. Hạng tử hữu ích chỉ là **lũy thừa** `x^k`: `x*x*...*x` (k - 1 phép nhân) hoặc `x/x` = 1 (một phép chia). Phép chia ở chỗ khác chỉ làm hạng tử thành phân số, vô ích.
- **Quan sát 2, đếm chi phí theo hạng tử:** tính cả dấu `+`/`-` đứng trước, một hạng tử `x^k` tốn `k` phép với `k >= 1`, và tốn 2 phép với `x^0`. Hạng tử đầu tiên không có dấu trước, nên cuối cùng trừ 1.
- **Quan sát 3, cơ số x:** `target` là một tổng có dấu các lũy thừa của `x`. Viết `target` trong **cơ số x**. Ở chữ số thứ `k` với giá trị `d`, có đúng hai lựa chọn hợp lý: **cộng `d` lần** `x^k`, hoặc **trừ `x - d` lần** `x^k` rồi **nhớ 1** lên chữ số kế tiếp (vượt quá rồi lùi lại, giống làm tròn lên).
- Như vậy đây là **quy hoạch động trên chữ số** với hai trạng thái: `pos` (đã dựng đúng phần thấp) và `neg` (đã dựng phần bù, đang nợ một đơn vị ở chữ số cao hơn).

### Kiến thức cần có trước

- Biểu diễn số trong một cơ số bất kỳ (`divmod` liên tiếp).
- Quy hoạch động với ít trạng thái chạy theo từng chữ số.
- Ý tưởng "nhớ" khi cộng số lớn ([2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002), [66. Plus One](01-mang-va-bang-bam.md#p0066)).

### Ý tưởng và sơ đồ

Chuyển trạng thái tại chữ số `d` ở vị trí `k` (chi phí một bản `x^k` là `k`, riêng `k = 0` là 2):

```mermaid
flowchart LR
    P["pos cũ<br/>(phần thấp đúng)"] -- "cộng d bản" --> NP["pos mới"]
    N["neg cũ<br/>(nợ 1 ở vị trí k)"] -- "cộng d + 1 bản" --> NP
    P -- "trừ x - d bản, nhớ 1" --> NN["neg mới"]
    N -- "trừ x - d - 1 bản, nhớ 1" --> NN
```

Ví dụ `x = 3`, `target = 19 = 2·9 + 0·3 + 1` (cơ số 3 là `201`). Một cách tối ưu: `3*3 + 3*3 + 3/3`, tổng 5 phép.

```mermaid
flowchart TD
    D0["k = 0, d = 1<br/>pos = 2, neg = 4"] --> D1["k = 1, d = 0<br/>pos = min(0 + 2, 1 + 4) = 2<br/>neg = min(3 + 2, 2 + 4) = 5"]
    D1 --> D2["k = 2, d = 2<br/>pos = min(4 + 2, 6 + 5) = 6<br/>neg = min(2 + 2, 0 + 5) = 4"]
    D2 --> F["Kết thúc, k = 3<br/>min(pos, 3 + neg) - 1 = min(6, 7) - 1"]
    F --> R(["5"])
```

### Các bước giải

1. Đặt `pos = neg = 0`, `k = 0`.
2. Trong khi `target > 0`: lấy `d = target % x`, `target = target // x`.
   - Nếu `k = 0`: `pos = 2d`, `neg = 2(x - d)`.
   - Ngược lại: `pos' = min(d·k + pos, (d + 1)·k + neg)`, `neg' = min((x - d)·k + pos, (x - d - 1)·k + neg)`.
   - Tăng `k`.
3. Trả về `min(pos, k + neg) - 1` (hoặc dừng, hoặc trả nợ bằng một bản `x^k`; bỏ dấu của hạng tử đầu).

### Độ phức tạp

- **Thời gian:** O(log_x target), mỗi chữ số cơ số x một bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Biểu thức không ngoặc = tổng các hạng tử; hãy **chuẩn hóa hình dạng lời giải** trước khi tìm kiếm.
- Khi đáp án là tổng có dấu của lũy thừa, nghĩ ngay đến **cơ số** và lựa chọn "cộng lên" hay "vượt rồi trừ xuống" ở từng chữ số.
- Hai trạng thái "chính xác" và "đang nợ một đơn vị" là mẫu chung của DP trên chữ số có nhớ.
- Cẩn thận chi phí đặc biệt của `x^0` (cần `x/x`) và việc trừ 1 cho hạng tử đầu tiên.

### Bài nâng cao gợi ý

- [991. Broken Calculator](#p0991): suy ngược từ đích, lựa chọn tham lam giữa nhân và trừ.
- [282. Expression Add Operators](09-quay-lui.md#p0282): chèn toán tử với thứ tự ưu tiên, dùng quay lui.
- [650. 2 Keys Keyboard](10-quy-hoach-dong.md#p0650): chi phí tối thiểu dựng một số bằng phép nhân, liên quan phân tích thừa số.
- [397. Integer Replacement](#p0397): quyết định "lên hay xuống" theo từng bit, giống lựa chọn cộng hay nhớ ở bài này.

### Bài liên quan (cùng tag)

- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070) (Dynamic Programming, Math, Memoization)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math, Memoization)
- [464. Can I Win](10-quy-hoach-dong.md#p0464) (Dynamic Programming, Math, Memoization)
- [509. Fibonacci Number](#p0509) (Dynamic Programming, Math, Memoization)
- [913. Cat and Mouse](10-quy-hoach-dong.md#p0913) (Dynamic Programming, Math, Memoization)
- [1137. N-th Tribonacci Number](10-quy-hoach-dong.md#p1137) (Dynamic Programming, Math, Memoization)

---

## <a id="p0970"></a>970. Powerful Integers

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/powerful-integers/) · [Lời giải 4 ngôn ngữ](../../medium/0970-powerful-integers/)

### Bài toán hỏi gì

Cho `x`, `y` và một giới hạn `bound`. Tìm mọi giá trị không vượt quá `bound` viết được dưới dạng `x^i + y^j` với `i, j` là số nguyên không âm; mỗi giá trị chỉ liệt kê một lần, thứ tự tùy ý.

### Cách nghĩ

- **Ngây thơ:** với mỗi số từ 2 đến `bound`, thử mọi cách tách. Với `bound` một triệu là quá nhiều việc vô ích.
- **Câu hỏi then chốt: có bao nhiêu lũy thừa?** Lũy thừa tăng **theo cấp số nhân**: với cơ số ít nhất 2, chỉ có khoảng log₂(10⁶) ≈ 20 lũy thừa không vượt quá một triệu. Vậy số cặp `(x^i, y^j)` chỉ khoảng 400. Đây là tình huống mà **liệt kê toàn bộ** là lời giải tối ưu.
- Hai giá trị khác cặp có thể cho cùng tổng (ví dụ `2^0 + 2^1 = 2^1 + 2^0`), nên gom vào **tập băm** để loại trùng.
- **Cạm bẫy:** cơ số bằng 1. Mọi lũy thừa của 1 đều là 1, vòng lặp `a *= x` không bao giờ vượt `bound`, gây **lặp vô hạn**. Phải dừng ngay sau lũy thừa đầu tiên khi cơ số là 1.

### Kiến thức cần có trước

- Tập băm để loại trùng ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Ước lượng số lũy thừa của một cơ số không vượt quá một giới hạn (logarit).

### Ý tưởng và sơ đồ

Hai vòng lặp lồng nhau trên các lũy thừa, với `x = 2`, `y = 3`, `bound = 10`:

```mermaid
flowchart LR
    A1["a = 1"] --> S1["b = 1, 3, 9<br/>tổng 2, 4, 10"]
    A2["a = 2"] --> S2["b = 1, 3<br/>tổng 3, 5"]
    A4["a = 4"] --> S4["b = 1, 3<br/>tổng 5, 7"]
    A8["a = 8"] --> S8["b = 1<br/>tổng 9"]
    S1 --> R(["Tập: 2, 3, 4, 5, 7, 9, 10"])
    S2 --> R
    S4 --> R
    S8 --> R
```

Điều kiện dừng của mỗi vòng, chú ý trường hợp cơ số 1:

```mermaid
flowchart TD
    P["Đã xử lý lũy thừa hiện tại"] --> Q1{"Cơ số bằng 1?"}
    Q1 -- "Có" --> STOP(["Dừng vòng này"])
    Q1 -- "Không" --> M["Nhân thêm cơ số"] --> Q2{"Vẫn trong giới hạn?"}
    Q2 -- "Có" --> P
    Q2 -- "Không" --> STOP
```

### Các bước giải

1. Với `a = 1, x, x², ...` khi `a <= bound` (chỉ `a = 1` nếu `x = 1`):
2. Với `b = 1, y, y², ...` khi `a + b <= bound` (chỉ `b = 1` nếu `y = 1`): thêm `a + b` vào tập.
3. Trả về tập dưới dạng danh sách.

### Độ phức tạp

- **Thời gian:** O(log_x(bound) · log_y(bound)), tối đa khoảng 400 cặp.
- **Bộ nhớ:** cùng cỡ, cho tập kết quả.

### Sau bài này bạn nên biết

- Trước khi tìm thuật toán thông minh, hãy **ước lượng không gian liệt kê**: lũy thừa, số chính phương, số Fibonacci... dưới một giới hạn thường rất ít.
- Trường hợp biên **cơ số 1** (hoặc bước nhân không làm giá trị tăng) là nguồn lỗi lặp vô hạn kinh điển.
- Trong C#, dùng `long` cho lũy thừa để phép nhân cuối không tràn trước khi so sánh với giới hạn.

### Bài nâng cao gợi ý

- [633. Sum of Square Numbers](02-hai-con-tro.md#p0633): kiểm tra một số có là tổng hai bình phương, liệt kê một phía và tra phía còn lại.
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264): sinh có thứ tự các số dạng tích lũy thừa của 2, 3, 5.
- [326. Power of Three](#p0326): tính chất lũy thừa của một cơ số và cách kiểm tra nhanh.

### Bài liên quan (cùng tag)

- [869. Reordered Power of 2](#p0869) (Enumeration, Hash Table, Math)
- [2048. Next Greater Numerically Balanced Number](#p2048) (Enumeration, Hash Table, Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math)
- [149. Max Points on a Line](#p0149) (Hash Table, Math)
- [166. Fraction to Recurring Decimal](#p0166) (Hash Table, Math)

---

## <a id="p0976"></a>976. Largest Perimeter Triangle

**Độ khó:** Dễ · **Tag:** Array, Math, Greedy, Sorting, Quicksort, Polygons · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-perimeter-triangle/) · [Lời giải 4 ngôn ngữ](../../easy/0976-largest-perimeter-triangle/)

### Bài toán hỏi gì

Chọn ba độ dài trong mảng để dựng một tam giác có diện tích dương với chu vi lớn nhất; trả về chu vi đó, hoặc 0 nếu không bộ ba nào dựng được tam giác.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba, O(n³).
- **Điều kiện tam giác gọn hơn:** với ba cạnh `a ≥ b ≥ c`, chỉ cần kiểm tra **một** bất đẳng thức `b + c > a`; hai bất đẳng thức còn lại tự đúng vì `a` là cạnh dài nhất.
- **Tham lam sau khi sắp xếp giảm dần:** cố định cạnh dài nhất là `a[i]`. Hai cạnh kia phải nằm sau nó, và lựa chọn tốt nhất là **hai số kế tiếp** `a[i+1]`, `a[i+2]`:
  - chúng cho tổng `b + c` lớn nhất có thể, nên nếu chúng không thỏa thì không cặp nào khác thỏa với cạnh `a[i]`;
  - chúng cũng cho chu vi lớn nhất.
- Vậy chỉ cần xét các bộ ba **liên tiếp** sau khi sắp xếp, và bộ đầu tiên thỏa là đáp án (vì `a[i]` giảm dần nên chu vi của các bộ sau chỉ nhỏ hơn).

### Kiến thức cần có trước

- Bất đẳng thức tam giác.
- Sắp xếp và lập luận tham lam "chọn phần tử tốt nhất còn lại".

### Ý tưởng và sơ đồ

Ví dụ `[3, 6, 2, 3]`, sắp giảm dần thành `[6, 3, 3, 2]`:

```mermaid
flowchart LR
    A["i = 0: (6, 3, 3)<br/>3 + 3 = 6, không > 6"] --> B["i = 1: (3, 3, 2)<br/>3 + 2 = 5 > 3"]
    B --> R(["Chu vi = 8"])
```

Vì sao bỏ qua được các bộ không liên tiếp:

```mermaid
flowchart TD
    F["Cố định cạnh dài nhất a[i]"] --> Q{"a[i+1] + a[i+2] > a[i]?"}
    Q -- "Có" --> OK(["Trả a[i] + a[i+1] + a[i+2]"])
    Q -- "Không" --> X["Mọi cặp khác nhỏ hơn hoặc bằng<br/>nên cũng không thỏa"]
    X --> N["Xét i + 1"]
    N --> F
```

### Các bước giải

1. Sắp xếp mảng giảm dần.
2. Với `i = 0, 1, ..., n - 3`: nếu `a[i+1] + a[i+2] > a[i]` thì trả về tổng ba số.
3. Không bộ nào thỏa thì trả về 0.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(1) nếu sắp tại chỗ).

### Sau bài này bạn nên biết

- Với ba cạnh đã sắp thứ tự, bất đẳng thức tam giác rút về **một** phép so sánh.
- Mẫu tham lam: **cố định phần tử "ràng buộc chặt nhất"** (cạnh dài nhất), rồi chọn các phần tử còn lại tốt nhất cho nó.
- Dùng dấu `>` nghiêm ngặt: `b + c = a` cho tam giác suy biến, diện tích bằng 0.

### Bài nâng cao gợi ý

- [611. Valid Triangle Number](02-hai-con-tro.md#p0611): đếm **tất cả** bộ ba dựng được tam giác, dùng sắp xếp và hai con trỏ.
- [812. Largest Triangle Area](#p0812): tam giác lớn nhất theo diện tích từ các điểm trên mặt phẳng.
- [16. 3Sum Closest](02-hai-con-tro.md#p0016): bộ ba có tổng gần đích nhất, cùng khuôn sắp xếp rồi xét bộ ba.

### Bài liên quan (cùng tag)

- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Quicksort, Sorting)
- [910. Smallest Range II](#p0910) (Array, Greedy, Math, Sorting)
- [1363. Largest Multiple of Three](#p1363) (Array, Greedy, Math, Sorting)
- [1561. Maximum Number of Coins You Can Get](11-tham-lam.md#p1561) (Array, Greedy, Math, Sorting)
- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Array, Greedy, Math, Sorting)
- [1686. Stone Game VI](11-tham-lam.md#p1686) (Array, Greedy, Math, Sorting)

---

## <a id="p0982"></a>982. Triples with Bitwise AND Equal To Zero

**Độ khó:** Khó · **Tag:** Array, Hash Table, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/) · [Lời giải 4 ngôn ngữ](../../hard/0982-triples-with-bitwise-and-equal-to-zero/)

### Bài toán hỏi gì

Đếm số bộ ba chỉ số có thứ tự `(i, j, k)` (được phép trùng nhau) sao cho phép AND bit của ba phần tử tương ứng bằng 0. Mảng có tới 1000 phần tử, mỗi phần tử nhỏ hơn 2¹⁶.

### Cách nghĩ

- **Ngây thơ:** ba vòng lặp lồng nhau, 10⁹ phép tính, quá chậm.
- **Quan sát 1: không gian giá trị nhỏ.** Mọi giá trị chỉ có 16 bit, nên AND của hai phần tử chỉ có **65 536** khả năng. Thay vì nhớ từng cặp, ta **gom nhóm các cặp theo kết quả AND**: `pair[m]` = số cặp có thứ tự `(i, j)` với `nums[i] & nums[j] = m`. Việc này tốn n² = 10⁶ bước.
- **Quan sát 2: điều kiện cho phần tử thứ ba là quan hệ tập con.** Với `m` cố định, ta cần số `k` sao cho `nums[k] & m = 0`. Nhìn mỗi số như một tập bit: điều kiện nghĩa là `nums[k]` **không dùng bit nào của `m`**, tức `nums[k]` là **tập con của phần bù** `FULL ^ m`.
- **Đếm "số phần tử là tập con của s" cho mọi s** là bài kinh điển **tổng trên tập con (Sum over Subsets, SOS DP)**: khởi tạo `sub[x]` bằng số lần xuất hiện của `x`, rồi lần lượt với từng bit, cộng `sub[mask bỏ bit đó]` vào `sub[mask]` với mọi `mask` có bit đó. Sau 16 lượt, `sub[s]` đếm đủ mọi tập con của `s`.
- **Ghép lại:** đáp án là `Σ pair[m] · sub[FULL ^ m]`. Tổng chi phí khoảng 2·10⁶ bước.
- Một lời giải khác cũng chấp nhận được: với mỗi `nums[k]`, liệt kê các tập con của phần bù rồi cộng `pair`. Cách SOS DP có chi phí cố định, không phụ thuộc vào số bit 0 của từng phần tử.

### Kiến thức cần có trước

- Nhìn số nguyên như tập hợp bit: AND là giao, `x & m = 0` nghĩa là hai tập rời nhau.
- Phần bù trong `B` bit: `FULL ^ m` với `FULL = 2^B - 1`.
- Liệt kê tập con và ý tưởng quy hoạch động theo từng bit.

### Ý tưởng và sơ đồ

Toàn bộ lời giải là ba bước "gom nhóm rồi ghép":

```mermaid
flowchart LR
    A["Mọi cặp (i, j)<br/>n² = 10⁶"] --> P["pair[m]<br/>gom theo AND"]
    B["Đếm giá trị<br/>cnt[x]"] --> S["SOS DP 16 bit<br/>sub[s] = số x ⊆ s"]
    P --> J["Σ pair[m] · sub[FULL ^ m]"]
    S --> J
```

SOS DP trên 2 bit, mảng `[2, 1, 3]` (nhị phân `10, 01, 11`), ban đầu `sub = [0, 1, 1, 1]` theo các mask `00, 01, 10, 11`:

```mermaid
flowchart TD
    I["Ban đầu<br/>sub[00]=0, sub[01]=1, sub[10]=1, sub[11]=1"] --> B0["Bit 0: mask có bit 0 cộng mask bỏ bit 0<br/>sub[01] += sub[00] → 1<br/>sub[11] += sub[10] → 2"]
    B0 --> B1["Bit 1: mask có bit 1 cộng mask bỏ bit 1<br/>sub[10] += sub[00] → 1<br/>sub[11] += sub[01] → 3"]
    B1 --> R(["sub[11] = 3: cả ba số đều là tập con của 11"])
```

Với ví dụ này, `pair[0] = 2` (cặp `(2,1)` và `(1,2)`) và `sub[11] = 3` cho 6 bộ ba; cộng thêm các nhóm khác ta được 12.

### Các bước giải

1. Với mọi cặp `(a, b)` trong mảng, tăng `pair[a & b]`.
2. Khởi tạo `sub[x]` bằng số lần `x` xuất hiện; với mỗi bit từ 0 tới 15 và mỗi `mask` có bit đó, `sub[mask] += sub[mask ^ bit]`.
3. Trả về tổng `pair[m] · sub[FULL ^ m]` trên mọi `m`.

### Độ phức tạp

- **Thời gian:** O(n² + B · 2^B) với B = 16, khoảng 2·10⁶ bước.
- **Bộ nhớ:** O(2^B) cho hai bảng.

### Sau bài này bạn nên biết

- Khi **miền giá trị nhỏ hơn số tổ hợp**, gom nhóm theo giá trị (`pair[m]`) để giảm một chiều vòng lặp.
- `x & m = 0` ⇔ `x ⊆ ~m`: điều kiện "rời nhau" chuyển thành "là tập con", và đếm tập con là việc của **SOS DP**.
- Thứ tự vòng lặp của SOS DP: **bit ở ngoài, mask ở trong**; đảo lại sẽ đếm trùng.
- Kiểm tra tràn số: đáp án tối đa 10⁹ vẫn vừa số nguyên 32 bit có dấu.

### Bài nâng cao gợi ý

- [1178. Number of Valid Words for Each Puzzle](#p1178): biểu diễn từ thành bitmask và đếm theo tập con, cùng tư duy "tập con của mặt nạ".
- [338. Counting Bits](#p0338): quy hoạch động trên bit ở mức nhập môn.
- [78. Subsets](09-quay-lui.md#p0078): liệt kê tập con, nền tảng để hiểu duyệt tập con bằng bitmask.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation, Hash Table)
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421) (Array, Bit Manipulation, Hash Table)
- [491. Non-decreasing Subsequences](09-quay-lui.md#p0491) (Array, Bit Manipulation, Hash Table)
- [645. Set Mismatch](01-mang-va-bang-bam.md#p0645) (Array, Bit Manipulation, Hash Table)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Hash Table)
- [805. Split Array With Same Average](#p0805) (Array, Bit Manipulation, Hash Table)

---

## <a id="p0989"></a>989. Add to Array-Form of Integer

**Độ khó:** Dễ · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/add-to-array-form-of-integer/) · [Lời giải 4 ngôn ngữ](../../easy/0989-add-to-array-form-of-integer/)

### Bài toán hỏi gì

Một số nguyên rất lớn được cho dưới dạng mảng các chữ số (chữ số hàng cao nhất đứng đầu). Cộng thêm một số nguyên thường `k` và trả về tổng ở cùng dạng mảng chữ số.

### Cách nghĩ

- **Ngây thơ:** đổi mảng thành số, cộng `k`, rồi tách lại. Mảng có thể dài tới hàng vạn chữ số, vượt xa mọi kiểu số nguyên cố định, nên cách này hỏng (trừ khi dùng số nguyên lớn, vốn là "gian lận" và chậm).
- **Quay về cách cộng ở tiểu học:** cộng từ phải sang trái, nhớ sang cột bên trái.
- **Quan sát gọn gàng:** không cần tách `k` thành chữ số và không cần biến nhớ riêng. Cứ cộng chữ số hiện tại vào thẳng `k`, ghi `k % 10`, rồi chia `k` cho 10. Phần còn lại của `k` vừa là số nhớ, vừa là phần chưa cộng của `k` ban đầu.
- Vòng lặp chạy khi còn chữ số **hoặc** `k` còn khác 0, nên tự xử lý trường hợp `k` dài hơn mảng hay có số nhớ cuối cùng.

### Kiến thức cần có trước

- Phép cộng có nhớ từng chữ số ([2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002), [66. Plus One](01-mang-va-bang-bam.md#p0066)).
- Phép chia lấy dư và chia nguyên.

### Ý tưởng và sơ đồ

Ví dụ `num = [2, 1, 5]`, `k = 806`:

```mermaid
flowchart LR
    S["k = 806"] --> A["+5: k = 811<br/>ghi 1, k = 81"]
    A --> B["+1: k = 82<br/>ghi 2, k = 8"]
    B --> C["+2: k = 10<br/>ghi 0, k = 1"]
    C --> D["hết chữ số, k = 1<br/>ghi 1, k = 0"]
    D --> R(["Đảo ngược [1,2,0,1]<br/>được [1,0,2,1]"])
```

### Các bước giải

1. Đặt `i` ở chữ số cuối của `num`.
2. Khi `i ≥ 0` hoặc `k > 0`: nếu còn chữ số thì `k += num[i]` và lùi `i`; ghi `k % 10`; gán `k = k / 10` (chia nguyên).
3. Các chữ số được ghi từ hàng đơn vị lên, nên đảo ngược kết quả.

### Độ phức tạp

- **Thời gian:** O(max(n, số chữ số của k)).
- **Bộ nhớ:** O(max(n, số chữ số của k)) cho kết quả.

### Sau bài này bạn nên biết

- Mẫu **"gộp số nhớ vào toán hạng"**: một biến làm hai việc giúp mã ngắn và ít lỗi.
- Ghi kết quả theo thứ tự ngược rồi đảo một lần (O(n)) tốt hơn chèn vào đầu mảng mỗi bước (O(n²)).
- Điều kiện lặp `còn chữ số || còn nhớ` là điểm hay quên; thiếu nó sẽ mất chữ số đầu khi có nhớ (ví dụ `[9,9,9,9] + 1`).
- Trong JS, nhớ chia nguyên bằng `Math.floor`.

### Bài nâng cao gợi ý

- [66. Plus One](01-mang-va-bang-bam.md#p0066): trường hợp đặc biệt cộng 1.
- [67. Add Binary](04-xu-ly-chuoi.md#p0067): cùng ý tưởng nhưng trong hệ nhị phân, với hai chuỗi.
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002): cộng hai số biểu diễn bằng danh sách liên kết.
- [415. Add Strings](04-xu-ly-chuoi.md#p0415): cộng hai số lớn cho dưới dạng chuỗi.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p0991"></a>991. Broken Calculator

**Độ khó:** Trung bình · **Tag:** Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/broken-calculator/) · [Lời giải 4 ngôn ngữ](../../medium/0991-broken-calculator/)

### Bài toán hỏi gì

Một máy tính hỏng chỉ còn hai phép: nhân đôi số đang hiển thị, hoặc trừ đi 1. Tìm số phép ít nhất để đi từ `startValue` tới `target`.

### Cách nghĩ

- **Ngây thơ:** BFS trên các số. Giá trị có thể tới 10^9, nên không gian trạng thái quá lớn.
- **Đi xuôi thì khó chọn:** nên nhân đôi ngay hay trừ trước rồi mới nhân đôi? Trừ 1 **trước** khi nhân đôi có tác dụng gấp đôi trừ 1 **sau** khi nhân đôi, nên thứ tự rất quan trọng mà khó nhìn ra.
- **Câu hỏi mở khóa:** đi **ngược** từ `target` thì sao? Hai phép ngược là "chia đôi" (chỉ khi chẵn) và "cộng 1". Bây giờ lựa chọn bị **ép buộc**:
  - `target` lẻ: không thể đến từ phép nhân đôi, nên bước cuối chắc chắn là trừ 1. Đi ngược: cộng 1.
  - `target` chẵn và còn lớn hơn `startValue`: chia đôi không bao giờ thiệt. Nếu thay vào đó ta cộng 1 hai lần rồi mới chia, ta tới `t/2 + 1` sau 3 bước; còn chia trước rồi cộng 1 thì chỉ mất 2 bước. Mọi đường đi trì hoãn việc chia đều có thể rút ngắn.
- Khi giá trị đã xuống bằng hoặc thấp hơn `startValue`, chỉ còn cách cộng 1 từng bước (đi xuôi là trừ 1), nên cộng thêm khoảng chênh lệch.
- Bài học: **đảo chiều bài toán** để biến lựa chọn mơ hồ thành lựa chọn bị ép.

### Kiến thức cần có trước

- Tư duy tham lam và chứng minh bằng lập luận trao đổi (exchange argument).
- Số chẵn lẻ và phép chia nguyên.

### Ý tưởng và sơ đồ

Ví dụ `startValue = 3`, `target = 10`, đi ngược:

```mermaid
flowchart LR
    T["10 (chẵn)"] -- "chia đôi" --> A["5 (lẻ)"]
    A -- "cộng 1" --> B["6 (chẵn)"]
    B -- "chia đôi" --> C["3 = startValue"]
    C --> R(["3 bước<br/>xuôi: 3 → 6 → 5 → 10"])
```

Quy tắc quyết định ở mỗi bước:

```mermaid
flowchart TD
    S["t = target"] --> Q{"t > startValue?"}
    Q -- "Không" --> E(["Trả bước + (startValue - t)"])
    Q -- "Có" --> P{"t chẵn?"}
    P -- "Có" --> H["t = t / 2"] --> C["bước + 1"]
    P -- "Không" --> I["t = t + 1"] --> C
    C --> Q
```

### Các bước giải

1. `bước = 0`.
2. Khi `target > startValue`: nếu chẵn thì chia đôi, nếu lẻ thì cộng 1; tăng `bước`.
3. Trả `bước + startValue - target`.

### Độ phức tạp

- **Thời gian:** O(log target): cứ tối đa hai bước thì có một lần chia đôi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đi xuôi có nhiều lựa chọn khó so sánh, thử **đi ngược từ đích**: phép ngược thường có điều kiện (chỉ chia khi chẵn) và loại bỏ được lựa chọn.
- Chứng minh tham lam bằng cách chỉ ra mọi đường đi khác đều có thể biến đổi thành đường không dài hơn.
- Trong C#, `target + 1` có thể tràn khi `target` gần `int.MaxValue`; dùng `long` cho an toàn.
- Khi `startValue ≥ target`, đáp án đơn giản là `startValue - target`.

### Bài nâng cao gợi ý

- [397. Integer Replacement](#p0397): cũng chọn giữa chia đôi và cộng/trừ 1, nhưng số lẻ có hai lựa chọn nên cần thêm quan sát về bit.
- [1342. Number of Steps to Reduce a Number to Zero](#p1342): bài khởi động với chia đôi và trừ 1.
- [2139. Minimum Moves to Reach Target Score](https://leetcode.com/problems/minimum-moves-to-reach-target-score/): gần như cùng bài, có giới hạn số lần nhân đôi, giải bằng tham lam đi ngược.

### Bài liên quan (cùng tag)

- [670. Maximum Swap](#p0670) (Greedy, Math)
- [738. Monotone Increasing Digits](#p0738) (Greedy, Math)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Greedy, Math)
- [910. Smallest Range II](#p0910) (Greedy, Math)
- [976. Largest Perimeter Triangle](#p0976) (Greedy, Math)
- [1217. Minimum Cost to Move Chips to The Same Position](#p1217) (Greedy, Math)

---

## <a id="p1006"></a>1006. Clumsy Factorial

**Độ khó:** Trung bình · **Tag:** Math, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/clumsy-factorial/) · [Lời giải 4 ngôn ngữ](../../medium/1006-clumsy-factorial/)

### Bài toán hỏi gì

Viết các số `n, n-1, ..., 1` và chèn lần lượt các phép `*`, `/`, `+`, `-` lặp lại theo chu kỳ. Tính giá trị biểu thức theo thứ tự ưu tiên thông thường, phép chia nguyên cắt phần thập phân.

### Cách nghĩ

- **Cách tổng quát:** đây là một biểu thức số học, có thể tính bằng **ngăn xếp** như máy tính bỏ túi: gặp `*` hoặc `/` thì gộp với đỉnh, gặp `+` thì đẩy số dương, gặp `-` thì đẩy số âm, cuối cùng cộng tất cả. Cách này đúng nhưng phải cẩn thận chia số âm (cắt về 0, không phải làm tròn xuống).
- **Quan sát cấu trúc:** chu kỳ toán tử dài 4, và `*`, `/` ưu tiên hơn `+`, `-`. Vậy biểu thức tự chia thành các **nhóm 4 số** `k, k-1, k-2, k-3` có dạng `k * (k-1) / (k-2)` rồi `+ (k-3)`.
- Nhóm đầu: phần nhân chia được **cộng**. Các nhóm sau bắt đầu sau dấu `-`, nên phần nhân chia bị **trừ**, còn số thứ tư vẫn được **cộng**.
- Nhờ tách như vậy, phép chia luôn thực hiện trên số dương, không còn rắc rối cắt về 0. Nhóm cuối có thể thiếu số; chỉ cần kiểm tra `k >= 2`, `k >= 3`, `k >= 4`.
- (Thú vị: kết quả còn có công thức đóng theo `n mod 4`, vì `k(k-1)/(k-2)` gần bằng `k + 1`; nhưng mô phỏng theo nhóm dễ tin hơn và vẫn O(n).)

### Kiến thức cần có trước

- Thứ tự ưu tiên phép toán; phép chia nguyên.
- Tính biểu thức bằng ngăn xếp, như [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150).

### Ý tưởng và sơ đồ

Với `n = 10`: `10*9/8+7-6*5/4+3-2*1`.

```mermaid
flowchart LR
    G1["Nhóm 1: 10*9/8 = 11<br/>+ 7"] --> G2["Nhóm 2: - (6*5/4 = 7)<br/>+ 3"]
    G2 --> G3["Nhóm 3: - (2*1 = 2)"]
    G3 --> R(["11 + 7 - 7 + 3 - 2 = 12"])
```

Quy trình theo nhóm:

```mermaid
flowchart TD
    S["result = head(n), cộng n - 3 nếu n >= 4"] --> K["k = n - 4"]
    K --> Q{"k >= 1?"}
    Q -- "Không" --> OUT(["Trả về result"])
    Q -- "Có" --> SUB["result -= head(k)"]
    SUB --> ADD{"k >= 4?"}
    ADD -- "Có" --> PLUS["result += k - 3"] --> NX["k -= 4"]
    ADD -- "Không" --> NX
    NX --> Q
```

Trong đó `head(k)` là `k`, nhân `k-1` nếu có, rồi chia `k-2` nếu có.

### Các bước giải

1. Định nghĩa `head(k)`: bắt đầu bằng `k`; nếu `k >= 2` nhân `k - 1`; nếu `k >= 3` chia nguyên cho `k - 2`.
2. `result = head(n)`, cộng thêm `n - 3` nếu `n >= 4`.
3. Với `k = n - 4, n - 8, ...` khi `k >= 1`: trừ `head(k)`, cộng `k - 3` nếu `k >= 4`.
4. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nhóm 4 số xử lý một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Toán tử lặp theo chu kỳ thì hãy nhìn **theo chu kỳ**: tách biểu thức thành các khối có cấu trúc giống nhau.
- Phép chia nguyên với số âm khác nhau giữa các ngôn ngữ: Python `//` làm tròn xuống, C# và `Math.trunc` cắt về 0. Giữ phép chia trên số dương để tránh lỗi.
- Tích lớn nhất cỡ 10⁸, vẫn vừa `int` 32 bit.
- Kiểm tra kỹ các trường hợp nhỏ `n = 1, 2, 3, 4` vì nhóm bị thiếu số.

### Bài nâng cao gợi ý

- [227. Basic Calculator II](07-ngan-xep.md#p0227): tính biểu thức có `+ - * /` bằng ngăn xếp, đúng mẫu tổng quát của bài này.
- [224. Basic Calculator](07-ngan-xep.md#p0224): thêm dấu ngoặc, ngăn xếp lưu dấu của từng tầng.
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150): tính biểu thức dạng hậu tố bằng ngăn xếp.
- [172. Factorial Trailing Zeroes](#p0172): bài toán về giai thừa, tìm quy luật thay vì tính trực tiếp.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Math, Stack)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Stack)
- [227. Basic Calculator II](07-ngan-xep.md#p0227) (Math, Stack)
- [258. Add Digits](#p0258) (Math, Simulation)

---

## <a id="p1009"></a>1009. Complement of Base 10 Integer

**Độ khó:** Dễ · **Tag:** Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/complement-of-base-10-integer/) · [Lời giải 4 ngôn ngữ](../../easy/1009-complement-of-base-10-integer/)

### Bài toán hỏi gì

Cho một số nguyên không âm. Lật mọi bit trong biểu diễn nhị phân của nó (không tính số 0 đứng đầu; số 0 được viết là một chữ số `0`) và trả về giá trị thập phân của kết quả.

### Cách nghĩ

- **Ngây thơ:** đổi sang chuỗi nhị phân, thay `0` bằng `1` và ngược lại, rồi đổi lại số. Đúng nhưng tạo chuỗi không cần thiết.
- **Dùng phép `~`?** Phép NOT lật **cả 32 bit**, kể cả các số 0 đứng đầu, nên `~5` cho số âm chứ không phải 2. Ta chỉ muốn lật những bit thực sự được viết ra.
- **Câu hỏi đúng:** lật bit chính là XOR với 1. Vậy cần một **mặt nạ** toàn số 1, rộng đúng bằng số bit của `n`. Khi đó đáp án là `n XOR mask`.
- Dựng mặt nạ: bắt đầu từ `1`, dịch trái và thêm 1 cho tới khi `mask >= n`. Bắt đầu bằng 1 tự xử lý luôn trường hợp `n = 0` (đáp án 1).
- Vì mọi bit 1 của `n` đều nằm trong mặt nạ, `n XOR mask` cũng bằng `mask - n`; JS/TS dùng phép trừ để tránh dịch bit có dấu 32 bit.

### Kiến thức cần có trước

- Biểu diễn nhị phân, phép XOR, dịch bit.
- Tính chất `x XOR 1` lật bit, `x XOR 0` giữ nguyên (xem [136. Single Number](#p0136)).

### Ý tưởng và sơ đồ

Với `n = 5` (nhị phân `101`):

```mermaid
flowchart LR
    M1["mask = 1<br/>1 < 5"] --> M2["mask = 11 (3)<br/>3 < 5"]
    M2 --> M3["mask = 111 (7)<br/>7 >= 5, dừng"]
    M3 --> X["101 XOR 111 = 010"]
    X --> R(["Kết quả 2"])
```

Vì sao không dùng NOT trực tiếp:

```mermaid
flowchart TD
    N["n = 5 = 000...0101"] --> NOT["NOT n = 111...1010<br/>lật cả các số 0 đầu"]
    NOT --> BAD(["Số âm: sai"])
    N --> XOR["n XOR 0...0111"]
    XOR --> GOOD(["000...0010 = 2: đúng"])
```

### Các bước giải

1. Đặt `mask = 1`.
2. Trong khi `mask < n`: `mask = mask * 2 + 1` (tức dịch trái rồi thêm bit 1).
3. Trả về `n XOR mask`.

### Độ phức tạp

- **Thời gian:** O(log n), mỗi vòng thêm một bit.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Lật một nhóm bit" = XOR với mặt nạ có bit 1 ở đúng các vị trí đó.
- Mặt nạ toàn 1 rộng `w` bit là `2^w - 1`; có thể dựng bằng vòng lặp hoặc từ bit cao nhất của `n`.
- Cẩn thận số 0: nó có một chữ số, nên đáp án là 1 chứ không phải 0.
- Trong JS, toán tử bit làm việc trên số nguyên có dấu 32 bit; với số gần `2^31` nên dùng phép toán số học.
- Bài này giống hệt bài 476, chỉ khác cách đặt tên.

### Bài nâng cao gợi ý

- [476. Number Complement](#p0476): cùng bài với tên khác, luyện lại cách dựng mặt nạ.
- [191. Number of 1 Bits](#p0191): đếm bit 1, thao tác với bit thấp nhất.
- [190. Reverse Bits](#p0190): đảo thứ tự 32 bit bằng dịch và mặt nạ.
- [338. Counting Bits](#p0338): đếm bit cho mọi số từ 0 đến n bằng quy hoạch động trên bit.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation)
- [78. Subsets](09-quay-lui.md#p0078) (Bit Manipulation)
- [89. Gray Code](#p0089) (Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Bit Manipulation)
- [136. Single Number](#p0136) (Bit Manipulation)

---

## <a id="p1012"></a>1012. Numbers With Repeated Digits

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/numbers-with-repeated-digits/) · [Lời giải 4 ngôn ngữ](../../hard/1012-numbers-with-repeated-digits/)

### Bài toán hỏi gì

Đếm có bao nhiêu số nguyên từ 1 đến `n` mà trong cách viết thập phân có **ít nhất một chữ số lặp lại**.

### Cách nghĩ

- **Ngây thơ:** duyệt từng số từ 1 tới `n` và kiểm tra chữ số. Với `n` tới 10⁹ thì không thể.
- **Đảo bài toán:** "có ít nhất một chữ số lặp" khó đếm trực tiếp vì có quá nhiều cách lặp (lặp một lần, hai lần, nhiều chữ cùng lặp...). Phần bù của nó, "mọi chữ số đều khác nhau", lại rất dễ đếm bằng tổ hợp: mỗi vị trí chọn một chữ số chưa dùng. Vậy đáp án là `n - (số lượng số có chữ số đôi một khác nhau trong [1, n])`.
- **Đếm theo chữ số (digit counting):** đây là kỹ thuật kinh điển cho câu hỏi "có bao nhiêu số `<= n` thỏa tính chất X". Ta chia các số cần đếm thành hai nhóm:
  - Các số **ngắn hơn** `n`: không bị ràng buộc bởi `n`, đếm tự do.
  - Các số **cùng độ dài**: đi từ chữ số trái nhất, tại vị trí `i` giữ nguyên tiền tố của `n` và đặt một chữ số **nhỏ hơn** chữ số của `n`; khi đó các vị trí còn lại được tự do.
- **Mẹo biên:** đếm các số **nhỏ hơn hẳn** `n + 1` thay vì "nhỏ hơn hoặc bằng `n`". Phép đi tiền tố chỉ đếm các số nhỏ hơn hẳn, nên dùng `n + 1` sẽ tự động tính cả chính `n`.

### Kiến thức cần có trước

- Chỉnh hợp `P(m, k) = m · (m - 1) · ... · (m - k + 1)`: số cách xếp `k` chữ số khác nhau lấy từ `m` chữ số.
- Biểu diễn thập phân, tách chữ số của một số.
- Nguyên lý đếm phần bù.

### Ý tưởng và sơ đồ

**Số ngắn hơn**, độ dài `k`: chữ số đầu có 9 lựa chọn (1-9), các vị trí sau chọn lần lượt từ 9, 8, 7... chữ số còn lại, tức `9 · P(9, k - 1)`.

**Số cùng độ dài**: ví dụ `n = 999`, ta xét `N = 1000` (4 chữ số). Số ngắn hơn: `9 + 81 + 648 = 738`. Đi tiền tố của `1000`:

```mermaid
flowchart TD
    S["N = 1000, độ dài 4"] --> P0["Vị trí 0, chữ số 1<br/>chữ số nhỏ hơn, khác 0: không có"]
    P0 --> U0["Đánh dấu 1 đã dùng"]
    U0 --> P1["Vị trí 1, chữ số 0<br/>không có chữ số nhỏ hơn 0"]
    P1 --> U1["Đánh dấu 0 đã dùng"]
    U1 --> P2["Vị trí 2, chữ số 0<br/>0 đã dùng: dừng"]
    P2 --> R(["Thêm 0 số; tổng 738<br/>đáp án 999 - 738 = 261"])
```

Quy tắc tại mỗi vị trí `i` của `N`:

```mermaid
flowchart TD
    I["Vị trí i, chữ số d của N"] --> X["Với mỗi x nhỏ hơn d<br/>(x khác 0 nếu i = 0)"]
    X --> Q{"x đã có trong tiền tố?"}
    Q -- "Chưa" --> A["Cộng P(9 - i, L - i - 1)"]
    Q -- "Rồi" --> SK["Bỏ qua x"]
    A --> D{"d đã có trong tiền tố?"}
    SK --> D
    D -- "Rồi" --> STOP(["Dừng: mọi số giữ tiền tố này đều lặp"])
    D -- "Chưa" --> NEXT["Đánh dấu d, sang i + 1"]
```

Vì sao `P(9 - i, L - i - 1)`? Sau khi đặt xong `i + 1` chữ số đầu (đều khác nhau), còn `10 - (i + 1) = 9 - i` chữ số chưa dùng cho `L - i - 1` vị trí còn lại.

### Các bước giải

1. Lấy các chữ số của `n + 1`, gọi độ dài là `L`.
2. Cộng `9 · P(9, k - 1)` cho mọi `k` từ 1 đến `L - 1`.
3. Duyệt `i` từ 0, với tập `seen` các chữ số đã dùng trong tiền tố: với mỗi `x < digits[i]` (bắt đầu từ 1 nếu `i = 0`) chưa có trong `seen`, cộng `P(9 - i, L - i - 1)`.
4. Nếu `digits[i]` đã có trong `seen` thì dừng; ngược lại thêm vào và đi tiếp.
5. Trả về `n` trừ tổng đã đếm.

### Độ phức tạp

- **Thời gian:** O(log n · 10): tối đa 10 chữ số, mỗi chữ số thử tối đa 10 giá trị.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đếm phần bù** khi tính chất trực tiếp có nhiều trường hợp chồng chéo.
- Khuôn **digit counting**: tách "ngắn hơn" và "cùng độ dài", đi tiền tố và đặt chữ số nhỏ hơn. Khuôn này còn có dạng DP tổng quát (digit DP) với trạng thái `(vị trí, ràng buộc chặt, mặt nạ chữ số đã dùng)`.
- Dùng `n + 1` để đổi `<=` thành `<` gọn gàng; cẩn thận tràn số nếu `n` sát giới hạn kiểu (trong C# ta đổi sang `long` trước khi cộng 1).
- Đừng quên chữ số 0 không được đứng đầu.

### Bài nâng cao gợi ý

- [357. Count Numbers with Unique Digits](#p0357): phiên bản dễ, chỉ cần phần "số ngắn hơn" với giới hạn là lũy thừa của 10.
- [2376. Count Special Integers](https://leetcode.com/problems/count-special-integers/): chính là phần bù của bài này (đếm số có chữ số khác nhau), nên dùng lại nguyên khuôn.
- [902. Numbers At Most N Given Digit Set](#p0902): cùng khuôn đi tiền tố, nhưng chữ số được lấy từ một tập cho trước và được phép lặp.
- [233. Number of Digit One](#p0233): đếm theo chữ số ở dạng khác: đếm số lần chữ số 1 xuất hiện ở từng vị trí.

### Bài liên quan (cùng tag)

- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070) (Dynamic Programming, Math)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Dynamic Programming, Math)
- [233. Number of Digit One](#p0233) (Dynamic Programming, Math)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math)
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264) (Dynamic Programming, Math)

---

## <a id="p1015"></a>1015. Smallest Integer Divisible by K

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, Pigeonhole Principle · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-integer-divisible-by-k/) · [Lời giải 4 ngôn ngữ](../../medium/1015-smallest-integer-divisible-by-k/)

### Bài toán hỏi gì

Tìm độ dài của số nguyên dương nhỏ nhất chỉ gồm toàn chữ số 1 (như 1, 11, 111, ...) chia hết cho `k`; nếu không có số nào như vậy thì trả về -1.

### Cách nghĩ

- **Ngây thơ:** tạo lần lượt 1, 11, 111, ... và thử chia cho `k`. Các số này dài rất nhanh (có thể cần hàng chục nghìn chữ số), vượt mọi kiểu số nguyên.
- **Quan sát 1:** chỉ cần **số dư** khi chia cho `k`. Thêm một chữ số 1 vào cuối biến số `x` thành `10x + 1`, nên số dư biến từ `r` thành `(10r + 1) mod k`. Ta không bao giờ cần giữ số thật.
- **Quan sát 2:** số tận cùng bằng 1 thì lẻ và không tận cùng bằng 0 hay 5, nên **không bao giờ** chia hết cho 2 hay 5. Nếu `k` chia hết cho 2 hoặc 5, trả -1 ngay.
- **Quan sát 3 (nguyên lý chuồng bồ câu):** chỉ có `k` số dư khả dĩ. Sau tối đa `k` bước, hoặc đã gặp số dư 0, hoặc có số dư lặp lại; từ đó dãy đi vòng mãi và không bao giờ gặp số mới. Vì vậy vòng lặp chỉ cần chạy tối đa `k` lần, không sợ chạy vô hạn.
- Sâu hơn nữa: khi `k` nguyên tố cùng nhau với 10, phép biến `r → 10r + 1` là một song ánh trên các số dư, nên vòng lặp quay về điểm xuất phát `0`. Tức là với `k` như vậy luôn có đáp án.

### Kiến thức cần có trước

- Phép đồng dư: `(a · b + c) mod k = ((a mod k) · b + c) mod k`.
- Nguyên lý chuồng bồ câu.
- Phát hiện chu trình trong dãy lặp, như ở [202. Happy Number](#p0202).

### Ý tưởng và sơ đồ

Ví dụ `k = 7`:

```mermaid
flowchart LR
    A["1 chữ số<br/>r = 1"] --> B["2 chữ số<br/>r = 11 mod 7 = 4"]
    B --> C["3 chữ số<br/>r = 41 mod 7 = 6"]
    C --> D["4 chữ số<br/>r = 61 mod 7 = 5"]
    D --> E["5 chữ số<br/>r = 51 mod 7 = 2"]
    E --> F["6 chữ số<br/>r = 21 mod 7 = 0"]
    F --> R(["Đáp án 6: 111111 = 7 · 15873"])
```

Toàn bộ quyết định:

```mermaid
flowchart TD
    S{"k chia hết cho 2 hoặc 5?"} -- "Có" --> N(["-1"])
    S -- "Không" --> L["r = 0; lặp length = 1 .. k"]
    L --> U["r = (10r + 1) mod k"]
    U --> Q{"r == 0?"}
    Q -- "Có" --> R(["Trả về length"])
    Q -- "Không" --> L
```

### Các bước giải

1. Nếu `k % 2 == 0` hoặc `k % 5 == 0`, trả -1.
2. Đặt `r = 0`.
3. Với `length` từ 1 tới `k`: gán `r = (10r + 1) % k`; nếu `r == 0` thì trả `length`.
4. Nếu vòng lặp kết thúc (không xảy ra sau bước 1), trả -1.

### Độ phức tạp

- **Thời gian:** O(k), tối đa `k` bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi số cần xét quá lớn, hãy hỏi: tính chất cần kiểm tra có chỉ phụ thuộc **số dư** không? Nếu có, chỉ giữ số dư.
- Không gian trạng thái hữu hạn (`k` số dư) cho ta cận trên số bước nhờ chuồng bồ câu, tránh vòng lặp vô hạn.
- Loại trước các trường hợp hiển nhiên vô nghiệm (chia hết cho 2 hoặc 5) để lập luận gọn hơn.
- `10r + 1` với `r < k <= 10⁵` vẫn vừa kiểu `int`, không lo tràn.

### Bài nâng cao gợi ý

- [1018. Binary Prefix Divisible By 5](#p1018): cùng kỹ thuật giữ số dư khi nối thêm chữ số, nhưng ở hệ nhị phân.
- [166. Fraction to Recurring Decimal](#p0166): phép chia lặp lại cũng sinh ra chu trình số dư; phát hiện chu trình để tìm phần thập phân tuần hoàn.
- [1590. Make Sum Divisible by P](18-mang-cong-don-va-cay-fenwick.md#p1590): số dư kết hợp tổng tiền tố và bảng băm.

### Bài liên quan (cùng tag)

- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523) (Hash Table, Math, Pigeonhole Principle)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math)
- [149. Max Points on a Line](#p0149) (Hash Table, Math)
- [166. Fraction to Recurring Decimal](#p0166) (Hash Table, Math)
- [202. Happy Number](#p0202) (Hash Table, Math)

---

## <a id="p1017"></a>1017. Convert to Base -2

**Độ khó:** Trung bình · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/convert-to-base-2/) · [Lời giải 4 ngôn ngữ](../../medium/1017-convert-to-base-2/)

### Bài toán hỏi gì

Viết một số nguyên không âm `n` trong **cơ số -2**: một chuỗi gồm 0 và 1, trong đó các chữ số từ phải sang có trọng số 1, -2, 4, -8, 16, ...

### Cách nghĩ

- **Nhớ lại cơ số thường:** để đổi `n` sang cơ số `b`, lấy chữ số cuối là số dư `n mod b`, rồi chia `n` cho `b`, lặp lại. Cơ số -2 hoạt động y hệt, vì `n = (-2) · q + bit` vẫn là một phép chia có dư.
- **Chỗ khó:** chữ số phải là 0 hoặc 1. Trong nhiều ngôn ngữ, phép `%` và phép chia với số âm có thể cho số dư âm (ví dụ -1), không dùng được làm chữ số.
- **Cách gọn:** lấy `bit = n & 1`, tức tính chẵn lẻ của `n`, luôn là 0 hoặc 1 (kể cả khi `n` âm). Khi đó `n - bit` là số chẵn, chia **chính xác** cho -2 mà không cần làm tròn. Không còn phụ thuộc vào quy tắc làm tròn của từng ngôn ngữ.
- Vì sao chữ số cuối là tính chẵn lẻ? Mọi trọng số trừ trọng số cuối (1) đều chẵn (-2, 4, -8, ...), nên chẵn lẻ của `n` quyết định chữ số cuối, giống hệt cơ số 2.

### Kiến thức cần có trước

- Thuật toán đổi cơ số bằng chia liên tiếp, như [168. Excel Sheet Column Title](#p0168) (đổi số thành tên cột Excel) hay đổi sang cơ số 7.
- Phép AND bit `n & 1` để lấy bit thấp nhất (tính chẵn lẻ).
- Cách các ngôn ngữ chia số nguyên âm (làm tròn về 0 hay về âm vô cực).

### Ý tưởng và sơ đồ

Ví dụ `n = 6`:

```mermaid
flowchart TD
    A["n = 6: bit = 0<br/>n = (6 - 0) / -2 = -3"] --> B["n = -3: bit = 1<br/>n = (-3 - 1) / -2 = 2"]
    B --> C["n = 2: bit = 0<br/>n = (2 - 0) / -2 = -1"]
    C --> D["n = -1: bit = 1<br/>n = (-1 - 1) / -2 = 1"]
    D --> E["n = 1: bit = 1<br/>n = (1 - 1) / -2 = 0"]
    E --> R(["Đọc ngược các bit: 11010"])
```

Kiểm tra: `11010` = 16 - 8 + 0 - 2 + 0 = 6. Đúng.

Các bước trong một vòng lặp:

```mermaid
flowchart LR
    S{"n == 0?"} -- "Có" --> R(["Đảo ngược và nối các bit"])
    S -- "Không" --> B["bit = n & 1<br/>ghi bit"]
    B --> D["n = (n - bit) / -2"] --> S
```

Trường hợp `n = 0` ban đầu phải trả `"0"` riêng, vì vòng lặp không chạy lần nào.

### Các bước giải

1. Nếu `n == 0`, trả `"0"`.
2. Trong khi `n != 0`: `bit = n & 1`, ghi `bit`, rồi `n = (n - bit) / -2`.
3. Đảo ngược dãy bit đã ghi và nối thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(log n): mỗi bước trị tuyệt đối của `n` giảm khoảng một nửa.
- **Bộ nhớ:** O(log n) cho các chữ số.

### Sau bài này bạn nên biết

- Đổi cơ số luôn là "lấy dư, rồi chia"; cơ số âm chỉ đòi hỏi giữ số dư trong `{0, 1, ..., |b| - 1}`.
- Trừ số dư trước khi chia để phép chia **chính xác**, tránh khác biệt làm tròn giữa Python (`//` làm tròn xuống) và JS/C# (làm tròn về 0).
- `n & 1` cho đúng tính chẵn lẻ cả với số âm biểu diễn bù 2.
- Đừng quên trường hợp `n = 0`.

### Bài nâng cao gợi ý

- [504. Base 7](#p0504): đổi cơ số dương, có xử lý dấu; bài luyện khuôn cơ bản.
- [405. Convert a Number to Hexadecimal](#p0405): đổi sang hệ 16, với số âm dùng biểu diễn bù 2.
- [1073. Adding Two Negabinary Numbers](#p1073): cộng hai số trong cơ số -2, phải xử lý số nhớ có thể âm.
- [168. Excel Sheet Column Title](#p0168): một dạng đổi cơ số "lệch" (không có chữ số 0), cũng cần chỉnh số dư trước khi chia.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1018"></a>1018. Binary Prefix Divisible By 5

**Độ khó:** Dễ · **Tag:** Array, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-prefix-divisible-by-5/) · [Lời giải 4 ngôn ngữ](../../easy/1018-binary-prefix-divisible-by-5/)

### Bài toán hỏi gì

Cho một dãy bit, đọc dần từ trái sang như một số nhị phân đang dài ra. Với mỗi tiền tố, cho biết giá trị của nó có chia hết cho 5 hay không.

### Cách nghĩ

- **Ngây thơ:** giữ giá trị thật của tiền tố, mỗi bước `value = 2 · value + bit`, rồi kiểm tra `value % 5`. Nhưng sau khoảng 31 (hoặc 63) bit giá trị tràn kiểu số nguyên, còn dùng số nguyên lớn thì mỗi bước chậm dần.
- **Quan sát then chốt:** chia hết cho 5 chỉ phụ thuộc **số dư** cho 5, và phép biến `v → 2v + bit` tương thích với phép lấy dư: `(2v + bit) mod 5 = (2 · (v mod 5) + bit) mod 5`. Vậy chỉ cần giữ một số trong `{0, 1, 2, 3, 4}`.
- Có thể nhìn đây như một **ôtômat hữu hạn** 5 trạng thái: trạng thái là số dư hiện tại, mỗi bit đọc vào chuyển sang trạng thái mới; tiền tố chia hết cho 5 khi đang ở trạng thái 0.

### Kiến thức cần có trước

- Xây giá trị nhị phân từ trái sang bằng `2 · value + bit`.
- Tính chất của phép đồng dư với phép cộng và phép nhân.

### Ý tưởng và sơ đồ

Ví dụ `[1, 1, 1, 1, 0]`:

```mermaid
flowchart LR
    S["r = 0"] --> A["bit 1: r = 1<br/>false"]
    A --> B["bit 1: r = 3<br/>false"]
    B --> C["bit 1: r = 7 mod 5 = 2<br/>false"]
    C --> D["bit 1: r = 5 mod 5 = 0<br/>true (15)"]
    D --> E["bit 0: r = 0<br/>true (30)"]
```

Ôtômat 5 trạng thái (mũi tên ghi bit đọc vào):

```mermaid
stateDiagram-v2
    [*] --> R0
    R0 --> R0: 0
    R0 --> R1: 1
    R1 --> R2: 0
    R1 --> R3: 1
    R2 --> R4: 0
    R2 --> R0: 1
    R3 --> R1: 0
    R3 --> R2: 1
    R4 --> R3: 0
    R4 --> R4: 1
```

Mỗi trạng thái `Rk` là số dư `k`; câu trả lời của tiền tố là `true` khi đang ở `R0`.

### Các bước giải

1. Đặt `r = 0` và danh sách kết quả rỗng.
2. Với mỗi bit: `r = (2r + bit) % 5`, thêm `r == 0` vào kết quả.
3. Trả về danh sách kết quả.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1) ngoài danh sách kết quả O(n).

### Sau bài này bạn nên biết

- Khi chỉ cần biết tính chia hết của một số đang lớn dần, **chỉ giữ số dư**; đây là chìa khóa tránh tràn số.
- Mọi phép "nối thêm chữ số" đều là `value · base + digit`, và lấy dư được ở mỗi bước.
- Kiểm tra chia hết theo từng tiền tố tương đương một ôtômat hữu hạn có số trạng thái bằng số chia.

### Bài nâng cao gợi ý

- [1015. Smallest Integer Divisible by K](#p1015): cùng kỹ thuật giữ số dư khi nối thêm chữ số 1, kết hợp nguyên lý chuồng bồ câu.
- [1290. Convert Binary Number in a Linked List to Integer](06-danh-sach-lien-ket.md#p1290): xây giá trị nhị phân theo từng bit trên danh sách liên kết.
- [1680. Concatenation of Consecutive Binary Numbers](#p1680): nối rất nhiều số nhị phân và lấy dư theo một mô-đun lớn ở mỗi bước.

### Bài liên quan (cùng tag)

- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Array, Bit Manipulation)
- [136. Single Number](#p0136) (Array, Bit Manipulation)
- [137. Single Number II](#p0137) (Array, Bit Manipulation)
- [260. Single Number III](#p0260) (Array, Bit Manipulation)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation)

---

## <a id="p1025"></a>1025. Divisor Game

**Độ khó:** Dễ · **Tag:** Math, Dynamic Programming, Brainteaser, Game Theory, Impartial Game · [Đề bài trên LeetCode](https://leetcode.com/problems/divisor-game/) · [Lời giải 4 ngôn ngữ](../../easy/1025-divisor-game/)

### Bài toán hỏi gì

Hai người lần lượt chơi với một số `n`. Đến lượt, người chơi chọn một ước `x` của số hiện tại với `0 < x < n`, rồi thay số đó bằng `n - x`. Ai không còn nước đi thì thua. Nếu cả hai chơi tối ưu, người đi trước có thắng không?

### Cách nghĩ

- **Mô hình trò chơi:** mỗi giá trị `k` là một trạng thái. Trạng thái là **thắng** nếu có ít nhất một nước đi dẫn tới trạng thái **thua**; là **thua** nếu mọi nước đi đều dẫn tới trạng thái thắng (hoặc không có nước nào). Đây là cách tính chuẩn cho trò chơi hai người, không ngẫu nhiên, thông tin đầy đủ.
- **Cách chắc chắn đúng:** DP từ `1` tới `n`, với mỗi `k` thử mọi ước. Tốn khoảng O(n·√n), dư sức cho `n ≤ 1000`.
- **Nhìn bảng để tìm quy luật:** `1` thua, `2` thắng, `3` thua, `4` thắng, ... Số chẵn thắng, số lẻ thua. Nhưng đừng dừng ở "đoán", hãy chứng minh:
  - Từ số **chẵn**, luôn trừ được 1 (1 là ước của mọi số), để lại số **lẻ** cho đối thủ.
  - Số **lẻ** chỉ có ước lẻ; lẻ trừ lẻ ra **chẵn**. Vậy người cầm số lẻ buộc phải trả lại số chẵn. Riêng `1` là số lẻ không có nước đi nào.
- Kết luận: người cầm số chẵn giữ được thế "luôn cầm số chẵn", còn đối thủ cuối cùng bị kẹt ở 1. Đáp án chỉ là `n % 2 == 0`.

### Kiến thức cần có trước

- Trạng thái thắng/thua trong trò chơi tổ hợp hai người.
- Tính chẵn lẻ: lẻ trừ lẻ ra chẵn; ước của số lẻ đều lẻ.
- Bài khởi động cùng kiểu: [292. Nim Game](#p0292).

### Ý tưởng và sơ đồ

Bảng thắng/thua nhỏ, mũi tên là nước đi (T: thắng, B: bại):

```mermaid
flowchart LR
    S1["1: B<br/>(không có nước)"]
    S2["2: T"] -- "trừ 1" --> S1
    S3["3: B"] -- "trừ 1" --> S2
    S4["4: T"] -- "trừ 1" --> S3
    S4 -- "trừ 2" --> S2
    S5["5: B"] -- "trừ 1" --> S4
    S6["6: T"] -- "trừ 1" --> S5
    S6 -- "trừ 2" --> S4
    S6 -- "trừ 3" --> S3
```

Mọi trạng thái lẻ chỉ có mũi tên sang trạng thái chẵn (thắng), nên lẻ là bại. Trạng thái chẵn luôn có mũi tên "trừ 1" sang trạng thái lẻ (bại), nên chẵn là thắng.

```mermaid
stateDiagram-v2
    Chan: Cầm số chẵn (thắng)
    Le: Cầm số lẻ (thua)
    Chan --> Le: trừ 1
    Le --> Chan: trừ một ước lẻ
```

### Các bước giải

1. Trả về `n % 2 == 0`.
2. (Để tự kiểm chứng) viết DP: `win[1] = false`; `win[k] = true` nếu tồn tại ước `x < k` với `win[k - x] = false`. So với công thức trên các `n` nhỏ.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với trò chơi tổ hợp, bắt đầu bằng **bảng thắng/thua** trên giá trị nhỏ; quy luật thường hiện ra rất sớm.
- Một quy luật đoán được phải đi kèm **chiến lược giữ thế**: chỉ ra nước đi giữ mình ở trạng thái thắng và chứng minh đối thủ không thoát ra được.
- Tính bất biến (ở đây là chẵn lẻ) là công cụ chứng minh mạnh nhất cho các bài "brainteaser".
- Nếu không tìm ra quy luật, DP trạng thái thắng/thua vẫn là lời giải hợp lệ.

### Bài nâng cao gợi ý

- [292. Nim Game](#p0292): quy luật theo số dư khi chia 4, chứng minh bằng chiến lược giữ thế.
- [877. Stone Game](10-quy-hoach-dong.md#p0877): người đi trước luôn thắng nhờ một lập luận chẵn lẻ về vị trí các đống.
- [1510. Stone Game IV](10-quy-hoach-dong.md#p1510): không có công thức gọn, phải dùng DP thắng/thua.
- [464. Can I Win](10-quy-hoach-dong.md#p0464): trạng thái là tập số đã dùng, DP với mặt nạ bit.

### Bài liên quan (cùng tag)

- [292. Nim Game](#p0292) (Brainteaser, Game Theory, Impartial Game, Math)
- [810. Chalkboard XOR Game](#p0810) (Brainteaser, Game Theory, Impartial Game, Math)
- [375. Guess Number Higher or Lower II](10-quy-hoach-dong.md#p0375) (Dynamic Programming, Game Theory, Math)
- [464. Can I Win](10-quy-hoach-dong.md#p0464) (Dynamic Programming, Game Theory, Math)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Dynamic Programming, Game Theory, Math)
- [877. Stone Game](10-quy-hoach-dong.md#p0877) (Dynamic Programming, Game Theory, Math)

---

## <a id="p1033"></a>1033. Moving Stones Until Consecutive

**Độ khó:** Trung bình · **Tag:** Math, Brainteaser · [Đề bài trên LeetCode](https://leetcode.com/problems/moving-stones-until-consecutive/) · [Lời giải 4 ngôn ngữ](../../medium/1033-moving-stones-until-consecutive/)

### Bài toán hỏi gì

Ba viên đá nằm ở ba vị trí nguyên khác nhau trên trục số. Mỗi lượt, lấy một viên ở **đầu mút** (nhỏ nhất hoặc lớn nhất) và đặt vào một ô trống nằm **giữa hai đầu mút hiện tại** (không trùng viên ở giữa). Trò chơi dừng khi ba viên đứng liền nhau. Tìm số lượt **ít nhất** và **nhiều nhất** có thể.

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi chuỗi nước đi bằng BFS/DFS trên trạng thái (ba vị trí). Được với toạ độ nhỏ nhưng thừa; bài này là một câu đố, có công thức.
- Sắp xếp để có `x < y < z`. Đặt hai khoảng hở `g1 = y − x − 1` và `g2 = z − y − 1` (số ô trống giữa các viên). Trạng thái kết thúc là `g1 = g2 = 0`.
- **Nhiều nhất:** mỗi nước đi đưa một viên đầu mút vào trong, làm tổng số ô trống `g1 + g2 = z − x − 2` giảm **ít nhất 1**. Nếu luôn chỉ nhích viên đầu mút vào **đúng một ô**, tổng giảm đúng 1 mỗi lần. Vậy tối đa là `z − x − 2`.
- **Ít nhất:** xét từng trường hợp.
  - Đã liền nhau (`z − x = 2`): 0 lượt.
  - Có một khoảng hở bằng 0 hoặc 1 (`y − x ≤ 2` hoặc `z − y ≤ 2`): 1 lượt. Nếu hai viên đã sát nhau, nhảy viên thứ ba tới sát chúng; nếu giữa hai viên đúng một ô trống, nhảy viên thứ ba vào ô đó.
  - Còn lại: 2 lượt, đưa mỗi viên đầu mút tới sát viên giữa. Không thể ít hơn vì một lượt chỉ đặt được một viên và cả hai khoảng hở đều lớn.
- Bài học: khi bài toán là "trò chơi" với ít trạng thái, hãy tìm **đại lượng giảm dần** (ở đây là tổng ô trống) để chặn số nước đi.

### Kiến thức cần có trước

- Sắp xếp ba số.
- Lập luận bất biến / đại lượng đơn điệu (monovariant).
- Phân tích trường hợp cẩn thận.

### Ý tưởng và sơ đồ

Phân loại số lượt ít nhất:

```mermaid
flowchart TD
    S["Sắp xếp: x < y < z"] --> Q1{"z − x == 2?"}
    Q1 -- "Có" --> Z(["ít nhất = 0"])
    Q1 -- "Không" --> Q2{"y − x ≤ 2 hoặc z − y ≤ 2?"}
    Q2 -- "Có" --> O(["ít nhất = 1"])
    Q2 -- "Không" --> T(["ít nhất = 2"])
    S --> M(["nhiều nhất = z − x − 2"])
```

Ví dụ `1, 2, 5`: các viên `1, 2` đã sát nhau, nhảy `5` tới `3` là xong (1 lượt). Để kéo dài, mỗi lượt chỉ nhích viên đầu mút vào một ô: `5 → 4`, rồi `4 → 3`. Tổng 2 lượt = `5 − 1 − 2`.

```mermaid
flowchart LR
    A["1 2 _ _ 5<br/>trống: 2"] -- "5 → 4" --> B["1 2 _ 4<br/>trống: 1"]
    B -- "4 → 3" --> C(["1 2 3<br/>trống: 0"])
```

### Các bước giải

1. Sắp xếp `a, b, c` thành `x, y, z`.
2. `most = z − x − 2`.
3. `least = 0` nếu `z − x == 2`; ngược lại `1` nếu `y − x ≤ 2` hoặc `z − y ≤ 2`; ngược lại `2`.
4. Trả về `[least, most]`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài đố trạng thái nhỏ, tìm **đại lượng đơn điệu** để chặn số bước tối đa, rồi chỉ ra một chiến lược đạt đúng chặn đó.
- Số bước tối thiểu thường chỉ có vài giá trị (0, 1, 2); hãy liệt kê điều kiện cho từng giá trị.
- Cạm bẫy: khoảng hở đúng 1 ô (`y − x = 2`) vẫn cho đáp án 1 lượt, dễ bị bỏ sót nếu chỉ xét "hai viên kề nhau".

### Bài nâng cao gợi ý

- [1040. Moving Stones Until Consecutive II](03-cua-so-truot.md#p1040): nhiều viên đá, luật khác, cần cửa sổ trượt cho số lượt ít nhất.
- [1217. Minimum Cost to Move Chips to The Same Position](#p1217): một bài đố trên trục số giải bằng quan sát tính chẵn lẻ.
- [462. Minimum Moves to Equal Array Elements II](#p0462): đưa các điểm về một chỗ, lập luận bằng trung vị.

### Bài liên quan (cùng tag)

- [292. Nim Game](#p0292) (Brainteaser, Math)
- [319. Bulb Switcher](#p0319) (Brainteaser, Math)
- [810. Chalkboard XOR Game](#p0810) (Brainteaser, Math)
- [1025. Divisor Game](#p1025) (Brainteaser, Math)
- [1227. Airplane Seat Assignment Probability](#p1227) (Brainteaser, Math)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)

---

## <a id="p1037"></a>1037. Valid Boomerang

**Độ khó:** Dễ · **Tag:** Array, Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-boomerang/) · [Lời giải 4 ngôn ngữ](../../easy/1037-valid-boomerang/)

### Bài toán hỏi gì

Cho ba điểm trên mặt phẳng. Kiểm tra xem ba điểm có đôi một khác nhau và **không** cùng nằm trên một đường thẳng hay không.

### Cách nghĩ

- **Cách hay nghĩ đầu tiên:** so sánh hệ số góc của hai đoạn `p1p2` và `p1p3`. Nhưng hệ số góc cần phép chia: đoạn thẳng đứng gây chia cho 0, số thực gây sai số, và hai điểm trùng nhau lại là một trường hợp riêng phải xử lý.
- **Câu hỏi then chốt:** ba điểm thẳng hàng khi nào? Khi tam giác chúng tạo ra **có diện tích bằng 0** (tam giác "dẹt").
- Diện tích (có dấu, nhân 2) của tam giác chính là **tích có hướng** của hai vectơ `p2 − p1` và `p3 − p1`:
  `(x2 − x1)·(y3 − y1) − (y2 − y1)·(x3 − x1)`.
- Tích có hướng bằng 0 bao gồm luôn trường hợp hai điểm trùng nhau (một vectơ bằng 0). Một công thức xử lý **mọi** trường hợp, chỉ dùng phép nhân số nguyên, không có sai số.
- Thực chất đây là phép so sánh hai hệ số góc `Δy₁/Δx₁ = Δy₂/Δx₂` sau khi **nhân chéo** để khử mẫu số.

### Kiến thức cần có trước

- Vectơ và hiệu hai điểm.
- Tích có hướng trong mặt phẳng (định thức 2×2).
- Mẹo nhân chéo để so sánh hai phân số.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Ba điểm p1, p2, p3"] --> V["u = p2 − p1<br/>v = p3 − p1"]
    V --> C["cross = u.x · v.y − u.y · v.x"]
    C --> Q{"cross == 0?"}
    Q -- "Có" --> F(["false: thẳng hàng<br/>hoặc có điểm trùng"])
    Q -- "Không" --> T(["true: tạo thành tam giác"])
```

Ví dụ `[[1,1],[2,3],[3,2]]`: `u = (1, 2)`, `v = (2, 1)`, tích có hướng `1·1 − 2·2 = −3 ≠ 0`, nên là boomerang. Với `[[1,1],[2,2],[3,3]]`: `u = (1,1)`, `v = (2,2)`, tích `1·2 − 1·2 = 0`, thẳng hàng.

### Các bước giải

1. Lấy toạ độ ba điểm.
2. Tính `(x2 − x1)·(y3 − y1)` và `(y2 − y1)·(x3 − x1)`.
3. Trả `true` nếu hai tích khác nhau.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tích có hướng** là công cụ cơ bản của hình học tính toán: kiểm tra thẳng hàng, hướng quay (trái/phải), diện tích đa giác.
- Tránh phép chia khi so sánh tỉ số: **nhân chéo** để giữ mọi thứ là số nguyên.
- Một công thức tốt thường "nuốt" luôn các trường hợp đặc biệt (điểm trùng, đường thẳng đứng); hãy ưu tiên nó thay vì rẽ nhánh.

### Bài nâng cao gợi ý

- [149. Max Points on a Line](#p0149): đếm nhiều điểm nhất trên một đường thẳng, cần chuẩn hoá hệ số góc.
- [1232. Check If It Is a Straight Line](#p1232): tổng quát lên n điểm, dùng đúng phép kiểm tra tích có hướng.
- [812. Largest Triangle Area](#p0812): dùng tích có hướng để tính diện tích tam giác.
- [593. Valid Square](#p0593): một bài hình học nhỏ khác chỉ dùng phép tính số nguyên.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)
- [587. Erect the Fence](#p0587) (Array, Geometry, Math)
- [812. Largest Triangle Area](#p0812) (Array, Geometry, Math)
- [883. Projection Area of 3D Shapes](#p0883) (Array, Geometry, Math)

---

## <a id="p1073"></a>1073. Adding Two Negabinary Numbers

**Độ khó:** Trung bình · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/adding-two-negabinary-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/1073-adding-two-negabinary-numbers/)

### Bài toán hỏi gì

Hai số được viết trong **cơ số -2** dưới dạng mảng chữ số 0/1, chữ số có nghĩa lớn nhất đứng đầu, không có số 0 thừa ở đầu. Hãy trả về tổng của chúng, cũng trong cơ số -2 và cùng dạng mảng.

### Cách nghĩ

- **Ngây thơ:** đổi cả hai số sang hệ thập phân, cộng, rồi đổi ngược lại. Mảng có thể dài tới 1000 chữ số, tức giá trị khoảng 2^1000, tràn mọi kiểu số nguyên thông thường (trừ Python). Không ổn.
- **Cộng theo cột như ở trường**, từ phải sang trái, chỉ cần nghĩ lại về **số nhớ**. Vị trí `k` có trọng số `(-2)^k`, vị trí kế tiếp nặng gấp `-2` lần. Nếu tổng một cột là `s`, ta cần chữ số `d ∈ {0, 1}` và số nhớ `c` sao cho `s = d + (-2) · c`.
- Từ đó `d = s & 1` (tính chẵn lẻ) và `c = -(s - d) / 2 = -(s >> 1)` (dịch phải số học). Trong hệ nhị phân thường số nhớ là `+(s >> 1)`; ở đây **chỉ đổi dấu**.
- Kiểm tra miền giá trị: tổng một cột = chữ số + chữ số + số nhớ, nằm trong `-1..3`, và số nhớ luôn trong `{-1, 0, 1}`, nên vòng lặp luôn kết thúc.
- **Bẫy:** số nhớ âm có thể triệt tiêu các chữ số phía trước (ví dụ `1 + (-1) = 0`), nên kết quả có thể có số 0 thừa ở đầu, cần cắt bỏ, nhưng giữ lại ít nhất một chữ số.

### Kiến thức cần có trước

- Cộng hai số theo từng chữ số với số nhớ: [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002), [67. Add Binary](04-xu-ly-chuoi.md#p0067).
- Biểu diễn số trong một cơ số bất kỳ: giá trị = tổng `d_k · b^k`.
- Phép `&` và dịch phải số học trên số âm.

### Ý tưởng và sơ đồ

Bảng chuyển tổng cột thành chữ số và số nhớ:

```mermaid
flowchart LR
    S["Tổng cột s"] --> D["Chữ số d = s & 1"]
    S --> C["Số nhớ c = -(s >> 1)"]
    D --> T["s = -1: d 1, c 1<br/>s = 0: d 0, c 0<br/>s = 1: d 1, c 0<br/>s = 2: d 0, c -1<br/>s = 3: d 1, c -1"]
    C --> T
```

Ví dụ `[1, 1, 1, 1, 1]` (giá trị 11) cộng `[1, 0, 1]` (giá trị 5), đi từ chữ số phải nhất:

```mermaid
flowchart LR
    K0["Cột 0: 1+1+0 = 2<br/>ghi 0, nhớ -1"] --> K1["Cột 1: 1+0-1 = 0<br/>ghi 0, nhớ 0"]
    K1 --> K2["Cột 2: 1+1+0 = 2<br/>ghi 0, nhớ -1"]
    K2 --> K3["Cột 3: 1-1 = 0<br/>ghi 0, nhớ 0"]
    K3 --> K4["Cột 4: 1<br/>ghi 1, nhớ 0"]
    K4 --> R(["Đọc ngược: 1 0 0 0 0 = 16"])
```

Kiểm tra: `(-2)^4 = 16 = 11 + 5`.

### Các bước giải

1. Đặt `i`, `j` ở chữ số cuối của hai mảng, `carry = 0`.
2. Khi còn chữ số ở một trong hai mảng hoặc `carry != 0`: cộng các chữ số còn lại và `carry` thành `s`, ghi `s & 1`, đặt `carry = -(s >> 1)`.
3. Bỏ các số 0 ở cuối danh sách chữ số đã ghi (chính là số 0 thừa ở đầu số), giữ ít nhất một chữ số.
4. Đảo ngược và trả về.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi cột xử lý O(1) và số cột chỉ dài hơn tối đa vài chữ số.
- **Bộ nhớ:** O(n + m) cho kết quả.

### Sau bài này bạn nên biết

- Thuật toán cộng theo cột chạy với **mọi cơ số**, kể cả cơ số âm; chỉ cần giải `s = d + b · c` với `d` trong tập chữ số hợp lệ.
- Với cơ số âm, số nhớ có thể âm; dùng dịch phải số học (`>>`) cho đúng với số âm.
- Luôn chuẩn hóa kết quả: bỏ số 0 thừa nhưng không trả về mảng rỗng.

### Bài nâng cao gợi ý

- [1017. Convert to Base -2](#p1017): đổi một số nguyên sang cơ số -2, cùng phép chia lấy dư điều chỉnh dấu.
- [989. Add to Array-Form of Integer](#p0989): cộng mảng chữ số với một số nguyên, luyện xử lý số nhớ.
- [67. Add Binary](04-xu-ly-chuoi.md#p0067): cộng hai chuỗi nhị phân, phiên bản cơ số dương của bài này.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p1093"></a>1093. Statistics from a Large Sample

**Độ khó:** Trung bình · **Tag:** Array, Math, Probability and Statistics · [Đề bài trên LeetCode](https://leetcode.com/problems/statistics-from-a-large-sample/) · [Lời giải 4 ngôn ngữ](../../medium/1093-statistics-from-a-large-sample/)

### Bài toán hỏi gì

Một mẫu rất lớn gồm các số nguyên trong khoảng `0..255` chỉ được cho dưới dạng **bảng tần suất**: `count[k]` là số lần giá trị `k` xuất hiện. Hãy trả về nhỏ nhất, lớn nhất, trung bình, trung vị và yếu vị (mốt, được đảm bảo duy nhất), dưới dạng số thực.

### Cách nghĩ

- **Ngây thơ:** dựng lại mẫu đầy đủ rồi tính như thường. Mẫu có thể chứa tới một tỷ số, nên bung ra là không thể về bộ nhớ lẫn thời gian.
- **Câu hỏi mở khóa:** mỗi đại lượng thống kê thật sự cần biết gì về mẫu? Nhỏ nhất và lớn nhất chỉ cần biết giá trị nào **có mặt**. Trung bình chỉ cần **tổng** và **số phần tử**, mà tổng bằng `Σ k · count[k]`. Yếu vị là chỉ số có tần suất lớn nhất. Tất cả đọc được thẳng từ 256 bộ đếm.
- **Trung vị là phần cần nghĩ:** trung vị cần phần tử ở **vị trí giữa** của mẫu đã sắp xếp. Bảng tần suất thực chất đã là một mẫu sắp xếp được "nén": các giá trị `0, 1, 2, ...` lần lượt chiếm những khối vị trí dài `count[k]`. Cộng dồn tần suất (tổng tiền tố) cho biết mỗi khối bắt đầu và kết thúc ở đâu, nên vị trí `i` thuộc về giá trị `k` đầu tiên có tổng cộng dồn vượt quá `i`.
- **Gộp hai trường hợp chẵn lẻ:** lấy trung bình của phần tử ở vị trí `(total - 1) / 2` và `total / 2` (chia nguyên). Khi `total` lẻ, hai vị trí trùng nhau; khi chẵn, đó là hai phần tử giữa.
- **Tràn số:** tổng `Σ k · count[k]` có thể tới khoảng 2,5 · 10¹¹, vượt kiểu `int` 32 bit; C# cần `long`.

### Kiến thức cần có trước

- Định nghĩa trung bình, trung vị, yếu vị.
- Tổng tiền tố trên mảng đếm (giống bước đếm của sắp xếp đếm - counting sort).
- Kiểu số nguyên 64 bit để tránh tràn.

### Ý tưởng và sơ đồ

Bảng tần suất là mẫu đã sắp xếp ở dạng nén. Ví dụ `count[1] = 1, count[2] = 3, count[3] = 4` (8 phần tử):

```mermaid
flowchart LR
    K1["giá trị 1<br/>vị trí 0"] --> K2["giá trị 2<br/>vị trí 1..3"]
    K2 --> K3["giá trị 3<br/>vị trí 4..7"]
    K3 --> M(["vị trí 3 → 2, vị trí 4 → 3<br/>trung vị = 2.5"])
```

Một lượt qua 256 bộ đếm cho gần như mọi thứ:

```mermaid
flowchart TD
    C["Duyệt k = 0..255 với count[k] > 0"] --> MIN["min = k đầu tiên"]
    C --> MAX["max = k cuối cùng"]
    C --> SUM["total += count[k]<br/>sum += k · count[k]"]
    C --> MODE["mode = k có count lớn nhất"]
    SUM --> MEAN(["mean = sum / total"])
    SUM --> MED["valueAt((total-1)/2), valueAt(total/2)<br/>bằng tổng cộng dồn"]
    MED --> MEDIAN(["median = trung bình hai giá trị"])
```

### Các bước giải

1. Duyệt các bộ đếm: ghi `min` (giá trị có mặt đầu tiên), `max` (cuối cùng), `total`, `sum` (64 bit), `mode`.
2. Hàm `valueAt(i)`: cộng dồn `count[k]` từ `k = 0`; trả `k` đầu tiên mà tổng cộng dồn lớn hơn `i`.
3. `median = (valueAt((total - 1) / 2) + valueAt(total / 2)) / 2`.
4. Trả `[min, max, sum / total, median, mode]`.

### Độ phức tạp

- **Thời gian:** O(256), không phụ thuộc kích thước mẫu.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi miền giá trị nhỏ mà số lượng lớn, hãy làm việc trên **bảng tần suất** thay vì dữ liệu gốc.
- Tìm phần tử thứ `i` trong mảng đếm = tìm khối chứa vị trí `i` bằng tổng cộng dồn; với miền lớn có thể dùng tìm kiếm nhị phân trên tổng tiền tố.
- Mẹo `(total - 1) / 2` và `total / 2` gộp trung vị chẵn và lẻ thành một công thức.
- Luôn ước lượng độ lớn của tổng trước khi chọn kiểu dữ liệu.

### Bài nâng cao gợi ý

- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004): trung vị của hai mảng đã sắp xếp, cũng là bài "tìm phần tử thứ k" nhưng không có bảng đếm.
- [295. Find Median from Data Stream](15-thiet-ke-cau-truc-du-lieu.md#p0295): trung vị khi dữ liệu đến dần; với miền giá trị nhỏ có thể dùng đúng bảng đếm như bài này.
- [480. Sliding Window Median](03-cua-so-truot.md#p0480): trung vị trên cửa sổ trượt, cần cấu trúc dữ liệu linh hoạt hơn.

### Bài liên quan (cùng tag)

- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) (Array, Math, Probability and Statistics)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)

---

## <a id="p1103"></a>1103. Distribute Candies to People

**Độ khó:** Dễ · **Tag:** Math, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/distribute-candies-to-people/) · [Lời giải 4 ngôn ngữ](../../easy/1103-distribute-candies-to-people/)

### Bài toán hỏi gì

Có `n` người đứng thành vòng tròn. Ta phát kẹo lần lượt: lần thứ nhất 1 viên, lần thứ hai 2 viên, lần thứ ba 3 viên... cứ thế đi vòng quanh nhiều lượt; lần phát cuối cùng chỉ đưa phần kẹo còn lại. Hỏi cuối cùng mỗi người nhận được bao nhiêu viên.

### Cách nghĩ

- **Mô phỏng trực tiếp có chậm không?** Câu hỏi đầu tiên với bài mô phỏng luôn là: *vòng lặp chạy bao nhiêu lần?* Số kẹo có thể tới 10⁹, nghe thì đáng sợ, nhưng ta không phát từng viên mà phát từng **lần**, và mỗi lần lớn hơn lần trước 1.
- **Quan sát then chốt:** sau `k` lần phát, tổng đã phát là `1 + 2 + ... + k = k(k+1)/2`. Muốn tổng này đạt 10⁹ thì `k` chỉ cỡ `√(2 · 10⁹) ≈ 44 721`. Vậy mô phỏng chỉ tốn khoảng 45 nghìn bước, rất nhẹ.
- **Có công thức đóng không?** Có: dùng căn bậc hai để biết đã phát trọn bao nhiêu lần, rồi cộng cấp số cộng cho từng người. Nhưng công thức dễ sai lệch một đơn vị (off-by-one) ở lần cuối và người cuối, trong khi không đem lại lợi ích thực tế ở giới hạn này. Đây là bài học đáng nhớ: **ước lượng số bước trước, rồi mới quyết định có cần toán hay không.**
- Chi tiết duy nhất cần cẩn thận: lần phát cuối là `min(số cần phát, số còn lại)`.

### Kiến thức cần có trước

- Tổng cấp số cộng `1 + 2 + ... + k = k(k+1)/2`.
- Phép chia lấy dư để đi vòng tròn: người nhận lần thứ `i` là `i mod n`.
- Ước lượng độ phức tạp từ giới hạn đề bài.

### Ý tưởng và sơ đồ

Ví dụ 10 viên, 3 người:

```mermaid
flowchart LR
    A["Lần 0: người 0 nhận 1<br/>còn 9"] --> B["Lần 1: người 1 nhận 2<br/>còn 7"]
    B --> C["Lần 2: người 2 nhận 3<br/>còn 4"]
    C --> D["Lần 3: người 0 cần 4<br/>nhận min(4, 4) = 4, còn 0"]
    D --> R(["Kết quả [5, 2, 3]"])
```

Vòng lặp của lời giải:

```mermaid
flowchart TD
    S["give = 1, i = 0"] --> Q{"Còn kẹo?"}
    Q -- "Không" --> R(["Trả về result"])
    Q -- "Có" --> M["amount = min(give, candies)"]
    M --> U["result[i mod n] += amount<br/>candies -= amount"]
    U --> N["give += 1, i += 1"] --> Q
```

Vì số lần phát chỉ là O(√candies), toàn bộ mô phỏng nhanh hơn cả việc khởi tạo một mảng kích thước bằng số kẹo.

### Các bước giải

1. Tạo mảng `result` gồm `n` số 0, đặt `give = 1`, `i = 0`.
2. Khi còn kẹo: `amount = min(give, candies)`; cộng vào `result[i % n]`; trừ khỏi `candies`.
3. Tăng `give` và `i` lên 1, lặp lại.
4. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(√candies + n), vì số lần phát tăng như căn bậc hai của tổng kẹo.
- **Bộ nhớ:** O(n) cho mảng kết quả.

### Sau bài này bạn nên biết

- Đừng hoảng trước con số 10⁹: hãy hỏi **vòng lặp thực sự chạy bao nhiêu lần**. Khi mỗi bước tăng dần, số bước thường chỉ cỡ căn bậc hai.
- Tổng tam giác `k(k+1)/2` xuất hiện rất thường xuyên; nhận ra nó giúp ước lượng nhanh.
- Khi mô phỏng đủ nhanh, ưu tiên mô phỏng: ít lỗi hơn công thức đóng.
- Phần dư `i mod n` là cách chuẩn để đi vòng tròn qua mảng.

### Bài nâng cao gợi ý

- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441): cũng là tổng tam giác, nhưng phải tìm số hàng bằng công thức hoặc tìm kiếm nhị phân.
- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069): tính căn bậc hai nguyên, nền tảng nếu muốn viết lời giải bằng công thức đóng.
- [575. Distribute Candies](01-mang-va-bang-bam.md#p0575): một bài chia kẹo khác, chuyển sang tư duy đếm số loại khác nhau bằng tập hợp.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation)
- [258. Add Digits](#p0258) (Math, Simulation)
- [412. Fizz Buzz](12-ma-tran-khoang-mo-phong.md#p0412) (Math, Simulation)
- [415. Add Strings](04-xu-ly-chuoi.md#p0415) (Math, Simulation)
- [537. Complex Number Multiplication](04-xu-ly-chuoi.md#p0537) (Math, Simulation)

---

## <a id="p1104"></a>1104. Path In Zigzag Labelled Binary Tree

**Độ khó:** Trung bình · **Tag:** Math, Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1104-path-in-zigzag-labelled-binary-tree/)

### Bài toán hỏi gì

Một cây nhị phân đầy đủ vô hạn được đánh số theo từng tầng bắt đầu từ 1, nhưng các tầng xen kẽ đổi chiều: tầng lẻ đánh từ trái sang phải, tầng chẵn đánh từ phải sang trái (kiểu "zigzag"). Cho một nhãn, liệt kê các nhãn trên đường đi từ gốc xuống nút đó.

### Cách nghĩ

- **Ngây thơ:** dựng thật các tầng của cây tới tầng chứa nhãn, ghi lại vị trí của từng nhãn, rồi leo ngược lên. Nhãn tới 10⁶ thì cây có khoảng 2 · 10⁶ nút, tốn bộ nhớ và thời gian không cần thiết.
- **Nhớ lại cây đánh số kiểu heap:** nếu đánh số bình thường (mọi tầng trái sang phải) thì cha của `x` đơn giản là `x / 2`, con là `2x` và `2x + 1`. Đây là cách lưu heap trong mảng.
- **Câu hỏi then chốt:** zigzag khác cách đánh thường ở chỗ nào? Mỗi tầng `d` vẫn chứa **đúng tập nhãn** `2^d .. 2^(d+1) - 1`, chỉ là thứ tự bị **đảo ngược** ở một nửa số tầng. Đảo ngược trong đoạn `[start, end]` biến `x` thành **ảnh gương** `start + end - x`.
- **Leo một tầng:** lấy ảnh gương của nhãn hiện tại (đổi sang số "thường"), chia đôi để ra cha trong cây thường. Vì tầng phía trên có chiều ngược lại, số vừa thu được chính là ảnh gương của nhãn zigzag của cha. Hai lần đảo gộp lại thành một công thức gọn: `cha = (start + end - nhãn) / 2`, với `start`, `end` là biên của tầng **hiện tại**.
- Không cần biết tầng hiện tại là chẵn hay lẻ: công thức đúng cho mọi tầng, nhờ tính xen kẽ.

### Kiến thức cần có trước

- Đánh số cây nhị phân kiểu heap (cách lưu heap trong mảng): cha của `x` là `x / 2`, con là `2x` và `2x + 1`.
- Lũy thừa của 2 và độ dài từng tầng của cây nhị phân đầy đủ.
- Duyệt cây theo tầng kiểu zigzag: [103. Binary Tree Zigzag Level Order Traversal](13-cay-nhi-phan.md#p0103).

### Ý tưởng và sơ đồ

Bốn tầng đầu của cây zigzag (tầng thứ hai và thứ tư đánh số từ phải sang trái):

```mermaid
flowchart TD
    N1["1"] --> N3["3"]
    N1 --> N2["2"]
    N3 --> N4["4"]
    N3 --> N5["5"]
    N2 --> N6["6"]
    N2 --> N7["7"]
    N4 --> N15["15"]
    N4 --> N14["14"]
    N5 --> N13["13"]
    N5 --> N12["12"]
```

Leo từ nhãn 14 lên gốc bằng công thức ảnh gương:

```mermaid
flowchart LR
    A["14 ở tầng [8, 15]<br/>(8 + 15 - 14) / 2 = 4"] --> B["4 ở tầng [4, 7]<br/>(4 + 7 - 4) / 2 = 3"]
    B --> C["3 ở tầng [2, 3]<br/>(2 + 3 - 3) / 2 = 1"]
    C --> D["1 ở tầng [1, 1]<br/>(1 + 1 - 1) / 2 = 0, dừng"]
    D --> R(["Đảo ngược: [1, 3, 4, 14]"])
```

Mỗi bước, `start` giảm một nửa và `end = 2 · start - 1`, nên chỉ cần một biến để theo dõi tầng.

### Các bước giải

1. Tìm `start` là lũy thừa của 2 lớn nhất không vượt quá `label` (nhãn đầu tầng).
2. Lặp khi `label ≥ 1`: ghi `label` vào đường đi; `end = 2 · start - 1`; `label = (start + end - label) / 2`; `start = start / 2`.
3. Đảo ngược danh sách (ta thu từ dưới lên) và trả về.

### Độ phức tạp

- **Thời gian:** O(log label), mỗi tầng một bước.
- **Bộ nhớ:** O(log label) cho đường đi.

### Sau bài này bạn nên biết

- **Cây đầy đủ không cần dựng ra:** với cách đánh số kiểu heap, quan hệ cha con là phép tính số học.
- Khi một cấu trúc "gần giống" cấu trúc quen thuộc, hãy tìm **phép biến đổi** đưa nó về cấu trúc quen thuộc (ở đây là phép lấy ảnh gương), giải ở đó rồi đổi ngược lại.
- Ảnh gương của `x` trong đoạn `[a, b]` là `a + b - x`: một công cụ nhỏ dùng được rất nhiều nơi.
- Cẩn thận tràn số khi tính `start + end` ở ngôn ngữ dùng `int` 32 bit với nhãn lớn; lời giải C# dùng `long` cho chắc chắn.

### Bài nâng cao gợi ý

- [103. Binary Tree Zigzag Level Order Traversal](13-cay-nhi-phan.md#p0103): duyệt cây theo tầng kiểu zigzag, phiên bản trên cây thật.
- [662. Maximum Width of Binary Tree](13-cay-nhi-phan.md#p0662): dùng chỉ số kiểu heap (`2i`, `2i + 1`) để đo độ rộng từng tầng.
- [222. Count Complete Tree Nodes](13-cay-nhi-phan.md#p0222): khai thác tính chất cây đầy đủ để đếm nút nhanh hơn O(n).
- [236. Lowest Common Ancestor of a Binary Tree](13-cay-nhi-phan.md#p0236): tìm tổ tiên chung; trong cây đánh số heap chỉ cần chia đôi nhãn lớn hơn cho tới khi hai nhãn bằng nhau.

### Bài liên quan (cùng tag)

- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Tree, Math, Tree)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Binary Tree, Math, Tree)
- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Binary Tree, Tree)
- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095) (Binary Tree, Tree)
- [98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098) (Binary Tree, Tree)
- [99. Recover Binary Search Tree](13-cay-nhi-phan.md#p0099) (Binary Tree, Tree)

---

## <a id="p1131"></a>1131. Maximum of Absolute Value Expression

**Độ khó:** Trung bình · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-of-absolute-value-expression/) · [Lời giải 4 ngôn ngữ](../../medium/1131-maximum-of-absolute-value-expression/)

### Bài toán hỏi gì

Có hai mảng cùng độ dài. Với mỗi cặp chỉ số `i, j`, ta cộng ba khoảng cách: độ lệch giữa hai phần tử của mảng thứ nhất, độ lệch giữa hai phần tử của mảng thứ hai, và độ lệch giữa hai chỉ số (tất cả lấy trị tuyệt đối). Tìm tổng lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, O(n²). Với n tới 40 000 thì khoảng 1,6 tỉ phép tính, quá chậm.
- **Cái gì làm khó?** Chính các dấu trị tuyệt đối: chúng trộn `i` và `j` vào nhau nên không tách được thành "phần của `i`" trừ "phần của `j`". Nếu không có trị tuyệt đối, `(a[i] - a[j]) + (b[i] - b[j]) + (i - j)` = `f(i) - f(j)` với `f(k) = a[k] + b[k] + k`, và bài toán chỉ còn là `max f - min f`, O(n).
- **Câu hỏi mở khóa:** làm sao "gỡ" trị tuyệt đối? Dùng đẳng thức `|x| = max(x, -x)`. Tổng ba trị tuyệt đối bằng **max trên mọi cách chọn dấu** của tổng có dấu. Mỗi cách chọn dấu cho ra một biểu thức tách được thành `f(i) - f(j)`.
- Có 8 cách chọn dấu, nhưng biểu thức đối xứng theo `i, j` nên có thể giả sử `i ≥ j`, cố định dấu của `|i - j|` là `+`. Còn lại 4 tổ hợp `(p, q)` với `p, q ∈ {+1, -1}`.
- Với mỗi tổ hợp, `max f - min f` không bao giờ vượt quá đáp án thật (mỗi tổng có dấu ≤ tổng trị tuyệt đối), và tổ hợp "đúng dấu" của cặp tối ưu đạt đúng đáp án. Vì vậy lấy max của 4 giá trị là chính xác.

Đây là mẹo kinh điển với **khoảng cách Manhattan**: `|dx| + |dy| = max(|dx + dy|, |dx - dy|)`, biến bài khoảng cách thành bài max/min trên các "tọa độ xoay".

### Kiến thức cần có trước

- Trị tuyệt đối và đẳng thức `|x| = max(x, -x)`.
- Mẫu "max hiệu `f(i) - f(j)`" như trong [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): chỉ cần theo dõi max và min.
- Khoảng cách Manhattan trên lưới.

### Ý tưởng và sơ đồ

Gỡ trị tuyệt đối biến một bài O(n²) thành bốn lượt quét O(n):

```mermaid
flowchart TD
    E["|a_i - a_j| + |b_i - b_j| + |i - j|"] --> M["= max trên các dấu p, q<br/>của f(i) - f(j)"]
    M --> F1["p=+1, q=+1<br/>f = a + b + k"]
    M --> F2["p=+1, q=-1<br/>f = a - b + k"]
    M --> F3["p=-1, q=+1<br/>f = -a + b + k"]
    M --> F4["p=-1, q=-1<br/>f = -a - b + k"]
    F1 --> R["Mỗi trường hợp: max f - min f"]
    F2 --> R
    F3 --> R
    F4 --> R
    R --> A(["Đáp án = lớn nhất trong 4 giá trị"])
```

Ví dụ nhỏ `a = [1, 2, 3, 4]`, `b = [-1, 4, 5, 6]`, xét trường hợp `p = +1, q = +1`:

```mermaid
flowchart LR
    K0["k=0: f = 1 - 1 + 0 = 0"] --> K1["k=1: f = 2 + 4 + 1 = 7"]
    K1 --> K2["k=2: f = 3 + 5 + 2 = 10"]
    K2 --> K3["k=3: f = 4 + 6 + 3 = 13"]
    K3 --> R(["max - min = 13 - 0 = 13"])
```

Kiểm tra lại: cặp `(0, 3)` cho `3 + 7 + 3 = 13`, đúng là đáp án.

### Các bước giải

1. Đặt `best = 0`.
2. Với mỗi cặp dấu `(p, q)` trong `{(1,1), (1,-1), (-1,1), (-1,-1)}`:
   1. Duyệt `k`, tính `f(k) = p·a[k] + q·b[k] + k`.
   2. Cập nhật `hi = max(hi, f)` và `lo = min(lo, f)`.
   3. `best = max(best, hi - lo)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), bốn lượt quét tuyến tính.
- **Bộ nhớ:** O(1), chỉ giữ `hi`, `lo` và `best`.

### Sau bài này bạn nên biết

- **Gỡ trị tuyệt đối bằng liệt kê dấu:** tổng `d` trị tuyệt đối thành max trên `2^d` tổng có dấu, mỗi tổng tách được theo biến. Với số chiều nhỏ, đây là cách nhanh nhất.
- **Biểu thức tách được → max - min:** khi đáp án có dạng `f(i) - f(j)` và không ràng buộc thứ tự, chỉ cần max và min của `f`.
- Tận dụng **đối xứng** (giả sử `i ≥ j`) để giảm số trường hợp từ 8 xuống 4.
- Giá trị có thể tới khoảng 4·10⁶, vẫn vừa kiểu `int`; nhưng với ràng buộc lớn hơn nên nghĩ tới tràn số.

### Bài nâng cao gợi ý

- [1014. Best Sightseeing Pair](10-quy-hoach-dong.md#p1014): tách `values[i] + i` và `values[j] - j`, cùng tinh thần "tách biểu thức theo biến".
- [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): phiên bản một chiều của "max hiệu", có thêm ràng buộc thứ tự.
- [1584. Min Cost to Connect All Points](14-do-thi-bfs-dfs.md#p1584): dùng khoảng cách Manhattan giữa các điểm, nơi mẹo gỡ trị tuyệt đối rất hữu ích.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p1154"></a>1154. Day of the Year

**Độ khó:** Dễ · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/day-of-the-year/) · [Lời giải 4 ngôn ngữ](../../easy/1154-day-of-the-year/)

### Bài toán hỏi gì

Cho một ngày theo lịch Gregory dạng chuỗi `YYYY-MM-DD`, cho biết đó là ngày thứ mấy trong năm (ngày 1 tháng 1 là ngày thứ 1).

### Cách nghĩ

- **Phân rã câu hỏi:** "ngày thứ mấy trong năm" = (tổng số ngày của các tháng **đã trôi qua trọn vẹn**) + (ngày trong tháng hiện tại). Không cần thư viện ngày giờ.
- **Chỗ duy nhất dễ sai:** tháng Hai có 29 ngày trong năm nhuận. Quy tắc Gregory có ba tầng: chia hết cho 4 thì nhuận, **trừ** năm tròn thế kỷ (chia hết cho 100), **nhưng** năm chia hết cho 400 lại nhuận. Vì thế 2000 nhuận còn 1900 thì không.
- **Tách chuỗi:** định dạng cố định nên lấy năm, tháng, ngày theo vị trí ký tự là đủ, không cần tách theo dấu `-`.
- Đây là bài dễ, nhưng là bài tập tốt về **xử lý trường hợp biên** và về việc biến quy tắc đời thực thành biểu thức logic chính xác.

### Kiến thức cần có trước

- Tách chuỗi con và chuyển chuỗi thành số.
- Phép chia lấy dư và kết hợp điều kiện bằng `and` / `or`.

### Ý tưởng và sơ đồ

Quy tắc năm nhuận dưới dạng cây quyết định:

```mermaid
flowchart TD
    Y["Năm y"] --> A{"y chia hết cho 400?"}
    A -- "Có" --> L1(["Nhuận"])
    A -- "Không" --> B{"y chia hết cho 100?"}
    B -- "Có" --> N1(["Không nhuận"])
    B -- "Không" --> C{"y chia hết cho 4?"}
    C -- "Có" --> L2(["Nhuận"])
    C -- "Không" --> N2(["Không nhuận"])
```

Vết tính cho `2004-03-01` (2004 nhuận):

```mermaid
flowchart LR
    P["Tách: y = 2004, m = 3, d = 1"] --> T["Tháng 2 = 29 ngày"]
    T --> S["Tháng 1 + tháng 2<br/>= 31 + 29 = 60"]
    S --> R(["60 + 1 = 61"])
```

Cùng ngày đó năm 2003 cho 31 + 28 + 1 = 60.

### Các bước giải

1. Lấy năm, tháng, ngày từ các vị trí cố định của chuỗi.
2. Tạo bảng số ngày của 12 tháng; nếu năm nhuận thì đặt tháng Hai là 29.
3. Cộng số ngày của các tháng từ 1 đến `tháng - 1`, cộng thêm ngày, trả kết quả.

### Độ phức tạp

- **Thời gian:** O(1), tối đa 11 phép cộng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Biểu thức năm nhuận chuẩn: `(y % 4 == 0 and y % 100 != 0) or y % 400 == 0`. Viết sai thứ tự điều kiện là lỗi kinh điển.
- Mẹo **tổng tiền tố trên bảng tháng**: nếu cần trả lời nhiều truy vấn, lưu sẵn số ngày tích lũy đầu mỗi tháng.
- Khi kiểm thử bài ngày tháng, luôn thử năm tròn thế kỷ (1900, 2000), ngày 1/1, ngày 31/12 và ngày ngay sau tháng Hai.

### Bài nâng cao gợi ý

- [1185. Day of the Week](#p1185): đếm số ngày từ một mốc rồi lấy dư cho 7.
- [1360. Number of Days Between Two Dates](#p1360): quy mỗi ngày thành "số ngày kể từ mốc" bằng chính kỹ thuật của bài này.
- [1507. Reformat Date](04-xu-ly-chuoi.md#p1507): luyện tách và chuẩn hóa chuỗi ngày tháng.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Math, String)
- [168. Excel Sheet Column Title](#p0168) (Math, String)

---

## <a id="p1175"></a>1175. Prime Arrangements

**Độ khó:** Dễ · **Tag:** Math, Primality Test, Sieve Theory, Prime Number Sieve · [Đề bài trên LeetCode](https://leetcode.com/problems/prime-arrangements/) · [Lời giải 4 ngôn ngữ](../../easy/1175-prime-arrangements/)

### Bài toán hỏi gì

Đếm số cách xếp các số từ 1 đến `n` thành một dãy sao cho mọi số nguyên tố đều đứng ở vị trí nguyên tố (vị trí đánh số từ 1). Kết quả lấy theo modulo 1 000 000 007.

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị rồi kiểm tra: n! hoán vị, với `n = 100` là con số khổng lồ. Không khả thi.
- **Câu hỏi mở khóa:** điều kiện thực sự ép buộc điều gì? Gọi `p` là số số nguyên tố trong `1..n`. Vì các vị trí cũng chạy từ 1 đến `n`, nên số **vị trí** nguyên tố cũng đúng bằng `p`.
- `p` số nguyên tố phải nằm trong `p` vị trí nguyên tố, nên chúng **lấp kín** các vị trí đó. Hệ quả: các số không nguyên tố bắt buộc nằm ở `n - p` vị trí còn lại. Điều kiện "số nguyên tố ở vị trí nguyên tố" hóa ra tương đương với "chia dãy thành hai nhóm tách biệt".
- Hai nhóm được sắp xếp **độc lập** với nhau: nhóm nguyên tố có `p!` cách, nhóm còn lại có `(n - p)!` cách. Theo quy tắc nhân, đáp án là `p! · (n - p)!`.
- Phần còn lại chỉ là kỹ thuật: đếm số nguyên tố bằng **sàng Eratosthenes**, và nhân giai thừa với phép modulo sau mỗi bước để không tràn số.

### Kiến thức cần có trước

- Quy tắc nhân trong tổ hợp, hoán vị `k!`.
- Sàng Eratosthenes để đếm số nguyên tố nhỏ hơn hoặc bằng `n`.
- Số học modulo: `(a · b) mod M = ((a mod M) · (b mod M)) mod M`.

### Ý tưởng và sơ đồ

Với `n = 5`: các số nguyên tố là 2, 3, 5 nên `p = 3`; các vị trí nguyên tố cũng là 2, 3, 5.

```mermaid
flowchart LR
    N["n = 5"] --> S["Sàng: nguyên tố = {2, 3, 5}<br/>p = 3"]
    S --> G1["Nhóm nguyên tố<br/>3 số vào 3 vị trí 2, 3, 5<br/>3! = 6 cách"]
    S --> G2["Nhóm còn lại {1, 4}<br/>2 số vào vị trí 1, 4<br/>2! = 2 cách"]
    G1 --> R(["6 · 2 = 12"])
    G2 --> R
```

Sàng Eratosthenes: mỗi số nguyên tố `i` gạch bỏ các bội `i·i, i·i + i, ...`. Bắt đầu từ `i·i` vì các bội nhỏ hơn đã bị số nguyên tố nhỏ hơn gạch rồi.

```mermaid
flowchart TD
    I["i = 2"] --> C{"i · i <= n?"}
    C -- "Không" --> DONE(["Đếm các số còn đánh dấu nguyên tố"])
    C -- "Có" --> P{"i còn là nguyên tố?"}
    P -- "Có" --> X["Gạch i·i, i·i + i, ... đến n"] --> NX["i = i + 1"]
    P -- "Không" --> NX
    NX --> C
```

### Các bước giải

1. Tạo mảng đánh dấu `isPrime[0..n]`, đặt 0 và 1 là không nguyên tố.
2. Chạy sàng với `i` từ 2 khi `i · i <= n`, gạch các bội của mỗi số nguyên tố.
3. Đếm `p` = số phần tử còn đánh dấu nguyên tố.
4. Tính `ans = 1`, nhân lần lượt `2, 3, ..., p` rồi `2, 3, ..., n - p`, mỗi lần lấy modulo 10^9 + 7.

### Độ phức tạp

- **Thời gian:** O(n log log n) cho sàng, cộng O(n) cho hai giai thừa.
- **Bộ nhớ:** O(n) cho mảng sàng.

### Sau bài này bạn nên biết

- **Đọc kỹ điều kiện để tìm cấu trúc ẩn:** một ràng buộc trông phức tạp có thể chỉ là "chia thành các nhóm độc lập", và khi đó đáp án là tích các cách xếp từng nhóm.
- Sàng Eratosthenes là công cụ chuẩn khi cần biết tính nguyên tố của mọi số trong một khoảng.
- **Tràn số khi nhân modulo:** hai số gần 10^9 nhân nhau vượt quá 2^53, nên trong JavaScript/TypeScript phải dùng `BigInt` (hoặc tách phép nhân); trong C# dùng `long`; Python thì không lo.
- Trường hợp biên: `n = 1` không có số nguyên tố nào, đáp án là `0! · 1! = 1`.

### Bài nâng cao gợi ý

- [204. Count Primes](#p0204): luyện riêng sàng Eratosthenes và tối ưu của nó.
- [2523. Closest Prime Numbers in Range](https://leetcode.com/problems/closest-prime-numbers-in-range/): dùng sàng rồi xử lý thêm trên danh sách số nguyên tố.
- [1922. Count Good Numbers](#p1922): đếm tổ hợp theo vị trí, kết hợp lũy thừa nhanh theo modulo.
- [46. Permutations](09-quay-lui.md#p0046): sinh hoán vị, để thấy rõ vì sao đếm bằng công thức nhanh hơn nhiều so với liệt kê.

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Math, Primality Test, Prime Number Sieve, Sieve Theory)
- [762. Prime Number of Set Bits in Binary Representation](#p0762) (Math, Primality Test)
- [866. Prime Palindrome](#p0866) (Math, Primality Test)
- [1390. Four Divisors](#p1390) (Math, Sieve Theory)
- [1952. Three Divisors](#p1952) (Math, Sieve Theory)
- [1994. The Number of Good Subsets](#p1994) (Math, Sieve Theory)

---

## <a id="p1177"></a>1177. Can Make Palindrome from Substring

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/can-make-palindrome-from-substring/) · [Lời giải 4 ngôn ngữ](../../medium/1177-can-make-palindrome-from-substring/)

### Bài toán hỏi gì

Mỗi truy vấn chỉ ra một đoạn con của chuỗi `s` và một ngân sách `k`. Được phép sắp xếp lại các ký tự của đoạn con tùy ý và thay tối đa `k` ký tự bằng chữ bất kỳ. Với mỗi truy vấn, hỏi có thể biến đoạn con thành một palindrome hay không.

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, đếm tần suất 26 chữ cái trong đoạn con. Mỗi truy vấn tốn O(độ dài đoạn), tổng có thể lên tới 10^5 · 10^5. Quá chậm.
- **Câu hỏi thứ nhất: thật sự cần biết gì về đoạn con?** Vì được sắp xếp lại tùy ý, thứ tự không quan trọng, chỉ số lượng mỗi chữ. Một tập chữ cái xếp được thành palindrome khi và chỉ khi **tối đa một chữ có số lần lẻ** (chữ đó nằm giữa).
- **Một lần thay giải quyết được hai chữ lẻ:** đổi một chữ lẻ `x` thành một chữ lẻ khác `y` thì cả `x` và `y` đều thành chẵn. Nếu có `odd` chữ lẻ, cần `odd / 2` (làm tròn xuống) lần thay; một chữ lẻ còn dư được đặt ở giữa. Vậy điều kiện là `odd / 2 <= k`.
- **Câu hỏi thứ hai: chỉ cần tính chẵn lẻ, có gì rẻ hơn đếm?** Tính chẵn lẻ của 26 chữ vừa khít trong một số 26 bit, và "thêm một chữ" chính là **lật một bit**, tức phép XOR. XOR có tính chất giống phép cộng ở chỗ có thể "trừ" được: `x XOR x = 0`.
- Vì vậy dùng **tổng tiền tố phiên bản XOR**: `prefix[i]` là mặt nạ chẵn lẻ của `s[0..i)`. Mặt nạ của đoạn `s[l..r]` là `prefix[r + 1] XOR prefix[l]`, phần chung bị triệt tiêu. Mỗi truy vấn chỉ còn một phép XOR và một lần đếm bit.

### Kiến thức cần có trước

- Điều kiện để một tập chữ xếp thành palindrome, như trong [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409).
- Tổng tiền tố (prefix sum) và cách tính tổng đoạn bằng hiệu hai tiền tố.
- Phép toán bit: XOR, dịch bit, đếm số bit 1 (popcount).

### Ý tưởng và sơ đồ

Với `s = "abcda"`, mặt nạ tiền tố (ghi bit theo thứ tự `e d c b a`):

```mermaid
flowchart LR
    P0["prefix[0]<br/>00000"] -- "a" --> P1["prefix[1]<br/>00001"]
    P1 -- "b" --> P2["prefix[2]<br/>00011"]
    P2 -- "c" --> P3["prefix[3]<br/>00111"]
    P3 -- "d" --> P4["prefix[4]<br/>01111"]
    P4 -- "a" --> P5["prefix[5]<br/>01110"]
```

Truy vấn `(0, 3, 1)`, đoạn `"abcd"`: mặt nạ là `prefix[4] XOR prefix[0] = 01111`, có 4 chữ lẻ, cần 2 lần thay, ngân sách 1 nên **không được**. Truy vấn `(0, 4, 1)`, đoạn `"abcda"`: `prefix[5] XOR prefix[0] = 01110`, 3 chữ lẻ, cần 1 lần thay nên **được**.

```mermaid
flowchart TD
    Q["Truy vấn (l, r, k)"] --> M["mask = prefix[r+1] XOR prefix[l]"]
    M --> O["odd = số bit 1 của mask"]
    O --> C{"odd / 2 <= k?"}
    C -- "Có" --> T(["true"])
    C -- "Không" --> F(["false"])
```

### Các bước giải

1. Tạo `prefix` dài `n + 1`, `prefix[0] = 0`.
2. Với mỗi `i`, `prefix[i + 1] = prefix[i] XOR (1 << (s[i] - 'a'))`.
3. Với truy vấn `(l, r, k)`: `mask = prefix[r + 1] XOR prefix[l]`, `odd = popcount(mask)`.
4. Ghi `odd / 2 <= k` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n + q), popcount trên số 26 bit coi như hằng số.
- **Bộ nhớ:** O(n) cho mảng tiền tố.

### Sau bài này bạn nên biết

- **Chỉ giữ đúng thông tin cần:** khi điều kiện chỉ phụ thuộc vào chẵn lẻ, nén 26 bộ đếm thành 26 bit.
- **Tổng tiền tố không chỉ dành cho phép cộng:** bất kỳ phép toán nào có "phép ngược" (cộng/trừ, XOR/XOR) đều dùng được để tính nhanh giá trị một đoạn.
- Lỗi lệch một hay gặp: đoạn `s[l..r]` bao gồm cả `r`, nên dùng `prefix[r + 1]`, không phải `prefix[r]`.
- Nhớ làm tròn xuống `odd / 2`: một chữ lẻ đứng giữa là hợp lệ, không cần thay.

### Bài nâng cao gợi ý

- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): cùng mặt nạ chẵn lẻ tiền tố, kết hợp bảng băm lưu vị trí đầu tiên.
- [1542. Find Longest Awesome Substring](10-quy-hoach-dong.md#p1542): đoạn con dài nhất xếp được thành palindrome, cũng dựa trên mặt nạ chẵn lẻ.
- [1915. Number of Wonderful Substrings](#p1915): đếm đoạn con có tối đa một chữ lẻ bằng mặt nạ tiền tố và bảng đếm.
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409): bài nền về điều kiện chẵn lẻ của palindrome.

### Bài liên quan (cùng tag)

- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Hash Table, String)
- [1178. Number of Valid Words for Each Puzzle](#p1178) (Array, Bit Manipulation, Hash Table, String)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Hash Table, String)
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](#p1442) (Array, Bit Manipulation, Hash Table, Prefix Sum)
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Bit Manipulation, Hash Table, Prefix Sum, String)

---

## <a id="p1178"></a>1178. Number of Valid Words for Each Puzzle

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Bit Manipulation, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/) · [Lời giải 4 ngôn ngữ](../../hard/1178-number-of-valid-words-for-each-puzzle/)

### Bài toán hỏi gì

Mỗi câu đố là một chuỗi gồm 7 chữ cái khác nhau. Một từ được coi là **khớp** với câu đố khi từ đó chứa chữ cái đầu tiên của câu đố và mọi chữ cái của từ đều có trong câu đố. Với mỗi câu đố, đếm số từ khớp với nó.

### Cách nghĩ

- **Ngây thơ:** so mỗi từ với mỗi câu đố. Có tới 10^5 từ và 10^4 câu đố, tức 10^9 cặp, quá chậm dù mỗi lần so là nhanh.
- **Bước 1: điều gì của một từ thực sự quan trọng?** Chỉ là **tập chữ cái** nó dùng; số lần lặp và thứ tự đều không ảnh hưởng. Tập con của 26 chữ cái biểu diễn gọn bằng **mặt nạ 26 bit**. Nhiều từ khác nhau có cùng mặt nạ (`"aaaa"` và `"a"`), nên ta gom chúng lại: bảng băm `count[mask]`.
- **Bước 2: đảo chiều câu hỏi.** Thay vì hỏi "từ này khớp với câu đố nào?", hãy hỏi "từ khớp với câu đố này phải có mặt nạ như thế nào?". Câu trả lời: mặt nạ đó là **tập con** của 7 chữ cái trong câu đố và **chứa** chữ cái đầu.
- **Quan sát mở khóa:** 7 chữ cái mà chữ đầu bắt buộc có, nên chỉ còn 6 chữ tự do, tức **2^6 = 64** tập con. Mỗi câu đố chỉ cần tra 64 mặt nạ trong bảng băm. Tổng chi phí là 64 · 10^4, rất nhỏ.
- Đây là lúc chọn chiều duyệt phía "nhỏ": số tập con của câu đố là hằng số, còn số từ thì lớn. Lời khuyên chung: **duyệt phía có ít khả năng hơn, tra phía còn lại bằng bảng băm**.
- Tối ưu nhỏ: từ có hơn 7 chữ cái khác nhau không bao giờ khớp với câu đố nào, bỏ qua ngay khi đếm.

### Kiến thức cần có trước

- Biểu diễn tập hợp bằng mặt nạ bit: hợp là `|`, kiểm tra phần tử là `&`.
- Liệt kê mọi tập con, như [78. Subsets](09-quay-lui.md#p0078).
- Bảng băm đếm tần suất.

### Ý tưởng và sơ đồ

Liệt kê mọi tập con của mặt nạ `rest` bằng mẹo `sub = (sub - 1) & rest`: trừ 1 làm bit thấp nhất đang bật tắt đi và bật tất cả bit thấp hơn, còn `& rest` giữ lại chỉ các bit thuộc `rest`. Ví dụ `rest` gồm hai chữ `b` và `c` (`110`):

```mermaid
flowchart LR
    S1["sub = 110<br/>{b, c}"] --> S2["(110 - 1) & 110<br/>= 100 {c}"]
    S2 --> S3["(100 - 1) & 110<br/>= 010 {b}"]
    S3 --> S4["(010 - 1) & 110<br/>= 000 {}"]
    S4 --> STOP(["sub = 0: dừng<br/>sau khi xử lý"])
```

Với mỗi `sub`, mặt nạ cần tra là `sub | first`, nên chữ cái đầu luôn có mặt.

Toàn bộ quy trình:

```mermaid
flowchart TD
    W["Mỗi từ"] --> MW["Tính mặt nạ chữ cái"]
    MW --> B{"Số bit <= 7?"}
    B -- "Có" --> CNT["count[mask]++"]
    B -- "Không" --> SKIP["Bỏ qua"]
    P["Mỗi câu đố"] --> F["first = bit chữ đầu<br/>rest = 6 chữ còn lại"]
    F --> E["Duyệt 64 tập con sub của rest"]
    E --> ADD["total += count[sub | first]"]
    CNT --> ADD
    ADD --> R(["Ghi total cho câu đố"])
```

Ví dụ: các từ `apple`, `pleas`, `please` có mặt nạ lần lượt `{a, e, l, p}`, `{a, e, l, p, s}`, `{a, e, l, p, s}`. Câu đố `saelpxy` (chữ đầu `s`) chỉ có một tập con chứa `s` trùng với mặt nạ có sẵn, đó là `{a, e, l, p, s}`, với `count` bằng 2. Từ `apple` không có `s` nên không khớp. Đáp án 2.

### Các bước giải

1. Với mỗi từ, tính mặt nạ; nếu số bit không quá 7 thì tăng `count[mask]`.
2. Với mỗi câu đố, đặt `first = 1 << (p[0] - 'a')`, `rest` là mặt nạ của 6 chữ còn lại.
3. Cho `sub = rest`, lặp: cộng `count[sub | first]` vào tổng; nếu `sub == 0` thì dừng; ngược lại `sub = (sub - 1) & rest`.
4. Ghi tổng vào kết quả.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ + 64 · số câu đố).
- **Bộ nhớ:** O(số từ) cho bảng đếm mặt nạ.

### Sau bài này bạn nên biết

- **Mặt nạ bit cho tập chữ cái** là cách chuẩn hóa mạnh: gom các đối tượng "tương đương" về cùng một khóa.
- **Mẹo liệt kê tập con** `sub = (sub - 1) & mask` duyệt đúng 2^(số bit) tập con, theo thứ tự giảm dần. Nhớ xử lý cả tập rỗng trước khi dừng, nếu không sẽ bỏ sót trường hợp từ chỉ gồm chữ cái đầu.
- **Đảo chiều câu hỏi** khi một phía có số khả năng nhỏ và bị chặn (ở đây 64), còn phía kia lớn.
- Bài này còn có lời giải bằng trie, nhưng cách mặt nạ + bảng băm vừa gọn vừa nhanh.

### Bài nâng cao gợi ý

- [318. Maximum Product of Word Lengths](#p0318): dùng mặt nạ chữ cái để kiểm tra hai từ không chung chữ nào trong O(1).
- [2135. Count Words Obtained After Adding a Letter](https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/): mặt nạ chữ cái kết hợp bảng băm, thử thêm từng chữ.
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255): duyệt tập con các từ, kiểm tra ràng buộc số lượng chữ.
- [2157. Groups of Strings](https://leetcode.com/problems/groups-of-strings/): mặt nạ chữ cái kết hợp hợp nhất tập hợp (union-find), khó hơn.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String, Trie)
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421) (Array, Bit Manipulation, Hash Table, Trie)
- [648. Replace Words](16-cay-tien-to-trie.md#p0648) (Array, Hash Table, String, Trie)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Hash Table, String)

---

## <a id="p1184"></a>1184. Distance Between Bus Stops

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/distance-between-bus-stops/) · [Lời giải 4 ngôn ngữ](../../easy/1184-distance-between-bus-stops/)

### Bài toán hỏi gì

Các trạm xe buýt nằm trên một vòng tròn, `distance[i]` là độ dài đoạn đường từ trạm `i` đến trạm kế tiếp. Xe chạy được cả hai chiều; tìm quãng đường ngắn nhất giữa hai trạm cho trước.

### Cách nghĩ

- **Ngây thơ:** mô phỏng xe chạy theo chiều thuận từ `start` đến `destination` (có thể vòng qua chỉ số 0), rồi mô phỏng chiều ngược, so sánh. Làm được nhưng dễ sai vì phải xử lý chuyện quay vòng chỉ số theo cả hai chiều.
- **Quan sát mở khóa:** trên một vòng tròn, giữa hai điểm chỉ có **đúng hai đường**, và chúng ghép lại thành **cả vòng**. Vậy chỉ cần tính một đường; đường kia là `tổng vòng - đường thứ nhất`.
- **Đơn giản hóa chỉ số:** đặt `lo = min(start, destination)`, `hi = max(start, destination)`. Đường đi theo chỉ số tăng từ `lo` đến `hi` là tổng `distance[lo..hi)`, một đoạn liên tục, không cần quay vòng. Đổi chỗ `start` và `destination` không làm thay đổi đáp án vì đường đi hai chiều.
- Mọi thứ gói gọn trong một vòng lặp: vừa cộng tổng vòng, vừa cộng phần thuộc đoạn `[lo, hi)`.

### Kiến thức cần có trước

- Duyệt mảng và tính tổng một đoạn.
- Mảng vòng (circular array): phần tử cuối nối với phần tử đầu.

### Ý tưởng và sơ đồ

Với `distance = [1, 2, 3, 4]`, đi từ trạm 0 đến trạm 3:

```mermaid
flowchart LR
    S0(["Trạm 0"]) -- "1" --> S1(["Trạm 1"])
    S1 -- "2" --> S2(["Trạm 2"])
    S2 -- "3" --> S3(["Trạm 3"])
    S3 -- "4" --> S0
```

Chiều thuận 0 → 1 → 2 → 3 dài `1 + 2 + 3 = 6`; tổng vòng là 10 nên chiều ngược 0 → 3 dài `10 - 6 = 4`. Đáp án là 4.

```mermaid
flowchart TD
    A["lo = min(start, destination)<br/>hi = max(start, destination)"] --> B["Duyệt i = 0 .. n - 1<br/>total += distance[i]"]
    B --> C{"lo <= i < hi?"}
    C -- "Có" --> D["clockwise += distance[i]"]
    C -- "Không" --> B
    D --> B
    B -- "Duyệt xong" --> R(["min(clockwise, total - clockwise)"])
```

### Các bước giải

1. Đặt `lo`, `hi` là giá trị nhỏ và lớn của hai trạm.
2. Duyệt mảng, cộng mọi phần tử vào `total`, cộng phần tử có chỉ số trong `[lo, hi)` vào `clockwise`.
3. Trả về `min(clockwise, total - clockwise)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Phần bù trên vòng tròn:** hai cung giữa hai điểm cộng lại bằng cả vòng, nên chỉ cần tính một cung. Đây là phiên bản "vòng" của mẫu "phần bù".
- **Chuẩn hóa đầu vào** (sắp `lo`, `hi`) giúp tránh xử lý quay vòng chỉ số và loại bỏ cả một lớp lỗi lệch một.
- Trường hợp biên: `start == destination` cho đoạn rỗng, đáp án 0; khoảng cách có thể bằng 0.

### Bài nâng cao gợi ý

- [1652. Defuse the Bomb](01-mang-va-bang-bam.md#p1652): tổng các đoạn trên mảng vòng, luyện xử lý chỉ số quay vòng.
- [918. Maximum Sum Circular Subarray](10-quy-hoach-dong.md#p0918): dùng đúng ý "tổng vòng trừ phần bù" để xử lý đoạn con vòng qua đầu mảng.
- [724. Find Pivot Index](18-mang-cong-don-va-cay-fenwick.md#p0724): mẫu "tổng toàn bộ trừ một phần" trên mảng thường.
- [134. Gas Station](11-tham-lam.md#p0134): một bài kinh điển khác về đi vòng quanh các trạm.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1185"></a>1185. Day of the Week

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/day-of-the-week/) · [Lời giải 4 ngôn ngữ](../../easy/1185-day-of-the-week/)

### Bài toán hỏi gì

Cho một ngày cụ thể (ngày, tháng, năm) nằm trong khoảng từ năm 1971 đến 2100, trả về tên thứ trong tuần của ngày đó bằng tiếng Anh, ví dụ `"Sunday"`.

### Cách nghĩ

- **Ngây thơ:** dùng thư viện ngày giờ có sẵn. Ngắn gọn, nhưng không học được gì, và một số môi trường phỏng vấn không cho phép.
- **Câu hỏi mở khóa:** thứ trong tuần lặp lại theo chu kỳ 7. Nếu biết **một ngày mốc** là thứ mấy, thì thứ của ngày bất kỳ chỉ phụ thuộc vào **số ngày chênh lệch**, lấy modulo 7.
- Chọn mốc thuận tiện: ngày 1 tháng 1 năm 1971 là **thứ Sáu**, và đó cũng là giới hạn dưới của đề, nên mọi ngày đầu vào đều nằm sau mốc, không phải xử lý số âm.
- Việc còn lại là **đếm số ngày** từ mốc, chia theo ba tầng: các năm trọn vẹn, các tháng trọn vẹn trong năm hiện tại, và các ngày trong tháng hiện tại.
- Chỗ duy nhất cần cẩn thận là **năm nhuận** theo lịch Gregory: chia hết cho 4, trừ các năm tròn thế kỷ, nhưng năm chia hết cho 400 thì vẫn nhuận. Trong khoảng đề cho, năm 2000 nhuận còn năm 2100 **không** nhuận, đây chính là bẫy.

### Kiến thức cần có trước

- Phép chia lấy dư và tính tuần hoàn.
- Quy tắc năm nhuận của lịch Gregory.
- Số ngày của từng tháng.

### Ý tưởng và sơ đồ

Đếm số ngày từ 1/1/1971 đến 31/8/2019:

```mermaid
flowchart LR
    M["Mốc 1/1/1971<br/>thứ Sáu"] --> Y["Cộng các năm 1971..2018<br/>365 hoặc 366 mỗi năm"]
    Y --> MO["Cộng tháng 1..7 của 2019<br/>2019 không nhuận"]
    MO --> D["Cộng 31 - 1 = 30 ngày"]
    D --> R(["days mod 7 lệch so với thứ Sáu<br/>→ Saturday"])
```

Quy tắc năm nhuận dưới dạng cây quyết định:

```mermaid
flowchart TD
    Y["Năm y"] --> A{"y chia hết cho 4?"}
    A -- "Không" --> N1(["Không nhuận"])
    A -- "Có" --> B{"y chia hết cho 100?"}
    B -- "Không" --> L1(["Nhuận"])
    B -- "Có" --> C{"y chia hết cho 400?"}
    C -- "Có" --> L2(["Nhuận, ví dụ 2000"])
    C -- "Không" --> N2(["Không nhuận, ví dụ 2100"])
```

Với mảng tên đánh số từ `Sunday = 0`, thứ Sáu ứng với chỉ số 5, nên đáp án là `names[(5 + days) % 7]`.

### Các bước giải

1. Khởi tạo `days = 0`.
2. Với mỗi năm `y` từ 1971 đến `year - 1`, cộng 366 nếu `y` nhuận, ngược lại 365.
3. Với mỗi tháng `m` từ 1 đến `month - 1`, cộng số ngày của tháng đó; tháng 2 cộng thêm 1 nếu `year` nhuận.
4. Cộng `day - 1`.
5. Trả về `names[(5 + days) % 7]`.

### Độ phức tạp

- **Thời gian:** O(year - 1971 + 12), tối đa vài trăm bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Mẫu "mốc + độ lệch modulo"** dùng cho mọi đại lượng tuần hoàn: thứ trong tuần, giờ trên đồng hồ, vị trí trên vòng tròn.
- **Quy tắc năm nhuận đầy đủ** có ba tầng; quên tầng "thế kỷ" sẽ sai ở năm 2100.
- Lỗi lệch một: ngày mốc tương ứng `days = 0`, nên ngày trong tháng phải cộng `day - 1`, không phải `day`.
- Có công thức đóng như công thức Zeller, nhưng cách đếm dễ kiểm chứng hơn và đủ nhanh với khoảng năm của đề.

### Bài nâng cao gợi ý

- [1154. Day of the Year](#p1154): cùng phần đếm ngày theo tháng và quy tắc năm nhuận.
- [1360. Number of Days Between Two Dates](#p1360): đổi mỗi ngày thành số ngày tính từ một mốc rồi lấy hiệu, đúng mẫu của bài này.
- [2409. Count Days Spent Together](https://leetcode.com/problems/count-days-spent-together/): đổi ngày thành số thứ tự trong năm để so sánh khoảng.
- [1507. Reformat Date](04-xu-ly-chuoi.md#p1507): luyện thêm xử lý chuỗi ngày tháng.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1201"></a>1201. Ugly Number III

**Độ khó:** Trung bình · **Tag:** Math, Binary Search, Combinatorics, Number Theory, Least Common Multiple, Euclidean Algorithm, Greatest Common Divisor, Inclusion-Exclusion Principle · [Đề bài trên LeetCode](https://leetcode.com/problems/ugly-number-iii/) · [Lời giải 4 ngôn ngữ](../../medium/1201-ugly-number-iii/)

### Bài toán hỏi gì

Gọi một số nguyên dương là "xấu" nếu nó chia hết cho ít nhất một trong ba số `a`, `b`, `c`. Tìm số xấu thứ `n` (tính từ nhỏ đến lớn). Đề đảm bảo đáp án không vượt quá 2·10^9.

### Cách nghĩ

- **Ngây thơ:** đếm lần lượt 1, 2, 3, ... và kiểm tra chia hết, hoặc trộn ba dãy bội số như ở [264. Ugly Number II](10-quy-hoach-dong.md#p0264). Cả hai cách đều phải sinh ra `n` số, mà `n` có thể tới 10^9: quá chậm.
- **Đảo câu hỏi:** thay vì "số thứ `n` là bao nhiêu?", hãy hỏi "có bao nhiêu số xấu không vượt quá `x`?". Câu hỏi thứ hai trả lời được ngay bằng công thức, không cần liệt kê.
- **Đếm bằng bao hàm - loại trừ:** số bội của `a` trong `1..x` là `x / a`. Cộng ba nhóm bội của `a`, `b`, `c` thì các số chia hết cho hai số bị đếm hai lần, nên trừ đi bội của `lcm(a,b)`, `lcm(a,c)`, `lcm(b,c)`; nhưng khi đó số chia hết cho cả ba lại bị trừ mất, nên cộng lại bội của `lcm(a,b,c)`.
- **Hàm đếm `f(x)` không giảm** theo `x`. Đáp án là `x` nhỏ nhất có `f(x) >= n`: đây chính là mẫu **tìm kiếm nhị phân trên đáp án**. Không cần kiểm tra riêng `x` có xấu hay không: nếu `x` không xấu thì `f(x - 1) = f(x) >= n`, trái với việc `x` là nhỏ nhất.
- **Bẫy tràn số:** `lcm` của ba số cỡ 10^9 có thể tới 10^27. Mẹo: bội số nào lớn hơn 2·10^9 đều đóng góp 0 vào phép đếm, nên có thể chặn `lcm` ở một ngưỡng như 4·10^9.

### Kiến thức cần có trước

- Tìm kiếm nhị phân, đặc biệt dạng "tìm giá trị nhỏ nhất thỏa điều kiện" ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035), [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069)).
- Ước chung lớn nhất bằng thuật toán Euclid, và `lcm(x, y) = x / gcd(x, y) * y`.
- Nguyên lý bao hàm - loại trừ cho ba tập hợp.

### Ý tưởng và sơ đồ

Nguyên lý bao hàm - loại trừ cho ba tập bội số A, B, C:

```mermaid
flowchart LR
    S["|A| + |B| + |C|<br/>x/a + x/b + x/c"] --> M["trừ các giao đôi<br/>x/lcm(a,b), x/lcm(a,c), x/lcm(b,c)"]
    M --> P["cộng lại giao ba<br/>x/lcm(a,b,c)"]
    P --> R(["f(x) = số số xấu trong 1..x"])
```

Ví dụ `n = 4`, `a = 2`, `b = 3`, `c = 4`. Các số xấu: 2, 3, 4, 6, 8, ... Tìm nhị phân trên khoảng giá trị:

```mermaid
flowchart TD
    A["lo = 1, hi = 2·10^9"] --> B{"f(mid) >= n?"}
    B -- "Có" --> C["hi = mid<br/>(mid có thể là đáp án)"]
    B -- "Không" --> D["lo = mid + 1"]
    C --> E{"lo < hi?"}
    D --> E
    E -- "Có" --> B
    E -- "Không" --> F(["Trả về lo"])
```

Kiểm tra quanh đáp án: `f(5) = 2 + 1 + 1 - 0 - 1 - 0 + 0 = 3 < 4`, còn `f(6) = 3 + 2 + 1 - 1 - 1 - 0 + 0 = 4`. Vậy đáp án là 6.

### Các bước giải

1. Tính `lcm(a,b)`, `lcm(a,c)`, `lcm(b,c)` và `lcm(a,b,c)` (chặn trên ở ngưỡng lớn hơn 2·10^9 khi ngôn ngữ có giới hạn số nguyên).
2. Viết hàm `f(x)` theo công thức bao hàm - loại trừ.
3. Tìm nhị phân `x` trong `[1, 2·10^9]`: nếu `f(mid) >= n` thì `hi = mid`, ngược lại `lo = mid + 1`.
4. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(log 2·10^9) ≈ 31 vòng, mỗi vòng O(1); cộng chi phí tính gcd O(log).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đề hỏi "phần tử thứ `k`" trong một dãy rất dài nhưng **đếm được** số phần tử không vượt quá `x`, hãy tìm nhị phân trên giá trị `x`.
- Bao hàm - loại trừ là công cụ chuẩn để đếm hợp của nhiều tập bội số.
- Luôn ước lượng độ lớn trung gian: `lcm` của ba số có thể vượt xa 64 bit. Chặn trên là cách gọn để tránh tràn số.
- Viết điều kiện tìm nhị phân dạng `lo < hi` với `hi = mid` để không phải lo trường hợp lệch một.

### Bài nâng cao gợi ý

- [878. Nth Magical Number](08-tim-kiem-nhi-phan.md#p0878): cùng ý tưởng nhưng chỉ với hai số, đáp án lấy modulo.
- [668. Kth Smallest Number in Multiplication Table](08-tim-kiem-nhi-phan.md#p0668): tìm nhị phân trên đáp án với hàm đếm theo từng hàng.
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264): định nghĩa "xấu" khác (chỉ có thừa số 2, 3, 5), giải bằng trộn ba con trỏ.
- [313. Super Ugly Number](17-sap-xep-heap-chia-de-tri.md#p0313): tổng quát hóa của bài trên với danh sách số nguyên tố tùy ý.

### Bài liên quan (cùng tag)

- [858. Mirror Reflection](#p0858) (Greatest Common Divisor, Least Common Multiple, Math, Number Theory)
- [878. Nth Magical Number](08-tim-kiem-nhi-phan.md#p0878) (Binary Search, Inclusion-Exclusion Principle, Least Common Multiple, Math)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1250. Check If It Is a Good Array](#p1250) (Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1447. Simplified Fractions](#p1447) (Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1819. Number of Different Subsequences GCDs](#p1819) (Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)

---

## <a id="p1217"></a>1217. Minimum Cost to Move Chips to The Same Position

**Độ khó:** Dễ · **Tag:** Array, Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/) · [Lời giải 4 ngôn ngữ](../../easy/1217-minimum-cost-to-move-chips-to-the-same-position/)

### Bài toán hỏi gì

Các con chip nằm ở những vị trí nguyên. Dời một chip 2 đơn vị thì miễn phí, dời 1 đơn vị thì tốn 1. Tìm chi phí nhỏ nhất để dồn mọi chip về cùng một vị trí.

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí đích, tính chi phí đưa từng chip tới đó. Nhưng vị trí tới 10^9, và tính chi phí cho từng chip cũng cần suy nghĩ.
- **Câu hỏi mở khóa:** bước đi miễn phí giữ nguyên điều gì? Dời 2 đơn vị **không đổi tính chẵn lẻ**. Vậy một chip có thể tới bất kỳ vị trí nào **cùng tính chẵn lẻ** mà không tốn gì; chỉ khi phải đổi chẵn lẻ mới tốn đúng 1 (đi một bước lẻ).
- Từ đó, khoảng cách thật không còn quan trọng: chi phí đưa một chip tới đích là 0 nếu cùng chẵn lẻ, 1 nếu khác.
- Vì vậy chỉ có hai lựa chọn: đích chẵn (mỗi chip lẻ tốn 1) hoặc đích lẻ (mỗi chip chẵn tốn 1). Đáp án là `min(số chip lẻ, số chip chẵn)`.
- Đây là một **bất biến** (invariant): tìm đại lượng mà thao tác miễn phí không làm thay đổi, rồi suy luận chỉ trên đại lượng đó.

### Kiến thức cần có trước

- Tính chẵn lẻ, phép `x & 1` hoặc `x % 2`.
- Ý tưởng bất biến: thao tác nào giữ nguyên đại lượng nào.

### Ý tưởng và sơ đồ

Ví dụ vị trí `[2, 2, 2, 3, 3]`:

```mermaid
flowchart LR
    A["Vị trí: 2, 2, 2, 3, 3"] --> B["Chẵn: 3 chip<br/>Lẻ: 2 chip"]
    B --> C["Dồn miễn phí:<br/>3 chip về 2, 2 chip về 3"]
    C --> D["Đưa nhóm nhỏ hơn (2 chip lẻ)<br/>sang vị trí 2: mỗi chip tốn 1"]
    D --> R(["Chi phí = min(3, 2) = 2"])
```

Chi phí cho một chip chỉ phụ thuộc vào chẵn lẻ:

```mermaid
flowchart TD
    X["Chip ở vị trí p, đích d"] --> Q{"p và d cùng chẵn lẻ?"}
    Q -- "Có" --> Z(["Chi phí 0: chỉ dùng bước 2"])
    Q -- "Không" --> O(["Chi phí 1: một bước 1, còn lại bước 2"])
```

### Các bước giải

1. Đếm số chip ở vị trí lẻ, gọi là `odd`.
2. Số chip ở vị trí chẵn là `n - odd`.
3. Trả về `min(odd, n - odd)`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đề có thao tác "miễn phí", hãy hỏi thao tác đó **bảo toàn** điều gì; bài toán thường co lại chỉ còn đại lượng bảo toàn.
- Bài Easy có thể đánh lừa bằng số liệu lớn (vị trí tới 10^9); lời giải đúng không cần đụng tới độ lớn.
- Khi mọi chip cùng chẵn lẻ, đáp án là 0.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](#p0462): dồn giá trị về một điểm với chi phí là khoảng cách, đáp án là trung vị.
- [453. Minimum Moves to Equal Array Elements](#p0453): cũng dùng góc nhìn tương đương để biến thao tác phức tạp thành thao tác đơn giản.
- [905. Sort Array By Parity](02-hai-con-tro.md#p0905): luyện thao tác dựa trên chẵn lẻ.

### Bài liên quan (cùng tag)

- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Array, Greedy, Math)
- [910. Smallest Range II](#p0910) (Array, Greedy, Math)
- [976. Largest Perimeter Triangle](#p0976) (Array, Greedy, Math)
- [1330. Reverse Subarray To Maximize Array Value](#p1330) (Array, Greedy, Math)
- [1363. Largest Multiple of Three](#p1363) (Array, Greedy, Math)
- [1561. Maximum Number of Coins You Can Get](11-tham-lam.md#p1561) (Array, Greedy, Math)

---

## <a id="p1227"></a>1227. Airplane Seat Assignment Probability

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Brainteaser, Probability and Statistics · [Đề bài trên LeetCode](https://leetcode.com/problems/airplane-seat-assignment-probability/) · [Lời giải 4 ngôn ngữ](../../medium/1227-airplane-seat-assignment-probability/)

### Bài toán hỏi gì

Có `n` hành khách lên máy bay `n` ghế, mỗi người một vé. Người đầu tiên mất vé nên ngồi một ghế ngẫu nhiên; mỗi người sau ngồi đúng ghế mình nếu còn trống, nếu không thì chọn ngẫu nhiên một ghế trống. Tính xác suất người cuối cùng được ngồi đúng ghế của mình.

### Cách nghĩ

- **Ngây thơ:** mô phỏng hoặc liệt kê mọi kịch bản. Số kịch bản bùng nổ theo n, và mô phỏng chỉ cho xấp xỉ.
- **Thử DP:** gọi `f(n)` là đáp án. Người đầu chọn ghế 1 (ghế của chính họ) với xác suất 1/n: mọi người sau ngồi đúng chỗ, người cuối thành công. Chọn ghế n: thất bại. Chọn ghế `k` ở giữa: những người 2..k-1 ngồi đúng chỗ, người `k` bị "đẩy" và đứng trước đúng bài toán cũ với ít ghế hơn (ghế 1 đóng vai "ghế của người bị đẩy"). Ta được `f(n) = 1/n + (1/n) · (f(2) + ... + f(n-1))`. Tính thử: `f(2) = 1/2`, `f(3) = 1/3 + 1/3 · 1/2 = 1/2`... luôn ra 1/2.
- **Câu hỏi mở khóa (đối xứng):** tại mỗi thời điểm có ai đó phải chọn ngẫu nhiên, **ghế 1 và ghế n luôn cùng còn trống** (cho tới khi một trong hai bị chiếm), và mỗi lựa chọn ngẫu nhiên đối xử với chúng như nhau. Chọn ghế 1 thì "khép lại" chuỗi đẩy ghế, ai cũng về đúng chỗ; chọn ghế n thì người cuối mất ghế; chọn ghế khác chỉ hoãn quyết định. Vậy cuộc chơi kết thúc bằng ghế 1 hay ghế n bị chiếm trước với **xác suất bằng nhau**: đáp án là 1/2.
- Ngoại lệ duy nhất: `n = 1`, người duy nhất chắc chắn ngồi đúng ghế của mình, xác suất 1.

### Kiến thức cần có trước

- Xác suất cơ bản: biến cố đối xứng, xác suất có điều kiện.
- Truy hồi và quy nạp để kiểm chứng một công thức đóng.

### Ý tưởng và sơ đồ

Mỗi lần có người phải chọn ngẫu nhiên, chỉ có ba loại kết cục:

```mermaid
flowchart TD
    S["Một người phải chọn ghế ngẫu nhiên<br/>(người đầu, hoặc người bị chiếm ghế)"] --> Q{"Chọn ghế nào?"}
    Q -- "Ghế 1" --> A(["Chuỗi đẩy kết thúc<br/>người cuối ngồi đúng ghế n"])
    Q -- "Ghế n" --> B(["Người cuối mất ghế"])
    Q -- "Ghế k khác" --> C["Người k sau này bị đẩy<br/>và lặp lại tình huống"]
    C --> S
```

Vì ghế 1 và ghế n có cùng xác suất được chọn ở **mọi** vòng, hai kết cục A và B cân bằng nhau. Kiểm chứng với n = 3:

```mermaid
flowchart LR
    P1["Người 1"] -- "1/3: ghế 1" --> W1(["Thành công"])
    P1 -- "1/3: ghế 3" --> L1(["Thất bại"])
    P1 -- "1/3: ghế 2" --> P2["Người 2 bị đẩy<br/>còn ghế 1, 3"]
    P2 -- "1/2: ghế 1" --> W2(["Thành công"])
    P2 -- "1/2: ghế 3" --> L2(["Thất bại"])
```

Xác suất thành công: 1/3 + 1/3 · 1/2 = 1/2.

### Các bước giải

1. Nếu `n == 1`, trả về 1.0.
2. Ngược lại, trả về 0.5.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài xác suất "đố mẹo", hãy **tính tay vài giá trị nhỏ** (n = 1, 2, 3, 4) trước: thường sẽ lộ ra một quy luật đơn giản.
- **Lập luận đối xứng** thay cho tính toán: nếu hai kết cục bị đối xử như nhau ở mọi bước, chúng có cùng xác suất.
- DP vẫn là con đường an toàn để kiểm chứng: viết truy hồi, chạy thử, rồi chứng minh công thức đóng bằng quy nạp.
- Đừng quên trường hợp biên `n = 1`, nơi đối xứng không áp dụng (ghế 1 và ghế n là một).

### Bài nâng cao gợi ý

- [808. Soup Servings](10-quy-hoach-dong.md#p0808): DP xác suất với quan sát "n đủ lớn thì đáp án gần như cố định".
- [688. Knight Probability in Chessboard](10-quy-hoach-dong.md#p0688): DP xác suất theo số bước và vị trí.
- [837. New 21 Game](10-quy-hoach-dong.md#p0837): DP xác suất với tổng trượt (sliding window).
- [470. Implement Rand10() Using Rand7()](19-ngau-nhien-va-lay-mau.md#p0470): suy luận xác suất đồng đều bằng đối xứng và lấy mẫu loại bỏ.

### Bài liên quan (cùng tag)

- [808. Soup Servings](10-quy-hoach-dong.md#p0808) (Dynamic Programming, Math, Probability and Statistics)
- [837. New 21 Game](10-quy-hoach-dong.md#p0837) (Dynamic Programming, Math, Probability and Statistics)
- [1025. Divisor Game](#p1025) (Brainteaser, Dynamic Programming, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) (Dynamic Programming, Math, Probability and Statistics)
- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070) (Dynamic Programming, Math)

---

## <a id="p1232"></a>1232. Check If It Is a Straight Line

**Độ khó:** Dễ · **Tag:** Array, Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-it-is-a-straight-line/) · [Lời giải 4 ngôn ngữ](../../easy/1232-check-if-it-is-a-straight-line/)

### Bài toán hỏi gì

Cho một danh sách các điểm phân biệt trên mặt phẳng, kiểm tra xem có một đường thẳng nào đi qua **tất cả** các điểm đó hay không.

### Cách nghĩ

- **Ý nghĩ đầu tiên:** tính hệ số góc `(y1 - y0) / (x1 - x0)` của hai điểm đầu rồi so với hệ số góc từ điểm đầu tới từng điểm còn lại. Cách này vướng hai cái bẫy: **chia cho 0** khi đường thẳng đứng (`x1 == x0`), và **sai số số thực** khi so sánh hai phân số bằng `==`.
- **Câu hỏi mở khóa:** "hai hệ số góc bằng nhau" thực chất là gì? `dy / dx == ey / ex` tương đương `dx · ey == dy · ex` khi nhân chéo. Đây chính là **tích có hướng (cross product)** của hai vectơ bằng 0, nghĩa là hai vectơ **cùng phương**.
- Phép nhân chéo chỉ dùng số nguyên: không chia, không sai số, đường thẳng đứng hay nằm ngang đều tự xử lý đúng.
- Hai điểm đầu đã đủ để xác định đường thẳng (các điểm phân biệt nên vectơ `(dx, dy)` khác 0). Việc còn lại chỉ là kiểm tra từng điểm sau có nằm trên đó không.

### Kiến thức cần có trước

- Vectơ trên mặt phẳng: hiệu tọa độ của hai điểm.
- Tích có hướng 2D: `a × b = ax · by - ay · bx`, bằng 0 khi và chỉ khi hai vectơ cùng phương.
- Lý do nên tránh so sánh số thực bằng `==`.

### Ý tưởng và sơ đồ

Lấy `P0` làm gốc, `d = P1 - P0` là vectơ chỉ phương. Điểm `P` nằm trên đường thẳng khi vectơ `P - P0` cùng phương với `d`:

```mermaid
flowchart LR
    P0["P0 = (x0, y0)"] --> D["d = P1 - P0 = (dx, dy)"]
    D --> L["Xét điểm P = (x, y)"]
    L --> V["v = P - P0 = (x - x0, y - y0)"]
    V --> C{"dx · (y - y0) == dy · (x - x0)?"}
    C -- "Có" --> ON["P nằm trên đường thẳng"]
    C -- "Không" --> OFF(["Trả về false"])
```

Ví dụ với các điểm `(1,2), (2,3), (3,4), (3,5)`: `d = (1, 1)`.

```mermaid
flowchart TD
    A["(3,4): v = (2,2)<br/>1·2 = 1·2, đúng"] --> B["(3,5): v = (2,3)<br/>1·3 ≠ 1·2"]
    B --> R(["false"])
```

Với tọa độ trong khoảng ±10⁴, mỗi tích nhỏ hơn 4·10⁸ nên vẫn vừa kiểu `int` 32 bit.

### Các bước giải

1. Lấy `(x0, y0)` từ điểm đầu, `dx = x1 - x0`, `dy = y1 - y0` từ điểm thứ hai.
2. Với mỗi điểm `(x, y)` từ điểm thứ ba trở đi, kiểm tra `dx · (y - y0) == dy · (x - x0)`.
3. Sai ở điểm nào thì trả về `false` ngay; đi hết danh sách thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi điểm một phép kiểm tra.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài hình học với tọa độ nguyên: ưu tiên **nhân chéo** thay vì chia, để tránh chia cho 0 và sai số số thực.
- Tích có hướng là "con dao đa năng": kiểm tra thẳng hàng, xác định rẽ trái/rẽ phải, tính diện tích tam giác.
- Luôn ước lượng độ lớn của tích để biết có cần kiểu 64 bit không.

### Bài nâng cao gợi ý

- [1037. Valid Boomerang](#p1037): ngược lại, kiểm tra ba điểm **không** thẳng hàng, cùng phép nhân chéo.
- [149. Max Points on a Line](#p0149): tìm số điểm nhiều nhất trên một đường thẳng; cần chuẩn hóa hướng bằng ƯCLN làm khóa bảng băm.
- [593. Valid Square](#p0593): thêm một bài hình học tọa độ nguyên, so sánh bình phương khoảng cách thay vì căn.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)
- [587. Erect the Fence](#p0587) (Array, Geometry, Math)
- [812. Largest Triangle Area](#p0812) (Array, Geometry, Math)
- [883. Projection Area of 3D Shapes](#p0883) (Array, Geometry, Math)

---

## <a id="p1238"></a>1238. Circular Permutation in Binary Representation

**Độ khó:** Trung bình · **Tag:** Math, Backtracking, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/circular-permutation-in-binary-representation/) · [Lời giải 4 ngôn ngữ](../../medium/1238-circular-permutation-in-binary-representation/)

### Bài toán hỏi gì

Xếp tất cả các số từ `0` đến `2^n - 1` thành một vòng tròn bắt đầu tại số `start`, sao cho hai số kề nhau (kể cả số cuối với số đầu) chỉ khác nhau đúng một bit.

### Cách nghĩ

- **Ngây thơ:** quay lui, mỗi bước thử lật từng bit của số hiện tại để sang một số chưa dùng. Tìm được, nhưng số trạng thái có thể bùng nổ và phải tự kiểm tra điều kiện khép vòng.
- **Nhận ra bài quen:** "mọi số `n` bit, hai số kề nhau khác đúng một bit" chính là định nghĩa của **mã Gray** ([89. Gray Code](#p0089)). Mã Gray phản xạ có công thức đóng `g(i) = i ^ (i >> 1)`, và nó cũng khép vòng: `g(2^n - 1)` chỉ có bit cao nhất bật, cách `g(0) = 0` đúng một bit.
- **Chỗ khác biệt:** mã Gray bắt đầu ở `0`, còn đề bắt đầu ở `start`. Có hai cách:
  1. Sinh mã Gray rồi **xoay vòng** dãy cho `start` lên đầu (cần tìm vị trí của `start`).
  2. **XOR mọi phần tử với `start`.** Câu hỏi then chốt: phép này có giữ tính chất "khác một bit" không? Có, vì `(a ^ s) ^ (b ^ s) = a ^ b`: khoảng cách bit giữa hai số không đổi khi cả hai cùng bị lật những bit giống nhau. Và XOR với một hằng là song ánh, nên dãy vẫn là hoán vị. Phần tử đầu `0 ^ start = start`. Xong.
- Cách 2 gọn đến mức lời giải chỉ còn một dòng.

### Kiến thức cần có trước

- Phép XOR và tính chất `x ^ x = 0`, `(a ^ s) ^ (b ^ s) = a ^ b`.
- Mã Gray và công thức `i ^ (i >> 1)`: [89. Gray Code](#p0089).
- Khái niệm "khác đúng một bit": `a ^ b` là lũy thừa của 2.

### Ý tưởng và sơ đồ

Mã Gray phản xạ được dựng bằng cách lấy dãy `n - 1` bit, viết thêm bản phản chiếu của nó và bật bit cao ở nửa sau, nên chỗ nối giữa hai nửa và chỗ khép vòng đều chỉ lệch một bit. Công thức `i ^ (i >> 1)` cho đúng dãy đó.

Ví dụ `n = 2`, `start = 3` (nhị phân `11`):

```mermaid
flowchart LR
    subgraph G["Mã Gray g(i) = i ^ (i >> 1)"]
        direction LR
        g0["00"] --> g1["01"] --> g2["11"] --> g3["10"]
    end
    subgraph R["Sau khi XOR với start = 11"]
        direction LR
        r0["11 = 3"] --> r1["10 = 2"] --> r2["00 = 0"] --> r3["01 = 1"]
    end
    G -- "XOR từng phần tử với 11" --> R
```

Kiểm tra: 3 → 2 → 0 → 1 → (về) 3, mỗi bước lật đúng một bit. Đáp án không duy nhất (ví dụ `[3, 1, 0, 2]` cũng đúng), nên bộ kiểm thử dùng bộ kiểm tra riêng: hoán vị của `0..2^n - 1`, bắt đầu bằng `start`, mọi cặp kề nhau (cả cặp cuối, đầu) khác đúng một bit.

Vì sao XOR không phá tính chất:

```mermaid
flowchart TD
    A["a, b kề nhau trong mã Gray<br/>a ^ b = một bit"] --> B["a' = a ^ start<br/>b' = b ^ start"]
    B --> C["a' ^ b' = a ^ start ^ b ^ start = a ^ b"]
    C --> D(["a', b' vẫn khác đúng một bit"])
```

### Các bước giải

1. Với `i` từ `0` đến `2^n - 1`, tính `start ^ i ^ (i >> 1)`.
2. Trả dãy thu được.

### Độ phức tạp

- **Thời gian:** O(2^n), mỗi phần tử O(1).
- **Bộ nhớ:** O(1) ngoài dãy kết quả.

### Sau bài này bạn nên biết

- Công thức mã Gray `i ^ (i >> 1)` đáng nhớ thuộc lòng; ngược lại, từ mã Gray về số thứ tự thì XOR dồn các lần dịch phải.
- **XOR với một hằng là phép "dời gốc"** trong không gian bit: giữ nguyên khoảng cách Hamming, đổi điểm bắt đầu. Đây là mẹo chung khi đề yêu cầu "bắt đầu từ X".
- Khi gặp ràng buộc "chu trình đi qua mọi trạng thái, mỗi bước thay đổi nhỏ nhất", hãy nghĩ tới mã Gray hoặc dãy de Bruijn trước khi quay lui.
- Với `n` lớn (tới 16), dãy có 65.536 phần tử; công thức đóng an toàn hơn quay lui đệ quy sâu.

### Bài nâng cao gợi ý

- [89. Gray Code](#p0089): Gray Code, trường hợp `start = 0`.
- [753. Cracking the Safe](14-do-thi-bfs-dfs.md#p0753): chu trình đi qua mọi mã, mỗi bước thêm một chữ số (dãy de Bruijn).
- [1611. Minimum One Bit Operations to Make Integers Zero](#p1611): cần hiểu vị trí của một số trong mã Gray.
- [461. Hamming Distance](#p0461): đếm số bit khác nhau bằng XOR, nền tảng của điều kiện "khác một bit".

### Bài liên quan (cùng tag)

- [89. Gray Code](#p0089) (Backtracking, Bit Manipulation, Math)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Backtracking, Bit Manipulation, Math)
- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Backtracking, Bit Manipulation, Math)
- [1863. Sum of All Subset XOR Totals](#p1863) (Backtracking, Bit Manipulation, Math)
- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)

---

## <a id="p1250"></a>1250. Check If It Is a Good Array

**Độ khó:** Khó · **Tag:** Array, Math, Number Theory, Bézout's Lemma, Euclidean Algorithm, Greatest Common Divisor, Extended Euclidean Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-it-is-a-good-array/) · [Lời giải 4 ngôn ngữ](../../hard/1250-check-if-it-is-a-good-array/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương. Hỏi có thể chọn vài phần tử, nhân mỗi phần tử với một số nguyên tuỳ ý (âm, dương hoặc 0) rồi cộng lại để được đúng **1** hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con và mọi hệ số? Hệ số không bị giới hạn nên không thể vét cạn. Đây là dấu hiệu bài toán cần một **định lý**, không phải một thuật toán tìm kiếm.
- **Câu hỏi then chốt:** tập các giá trị `a·x + b·y` (với `x, y` nguyên) trông như thế nào? **Định lý Bézout** trả lời: đó chính là tập các bội của `gcd(a, b)`. Mở rộng cho nhiều số: tổ hợp nguyên của cả mảng tạo ra đúng các bội của `gcd` của cả mảng.
- Vậy câu hỏi "có ra được 1 không" chỉ còn là "**gcd của mảng có bằng 1 không**". Chiều ngược lại cũng hiển nhiên: mọi tổ hợp đều chia hết cho gcd, nên gcd > 1 thì không bao giờ ra 1.
- Chọn tập con có giúp gì không? Không: thêm số chỉ có thể làm gcd nhỏ đi hoặc giữ nguyên, nên lấy cả mảng là tốt nhất (số không dùng thì cho hệ số 0).
- Mẹo nhỏ: gcd chỉ giảm dần, nên khi đã chạm 1 có thể dừng sớm.

### Kiến thức cần có trước

- Thuật toán Euclid tính `gcd(a, b)` trong O(log min(a, b)).
- Tính chất `gcd(a, b, c) = gcd(gcd(a, b), c)` và `gcd(0, x) = x`.
- Phát biểu định lý Bézout (không cần chứng minh để làm bài).

### Ý tưởng và sơ đồ

Gộp dần gcd với `nums = [12, 5, 7, 23]`:

```mermaid
flowchart LR
    S["g = 0"] --> A["gcd(0, 12) = 12"]
    A --> B["gcd(12, 5) = 1"]
    B --> R(["g = 1: dừng sớm, trả về true"])
```

Ví dụ `12·(-2) + 5·5 = 1`: chính Bézout đảm bảo hệ số như vậy tồn tại, ta không cần tìm ra chúng.

Lập luận hai chiều:

```mermaid
flowchart TD
    G{"g = gcd của cả mảng"} -- "g = 1" --> Y["Bézout: có hệ số nguyên<br/>cho tổng bằng g = 1"] --> T(["true"])
    G -- "g > 1" --> N["Mọi tổ hợp đều chia hết cho g<br/>nên không thể bằng 1"] --> F(["false"])
```

### Các bước giải

1. `g = 0`.
2. Với mỗi `x` trong mảng: `g = gcd(g, x)`; nếu `g == 1` thì trả về `true`.
3. Hết mảng: trả về `g == 1`.

### Độ phức tạp

- **Thời gian:** O(n log M) với M là giá trị lớn nhất, mỗi lần gcd tốn O(log M).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài có hệ số **không giới hạn** thường là bài lý thuyết số trá hình: tìm bất biến (ở đây là gcd) thay vì tìm kiếm.
- **Bézout:** tổ hợp nguyên của các số sinh ra đúng các bội của gcd của chúng. Hệ số cụ thể tìm được bằng Euclid mở rộng nếu đề yêu cầu.
- Khởi tạo `g = 0` gọn hơn lấy phần tử đầu, vì `gcd(0, x) = x`.
- Một mảng một phần tử chỉ tốt khi phần tử đó bằng 1.

### Bài nâng cao gợi ý

- [365. Water and Jug Problem](#p0365): lượng nước đo được là bội của gcd hai bình, ứng dụng trực tiếp Bézout.
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914): lấy gcd của các tần suất để quyết định cách chia nhóm.
- [1979. Find Greatest Common Divisor of Array](#p1979): bài khởi động để luyện hàm gcd.
- [2344. Minimum Deletions to Make Array Divisible](https://leetcode.com/problems/minimum-deletions-to-make-array-divisible/): kết hợp gcd của một mảng với sắp xếp mảng kia.

### Bài liên quan (cùng tag)

- [365. Water and Jug Problem](#p0365) (Bézout's Lemma, Euclidean Algorithm, Extended Euclidean Algorithm, Greatest Common Divisor, Math)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1819. Number of Different Subsequences GCDs](#p1819) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1979. Find Greatest Common Divisor of Array](#p1979) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1998. GCD Sort of an Array](#p1998) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [149. Max Points on a Line](#p0149) (Array, Euclidean Algorithm, Greatest Common Divisor, Math)

---

## <a id="p1252"></a>1252. Cells with Odd Values in a Matrix

**Độ khó:** Dễ · **Tag:** Array, Math, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/cells-with-odd-values-in-a-matrix/) · [Lời giải 4 ngôn ngữ](../../easy/1252-cells-with-odd-values-in-a-matrix/)

### Bài toán hỏi gì

Bắt đầu với ma trận `m x n` toàn số 0. Mỗi cặp `[r, c]` cộng thêm 1 vào mọi ô của hàng `r` và mọi ô của cột `c`. Hỏi cuối cùng có bao nhiêu ô mang giá trị lẻ.

### Cách nghĩ

- **Ngây thơ:** dựng ma trận và mô phỏng: mỗi thao tác tốn O(m + n), đếm cuối tốn O(m·n). Với giới hạn nhỏ thì vẫn qua, nhưng ta có thể làm tốt hơn và học được cách nghĩ hay hơn.
- **Quan sát 1:** giá trị ô `(i, j)` chỉ là `số lần hàng i bị chọn + số lần cột j bị chọn`. Thứ tự các thao tác không quan trọng.
- **Quan sát 2:** đề chỉ hỏi chẵn/lẻ, nên chỉ cần **tính chẵn lẻ** của số lần chọn mỗi hàng, mỗi cột: lật một cờ mỗi lần chọn.
- **Quan sát 3:** tổng hai số là lẻ khi và chỉ khi **đúng một** số lẻ. Nếu có `R` hàng lẻ và `C` cột lẻ thì: ô ở hàng lẻ, cột chẵn có `R·(n − C)` ô; ô ở hàng chẵn, cột lẻ có `C·(m − R)` ô. Cộng lại là xong, không cần dựng ma trận.

### Kiến thức cần có trước

- Tính chẵn lẻ của tổng: lẻ + chẵn = lẻ, lẻ + lẻ = chẵn.
- Phép đếm theo tích (quy tắc nhân) trên lưới.

### Ý tưởng và sơ đồ

Ví dụ `m = 2, n = 3`, các cặp `[0,1]` và `[1,1]`: hàng 0 và hàng 1 mỗi hàng bị chọn một lần (lẻ), cột 1 bị chọn hai lần (chẵn).

```mermaid
flowchart LR
    I["Các cặp [0,1], [1,1]"] --> P["Lật cờ<br/>hàng: 0 lẻ, 1 lẻ<br/>cột: 0 chẵn, 1 chẵn, 2 chẵn"]
    P --> RC["R = 2, C = 0"]
    RC --> F["R·(n−C) + C·(m−R)<br/>= 2·3 + 0 = 6"]
    F --> A(["6 ô lẻ"])
```

Phân loại một ô theo tính chẵn lẻ của hàng và cột:

```mermaid
flowchart TD
    Q{"Hàng i lẻ?"} -- "Có" --> Q1{"Cột j lẻ?"}
    Q -- "Không" --> Q2{"Cột j lẻ?"}
    Q1 -- "Có" --> E1["lẻ + lẻ = chẵn"]
    Q1 -- "Không" --> O1["lẻ + chẵn = LẺ<br/>có R·(n−C) ô"]
    Q2 -- "Có" --> O2["chẵn + lẻ = LẺ<br/>có C·(m−R) ô"]
    Q2 -- "Không" --> E2["chẵn + chẵn = chẵn"]
```

### Các bước giải

1. Tạo mảng cờ `rowOdd[m]`, `colOdd[n]` toàn `false`.
2. Với mỗi `[r, c]`: lật `rowOdd[r]` và `colOdd[c]`.
3. Đếm `R` = số hàng lẻ, `C` = số cột lẻ.
4. Trả về `R·(n − C) + C·(m − R)`.

### Độ phức tạp

- **Thời gian:** O(m + n + k) với k là số thao tác.
- **Bộ nhớ:** O(m + n).

### Sau bài này bạn nên biết

- Khi đề chỉ hỏi **chẵn/lẻ**, hãy lưu tính chẵn lẻ (lật cờ hoặc XOR) thay vì lưu giá trị.
- Một ma trận chỉ phụ thuộc vào "hàng" và "cột" có thể đếm bằng công thức, không cần dựng ra.
- Thao tác cộng có tính giao hoán nên thứ tự không quan trọng: gom theo hàng, theo cột.

### Bài nâng cao gợi ý

- [598. Range Addition II](#p0598): cũng là nhiều thao tác cộng trên ma trận, đáp án tìm được mà không cần mô phỏng.
- [73. Set Matrix Zeroes](01-mang-va-bang-bam.md#p0073): đánh dấu theo hàng và cột rồi suy ra trạng thái từng ô.
- [2482. Difference Between Ones and Zeros in Row and Column](https://leetcode.com/problems/difference-between-ones-and-zeros-in-row-and-column/): giá trị mỗi ô chỉ phụ thuộc vào thống kê của hàng và cột chứa nó.

### Bài liên quan (cùng tag)

- [1806. Minimum Number of Operations to Reinitialize a Permutation](#p1806) (Array, Math, Simulation)
- [1823. Find the Winner of the Circular Game](#p1823) (Array, Math, Simulation)
- [2028. Find Missing Observations](#p2028) (Array, Math, Simulation)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)

---

## <a id="p1266"></a>1266. Minimum Time Visiting All Points

**Độ khó:** Dễ · **Tag:** Array, Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-time-visiting-all-points/) · [Lời giải 4 ngôn ngữ](../../easy/1266-minimum-time-visiting-all-points/)

### Bài toán hỏi gì

Trên lưới tọa độ có một dãy điểm phải đi qua theo đúng thứ tự. Mỗi giây ta được bước một ô theo chiều ngang, một ô theo chiều dọc, hoặc một ô chéo (đổi cả x lẫn y cùng lúc). Hỏi cần ít nhất bao nhiêu giây để đi hết hành trình.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng bước đi, hoặc chạy BFS trên lưới giữa hai điểm liên tiếp. Tọa độ tới ±1000 nên BFS tốn kém và hoàn toàn không cần thiết.
- **Tách bài toán:** thứ tự đã cố định, nên tổng thời gian chỉ là tổng thời gian của từng chặng `P[i] → P[i+1]`. Các chặng độc lập với nhau.
- **Câu hỏi then chốt cho một chặng:** với khoảng cách ngang `dx` và dọc `dy`, một bước chéo làm **cả hai** giảm 1. Vậy nên đi chéo chừng nào còn có thể: `min(dx, dy)` bước chéo, sau đó còn `|dx − dy|` bước thẳng theo trục dài hơn. Tổng là `max(dx, dy)`.
- **Vì sao không thể nhanh hơn:** mỗi bước, dù đi kiểu gì, chỉ giảm khoảng cách theo trục dài hơn tối đa 1. Nên cần ít nhất `max(dx, dy)` bước. Cận dưới trùng với cách đi ở trên, vậy đó là đáp án.
- Đại lượng `max(|dx|, |dy|)` có tên là **khoảng cách Chebyshev**: số nước đi của quân Vua trên bàn cờ.

### Kiến thức cần có trước

- Giá trị tuyệt đối và hiệu tọa độ.
- Ý tưởng "chứng minh cận dưới rồi chỉ ra cách đạt được cận đó", rất hay gặp ở bài tham lam.
- Phân biệt khoảng cách Manhattan (`|dx| + |dy|`, chỉ đi ngang/dọc) và Chebyshev (`max`, được đi chéo).

### Ý tưởng và sơ đồ

Một chặng từ `(1, 1)` đến `(3, 4)`: `dx = 2`, `dy = 3`.

```mermaid
flowchart LR
    A["(1,1)<br/>còn dx=2, dy=3"] -- "chéo" --> B["(2,2)<br/>còn dx=1, dy=2"]
    B -- "chéo" --> C["(3,3)<br/>còn dx=0, dy=1"]
    C -- "dọc" --> D(["(3,4)<br/>3 giây = max(2,3)"])
```

Quy tắc chung cho mỗi chặng:

```mermaid
flowchart TD
    S["Chặng: dx = |x2-x1|, dy = |y2-y1|"] --> X["Đi chéo min(dx, dy) bước"]
    X --> Y["Đi thẳng |dx - dy| bước theo trục dài hơn"]
    Y --> T["Thời gian = min + (max - min) = max(dx, dy)"]
    T --> SUM(["Cộng dồn qua mọi chặng"])
```

Với cả dãy `[(1,1), (3,4), (−1,0)]`: chặng một tốn `max(2,3) = 3`, chặng hai tốn `max(4,4) = 4`, tổng 7.

### Các bước giải

1. Khởi tạo `total = 0`.
2. Với mỗi cặp điểm liên tiếp, cộng `max(|x2 − x1|, |y2 − y1|)` vào `total`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chặng tính trong O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi được đi chéo trên lưới, khoảng cách ngắn nhất là **Chebyshev** `max(|dx|, |dy|)`; không đi chéo thì là **Manhattan** `|dx| + |dy|`.
- Mẫu chứng minh tham lam: tìm một **cận dưới** (mỗi bước giảm tối đa bao nhiêu) rồi chỉ ra một cách đi **đạt đúng** cận đó.
- Khi thứ tự đã cố định, tổng chi phí tách thành tổng các chặng độc lập; đừng mô phỏng cả hành trình.
- Bẫy nhỏ: hiệu tọa độ có thể âm, nhớ lấy trị tuyệt đối.

### Bài nâng cao gợi ý

- [2849. Determine if a Cell Is Reachable at a Given Time](https://leetcode.com/problems/determine-if-a-cell-is-reachable-at-a-given-time/): cũng là khoảng cách Chebyshev, nhưng phải xử lý trường hợp đặc biệt khi điểm đầu trùng điểm cuối.
- [1232. Check If It Is a Straight Line](#p1232): một bài hình học trên lưới khác, dùng tích chéo thay cho phép chia.
- [1779. Find Nearest Point That Has the Same X or Y Coordinate](12-ma-tran-khoang-mo-phong.md#p1779): so sánh với khoảng cách Manhattan.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)
- [587. Erect the Fence](#p0587) (Array, Geometry, Math)
- [812. Largest Triangle Area](#p0812) (Array, Geometry, Math)
- [883. Projection Area of 3D Shapes](#p0883) (Array, Geometry, Math)

---

## <a id="p1276"></a>1276. Number of Burgers with No Waste of Ingredients

**Độ khó:** Trung bình · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-burgers-with-no-waste-of-ingredients/) · [Lời giải 4 ngôn ngữ](../../medium/1276-number-of-burgers-with-no-waste-of-ingredients/)

### Bài toán hỏi gì

Bánh lớn cần 4 lát cà chua và 1 lát phô mai; bánh nhỏ cần 2 lát cà chua và 1 lát phô mai. Cho số lát cà chua và phô mai, tìm số bánh lớn và bánh nhỏ để dùng **hết sạch** nguyên liệu, hoặc trả về danh sách rỗng nếu không có cách nào.

### Cách nghĩ

- **Ngây thơ:** thử mọi số bánh lớn `j` từ 0 đến số lát phô mai, tính số bánh nhỏ còn lại và kiểm tra cà chua. Đúng, nhưng O(C) với C tới 10^7, trong khi bài này không cần vòng lặp nào.
- **Câu hỏi then chốt:** có bao nhiêu ẩn số, bao nhiêu ràng buộc? Hai ẩn (`j` bánh lớn, `s` bánh nhỏ) và hai phương trình tuyến tính:
  - cà chua: `4j + 2s = T`
  - phô mai: `j + s = C`
- Hệ hai phương trình hai ẩn có **nghiệm duy nhất**: trừ hai lần phương trình thứ hai khỏi phương trình thứ nhất được `2j = T − 2C`. Vậy `j = (T − 2C) / 2` và `s = C − j`.
- Việc còn lại chỉ là kiểm tra nghiệm có **ý nghĩa thực tế**: số bánh phải là số nguyên không âm. Tức là `T − 2C` chẵn và không âm, và `s ≥ 0`.

### Kiến thức cần có trước

- Giải hệ phương trình bậc nhất hai ẩn bằng phép khử.
- Kiểm tra tính chẵn lẻ bằng phép chia lấy dư.
- Ý thức về miền giá trị: nghiệm toán học chưa chắc là nghiệm hợp lệ của bài toán.

### Ý tưởng và sơ đồ

Ví dụ `T = 16`, `C = 7`:

```mermaid
flowchart LR
    E1["4j + 2s = 16"] --> K["Trừ 2 lần (j + s = 7)<br/>2j = 16 - 14 = 2"]
    E2["j + s = 7"] --> K
    K --> J["j = 1"]
    J --> S["s = 7 - 1 = 6"]
    S --> R(["[1, 6]"])
```

Ba điều kiện loại nghiệm:

```mermaid
flowchart TD
    A["diff = T - 2C"] --> Q1{"diff < 0?"}
    Q1 -- "Có: cà chua quá ít,<br/>j sẽ âm" --> X(["[]"])
    Q1 -- "Không" --> Q2{"diff lẻ?"}
    Q2 -- "Có: j không nguyên" --> X
    Q2 -- "Không" --> J["j = diff / 2, s = C - j"]
    J --> Q3{"s < 0?"}
    Q3 -- "Có: cà chua quá nhiều" --> X
    Q3 -- "Không" --> OK(["[j, s]"])
```

Điều kiện `s ≥ 0` tương đương `T ≤ 4C`: dù làm toàn bánh lớn cũng không tiêu hết cà chua thì vô nghiệm. Ví dụ `T = 6`, `C = 1` cho `j = 2`, `s = −1`.

### Các bước giải

1. Tính `diff = T − 2C`. Nếu `diff < 0` hoặc `diff` lẻ, trả về `[]`.
2. Tính `j = diff / 2`, `s = C − j`.
3. Nếu `s < 0`, trả về `[]`.
4. Trả về `[j, s]`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi số ràng buộc bằng số ẩn và chúng tuyến tính, hãy **giải thẳng** thay vì tìm kiếm.
- Luôn kiểm tra nghiệm theo miền của bài: nguyên, không âm, trong giới hạn.
- Trong C#, `2 * C` với C tới 10^7 vẫn vừa `int`, nhưng dùng `long` cho phép trừ là thói quen an toàn.
- Bẫy: `T = 0`, `C = 0` là hợp lệ và cho `[0, 0]`, không phải danh sách rỗng.

### Bài nâng cao gợi ý

- [365. Water and Jug Problem](#p0365): phương trình tuyến tính với nghiệm nguyên, dùng định lý Bézout và ước chung lớn nhất.
- [2177. Find Three Consecutive Integers That Sum to a Given Number](https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/): lại là giải phương trình bậc nhất rồi kiểm tra tính nguyên.
- [1025. Divisor Game](#p1025): một bài toán "trông như phải mô phỏng" nhưng có lời giải đóng bằng lý luận chẵn lẻ.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1281"></a>1281. Subtract the Product and Sum of Digits of an Integer

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/) · [Lời giải 4 ngôn ngữ](../../easy/1281-subtract-the-product-and-sum-of-digits-of-an-integer/)

### Bài toán hỏi gì

Cho một số nguyên dương, lấy tích các chữ số của nó trừ đi tổng các chữ số đó, rồi trả về hiệu.

### Cách nghĩ

- **Cách dễ nghĩ nhất:** đổi số thành chuỗi, duyệt từng ký tự, đổi lại thành số. Cách này đúng và đủ nhanh, nhưng tốn bộ nhớ cho chuỗi và che mất một kỹ năng cơ bản.
- **Câu hỏi mở khóa:** làm sao "bóc" từng chữ số ra mà không cần chuỗi? Trong hệ thập phân, `n % 10` chính là chữ số hàng đơn vị, còn `n // 10` là phần còn lại sau khi bỏ chữ số đó. Lặp hai phép này cho tới khi `n` về 0 là đi qua đủ mọi chữ số, từ phải sang trái.
- Thứ tự đi qua các chữ số không quan trọng, vì cả phép nhân lẫn phép cộng đều giao hoán. Nên ta không cần đảo ngược gì cả.
- Chỉ cần nhớ **giá trị khởi đầu đúng**: tích bắt đầu từ 1 (phần tử trung hòa của phép nhân), tổng bắt đầu từ 0. Khởi tạo tích bằng 0 là lỗi rất hay gặp.

### Kiến thức cần có trước

- Phép chia lấy dư `%` và chia lấy nguyên `//` (trong JS/TS dùng `Math.floor(n / 10)`).
- Biểu diễn thập phân: một số là tổng các chữ số nhân với lũy thừa của 10.

### Ý tưởng và sơ đồ

Vết chạy với `n = 234`:

```mermaid
flowchart LR
    S["n = 234<br/>tích = 1, tổng = 0"] --> A["chữ số 4<br/>n = 23<br/>tích = 4, tổng = 4"]
    A --> B["chữ số 3<br/>n = 2<br/>tích = 12, tổng = 7"]
    B --> C["chữ số 2<br/>n = 0<br/>tích = 24, tổng = 9"]
    C --> R(["Trả về 24 - 9 = 15"])
```

Vòng lặp "bóc chữ số" là một khuôn mẫu sẽ gặp lại rất nhiều lần:

```mermaid
flowchart TD
    Q{"n > 0?"} -- "Có" --> D["digit = n % 10<br/>n = n // 10"]
    D --> U["Cập nhật tích và tổng"] --> Q
    Q -- "Không" --> R(["Trả về tích - tổng"])
```

Lưu ý: nếu số có chữ số 0 thì tích bằng 0 và đáp án là số âm (ví dụ `100000` cho `0 - 1 = -1`). Không có gì đặc biệt phải xử lý, công thức vẫn đúng.

### Các bước giải

1. Khởi tạo `product = 1`, `total = 0`.
2. Trong khi `n > 0`: lấy `digit = n % 10`, gán `n = n // 10`, nhân `digit` vào `product`, cộng `digit` vào `total`.
3. Trả về `product - total`.

### Độ phức tạp

- **Thời gian:** O(d) với d là số chữ số, khoảng log₁₀ n; mỗi vòng lặp bỏ đi một chữ số.
- **Bộ nhớ:** O(1), chỉ vài biến.

### Sau bài này bạn nên biết

- Khuôn mẫu **bóc chữ số** bằng `% 10` và `// 10`: dùng cho đảo số, kiểm tra số đối xứng, tổng chữ số, đếm chữ số...
- Giá trị khởi tạo phải là phần tử trung hòa của phép toán: 1 cho nhân, 0 cho cộng.
- Với số âm, `%` trong Python và trong JS/C# cho kết quả khác dấu nhau; bài này chỉ có số dương nên không gặp, nhưng hãy nhớ khi làm bài khác.

### Bài nâng cao gợi ý

- [9. Palindrome Number](#p0009): kiểm tra số đối xứng bằng cách bóc chữ số và dựng lại số đảo ngược.
- [258. Add Digits](#p0258): cộng chữ số lặp lại tới khi còn một chữ số; có lời giải O(1) bằng tính chất chia hết cho 9.
- [202. Happy Number](#p0202): lặp phép "tổng bình phương các chữ số" và phát hiện chu trình.
- [1295. Find Numbers with Even Number of Digits](#p1295): cũng là bóc chữ số, nhưng để đếm số chữ số.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1291"></a>1291. Sequential Digits

**Độ khó:** Trung bình · **Tag:** Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/sequential-digits/) · [Lời giải 4 ngôn ngữ](../../medium/1291-sequential-digits/)

### Bài toán hỏi gì

Liệt kê theo thứ tự tăng dần mọi số nằm trong đoạn `[low, high]` mà các chữ số, đọc từ trái sang phải, mỗi chữ số lớn hơn chữ số trước đúng 1 (ví dụ `4567`).

### Cách nghĩ

- **Ngây thơ:** duyệt từng số từ `low` đến `high` và kiểm tra các chữ số. Đoạn có thể dài tới gần 10⁹ số, quá chậm.
- **Câu hỏi mở khóa:** có bao nhiêu số "chữ số liên tiếp" tất cả? Một số như vậy được xác định hoàn toàn bởi **độ dài** và **chữ số đầu tiên**. Hơn nữa, nó chính là một đoạn con liên tiếp của chuỗi `"123456789"`.
- Độ dài từ 2 đến 9, mỗi độ dài `L` có `10 - L` vị trí bắt đầu: tổng cộng chỉ **36 số**. Thay vì lọc cả một khoảng khổng lồ, ta **sinh trực tiếp** các ứng viên rồi giữ những số nằm trong đoạn.
- Thứ tự sinh cũng tự cho kết quả đã sắp xếp: số ngắn hơn luôn nhỏ hơn, và cùng độ dài thì chữ số đầu lớn hơn cho số lớn hơn. Không cần gọi `sort`.

Đây là mẫu tư duy **"đảo chiều liệt kê"**: khi tập đáp án nhỏ và có cấu trúc, hãy sinh đáp án thay vì kiểm tra từng phần tử của không gian tìm kiếm.

### Kiến thức cần có trước

- Cắt chuỗi con (`slice` / `Substring`) và chuyển chuỗi thành số.
- Đếm số chữ số của một số (độ dài chuỗi của nó).

### Ý tưởng và sơ đồ

Mọi ứng viên là một "cửa sổ" trượt trên chuỗi `"123456789"`. Với `low = 100`, `high = 300` (đều có 3 chữ số):

```mermaid
flowchart LR
    S["Chuỗi gốc: 123456789"] --> W1["Cửa sổ dài 3 tại 0: 123<br/>trong đoạn, giữ"]
    W1 --> W2["Tại 1: 234<br/>trong đoạn, giữ"]
    W2 --> W3["Tại 2: 345<br/>lớn hơn 300, bỏ"]
    W3 --> W4["... đến 789<br/>đều bỏ"]
    W4 --> R(["[123, 234]"])
```

Thứ tự sinh: duyệt độ dài trước, rồi vị trí bắt đầu. Vì thế danh sách tăng dần ngay khi sinh ra:

```mermaid
flowchart TD
    L{"Độ dài L từ số chữ số của low<br/>đến số chữ số của high"} --> P["Vị trí đầu 0, 1, ..., 9 - L"]
    P --> N["num = cửa sổ dài L"]
    N --> C{"low ≤ num ≤ high?"}
    C -- "Có" --> A["Thêm vào kết quả"]
    C -- "Không" --> SKIP["Bỏ qua"]
    A --> P
    SKIP --> P
```

Giới hạn độ dài theo số chữ số của `low` và `high` chỉ để bớt việc; kể cả duyệt cả 36 ứng viên thì vẫn là O(1).

### Các bước giải

1. Với mỗi độ dài `L` từ số chữ số của `low` đến số chữ số của `high`:
2. Với mỗi vị trí bắt đầu `s` sao cho `s + L ≤ 9`, lấy `num` là đoạn `"123456789"[s : s + L]`.
3. Nếu `low ≤ num ≤ high` thì thêm `num` vào kết quả.
4. Trả về danh sách thu được.

### Độ phức tạp

- **Thời gian:** O(1), tối đa 36 ứng viên, mỗi ứng viên tối đa 9 chữ số.
- **Bộ nhớ:** O(1) ngoài kết quả.

### Sau bài này bạn nên biết

- Khi đáp án có cấu trúc chặt, hãy **đếm xem có bao nhiêu đáp án khả dĩ**. Nếu ít, sinh trực tiếp là lời giải tốt nhất.
- Có thể sinh các số này bằng BFS: bắt đầu từ 1..8, mỗi bước nối thêm chữ số cuối + 1. BFS theo tầng cũng cho thứ tự tăng dần vì tầng là độ dài.
- Nếu sinh theo thứ tự khác (ví dụ theo chữ số đầu trước), kết quả sẽ không còn tăng dần và phải sắp xếp lại. Hãy chọn thứ tự sinh khớp với thứ tự đầu ra.
- Không có số nào bắt đầu bằng 0 vì chuỗi gốc bắt đầu từ `1`.

### Bài nâng cao gợi ý

- [967. Numbers With Same Consecutive Differences](09-quay-lui.md#p0967): hiệu giữa các chữ số kề nhau là `k` tùy ý, sinh bằng DFS/BFS thay vì cửa sổ cố định.
- [357. Count Numbers with Unique Digits](#p0357): đếm số có chữ số đôi một khác nhau bằng tổ hợp thay vì liệt kê.
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017): liệt kê tổ hợp bằng quay lui, cùng tinh thần "sinh đáp án" nhưng không gian lớn hơn.

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Enumeration)
- [479. Largest Palindrome Product](#p0479) (Enumeration)
- [816. Ambiguous Coordinates](04-xu-ly-chuoi.md#p0816) (Enumeration)
- [829. Consecutive Numbers Sum](#p0829) (Enumeration)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Enumeration)
- [869. Reordered Power of 2](#p0869) (Enumeration)

---

## <a id="p1295"></a>1295. Find Numbers with Even Number of Digits

**Độ khó:** Dễ · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/find-numbers-with-even-number-of-digits/) · [Lời giải 4 ngôn ngữ](../../easy/1295-find-numbers-with-even-number-of-digits/)

### Bài toán hỏi gì

Cho một danh sách số nguyên dương, đếm xem có bao nhiêu số được viết bằng một **số chẵn** chữ số thập phân.

### Cách nghĩ

- Bài chỉ có một việc cần làm cho từng số: **đếm chữ số** rồi xét tính chẵn lẻ.
- Cách nhanh nhất để viết: đổi số thành chuỗi và lấy độ dài. Cách "thuần số học": số chữ số của `x > 0` bằng số lần chia nguyên cho 10 cho tới khi `x` về 0. Lời giải của repo dùng cách chia để không phải tạo chuỗi và để thấy rõ bản chất.
- Cách thứ ba, khi biết trước giới hạn giá trị (ở đây tối đa 10⁵): so sánh với các mốc lũy thừa của 10, ví dụ số có 2 chữ số khi `10 ≤ x ≤ 99`. Cách này nhanh nhưng phụ thuộc vào giới hạn đề.
- Bài dễ, nhưng thói quen "đếm chữ số bằng phép chia" xuất hiện trong rất nhiều bài khác: đảo số, kiểm tra số đối xứng, tổng chữ số...

### Kiến thức cần có trước

- Phép chia nguyên và phép chia lấy dư cho 10 (`//` trong Python, `Math.floor(x / 10)` trong JS, `/` với `int` trong C#).
- Vòng lặp `while`.

### Ý tưởng và sơ đồ

Đếm chữ số của `7896` bằng cách chia liên tiếp cho 10:

```mermaid
flowchart LR
    A["x = 7896<br/>d = 0"] --> B["x = 789<br/>d = 1"]
    B --> C["x = 78<br/>d = 2"]
    C --> D["x = 7<br/>d = 3"]
    D --> E["x = 0<br/>d = 4"]
    E --> R(["4 chữ số: chẵn, đếm"])
```

Quy trình cho cả mảng:

```mermaid
flowchart TD
    S["Lấy số x tiếp theo"] --> D["Đếm chữ số d bằng cách chia cho 10"]
    D --> Q{"d chẵn?"}
    Q -- "Có" --> C["count = count + 1"]
    Q -- "Không" --> S
    C --> S
```

### Các bước giải

1. Khởi tạo `count = 0`.
2. Với mỗi số `x`, đặt `d = 0`; trong khi `x > 0`, chia `x` cho 10 và tăng `d`.
3. Nếu `d` chẵn thì tăng `count`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n · d), với `d` là số chữ số (tối đa 6), coi như O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Vòng lặp "chia cho 10" là công cụ cơ bản để bóc tách chữ số; `x % 10` cho chữ số cuối, `x // 10` bỏ chữ số cuối.
- Trong JS, `/` là phép chia số thực: nhớ `Math.floor` (hoặc `| 0` với số nhỏ), nếu không vòng lặp sẽ không dừng đúng như mong đợi.
- Với `x = 0` vòng lặp trả về 0 chữ số; đề cho số dương nên không gặp, nhưng trong bài khác cần xử lý riêng.
- `floor(log10(x)) + 1` cũng cho số chữ số, nhưng dễ sai số làm tròn với số lớn; phép chia nguyên an toàn hơn.

### Bài nâng cao gợi ý

- [9. Palindrome Number](#p0009): kiểm tra số đối xứng bằng cách đảo nửa số bằng phép chia cho 10.
- [258. Add Digits](#p0258): cộng các chữ số lặp lại, có thêm lời giải O(1) bằng đồng dư 9.
- [1281. Subtract the Product and Sum of Digits of an Integer](#p1281): cùng vòng lặp bóc chữ số, tính tích và tổng.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p1304"></a>1304. Find N Unique Integers Sum up to Zero

**Độ khó:** Dễ · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/) · [Lời giải 4 ngôn ngữ](../../easy/1304-find-n-unique-integers-sum-up-to-zero/)

### Bài toán hỏi gì

Cho số nguyên dương `n`, hãy đưa ra **bất kỳ** danh sách nào gồm `n` số nguyên đôi một khác nhau mà tổng bằng 0. Có rất nhiều đáp án đúng, chỉ cần trả về một.

### Cách nghĩ

- **Đọc kỹ yêu cầu:** đây không phải bài tìm kiếm mà là bài **xây dựng (constructive)**. Không có dữ liệu đầu vào để duyệt, ta tự do chọn số. Câu hỏi đúng là: *có cấu trúc đơn giản nào tự động thỏa cả hai điều kiện "khác nhau" và "tổng bằng 0" không?*
- **Cách ngây thơ:** chọn `1, 2, ..., n - 1` rồi thêm số cuối bằng `-(1 + 2 + ... + n - 1)`. Cách này cũng đúng (số cuối âm nên không trùng số nào, trừ trường hợp `n = 1` cho ra `0`), nhưng phải tính tổng và phải nghĩ thêm về trường hợp biên.
- **Quan sát mở khóa:** một số và số đối của nó **triệt tiêu nhau**. Cặp `k, -k` luôn có tổng 0, và các cặp khác nhau dùng các giá trị khác nhau. Vậy lấy `n / 2` cặp `(1, -1), (2, -2), ...` là xong phần chẵn.
- Còn thiếu một chỗ khi `n` lẻ. Số nào lấp vào mà không làm đổi tổng và không trùng? Chính là `0`, vì không cặp nào dùng `0`.
- Cấu trúc **đối xứng quanh 0** biến hai ràng buộc thành hiển nhiên: không cần kiểm tra gì cả.

### Kiến thức cần có trước

- Vòng lặp và mảng cơ bản.
- Phép chia nguyên và kiểm tra tính chẵn lẻ (`n % 2`).
- Ý niệm "số đối": `k + (-k) = 0`.

### Ý tưởng và sơ đồ

Với `n = 5`: hai cặp đối xứng và một số 0 ở giữa.

```mermaid
flowchart LR
    S["n = 5<br/>n / 2 = 2 cặp"] --> A["k = 1<br/>thêm 1, -1"]
    A --> B["k = 2<br/>thêm 2, -2"]
    B --> Q{"n lẻ?"}
    Q -- "Có" --> Z["thêm 0"]
    Z --> R(["[1, -1, 2, -2, 0]<br/>tổng = 0"])
```

Quyết định duy nhất là tính chẵn lẻ của `n`:

```mermaid
flowchart TD
    N["n"] --> P{"n chẵn hay lẻ?"}
    P -- "Chẵn" --> E["n / 2 cặp (k, -k)<br/>vừa đủ n số"]
    P -- "Lẻ" --> O["(n - 1) / 2 cặp (k, -k)<br/>cộng thêm số 0"]
    E --> OK(["Khác nhau và tổng bằng 0"])
    O --> OK
```

Với `n = 1`, vòng lặp không chạy lần nào và kết quả là `[0]`, vẫn đúng.

### Các bước giải

1. Tạo danh sách rỗng.
2. Với `k` từ `1` đến `n / 2` (chia nguyên), thêm `k` và `-k`.
3. Nếu `n` lẻ, thêm `0`.
4. Trả về danh sách.

### Độ phức tạp

- **Thời gian:** O(n), mỗi số được tạo đúng một lần.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Khi đề cho phép "trả về bất kỳ đáp án nào", hãy tìm một **cấu trúc** làm các ràng buộc tự thỏa, thay vì tìm kiếm.
- **Đối xứng** là công cụ mạnh để triệt tiêu tổng: cặp `k, -k`, hoặc đặt các phần tử đối xứng quanh một tâm.
- Luôn thử các giá trị biên nhỏ (`n = 1`, `n = 2`) với công thức xây dựng; ở đây `n = 1` tự cho ra `[0]`.
- Trong C#, mảng `int[]` khởi tạo bằng 0, nên ô cuối khi `n` lẻ đã sẵn là `0`.

### Bài nâng cao gợi ý

- [1374. Generate a String With Characters That Have Odd Counts](04-xu-ly-chuoi.md#p1374): một bài xây dựng khác chỉ dựa vào tính chẵn lẻ của `n`.
- [1317. Convert Integer to the Sum of Two No-Zero Integers](#p1317): cũng là "tìm một đáp án bất kỳ", nhưng cần thử và kiểm tra chữ số.
- [667. Beautiful Arrangement II](#p0667): xây dựng hoán vị có đúng `k` hiệu khác nhau bằng cách xen kẽ hai đầu.
- [932. Beautiful Array](#p0932): xây dựng hoán vị đặc biệt bằng chia để trị theo chẵn lẻ, khó hơn hẳn.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p1317"></a>1317. Convert Integer to the Sum of Two No-Zero Integers

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/convert-integer-to-the-sum-of-two-no-zero-integers/) · [Lời giải 4 ngôn ngữ](../../easy/1317-convert-integer-to-the-sum-of-two-no-zero-integers/)

### Bài toán hỏi gì

Tách số nguyên `n` (ít nhất là 2) thành tổng hai số nguyên dương `a + b` sao cho khi viết ở hệ thập phân, cả `a` lẫn `b` đều không chứa chữ số `0`. Trả về một cặp bất kỳ thỏa mãn.

### Cách nghĩ

- **Cách đầu tiên nghĩ tới:** thử mọi `a` từ `1` đến `n - 1`, đặt `b = n - a`, kiểm tra hai số. Với `n <= 10^4`, kể cả thử hết cũng chỉ khoảng 10^4 lần, mỗi lần đọc vài chữ số. Vậy **vét cạn đã đủ nhanh**, không cần thông minh hơn.
- **Câu hỏi đáng hỏi:** vòng lặp có dừng sớm không? Có. Số chứa chữ số `0` khá hiếm trong các số nhỏ: `1..9` không có số nào. Thường chỉ sau vài lần thử là gặp cặp hợp lệ: `n = 10` cho `1 + 9`, `n = 100` cho `1 + 99`, `n = 101` cho `2 + 99`.
- **Có cách "xây dựng" theo từng chữ số** (xử lý từ hàng đơn vị, tránh tạo chữ số 0 cho cả hai số), nhưng phức tạp và dễ sai ở các trường hợp mượn. Khi giới hạn nhỏ, lời giải đơn giản và dễ kiểm chứng là lựa chọn tốt hơn.
- Phần duy nhất cần cẩn thận là hàm kiểm tra "không có chữ số 0": lấy `x % 10` để đọc chữ số cuối, rồi `x / 10` (chia nguyên) để bỏ nó đi, lặp đến khi `x = 0`.

### Kiến thức cần có trước

- Tách chữ số của một số bằng `% 10` và `/ 10`, như trong [9. Palindrome Number](#p0009) hoặc [7. Reverse Integer](#p0007).
- Vòng lặp vét cạn và ước lượng số phép tính từ giới hạn đề bài.

### Ý tưởng và sơ đồ

Vết chạy với `n = 101`:

```mermaid
flowchart LR
    A["a = 1, b = 100<br/>b có chữ số 0"] --> B["a = 2, b = 99<br/>không có 0"]
    B --> R(["Trả về [2, 99]"])
```

Hàm kiểm tra một số, ví dụ `x = 105`:

```mermaid
flowchart TD
    X["x = 105"] --> D1{"x % 10 = 5<br/>bằng 0?"}
    D1 -- "Không" --> X2["x = 10"]
    X2 --> D2{"x % 10 = 0<br/>bằng 0?"}
    D2 -- "Có" --> F(["Có chữ số 0: loại"])
    D1 -- "Có" --> F
```

Nếu `x` giảm về `0` mà chưa gặp chữ số `0` nào thì số đó hợp lệ.

### Các bước giải

1. Với `a` từ `1` đến `n - 1`:
   1. Đặt `b = n - a`.
   2. Nếu cả `a` và `b` đều không có chữ số `0`, trả về `[a, b]`.
2. (Không bao giờ tới đây vì luôn có đáp án.)

### Độ phức tạp

- **Thời gian:** O(n log n) trong trường hợp xấu nhất (n giá trị, mỗi giá trị đọc O(log n) chữ số); thực tế chỉ thử vài giá trị.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Luôn đọc giới hạn trước khi tối ưu: với `n <= 10^4`, vét cạn là lời giải đúng đắn chứ không phải "lười".
- Mẫu tách chữ số `x % 10`, `x / 10` dùng ở rất nhiều bài; trong JavaScript nhớ dùng `Math.floor(x / 10)` vì phép chia không tự làm tròn.
- Cẩn thận: chuyển số thành chuỗi rồi tìm ký tự `'0'` cũng đúng, nhưng chậm hơn và tạo chuỗi tạm.

### Bài nâng cao gợi ý

- [1304. Find N Unique Integers Sum up to Zero](#p1304): một bài "trả về đáp án bất kỳ" khác, giải bằng xây dựng trực tiếp.
- [1281. Subtract the Product and Sum of Digits of an Integer](#p1281): luyện vòng lặp tách chữ số.
- [1295. Find Numbers with Even Number of Digits](#p1295): đếm chữ số của từng số trong mảng.
- [258. Add Digits](#p0258): tổng chữ số lặp lại, có lời giải O(1) bằng toán đồng dư.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1318"></a>1318. Minimum Flips to Make a OR b Equal to c

**Độ khó:** Trung bình · **Tag:** Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/) · [Lời giải 4 ngôn ngữ](../../medium/1318-minimum-flips-to-make-a-or-b-equal-to-c/)

### Bài toán hỏi gì

Cho ba số nguyên dương `a`, `b`, `c`. Mỗi thao tác lật một bit (0 thành 1 hoặc ngược lại) trong `a` hoặc `b`. Tìm số thao tác ít nhất để `a OR b` bằng đúng `c`.

### Cách nghĩ

- **Cảm giác ban đầu:** có vẻ phải thử các cách lật khác nhau. Nhưng hãy nhìn bản chất phép OR.
- **Quan sát quyết định:** OR tính **độc lập trên từng vị trí bit**. Bit thứ `k` của `a OR b` chỉ phụ thuộc bit thứ `k` của `a` và `b`. Lật bit ở vị trí này không ảnh hưởng vị trí khác.
- Vậy bài toán tách thành khoảng 30 bài toán nhỏ, mỗi vị trí một bài, và đáp án là **tổng chi phí** từng vị trí. Không có đánh đổi giữa các vị trí nên không cần tối ưu toàn cục.
- Với mỗi vị trí, chỉ có hai trường hợp của bit đích `z`:
  - `z = 1`: cần ít nhất một trong hai bit là 1. Nếu cả hai đều 0, lật một bit (chi phí 1); ngược lại không tốn gì.
  - `z = 0`: cả hai bit phải là 0. Chi phí bằng số bit 1 đang có (0, 1 hoặc 2).

### Kiến thức cần có trước

- Các phép toán bit: AND `&`, OR `|`, dịch phải `>>`.
- Lấy bit thấp nhất bằng `x & 1`.
- Bảng chân trị của phép OR.

### Ý tưởng và sơ đồ

Quyết định ở mỗi vị trí bit:

```mermaid
flowchart TD
    A["Lấy bit thấp x, y, z của a, b, c"] --> B{"z = 1?"}
    B -- "Có" --> C{"x = 0 và y = 0?"}
    C -- "Có" --> D["Chi phí 1<br/>lật một bit lên 1"]
    C -- "Không" --> E["Chi phí 0"]
    B -- "Không" --> F["Chi phí x + y<br/>mọi bit 1 phải tắt"]
    D --> G["Dịch a, b, c sang phải 1 bit"]
    E --> G
    F --> G
```

Ví dụ `a = 2 (010)`, `b = 6 (110)`, `c = 5 (101)`:

```mermaid
flowchart LR
    B0["Bit 0: x=0, y=0, z=1<br/>chi phí 1"] --> B1["Bit 1: x=1, y=1, z=0<br/>chi phí 2"]
    B1 --> B2["Bit 2: x=0, y=1, z=1<br/>chi phí 0"]
    B2 --> R(["Tổng = 3"])
```

Lưu ý trường hợp `z = 0` mà cả hai bit đều 1: phải lật **cả hai**, chi phí 2. Đây là chỗ nhiều người tính nhầm thành 1.

### Các bước giải

1. `flips = 0`.
2. Khi còn ít nhất một trong `a`, `b`, `c` khác 0: lấy bit thấp `x`, `y`, `z`.
3. Nếu `z = 1`: cộng 1 khi `x = y = 0`. Nếu `z = 0`: cộng `x + y`.
4. Dịch cả ba số sang phải một bit, lặp lại.
5. Trả về `flips`.

### Độ phức tạp

- **Thời gian:** O(log max(a, b, c)), tối đa khoảng 30 vị trí bit.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Phép AND, OR, XOR đều **độc lập theo bit**: bài toán tối ưu trên chúng thường tách được thành từng bit rồi cộng lại.
- Có thể viết gọn bằng biểu thức: `popcount((a | b) ^ c)` cho số vị trí sai, cộng thêm `popcount(a & b & ~c)` cho các vị trí phải lật hai lần. Hiểu từng bit trước rồi mới rút gọn.
- Trong JavaScript nên dùng `>>>` để dịch không dấu, tránh bất ngờ với số âm.

### Bài nâng cao gợi ý

- [191. Number of 1 Bits](#p0191): đếm bit 1, viên gạch cho cách viết gọn bằng popcount.
- [338. Counting Bits](#p0338): đếm bit cho mọi số từ 0 tới `n` bằng quy hoạch động trên bit.
- [201. Bitwise AND of Numbers Range](#p0201): lại là tư duy từng bit, nhưng cần nhận ra tiền tố chung của hai đầu mút.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation)
- [78. Subsets](09-quay-lui.md#p0078) (Bit Manipulation)
- [89. Gray Code](#p0089) (Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Bit Manipulation)
- [136. Single Number](#p0136) (Bit Manipulation)

---

## <a id="p1323"></a>1323. Maximum 69 Number

**Độ khó:** Dễ · **Tag:** Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-69-number/) · [Lời giải 4 ngôn ngữ](../../easy/1323-maximum-69-number/)

### Bài toán hỏi gì

Cho một số nguyên dương chỉ gồm các chữ số 6 và 9. Được đổi **nhiều nhất một** chữ số (6 thành 9 hoặc 9 thành 6). Trả về số lớn nhất có thể nhận được.

### Cách nghĩ

- **Ngây thơ:** thử đổi từng chữ số một, tính lại số mới và lấy giá trị lớn nhất. Với số có tối đa 4 chữ số thì vẫn nhanh, nhưng ta muốn hiểu *vì sao* đáp án lại đơn giản.
- **Loại bỏ lựa chọn vô ích:** đổi 9 thành 6 luôn làm số nhỏ đi, nên không bao giờ có lợi. Chỉ còn lựa chọn đổi một chữ 6 thành 9, hoặc không đổi gì.
- **So sánh các lựa chọn còn lại:** đổi chữ 6 ở hàng có giá trị `p` (1, 10, 100, ...) làm số tăng đúng `3 · p`. Mức tăng lớn nhất khi `p` lớn nhất, tức là **chữ 6 đầu tiên tính từ trái**.
- Đây là một bài **tham lam** điển hình: chữ số ở hàng cao quan trọng hơn mọi chữ số ở hàng thấp cộng lại, nên cứ cải thiện vị trí cao nhất có thể.

### Kiến thức cần có trước

- Biểu diễn thập phân: giá trị hàng `p` của từng chữ số.
- Tách chữ số bằng `% 10` và `// 10` (hoặc đổi sang chuỗi).
- Ý tưởng tham lam: chứng minh lựa chọn cục bộ tốt nhất cũng là tốt nhất toàn cục.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Duyệt chữ số từ hàng đơn vị lên"] --> B{"Chữ số là 6?"}
    B -- "Có" --> C["Ghi nhớ giá trị hàng p<br/>(ghi đè: hàng cao hơn thắng)"]
    B -- "Không" --> D["Bỏ qua"]
    C --> E["p = p · 10, sang chữ số kế"]
    D --> E
    E --> F{"Hết chữ số?"}
    F -- "Chưa" --> B
    F -- "Rồi" --> G{"Có chữ 6 nào?"}
    G -- "Có" --> H(["Trả về num + 3 · p"])
    G -- "Không" --> K(["Trả về num"])
```

Ví dụ `9669`: các chữ 6 ở hàng 10 và hàng 100. Hàng cao nhất là 100, nên đáp án là `9669 + 300 = 9969`. So sánh: đổi chữ 6 ở hàng 10 chỉ được `9699`, nhỏ hơn.

```mermaid
flowchart LR
    N["9669"] -- "đổi 6 ở hàng 100: + 300" --> A(["9969 lớn nhất"])
    N -- "đổi 6 ở hàng 10: + 30" --> B["9699"]
    N -- "đổi 9 thành 6: luôn giảm" --> C["9666 hoặc 6669"]
```

### Các bước giải

1. Đặt `place = 1`, `best = -1`.
2. Lặp khi `n > 0`: nếu `n % 10 == 6` thì `best = place`; rồi `n //= 10`, `place *= 10`.
3. Nếu `best > 0` trả về `num + 3 · best`, ngược lại trả về `num`.

Cách viết bằng chuỗi cũng rất phổ biến: thay lần xuất hiện **đầu tiên** của `'6'` bằng `'9'`.

### Độ phức tạp

- **Thời gian:** O(d), với `d` là số chữ số.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài "thay đổi một chữ số để được số lớn nhất/nhỏ nhất", hãy nghĩ ngay tới **hàng cao nhất có thể cải thiện**.
- Loại bỏ các lựa chọn chắc chắn không có lợi (9 → 6) trước khi so sánh phần còn lại.
- Hai cách làm tương đương: thao tác số học trên chữ số, hoặc đổi sang chuỗi rồi thay thế; chọn cách dễ đọc hơn.

### Bài nâng cao gợi ý

- [670. Maximum Swap](#p0670): được đổi chỗ hai chữ số một lần, cũng tham lam ở hàng cao nhất nhưng cần biết chữ số lớn nhất phía sau.
- [738. Monotone Increasing Digits](#p0738): điều chỉnh chữ số từ trái sang phải để giữ tính đơn điệu, tham lam phức tạp hơn.
- [1328. Break a Palindrome](04-xu-ly-chuoi.md#p1328): đổi đúng một ký tự để được chuỗi nhỏ nhất theo thứ tự từ điển, cùng tư duy "vị trí sớm nhất quan trọng nhất".

### Bài liên quan (cùng tag)

- [670. Maximum Swap](#p0670) (Greedy, Math)
- [738. Monotone Increasing Digits](#p0738) (Greedy, Math)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Greedy, Math)
- [910. Smallest Range II](#p0910) (Greedy, Math)
- [976. Largest Perimeter Triangle](#p0976) (Greedy, Math)
- [991. Broken Calculator](#p0991) (Greedy, Math)

---

## <a id="p1330"></a>1330. Reverse Subarray To Maximize Array Value

**Độ khó:** Khó · **Tag:** Array, Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/) · [Lời giải 4 ngôn ngữ](../../hard/1330-reverse-subarray-to-maximize-array-value/)

### Bài toán hỏi gì

"Giá trị" của một mảng là tổng trị tuyệt đối hiệu của các cặp phần tử kề nhau. Được đảo ngược **một** đoạn con liên tiếp (hoặc không đảo), hãy tìm giá trị lớn nhất có thể đạt.

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[l, r]`, đảo rồi tính lại tổng: O(n³), hoặc O(n²) nếu chỉ tính phần thay đổi. Với n tới 3 · 10⁴ vẫn quá chậm.
- **Quan sát 1, phần lớn không đổi:** đảo đoạn `nums[l..r]` thì các hiệu **bên trong** đoạn chỉ bị đọc ngược, tổng không đổi. Chỉ có **hai cặp biên** thay đổi: `(nums[l-1], nums[l])` và `(nums[r], nums[r+1])` trở thành `(nums[l-1], nums[r])` và `(nums[l], nums[r+1])`. Vậy bài toán là: tìm **mức tăng** lớn nhất khi "nối lại" hai biên.
- **Quan sát 2, đoạn chạm đầu hoặc cuối mảng:** khi `l = 0` hoặc `r = n - 1`, chỉ có một cặp biên đổi. Thử mọi cặp trong O(n).
- **Quan sát 3, đoạn nằm hẳn bên trong:** gọi hai cặp biên là `(a, b)` và `(c, d)`. Hãy coi mỗi cặp là một **khoảng** trên trục số: `[min(a,b), max(a,b)]`.
  - Nếu hai khoảng **giao nhau**, nối lại không làm tổng tăng.
  - Nếu hai khoảng **rời nhau**, nối lại làm tổng tăng đúng **2 lần khoảng cách** giữa chúng.
  - Vậy mức tăng tốt nhất là `2 · (max của các min - min của các max)`: lấy khoảng nằm "cao nhất" và khoảng nằm "thấp nhất".
- Câu hỏi khó "chọn cặp `(l, r)` nào" được thay bằng hai đại lượng tính trong một lượt. Đây là sức mạnh của việc phân tích đóng góp.

### Kiến thức cần có trước

- Tính chất trị tuyệt đối: `|x - y|` là khoảng cách trên trục số.
- Phân tích "cái gì thay đổi, cái gì giữ nguyên" khi biến đổi mảng.
- Kỹ thuật tách trị tuyệt đối theo dấu, như trong [1131. Maximum of Absolute Value Expression](#p1131).

### Ý tưởng và sơ đồ

Đảo đoạn chỉ ảnh hưởng hai biên:

```mermaid
flowchart LR
    P["... a"] -- "|a - b|" --> Q["b ... c"]
    Q -- "|c - d|" --> R["d ..."]
    Q -. "sau khi đảo đoạn b...c" .-> N["... a, c ... b, d ...<br/>tổng mới: |a - c| + |b - d|"]
```

Vì sao mức tăng là hai lần khoảng cách: với `nums = [2, 3, 1, 5, 4]`, các cặp kề là `(2,3), (3,1), (1,5), (5,4)`:

```mermaid
flowchart TD
    A["Khoảng của từng cặp<br/>[2,3], [1,3], [1,5], [4,5]"] --> B["max của các min = 4<br/>(từ cặp 5, 4)"]
    A --> C["min của các max = 3<br/>(từ cặp 2, 3 hoặc 3, 1)"]
    B --> G["mức tăng = 2 · (4 - 3) = 2"]
    C --> G
    G --> T(["giá trị gốc 8 + 2 = 10"])
```

Đảo đoạn `[3, 1, 5]` cho `[2, 5, 1, 3, 4]`, giá trị `3 + 4 + 2 + 1 = 10`, khớp với công thức.

### Các bước giải

1. Tính `base` = tổng `|nums[i] - nums[i+1]|`.
2. Duyệt mỗi cặp kề `(a, b) = (nums[i], nums[i+1])`:
   - mức tăng khi đảo tiền tố đến `i`: `|nums[0] - b| - |a - b|`;
   - mức tăng khi đảo hậu tố từ `i + 1`: `|a - nums[n-1]| - |a - b|`;
   - cập nhật `maxOfMins = max(min(a, b))`, `minOfMaxs = min(max(a, b))`.
3. Mức tăng bên trong: `2 · (maxOfMins - minOfMaxs)`.
4. Trả về `base + max(0, các mức tăng)`.

### Độ phức tạp

- **Thời gian:** O(n), duyệt mảng tuyến tính.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một phép biến đổi lớn chỉ làm thay đổi vài "điểm nối", hãy tính **mức tăng** tại các điểm đó thay vì tính lại toàn bộ.
- Trị tuyệt đối là khoảng cách: diễn giải hình học trên trục số thường biến bài toán chọn cặp thành bài toán max/min.
- Đừng quên các trường hợp biên (đoạn chạm đầu/cuối mảng) vì chúng không theo công thức hai cặp.
- Mức tăng có thể âm: luôn so với 0 (không đảo gì).

### Bài nâng cao gợi ý

- [1131. Maximum of Absolute Value Expression](#p1131): tách trị tuyệt đối thành các trường hợp dấu để đưa về max - min.
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tìm đoạn con tốt nhất trong O(n), một kiểu tư duy "đóng góp" khác.
- [1191. K-Concatenation Maximum Sum](10-quy-hoach-dong.md#p1191): phân tích đoạn con tốt nhất khi mảng được lặp lại, cũng phải xét riêng các đoạn chạm biên.

### Bài liên quan (cùng tag)

- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Array, Greedy, Math)
- [910. Smallest Range II](#p0910) (Array, Greedy, Math)
- [976. Largest Perimeter Triangle](#p0976) (Array, Greedy, Math)
- [1217. Minimum Cost to Move Chips to The Same Position](#p1217) (Array, Greedy, Math)
- [1363. Largest Multiple of Three](#p1363) (Array, Greedy, Math)
- [1561. Maximum Number of Coins You Can Get](11-tham-lam.md#p1561) (Array, Greedy, Math)

---

## <a id="p1342"></a>1342. Number of Steps to Reduce a Number to Zero

**Độ khó:** Dễ · **Tag:** Math, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/) · [Lời giải 4 ngôn ngữ](../../easy/1342-number-of-steps-to-reduce-a-number-to-zero/)

### Bài toán hỏi gì

Cho một số nguyên không âm. Nếu số chẵn thì chia đôi, nếu lẻ thì trừ 1; lặp lại cho tới khi về 0. Đếm số thao tác.

### Cách nghĩ

- **Mô phỏng:** làm đúng như đề, mỗi vòng một thao tác. Số vòng chỉ cỡ 2·log₂(num), nên mô phỏng đã đủ nhanh.
- **Nhìn qua nhị phân để hiểu sâu hơn:** chia đôi một số chẵn là **dịch phải một bit**; trừ 1 cho số lẻ là **xóa bit thấp nhất** (bit 1 cuối thành 0).
- Vậy mỗi bit 1 tốn đúng một phép trừ, và mỗi vị trí bit tốn một phép dịch, trừ bit cao nhất: khi bit cao nhất bị xóa thì số đã bằng 0, không cần dịch nữa.
- Công thức: với `num > 0`, đáp án là `số bit + số bit 1 − 1`. Với `num = 0`, đáp án là 0.

### Kiến thức cần có trước

- Biểu diễn nhị phân, phép dịch bit `>>` và phép `& 1`.
- Đếm bit 1 ([191. Number of 1 Bits](#p0191)).

### Ý tưởng và sơ đồ

Với `num = 14 = 1110₂`:

```mermaid
flowchart LR
    A["1110 (14)"] -- "chẵn: dịch" --> B["111 (7)"]
    B -- "lẻ: trừ 1" --> C["110 (6)"]
    C -- "chẵn: dịch" --> D["11 (3)"]
    D -- "lẻ: trừ 1" --> E["10 (2)"]
    E -- "chẵn: dịch" --> F["1 (1)"]
    F -- "lẻ: trừ 1" --> G(["0"])
```

Sáu thao tác = 4 bit + 3 bit 1 − 1. Mỗi bit 1 sinh một mũi tên "trừ 1", mỗi bit trừ bit đầu sinh một mũi tên "dịch".

```mermaid
flowchart TD
    Q{"num = 0?"} -- "Có" --> Z(["0 bước"])
    Q -- "Không" --> C["Đếm bits = độ dài nhị phân<br/>ones = số bit 1"]
    C --> R(["bits + ones − 1"])
```

### Các bước giải

1. Nếu `num = 0`, trả về 0.
2. Dịch `num` sang phải cho tới khi bằng 0, đếm số lần dịch (`bits`) và cộng dồn bit thấp nhất (`ones`).
3. Trả về `bits + ones − 1`.

### Độ phức tạp

- **Thời gian:** O(log num), mỗi bit xem một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Chia 2 và trừ 1 có nghĩa rất cụ thể trong hệ nhị phân; nhìn bài toán qua bit thường cho công thức đóng.
- Trường hợp biên `num = 0` phải xử lý riêng vì công thức sẽ cho −1.
- Python có sẵn `bit_length()`; JS dùng `>>>` để dịch không dấu.

### Bài nâng cao gợi ý

- [1404. Number of Steps to Reduce a Number in Binary Representation to One](04-xu-ly-chuoi.md#p1404): cùng thao tác nhưng số cho dưới dạng chuỗi nhị phân dài, phải xử lý phép cộng có nhớ.
- [397. Integer Replacement](#p0397): số lẻ được chọn +1 hoặc −1, cần suy luận theo bit để chọn đúng.
- [191. Number of 1 Bits](#p0191): kỹ thuật đếm bit 1 dùng ở đây.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)
- [89. Gray Code](#p0089) (Bit Manipulation, Math)
- [231. Power of Two](#p0231) (Bit Manipulation, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Bit Manipulation, Math)
- [342. Power of Four](#p0342) (Bit Manipulation, Math)

---

## <a id="p1344"></a>1344. Angle Between Hands of a Clock

**Độ khó:** Trung bình · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/angle-between-hands-of-a-clock/) · [Lời giải 4 ngôn ngữ](../../medium/1344-angle-between-hands-of-a-clock/)

### Bài toán hỏi gì

Cho giờ và phút, tính góc nhỏ hơn (theo độ) giữa kim giờ và kim phút của một chiếc đồng hồ kim.

### Cách nghĩ

- Không có thuật toán phức tạp ở đây; cái khó là **mô hình hóa đúng** chuyển động của hai kim.
- Đo mọi góc từ vị trí 12 giờ, theo chiều kim đồng hồ.
- **Kim phút:** 60 phút đi hết 360°, tức 6° mỗi phút.
- **Kim giờ:** 12 giờ đi hết 360°, tức 30° mỗi giờ. Điểm hay bị quên: kim giờ **không đứng yên** trong một giờ mà trượt dần, 30° trong 60 phút, tức 0,5° mỗi phút. Lúc 3:30, kim giờ nằm giữa số 3 và số 4 chứ không chỉ đúng số 3.
- Hai kim chia vòng tròn thành hai cung `diff` và `360 − diff`; đề hỏi cung nhỏ hơn.
- Giờ 12 phải coi như 0 (dùng `hour mod 12`).

### Kiến thức cần có trước

- Đổi đơn vị theo tỉ lệ (độ trên phút, độ trên giờ).
- Khoảng cách trên vòng tròn: với hai vị trí trên vòng tròn chu vi `C`, khoảng cách ngắn nhất là `min(d, C − d)`.

### Ý tưởng và sơ đồ

Lúc 3:15: kim phút ở 15 · 6 = 90°. Kim giờ ở 3 · 30 + 15 · 0,5 = 97,5°. Hiệu 7,5°, cung còn lại 352,5°, nên đáp án 7,5°.

```mermaid
flowchart LR
    H["hour, minutes"] --> M["minuteAngle = 6 · minutes"]
    H --> G["hourAngle = 30 · (hour mod 12)<br/>+ 0,5 · minutes"]
    M --> D["diff = |hourAngle − minuteAngle|"]
    G --> D
    D --> R(["min(diff, 360 − diff)"])
```

Vì sao phải lấy cung nhỏ? Lúc 12:59, kim phút ở 354°, kim giờ ở 29,5°. Hiệu trực tiếp là 324,5°, nhưng đi vòng qua số 12 thì chỉ 35,5°:

```mermaid
flowchart TD
    A["Kim giờ 29,5°"] -- "đi thuận chiều: 324,5°" --> B["Kim phút 354°"]
    B -- "đi qua số 12: 35,5°" --> A
    B --> C(["Chọn 35,5°"])
```

### Các bước giải

1. `minuteAngle = 6 · minutes`.
2. `hourAngle = 30 · (hour mod 12) + 0,5 · minutes`.
3. `diff = |hourAngle − minuteAngle|`.
4. Trả về `min(diff, 360 − diff)`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài "mô phỏng vật lý" đơn giản, hãy viết **vận tốc** của từng thành phần rồi nhân với thời gian.
- Khoảng cách trên vòng tròn luôn có hai chiều; nhớ `min(d, C − d)`.
- Kết quả là số thực; khi so sánh, dùng sai số cho phép thay vì so bằng tuyệt đối. Ở đây mọi góc là bội của 0,5 nên số thực biểu diễn chính xác.

### Bài nâng cao gợi ý

- [539. Minimum Time Difference](#p0539): khoảng cách nhỏ nhất giữa các mốc giờ trên vòng 24 giờ, cùng mẹo `min(d, 1440 − d)`.
- [1185. Day of the Week](#p1185): một bài mô hình hóa lịch, cần đếm ngày cẩn thận.
- [1360. Number of Days Between Two Dates](#p1360): tiếp tục luyện quy đổi thời gian về một mốc chung.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1356"></a>1356. Sort Integers by The Number of 1 Bits

**Độ khó:** Dễ · **Tag:** Array, Bit Manipulation, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/) · [Lời giải 4 ngôn ngữ](../../easy/1356-sort-integers-by-the-number-of-1-bits/)

### Bài toán hỏi gì

Sắp xếp lại một mảng số nguyên không âm sao cho số nào có **ít bit 1** hơn (trong biểu diễn nhị phân) đứng trước; các số có cùng số bit 1 thì xếp theo giá trị tăng dần.

### Cách nghĩ

- Đây không phải bài cần thuật toán mới mà là bài luyện hai kỹ năng: **đếm bit** và **sắp xếp với khóa ghép**.
- **Khóa ghép:** mọi ngôn ngữ đều cho phép sắp xếp theo một bộ `(khóa chính, khóa phụ)`. Ở đây khóa chính là số bit 1, khóa phụ là chính giá trị. Không cần tự viết thuật toán sắp xếp.
- **Đếm bit:** có thể dùng hàm có sẵn (`bin(x).count("1")`, `BitOperations.PopCount`). Nếu tự viết, mẹo hay là `x &= x - 1`: phép này **xóa bit 1 thấp nhất** của `x`. Vì sao? `x - 1` lật bit 1 thấp nhất thành 0 và mọi bit 0 phía dưới nó thành 1; AND với `x` thì phần dưới đó về 0 hết. Lặp đến khi `x = 0`, số lần lặp chính là số bit 1.
- Cách khác (thú vị): đóng gói khóa thành **một số duy nhất** `popcount(x) · 100000 + x` (vì `x ≤ 10⁴`), rồi sắp xếp số nguyên thường. Đây là kỹ thuật mã hóa khóa ghép, hữu ích khi ngôn ngữ chỉ cho sắp xếp theo một số.

### Kiến thức cần có trước

- Biểu diễn nhị phân, phép AND bit.
- Đếm bit 1, như [191. Number of 1 Bits](#p0191).
- Hàm so sánh tùy biến khi sắp xếp.

### Ý tưởng và sơ đồ

Mẹo `x & (x - 1)` với `x = 12` (nhị phân `1100`):

```mermaid
flowchart LR
    A["x = 1100"] --> B["x - 1 = 1011"]
    B --> C["x & (x - 1) = 1000<br/>đếm = 1"]
    C --> D["1000 & 0111 = 0000<br/>đếm = 2"]
    D --> R(["12 có 2 bit 1"])
```

Phân nhóm mảng `[0, 1, 2, 3, 4, 5, 6, 7, 8]` theo số bit 1 rồi ghép lại:

```mermaid
flowchart TD
    A["0, 1, 2, 3, 4, 5, 6, 7, 8"] --> G0["0 bit: 0"]
    A --> G1["1 bit: 1, 2, 4, 8"]
    A --> G2["2 bit: 3, 5, 6"]
    A --> G3["3 bit: 7"]
    G0 --> R(["0, 1, 2, 4, 8, 3, 5, 6, 7"])
    G1 --> R
    G2 --> R
    G3 --> R
```

Sơ đồ thứ hai cũng gợi ý một lời giải khác: vì số bit 1 chỉ từ 0 đến 14, có thể **xếp vào xô** theo số bit (counting sort theo khóa chính), mỗi xô sắp xếp riêng.

### Các bước giải

1. Viết hàm `popcount(x)` (hoặc dùng hàm có sẵn).
2. Sắp xếp mảng theo khóa `(popcount(x), x)`.
3. Trả về mảng đã sắp xếp.

### Độ phức tạp

- **Thời gian:** O(n log n); mỗi lần đếm bit tốn tối đa 14 bước với giá trị ≤ 10⁴.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- `x & (x - 1)` xóa bit 1 thấp nhất; `x & -x` lấy ra bit 1 thấp nhất. Hai mẹo này xuất hiện rất nhiều trong bài bit.
- Sắp xếp theo **khóa ghép** là công cụ cơ bản; trong JS/TS viết so sánh dạng `ka - kb || a - b`.
- Trong C#, gọi `BitOperations.PopCount` trên `uint`; trong JS, phép bit làm việc trên số 32 bit có dấu nên chỉ an toàn với số không âm nhỏ hơn 2³¹.
- Tính lại khóa trong mỗi lần so sánh vẫn ổn ở đây; với khóa đắt, hãy tính trước một lần cho mỗi phần tử.

### Bài nâng cao gợi ý

- [338. Counting Bits](#p0338): đếm bit cho mọi số từ 0 đến n bằng quy hoạch động.
- [179. Largest Number](11-tham-lam.md#p0179): sắp xếp với hàm so sánh tùy biến không hiển nhiên.
- [1636. Sort Array by Increasing Frequency](01-mang-va-bang-bam.md#p1636): cũng là khóa ghép, nhưng khóa chính là tần suất.

### Bài liên quan (cùng tag)

- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Sorting)
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229) (Array, Counting, Sorting)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Counting, Sorting)
- [594. Longest Harmonious Subsequence](01-mang-va-bang-bam.md#p0594) (Array, Counting, Sorting)
- [621. Task Scheduler](11-tham-lam.md#p0621) (Array, Counting, Sorting)

---

## <a id="p1359"></a>1359. Count All Valid Pickup and Delivery Options

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming, Combinatorics · [Đề bài trên LeetCode](https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/) · [Lời giải 4 ngôn ngữ](../../hard/1359-count-all-valid-pickup-and-delivery-options/)

### Bài toán hỏi gì

Có `n` đơn hàng, mỗi đơn gồm một sự kiện **lấy hàng** và một sự kiện **giao hàng**. Đếm số cách xếp thứ tự toàn bộ `2n` sự kiện sao cho đơn nào cũng được giao **sau** khi lấy, lấy kết quả modulo 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị của `2n` sự kiện rồi lọc: (2n)! hoán vị, không thể làm với n = 500.
- **Tư duy tổ hợp, cách 1 (đối xứng):** trong (2n)! cách xếp tùy ý, xét riêng một đơn: đúng một nửa số cách có "lấy trước giao". Các đơn độc lập với nhau về điều kiện này, nên đáp án là `(2n)! / 2ⁿ`. Đẹp, nhưng phép chia dưới modulo cần nghịch đảo modulo, phiền.
- **Tư duy tổ hợp, cách 2 (chèn dần):** đặt câu hỏi kiểu quy hoạch động: *nếu đã có một cách xếp hợp lệ cho `i - 1` đơn, có bao nhiêu cách thêm đơn thứ `i`?* Dãy cũ có `2i - 2` sự kiện. Sau khi thêm, dãy có `2i` vị trí; ta chọn 2 vị trí cho cặp lấy/giao mới, và vị trí sớm hơn bắt buộc là "lấy". Số cách là `C(2i, 2) = i(2i - 1)`. Mỗi dãy hợp lệ của `i` đơn sinh ra từ đúng một dãy của `i - 1` đơn (xóa cặp thứ `i` đi), nên không đếm trùng.
- Suy ra công thức truy hồi `f(i) = f(i - 1) · i · (2i - 1)`, `f(1) = 1`, và chỉ cần nhân dần với modulo, không cần chia.

### Kiến thức cần có trước

- Hoán vị, tổ hợp `C(n, k)`.
- Quy tắc nhân trong đếm; lập luận song ánh để chắc chắn không đếm trùng.
- Số học modulo: lấy dư sau mỗi phép nhân, như trong [62. Unique Paths](10-quy-hoach-dong.md#p0062) với số lớn.

### Ý tưởng và sơ đồ

Chèn đơn thứ 2 vào dãy `P1 D1` (có 3 khe: trước, giữa, sau):

```mermaid
flowchart TD
    A["Dãy cũ: P1 D1<br/>3 khe: _ P1 _ D1 _"] --> B["P2, D2 cùng một khe<br/>3 cách"]
    A --> C["P2, D2 ở hai khe khác nhau<br/>C(3, 2) = 3 cách"]
    B --> R(["Tổng 6 = 2 · 3"])
    C --> R
```

Tổng quát, `2i - 1` khe, cùng khe có `2i - 1` cách, khác khe có `C(2i - 1, 2)` cách; cộng lại bằng `i(2i - 1)`.

Chuỗi nhân tích lũy:

```mermaid
flowchart LR
    F1["f(1) = 1"] -- "· 2 · 3" --> F2["f(2) = 6"]
    F2 -- "· 3 · 5" --> F3["f(3) = 90"]
    F3 -- "· 4 · 7" --> F4["f(4) = 2520"]
    F4 -- "· 5 · 9" --> F5["f(5) = 113400"]
```

Kiểm tra với cách 1: `(2 · 3)! / 2³ = 720 / 8 = 90`, khớp `f(3)`.

### Các bước giải

1. `ans = 1`.
2. Với `i` từ 2 đến `n`: `ans = ans · i · (2i - 1) mod (10⁹ + 7)`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"chèn phần tử mới vào cấu trúc cũ"** biến bài đếm thành công thức truy hồi đơn giản.
- Lập luận **đối xứng** ("đúng một nửa số cách thỏa mãn") cho kiểm tra nhanh đáp án.
- Ưu tiên công thức chỉ có phép nhân để tránh nghịch đảo modulo.
- Tràn số: trong C# dùng `long`; trong JS, tích `ans · i(2i - 1)` nhỏ hơn 10⁹ · 5 · 10⁵ < 2⁵³ nên vẫn chính xác, nhưng với hằng số lớn hơn phải dùng `BigInt`.

### Bài nâng cao gợi ý

- [22. Generate Parentheses](09-quay-lui.md#p0022): một cách nhìn khác về cặp có thứ tự (mở trước đóng), dẫn tới số Catalan.
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096): đếm cấu trúc bằng truy hồi tổ hợp.
- [920. Number of Music Playlists](10-quy-hoach-dong.md#p0920): đếm dãy có ràng buộc, quy hoạch động theo kiểu "thêm phần tử mới".

### Bài liên quan (cùng tag)

- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Combinatorics, Dynamic Programming, Math)
- [458. Poor Pigs](#p0458) (Combinatorics, Dynamic Programming, Math)
- [920. Number of Music Playlists](10-quy-hoach-dong.md#p0920) (Combinatorics, Dynamic Programming, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) (Combinatorics, Dynamic Programming, Math)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Combinatorics, Dynamic Programming, Math)
- [1621. Number of Sets of K Non-Overlapping Line Segments](#p1621) (Combinatorics, Dynamic Programming, Math)

---

## <a id="p1360"></a>1360. Number of Days Between Two Dates

**Độ khó:** Dễ · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-days-between-two-dates/) · [Lời giải 4 ngôn ngữ](../../easy/1360-number-of-days-between-two-dates/)

### Bài toán hỏi gì

Cho hai ngày hợp lệ viết dạng `YYYY-MM-DD` (năm từ 1971 đến 2100). Tính hai ngày đó cách nhau bao nhiêu ngày.

### Cách nghĩ

- **Ngây thơ:** đi từng ngày từ ngày nhỏ tới ngày lớn và đếm. Đúng, nhưng phải tự xử lý "sang tháng", "sang năm" ở mọi bước và tốn tới gần 50 nghìn bước.
- **Đổi bài toán hai điểm thành bài toán một điểm:** thay vì so sánh trực tiếp hai ngày (khác năm, khác tháng, ai trước ai sau...), hãy quy **mỗi ngày** về một con số: số ngày đã trôi qua kể từ một **mốc cố định** (ở đây là 1971-01-01). Khoảng cách chỉ còn là trị tuyệt đối của hiệu hai số. Đây chính là cách hệ điều hành lưu thời gian (Unix time).
- Việc còn lại là đếm số ngày từ mốc: cộng đủ các **năm trọn vẹn**, rồi các **tháng trọn vẹn** của năm hiện tại, rồi số ngày trong tháng.
- **Cái bẫy duy nhất:** quy tắc năm nhuận. Năm chia hết cho 4 là nhuận, **trừ** năm tròn thế kỷ; năm tròn thế kỷ chỉ nhuận khi chia hết cho 400. Vì vậy 2000 là năm nhuận, còn 2100 thì không, và cả hai đều nằm trong phạm vi đề bài.

### Kiến thức cần có trước

- Tách chuỗi và chuyển sang số nguyên.
- Quy tắc năm nhuận của lịch Gregory.
- Kỹ thuật "quy về mốc chung" (giống tổng tiền tố: khoảng cách = hiệu hai giá trị tích lũy).

### Ý tưởng và sơ đồ

Hàm `days(date)` đếm số ngày từ 1971-01-01:

```mermaid
flowchart TD
    A["Tách y, m, d"] --> B["days = d - 1"]
    B --> C["Cộng 365 hoặc 366<br/>cho mỗi năm 1971..y-1"]
    C --> D["Cộng số ngày của<br/>các tháng 1..m-1"]
    D --> E{"Đã qua tháng 2<br/>và y nhuận?"}
    E -- "Có" --> F["days = days + 1"]
    E -- "Không" --> G(["Trả về days"])
    F --> G
```

Quy tắc năm nhuận dưới dạng cây quyết định:

```mermaid
flowchart TD
    Y{"y chia hết cho 4?"} -- "Không" --> N1(["Không nhuận"])
    Y -- "Có" --> H{"y chia hết cho 100?"}
    H -- "Không" --> L1(["Nhuận, ví dụ 2024"])
    H -- "Có" --> Q{"y chia hết cho 400?"}
    Q -- "Có" --> L2(["Nhuận, ví dụ 2000"])
    Q -- "Không" --> N2(["Không nhuận, ví dụ 2100"])
```

Ví dụ `2020-01-15` và `2019-12-31`: ngày thứ nhất cách mốc nhiều hơn ngày thứ hai đúng 15 ngày (1 ngày từ 31/12 sang 1/1, cộng 14 ngày từ 1/1 tới 15/1), nên đáp án là 15, bất kể thứ tự đầu vào.

### Các bước giải

1. Viết `isLeap(y)` theo quy tắc trên.
2. Viết `days(date)`: tách chuỗi, cộng năm trọn, tháng trọn (thêm 1 cho tháng 2 năm nhuận), cộng `d - 1`.
3. Trả về `|days(date1) - days(date2)|`.

### Độ phức tạp

- **Thời gian:** O(Y + 12) cho mỗi ngày với Y ≤ 130 năm, coi như hằng số.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Quy về mốc chung** biến một phép so sánh phức tạp thành phép trừ hai số; mẫu này giống hệt tổng tiền tố.
- Thuộc quy tắc năm nhuận đầy đủ (4, 100, 400); quên điều kiện 100/400 là lỗi rất hay gặp.
- Có thể dùng thư viện ngày giờ có sẵn, nhưng cẩn thận múi giờ và giờ mùa hè khi trừ hai mốc thời gian; tự đếm như trên thì không gặp vấn đề đó.
- Muốn O(1) thật sự, có thể dùng công thức đếm số năm nhuận: `y/4 - y/100 + y/400`.

### Bài nâng cao gợi ý

- [1154. Day of the Year](#p1154): chỉ phần "cộng tháng trọn" của bài này.
- [1185. Day of the Week](#p1185): số ngày từ mốc, lấy dư cho 7.
- [1507. Reformat Date](04-xu-ly-chuoi.md#p1507): luyện tách và chuẩn hóa chuỗi ngày tháng.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Math, String)
- [168. Excel Sheet Column Title](#p0168) (Math, String)

---

## <a id="p1362"></a>1362. Closest Divisors

**Độ khó:** Trung bình · **Tag:** Math, Prime Factorization · [Đề bài trên LeetCode](https://leetcode.com/problems/closest-divisors/) · [Lời giải 4 ngôn ngữ](../../medium/1362-closest-divisors/)

### Bài toán hỏi gì

Cho số nguyên dương `num`. Tìm hai số nguyên dương có tích bằng `num + 1` hoặc `num + 2` sao cho hiệu giữa chúng nhỏ nhất. Thứ tự hai số trả về không quan trọng.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi ước của `num + 1` và `num + 2` (thử `d` từ 1 đến `N`), mỗi ước `d` cho cặp `(d, N / d)`, rồi chọn cặp gần nhau nhất. Với `num` tới 10⁹ thì thử tới `N` là quá chậm.
- **Quan sát 1, ước đi theo cặp quanh căn bậc hai:** nếu `d · q = N` và `d ≤ q` thì `d ≤ √N ≤ q`. Chỉ cần thử `d` tới `√N` là thấy mọi cặp. Đây là mẹo quen thuộc khi đếm ước hay kiểm tra số nguyên tố.
- **Quan sát 2, càng gần căn càng tốt:** với tích cố định, `q - d = N/d - d` **giảm** khi `d` tăng về phía `√N`. Vậy cặp tốt nhất của `N` là ước **lớn nhất không vượt quá `√N`**. Thay vì đi từ dưới lên, ta đi **từ `√N` xuống**, gặp ước đầu tiên là dừng.
- **Quan sát 3, gộp hai ứng viên vào một vòng lặp:** quét `d` từ `⌊√(num + 2)⌋` xuống. Tại mỗi `d`, kiểm tra `num + 1` trước rồi `num + 2`. Vì sao đúng?
  - Cùng một `d`, cặp của `num + 1` có số còn lại nhỏ hơn nên hiệu nhỏ hơn: ưu tiên nó.
  - Hai tích chỉ chênh nhau 1, nên `d` lớn hơn luôn cho hiệu nhỏ hơn, bất kể thuộc tích nào. Do đó lần trúng **đầu tiên** của vòng quét là đáp án.
- Vòng quét chắc chắn dừng vì `d = 1` luôn là ước. Số bước tối đa khoảng `√(10⁹) ≈ 31623`, rất nhanh.

### Kiến thức cần có trước

- Phép chia lấy dư để kiểm tra ước.
- Tính chất "ước đi theo cặp quanh `√N`" (dùng trong kiểm tra số nguyên tố, [204. Count Primes](#p0204)).
- Tính căn bậc hai nguyên chính xác: trong JavaScript/C#, `Math.sqrt` trả số thực, nên chỉnh lại để chắc chắn `d² ≤ N < (d+1)²`.

### Ý tưởng và sơ đồ

Với `num = 123`: `num + 1 = 124`, `num + 2 = 125`, bắt đầu từ `⌊√125⌋ = 11`:

```mermaid
flowchart LR
    S["d = 11<br/>124 % 11 ≠ 0<br/>125 % 11 ≠ 0"] --> A["d = 10<br/>không chia hết"]
    A --> B["d = 9, 8, 7, 6<br/>không chia hết"]
    B --> C["d = 5<br/>124 % 5 ≠ 0<br/>125 % 5 = 0"]
    C --> R(["Trả về [5, 25]"])
```

Mỗi bước của vòng quét:

```mermaid
flowchart TD
    D["Xét d (bắt đầu từ ⌊√(num+2)⌋)"] --> Q1{"d chia hết num + 1?"}
    Q1 -- "Có" --> R1(["[d, (num+1)/d]"])
    Q1 -- "Không" --> Q2{"d chia hết num + 2?"}
    Q2 -- "Có" --> R2(["[d, (num+2)/d]"])
    Q2 -- "Không" --> DEC["d = d - 1"] --> D
```

### Các bước giải

1. Tính `d = ⌊√(num + 2)⌋` bằng số nguyên (chỉnh lại nếu sai số thực làm lệch).
2. Lặp khi `d ≥ 1`:
   - nếu `(num + 1) % d == 0`, trả về `[d, (num + 1) / d]`;
   - nếu `(num + 2) % d == 0`, trả về `[d, (num + 2) / d]`;
   - giảm `d`.

### Độ phức tạp

- **Thời gian:** O(√num), vòng quét đi từ căn bậc hai xuống tối đa tới 1.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Muốn tìm cặp ước "cân đối" nhất, hãy **đi từ `√N` xuống** và dừng ở ước đầu tiên, thay vì liệt kê hết rồi chọn.
- Khi có nhiều ứng viên (ở đây là hai tích), hãy tìm một **thứ tự duyệt chung** sao cho lần trúng đầu tiên là tối ưu; như vậy không phải so sánh sau cùng.
- Cẩn thận với căn bậc hai dấu phẩy động: luôn kiểm tra lại bằng phép nhân số nguyên. Trong C#, dùng `long` khi bình phương để tránh tràn số.

### Bài nâng cao gợi ý

- [1390. Four Divisors](#p1390): duyệt ước tới căn bậc hai để đếm và cộng ước.
- [1492. The kth Factor of n](#p1492): liệt kê ước theo thứ tự bằng cách đi hai phía quanh `√n`.
- [204. Count Primes](#p0204): sàng Eratosthenes, cũng dựa trên việc chỉ cần xét tới căn bậc hai.

### Bài liên quan (cùng tag)

- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Math, Prime Factorization)
- [1390. Four Divisors](#p1390) (Math, Prime Factorization)
- [1492. The kth Factor of n](#p1492) (Math, Prime Factorization)
- [1735. Count Ways to Make Array With Product](#p1735) (Math, Prime Factorization)
- [1952. Three Divisors](#p1952) (Math, Prime Factorization)
- [1998. GCD Sort of an Array](#p1998) (Math, Prime Factorization)

---

## <a id="p1363"></a>1363. Largest Multiple of Three

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-multiple-of-three/) · [Lời giải 4 ngôn ngữ](../../hard/1363-largest-multiple-of-three/)

### Bài toán hỏi gì

Cho một mảng các chữ số (0 đến 9). Chọn một số chữ số (mỗi chữ số dùng tối đa một lần) và sắp xếp chúng thành số **lớn nhất** chia hết cho 3. Trả về dạng chuỗi, không có số 0 thừa ở đầu; nếu không ghép được số nào thì trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con chữ số, giữ tập có tổng chia hết cho 3 và cho số lớn nhất: O(2ⁿ), không khả thi với n tới 10⁴.
- **Tách bài toán làm hai câu hỏi:**
  1. *Đã chọn xong tập chữ số, xếp thế nào cho lớn nhất?* Xếp giảm dần. Câu này dễ.
  2. *Chọn tập nào?* Số càng nhiều chữ số càng lớn, nên ta muốn **bỏ đi ít chữ số nhất**, và trong số đó bỏ các chữ số **nhỏ nhất**.
- **Dấu hiệu chia hết cho 3:** một số chia hết cho 3 khi và chỉ khi tổng các chữ số chia hết cho 3. Vậy chỉ cần quan tâm `r = (tổng mọi chữ số) mod 3`.
- **Phân tích theo `r`:**
  - `r = 0`: giữ tất cả.
  - `r = 1`: bỏ **một** chữ số có dư 1 (1, 4, 7), chọn chữ số nhỏ nhất. Nếu không có, bỏ **hai** chữ số có dư 2 (2, 5, 8) nhỏ nhất, vì 2 + 2 = 4 ≡ 1.
  - `r = 2`: đối xứng, bỏ một chữ số dư 2, nếu không có thì bỏ hai chữ số dư 1.
- **Tại sao luôn đủ hai chữ số để bỏ?** Tổng các số dư bằng `r` (mod 3). Nếu `r = 1` mà không có chữ số dư 1, thì phần dư đến hoàn toàn từ các chữ số dư 2, và số lượng chúng phải ≡ 2 (mod 3), tức ít nhất hai chữ số.
- **Tại sao tham lam đúng?** Bỏ một chữ số luôn tốt hơn bỏ hai (kết quả dài hơn). Khi số lượng bỏ đã cố định, bỏ chữ số nhỏ nhất giữ lại nhiều chữ số lớn nhất.
- **Chữ số chỉ có 10 giá trị:** dùng mảng đếm thay vì sắp xếp, vừa O(n) vừa ghép chuỗi dễ.
- **Cạm bẫy:** nếu sau khi bỏ chỉ còn toàn số 0 (ví dụ `[0, 0, 0]` hay `[1, 1, 0]`), kết quả là `"0"`, không phải `"000"`.

### Kiến thức cần có trước

- Dấu hiệu chia hết cho 3 và số học đồng dư (phần mở đầu chương Toán và bit).
- Mảng đếm (counting sort), như [75. Sort Colors](02-hai-con-tro.md#p0075).
- Tham lam "bỏ ít nhất, bỏ nhỏ nhất".

### Ý tưởng và sơ đồ

Quyết định bỏ chữ số nào chỉ phụ thuộc `r`:

```mermaid
flowchart TD
    S["r = tổng mod 3"] --> Q0{"r = 0?"}
    Q0 -- "Có" --> K["Giữ tất cả"]
    Q0 -- "Không" --> Q1{"Có chữ số dư r?"}
    Q1 -- "Có" --> D1["Bỏ 1 chữ số dư r<br/>(nhỏ nhất)"]
    Q1 -- "Không" --> D2["Bỏ 2 chữ số dư 3 - r<br/>(nhỏ nhất)"]
    K --> B["Ghép từ 9 xuống 0"]
    D1 --> B
    D2 --> B
    B --> Z{"Chữ số đầu là 0?"}
    Z -- "Có" --> R0(["'0'"])
    Z -- "Không" --> R(["Chuỗi đã ghép"])
```

Ví dụ `[9, 8, 6, 8, 6]`: tổng 37, `r = 1`. Không có chữ số nào thuộc {1, 4, 7}, nên bỏ hai chữ số dư 2 nhỏ nhất là `8` và `8`:

```mermaid
flowchart LR
    A["Đếm: 9×1, 8×2, 6×2<br/>tổng 37, r = 1"] --> B["Không có 1, 4, 7"]
    B --> C["Bỏ 2 chữ số dư 2:<br/>8, 8"]
    C --> D(["Còn 9, 6, 6 → '966'"])
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi chữ số và tính `r = tổng mod 3`.
2. Nếu `r ≠ 0`: thử bỏ một chữ số có dư `r` (duyệt `r, r + 3, r + 6` từ nhỏ đến lớn). Nếu không được, bỏ hai chữ số có dư `3 - r` theo cùng cách.
3. Ghép chuỗi từ chữ số 9 xuống 0 theo mảng đếm.
4. Chuỗi rỗng thì trả về `""`; bắt đầu bằng `0` thì trả về `"0"`; còn lại trả về chuỗi.

### Độ phức tạp

- **Thời gian:** O(n), đếm một lượt và ghép chuỗi một lượt.
- **Bộ nhớ:** O(1) cho mảng đếm (không tính chuỗi kết quả).

### Sau bài này bạn nên biết

- Bài "lớn nhất chia hết cho k" thường tách thành **chọn tập** và **sắp xếp**; phần sắp xếp thường hiển nhiên.
- Với điều kiện chia hết, hãy làm việc với **số dư** thay vì giá trị; số trường hợp giảm hẳn.
- Bài này có cách giải bằng quy hoạch động theo số dư (như [1262. Greatest Sum Divisible by Three](10-quy-hoach-dong.md#p1262)), nhưng nhờ cấu trúc đặc biệt của 3, tham lam đủ dùng và đơn giản hơn.
- Luôn xử lý **số 0 đứng đầu** khi trả số dưới dạng chuỗi.

### Bài nâng cao gợi ý

- [1262. Greatest Sum Divisible by Three](10-quy-hoach-dong.md#p1262): cùng ý tưởng số dư mod 3, nhưng tối đa hóa tổng; có lời giải tham lam và DP.
- [179. Largest Number](11-tham-lam.md#p0179): ghép số thành số lớn nhất bằng một phép so sánh tùy biến.
- [402. Remove K Digits](07-ngan-xep.md#p0402): bỏ đúng k chữ số để được số nhỏ nhất, dùng ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [368. Largest Divisible Subset](10-quy-hoach-dong.md#p0368) (Array, Dynamic Programming, Math, Sorting)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Dynamic Programming, Greedy, Sorting)
- [646. Maximum Length of Pair Chain](10-quy-hoach-dong.md#p0646) (Array, Dynamic Programming, Greedy, Sorting)
- [910. Smallest Range II](#p0910) (Array, Greedy, Math, Sorting)
- [976. Largest Perimeter Triangle](#p0976) (Array, Greedy, Math, Sorting)
- [1262. Greatest Sum Divisible by Three](10-quy-hoach-dong.md#p1262) (Array, Dynamic Programming, Greedy, Sorting)

---

## <a id="p1390"></a>1390. Four Divisors

**Độ khó:** Trung bình · **Tag:** Array, Math, Prime Factorization, Sieve Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/four-divisors/) · [Lời giải 4 ngôn ngữ](../../medium/1390-four-divisors/)

### Bài toán hỏi gì

Trong một mảng số nguyên dương, chỉ giữ lại những số có **đúng bốn ước dương**, rồi trả về tổng tất cả các ước của những số được giữ (0 nếu không có số nào).

### Cách nghĩ

- **Ngây thơ:** với mỗi số `n`, thử mọi `d` từ 1 đến `n`. Với `n` tới 10⁵ và mảng tới 10⁴ phần tử, đó là 10⁹ phép thử, quá chậm.
- **Quan sát then chốt:** ước luôn đi theo **cặp** `(d, n / d)`, và trong mỗi cặp có một số không vượt quá `√n`. Vậy chỉ cần thử `d` từ 1 đến `√n` (khoảng 316) là tìm được mọi ước.
- **Cẩn thận với số chính phương:** khi `d · d = n`, hai ước trong cặp trùng nhau, chỉ được đếm một lần.
- **Dừng sớm:** ngay khi đã đếm được hơn 4 ước, số này chắc chắn bị loại, không cần thử tiếp.
- Góc nhìn số học (để tự kiểm tra): có đúng 4 ước khi và chỉ khi `n = p · q` với hai số nguyên tố khác nhau, hoặc `n = p³`. Ví dụ 21 = 3 · 7 có ước 1, 3, 7, 21; còn 8 = 2³ có ước 1, 2, 4, 8.

### Kiến thức cần có trước

- Phép chia lấy dư và khái niệm ước số.
- Kỹ thuật duyệt ước tới căn bậc hai (giống kiểm tra số nguyên tố).
- Phân tích thừa số nguyên tố ở mức cơ bản.

### Ý tưởng và sơ đồ

Duyệt ước của `n = 21`:

```mermaid
flowchart LR
    S["n = 21, √21 ≈ 4.58"] --> D1["d = 1: chia hết<br/>cặp (1, 21), count = 2"]
    D1 --> D2["d = 2: không chia hết"]
    D2 --> D3["d = 3: chia hết<br/>cặp (3, 7), count = 4"]
    D3 --> D4["d = 4: không chia hết"]
    D4 --> R(["count = 4, tổng = 32"])
```

Quy trình cho từng số:

```mermaid
flowchart TD
    A["d = 1"] --> B{"d · d ≤ n?"}
    B -- "Không" --> F{"count == 4?"}
    B -- "Có" --> C{"n chia hết cho d?"}
    C -- "Không" --> N["d = d + 1"] --> B
    C -- "Có" --> E{"d == n / d?"}
    E -- "Có" --> E1["count += 1, sum += d"]
    E -- "Không" --> E2["count += 2, sum += d + n/d"]
    E1 --> G{"count > 4?"}
    E2 --> G
    G -- "Có" --> X(["Loại số này"])
    G -- "Không" --> N
    F -- "Có" --> Y(["Cộng sum vào đáp án"])
    F -- "Không" --> X
```

### Các bước giải

1. Với mỗi `n`, đặt `count = 0`, `sum = 0`.
2. Với `d` từ 1 khi `d · d ≤ n`: nếu `d` chia hết `n`, cộng `d` và `n / d` (chỉ `d` nếu hai số bằng nhau), cập nhật `count`; dừng nếu `count > 4`.
3. Nếu `count == 4`, cộng `sum` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n · √M), với M là giá trị lớn nhất: mỗi số thử tối đa khoảng 316 ước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **duyệt ước tới √n** xuất hiện liên tục: đếm ước, kiểm tra nguyên tố, tìm cặp nhân tử.
- Luôn xử lý riêng trường hợp số chính phương để không đếm trùng.
- **Dừng sớm** khi điều kiện đã chắc chắn sai là cách tối ưu rẻ mà hiệu quả.
- Nếu phải trả lời cho rất nhiều số, có thể dùng **sàng** (ví dụ sàng ước nhỏ nhất) để phân tích nhanh, đó là lý do đề gắn thẻ Sieve Theory.

### Bài nâng cao gợi ý

- [204. Count Primes](#p0204): sàng Eratosthenes, nền tảng cho các bài liên quan đến số nguyên tố.
- [507. Perfect Number](#p0507): cũng tính tổng ước bằng cách duyệt tới √n.
- [1492. The kth Factor of n](#p1492): liệt kê ước theo thứ tự, khai thác cặp `(d, n / d)`.

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Array, Math, Sieve Theory)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Array, Math, Prime Factorization)
- [1735. Count Ways to Make Array With Product](#p1735) (Array, Math, Prime Factorization)
- [1952. Three Divisors](#p1952) (Math, Prime Factorization, Sieve Theory)
- [1994. The Number of Good Subsets](#p1994) (Array, Math, Sieve Theory)
- [1998. GCD Sort of an Array](#p1998) (Array, Math, Prime Factorization)

---

## <a id="p1401"></a>1401. Circle and Rectangle Overlapping

**Độ khó:** Trung bình · **Tag:** Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/circle-and-rectangle-overlapping/) · [Lời giải 4 ngôn ngữ](../../medium/1401-circle-and-rectangle-overlapping/)

### Bài toán hỏi gì

Cho một hình tròn (bán kính và tâm) và một hình chữ nhật có cạnh song song với hai trục (góc dưới trái, góc trên phải). Hỏi hai hình có chung ít nhất một điểm không; chỉ chạm nhau tại một điểm cũng tính là có.

### Cách nghĩ

- **Ngây thơ:** chia trường hợp theo hình học: tâm nằm trong hình chữ nhật, đường tròn cắt một trong bốn cạnh, hình chữ nhật chứa trọn hình tròn, hình tròn chứa trọn hình chữ nhật... Rất dễ sót trường hợp, nhất là các góc.
- **Đặt câu hỏi đúng:** hai hình giao nhau khi nào? Khi **có một điểm của hình chữ nhật nằm trong hình tròn**. Muốn biết điều đó, chỉ cần xét điểm của hình chữ nhật **gần tâm nhất**: nếu ngay điểm gần nhất còn nằm ngoài hình tròn thì mọi điểm khác càng ở xa hơn.
- **Tìm điểm gần nhất thế nào?** Vì hình chữ nhật song song với trục, hai tọa độ độc lập với nhau. Trên trục x, điểm gần `xCenter` nhất trong đoạn `[x1, x2]` là `xCenter` "kẹp" (clamp) vào đoạn đó; trục y cũng vậy. Một phép `min(max(...))` cho mỗi trục thay cho toàn bộ việc chia trường hợp.
- Tâm nằm trong hình chữ nhật? Phép kẹp giữ nguyên tâm, khoảng cách bằng 0, kết luận "giao" tự động đúng.
- So sánh **bình phương** khoảng cách với `radius²` để khỏi lấy căn, tránh sai số số thực.

### Kiến thức cần có trước

- Khoảng cách Euclid giữa hai điểm và mẹo so sánh bình phương.
- Phép kẹp giá trị vào đoạn: `min(max(v, lo), hi)`.
- Hình chữ nhật song song trục: mỗi trục xét riêng được (xem thêm [836. Rectangle Overlap](#p0836)).

### Ý tưởng và sơ đồ

Mặt phẳng quanh hình chữ nhật chia thành 9 vùng. Phép kẹp xử lý cả 9 vùng bằng một công thức: tâm ở vùng góc thì điểm gần nhất là đỉnh góc, ở vùng cạnh thì là chân đường vuông góc trên cạnh, ở giữa thì là chính tâm.

```mermaid
flowchart TD
    C["Tâm (xc, yc)"] --> KX["nx = min(max(xc, x1), x2)"]
    C --> KY["ny = min(max(yc, y1), y2)"]
    KX --> P["Điểm gần nhất (nx, ny)"]
    KY --> P
    P --> D["d² = (nx - xc)² + (ny - yc)²"]
    D --> Q{"d² ≤ r²?"}
    Q -- "Có" --> Y(["Giao nhau"])
    Q -- "Không" --> N(["Không giao"])
```

Ví dụ: `r = 1`, tâm `(1, 1)`, hình chữ nhật từ `(1, -3)` đến `(2, -1)`. Trục x: `1` đã nằm trong `[1, 2]`, giữ nguyên. Trục y: `1` lớn hơn `-1`, kẹp thành `-1`. Điểm gần nhất `(1, -1)`, cách tâm 2 > 1, nên không giao.

```mermaid
flowchart LR
    A["Tâm (1, 1), r = 1"] --> B["x: 1 trong [1, 2]<br/>nx = 1"]
    B --> C2["y: 1 > -1<br/>ny = -1"]
    C2 --> D2["d² = 0 + 4 = 4"]
    D2 --> E(["4 > 1: không giao"])
```

### Các bước giải

1. `nx = min(max(xCenter, x1), x2)`.
2. `ny = min(max(yCenter, y1), y2)`.
3. `dx = nx - xCenter`, `dy = ny - yCenter`.
4. Trả về `dx² + dy² <= radius²`.

### Độ phức tạp

- **Thời gian:** O(1), vài phép so sánh và nhân.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "hai hình có giao nhau không" thường quy về **khoảng cách từ một điểm đến một tập**; với hình hộp song song trục, điểm gần nhất tìm bằng phép kẹp từng trục.
- Phép kẹp thay thế được cả chục nhánh `if` chia vùng; ít nhánh hơn là ít lỗi hơn.
- So sánh bình phương khoảng cách để giữ mọi thứ là số nguyên. Trong C#, nếu tọa độ lớn hơn thì nên nhân trong `long` để tránh tràn số.
- "Chạm nhau" tính là giao: dùng `<=` chứ không phải `<`.

### Bài nâng cao gợi ý

- [836. Rectangle Overlap](#p0836): hai hình chữ nhật song song trục, cũng xét độc lập từng trục.
- [223. Rectangle Area](#p0223): tính diện tích hợp hai hình chữ nhật, dựa trên phần giao theo từng trục.
- [1828. Queries on Number of Points Inside a Circle](#p1828): kiểm tra điểm trong hình tròn bằng bình phương khoảng cách, lặp cho nhiều truy vấn.
- [1453. Maximum Number of Darts Inside of a Circular Dartboard](#p1453): hình học với đường tròn khó hơn, phải chọn vị trí tâm tối ưu.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Geometry, Math)
- [223. Rectangle Area](#p0223) (Geometry, Math)
- [335. Self Crossing](#p0335) (Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Geometry, Math)
- [478. Generate Random Point in a Circle](19-ngau-nhien-va-lay-mau.md#p0478) (Geometry, Math)
- [587. Erect the Fence](#p0587) (Geometry, Math)

---

## <a id="p1411"></a>1411. Number of Ways to Paint N × 3 Grid

**Độ khó:** Khó · **Tag:** Dynamic Programming, Graph Coloring · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-paint-n-3-grid/) · [Lời giải 4 ngôn ngữ](../../hard/1411-number-of-ways-to-paint-n-3-grid/)

### Bài toán hỏi gì

Đếm số cách tô một lưới `n × 3` bằng ba màu sao cho hai ô **kề cạnh** không cùng màu. Kết quả lấy theo modulo 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách tô: 3^(3n) khả năng, không thể.
- **Quan sát 1, tô từng hàng:** điều kiện chỉ liên quan đến ô kề, nên một hàng chỉ "nhìn thấy" hàng ngay trên nó. Đây là dạng **DP theo hàng (profile DP)**: trạng thái là cách tô của hàng cuối cùng.
- Một hàng 3 ô hợp lệ có 3 · 2 · 2 = **12** cách tô. DP với 12 trạng thái và bảng chuyển 12 × 12 đã đủ nhanh, nhưng ta có thể nghĩ sâu hơn.
- **Quan sát 2, đối xứng màu:** đổi tên các màu không làm thay đổi số cách tô tiếp theo. Vì vậy 12 hàng chia thành hai **dạng**:
  - **ABA**: hai đầu cùng màu (ví dụ đỏ-vàng-đỏ), có 6 hàng;
  - **ABC**: ba màu khác nhau (ví dụ đỏ-vàng-xanh), có 6 hàng.
- Mọi hàng cùng dạng có **cùng số hàng kế tiếp** mỗi dạng. Chỉ cần đếm trên một ví dụ:
  - sau một hàng ABA: có **3** hàng ABA và **2** hàng ABC đặt được bên dưới;
  - sau một hàng ABC: có **2** hàng ABA và **2** hàng ABC.
- Vậy 12 trạng thái gộp còn **2 bộ đếm**: `aba' = 3·aba + 2·abc`, `abc' = 2·aba + 2·abc`.

### Kiến thức cần có trước

- DP với trạng thái là "hàng/cột cuối cùng" và đếm số cách theo modulo.
- Quy tắc nhân trong tổ hợp (đếm 12 cách tô một hàng).
- Hồi quy tuyến tính đơn giản như [70. Climbing Stairs](10-quy-hoach-dong.md#p0070).

### Ý tưởng và sơ đồ

Đồ thị chuyển giữa hai dạng, trọng số là số hàng kế tiếp:

```mermaid
stateDiagram-v2
    ABA --> ABA: 3 cách
    ABA --> ABC: 2 cách
    ABC --> ABA: 2 cách
    ABC --> ABC: 2 cách
```

Kiểm chứng với hàng trên là đỏ-vàng-đỏ (ký hiệu R-Y-R, màu thứ ba là G): ô giữa bên dưới khác Y, hai ô biên khác R.

```mermaid
flowchart TD
    T["Hàng trên: R Y R"] --> A1["Y R Y (ABA)"]
    T --> A2["G R G (ABA)"]
    T --> A3["Y G Y (ABA)"]
    T --> C1["G R Y (ABC)"]
    T --> C2["Y R G (ABC)"]
```

Bảng giá trị vài hàng đầu:

```mermaid
flowchart LR
    N1["n = 1<br/>aba 6, abc 6<br/>tổng 12"] --> N2["n = 2<br/>aba 30, abc 24<br/>tổng 54"]
    N2 --> N3["n = 3<br/>aba 138, abc 108<br/>tổng 246"]
```

### Các bước giải

1. Khởi tạo `aba = 6`, `abc = 6` cho hàng đầu tiên.
2. Lặp `n - 1` lần: tính đồng thời `aba' = 3·aba + 2·abc` và `abc' = 2·aba + 2·abc`, lấy modulo 10⁹ + 7.
3. Trả về `(aba + abc) mod 10⁹ + 7`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi hàng tốn O(1).
- **Bộ nhớ:** O(1), chỉ hai bộ đếm.

### Sau bài này bạn nên biết

- **Gộp trạng thái nhờ đối xứng**: nếu các trạng thái hành xử giống nhau, chỉ cần đếm theo lớp. Từ 12 trạng thái xuống còn 2.
- Khi cập nhật hai biến phụ thuộc lẫn nhau, phải tính **cả hai từ giá trị cũ** (dùng biến tạm hoặc gán đồng thời).
- Hồi quy tuyến tính có thể tăng tốc bằng **lũy thừa ma trận** để đạt O(log n) nếu `n` rất lớn.
- Với lưới rộng hơn (m cột), dùng DP với trạng thái là cả hàng mã hóa theo cơ số 3.
- Nhớ lấy modulo sau mỗi bước; trong C# dùng `long` để `3·aba + 2·abc` không tràn.

### Bài nâng cao gợi ý

- [1931. Painting a Grid With Three Different Colors](10-quy-hoach-dong.md#p1931): tổng quát lên m cột, DP trên mọi cách tô một cột.
- [935. Knight Dialer](10-quy-hoach-dong.md#p0935): DP đếm số cách theo đồ thị chuyển, cũng gộp được trạng thái nhờ đối xứng.
- [552. Student Attendance Record II](10-quy-hoach-dong.md#p0552): DP đếm với vài trạng thái và modulo, có thể tăng tốc bằng ma trận.

### Bài liên quan (cùng tag)

- [1931. Painting a Grid With Three Different Colors](10-quy-hoach-dong.md#p1931) (Dynamic Programming, Graph Coloring)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Dynamic Programming)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming)

---

## <a id="p1414"></a>1414. Find the Minimum Number of Fibonacci Numbers Whose Sum Is K

**Độ khó:** Trung bình · **Tag:** Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-minimum-number-of-fibonacci-numbers-whose-sum-is-k/) · [Lời giải 4 ngôn ngữ](../../medium/1414-find-the-minimum-number-of-fibonacci-numbers-whose-sum-is-k/)

### Bài toán hỏi gì

Biểu diễn số `k` thành tổng các số Fibonacci (1, 1, 2, 3, 5, 8, ...; được dùng một số nhiều lần) với **ít số hạng nhất**, và trả về số số hạng đó.

### Cách nghĩ

- **Ngây thơ:** coi đây là bài đổi tiền với các "mệnh giá" Fibonacci và làm DP như [322. Coin Change](10-quy-hoach-dong.md#p0322): O(k · log k). Với `k` tới 10⁹ thì không thể.
- **Câu hỏi đúng:** với đổi tiền nói chung, tham lam (lấy mệnh giá lớn nhất trước) có thể sai. Nhưng dãy Fibonacci có cấu trúc đặc biệt: liệu tham lam có đúng ở đây?
- **Hai phép biến đổi không làm tăng số hạng:**
  - Hai số liên tiếp `F(i) + F(i+1)` gộp thành `F(i+2)`: bớt một số hạng.
  - Một số dùng hai lần `2·F(i) = F(i+1) + F(i-2)`: không tăng số hạng, và sau đó thường gộp tiếp được.
  Vì vậy luôn có một lời giải tối ưu gồm các số Fibonacci **khác nhau, không liên tiếp**.
- **Tính chất then chốt:** tổng các số Fibonacci khác nhau, không liên tiếp, có số lớn nhất là `F(j)`, luôn **nhỏ hơn `F(j+1)`**. Nên nếu `F(j)` là số Fibonacci lớn nhất không vượt quá `k`, lời giải tối ưu bắt buộc phải chứa `F(j)`: số hạng lớn nhất mà nhỏ hơn thì tổng không với tới `k`.
- Trừ `F(j)` rồi lặp lại: tham lam đúng ở mọi bước. Đây chính là **biểu diễn Zeckendorf**.
- Đến 10⁹ chỉ có khoảng 45 số Fibonacci, nên mọi thứ gần như tức thời.

### Kiến thức cần có trước

- Dãy Fibonacci và cách sinh dãy, như [70. Climbing Stairs](10-quy-hoach-dong.md#p0070) hay [509. Fibonacci Number](#p0509).
- Tham lam và lý do nó đúng/sai trong bài đổi tiền.

### Ý tưởng và sơ đồ

Với `k = 19`, các số Fibonacci không vượt quá 19 là 1, 1, 2, 3, 5, 8, 13:

```mermaid
flowchart LR
    S["k = 19"] --> A["Lấy 13<br/>còn 6"]
    A --> B["Bỏ 8 (lớn hơn 6)<br/>lấy 5, còn 1"]
    B --> C["Bỏ 3, 2<br/>lấy 1, còn 0"]
    C --> R(["3 số hạng: 13 + 5 + 1"])
```

Vì sao tham lam không bao giờ phải hối hận:

```mermaid
flowchart TD
    O["Một lời giải tối ưu bất kỳ"] --> G1["Gộp F(i) + F(i+1) thành F(i+2)"]
    O --> G2["Thay 2·F(i) bằng F(i+1) + F(i-2)"]
    G1 --> Z["Các số khác nhau, không liên tiếp"]
    G2 --> Z
    Z --> T["Tổng nhỏ hơn F(j+1) với F(j) là số lớn nhất"]
    T --> F(["Số lớn nhất phải là số Fibonacci lớn nhất ≤ k"])
```

### Các bước giải

1. Sinh dãy Fibonacci `1, 1, 2, 3, ...` cho tới khi số tiếp theo vượt quá `k`.
2. Duyệt dãy từ lớn xuống nhỏ; nếu số hiện tại không vượt quá phần còn lại của `k`, trừ nó và tăng bộ đếm.
3. Khi `k` về 0, trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(log k), vì số Fibonacci tăng theo hàm mũ nên chỉ có O(log k) số không vượt quá `k`.
- **Bộ nhớ:** O(log k) cho dãy Fibonacci.

### Sau bài này bạn nên biết

- Tham lam **không** đúng với mọi hệ mệnh giá; muốn dùng phải có lập luận, ở đây là các phép gộp và tính chất tổng Zeckendorf.
- Khi giá trị lên tới 10⁹, hãy nghĩ đến cấu trúc **tăng theo hàm mũ** (Fibonacci, lũy thừa của 2): số phần tử liên quan chỉ cỡ log.
- Trong C#, dùng `long` khi sinh dãy để phép cộng số tiếp theo không tràn khi so với `k`.

### Bài nâng cao gợi ý

- [322. Coin Change](10-quy-hoach-dong.md#p0322): bài đổi tiền tổng quát, nơi tham lam sai và cần DP.
- [873. Length of Longest Fibonacci Subsequence](10-quy-hoach-dong.md#p0873): DP trên các cặp cuối của dãy kiểu Fibonacci.
- [842. Split Array into Fibonacci Sequence](04-xu-ly-chuoi.md#p0842): quay lui để tách chuỗi số thành dãy kiểu Fibonacci.

### Bài liên quan (cùng tag)

- [670. Maximum Swap](#p0670) (Greedy, Math)
- [738. Monotone Increasing Digits](#p0738) (Greedy, Math)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Greedy, Math)
- [910. Smallest Range II](#p0910) (Greedy, Math)
- [976. Largest Perimeter Triangle](#p0976) (Greedy, Math)
- [991. Broken Calculator](#p0991) (Greedy, Math)

---

## <a id="p1432"></a>1432. Max Difference You Can Get From Changing an Integer

**Độ khó:** Trung bình · **Tag:** Math, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/) · [Lời giải 4 ngôn ngữ](../../medium/1432-max-difference-you-can-get-from-changing-an-integer/)

### Bài toán hỏi gì

Cho một số nguyên dương. Ta được thực hiện **hai lần độc lập** thao tác: chọn một chữ số `x`, rồi thay **mọi** chữ số `x` trong số bằng một chữ số `y` (kết quả không được có số 0 đứng đầu và không được bằng 0). Hỏi hiệu lớn nhất giữa hai kết quả là bao nhiêu.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(x, y)` cho mỗi lần, tức 10 × 10 = 100 kết quả, lấy max trừ min. Với số có tối đa 9 chữ số thì cách này vẫn chạy nhanh, nhưng nó không dạy được gì và dễ sai ở các điều kiện "không có số 0 đứng đầu".
- **Quan sát 1:** hai lần thao tác độc lập, nên đáp án = (số **lớn nhất** đạt được) − (số **nhỏ nhất** đạt được). Bài tách thành hai bài con.
- **Quan sát 2 (tham lam theo vị trí):** một chữ số ở hàng cao có giá trị lớn hơn **toàn bộ** các hàng thấp hơn cộng lại. Vậy để làm số lớn nhất, ta muốn tăng chữ số **ngoài cùng bên trái** có thể tăng: chữ số đầu tiên khác `9`, đổi nó thành `9`. Mọi bản sao của nó cũng thành `9`, chỉ có lợi.
- **Số nhỏ nhất** khó hơn vì ràng buộc số 0 đứng đầu:
  - Nếu chữ số đầu khác `1`: hạ nó xuống `1` (không được xuống `0`). Đây là thay đổi có giá trị nhất.
  - Nếu chữ số đầu đã là `1`: không thể hạ thêm. Tìm từ trái sang chữ số đầu tiên **không phải `0` và không phải `1`**, đổi mọi bản sao của nó thành `0`. Bỏ qua `1` vì đổi `1` sẽ kéo theo chữ số đầu thành `0`. Bỏ qua `0` vì đổi cũng không giảm.
- Bẫy thường gặp: chỉ thay **một** vị trí thay vì mọi bản sao, hoặc quên trường hợp chữ số đầu là `1`.

### Kiến thức cần có trước

- Chuyển số thành chuỗi và ngược lại; hàm thay thế ký tự trong chuỗi.
- Ý tưởng tham lam theo giá trị vị trí: hàng cao quyết định trước, như trong [670. Maximum Swap](#p0670).

### Ý tưởng và sơ đồ

Quyết định cho số nhỏ nhất:

```mermaid
flowchart TD
    S["Chuỗi s"] --> Q{"s[0] khác '1'?"}
    Q -- "Có" --> A["Đổi mọi s[0] thành '1'"]
    Q -- "Không" --> F["Tìm từ vị trí 1 chữ số d<br/>không phải '0', không phải '1'"]
    F --> G{"Tìm thấy?"}
    G -- "Có" --> B["Đổi mọi d thành '0'"]
    G -- "Không" --> C["Giữ nguyên s"]
```

Ví dụ `num = 1101057`:

```mermaid
flowchart LR
    N["1101057"] --> H["Lớn nhất: chữ số đầu khác 9 là 1<br/>đổi mọi 1 thành 9<br/>9909057"]
    N --> L["Nhỏ nhất: s[0] = 1<br/>bỏ qua 1, 0, 1, 0; gặp 5<br/>đổi mọi 5 thành 0<br/>1101007"]
    H --> R(["9909057 − 1101007 = 8808050"])
    L --> R
```

### Các bước giải

1. Đổi `num` thành chuỗi `s`.
2. **Lớn nhất:** tìm chữ số đầu tiên khác `9`; nếu có, thay mọi bản sao của nó bằng `9`.
3. **Nhỏ nhất:** nếu `s[0] != '1'`, thay mọi `s[0]` bằng `1`; ngược lại tìm chữ số đầu tiên từ vị trí 1 không thuộc `{0, 1}` và thay mọi bản sao của nó bằng `0`.
4. Trả về hiệu của hai số.

### Độ phức tạp

- **Thời gian:** O(d) với d là số chữ số (tối đa 9).
- **Bộ nhớ:** O(d) cho các chuỗi.

### Sau bài này bạn nên biết

- Khi hai thao tác **độc lập**, bài "tối đa hóa hiệu" tách thành "tối đa" và "tối thiểu" riêng.
- Tham lam theo giá trị vị trí: thay đổi ở hàng cao nhất có thể luôn thắng mọi thay đổi ở hàng thấp hơn.
- Ràng buộc "không có số 0 đứng đầu" thường tạo ra nhánh riêng cho chữ số đầu; hãy kiểm tra các trường hợp như `111`, `10000`, `9`.

### Bài nâng cao gợi ý

- [2566. Maximum Difference by Remapping a Digit](https://leetcode.com/problems/maximum-difference-by-remapping-a-digit/): phiên bản dễ hơn, được phép có số 0 đứng đầu.
- [1323. Maximum 69 Number](#p1323): tham lam đổi chữ số ngoài cùng bên trái, chỉ một lần.
- [670. Maximum Swap](#p0670): tham lam theo hàng, nhưng thao tác là đổi chỗ hai chữ số.
- [402. Remove K Digits](07-ngan-xep.md#p0402): làm số nhỏ nhất bằng cách xóa chữ số, cần ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [670. Maximum Swap](#p0670) (Greedy, Math)
- [738. Monotone Increasing Digits](#p0738) (Greedy, Math)
- [781. Rabbits in Forest](01-mang-va-bang-bam.md#p0781) (Greedy, Math)
- [910. Smallest Range II](#p0910) (Greedy, Math)
- [976. Largest Perimeter Triangle](#p0976) (Greedy, Math)
- [991. Broken Calculator](#p0991) (Greedy, Math)

---

## <a id="p1442"></a>1442. Count Triplets That Can Form Two Arrays of Equal XOR

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Math, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/) · [Lời giải 4 ngôn ngữ](../../medium/1442-count-triplets-that-can-form-two-arrays-of-equal-xor/)

### Bài toán hỏi gì

Đếm số bộ chỉ số `i < j <= k` sao cho XOR của đoạn `arr[i..j-1]` bằng XOR của đoạn `arr[j..k]`.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba `(i, j, k)` và tính hai XOR: O(n³) nếu dùng XOR tiền tố, tệ hơn nếu tính lại từng đoạn.
- **Câu hỏi đúng:** "hai giá trị bằng nhau" trong thế giới XOR nghĩa là gì? Là `a ^ b = 0`. Vậy điều kiện chỉ nói rằng **cả đoạn `arr[i..k]` có XOR bằng 0**. Vị trí cắt `j` hoàn toàn không ảnh hưởng!
- Như vậy, với mỗi đoạn `[i..k]` có XOR bằng 0, **mọi** `j` từ `i + 1` đến `k` đều hợp lệ: đóng góp `k - i` bộ ba.
- Đoạn có XOR bằng 0 lại là câu chuyện quen thuộc của **tiền tố**: gọi `p[t]` là XOR của `t` phần tử đầu, thì XOR của `arr[i..k]` là `p[i] ^ p[k+1]`, bằng 0 khi `p[i] = p[k+1]`. Đây đúng là mẫu "hai tiền tố bằng nhau" như tổng tiền tố bằng nhau trong bài đếm mảng con có tổng 0.
- Đặt `a = i`, `t = k + 1`: mỗi cặp chỉ số tiền tố `a < t` có cùng giá trị đóng góp `t - a - 1`. Duyệt O(n²) các cặp là đủ qua giới hạn, nhưng ta làm tốt hơn: tổng của `t - a - 1` trên mọi `a` trước đó có cùng giá trị là `c·(t - 1) - (tổng các a)`, với `c` là số lần đã gặp. Chỉ cần lưu **số lần** và **tổng chỉ số** cho mỗi giá trị tiền tố, ta có O(n).

### Kiến thức cần có trước

- Tính chất của XOR: `x ^ x = 0`, `x ^ 0 = x`, giao hoán và kết hợp, nên XOR của một đoạn bằng XOR của hai tiền tố.
- Mẫu tổng tiền tố + bảng băm như trong [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560).
- Kỹ thuật "gộp đóng góp": thay vì cộng từng cặp, cộng một biểu thức theo số lượng và tổng.

### Ý tưởng và sơ đồ

Biến đổi điều kiện từng bước:

```mermaid
flowchart TD
    A["XOR(arr[i..j-1]) = XOR(arr[j..k])"] --> B["XOR(arr[i..k]) = 0<br/>(j biến mất)"]
    B --> C["p[i] = p[k+1]"]
    C --> D["Mỗi cặp tiền tố bằng nhau a < t<br/>cho t - a - 1 bộ ba"]
    D --> E["Cộng dồn: c·(t-1) - tổng các a"]
```

Theo dõi trên `arr = [2, 3, 1, 6, 7]`: tiền tố `p = [0, 2, 1, 0, 6, 1]`.

```mermaid
flowchart LR
    T3["t = 3, p = 0<br/>đã gặp ở 0<br/>+ 1·2 - 0 = 2"] --> T5["t = 5, p = 1<br/>đã gặp ở 2<br/>+ 1·4 - 2 = 2"]
    T5 --> R(["Tổng = 4"])
```

Cặp `(0, 3)` ứng với đoạn `[2, 3, 1]` có XOR 0, cho 2 cách đặt `j`; cặp `(2, 5)` ứng với đoạn `[1, 6, 7]`, cũng cho 2 cách.

### Các bước giải

1. Khởi tạo: giá trị tiền tố 0 đã gặp 1 lần, tại chỉ số 0 (tổng chỉ số 0).
2. Với `t` từ 1 đến `n`, cập nhật `p ^= arr[t-1]`.
3. Cộng `count[p]·(t - 1) - indexSum[p]` vào đáp án.
4. Tăng `count[p]` thêm 1 và cộng `t` vào `indexSum[p]`.
5. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt với thao tác bảng băm O(1).
- **Bộ nhớ:** O(n) cho hai bảng băm.

### Sau bài này bạn nên biết

- Với XOR, "bằng nhau" tương đương "XOR bằng 0": luôn thử viết lại điều kiện bằng phép XOR.
- Khi một biến (ở đây là `j`) biến mất khỏi điều kiện, nó chỉ còn là **hệ số đếm**: đếm phần còn lại rồi nhân lên.
- Mẫu "hai tiền tố bằng nhau" dùng được cho tổng, XOR, và cả mặt nạ chẵn lẻ.
- Khi cần cộng `t - a` trên nhiều `a`, hãy lưu số lượng và tổng để tính trong O(1).

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): cùng mẫu tiền tố + bảng băm nhưng với tổng.
- [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310): dùng XOR tiền tố để trả lời truy vấn đoạn.
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): tiền tố là mặt nạ XOR của các nguyên âm.
- [1915. Number of Wonderful Substrings](#p1915): đếm đoạn theo mặt nạ XOR, có thêm trường hợp lệch một bit.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation, Hash Table, Math)
- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523) (Array, Hash Table, Math, Prefix Sum)
- [805. Split Array With Same Average](#p0805) (Array, Bit Manipulation, Hash Table, Math)
- [957. Prison Cells After N Days](#p0957) (Array, Bit Manipulation, Hash Table, Math)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Bit Manipulation, Hash Table, Math)
- [1177. Can Make Palindrome from Substring](#p1177) (Array, Bit Manipulation, Hash Table, Prefix Sum)

---

## <a id="p1447"></a>1447. Simplified Fractions

**Độ khó:** Trung bình · **Tag:** Math, String, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/simplified-fractions/) · [Lời giải 4 ngôn ngữ](../../medium/1447-simplified-fractions/)

### Bài toán hỏi gì

Liệt kê dưới dạng chuỗi `"a/b"` mọi phân số nằm **giữa** 0 và 1 có mẫu số không quá `n`, mỗi giá trị đúng một lần và viết ở dạng tối giản. Thứ tự tùy ý.

### Cách nghĩ

- **Ngây thơ:** sinh mọi cặp `a/b`, rút gọn từng cái rồi đưa vào một tập hợp để loại trùng. Chạy được, nhưng phải rút gọn và băm chuỗi, và dễ lẫn lộn.
- **Câu hỏi đúng:** khi nào `a/b` **đã** là dạng tối giản? Khi `a` và `b` không có ước chung nào lớn hơn 1, tức `gcd(a, b) = 1`.
- Mỗi giá trị trong khoảng (0, 1) với mẫu `<= n` có **đúng một** dạng tối giản `a/b` với `1 <= a < b <= n`. Vậy chỉ cần giữ các cặp nguyên tố cùng nhau: vừa không trùng, vừa đúng dạng, không cần tập hợp.
- `gcd` tính bằng thuật toán Euclid: thay `(a, b)` bằng `(b, a mod b)` đến khi số thứ hai bằng 0. Mỗi lần gọi chỉ mất O(log n) bước.

### Kiến thức cần có trước

- Ước chung lớn nhất và thuật toán Euclid.
- Định nghĩa phân số tối giản.
- Hai vòng lặp lồng nhau để sinh cặp.

### Ý tưởng và sơ đồ

Quyết định cho mỗi cặp:

```mermaid
flowchart TD
    P["Cặp a/b với 1 <= a < b <= n"] --> Q{"gcd(a, b) = 1?"}
    Q -- "Có" --> K["Giữ 'a/b'"]
    Q -- "Không" --> D["Bỏ: đã có dạng rút gọn ở mẫu nhỏ hơn"]
```

Với `n = 4`:

```mermaid
flowchart LR
    B2["b = 2: 1/2"] --> B3["b = 3: 1/3, 2/3"]
    B3 --> B4["b = 4: 1/4, 3/4<br/>(2/4 bị bỏ vì gcd = 2)"]
    B4 --> R(["5 phân số"])
```

### Các bước giải

1. Với mỗi mẫu `b` từ 2 đến `n`, mỗi tử `a` từ 1 đến `b - 1`:
2. Nếu `gcd(a, b) = 1`, thêm chuỗi `"a/b"` vào kết quả.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n² log n): khoảng n²/2 cặp, mỗi cặp một lần tính gcd.
- **Bộ nhớ:** O(n²) cho kết quả, O(1) bộ nhớ phụ.

### Sau bài này bạn nên biết

- "Tối giản" ⟺ `gcd = 1`: thay việc rút gọn rồi loại trùng bằng một phép lọc.
- Khi cần "mỗi giá trị một lần", hãy tìm **dạng chuẩn duy nhất** của giá trị đó và chỉ sinh dạng chuẩn.
- Thuật toán Euclid là công cụ nền tảng, chỉ vài dòng và chạy O(log).
- Số phân số kết quả liên quan tới hàm phi Euler: với mẫu `b` có đúng φ(b) tử hợp lệ.

### Bài nâng cao gợi ý

- [1979. Find Greatest Common Divisor of Array](#p1979): luyện thuật toán Euclid.
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914): gcd của các tần suất quyết định đáp án.
- [1071. Greatest Common Divisor of Strings](04-xu-ly-chuoi.md#p1071): ý tưởng gcd áp dụng cho chuỗi.
- [204. Count Primes](#p0204): một bài số học nền tảng khác (sàng Eratosthenes).

### Bài liên quan (cùng tag)

- [592. Fraction Addition and Subtraction](#p0592) (Euclidean Algorithm, Greatest Common Divisor, Math, String)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1071. Greatest Common Divisor of Strings](04-xu-ly-chuoi.md#p1071) (Euclidean Algorithm, Greatest Common Divisor, Math, String)
- [1201. Ugly Number III](#p1201) (Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1250. Check If It Is a Good Array](#p1250) (Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1819. Number of Different Subsequences GCDs](#p1819) (Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)

---

## <a id="p1453"></a>1453. Maximum Number of Darts Inside of a Circular Dartboard

**Độ khó:** Khó · **Tag:** Array, Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/) · [Lời giải 4 ngôn ngữ](../../hard/1453-maximum-number-of-darts-inside-of-a-circular-dartboard/)

### Bài toán hỏi gì

Cho các điểm trên mặt phẳng và bán kính `r`. Hãy đặt một hình tròn bán kính `r` ở bất kỳ đâu sao cho nó phủ được **nhiều điểm nhất** (điểm nằm trên đường tròn cũng tính), và trả về số điểm đó.

### Cách nghĩ

- **Khó khăn:** tâm hình tròn có thể nằm ở **vô số** vị trí. Không thể thử hết, ta phải tìm một tập **ứng viên hữu hạn** chắc chắn chứa một lời giải tối ưu.
- **Lập luận "đẩy sát biên":** lấy một hình tròn tối ưu bất kỳ. Trượt nó cho tới khi một điểm đang được phủ chạm vào biên, mà không làm rơi điểm nào. Sau đó xoay hình tròn quanh điểm đó (vẫn giữ điểm trên biên) cho tới khi một điểm thứ hai cũng chạm biên. Trong suốt quá trình không mất điểm nào. Kết luận: **luôn có một hình tròn tối ưu đi qua hai điểm của đề** (trừ khi chỉ phủ được một điểm).
- **Hình học cơ bản:** qua hai điểm cách nhau `d ≤ 2r` có đúng **hai** đường tròn bán kính `r`. Tâm của chúng nằm trên đường trung trực của đoạn nối hai điểm, cách trung điểm một khoảng `h = sqrt(r² − (d/2)²)` về hai phía. Nếu `d > 2r` thì không có đường tròn nào đi qua cả hai.
- Vậy chỉ có O(n²) tâm ứng viên; với mỗi tâm đếm số điểm trong O(n), tổng O(n³). Với n ≤ 100 thì khoảng một triệu phép tính, rất thoải mái.
- **Số thực:** các tâm thường là số vô tỉ, nên một điểm đúng ra nằm **trên** biên có thể bị tính ra khoảng cách lớn hơn `r` một chút. Luôn so sánh với `r + ε` (ví dụ `ε = 1e-7`).
- (Có cách nhanh hơn O(n² log n) bằng quét góc: cố định một điểm trên biên, mỗi điểm khác tạo một cung góc hợp lệ của tâm, rồi quét tìm góc bị phủ nhiều nhất. Đáng học nhưng không cần cho giới hạn này.)

### Kiến thức cần có trước

- Hình học phẳng: khoảng cách Euclid, trung điểm, vector pháp tuyến (vuông góc) của một đoạn thẳng.
- Định lý Pythagore để tính `h`.
- So sánh số thực với sai số `ε`.

### Ý tưởng và sơ đồ

Dựng hai tâm ứng viên từ cặp điểm `P`, `Q`:

```mermaid
flowchart TD
    A["Cặp điểm P, Q<br/>d = |PQ|"] --> B{"0 < d ≤ 2r?"}
    B -- "Không" --> S["Bỏ qua cặp này"]
    B -- "Có" --> M["Trung điểm M = (P + Q) / 2"]
    M --> H["h = sqrt(r² − (d/2)²)"]
    H --> U["Vector đơn vị vuông góc<br/>u = (−dy, dx) / d"]
    U --> C1["Tâm 1 = M + h·u"]
    U --> C2["Tâm 2 = M − h·u"]
    C1 --> CNT["Đếm điểm có khoảng cách ≤ r + ε"]
    C2 --> CNT
    CNT --> BEST["Cập nhật kết quả lớn nhất"]
```

Vì sao chỉ cần xét tâm đi qua hai điểm: lập luận biến đổi một hình tròn tối ưu bất kỳ mà không mất điểm nào.

```mermaid
flowchart LR
    O["Hình tròn tối ưu bất kỳ<br/>phủ k điểm"] --> T["Tịnh tiến tới khi<br/>một điểm P chạm biên"]
    T --> R["Xoay quanh P tới khi<br/>điểm Q chạm biên"]
    R --> F(["Vẫn phủ k điểm<br/>và đi qua P, Q"])
```

### Các bước giải

1. Khởi tạo `best = 1` (luôn phủ được một điểm).
2. Với mỗi cặp điểm `(i, j)`, tính `d`; bỏ qua nếu `d = 0` hoặc `d > 2r`.
3. Tính trung điểm, `h`, vector vuông góc đơn vị, rồi hai tâm ứng viên.
4. Với mỗi tâm, đếm số điểm có khoảng cách tới tâm không vượt quá `r + 1e-7`.
5. Cập nhật `best` và trả về khi đã xét hết các cặp.

### Độ phức tạp

- **Thời gian:** O(n³): O(n²) cặp, mỗi cặp hai tâm, mỗi tâm đếm O(n) điểm.
- **Bộ nhớ:** O(1) ngoài đầu vào.

### Sau bài này bạn nên biết

- Kỹ thuật **rút gọn không gian tìm kiếm liên tục về hữu hạn ứng viên** bằng lập luận "đẩy tới khi chạm ràng buộc". Đây là ý tưởng chung của nhiều bài hình học và tối ưu.
- Công thức hai tâm của đường tròn bán kính cho trước đi qua hai điểm.
- Luôn dùng **sai số ε** khi so sánh số thực; đừng quên trường hợp chỉ có một điểm (kết quả tối thiểu là 1).

### Bài nâng cao gợi ý

- [149. Max Points on a Line](#p0149): đếm nhiều điểm nhất trên một đường thẳng, cũng là "chọn ứng viên từ cặp điểm" nhưng dùng độ dốc.
- [587. Erect the Fence](#p0587): bao lồi, bài hình học kinh điển cần cẩn thận với điểm nằm trên biên.
- [1515. Best Position for a Service Centre](#p1515): tìm vị trí liên tục tối ưu, nhưng phải dùng phương pháp xấp xỉ vì không có tập ứng viên hữu hạn.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)
- [587. Erect the Fence](#p0587) (Array, Geometry, Math)
- [812. Largest Triangle Area](#p0812) (Array, Geometry, Math)
- [883. Projection Area of 3D Shapes](#p0883) (Array, Geometry, Math)

---

## <a id="p1467"></a>1467. Probability of a Two Boxes Having The Same Number of Distinct Balls

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Backtracking, Combinatorics, Probability and Statistics · [Đề bài trên LeetCode](https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/) · [Lời giải 4 ngôn ngữ](../../hard/1467-probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/)

### Bài toán hỏi gì

Có `k` màu, màu `i` có `balls[i]` quả bóng, tổng số bóng là chẵn. Xáo trộn ngẫu nhiên đều tất cả bóng, đưa nửa đầu vào hộp 1 và nửa sau vào hộp 2. Tính xác suất để hai hộp chứa **số màu khác nhau** bằng nhau.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi hoán vị của tối đa 48 quả bóng. Con số 48! là không tưởng.
- **Bước 1, chọn không gian mẫu dễ đếm:** coi mọi quả bóng là **phân biệt được** (đánh số). Khi đó xáo trộn đều tương đương với chọn đều một tập con gồm `total/2` quả cho hộp 1. Có `C(total, total/2)` tập như vậy, tất cả đồng khả năng. Xác suất = số tập "tốt" / tổng số tập.
- **Bước 2, nén thông tin:** điều kiện "tốt" chỉ phụ thuộc vào **số bóng mỗi màu** vào hộp 1, không phụ thuộc quả nào cụ thể. Nếu `x` trong `b` quả màu đó vào hộp 1 thì có `C(b, x)` cách chọn. Màu đó góp vào số màu của hộp 1 khi `x > 0` và của hộp 2 khi `x < b`.
- **Bước 3, quy hoạch động đếm:** duyệt từng màu, trạng thái là (số bóng đã vào hộp 1, hiệu số màu hộp 1 trừ hộp 2). Mỗi màu nhân thêm trọng số nhị thức. Cuối cùng lấy trạng thái (đúng một nửa bóng, hiệu bằng 0).
- So với quay lui thử mọi bộ `(x_1, ..., x_k)` (tối đa 7^8 ≈ 5,7 triệu lá), DP gộp các nhánh có cùng (số bóng, hiệu) nên chỉ còn vài nghìn trạng thái.
- **Bẫy thường gặp:** coi các bóng cùng màu là giống nhau rồi đếm mỗi bộ `(x_i)` một lần. Các bộ đó **không** đồng khả năng; chính trọng số `∏ C(b_i, x_i)` sửa điều này.

### Kiến thức cần có trước

- Tổ hợp `C(n, r)` và quy tắc nhân.
- Xác suất cổ điển: số trường hợp thuận lợi chia tổng số trường hợp đồng khả năng.
- Quy hoạch động đếm số cách, như [62. Unique Paths](10-quy-hoach-dong.md#p0062) hay [70. Climbing Stairs](10-quy-hoach-dong.md#p0070).

### Ý tưởng và sơ đồ

Ví dụ `balls = [2, 1, 1]` (4 quả, mỗi hộp 2 quả, tổng `C(4, 2) = 6` cách). Các bộ `(x_A, x_B, x_C)` hợp lệ có tổng 2:

```mermaid
flowchart TD
    S["balls = [2, 1, 1]<br/>tổng C(4,2) = 6 cách"] --> A["(2,0,0): hộp1 {A}, hộp2 {B,C}<br/>1 màu vs 2 màu, 1 cách"]
    S --> B["(1,1,0): hộp1 {A,B}, hộp2 {A,C}<br/>2 vs 2, C(2,1) = 2 cách"]
    S --> C["(1,0,1): hộp1 {A,C}, hộp2 {A,B}<br/>2 vs 2, 2 cách"]
    S --> D["(0,1,1): hộp1 {B,C}, hộp2 {A}<br/>2 vs 1, 1 cách"]
    B --> OK(["Thuận lợi: 2 + 2 = 4"])
    C --> OK
    OK --> P(["Xác suất = 4 / 6 ≈ 0,667"])
```

Chuyển trạng thái của DP khi xét một màu có `b` quả:

```mermaid
flowchart LR
    ST["dp[c][d]<br/>(c bóng ở hộp 1,<br/>hiệu số màu d)"] -- "chọn x quả vào hộp 1<br/>nhân C(b, x)" --> NX["next[c + x][d + δ]<br/>δ = (x > 0 ? 1 : 0) - (x < b ? 1 : 0)"]
```

### Các bước giải

1. `half = total / 2`; mảng `dp[c][d]` (dịch `d` thêm `k` để chỉ số không âm), `dp[0][0] = 1`.
2. Với mỗi màu có `b` quả, với mọi trạng thái khác 0 và mọi `x = 0..b` sao cho `c + x ≤ half`: cộng `dp[c][d] · C(b, x)` vào `next[c + x][d + (x > 0) - (x < b)]`.
3. Kết quả là `dp[half][0] / C(total, half)`.

### Độ phức tạp

- **Thời gian:** O(k · half · k · max(b)), rất nhỏ với tối đa 8 màu × 6 quả.
- **Bộ nhớ:** O(half · k).

### Sau bài này bạn nên biết

- **Chọn không gian mẫu đồng khả năng** là bước quan trọng nhất của bài xác suất; làm các đối tượng "phân biệt được" thường giúp đếm đúng.
- Khi điều kiện chỉ phụ thuộc vào một **tóm tắt** (ở đây: số bóng mỗi màu và hiệu số màu), hãy đếm theo tóm tắt kèm **trọng số** thay vì liệt kê từng cấu hình.
- Số đếm lớn nhất là `C(48, 24) ≈ 3,2 · 10^13`: vừa trong `long`, và vẫn chính xác trong `double` của JS (dưới 2^53).

### Bài nâng cao gợi ý

- [688. Knight Probability in Chessboard](10-quy-hoach-dong.md#p0688): DP xác suất theo bước đi, cùng tư duy "trạng thái + trọng số".
- [837. New 21 Game](10-quy-hoach-dong.md#p0837): DP xác suất với cửa sổ trượt để tối ưu.
- [808. Soup Servings](10-quy-hoach-dong.md#p0808): DP xác suất trên hai đại lượng giảm dần, kèm nhận xét cắt ngưỡng.

### Bài liên quan (cùng tag)

- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Backtracking, Dynamic Programming, Math)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Combinatorics, Dynamic Programming, Math)
- [1643. Kth Smallest Instructions](10-quy-hoach-dong.md#p1643) (Array, Combinatorics, Dynamic Programming, Math)
- [1735. Count Ways to Make Array With Product](#p1735) (Array, Combinatorics, Dynamic Programming, Math)
- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Array, Backtracking, Dynamic Programming, Math)
- [1863. Sum of All Subset XOR Totals](#p1863) (Array, Backtracking, Combinatorics, Math)

---

## <a id="p1492"></a>1492. The kth Factor of n

**Độ khó:** Trung bình · **Tag:** Math, Number Theory, Prime Factorization · [Đề bài trên LeetCode](https://leetcode.com/problems/the-kth-factor-of-n/) · [Lời giải 4 ngôn ngữ](../../medium/1492-the-kth-factor-of-n/)

### Bài toán hỏi gì

Liệt kê các ước dương của `n` theo thứ tự tăng dần và trả về ước thứ `k` (đếm từ 1); nếu `n` có ít hơn `k` ước thì trả về `-1`.

### Cách nghĩ

- **Ngây thơ:** thử mọi `i` từ 1 đến `n`, đếm ước tới khi đủ `k`. O(n), với giới hạn nhỏ của bài thì vẫn qua, nhưng phần thú vị là làm tốt hơn.
- **Quan sát then chốt:** ước luôn đi theo **cặp** `(i, n / i)`, trong đó một phần tử ≤ √n và phần tử kia ≥ √n. Chỉ cần thử `i` tới √n là biết mọi ước.
- **Nhưng còn thứ tự?** Các ước nhỏ `i` (đọc khi `i` tăng) chính là **nửa đầu** của danh sách đã sắp. Các ước lớn `n / i` tăng khi `i` **giảm**, nên đi ngược `i` từ √n về 1 sẽ cho **nửa sau** đúng thứ tự. Không cần lưu danh sách hay sắp xếp gì cả.
- **Bẫy số chính phương:** nếu `i * i == n` thì `i` và `n / i` là một, chỉ được đếm một lần. Ở lượt đi ngược phải bỏ qua trường hợp này.

### Kiến thức cần có trước

- Phép chia lấy dư và khái niệm ước số.
- Vì sao chỉ cần thử tới √n khi tìm ước (như khi kiểm tra số nguyên tố).

### Ý tưởng và sơ đồ

Với `n = 16`: các cặp ước là (1, 16), (2, 8), (4, 4).

```mermaid
flowchart LR
    subgraph UP["Lượt đi lên: i = 1 .. 4"]
        U1["1"] --> U2["2"] --> U4["4"]
    end
    subgraph DOWN["Lượt đi xuống: n / i"]
        D4["i = 4: bỏ<br/>(4 x 4 = 16)"] --> D2["i = 2: 8"] --> D1["i = 1: 16"]
    end
    U4 --> D4
```

Thứ tự thu được: 1, 2, 4, 8, 16. Ước thứ 3 là 4, ước thứ 5 là 16, ước thứ 6 không có (trả `-1`).

```mermaid
flowchart TD
    S["i = 1"] --> Q{"i * i <= n?"}
    Q -- "Có" --> D{"n % i == 0?"}
    D -- "Có" --> K1["k = k - 1<br/>k == 0 thì trả i"]
    D -- "Không" --> NX["i = i + 1"]
    K1 --> NX --> Q
    Q -- "Không" --> B["Đi ngược i từ căn n về 1"]
    B --> D2{"n % i == 0 và i * i != n?"}
    D2 -- "Có" --> K2["k = k - 1<br/>k == 0 thì trả n / i"]
    D2 -- "Không" --> B
```

### Các bước giải

1. Với `i = 1, 2, ...` khi `i * i <= n`: nếu `i` chia hết `n` thì giảm `k`; nếu `k` về 0, trả về `i`.
2. Giảm `i` về giá trị cuối cùng thỏa `i * i <= n`, rồi đi ngược về 1: nếu `i` chia hết `n` và `i * i != n` thì giảm `k`; nếu `k` về 0, trả về `n / i`.
3. Hết vòng mà chưa đủ `k` ước: trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(√n), mỗi lượt thử tối đa √n giá trị.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **cặp ước** `(i, n / i)` giảm bài toán về ước từ O(n) xuống O(√n).
- Đi ngược một dãy để có thứ tự tăng của các "phần tử đối xứng" là mẹo tránh phải lưu rồi sắp xếp.
- Luôn kiểm tra trường hợp **số chính phương** để không đếm trùng.
- Dùng `i * i <= n` thay cho `i <= sqrt(n)` để tránh sai số số thực (với `n` lớn hơn, chú ý tràn khi nhân).

### Bài nâng cao gợi ý

- [1390. Four Divisors](#p1390): liệt kê ước bằng cặp `(i, n / i)` cho nhiều số.
- [507. Perfect Number](#p0507): tính tổng ước trong O(√n), cùng bẫy số chính phương.
- [204. Count Primes](#p0204): sàng Eratosthenes, bước tiếp theo của số học trên ước.

### Bài liên quan (cùng tag)

- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Math, Number Theory, Prime Factorization)
- [1735. Count Ways to Make Array With Product](#p1735) (Math, Number Theory, Prime Factorization)
- [1952. Three Divisors](#p1952) (Math, Number Theory, Prime Factorization)
- [1998. GCD Sort of an Array](#p1998) (Math, Number Theory, Prime Factorization)
- [204. Count Primes](#p0204) (Math, Number Theory)
- [258. Add Digits](#p0258) (Math, Number Theory)

---

## <a id="p1503"></a>1503. Last Moment Before All Ants Fall Out of a Plank

**Độ khó:** Trung bình · **Tag:** Array, Brainteaser, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/) · [Lời giải 4 ngôn ngữ](../../medium/1503-last-moment-before-all-ants-fall-out-of-a-plank/)

### Bài toán hỏi gì

Trên một tấm ván dài `n` có những con kiến đi sang trái và những con đi sang phải, mỗi giây một đơn vị. Hai con gặp nhau thì cùng quay đầu. Hỏi đến thời điểm nào thì con kiến cuối cùng rơi khỏi ván.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng bước, mỗi lần hai con chạm nhau thì đảo hướng. Phải xử lý cả gặp nhau tại điểm nguyên lẫn giữa hai điểm (nửa giây), rất rối và có thể chậm khi nhiều kiến.
- **Câu hỏi mở khoá:** đề có hỏi *con nào* rơi lúc nào không? Không. Chỉ hỏi *thời điểm cuối cùng có kiến rơi*. Vậy các con kiến coi như **không phân biệt**.
- Nhìn từ xa, hai con kiến gặp nhau rồi cùng quay đầu trông **y hệt** hai con đi xuyên qua nhau và giữ nguyên hướng: vẫn có một con đi trái, một con đi phải, ở đúng những vị trí ấy. Chỉ có "nhãn" là đổi chỗ.
- Khi đã bỏ va chạm, mỗi con đi thẳng tới mép của mình: con ở `p` đi trái cần `p` giây, đi phải cần `n - p` giây. Đáp án là giá trị lớn nhất.
- Đây là mẹo "**đổi góc nhìn để va chạm biến mất**", kiểu bài thuộc nhóm Brainteaser: phần khó nằm ở nhận xét, còn mã chỉ vài dòng.

### Kiến thức cần có trước

- Duyệt mảng và tìm giá trị lớn nhất.
- Tư duy về tính bất biến: điều gì không đổi khi ta "hoán đổi nhãn" các đối tượng giống nhau.

### Ý tưởng và sơ đồ

Hai cách nhìn cùng một va chạm cho ra cùng một tập vị trí theo thời gian:

```mermaid
flowchart LR
    subgraph T["Thực tế"]
        A1["A ở 1 → phải"] --> C1["Gặp nhau ở 2"] --> A2["A quay lại ← trái"]
        B1["B ở 3 ← trái"] --> C1 --> B2["B quay lại → phải"]
    end
    subgraph G["Cách nhìn 'đi xuyên qua'"]
        X1["Kiến ở 1 → phải"] --> X2["tiếp tục → phải"]
        Y1["Kiến ở 3 ← trái"] --> Y2["tiếp tục ← trái"]
    end
    T -. "cùng tập vị trí<br/>tại mọi thời điểm" .- G
```

Ví dụ `n = 4`, `left = [4, 3]`, `right = [0, 1]`: mỗi con có một thời gian riêng, lấy lớn nhất.

```mermaid
flowchart TD
    L1["Đi trái từ 4: cần 4 giây"] --> M{"Lấy max"}
    L2["Đi trái từ 3: cần 3 giây"] --> M
    R1["Đi phải từ 0: cần 4 - 0 = 4 giây"] --> M
    R2["Đi phải từ 1: cần 4 - 1 = 3 giây"] --> M
    M --> ANS(["Đáp án: 4"])
```

### Các bước giải

1. Đặt `last = 0`.
2. Với mỗi con đi trái ở `p`: `last = max(last, p)`.
3. Với mỗi con đi phải ở `p`: `last = max(last, n - p)`.
4. Trả về `last`.

### Độ phức tạp

- **Thời gian:** O(L + R), duyệt mỗi danh sách một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi các đối tượng **giống hệt nhau** và đề chỉ hỏi về tập hợp (không hỏi về từng cá thể), va chạm "đổi hướng" tương đương "đi xuyên qua". Mẹo này xuất hiện ở nhiều bài về robot, xe, hạt.
- Nếu đề hỏi *thứ tự* hoặc *danh tính* (con nào rơi khi nào), mẹo vẫn dùng được, nhưng cần thêm nhận xét: thứ tự tương đối của các con kiến không bao giờ đổi.
- Cẩn thận với danh sách rỗng: khởi tạo `last = 0` thay vì gọi `max` trên danh sách trống.

### Bài nâng cao gợi ý

- [2731. Movement of Robots](https://leetcode.com/problems/movement-of-robots/): cùng mẹo "đi xuyên qua", sau đó cần tổng khoảng cách giữa mọi cặp robot nên phải sắp xếp và dùng tổng tiền tố.
- [853. Car Fleet](07-ngan-xep.md#p0853): xe đuổi kịp nhau thì nhập đoàn; cần xét thứ tự vị trí và thời gian về đích.
- [2211. Count Collisions on a Road](https://leetcode.com/problems/count-collisions-on-a-road/): đếm số va chạm; nhận xét về những xe chắc chắn sẽ dừng lại thay cho mô phỏng.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Simulation)
- [495. Teemo Attacking](12-ma-tran-khoang-mo-phong.md#p0495) (Array, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Simulation)

---

## <a id="p1513"></a>1513. Number of Substrings With Only 1s

**Độ khó:** Trung bình · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-substrings-with-only-1s/) · [Lời giải 4 ngôn ngữ](../../medium/1513-number-of-substrings-with-only-1s/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân, đếm số chuỗi con (tính theo vị trí) chỉ gồm ký tự `'1'`, lấy dư cho `10^9 + 7`.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi chuỗi con và kiểm tra, O(n²) hoặc O(n³). Quá chậm với chuỗi dài `10^5`.
- **Câu hỏi mở khoá: đếm mỗi chuỗi con tại ký tự cuối của nó.** Nếu vị trí hiện tại kết thúc một khối `r` số 1 liên tiếp, thì có đúng `r` chuỗi con toàn số 1 kết thúc tại đây (độ dài 1, 2, ..., r). Gặp `'0'` thì không có chuỗi con nào kết thúc ở đó.
- Vậy chỉ cần theo dõi **độ dài khối 1 hiện tại** và cộng dồn. Mỗi khối dài `L` đóng góp `1 + 2 + ... + L = L(L + 1)/2`, đúng như công thức tổ hợp.
- **Tràn số:** một khối `10^5` số 1 cho khoảng `5 · 10^9` chuỗi con, vượt `int` 32 bit. Hoặc lấy dư mỗi bước, hoặc dùng số 64 bit.

### Kiến thức cần có trước

- Tổng `1 + 2 + ... + L = L(L + 1)/2`.
- Mẫu "đếm theo điểm kết thúc" (như cách đếm cặp trong [1512. Number of Good Pairs](01-mang-va-bang-bam.md#p1512)).
- Phép lấy dư khi kết quả lớn.

### Ý tưởng và sơ đồ

Với `s = "0110111"`:

```mermaid
flowchart LR
    C0["'0'<br/>run = 0<br/>tổng 0"] --> C1["'1'<br/>run = 1<br/>tổng 1"]
    C1 --> C2["'1'<br/>run = 2<br/>tổng 3"]
    C2 --> C3["'0'<br/>run = 0<br/>tổng 3"]
    C3 --> C4["'1'<br/>run = 1<br/>tổng 4"]
    C4 --> C5["'1'<br/>run = 2<br/>tổng 6"]
    C5 --> C6["'1'<br/>run = 3<br/>tổng 9"]
    C6 --> R(["Đáp án 9"])
```

Kiểm tra bằng công thức theo khối: khối dài 2 cho `3`, khối dài 3 cho `6`, tổng `9`.

Logic tại mỗi ký tự:

```mermaid
flowchart TD
    X["Đọc ký tự ch"] --> Q{"ch == '1'?"}
    Q -- "Có" --> U["run = run + 1"]
    Q -- "Không" --> Z["run = 0"]
    U --> ADD["total = (total + run) mod M"]
    Z --> ADD
    ADD --> X
```

### Các bước giải

1. Khởi tạo `run = 0`, `total = 0`.
2. Với mỗi ký tự: nếu là `'1'` thì `run += 1`, ngược lại `run = 0`.
3. Cộng `run` vào `total` và lấy dư.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đếm mảng con thoả điều kiện theo điểm kết thúc**: tại mỗi vị trí, số mảng con hợp lệ kết thúc ở đó thường suy ra được từ trạng thái nhỏ (ở đây là độ dài khối).
- Khối liên tiếp dài `L` có `L(L + 1)/2` đoạn con: công thức gặp lại rất nhiều lần.
- Luôn ước lượng độ lớn đáp án để chọn kiểu dữ liệu và thời điểm lấy dư.

### Bài nâng cao gợi ý

- [1759. Count Number of Homogenous Substrings](04-xu-ly-chuoi.md#p1759): tổng quát từ "toàn số 1" sang "toàn một ký tự bất kỳ".
- [2348. Number of Zero-Filled Subarrays](https://leetcode.com/problems/number-of-zero-filled-subarrays/): cùng mẫu trên mảng số, đếm mảng con toàn số 0.
- [413. Arithmetic Slices](10-quy-hoach-dong.md#p0413): độ dài khối được thay bằng độ dài đoạn cấp số cộng, vẫn cộng dồn theo điểm kết thúc.
- [795. Number of Subarrays with Bounded Maximum](02-hai-con-tro.md#p0795): đếm theo điểm kết thúc với điều kiện phức tạp hơn.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Math, String)
- [168. Excel Sheet Column Title](#p0168) (Math, String)

---

## <a id="p1515"></a>1515. Best Position for a Service Centre

**Độ khó:** Khó · **Tag:** Array, Math, Geometry, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/best-position-for-a-service-centre/) · [Lời giải 4 ngôn ngữ](../../hard/1515-best-position-for-a-service-centre/)

### Bài toán hỏi gì

Cho toạ độ các khách hàng trên mặt phẳng (các toạ độ nằm trong `[0, 100]`). Chọn một điểm thực bất kỳ để đặt trung tâm sao cho tổng khoảng cách Euclid tới mọi khách hàng nhỏ nhất, và trả về tổng nhỏ nhất đó. Đáp án sai lệch không quá `1e-5` được chấp nhận.

### Cách nghĩ

- **Điểm cần tìm là trung vị hình học (geometric median)**, không có công thức đóng. Trọng tâm (trung bình toạ độ) tối ưu tổng **bình phương** khoảng cách, không phải tổng khoảng cách, nên không dùng được.
- **Quét lưới thô?** Lưới bước `0.01` trên `[0, 100]²` đã là `10^8` điểm, mỗi điểm `n` phép tính, và vẫn chưa đủ chính xác. Cần khai thác cấu trúc của hàm.
- **Quan sát then chốt: hàm lồi.** Khoảng cách tới một điểm cố định là hàm lồi theo `(x, y)`; tổng các hàm lồi vẫn lồi. Hàm lồi có **một "thung lũng" duy nhất** (không có cực tiểu địa phương giả), nên các phương pháp tìm kiếm cục bộ đều hội tụ về cực tiểu toàn cục.
- **Từ 2 chiều về 1 chiều:**
  - Cố định `x`, hàm theo `y` lồi, nên **tìm kiếm tam phân** trên `y` cho ra `g(x) = min theo y`.
  - Lấy min theo một biến của hàm lồi đồng thời vẫn cho hàm lồi, nên `g(x)` lồi theo `x`, lại tìm kiếm tam phân trên `x`.
- **Tam phân lồng nhau** đơn giản, không có trường hợp đặc biệt, và tất định. Các cách khác: **thuật toán Weiszfeld** (lặp trung bình có trọng số `1/khoảng cách`, nhanh nhưng phải xử lý khi rơi đúng vào một khách hàng) hoặc **leo đồi với bước giảm dần** (dễ code, nhưng có thể kẹt ở điểm gãy nếu chỉ thử 4 hướng).
- **Vì sao 100 vòng là đủ:** mỗi vòng giữ lại 2/3 đoạn, `100 · (2/3)^100` rất nhỏ so với `1e-9`. Tổng khoảng cách thay đổi tối đa `n` khi điểm dịch một đơn vị, nên sai số giá trị vẫn rất nhỏ.

### Kiến thức cần có trước

- Hàm lồi và tính chất "cực tiểu địa phương là cực tiểu toàn cục".
- Tìm kiếm tam phân trên hàm đơn cốc (unimodal).
- Bài 1 chiều tương ứng: tổng `|x − ai|` nhỏ nhất tại trung vị (xem [462. Minimum Moves to Equal Array Elements II](#p0462)).

### Ý tưởng và sơ đồ

Cấu trúc hai tầng tìm kiếm:

```mermaid
flowchart TD
    O["Tam phân ngoài trên x ∈ [0, 100]"] --> M["Chọn m1, m2 ở 1/3 và 2/3 đoạn"]
    M --> G1["g(m1) = tam phân trong trên y<br/>với x = m1"]
    M --> G2["g(m2) = tam phân trong trên y<br/>với x = m2"]
    G1 --> C{"g(m1) < g(m2)?"}
    G2 --> C
    C -- "Có" --> L["Bỏ phần (m2, hi]"]
    C -- "Không" --> R["Bỏ phần [lo, m1)"]
    L --> O
    R --> O
```

Một bước tam phân trên hàm lồi một biến: so sánh hai điểm giữa rồi loại một phần ba không thể chứa cực tiểu.

```mermaid
flowchart LR
    S["Đoạn [lo, hi]"] --> P["m1 = lo + (hi − lo)/3<br/>m2 = hi − (hi − lo)/3"]
    P --> Q{"f(m1) < f(m2)?"}
    Q -- "Có: cực tiểu không nằm bên phải m2" --> A["hi = m2"]
    Q -- "Không: cực tiểu không nằm bên trái m1" --> B["lo = m1"]
```

Khi `f(m1) = f(m2)` với hàm lồi, có một điểm cực tiểu nằm giữa `m1` và `m2`, nên cả hai cách loại đều an toàn; nhờ vậy thuật toán đúng cả khi hàm có đoạn phẳng (ví dụ các điểm thẳng hàng với số lượng chẵn).

Ví dụ: bốn điểm `(0,1), (1,0), (1,2), (2,1)` đối xứng quanh `(1,1)`, nên đáp án là `4 · 1 = 4`. Hai điểm `(1,1), (3,3)`: mọi điểm trên đoạn nối chúng đều tối ưu, tổng là `2√2 ≈ 2.82843`.

### Các bước giải

1. Viết `total(x, y)`: tổng khoảng cách từ `(x, y)` tới mọi khách hàng.
2. Viết `bestY(x)`: tam phân `y` trong `[0, 100]` 100 vòng, trả về `total` tại giữa đoạn cuối.
3. Tam phân `x` trong `[0, 100]` 100 vòng, so sánh `bestY(m1)` và `bestY(m2)`.
4. Trả về `bestY` tại giữa đoạn cuối.

### Độ phức tạp

- **Thời gian:** O(I² · n) với `I = 100`: khoảng 2 triệu phép tính khoảng cách khi `n = 50`.
- **Bộ nhớ:** O(1) ngoài đầu vào.

### Sau bài này bạn nên biết

- **Lồi là chìa khoá:** khi hàm mục tiêu lồi, tìm kiếm tam phân, leo đồi hay gradient đều tìm được cực tiểu toàn cục.
- **Giảm chiều bằng lồng tìm kiếm:** min theo một biến của hàm lồi đồng thời vẫn lồi, nên tam phân lồng nhau hợp lệ.
- Phân biệt **trung bình** (tối ưu tổng bình phương) và **trung vị** (tối ưu tổng khoảng cách).
- Với bài có sai số cho phép, ước lượng số vòng lặp từ tỉ lệ thu hẹp và hằng số Lipschitz của hàm.
- Weiszfeld hội tụ nhanh hơn nhưng phải cẩn thận khi chia cho khoảng cách bằng 0.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](#p0462): phiên bản 1 chiều với khoảng cách Manhattan, đáp án là trung vị.
- [296. Best Meeting Point](https://leetcode.com/problems/best-meeting-point/): lưới 2 chiều với khoảng cách Manhattan, tách thành hai bài trung vị độc lập.
- [2448. Minimum Cost to Make Array Equal](https://leetcode.com/problems/minimum-cost-to-make-array-equal/): hàm chi phí lồi theo giá trị đích, giải bằng tìm kiếm nhị phân/tam phân.
- [1478. Allocate Mailboxes](10-quy-hoach-dong.md#p1478): đặt nhiều điểm thay vì một, kết hợp trung vị với quy hoạch động.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Array, Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Array, Math, Randomized)
- [384. Shuffle an Array](19-ngau-nhien-va-lay-mau.md#p0384) (Array, Math, Randomized)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)

---

## <a id="p1521"></a>1521. Find a Value of a Mysterious Function Closest to Target

**Độ khó:** Khó · **Tag:** Array, Binary Search, Bit Manipulation, Segment Tree, Sparse Table · [Đề bài trên LeetCode](https://leetcode.com/problems/find-a-value-of-a-mysterious-function-closest-to-target/) · [Lời giải 4 ngôn ngữ](../../hard/1521-find-a-value-of-a-mysterious-function-closest-to-target/)

### Bài toán hỏi gì

"Hàm bí ẩn" thực chất là phép AND bit của một đoạn con liên tiếp khác rỗng. Trong mọi đoạn con, tìm giá trị nhỏ nhất của |AND(đoạn) − target|.

### Cách nghĩ

- **Ngây thơ:** O(n²) đoạn con, tính AND tăng dần theo đầu phải thì mỗi đoạn O(1), tổng O(n²) = 10¹⁰ với n = 10⁵. Không được.
- **Câu hỏi mấu chốt:** cố định đầu phải `r`, khi kéo đầu trái sang trái thì AND thay đổi thế nào? Phép AND chỉ có thể **tắt bit**, không bao giờ bật lại. Mỗi lần giá trị thay đổi là ít nhất một bit bị tắt, nên giá trị chỉ đổi tối đa khoảng 20 lần (giá trị ≤ 10⁶ < 2²⁰), tổng quát là số bit B.
- Vậy tập các giá trị AND của **mọi đoạn kết thúc tại `r`** chỉ có tối đa B + 1 phần tử khác nhau, dù có tới `r + 1` đoạn.
- **Chuyển tiếp:** tập cho `r` = {v AND arr[r] với v thuộc tập cho r − 1} ∪ {arr[r]}. Duy trì tập nhỏ này khi quét, thử từng giá trị với target. Không cần cây phân đoạn hay bảng thưa, dù đó cũng là các hướng giải được (kết hợp tìm kiếm nhị phân).

### Kiến thức cần có trước

- Phép AND bit và tính đơn điệu: thêm phần tử vào phép AND chỉ làm giá trị giảm hoặc giữ nguyên.
- Kỹ thuật "tập trạng thái kết thúc tại i" (giống DP theo đầu mút phải, như [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) với tổng con).
- Tập hợp (`set`, `Set`, `HashSet`).

### Ý tưởng và sơ đồ

Với `arr = [9, 12, 3, 7, 15]`, `target = 5` (9 = 1001, 12 = 1100, 3 = 0011, 7 = 0111, 15 = 1111):

```mermaid
flowchart TD
    R0["r = 0: {9}<br/>|9 - 5| = 4"] --> R1["r = 1: {9&12, 12} = {8, 12}<br/>tốt nhất 3"]
    R1 --> R2["r = 2: {8&3, 12&3, 3} = {0, 3}<br/>|3 - 5| = 2"]
    R2 --> R3["r = 3: {0, 3, 7}<br/>|7 - 5| = 2"]
    R3 --> R4["r = 4: {0, 3, 7, 15}<br/>vẫn 2"]
    R4 --> A(["Đáp án 2"])
```

Vì sao tập luôn nhỏ: với `r` cố định, các giá trị AND khi đầu trái lùi dần tạo thành chuỗi mà mỗi giá trị là tập con bit của giá trị trước.

```mermaid
flowchart LR
    X["arr[r] = 15 (1111)"] --> Y["AND với 7 → 7 (0111)"]
    Y --> Z["AND với 3 → 3 (0011)"]
    Z --> W["AND với 12 → 0 (0000)"]
    W --> V["AND với 9 → 0<br/>(không đổi nữa)"]
```

### Các bước giải

1. `best = |arr[0] − target|`, tập `ends` rỗng.
2. Với mỗi `x` trong `arr`: `ends = {v & x với v trong ends} ∪ {x}`.
3. Với mỗi `v` trong `ends`: `best = min(best, |v − target|)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n·B), với B ≈ 20 cho giá trị ≤ 10⁶ (tối đa 31 bit).
- **Bộ nhớ:** O(B) cho tập giá trị.

### Sau bài này bạn nên biết

- Mẫu **"số giá trị khác nhau của AND/OR/GCD trên các đoạn kết thúc tại i là O(log)"**: dùng được cho AND, OR, GCD vì chúng đơn điệu và mỗi lần đổi mất (hoặc thêm) ít nhất một "đơn vị".
- Khi số trạng thái nhỏ, cứ lưu cả tập trạng thái thay vì cố tìm cấu trúc dữ liệu phức tạp.
- Cách khác: AND trên đoạn đơn điệu theo đầu trái, nên có thể tìm kiếm nhị phân kết hợp bảng thưa (sparse table) hoặc cây phân đoạn để truy vấn AND đoạn trong O(1)/O(log n).

### Bài nâng cao gợi ý

- [898. Bitwise ORs of Subarrays](#p0898): đúng kỹ thuật này nhưng với OR, đếm số giá trị khác nhau.
- [2411. Smallest Subarrays With Maximum Bitwise OR](https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/): theo dõi bit OR theo vị trí, biến thể nâng cao.
- [3171. Find Subarray With Bitwise OR Closest to K](https://leetcode.com/problems/find-subarray-with-bitwise-or-closest-to-k/): phiên bản OR của chính bài này.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Bit Manipulation)
- [287. Find the Duplicate Number](02-hai-con-tro.md#p0287) (Array, Binary Search, Bit Manipulation)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Search, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Search, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Search, Segment Tree)
- [729. My Calendar I](12-ma-tran-khoang-mo-phong.md#p0729) (Array, Binary Search, Segment Tree)

---

## <a id="p1523"></a>1523. Count Odd Numbers in an Interval Range

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/) · [Lời giải 4 ngôn ngữ](../../easy/1523-count-odd-numbers-in-an-interval-range/)

### Bài toán hỏi gì

Cho hai số nguyên không âm `low ≤ high`, đếm có bao nhiêu số lẻ nằm trong đoạn `[low, high]` (tính cả hai đầu).

### Cách nghĩ

- **Ngây thơ:** duyệt từ `low` tới `high` và đếm số lẻ. Với `high` tới 10⁹, vòng lặp tốn cả tỷ bước, quá chậm cho một câu hỏi đơn giản như vậy.
- **Câu hỏi đúng:** thay vì đếm trên đoạn, hãy đếm trên **tiền tố**: trong `0, 1, ..., x` có bao nhiêu số lẻ? Các số lẻ là 1, 3, 5, ..., nên có đúng `(x + 1) // 2` số.
- **Đoạn = hiệu hai tiền tố:** số lẻ trong `[low, high]` = số lẻ trong `[0, high]` − số lẻ trong `[0, low − 1]` = `(high + 1) // 2 − low // 2`.
- Cách nghĩ "đếm trên đoạn = f(phải) − f(trái − 1)" là phiên bản số học của **mảng tổng tiền tố**, dùng lại ở rất nhiều bài.
- Cách khác cũng đúng: số phần tử là `high − low + 1`, một nửa là lẻ, cộng thêm 1 nếu cả hai đầu cùng lẻ. Nhưng công thức tiền tố khó sai hơn vì không phải xét trường hợp.

### Kiến thức cần có trước

- Phép chia lấy phần nguyên (`//` trong Python, `Math.floor` trong JS/TS, `/` trên số nguyên trong C#).
- Ý tưởng tổng tiền tố: đại lượng trên đoạn bằng hiệu hai đại lượng trên tiền tố ([303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303)).

### Ý tưởng và sơ đồ

Với `low = 3`, `high = 7`:

```mermaid
flowchart LR
    H["Số lẻ trong [0, 7]<br/>1, 3, 5, 7 → (7+1)//2 = 4"] --> D["4 - 1 = 3"]
    L["Số lẻ trong [0, 2]<br/>1 → 3//2 = 1"] --> D
    D --> R(["Đáp án 3: 3, 5, 7"])
```

Kiểm tra nhanh công thức `(x + 1) // 2` với vài giá trị:

```mermaid
flowchart TD
    A["x = 0 → 0 (không có số lẻ)"] --> B["x = 1 → 1 (số 1)"]
    B --> C["x = 2 → 1 (số 1)"]
    C --> D["x = 3 → 2 (số 1, 3)"]
```

### Các bước giải

1. Tính `(high + 1) // 2`: số lẻ từ 0 tới `high`.
2. Tính `low // 2`: số lẻ từ 0 tới `low − 1`.
3. Trả về hiệu của hai số trên.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đếm trên đoạn bằng hiệu hai tiền tố** là mẫu tư duy nền tảng, từ bài số học như thế này tới mảng tổng tiền tố, cây Fenwick.
- Chú ý tràn số: trong C#, `high + 1` với `high` gần giới hạn `int` có thể tràn; ép sang `long` trước cho an toàn (ở đây `high ≤ 10⁹` nên vẫn ổn, nhưng nên tập thói quen).
- Phép chia nguyên với số âm khác nhau giữa các ngôn ngữ; bài này chỉ có số không âm nên không gặp vấn đề.

### Bài nâng cao gợi ý

- [172. Factorial Trailing Zeroes](#p0172): đếm thừa số 5 trong n!, cũng là đếm bội số bằng phép chia nguyên thay vì duyệt.
- [1295. Find Numbers with Even Number of Digits](#p1295): bài dễ khác về đếm theo tính chất của số.
- [2180. Count Integers With Even Digit Sum](https://leetcode.com/problems/count-integers-with-even-digit-sum/): đếm số thỏa tính chất trong một khoảng, có thể làm bằng quan sát chu kỳ.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1534"></a>1534. Count Good Triplets

**Độ khó:** Dễ · **Tag:** Array, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/count-good-triplets/) · [Lời giải 4 ngôn ngữ](../../easy/1534-count-good-triplets/)

### Bài toán hỏi gì

Cho một mảng và ba ngưỡng `a`, `b`, `c`. Đếm số bộ chỉ số `i < j < k` sao cho chênh lệch tuyệt đối giữa cặp `(i, j)` không quá `a`, giữa `(j, k)` không quá `b`, và giữa `(i, k)` không quá `c`.

### Cách nghĩ

- **Đọc ràng buộc trước:** mảng có tối đa 100 phần tử, nên số bộ ba chỉ khoảng 160 nghìn. Vét cạn ba vòng lặp là đủ nhanh, không cần cấu trúc dữ liệu phức tạp.
- **Cắt tỉa sớm:** điều kiện của cặp `(i, j)` không phụ thuộc `k`. Nếu cặp này đã hỏng thì không `k` nào cứu được, nên kiểm tra nó **trước** khi vào vòng lặp trong cùng.
- **Khi nào cần nhanh hơn?** Nếu mảng dài tới 10⁵, ta sẽ cố định `j`, rồi đếm số `i` hợp lệ bằng mảng đếm tiền tố theo giá trị. Nhưng ở đây việc đó là thừa; biết khi nào **không** cần tối ưu cũng là một kỹ năng.

### Kiến thức cần có trước

- Vòng lặp lồng nhau với chỉ số tăng dần `i < j < k`.
- Giá trị tuyệt đối và cách đọc ràng buộc để ước lượng số phép tính.

### Ý tưởng và sơ đồ

Luồng kiểm tra cho mỗi bộ:

```mermaid
flowchart TD
    I["Chọn i"] --> J["Chọn j > i"]
    J --> Q1{"|arr[i] - arr[j]| ≤ a?"}
    Q1 -- "Không" --> J
    Q1 -- "Có" --> K["Chọn k > j"]
    K --> Q2{"|arr[j] - arr[k]| ≤ b<br/>và |arr[i] - arr[k]| ≤ c?"}
    Q2 -- "Có" --> C["count += 1"]
    Q2 -- "Không" --> K
    C --> K
```

Ví dụ `arr = [3, 0, 1, 1, 9, 7]`, `a = 7`, `b = 2`, `c = 3`: bốn bộ thỏa mãn là các giá trị `(3, 0, 1)`, `(3, 0, 1)` (hai số 1 khác vị trí), `(3, 1, 1)` và `(0, 1, 1)`. Bộ nào có số 9 hay 7 đều hỏng vì quá xa các số nhỏ.

### Các bước giải

1. Duyệt `i`, rồi `j > i`; nếu `|arr[i] - arr[j]| > a` thì bỏ qua `j` này.
2. Duyệt `k > j`; đếm khi `|arr[j] - arr[k]| ≤ b` và `|arr[i] - arr[k]| ≤ c`.
3. Trả về số đếm.

### Độ phức tạp

- **Thời gian:** O(n³) trong trường hợp xấu nhất, ổn với `n ≤ 100`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Luôn ước lượng số phép tính từ ràng buộc trước khi tìm thuật toán thông minh: n ≤ 100 cho phép O(n³).
- Đặt điều kiện không phụ thuộc biến trong cùng ra ngoài vòng lặp để cắt tỉa.
- Các bài đếm bộ ba với mảng lớn thường cố định **phần tử giữa** rồi đếm hai bên.

### Bài nâng cao gợi ý

- [1395. Count Number of Teams](18-mang-cong-don-va-cay-fenwick.md#p1395): đếm bộ ba tăng hoặc giảm, cố định phần tử giữa để đạt O(n²).
- [15. 3Sum](02-hai-con-tro.md#p0015): tìm bộ ba theo tổng, sắp xếp rồi dùng hai con trỏ.
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](#p1442): đếm bộ ba bằng nhận xét về XOR tiền tố.

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Array, Enumeration)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Array, Enumeration)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Array, Enumeration)
- [1566. Detect Pattern of Length M Repeated K or More Times](03-cua-so-truot.md#p1566) (Array, Enumeration)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Enumeration)
- [1620. Coordinate With Maximum Network Quality](#p1620) (Array, Enumeration)

---

## <a id="p1545"></a>1545. Find Kth Bit in Nth Binary String

**Độ khó:** Trung bình · **Tag:** String, Recursion, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/) · [Lời giải 4 ngôn ngữ](../../medium/1545-find-kth-bit-in-nth-binary-string/)

### Bài toán hỏi gì

Một dãy chuỗi nhị phân bắt đầu bằng `"0"`; mỗi chuỗi sau gồm chuỗi trước, một ký tự `"1"`, rồi chuỗi trước bị **đảo bit** và **viết ngược**. Cho `n` và `k`, trả về ký tự thứ `k` (đếm từ 1) của chuỗi thứ `n`.

### Cách nghĩ

- **Ngây thơ:** dựng hẳn chuỗi thứ `n`. Độ dài là `2ⁿ - 1`; với `n = 20` đã hơn một triệu ký tự. Chạy được, nhưng lãng phí: ta chỉ cần **một** ký tự.
- **Câu hỏi đúng:** vị trí `k` nằm ở phần nào của chuỗi `Sₙ`? Chuỗi có ba phần rõ ràng: nửa trái là `Sₙ₋₁` nguyên vẹn, chính giữa (vị trí `2ⁿ⁻¹`) luôn là `1`, nửa phải là ảnh gương đảo bit của `Sₙ₋₁`.
- Nếu `k` ở nửa phải, ảnh gương cho biết nó ứng với vị trí `2ⁿ - k` của `Sₙ₋₁`, chỉ là bit bị đảo. Vậy bài toán cỡ `n` thu về bài toán cỡ `n - 1` cộng với một cờ "đã đảo bao nhiêu lần".
- Đây là **đệ quy chia đôi** kiểu tìm kiếm nhị phân trên cấu trúc tự đồng dạng: mỗi bước giảm `n` đi 1, nên chỉ mất O(n) bước. Vì mỗi bước chỉ gọi đúng một nhánh, ta viết thành vòng lặp với biến `flip`.

### Kiến thức cần có trước

- Đệ quy và cách khử đệ quy đuôi thành vòng lặp.
- Lũy thừa của 2 bằng phép dịch bit `1 << n`.
- Cấu trúc "phản chiếu" như trong [89. Gray Code](#p0089) (mã Gray xây bằng cách nối danh sách với bản phản chiếu của nó).

### Ý tưởng và sơ đồ

Cấu trúc của `S₃ = "0111001"` (độ dài 7, giữa ở vị trí 4):

```mermaid
flowchart LR
    L["Vị trí 1..3<br/>S₂ = '011'"] --- M["Vị trí 4<br/>'1'"] --- R["Vị trí 5..7<br/>đảo + ngược S₂ = '001'"]
```

Quyết định ở mỗi tầng:

```mermaid
flowchart TD
    A["Tầng n, vị trí k, cờ flip"] --> B{"n = 1?"}
    B -- "Có" --> Z(["'0', đảo nếu flip"])
    B -- "Không" --> C{"So k với mid = 2^(n-1)"}
    C -- "k = mid" --> Y(["'1', đảo nếu flip"])
    C -- "k < mid" --> D["Giữ k, n = n - 1"]
    C -- "k > mid" --> E["k = 2^n - k<br/>flip = not flip<br/>n = n - 1"]
    D --> A
    E --> A
```

Lần theo `n = 4, k = 11`: `mid = 8`, `k > mid` nên `k = 16 - 11 = 5`, `flip = true`, `n = 3`. Tiếp `mid = 4`, `k > mid` nên `k = 8 - 5 = 3`, `flip = false`, `n = 2`. Tiếp `mid = 2`, `k > mid` nên `k = 4 - 3 = 1`, `flip = true`, `n = 1`. Gặp `S₁ = "0"`, đảo một lần thành `"1"`. Đáp án `1`.

### Các bước giải

1. Đặt `flip = false`.
2. Khi `n > 1`: tính `mid = 2^(n-1)`.
   - Nếu `k == mid`, trả về `1` (hoặc `0` nếu `flip`).
   - Nếu `k > mid`, đặt `k = 2^n - k` và đảo `flip`.
   - Giảm `n` đi 1.
3. Khi `n = 1`, trả về `0` (hoặc `1` nếu `flip`).

### Độ phức tạp

- **Thời gian:** O(n), mỗi tầng một phép so sánh.
- **Bộ nhớ:** O(1), không dựng chuỗi.

### Sau bài này bạn nên biết

- Với chuỗi/dãy **tự đồng dạng** (định nghĩa qua chính nó ở cỡ nhỏ hơn), hãy hỏi "vị trí cần tìm thuộc mảnh nào" thay vì dựng toàn bộ.
- Ảnh gương: vị trí `k` trong nửa phải của đoạn độ dài `2ⁿ - 1` ứng với `2ⁿ - k` ở nửa trái.
- Các phép biến đổi (đảo bit) tích lũy được gộp thành một cờ chẵn lẻ, không cần áp dụng thật.

### Bài nâng cao gợi ý

- [779. K-th Symbol in Grammar](#p0779): cùng ý tưởng truy ngược vị trí qua các tầng của một chuỗi sinh đệ quy.
- [89. Gray Code](#p0089): mã Gray dựng theo kiểu phản chiếu, rất giống cấu trúc của bài này.
- [1823. Find the Winner of the Circular Game](#p1823): một bài khác mà công thức đệ quy giúp tránh mô phỏng toàn bộ.

### Bài liên quan (cùng tag)

- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Simulation, String)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Recursion, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Simulation, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Simulation, String)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Recursion, String)

---

## <a id="p1550"></a>1550. Three Consecutive Odds

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/three-consecutive-odds/) · [Lời giải 4 ngôn ngữ](../../easy/1550-three-consecutive-odds/)

### Bài toán hỏi gì

Cho một mảng số nguyên, kiểm tra xem có ba số lẻ nào đứng liền nhau hay không.

### Cách nghĩ

- **Cách trực tiếp:** với mỗi vị trí `i`, kiểm tra ba phần tử `i, i+1, i+2`. Đúng và đã là O(n), nhưng phải cẩn thận biên mảng.
- **Cách gọn hơn:** đổi câu hỏi thành "chuỗi số lẻ liên tiếp hiện tại dài bao nhiêu?". Chỉ cần một bộ đếm: gặp số lẻ thì tăng, gặp số chẵn thì về 0. Bộ đếm chạm 3 là có đáp án.
- Cách đếm "chuỗi chạy" (run length) tổng quát hơn: đổi số 3 thành `k` bất kỳ mà không phải viết lại vòng lặp, và không bao giờ truy cập ngoài mảng.

### Kiến thức cần có trước

- Duyệt mảng một lượt.
- Kiểm tra lẻ bằng `x % 2 != 0` (với số âm, `%` trong JS/C# trả về -1, nên so với 0 thay vì so với 1).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Đọc x"] --> Q{"x lẻ?"}
    Q -- "Có" --> I["run += 1"]
    Q -- "Không" --> Z["run = 0"]
    I --> C{"run = 3?"}
    C -- "Có" --> T(["Trả về true"])
    C -- "Không" --> N["Phần tử tiếp theo"]
    Z --> N
    N --> A
```

Lần theo `[1, 2, 34, 3, 4, 5, 7, 23, 12]`:

```mermaid
flowchart LR
    A["1: run 1"] --> B["2: run 0"] --> C["34: run 0"] --> D["3: run 1"] --> E["4: run 0"] --> F["5: run 1"] --> G["7: run 2"] --> H(["23: run 3 → true"])
```

### Các bước giải

1. `run = 0`.
2. Duyệt mảng: số lẻ thì `run += 1`, số chẵn thì `run = 0`.
3. Nếu `run == 3`, trả về `true`.
4. Hết mảng mà chưa thấy thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n), dừng sớm khi tìm thấy.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **đếm chuỗi chạy**: một biến đếm tăng khi điều kiện đúng, về 0 khi sai, giải mọi câu hỏi "có `k` phần tử liên tiếp thoả điều kiện không" hoặc "chuỗi liên tiếp dài nhất".
- Cẩn thận với phép `%` trên số âm ở các ngôn ngữ khác nhau.

### Bài nâng cao gợi ý

- [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485): cùng mẫu đếm chuỗi chạy, tìm độ dài lớn nhất.
- [1446. Consecutive Characters](04-xu-ly-chuoi.md#p1446): chuỗi ký tự giống nhau liên tiếp dài nhất.
- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): nâng lên cửa sổ trượt khi được phép "sửa" tối đa `k` phần tử.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1551"></a>1551. Minimum Operations to Make Array Equal

**Độ khó:** Trung bình · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-equal/) · [Lời giải 4 ngôn ngữ](../../medium/1551-minimum-operations-to-make-array-equal/)

### Bài toán hỏi gì

Một mảng gồm `n` số lẻ đầu tiên `1, 3, 5, ...`. Mỗi thao tác chuyển một đơn vị từ phần tử này sang phần tử khác. Hỏi cần ít nhất bao nhiêu thao tác để mọi phần tử bằng nhau.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng thao tác, lấy từ phần tử lớn nhất đưa sang nhỏ nhất. Đúng nhưng số thao tác cỡ n², mô phỏng rất chậm và không cần thiết.
- **Bất biến:** mỗi thao tác giữ nguyên **tổng**. Tổng `n` số lẻ đầu tiên là `n²`, nên cuối cùng mọi phần tử phải bằng `n²/n = n`.
- **Đếm trực tiếp:** mỗi thao tác tăng một phần tử nhỏ lên đúng 1 (đồng thời giảm một phần tử lớn đi 1). Vậy số thao tác bằng tổng lượng **thiếu** của các phần tử nhỏ hơn `n`: `(n - 1) + (n - 3) + ...`.
- Tổng này có công thức đóng: với `n` chẵn là `1 + 3 + ... + (n - 1) = (n/2)²`; với `n` lẻ là `2 + 4 + ... + (n - 1) = (n² - 1)/4`. Cả hai đều bằng `⌊n²/4⌋`.

### Kiến thức cần có trước

- Tổng cấp số cộng: tổng `k` số lẻ đầu tiên bằng `k²`.
- Tư duy **bất biến**: tìm đại lượng không đổi qua mỗi thao tác để suy ra trạng thái cuối.

### Ý tưởng và sơ đồ

Với `n = 6`, mảng `[1, 3, 5, 7, 9, 11]`, đích là 6:

```mermaid
flowchart LR
    A["1 thiếu 5"] --- B["3 thiếu 3"] --- C["5 thiếu 1"]
    D["7 thừa 1"] --- E["9 thừa 3"] --- F["11 thừa 5"]
    C --> S(["Tổng thiếu = 5 + 3 + 1 = 9<br/>= ⌊36/4⌋"])
```

Phần thiếu và phần thừa đối xứng nhau qua giữa mảng, nên chỉ cần đếm một nửa.

```mermaid
flowchart TD
    I["Tổng không đổi = n²"] --> T["Giá trị cuối = n"]
    T --> M["Mỗi thao tác bù đúng 1 đơn vị thiếu"]
    M --> R(["Đáp án = tổng phần thiếu = ⌊n²/4⌋"])
```

### Các bước giải

1. Trả về `n * n / 4` lấy phần nguyên.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi thao tác "chuyển đơn vị" giữ nguyên tổng, trạng thái cuối là **trung bình**, và số thao tác tối thiểu là tổng phần lệch về một phía.
- Đừng mô phỏng khi có thể đếm: viết ra vài trường hợp nhỏ, nhận ra cấp số cộng, rút công thức.
- `⌊n²/4⌋` là một hằng đẳng thức hay gặp (số cặp lớn nhất giữa hai nửa); kiểm tra cả trường hợp chẵn và lẻ.

### Bài nâng cao gợi ý

- [462. Minimum Moves to Equal Array Elements II](#p0462): mảng bất kỳ, mỗi bước tăng hoặc giảm một phần tử; đích tối ưu là trung vị.
- [453. Minimum Moves to Equal Array Elements](#p0453): một bài "đổi góc nhìn" khác về thao tác làm mảng bằng nhau.
- [2033. Minimum Operations to Make a Uni-Value Grid](11-tham-lam.md#p2033): kết hợp trung vị và điều kiện chia hết.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1558"></a>1558. Minimum Numbers of Function Calls to Make Target Array

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/) · [Lời giải 4 ngôn ngữ](../../medium/1558-minimum-numbers-of-function-calls-to-make-target-array/)

### Bài toán hỏi gì

Bắt đầu từ một mảng toàn số 0, mỗi thao tác hoặc **cộng 1 vào một phần tử**, hoặc **nhân đôi toàn bộ mảng**. Tìm số thao tác ít nhất để được mảng đích cho trước.

### Cách nghĩ

- **Ngây thơ:** tìm kiếm theo trạng thái (BFS trên các mảng) là bất khả thi vì không gian trạng thái khổng lồ.
- **Nghĩ ngược:** đi từ mảng đích về mảng 0. Phép ngược của "cộng 1" là "trừ 1" (chỉ nên làm khi số lẻ), phép ngược của "nhân đôi" là "chia đôi toàn mảng" (chỉ làm được khi mọi phần tử đều chẵn). Đây là gợi ý rằng ta nên nhìn vào **nhị phân**.
- **Nhìn bằng nhị phân:** dựng một số `x` từ 0 bằng "+1" và "×2" giống như **viết các bit từ trái sang phải**: "×2" là dịch trái một bit, "+1" là bật bit thấp nhất. Vậy riêng một số cần **một lần +1 cho mỗi bit 1**, và **(độ dài nhị phân − 1)** lần nhân đôi.
- **Mấu chốt chia sẻ:** phép "+1" là riêng cho từng phần tử, nhưng phép nhân đôi áp lên **cả mảng**, nên mọi phần tử dùng chung các lần nhân đôi. Số lần nhân đôi cần chỉ là của phần tử có nhiều bit nhất.
- **Vì sao tối ưu:** mỗi bit 1 trong mỗi số bắt buộc cần một lần "+1" riêng, và số rộng nhất bắt buộc cần ngần ấy lần nhân đôi. Cách làm trên đạt đúng hai cận dưới này cùng lúc: ta cứ xen các "+1" vào đúng lúc khi lần lượt nhân đôi.

### Kiến thức cần có trước

- Biểu diễn nhị phân, đếm số bit 1 (popcount) và độ dài nhị phân.
- Ý nghĩa của dịch bit: `x << 1` bằng `2x`.
- Tư duy "đi ngược từ đích" (xem [1342. Number of Steps to Reduce a Number to Zero](#p1342)).

### Ý tưởng và sơ đồ

Với `nums = [4, 2, 5]`: nhị phân là `100`, `10`, `101`. Số bit 1: 1 + 1 + 2 = 4. Độ dài lớn nhất là 3, nên cần 2 lần nhân đôi. Tổng 6.

Dựng mảng theo đúng thứ tự "viết bit từ trái sang":

```mermaid
flowchart TD
    A["[0, 0, 0]"] -- "+1 ở vị trí 0 và 2<br/>(bit cao nhất của 4 và 5)" --> B["[1, 0, 1]"]
    B -- "×2 cả mảng" --> C["[2, 0, 2]"]
    C -- "+1 ở vị trí 1<br/>(bit cao nhất của 2)" --> D["[2, 1, 2]"]
    D -- "×2 cả mảng" --> E["[4, 2, 4]"]
    E -- "+1 ở vị trí 2<br/>(bit thấp của 5)" --> F(["[4, 2, 5]<br/>4 lần +1, 2 lần ×2"])
```

Công thức tổng quát tách thành hai phần độc lập:

```mermaid
flowchart LR
    X["Mỗi phần tử x"] --> P["popcount(x)<br/>số lần +1 riêng"]
    X --> L["bitLength(x)"]
    P --> SUM["Cộng hết popcount"]
    L --> MAX["Lấy max bitLength"]
    SUM --> ANS(["Đáp án = tổng popcount<br/>+ max(maxLen - 1, 0)"])
    MAX --> ANS
```

### Các bước giải

1. Khởi tạo `increments = 0`, `highest = 0`.
2. Với mỗi `x`: cộng số bit 1 của `x` vào `increments`; cập nhật `highest` bằng độ dài nhị phân lớn nhất.
3. Trả về `increments + max(highest − 1, 0)` (mảng toàn 0 cần 0 thao tác).

### Độ phức tạp

- **Thời gian:** O(n log M), với M là giá trị lớn nhất (mỗi số có O(log M) bit).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài có hai phép "+1" và "×2" gần như luôn là bài về **nhị phân**: "+1" là bật bit, "×2" là dịch trái.
- Tách chi phí thành phần **riêng** (cộng dồn theo từng phần tử) và phần **chung** (lấy max), rồi kiểm tra cận dưới để chứng minh tối ưu.
- Bẫy: mảng toàn 0 làm `highest − 1` thành −1; nhớ chặn bằng `max(…, 0)`.

### Bài nâng cao gợi ý

- [991. Broken Calculator](#p0991): cũng "×2" và "−1", giải bằng cách đi ngược từ đích một cách tham lam.
- [1404. Number of Steps to Reduce a Number in Binary Representation to One](04-xu-ly-chuoi.md#p1404): mô phỏng các phép chia đôi và cộng 1 trên chuỗi nhị phân.
- [191. Number of 1 Bits](#p0191): kỹ thuật đếm bit 1, khối xây dựng của bài này.

### Bài liên quan (cùng tag)

- [861. Score After Flipping Matrix](11-tham-lam.md#p0861) (Array, Bit Manipulation, Greedy)
- [1386. Cinema Seat Allocation](11-tham-lam.md#p1386) (Array, Bit Manipulation, Greedy)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Greedy)
- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)

---

## <a id="p1573"></a>1573. Number of Ways to Split a String

**Độ khó:** Trung bình · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-split-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/1573-number-of-ways-to-split-a-string/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân, đếm số cách cắt nó thành **ba phần liên tiếp, không rỗng**, sao cho ba phần có số ký tự `'1'` bằng nhau. Kết quả lấy modulo 1e9 + 7.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp vị trí cắt và đếm số 1 mỗi phần: O(n²) cặp (dùng tổng tiền tố để đếm O(1)). Với n = 1e5 là 1e10 cặp, quá chậm.
- **Quan sát 1:** tổng số 1 phải chia hết cho 3, nếu không đáp án là 0. Khi chia hết, mỗi phần phải có đúng `k = tổng / 3` số 1.
- **Quan sát 2: vị trí cắt bị "kẹp" giữa hai số 1.** Phần đầu phải chứa đúng `k` số 1 đầu tiên. Vết cắt thứ nhất phải nằm **sau** số 1 thứ `k` và **không vượt quá** số 1 thứ `k + 1`. Các vị trí trong khoảng đó đều cho phần đầu đúng `k` số 1. Số lựa chọn bằng khoảng cách giữa hai số 1 ấy.
- **Hai vết cắt độc lập** với nhau: vết thứ hai bị kẹp giữa số 1 thứ `2k` và `2k + 1`. Theo quy tắc nhân, đáp án là tích hai khoảng cách.
- **Trường hợp đặc biệt:** chuỗi toàn số 0. Ràng buộc biến mất, mọi cặp vết cắt đều hợp lệ: chọn 2 trong `n - 1` khe giữa các ký tự, tức `C(n - 1, 2)`.

### Kiến thức cần có trước

- Quy tắc nhân trong tổ hợp, `C(n, 2) = n(n-1)/2`.
- Tư duy chia mảng thành ba phần có tổng bằng nhau ([1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013)).
- Modulo với số nguyên lớn: `(n-1)(n-2)` cỡ 1e10 vẫn chính xác trong số thực 64 bit, nhưng trong C# phải dùng `long`.

### Ý tưởng và sơ đồ

Với `s = "100100010100110"`: các số 1 ở chỉ số `0, 3, 7, 9, 12, 13`, tổng 6, `k = 2`.

```mermaid
flowchart LR
    A["Phần 1: chứa 1 ở 0 và 3"] --> G1["Khe cắt 1: sau chỉ số 3,<br/>trước hoặc tại 7<br/>7 - 3 = 4 lựa chọn"]
    G1 --> B["Phần 2: chứa 1 ở 7 và 9"]
    B --> G2["Khe cắt 2: sau chỉ số 9,<br/>trước hoặc tại 12<br/>12 - 9 = 3 lựa chọn"]
    G2 --> C["Phần 3: chứa 1 ở 12 và 13"]
```

Đáp án `4 · 3 = 12`. Cây quyết định:

```mermaid
flowchart TD
    S["Đếm số 1: total"] --> Z{"total = 0?"}
    Z -- "Có" --> C2(["(n-1)(n-2)/2 mod p"])
    Z -- "Không" --> M{"total chia hết cho 3?"}
    M -- "Không" --> Z0(["0"])
    M -- "Có" --> P(["(pos[k] - pos[k-1]) · (pos[2k] - pos[2k-1]) mod p"])
```

### Các bước giải

1. Ghi lại chỉ số của mọi ký tự `'1'` vào mảng `pos`.
2. Nếu không có số 1, trả về `(n-1)(n-2)/2 mod p`.
3. Nếu số lượng không chia hết cho 3, trả về 0.
4. Với `k = total / 3`, trả về `(pos[k] - pos[k-1]) · (pos[2k] - pos[2k-1]) mod p` (chỉ số từ 0).

### Độ phức tạp

- **Thời gian:** O(n), một lượt quét.
- **Bộ nhớ:** O(n) cho mảng vị trí; có thể giảm về O(1) bằng cách đếm trực tiếp.

### Sau bài này bạn nên biết

- Đổi góc nhìn từ "thử từng vết cắt" sang "**vết cắt được phép nằm ở đâu**": một ràng buộc đếm thường giới hạn vết cắt vào một khoảng, và đáp án là độ dài khoảng.
- Khi các lựa chọn **độc lập**, nhân số lựa chọn với nhau.
- Luôn xét riêng trường hợp suy biến (toàn 0) khi ràng buộc trở nên tầm thường.
- Cạm bẫy: lệch một khi tính khoảng cách; kiểm tra lại trên ví dụ nhỏ như `"10101"` (đáp án 4).

### Bài nâng cao gợi ý

- [1013. Partition Array Into Three Parts With Equal Sum](11-tham-lam.md#p1013): phiên bản kiểm tra tồn tại với tổng bất kỳ.
- [1712. Ways to Split Array Into Three Subarrays](18-mang-cong-don-va-cay-fenwick.md#p1712): đếm cách chia ba với bất đẳng thức, cần tổng tiền tố và hai con trỏ.
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525): chia đôi chuỗi theo số ký tự phân biệt.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Math, String)
- [168. Excel Sheet Column Title](#p0168) (Math, String)

---

## <a id="p1588"></a>1588. Sum of All Odd Length Subarrays

**Độ khó:** Dễ · **Tag:** Array, Math, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-all-odd-length-subarrays/) · [Lời giải 4 ngôn ngữ](../../easy/1588-sum-of-all-odd-length-subarrays/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương, tính tổng của tất cả các mảng con liên tiếp có độ dài lẻ (cộng tổng của từng mảng con lại với nhau).

### Cách nghĩ

- **Ngây thơ:** duyệt mọi điểm đầu, mọi độ dài lẻ, rồi cộng các phần tử: O(n³). Dùng tổng tiền tố để tính tổng một đoạn trong O(1) thì còn O(n²). Với n nhỏ là đủ, nhưng có cách hay hơn.
- **Đổi góc nhìn, đếm đóng góp:** thay vì hỏi "mỗi mảng con có tổng bao nhiêu", hãy hỏi "**phần tử `arr[i]` được cộng bao nhiêu lần**?". Nó được cộng một lần cho mỗi mảng con độ dài lẻ chứa nó.
- **Đếm mảng con chứa `i`:** chọn điểm đầu trong `0..i` (`i + 1` cách) và điểm cuối trong `i..n-1` (`n - i` cách), tổng cộng `(i + 1)(n - i)` mảng con.
- **Lọc độ dài lẻ:** độ dài = (số phần tử bên trái `i`) + (số bên phải) + 1, lẻ khi số bên trái và số bên phải **cùng tính chẵn lẻ**. Đếm ra được đúng `⌈(i + 1)(n - i) / 2⌉` mảng con lẻ: khi tổng là số lẻ, phần dư thuộc về phía "lẻ" (ví dụ mảng con chỉ gồm `[arr[i]]`).
- Kết quả là một vòng lặp O(n), không cần mảng phụ.

### Kiến thức cần có trước

- Mảng con liên tiếp được xác định bởi cặp (điểm đầu, điểm cuối).
- Đếm theo quy tắc nhân và lập luận chẵn lẻ.
- Tổng tiền tố cho cách giải O(n²) trung gian ([303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303)).

### Ý tưởng và sơ đồ

Với `arr = [1, 4, 2, 5, 3]`, `n = 5`:

```mermaid
flowchart TD
    A["i = 0, x = 1: (1)(5) = 5 mảng con<br/>lẻ: 3, đóng góp 3"] --> B["i = 1, x = 4: (2)(4) = 8<br/>lẻ: 4, đóng góp 16"]
    B --> C["i = 2, x = 2: (3)(3) = 9<br/>lẻ: 5, đóng góp 10"]
    C --> D["i = 3, x = 5: (4)(2) = 8<br/>lẻ: 4, đóng góp 20"]
    D --> E["i = 4, x = 3: (5)(1) = 5<br/>lẻ: 3, đóng góp 9"]
    E --> R(["3 + 16 + 10 + 20 + 9 = 58"])
```

Lý do số mảng con lẻ là nửa trên: gọi `L` = số cách chọn điểm đầu, `R` = số cách chọn điểm cuối.

```mermaid
flowchart LR
    S["Mảng con chứa i<br/>= chọn a phần tử bên trái, b bên phải"] --> Q{"a và b cùng<br/>chẵn lẻ?"}
    Q -- "Có" --> O["độ dài a + b + 1 lẻ"]
    Q -- "Không" --> E["độ dài chẵn"]
    O --> K(["Số mảng con lẻ = ⌈L·R / 2⌉"])
```

### Các bước giải

1. `total = 0`.
2. Với mỗi chỉ số `i`, tính `k = (i + 1) * (n - i)`.
3. Cộng `arr[i] * ((k + 1) / 2)` (chia nguyên) vào `total`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **đếm đóng góp (contribution technique)**: tổng trên mọi mảng con = tổng trên mọi phần tử của (giá trị × số mảng con chứa nó thỏa điều kiện).
- Số mảng con chứa chỉ số `i` là `(i + 1)(n - i)`, công thức dùng đi dùng lại.
- Lập luận chẵn lẻ giúp tách "lẻ" và "chẵn" mà không phải liệt kê.
- Trước khi tối ưu, cách O(n²) với tổng tiền tố là một bước đệm tốt để kiểm tra kết quả.

### Bài nâng cao gợi ý

- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907): cũng đếm đóng góp, nhưng phải tìm phạm vi mỗi phần tử là nhỏ nhất bằng ngăn xếp đơn điệu.
- [2104. Sum of Subarray Ranges](https://leetcode.com/problems/sum-of-subarray-ranges/): mở rộng ý trên cho cả max và min.
- [828. Count Unique Characters of All Substrings of a Given String](10-quy-hoach-dong.md#p0828): đếm đóng góp của từng ký tự trên mọi chuỗi con.
- [1524. Number of Sub-arrays With Odd Sum](18-mang-cong-don-va-cay-fenwick.md#p1524): lập luận chẵn lẻ kết hợp tổng tiền tố.

### Bài liên quan (cùng tag)

- [497. Random Point in Non-overlapping Rectangles](19-ngau-nhien-va-lay-mau.md#p0497) (Array, Math, Prefix Sum)
- [523. Continuous Subarray Sum](18-mang-cong-don-va-cay-fenwick.md#p0523) (Array, Math, Prefix Sum)
- [528. Random Pick with Weight](19-ngau-nhien-va-lay-mau.md#p0528) (Array, Math, Prefix Sum)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Math, Prefix Sum)
- [1248. Count Number of Nice Subarrays](03-cua-so-truot.md#p1248) (Array, Math, Prefix Sum)
- [1352. Product of the Last K Numbers](15-thiet-ke-cau-truc-du-lieu.md#p1352) (Array, Math, Prefix Sum)

---

## <a id="p1599"></a>1599. Maximum Profit of Operating a Centennial Wheel

**Độ khó:** Trung bình · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/) · [Lời giải 4 ngôn ngữ](../../medium/1599-maximum-profit-of-operating-a-centennial-wheel/)

### Bài toán hỏi gì

Một vòng đu quay chở tối đa 4 người mỗi lượt quay. Mỗi lượt quay tốn một khoản chi phí cố định, mỗi người lên khoang trả một khoản phí. Khách đến theo danh sách, mỗi phần tử là số người đến ngay trước một lượt quay. Hỏi nên dừng sau **ít lượt quay nhất** là bao nhiêu để lợi nhuận đạt **cao nhất**; nếu không có thời điểm nào lợi nhuận dương thì trả về -1.

### Cách nghĩ

- **Đặt lại câu hỏi:** dừng sau `k` lượt thì lợi nhuận đúng bằng tổng lãi của `k` lượt đầu. Vậy ta cần tìm **vị trí sớm nhất mà tổng tiền tố đạt cực đại**, nhưng các "phần tử" của dãy lãi lại phụ thuộc vào hàng đợi khách. Không có công thức đóng gọn gàng, nên **mô phỏng** là con đường tự nhiên.
- **Mô phỏng thế nào:** mỗi lượt: cộng khách mới (nếu danh sách còn), cho `min(4, waiting)` người lên, cộng `board · boardingCost - runningCost` vào lợi nhuận. Tiếp tục chừng nào còn khách mới **hoặc** còn người đang chờ.
- **Ghi nhận đáp án:** mỗi khi lợi nhuận **vượt hẳn** mức tốt nhất, ghi lại số lượt. Dùng `>` (chứ không phải `>=`) để giữ số lượt **sớm nhất** khi hòa. Khởi tạo mức tốt nhất bằng 0 và đáp án -1: nếu không bao giờ vượt 0 thì tự động trả về -1.
- **Có bỏ sót trường hợp nào không?** Sau khi hết khách, mỗi lượt đầy 4 người có cùng mức lãi; nếu lãi đó dương thì càng quay càng tốt cho tới khi hết người, nên phải mô phỏng tới cùng. Điều kiện vòng lặp "còn khách hoặc còn người chờ" lo việc này.

### Kiến thức cần có trước

- Mô phỏng từng bước với vài biến trạng thái.
- Ý tưởng theo dõi cực đại của tổng tiền tố (giống tìm thời điểm tốt nhất trong [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121)).

### Ý tưởng và sơ đồ

Một lượt quay:

```mermaid
flowchart TD
    S["Lượt i"] --> A{"i < số phần tử?"}
    A -- "Có" --> ADD["waiting += customers[i]"]
    A -- "Không" --> B
    ADD --> B["board = min(4, waiting)<br/>waiting -= board"]
    B --> C["profit += board · boardingCost - runningCost"]
    C --> D{"profit > best?"}
    D -- "Có" --> REC["best = profit, ans = i + 1"]
    D -- "Không" --> N["Lượt tiếp, nếu còn khách hoặc còn người chờ"]
    REC --> N
```

Dò với `customers = [8, 3]`, phí lên khoang 5, chi phí quay 6:

```mermaid
flowchart LR
    R1["Lượt 1: chờ 8, lên 4<br/>lãi 14, tổng 14"] --> R2["Lượt 2: chờ 4 + 3 = 7, lên 4<br/>tổng 28"]
    R2 --> R3["Lượt 3: chờ 3, lên 3<br/>lãi 9, tổng 37"]
    R3 --> A(["Tốt nhất 37 tại lượt 3"])
```

### Các bước giải

1. `waiting = profit = 0`, `best = 0`, `ans = -1`, `i = 0`.
2. Trong khi `i < len(customers)` hoặc `waiting > 0`:
   - nếu `i < len(customers)`, cộng `customers[i]` vào `waiting`;
   - cho `board = min(4, waiting)` người lên, trừ khỏi `waiting`;
   - cộng `board · boardingCost - runningCost` vào `profit`, tăng `i`;
   - nếu `profit > best`, gán `best = profit`, `ans = i`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n + S / 4) với S là tổng số khách: mỗi lượt quay chở ít nhất một người hoặc ứng với một phần tử của danh sách.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Dừng ở thời điểm nào là tốt nhất" thường quy về **cực đại của tổng tiền tố**; ghi nhận bằng so sánh nghiêm ngặt để lấy thời điểm sớm nhất.
- Khởi tạo mức tốt nhất bằng ngưỡng của đề (ở đây là 0) giúp gộp luôn trường hợp "không có đáp án".
- Điều kiện dừng mô phỏng phải bao cả hai nguồn công việc: dữ liệu đầu vào còn lại **và** hàng đợi còn tồn.
- Trong C#, dùng `long` cho lợi nhuận để an toàn khi số khách lớn.

### Bài nâng cao gợi ý

- [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): theo dõi giá trị tốt nhất khi đi dọc một dãy, cùng tinh thần cực đại tiền tố.
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tổng lớn nhất của mảng con, nâng cấp từ "tiền tố" lên "đoạn bất kỳ".
- [1701. Average Waiting Time](11-tham-lam.md#p1701): một bài mô phỏng hàng đợi khách khác.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Simulation)
- [495. Teemo Attacking](12-ma-tran-khoang-mo-phong.md#p0495) (Array, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Simulation)

---

## <a id="p1608"></a>1608. Special Array With X Elements Greater Than or Equal X

**Độ khó:** Dễ · **Tag:** Array, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/) · [Lời giải 4 ngôn ngữ](../../easy/1608-special-array-with-x-elements-greater-than-or-equal-x/)

### Bài toán hỏi gì

Cho một mảng số nguyên không âm. Tìm số `x` sao cho có **đúng** `x` phần tử của mảng lớn hơn hoặc bằng `x`; nếu không có thì trả về -1. Có thể chứng minh nếu `x` tồn tại thì nó là duy nhất.

### Cách nghĩ

- **Ngây thơ:** thử từng `x` từ 0 tới giá trị lớn nhất trong mảng, mỗi lần đếm lại cả mảng. Giá trị có thể tới hàng nghìn nên tốn O(max · n).
- **Thu hẹp miền tìm kiếm:** số phần tử `≥ x` không thể vượt quá `n` (độ dài mảng), nên `x` chỉ có thể nằm trong `0..n`. Hơn nữa, mọi giá trị lớn hơn `n` đều "≥ x" với mọi `x` hợp lệ, nên có thể **gộp chúng vào ô `n`**.
- **Đếm thay vì sắp xếp:** nhờ giá trị đã bị chặn bởi `n`, ta dùng **sắp xếp đếm (counting)**: `count[v]` là số phần tử bằng `v` (với `v = n` gồm cả các giá trị lớn hơn).
- **Tổng hậu tố:** khi cho `x` đi từ `n` xuống 0, số phần tử `≥ x` chính là `count[n] + count[n-1] + ... + count[x]`, tính dồn được trong O(1) mỗi bước.
- **Vì sao duy nhất?** Khi `x` giảm, số phần tử `≥ x` chỉ tăng hoặc giữ nguyên, còn `x` giảm thật sự. Hai đại lượng đi ngược chiều nên gặp nhau nhiều nhất một lần. Cùng nhận xét này cũng cho phép **tìm kiếm nhị phân** trên `x` sau khi sắp xếp.

### Kiến thức cần có trước

- Sắp xếp đếm (counting sort) với miền giá trị nhỏ.
- Tổng tiền tố / hậu tố.
- Tính đơn điệu để lập luận về tính duy nhất và tìm kiếm nhị phân ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)).

### Ý tưởng và sơ đồ

Ví dụ `nums = [0, 4, 3, 0, 4]`, `n = 5`. Các ô đếm: `count[0] = 2`, `count[3] = 1`, `count[4] = 2`.

```mermaid
flowchart LR
    X5["x = 5<br/>≥x: 0"] --> X4["x = 4<br/>≥x: 0 + 2 = 2"]
    X4 --> X3["x = 3<br/>≥x: 2 + 1 = 3"]
    X3 --> R(["3 = 3<br/>trả về 3"])
```

Vì sao hai đường "số phần tử ≥ x" và "x" chỉ cắt nhau tối đa một lần:

```mermaid
flowchart TD
    A["x giảm dần: n, n-1, ..., 0"] --> B["atLeast(x) không giảm"]
    A --> C["x giảm đúng 1 mỗi bước"]
    B --> D{"atLeast(x) == x?"}
    C --> D
    D -- "Lần đầu bằng" --> E(["Đó là đáp án duy nhất"])
    D -- "Đã vượt qua mà chưa bằng" --> F(["Không bao giờ bằng nữa → -1"])
```

### Các bước giải

1. Tạo mảng `count` kích thước `n + 1`; với mỗi `v`, tăng `count[min(v, n)]`.
2. Cho `x` chạy từ `n` xuống 0, cộng dồn `atLeast += count[x]`.
3. Nếu `atLeast == x`, trả về `x`.
4. Hết vòng lặp mà không gặp, trả về -1.

### Độ phức tạp

- **Thời gian:** O(n), một lượt đếm và một lượt duyệt `x`.
- **Bộ nhớ:** O(n) cho mảng đếm.

### Sau bài này bạn nên biết

- **Chặn miền đáp án** trước khi tìm: ở đây `x ≤ n`, nhờ đó giá trị lớn có thể gộp lại và sắp xếp đếm trở nên khả thi.
- **Tính đơn điệu** vừa chứng minh được tính duy nhất, vừa mở đường cho tìm kiếm nhị phân trên đáp án.
- `x = 0` không bao giờ là đáp án với mảng không rỗng: mọi phần tử đều ≥ 0, nên có `n ≥ 1` phần tử ≥ 0. Vòng lặp xét tới 0 cũng vô hại, chỉ cần nhớ trả về -1 khi không gặp.

### Bài nâng cao gợi ý

- [274. H-Index](01-mang-va-bang-bam.md#p0274): gần như cùng bài (tìm `h` lớn nhất có ít nhất `h` bài báo được trích dẫn ≥ `h` lần), giải bằng cùng kỹ thuật đếm.
- [275. H-Index II](08-tim-kiem-nhi-phan.md#p0275): mảng đã sắp xếp, yêu cầu O(log n) bằng tìm kiếm nhị phân.
- [875. Koko Eating Bananas](08-tim-kiem-nhi-phan.md#p0875): tìm kiếm nhị phân trên miền đáp án nhờ tính đơn điệu.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting)
- [354. Russian Doll Envelopes](10-quy-hoach-dong.md#p0354) (Array, Binary Search, Sorting)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Sorting)
- [436. Find Right Interval](08-tim-kiem-nhi-phan.md#p0436) (Array, Binary Search, Sorting)

---

## <a id="p1610"></a>1610. Maximum Number of Visible Points

**Độ khó:** Khó · **Tag:** Array, Math, Geometry, Sliding Window, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-number-of-visible-points/) · [Lời giải 4 ngôn ngữ](../../hard/1610-maximum-number-of-visible-points/)

### Bài toán hỏi gì

Một người đứng cố định tại một điểm và có thể xoay người tùy ý; tầm nhìn của họ là một hình quạt có góc mở cho trước (tính bằng độ, kể cả hai cạnh). Cho danh sách các điểm trên mặt phẳng, hỏi nhiều nhất bao nhiêu điểm có thể nhìn thấy cùng lúc. Điểm trùng với vị trí người đứng luôn được thấy, và các điểm không che khuất nhau.

### Cách nghĩ

- **Ngây thơ:** thử mọi hướng nhìn. Nhưng hướng nhìn là số thực, có vô số. Quan sát nhỏ: luôn có một hướng tối ưu mà **cạnh trái của hình quạt trùng với một điểm**, nên chỉ cần thử n hướng, mỗi hướng đếm lại mọi điểm: O(n²). Với n tới 10⁵ vẫn quá chậm.
- **Bỏ đi thông tin thừa:** khoảng cách tới người đứng không ảnh hưởng gì, vì các điểm không che nhau. Chỉ còn **hướng** của mỗi điểm, tức **góc cực** `atan2(dy, dx)`. Bài toán hình học 2D biến thành bài toán **một chiều trên vòng tròn**: "nhiều nhất bao nhiêu góc nằm trong một cung dài `angle`?".
- **Một chiều + sắp xếp ⇒ cửa sổ trượt:** sau khi sắp xếp các góc, một cung chính là một đoạn liên tiếp trong mảng. Hai con trỏ `left`, `right`: mở rộng `right`, co `left` khi `góc[right] - góc[left] > angle`.
- **Vòng tròn bị "cắt" ở ±180°:** cung có thể vắt qua chỗ nối (ví dụ chứa cả 179° và -179°). Mẹo kinh điển: **nhân đôi mảng**, nối thêm mỗi góc cộng 360°. Khi đó mọi cung đều là một đoạn liên tiếp trong mảng dài 2n.
- **Hai cái bẫy:** điểm trùng vị trí người đứng không có góc xác định, phải đếm riêng; và sai số dấu phẩy động khiến hai điểm thẳng hàng có thể lệch nhau 1e-14 độ, nên so sánh với một sai số nhỏ `eps`.

### Kiến thức cần có trước

- Hàm `atan2(y, x)` trả về góc trong khoảng (-π, π] và cách đổi radian sang độ.
- Sắp xếp và kỹ thuật cửa sổ trượt / hai con trỏ ([3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003)).
- Kỹ thuật nhân đôi mảng cho dữ liệu vòng (như trong mảng vòng tròn).

### Ý tưởng và sơ đồ

Từ hình học tới cửa sổ trượt:

```mermaid
flowchart LR
    P["Các điểm (x, y)"] --> S{"Trùng vị trí<br/>người đứng?"}
    S -- "Có" --> C["same += 1"]
    S -- "Không" --> A["góc = atan2(dy, dx)<br/>đổi sang độ"]
    A --> O["Sắp xếp các góc"]
    O --> D["Nối thêm góc + 360"]
    D --> W["Cửa sổ trượt<br/>độ rộng ≤ angle"]
    W --> R(["same + cửa sổ lớn nhất"])
    C --> R
```

Ví dụ hai điểm có góc `-174.3°` và `174.3°`, `angle = 12`. Trong mảng đã sắp xếp chúng cách nhau 348.6°, nhưng trên vòng tròn chỉ cách 11.4°. Sau khi nhân đôi:

```mermaid
flowchart LR
    A0["-174.3"] --> A1["174.3"] --> A2["185.7<br/>(= -174.3 + 360)"] --> A3["534.3"]
    W["Cửa sổ [174.3, 185.7]<br/>rộng 11.4 ≤ 12 → 2 điểm"]
    A1 -.-> W
    A2 -.-> W
```

Vì `angle < 360`, một cửa sổ không bao giờ chứa cả một góc lẫn bản sao +360 của chính nó, nên không đếm trùng.

### Các bước giải

1. Duyệt các điểm: điểm trùng vị trí thì tăng `same`, còn lại tính góc cực theo độ.
2. Sắp xếp danh sách góc, rồi nối thêm từng góc cộng 360.
3. Cho `right` chạy qua mảng; trong khi `góc[right] - góc[left] > angle + eps` thì tăng `left`; cập nhật `best = max(best, right - left + 1)`.
4. Trả về `same + best`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; cửa sổ trượt chỉ O(n) vì mỗi con trỏ đi tối đa 2n bước.
- **Bộ nhớ:** O(n) cho mảng góc.

### Sau bài này bạn nên biết

- **Đổi hệ tọa độ** để giảm chiều: hình học 2D với gốc cố định thường quy về góc cực, tức bài toán một chiều.
- **Dữ liệu vòng ⇒ nhân đôi mảng** (hoặc dùng chỉ số modulo) để mọi đoạn vắt qua điểm nối trở thành đoạn liên tiếp.
- So sánh số thực luôn cần **sai số eps**; và luôn tách riêng các trường hợp suy biến (điểm trùng gốc, góc 0, góc 360).

### Bài nâng cao gợi ý

- [149. Max Points on a Line](#p0149): cũng xét hướng giữa các điểm, nhưng phải tránh số thực bằng cách biểu diễn hệ số góc dạng phân số tối giản.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): mẫu cửa sổ trượt cơ bản, nền tảng cho phần đếm trong bài này.
- [1838. Frequency of the Most Frequent Element](03-cua-so-truot.md#p1838): sắp xếp rồi cửa sổ trượt với điều kiện ràng buộc trên khoảng giá trị.

### Bài liên quan (cùng tag)

- [939. Minimum Area Rectangle](#p0939) (Array, Geometry, Math, Sorting)
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973) (Array, Geometry, Math, Sorting)
- [1030. Matrix Cells in Distance Order](12-ma-tran-khoang-mo-phong.md#p1030) (Array, Geometry, Math, Sorting)
- [1040. Moving Stones Until Consecutive II](03-cua-so-truot.md#p1040) (Array, Math, Sliding Window, Sorting)
- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220) (Array, Sliding Window, Sorting)

---

## <a id="p1611"></a>1611. Minimum One Bit Operations to Make Integers Zero

**Độ khó:** Khó · **Tag:** Math, Dynamic Programming, Bit Manipulation, Recursion, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/) · [Lời giải 4 ngôn ngữ](../../hard/1611-minimum-one-bit-operations-to-make-integers-zero/)

### Bài toán hỏi gì

Cho số nguyên không âm `n`. Mỗi bước được phép: đảo bit thấp nhất, hoặc đảo bit `i` khi bit `i - 1` bằng 1 và mọi bit thấp hơn `i - 1` đều bằng 0. Hỏi cần ít bước nhất bao nhiêu để đưa `n` về 0.

### Cách nghĩ

- **Ngây thơ:** BFS trên các số, mỗi số có tối đa hai láng giềng. Đúng nhưng không gian trạng thái tới 2^30, không khả thi.
- **Nhìn kỹ bước đi:** từ một số khác 0, phép 1 luôn làm được; phép 2 chỉ làm được ở **đúng một vị trí**: bit ngay trên bit 1 thấp nhất. Mỗi phép lại tự đảo ngược được (làm lại là về chỗ cũ). Vậy mỗi số có đúng hai láng giềng (riêng 0 chỉ có một): các số xếp thành **một con đường dài**, không có ngã rẽ. Số bước ít nhất chính là khoảng cách trên con đường đó.
- **Con đường đó là gì?** Viết vài số đầu đi từ 0: 0, 1, 3, 2, 6, 7, 5, 4, ... Đây chính là **mã Gray phản xạ**: hai số liên tiếp khác nhau đúng một bit, xen kẽ giữa đảo bit thấp nhất (phép 1) và đảo bit ngay trên bit 1 thấp nhất (phép 2).
- **Kết luận:** đáp án là **vị trí của `n` trong dãy mã Gray**. Vì mã Gray của `k` là `k ^ (k >> 1)`, phép ngược là `k = n ^ (n >> 1) ^ (n >> 2) ^ ...`.
- **Góc nhìn đệ quy (tương đương):** xóa một bit đơn `2^k` cần `2^(k+1) - 1` bước; với bit cao nhất `2^k` của `n`, có `f(n) = (2^(k+1) - 1) - f(n ^ 2^k)`. Khai triển công thức này cũng ra phép XOR liên tiếp ở trên.

### Kiến thức cần có trước

- Các phép toán bit: XOR, dịch phải, bit thấp nhất.
- Mã Gray và cách sinh nó ([89. Gray Code](#p0089)).
- Tư duy coi trạng thái là đỉnh, phép biến đổi là cạnh của đồ thị.

### Ý tưởng và sơ đồ

Con đường các số 3 bit, mỗi mũi tên là một bước hợp lệ (chỉ số trong dãy ghi trong ngoặc):

```mermaid
flowchart LR
    A["000 (0)"] -- "phép 1" --> B["001 (1)"]
    B -- "phép 2" --> C["011 (2)"]
    C -- "phép 1" --> D["010 (3)"]
    D -- "phép 2" --> E["110 (4)"]
    E -- "phép 1" --> F["111 (5)"]
    F -- "phép 2" --> G["101 (6)"]
    G -- "phép 1" --> H["100 (7)"]
```

Với `n = 6 = 110`, số 110 đứng ở vị trí 4 nên cần 4 bước. Tính bằng XOR tiền tố từ bit cao xuống: bit kết quả thứ `j` là XOR của các bit của `n` từ vị trí `j` trở lên.

```mermaid
flowchart TD
    S["n = 110, ans = 000"] --> A1["ans ^= 110 → 110<br/>n >>= 1 → 011"]
    A1 --> A2["ans ^= 011 → 101<br/>n >>= 1 → 001"]
    A2 --> A3["ans ^= 001 → 100<br/>n >>= 1 → 000"]
    A3 --> R(["ans = 100 = 4"])
```

### Các bước giải

1. Đặt `ans = 0`.
2. Trong khi `n > 0`: `ans ^= n`, rồi `n >>= 1`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(log n), mỗi vòng xử lý một bit.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi mỗi trạng thái chỉ có **hai láng giềng** và phép đi tự đảo ngược được, không gian trạng thái là một con đường; hãy tìm **công thức vị trí** thay vì BFS.
- Liệt kê tay vài trạng thái đầu tiên để **nhận ra dãy quen thuộc** (ở đây là mã Gray) là kỹ năng rất đáng giá.
- Hai công thức cần thuộc: Gray `g = k ^ (k >> 1)` và Gray ngược `k = g ^ (g >> 1) ^ (g >> 2) ^ ...`.
- Với `n` tới 10^9, đáp án dưới 2^31 nên vẫn vừa số nguyên 32 bit.

### Bài nâng cao gợi ý

- [89. Gray Code](#p0089): sinh toàn bộ dãy mã Gray `n` bit.
- [1238. Circular Permutation in Binary Representation](#p1238): dãy Gray bắt đầu từ một số cho trước, dùng `start ^ g`.
- [1720. Decode XORed Array](#p1720): một bài nhập môn về khôi phục dữ liệu bằng XOR.
- [1404. Number of Steps to Reduce a Number in Binary Representation to One](04-xu-ly-chuoi.md#p1404): đếm số bước biến đổi trên biểu diễn nhị phân.

### Bài liên quan (cùng tag)

- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math, Memoization, Recursion)
- [464. Can I Win](10-quy-hoach-dong.md#p0464) (Bit Manipulation, Dynamic Programming, Math, Memoization)
- [509. Fibonacci Number](#p0509) (Dynamic Programming, Math, Memoization, Recursion)
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070) (Dynamic Programming, Math, Memoization)
- [231. Power of Two](#p0231) (Bit Manipulation, Math, Recursion)
- [233. Number of Digit One](#p0233) (Dynamic Programming, Math, Recursion)

---

## <a id="p1620"></a>1620. Coordinate With Maximum Network Quality

**Độ khó:** Trung bình · **Tag:** Array, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/coordinate-with-maximum-network-quality/) · [Lời giải 4 ngôn ngữ](../../medium/1620-coordinate-with-maximum-network-quality/)

### Bài toán hỏi gì

Có một số trạm phát sóng, mỗi trạm đặt tại một điểm nguyên và có cường độ gốc. Một điểm nhận được từ mỗi trạm nằm trong bán kính cho trước một lượng tín hiệu bằng cường độ chia cho (1 + khoảng cách Euclid), làm tròn xuống; chất lượng của điểm là tổng các lượng đó. Tìm điểm nguyên có chất lượng cao nhất, nếu hòa thì lấy điểm có x nhỏ nhất, rồi y nhỏ nhất.

### Cách nghĩ

- **Đọc ràng buộc trước khi nghĩ thuật toán:** tọa độ chỉ từ 0 đến 50, số trạm tối đa 50. Lưới chỉ có 51 × 51 = 2601 điểm; tính chất lượng mỗi điểm mất 50 phép tính. Tổng cộng khoảng 130 nghìn bước, quá nhỏ. Đây là tín hiệu rõ ràng: **vét cạn** là lời giải đúng đắn, không cần mẹo hình học nào.
- **Có cần xét điểm ngoài vùng 0..50 không?** Không. Nếu một điểm có x lớn hơn mọi trạm, kéo nó về x lớn nhất của các trạm chỉ làm khoảng cách tới từng trạm ngắn lại, tức tín hiệu không giảm. Tương tự với tọa độ âm. Nên chỉ cần quét hình chữ nhật từ gốc tới (maxX, maxY).
- **Xử lý luật hòa không tốn công:** quét x tăng dần, trong mỗi x quét y tăng dần, và chỉ thay đáp án khi chất lượng **lớn hơn hẳn**. Điểm đầu tiên đạt mức cao nhất chính là điểm nhỏ nhất theo thứ tự từ điển.
- **Cẩn thận với số thực:** điều kiện "nằm trong bán kính" nên so bình phương khoảng cách với bình phương bán kính (toàn số nguyên), chỉ dùng căn bậc hai khi tính lượng tín hiệu.
- **Trường hợp không điểm nào có sóng:** khởi tạo đáp án là `[0, 0]` với chất lượng 0; nếu không có gì vượt 0 thì giữ nguyên.

### Kiến thức cần có trước

- Vòng lặp lồng nhau và vét cạn có kiểm soát.
- Khoảng cách Euclid, so sánh bình phương để tránh sai số số thực.
- Thứ tự từ điển trên cặp số.

### Ý tưởng và sơ đồ

Luồng xử lý cho mỗi điểm lưới:

```mermaid
flowchart TD
    P["Điểm (x, y), q = 0"] --> T["Lấy trạm (tx, ty, tq)"]
    T --> D{"d² = (tx - x)² + (ty - y)²<br/>d² ≤ r²?"}
    D -- "Có" --> ADD["q += floor(tq / (1 + √d²))"]
    D -- "Không" --> NX["Trạm tiếp theo"]
    ADD --> NX
    NX --> T
    NX -- "Hết trạm" --> C{"q > bestQ?"}
    C -- "Có" --> U["best = (x, y), bestQ = q"]
    C -- "Không" --> K["Giữ nguyên đáp án"]
```

Dò với ví dụ ba trạm `(1,2,5)`, `(2,1,7)`, `(3,1,9)`, bán kính 2, tại điểm `(2,1)`:

```mermaid
flowchart LR
    A["Trạm (1,2,5): d = √2<br/>5 / 2.41 → 2"] --> S["Tổng = 2 + 7 + 4 = 13"]
    B["Trạm (2,1,7): d = 0<br/>7 / 1 → 7"] --> S
    C["Trạm (3,1,9): d = 1<br/>9 / 2 → 4"] --> S
    S --> R(["Cao nhất toàn lưới → trả về [2, 1]"])
```

### Các bước giải

1. Tìm `maxX`, `maxY` là tọa độ lớn nhất của các trạm.
2. Đặt `best = [0, 0]`, `bestQ = 0`.
3. Với mỗi `x` từ 0 đến `maxX`, mỗi `y` từ 0 đến `maxY`: cộng tín hiệu của các trạm có `d² ≤ r²`.
4. Nếu tổng lớn hơn hẳn `bestQ` thì cập nhật đáp án.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(X · Y · T), với X, Y ≤ 51 và T ≤ 50 trạm: khoảng 1,3 × 10⁵ bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đọc ràng buộc để chọn thuật toán:** khi không gian tìm kiếm chỉ vài nghìn trạng thái, vét cạn sạch sẽ thường là lời giải tốt nhất.
- Dùng **thứ tự duyệt** cộng với so sánh nghiêm ngặt `>` để xử lý luật hòa mà không cần so sánh phụ.
- So sánh khoảng cách bằng **bình phương** để tránh sai số dấu phẩy động; chỉ khai căn khi công thức thực sự cần.
- Trước khi giới hạn vùng tìm kiếm, hãy chứng minh được rằng phần bị bỏ không thể chứa đáp án tốt hơn.

### Bài nâng cao gợi ý

- [149. Max Points on a Line](#p0149): cũng là bài hình học trên tập điểm nhỏ, nhưng phải đếm khéo bằng bảng băm độ dốc.
- [812. Largest Triangle Area](#p0812): vét cạn mọi bộ ba điểm, luyện cùng tư duy "ràng buộc nhỏ thì thử hết".
- [1828. Queries on Number of Points Inside a Circle](#p1828): kiểm tra điểm trong đường tròn bằng bình phương khoảng cách, cho nhiều truy vấn.

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Array, Enumeration)
- [845. Longest Mountain in Array](02-hai-con-tro.md#p0845) (Array, Enumeration)
- [949. Largest Time for Given Digits](09-quay-lui.md#p0949) (Array, Enumeration)
- [1534. Count Good Triplets](#p1534) (Array, Enumeration)
- [1566. Detect Pattern of Length M Repeated K or More Times](03-cua-so-truot.md#p1566) (Array, Enumeration)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Enumeration)

---

## <a id="p1621"></a>1621. Number of Sets of K Non-Overlapping Line Segments

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Combinatorics, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-sets-of-k-non-overlapping-line-segments/) · [Lời giải 4 ngôn ngữ](../../medium/1621-number-of-sets-of-k-non-overlapping-line-segments/)

### Bài toán hỏi gì

Có `n` điểm nằm trên một đường thẳng tại các vị trí 0, 1, ..., n-1. Đếm số cách vẽ đúng `k` đoạn thẳng, mỗi đoạn dài ít nhất một đơn vị, hai đầu là các điểm đã cho, và các đoạn không chồng lên nhau (nhưng đoạn sau được phép bắt đầu đúng tại điểm đoạn trước kết thúc). Đáp án lấy theo modulo 10⁹ + 7.

### Cách nghĩ

- **Cách đầu tiên nghĩ tới là quy hoạch động:** đi từ trái sang phải, trạng thái là (điểm hiện tại, số đoạn đã vẽ, đang có đoạn mở hay không). Mỗi trạng thái chuyển sang vài trạng thái khác, kết hợp tổng tiền tố cho O(n · k). Với n ≤ 1000 thì chạy được, nhưng hãy thử hỏi: **có công thức đếm trực tiếp không?**
- **Nếu các đoạn không được chung đầu mút:** mỗi cách vẽ ứng đúng với việc chọn `2k` điểm phân biệt rồi ghép lần lượt (điểm 1 với 2, điểm 3 với 4, ...). Đáp án sẽ là C(n, 2k). Vướng mắc duy nhất là hai đoạn liền kề có thể **dùng chung** một điểm, khiến các đầu mút không còn phân biệt.
- **Mẹo "kéo giãn":** sau điểm kết thúc của mỗi đoạn (trừ đoạn cuối), chèn thêm một bản sao của điểm đó. Có `k - 1` bản sao, tổng cộng `n + k - 1` điểm. Giờ đoạn sau luôn có thể bắt đầu ở bản sao, nên `2k` đầu mút luôn phân biệt. Ngược lại, chọn `2k` điểm bất kỳ trong `n + k - 1` điểm rồi "gộp" bản sao về điểm gốc cho đúng một cách vẽ hợp lệ. Đó là một **song ánh**, nên đáp án là **C(n + k - 1, 2k)**.
- **Tính tổ hợp modulo số nguyên tố:** tính tử số và `(2k)!` theo modulo, rồi chia bằng cách nhân với nghịch đảo modulo (định lý Fermat nhỏ: `x⁻¹ = x^(p-2)`).
- Đừng tin ngay mẹo song ánh: hãy kiểm tra trên ví dụ nhỏ. Với n = 4, k = 2: C(5, 4) = 5, khớp với đáp án mẫu.

### Kiến thức cần có trước

- Tổ hợp C(n, r) và ý tưởng song ánh trong đếm.
- Lũy thừa nhanh theo modulo, nghịch đảo modulo qua định lý Fermat nhỏ.
- Quy hoạch động đếm cách (để hiểu lời giải thay thế), ví dụ [62. Unique Paths](10-quy-hoach-dong.md#p0062).

### Ý tưởng và sơ đồ

Phép "kéo giãn" với n = 4 điểm, k = 2 đoạn `[0,1]` và `[1,3]` (chung điểm 1):

```mermaid
flowchart LR
    subgraph G["Ban đầu: 4 điểm"]
        A0["0"] --- A1["1"] --- A2["2"] --- A3["3"]
    end
    subgraph K["Sau khi chèn bản sao: 5 điểm"]
        B0["0"] --- B1["1"] --- B1c["1'"] --- B2["2"] --- B3["3"]
    end
    G -- "chèn bản sao sau<br/>điểm kết thúc đoạn 1" --> K
```

Trên 5 điểm mới, hai đoạn trở thành `[0, 1]` và `[1', 3]`: bốn đầu mút phân biệt. Chọn 4 trong 5 điểm cho đúng 5 cách:

```mermaid
flowchart TD
    Q{"Chọn 2k điểm trong<br/>n + k - 1 điểm"} --> P["Ghép theo thứ tự:<br/>(1,2), (3,4), ..."]
    P --> M["Gộp bản sao về điểm gốc"]
    M --> V(["Đúng một cách vẽ hợp lệ"])
    V -- "Ngược lại: chèn bản sao" --> Q
```

### Các bước giải

1. Đặt `m = n + k - 1`, `r = 2k`.
2. Tính `num = m · (m-1) · ... · (m-r+1) mod p` và `den = r! mod p`.
3. Trả về `num · den^(p-2) mod p`.
4. Trong JavaScript/TypeScript dùng `BigInt`, vì tích hai số gần 10⁹ vượt 2⁵³.

### Độ phức tạp

- **Thời gian:** O(k + log p): một vòng lặp 2k bước và một lần lũy thừa nhanh.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Song ánh** là vũ khí mạnh nhất của bài đếm: biến cấu hình "có ràng buộc lạ" thành cấu hình chuẩn (chọn r phần tử phân biệt).
- Mẹo **thêm phần tử giả** (kéo giãn, chia kẹo Euler "stars and bars") giúp xử lý điều kiện "được phép trùng".
- Chia theo modulo nguyên tố = nhân nghịch đảo; luôn kiểm tra công thức trên vài ví dụ nhỏ hoặc so với vét cạn.
- Khi không thấy công thức, quy hoạch động O(n · k) kèm tổng tiền tố vẫn là phương án an toàn.

### Bài nâng cao gợi ý

- [62. Unique Paths](10-quy-hoach-dong.md#p0062): đếm đường đi trên lưới, có cả lời giải quy hoạch động lẫn công thức tổ hợp.
- [920. Number of Music Playlists](10-quy-hoach-dong.md#p0920): quy hoạch động đếm có điều kiện, lấy modulo.
- [1866. Number of Ways to Rearrange Sticks With K Sticks Visible](10-quy-hoach-dong.md#p1866): đếm hoán vị bằng truy hồi kiểu số Stirling.
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569): tổ hợp C(n, r) modulo kết hợp đệ quy trên cây.

### Bài liên quan (cùng tag)

- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Combinatorics, Dynamic Programming, Math)
- [458. Poor Pigs](#p0458) (Combinatorics, Dynamic Programming, Math)
- [920. Number of Music Playlists](10-quy-hoach-dong.md#p0920) (Combinatorics, Dynamic Programming, Math)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Dynamic Programming, Math, Prefix Sum)
- [1359. Count All Valid Pickup and Delivery Options](#p1359) (Combinatorics, Dynamic Programming, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) (Combinatorics, Dynamic Programming, Math)

---

## <a id="p1641"></a>1641. Count Sorted Vowel Strings

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Combinatorics · [Đề bài trên LeetCode](https://leetcode.com/problems/count-sorted-vowel-strings/) · [Lời giải 4 ngôn ngữ](../../medium/1641-count-sorted-vowel-strings/)

### Bài toán hỏi gì

Đếm số xâu độ dài `n` chỉ gồm năm nguyên âm `a, e, i, o, u` mà các chữ cái được xếp theo thứ tự bảng chữ cái **không giảm**.

### Cách nghĩ

- **Ngây thơ:** sinh mọi xâu (5ⁿ xâu) rồi lọc xâu đã sắp. Không khả thi khi n lớn.
- **Quy hoạch động:** gọi `dp[v]` là số xâu đã sắp kết thúc bằng một nguyên âm **không lớn hơn** `v`. Thêm một chữ nữa, xâu kết thúc bằng `v` có thể nối sau bất kỳ xâu nào kết thúc bằng nguyên âm ≤ `v`, nên mảng mới là **tổng tiền tố** của mảng cũ. Lặp n lần, O(5n). Đã đủ tốt.
- **Câu hỏi mở khóa:** một xâu đã sắp được xác định bởi điều gì? Chỉ bởi **số lần xuất hiện** của mỗi nguyên âm. Biết có 2 chữ `a`, 0 chữ `e`, 1 chữ `i`... thì xâu bị ép thành `aai...`. Vậy ta đang đếm số cách viết `n` thành tổng của 5 số không âm có thứ tự.
- Đó là bài **chia kẹo Euler (stars and bars)**: xếp `n` ngôi sao và 4 vạch ngăn thành một hàng, chọn vị trí cho 4 vạch trong `n + 4` chỗ. Đáp án là C(n + 4, 4).

### Kiến thức cần có trước

- Tổ hợp C(n, k) và tam giác Pascal: [118. Pascal's Triangle](10-quy-hoach-dong.md#p0118).
- Quy hoạch động đếm đường đi: [62. Unique Paths](10-quy-hoach-dong.md#p0062) (cũng ra một số tổ hợp).
- Tổng tiền tố.

### Ý tưởng và sơ đồ

Xâu đã sắp ↔ cách chia `n` ngôi sao vào 5 ngăn:

```mermaid
flowchart LR
    S["Xâu 'aaeoo' (n = 5)"] --> C["Số lần: a2, e1, i0, o2, u0"]
    C --> B["Sao và vạch:<br/>★★ | ★ | | ★★ |"]
    B --> K(["Chọn 4 vị trí vạch<br/>trong n + 4 chỗ:<br/>C(n + 4, 4)"])
```

Kiểm tra bằng quy hoạch động tổng tiền tố (các cột là a, e, i, o, u):

```mermaid
flowchart TD
    N1["n = 1: [1, 1, 1, 1, 1]<br/>tổng 5"] --> N2["n = 2: [1, 2, 3, 4, 5]<br/>tổng 15"]
    N2 --> N3["n = 3: [1, 3, 6, 10, 15]<br/>tổng 35"]
    N3 --> F(["Khớp C(5,4) = 5, C(6,4) = 15, C(7,4) = 35"])
```

### Các bước giải

1. Áp dụng công thức C(n + 4, 4) = (n + 1)(n + 2)(n + 3)(n + 4) / 24.
2. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đối tượng "đã sắp xếp", thứ tự không còn là thông tin; chỉ **số lượng mỗi loại** là quan trọng. Đây là dấu hiệu của tổ hợp lặp (multiset).
- Công thức chia kẹo: số cách chia `n` vật giống nhau vào `k` hộp là C(n + k - 1, k - 1).
- Lời giải quy hoạch động tổng tiền tố là bản "tính tay" của chính công thức đó, hữu ích khi có thêm ràng buộc khiến công thức không còn đúng.
- Tích bốn thừa số luôn chia hết cho 24 (bốn số liên tiếp), và với n ≤ 50 tích chỉ khoảng 7,6 triệu nên không tràn số 32 bit. Hãy nhân hết rồi mới chia.

### Bài nâng cao gợi ý

- [62. Unique Paths](10-quy-hoach-dong.md#p0062): đếm đường đi trên lưới, một bài khác có đáp án là số tổ hợp.
- [118. Pascal's Triangle](10-quy-hoach-dong.md#p0118): tam giác Pascal, cách tính các hệ số C(n, k) bằng cộng dồn.
- [1220. Count Vowels Permutation](10-quy-hoach-dong.md#p1220): cũng đếm xâu nguyên âm nhưng với luật chuyển tiếp, không còn công thức gọn, phải dùng quy hoạch động.
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070): quy hoạch động đếm cơ bản.

### Bài liên quan (cùng tag)

- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Combinatorics, Dynamic Programming, Math)
- [458. Poor Pigs](#p0458) (Combinatorics, Dynamic Programming, Math)
- [920. Number of Music Playlists](10-quy-hoach-dong.md#p0920) (Combinatorics, Dynamic Programming, Math)
- [1359. Count All Valid Pickup and Delivery Options](#p1359) (Combinatorics, Dynamic Programming, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) (Combinatorics, Dynamic Programming, Math)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Combinatorics, Dynamic Programming, Math)

---

## <a id="p1646"></a>1646. Get Maximum in Generated Array

**Độ khó:** Dễ · **Tag:** Array, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/get-maximum-in-generated-array/) · [Lời giải 4 ngôn ngữ](../../easy/1646-get-maximum-in-generated-array/)

### Bài toán hỏi gì

Một mảng độ dài `n + 1` được sinh theo quy tắc: hai phần tử đầu là 0 và 1, ô có chỉ số chẵn chép giá trị ở nửa chỉ số của nó, ô có chỉ số lẻ là tổng hai ô quanh nửa chỉ số. Hãy tìm giá trị lớn nhất trong mảng.

### Cách nghĩ

- Quy tắc là một **công thức truy hồi**: `nums[2i] = nums[i]` và `nums[2i + 1] = nums[i] + nums[i + 1]`. Mỗi ô chỉ phụ thuộc vào các ô có chỉ số **nhỏ hơn**.
- Vậy chỉ cần điền mảng từ trái sang phải là mọi giá trị cần dùng đã có sẵn, không cần đệ quy hay ghi nhớ gì thêm.
- Cách viết gọn nhất: với `i ≥ 2`, đặt `half = i / 2` (chia nguyên). Nếu `i` chẵn thì `nums[i] = nums[half]`, nếu lẻ thì `nums[i] = nums[half] + nums[half + 1]`.
- Vừa điền vừa cập nhật giá trị lớn nhất, khỏi phải duyệt lại.
- Bẫy duy nhất là trường hợp nhỏ: `n = 0` thì mảng chỉ có `[0]`, không có ô `nums[1]`.

### Kiến thức cần có trước

- Mảng và vòng lặp.
- Ý tưởng quy hoạch động "điền bảng theo thứ tự phụ thuộc", như [70. Climbing Stairs](10-quy-hoach-dong.md#p0070).

### Ý tưởng và sơ đồ

Mỗi ô lấy dữ liệu từ ô ở nửa chỉ số của nó:

```mermaid
flowchart LR
    I["Chỉ số i ≥ 2"] --> Q{"i chẵn?"}
    Q -- "Có" --> E["nums[i] = nums[i/2]"]
    Q -- "Không" --> O["nums[i] = nums[i/2] + nums[i/2 + 1]"]
    E --> M["best = max(best, nums[i])"]
    O --> M
```

Vết tính với `n = 7`:

```mermaid
flowchart TD
    A["nums[0] = 0, nums[1] = 1"] --> B["nums[2] = nums[1] = 1"]
    B --> C["nums[3] = nums[1] + nums[2] = 2"]
    C --> D["nums[4] = nums[2] = 1"]
    D --> E["nums[5] = nums[2] + nums[3] = 3"]
    E --> F["nums[6] = nums[3] = 2"]
    F --> G["nums[7] = nums[3] + nums[4] = 3"]
    G --> R(["Lớn nhất: 3"])
```

### Các bước giải

1. Nếu `n = 0`, trả về 0.
2. Tạo mảng `nums` độ dài `n + 1`, đặt `nums[1] = 1`, `best = 1`.
3. Với `i` từ 2 tới `n`, tính `nums[i]` theo tính chẵn lẻ của `i` và cập nhật `best`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ô tính một lần.
- **Bộ nhớ:** O(n) cho mảng.

### Sau bài này bạn nên biết

- Khi đề cho công thức truy hồi mà mỗi ô chỉ dùng ô có chỉ số nhỏ hơn, **điền bảng từ trái sang phải** là đủ.
- Luôn thử các đầu vào nhỏ nhất (`n = 0`, `n = 1`) trước khi nộp: đó là nơi chỉ số dễ vượt biên nhất.
- Dãy này chính là **dãy diatomic của Stern**; các giá trị lớn nhất nằm ở chỉ số lẻ.

### Bài nâng cao gợi ý

- [338. Counting Bits](#p0338): cũng dựa trên quan hệ giữa `i` và `i / 2`, đếm số bit 1.
- [509. Fibonacci Number](#p0509): truy hồi cơ bản nhất, điền bảng từ trái sang phải.
- [1137. N-th Tribonacci Number](10-quy-hoach-dong.md#p1137): truy hồi ba số hạng, có thể giữ O(1) bộ nhớ.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, Simulation)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Simulation)
- [495. Teemo Attacking](12-ma-tran-khoang-mo-phong.md#p0495) (Array, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Simulation)

---

## <a id="p1680"></a>1680. Concatenation of Consecutive Binary Numbers

**Độ khó:** Trung bình · **Tag:** Math, Bit Manipulation, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/1680-concatenation-of-consecutive-binary-numbers/)

### Bài toán hỏi gì

Viết dạng nhị phân của các số 1, 2, ..., n nối liền nhau thành một chuỗi bit dài, đọc chuỗi đó như một số nhị phân và trả về giá trị của nó modulo 10⁹ + 7.

### Cách nghĩ

- **Ngây thơ:** dựng hẳn chuỗi bit rồi đổi sang số. Với n = 10⁵ chuỗi dài khoảng 1,5 triệu bit; dựng được nhưng phép đổi sang số lớn và lấy modulo rất tốn, và các ngôn ngữ không có số nguyên lớn sẽ gặp khó.
- **Câu hỏi then chốt:** "nối thêm bit của `i` vào cuối một số" nghĩa là gì về mặt số học? Đó là **dịch trái** số cũ đi `len(i)` bit (nhân với `2^len(i)`) rồi **cộng** `i`. Vậy ta chỉ cần một biến tích lũy, không cần chuỗi.
- Phép nhân và cộng tương thích với modulo, nên lấy modulo sau mỗi bước, số luôn nhỏ hơn 2³⁰.
- **Còn lại:** tìm `len(i)` nhanh. Độ dài bit chỉ tăng đúng khi `i` là lũy thừa của 2 (1, 2, 4, 8, ...), và mẹo `i & (i - 1) == 0` nhận ra điều đó trong O(1).

### Kiến thức cần có trước

- Biểu diễn nhị phân, phép dịch bit `<<` và `|`.
- Tính chất modulo: `(a·b + c) mod m = ((a mod m)·b + c) mod m`.
- Mẹo `i & (i - 1)` xóa bit 1 thấp nhất (xem [191. Number of 1 Bits](#p0191)).

### Ý tưởng và sơ đồ

Với `n = 3`: chuỗi là `1` + `10` + `11` = `11011` = 27.

```mermaid
flowchart LR
    S["res = 0, bits = 0"] --> A["i = 1: lũy thừa 2, bits = 1<br/>res = 0 dịch 1 rồi or 1 = 1 (1)"]
    A --> B["i = 2: lũy thừa 2, bits = 2<br/>res = 1 dịch 2 rồi or 2 = 6 (110)"]
    B --> C["i = 3: bits giữ 2<br/>res = 6 dịch 2 rồi or 3 = 27 (11011)"]
    C --> R(["Trả về 27"])
```

Vì sao dùng `|` được thay cho `+`? Sau khi dịch trái `bits` vị trí, `bits` bit thấp của `res` đều bằng 0, còn `i < 2^bits`, nên OR và cộng cho cùng kết quả.

```mermaid
flowchart TD
    I["Số tiếp theo i"] --> Q{"i & (i - 1) == 0?"}
    Q -- "Có: i là lũy thừa 2" --> U["bits += 1"]
    Q -- "Không" --> K["giữ bits"]
    U --> M["res = ((res << bits) | i) mod 1e9+7"]
    K --> M
```

### Các bước giải

1. Khởi tạo `res = 0`, `bits = 0`.
2. Với `i` từ 1 đến `n`: nếu `i & (i - 1) == 0` thì `bits += 1`.
3. Gán `res = ((res << bits) | i) mod (10⁹ + 7)`.
4. Trả về `res`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi số một phép dịch và một phép modulo.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Nối chữ số vào cuối" luôn là `res = res * cơ_số^độ_dài + phần_mới`. Đây là cùng mẫu với việc đọc một số từ chuỗi chữ số theo cơ số 10.
- Lấy modulo **sau mỗi bước** để không tràn số; kiểm tra biên: `res < 2³⁰`, `bits ≤ 17` nên tích nhỏ hơn 2⁴⁷, an toàn cả với `number` của JavaScript (chính xác tới 2⁵³) lẫn `long` của C#.
- Trong JavaScript, đừng viết `res << bits` khi `res` có thể vượt 2³¹: toán tử bit của JS cắt về 32 bit. Hãy nhân với `1 << bits` như lời giải.
- Nhận diện lũy thừa của 2 bằng `i & (i - 1) == 0` là mẹo dùng rất thường xuyên.

### Bài nâng cao gợi ý

- [1290. Convert Binary Number in a Linked List to Integer](06-danh-sach-lien-ket.md#p1290): cùng mẫu "dịch trái rồi thêm bit", từng bit một.
- [338. Counting Bits](#p0338): khai thác quan hệ giữa `i` và `i >> 1` hay `i & (i - 1)`.
- [1009. Complement of Base 10 Integer](#p1009): cần biết độ dài bit của một số.
- [190. Reverse Bits](#p0190): thao tác dịch bit qua từng vị trí.

### Bài liên quan (cùng tag)

- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math, Simulation)
- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [89. Gray Code](#p0089) (Bit Manipulation, Math)
- [231. Power of Two](#p0231) (Bit Manipulation, Math)
- [258. Add Digits](#p0258) (Math, Simulation)

---

## <a id="p1689"></a>1689. Partitioning Into Minimum Number Of Deci-Binary Numbers

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/partitioning-into-minimum-number-of-deci-binary-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/1689-partitioning-into-minimum-number-of-deci-binary-numbers/)

### Bài toán hỏi gì

Một số "nhị-thập phân" (deci-binary) là số viết ở hệ thập phân nhưng chỉ dùng chữ số 0 và 1. Cho một số nguyên dương dưới dạng chuỗi, hỏi cần **ít nhất bao nhiêu** số nhị-thập phân để cộng lại đúng bằng số đó.

### Cách nghĩ

- **Ngây thơ:** tham lam trừ dần, mỗi lần dựng một số nhị-thập phân lớn nhất có thể rồi trừ đi, lặp đến khi về 0. Cách này cho kết quả đúng nhưng mỗi lượt tốn O(n), và số lượt có thể lên tới 9, nên chưa đến mức tệ; điều đáng nói là nó che mất bản chất bài toán.
- **Nhìn từng cột:** khi cộng các số nhị-thập phân, mỗi số chỉ góp **0 hoặc 1** vào một vị trí chữ số. Vì mọi chữ số của đích đều không vượt quá 9, ta không bao giờ cần nhớ (carry) giữa các cột. Vậy cột nào chứa chữ số `d` thì cần **ít nhất `d`** số hạng.
- **Cận dưới:** chữ số lớn nhất `m` buộc phải có ít nhất `m` số hạng.
- **Cận dưới này đạt được:** dựng `m` số, số thứ `t` (với `t = 1..m`) có chữ số 1 ở mọi vị trí mà chữ số của đích `>= t`. Cột có chữ số `d` nhận đúng `d` chữ số 1. Xong.
- Bài toán "khó nghe" hóa ra chỉ là tìm **chữ số lớn nhất**. Bài học: hãy tách bài toán theo từng chiều độc lập (ở đây là từng cột) rồi tìm cận dưới.

### Kiến thức cần có trước

- Phép cộng theo cột và khái niệm số nhớ.
- Lập luận "cận dưới + cách dựng đạt cận dưới" để chứng minh tham lam là tối ưu.

### Ý tưởng và sơ đồ

Với `n = "32"`, chữ số lớn nhất là 3, nên cần 3 số. Cách dựng theo "tầng":

```mermaid
flowchart TD
    N["Đích: 3 2"] --> L1["Tầng t = 1: cột nào >= 1 thì ghi 1<br/>→ 11"]
    N --> L2["Tầng t = 2: cột nào >= 2 thì ghi 1<br/>→ 11"]
    N --> L3["Tầng t = 3: cột nào >= 3 thì ghi 1<br/>→ 10"]
    L1 --> S(["11 + 11 + 10 = 32, đúng 3 số"])
    L2 --> S
    L3 --> S
```

Hình dung mỗi chữ số là một cột gạch cao `d` viên; mỗi số nhị-thập phân là một lát cắt ngang lấy tối đa một viên ở mỗi cột. Số lát cắt ít nhất chính là chiều cao của cột cao nhất.

```mermaid
flowchart LR
    A["Đọc chữ số tiếp theo d"] --> B{"d > best?"}
    B -- "Có" --> C["best = d"]
    B -- "Không" --> D{"best = 9?"}
    C --> D
    D -- "Có" --> R(["Trả về 9 ngay"])
    D -- "Chưa" --> A
```

### Các bước giải

1. Đặt `best = 0`.
2. Duyệt từng ký tự của chuỗi, đổi ra chữ số và cập nhật `best` nếu lớn hơn.
3. Nếu `best` đạt 9 thì dừng sớm vì không thể lớn hơn.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n) với n là số chữ số, chỉ một lượt quét.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi các phần đóng góp **độc lập theo từng vị trí** (không có số nhớ), hãy phân tích riêng từng vị trí rồi lấy vị trí "khó nhất".
- Kỹ thuật chứng minh tối ưu quen thuộc: tìm **cận dưới**, rồi chỉ ra một cách dựng **đạt đúng** cận dưới đó.
- Đừng đổi chuỗi rất dài sang số nguyên: chuỗi có thể dài tới hàng chục nghìn chữ số; chỉ cần xử lý từng ký tự.

### Bài nâng cao gợi ý

- [1526. Minimum Number of Increments on Subarrays to Form a Target Array](11-tham-lam.md#p1526): cũng là đếm số "lớp" cần phủ, nhưng mỗi lớp phải liên tục, nên phải so sánh với phần tử kề trước.
- [453. Minimum Moves to Equal Array Elements](#p0453): một bài khác mà lời giải đến từ việc đổi góc nhìn rồi lấy cực trị.
- [991. Broken Calculator](#p0991): tham lam cần chứng minh cẩn thận vì sao lựa chọn cục bộ là tối ưu.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](04-xu-ly-chuoi.md#p0420) (Greedy, String)

---

## <a id="p1702"></a>1702. Maximum Binary String After Change

**Độ khó:** Trung bình · **Tag:** String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-binary-string-after-change/) · [Lời giải 4 ngôn ngữ](../../medium/1702-maximum-binary-string-after-change/)

### Bài toán hỏi gì

Cho một chuỗi nhị phân và hai phép biến đổi được dùng bao nhiêu lần cũng được: đổi `"00"` thành `"10"`, và đổi `"10"` thành `"01"`. Hãy tìm chuỗi lớn nhất (đọc như một số nhị phân) có thể đạt được.

### Cách nghĩ

- **Ngây thơ:** coi mỗi chuỗi là một trạng thái rồi BFS qua mọi phép biến đổi. Số trạng thái tăng theo hàm mũ, chỉ dùng được để kiểm tra với chuỗi rất ngắn.
- **Hỏi xem mỗi phép làm gì:** `"00" → "10"` biến một số 0 thành số 1 (có lợi, giảm một số 0). `"10" → "01"` không thêm số 1 nào, nhưng **kéo một số 0 sang trái** qua một số 1. Phép thứ hai tự nó làm chuỗi nhỏ đi, nhưng nó là công cụ để **gom các số 0 lại gần nhau**, tạo điều kiện cho phép thứ nhất.
- **Các số 1 đứng đầu chuỗi** đã tối ưu, không phép nào làm chúng tốt hơn, nên giữ nguyên.
- Từ số 0 đầu tiên trở đi: kéo mọi số 0 còn lại về sát nhau thành một khối bắt đầu ở vị trí số 0 đầu tiên. Một khối `z` số 0 dùng phép thứ nhất liên tục sẽ thành `z - 1` số 1 và đúng **một** số 0 ở cuối khối.
- **Vì sao không thể tốt hơn?** Một khi đã có số 0, phép biến đổi không bao giờ xóa được số 0 cuối cùng. Ngoài ra đại lượng "vị trí số 0 trái nhất + số lượng số 0" không bao giờ tăng, nên số 0 còn lại không thể nằm xa hơn `first + z - 1`.
- Kết luận: đáp án được viết thẳng ra, không cần mô phỏng. Đây là kiểu bài **tham lam bằng bất biến**: tìm hình dạng tốt nhất, rồi chứng minh vừa đạt được vừa không thể vượt.

### Kiến thức cần có trước

- So sánh hai chuỗi nhị phân cùng độ dài: chuỗi nào có số 1 ở vị trí sớm hơn thì lớn hơn.
- Ý tưởng tham lam và lập luận bằng **bất biến** (đại lượng không đổi hoặc chỉ đi một chiều qua mỗi bước).

### Ý tưởng và sơ đồ

Lần theo `"000110"`: số 0 đầu tiên ở chỉ số 0, có 4 số 0, nên số 0 duy nhất còn lại ở chỉ số `0 + 4 - 1 = 3`.

```mermaid
flowchart LR
    A["000110"] -- "kéo số 0 cuối sang trái<br/>(10 → 01)" --> B["000101"]
    B -- "10 → 01" --> C["000011"]
    C -- "00 → 10" --> D["100011"]
    D -- "00 → 10" --> E["110011"]
    E -- "00 → 10" --> F(["111011"])
```

Quy tắc chung rút ra từ quá trình trên:

```mermaid
flowchart TD
    S["Chuỗi nhị phân"] --> Q{"Có số 0 không?"}
    Q -- "Không" --> R1(["Giữ nguyên"])
    Q -- "Có" --> C["first = chỉ số số 0 đầu tiên<br/>z = số lượng số 0"]
    C --> P["Số 0 duy nhất ở chỉ số first + z - 1"]
    P --> R2(["Mọi vị trí khác là 1"])
```

### Các bước giải

1. Tìm chỉ số `first` của số 0 đầu tiên; nếu không có, trả về chuỗi gốc.
2. Đếm số lượng số 0 là `z`.
3. Dựng chuỗi toàn số 1, chỉ đặt số 0 tại chỉ số `first + z - 1`.

### Độ phức tạp

- **Thời gian:** O(n), một lần đếm và một lần dựng chuỗi.
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Với bài "áp dụng phép biến đổi tùy ý", đừng mô phỏng: hãy hỏi **mỗi phép thay đổi điều gì** và **điều gì không bao giờ thay đổi**.
- Một phép làm chuỗi tệ đi tạm thời (như `"10" → "01"`) vẫn có thể là bước đệm cần thiết.
- Cẩn thận trường hợp biên: chuỗi không có số 0, hoặc chỉ có một số 0 (đáp án chính là chuỗi gốc).

### Bài nâng cao gợi ý

- [670. Maximum Swap](#p0670): cũng là làm cho một số lớn nhất bằng tham lam theo vị trí chữ số.
- [1653. Minimum Deletions to Make String Balanced](11-tham-lam.md#p1653): chuỗi hai ký tự, cân nhắc vị trí từng loại ký tự.
- [1758. Minimum Changes To Make Alternating Binary String](04-xu-ly-chuoi.md#p1758): bài chuỗi nhị phân nhẹ hơn, luyện cách viết thẳng hình dạng đích.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, String)
- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, String)
- [316. Remove Duplicate Letters](07-ngan-xep.md#p0316) (Greedy, String)
- [402. Remove K Digits](07-ngan-xep.md#p0402) (Greedy, String)
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409) (Greedy, String)
- [420. Strong Password Checker](04-xu-ly-chuoi.md#p0420) (Greedy, String)

---

## <a id="p1716"></a>1716. Calculate Money in Leetcode Bank

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/calculate-money-in-leetcode-bank/) · [Lời giải 4 ngôn ngữ](../../easy/1716-calculate-money-in-leetcode-bank/)

### Bài toán hỏi gì

Một người gửi tiết kiệm mỗi ngày: thứ Hai đầu tiên gửi 1 đồng, mỗi ngày sau trong tuần gửi hơn hôm trước 1 đồng, và mỗi thứ Hai mới gửi hơn thứ Hai tuần trước 1 đồng. Tính tổng số tiền sau `n` ngày.

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng ngày, ngày thứ `d` (đếm từ 0) gửi `d // 7 + 1 + d % 7`. Mất O(n), với `n <= 1000` là quá đủ.
- **Nhìn kỹ hơn:** mỗi tuần là một **cấp số cộng** 7 số liên tiếp. Tuần `k` (đếm từ 0) gửi `k+1, k+2, ..., k+7`, tổng `28 + 7k`.
- Tổng của các tuần đầy đủ lại là một cấp số cộng (28, 35, 42, ...), còn mấy ngày lẻ cuối cùng là một đoạn số liên tiếp bắt đầu từ `weeks + 1`. Cả hai đều có công thức đóng, nên lời giải chạy O(1).
- Bài học: khi thấy "mỗi bước tăng đều", hãy nghĩ ngay đến **tổng cấp số cộng** `số số hạng × (đầu + cuối) / 2`.

### Kiến thức cần có trước

- Phép chia lấy nguyên và chia lấy dư.
- Công thức tổng cấp số cộng, đặc biệt `0 + 1 + ... + (m-1) = m(m-1)/2`.

### Ý tưởng và sơ đồ

Tách `n` thành phần tuần đầy đủ và phần ngày lẻ:

```mermaid
flowchart TD
    N["n ngày"] --> W["weeks = n // 7"]
    N --> D["days = n % 7"]
    W --> F["Các tuần đầy đủ:<br/>28·weeks + 7·weeks·(weeks-1)/2"]
    D --> P["Tuần dở dang bắt đầu từ weeks+1:<br/>days·(weeks+1) + days·(days-1)/2"]
    F --> S(["Tổng = hai phần cộng lại"])
    P --> S
```

Ví dụ `n = 10`: `weeks = 1`, `days = 3`. Tuần đầu tổng 28. Ba ngày tiếp theo gửi 2, 3, 4, tổng `3·2 + 3 = 9`. Đáp án `28 + 9 = 37`.

```mermaid
flowchart LR
    A["Tuần 0: 1..7<br/>tổng 28"] --> B["Tuần 1: 2..8<br/>tổng 35"]
    B --> C["Tuần 2: 3..9<br/>tổng 42"]
    C --> E["Mỗi tuần hơn tuần trước 7"]
```

### Các bước giải

1. `weeks = n // 7`, `days = n % 7`.
2. Tổng tuần đầy đủ: `28·weeks + 7·weeks·(weeks-1)/2`.
3. Tổng ngày lẻ: `days·(weeks+1) + days·(days-1)/2`.
4. Trả về tổng hai phần.

### Độ phức tạp

- **Thời gian:** O(1), chỉ vài phép tính.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhận ra **cấp số cộng lồng nhau**: trong tuần tăng 1, giữa các tuần tăng 7.
- Chia bài toán theo **chu kỳ** (`n // 7` chu kỳ đầy đủ + phần dư) là mẫu rất hay gặp.
- Các tích như `7·weeks·(weeks-1)` luôn chẵn nên phép chia 2 là chính xác; với `n` lớn hơn nhiều cần để ý tràn số.
- Mô phỏng O(n) vẫn hữu ích để kiểm tra công thức trên vài giá trị nhỏ.

### Bài nâng cao gợi ý

- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441): đảo ngược tổng cấp số cộng để tìm số hàng đầy đủ.
- [1523. Count Odd Numbers in an Interval Range](#p1523): đếm bằng công thức thay vì duyệt.
- [829. Consecutive Numbers Sum](#p0829): tổng các số liên tiếp, khó hơn nhiều về mặt số học.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1720"></a>1720. Decode XORed Array

**Độ khó:** Dễ · **Tag:** Array, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/decode-xored-array/) · [Lời giải 4 ngôn ngữ](../../easy/1720-decode-xored-array/)

### Bài toán hỏi gì

Một mảng ẩn đã được mã hóa thành `encoded`, trong đó mỗi phần tử là XOR của hai phần tử kề nhau trong mảng ẩn. Biết `encoded` và phần tử đầu tiên của mảng ẩn, hãy dựng lại toàn bộ mảng ẩn.

### Cách nghĩ

- **Câu hỏi then chốt:** *làm sao "gỡ" phép XOR?* XOR có tính chất đẹp: `a ^ a = 0` và `a ^ 0 = a`. Vì thế nếu `e = a ^ b` thì `a ^ e = a ^ a ^ b = b`. XOR là **phép nghịch đảo của chính nó**.
- Biết phần tử đầu và `encoded[0]`, ta suy ra phần tử thứ hai; biết phần tử thứ hai và `encoded[1]`, ta suy ra phần tử thứ ba, và cứ thế. Một lượt duyệt là xong.
- Không cần thử sai hay tìm kiếm: mỗi bước được xác định duy nhất.

### Kiến thức cần có trước

- Phép XOR từng bit và các tính chất: giao hoán, kết hợp, `x ^ x = 0`, `x ^ 0 = x`.
- [136. Single Number](#p0136): ví dụ kinh điển dùng `x ^ x = 0` để triệt tiêu cặp.

### Ý tưởng và sơ đồ

Mỗi phần tử mới được tính từ phần tử ngay trước nó:

```mermaid
flowchart LR
    A0["arr[0] = first"] -- "^ encoded[0]" --> A1["arr[1]"]
    A1 -- "^ encoded[1]" --> A2["arr[2]"]
    A2 -- "^ encoded[2]" --> A3["arr[3]"]
```

Ví dụ `encoded = [6, 2, 7, 3]`, `first = 4`:

```mermaid
flowchart TD
    S["arr = [4]"] --> B1["4 ^ 6 = 2"]
    B1 --> B2["2 ^ 2 = 0"]
    B2 --> B3["0 ^ 7 = 7"]
    B3 --> B4["7 ^ 3 = 4"]
    B4 --> R(["[4, 2, 0, 7, 4]"])
```

Kiểm tra ngược: `4 ^ 2 = 6`, `2 ^ 0 = 2`, `0 ^ 7 = 7`, `7 ^ 4 = 3`, khớp với `encoded`.

### Các bước giải

1. Khởi tạo kết quả với `first`.
2. Với mỗi `e` trong `encoded`, thêm `phần tử cuối ^ e` vào kết quả.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử một phép XOR.
- **Bộ nhớ:** O(n) cho mảng kết quả, O(1) phụ thêm.

### Sau bài này bạn nên biết

- **XOR tự nghịch đảo:** biết hai trong ba giá trị của `a ^ b = c` là suy ra giá trị còn lại.
- Mẫu "mảng hiệu/mảng XOR kề nhau": biết phần tử đầu thì dựng lại toàn bộ, giống như cộng dồn mảng hiệu.
- XOR không gây tràn số, khác với cộng trừ.

### Bài nâng cao gợi ý

- [1734. Decode XORed Permutation](#p1734): phiên bản khó hơn, không biết phần tử đầu, phải suy ra từ tính chất hoán vị.
- [2433. Find The Original Array of Prefix Xor](https://leetcode.com/problems/find-the-original-array-of-prefix-xor/): gỡ XOR tiền tố, cùng ý tưởng tự nghịch đảo.
- [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310): XOR tiền tố để trả lời truy vấn đoạn.
- [136. Single Number](#p0136): dùng `x ^ x = 0` để tìm phần tử xuất hiện một lần.

### Bài liên quan (cùng tag)

- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Array, Bit Manipulation)
- [136. Single Number](#p0136) (Array, Bit Manipulation)
- [137. Single Number II](#p0137) (Array, Bit Manipulation)
- [260. Single Number III](#p0260) (Array, Bit Manipulation)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation)

---

## <a id="p1734"></a>1734. Decode XORed Permutation

**Độ khó:** Trung bình · **Tag:** Array, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/decode-xored-permutation/) · [Lời giải 4 ngôn ngữ](../../medium/1734-decode-xored-permutation/)

### Bài toán hỏi gì

Có một hoán vị ẩn của các số `1..n` với `n` lẻ. Người ta chỉ cho mảng gồm XOR của từng cặp phần tử kề nhau. Hãy khôi phục hoán vị ban đầu.

### Cách nghĩ

- **Nếu biết phần tử đầu thì xong:** `encoded[i] = perm[i] ^ perm[i+1]` nên `perm[i+1] = perm[i] ^ encoded[i]` (XOR tự triệt tiêu). Đây chính là bài [1720. Decode XORed Array](#p1720), nơi phần tử đầu được cho sẵn.
- **Ngây thơ:** thử cả n giá trị cho phần tử đầu, giải mã rồi kiểm tra có phải hoán vị không, O(n²). Quá chậm với n tới 10⁵.
- **Câu hỏi then chốt:** ta biết gì "miễn phí" về hoán vị? Biết **tập giá trị** của nó là `1..n`, nên XOR của toàn bộ hoán vị bằng `1 ^ 2 ^ ... ^ n`, dù không biết thứ tự.
- Nếu tìm được XOR của mọi phần tử **trừ phần tử đầu**, ta XOR hai thứ với nhau là ra `perm[0]`. Và đó là nơi `n` lẻ phát huy tác dụng: các phần tử `perm[1..n-1]` có số lượng chẵn, ghép thành các cặp kề nhau `(1,2), (3,4), ...`. XOR mỗi cặp chính là `encoded[1], encoded[3], ...` (các chỉ số lẻ).
- Hai sự thật cộng lại, mọi thứ triệt tiêu trừ `perm[0]`.

### Kiến thức cần có trước

- Tính chất XOR: `x ^ x = 0`, `x ^ 0 = x`, giao hoán và kết hợp.
- Ý tưởng "XOR toàn bộ để triệt tiêu", như [136. Single Number](#p0136) và [268. Missing Number](01-mang-va-bang-bam.md#p0268).

### Ý tưởng và sơ đồ

Với `n = 5`, các chỉ số lẻ của `encoded` phủ đúng `perm[1..4]`:

```mermaid
flowchart LR
    P0["perm[0]"] --- P1["perm[1]"]
    P1 --- P2["perm[2]"]
    P2 --- P3["perm[3]"]
    P3 --- P4["perm[4]"]
    E1["encoded[1] = perm[1] ^ perm[2]"] -.-> P1
    E1 -.-> P2
    E3["encoded[3] = perm[3] ^ perm[4]"] -.-> P3
    E3 -.-> P4
```

Ghép các mảnh lại:

```mermaid
flowchart TD
    T["total = 1 ^ 2 ^ ... ^ n<br/>= perm[0] ^ perm[1] ^ ... ^ perm[n-1]"] --> X["perm[0] = total ^ rest"]
    R["rest = encoded[1] ^ encoded[3] ^ ...<br/>= perm[1] ^ ... ^ perm[n-1]"] --> X
    X --> D["perm[i+1] = perm[i] ^ encoded[i]"]
    D --> A(["Hoán vị đầy đủ"])
```

Ví dụ `encoded = [6, 5, 4, 6]`, `n = 5`: `total = 1^2^3^4^5 = 1`, `rest = 5 ^ 6 = 3`, nên `perm[0] = 1 ^ 3 = 2`, rồi giải mã ra `[2, 4, 1, 5, 3]`.

### Các bước giải

1. `n = len(encoded) + 1`; tính `total = 1 ^ 2 ^ ... ^ n`.
2. Tính `rest` = XOR của `encoded[i]` với mọi `i` lẻ.
3. `perm[0] = total ^ rest`.
4. Lần lượt `perm[i+1] = perm[i] ^ encoded[i]`.

### Độ phức tạp

- **Thời gian:** O(n), ba lượt tuyến tính.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- XOR là phép **tự nghịch đảo**: biết một đầu và "hiệu XOR" là suy ra đầu kia.
- Khi thiếu một mảnh thông tin, hãy tìm **bất biến toàn cục** (ở đây là tập giá trị `1..n`) để bù vào.
- Giả thiết lạ như "n lẻ" luôn có lý do: nó là thứ làm cho cách ghép cặp hoạt động. Nếu n chẵn, lập luận này không còn đúng.

### Bài nâng cao gợi ý

- [1720. Decode XORed Array](#p1720): bản dễ hơn, phần tử đầu được cho sẵn.
- [268. Missing Number](01-mang-va-bang-bam.md#p0268): dùng XOR với `0..n` để tìm số bị thiếu.
- [136. Single Number](#p0136): XOR toàn bộ để triệt tiêu các cặp.
- [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310): XOR tiền tố để trả lời truy vấn đoạn.

### Bài liên quan (cùng tag)

- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Array, Bit Manipulation)
- [136. Single Number](#p0136) (Array, Bit Manipulation)
- [137. Single Number II](#p0137) (Array, Bit Manipulation)
- [260. Single Number III](#p0260) (Array, Bit Manipulation)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation)

---

## <a id="p1735"></a>1735. Count Ways to Make Array With Product

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Combinatorics, Number Theory, Prime Factorization, Fermat's Little Theorem · [Đề bài trên LeetCode](https://leetcode.com/problems/count-ways-to-make-array-with-product/) · [Lời giải 4 ngôn ngữ](../../hard/1735-count-ways-to-make-array-with-product/)

### Bài toán hỏi gì

Với mỗi truy vấn `(n, k)`, đếm số mảng gồm `n` số nguyên dương có tích đúng bằng `k`, lấy phần dư khi chia cho `10⁹ + 7`.

### Cách nghĩ

- **Ngây thơ:** quy hoạch động theo vị trí và "tích còn lại" (một ước của `k`): với mỗi vị trí, thử mọi ước. Chạy được nhưng nặng khi có tới 10⁴ truy vấn với `n` tới 10⁴.
- **Câu hỏi then chốt:** tích bằng `k` thực chất nói gì? Phân tích `k = p₁^e₁ · p₂^e₂ · ...`. Tích của mảng bằng `k` **khi và chỉ khi** với mỗi số nguyên tố `p`, tổng số mũ của `p` trong `n` phần tử bằng đúng số mũ `e` của nó trong `k`.
- **Các số nguyên tố độc lập nhau:** cách chia số mũ của 2 không ảnh hưởng gì tới cách chia số mũ của 3. Vậy đáp án là **tích** các cách chia cho từng số nguyên tố.
- **Mỗi số nguyên tố là bài "chia kẹo Euler" (stars and bars):** chia `e` viên giống nhau vào `n` hộp, hộp được rỗng: `C(n − 1 + e, e)` cách.
- **Tính tổ hợp:** `k ≤ 10⁴ < 2¹⁴` nên mọi số mũ `e ≤ 13`. Chỉ cần `C(m, j)` với `j ≤ 13`, nên một tam giác Pascal 14 cột (chỉ dùng phép cộng, không cần nghịch đảo modulo) là đủ. Cách khác là giai thừa và nghịch đảo theo định lý Fermat nhỏ, cũng đúng nhưng phức tạp hơn.

### Kiến thức cần có trước

- Phân tích thừa số nguyên tố bằng phép chia thử tới `√k`.
- Bài toán chia kẹo Euler: `C(n − 1 + e, e)`.
- Tam giác Pascal `C(i, j) = C(i−1, j−1) + C(i−1, j)` và số học modulo, xem [62. Unique Paths](10-quy-hoach-dong.md#p0062).

### Ý tưởng và sơ đồ

Truy vấn `(2, 6)`: `6 = 2¹ · 3¹`.

```mermaid
flowchart TD
    K["k = 6 = 2^1 · 3^1, n = 2"] --> A["Số nguyên tố 2, mũ 1:<br/>C(2, 1) = 2 cách"]
    K --> B["Số nguyên tố 3, mũ 1:<br/>C(2, 1) = 2 cách"]
    A --> M["Nhân lại: 2 × 2 = 4"]
    B --> M
    M --> L(["[1,6], [2,3], [3,2], [6,1]"])
```

Hình dung chia kẹo cho một số nguyên tố với mũ `e = 2` vào `n = 3` vị trí: mỗi cách là một dãy gồm 2 "kẹo" và 2 "vách ngăn":

```mermaid
flowchart LR
    S["2 kẹo + 2 vách = 4 ký hiệu"] --> C["Chọn chỗ cho 2 kẹo:<br/>C(4, 2) = 6"]
    C --> E["Ví dụ: kẹo kẹo | | → mũ (2,0,0)<br/>kẹo | kẹo | → mũ (1,1,0)"]
```

Quy trình cho một truy vấn:

```mermaid
flowchart TD
    Q["(n, k)"] --> P{"Còn p với p·p ≤ k?"}
    P -- "Có" --> D["Chia k cho p tới khi hết, đếm mũ e"]
    D --> U{"e > 0?"}
    U -- "Có" --> MUL["ways *= C(n − 1 + e, e)"]
    U -- "Không" --> P
    MUL --> P
    P -- "Không" --> L{"k còn lại > 1?"}
    L -- "Có" --> N["ways *= n<br/>(một số nguyên tố mũ 1)"]
    L -- "Không" --> R(["ways"])
    N --> R
```

### Các bước giải

1. Dựng bảng `comb[i][j]` với `i < maxN + 13`, `j ≤ 13` bằng quy tắc Pascal, lấy modulo.
2. Với mỗi truy vấn, phân tích `k` bằng chia thử `p = 2, 3, ...` khi `p² ≤ k`.
3. Mỗi số nguyên tố có mũ `e`: nhân đáp án với `comb[n − 1 + e][e]`.
4. Nếu sau cùng `k > 1` thì đó là một số nguyên tố mũ 1: nhân thêm `n`.
5. Ghi đáp án modulo `10⁹ + 7`.

### Độ phức tạp

- **Thời gian:** O(maxN · 14 + q · √k).
- **Bộ nhớ:** O(maxN · 14) cho bảng tổ hợp.

### Sau bài này bạn nên biết

- **Tích ⇔ tổng số mũ:** biến bài toán nhân thành bài toán cộng trên từng số nguyên tố, và các số nguyên tố độc lập.
- Chia kẹo Euler là công cụ chuẩn cho "chia `e` vật giống nhau vào `n` chỗ".
- Khi chỉ cần **ít cột** của bảng tổ hợp, tam giác Pascal rút gọn tránh được nghịch đảo modulo.
- Trong JavaScript, tích hai số gần `10⁹` vượt quá độ chính xác của `number` (2⁵³): cần tách phép nhân hoặc dùng `BigInt`. Trong C# dùng `long` cho phép nhân.

### Bài nâng cao gợi ý

- [62. Unique Paths](10-quy-hoach-dong.md#p0062): tổ hợp `C(m + n − 2, m − 1)` và tam giác Pascal ở dạng quen thuộc.
- [1155. Number of Dice Rolls With Target Sum](10-quy-hoach-dong.md#p1155): đếm cách tạo tổng bằng quy hoạch động, so sánh với công thức đóng.
- [204. Count Primes](#p0204): sàng số nguyên tố, nền tảng cho phân tích thừa số.
- [1641. Count Sorted Vowel Strings](#p1641): một bài chia kẹo Euler khác.

### Bài liên quan (cùng tag)

- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Combinatorics, Dynamic Programming, Fermat's Little Theorem, Math)
- [1916. Count Ways to Build Rooms in an Ant Colony](#p1916) (Array, Combinatorics, Dynamic Programming, Fermat's Little Theorem, Math)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Array, Math, Number Theory, Prime Factorization)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) (Array, Combinatorics, Dynamic Programming, Math)
- [1643. Kth Smallest Instructions](10-quy-hoach-dong.md#p1643) (Array, Combinatorics, Dynamic Programming, Math)
- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Array, Dynamic Programming, Math, Number Theory)

---

## <a id="p1739"></a>1739. Building Boxes

**Độ khó:** Khó · **Tag:** Math, Binary Search, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/building-boxes/) · [Lời giải 4 ngôn ngữ](../../hard/1739-building-boxes/)

### Bài toán hỏi gì

Xếp `n` khối lập phương đơn vị vào một căn phòng lập phương. Một khối chỉ được đặt lên khối khác nếu cả bốn mặt bên của khối bên dưới đều áp vào tường hoặc vào khối khác. Hỏi tối thiểu bao nhiêu khối phải chạm sàn.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách xếp: không gian trạng thái khổng lồ, không có hướng đi.
- **Quan sát 1: dồn vào góc.** Tường là "hàng xóm miễn phí". Một khối nằm ở góc phòng đã có hai mặt áp tường, nên đặt ở góc là có lợi nhất.
- **Quan sát 2: hình dạng tối ưu là kim tự tháp bậc thang.** Mặt sàn là một tam giác vuông `1 + 2 + ... + k` khối áp vào góc. Mỗi tầng trên là tam giác nhỏ hơn một hàng. Kim tự tháp `k` tầng chứa `T(k) = 1 + 3 + 6 + ... = k(k+1)(k+2)/6` khối, chỉ với `k(k+1)/2` khối trên sàn.
- **Quan sát 3: phần dư thêm theo đường chéo.** Sau khi chọn `k` lớn nhất với `T(k) <= n`, còn lại `rest` khối. Đặt thêm khối sàn dọc theo cạnh huyền của tam giác sàn: khối sàn thứ nhất chỉ chứa được chính nó (1 khối), khối thứ hai giúp thêm một khối lên trên nữa (2 khối), khối thứ `j` giúp tổng cộng `j` khối. Đây là **tham lam**: mỗi khối sàn mới mang lại nhiều khối nhất có thể.

### Kiến thức cần có trước

- Số tam giác `k(k+1)/2` và số tứ diện `k(k+1)(k+2)/6`.
- Tư duy tham lam: chứng minh "mỗi bước lấy phần lợi nhất" không làm hỏng các bước sau.
- Cẩn thận tràn số: `T(k)` với `n` đến 10^9 cần số nguyên 64 bit ở một số ngôn ngữ.

### Ý tưởng và sơ đồ

Hai pha: dựng kim tự tháp đầy đủ lớn nhất, rồi bù phần dư theo đường chéo.

```mermaid
flowchart TD
    S["k = 0, total = 0"] --> Q{"total + (k+1)(k+2)/2 <= n?"}
    Q -- "Có" --> G["k = k + 1<br/>total += k(k+1)/2"] --> Q
    Q -- "Không" --> F["floor = k(k+1)/2<br/>rest = n - total"]
    F --> R{"rest > 0?"}
    R -- "Có" --> J["j = j + 1<br/>floor += 1, rest -= j"] --> R
    R -- "Không" --> OUT(["Trả về floor"])
```

Ví dụ `n = 11`:

```mermaid
flowchart LR
    A["Tầng 1: +1 (total 1)"] --> B["Tầng 2: +3 (total 4)"]
    B --> C["Tầng 3: +6 (total 10)<br/>sàn = 6"]
    C --> D["Dư 1: thêm khối sàn j = 1<br/>sàn = 7, rest = 0"]
    D --> E(["Đáp án 7"])
```

Tầng 4 cần thêm 10 khối (tổng 20 > 11) nên dừng ở `k = 3`.

### Các bước giải

1. Tăng `k` khi `T(k + 1) <= n`, cộng dồn `total = T(k)`.
2. Đặt `floor = k(k+1)/2`, `rest = n - total`.
3. Với `j = 1, 2, ...` khi `rest > 0`: `floor += 1`, `rest -= j`.
4. Trả về `floor`.

### Độ phức tạp

- **Thời gian:** O(n^(1/3)): số tầng `k` cỡ căn bậc ba của `6n`, và đường chéo bù thêm ít hơn `k + 2` khối.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài hình học "xếp khối" thường quy về **công thức đếm** (số tam giác, số tứ diện) cộng với một phần dư tham lam.
- Mẫu "lấy cấu trúc đầy đủ lớn nhất, rồi xử lý phần dư" xuất hiện rất nhiều (xếp đồng xu, chia tầng, đếm theo lớp).
- Có thể thay vòng lặp tăng `k` bằng **tìm kiếm nhị phân** trên `k`; với giới hạn này vòng lặp đã đủ nhanh.
- Bẫy: khối sàn thứ `j` thêm được `j` khối (tính cả chính nó), không phải `j + 1`.

### Bài nâng cao gợi ý

- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441): tìm số hàng bậc thang đầy đủ lớn nhất, cùng ý "cấu trúc đầy đủ + phần dư".
- [1954. Minimum Garden Perimeter to Collect Enough Apples](#p1954): công thức đếm theo lớp kết hợp tìm kiếm nhị phân.
- [1802. Maximum Value at a Given Index in a Bounded Array](08-tim-kiem-nhi-phan.md#p1802): dựng "kim tự tháp" giá trị quanh một điểm, tính tổng bằng công thức.

### Bài liên quan (cùng tag)

- [1648. Sell Diminishing-Valued Colored Balls](08-tim-kiem-nhi-phan.md#p1648) (Binary Search, Greedy, Math)
- [1802. Maximum Value at a Given Index in a Bounded Array](08-tim-kiem-nhi-phan.md#p1802) (Binary Search, Greedy, Math)
- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) (Binary Search, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [367. Valid Perfect Square](#p0367) (Binary Search, Math)
- [400. Nth Digit](#p0400) (Binary Search, Math)

---

## <a id="p1752"></a>1752. Check if Array Is Sorted and Rotated

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/) · [Lời giải 4 ngôn ngữ](../../easy/1752-check-if-array-is-sorted-and-rotated/)

### Bài toán hỏi gì

Cho một mảng số nguyên (có thể có phần tử trùng nhau). Hỏi mảng có phải là một mảng **không giảm** đã bị **xoay vòng** một số vị trí (kể cả xoay 0 vị trí) hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi độ xoay `r`, xoay mảng rồi kiểm tra đã sắp xếp chưa. Mất O(n²), dư sức chạy với mảng nhỏ nhưng bỏ lỡ bản chất.
- **Quan sát:** hãy nhìn mảng như một **vòng tròn**, phần tử cuối nối lại với phần tử đầu. Xoay mảng chỉ là chọn một điểm khác để bắt đầu đọc vòng tròn đó, chứ không đổi vòng tròn.
- Một mảng không giảm, khi đi hết một vòng (kể cả bước từ cuối về đầu), chỉ **đi xuống đúng một lần**: tại chỗ nối cuối-đầu (hoặc không lần nào nếu mọi phần tử bằng nhau).
- Ngược lại, nếu vòng tròn chỉ có tối đa một chỗ đi xuống, ta bắt đầu đọc ngay sau chỗ đó là được dãy không giảm. Vậy điều kiện cần và đủ: **số "điểm giảm" quanh vòng ≤ 1**.

### Kiến thức cần có trước

- Duyệt mảng với chỉ số vòng `(i + 1) % n`.
- Khái niệm mảng xoay: [33. Search in Rotated Sorted Array](08-tim-kiem-nhi-phan.md#p0033), [153. Find Minimum in Rotated Sorted Array](08-tim-kiem-nhi-phan.md#p0153).

### Ý tưởng và sơ đồ

Với `[3, 4, 5, 1, 2]`, đi quanh vòng tròn:

```mermaid
flowchart LR
    A["3"] -- "tăng" --> B["4"] -- "tăng" --> C["5"] -- "GIẢM (1)" --> D["1"] -- "tăng" --> E["2"] -- "tăng (cuối về đầu)" --> A
```

Chỉ một điểm giảm, nên đáp án là `true`. Với `[2, 1, 3, 4]`: `2 > 1` là một điểm giảm, và bước cuối về đầu `4 > 2` là điểm giảm thứ hai, nên đáp án là `false`.

```mermaid
flowchart TD
    S["drops = 0"] --> L["Với mỗi i: so nums[i] với nums[(i+1) % n]"]
    L --> Q{"nums[i] > phần tử kế?"}
    Q -- "Có" --> I["drops += 1"] --> N["i tiếp theo"]
    Q -- "Không" --> N
    N --> L
    N --> R(["Trả về drops <= 1"])
```

### Các bước giải

1. Đặt `drops = 0`.
2. Với mỗi `i` từ `0` đến `n - 1`, nếu `nums[i] > nums[(i + 1) % n]` thì tăng `drops`.
3. Trả về `drops <= 1`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Biến bài "có tồn tại một phép xoay" thành tính chất **bất biến khi xoay**: số điểm giảm quanh vòng tròn không phụ thuộc điểm bắt đầu.
- Đừng quên cặp **cuối - đầu**; bỏ sót nó thì `[2, 1, 3, 4]` bị đánh giá sai thành `true`.
- Phần tử trùng nhau không tạo điểm giảm (dùng `>` chứ không phải `>=`), nên `[1, 1, 1]` vẫn đúng.

### Bài nâng cao gợi ý

- [153. Find Minimum in Rotated Sorted Array](08-tim-kiem-nhi-phan.md#p0153): tìm phần tử nhỏ nhất của mảng xoay bằng tìm kiếm nhị phân, chính là tìm "điểm giảm".
- [33. Search in Rotated Sorted Array](08-tim-kiem-nhi-phan.md#p0033): tìm kiếm trong mảng xoay, cần biết nửa nào đang được sắp xếp.
- [189. Rotate Array](02-hai-con-tro.md#p0189): tự thực hiện phép xoay tại chỗ.
- [665. Non-decreasing Array](11-tham-lam.md#p0665): đếm và xử lý điểm giảm, nhưng được phép sửa một phần tử.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1780"></a>1780. Check if Number is a Sum of Powers of Three

**Độ khó:** Trung bình · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/) · [Lời giải 4 ngôn ngữ](../../medium/1780-check-if-number-is-a-sum-of-powers-of-three/)

### Bài toán hỏi gì

Cho số nguyên dương `n`, kiểm tra xem `n` có viết được thành tổng của các luỹ thừa của 3 **khác nhau** (mỗi luỹ thừa dùng nhiều nhất một lần) hay không.

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con của các luỹ thừa 3 không vượt quá `n`. Với `n ≤ 10⁷` chỉ có khoảng 15 luỹ thừa, 2¹⁵ tập con, vẫn chạy được, nhưng bỏ lỡ cái hay của bài.
- **Câu hỏi then chốt:** "tổng các luỹ thừa của 3" nghe quen ở đâu? Chính là **hệ cơ số 3**! Mọi `n` đều viết duy nhất dưới dạng `Σ dᵢ·3ⁱ` với chữ số `dᵢ ∈ {0, 1, 2}`.
- Yêu cầu "mỗi luỹ thừa dùng tối đa một lần" nghĩa là mọi chữ số phải thuộc `{0, 1}`. Vì biểu diễn cơ số 3 là **duy nhất**, chỉ cần một chữ số bằng 2 là câu trả lời "không".
- **Vì sao không "mượn" luỹ thừa nhỏ hơn để thay chữ số 2?** Tổng mọi luỹ thừa khác nhau nhỏ hơn `3ᵏ` là `1 + 3 + … + 3ᵏ⁻¹ = (3ᵏ − 1)/2 < 3ᵏ`. Không đủ để thay cho dù chỉ một `3ᵏ`, chứ chưa nói tới `2·3ᵏ`.
- Đây cũng là cách nghĩ **tham lam từ luỹ thừa lớn**: lấy luỹ thừa lớn nhất ≤ `n`, trừ đi, lặp lại; nếu một luỹ thừa cần dùng hai lần thì thất bại. Đọc chữ số cơ số 3 từ thấp lên chỉ là cách gọn hơn.

### Kiến thức cần có trước

- Đổi cơ số: lấy `n % b` rồi `n //= b` (xem [7. Reverse Integer](#p0007) về tách chữ số).
- Luỹ thừa của 3 (xem [326. Power of Three](#p0326)).
- Tổng cấp số nhân.

### Ý tưởng và sơ đồ

Hai ví dụ: `12 = 110₃` (được) và `21 = 210₃` (không được):

```mermaid
flowchart LR
    subgraph A["n = 12"]
        A1["12 % 3 = 0"] --> A2["4 % 3 = 1"] --> A3["1 % 3 = 1"] --> A4(["Không có chữ số 2<br/>12 = 9 + 3 → true"])
    end
    subgraph B["n = 21"]
        B1["21 % 3 = 0"] --> B2["7 % 3 = 1"] --> B3["2 % 3 = 2"] --> B4(["Gặp chữ số 2 → false"])
    end
```

Vòng lặp kiểm tra:

```mermaid
flowchart TD
    S["n > 0?"] -- "Không" --> T(["true"])
    S -- "Có" --> Q{"n % 3 = 2?"}
    Q -- "Có" --> F(["false"])
    Q -- "Không" --> D["n = n / 3 (chia nguyên)"] --> S
```

### Các bước giải

1. Khi `n > 0`: nếu `n % 3 == 2` thì trả về false.
2. Ngược lại `n = n / 3` (chia nguyên) và lặp.
3. Thoát vòng lặp thì trả về true.

### Độ phức tạp

- **Thời gian:** O(log₃ n), mỗi vòng bỏ một chữ số.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **"Tổng các luỹ thừa của b" ⇒ nghĩ ngay tới biểu diễn cơ số b.** Tính duy nhất của biểu diễn thường biến bài tìm kiếm thành bài kiểm tra chữ số.
- Với cơ số 2, mọi số đều là tổng các luỹ thừa 2 khác nhau (chữ số chỉ là 0/1); cơ số 3 thì không, và đó là điểm mấu chốt của bài.
- Bất đẳng thức `1 + b + … + bᵏ⁻¹ < bᵏ` là công cụ chứng minh tham lam từ luỹ thừa lớn.

### Bài nâng cao gợi ý

- [326. Power of Three](#p0326): kiểm tra một số có là luỹ thừa của 3, bài khởi động cùng chủ đề.
- [504. Base 7](#p0504): luyện thao tác đổi sang một cơ số khác.
- [1017. Convert to Base -2](#p1017): đổi sang cơ số âm, nơi phép chia lấy dư cần xử lý cẩn thận.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1785"></a>1785. Minimum Elements to Add to Form a Given Sum

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1785-minimum-elements-to-add-to-form-a-given-sum/)

### Bài toán hỏi gì

Mọi phần tử của mảng đều nằm trong đoạn `[-limit, limit]`. Hỏi cần thêm ít nhất bao nhiêu phần tử mới (cũng nằm trong đoạn đó) để tổng mảng bằng đúng `goal`.

### Cách nghĩ

- **Đừng bị đánh lừa bởi mảng:** các phần tử cũ không đổi, nên chỉ có **tổng hiện tại** quan trọng. Bài toán chỉ còn: lấp khoảng cách `d = |goal − sum|`.
- **Mỗi phần tử mới lấp được tối đa bao nhiêu?** Đúng `limit` theo hướng cần đi. Vậy cần ít nhất `⌈d / limit⌉` phần tử: đó là **cận dưới**.
- **Cận dưới có đạt được không?** Có: dùng `±limit` cho tất cả trừ phần tử cuối, phần tử cuối lấy phần dư (luôn có độ lớn ≤ limit). Khi cận dưới đạt được, đó chính là đáp án. Đây là kiểu lập luận "cận dưới + cách xây dựng" rất phổ biến trong bài tham lam.
- **Bẫy tràn số:** có tới 10⁵ phần tử, mỗi phần tử tới 10⁶, tổng có thể tới 10¹¹, vượt `int` 32-bit. Trong C# phải cộng bằng `long`. Trong JS/TS, số thực double biểu diễn chính xác số nguyên tới 2⁵³ nên không sao.

### Kiến thức cần có trước

- Phép chia làm tròn lên với số nguyên: `(d + limit − 1) / limit`.
- Nhận biết khi nào cần kiểu 64-bit.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, -1, 1]`, `limit = 3`, `goal = -4`:

```mermaid
flowchart LR
    A["sum = 1"] --> B["d = |−4 − 1| = 5"]
    B --> C["⌈5 / 3⌉ = 2"]
    C --> D["Xây dựng: thêm −3 rồi −2<br/>1 − 3 − 2 = −4"]
    D --> R(["Đáp án 2"])
```

Lập luận cận dưới và cách xây dựng gặp nhau:

```mermaid
flowchart TD
    L["Cận dưới: mỗi phần tử lấp ≤ limit<br/>⇒ cần ≥ ⌈d / limit⌉"] --> E(["Đáp án = ⌈d / limit⌉"])
    U["Xây dựng: (k − 1) phần tử ±limit<br/>+ 1 phần tử phần dư<br/>⇒ đủ với k = ⌈d / limit⌉"] --> E
```

### Các bước giải

1. Tính tổng mảng bằng số nguyên 64-bit.
2. `d = |goal − sum|`.
3. Trả về `(d + limit − 1) / limit`.

### Độ phức tạp

- **Thời gian:** O(n) để tính tổng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Rút gọn bài toán về **đại lượng thật sự quan trọng** (ở đây là khoảng cách tới đích).
- Mẫu chứng minh tham lam: **cận dưới** + **cách xây dựng đạt cận dưới**.
- Luôn ước lượng độ lớn của tổng để tránh tràn số trong ngôn ngữ có `int` 32-bit.

### Bài nâng cao gợi ý

- [1775. Equal Sum Arrays With Minimum Number of Operations](11-tham-lam.md#p1775): cũng lấp khoảng cách tổng, nhưng mỗi bước lấp được một lượng khác nhau nên phải tham lam theo lượng lớn nhất.
- [453. Minimum Moves to Equal Array Elements](#p0453): đổi góc nhìn để chỉ còn một công thức đóng.
- [1551. Minimum Operations to Make Array Equal](#p1551): lại một bài cân bằng tổng giải bằng công thức.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (Array, Greedy)
- [134. Gas Station](11-tham-lam.md#p0134) (Array, Greedy)
- [135. Candy](11-tham-lam.md#p0135) (Array, Greedy)

---

## <a id="p1800"></a>1800. Maximum Ascending Subarray Sum

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-ascending-subarray-sum/) · [Lời giải 4 ngôn ngữ](../../easy/1800-maximum-ascending-subarray-sum/)

### Bài toán hỏi gì

Cho mảng số nguyên dương. Trong các đoạn con liên tiếp **tăng nghiêm ngặt**, hãy trả về tổng lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[i, j]`, kiểm tra tăng nghiêm ngặt rồi tính tổng: O(n²) hoặc O(n³). Không cần thiết.
- **Quan sát:** các đoạn tăng nghiêm ngặt **tối đa** (không kéo dài thêm được) chia mảng thành những khúc rời nhau, mỗi chỗ "không tăng" là một vết cắt.
- Vì mọi phần tử đều **dương**, đoạn tốt nhất bên trong một khúc luôn là **cả khúc**: thêm phần tử chỉ làm tổng lớn hơn. Vậy chỉ cần so tổng của các khúc.
- Duyệt một lượt, giữ tổng của khúc hiện tại: còn tăng thì cộng dồn, gặp chỗ không tăng thì bắt đầu khúc mới từ phần tử đó. Đây là một dạng rút gọn của mẫu Kadane.

### Kiến thức cần có trước

- Duyệt mảng và so sánh phần tử kề nhau.
- Ý tưởng "tổng chạy" (running sum) có đặt lại, như trong [53. Maximum Subarray](10-quy-hoach-dong.md#p0053).

### Ý tưởng và sơ đồ

Ví dụ `nums = [10, 20, 30, 5, 10, 50]`:

```mermaid
flowchart LR
    A["10: cur 10"] --> B["20 > 10: cur 30"]
    B --> C["30 > 20: cur 60, best 60"]
    C --> D["5 ≤ 30: đặt lại cur 5"]
    D --> E["10 > 5: cur 15"]
    E --> F["50 > 10: cur 65, best 65"]
    F --> R(["Trả về 65"])
```

```mermaid
flowchart TD
    X["Xét nums[i]"] --> Q{"nums[i] > nums[i-1]?"}
    Q -- "Có" --> P["cur += nums[i]"]
    Q -- "Không" --> N["cur = nums[i]<br/>(bắt đầu khúc mới)"]
    P --> U["best = max(best, cur)"]
    N --> U
```

Lưu ý `[5, 5, 5]` cho đáp án 5: hai phần tử bằng nhau không phải tăng **nghiêm ngặt**, nên mỗi phần tử là một khúc riêng.

### Các bước giải

1. `cur = best = nums[0]`.
2. Với `i` từ 1 đến cuối: nếu `nums[i] > nums[i-1]` thì `cur += nums[i]`, ngược lại `cur = nums[i]`.
3. Cập nhật `best = max(best, cur)`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"tổng chạy có điều kiện đặt lại"**: xác định khi nào khúc hiện tại kết thúc rồi bắt đầu lại.
- Điều kiện "mọi phần tử dương" cho phép lấy cả khúc; nếu có số âm, cần lập luận kiểu Kadane đầy đủ.
- Chú ý chữ **nghiêm ngặt**: dùng `>` chứ không phải `>=`.

### Bài nâng cao gợi ý

- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): tổng đoạn con lớn nhất khi có số âm, thuật toán Kadane đầy đủ.
- [674. Longest Continuous Increasing Subsequence](12-ma-tran-khoang-mo-phong.md#p0674): cùng cách chia khúc tăng, nhưng đo độ dài thay vì tổng.
- [300. Longest Increasing Subsequence](10-quy-hoach-dong.md#p0300): bỏ điều kiện liên tiếp, bài toán trở thành quy hoạch động thật sự.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array)

---

## <a id="p1806"></a>1806. Minimum Number of Operations to Reinitialize a Permutation

**Độ khó:** Trung bình · **Tag:** Array, Math, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/) · [Lời giải 4 ngôn ngữ](../../medium/1806-minimum-number-of-operations-to-reinitialize-a-permutation/)

### Bài toán hỏi gì

Bắt đầu từ hoán vị đồng nhất `0, 1, ..., n-1` (`n` chẵn), mỗi thao tác xếp lại mảng theo một quy tắc cố định: vị trí chẵn lấy từ nửa đầu, vị trí lẻ lấy từ nửa sau. Hỏi cần ít nhất bao nhiêu thao tác để mảng trở về như ban đầu.

### Cách nghĩ

- **Ngây thơ:** mô phỏng cả mảng, mỗi lần O(n), lặp đến khi mảng về đồng nhất. Với `n ≤ 1000` cách này vẫn chạy được, nhưng ta có thể hiểu sâu hơn.
- **Quan sát 1:** thao tác là một **hoán vị cố định của các vị trí**. Áp dụng lặp lại một hoán vị thì mỗi phần tử đi vòng quanh **chu trình** của nó; mảng về ban đầu khi mọi chu trình cùng khép lại, tức sau BCNN các độ dài chu trình.
- **Quan sát 2, theo dấu một phần tử:** phần tử ở vị trí `p` thuộc nửa đầu sẽ chuyển đến `2p`; ở nửa sau sẽ đến `2(p - n/2) + 1`. Gộp lại, với `p < n - 1` thì đó chính là `p → 2p mod (n - 1)`. Hai vị trí `0` và `n - 1` đứng yên.
- **Hệ quả:** sau `k` thao tác, phần tử từ vị trí `p` nằm ở `p · 2^k mod (n - 1)`. Mọi phần tử về chỗ cũ khi `2^k ≡ 1 (mod n - 1)`, và đó cũng chính là lúc phần tử ở vị trí 1 về chỗ. Vậy chỉ cần **theo dõi một vị trí duy nhất**: vị trí 1.

### Kiến thức cần có trước

- Hoán vị và phân tích thành chu trình.
- Phép đồng dư cơ bản: `a mod m`, lũy thừa theo modulo.
- Mô phỏng bằng vòng lặp có điều kiện dừng.

### Ý tưởng và sơ đồ

Với `n = 6` (`n/2 = 3`, `n - 1 = 5`), theo dấu phần tử bắt đầu ở vị trí 1:

```mermaid
flowchart LR
    P1["vị trí 1"] -- "1 < 3: ×2" --> P2["vị trí 2"]
    P2 -- "2 < 3: ×2" --> P4["vị trí 4"]
    P4 -- "4 ≥ 3: 2(4-3)+1" --> P3["vị trí 3"]
    P3 -- "3 ≥ 3: 2(3-3)+1" --> Back["vị trí 1"]
```

Bốn bước, đáp án là 4. Kiểm tra bằng công thức: các lũy thừa của 2 theo mod 5 là `2, 4, 3, 1`, lần đầu về 1 ở bước thứ 4.

```mermaid
flowchart TD
    S["pos = 1, steps = 0"] --> M{"pos < n/2?"}
    M -- "Có" --> A["pos = 2 * pos"]
    M -- "Không" --> B["pos = 2 * (pos - n/2) + 1"]
    A --> C["steps += 1"]
    B --> C
    C --> Q{"pos == 1?"}
    Q -- "Chưa" --> M
    Q -- "Rồi" --> R(["Trả về steps"])
```

### Các bước giải

1. Đặt `half = n / 2`, `pos = 1`, `steps = 0`.
2. Lặp: cập nhật `pos` theo quy tắc nửa đầu / nửa sau, tăng `steps`.
3. Dừng khi `pos` trở về 1, trả về `steps`.

### Độ phức tạp

- **Thời gian:** O(n) trong trường hợp xấu nhất, vì một chu trình không dài quá `n`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Lặp lại một hoán vị cố định = các phần tử chạy vòng trên **chu trình**; số bước để về ban đầu là BCNN các độ dài chu trình.
- Tìm công thức "phần tử ở đâu sau một bước" thường biến bài mô phỏng thành bài số học (ở đây là bậc của 2 theo modulo `n - 1`).
- Khi một chu trình là "dài nhất và mọi chu trình khác chia hết nó", chỉ cần theo dõi chu trình đó.
- Ca biên: `n = 2` cho đáp án 1 (thao tác giữ nguyên mảng nhưng vẫn phải thực hiện ít nhất một lần).

### Bài nâng cao gợi ý

- [189. Rotate Array](02-hai-con-tro.md#p0189): dịch vòng mảng tại chỗ bằng cách đi theo các chu trình chỉ số.
- [1920. Build Array from Permutation](01-mang-va-bang-bam.md#p1920): làm quen với việc áp dụng hoán vị lên mảng.
- [1015. Smallest Integer Divisible by K](#p1015): lặp phần dư theo modulo cho đến khi gặp lại, cùng tư duy "chu trình của phép đồng dư".

### Bài liên quan (cùng tag)

- [1252. Cells with Odd Values in a Matrix](#p1252) (Array, Math, Simulation)
- [1823. Find the Winner of the Circular Game](#p1823) (Array, Math, Simulation)
- [2028. Find Missing Observations](#p2028) (Array, Math, Simulation)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)

---

## <a id="p1808"></a>1808. Maximize Number of Nice Divisors

**Độ khó:** Khó · **Tag:** Math, Recursion, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-number-of-nice-divisors/) · [Lời giải 4 ngôn ngữ](../../hard/1808-maximize-number-of-nice-divisors/)

### Bài toán hỏi gì

Chọn một số nguyên dương có không quá `primeFactors` thừa số nguyên tố (tính cả lặp lại). Một ước được gọi là "đẹp" nếu nó chia hết cho mọi số nguyên tố khác nhau của số đó. Hãy làm cho số ước đẹp lớn nhất có thể và trả về con số này theo modulo 10^9 + 7.

### Cách nghĩ

- **Đề trông đáng sợ, nhưng hãy viết số ra dạng phân tích:** `N = p1^e1 · p2^e2 · ... · pk^ek` với `e1 + ... + ek ≤ primeFactors`.
- **Đếm ước đẹp:** một ước đẹp phải chứa mỗi `pi` ít nhất một lần và nhiều nhất `ei` lần, nên có `ei` lựa chọn cho mỗi số nguyên tố. Tổng cộng có `e1 · e2 · ... · ek` ước đẹp.
- **Bài toán thật sự:** tách `primeFactors` thành tổng các số nguyên dương sao cho **tích lớn nhất**. Đây chính là bài [343. Integer Break](#p0343) quen thuộc, chỉ khác là được phép giữ nguyên một phần (không bắt buộc tách) và đầu vào tới 10^9.
- **Vì sao chọn số 3:** một phần `x ≥ 5` luôn nên tách thành `3 + (x - 3)` vì `3(x - 3) > x`; phần 4 thì `2 · 2 = 4` như nhau; phần 1 làm phí một đơn vị. Còn giữa các số 2 và 3, ba số 2 (tích 8) thua hai số 3 (tích 9). Vậy dùng nhiều số 3 nhất, phần dư xử lý riêng: dư 1 thì đổi `3 + 1` thành `2 + 2`, dư 2 thì thêm một số 2.
- **Vấn đề cuối:** `3^(3·10^8)` khổng lồ, nên cần **lũy thừa nhanh theo modulo**, O(log n).

### Kiến thức cần có trước

- Phân tích thừa số nguyên tố và công thức đếm ước.
- Bài tách số có tích lớn nhất [343. Integer Break](#p0343).
- Lũy thừa nhanh (bình phương và nhân), như [50. Pow(x, n)](#p0050).

### Ý tưởng và sơ đồ

Chuỗi biến đổi từ đề bài đến công thức:

```mermaid
flowchart LR
    A["Số N có tối đa<br/>primeFactors thừa số"] --> B["Số ước đẹp =<br/>e1 · e2 · ... · ek"]
    B --> C["Tách primeFactors thành tổng<br/>để tích lớn nhất"]
    C --> D["Dùng nhiều số 3 nhất<br/>+ xử lý phần dư"]
    D --> E["Lũy thừa nhanh mod 10^9+7"]
```

Ba trường hợp theo phần dư khi chia cho 3 (`q` là thương):

```mermaid
flowchart TD
    S{"primeFactors ≤ 3?"} -- "Có" --> T(["Trả về chính nó"])
    S -- "Không" --> R{"primeFactors mod 3"}
    R -- "0" --> A(["3^q"])
    R -- "1" --> B(["3^(q-1) · 4"])
    R -- "2" --> C(["3^q · 2"])
```

Ví dụ `primeFactors = 8`: `8 = 3 + 3 + 2`, tích 18. Chẳng hạn `N = 2^3 · 5^3 · 7^2` có 18 ước đẹp.

### Các bước giải

1. Nếu `primeFactors ≤ 3`, trả về `primeFactors`.
2. Tính `q = primeFactors / 3`, `r = primeFactors % 3`.
3. Theo `r`: trả về `3^q`, `3^(q-1) · 4`, hoặc `3^q · 2`, tất cả lấy theo modulo 10^9 + 7.
4. Lũy thừa nhanh: bình phương cơ số, nhân vào kết quả khi bit thấp của số mũ bằng 1.

### Độ phức tạp

- **Thời gian:** O(log primeFactors) cho lũy thừa nhanh.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đề bài "đội lốt" số học thường quy về một bài kinh điển sau khi **mô hình hóa** đúng (ở đây: đếm ước → tích các số mũ).
- Mẹo tham lam "chia thành các số 3" cho bài tách số có tích lớn nhất, kèm cách chứng minh bằng trao đổi.
- Lũy thừa nhanh theo modulo là công cụ bắt buộc khi số mũ lớn.
- Bẫy: trong JavaScript, tích hai số dư (cỡ 10^18) vượt 2^53, cần `BigInt` hoặc nhân tách đôi; trong C# dùng `long`.

### Bài nâng cao gợi ý

- [343. Integer Break](#p0343): phiên bản gốc với n nhỏ, có thể giải bằng quy hoạch động để kiểm chứng mẹo số 3.
- [50. Pow(x, n)](#p0050): cài đặt lũy thừa nhanh.
- [372. Super Pow](#p0372): lũy thừa theo modulo với số mũ cho dưới dạng mảng chữ số.
- [1922. Count Good Numbers](#p1922): đếm tổ hợp rồi dùng lũy thừa nhanh theo modulo, rất gần về kỹ thuật.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [50. Pow(x, n)](#p0050) (Math, Recursion)
- [60. Permutation Sequence](#p0060) (Math, Recursion)
- [204. Count Primes](#p0204) (Math, Number Theory)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Recursion)
- [231. Power of Two](#p0231) (Math, Recursion)

---

## <a id="p1812"></a>1812. Determine Color of a Chessboard Square

**Độ khó:** Dễ · **Tag:** Math, String · [Đề bài trên LeetCode](https://leetcode.com/problems/determine-color-of-a-chessboard-square/) · [Lời giải 4 ngôn ngữ](../../easy/1812-determine-color-of-a-chessboard-square/)

### Bài toán hỏi gì

Cho tọa độ một ô trên bàn cờ vua dạng chữ cái `a`-`h` kèm chữ số `1`-`8`. Cho biết ô đó có màu trắng hay không.

### Cách nghĩ

- **Ngây thơ:** dựng bảng 8×8 tô màu sẵn rồi tra. Được, nhưng thừa.
- **Quan sát:** màu đổi mỗi khi đi sang ngang một ô **hoặc** lên xuống một ô. Vậy màu chỉ phụ thuộc vào **tính chẵn lẻ** của tổng số bước đi từ một ô mốc.
- Lấy ô mốc là `a1` (ô đen). Đánh số cột `a → 0`, hàng `1 → 0`. Tổng `cột + hàng` chẵn thì cùng màu với `a1` (đen), lẻ thì trắng.
- Đây là ví dụ điển hình của việc thay một bảng tra bằng một **bất biến chẵn lẻ**.

### Kiến thức cần có trước

- Đổi ký tự sang số bằng mã ký tự: `c - 'a'`, `d - '1'`.
- Phép chia lấy dư cho 2 để kiểm tra chẵn lẻ.

### Ý tưởng và sơ đồ

Một góc nhỏ của bàn cờ, ghi `cột + hàng` (đánh số từ 0):

```mermaid
flowchart LR
    A1["a1: 0+0 = 0<br/>chẵn: đen"] --> B1["b1: 1+0 = 1<br/>lẻ: trắng"]
    A1 --> A2["a2: 0+1 = 1<br/>lẻ: trắng"]
    B1 --> B2["b2: 1+1 = 2<br/>chẵn: đen"]
    A2 --> B2
```

Quyết định:

```mermaid
flowchart TD
    S["Đọc chữ cái và chữ số"] --> C["file = chữ - 'a'<br/>rank = số - '1'"]
    C --> Q{"(file + rank) lẻ?"}
    Q -- "Có" --> W(["Trắng: true"])
    Q -- "Không" --> B(["Đen: false"])
```

Kiểm tra: `h3` cho `7 + 2 = 9`, lẻ, trắng; `c7` cho `2 + 6 = 8`, chẵn, đen.

### Các bước giải

1. `file = coordinates[0] - 'a'`.
2. `rank = coordinates[1] - '1'`.
3. Trả về `(file + rank) % 2 == 1`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Lưới tô màu xen kẽ (bàn cờ) luôn có màu ô xác định bởi tính chẵn lẻ của `hàng + cột`. Ý này xuất hiện lại trong các bài tô màu đồ thị hai phía trên lưới.
- Chọn ô mốc và quy ước đánh số rõ ràng (từ 0 hay từ 1) để tránh lệch một.

### Bài nâng cao gợi ý

- [999. Available Captures for Rook](12-ma-tran-khoang-mo-phong.md#p0999): thêm một bài mô phỏng nhỏ trên bàn cờ 8×8.
- [1880. Check if Word Equals Summation of Two Words](04-xu-ly-chuoi.md#p1880): luyện đổi ký tự sang số bằng mã ký tự.
- [1844. Replace All Digits with Characters](01-mang-va-bang-bam.md#p1844): phép tính trên mã ký tự theo chiều ngược lại.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Math, String)
- [168. Excel Sheet Column Title](#p0168) (Math, String)

---

## <a id="p1819"></a>1819. Number of Different Subsequences GCDs

**Độ khó:** Khó · **Tag:** Array, Math, Counting, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-different-subsequences-gcds/) · [Lời giải 4 ngôn ngữ](../../hard/1819-number-of-different-subsequences-gcds/)

### Bài toán hỏi gì

Cho mảng số nguyên dương. Xét mọi dãy con khác rỗng (giữ thứ tự, có thể bỏ phần tử) và ƯCLN của mỗi dãy. Hỏi có bao nhiêu giá trị ƯCLN khác nhau.

### Cách nghĩ

- **Ngây thơ:** liệt kê 2^n dãy con: bất khả thi với n = 10^5.
- **Đổi góc nhìn:** số dãy con khổng lồ, nhưng **số đáp án có thể có** thì nhỏ: ƯCLN luôn nằm trong `1..max(nums)` (tối đa 2·10^5). Thay vì hỏi "dãy con này cho ƯCLN gì?", hãy hỏi với từng ứng viên `g`: "có dãy con nào có ƯCLN **đúng bằng** `g` không?"
- Một dãy con có ƯCLN là `g` thì mọi phần tử của nó là **bội của `g`**. Vậy chỉ cần nhìn các bội của `g` có mặt trong mảng.
- **Quan sát then chốt:** thêm phần tử vào dãy chỉ làm ƯCLN giảm (hoặc giữ nguyên), và với các bội của `g` thì ƯCLN không bao giờ xuống dưới `g`. Vậy lựa chọn tốt nhất là lấy **tất cả** bội của `g`: nếu ƯCLN của chúng bằng `g` thì `g` đạt được; nếu lớn hơn `g` thì không tập con nào đạt được `g`.
- Chi phí: duyệt bội của mọi `g` là `M/1 + M/2 + ... + M/M ≈ M ln M`, tổng điều hòa, rất nhẹ.

### Kiến thức cần có trước

- Thuật toán Euclid tính ƯCLN và tính chất `gcd(a, b, c) = gcd(gcd(a, b), c)`.
- Duyệt bội số kiểu sàng Eratosthenes và chi phí tổng điều hòa.

### Ý tưởng và sơ đồ

Ví dụ `nums = [6, 10, 3]`, `M = 10`:

```mermaid
flowchart TD
    G1["g = 1: bội có mặt 3, 6, 10<br/>gcd = 1 → đạt"]
    G2["g = 2: bội có mặt 6, 10<br/>gcd = 2 → đạt"]
    G3["g = 3: bội có mặt 3, 6<br/>gcd = 3 → đạt"]
    G4["g = 4: không có bội<br/>→ không đạt"]
    G5["g = 5: bội có mặt 10<br/>gcd = 10 ≠ 5 → không đạt"]
    G6["g = 6, 10: chính nó có mặt → đạt<br/>g = 7, 8, 9: không có bội"]
    G1 --> G2 --> G3 --> G4 --> G5 --> G6 --> R(["Đếm được 5"])
```

Vòng lặp trong cho một ứng viên, với điểm dừng sớm:

```mermaid
flowchart LR
    S["cur = 0, m = g"] --> P{"m có trong mảng?"}
    P -- "Có" --> U["cur = gcd(cur, m)"]
    U --> Q{"cur == g?"}
    Q -- "Có" --> C(["Đếm g, dừng"])
    Q -- "Không" --> N["m = m + g"]
    P -- "Không" --> N
    N --> T{"m ≤ M?"}
    T -- "Có" --> P
    T -- "Không" --> X(["Không đếm g"])
```

### Các bước giải

1. Tìm `M = max(nums)`, đánh dấu các giá trị có mặt.
2. Với mỗi `g` từ 1 đến `M`, duyệt `g, 2g, 3g, ...` đến `M`, gộp ƯCLN của những giá trị có mặt.
3. Ngay khi ƯCLN tích lũy bằng `g`, tăng bộ đếm và dừng vòng lặp trong.
4. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(M log M · log M): tổng điều hòa các bội, mỗi bước một phép ƯCLN.
- **Bộ nhớ:** O(M) cho mảng đánh dấu.

### Sau bài này bạn nên biết

- Khi đối tượng cần liệt kê quá nhiều (dãy con) nhưng **miền đáp án** nhỏ, hãy **duyệt theo đáp án** và kiểm tra từng ứng viên.
- ƯCLN chỉ giảm khi thêm phần tử: "lấy hết" là chiến lược tối ưu để kiểm tra một ứng viên.
- Duyệt bội số của mọi số từ 1 đến M chỉ tốn O(M log M), không phải O(M²).
- Ứng viên có mặt trong mảng thì luôn đạt (dãy con một phần tử), dừng sớm xử lý trường hợp này tự nhiên.

### Bài nâng cao gợi ý

- [1979. Find Greatest Common Divisor of Array](#p1979): khởi động với ƯCLN và thuật toán Euclid.
- [204. Count Primes](#p0204): sàng Eratosthenes, cùng kỹ thuật duyệt bội số.
- [1250. Check If It Is a Good Array](#p1250): một tập con có tổ hợp bằng 1 khi và chỉ khi ƯCLN của cả mảng là 1, cùng tư duy "lấy hết".
- [2447. Number of Subarrays With GCD Equal to K](https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/): ƯCLN trên đoạn con liên tiếp, dùng tính đơn điệu khi mở rộng đoạn.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Counting, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1250. Check If It Is a Good Array](#p1250) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1979. Find Greatest Common Divisor of Array](#p1979) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1998. GCD Sort of an Array](#p1998) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [149. Max Points on a Line](#p0149) (Array, Euclidean Algorithm, Greatest Common Divisor, Math)
- [1201. Ugly Number III](#p1201) (Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)

---

## <a id="p1822"></a>1822. Sign of the Product of an Array

**Độ khó:** Dễ · **Tag:** Array, Math · [Đề bài trên LeetCode](https://leetcode.com/problems/sign-of-the-product-of-an-array/) · [Lời giải 4 ngôn ngữ](../../easy/1822-sign-of-the-product-of-an-array/)

### Bài toán hỏi gì

Cho mảng số nguyên. Trả về 1 nếu tích các phần tử dương, -1 nếu âm, 0 nếu bằng 0.

### Cách nghĩ

- **Ngây thơ:** nhân hết lại rồi xét dấu. Chỉ cần vài chục phần tử cỡ hàng trăm là tích đã vượt xa 2^64: tràn mọi kiểu số nguyên cố định, còn số thực thì mất chính xác hoặc thành vô cùng.
- **Câu hỏi đúng:** ta cần **dấu** của tích, không cần giá trị. Dấu của tích chỉ phụ thuộc hai điều: có số 0 nào không, và số lượng số âm là chẵn hay lẻ.
- Vậy chỉ giữ một biến dấu: gặp 0 thì trả về 0 ngay; gặp số âm thì đổi dấu.

### Kiến thức cần có trước

- Quy tắc dấu của phép nhân.
- Ý thức về tràn số khi nhân dồn nhiều số.

### Ý tưởng và sơ đồ

Ví dụ `[-1, -2, -3, -4, 3, 2, 1]`: bốn số âm, dấu đổi bốn lần, kết quả 1.

```mermaid
flowchart LR
    S["sign = 1"] --> A["-1: sign = -1"]
    A --> B["-2: sign = 1"]
    B --> C["-3: sign = -1"]
    C --> D["-4: sign = 1"]
    D --> E["3, 2, 1: giữ nguyên"]
    E --> R(["Trả về 1"])
```

```mermaid
flowchart TD
    X["Xét phần tử x"] --> Z{"x == 0?"}
    Z -- "Có" --> R0(["Trả về 0"])
    Z -- "Không" --> N{"x < 0?"}
    N -- "Có" --> F["sign = -sign"] --> NX["Phần tử tiếp theo"]
    N -- "Không" --> NX
    NX --> X
```

### Các bước giải

1. `sign = 1`.
2. Duyệt mảng: gặp 0 thì trả về 0; gặp số âm thì đảo `sign`.
3. Trả về `sign`.

### Độ phức tạp

- **Thời gian:** O(n), có thể dừng sớm khi gặp 0.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Chỉ tính **thông tin cần thiết** (dấu, chẵn lẻ, phần dư) thay vì giá trị đầy đủ để tránh tràn số.
- Số 0 là trường hợp đặc biệt của phép nhân: nó "nuốt" mọi thứ, nên kiểm tra và dừng sớm.
- Cùng tư duy theo dõi dấu xuất hiện trong các bài tích con lớn nhất.

### Bài nâng cao gợi ý

- [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152): tích lớn nhất của đoạn con, phải theo dõi cả min và max vì số âm đổi dấu.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): tính tích mà không dùng phép chia, xử lý số 0 cẩn thận.
- [628. Maximum Product of Three Numbers](#p0628): hai số âm nhân nhau thành dương thay đổi lựa chọn tối ưu.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [204. Count Primes](#p0204) (Array, Math)

---

## <a id="p1823"></a>1823. Find the Winner of the Circular Game

**Độ khó:** Trung bình · **Tag:** Array, Math, Recursion, Queue, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-winner-of-the-circular-game/) · [Lời giải 4 ngôn ngữ](../../medium/1823-find-the-winner-of-the-circular-game/)

### Bài toán hỏi gì

Có `n` người đánh số 1 đến `n` ngồi thành vòng tròn. Bắt đầu từ người hiện tại, đếm `k` người theo chiều kim đồng hồ (tính cả người bắt đầu); người được đếm cuối bị loại, và việc đếm tiếp tục từ người ngay sau. Hỏi ai là người còn lại cuối cùng. Đây chính là bài toán Josephus.

### Cách nghĩ

- **Mô phỏng:** dùng danh sách hoặc hàng đợi, loại từng người. Với danh sách, mỗi lần xóa tốn O(n), tổng O(n²); với hàng đợi xoay `k - 1` lần mỗi lượt, tổng O(n·k). Với n, k ≤ 500 vẫn chạy được, nhưng có cách đẹp hơn.
- **Câu hỏi then chốt:** sau khi loại người đầu tiên, phần còn lại **chính là một ván mới với `n - 1` người**, chỉ khác là bắt đầu từ một vị trí khác. Nếu biết người thắng của ván `n - 1` người, ta có suy ra người thắng ván `n` người không?
- Đánh số từ 0. Lượt đầu loại người ở vị trí `k - 1` (theo vòng), ván mới bắt đầu ở vị trí `k mod n`. Một người ở vị trí `x` trong ván mới tương ứng vị trí `(x + k) mod n` trong ván cũ. Suy ra hệ thức truy hồi: `J(n) = (J(n - 1) + k) mod n`, với `J(1) = 0`.
- Tính từ dưới lên, chỉ cần một biến: O(n) thời gian, O(1) bộ nhớ.

### Kiến thức cần có trước

- Phép chia lấy dư và chỉ số vòng tròn.
- Tư duy đệ quy: đưa bài cỡ `n` về bài cỡ `n - 1`, rồi chuyển sang lặp từ dưới lên như ở [70. Climbing Stairs](10-quy-hoach-dong.md#p0070).

### Ý tưởng và sơ đồ

Phép "dời nhãn" giữa ván `n` người và ván `n - 1` người:

```mermaid
flowchart LR
    A["Ván n người<br/>vị trí 0..n-1"] -- "loại người ở k-1" --> B["Ván n-1 người<br/>bắt đầu ở k mod n"]
    B -- "người thắng ở vị trí x<br/>trong ván mới" --> C["Vị trí trong ván cũ:<br/>(x + k) mod n"]
```

Ví dụ `n = 5`, `k = 2`, tính từ dưới lên:

```mermaid
flowchart TD
    J1["J(1) = 0"] --> J2["J(2) = (0 + 2) mod 2 = 0"]
    J2 --> J3["J(3) = (0 + 2) mod 3 = 2"]
    J3 --> J4["J(4) = (2 + 2) mod 4 = 0"]
    J4 --> J5["J(5) = (0 + 2) mod 5 = 2"]
    J5 --> R(["Đổi sang đánh số từ 1: 3"])
```

Kiểm tra bằng mô phỏng: loại lần lượt 2, 4, 1, 5, còn lại 3. Khớp.

### Các bước giải

1. `w = 0` (một người thì người đó thắng).
2. Với `i` từ 2 đến `n`: `w = (w + k) mod i`.
3. Trả về `w + 1`.

### Độ phức tạp

- **Thời gian:** O(n), một vòng lặp.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi một thao tác biến bài cỡ `n` thành **cùng bài cỡ `n - 1`** với nhãn bị dời, hãy tìm phép ánh xạ nhãn để có truy hồi.
- Đánh số từ 0 làm công thức mod gọn hơn; nhớ đổi lại sang 1 ở cuối.
- Mô phỏng bằng hàng đợi vẫn là cách kiểm tra tốt cho lời giải toán học.

### Bài nâng cao gợi ý

- [390. Elimination Game](#p0390): loại xen kẽ theo hai chiều, cũng giải bằng truy hồi thu nhỏ bài toán.
- [950. Reveal Cards In Increasing Order](12-ma-tran-khoang-mo-phong.md#p0950): mô phỏng vòng tròn bằng hàng đợi, rồi làm ngược.
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700): mô phỏng hàng đợi xoay vòng, có cách đếm nhanh hơn.

### Bài liên quan (cùng tag)

- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Array, Math, Recursion)
- [950. Reveal Cards In Increasing Order](12-ma-tran-khoang-mo-phong.md#p0950) (Array, Queue, Simulation)
- [1252. Cells with Odd Values in a Matrix](#p1252) (Array, Math, Simulation)
- [1700. Number of Students Unable to Eat Lunch](01-mang-va-bang-bam.md#p1700) (Array, Queue, Simulation)
- [1806. Minimum Number of Operations to Reinitialize a Permutation](#p1806) (Array, Math, Simulation)
- [2028. Find Missing Observations](#p2028) (Array, Math, Simulation)

---

## <a id="p1828"></a>1828. Queries on Number of Points Inside a Circle

**Độ khó:** Trung bình · **Tag:** Array, Math, Geometry · [Đề bài trên LeetCode](https://leetcode.com/problems/queries-on-number-of-points-inside-a-circle/) · [Lời giải 4 ngôn ngữ](../../medium/1828-queries-on-number-of-points-inside-a-circle/)

### Bài toán hỏi gì

Cho một tập điểm trên mặt phẳng và một loạt truy vấn, mỗi truy vấn là một hình tròn (tâm và bán kính). Với mỗi hình tròn, đếm xem có bao nhiêu điểm nằm bên trong hoặc nằm ngay trên đường tròn.

### Cách nghĩ

- **Điều kiện hình học:** điểm `(x, y)` thuộc hình tròn tâm `(cx, cy)` bán kính `r` khi và chỉ khi khoảng cách từ điểm tới tâm không vượt quá `r`.
- **Bẫy thường gặp:** tính `sqrt(dx² + dy²)` rồi so với `r`. Căn bậc hai trả về số thực, có thể sai số ở những điểm nằm đúng trên biên (ví dụ điểm `(3, 4)` với tâm gốc tọa độ và `r = 5`).
- **Quan sát:** cả hai vế đều không âm, nên bình phương hai vế không đổi chiều bất đẳng thức: `dx² + dy² <= r²`. Mọi thứ giờ là số nguyên, chính xác tuyệt đối và nhanh hơn.
- **Có cần cấu trúc dữ liệu phức tạp không?** Số điểm và số truy vấn đều chỉ cỡ vài trăm, nên thử mọi cặp (điểm, truy vấn) chỉ tốn khoảng 250 nghìn phép tính. Cách đơn giản là cách đúng ở đây; cây k-d hay lưới chia ô chỉ đáng dùng khi dữ liệu lớn hơn nhiều.

### Kiến thức cần có trước

- Công thức khoảng cách Euclid giữa hai điểm.
- Ý thức về sai số số thực (floating point) và mẹo so sánh bình phương.
- Duyệt hai vòng lặp lồng nhau.

### Ý tưởng và sơ đồ

Quyết định cho một cặp (điểm, hình tròn):

```mermaid
flowchart TD
    P["Điểm (x, y), hình tròn (cx, cy, r)"] --> D["dx = x - cx<br/>dy = y - cy"]
    D --> Q{"dx² + dy² <= r² ?"}
    Q -- "Có" --> IN(["Đếm điểm này"])
    Q -- "Không" --> OUT(["Bỏ qua"])
```

Ví dụ với hình tròn tâm `(2, 3)`, bán kính 1 (nên `r² = 1`):

```mermaid
flowchart LR
    A["(1, 3): 1 + 0 = 1 <= 1<br/>trên biên, tính"] --> B["(3, 3): 1 + 0 = 1 <= 1<br/>tính"]
    B --> C["(5, 3): 9 + 0 = 9 > 1<br/>ngoài"]
    C --> D["(2, 2): 0 + 1 = 1 <= 1<br/>tính"]
    D --> R(["Kết quả: 3"])
```

Điểm nằm đúng trên đường tròn vẫn được tính, nên phép so sánh là `<=` chứ không phải `<`.

### Các bước giải

1. Với mỗi truy vấn `(cx, cy, r)`, tính trước `r2 = r * r`.
2. Duyệt mọi điểm, tính `dx = x - cx`, `dy = y - cy`.
3. Nếu `dx*dx + dy*dy <= r2` thì tăng bộ đếm.
4. Ghi bộ đếm vào mảng kết quả theo đúng thứ tự truy vấn.

### Độ phức tạp

- **Thời gian:** O(n · q), mỗi cặp điểm và truy vấn được xét một lần.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- **So sánh bình phương khoảng cách** thay vì khoảng cách: tránh `sqrt`, tránh sai số, nhanh hơn. Mẹo này dùng lại ở mọi bài "điểm gần nhất", "K điểm gần gốc".
- Xét kỹ **biên**: "bên trong" có tính "trên đường tròn" hay không quyết định dùng `<` hay `<=`.
- Đọc giới hạn dữ liệu trước khi tối ưu: khi n và q nhỏ, vét cạn rõ ràng tốt hơn cấu trúc phức tạp dễ sai.
- Với dữ liệu lớn hơn, có thể sắp xếp điểm theo `x` rồi tìm nhị phân dải `[cx - r, cx + r]` để bớt điểm phải xét.

### Bài nâng cao gợi ý

- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): cũng so sánh bình phương khoảng cách, nhưng phải chọn K điểm nhỏ nhất (heap hoặc quickselect).
- [1779. Find Nearest Point That Has the Same X or Y Coordinate](12-ma-tran-khoang-mo-phong.md#p1779): bài hình học nhẹ nhàng, khoảng cách Manhattan thay vì Euclid.
- [149. Max Points on a Line](#p0149): hình học trên điểm nguyên, cần biểu diễn hệ số góc chính xác bằng phân số tối giản thay vì số thực.
- [1610. Maximum Number of Visible Points](#p1610): hình học khó hơn, đổi điểm sang góc rồi dùng cửa sổ trượt.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Array, Geometry, Math)
- [335. Self Crossing](#p0335) (Array, Geometry, Math)
- [391. Perfect Rectangle](12-ma-tran-khoang-mo-phong.md#p0391) (Array, Geometry, Math)
- [587. Erect the Fence](#p0587) (Array, Geometry, Math)
- [812. Largest Triangle Area](#p0812) (Array, Geometry, Math)
- [883. Projection Area of 3D Shapes](#p0883) (Array, Geometry, Math)

---

## <a id="p1829"></a>1829. Maximum XOR for Each Query

**Độ khó:** Trung bình · **Tag:** Array, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-xor-for-each-query/) · [Lời giải 4 ngôn ngữ](../../medium/1829-maximum-xor-for-each-query/)

### Bài toán hỏi gì

Cho một mảng số không âm (đã sắp xếp, mọi số đều nhỏ hơn `2^maximumBit`). Lần lượt với cả mảng, rồi mảng bỏ phần tử cuối, rồi bỏ tiếp phần tử cuối..., hãy chọn một số `k` có tối đa `maximumBit` bit sao cho XOR của các phần tử hiện có với `k` là lớn nhất, và ghi lại các `k` đó.

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn tính lại XOR của cả mảng (O(n)), rồi thử mọi `k` từ 0 tới `2^maximumBit - 1`. Tổng cộng O(n² + n · 2^maximumBit): quá chậm.
- **Câu hỏi 1, chọn `k` thế nào?** Gọi `t` là XOR hiện tại. Kết quả `t ^ k` có tối đa `maximumBit` bit, nên giá trị lớn nhất có thể là toàn bit 1: `mask = 2^maximumBit - 1`. Ta luôn đạt được nó bằng `k = t ^ mask` (lật từng bit của `t`). Không cần thử gì cả.
- **Câu hỏi 2, cập nhật `t` thế nào khi bỏ phần tử cuối?** XOR có tính chất `a ^ a = 0`: XOR thêm một lần chính phần tử đó là "gỡ" nó ra khỏi tổng. Vậy mỗi truy vấn chỉ tốn O(1).
- Hai quan sát gộp lại thành lời giải một lượt O(n). Đây là phiên bản XOR của "tổng tiền tố": tổng XOR có phép ngược chính là XOR.

### Kiến thức cần có trước

- Các phép bit: XOR, mặt nạ bit `(1 << m) - 1`.
- Tính chất XOR: giao hoán, kết hợp, `a ^ a = 0`, `a ^ 0 = a`.
- Bài [136. Single Number](#p0136): dùng `a ^ a = 0` để triệt tiêu các cặp.

### Ý tưởng và sơ đồ

Với `nums = [0, 1, 1, 3]`, `maximumBit = 2` nên `mask = 3` (nhị phân `11`). XOR cả mảng là `0 ^ 1 ^ 1 ^ 3 = 3`.

```mermaid
flowchart LR
    S["t = 3 (11)"] --> A["k = 3 ^ 3 = 0<br/>bỏ 3: t = 0"]
    A --> B["k = 0 ^ 3 = 3<br/>bỏ 1: t = 1"]
    B --> C["k = 1 ^ 3 = 2<br/>bỏ 1: t = 0"]
    C --> D["k = 0 ^ 3 = 3<br/>bỏ 0: t = 0"]
    D --> R(["[0, 3, 2, 3]"])
```

Vì sao `k = t ^ mask` là tốt nhất: xét từng bit trong `maximumBit` bit thấp.

```mermaid
flowchart TD
    B["Bit thứ i của t"] --> Q{"Bằng 0 hay 1?"}
    Q -- "0" --> K1["Chọn bit i của k = 1<br/>kết quả có bit 1"]
    Q -- "1" --> K0["Chọn bit i của k = 0<br/>kết quả có bit 1"]
    K1 --> R(["Mọi bit thấp đều là 1:<br/>t ^ k = mask"])
    K0 --> R
```

### Các bước giải

1. Tính `mask = (1 << maximumBit) - 1` và `t` = XOR của cả mảng.
2. Duyệt mảng từ cuối về đầu: ghi `t ^ mask` vào kết quả, rồi `t ^= nums[i]` để gỡ phần tử đó.
3. Trả về kết quả theo thứ tự đã ghi.

### Độ phức tạp

- **Thời gian:** O(n): một lượt tính XOR, một lượt trả lời.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- **XOR là phép tự nghịch đảo:** thêm và gỡ một phần tử đều là `^=`. Nhờ đó "tổng tiền tố XOR" trả lời mọi truy vấn đoạn trong O(1).
- **Tối đa hóa XOR với một số tự chọn trong giới hạn bit** chỉ là lật bit bằng mặt nạ; tham lam từng bit từ cao xuống thấp là tư tưởng chung (khi số được chọn bị giới hạn bởi một tập, ta cần trie).
- Đề cho "mảng đã sắp xếp" nhưng lời giải không dùng tới; đừng để chi tiết thừa dẫn sai hướng.
- Chú ý thứ tự truy vấn: kết quả đầu tiên ứng với cả mảng, nên duyệt từ cuối.

### Bài nâng cao gợi ý

- [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310): XOR tiền tố cho truy vấn đoạn bất kỳ.
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421): `k` không còn tự do mà phải lấy từ mảng; dùng trie theo bit.
- [1707. Maximum XOR With an Element From Array](16-cay-tien-to-trie.md#p1707): thêm điều kiện giới hạn giá trị, trie kết hợp xử lý truy vấn ngoại tuyến.

### Bài liên quan (cùng tag)

- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995) (Array, Bit Manipulation, Prefix Sum)
- [1177. Can Make Palindrome from Substring](#p1177) (Array, Bit Manipulation, Prefix Sum)
- [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310) (Array, Bit Manipulation, Prefix Sum)
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](#p1442) (Array, Bit Manipulation, Prefix Sum)
- [1738. Find Kth Largest XOR Coordinate Value](17-sap-xep-heap-chia-de-tri.md#p1738) (Array, Bit Manipulation, Prefix Sum)
- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)

---

## <a id="p1830"></a>1830. Minimum Number of Operations to Make String Sorted

**Độ khó:** Khó · **Tag:** Hash Table, Math, String, Combinatorics, Counting, Fermat's Little Theorem · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/) · [Lời giải 4 ngôn ngữ](../../hard/1830-minimum-number-of-operations-to-make-string-sorted/)

### Bài toán hỏi gì

Có một phép biến đổi cố định trên chuỗi chữ thường, lặp lại cho tới khi chuỗi được sắp xếp tăng dần. Hỏi phép đó chạy bao nhiêu lần, lấy kết quả theo modulo `10^9 + 7`.

### Cách nghĩ

- **Ngây thơ:** mô phỏng đúng như đề. Nhưng số lần có thể lên tới cỡ `n!` (chuỗi 3000 ký tự), mô phỏng là không tưởng.
- **Nhận ra phép biến đổi:** tìm vị trí "giảm" cuối cùng, đổi chỗ với chữ lớn nhất nhỏ hơn nó ở phía sau, rồi đảo ngược đoạn đuôi. Đây chính là thuật toán **hoán vị liền trước** (ngược của [31. Next Permutation](02-hai-con-tro.md#p0031) Next Permutation). Mỗi lần chạy, chuỗi lùi về đúng hoán vị đứng ngay trước nó theo thứ tự từ điển (trong các cách sắp xếp *khác nhau* của cùng bộ chữ cái).
- **Chuyển bài toán:** chuỗi đã sắp xếp là hoán vị nhỏ nhất. Vậy số lần chạy = **thứ hạng** của `s`: có bao nhiêu cách sắp xếp khác nhau của các chữ cái trong `s` nhỏ hơn `s` theo thứ tự từ điển.
- **Đếm thứ hạng:** một hoán vị `p < s` khi nó trùng `s` ở một tiền tố `s[0..i-1]` rồi tại vị trí `i` đặt một chữ nhỏ hơn `s[i]`; phần sau tùy ý. Với đoạn đuôi `s[i..]` dài `L`, có số đếm `cnt` cho từng chữ, và `smaller` chữ nhỏ hơn `s[i]`, số hoán vị như vậy là `smaller · (L-1)! / ∏ cnt[c]!` (hoán vị của đa tập).
- **Phép chia trong modulo:** `p = 10^9 + 7` là số nguyên tố, nên theo **định lý Fermat nhỏ** nghịch đảo của `a` là `a^(p-2)`. Tính sẵn giai thừa và nghịch đảo giai thừa là đủ.

### Kiến thức cần có trước

- Thuật toán [31. Next Permutation](02-hai-con-tro.md#p0031) Next Permutation (và phiên bản ngược).
- Đếm hoán vị của đa tập: `n! / (c1! · c2! · ...)`.
- Số học modulo, lũy thừa nhanh, định lý Fermat nhỏ để tính nghịch đảo.
- Bài [60. Permutation Sequence](#p0060): thứ hạng / hoán vị thứ k, cùng tư duy "cố định tiền tố, đếm phần còn lại".

### Ý tưởng và sơ đồ

Chuỗi `"cba"`: các hoán vị theo thứ tự là `abc, acb, bac, bca, cab, cba`. Mỗi phép biến đổi lùi một bậc:

```mermaid
flowchart LR
    A["cba"] --> B["cab"] --> C["bca"] --> D["bac"] --> E["acb"] --> F(["abc<br/>đã sắp xếp"])
```

Có 5 mũi tên, đúng bằng thứ hạng của `"cba"` (5 hoán vị nhỏ hơn). Ta đếm thứ hạng bằng cách duyệt từ phải sang trái, cộng dần đóng góp của từng vị trí:

```mermaid
flowchart TD
    I["i = 2, đuôi 'a': không có chữ nhỏ hơn 'a'<br/>đóng góp 0"] --> J["i = 1, đuôi 'ba': 1 chữ nhỏ hơn 'b'<br/>1 · 1! / (1!·1!) = 1"]
    J --> K["i = 0, đuôi 'cba': 2 chữ nhỏ hơn 'c'<br/>2 · 2! / (1!·1!·1!) = 4"]
    K --> R(["Tổng: 0 + 1 + 4 = 5"])
```

Khi có chữ lặp, mẫu số `∏ cnt!` loại bỏ các cách xếp trùng nhau. Ví dụ `"aabaa"`: chỉ có `aaaba` và `aaaab` nhỏ hơn, đáp án 2.

### Các bước giải

1. Tính `fact[0..n]` và `invFact[0..n]` theo modulo `p` (`invFact[n] = fact[n]^(p-2)`, rồi lùi `invFact[i-1] = invFact[i] · i`).
2. Duyệt `i` từ `n-1` về `0`, tăng `cnt[s[i]]`.
3. Tính `smaller` = tổng `cnt` của các chữ nhỏ hơn `s[i]`. Nếu bằng 0 thì bỏ qua.
4. Cộng `smaller · fact[L-1] · ∏ invFact[cnt[c]]` vào đáp án (với `L = n - i`).
5. Trả về đáp án modulo `p`.

### Độ phức tạp

- **Thời gian:** O(26 · n): mỗi vị trí duyệt 26 chữ cái.
- **Bộ nhớ:** O(n) cho bảng giai thừa.

### Sau bài này bạn nên biết

- **Nhận diện thuật toán ẩn trong đề:** một quy trình dài dòng có thể là "hoán vị liền trước/liền sau". Khi đó "đếm số bước" thành "tính thứ hạng".
- **Thứ hạng hoán vị** đếm bằng cách cố định tiền tố và đếm hoán vị của phần còn lại; với chữ lặp thì chia cho tích giai thừa.
- **Chia trong modulo nguyên tố** = nhân với nghịch đảo Fermat. Tính nghịch đảo giai thừa một lần rồi lùi dần, thay vì gọi lũy thừa cho từng số.
- Trong JavaScript, tích hai số cỡ `10^9` vượt độ chính xác của `number` (2^53): phải tách thừa số hoặc dùng `BigInt`. C# dùng `long`.

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): nền tảng của phép biến đổi trong bài này.
- [60. Permutation Sequence](#p0060): bài ngược lại, cho thứ hạng k và dựng hoán vị.
- [47. Permutations II](09-quay-lui.md#p0047): liệt kê hoán vị của đa tập, giúp hiểu vì sao phải chia cho giai thừa số lần lặp.
- [1643. Kth Smallest Instructions](10-quy-hoach-dong.md#p1643): dựng chuỗi thứ k của đa tập hai chữ bằng tổ hợp, cùng tư duy đếm theo tiền tố.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math, String)
- [166. Fraction to Recurring Decimal](#p0166) (Hash Table, Math, String)
- [299. Bulls and Cows](01-mang-va-bang-bam.md#p0299) (Counting, Hash Table, String)
- [383. Ransom Note](01-mang-va-bang-bam.md#p0383) (Counting, Hash Table, String)
- [387. First Unique Character in a String](01-mang-va-bang-bam.md#p0387) (Counting, Hash Table, String)

---

## <a id="p1835"></a>1835. Find XOR Sum of All Pairs Bitwise AND

**Độ khó:** Khó · **Tag:** Array, Math, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/) · [Lời giải 4 ngôn ngữ](../../hard/1835-find-xor-sum-of-all-pairs-bitwise-and/)

### Bài toán hỏi gì

Cho hai mảng số không âm. Lấy mọi cặp gồm một số từ mảng thứ nhất và một số từ mảng thứ hai, tính AND của cặp, rồi XOR tất cả các kết quả đó lại. Trả về giá trị cuối cùng.

### Cách nghĩ

- **Ngây thơ:** hai vòng lặp, n · m phép AND. Với mỗi mảng tới 10^5 phần tử là 10^10 phép: không chạy nổi.
- **Nhìn từng bit:** XOR và AND đều làm việc độc lập trên từng bit, nên chỉ cần hiểu bài toán cho các số 0/1.
- **Câu hỏi mở khóa:** trên một bit, AND là phép **nhân** và XOR là phép **cộng modulo 2**. Phép nhân phân phối với phép cộng, nên AND cũng phân phối với XOR: `(a1 ^ a2) & b = (a1 & b) ^ (a2 & b)`.
- Áp dụng cho "tổng" của mọi cặp: `XOR_{i,j} (a_i & b_j) = (a_1 ^ a_2 ^ ...) & (b_1 ^ b_2 ^ ...)`. Giống như `Σ_i Σ_j a_i·b_j = (Σ a_i)(Σ b_j)` trong đại số thường.
- Bài gắn nhãn Hard, nhưng lời giải chỉ ba dòng: cái khó là nhận ra cấu trúc đại số.

### Kiến thức cần có trước

- Các phép bit AND, XOR và tính chất XOR (`a ^ a = 0`, giao hoán, kết hợp).
- Luật phân phối của phép nhân với phép cộng, và ý tưởng "bit = số modulo 2".
- Bài [136. Single Number](#p0136): làm quen với XOR như một phép cộng triệt tiêu cặp.

### Ý tưởng và sơ đồ

Kiểm tra luật phân phối trên một bit: bảng đủ mọi trường hợp cho `(x ^ y) & b` và `(x & b) ^ (y & b)`:

```mermaid
flowchart TD
    B{"b = 0 hay 1?"} -- "b = 0" --> Z["Cả hai vế đều 0"]
    B -- "b = 1" --> O["Vế trái: x ^ y<br/>Vế phải: x ^ y"]
    Z --> R(["Luôn bằng nhau:<br/>AND phân phối với XOR"])
    O --> R
```

Áp dụng cho ví dụ `arr1 = [1, 2, 3]`, `arr2 = [6, 5]`:

```mermaid
flowchart LR
    A["XOR arr1:<br/>1 ^ 2 ^ 3 = 0"] --> C["0 & 3 = 0"]
    B["XOR arr2:<br/>6 ^ 5 = 3"] --> C
    C --> R(["Đáp án 0"])
```

Kiểm tra bằng vét cạn: các AND là `0, 1, 2, 0, 2, 1`, XOR lại cũng ra `0`.

### Các bước giải

1. Tính `x1` = XOR của mọi phần tử trong `arr1`.
2. Tính `x2` = XOR của mọi phần tử trong `arr2`.
3. Trả về `x1 & x2`.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi phần tử xét đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Bit = trường GF(2):** XOR là cộng, AND là nhân. Mọi luật đại số quen thuộc (phân phối, giao hoán, kết hợp) đều dùng được để biến đổi biểu thức bit.
- Biểu thức dạng "tổng trên mọi cặp" thường tách được thành tích của hai tổng; luôn thử tìm cách tách trước khi vét cạn.
- Khi không thấy quy luật, hãy **xét từng bit riêng**: đếm số phần tử có bit đó bằng 1 thường dẫn tới lời giải O(n · số bit).
- Lưu ý: OR **không** phân phối với XOR theo cách này, nên mẹo này không áp dụng nguyên xi cho OR.

### Bài nâng cao gợi ý

- [1863. Sum of All Subset XOR Totals](#p1863): xét từng bit để tính tổng trên mọi tập con mà không liệt kê.
- [477. Total Hamming Distance](#p0477): tổng trên mọi cặp, giải bằng đếm theo từng bit.
- [1734. Decode XORed Permutation](#p1734): dùng khéo các tính chất của XOR để khôi phục dữ liệu ẩn.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Bit Manipulation, Math)
- [477. Total Hamming Distance](#p0477) (Array, Bit Manipulation, Math)
- [782. Transform to Chessboard](#p0782) (Array, Bit Manipulation, Math)
- [805. Split Array With Same Average](#p0805) (Array, Bit Manipulation, Math)
- [810. Chalkboard XOR Game](#p0810) (Array, Bit Manipulation, Math)
- [957. Prison Cells After N Days](#p0957) (Array, Bit Manipulation, Math)

---

## <a id="p1837"></a>1837. Sum of Digits in Base K

**Độ khó:** Dễ · **Tag:** Math · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-digits-in-base-k/) · [Lời giải 4 ngôn ngữ](../../easy/1837-sum-of-digits-in-base-k/)

### Bài toán hỏi gì

Cho một số nguyên dương `n` (hệ thập phân) và một cơ số `k`. Viết `n` trong hệ cơ số `k`, coi mỗi chữ số đó như một số bình thường, rồi trả về tổng các chữ số.

### Cách nghĩ

- **Cách "đúng nghĩa đen":** đổi `n` sang chuỗi biểu diễn cơ số `k`, rồi cộng từng ký tự. Được, nhưng phải dựng chuỗi trung gian (và với `k > 10` thì chữ số không còn là một ký tự).
- **Quan sát:** ta không cần biểu diễn, chỉ cần **từng chữ số**. Phép `n % k` cho ngay chữ số cuối của `n` trong cơ số `k`, còn `n / k` (chia lấy nguyên) xóa chữ số đó đi. Lặp cho tới khi `n = 0` là đi qua mọi chữ số đúng một lần.
- Đây chính là thuật toán đổi cơ số quen thuộc, chỉ khác là cộng dồn chữ số thay vì ghi lại. Thứ tự chữ số (từ phải sang trái) không ảnh hưởng tới tổng.

### Kiến thức cần có trước

- Hệ cơ số: `n = d0 + d1·k + d2·k² + ...` với `0 <= di < k`.
- Phép chia lấy dư `%` và chia lấy nguyên.
- Bài [7. Reverse Integer](#p0007) hoặc [9. Palindrome Number](#p0009): tách chữ số bằng `% 10` và `/ 10`, trường hợp riêng `k = 10`.

### Ý tưởng và sơ đồ

Vòng lặp tách chữ số:

```mermaid
flowchart TD
    S["total = 0"] --> Q{"n > 0 ?"}
    Q -- "Có" --> D["total += n % k<br/>n = n / k"]
    D --> Q
    Q -- "Không" --> R(["Trả về total"])
```

Ví dụ `n = 34`, `k = 6` (34 viết trong cơ số 6 là `54`):

```mermaid
flowchart LR
    A["n = 34<br/>34 % 6 = 4, total = 4"] --> B["n = 5<br/>5 % 6 = 5, total = 9"]
    B --> C["n = 0: dừng"]
    C --> R(["Đáp án 9"])
```

### Các bước giải

1. Khởi tạo `total = 0`.
2. Khi `n > 0`: cộng `n % k` vào `total`, rồi gán `n = n / k` (chia lấy nguyên).
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(log_k n), mỗi vòng lặp bỏ đi một chữ số.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Mẫu tách chữ số** `% k` và `/ k` dùng cho mọi cơ số, không chỉ cơ số 10.
- Đừng dựng chuỗi trung gian khi chỉ cần một đại lượng tổng hợp (tổng, tích, số chữ số) của các chữ số.
- Trong JavaScript, `/` là chia số thực: phải dùng `Math.floor(n / k)` để chia lấy nguyên.
- Thứ tự sinh chữ số là từ hàng thấp lên hàng cao; nếu cần in biểu diễn thì phải đảo ngược.

### Bài nâng cao gợi ý

- [504. Base 7](#p0504): đổi sang cơ số 7 và in ra chuỗi, phải xử lý dấu âm và thứ tự chữ số.
- [168. Excel Sheet Column Title](#p0168): hệ "cơ số 26" không có chữ số 0, biến thể khó hơn của mẫu tách chữ số.
- [1017. Convert to Base -2](#p1017): cơ số âm, phép chia lấy dư cần chỉnh để chữ số không âm.
- [1281. Subtract the Product and Sum of Digits of an Integer](#p1281): cùng mẫu tách chữ số, tính đồng thời tổng và tích.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)

---

## <a id="p1846"></a>1846. Maximum Element After Decreasing and Rearranging

**Độ khó:** Trung bình · **Tag:** Array, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/) · [Lời giải 4 ngôn ngữ](../../medium/1846-maximum-element-after-decreasing-and-rearranging/)

### Bài toán hỏi gì

Ta được phép **sắp xếp lại** mảng tùy ý và **giảm** bất kỳ phần tử nào. Mảng kết quả phải bắt đầu bằng 1 và hai phần tử kề nhau chênh nhau không quá 1. Hỏi phần tử lớn nhất có thể đạt được là bao nhiêu.

### Cách nghĩ

- **Ngây thơ:** thử các cách sắp xếp và giảm: không gian lựa chọn khổng lồ, không khả thi.
- **Quan sát 1:** chỉ được **giảm**, không được tăng. Vậy mỗi phần tử là một "trần" cho giá trị nó có thể đóng góp.
- **Quan sát 2:** mảng tốt nhất luôn có thể xếp **không giảm**, đi lên từng bậc 0 hoặc 1. Muốn leo cao nhất, ta muốn mỗi bậc đều leo +1 nếu được.
- **Câu hỏi then chốt:** phần tử nào nên đứng trước? Phần tử nhỏ có trần thấp; đặt nó ở cuối sẽ kéo tụt cả đỉnh. Đặt các phần tử nhỏ ở đầu, nơi giá trị cần thiết cũng nhỏ, là hợp lý. Đó chính là **sắp xếp tăng dần**.
- Sau khi sắp xếp, tham lam: phần tử thứ `i` nhận `min(giá trị của nó, giá trị trước + 1)`. Không bao giờ có lý do để lấy nhỏ hơn, vì lấy lớn hơn chỉ mở rộng chỗ cho các bước sau.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Lập luận tham lam: chứng minh lựa chọn cục bộ "lấy cao nhất có thể" không làm hỏng các bước sau.
- Bài [1798. Maximum Number of Consecutive Values You Can Make](11-tham-lam.md#p1798) có cùng tinh thần "sắp xếp rồi mở rộng dần".

### Ý tưởng và sơ đồ

Với `arr = [100, 1, 1000]`, sau khi sắp xếp là `[1, 100, 1000]`:

```mermaid
flowchart LR
    S["cur = 0"] --> A["x = 1: min(1, 1) = 1"]
    A --> B["x = 100: min(100, 2) = 2"]
    B --> C["x = 1000: min(1000, 3) = 3"]
    C --> R(["Trả về 3"])
```

Khi có trùng lặp, ví dụ `[1, 1, 1, 9]`, bậc thang bị "chững lại":

```mermaid
flowchart LR
    S["cur = 0"] --> A["1: cur 1"]
    A --> B["1: min(1, 2) = 1"]
    B --> C["1: min(1, 2) = 1"]
    C --> D["9: min(9, 2) = 2"]
    D --> R(["Trả về 2"])
```

Mỗi phần tử chỉ có hai lựa chọn: leo thêm một bậc, hoặc bị chính giá trị của nó chặn lại.

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Đặt `cur = 0`.
3. Với từng phần tử `x`: `cur = min(x, cur + 1)`.
4. Trả về `cur`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp. Có thể đạt O(n) bằng sắp xếp đếm, vì mọi giá trị lớn hơn `n` đều tương đương `n`.
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi được phép **sắp xếp lại tùy ý**, hãy thử sắp xếp trước: nó thường biến bài toán tổ hợp thành một lượt tham lam.
- Mẫu **"bậc thang"**: `cur = min(giới hạn, cur + 1)` xuất hiện trong nhiều bài về dãy chênh lệch tối đa 1.
- Đáp án không bao giờ vượt quá `n` (độ dài mảng), một nhận xét giúp tối ưu sang O(n).
- Bắt đầu từ `cur = 0` để phần tử đầu tiên tự động thành 1, khỏi xử lý riêng.

### Bài nâng cao gợi ý

- [945. Minimum Increment to Make Array Unique](11-tham-lam.md#p0945): sắp xếp rồi tham lam đẩy giá trị lên, ngược chiều với bài này.
- [1647. Minimum Deletions to Make Character Frequencies Unique](11-tham-lam.md#p1647): giảm tần suất theo bậc thang để tất cả khác nhau.
- [1840. Maximum Building Height](11-tham-lam.md#p1840): cũng là ràng buộc "chênh nhau tối đa 1" nhưng có giới hạn ở các vị trí cố định.

### Bài liên quan (cùng tag)

- [179. Largest Number](11-tham-lam.md#p0179) (Array, Greedy, Sorting)
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324) (Array, Greedy, Sorting)
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435) (Array, Greedy, Sorting)
- [452. Minimum Number of Arrows to Burst Balloons](11-tham-lam.md#p0452) (Array, Greedy, Sorting)
- [455. Assign Cookies](02-hai-con-tro.md#p0455) (Array, Greedy, Sorting)
- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Sorting)

---

## <a id="p1850"></a>1850. Minimum Adjacent Swaps to Reach the Kth Smallest Number

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/) · [Lời giải 4 ngôn ngữ](../../medium/1850-minimum-adjacent-swaps-to-reach-the-kth-smallest-number/)

### Bài toán hỏi gì

Cho một chuỗi chữ số `num` và số `k`. Trong các hoán vị của `num` **lớn hơn** nó, lấy hoán vị nhỏ thứ `k`. Hỏi cần ít nhất bao nhiêu lần **đổi chỗ hai chữ số kề nhau** để biến `num` thành hoán vị đó.

### Cách nghĩ

- Bài này thực chất là **hai bài quen thuộc ghép lại**. Nhận ra điều đó là bước khó nhất.
- **Phần 1, tìm đích:** "hoán vị nhỏ nhất lớn hơn hiện tại" chính là thuật toán **next permutation** ([31. Next Permutation](02-hai-con-tro.md#p0031)). Gọi nó `k` lần (`k ≤ 1000`) là ra hoán vị thứ `k`. Không cần liệt kê hay sắp xếp mọi hoán vị.
- **Phần 2, đếm số lần đổi chỗ kề nhau:** đổi chỗ kề nhau giống một lượt của sắp xếp nổi bọt. Ta điền đích từ trái sang phải: ở vị trí `i`, cần đưa một chữ số bằng `target[i]` về đây, tốn đúng khoảng cách nó phải đi.
- **Chọn chữ số nào khi có nhiều bản sao?** Luôn chọn bản sao **gần nhất** (đầu tiên tính từ `i`). Lý do: hai chữ số bằng nhau không bao giờ cần "vượt qua" nhau; nếu bản sao xa hơn vượt qua bản gần hơn, ta tốn thêm một lần đổi mà kết quả nhìn không khác gì. Nên giữ nguyên thứ tự tương đối của các chữ số giống nhau là tối ưu.
- Với `n ≤ 1000`, mô phỏng trực tiếp O(n²) là đủ nhanh.

### Kiến thức cần có trước

- Thuật toán next permutation: [31. Next Permutation](02-hai-con-tro.md#p0031).
- Sắp xếp nổi bọt và ý nghĩa của "số lần đổi chỗ kề nhau" (bằng số cặp nghịch thế).
- Lập luận tham lam với phần tử trùng lặp.

### Ý tưởng và sơ đồ

Next permutation gồm ba thao tác:

```mermaid
flowchart TD
    A["Từ phải sang, tìm i đầu tiên<br/>với a[i] < a[i+1]"] --> B["Từ phải sang, tìm j đầu tiên<br/>với a[j] > a[i]"]
    B --> C["Đổi a[i] và a[j]"]
    C --> D["Đảo ngược đoạn sau i"]
```

Ví dụ `num = "11112"`, `k = 4`: các hoán vị lớn hơn lần lượt là `11121`, `11211`, `12111`, `21111`. Đích là `21111`. Đếm số lần đổi:

```mermaid
flowchart LR
    S["cur = 11112"] --> I0["i = 0: cần 2<br/>ở j = 4, tốn 4"]
    I0 --> C1["cur = 21111"]
    C1 --> I1["i = 1..4: đã khớp<br/>tốn 0"]
    I1 --> R(["Tổng 4"])
```

Với nhiều bản sao, ta luôn kéo bản gần nhất:

```mermaid
flowchart TD
    P["Vị trí i, cần chữ số t"] --> F["j = chỉ số đầu tiên ≥ i<br/>với cur[j] == t"]
    F --> M["Đổi chỗ dần sang trái<br/>j - i lần"]
    M --> N["Sang i + 1"]
```

### Các bước giải

1. Chép `num` thành `target`, áp dụng next permutation `k` lần.
2. Chép `num` thành `cur`, đặt `swaps = 0`.
3. Với `i` từ trái sang phải: tìm `j ≥ i` nhỏ nhất có `cur[j] == target[i]`.
4. Đổi chỗ kề nhau đưa `cur[j]` về vị trí `i`, cộng `j - i` vào `swaps`.
5. Trả về `swaps`.

### Độ phức tạp

- **Thời gian:** O(k·n + n²): mỗi lần next permutation O(n), phần đếm O(n²).
- **Bộ nhớ:** O(n) cho hai mảng ký tự.

### Sau bài này bạn nên biết

- Khi đề có vẻ lạ, hãy thử **tách thành các bài con quen thuộc**.
- Next permutation là công cụ để đi tới hoán vị kế tiếp trong O(n) mà không sinh mọi hoán vị.
- Số lần đổi chỗ kề nhau tối thiểu để biến dãy này thành dãy kia = số cặp nghịch thế, sau khi ghép các phần tử trùng **giữ nguyên thứ tự**.
- Với `n` lớn hơn nhiều, phần đếm có thể tăng tốc lên O(n log n) bằng cây Fenwick đếm nghịch thế.

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): thuật toán next permutation nền tảng.
- [60. Permutation Sequence](#p0060): tìm thẳng hoán vị thứ k bằng số học giai thừa thay vì lặp.
- [1505. Minimum Possible Integer After at Most K Adjacent Swaps On Digits](11-tham-lam.md#p1505): đổi chỗ kề nhau có giới hạn, cần Fenwick để đếm nhanh.
- [2193. Minimum Number of Moves to Make Palindrome](https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/): tham lam đổi chỗ kề nhau để tạo xâu đối xứng.

### Bài liên quan (cùng tag)

- [680. Valid Palindrome II](02-hai-con-tro.md#p0680) (Greedy, String, Two Pointers)
- [763. Partition Labels](11-tham-lam.md#p0763) (Greedy, String, Two Pointers)
- [942. DI String Match](02-hai-con-tro.md#p0942) (Greedy, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Greedy, String, Two Pointers)
- [1754. Largest Merge Of Two Strings](04-xu-ly-chuoi.md#p1754) (Greedy, String, Two Pointers)
- [1963. Minimum Number of Swaps to Make the String Balanced](07-ngan-xep.md#p1963) (Greedy, String, Two Pointers)

---

## <a id="p1863"></a>1863. Sum of All Subset XOR Totals

**Độ khó:** Dễ · **Tag:** Array, Math, Backtracking, Bit Manipulation, Combinatorics, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-all-subset-xor-totals/) · [Lời giải 4 ngôn ngữ](../../easy/1863-sum-of-all-subset-xor-totals/)

### Bài toán hỏi gì

Với mỗi tập con của một mảng nhỏ (kể cả tập rỗng, có XOR bằng 0), tính XOR của các phần tử trong tập con đó. Hãy trả về tổng của tất cả các giá trị XOR này.

### Cách nghĩ

- **Ngây thơ:** liệt kê 2^n tập con bằng quay lui hoặc mặt nạ bit, tính XOR từng tập. Với n ≤ 12 chỉ có 4096 tập, hoàn toàn chạy được: O(2^n · n), hoặc O(2^n) nếu XOR dần khi quay lui.
- **Câu hỏi để đi xa hơn:** tổng của nhiều số có thể tách theo **từng bit**: tổng = Σ (giá trị bit × số tập con có bit đó bật trong XOR). Vậy với một bit cố định, bao nhiêu tập con có XOR bật bit đó?
- Nếu **không** phần tử nào có bit đó: XOR không bao giờ bật nó, đóng góp 0.
- Nếu **có ít nhất một** phần tử `a` có bit đó: ghép cặp mỗi tập con `S` với tập `S` đã thêm/bớt `a`. Hai tập trong một cặp có XOR khác nhau đúng ở các bit của `a`, nên đúng một tập bật bit đang xét. Vậy bit bật trong **đúng một nửa**: `2^(n-1)` tập con.
- Các bit "có mặt ở ít nhất một phần tử" chính là các bit của **OR toàn mảng**. Đáp án: `(OR của mọi phần tử) × 2^(n-1)`.

### Kiến thức cần có trước

- Phép XOR, OR và dịch bit.
- Liệt kê tập con bằng quay lui hoặc mặt nạ bit, như [78. Subsets](09-quay-lui.md#p0078).
- Kỹ thuật "tách theo từng bit" để tính tổng.

### Ý tưởng và sơ đồ

Ví dụ `nums = [5, 1, 6]` (nhị phân 101, 001, 110). OR = 111 = 7, `n = 3`, đáp án `7 × 4 = 28`.

```mermaid
flowchart TD
    B0["Bit 1 (giá trị 1): có ở 5 và 1<br/>bật trong 4 trên 8 tập con<br/>đóng góp 1 × 4"]
    B1["Bit 2 (giá trị 2): có ở 6<br/>bật trong 4 tập con<br/>đóng góp 2 × 4"]
    B2["Bit 3 (giá trị 4): có ở 5 và 6<br/>bật trong 4 tập con<br/>đóng góp 4 × 4"]
    B0 --> S(["Tổng = (1 + 2 + 4) × 4 = 28"])
    B1 --> S
    B2 --> S
```

Lập luận ghép cặp cho một bit có mặt ở phần tử `a`:

```mermaid
flowchart LR
    S1["Tập S<br/>(không chứa a)"] -- "thêm a" --> S2["Tập S ∪ {a}"]
    S1 --> X1["XOR(S)"]
    S2 --> X2["XOR(S) ^ a"]
    X1 --> R["Bit đang xét bật<br/>ở đúng một trong hai"]
    X2 --> R
```

### Các bước giải

1. OR tất cả phần tử lại, được `bits`.
2. Trả về `bits` dịch trái `n - 1` vị trí (tức nhân `2^(n-1)`).

### Độ phức tạp

- **Thời gian:** O(n), một lượt OR.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tách theo bit**: tổng của các giá trị XOR/AND/OR thường tính được độc lập trên từng bit.
- **Ghép cặp để đếm**: chứng minh "đúng một nửa" bằng song ánh (thêm/bớt một phần tử cố định) là lập luận tổ hợp rất hay dùng.
- Lời giải liệt kê 2^n vẫn đáng viết để kiểm tra công thức trên dữ liệu nhỏ.
- Với `n` lớn, `2^(n-1)` có thể tràn: cần modulo hoặc số nguyên lớn.

### Bài nâng cao gợi ý

- [78. Subsets](09-quay-lui.md#p0078): liệt kê tập con, nền tảng của lời giải ngây thơ.
- [1835. Find XOR Sum of All Pairs Bitwise AND](#p1835): tách theo bit và dùng tính phân phối của AND với XOR.
- [421. Maximum XOR of Two Numbers in an Array](16-cay-tien-to-trie.md#p0421): suy nghĩ theo từng bit từ cao xuống thấp.

### Bài liên quan (cùng tag)

- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Backtracking, Bit Manipulation, Math)
- [1467. Probability of a Two Boxes Having The Same Number of Distinct Balls](#p1467) (Array, Backtracking, Combinatorics, Math)
- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Backtracking, Bit Manipulation, Enumeration)
- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Array, Backtracking, Bit Manipulation, Math)
- [2044. Count Number of Maximum Bitwise-OR Subsets](#p2044) (Array, Backtracking, Bit Manipulation, Enumeration)
- [78. Subsets](09-quay-lui.md#p0078) (Array, Backtracking, Bit Manipulation)

---

## <a id="p1884"></a>1884. Egg Drop With 2 Eggs and N Floors

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/) · [Lời giải 4 ngôn ngữ](../../medium/1884-egg-drop-with-2-eggs-and-n-floors/)

### Bài toán hỏi gì

Có hai quả trứng giống nhau và một toà nhà `n` tầng. Tồn tại một tầng ngưỡng: thả từ tầng cao hơn thì trứng vỡ, từ tầng đó trở xuống thì không. Hãy tìm số lần thả ít nhất đủ để chắc chắn xác định được tầng ngưỡng trong trường hợp xấu nhất.

### Cách nghĩ

- **Chỉ có một quả trứng:** bắt buộc thử từ tầng 1 đi lên, tốn `n` lần. Đây chính là vai trò của quả thứ hai sau khi quả thứ nhất vỡ.
- **Chia đều?** Thả quả thứ nhất mỗi 10 tầng: tối đa khoảng `n/10 + 9` lần. Tốt hơn, nhưng bước nhảy cố định khiến các lần thả muộn bị "lỗ": càng lên cao ta đã tiêu nhiều lượt, nhưng đoạn phải dò tuyến tính vẫn dài như cũ.
- **Đặt câu hỏi ngược:** thay vì "n tầng cần bao nhiêu lần", hỏi **"có k lần thả thì phủ được tối đa bao nhiêu tầng?"**.
  - Lần thả đầu phải ở tầng `≤ k`: nếu vỡ, quả còn lại dò các tầng bên dưới với `k - 1` lượt.
  - Nếu không vỡ, còn `k - 1` lượt: bước tiếp theo được nhảy `k - 1` tầng, rồi `k - 2`, ...
  - Tổng số tầng phủ được: `k + (k - 1) + ... + 1 = k(k + 1) / 2`.
- Đáp án là `k` nhỏ nhất để `k(k + 1) / 2 ≥ n`. Bước nhảy **giảm dần** giữ cho trường hợp xấu nhất luôn bằng `k` ở mọi nhánh, đó là lý do nó tối ưu.
- Cách quy hoạch động trực tiếp `f(n) = min over x của 1 + max(x - 1, f(n - x))` cũng cho cùng đáp án, nhưng tốn O(n²).

### Kiến thức cần có trước

- Phân tích trường hợp xấu nhất (minimax): chọn hành động để kết quả tệ nhất là nhỏ nhất.
- Tổng cấp số cộng `1 + 2 + ... + k = k(k + 1) / 2`.
- Quy hoạch động cơ bản, như [70. Climbing Stairs](10-quy-hoach-dong.md#p0070).

### Ý tưởng và sơ đồ

Chiến lược với `k = 4` lần thả phủ được 4 + 3 + 2 + 1 = 10 tầng:

```mermaid
flowchart TD
    A{"Thả quả 1 ở tầng 4"} -- "Vỡ" --> A1["Quả 2 thử tầng 1, 2, 3<br/>tổng tối đa 4 lần"]
    A -- "Không vỡ" --> B{"Thả quả 1 ở tầng 7"}
    B -- "Vỡ" --> B1["Quả 2 thử tầng 5, 6<br/>tổng tối đa 4 lần"]
    B -- "Không vỡ" --> C{"Thả quả 1 ở tầng 9"}
    C -- "Vỡ" --> C1["Quả 2 thử tầng 8<br/>tổng tối đa 4 lần"]
    C -- "Không vỡ" --> D["Thả ở tầng 10<br/>tổng tối đa 4 lần"]
```

Tìm `k` bằng cách cộng dồn:

```mermaid
flowchart LR
    S["k = 0, covered = 0"] --> L{"covered < n?"}
    L -- "Có" --> U["k = k + 1<br/>covered = covered + k"]
    U --> L
    L -- "Không" --> R(["Trả về k"])
```

Với `n = 100`: 13 lượt chỉ phủ 91 tầng, 14 lượt phủ 105 tầng, nên đáp án là 14.

### Các bước giải

1. `k = 0`, `covered = 0`.
2. Trong khi `covered < n`: tăng `k`, cộng `k` vào `covered`.
3. Trả về `k`.

### Độ phức tạp

- **Thời gian:** O(√n), vì `covered` tăng theo bình phương của `k`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Đảo câu hỏi**: "với ngân sách k thì làm được bao nhiêu?" thường dễ hơn "cần bao nhiêu để làm được n?".
- Trong bài minimax, chiến lược tốt cân bằng mọi nhánh để nhánh xấu nhất không vượt trội.
- Cùng một bài có thể giải bằng DP O(n²) hoặc công thức; hiểu DP giúp tin vào công thức.

### Bài nâng cao gợi ý

- [887. Super Egg Drop](10-quy-hoach-dong.md#p0887): tổng quát hoá với k quả trứng, dùng đúng cách đảo câu hỏi "m lần thả phủ được bao nhiêu tầng".
- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441): tìm k lớn nhất với `k(k + 1) / 2 ≤ n`, cùng phép tính tổng cấp số cộng.
- [375. Guess Number Higher or Lower II](10-quy-hoach-dong.md#p0375): minimax trên khoảng, quy hoạch động theo trường hợp xấu nhất.

### Bài liên quan (cùng tag)

- [62. Unique Paths](10-quy-hoach-dong.md#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](10-quy-hoach-dong.md#p0070) (Dynamic Programming, Math)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Dynamic Programming, Math)
- [233. Number of Digit One](#p0233) (Dynamic Programming, Math)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math)
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264) (Dynamic Programming, Math)

---

## <a id="p1886"></a>1886. Determine Whether Matrix Can Be Obtained By Rotation

**Độ khó:** Dễ · **Tag:** Array, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/) · [Lời giải 4 ngôn ngữ](../../easy/1886-determine-whether-matrix-can-be-obtained-by-rotation/)

### Bài toán hỏi gì

Cho hai ma trận vuông chỉ gồm 0 và 1, cùng kích thước. Hỏi có thể xoay ma trận thứ nhất một số lần, mỗi lần 90 độ, để nó trùng với ma trận thứ hai hay không.

### Cách nghĩ

- **Quan sát đầu tiên:** xoay 4 lần 90 độ thì quay về chỗ cũ, nên chỉ có **4 trạng thái** cần kiểm tra: 0, 90, 180, 270 độ.
- **Cách thẳng:** xoay thật ma trận (chuyển vị rồi đảo từng hàng, như [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048)), so sánh, lặp 4 lần. Đúng và đủ nhanh, nhưng phải sửa ma trận đầu vào hoặc tạo bản sao.
- **Câu hỏi hay hơn:** sau khi xoay, ô `(i, j)` lấy giá trị từ ô nào của ma trận gốc? Nếu có công thức, ta so sánh trực tiếp mà không cần xoay.
  - Xoay 90 độ theo chiều kim đồng hồ: ô `(i, j)` lấy từ `(n-1-j, i)`.
  - Xoay 180 độ: lấy từ `(n-1-i, n-1-j)`.
  - Xoay 270 độ: lấy từ `(j, n-1-i)`.
- Duyệt lưới một lần, giữ **bốn cờ**, mỗi cờ ứng với một góc xoay; ô nào sai thì tắt cờ của góc đó. Còn cờ nào sống thì trả về đúng.

### Kiến thức cần có trước

- Duyệt ma trận hai chiều theo chỉ số.
- Phép xoay ma trận, đặc biệt là [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (xoay tại chỗ).
- Cách suy ra công thức chỉ số: thử với vài ô góc của ma trận 2×2 hoặc 3×3.

### Ý tưởng và sơ đồ

Cách nhớ công thức xoay 90 độ: hàng đầu tiên của kết quả là **cột đầu tiên của ma trận gốc đọc từ dưới lên**. Với ma trận 2×2:

```mermaid
flowchart LR
    subgraph G["Ma trận gốc"]
        a["(0,0) = a"]
        b["(0,1) = b"]
        c["(1,0) = c"]
        d["(1,1) = d"]
    end
    subgraph X["Sau khi xoay 90 độ"]
        p["(0,0) = c"]
        q["(0,1) = a"]
        r["(1,0) = d"]
        s["(1,1) = b"]
    end
    c --> p
    a --> q
    d --> r
    b --> s
```

Ví dụ ô kết quả `(0, 0)` lấy từ `(n-1-0, 0) = (1, 0)`, đúng là `c`.

Luồng kiểm tra bốn góc cùng lúc:

```mermaid
flowchart TD
    S["ok = [true, true, true, true]"] --> L["Xét ô (i, j), t = target[i][j]"]
    L --> C["So t với 4 ô nguồn:<br/>mat[i][j], mat[n-1-j][i],<br/>mat[n-1-i][n-1-j], mat[j][n-1-i]"]
    C --> F["Ô nguồn nào khác t thì tắt cờ của góc đó"]
    F --> Q{"Còn ô chưa xét?"}
    Q -- "Còn" --> L
    Q -- "Hết" --> R(["Trả về: có cờ nào còn true không"])
```

### Các bước giải

1. Khởi tạo bốn cờ là đúng.
2. Duyệt mọi ô `(i, j)`; so `target[i][j]` với bốn ô nguồn theo công thức, tắt cờ tương ứng nếu khác.
3. Trả về đúng nếu còn ít nhất một cờ đúng.

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô được xét một lần cho cả bốn góc.
- **Bộ nhớ:** O(1), không tạo bản sao ma trận.

### Sau bài này bạn nên biết

- Ba công thức chỉ số cho xoay 90, 180, 270 độ; nhớ cách tự suy ra bằng ví dụ 2×2.
- **So sánh qua công thức chỉ số** thay vì tạo bản sao đã biến đổi: tiết kiệm bộ nhớ và không phá đầu vào.
- Phép lật (đối xứng gương) không phải phép xoay; đừng nhầm hai loại biến đổi này.

### Bài nâng cao gợi ý

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048): xoay ma trận tại chỗ bằng chuyển vị rồi đảo hàng.
- [867. Transpose Matrix](12-ma-tran-khoang-mo-phong.md#p0867): phép chuyển vị, nửa đầu của phép xoay.
- [1914. Cyclically Rotating a Grid](12-ma-tran-khoang-mo-phong.md#p1914): xoay từng lớp viền của lưới chữ nhật, khó hơn về chỉ số.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Matrix)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Matrix)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Matrix)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Matrix)

---

## <a id="p1915"></a>1915. Number of Wonderful Substrings

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-wonderful-substrings/) · [Lời giải 4 ngôn ngữ](../../medium/1915-number-of-wonderful-substrings/)

### Bài toán hỏi gì

Một chuỗi chỉ gồm các chữ `a` tới `j`. Đếm số chuỗi con khác rỗng mà trong đó **nhiều nhất một** chữ cái xuất hiện số lẻ lần.

### Cách nghĩ

- **Ngây thơ:** duyệt mọi chuỗi con O(n²), mỗi chuỗi đếm tần suất. Với n = 10^5 thì 5·10^9 chuỗi con, không khả thi.
- **Câu hỏi mở khóa 1:** ta có thật sự cần biết mỗi chữ xuất hiện **bao nhiêu** lần không? Không, chỉ cần biết **chẵn hay lẻ**. Mười chữ cái, mười bit chẵn/lẻ: gói gọn trong một **bitmask 10 bit**.
- **Câu hỏi mở khóa 2:** chẵn/lẻ của một đoạn tính từ tiền tố thế nào? Giống tổng tiền tố, nhưng phép "trừ" ở đây là **XOR**: mask của đoạn `(i, j]` bằng `P[i] XOR P[j]`.
- Đoạn "tuyệt vời" khi `P[i] XOR P[j]` bằng 0 (mọi chữ chẵn) hoặc chỉ có một bit (đúng một chữ lẻ). Tức là: `P[i] = P[j]` hoặc `P[i] = P[j] XOR (1 << c)` với `c` từ 0 tới 9.
- Vậy khi đứng ở tiền tố `j`, chỉ cần **đếm số tiền tố trước đó** có mask bằng một trong 11 giá trị trên. Đây chính là mẫu "tổng tiền tố + bảng đếm" của [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560), thay phép cộng bằng XOR.
- Chỉ có 2^10 = 1024 mask, nên bảng đếm là một mảng nhỏ thay cho bảng băm.

### Kiến thức cần có trước

- Tổng tiền tố kết hợp bảng đếm: [1. Two Sum](01-mang-va-bang-bam.md#p0001) và [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560).
- Phép XOR: `x XOR x = 0`, XOR với `1 << c` lật đúng bit `c`.
- Biểu diễn tập hợp nhỏ bằng bitmask.

### Ý tưởng và sơ đồ

Duyệt `word = "aba"`, bit 0 là `a`, bit 1 là `b`. Bảng `count` ban đầu chỉ có tiền tố rỗng (mask 0):

```mermaid
flowchart TD
    S["count = {00: 1}"] --> A["đọc 'a': mask = 01<br/>cộng count[01] = 0<br/>cộng count[00] (lật a) = 1<br/>tổng = 1"]
    A --> B["đọc 'b': mask = 11<br/>cộng count[11] = 0, count[10] = 0, count[01] = 1<br/>tổng = 2"]
    B --> C["đọc 'a': mask = 10<br/>cộng count[10] = 0, count[11] = 1, count[00] = 1<br/>tổng = 4"]
    C --> R(["Kết quả 4:<br/>'a', 'b', 'a', 'aba'"])
```

Mỗi bước gồm ba việc cố định:

```mermaid
flowchart LR
    X["Đọc ký tự c"] --> Y["mask ^= 1 << c"]
    Y --> Z["total += count[mask]<br/>+ Σ count[mask ^ (1 << j)], j = 0..9"]
    Z --> W["count[mask] += 1"]
    W --> X
```

### Các bước giải

1. Khởi tạo mảng `count` cỡ 1024, `count[0] = 1` (tiền tố rỗng), `mask = 0`, `total = 0`.
2. Với mỗi ký tự, lật bit tương ứng trong `mask`.
3. Cộng `count[mask]` và `count[mask XOR (1 << j)]` cho `j = 0..9` vào `total`.
4. Tăng `count[mask]`.
5. Trả về `total` (cần kiểu 64 bit trong C# vì kết quả có thể vượt 2^31).

### Độ phức tạp

- **Thời gian:** O(10 · n), mỗi ký tự kiểm tra 11 mask.
- **Bộ nhớ:** O(2^10), không phụ thuộc n.

### Sau bài này bạn nên biết

- **Chẵn/lẻ + nhiều loại phần tử = bitmask**, và "tổng tiền tố" của chẵn/lẻ là **XOR tiền tố**.
- Mẫu "đếm số cặp tiền tố thỏa điều kiện" chỉ cần đổi phép so sánh: bằng nhau, hoặc khác đúng một bit.
- Nhớ đếm **tiền tố rỗng** (`count[0] = 1`), nếu không sẽ bỏ sót các chuỗi con bắt đầu từ đầu chuỗi.
- Kết quả là số cặp, có thể tới khoảng n²/2: chú ý tràn số.

### Bài nâng cao gợi ý

- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): cùng XOR tiền tố, nhưng tìm độ dài dài nhất thay vì đếm.
- [1542. Find Longest Awesome Substring](10-quy-hoach-dong.md#p1542): phiên bản "dài nhất" của đúng điều kiện này (hoán vị thành palindrome).
- [1177. Can Make Palindrome from Substring](#p1177): dùng mask chẵn/lẻ tiền tố để trả lời nhiều truy vấn.
- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): mẫu gốc tổng tiền tố + bảng đếm.

### Bài liên quan (cùng tag)

- [1177. Can Make Palindrome from Substring](#p1177) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1930. Unique Length-3 Palindromic Subsequences](02-hai-con-tro.md#p1930) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Table, String)
- [389. Find the Difference](#p0389) (Bit Manipulation, Hash Table, String)

---

## <a id="p1916"></a>1916. Count Ways to Build Rooms in an Ant Colony

**Độ khó:** Khó · **Tag:** Array, Math, Dynamic Programming, Tree, Depth-First Search, Graph Theory, Topological Sort, Combinatorics, DP on Trees, Fermat's Little Theorem · [Đề bài trên LeetCode](https://leetcode.com/problems/count-ways-to-build-rooms-in-an-ant-colony/) · [Lời giải 4 ngôn ngữ](../../hard/1916-count-ways-to-build-rooms-in-an-ant-colony/)

### Bài toán hỏi gì

Các phòng tạo thành một cây gốc ở phòng 0: mỗi phòng chỉ xây được sau khi phòng cha của nó đã xây. Đếm số thứ tự xây tất cả các phòng (theo modulo 10^9 + 7).

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi hoán vị và kiểm tra: n! hoán vị, vô vọng.
- **Nhận diện:** đây là bài **đếm số thứ tự topo của một cây**. Với đồ thị tổng quát bài này rất khó, nhưng cấu trúc cây làm nó dễ.
- **Cách 1: quy hoạch động trên cây.** Giả sử đã biết số cách xây mỗi cây con của nút `u`. Các cây con độc lập nhau, nên số cách **trộn** các dãy của chúng là hệ số đa thức: `(s1 + s2 + ...)! / (s1! · s2! · ...)`. Nhân với số cách của từng cây con, rồi đặt `u` lên đầu.
- **Cách 2: nhìn bằng xác suất** cho ra công thức gọn hơn hẳn. Chọn ngẫu nhiên một hoán vị của n phòng. Hoán vị hợp lệ khi và chỉ khi **mỗi phòng đứng đầu trong cây con của nó**. Với phòng có cây con cỡ `s`, xác suất đó là `1/s`, và các sự kiện này độc lập. Vậy:
  `đáp án = n! / (size(0) · size(1) · ... · size(n-1))`.
- Khai triển cách 1 rồi rút gọn cũng ra đúng công thức này: các giai thừa trung gian triệt tiêu nhau.
- Phép chia modulo số nguyên tố là nhân với **nghịch đảo modulo** (định lý Fermat nhỏ, hoặc bảng nghịch đảo tuyến tính).
- Cây có thể là một chuỗi dài 10^5 nút: tránh đệ quy, tính kích thước cây con bằng **thứ tự BFS đi ngược**.

### Kiến thức cần có trước

- Sắp xếp topo: [207. Course Schedule](14-do-thi-bfs-dfs.md#p0207) và [210. Course Schedule II](14-do-thi-bfs-dfs.md#p0210).
- Tổ hợp: hoán vị, hệ số nhị thức và đa thức, như trong [62. Unique Paths](10-quy-hoach-dong.md#p0062).
- Nghịch đảo modulo theo định lý Fermat nhỏ và lũy thừa nhanh, như [50. Pow(x, n)](#p0050).
- Tính kích thước cây con.

### Ý tưởng và sơ đồ

Với `prevRoom = [-1, 0, 0, 1, 2]`: phòng 0 có con 1 và 2, phòng 1 có con 3, phòng 2 có con 4.

```mermaid
flowchart TD
    R["0<br/>size = 5"] --> A["1<br/>size = 2"]
    R --> B["2<br/>size = 2"]
    A --> C["3<br/>size = 1"]
    B --> D["4<br/>size = 1"]
```

Áp công thức: `5! / (5 · 2 · 2 · 1 · 1) = 120 / 20 = 6`. Kiểm tra bằng quy hoạch động: hai cây con `{1, 3}` và `{2, 4}` mỗi cây chỉ có 1 cách, trộn hai dãy dài 2 có `4! / (2! · 2!) = 6` cách. Khớp.

Luồng tính toán không đệ quy:

```mermaid
flowchart LR
    P["prevRoom"] --> CH["Danh sách con"]
    CH --> O["Thứ tự BFS từ 0<br/>(cha trước con)"]
    O --> SZ["Duyệt ngược BFS:<br/>size[cha] += size[con]"]
    SZ --> INV["Bảng nghịch đảo inv[1..n]"]
    INV --> ANS(["n! · Π inv[size[u]] mod p"])
```

### Các bước giải

1. Dựng danh sách con từ `prevRoom`.
2. Lấy thứ tự BFS từ phòng 0. Duyệt ngược thứ tự này, cộng kích thước mỗi phòng vào phòng cha (mỗi phòng khởi đầu bằng 1).
3. Tính `inv[i]` cho `i = 1..n` bằng công thức `inv[i] = -(p / i) · inv[p mod i] mod p`.
4. Tính `n! mod p`, rồi nhân với `inv[size[u]]` cho mọi phòng `u`.
5. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n): BFS, một lượt cộng kích thước, bảng nghịch đảo tuyến tính.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- **Số thứ tự topo của cây = n! / Π kích thước cây con**, một công thức đáng nhớ (công thức "móc câu" cho cây).
- Lập luận **xác suất đối xứng** ("mỗi nút phải đứng đầu cây con của nó") thường thay được cả một quy hoạch động dài.
- Chia modulo bằng **nghịch đảo**; bảng nghịch đảo tuyến tính nhanh hơn gọi lũy thừa nhanh n lần.
- Cây sâu 10^5 sẽ làm tràn ngăn xếp đệ quy ở Python/JS: dùng **BFS rồi duyệt ngược**.
- Trong JS, tích hai số dư cỡ 10^9 vượt 2^53: tách phép nhân hoặc dùng `BigInt`.

### Bài nâng cao gợi ý

- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569): cũng đếm cách trộn hai cây con bằng tổ hợp.
- [210. Course Schedule II](14-do-thi-bfs-dfs.md#p0210): tìm một thứ tự topo, bước nền tảng trước khi đếm.
- [62. Unique Paths](10-quy-hoach-dong.md#p0062): tổ hợp cơ bản, cách trộn hai dãy bước đi.
- [1922. Count Good Numbers](#p1922): luyện lũy thừa nhanh modulo, công cụ để tính nghịch đảo.

### Bài liên quan (cùng tag)

- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Combinatorics, Dynamic Programming, Fermat's Little Theorem, Math, Tree)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Depth-First Search, Dynamic Programming, Graph Theory, Topological Sort)
- [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834) (DP on Trees, Depth-First Search, Dynamic Programming, Graph Theory, Tree)
- [1728. Cat and Mouse II](14-do-thi-bfs-dfs.md#p1728) (Array, Dynamic Programming, Graph Theory, Math, Topological Sort)
- [1735. Count Ways to Make Array With Product](#p1735) (Array, Combinatorics, Dynamic Programming, Fermat's Little Theorem, Math)
- [124. Binary Tree Maximum Path Sum](13-cay-nhi-phan.md#p0124) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p1922"></a>1922. Count Good Numbers

**Độ khó:** Trung bình · **Tag:** Math, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/count-good-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/1922-count-good-numbers/)

### Bài toán hỏi gì

Đếm số xâu chữ số dài `n` (cho phép số 0 ở đầu) sao cho chữ số ở vị trí chẵn là số chẵn, chữ số ở vị trí lẻ là số nguyên tố. Kết quả lấy modulo 10^9 + 7, và `n` có thể lớn tới 10^15.

### Cách nghĩ

- **Ngây thơ:** sinh mọi xâu rồi kiểm tra: 10^n xâu, không tưởng.
- **Câu hỏi mở khóa:** lựa chọn ở một vị trí có ảnh hưởng tới vị trí khác không? **Không**. Các vị trí độc lập, nên dùng **quy tắc nhân**:
  - vị trí chẵn (0, 2, 4, ...) có 5 lựa chọn: 0, 2, 4, 6, 8;
  - vị trí lẻ (1, 3, 5, ...) có 4 lựa chọn: 2, 3, 5, 7.
- Có `ceil(n/2)` vị trí chẵn và `floor(n/2)` vị trí lẻ, nên đáp án là `5^ceil(n/2) · 4^floor(n/2) mod p`.
- Vấn đề còn lại: số mũ cỡ 5·10^14, nhân lặp là quá chậm. Công cụ chuẩn là **lũy thừa nhanh** (bình phương liên tiếp): O(log n) phép nhân.

### Kiến thức cần có trước

- Quy tắc nhân trong tổ hợp.
- Lũy thừa nhanh: [50. Pow(x, n)](#p0050).
- Số học modulo: `(a · b) mod p = ((a mod p) · (b mod p)) mod p`.

### Ý tưởng và sơ đồ

Lũy thừa nhanh dựa trên biểu diễn nhị phân của số mũ. Ví dụ tính `5^5` với `5 = 101₂`:

```mermaid
flowchart TD
    S["result = 1, base = 5, exp = 5 (101₂)"] --> A["bit cuối = 1: result = 5<br/>base = 25, exp = 2"]
    A --> B["bit cuối = 0: giữ result = 5<br/>base = 625, exp = 1"]
    B --> C["bit cuối = 1: result = 5 · 625 = 3125<br/>exp = 0"]
    C --> R(["5^5 = 3125"])
```

Toàn bộ lời giải:

```mermaid
flowchart LR
    N["n"] --> E["số vị trí chẵn = (n + 1) / 2"]
    N --> O["số vị trí lẻ = n / 2"]
    E --> P1["5^chẵn mod p<br/>(lũy thừa nhanh)"]
    O --> P2["4^lẻ mod p<br/>(lũy thừa nhanh)"]
    P1 --> M(["tích mod p"])
    P2 --> M
```

### Các bước giải

1. Tính `even = (n + 1) / 2` và `odd = n / 2` (chia nguyên).
2. Viết hàm `power(base, exp)`: khi `exp > 0`, nếu bit cuối là 1 thì nhân `base` vào kết quả; bình phương `base`; dịch `exp` sang phải.
3. Trả về `power(5, even) · power(4, odd) mod p`.

### Độ phức tạp

- **Thời gian:** O(log n), khoảng 50 vòng lặp cho mỗi lũy thừa.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Vị trí độc lập → quy tắc nhân**; bài đếm thường rút về một công thức đóng.
- **Lũy thừa nhanh** là công cụ bắt buộc khi số mũ lớn, và cũng là cách tính nghịch đảo modulo theo Fermat.
- Tràn số: tích hai số dư cỡ 10^9 vượt 2^31 (cần `long` trong C#) và vượt 2^53 (cần `BigInt` trong JS/TS).
- `n` tới 10^15 không vừa `int`: tham số phải là `long` trong C#.

### Bài nâng cao gợi ý

- [50. Pow(x, n)](#p0050): lũy thừa nhanh nguyên bản, với số mũ âm.
- [372. Super Pow](#p0372): lũy thừa modulo với số mũ cho dưới dạng mảng chữ số.
- [1916. Count Ways to Build Rooms in an Ant Colony](#p1916): tổ hợp modulo cần nghịch đảo, tức là cần lũy thừa nhanh.
- [1680. Concatenation of Consecutive Binary Numbers](#p1680): số học modulo với số rất lớn ghép từ nhiều phần.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [50. Pow(x, n)](#p0050) (Math, Recursion)
- [60. Permutation Sequence](#p0060) (Math, Recursion)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Recursion)
- [231. Power of Two](#p0231) (Math, Recursion)
- [233. Number of Digit One](#p0233) (Math, Recursion)

---

## <a id="p1923"></a>1923. Longest Common Subpath

**Độ khó:** Khó · **Tag:** Array, Binary Search, Rolling Hash, Suffix Array, Hash Function, Suffix Automaton, Suffix Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-common-subpath/) · [Lời giải 4 ngôn ngữ](../../hard/1923-longest-common-subpath/)

### Bài toán hỏi gì

Mỗi người bạn đi một con đường, là một dãy các thành phố. Tìm độ dài lớn nhất của một **đoạn liên tiếp** các thành phố xuất hiện trong **mọi** con đường (0 nếu không có).

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn con của con đường ngắn nhất (O(m²) đoạn), mỗi đoạn tìm trong mọi đường khác. Tổng độ dài tới 10^5 nên quá chậm.
- **Câu hỏi mở khóa 1: đáp án có tính đơn điệu không?** Có. Nếu mọi đường chung một đoạn dài `L`, cắt bớt thành phố cuối thì vẫn chung một đoạn dài `L - 1`. Tính chất "có/không" đơn điệu theo `L` → **tìm kiếm nhị phân trên đáp án**.
- **Câu hỏi mở khóa 2: với `L` cố định, kiểm tra thế nào cho nhanh?** Cần so sánh các đoạn dài `L` giữa các đường. So sánh trực tiếp tốn O(L) mỗi lần; thay vào đó, biến mỗi đoạn thành một **mã băm** và so sánh mã. **Băm lăn (rolling hash)** cho phép tính mã của cửa sổ kế tiếp trong O(1): bỏ phần tử ra, thêm phần tử vào.
- Kiểm tra `L`: lấy tập mã băm các cửa sổ của đường ngắn nhất, rồi lần lượt **giao** với tập mã của từng đường khác. Còn sót lại phần tử nào thì `L` khả thi.
- **Va chạm băm:** hai đoạn khác nhau có thể trùng mã. Dùng **hai** hàm băm với modulo khác nhau, ghép thành một khóa, xác suất va chạm trở nên không đáng kể.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên đáp án: [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) và [875. Koko Eating Bananas](08-tim-kiem-nhi-phan.md#p0875).
- Băm đa thức và băm lăn, như trong [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187).
- Phép toán tập hợp (giao).

### Ý tưởng và sơ đồ

Băm lăn của cửa sổ dài `L` với cơ số `B`: `h = x₀·B^(L-1) + x₁·B^(L-2) + ... + x_(L-1)`. Trượt cửa sổ sang phải một bước:

```mermaid
flowchart LR
    H["h của cửa sổ [i - L, i)"] --> M["h = h · B + x_i<br/>(thêm phần tử mới)"]
    M --> S["h = h - x_(i-L) · B^L<br/>(bỏ phần tử cũ)"]
    S --> N(["h của cửa sổ (i - L, i]<br/>mọi phép tính mod M"])
```

Tìm kiếm nhị phân bao ngoài phép kiểm tra. Ví dụ ba đường `[0,1,2,3,4]`, `[2,3,4]`, `[4,0,1,2,3]`:

```mermaid
flowchart TD
    A["lo = 0, hi = 3 (đường ngắn nhất dài 3)"] --> B["mid = 2: các đoạn dài 2 của [2,3,4]: {23, 34}<br/>giao với [0,1,2,3,4]: {23, 34}<br/>giao với [4,0,1,2,3]: {23} → khả thi"]
    B --> C["lo = 2, mid = 3: đoạn [2,3,4]<br/>không có trong [4,0,1,2,3] → không khả thi"]
    C --> D(["hi = 2, lo = hi = 2: đáp án 2"])
```

### Các bước giải

1. Sắp xếp các đường theo độ dài; đáp án nằm trong `[0, độ dài đường ngắn nhất]`.
2. Hàm `common(L)`: tính tập khóa các cửa sổ dài `L` của đường ngắn nhất; với mỗi đường khác, chỉ giữ những khóa của nó đã có trong tập. Tập rỗng thì trả về false sớm.
3. Mỗi khóa ghép từ hai mã băm `h1 · M2 + h2` với hai modulo khác nhau.
4. Tìm kiếm nhị phân: `mid = (lo + hi + 1) / 2`; nếu `common(mid)` thì `lo = mid`, ngược lại `hi = mid - 1`.
5. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(S · log m) kỳ vọng, với `S` là tổng độ dài các đường và `m` là độ dài đường ngắn nhất.
- **Bộ nhớ:** O(m) cho tập khóa.

### Sau bài này bạn nên biết

- **Tìm kiếm nhị phân trên đáp án + bài toán kiểm tra** là bộ đôi mạnh khi câu hỏi "dài nhất / lớn nhất" có tính đơn điệu.
- **Băm lăn** biến so sánh đoạn O(L) thành O(1); luôn tính phép trừ theo modulo cho đúng (cộng `M` trước khi lấy dư trong JS/C#).
- Dùng **hai modulo** để giảm va chạm. Trong JS, chọn modulo dưới 2^26 để tích và khóa ghép vẫn chính xác trong số thực 64 bit.
- Bắt đầu từ đường ngắn nhất để tập ứng viên nhỏ nhất ngay từ đầu.
- Các cách khác (mảng hậu tố, automaton hậu tố) cũng giải được nhưng phức tạp hơn nhiều.

### Bài nâng cao gợi ý

- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044): cùng bộ đôi tìm kiếm nhị phân + băm lăn trên một chuỗi.
- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718): đoạn chung dài nhất của hai mảng, giải được bằng quy hoạch động hoặc băm.
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187): nhập môn băm cửa sổ độ dài cố định.
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028): tìm chuỗi con, nơi thuật toán Rabin-Karp (băm lăn) ra đời.

### Bài liên quan (cùng tag)

- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044) (Binary Search, Hash Function, Rolling Hash, Suffix Array, Suffix Automaton, Suffix Tree)
- [1316. Distinct Echo Substrings](04-xu-ly-chuoi.md#p1316) (Hash Function, Rolling Hash, Suffix Array, Suffix Automaton, Suffix Tree)
- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718) (Array, Binary Search, Hash Function, Rolling Hash)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array, Binary Search)
- [33. Search in Rotated Sorted Array](08-tim-kiem-nhi-phan.md#p0033) (Array, Binary Search)
- [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034) (Array, Binary Search)

---

## <a id="p1925"></a>1925. Count Square Sum Triples

**Độ khó:** Dễ · **Tag:** Math, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/count-square-sum-triples/) · [Lời giải 4 ngôn ngữ](../../easy/1925-count-square-sum-triples/)

### Bài toán hỏi gì

Đếm số bộ ba số nguyên `(a, b, c)` có thứ tự, mỗi số từ 1 tới `n`, thỏa `a² + b² = c²` (bộ ba Pythagoras).

### Cách nghĩ

- **Ngây thơ:** ba vòng lặp lồng nhau cho `a`, `b`, `c`: O(n³). Với `n = 250` vẫn chạy được (khoảng 1.5·10^7 phép thử), nhưng có thể làm tốt hơn dễ dàng.
- **Câu hỏi mở khóa:** khi đã chọn `a` và `b`, còn bao nhiêu lựa chọn cho `c`? **Chỉ một**: `c` bị ép phải bằng `sqrt(a² + b²)`. Không cần vòng lặp thứ ba, chỉ cần kiểm tra `a² + b²` có phải **số chính phương** không và căn của nó có không vượt `n`.
- Bộ ba có thứ tự, nên `(3, 4, 5)` và `(4, 3, 5)` được đếm riêng; duyệt mọi cặp `(a, b)` tự nhiên đếm đúng cả hai.
- Lưu ý kiểm tra số chính phương bằng số nguyên: lấy căn làm tròn rồi bình phương lại so sánh, tránh tin trực tiếp vào số thực.

### Kiến thức cần có trước

- Kiểm tra số chính phương: [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) (căn bậc hai nguyên).
- Nguyên tắc "cố định một số biến, biến còn lại bị ép" trong liệt kê.

### Ý tưởng và sơ đồ

Mỗi cặp `(a, b)` đi qua cùng một phép kiểm tra:

```mermaid
flowchart TD
    P["Cặp (a, b)"] --> S["s = a² + b²<br/>c = round(sqrt(s))"]
    S --> Q{"c · c = s<br/>và c ≤ n?"}
    Q -- "Có" --> Y(["Đếm thêm 1"])
    Q -- "Không" --> N(["Bỏ qua"])
```

Với `n = 5`, chỉ có hai cặp thỏa:

```mermaid
flowchart LR
    A["(3, 4): s = 25, c = 5 ≤ 5"] --> R(["Đếm"])
    B["(4, 3): s = 25, c = 5 ≤ 5"] --> R
    C["(4, 4): s = 32, không chính phương"] --> X(["Bỏ"])
```

Kết quả là 2.

### Các bước giải

1. Duyệt `a` và `b` từ 1 tới `n`.
2. Tính `s = a² + b²` và `c` là căn bậc hai nguyên của `s` (`isqrt` trong Python, `round(sqrt)` ở các ngôn ngữ khác).
3. Nếu `c ≤ n` và `c² = s` thì tăng bộ đếm.
4. Trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n²).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Bớt một vòng lặp** khi biến cuối cùng bị xác định duy nhất bởi các biến khác: thay "thử" bằng "tính rồi kiểm tra".
- Kiểm tra số chính phương: làm tròn căn rồi bình phương lại so sánh với số nguyên gốc.
- Đọc kỹ đề: bộ **có thứ tự** hay **không có thứ tự** làm đáp án khác nhau gấp đôi.

### Bài nâng cao gợi ý

- [633. Sum of Square Numbers](02-hai-con-tro.md#p0633): một số có là tổng hai bình phương không, giải bằng hai con trỏ.
- [367. Valid Perfect Square](#p0367): kiểm tra số chính phương bằng tìm kiếm nhị phân.
- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069): căn bậc hai nguyên, công cụ nền của bài này.
- [15. 3Sum](02-hai-con-tro.md#p0015): liệt kê bộ ba với ràng buộc tổng, nơi kỹ thuật bớt vòng lặp quan trọng hơn nhiều.

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Enumeration, Math)
- [479. Largest Palindrome Product](#p0479) (Enumeration, Math)
- [829. Consecutive Numbers Sum](#p0829) (Enumeration, Math)
- [869. Reordered Power of 2](#p0869) (Enumeration, Math)
- [906. Super Palindromes](#p0906) (Enumeration, Math)
- [970. Powerful Integers](#p0970) (Enumeration, Math)

---

## <a id="p1952"></a>1952. Three Divisors

**Độ khó:** Dễ · **Tag:** Math, Enumeration, Number Theory, Prime Factorization, Sieve Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/three-divisors/) · [Lời giải 4 ngôn ngữ](../../easy/1952-three-divisors/)

### Bài toán hỏi gì

Cho một số nguyên dương `n`, hỏi `n` có **đúng ba** ước số dương hay không.

### Cách nghĩ

- **Ngây thơ:** đếm mọi ước từ 1 tới `n`, mất O(n). Với `n` nhỏ thì vẫn chạy được, nhưng bài này đáng học vì một quan sát số học đẹp hơn nhiều.
- **Câu hỏi mở khóa:** ước số thường đi **theo cặp** `(d, n / d)`. Khi nào số ước là số lẻ? Chỉ khi có một ước tự ghép cặp với chính nó, tức là `d = n / d`, nghĩa là `n` là **số chính phương**.
- Mọi `n > 1` đã có sẵn hai ước `1` và `n`. Muốn có đúng ba ước thì ước thứ ba phải là `√n`, và không được có thêm cặp nào khác.
- Nếu `√n = p` có một ước `q` nằm giữa 1 và `p`, thì `q` cũng là ước của `n`, và kéo theo cả `n / q`: quá ba ước. Vậy `p` phải là **số nguyên tố**.
- Kết luận: `n` có đúng ba ước khi và chỉ khi `n = p²` với `p` nguyên tố. Bài toán đếm ước biến thành hai phép kiểm tra nhỏ: chính phương và nguyên tố.

### Kiến thức cần có trước

- Định nghĩa ước số, cặp ước `(d, n / d)`.
- Kiểm tra số nguyên tố bằng phép chia thử tới căn bậc hai.
- Cẩn thận khi lấy căn bằng số thực: làm tròn rồi kiểm tra lại `r * r == n`.

### Ý tưởng và sơ đồ

Các cặp ước của vài số để thấy vì sao chỉ số chính phương mới có số ước lẻ:

```mermaid
flowchart LR
    A["n = 12<br/>(1,12) (2,6) (3,4)<br/>6 ước"] --> X["Số chẵn ước:<br/>không chính phương"]
    B["n = 16<br/>(1,16) (2,8) (4,4)<br/>5 ước"] --> Y["Chính phương nhưng 4 = 2·2<br/>có thêm cặp (2,8)"]
    C["n = 9<br/>(1,9) (3,3)<br/>3 ước"] --> Z(["Chính phương, 3 nguyên tố:<br/>đúng ba ước"])
```

Quy trình quyết định:

```mermaid
flowchart TD
    S["Nhận n"] --> R["r = round(√n)"]
    R --> Q1{"r * r == n và r ≥ 2?"}
    Q1 -- "Không" --> F(["false"])
    Q1 -- "Có" --> Q2{"r là số nguyên tố?"}
    Q2 -- "Có" --> T(["true"])
    Q2 -- "Không" --> F
```

### Các bước giải

1. Tính `r = round(√n)`.
2. Nếu `r * r != n` hoặc `r < 2`, trả về `false` (trường hợp `n = 1` chỉ có một ước).
3. Chia thử `r` cho mọi `d` từ 2 tới `√r`; gặp ước thì trả về `false`.
4. Ngược lại trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n^(1/4)), vì chỉ chia thử tới căn của `√n`.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Ước đi theo cặp:** số ước lẻ khi và chỉ khi là số chính phương. Mẹo này xuất hiện ở nhiều bài (ví dụ bài bật tắt bóng đèn).
- Đếm ước thường quy về **phân tích thừa số nguyên tố**: nếu `n = p1^a1 · p2^a2 ...` thì số ước là `(a1+1)(a2+1)...`. Muốn bằng 3 (số nguyên tố) thì chỉ có thể là `p²`.
- Khi lấy căn bằng số thực, luôn kiểm tra lại bằng phép nhân số nguyên để tránh sai số làm tròn.
- Nếu phải trả lời nhiều truy vấn, hãy dùng **sàng Eratosthenes** để có sẵn bảng số nguyên tố.

### Bài nâng cao gợi ý

- [204. Count Primes](#p0204): sàng Eratosthenes, công cụ nền cho mọi bài về số nguyên tố.
- [1390. Four Divisors](#p1390): cùng ý tưởng "cấu trúc của số có đúng k ước", nhưng với bốn ước (`p·q` hoặc `p³`).
- [1492. The kth Factor of n](#p1492): duyệt ước theo cặp tới căn bậc hai.
- [319. Bulb Switcher](#p0319): ứng dụng trực tiếp nhận xét "số ước lẻ khi và chỉ khi chính phương".

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Enumeration, Math, Number Theory, Sieve Theory)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Math, Number Theory, Prime Factorization)
- [1390. Four Divisors](#p1390) (Math, Prime Factorization, Sieve Theory)
- [1492. The kth Factor of n](#p1492) (Math, Number Theory, Prime Factorization)
- [1735. Count Ways to Make Array With Product](#p1735) (Math, Number Theory, Prime Factorization)
- [1994. The Number of Good Subsets](#p1994) (Math, Number Theory, Sieve Theory)

---

## <a id="p1954"></a>1954. Minimum Garden Perimeter to Collect Enough Apples

**Độ khó:** Trung bình · **Tag:** Math, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/) · [Lời giải 4 ngôn ngữ](../../medium/1954-minimum-garden-perimeter-to-collect-enough-apples/)

### Bài toán hỏi gì

Mỗi điểm nguyên `(i, j)` trên mặt phẳng có một cây cho `|i| + |j|` quả táo. Ta rào một mảnh vườn hình vuông, cạnh song song trục, tâm ở gốc tọa độ. Tìm **chu vi nhỏ nhất** sao cho mảnh vườn chứa ít nhất số táo yêu cầu.

### Cách nghĩ

- **Ngây thơ:** tăng dần nửa cạnh `k`, mỗi lần cộng táo của "vành" mới. Đúng, và vì số táo tăng theo `k³` nên chỉ cần khoảng `10^5` bước. Nhưng ta có thể hiểu sâu hơn.
- **Câu hỏi mở khóa 1:** có công thức đóng cho số táo trong hình vuông nửa cạnh `k` không? Tách `|i| + |j|` thành hai phần độc lập. Trong mỗi hàng, tổng các `|i|` với `i` từ `-k` tới `k` là `2·(1 + 2 + ... + k) = k(k+1)`; có `2k + 1` hàng nên phần `|i|` đóng góp `(2k+1)·k(k+1)`. Phần `|j|` y hệt do đối xứng. Tổng: **`2k(k+1)(2k+1)`**.
- **Câu hỏi mở khóa 2:** hàm này **đơn điệu tăng** theo `k`. Tìm `k` nhỏ nhất thỏa một điều kiện đơn điệu là việc của **tìm kiếm nhị phân trên đáp án**.
- Chu vi hình vuông nửa cạnh `k` (cạnh `2k`) là `8k`.
- Cận trên: `2k(k+1)(2k+1) ≈ 4k³`; với tối đa `10^15` quả thì `k ≤ 10^5` là đủ, và `4·10^15` vẫn nằm trong vùng số nguyên chính xác của số thực double (dưới `2^53`), nên JS/TS dùng `number` an toàn.

### Kiến thức cần có trước

- Tổng `1 + 2 + ... + k = k(k+1)/2`.
- Kỹ thuật tách tổng theo từng thành phần độc lập (tính đối xứng).
- Tìm kiếm nhị phân trên miền đáp án: [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035), [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069).

### Ý tưởng và sơ đồ

Số táo theo `k` tăng rất nhanh:

```mermaid
flowchart LR
    K1["k = 1<br/>2·1·2·3 = 12 táo<br/>chu vi 8"] --> K2["k = 2<br/>2·2·3·5 = 60 táo<br/>chu vi 16"]
    K2 --> K3["k = 3<br/>2·3·4·7 = 168 táo<br/>chu vi 24"]
    K3 --> K4["..."]
```

Với yêu cầu 13 quả, `k = 1` (12 quả) chưa đủ, `k = 2` đủ, nên đáp án là 16. Tìm kiếm nhị phân:

```mermaid
flowchart TD
    S["lo = 1, hi = 100000"] --> Q{"lo < hi?"}
    Q -- "Không" --> R(["Trả về 8·lo"])
    Q -- "Có" --> M["mid = (lo + hi) / 2<br/>apples = 2·mid·(mid+1)·(2·mid+1)"]
    M --> C{"apples ≥ cần?"}
    C -- "Có" --> H["hi = mid"] --> Q
    C -- "Không" --> L["lo = mid + 1"] --> Q
```

### Các bước giải

1. Đặt khoảng tìm kiếm `k ∈ [1, 100000]`.
2. Tìm kiếm nhị phân `k` nhỏ nhất có `2k(k+1)(2k+1) ≥ neededApples`.
3. Trả về `8k`.

### Độ phức tạp

- **Thời gian:** O(log 10^5), khoảng 17 vòng lặp.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tách một tổng hai biến thành tổng các phần độc lập là cách nhanh nhất để có **công thức đóng**.
- Khi đáp án là "giá trị nhỏ nhất thỏa điều kiện đơn điệu", hãy nghĩ tới **tìm kiếm nhị phân trên đáp án**.
- Luôn ước lượng cận trên và kiểm tra tràn số: tích ba số cỡ `10^5` là `10^15`, cần `long` trong C# và vẫn an toàn với `number` trong JS.
- Cũng có thể giải bằng căn bậc ba rồi chỉnh vài bước, nhưng tìm kiếm nhị phân ít rủi ro sai số hơn.

### Bài nâng cao gợi ý

- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069): tìm kiếm nhị phân trên đáp án dạng căn bậc hai, cùng khuôn mẫu.
- [1739. Building Boxes](#p1739): đếm số khối theo công thức tổng tam giác rồi tìm kiếm trên đáp án.
- [1802. Maximum Value at a Given Index in a Bounded Array](08-tim-kiem-nhi-phan.md#p1802): tổng cấp số cộng đóng kết hợp tìm kiếm nhị phân.
- [1201. Ugly Number III](#p1201): điều kiện đơn điệu tính bằng công thức (bao hàm loại trừ) rồi tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) (Binary Search, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Binary Search, Math)
- [367. Valid Perfect Square](#p0367) (Binary Search, Math)
- [400. Nth Digit](#p0400) (Binary Search, Math)
- [441. Arranging Coins](08-tim-kiem-nhi-phan.md#p0441) (Binary Search, Math)
- [483. Smallest Good Base](08-tim-kiem-nhi-phan.md#p0483) (Binary Search, Math)

---

## <a id="p1969"></a>1969. Minimum Non-Zero Product of the Array Elements

**Độ khó:** Trung bình · **Tag:** Math, Greedy, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/) · [Lời giải 4 ngôn ngữ](../../medium/1969-minimum-non-zero-product-of-the-array-elements/)

### Bài toán hỏi gì

Lấy tất cả các số từ 1 đến `2^p - 1`. Ta được lặp lại phép hoán đổi một bit ở **cùng vị trí** giữa hai số. Tìm tích **dương** nhỏ nhất của tất cả các số có thể đạt được, lấy modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** thử các phép hoán đổi là bất khả thi: có tới `2^60` số.
- **Bất biến:** đổi bit cùng vị trí giữa hai số không làm thay đổi số bit 1 ở từng vị trí, nên **tổng** các số không đổi.
- **Câu hỏi mở khóa:** với tổng cố định, khi nào tích nhỏ nhất? Khi các số bị **kéo giãn ra xa nhau** nhất có thể (ví dụ `1 · 9 < 5 · 5`). Nhưng không được có số 0, vì tích phải dương. Vậy mục tiêu là đẩy càng nhiều số càng tốt xuống **1**.
- Gọi `top = 2^p - 1` (toàn bit 1). Ghép mỗi số `x` trong `1..top-1` với **phần bù bit** của nó là `top - x`: hai số này không có bit 1 chung, tổng của chúng là `top`. Vì mỗi vị trí bit có đúng một bit 1 nằm ở một trong hai số, ta tự do dồn bit qua lại, và biến cặp thành `1` với `top - 1`.
- Có `2^(p-1) - 1` cặp như vậy, còn `top` đứng riêng. Đáp án: `top · (top - 1)^(2^(p-1) - 1)`.
- Số mũ khổng lồ (tới khoảng 5.8 · 10^17) ⇒ cần **lũy thừa nhanh** theo modulo. Nhớ lấy modulo cơ số trước, để tích hai số dưới 10^9 + 7 vừa trong 64 bit.

### Kiến thức cần có trước

- Phép toán bit và biểu diễn nhị phân.
- Lũy thừa nhanh (bình phương liên tiếp): [50. Pow(x, n)](#p0050).
- Số học modulo, tránh tràn số khi nhân.

### Ý tưởng và sơ đồ

Với `p = 3`, các số là 1..7 và `top = 7`. Ghép theo phần bù bit, rồi dồn bit để mỗi cặp thành `1` và `6`:

```mermaid
flowchart LR
    A["1 (001) và 6 (110)"] --> A2["đã là 1 và 6"]
    B["2 (010) và 5 (101)"] --> B2["đổi bit 0 rồi bit 1<br/>thành 1 (001) và 6 (110)"]
    C["3 (011) và 4 (100)"] --> C2["đổi bit 1<br/>thành 1 (001) và 6 (110)"]
    T["7 (111) đứng riêng"] --> R(["Tích = 7 · 6³ = 1512"])
    A2 --> R
    B2 --> R
    C2 --> R
```

Khái quát cho mọi `p`:

```mermaid
flowchart TD
    S["Các số 1 .. top - 1<br/>(có 2^p - 2 số)"] --> P["Ghép x với top - x<br/>(phần bù bit, tổng = top)"]
    P --> K["Dồn bit trong mỗi cặp:<br/>một số thành 1, số kia thành top - 1"]
    K --> G["2^(p-1) - 1 cặp, mỗi cặp đóng góp<br/>1 · (top - 1)"]
    G --> F(["Tích = top · (top - 1)^(2^(p-1) - 1)"])
```

Vì sao không làm tốt hơn được? Không số nào được bằng 0, nên mỗi số ít nhất là 1; và với tổng mỗi cặp cố định, đẩy một số xuống 1 là cách làm tích của cặp nhỏ nhất. (Một chứng minh chặt chẽ hơn so sánh từng phép đổi bit, nhưng trực giác "kéo giãn các thừa số" là điều cần nhớ.)

### Các bước giải

1. Tính `top = 2^p - 1` và `pairs = 2^(p-1) - 1`.
2. Tính `(top - 1)^pairs mod M` bằng lũy thừa nhanh, với cơ số đã lấy modulo.
3. Nhân với `top mod M`, lấy modulo và trả về.

### Độ phức tạp

- **Thời gian:** O(p), số mũ có p - 1 bit.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tìm bất biến trước:** phép toán giữ nguyên tổng ⇒ bài toán thành "phân phối một tổng cố định".
- Với tổng cố định, tích **nhỏ nhất** khi các thừa số chênh lệch nhất; tích **lớn nhất** khi chúng gần nhau nhất.
- Lũy thừa nhanh với số mũ cỡ 2^60: dùng số nguyên 64 bit hoặc BigInt, và lấy modulo cơ số **trước** khi bình phương.
- Bẫy: trong JavaScript, số thường chỉ chính xác tới 2^53, nên phải dùng BigInt cho `2^p`.

### Bài nâng cao gợi ý

- [50. Pow(x, n)](#p0050): lũy thừa nhanh cơ bản, nền tảng của bài này.
- [372. Super Pow](#p0372): lũy thừa modulo với số mũ cho dưới dạng mảng chữ số.
- [1808. Maximize Number of Nice Divisors](#p1808): chiều ngược lại, chia một tổng để tích lớn nhất, cũng cần lũy thừa nhanh.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Greedy, Recursion)
- [50. Pow(x, n)](#p0050) (Math, Recursion)
- [60. Permutation Sequence](#p0060) (Math, Recursion)
- [224. Basic Calculator](07-ngan-xep.md#p0224) (Math, Recursion)
- [231. Power of Two](#p0231) (Math, Recursion)

---

## <a id="p1979"></a>1979. Find Greatest Common Divisor of Array

**Độ khó:** Dễ · **Tag:** Array, Math, Number Theory, Euclidean Algorithm, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/find-greatest-common-divisor-of-array/) · [Lời giải 4 ngôn ngữ](../../easy/1979-find-greatest-common-divisor-of-array/)

### Bài toán hỏi gì

Cho một mảng số nguyên dương, tìm **ước chung lớn nhất** của số nhỏ nhất và số lớn nhất trong mảng.

### Cách nghĩ

- **Đọc kỹ đề:** chỉ có **hai** số liên quan là min và max; các phần tử khác không ảnh hưởng. Đây không phải GCD của cả mảng.
- **Ngây thơ:** thử mọi `d` từ `min` giảm dần tới 1, gặp `d` chia hết cả hai thì dừng. Tốn O(min), vẫn chạy được với giá trị nhỏ, nhưng không tổng quát.
- **Câu hỏi đúng:** có cách nào tìm GCD nhanh hơn thử từng ước? Thuật toán **Euclid** dựa trên tính chất `gcd(a, b) = gcd(b, a mod b)`: mọi ước chung của `a` và `b` cũng chia hết `a mod b`, và ngược lại. Mỗi bước số nhỏ đi ít nhất một nửa sau hai lần lặp, nên chỉ mất O(log) bước.

### Kiến thức cần có trước

- Tìm min và max trong một lần duyệt.
- Phép chia lấy dư và định nghĩa ước chung.

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 5, 6, 9, 10]`: min = 2, max = 10.

```mermaid
flowchart LR
    A["(a, b) = (2, 10)"] --> B["(10, 2 mod 10)<br/>= (10, 2)"]
    B --> C["(2, 10 mod 2)<br/>= (2, 0)"]
    C --> R(["b = 0: GCD = 2"])
```

Lưu ý bước đầu tiên: nếu `a < b` thì `a mod b = a`, nên Euclid tự đổi chỗ hai số, không cần sắp xếp trước.

```mermaid
flowchart TD
    S["a = min, b = max"] --> Q{"b = 0?"}
    Q -- "Không" --> T["(a, b) = (b, a mod b)"] --> Q
    Q -- "Có" --> R(["Trả về a"])
```

### Các bước giải

1. Tính `a = min(nums)`, `b = max(nums)`.
2. Khi `b ≠ 0`: gán `(a, b) = (b, a mod b)`.
3. Trả về `a`.

### Độ phức tạp

- **Thời gian:** O(n + log(max)): một lần duyệt mảng và số bước Euclid logarit.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Thuật toán Euclid là công cụ nền cho mọi bài về ước, bội: BCNN tính qua `a / gcd(a, b) * b` (chia trước để tránh tràn số).
- GCD của cả mảng tính bằng cách gộp dần: `g = gcd(g, x)` cho từng `x`, vì GCD có tính kết hợp.
- Nhiều ngôn ngữ có sẵn hàm: `math.gcd` (Python), `BigInteger.GreatestCommonDivisor` hoặc tự viết (C#), JS/TS phải tự viết.
- Đọc đề cẩn thận: bài chỉ hỏi về hai giá trị cực trị.

### Bài nâng cao gợi ý

- [1071. Greatest Common Divisor of Strings](04-xu-ly-chuoi.md#p1071): dùng GCD của độ dài để tìm chuỗi lặp chung.
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914): GCD của các tần suất trong cả mảng.
- [2447. Number of Subarrays With GCD Equal to K](https://leetcode.com/problems/number-of-subarrays-with-gcd-equal-to-k/): GCD trên mọi mảng con, gộp dần từ trái sang phải.
- [1819. Number of Different Subsequences GCDs](#p1819): bài khó, đảo góc nhìn từ ước sang bội.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1250. Check If It Is a Good Array](#p1250) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1819. Number of Different Subsequences GCDs](#p1819) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1998. GCD Sort of an Array](#p1998) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [149. Max Points on a Line](#p0149) (Array, Euclidean Algorithm, Greatest Common Divisor, Math)
- [1201. Ugly Number III](#p1201) (Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)

---

## <a id="p1994"></a>1994. The Number of Good Subsets

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Dynamic Programming, Bit Manipulation, Counting, Number Theory, Bitmask, Sieve Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/the-number-of-good-subsets/) · [Lời giải 4 ngôn ngữ](../../hard/1994-the-number-of-good-subsets/)

### Bài toán hỏi gì

Các phần tử của mảng nằm trong khoảng 1 đến 30. Đếm số tập con (chọn theo vị trí) có tích lớn hơn 1 và là tích của các số nguyên tố **khác nhau**, mỗi số nguyên tố xuất hiện tối đa một lần. Kết quả lấy theo modulo 10^9 + 7.

### Cách nghĩ

- **Ngây thơ:** duyệt 2^n tập con, n tới 10^5, hoàn toàn không thể.
- **Quan sát 1, giá trị nhỏ:** chỉ có 30 giá trị khác nhau, nên hãy đếm số lần xuất hiện `cnt[x]` và suy nghĩ trên **giá trị** thay vì vị trí.
- **Quan sát 2, ít số nguyên tố:** các số nguyên tố ≤ 30 chỉ có 10 số: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. Tập số nguyên tố mà một tích sử dụng vừa khít một **mặt nạ 10 bit**. Đây là tín hiệu kinh điển của **DP bitmask**.
- **Quan sát 3, loại bỏ và ràng buộc:**
  - Số có ước là bình phương của số nguyên tố (4, 8, 9, 12, 16, 18, 20, 24, 25, 27, 28) không bao giờ được chọn.
  - Hai số chỉ cùng có mặt khi mặt nạ của chúng **rời nhau**. Đặc biệt, một giá trị không thể được chọn hai lần (mặt nạ trùng chính nó). Vậy mỗi giá trị 2..30 hoặc không chọn, hoặc chọn đúng **một bản sao**, và có `cnt[x]` cách chọn bản sao đó.
- Đến đây bài toán thành **cái túi 0/1** trên mặt nạ: `dp[mask]` là số cách chọn các giá trị có tập số nguyên tố đúng bằng `mask`. Duyệt `mask` từ lớn xuống nhỏ để mỗi giá trị chỉ dùng một lần.
- **Số 1 là trường hợp riêng:** nó không đổi tích, nên bất kỳ tập con nào của các số 1 cũng ghép được vào một tập tốt. Nhân kết quả với `2^cnt[1]`. Nhưng tập chỉ gồm số 1 có tích bằng 1, không hợp lệ, nên ta chỉ cộng các `dp[mask]` với `mask` khác 0.

### Kiến thức cần có trước

- Phân tích thừa số nguyên tố và khái niệm số "không chính phương" (square-free).
- Biểu diễn tập hợp bằng bitmask, phép `&`, `|`.
- Quy hoạch động cái túi 0/1 (duyệt ngược để không dùng lại phần tử), như ý tưởng liệt kê tập con ở [78. Subsets](09-quay-lui.md#p0078).
- Lũy thừa và cộng/nhân theo modulo.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 2, 3, 4]`: số 4 bị loại; còn 2 (mặt nạ `{2}`) và 3 (mặt nạ `{3}`); có một số 1.

```mermaid
flowchart LR
    S["dp: {} = 1"] --> A["Thêm giá trị 2, cnt = 1<br/>{} = 1, {2} = 1"]
    A --> B["Thêm giá trị 3, cnt = 1<br/>{} = 1, {2} = 1<br/>{3} = 1, {2,3} = 1"]
    B --> C["Tổng mặt nạ khác rỗng = 3"]
    C --> D(["Nhân 2^cnt[1] = 2<br/>đáp án 6"])
```

Quyết định cho từng giá trị `x`:

```mermaid
flowchart TD
    X["Giá trị x từ 2 đến 30"] --> Q1{"cnt[x] = 0?"}
    Q1 -- "Có" --> K(["Bỏ qua"])
    Q1 -- "Không" --> Q2{"x chia hết cho p bình phương?"}
    Q2 -- "Có" --> K
    Q2 -- "Không" --> M["Tính mặt nạ m của x"]
    M --> L["Với s từ 1023 xuống 0:<br/>nếu s AND m = 0<br/>dp[s OR m] += dp[s] * cnt[x]"]
```

### Các bước giải

1. Đếm `cnt[x]` cho x từ 1 đến 30.
2. `dp[0] = 1`, các phần tử khác bằng 0.
3. Với mỗi `x` từ 2 đến 30 có mặt trong mảng: phân tích `x` theo 10 số nguyên tố; nếu có thừa số lặp thì bỏ qua; ngược lại lấy mặt nạ `m`.
4. Duyệt `s` từ 1023 về 0; nếu `s & m == 0` thì cộng `dp[s] * cnt[x]` vào `dp[s | m]` (theo modulo).
5. Đáp án là `(tổng dp[s] với s ≠ 0) * 2^cnt[1]` theo modulo.

### Độ phức tạp

- **Thời gian:** O(n + 30 · 2^10): đếm một lượt, phần DP là hằng số (khoảng 30 nghìn phép tính).
- **Bộ nhớ:** O(2^10) cho bảng DP.

### Sau bài này bạn nên biết

- **Giá trị nhỏ thì đếm theo giá trị:** khi miền giá trị nhỏ hơn nhiều so với n, nén mảng thành bảng đếm.
- **Ít số nguyên tố thì dùng bitmask:** tập thừa số nguyên tố của số nhỏ thường vừa trong vài bit.
- **Cái túi 0/1 trên mặt nạ:** duyệt ngược để mỗi "món" chỉ dùng một lần; số cách chọn một món bằng số bản sao của nó.
- **Phần tử trung hòa** (như số 1 với phép nhân) xử lý riêng bằng hệ số `2^cnt`.
- Tràn số: `dp[s] * cnt[x]` có thể tới khoảng 10^14; trong JavaScript nên dùng BigInt (hoặc tách phép nhân) để giữ chính xác, trong C#/Java dùng `long`.

### Bài nâng cao gợi ý

- [2572. Count the Number of Square-Free Subsets](https://leetcode.com/problems/count-the-number-of-square-free-subsets/): gần như cùng bài, giá trị tới 30, cũng DP bitmask trên số nguyên tố.
- [1125. Smallest Sufficient Team](10-quy-hoach-dong.md#p1125): DP bitmask trên tập kỹ năng, tối ưu thay vì đếm.
- [204. Count Primes](#p0204): sàng Eratosthenes, nền tảng để tìm số nguyên tố.

### Bài liên quan (cùng tag)

- [805. Split Array With Same Average](#p0805) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table, Math)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table, Math)
- [1255. Maximum Score Words Formed by Letters](09-quay-lui.md#p1255) (Array, Bit Manipulation, Bitmask, Counting, Dynamic Programming, Hash Table)
- [1655. Distribute Repeating Integers](10-quy-hoach-dong.md#p1655) (Array, Bit Manipulation, Bitmask, Counting, Dynamic Programming, Hash Table)
- [1799. Maximize Score After N Operations](10-quy-hoach-dong.md#p1799) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Math, Number Theory)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bit Manipulation, Bitmask, Dynamic Programming, Hash Table)

---

## <a id="p1998"></a>1998. GCD Sort of an Array

**Độ khó:** Khó · **Tag:** Array, Math, Union-Find, Sorting, Number Theory, Prime Factorization, Euclidean Algorithm, Greatest Common Divisor · [Đề bài trên LeetCode](https://leetcode.com/problems/gcd-sort-of-an-array/) · [Lời giải 4 ngôn ngữ](../../hard/1998-gcd-sort-of-an-array/)

### Bài toán hỏi gì

Bạn được phép đổi chỗ hai phần tử bất kỳ của mảng nếu ước chung lớn nhất của chúng lớn hơn 1, bao nhiêu lần cũng được. Hỏi có thể sắp xếp mảng thành không giảm hay không.

### Cách nghĩ

- **Ngây thơ:** thử các chuỗi đổi chỗ là không tưởng. Phải hiểu **cấu trúc** của các phép đổi chỗ được phép.
- **Mô hình đồ thị:** coi mỗi phần tử là một đỉnh, nối hai đỉnh nếu chúng có ước chung > 1. Trong một thành phần liên thông, có thể sắp các phần tử theo **bất kỳ thứ tự nào** (đổi chỗ dọc theo cây khung sinh ra mọi hoán vị), còn phần tử thì không bao giờ rời khỏi thành phần của mình. Vậy câu hỏi trở thành: ở mỗi vị trí `i`, phần tử hiện tại `nums[i]` và phần tử mà mảng đã sắp đặt vào đó `sorted[i]` có **bằng nhau hoặc cùng thành phần** không?
- **Vấn đề kích thước:** nối từng cặp là O(n^2) phép tính GCD, quá chậm với n = 3·10^4.
- **Câu hỏi mở khóa:** "có ước chung > 1" nghĩa là "có chung một **thừa số nguyên tố**". Thay vì nối số với số, hãy nối **số với các thừa số nguyên tố của nó** bằng union-find. Hai số có chung thừa số `p` sẽ tự động rơi vào cùng tập với `p`. Số cạnh chỉ còn bằng tổng số thừa số nguyên tố, khoảng n · log(giá trị).
- **Phân tích nhanh:** sàng ước nguyên tố nhỏ nhất (SPF) tới giá trị lớn nhất cho phép tách thừa số mỗi số trong O(log giá trị).

### Kiến thức cần có trước

- Union-find (disjoint set union) với nén đường đi.
- Sàng Eratosthenes và biến thể "ước nguyên tố nhỏ nhất", xem [204. Count Primes](#p0204).
- Lý luận "sắp xếp được trong nhóm hoán đổi tự do" như ở [1202. Smallest String With Swaps](14-do-thi-bfs-dfs.md#p1202).

### Ý tưởng và sơ đồ

Ví dụ `nums = [10, 5, 9, 3, 15]`, mảng sắp xếp là `[3, 5, 9, 10, 15]`. Các số được nối qua thừa số nguyên tố:

```mermaid
flowchart LR
    N10["10"] --- P2["nguyên tố 2"]
    N10 --- P5["nguyên tố 5"]
    N5["5"] --- P5
    N15["15"] --- P5
    N15 --- P3["nguyên tố 3"]
    N9["9"] --- P3
    N3["3"] --- P3
```

Tất cả nằm trong một thành phần, nên mọi vị trí đều khớp được: đáp án đúng. Với `[5, 2, 6, 2]`, mảng sắp là `[2, 2, 5, 6]`; ở vị trí 0, số 5 phải đổi với số 2 nhưng 5 không có thừa số chung với ai, nên đáp án sai.

```mermaid
flowchart TD
    S["Sàng SPF tới max(nums)"] --> U["Với mỗi x: tách thừa số<br/>union(x, p) với mọi p"]
    U --> T["sorted = nums đã sắp xếp"]
    T --> Q{"Mọi i: nums[i] = sorted[i]<br/>hoặc find(nums[i]) = find(sorted[i])?"}
    Q -- "Có" --> Y(["true"])
    Q -- "Không" --> N(["false"])
```

### Các bước giải

1. Dựng mảng SPF (ước nguyên tố nhỏ nhất) tới `max(nums)`.
2. Khởi tạo union-find trên các giá trị `0..max`.
3. Với mỗi số `x`, lần lượt lấy `p = spf[v]`, hợp `x` với `p`, chia hết `p` khỏi `v`, cho tới khi `v = 1`.
4. Sắp xếp một bản sao của mảng.
5. Với mỗi vị trí, nếu hai giá trị khác nhau và khác gốc thì trả về false; duyệt xong trả về true.

### Độ phức tạp

- **Thời gian:** O(M log log M + n log M + n log n) với M là giá trị lớn nhất: sàng, tách thừa số kèm union-find, và sắp xếp.
- **Bộ nhớ:** O(M) cho mảng SPF và union-find.

### Sau bài này bạn nên biết

- **Hoán đổi tự do trong nhóm = sắp xếp được trong nhóm:** biến câu hỏi về chuỗi thao tác thành câu hỏi về thành phần liên thông.
- **Nối qua đỉnh trung gian:** thay vì nối mọi cặp phần tử (O(n^2)), nối mỗi phần tử với "thuộc tính" của nó (ở đây là thừa số nguyên tố). Đây là mẫu quan trọng cho đồ thị ngầm.
- Sàng SPF giúp tách thừa số nhanh khi phải phân tích rất nhiều số nhỏ.
- Số 1 không có thừa số nguyên tố nào, nên nó bị cô lập; cẩn thận với các trường hợp như vậy.

### Bài nâng cao gợi ý

- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952): cùng mô hình nối số qua thừa số nguyên tố, hỏi thành phần lớn nhất.
- [1202. Smallest String With Swaps](14-do-thi-bfs-dfs.md#p1202): hoán đổi tự do trong thành phần liên thông rồi sắp xếp từng nhóm.
- [2709. Greatest Common Divisor Traversal](https://leetcode.com/problems/greatest-common-divisor-traversal/): kiểm tra toàn bộ mảng có liên thông qua ước chung không.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [952. Largest Component Size by Common Factor](14-do-thi-bfs-dfs.md#p0952) (Array, Math, Number Theory, Prime Factorization, Union-Find)
- [1250. Check If It Is a Good Array](#p1250) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1819. Number of Different Subsequences GCDs](#p1819) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [1979. Find Greatest Common Divisor of Array](#p1979) (Array, Euclidean Algorithm, Greatest Common Divisor, Math, Number Theory)
- [149. Max Points on a Line](#p0149) (Array, Euclidean Algorithm, Greatest Common Divisor, Math)

---

## <a id="p2019"></a>2019. The Score of Students Solving Math Expression

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, String, Dynamic Programming, Stack, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/the-score-of-students-solving-math-expression/) · [Lời giải 4 ngôn ngữ](../../hard/2019-the-score-of-students-solving-math-expression/)

### Bài toán hỏi gì

Một biểu thức gồm các chữ số đơn và các phép `+`, `*`. Có nhiều học sinh nộp đáp án. Đáp án đúng (nhân trước, cộng sau) được 5 điểm. Đáp án sai nhưng trùng với giá trị của biểu thức khi tính theo **một thứ tự khác** (tức là đặt ngoặc theo một cách nào đó) được 2 điểm. Còn lại 0 điểm. Tính tổng điểm.

### Cách nghĩ

- **Phần dễ:** giá trị đúng tính bằng một lượt như máy tính bỏ túi: giữ một "hạng tử" đang nhân dồn, gặp `+` thì cộng hạng tử vào tổng (xem [227. Basic Calculator II](07-ngan-xep.md#p0227)).
- **Phần khó:** "mọi thứ tự tính" là mọi cách đặt ngoặc. Số cách đặt ngoặc với 16 số là số Catalan, hàng triệu, không thể liệt kê từng cách.
- **Câu hỏi then chốt:** mỗi cách đặt ngoặc có một **phép toán được thực hiện cuối cùng**, chia biểu thức thành phần trái và phần phải, mỗi phần đã được đặt ngoặc độc lập. Vậy tập giá trị của đoạn `nums[i..j]` là hợp, theo mọi phép `k` ở giữa, của `{a op b}` với `a` thuộc tập của đoạn trái và `b` thuộc tập của đoạn phải. Đây là **DP trên đoạn** (interval DP), chỉ khác là mỗi ô chứa một **tập** giá trị thay vì một con số. Đây cũng chính là ý tưởng của [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241), cộng thêm ghi nhớ để không tính lại.
- **Kiểm soát kích thước tập:** đáp án học sinh không vượt quá 1000. Các giá trị lớn hơn 1000 không bao giờ được chấm 2 điểm, nhưng không được vứt bỏ hoàn toàn vì một số lớn nhân với 0 vẫn ra 0. Mẹo: gộp mọi giá trị trên 1000 thành **một dấu hiệu** `1001` ("quá lớn"). Lớn cộng gì cũng lớn, lớn nhân số dương vẫn lớn, lớn nhân 0 bằng 0, nên phép gộp này **chính xác**. Mỗi tập chỉ còn tối đa 1002 phần tử.

### Kiến thức cần có trước

- Tính biểu thức có độ ưu tiên toán tử bằng một lượt quét.
- Quy hoạch động trên đoạn: duyệt theo độ dài đoạn tăng dần, chia tại mọi điểm giữa.
- Tập hợp (`set` / `Set` / `HashSet`).

### Ý tưởng và sơ đồ

Mỗi đoạn được tính từ hai đoạn con ngắn hơn, chia tại phép toán cuối cùng. Với `3+5*2` (các số `3, 5, 2`):

```mermaid
flowchart TD
    ALL["Đoạn [3, 5, 2]<br/>tập = {13, 16}"] -- "phép cuối là +" --> L1["[3] = {3}"]
    ALL -- "phép cuối là +" --> R1["[5, 2] = {10}"]
    ALL -- "phép cuối là *" --> L2["[3, 5] = {8}"]
    ALL -- "phép cuối là *" --> R2["[2] = {2}"]
    L1 --> V1["3 + 10 = 13"]
    R1 --> V1
    L2 --> V2["8 * 2 = 16"]
    R2 --> V2
```

Giá trị đúng là 13. Một học sinh trả lời 16 (cộng trước) được 2 điểm; trả lời 10 được 0 điểm vì không cách đặt ngoặc nào cho ra 10.

Thứ tự tính các ô DP: đoạn ngắn trước, đoạn dài sau, và quy tắc chấm điểm cho từng đáp án:

```mermaid
flowchart LR
    D1["Độ dài 1:<br/>dp[i][i] = {nums[i]}"] --> D2["Độ dài 2"] --> D3["..."] --> DN["Độ dài n:<br/>dp[0][n-1]"]
    DN --> Q{"Đáp án == đúng?"}
    Q -- "Có" --> P5["+5"]
    Q -- "Không" --> Q2{"Có trong dp[0][n-1]?"}
    Q2 -- "Có" --> P2["+2"]
    Q2 -- "Không" --> P0["+0"]
```

### Các bước giải

1. Tách `s` thành mảng chữ số `nums` và mảng phép toán `ops`.
2. Tính giá trị đúng bằng hạng tử nhân dồn.
3. `dp[i][i] = {nums[i]}`. Với độ dài từ 2 đến `n`, với mỗi đoạn `[i, j]` và mỗi `k` từ `i` đến `j - 1`: thêm `min(a ops[k] b, 1001)` vào `dp[i][j]` với mọi `a` trong `dp[i][k]`, `b` trong `dp[k+1][j]`.
4. Với mỗi đáp án: bằng giá trị đúng thì cộng 5; ngược lại nếu nằm trong `dp[0][n-1]` thì cộng 2.

### Độ phức tạp

Với `n` chữ số (tối đa 16) và `V = 1002` giá trị có thể trong mỗi tập:

- **Thời gian:** O(n³ · V²) trong trường hợp xấu nhất; thực tế nhỏ hơn nhiều vì đa số tập rất nhỏ. Cộng thêm O(số đáp án) để chấm.
- **Bộ nhớ:** O(n² · V).

### Sau bài này bạn nên biết

- Mẫu **"phép toán cuối cùng"**: mọi cấu trúc cây nhị phân trên một dãy (cách đặt ngoặc, cách nổ bóng, cách chia đa giác) đều liệt kê được bằng cách chọn điểm chia cuối, dẫn tới DP trên đoạn.
- DP có thể lưu **tập giá trị** thay vì một giá trị tối ưu khi đề hỏi "có đạt được không".
- **Chặn trên chính xác:** khi chỉ quan tâm các giá trị nhỏ, gộp mọi giá trị lớn thành một dấu hiệu, nhưng phải kiểm tra phép gộp còn đúng với mọi phép toán (ở đây là trường hợp nhân với 0).
- Đáp án đúng luôn nằm trong tập có thể đạt được; nhớ kiểm tra "đúng" **trước** để không chấm nhầm 2 điểm.

### Bài nâng cao gợi ý

- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241): liệt kê mọi giá trị khi đặt ngoặc, cùng cách chia tại phép toán cuối.
- [227. Basic Calculator II](07-ngan-xep.md#p0227): tính giá trị đúng của biểu thức có `+ - * /` theo độ ưu tiên.
- [312. Burst Balloons](10-quy-hoach-dong.md#p0312): DP trên đoạn kinh điển, chọn quả bóng nổ cuối cùng.
- [1039. Minimum Score Triangulation of Polygon](10-quy-hoach-dong.md#p1039): DP trên đoạn, chọn tam giác chứa một cạnh cố định.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Dynamic Programming, Hash Table, Memoization, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Dynamic Programming, Hash Table, Memoization, String)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Dynamic Programming, Hash Table, Memoization, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math, Memoization, String)
- [488. Zuma Game](14-do-thi-bfs-dfs.md#p0488) (Dynamic Programming, Memoization, Stack, String)
- [770. Basic Calculator IV](04-xu-ly-chuoi.md#p0770) (Hash Table, Math, Stack, String)

---

## <a id="p2028"></a>2028. Find Missing Observations

**Độ khó:** Trung bình · **Tag:** Array, Math, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-missing-observations/) · [Lời giải 4 ngôn ngữ](../../medium/2028-find-missing-observations/)

### Bài toán hỏi gì

Biết kết quả của một số lần tung xúc xắc sáu mặt, còn `n` lần tung khác bị mất. Cho biết giá trị trung bình chính xác của tất cả các lần tung, hãy đưa ra `n` giá trị xúc xắc bất kỳ khớp với trung bình đó, hoặc mảng rỗng nếu không thể.

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ `n` giá trị từ 1 đến 6, tức `6^n` khả năng. Không khả thi, mà cũng không cần: đề chỉ đòi **một** đáp án.
- **Câu hỏi mở khoá:** trung bình thực ra cho ta biết điều gì? Nó cho biết **tổng**. Tất cả `m + n` lần tung phải cộng lại bằng `mean * (m + n)`; trừ đi tổng đã biết là ra tổng `need` mà các lần bị mất phải đạt.
- Bài toán thu lại thành: chia `need` thành `n` phần, mỗi phần trong `1..6`. Câu hỏi "có làm được không" trả lời ngay bằng hai cận: `n` con xúc xắc tạo được mọi tổng từ `n` (toàn 1) đến `6n` (toàn 6), và không gì ngoài khoảng đó.
- **Cách chia:** chia đều nhất có thể. Mỗi phần nhận `need / n` (làm tròn xuống), `need % n` phần đầu nhận thêm 1. Vì `n <= need <= 6n` nên mọi phần đều nằm trong `1..6`. Không cần mô phỏng, chỉ là số học.

### Kiến thức cần có trước

- Định nghĩa trung bình cộng: trung bình nhân số phần tử bằng tổng.
- Phép chia nguyên và phép lấy dư.
- Lập luận cận trên, cận dưới: tập giá trị nào là đạt được.

### Ý tưởng và sơ đồ

Ví dụ `rolls = [1, 5, 6]`, `mean = 3`, `n = 4`: tổng cần là `3 * 7 = 21`, đã có `12`, còn thiếu `need = 9`.

```mermaid
flowchart LR
    A["Tổng toàn bộ<br/>3 × (3 + 4) = 21"] --> B["Trừ tổng đã biết 12<br/>need = 9"]
    B --> C{"4 ≤ 9 ≤ 24?"}
    C -- "có" --> D["base = 9 / 4 = 2<br/>extra = 9 % 4 = 1"]
    D --> R(["[3, 2, 2, 2]"])
    C -- "không" --> F(["[]"])
```

Vì sao chia đều luôn cho giá trị hợp lệ:

```mermaid
flowchart TD
    N["n ≤ need ≤ 6n"] --> B1["base = need / n<br/>nằm trong 1..6"]
    B1 --> X{"base = 6?"}
    X -- "có" --> S["need = 6n nên extra = 0<br/>không ai vượt 6"]
    X -- "không" --> T["base + 1 ≤ 6<br/>phần nhận thêm vẫn hợp lệ"]
```

### Các bước giải

1. Tính `need = mean * (len(rolls) + n) - sum(rolls)`.
2. Nếu `need < n` hoặc `need > 6n`, trả về `[]`.
3. Tính `base = need / n` và `extra = need % n`.
4. Trả về `extra` giá trị `base + 1` rồi `n - extra` giá trị `base`.

### Độ phức tạp

- **Thời gian:** O(m + n): một lượt cộng các lần tung đã biết, một lượt tạo đáp án.
- **Bộ nhớ:** O(n) cho mảng kết quả.

### Sau bài này bạn nên biết

- **Biến điều kiện về tổng:** trung bình, "tổng chia hết", "cân bằng"... thường quy về một con số tổng duy nhất cần đạt.
- **Kiểm tra khả thi bằng cận:** khi mỗi phần tử nằm trong `[lo, hi]` và có thể chọn tự do, `n` phần tử đạt được **mọi** tổng trong `[n·lo, n·hi]`. Đây là lập luận "liên tục rời rạc" hay gặp.
- **Chia đều bằng `divmod`:** cách gọn nhất để rải một tổng thành `n` phần chênh nhau tối đa 1.
- Cẩn thận `need` có thể âm (các lần đã biết quá lớn); điều kiện `need < n` đã bắt luôn trường hợp này.
- Có nhiều đáp án đúng, nên kiểm thử kiểm tra tính chất (đủ `n` giá trị, trong `1..6`, đúng tổng) thay vì so một mảng cụ thể.

### Bài nâng cao gợi ý

- [1155. Number of Dice Rolls With Target Sum](10-quy-hoach-dong.md#p1155): đếm số cách đạt một tổng bằng xúc xắc, cần quy hoạch động thay vì số học.
- [1798. Maximum Number of Consecutive Values You Can Make](11-tham-lam.md#p1798): lập luận về khoảng tổng liên tục đạt được, như cận `n..6n` ở đây.
- [1981. Minimize the Difference Between Target and Chosen Elements](10-quy-hoach-dong.md#p1981): chọn mỗi hàng một phần tử để tổng gần đích nhất, khi không còn chọn tự do được.

### Bài liên quan (cùng tag)

- [1252. Cells with Odd Values in a Matrix](#p1252) (Array, Math, Simulation)
- [1806. Minimum Number of Operations to Reinitialize a Permutation](#p1806) (Array, Math, Simulation)
- [1823. Find the Winner of the Circular Game](#p1823) (Array, Math, Simulation)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)

---

## <a id="p2029"></a>2029. Stone Game IX

**Độ khó:** Trung bình · **Tag:** Array, Math, Greedy, Minimax, Counting, Game Theory, Nim Game, Zero-Sum Game · [Đề bài trên LeetCode](https://leetcode.com/problems/stone-game-ix/) · [Lời giải 4 ngôn ngữ](../../medium/2029-stone-game-ix/)

### Bài toán hỏi gì

Hai người lần lượt bốc một viên đá bất kỳ và cộng giá trị của nó vào một tổng chung. Ai làm tổng chia hết cho 3 thì thua; nếu hết đá mà chưa ai thua thì Bob (người đi sau) thắng. Hỏi Alice (người đi trước) có thắng được không khi cả hai chơi tối ưu.

### Cách nghĩ

- **Ngây thơ:** minimax trên mọi thứ tự bốc đá: số trạng thái bùng nổ theo n (tới 10^5), không thể làm.
- **Rút gọn trạng thái:** chỉ phần dư modulo 3 của tổng và của từng viên đá là quan trọng. Vậy đá chỉ có ba loại: dư 0, dư 1, dư 2, và trạng thái chỉ là ba con số đếm `c0, c1, c2` cùng tổng hiện tại mod 3.
- **Quan sát then chốt 1: nước đi gần như bị ép.** Bỏ qua đá dư 0, nếu tổng đang dư 1 thì không được thêm đá dư 2 (sẽ thành 0), nên buộc phải thêm dư 1, tổng thành 2; lúc tổng dư 2 thì buộc phải thêm dư 2, tổng quay lại 1. Vì vậy sau viên đầu tiên, dãy phần dư luôn có dạng `1, 1, 2, 1, 2, ...` hoặc `2, 2, 1, 2, 1, ...`. Lựa chọn thật sự duy nhất là **viên đầu tiên là 1 hay 2**.
- **Quan sát then chốt 2: đá dư 0 chỉ là "bỏ lượt".** Thêm 0 không đổi tổng, chỉ đổi người phải đi. Hai viên 0 triệt tiêu nhau, nên chỉ **tính chẵn lẻ** của `c0` là quan trọng.
- Từ đó chia hai trường hợp:
  - `c0` chẵn: Alice thắng khi và chỉ khi có cả đá dư 1 lẫn dư 2. Cô bắt đầu bằng loại ít hơn, và Bob sẽ là người đầu tiên bị kẹt (buộc phải tạo bội của 3). Nếu thiếu một loại, Alice hoặc tự thua, hoặc đá hết trước và Bob thắng.
  - `c0` lẻ: Bob có thêm một lần "bỏ lượt", đảo vai trò. Alice chỉ thắng khi một loại nhiều hơn loại kia **quá 2**, khi đó dãy ép buộc khiến Bob phải tạo bội của 3 trước khi đá hết.
- Đây là kiểu bài trò chơi điển hình: thay vì duyệt cây trò chơi, ta **tìm đại lượng bất biến** (phần dư, tính chẵn lẻ) rồi phân tích trường hợp.

### Kiến thức cần có trước

- Phép chia lấy dư và tính chất `(a + b) mod 3`.
- Khái niệm trò chơi tổng bằng không, chơi tối ưu (minimax) ở mức ý tưởng.
- Đếm tần suất bằng mảng nhỏ.

### Ý tưởng và sơ đồ

Dãy nước đi bị ép khi bỏ qua đá dư 0 (bắt đầu bằng viên dư 1):

```mermaid
flowchart LR
    S["Tổng = 0"] -- "Alice bốc dư 1" --> A["Tổng dư 1"]
    A -- "chỉ được bốc dư 1" --> B["Tổng dư 2"]
    B -- "chỉ được bốc dư 2" --> C["Tổng dư 1"]
    C -- "chỉ được bốc dư 1" --> D["Tổng dư 2"]
    D -- "hết loại cần bốc" --> L(["Người phải đi bị kẹt và thua"])
```

Quyết định cuối cùng chỉ dựa trên ba con số:

```mermaid
flowchart TD
    X["Đếm c0, c1, c2 theo mod 3"] --> Q{"c0 chẵn?"}
    Q -- "Có" --> E{"c1 ≥ 1 và c2 ≥ 1?"}
    E -- "Có" --> W1(["Alice thắng"])
    E -- "Không" --> L1(["Bob thắng"])
    Q -- "Không" --> O{"|c1 - c2| > 2?"}
    O -- "Có" --> W2(["Alice thắng"])
    O -- "Không" --> L2(["Bob thắng"])
```

Ví dụ `[3, 1, 1, 1, 1]`: `c0 = 1` (lẻ), `c1 = 4`, `c2 = 0`, chênh lệch 4 > 2. Alice bốc 1 (tổng 1), Bob dùng viên 3 để bỏ lượt, Alice bốc 1 (tổng 2)... cuối cùng Bob phải bốc viên 1 làm tổng thành 3k và thua.

### Các bước giải

1. Đếm số viên có phần dư 0, 1, 2 khi chia cho 3.
2. Nếu `c0` chẵn, trả về `c1 >= 1 và c2 >= 1`.
3. Nếu `c0` lẻ, trả về `|c1 - c2| > 2`.

### Độ phức tạp

- **Thời gian:** O(n), chỉ một lượt đếm.
- **Bộ nhớ:** O(1), ba biến đếm.

### Sau bài này bạn nên biết

- Với bài trò chơi có n lớn, hãy tìm cách **nén trạng thái** (ở đây là phần dư mod 3) và tìm các **nước đi bị ép**.
- Nước "không làm thay đổi gì" (thêm 0) tương đương một lần bỏ lượt; chỉ tính chẵn lẻ của chúng là quan trọng.
- Để chắc chắn về công thức suy ra bằng tay, hãy viết một minimax vét cạn cho n nhỏ và so sánh ngẫu nhiên: rất dễ nhầm ngưỡng "> 2" thành "≥ 2".
- Cẩn thận điều kiện "hết đá thì Bob thắng": nó khiến bài không đối xứng giữa hai người.

### Bài nâng cao gợi ý

- [292. Nim Game](#p0292): bài trò chơi nhập môn, lời giải là một đại lượng bất biến modulo.
- [877. Stone Game](10-quy-hoach-dong.md#p0877): trò chơi tổng bằng không, có thể giải bằng DP hoặc bằng lập luận toán học.
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140): khi không có công thức gọn, phải dùng DP minimax thật sự.
- [2038. Remove Colored Pieces if Both Neighbors are the Same Color](04-xu-ly-chuoi.md#p2038): một trò chơi khác mà nước đi của hai bên độc lập, chỉ cần đếm.

### Bài liên quan (cùng tag)

- [1686. Stone Game VI](11-tham-lam.md#p1686) (Array, Game Theory, Greedy, Math, Minimax, Zero-Sum Game)
- [486. Predict the Winner](10-quy-hoach-dong.md#p0486) (Array, Game Theory, Math, Minimax, Zero-Sum Game)
- [877. Stone Game](10-quy-hoach-dong.md#p0877) (Array, Game Theory, Math, Minimax, Zero-Sum Game)
- [1140. Stone Game II](10-quy-hoach-dong.md#p1140) (Array, Game Theory, Math, Minimax, Zero-Sum Game)
- [1406. Stone Game III](10-quy-hoach-dong.md#p1406) (Array, Game Theory, Math, Minimax, Zero-Sum Game)
- [1510. Stone Game IV](10-quy-hoach-dong.md#p1510) (Game Theory, Math, Minimax, Nim Game, Zero-Sum Game)

---

## <a id="p2044"></a>2044. Count Number of Maximum Bitwise-OR Subsets

**Độ khó:** Trung bình · **Tag:** Array, Backtracking, Bit Manipulation, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/) · [Lời giải 4 ngôn ngữ](../../medium/2044-count-number-of-maximum-bitwise-or-subsets/)

### Bài toán hỏi gì

Cho một mảng nhỏ (tối đa 16 phần tử) các số nguyên dương. Trong mọi tập con khác rỗng (phân biệt theo chỉ số, không theo giá trị), hãy tìm giá trị OR theo bit lớn nhất có thể đạt được và đếm xem có bao nhiêu tập con đạt đúng giá trị đó.

### Cách nghĩ

- **Câu hỏi thứ nhất: OR lớn nhất là bao nhiêu?** Phép OR chỉ có thể **bật thêm** bit, không bao giờ tắt bit nào. Thêm phần tử vào tập con thì OR chỉ tăng hoặc giữ nguyên. Vậy OR lớn nhất chính là OR của **cả mảng**. Không cần tìm kiếm gì cho phần này.
- **Câu hỏi thứ hai: đếm tập con có OR bằng mục tiêu.** Với n <= 16 chỉ có 2^16 = 65536 tập con, nên liệt kê toàn bộ là hoàn toàn khả thi. Có hai cách: duyệt mặt nạ bit từ 1 đến 2^n - 1, hoặc DFS "lấy / không lấy" từng phần tử.
- **Cắt tỉa đẹp:** trong DFS, một khi OR hiện tại đã bằng mục tiêu ở bước `i`, mọi lựa chọn cho `n - i` phần tử còn lại đều giữ OR ở mục tiêu (vì OR không thể vượt OR của cả mảng). Nhánh đó đóng góp ngay `2^(n - i)` tập con, khỏi đi tiếp.
- Tập rỗng có OR bằng 0, mà mục tiêu luôn dương, nên nó tự động không được đếm.

### Kiến thức cần có trước

- Phép toán bit OR và tính chất "chỉ bật thêm bit".
- Liệt kê tập con bằng quay lui hoặc mặt nạ bit, xem [78. Subsets](09-quay-lui.md#p0078).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 1]`, mục tiêu `3 | 1 = 3`. Cây quyết định "lấy / bỏ":

```mermaid
flowchart TD
    R["i = 0, OR = 0"] -- "lấy 3" --> A["i = 1, OR = 3<br/>đã đạt mục tiêu: +2^1 = 2"]
    R -- "bỏ 3" --> B["i = 1, OR = 0"]
    B -- "lấy 1" --> C["i = 2, OR = 1<br/>hết phần tử: +0"]
    B -- "bỏ 1" --> D["i = 2, OR = 0<br/>hết phần tử: +0"]
```

Hai tập con đạt OR = 3 là `{3}` và `{3, 1}`, đúng bằng `2^1` mà nút A trả về ngay.

```mermaid
flowchart TD
    S["dfs(i, cur)"] --> Q1{"cur == target?"}
    Q1 -- "Có" --> R1(["trả về 2^(n - i)"])
    Q1 -- "Không" --> Q2{"i == n?"}
    Q2 -- "Có" --> R0(["trả về 0"])
    Q2 -- "Không" --> SUM(["dfs(i+1, cur | nums[i])<br/>+ dfs(i+1, cur)"])
```

### Các bước giải

1. Tính `target` = OR của mọi phần tử.
2. Định nghĩa `dfs(i, cur)`: nếu `cur == target` trả `2^(n - i)`; nếu `i == n` trả 0; ngược lại trả tổng của nhánh lấy `nums[i]` và nhánh bỏ.
3. Trả về `dfs(0, 0)`.

### Độ phức tạp

- **Thời gian:** O(2^n) trường hợp xấu nhất, với n <= 16; nhánh cắt tỉa thường làm nhanh hơn nhiều.
- **Bộ nhớ:** O(n) cho độ sâu đệ quy.

### Sau bài này bạn nên biết

- **Tính đơn điệu của OR (và AND):** OR của tập lớn hơn luôn chứa OR của tập nhỏ hơn; AND thì ngược lại. Nhận ra điều này thường biến câu hỏi "lớn nhất" thành tính toán trực tiếp.
- Khi n nhỏ (<= 20), liệt kê 2^n tập con là lời giải hợp lệ; hãy kiểm tra giới hạn trước khi tìm thuật toán phức tạp.
- Cắt tỉa bằng cách **đếm gộp** cả nhánh khi biết chắc mọi lá trong đó đều thỏa: kỹ thuật hữu ích trong nhiều bài đếm bằng quay lui.

### Bài nâng cao gợi ý

- [1863. Sum of All Subset XOR Totals](#p1863): cũng duyệt mọi tập con nhưng với XOR, không có tính đơn điệu như OR.
- [2275. Largest Combination With Bitwise AND Greater Than Zero](https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/): suy luận theo từng bit thay vì liệt kê tập con.
- [898. Bitwise ORs of Subarrays](#p0898): tận dụng việc OR chỉ bật thêm bit để giới hạn số giá trị khác nhau trên các mảng con.
- [78. Subsets](09-quay-lui.md#p0078): nền tảng liệt kê tập con bằng quay lui và mặt nạ bit.

### Bài liên quan (cùng tag)

- [1601. Maximum Number of Achievable Transfer Requests](09-quay-lui.md#p1601) (Array, Backtracking, Bit Manipulation, Enumeration)
- [1863. Sum of All Subset XOR Totals](#p1863) (Array, Backtracking, Bit Manipulation, Enumeration)
- [78. Subsets](09-quay-lui.md#p0078) (Array, Backtracking, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Array, Backtracking, Bit Manipulation)
- [473. Matchsticks to Square](09-quay-lui.md#p0473) (Array, Backtracking, Bit Manipulation)
- [491. Non-decreasing Subsequences](09-quay-lui.md#p0491) (Array, Backtracking, Bit Manipulation)

---

## <a id="p2048"></a>2048. Next Greater Numerically Balanced Number

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, Backtracking, Counting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/next-greater-numerically-balanced-number/) · [Lời giải 4 ngôn ngữ](../../medium/2048-next-greater-numerically-balanced-number/)

### Bài toán hỏi gì

Gọi một số là "cân bằng" nếu mỗi chữ số `d` có mặt trong nó xuất hiện đúng `d` lần (vì vậy chữ số 0 không bao giờ có mặt). Cho `n`, hãy tìm số cân bằng nhỏ nhất **lớn hơn ngặt** `n`.

### Cách nghĩ

- **Hai hướng tự nhiên:** (1) thử lần lượt `n + 1`, `n + 2`, ... cho tới khi gặp số cân bằng; (2) sinh sẵn mọi số cân bằng bằng quay lui rồi chọn số nhỏ nhất lớn hơn `n`.
- **Câu hỏi quyết định: phải thử bao nhiêu số?** Hãy chặn trên đáp án. Với `n <= 10^6`, số cân bằng 7 chữ số nhỏ nhất là `1224444` (dùng một chữ số 1, hai chữ số 2 và bốn chữ số 4, tổng 1 + 2 + 4 = 7 chữ số), nên đáp án không bao giờ vượt quá nó. Khoảng trống lớn nhất giữa hai số cân bằng trong vùng này nằm giữa `666666` và `1224444`, chừng 560 nghìn số. Mỗi lần kiểm tra chỉ đếm 7 chữ số.
- Vậy cách (1) tốn cỡ vài triệu phép tính: đủ nhanh và đơn giản hơn hẳn. Đây là bài học về **đánh giá giới hạn trước khi tối ưu**.
- **Khi nào cần cách (2)?** Nếu `n` lớn hơn nhiều (ví dụ 10^15), khoảng trống giữa các số cân bằng quá lớn, lúc đó phải sinh: chọn một tập chữ số có tổng giá trị bằng độ dài, rồi sinh các hoán vị của đa tập theo thứ tự tăng.
- **Kiểm tra cân bằng:** đếm số lần xuất hiện mỗi chữ số trong mảng 10 ô, rồi yêu cầu mỗi ô hoặc bằng 0, hoặc bằng chính chữ số đó. Nếu chữ số 0 xuất hiện thì `count[0]` lớn hơn 0, tức vừa khác 0 vừa khác giá trị chữ số (cũng là 0), nên số đó tự động bị loại: không cần xử lý riêng.

### Kiến thức cần có trước

- Tách chữ số bằng `% 10` và `/ 10`.
- Đếm tần suất bằng mảng nhỏ thay cho bảng băm.
- Ước lượng độ phức tạp từ giới hạn đề.

### Ý tưởng và sơ đồ

Thử từ `n = 1`: số 2 có một chữ số 2 (cần hai) nên hỏng, ... tới `22` thì chữ số 2 xuất hiện đúng hai lần.

```mermaid
flowchart TD
    S["x = n + 1"] --> C["Đếm chữ số của x vào count[0..9]"]
    C --> Q{"Mọi d: count[d] = 0<br/>hoặc count[d] = d?"}
    Q -- "Có" --> R(["Trả về x"])
    Q -- "Không" --> I["x = x + 1"] --> C
```

Các số cân bằng xếp theo số chữ số, cho thấy vì sao khoảng trống bị chặn:

```mermaid
flowchart LR
    L1["1 chữ số: 1"] --> L2["2 chữ số: 22"]
    L2 --> L3["3 chữ số: 122, 212, 221, 333"]
    L3 --> L4["4 chữ số: 1333 ... 4444"]
    L4 --> L6["6 chữ số: lớn nhất 666666"]
    L6 --> L7["7 chữ số: nhỏ nhất 1224444"]
```

### Các bước giải

1. Đặt `x = n + 1`.
2. Đếm các chữ số của `x`; nếu mọi chữ số `d` có mặt đều xuất hiện đúng `d` lần thì trả về `x`.
3. Ngược lại tăng `x` và lặp lại.

### Độ phức tạp

- **Thời gian:** O(A · D) với A là khoảng cách tới đáp án (tối đa khoảng 5,6·10^5 trong giới hạn đề) và D = 7 chữ số.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Chặn trên đáp án trước khi chọn thuật toán:** nhiều bài trông như cần quay lui, nhưng giới hạn nhỏ cho phép thử thẳng.
- Mảng đếm 10 ô là công cụ chuẩn cho mọi bài về tần suất chữ số.
- Khi phải sinh số theo ràng buộc về đa tập chữ số, hãy tách thành hai bước: chọn tập chữ số (tổ hợp) rồi sắp xếp chúng (hoán vị của đa tập).

### Bài nâng cao gợi ý

- [31. Next Permutation](02-hai-con-tro.md#p0031): sinh hoán vị kế tiếp theo thứ tự từ điển, công cụ cho hướng "sinh số cân bằng" khi giới hạn lớn.
- [556. Next Greater Element III](#p0556): số nhỏ nhất lớn hơn n dùng cùng tập chữ số, áp dụng trực tiếp ý của bài 31.
- [1291. Sequential Digits](#p1291): liệt kê có hệ thống các số thỏa ràng buộc chữ số thay vì thử từng số.

### Bài liên quan (cùng tag)

- [869. Reordered Power of 2](#p0869) (Counting, Enumeration, Hash Table, Math)
- [2014. Longest Subsequence Repeated k Times](04-xu-ly-chuoi.md#p2014) (Backtracking, Counting, Enumeration, Hash Table)
- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Counting, Hash Table, Math)
- [970. Powerful Integers](#p0970) (Enumeration, Hash Table, Math)
- [996. Number of Squareful Arrays](09-quay-lui.md#p0996) (Backtracking, Hash Table, Math)
- [1079. Letter Tile Possibilities](09-quay-lui.md#p1079) (Backtracking, Counting, Hash Table)

---

## <a id="p2081"></a>2081. Sum of k-Mirror Numbers

**Độ khó:** Khó · **Tag:** Math, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-k-mirror-numbers/) · [Lời giải 4 ngôn ngữ](../../hard/2081-sum-of-k-mirror-numbers/)

### Bài toán hỏi gì

Một số nguyên dương gọi là **k-gương** nếu nó đọc xuôi hay ngược đều như nhau cả khi viết ở hệ thập phân lẫn khi viết ở hệ cơ số `k` (không có số 0 ở đầu). Cho `k` và `n`, tính tổng của `n` số k-gương nhỏ nhất.

### Cách nghĩ

- **Ngây thơ:** duyệt `1, 2, 3, ...`, kiểm tra từng số có đối xứng ở cả hai hệ không. Nhưng số k-gương thứ 30 với `k = 7` đã lên tới khoảng 6,4 · 10^10: duyệt từng số là không thể.
- **Câu hỏi mở khóa:** điều kiện nào **hiếm hơn** và **dễ sinh ra hơn**? Số đối xứng thập phân rất thưa (đến 10^10 chỉ có khoảng 2 · 10^5 số), và mỗi số đối xứng được xác định hoàn toàn bởi **nửa trái** của nó. Vậy thay vì lọc, ta **sinh trực tiếp** các số đối xứng thập phân, rồi chỉ kiểm tra điều kiện còn lại (đối xứng ở hệ `k`).
- **Sinh theo thứ tự tăng dần:** số có ít chữ số hơn thì nhỏ hơn; với cùng độ dài, nửa trái lớn hơn cho số lớn hơn. Vậy duyệt độ dài `1, 2, 3, ...`, và với mỗi độ dài duyệt nửa trái tăng dần. Nhờ thứ tự này, `n` số đầu tiên tìm được chính là `n` số nhỏ nhất, dừng ngay khi đủ.
- **Dựng số từ nửa trái:** độ dài chẵn thì nối nửa trái với nửa trái đảo ngược (`123 → 123321`); độ dài lẻ thì chữ số giữa không lặp lại (`123 → 12321`), nên bỏ chữ số cuối của nửa trái trước khi đảo.
- Kiểm tra hệ `k`: tách chữ số bằng `% k` và `/ k`, rồi so hai đầu.

### Kiến thức cần có trước

- Kiểm tra số đối xứng (xem [9. Palindrome Number](#p0009)).
- Đổi cơ số bằng phép chia lấy dư.
- Ý tưởng "sinh thay vì lọc": liệt kê trực tiếp đối tượng hiếm hơn.

### Ý tưởng và sơ đồ

Sinh số đối xứng thập phân từ nửa trái:

```mermaid
flowchart TD
    L["Độ dài length, half = ceil(length / 2)"] --> F["left chạy từ 10^(half-1) đến 10^half - 1"]
    F --> Q{"length lẻ?"}
    Q -- "Có" --> O["Bỏ chữ số cuối của left rồi đảo<br/>123 → 12 | 1 → 12321"]
    Q -- "Không" --> E["Đảo nguyên left<br/>123 → 123321"]
    O --> K{"Đối xứng ở hệ k?"}
    E --> K
    K -- "Có" --> A["Cộng vào tổng, đếm + 1"]
    K -- "Không" --> F
    A --> D{"Đã đủ n số?"}
    D -- "Có" --> R(["Trả về tổng"])
    D -- "Không" --> F
```

Ví dụ `k = 2`, `n = 5`: duyệt các số đối xứng thập phân theo thứ tự và lọc theo hệ nhị phân.

```mermaid
flowchart LR
    A["1 = 1₂ ✓"] --> B["2 = 10₂ ✗"]
    B --> C["3 = 11₂ ✓"]
    C --> D["4 ✗, 5 = 101₂ ✓, 6 ✗"]
    D --> E["7 = 111₂ ✓, 8 ✗"]
    E --> F["9 = 1001₂ ✓"]
    F --> R(["1 + 3 + 5 + 7 + 9 = 25"])
```

### Các bước giải

1. Với `length = 1, 2, 3, ...`: tính `half = (length + 1) / 2`.
2. Với mỗi `left` từ `10^(half - 1)` đến `10^half - 1`: dựng số đối xứng `v` bằng cách nối các chữ số của `left` (đã bỏ chữ số cuối nếu `length` lẻ) theo thứ tự ngược.
3. Đổi `v` sang hệ `k`; nếu dãy chữ số đối xứng thì cộng `v` vào tổng và tăng bộ đếm.
4. Khi bộ đếm đạt `n`, trả về tổng (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O(P · log V), với `V` là số k-gương lớn nhất cần tìm và `P ≈ 2√V` là số số đối xứng thập phân không vượt quá `V` (dưới một triệu trong giới hạn của bài); mỗi lần kiểm tra mất O(log V).
- **Bộ nhớ:** O(log V) cho bộ đệm chữ số.

### Sau bài này bạn nên biết

- **Sinh thay vì lọc:** khi có hai điều kiện, hãy liệt kê theo điều kiện hiếm hơn và có cấu trúc, rồi lọc theo điều kiện còn lại.
- Số đối xứng được xác định bởi nửa trái; duyệt nửa trái tăng dần theo từng độ dài cho số đối xứng tăng dần.
- Kết quả có thể vượt 32 bit: dùng `long` trong C#; trong JS/TS giá trị vẫn nhỏ hơn 2^53 nên `number` đủ chính xác.
- Phân biệt độ dài chẵn và lẻ khi dựng số, đây là chỗ dễ sai nhất.

### Bài nâng cao gợi ý

- [906. Super Palindromes](#p0906): sinh số đối xứng rồi bình phương, cùng ý tưởng "sinh nửa trái".
- [564. Find the Closest Palindrome](#p0564): dựng số đối xứng gần nhất từ nửa trái và các trường hợp biên.
- [479. Largest Palindrome Product](#p0479): duyệt số đối xứng từ lớn xuống và kiểm tra tính phân tích được.

### Bài liên quan (cùng tag)

- [204. Count Primes](#p0204) (Enumeration, Math)
- [479. Largest Palindrome Product](#p0479) (Enumeration, Math)
- [829. Consecutive Numbers Sum](#p0829) (Enumeration, Math)
- [869. Reordered Power of 2](#p0869) (Enumeration, Math)
- [906. Super Palindromes](#p0906) (Enumeration, Math)
- [970. Powerful Integers](#p0970) (Enumeration, Math)
