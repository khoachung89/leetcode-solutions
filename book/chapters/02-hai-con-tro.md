# Chương 2. Hai con trỏ

Hai con trỏ (two pointers) là kỹ thuật dùng **hai chỉ số cùng di chuyển trên một mảng** (hoặc trên hai mảng) theo một quy tắc, sao cho mỗi bước loại bỏ được một phần không gian tìm kiếm. Nhờ đó, những bài mà lời giải ngây thơ phải xét mọi cặp O(n²) thường chỉ còn một lượt O(n), và hầu như không tốn bộ nhớ phụ.

Sức mạnh của kỹ thuật này không nằm ở "có hai biến chỉ số", mà ở **lý lẽ loại trừ**: tại mỗi bước, ta chứng minh được rằng một trong hai đầu không thể nằm trong đáp án tốt hơn, nên bỏ nó đi mà không cần thử.

## Kiến thức nền

- **Mảng đã sắp xếp** là môi trường quen thuộc nhất: tổng của hai đầu quá nhỏ thì chỉ có thể tăng bằng cách dời đầu trái, quá lớn thì dời đầu phải. Nhiều bài phải **sắp xếp trước** (O(n log n)) để có tính chất này.
- **Bất biến (invariant):** mỗi con trỏ chia mảng thành các vùng có ý nghĩa rõ ràng ("mọi thứ bên trái `k` là phần đã giữ lại", "mọi thứ bên phải `high` là số 2"). Viết bất biến ra giấy là cách chắc nhất để code đúng.
- **Sửa tại chỗ (in-place):** con trỏ ghi không bao giờ vượt con trỏ đọc, nên không ghi đè lên dữ liệu chưa đọc.
- **Chống trùng lặp:** sau khi sắp xếp, các giá trị bằng nhau đứng cạnh nhau; bỏ qua trùng chỉ là "giá trị này bằng giá trị trước thì bỏ".

## Các mẫu tư duy thường gặp

1. **Hai đầu tiến vào giữa (ngược chiều):** `left = 0`, `right = n - 1`. Mỗi bước dời một đầu dựa trên một lý lẽ loại trừ. Dùng cho tìm cặp trên mảng sắp xếp, bài chứa nước, bài bẫy nước mưa, đảo ngược.
2. **Đọc và ghi (cùng chiều):** con trỏ đọc đi qua mọi phần tử, con trỏ ghi đánh dấu cuối phần "giữ lại". Dùng để lọc, nén, xóa trùng tại chỗ.
3. **Neo một phần tử + hai con trỏ:** cố định một (hoặc vài) phần tử bằng vòng lặp ngoài, phần còn lại là bài tìm cặp. Đây là cách giải họ bài k-Sum: 3Sum, 4Sum, 3Sum gần nhất.
4. **Phân hoạch bằng nhiều con trỏ:** chia mảng thành các vùng theo giá trị (bài lá cờ Hà Lan, bước phân hoạch của quicksort).
5. **Trộn từ cuối:** khi trộn hai mảng đã sắp xếp vào chỗ trống ở cuối một mảng, đi từ cuối để không ghi đè dữ liệu chưa đọc.
6. **Quét từ phải tìm "điểm gãy":** tìm vị trí cuối cùng mà một tính chất (ví dụ tăng dần) bị phá vỡ, rồi xử lý phần đuôi, như trong bài hoán vị kế tiếp.

```mermaid
flowchart TD
    P["Bài toán trên mảng/chuỗi"] --> Q1{"Tìm cặp/bộ có tổng,<br/>hiệu, diện tích tối ưu?"}
    Q1 -- "Có" --> Q2{"Mảng đã sắp xếp<br/>hoặc sắp xếp được?"}
    Q2 -- "Có, cần cặp" --> T1["Hai đầu tiến vào giữa"]
    Q2 -- "Có, cần bộ 3, 4" --> T3["Neo phần tử + hai con trỏ"]
    Q2 -- "Không được sắp xếp<br/>(cần giữ chỉ số)" --> H["Bảng băm (chương 1)"]
    Q1 -- "Không" --> Q3{"Lọc / xóa / nén<br/>tại chỗ?"}
    Q3 -- "Có" --> T2["Đọc và ghi cùng chiều"]
    Q3 -- "Không" --> Q4{"Chia mảng thành<br/>vài nhóm giá trị?"}
    Q4 -- "Có" --> T4["Phân hoạch nhiều con trỏ"]
    Q4 -- "Không" --> Q5{"Trộn hai dãy đã sắp xếp,<br/>chỗ trống ở cuối?"}
    Q5 -- "Có" --> T5["Trộn từ cuối"]
    Q5 -- "Không" --> O["Xem cửa sổ trượt,<br/>ngăn xếp đơn điệu, ..."]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 11 | [Container With Most Water](#p0011) · [▶ Hoạt hình](../../medium/0011-container-with-most-water/animation.html) | Trung bình | Two pointers from both ends, always moving the shorter wall |
| 15 | [3Sum](#p0015) · [▶ Hoạt hình](../../medium/0015-3sum/animation.html) | Trung bình | Sort, then two pointers around each anchor, skipping duplicates |
| 16 | [3Sum Closest](#p0016) · [▶ Hoạt hình](../../medium/0016-3sum-closest/animation.html) | Trung bình | Sort, then two pointers per anchor while tracking the nearest sum |
| 18 | [4Sum](#p0018) · [▶ Hoạt hình](../../medium/0018-4sum/animation.html) | Trung bình | Sort, fix two values, two pointers for the rest, skipping duplicates |
| 26 | [Remove Duplicates from Sorted Array](#p0026) · [▶ Hoạt hình](../../easy/0026-remove-duplicates-from-sorted-array/animation.html) | Dễ | Read/write pointers: copy each new value to the write position |
| 27 | [Remove Element](#p0027) · [▶ Hoạt hình](../../easy/0027-remove-element/animation.html) | Dễ | Read/write two pointers, compacting kept values to the front |
| 31 | [Next Permutation](#p0031) · [▶ Hoạt hình](../../medium/0031-next-permutation/animation.html) | Trung bình | Find the rightmost ascent, swap with its successor, reverse the suffix |
| 42 | [Trapping Rain Water](#p0042) · [▶ Hoạt hình](../../hard/0042-trapping-rain-water/animation.html) | Khó | Two pointers moving in from the lower wall, tracking running maxima |
| 75 | [Sort Colors](#p0075) · [▶ Hoạt hình](../../medium/0075-sort-colors/animation.html) | Trung bình | Dutch national flag: three-way partition in one pass |
| 80 | [Remove Duplicates from Sorted Array II](#p0080) · [▶ Hoạt hình](../../medium/0080-remove-duplicates-from-sorted-array-ii/animation.html) | Trung bình | Read/write pointers: keep a value unless it equals the one two slots back |
| 88 | [Merge Sorted Array](#p0088) · [▶ Hoạt hình](../../easy/0088-merge-sorted-array/animation.html) | Dễ | Three pointers filling nums1 from the back |
| 125 | [Valid Palindrome](#p0125) · [▶ Hoạt hình](../../easy/0125-valid-palindrome/animation.html) | Dễ | Two pointers skipping non-alphanumeric characters |
| 151 | [Reverse Words in a String](#p0151) · [▶ Hoạt hình](../../medium/0151-reverse-words-in-a-string/animation.html) | Trung bình | Scan from the right, cutting out each word with two pointers |
| 165 | [Compare Version Numbers](#p0165) · [▶ Hoạt hình](../../medium/0165-compare-version-numbers/animation.html) | Trung bình | Two pointers parsing one revision at a time |
| 167 | [Two Sum II - Input Array Is Sorted](#p0167) · [▶ Hoạt hình](../../medium/0167-two-sum-ii-input-array-is-sorted/animation.html) | Trung bình | Two pointers moving inward from both ends |
| 189 | [Rotate Array](#p0189) · [▶ Hoạt hình](../../medium/0189-rotate-array/animation.html) | Trung bình | Three reversals in place |
| 283 | [Move Zeroes](#p0283) · [▶ Hoạt hình](../../easy/0283-move-zeroes/animation.html) | Dễ | Read/write pointers, swapping non-zeros forward |
| 287 | [Find the Duplicate Number](#p0287) · [▶ Hoạt hình](../../medium/0287-find-the-duplicate-number/animation.html) | Trung bình | Floyd's cycle detection on index -> value links |
| 344 | [Reverse String](#p0344) · [▶ Hoạt hình](../../easy/0344-reverse-string/animation.html) | Dễ | Two pointers swapping from both ends |
| 345 | [Reverse Vowels of a String](#p0345) · [▶ Hoạt hình](../../easy/0345-reverse-vowels-of-a-string/animation.html) | Dễ | Two pointers that skip non-vowels and swap vowels |
| 392 | [Is Subsequence](#p0392) · [▶ Hoạt hình](../../easy/0392-is-subsequence/animation.html) | Dễ | Greedy two pointers |
| 443 | [String Compression](#p0443) · [▶ Hoạt hình](../../medium/0443-string-compression/animation.html) | Trung bình | Read and write pointers over runs, in place |
| 455 | [Assign Cookies](#p0455) · [▶ Hoạt hình](../../easy/0455-assign-cookies/animation.html) | Dễ | Greedy two pointers after sorting |
| 457 | [Circular Array Loop](#p0457) · [▶ Hoạt hình](../../medium/0457-circular-array-loop/animation.html) | Trung bình | Floyd cycle detection with direction check |
| 466 | [Count The Repetitions](#p0466) · [▶ Hoạt hình](../../hard/0466-count-the-repetitions/animation.html) | Khó | Greedy matching with cycle detection on the position in s2 |
| 475 | [Heaters](#p0475) · [▶ Hoạt hình](../../medium/0475-heaters/animation.html) | Trung bình | Sort both lists, two pointers to the nearest heater |
| 481 | [Magical String](#p0481) · [▶ Hoạt hình](../../medium/0481-magical-string/animation.html) | Trung bình | Generate the string with a read pointer and a write end |
| 522 | [Longest Uncommon Subsequence II](#p0522) · [▶ Hoạt hình](../../medium/0522-longest-uncommon-subsequence-ii/animation.html) | Trung bình | Check each whole string with a two-pointer subsequence test |
| 524 | [Longest Word in Dictionary through Deleting](#p0524) · [▶ Hoạt hình](../../medium/0524-longest-word-in-dictionary-through-deleting/animation.html) | Trung bình | Two-pointer subsequence check, keep the best candidate |
| 541 | [Reverse String II](#p0541) · [▶ Hoạt hình](../../easy/0541-reverse-string-ii/animation.html) | Dễ | Step by 2k; reverse the first k of each block with two pointers |
| 557 | [Reverse Words in a String III](#p0557) · [▶ Hoạt hình](../../easy/0557-reverse-words-in-a-string-iii/animation.html) | Dễ | Two pointers reversing each word |
| 581 | [Shortest Unsorted Continuous Subarray](#p0581) · [▶ Hoạt hình](../../medium/0581-shortest-unsorted-continuous-subarray/animation.html) | Trung bình | Two passes with running max and running min |
| 611 | [Valid Triangle Number](#p0611) · [▶ Hoạt hình](../../medium/0611-valid-triangle-number/animation.html) | Trung bình | Sort, fix the largest side, count pairs with two pointers |
| 633 | [Sum of Square Numbers](#p0633) · [▶ Hoạt hình](../../medium/0633-sum-of-square-numbers/animation.html) | Trung bình | Two pointers over square roots |
| 658 | [Find K Closest Elements](#p0658) · [▶ Hoạt hình](../../medium/0658-find-k-closest-elements/animation.html) | Trung bình | Binary search on the left edge of the k-wide window |
| 680 | [Valid Palindrome II](#p0680) · [▶ Hoạt hình](../../easy/0680-valid-palindrome-ii/animation.html) | Dễ | Two pointers; at the first mismatch try skipping either side once |
| 696 | [Count Binary Substrings](#p0696) · [▶ Hoạt hình](../../easy/0696-count-binary-substrings/animation.html) | Dễ | Run-length groups, add min of neighbouring runs |
| 719 | [Find K-th Smallest Pair Distance](#p0719) · [▶ Hoạt hình](../../hard/0719-find-k-th-smallest-pair-distance/animation.html) | Khó | Binary search on the answer with a sliding-window count |
| 777 | [Swap Adjacent in LR String](#p0777) · [▶ Hoạt hình](../../medium/0777-swap-adjacent-in-lr-string/animation.html) | Trung bình | Two pointers over the non-X characters |
| 786 | [K-th Smallest Prime Fraction](#p0786) · [▶ Hoạt hình](../../medium/0786-k-th-smallest-prime-fraction/animation.html) | Trung bình | Binary search on the fraction value with a two-pointer count |
| 795 | [Number of Subarrays with Bounded Maximum](#p0795) · [▶ Hoạt hình](../../medium/0795-number-of-subarrays-with-bounded-maximum/animation.html) | Trung bình | One pass tracking the last too-big and last in-range index |
| 809 | [Expressive Words](#p0809) · [▶ Hoạt hình](../../medium/0809-expressive-words/animation.html) | Trung bình | Run-length comparison with two pointers |
| 821 | [Shortest Distance to a Character](#p0821) · [▶ Hoạt hình](../../easy/0821-shortest-distance-to-a-character/animation.html) | Dễ | Two passes: nearest occurrence on the left, then on the right |
| 825 | [Friends Of Appropriate Ages](#p0825) · [▶ Hoạt hình](../../medium/0825-friends-of-appropriate-ages/animation.html) | Trung bình | Counting sort by age plus prefix sums over the allowed age window |
| 826 | [Most Profit Assigning Work](#p0826) · [▶ Hoạt hình](../../medium/0826-most-profit-assigning-work/animation.html) | Trung bình | Sort jobs and workers, sweep with a running best profit |
| 832 | [Flipping an Image](#p0832) · [▶ Hoạt hình](../../easy/0832-flipping-an-image/animation.html) | Dễ | Two pointers per row with XOR inversion |
| 844 | [Backspace String Compare](#p0844) · [▶ Hoạt hình](../../easy/0844-backspace-string-compare/animation.html) | Dễ | Two pointers from the end, skipping deleted characters |
| 845 | [Longest Mountain in Array](#p0845) · [▶ Hoạt hình](../../medium/0845-longest-mountain-in-array/animation.html) | Trung bình | One pass: climb up, then down, from each left foot |
| 876 | [Middle of the Linked List](#p0876) · [▶ Hoạt hình](../../easy/0876-middle-of-the-linked-list/animation.html) | Dễ | Slow and fast pointers |
| 881 | [Boats to Save People](#p0881) · [▶ Hoạt hình](../../medium/0881-boats-to-save-people/animation.html) | Trung bình | Sort and greedy two pointers |
| 896 | [Monotonic Array](#p0896) · [▶ Hoạt hình](../../easy/0896-monotonic-array/animation.html) | Dễ | One pass with two flags (can still be non-decreasing / non-increasing) |
| 905 | [Sort Array By Parity](#p0905) · [▶ Hoạt hình](../../easy/0905-sort-array-by-parity/animation.html) | Dễ | Two pointers swapping evens to the front in place |
| 917 | [Reverse Only Letters](#p0917) · [▶ Hoạt hình](../../easy/0917-reverse-only-letters/animation.html) | Dễ | Two pointers skipping non-letters |
| 922 | [Sort Array By Parity II](#p0922) · [▶ Hoạt hình](../../easy/0922-sort-array-by-parity-ii/animation.html) | Dễ | Two pointers over even and odd indexes, swapping misplaced pairs |
| 923 | [3Sum With Multiplicity](#p0923) · [▶ Hoạt hình](../../medium/0923-3sum-with-multiplicity/animation.html) | Trung bình | Count values, enumerate value triples, combinatorics |
| 925 | [Long Pressed Name](#p0925) · [▶ Hoạt hình](../../easy/0925-long-pressed-name/animation.html) | Dễ | Two pointers, extra chars must repeat the previous one |
| 941 | [Valid Mountain Array](#p0941) · [▶ Hoạt hình](../../easy/0941-valid-mountain-array/animation.html) | Dễ | Walk up, then walk down |
| 942 | [DI String Match](#p0942) · [▶ Hoạt hình](../../easy/0942-di-string-match/animation.html) | Dễ | Greedy with the lowest and highest unused numbers |
| 948 | [Bag of Tokens](#p0948) · [▶ Hoạt hình](../../medium/0948-bag-of-tokens/animation.html) | Trung bình | Greedy two pointers on sorted tokens |
| 969 | [Pancake Sorting](#p0969) · [▶ Hoạt hình](../../medium/0969-pancake-sorting/animation.html) | Trung bình | Two flips per size bring the largest unsorted value to its place |
| 977 | [Squares of a Sorted Array](#p0977) · [▶ Hoạt hình](../../easy/0977-squares-of-a-sorted-array/animation.html) | Dễ | Two pointers from both ends, filling the result from the back |
| 986 | [Interval List Intersections](#p0986) · [▶ Hoạt hình](../../medium/0986-interval-list-intersections/animation.html) | Trung bình | Two pointers, advancing the interval that ends first |
| 1023 | [Camelcase Matching](#p1023) · [▶ Hoạt hình](../../medium/1023-camelcase-matching/animation.html) | Trung bình | Two pointers: subsequence check that rejects extra uppercase |
| 1089 | [Duplicate Zeros](#p1089) · [▶ Hoạt hình](../../easy/1089-duplicate-zeros/animation.html) | Dễ | Count the shift, then copy backwards in place |
| 1237 | [Find Positive Integer Solution for a Given Equation](#p1237) · [▶ Hoạt hình](../../medium/1237-find-positive-integer-solution-for-a-given-equation/animation.html) | Trung bình | Two pointers on a monotone grid (staircase walk) |
| 1332 | [Remove Palindromic Subsequences](#p1332) · [▶ Hoạt hình](../../easy/1332-remove-palindromic-subsequences/animation.html) | Dễ | Observation: answer is 1 if palindrome, else 2 |
| 1471 | [The k Strongest Values in an Array](#p1471) · [▶ Hoạt hình](../../medium/1471-the-k-strongest-values-in-an-array/animation.html) | Trung bình | Sort, then two pointers from both ends |
| 1498 | [Number of Subsequences That Satisfy the Given Sum Condition](#p1498) · [▶ Hoạt hình](../../medium/1498-number-of-subsequences-that-satisfy-the-given-sum-condition/animation.html) | Trung bình | Sort, then two pointers counting 2^(right-left) subsets per minimum |
| 1537 | [Get the Maximum Score](#p1537) · [▶ Hoạt hình](../../hard/1537-get-the-maximum-score/animation.html) | Khó | Two pointers summing each array between common values, keeping the larger segment |
| 1574 | [Shortest Subarray to be Removed to Make Array Sorted](#p1574) · [▶ Hoạt hình](../../medium/1574-shortest-subarray-to-be-removed-to-make-array-sorted/animation.html) | Trung bình | Sorted prefix and suffix joined with two pointers |
| 1585 | [Check If String Is Transformable With Substring Sort Operations](#p1585) · [▶ Hoạt hình](../../hard/1585-check-if-string-is-transformable-with-substring-sort-operations/animation.html) | Khó | Greedy with a position queue per digit |
| 1616 | [Split Two Strings to Make Palindrome](#p1616) · [▶ Hoạt hình](../../medium/1616-split-two-strings-to-make-palindrome/animation.html) | Trung bình | Greedy two pointers across both strings, then check the middle |
| 1750 | [Minimum Length of String After Deleting Similar Ends](#p1750) · [▶ Hoạt hình](../../medium/1750-minimum-length-of-string-after-deleting-similar-ends/animation.html) | Trung bình | Two pointers trimming equal runs from both ends |
| 1764 | [Form Array by Concatenating Subarrays of Another Array](#p1764) · [▶ Hoạt hình](../../medium/1764-form-array-by-concatenating-subarrays-of-another-array/animation.html) | Trung bình | Greedy earliest match of each group in order |
| 1793 | [Maximum Score of a Good Subarray](#p1793) · [▶ Hoạt hình](../../hard/1793-maximum-score-of-a-good-subarray/animation.html) | Khó | Greedy two pointers expanding from k |
| 1813 | [Sentence Similarity III](#p1813) · [▶ Hoạt hình](../../medium/1813-sentence-similarity-iii/animation.html) | Trung bình | Common prefix and suffix of word lists |
| 1855 | [Maximum Distance Between a Pair of Values](#p1855) · [▶ Hoạt hình](../../medium/1855-maximum-distance-between-a-pair-of-values/animation.html) | Trung bình | Two pointers |
| 1877 | [Minimize Maximum Pair Sum in Array](#p1877) · [▶ Hoạt hình](../../medium/1877-minimize-maximum-pair-sum-in-array/animation.html) | Trung bình | Sort, then pair smallest with largest (two pointers) |
| 1930 | [Unique Length-3 Palindromic Subsequences](#p1930) · [▶ Hoạt hình](../../medium/1930-unique-length-3-palindromic-subsequences/animation.html) | Trung bình | First/last occurrence per letter, bitmask of distinct letters between |
| 2091 | [Removing Minimum and Maximum From Array](#p2091) · [▶ Hoạt hình](../../medium/2091-removing-minimum-and-maximum-from-array/animation.html) | Trung bình | Compare the three ways to reach both positions |
| 2105 | [Watering Plants II](#p2105) · [▶ Hoạt hình](../../medium/2105-watering-plants-ii/animation.html) | Trung bình | Two pointers from both ends, simulate the cans |
| 2149 | [Rearrange Array Elements by Sign](#p2149) · [▶ Hoạt hình](../../medium/2149-rearrange-array-elements-by-sign/animation.html) | Trung bình | Two write pointers: even slots for positives, odd for negatives |
| 2193 | [Minimum Number of Moves to Make Palindrome](#p2193) · [▶ Hoạt hình](../../hard/2193-minimum-number-of-moves-to-make-palindrome/animation.html) | Khó | Greedy two pointers: fix the outer pair, bubble the partner |
| 2337 | [Move Pieces to Obtain a String](#p2337) · [▶ Hoạt hình](../../medium/2337-move-pieces-to-obtain-a-string/animation.html) | Trung bình | Two pointers over the pieces, skipping blanks |
| 2511 | [Maximum Enemy Forts That Can Be Captured](#p2511) · [▶ Hoạt hình](../../easy/2511-maximum-enemy-forts-that-can-be-captured/animation.html) | Dễ | One pass remembering the last non-zero cell |
| 2540 | [Minimum Common Value](#p2540) · [▶ Hoạt hình](../../easy/2540-minimum-common-value/animation.html) | Dễ | Two pointers on sorted arrays |
| 2562 | [Find the Array Concatenation Value](#p2562) · [▶ Hoạt hình](../../easy/2562-find-the-array-concatenation-value/animation.html) | Dễ | Two pointers from both ends |
| 2565 | [Subsequence With the Minimum Score](#p2565) · [▶ Hoạt hình](../../hard/2565-subsequence-with-the-minimum-score/animation.html) | Khó | Prefix and suffix greedy matching with two pointers |
| 2592 | [Maximize Greatness of an Array](#p2592) · [▶ Hoạt hình](../../medium/2592-maximize-greatness-of-an-array/animation.html) | Trung bình | Sort + two pointers greedy matching |
| 2697 | [Lexicographically Smallest Palindrome](#p2697) · [▶ Hoạt hình](../../easy/2697-lexicographically-smallest-palindrome/animation.html) | Dễ | Two pointers, keep the smaller letter of each pair |
| 2824 | [Count Pairs Whose Sum is Less than Target](#p2824) · [▶ Hoạt hình](../../easy/2824-count-pairs-whose-sum-is-less-than-target/animation.html) | Dễ | Sort, then two pointers counting pairs in bulk |
| 2825 | [Make String a Subsequence Using Cyclic Increments](#p2825) · [▶ Hoạt hình](../../medium/2825-make-string-a-subsequence-using-cyclic-increments/animation.html) | Trung bình | Greedy two-pointer subsequence matching |
| 2856 | [Minimum Array Length After Pair Removals](#p2856) · [▶ Hoạt hình](../../medium/2856-minimum-array-length-after-pair-removals/animation.html) | Trung bình | Majority count decides the leftover |
| 2903 | [Find Indices With Index and Value Difference I](#p2903) · [▶ Hoạt hình](../../easy/2903-find-indices-with-index-and-value-difference-i/animation.html) | Dễ | Sliding gap with running min/max index |
| 2905 | [Find Indices With Index and Value Difference II](#p2905) · [▶ Hoạt hình](../../medium/2905-find-indices-with-index-and-value-difference-ii/animation.html) | Trung bình | Sliding gap with running min/max index |
| 2938 | [Separate Black and White Balls](#p2938) · [▶ Hoạt hình](../../medium/2938-separate-black-and-white-balls/animation.html) | Trung bình | Count inversions: ones seen before each zero |
| 2970 | [Count the Number of Incremovable Subarrays I](#p2970) · [▶ Hoạt hình](../../easy/2970-count-the-number-of-incremovable-subarrays-i/animation.html) | Dễ | Increasing prefix and suffix with two pointers |
| 2972 | [Count the Number of Incremovable Subarrays II](#p2972) · [▶ Hoạt hình](../../hard/2972-count-the-number-of-incremovable-subarrays-ii/animation.html) | Khó | Increasing prefix and suffix with two pointers |
| 3132 | [Find the Integer Added to Array II](#p3132) · [▶ Hoạt hình](../../medium/3132-find-the-integer-added-to-array-ii/animation.html) | Trung bình | Sorting plus subsequence check for three candidates |
| 3186 | [Maximum Total Damage With Spell Casting](#p3186) · [▶ Hoạt hình](../../medium/3186-maximum-total-damage-with-spell-casting/animation.html) | Trung bình | Sort distinct values, DP with a lagging pointer |
| 3239 | [Minimum Number of Flips to Make Binary Grid Palindromic I](#p3239) · [▶ Hoạt hình](../../medium/3239-minimum-number-of-flips-to-make-binary-grid-palindromic-i/animation.html) | Trung bình | Count mismatched mirror pairs for rows and for columns, take the smaller |
| 3240 | [Minimum Number of Flips to Make Binary Grid Palindromic II](#p3240) · [▶ Hoạt hình](../../medium/3240-minimum-number-of-flips-to-make-binary-grid-palindromic-ii/animation.html) | Trung bình | Mirror groups of four, then fix the middle row/column pairs for the count mod 4 |
| 3302 | [Find the Lexicographically Smallest Valid Sequence](#p3302) · [▶ Hoạt hình](../../medium/3302-find-the-lexicographically-smallest-valid-sequence/animation.html) | Trung bình | Suffix match table plus greedy with one mismatch |
| 3316 | [Find Maximum Removals From Source String](#p3316) · [▶ Hoạt hình](../../medium/3316-find-maximum-removals-from-source-string/animation.html) | Trung bình | Subsequence DP over source with removal counts |
| 3403 | [Find the Lexicographically Largest String From the Box I](#p3403) · [▶ Hoạt hình](../../medium/3403-find-the-lexicographically-largest-string-from-the-box-i/animation.html) | Trung bình | Longest allowed piece from every start, keep the maximum |
| 3455 | [Shortest Matching Substring](#p3455) · [▶ Hoạt hình](../../hard/3455-shortest-matching-substring/animation.html) | Khó | KMP occurrence lists and two pointers around the middle part |
| 3584 | [Maximum Product of First and Last Elements of a Subsequence](#p3584) · [▶ Hoạt hình](../../medium/3584-maximum-product-of-first-and-last-elements-of-a-subsequence/animation.html) | Trung bình | Prefix min and max at distance m - 1 |
| 3633 | [Earliest Finish Time for Land and Water Rides I](#p3633) · [▶ Hoạt hình](../../easy/3633-earliest-finish-time-for-land-and-water-rides-i/animation.html) | Dễ | Greedy: earliest finish of the first kind, then scan the second |
| 3635 | [Earliest Finish Time for Land and Water Rides II](#p3635) · [▶ Hoạt hình](../../medium/3635-earliest-finish-time-for-land-and-water-rides-ii/animation.html) | Trung bình | Greedy: earliest finish of the first kind, then scan the second |
| 3645 | [Maximum Total from Optimal Activation Order](#p3645) · [▶ Hoạt hình](../../medium/3645-maximum-total-from-optimal-activation-order/animation.html) | Trung bình | Group by limit, take top values |
| 3649 | [Number of Perfect Pairs](#p3649) · [▶ Hoạt hình](../../medium/3649-number-of-perfect-pairs/animation.html) | Trung bình | Sort absolute values + two pointers |
| 3722 | [Lexicographically Smallest String After Reverse](#p3722) · [▶ Hoạt hình](../../medium/3722-lexicographically-smallest-string-after-reverse/animation.html) | Trung bình | Enumerate every prefix and suffix reversal |
| 3752 | [Lexicographically Smallest Negated Permutation that Sums to Target](#p3752) · [▶ Hoạt hình](../../medium/3752-lexicographically-smallest-negated-permutation-that-sums-to-target/animation.html) | Trung bình | Greedy: negate the largest values first |
| 3775 | [Reverse Words With Same Vowel Count](#p3775) · [▶ Hoạt hình](../../medium/3775-reverse-words-with-same-vowel-count/animation.html) | Trung bình | Count vowels and reverse matching words |
| 3794 | [Reverse String Prefix](#p3794) · [▶ Hoạt hình](../../easy/3794-reverse-string-prefix/animation.html) | Dễ | Two-pointer reversal of a prefix |
| 3814 | [Maximum Capacity Within Budget](#p3814) · [▶ Hoạt hình](../../medium/3814-maximum-capacity-within-budget/animation.html) | Trung bình | Sort by cost, binary search the partner range, prefix maximum |
| 3823 | [Reverse Letters Then Special Characters in a String](#p3823) · [▶ Hoạt hình](../../easy/3823-reverse-letters-then-special-characters-in-a-string/animation.html) | Dễ | Split by type, refill each slot from the end of its group |
| 3884 | [First Matching Character From Both Ends](#p3884) · [▶ Hoạt hình](../../easy/3884-first-matching-character-from-both-ends/animation.html) | Dễ | Two pointers from both ends |
| 3896 | [Minimum Operations to Transform Array into Alternating Prime](#p3896) · [▶ Hoạt hình](../../medium/3896-minimum-operations-to-transform-array-into-alternating-prime/animation.html) | Trung bình | Sieve with next-prime table |
| 3936 | [Minimum Swaps to Move Zeros to End](#p3936) · [▶ Hoạt hình](../../easy/3936-minimum-swaps-to-move-zeros-to-end/animation.html) | Dễ | Count zeros in the target prefix |
| 3940 | [Limit Occurrences in Sorted Array](#p3940) · [▶ Hoạt hình](../../easy/3940-limit-occurrences-in-sorted-array/animation.html) | Dễ | Read/write pointers, compare with k-th kept item |
| 3983 | [Subsequence After One Replacement](#p3983) · [▶ Hoạt hình](../../medium/3983-subsequence-after-one-replacement/animation.html) | Trung bình | Greedy prefix and suffix matching, then try each replaced position |
| 3992 | [Rearrange String to Avoid Character Pair](#p3992) · [▶ Hoạt hình](../../easy/3992-rearrange-string-to-avoid-character-pair/animation.html) | Dễ | Counting: y block, others, x block |
| 3998 | [Transform Binary String Using Subsequence Sort](#p3998) · [▶ Hoạt hình](../../medium/3998-transform-binary-string-using-subsequence-sort/animation.html) | Trung bình | Prefix-count dominance with late wildcards |
| 3999 | [Minimum Number of String Groups Through Transformations](#p3999) · [▶ Hoạt hình](../../hard/3999-minimum-number-of-string-groups-through-transformations/animation.html) | Khó | Canonical least rotation of even and odd parts |
| 4001 | [Aggregate Two Time Series](#p4001) · [▶ Hoạt hình](../../medium/4001-aggregate-two-time-series/animation.html) | Trung bình | Two-pointer merge of sorted series |
| 4014 | [Minimum Total Price After Applying Discounts](#p4014) · [▶ Hoạt hình](../../medium/4014-minimum-total-price-after-applying-discounts/animation.html) | Trung bình | Sort both, pair largest with largest |
| 4026 | [Maximum Gap Between Stations](#p4026) · [▶ Hoạt hình](../../medium/4026-maximum-gap-between-stations/animation.html) | Trung bình | Greedy leftmost / rightmost matching |
| 4030 | [Check ASCII Palindromic](#p4030) · [▶ Hoạt hình](../../easy/4030-check-ascii-palindromic/animation.html) | Dễ | Two pointers + bit reversal |

---

## <a id="p0011"></a>11. Container With Most Water

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/container-with-most-water/) · [Lời giải 4 ngôn ngữ](../../medium/0011-container-with-most-water/) · **[▶ Xem hoạt hình](../../medium/0011-container-with-most-water/animation.html)**

### Bài toán hỏi gì

Cho một dãy cột có chiều cao khác nhau đặt cách đều trên trục hoành. Chọn hai cột làm hai thành của một bể nước sao cho lượng nước chứa được (chiều rộng × chiều cao của cột thấp hơn) là lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxArea(height: int[]) → int`

```text
height = [1, 8, 6, 2, 5, 4, 8, 3, 7]
→ 49

height = [1, 1]
→ 1

height = [0, 0]
→ 0
```

### Giải thích ví dụ

Chọn cột cao 8 ở chỉ số 1 và cột cao 7 ở chỉ số 8. Chiều rộng là `8 - 1 = 7`, mực nước bị giới hạn bởi cột thấp hơn là 7, nên lượng nước là `7 × 7 = 49`. Không cặp cột nào khác chứa được nhiều hơn.

### Giới hạn

- `n = height.length`
- `2 ≤ n ≤ 10⁵`
- `0 ≤ height[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp cột, O(n²). Với 10⁵ cột là quá chậm.
- **Bắt đầu từ đâu?** Cặp **rộng nhất** là cột đầu và cột cuối. Mọi cặp khác đều hẹp hơn, nên chỉ có thể thắng nếu **cao hơn**.
- **Câu hỏi mở khóa:** *trong hai thành hiện tại, thành nào chắc chắn không thể thuộc một bể tốt hơn?* Xét thành **thấp hơn**. Mọi bể khác còn dùng thành này đều hẹp hơn (thành kia dời vào trong) và chiều cao vẫn bị chặn bởi chính thành thấp này. Vậy không bể nào trong số đó vượt được bể vừa đo. Ta có thể **loại thành thấp vĩnh viễn**.
- Mỗi bước loại một cột, n − 1 bước là xong, và không bỏ sót cặp nào có thể là đáp án.
- Dời thành **cao** thì vô ích: chiều rộng giảm, còn chiều cao vẫn bị thành thấp chặn.

Đây là ví dụ kinh điển cho việc hai con trỏ không chỉ là "mẹo", mà là một **lập luận loại trừ** chặt chẽ.

### Kiến thức cần có trước

- Mẫu hai đầu tiến vào giữa (xem phần mở đầu chương).
- Diện tích hình chữ nhật: rộng × cao, với chiều cao là `min` của hai thành.

### Ý tưởng và sơ đồ

Một bước của thuật toán:

```mermaid
flowchart TD
    S["left = 0, right = n - 1"] --> A["Đo: (right - left) × min(h[left], h[right])<br/>cập nhật best"]
    A --> Q{"h[left] nhỏ hơn h[right]?"}
    Q -- "Có" --> L["Mọi bể còn dùng left đều tệ hơn<br/>left = left + 1"]
    Q -- "Không" --> R["Mọi bể còn dùng right đều không tốt hơn<br/>right = right - 1"]
    L --> C{"left nhỏ hơn right?"}
    R --> C
    C -- "Có" --> A
    C -- "Không" --> D(["Trả về best"])
```

Vết chạy với chiều cao `[1, 8, 6, 2, 5, 4, 8, 3, 7]`:

```mermaid
flowchart LR
    S1["l=0 (1), r=8 (7)<br/>8 × 1 = 8<br/>dời l"] --> S2["l=1 (8), r=8 (7)<br/>7 × 7 = 49<br/>dời r"]
    S2 --> S3["l=1 (8), r=7 (3)<br/>6 × 3 = 18<br/>dời r"]
    S3 --> S4["l=1 (8), r=6 (8)<br/>5 × 8 = 40<br/>bằng nhau, dời r"]
    S4 --> S5["... các bể hẹp dần<br/>không vượt 49"]
    S5 --> R(["best = 49"])
```

Khi hai thành cao bằng nhau, dời bên nào cũng an toàn: mọi bể còn dùng một trong hai thành đều hẹp hơn và bị chặn ở cùng chiều cao.

### Các bước giải

1. `left = 0`, `right = n - 1`, `best = 0`.
2. Trong khi `left < right`:
   - Cập nhật `best` với diện tích của cặp hiện tại.
   - Nếu `height[left] < height[right]`, tăng `left`; ngược lại giảm `right`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước dời đúng một con trỏ.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Bắt đầu từ cực trị của một chiều** (ở đây là rộng nhất), rồi chỉ dời theo hướng có cơ hội cải thiện chiều còn lại.
- **Chứng minh loại trừ:** trước khi dời con trỏ, phải nói được "mọi cặp còn dùng phần tử này đều không tốt hơn". Không nói được thì hai con trỏ có thể sai.
- Đừng nhầm với [42. Trapping Rain Water](#p0042): bài này chỉ dùng **hai** thành và bỏ qua các cột ở giữa; bài bẫy nước mưa cộng nước trên **mọi** cột.

### Bài nâng cao gợi ý

- [42. Trapping Rain Water](#p0042): bẫy nước mưa, cũng hai con trỏ từ hai đầu, nhưng lý lẽ dựa trên cực đại hai phía.
- [167. Two Sum II - Input Array Is Sorted](#p0167): hai đầu tiến vào giữa ở dạng thuần túy nhất.
- [15. 3Sum](#p0015): neo một phần tử rồi dùng đúng mẫu hai đầu để tìm cặp.

### Bài liên quan (cùng tag)

- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Two Pointers)
- [455. Assign Cookies](#p0455) (Array, Greedy, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Greedy, Two Pointers)
- [870. Advantage Shuffle](11-tham-lam.md#p0870) (Array, Greedy, Two Pointers)

---

## <a id="p0015"></a>15. 3Sum

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/3sum/) · [Lời giải 4 ngôn ngữ](../../medium/0015-3sum/) · **[▶ Xem hoạt hình](../../medium/0015-3sum/animation.html)**

### Bài toán hỏi gì

Tìm **mọi bộ ba giá trị khác nhau** trong mảng (lấy ở ba vị trí khác nhau) có tổng bằng 0. Không được trả về hai bộ ba trùng nhau về giá trị.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `threeSum(nums: int[]) → int[][]`

```text
nums = [-1, 0, 1, 2, -1, -4]
→ [[-1, -1, 2], [-1, 0, 1]]

nums = [0, 1, 1]
→ []

nums = [0, 0, 0]
→ [[0, 0, 0]]
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Hai bộ có tổng 0 là `(-1) + (-1) + 2` và `(-1) + 0 + 1`. Bộ thứ hai có thể tạo từ số `-1` ở chỉ số 0 hoặc ở chỉ số 4, nhưng giá trị như nhau nên chỉ ghi một lần. Số `-4` không dùng được vì cần hai số còn lại có tổng 4, mà lớn nhất chỉ là `2 + 1 = 3`.

### Giới hạn

- `3 ≤ nums.length ≤ 3000`
- `-10⁵ ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** ba vòng lặp lồng nhau, O(n³), rồi dùng tập hợp để lọc bộ trùng. Chậm và việc lọc trùng rườm rà.
- **Giảm số chiều:** nếu cố định phần tử đầu tiên `a`, phần còn lại là bài **tìm cặp `b + c = -a`**, tức [1. Two Sum](01-mang-va-bang-bam.md#p0001). Bài tìm cặp có hai cách: bảng băm, hoặc hai con trỏ nếu mảng đã sắp xếp.
- **Vì sao chọn sắp xếp + hai con trỏ?** Sắp xếp tốn O(n log n), rẻ hơn O(n²) của phần chính, và đem lại hai lợi ích cùng lúc:
  - Với mỗi neo, hai con trỏ tìm **mọi** cặp trong O(n) mà không cần bộ nhớ phụ.
  - Các giá trị bằng nhau đứng cạnh nhau, nên **chống trùng** chỉ là "bằng giá trị trước thì bỏ qua", không cần tập hợp.
- **Cắt tỉa:** sau khi sắp xếp, nếu neo đã dương thì mọi phần tử bên phải cũng dương, tổng không thể bằng 0: dừng luôn.

### Kiến thức cần có trước

- [1. Two Sum](01-mang-va-bang-bam.md#p0001): mẫu "phần bù" của bài tìm cặp.
- Hai đầu tiến vào giữa trên mảng đã sắp xếp (phần mở đầu chương, [11. Container With Most Water](#p0011)).
- Sắp xếp và chi phí O(n log n).

### Ý tưởng và sơ đồ

Bài toán được hạ bậc như sau:

```mermaid
flowchart LR
    A["3Sum: a + b + c = 0"] -- "sắp xếp, cố định a" --> B["2Sum trên đoạn đã sắp xếp:<br/>b + c = -a"]
    B -- "hai con trỏ lo, hi" --> C["O(n) cho mỗi a"]
    C --> D(["Tổng O(n²)"])
```

Vết chạy với `[-1, 0, 1, 2, -1, -4]`, sau khi sắp xếp là `[-4, -1, -1, 0, 1, 2]`:

```mermaid
flowchart TD
    N1["Neo -4: cần b + c = 4<br/>mọi cặp đều quá nhỏ, lo chạy hết"] --> N2["Neo -1 (vị trí 1): cần 1"]
    N2 --> P1["lo = -1, hi = 2: tổng 0<br/>ghi [-1, -1, 2], dời cả hai"]
    P1 --> P2["lo = 0, hi = 1: tổng 0<br/>ghi [-1, 0, 1], dời cả hai"]
    P2 --> N3["Neo -1 (vị trí 2): bằng neo trước, BỎ QUA"]
    N3 --> N4["Neo 0: lo = 1, hi = 2, tổng 3 quá lớn, dời hi, hết"]
    N4 --> R(["Kết quả: [-1, -1, 2] và [-1, 0, 1]"])
```

Chống trùng diễn ra ở hai tầng: **neo** (bỏ neo bằng neo trước) và **con trỏ giữa** (sau khi ghi một bộ, dời `lo` qua các giá trị bằng giá trị vừa dùng). Không cần dời `hi` qua giá trị trùng: khi `lo` đã đổi giá trị, tổng sẽ tự lệch và `hi` sẽ tự dời.

### Các bước giải

1. Sắp xếp mảng.
2. Với mỗi chỉ số neo `i`:
   - Nếu `nums[i] > 0`, dừng.
   - Nếu `i > 0` và `nums[i] == nums[i - 1]`, bỏ qua.
3. Đặt `lo = i + 1`, `hi = n - 1`; trong khi `lo < hi`:
   - Tổng nhỏ hơn 0: tăng `lo`. Lớn hơn 0: giảm `hi`.
   - Bằng 0: ghi bộ ba, tăng `lo`, giảm `hi`, rồi tăng `lo` qua các giá trị trùng.
4. Trả về danh sách bộ ba.

### Độ phức tạp

- **Thời gian:** O(n²): O(n log n) sắp xếp, cộng O(n) cho mỗi trong n neo.
- **Bộ nhớ:** O(1) phụ ngoài kết quả (tùy ngôn ngữ, sắp xếp có thể dùng O(log n) đến O(n)).

### Sau bài này bạn nên biết

- **Hạ bậc bài toán:** k-Sum = cố định một phần tử + (k−1)-Sum, cho tới khi còn 2-Sum giải bằng hai con trỏ.
- **Sắp xếp để chống trùng:** rẻ và gọn hơn nhiều so với lọc bằng tập hợp ở cuối.
- Bẫy hay gặp: chống trùng neo bằng cách so với `nums[i + 1]` thay vì `nums[i - 1]` sẽ bỏ sót bộ như `[-1, -1, 2]`.

### Bài nâng cao gợi ý

- [16. 3Sum Closest](#p0016): cùng khung, nhưng tìm tổng **gần nhất** với một đích thay vì bằng 0.
- [18. 4Sum](#p0018): thêm một tầng neo, cẩn thận tràn số.
- [611. Valid Triangle Number](#p0611): neo cạnh lớn nhất, hai con trỏ đếm cặp còn lại.

### Bài liên quan (cùng tag)

- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)
- [75. Sort Colors](#p0075) (Array, Sorting, Two Pointers)
- [88. Merge Sorted Array](#p0088) (Array, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Sorting, Two Pointers)

---

## <a id="p0016"></a>16. 3Sum Closest

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/3sum-closest/) · [Lời giải 4 ngôn ngữ](../../medium/0016-3sum-closest/) · **[▶ Xem hoạt hình](../../medium/0016-3sum-closest/animation.html)**

### Bài toán hỏi gì

Chọn ba phần tử ở ba vị trí khác nhau sao cho tổng của chúng **gần một giá trị đích nhất**, rồi trả về tổng đó. Đề đảm bảo đáp án là duy nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `threeSumClosest(nums: int[], target: int) → int`

```text
nums = [-1, 2, 1, -4], target = 1
→ 2

nums = [0, 0, 0], target = 1
→ 0

nums = [1, 1, 1, 0], target = -100
→ 2
```

### Giải thích ví dụ

Bốn cách chọn ba phần tử cho các tổng `-1 + 2 + 1 = 2`, `-1 + 2 - 4 = -3`, `-1 + 1 - 4 = -4` và `2 + 1 - 4 = -1`. Tổng 2 chỉ cách `target = 1` một đơn vị, gần hơn mọi tổng khác.

### Giới hạn

- `3 ≤ nums.length ≤ 500`
- `-1000 ≤ nums[i] ≤ 1000`
- `-10⁴ ≤ target ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba, O(n³).
- **Nhận ra họ hàng:** đây là [15. 3Sum](#p0015) nhưng thay "tổng bằng 0" bằng "tổng gần đích nhất". Khung giải giữ nguyên: sắp xếp, neo một phần tử, hai con trỏ cho hai phần tử còn lại.
- **Câu hỏi mở khóa:** *khi không tìm "bằng", hai con trỏ còn biết đi hướng nào không?* Có. Với neo cố định, nếu tổng hiện tại **nhỏ hơn** đích thì mọi cặp dùng `lo` hiện tại với `hi` nhỏ hơn còn nhỏ hơn nữa, tức là xa đích hơn; chỉ có tăng `lo` mới có thể lại gần. Lập luận ngược lại cho trường hợp lớn hơn.
- Vậy mỗi tổng mà hai con trỏ đi qua là một **ứng viên**; ta chỉ cần ghi lại ứng viên gần nhất. Nếu gặp đúng đích thì không gì gần hơn được: trả về ngay.
- Khác với 3Sum, ở đây **không cần chống trùng**: ta chỉ trả về một con số, xét lại một bộ trùng cũng không sai.

### Kiến thức cần có trước

- [15. 3Sum](#p0015): khung sắp xếp + neo + hai con trỏ.
- Khoảng cách tới đích bằng giá trị tuyệt đối `|tổng - đích|`.

### Ý tưởng và sơ đồ

Quyết định với mỗi tổng:

```mermaid
flowchart TD
    T["total = nums[i] + nums[lo] + nums[hi]"] --> U{"|total - target| nhỏ hơn<br/>|best - target|?"}
    U -- "Có" --> B["best = total"]
    U -- "Không" --> Q
    B --> Q{"So total với target"}
    Q -- "Nhỏ hơn" --> L["lo = lo + 1 (cần tổng lớn hơn)"]
    Q -- "Lớn hơn" --> H["hi = hi - 1 (cần tổng nhỏ hơn)"]
    Q -- "Bằng" --> R(["Trả về total ngay"])
```

Vết chạy với `[-1, 2, 1, -4]`, đích 1, sau sắp xếp `[-4, -1, 1, 2]`, khởi tạo `best = -4 + -1 + 1 = -4`:

```mermaid
flowchart LR
    A["Neo -4: lo=-1, hi=2<br/>tổng -3, gần hơn: best=-3<br/>nhỏ hơn đích, dời lo"] --> B["lo=1, hi=2<br/>tổng -1, gần hơn: best=-1<br/>dời lo, hết"]
    B --> C["Neo -1: lo=1, hi=2<br/>tổng 2, cách 1: best=2<br/>lớn hơn đích, dời hi, hết"]
    C --> R(["Trả về 2"])
```

### Các bước giải

1. Sắp xếp mảng; `best` = tổng ba phần tử đầu tiên.
2. Với mỗi neo `i`: `lo = i + 1`, `hi = n - 1`.
3. Trong khi `lo < hi`: tính `total`; nếu gần đích hơn `best` thì cập nhật; nhỏ hơn đích thì tăng `lo`, lớn hơn thì giảm `hi`, bằng thì trả về ngay.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n²): sắp xếp cộng một lượt hai con trỏ cho mỗi neo.
- **Bộ nhớ:** O(1) phụ (ngoài bộ nhớ của sắp xếp).

### Sau bài này bạn nên biết

- Hai con trỏ trên mảng sắp xếp hoạt động cho mọi câu hỏi **đơn điệu** về tổng: bằng, gần nhất, nhỏ hơn, lớn hơn. Chỉ phần "ghi nhận ứng viên" thay đổi.
- **Khởi tạo `best` bằng một bộ có thật** (ba phần tử đầu) thay vì "vô cực" để tránh tràn số khi tính khoảng cách.
- Biết lúc nào **không cần** chống trùng: khi đầu ra là một giá trị, không phải danh sách bộ.

### Bài nâng cao gợi ý

- [15. 3Sum](#p0015): phiên bản tìm mọi bộ có tổng đúng bằng 0, phải chống trùng.
- [18. 4Sum](#p0018): thêm một tầng neo.

### Bài liên quan (cùng tag)

- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)
- [75. Sort Colors](#p0075) (Array, Sorting, Two Pointers)
- [88. Merge Sorted Array](#p0088) (Array, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Sorting, Two Pointers)

---

## <a id="p0018"></a>18. 4Sum

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/4sum/) · [Lời giải 4 ngôn ngữ](../../medium/0018-4sum/) · **[▶ Xem hoạt hình](../../medium/0018-4sum/animation.html)**

### Bài toán hỏi gì

Tìm mọi bộ bốn giá trị (ở bốn vị trí khác nhau) có tổng bằng một giá trị đích, không trả về bộ trùng về giá trị.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `fourSum(nums: int[], target: int) → int[][]`

```text
nums = [1, 0, -1, 0, -2, 2], target = 0
→ [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]

nums = [2, 2, 2, 2, 2], target = 8
→ [[2, 2, 2, 2]]

nums = [0, 0, 0, 0], target = 0
→ [[0, 0, 0, 0]]
```

- Thứ tự các nhóm và thứ tự bên trong mỗi nhóm không quan trọng.

### Giải thích ví dụ

Ba bộ bốn có tổng 0 là `-2 - 1 + 1 + 2`, `-2 + 0 + 0 + 2` và `-1 + 0 + 0 + 1`. Hai bộ sau dùng được số 0 hai lần vì mảng có 0 ở hai vị trí khác nhau là chỉ số 1 và 3.

### Giới hạn

- `1 ≤ nums.length ≤ 200`
- `-10⁹ ≤ nums[i] ≤ 10⁹`
- `-10⁹ ≤ target ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** bốn vòng lặp, O(n⁴). Với n = 200 là khoảng 1,6 tỉ bộ, không chấp nhận được.
- **Nhận ra mẫu:** đây là [15. 3Sum](#p0015) thêm một tầng. Mẫu chung của họ k-Sum: **cố định một phần tử, giải (k−1)-Sum trên phần còn lại**, cho tới khi còn 2-Sum, giải bằng hai con trỏ trên mảng đã sắp xếp. Vậy 4Sum = hai vòng neo + hai con trỏ = O(n³).
- **Chống trùng ở mỗi tầng:** neo thứ nhất bỏ qua nếu bằng neo thứ nhất trước đó; neo thứ hai bỏ qua nếu bằng giá trị ngay trước nó **trong cùng vòng** (điều kiện `j > i + 1`); con trỏ giữa dời qua giá trị trùng sau mỗi lần tìm thấy.
- **Cái bẫy mới:** giá trị có thể tới ±10⁹, tổng bốn số lên tới ±4·10⁹, vượt kiểu `int` 32 bit. Trong C# phải cộng bằng `long`; Python có số nguyên lớn, còn số thực của JS/TS biểu diễn chính xác số nguyên tới 2⁵³ nên vẫn an toàn.
- Có thể cắt tỉa thêm (dừng khi tổng nhỏ nhất có thể đã vượt đích, bỏ qua khi tổng lớn nhất có thể vẫn chưa tới), nhưng không đổi độ phức tạp.

### Kiến thức cần có trước

- [15. 3Sum](#p0015): neo + hai con trỏ + chống trùng.
- Giới hạn kiểu số nguyên và tràn số.

### Ý tưởng và sơ đồ

Hạ bậc từng tầng:

```mermaid
flowchart LR
    A["4Sum: a + b + c + d = target"] -- "cố định a (vòng i)" --> B["3Sum: b + c + d = target - a"]
    B -- "cố định b (vòng j)" --> C["2Sum: c + d = target - a - b"]
    C -- "hai con trỏ lo, hi" --> D(["O(n) mỗi cặp (i, j)<br/>tổng O(n³)"])
```

Chống trùng ở từng tầng:

```mermaid
flowchart TD
    I["Vòng i"] --> I1{"i lớn hơn 0 và nums[i] = nums[i-1]?"}
    I1 -- "Có" --> SKIP1["Bỏ qua i"]
    I1 -- "Không" --> J["Vòng j từ i + 1"]
    J --> J1{"j lớn hơn i + 1 và nums[j] = nums[j-1]?"}
    J1 -- "Có" --> SKIP2["Bỏ qua j"]
    J1 -- "Không" --> P["Hai con trỏ lo, hi<br/>(tổng tính bằng số 64 bit)"]
    P --> F{"Tổng = target?"}
    F -- "Có" --> REC["Ghi bộ bốn, dời lo, hi<br/>dời lo qua giá trị trùng"]
    F -- "Không" --> MV["Nhỏ: tăng lo; lớn: giảm hi"]
```

Điều kiện `j > i + 1` rất quan trọng: giá trị đầu tiên của vòng `j` luôn được xét, kể cả khi nó bằng `nums[i]`. Nếu viết `j > 0` thì sẽ bỏ sót những bộ như `[2, 2, 2, 2]`.

### Các bước giải

1. Sắp xếp mảng.
2. Với mỗi `i` (bỏ qua nếu trùng giá trị trước), với mỗi `j > i` (bỏ qua nếu `j > i + 1` và trùng giá trị trước):
   - `lo = j + 1`, `hi = n - 1`; so tổng bốn số với `target` và dời con trỏ như 2Sum.
   - Khi bằng: ghi bộ, dời cả hai con trỏ, dời `lo` qua giá trị trùng.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n³): hai vòng neo lồng nhau và một lượt hai con trỏ bên trong.
- **Bộ nhớ:** O(1) phụ ngoài kết quả (và bộ nhớ của sắp xếp).

### Sau bài này bạn nên biết

- **Mẫu k-Sum tổng quát:** viết một hàm đệ quy `kSum(start, k, target)`: nếu `k == 2` thì hai con trỏ, ngược lại neo một phần tử và gọi `kSum(..., k - 1, ...)`. Độ phức tạp O(n^(k−1)).
- **Chống trùng theo tầng:** mỗi tầng chỉ so với phần tử trước nó **trong cùng tầng**.
- **Luôn ước lượng độ lớn của tổng** trước khi chọn kiểu dữ liệu.

### Bài nâng cao gợi ý

- [454. 4Sum II](01-mang-va-bang-bam.md#p0454): bốn mảng riêng biệt, chỉ cần đếm; chia đôi và dùng bảng băm cho O(n²).
- [15. 3Sum](#p0015): bài gốc của họ k-Sum.
- [16. 3Sum Closest](#p0016): biến thể "gần nhất" của 3Sum.

### Bài liên quan (cùng tag)

- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [75. Sort Colors](#p0075) (Array, Sorting, Two Pointers)
- [88. Merge Sorted Array](#p0088) (Array, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Sorting, Two Pointers)

---

## <a id="p0026"></a>26. Remove Duplicates from Sorted Array

**Độ khó:** Dễ · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) · [Lời giải 4 ngôn ngữ](../../easy/0026-remove-duplicates-from-sorted-array/) · **[▶ Xem hoạt hình](../../easy/0026-remove-duplicates-from-sorted-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng đã sắp xếp không giảm, xóa các giá trị trùng **ngay trên mảng** sao cho mỗi giá trị chỉ còn một lần, giữ nguyên thứ tự, rồi trả về số phần tử còn lại `k`. Phần mảng sau vị trí `k` không quan trọng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeDuplicates(nums: int[]) → int`

```text
nums = [1, 1, 2]
→ 2, nums bắt đầu bằng [1, 2]

nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
→ 5, nums bắt đầu bằng [0, 1, 2, 3, 4]

nums = [1]
→ 1, nums bắt đầu bằng [1]
```

- Hàm sửa mảng tại chỗ và trả về `k`; chỉ `k` phần tử đầu được xét.

### Giải thích ví dụ

Ở ví dụ thứ hai, mảng 10 phần tử chỉ có 5 giá trị khác nhau là 0, 1, 2, 3, 4. Hàm trả về 5 và năm ô đầu của `nums` phải là `[0, 1, 2, 3, 4]`; các ô phía sau chứa gì cũng được.

### Giới hạn

- `1 ≤ nums.length ≤ 3·10⁴`
- `-100 ≤ nums[i] ≤ 100`
- `nums` được sắp xếp không giảm

### Cách nghĩ

- **Ngây thơ 1:** mỗi khi gặp phần tử trùng, dịch toàn bộ phần sau sang trái một ô. Mỗi lần dịch O(n), tổng O(n²).
- **Ngây thơ 2:** chép các giá trị khác nhau sang một mảng mới rồi chép ngược lại: O(n) thời gian nhưng O(n) bộ nhớ, trái với yêu cầu làm tại chỗ.
- **Câu hỏi mở khóa:** *làm sao biết một phần tử là "mới"?* Vì mảng đã sắp xếp, các giá trị bằng nhau đứng liền nhau, nên một phần tử là mới khi và chỉ khi nó **khác phần tử cuối cùng đã giữ lại**. Không cần tập hợp, chỉ cần so với một ô.
- **Ý tưởng chép xuống:** thay vì xóa (tốn dịch chuyển), ta **chép những phần tử cần giữ** xuống đầu mảng. Một con trỏ **đọc** đi qua mọi phần tử, một con trỏ **ghi** `k` đánh dấu cuối đoạn đã giữ. Con trỏ ghi không bao giờ vượt con trỏ đọc, nên không ghi đè lên dữ liệu chưa đọc.

### Kiến thức cần có trước

- Mẫu đọc và ghi cùng chiều (phần mở đầu chương).
- Ý nghĩa của "mảng đã sắp xếp": giá trị bằng nhau nằm liền nhau.
- [27. Remove Element](#p0027) là bài cùng khung, dễ hơn một chút.

### Ý tưởng và sơ đồ

Bất biến: `nums[0..k)` luôn là các giá trị khác nhau đã gặp, theo thứ tự.

```mermaid
flowchart TD
    S["k = 1 (phần tử đầu luôn giữ)"] --> R["Đọc nums[i], i từ 1"]
    R --> Q{"nums[i] khác nums[k - 1]?"}
    Q -- "Có, giá trị mới" --> W["nums[k] = nums[i]<br/>k = k + 1"]
    Q -- "Không, trùng" --> N["Bỏ qua"]
    W --> NX["i = i + 1"]
    N --> NX
    NX --> R
```

Vết chạy với `[1, 1, 2, 3, 3]`:

```mermaid
flowchart LR
    A["k=1<br/>[1 | 1 2 3 3]"] -- "i=1: 1 trùng" --> B["k=1<br/>[1 | 1 2 3 3]"]
    B -- "i=2: 2 mới, ghi vào ô 1" --> C["k=2<br/>[1 2 | 2 3 3]"]
    C -- "i=3: 3 mới, ghi vào ô 2" --> D["k=3<br/>[1 2 3 | 3 3]"]
    D -- "i=4: 3 trùng" --> E(["k = 3, giữ [1 2 3]"])
```

### Các bước giải

1. `k = 1`.
2. Với `i` từ 1 tới cuối: nếu `nums[i] != nums[k - 1]` thì `nums[k] = nums[i]`, `k += 1`.
3. Trả về `k`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Xóa tại chỗ = chép những gì cần giữ xuống đầu mảng**, không phải dịch phần sau lên.
- So với **phần tử cuối đã giữ** (`nums[k - 1]`) thay vì phần tử liền trước khi đọc (`nums[i - 1]`). Ở bài này hai cách cho cùng kết quả, nhưng cách so với phần đã giữ mới tổng quát hóa được sang [80. Remove Duplicates from Sorted Array II](#p0080).
- Giả định mảng có ít nhất một phần tử; nếu ràng buộc cho phép mảng rỗng, phải trả về 0.

### Bài nâng cao gợi ý

- [80. Remove Duplicates from Sorted Array II](#p0080): cho phép mỗi giá trị xuất hiện tối đa hai lần, cùng khung đọc/ghi.
- [27. Remove Element](#p0027): lọc theo một giá trị cho trước thay vì theo trùng lặp.
- [283. Move Zeroes](#p0283): lọc tại chỗ nhưng phải giữ các số 0 ở cuối mảng.
- [83. Remove Duplicates from Sorted List](06-danh-sach-lien-ket.md#p0083): xóa trùng trên danh sách liên kết đã sắp xếp.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)
- [31. Next Permutation](#p0031) (Array, Two Pointers)

---

## <a id="p0027"></a>27. Remove Element

**Độ khó:** Dễ · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-element/) · [Lời giải 4 ngôn ngữ](../../easy/0027-remove-element/) · **[▶ Xem hoạt hình](../../easy/0027-remove-element/animation.html)**

### Bài toán hỏi gì

Xóa mọi phần tử bằng một giá trị `val` cho trước **ngay trên mảng**, rồi trả về số phần tử còn lại `k`; `k` ô đầu tiên phải chứa đúng các phần tử được giữ (thứ tự không quan trọng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeElement(nums: int[], val: int) → int`

```text
nums = [3, 2, 2, 3], val = 3
→ 2, nums bắt đầu bằng [2, 2]

nums = [0, 1, 2, 2, 3, 0, 4, 2], val = 2
→ 5, nums bắt đầu bằng [0, 1, 3, 0, 4]

nums = [], val = 0
→ 0, nums bắt đầu bằng []
```

- Hàm sửa mảng tại chỗ và trả về `k`; chỉ `k` phần tử đầu được xét, theo thứ tự bất kỳ.

### Giải thích ví dụ

Ở ví dụ thứ hai, mảng có 8 phần tử, trong đó ba phần tử bằng 2 bị loại. Còn lại `8 - 3 = 5` phần tử là 0, 1, 3, 0, 4, nằm ở năm ô đầu theo thứ tự bất kỳ.

### Giới hạn

- `0 ≤ nums.length ≤ 100`
- `0 ≤ nums[i] ≤ 50`
- `0 ≤ val ≤ 100`

### Cách nghĩ

- **Ngây thơ:** gặp phần tử bằng `val` thì dịch cả đoạn sau sang trái. Trường hợp xấu (gần như mọi phần tử bằng `val`) mất O(n²).
- **Đổi góc nhìn:** đừng nghĩ "xóa cái xấu", hãy nghĩ **"giữ lại cái tốt"**. Mỗi phần tử khác `val` được chép xuống vị trí tiếp theo của đoạn kết quả. Đó là mẫu **đọc và ghi cùng chiều**.
- **Vì sao an toàn khi ghi đè?** Con trỏ ghi `k` chỉ tăng khi con trỏ đọc cũng tăng, nên luôn `k ≤ i`. Ô bị ghi đè hoặc chính là ô đang đọc, hoặc là ô đã đọc xong.
- **Biến thể:** vì đề cho phép thay đổi thứ tự, có cách thứ hai: gặp `val` thì đổi chỗ với phần tử cuối và thu ngắn mảng. Cách này ít phép ghi hơn khi `val` hiếm, nhưng cách đọc/ghi đơn giản và giữ nguyên thứ tự.

### Kiến thức cần có trước

- Duyệt mảng và ghi tại chỗ.
- Mẫu đọc và ghi cùng chiều (phần mở đầu chương).

### Ý tưởng và sơ đồ

Một bước của con trỏ đọc:

```mermaid
flowchart TD
    S["k = 0"] --> R["Đọc phần tử x tiếp theo"]
    R --> Q{"x khác val?"}
    Q -- "Có, giữ" --> W["nums[k] = x<br/>k = k + 1"]
    Q -- "Không, bỏ" --> N["Không làm gì"]
    W --> M{"Còn phần tử?"}
    N --> M
    M -- "Có" --> R
    M -- "Không" --> D(["Trả về k"])
```

Vết chạy với `[3, 2, 2, 3]`, `val = 3`:

```mermaid
flowchart LR
    A["Đọc 3: bỏ<br/>k=0"] --> B["Đọc 2: ghi ô 0<br/>k=1"] --> C["Đọc 2: ghi ô 1<br/>k=2"] --> D["Đọc 3: bỏ<br/>k=2"] --> E(["[2, 2, ...], k = 2"])
```

### Các bước giải

1. `k = 0`.
2. Với mỗi phần tử `x`: nếu `x != val` thì `nums[k] = x`, `k += 1`.
3. Trả về `k`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử đọc một lần.
- **Bộ nhớ:** O(1), sửa ngay trên mảng.

### Sau bài này bạn nên biết

- **Lọc tại chỗ** là một trong những dạng hai con trỏ phổ biến nhất: con trỏ đọc quyết định, con trỏ ghi thu gom.
- Bất biến cần nhớ: `nums[0..k)` là kết quả đã lọc, và `k ≤ i` nên không mất dữ liệu.
- Cùng khung này, chỉ đổi điều kiện giữ lại là giải được cả họ bài: xóa trùng ([26. Remove Duplicates from Sorted Array](#p0026), [80. Remove Duplicates from Sorted Array II](#p0080)), dồn số 0 ra cuối, lọc theo điều kiện bất kỳ.

### Bài nâng cao gợi ý

- [26. Remove Duplicates from Sorted Array](#p0026): điều kiện giữ là "khác phần tử cuối đã giữ".
- [283. Move Zeroes](#p0283): lọc bỏ số 0 rồi điền 0 vào phần còn lại, phải giữ thứ tự.
- [203. Remove Linked List Elements](06-danh-sach-lien-ket.md#p0203): cùng ý lọc theo giá trị, nhưng trên danh sách liên kết.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [31. Next Permutation](#p0031) (Array, Two Pointers)

---

## <a id="p0031"></a>31. Next Permutation

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/next-permutation/) · [Lời giải 4 ngôn ngữ](../../medium/0031-next-permutation/) · **[▶ Xem hoạt hình](../../medium/0031-next-permutation/animation.html)**

### Bài toán hỏi gì

Coi mảng là một hoán vị; biến đổi nó **tại chỗ** thành hoán vị kế tiếp theo thứ tự từ điển. Nếu đã là hoán vị lớn nhất, quay về hoán vị nhỏ nhất (sắp xếp tăng dần).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `nextPermutation(nums: int[])`

```text
nums = [1, 2, 3]
→ nums = [1, 3, 2]

nums = [3, 2, 1]
→ nums = [1, 2, 3]

nums = [1, 1, 5]
→ nums = [1, 5, 1]
```

- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Các hoán vị của 1, 2, 3 theo thứ tự từ điển bắt đầu bằng `[1, 2, 3]`, rồi tới `[1, 3, 2]`, nên đó là hoán vị kế tiếp. Ở ví dụ thứ hai, `[3, 2, 1]` đã là hoán vị cuối cùng nên quay về `[1, 2, 3]`.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `0 ≤ nums[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** sinh mọi hoán vị, sắp xếp, tìm vị trí hiện tại rồi lấy cái kế tiếp. O(n! · n), vô vọng.
- **Đổi sang ngôn ngữ số:** coi mảng như một số nhiều chữ số, ta muốn **tăng nó lên một lượng nhỏ nhất** mà vẫn dùng đúng các chữ số đó. Thay đổi càng ở bên phải thì lượng tăng càng nhỏ. Vậy câu hỏi là: *vị trí phải nhất có thể tăng được là đâu?*
- **Quan sát 1:** một đoạn đuôi **giảm dần** (ví dụ `5 4 2`) đã là cách sắp xếp lớn nhất của chính nó, không có cách nào tăng nó mà chỉ đụng tới bên trong. Vậy phải đụng tới phần tử **ngay trước** đoạn đuôi giảm dài nhất: gọi là **điểm xoay** `i`, chỗ đầu tiên (nhìn từ phải) có `nums[i] < nums[i+1]`.
- **Quan sát 2:** tăng `nums[i]` lên **ít nhất có thể**: thay nó bằng giá trị nhỏ nhất trong đuôi mà vẫn lớn hơn nó. Vì đuôi giảm dần, đó là phần tử **phải nhất** lớn hơn `nums[i]`.
- **Quan sát 3:** sau khi đổi chỗ, đuôi vẫn giảm dần; để phần sau là nhỏ nhất, ta cần nó tăng dần, tức là chỉ cần **đảo ngược** đuôi (không cần sắp xếp).
- Nếu không tìm thấy điểm xoay, cả mảng giảm dần (hoán vị lớn nhất); đảo ngược toàn bộ cho hoán vị nhỏ nhất. Cùng một bước đảo xử lý cả hai trường hợp.

### Kiến thức cần có trước

- Thứ tự từ điển (so sánh như so số hoặc so từ trong từ điển).
- Đảo ngược một đoạn mảng bằng hai con trỏ ngược chiều.
- Hoán vị là gì; bài sinh mọi hoán vị là [46. Permutations](09-quay-lui.md#p0046).

### Ý tưởng và sơ đồ

Ba bước trên `1 3 5 4 2`:

```mermaid
flowchart LR
    A["1 3 5 4 2<br/>đuôi giảm: 5 4 2<br/>điểm xoay: 3"] -- "đổi 3 với 4<br/>(phải nhất, lớn hơn 3)" --> B["1 4 5 3 2<br/>đuôi vẫn giảm"]
    B -- "đảo ngược đuôi" --> C(["1 4 2 3 5"])
```

Luồng quyết định:

```mermaid
flowchart TD
    S["i = n - 2"] --> Q{"i ≥ 0 và nums[i] ≥ nums[i+1]?"}
    Q -- "Có" --> L["i = i - 1"] --> Q
    Q -- "Không" --> F{"i ≥ 0 (có điểm xoay)?"}
    F -- "Có" --> J["Tìm j phải nhất với nums[j] lớn hơn nums[i]<br/>đổi nums[i], nums[j]"] --> REV["Đảo ngược nums[i+1 ..]"]
    F -- "Không, mảng giảm hoàn toàn" --> REV
    REV --> D(["Xong"])
```

Dùng `≥` khi tìm điểm xoay và `≤` khi tìm `j` là để xử lý đúng các giá trị trùng như `[1, 1, 5]` hay `[2, 2, 2]`.

### Các bước giải

1. Từ phải sang trái, tìm `i` đầu tiên có `nums[i] < nums[i + 1]`.
2. Nếu có `i`: từ phải sang trái, tìm `j` đầu tiên có `nums[j] > nums[i]`; đổi chỗ hai phần tử.
3. Đảo ngược đoạn `nums[i + 1 ..]` (nếu không có `i` thì `i = -1`, đảo cả mảng).

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét và một lượt đảo, mỗi cái tuyến tính.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **"Thay đổi nhỏ nhất" thì đụng vào vị trí phải nhất có thể.** Câu này dùng lại cho mọi bài "số kế tiếp lớn hơn".
- **Đuôi đơn điệu** là thông tin quý: đuôi giảm dần nghĩa là không thể tăng tại chỗ, và đảo nó là sắp xếp nó trong O(n).
- Thuật toán này cũng là cách **liệt kê mọi hoán vị theo thứ tự** không cần đệ quy (như `std::next_permutation` của C++), tự nhiên xử lý được giá trị trùng.

### Bài nâng cao gợi ý

- [46. Permutations](09-quay-lui.md#p0046): sinh mọi hoán vị bằng quay lui; so sánh với cách lặp `next permutation`.
- [47. Permutations II](09-quay-lui.md#p0047): hoán vị có phần tử trùng; vòng lặp "hoán vị kế tiếp" tự tránh trùng.
- [60. Permutation Sequence](05-toan-va-bit.md#p0060): tìm thẳng hoán vị thứ k mà không phải gọi "kế tiếp" k lần.
- [556. Next Greater Element III](05-toan-va-bit.md#p0556): áp nguyên thuật toán này lên các chữ số của một số nguyên, cộng kiểm tra tràn 32 bit.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p0042"></a>42. Trapping Rain Water

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Dynamic Programming, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/trapping-rain-water/) · [Lời giải 4 ngôn ngữ](../../hard/0042-trapping-rain-water/) · **[▶ Xem hoạt hình](../../hard/0042-trapping-rain-water/animation.html)**

### Bài toán hỏi gì

Cho một dãy cột có chiều rộng 1 và chiều cao khác nhau, như một mặt cắt địa hình. Sau khi mưa, tính tổng lượng nước đọng lại giữa các cột.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `trap(height: int[]) → int`

```text
height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
→ 6

height = [4, 2, 0, 3, 2, 5]
→ 9

height = [5]
→ 0
```

### Giải thích ví dụ

Nước đọng tại các chỉ số 2, 4, 5, 6 và 9 với lượng lần lượt là 1, 1, 2, 1, 1. Chẳng hạn cột 5 cao 0, bên trái có cột cao 2 và bên phải có cột cao 3, nên nước dâng tới mức 2. Tổng là `1 + 1 + 2 + 1 + 1 = 6`.

### Giới hạn

- `n = height.length`
- `1 ≤ n ≤ 2·10⁴`
- `0 ≤ height[i] ≤ 10⁵`

### Cách nghĩ

- **Đổi câu hỏi từ "cả vùng" sang "từng cột":** thay vì tìm các "hồ" nước (rất rối), hãy hỏi *trên đầu cột `i` có bao nhiêu nước?* Nước trên cột `i` dâng tới mức của **bức tường thấp hơn trong hai bức tường cao nhất hai bên**:
  `nước[i] = min(maxTrái[i], maxPhải[i]) - height[i]`
  (`maxTrái`, `maxPhải` tính cả chính cột `i`, nên không bao giờ âm).
- **Ngây thơ:** với mỗi cột, quét sang trái và sang phải tìm hai cực đại: O(n²).
- **Cải tiến 1 (quy hoạch động / tiền tố):** tính sẵn mảng `maxTrái` từ trái sang và `maxPhải` từ phải sang, rồi cộng công thức trên. O(n) thời gian, O(n) bộ nhớ. Đây đã là lời giải tốt và dễ hiểu.
- **Câu hỏi mở khóa cho O(1) bộ nhớ:** *có thật cần biết chính xác cả hai cực đại không?* Ta chỉ cần biết **cực đại nào nhỏ hơn**, vì công thức dùng `min`.
- Đặt hai con trỏ ở hai đầu, giữ `leftMax` (cao nhất đã thấy từ trái) và `rightMax` (từ phải). Nếu `height[left] < height[right]`, thì ở bên phải có một cột ít nhất cao bằng `height[right]`, cao hơn cột hiện tại; khi đó mức nước tại `left` bị chặn bởi `leftMax` chứ không phải bên phải. Nước ở `left` **đã xác định**: cộng vào và dời `left`. Lập luận đối xứng cho bên phải.
- Mỗi bước chốt được một cột, n bước là xong.

### Kiến thức cần có trước

- Mảng cực đại tiền tố / hậu tố (prefix max, suffix max).
- Hai đầu tiến vào giữa với lý lẽ loại trừ, như [11. Container With Most Water](#p0011).
- Biết rằng `min(a, b)` chỉ phụ thuộc vào giá trị nhỏ hơn.

### Ý tưởng và sơ đồ

Công thức cho một cột và hai cách tính:

```mermaid
flowchart TD
    W["nước[i] = min(maxTrái, maxPhải) - height[i]"] --> A["Cách 1: mảng maxTrái, maxPhải<br/>O(n) bộ nhớ"]
    W --> B["Cách 2: hai con trỏ<br/>chỉ cần biết bên nào nhỏ hơn<br/>O(1) bộ nhớ"]
    B --> Q{"height[left] nhỏ hơn height[right]?"}
    Q -- "Có" --> L["Bên phải chắc chắn có tường đủ cao<br/>leftMax = max(leftMax, height[left])<br/>nước += leftMax - height[left]<br/>left = left + 1"]
    Q -- "Không" --> R["Đối xứng: chốt cột right<br/>rightMax = max(rightMax, height[right])<br/>nước += rightMax - height[right]<br/>right = right - 1"]
```

Vết chạy với `[4, 2, 0, 3, 2, 5]`:

```mermaid
flowchart LR
    S1["l=0 (4) nhỏ hơn r=5 (5)<br/>leftMax=4, +0"] --> S2["l=1 (2)<br/>leftMax=4, +2<br/>tổng 2"]
    S2 --> S3["l=2 (0)<br/>+4, tổng 6"]
    S3 --> S4["l=3 (3)<br/>+1, tổng 7"]
    S4 --> S5["l=4 (2)<br/>+2, tổng 9"]
    S5 --> R(["l = r: dừng, tổng 9"])
```

Cập nhật cực đại **trước** khi cộng: nếu cột hiện tại là cực đại mới, lượng cộng thêm tự bằng 0, không cần trường hợp riêng.

### Các bước giải

1. `left = 0`, `right = n - 1`, `leftMax = rightMax = water = 0`.
2. Trong khi `left < right`:
   - Nếu `height[left] < height[right]`: cập nhật `leftMax`, cộng `leftMax - height[left]`, tăng `left`.
   - Ngược lại: cập nhật `rightMax`, cộng `rightMax - height[right]`, giảm `right`.
3. Trả về `water`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi cột được chốt đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Phân rã theo phần tử:** tổng của cả vùng = tổng đóng góp của từng cột. Câu hỏi "mỗi phần tử đóng góp bao nhiêu?" thường mở ra lời giải.
- **Từ mảng tiền tố đến hai con trỏ:** nếu công thức chỉ cần `min` của hai phía, ta có thể xử lý phía nhỏ hơn trước và bỏ hai mảng phụ.
- Có thêm cách thứ ba bằng **ngăn xếp đơn điệu**, tính nước theo từng tầng ngang; nên biết vì nó dẫn tới các bài như [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084).
- So với [11. Container With Most Water](#p0011): ở đó các cột giữa không chặn nước; ở đây mọi cột đều là địa hình.

### Bài nâng cao gợi ý

- [11. Container With Most Water](#p0011): chỉ hai thành, cùng ý dời phía thấp hơn.
- [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084): hình chữ nhật lớn nhất trong biểu đồ cột, dùng ngăn xếp đơn điệu.
- [407. Trapping Rain Water II](14-do-thi-bfs-dfs.md#p0407): phiên bản 2D, thay hai con trỏ bằng hàng đợi ưu tiên từ biên vào trong.
- [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238): cùng kỹ thuật kết hợp thông tin tiền tố và hậu tố.

### Bài liên quan (cùng tag)

- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Monotonic Stack, Stack, Two Pointers)
- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [962. Maximum Width Ramp](07-ngan-xep.md#p0962) (Array, Monotonic Stack, Stack, Two Pointers)
- [975. Odd Even Jump](10-quy-hoach-dong.md#p0975) (Array, Dynamic Programming, Monotonic Stack, Stack)

---

## <a id="p0075"></a>75. Sort Colors

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Sorting, Quicksort, Bubble Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-colors/) · [Lời giải 4 ngôn ngữ](../../medium/0075-sort-colors/) · **[▶ Xem hoạt hình](../../medium/0075-sort-colors/animation.html)**

### Bài toán hỏi gì

Mảng chỉ chứa ba giá trị 0, 1, 2 (ba màu). Sắp xếp lại **tại chỗ** để mọi số 0 đứng trước, rồi tới 1, rồi tới 2, không dùng hàm sắp xếp có sẵn. Câu hỏi mở rộng: làm trong một lượt với O(1) bộ nhớ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortColors(nums: int[])`

```text
nums = [2, 0, 2, 1, 1, 0]
→ nums = [0, 0, 1, 1, 2, 2]

nums = [2, 0, 1]
→ nums = [0, 1, 2]

nums = [0]
→ nums = [0]
```

- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Mảng có hai số 0, hai số 1 và hai số 2. Xếp số 0 lên trước, rồi số 1, rồi số 2 thì được `[0, 0, 1, 1, 2, 2]`.

### Giới hạn

- `n = nums.length`
- `1 ≤ n ≤ 300`
- `nums[i]` là 0, 1 hoặc 2

### Cách nghĩ

- **Ngây thơ:** sắp xếp thông thường, O(n log n). Phí, vì chỉ có ba giá trị.
- **Đếm:** đếm số lượng 0, 1, 2 rồi ghi lại mảng. O(n), O(1) bộ nhớ, nhưng **hai lượt**. Đây là câu trả lời đúng và đủ tốt trong thực tế.
- **Câu hỏi mở khóa cho một lượt:** *có thể đặt mỗi phần tử vào đúng vùng ngay khi nhìn thấy nó không?* Nếu ta giữ sẵn ba vùng đã xong (0 ở đầu, 1 ở giữa, 2 ở cuối) và một vùng **chưa xét** nằm giữa, thì mỗi phần tử mới chỉ cần **một lần đổi chỗ** để vào vùng của nó. Đây là bài toán **lá cờ Hà Lan** của Dijkstra, tức phân hoạch ba nhánh.
- Ba con trỏ `low`, `mid`, `high` chia mảng thành bốn vùng, và bất biến là chìa khóa của mọi chi tiết:
  - `[0, low)`: toàn 0; `[low, mid)`: toàn 1; `[mid, high]`: chưa xét; `(high, n)`: toàn 2.
- Chi tiết tinh tế: khi đổi một số 2 ra cuối, giá trị đổi về vị trí `mid` **chưa được xét**, nên **không** tăng `mid`. Khi đổi một số 0 về đầu, giá trị đổi về là phần tử thuộc vùng 1 (đã xét), nên tăng cả `low` và `mid`.

### Kiến thức cần có trước

- Sắp xếp đếm (counting sort) cho miền giá trị nhỏ.
- Bước phân hoạch của quicksort (hai vùng quanh một chốt).
- Tư duy bằng bất biến vùng (phần mở đầu chương).

### Ý tưởng và sơ đồ

Bốn vùng và ba con trỏ:

```mermaid
flowchart LR
    Z["0 0 0<br/>[0, low)"] --- O["1 1 1<br/>[low, mid)"] --- U["? ? ? ?<br/>[mid, high]"] --- T["2 2 2<br/>(high, n)"]
```

Quyết định với `nums[mid]`:

```mermaid
flowchart TD
    Q{"nums[mid] là gì?"} -- "0" --> A["Đổi với nums[low]<br/>low += 1, mid += 1"]
    Q -- "1" --> B["Đã đúng chỗ<br/>mid += 1"]
    Q -- "2" --> C["Đổi với nums[high]<br/>high -= 1<br/>mid GIỮ NGUYÊN (giá trị mới chưa xét)"]
    A --> L{"mid ≤ high?"}
    B --> L
    C --> L
    L -- "Có" --> Q
    L -- "Không" --> D(["Xong"])
```

Vết chạy với `[2, 0, 2, 1, 1, 0]`:

```mermaid
flowchart LR
    S0["[2 0 2 1 1 0]<br/>low=0 mid=0 high=5"] -- "2: đổi với ô 5" --> S1["[0 0 2 1 1 2]<br/>high=4"]
    S1 -- "0: đổi với chính nó" --> S2["low=1 mid=1"]
    S2 -- "0: đổi với chính nó" --> S3["low=2 mid=2"]
    S3 -- "2: đổi với ô 4" --> S4["[0 0 1 1 2 2]<br/>high=3"]
    S4 -- "1, 1: mid tới 4" --> S5(["mid lớn hơn high: xong"])
```

### Các bước giải

1. `low = mid = 0`, `high = n - 1`.
2. Trong khi `mid ≤ high`:
   - `nums[mid] == 0`: đổi với `nums[low]`, tăng `low` và `mid`.
   - `nums[mid] == 1`: tăng `mid`.
   - `nums[mid] == 2`: đổi với `nums[high]`, giảm `high`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước thu hẹp vùng chưa xét đúng một ô.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Phân hoạch ba nhánh** dùng cho mọi bài "chia mảng thành nhỏ hơn / bằng / lớn hơn chốt"; nó cũng là cách quicksort xử lý tốt mảng có nhiều giá trị trùng.
- **Viết bất biến trước, code sau:** mọi câu hỏi "có tăng `mid` không?" đều trả lời được bằng cách nhìn vùng nào giá trị vừa đổi về thuộc vào.
- Điều kiện dừng là `mid ≤ high` (không phải `<`): ô `high` vẫn chưa được xét.

### Bài nâng cao gợi ý

- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): quickselect, dùng bước phân hoạch để tìm phần tử thứ k trung bình O(n).
- [324. Wiggle Sort II](17-sap-xep-heap-chia-de-tri.md#p0324): tìm trung vị rồi phân hoạch ba nhánh với chỉ số ánh xạ.
- [905. Sort Array By Parity](#p0905): phân hoạch hai nhánh (chẵn/lẻ), bản đơn giản của bài này.

### Bài liên quan (cùng tag)

- [455. Assign Cookies](#p0455) (Array, Quicksort, Sorting, Two Pointers)
- [1122. Relative Sort Array](17-sap-xep-heap-chia-de-tri.md#p1122) (Array, Bubble Sort, Quicksort, Sorting)
- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)
- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056) (Array, Quicksort, Sorting)

---

## <a id="p0080"></a>80. Remove Duplicates from Sorted Array II

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0080-remove-duplicates-from-sorted-array-ii/) · **[▶ Xem hoạt hình](../../medium/0080-remove-duplicates-from-sorted-array-ii/animation.html)**

### Bài toán hỏi gì

Cho một mảng đã sắp xếp không giảm, xóa bớt tại chỗ sao cho mỗi giá trị xuất hiện **tối đa hai lần**, giữ thứ tự, rồi trả về độ dài phần còn lại `k`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeDuplicates(nums: int[]) → int`

```text
nums = [1, 1, 1, 2, 2, 3]
→ 5, nums bắt đầu bằng [1, 1, 2, 2, 3]

nums = [0, 0, 1, 1, 1, 1, 2, 3, 3]
→ 7, nums bắt đầu bằng [0, 0, 1, 1, 2, 3, 3]

nums = [1]
→ 1, nums bắt đầu bằng [1]
```

- Hàm sửa mảng tại chỗ và trả về `k`; chỉ `k` phần tử đầu được xét.

### Giải thích ví dụ

Số 1 xuất hiện ba lần nên bỏ bớt một, số 2 xuất hiện hai lần và số 3 một lần nên giữ nguyên. Còn lại 5 phần tử `[1, 1, 2, 2, 3]`.

### Giới hạn

- `1 ≤ nums.length ≤ 3·10⁴`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- `nums` được sắp xếp không giảm

### Cách nghĩ

- **Ngây thơ:** đếm số lần đã gặp của giá trị hiện tại bằng một biến đếm, và dịch mảng khi phải xóa: phần dịch làm tốn O(n²).
- **Nối tiếp [26. Remove Duplicates from Sorted Array](#p0026):** ta đã biết khung đọc/ghi: chép những phần tử cần giữ xuống đầu mảng, con trỏ ghi `k` đánh dấu cuối đoạn đã giữ. Câu hỏi còn lại chỉ là *điều kiện giữ* là gì.
- **Câu hỏi mở khóa:** *khi nào phần tử `x` là bản sao thứ ba?* Vì đoạn đã giữ cũng đã sắp xếp, nếu đã có hai bản `x` thì chúng nằm ở hai ô cuối của đoạn, `nums[k-2]` và `nums[k-1]`. Mà `nums[k-2] == x` kéo theo `nums[k-1] == x` (đoạn sắp xếp, `x` lớn nhất). Vậy chỉ cần **so `x` với `nums[k - 2]`**: bằng thì bỏ, khác thì giữ.
- Không cần biến đếm, không cần nhớ giá trị trước: toàn bộ "trạng thái" đã nằm sẵn trong đoạn kết quả.
- **Tổng quát hóa:** cho phép tối đa `m` bản sao thì so với `nums[k - m]`. Bài [26. Remove Duplicates from Sorted Array](#p0026) chính là `m = 1`.

### Kiến thức cần có trước

- [26. Remove Duplicates from Sorted Array](#p0026): khung đọc/ghi để xóa trùng tại chỗ.
- Tính chất đoạn con của mảng sắp xếp cũng được sắp xếp.

### Ý tưởng và sơ đồ

Điều kiện giữ một phần tử:

```mermaid
flowchart TD
    X["Đọc x"] --> Q1{"k nhỏ hơn 2?"}
    Q1 -- "Có" --> KEEP["nums[k] = x, k += 1"]
    Q1 -- "Không" --> Q2{"x khác nums[k - 2]?"}
    Q2 -- "Có" --> KEEP
    Q2 -- "Không, đã có 2 bản" --> SKIP["Bỏ qua x"]
```

Vết chạy với `[1, 1, 1, 2, 2, 3]`:

```mermaid
flowchart LR
    A["x=1, k=0: giữ<br/>[1]"] --> B["x=1, k=1: giữ<br/>[1 1]"]
    B --> C["x=1: nums[0]=1 bằng x<br/>BỎ"]
    C --> D["x=2: nums[0]=1 khác<br/>giữ [1 1 2]"]
    D --> E["x=2: nums[1]=1 khác<br/>giữ [1 1 2 2]"]
    E --> F["x=3: nums[2]=2 khác<br/>giữ [1 1 2 2 3]"]
    F --> R(["k = 5"])
```

Lưu ý: ta so với `nums[k - 2]` (đoạn đã giữ), **không** so với `nums[i - 2]` (dữ liệu gốc). Sau khi đã ghi đè, dữ liệu gốc ở vị trí `i - 2` có thể đã bị thay đổi, nên so với nó là sai.

### Các bước giải

1. `k = 0`.
2. Với mỗi `x` trong mảng: nếu `k < 2` hoặc `x != nums[k - 2]` thì `nums[k] = x`, `k += 1`.
3. Trả về `k`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Để đoạn kết quả làm bộ nhớ trạng thái:** thay vì đếm, nhìn lại những gì đã ghi.
- Mẫu "tối đa `m` bản sao" chỉ đổi một con số: `nums[k - m]`.
- Bẫy hay gặp: so với dữ liệu gốc thay vì đoạn đã ghi, hoặc quên trường hợp `k < 2`.

### Bài nâng cao gợi ý

- [26. Remove Duplicates from Sorted Array](#p0026): trường hợp `m = 1`.
- [27. Remove Element](#p0027): cùng khung đọc/ghi, điều kiện là khác một giá trị cho trước.
- [82. Remove Duplicates from Sorted List II](06-danh-sach-lien-ket.md#p0082): trên danh sách liên kết, xóa **hết** các giá trị có trùng, khó hơn vì phải bỏ cả bản đầu tiên.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p0088"></a>88. Merge Sorted Array

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-sorted-array/) · [Lời giải 4 ngôn ngữ](../../easy/0088-merge-sorted-array/) · **[▶ Xem hoạt hình](../../easy/0088-merge-sorted-array/animation.html)**

### Bài toán hỏi gì

Có hai mảng đã sắp xếp: `nums1` có `m` phần tử thật và thêm `n` ô trống ở cuối, `nums2` có `n` phần tử. Trộn `nums2` vào `nums1` sao cho `nums1` thành một mảng sắp xếp gồm cả `m + n` phần tử, làm ngay trên `nums1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `merge(nums1: int[], m: int, nums2: int[], n: int)`

```text
nums1 = [1, 2, 3, 0, 0, 0], m = 3, nums2 = [2, 5, 6], n = 3
→ nums1 = [1, 2, 2, 3, 5, 6]

nums1 = [1], m = 1, nums2 = [], n = 0
→ nums1 = [1]

nums1 = [0], m = 0, nums2 = [1], n = 1
→ nums1 = [1]
```

- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Ba phần tử thật của `nums1` là 1, 2, 3, còn ba số 0 ở cuối chỉ là chỗ trống. Trộn với 2, 5, 6 của `nums2` được `[1, 2, 2, 3, 5, 6]`, vừa kín cả sáu ô.

### Giới hạn

- `nums1.length = m + n`
- `nums2.length = n`
- `0 ≤ m, n ≤ 200`
- `1 ≤ m + n ≤ 200`
- `-10⁹ ≤ nums1[i], nums2[j] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ 1:** chép `nums2` vào chỗ trống rồi sắp xếp: O((m+n) log(m+n)), bỏ phí thông tin "đã sắp xếp".
- **Ngây thơ 2:** trộn từ đầu như merge sort vào một mảng phụ rồi chép lại: O(m+n) thời gian nhưng O(m) bộ nhớ phụ. Nếu trộn từ đầu **ngay trên `nums1`** thì sẽ ghi đè lên các phần tử của `nums1` chưa kịp đọc.
- **Câu hỏi mở khóa:** *chỗ trống nằm ở đâu?* Ở **cuối** `nums1`. Vậy hãy trộn **từ cuối**: phần tử lớn nhất trong hai đuôi được đặt vào ô trống cuối cùng.
- **Vì sao không bao giờ ghi đè dữ liệu chưa đọc?** Vị trí ghi là `i + j + 1` (với `i`, `j` là chỉ số phần tử chưa trộn cuối cùng của hai mảng), luôn lớn hơn hoặc bằng `i + 1` vì `j ≥ 0`. Tức là con trỏ ghi luôn đứng sau con trỏ đọc của `nums1`.
- Khi `nums2` đã hết, phần còn lại của `nums1` **đã nằm đúng chỗ**: dừng ngay. Ngược lại nếu `nums1` hết trước, chép nốt `nums2`.

### Kiến thức cần có trước

- Bước trộn (merge) của merge sort với hai con trỏ.
- Mẫu "trộn từ cuối" (phần mở đầu chương).

### Ý tưởng và sơ đồ

Ba con trỏ và quyết định ở mỗi bước:

```mermaid
flowchart TD
    S["i = m - 1, j = n - 1, write = m + n - 1"] --> Q0{"j ≥ 0?"}
    Q0 -- "Không" --> D(["Xong: phần còn lại của nums1 đã đúng chỗ"])
    Q0 -- "Có" --> Q{"i ≥ 0 và nums1[i] lớn hơn nums2[j]?"}
    Q -- "Có" --> A["nums1[write] = nums1[i], i -= 1"]
    Q -- "Không" --> B["nums1[write] = nums2[j], j -= 1"]
    A --> W["write -= 1"] --> Q0
    B --> W
```

Vết chạy với `nums1 = [1, 2, 3, _, _, _]`, `nums2 = [2, 5, 6]`:

```mermaid
flowchart LR
    A["write=5<br/>3 vs 6: lấy 6"] --> B["write=4<br/>3 vs 5: lấy 5"]
    B --> C["write=3<br/>3 vs 2: lấy 3"]
    C --> D["write=2<br/>2 vs 2: không lớn hơn,<br/>lấy 2 của nums2"]
    D --> E["nums2 hết: dừng"]
    E --> R(["[1, 2, 2, 3, 5, 6]"])
```

Khi hai giá trị bằng nhau, lấy bên nào cũng đúng; lời giải lấy của `nums2` để vòng lặp kết thúc sớm hơn.

### Các bước giải

1. `i = m - 1`, `j = n - 1`, `write = m + n - 1`.
2. Trong khi `j ≥ 0`:
   - Nếu `i ≥ 0` và `nums1[i] > nums2[j]`: chép `nums1[i]` vào `write`, giảm `i`.
   - Ngược lại: chép `nums2[j]` vào `write`, giảm `j`.
   - Giảm `write`.
3. Kết thúc (phần `nums1[0..i]` đã nằm đúng chỗ).

### Độ phức tạp

- **Thời gian:** O(m + n), mỗi phần tử được ghi tối đa một lần.
- **Bộ nhớ:** O(1) phụ.

### Sau bài này bạn nên biết

- **Ghi vào nơi có chỗ trống:** khi sửa tại chỗ, hãy đi theo hướng mà vùng ghi luôn là vùng "đã dùng xong" hoặc "đang trống".
- Điều kiện vòng lặp là `j ≥ 0` chứ không phải `i ≥ 0`: phần dư của `nums1` không cần di chuyển, phần dư của `nums2` thì có.
- Trường hợp biên: `m = 0` (chép toàn bộ `nums2`), `n = 0` (không làm gì).

### Bài nâng cao gợi ý

- [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021): trộn hai danh sách liên kết đã sắp xếp, cùng bước trộn nhưng chỉ cần nối lại con trỏ.
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn k danh sách, cần hàng đợi ưu tiên hoặc chia để trị.
- [977. Squares of a Sorted Array](#p0977): hai con trỏ từ hai đầu, ghi kết quả từ cuối về đầu.
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004): tìm trung vị của hai mảng đã sắp xếp mà không trộn hết, bằng tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)
- [75. Sort Colors](#p0075) (Array, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Sorting, Two Pointers)

---

## <a id="p0125"></a>125. Valid Palindrome

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-palindrome/) · [Lời giải 4 ngôn ngữ](../../easy/0125-valid-palindrome/) · **[▶ Xem hoạt hình](../../easy/0125-valid-palindrome/animation.html)**

### Bài toán hỏi gì

Kiểm tra một chuỗi có đọc xuôi và đọc ngược giống nhau không, sau khi bỏ qua mọi ký tự không phải chữ cái hoặc chữ số và không phân biệt chữ hoa, chữ thường.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isPalindrome(s: string) → bool`

```text
s = "A man, a plan, a canal: Panama"
→ true

s = "race a car"
→ false

s = " "
→ true
```

### Giải thích ví dụ

Bỏ dấu cách, dấu câu và đưa về chữ thường, câu đầu thành `amanaplanacanalpanama`, đọc ngược vẫn như vậy. Ở ví dụ thứ hai, `raceacar` đọc ngược thành `racaecar`, khác ở giữa nên trả về `false`.

### Giới hạn

- `1 ≤ s.length ≤ 2·10⁵`
- `s` chỉ gồm các ký tự ASCII in được

### Cách nghĩ

- **Ngây thơ:** tạo chuỗi mới chỉ gồm chữ và số đã chuyển về chữ thường, rồi so với chuỗi đảo ngược. Đúng và O(n), nhưng tốn O(n) bộ nhớ cho chuỗi phụ.
- **Câu hỏi then chốt:** palindrome nghĩa là ký tự thứ `i` từ đầu bằng ký tự thứ `i` từ cuối. Vậy chỉ cần **hai con trỏ** đi từ hai đầu vào giữa, so từng cặp.
- Ký tự "không tính" thì con trỏ đang đứng ở đó **bước qua**, không cần xóa khỏi chuỗi. Mỗi vòng lặp chỉ di chuyển một con trỏ hoặc so một cặp, nên code rất gọn.
- Hai con trỏ gặp nhau mà chưa thấy cặp nào lệch thì chuỗi là palindrome.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ đi ngược chiều ([11. Container With Most Water](#p0011)).
- Kiểm tra ký tự là chữ/số và chuyển chữ thường trong từng ngôn ngữ.
- Định nghĩa palindrome ([9. Palindrome Number](05-toan-va-bit.md#p0009)).

### Ý tưởng và sơ đồ

Một vòng lặp của hai con trỏ:

```mermaid
flowchart TD
    S{"i < j?"} -- "Không" --> T(["Đúng: là palindrome"])
    S -- "Có" --> A{"s[i] là chữ/số?"}
    A -- "Không" --> I["i++"] --> S
    A -- "Có" --> B{"s[j] là chữ/số?"}
    B -- "Không" --> J["j--"] --> S
    B -- "Có" --> C{"lower(s[i]) == lower(s[j])?"}
    C -- "Không" --> F(["Sai"])
    C -- "Có" --> M["i++, j--"] --> S
```

Ví dụ với `"No 'x' in Nixon"`: con trỏ trái gặp `N`, phải gặp `n` → khớp; trái gặp `o`, phải gặp `o` → khớp; dấu cách và dấu nháy bị bước qua; cứ thế đến khi hai con trỏ gặp nhau ở `x`.

### Các bước giải

1. Đặt `i = 0`, `j = len(s) - 1`.
2. Khi `i < j`:
   - nếu `s[i]` không phải chữ/số, tăng `i`;
   - ngược lại nếu `s[j]` không phải chữ/số, giảm `j`;
   - ngược lại nếu dạng chữ thường khác nhau, trả về sai;
   - ngược lại tăng `i`, giảm `j`.
3. Trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được con trỏ đi qua một lần.
- **Bộ nhớ:** O(1), không tạo chuỗi phụ.

### Sau bài này bạn nên biết

- Bài palindrome trên chuỗi thường giải bằng **hai con trỏ ngược chiều**.
- "Lọc" dữ liệu không nhất thiết phải tạo bản sao: có thể bỏ qua ngay khi duyệt.
- Chữ số cũng được tính: `"0P"` **không** phải palindrome. Chuỗi không có ký tự hợp lệ nào (chỉ gồm dấu câu, dấu cách) là palindrome rỗng, đáp án đúng.
- Cẩn thận định nghĩa "chữ/số" giữa các ngôn ngữ; với đầu vào ASCII thì các hàm có sẵn đều cho cùng kết quả.

### Bài nâng cao gợi ý

- [680. Valid Palindrome II](#p0680): được xóa tối đa một ký tự; khi lệch thì thử bỏ bên trái hoặc bên phải.
- [234. Palindrome Linked List](06-danh-sach-lien-ket.md#p0234): cùng ý tưởng so hai đầu nhưng trên danh sách liên kết, cần đảo nửa sau.
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005): tìm xâu con palindrome dài nhất bằng cách mở rộng từ tâm.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)
- [345. Reverse Vowels of a String](#p0345) (String, Two Pointers)

---

## <a id="p0151"></a>151. Reverse Words in a String

**Độ khó:** Trung bình · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-words-in-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/0151-reverse-words-in-a-string/) · **[▶ Xem hoạt hình](../../medium/0151-reverse-words-in-a-string/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi gồm các từ ngăn cách bởi một hoặc nhiều dấu cách (có thể có dấu cách thừa ở đầu và cuối). Hãy trả về các từ theo thứ tự ngược lại, nối với nhau bằng **đúng một** dấu cách, không có dấu cách ở hai đầu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseWords(s: string) → string`

```text
s = "the sky is blue"
→ "blue is sky the"

s = "  hello world  "
→ "world hello"

s = "a good   example"
→ "example good a"
```

### Giải thích ví dụ

Bốn từ `the`, `sky`, `is`, `blue` được viết lại từ cuối lên đầu thành `"blue is sky the"`; chữ cái trong mỗi từ không đổi. Ở ví dụ thứ ba, ba dấu cách giữa `good` và `example` rút lại còn một.

### Giới hạn

- `1 ≤ s.length ≤ 10⁴`
- `s` chứa chữ cái tiếng Anh (viết hoa và viết thường), chữ số và dấu cách `' '`
- `s` có ít nhất một từ

### Cách nghĩ

- **Cách nhanh nhất để viết:** tách chuỗi theo khoảng trắng (bỏ phần rỗng), đảo danh sách, nối lại. Trong Python chỉ một dòng `" ".join(reversed(s.split()))`. Đúng và O(n), nhưng nó giấu mất phần cần suy nghĩ: làm sao tự "cắt" ra từng từ khi không có hàm `split`.
- **Câu hỏi then chốt:** nếu đọc chuỗi **từ phải sang trái**, ta gặp các từ theo thứ tự nào? Chính là thứ tự đáp án cần. Vậy không cần đảo gì cả, chỉ cần quét ngược và nhặt từng từ.
- Để nhặt một từ chỉ cần **hai con trỏ**: `j` đánh dấu ký tự cuối của từ, `i` lùi dần đến dấu cách đứng trước từ. Đoạn `s[i+1..j]` là một từ.
- Dấu cách thừa không cần xử lý riêng: vòng "bỏ qua dấu cách" nuốt hết chúng, và khi nối ta tự đặt đúng một dấu cách giữa các từ.
- Biến thể khó hơn (đảo **tại chỗ** trên mảng ký tự, bộ nhớ O(1)): đảo cả chuỗi, rồi đảo lại từng từ. Hai lần đảo trả mỗi từ về đúng chiều nhưng thứ tự từ đã bị đảo.

### Kiến thức cần có trước

- Duyệt chuỗi theo chỉ số, cắt chuỗi con (`slice`, `Substring`).
- Kỹ thuật hai con trỏ cơ bản (xem [125. Valid Palindrome](#p0125)).
- Biết rằng nối chuỗi lặp lại bằng `+` trong vòng lặp có thể tốn O(n²); nên gom vào danh sách hoặc `StringBuilder`.

### Ý tưởng và sơ đồ

Với `s = "  hello world  "`, quét từ cuối về:

```mermaid
flowchart LR
    S["i = 14<br/>bỏ qua 2 dấu cách"] --> A["j = 12, lùi i đến 7<br/>từ 'world'"]
    A --> B["bỏ qua dấu cách<br/>j = 6, lùi i đến 1<br/>từ 'hello'"]
    B --> C["bỏ qua dấu cách<br/>i = -1: dừng"]
    C --> R(["'world hello'"])
```

Vòng lặp chính có ba pha lặp đi lặp lại:

```mermaid
flowchart TD
    P["i trỏ vào cuối chuỗi"] --> SK["Lùi i khi s[i] là dấu cách"]
    SK --> Q{"i < 0?"}
    Q -- "Có" --> J(["Nối các từ bằng một dấu cách"])
    Q -- "Không" --> E["j = i (cuối từ)"]
    E --> W["Lùi i khi s[i] không phải dấu cách"]
    W --> ADD["Thêm s[i+1..j] vào danh sách"]
    ADD --> SK
```

### Các bước giải

1. Đặt `i` ở ký tự cuối cùng, tạo danh sách `words` rỗng.
2. Lùi `i` qua các dấu cách; nếu `i < 0` thì dừng.
3. Đặt `j = i`, lùi `i` cho đến khi gặp dấu cách hoặc ra khỏi chuỗi.
4. Thêm `s[i+1..j]` vào `words`, quay lại bước 2.
5. Trả về `words` nối bằng một dấu cách.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được con trỏ `i` đi qua đúng một lần.
- **Bộ nhớ:** O(n) cho danh sách từ và chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi thứ tự cần ra là thứ tự ngược, hãy thử **duyệt ngược** thay vì đảo kết quả.
- Mẫu "bỏ qua phần không quan tâm, rồi cắt một khối" dùng cho mọi bài tách token thủ công.
- Mẹo **đảo hai lần** (đảo toàn bộ, rồi đảo từng khối) là cách đổi thứ tự các khối tại chỗ, cũng là cách xoay mảng với O(1) bộ nhớ.
- Cẩn thận các trường hợp biên: chuỗi chỉ có một từ, chuỗi có dấu cách ở cả hai đầu, nhiều dấu cách liền nhau.

### Bài nâng cao gợi ý

- [557. Reverse Words in a String III](#p0557): giữ thứ tự từ nhưng đảo ký tự trong từng từ; nửa còn lại của mẹo đảo hai lần.
- [189. Rotate Array](#p0189): dùng đúng mẹo đảo toàn bộ rồi đảo từng phần để xoay mảng tại chỗ.
- [58. Length of Last Word](04-xu-ly-chuoi.md#p0058): một bài quét ngược chuỗi rất ngắn, cùng kỹ thuật bỏ qua dấu cách cuối.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)
- [345. Reverse Vowels of a String](#p0345) (String, Two Pointers)

---

## <a id="p0165"></a>165. Compare Version Numbers

**Độ khó:** Trung bình · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/compare-version-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/0165-compare-version-numbers/) · **[▶ Xem hoạt hình](../../medium/0165-compare-version-numbers/animation.html)**

### Bài toán hỏi gì

Hai chuỗi phiên bản gồm các số (gọi là "revision") ngăn cách bởi dấu chấm, ví dụ `1.02.3`. So sánh chúng lần lượt từng phần theo **giá trị số nguyên**: số 0 ở đầu không có nghĩa, phần thiếu coi như 0. Trả về -1, 0 hoặc 1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `compareVersion(version1: string, version2: string) → int`

```text
version1 = "1.2", version2 = "1.10"
→ -1

version1 = "1.01", version2 = "1.001"
→ 0

version1 = "1.0", version2 = "1.0.0.0"
→ 0
```

### Giải thích ví dụ

Phần đầu đều là 1; phần thứ hai so theo giá trị số thì `2 < 10`, nên phiên bản thứ nhất nhỏ hơn và kết quả là `-1`. Ở ví dụ thứ hai, `01` và `001` đều có giá trị 1 nên hai phiên bản bằng nhau.

### Giới hạn

- `1 ≤ version1.length, version2.length ≤ 500`
- `version1` và `version2` chỉ chứa chữ số và `'.'`
- `version1` và `version2` là các số phiên bản hợp lệ
- Mọi phần số (revision) trong `version1` và `version2` đều lưu được trong số nguyên 32 bit

### Cách nghĩ

- **Cách dễ viết:** tách mỗi chuỗi theo dấu chấm, đổi từng phần thành số, bù 0 cho danh sách ngắn hơn rồi so từng cặp. Đúng, O(n + m), nhưng tạo ra các mảng phụ.
- **Hai cái bẫy cần nhìn ra trước khi viết code:**
  - So sánh **chuỗi** là sai: `"10"` nhỏ hơn `"2"` theo thứ tự từ điển. Phải so **giá trị số**, và nhờ vậy `"01"` với `"001"` tự động bằng nhau.
  - `1.0` và `1.0.0.0` phải bằng nhau: phần thiếu không phải "nhỏ hơn" mà là **0**.
- **Câu hỏi then chốt:** có cần giữ cả danh sách các phần không? Không, vì ta so từng cặp theo thứ tự và dừng ngay khi khác nhau. Vậy chỉ cần **hai con trỏ**, mỗi con trỏ đọc phần tiếp theo của chuỗi mình thành một số.
- Quy tắc "phần thiếu là 0" được cài đặt miễn phí: con trỏ đã hết chuỗi thì vòng đọc chữ số không chạy, giá trị đọc được là 0.

### Kiến thức cần có trước

- Đổi một dãy ký tự chữ số thành số: `a = a * 10 + chữ_số` (giống [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008)).
- Kỹ thuật hai con trỏ chạy trên hai chuỗi khác nhau.

### Ý tưởng và sơ đồ

So `"1.2"` với `"1.10"`:

```mermaid
flowchart LR
    S["i = 0, j = 0"] --> A["Đọc a = 1, b = 1<br/>bằng nhau, qua dấu chấm"]
    A --> B["Đọc a = 2, b = 10<br/>2 < 10"]
    B --> R(["Trả về -1"])
```

So `"1.0"` với `"1.0.0.0"`: sau hai phần đầu, chuỗi thứ nhất đã hết nên `a` luôn bằng 0:

```mermaid
flowchart TD
    L{"Còn ký tự ở i hoặc j?"} -- "Không" --> Z(["Trả về 0"])
    L -- "Có" --> RA["Đọc a từ version1<br/>(hết chuỗi thì a = 0)"]
    RA --> RB["Đọc b từ version2<br/>(hết chuỗi thì b = 0)"]
    RB --> Q{"a == b?"}
    Q -- "Không" --> D(["Trả về -1 nếu a < b, ngược lại 1"])
    Q -- "Có" --> SK["Bỏ qua dấu chấm ở cả hai"]
    SK --> L
```

### Các bước giải

1. `i = 0`, `j = 0`.
2. Khi `i` hoặc `j` còn trong chuỗi:
   - Đọc các chữ số của `version1` từ `i` đến dấu chấm (hoặc hết chuỗi) thành `a`.
   - Tương tự với `version2` từ `j` thành `b`.
   - Nếu `a != b`, trả về `-1` hoặc `1`.
   - Tăng `i`, `j` thêm 1 để bỏ qua dấu chấm.
3. Trả về 0.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi ký tự được đọc một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc kỹ **ngữ nghĩa so sánh**: so số hay so chuỗi, phần thiếu được hiểu thế nào. Phần lớn lỗi của bài này nằm ở đó.
- Hai con trỏ có thể chạy **không đồng bộ** trên hai dữ liệu khác nhau, miễn là chúng cùng tiến theo một "đơn vị logic" (ở đây là một revision).
- Thiết kế vòng lặp để trường hợp đặc biệt (hết chuỗi) rơi vào giá trị mặc định đúng, thay vì viết nhánh riêng.
- Nếu một phần có thể rất dài, giá trị có thể tràn số; có thể so sánh sau khi bỏ số 0 đầu (dài hơn thì lớn hơn) thay vì đổi ra số.

### Bài nâng cao gợi ý

- [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008): đổi chuỗi thành số nguyên kèm xử lý dấu và tràn số.
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014): một bài khác so sánh nhiều chuỗi theo từng vị trí.
- [68. Text Justification](04-xu-ly-chuoi.md#p0068): xử lý chuỗi theo từng "khối" với nhiều quy tắc biên hơn.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)
- [345. Reverse Vowels of a String](#p0345) (String, Two Pointers)

---

## <a id="p0167"></a>167. Two Sum II - Input Array Is Sorted

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) · [Lời giải 4 ngôn ngữ](../../medium/0167-two-sum-ii-input-array-is-sorted/) · **[▶ Xem hoạt hình](../../medium/0167-two-sum-ii-input-array-is-sorted/animation.html)**

### Bài toán hỏi gì

Cho một mảng **đã sắp xếp không giảm** và một giá trị đích, tìm hai vị trí (đánh số từ 1) có tổng giá trị bằng đích. Đáp án luôn tồn tại và duy nhất; chỉ được dùng bộ nhớ phụ hằng số.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `twoSum(numbers: int[], target: int) → int[]`

```text
numbers = [2, 7, 11, 15], target = 9
→ [1, 2]

numbers = [2, 3, 4], target = 6
→ [1, 3]

numbers = [-1, 0], target = -1
→ [1, 2]
```

### Giải thích ví dụ

`2 + 7 = 9` đúng bằng đích. Hai số này nằm ở hai ô đầu tiên, và vì vị trí được đánh số từ 1 nên kết quả là `[1, 2]` chứ không phải `[0, 1]`.

### Giới hạn

- `2 ≤ numbers.length ≤ 3·10⁴`
- `-1000 ≤ numbers[i] ≤ 1000`
- `numbers` được sắp xếp không giảm
- `-1000 ≤ target ≤ 1000`
- Dữ liệu được tạo sao cho có đúng một lời giải

### Cách nghĩ

- **Dùng lại [1. Two Sum](01-mang-va-bang-bam.md#p0001):** bảng băm cho O(n) thời gian nhưng tốn O(n) bộ nhớ, vi phạm yêu cầu. Thử mọi cặp thì O(n²). Binary search phần bù cho từng phần tử được O(n log n) và O(1) bộ nhớ, tốt hơn nhưng chưa tận dụng hết dữ kiện.
- **Câu hỏi then chốt:** mảng đã sắp xếp cho ta thông tin gì khi một tổng **quá nhỏ** hoặc **quá lớn**?
- Xét cặp ngoài cùng: phần tử nhỏ nhất `numbers[lo]` và lớn nhất `numbers[hi]`.
  - Tổng **nhỏ hơn** đích: ngay cả bạn đồng hành lớn nhất có thể (`numbers[hi]`) cũng không đủ cho `numbers[lo]`. Vậy `numbers[lo]` **không thể** nằm trong đáp án, bỏ nó: `lo += 1`.
  - Tổng **lớn hơn** đích: lập luận đối xứng, `numbers[hi]` quá lớn với mọi bạn đồng hành còn lại, bỏ nó: `hi -= 1`.
- Mỗi bước loại vĩnh viễn một phần tử mà không bao giờ loại nhầm phần tử của đáp án, nên sau tối đa `n - 1` bước ta gặp đáp án. Đây là lập luận **loại trừ**, nền tảng của mọi bài hai con trỏ đi từ hai đầu.

### Kiến thức cần có trước

- Bài [1. Two Sum](01-mang-va-bang-bam.md#p0001) và ý tưởng "phần bù".
- Tính chất của mảng đã sắp xếp: dịch con trỏ trái làm tổng tăng (hoặc giữ nguyên), dịch con trỏ phải làm tổng giảm.

### Ý tưởng và sơ đồ

Với `numbers = [-10, -8, -2, 1, 2, 5, 6]`, `target = 0`:

```mermaid
flowchart LR
    S["lo = 0 (-10), hi = 6 (6)<br/>tổng -4 < 0"] --> A["lo = 1 (-8)<br/>tổng -2 < 0"]
    A --> B["lo = 2 (-2)<br/>tổng 4 > 0"]
    B --> C["hi = 5 (5)<br/>tổng 3 > 0"]
    C --> D["hi = 4 (2)<br/>tổng 0"]
    D --> R(["Trả về [3, 5]"])
```

Hai con trỏ chỉ đi vào trong, không bao giờ lùi lại:

```mermaid
flowchart TD
    L{"lo < hi?"} -- "Có" --> S["s = numbers[lo] + numbers[hi]"]
    S --> Q{"So s với target"}
    Q -- "bằng" --> R(["Trả về [lo + 1, hi + 1]"])
    Q -- "nhỏ hơn" --> UP["lo += 1<br/>(numbers[lo] quá nhỏ với mọi bạn)"]
    Q -- "lớn hơn" --> DN["hi -= 1<br/>(numbers[hi] quá lớn với mọi bạn)"]
    UP --> L
    DN --> L
```

### Các bước giải

1. `lo = 0`, `hi = n - 1`.
2. Khi `lo < hi`, tính `s = numbers[lo] + numbers[hi]`:
   - `s == target`: trả về `[lo + 1, hi + 1]`.
   - `s < target`: `lo += 1`.
   - `s > target`: `hi -= 1`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước di chuyển một con trỏ, tổng cộng không quá `n - 1` bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Dữ liệu **đã sắp xếp** là tín hiệu mạnh cho hai con trỏ: một phép so sánh cho biết chắc chắn nên loại phần tử nào.
- Cách chứng minh tính đúng: chỉ ra rằng phần tử bị loại không thể thuộc đáp án, ta gọi đó là lập luận loại trừ.
- Đánh đổi so với [1. Two Sum](01-mang-va-bang-bam.md#p0001): hai con trỏ cần mảng đã sắp xếp nhưng chỉ dùng O(1) bộ nhớ; nếu phải tự sắp xếp và trả về chỉ số gốc thì cần nhớ lại chỉ số.
- Bẫy nhỏ: đề đánh số từ 1, nhớ cộng 1 khi trả về.

### Bài nâng cao gợi ý

- [15. 3Sum](#p0015): cố định một phần tử rồi chạy đúng thuật toán này trên phần còn lại để tìm bộ ba.
- [11. Container With Most Water](#p0011): hai con trỏ từ hai đầu với lập luận loại trừ khác, dựa trên chiều cao cột thấp hơn.
- [653. Two Sum IV - Input is a BST](13-cay-nhi-phan.md#p0653): tìm cặp có tổng cho trước khi dữ liệu nằm trong cây nhị phân tìm kiếm.
- [18. 4Sum](#p0018): mở rộng lên bốn số, vẫn kết thúc bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [287. Find the Duplicate Number](#p0287) (Array, Binary Search, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Two Pointers)
- [475. Heaters](#p0475) (Array, Binary Search, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Two Pointers)

---

## <a id="p0189"></a>189. Rotate Array

**Độ khó:** Trung bình · **Tag:** Array, Math, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/rotate-array/) · [Lời giải 4 ngôn ngữ](../../medium/0189-rotate-array/) · **[▶ Xem hoạt hình](../../medium/0189-rotate-array/animation.html)**

### Bài toán hỏi gì

Dịch mọi phần tử của mảng sang phải `k` vị trí, phần tử rơi khỏi cuối thì quay vòng lên đầu. Phải sửa trực tiếp trên mảng, không trả về gì.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rotate(nums: int[], k: int)`

```text
nums = [1, 2, 3, 4, 5, 6, 7], k = 3
→ nums = [5, 6, 7, 1, 2, 3, 4]

nums = [-1, -100, 3, 99], k = 2
→ nums = [3, 99, -1, -100]

nums = [1], k = 0
→ nums = [1]
```

- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Dịch sang phải 3 vị trí thì ba số cuối `5, 6, 7` rơi khỏi mảng và quay vòng lên đầu, còn `1, 2, 3, 4` lùi về sau. Kết quả là `[5, 6, 7, 1, 2, 3, 4]`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-2³¹ ≤ nums[i] ≤ 2³¹ - 1`
- `0 ≤ k ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ 1:** lặp `k` lần, mỗi lần dịch cả mảng sang phải một ô. O(n·k), chậm khi `k` lớn.
- **Ngây thơ 2:** dùng mảng phụ, đặt `nums[i]` vào vị trí `(i + k) mod n`, rồi chép lại. O(n) thời gian nhưng O(n) bộ nhớ, trong khi đề khuyến khích O(1).
- **Bước đầu tiên luôn là `k = k mod n`:** quay `n` lần là quay về như cũ, nên `k` lớn hơn `n` chỉ có phần dư là có ý nghĩa.
- **Quan sát then chốt:** sau khi quay, mảng là **hai khối đổi chỗ cho nhau**: khối `k` phần tử cuối lên đầu, khối `n − k` phần tử đầu xuống cuối, và mỗi khối giữ nguyên thứ tự bên trong. Câu hỏi: thao tác tại chỗ nào đổi chỗ được hai khối?
- **Đảo ngược** cả mảng đưa hai khối về đúng vị trí, nhưng mỗi khối bị lật ngược bên trong. Đảo ngược riêng từng khối một lần nữa thì sửa lại thứ tự. Ba lần đảo, mỗi lần dùng hai con trỏ hoán đổi từ hai đầu, không cần mảng phụ.

### Kiến thức cần có trước

- Đảo ngược một đoạn mảng bằng hai con trỏ, như ở [344. Reverse String](#p0344) hay bước cuối của [31. Next Permutation](#p0031).
- Phép lấy dư để xử lý quay vòng.

### Ý tưởng và sơ đồ

Gọi khối đầu là `X` (dài `n − k`) và khối cuối là `Y` (dài `k`). Ta muốn biến `X Y` thành `Y X`. Ký hiệu `X'` là `X` bị đảo ngược:

```mermaid
flowchart LR
    A["X Y"] -- "đảo cả mảng" --> B["Y' X'"]
    B -- "đảo k phần tử đầu" --> C["Y X'"]
    C -- "đảo n - k phần tử còn lại" --> D(["Y X"])
```

Lần theo với `[1, 2, 3, 4, 5, 6, 7]`, `k = 3`:

```mermaid
flowchart TD
    S["[1, 2, 3, 4, 5, 6, 7]"] -- "đảo toàn bộ" --> T1["[7, 6, 5, 4, 3, 2, 1]"]
    T1 -- "đảo chỉ số 0..2" --> T2["[5, 6, 7, 4, 3, 2, 1]"]
    T2 -- "đảo chỉ số 3..6" --> T3(["[5, 6, 7, 1, 2, 3, 4]"])
```

Khi `k mod n = 0`, lần đảo thứ hai rỗng và lần thứ ba đảo lại toàn bộ, mảng trở về như cũ: đúng như mong đợi.

### Các bước giải

1. `k = k mod n`.
2. Đảo ngược toàn bộ mảng.
3. Đảo ngược đoạn `[0, k − 1]`.
4. Đảo ngược đoạn `[k, n − 1]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử bị hoán đổi tối đa hai lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẹo **ba lần đảo ngược** để đổi chỗ hai khối liền kề tại chỗ; dùng lại cho quay chuỗi và đảo thứ tự từ trong câu.
- Luôn chuẩn hóa `k` bằng phép lấy dư trước khi dùng, nếu không sẽ truy cập ngoài mảng.
- Còn một cách O(1) bộ nhớ khác: đi theo các **chu trình** `i → (i + k) mod n`; số chu trình là `gcd(n, k)`. Đúng nhưng dễ sai chi tiết hơn.
- Bài kiểu "sửa tại chỗ": hàm không trả về gì, kết quả nằm trong mảng đầu vào.

### Bài nâng cao gợi ý

- [61. Rotate List](06-danh-sach-lien-ket.md#p0061): quay danh sách liên kết; cùng ý `k mod n` nhưng thao tác trên con trỏ thay vì chỉ số.
- [151. Reverse Words in a String](#p0151): đảo thứ tự các từ; dùng đúng mẹo "đảo toàn bộ rồi đảo từng khối".
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048): quay ma trận 90 độ tại chỗ; ghép hai phép biến đổi đơn giản (chuyển vị và đảo hàng).
- [796. Rotate String](04-xu-ly-chuoi.md#p0796): kiểm tra một chuỗi có phải bản quay của chuỗi kia; mẹo ghép chuỗi với chính nó.

### Bài liên quan (cùng tag)

- [1577. Number of Ways Where Square of Number Is Equal to Product of Two Numbers](18-mang-cong-don-va-cay-fenwick.md#p1577) (Array, Math, Two Pointers)
- [2110. Number of Smooth Descent Periods of a Stock](01-mang-va-bang-bam.md#p2110) (Array, Math, Two Pointers)
- [3649. Number of Perfect Pairs](#p3649) (Array, Math, Two Pointers)
- [3752. Lexicographically Smallest Negated Permutation that Sums to Target](#p3752) (Array, Math, Two Pointers)
- [3867. Sum of GCD of Formed Pairs](05-toan-va-bit.md#p3867) (Array, Math, Two Pointers)
- [3896. Minimum Operations to Transform Array into Alternating Prime](#p3896) (Array, Math, Two Pointers)

---

## <a id="p0283"></a>283. Move Zeroes

**Độ khó:** Dễ · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/move-zeroes/) · [Lời giải 4 ngôn ngữ](../../easy/0283-move-zeroes/) · **[▶ Xem hoạt hình](../../easy/0283-move-zeroes/animation.html)**

### Bài toán hỏi gì

Sắp xếp lại mảng **ngay tại chỗ** sao cho mọi số 0 dồn về cuối, còn các số khác 0 giữ nguyên thứ tự tương đối ban đầu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `moveZeroes(nums: int[])`

```text
nums = [0, 1, 0, 3, 12]
→ nums = [1, 3, 12, 0, 0]

nums = [0]
→ nums = [0]

nums = [7]
→ nums = [7]
```

- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Các số khác 0 theo thứ tự ban đầu là `1, 3, 12`, chúng được dồn lên đầu mà không đổi thứ tự. Mảng có hai số 0, nên hai ô cuối là `0, 0`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-2³¹ ≤ nums[i] ≤ 2³¹ - 1`

### Cách nghĩ

- **Ngây thơ 1:** tạo mảng mới, chép các số khác 0 trước rồi điền 0 vào phần còn lại. Đúng nhưng tốn O(n) bộ nhớ, trái với yêu cầu làm tại chỗ.
- **Ngây thơ 2:** mỗi khi gặp số 0 thì "dịch" cả đoạn phía sau lên một ô. Tại chỗ nhưng có thể O(n²).
- **Đặt câu hỏi đúng:** *"Số khác 0 tiếp theo nên nằm ở ô nào?"* Câu trả lời luôn là ô ngay sau số khác 0 cuối cùng đã đặt. Vậy chỉ cần một con trỏ `write` nhớ vị trí đó, và một con trỏ `read` quét mảng.
- Đây là mẫu **hai con trỏ cùng chiều (nhanh/chậm)**, giống hệt [27. Remove Element](#p0027) và [26. Remove Duplicates from Sorted Array](#p0026): `read` đi trước tìm phần tử "cần giữ", `write` đi sau đánh dấu biên của vùng đã xử lý.
- **Đổi chỗ thay vì chép:** nếu chỉ chép `nums[write] = nums[read]` thì cuối cùng phải thêm một vòng điền 0. Đổi chỗ (`swap`) đẩy số 0 ra sau một cách tự nhiên, nên một lượt là xong. Tính ổn định được giữ vì các số khác 0 được đặt vào theo đúng thứ tự `read` gặp chúng.

### Kiến thức cần có trước

- Mảng, chỉ số và thao tác đổi chỗ hai phần tử.
- Hai con trỏ cùng chiều: [26. Remove Duplicates from Sorted Array](#p0026), [27. Remove Element](#p0027).

### Ý tưởng và sơ đồ

Bất biến trong suốt vòng lặp: `nums[0..write)` là các số khác 0 đã gặp (đúng thứ tự), `nums[write..read)` toàn là 0.

Theo dõi với `nums = [0, 1, 0, 3, 12]`:

```mermaid
flowchart TD
    S["[0, 1, 0, 3, 12]<br/>write = 0"] --> A["read = 0: gặp 0, bỏ qua"]
    A --> B["read = 1: gặp 1, đổi chỗ với ô 0<br/>[1, 0, 0, 3, 12], write = 1"]
    B --> C["read = 2: gặp 0, bỏ qua"]
    C --> D["read = 3: gặp 3, đổi chỗ với ô 1<br/>[1, 3, 0, 0, 12], write = 2"]
    D --> E["read = 4: gặp 12, đổi chỗ với ô 2<br/>[1, 3, 12, 0, 0], write = 3"]
    E --> R(["Kết quả [1, 3, 12, 0, 0]"])
```

### Các bước giải

1. Đặt `write = 0`.
2. Duyệt `read` từ trái sang phải; nếu `nums[read] != 0` thì đổi chỗ `nums[read]` với `nums[write]` và tăng `write`.
3. Hết vòng lặp, mảng đã đúng yêu cầu.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử được xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"lọc tại chỗ" bằng hai con trỏ cùng chiều**: con trỏ đọc tìm phần tử cần giữ, con trỏ ghi đặt nó vào chỗ. Mẫu này dùng cho xóa phần tử, xóa trùng lặp, phân loại ổn định.
- Phát biểu **bất biến** của từng vùng mảng giúp bạn tự tin rằng thuật toán đúng.
- Khi `read == write`, phép đổi chỗ là đổi với chính nó: vô hại. Có thể thêm điều kiện để bỏ qua nếu muốn giảm số lần ghi.
- Muốn giữ thứ tự thì đừng dùng hai con trỏ từ hai đầu (cách đó nhanh nhưng làm xáo trộn thứ tự).

### Bài nâng cao gợi ý

- [27. Remove Element](#p0027): xóa mọi phần tử bằng `val` tại chỗ, cùng khuôn đọc/ghi.
- [26. Remove Duplicates from Sorted Array](#p0026): xóa phần tử trùng trong mảng đã sắp xếp, con trỏ ghi so sánh với phần tử vừa ghi.
- [75. Sort Colors](#p0075): phân ba nhóm 0/1/2 bằng ba con trỏ (cờ Hà Lan).
- [905. Sort Array By Parity](#p0905): dồn số chẵn lên trước, không cần giữ thứ tự nên có thể dùng hai con trỏ hai đầu.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p0287"></a>287. Find the Duplicate Number

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Bit Manipulation, Pigeonhole Principle, Floyd's Cycle Finding Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-duplicate-number/) · [Lời giải 4 ngôn ngữ](../../medium/0287-find-the-duplicate-number/) · **[▶ Xem hoạt hình](../../medium/0287-find-the-duplicate-number/animation.html)**

### Bài toán hỏi gì

Mảng dài n + 1 chứa các giá trị từ 1 đến n, nên chắc chắn có ít nhất một giá trị lặp lại (có thể lặp nhiều lần). Tìm giá trị đó mà **không sửa mảng** và chỉ dùng **bộ nhớ phụ O(1)**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findDuplicate(nums: int[]) → int`

```text
nums = [1, 3, 4, 2, 2]
→ 2

nums = [3, 1, 3, 4, 2]
→ 3

nums = [3, 3, 3, 3, 3]
→ 3
```

### Giải thích ví dụ

Mảng có 5 phần tử nên `n = 4`, các giá trị thuộc `1..4`. Số `2` có mặt ở hai vị trí cuối, còn `1`, `3`, `4` chỉ xuất hiện một lần, nên số bị lặp là `2`.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `nums.length = n + 1`
- `1 ≤ nums[i] ≤ n`
- Mọi số nguyên trong `nums` chỉ xuất hiện một lần, trừ đúng một số xuất hiện từ hai lần trở lên

### Cách nghĩ

- **Các cách dễ đều phạm luật:** dùng tập băm (O(n) bộ nhớ), sắp xếp rồi so sánh hai phần tử kề nhau (sửa mảng), hay đánh dấu âm tại chỉ số `nums[i]` (cũng sửa mảng). Hai vòng lặp lồng nhau thì O(n²).
- **Nguyên lý chuồng bồ câu** cho biết có trùng lặp, nhưng không cho biết ở đâu. Ta cần một cấu trúc ẩn trong dữ liệu.
- **Câu hỏi mở khóa:** *"Nếu coi mỗi giá trị là một con trỏ thì sao?"* Xem `i → nums[i]` là cạnh từ nút `i` sang nút `nums[i]`. Mỗi nút có đúng một cạnh đi ra, nên đi từ nút 0 ta được một **danh sách liên kết ngầm**.
  - Không giá trị nào bằng 0, nên ta không bao giờ quay lại nút 0.
  - Chỉ có n + 1 nút, nên đường đi phải rơi vào **chu trình**.
  - Giá trị lặp `d` nghĩa là có hai chỉ số khác nhau cùng trỏ vào nút `d`: nút `d` có hai cạnh đi vào, một từ "đuôi" bên ngoài và một từ trong chu trình. Đó chính là **điểm vào chu trình**.
- Bài toán biến thành [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): tìm điểm bắt đầu chu trình trong danh sách liên kết, và thuật toán **Floyd (rùa và thỏ)** làm điều đó với O(1) bộ nhớ, chỉ đọc mảng.
- **Phương án dự phòng:** tìm nhị phân trên **miền giá trị**: với `mid`, đếm số phần tử `<= mid`; nếu số đếm vượt `mid` thì giá trị trùng nằm ở nửa dưới. O(n log n), cũng không sửa mảng. Đây là ý tưởng "tìm nhị phân trên đáp án" rất đáng nhớ.

### Kiến thức cần có trước

- Phát hiện chu trình bằng con trỏ nhanh/chậm: [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141), [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142).
- Nguyên lý chuồng bồ câu.
- (Cho phương án dự phòng) tìm nhị phân trên miền giá trị.

### Ý tưởng và sơ đồ

Với `nums = [1, 3, 4, 2, 2]`, đồ thị ngầm `i → nums[i]` là:

```mermaid
flowchart LR
    N0["0"] --> N1["1"] --> N3["3"] --> N2["2"] --> N4["4"] --> N2
```

Nút 2 có hai cạnh vào (từ 3 và từ 4), đó là điểm vào chu trình `2 → 4 → 2`, và cũng là giá trị lặp.

Hai pha của Floyd:

```mermaid
flowchart TD
    A["Pha 1: slow đi 1 bước, fast đi 2 bước<br/>bắt đầu từ nums[0]"] --> B{"slow == fast?"}
    B -- "Chưa" --> A
    B -- "Rồi: gặp nhau trong chu trình" --> C["Pha 2: đưa slow về nums[0]<br/>cả hai cùng đi 1 bước"]
    C --> D{"slow == fast?"}
    D -- "Chưa" --> C
    D -- "Rồi" --> R(["Điểm gặp = điểm vào chu trình<br/>= giá trị lặp"])
```

Vì sao pha 2 đúng: gọi `a` là khoảng cách từ điểm xuất phát tới điểm vào chu trình, `b` là khoảng cách từ điểm vào tới chỗ gặp, `c` là độ dài chu trình. Thỏ đi gấp đôi rùa nên `2(a + b) = a + b + k·c`, suy ra `a = k·c - b`. Tức là đi `a` bước từ chỗ gặp cũng dừng đúng ở điểm vào chu trình.

### Các bước giải

1. `slow = fast = nums[0]`; lặp `slow = nums[slow]`, `fast = nums[nums[fast]]` cho đến khi bằng nhau.
2. Gán `slow = nums[0]`; lặp `slow = nums[slow]`, `fast = nums[fast]` cho đến khi bằng nhau.
3. Trả về `slow`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi pha đi tuyến tính số bước.
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- Mảng có giá trị nằm trong miền chỉ số có thể đọc như **hàm `f(i) = nums[i]`**, tức một danh sách liên kết hoặc đồ thị ngầm.
- Floyd không chỉ dành cho danh sách liên kết thật: bất kỳ dãy lặp `x → f(x)` nào trên tập hữu hạn đều có chu trình (xem [202. Happy Number](05-toan-va-bit.md#p0202)).
- Pha 2 phải xuất phát từ **cùng điểm khởi đầu** đã dùng ở pha 1 (ở đây là `nums[0]`, tương đương bắt đầu từ nút 0 rồi đi một bước).
- "Tìm nhị phân trên đáp án" là phương án khi không thấy cấu trúc đồ thị: đếm số phần tử `<= mid` để quyết định nửa nào.

### Bài nâng cao gợi ý

- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): bản gốc tìm điểm vào chu trình trên danh sách liên kết thật.
- [41. First Missing Positive](01-mang-va-bang-bam.md#p0041): dùng chính mảng làm bảng băm theo chỉ số (nhưng được phép sửa mảng).
- [442. Find All Duplicates in an Array](01-mang-va-bang-bam.md#p0442): tìm mọi giá trị lặp bằng kỹ thuật đánh dấu âm tại chỗ.
- [268. Missing Number](01-mang-va-bang-bam.md#p0268): bài "anh em" tìm giá trị thiếu, giải bằng tổng hoặc XOR.

### Bài liên quan (cùng tag)

- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035) (Array, Binary Search, Bit Manipulation, Two Pointers)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Binary Search, Bit Manipulation, Two Pointers)
- [3766. Minimum Operations to Make Binary Palindrome](08-tim-kiem-nhi-phan.md#p3766) (Array, Binary Search, Bit Manipulation, Two Pointers)
- [3801. Minimum Cost to Merge Sorted Lists](10-quy-hoach-dong.md#p3801) (Array, Binary Search, Bit Manipulation, Two Pointers)
- [167. Two Sum II - Input Array Is Sorted](#p0167) (Array, Binary Search, Two Pointers)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Bit Manipulation)

---

## <a id="p0344"></a>344. Reverse String

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-string/) · [Lời giải 4 ngôn ngữ](../../easy/0344-reverse-string/) · **[▶ Xem hoạt hình](../../easy/0344-reverse-string/animation.html)**

### Bài toán hỏi gì

Đảo ngược một mảng ký tự **ngay tại chỗ**, chỉ dùng thêm O(1) bộ nhớ. Hàm không trả về gì.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseString(s: string[])`

```text
s = ["h", "e", "l", "l", "o"]
→ s = ["o", "l", "l", "e", "h"]

s = ["H", "a", "n", "n", "a", "h"]
→ s = ["h", "a", "n", "n", "a", "H"]

s = ["x"]
→ s = ["x"]
```

- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Ký tự đầu `"h"` đổi chỗ với ký tự cuối `"o"`, `"e"` đổi với `"l"` ở vị trí áp chót, còn `"l"` ở giữa đứng yên. Mảng `s` trở thành `["o", "l", "l", "e", "h"]`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s[i]` là một ký tự ASCII in được

### Cách nghĩ

- **Ngây thơ:** tạo mảng mới chép ngược rồi chép lại, tốn O(n) bộ nhớ, vi phạm yêu cầu.
- **Câu hỏi mở khóa:** *"Sau khi đảo, mỗi vị trí nhận ký tự từ đâu?"* Vị trí `i` nhận ký tự ở `n - 1 - i`, và ngược lại. Các vị trí kết thành **cặp đối xứng**, nên chỉ cần hoán đổi mỗi cặp một lần.
- Hai con trỏ, một ở đầu và một ở cuối, cùng tiến vào giữa; mỗi bước hoán đổi rồi dịch cả hai. Khi chúng gặp nhau (hoặc vượt qua nhau) thì xong. Với độ dài lẻ, ký tự giữa đứng yên.
- Đây là bài nhập môn của **hai con trỏ đi ngược chiều**, một khung xương xuất hiện trong kiểm tra palindrome, đảo từ, đảo đoạn con...

### Kiến thức cần có trước

- Mảng, chỉ số, hoán đổi hai phần tử.
- Khái niệm "tại chỗ" (in-place) và bộ nhớ O(1).

### Ý tưởng và sơ đồ

Với `["h", "e", "l", "l", "o"]`:

```mermaid
flowchart LR
    A["i = 0, j = 4<br/>đổi h và o<br/>o e l l h"] --> B["i = 1, j = 3<br/>đổi e và l<br/>o l l e h"]
    B --> C["i = 2, j = 2<br/>i không nhỏ hơn j: dừng"]
    C --> R(["o l l e h"])
```

Vòng lặp tổng quát:

```mermaid
flowchart TD
    S["i = 0, j = n - 1"] --> Q{"i < j ?"}
    Q -- "Có" --> W["Đổi s[i] và s[j]<br/>i++, j--"] --> Q
    Q -- "Không" --> D(["Xong"])
```

### Các bước giải

1. Đặt `i = 0`, `j = n - 1`.
2. Khi `i < j`: hoán đổi `s[i]` và `s[j]`, tăng `i`, giảm `j`.

### Độ phức tạp

- **Thời gian:** O(n), khoảng n/2 lần hoán đổi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **hai con trỏ đối đầu**: điều kiện dừng `i < j` tự xử lý cả độ dài chẵn, lẻ, mảng 0 hay 1 phần tử.
- "Đảo một đoạn `[l, r]`" là thao tác con dùng lại rất nhiều: xoay mảng ([189. Rotate Array](#p0189)), đảo từ trong câu ([151. Reverse Words in a String](#p0151)), hoán vị kế tiếp ([31. Next Permutation](#p0031)).
- Trong Python, `s.reverse()` hay `s[::-1]` làm được việc này, nhưng phỏng vấn thường muốn thấy vòng lặp hai con trỏ; và `s = s[::-1]` **không** sửa mảng gốc.

### Bài nâng cao gợi ý

- [345. Reverse Vowels of a String](#p0345): cùng hai con trỏ nhưng chỉ dừng ở nguyên âm.
- [541. Reverse String II](#p0541): đảo từng khối k ký tự, luyện chỉ số biên.
- [151. Reverse Words in a String](#p0151): đảo cả chuỗi rồi đảo từng từ.
- [125. Valid Palindrome](#p0125): hai con trỏ đối đầu để kiểm tra palindrome.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [345. Reverse Vowels of a String](#p0345) (String, Two Pointers)

---

## <a id="p0345"></a>345. Reverse Vowels of a String

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-vowels-of-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/0345-reverse-vowels-of-a-string/) · **[▶ Xem hoạt hình](../../easy/0345-reverse-vowels-of-a-string/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi, trả về chuỗi mới trong đó chỉ các **nguyên âm** (a, e, i, o, u, cả hoa lẫn thường) bị đảo thứ tự; mọi ký tự khác giữ nguyên vị trí.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseVowels(s: string) → string`

```text
s = "IceCreAm"
→ "AceCreIm"

s = "leetcode"
→ "leotcede"

s = "a"
→ "a"
```

### Giải thích ví dụ

Các nguyên âm của `"IceCreAm"` từ trái sang phải là `I`, `e`, `e`, `A`; đảo lại thành `A`, `e`, `e`, `I`. Đặt chúng vào đúng các vị trí nguyên âm cũ, các phụ âm đứng yên, được `"AceCreIm"`.

### Giới hạn

- `1 ≤ s.length ≤ 3·10⁵`
- `s` chỉ gồm các ký tự ASCII in được

### Cách nghĩ

- **Ngây thơ:** gom các nguyên âm vào một danh sách, đảo danh sách, rồi đi lại chuỗi và lần lượt thay nguyên âm. Hai lượt, thêm O(n) bộ nhớ, vẫn tốt nhưng chưa gọn.
- **Câu hỏi mở khóa:** *"Đảo thứ tự các nguyên âm nghĩa là gì?"* Nguyên âm thứ k tính từ trái đổi chỗ với nguyên âm thứ k tính từ phải. Đó chính là [344. Reverse String](#p0344), chỉ khác là các vị trí "không liên quan" phải được **bỏ qua**.
- Vậy dùng hai con trỏ đối đầu: con trỏ nào đang ở phụ âm (hoặc ký tự khác) thì tự tiến tiếp; khi cả hai cùng đứng ở nguyên âm thì hoán đổi rồi cùng tiến.
- Chuỗi là bất biến trong cả bốn ngôn ngữ, nên chuyển sang mảng ký tự trước rồi ghép lại ở cuối.

### Kiến thức cần có trước

- Hai con trỏ đối đầu: [344. Reverse String](#p0344).
- Tập hợp (set) để kiểm tra "có phải nguyên âm" trong O(1).

### Ý tưởng và sơ đồ

Mỗi bước chỉ có ba khả năng:

```mermaid
flowchart TD
    Q{"i < j ?"} -- "Không" --> D(["Ghép mảng thành chuỗi"])
    Q -- "Có" --> A{"chars[i] là nguyên âm?"}
    A -- "Không" --> I["i++"] --> Q
    A -- "Có" --> B{"chars[j] là nguyên âm?"}
    B -- "Không" --> J["j--"] --> Q
    B -- "Có" --> S["Đổi chars[i] và chars[j]<br/>i++, j--"] --> Q
```

Với `"leetcode"` (nguyên âm ở vị trí 1, 2, 5, 7):

```mermaid
flowchart LR
    A["i = 1 (e), j = 7 (e)<br/>đổi: không đổi gì"] --> B["i = 2 (e), j = 6 (d)<br/>j lùi về 5 (o)"]
    B --> C["đổi e và o<br/>leotcede"]
    C --> D["i = 3, j = 4: hết nguyên âm<br/>dừng"]
```

### Các bước giải

1. Chuyển chuỗi thành mảng ký tự, `i = 0`, `j = n - 1`.
2. Khi `i < j`: nếu `chars[i]` không là nguyên âm thì tăng `i`; ngược lại nếu `chars[j]` không là nguyên âm thì giảm `j`; ngược lại hoán đổi và dịch cả hai.
3. Ghép mảng thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi con trỏ đi qua mỗi vị trí nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho mảng ký tự (kết quả cũng cần chừng đó).

### Sau bài này bạn nên biết

- Mẫu **hai con trỏ có bộ lọc**: mỗi con trỏ tự bỏ qua phần tử không cần xét, chỉ hành động khi cả hai "hợp lệ".
- Đừng quên **chữ hoa**: `"aA"` phải thành `"Aa"`.
- Cẩn thận khi viết vòng `while` lồng trong (bỏ qua liên tục): phải giữ điều kiện `i < j` ở cả vòng trong, nếu không sẽ vượt biên với chuỗi không có nguyên âm.

### Bài nâng cao gợi ý

- [917. Reverse Only Letters](#p0917): y hệt, bộ lọc là "chữ cái".
- [125. Valid Palindrome](#p0125): hai con trỏ có bộ lọc để kiểm tra palindrome.
- [680. Valid Palindrome II](#p0680): hai con trỏ, được phép bỏ một ký tự.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p0392"></a>392. Is Subsequence

**Độ khó:** Dễ · **Tag:** Two Pointers, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/is-subsequence/) · [Lời giải 4 ngôn ngữ](../../easy/0392-is-subsequence/) · **[▶ Xem hoạt hình](../../easy/0392-is-subsequence/animation.html)**

### Bài toán hỏi gì

Cho hai chuỗi `s` và `t`. Hỏi có thể xóa bớt một số ký tự của `t` (giữ nguyên thứ tự phần còn lại) để thu được đúng `s` hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isSubsequence(s: string, t: string) → bool`

```text
s = "abc", t = "ahbgdc"
→ true

s = "axc", t = "ahbgdc"
→ false

s = "", t = "ahbgdc"
→ true
```

### Giải thích ví dụ

Trong `"ahbgdc"`, xóa các chữ `h`, `g`, `d` thì còn đúng `"abc"`. Ở ví dụ thứ hai, `t` không có chữ `x` nào nên không thể tạo ra `"axc"`.

### Giới hạn

- `0 ≤ s.length ≤ 100`
- `0 ≤ t.length ≤ 10⁴`
- `s` và `t` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** sinh mọi dãy con của `t` rồi so với `s`: 2^|t| khả năng, không thể.
- **Quy hoạch động:** đây là trường hợp đặc biệt của dãy con chung dài nhất (LCS): `s` là dãy con của `t` khi LCS bằng `|s|`. Đúng nhưng tốn O(|s|·|t|), quá nặng cho một câu hỏi có/không.
- **Câu hỏi mở khóa:** *"Khi ký tự cần tìm tiếp theo của `s` xuất hiện trong `t`, có bao giờ nên bỏ qua lần xuất hiện này để chờ lần sau không?"* Không bao giờ. Ghép với lần xuất hiện **sớm nhất** để lại phần đuôi của `t` dài nhất cho các ký tự còn lại của `s`. Mọi cách ghép muộn hơn đều có thể "dời sớm lại" mà không mất gì.
- Lập luận "chọn sớm nhất không bao giờ tệ hơn" là kiểu chứng minh **tham lam bằng trao đổi**. Nó dẫn thẳng tới lời giải **hai con trỏ**: một con trỏ trên `s`, một trên `t`, đều chỉ đi tới.

### Kiến thức cần có trước

- Khái niệm dãy con (subsequence), khác với chuỗi con liên tiếp (substring).
- Kỹ thuật hai con trỏ, như ở [26. Remove Duplicates from Sorted Array](#p0026).

### Ý tưởng và sơ đồ

Với `s = "abc"`, `t = "ahbgdc"`: con trỏ `i` trên `s` chỉ tiến khi khớp, con trỏ `j` trên `t` luôn tiến.

```mermaid
flowchart LR
    A["j=0 'a' = s[0]<br/>i → 1"] --> B["j=1 'h' ≠ 'b'"]
    B --> C["j=2 'b' = s[1]<br/>i → 2"]
    C --> D["j=3 'g', j=4 'd'<br/>≠ 'c'"]
    D --> E["j=5 'c' = s[2]<br/>i → 3"]
    E --> R(["i = |s| → true"])
```

Vòng lặp tổng quát:

```mermaid
flowchart TD
    S["i = 0"] --> L{"Còn ký tự t[j]<br/>và i < |s|?"}
    L -- "Có" --> Q{"s[i] == t[j]?"}
    Q -- "Có" --> I["i += 1"] --> J["j += 1"] --> L
    Q -- "Không" --> J
    L -- "Không" --> R(["Trả về i == |s|"])
```

### Các bước giải

1. Đặt `i = 0` trên `s`.
2. Duyệt từng ký tự của `t`; nếu `i < |s|` và ký tự đó bằng `s[i]` thì tăng `i`.
3. Trả về `i == |s|`.

### Độ phức tạp

- **Thời gian:** O(|t|), mỗi ký tự của `t` xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Tham lam ghép sớm nhất** là đúng cho kiểm tra dãy con; hãy tập chứng minh bằng lập luận trao đổi.
- Chuỗi rỗng luôn là dãy con của mọi chuỗi (kể cả chuỗi rỗng).
- **Câu hỏi mở rộng của đề:** nếu có rất nhiều chuỗi `s` cần kiểm tra trên cùng một `t`, hãy tiền xử lý `t`: với mỗi chữ cái lưu danh sách vị trí đã sắp xếp, rồi với mỗi ký tự của `s` **tìm nhị phân** vị trí đầu tiên lớn hơn vị trí vừa dùng. Mỗi truy vấn còn O(|s| log |t|).
- Khi đề hỏi "đếm số cách" hoặc "dài nhất" thay vì "có/không", tham lam không còn đủ và phải dùng quy hoạch động.

### Bài nâng cao gợi ý

- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): chính là câu hỏi mở rộng, nhiều chuỗi `s` trên một `t`.
- [524. Longest Word in Dictionary through Deleting](#p0524): dùng hàm kiểm tra dãy con này cho cả một từ điển.
- [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143): phiên bản tối ưu hóa, cần bảng quy hoạch động hai chiều.
- [115. Distinct Subsequences](10-quy-hoach-dong.md#p0115): đếm số cách `s` xuất hiện như dãy con của `t`, quy hoạch động thay cho tham lam.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String, Two Pointers)
- [466. Count The Repetitions](#p0466) (Dynamic Programming, String, Two Pointers)
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647) (Dynamic Programming, String, Two Pointers)
- [838. Push Dominoes](04-xu-ly-chuoi.md#p0838) (Dynamic Programming, String, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Dynamic Programming, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Dynamic Programming, String, Two Pointers)

---

## <a id="p0443"></a>443. String Compression

**Độ khó:** Trung bình · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/string-compression/) · [Lời giải 4 ngôn ngữ](../../medium/0443-string-compression/) · **[▶ Xem hoạt hình](../../medium/0443-string-compression/animation.html)**

### Bài toán hỏi gì

Nén một mảng ký tự **tại chỗ**: mỗi dãy ký tự giống nhau liên tiếp được thay bằng ký tự đó, kèm theo độ dài dãy (viết thành các chữ số) nếu độ dài lớn hơn 1. Trả về độ dài mới; phần nén phải nằm ở đầu mảng và chỉ dùng bộ nhớ phụ hằng số.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `compress(chars: string[]) → int`

```text
chars = ["a", "a", "b", "b", "c", "c", "c"]
→ 6, chars bắt đầu bằng ["a", "2", "b", "2", "c", "3"]

chars = ["a"]
→ 1, chars bắt đầu bằng ["a"]

chars = ["a", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b"]
→ 4, chars bắt đầu bằng ["a", "b", "1", "2"]
```

- Hàm sửa mảng tại chỗ và trả về `k`; chỉ `k` phần tử đầu được xét.

### Giải thích ví dụ

Hai chữ `a` thành `a2`, hai chữ `b` thành `b2`, ba chữ `c` thành `c3`, tổng cộng 6 ký tự. Ở ví dụ thứ ba, chữ `a` đứng một mình nên không ghi số, còn 12 chữ `b` thành `b`, `1`, `2`, tổng cộng 4 ký tự.

### Giới hạn

- `1 ≤ chars.length ≤ 2000`
- `chars[i]` là chữ cái tiếng Anh viết thường, chữ cái tiếng Anh viết hoa, chữ số hoặc ký hiệu

### Cách nghĩ

- **Cách dễ:** dựng một chuỗi kết quả mới rồi chép ngược vào mảng. Đúng, nhưng tốn O(n) bộ nhớ phụ, vi phạm yêu cầu.
- **Câu hỏi then chốt:** ghi đè lên chính mảng đang đọc có an toàn không? Ta cần chắc rằng **vị trí ghi không bao giờ vượt vị trí đọc**, nếu không sẽ phá những ký tự chưa đọc.
- **Lập luận:** một dãy dài `L` nén thành 1 ký tự (nếu `L = 1`) hoặc `1 + số chữ số của L` ký tự (nếu `L ≥ 2`). Với `L ≥ 2` thì `1 + số chữ số của L ≤ L` (ví dụ `L = 2` → 2 ký tự, `L = 10` → 3 ký tự). Vậy bản nén của mỗi dãy **không dài hơn** dãy đó, và con trỏ ghi luôn đi sau hoặc trùng con trỏ đọc.
- Từ đó dùng **hai con trỏ**: `read` quét hết một dãy, `write` ghi bản nén của dãy ấy ở đầu mảng.

### Kiến thức cần có trước

- Mẫu hai con trỏ đọc/ghi tại chỗ, như [26. Remove Duplicates from Sorted Array](#p0026) và [27. Remove Element](#p0027).
- Duyệt theo dãy ký tự giống nhau, như [38. Count and Say](04-xu-ly-chuoi.md#p0038).

### Ý tưởng và sơ đồ

Với `["a","a","b","b","c","c","c"]`:

```mermaid
flowchart LR
    A["dãy 'aa'<br/>read: 0 → 2<br/>ghi 'a','2' tại 0..1"] --> B["dãy 'bb'<br/>read: 2 → 4<br/>ghi 'b','2' tại 2..3"]
    B --> C["dãy 'ccc'<br/>read: 4 → 7<br/>ghi 'c','3' tại 4..5"]
    C --> R(["trả về 6"])
```

Một dãy dài 12 như `"abbbbbbbbbbbb"` cho thấy số đếm có thể có nhiều chữ số: kết quả là `a`, `b`, `1`, `2`.

```mermaid
flowchart TD
    S["read = write = 0"] --> Q{"read nhỏ hơn n?"}
    Q -- "Không" --> R(["trả về write"])
    Q -- "Có" --> A["ch = chars[read], start = read<br/>tiến read tới hết dãy"]
    A --> W["chars[write] = ch, write += 1"]
    W --> C{"read − start lớn hơn 1?"}
    C -- "Có" --> D["ghi từng chữ số của độ dài"]
    C -- "Không" --> Q
    D --> Q
```

### Các bước giải

1. `read = write = 0`.
2. Khi `read < n`: ghi nhớ `ch = chars[read]`, `start = read`, tiến `read` qua hết dãy ký tự `ch`.
3. Ghi `ch` tại `write`, tăng `write`.
4. Nếu `read − start > 1`, ghi lần lượt từng chữ số của độ dài dãy.
5. Trả về `write`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đọc một lần và ghi tối đa một lần.
- **Bộ nhớ:** O(1) phụ (chuỗi chữ số của độ dài có tối đa vài ký tự).

### Sau bài này bạn nên biết

- Muốn ghi đè tại chỗ, hãy **chứng minh con trỏ ghi không vượt con trỏ đọc**; đó là điều kiện để thuật toán đúng.
- Run-length encoding (RLE) là ý tưởng nén cơ bản, xuất hiện ở nhiều bài chuỗi.
- Bẫy: dãy dài 1 không ghi số `1`; dãy dài ≥ 10 cần ghi **nhiều** ký tự số, không phải một.

### Bài nâng cao gợi ý

- [38. Count and Say](04-xu-ly-chuoi.md#p0038): sinh chuỗi bằng chính phép đếm dãy (run-length).
- [394. Decode String](07-ngan-xep.md#p0394): chiều ngược lại, giải nén với số lặp và ngoặc lồng nhau.
- [1531. String Compression II](04-xu-ly-chuoi.md#p1531): được xóa tối đa k ký tự để bản nén ngắn nhất, cần quy hoạch động.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p0455"></a>455. Assign Cookies

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Greedy, Sorting, Quicksort · [Đề bài trên LeetCode](https://leetcode.com/problems/assign-cookies/) · [Lời giải 4 ngôn ngữ](../../easy/0455-assign-cookies/) · **[▶ Xem hoạt hình](../../easy/0455-assign-cookies/animation.html)**

### Bài toán hỏi gì

Mỗi đứa trẻ chỉ vui khi nhận một chiếc bánh có kích thước ít nhất bằng "độ thèm" của nó; mỗi đứa nhận tối đa một bánh và mỗi bánh chỉ cho một đứa. Tìm số trẻ vui nhiều nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findContentChildren(g: int[], s: int[]) → int`

```text
g = [1, 2, 3], s = [1, 1]
→ 1

g = [1, 2], s = [1, 2, 3]
→ 2

g = [1, 2, 3], s = []
→ 0
```

### Giải thích ví dụ

Hai chiếc bánh đều có kích thước 1, chỉ đủ cho đứa trẻ có độ thèm `1`. Hai đứa còn lại cần bánh cỡ ít nhất 2 và 3 nên không vui, kết quả là `1`. Ở ví dụ thứ hai, bánh cỡ `1` và `2` vừa đủ cho cả hai đứa.

### Giới hạn

- `1 ≤ g.length ≤ 3·10⁴`
- `0 ≤ s.length ≤ 3·10⁴`
- `1 ≤ g[i], s[j] ≤ 2³¹ - 1`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách ghép bánh với trẻ là bùng nổ tổ hợp. Đây là bài ghép cặp có cấu trúc rất đơn giản (chỉ một chiều "đủ lớn"), nên nên nghĩ tới tham lam.
- **Câu hỏi then chốt:** cho một đứa trẻ chiếc bánh **to hơn cần thiết** có hại gì? Có: phần thừa có thể là thứ một đứa thèm hơn đang cần. Vậy nên ghép **nhỏ với nhỏ**: đứa ít thèm nhất nên nhận chiếc bánh nhỏ nhất đủ cho nó.
- Sắp xếp cả hai danh sách rồi duyệt bánh từ nhỏ tới lớn, giữ con trỏ tới đứa ít thèm nhất chưa được phục vụ:
  - bánh đủ lớn cho đứa đó: cho nó, chuyển sang đứa kế tiếp;
  - bánh không đủ: nó cũng không đủ cho **bất kỳ** đứa nào còn lại (chúng đều thèm ít nhất bằng), nên bỏ bánh đó.
- **Vì sao đúng (lập luận đổi chỗ):** lấy một cách chia tối ưu bất kỳ. Nếu đứa ít thèm nhất được vui nhưng không nhận chiếc bánh nhỏ nhất đủ cho nó, ta đổi bánh của nó với chiếc nhỏ nhất đó; không ai mất niềm vui. Lặp lại, cách chia tối ưu biến thành đúng cách tham lam.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Hai con trỏ trên hai mảng đã sắp xếp ([88. Merge Sorted Array](#p0088)).
- Ý niệm về thuật toán tham lam và chứng minh bằng đổi chỗ.

### Ý tưởng và sơ đồ

Ví dụ `g = [1, 2]` (độ thèm), `s = [1, 2, 3]` (kích thước bánh), đã sắp xếp:

```mermaid
flowchart TD
    A["bánh 1, trẻ thèm 1: đủ<br/>child = 1"] --> B["bánh 2, trẻ thèm 2: đủ<br/>child = 2"]
    B --> C["bánh 3: hết trẻ để cho"]
    C --> R(["Kết quả: 2"])
```

Quyết định với mỗi chiếc bánh:

```mermaid
flowchart LR
    S["Bánh kế tiếp (nhỏ → lớn)"] --> Q{"Còn trẻ và<br/>size ≥ g[child]?"}
    Q -- "Có" --> Y["Cho bánh, child += 1"]
    Q -- "Không" --> N["Bỏ bánh: quá nhỏ cho mọi trẻ còn lại"]
```

### Các bước giải

1. Sắp xếp `g` và `s` tăng dần.
2. `child = 0`. Với mỗi kích thước bánh theo thứ tự tăng: nếu `child < len(g)` và `size >= g[child]` thì tăng `child`.
3. Trả về `child`, số trẻ đã vui.

### Độ phức tạp

- **Thời gian:** O(n log n + m log m) cho việc sắp xếp; lượt ghép O(n + m).
- **Bộ nhớ:** O(log n + log m) cho sắp xếp tại chỗ.

### Sau bài này bạn nên biết

- Mẫu **"sắp xếp cả hai phía rồi ghép tham lam bằng hai con trỏ"** cho bài ghép cặp một chiều.
- Cách chứng minh tham lam bằng **đổi chỗ** (exchange argument): biến dần một lời giải tối ưu thành lời giải tham lam mà không làm tệ đi.
- Bỏ phần tử "vô dụng" (bánh quá nhỏ) ngay khi chắc chắn nó không giúp được ai.
- Có thể duyệt ngược (bánh lớn nhất cho đứa thèm nhất có thể) và vẫn đúng; chọn một chiều nhất quán.

### Bài nâng cao gợi ý

- [881. Boats to Save People](#p0881): ghép người thành cặp trên thuyền, sắp xếp rồi hai con trỏ từ hai đầu.
- [2410. Maximum Matching of Players With Trainers](11-tham-lam.md#p2410): gần như cùng bài với tên khác, luyện lại đúng mẫu.
- [135. Candy](11-tham-lam.md#p0135): bài chia kẹo tham lam khó hơn, cần hai lượt quét theo hai chiều.
- [452. Minimum Number of Arrows to Burst Balloons](11-tham-lam.md#p0452): một bài tham lam khác sau khi sắp xếp, chứng minh bằng "đẩy lựa chọn về biên".

### Bài liên quan (cùng tag)

- [75. Sort Colors](#p0075) (Array, Quicksort, Sorting, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Greedy, Sorting, Two Pointers)
- [870. Advantage Shuffle](11-tham-lam.md#p0870) (Array, Greedy, Sorting, Two Pointers)
- [881. Boats to Save People](#p0881) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p0457"></a>457. Circular Array Loop

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Two Pointers, Floyd's Cycle Finding Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/circular-array-loop/) · [Lời giải 4 ngôn ngữ](../../medium/0457-circular-array-loop/) · **[▶ Xem hoạt hình](../../medium/0457-circular-array-loop/animation.html)**

### Bài toán hỏi gì

Mỗi ô của một mảng vòng chứa một bước nhảy khác 0: dương là nhảy tới, âm là nhảy lùi, đi quá hai đầu thì vòng lại. Kiểm tra xem có tồn tại một **chu trình dài hơn một ô** mà mọi bước nhảy trong đó cùng một chiều hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `circularArrayLoop(nums: int[]) → bool`

```text
nums = [2, -1, 1, 2, 2]
→ true

nums = [-1, -2, -3, -4, -5, 6]
→ false

nums = [1, -1, 5, 1, 4]
→ true
```

### Giải thích ví dụ

Từ ô 0 nhảy tới 2 ô đến ô 2, từ ô 2 nhảy tới 1 ô đến ô 3, từ ô 3 nhảy tới 2 ô thì vòng về ô 0. Chu trình `0 → 2 → 3 → 0` có 3 ô và mọi bước đều dương, nên kết quả là `true`.

### Giới hạn

- `1 ≤ nums.length ≤ 5000`
- `-1000 ≤ nums[i] ≤ 1000`
- `nums[i] ≠ 0`

### Cách nghĩ

- **Nhận dạng cấu trúc:** mỗi ô có **đúng một** ô kế tiếp. Đó là một đồ thị hàm, giống danh sách liên kết: xuất phát từ đâu cũng sẽ rơi vào một chu trình. Câu hỏi "có chu trình không" trên danh sách liên kết có lời giải O(1) bộ nhớ quen thuộc: **thỏ và rùa** của Floyd ([141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141)).
- **Hai luật riêng của bài:**
  - **cùng chiều:** ngay khi bước đi sẽ dẫm lên ô có dấu khác với ô xuất phát, đường này không thể dẫn vào chu trình hợp lệ, dừng lại;
  - **dài hơn 1:** nếu điểm gặp nhau nhảy về chính nó, đó là vòng tự thân, không tính.
- **Ngây thơ:** chạy Floyd từ mọi ô, mỗi lần O(n), tổng O(n²). Câu hỏi then chốt: *thất bại từ một ô có cho ta biết gì về các ô khác không?* Có: mọi ô trên đoạn đường cùng chiều xuất phát từ ô đó đều dẫn tới **cùng một ngõ cụt**. Đánh dấu chúng bằng 0 ("tường"), các lần sau gặp 0 là dừng, và bỏ qua ô xuất phát đã là 0. Mỗi ô bị xóa tối đa một lần, nên tổng chi phí là O(n).
- **Bẫy chia lấy dư:** chỉ số kế tiếp là `(i + nums[i]) mod n`; trong JS/TS/C# phép `%` có thể ra số âm, phải cộng thêm `n` rồi lấy dư lần nữa.

### Kiến thức cần có trước

- Phát hiện chu trình bằng hai con trỏ nhanh chậm ([141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141), [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142)).
- Đồ thị hàm: mỗi nút có một cạnh ra.
- Phép chia lấy dư với số âm trong từng ngôn ngữ.

### Ý tưởng và sơ đồ

Ví dụ `[2, -1, 1, 2, 2]` (n = 5): từ ô 0 đi `0 → 2 → 3 → 0`, mọi bước đều dương, độ dài 3, hợp lệ.

```mermaid
flowchart LR
    N0["ô 0: +2"] --> N2["ô 2: +1"]
    N2 --> N3["ô 3: +2"]
    N3 --> N0
    N1["ô 1: -1"] --> N0
    N4["ô 4: +2"] --> N1
```

Xử lý một ô xuất phát:

```mermaid
flowchart TD
    S["start khác 0, ghi nhớ chiều"] --> L{"fast và ô sau fast<br/>khác 0 và cùng chiều?"}
    L -- "Có" --> M{"slow == fast?"}
    M -- "Không" --> STEP["slow đi 1 bước, fast đi 2 bước"] --> L
    M -- "Có" --> SELF{"Ô gặp nhau nhảy về chính nó?"}
    SELF -- "Không" --> OK(["true"])
    SELF -- "Có" --> CLR
    L -- "Không" --> CLR["Xóa về 0 các ô cùng chiều<br/>trên đường từ start"]
    CLR --> NX(["Sang start kế tiếp"])
```

### Các bước giải

1. Với mỗi `start` mà `nums[start] != 0`, ghi nhớ chiều của nó.
2. `slow = start`, `fast = next(start)`; khi `fast` và `next(fast)` đều khác 0 và cùng chiều: nếu `slow == fast` thì trả về true trừ khi đó là vòng tự thân (khi ấy dừng); ngược lại cho `slow` đi một bước, `fast` đi hai bước.
3. Nếu không tìm thấy, đi lại từ `start` theo các ô khác 0 cùng chiều và gán chúng bằng 0 (tính ô kế tiếp **trước** khi xóa).
4. Hết mọi ô xuất phát mà không thành công thì trả về false.

### Độ phức tạp

- **Thời gian:** O(n), vì mỗi ô bị xóa tối đa một lần và mỗi lượt đi chỉ đi qua các ô sắp bị xóa hoặc một chu trình tìm thấy.
- **Bộ nhớ:** O(1), dùng chính mảng đầu vào để đánh dấu.

### Sau bài này bạn nên biết

- Nhận ra **đồ thị hàm** ẩn trong mảng ("mỗi ô chỉ tới một ô") là chìa khóa để mang Floyd vào.
- **Ghi nhớ thất bại** (memoization bằng cách đánh dấu) biến O(n²) thành O(n): cái gì đã chứng minh là ngõ cụt thì không đi lại.
- Kiểm tra ràng buộc phụ (cùng chiều, độ dài > 1) **trong lúc đi**, đừng đợi tới khi gặp nhau.
- Chú ý `%` với số âm khác nhau giữa các ngôn ngữ (Python luôn không âm, C/Java/JS/C# giữ dấu số bị chia).

### Bài nâng cao gợi ý

- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): không chỉ phát hiện mà còn tìm điểm vào chu trình.
- [287. Find the Duplicate Number](#p0287): coi mảng là đồ thị hàm và dùng Floyd để tìm số trùng.
- [202. Happy Number](05-toan-va-bit.md#p0202): chu trình trong một dãy số sinh bởi hàm, lại là thỏ và rùa.
- [2360. Longest Cycle in a Graph](14-do-thi-bfs-dfs.md#p2360): đồ thị mỗi nút có tối đa một cạnh ra, tìm chu trình dài nhất bằng đánh dấu thời điểm thăm.

### Bài liên quan (cùng tag)

- [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141) (Floyd's Cycle Finding Algorithm, Hash Table, Two Pointers)
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142) (Floyd's Cycle Finding Algorithm, Hash Table, Two Pointers)
- [202. Happy Number](05-toan-va-bit.md#p0202) (Floyd's Cycle Finding Algorithm, Hash Table, Two Pointers)
- [287. Find the Duplicate Number](#p0287) (Array, Floyd's Cycle Finding Algorithm, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Hash Table, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Hash Table, Two Pointers)

---

## <a id="p0466"></a>466. Count The Repetitions

**Độ khó:** Khó · **Tag:** Two Pointers, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-repetitions/) · [Lời giải 4 ngôn ngữ](../../hard/0466-count-the-repetitions/) · **[▶ Xem hoạt hình](../../hard/0466-count-the-repetitions/animation.html)**

### Bài toán hỏi gì

Chuỗi `str1` là `s1` viết lặp `n1` lần, `str2` là `s2` viết lặp `n2` lần. Tìm số `m` lớn nhất sao cho `str2` lặp `m` lần là một **dãy con** của `str1` (thu được bằng cách xóa bớt ký tự của `str1`).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getMaxRepetitions(s1: string, n1: int, s2: string, n2: int) → int`

```text
s1 = "acb", n1 = 4, s2 = "ab", n2 = 2
→ 2

s1 = "acb", n1 = 1, s2 = "acb", n2 = 1
→ 1

s1 = "aaa", n1 = 3, s2 = "aa", n2 = 1
→ 4
```

### Giải thích ví dụ

`str1` là `"acbacbacbacb"`, `str2` là `"abab"`. Bỏ hết chữ `c` trong `str1` được `"abababab"`, đúng bằng `str2` viết 2 lần. `str1` chỉ có 4 chữ `a` mà mỗi `str2` cần 2 chữ, nên không thể đạt 3 lần.

### Giới hạn

- `1 ≤ s1.length, s2.length ≤ 100`
- `s1` và `s2` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ n1, n2 ≤ 10⁶`

### Cách nghĩ

- **Bước 1: bỏ bớt một lớp.** `str2` lặp `m` lần chính là `s2` lặp `m · n2` lần. Vậy chỉ cần đếm xem trong `str1` chứa được bao nhiêu bản `s2` liên tiếp (dưới dạng dãy con), rồi chia nguyên cho `n2`.
- **Bước 2: tham lam là tối ưu.** Để kiểm tra dãy con, đi dọc `str1` và tiến con trỏ trong `s2` mỗi khi ký tự khớp. Khớp sớm nhất có thể không bao giờ làm hại, giống bài [392. Is Subsequence](#p0392).
- **Vấn đề:** `str1` dài tới 100 × 10⁶ = 10⁸ ký tự; mô phỏng từng ký tự là quá chậm.
- **Câu hỏi mở khóa:** *sau mỗi bản `s1`, trạng thái của quá trình tham lam gồm những gì?* Chỉ có **vị trí `index` trong `s2`** (cộng với số bản `s2` đã khớp, là thứ ta cộng dồn). `index` chỉ nhận `len(s2)` giá trị, nên theo nguyên lý chuồng bồ câu, sau tối đa `len(s2) + 1` bản `s1` sẽ có một giá trị lặp lại.
- Khi `index` lặp lại, mọi thứ sau đó **lặp lại y hệt**: cứ mỗi `p` bản `s1` thì khớp thêm `q` bản `s2`. Ta nhảy qua càng nhiều chu kỳ càng tốt bằng phép chia, rồi mô phỏng nốt phần dư ngắn.
- Đây là mẫu **phát hiện chu trình trên một trạng thái hữu hạn**, giống như tìm chu kỳ của một dãy lặp.

### Kiến thức cần có trước

- Kiểm tra dãy con bằng hai con trỏ ([392. Is Subsequence](#p0392)).
- Bảng băm để ghi nhớ trạng thái đã gặp.
- Ý tưởng phát hiện chu trình, ví dụ [202. Happy Number](05-toan-va-bit.md#p0202) hay [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142).

### Ý tưởng và sơ đồ

Với `s1 = "acb"`, `n1 = 4`, `s2 = "ab"`, `n2 = 2`. Theo dõi trạng thái sau mỗi bản `s1`:

```mermaid
flowchart LR
    A["Sau bản 1<br/>index = 0, đã khớp 1"] --> B["Sau bản 2<br/>index = 0, đã khớp 2"]
    B --> C{"index = 0 đã gặp<br/>sau bản 1"}
    C --> D["Chu kỳ: 1 bản s1<br/>cho 1 bản s2"]
    D --> E["Nhảy 2 chu kỳ:<br/>dùng 4 bản, khớp 4"]
    E --> F(["4 / n2 = 2"])
```

Bức tranh tổng quát: một đoạn đầu, rồi một chu kỳ lặp đi lặp lại, rồi một phần dư.

```mermaid
flowchart TD
    S["Mô phỏng từng bản s1,<br/>ghi index → (số bản s1 đã dùng, số bản s2 đã khớp)"] --> Q{"index đã có trong bảng?"}
    Q -- "Chưa" --> SAVE["Lưu trạng thái"] --> S
    Q -- "Rồi" --> P["Độ dài chu kỳ p = used − usedTrước<br/>lợi ích q = count − countTrước"]
    P --> J["cycles = (n1 − used) / p<br/>used += cycles · p, count += cycles · q"]
    J --> R["Mô phỏng nốt phần dư (< p bản)"]
    R --> OUT(["Trả về count / n2"])
```

### Các bước giải

1. `index = 0`, `count = 0`, `used = 0`, bảng `seen` rỗng.
2. Khi `used < n1`: đi qua một bản `s1`, mỗi ký tự khớp `s2[index]` thì tăng `index`; nếu `index` chạm cuối `s2` thì về 0 và tăng `count`. Tăng `used`.
3. Nếu `index` đã có trong `seen` với `(usedTrước, countTrước)`: tính `p`, `q`, số chu kỳ còn chứa được, cộng dồn, rồi xóa `seen` để phần dư chạy bình thường.
4. Nếu chưa có, lưu `seen[index] = (used, count)`.
5. Trả về `count / n2` (chia nguyên).

### Độ phức tạp

- **Thời gian:** O(len(s1) · len(s2)): trước khi nhảy mô phỏng tối đa `len(s2) + 1` bản, sau khi nhảy ít hơn một chu kỳ.
- **Bộ nhớ:** O(len(s2)) cho bảng trạng thái.

### Sau bài này bạn nên biết

- Khi một quá trình lặp rất nhiều lần nhưng **trạng thái giữa các lần chỉ có ít giá trị**, chắc chắn sẽ có chu trình: ghi nhớ trạng thái và nhảy qua các chu kỳ.
- Tách bài toán nhiều lớp (`n2`) ra khỏi phần lõi giúp lời giải gọn hơn: đếm bản `s2` rồi chia sau.
- Cẩn thận khi `s2` có ký tự không xuất hiện trong `s1`: `count` giữ nguyên 0 và chu trình vẫn được phát hiện đúng.
- Số bản `s2` khớp được có thể tới 10⁸, vẫn vừa kiểu `int`, nhưng trong C# dùng `long` cho an toàn khi nhân.

### Bài nâng cao gợi ý

- [392. Is Subsequence](#p0392): nền tảng kiểm tra dãy con bằng tham lam.
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): kiểm tra nhiều chuỗi là dãy con cùng lúc, cần tổ chức con trỏ khéo léo.
- [957. Prison Cells After N Days](05-toan-va-bit.md#p0957): cùng mẫu "trạng thái hữu hạn → có chu kỳ → nhảy qua bằng phép chia dư".
- [202. Happy Number](05-toan-va-bit.md#p0202): phát hiện chu trình trong một dãy lặp đơn giản.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String, Two Pointers)
- [392. Is Subsequence](#p0392) (Dynamic Programming, String, Two Pointers)
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647) (Dynamic Programming, String, Two Pointers)
- [838. Push Dominoes](04-xu-ly-chuoi.md#p0838) (Dynamic Programming, String, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Dynamic Programming, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Dynamic Programming, String, Two Pointers)

---

## <a id="p0475"></a>475. Heaters

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/heaters/) · [Lời giải 4 ngôn ngữ](../../medium/0475-heaters/) · **[▶ Xem hoạt hình](../../medium/0475-heaters/animation.html)**

### Bài toán hỏi gì

Nhà và lò sưởi nằm ở các vị trí nguyên trên một đường thẳng. Mọi lò sưởi dùng chung một bán kính sưởi. Tìm bán kính nhỏ nhất để nhà nào cũng nằm trong tầm của ít nhất một lò sưởi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findRadius(houses: int[], heaters: int[]) → int`

```text
houses = [1, 2, 3], heaters = [2]
→ 1

houses = [1, 2, 3, 4], heaters = [1, 4]
→ 1

houses = [1, 5], heaters = [2]
→ 3
```

### Giải thích ví dụ

Lò sưởi ở vị trí `2`, hai nhà ở `1` và `3` đều cách nó 1 đơn vị, nên bán kính `1` là đủ và không thể nhỏ hơn. Ở ví dụ thứ ba, nhà ở vị trí `5` cách lò duy nhất ở `2` là 3 đơn vị, nên cần bán kính `3`.

### Giới hạn

- `1 ≤ houses.length, heaters.length ≤ 3·10⁴`
- `1 ≤ houses[i], heaters[i] ≤ 10⁹`

### Cách nghĩ

- **Đổi góc nhìn:** một ngôi nhà ấm khi và chỉ khi **lò sưởi gần nó nhất** nằm trong bán kính. Vậy bán kính nhỏ nhất cần thiết chính là `max` (trên mọi nhà) của `khoảng cách tới lò sưởi gần nhất`. Bài toán "tối ưu" biến thành bài toán "tính một giá trị".
- **Ngây thơ:** với mỗi nhà, xét mọi lò sưởi: O(n · m), tới 9 · 10⁸ phép so sánh khi n, m = 3 · 10⁴.
- **Câu hỏi mở khóa:** *làm sao tìm lò sưởi gần nhất nhanh?* Sau khi sắp xếp lò sưởi, lò gần nhất của một nhà là một trong hai lò kẹp nhà đó, tìm được bằng **tìm kiếm nhị phân**: O(n log m).
- **Tốt hơn nữa:** nếu sắp xếp **cả nhà**, thì lò gần nhất của nhà sau không bao giờ nằm bên trái lò gần nhất của nhà trước. Một con trỏ vào mảng lò sưởi **chỉ tiến, không lùi**: đó là kỹ thuật hai con trỏ, quét O(n + m).
- Điều kiện tiến con trỏ: chừng nào lò kế tiếp gần nhà hiện tại **không kém** lò hiện tại (`<=`), thì tiến. Dấu `<=` quan trọng khi có lò trùng vị trí, để con trỏ không bị kẹt ở bản sao phía trước.

### Kiến thức cần có trước

- Sắp xếp và tìm kiếm nhị phân, ví dụ [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035) (vị trí chèn).
- Kỹ thuật hai con trỏ trên hai mảng đã sắp xếp, như khi trộn ở [88. Merge Sorted Array](#p0088).

### Ý tưởng và sơ đồ

Con trỏ `h` chỉ tiến:

```mermaid
flowchart TD
    H["Xét nhà x (theo thứ tự tăng)"] --> Q{"Còn lò h + 1 và<br/>|lò[h+1] − x| ≤ |lò[h] − x|?"}
    Q -- "Có" --> A["h += 1"] --> Q
    Q -- "Không" --> R["radius = max(radius, |lò[h] − x|)"]
    R --> N["Sang nhà tiếp theo"] --> H
```

Ví dụ `houses = [1, 2, 3, 5, 15]`, `heaters = [2, 30]`:

```mermaid
flowchart LR
    A["Nhà 1: lò 2<br/>khoảng cách 1"] --> B["Nhà 2: lò 2<br/>0"]
    B --> C["Nhà 3: lò 2<br/>1"]
    C --> D["Nhà 5: lò 2<br/>3"]
    D --> E["Nhà 15: lò 2 (13)<br/>vẫn gần hơn lò 30 (15)"]
    E --> R(["Bán kính = 13"])
```

### Các bước giải

1. Sắp xếp `houses` và `heaters`.
2. `h = 0`, `radius = 0`.
3. Với mỗi nhà `x`: tiến `h` khi lò kế tiếp gần không kém; rồi `radius = max(radius, |heaters[h] − x|)`.
4. Trả về `radius`.

### Độ phức tạp

- **Thời gian:** O(n log n + m log m) để sắp xếp; phần quét chỉ O(n + m).
- **Bộ nhớ:** O(n + m) cho các bản sao đã sắp xếp (O(1) thêm nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Mẫu **"giá trị nhỏ nhất đủ cho mọi phần tử = max của yêu cầu từng phần tử"**: khi các phần tử độc lập, tối ưu toàn cục chỉ là lấy max.
- **Tính đơn điệu** sau khi sắp xếp cho phép thay tìm kiếm nhị phân bằng một con trỏ chỉ tiến.
- Một hướng khác là **tìm kiếm nhị phân trên đáp án** (thử bán kính r, kiểm tra phủ hết không), cũng đúng nhưng ở đây thừa.
- Chú ý dấu `<=` khi có phần tử trùng, và khoảng cách tới 10⁹ vẫn vừa kiểu `int`.

### Bài nâng cao gợi ý

- [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035): tìm vị trí chèn bằng nhị phân, chính là bước tìm hai lò kẹp một nhà.
- [658. Find K Closest Elements](#p0658): tìm các phần tử gần một giá trị nhất trong mảng đã sắp xếp.
- [1552. Magnetic Force Between Two Balls](08-tim-kiem-nhi-phan.md#p1552): tối ưu khoảng cách trên trục số bằng tìm kiếm nhị phân trên đáp án.
- [875. Koko Eating Bananas](08-tim-kiem-nhi-phan.md#p0875): luyện mẫu tìm kiếm nhị phân trên đáp án với hàm kiểm tra đơn điệu.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Sorting, Two Pointers)
- [658. Find K Closest Elements](#p0658) (Array, Binary Search, Sorting, Two Pointers)
- [719. Find K-th Smallest Pair Distance](#p0719) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p0481"></a>481. Magical String

**Độ khó:** Trung bình · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/magical-string/) · [Lời giải 4 ngôn ngữ](../../medium/0481-magical-string/) · **[▶ Xem hoạt hình](../../medium/0481-magical-string/animation.html)**

### Bài toán hỏi gì

Có một chuỗi vô hạn duy nhất gồm các chữ số 1 và 2 tự mô tả chính nó: nếu ghi lại độ dài của các nhóm chữ số giống nhau liên tiếp, ta lại được đúng chuỗi đó. Chuỗi bắt đầu `1 2 2 1 1 2 1 2 2 1 2 2 ...`. Đếm số chữ số 1 trong `n` chữ số đầu tiên.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `magicalString(n: int) → int`

```text
n = 6
→ 3

n = 1
→ 1

n = 2
→ 1
```

### Giải thích ví dụ

Sáu chữ số đầu của chuỗi là `1 2 2 1 1 2`, trong đó chữ số 1 đứng ở các vị trí thứ 1, 4 và 5, nên đếm được `3`.

### Giới hạn

- `1 ≤ n ≤ 10⁵`

### Cách nghĩ

- **Hiểu tính tự mô tả:** chia chuỗi thành nhóm: `1 | 22 | 11 | 2 | 1 | 22 | 1 | 22 | ...`. Độ dài các nhóm: `1, 2, 2, 1, 1, 2, 1, 2, ...`, chính là chuỗi ban đầu.
- **Câu hỏi mở khóa:** *nếu biết phần đầu của chuỗi, làm sao viết tiếp?* Chữ số thứ `i` của chuỗi cho biết **độ dài nhóm thứ `i`**. Còn chữ số trong nhóm thì **luân phiên** 1, 2, 1, 2... Vậy ta vừa **đọc** chuỗi vừa **viết** chuỗi: một con trỏ đọc độ dài nhóm tiếp theo, đầu ghi nối thêm nhóm đó.
- **Vì sao không bao giờ đọc phải chỗ chưa viết?** Mỗi nhóm dài ít nhất 1, nên đầu ghi luôn đi nhanh hơn (hoặc bằng) con trỏ đọc. Đây là mẫu **hai con trỏ chậm/nhanh trên cùng một mảng**.
- Khởi đầu bằng `1 2 2` và con trỏ đọc ở vị trí 2 (ba chữ số đầu là trường hợp tự tham chiếu, cần gieo sẵn).
- Nhóm cuối có thể vượt quá `n` một chữ số, nên chỉ đếm trong `n` chữ số đầu.

### Kiến thức cần có trước

- Mảng động và thao tác nối thêm phần tử.
- Kỹ thuật hai con trỏ; dãy sinh theo luật như [38. Count and Say](04-xu-ly-chuoi.md#p0038) (Count and Say).

### Ý tưởng và sơ đồ

Một vòng sinh:

```mermaid
flowchart TD
    S["s = [1, 2, 2], read = 2"] --> Q{"len(s) < n?"}
    Q -- "Có" --> N["next = 3 − chữ số cuối<br/>(luân phiên 1 và 2)"]
    N --> A["Nối s[read] chữ số next"]
    A --> R["read += 1"] --> Q
    Q -- "Không" --> C(["Đếm số 1 trong n chữ số đầu"])
```

Diễn biến vài bước đầu:

```mermaid
flowchart LR
    A["read = 2, s[2] = 2<br/>nối '11'<br/>s = 12211"] --> B["read = 3, s[3] = 1<br/>nối '2'<br/>s = 122112"]
    B --> C["read = 4, s[4] = 1<br/>nối '1'<br/>s = 1221121"]
    C --> D["read = 5, s[5] = 2<br/>nối '22'<br/>s = 122112122"]
```

Với `n = 6`, sáu chữ số đầu `122112` có ba chữ số 1.

### Các bước giải

1. `s = [1, 2, 2]`, `read = 2`.
2. Khi `len(s) < n`: `next = 3 − s[cuối]`; nối `s[read]` bản `next`; tăng `read`.
3. Đếm số chữ số 1 trong `n` phần tử đầu và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chữ số được viết một lần và đọc tối đa một lần.
- **Bộ nhớ:** O(n) cho phần chuỗi đã sinh.

### Sau bài này bạn nên biết

- **Dãy tự tham chiếu** thường sinh được bằng cách đọc phần đã có để viết phần tiếp theo; chỉ cần chứng minh con trỏ đọc không vượt đầu ghi.
- Mẹo `3 − x` để luân phiên giữa 1 và 2 (tổng quát: `a + b − x` luân phiên giữa `a` và `b`).
- Có thể đếm số 1 ngay khi nối để khỏi duyệt lại, nhưng phải cẩn thận với chữ số vượt quá `n`.

### Bài nâng cao gợi ý

- [38. Count and Say](04-xu-ly-chuoi.md#p0038): Count and Say, một dãy khác được sinh bằng cách mô tả độ dài các nhóm.
- [443. String Compression](#p0443): nén nhóm ký tự liên tiếp tại chỗ bằng hai con trỏ đọc/ghi.
- [264. Ugly Number II](10-quy-hoach-dong.md#p0264): sinh dãy từ chính các phần tử đã sinh, với nhiều con trỏ đọc.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p0522"></a>522. Longest Uncommon Subsequence II

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Two Pointers, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-uncommon-subsequence-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0522-longest-uncommon-subsequence-ii/) · **[▶ Xem hoạt hình](../../medium/0522-longest-uncommon-subsequence-ii/animation.html)**

### Bài toán hỏi gì

Cho một danh sách chuỗi. Tìm độ dài của chuỗi dài nhất là dãy con của **đúng một** chuỗi trong danh sách (không là dãy con của bất kỳ chuỗi nào khác). Nếu không có, trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findLUSlength(strs: string[]) → int`

```text
strs = ["aba", "cdc", "eae"]
→ 3

strs = ["aaa", "aaa", "aa"]
→ -1

strs = ["aabbcc", "aabbcc", "cb"]
→ 2
```

### Giải thích ví dụ

Ở ví dụ thứ ba, `"aabbcc"` xuất hiện hai lần nên mọi dãy con của nó đều thuộc về ít nhất hai chuỗi. Riêng `"cb"` không là dãy con của `"aabbcc"`, vì ở đó mọi chữ `b` đứng trước chữ `c`. Vậy đáp án là độ dài 2.

### Giới hạn

- `2 ≤ strs.length ≤ 50`
- `1 ≤ strs[i].length ≤ 10`
- `strs[i]` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Vét cạn:** liệt kê mọi dãy con của mọi chuỗi rồi đếm xem mỗi dãy con thuộc bao nhiêu chuỗi. Số dãy con là hàm mũ, không ổn.
- **Mượn ý từ bài [521. Longest Uncommon Subsequence I](04-xu-ly-chuoi.md#p0521):** ứng viên tốt nhất có lẽ là cả một chuỗi. Nhưng cần chứng minh cẩn thận hơn:
  - Giả sử `x` là dãy con của `s` và `x` không nằm trong chuỗi nào khác.
  - Khi đó `s` cũng không nằm trong chuỗi nào khác: nếu `s` là dãy con của `t` thì `x` (nằm trong `s`) cũng nằm trong `t`, mâu thuẫn.
  - Và `s` dài ít nhất bằng `x`. Vậy luôn có thể thay `x` bằng chính `s` mà không thiệt.
- Câu hỏi mở khóa: *"Chuỗi `s` có là dãy con của chuỗi nào khác trong danh sách không?"* Đây là phép kiểm tra **hai con trỏ** quen thuộc, O(độ dài).
- **Chuỗi trùng nhau:** nếu `s` xuất hiện hai lần, mỗi bản là dãy con của bản kia, nên `s` bị loại. Vì vậy phải so với các **vị trí khác** `j != i`, không phải "các giá trị khác".
- Danh sách nhỏ (tối đa vài chục chuỗi, mỗi chuỗi ngắn), nên kiểm tra mọi cặp là đủ. Có thể sắp xếp theo độ dài giảm dần để dừng sớm, nhưng không bắt buộc; ở đây chỉ cần bỏ qua chuỗi không thể vượt đáp án hiện tại.

### Kiến thức cần có trước

- Kiểm tra dãy con bằng hai con trỏ: [392. Is Subsequence](#p0392).
- Lập luận ở bài [521. Longest Uncommon Subsequence I](04-xu-ly-chuoi.md#p0521).

### Ý tưởng và sơ đồ

Phép kiểm tra hai con trỏ `isSubseq("abc", "aXbYc")`:

```mermaid
flowchart LR
    S["i ở 'a' của chuỗi nhỏ"] --> A["gặp 'a': khớp, i sang 'b'"]
    A --> B["gặp 'X': bỏ qua"]
    B --> C["gặp 'b': khớp, i sang 'c'"]
    C --> D["gặp 'Y': bỏ qua"]
    D --> E["gặp 'c': khớp, i = 3"]
    E --> R(["i == độ dài: là dãy con"])
```

Quy trình chọn đáp án:

```mermaid
flowchart TD
    A["Lấy chuỗi s ở vị trí i"] --> P{"len(s) > best?"}
    P -- "Không" --> NX["Sang chuỗi tiếp theo"]
    P -- "Có" --> Q{"s là dãy con của strs[j]<br/>với j != i nào đó?"}
    Q -- "Có" --> NX
    Q -- "Không" --> U["best = len(s)"] --> NX
    NX --> A
```

Ví dụ `["aabbcc", "aabbcc", "cb"]`: hai chuỗi `"aabbcc"` loại nhau; `"cb"` không là dãy con của `"aabbcc"` (chữ `b` không đứng sau chữ `c`), nên đáp án là 2.

### Các bước giải

1. `best = -1`.
2. Với mỗi chuỗi `s` ở vị trí `i` mà `len(s) > best`:
3. Kiểm tra bằng hai con trỏ xem `s` có là dãy con của chuỗi `strs[j]` nào với `j != i` không.
4. Nếu không, gán `best = len(s)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n² · L), với n chuỗi, mỗi chuỗi dài tối đa L.
- **Bộ nhớ:** O(1) ngoài dữ liệu vào.

### Sau bài này bạn nên biết

- Lập luận **"thay thế bằng phần tử bao trùm"**: nếu một phần nhỏ thỏa điều kiện thì phần lớn chứa nó cũng thỏa, nên chỉ cần xét các phần lớn.
- Với dữ liệu nhỏ, kiểm tra mọi cặp là hoàn toàn chấp nhận được; hãy đọc giới hạn trước khi tối ưu.
- Cẩn thận với **chuỗi trùng**: so sánh theo vị trí, không theo giá trị.

### Bài nâng cao gợi ý

- [524. Longest Word in Dictionary through Deleting](#p0524): cùng phép kiểm tra dãy con, chọn từ tốt nhất theo hai tiêu chí.
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): kiểm tra rất nhiều từ với một chuỗi, cần tăng tốc bằng nhóm theo ký tự chờ.
- [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143): dãy con chung dài nhất, DP hai chiều.

### Bài liên quan (cùng tag)

- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, Hash Table, Sorting, String, Two Pointers)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting, String)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Hash Table, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Hash Table, Sorting, Two Pointers)
- [524. Longest Word in Dictionary through Deleting](#p0524) (Array, Sorting, String, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Hash Table, Sorting, Two Pointers)

---

## <a id="p0524"></a>524. Longest Word in Dictionary through Deleting

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/) · [Lời giải 4 ngôn ngữ](../../medium/0524-longest-word-in-dictionary-through-deleting/) · **[▶ Xem hoạt hình](../../medium/0524-longest-word-in-dictionary-through-deleting/animation.html)**

### Bài toán hỏi gì

Cho chuỗi `s` và một danh sách từ. Tìm từ **dài nhất** có thể tạo ra bằng cách xóa bớt một số ký tự của `s`; nếu nhiều từ cùng dài thì chọn từ nhỏ nhất theo thứ tự từ điển; nếu không có từ nào thì trả về chuỗi rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findLongestWord(s: string, dictionary: string[]) → string`

```text
s = "abpcplea", dictionary = ["ale", "apple", "monkey", "plea"]
→ "apple"

s = "abpcplea", dictionary = ["a", "b", "c"]
→ "a"

s = "abc", dictionary = ["d", "xyz"]
→ ""
```

### Giải thích ví dụ

Từ `"abpcplea"`, bỏ `b`, `c` và chữ `a` cuối thì còn `"apple"`, dài 5. `"ale"` và `"plea"` cũng tạo được nhưng ngắn hơn, còn `"monkey"` thì không vì `s` không có chữ `m`.

### Giới hạn

- `1 ≤ s.length ≤ 1000`
- `1 ≤ dictionary.length ≤ 1000`
- `1 ≤ dictionary[i].length ≤ 1000`
- `s` và `dictionary[i]` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- "Tạo ra bằng cách xóa bớt ký tự của `s`" chính là "**là dãy con của `s`**". Kiểm tra điều đó cho một từ mất O(|s|) bằng **hai con trỏ**: đi dọc `s`, mỗi khi gặp ký tự cần tiếp theo của từ thì tiến con trỏ của từ.
- **Cách 1:** sắp xếp danh sách theo (độ dài giảm, từ điển tăng) rồi trả về từ đầu tiên là dãy con. Rõ ràng, nhưng tốn O(d log d · L) cho việc sắp xếp.
- **Cách 2 (dùng ở đây):** duyệt một lượt, giữ "từ tốt nhất hiện tại". Câu hỏi mở khóa: *"Từ này có thể thắng từ tốt nhất hiện tại không?"* Chỉ khi nó **dài hơn**, hoặc **cùng độ dài và nhỏ hơn** theo từ điển. Nếu không thể thắng, bỏ qua luôn, khỏi kiểm tra dãy con.
- Thứ tự kiểm tra như vậy (so sánh rẻ trước, kiểm tra dãy con đắt sau) giúp bỏ được nhiều phép kiểm tra.
- Vì sao **tham lam** trong phép kiểm tra dãy con là đúng: khớp ký tự của từ với lần xuất hiện **sớm nhất** trong `s` không bao giờ làm mất cơ hội cho các ký tự sau.

### Kiến thức cần có trước

- Kiểm tra dãy con bằng hai con trỏ: [392. Is Subsequence](#p0392).
- So sánh chuỗi theo thứ tự từ điển (trong C# dùng `string.CompareOrdinal` để so theo mã ký tự).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    A["Lấy từ w"] --> Q{"w dài hơn best, hoặc<br/>cùng độ dài và nhỏ hơn?"}
    Q -- "Không" --> NX["Bỏ qua, sang từ tiếp"]
    Q -- "Có" --> S{"w là dãy con của s?"}
    S -- "Không" --> NX
    S -- "Có" --> U["best = w"] --> NX
    NX --> A
```

Với `s = "abpcplea"` và danh sách `["ale", "apple", "monkey", "plea"]`:

```mermaid
flowchart LR
    W1["'ale': dài hơn ''<br/>là dãy con → best = 'ale'"] --> W2["'apple': dài hơn<br/>a-p-p-l-e khớp → best = 'apple'"]
    W2 --> W3["'monkey': dài hơn<br/>không có 'm' → bỏ"]
    W3 --> W4["'plea': ngắn hơn → bỏ qua ngay"]
    W4 --> R(["Đáp án 'apple'"])
```

### Các bước giải

1. `best = ""`.
2. Với mỗi từ `w`: nếu `w` dài hơn `best`, hoặc cùng độ dài và nhỏ hơn theo từ điển, thì kiểm tra `w` có là dãy con của `s`.
3. Nếu có, gán `best = w`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(d · (|s| + L)) với d từ, mỗi từ dài tối đa L.
- **Bộ nhớ:** O(1) ngoài đáp án.

### Sau bài này bạn nên biết

- Dịch đề sang ngôn ngữ quen thuộc: "xóa ký tự" là **dãy con**.
- Với tiêu chí chọn nhiều tầng (dài nhất, rồi nhỏ nhất), giữ một "ứng viên tốt nhất" và viết **một hàm so sánh** rõ ràng thay vì sắp xếp toàn bộ.
- Đặt phép kiểm tra rẻ trước phép kiểm tra đắt.
- Cẩn thận với so sánh chuỗi phụ thuộc ngôn ngữ (culture) trong C#: dùng so sánh theo mã ký tự.

### Bài nâng cao gợi ý

- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): nhiều từ cùng kiểm tra trên một chuỗi, cần cách nhanh hơn từng từ một.
- [720. Longest Word in Dictionary](16-cay-tien-to-trie.md#p0720): cũng chọn từ dài nhất rồi nhỏ nhất, nhưng điều kiện xây dựng từng chữ một (dùng Trie hoặc tập hợp).
- [522. Longest Uncommon Subsequence II](#p0522): cùng công cụ kiểm tra dãy con, áp dụng giữa các chuỗi trong danh sách.

### Bài liên quan (cùng tag)

- [522. Longest Uncommon Subsequence II](#p0522) (Array, Sorting, String, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, Sorting, String, Two Pointers)
- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting, String)

---

## <a id="p0541"></a>541. Reverse String II

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-string-ii/) · [Lời giải 4 ngôn ngữ](../../easy/0541-reverse-string-ii/) · **[▶ Xem hoạt hình](../../easy/0541-reverse-string-ii/animation.html)**

### Bài toán hỏi gì

Chia chuỗi thành các khối liên tiếp dài `2k` ký tự. Trong mỗi khối, đảo ngược `k` ký tự đầu và giữ nguyên phần còn lại. Khối cuối nếu ngắn hơn `k` thì đảo hết; nếu dài từ `k` đến dưới `2k` thì chỉ đảo `k` ký tự đầu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseStr(s: string, k: int) → string`

```text
s = "abcdefg", k = 2
→ "bacdfeg"

s = "abcd", k = 2
→ "bacd"

s = "a", k = 1
→ "a"
```

### Giải thích ví dụ

Với `k = 2`, mỗi khối dài 4. Khối đầu `"abcd"` đảo hai ký tự đầu thành `"bacd"`. Khối cuối `"efg"` có 3 ký tự, cũng chỉ đảo hai ký tự đầu thành `"feg"`. Nối lại được `"bacdfeg"`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁴`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ k ≤ 10⁴`

### Cách nghĩ

- Đề nghe có vẻ nhiều trường hợp (khối đủ, khối cuối ngắn hơn `k`, khối cuối giữa `k` và `2k`). Câu hỏi nên đặt: *có phải đây thực chất là một quy tắc duy nhất?*
- Đúng vậy: trong mọi trường hợp, ta đảo đoạn từ `start` đến `min(start + k, n) - 1`. Khi còn đủ ký tự, đó là `k` ký tự đầu; khi không đủ, `min` tự cắt về cuối chuỗi. **Kẹp biên bằng `min`** xóa hết các nhánh đặc biệt.
- Việc đảo một đoạn là bài [344. Reverse String](#p0344): hai con trỏ ở hai đầu, đổi chỗ rồi tiến vào giữa.
- Chuỗi trong cả bốn ngôn ngữ là bất biến, nên làm việc trên mảng ký tự rồi ghép lại ở cuối.

### Kiến thức cần có trước

- Đảo một đoạn mảng bằng hai con trỏ ([344. Reverse String](#p0344)).
- Vòng lặp có bước nhảy (`start += 2k`).
- Chuỗi bất biến và chuyển đổi chuỗi ↔ mảng ký tự.

### Ý tưởng và sơ đồ

Với `s = "abcdefg"`, `k = 2`, các khối bắt đầu tại 0, 4 (bước `2k = 4`):

```mermaid
flowchart LR
    B1["Khối 1: 'abcd'<br/>đảo 'ab' → 'ba'<br/>giữ 'cd'"] --> B2["Khối 2: 'efg'<br/>đảo 'ef' → 'fe'<br/>giữ 'g'"]
    B2 --> R(["'bacdfeg'"])
```

Một quy tắc cho mọi khối:

```mermaid
flowchart TD
    S["start = 0, 2k, 4k, ..."] --> J["i = start<br/>j = min(start + k, n) - 1"]
    J --> Q{"i < j?"}
    Q -- "Có" --> W["Đổi chỗ chars[i], chars[j]<br/>i++, j--"] --> Q
    Q -- "Không" --> N["Sang khối tiếp theo"] --> S
```

### Các bước giải

1. Chuyển chuỗi thành mảng ký tự.
2. Với `start = 0, 2k, 4k, ...` khi `start < n`: đặt `i = start`, `j = min(start + k, n) - 1`, đổi chỗ và tiến vào trong khi `i < j`.
3. Ghép mảng lại thành chuỗi.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự bị đổi chỗ nhiều nhất một lần.
- **Bộ nhớ:** O(n) cho mảng ký tự.

### Sau bài này bạn nên biết

- Khi đề liệt kê nhiều trường hợp biên, thử xem `min`/`max` có gộp chúng thành **một công thức** không.
- Mẫu "duyệt theo khối với bước nhảy cố định" xuất hiện trong nhiều bài xử lý chuỗi và mảng.
- Đảo đoạn bằng hai con trỏ là viên gạch cơ bản, tái sử dụng ở rất nhiều bài.

### Bài nâng cao gợi ý

- [557. Reverse Words in a String III](#p0557): đảo từng từ, ranh giới khối là dấu cách thay vì độ dài cố định.
- [151. Reverse Words in a String](#p0151): đảo thứ tự các từ, kết hợp đảo toàn chuỗi rồi đảo từng từ.
- [25. Reverse Nodes in k-Group](06-danh-sach-lien-ket.md#p0025): cùng ý tưởng đảo theo khối `k`, nhưng trên danh sách liên kết.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p0557"></a>557. Reverse Words in a String III

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-words-in-a-string-iii/) · [Lời giải 4 ngôn ngữ](../../easy/0557-reverse-words-in-a-string-iii/) · **[▶ Xem hoạt hình](../../easy/0557-reverse-words-in-a-string-iii/animation.html)**

### Bài toán hỏi gì

Cho một câu gồm các từ cách nhau đúng một dấu cách. Đảo ngược thứ tự chữ cái **bên trong mỗi từ**, nhưng giữ nguyên thứ tự các từ và các dấu cách.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseWords(s: string) → string`

```text
s = "Let's take LeetCode contest"
→ "s'teL ekat edoCteeL tsetnoc"

s = "Mr Ding"
→ "rM gniD"

s = "a"
→ "a"
```

### Giải thích ví dụ

Từng từ được viết ngược ngay tại chỗ: `Let's` thành `s'teL`, `take` thành `ekat`, `LeetCode` thành `edoCteeL`, `contest` thành `tsetnoc`. Bốn từ vẫn đứng theo thứ tự cũ, dấu nháy đơn cũng được đảo như một ký tự của từ.

### Giới hạn

- `1 ≤ s.length ≤ 5·10⁴`
- `s` gồm các ký tự ASCII in được
- `s` không có dấu cách ở đầu hoặc cuối
- Có ít nhất một từ trong `s`
- Các từ trong `s` cách nhau đúng một dấu cách

### Cách nghĩ

- **Cách nhanh trong Python:** tách theo dấu cách, đảo từng từ, nối lại. Một dòng là xong, nhưng nó che mất kỹ thuật bên dưới.
- **Câu hỏi then chốt:** mỗi từ là một **đoạn độc lập** giữa hai dấu cách. Đảo một đoạn tại chỗ là việc quen thuộc của **hai con trỏ** đi từ hai đầu vào giữa ([344. Reverse String](#p0344)).
- Vậy bài toán chỉ còn: tìm ranh giới các đoạn trong một lượt duyệt, và mỗi khi gặp dấu cách (hoặc hết chuỗi) thì đảo đoạn vừa kết thúc.
- Chuỗi trong cả bốn ngôn ngữ đều bất biến, nên ta chép sang mảng ký tự, đảo trên mảng rồi ghép lại.

### Kiến thức cần có trước

- Đảo mảng bằng hai con trỏ ([344. Reverse String](#p0344)).
- Chuỗi bất biến và mảng ký tự.

### Ý tưởng và sơ đồ

Với `"Mr Ding"`:

```mermaid
flowchart LR
    A["start = 0<br/>M r _ D i n g"] --> B["i = 2 gặp dấu cách<br/>đảo đoạn [0..1]: r M"]
    B --> C["start = 3"]
    C --> D["i = 7 hết chuỗi<br/>đảo đoạn [3..6]: g n i D"]
    D --> R(["'rM gniD'"])
```

Điều kiện `i == độ dài` đóng vai trò "dấu cách ảo" ở cuối chuỗi, nhờ vậy từ cuối cùng không cần xử lý riêng.

### Các bước giải

1. Chép chuỗi sang mảng ký tự `chars`, đặt `start = 0`.
2. Cho `i` chạy từ 0 đến hết độ dài (tính cả vị trí ngay sau ký tự cuối).
3. Khi `i` là dấu cách hoặc bằng độ dài: đảo đoạn `chars[start..i-1]` bằng hai con trỏ, rồi đặt `start = i + 1`.
4. Ghép mảng thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được đọc và đổi chỗ không quá hằng số lần.
- **Bộ nhớ:** O(n) cho mảng ký tự (cần thiết vì chuỗi bất biến).

### Sau bài này bạn nên biết

- Mẫu **chia đoạn theo dấu phân cách** rồi xử lý từng đoạn; dùng "phân cách ảo" ở cuối để tránh lặp code.
- Đảo một đoạn tại chỗ bằng hai con trỏ là viên gạch cho nhiều bài: xoay mảng, đảo từ trong câu.
- Mẹo kinh điển: đảo **cả câu** rồi đảo **từng từ** sẽ đảo thứ tự các từ mà giữ nguyên chữ trong từ.

### Bài nâng cao gợi ý

- [151. Reverse Words in a String](#p0151): đảo thứ tự các từ, có thêm dấu cách thừa cần xử lý.
- [541. Reverse String II](#p0541): đảo từng khối k ký tự, cùng mẫu "đảo từng đoạn".
- [189. Rotate Array](#p0189): dùng mẹo đảo ba lần để xoay mảng tại chỗ.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p0581"></a>581. Shortest Unsorted Continuous Subarray

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Stack, Greedy, Sorting, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-unsorted-continuous-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/0581-shortest-unsorted-continuous-subarray/) · **[▶ Xem hoạt hình](../../medium/0581-shortest-unsorted-continuous-subarray/animation.html)**

### Bài toán hỏi gì

Tìm độ dài của **đoạn con liên tiếp ngắn nhất** sao cho chỉ cần sắp xếp riêng đoạn đó là cả mảng thành không giảm. Nếu mảng đã sắp xếp thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findUnsortedSubarray(nums: int[]) → int`

```text
nums = [2, 6, 4, 8, 10, 9, 15]
→ 5

nums = [1, 2, 3, 4]
→ 0

nums = [1]
→ 0
```

### Giải thích ví dụ

Chỉ cần sắp xếp đoạn `[6, 4, 8, 10, 9]` thành `[4, 6, 8, 9, 10]` là cả mảng thành `[2, 4, 6, 8, 9, 10, 15]`. Đoạn phải bắt đầu từ `6` vì nó đứng trước `4`, và kéo đến `9` vì nó đứng sau `10`, nên độ dài ngắn nhất là `5`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-10⁵ ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Cách dễ nghĩ:** sắp xếp một bản sao, so với mảng gốc; vị trí khác nhau đầu tiên và cuối cùng là hai mép của đoạn. Đúng, nhưng mất O(n log n) và O(n) bộ nhớ.
- **Câu hỏi mở khóa:** một phần tử *chắc chắn* phải nằm trong đoạn cần sắp xếp khi nào? Khi nó **đứng sai chỗ** so với phần còn lại:
  - có một số **lớn hơn nó ở bên trái** (nó phải dịch sang trái), hoặc
  - có một số **nhỏ hơn nó ở bên phải** (nó phải dịch sang phải).
- Phần tử ở bên phải nhất thỏa điều kiện thứ nhất là **mép phải**; phần tử ở bên trái nhất thỏa điều kiện thứ hai là **mép trái**. Mọi thứ nằm giữa đều phải sắp xếp lại vì đoạn cần liên tiếp.
- "Có số lớn hơn ở bên trái" chỉ cần so với **max của tiền tố**; "có số nhỏ hơn ở bên phải" chỉ cần so với **min của hậu tố**. Hai lượt quét, O(1) bộ nhớ.
- Tại sao các phần tử ngoài hai mép thì không phải động tới? Bên phải mép phải, mỗi phần tử đều ≥ mọi thứ đứng trước nó, nên đã ở đúng chỗ; tương tự cho bên trái mép trái.

### Kiến thức cần có trước

- Duy trì giá trị lớn nhất/nhỏ nhất chạy (running max/min) khi duyệt mảng.
- Ý nghĩa của mảng "không giảm" (cho phép bằng nhau).

### Ý tưởng và sơ đồ

Với `nums = [2, 6, 4, 8, 10, 9, 15]`:

```mermaid
flowchart LR
    subgraph T["Quét trái sang phải với runMax"]
        A1["2: max=2"] --> A2["6: max=6"] --> A3["4 nhỏ hơn 6<br/>hi = 2"] --> A4["8: max=8"] --> A5["10: max=10"] --> A6["9 nhỏ hơn 10<br/>hi = 5"] --> A7["15: max=15"]
    end
```

```mermaid
flowchart RL
    subgraph P["Quét phải sang trái với runMin"]
        B7["15: min=15"] --> B6["9: min=9"] --> B5["10 lớn hơn 9<br/>lo = 4"] --> B4["8: min=8"] --> B3["4: min=4"] --> B2["6 lớn hơn 4<br/>lo = 1"] --> B1["2: min=2"]
    end
```

Đoạn cần sắp xếp là chỉ số 1..5, độ dài `5 - 1 + 1 = 5`.

### Các bước giải

1. Quét từ trái sang phải với `runMax`: nếu `nums[i] < runMax` thì `hi = i`, ngược lại cập nhật `runMax`.
2. Nếu `hi` vẫn là -1 thì mảng đã sắp xếp, trả về 0.
3. Quét từ phải sang trái với `runMin`: nếu `nums[i] > runMin` thì `lo = i`, ngược lại cập nhật `runMin`.
4. Trả về `hi - lo + 1`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Câu hỏi "phần tử này có đứng đúng chỗ không" thường trả lời được bằng **max tiền tố / min hậu tố**, không cần sắp xếp.
- Dùng so sánh **nghiêm ngặt** (`<` và `>`) để các giá trị bằng nhau ở mép (như `[1, 2, 3, 3, 3]`) không bị kéo vào đoạn.
- Cách sắp xếp-rồi-so là một lời giải kiểm chứng tốt để viết test so sánh.
- Ngăn xếp đơn điệu cũng giải được bài này (tìm vị trí xa nhất mà một phần tử phải lùi về), nhưng hai lượt quét gọn hơn.

### Bài nâng cao gợi ý

- [665. Non-decreasing Array](11-tham-lam.md#p0665): được sửa tối đa một phần tử để mảng không giảm; cũng là phân tích "chỗ gãy".
- [1574. Shortest Subarray to be Removed to Make Array Sorted](#p1574): bỏ đi (thay vì sắp xếp) một đoạn ngắn nhất, kết hợp tiền tố/hậu tố đã sắp xếp và hai con trỏ.
- [739. Daily Temperatures](07-ngan-xep.md#p0739): luyện ngăn xếp đơn điệu, cách tiếp cận khác cho bài này.

### Bài liên quan (cùng tag)

- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Monotonic Stack, Stack, Two Pointers)
- [768. Max Chunks To Make Sorted II](07-ngan-xep.md#p0768) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [769. Max Chunks To Make Sorted](07-ngan-xep.md#p0769) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [1996. The Number of Weak Characters in the Game](01-mang-va-bang-bam.md#p1996) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [2818. Apply Operations to Maximize Score](07-ngan-xep.md#p2818) (Array, Greedy, Monotonic Stack, Sorting, Stack)
- [42. Trapping Rain Water](#p0042) (Array, Monotonic Stack, Stack, Two Pointers)

---

## <a id="p0611"></a>611. Valid Triangle Number

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-triangle-number/) · [Lời giải 4 ngôn ngữ](../../medium/0611-valid-triangle-number/) · **[▶ Xem hoạt hình](../../medium/0611-valid-triangle-number/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên không âm, đếm số bộ ba vị trí khác nhau sao cho ba giá trị tương ứng có thể làm độ dài ba cạnh của một tam giác (diện tích dương).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `triangleNumber(nums: int[]) → int`

```text
nums = [2, 2, 3, 4]
→ 3

nums = [4, 2, 3, 4]
→ 4

nums = [1]
→ 0
```

### Giải thích ví dụ

Bộ `2, 3, 4` hợp lệ và được đếm hai lần vì có hai số 2 ở hai vị trí khác nhau; bộ `2, 2, 3` cũng hợp lệ. Bộ `2, 2, 4` thì không, vì `2 + 2 = 4` không lớn hơn cạnh còn lại. Tổng cộng là `3`.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `0 ≤ nums[i] ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** thử mọi bộ ba, O(n³). Với n = 1000 là khoảng 1,7 × 10⁸ bộ, quá chậm.
- **Rút gọn điều kiện:** ba bất đẳng thức tam giác nghe có vẻ phức tạp. Nhưng nếu biết `x ≤ y ≤ z` thì hai bất đẳng thức có `z` ở vế trái tự động đúng, chỉ còn **một** điều kiện: `x + y > z`. Muốn biết cạnh nào lớn nhất thì **sắp xếp**.
- **Cố định cạnh lớn nhất:** với mỗi `a[k]`, đếm số cặp `i < j < k` có `a[i] + a[j] > a[k]`. Đây là bài "đếm cặp có tổng lớn hơn ngưỡng" trên đoạn đã sắp xếp, rất hợp với **hai con trỏ**.
- **Mấu chốt đếm theo lô:** với `i` ở đầu và `j` ở cuối đoạn, nếu `a[i] + a[j] > a[k]` thì mọi `i'` từ `i` đến `j - 1` cũng thỏa với `j` (vì `a[i'] ≥ a[i]`). Cộng một lần `j - i` cặp rồi lùi `j`. Ngược lại, `a[i]` quá nhỏ với mọi `j` còn lại, nên tiến `i`. Mỗi bước loại bỏ hẳn một chỉ số, nên một lượt chỉ tốn O(k).
- Số 0 không bao giờ thỏa điều kiện nên tự động bị loại, không cần xử lý riêng.

### Kiến thức cần có trước

- Bất đẳng thức tam giác.
- Sắp xếp và kỹ thuật hai con trỏ trên mảng đã sắp xếp, như trong [15. 3Sum](#p0015).

### Ý tưởng và sơ đồ

Mảng `[2, 2, 3, 4]` sau sắp xếp, cố định `a[3] = 4`:

```mermaid
flowchart TD
    S["k = 3, a[k] = 4<br/>i = 0, j = 2"] --> A{"a[0] + a[2] = 2 + 3 = 5 > 4?"}
    A -- "Có" --> B["Cộng j - i = 2 cặp: (2,3), (2,3)<br/>j = 1"]
    B --> C{"a[0] + a[1] = 4 > 4?"}
    C -- "Không" --> D["i = 1, dừng vì i = j"]
    D --> E["k = 2, a[k] = 3: cặp (2,2) có 4 > 3<br/>cộng 1"]
    E --> R(["Tổng = 3"])
```

Quyết định ở mỗi bước của hai con trỏ:

```mermaid
flowchart LR
    Q{"a[i] + a[j] > a[k]?"} -- "Có" --> Y["Mọi i' trong [i, j) đều được<br/>count += j - i; j giảm 1"]
    Q -- "Không" --> N["a[i] quá nhỏ với mọi j còn lại<br/>i tăng 1"]
    Y --> L{"i < j?"}
    N --> L
    L -- "Có" --> Q
    L -- "Không" --> K(["Sang k tiếp theo"])
```

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Với `k` từ cuối về 2: đặt `i = 0`, `j = k - 1`.
3. Khi `i < j`: nếu `a[i] + a[j] > a[k]` thì `count += j - i`, `j -= 1`; ngược lại `i += 1`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n²): sắp xếp O(n log n), mỗi `k` một lượt hai con trỏ O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(1) nếu được sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Sắp xếp thường biến một điều kiện đối xứng phức tạp thành một điều kiện duy nhất.
- **Cố định một phần tử + hai con trỏ** là khung chung của 3Sum, 3Sum Closest và bài này.
- Khi điều kiện đơn điệu theo `i`, hãy **đếm cả lô** (`j - i`) thay vì đếm từng cặp.
- Cũng có thể dùng tìm kiếm nhị phân cho mỗi cặp `(i, j)`, được O(n² log n); hai con trỏ gọn hơn.

### Bài nâng cao gợi ý

- [15. 3Sum](#p0015): tìm bộ ba có tổng bằng 0, cùng khung cố định một phần tử rồi chạy hai con trỏ.
- [16. 3Sum Closest](#p0016): tìm tổng ba số gần một đích nhất, điều chỉnh con trỏ theo dấu của sai số.
- [976. Largest Perimeter Triangle](05-toan-va-bit.md#p0976): cùng điều kiện tam giác sau sắp xếp, nhưng chỉ cần kiểm tra ba phần tử liên tiếp.

### Bài liên quan (cùng tag)

- [826. Most Profit Assigning Work](#p0826) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2071. Maximum Number of Tasks You Can Assign](08-tim-kiem-nhi-phan.md#p2071) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2576. Find the Maximum Number of Marked Indices](11-tham-lam.md#p2576) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [3633. Earliest Finish Time for Land and Water Rides I](#p3633) (Array, Binary Search, Greedy, Sorting, Two Pointers)

---

## <a id="p0633"></a>633. Sum of Square Numbers

**Độ khó:** Trung bình · **Tag:** Math, Two Pointers, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-square-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/0633-sum-of-square-numbers/) · **[▶ Xem hoạt hình](../../medium/0633-sum-of-square-numbers/animation.html)**

### Bài toán hỏi gì

Cho một số nguyên không âm `c`, kiểm tra xem có tồn tại hai số nguyên không âm `a`, `b` sao cho `a² + b² = c` hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `judgeSquareSum(c: int) → bool`

```text
c = 5
→ true

c = 3
→ false

c = 0
→ true
```

### Giải thích ví dụ

Chọn `a = 1`, `b = 2` thì `1² + 2² = 1 + 4 = 5`, nên kết quả là `true`. Với `c = 3`, các số chính phương không vượt quá 3 chỉ có 0 và 1, tổng hai số như vậy nhiều nhất là 2 nên cho `false`.

### Giới hạn

- `0 ≤ c ≤ 2³¹ - 1`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(a, b)` với `a, b ≤ √c`, mất O(c). Với `c` gần 2³¹ thì √c khoảng 46 000, bình phương lên là hơn 2 tỉ phép thử: quá chậm.
- **Bớt một chiều:** cố định `a`, khi đó `b² = c - a²` đã xác định; chỉ cần hỏi "số này có phải số chính phương không?" bằng căn bậc hai nguyên hoặc tìm nhị phân. Còn O(√c) hoặc O(√c · log c).
- **Câu hỏi mở khóa:** dãy `0², 1², 2², ..., ⌊√c⌋²` là một **mảng đã sắp xếp**, và ta đang tìm hai phần tử (được phép trùng nhau) có tổng bằng `c`. Đây chính là Two Sum trên mảng đã sắp xếp!
- Vì thế dùng **hai con trỏ**: `a` từ 0 đi lên, `b` từ `⌊√c⌋` đi xuống. Tổng nhỏ quá thì chỉ có cách tăng `a`; lớn quá thì chỉ có cách giảm `b`. Mỗi bước loại bỏ hẳn một giá trị, nên không bỏ sót nghiệm nào.
- Điều kiện dừng là `a <= b` (không phải `a < b`), vì `a = b` là hợp lệ, ví dụ `2 = 1² + 1²`.

### Kiến thức cần có trước

- Hai con trỏ trên mảng đã sắp xếp (xem [1. Two Sum](01-mang-va-bang-bam.md#p0001) và bản đã sắp xếp của nó).
- Căn bậc hai nguyên, như [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069); cẩn thận sai số khi dùng `sqrt` của số thực.
- Tràn số: `a² + b²` có thể vượt 2³¹ - 1, cần kiểu 64 bit trong C#.

### Ý tưởng và sơ đồ

Theo dõi hai con trỏ với `c = 13` (`⌊√13⌋ = 3`):

```mermaid
flowchart LR
    S["a = 0, b = 3<br/>0 + 9 = 9 < 13"] -- "tăng a" --> A["a = 1, b = 3<br/>1 + 9 = 10 < 13"]
    A -- "tăng a" --> B["a = 2, b = 3<br/>4 + 9 = 13"]
    B --> R(["Tìm thấy: true"])
```

Quy tắc dịch chuyển ở mỗi bước:

```mermaid
flowchart TD
    X["s = a² + b²"] --> Q{"So sánh s với c"}
    Q -- "s = c" --> T(["Trả về true"])
    Q -- "s < c" --> UA["a = a + 1<br/>(cần tổng lớn hơn)"]
    Q -- "s > c" --> DB["b = b - 1<br/>(cần tổng nhỏ hơn)"]
    UA --> C{"a <= b?"}
    DB --> C
    C -- "Có" --> X
    C -- "Không" --> F(["Trả về false"])
```

Vì sao an toàn khi tăng `a` lúc tổng nhỏ? Với `a` hiện tại, `b` đang là giá trị lớn nhất còn lại, nên mọi `b' ≤ b` đều cho tổng còn nhỏ hơn. Vậy `a` này không thể nằm trong nghiệm, bỏ nó đi là đúng. Lập luận đối xứng cho việc giảm `b`.

### Các bước giải

1. Đặt `a = 0`, `b = ⌊√c⌋` (tính căn nguyên chính xác, chỉnh lại nếu `sqrt` số thực lệch một đơn vị).
2. Trong khi `a <= b`: tính `s = a² + b²`.
3. Nếu `s == c` thì trả về `true`; nếu `s < c` tăng `a`; ngược lại giảm `b`.
4. Hai con trỏ vượt nhau mà chưa thấy thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(√c), mỗi bước dịch một con trỏ và có tổng cộng khoảng √c vị trí.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Nhận ra "mảng ẩn đã sắp xếp": dãy bình phương, dãy tổng tiền tố dương... đều có thể dùng hai con trỏ dù không có mảng nào được cho sẵn.
- Hai con trỏ đúng vì mỗi bước **loại bỏ** một ứng viên một cách chắc chắn; hãy tập chứng minh điều này thay vì chỉ nhớ mẫu.
- Cẩn thận tràn số khi bình phương và sai số khi lấy căn của số thực.
- Có lời giải toán học (định lý Fermat về tổng hai bình phương: mọi thừa số nguyên tố dạng `4k + 3` phải có số mũ chẵn), nhưng hai con trỏ dễ nghĩ ra hơn trong phỏng vấn.

### Bài nâng cao gợi ý

- [167. Two Sum II - Input Array Is Sorted](#p0167): mẫu hai con trỏ gốc trên mảng đã sắp xếp.
- [367. Valid Perfect Square](05-toan-va-bit.md#p0367): kiểm tra số chính phương bằng tìm nhị phân, công cụ cho cách "cố định a".
- [279. Perfect Squares](10-quy-hoach-dong.md#p0279): số bình phương ít nhất có tổng bằng n, mở rộng sang quy hoạch động.

### Bài liên quan (cùng tag)

- [1237. Find Positive Integer Solution for a Given Equation](#p1237) (Binary Search, Math, Two Pointers)
- [3896. Minimum Operations to Transform Array into Alternating Prime](#p3896) (Binary Search, Math, Two Pointers)
- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) (Binary Search, Math)
- [167. Two Sum II - Input Array Is Sorted](#p0167) (Binary Search, Two Pointers)
- [189. Rotate Array](#p0189) (Math, Two Pointers)
- [202. Happy Number](05-toan-va-bit.md#p0202) (Math, Two Pointers)

---

## <a id="p0658"></a>658. Find K Closest Elements

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Sliding Window, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/find-k-closest-elements/) · [Lời giải 4 ngôn ngữ](../../medium/0658-find-k-closest-elements/) · **[▶ Xem hoạt hình](../../medium/0658-find-k-closest-elements/animation.html)**

### Bài toán hỏi gì

Từ một mảng đã sắp xếp, lấy `k` giá trị gần `x` nhất và trả về theo thứ tự tăng dần. Nếu hai giá trị cách `x` bằng nhau thì ưu tiên giá trị nhỏ hơn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findClosestElements(arr: int[], k: int, x: int) → int[]`

```text
arr = [1, 2, 3, 4, 5], k = 4, x = 3
→ [1, 2, 3, 4]

arr = [1, 1, 2, 3, 4, 5], k = 4, x = -1
→ [1, 1, 2, 3]

arr = [1], k = 1, x = 100
→ [1]
```

### Giải thích ví dụ

Khoảng cách từ 1, 2, 3, 4, 5 đến `x = 3` lần lượt là 2, 1, 0, 1, 2. Ba số 2, 3, 4 chắc chắn được chọn; chỗ thứ tư là hòa giữa 1 và 5, ưu tiên số nhỏ hơn nên lấy `1`.

### Giới hạn

- `1 ≤ k ≤ arr.length`
- `1 ≤ arr.length ≤ 10⁴`
- `arr` được sắp xếp tăng dần
- `-10⁴ ≤ arr[i], x ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** sắp xếp lại theo khoảng cách tới `x` rồi lấy `k` phần tử đầu, sau đó sắp xếp lại theo giá trị: O(n log n). Hoặc dùng heap kích thước `k`: O(n log k). Cả hai bỏ phí việc mảng **đã sắp xếp**.
- **Quan sát 1:** kết quả luôn là một **đoạn liên tiếp** dài `k` trong mảng. Vậy câu hỏi thu gọn thành: đoạn bắt đầu ở đâu? Chỉ số đầu `lo` nằm trong `[0, n - k]`.
- **Cách hai con trỏ:** bắt đầu với cả mảng, mỗi bước bỏ đầu nào xa `x` hơn cho đến khi còn `k` phần tử: O(n - k). Đã tốt, nhưng còn nhanh hơn được.
- **Quan sát 2 (then chốt):** so sánh hai đoạn bắt đầu ở `mid` và `mid + 1`. Chúng chỉ khác nhau đúng một phần tử: `arr[mid]` (chỉ đoạn đầu có) và `arr[mid + k]` (chỉ đoạn sau có). Nếu `x - arr[mid] > arr[mid + k] - x` thì `arr[mid]` tệ hơn, điểm bắt đầu tốt nhất nằm **bên phải** `mid`. Ngược lại (kể cả hoà, vì ưu tiên số nhỏ) thì bắt đầu ở `mid` hoặc bên trái là đủ tốt.
- Điều kiện này **đơn điệu** theo `mid`, nên tìm kiếm nhị phân trên vị trí bắt đầu: O(log(n - k)).
- Viết **không dùng trị tuyệt đối** là cố ý: khi `x` nằm ngoài đoạn, `x - arr[mid]` có thể âm, và chính dấu đó cho hướng đúng; dùng `abs` sẽ sai với dữ liệu có phần tử lặp.

### Kiến thức cần có trước

- Tìm kiếm nhị phân dạng "tìm vị trí đầu tiên thoả điều kiện" ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035), [34. Find First and Last Position of Element in Sorted Array](08-tim-kiem-nhi-phan.md#p0034)).
- Cửa sổ trượt kích thước cố định.
- Hai con trỏ trên mảng đã sắp xếp.

### Ý tưởng và sơ đồ

So sánh đoạn bắt đầu ở `mid` với đoạn dịch sang phải một ô:

```mermaid
flowchart TD
    M["Ứng viên bắt đầu: mid"] --> C{"x - arr[mid] > arr[mid+k] - x ?"}
    C -- "Đúng: arr[mid] xa hơn" --> R["lo = mid + 1<br/>(dịch cửa sổ sang phải)"]
    C -- "Sai: arr[mid+k] xa hơn hoặc hoà" --> L["hi = mid<br/>(giữ hoặc dịch sang trái)"]
    R --> LOOP{"lo < hi?"}
    L --> LOOP
    LOOP -- "Còn" --> M
    LOOP -- "Hết" --> OUT(["Trả về arr[lo .. lo+k-1]"])
```

Ví dụ `arr = [1, 2, 3, 4, 5]`, `k = 4`, `x = 3`: `lo = 0`, `hi = 1`.

```mermaid
flowchart LR
    A["lo=0, hi=1, mid=0<br/>so 3-1=2 với 5-3=2"] --> B["2 > 2 sai → hi = 0"]
    B --> C(["lo = 0: [1, 2, 3, 4]"])
```

Hoà thì giữ bên trái, đúng với luật "ưu tiên giá trị nhỏ".

### Các bước giải

1. `lo = 0`, `hi = n - k`.
2. Khi `lo < hi`: lấy `mid`; nếu `x - arr[mid] > arr[mid + k] - x` thì `lo = mid + 1`, ngược lại `hi = mid`.
3. Trả về `k` phần tử bắt đầu từ `lo`.

### Độ phức tạp

- **Thời gian:** O(log(n - k) + k): tìm kiếm cộng với sao chép kết quả.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Khi đáp án là một đoạn liên tiếp có độ dài cố định, hãy **tìm kiếm nhị phân trên điểm bắt đầu**.
- So sánh hai ứng viên kề nhau, chúng chỉ khác nhau ở hai đầu, để có điều kiện đơn điệu.
- Cẩn thận với luật hoà (tie-breaking) và với phần tử trùng lặp; viết điều kiện có dấu thay vì `abs`.
- Khoảng tìm kiếm là `[0, n - k]`, không phải `[0, n - 1]`, để `mid + k` luôn hợp lệ.

### Bài nâng cao gợi ý

- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): k điểm gần nhất khi dữ liệu không sắp xếp, dùng heap hoặc quickselect.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): chọn phần tử thứ k, so sánh heap với quickselect.
- [719. Find K-th Smallest Pair Distance](#p0719): tìm kiếm nhị phân trên giá trị đáp án, kết hợp hai con trỏ.

### Bài liên quan (cùng tag)

- [786. K-th Smallest Prime Fraction](#p0786) (Array, Binary Search, Heap (Priority Queue), Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [475. Heaters](#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p0680"></a>680. Valid Palindrome II

**Độ khó:** Dễ · **Tag:** Two Pointers, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-palindrome-ii/) · [Lời giải 4 ngôn ngữ](../../easy/0680-valid-palindrome-ii/) · **[▶ Xem hoạt hình](../../easy/0680-valid-palindrome-ii/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi, hỏi có thể biến nó thành chuỗi đối xứng (palindrome) bằng cách xóa **tối đa một** ký tự hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `validPalindrome(s: string) → bool`

```text
s = "aba"
→ true

s = "abca"
→ true

s = "abc"
→ false
```

### Giải thích ví dụ

Ở ví dụ thứ hai, xóa `b` trong `"abca"` còn `"aca"` (hoặc xóa `c` còn `"aba"`), đều là chuỗi đối xứng. Với `"abc"`, xóa một chữ bất kỳ vẫn còn hai chữ khác nhau nên cho `false`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử xóa từng ký tự (n cách), mỗi lần kiểm tra đối xứng mất O(n). Tổng O(n²).
- **Quan sát:** kiểm tra đối xứng bằng hai con trỏ từ hai đầu đi vào. Chừng nào hai ký tự còn khớp, chúng chắc chắn được giữ lại; xóa chúng không giúp gì.
- Tại **lần lệch đầu tiên** `s[i] != s[j]`, mọi cặp bên ngoài đã khớp, nên ký tự bị xóa **bắt buộc** là `s[i]` hoặc `s[j]`. Chỉ có hai khả năng.
- Thử cả hai: phần giữa `s[i+1..j]` hoặc `s[i..j-1]` có đối xứng không. Vì chỉ được xóa một lần, hai lần kiểm tra này là kiểm tra thường, không rẽ nhánh thêm nữa.
- Vì sao phải thử **cả hai** mà không chọn tham lam một bên? Ví dụ chuỗi dài trong bộ test: chỉ một trong hai cách bỏ đúng ký tự, bên còn lại sẽ lệch tiếp ở sâu bên trong.

### Kiến thức cần có trước

- Kiểm tra palindrome bằng hai con trỏ ([125. Valid Palindrome](#p0125)).
- Lập luận "điểm lệch đầu tiên" để thu hẹp lựa chọn.

### Ý tưởng và sơ đồ

Với `s = "abca"`:

```mermaid
flowchart LR
    A["i=0 'a', j=3 'a'<br/>khớp"] --> B["i=1 'b', j=2 'c'<br/>lệch"]
    B --> C["Bỏ 'b': kiểm tra 'c'<br/>đối xứng"]
    B --> D["Bỏ 'c': kiểm tra 'b'<br/>đối xứng"]
    C --> R(["true"])
    D --> R
```

Khung quyết định:

```mermaid
flowchart TD
    S["i = 0, j = n - 1"] --> Q{"i < j?"}
    Q -- "Không" --> T(["true: đã đối xứng"])
    Q -- "Có" --> M{"s[i] == s[j]?"}
    M -- "Có" --> N["i += 1, j -= 1"] --> Q
    M -- "Không" --> TWO["isPal(i+1, j) hoặc isPal(i, j-1)"]
    TWO --> R(["Kết quả"])
```

### Các bước giải

1. Đặt `i = 0`, `j = n - 1`.
2. Khi `i < j` và `s[i] == s[j]`, tiến hai con trỏ vào trong.
3. Nếu gặp lệch, trả về `isPal(i + 1, j) || isPal(i, j - 1)`.
4. Nếu hai con trỏ gặp nhau mà không lệch, trả về true.

### Độ phức tạp

- **Thời gian:** O(n): một lượt chính và tối đa hai lượt kiểm tra phần giữa.
- **Bộ nhớ:** O(1), không tạo chuỗi con.

### Sau bài này bạn nên biết

- Mẫu **"điểm lệch đầu tiên"**: khi chỉ được sửa một lần, chỗ sai đầu tiên giới hạn lựa chọn xuống còn rất ít.
- Khi có hai lựa chọn hợp lý, đừng tham lam chọn một: thử cả hai nếu chi phí mỗi lần chỉ là O(n).
- Kiểm tra trên chỉ số thay vì cắt chuỗi con để giữ bộ nhớ O(1).
- Nếu được xóa tối đa k ký tự, cách thử nhánh này nổ tổ hợp; khi đó cần quy hoạch động (dãy con đối xứng dài nhất).

### Bài nâng cao gợi ý

- [125. Valid Palindrome](#p0125): palindrome cơ bản với hai con trỏ, bỏ qua ký tự không phải chữ số/chữ cái.
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005): chuỗi con đối xứng dài nhất, mở rộng từ tâm.
- [516. Longest Palindromic Subsequence](10-quy-hoach-dong.md#p0516): nền tảng DP cho phiên bản "xóa nhiều ký tự".
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647): đếm mọi chuỗi con đối xứng bằng mở rộng từ tâm.

### Bài liên quan (cùng tag)

- [763. Partition Labels](11-tham-lam.md#p0763) (Greedy, String, Two Pointers)
- [942. DI String Match](#p0942) (Greedy, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Greedy, String, Two Pointers)
- [1754. Largest Merge Of Two Strings](04-xu-ly-chuoi.md#p1754) (Greedy, String, Two Pointers)
- [1850. Minimum Adjacent Swaps to Reach the Kth Smallest Number](05-toan-va-bit.md#p1850) (Greedy, String, Two Pointers)
- [1963. Minimum Number of Swaps to Make the String Balanced](07-ngan-xep.md#p1963) (Greedy, String, Two Pointers)

---

## <a id="p0696"></a>696. Count Binary Substrings

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/count-binary-substrings/) · [Lời giải 4 ngôn ngữ](../../easy/0696-count-binary-substrings/) · **[▶ Xem hoạt hình](../../easy/0696-count-binary-substrings/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm `0` và `1`. Đếm số chuỗi con có số `0` bằng số `1`, trong đó các `0` đứng liền nhau và các `1` đứng liền nhau (như `01`, `1100`, `000111`). Các chuỗi con giống nhau nhưng ở vị trí khác nhau được đếm riêng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countBinarySubstrings(s: string) → int`

```text
s = "00110011"
→ 6

s = "10101"
→ 4

s = "0"
→ 0
```

### Giải thích ví dụ

Sáu chuỗi con theo thứ tự từ trái sang là `0011`, `01`, `1100`, `10`, `0011`, `01`. Chuỗi `0011` và `01` mỗi loại xuất hiện ở hai vị trí nên được tính hai lần. Cả chuỗi `00110011` tuy có số 0 bằng số 1 nhưng các số 0 không đứng liền nhau nên không tính.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s[i]` là `'0'` hoặc `'1'`

### Cách nghĩ

- **Ngây thơ:** xét mọi chuỗi con, kiểm tra điều kiện: O(n²) chuỗi con, mỗi chuỗi O(n) để kiểm tra, tổng O(n³). Quá chậm với n = 10⁵.
- **Câu hỏi then chốt:** một chuỗi con hợp lệ **trông như thế nào**? Nó luôn có dạng `0...01...1` hoặc `1...10...0` với hai nửa dài bằng nhau. Điểm chuyển `0 → 1` (hoặc ngược lại) ở giữa phải là **ranh giới giữa hai khối** (run) liền kề trong chuỗi gốc.
- Vậy chia chuỗi thành các **khối ký tự giống nhau liên tiếp**, ví dụ `00110011` thành các khối dài `2, 2, 2, 2`. Mọi chuỗi con hợp lệ nằm vắt qua đúng một ranh giới giữa hai khối kề nhau.
- Hai khối kề nhau dài `p` và `q` cho ra bao nhiêu chuỗi con? Lấy `t` ký tự cuối của khối trước và `t` ký tự đầu của khối sau, với `t` từ 1 tới `min(p, q)`. Vậy đúng **`min(p, q)`** chuỗi.
- Đáp án là tổng `min` của mọi cặp khối kề nhau. Chỉ cần nhớ độ dài khối trước và khối hiện tại, nên bộ nhớ O(1).

### Kiến thức cần có trước

- Mã hóa độ dài loạt (run-length): gom các ký tự giống nhau liên tiếp.
- Đếm theo "điểm neo": gắn mỗi đối tượng cần đếm với một vị trí duy nhất để không đếm trùng.

### Ý tưởng và sơ đồ

Ví dụ `"0001110001"`: các khối là `000`, `111`, `000`, `1` với độ dài `3, 3, 3, 1`.

```mermaid
flowchart LR
    A["000<br/>dài 3"] -- "min(3, 3) = 3" --> B["111<br/>dài 3"]
    B -- "min(3, 3) = 3" --> C["000<br/>dài 3"]
    C -- "min(3, 1) = 1" --> D["1<br/>dài 1"]
    D --> T(["Tổng: 3 + 3 + 1 = 7"])
```

Ở ranh giới `000|111` có ba chuỗi: `01`, `0011`, `000111`. Ở ranh giới `000|1` chỉ có `01`, vì khối sau quá ngắn.

Vòng lặp chỉ giữ hai số:

```mermaid
flowchart TD
    S["prev = 0, cur = 1"] --> N{"s[i] == s[i-1]?"}
    N -- "Có" --> I["cur += 1"]
    N -- "Không" --> B["total += min(prev, cur)<br/>prev = cur, cur = 1"]
    I --> E["i tiếp theo"]
    B --> E
    E --> F(["Hết chuỗi: total + min(prev, cur)"])
```

### Các bước giải

1. `prev = 0`, `cur = 1`, `total = 0`.
2. Với `i` từ 1: ký tự giống trước thì `cur += 1`; khác thì cộng `min(prev, cur)` vào `total`, rồi `prev = cur`, `cur = 1`.
3. Cuối cùng cộng thêm `min(prev, cur)` cho cặp khối cuối và trả về.

### Độ phức tạp

- **Thời gian:** O(n), một lượt quét.
- **Bộ nhớ:** O(1), chỉ ba biến.

### Sau bài này bạn nên biết

- Khi đối tượng cần đếm có cấu trúc "khối", hãy **nén chuỗi thành độ dài khối** trước khi nghĩ tiếp.
- Đếm theo **điểm neo duy nhất** (ở đây là ranh giới giữa hai khối) giúp không đếm trùng và không bỏ sót.
- Cạm bẫy: quên cộng cặp khối cuối cùng sau vòng lặp.

### Bài nâng cao gợi ý

- [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485): luyện thao tác theo dõi độ dài khối.
- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): khối được phép "lấp" k số 0, chuyển sang cửa sổ trượt.
- [38. Count and Say](04-xu-ly-chuoi.md#p0038): mô tả chuỗi bằng độ dài khối, đúng tư duy run-length.
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647): đếm chuỗi con bằng cách mở rộng quanh một tâm, một kiểu "điểm neo" khác.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p0719"></a>719. Find K-th Smallest Pair Distance

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/find-k-th-smallest-pair-distance/) · [Lời giải 4 ngôn ngữ](../../hard/0719-find-k-th-smallest-pair-distance/) · **[▶ Xem hoạt hình](../../hard/0719-find-k-th-smallest-pair-distance/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên và số `k`. Xét khoảng cách (giá trị tuyệt đối của hiệu) giữa mọi cặp phần tử ở hai vị trí khác nhau; trả về khoảng cách nhỏ thứ `k` trong số đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestDistancePair(nums: int[], k: int) → int`

```text
nums = [1, 3, 1], k = 1
→ 0

nums = [1, 1, 1], k = 2
→ 0

nums = [1, 6, 1], k = 3
→ 5
```

### Giải thích ví dụ

Ba cặp có khoảng cách `|1 - 3| = 2`, `|1 - 1| = 0` và `|3 - 1| = 2`. Xếp tăng dần là 0, 2, 2, nên khoảng cách nhỏ nhất (`k = 1`) là `0`.

### Giới hạn

- `n = nums.length`
- `2 ≤ n ≤ 10⁴`
- `0 ≤ nums[i] ≤ 10⁶`
- `1 ≤ k ≤ n * (n - 1) / 2`

### Cách nghĩ

- **Ngây thơ:** liệt kê cả n(n-1)/2 khoảng cách, sắp xếp rồi lấy phần tử thứ k. Với n cỡ 10⁴ là khoảng 5·10⁷ cặp: quá nhiều cả về thời gian lẫn bộ nhớ. Dùng heap cũng vẫn phải đụng tới rất nhiều cặp.
- **Đổi câu hỏi:** thay vì hỏi "khoảng cách thứ k là bao nhiêu?", hãy hỏi câu dễ hơn: *"có bao nhiêu cặp có khoảng cách ≤ d?"*. Gọi số đó là `count(d)`.
- `count(d)` **tăng dần theo d** (d lớn hơn thì cặp thỏa mãn chỉ nhiều thêm). Đáp án chính là giá trị d nhỏ nhất sao cho `count(d) ≥ k`. Đây là dấu hiệu kinh điển của **tìm kiếm nhị phân trên đáp án**: miền tìm là `[0, max - min]`, không phải các chỉ số của mảng.
- Còn lại là đếm `count(d)` thật nhanh. Sau khi **sắp xếp**, với mỗi `right`, các `left` thỏa `a[right] - a[left] ≤ d` tạo thành một đoạn liên tục kết thúc ngay trước `right`. Khi `right` tăng, đầu trái của đoạn chỉ tiến lên, không bao giờ lùi: đó là **cửa sổ trượt**, đếm trong O(n).
- Vì sao kết quả chắc chắn là một khoảng cách có thật? Nếu d nhỏ nhất thỏa `count(d) ≥ k` không phải khoảng cách của cặp nào, thì `count(d - 1) = count(d)`, mâu thuẫn với tính "nhỏ nhất".

### Kiến thức cần có trước

- Sắp xếp và tìm kiếm nhị phân ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)), đặc biệt dạng "tìm giá trị nhỏ nhất thỏa điều kiện đơn điệu".
- Kỹ thuật hai con trỏ / cửa sổ trượt ([3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003)).

### Ý tưởng và sơ đồ

Khung tìm kiếm nhị phân trên đáp án:

```mermaid
flowchart TD
    S["Sắp xếp mảng<br/>lo = 0, hi = max - min"] --> Q{"lo < hi?"}
    Q -- "Không" --> R(["Trả về lo"])
    Q -- "Có" --> M["mid = (lo + hi) / 2<br/>đếm count(mid) bằng cửa sổ trượt"]
    M --> C{"count(mid) ≥ k?"}
    C -- "Có: đáp án ≤ mid" --> H["hi = mid"] --> Q
    C -- "Không: đáp án > mid" --> L["lo = mid + 1"] --> Q
```

Đếm `count(2)` trên mảng đã sắp xếp `[1, 3, 4, 7, 9]`:

```mermaid
flowchart LR
    A["right = 1 (3)<br/>left = 0<br/>+1"] --> B["right = 2 (4)<br/>4 - 1 > 2: left = 1<br/>+1"]
    B --> C["right = 3 (7)<br/>left tiến tới 3<br/>+0"]
    C --> D["right = 4 (9)<br/>9 - 7 ≤ 2, left = 3<br/>+1"]
    D --> E(["count(2) = 3"])
```

Ba cặp đó là (1,3), (3,4), (7,9). Con trỏ `left` chỉ đi tới, nên cả lượt đếm là O(n).

### Các bước giải

1. Sắp xếp mảng.
2. Đặt `lo = 0`, `hi = a[n-1] - a[0]`.
3. Trong khi `lo < hi`: lấy `mid`, đếm số cặp có hiệu ≤ `mid` bằng cửa sổ trượt (với mỗi `right`, đẩy `left` tới khi `a[right] - a[left] ≤ mid`, cộng `right - left`).
4. Nếu số cặp ≥ k thì `hi = mid`, ngược lại `lo = mid + 1`.
5. Trả về `lo`.

### Độ phức tạp

- **Thời gian:** O(n log n + n log W), W là hiệu lớn nhất: sắp xếp một lần, mỗi bước nhị phân đếm O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi đề hỏi "phần tử thứ k" của một tập **quá lớn để liệt kê**, hãy nghĩ tới nhị phân trên giá trị cùng một hàm đếm đơn điệu.
- Mẫu "nhỏ nhất thỏa điều kiện": `hi = mid` khi thỏa, `lo = mid + 1` khi không; vòng lặp `lo < hi` dừng đúng tại đáp án.
- Để ý kiểu của biến đếm: số cặp tăng theo n², với n cỡ 10⁴ thì khoảng 5·10⁷ vẫn vừa số nguyên 32 bit, nhưng n lớn hơn sẽ tràn (bản C# dùng `long` cho chắc).

### Bài nâng cao gợi ý

- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): cùng ý tưởng nhị phân trên giá trị, đếm theo hàng/cột của ma trận.
- [668. Kth Smallest Number in Multiplication Table](08-tim-kiem-nhi-phan.md#p0668): hàm đếm là tổng `min(mid / i, n)` trên từng hàng.
- [410. Split Array Largest Sum](08-tim-kiem-nhi-phan.md#p0410): nhị phân trên đáp án với một phép kiểm tra tham lam.
- [786. K-th Smallest Prime Fraction](#p0786): "thứ k" trên tập các phân số, có thể nhị phân trên số thực.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Sorting, Two Pointers)
- [658. Find K Closest Elements](#p0658) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p0777"></a>777. Swap Adjacent in LR String

**Độ khó:** Trung bình · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/swap-adjacent-in-lr-string/) · [Lời giải 4 ngôn ngữ](../../medium/0777-swap-adjacent-in-lr-string/) · **[▶ Xem hoạt hình](../../medium/0777-swap-adjacent-in-lr-string/animation.html)**

### Bài toán hỏi gì

Cho hai chuỗi chỉ gồm `L`, `R`, `X`. Một bước biến đổi được thay `XL` thành `LX` hoặc `RX` thành `XR`. Hỏi có thể biến chuỗi đầu thành chuỗi đích bằng các bước như vậy không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canTransform(start: string, result: string) → bool`

```text
start = "RXXLRXRXL", result = "XRLXXRRLX"
→ true

start = "X", result = "L"
→ false

start = "X", result = "X"
→ true
```

### Giải thích ví dụ

Biến đổi được qua 4 bước: `RXXLRXRXL` → `XRXLRXRXL` → `XRLXRXRXL` → `XRLXXRRXL` → `XRLXXRRLX`. Bước một và ba thay `RX` thành `XR`, bước hai và bốn thay `XL` thành `LX`.

### Giới hạn

- `1 ≤ start.length ≤ 10⁴`
- `start.length = result.length`
- Cả `start` và `result` chỉ gồm các ký tự `'L'`, `'R'` và `'X'`

### Cách nghĩ

- **Ngây thơ:** coi mỗi chuỗi là một trạng thái và BFS mọi phép biến đổi. Số trạng thái tăng theo hàm mũ, không khả thi với chuỗi dài.
- **Đổi cách đọc phép biến đổi:** `XL → LX` nghĩa là quân `L` **bước sang trái** một ô trống; `RX → XR` nghĩa là quân `R` **bước sang phải** một ô trống. `X` chỉ là ô trống. Vậy đây là bài toán **các quân cờ trượt trên một hàng**.
- Từ hình ảnh đó, ba bất biến hiện ra ngay:
  1. Các quân **không bao giờ vượt qua nhau** (chúng chỉ đổi chỗ với ô trống), nên bỏ hết `X` đi thì hai chuỗi phải có **cùng dãy L/R**.
  2. Quân `L` thứ k chỉ đi sang trái, nên vị trí của nó trong chuỗi đầu phải **≥** vị trí trong chuỗi đích.
  3. Quân `R` thứ k chỉ đi sang phải, nên vị trí trong chuỗi đầu phải **≤** vị trí trong chuỗi đích.
- Ba điều kiện này cũng **đủ**: có thể di chuyển các quân lần lượt (L từ trái sang, R từ phải sang) mà không quân nào chắn đường quân nào.
- Kiểm tra ba điều kiện bằng **hai con trỏ** ghép cặp quân thứ k của hai chuỗi, bỏ qua `X`.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ trên hai chuỗi.
- Tư duy **bất biến**: tìm thứ không đổi dưới mọi phép biến đổi.
- So khớp hai chuỗi khi bỏ qua một loại ký tự, như trong [844. Backspace String Compare](#p0844).

### Ý tưởng và sơ đồ

Với `start = "RXXLRXRXL"`, `result = "XRLXXRRLX"`, ghép quân theo thứ tự (bỏ X):

```mermaid
flowchart LR
    P1["R: 0 → 1<br/>sang phải, hợp lệ"] --> P2["L: 3 → 2<br/>sang trái, hợp lệ"]
    P2 --> P3["R: 4 → 5<br/>hợp lệ"]
    P3 --> P4["R: 6 → 6<br/>đứng yên"]
    P4 --> P5["L: 8 → 7<br/>hợp lệ"]
    P5 --> OK(["true"])
```

Luồng kiểm tra tại mỗi cặp quân:

```mermaid
flowchart TD
    S["Bỏ qua X ở cả hai chuỗi"] --> E{"Một bên hết chuỗi?"}
    E -- "Có" --> B(["Trả về: cả hai cùng hết?"])
    E -- "Không" --> C{"Hai ký tự giống nhau?"}
    C -- "Không" --> F(["false"])
    C -- "Có, là L" --> L{"i ≥ j?"}
    C -- "Có, là R" --> R{"i ≤ j?"}
    L -- "Không" --> F
    R -- "Không" --> F
    L -- "Có" --> N["i++, j++"]
    R -- "Có" --> N
    N --> S
```

### Các bước giải

1. Nếu hai chuỗi khác độ dài, trả về false.
2. Đặt `i = j = 0`. Lặp: đưa `i` qua các `X` của `start`, `j` qua các `X` của `result`.
3. Nếu một con trỏ chạm cuối, trả về việc cả hai cùng chạm cuối (số quân phải bằng nhau).
4. Nếu `start[i] != result[j]` trả về false; nếu là `L` mà `i < j`, hoặc `R` mà `i > j`, trả về false.
5. Tăng cả hai con trỏ và lặp lại.

### Độ phức tạp

- **Thời gian:** O(n), mỗi con trỏ chỉ đi tiến.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi gặp phép biến đổi chuỗi cục bộ, hãy **diễn giải nó thành chuyển động** (quân nào đi đâu); bất biến thường lộ ra ngay.
- Điều kiện cần không phải lúc nào cũng đủ; ở đây cần thêm lập luận "có thể di chuyển từng quân mà không bị chắn".
- Lỗi hay gặp: chỉ so sánh dãy L/R mà quên hướng di chuyển, hoặc quên trường hợp một chuỗi còn quân mà chuỗi kia đã hết.

### Bài nâng cao gợi ý

- [2337. Move Pieces to Obtain a String](#p2337): gần như cùng bài, ô trống ký hiệu khác; luyện lại để chắc tay.
- [844. Backspace String Compare](#p0844): hai con trỏ đi ngược, bỏ qua các ký tự bị xóa.
- [392. Is Subsequence](#p0392): ghép cặp ký tự theo thứ tự bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p0786"></a>786. K-th Smallest Prime Fraction

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/k-th-smallest-prime-fraction/) · [Lời giải 4 ngôn ngữ](../../medium/0786-k-th-smallest-prime-fraction/) · **[▶ Xem hoạt hình](../../medium/0786-k-th-smallest-prime-fraction/animation.html)**

### Bài toán hỏi gì

Cho một mảng tăng dần gồm số 1 và các số nguyên tố khác nhau. Mỗi cặp chỉ số `i < j` tạo ra một phân số `arr[i] / arr[j]`. Hãy trả về tử số và mẫu số của phân số nhỏ thứ `k` trong tất cả các phân số đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kthSmallestPrimeFraction(arr: int[], k: int) → int[]`

```text
arr = [1, 2, 3, 5], k = 3
→ [2, 5]

arr = [1, 7], k = 1
→ [1, 7]

arr = [1, 2], k = 1
→ [1, 2]
```

### Giải thích ví dụ

Các phân số xếp tăng dần là `1/5`, `1/3`, `2/5`, `1/2`, `3/5`, `2/3`. Đứng thứ ba là `2/5`, nên trả về `[2, 5]`.

### Giới hạn

- `2 ≤ arr.length ≤ 1000`
- `1 ≤ arr[i] ≤ 3·10⁴`
- `arr[0] = 1`
- `arr[i]` là số nguyên tố với `i > 0`
- Các số trong `arr` đôi một khác nhau và được sắp xếp tăng nghiêm ngặt
- `1 ≤ k ≤ arr.length * (arr.length - 1) / 2`

### Cách nghĩ

- **Ngây thơ:** sinh hết n² phân số, sắp xếp, lấy phần tử thứ `k`. Mất O(n² log n) thời gian và O(n²) bộ nhớ, quá nặng khi n vài nghìn.
- **Cải tiến bằng heap:** giống bài "gộp n danh sách đã sắp", mỗi tử số `arr[i]` cho một dãy phân số tăng dần theo mẫu số giảm. Rút `k` lần từ heap, mất O(k log n). Tốt hơn, nhưng `k` có thể tới cỡ n²/2.
- **Câu hỏi then chốt:** thay vì hỏi "phân số thứ k là gì?", hãy hỏi câu dễ hơn: *có bao nhiêu phân số không vượt quá một giá trị `x`?* Câu này trả lời được trong O(n), và số đếm **tăng dần theo `x`**. Hàm đơn điệu như vậy là tín hiệu của **tìm kiếm nhị phân trên đáp án**.
- **Đếm bằng hai con trỏ:** với tử số `arr[i]` cố định, các mẫu số thỏa `arr[i] / arr[j] ≤ x` là một **hậu tố** của mảng (mẫu càng lớn, phân số càng nhỏ). Khi `i` tăng, tử số lớn hơn nên hậu tố đó chỉ có thể **co lại về bên phải**: con trỏ `j` chỉ tiến, không lùi. Một lượt quét đếm được tất cả.
- **Lấy đáp án:** trong lúc đếm, ghi nhớ phân số lớn nhất còn `≤ x`. Khi số đếm đúng bằng `k`, phân số lớn nhất ấy chính là phân số thứ `k`. Vì các mẫu là số nguyên tố khác nhau nên mọi phân số đều khác nhau, luôn có một khoảng `x` cho đúng `k` phân số.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên miền giá trị (binary search on answer), ví dụ [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069).
- Kỹ thuật hai con trỏ chạy cùng chiều trên mảng đã sắp xếp.
- So sánh phân số bằng nhân chéo: `a/b < c/d` khi `a·d < c·b` (tránh sai số số thực).

### Ý tưởng và sơ đồ

Vòng lặp tìm kiếm nhị phân trên `x` trong khoảng `(0, 1)`:

```mermaid
flowchart TD
    S["lo = 0, hi = 1"] --> M["mid = (lo + hi) / 2"]
    M --> C["Đếm số phân số ≤ mid<br/>và nhớ phân số lớn nhất p/q trong số đó"]
    C --> Q{"count so với k?"}
    Q -- "count = k" --> R(["Trả về [p, q]"])
    Q -- "count < k" --> L["lo = mid"] --> M
    Q -- "count > k" --> H["hi = mid"] --> M
```

Lượt đếm với `arr = [1, 2, 3, 5]`, `x = 0.5`. Con trỏ `j` chỉ đi sang phải:

```mermaid
flowchart LR
    A["i = 0, tử 1<br/>1/2 ≤ 0.5 ngay<br/>j = 1, cộng 3"] --> B["i = 1, tử 2<br/>2/2, 2/3 quá lớn<br/>j tiến tới 3 (2/5)<br/>cộng 1"]
    B --> C["i = 2, tử 3<br/>3/5 quá lớn<br/>j = 4, cộng 0"]
    C --> D(["Tổng 4 phân số ≤ 0.5<br/>lớn nhất là 1/2"])
```

### Các bước giải

1. Đặt `lo = 0`, `hi = 1`.
2. Lấy `mid` ở giữa. Quét `i` từ 0 đến n-2, đẩy `j` sang phải khi `arr[i] > mid · arr[j]`; cộng `n - j` vào số đếm; cập nhật phân số lớn nhất `p/q` bằng nhân chéo.
3. Nếu số đếm bằng `k`, trả về `[p, q]`; nếu nhỏ hơn thì `lo = mid`, ngược lại `hi = mid`.

### Độ phức tạp

- **Thời gian:** O(n log W): mỗi lượt đếm O(n); khoảng cách giữa hai phân số kề nhau ít nhất 1/max², nên chỉ cần khoảng 2·log₂(max) vòng chia đôi.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"phần tử thứ k" ⇒ "đếm số phần tử ≤ x" + tìm kiếm nhị phân**: dùng được khi không thể liệt kê nhưng đếm thì rẻ.
- Đếm trên "ma trận ngầm" có hàng và cột đều đơn điệu bằng một đường đi bậc thang (hai con trỏ), giống bài tìm trong ma trận đã sắp.
- Tìm kiếm nhị phân trên số thực: không cần điều kiện dừng theo sai số, chỉ cần dừng khi số đếm khớp. Dùng nhân chéo để so sánh phân số cho chính xác; trong C# nên ép sang `long` khi nhân.

### Bài nâng cao gợi ý

- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): cùng mẫu đếm bậc thang trên ma trận sắp xếp, nhưng giá trị là số nguyên.
- [668. Kth Smallest Number in Multiplication Table](08-tim-kiem-nhi-phan.md#p0668): bảng cửu chương là ma trận ngầm, đếm mỗi hàng bằng phép chia.
- [719. Find K-th Smallest Pair Distance](#p0719): tìm nhị phân trên khoảng cách, đếm cặp bằng cửa sổ trượt.
- [373. Find K Pairs with Smallest Sums](17-sap-xep-heap-chia-de-tri.md#p0373): phiên bản dùng heap, cần liệt kê cả k cặp.

### Bài liên quan (cùng tag)

- [658. Find K Closest Elements](#p0658) (Array, Binary Search, Heap (Priority Queue), Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [475. Heaters](#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p0795"></a>795. Number of Subarrays with Bounded Maximum

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/) · [Lời giải 4 ngôn ngữ](../../medium/0795-number-of-subarrays-with-bounded-maximum/) · **[▶ Xem hoạt hình](../../medium/0795-number-of-subarrays-with-bounded-maximum/animation.html)**

### Bài toán hỏi gì

Cho mảng số nguyên và hai số `left ≤ right`. Đếm số mảng con liên tiếp, khác rỗng, có phần tử lớn nhất nằm trong đoạn `[left, right]`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numSubarrayBoundedMax(nums: int[], left: int, right: int) → int`

```text
nums = [2, 1, 4, 3], left = 2, right = 3
→ 3

nums = [2, 9, 2, 5, 6], left = 2, right = 8
→ 7

nums = [1], left = 2, right = 3
→ 0
```

### Giải thích ví dụ

Các mảng con có phần tử lớn nhất thuộc `[2, 3]` là `[2]`, `[2, 1]` và `[3]`, tổng cộng 3. Mảng `[1]` có giá trị lớn nhất là 1, quá nhỏ; mọi mảng con chứa số 4 thì có giá trị lớn nhất là 4, quá lớn.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`
- `0 ≤ left ≤ right ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** duyệt mọi cặp đầu mút, vừa mở rộng vừa cập nhật max: O(n²). Với n = 10⁵ là quá chậm.
- **Cố định đầu phải:** hãy hỏi "có bao nhiêu mảng con hợp lệ **kết thúc tại `j`**?". Điểm bắt đầu `i` phải thỏa hai điều kiện:
  - đoạn `[i, j]` **không chứa** phần tử nào lớn hơn `right`: `i` phải nằm sau `lastBig`, vị trí gần nhất có giá trị `> right`;
  - đoạn `[i, j]` **chứa ít nhất một** phần tử `≥ left` (để max đủ lớn): `i` phải không vượt quá `lastIn`, vị trí gần nhất có giá trị `≥ left`.
- Vì mọi giá trị `> right` cũng `≥ left`, nên luôn có `lastIn ≥ lastBig`. Các điểm bắt đầu hợp lệ là `lastBig + 1 .. lastIn`, tổng cộng `lastIn - lastBig` cái (bằng 0 nếu chưa gặp phần tử trong đoạn kể từ phần tử quá lớn gần nhất).
- Chỉ cần hai biến nhớ vị trí, một lượt quét là xong.
- **Cách nhìn khác:** đáp án = (số mảng con có max ≤ `right`) − (số mảng con có max ≤ `left - 1`). Mỗi phần đếm dễ dàng bằng độ dài đoạn liên tiếp. Đây là mẫu "đếm theo khoảng = hiệu hai lần đếm theo ngưỡng".

### Kiến thức cần có trước

- Đếm mảng con bằng cách cố định đầu phải (mỗi `j` góp số mảng con kết thúc tại `j`).
- Ý tưởng tổng tiền tố cho đếm: `count(a ≤ v ≤ b) = count(v ≤ b) − count(v ≤ a − 1)`.

### Ý tưởng và sơ đồ

Xử lý một phần tử:

```mermaid
flowchart TD
    J["Đọc nums[j]"] --> Q1{"nums[j] > right?"}
    Q1 -- "Có" --> B["lastBig = j"]
    Q1 -- "Không" --> Q2
    B --> Q2{"nums[j] ≥ left?"}
    Q2 -- "Có" --> I["lastIn = j"]
    Q2 -- "Không" --> ADD
    I --> ADD["total += lastIn - lastBig"]
```

Dò vết với `nums = [2, 1, 4, 3]`, `left = 2`, `right = 3`:

```mermaid
flowchart LR
    A["j = 0, giá trị 2<br/>lastIn = 0, lastBig = -1<br/>+1 → 1"] --> B["j = 1, giá trị 1<br/>không đổi<br/>+1 → 2"]
    B --> C["j = 2, giá trị 4<br/>lastBig = lastIn = 2<br/>+0 → 2"]
    C --> D["j = 3, giá trị 3<br/>lastIn = 3<br/>+1 → 3"]
```

Ba mảng con là `[2]`, `[2, 1]`, `[3]`.

### Các bước giải

1. `lastBig = lastIn = -1`, `total = 0`.
2. Với mỗi `j`: nếu `nums[j] > right` thì `lastBig = j`; nếu `nums[j] ≥ left` thì `lastIn = j`.
3. Cộng `lastIn - lastBig` vào `total`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"cố định đầu phải, đếm đầu trái hợp lệ"**: biến bài đếm mảng con O(n²) thành O(n) khi tập đầu trái hợp lệ là một đoạn.
- Ràng buộc "max trong khoảng" tách thành hai ràng buộc một phía: không có phần tử quá lớn, và có ít nhất một phần tử đủ lớn.
- Mẹo **hiệu hai ngưỡng** áp dụng cho nhiều bài "đúng k" hoặc "trong khoảng".

### Bài nâng cao gợi ý

- [713. Subarray Product Less Than K](03-cua-so-truot.md#p0713): đếm mảng con bằng cửa sổ trượt, cũng cộng số đầu trái hợp lệ cho mỗi đầu phải.
- [2444. Count Subarrays With Fixed Bounds](03-cua-so-truot.md#p2444): yêu cầu min và max bằng đúng hai giá trị, dùng ba vị trí "gần nhất".
- [1248. Count Number of Nice Subarrays](03-cua-so-truot.md#p1248): dùng mẹo hiệu "tối đa k" trừ "tối đa k − 1".
- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907): thay vì đếm, cộng max/min của mọi mảng con bằng ngăn xếp đơn điệu.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p0809"></a>809. Expressive Words

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/expressive-words/) · [Lời giải 4 ngôn ngữ](../../medium/0809-expressive-words/) · **[▶ Xem hoạt hình](../../medium/0809-expressive-words/animation.html)**

### Bài toán hỏi gì

Một từ có thể được "kéo giãn" bằng cách lặp thêm một chữ trong một cụm chữ giống nhau, miễn là sau khi kéo cụm đó dài ít nhất 3. Đếm xem có bao nhiêu từ trong danh sách kéo giãn được thành chuỗi `s`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `expressiveWords(s: string, words: string[]) → int`

```text
s = "heeellooo", words = ["hello", "hi", "helo"]
→ 1

s = "zzzzzyyyyy", words = ["zzyy", "zy", "zyy"]
→ 3

s = "abc", words = ["abc", "abcc", "ab"]
→ 1
```

### Giải thích ví dụ

`"hello"` kéo `e` thành `eee` và `o` thành `ooo`, giữ nguyên `ll`, được đúng `"heeellooo"`. `"helo"` không được vì cụm `l` phải kéo thành `ll`, chỉ dài 2. `"hi"` thì khác hẳn các chữ của `s`. Vậy chỉ có 1 từ.

### Giới hạn

- `1 ≤ s.length, words.length ≤ 100`
- `1 ≤ words[i].length ≤ 100`
- `s` và `words[i]` chỉ gồm chữ cái viết thường

### Cách nghĩ

- **Ngây thơ:** sinh mọi cách kéo giãn của từng từ rồi so với `s`. Số cách bùng nổ, không khả thi.
- **Đổi đơn vị so sánh:** thay vì so từng ký tự, hãy so từng **cụm** (run): một dãy liên tiếp cùng một chữ. Ví dụ `"heeellooo"` là `h×1, e×3, l×2, o×3`.
- Phép kéo giãn chỉ làm **dài** một cụm, không đổi chữ, không đổi thứ tự cụm. Vậy hai chuỗi phải có cùng dãy chữ của các cụm, và với độ dài cụm `ls` (trong `s`) và `lw` (trong từ):
  - `ls == lw`: được, cụm giữ nguyên.
  - `ls > lw` và `ls ≥ 3`: được, cụm đã kéo giãn.
  - Còn lại (cụm co lại, hoặc dài ra nhưng chưa tới 3): không được.
- Hai con trỏ chạy song song trên `s` và từ, đo cụm ngay khi gặp, không cần lưu danh sách cụm.

### Kiến thức cần có trước

- Mã hóa độ dài loạt (run-length encoding), như trong [38. Count and Say](04-xu-ly-chuoi.md#p0038).
- Kỹ thuật hai con trỏ trên hai chuỗi.

### Ý tưởng và sơ đồ

So `s = "heeellooo"` với `"hello"`:

```mermaid
flowchart LR
    A["h: 1 vs 1<br/>bằng nhau"] --> B["e: 3 vs 1<br/>dài hơn và ≥ 3"]
    B --> C["l: 2 vs 2<br/>bằng nhau"]
    C --> D["o: 3 vs 1<br/>dài hơn và ≥ 3"]
    D --> R(["Hợp lệ"])
```

Với `"helo"`, cụm `l` là 2 so với 1: dài hơn nhưng chưa tới 3, nên không hợp lệ. Quy tắc cho mỗi cặp cụm:

```mermaid
flowchart TD
    Q1{"Cùng chữ?"} -- "Không" --> F(["Không hợp lệ"])
    Q1 -- "Có" --> Q2{"ls == lw?"}
    Q2 -- "Có" --> OK(["Cụm này ổn"])
    Q2 -- "Không" --> Q3{"ls > lw và ls ≥ 3?"}
    Q3 -- "Có" --> OK
    Q3 -- "Không" --> F
```

### Các bước giải

1. Với mỗi từ, đặt `i = j = 0`.
2. Khi cả hai con trỏ còn trong chuỗi: nếu `s[i] != word[j]` thì loại; ngược lại đo độ dài cụm của chữ đó ở cả hai chuỗi.
3. Loại nếu `ls < lw`, hoặc `ls != lw` và `ls < 3`.
4. Sau vòng lặp, chỉ chấp nhận nếu **cả hai** chuỗi đều đã đi hết.
5. Đếm số từ được chấp nhận.

### Độ phức tạp

- **Thời gian:** O(W·|s| + tổng độ dài các từ), W là số từ.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi phép biến đổi tác động lên **cụm** ký tự, hãy so sánh theo cụm thay vì theo ký tự.
- Đừng quên kiểm tra cả hai con trỏ đã tới cuối: từ dài hơn `s` hoặc `s` thừa cụm cuối đều phải bị loại.
- Điều kiện "≥ 3" áp dụng cho độ dài **sau** khi kéo (trong `s`), không phải phần được thêm.

### Bài nâng cao gợi ý

- [925. Long Pressed Name](#p0925): gần như cùng bài, nhưng cụm chỉ cần dài hơn hoặc bằng.
- [443. String Compression](#p0443): thực hành mã hóa độ dài loạt tại chỗ.
- [38. Count and Say](04-xu-ly-chuoi.md#p0038): sinh chuỗi bằng cách đọc các cụm của chuỗi trước.

### Bài liên quan (cùng tag)

- [522. Longest Uncommon Subsequence II](#p0522) (Array, String, Two Pointers)
- [524. Longest Word in Dictionary through Deleting](#p0524) (Array, String, Two Pointers)
- [821. Shortest Distance to a Character](#p0821) (Array, String, Two Pointers)
- [942. DI String Match](#p0942) (Array, String, Two Pointers)
- [1023. Camelcase Matching](#p1023) (Array, String, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, String, Two Pointers)

---

## <a id="p0821"></a>821. Shortest Distance to a Character

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-distance-to-a-character/) · [Lời giải 4 ngôn ngữ](../../easy/0821-shortest-distance-to-a-character/) · **[▶ Xem hoạt hình](../../easy/0821-shortest-distance-to-a-character/animation.html)**

### Bài toán hỏi gì

Với mỗi vị trí của một chuỗi, tính khoảng cách tới lần xuất hiện gần nhất của một ký tự cho trước (ký tự này có trong chuỗi ít nhất một lần).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shortestToChar(s: string, c: string) → int[]`

```text
s = "loveleetcode", c = "e"
→ [3, 2, 1, 0, 1, 0, 0, 1, 2, 2, 1, 0]

s = "aaab", c = "b"
→ [3, 2, 1, 0]

s = "a", c = "a"
→ [0]
```

### Giải thích ví dụ

Chữ `e` nằm ở các chỉ số 3, 5, 6 và 11. Chẳng hạn chữ `l` ở chỉ số 0 cách `e` gần nhất 3 ô, chữ `t` ở chỉ số 7 cách `e` ở chỉ số 6 một ô, còn chữ `c` ở chỉ số 8 cách `e` gần nhất 2 ô.

### Giới hạn

- `1 ≤ s.length ≤ 10⁴`
- `s[i]` và `c` là chữ cái tiếng Anh viết thường
- Đảm bảo `c` xuất hiện ít nhất một lần trong `s`

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí, so với mọi vị trí chứa ký tự `c` và lấy khoảng cách nhỏ nhất: O(n · k), tệ nhất O(n²).
- **Câu hỏi then chốt:** lần xuất hiện gần nhất nằm ở đâu? Chỉ có thể là **gần nhất bên trái** hoặc **gần nhất bên phải**. Hai đại lượng này tách rời nhau và mỗi cái tính được bằng một lượt quét.
- Quét trái sang phải, nhớ vị trí `c` cuối cùng đã gặp: khoảng cách tới `c` bên trái là `i - last`. Quét phải sang trái tương tự cho phía phải, giữ giá trị nhỏ hơn.
- **Mẹo biên:** trước khi gặp `c` đầu tiên, đặt `last` ở một vị trí rất xa (ví dụ `-n` hoặc `2n`) để khoảng cách đủ lớn và lượt quét còn lại sẽ thắng.

### Kiến thức cần có trước

- Duyệt mảng hai chiều đi và về.
- Ý tưởng "mảng thông tin từ trái và từ phải", như trong [238. Product of Array Except Self](01-mang-va-bang-bam.md#p0238).

### Ý tưởng và sơ đồ

Hai lượt quét với `s = "abaaaab"`, `c = 'b'`:

```mermaid
flowchart TD
    A["Lượt trái → phải<br/>khoảng cách tới b bên trái<br/>[lớn, 0, 1, 2, 3, 4, 0]"] --> C["Lấy min từng vị trí"]
    B["Lượt phải → trái<br/>khoảng cách tới b bên phải<br/>[1, 0, 4, 3, 2, 1, 0]"] --> C
    C --> R(["[1, 0, 1, 2, 2, 1, 0]"])
```

Bước xử lý một vị trí trong lượt quét:

```mermaid
flowchart LR
    I["Vị trí i"] --> Q{"s[i] = c?"}
    Q -- "Có" --> U["last = i"]
    Q -- "Không" --> D["giữ last"]
    U --> W["ans[i] = khoảng cách tới last<br/>(lượt 2: lấy min)"]
    D --> W
```

### Các bước giải

1. Lượt 1: `last = -n`; duyệt `i` từ 0, gặp `c` thì `last = i`; ghi `ans[i] = i - last`.
2. Lượt 2: `last = 2n`; duyệt `i` từ cuối, gặp `c` thì `last = i`; ghi `ans[i] = min(ans[i], last - i)`.
3. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét tuyến tính.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Khi câu trả lời tại mỗi vị trí phụ thuộc vào "gần nhất bên trái" và "gần nhất bên phải", hãy **quét hai lượt** rồi kết hợp.
- Dùng giá trị lính canh ở xa để khỏi phải xử lý riêng trường hợp chưa gặp ký tự.
- Mẫu hai lượt này mở rộng lên lưới hai chiều (khoảng cách tới ô gần nhất) bằng BFS đa nguồn.

### Bài nâng cao gợi ý

- [135. Candy](11-tham-lam.md#p0135): hai lượt quét trái, phải với ràng buộc so sánh hàng xóm.
- [42. Trapping Rain Water](#p0042): chiều cao lớn nhất bên trái và bên phải, cùng mẫu kết hợp hai chiều.
- [542. 01 Matrix](14-do-thi-bfs-dfs.md#p0542): khoảng cách tới ô 0 gần nhất trên lưới, mở rộng lên hai chiều bằng BFS đa nguồn.

### Bài liên quan (cùng tag)

- [522. Longest Uncommon Subsequence II](#p0522) (Array, String, Two Pointers)
- [524. Longest Word in Dictionary through Deleting](#p0524) (Array, String, Two Pointers)
- [809. Expressive Words](#p0809) (Array, String, Two Pointers)
- [942. DI String Match](#p0942) (Array, String, Two Pointers)
- [1023. Camelcase Matching](#p1023) (Array, String, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, String, Two Pointers)

---

## <a id="p0825"></a>825. Friends Of Appropriate Ages

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/friends-of-appropriate-ages/) · [Lời giải 4 ngôn ngữ](../../medium/0825-friends-of-appropriate-ages/) · **[▶ Xem hoạt hình](../../medium/0825-friends-of-appropriate-ages/animation.html)**

### Bài toán hỏi gì

Mỗi người có tuổi từ 1 đến 120. Người x gửi lời mời kết bạn tới một người khác y, trừ khi y quá trẻ so với x (tuổi y không lớn hơn nửa tuổi x cộng 7), y lớn tuổi hơn x, hoặc y trên 100 trong khi x dưới 100. Đếm tổng số lời mời được gửi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numFriendRequests(ages: int[]) → int`

```text
ages = [16, 16]
→ 2

ages = [16, 17, 18]
→ 2

ages = [20, 30, 100, 110, 120]
→ 3
```

### Giải thích ví dụ

Người 16 tuổi chỉ bỏ qua những ai có tuổi không quá `16 / 2 + 7 = 15`. Hai người cùng 16 tuổi, lớn hơn mốc 15 và không ai già hơn ai, nên mỗi người gửi cho người kia một lời mời, tổng cộng 2.

### Giới hạn

- `n = ages.length`
- `1 ≤ n ≤ 2·10⁴`
- `1 ≤ ages[i] ≤ 120`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp người, O(n²). Với hàng chục nghìn người thì quá chậm.
- **Rút gọn điều kiện trước:** "y không lớn tuổi hơn x" đã bao luôn điều kiện thứ ba (y trên 100 mà x dưới 100 thì y lớn tuổi hơn x). Còn lại: x mời y khi và chỉ khi `tuổi(x) / 2 + 7 < tuổi(y) <= tuổi(x)`. Với tuổi nguyên, cận dưới là `floor(tuổi(x) / 2) + 7`.
- **Quan sát then chốt:** việc mời chỉ phụ thuộc vào **tuổi**, mà tuổi chỉ có 120 giá trị. Hãy đếm theo tuổi thay vì theo người: `count[a]` là số người tuổi `a`.
- Người tuổi `a` mời mọi người có tuổi trong **cửa sổ** `(floor(a/2) + 7, a]`. Đếm số người trong một khoảng tuổi bằng **tổng tiền tố** `prefix`, mỗi truy vấn O(1). Trừ 1 vì không ai tự mời mình (tuổi của chính họ luôn nằm trong cửa sổ khi cửa sổ khác rỗng).
- Cửa sổ rỗng khi `a < 15`, vì lúc đó `floor(a/2) + 7 >= a`.
- Cách khác: sắp xếp tuổi rồi dùng hai con trỏ hoặc tìm kiếm nhị phân cho mỗi người, O(n log n).

### Kiến thức cần có trước

- Đếm phân phối (counting sort) khi miền giá trị nhỏ.
- Tổng tiền tố để đếm phần tử trong một khoảng, như [303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303).
- Đơn giản hoá biểu thức logic: một điều kiện có thể bị điều kiện khác bao hàm.

### Ý tưởng và sơ đồ

Rút gọn điều kiện:

```mermaid
flowchart TD
    C["x mời y khi KHÔNG có điều nào:<br/>1) y <= x/2 + 7<br/>2) y > x<br/>3) y > 100 và x < 100"] --> S["(3) suy ra (2):<br/>bỏ được (3)"]
    S --> W(["x/2 + 7 < y <= x"])
```

Đếm theo tuổi với ví dụ `[16, 17, 18]`:

```mermaid
flowchart LR
    A16["tuổi 16<br/>cửa sổ (15, 16]<br/>1 người, trừ chính mình: 0"] --> T(["Tổng = 0 + 1 + 1 = 2"])
    A17["tuổi 17<br/>cửa sổ (15, 17]<br/>2 người, trừ mình: 1"] --> T
    A18["tuổi 18<br/>cửa sổ (16, 18]<br/>2 người, trừ mình: 1"] --> T
```

(17 mời 16, 18 mời 17; 18 không mời 16 vì 16 không lớn hơn 18/2 + 7 = 16.)

### Các bước giải

1. Đếm số người theo từng tuổi vào `count[1..120]`.
2. Tính `prefix[a] = count[1] + ... + count[a]`.
3. Với mỗi tuổi `a` từ 15 tới 120 có người, cộng `count[a] · (prefix[a] - prefix[floor(a/2) + 7] - 1)`.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n + A), với A = 120 giá trị tuổi.
- **Bộ nhớ:** O(A) cho hai mảng đếm và tiền tố.

### Sau bài này bạn nên biết

- Khi quan hệ giữa hai phần tử chỉ phụ thuộc vào **giá trị** và miền giá trị nhỏ, hãy gộp theo giá trị: O(n²) thành O(n + A).
- **Rút gọn điều kiện** trước khi code: một điều kiện thừa vừa tốn công vừa dễ gây sai.
- Cẩn thận phép chia lấy nguyên và dấu `<` hay `<=` ở biên cửa sổ; kiểm tra lại bằng ví dụ nhỏ như tuổi 14, 15, 16.

### Bài nâng cao gợi ý

- [1365. How Many Numbers Are Smaller Than the Current Number](01-mang-va-bang-bam.md#p1365): đếm phân phối và tổng tiền tố trên miền giá trị nhỏ.
- [274. H-Index](01-mang-va-bang-bam.md#p0274): H-index, cũng giải được bằng đếm phân phối thay cho sắp xếp.
- [881. Boats to Save People](#p0881): sắp xếp rồi hai con trỏ với điều kiện ghép cặp.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Sorting, Two Pointers)
- [658. Find K Closest Elements](#p0658) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p0826"></a>826. Most Profit Assigning Work

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/most-profit-assigning-work/) · [Lời giải 4 ngôn ngữ](../../medium/0826-most-profit-assigning-work/) · **[▶ Xem hoạt hình](../../medium/0826-most-profit-assigning-work/animation.html)**

### Bài toán hỏi gì

Có các công việc, mỗi việc có độ khó và lợi nhuận; có các công nhân, mỗi người có năng lực. Mỗi công nhân làm tối đa một việc có độ khó không vượt quá năng lực của mình, và một việc có thể được nhiều người cùng làm. Tìm tổng lợi nhuận lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxProfitAssignment(difficulty: int[], profit: int[], worker: int[]) → int`

```text
difficulty = [2, 4, 6, 8, 10]
profit = [10, 20, 30, 40, 50]
worker = [4, 5, 6, 7]
→ 100

difficulty = [85, 47, 57]
profit = [24, 66, 99]
worker = [40, 25, 25]
→ 0

difficulty = [5], profit = [7], worker = [5]
→ 7
```

### Giải thích ví dụ

Thợ có năng lực 4 và 5 làm được việc khó nhất là độ khó 4, lãi 20 mỗi người. Thợ có năng lực 6 và 7 làm được việc độ khó 6, lãi 30 mỗi người. Tổng lãi là `20 + 20 + 30 + 30 = 100`.

### Giới hạn

- `n = difficulty.length`
- `n = profit.length`
- `m = worker.length`
- `1 ≤ n, m ≤ 10⁴`
- `1 ≤ difficulty[i], profit[i], worker[i] ≤ 10⁵`

### Cách nghĩ

- **Điểm mấu chốt của đề:** một việc làm được nhiều lần, nên các công nhân **không tranh giành** nhau. Bài tách thành các bài độc lập: mỗi công nhân chọn việc lời nhất trong các việc mình làm được (tham lam cục bộ là tối ưu toàn cục).
- **Bẫy:** việc khó hơn **không chắc** lời hơn. "Việc khó nhất mình làm được" là sai; phải lấy **lợi nhuận lớn nhất trong mọi việc có độ khó <= năng lực**.
- **Ngây thơ:** mỗi công nhân duyệt hết các việc, O(n · m).
- **Quan sát:** đại lượng "lợi nhuận tốt nhất với năng lực `w`" chỉ **tăng** khi `w` tăng. Sắp xếp việc theo độ khó, sắp xếp công nhân theo năng lực, rồi quét: một con trỏ trên danh sách việc chỉ tiến về phía trước, nạp dần các việc làm được vào biến `best`.
- Cách thay thế: tính mảng max tiền tố của lợi nhuận trên các việc đã sắp xếp, rồi với mỗi công nhân tìm kiếm nhị phân.

### Kiến thức cần có trước

- Sắp xếp theo khóa, ghép cặp (độ khó, lợi nhuận).
- Kỹ thuật hai con trỏ trên hai dãy đã sắp xếp, như [88. Merge Sorted Array](#p0088).
- Lập luận tham lam: khi nào các lựa chọn độc lập với nhau.

### Ý tưởng và sơ đồ

Ví dụ việc (độ khó, lời) = `(2,10) (4,20) (6,30) (8,40) (10,50)`, công nhân `[4, 5, 6, 7]`:

```mermaid
flowchart LR
    W4["năng lực 4<br/>nạp (2,10) (4,20)<br/>best = 20"] --> W5["năng lực 5<br/>không nạp thêm<br/>best = 20"]
    W5 --> W6["năng lực 6<br/>nạp (6,30)<br/>best = 30"]
    W6 --> W7["năng lực 7<br/>không nạp thêm<br/>best = 30"]
    W7 --> T(["Tổng = 20 + 20 + 30 + 30 = 100"])
```

Vòng lặp chính:

```mermaid
flowchart TD
    S["Công nhân kế tiếp (năng lực w)"] --> Q{"j < số việc và<br/>độ khó[j] <= w?"}
    Q -- "Có" --> U["best = max(best, lời[j])<br/>j += 1"]
    U --> Q
    Q -- "Không" --> A["total += best"]
    A --> S
```

### Các bước giải

1. Ghép (độ khó, lợi nhuận) và sắp xếp theo độ khó; sắp xếp công nhân theo năng lực.
2. Đặt `best = 0`, `j = 0`, `total = 0`.
3. Với mỗi công nhân theo năng lực tăng dần: tiến `j` khi việc thứ `j` còn làm được, cập nhật `best`.
4. Cộng `best` vào `total` (bằng 0 nếu chưa làm được việc nào).
5. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n log n + m log m) cho việc sắp xếp; phần quét là O(n + m).
- **Bộ nhớ:** O(n + m) cho các bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Đọc kỹ đề để biết tài nguyên có **dùng chung** được không; nếu có, bài thường tách thành các bài độc lập.
- Khi nhiều truy vấn cần "max trên các phần tử có khóa <= q", hãy **sắp xếp cả truy vấn** rồi quét một lượt (xử lý ngoại tuyến), hoặc dùng max tiền tố + tìm kiếm nhị phân.
- Đừng ngầm giả định độ khó và lợi nhuận đồng biến.

### Bài nâng cao gợi ý

- [455. Assign Cookies](#p0455): ghép cặp tham lam trên hai dãy đã sắp xếp, nhưng mỗi bánh chỉ dùng một lần.
- [2070. Most Beautiful Item for Each Query](08-tim-kiem-nhi-phan.md#p2070): cùng mẫu max tiền tố theo khóa, trả lời từng truy vấn.
- [1235. Maximum Profit in Job Scheduling](10-quy-hoach-dong.md#p1235): khi các việc chiếm thời gian và không được chồng lên nhau, phải dùng DP + tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2071. Maximum Number of Tasks You Can Assign](08-tim-kiem-nhi-phan.md#p2071) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2576. Find the Maximum Number of Marked Indices](11-tham-lam.md#p2576) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [3633. Earliest Finish Time for Land and Water Rides I](#p3633) (Array, Binary Search, Greedy, Sorting, Two Pointers)

---

## <a id="p0832"></a>832. Flipping an Image

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Bit Manipulation, Matrix, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/flipping-an-image/) · [Lời giải 4 ngôn ngữ](../../easy/0832-flipping-an-image/) · **[▶ Xem hoạt hình](../../easy/0832-flipping-an-image/animation.html)**

### Bài toán hỏi gì

Cho một ma trận vuông chỉ gồm 0 và 1. Lật từng hàng theo chiều ngang (đảo trái phải), rồi đổi mọi 0 thành 1 và mọi 1 thành 0. Trả về ma trận kết quả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `flipAndInvertImage(image: int[][]) → int[][]`

```text
image = [[1, 1, 0], [1, 0, 1], [0, 0, 0]]
→ [[1, 0, 0], [0, 1, 0], [1, 1, 1]]

image = [[1, 1, 0, 0], [1, 0, 0, 1], [0, 1, 1, 1], [1, 0, 1, 0]]
→ [[1, 1, 0, 0], [0, 1, 1, 0], [0, 0, 0, 1], [1, 0, 1, 0]]

image = [[0]]
→ [[1]]
```

### Giải thích ví dụ

Hàng đầu `[1, 1, 0]` đảo trái phải thành `[0, 1, 1]`, đổi 0 và 1 cho nhau thì được `[1, 0, 0]`. Hàng hai `[1, 0, 1]` đảo vẫn như cũ rồi đổi thành `[0, 1, 0]`, hàng ba toàn 0 trở thành `[1, 1, 1]`.

### Giới hạn

- `n = image.length`
- `n = image[i].length`
- `1 ≤ n ≤ 20`
- `image[i][j]` là `0` hoặc `1`

### Cách nghĩ

- **Cách thẳng:** đảo từng hàng, rồi đi một lượt nữa để đảo bit. Đúng và đã O(n²); câu hỏi chỉ là làm gọn hơn.
- **Quan sát:** cả hai thao tác đều chỉ tác động trong **một hàng**, và ô `j` sau khi lật nhận giá trị của ô `n-1-j`. Vậy giá trị cuối của ô `j` là `1 - row[n-1-j]`, có thể ghi một lần.
- **Hai con trỏ:** `lo` từ trái, `hi` từ phải. Hai ô đổi chỗ cho nhau và cùng bị đảo bit. Khi độ dài lẻ, hai con trỏ gặp nhau ở ô giữa: ô đó không di chuyển nhưng vẫn phải đảo đúng **một** lần. Điều kiện `lo <= hi` (có dấu bằng) lo trọn trường hợp này.
- Đảo bit bằng `x ^ 1`: XOR với 1 biến 0 thành 1 và 1 thành 0.
- Mẹo nhỏ đáng biết: nếu `row[lo] ≠ row[hi]` thì sau khi đổi chỗ và đảo bit, cả hai ô **giữ nguyên**; chỉ khi chúng bằng nhau mới cần đảo cả hai.

### Kiến thức cần có trước

- Đảo mảng bằng hai con trỏ ([344. Reverse String](#p0344)).
- Phép XOR trên bit.
- Duyệt ma trận theo hàng ([48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048)).

### Ý tưởng và sơ đồ

Hàng `[1, 1, 0]`:

```mermaid
flowchart LR
    S["[1, 1, 0]<br/>lo = 0, hi = 2"] -- "đổi chỗ và đảo: 0^1, 1^1" --> A["[1, 1, 0]<br/>lo = 1, hi = 1"]
    A -- "ô giữa: 1^1" --> B["[1, 0, 0]"]
    B --> R(["Kết quả hàng [1, 0, 0]"])
```

Ô 0 nhận `0 ^ 1 = 1`, ô 2 nhận `1 ^ 1 = 0`, nên nhìn bề ngoài hai đầu không đổi; ô giữa bị đảo thành 0.

### Các bước giải

1. Với mỗi hàng, đặt `lo = 0`, `hi = n - 1`.
2. Khi `lo <= hi`: gán `row[lo] = old_hi ^ 1` và `row[hi] = old_lo ^ 1`; rồi `lo++`, `hi--`.
3. Trả về ma trận (đã sửa tại chỗ).

### Độ phức tạp

- **Thời gian:** O(n²), mỗi ô được xử lý một lần.
- **Bộ nhớ:** O(1) thêm.

### Sau bài này bạn nên biết

- Gộp nhiều phép biến đổi độc lập thành một lượt khi biết công thức của giá trị cuối.
- Với hai con trỏ đi vào giữa, nghĩ kỹ `lo < hi` hay `lo <= hi`: phần tử giữa có cần xử lý không?
- `x ^ 1` là cách đảo bit 0/1 gọn và nhanh.
- Khi hoán đổi đồng thời, phải lưu giá trị cũ trước khi ghi đè (trừ khi ngôn ngữ hỗ trợ gán bộ đôi).

### Bài nâng cao gợi ý

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048): xoay ma trận bằng chuyển vị rồi lật hàng.
- [867. Transpose Matrix](12-ma-tran-khoang-mo-phong.md#p0867): một phép biến đổi ma trận cơ bản khác.
- [1886. Determine Whether Matrix Can Be Obtained By Rotation](05-toan-va-bit.md#p1886): kết hợp các phép xoay và so sánh ma trận.

### Bài liên quan (cùng tag)

- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Matrix, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Matrix, Simulation)
- [287. Find the Duplicate Number](#p0287) (Array, Bit Manipulation, Two Pointers)
- [289. Game of Life](12-ma-tran-khoang-mo-phong.md#p0289) (Array, Matrix, Simulation)
- [498. Diagonal Traverse](12-ma-tran-khoang-mo-phong.md#p0498) (Array, Matrix, Simulation)
- [566. Reshape the Matrix](12-ma-tran-khoang-mo-phong.md#p0566) (Array, Matrix, Simulation)

---

## <a id="p0844"></a>844. Backspace String Compare

**Độ khó:** Dễ · **Tag:** Two Pointers, String, Stack, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/backspace-string-compare/) · [Lời giải 4 ngôn ngữ](../../easy/0844-backspace-string-compare/) · **[▶ Xem hoạt hình](../../easy/0844-backspace-string-compare/animation.html)**

### Bài toán hỏi gì

Hai chuỗi được gõ vào một trình soạn thảo, trong đó ký tự `#` là phím xóa lùi (xóa ký tự ngay trước, nếu có). Hỏi văn bản cuối cùng của hai chuỗi có giống nhau không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `backspaceCompare(s: string, t: string) → bool`

```text
s = "ab#c", t = "ad#c"
→ true

s = "ab##", t = "c#d#"
→ true

s = "a#c", t = "b"
→ false
```

### Giải thích ví dụ

Trong `"ab#c"`, dấu `#` xóa chữ `b`, còn lại `"ac"`. Trong `"ad#c"`, dấu `#` xóa chữ `d`, cũng còn `"ac"`. Hai văn bản cuối cùng giống nhau nên trả về `true`.

### Giới hạn

- `1 ≤ s.length, t.length ≤ 200`
- `s` và `t` chỉ gồm chữ cái viết thường và ký tự `'#'`

### Cách nghĩ

- **Ngây thơ:** mô phỏng việc gõ phím bằng một **ngăn xếp**: gặp chữ thì đẩy vào, gặp `#` thì bật ra (nếu ngăn xếp không rỗng). Làm cho cả hai chuỗi rồi so sánh. Thời gian O(n + m), bộ nhớ O(n + m). Hoàn toàn chấp nhận được.
- **Câu hỏi nâng cấp:** có làm được với bộ nhớ O(1) không? Khó khăn là khi đọc từ trái sang phải, ta chưa biết một chữ cái có bị xóa về sau hay không.
- **Quan sát then chốt:** đọc **từ phải sang trái** thì mọi thứ rõ ràng. Một dấu `#` gặp khi đi lùi nghĩa là "chữ cái thật tiếp theo bên trái sẽ bị bỏ". Vậy ta chỉ cần một biến đếm `skip`: gặp `#` thì `skip++`, gặp chữ khi `skip > 0` thì bỏ qua và `skip--`, gặp chữ khi `skip == 0` thì đó là ký tự **còn sống**.
- Từ đó dùng **hai con trỏ** chạy lùi trên hai chuỗi: mỗi bước tìm ký tự còn sống tiếp theo ở mỗi chuỗi, so sánh; khác thì trả về false.
- **Điều kiện dừng tinh tế:** nếu một chuỗi hết ký tự sống mà chuỗi kia vẫn còn, hai văn bản khác nhau. Chỉ bằng nhau khi **cả hai cùng hết**.

### Kiến thức cần có trước

- Ngăn xếp và bài kiểu mô phỏng, ví dụ [20. Valid Parentheses](07-ngan-xep.md#p0020).
- Kỹ thuật hai con trỏ, đặc biệt là duyệt **từ cuối mảng** như trong [88. Merge Sorted Array](#p0088).

### Ý tưởng và sơ đồ

Cách tìm ký tự còn sống tiếp theo khi đi lùi:

```mermaid
flowchart TD
    A["Con trỏ i, skip = 0"] --> Q0{"i < 0?"}
    Q0 -- "Có" --> NONE(["Hết: trả về -1"])
    Q0 -- "Không" --> Q1{"text[i] == '#'?"}
    Q1 -- "Có" --> S1["skip++, i--"] --> Q0
    Q1 -- "Không" --> Q2{"skip > 0?"}
    Q2 -- "Có" --> S2["skip--, i-- (chữ này bị xóa)"] --> Q0
    Q2 -- "Không" --> OK(["Ký tự còn sống tại i"])
```

Lần theo `s = "ab#c"`, `t = "ad#c"`:

```mermaid
flowchart LR
    A["s: c (i=3)<br/>t: c (j=3)<br/>bằng nhau"] --> B["s: '#' xóa b → a (i=0)<br/>t: '#' xóa d → a (j=0)<br/>bằng nhau"]
    B --> C["cả hai hết (-1, -1)"]
    C --> R(["true"])
```

### Các bước giải

1. Đặt `i`, `j` ở cuối hai chuỗi.
2. Dời mỗi con trỏ sang trái tới ký tự còn sống tiếp theo (dùng biến đếm `skip`).
3. Nếu một trong hai con trỏ đã ra ngoài: trả về true khi và chỉ khi cả hai đều ra ngoài.
4. Nếu hai ký tự khác nhau, trả về false; ngược lại lùi cả hai con trỏ một bước và lặp lại.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi con trỏ chỉ đi sang trái.
- **Bộ nhớ:** O(1), không dựng chuỗi kết quả.

### Sau bài này bạn nên biết

- Khi một thao tác **ảnh hưởng tới phần phía trước** (xóa lùi, hủy bỏ), duyệt ngược thường biến nó thành một bộ đếm đơn giản.
- Lời giải ngăn xếp luôn là bước đầu an toàn; tối ưu bộ nhớ là bước thứ hai.
- Bẫy: `#` ở đầu chuỗi (xóa khi không có gì) không làm gì cả; nhiều `#` liên tiếp xóa nhiều chữ; và đừng quên trường hợp một chuỗi hết trước.

### Bài nâng cao gợi ý

- [1047. Remove All Adjacent Duplicates In String](07-ngan-xep.md#p1047): cũng mô phỏng bằng ngăn xếp, ký tự mới "triệt tiêu" ký tự trước.
- [71. Simplify Path](07-ngan-xep.md#p0071): rút gọn đường dẫn, `..` đóng vai trò như phím xóa lùi.
- [856. Score of Parentheses](04-xu-ly-chuoi.md#p0856): một bài dấu ngoặc khác, cũng thay ngăn xếp bằng một biến đếm.

### Bài liên quan (cùng tag)

- [1910. Remove All Occurrences of a Substring](07-ngan-xep.md#p1910) (Simulation, Stack, String)
- [1963. Minimum Number of Swaps to Make the String Balanced](07-ngan-xep.md#p1963) (Stack, String, Two Pointers)
- [2000. Reverse Prefix of Word](01-mang-va-bang-bam.md#p2000) (Stack, String, Two Pointers)
- [2109. Adding Spaces to a String](04-xu-ly-chuoi.md#p2109) (Simulation, String, Two Pointers)
- [2211. Count Collisions on a Road](07-ngan-xep.md#p2211) (Simulation, Stack, String)
- [2296. Design a Text Editor](15-thiet-ke-cau-truc-du-lieu.md#p2296) (Simulation, Stack, String)

---

## <a id="p0845"></a>845. Longest Mountain in Array

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Dynamic Programming, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-mountain-in-array/) · [Lời giải 4 ngôn ngữ](../../medium/0845-longest-mountain-in-array/) · **[▶ Xem hoạt hình](../../medium/0845-longest-mountain-in-array/animation.html)**

### Bài toán hỏi gì

Một "ngọn núi" là một đoạn con liên tiếp dài ít nhất 3 phần tử, tăng ngặt lên tới một đỉnh rồi giảm ngặt xuống. Tìm độ dài ngọn núi dài nhất trong mảng, không có thì trả về 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestMountain(arr: int[]) → int`

```text
arr = [2, 1, 4, 7, 3, 2, 5]
→ 5

arr = [2, 2, 2]
→ 0

arr = [1]
→ 0
```

### Giải thích ví dụ

Đoạn `[1, 4, 7, 3, 2]` tăng ngặt từ 1 lên đỉnh 7 rồi giảm ngặt xuống 2, dài 5 phần tử. Không thể kéo dài thêm vì số 2 ở đầu mảng lớn hơn 1, còn số 5 ở cuối lại lớn hơn 2.

### Giới hạn

- `1 ≤ arr.length ≤ 10⁴`
- `0 ≤ arr[i] ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn con rồi kiểm tra có phải núi không: O(n²) đoạn, mỗi đoạn kiểm tra O(n), tổng O(n³). Hoặc thử mỗi vị trí làm đỉnh rồi lan sang hai bên: O(n²).
- **Cách nhìn thứ nhất (DP hai chiều):** với mỗi `i`, tính `up[i]` = số bước tăng liên tiếp kết thúc tại `i` (nhìn từ trái) và `down[i]` = số bước giảm liên tiếp bắt đầu tại `i` (nhìn từ phải). Nếu cả hai đều dương, `i` là đỉnh của một núi dài `up[i] + down[i] + 1`. O(n) thời gian, O(n) bộ nhớ.
- **Cách nhìn thứ hai (một lượt, O(1) bộ nhớ):** mỗi ngọn núi gồm **một đoạn leo tối đa** nối với **một đoạn xuống tối đa**. Hai ngọn núi kề nhau chỉ có thể chung nhau **chân** (điểm thấp nhất cuối dốc xuống là điểm đầu của dốc lên kế tiếp). Vậy ta đứng ở một chân trái, leo hết mức, rồi xuống hết mức; nếu cả hai pha đều có ít nhất một bước, ta có một ngọn núi. Lần tìm tiếp theo bắt đầu ngay tại chỗ vừa dừng.
- **Đoạn phẳng phá núi:** hai phần tử bằng nhau không thuộc dốc lên cũng không thuộc dốc xuống. Khi gặp đoạn phẳng (hoặc không leo được), chỉ cần bước sang phải một ô.

### Kiến thức cần có trước

- Duyệt mảng với con trỏ chạy (hai con trỏ cùng chiều).
- Khái niệm dãy tăng ngặt, giảm ngặt.
- Tư duy DP "kéo dài chuỗi liên tiếp" như trong [53. Maximum Subarray](10-quy-hoach-dong.md#p0053).

### Ý tưởng và sơ đồ

Máy trạng thái khi đi từ một chân trái `base`:

```mermaid
stateDiagram-v2
    [*] --> Chan: base
    Chan --> Leo: arr[i] < arr[i+1]
    Chan --> BoQua: không leo được
    Leo --> Leo: còn tăng
    Leo --> Xuong: arr[i] > arr[i+1]
    Leo --> BoQua: phẳng hoặc hết mảng
    Xuong --> Xuong: còn giảm
    Xuong --> GhiNhan: hết dốc xuống
    GhiNhan --> [*]: base = chỗ dừng
    BoQua --> [*]: base = max(chỗ dừng, base + 1)
```

Lần theo `[2, 1, 4, 7, 3, 2, 5]`:

```mermaid
flowchart LR
    A["base=0 (2)<br/>không leo được"] --> B["base=1 (1)<br/>leo 1→4→7<br/>xuống 7→3→2"]
    B --> C["núi [1..5]<br/>dài 5"]
    C --> D["base=5 (2)<br/>leo 2→5, hết mảng<br/>không có dốc xuống"]
    D --> R(["Kết quả 5"])
```

### Các bước giải

1. `base = 0`, `best = 0`.
2. Từ `end = base`: nếu phần tử sau lớn hơn, leo khi còn tăng ngặt.
3. Sau khi leo, nếu phần tử sau nhỏ hơn, xuống khi còn giảm ngặt và cập nhật `best = max(best, end - base + 1)`.
4. Đặt `base = max(end, base + 1)` và lặp tới cuối mảng.

### Độ phức tạp

- **Thời gian:** O(n), `base` chỉ tiến về phía trước và mỗi phần tử được đi qua một số lần hữu hạn.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"phân đoạn mảng theo hình dạng"**: tách mảng thành các đoạn leo, xuống, phẳng và xử lý từng đoạn một lần.
- Bài nào có lời giải DP `up[]`/`down[]` thường cũng có phiên bản một lượt O(1) bộ nhớ, vì mỗi giá trị chỉ phụ thuộc giá trị kề.
- Bẫy: đoạn chỉ tăng (không có dốc xuống) hoặc chỉ giảm **không** phải núi; đoạn phẳng ở đỉnh cũng phá núi; độ dài tối thiểu là 3.
- Cẩn thận vòng lặp vô hạn: nếu không leo được thì phải tự bước `base + 1`.

### Bài nâng cao gợi ý

- [852. Peak Index in a Mountain Array](08-tim-kiem-nhi-phan.md#p0852): cả mảng là một núi, tìm đỉnh trong O(log n).
- [941. Valid Mountain Array](#p0941): kiểm tra cả mảng có phải một núi, cùng kỹ thuật leo rồi xuống.
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671): núi không cần liên tiếp, dùng dãy con tăng dài nhất từ hai phía.
- [42. Trapping Rain Water](#p0042): một bài khác về "địa hình" mảng, nhìn từ hai phía.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](#p0042) (Array, Dynamic Programming, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, Dynamic Programming, Two Pointers)
- [1537. Get the Maximum Score](#p1537) (Array, Dynamic Programming, Two Pointers)
- [1755. Closest Subsequence Sum](10-quy-hoach-dong.md#p1755) (Array, Dynamic Programming, Two Pointers)
- [2035. Partition Array Into Two Arrays to Minimize Sum Difference](09-quay-lui.md#p2035) (Array, Dynamic Programming, Two Pointers)
- [2110. Number of Smooth Descent Periods of a Stock](01-mang-va-bang-bam.md#p2110) (Array, Dynamic Programming, Two Pointers)

---

## <a id="p0876"></a>876. Middle of the Linked List

**Độ khó:** Dễ · **Tag:** Linked List, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/middle-of-the-linked-list/) · [Lời giải 4 ngôn ngữ](../../easy/0876-middle-of-the-linked-list/) · **[▶ Xem hoạt hình](../../easy/0876-middle-of-the-linked-list/animation.html)**

### Bài toán hỏi gì

Cho đầu một danh sách liên kết đơn, trả về nút ở giữa. Nếu số nút chẵn thì có hai nút giữa, và ta lấy nút **thứ hai**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `middleNode(head: ListNode) → ListNode`

```text
head = [1, 2, 3, 4, 5]
→ [3, 4, 5]

head = [1, 2, 3, 4, 5, 6]
→ [4, 5, 6]

head = [1]
→ [1]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Danh sách có 5 nút nên nút giữa là nút thứ ba, mang giá trị 3; kết quả in ra từ nút đó tới cuối là `[3, 4, 5]`. Ở ví dụ thứ hai có 6 nút, hai nút giữa là 3 và 4, ta lấy nút thứ hai là 4.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[1, 100]`
- `1 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Ngây thơ:** đi một lượt để đếm `n` nút, rồi đi lại `n / 2` bước. Hai lượt, O(n) thời gian, O(1) bộ nhớ: hoàn toàn chấp nhận được.
- **Câu hỏi hay hơn:** *làm sao biết đâu là giữa khi chưa biết độ dài?* Hãy cho hai người cùng xuất phát: một người đi một bước, người kia đi hai bước mỗi lượt. Khi người nhanh tới cuối, người chậm vừa đi được nửa đường.
- Đó là kỹ thuật **con trỏ chậm và nhanh** (slow/fast pointers), chỉ cần một lượt. Kỹ thuật này quan trọng vì nó là viên gạch của nhiều bài khác: tìm chu trình, tách đôi danh sách để sắp xếp trộn, kiểm tra palindrome trên danh sách.
- Điểm cần nghĩ kỹ là **điều kiện dừng**, vì nó quyết định lấy nút giữa thứ nhất hay thứ hai.

### Kiến thức cần có trước

- Duyệt danh sách liên kết, xem [206. Reverse Linked List](06-danh-sach-lien-ket.md#p0206).
- Ý tưởng hai con trỏ với tốc độ khác nhau, như trong [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141).

### Ý tưởng và sơ đồ

Với vòng lặp `while fast and fast.next`, xét danh sách `1 → 2 → 3 → 4 → 5 → 6`:

```mermaid
flowchart LR
    A["slow = 1, fast = 1"] --> B["slow = 2, fast = 3"]
    B --> C["slow = 3, fast = 5"]
    C --> D["slow = 4, fast = null"]
    D --> R(["Trả về nút 4<br/>(nút giữa thứ hai)"])
```

Với 5 nút `1 → ... → 5`, vòng lặp dừng khi `fast` ở nút 5 (không còn `fast.next`), lúc đó `slow` ở nút 3.

Điều kiện dừng quyết định nút nào được chọn:

```mermaid
flowchart TD
    Q{"Muốn nút giữa nào<br/>khi n chẵn?"} -- "thứ hai" --> A["while fast and fast.next"]
    Q -- "thứ nhất" --> B["while fast.next and fast.next.next"]
```

### Các bước giải

1. `slow = fast = head`.
2. Khi `fast` và `fast.next` còn tồn tại: `slow` tiến 1 bước, `fast` tiến 2 bước.
3. Trả về `slow`.

### Độ phức tạp

- **Thời gian:** O(n), `fast` đi hết danh sách một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Con trỏ chậm/nhanh tìm điểm giữa trong một lượt mà không cần biết độ dài.
- Thử điều kiện dừng trên danh sách 1, 2, 3, 4 nút để chắc chắn lấy đúng nút giữa mong muốn.
- Biến thể chọn nút giữa thứ nhất rất hay dùng khi cần **cắt đôi** danh sách (ví dụ sắp xếp trộn).

### Bài nâng cao gợi ý

- [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141) và [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142): cùng kỹ thuật chậm/nhanh để phát hiện và tìm điểm vào chu trình.
- [143. Reorder List](06-danh-sach-lien-ket.md#p0143): tìm giữa, đảo nửa sau, rồi trộn xen kẽ.
- [234. Palindrome Linked List](06-danh-sach-lien-ket.md#p0234): tìm giữa và đảo nửa sau để so sánh với O(1) bộ nhớ.
- [148. Sort List](06-danh-sach-lien-ket.md#p0148): sắp xếp trộn trên danh sách, cần tách đôi bằng con trỏ chậm/nhanh.

### Bài liên quan (cùng tag)

- [19. Remove Nth Node From End of List](06-danh-sach-lien-ket.md#p0019) (Linked List, Two Pointers)
- [61. Rotate List](06-danh-sach-lien-ket.md#p0061) (Linked List, Two Pointers)
- [82. Remove Duplicates from Sorted List II](06-danh-sach-lien-ket.md#p0082) (Linked List, Two Pointers)
- [86. Partition List](06-danh-sach-lien-ket.md#p0086) (Linked List, Two Pointers)
- [141. Linked List Cycle](06-danh-sach-lien-ket.md#p0141) (Linked List, Two Pointers)
- [142. Linked List Cycle II](06-danh-sach-lien-ket.md#p0142) (Linked List, Two Pointers)

---

## <a id="p0881"></a>881. Boats to Save People

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting, Timsort · [Đề bài trên LeetCode](https://leetcode.com/problems/boats-to-save-people/) · [Lời giải 4 ngôn ngữ](../../medium/0881-boats-to-save-people/) · **[▶ Xem hoạt hình](../../medium/0881-boats-to-save-people/animation.html)**

### Bài toán hỏi gì

Mỗi chiếc thuyền chở tối đa **hai người** và tổng cân nặng không vượt quá `limit` (không ai nặng hơn `limit`). Cho cân nặng của mọi người, tìm số thuyền ít nhất để chở hết.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numRescueBoats(people: int[], limit: int) → int`

```text
people = [1, 2], limit = 3
→ 1

people = [3, 2, 2, 1], limit = 3
→ 3

people = [3, 5, 3, 4], limit = 5
→ 4
```

### Giải thích ví dụ

Ở ví dụ thứ hai, người nặng 3 phải đi một mình, một người nặng 2 đi cùng người nặng 1 (vừa đúng 3), người nặng 2 còn lại đi riêng. Hai người nặng 2 không thể chung thuyền vì `2 + 2 = 4 > 3`, nên cần 3 thuyền.

### Giới hạn

- `1 ≤ people.length ≤ 5·10⁴`
- `1 ≤ people[i] ≤ limit ≤ 3·10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách ghép cặp: số cách ghép tăng theo giai thừa. Không khả thi.
- **Câu hỏi then chốt:** *ai là người "khó xếp" nhất?* Người **nặng nhất**: ít người ghép được với họ nhất. Họ chắc chắn cần một thuyền ngay bây giờ (sớm hay muộn cũng vậy), câu hỏi chỉ là có ai đi cùng không.
- Nếu người nặng nhất có thể đi cùng ai đó, ứng viên tốt nhất là **người nhẹ nhất**: nếu ngay cả người nhẹ nhất cũng không vừa thì không ai vừa, người nặng đi một mình.
- Vì sao ghép với người nhẹ nhất không bao giờ thiệt? **Lập luận trao đổi:** giả sử một lời giải tối ưu cho người nặng nhất `H` đi cùng `X`, còn người nhẹ nhất `L` đi cùng `Y` (hoặc đi một mình). Đổi chỗ `X` và `L`: thuyền thứ nhất `H + L <= H + X <= limit`; thuyền thứ hai `X + Y <= X + H <= limit` vì `Y <= H`. Số thuyền không đổi, nên luôn có lời giải tối ưu ghép `H` với `L`. (Nếu `H` đi một mình mà `L` vừa thuyền với `H`, chuyển `L` sang thuyền của `H` cũng không làm tăng số thuyền.)
- Sắp xếp rồi dùng **hai con trỏ** ở hai đầu là cách cài đặt tự nhiên của chiến lược này.

### Kiến thức cần có trước

- Sắp xếp và kỹ thuật hai con trỏ từ hai đầu, như [167. Two Sum II - Input Array Is Sorted](#p0167).
- Tư duy tham lam và lập luận trao đổi.

### Ý tưởng và sơ đồ

Ví dụ `people = [3, 2, 2, 1]`, `limit = 3`, sau khi sắp xếp là `[1, 2, 2, 3]`:

```mermaid
flowchart LR
    A["i = 1, j = 3<br/>1 + 3 = 4 > 3<br/>3 đi một mình"] --> B["i = 1, j = 2<br/>1 + 2 = 3 ≤ 3<br/>ghép (1, 2)"]
    B --> C["i = 2, j = 2<br/>cùng một người<br/>2 đi một mình"]
    C --> R(["3 thuyền"])
```

Mỗi vòng lặp luôn tiễn người nặng nhất:

```mermaid
flowchart TD
    S["i = 0, j = n - 1, boats = 0"] --> Q{"i ≤ j?"}
    Q -- "Không" --> R(["Trả về boats"])
    Q -- "Có" --> C{"people[i] + people[j] ≤ limit?"}
    C -- "Có" --> P["i += 1 (người nhẹ đi cùng)"] --> J["j -= 1, boats += 1"]
    C -- "Không" --> J
    J --> Q
```

### Các bước giải

1. Sắp xếp cân nặng tăng dần.
2. `i = 0`, `j = n - 1`, `boats = 0`.
3. Khi `i <= j`: nếu `people[i] + people[j] <= limit` thì tăng `i`; luôn giảm `j` và tăng `boats`.
4. Trả về `boats`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần hai con trỏ chỉ O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Trong bài ghép cặp có giới hạn tổng, hãy xử lý **phần tử cực đoan** trước (nặng nhất) và ghép nó với phần tử "dễ dãi" nhất (nhẹ nhất).
- Mỗi thuyền chỉ hai người là điều kiện làm cho tham lam đúng; nếu thuyền chở nhiều người thì bài trở thành bin packing, khó hơn nhiều.
- Điều kiện `i <= j` (không phải `<`) để người cuối cùng còn lại cũng được tính một thuyền.

### Bài nâng cao gợi ý

- [11. Container With Most Water](#p0011): hai con trỏ từ hai đầu, lập luận "bỏ đầu nào là an toàn".
- [1679. Max Number of K-Sum Pairs](01-mang-va-bang-bam.md#p1679): ghép cặp có tổng đúng bằng k bằng sắp xếp và hai con trỏ.
- [455. Assign Cookies](#p0455): ghép tham lam giữa hai danh sách đã sắp xếp.
- [167. Two Sum II - Input Array Is Sorted](#p0167): bài hai con trỏ cơ bản trên mảng đã sắp xếp.

### Bài liên quan (cùng tag)

- [455. Assign Cookies](#p0455) (Array, Greedy, Sorting, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Greedy, Sorting, Two Pointers)
- [870. Advantage Shuffle](11-tham-lam.md#p0870) (Array, Greedy, Sorting, Two Pointers)
- [948. Bag of Tokens](#p0948) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p0896"></a>896. Monotonic Array

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/monotonic-array/) · [Lời giải 4 ngôn ngữ](../../easy/0896-monotonic-array/) · **[▶ Xem hoạt hình](../../easy/0896-monotonic-array/animation.html)**

### Bài toán hỏi gì

Kiểm tra một mảng có **đơn điệu** không: hoặc không bao giờ giảm, hoặc không bao giờ tăng. Hai phần tử liền nhau bằng nhau thì chấp nhận ở cả hai chiều.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isMonotonic(nums: int[]) → bool`

```text
nums = [1, 2, 2, 3]
→ true

nums = [6, 5, 4, 4]
→ true

nums = [1, 3, 2]
→ false
```

### Giải thích ví dụ

Dãy `1, 2, 2, 3` không có chỗ nào đi xuống, hai số 2 bằng nhau vẫn được chấp nhận, nên trả về `true`. Ở ví dụ thứ ba, `[1, 3, 2]` tăng từ 1 lên 3 rồi lại giảm xuống 2 nên không đơn điệu.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁵ ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Cách thường gặp:** nhìn hai phần tử đầu để đoán chiều, rồi kiểm tra cả mảng theo chiều đó. Vướng ngay khi đầu mảng là một đoạn **bằng nhau** (`[2, 2, 3, 1]`): chưa biết chiều, phải tìm cặp khác nhau đầu tiên. Logic rẽ nhánh dễ sai.
- **Ý tưởng gọn hơn: giữ cả hai giả thuyết.** Đặt hai cờ `up` (có thể vẫn là không giảm) và `down` (có thể vẫn là không tăng), ban đầu đều đúng.
  - Gặp một bước **tăng**: mảng không thể là không tăng, tắt `down`.
  - Gặp một bước **giảm**: tắt `up`.
  - Bước bằng nhau không ảnh hưởng gì.
- Cuối cùng mảng đơn điệu nếu ít nhất một giả thuyết còn sống. Không cần biết trước chiều, không cần xử lý riêng đoạn bằng nhau.
- Có thể dừng sớm khi cả hai cờ đều tắt.

### Kiến thức cần có trước

- Duyệt mảng theo cặp phần tử liền kề.
- Phép logic `hoặc`, `và` trên cờ boolean.

### Ý tưởng và sơ đồ

Với `[1, 3, 2]`:

```mermaid
flowchart LR
    S["up = đúng<br/>down = đúng"] --> A["1 → 3: tăng<br/>down = sai"]
    A --> B["3 → 2: giảm<br/>up = sai"]
    B --> R(["up hoặc down = sai"])
```

Với `[2, 2, 3]`: bước đầu bằng nhau (không đổi gì), bước sau tăng (tắt `down`), còn `up` nên trả về đúng.

```mermaid
flowchart TD
    P["Cặp (nums[i-1], nums[i])"] --> Q1{"nums[i] > nums[i-1]?"}
    Q1 -- "Có" --> D["down = sai"]
    Q1 -- "Không" --> Q2{"nums[i] < nums[i-1]?"}
    Q2 -- "Có" --> U["up = sai"]
    Q2 -- "Không" --> K["Bằng nhau: giữ nguyên"]
```

### Các bước giải

1. Gán `up = down = đúng`.
2. Với mỗi `i` từ 1: nếu `nums[i] > nums[i-1]` thì `down = sai`; nếu `nums[i] < nums[i-1]` thì `up = sai`.
3. Trả về `up hoặc down`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi chưa biết trường hợp nào đúng, **theo dõi song song mọi giả thuyết** rồi loại dần, thay vì đoán sớm rồi rẽ nhánh.
- Mảng một phần tử, hoặc toàn phần tử bằng nhau, là đơn điệu theo cả hai chiều.
- Phân biệt "không giảm" (cho phép bằng) với "tăng ngặt"; đề này dùng nghĩa không ngặt.

### Bài nâng cao gợi ý

- [665. Non-decreasing Array](11-tham-lam.md#p0665): được sửa tối đa một phần tử để thành không giảm, cần lập luận kỹ tại điểm vi phạm.
- [941. Valid Mountain Array](#p0941): một chiều tăng ngặt rồi giảm ngặt, kiểm tra bằng hai con trỏ hoặc một lượt.
- [978. Longest Turbulent Subarray](03-cua-so-truot.md#p0978): theo dõi chiều so sánh xen kẽ giữa các cặp liền kề.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](#p0015) (Array)
- [16. 3Sum Closest](#p0016) (Array)

---

## <a id="p0905"></a>905. Sort Array By Parity

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-array-by-parity/) · [Lời giải 4 ngôn ngữ](../../easy/0905-sort-array-by-parity/) · **[▶ Xem hoạt hình](../../easy/0905-sort-array-by-parity/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên không âm, sắp xếp lại sao cho mọi số chẵn đứng trước mọi số lẻ. Thứ tự bên trong nhóm chẵn và nhóm lẻ không quan trọng, đáp án nào thỏa điều kiện cũng được chấp nhận.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortArrayByParity(nums: int[]) → int[]`

```text
nums = [3, 1, 2, 4]
→ [2, 4, 3, 1]

nums = [0]
→ [0]

nums = [1]
→ [1]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Hai số chẵn 2 và 4 đứng trước, hai số lẻ 3 và 1 đứng sau. Các dãy như `[4, 2, 1, 3]` cũng đúng, vì đề không quan tâm thứ tự bên trong mỗi nhóm.

### Giới hạn

- `1 ≤ nums.length ≤ 5000`
- `0 ≤ nums[i] ≤ 5000`

### Cách nghĩ

- **Ngây thơ:** sắp xếp mảng theo khóa "chẵn trước, lẻ sau" mất O(n log n), hoặc tạo hai mảng phụ rồi nối lại, mất O(n) bộ nhớ.
- **Câu hỏi đúng:** ta không cần thứ tự đầy đủ, chỉ cần **chia đôi** mảng theo một tiêu chí có/không. Đây chính là bước **phân hoạch (partition)** của quicksort.
- Giữ một ranh giới `i`: mọi phần tử bên trái `i` đều chẵn. Con trỏ `j` quét từ trái sang phải; gặp số chẵn thì đổi chỗ nó về vị trí `i` và đẩy ranh giới lên. Số lẻ tự động bị dồn sang phải.
- Mỗi phần tử được xét đúng một lần, không cần bộ nhớ phụ.

### Kiến thức cần có trước

- Mảng, chỉ số, phép đổi chỗ hai phần tử.
- Kỹ thuật hai con trỏ cùng chiều, như ở [283. Move Zeroes](#p0283) (dồn phần tử khác 0 lên đầu).
- Ý tưởng phân hoạch trong quicksort; [75. Sort Colors](#p0075) là phiên bản ba nhóm.

### Ý tưởng và sơ đồ

Với `nums = [3, 1, 2, 4]`, theo dõi ranh giới `i` và con trỏ quét `j`:

```mermaid
flowchart LR
    S["[3, 1, 2, 4]<br/>i = 0"] --> A["j = 0: 3 lẻ<br/>bỏ qua"]
    A --> B["j = 1: 1 lẻ<br/>bỏ qua"]
    B --> C["j = 2: 2 chẵn<br/>đổi nums[0] và nums[2]<br/>[2, 1, 3, 4], i = 1"]
    C --> D["j = 3: 4 chẵn<br/>đổi nums[1] và nums[3]<br/>[2, 4, 3, 1], i = 2"]
    D --> R(["Kết quả [2, 4, 3, 1]"])
```

Bất biến cần giữ trong suốt vòng lặp:

```mermaid
flowchart LR
    P["nums[0 .. i-1]<br/>toàn số chẵn"] --> Q["nums[i .. j-1]<br/>toàn số lẻ"] --> U["nums[j ..]<br/>chưa xét"]
```

Khi `j` đi hết mảng, vùng "chưa xét" rỗng, nên mảng đã chia xong.

### Các bước giải

1. Đặt `i = 0`.
2. Với mỗi chỉ số `j` từ 0 đến cuối: nếu `nums[j]` chẵn thì đổi chỗ `nums[i]` và `nums[j]`, rồi tăng `i`.
3. Trả về `nums`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt quét.
- **Bộ nhớ:** O(1), sắp xếp tại chỗ.

### Sau bài này bạn nên biết

- Khi đề chỉ đòi **chia nhóm** chứ không đòi thứ tự đầy đủ, hãy nghĩ tới phân hoạch O(n) thay vì sắp xếp O(n log n).
- Mẫu **ranh giới + con trỏ quét** (kiểu Lomuto) dùng được cho mọi tiêu chí có/không: số âm/dương, bằng 0/khác 0, thỏa/không thỏa điều kiện.
- Phân hoạch kiểu này **không ổn định**: thứ tự ban đầu trong nhóm có thể bị đảo. Nếu đề cần giữ thứ tự, phải dùng mảng phụ.
- Bài có nhiều đáp án đúng: kiểm thử bằng tính chất (là hoán vị của đầu vào và chẵn đứng trước lẻ) chứ không so với một mảng cố định.

### Bài nâng cao gợi ý

- [922. Sort Array By Parity II](#p0922): không chia hai nửa mà xen kẽ chẵn lẻ theo chỉ số.
- [75. Sort Colors](#p0075): phân hoạch ba nhóm bằng ba con trỏ (thuật toán lá cờ Hà Lan).
- [2149. Rearrange Array Elements by Sign](#p2149): xen kẽ âm dương nhưng phải giữ thứ tự, nên cần thêm bộ nhớ.

### Bài liên quan (cùng tag)

- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)
- [75. Sort Colors](#p0075) (Array, Sorting, Two Pointers)
- [88. Merge Sorted Array](#p0088) (Array, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Sorting, Two Pointers)

---

## <a id="p0917"></a>917. Reverse Only Letters

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-only-letters/) · [Lời giải 4 ngôn ngữ](../../easy/0917-reverse-only-letters/) · **[▶ Xem hoạt hình](../../easy/0917-reverse-only-letters/animation.html)**

### Bài toán hỏi gì

Đảo ngược thứ tự các **chữ cái** trong một chuỗi, còn mọi ký tự khác (chữ số, dấu câu) phải đứng yên ở đúng vị trí cũ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseOnlyLetters(s: string) → string`

```text
s = "ab-cd"
→ "dc-ba"

s = "a-bC-dEf-ghIj"
→ "j-Ih-gfE-dCba"

s = "Test1ng-Leet=code-Q!"
→ "Qedo1ct-eeLg=ntse-T!"
```

### Giải thích ví dụ

Dấu gạch nối đứng yên ở chỉ số 2. Bốn chữ cái `a, b, c, d` đảo thành `d, c, b, a` rồi điền vào các vị trí còn lại, được `"dc-ba"`.

### Giới hạn

- `1 ≤ s.length ≤ 100`
- `s` gồm các ký tự có mã ASCII nằm trong khoảng `[33, 122]`
- `s` không chứa `'\"'` hoặc `'\\'`

### Cách nghĩ

- **Ngây thơ:** gom các chữ cái ra một mảng, đảo mảng đó, rồi duyệt chuỗi gốc lần nữa, chỗ nào là chữ cái thì lấy dần từ mảng đã đảo. Đúng, O(n), nhưng tốn thêm một mảng và hai lượt.
- **Nhìn lại bài đảo chuỗi thường:** hai con trỏ ở hai đầu, đổi chỗ rồi tiến vào giữa. Ở đây chỉ khác một điều: một số vị trí **không tham gia** việc đảo.
- **Câu hỏi then chốt:** nếu một con trỏ đang đứng ở ký tự không phải chữ cái thì sao? Nó chỉ cần **bước qua**, vì ký tự đó không bao giờ bị đổi chỗ. Như vậy các ký tự khác tự động giữ nguyên chỗ.
- Mỗi chữ cái thứ `t` tính từ trái được ghép với chữ cái thứ `t` tính từ phải, đúng định nghĩa "đảo thứ tự các chữ cái".

### Kiến thức cần có trước

- Hai con trỏ đối đầu: đảo chuỗi ([344. Reverse String](#p0344)).
- Kiểm tra một ký tự có phải chữ cái (`isalpha`, `char.IsLetter`, so khoảng `a-z`, `A-Z`).
- Chuỗi bất biến trong Python/JS/C#: cần chuyển sang mảng ký tự trước khi sửa.

### Ý tưởng và sơ đồ

Quyết định ở mỗi vòng lặp:

```mermaid
flowchart TD
    S{"i < j?"} -- "Không" --> R(["Ghép mảng thành chuỗi"])
    S -- "Có" --> A{"s[i] là chữ cái?"}
    A -- "Không" --> I["i++"] --> S
    A -- "Có" --> B{"s[j] là chữ cái?"}
    B -- "Không" --> J["j--"] --> S
    B -- "Có" --> W["Đổi s[i] và s[j]<br/>i++, j--"] --> S
```

Lần theo `"ab-cd"`:

```mermaid
flowchart LR
    A["a b - c d<br/>i=0, j=4: đổi a, d"] --> B["d b - c a<br/>i=1, j=3: đổi b, c"]
    B --> C["d c - b a<br/>i=2, j=2: dừng"]
```

Dấu `-` không bao giờ bị chạm tới.

### Các bước giải

1. Chuyển chuỗi thành mảng ký tự; `i = 0`, `j = n - 1`.
2. Trong khi `i < j`: nếu `s[i]` không phải chữ cái thì `i++`; ngược lại nếu `s[j]` không phải chữ cái thì `j--`; ngược lại đổi chỗ, `i++`, `j--`.
3. Ghép mảng lại và trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi con trỏ đi tối đa n bước.
- **Bộ nhớ:** O(n) cho mảng ký tự (do chuỗi bất biến).

### Sau bài này bạn nên biết

- Mẫu **hai con trỏ có bộ lọc**: con trỏ bỏ qua phần tử không liên quan rồi mới xử lý. Cùng khung với kiểm tra chuỗi đối xứng bỏ qua ký tự không phải chữ/số.
- Chỉ di chuyển **một** con trỏ mỗi lần bỏ qua, rồi kiểm tra lại điều kiện `i < j`, để tránh vượt nhau.
- Hàm "là chữ cái" của từng ngôn ngữ có thể nhận cả chữ Unicode; với dữ liệu ASCII thì không khác biệt.

### Bài nâng cao gợi ý

- [345. Reverse Vowels of a String](#p0345): cùng khung, chỉ đổi điều kiện lọc thành "là nguyên âm".
- [125. Valid Palindrome](#p0125): hai con trỏ bỏ qua ký tự không phải chữ/số để kiểm tra đối xứng.
- [151. Reverse Words in a String](#p0151): đảo thứ tự các từ, cần xử lý khoảng trắng thừa.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p0922"></a>922. Sort Array By Parity II

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/sort-array-by-parity-ii/) · [Lời giải 4 ngôn ngữ](../../easy/0922-sort-array-by-parity-ii/) · **[▶ Xem hoạt hình](../../easy/0922-sort-array-by-parity-ii/animation.html)**

### Bài toán hỏi gì

Mảng có độ dài chẵn, trong đó số lượng số chẵn bằng số lượng số lẻ. Hãy sắp xếp lại để mọi vị trí chẵn chứa số chẵn và mọi vị trí lẻ chứa số lẻ. Cách sắp xếp nào thỏa điều kiện cũng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortArrayByParityII(nums: int[]) → int[]`

```text
nums = [4, 2, 5, 7]
→ [4, 5, 2, 7]

nums = [2, 3]
→ [2, 3]

nums = [3, 2]
→ [2, 3]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Trong `[4, 5, 2, 7]`, vị trí 0 và 2 chứa hai số chẵn 4 và 2, vị trí 1 và 3 chứa hai số lẻ 5 và 7. Các dãy như `[2, 7, 4, 5]` cũng đúng.

### Giới hạn

- `2 ≤ nums.length ≤ 2·10⁴`
- `nums.length` là số chẵn
- Một nửa các số nguyên trong `nums` là số chẵn
- `0 ≤ nums[i] ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** tách thành hai mảng chẵn và lẻ, rồi rải xen kẽ vào mảng kết quả. Đúng, O(n) thời gian nhưng tốn O(n) bộ nhớ.
- **Quan sát then chốt:** các phần tử **sai chỗ đi theo cặp**. Nửa vị trí chẵn có `n/2` ô và tổng cộng có đúng `n/2` số chẵn, nên nếu có `k` số lẻ nằm ở vị trí chẵn thì cũng có đúng `k` số chẵn nằm ở vị trí lẻ.
- Vậy mỗi khi thấy một số lẻ ở vị trí chẵn, chắc chắn tồn tại một số chẵn nằm sai ở vị trí lẻ nào đó. Đổi chỗ hai số này sửa được **cả hai ô** cùng lúc.
- Dùng hai con trỏ: `i` chạy trên các vị trí chẵn, `j` chạy trên các vị trí lẻ. `j` chỉ tiến, không bao giờ lùi, vì các vị trí lẻ nó đã đi qua đều đã đúng.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ và phép đổi chỗ tại chỗ.
- [905. Sort Array By Parity](#p0905): phân hoạch chẵn trước lẻ sau, cùng họ bài.
- Lập luận đếm đơn giản (nguyên lý "số ô bằng số phần tử").

### Ý tưởng và sơ đồ

Với `nums = [4, 2, 5, 7]`: vị trí 0 đúng (4 chẵn), vị trí 2 sai (5 lẻ). `j` bắt đầu ở 1 và gặp ngay số 2 chẵn nằm sai chỗ.

```mermaid
flowchart LR
    S["[4, 2, 5, 7]<br/>i = 0, j = 1"] --> A["i = 0: 4 chẵn, đúng"]
    A --> B["i = 2: 5 lẻ, sai<br/>tìm j: nums[1] = 2 chẵn"]
    B --> C["đổi nums[2] và nums[1]<br/>[4, 5, 2, 7]"]
    C --> R(["Kết quả [4, 5, 2, 7]"])
```

Quy trình tại mỗi vị trí chẵn:

```mermaid
flowchart TD
    X["Xét vị trí chẵn i"] --> Q{"nums[i] lẻ?"}
    Q -- "Không" --> N["i += 2"]
    Q -- "Có" --> J{"nums[j] lẻ?"}
    J -- "Có" --> JJ["j += 2"] --> J
    J -- "Không" --> SW["Đổi nums[i] và nums[j]"] --> N
    N --> X
```

### Các bước giải

1. Đặt `j = 1`.
2. Với `i = 0, 2, 4, ...`: nếu `nums[i]` lẻ thì tăng `j` thêm 2 cho tới khi `nums[j]` chẵn, rồi đổi chỗ `nums[i]` và `nums[j]`.
3. Trả về `nums`.

### Độ phức tạp

- **Thời gian:** O(n): `i` và `j` mỗi con trỏ đi qua mảng tối đa một lần.
- **Bộ nhớ:** O(1), làm tại chỗ.

### Sau bài này bạn nên biết

- Khi đề cho một **ràng buộc về số lượng** (ở đây: số chẵn bằng số lẻ), hãy tự hỏi nó đảm bảo điều gì; thường nó đảm bảo "luôn tìm được cặp để đổi".
- Hai con trỏ không nhất thiết đi ngược chiều: ở đây chúng chạy cùng chiều nhưng trên hai **tập chỉ số khác nhau** (chẵn và lẻ).
- Con trỏ `j` không cần quay lại vì phần đã đi qua đã được sửa xong; đó là lý do tổng chi phí vẫn là O(n) dù có vòng `while` lồng bên trong.

### Bài nâng cao gợi ý

- [905. Sort Array By Parity](#p0905): phiên bản chia hai nửa, dễ hơn.
- [2149. Rearrange Array Elements by Sign](#p2149): xen kẽ dương âm nhưng phải giữ thứ tự xuất hiện.
- [75. Sort Colors](#p0075): phân hoạch ba nhóm tại chỗ bằng ba con trỏ.

### Bài liên quan (cùng tag)

- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)
- [75. Sort Colors](#p0075) (Array, Sorting, Two Pointers)
- [88. Merge Sorted Array](#p0088) (Array, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Sorting, Two Pointers)

---

## <a id="p0923"></a>923. 3Sum With Multiplicity

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Two Pointers, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/3sum-with-multiplicity/) · [Lời giải 4 ngôn ngữ](../../medium/0923-3sum-with-multiplicity/) · **[▶ Xem hoạt hình](../../medium/0923-3sum-with-multiplicity/animation.html)**

### Bài toán hỏi gì

Đếm số bộ ba **chỉ số** `i < j < k` mà ba giá trị tương ứng cộng lại bằng một số đích, lấy dư 10⁹ + 7. Mảng có thể dài vài nghìn phần tử, nhưng mỗi giá trị chỉ nằm trong khoảng 0 đến 100.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `threeSumMulti(arr: int[], target: int) → int`

```text
arr = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5], target = 8
→ 20

arr = [1, 1, 2, 2, 2, 2], target = 5
→ 12

arr = [2, 1, 3], target = 6
→ 1
```

### Giải thích ví dụ

Các bộ giá trị có tổng 8 là `(1, 2, 5)`, `(1, 3, 4)`, `(2, 2, 4)` và `(2, 3, 3)`. Mỗi giá trị xuất hiện hai lần trong mảng, nên hai bộ đầu có `2 * 2 * 2 = 8` cách chọn chỉ số mỗi bộ, hai bộ sau có 2 cách mỗi bộ. Tổng là `8 + 8 + 2 + 2 = 20`.

### Giới hạn

- `3 ≤ arr.length ≤ 3000`
- `0 ≤ arr[i] ≤ 100`
- `0 ≤ target ≤ 300`

### Cách nghĩ

- **Ngây thơ:** ba vòng lặp lồng nhau, O(n³) ≈ 2,7·10¹⁰ phép với n = 3000, quá chậm.
- **Cách của [15. 3Sum](#p0015):** sắp xếp rồi cố định một phần tử, hai con trỏ cho hai phần tử còn lại, O(n²). Nhưng ở đây phải **đếm** cả các bộ trùng giá trị, nên khi hai con trỏ gặp dãy số bằng nhau phải đếm tổ hợp, dễ sai.
- **Quan sát then chốt:** chỉ số thì nhiều (3000) nhưng **giá trị thì ít** (101). Hãy đếm theo giá trị: `c[v]` = số lần giá trị `v` xuất hiện. Chọn bộ ba **giá trị** `x ≤ y ≤ z` với `x + y + z = target` (biết `x`, `y` thì `z` cố định), rồi hỏi: bộ giá trị này ứng với bao nhiêu bộ chỉ số?
- Đó là bài tổ hợp thuần túy, chia theo số giá trị trùng:
  - `x < y < z`: `c[x] · c[y] · c[z]`
  - `x = y < z`: `C(c[x], 2) · c[z]`
  - `x < y = z`: `c[x] · C(c[y], 2)`
  - `x = y = z`: `C(c[x], 3)`
- Ràng buộc `x ≤ y ≤ z` đảm bảo mỗi **đa tập** giá trị chỉ được xét một lần, nên không đếm trùng.

### Kiến thức cần có trước

- Bài gốc [15. 3Sum](#p0015): tìm bộ ba có tổng cho trước.
- Tổ hợp chập: `C(m, 2) = m(m−1)/2`, `C(m, 3) = m(m−1)(m−2)/6`.
- Đếm tần suất bằng mảng khi miền giá trị nhỏ.

### Ý tưởng và sơ đồ

Phân loại bộ ba giá trị và công thức tương ứng:

```mermaid
flowchart TD
    S["Chọn x ≤ y, z = target - x - y"] --> V{"z hợp lệ?<br/>y ≤ z ≤ 100, các c > 0"}
    V -- "Không" --> N["Bỏ qua"]
    V -- "Có" --> T{"Bao nhiêu giá trị trùng?"}
    T -- "x < y < z" --> A["c[x] · c[y] · c[z]"]
    T -- "x = y < z" --> B["C(c[x], 2) · c[z]"]
    T -- "x < y = z" --> C["c[x] · C(c[y], 2)"]
    T -- "x = y = z" --> D["C(c[x], 3)"]
```

Ví dụ `arr = [1,1,2,2,2,2]`, `target = 5`: `c[1] = 2`, `c[2] = 4`. Bộ giá trị duy nhất là `(1, 2, 2)`:

```mermaid
flowchart LR
    A["Bộ giá trị (1, 2, 2)"] --> B["Chọn một số 1: 2 cách"]
    A --> C["Chọn hai số 2: C(4,2) = 6 cách"]
    B --> R(["2 · 6 = 12"])
    C --> R
```

### Các bước giải

1. Đếm `c[v]` với `v` từ 0 đến 100.
2. Với `x` từ 0 đến 100 (bỏ nếu `c[x] = 0`), với `y` từ `x` trở lên: `z = target − x − y`; nếu `z < y` thì dừng vòng `y`; nếu `z > 100` hoặc có số đếm bằng 0 thì bỏ qua.
3. Cộng công thức tổ hợp phù hợp vào tổng, lấy dư.
4. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n + V²) với V = 101.
- **Bộ nhớ:** O(V).

### Sau bài này bạn nên biết

- Khi **miền giá trị nhỏ** hơn nhiều so với số phần tử, hãy chuyển từ duyệt chỉ số sang duyệt giá trị kèm số đếm.
- Ép thứ tự `x ≤ y ≤ z` là cách chuẩn để đếm đa tập không trùng lặp.
- Cẩn thận tràn số: `C(3000, 3)` ≈ 4,5·10⁹ vượt `int` 32 bit, cần `long` (C#) hoặc kiểm tra số nguyên lớn nhất an toàn (JS).

### Bài nâng cao gợi ý

- [16. 3Sum Closest](#p0016): bộ ba có tổng gần đích nhất, luyện hai con trỏ.
- [18. 4Sum](#p0018): mở rộng lên bốn số.
- [454. 4Sum II](01-mang-va-bang-bam.md#p0454): đếm bộ bốn từ bốn mảng, chia đôi và dùng bảng băm đếm tổng.

### Bài liên quan (cùng tag)

- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Counting, Hash Table, Sorting, Two Pointers)
- [3186. Maximum Total Damage With Spell Casting](#p3186) (Array, Counting, Hash Table, Sorting, Two Pointers)
- [169. Majority Element](01-mang-va-bang-bam.md#p0169) (Array, Counting, Hash Table, Sorting)
- [229. Majority Element II](01-mang-va-bang-bam.md#p0229) (Array, Counting, Hash Table, Sorting)
- [347. Top K Frequent Elements](01-mang-va-bang-bam.md#p0347) (Array, Counting, Hash Table, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Hash Table, Sorting, Two Pointers)

---

## <a id="p0925"></a>925. Long Pressed Name

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/long-pressed-name/) · [Lời giải 4 ngôn ngữ](../../easy/0925-long-pressed-name/) · **[▶ Xem hoạt hình](../../easy/0925-long-pressed-name/animation.html)**

### Bài toán hỏi gì

Một người gõ tên mình, nhưng bàn phím đôi khi lặp một ký tự khi phím bị giữ lâu. Cho tên thật và chuỗi đã gõ, hỏi chuỗi đã gõ có thể sinh ra từ tên theo cách đó không (mỗi ký tự của tên xuất hiện đúng thứ tự, có thể bị lặp thêm).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isLongPressedName(name: string, typed: string) → bool`

```text
name = "alex", typed = "aaleex"
→ true

name = "saeed", typed = "ssaaedd"
→ false

name = "a", typed = "b"
→ false
```

### Giải thích ví dụ

`"aaleex"` là `"alex"` với phím `a` và phím `e` bị giữ lâu, mỗi phím ra thêm một ký tự. Ở ví dụ thứ hai, tên `"saeed"` cần ít nhất hai chữ `e` nhưng chuỗi đã gõ chỉ có một, nên trả về `false`.

### Giới hạn

- `1 ≤ name.length, typed.length ≤ 1000`
- `name` và `typed` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Cách nghĩ theo nhóm:** chia cả hai chuỗi thành các **nhóm ký tự liền nhau giống nhau** (`"aaleex"` → `a×2, l×1, e×2, x×1`). Chuỗi gõ hợp lệ khi hai dãy nhóm có cùng số nhóm, cùng ký tự từng nhóm, và mỗi nhóm của chuỗi gõ **dài không kém** nhóm tương ứng của tên. Cách này đúng và rõ ràng.
- **Gọn hơn với hai con trỏ:** đi qua chuỗi đã gõ, con trỏ `i` chỉ vào ký tự tiếp theo cần khớp của tên. Mỗi ký tự gõ chỉ có thể là một trong hai thứ:
  - ký tự tiếp theo của tên → tiến `i`;
  - **bản lặp** của phím vừa gõ → nó phải bằng ký tự gõ ngay trước.
  Không phải hai trường hợp trên thì chắc chắn sai.
- **Vì sao ưu tiên khớp tên trước là an toàn?** Nếu ký tự gõ vừa bằng ký tự tiếp theo của tên vừa bằng ký tự gõ trước (ví dụ tên `"aab"`), khớp vào tên ngay không làm mất gì: các bản lặp sau đó vẫn được coi là phím giữ lâu.
- Cuối cùng phải khớp **hết** tên; nếu không, chuỗi gõ đã thiếu ký tự.

### Kiến thức cần có trước

- Hai con trỏ trên hai chuỗi, kiểm tra dãy con ([392. Is Subsequence](#p0392)).
- Chia chuỗi thành các nhóm ký tự liền nhau (run-length).

### Ý tưởng và sơ đồ

Quyết định cho mỗi ký tự `typed[j]`:

```mermaid
flowchart TD
    S["Đọc typed[j]"] --> A{"i < len(name) và<br/>name[i] == typed[j]?"}
    A -- "Có" --> B["i++ (khớp tên)"]
    A -- "Không" --> C{"j > 0 và<br/>typed[j] == typed[j-1]?"}
    C -- "Có" --> D["Phím giữ lâu, bỏ qua"]
    C -- "Không" --> F(["Trả về false"])
    B --> N["j++"]
    D --> N
    N --> E(["Hết typed: trả về i == len(name)"])
```

So sánh theo nhóm với `name = "saeed"`, `typed = "ssaaedd"`:

```mermaid
flowchart LR
    A["s×1 | s×2: được"] --> B["a×1 | a×2: được"]
    B --> C["e×2 | e×1: thiếu một e"]
    C --> R(["Không hợp lệ"])
```

### Các bước giải

1. `i = 0`.
2. Với mỗi `j` trong `typed`: nếu `i < len(name)` và `name[i] == typed[j]` thì `i++`; ngược lại nếu `j == 0` hoặc `typed[j] != typed[j-1]` thì trả về `false`.
3. Trả về `i == len(name)`.

### Độ phức tạp

- **Thời gian:** O(len(name) + len(typed)).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tư duy **nhóm ký tự liền nhau** biến bài so sánh chuỗi phức tạp thành so sánh hai dãy cặp `(ký tự, số lần)`.
- Hai lỗi hay gặp: quên kiểm tra **khớp hết tên** ở cuối (`"alex"` với `"ale"`), và chấp nhận ký tự lạ ở **đầu** chuỗi gõ (khi `j = 0` không có ký tự trước để lặp).
- Khi có nhiều lựa chọn ở một bước, hãy lập luận vì sao lựa chọn tham lam không làm mất nghiệm.

### Bài nâng cao gợi ý

- [809. Expressive Words](#p0809): cùng ý tưởng nhóm ký tự, nhưng luật kéo dài phức tạp hơn (nhóm phải đạt ít nhất 3).
- [844. Backspace String Compare](#p0844): hai con trỏ trên hai chuỗi với ký tự đặc biệt.
- [392. Is Subsequence](#p0392): bài nền về khớp một chuỗi vào chuỗi khác bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p0941"></a>941. Valid Mountain Array

**Độ khó:** Dễ · **Tag:** Array · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-mountain-array/) · [Lời giải 4 ngôn ngữ](../../easy/0941-valid-mountain-array/) · **[▶ Xem hoạt hình](../../easy/0941-valid-mountain-array/animation.html)**

### Bài toán hỏi gì

Kiểm tra một mảng có phải "hình núi" không: tăng **ngặt** lên tới một đỉnh duy nhất rồi giảm **ngặt**, và phải có ít nhất một bước lên lẫn một bước xuống.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `validMountainArray(arr: int[]) → bool`

```text
arr = [2, 1]
→ false

arr = [3, 5, 5]
→ false

arr = [0, 3, 2, 1]
→ true
```

### Giải thích ví dụ

Ở ví dụ thứ ba, mảng tăng từ 0 lên 3 rồi giảm qua 2 và 1 nên là hình núi. Ở ví dụ đầu, `[2, 1]` chỉ có bước xuống mà không có bước lên nào, nên trả về `false`.

### Giới hạn

- `1 ≤ arr.length ≤ 10⁴`
- `0 ≤ arr[i] ≤ 10⁴`

### Cách nghĩ

- Có thể đếm các cặp tăng/giảm, nhưng dễ rối khi gặp đoạn bằng nhau hay nhiều đỉnh. Cách tự nhiên hơn là **mô phỏng việc leo núi**.
- Đi từ trái sang, leo chừng nào còn đi lên ngặt. Chỗ dừng là đỉnh. Đỉnh không được là phần tử đầu (không có bước lên) hay phần tử cuối (không có bước xuống).
- Từ đỉnh, đi xuống chừng nào còn giảm ngặt. Mảng là hình núi **khi và chỉ khi** lần đi xuống này tới được cuối mảng. Mọi "lỗi" (đoạn bằng, lên lại lần hai) đều làm hai vòng lặp dừng sớm.
- Lối tư duy "đi một con trỏ qua từng pha" thay cho việc liệt kê điều kiện giúp code ngắn và khó sai.

### Kiến thức cần có trước

- Duyệt mảng với một chỉ số và điều kiện dừng.
- Khái niệm tăng ngặt / giảm ngặt.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["i = 0"] --> UP{"arr[i] < arr[i+1]?"}
    UP -- "Có" --> I1["i += 1"] --> UP
    UP -- "Không" --> PK{"i = 0 hoặc i = n-1?"}
    PK -- "Có" --> F(["false: thiếu sườn lên hoặc xuống"])
    PK -- "Không" --> DN{"arr[i] > arr[i+1]?"}
    DN -- "Có" --> I2["i += 1"] --> DN
    DN -- "Không" --> R(["Trả về i = n-1"])
```

Ví dụ: `[0, 3, 2, 1]` leo tới chỉ số 1 (giá trị 3), xuống tới chỉ số 3 = cuối ⇒ đúng. `[3, 5, 5]` leo tới chỉ số 1, gặp `5 = 5` nên không xuống được, dừng ở 1 ≠ 2 ⇒ sai.

### Các bước giải

1. Tăng `i` khi `arr[i] < arr[i+1]`.
2. Nếu `i` là 0 hoặc n-1, trả về false.
3. Tăng `i` khi `arr[i] > arr[i+1]`.
4. Trả về `i == n - 1`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài kiểm tra "hình dạng" của mảng thường giải gọn bằng **một con trỏ đi qua từng pha**.
- Để ý chữ "ngặt": giá trị bằng nhau phá vỡ hình núi.
- Mảng dài dưới 3 không thể là hình núi; điều kiện đỉnh không nằm ở hai đầu tự xử lý trường hợp này.

### Bài nâng cao gợi ý

- [852. Peak Index in a Mountain Array](08-tim-kiem-nhi-phan.md#p0852): biết chắc là hình núi, tìm đỉnh bằng tìm kiếm nhị phân.
- [845. Longest Mountain in Array](#p0845): tìm đoạn con hình núi dài nhất, mở rộng cùng ý leo lên rồi xuống.
- [1095. Find in Mountain Array](08-tim-kiem-nhi-phan.md#p1095): tìm đỉnh rồi tìm kiếm nhị phân trên hai sườn.
- [896. Monotonic Array](#p0896): kiểm tra mảng đơn điệu, cùng kiểu một lượt duyệt.

### Bài liên quan (cùng tag)

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](#p0011) (Array)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array)
- [15. 3Sum](#p0015) (Array)
- [16. 3Sum Closest](#p0016) (Array)

---

## <a id="p0942"></a>942. DI String Match

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/di-string-match/) · [Lời giải 4 ngôn ngữ](../../easy/0942-di-string-match/) · **[▶ Xem hoạt hình](../../easy/0942-di-string-match/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi gồm các chữ `I` (tăng) và `D` (giảm) độ dài `n`. Hãy dựng một hoán vị của các số `0..n` sao cho tại mỗi vị trí `i`, cặp phần tử liền kề tăng nếu chữ thứ `i` là `I` và giảm nếu là `D`. Đáp án nào đúng cũng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `diStringMatch(s: string) → int[]`

```text
s = "IDID"
→ [0, 4, 1, 3, 2]

s = "III"
→ [0, 1, 2, 3]

s = "DDI"
→ [3, 2, 0, 1]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Với `"IDID"`, dãy cần lần lượt tăng, giảm, tăng, giảm. Dãy `[0, 4, 1, 3, 2]` có `0 < 4`, `4 > 1`, `1 < 3`, `3 > 2`, và dùng đủ các số từ 0 đến 4.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s[i]` là `'I'` hoặc `'D'`

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị, mất O((n+1)!), không khả thi.
- **Câu hỏi đúng:** khi gặp chữ `I`, ta muốn chắc chắn số **tiếp theo** (chưa biết là số nào) lớn hơn số đang đặt. Cách an toàn nhất là đặt số **nhỏ nhất** còn lại: mọi số còn lại đều lớn hơn nó, nên dù sau đó chọn gì cũng thỏa.
- Đối xứng, gặp chữ `D` thì đặt số **lớn nhất** còn lại.
- Các số chưa dùng luôn là một **đoạn liên tiếp** `[lo, hi]`: mỗi bước ta lấy đi một đầu mút. Sau `n` chữ, đoạn còn đúng một số (`lo == hi`), đặt nó vào cuối.
- Đây là **tham lam**: mỗi lựa chọn cục bộ đều giữ cho mọi khả năng tương lai còn mở.

### Kiến thức cần có trước

- Hoán vị và khái niệm "dãy tăng/giảm liền kề".
- Kỹ thuật hai con trỏ ở hai đầu một đoạn (như [11. Container With Most Water](#p0011) hay [167. Two Sum II - Input Array Is Sorted](#p0167)).
- Tư duy tham lam: chọn phương án không làm hỏng các bước sau.

### Ý tưởng và sơ đồ

Với `s = "IDID"`, đoạn số chưa dùng ban đầu là `[0, 4]`:

```mermaid
flowchart LR
    S["lo = 0, hi = 4"] --> A["I: đặt lo = 0<br/>lo = 1"]
    A --> B["D: đặt hi = 4<br/>hi = 3"]
    B --> C["I: đặt lo = 1<br/>lo = 2"]
    C --> D2["D: đặt hi = 3<br/>hi = 2"]
    D2 --> E["hết chuỗi: đặt lo = 2"]
    E --> R(["[0, 4, 1, 3, 2]"])
```

Vì sao lựa chọn này luôn an toàn:

```mermaid
flowchart TD
    C{"Chữ hiện tại?"} -- "I" --> I1["Đặt lo, số nhỏ nhất còn lại"] --> I2["Mọi số sau đều lớn hơn lo<br/>nên bước tăng chắc chắn đúng"]
    C -- "D" --> D1["Đặt hi, số lớn nhất còn lại"] --> D3["Mọi số sau đều nhỏ hơn hi<br/>nên bước giảm chắc chắn đúng"]
```

### Các bước giải

1. Đặt `lo = 0`, `hi = n`.
2. Duyệt từng chữ: `I` thì thêm `lo` vào kết quả và tăng `lo`; `D` thì thêm `hi` và giảm `hi`.
3. Thêm số còn lại `lo` vào cuối và trả về.

### Độ phức tạp

- **Thời gian:** O(n), một lượt qua chuỗi.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Mẹo **"đặt giá trị cực trị"**: để đảm bảo quan hệ với một phần tử *chưa biết*, hãy chọn giá trị nhỏ nhất hoặc lớn nhất còn lại.
- Tập số còn lại là một đoạn liên tiếp nên chỉ cần hai biến `lo`, `hi`, không cần cấu trúc dữ liệu phức tạp.
- Bài có nhiều đáp án; nếu đề đòi hoán vị **nhỏ nhất theo thứ tự từ điển** thì tham lam này không còn đủ, cần cách đảo ngược từng khối chữ `D`.

### Bài nâng cao gợi ý

- [2375. Construct Smallest Number From DI String](07-ngan-xep.md#p2375): cùng chuỗi I/D nhưng đòi số nhỏ nhất, cần đảo các khối `D`.
- [903. Valid Permutations for DI Sequence](10-quy-hoach-dong.md#p0903): đếm số hoán vị thỏa chuỗi, chuyển sang quy hoạch động.
- [484. Find Permutation](https://leetcode.com/problems/find-permutation/): hoán vị nhỏ nhất theo thứ tự từ điển cho chuỗi I/D.

### Bài liên quan (cùng tag)

- [3998. Transform Binary String Using Subsequence Sort](#p3998) (Array, Greedy, String, Two Pointers)
- [11. Container With Most Water](#p0011) (Array, Greedy, Two Pointers)
- [179. Largest Number](11-tham-lam.md#p0179) (Array, Greedy, String)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Two Pointers)
- [455. Assign Cookies](#p0455) (Array, Greedy, Two Pointers)
- [522. Longest Uncommon Subsequence II](#p0522) (Array, String, Two Pointers)

---

## <a id="p0948"></a>948. Bag of Tokens

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/bag-of-tokens/) · [Lời giải 4 ngôn ngữ](../../medium/0948-bag-of-tokens/) · **[▶ Xem hoạt hình](../../medium/0948-bag-of-tokens/animation.html)**

### Bài toán hỏi gì

Bạn có một lượng năng lượng ban đầu và điểm bằng 0. Mỗi thẻ dùng được một lần theo một trong hai cách: tiêu năng lượng bằng giá trị thẻ để được 1 điểm, hoặc mất 1 điểm để nhận năng lượng bằng giá trị thẻ. Hỏi điểm cao nhất có thể đạt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `bagOfTokensScore(tokens: int[], power: int) → int`

```text
tokens = [100], power = 50
→ 0

tokens = [200, 100], power = 150
→ 1

tokens = [100, 200, 300, 400], power = 200
→ 2
```

### Giải thích ví dụ

Ở ví dụ thứ ba, tiêu 100 năng lượng để có 1 điểm, còn 100. Trả lại 1 điểm để nhận 400 từ thẻ lớn nhất, năng lượng thành 500. Sau đó tiêu 200 và 300 để được 2 điểm.

### Giới hạn

- `0 ≤ tokens.length ≤ 1000`
- `0 ≤ tokens[i], power < 10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách dùng thẻ (mỗi thẻ: lật lên, lật xuống, hoặc không dùng) theo mọi thứ tự. Bùng nổ tổ hợp.
- **Quan sát then chốt:** dù thẻ nào, một lần "mua" luôn được **đúng 1 điểm**, một lần "bán" luôn mất **đúng 1 điểm**. Thẻ chỉ khác nhau ở lượng năng lượng.
  - Muốn mua điểm: dùng thẻ **rẻ nhất** còn lại (tốn ít năng lượng nhất cho cùng 1 điểm).
  - Muốn bán điểm: dùng thẻ **đắt nhất** còn lại (được nhiều năng lượng nhất cho cùng 1 điểm).
- Sau khi sắp xếp, thẻ rẻ nhất ở đầu trái, thẻ đắt nhất ở đầu phải: đây đúng là khung **hai con trỏ** đi vào nhau.
- Bán điểm làm điểm tạm thời giảm, nên phải lưu **điểm tốt nhất từng đạt**, không phải điểm cuối cùng.
- Không bán khi chỉ còn một thẻ: đổi điểm lấy năng lượng mà không còn thẻ nào để dùng năng lượng đó thì chỉ thiệt.

### Kiến thức cần có trước

- Sắp xếp và kỹ thuật hai con trỏ ([11. Container With Most Water](#p0011), [167. Two Sum II - Input Array Is Sorted](#p0167)).
- Tham lam dựa trên "mọi lựa chọn có cùng giá trị điểm, chọn cái tốn ít nhất / được nhiều nhất".

### Ý tưởng và sơ đồ

Với `tokens = [100, 200, 300, 400]`, `power = 200`:

```mermaid
flowchart LR
    A["Mua 100<br/>power 100, điểm 1<br/>best = 1"] --> B["Không đủ mua 200<br/>bán 400<br/>power 500, điểm 0"]
    B --> C["Mua 200<br/>power 300, điểm 1"]
    C --> D["Mua 300<br/>power 0, điểm 2<br/>best = 2"]
    D --> R(["lo > hi, trả 2"])
```

Quyết định ở mỗi bước:

```mermaid
flowchart TD
    S{"lo ≤ hi?"} -- "Không" --> E(["Trả best"])
    S -- "Có" --> A{"power ≥ tokens[lo]?"}
    A -- "Có" --> BUY["Mua: power -= tokens[lo], lo++<br/>score++, cập nhật best"] --> S
    A -- "Không" --> B{"score > 0 và lo < hi?"}
    B -- "Có" --> SELL["Bán: power += tokens[hi], hi--<br/>score--"] --> S
    B -- "Không" --> E
```

### Các bước giải

1. Sắp xếp các thẻ tăng dần; `lo = 0`, `hi = n - 1`, `score = best = 0`.
2. Trong khi `lo ≤ hi`:
   - nếu đủ năng lượng mua `tokens[lo]`: mua, tăng điểm, cập nhật `best`;
   - ngược lại nếu `score > 0` và `lo < hi`: bán `tokens[hi]`;
   - ngược lại dừng.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, phần hai con trỏ O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi mọi lựa chọn mang lại **cùng một đơn vị lợi ích**, hãy so sánh chúng bằng chi phí: tham lam chọn cực trị.
- Sắp xếp + hai con trỏ là cách tự nhiên để luôn lấy được "nhỏ nhất còn lại" và "lớn nhất còn lại".
- Với các bài có thao tác làm giảm mục tiêu tạm thời, hãy lưu **giá trị tốt nhất trên đường đi**.

### Bài nâng cao gợi ý

- [881. Boats to Save People](#p0881): ghép người nhẹ nhất với người nặng nhất bằng hai con trỏ.
- [455. Assign Cookies](#p0455): tham lam trên hai mảng đã sắp xếp.
- [870. Advantage Shuffle](11-tham-lam.md#p0870): tham lam kiểu "dùng quân yếu nhất để đổi lấy đối thủ mạnh nhất".

### Bài liên quan (cùng tag)

- [455. Assign Cookies](#p0455) (Array, Greedy, Sorting, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Greedy, Sorting, Two Pointers)
- [870. Advantage Shuffle](11-tham-lam.md#p0870) (Array, Greedy, Sorting, Two Pointers)
- [881. Boats to Save People](#p0881) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p0969"></a>969. Pancake Sorting

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/pancake-sorting/) · [Lời giải 4 ngôn ngữ](../../medium/0969-pancake-sorting/) · **[▶ Xem hoạt hình](../../medium/0969-pancake-sorting/animation.html)**

### Bài toán hỏi gì

Mảng là một hoán vị của `1..n`, và phép biến đổi duy nhất được phép là **lật tiền tố**: đảo ngược `k` phần tử đầu tiên. Hãy trả về một dãy các giá trị `k` (không quá `10 * n` lần lật) để mảng được sắp xếp tăng dần. Dãy nào hợp lệ cũng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pancakeSort(arr: int[]) → int[]`

```text
arr = [3, 2, 4, 1]
→ [3, 4, 2, 3, 2]

arr = [1, 2, 3]
→ []

arr = [1]
→ []
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Từ `[3, 2, 4, 1]`, lật 3 phần tử đầu được `[4, 2, 3, 1]`, lật 4 được `[1, 3, 2, 4]`, lật 2 được `[3, 1, 2, 4]`, lật 3 được `[2, 1, 3, 4]`, lật 2 được `[1, 2, 3, 4]`, đã tăng dần.

### Giới hạn

- `1 ≤ arr.length ≤ 100`
- `1 ≤ arr[i] ≤ arr.length`
- Các số nguyên trong `arr` đôi một khác nhau (tức `arr` là một hoán vị của các số nguyên từ `1` đến `arr.length`)

### Cách nghĩ

- **Hình dung:** một chồng bánh kếp, cái xẻng chỉ có thể xúc phần trên cùng rồi lật ngược. Ta không đổi chỗ hai phần tử tùy ý được, nên các thuật toán sắp xếp quen thuộc không áp dụng trực tiếp.
- **Câu hỏi đúng:** có phần tử nào ta có thể đưa về **vị trí cuối cùng** của nó mà sau đó không bao giờ phải động tới nữa? Có: phần tử ở **đáy chồng**. Một lần lật chỉ ảnh hưởng tới phần trên, nên đáy đã xếp đúng thì giữ nguyên mãi.
- Vậy sắp từ cuối lên, giống **sắp xếp chọn (selection sort)**: giá trị lớn nhất chưa xếp là `size` (vì mảng là `1..n`).
  - Lật `i + 1` phần tử đầu (với `i` là vị trí của `size`) để đưa nó lên **đỉnh**.
  - Lật `size` phần tử đầu để thả nó xuống vị trí `size - 1`.
- Mỗi giá trị tốn tối đa 2 lần lật, tổng tối đa `2n`, dư sức dưới giới hạn `10n`. Bỏ qua khi giá trị đã đúng chỗ, và bỏ lần lật đầu khi nó đã ở đỉnh.

### Kiến thức cần có trước

- Đảo ngược một đoạn mảng tại chỗ bằng hai con trỏ (như [344. Reverse String](#p0344)).
- Sắp xếp chọn: mỗi vòng đặt phần tử lớn nhất về cuối vùng chưa xếp.
- Tư duy bất biến: phần cuối mảng đã xếp không bị phá vỡ.

### Ý tưởng và sơ đồ

Với `arr = [3, 2, 4, 1]`:

```mermaid
flowchart TD
    S["[3, 2, 4, 1]"] -- "size 4 ở chỉ số 2: lật 3" --> A["[4, 2, 3, 1]"]
    A -- "lật 4" --> B["[1, 3, 2, 4]<br/>4 đã cố định"]
    B -- "size 3 ở chỉ số 1: lật 2" --> C["[3, 1, 2, 4]"]
    C -- "lật 3" --> D2["[2, 1, 3, 4]<br/>3 đã cố định"]
    D2 -- "size 2 ở chỉ số 0: chỉ lật 2" --> E["[1, 2, 3, 4]"]
    E --> R(["Các lần lật: [3, 4, 2, 3, 2]"])
```

Quy trình cho mỗi `size`:

```mermaid
flowchart LR
    F["Tìm i = vị trí của size"] --> Q{"i = size - 1?"}
    Q -- "Có" --> SKIP["Đã đúng chỗ, bỏ qua"]
    Q -- "Không" --> T{"i > 0?"}
    T -- "Có" --> F1["Lật i + 1: size lên đỉnh"] --> F2["Lật size: size xuống đáy vùng"]
    T -- "Không" --> F2
```

### Các bước giải

1. Với `size` từ `n` giảm về `2`:
   1. tìm chỉ số `i` của giá trị `size`;
   2. nếu `i == size - 1` thì sang vòng sau;
   3. nếu `i > 0`, ghi lại và thực hiện lật `i + 1`;
   4. ghi lại và thực hiện lật `size`.
2. Trả về danh sách các lần lật.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi vòng tìm kiếm và đảo ngược O(n) phần tử.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Khi chỉ có một phép biến đổi hạn chế, hãy tìm phần nào của dữ liệu **không bị phép đó chạm tới**, rồi cố định dần phần ấy.
- Mẫu "đưa lên đỉnh rồi thả xuống đáy" là chiến lược hai bước kinh điển cho bài lật bánh kếp.
- Đề không đòi số lần lật ít nhất (bài đó khó hơn nhiều); đọc kỹ giới hạn `10n` để biết lời giải đơn giản là đủ.
- Bài nhiều đáp án: kiểm thử bằng cách **phát lại** các lần lật và xem mảng có được sắp xếp không.

### Bài nâng cao gợi ý

- [912. Sort an Array](17-sap-xep-heap-chia-de-tri.md#p0912): ôn lại các thuật toán sắp xếp tổng quát để so sánh.
- [31. Next Permutation](#p0031): một bài khác dùng phép đảo ngược đoạn cuối mảng để biến đổi hoán vị.
- [670. Maximum Swap](05-toan-va-bit.md#p0670): chỉ được một phép đổi chỗ, phải chọn nó thật khéo.

### Bài liên quan (cùng tag)

- [455. Assign Cookies](#p0455) (Array, Greedy, Sorting, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Greedy, Sorting, Two Pointers)
- [870. Advantage Shuffle](11-tham-lam.md#p0870) (Array, Greedy, Sorting, Two Pointers)
- [881. Boats to Save People](#p0881) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p0977"></a>977. Squares of a Sorted Array

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/squares-of-a-sorted-array/) · [Lời giải 4 ngôn ngữ](../../easy/0977-squares-of-a-sorted-array/) · **[▶ Xem hoạt hình](../../easy/0977-squares-of-a-sorted-array/animation.html)**

### Bài toán hỏi gì

Mảng đầu vào đã sắp tăng dần và có thể chứa số âm. Trả về mảng bình phương các phần tử, cũng sắp tăng dần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortedSquares(nums: int[]) → int[]`

```text
nums = [-4, -1, 0, 3, 10]
→ [0, 1, 9, 16, 100]

nums = [-7, -3, 2, 3, 11]
→ [4, 9, 9, 49, 121]

nums = [5]
→ [25]
```

### Giải thích ví dụ

Bình phương từng số được `[16, 1, 0, 9, 100]`. Số `-4` đứng đầu nhưng bình phương của nó lại lớn hơn 1, 0 và 9, nên sau khi sắp lại ta có `[0, 1, 9, 16, 100]`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- `nums` được sắp xếp không giảm

### Cách nghĩ

- **Ngây thơ:** bình phương từng phần tử rồi sắp xếp lại: O(n log n). Đúng, nhưng bỏ phí thông tin "đầu vào đã sắp xếp".
- **Vì sao không đơn giản là bình phương theo thứ tự?** Số âm làm đảo thứ tự: `-4 < 3` nhưng `16 > 9`. Mảng bình phương có dạng "chữ V": giảm dần ở phần âm rồi tăng dần ở phần dương.
- **Quan sát chìa khóa:** trong mảng đã sắp xếp, phần tử có **giá trị tuyệt đối lớn nhất luôn nằm ở một trong hai đầu**. Vậy bình phương lớn nhất là một trong hai bình phương ở hai đầu.
- Từ đó: hai con trỏ ở hai đầu, so sánh, đặt bình phương lớn hơn vào **cuối** mảng kết quả, rồi rút con trỏ đó vào trong. Điền kết quả **từ phải sang trái**.

### Kiến thức cần có trước

- Hai con trỏ đi ngược chiều.
- Trộn hai dãy đã sắp xếp ([88. Merge Sorted Array](#p0088)).

### Ý tưởng và sơ đồ

Thực chất đây là **trộn hai dãy đã sắp xếp**: phần âm (đọc ngược) và phần không âm, mỗi phần cho bình phương tăng dần. Ví dụ `[-4, -1, 0, 3, 10]`:

```mermaid
flowchart LR
    A["lo = -4, hi = 10<br/>100 vào ô 4"] --> B["lo = -4, hi = 3<br/>16 vào ô 3"]
    B --> C["lo = -1, hi = 3<br/>9 vào ô 2"]
    C --> D["lo = -1, hi = 0<br/>1 vào ô 1"]
    D --> E["lo = hi = 0<br/>0 vào ô 0"]
    E --> R(["[0, 1, 9, 16, 100]"])
```

```mermaid
flowchart TD
    S["pos từ n - 1 về 0"] --> Q{"|nums[lo]| > |nums[hi]|?"}
    Q -- "Có" --> L["res[pos] = nums[lo]²<br/>lo++"]
    Q -- "Không" --> H["res[pos] = nums[hi]²<br/>hi--"]
    L --> S
    H --> S
```

### Các bước giải

1. Đặt `lo = 0`, `hi = n - 1`, mảng kết quả kích thước `n`.
2. Với `pos` từ `n - 1` về 0: so sánh trị tuyệt đối hai đầu, ghi bình phương lớn hơn vào `res[pos]`, dịch con trỏ tương ứng.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử được xét đúng một lần.
- **Bộ nhớ:** O(n) cho mảng kết quả, O(1) phụ trợ.

### Sau bài này bạn nên biết

- Khi một phép biến đổi làm "gập" thứ tự (bình phương, trị tuyệt đối), dữ liệu thành hai dãy đã sắp xếp: hãy **trộn** thay vì sắp lại.
- Nếu phần tử lớn nhất dễ tìm (ở hai đầu) còn phần tử nhỏ nhất thì không, hãy **điền từ cuối**.
- Hai con trỏ ngược chiều là công cụ chuẩn trên mảng đã sắp xếp.

### Bài nâng cao gợi ý

- [88. Merge Sorted Array](#p0088): trộn hai mảng đã sắp xếp tại chỗ, cũng điền từ cuối.
- [167. Two Sum II - Input Array Is Sorted](#p0167): hai con trỏ ngược chiều trên mảng đã sắp xếp để tìm cặp có tổng cho trước.
- [11. Container With Most Water](#p0011): hai con trỏ ngược chiều với lập luận "bỏ đầu yếu hơn".

### Bài liên quan (cùng tag)

- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)
- [75. Sort Colors](#p0075) (Array, Sorting, Two Pointers)
- [88. Merge Sorted Array](#p0088) (Array, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Sorting, Two Pointers)

---

## <a id="p0986"></a>986. Interval List Intersections

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Sweep Line · [Đề bài trên LeetCode](https://leetcode.com/problems/interval-list-intersections/) · [Lời giải 4 ngôn ngữ](../../medium/0986-interval-list-intersections/) · **[▶ Xem hoạt hình](../../medium/0986-interval-list-intersections/animation.html)**

### Bài toán hỏi gì

Có hai danh sách đoạn đóng, mỗi danh sách đã sắp xếp và các đoạn trong cùng danh sách không giao nhau. Trả về mọi phần giao khác rỗng giữa một đoạn của danh sách thứ nhất và một đoạn của danh sách thứ hai, theo thứ tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `intervalIntersection(firstList: int[][], secondList: int[][]) → int[][]`

```text
firstList = [[0, 2], [5, 10], [13, 23], [24, 25]]
secondList = [[1, 5], [8, 12], [15, 24], [25, 26]]
→ [[1, 2], [5, 5], [8, 10], [15, 23], [24, 24], [25, 25]]

firstList = [[1, 3], [5, 9]], secondList = []
→ []

firstList = [], secondList = [[4, 8]]
→ []
```

### Giải thích ví dụ

`[0, 2]` và `[1, 5]` giao nhau ở `[1, 2]`; `[5, 10]` chạm `[1, 5]` tại đúng điểm 5 nên được `[5, 5]`, và giao `[8, 12]` ở `[8, 10]`. Đoạn `[13, 23]` giao `[15, 24]` ở `[15, 23]`. Cuối cùng `[24, 25]` chạm hai đoạn `[15, 24]` và `[25, 26]` tại điểm 24 và điểm 25.

### Giới hạn

- `0 ≤ firstList.length, secondList.length ≤ 1000`
- `firstList.length + secondList.length ≥ 1`
- `0 ≤ start_i < end_i ≤ 10⁹`
- `end_i < start_i+1`
- `0 ≤ start_j < end_j ≤ 10⁹`
- `end_j < start_j+1`

### Cách nghĩ

- **Ngây thơ:** so mọi cặp đoạn, O(n · m).
- **Giao của hai đoạn:** `[a1, a2]` và `[b1, b2]` giao nhau trên `[max(a1, b1), min(a2, b2)]`, nếu đầu không vượt quá cuối. Một công thức, không cần xét các trường hợp lồng nhau, chồng một phần...
- **Tận dụng thứ tự:** hai danh sách đều đã sắp xếp, nên ta đi song song như khi **trộn hai dãy đã sắp xếp**: mỗi bên một con trỏ.
- **Câu hỏi chìa khóa:** sau khi xét cặp hiện tại, bỏ đoạn nào? Bỏ đoạn **kết thúc sớm hơn**. Lý do: mọi đoạn tiếp theo của danh sách kia bắt đầu sau khi đoạn hiện tại của danh sách đó kết thúc, mà điểm đó đã ở sau (hoặc bằng) điểm kết thúc của ta, nên đoạn kết thúc sớm không còn giao được với ai. Ngược lại, đoạn kết thúc muộn hơn có thể vẫn chạm tới đoạn kế tiếp bên kia, nên phải giữ lại.

### Kiến thức cần có trước

- Hai con trỏ trên hai dãy đã sắp xếp (trộn như [88. Merge Sorted Array](#p0088), [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021)).
- Thao tác cơ bản với đoạn: giao, hợp ([56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056)).

### Ý tưởng và sơ đồ

Mỗi bước: tính giao, ghi nếu khác rỗng, rồi tiến con trỏ của đoạn kết thúc sớm.

```mermaid
flowchart TD
    S["Đoạn A[i], đoạn B[j]"] --> C["lo = max(đầu)<br/>hi = min(cuối)"]
    C --> Q{"lo ≤ hi?"}
    Q -- "Có" --> W["Ghi [lo, hi]"]
    Q -- "Không" --> M
    W --> M{"A[i] kết thúc trước B[j]?"}
    M -- "Có" --> I["i++"]
    M -- "Không" --> J["j++"]
    I --> S
    J --> S
```

Ví dụ `A = [[0,2], [5,10], [13,23], [24,25]]`, `B = [[1,5], [8,12], [15,24], [25,26]]`, vài bước đầu:

```mermaid
flowchart LR
    P1["[0,2] với [1,5]<br/>giao [1,2]<br/>A kết thúc sớm: i++"] --> P2["[5,10] với [1,5]<br/>giao [5,5]<br/>B kết thúc sớm: j++"]
    P2 --> P3["[5,10] với [8,12]<br/>giao [8,10]<br/>i++"]
    P3 --> P4["[13,23] với [8,12]<br/>rỗng<br/>j++"]
    P4 --> P5["[13,23] với [15,24]<br/>giao [15,23]<br/>i++"]
```

Tiếp tục như vậy ta thu thêm `[24,24]` và `[25,25]`. Để ý đoạn `[1,5]` của B được dùng hai lần: vì nó kết thúc muộn hơn `[0,2]` nên được giữ lại và gặp tiếp `[5,10]`.

### Các bước giải

1. Đặt `i = j = 0`, kết quả rỗng.
2. Khi cả hai con trỏ còn trong phạm vi: tính `lo = max(A[i][0], B[j][0])`, `hi = min(A[i][1], B[j][1])`; nếu `lo ≤ hi` thì ghi `[lo, hi]`.
3. Nếu `A[i]` kết thúc trước `B[j]` thì tăng `i`, ngược lại tăng `j`.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi bước tiến ít nhất một con trỏ.
- **Bộ nhớ:** O(1) ngoài kết quả.

### Sau bài này bạn nên biết

- Giao hai đoạn: `[max(đầu), min(cuối)]`, khác rỗng khi đầu ≤ cuối. Với đoạn đóng, dấu `≤` cho phép giao là một điểm như `[5,5]`.
- Trên hai danh sách đã sắp xếp, hãy **tiến con trỏ của phần tử "hết hạn" sớm hơn**; đây là cùng tư duy với thuật toán quét (sweep line).
- Xử lý danh sách rỗng một cách tự nhiên: vòng lặp không chạy và kết quả rỗng.

### Bài nâng cao gợi ý

- [56. Merge Intervals](12-ma-tran-khoang-mo-phong.md#p0056): gộp các đoạn chồng nhau trong một danh sách.
- [57. Insert Interval](12-ma-tran-khoang-mo-phong.md#p0057): chèn một đoạn mới vào danh sách đoạn đã sắp xếp.
- [435. Non-overlapping Intervals](11-tham-lam.md#p0435): bỏ ít đoạn nhất để không còn giao nhau, tham lam theo điểm kết thúc.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p1023"></a>1023. Camelcase Matching

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, String, Trie, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/camelcase-matching/) · [Lời giải 4 ngôn ngữ](../../medium/1023-camelcase-matching/) · **[▶ Xem hoạt hình](../../medium/1023-camelcase-matching/animation.html)**

### Bài toán hỏi gì

Cho một danh sách từ và một mẫu. Với mỗi từ, cho biết có thể tạo ra nó từ mẫu bằng cách **chỉ chèn thêm chữ thường** (ở bất kỳ vị trí nào, bao nhiêu chữ cũng được) hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `camelMatch(queries: string[], pattern: string) → bool[]`

```text
queries = ["FooBar", "FooBarTest", "FootBall", "FrameBuffer", "ForceFeedBack"]
pattern = "FB"
→ [true, false, true, true, false]

queries = ["FooBar", "FooBarTest", "FootBall", "FrameBuffer", "ForceFeedBack"]
pattern = "FoBa"
→ [true, false, true, false, false]

queries = ["FooBar", "FooBarTest", "FootBall", "FrameBuffer", "ForceFeedBack"]
pattern = "FoBaT"
→ [false, true, false, false, false]
```

### Giải thích ví dụ

`"FooBar"` là `F` + `oo` + `B` + `ar`, còn `"FootBall"` và `"FrameBuffer"` cũng chỉ thêm chữ thường quanh `F` và `B`, nên cho `true`. `"FooBarTest"` thừa chữ hoa `T` và `"ForceFeedBack"` thừa một chữ hoa `F`, mà chữ hoa thì không được chèn, nên cho `false`.

### Giới hạn

- `1 ≤ pattern.length, queries.length ≤ 100`
- `1 ≤ queries[i].length ≤ 100`
- `queries[i]` và `pattern` chỉ gồm chữ cái tiếng Anh

### Cách nghĩ

- **Diễn đạt lại:** "chèn ký tự vào mẫu để được từ" nghĩa là mẫu là một **dãy con** của từ ([392. Is Subsequence](#p0392)). Các ký tự của từ không dùng để khớp mẫu chính là ký tự được chèn, nên chúng **bắt buộc là chữ thường**.
- Vậy điều kiện gồm hai phần: (1) mẫu là dãy con của từ; (2) mọi chữ hoa của từ đều được dùng để khớp mẫu.
- **Câu hỏi then chốt:** khớp tham lam (gặp ký tự trùng là khớp ngay) có an toàn không? Với chữ hoa thì bắt buộc phải khớp, nếu không sẽ thành chữ hoa bị chèn. Với chữ thường, khớp sớm không bao giờ tệ hơn khớp muộn: con trỏ mẫu đi xa hơn, phần còn lại của từ vẫn y nguyên.
- Do đó mỗi từ chỉ cần **hai con trỏ**, duyệt một lượt. Không cần Trie, dù có thể dùng Trie khi có rất nhiều từ chung tiền tố.

### Kiến thức cần có trước

- Kiểm tra dãy con bằng hai con trỏ ([392. Is Subsequence](#p0392)).
- Phân biệt chữ hoa, chữ thường trong từng ngôn ngữ (`isupper`, `char.IsUpper`, so sánh với khoảng `'A'..'Z'`).

### Ý tưởng và sơ đồ

Quyết định cho từng ký tự `ch` của từ, `j` là vị trí tiếp theo cần khớp trong mẫu:

```mermaid
flowchart TD
    S["Đọc ký tự ch của từ"] --> Q1{"j chưa hết mẫu và<br/>ch == pattern[j]?"}
    Q1 -- "Có" --> A["Khớp: j += 1"]
    Q1 -- "Không" --> Q2{"ch là chữ hoa?"}
    Q2 -- "Có" --> F(["Sai: chữ hoa bị chèn"])
    Q2 -- "Không" --> B["Bỏ qua: chữ thường được chèn"]
    A --> N["Ký tự tiếp theo"]
    B --> N
    N -. "hết từ" .-> E{"j == độ dài mẫu?"}
```

Lần theo từ `FootBall` với mẫu `FB`, và từ `ForceFeedBack` với cùng mẫu:

```mermaid
flowchart LR
    subgraph T1["FootBall: khớp"]
        a1["F: khớp, j=1"] --> a2["o, o, t: chữ thường, bỏ qua"] --> a3["B: khớp, j=2"] --> a4["a, l, l: bỏ qua"] --> a5(["j = 2: Đúng"])
    end
    subgraph T2["ForceFeedBack: không khớp"]
        b1["F: khớp, j=1"] --> b2["o, r, c, e: bỏ qua"] --> b3["F: không bằng B,<br/>lại là chữ hoa"] --> b4(["Sai"])
    end
```

### Các bước giải

1. Với mỗi từ, đặt `j = 0`.
2. Duyệt từng ký tự `ch`: nếu `j` còn trong mẫu và `ch == pattern[j]` thì tăng `j`; ngược lại nếu `ch` là chữ hoa thì từ này không khớp.
3. Hết từ: khớp khi và chỉ khi `j` bằng độ dài mẫu.
4. Ghi kết quả cho từng từ theo thứ tự.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ); con trỏ mẫu chỉ tiến, không lùi.
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Nhiều bài "so khớp" thật ra là **dãy con có thêm ràng buộc** trên các ký tự bị bỏ qua.
- Khớp tham lam cho dãy con là đúng; hãy tự chứng minh bằng lập luận "khớp sớm không làm mất lựa chọn nào".
- Đừng quên điều kiện cuối `j == len(pattern)`: từ có thể hết trước khi khớp xong mẫu.
- Kiểm tra `j < len(pattern)` trước khi đọc `pattern[j]` để tránh vượt chỉ số.

### Bài nâng cao gợi ý

- [524. Longest Word in Dictionary through Deleting](#p0524): kiểm tra dãy con cho nhiều từ và chọn từ tốt nhất.
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): rất nhiều từ, cần gom các từ đang chờ cùng một ký tự để khỏi duyệt lại chuỗi.
- [208. Implement Trie (Prefix Tree)](16-cay-tien-to-trie.md#p0208): nền tảng cho cách giải bằng Trie khi các từ chung tiền tố.

### Bài liên quan (cùng tag)

- [3042. Count Prefix and Suffix Pairs I](16-cay-tien-to-trie.md#p3042) (Array, String, String Matching, Trie)
- [3045. Count Prefix and Suffix Pairs II](16-cay-tien-to-trie.md#p3045) (Array, String, String Matching, Trie)
- [3291. Minimum Number of Valid Strings to Form Target I](04-xu-ly-chuoi.md#p3291) (Array, String, String Matching, Trie)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String, Trie)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, String Matching, Two Pointers)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String, Trie)

---

## <a id="p1089"></a>1089. Duplicate Zeros

**Độ khó:** Dễ · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/duplicate-zeros/) · [Lời giải 4 ngôn ngữ](../../easy/1089-duplicate-zeros/) · **[▶ Xem hoạt hình](../../easy/1089-duplicate-zeros/animation.html)**

### Bài toán hỏi gì

Cho một mảng độ dài cố định. Sửa **tại chỗ** sao cho mỗi số 0 được viết hai lần, các phần tử phía sau bị đẩy sang phải; phần tràn khỏi cuối mảng bị bỏ đi. Hàm không trả về gì.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `duplicateZeros(arr: int[])`

```text
arr = [1, 0, 2, 3, 0, 4, 5, 0]
→ arr = [1, 0, 0, 2, 3, 0, 0, 4]

arr = [1, 2, 3]
→ arr = [1, 2, 3]

arr = [0]
→ arr = [0]
```

- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Số 0 ở chỉ số 1 được viết hai lần, đẩy `2, 3` sang phải. Số 0 tiếp theo cũng được viết hai lần, sau đó chỉ còn đủ chỗ cho `4`. Các phần tử `5` và `0` cuối cùng bị đẩy ra khỏi mảng 8 ô nên mất đi.

### Giới hạn

- `1 ≤ arr.length ≤ 10⁴`
- `0 ≤ arr[i] ≤ 9`

### Cách nghĩ

- **Ngây thơ 1:** mỗi khi gặp số 0, dịch cả phần đuôi sang phải một ô rồi chèn 0. Mỗi lần dịch O(n), tổng O(n²).
- **Ngây thơ 2:** tạo mảng phụ, ghi kết quả vào đó rồi chép lại. O(n) thời gian nhưng tốn O(n) bộ nhớ.
- **Câu hỏi mở khóa:** phần tử `arr[i]` cuối cùng nằm ở đâu? Nó bị đẩy sang phải đúng bằng **số số 0 đứng trước nó** (tính cả nó nếu nó là 0, cho bản sao thứ hai). Vậy đích của mọi phần tử tính được từ một con số đếm.
- **Vì sao phải đi ngược?** Đích `i + shift` luôn ≥ `i`. Nếu ghi từ trái sang phải, ta sẽ đè lên những ô chưa đọc. Ghi từ **phải sang trái** thì mỗi ô bị ghi đều nằm bên phải ô đang đọc, tức là đã đọc xong rồi. Đây là cùng mẹo với việc trộn hai mảng đã sắp xếp từ cuối trong [88. Merge Sorted Array](#p0088).
- Đích nào vượt quá cuối mảng thì đơn giản là bỏ qua: đó chính là phần "tràn".

### Kiến thức cần có trước

- Hai con trỏ trên cùng một mảng (một con trỏ đọc, một con trỏ ghi).
- Mẹo ghi ngược từ cuối để sửa tại chỗ, như [88. Merge Sorted Array](#p0088).

### Ý tưởng và sơ đồ

Với `[1, 0, 2, 3, 0, 4, 5, 0]`, đếm được `zeros = 3`. Đi từ cuối về, `zeros` là số 0 trong `arr[0..i]`:

```mermaid
flowchart TD
    A["i = 7, x = 0, zeros = 3<br/>ô 10, 9: tràn, bỏ"] --> B["i = 6, x = 5, zeros = 2<br/>ô 8: tràn"]
    B --> C["i = 5, x = 4, zeros = 2<br/>arr[7] = 4"]
    C --> D["i = 4, x = 0, zeros = 2<br/>arr[6] = 0, arr[5] = 0"]
    D --> E["i = 3, x = 3: arr[4] = 3<br/>i = 2, x = 2: arr[3] = 2"]
    E --> F["i = 1, x = 0, zeros = 1<br/>arr[2] = 0, arr[1] = 0"]
    F --> G(["i = 0: arr[0] = 1<br/>→ [1, 0, 0, 2, 3, 0, 0, 4]"])
```

Quy tắc cho từng phần tử:

```mermaid
flowchart LR
    X["Đọc arr[i]"] --> W1{"i + zeros < n?"}
    W1 -- "Có" --> G1["arr[i + zeros] = arr[i]"]
    W1 -- "Không" --> Z
    G1 --> Z{"arr[i] == 0?"}
    Z -- "Có" --> D["zeros -= 1<br/>nếu i + zeros < n: ghi 0 vào đó"]
    Z -- "Không" --> N(["sang i - 1"])
    D --> N
```

### Các bước giải

1. Đếm `zeros` = số số 0 trong cả mảng.
2. Duyệt `i` từ `n - 1` về `0`:
   - Nếu `i + zeros < n`, ghi `arr[i]` vào `arr[i + zeros]`.
   - Nếu `arr[i] == 0`: giảm `zeros`, và nếu `i + zeros < n` thì ghi thêm 0 vào `arr[i + zeros]` (bản sao thứ nhất).

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt.
- **Bộ nhớ:** O(1) thêm.

### Sau bài này bạn nên biết

- Khi các phần tử chỉ **dịch sang phải**, hãy ghi từ phải sang trái; khi chỉ **dịch sang trái** (như xóa phần tử), ghi từ trái sang phải.
- Tính trước "độ dịch" của mỗi phần tử giúp biến một thao tác chèn O(n) lặp lại thành một lượt O(n).
- Cẩn thận ca số 0 nằm ngay biên: bản sao thứ hai có thể tràn trong khi bản sao thứ nhất vẫn vừa (ví dụ `[1, 0, 9]` → `[1, 0, 0]`).

### Bài nâng cao gợi ý

- [88. Merge Sorted Array](#p0088): trộn hai mảng tại chỗ bằng cách ghi từ cuối, cùng tư duy.
- [27. Remove Element](#p0027): xóa phần tử tại chỗ, chiều ngược lại (dịch sang trái).
- [283. Move Zeroes](#p0283): dồn các số 0 về cuối tại chỗ bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p1237"></a>1237. Find Positive Integer Solution for a Given Equation

**Độ khó:** Trung bình · **Tag:** Math, Two Pointers, Binary Search, Interactive · [Đề bài trên LeetCode](https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/) · [Lời giải 4 ngôn ngữ](../../medium/1237-find-positive-integer-solution-for-a-given-equation/) · **[▶ Xem hoạt hình](../../medium/1237-find-positive-integer-solution-for-a-given-equation/animation.html)**

### Bài toán hỏi gì

Có một hàm ẩn `f(x, y)` tăng ngặt theo cả `x` lẫn `y`. Ta chỉ được gọi hàm, không được xem công thức. Hãy liệt kê mọi cặp số nguyên dương `x, y` (mỗi số không quá 1000) cho `f(x, y)` bằng một giá trị `z` cho trước.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findSolution(customfunction: CustomFunction, z: int) → int[][]`

```text
function_id = 1, z = 5
→ [[1, 4], [2, 3], [3, 2], [4, 1]]

function_id = 2, z = 5
→ [[1, 5], [5, 1]]

function_id = 1, z = 1
→ []
```

- `function_id` chỉ chọn công thức ẩn; hàm nhận `customfunction` (gọi `f(x, y)`) và `z`.
- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Với `z = 5`, các kết quả của ví dụ đầu khớp với công thức `x + y`: `1 + 4`, `2 + 3`, `3 + 2`, `4 + 1` đều bằng 5. Ở ví dụ thứ hai công thức ẩn là `x * y`, mà 5 chỉ viết được thành `1 * 5` hoặc `5 * 1`, nên chỉ có hai cặp.

### Giới hạn

- `1 ≤ function_id ≤ 9`
- `1 ≤ z ≤ 100`
- Đảm bảo các nghiệm của `f(x, y) = z` nằm trong khoảng `1 ≤ x, y ≤ 1000`
- Đảm bảo `f(x, y)` nằm trong phạm vi số nguyên có dấu 32 bit nếu `1 ≤ x, y ≤ 1000`

### Cách nghĩ

- **Vét cạn:** thử mọi cặp, tức 10^6 lần gọi. Chạy được, nhưng bỏ phí thông tin quan trọng nhất: `f` đơn điệu.
- **Tốt hơn một chút:** với mỗi `x`, tìm nhị phân `y`. Mất khoảng 1000 · 10 lần gọi.
- **Câu hỏi then chốt:** hình dung bảng 1000 x 1000 các giá trị `f(x, y)`. Mỗi hàng tăng dần, mỗi cột tăng dần, giống hệt một **ma trận đã sắp xếp theo hàng và cột** ([240. Search a 2D Matrix II](08-tim-kiem-nhi-phan.md#p0240)). Với ma trận như vậy, có một góc đặc biệt: đứng ở `x = 1, y = 1000` (nhỏ nhất theo `x`, lớn nhất theo `y`), mỗi phép so sánh loại bỏ trọn một hàng hoặc một cột.
  - `f < z`: với `y` hiện tại, mọi `x` nhỏ hơn còn cho giá trị nhỏ hơn nữa, mà `y` lớn hơn đã bị loại. Vậy `x` này hết hy vọng, tăng `x`.
  - `f > z`: tương tự, `y` này hết hy vọng, giảm `y`.
  - `f = z`: ghi nhận. Vì `f` tăng ngặt, cùng một `x` không thể có `y` thứ hai, nên tăng `x` và giảm `y` cùng lúc.
- Đây chính là **hai con trỏ** như [167. Two Sum II - Input Array Is Sorted](#p0167), chỉ là "mảng" ở đây là một hàm hai biến. Tổng số bước không quá 2000.

### Kiến thức cần có trước

- Hai con trỏ trên mảng đã sắp xếp: [167. Two Sum II - Input Array Is Sorted](#p0167).
- Tìm kiếm trên ma trận sắp xếp theo hàng và cột: [240. Search a 2D Matrix II](08-tim-kiem-nhi-phan.md#p0240).
- Bài tương tác: chỉ dùng API được cấp (ở đây là `customfunction.f`).

### Ý tưởng và sơ đồ

Quy tắc di chuyển của "bậc thang":

```mermaid
flowchart TD
    S["x = 1, y = 1000"] --> L{"x ≤ 1000 và y ≥ 1?"}
    L -- "Không" --> R(["trả danh sách cặp"])
    L -- "Có" --> V["v = f(x, y)"]
    V --> C{"so v với z"}
    C -- "v < z" --> X["x = x + 1<br/>(bỏ cả hàng x)"]
    C -- "v > z" --> Y["y = y - 1<br/>(bỏ cả cột y)"]
    C -- "v = z" --> B["ghi [x, y]<br/>x = x + 1, y = y - 1"]
    X --> L
    Y --> L
    B --> L
```

Ví dụ `f(x, y) = x + y`, `z = 5` (thu nhỏ biên trên còn 5 để dễ theo dõi):

```mermaid
flowchart LR
    A["(1,5): 6 > 5<br/>y = 4"] --> B["(1,4): 5 = 5<br/>ghi, sang (2,3)"]
    B --> C["(2,3): 5<br/>ghi, sang (3,2)"]
    C --> D["(3,2): 5<br/>ghi, sang (4,1)"]
    D --> E["(4,1): 5<br/>ghi, y = 0 → dừng"]
```

Kết quả `[[1,4],[2,3],[3,2],[4,1]]`. Thứ tự các cặp không quan trọng, nên bộ kiểm thử so sánh không theo thứ tự. Bộ kiểm thử dựng `CustomFunction` từ dạng `[function_id, z]` của LeetCode (9 hàm như `x + y`, `x * y`, `x^3 + y^3`...) và báo lỗi ngay nếu lời giải gọi `f` với `x` hoặc `y` ngoài `1..1000`.

### Các bước giải

1. Khởi tạo `x = 1`, `y = 1000`, danh sách kết quả rỗng.
2. Lặp khi `x ≤ 1000` và `y ≥ 1`: tính `v = f(x, y)`.
3. `v < z` thì tăng `x`; `v > z` thì giảm `y`; bằng thì ghi `[x, y]`, tăng `x` và giảm `y`.
4. Trả kết quả.

### Độ phức tạp

- **Thời gian:** O(X + Y) lần gọi `f`, tối đa 2000, vì mỗi bước dịch ít nhất một con trỏ.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- Hàm hai biến **đơn điệu theo từng biến** cho ta một ma trận sắp xếp ẩn; đi từ góc "một tăng một giảm" để mỗi bước loại một hàng hoặc một cột.
- Chọn góc sai (ví dụ `(1, 1)`) thì cả hai hướng đều làm `f` tăng, so sánh không loại được gì.
- Tăng **ngặt** bảo đảm mỗi `x` có tối đa một `y` khớp, nên sau khi khớp được dịch cả hai con trỏ.
- Với bài tương tác, hãy tôn trọng miền giá trị của API (ở đây `1..1000`), vì gọi ngoài miền có thể tràn số hoặc bị cấm.

### Bài nâng cao gợi ý

- [240. Search a 2D Matrix II](08-tim-kiem-nhi-phan.md#p0240): cùng kỹ thuật bậc thang trên ma trận thật.
- [1351. Count Negative Numbers in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p1351): đi bậc thang để đếm thay vì tìm.
- [633. Sum of Square Numbers](#p0633): hai con trỏ trên `a^2 + b^2 = c`, đúng là trường hợp `f(x, y) = x^2 + y^2`.
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378): kết hợp bậc thang với tìm nhị phân trên giá trị.

### Bài liên quan (cùng tag)

- [633. Sum of Square Numbers](#p0633) (Binary Search, Math, Two Pointers)
- [3896. Minimum Operations to Transform Array into Alternating Prime](#p3896) (Binary Search, Math, Two Pointers)
- [69. Sqrt(x)](08-tim-kiem-nhi-phan.md#p0069) (Binary Search, Math)
- [167. Two Sum II - Input Array Is Sorted](#p0167) (Binary Search, Two Pointers)
- [189. Rotate Array](#p0189) (Math, Two Pointers)
- [202. Happy Number](05-toan-va-bit.md#p0202) (Math, Two Pointers)

---

## <a id="p1332"></a>1332. Remove Palindromic Subsequences

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/remove-palindromic-subsequences/) · [Lời giải 4 ngôn ngữ](../../easy/1332-remove-palindromic-subsequences/) · **[▶ Xem hoạt hình](../../easy/1332-remove-palindromic-subsequences/animation.html)**

### Bài toán hỏi gì

Một chuỗi chỉ gồm `'a'` và `'b'`. Mỗi bước được xóa một **dãy con** (không cần liên tiếp) có tính đối xứng. Hỏi cần ít nhất bao nhiêu bước để chuỗi thành rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removePalindromeSub(s: string) → int`

```text
s = "ababa"
→ 1

s = "abb"
→ 2

s = "baabb"
→ 2
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `"abb"` không đối xứng nên không thể xóa hết trong một bước. Xóa dãy con `"a"` rồi xóa `"bb"`, cả hai đều đối xứng, là xong sau 2 bước.

### Giới hạn

- `1 ≤ s.length ≤ 1000`
- `s[i]` là `'a'` hoặc `'b'`

### Cách nghĩ

- **Cái bẫy:** đọc nhầm "dãy con" thành "chuỗi con liên tiếp" sẽ dẫn đến quy hoạch động phức tạp. Hãy đọc kỹ đề.
- **Dãy con** được phép bỏ qua ký tự. Vậy tất cả chữ `'a'` gộp lại là `"aaa..."`, một dãy con đối xứng. Tương tự với tất cả chữ `'b'`.
- **Hệ quả:** chỉ cần **tối đa 2 bước**: xóa hết `'a'`, rồi xóa hết `'b'`.
- Khi nào chỉ cần 1 bước? Khi toàn bộ chuỗi đã đối xứng. Ngược lại, chuỗi không đối xứng thì không thể xóa hết trong một bước (vì bước đó phải xóa cả chuỗi).
- Chuỗi rỗng cần 0 bước.
- Đáp án chỉ có thể là 0, 1 hoặc 2. Bài "Easy" này thực ra là bài kiểm tra khả năng **quan sát** chứ không phải kỹ thuật.

### Kiến thức cần có trước

- Phân biệt **dãy con** (subsequence) và **chuỗi con** (substring).
- Kiểm tra chuỗi đối xứng bằng hai con trỏ, như [125. Valid Palindrome](#p0125).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Chuỗi s chỉ gồm a và b"] --> E{"s rỗng?"}
    E -- "Có" --> Z(["0 bước"])
    E -- "Không" --> P{"s đối xứng?"}
    P -- "Có" --> O(["1 bước: xóa cả chuỗi"])
    P -- "Không" --> T(["2 bước: xóa hết 'a', rồi hết 'b'"])
```

Ví dụ với `s = "baabb"`:

```mermaid
flowchart LR
    A["baabb"] -- "xóa dãy con 'aa'" --> B["bbb"]
    B -- "xóa dãy con 'bbb'" --> C(["chuỗi rỗng sau 2 bước"])
```

### Các bước giải

1. Nếu chuỗi rỗng, trả về 0.
2. Dùng hai con trỏ `i` từ đầu, `j` từ cuối; nếu gặp `s[i] != s[j]` thì trả về 2.
3. Nếu hai con trỏ gặp nhau mà không lệch, trả về 1.

### Độ phức tạp

- **Thời gian:** O(n) cho việc kiểm tra đối xứng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đọc kỹ đề: "subsequence" và "substring" dẫn tới hai bài toán rất khác nhau.
- Khi bảng chữ cái rất nhỏ, hãy hỏi "nhóm theo ký tự thì sao?"; đáp án có khi chỉ là hằng số.
- Chứng minh cận trên (luôn làm được trong 2 bước) và cận dưới (không đối xứng thì không thể 1 bước) là cách chắc chắn để tin vào một đáp án "quá đơn giản".

### Bài nâng cao gợi ý

- [516. Longest Palindromic Subsequence](10-quy-hoach-dong.md#p0516): dãy con đối xứng dài nhất, bài quy hoạch động kinh điển.
- [680. Valid Palindrome II](#p0680): kiểm tra đối xứng khi được xóa một ký tự, mở rộng kỹ thuật hai con trỏ.
- [1312. Minimum Insertion Steps to Make a String Palindrome](10-quy-hoach-dong.md#p1312): liên hệ giữa dãy con đối xứng và số thao tác tối thiểu.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p1471"></a>1471. The k Strongest Values in an Array

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/the-k-strongest-values-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/1471-the-k-strongest-values-in-an-array/) · **[▶ Xem hoạt hình](../../medium/1471-the-k-strongest-values-in-an-array/animation.html)**

### Bài toán hỏi gì

Lấy trung vị `m` của mảng theo quy ước: phần tử ở chỉ số `(n - 1) / 2` (chia nguyên) sau khi sắp xếp. Một giá trị "mạnh hơn" giá trị khác nếu nó cách `m` xa hơn, hoặc cách bằng nhau nhưng lớn hơn. Trả về `k` giá trị mạnh nhất, thứ tự tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getStrongest(arr: int[], k: int) → int[]`

```text
arr = [1, 2, 3, 4, 5], k = 2
→ [5, 1]

arr = [1, 1, 3, 5, 5], k = 2
→ [5, 5]

arr = [6, 7, 11, 7, 6, 8], k = 5
→ [11, 8, 6, 6, 7]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Trung vị là 3. Số 5 và số 1 cùng cách 3 hai đơn vị, xa hơn 2 và 4 (cách một đơn vị), nên hai giá trị mạnh nhất là 5 và 1. Trong hai số này, 5 mạnh hơn vì lớn hơn.

### Giới hạn

- `1 ≤ arr.length ≤ 10⁵`
- `-10⁵ ≤ arr[i] ≤ 10⁵`
- `1 ≤ k ≤ arr.length`

### Cách nghĩ

- **Ngây thơ:** tính trung vị, rồi sắp xếp mảng theo khóa (khoảng cách tới `m` giảm dần, giá trị giảm dần) và lấy `k` phần tử đầu. Vẫn là O(n log n), hoàn toàn chấp nhận được, nhưng cần viết bộ so sánh hai tiêu chí.
- **Quan sát:** để có `m` ta **đã phải sắp xếp** mảng. Trên mảng đã sắp xếp, khoảng cách tới `m` tăng dần khi đi **ra xa** trung vị về hai phía. Vậy giá trị mạnh nhất còn lại luôn nằm ở **một trong hai đầu** của đoạn chưa lấy.
- Đó là tín hiệu của **hai con trỏ từ hai đầu**: so sánh đầu trái và đầu phải, lấy cái mạnh hơn, thu hẹp đoạn. Giống hệt bước trộn ngược của [977. Squares of a Sorted Array](#p0977).
- **Hòa:** khi hai đầu cách `m` bằng nhau, đầu phải luôn có giá trị lớn hơn (hoặc bằng), nên ưu tiên đầu phải. Viết điều kiện lấy bên trái là `>` nghiêm ngặt là đủ.

### Kiến thức cần có trước

- Sắp xếp và định nghĩa trung vị theo chỉ số.
- Hai con trỏ chạy từ hai đầu, như [11. Container With Most Water](#p0011) hay [167. Two Sum II - Input Array Is Sorted](#p0167).

### Ý tưởng và sơ đồ

Ví dụ `[6, 7, 11, 7, 6, 8]`, `k = 5`. Sắp xếp: `[6, 6, 7, 7, 8, 11]`, `m = sorted[2] = 7`.

```mermaid
flowchart TD
    S["i = 0 (6), j = 5 (11)<br/>khoảng cách 1 vs 4"] -- "lấy 11" --> A["i = 0 (6), j = 4 (8)<br/>1 vs 1, hòa"]
    A -- "hòa: lấy phải 8" --> B["i = 0 (6), j = 3 (7)<br/>1 vs 0"]
    B -- "lấy 6" --> C["i = 1 (6), j = 3 (7)<br/>1 vs 0"]
    C -- "lấy 6" --> D["i = 2 (7), j = 3 (7)<br/>0 vs 0, hòa"]
    D -- "lấy phải 7" --> R(["[11, 8, 6, 6, 7]"])
```

Quy tắc chọn mỗi bước:

```mermaid
flowchart LR
    Q{"m - a[i] > a[j] - m ?"} -- "Có" --> L["Lấy a[i], i++"]
    Q -- "Không (kể cả hòa)" --> R["Lấy a[j], j--"]
```

### Các bước giải

1. Sắp xếp bản sao của mảng, lấy `m = sorted[(n - 1) / 2]`.
2. Đặt `i = 0`, `j = n - 1`.
3. Lặp `k` lần: nếu `m - sorted[i] > sorted[j] - m` thì lấy `sorted[i]` và tăng `i`; ngược lại lấy `sorted[j]` và giảm `j`.
4. Trả về danh sách đã lấy.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; phần chọn chỉ O(k).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- Khi "độ tốt" tăng dần về hai phía của một điểm trên mảng đã sắp xếp, **hai con trỏ từ hai đầu** cho các phần tử theo thứ tự độ tốt giảm dần.
- Xử lý tiêu chí phụ khi hòa bằng cách chọn đúng phía, thay vì bộ so sánh phức tạp.
- Đọc kỹ định nghĩa trung vị của đề: ở đây không lấy trung bình hai phần tử giữa.
- Trong JS, nhớ dùng `sort((a, b) => a - b)` vì mặc định sắp xếp theo chuỗi.

### Bài nâng cao gợi ý

- [658. Find K Closest Elements](#p0658): ngược lại, tìm `k` phần tử **gần** một giá trị nhất, thu hẹp cửa sổ từ hai đầu hoặc tìm kiếm nhị phân.
- [973. K Closest Points to Origin](17-sap-xep-heap-chia-de-tri.md#p0973): top-k theo khoảng cách, luyện heap hoặc quickselect khi không có sẵn mảng sắp xếp.
- [977. Squares of a Sorted Array](#p0977): cùng mẫu hai con trỏ từ hai đầu với "độ lớn" tăng ra hai phía.

### Bài liên quan (cùng tag)

- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)
- [75. Sort Colors](#p0075) (Array, Sorting, Two Pointers)
- [88. Merge Sorted Array](#p0088) (Array, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Sorting, Two Pointers)

---

## <a id="p1498"></a>1498. Number of Subsequences That Satisfy the Given Sum Condition

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-subsequences-that-satisfy-the-given-sum-condition/) · [Lời giải 4 ngôn ngữ](../../medium/1498-number-of-subsequences-that-satisfy-the-given-sum-condition/) · **[▶ Xem hoạt hình](../../medium/1498-number-of-subsequences-that-satisfy-the-given-sum-condition/animation.html)**

### Bài toán hỏi gì

Đếm số dãy con khác rỗng mà phần tử nhỏ nhất cộng phần tử lớn nhất không vượt quá `target`. Kết quả lấy modulo 10⁹ + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `numSubseq(nums: int[], target: int) → int`

```text
nums = [3, 5, 6, 7], target = 9
→ 4

nums = [3, 3, 6, 8], target = 10
→ 6

nums = [2, 3, 3, 4, 6, 7], target = 12
→ 61
```

### Giải thích ví dụ

Bốn dãy con thỏa mãn là `[3]`, `[3, 5]`, `[3, 6]` và `[3, 5, 6]`, với tổng nhỏ nhất cộng lớn nhất lần lượt là 6, 8, 9, 9. Thêm 7 vào cùng 3 thì tổng là 10, còn dãy không có 3 thì tổng ít nhất cũng là `5 + 5 = 10`, đều vượt 9.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁶`
- `1 ≤ target ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** liệt kê 2ⁿ dãy con, với n tới 10⁵ là bất khả.
- **Quan sát 1, thứ tự không quan trọng:** điều kiện chỉ dính tới min và max, mà min và max của một tập không phụ thuộc thứ tự. Dãy con được xác định bởi tập chỉ số, nên ta có thể **sắp xếp** mảng mà số lượng không đổi.
- **Quan sát 2, cố định phần tử nhỏ nhất:** sau khi sắp xếp, giả sử phần tử nhỏ nhất được chọn là `a[left]`. Gọi `right` là chỉ số lớn nhất thỏa `a[left] + a[right] ≤ target`. Khi đó **mọi** tập con của các phần tử ở chỉ số `left+1 .. right` đều có thể đi kèm `a[left]` (max của chúng ≤ `a[right]`). Số dãy con là **2^(right − left)**, tính cả dãy chỉ có mình `a[left]`.
- **Quan sát 3, hai con trỏ:** khi `left` tăng thì `a[left]` tăng, nên `right` hợp lệ lớn nhất chỉ có thể **giảm**. Hai con trỏ tiến về phía nhau, tổng O(n) bước.
- Lũy thừa của 2 rất lớn, nên **tính trước** `pow2[i] mod (10⁹ + 7)`. Trong C# nhân bằng `long` để không tràn trước khi lấy modulo.

### Kiến thức cần có trước

- Sắp xếp và kỹ thuật hai con trỏ trên mảng đã sắp ([15. 3Sum](#p0015)).
- Đếm tổ hợp: một tập `m` phần tử có 2ᵐ tập con.
- Lấy modulo khi cộng và nhân số lớn.

### Ý tưởng và sơ đồ

Với `nums = [3, 5, 6, 7]`, `target = 9` (đã sắp):

```mermaid
flowchart TD
    A["left = 0 (3), right = 3 (7)<br/>3 + 7 = 10 > 9 → right = 2"] --> B["3 + 6 = 9 ≤ 9<br/>cộng 2^(2-0) = 4, left = 1"]
    B --> C["left = 1 (5), right = 2 (6)<br/>5 + 6 = 11 > 9 → right = 1"]
    C --> D["5 + 5 = 10 > 9 → right = 0"]
    D --> R(["left > right, đáp án 4"])
```

Bốn dãy con được đếm khi min là 3: `[3]`, `[3, 5]`, `[3, 6]`, `[3, 5, 6]`.

```mermaid
flowchart LR
    S["Sắp xếp, tính pow2"] --> Q{"left <= right?"}
    Q -- "Không" --> E(["Trả ans"])
    Q -- "Có" --> C{"a[left] + a[right] <= target?"}
    C -- "Có" --> ADD["ans += pow2[right - left]<br/>left++"] --> Q
    C -- "Không" --> DEC["right--"] --> Q
```

### Các bước giải

1. Sắp xếp mảng tăng dần.
2. Tính `pow2[0..n-1]` với `pow2[i] = 2 * pow2[i-1] mod M`.
3. `left = 0`, `right = n - 1`, `ans = 0`.
4. Khi `left ≤ right`: nếu `a[left] + a[right] ≤ target` thì cộng `pow2[right - left]` vào `ans` và tăng `left`; ngược lại giảm `right`.
5. Trả về `ans mod M`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; vòng hai con trỏ là O(n).
- **Bộ nhớ:** O(n) cho bảng lũy thừa (và bản sao đã sắp trong JS, TS, C#).

### Sau bài này bạn nên biết

- Bài về **dãy con** mà điều kiện chỉ dính tới min/max (hoặc tổng) thường cho phép **sắp xếp** trước.
- Mẫu **"cố định phần tử biên, đếm phần còn lại tự do"** biến đếm tổ hợp thành 2^(số phần tử tự do).
- Tính trước lũy thừa theo modulo thay vì gọi hàm mũ nhiều lần; cẩn thận tràn số khi nhân.
- Trường hợp `left == right` vẫn hợp lệ nếu `2 * a[left] ≤ target` (dãy con một phần tử).

### Bài nâng cao gợi ý

- [881. Boats to Save People](#p0881): hai con trỏ ghép phần tử nhẹ nhất với nặng nhất dưới một giới hạn.
- [891. Sum of Subsequence Widths](05-toan-va-bit.md#p0891): cùng ý "mỗi phần tử là min/max của 2^i dãy con", đếm đóng góp.
- [16. 3Sum Closest](#p0016): hai con trỏ trên mảng đã sắp để tìm tổng gần mục tiêu.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Sorting, Two Pointers)
- [658. Find K Closest Elements](#p0658) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p1537"></a>1537. Get the Maximum Score

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/get-the-maximum-score/) · [Lời giải 4 ngôn ngữ](../../hard/1537-get-the-maximum-score/) · **[▶ Xem hoạt hình](../../hard/1537-get-the-maximum-score/animation.html)**

### Bài toán hỏi gì

Có hai mảng tăng ngặt, mỗi mảng gồm các số khác nhau. Ta đi từ trái sang phải trên một mảng và được phép chuyển sang mảng kia tại các giá trị có mặt ở cả hai. Điểm là tổng các giá trị khác nhau đã đi qua; tìm điểm lớn nhất, lấy dư cho `10⁹ + 7`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSum(nums1: int[], nums2: int[]) → int`

```text
nums1 = [2, 4, 5, 8, 10], nums2 = [4, 6, 8, 9]
→ 30

nums1 = [1, 3, 5, 7, 9], nums2 = [3, 5, 100]
→ 109

nums1 = [1, 2, 3, 4, 5], nums2 = [6, 7, 8, 9, 10]
→ 40
```

### Giải thích ví dụ

Bắt đầu ở `nums1` với 2 và 4, chuyển sang `nums2` tại số 4 để lấy 6 và 8, rồi quay lại `nums1` tại số 8 để lấy 10. Tổng là `2 + 4 + 6 + 8 + 10 = 30`.

### Giới hạn

- `1 ≤ nums1.length, nums2.length ≤ 10⁵`
- `1 ≤ nums1[i], nums2[i] ≤ 10⁷`
- `nums1` và `nums2` tăng nghiêm ngặt

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn chuyển hoặc không tại mỗi giá trị chung, có thể tới 2^m đường đi.
- **Quan sát then chốt:** mọi đường đi đều **phải đi qua mọi giá trị chung**, vì giá trị đó nằm trên cả hai làn. Các giá trị chung cắt hai mảng thành những **đoạn tương ứng**, và giữa hai giá trị chung liên tiếp, đường đi nằm trọn trên một mảng.
- **Hệ quả:** các đoạn độc lập với nhau. Với mỗi đoạn, chỉ cần chọn mảng có tổng đoạn lớn hơn. Đây là một DP hai trạng thái rất gọn: "tổng tốt nhất nếu đang ở mảng 1" và "nếu đang ở mảng 2", hợp nhất tại mỗi giá trị chung.
- **Duyệt bằng hai con trỏ:** vì cả hai mảng đã sắp xếp, đi song song như bước trộn của merge sort; số nhỏ hơn cộng vào tổng của mảng nó, khi gặp số bằng nhau thì hợp nhất.
- **Bẫy lấy dư:** phải so sánh **tổng thật**, chỉ lấy dư ở cuối. Lấy dư giữa chừng có thể làm tổng lớn hơn trông nhỏ hơn và chọn sai đoạn. Tổng tối đa khoảng 2 · 10¹², vừa với số nguyên 64 bit và vẫn chính xác với kiểu số của JavaScript.

### Kiến thức cần có trước

- Hai con trỏ trên hai mảng đã sắp xếp, như bước trộn ở [88. Merge Sorted Array](#p0088).
- DP với ít trạng thái: giữ giá trị tốt nhất cho mỗi "làn".
- Số học modulo và tràn số.

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [2, 4, 5, 8, 10]`, `nums2 = [4, 6, 8, 9]`. Giá trị chung là 4 và 8:

```mermaid
flowchart LR
    S1["Đoạn đầu<br/>nums1: 2<br/>nums2: rỗng, 0<br/>chọn 2"] --> C1["Chung: 4<br/>tổng = 2 + 4 = 6"]
    C1 --> S2["Đoạn giữa<br/>nums1: 5<br/>nums2: 6<br/>chọn 6"]
    S2 --> C2["Chung: 8<br/>tổng = 6 + 6 + 8 = 20"]
    C2 --> S3["Đoạn cuối<br/>nums1: 10<br/>nums2: 9<br/>chọn 10"]
    S3 --> R(["Đáp án 30"])
```

Mỗi bước của hai con trỏ:

```mermaid
flowchart TD
    Q{"So sánh nums1[i] và nums2[j]"} -- "nums1[i] nhỏ hơn<br/>hoặc nums2 đã hết" --> A["sum1 += nums1[i], i++"]
    Q -- "nums2[j] nhỏ hơn<br/>hoặc nums1 đã hết" --> B["sum2 += nums2[j], j++"]
    Q -- "Bằng nhau" --> C["sum1 = sum2 =<br/>max(sum1, sum2) + giá trị<br/>i++, j++"]
```

### Các bước giải

1. `i = j = 0`, `sum1 = sum2 = 0`.
2. Khi còn phần tử ở ít nhất một mảng:
   - nếu `nums1[i]` nhỏ hơn (hoặc `nums2` đã hết): cộng vào `sum1`, tăng `i`;
   - nếu `nums2[j]` nhỏ hơn (hoặc `nums1` đã hết): cộng vào `sum2`, tăng `j`;
   - nếu bằng nhau: gán cả hai tổng bằng `max(sum1, sum2) + nums1[i]`, tăng cả hai.
3. Trả về `max(sum1, sum2) mod (10⁹ + 7)`.

### Độ phức tạp

- **Thời gian:** O(n + m), một lượt trộn.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Tìm **điểm bắt buộc phải đi qua**: chúng chia bài toán thành các đoạn độc lập.
- DP hai làn có thể viết như hai biến chạy song song và hợp nhất tại điểm giao.
- Với đề yêu cầu lấy dư, **so sánh trước, lấy dư sau** khi lời giải cần so sánh lớn nhỏ.
- Trong C# dùng `long` cho tổng; trong JavaScript số thực đôi vẫn chính xác tới 2⁵³.

### Bài nâng cao gợi ý

- [88. Merge Sorted Array](#p0088): kỹ thuật trộn hai mảng đã sắp xếp bằng hai con trỏ.
- [1754. Largest Merge Of Two Strings](04-xu-ly-chuoi.md#p1754): tham lam khi đi trên hai dãy song song.
- [1458. Max Dot Product of Two Subsequences](10-quy-hoach-dong.md#p1458): DP tổng quát trên hai dãy khi không có cấu trúc đoạn đơn giản.

### Bài liên quan (cùng tag)

- [3218. Minimum Cost for Cutting Cake I](10-quy-hoach-dong.md#p3218) (Array, Dynamic Programming, Greedy, Two Pointers)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Dynamic Programming, Greedy, Two Pointers)
- [11. Container With Most Water](#p0011) (Array, Greedy, Two Pointers)
- [42. Trapping Rain Water](#p0042) (Array, Dynamic Programming, Two Pointers)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming, Greedy)

---

## <a id="p1574"></a>1574. Shortest Subarray to be Removed to Make Array Sorted

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Stack, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/) · [Lời giải 4 ngôn ngữ](../../medium/1574-shortest-subarray-to-be-removed-to-make-array-sorted/) · **[▶ Xem hoạt hình](../../medium/1574-shortest-subarray-to-be-removed-to-make-array-sorted/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên, xóa đi **một đoạn con liên tiếp** (có thể rỗng) sao cho phần còn lại không giảm. Tìm độ dài nhỏ nhất của đoạn cần xóa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findLengthOfShortestSubarray(arr: int[]) → int`

```text
arr = [1, 2, 3, 10, 4, 2, 3, 5]
→ 3

arr = [5, 4, 3, 2, 1]
→ 4

arr = [1, 2, 3]
→ 0
```

### Giải thích ví dụ

Bỏ đoạn `[10, 4, 2]` dài 3, phần còn lại là `[1, 2, 3, 3, 5]` không giảm. Bỏ ít hơn không được: 10, 4, 2 giảm liên tiếp nên phải bỏ ít nhất hai số trong đó, mà bỏ `[10, 4]` thì còn 3 đứng trước 2, bỏ `[4, 2]` thì còn 10 đứng trước 3.

### Giới hạn

- `1 ≤ arr.length ≤ 10⁵`
- `0 ≤ arr[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi đoạn `[i, j]` để xóa rồi kiểm tra phần còn lại: O(n³), hoặc O(n²) nếu khéo. Quá chậm với n = 1e5.
- **Quan sát 1: phần còn lại = một tiền tố + một hậu tố.** Xóa một đoạn ở giữa thì giữ lại `arr[0..i]` và `arr[j..n-1]`.
- **Quan sát 2:** tiền tố giữ lại phải tự nó không giảm, nên nó nằm trong **tiền tố không giảm dài nhất** `arr[0..left]`. Tương tự, hậu tố nằm trong **hậu tố không giảm dài nhất** `arr[right..]`.
- **Câu hỏi mở khóa:** ngoài việc chỉ giữ tiền tố hoặc chỉ giữ hậu tố, làm sao **nối** chúng? Với mỗi `i ≤ left`, hậu tố phải bắt đầu ở `j ≥ right` đầu tiên có `arr[j] ≥ arr[i]`. Khi `i` tăng, `arr[i]` không giảm, nên `j` tương ứng **chỉ tiến về phải**. Đó là tín hiệu của **hai con trỏ**: tổng số bước của `j` chỉ là O(n).
- (Cũng có thể tìm `j` bằng tìm kiếm nhị phân trên hậu tố đã sắp xếp, O(n log n).)

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ trên hai dãy đã sắp xếp, như khi trộn hai mảng ([88. Merge Sorted Array](#p0088)).
- Tìm kiếm nhị phân cận dưới ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)) cho cách giải thay thế.
- Khái niệm tiền tố/hậu tố đơn điệu dài nhất.

### Ý tưởng và sơ đồ

Với `arr = [1, 2, 3, 10, 4, 2, 3, 5]`: tiền tố không giảm `[1, 2, 3, 10]` (`left = 3`), hậu tố không giảm `[2, 3, 5]` (`right = 5`).

```mermaid
flowchart LR
    P["Tiền tố: 1 2 3 10<br/>(chỉ số 0..3)"] --> M["Giữa: 4<br/>(chỉ số 4)"]
    M --> S["Hậu tố: 2 3 5<br/>(chỉ số 5..7)"]
```

Ứng viên ban đầu: chỉ giữ tiền tố (xóa 4) hoặc chỉ giữ hậu tố (xóa 5). Sau đó quét hai con trỏ:

```mermaid
flowchart TD
    A["i = 0 (1): j = 5 (2) ≥ 1<br/>xóa 5 - 0 - 1 = 4"] --> B["i = 1 (2): j = 5 (2) ≥ 2<br/>xóa 5 - 1 - 1 = 3"]
    B --> C["i = 2 (3): j tiến tới 6 (3)<br/>xóa 6 - 2 - 1 = 3"]
    C --> D["i = 3 (10): j tiến tới 8 (hết mảng)<br/>xóa 8 - 3 - 1 = 4"]
    D --> R(["Nhỏ nhất: 3"])
```

### Các bước giải

1. Tăng `left` khi `arr[left] ≤ arr[left + 1]`. Nếu `left` chạm cuối mảng, mảng đã sắp xếp: trả về 0.
2. Giảm `right` khi `arr[right - 1] ≤ arr[right]`.
3. `best = min(n - left - 1, right)`.
4. Đặt `j = right`. Với `i` từ 0 đến `left`: tiến `j` khi `j < n` và `arr[j] < arr[i]`, rồi `best = min(best, j - i - 1)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi con trỏ đi tối đa n bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Xóa một đoạn liên tiếp" tương đương "giữ một tiền tố và một hậu tố": đổi bài xóa thành bài **ghép**.
- Khi điều kiện ghép đơn điệu theo cả hai phía, hai con trỏ thay được tìm kiếm nhị phân.
- Cạm bẫy: quên trường hợp mảng đã sắp xếp (vòng lặp sẽ cho kết quả sai), và quên ứng viên "chỉ giữ hậu tố" khi `i` không giữ phần tử nào.
- Dùng `≤` (không giảm), không phải `<`: các giá trị bằng nhau được phép đứng cạnh.

### Bài nâng cao gợi ý

- [581. Shortest Unsorted Continuous Subarray](#p0581): đoạn ngắn nhất cần **sắp xếp lại** thay vì xóa.
- [1671. Minimum Number of Removals to Make Mountain Array](10-quy-hoach-dong.md#p1671): xóa phần tử (không liên tiếp) để thành mảng núi, dùng LIS hai chiều.
- [1658. Minimum Operations to Reduce X to Zero](03-cua-so-truot.md#p1658): cũng là bài "giữ tiền tố và hậu tố", giải bằng cửa sổ trượt.

### Bài liên quan (cùng tag)

- [1793. Maximum Score of a Good Subarray](#p1793) (Array, Binary Search, Monotonic Stack, Stack, Two Pointers)
- [42. Trapping Rain Water](#p0042) (Array, Monotonic Stack, Stack, Two Pointers)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack, Two Pointers)
- [456. 132 Pattern](07-ngan-xep.md#p0456) (Array, Binary Search, Monotonic Stack, Stack)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Monotonic Stack, Stack, Two Pointers)
- [962. Maximum Width Ramp](07-ngan-xep.md#p0962) (Array, Monotonic Stack, Stack, Two Pointers)

---

## <a id="p1585"></a>1585. Check If String Is Transformable With Substring Sort Operations

**Độ khó:** Khó · **Tag:** String, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/) · [Lời giải 4 ngôn ngữ](../../hard/1585-check-if-string-is-transformable-with-substring-sort-operations/) · **[▶ Xem hoạt hình](../../hard/1585-check-if-string-is-transformable-with-substring-sort-operations/animation.html)**

### Bài toán hỏi gì

Cho hai chuỗi chữ số `s` và `t` cùng độ dài. Mỗi thao tác chọn một đoạn con liên tiếp của `s` và sắp xếp nó tăng dần. Hỏi có thể biến `s` thành `t` bằng một số thao tác như vậy không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isTransformable(s: string, t: string) → bool`

```text
s = "84532", t = "34852"
→ true

s = "34521", t = "23415"
→ true

s = "12345", t = "12435"
→ false
```

### Giải thích ví dụ

Từ `"84532"`, sắp xếp đoạn `"53"` ở giữa thành `"35"` để được `"84352"`. Tiếp đó sắp xếp ba ký tự đầu `"843"` thành `"348"`, ta có `"34852"`, đúng bằng `t`.

### Giới hạn

- `s.length = t.length`
- `1 ≤ s.length ≤ 10⁵`
- `s` và `t` chỉ gồm các chữ số

### Cách nghĩ

- **Ngây thơ:** tìm kiếm trên không gian các chuỗi đạt được, số trạng thái bùng nổ theo cấp số mũ.
- **Chẻ nhỏ thao tác:** sắp xếp một đoạn có thể thực hiện bằng **bubble sort**, tức một chuỗi các lần đổi chỗ hai ký tự kề nhau mà ký tự lớn đứng trước. Ngược lại, mỗi lần đổi chỗ như vậy chính là sắp xếp một đoạn dài 2. Vậy hai mô hình **tương đương**: thao tác "sắp đoạn" = nhiều lần "một chữ số nhảy sang trái qua một chữ số **lớn hơn** kề nó".
- **Hệ quả:** một chữ số `d` chỉ đi sang trái vượt qua chữ số lớn hơn, **không bao giờ vượt qua chữ số nhỏ hơn hoặc bằng**. Hai chữ số bằng nhau không cần đổi thứ tự, nên bản thứ k của chữ số `d` trong `t` phải là bản thứ k của `d` trong `s`.
- **Tham lam từ trái sang phải:** dựng `t` từng ký tự. Với `t[k] = d`, ta phải đưa bản `d` trái nhất chưa dùng (vị trí `i` trong `s`) ra đầu phần còn lại. Điều đó khả thi khi và chỉ khi mọi chữ số chưa dùng nằm trước `i` đều **lớn hơn** `d`.
- **Kiểm tra nhanh:** chỉ có 10 loại chữ số. Giữ hàng đợi vị trí cho mỗi chữ số; với mỗi `e < d`, nếu vị trí đầu hàng đợi của `e` nhỏ hơn `i` thì có một chữ số nhỏ hơn chắn đường → không thể. Mỗi bước tốn tối đa 10 phép so sánh.

### Kiến thức cần có trước

- Bubble sort và tính chất: sắp xếp = dãy các phép đổi chỗ cặp kề nhau bị ngược thứ tự.
- Hàng đợi (queue) hoặc mảng + con trỏ đầu.
- Tư duy "bất biến": tìm điều không bao giờ thay đổi dưới thao tác (ở đây là thứ tự tương đối giữa chữ số nhỏ đứng trước chữ số lớn).

### Ý tưởng và sơ đồ

Quyết định cho mỗi ký tự của `t`:

```mermaid
flowchart TD
    A["Lấy d = t[k]"] --> B{"Hàng đợi của d rỗng?"}
    B -- "Có" --> F1(["false: thiếu chữ số d"])
    B -- "Không" --> C["i = đầu hàng đợi của d"]
    C --> D{"Có e < d với<br/>đầu hàng đợi của e < i?"}
    D -- "Có" --> F2(["false: chữ số nhỏ hơn chắn đường"])
    D -- "Không" --> E["Bỏ i khỏi hàng đợi của d<br/>sang ký tự tiếp theo"]
    E --> A
```

Ví dụ `s = "84532"`, `t = "34852"` (vị trí trong `s`: 8→0, 4→1, 5→2, 3→3, 2→4):

```mermaid
flowchart LR
    A["t[0] = 3, i = 3<br/>chữ số nhỏ hơn còn lại: 2 ở 4<br/>4 > 3, ổn"] --> B["t[1] = 4, i = 1<br/>2 ở 4, 3 đã dùng, ổn"]
    B --> C["t[2] = 8, i = 0<br/>không ai đứng trước 0, ổn"]
    C --> D["t[3] = 5, i = 2<br/>2 ở 4 > 2, ổn"]
    D --> E["t[4] = 2, i = 4, ổn"]
    E --> R(["true"])
```

Ngược lại với `s = "12345"`, `t = "12435"`: tới `t[2] = 4` (vị trí 3) thì chữ số 3 chưa dùng ở vị trí 2 nằm trước, và 3 < 4 nên 4 không thể vượt qua → `false`.

### Các bước giải

1. Với mỗi chữ số 0..9, lưu các vị trí của nó trong `s` theo thứ tự tăng vào một hàng đợi.
2. Duyệt `t`; với `d = t[k]`: nếu hàng đợi của `d` rỗng, trả về `false`.
3. Gọi `i` là đầu hàng đợi của `d`. Nếu có chữ số `e < d` mà đầu hàng đợi của `e` nhỏ hơn `i`, trả về `false`.
4. Lấy `i` ra khỏi hàng đợi của `d`.
5. Duyệt xong, trả về `true`.

### Độ phức tạp

- **Thời gian:** O(10 · n), mỗi ký tự của `t` kiểm tra tối đa 10 hàng đợi.
- **Bộ nhớ:** O(n) cho các vị trí.

### Sau bài này bạn nên biết

- Một thao tác "lớn" (sắp đoạn) thường **phân rã được thành thao tác nguyên tử** (đổi chỗ kề nhau). Phân tích trên thao tác nguyên tử dễ hơn nhiều.
- Tìm **bất biến**: điều gì không bao giờ xảy ra? Ở đây là chữ số nhỏ không bao giờ bị chữ số lớn vượt từ phải sang.
- Bảng chữ cái nhỏ (10 chữ số, 26 chữ cái) cho phép kiểm tra "mọi loại nhỏ hơn" trong thời gian hằng số.
- Không cần so sánh tần suất riêng: hàng đợi rỗng giữa chừng đã bắt được trường hợp hai chuỗi khác bộ chữ số.

### Bài nâng cao gợi ý

- [1505. Minimum Possible Integer After at Most K Adjacent Swaps On Digits](11-tham-lam.md#p1505): cũng đưa chữ số ra trước bằng đổi chỗ kề nhau, cần cây Fenwick để đếm chi phí.
- [777. Swap Adjacent in LR String](#p0777): mỗi ký tự chỉ di chuyển theo một hướng, kiểm tra bằng bất biến vị trí.
- [2337. Move Pieces to Obtain a String](#p2337): biến thể gần với bài trên, so khớp từng quân theo thứ tự.
- [1850. Minimum Adjacent Swaps to Reach the Kth Smallest Number](05-toan-va-bit.md#p1850): đếm số lần đổi chỗ kề nhau giữa hai chuỗi chữ số.

### Bài liên quan (cùng tag)

- [179. Largest Number](11-tham-lam.md#p0179) (Greedy, Sorting, String)
- [767. Reorganize String](11-tham-lam.md#p0767) (Greedy, Sorting, String)
- [1433. Check If a String Can Break Another String](04-xu-ly-chuoi.md#p1433) (Greedy, Sorting, String)
- [1520. Maximum Number of Non-Overlapping Substrings](04-xu-ly-chuoi.md#p1520) (Greedy, Sorting, String)
- [1647. Minimum Deletions to Make Character Frequencies Unique](11-tham-lam.md#p1647) (Greedy, Sorting, String)
- [2842. Count K-Subsequences of a String With Maximum Beauty](11-tham-lam.md#p2842) (Greedy, Sorting, String)

---

## <a id="p1616"></a>1616. Split Two Strings to Make Palindrome

**Độ khó:** Trung bình · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/split-two-strings-to-make-palindrome/) · [Lời giải 4 ngôn ngữ](../../medium/1616-split-two-strings-to-make-palindrome/) · **[▶ Xem hoạt hình](../../medium/1616-split-two-strings-to-make-palindrome/animation.html)**

### Bài toán hỏi gì

Hai chuỗi `a` và `b` có cùng độ dài. Cắt cả hai tại cùng một vị trí (phần đầu hoặc phần cuối có thể rỗng), rồi ghép phần đầu của chuỗi này với phần cuối của chuỗi kia: `a_đầu + b_cuối` hoặc `b_đầu + a_cuối`. Hỏi có cách cắt nào tạo ra một chuỗi đối xứng (palindrome) không?

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `checkPalindromeFormation(a: string, b: string) → bool`

```text
a = "x", b = "y"
→ true

a = "xbdef", b = "xecab"
→ false

a = "ulacfd", b = "jizalu"
→ true
```

### Giải thích ví dụ

Ở ví dụ thứ ba, cắt cả hai chuỗi tại vị trí 3: `a = "ula" + "cfd"`, `b = "jiz" + "alu"`. Ghép phần đầu của `a` với phần cuối của `b` được `"ulaalu"`, đọc xuôi hay ngược đều như nhau, nên đáp án là `true`.

### Giới hạn

- `1 ≤ a.length, b.length ≤ 10⁵`
- `a.length = b.length`
- `a` và `b` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí cắt (n + 1 vị trí), mỗi lần ghép chuỗi rồi kiểm tra đối xứng: O(n²). Với n tới 10⁵ thì quá chậm.
- **Nhìn vào cấu trúc của kết quả:** xét `a_đầu + b_cuối`. Chuỗi kết quả đối xứng thì ký tự đầu phải khớp ký tự cuối, tức `a[0] = b[n-1]`, rồi `a[1] = b[n-2]`, ... chừng nào cả hai vị trí còn thuộc phần "ngoài" của mỗi chuỗi.
- **Tham lam hai con trỏ:** cho `i` đi từ trái trên `a`, `j` đi từ phải trên `b`, tiến vào trong chừng nào `a[i] = b[j]`. Ghép được càng nhiều cặp ở vỏ ngoài càng tốt: phần giữa còn lại càng ngắn, càng dễ đối xứng. Không có lý do gì để dừng sớm.
- **Khi hai con trỏ dừng** (gặp cặp không khớp, hoặc gặp nhau), vị trí cắt phải rơi vào đoạn `[i, j]`. Lúc đó phần giữa `[i..j]` của kết quả đến **hoàn toàn từ một chuỗi**: hoặc toàn bộ từ `a` (cắt sát `j`), hoặc toàn bộ từ `b` (cắt sát `i`). Chỉ cần một trong hai đoạn `a[i..j]`, `b[i..j]` đối xứng là đủ.
- Làm tương tự cho trường hợp đổi vai `b_đầu + a_cuối`. Mỗi lần kiểm tra chỉ tốn O(n).

### Kiến thức cần có trước

- Kiểm tra chuỗi đối xứng bằng hai con trỏ ([125. Valid Palindrome](#p0125)).
- Kỹ thuật hai con trỏ đi từ hai đầu vào giữa.

### Ý tưởng và sơ đồ

Ví dụ `a = "ulacfd"`, `b = "jizalu"`, thử `a_đầu + b_cuối`:

```mermaid
flowchart LR
    S1["i=0, j=5<br/>a[0]='u' = b[5]='u' ✓"] --> S2["i=1, j=4<br/>a[1]='l' = b[4]='l' ✓"]
    S2 --> S3["i=2, j=3<br/>a[2]='a' = b[3]='a' ✓"]
    S3 --> S4["i=3, j=2<br/>i ≥ j: dừng"]
    S4 --> R(["Phần giữa rỗng → đối xứng<br/>'ula' + 'alu' = 'ulaalu'"])
```

Khi dừng giữa chừng, phần giữa đến từ một chuỗi duy nhất:

```mermaid
flowchart TD
    P["Hai con trỏ dừng tại i, j<br/>(vỏ ngoài đã khớp)"] --> Q1{"a[i..j] đối xứng?"}
    Q1 -- "Có" --> T(["true: cắt ngay sau j,<br/>giữa lấy từ a"])
    Q1 -- "Không" --> Q2{"b[i..j] đối xứng?"}
    Q2 -- "Có" --> T2(["true: cắt ngay tại i,<br/>giữa lấy từ b"])
    Q2 -- "Không" --> F(["Thử đổi vai a và b"])
```

### Các bước giải

1. Viết hàm `works(x, y)`: `i = 0`, `j = n - 1`; khi `i < j` và `x[i] = y[j]` thì `i++`, `j--`.
2. Trả về `true` nếu `x[i..j]` hoặc `y[i..j]` đối xứng.
3. Đáp án là `works(a, b) || works(b, a)`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi lần gọi `works` chỉ gồm vài lượt quét tuyến tính.
- **Bộ nhớ:** O(1), không tạo chuỗi mới.

### Sau bài này bạn nên biết

- Bài toán "ghép rồi kiểm tra" thường giải được **mà không cần ghép thật**: suy luận trực tiếp trên chỉ số của hai chuỗi gốc.
- **Tham lam ở vỏ ngoài:** với chuỗi đối xứng, khớp càng nhiều cặp ngoài cùng càng tốt; phần còn lại thu về bài toán nhỏ hơn.
- Đừng quên **cả hai chiều ghép**; và trường hợp chuỗi độ dài 1 luôn cho `true`.

### Bài nâng cao gợi ý

- [125. Valid Palindrome](#p0125): nền tảng kiểm tra đối xứng bằng hai con trỏ.
- [680. Valid Palindrome II](#p0680): được xóa tối đa một ký tự; cùng mẫu "khớp vỏ ngoài, rồi thử hai khả năng cho phần giữa".
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005): tìm chuỗi con đối xứng dài nhất, mở rộng từ tâm.
- [214. Shortest Palindrome](04-xu-ly-chuoi.md#p0214): thêm ký tự vào đầu để thành đối xứng, cần KMP hoặc băm chuỗi.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p1750"></a>1750. Minimum Length of String After Deleting Similar Ends

**Độ khó:** Trung bình · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/) · [Lời giải 4 ngôn ngữ](../../medium/1750-minimum-length-of-string-after-deleting-similar-ends/) · **[▶ Xem hoạt hình](../../medium/1750-minimum-length-of-string-after-deleting-similar-ends/animation.html)**

### Bài toán hỏi gì

Một chuỗi gồm các chữ `a`, `b`, `c`. Mỗi bước được xóa một dãy liên tiếp cùng một chữ ở đầu và một dãy cùng chữ đó ở cuối, miễn hai dãy không chồng lên nhau. Hỏi độ dài nhỏ nhất có thể còn lại.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumLength(s: string) → int`

```text
s = "ca"
→ 2

s = "cabaabac"
→ 0

s = "aabccabba"
→ 3
```

### Giải thích ví dụ

Ở ví dụ thứ hai, xóa chữ `c` ở hai đầu còn `"abaaba"`, xóa `a` ở hai đầu còn `"baab"`, xóa `b` còn `"aa"`, xóa nốt hai chữ `a` thì chuỗi rỗng, độ dài 0. Ở ví dụ đầu, hai đầu là `c` và `a` khác nhau nên không xóa được gì.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm các ký tự `'a'`, `'b'` và `'c'`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn độ dài dãy xóa ở mỗi bước, đệ quy: số nhánh bùng nổ.
- **Quan sát 1: nước đi là bắt buộc.** Nếu hai đầu khác chữ, không làm được gì nữa. Nếu hai đầu cùng chữ `c`, chỉ có một loại nước đi: xóa chữ `c` ở cả hai đầu.
- **Quan sát 2: xóa hết luôn có lợi.** Nếu chỉ xóa một phần dãy `c` ở đầu, đầu chuỗi vẫn là `c`; bước sau vẫn phải xóa tiếp `c`, hoặc tệ hơn bị kẹt. Xóa trọn dãy `c` ở mỗi đầu không bao giờ làm kết quả tệ đi. Đây là **tham lam** có chứng minh đơn giản.
- Vậy chỉ cần **hai con trỏ** tiến vào trong: mỗi vòng nuốt hết các ký tự bằng chữ chung ở hai đầu.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ từ hai đầu, như [125. Valid Palindrome](#p0125).
- Lập luận tham lam: chứng minh lựa chọn "xóa nhiều nhất" không làm mất lời giải tốt hơn.

### Ý tưởng và sơ đồ

Vòng lặp chính và điều kiện dừng:

```mermaid
flowchart TD
    S["l = 0, r = n - 1"] --> Q{"l < r và s[l] == s[r]?"}
    Q -- "Có" --> C["c = s[l]"]
    C --> L["Tiến l khi l <= r và s[l] == c"]
    L --> R["Lùi r khi l <= r và s[r] == c"]
    R --> Q
    Q -- "Không" --> OUT(["Trả về r - l + 1"])
```

Ví dụ `s = "aabccabba"`:

```mermaid
flowchart LR
    A["aabccabba<br/>hai đầu 'a'"] --> B["bccabb<br/>hai đầu 'b'"]
    B --> C["cca<br/>'c' khác 'a'"]
    C --> D(["Còn 3"])
```

Hai chi tiết tinh tế:

- Điều kiện ngoài là `l < r`: một ký tự đơn lẻ (`l == r`) không thể vừa là đầu vừa là cuối, nên `"aba"` dừng ở `"b"` với đáp án 1.
- Điều kiện trong là `l <= r`: khi đã bắt đầu một nước đi, hai con trỏ được phép nuốt sạch phần giữa, ví dụ `"aaa"` mất hết và `r` vượt qua `l`, cho đáp án 0.

### Các bước giải

1. Đặt `l = 0`, `r = n - 1`.
2. Khi `l < r` và `s[l] == s[r]`: lấy `c = s[l]`; tiến `l` qua mọi `c`; lùi `r` qua mọi `c` (luôn giữ `l <= r`).
3. Trả về `r - l + 1` (bằng 0 nếu hai con trỏ đã vượt nhau).

### Độ phức tạp

- **Thời gian:** O(n): mỗi con trỏ chỉ di chuyển vào trong, tổng cộng không quá `n` bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi nước đi gần như bị ép buộc, hãy tìm lựa chọn tham lam "làm nhiều nhất có thể" và kiểm chứng nó không gây hại.
- Hai con trỏ từ hai đầu xử lý gọn các bài "so khớp đầu và cuối".
- Phân biệt kỹ `<` và `<=` trong các vòng lặp lồng nhau; đây là nơi dễ sai lệch một nhất.

### Bài nâng cao gợi ý

- [125. Valid Palindrome](#p0125): hai con trỏ so khớp hai đầu chuỗi, bỏ qua ký tự không hợp lệ.
- [680. Valid Palindrome II](#p0680): hai con trỏ cho phép xóa tối đa một ký tự.
- [1332. Remove Palindromic Subsequences](#p1332): một bài "xóa để rút gọn chuỗi" khác, cần quan sát tinh tế về cấu trúc chuỗi.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p1764"></a>1764. Form Array by Concatenating Subarrays of Another Array

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, String Matching, Knuth–Morris–Pratt Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/) · [Lời giải 4 ngôn ngữ](../../medium/1764-form-array-by-concatenating-subarrays-of-another-array/) · **[▶ Xem hoạt hình](../../medium/1764-form-array-by-concatenating-subarrays-of-another-array/animation.html)**

### Bài toán hỏi gì

Cho một danh sách các nhóm (mỗi nhóm là một mảng số) và một mảng `nums`. Hỏi có thể tìm mỗi nhóm thành một **đoạn liên tiếp** trong `nums` sao cho các đoạn xuất hiện đúng theo thứ tự các nhóm và không chồng lên nhau hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canChoose(groups: int[][], nums: int[]) → bool`

```text
groups = [[1, -1, -1], [3, -2, 0]]
nums = [1, -1, 0, 1, -1, -1, 3, -2, 0]
→ true

groups = [[10, -2], [1, 2, 3, 4]], nums = [1, 2, 3, 4, 10, -2]
→ false

groups = [[1, 2, 3], [3, 4]], nums = [7, 7, 1, 2, 3, 4, 7, 7]
→ false
```

### Giải thích ví dụ

Nhóm `[1, -1, -1]` khớp với `nums` từ chỉ số 3 đến 5, nhóm `[3, -2, 0]` khớp từ chỉ số 6 đến 8. Hai đoạn đúng thứ tự và không chồng lên nhau nên kết quả là `true`.

### Giới hạn

- `groups.length = n`
- `1 ≤ n ≤ 10³`
- `1 ≤ groups[i].length, sum(groups[i].length) ≤ 10³`
- `1 ≤ nums.length ≤ 10³`
- `-10⁷ ≤ groups[i][j], nums[k] ≤ 10⁷`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt từng nhóm (quay lui). Số cách đặt bùng nổ theo số nhóm.
- **Câu hỏi then chốt:** nếu nhóm thứ nhất khớp được ở nhiều vị trí, ta nên chọn vị trí nào? Chọn vị trí **sớm nhất** không bao giờ tệ hơn: nó kết thúc sớm nhất, nên để lại phần `nums` dài nhất cho các nhóm sau. Mọi cách đặt hợp lệ dùng vị trí muộn hơn đều có thể "kéo" nhóm đầu về vị trí sớm nhất mà vẫn hợp lệ.
- Đây là lập luận **tham lam bằng trao đổi (exchange argument)**, giống hệt bài kiểm tra chuỗi con: khớp sớm nhất có thể rồi đi tiếp.
- Vậy chỉ cần một con trỏ `pos` chạy một chiều trên `nums`; với mỗi nhóm, dịch `pos` cho tới khi khớp.
- Việc "tìm nhóm trong mảng" chính là **so khớp chuỗi**; với dữ liệu nhỏ so khớp trực tiếp là đủ, còn KMP giúp mỗi nhóm chỉ tốn thời gian tuyến tính.

### Kiến thức cần có trước

- Duyệt mảng bằng con trỏ và so sánh đoạn con.
- Lập luận tham lam: vì sao chọn sớm nhất là an toàn ([392. Is Subsequence](#p0392)).
- (Tùy chọn) Thuật toán KMP cho so khớp chuỗi: [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028).

### Ý tưởng và sơ đồ

Với `groups = [[1,-1,-1],[3,-2,0]]`, `nums = [1,-1,0,1,-1,-1,3,-2,0]`:

```mermaid
flowchart LR
    S["pos = 0"] --> A["Nhóm [1,-1,-1]<br/>pos 0: 1,-1,0 lệch<br/>pos 1, 2 lệch<br/>pos 3: khớp"]
    A --> B["pos = 3 + 3 = 6"]
    B --> C["Nhóm [3,-2,0]<br/>pos 6: khớp"]
    C --> D["pos = 9"]
    D --> R(["Hết nhóm → true"])
```

Luồng xử lý cho mỗi nhóm:

```mermaid
flowchart TD
    G["Nhóm g, độ dài k"] --> Q{"pos + k vượt quá nums?"}
    Q -- "Có" --> F(["false"])
    Q -- "Không" --> M{"nums[pos..pos+k-1] == g?"}
    M -- "Không" --> P["pos += 1"] --> Q
    M -- "Có" --> N["pos += k<br/>sang nhóm tiếp theo"]
```

Bước `pos += k` (chứ không phải `pos += 1`) là điều đảm bảo hai đoạn không chồng lên nhau.

### Các bước giải

1. Đặt `pos = 0`.
2. Với mỗi nhóm `g` độ dài `k`: trong khi còn đủ `k` phần tử và đoạn tại `pos` khác `g`, tăng `pos`.
3. Nếu không còn đủ phần tử, trả về `false`.
4. Khớp được thì đặt `pos += k`.
5. Xử lý hết các nhóm thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n · m) trong trường hợp xấu nhất, với m là độ dài nhóm dài nhất; dùng KMP cho từng nhóm thì còn O(n + tổng độ dài các nhóm).
- **Bộ nhớ:** O(1) thêm (bản Python tạo lát cắt tạm O(m)).

### Sau bài này bạn nên biết

- Khi phải đặt nhiều mẫu theo thứ tự, **khớp sớm nhất** là lựa chọn tham lam đúng; hãy tập lập luận "đổi chỗ" để tự thuyết phục mình.
- Không chồng lấn nghĩa là nhảy qua cả đoạn vừa khớp.
- Nhận ra bài so khớp chuỗi trá hình trên mảng số: mọi kỹ thuật chuỗi (KMP, Z, băm lăn) đều dùng được.

### Bài nâng cao gợi ý

- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028): so khớp một mẫu trong chuỗi, nơi để luyện KMP.
- [392. Is Subsequence](#p0392): cùng tư duy tham lam "khớp sớm nhất", ở mức từng ký tự.
- [1392. Longest Happy Prefix](04-xu-ly-chuoi.md#p1392): chính là mảng tiền tố của KMP, giúp hiểu vì sao KMP tuyến tính.
- [459. Repeated Substring Pattern](04-xu-ly-chuoi.md#p0459): một ứng dụng khác của so khớp chuỗi và hàm tiền tố.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Greedy, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (Knuth–Morris–Pratt Algorithm, String Matching, Two Pointers)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Two Pointers)
- [455. Assign Cookies](#p0455) (Array, Greedy, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Two Pointers)

---

## <a id="p1793"></a>1793. Maximum Score of a Good Subarray

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Binary Search, Stack, Monotonic Stack, Cartesian Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-score-of-a-good-subarray/) · [Lời giải 4 ngôn ngữ](../../hard/1793-maximum-score-of-a-good-subarray/) · **[▶ Xem hoạt hình](../../hard/1793-maximum-score-of-a-good-subarray/animation.html)**

### Bài toán hỏi gì

Điểm của một đoạn con liên tiếp là **giá trị nhỏ nhất** trong đoạn nhân với **độ dài** đoạn. Chỉ xét các đoạn có chứa chỉ số `k`; hãy tìm điểm lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumScore(nums: int[], k: int) → int`

```text
nums = [1, 4, 3, 7, 4, 5], k = 3
→ 15

nums = [5, 5, 4, 5, 4, 1, 1, 1], k = 0
→ 20

nums = [7], k = 0
→ 7
```

### Giải thích ví dụ

Đoạn `[4, 3, 7, 4, 5]` từ chỉ số 1 đến 5 chứa chỉ số 3, có giá trị nhỏ nhất 3 và dài 5, điểm là `3 * 5 = 15`. Lấy thêm số 1 ở đầu thì điểm tụt còn `1 * 6 = 6`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 2·10⁴`
- `0 ≤ k < nums.length`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đầu `i <= k <= j`, giữ min khi kéo dài `j`: O(n²). Với n = 10^5 thì quá chậm.
- **Nhận diện:** "min × độ dài" chính là diện tích hình chữ nhật lớn nhất trong biểu đồ cột ([84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084)), chỉ thêm điều kiện hình chữ nhật phải phủ cột `k`. Có thể giải bằng ngăn xếp đơn điệu, nhưng điều kiện "phải chứa `k`" gợi ý một cách đơn giản hơn.
- **Câu hỏi mở khóa:** mọi đoạn hợp lệ đều chứa `k`, vậy sao không **bắt đầu từ `[k, k]` và nới rộng dần**? Mỗi bước phải thêm hoặc phần tử bên trái, hoặc bên phải. Nên chọn bên nào?
- Chọn **bên lớn hơn**. Lý do: điểm số phụ thuộc vào min, và ta muốn min giảm chậm nhất có thể. Với mỗi mức min `m`, đoạn tốt nhất có min ≥ `m` là đoạn rộng nhất quanh `k` mà mọi phần tử ≥ `m`. Chiến lược "đi về phía lớn hơn" chỉ bước qua một phần tử nhỏ hơn `m` khi cả hai phía đều đã chạm phần tử nhỏ hơn `m`, nên nó luôn đi qua đúng đoạn rộng nhất đó trước khi min tụt xuống dưới `m`.
- Vậy chỉ cần tính điểm sau mỗi bước nới rộng: n - 1 bước, O(n).

### Kiến thức cần có trước

- Hai con trỏ chạy ra ngoài từ một điểm (giống mở rộng quanh tâm trong bài palindrome).
- Bài toán hình chữ nhật lớn nhất trong biểu đồ cột [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084) để hiểu bản chất "min × độ dài".
- Lập luận tham lam: chứng minh lựa chọn cục bộ không bỏ lỡ đáp án tối ưu.

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 4, 3, 7, 4, 5]`, `k = 3`:

```mermaid
flowchart TD
    S["[7] min 7, dài 1 → 7"] --> A["trái 3, phải 4: chọn phải<br/>[7,4] min 4 → 8"]
    A --> B["trái 3, phải 5: chọn phải<br/>[7,4,5] min 4 → 12"]
    B --> C["trái 3, hết phải: chọn trái<br/>[3,7,4,5] min 3 → 12"]
    C --> D["trái 4: [4,3,7,4,5] min 3 → 15"]
    D --> E["trái 1: cả mảng min 1 → 6"]
    E --> R(["Đáp án 15"])
```

Quy tắc ở mỗi bước:

```mermaid
flowchart LR
    W["Cửa sổ [i, j], min = low"] --> Q{"nums[i-1] >= nums[j+1]?<br/>(ngoài biên coi là -1)"}
    Q -- "Có" --> L["i -= 1"]
    Q -- "Không" --> R["j += 1"]
    L --> U["low = min(low, giá trị mới)<br/>best = max(best, low × (j - i + 1))"]
    R --> U
    U --> W
```

### Các bước giải

1. `i = j = k`, `low = nums[k]`, `best = low`.
2. Khi cửa sổ còn nới được: lấy `left = nums[i-1]` (hoặc -1 nếu `i = 0`), `right = nums[j+1]` (hoặc -1 nếu `j = n-1`).
3. Nếu `left >= right` thì nới trái, ngược lại nới phải; cập nhật `low` bằng giá trị vừa thêm.
4. Cập nhật `best = max(best, low × (j - i + 1))`.
5. Khi cửa sổ phủ cả mảng, trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bước nới cửa sổ thêm một phần tử.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi đáp án **bắt buộc chứa một điểm cố định**, hãy thử nới rộng từ điểm đó bằng hai con trỏ.
- Tham lam "đi về phía lớn hơn" giữ cho min giảm chậm nhất; hãy tập chứng minh vì sao nó không bỏ sót đoạn tối ưu cho từng mức min.
- Dùng -1 cho phía đã hết là mẹo gọn: mọi giá trị đều dương nên phía còn lại luôn được chọn.
- Kiểm tra tràn số: min ≤ 2·10^4 và độ dài ≤ 10^5 nên tích ≤ 2·10^9, vừa trong số nguyên 32 bit có dấu.
- Cách khác: ngăn xếp đơn điệu tìm biên trái/phải gần nhất nhỏ hơn cho mỗi phần tử, rồi chỉ nhận những đoạn phủ `k`.

### Bài nâng cao gợi ý

- [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084): bài gốc "min × độ dài" không có ràng buộc chứa `k`, giải bằng ngăn xếp đơn điệu.
- [85. Maximal Rectangle](07-ngan-xep.md#p0085): đưa bài biểu đồ cột lên ma trận 0/1.
- [1856. Maximum Subarray Min-Product](07-ngan-xep.md#p1856): thay độ dài bằng tổng đoạn, cần thêm tổng tiền tố.
- [907. Sum of Subarray Minimums](07-ngan-xep.md#p0907): cùng kỹ thuật tìm phạm vi mà mỗi phần tử là min.

### Bài liên quan (cùng tag)

- [1574. Shortest Subarray to be Removed to Make Array Sorted](#p1574) (Array, Binary Search, Monotonic Stack, Stack, Two Pointers)
- [42. Trapping Rain Water](#p0042) (Array, Monotonic Stack, Stack, Two Pointers)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Monotonic Stack, Stack, Two Pointers)
- [456. 132 Pattern](07-ngan-xep.md#p0456) (Array, Binary Search, Monotonic Stack, Stack)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Monotonic Stack, Stack, Two Pointers)
- [654. Maximum Binary Tree](13-cay-nhi-phan.md#p0654) (Array, Cartesian Tree, Monotonic Stack, Stack)

---

## <a id="p1813"></a>1813. Sentence Similarity III

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/sentence-similarity-iii/) · [Lời giải 4 ngôn ngữ](../../medium/1813-sentence-similarity-iii/) · **[▶ Xem hoạt hình](../../medium/1813-sentence-similarity-iii/animation.html)**

### Bài toán hỏi gì

Hai câu (các từ cách nhau một dấu cách) được gọi là tương tự nếu có thể chèn **một khối từ liên tiếp** (có thể rỗng) vào một câu để được câu kia. Xác định hai câu cho trước có tương tự không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `areSentencesSimilar(sentence1: string, sentence2: string) → bool`

```text
sentence1 = "My name is Haley", sentence2 = "My Haley"
→ true

sentence1 = "of", sentence2 = "A lot of words"
→ false

sentence1 = "Eating right now", sentence2 = "Eating"
→ true
```

### Giải thích ví dụ

Chèn khối từ liên tiếp `"name is"` vào giữa `"My"` và `"Haley"` của câu thứ hai thì được `"My name is Haley"`, đúng bằng câu thứ nhất. Vì vậy hai câu tương tự.

### Giới hạn

- `1 ≤ sentence1.length, sentence2.length ≤ 100`
- `sentence1` và `sentence2` gồm chữ cái tiếng Anh viết thường, viết hoa và dấu cách
- Các từ trong `sentence1` và `sentence2` cách nhau đúng một dấu cách

### Cách nghĩ

- **Ngây thơ:** thử mọi vị trí chèn và mọi độ dài khối chèn vào câu ngắn, so với câu dài: O(L²) hoặc tệ hơn.
- **Đảo góc nhìn:** chèn một khối vào câu ngắn `a` để được câu dài `b` nghĩa là `b` = (một **tiền tố** của `a`) + (khối chèn) + (phần **hậu tố** còn lại của `a`). Nói cách khác, các từ của `a` phải khớp với **đầu** của `b` và **cuối** của `b`, phần giữa của `b` tùy ý.
- **Tham lam từ hai đầu:** khớp từ đầu càng nhiều càng tốt (tiền tố chung dài nhất), rồi khớp từ cuối càng nhiều càng tốt. Nếu tồn tại một cách chia hợp lệ, thì việc lấy tiền tố dài nhất không làm mất cách chia đó, vì phần còn lại vẫn phải khớp từ cuối.
- **Điều kiện:** tổng số từ khớp ở đầu và ở cuối phủ hết các từ của `a`. Phải giới hạn phần khớp cuối không chồng lên phần khớp đầu bên trong `a`.

### Kiến thức cần có trước

- Tách chuỗi thành mảng từ.
- Kỹ thuật hai con trỏ từ hai đầu mảng.
- Tiền tố chung dài nhất ([14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014)).

### Ý tưởng và sơ đồ

Với `a = "My Haley"` và `b = "My name is Haley"`:

```mermaid
flowchart LR
    subgraph B["Câu dài b"]
        b0["My"] --- b1["name"] --- b2["is"] --- b3["Haley"]
    end
    subgraph A["Câu ngắn a"]
        a0["My"] --- a1["Haley"]
    end
    a0 -. "khớp đầu, i = 1" .-> b0
    a1 -. "khớp cuối, j = 1" .-> b3
```

`i + j = 2 = len(a)`, nên hai câu tương tự (khối chèn là `"name is"`).

Quy trình:

```mermaid
flowchart TD
    S["Tách từ, a là mảng ngắn hơn"] --> P["i = số từ khớp từ đầu"]
    P --> Q["j = số từ khớp từ cuối<br/>(j < len(a) - i)"]
    Q --> C{"i + j == len(a)?"}
    C -- "Có" --> T(["true"])
    C -- "Không" --> F(["false"])
```

Ví dụ ngược: `a = "of"`, `b = "A lot of words"`. Từ `"of"` không khớp ở đầu (`"A"`) cũng không khớp ở cuối (`"words"`), nên `i + j = 0 < 1`: không tương tự, dù `"of"` có nằm trong `b`.

### Các bước giải

1. Tách hai câu thành mảng từ; gọi `a` là mảng ngắn hơn, `b` là mảng dài hơn.
2. Tăng `i` khi `a[i] == b[i]`.
3. Tăng `j` khi `j < len(a) - i` và từ thứ `j` tính từ cuối của hai mảng bằng nhau.
4. Trả về `i + j == len(a)`.

### Độ phức tạp

- **Thời gian:** O(L), L là tổng độ dài hai câu (tách từ và so sánh).
- **Bộ nhớ:** O(L) cho các mảng từ.

### Sau bài này bạn nên biết

- Bài "chèn/xóa một khối liên tiếp" thường quy về **tiền tố chung + hậu tố chung**.
- Hai con trỏ từ hai đầu là cách gọn để tìm cả hai phần đó.
- Bẫy: so sánh theo **từ**, không theo ký tự (`"Luky"` và `"Lucccky"` không tương tự); và chặn phần khớp cuối để không đếm một từ hai lần, ví dụ `a = "A"`, `b = "A b A"`.

### Bài nâng cao gợi ý

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014): tiền tố chung dài nhất, nền tảng của bài này.
- [1662. Check If Two String Arrays are Equivalent](01-mang-va-bang-bam.md#p1662): so sánh hai dãy mảnh chuỗi bằng con trỏ.
- [925. Long Pressed Name](#p0925): hai con trỏ trên hai chuỗi với quy tắc khớp đặc biệt.
- [884. Uncommon Words from Two Sentences](01-mang-va-bang-bam.md#p0884): một bài khác về so sánh từ giữa hai câu, dùng bảng băm.

### Bài liên quan (cùng tag)

- [522. Longest Uncommon Subsequence II](#p0522) (Array, String, Two Pointers)
- [524. Longest Word in Dictionary through Deleting](#p0524) (Array, String, Two Pointers)
- [809. Expressive Words](#p0809) (Array, String, Two Pointers)
- [821. Shortest Distance to a Character](#p0821) (Array, String, Two Pointers)
- [942. DI String Match](#p0942) (Array, String, Two Pointers)
- [1023. Camelcase Matching](#p1023) (Array, String, Two Pointers)

---

## <a id="p1855"></a>1855. Maximum Distance Between a Pair of Values

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/) · [Lời giải 4 ngôn ngữ](../../medium/1855-maximum-distance-between-a-pair-of-values/) · **[▶ Xem hoạt hình](../../medium/1855-maximum-distance-between-a-pair-of-values/animation.html)**

### Bài toán hỏi gì

Có hai mảng, mỗi mảng đều **không tăng** (giảm dần hoặc đứng yên). Một cặp chỉ số `(i, j)` hợp lệ khi `i <= j` và phần tử thứ `i` của mảng thứ nhất không lớn hơn phần tử thứ `j` của mảng thứ hai. Hãy tìm khoảng cách `j - i` lớn nhất trong các cặp hợp lệ (0 nếu không có).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxDistance(nums1: int[], nums2: int[]) → int`

```text
nums1 = [55, 30, 5, 4, 2], nums2 = [100, 20, 10, 10, 5]
→ 2

nums1 = [2, 2, 2], nums2 = [10, 10, 1]
→ 1

nums1 = [30, 29, 19, 5], nums2 = [25, 25, 25, 25, 25]
→ 2
```

### Giải thích ví dụ

Cặp `(2, 4)` hợp lệ vì `nums1[2] = 5` không lớn hơn `nums2[4] = 5`, khoảng cách `4 - 2 = 2`. Muốn xa hơn phải bắt đầu từ `i = 0` hoặc `i = 1`, nhưng 55 chỉ ghép được với 100 ở `j = 0`, còn 30 lớn hơn mọi phần tử từ `j = 1` trở đi.

### Giới hạn

- `1 ≤ nums1.length, nums2.length ≤ 10⁵`
- `1 ≤ nums1[i], nums2[j] ≤ 10⁵`
- Cả `nums1` và `nums2` đều được sắp xếp không tăng

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`: O(n · m), quá chậm với 10^5 phần tử mỗi mảng.
- **Cải tiến thứ nhất:** cố định `i`, vì `nums2` giảm dần nên các `j` thỏa `nums2[j] >= nums1[i]` tạo thành một **tiền tố**; tìm điểm cuối tiền tố đó bằng tìm kiếm nhị phân. Được O(n log m).
- **Câu hỏi mở khóa:** khi `i` tăng, `nums1[i]` chỉ giảm (hoặc giữ nguyên), nên điều kiện trở nên **dễ** thỏa hơn: tiền tố hợp lệ của `nums2` chỉ dài ra. Nghĩa là `j` không bao giờ phải lùi lại. Đây là dấu hiệu của **hai con trỏ cùng chiều**.
- Quy tắc di chuyển:
  - `nums1[i] > nums2[j]`: `j` này và mọi `j` sau đều quá nhỏ cho `i`, bỏ `i` (tăng `i`).
  - Ngược lại: cặp hợp lệ, ghi nhận `j - i` rồi tăng `j` để thử kéo dài.
- Cặp có `j < i` cho khoảng cách âm, không bao giờ vượt `best = 0`, nên không cần kiểm tra riêng điều kiện `i <= j`.

### Kiến thức cần có trước

- Mảng đã sắp xếp và tính đơn điệu.
- Kỹ thuật hai con trỏ, ví dụ [167. Two Sum II - Input Array Is Sorted](#p0167) hay [11. Container With Most Water](#p0011).
- Tìm kiếm nhị phân (cho lời giải O(n log m) thay thế).

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [55, 30, 5, 4, 2]`, `nums2 = [100, 20, 10, 10, 5]`:

```mermaid
flowchart TD
    A["i=0, j=0: 55 ≤ 100<br/>best = 0, j++"] --> B["i=0, j=1: 55 > 20<br/>i++"]
    B --> C["i=1, j=1: 30 > 20<br/>i++"]
    C --> D["i=2, j=1: 5 ≤ 20<br/>(j nhỏ hơn i, không tính), j++"]
    D --> E["i=2, j=2..4: 5 ≤ 10, 10, 5<br/>best = 2"]
    E --> R(["j hết mảng: trả về 2"])
```

Sơ đồ quyết định ở mỗi bước, mỗi bước đúng một con trỏ tiến:

```mermaid
flowchart LR
    S["So nums1[i] với nums2[j]"] --> Q{"nums1[i] > nums2[j]?"}
    Q -- "Có" --> I["i++<br/>(i này hết hy vọng)"]
    Q -- "Không" --> J["best = max(best, j - i)<br/>j++"]
    I --> S
    J --> S
```

### Các bước giải

1. `i = j = best = 0`.
2. Khi cả hai con trỏ còn trong mảng: nếu `nums1[i] > nums2[j]` thì tăng `i`; ngược lại cập nhật `best` với `j - i` và tăng `j`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n + m), mỗi con trỏ chỉ đi tới, không quay lại.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi cả hai dãy đều **đơn điệu**, hãy hỏi: "nếu tăng con trỏ này thì con trỏ kia có phải lùi không?". Nếu không, hai con trỏ cùng chiều cho O(n + m).
- Tìm kiếm nhị phân cho mỗi `i` là bước trung gian hợp lý; hai con trỏ là phiên bản "khấu hao" của nó.
- Bỏ qua kiểm tra `i <= j` được vì cặp sai luôn có khoảng cách âm, nhưng phải khởi tạo `best = 0` chứ không phải số âm.

### Bài nâng cao gợi ý

- [1385. Find the Distance Value Between Two Arrays](08-tim-kiem-nhi-phan.md#p1385): so sánh hai mảng, giải bằng sắp xếp rồi tìm kiếm nhị phân hoặc hai con trỏ.
- [11. Container With Most Water](#p0011): hai con trỏ ngược chiều, lập luận "bỏ phía nào thì không mất nghiệm".
- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): cửa sổ trượt, cũng là hai con trỏ không bao giờ lùi.

### Bài liên quan (cùng tag)

- [167. Two Sum II - Input Array Is Sorted](#p0167) (Array, Binary Search, Two Pointers)
- [287. Find the Duplicate Number](#p0287) (Array, Binary Search, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Two Pointers)
- [475. Heaters](#p0475) (Array, Binary Search, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Two Pointers)

---

## <a id="p1877"></a>1877. Minimize Maximum Pair Sum in Array

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/) · [Lời giải 4 ngôn ngữ](../../medium/1877-minimize-maximum-pair-sum-in-array/) · **[▶ Xem hoạt hình](../../medium/1877-minimize-maximum-pair-sum-in-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng có số phần tử chẵn. Chia mảng thành các cặp, mỗi phần tử thuộc đúng một cặp, sao cho **tổng cặp lớn nhất** nhỏ nhất có thể. Trả về giá trị nhỏ nhất đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minPairSum(nums: int[]) → int`

```text
nums = [3, 5, 2, 3]
→ 7

nums = [3, 5, 4, 2, 4, 6]
→ 8

nums = [1, 1]
→ 2
```

### Giải thích ví dụ

Ghép `(5, 2)` và `(3, 3)` thì hai tổng là 7 và 6, tổng lớn nhất là 7. Số 5 phải đi với một số nào đó, mà số nhỏ nhất còn lại là 2, nên không cách ghép nào cho kết quả dưới 7.

### Giới hạn

- `n = nums.length`
- `2 ≤ n ≤ 10⁵`
- `n` là số chẵn
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách ghép cặp. Số cách ghép `n` phần tử là `(n - 1)·(n - 3)·...·1`, tăng nhanh khủng khiếp.
- **Câu hỏi mở khóa:** phần tử lớn nhất `L` bắt buộc phải ghép với ai đó, và cặp của nó dễ là cặp "nguy hiểm" nhất. Ghép `L` với ai thì tốt nhất? Trực giác: với phần tử **nhỏ nhất** `s`, để "pha loãng" nó.
- **Chứng minh bằng hoán đổi:** giả sử trong một cách ghép, `L` đi với `x` và `s` đi với `y`. Đổi thành `(L, s)` và `(x, y)`:
  - `L + s <= L + x` vì `s` nhỏ nhất;
  - `x + y <= L + x` vì `y <= L`.
  Cả hai tổng mới đều không vượt `L + x`, nên tổng lớn nhất không tăng. Vậy luôn tồn tại cách ghép tối ưu có cặp `(L, s)`.
- Bỏ cặp đó ra, phần còn lại là bài toán y hệt nhưng nhỏ hơn: lặp lại lập luận. Sau khi **sắp xếp**, đó chính là hai con trỏ đi từ hai đầu vào giữa.

### Kiến thức cần có trước

- Sắp xếp mảng.
- Hai con trỏ từ hai đầu, như [11. Container With Most Water](#p0011) hoặc [167. Two Sum II - Input Array Is Sorted](#p0167).
- Lập luận tham lam bằng **hoán đổi** (exchange argument).

### Ý tưởng và sơ đồ

Ví dụ `nums = [3, 5, 4, 2, 4, 6]`, sắp xếp thành `[2, 3, 4, 4, 5, 6]`:

```mermaid
flowchart LR
    A["Cặp (2, 6)<br/>tổng 8"] --> B["Cặp (3, 5)<br/>tổng 8"]
    B --> C["Cặp (4, 4)<br/>tổng 8"]
    C --> R(["max = 8"])
```

Lập luận hoán đổi cho thấy ghép lớn nhất với nhỏ nhất không bao giờ làm tệ hơn:

```mermaid
flowchart TD
    O["Cách ghép bất kỳ:<br/>(L, x) và (s, y)"] --> S["Đổi thành (L, s) và (x, y)"]
    S --> C1["L + s ≤ L + x<br/>vì s nhỏ nhất"]
    S --> C2["x + y ≤ L + x<br/>vì y ≤ L"]
    C1 --> K(["Tổng lớn nhất không tăng"])
    C2 --> K
```

### Các bước giải

1. Sắp xếp một bản sao của mảng.
2. Đặt `i = 0`, `j = n - 1`, `best = 0`.
3. Khi `i < j`: `best = max(best, a[i] + a[j])`, tăng `i`, giảm `j`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp; hai con trỏ chỉ O(n).
- **Bộ nhớ:** O(n) cho bản sao (O(1) thêm nếu được sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- **Lập luận hoán đổi** là cách chuẩn để chứng minh một lựa chọn tham lam: lấy lời giải tối ưu bất kỳ, đổi về dạng tham lam mà không làm tệ hơn.
- "Ghép lớn nhất với nhỏ nhất" xuất hiện ở nhiều bài cân bằng cặp; nếu muốn **tối đa** tổng nhỏ nhất thì lại ghép ngược.
- Sắp xếp rồi hai con trỏ từ hai đầu là cặp đôi kinh điển cho bài ghép cặp.

### Bài nâng cao gợi ý

- [881. Boats to Save People](#p0881): ghép người nặng nhất với người nhẹ nhất nếu vừa thuyền, cùng hai con trỏ.
- [561. Array Partition](05-toan-va-bit.md#p0561): ghép cặp để tối đa tổng các giá trị nhỏ; tham lam là ghép các phần tử kề nhau sau khi sắp xếp.
- [1679. Max Number of K-Sum Pairs](01-mang-va-bang-bam.md#p1679): đếm cặp có tổng bằng `k` bằng hai con trỏ hoặc bảng băm.
- [2491. Divide Players Into Teams of Equal Skill](11-tham-lam.md#p2491): cùng cách ghép hai đầu, kiểm tra mọi cặp có tổng bằng nhau.

### Bài liên quan (cùng tag)

- [455. Assign Cookies](#p0455) (Array, Greedy, Sorting, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Greedy, Sorting, Two Pointers)
- [870. Advantage Shuffle](11-tham-lam.md#p0870) (Array, Greedy, Sorting, Two Pointers)
- [881. Boats to Save People](#p0881) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p1930"></a>1930. Unique Length-3 Palindromic Subsequences

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Bit Manipulation, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-length-3-palindromic-subsequences/) · [Lời giải 4 ngôn ngữ](../../medium/1930-unique-length-3-palindromic-subsequences/) · **[▶ Xem hoạt hình](../../medium/1930-unique-length-3-palindromic-subsequences/animation.html)**

### Bài toán hỏi gì

Đếm số chuỗi **khác nhau** độ dài 3, đọc xuôi ngược như nhau, có thể lấy ra từ một chuỗi chữ thường dưới dạng dãy con (mỗi chuỗi chỉ đếm một lần dù có nhiều cách lấy).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countPalindromicSubsequence(s: string) → int`

```text
s = "aabca"
→ 3

s = "adc"
→ 0

s = "bbcbaba"
→ 4
```

### Giải thích ví dụ

Từ `"aabca"` lấy được ba chuỗi đối xứng dài 3: `"aaa"` (cả ba chữ `a`), `"aba"` và `"aca"`. Chuỗi `"aba"` có thể lấy bằng chữ `a` thứ nhất hoặc thứ hai nhưng chỉ đếm một lần, nên kết quả là 3.

### Giới hạn

- `3 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** chọn mọi bộ ba chỉ số `i < j < k`, kiểm tra `s[i] = s[k]`, đưa vào tập. O(n³) với `n` tới 10^5: không thể.
- **Đổi góc nhìn:** đừng đếm **cách lấy**, hãy đếm **kết quả**. Một palindrome độ dài 3 có dạng `c x c`, chỉ có tối đa 26 · 26 = 676 ứng viên. Với mỗi ứng viên, chỉ cần trả lời "có lấy được không?".
- `c x c` lấy được khi có một ký tự `x` nằm **giữa hai lần xuất hiện** của `c`. Cửa sổ rộng nhất là giữa lần xuất hiện **đầu tiên** và **cuối cùng** của `c`; nếu `x` có trong bất kỳ cửa sổ nào thì cũng có trong cửa sổ rộng nhất này.
- Vậy với mỗi chữ cái `c`, số palindrome có viền `c` = số chữ cái **khác nhau** nằm giữa `first[c]` và `last[c]`. Đếm bằng một mặt nạ 26 bit rồi đếm số bit bật.

### Kiến thức cần có trước

- Phân biệt dãy con (subsequence) với chuỗi con liên tiếp (substring).
- Ghi nhận vị trí xuất hiện đầu và cuối của mỗi ký tự.
- Mặt nạ bit: `mask |= 1 << k` và đếm số bit bật (popcount).

### Ý tưởng và sơ đồ

Với `s = "aabca"` (chỉ số 0..4):

```mermaid
flowchart TD
    S["first/last: a = (0, 4), b = (2, 2), c = (3, 3)"] --> A["Viền a: giữa 0 và 4 là 'abc'<br/>chữ khác nhau: a, b, c"]
    S --> B["Viền b: xuất hiện 1 lần, bỏ qua"]
    S --> C["Viền c: xuất hiện 1 lần, bỏ qua"]
    A --> R(["aaa, aba, aca: tổng 3"])
```

Vì sao chỉ cần cửa sổ rộng nhất? Mọi cửa sổ giữa hai lần xuất hiện bất kỳ của `c` đều nằm trong nó:

```mermaid
flowchart LR
    F["first[c]"] --> W1["cửa sổ nhỏ<br/>giữa hai c bất kỳ"] --> L["last[c]"]
    F --> WW["cửa sổ rộng nhất<br/>chứa mọi cửa sổ nhỏ"] --> L
```

### Các bước giải

1. Duyệt chuỗi một lần, ghi `first[c]` và `last[c]` cho mỗi chữ cái.
2. Với mỗi chữ cái `c` có `last[c] − first[c] ≥ 2`:
   - OR bit của mọi ký tự trong đoạn `s[first[c] + 1 .. last[c] − 1]` vào `mask`;
   - cộng số bit bật của `mask` vào kết quả.
3. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(26 · n) trong trường hợp xấu nhất.
- **Bộ nhớ:** O(1) ngoài chuỗi đầu vào.

### Sau bài này bạn nên biết

- Khi đếm **kết quả khác nhau**, hãy liệt kê không gian kết quả (ở đây 676 ứng viên) thay vì liệt kê cách tạo ra chúng.
- Lần xuất hiện đầu và cuối cho **cửa sổ rộng nhất**: một mẹo tham lam rất hay gặp với dãy con.
- Mặt nạ 26 bit là một "tập chữ cái" gọn nhẹ; có thể tăng tốc thêm bằng mảng tiền tố đếm từng chữ cái nếu cần.
- Palindrome dạng `c c c` (ví dụ `"aaa"`) cũng hợp lệ: ký tự giữa trùng viền vẫn được đếm.

### Bài nâng cao gợi ý

- [516. Longest Palindromic Subsequence](10-quy-hoach-dong.md#p0516): dãy con palindrome dài nhất, quy hoạch động khoảng.
- [647. Palindromic Substrings](10-quy-hoach-dong.md#p0647): đếm palindrome liên tiếp bằng mở rộng từ tâm.
- [2484. Count Palindromic Subsequences](10-quy-hoach-dong.md#p2484): đếm (có tính trùng lặp) palindrome độ dài 5, dùng đếm tiền tố và hậu tố.

### Bài liên quan (cùng tag)

- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1525. Number of Good Ways to Split a String](01-mang-va-bang-bam.md#p1525) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915) (Bit Manipulation, Hash Table, Prefix Sum, String)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Bit Manipulation, Hash Table, String)
- [389. Find the Difference](05-toan-va-bit.md#p0389) (Bit Manipulation, Hash Table, String)

---

## <a id="p2091"></a>2091. Removing Minimum and Maximum From Array

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/removing-minimum-and-maximum-from-array/) · [Lời giải 4 ngôn ngữ](../../medium/2091-removing-minimum-and-maximum-from-array/) · **[▶ Xem hoạt hình](../../medium/2091-removing-minimum-and-maximum-from-array/animation.html)**

### Bài toán hỏi gì

Cho mảng các số phân biệt. Mỗi lần chỉ được xoá một phần tử ở đầu hoặc ở cuối mảng. Hỏi cần ít nhất bao nhiêu lần xoá để cả phần tử nhỏ nhất lẫn lớn nhất đều bị xoá.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumDeletions(nums: int[]) → int`

```text
nums = [2, 10, 7, 5, 4, 1, 8, 6]
→ 5

nums = [0, -4, 19, 1, 8, -2, -3, 5]
→ 3

nums = [101]
→ 1
```

### Giải thích ví dụ

Số lớn nhất là `10` ở chỉ số 1, số nhỏ nhất là `1` ở chỉ số 5. Xoá `2, 10` ở đầu mất 2 lần, xoá `6, 8, 1` ở cuối mất 3 lần, tổng cộng 5. Nếu chỉ xoá từ một phía thì cần 6 lần (từ đầu) hoặc 7 lần (từ cuối), đều tệ hơn.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁵ ≤ nums[i] ≤ 10⁵`
- Các số nguyên trong `nums` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** mô phỏng mọi cách xoá (bao nhiêu từ đầu, bao nhiêu từ cuối): O(n²) cách, hoặc tìm kiếm trạng thái. Không cần thiết.
- **Quan sát:** chỉ có **hai vị trí** quan trọng, của min và của max. Gọi chúng theo thứ tự là `i ≤ j`. Mọi phần tử khác chỉ là "vật cản" phải xoá trên đường đi.
- Để xoá một phần tử ở vị trí `p`, hoặc xoá từ đầu `p + 1` phần tử, hoặc xoá từ cuối `n - p` phần tử. Với hai vị trí, chỉ có ba kế hoạch hợp lý:
  - cả hai từ đầu: xoá tới `j`, tốn `j + 1`;
  - cả hai từ cuối: xoá tới `i`, tốn `n - i`;
  - `i` từ đầu và `j` từ cuối: tốn `(i + 1) + (n - j)`.
- Kế hoạch "`j` từ đầu, `i` từ cuối" luôn tệ hơn vì hai phần đè lên nhau, nên bỏ qua. Đáp án là min của ba số. Đây là kiểu **tham lam bằng liệt kê vài trường hợp**: khi chỉ vài vị trí quyết định, hãy liệt kê hết các cách tiếp cận chúng.

### Kiến thức cần có trước

- Tìm chỉ số của min và max trong một lượt duyệt.
- Đếm phần tử: từ đầu tới `p` có `p + 1` phần tử, từ `p` tới cuối có `n - p` phần tử.

### Ý tưởng và sơ đồ

Ví dụ `[2, 10, 7, 5, 4, 1, 8, 6]`: max 10 ở vị trí 1, min 1 ở vị trí 5, `n = 8`, nên `i = 1`, `j = 5`.

```mermaid
flowchart TD
    P["i = 1, j = 5, n = 8"] --> A["Cả hai từ đầu<br/>j + 1 = 6"]
    P --> B["Cả hai từ cuối<br/>n - i = 7"]
    P --> C["i từ đầu, j từ cuối<br/>(1+1) + (8-5) = 5"]
    A --> M(["min = 5"])
    B --> M
    C --> M
```

Hình dung trên mảng: kế hoạch thứ ba cắt hai đầu, giữ lại đoạn giữa.

```mermaid
flowchart LR
    F["xoá 2 từ đầu<br/>2, 10"] --> K["giữ lại<br/>7, 5, 4"] --> E["xoá 3 từ cuối<br/>1, 8, 6"]
```

### Các bước giải

1. Tìm chỉ số `a` của min và `b` của max; đặt `i = min(a, b)`, `j = max(a, b)`.
2. Trả về `min(j + 1, n - i, i + 1 + n - j)`.

### Độ phức tạp

- **Thời gian:** O(n) để tìm hai chỉ số.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài "chỉ xoá ở hai đầu" thường quy về: **phần còn lại là một đoạn liên tiếp ở giữa**.
- Khi chỉ có vài điểm quyết định, **liệt kê tất cả các kế hoạch** rồi lấy tốt nhất, thay vì mô phỏng.
- Cẩn thận lỗi lệch một: xoá tới chỉ số `p` từ đầu là `p + 1` lần, từ cuối là `n - p` lần.
- Mảng một phần tử: min và max trùng nhau, công thức vẫn cho 1.

### Bài nâng cao gợi ý

- [1423. Maximum Points You Can Obtain from Cards](03-cua-so-truot.md#p1423): lấy từ hai đầu, chuyển thành cửa sổ trượt trên phần giữ lại.
- [1658. Minimum Operations to Reduce X to Zero](03-cua-so-truot.md#p1658): xoá từ hai đầu sao cho tổng bằng x, tìm đoạn giữa dài nhất.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Greedy)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](11-tham-lam.md#p0122) (Array, Greedy)
- [134. Gas Station](11-tham-lam.md#p0134) (Array, Greedy)
- [135. Candy](11-tham-lam.md#p0135) (Array, Greedy)

---

## <a id="p2105"></a>2105. Watering Plants II

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/watering-plants-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2105-watering-plants-ii/) · **[▶ Xem hoạt hình](../../medium/2105-watering-plants-ii/animation.html)**

### Bài toán hỏi gì

Một hàng cây được tưới bởi hai người cùng tốc độ: Alice từ đầu trái, Bob từ đầu phải, mỗi người có bình nước dung tích cố định, ban đầu đầy. Trước mỗi cây, ai không đủ nước thì đổ đầy bình ngay. Nếu hai người gặp nhau ở cùng một cây, người còn nhiều nước hơn sẽ tưới (bằng nhau thì Alice). Đếm số lần đổ đầy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumRefill(plants: int[], capacityA: int, capacityB: int) → int`

```text
plants = [2, 2, 3, 3], capacityA = 5, capacityB = 5
→ 1

plants = [2, 2, 3, 3], capacityA = 3, capacityB = 4
→ 2

plants = [5], capacityA = 10, capacityB = 8
→ 0
```

### Giải thích ví dụ

Alice tưới hai cây đầu, dùng `2 + 2 = 4` trong 5 đơn vị nước nên không phải đổ thêm. Bob tưới cây cuối hết 3, chỉ còn 2, không đủ cho cây kế bên cần 3 nên phải đổ đầy một lần. Tổng số lần đổ là 1.

### Giới hạn

- `n = plants.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ plants[i] ≤ 10⁶`
- `max(plants[i]) ≤ capacityA, capacityB ≤ 10⁹`

### Cách nghĩ

- Đây là bài **mô phỏng**: quy tắc đã xác định hoàn toàn mọi bước, không có lựa chọn nào để tối ưu. Việc của ta là mô phỏng đúng và đủ nhanh.
- Hai người đi ngược chiều về phía nhau là hình ảnh của **hai con trỏ** `i` (trái) và `j` (phải). Mỗi bước cả hai tiến một cây, nên vòng lặp chạy khi `i < j`.
- Mỗi người chỉ cần nhớ **lượng nước còn lại** của mình. Đổ đầy khi `còn < cây cần`, sau đó trừ đi.
- **Chỗ dễ sai duy nhất** là cây giữa khi số cây lẻ (`i == j` sau vòng lặp): chỉ tưới một lần, bởi bình nhiều nước hơn. Cần đổ đầy khi và chỉ khi **ngay cả bình nhiều hơn** cũng không đủ: `max(a, b) < plants[i]`. Quy tắc "bằng nhau thì Alice" không ảnh hưởng tới số lần đổ đầy.

### Kiến thức cần có trước

- Hai con trỏ đi từ hai đầu, như trong [11. Container With Most Water](#p0011).
- Bài gốc một người tưới: [2079. Watering Plants](11-tham-lam.md#p2079).

### Ý tưởng và sơ đồ

Ví dụ `plants = [2, 2, 3, 3]`, dung tích Alice 3, Bob 4:

```mermaid
flowchart LR
    S["a=3, b=4"] --> A1["i=0: a=3 ≥ 2, a=1<br/>j=3: b=4 ≥ 3, b=1"]
    A1 --> A2["i=1: a=1 < 2, đổ đầy, a=1<br/>j=2: b=1 < 3, đổ đầy, b=1"]
    A2 --> R(["i > j: dừng, 2 lần đổ đầy"])
```

Logic tại mỗi bước và ở cây giữa:

```mermaid
flowchart TD
    L{"i < j?"} -- "Có" --> A{"a < plants[i]?"}
    A -- "Có" --> AR["refill++, a = capA"] --> AW["a -= plants[i]"]
    A -- "Không" --> AW
    AW --> B{"b < plants[j]?"}
    B -- "Có" --> BR["refill++, b = capB"] --> BW["b -= plants[j]"]
    B -- "Không" --> BW
    BW --> MV["i++, j--"] --> L
    L -- "Không" --> M{"i == j và max(a, b) < plants[i]?"}
    M -- "Có" --> X["refill++"] --> R(["Trả về refill"])
    M -- "Không" --> R
```

### Các bước giải

1. `i = 0`, `j = n − 1`, `a = capacityA`, `b = capacityB`, `refills = 0`.
2. Khi `i < j`: xử lý Alice ở `i`, Bob ở `j` (đổ đầy nếu thiếu rồi trừ), sau đó `i++`, `j--`.
3. Nếu `i == j` và `max(a, b) < plants[i]`, tăng `refills`.
4. Trả về `refills`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi cây được xét một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài mô phỏng cần **đọc kỹ quy tắc biên**: ở đây là cây giữa và trường hợp hoà.
- Hai con trỏ không chỉ để tìm kiếm; nó còn là cách mô phỏng tự nhiên hai tác nhân đi ngược chiều.
- Trước khi viết công thức, hãy tự hỏi "quy tắc hoà có thực sự ảnh hưởng tới đáp án không?" để tránh xử lý thừa.
- Cẩn thận với hàng chỉ có một cây: vòng lặp không chạy, mọi thứ dồn vào nhánh cây giữa.

### Bài nâng cao gợi ý

- [2079. Watering Plants](11-tham-lam.md#p2079): phiên bản một người, có tính cả bước đi về giếng.
- [11. Container With Most Water](#p0011): hai con trỏ từ hai đầu với quyết định tham lam.
- [881. Boats to Save People](#p0881): hai con trỏ từ hai đầu ghép cặp nặng nhẹ.

### Bài liên quan (cùng tag)

- [832. Flipping an Image](#p0832) (Array, Simulation, Two Pointers)
- [2109. Adding Spaces to a String](04-xu-ly-chuoi.md#p2109) (Array, Simulation, Two Pointers)
- [2149. Rearrange Array Elements by Sign](#p2149) (Array, Simulation, Two Pointers)
- [2161. Partition Array According to Given Pivot](12-ma-tran-khoang-mo-phong.md#p2161) (Array, Simulation, Two Pointers)
- [2460. Apply Operations to an Array](12-ma-tran-khoang-mo-phong.md#p2460) (Array, Simulation, Two Pointers)
- [2462. Total Cost to Hire K Workers](17-sap-xep-heap-chia-de-tri.md#p2462) (Array, Simulation, Two Pointers)

---

## <a id="p2149"></a>2149. Rearrange Array Elements by Sign

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/rearrange-array-elements-by-sign/) · [Lời giải 4 ngôn ngữ](../../medium/2149-rearrange-array-elements-by-sign/) · **[▶ Xem hoạt hình](../../medium/2149-rearrange-array-elements-by-sign/animation.html)**

### Bài toán hỏi gì

Một mảng có độ dài chẵn, gồm số dương và số âm với số lượng bằng nhau (không có số 0). Sắp lại sao cho dấu xen kẽ, bắt đầu bằng số dương, đồng thời các số dương giữ nguyên thứ tự ban đầu với nhau, các số âm cũng vậy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rearrangeArray(nums: int[]) → int[]`

```text
nums = [3, 1, -2, -5, 2, -4]
→ [3, -2, 1, -5, 2, -4]

nums = [-1, 1]
→ [1, -1]

nums = [-3, -2, -1, 1, 2, 3]
→ [1, -3, 2, -2, 3, -1]
```

### Giải thích ví dụ

Các số dương theo thứ tự gốc là `3, 1, 2`, các số âm là `-2, -5, -4`. Đặt xen kẽ, bắt đầu bằng số dương: `3, -2, 1, -5, 2, -4`.

### Giới hạn

- `2 ≤ nums.length ≤ 2·10⁵`
- `nums.length` là số chẵn
- `1 ≤ |nums[i]| ≤ 10⁵`
- `nums` có số lượng số nguyên dương và số nguyên âm bằng nhau

### Cách nghĩ

- **Ngây thơ:** tách ra hai mảng dương và âm, rồi trộn xen kẽ. Đúng và đã là O(n), nhưng dùng thêm hai mảng phụ.
- **Quan sát:** vị trí cuối cùng của mỗi số đã **được xác định hoàn toàn**: số dương thứ k (đếm từ 0) phải ở chỉ số `2k`, số âm thứ k ở chỉ số `2k + 1`. Không có gì phải "tìm", chỉ cần biết mỗi số là dương hay âm thứ mấy.
- Vậy dùng **hai con trỏ ghi**: `pos` chạy trên các ô chẵn, `neg` chạy trên các ô lẻ của mảng kết quả. Quét đầu vào một lần, mỗi số rơi vào ô kế tiếp của loại mình. Thứ tự tương đối được giữ vì ta duyệt theo thứ tự gốc.
- Làm tại chỗ trong O(1) bộ nhớ mà vẫn giữ thứ tự là bài khó hơn nhiều; đề bài cho phép trả về mảng mới.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ ghi vào mảng, xem [26. Remove Duplicates from Sorted Array](#p0026) (Remove Duplicates from Sorted Array).
- Chỉ số chẵn / lẻ và bước nhảy 2.

### Ý tưởng và sơ đồ

Với `[3, 1, -2, -5, 2, -4]`:

```mermaid
flowchart LR
    A["3 → ô 0<br/>pos = 2"] --> B["1 → ô 2<br/>pos = 4"]
    B --> C["-2 → ô 1<br/>neg = 3"]
    C --> D["-5 → ô 3<br/>neg = 5"]
    D --> E["2 → ô 4<br/>pos = 6"]
    E --> F["-4 → ô 5<br/>neg = 7"]
    F --> R(["[3, -2, 1, -5, 2, -4]"])
```

Mỗi bước chỉ có một quyết định:

```mermaid
flowchart TD
    X["Số x tiếp theo"] --> Q{"x > 0 ?"}
    Q -- "Có" --> P["result[pos] = x<br/>pos += 2"]
    Q -- "Không" --> N["result[neg] = x<br/>neg += 2"]
```

### Các bước giải

1. Tạo mảng kết quả cùng độ dài; `pos = 0`, `neg = 1`.
2. Duyệt từng số theo thứ tự: dương thì ghi vào `pos` và tăng 2, âm thì ghi vào `neg` và tăng 2.
3. Trả về mảng kết quả.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(n) cho mảng kết quả (không tính thì O(1)).

### Sau bài này bạn nên biết

- Khi vị trí đích của mỗi phần tử **tính được ngay**, hãy ghi thẳng vào đó thay vì sắp xếp hay hoán đổi.
- Duyệt theo thứ tự gốc và ghi tuần tự là cách đơn giản nhất để giữ **tính ổn định** (stable).
- Phân biệt yêu cầu "giữ thứ tự tương đối" với các bài chỉ cần phân loại, nơi có thể hoán đổi tại chỗ.

### Bài nâng cao gợi ý

- [922. Sort Array By Parity II](#p0922): xếp theo chẵn lẻ của chỉ số, làm tại chỗ được vì không cần giữ thứ tự.
- [905. Sort Array By Parity](#p0905): phân loại chẵn trước lẻ sau bằng hai con trỏ.
- [283. Move Zeroes](#p0283): giữ thứ tự tương đối với một con trỏ ghi, làm tại chỗ.
- [75. Sort Colors](#p0075): Sort Colors, phân loại ba nhóm bằng ba con trỏ.

### Bài liên quan (cùng tag)

- [832. Flipping an Image](#p0832) (Array, Simulation, Two Pointers)
- [2105. Watering Plants II](#p2105) (Array, Simulation, Two Pointers)
- [2109. Adding Spaces to a String](04-xu-ly-chuoi.md#p2109) (Array, Simulation, Two Pointers)
- [2161. Partition Array According to Given Pivot](12-ma-tran-khoang-mo-phong.md#p2161) (Array, Simulation, Two Pointers)
- [2460. Apply Operations to an Array](12-ma-tran-khoang-mo-phong.md#p2460) (Array, Simulation, Two Pointers)
- [2462. Total Cost to Hire K Workers](17-sap-xep-heap-chia-de-tri.md#p2462) (Array, Simulation, Two Pointers)

---

## <a id="p2193"></a>2193. Minimum Number of Moves to Make Palindrome

**Độ khó:** Khó · **Tag:** Two Pointers, String, Greedy, Binary Indexed Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-moves-to-make-palindrome/) · [Lời giải 4 ngôn ngữ](../../hard/2193-minimum-number-of-moves-to-make-palindrome/) · **[▶ Xem hoạt hình](../../hard/2193-minimum-number-of-moves-to-make-palindrome/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ thường luôn có thể sắp lại thành palindrome. Mỗi bước được đổi chỗ hai ký tự **kề nhau**. Hỏi cần ít nhất bao nhiêu bước để chuỗi trở thành palindrome.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minMovesToMakePalindrome(s: string) → int`

```text
s = "aabb"
→ 2

s = "letelt"
→ 2

s = "a"
→ 0
```

### Giải thích ví dụ

Đổi hai ký tự ở giữa của `aabb` được `abab`, rồi đổi hai ký tự cuối được `abba`, là palindrome sau 2 bước. Một bước thì chưa đủ, vì từ `aabb` chỉ có thể sang `abab` hoặc giữ nguyên.

### Giới hạn

- `1 ≤ s.length ≤ 2000`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `s` có thể biến thành chuỗi đối xứng (palindrome) sau một số bước hữu hạn

### Cách nghĩ

- **Ngây thơ:** BFS trên mọi trạng thái chuỗi. Số trạng thái bùng nổ theo giai thừa, chỉ dùng được để kiểm tra với chuỗi rất ngắn.
- **Giảm bài toán từ ngoài vào trong:** palindrome được quyết định bởi cặp ngoài cùng, rồi cặp kế tiếp... Nếu chốt được cặp ngoài cùng một cách tối ưu, phần còn lại là bài toán y hệt nhưng ngắn hơn 2 ký tự.
- **Chọn cặp ngoài cùng thế nào?** Giữ nguyên ký tự trái `s[left]`, tìm bản sao **gần mép phải nhất** của nó (chỉ số `k`), rồi "nổi bọt" nó ra vị trí `right`, tốn `right - k` bước.
- **Vì sao tham lam đúng?** Mọi lựa chọn khác cho cặp ngoài cùng đều phải kéo hai ký tự của nó vượt qua ít nhất những ký tự mà lựa chọn này phải vượt; đổi sang lựa chọn tham lam không bao giờ làm tăng tổng số bước (lập luận trao đổi). Thêm nữa, việc kéo một ký tự ra mép không làm xáo trộn thứ tự tương đối của các ký tự còn lại.
- **Trường hợp đặc biệt:** nếu bản sao duy nhất của `s[left]` là chính nó, đây là ký tự lẻ phải nằm ở giữa. Đẩy nó sang phải một bước (tốn 1) rồi thử lại; ký tự kế tiếp trở thành ứng viên cho cặp ngoài, còn ký tự lẻ dần trôi vào tâm.
- Với n ≤ 2000, mô phỏng O(n²) là đủ nhanh. Nếu n lớn hơn, có thể đếm số bước bằng cây Fenwick (Binary Indexed Tree) trong O(n log n), giống bài đếm nghịch thế.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ từ hai đầu, như [125. Valid Palindrome](#p0125).
- Điều kiện để sắp lại thành palindrome: nhiều nhất một ký tự có số lần xuất hiện lẻ.
- Ý tưởng "số phép đổi chỗ kề nhau = số nghịch thế" (nền tảng của lời giải dùng Fenwick).

### Ý tưởng và sơ đồ

Ví dụ `s = "letelt"`:

```mermaid
flowchart TD
    A["l e t e l t<br/>left = 0 ('l'), bản sao gần phải nhất ở 4"] --> B["đẩy 'l' từ 4 ra 5: 1 bước<br/>l e t e t l"]
    B --> C["left = 1 ('e'), right = 4<br/>bản sao ở 3, đẩy ra 4: 1 bước<br/>l e t t e l"]
    C --> D["left = 2, right = 3: 't' khớp 't', 0 bước"]
    D --> R(["Tổng: 2 bước, kết quả 'lettel'"])
```

Quyết định tại mỗi vòng:

```mermaid
flowchart TD
    S["Xét chars[left]"] --> F["k = chỉ số lớn nhất ≤ right có chars[k] == chars[left]"]
    F --> Q{"k == left?"}
    Q -- "Có: ký tự lẻ" --> W["Đổi chars[left] với chars[left+1]<br/>moves += 1, giữ nguyên left, right"]
    Q -- "Không" --> M["Đẩy chars[k] ra right<br/>moves += right - k"]
    M --> N["left += 1, right -= 1"]
    W --> S
    N --> S
```

### Các bước giải

1. Chép chuỗi vào mảng ký tự; `left = 0`, `right = n - 1`, `moves = 0`.
2. Khi `left < right`: dò `k` từ `right` xuống tới ký tự đầu tiên bằng `chars[left]`.
3. Nếu `k == left`: đổi chỗ `chars[left]` và `chars[left + 1]`, cộng 1, lặp lại.
4. Ngược lại: đổi chỗ liên tiếp để đưa `chars[k]` tới `right`, cộng `right - k`, rồi thu hẹp hai con trỏ.
5. Trả về `moves`.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi cặp ngoài tốn một lần dò và một lần dịch, mỗi việc O(n).
- **Bộ nhớ:** O(n) cho mảng ký tự.

### Sau bài này bạn nên biết

- **Bóc vỏ từ ngoài vào** là chiến lược mạnh cho bài palindrome: chốt cặp ngoài, bài toán co lại.
- Tham lam cần một **lập luận trao đổi** để tin là đúng; hãy kiểm tra bằng BFS trên chuỗi ngắn.
- Ký tự lẻ không được kéo ngay ra giữa (vị trí giữa còn thay đổi); đẩy từng bước là cách an toàn.
- Đổi chỗ kề nhau ↔ nghịch thế ↔ cây Fenwick: một chuỗi liên tưởng đáng nhớ.

### Bài nâng cao gợi ý

- [1312. Minimum Insertion Steps to Make a String Palindrome](10-quy-hoach-dong.md#p1312): palindrome bằng thao tác chèn, giải bằng DP.
- [409. Longest Palindrome](01-mang-va-bang-bam.md#p0409): điều kiện đếm ký tự để tạo palindrome.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): đếm nghịch thế bằng cây Fenwick hoặc merge sort.
- [1505. Minimum Possible Integer After at Most K Adjacent Swaps On Digits](11-tham-lam.md#p1505): tham lam với đổi chỗ kề nhau, tăng tốc bằng Fenwick.

### Bài liên quan (cùng tag)

- [680. Valid Palindrome II](#p0680) (Greedy, String, Two Pointers)
- [763. Partition Labels](11-tham-lam.md#p0763) (Greedy, String, Two Pointers)
- [942. DI String Match](#p0942) (Greedy, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Greedy, String, Two Pointers)
- [1505. Minimum Possible Integer After at Most K Adjacent Swaps On Digits](11-tham-lam.md#p1505) (Binary Indexed Tree, Greedy, String)
- [1754. Largest Merge Of Two Strings](04-xu-ly-chuoi.md#p1754) (Greedy, String, Two Pointers)

---

## <a id="p2337"></a>2337. Move Pieces to Obtain a String

**Độ khó:** Trung bình · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/move-pieces-to-obtain-a-string/) · [Lời giải 4 ngôn ngữ](../../medium/2337-move-pieces-to-obtain-a-string/) · **[▶ Xem hoạt hình](../../medium/2337-move-pieces-to-obtain-a-string/animation.html)**

### Bài toán hỏi gì

Một chuỗi gồm các quân `L`, quân `R` và ô trống `_`. Quân `L` chỉ được trượt sang trái, quân `R` chỉ được trượt sang phải, mỗi lần một ô trống, và không được nhảy qua quân khác. Hỏi có biến được chuỗi `start` thành chuỗi `target` hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canChange(start: string, target: string) → bool`

```text
start = "_L__R__R_", target = "L______RR"
→ true

start = "R_L_", target = "__LR"
→ false

start = "_R", target = "R_"
→ false
```

### Giải thích ví dụ

Quân `L` ở chỉ số 1 trượt sang trái một ô về chỉ số 0. Quân `R` cuối trượt từ 7 sang 8, rồi quân `R` còn lại trượt từ 4 sang 7. Kết quả là `L______RR`, đúng bằng `target`.

### Giới hạn

- `n = start.length = target.length`
- `1 ≤ n ≤ 10⁵`
- `start` và `target` chỉ gồm các ký tự `'L'`, `'R'` và `'_'`

### Cách nghĩ

- **Ngây thơ:** mô phỏng từng nước đi, hoặc tìm kiếm trên không gian trạng thái. Số trạng thái bùng nổ theo độ dài chuỗi, hoàn toàn không khả thi.
- **Tìm bất biến:** điều gì *không bao giờ thay đổi* dù đi thế nào? Vì quân không được nhảy qua nhau, **thứ tự các chữ cái** (bỏ hết dấu `_`) luôn giữ nguyên. Vậy `start` và `target` sau khi xoá ô trống phải giống hệt nhau, nếu không thì chắc chắn sai.
- Khi thứ tự giữ nguyên, quân thứ k của `start` **bắt buộc** phải trở thành quân thứ k của `target`. Bài toán tách thành các điều kiện độc lập cho từng cặp quân:
  - quân `L` ở vị trí `i` đi tới `j` thì cần `j ≤ i` (chỉ đi trái);
  - quân `R` cần `j ≥ i` (chỉ đi phải).
- **Vì sao như vậy là đủ?** Nếu mọi quân đi đúng hướng và thứ tự được giữ, ta luôn sắp được lịch đi: ví dụ dời các quân `L` theo thứ tự từ trái sang phải, các quân `R` từ phải sang trái; không quân nào phải vượt quân nào.
- Việc ghép quân thứ k với quân thứ k chính là **hai con trỏ** chạy song song, mỗi con trỏ nhảy qua các ô trống.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ trên hai chuỗi, như [88. Merge Sorted Array](#p0088) hay so khớp chuỗi con.
- Tư duy tìm **bất biến** (invariant) của một quá trình biến đổi.

### Ý tưởng và sơ đồ

Ví dụ `start = "_L__R__R_"`, `target = "L______RR"`. Ghép các quân theo thứ tự:

```mermaid
flowchart LR
    A["Quân 1: L<br/>start ở 1, target ở 0"] -- "0 ≤ 1: L đi trái, hợp lệ" --> B["Quân 2: R<br/>start ở 4, target ở 7"]
    B -- "7 ≥ 4: R đi phải, hợp lệ" --> C["Quân 3: R<br/>start ở 7, target ở 8"]
    C -- "8 ≥ 7: hợp lệ" --> D(["Hết quân ở cả hai chuỗi: true"])
```

Logic tại mỗi bước của hai con trỏ:

```mermaid
flowchart TD
    S["Bỏ qua '_' ở cả hai con trỏ i, j"] --> E{"Một con trỏ đã hết chuỗi?"}
    E -- "Có" --> F(["Trả về: cả hai cùng hết?"])
    E -- "Không" --> G{"start[i] == target[j]?"}
    G -- "Không" --> NO(["false"])
    G -- "Có" --> H{"L mà i < j<br/>hoặc R mà i > j?"}
    H -- "Có" --> NO
    H -- "Không" --> I["i++, j++"] --> S
```

### Các bước giải

1. Đặt `i = 0` trong `start`, `j = 0` trong `target`.
2. Dời `i` và `j` qua các ô `_`.
3. Nếu một trong hai đã tới cuối, trả về "cả hai cùng tới cuối".
4. Nếu hai chữ cái khác nhau, trả về `false`.
5. Nếu là `L` mà `i < j`, hoặc `R` mà `i > j`, trả về `false`.
6. Tăng cả `i` và `j`, lặp lại.

### Độ phức tạp

- **Thời gian:** O(n), mỗi con trỏ đi qua chuỗi đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài "biến đổi A thành B bằng các nước đi", hãy tìm **bất biến** trước tiên (ở đây là thứ tự các quân), rồi tìm **điều kiện cục bộ** cho từng phần tử.
- Khi các phần tử không vượt nhau được, phần tử thứ k bên này phải khớp với phần tử thứ k bên kia: đó là tín hiệu dùng hai con trỏ.
- Cẩn thận điều kiện kết thúc: một chuỗi hết quân mà chuỗi kia còn quân là sai.

### Bài nâng cao gợi ý

- [777. Swap Adjacent in LR String](#p0777): gần như cùng bài, với cách mô tả nước đi khác; luyện lại đúng lập luận này.
- [844. Backspace String Compare](#p0844): hai con trỏ trên hai chuỗi, mỗi con trỏ tự bỏ qua những ký tự không tính.
- [392. Is Subsequence](#p0392): một dạng hai con trỏ khác, ghép lần lượt từng ký tự của chuỗi ngắn vào chuỗi dài.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p2511"></a>2511. Maximum Enemy Forts That Can Be Captured

**Độ khó:** Dễ · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-enemy-forts-that-can-be-captured/) · [Lời giải 4 ngôn ngữ](../../easy/2511-maximum-enemy-forts-that-can-be-captured/) · **[▶ Xem hoạt hình](../../easy/2511-maximum-enemy-forts-that-can-be-captured/animation.html)**

### Bài toán hỏi gì

Mỗi ô của mảng là `1` (pháo đài của ta), `-1` (ô trống) hoặc `0` (pháo đài địch). Quân ta có thể đi từ một pháo đài của mình tới một ô trống theo một hướng, chỉ băng qua pháo đài địch và chiếm hết chúng. Tìm số pháo đài địch lớn nhất chiếm được trong một lần hành quân.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `captureForts(forts: int[]) → int`

```text
forts = [1, 0, 0, -1, 0, 0, 0, 0, 1]
→ 4

forts = [0, 0, 1, -1]
→ 0

forts = [0]
→ 0
```

### Giải thích ví dụ

Từ pháo đài ở chỉ số 8 đi sang trái tới ô trống ở chỉ số 3, băng qua bốn pháo đài địch ở chỉ số 4 đến 7, chiếm được 4. Từ pháo đài ở chỉ số 0 đi sang phải tới cùng ô trống đó chỉ chiếm được 2.

### Giới hạn

- `1 ≤ forts.length ≤ 1000`
- `-1 ≤ forts[i] ≤ 1`

### Cách nghĩ

- **Ngây thơ:** từ mỗi ô `1`, đi sang trái và sang phải qua các số `0` xem có gặp `-1` không: O(n²) trong trường hợp xấu.
- **Đổi góc nhìn:** một cuộc hành quân hợp lệ chính là **một đoạn toàn số 0** mà hai đầu là `1` và `-1` (thứ tự nào cũng được, vì đi được cả hai hướng).
- Mỗi đoạn 0 tối đại bị chặn bởi **hai ô khác 0 gần nhất** hai bên. Vậy chỉ cần nhìn các cặp **ô khác 0 liên tiếp**: nếu chúng trái dấu, toàn bộ số 0 ở giữa bị chiếm được.
- Điều này cho lời giải một lượt: nhớ vị trí ô khác 0 gần nhất phía trước. Đây là một dạng **hai con trỏ** rất nhẹ: con trỏ `last` và con trỏ duyệt `i`.

### Kiến thức cần có trước

- Duyệt mảng một lượt và lưu "phần tử quan trọng gần nhất".
- Tư duy đoạn con tối đại (maximal run), như đếm dãy số 1 liên tiếp dài nhất.

### Ý tưởng và sơ đồ

Ví dụ `forts = [1, 0, 0, -1, 0, 0, 0, 0, 1]`. Các ô khác 0 nằm ở chỉ số 0, 3, 8:

```mermaid
flowchart LR
    A["chỉ số 0: 1"] -- "giữa có 2 số 0<br/>trái dấu: chiếm 2" --> B["chỉ số 3: -1"]
    B -- "giữa có 4 số 0<br/>trái dấu: chiếm 4" --> C["chỉ số 8: 1"]
    C --> R(["Đáp án = max(2, 4) = 4"])
```

Xử lý tại mỗi ô:

```mermaid
flowchart TD
    S["Xét ô i"] --> Z{"forts[i] khác 0?"}
    Z -- "không" --> S
    Z -- "có" --> L{"last tồn tại và<br/>forts[last] = -forts[i]?"}
    L -- "có" --> U["best = max(best, i - last - 1)"]
    L -- "không" --> M["last = i"]
    U --> M
    M --> S
```

### Các bước giải

1. Đặt `best = 0`, `last = -1` (chưa gặp ô khác 0).
2. Duyệt `i` từ trái sang phải. Bỏ qua ô bằng 0.
3. Ở ô khác 0: nếu `last >= 0` và `forts[last] == -forts[i]`, cập nhật `best` bằng `i - last - 1`.
4. Gán `last = i`. Cuối cùng trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi điều kiện chỉ liên quan tới **hai đầu của một đoạn**, hãy nghĩ tới việc duyệt các "mốc" liên tiếp thay vì mở rộng từ từng điểm.
- Điều kiện trái dấu viết gọn `forts[last] == -forts[i]`; hai ô cùng dấu (`1 ... 1` hoặc `-1 ... -1`) không cho cuộc hành quân nào.
- Cẩn thận với số 0 ở đầu hoặc cuối mảng: chúng không bị chặn ở một phía nên không bao giờ chiếm được.
- Đoạn liền nhau `1, -1` cho 0 pháo đài, vẫn hợp lệ nhưng không làm tăng đáp án.

### Bài nâng cao gợi ý

- [485. Max Consecutive Ones](01-mang-va-bang-bam.md#p0485): mẫu đếm đoạn liên tiếp tối đại cơ bản.
- [821. Shortest Distance to a Character](#p0821): nhớ vị trí mốc gần nhất từ hai phía.
- [1446. Consecutive Characters](04-xu-ly-chuoi.md#p1446): đoạn ký tự giống nhau dài nhất, cùng kiểu duyệt một lượt.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p2540"></a>2540. Minimum Common Value

**Độ khó:** Dễ · **Tag:** Array, Hash Table, Two Pointers, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-common-value/) · [Lời giải 4 ngôn ngữ](../../easy/2540-minimum-common-value/) · **[▶ Xem hoạt hình](../../easy/2540-minimum-common-value/animation.html)**

### Bài toán hỏi gì

Cho hai mảng đã sắp xếp không giảm. Tìm giá trị nhỏ nhất xuất hiện ở cả hai mảng; nếu không có giá trị chung thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getCommon(nums1: int[], nums2: int[]) → int`

```text
nums1 = [1, 2, 3], nums2 = [2, 4]
→ 2

nums1 = [1, 2, 3, 6], nums2 = [2, 3, 4, 5]
→ 2

nums1 = [1, 2], nums2 = [3, 4]
→ -1
```

### Giải thích ví dụ

Số 1 chỉ có trong `nums1`. Số 2 có mặt ở cả hai mảng và là giá trị chung duy nhất, nên đáp án là 2.

### Giới hạn

- `1 ≤ nums1.length, nums2.length ≤ 10⁵`
- `1 ≤ nums1[i], nums2[j] ≤ 10⁹`
- `nums1` và `nums2` đều được sắp xếp không giảm

### Cách nghĩ

- **Ngây thơ:** với mỗi phần tử của mảng 1, quét cả mảng 2: O(n·m).
- **Dùng bảng băm:** cho mảng 1 vào tập hợp, duyệt mảng 2 theo thứ tự tăng dần, phần tử đầu tiên có trong tập là đáp án. O(n + m) thời gian nhưng tốn O(n) bộ nhớ, và chưa tận dụng việc mảng đã sắp xếp.
- **Tận dụng sắp xếp:** đặt một con trỏ ở đầu mỗi mảng. Nếu `nums1[i] < nums2[j]` thì `nums1[i]` không thể có trong mảng 2 nữa (mọi phần tử từ `j` trở đi đều ≥ `nums2[j]`), nên bỏ nó, tăng `i`. Đối xứng cho trường hợp ngược lại. Lần đầu hai giá trị bằng nhau chính là giá trị chung nhỏ nhất vì ta đi theo thứ tự tăng dần.
- Đây đúng là bước **trộn (merge)** của merge sort, chỉ dừng sớm.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ trên hai mảng đã sắp xếp.
- Bước trộn trong merge sort: [88. Merge Sorted Array](#p0088).

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["i = 0, j = 0"] --> B{"Cả hai còn phần tử?"}
    B -- "Không" --> N(["Trả về -1"])
    B -- "Có" --> E{"nums1[i] == nums2[j]?"}
    E -- "Có" --> R(["Trả về nums1[i]"])
    E -- "Không" --> L{"nums1[i] < nums2[j]?"}
    L -- "Có" --> I["i += 1"] --> B
    L -- "Không" --> J["j += 1"] --> B
```

Ví dụ `[1, 2, 3, 6]` và `[2, 3, 4, 5]`: so `1` với `2`, bỏ `1`; so `2` với `2`, bằng nhau, trả về `2`.

### Các bước giải

1. Đặt `i = j = 0`.
2. Trong khi cả hai con trỏ còn trong mảng: nếu hai giá trị bằng nhau thì trả về; nếu không, tăng con trỏ đang chỉ giá trị nhỏ hơn.
3. Ra khỏi vòng lặp thì trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(n + m).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Hai mảng đã sắp xếp + câu hỏi về giao, hợp, trộn: nghĩ ngay tới **hai con trỏ**.
- Lý do bỏ được phần tử nhỏ hơn là tính đơn điệu: nó không thể gặp phần tử bằng nó ở phía trước mảng kia.
- Cách khác: với mỗi phần tử của mảng ngắn, tìm nhị phân trong mảng dài, O(n log m), có lợi khi một mảng rất ngắn.

### Bài nâng cao gợi ý

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349): tìm toàn bộ giao, bằng tập hợp hoặc hai con trỏ.
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350): giao có tính bội, hai con trỏ sau khi sắp xếp.
- [2570. Merge Two 2D Arrays by Summing Values](01-mang-va-bang-bam.md#p2570): trộn hai danh sách đã sắp theo khóa bằng hai con trỏ.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Hash Table, Two Pointers)
- [1346. Check If N and Its Double Exist](01-mang-va-bang-bam.md#p1346) (Array, Binary Search, Hash Table, Two Pointers)
- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Hash Table, Two Pointers)
- [2856. Minimum Array Length After Pair Removals](#p2856) (Array, Binary Search, Hash Table, Two Pointers)

---

## <a id="p2562"></a>2562. Find the Array Concatenation Value

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-array-concatenation-value/) · [Lời giải 4 ngôn ngữ](../../easy/2562-find-the-array-concatenation-value/) · **[▶ Xem hoạt hình](../../easy/2562-find-the-array-concatenation-value/animation.html)**

### Bài toán hỏi gì

Lặp lại việc lấy số đầu và số cuối của mảng, ghép chữ số của chúng lại (số đầu đứng trước) rồi cộng vào tổng; nếu chỉ còn một số ở giữa thì cộng chính nó. Trả về tổng cuối cùng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findTheArrayConcVal(nums: int[]) → int`

```text
nums = [7, 52, 2, 4]
→ 596

nums = [5, 14, 13, 8, 12]
→ 673

nums = [5]
→ 5
```

### Giải thích ví dụ

Ghép 7 với 4 được 74, ghép 52 với 2 được 522. Tổng là `74 + 522 = 596`.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `1 ≤ nums[i] ≤ 10⁴`

### Cách nghĩ

- **Mô phỏng thật sự xóa phần tử** khỏi đầu mảng tốn O(n) mỗi lần (dịch mảng), tổng O(n²). Không cần thiết.
- **Quan sát:** "lấy ở hai đầu và tiến dần vào giữa" chính là hình ảnh của **hai con trỏ** `i` (từ trái) và `j` (từ phải). Không xóa gì cả, chỉ di chuyển con trỏ.
- **Ghép số:** ghép `a` và `b` tương đương `a · 10^d + b`, với `d` là số chữ số của `b`. Cách dễ hơn là đổi sang chuỗi, nối, rồi đổi lại số.
- Phần tử giữa (khi `n` lẻ) được xử lý khi hai con trỏ gặp nhau: `i == j`.

### Kiến thức cần có trước

- Hai con trỏ đi ngược chiều nhau.
- Chuyển đổi giữa số và chuỗi; đếm số chữ số của một số nguyên.

### Ý tưởng và sơ đồ

Ví dụ `nums = [5, 14, 13, 8, 12]`:

```mermaid
flowchart LR
    A["i = 0, j = 4<br/>ghép 5 và 12 = 512"] --> B["i = 1, j = 3<br/>ghép 14 và 8 = 148"]
    B --> C["i = j = 2<br/>cộng 13"]
    C --> R(["Tổng = 512 + 148 + 13 = 673"])
```

Cách ghép bằng số học, không dùng chuỗi:

```mermaid
flowchart TD
    G["Ghép a = 14 với b = 8"] --> D["b có 1 chữ số<br/>nên nhân a với 10"]
    D --> V(["14 · 10 + 8 = 148"])
```

### Các bước giải

1. Đặt `i = 0`, `j = n - 1`, `total = 0`.
2. Khi `i < j`: cộng số ghép từ `nums[i]` và `nums[j]` vào `total`; tăng `i`, giảm `j`.
3. Nếu `i == j`, cộng thêm `nums[i]`.
4. Trả về `total` (kiểu `long` trong C#).

### Độ phức tạp

- **Thời gian:** O(n · D), D là số chữ số (tối đa 5), thực chất O(n).
- **Bộ nhớ:** O(1) bộ nhớ phụ.

### Sau bài này bạn nên biết

- "Xóa ở hai đầu" gần như luôn thay được bằng hai con trỏ, tránh chi phí dịch mảng.
- Ghép số bằng công thức `a · 10^d + b`; chú ý tràn số khi kết quả lớn (ví dụ `10000` ghép `10000` ra `1000010000`, vượt hai tỷ nếu số lớn hơn nữa).
- Trường hợp `n` lẻ: phần tử giữa chỉ được cộng một lần.

### Bài nâng cao gợi ý

- [125. Valid Palindrome](#p0125): hai con trỏ từ hai đầu tiến vào giữa để so khớp.
- [2160. Minimum Sum of Four Digit Number After Splitting Digits](05-toan-va-bit.md#p2160): luyện tách và ghép chữ số thành số.
- [2269. Find the K-Beauty of a Number](03-cua-so-truot.md#p2269): làm việc với chuỗi chữ số con của một số.

### Bài liên quan (cùng tag)

- [832. Flipping an Image](#p0832) (Array, Simulation, Two Pointers)
- [2105. Watering Plants II](#p2105) (Array, Simulation, Two Pointers)
- [2109. Adding Spaces to a String](04-xu-ly-chuoi.md#p2109) (Array, Simulation, Two Pointers)
- [2149. Rearrange Array Elements by Sign](#p2149) (Array, Simulation, Two Pointers)
- [2161. Partition Array According to Given Pivot](12-ma-tran-khoang-mo-phong.md#p2161) (Array, Simulation, Two Pointers)
- [2460. Apply Operations to an Array](12-ma-tran-khoang-mo-phong.md#p2460) (Array, Simulation, Two Pointers)

---

## <a id="p2565"></a>2565. Subsequence With the Minimum Score

**Độ khó:** Khó · **Tag:** Two Pointers, String, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/subsequence-with-the-minimum-score/) · [Lời giải 4 ngôn ngữ](../../hard/2565-subsequence-with-the-minimum-score/) · **[▶ Xem hoạt hình](../../hard/2565-subsequence-with-the-minimum-score/animation.html)**

### Bài toán hỏi gì

Ta được xóa một số ký tự khỏi chuỗi `t` sao cho phần còn lại là dãy con của `s`. "Điểm" là khoảng cách từ vị trí bị xóa đầu tiên tới vị trí bị xóa cuối cùng (tính cả hai đầu), bằng 0 nếu không xóa gì. Tìm điểm nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumScore(s: string, t: string) → int`

```text
s = "abacaba", t = "bzaa"
→ 1

s = "cde", t = "xyz"
→ 3

s = "abc", t = "abc"
→ 0
```

### Giải thích ví dụ

`s` không có chữ `z` nên buộc phải xóa `z` khỏi `t`. Phần còn lại `"baa"` là dãy con của `"abacaba"`, nên chỉ xóa đúng một vị trí và điểm là 1.

### Giới hạn

- `1 ≤ s.length, t.length ≤ 10⁵`
- `s` và `t` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử mọi tập ký tự bị xóa: hàm mũ. Thử mọi đoạn `[l, r]` rồi kiểm tra dãy con: O(m² · n), vẫn quá chậm.
- **Quan sát 1: điểm chỉ phụ thuộc hai đầu mút.** Nếu đã xóa ở `l` và ở `r`, việc xóa **thêm** mọi ký tự ở giữa không làm điểm tăng, mà chỉ làm việc khớp dãy con dễ hơn. Vậy ta luôn xóa **một đoạn liên tiếp** `t[l..r]`, và bài toán trở thành: giữ một **tiền tố** và một **hậu tố** của `t` sao cho ghép lại vẫn là dãy con của `s`, với đoạn bỏ đi ngắn nhất.
- **Quan sát 2: tiền tố và hậu tố khớp độc lập.** Tiền tố `t[0..i]` khớp tham lam từ trái sang, kết thúc ở vị trí **sớm nhất** có thể `pre[i]`. Hậu tố `t[j..]` khớp tham lam từ phải sang, bắt đầu ở vị trí **muộn nhất** có thể `suf[j]`. Hai phần ghép được khi và chỉ khi `pre[i] < suf[j]`.
- **Quan sát 3: tính đơn điệu.** Khi `i` tăng thì `pre[i]` tăng, nên chỉ số `j` nhỏ nhất hợp lệ cũng chỉ tiến sang phải. Đây là hai con trỏ, tổng O(n + m). (Cũng có thể tìm nhị phân trên `suf`, đúng như thẻ "Binary Search" của bài.)

### Kiến thức cần có trước

- Kiểm tra dãy con bằng tham lam: [392. Is Subsequence](#p0392).
- Mảng tiền tố/hậu tố ghi lại kết quả khớp từng phần.
- Hai con trỏ cùng chiều dựa trên tính đơn điệu.

### Ý tưởng và sơ đồ

Ví dụ `s = "abacaba"`, `t = "bzaa"`. Ký tự `z` không có trong `s`, nên nó buộc phải bị xóa.

Khớp hậu tố từ phải sang: `t[3] = 'a'` ở vị trí 6, `t[2] = 'a'` ở vị trí 4, `t[1] = 'z'` không khớp được. Vậy `suf[2] = 4`, `suf[3] = 6`, `suf[4] = 7`, và `k = 2`.

```mermaid
flowchart TD
    A["Không giữ tiền tố nào:<br/>xóa t[0..1] = 'bz', điểm 2"] --> B["Giữ 'b' (khớp tại vị trí 1)<br/>cần suf[r] > 1: r = 2 vì suf[2] = 4"]
    B --> C["Xóa t[1..1] = 'z', điểm 1"]
    C --> D["Giữ 'bz': 'z' không khớp được<br/>dừng"]
    D --> R(["Đáp án 1"])
```

Hai mảng khớp tham lam gặp nhau ở giữa:

```mermaid
flowchart LR
    P["Tiền tố t[0..i]<br/>khớp sớm nhất trong s<br/>kết thúc tại pos"] --> G{"suf[r] > pos?"}
    G -- "Chưa" --> MV["Tăng r"] --> G
    G -- "Rồi" --> S["Hậu tố t[r..]<br/>khớp muộn nhất trong s"]
    S --> SC(["Điểm ứng viên = r - i - 1"])
```

### Các bước giải

1. Dựng `suf` từ phải sang (`suf[m] = n`, vị trí không khớp được đặt `-1`). Gọi `k` là chỉ số nhỏ nhất có `suf` hợp lệ. Nếu `k = 0` thì `t` đã là dãy con: trả 0.
2. Khởi tạo `best = k` (không giữ tiền tố nào).
3. Duyệt `i` trên `t`, khớp `t[i]` tham lam trong `s` tại `pos`; không khớp được thì dừng.
4. Đặt `r = max(r, i + 1)` rồi tăng `r` khi `suf[r] <= pos`. Cập nhật `best = min(best, r - i - 1)`.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n + m): mỗi con trỏ chỉ tiến, không lùi.
- **Bộ nhớ:** O(m) cho mảng `suf`.

### Sau bài này bạn nên biết

- Khi chi phí chỉ phụ thuộc hai đầu mút, hãy "lấp đầy" phần giữa để đưa về bài xóa **một đoạn liên tiếp**.
- Mẫu **tiền tố trái + hậu tố phải**: khớp tham lam từ hai phía rồi ghép bằng hai con trỏ hoặc tìm nhị phân.
- Khớp sớm nhất từ trái và muộn nhất từ phải là hai lựa chọn "để lại nhiều chỗ nhất" cho phía bên kia.
- Đừng quên trường hợp không cần xóa gì (điểm 0) và trường hợp phải xóa cả tiền tố.

### Bài nâng cao gợi ý

- [392. Is Subsequence](#p0392): nền tảng khớp dãy con tham lam.
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): kiểm tra dãy con cho nhiều chuỗi cùng lúc.
- [1898. Maximum Number of Removable Characters](08-tim-kiem-nhi-phan.md#p1898): kết hợp tìm nhị phân với kiểm tra dãy con.

### Bài liên quan (cùng tag)

- [1898. Maximum Number of Removable Characters](08-tim-kiem-nhi-phan.md#p1898) (Binary Search, String, Two Pointers)
- [3006. Find Beautiful Indices in the Given Array I](04-xu-ly-chuoi.md#p3006) (Binary Search, String, Two Pointers)
- [3008. Find Beautiful Indices in the Given Array II](04-xu-ly-chuoi.md#p3008) (Binary Search, String, Two Pointers)
- [3455. Shortest Matching Substring](#p3455) (Binary Search, String, Two Pointers)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)

---

## <a id="p2592"></a>2592. Maximize Greatness of an Array

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-greatness-of-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/2592-maximize-greatness-of-an-array/) · **[▶ Xem hoạt hình](../../medium/2592-maximize-greatness-of-an-array/animation.html)**

### Bài toán hỏi gì

Được phép xáo lại mảng thành một hoán vị `perm`. Đếm số vị trí mà `perm[i] > nums[i]`, và tìm số đếm lớn nhất có thể đạt được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximizeGreatness(nums: int[]) → int`

```text
nums = [1, 3, 5, 2, 1, 3, 1]
→ 4

nums = [1, 2, 3, 4]
→ 3

nums = [7]
→ 0
```

### Giải thích ví dụ

Với `perm = [2, 5, 1, 3, 3, 1, 1]`, các vị trí 0, 1, 3, 4 thỏa mãn: `2 > 1`, `5 > 3`, `3 > 2`, `3 > 1`. Không thể hơn 4 vì số `1` không lớn hơn được phần tử nào, mà mảng chỉ có bốn số khác `1` là `2, 3, 3, 5`.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị, O(n!) – vô vọng.
- **Bỏ vị trí đi:** vị trí không quan trọng, chỉ quan trọng **cặp ghép** (giá trị gốc, giá trị đặt lên nó). Mỗi giá trị trong mảng vừa là một "mục tiêu" cần bị vượt, vừa là một "người thách đấu" có thể vượt mục tiêu khác. Ta muốn nhiều cặp "người thách đấu > mục tiêu" nhất.
- **Tham lam kiểu "ngựa Điền Kỵ":** sắp xếp tăng dần. Mục tiêu nhỏ nhất là dễ vượt nhất, nên dùng người thách đấu **nhỏ nhất đủ sức** để vượt nó, dành giá trị lớn cho mục tiêu khó hơn.
- Cài đặt bằng hai con trỏ trên cùng một mảng đã sắp: con trỏ `matched` chỉ vào mục tiêu nhỏ nhất chưa bị vượt; duyệt từng giá trị `x` như người thách đấu, nếu `x > arr[matched]` thì ghép và tăng `matched`. Nếu không vượt được, `x` không vượt được mục tiêu nào đang chờ (chúng đều ≥ mục tiêu nhỏ nhất), nên bỏ qua.
- Những giá trị không ghép được vẫn được đặt vào các vị trí còn lại, chỉ là không tính điểm.

### Kiến thức cần có trước

- Sắp xếp và kỹ thuật hai con trỏ.
- Lập luận tham lam "dùng thứ vừa đủ" (như [455. Assign Cookies](#p0455)).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 3, 5, 2, 1, 3, 1]`, sắp xếp được `[1, 1, 1, 2, 3, 3, 5]`.

```mermaid
flowchart LR
    A["x = 1, 1, 1<br/>không lớn hơn arr[0] = 1"] --> B["x = 2 > arr[0] = 1<br/>matched = 1"]
    B --> C["x = 3 > arr[1] = 1<br/>matched = 2"]
    C --> D["x = 3 > arr[2] = 1<br/>matched = 3"]
    D --> E["x = 5 > arr[3] = 2<br/>matched = 4"]
    E --> R(["Kết quả 4"])
```

```mermaid
flowchart TD
    X["Lấy x tiếp theo<br/>trong mảng đã sắp"] --> Q{"x > arr[matched]?"}
    Q -- "Có" --> M["Ghép x với mục tiêu<br/>matched += 1"] --> X
    Q -- "Không" --> S["x không vượt được ai đang chờ,<br/>bỏ qua"] --> X
```

### Các bước giải

1. Sắp xếp bản sao của mảng.
2. Đặt `matched = 0`.
3. Duyệt từng `x` theo thứ tự tăng dần; nếu `x > arr[matched]` thì tăng `matched`.
4. Trả về `matched`.

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; vòng duyệt O(n).
- **Bộ nhớ:** O(n) cho bản sao (O(1) nếu sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi đề cho "xáo tùy ý", hãy quên vị trí và nghĩ theo **cặp ghép giữa hai đa tập**.
- Mẫu tham lam: mục tiêu dễ nhất được vượt bởi ứng viên **nhỏ nhất đủ sức**.
- Phần tử trùng nhau phải **lớn hơn nghiêm ngặt** mới tính, nên điều kiện là `>` chứ không phải `>=`.

### Bài nâng cao gợi ý

- [870. Advantage Shuffle](11-tham-lam.md#p0870): cùng ý tưởng nhưng phải trả về hoán vị cụ thể so với một mảng khác.
- [455. Assign Cookies](#p0455): ghép tham lam hai mảng đã sắp xếp.
- [881. Boats to Save People](#p0881): hai con trỏ trên mảng đã sắp để ghép cặp.

### Bài liên quan (cùng tag)

- [455. Assign Cookies](#p0455) (Array, Greedy, Sorting, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Greedy, Sorting, Two Pointers)
- [870. Advantage Shuffle](11-tham-lam.md#p0870) (Array, Greedy, Sorting, Two Pointers)
- [881. Boats to Save People](#p0881) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p2697"></a>2697. Lexicographically Smallest Palindrome

**Độ khó:** Dễ · **Tag:** Two Pointers, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-palindrome/) · [Lời giải 4 ngôn ngữ](../../easy/2697-lexicographically-smallest-palindrome/) · **[▶ Xem hoạt hình](../../easy/2697-lexicographically-smallest-palindrome/animation.html)**

### Bài toán hỏi gì

Cho một chuỗi chữ thường. Hãy biến nó thành chuỗi đối xứng (palindrome) bằng **ít phép thay ký tự nhất**; nếu có nhiều kết quả cùng số phép thay, trả về chuỗi nhỏ nhất theo thứ tự từ điển.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `makeSmallestPalindrome(s: string) → string`

```text
s = "egcfe"
→ "efcfe"

s = "abcd"
→ "abba"

s = "seven"
→ "neven"
```

### Giải thích ví dụ

Hai đầu cùng là `e`, chỉ có `g` và `f` ở hai vị trí đối xứng là khác nhau, nên cần 1 phép thay. Đổi `g` thành `f` cho `"efcfe"`, đổi `f` thành `g` cho `"egcge"`; kết quả đầu nhỏ hơn theo thứ tự từ điển.

### Giới hạn

- `1 ≤ s.length ≤ 1000`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử mọi cách thay ký tự rồi lọc ra palindrome: số khả năng bùng nổ.
- **Cấu trúc palindrome:** vị trí `i` phải bằng vị trí `n - 1 - i`. Chuỗi chia thành các **cặp độc lập** (cộng thêm ký tự giữa nếu `n` lẻ, ký tự này luôn tự khớp).
- **Số phép thay tối thiểu:** cặp đã khớp thì không cần thay; cặp lệch cần **đúng một** phép thay (sửa một bên cho giống bên kia). Không thể làm ít hơn, và làm nhiều hơn là thừa.
- **Nhỏ nhất theo từ điển:** với cặp lệch, ta được chọn giữ ký tự nào. Giữ ký tự **nhỏ hơn** cho cả hai vị trí luôn tốt hơn. Vì các cặp không ảnh hưởng nhau, chọn tốt nhất từng cặp cho kết quả tốt nhất toàn cục: một lựa chọn **tham lam** an toàn.
- Hai con trỏ từ hai đầu đi vào giữa là cách duyệt các cặp tự nhiên nhất.

### Kiến thức cần có trước

- Kỹ thuật hai con trỏ đi từ hai đầu, như trong [125. Valid Palindrome](#p0125).
- So sánh thứ tự từ điển của chuỗi: chuỗi nhỏ hơn ở vị trí khác nhau đầu tiên thì nhỏ hơn.

### Ý tưởng và sơ đồ

Lần theo `"egcfe"`:

```mermaid
flowchart LR
    P1["Cặp (0, 4): e, e<br/>đã khớp"] --> P2["Cặp (1, 3): g, f<br/>lệch, giữ f"]
    P2 --> P3["Vị trí 2: c<br/>ký tự giữa, giữ nguyên"]
    P3 --> R(["efcfe"])
```

Quyết định cho mỗi cặp:

```mermaid
flowchart TD
    S["i = 0, j = n - 1"] --> Q{"i < j?"}
    Q -- "Có" --> M["c = min(s[i], s[j])<br/>s[i] = s[j] = c"]
    M --> N["i += 1, j -= 1"] --> Q
    Q -- "Không" --> R(["Trả về chuỗi"])
```

### Các bước giải

1. Chuyển chuỗi thành mảng ký tự (chuỗi bất biến trong nhiều ngôn ngữ).
2. Đặt `i = 0`, `j = n - 1`.
3. Khi `i < j`: gán cả hai vị trí bằng ký tự nhỏ hơn trong `s[i]`, `s[j]`, rồi dời hai con trỏ vào trong.
4. Ghép mảng thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho mảng ký tự.

### Sau bài này bạn nên biết

- Palindrome = tập các **cặp đối xứng độc lập**; nhiều bài palindrome quy về xử lý từng cặp.
- Khi các quyết định cục bộ không ảnh hưởng nhau, tham lam từng phần cho tối ưu toàn cục.
- Với hai tiêu chí (ít thay nhất, rồi nhỏ nhất), hãy đảm bảo tiêu chí phụ không làm hỏng tiêu chí chính: ở đây thay bên nào cũng chỉ tốn một phép.

### Bài nâng cao gợi ý

- [680. Valid Palindrome II](#p0680): hai con trỏ nhưng được phép xoá tối đa một ký tự.
- [1328. Break a Palindrome](04-xu-ly-chuoi.md#p1328): ngược lại, phá palindrome bằng một phép thay và vẫn muốn kết quả nhỏ nhất.
- [2384. Largest Palindromic Number](04-xu-ly-chuoi.md#p2384): dựng palindrome lớn nhất từ các chữ số bằng tham lam theo cặp.

### Bài liên quan (cùng tag)

- [680. Valid Palindrome II](#p0680) (Greedy, String, Two Pointers)
- [763. Partition Labels](11-tham-lam.md#p0763) (Greedy, String, Two Pointers)
- [942. DI String Match](#p0942) (Greedy, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Greedy, String, Two Pointers)
- [1754. Largest Merge Of Two Strings](04-xu-ly-chuoi.md#p1754) (Greedy, String, Two Pointers)
- [1850. Minimum Adjacent Swaps to Reach the Kth Smallest Number](05-toan-va-bit.md#p1850) (Greedy, String, Two Pointers)

---

## <a id="p2824"></a>2824. Count Pairs Whose Sum is Less than Target

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/) · [Lời giải 4 ngôn ngữ](../../easy/2824-count-pairs-whose-sum-is-less-than-target/) · **[▶ Xem hoạt hình](../../easy/2824-count-pairs-whose-sum-is-less-than-target/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên và một ngưỡng `target`. Đếm số cặp chỉ số `i < j` mà tổng hai phần tử **nhỏ hơn hẳn** `target`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countPairs(nums: int[], target: int) → int`

```text
nums = [-1, 1, 2, 3, 1], target = 2
→ 3

nums = [-6, 2, 5, -2, -7, -1, 3], target = -2
→ 10

nums = [1, 1], target = 2
→ 0
```

### Giải thích ví dụ

Ba cặp chỉ số `(0, 1)`, `(0, 2)`, `(0, 4)` có tổng `0, 1, 0`, đều nhỏ hơn 2. Cặp `(0, 3)` có tổng `-1 + 3 = 2`, bằng `target` nên không tính; các cặp không chứa `-1` có tổng ít nhất là 2.

### Giới hạn

- `1 ≤ nums.length = n ≤ 50`
- `-50 ≤ nums[i], target ≤ 50`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp, O(n²). Với n nhỏ thì đủ, nhưng đây là dịp tốt để luyện một mẫu dùng mãi về sau.
- **Quan sát 1:** đáp án chỉ phụ thuộc vào **tập giá trị** chứ không phụ thuộc vị trí: cặp `{i, j}` không có thứ tự, nên ta được phép **sắp xếp** mà không làm thay đổi số cặp.
- **Quan sát 2:** trên mảng đã sắp xếp, đặt `lo` ở đầu nhỏ và `hi` ở đầu lớn.
  - Nếu `a[lo] + a[hi] < target` thì `a[lo]` cộng với **bất kỳ** phần tử nào nằm giữa `lo` và `hi` cũng nhỏ hơn (vì các phần tử đó ≤ `a[hi]`). Vậy cả `hi - lo` cặp bắt đầu từ `lo` đều hợp lệ, đếm một lần rồi tăng `lo`.
  - Ngược lại, `a[hi]` quá lớn ngay cả với phần tử nhỏ nhất còn lại, nên nó không ghép được với ai nữa: giảm `hi`.
- Mỗi bước loại bỏ hẳn một phần tử, nên vòng lặp chạy O(n). Đây là kỹ thuật **đếm theo lô** bằng hai con trỏ: thay vì đếm từng cặp, ta đếm cả một dải cặp trong một bước.

### Kiến thức cần có trước

- Sắp xếp mảng và lý do được phép sắp xếp (bài toán không phụ thuộc thứ tự).
- Hai con trỏ trên mảng đã sắp xếp, như [1. Two Sum](01-mang-va-bang-bam.md#p0001) (bản dùng con trỏ) và [167. Two Sum II - Input Array Is Sorted](#p0167).

### Ý tưởng và sơ đồ

Quyết định ở mỗi bước:

```mermaid
flowchart TD
    S["lo = 0, hi = n - 1, count = 0"] --> Q{"lo < hi?"}
    Q -- "Không" --> R(["Trả về count"])
    Q -- "Có" --> C{"a[lo] + a[hi] < target?"}
    C -- "Có" --> A["count += hi - lo<br/>lo = lo + 1"] --> Q
    C -- "Không" --> B["hi = hi - 1"] --> Q
```

Lần theo `nums = [-1, 1, 2, 3, 1]`, `target = 2`, sau khi sắp xếp thành `[-1, 1, 1, 2, 3]`:

```mermaid
flowchart LR
    T1["lo=0, hi=4<br/>-1+3=2, không nhỏ hơn<br/>hi=3"] --> T2["lo=0, hi=3<br/>-1+2=1 < 2<br/>count += 3"]
    T2 --> T3["lo=1, hi=3<br/>1+2=3<br/>hi=2"]
    T3 --> T4["lo=1, hi=2<br/>1+1=2<br/>hi=1"]
    T4 --> T5(["lo = hi, dừng<br/>count = 3"])
```

Ở bước thứ hai, ba cặp `(-1,1)`, `(-1,1)`, `(-1,2)` được đếm cùng lúc.

### Các bước giải

1. Sắp xếp một bản sao của mảng.
2. Khởi tạo `lo = 0`, `hi = n - 1`, `count = 0`.
3. Trong khi `lo < hi`: nếu tổng nhỏ hơn `target` thì cộng `hi - lo` và tăng `lo`, ngược lại giảm `hi`.
4. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho việc sắp xếp; phần quét chỉ O(n).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (hoặc O(1) nếu được sắp xếp tại chỗ).

### Sau bài này bạn nên biết

- Khi bài toán đếm cặp **không phụ thuộc vị trí**, hãy nghĩ ngay đến sắp xếp rồi hai con trỏ.
- Mẫu "đếm `hi - lo` cặp một lần" là nền tảng cho các bài đếm cặp/bộ ba có tổng nhỏ hơn ngưỡng.
- Chú ý dấu so sánh: "nhỏ hơn hẳn" (`<`) khác "không lớn hơn" (`<=`); sai dấu sẽ lệch đúng những cặp có tổng bằng `target`.
- Một cách khác là với mỗi `i`, tìm nhị phân vị trí xa nhất hợp lệ: cũng O(n log n), hữu ích khi cần đếm theo khoảng `[lower, upper]`.

### Bài nâng cao gợi ý

- [2563. Count the Number of Fair Pairs](08-tim-kiem-nhi-phan.md#p2563): đếm cặp có tổng nằm trong một khoảng, dùng hiệu của hai lần đếm "nhỏ hơn ngưỡng".
- [15. 3Sum](#p0015): mở rộng hai con trỏ lên bộ ba.
- [16. 3Sum Closest](#p0016): bộ ba có tổng gần nhất, cùng cách di chuyển con trỏ.
- [881. Boats to Save People](#p0881): ghép cặp nặng nhất với nhẹ nhất bằng hai con trỏ trên mảng đã sắp xếp.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Sorting, Two Pointers)
- [658. Find K Closest Elements](#p0658) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p2825"></a>2825. Make String a Subsequence Using Cyclic Increments

**Độ khó:** Trung bình · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/) · [Lời giải 4 ngôn ngữ](../../medium/2825-make-string-a-subsequence-using-cyclic-increments/) · **[▶ Xem hoạt hình](../../medium/2825-make-string-a-subsequence-using-cyclic-increments/animation.html)**

### Bài toán hỏi gì

Có hai chuỗi chữ thường `str1` và `str2`. Được chọn một tập vị trí bất kỳ trong `str1` và tăng mỗi ký tự ở đó lên một nấc theo vòng (`a` thành `b`, ..., `z` thành `a`), **chỉ một lần**. Hỏi có thể khiến `str2` trở thành dãy con của `str1` không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canMakeSubsequence(str1: string, str2: string) → bool`

```text
str1 = "abc", str2 = "ad"
→ true

str1 = "zc", str2 = "ad"
→ true

str1 = "ab", str2 = "d"
→ false
```

### Giải thích ví dụ

Chỉ tăng chữ `c` thành `d`, `"abc"` trở thành `"abd"`, và `"ad"` là dãy con của nó. Ở ví dụ thứ hai, tăng cả hai chữ: `z` quay vòng thành `a`, `c` thành `d`, được đúng `"ad"`.

### Giới hạn

- `1 ≤ str1.length ≤ 10⁵`
- `1 ≤ str2.length ≤ 10⁵`
- `str1` và `str2` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử mọi tập vị trí để tăng, 2^n khả năng: không thể.
- **Quan sát 1:** vì được chọn tập vị trí tùy ý, mỗi ký tự `c` của `str1` thực chất là một "lá bài hai mặt": nó có thể đóng vai `c` hoặc `c + 1` (theo vòng), và lựa chọn ở vị trí này không ảnh hưởng vị trí khác. Thao tác chỉ làm một lần nên không có khả năng thứ ba.
- **Quan sát 2:** bài trở thành kiểm tra dãy con, chỉ khác ở phép "khớp": `c` khớp với `w` nếu `w == c` hoặc `w == c + 1`.
- Với kiểm tra dãy con, **tham lam** là tối ưu: quét `str1`, hễ ký tự hiện tại khớp được ký tự cần tìm tiếp theo của `str2` thì dùng ngay. Lý do: dùng sớm không bao giờ thiệt, vì mọi ký tự còn lại phía sau vẫn còn nguyên cho các ký tự sau của `str2` (lập luận đổi chỗ).
- Lời giải chỉ là [392. Is Subsequence](#p0392) với một hàm khớp mới.

### Kiến thức cần có trước

- Kiểm tra dãy con bằng hai con trỏ.
- Số học vòng trên bảng chữ cái: `(c - 'a' + 1) % 26`.

### Ý tưởng và sơ đồ

Mỗi ký tự của `str1` được xử lý như sau:

```mermaid
flowchart TD
    A["Đọc c = str1[i]"] --> D{"j == len(str2)?"}
    D -- "Có" --> OK(["Đã khớp hết: true"])
    D -- "Không" --> M{"c == str2[j]<br/>hoặc next(c) == str2[j]?"}
    M -- "Có" --> J["j = j + 1"] --> N["i = i + 1"]
    M -- "Không" --> N
```

Lần theo `str1 = "zc"`, `str2 = "ad"`:

```mermaid
flowchart LR
    S0["j=0, cần 'a'"] --> S1["'z': next('z') = 'a'<br/>khớp, j=1"]
    S1 --> S2["'c': next('c') = 'd'<br/>khớp, j=2"]
    S2 --> S3(["j = 2 = len(str2)<br/>true"])
```

Ký tự `z` vòng về `a` là điểm dễ quên nhất; dùng phép modulo 26 xử lý gọn.

### Các bước giải

1. Đặt `j = 0` (vị trí cần khớp trong `str2`).
2. Duyệt từng ký tự `c` của `str1`; nếu `j` đã bằng độ dài `str2` thì dừng.
3. Nếu `c` hoặc ký tự kế tiếp của `c` theo vòng bằng `str2[j]`, tăng `j`.
4. Trả về `j == len(str2)`.

### Độ phức tạp

- **Thời gian:** O(|str1|), mỗi ký tự xem một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi thao tác được áp **độc lập** cho từng vị trí, hãy biến nó thành một "tập giá trị khả dĩ" cho từng vị trí, rồi giải bài gốc với phép so khớp mở rộng.
- Kiểm tra dãy con: tham lam khớp sớm nhất luôn đúng.
- Cẩn thận phép vòng `z → a`.
- Nếu `str2` dài hơn `str1`, đáp án chắc chắn là `false`; vòng lặp tự cho kết quả đó.

### Bài nâng cao gợi ý

- [392. Is Subsequence](#p0392): bài gốc kiểm tra dãy con.
- [2486. Append Characters to String to Make Subsequence](11-tham-lam.md#p2486): dùng cùng phép khớp tham lam để đếm phần còn thiếu.
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): kiểm tra dãy con cho nhiều chuỗi cùng lúc.
- [1898. Maximum Number of Removable Characters](08-tim-kiem-nhi-phan.md#p1898): kết hợp kiểm tra dãy con với tìm kiếm nhị phân trên đáp án.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p2856"></a>2856. Minimum Array Length After Pair Removals

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Two Pointers, Binary Search, Greedy, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-array-length-after-pair-removals/) · [Lời giải 4 ngôn ngữ](../../medium/2856-minimum-array-length-after-pair-removals/) · **[▶ Xem hoạt hình](../../medium/2856-minimum-array-length-after-pair-removals/animation.html)**

### Bài toán hỏi gì

Cho một mảng đã sắp xếp không giảm. Mỗi bước được xóa hai phần tử có giá trị khác nhau. Hỏi sau nhiều bước tùy ý, mảng ngắn nhất còn lại bao nhiêu phần tử.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minLengthAfterRemovals(nums: int[]) → int`

```text
nums = [1, 2, 3, 4]
→ 0

nums = [1, 1, 2, 2, 3, 3]
→ 0

nums = [1000000000, 1000000000]
→ 2
```

### Giải thích ví dụ

Xóa cặp `1, 2` rồi xóa cặp `3, 4`, mỗi cặp gồm hai số khác nhau, nên mảng rỗng hoàn toàn. Ở ví dụ thứ ba, hai số bằng nhau nên không xóa được và còn nguyên 2 phần tử.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`
- `nums` được sắp xếp không giảm

### Cách nghĩ

- **Ngây thơ:** mô phỏng việc xóa, chọn cặp nào trước? Thử mọi cách là bùng nổ tổ hợp; tham lam mù quáng (xóa hai phần tử đầu khác nhau) dễ sai.
- **Đặt câu hỏi đúng:** cái gì **ngăn cản** việc xóa? Chỉ có một thứ: hai phần tử bằng nhau không xóa chung được. Vậy kẻ gây khó là **giá trị xuất hiện nhiều nhất**, gọi số lần là `m`, độ dài mảng là `n`.
- **Trường hợp 1, `2m > n`:** giá trị ấy chiếm hơn nửa mảng. Mỗi lần xóa lấy đi tối đa một bản sao của nó, và phải ghép với một phần tử khác. Chỉ có `n - m` phần tử khác, nên còn lại ít nhất `m - (n - m) = 2m - n` bản sao, và cách ghép mỗi phần tử khác với một bản sao đạt đúng con số ấy.
- **Trường hợp 2, `2m <= n`:** không giá trị nào chiếm quá nửa. Ghép phần tử ở vị trí `i` với vị trí `i + n/2` trong mảng đã sắp xếp: nếu hai phần tử này bằng nhau thì giá trị đó phủ hơn nửa mảng, mâu thuẫn. Vậy xóa được hết nếu `n` chẵn, còn đúng 1 nếu `n` lẻ.
- Đây là bài "tham lam" mà đáp án chỉ là một **công thức**: biết lý do vì sao là quan trọng hơn mô phỏng.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm (như [1. Two Sum](01-mang-va-bang-bam.md#p0001) dùng bảng băm để tra cứu).
- Phần tử đa số (majority element), xem [169. Majority Element](01-mang-va-bang-bam.md#p0169).
- Lập luận "đếm cặp": mỗi thao tác tiêu thụ được bao nhiêu của tài nguyên khan hiếm.

### Ý tưởng và sơ đồ

Hai ví dụ cho hai trường hợp:

```mermaid
flowchart LR
    A["[1, 1, 1, 1, 2]<br/>n = 5, m = 4"] --> B{"2m > n?"}
    B -- "8 > 5: có" --> C(["còn 2m - n = 3"])
    D["[1, 2, 2, 3, 4]<br/>n = 5, m = 2"] --> E{"2m > n?"}
    E -- "4 > 5: không" --> F(["còn n mod 2 = 1"])
```

Cách ghép "nửa trên với nửa dưới" khi không có đa số tuyệt đối, ví dụ `[1, 1, 2, 2, 3, 3]`:

```mermaid
flowchart LR
    I0["vị trí 0: 1"] --- J0["vị trí 3: 2"]
    I1["vị trí 1: 1"] --- J1["vị trí 4: 3"]
    I2["vị trí 2: 2"] --- J2["vị trí 5: 3"]
```

Mỗi cặp có hai giá trị khác nhau, nên xóa được cả ba cặp.

### Các bước giải

1. Đếm tần suất từng giá trị, lấy `m` là tần suất lớn nhất.
2. Nếu `2m > n` trả về `2m - n`.
3. Ngược lại trả về `n % 2`.

### Độ phức tạp

- **Thời gian:** O(n) để đếm.
- **Bộ nhớ:** O(n) cho bảng đếm; vì mảng đã sắp xếp nên có thể đếm theo từng đoạn liên tiếp với O(1) bộ nhớ.

### Sau bài này bạn nên biết

- Khi bài cho phép "xóa/ghép hai phần tử khác nhau", hãy nhìn vào **phần tử nhiều nhất**: nó quyết định giới hạn dưới.
- Công thức `max(2m - n, n mod 2)` xuất hiện ở nhiều bài sắp xếp lại, ghép cặp, xếp lịch.
- Chứng minh bằng cách ghép `i` với `i + n/2` trên mảng đã sắp xếp là một mẹo đẹp, dùng lại được.

### Bài nâng cao gợi ý

- [767. Reorganize String](11-tham-lam.md#p0767): sắp xếp lại chuỗi để không có hai ký tự kề nhau giống nhau; điều kiện khả thi cũng dựa vào ký tự nhiều nhất.
- [1054. Distant Barcodes](11-tham-lam.md#p1054): cùng ý tưởng trên mảng số.
- [621. Task Scheduler](11-tham-lam.md#p0621): tác vụ xuất hiện nhiều nhất quyết định thời gian tối thiểu.

### Bài liên quan (cùng tag)

- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Counting, Hash Table, Two Pointers)
- [3186. Maximum Total Damage With Spell Casting](#p3186) (Array, Binary Search, Counting, Hash Table, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Hash Table, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Greedy, Two Pointers)

---

## <a id="p2903"></a>2903. Find Indices With Index and Value Difference I

**Độ khó:** Dễ · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/find-indices-with-index-and-value-difference-i/) · [Lời giải 4 ngôn ngữ](../../easy/2903-find-indices-with-index-and-value-difference-i/) · **[▶ Xem hoạt hình](../../easy/2903-find-indices-with-index-and-value-difference-i/animation.html)**

### Bài toán hỏi gì

Tìm hai chỉ số `i`, `j` (được trùng nhau nếu khoảng cách chỉ số yêu cầu là 0) cách nhau ít nhất `indexDifference` vị trí và có giá trị chênh nhau ít nhất `valueDifference`. Trả về một cặp bất kỳ, hoặc `[-1, -1]` nếu không có.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findIndices(nums: int[], indexDifference: int, valueDifference: int) → int[]`

```text
nums = [5, 1, 4, 1], indexDifference = 2, valueDifference = 4
→ [0, 3]

nums = [2, 1], indexDifference = 0, valueDifference = 0
→ [0, 0]

nums = [1, 2, 3], indexDifference = 2, valueDifference = 4
→ [-1, -1]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Chỉ số 0 và 3 cách nhau 3 vị trí, ít nhất là 2, và `|5 - 1| = 4`, đúng bằng mức yêu cầu. Cặp `(0, 1)` cũng chênh 4 nhưng chỉ cách nhau 1 vị trí nên không được.

### Giới hạn

- `1 ≤ n = nums.length ≤ 100`
- `0 ≤ nums[i] ≤ 50`
- `0 ≤ indexDifference ≤ 100`
- `0 ≤ valueDifference ≤ 50`

### Cách nghĩ

- **Ngây thơ:** hai vòng lặp thử mọi cặp, O(n²). Với n ≤ 100 cách này đã qua, và đó là lời giải hoàn toàn hợp lý cho bài Easy.
- **Nhưng hãy hỏi thêm:** khi cố định chỉ số sau `j`, ta có thật sự cần xét *mọi* `i` hợp lệ không? Ta chỉ cần biết **có tồn tại** `i` làm `|nums[i] - nums[j]|` đủ lớn. Hiệu tuyệt đối lớn nhất với `nums[j]` luôn đạt tại **giá trị nhỏ nhất hoặc lớn nhất** trong tập ứng viên.
- Tập ứng viên của `j` là tiền tố `0..j - indexDifference`. Khi `j` tăng một, tiền tố chỉ **thêm đúng một phần tử**. Vậy chỉ cần duy trì chỉ số của min và max tiền tố, mỗi bước O(1): tổng O(n).
- Cặp có `i > j` chỉ là cặp `(j, i)` viết ngược, nên chỉ xét ứng viên bên trái là đủ.
- Lời giải O(n) này cũng giải luôn phần II (n tới 10⁵), nên học một lần dùng hai lần.

### Kiến thức cần có trước

- Duyệt mảng với hai chỉ số cách nhau một khoảng cố định.
- Min/max tiền tố, giống ý của [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121) (giữ giá nhỏ nhất đã gặp).
- Tính chất: `max |a - x|` trên một tập đạt tại phần tử nhỏ nhất hoặc lớn nhất của tập.

### Ý tưởng và sơ đồ

Hai con trỏ chạy song song, luôn cách nhau đúng `indexDifference`: `i = j - indexDifference` vừa "gia nhập" tiền tố, còn `j` là chỉ số đang thử.

Ví dụ `nums = [5, 1, 4, 1]`, `indexDifference = 2`, `valueDifference = 4`:

```mermaid
flowchart LR
    S["j = 2, i = 0 vào tiền tố<br/>tiền tố: 5<br/>lo = hi = 0"] --> C1{"4 - 5 ≥ 4?<br/>5 - 4 ≥ 4?"}
    C1 -- "Không" --> T["j = 3, i = 1 vào tiền tố<br/>tiền tố: 5, 1<br/>lo = 1, hi = 0"]
    T --> C2{"1 - 1 ≥ 4? Không<br/>5 - 1 ≥ 4? Có"}
    C2 --> R(["Trả về [0, 3]"])
```

Mỗi bước chỉ có hai phép so sánh:

```mermaid
flowchart TD
    A["Thêm nums[i] vào tiền tố,<br/>cập nhật lo, hi"] --> B{"nums[j] - nums[lo] ≥ valueDifference?"}
    B -- "Có" --> R1(["Trả về [lo, j]"])
    B -- "Không" --> C{"nums[hi] - nums[j] ≥ valueDifference?"}
    C -- "Có" --> R2(["Trả về [hi, j]"])
    C -- "Không" --> N["j tăng 1"] --> A
```

### Các bước giải

1. Đặt `lo = hi = 0`.
2. Với `j` từ `indexDifference` tới n − 1: đặt `i = j - indexDifference`; nếu `nums[i]` nhỏ hơn `nums[lo]` thì `lo = i`, lớn hơn `nums[hi]` thì `hi = i`.
3. Nếu `nums[j] - nums[lo] >= valueDifference` trả về `[lo, j]`; nếu `nums[hi] - nums[j] >= valueDifference` trả về `[hi, j]`.
4. Hết vòng lặp thì trả về `[-1, -1]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được thêm vào tiền tố đúng một lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"cửa sổ chỉ lớn lên"**: khi tập ứng viên của `j` là tiền tố chỉ thêm phần tử, giữ min/max chạy thay vì quét lại.
- Hỏi "có tồn tại không" thường chỉ cần **phần tử cực trị**, không cần duyệt hết.
- Trường hợp `indexDifference = 0`: `i = j` hợp lệ, và với `valueDifference = 0` thì `[0, 0]` đã là đáp án; vòng lặp trên tự xử lý đúng.
- Trong C#, phép trừ hai `int` có thể tràn khi giá trị lớn; ép sang `long` cho an toàn.

### Bài nâng cao gợi ý

- [2905. Find Indices With Index and Value Difference II](#p2905): cùng bài với n tới 10⁵, lúc này O(n²) không còn qua.
- [2817. Minimum Absolute Difference Between Elements With Constraint](18-mang-cong-don-va-cay-fenwick.md#p2817): cũng ràng buộc khoảng cách chỉ số, nhưng tìm hiệu **nhỏ nhất**, cần tập có thứ tự thay vì min/max.
- [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): min tiền tố chạy, ý tưởng gốc của bài này.
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220): kết hợp ràng buộc chỉ số và giá trị theo chiều ngược lại (hiệu phải nhỏ).

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p2905"></a>2905. Find Indices With Index and Value Difference II

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/find-indices-with-index-and-value-difference-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2905-find-indices-with-index-and-value-difference-ii/) · **[▶ Xem hoạt hình](../../medium/2905-find-indices-with-index-and-value-difference-ii/animation.html)**

### Bài toán hỏi gì

Giống phần I nhưng mảng dài tới 10⁵: tìm hai chỉ số cách nhau ít nhất `indexDifference` và có giá trị chênh ít nhất `valueDifference`, hoặc trả về `[-1, -1]` nếu không tồn tại. Đáp án nào hợp lệ cũng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findIndices(nums: int[], indexDifference: int, valueDifference: int) → int[]`

```text
nums = [5, 1, 4, 1], indexDifference = 2, valueDifference = 4
→ [0, 3]

nums = [2, 1], indexDifference = 0, valueDifference = 0
→ [0, 0]

nums = [1, 2, 3], indexDifference = 2, valueDifference = 4
→ [-1, -1]
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Ở ví dụ thứ ba, hai chỉ số cách nhau ít nhất 2 chỉ có thể là 0 và 2, với giá trị chênh `|1 - 3| = 2`, nhỏ hơn 4, nên trả về `[-1, -1]`. Ở ví dụ đầu, chỉ số 0 và 3 cách nhau 3 vị trí và chênh `|5 - 1| = 4`, nên hợp lệ.

### Giới hạn

- `1 ≤ n = nums.length ≤ 10⁵`
- `0 ≤ nums[i] ≤ 10⁹`
- `0 ≤ indexDifference ≤ 10⁵`
- `0 ≤ valueDifference ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp như phần I, O(n²) ≈ 10¹⁰ phép: quá chậm. Phải làm trong một lượt.
- **Đổi góc nhìn:** cố định chỉ số **sau** `j`. Các chỉ số trước hợp lệ là tiền tố `0..j - indexDifference`. Ta không cần biết *tất cả* chúng, chỉ cần biết liệu **một** trong số đó có đủ xa về giá trị.
- **Quan sát then chốt:** với `x = nums[j]` cố định, `|nums[i] - x|` lớn nhất khi `nums[i]` là **nhỏ nhất** hoặc **lớn nhất** của tiền tố. Nếu cả hai đều không đủ xa thì không phần tử nào trong tiền tố đủ xa.
- Tiền tố chỉ **thêm một phần tử mỗi bước** (khi `j` tăng, `j - indexDifference` cũng tăng), nên min và max cập nhật O(1). Không cần cấu trúc phức tạp như heap hay deque, vì phần tử không bao giờ rời khỏi tập.
- Ta lưu **chỉ số** của min/max chứ không chỉ giá trị, vì đề hỏi chỉ số.

### Kiến thức cần có trước

- Phần I: [2903. Find Indices With Index and Value Difference I](#p2903).
- Min/max tiền tố chạy như ở [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121).
- Phân biệt cửa sổ **chỉ lớn lên** (đủ dùng biến) với cửa sổ **trượt** (cần deque đơn điệu, xem [239. Sliding Window Maximum](03-cua-so-truot.md#p0239)).

### Ý tưởng và sơ đồ

Hình dung hai con trỏ cách nhau cố định: `i` đi trước "nạp" phần tử vào tiền tố, `j` theo sau `indexDifference` bước và so với hai cực trị.

```mermaid
flowchart LR
    P["Tiền tố 0..i<br/>(chỉ lớn lên)"] --> M["lo: chỉ số giá trị nhỏ nhất<br/>hi: chỉ số giá trị lớn nhất"]
    M --> J["So nums[j] với<br/>nums[lo] và nums[hi]"]
    J -- "đủ xa" --> R(["Trả về cặp"])
    J -- "chưa đủ" --> NX["i, j cùng tăng 1"] --> P
```

Ví dụ `nums = [4, 9, 2, 8, 1]`, `indexDifference = 4`, `valueDifference = 3`: chỉ có một cặp được phép là `(0, 4)`.

```mermaid
flowchart TD
    A["j = 4, i = 0 vào tiền tố<br/>lo = hi = 0 (giá trị 4)"] --> B{"nums[4] - nums[lo] = 1 - 4 ≥ 3?"}
    B -- "Không" --> C{"nums[hi] - nums[4] = 4 - 1 ≥ 3?"}
    C -- "Có" --> R(["Trả về [0, 4]"])
```

### Các bước giải

1. `lo = hi = 0`.
2. Cho `j` chạy từ `indexDifference` tới n − 1, với `i = j - indexDifference`: cập nhật `lo` nếu `nums[i] < nums[lo]`, `hi` nếu `nums[i] > nums[hi]`.
3. Nếu `nums[j] - nums[lo] >= valueDifference` trả về `[lo, j]`.
4. Nếu `nums[hi] - nums[j] >= valueDifference` trả về `[hi, j]`.
5. Hết vòng thì trả về `[-1, -1]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử vào tiền tố một lần, mỗi `j` hai phép so sánh.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài toán "tồn tại cặp có hiệu **đủ lớn**" quy về **cực trị**; bài "hiệu **đủ nhỏ**" thì không, khi đó cần tập có thứ tự hoặc chia xô.
- Khi tập ứng viên chỉ lớn lên, hai biến min/max là đủ; khi phần tử còn bị **loại ra**, mới cần deque đơn điệu.
- `indexDifference` có thể lớn hơn n: vòng lặp không chạy và đáp án là `[-1, -1]`.
- Giá trị tới 10⁹: trong C# nên ép `long` trước khi trừ để tránh tràn khi mở rộng đề.

### Bài nâng cao gợi ý

- [2817. Minimum Absolute Difference Between Elements With Constraint](18-mang-cong-don-va-cay-fenwick.md#p2817): cùng ràng buộc chỉ số nhưng tìm hiệu nhỏ nhất, cần tập có thứ tự (tìm phần tử gần nhất).
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](03-cua-so-truot.md#p1438): cửa sổ trượt thật sự, giữ min/max bằng hai deque đơn điệu.
- [220. Contains Duplicate III](03-cua-so-truot.md#p0220): tồn tại cặp gần về chỉ số và gần về giá trị, giải bằng chia xô.
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239): nền tảng deque đơn điệu khi phần tử rời cửa sổ.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p2938"></a>2938. Separate Black and White Balls

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/separate-black-and-white-balls/) · [Lời giải 4 ngôn ngữ](../../medium/2938-separate-black-and-white-balls/) · **[▶ Xem hoạt hình](../../medium/2938-separate-black-and-white-balls/animation.html)**

### Bài toán hỏi gì

Một chuỗi nhị phân mô tả hàng bi: `1` là bi đen, `0` là bi trắng. Mỗi bước đổi chỗ hai bi **kề nhau**. Tìm số bước ít nhất để mọi bi trắng dồn sang trái và mọi bi đen dồn sang phải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumSteps(s: string) → int`

```text
s = "101"
→ 1

s = "100"
→ 2

s = "0111"
→ 0
```

### Giải thích ví dụ

Đổi chỗ hai bi đầu tiên của `"101"` được `"011"`: bi trắng nằm bên trái, hai bi đen nằm bên phải. Một bước là đủ, và ban đầu hàng chưa đúng nên không thể là 0.

### Giới hạn

- `1 ≤ n = s.length ≤ 10⁵`
- `s[i]` là `'0'` hoặc `'1'`

### Cách nghĩ

- **Ngây thơ:** mô phỏng như sắp xếp nổi bọt, đổi chỗ mỗi khi thấy `10`. Đúng nhưng O(n²) bước với chuỗi dài tới 10⁵.
- **Đếm thay vì mô phỏng:** trạng thái đích là `00...011...1`. Thứ "sai" duy nhất là một cặp (bi đen ở trước, bi trắng ở sau), gọi là một **nghịch thế**.
- **Mỗi bước sửa đúng một nghịch thế:** đổi chỗ một cặp kề `10` thành `01` làm giảm số nghịch thế đúng 1, và không bước nào giảm được nhiều hơn 1. Nên số bước tối thiểu **bằng** số nghịch thế.
- **Đếm nghịch thế trong một lượt:** mỗi bi trắng phải "vượt qua" mọi bi đen đứng trước nó. Đi từ trái sang phải, giữ biến `ones` đếm số bi đen đã gặp; gặp `0` thì cộng `ones` vào đáp án.
- **Tràn số:** chuỗi `1...10...0` với 5·10⁴ mỗi loại cho 2,5·10⁹ bước, vượt `int`; dùng `long` trong C#.

### Kiến thức cần có trước

- Khái niệm nghịch thế và sắp xếp nổi bọt.
- Đếm cộng dồn trong một lượt duyệt.

### Ý tưởng và sơ đồ

Mỗi bước của vòng lặp:

```mermaid
flowchart TD
    A["Đọc ký tự c"] --> Q{"c = 1 ?"}
    Q -- "Có" --> O["ones = ones + 1"]
    Q -- "Không" --> S["steps = steps + ones<br/>(bi trắng vượt qua mọi bi đen trước nó)"]
    O --> N["Ký tự tiếp theo"]
    S --> N
```

Lần theo `"100"`:

```mermaid
flowchart LR
    A["'1': ones = 1"] --> B["'0': steps = 1"]
    B --> C["'0': steps = 2"]
    C --> R(["Đáp án 2: 100 → 010 → 001"])
```

### Các bước giải

1. `ones = 0`, `steps = 0`.
2. Duyệt chuỗi: gặp `1` tăng `ones`; gặp `0` cộng `ones` vào `steps`.
3. Trả về `steps`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Số lần đổi chỗ kề nhau tối thiểu để sắp xếp = số nghịch thế.** Với mảng nhị phân, đếm nghịch thế chỉ cần một biến đếm; với mảng tổng quát cần merge sort hoặc cây Fenwick.
- Có thể đếm theo góc nhìn ngược lại: mỗi bi đen phải đi qua mọi bi trắng phía sau nó; hai cách cho cùng kết quả.
- Luôn ước lượng giá trị lớn nhất của đáp án để chọn kiểu số.

### Bài nâng cao gợi ý

- [75. Sort Colors](#p0075): sắp xếp mảng ba giá trị tại chỗ, cùng chủ đề phân hoạch.
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): đếm nghịch thế cho từng phần tử với mảng tổng quát.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): đếm cặp kiểu nghịch thế có điều kiện, dùng merge sort.

### Bài liên quan (cùng tag)

- [680. Valid Palindrome II](#p0680) (Greedy, String, Two Pointers)
- [763. Partition Labels](11-tham-lam.md#p0763) (Greedy, String, Two Pointers)
- [942. DI String Match](#p0942) (Greedy, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Greedy, String, Two Pointers)
- [1754. Largest Merge Of Two Strings](04-xu-ly-chuoi.md#p1754) (Greedy, String, Two Pointers)
- [1850. Minimum Adjacent Swaps to Reach the Kth Smallest Number](05-toan-va-bit.md#p1850) (Greedy, String, Two Pointers)

---

## <a id="p2970"></a>2970. Count the Number of Incremovable Subarrays I

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Binary Search, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-i/) · [Lời giải 4 ngôn ngữ](../../easy/2970-count-the-number-of-incremovable-subarrays-i/) · **[▶ Xem hoạt hình](../../easy/2970-count-the-number-of-incremovable-subarrays-i/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con liên tiếp (khác rỗng) mà khi xóa đi, phần còn lại của mảng (có thể rỗng) tăng nghiêm ngặt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `incremovableSubarrayCount(nums: int[]) → int`

```text
nums = [1, 2, 3, 4]
→ 10

nums = [6, 5, 7, 8]
→ 7

nums = [8, 7, 6, 6]
→ 3
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `6` đứng trước `5` nên hai số này không thể cùng ở lại, đoạn bị xóa phải chứa ít nhất một trong hai. Các đoạn xóa hợp lệ là `[6]`, `[5]`, `[6, 5]`, `[5, 7]`, `[6, 5, 7]`, `[5, 7, 8]` và cả mảng, tổng cộng 7. Ở ví dụ đầu mảng đã tăng nghiêm ngặt nên cả 10 mảng con đều xóa được.

### Giới hạn

- `1 ≤ nums.length ≤ 50`
- `1 ≤ nums[i] ≤ 50`

### Cách nghĩ

- **Ngây thơ:** mảng ở bài này rất nhỏ, nên thử mọi cặp `(l, r)`, xóa rồi kiểm tra phần còn lại: O(n³), vẫn qua. Đây là lời giải hợp lý cho phiên bản dễ, nhưng hãy dùng bài này để luyện cách nghĩ cho phiên bản khó ([2972. Count the Number of Incremovable Subarrays II](#p2972)).
- **Mổ xẻ điều kiện:** xóa `nums[l..r]` thì còn lại **tiền tố** `nums[0..l-1]` và **hậu tố** `nums[r+1..]`. Phần còn lại tăng khi và chỉ khi: tiền tố tăng, hậu tố tăng, và phần tử cuối tiền tố nhỏ hơn phần tử đầu hậu tố.
- Từ đó, chỉ **tiền tố tăng dài nhất** và **hậu tố tăng dài nhất** là quan trọng. Gọi `i` là chỉ số cuối của tiền tố tăng dài nhất.
- Trường hợp đặc biệt: nếu cả mảng đã tăng (`i = n-1`), xóa bất kỳ mảng con nào cũng được, đáp án là `n(n+1)/2`.
- Ngược lại, cố định điểm bắt đầu hậu tố `j` (hoặc không giữ hậu tố nào). Các `l` hợp lệ là `0..i'+1` với `i'` là vị trí cuối trong tiền tố có giá trị nhỏ hơn `nums[j]`. Khi `j` lùi sang trái, `nums[j]` nhỏ đi, nên `i'` cũng chỉ lùi: **hai con trỏ** cùng đi một chiều.

### Kiến thức cần có trước

- Tiền tố/hậu tố tăng dài nhất.
- Kỹ thuật hai con trỏ đơn điệu.
- Đếm theo một đầu mút cố định (như [2962. Count Subarrays Where Max Element Appears at Least K Times](03-cua-so-truot.md#p2962)).

### Ý tưởng và sơ đồ

Phần bị xóa nằm giữa một tiền tố tăng và một hậu tố tăng:

```mermaid
flowchart LR
    P["Tiền tố tăng<br/>nums[0..l-1]"] --> X["Bị xóa<br/>nums[l..r]"] --> S["Hậu tố tăng<br/>nums[r+1..]"]
    P -. "phần tử cuối < phần tử đầu" .-> S
```

Lần theo `nums = [6, 5, 7, 8]` (tiền tố tăng chỉ là `[6]`, `i = 0`):

```mermaid
flowchart TD
    A["Không giữ hậu tố: l ∈ {0, 1}<br/>+2, tổng 2"] --> B["j=3 (8): 6 < 8, i giữ 0<br/>+2, tổng 4"]
    B --> C["j=2 (7): 6 < 7<br/>+2, tổng 6"]
    C --> D["j=1 (5): 6 ≥ 5, i lùi về -1<br/>+1, tổng 7"]
    D --> R(["nums[0] ≥ nums[1]: dừng, đáp án 7"])
```

### Các bước giải

1. Tìm `i` là chỉ số cuối của tiền tố tăng dài nhất; nếu `i = n-1` trả về `n(n+1)/2`.
2. Khởi tạo `total = i + 2` (trường hợp xóa đến hết mảng).
3. Cho `j` chạy từ `n-1` lùi dần: lùi `i` khi `i ≥ 0` và `nums[i] ≥ nums[j]`; cộng `i + 2`; dừng khi `nums[j-1] ≥ nums[j]`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), hai con trỏ đều chỉ đi một chiều.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi "xóa một đoạn giữa", hãy nghĩ theo **tiền tố + hậu tố** còn lại.
- Kể cả với bài dễ cho phép vét cạn, luyện lời giải tuyến tính giúp bạn giải được phiên bản khó gần như miễn phí.
- Nhớ các trường hợp biên: phần còn lại rỗng vẫn được tính là tăng; cả mảng đã tăng là trường hợp riêng.

### Bài nâng cao gợi ý

- [2972. Count the Number of Incremovable Subarrays II](#p2972): cùng bài với n tới 10^5, bắt buộc O(n) hoặc O(n log n).
- [1574. Shortest Subarray to be Removed to Make Array Sorted](#p1574): cùng khung tiền tố/hậu tố, nhưng tìm đoạn xóa ngắn nhất.
- [665. Non-decreasing Array](11-tham-lam.md#p0665): được sửa tối đa một phần tử để mảng không giảm.

### Bài liên quan (cùng tag)

- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Enumeration, Two Pointers)
- [167. Two Sum II - Input Array Is Sorted](#p0167) (Array, Binary Search, Two Pointers)
- [287. Find the Duplicate Number](#p0287) (Array, Binary Search, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Two Pointers)
- [475. Heaters](#p0475) (Array, Binary Search, Two Pointers)

---

## <a id="p2972"></a>2972. Count the Number of Incremovable Subarrays II

**Độ khó:** Khó · **Tag:** Array, Two Pointers, Binary Search · [Đề bài trên LeetCode](https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-ii/) · [Lời giải 4 ngôn ngữ](../../hard/2972-count-the-number-of-incremovable-subarrays-ii/) · **[▶ Xem hoạt hình](../../hard/2972-count-the-number-of-incremovable-subarrays-ii/animation.html)**

### Bài toán hỏi gì

Giống [2970. Count the Number of Incremovable Subarrays I](#p2970) nhưng mảng lớn hơn nhiều: đếm số mảng con liên tiếp khác rỗng mà khi xóa đi thì phần còn lại (có thể rỗng) tăng nghiêm ngặt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `incremovableSubarrayCount(nums: int[]) → int`

```text
nums = [1, 2, 3, 4]
→ 10

nums = [6, 5, 7, 8]
→ 7

nums = [8, 7, 6, 6]
→ 3
```

### Giải thích ví dụ

Ở ví dụ thứ ba, `[8, 7, 6, 6]` không có hai phần tử nào tăng dần, nên phần còn lại chỉ được có tối đa một phần tử. Do đó chỉ có 3 cách: xóa `[8, 7, 6]` để lại số 6 cuối, xóa `[7, 6, 6]` để lại số 8, hoặc xóa cả mảng.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** có O(n²) cách chọn đoạn xóa, với n tới 10^5 là quá nhiều; mỗi cách còn phải kiểm tra O(n).
- **Câu hỏi then chốt:** phần còn lại gồm những gì? Đúng hai mảnh: tiền tố `nums[0..l-1]` và hậu tố `nums[r+1..]`. Điều kiện tăng tách thành ba ý độc lập: tiền tố tăng, hậu tố tăng, và chỗ nối giữa chúng tăng.
- Ý thứ nhất nghĩa là `l - 1` không vượt quá cuối tiền tố tăng dài nhất (`l ≤ i + 1`). Ý thứ hai nghĩa là `r + 1` nằm trong hậu tố tăng dài nhất. Bài toán hai chiều `(l, r)` thu về: **chọn điểm đầu hậu tố `j`**, đếm số `l` thỏa chỗ nối.
- Với `j` cố định, các `l` hợp lệ là `0..p+1`, trong đó `p` là chỉ số cuối của tiền tố có `nums[p] < nums[j]`. Vì tiền tố tăng, `p` tìm được bằng **tìm kiếm nhị phân**: O(n log n).
- **Tinh chỉnh:** duyệt `j` từ phải sang trái thì `nums[j]` giảm dần, nên `p` chỉ lùi. Thay tìm kiếm nhị phân bằng một con trỏ đi lùi: tổng chỉ O(n).
- Đáp án có thể tới khoảng 5·10^9, vượt 32 bit.

### Kiến thức cần có trước

- Tìm kiếm nhị phân trên dãy tăng.
- Hai con trỏ đơn điệu (khi một con trỏ chỉ đi một chiều theo con trỏ kia).
- Lời giải bài [2970. Count the Number of Incremovable Subarrays I](#p2970).

### Ý tưởng và sơ đồ

Từ bài toán hai biến về bài toán một biến:

```mermaid
flowchart TD
    A["Chọn đoạn xóa (l, r): O(n²) cặp"] --> B["Phần còn lại = tiền tố + hậu tố"]
    B --> C["Cố định đầu hậu tố j<br/>(hoặc không có hậu tố)"]
    C --> D["Đếm l hợp lệ: 0..p+1<br/>p = vị trí cuối có nums[p] < nums[j]"]
    D --> E{"Tìm p thế nào?"}
    E -- "Tìm kiếm nhị phân" --> F(["O(n log n)"])
    E -- "Con trỏ đi lùi theo j" --> G(["O(n)"])
```

Lần theo `nums = [1, 3, 2, 4, 6, 5, 7]`: tiền tố tăng là `[1, 3]` (`i = 1`), hậu tố tăng là `[5, 7]`.

```mermaid
flowchart LR
    S["Không hậu tố<br/>+3"] --> J6["j=6 (7)<br/>p=1, +3"]
    J6 --> J5["j=5 (5)<br/>p=1, +3"]
    J5 --> X(["6 ≥ 5: dừng<br/>tổng 9"])
```

### Các bước giải

1. Tìm `i` cuối tiền tố tăng dài nhất; nếu `i = n-1` trả về `n(n+1)/2` (64 bit).
2. `total = i + 2` cho các lần xóa đến hết mảng.
3. Với `j = n-1, n-2, ...`: lùi `i` khi `i ≥ 0` và `nums[i] ≥ nums[j]`; cộng `i + 2`; dừng khi `nums[j-1] ≥ nums[j]`.
4. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n): `i` và `j` mỗi con trỏ đi tối đa n bước.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đếm cặp `(l, r)` thường quy về "cố định một đầu, đếm đầu kia"; nếu đầu kia đơn điệu theo đầu này thì dùng hai con trỏ.
- Tìm kiếm nhị phân là bước trung gian tốt; khi thấy truy vấn đơn điệu, thay bằng con trỏ để bỏ thừa số log.
- Cẩn thận ranh giới: `l ≤ r` luôn đúng vì đoạn giữa hai phần tăng bắt buộc chứa chỗ "gãy" của mảng.

### Bài nâng cao gợi ý

- [1574. Shortest Subarray to be Removed to Make Array Sorted](#p1574): cùng khung tiền tố/hậu tố, tìm đoạn xóa ngắn nhất.
- [581. Shortest Unsorted Continuous Subarray](#p0581): tìm đoạn ngắn nhất cần sắp xếp lại để cả mảng có thứ tự.
- [2970. Count the Number of Incremovable Subarrays I](#p2970): phiên bản nhỏ để kiểm chứng bằng vét cạn.

### Bài liên quan (cùng tag)

- [167. Two Sum II - Input Array Is Sorted](#p0167) (Array, Binary Search, Two Pointers)
- [287. Find the Duplicate Number](#p0287) (Array, Binary Search, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Two Pointers)
- [475. Heaters](#p0475) (Array, Binary Search, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Two Pointers)

---

## <a id="p3132"></a>3132. Find the Integer Added to Array II

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Sorting, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-integer-added-to-array-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3132-find-the-integer-added-to-array-ii/) · **[▶ Xem hoạt hình](../../medium/3132-find-the-integer-added-to-array-ii/animation.html)**

### Bài toán hỏi gì

Từ mảng `nums1` bỏ đi đúng hai phần tử, rồi cộng cùng một số `x` vào các phần tử còn lại thì được `nums2` (so như đa tập, không quan tâm thứ tự). Tìm `x` nhỏ nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumAddedInteger(nums1: int[], nums2: int[]) → int`

```text
nums1 = [4, 20, 16, 12, 8], nums2 = [14, 18, 10]
→ -2

nums1 = [3, 5, 5, 3], nums2 = [7, 7]
→ 2

nums1 = [1, 2, 3], nums2 = [5]
→ 2
```

### Giải thích ví dụ

Bỏ 4 và 8, còn `[20, 16, 12]`. Cộng `-2` vào mỗi số được `[18, 14, 10]`, đúng là các số của `nums2`. Không thể có `x` nhỏ hơn: bỏ hai số thì số nhỏ nhất còn lại cao nhất là 12, mà nó phải thành 10.

### Giới hạn

- `3 ≤ nums1.length ≤ 200`
- `nums2.length = nums1.length - 2`
- `0 ≤ nums1[i], nums2[i] ≤ 1000`
- Dữ liệu bảo đảm có ít nhất một `x` để từ `nums1` nhận được `nums2`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp phần tử để bỏ (O(n²) cặp), mỗi cặp kiểm tra O(n log n): tổng O(n³ log n). Với n tối đa 200 vẫn chạy được, nhưng có cách đẹp hơn nhiều.
- **Quan sát 1:** sau khi sắp xếp, phần tử nhỏ nhất của `nums2` phải tương ứng với phần tử nhỏ nhất **được giữ lại** của `nums1`. Vì chỉ bỏ hai phần tử, phần tử đó chỉ có thể là `a[0]`, `a[1]` hoặc `a[2]`. Do đó chỉ có **ba ứng viên** `x = b[0] - a[k]`.
- **Quan sát 2:** với một `x` cố định, câu hỏi "có bỏ được hai phần tử để khớp không" chính là: dãy `b` (đã sắp xếp) dịch đi `x` có phải là **dãy con** của `a` đã sắp xếp không? Kiểm tra bằng hai con trỏ trong O(n), vì độ dài chênh nhau đúng 2.
- **Quan sát 3:** `a[k]` càng lớn thì `x` càng nhỏ, nên thử `k = 2, 1, 0` theo thứ tự và trả về ứng viên đầu tiên khớp.

### Kiến thức cần có trước

- Sắp xếp và tư duy "phần tử nhỏ nhất ánh xạ tới phần tử nhỏ nhất".
- Kiểm tra dãy con bằng hai con trỏ: [392. Is Subsequence](#p0392).
- Phần dễ hơn: [3131. Find the Integer Added to Array I](01-mang-va-bang-bam.md#p3131).

### Ý tưởng và sơ đồ

Ví dụ `nums1 = [4, 20, 16, 12, 8]`, `nums2 = [14, 18, 10]`. Sắp xếp: `a = [4, 8, 12, 16, 20]`, `b = [10, 14, 18]`.

```mermaid
flowchart TD
    S["Ứng viên theo thứ tự k = 2, 1, 0"] --> K2["k = 2: x = 10 - 12 = -2<br/>cần 12, 16, 20 trong a"]
    K2 --> C2{"Là dãy con?"}
    C2 -- "Có" --> R(["Trả về -2"])
    C2 -- "Không" --> K1["k = 1: x = 10 - 8 = 2"]
    K1 --> K0["k = 0: x = 10 - 4 = 6"]
```

Hai con trỏ khi kiểm tra `x = -2`:

```mermaid
flowchart LR
    A1["4: 4-2=2, không khớp b[0]=10"] --> A2["8: 6, không khớp"]
    A2 --> A3["12: 10 khớp b[0]"]
    A3 --> A4["16: 14 khớp b[1]"]
    A4 --> A5["20: 18 khớp b[2]"]
    A5 --> OK(["Khớp hết b: hợp lệ"])
```

Ở đây ta bỏ đúng hai phần tử 4 và 8.

### Các bước giải

1. Sắp xếp `a = nums1` và `b = nums2`.
2. Với `k` lần lượt là 2, 1, 0: đặt `x = b[0] - a[k]`.
3. Duyệt `a` với con trỏ `j` trên `b`; nếu `a[i] + x == b[j]` thì tăng `j`.
4. Nếu `j` đi hết `b`, trả về `x`.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp, cộng 3 lần kiểm tra O(n).
- **Bộ nhớ:** O(n) cho các bản sao đã sắp xếp.

### Sau bài này bạn nên biết

- "Bỏ đi k phần tử" thường giới hạn ứng viên cho phần tử nhỏ nhất vào `k + 1` lựa chọn đầu tiên.
- Thu hẹp không gian đáp án về vài ứng viên rồi **kiểm tra từng ứng viên** là mẫu rất mạnh.
- So khớp đa tập sau khi sắp xếp chuyển thành bài toán dãy con, giải bằng hai con trỏ.
- Thứ tự thử ứng viên giúp dừng sớm khi cần giá trị nhỏ nhất.

### Bài nâng cao gợi ý

- [392. Is Subsequence](#p0392): kỹ thuật hai con trỏ cốt lõi dùng trong bước kiểm tra.
- [2122. Recover the Original Array](01-mang-va-bang-bam.md#p2122): thử vài ứng viên cho tham số dịch chuyển, rồi kiểm tra tham lam trên mảng đã sắp xếp.
- [954. Array of Doubled Pairs](01-mang-va-bang-bam.md#p0954): ghép phần tử nhỏ nhất với "bạn" của nó trên mảng đã sắp xếp.

### Bài liên quan (cùng tag)

- [2122. Recover the Original Array](01-mang-va-bang-bam.md#p2122) (Array, Enumeration, Sorting, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Enumeration, Sorting, Two Pointers)
- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)
- [75. Sort Colors](#p0075) (Array, Sorting, Two Pointers)

---

## <a id="p3186"></a>3186. Maximum Total Damage With Spell Casting

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Two Pointers, Binary Search, Dynamic Programming, Sorting, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-total-damage-with-spell-casting/) · [Lời giải 4 ngôn ngữ](../../medium/3186-maximum-total-damage-with-spell-casting/) · **[▶ Xem hoạt hình](../../medium/3186-maximum-total-damage-with-spell-casting/animation.html)**

### Bài toán hỏi gì

Mỗi phép thuật có một mức sát thương. Nếu dùng một phép có mức `v` thì không được dùng phép nào có mức `v - 2`, `v - 1`, `v + 1`, `v + 2` (các phép cùng mức thì không cấm nhau). Chọn các phép để tổng sát thương lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumTotalDamage(power: int[]) → int`

```text
power = [1, 1, 3, 4]
→ 6

power = [7, 1, 6, 6]
→ 13

power = [5]
→ 5
```

### Giải thích ví dụ

Dùng hai phép mức 1 và phép mức 4: `1 + 1 + 4 = 6`. Mức 4 cách mức 1 là 3 nên không bị cấm. Phép mức 3 thì xung đột với cả mức 1 lẫn mức 4, nên phải bỏ.

### Giới hạn

- `1 ≤ power.length ≤ 10⁵`
- `1 ≤ power[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con, O(2^n). Không khả thi.
- **Quan sát 1:** các phép **cùng mức** không bao giờ xung đột với nhau. Vậy nếu đã chọn mức `v` thì nên lấy hết mọi bản sao, được `v · count(v)`. Bài toán chuyển từ "chọn phần tử" sang "chọn **giá trị khác nhau**".
- **Quan sát 2:** sau khi sắp xếp các giá trị khác nhau, ràng buộc chỉ cấm những giá trị đứng gần nhau (cách nhau không quá 2). Đây chính là **House Robber**: không được cướp hai nhà kề nhau, chỉ khác là "kề" ở đây nghĩa là "chênh lệch không quá 2", có thể kéo dài qua 1 hoặc 2 giá trị trước đó.
- Định nghĩa `dp[i]` = tổng lớn nhất khi chỉ xét `i` giá trị nhỏ nhất. Với giá trị thứ `i`:
  - bỏ qua: `dp[i]`;
  - lấy: `v · count(v) + dp[j]`, trong đó `j` là số giá trị **nhỏ hơn hẳn `v - 2`**.
- Vì các giá trị đã sắp xếp, `j` chỉ tăng dần khi `i` tăng, nên dùng một **con trỏ chạy chậm** thay vì tìm kiếm nhị phân.

### Kiến thức cần có trước

- Đếm tần suất bằng bảng băm.
- Quy hoạch động kiểu House Robber ([198. House Robber](10-quy-hoach-dong.md#p0198)).
- Hai con trỏ cùng chiều trên mảng đã sắp xếp.

### Ý tưởng và sơ đồ

Với `power = [7, 1, 6, 6]`: các giá trị khác nhau `1, 6, 7` với giá trị gói `1, 12, 7`.

```mermaid
flowchart LR
    S["dp[0] = 0"] --> A["v = 1, gói 1<br/>j = 0<br/>dp[1] = max(0, 0 + 1) = 1"]
    A --> B["v = 6, gói 12<br/>j = 1 (chỉ 1 nhỏ hơn 4)<br/>dp[2] = max(1, 1 + 12) = 13"]
    B --> C["v = 7, gói 7<br/>j = 1 (6 không nhỏ hơn 5)<br/>dp[3] = max(13, 1 + 7) = 13"]
    C --> R(["Kết quả 13"])
```

Quyết định tại mỗi giá trị:

```mermaid
flowchart TD
    V["Giá trị v thứ i, gói = v · count(v)"] --> M["Dời j tới giá trị đầu tiên không nhỏ hơn v - 2"]
    M --> K{"Lấy v hay bỏ?"}
    K -- "Bỏ" --> B1["dp[i]"]
    K -- "Lấy" --> B2["dp[j] + gói"]
    B1 --> MAX["dp[i+1] = max của hai nhánh"]
    B2 --> MAX
```

### Các bước giải

1. Đếm số lần xuất hiện của mỗi giá trị; sắp xếp các giá trị khác nhau.
2. `dp[0] = 0`, con trỏ `j = 0`.
3. Với mỗi `i`: tăng `j` khi `vals[j] < vals[i] - 2`; đặt `dp[i+1] = max(dp[i], dp[j] + vals[i] · count)`.
4. Trả về phần tử cuối của `dp` (dùng 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; phần quy hoạch động là O(n).
- **Bộ nhớ:** O(n) cho bảng đếm và mảng `dp`.

### Sau bài này bạn nên biết

- Khi các phần tử bằng nhau "cùng phe", hãy **gộp chúng thành một gói**: bài toán nhỏ đi và rõ hơn.
- House Robber tổng quát: "không chọn hai thứ gần nhau" + sắp xếp = quy hoạch động với bước nhảy về chỉ số hợp lệ gần nhất.
- Tìm "chỉ số hợp lệ gần nhất" có thể dùng tìm kiếm nhị phân hoặc con trỏ chạy chậm khi nó đơn điệu.
- Tổng có thể tới 10^14, cần 64 bit.

### Bài nâng cao gợi ý

- [740. Delete and Earn](10-quy-hoach-dong.md#p0740): gần như cùng bài, khoảng cấm là 1 thay vì 2.
- [198. House Robber](10-quy-hoach-dong.md#p0198): dạng gốc của quy hoạch động "không chọn hai phần tử kề nhau".
- [1235. Maximum Profit in Job Scheduling](10-quy-hoach-dong.md#p1235): cùng khung "lấy hoặc bỏ, nhảy về phần tử tương thích gần nhất", với khoảng thời gian.

### Bài liên quan (cùng tag)

- [1782. Count Pairs Of Nodes](14-do-thi-bfs-dfs.md#p1782) (Array, Binary Search, Counting, Hash Table, Sorting, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Hash Table, Sorting, Two Pointers)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Dynamic Programming, Hash Table, Sorting)
- [923. 3Sum With Multiplicity](#p0923) (Array, Counting, Hash Table, Sorting, Two Pointers)

---

## <a id="p3239"></a>3239. Minimum Number of Flips to Make Binary Grid Palindromic I

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-i/) · [Lời giải 4 ngôn ngữ](../../medium/3239-minimum-number-of-flips-to-make-binary-grid-palindromic-i/) · **[▶ Xem hoạt hình](../../medium/3239-minimum-number-of-flips-to-make-binary-grid-palindromic-i/animation.html)**

### Bài toán hỏi gì

Cho một lưới 0/1. Lật ít ô nhất sao cho **mọi hàng** đều đối xứng (đọc xuôi ngược như nhau), **hoặc** sao cho **mọi cột** đều đối xứng. Chỉ cần đạt một trong hai mục tiêu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minFlips(grid: int[][]) → int`

```text
grid = [[1, 0, 0], [0, 0, 0], [0, 0, 1]]
→ 2

grid = [[0, 1], [0, 1], [0, 0]]
→ 1

grid = [[1], [0]]
→ 0
```

### Giải thích ví dụ

Để mọi hàng đối xứng, cần sửa hàng `[1, 0, 0]` và hàng `[0, 0, 1]`, mỗi hàng lật một ô. Làm theo cột cũng phải sửa cột đầu và cột cuối, tốn 2 lần. Kết quả là 2.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m * n ≤ 2·10⁵`
- `0 ≤ grid[i][j] ≤ 1`

### Cách nghĩ

- Chữ "hoặc" là gợi ý quan trọng: hai mục tiêu **độc lập**, nên tính chi phí của từng mục tiêu rồi lấy cái nhỏ hơn.
- Với mục tiêu "mọi hàng đối xứng": ô `(i, j)` phải bằng ô `(i, n-1-j)`. Các cặp như vậy không dùng chung ô nào, nên mỗi cặp khác nhau tốn **đúng một** lần lật (lật một trong hai ô), cặp giống nhau tốn 0. Không có lựa chọn nào ảnh hưởng tới cặp khác, nên tham lam từng cặp là tối ưu.
- Mục tiêu "mọi cột đối xứng" làm tương tự với cặp `(i, j)` và `(m-1-i, j)`.
- Ô nằm chính giữa một hàng có độ dài lẻ tự đối xứng với chính nó, không tốn gì.

### Kiến thức cần có trước

- Kiểm tra chuỗi đối xứng bằng hai con trỏ ([125. Valid Palindrome](#p0125)).
- Duyệt mảng hai chiều theo hàng và theo cột.

### Ý tưởng và sơ đồ

Với lưới `[[1,0,0],[0,0,0],[0,0,1]]`:

```mermaid
flowchart LR
    G["Lưới 3 x 3"] --> R["Theo hàng:<br/>hàng 0: (1,0) khác → 1<br/>hàng 1: (0,0) → 0<br/>hàng 2: (0,1) khác → 1<br/>tổng 2"]
    G --> C["Theo cột:<br/>cột 0: (1,0) khác → 1<br/>cột 1: (0,0) → 0<br/>cột 2: (0,1) khác → 1<br/>tổng 2"]
    R --> M(["min(2, 2) = 2"])
    C --> M
```

Hai con trỏ trên một hàng:

```mermaid
flowchart TD
    S["j = 0, k = n - 1"] --> Q{"j < k?"}
    Q -- "Không" --> E(["Hết hàng"])
    Q -- "Có" --> D{"grid[i][j] khác grid[i][k]?"}
    D -- "Có" --> A["chi phí + 1"] --> N["j + 1, k - 1"]
    D -- "Không" --> N
    N --> Q
```

### Các bước giải

1. Đếm số cặp đối xứng khác nhau trên tất cả các hàng: `rowCost`.
2. Đếm số cặp đối xứng khác nhau trên tất cả các cột: `colCost`.
3. Trả về `min(rowCost, colCost)`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô được xem tối đa hai lần.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi các ràng buộc chia thành **các nhóm rời nhau**, tối ưu từng nhóm riêng là tối ưu toàn cục.
- "Mục tiêu A hoặc mục tiêu B" thường có nghĩa là tính riêng hai chi phí rồi lấy min.
- Bài tiếp theo ([3240. Minimum Number of Flips to Make Binary Grid Palindromic II](#p3240)) đòi **cả hàng lẫn cột** cùng lúc, khi đó các nhóm có 4 ô và xuất hiện thêm điều kiện về tổng.

### Bài nâng cao gợi ý

- [3240. Minimum Number of Flips to Make Binary Grid Palindromic II](#p3240): phiên bản khó hơn, các nhóm gồm 4 ô và thêm ràng buộc chia hết cho 4.
- [2697. Lexicographically Smallest Palindrome](#p2697): cũng xử lý từng cặp đối xứng độc lập, nhưng tối ưu thứ tự từ điển.
- [1328. Break a Palindrome](04-xu-ly-chuoi.md#p1328): suy luận trên cặp đối xứng theo chiều ngược lại.

### Bài liên quan (cùng tag)

- [832. Flipping an Image](#p0832) (Array, Matrix, Two Pointers)
- [1861. Rotating the Box](12-ma-tran-khoang-mo-phong.md#p1861) (Array, Matrix, Two Pointers)
- [2503. Maximum Number of Points From Grid Queries](14-do-thi-bfs-dfs.md#p2503) (Array, Matrix, Two Pointers)
- [3240. Minimum Number of Flips to Make Binary Grid Palindromic II](#p3240) (Array, Matrix, Two Pointers)
- [3643. Flip Square Submatrix Vertically](12-ma-tran-khoang-mo-phong.md#p3643) (Array, Matrix, Two Pointers)
- [11. Container With Most Water](#p0011) (Array, Two Pointers)

---

## <a id="p3240"></a>3240. Minimum Number of Flips to Make Binary Grid Palindromic II

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-flips-to-make-binary-grid-palindromic-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3240-minimum-number-of-flips-to-make-binary-grid-palindromic-ii/) · **[▶ Xem hoạt hình](../../medium/3240-minimum-number-of-flips-to-make-binary-grid-palindromic-ii/animation.html)**

### Bài toán hỏi gì

Cho một lưới 0/1. Lật ít ô nhất sao cho **mọi hàng và mọi cột** đều đối xứng, đồng thời tổng số ô bằng 1 trong cả lưới **chia hết cho 4**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minFlips(grid: int[][]) → int`

```text
grid = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
→ 3

grid = [[0, 1], [0, 1], [0, 0]]
→ 2

grid = [[1], [1]]
→ 2
```

### Giải thích ví dụ

Lật ba ô 1 trên đường chéo thành 0, cả lưới toàn 0 nên mọi hàng, mọi cột đều đối xứng và số ô 1 là 0, chia hết cho 4. Bốn góc phải giống nhau nên cần ít nhất 2 lần lật, còn ô giữa bằng 1 làm tổng lẻ nên cũng phải lật. Vì vậy ít nhất là 3.

### Giới hạn

- `m = grid.length`
- `n = grid[i].length`
- `1 ≤ m * n ≤ 2·10⁵`
- `0 ≤ grid[i][j] ≤ 1`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách lật là 2^(m·n), không thể. Cần hiểu cấu trúc của lưới "đối xứng cả hai chiều".
- **Quan sát 1, chia nhóm:** khi cả hàng và cột đối xứng, ô `(i, j)` phải bằng ba ô gương của nó: `(i, n-1-j)`, `(m-1-i, j)`, `(m-1-i, n-1-j)`. Lưới tách thành các nhóm rời nhau:
  - **nhóm 4 ô** ở bốn góc phần tư;
  - **ô trung tâm** (khi cả m và n lẻ), đứng một mình;
  - **các cặp 2 ô** trên hàng giữa (m lẻ) và cột giữa (n lẻ).
- **Quan sát 2, nhóm 4 ô không ảnh hưởng tới điều kiện chia hết:** nhóm 4 ô hoặc toàn 0 hoặc toàn 1, đóng góp 0 hoặc 4 số 1. Vậy chỉ cần chọn rẻ nhất: `min(số1, 4 - số1)`.
- **Ô trung tâm** đóng góp 0 hoặc 1. Nếu là 1 thì tổng lẻ, không thể chia hết cho 4 (mọi nhóm khác đóng góp số chẵn). Vậy ô trung tâm **bắt buộc là 0**.
- **Các cặp ở hàng/cột giữa** đóng góp 0 hoặc 2. Đây là chỗ duy nhất quyết định tổng mod 4. Gọi `diff` là số cặp đang lệch (một 0 một 1) và `ones` là số ô 1 trong các cặp đã là `11`.
  - Mỗi cặp lệch tốn đúng 1 lần lật, và ta **tự do chọn** biến nó thành `00` hay `11`. Nếu `diff > 0`, luôn chọn được sao cho tổng chia hết cho 4 mà không tốn thêm: chi phí `diff`.
  - Nếu `diff = 0` và `ones % 4 == 2`, phải phá một cặp `11` thành `00`: thêm 2 lần lật.

### Kiến thức cần có trước

- Bài nền [3239. Minimum Number of Flips to Make Binary Grid Palindromic I](#p3239): chia lưới thành các cặp đối xứng độc lập.
- Lập luận theo số dư (mod 2, mod 4).

### Ý tưởng và sơ đồ

Phân loại ô trong lưới 3 x 3 (m, n đều lẻ):

```mermaid
flowchart TD
    G["Lưới 3 x 3"] --> F["Nhóm 4 ô: bốn góc<br/>(0,0) (0,2) (2,0) (2,2)<br/>góp 0 hoặc 4 số 1"]
    G --> P["Cặp ở hàng giữa: (1,0)-(1,2)<br/>cặp ở cột giữa: (0,1)-(2,1)<br/>mỗi cặp góp 0 hoặc 2"]
    G --> C["Ô trung tâm (1,1)<br/>bắt buộc bằng 0"]
```

Ví dụ `[[1,0,0],[0,1,0],[0,0,1]]`: bốn góc có hai số 1, tốn 2 lần lật; ô trung tâm là 1, tốn 1; các cặp giữa đều là `00`. Tổng 3.

Quyết định cho các cặp ở hàng/cột giữa:

```mermaid
flowchart TD
    S["Đếm diff (cặp lệch) và ones (số 1 trong các cặp 11)"] --> Q{"diff > 0?"}
    Q -- "Có" --> A(["Cộng diff: mỗi cặp lệch chọn 00 hoặc 11<br/>để tổng chia hết cho 4"])
    Q -- "Không" --> Q2{"ones % 4 == 2?"}
    Q2 -- "Có" --> B(["Cộng 2: biến một cặp 11 thành 00"])
    Q2 -- "Không" --> C(["Cộng 0"])
```

### Các bước giải

1. Với mỗi nhóm 4 ô, đếm số 1 và cộng `min(số1, 4 - số1)`.
2. Nếu m và n đều lẻ, cộng giá trị ô trung tâm.
3. Duyệt các cặp trên hàng giữa (m lẻ) và cột giữa (n lẻ): đếm `diff` và `ones`.
4. Nếu `diff > 0` cộng `diff`; ngược lại nếu `ones % 4 == 2` cộng 2.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô thuộc đúng một nhóm.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi có ràng buộc toàn cục (tổng chia hết cho 4), hãy xem **mỗi nhóm đóng góp gì theo modulo**. Phần lớn nhóm thường "trung lập", chỉ vài nhóm quyết định số dư.
- Một lựa chọn **tự do không tốn thêm chi phí** (cặp lệch chọn 00 hay 11) là "van điều chỉnh" để sửa ràng buộc toàn cục.
- Đừng quên các trường hợp suy biến: lưới một hàng, một cột, hoặc chỉ một ô.

### Bài nâng cao gợi ý

- [3239. Minimum Number of Flips to Make Binary Grid Palindromic I](#p3239): phiên bản nhẹ, chỉ hàng hoặc chỉ cột.
- [1400. Construct K Palindrome Strings](04-xu-ly-chuoi.md#p1400): lập luận theo tính chẵn lẻ của số đếm để quyết định có xây được đối xứng hay không.
- [2697. Lexicographically Smallest Palindrome](#p2697): xử lý từng cặp đối xứng độc lập.

### Bài liên quan (cùng tag)

- [832. Flipping an Image](#p0832) (Array, Matrix, Two Pointers)
- [1861. Rotating the Box](12-ma-tran-khoang-mo-phong.md#p1861) (Array, Matrix, Two Pointers)
- [2503. Maximum Number of Points From Grid Queries](14-do-thi-bfs-dfs.md#p2503) (Array, Matrix, Two Pointers)
- [3239. Minimum Number of Flips to Make Binary Grid Palindromic I](#p3239) (Array, Matrix, Two Pointers)
- [3643. Flip Square Submatrix Vertically](12-ma-tran-khoang-mo-phong.md#p3643) (Array, Matrix, Two Pointers)
- [11. Container With Most Water](#p0011) (Array, Two Pointers)

---

## <a id="p3302"></a>3302. Find the Lexicographically Smallest Valid Sequence

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/) · [Lời giải 4 ngôn ngữ](../../medium/3302-find-the-lexicographically-smallest-valid-sequence/) · **[▶ Xem hoạt hình](../../medium/3302-find-the-lexicographically-smallest-valid-sequence/animation.html)**

### Bài toán hỏi gì

Chọn `len(word2)` chỉ số tăng dần trong `word1` sao cho các ký tự tại đó ghép lại thành `word2`, được phép sai khác ở **tối đa một** vị trí. Trả về dãy chỉ số nhỏ nhất theo thứ tự từ điển, hoặc mảng rỗng nếu không có.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `validSequence(word1: string, word2: string) → int[]`

```text
word1 = "vbcca", word2 = "abc"
→ [0, 1, 2]

word1 = "bacdc", word2 = "abc"
→ [1, 2, 4]

word1 = "aaaaaa", word2 = "aaabc"
→ []
```

### Giải thích ví dụ

Các chỉ số `[0, 1, 2]` cho chuỗi `"vbc"`, chỉ khác `"abc"` ở ký tự đầu nên được chấp nhận, và đây là dãy chỉ số nhỏ nhất có thể có. Ở ví dụ thứ hai, `[1, 2, 4]` cho `"acc"`, khác `"abc"` ở ký tự giữa.

### Giới hạn

- `1 ≤ word2.length < word1.length ≤ 3·10⁵`
- `word1` và `word2` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** duyệt mọi tổ hợp chỉ số, hoặc thử từng vị trí sai khác rồi kiểm tra dãy con, O(n · m) hay tệ hơn, không đạt với `n` tới 3·10^5.
- **Nhỏ nhất theo từ điển = tham lam từ trái:** muốn dãy chỉ số nhỏ nhất, mỗi chỉ số phải nhỏ nhất có thể, chọn lần lượt từ trái sang phải, *miễn là vẫn còn hoàn thành được phần còn lại*.
- **Hai loại lựa chọn tại vị trí `i`** khi đang cần `word2[j]`:
  - `word1[i] == word2[j]`: lấy luôn. Không tốn lượt sai khác, và lấy sớm không bao giờ làm hỏng phần sau.
  - Khác nhau: có thể lấy `i` bằng cách dùng lượt sai khác duy nhất, nhưng chỉ khi **phần còn lại `word2[j+1..]` vẫn khớp chính xác** được trong `word1[i+1..]`.
- **Câu hỏi then chốt:** làm sao kiểm tra "phần đuôi của `word2` có là dãy con của `word1[i+1..]` không" trong O(1)? Tính trước từ phải sang trái mảng `suf[i]` = độ dài đuôi dài nhất của `word2` là dãy con của `word1[i..]` (khớp tham lam từ cuối). Điều kiện dùng lượt sai khác tại `i` là `suf[i + 1] >= m - j - 1`.
- Dùng lượt sai khác ở vị trí sớm nhất có thể cho chỉ số nhỏ hơn mọi lựa chọn muộn hơn, nên tham lam là đúng.

### Kiến thức cần có trước

- Kiểm tra dãy con bằng hai con trỏ: [392. Is Subsequence](#p0392).
- Mảng hậu tố tính trước để trả lời câu hỏi "phần còn lại có làm được không".
- Thứ tự từ điển của dãy số và lý do tham lam từ trái.

### Ý tưởng và sơ đồ

Quyết định tại mỗi vị trí `i` của `word1`:

```mermaid
flowchart TD
    I["Vị trí i, cần word2[j]"] --> A{"word1[i] == word2[j]?"}
    A -- "Có" --> T["Lấy i, j += 1"]
    A -- "Không" --> B{"Chưa dùng sai khác<br/>và suf[i+1] >= m - j - 1?"}
    B -- "Có" --> U["Lấy i, dùng sai khác, j += 1"]
    B -- "Không" --> S["Bỏ qua i"]
    T --> N["i += 1"]
    U --> N
    S --> N
```

Ví dụ `word1 = "bacdc"`, `word2 = "abc"`. Khớp `"abc"` từ cuối trên `word1` cho `suf = [2, 1, 1, 1, 1, 0]`: chẳng hạn `suf[1] = 1` vì trong `"acdc"` chỉ đuôi `"c"` khớp được (không có `b`).

```mermaid
flowchart LR
    A["i = 0 'b', cần 'a'<br/>suf[1] = 1 < 2: bỏ qua"] --> B["i = 1 'a', cần 'a'<br/>khớp: lấy 1"]
    B --> C["i = 2 'c', cần 'b'<br/>suf[3] = 1 >= 1: dùng sai khác, lấy 2"]
    C --> D["i = 3 'd', cần 'c'<br/>đã dùng sai khác: bỏ qua"]
    D --> E["i = 4 'c', cần 'c'<br/>khớp: lấy 4"]
    E --> R(["Kết quả [1, 2, 4]"])
```

Tại `i = 0` không được dùng sai khác vì sau đó phải khớp chính xác `"bc"` trong `"acdc"`, điều không thể. Mảng `suf` phát hiện điều này ngay mà không cần thử.

### Các bước giải

1. Từ phải sang trái, khớp tham lam `word2` từ cuối để có `suf[i]` cho mọi `i`, với `suf[n] = 0`.
2. Từ trái sang phải với `j = 0`, `used = false`: khớp thì lấy; khác nhau mà chưa dùng sai khác và `suf[i + 1] >= m - j - 1` thì lấy và đánh dấu đã dùng.
3. Dừng khi `j == m`.
4. Trả về dãy chỉ số nếu đã đặt đủ `m` ký tự, ngược lại trả mảng rỗng.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét.
- **Bộ nhớ:** O(n) cho mảng `suf`.

### Sau bài này bạn nên biết

- Bài "nhỏ nhất theo từ điển" thường là **tham lam từ trái kèm kiểm tra khả thi** cho phần còn lại.
- Kiểm tra khả thi O(1) nhờ mảng hậu tố tính trước là mẫu rất mạnh; nó cũng xuất hiện ở các bài xoá đoạn con để giữ dãy con.
- Ưu tiên khớp chính xác trước, chỉ "tiêu" lượt sai khác khi thật sự giúp chỉ số nhỏ hơn và vẫn hoàn thành được.
- Tự lần ví dụ bằng tay để bắt lỗi chỉ số lệch một ở `suf[i + 1]`.

### Bài nâng cao gợi ý

- [2565. Subsequence With the Minimum Score](#p2565): dùng cặp mảng tiền tố và hậu tố khớp dãy con, gần nhất với kỹ thuật ở đây.
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792): kiểm tra nhiều dãy con cùng lúc.
- [392. Is Subsequence](#p0392): nền tảng hai con trỏ cho kiểm tra dãy con.

### Bài liên quan (cùng tag)

- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Dynamic Programming, Greedy, String, Two Pointers)
- [2472. Maximum Number of Non-overlapping Palindrome Substrings](10-quy-hoach-dong.md#p2472) (Dynamic Programming, Greedy, String, Two Pointers)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String, Two Pointers)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy, String)
- [392. Is Subsequence](#p0392) (Dynamic Programming, String, Two Pointers)
- [466. Count The Repetitions](#p0466) (Dynamic Programming, String, Two Pointers)

---

## <a id="p3316"></a>3316. Find Maximum Removals From Source String

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Two Pointers, String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/find-maximum-removals-from-source-string/) · [Lời giải 4 ngôn ngữ](../../medium/3316-find-maximum-removals-from-source-string/) · **[▶ Xem hoạt hình](../../medium/3316-find-maximum-removals-from-source-string/animation.html)**

### Bài toán hỏi gì

Cho chuỗi `source`, chuỗi `pattern` (là dãy con của `source`) và danh sách các vị trí được phép xóa. Mỗi thao tác xóa một ký tự ở vị trí được phép, với điều kiện sau mỗi lần xóa `pattern` vẫn là dãy con của phần còn lại. Hỏi xóa được nhiều nhất bao nhiêu ký tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxRemovals(source: string, pattern: string, targetIndices: int[]) → int`

```text
source = "abbaa", pattern = "aba", targetIndices = [0, 1, 2]
→ 1

source = "bcda", pattern = "d", targetIndices = [0, 3]
→ 2

source = "dda", pattern = "dda", targetIndices = [0, 1, 2]
→ 0
```

### Giải thích ví dụ

Xóa chỉ số 1 thì còn `"abaa"`, vẫn chứa dãy con `"aba"`. Nếu xóa thêm chỉ số 2 thì mất hết chữ `b`, còn nếu xóa chỉ số 0 thì không còn chữ `a` nào đứng trước `b`. Vậy chỉ xóa được 1 ký tự.

### Giới hạn

- `1 ≤ n = source.length ≤ 3·10³`
- `1 ≤ pattern.length ≤ n`
- `1 ≤ targetIndices.length ≤ n`
- `targetIndices` được sắp xếp tăng dần
- Dữ liệu vào được sinh sao cho `targetIndices` gồm các phần tử đôi một khác nhau trong khoảng `[0, n - 1]`
- `source` và `pattern` chỉ gồm chữ cái tiếng Anh viết thường
- Dữ liệu vào được sinh sao cho `pattern` là một dãy con của `source`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập con các vị trí xóa: 2^n, không thể. Hoặc tìm kiếm nhị phân số lần xóa như bài cũ [1898. Maximum Number of Removable Characters](08-tim-kiem-nhi-phan.md#p1898), nhưng ở đây ta được **chọn** vị trí nào để xóa chứ không phải xóa theo thứ tự cho sẵn.
- **Đảo góc nhìn:** thay vì chọn cái để xóa, hãy chọn cái để **giữ**. Ta giữ một cách nhúng `pattern` vào `source` (mỗi ký tự của mẫu ứng với một vị trí). Mọi vị trí được phép xóa mà **không** nằm trong cách nhúng đó đều xóa được hết, và thứ tự xóa không quan trọng.
- Vậy bài toán thành: tìm cách nhúng `pattern` dùng **ít vị trí-được-phép-xóa nhất**, tức để lại nhiều vị trí-được-xóa nhất.
- Đây là quy hoạch động dãy con quen thuộc: `dp[j]` = số vị trí xóa được nhiều nhất trong phần đã duyệt của `source`, khi phần đó đã khớp `j` ký tự đầu của mẫu.
- Với ký tự `source[i]` (đặt `t = 1` nếu xóa được, ngược lại 0): **không dùng** nó cho mẫu thì `dp[j] + t`; **dùng** nó làm `pattern[j-1]` (nếu trùng) thì `dp[j-1]`.

### Kiến thức cần có trước

- Kiểm tra dãy con bằng hai con trỏ ([392. Is Subsequence](#p0392)).
- Quy hoạch động trên hai chuỗi kiểu [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143), và cách nén về một mảng bằng duyệt `j` từ phải sang trái.

### Ý tưởng và sơ đồ

Chuyển trạng thái tại mỗi ký tự `source[i]`:

```mermaid
flowchart TD
    S["dp[j] trước khi xét source[i]"] --> A["Không dùng source[i]<br/>dp[j] + t (xóa nó nếu được)"]
    S --> Q{"source[i] = pattern[j-1] ?"}
    Q -- "Có" --> B["Dùng source[i] làm pattern[j-1]<br/>lấy dp[j-1] cũ"]
    A --> M(["dp[j] mới = max của các lựa chọn"])
    B --> M
```

Ví dụ `source = "bcda"`, `pattern = "d"`, được xóa vị trí 0 và 3:

```mermaid
flowchart LR
    I0["i = 0, b, t = 1<br/>dp = [1, -inf]"] --> I1["i = 1, c, t = 0<br/>dp = [1, -inf]"]
    I1 --> I2["i = 2, d, t = 0<br/>dp = [1, 1]"]
    I2 --> I3["i = 3, a, t = 1<br/>dp = [2, 2]"]
    I3 --> R(["dp[1] = 2: xóa cả b và a"])
```

### Các bước giải

1. Đánh dấu các vị trí được phép xóa.
2. `dp[0] = 0`, `dp[j] = -vô cùng` với `j > 0`.
3. Với mỗi `i`, duyệt `j = m .. 1`: `skip = dp[j] + t`; nếu `source[i] == pattern[j-1]` thì `dp[j] = max(skip, dp[j-1])`, ngược lại `dp[j] = skip`. Sau đó `dp[0] += t`.
4. Trả về `dp[m]`.

### Độ phức tạp

- **Thời gian:** O(n · m).
- **Bộ nhớ:** O(n + m).

### Sau bài này bạn nên biết

- "Xóa nhiều nhất mà vẫn giữ tính chất" thường tương đương "giữ ít nhất để thỏa tính chất": hãy chọn góc dễ mô hình hơn.
- Ràng buộc "sau mỗi lần xóa" là đánh lạc hướng: nếu trạng thái cuối hợp lệ thì mọi trạng thái trung gian cũng hợp lệ vì chúng chứa nhiều ký tự hơn.
- Nén DP hai chiều về một chiều: duyệt `j` ngược để `dp[j-1]` vẫn là giá trị của hàng trước.
- Khởi tạo `-vô cùng` cho trạng thái không đạt được, tránh cộng nhầm.

### Bài nâng cao gợi ý

- [1898. Maximum Number of Removable Characters](08-tim-kiem-nhi-phan.md#p1898): xóa theo thứ tự cho trước, giải bằng tìm kiếm nhị phân và kiểm tra dãy con.
- [115. Distinct Subsequences](10-quy-hoach-dong.md#p0115): đếm số cách nhúng một chuỗi làm dãy con của chuỗi khác, cùng khung DP.
- [1143. Longest Common Subsequence](10-quy-hoach-dong.md#p1143): DP dãy con kinh điển trên hai chuỗi.

### Bài liên quan (cùng tag)

- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Array, Dynamic Programming, Hash Table, String, Two Pointers)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Dynamic Programming, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Dynamic Programming, Hash Table, String)
- [522. Longest Uncommon Subsequence II](#p0522) (Array, Hash Table, String, Two Pointers)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Dynamic Programming, Hash Table, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Hash Table, String)

---

## <a id="p3403"></a>3403. Find the Lexicographically Largest String From the Box I

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/) · [Lời giải 4 ngôn ngữ](../../medium/3403-find-the-lexicographically-largest-string-from-the-box-i/) · **[▶ Xem hoạt hình](../../medium/3403-find-the-lexicographically-largest-string-from-the-box-i/animation.html)**

### Bài toán hỏi gì

Một từ được cắt thành đúng `numFriends` mảnh khác rỗng theo mọi cách có thể, và mọi mảnh của mọi cách cắt được bỏ chung vào một hộp. Hãy trả về mảnh lớn nhất theo thứ tự từ điển trong hộp.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `answerString(word: string, numFriends: int) → string`

```text
word = "dbca", numFriends = 2
→ "dbc"

word = "gggg", numFriends = 4
→ "g"

word = "abc", numFriends = 1
→ "abc"
```

### Giải thích ví dụ

Có ba cách cắt `"dbca"` thành 2 mảnh: `"d"` và `"bca"`, `"db"` và `"ca"`, `"dbc"` và `"a"`. Trong hộp, các mảnh bắt đầu bằng `d` là `"d"`, `"db"`, `"dbc"`, và `"dbc"` lớn nhất vì hai mảnh kia là tiền tố của nó.

### Giới hạn

- `1 ≤ word.length ≤ 5·10³`
- `word` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ numFriends ≤ word.length`

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi cách cắt. Số cách cắt là tổ hợp `C(n-1, numFriends-1)`, quá lớn.
- **Đổi góc nhìn:** thay vì hỏi "cách cắt nào", hãy hỏi "**chuỗi con nào có thể là một mảnh?**". Một chuỗi con `word[i..j]` là mảnh được nếu phần còn lại đủ chỗ cho `numFriends - 1` người kia, mỗi người ít nhất 1 ký tự. Điều đó tương đương: độ dài mảnh không quá `n - numFriends + 1`. Mọi chuỗi con đủ ngắn đều cắt được.
- **Quan sát về thứ tự từ điển:** với cùng điểm bắt đầu `i`, kéo dài chuỗi không bao giờ làm nó nhỏ đi (một chuỗi luôn nhỏ hơn phần mở rộng của chính nó). Vậy ứng viên tốt nhất từ `i` là chuỗi **dài nhất được phép**.
- Chỉ còn `n` ứng viên, so sánh lấy lớn nhất.
- **Trường hợp đặc biệt:** `numFriends = 1` thì chỉ có đúng một mảnh là cả từ.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển, đặc biệt quy tắc "tiền tố nhỏ hơn chuỗi dài hơn".
- Đếm ràng buộc độ dài khi chia chuỗi thành các phần khác rỗng.

### Ý tưởng và sơ đồ

Với `word = "dbca"`, `numFriends = 2`: độ dài tối đa là `4 - 2 + 1 = 3`.

```mermaid
flowchart LR
    S["Độ dài tối đa 3"] --> A["i = 0: 'dbc'"]
    S --> B["i = 1: 'bca'"]
    S --> C["i = 2: 'ca'"]
    S --> D["i = 3: 'a'"]
    A --> M{"Lớn nhất?"}
    B --> M
    C --> M
    D --> M
    M --> R(["'dbc'"])
```

Lập luận vì sao chỉ cần chuỗi dài nhất từ mỗi điểm bắt đầu:

```mermaid
flowchart TD
    I["Cố định điểm bắt đầu i"] --> P["Các ứng viên: word[i..i], word[i..i+1], ..."]
    P --> Q["Mỗi chuỗi là tiền tố của chuỗi dài hơn"]
    Q --> K["Tiền tố luôn nhỏ hơn theo từ điển"]
    K --> R(["Chọn chuỗi dài nhất được phép"])
```

### Các bước giải

1. Nếu `numFriends == 1`, trả về `word`.
2. `longest = n - numFriends + 1`.
3. Với mỗi `i`, lấy `word[i : i + longest]` (gần cuối thì ngắn hơn), giữ chuỗi lớn nhất.

### Độ phức tạp

- **Thời gian:** O(n · (n - numFriends)): n ứng viên, mỗi lần tạo và so sánh tốn tuyến tính theo độ dài; ổn với n ≤ 5000.
- **Bộ nhớ:** O(n) cho ứng viên hiện tại.

### Sau bài này bạn nên biết

- Mẫu "**tập hợp mọi mảnh của mọi cách cắt**": thường quy về điều kiện đơn giản về độ dài của một chuỗi con.
- Trong so sánh từ điển, cố định điểm đầu thì **dài hơn là tốt hơn**; điểm đầu mới là thứ cần thử.
- Có lời giải O(n): tìm hậu tố lớn nhất theo từ điển (kỹ thuật của bài 1163) rồi cắt ngắn còn `longest` ký tự.
- Đừng quên trường hợp `numFriends = 1`: khi đó mảnh bắt buộc là cả từ, không phải hậu tố lớn nhất.

### Bài nâng cao gợi ý

- [1163. Last Substring in Lexicographical Order](04-xu-ly-chuoi.md#p1163): tìm hậu tố lớn nhất trong O(n) bằng hai con trỏ, chìa khóa để tối ưu bài này.
- [3406. Find the Lexicographically Largest String From the Box II](https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-ii/): phiên bản n lớn, bắt buộc dùng ý tưởng hậu tố lớn nhất.
- [1415. The k-th Lexicographical String of All Happy Strings of Length n](04-xu-ly-chuoi.md#p1415): luyện thêm tư duy về thứ tự từ điển.

### Bài liên quan (cùng tag)

- [2014. Longest Subsequence Repeated k Times](04-xu-ly-chuoi.md#p2014) (Enumeration, String, Two Pointers)
- [3503. Longest Palindrome After Substring Concatenation I](04-xu-ly-chuoi.md#p3503) (Enumeration, String, Two Pointers)
- [3734. Lexicographically Smallest Palindromic Permutation Greater Than Target](04-xu-ly-chuoi.md#p3734) (Enumeration, String, Two Pointers)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)

---

## <a id="p3455"></a>3455. Shortest Matching Substring

**Độ khó:** Khó · **Tag:** Two Pointers, String, Binary Search, String Matching · [Đề bài trên LeetCode](https://leetcode.com/problems/shortest-matching-substring/) · [Lời giải 4 ngôn ngữ](../../hard/3455-shortest-matching-substring/) · **[▶ Xem hoạt hình](../../hard/3455-shortest-matching-substring/animation.html)**

### Bài toán hỏi gì

Mẫu `p` có đúng hai dấu `*`, mỗi dấu khớp với một dãy ký tự bất kỳ (kể cả rỗng). Tìm độ dài chuỗi con ngắn nhất của `s` khớp với toàn bộ mẫu, hoặc `-1` nếu không có. Chuỗi con rỗng cũng được tính.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `shortestMatchingSubstring(s: string, p: string) → int`

```text
s = "abaacbaecebce", p = "ba*c*ce"
→ 8

s = "baccbaadbc", p = "cc*baa*adb"
→ -1

s = "a", p = "**"
→ 0
```

### Giải thích ví dụ

Chuỗi con `"baecebce"` khớp mẫu theo cách `ba` + `e` + `c` + `eb` + `ce`, trong đó hai dấu `*` nhận `"e"` và `"eb"`, độ dài 8. Nếu bắt đầu từ chữ `ba` xuất hiện sớm hơn thì được `"baacbaece"` dài 9, không tốt bằng.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `2 ≤ p.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `p` chỉ gồm chữ cái tiếng Anh viết thường và đúng hai dấu `'*'`

### Cách nghĩ

- **Ngây thơ:** thử mọi chuỗi con và kiểm tra khớp, O(n²) chuỗi con, mỗi lần kiểm tra lại tốn thêm. Không khả thi với n = 10⁵.
- **Tách mẫu:** hai dấu sao chia `p` thành ba mảnh cố định `a * b * c`. Một chuỗi con khớp nghĩa là: có một lần xuất hiện của `a`, sau đó (không chồng lên) một lần xuất hiện của `b`, sau đó một lần xuất hiện của `c`. Độ dài = vị trí kết thúc của `c` trừ vị trí bắt đầu của `a`.
- **Câu hỏi then chốt:** nếu cố định lần xuất hiện của mảnh **giữa** `b` tại vị trí `j`, nên chọn `a` và `c` nào? Chọn `a` **muộn nhất** kết thúc trước hoặc tại `j`, và `c` **sớm nhất** bắt đầu từ `j + |b|` trở đi. Cả hai lựa chọn độc lập và đều tham lam được.
- **Vì sao hai con trỏ:** khi `j` tăng, ranh giới cho `a` và cho `c` đều chỉ dịch sang phải. Vậy duyệt danh sách vị trí của `b` theo thứ tự, hai con trỏ trên danh sách vị trí của `a` và `c` chỉ tiến, tổng O(n).
- **Tìm mọi lần xuất hiện:** dùng KMP (hàm tiền tố trên `mảnh + '#' + s`). Mảnh rỗng xuất hiện ở mọi vị trí `0..n`, giúp xử lý gọn các trường hợp như `"**"`.

### Kiến thức cần có trước

- Thuật toán KMP / hàm tiền tố: [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028).
- Kỹ thuật hai con trỏ trên hai danh sách đã sắp xếp.
- Cách hiểu dấu `*` trong khớp mẫu: [44. Wildcard Matching](10-quy-hoach-dong.md#p0044).

### Ý tưởng và sơ đồ

Ví dụ `s = "abaacbaecebce"`, `p = "ba*c*ce"`: `a = "ba"`, `b = "c"`, `c = "ce"`.

```mermaid
flowchart LR
    A["Vị trí của 'ba': 1, 5"] --> J["Xét 'c' tại j = 4<br/>'ba' muộn nhất kết thúc trước 4: vị trí 1<br/>'ce' sớm nhất từ 5: vị trí 8"]
    J --> L1["Độ dài = 8 + 2 - 1 = 9"]
    A --> J2["Xét 'c' tại j = 8<br/>'ba' muộn nhất: vị trí 5<br/>'ce' sớm nhất từ 9: vị trí 11"]
    J2 --> L2["Độ dài = 11 + 2 - 5 = 8"]
    L1 --> R(["Lấy min: 8"])
    L2 --> R
```

Với mỗi vị trí `j` của mảnh giữa:

```mermaid
flowchart TD
    S["Lấy j tiếp theo trong danh sách B"] --> PA["Tiến con trỏ A khi A[ia+1] + |a| <= j"]
    PA --> PC["Tiến con trỏ C khi C[ic] < j + |b|"]
    PC --> Q{"Có cả a và c hợp lệ?"}
    Q -- "Có" --> U["best = min(best, C[ic] + |c| - A[ia])"]
    Q -- "Không" --> S
    U --> S
```

### Các bước giải

1. Tách `p` theo dấu `*` thành `a`, `b`, `c`.
2. Tìm danh sách vị trí bắt đầu `A`, `B`, `C` của từng mảnh trong `s` bằng KMP (mảnh rỗng: mọi vị trí `0..n`).
3. Duyệt `j` trong `B`, cập nhật hai con trỏ như sơ đồ.
4. Nếu cả hai tồn tại, cập nhật đáp án bằng `C[ic] + |c| - A[ia]`.
5. Trả về đáp án nhỏ nhất hoặc `-1`.

### Độ phức tạp

- **Thời gian:** O(n + m): ba lượt KMP và một lượt hai con trỏ.
- **Bộ nhớ:** O(n + m) cho mảng tiền tố và danh sách vị trí.

### Sau bài này bạn nên biết

- Mẫu có **số dấu sao cố định** thì tách thành mảnh cố định; mỗi mảnh là bài tìm chuỗi con thông thường.
- Cố định phần **giữa** rồi chọn tham lam hai bên là cách biến bài ba thành phần thành một lượt quét.
- Coi chuỗi rỗng "xuất hiện ở mọi vị trí" giúp không phải viết nhánh riêng.
- Cẩn thận điều kiện không chồng lấn: `a` phải kết thúc **trước hoặc tại** `j`, `c` bắt đầu **từ** `j + |b|`.

### Bài nâng cao gợi ý

- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044): khớp mẫu với số dấu sao tùy ý, cần quy hoạch động hoặc tham lam quay lui.
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010): khớp biểu thức chính quy với `.` và `*`.
- [1392. Longest Happy Prefix](04-xu-ly-chuoi.md#p1392): luyện hàm tiền tố KMP.
- [214. Shortest Palindrome](04-xu-ly-chuoi.md#p0214): ứng dụng khéo của KMP trên chuỗi ghép.

### Bài liên quan (cùng tag)

- [3006. Find Beautiful Indices in the Given Array I](04-xu-ly-chuoi.md#p3006) (Binary Search, String, String Matching, Two Pointers)
- [3008. Find Beautiful Indices in the Given Array II](04-xu-ly-chuoi.md#p3008) (Binary Search, String, String Matching, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, String Matching, Two Pointers)
- [1023. Camelcase Matching](#p1023) (String, String Matching, Two Pointers)
- [1455. Check If a Word Occurs As a Prefix of Any Word in a Sentence](04-xu-ly-chuoi.md#p1455) (String, String Matching, Two Pointers)
- [1898. Maximum Number of Removable Characters](08-tim-kiem-nhi-phan.md#p1898) (Binary Search, String, Two Pointers)

---

## <a id="p3584"></a>3584. Maximum Product of First and Last Elements of a Subsequence

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/) · [Lời giải 4 ngôn ngữ](../../medium/3584-maximum-product-of-first-and-last-elements-of-a-subsequence/) · **[▶ Xem hoạt hình](../../medium/3584-maximum-product-of-first-and-last-elements-of-a-subsequence/animation.html)**

### Bài toán hỏi gì

Trong mọi dãy con độ dài `m` của mảng, tìm tích lớn nhất của phần tử đầu và phần tử cuối dãy con.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumProduct(nums: int[], m: int) → int`

```text
nums = [-1, -9, 2, 3, -2, -3, 1], m = 1
→ 81

nums = [1, 3, -5, 5, 6, -4], m = 3
→ 20

nums = [2, -1, 2, -6, 5, 2, -5, 7], m = 2
→ 35
```

### Giải thích ví dụ

Ở ví dụ thứ hai, dãy con `[-5, 5, -4]` dài 3, có tích phần tử đầu và cuối là `(-5) · (-4) = 20`. Cặp có tích lớn hơn là `5 · 6 = 30`, nhưng hai số này kề nhau nên không có phần tử nào chen giữa để đủ 3 phần tử.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `-10⁵ ≤ nums[i] ≤ 10⁵`
- `1 ≤ m ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** liệt kê dãy con độ dài `m` là tổ hợp khổng lồ; ngay cả thử mọi cặp đầu/cuối cũng O(n²).
- **Câu hỏi then chốt:** phần giữa của dãy con có ảnh hưởng gì không? Không — tích chỉ phụ thuộc hai đầu. Hai chỉ số `i ≤ j` làm đầu và cuối được khi và chỉ khi giữa chúng có đủ chỗ cho `m − 2` phần tử, tức `j − i ≥ m − 1`. (Khi `m = 1`, đầu và cuối là cùng một phần tử, `i = j`.)
- Bài toán thành: max `nums[i] × nums[j]` với `i ≤ j − (m − 1)`.
- **Cố định `j`**, phần tử `i` tốt nhất là gì? Vì có số âm, không chỉ là số lớn nhất: nếu `nums[j]` dương thì cần `nums[i]` lớn nhất, nếu âm thì cần `nums[i]` nhỏ nhất. Đơn giản nhất: thử cả **max và min** của tiền tố cho phép.
- Khi `j` tiến lên, tiền tố cho phép `nums[0..j−m+1]` thêm đúng một phần tử, nên max/min cập nhật O(1).

### Kiến thức cần có trước

- Max/min tiền tố duy trì khi quét.
- Xử lý tích với số âm: [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152).
- Mẫu "cặp chỉ số cách nhau ít nhất d": [2905. Find Indices With Index and Value Difference II](#p2905).

### Ý tưởng và sơ đồ

Ví dụ `nums = [1, 3, -5, 5, 6, -4]`, `m = 3` (cần `j − i ≥ 2`):

```mermaid
flowchart LR
    A["j=2 (-5): i ∈ {0}<br/>lo=hi=1 → -5"] --> B["j=3 (5): i ∈ {0,1}<br/>lo=1, hi=3 → 15"]
    B --> C["j=4 (6): i ∈ {0..2}<br/>lo=-5, hi=3 → 18"]
    C --> D["j=5 (-4): i ∈ {0..3}<br/>lo=-5, hi=5 → 20"]
    D --> R(["Đáp án 20"])
```

Ở bước cuối, `-4 × -5 = 20` mới là tốt nhất — nhờ thử cả min.

```mermaid
flowchart TD
    S["j từ m-1 tới n-1"] --> U["i = j - m + 1<br/>lo = min(lo, nums[i]), hi = max(hi, nums[i])"]
    U --> C["ứng viên = max(nums[j] × lo, nums[j] × hi)"]
    C --> B["cập nhật đáp án"]
    B --> S
```

### Các bước giải

1. Khởi tạo `lo = hi = nums[0]`.
2. Với `j` từ `m − 1` tới `n − 1`: đưa `nums[j − m + 1]` vào `lo`, `hi`.
3. Cập nhật đáp án bằng `nums[j] × lo` và `nums[j] × hi`.
4. Trả về đáp án (số nguyên 64 bit vì tích tới 10^10).

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Dãy con" nhiều khi chỉ phụ thuộc vài phần tử; hãy hỏi phần nào thật sự ảnh hưởng đáp án.
- Ràng buộc khoảng cách `j − i ≥ d` → cố định `j`, duy trì thống kê của tiền tố `nums[0..j−d]`.
- Với tích, luôn giữ **cả max và min** vì số âm nhân số âm thành dương.
- Tràn số: tích hai số 10^5 cần 64 bit trong C#.

### Bài nâng cao gợi ý

- [2905. Find Indices With Index and Value Difference II](#p2905): cùng mẫu khoảng cách tối thiểu, giữ max/min tiền tố.
- [2016. Maximum Difference Between Increasing Elements](11-tham-lam.md#p2016): cặp `i < j` tối ưu bằng min tiền tố.
- [152. Maximum Product Subarray](10-quy-hoach-dong.md#p0152): giữ cả max và min vì dấu âm.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p3633"></a>3633. Earliest Finish Time for Land and Water Rides I

**Độ khó:** Dễ · **Tag:** Array, Two Pointers, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/earliest-finish-time-for-land-and-water-rides-i/) · [Lời giải 4 ngôn ngữ](../../easy/3633-earliest-finish-time-for-land-and-water-rides-i/) · **[▶ Xem hoạt hình](../../easy/3633-earliest-finish-time-for-land-and-water-rides-i/animation.html)**

### Bài toán hỏi gì

Có các trò chơi trên cạn và dưới nước; mỗi trò mở cửa từ một thời điểm và kéo dài một khoảng thời gian. Phải chơi đúng một trò mỗi loại, theo thứ tự nào cũng được; mỗi trò bắt đầu khi nó đã mở và trò trước đã xong. Trả về thời điểm sớm nhất có thể hoàn thành cả hai.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `earliestFinishTime(landStartTime: int[], landDuration: int[], waterStartTime: int[], waterDuration: int[]) → int`

```text
landStartTime = [2, 8]
landDuration = [4, 1]
waterStartTime = [6]
waterDuration = [3]
→ 9

landStartTime = [5]
landDuration = [3]
waterStartTime = [1]
waterDuration = [10]
→ 14

landStartTime = [1]
landDuration = [1]
waterStartTime = [1]
waterDuration = [1]
→ 3
```

### Giải thích ví dụ

Chơi trò trên cạn thứ nhất từ lúc `2`, xong lúc `2 + 4 = 6`. Trò dưới nước mở cửa đúng lúc `6`, kéo dài 3, nên xong lúc `9`. Trò dưới nước không thể xong trước lúc 9, nên không có cách nào sớm hơn.

### Giới hạn

- `1 ≤ n, m ≤ 100`
- `landStartTime.length = landDuration.length = n`
- `waterStartTime.length = waterDuration.length = m`
- `1 ≤ landStartTime[i], landDuration[i], waterStartTime[j], waterDuration[j] ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** Với dữ liệu nhỏ, thử mọi cặp (trò chơi cạn, trò chơi nước) theo hai thứ tự là đủ, O(n·m). Nhưng có một cách gọn hơn và cũng là cách cần cho phiên bản lớn.
- **Cố định thứ tự**, chẳng hạn cạn trước. Nếu trò cạn kết thúc ở `landEnd`, trò nước `j` kết thúc ở `max(landEnd, waterStart[j]) + waterDuration[j]`.
- **Quan sát then chốt:** biểu thức trên **không giảm** theo `landEnd`. Vậy dù chọn trò nước nào, kết thúc trò cạn càng sớm càng tốt. Trò cạn tối ưu chỉ là trò có `start + duration` nhỏ nhất, **không phụ thuộc** vào trò nước.
- Hai lựa chọn tách rời: tìm `landEnd` nhỏ nhất (một lượt), rồi quét các trò nước (một lượt). Làm tương tự với thứ tự nước trước, lấy kết quả nhỏ hơn.

### Kiến thức cần có trước

- Tham lam dựa trên tính đơn điệu của hàm mục tiêu.
- Duyệt mảng tìm giá trị nhỏ nhất.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Hai thứ tự: cạn → nước, nước → cạn"] --> A["Thứ tự cạn trước:<br/>landEnd = min(start + duration)"]
    A --> B["Với mỗi trò nước j:<br/>max(landEnd, start_j) + duration_j"]
    B --> C["Lấy nhỏ nhất"]
    S --> D["Thứ tự nước trước: làm đối xứng"]
    C --> R(["Đáp án = min của hai thứ tự"])
    D --> R
```

Ví dụ: cạn có một trò mở lúc 5, dài 3; nước có một trò mở lúc 1, dài 10.

```mermaid
flowchart LR
    L1["Cạn trước: xong lúc 8"] --> W1["Nước bắt đầu 8, xong 18"]
    W2["Nước trước: xong lúc 11"] --> L2["Cạn bắt đầu 11, xong 14"]
    W1 --> R(["min(18, 14) = 14"])
    L2 --> R
```

Thứ tự ngược lại thắng vì trò nước mở sớm, còn trò cạn phải chờ tới 5 mới mở.

### Các bước giải

1. Tính `landEnd = min(landStart[i] + landDuration[i])`.
2. `best1 = min(max(landEnd, waterStart[j]) + waterDuration[j])` trên mọi `j`.
3. Làm đối xứng: `waterEnd` nhỏ nhất, rồi `best2` trên các trò cạn.
4. Trả về `min(best1, best2)`.

### Độ phức tạp

- **Thời gian:** O(n + m).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi chi phí bước sau **đơn điệu** theo kết quả bước trước, có thể tối ưu bước trước một cách độc lập: tách bài hai chiều thành hai lượt một chiều.
- Đừng quên xét **cả hai thứ tự** khi đề cho phép tự chọn.
- Thời điểm bắt đầu thực tế là `max(lúc mở, lúc rảnh)`, mẫu thường gặp trong bài lập lịch.

### Bài nâng cao gợi ý

- [3635. Earliest Finish Time for Land and Water Rides II](#p3635): cùng bài với dữ liệu lớn, nơi cách O(n·m) không còn chạy kịp.
- [2054. Two Best Non-Overlapping Events](17-sap-xep-heap-chia-de-tri.md#p2054): chọn hai sự kiện không chồng nhau, dùng giá trị tốt nhất của phần trước.
- [1235. Maximum Profit in Job Scheduling](10-quy-hoach-dong.md#p1235): lập lịch nhiều việc với quy hoạch động và tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2071. Maximum Number of Tasks You Can Assign](08-tim-kiem-nhi-phan.md#p2071) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2576. Find the Maximum Number of Marked Indices](11-tham-lam.md#p2576) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Binary Search, Greedy, Sorting, Two Pointers)

---

## <a id="p3635"></a>3635. Earliest Finish Time for Land and Water Rides II

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/earliest-finish-time-for-land-and-water-rides-ii/) · [Lời giải 4 ngôn ngữ](../../medium/3635-earliest-finish-time-for-land-and-water-rides-ii/) · **[▶ Xem hoạt hình](../../medium/3635-earliest-finish-time-for-land-and-water-rides-ii/animation.html)**

### Bài toán hỏi gì

Có các trò chơi trên cạn và dưới nước; mỗi trò mở cửa từ một thời điểm và kéo dài một khoảng thời gian. Phải chơi đúng một trò mỗi loại, theo thứ tự nào cũng được; mỗi trò bắt đầu khi nó đã mở và trò trước đã xong. Trả về thời điểm sớm nhất có thể hoàn thành cả hai.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `earliestFinishTime(landStartTime: int[], landDuration: int[], waterStartTime: int[], waterDuration: int[]) → int`

```text
landStartTime = [2, 8]
landDuration = [4, 1]
waterStartTime = [6]
waterDuration = [3]
→ 9

landStartTime = [5]
landDuration = [3]
waterStartTime = [1]
waterDuration = [10]
→ 14

landStartTime = [1]
landDuration = [1]
waterStartTime = [1]
waterDuration = [1]
→ 3
```

### Giải thích ví dụ

Ở ví dụ thứ hai, chơi dưới nước trước: từ lúc `1` đến lúc `11`, rồi chơi trên cạn từ `11` đến `14`. Nếu chơi trên cạn trước thì xong lúc `8`, sau đó trò dưới nước kéo dài tới lúc `18`. Vì vậy sớm nhất là `14`.

### Giới hạn

- `1 ≤ n, m ≤ 5·10⁴`
- `landStartTime.length = landDuration.length = n`
- `waterStartTime.length = waterDuration.length = m`
- `1 ≤ landStartTime[i], landDuration[i], waterStartTime[j], waterDuration[j] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** Thử mọi cặp (trò chơi cạn, trò chơi nước) theo hai thứ tự tốn O(n·m), cỡ 2,5·10^9 khi mỗi loại có 5·10^4 trò. Quá chậm.
- **Cố định thứ tự**, chẳng hạn cạn trước. Nếu trò cạn kết thúc ở `landEnd`, trò nước `j` kết thúc ở `max(landEnd, waterStart[j]) + waterDuration[j]`.
- **Quan sát then chốt:** biểu thức trên **không giảm** theo `landEnd`. Vậy dù chọn trò nước nào, kết thúc trò cạn càng sớm càng tốt. Trò cạn tối ưu chỉ là trò có `start + duration` nhỏ nhất, **không phụ thuộc** vào trò nước.
- Hai lựa chọn tách rời: tìm `landEnd` nhỏ nhất (một lượt), rồi quét các trò nước (một lượt). Làm tương tự với thứ tự nước trước, lấy kết quả nhỏ hơn.

### Kiến thức cần có trước

- Tham lam dựa trên tính đơn điệu của hàm mục tiêu.
- Duyệt mảng tìm giá trị nhỏ nhất.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["Hai thứ tự: cạn → nước, nước → cạn"] --> A["Thứ tự cạn trước:<br/>landEnd = min(start + duration)"]
    A --> B["Với mỗi trò nước j:<br/>max(landEnd, start_j) + duration_j"]
    B --> C["Lấy nhỏ nhất"]
    S --> D["Thứ tự nước trước: làm đối xứng"]
    C --> R(["Đáp án = min của hai thứ tự"])
    D --> R
```

Ví dụ: cạn có một trò mở lúc 5, dài 3; nước có một trò mở lúc 1, dài 10.

```mermaid
flowchart LR
    L1["Cạn trước: xong lúc 8"] --> W1["Nước bắt đầu 8, xong 18"]
    W2["Nước trước: xong lúc 11"] --> L2["Cạn bắt đầu 11, xong 14"]
    W1 --> R(["min(18, 14) = 14"])
    L2 --> R
```

Thứ tự ngược lại thắng vì trò nước mở sớm, còn trò cạn phải chờ tới 5 mới mở.

### Các bước giải

1. Tính `landEnd = min(landStart[i] + landDuration[i])`.
2. `best1 = min(max(landEnd, waterStart[j]) + waterDuration[j])` trên mọi `j`.
3. Làm đối xứng: `waterEnd` nhỏ nhất, rồi `best2` trên các trò cạn.
4. Trả về `min(best1, best2)`.

### Độ phức tạp

- **Thời gian:** O(n + m).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi chi phí bước sau **đơn điệu** theo kết quả bước trước, có thể tối ưu bước trước một cách độc lập: tách bài hai chiều thành hai lượt một chiều.
- Đừng quên xét **cả hai thứ tự** khi đề cho phép tự chọn.
- Thời điểm bắt đầu thực tế là `max(lúc mở, lúc rảnh)`, mẫu thường gặp trong bài lập lịch.

### Bài nâng cao gợi ý

- [3633. Earliest Finish Time for Land and Water Rides I](#p3633): cùng bài với dữ liệu nhỏ, có thể thử mọi cặp.
- [2054. Two Best Non-Overlapping Events](17-sap-xep-heap-chia-de-tri.md#p2054): chọn hai sự kiện không chồng nhau, dùng giá trị tốt nhất của phần trước.
- [1235. Maximum Profit in Job Scheduling](10-quy-hoach-dong.md#p1235): lập lịch nhiều việc với quy hoạch động và tìm kiếm nhị phân.

### Bài liên quan (cùng tag)

- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2071. Maximum Number of Tasks You Can Assign](08-tim-kiem-nhi-phan.md#p2071) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [2576. Find the Maximum Number of Marked Indices](11-tham-lam.md#p2576) (Array, Binary Search, Greedy, Sorting, Two Pointers)
- [3534. Path Existence Queries in a Graph II](08-tim-kiem-nhi-phan.md#p3534) (Array, Binary Search, Greedy, Sorting, Two Pointers)

---

## <a id="p3645"></a>3645. Maximum Total from Optimal Activation Order

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-total-from-optimal-activation-order/) · [Lời giải 4 ngôn ngữ](../../medium/3645-maximum-total-from-optimal-activation-order/) · **[▶ Xem hoạt hình](../../medium/3645-maximum-total-from-optimal-activation-order/animation.html)**

### Bài toán hỏi gì

Mỗi phần tử có một giá trị và một giới hạn. Chỉ bật được một phần tử khi số phần tử đang bật **ít hơn** giới hạn của nó; bật xong thì được cộng giá trị. Mỗi khi số phần tử đang bật đạt `x`, mọi phần tử có giới hạn không vượt quá `x` bị loại vĩnh viễn (kể cả đang bật). Tìm tổng giá trị lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxTotal(value: int[], limit: int[]) → int`

```text
value = [3, 5, 8], limit = [2, 1, 3]
→ 16

value = [4, 2, 6], limit = [1, 1, 1]
→ 6

value = [4, 1, 5, 2], limit = [3, 3, 2, 3]
→ 12
```

### Giải thích ví dụ

Bật phần tử giá trị `5` (giới hạn 1): số đang bật đạt 1 nên chính nó bị loại, số đang bật trở về 0. Sau đó bật phần tử giá trị `3` (giới hạn 2), rồi phần tử giá trị `8` (giới hạn 3). Cả ba đều được cộng: `5 + 3 + 8 = 16`.

### Giới hạn

- `1 ≤ n = value.length = limit.length ≤ 10⁵`
- `1 ≤ value[i] ≤ 10⁵`
- `1 ≤ limit[i] ≤ n`

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự bật, O(n!). Vô vọng.
- **Nhìn theo từng mức giới hạn:** xét các phần tử có cùng giới hạn `L`. Muốn bật một phần tử như vậy, số đang bật phải dưới `L`. Ngay khi số đang bật chạm `L`, **cả nhóm** giới hạn `L` bị loại. Vậy từ một nhóm, ta thu được **nhiều nhất `L` phần tử**.
- **Các nhóm có cản nhau không?** Xử lý nhóm theo giới hạn tăng dần. Những phần tử còn bật từ nhóm nhỏ hơn sẽ tự bị loại ngay khi số đang bật chạm giới hạn của chúng, nên chúng không bao giờ chiếm chỗ lâu của nhóm có giới hạn lớn hơn. Mỗi nhóm `L` thực sự lấy được đủ `L` phần tử (nếu có đủ).
- **Kết luận:** với mỗi giới hạn `L`, cộng `L` giá trị lớn nhất có giới hạn đó. Bài toán tưởng là sắp lịch phức tạp hóa ra là gom nhóm và chọn top.

### Kiến thức cần có trước

- Gom nhóm bằng bảng băm, sắp xếp.
- Tư duy tham lam: tìm cận trên cho từng phần rồi chỉ ra cách đạt đồng thời mọi cận.

### Ý tưởng và sơ đồ

Ví dụ `value = [4, 1, 5, 2]`, `limit = [3, 3, 2, 3]`:

```mermaid
flowchart LR
    G2["Giới hạn 2: [5]<br/>lấy tối đa 2: 5"] --> S["Tổng = 5 + 7 = 12"]
    G3["Giới hạn 3: [4, 2, 1]<br/>lấy tối đa 3: 7"] --> S
```

Vì sao mỗi nhóm lấy được tới `L` phần tử khi xử lý theo giới hạn tăng dần:

```mermaid
flowchart TD
    A["Xử lý nhóm L nhỏ trước"] --> B["Bật lần lượt các phần tử của nhóm"]
    B --> C{"Số đang bật chạm L?"}
    C -- "Có" --> D["Cả nhóm L bị loại<br/>số đang bật giảm"]
    C -- "Chưa, hết phần tử" --> E["Phần tử còn bật sẽ bị loại<br/>khi số đang bật chạm L"]
    D --> F["Sang nhóm giới hạn lớn hơn"]
    E --> F
```

### Các bước giải

1. Gom giá trị theo giới hạn.
2. Với mỗi nhóm giới hạn `L`: sắp giảm dần và cộng tối đa `L` giá trị đầu.
3. Trả về tổng (dùng số 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp trong các nhóm.
- **Bộ nhớ:** O(n) cho các nhóm.

### Sau bài này bạn nên biết

- Khi luật chơi có "ngưỡng kích hoạt", hãy xem các phần tử cùng ngưỡng như **một nhóm** và tìm giới hạn của nhóm.
- Mẫu "cận trên từng nhóm + chỉ ra thứ tự đạt mọi cận cùng lúc" là cách chứng minh tham lam gọn gàng.
- Có thể dùng heap thay cho sắp xếp toàn bộ nhóm, nhưng sắp xếp là đủ.
- Tổng có thể lớn: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [502. IPO](11-tham-lam.md#p0502): chọn dự án theo điều kiện vốn, tham lam với heap.
- [630. Course Schedule III](11-tham-lam.md#p0630): chọn tối đa việc dưới ràng buộc hạn chót, tham lam theo thứ tự hạn.
- [1383. Maximum Performance of a Team](11-tham-lam.md#p1383): sắp theo một tiêu chí, giữ top bằng heap theo tiêu chí khác.

### Bài liên quan (cùng tag)

- [2406. Divide Intervals Into Minimum Number of Groups](17-sap-xep-heap-chia-de-tri.md#p2406) (Array, Greedy, Heap (Priority Queue), Sorting, Two Pointers)
- [3362. Zero Array Transformation III](11-tham-lam.md#p3362) (Array, Greedy, Heap (Priority Queue), Sorting, Two Pointers)
- [455. Assign Cookies](#p0455) (Array, Greedy, Sorting, Two Pointers)
- [502. IPO](11-tham-lam.md#p0502) (Array, Greedy, Heap (Priority Queue), Sorting)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p3649"></a>3649. Number of Perfect Pairs

**Độ khó:** Trung bình · **Tag:** Array, Math, Two Pointers, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-perfect-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/3649-number-of-perfect-pairs/) · **[▶ Xem hoạt hình](../../medium/3649-number-of-perfect-pairs/animation.html)**

### Bài toán hỏi gì

Đếm số cặp vị trí mà hai giá trị `a`, `b` thỏa hai điều kiện so sánh giữa `|a − b|`, `|a + b|` với `|a|`, `|b|` (giá trị nhỏ của cặp đầu không vượt giá trị nhỏ của cặp sau, và giá trị lớn của cặp đầu không nhỏ hơn giá trị lớn của cặp sau).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `perfectPairs(nums: int[]) → int`

```text
nums = [0, 1, 2, 3]
→ 2

nums = [-3, 2, -1, 4]
→ 4

nums = [1, 10, 100, 1000]
→ 0
```

### Giải thích ví dụ

Cặp `(1, 2)` có `|a - b| = 1` và `|a + b| = 3`: `1 ≤ 1` và `3 ≥ 2` nên thỏa. Cặp `(2, 3)` có hai giá trị `1` và `5`: `1 ≤ 2` và `5 ≥ 3` cũng thỏa. Cặp `(1, 3)` cho `2` và `4` nhưng `2 > 1` nên loại, các cặp chứa `0` cũng bị loại, còn lại `2` cặp.

### Giới hạn

- `2 ≤ nums.length ≤ 10⁵`
- `-10⁹ ≤ nums[i] ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp: O(n²), quá chậm với n tới 10⁵.
- **Rút gọn điều kiện:** đặt `x = |a|`, `y = |b|`, giả sử `x ≤ y`. Bất kể dấu, hai số `|a − b|` và `|a + b|` luôn là `y − x` và `x + y` (dấu chỉ đổi vai trò cho nhau). Vậy:
  - điều kiện về giá trị lớn: `x + y ≥ y`, **luôn đúng**;
  - điều kiện về giá trị nhỏ: `y − x ≤ x`, tức là **`y ≤ 2x`**.
- Bài toán thành: đếm cặp trị tuyệt đối mà số lớn không quá gấp đôi số nhỏ. Dấu ban đầu không còn quan trọng.
- **Sắp xếp + hai con trỏ:** sau khi sắp các trị tuyệt đối, với mỗi phần tử làm "số lớn", các "số nhỏ" hợp lệ là một **cửa sổ liên tiếp** ngay trước nó. Khi số lớn tăng, mép trái cửa sổ chỉ tiến lên, nên hai con trỏ cho O(n).

### Kiến thức cần có trước

- Trị tuyệt đối và biến đổi bất đẳng thức.
- Sắp xếp và kỹ thuật hai con trỏ đếm cặp: [881. Boats to Save People](#p0881).

### Ý tưởng và sơ đồ

Rút gọn điều kiện:

```mermaid
flowchart TD
    A["a, b bất kỳ"] --> B["x = |a| ≤ y = |b|"]
    B --> C["{|a-b|, |a+b|} = {y - x, x + y}"]
    C --> D["max: x + y ≥ y luôn đúng"]
    C --> E["min: y - x ≤ x"]
    E --> F(["Điều kiện: y ≤ 2x"])
```

Ví dụ `nums = [-3, 2, -1, 4]`: trị tuyệt đối đã sắp là `[1, 2, 3, 4]`.

```mermaid
flowchart LR
    R1["right = 1 (2)<br/>left = 0: 2 ≤ 2·1<br/>+1"] --> R2["right = 2 (3)<br/>left lên 1: 3 ≤ 2·2<br/>+1"]
    R2 --> R3["right = 3 (4)<br/>left = 1: 4 ≤ 2·2<br/>+2"]
    R3 --> T(["Tổng 4 cặp"])
```

### Các bước giải

1. Lấy trị tuyệt đối của mọi phần tử và sắp tăng dần.
2. Với mỗi `right`: tiến `left` khi `2 · a[left] < a[right]`.
3. Cộng `right − left` vào đáp án (số 64 bit).

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp; phần hai con trỏ là O(n).
- **Bộ nhớ:** O(n) cho mảng trị tuyệt đối.

### Sau bài này bạn nên biết

- Trước khi viết code, hãy **đơn giản hóa điều kiện bằng đại số**; ở đây một điều kiện biến mất hoàn toàn.
- Điều kiện kiểu "y ≤ 2x" trên mảng đã sắp cho cửa sổ liên tiếp, đếm bằng hai con trỏ.
- Số cặp tới khoảng 5·10⁹, cần kiểu 64 bit. Trong C#, lấy trị tuyệt đối dưới dạng `long` để `2 · a` không tràn.
- Số 0 chỉ ghép được với số 0 khác (vì `y ≤ 0`).

### Bài nâng cao gợi ý

- [611. Valid Triangle Number](#p0611): đếm bộ ba theo bất đẳng thức sau khi sắp xếp, hai con trỏ.
- [881. Boats to Save People](#p0881): ghép cặp trên mảng đã sắp bằng hai con trỏ.
- [2563. Count the Number of Fair Pairs](08-tim-kiem-nhi-phan.md#p2563): đếm cặp có tổng nằm trong khoảng, sắp xếp rồi tìm cửa sổ.

### Bài liên quan (cùng tag)

- [3752. Lexicographically Smallest Negated Permutation that Sums to Target](#p3752) (Array, Math, Sorting, Two Pointers)
- [3867. Sum of GCD of Formed Pairs](05-toan-va-bit.md#p3867) (Array, Math, Sorting, Two Pointers)
- [3896. Minimum Operations to Transform Array into Alternating Prime](#p3896) (Array, Math, Sorting, Two Pointers)
- [15. 3Sum](#p0015) (Array, Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Sorting, Two Pointers)
- [18. 4Sum](#p0018) (Array, Sorting, Two Pointers)

---

## <a id="p3722"></a>3722. Lexicographically Smallest String After Reverse

**Độ khó:** Trung bình · **Tag:** Two Pointers, Binary Search, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/) · [Lời giải 4 ngôn ngữ](../../medium/3722-lexicographically-smallest-string-after-reverse/) · **[▶ Xem hoạt hình](../../medium/3722-lexicographically-smallest-string-after-reverse/animation.html)**

### Bài toán hỏi gì

Được làm đúng một thao tác: chọn `k` rồi đảo ngược `k` ký tự đầu hoặc `k` ký tự cuối của chuỗi. Trả về chuỗi nhỏ nhất theo thứ tự từ điển có thể thu được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lexSmallest(s: string) → string`

```text
s = "dcab"
→ "acdb"

s = "abba"
→ "aabb"

s = "zxy"
→ "xzy"
```

### Giải thích ví dụ

Đảo 3 ký tự đầu: `"dca"` thành `"acd"`, giữ nguyên `b` ở cuối, được `"acdb"`. Đây là cách duy nhất đưa chữ `a` lên đầu chuỗi, nên không có kết quả nào nhỏ hơn.

### Giới hạn

- `1 ≤ n = s.length ≤ 1000`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Đếm số khả năng trước khi nghĩ thuật toán:** chỉ có `n` cách đảo tiền tố và `n` cách đảo hậu tố, tổng cộng `2n` chuỗi kết quả. Với `k = 1`, đảo một ký tự không đổi gì, nên chuỗi gốc cũng nằm trong tập ứng viên.
- Với `n ≤ 1000`, dựng từng ứng viên (O(n)) và so sánh (O(n)) cho tổng O(n²) ≈ 2·10^6 phép, rất nhanh. Không cần tham lam phức tạp.
- **Vì sao không tham lam ngay?** Ta có thể muốn đưa ký tự nhỏ nhất lên đầu, nhưng ký tự nhỏ nhất có thể xuất hiện nhiều lần, và phần còn lại sau khi đảo quyết định thứ tự. Phân tích các trường hợp hòa rất dễ sai; liệt kê vét cạn vừa đúng vừa đơn giản khi không gian nhỏ.
- Bài học: luôn ước lượng **kích thước không gian tìm kiếm** trước. Khi nó chỉ là O(n), vét cạn thường là lời giải tốt nhất.

### Kiến thức cần có trước

- So sánh chuỗi theo thứ tự từ điển.
- Cắt chuỗi và đảo ngược chuỗi.

### Ý tưởng và sơ đồ

Ví dụ `s = "dcab"`:

```mermaid
flowchart TD
    S["s = dcab"] --> P["Đảo tiền tố"]
    S --> Q["Đảo hậu tố"]
    P --> P2["k=2: cdab"]
    P --> P3["k=3: acdb"]
    P --> P4["k=4: bacd"]
    Q --> Q2["k=2: dcba"]
    Q --> Q3["k=3: dbac"]
    Q --> Q4["k=4: bacd"]
    P3 --> R(["Nhỏ nhất: acdb"])
```

Vòng lặp chỉ cần giữ ứng viên tốt nhất:

```mermaid
flowchart LR
    A["best = s"] --> B["k = 1..n"]
    B --> C["dựng 2 ứng viên"]
    C --> D{"ứng viên < best?"}
    D -- "có" --> E["best = ứng viên"]
    D -- "không" --> B
    E --> B
```

### Các bước giải

1. Gán `best = s`.
2. Với mỗi `k` từ 1 đến `n`: dựng `đảo(s[0..k)) + s[k..]` và `s[0..n−k) + đảo(s[n−k..])`.
3. Nếu ứng viên nhỏ hơn `best` thì cập nhật.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n²): `2n` ứng viên, mỗi ứng viên dựng và so sánh trong O(n).
- **Bộ nhớ:** O(n) cho ứng viên đang xét.

### Sau bài này bạn nên biết

- Đếm số kết quả khả dĩ trước khi tối ưu; nếu chỉ có O(n) kết quả thì vét cạn thường đủ.
- Trong C#, so sánh chuỗi theo mã ký tự bằng `string.CompareOrdinal`, tránh phép so sánh theo văn hóa.
- Nếu ràng buộc lớn hơn nhiều, có thể so sánh hai ứng viên nhanh bằng băm chuỗi và tìm kiếm nhị phân trên tiền tố chung dài nhất.

### Bài nâng cao gợi ý

- [2000. Reverse Prefix of Word](01-mang-va-bang-bam.md#p2000): thao tác đảo tiền tố ở dạng cơ bản nhất.
- [899. Orderly Queue](04-xu-ly-chuoi.md#p0899): chuỗi nhỏ nhất theo từ điển sau các thao tác xoay, cần nhìn ra cấu trúc của tập kết quả.
- [1163. Last Substring in Lexicographical Order](04-xu-ly-chuoi.md#p1163): so sánh chuỗi con theo từ điển hiệu quả, nền tảng nếu muốn vượt O(n²).

### Bài liên quan (cùng tag)

- [2234. Maximum Total Beauty of the Gardens](11-tham-lam.md#p2234) (Binary Search, Enumeration, Two Pointers)
- [2970. Count the Number of Incremovable Subarrays I](#p2970) (Binary Search, Enumeration, Two Pointers)
- [167. Two Sum II - Input Array Is Sorted](#p0167) (Binary Search, Two Pointers)
- [287. Find the Duplicate Number](#p0287) (Binary Search, Two Pointers)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Binary Search, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Binary Search, Two Pointers)

---

## <a id="p3752"></a>3752. Lexicographically Smallest Negated Permutation that Sums to Target

**Độ khó:** Trung bình · **Tag:** Array, Math, Two Pointers, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographically-smallest-negated-permutation-that-sums-to-target/) · [Lời giải 4 ngôn ngữ](../../medium/3752-lexicographically-smallest-negated-permutation-that-sums-to-target/) · **[▶ Xem hoạt hình](../../medium/3752-lexicographically-smallest-negated-permutation-that-sums-to-target/animation.html)**

### Bài toán hỏi gì

Dùng mỗi số từ 1 đến `n` đúng một lần, mỗi số được giữ dấu dương hoặc đổi thành âm, sao cho tổng bằng `target`. Trong mọi mảng thỏa mãn, trả về mảng nhỏ nhất theo thứ tự từ điển; nếu không có cách đặt dấu nào đạt `target` thì trả về mảng rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lexSmallestNegatedPerm(n: int, target: int) → int[]`

```text
n = 3, target = 0
→ [-3, 1, 2]

n = 1, target = 10000000000
→ []

n = 1, target = 1
→ [1]
```

### Giải thích ví dụ

Tổng `-3 + 1 + 2 = 0` đạt đúng `target`. Số nhỏ nhất có thể đứng đầu là `-3`, và khi đó hai số còn lại buộc phải là 1 và 2 cùng mang dấu dương; xếp tăng dần được `[-3, 1, 2]`.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `-10¹⁰ ≤ target ≤ 10¹⁰`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách đặt dấu là 2^n trường hợp, rồi với mỗi cách còn phải xét thứ tự sắp xếp. Hoàn toàn không khả thi khi `n` lên tới hàng chục nghìn.
- **Tách hai quyết định:** thứ tự các phần tử do ta chọn. Với một tập giá trị cố định, mảng nhỏ nhất theo từ điển chính là tập đó **sắp tăng dần**. Vậy bài toán chỉ còn: chọn tập `N` các số bị đổi dấu.
- **Biến đổi đại số:** gọi `S = n(n+1)/2`. Đổi dấu tập `N` làm tổng giảm `2·sum(N)`, nên cần `sum(N) = (S − target) / 2`. Điều kiện có nghiệm: `S − target` chẵn và nằm trong `[0, 2S]`.
- **Câu hỏi then chốt:** mảng sắp tăng bắt đầu bằng số âm nhất, tức `−max(N)`. Muốn phần tử đầu nhỏ nhất, ta cần **số lớn nhất có thể** trong `N`; rồi phần tử thứ hai là số lớn thứ hai trong `N`, cứ thế. Đây là tín hiệu của **tham lam từ trên xuống**.
- **Vì sao tham lam luôn thành công:** từ tập `{1..v}` có thể tạo **mọi** tổng từ 0 đến `v(v+1)/2`. Duyệt `v` từ `n` xuống, lấy `v` nếu `v ≤ rem`; phần còn lại `rem − v` vẫn không vượt quá tổng của `{1..v−1}`, nên không bao giờ bị kẹt.

### Kiến thức cần có trước

- Thứ tự từ điển và nhận xét "mảng sắp tăng là hoán vị nhỏ nhất".
- Bài toán đặt dấu cộng/trừ: [494. Target Sum](10-quy-hoach-dong.md#p0494).
- Tính chất tổng con của dãy `1..v` phủ kín mọi giá trị từ 0 đến `v(v+1)/2`.

### Ý tưởng và sơ đồ

Quy trình quyết định tổng quát:

```mermaid
flowchart TD
    A["S = n(n+1)/2<br/>diff = S - target"] --> Q{"diff < 0, diff > 2S<br/>hoặc diff lẻ?"}
    Q -- "Có" --> E(["Trả về []"])
    Q -- "Không" --> R["rem = diff / 2"]
    R --> L["Duyệt v = n xuống 1"]
    L --> C{"v ≤ rem?"}
    C -- "Có" --> T["Đổi dấu v, rem -= v"] --> L
    C -- "Không" --> L
    L -- "rem = 0" --> O(["Âm (giảm dần trị tuyệt đối)<br/>rồi các số dương tăng dần"])
```

Ví dụ `n = 5`, `target = 3`: `S = 15`, `diff = 12`, `rem = 6`.

```mermaid
flowchart LR
    A["v = 5 ≤ 6<br/>đổi dấu, rem = 1"] --> B["v = 4, 3, 2 > 1<br/>bỏ qua"]
    B --> C["v = 1 ≤ 1<br/>đổi dấu, rem = 0"]
    C --> D(["[-5, -1, 2, 3, 4]<br/>tổng = 3"])
```

So với lựa chọn khác như `N = {4, 2}` cho `[-4, -2, 1, 3, 5]`, mảng của ta bắt đầu bằng `−5 < −4` nên nhỏ hơn.

### Các bước giải

1. Tính `S` và `diff = S − target`; nếu `diff < 0`, `diff > 2S` hoặc lẻ thì trả về `[]`.
2. `rem = diff / 2`. Duyệt `v` từ `n` xuống 1 khi `rem > 0`: nếu `v ≤ rem` thì thêm `−v` vào kết quả và trừ `rem`.
3. Thêm các số chưa bị đổi dấu theo thứ tự tăng dần.

### Độ phức tạp

- **Thời gian:** O(n), mỗi số được xét một lần khi chọn và một lần khi ghép kết quả.
- **Bộ nhớ:** O(n) cho mảng đánh dấu và kết quả.

### Sau bài này bạn nên biết

- Khi thứ tự là tự do, hãy tách "chọn tập" khỏi "sắp xếp": thứ tự tốt nhất thường là sắp tăng.
- Đổi dấu một tập con quy về bài toán tổng con: `sum(N) = (S − target)/2`. Nhớ kiểm tra **tính chẵn lẻ** và **biên**.
- Tổng con của `1..v` liên tục, nên tham lam từ số lớn nhất là đúng; với tập số bất kỳ thì không có tính chất này.
- `target` có thể tới 10^10: dùng số nguyên 64 bit cho `S` và `diff`.

### Bài nâng cao gợi ý

- [494. Target Sum](10-quy-hoach-dong.md#p0494): đếm số cách đặt dấu với tập số bất kỳ, cần quy hoạch động.
- [416. Partition Equal Subset Sum](10-quy-hoach-dong.md#p0416): cùng phép biến đổi về tổng con, nhưng với dữ liệu tùy ý.
- [1005. Maximize Sum Of Array After K Negations](11-tham-lam.md#p1005): tham lam về việc đổi dấu số nào trước.

### Bài liên quan (cùng tag)

- [455. Assign Cookies](#p0455) (Array, Greedy, Sorting, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Greedy, Sorting, Two Pointers)
- [870. Advantage Shuffle](11-tham-lam.md#p0870) (Array, Greedy, Sorting, Two Pointers)
- [881. Boats to Save People](#p0881) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p3775"></a>3775. Reverse Words With Same Vowel Count

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-words-with-same-vowel-count/) · [Lời giải 4 ngôn ngữ](../../medium/3775-reverse-words-with-same-vowel-count/) · **[▶ Xem hoạt hình](../../medium/3775-reverse-words-with-same-vowel-count/animation.html)**

### Bài toán hỏi gì

Cho một câu gồm các từ chữ thường cách nhau đúng một dấu cách. Đếm số nguyên âm của từ đầu tiên; sau đó mỗi từ phía sau có cùng số nguyên âm sẽ bị đảo ngược. Từ đầu tiên giữ nguyên. Trả về câu mới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseWords(s: string) → string`

```text
s = "cat and mice"
→ "cat dna mice"

s = "book is nice"
→ "book is ecin"

s = "banana healthy"
→ "banana healthy"
```

### Giải thích ví dụ

Từ đầu `"cat"` có 1 nguyên âm. Từ `"and"` cũng có 1 nguyên âm nên bị đảo thành `"dna"`, còn `"mice"` có 2 nguyên âm (`i`, `e`) nên giữ nguyên.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường và dấu cách
- Các từ trong `s` cách nhau bằng đúng một dấu cách
- `s` không có dấu cách ở đầu hoặc cuối

### Cách nghĩ

- Đây là bài **mô phỏng** thuần túy: làm đúng những gì mô tả, không có mẹo thuật toán.
- Điều cần chú ý là chi tiết: từ đầu tiên **không** bị đảo dù hiển nhiên nó có cùng số nguyên âm với chính nó; nguyên âm chỉ gồm `a, e, i, o, u`.
- Tách từ, xử lý độc lập từng từ, ghép lại: tổng chi phí tuyến tính theo độ dài chuỗi. Đảo một từ có thể dùng hai con trỏ đổi chỗ hai đầu, hoặc hàm đảo có sẵn.

### Kiến thức cần có trước

- Tách và ghép chuỗi theo dấu cách.
- Đảo một chuỗi (hai con trỏ hoặc hàm thư viện).

### Ý tưởng và sơ đồ

Ví dụ `"cat and mice"`:

```mermaid
flowchart LR
    A["cat: 1 nguyên âm<br/>(mốc, giữ nguyên)"] --> B["and: 1 nguyên âm<br/>bằng mốc: đảo thành dna"]
    B --> C["mice: 2 nguyên âm<br/>khác mốc: giữ nguyên"]
    C --> R(["cat dna mice"])
```

```mermaid
flowchart TD
    S["Từ thứ i (i ≥ 1)"] --> Q{"Số nguyên âm bằng mốc?"}
    Q -- "Có" --> R["Đảo ngược từ"]
    Q -- "Không" --> K["Giữ nguyên"]
    R --> N["Sang từ tiếp theo"]
    K --> N
```

### Các bước giải

1. Tách chuỗi thành danh sách từ.
2. Đếm nguyên âm của từ đầu tiên làm mốc.
3. Với mỗi từ từ vị trí 1 trở đi, nếu số nguyên âm bằng mốc thì đảo ngược nó.
4. Ghép các từ bằng một dấu cách.

### Độ phức tạp

- **Thời gian:** O(L), L là độ dài chuỗi.
- **Bộ nhớ:** O(L) cho danh sách từ.

### Sau bài này bạn nên biết

- Với bài mô phỏng, phần dễ sai là **điều kiện biên** trong đề (ở đây là từ đầu tiên), không phải thuật toán.
- Trong JS/TS, chuỗi là bất biến: đảo bằng `split("").reverse().join("")`; trong C# dùng `ToCharArray` rồi `Array.Reverse`.
- Ghép chuỗi trong vòng lặp nên dùng danh sách rồi `join` để tránh chi phí bình phương.

### Bài nâng cao gợi ý

- [151. Reverse Words in a String](#p0151): đảo thứ tự các từ, xử lý thêm dấu cách thừa.
- [557. Reverse Words in a String III](#p0557): đảo từng từ, gần như cùng khung với bài này.
- [1704. Determine if String Halves Are Alike](04-xu-ly-chuoi.md#p1704): cũng là bài đếm nguyên âm và so sánh.

### Bài liên quan (cùng tag)

- [844. Backspace String Compare](#p0844) (Simulation, String, Two Pointers)
- [2109. Adding Spaces to a String](04-xu-ly-chuoi.md#p2109) (Simulation, String, Two Pointers)
- [3823. Reverse Letters Then Special Characters in a String](#p3823) (Simulation, String, Two Pointers)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Simulation, String)

---

## <a id="p3794"></a>3794. Reverse String Prefix

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-string-prefix/) · [Lời giải 4 ngôn ngữ](../../easy/3794-reverse-string-prefix/) · **[▶ Xem hoạt hình](../../easy/3794-reverse-string-prefix/animation.html)**

### Bài toán hỏi gì

Đảo ngược `k` ký tự đầu tiên của một chuỗi, phần còn lại giữ nguyên.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reversePrefix(s: string, k: int) → string`

```text
s = "abcd", k = 2
→ "bacd"

s = "xyz", k = 3
→ "zyx"

s = "hey", k = 1
→ "hey"
```

### Giải thích ví dụ

Hai ký tự đầu `"ab"` đảo ngược thành `"ba"`, phần sau `"cd"` giữ nguyên, ghép lại được `"bacd"`.

### Giới hạn

- `1 ≤ s.length ≤ 100`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ k ≤ s.length`

### Cách nghĩ

- Có thể cắt chuỗi, đảo đoạn đầu rồi nối lại, nhưng đây là cơ hội tốt để luyện mẫu **hai con trỏ đảo đoạn tại chỗ**: một con trỏ ở đầu đoạn, một ở cuối đoạn (`k - 1`), đổi chỗ rồi tiến vào giữa cho tới khi gặp nhau.
- Chuỗi bất biến trong cả bốn ngôn ngữ, nên ta chuyển sang mảng ký tự trước khi đổi chỗ.
- Mỗi phép đổi đặt đúng hai ký tự vào vị trí cuối cùng, nên chỉ cần `k / 2` phép đổi.

### Kiến thức cần có trước

- Mảng ký tự và phép đổi chỗ hai phần tử.
- Mẫu hai con trỏ đi ngược chiều: [344. Reverse String](#p0344).

### Ý tưởng và sơ đồ

Với `s = "abcdef"`, `k = 5`:

```mermaid
flowchart LR
    A["abcdef<br/>i = 0, j = 4"] -- "đổi a và e" --> B["ebcdaf<br/>i = 1, j = 3"]
    B -- "đổi b và d" --> C["edcbaf<br/>i = 2, j = 2"]
    C --> R(["i = j: dừng, kết quả edcbaf"])
```

```mermaid
flowchart TD
    S["i = 0, j = k - 1"] --> Q{"i < j?"}
    Q -- "Có" --> W["đổi chars[i] và chars[j]<br/>i++, j--"] --> Q
    Q -- "Không" --> D(["Ghép mảng thành chuỗi"])
```

### Các bước giải

1. Chuyển chuỗi thành mảng ký tự.
2. Với `i = 0`, `j = k - 1`, đổi chỗ khi `i < j`, rồi tiến cả hai vào giữa.
3. Ghép mảng lại thành chuỗi và trả về.

### Độ phức tạp

- **Thời gian:** O(n) để sao chép chuỗi; phần đổi chỗ chỉ O(k).
- **Bộ nhớ:** O(n) cho mảng ký tự.

### Sau bài này bạn nên biết

- Đảo một đoạn `[l, r]` tại chỗ bằng hai con trỏ là viên gạch cơ bản cho nhiều bài: xoay mảng, đảo từ, đảo danh sách theo nhóm.
- Cẩn thận chỉ số cuối là `k - 1`, không phải `k`.
- Khi `k = 1` hoặc chuỗi đối xứng, kết quả không đổi; hãy thử các trường hợp biên đó.

### Bài nâng cao gợi ý

- [2000. Reverse Prefix of Word](01-mang-va-bang-bam.md#p2000): đảo tiền tố kết thúc tại lần xuất hiện đầu tiên của một ký tự.
- [541. Reverse String II](#p0541): đảo nhiều đoạn dài `k` xen kẽ.
- [189. Rotate Array](#p0189): xoay mảng bằng ba lần đảo đoạn.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p3814"></a>3814. Maximum Capacity Within Budget

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Binary Search, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-capacity-within-budget/) · [Lời giải 4 ngôn ngữ](../../medium/3814-maximum-capacity-within-budget/) · **[▶ Xem hoạt hình](../../medium/3814-maximum-capacity-within-budget/animation.html)**

### Bài toán hỏi gì

Mỗi máy có giá mua và công suất. Chọn tối đa hai máy khác nhau với tổng giá **nhỏ hơn hẳn** ngân sách, sao cho tổng công suất lớn nhất; nếu không mua nổi máy nào thì đáp án là 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxCapacity(costs: int[], capacity: int[], budget: int) → int`

```text
costs = [4, 8, 5, 3], capacity = [1, 5, 2, 7], budget = 8
→ 8

costs = [3, 5, 7, 4], capacity = [2, 4, 3, 6], budget = 7
→ 6

costs = [2, 2, 2], capacity = [3, 5, 4], budget = 5
→ 9
```

### Giải thích ví dụ

Mua máy 0 (giá 4, công suất 1) và máy 3 (giá 3, công suất 7): tổng giá 7 nhỏ hơn 8, tổng công suất 8. Cặp máy 2 và máy 3 có công suất 9 nhưng tổng giá đúng bằng 8, không nhỏ hơn hẳn ngân sách nên không được.

### Giới hạn

- `1 ≤ n = costs.length = capacity.length ≤ 10⁵`
- `1 ≤ costs[i], capacity[i] ≤ 10⁵`
- `1 ≤ budget ≤ 2·10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp, O(n²); với n = 10⁵ là 5·10⁹ cặp, quá chậm.
- **Câu hỏi then chốt:** cố định một máy `i`, ta cần biết "trong các máy có giá `< budget - cost[i]`, công suất lớn nhất là bao nhiêu?". Nếu sắp xếp theo giá, tập "các máy đủ rẻ" là một **tiền tố**, và công suất lớn nhất của một tiền tố là **cực đại tiền tố**, tính sẵn được.
- **Tránh chọn trùng một máy:** chỉ ghép máy `i` với các máy đứng *trước* nó trong thứ tự đã sắp xếp. Mỗi cặp được xét đúng một lần, từ máy đứng sau, và hai máy luôn khác nhau. Không mất cặp nào vì máy đứng trước có giá không lớn hơn, nên nếu cặp hợp lệ thì máy trước nằm trong tiền tố tìm được.
- Ranh giới tiền tố tìm bằng **tìm kiếm nhị phân** trên mảng giá đã sắp xếp. Cũng có thể dùng hai con trỏ, vì khi `cost[i]` tăng thì ranh giới chỉ lùi về trái.
- Đừng quên trường hợp chỉ mua **một** máy, và dừng sớm khi một máy đã đắt bằng hoặc hơn ngân sách.

### Kiến thức cần có trước

- Sắp xếp theo khóa, tìm kiếm nhị phân cận dưới (`bisect_left`).
- Mảng cực đại tiền tố.
- Mẫu ghép cặp trên mảng đã sắp xếp: [167. Two Sum II - Input Array Is Sorted](#p0167).

### Ý tưởng và sơ đồ

Ví dụ giá `[4, 8, 5, 3]`, công suất `[1, 5, 2, 7]`, ngân sách 8. Sau khi sắp xếp theo giá: `(3,7), (4,1), (5,2), (8,5)`.

```mermaid
flowchart TD
    A["(3, 7): một mình 7<br/>chưa có máy trước<br/>prefixBest = [7]"] --> B["(4, 1): một mình 1<br/>đối tác cần giá < 4: có (3,7)<br/>1 + 7 = 8, prefixBest = [7, 7]"]
    B --> C["(5, 2): đối tác cần giá < 3: không có<br/>prefixBest = [7, 7, 7]"]
    C --> D["(8, 5): giá >= 8, dừng"]
    D --> R(["Đáp án 8"])
```

Mỗi máy `i` chỉ nhìn sang trái, vào tiền tố đủ rẻ:

```mermaid
flowchart LR
    P["Máy 0 .. j-1<br/>giá < budget - cost[i]<br/>lấy prefixBest[j-1]"] --> X["Máy j .. i-1<br/>quá đắt để ghép với i"]
    X --> I["Máy i đang xét"]
```

### Các bước giải

1. Sắp xếp các máy theo giá.
2. Với từng máy `i` theo thứ tự (dừng khi `cost >= budget`):
   - cập nhật đáp án bằng công suất của riêng nó;
   - tìm nhị phân `j` = số máy trong `0..i-1` có giá `< budget - cost[i]`;
   - nếu `j > 0`, cập nhật đáp án bằng `capacity[i] + prefixBest[j - 1]`;
   - ghi `prefixBest[i] = max(prefixBest[i - 1], capacity[i])`.
3. Trả về đáp án.

### Độ phức tạp

- **Thời gian:** O(n log n) cho sắp xếp và các lần tìm nhị phân.
- **Bộ nhớ:** O(n) cho mảng chỉ số và cực đại tiền tố.

### Sau bài này bạn nên biết

- Mẫu "cố định một phần tử, truy vấn phần tốt nhất trong một tiền tố": sắp xếp + cực đại tiền tố + tìm nhị phân.
- Ghép mỗi phần tử chỉ với các phần tử đứng trước để không đếm trùng và không tự ghép với chính mình.
- Chú ý dấu bất đẳng thức: "nhỏ hơn hẳn" ngân sách nghĩa là tìm giá `< budget - cost[i]`, dùng cận dưới chứ không phải cận trên.

### Bài nâng cao gợi ý

- [167. Two Sum II - Input Array Is Sorted](#p0167): ghép cặp trên mảng đã sắp xếp bằng hai con trỏ.
- [1099. Two Sum Less Than K](https://leetcode.com/problems/two-sum-less-than-k/): tổng lớn nhất nhỏ hơn hẳn một ngưỡng, cùng loại ràng buộc.
- [2054. Two Best Non-Overlapping Events](17-sap-xep-heap-chia-de-tri.md#p2054): chọn tối đa hai phần tử, dùng sắp xếp và cực đại hậu tố.

### Bài liên quan (cùng tag)

- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Binary Search, Sorting, Two Pointers)
- [658. Find K Closest Elements](#p0658) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p3823"></a>3823. Reverse Letters Then Special Characters in a String

**Độ khó:** Dễ · **Tag:** Two Pointers, String, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/) · [Lời giải 4 ngôn ngữ](../../easy/3823-reverse-letters-then-special-characters-in-a-string/) · **[▶ Xem hoạt hình](../../easy/3823-reverse-letters-then-special-characters-in-a-string/animation.html)**

### Bài toán hỏi gì

Một chuỗi gồm chữ thường và vài ký tự đặc biệt. Đảo ngược thứ tự các chữ cái trong các vị trí của chữ cái, rồi đảo ngược thứ tự các ký tự đặc biệt trong các vị trí của ký tự đặc biệt. Trả về chuỗi kết quả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseByType(s: string) → string`

```text
s = ")ebc#da@f("
→ "(fad@cb#e)"

s = "z"
→ "z"

s = "!@#$%^&*()"
→ ")(*&^%$#@!"
```

### Giải thích ví dụ

Các chữ cái theo thứ tự là `e, b, c, d, a, f`, đảo lại thành `f, a, d, c, b, e`. Các ký tự đặc biệt là `), #, @, (`, đảo lại thành `(, @, #, )`. Điền mỗi loại vào đúng các vị trí cũ của loại đó, được `"(fad@cb#e)"`.

### Giới hạn

- `1 ≤ s.length ≤ 100`
- `s` chỉ gồm chữ cái tiếng Anh viết thường và các ký tự đặc biệt trong `"!@#$%^&*()"`

### Cách nghĩ

- **Đọc kỹ "theo thứ tự":** hai lần đảo nghe như phải làm tuần tự, nhưng chúng tác động lên **hai tập vị trí rời nhau**. Lần đảo thứ nhất không di chuyển ký tự đặc biệt nào, nên lần đảo thứ hai thấy đúng các ký tự đặc biệt ban đầu. Vậy có thể làm cả hai cùng lúc.
- **Cách gọn:** gom chữ cái vào một ngăn xếp, ký tự đặc biệt vào một ngăn xếp khác. Duyệt lại chuỗi: vị trí chữ cái lấy đỉnh ngăn xếp chữ, vị trí đặc biệt lấy đỉnh ngăn xếp đặc biệt. Lấy từ đỉnh tức là lấy theo thứ tự ngược, đúng điều cần.
- **Cách tại chỗ:** hai con trỏ từ hai đầu, bỏ qua ký tự khác loại, rồi hoán đổi; làm một lần cho chữ, một lần cho ký tự đặc biệt. Cũng O(n), chỉ khác ở bộ nhớ.

### Kiến thức cần có trước

- Ngăn xếp: vào sau ra trước, tự nhiên cho phép đảo thứ tự.
- Hai con trỏ đảo chuỗi: [344. Reverse String](#p0344).
- Kiểm tra một ký tự có phải chữ thường.

### Ý tưởng và sơ đồ

Ví dụ `s = ")ebc#da@f("`:

```mermaid
flowchart LR
    S["s = ) e b c # d a @ f ("] --> L["Ngăn xếp chữ:<br/>e b c d a f (đỉnh f)"]
    S --> O["Ngăn xếp đặc biệt:<br/>) # @ ( (đỉnh ()"]
    L --> W["Duyệt lại s,<br/>mỗi vị trí pop đúng ngăn xếp"]
    O --> W
    W --> R(["( f a d @ c b # e )"])
```

Quy tắc cho từng vị trí:

```mermaid
flowchart TD
    C["Ký tự s[i]"] --> Q{"Là chữ thường?"}
    Q -- "Có" --> A["Ghi letters.pop()"]
    Q -- "Không" --> B["Ghi others.pop()"]
```

### Các bước giải

1. Duyệt `s`, đẩy chữ thường vào `letters`, ký tự khác vào `others`.
2. Duyệt `s` lần nữa; với mỗi vị trí, nối `letters.pop()` nếu là chữ, ngược lại `others.pop()`.
3. Trả về chuỗi đã nối.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho hai ngăn xếp và chuỗi kết quả.

### Sau bài này bạn nên biết

- Hai phép biến đổi trên **hai tập vị trí rời nhau** thì độc lập: có thể đổi thứ tự hoặc làm song song.
- "Đảo các phần tử thuộc một loại, giữ nguyên vị trí loại kia" có hai lời giải chuẩn: ngăn xếp (dễ viết) và hai con trỏ bỏ qua (tại chỗ).
- Trong C#, dùng `StringBuilder` thay vì cộng chuỗi trong vòng lặp.

### Bài nâng cao gợi ý

- [917. Reverse Only Letters](#p0917): bản gốc của mẫu này, chỉ đảo chữ cái.
- [345. Reverse Vowels of a String](#p0345): hai con trỏ bỏ qua ký tự không phải nguyên âm.
- [151. Reverse Words in a String](#p0151): đảo thứ tự các từ, xử lý khoảng trắng cẩn thận.

### Bài liên quan (cùng tag)

- [844. Backspace String Compare](#p0844) (Simulation, String, Two Pointers)
- [2109. Adding Spaces to a String](04-xu-ly-chuoi.md#p2109) (Simulation, String, Two Pointers)
- [3775. Reverse Words With Same Vowel Count](#p3775) (Simulation, String, Two Pointers)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Simulation, String)

---

## <a id="p3884"></a>3884. First Matching Character From Both Ends

**Độ khó:** Dễ · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/first-matching-character-from-both-ends/) · [Lời giải 4 ngôn ngữ](../../easy/3884-first-matching-character-from-both-ends/) · **[▶ Xem hoạt hình](../../easy/3884-first-matching-character-from-both-ends/animation.html)**

### Bài toán hỏi gì

Ghép vị trí `i` của chuỗi với vị trí đối xứng `n - 1 - i`. Tìm `i` nhỏ nhất mà hai ký tự ở hai vị trí này giống nhau, hoặc trả về `-1` nếu không có.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `firstMatchingIndex(s: string) → int`

```text
s = "abcacbd"
→ 1

s = "abc"
→ 1

s = "abcdab"
→ -1
```

### Giải thích ví dụ

Với `i = 0`, hai ký tự là `a` và `d`, khác nhau. Với `i = 1`, ký tự ở vị trí 1 và vị trí 5 đều là `b`, nên đáp án là 1.

### Giới hạn

- `1 ≤ n = s.length ≤ 100`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** duyệt mọi `i` từ 0 đến `n - 1` và so sánh: O(n), đã đủ tốt.
- **Tinh chỉnh bằng tính đối xứng:** cặp (`i`, `n - 1 - i`) và cặp (`n - 1 - i`, `i`) là một. Nên nếu nửa đầu không có cặp nào khớp thì nửa sau cũng không, chỉ cần duyệt tới giữa chuỗi. Đây chính là hai con trỏ đi từ hai đầu vào giữa.
- **Một nhận xét thú vị:** khi `n` lẻ, vị trí chính giữa ghép với chính nó nên luôn khớp. Vậy với chuỗi độ dài lẻ, đáp án không bao giờ là `-1`.

### Kiến thức cần có trước

- Hai con trỏ từ hai đầu như khi kiểm tra chuỗi đối xứng: [125. Valid Palindrome](#p0125).
- Chỉ số đối xứng `n - 1 - i`.

### Ý tưởng và sơ đồ

Với `s = "abcacbd"` (n = 7):

```mermaid
flowchart LR
    A["i = 0: 'a' và 'd'<br/>khác"] --> B["i = 1: 'b' và 'b'<br/>giống"]
    B --> R(["Trả về 1"])
```

```mermaid
flowchart TD
    S["i = 0"] --> C{"i <= giữa chuỗi?"}
    C -- "Không" --> F(["Trả về -1"])
    C -- "Có" --> Q{"s[i] == s[n - 1 - i]?"}
    Q -- "Có" --> R(["Trả về i"])
    Q -- "Không" --> N["i = i + 1"] --> C
```

### Các bước giải

1. Với `i` từ 0 đến `ceil(n / 2) - 1`: nếu `s[i] == s[n - 1 - i]` thì trả về `i`.
2. Trả về `-1`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Bài về vị trí đối xứng thường chỉ cần duyệt nửa chuỗi.
- Với chuỗi độ dài lẻ, phần tử giữa tự ghép với chính nó: đừng quên trường hợp này khi đặt điều kiện dừng.
- Hai con trỏ từ hai đầu là nền tảng cho các bài palindrome và đảo chuỗi.

### Bài nâng cao gợi ý

- [125. Valid Palindrome](#p0125): kiểm tra palindrome bằng hai con trỏ, bỏ qua ký tự không phải chữ số hay chữ cái.
- [680. Valid Palindrome II](#p0680): được xóa tối đa một ký tự, hai con trỏ kèm một lần rẽ nhánh.
- [344. Reverse String](#p0344): hai con trỏ hoán đổi từ hai đầu.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p3896"></a>3896. Minimum Operations to Transform Array into Alternating Prime

**Độ khó:** Trung bình · **Tag:** Array, Math, Two Pointers, Binary Search, Sorting, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/) · [Lời giải 4 ngôn ngữ](../../medium/3896-minimum-operations-to-transform-array-into-alternating-prime/) · **[▶ Xem hoạt hình](../../medium/3896-minimum-operations-to-transform-array-into-alternating-prime/animation.html)**

### Bài toán hỏi gì

Chỉ được tăng phần tử (mỗi lần +1). Cần làm cho mọi phần tử ở chỉ số chẵn là số nguyên tố và mọi phần tử ở chỉ số lẻ **không** là số nguyên tố. Tìm số lần tăng ít nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minOperations(nums: int[]) → int`

```text
nums = [1, 2, 3, 4]
→ 3

nums = [5, 6, 7, 8]
→ 0

nums = [4, 4]
→ 1
```

### Giải thích ví dụ

Chỉ số 0: số 1 tăng lên 2 để thành số nguyên tố, tốn 1. Chỉ số 1: số 2 là số nguyên tố, 3 cũng vậy, nên phải tăng lên 4, tốn 2. Chỉ số 2 đã là 3 (nguyên tố) và chỉ số 3 đã là 4 (không nguyên tố). Tổng là 3.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁵`
- `1 ≤ nums[i] ≤ 10⁵`

### Cách nghĩ

- Các vị trí **độc lập** với nhau, nên đáp án là tổng chi phí từng vị trí.
- **Chỉ số chẵn:** cần tăng tới số nguyên tố nhỏ nhất `≥ x`. Kiểm tra nguyên tố từng số bằng thử chia là O(√x) mỗi lần và phải lặp nhiều lần; với 10^5 phần tử nên dùng **sàng Eratosthenes** một lần, rồi lập bảng `nextPrime[x]` từ trên xuống.
- **Chỉ số lẻ:** nếu `x` không nguyên tố thì không tốn gì. Nếu `x` nguyên tố:
  - `x` lẻ (≥ 3): `x + 1` chẵn và lớn hơn 2, chắc chắn hợp số, tốn 1.
  - `x = 2`: `3` vẫn là nguyên tố, phải lên `4`, tốn 2.
- Sàng tới đâu? Khoảng cách giữa các số nguyên tố dưới 10^5 rất nhỏ (dưới 100), nên `max + 200` là đủ an toàn; số nguyên tố kế tiếp sau 10^5 là 100003.

### Kiến thức cần có trước

- Sàng Eratosthenes: [204. Count Primes](05-toan-va-bit.md#p0204).
- Mảng "phần tử kế tiếp thỏa điều kiện" tính từ phải sang trái.
- Số 1 không phải nguyên tố; 2 là số nguyên tố chẵn duy nhất.

### Ý tưởng và sơ đồ

Ví dụ `[1, 2, 3, 4]`:

```mermaid
flowchart LR
    A["i=0 (chẵn), 1 → 2<br/>tốn 1"] --> T(["Tổng 3"])
    B["i=1 (lẻ), 2 nguyên tố<br/>2 → 4, tốn 2"] --> T
    C["i=2 (chẵn), 3 nguyên tố<br/>tốn 0"] --> T
    D["i=3 (lẻ), 4 hợp số<br/>tốn 0"] --> T
```

Quyết định cho một vị trí:

```mermaid
flowchart TD
    X["phần tử x tại chỉ số i"] --> Q{"i chẵn?"}
    Q -- "Có" --> P["chi phí = nextPrime[x] − x"]
    Q -- "Không" --> R{"x nguyên tố?"}
    R -- "Không" --> Z["chi phí 0"]
    R -- "Có" --> S{"x == 2?"}
    S -- "Có" --> T2["chi phí 2 (lên 4)"]
    S -- "Không" --> T1["chi phí 1 (x + 1 chẵn)"]
```

### Các bước giải

1. Sàng nguyên tố tới `limit = max(nums) + 200`.
2. Lập `nextPrime[x]` từ `limit` xuống 0.
3. Cộng chi phí từng vị trí theo sơ đồ.

### Độ phức tạp

- **Thời gian:** O(V log log V + n), với `V` là giá trị lớn nhất.
- **Bộ nhớ:** O(V) cho sàng và bảng.

### Sau bài này bạn nên biết

- Khi nhiều truy vấn cùng hỏi về tính nguyên tố trong một miền nhỏ, sàng một lần rồi tra bảng.
- Bảng "kế tiếp" (`nextPrime`) biến câu hỏi "tăng tới đâu" thành O(1).
- Trường hợp đặc biệt của số 2 là bẫy kinh điển: nó là số nguyên tố duy nhất mà cộng 1 vẫn ra nguyên tố.

### Bài nâng cao gợi ý

- [2523. Closest Prime Numbers in Range](05-toan-va-bit.md#p2523): sàng rồi quét các số nguyên tố liên tiếp.
- [2601. Prime Subtraction Operation](08-tim-kiem-nhi-phan.md#p2601): kết hợp sàng với tham lam trên mảng.
- [866. Prime Palindrome](05-toan-va-bit.md#p0866): tìm số nguyên tố kế tiếp có thêm điều kiện đối xứng.

### Bài liên quan (cùng tag)

- [3867. Sum of GCD of Formed Pairs](05-toan-va-bit.md#p3867) (Array, Math, Number Theory, Sorting, Two Pointers)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Math, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Sorting, Two Pointers)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Sorting, Two Pointers)
- [475. Heaters](#p0475) (Array, Binary Search, Sorting, Two Pointers)
- [532. K-diff Pairs in an Array](01-mang-va-bang-bam.md#p0532) (Array, Binary Search, Sorting, Two Pointers)

---

## <a id="p3936"></a>3936. Minimum Swaps to Move Zeros to End

**Độ khó:** Dễ · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/) · [Lời giải 4 ngôn ngữ](../../easy/3936-minimum-swaps-to-move-zeros-to-end/) · **[▶ Xem hoạt hình](../../easy/3936-minimum-swaps-to-move-zeros-to-end/animation.html)**

### Bài toán hỏi gì

Mỗi bước được đổi chỗ hai phần tử bất kỳ của mảng. Hỏi cần ít nhất bao nhiêu bước để mọi số 0 nằm sau mọi số khác 0 (thứ tự các số khác 0 không quan trọng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumSwaps(nums: int[]) → int`

```text
nums = [0, 1, 0, 3, 12]
→ 2

nums = [0, 1, 0, 2]
→ 1

nums = [1, 2, 0]
→ 0
```

### Giải thích ví dụ

Mảng có hai số 0 nên hai ô cuối phải chứa chúng, nhưng hiện hai ô đó đang là `3` và `12`. Mỗi lần đổi chỗ chỉ đưa được một số 0 về cuối: đổi ô 0 với ô 3, rồi ô 2 với ô 4, được `[3, 1, 12, 0, 0]` sau 2 bước.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `0 ≤ nums[i] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** mô phỏng như bài "dồn số 0 về cuối" bằng hai con trỏ và đếm mỗi lần hoán đổi. Cách này dễ đếm thừa: thuật toán hai con trỏ kinh điển giữ thứ tự các số khác 0 nên đổi chỗ nhiều hơn mức cần.
- **Đổi góc nhìn: nhìn trạng thái cuối, không nhìn quá trình.** Nếu mảng có `z` số 0 thì sau cùng `n - z` ô đầu phải là số khác 0, `z` ô cuối phải là số 0. Ranh giới này cố định, không phụ thuộc cách làm.
- **Đếm ô sai chỗ:** số 0 nằm trong phần đầu là sai chỗ; số khác 0 nằm trong phần cuối cũng sai chỗ. Hai loại này luôn **bằng nhau** (phần đầu thiếu bao nhiêu số khác 0 thì phần cuối thừa bấy nhiêu).
- **Cận dưới và đạt được:** một lần đổi chỗ chỉ đưa được tối đa một số 0 ra khỏi phần đầu, nên cần ít nhất bằng số số 0 sai chỗ. Và đổi mỗi số 0 sai chỗ với một số khác 0 sai chỗ sửa được cả hai cùng lúc, nên con số đó là đủ.

Đây là kiểu lập luận "cận dưới + cách đạt cận" rất hay gặp trong các bài đếm số thao tác tối thiểu.

### Kiến thức cần có trước

- Duyệt mảng và đếm.
- Ý tưởng chia mảng theo vị trí đích cuối cùng, như ở [27. Remove Element](#p0027) và [26. Remove Duplicates from Sorted Array](#p0026).

### Ý tưởng và sơ đồ

Với `[0, 1, 0, 3, 12]`: có `z = 2` số 0, phần đầu là 3 ô đầu tiên `[0, 1, 0]` chứa 2 số 0, nên đáp án là 2.

```mermaid
flowchart LR
    A["Mảng: 0 1 0 | 3 12<br/>z = 2, phần đầu dài 3"] --> B["Số 0 trong phần đầu:<br/>chỉ số 0 và 2"]
    B --> C["Số khác 0 trong phần cuối:<br/>3 và 12"]
    C --> D["Ghép cặp và đổi chỗ:<br/>(0 với 3), (2 với 4)"]
    D --> E(["2 lần đổi chỗ"])
```

Sơ đồ lập luận tối ưu:

```mermaid
flowchart TD
    P["Mỗi lần đổi chỗ"] --> Q{"Có đưa một số 0<br/>ra khỏi phần đầu không?"}
    Q -- "Có, tối đa một số" --> R["Số 0 sai chỗ giảm 1"]
    Q -- "Không" --> S["Lãng phí một bước"]
    R --> T(["Cần ít nhất bằng số 0 sai chỗ,<br/>và ghép cặp thì đủ"])
```

### Các bước giải

1. Đếm số lượng số 0, gọi là `z`.
2. Đếm số số 0 trong các chỉ số `0 .. n - z - 1`.
3. Trả về con số đó.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt duyệt mảng.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với bài "số thao tác ít nhất", hãy hình dung **trạng thái đích** trước, rồi đếm số phần tử đang sai chỗ so với nó.
- Khi được đổi chỗ **bất kỳ hai vị trí** (không chỉ kề nhau), đáp án thường chỉ là số phần tử sai chỗ (hoặc một nửa số đó), không cần mô phỏng.
- Phân biệt với bài đổi chỗ kề nhau: khi đó chi phí là tổng khoảng cách phải di chuyển, cách tính hoàn toàn khác.

### Bài nâng cao gợi ý

- [283. Move Zeroes](#p0283): cùng đích đến nhưng phải giữ thứ tự số khác 0 và làm tại chỗ.
- [1151. Minimum Swaps to Group All 1's Together](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together/): đếm phần tử sai chỗ trong một cửa sổ trượt có độ dài cố định.
- [905. Sort Array By Parity](#p0905): chia mảng thành hai nhóm bằng hai con trỏ, cùng tư duy "phần đầu / phần cuối".

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p3940"></a>3940. Limit Occurrences in Sorted Array

**Độ khó:** Dễ · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/limit-occurrences-in-sorted-array/) · [Lời giải 4 ngôn ngữ](../../easy/3940-limit-occurrences-in-sorted-array/) · **[▶ Xem hoạt hình](../../easy/3940-limit-occurrences-in-sorted-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng đã sắp xếp, giữ lại mỗi giá trị tối đa `k` lần (giá trị nào xuất hiện nhiều hơn thì giữ đúng `k` lần), vẫn theo thứ tự cũ, và trả về mảng kết quả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `limitOccurrences(nums: int[], k: int) → int[]`

```text
nums = [1, 1, 1, 2, 2, 3], k = 2
→ [1, 1, 2, 2, 3]

nums = [1, 2, 3], k = 1
→ [1, 2, 3]

nums = [7], k = 1
→ [7]
```

### Giải thích ví dụ

Số `1` xuất hiện ba lần nên phải bỏ bớt một, chỉ giữ hai. Số `2` xuất hiện hai lần và số `3` một lần, đều không vượt quá `k = 2` nên giữ nguyên, được `[1, 1, 2, 2, 3]`.

### Giới hạn

- `1 ≤ nums.length ≤ 100`
- `1 ≤ nums[i] ≤ 100`
- `nums` được sắp xếp không giảm
- `1 ≤ k ≤ nums.length`

### Cách nghĩ

- **Ngây thơ:** dùng bảng băm đếm số lần đã giữ của từng giá trị, rồi lọc. Đúng, nhưng tốn bộ nhớ O(n) và bỏ phí thông tin "mảng đã sắp xếp".
- **Mảng đã sắp xếp nghĩa là các giá trị bằng nhau nằm liền nhau.** Vậy không cần đếm riêng từng giá trị: chỉ cần biết trong phần đã giữ, giá trị hiện tại đã chiếm đủ `k` ô cuối chưa.
- **Mẹo so với phần tử cách `k` ô:** gọi `w` là độ dài phần đã giữ. Nếu `nums[w - k]` bằng `x` thì `k` ô cuối của phần đã giữ đều là `x` (vì sắp xếp), tức `x` đã đủ `k` lần, bỏ qua. Ngược lại thì ghi `x` vào vị trí `w`.
- Đây đúng là tổng quát hóa của bài xóa trùng giữ tối đa 2 lần, và làm được **tại chỗ** với hai con trỏ đọc / ghi, đáp ứng yêu cầu bộ nhớ O(1).

### Kiến thức cần có trước

- Hai con trỏ đọc / ghi trên cùng một mảng: [26. Remove Duplicates from Sorted Array](#p0026), [27. Remove Element](#p0027).
- Biến thể giữ tối đa hai lần: [80. Remove Duplicates from Sorted Array II](#p0080).

### Ý tưởng và sơ đồ

Với `nums = [1, 1, 1, 2, 2, 3]`, `k = 2`:

```mermaid
flowchart TD
    A["x = 1, w = 0: w < k, ghi<br/>giữ: 1"] --> B["x = 1, w = 1: w < k, ghi<br/>giữ: 1 1"]
    B --> C["x = 1, w = 2: nums[0] = 1 bằng x<br/>bỏ qua"]
    C --> D["x = 2, w = 2: nums[0] = 1 khác x, ghi<br/>giữ: 1 1 2"]
    D --> E["x = 2, w = 3: nums[1] = 1 khác x, ghi<br/>giữ: 1 1 2 2"]
    E --> F["x = 3, w = 4: nums[2] = 2 khác x, ghi<br/>giữ: 1 1 2 2 3"]
```

Quyết định cho mỗi phần tử:

```mermaid
flowchart LR
    X["Đọc x"] --> Q{"w < k hoặc<br/>nums[w - k] khác x?"}
    Q -- "Đúng" --> G["nums[w] = x, w tăng 1"]
    Q -- "Sai" --> H["Bỏ qua x"]
```

Lưu ý: việc ghi đè `nums[w]` không làm hỏng phép so sánh sau này, vì ta luôn so sánh với phần **đã giữ** (chỉ số nhỏ hơn `w`), không phải với mảng gốc.

### Các bước giải

1. Đặt `w = 0`.
2. Với mỗi `x` trong mảng: nếu `w < k` hoặc `nums[w - k] != x` thì gán `nums[w] = x` và tăng `w`.
3. Trả về `w` phần tử đầu.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử được đọc một lần.
- **Bộ nhớ:** O(1) ngoài mảng trả về.

### Sau bài này bạn nên biết

- Mẫu **con trỏ ghi** dùng được cho mọi bài "lọc tại chỗ" trên mảng: đọc tuần tự, chỉ ghi phần tử được giữ.
- Khi dữ liệu đã sắp xếp, câu hỏi "giá trị này đã xuất hiện bao nhiêu lần" thường trả lời được bằng cách nhìn **ngược lại một khoảng cố định**, không cần bảng băm.
- Cẩn thận chỉ số âm: kiểm tra `w < k` trước khi đọc `nums[w - k]`.

### Bài nâng cao gợi ý

- [80. Remove Duplicates from Sorted Array II](#p0080): trường hợp riêng `k = 2`, nền tảng của mẹo so với phần tử cách `k` ô.
- [283. Move Zeroes](#p0283): cùng kỹ thuật con trỏ ghi, giữ thứ tự phần tử.
- [1089. Duplicate Zeros](#p1089): thao tác tại chỗ trên mảng nhưng phải ghi từ phải sang trái.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p3983"></a>3983. Subsequence After One Replacement

**Độ khó:** Trung bình · **Tag:** Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/subsequence-after-one-replacement/) · [Lời giải 4 ngôn ngữ](../../medium/3983-subsequence-after-one-replacement/) · **[▶ Xem hoạt hình](../../medium/3983-subsequence-after-one-replacement/animation.html)**

### Bài toán hỏi gì

Được đổi tối đa một ký tự của `s` thành chữ cái bất kỳ. Hỏi có thể làm cho `s` trở thành dãy con của `t` hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canMakeSubsequence(s: string, t: string) → bool`

```text
s = "cat", t = "chat"
→ true

s = "plane", t = "apple"
→ false

s = "a", t = "b"
→ true
```

### Giải thích ví dụ

Trong `chat` đã có sẵn `c`, `a`, `t` theo đúng thứ tự (chỉ số 0, 2, 3), nên không cần đổi gì. Ở ví dụ thứ hai, `plane` và `apple` cùng dài 5 nên `s` phải trùng hẳn `t`, nhưng hai chuỗi khác nhau ở nhiều hơn một vị trí nên trả về `false`.

### Giới hạn

- `1 ≤ s.length, t.length ≤ 10⁵`
- `s` và `t` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** thử đổi từng vị trí thành từng chữ cái rồi kiểm tra dãy con: O(26 · m · (m + n)), quá chậm.
- **Quan sát 1:** ký tự bị đổi khớp được với **bất kỳ** ký tự nào, nên chọn chữ cái nào không quan trọng. Câu hỏi chỉ là: đổi ở vị trí `i` thì có còn một ô trống trong `t` để đặt nó không?
- **Quan sát 2:** đổi `s[i]` nghĩa là `s[:i]` phải khớp được ở một đoạn đầu của `t`, `s[i+1:]` khớp được ở một đoạn cuối, và giữa hai đoạn còn ít nhất một ô. Muốn khoảng giữa rộng nhất, hãy khớp `s[:i]` **sớm nhất có thể** (tham lam từ trái) và `s[i+1:]` **muộn nhất có thể** (tham lam từ phải).
- **Câu hỏi mở khóa:** tính sẵn hai mảng một lần: `pre[i]` là ô trống đầu tiên sau khi khớp tham lam `s[:i]` từ trái; `suf[i]` là vị trí bắt đầu khi khớp tham lam `s[i:]` từ phải. Khi đó vị trí `i` dùng được khi và chỉ khi `pre[i] < suf[i + 1]` và `pre[i]` là ô có thật. Kiểm tra mọi `i` trong O(m).
- Nếu `s` đã là dãy con của `t` thì không cần đổi. Nếu `s` dài hơn `t` thì không bao giờ được.
- Đây là mẫu **tiền tố/hậu tố tham lam** rất hay gặp khi được "sửa một chỗ".

### Kiến thức cần có trước

- [392. Is Subsequence](#p0392): kiểm tra dãy con bằng hai con trỏ.
- Tính chất của khớp tham lam: khớp sớm nhất từ trái (muộn nhất từ phải) để lại nhiều chỗ nhất cho phần còn lại.
- Mẫu mảng tiền tố + hậu tố để "bỏ một phần tử".

### Ý tưởng và sơ đồ

Ví dụ `s = "cat"`, `t = "chat"`: thử đổi `s[1]`.

```mermaid
flowchart LR
    P["pre[1] = 1<br/>'c' khớp t[0]"] --> G["Khoảng trống:<br/>các ô 1..2 ('h', 'a')"]
    S["suf[2] = 3<br/>'t' khớp t[3]"] --> G
    G --> C{"pre[1] < suf[2]?<br/>1 < 3"}
    C -- "Đúng" --> OK(["true: đổi 'a' thành 'h'"])
```

Toàn bộ thuật toán:

```mermaid
flowchart TD
    A{"len(s) > len(t)?"} -- "Có" --> F(["false"])
    A -- "Không" --> B["Tính pre bằng hai con trỏ từ trái"]
    B --> C{"pre[m] hợp lệ?"}
    C -- "Có" --> T(["true, không cần đổi"])
    C -- "Không" --> D["Tính suf bằng hai con trỏ từ phải"]
    D --> E{"Có i với pre[i] < n<br/>và suf[i+1] > pre[i]?"}
    E -- "Có" --> T2(["true"])
    E -- "Không" --> F2(["false"])
```

### Các bước giải

1. Nếu `len(s) > len(t)`, trả về false.
2. Tính `pre` (giá trị `n + 1` cho tiền tố không khớp được); nếu `pre[m] ≤ n`, trả về true.
3. Tính `suf` với `suf[m] = n` (giá trị -1 cho hậu tố không khớp được).
4. Với mỗi `i`, nếu `pre[i] < n` và `suf[i + 1] > pre[i]`, trả về true; hết vòng trả về false.

### Độ phức tạp

- **Thời gian:** O(m + n), mỗi lượt quét đi qua `t` một lần.
- **Bộ nhớ:** O(m) cho hai mảng.

### Sau bài này bạn nên biết

- "Được sửa/bỏ đúng một phần tử" → tính sẵn kết quả cho mọi tiền tố và mọi hậu tố, rồi ghép tại điểm sửa.
- Khớp tham lam sớm nhất (trái) và muộn nhất (phải) cho khoảng trống lớn nhất ở giữa.
- Cẩn thận dùng giá trị canh (`n + 1`, `-1`) để biểu diễn "không khớp được" và tránh truy cập ngoài mảng.

### Bài nâng cao gợi ý

- [392. Is Subsequence](#p0392): nền tảng hai con trỏ.
- [2565. Subsequence With the Minimum Score](#p2565): xóa một đoạn của `t` để thành dãy con, dùng đúng cặp mảng tiền tố/hậu tố.
- [3302. Find the Lexicographically Smallest Valid Sequence](#p3302): cho phép sai khác tối đa một ký tự, thêm yêu cầu nhỏ nhất theo thứ tự từ điển.
- [2825. Make String a Subsequence Using Cyclic Increments](#p2825): biến thể dãy con với phép biến đổi ký tự.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](#p0165) (String, Two Pointers)
- [344. Reverse String](#p0344) (String, Two Pointers)

---

## <a id="p3992"></a>3992. Rearrange String to Avoid Character Pair

**Độ khó:** Dễ · **Tag:** Two Pointers, String, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/) · [Lời giải 4 ngôn ngữ](../../easy/3992-rearrange-string-to-avoid-character-pair/) · **[▶ Xem hoạt hình](../../easy/3992-rearrange-string-to-avoid-character-pair/animation.html)**

### Bài toán hỏi gì

Sắp xếp lại các chữ cái của chuỗi `s` sao cho mọi chữ `y` đứng trước mọi chữ `x`. Trả về một cách sắp xếp hợp lệ bất kỳ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rearrangeString(s: string, x: string, y: string) → string`

```text
s = "aabc", x = "a", y = "c"
→ "cbaa"

s = "dcab", x = "d", y = "b"
→ "bcad"

s = "axe", x = "o", y = "x"
→ "xae"
```

- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Chữ `c` phải đứng trước mọi chữ `a`. Trong `cbaa`, chữ `c` ở ngay đầu còn hai chữ `a` ở cuối nên hợp lệ; chữ `b` không bị ràng buộc, đặt ở đâu cũng được.

### Giới hạn

- `1 ≤ s.length ≤ 100`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- `x` và `y` là các chữ cái tiếng Anh viết thường
- `x ≠ y`

### Cách nghĩ

- Không cần thử hoán vị nào cả: điều kiện chỉ ràng buộc vị trí tương đối giữa hai loại chữ cái.
- Cách đơn giản nhất để chắc chắn "mọi `y` trước mọi `x`": dồn **tất cả `y` lên đầu**, **tất cả `x` xuống cuối**, các chữ còn lại ở giữa theo thứ tự cũ.
- Nếu `x` hoặc `y` không có trong chuỗi, điều kiện tự thỏa; cách làm trên vẫn đúng.
- Vì có nhiều đáp án, bộ test kiểm tra **tính chất** (bằng bộ kiểm tra `respectsOrder` với thứ tự `y` rồi `x`) chứ không so với một chuỗi cố định.

### Kiến thức cần có trước

- Duyệt chuỗi và nối chuỗi.
- Ý tưởng phân loại thành ba nhóm như bài [75. Sort Colors](#p0075).

### Ý tưởng và sơ đồ

Với `s = "dcab"`, `x = 'd'`, `y = 'b'`:

```mermaid
flowchart LR
    S["s = d c a b"] --> Y["nhóm y: b"]
    S --> M["nhóm giữa: c a"]
    S --> X["nhóm x: d"]
    Y --> R(["b + ca + d = bcad"])
    M --> R
    X --> R
```

### Các bước giải

1. Duyệt `s`, đưa mỗi chữ vào một trong ba nhóm: bằng `y`, bằng `x`, hoặc còn lại.
2. Nối ba nhóm theo thứ tự `y`, còn lại, `x`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho chuỗi kết quả.

### Sau bài này bạn nên biết

- Ràng buộc "mọi A trước mọi B" được thỏa ngay khi đặt A ở đầu và B ở cuối; phần còn lại tự do.
- Khi đề chấp nhận nhiều đáp án, hãy nghĩ cách xây dựng đơn giản nhất thay vì tìm "đáp án đẹp".

### Bài nâng cao gợi ý

- [791. Custom Sort String](01-mang-va-bang-bam.md#p0791): tổng quát hơn, cả một thứ tự ưu tiên cho nhiều chữ cái.
- [75. Sort Colors](#p0075): phân hoạch ba nhóm tại chỗ bằng ba con trỏ.
- [2938. Separate Black and White Balls](#p2938): cùng ý "dồn một loại về một phía", nhưng đếm số lần đổi chỗ kề nhau.

### Bài liên quan (cùng tag)

- [522. Longest Uncommon Subsequence II](#p0522) (Sorting, String, Two Pointers)
- [524. Longest Word in Dictionary through Deleting](#p0524) (Sorting, String, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Sorting, String, Two Pointers)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [15. 3Sum](#p0015) (Sorting, Two Pointers)
- [16. 3Sum Closest](#p0016) (Sorting, Two Pointers)

---

## <a id="p3998"></a>3998. Transform Binary String Using Subsequence Sort

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/) · [Lời giải 4 ngôn ngữ](../../medium/3998-transform-binary-string-using-subsequence-sort/) · **[▶ Xem hoạt hình](../../medium/3998-transform-binary-string-using-subsequence-sort/animation.html)**

### Bài toán hỏi gì

Từ chuỗi nhị phân `s`, ta được chọn một dãy con bất kỳ và sắp xếp nó tăng dần, lặp lại tùy ý. Với mỗi mẫu gồm `0`, `1` và `?` (mỗi `?` thay được bằng `0` hoặc `1`), hỏi có cách điền nào để chuỗi thu được đạt tới được từ `s` hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `transformStr(s: string, strs: string[]) → bool[]`

```text
s = "101", strs = ["1?1", "0?1", "0?0"]
→ [true, true, false]

s = "1100", strs = ["0011", "11?1", "1?1?"]
→ [true, false, true]

s = "1010", strs = ["0011"]
→ [true]
```

### Giải thích ví dụ

Mẫu `1?1` điền thành `101`, chính là `s`. Mẫu `0?1` điền thành `011`, có được khi sắp xếp hai ký tự đầu `10` thành `01`. Mẫu `0?0` chứa nhiều nhất một số 1, trong khi `s` luôn có hai số 1, nên không thể.

### Giới hạn

- `1 ≤ n = s.length ≤ 2000`
- `s[i]` là `'0'` hoặc `'1'`
- `1 ≤ strs.length ≤ 2000`
- `strs[i].length = n`
- Mỗi ký tự của `strs[i]` là `'0'`, `'1'` hoặc `'?'`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách điền `?` và tìm kiếm mọi chuỗi đạt được: hàm mũ.
- **Hiểu thao tác:** sắp xếp một dãy con bit chỉ đẩy các bit `1` sang **phải** qua các bit `0`. Ngược lại, đổi một `1` với một `0` nằm sau nó chính là sắp xếp dãy con gồm hai vị trí đó. Vậy tập chuỗi đạt được là: **cùng số bit 1**, và mỗi bit 1 chỉ dịch sang phải.
- **Phát biểu bằng tiền tố:** ghép các bit 1 theo thứ tự, điều kiện trên tương đương "với mọi độ dài tiền tố, chuỗi đích có số bit 1 **không nhiều hơn** `s`".
- **Xử lý `?`:** tổng số bit 1 cố định nên số `?` phải thành `1` cũng cố định (`need`). Đặt chúng vào đâu? Đặt vào **các `?` cuối cùng** làm số bit 1 của mọi tiền tố nhỏ nhất **cùng lúc**. Nếu cách này còn vi phạm thì mọi cách khác cũng vi phạm.
- Mỗi mẫu kiểm tra trong O(n), tổng 2000 x 2000 = 4·10^6 bước.

### Kiến thức cần có trước

- Mô tả tập trạng thái đạt được qua một **bất biến** và một **thứ tự trội** (dominance) trên tiền tố.
- Lập luận tham lam "đặt muộn nhất" để thỏa đồng thời mọi ràng buộc tiền tố.

### Ý tưởng và sơ đồ

Với `s = "1100"` và mẫu `"1?1?"`: `s` có 2 bit 1, mẫu đã có 2 bit 1 cố định nên cả hai `?` thành 0, được `"1010"`:

```mermaid
flowchart LR
    P1["tiền tố 1: đích 1, s 1<br/>được"] --> P2["tiền tố 2: đích 1, s 2<br/>được"]
    P2 --> P3["tiền tố 3: đích 2, s 2<br/>được"]
    P3 --> P4["tiền tố 4: đích 2, s 2<br/>được"]
    P4 --> R(["true"])
```

Quy trình kiểm tra một mẫu:

```mermaid
flowchart TD
    A["Đếm bit 1 cố định và số dấu ?"] --> B["need = (số 1 của s) - (số 1 cố định)"]
    B --> Q{"0 ≤ need ≤ số dấu ?"}
    Q -- "Không" --> F(["false"])
    Q -- "Có" --> C["Các ? đầu thành 0,<br/>need dấu ? cuối thành 1"]
    C --> D{"Mọi tiền tố: số 1 của đích ≤ số 1 của s?"}
    D -- "Có" --> T(["true"])
    D -- "Không" --> F
```

### Các bước giải

1. Tính số bit 1 theo tiền tố của `s` và tổng `ones`.
2. Với mỗi mẫu, tính `need = ones - (số 1 cố định)`; loại nếu âm hoặc lớn hơn số `?`.
3. Duyệt mẫu: `free - need` dấu `?` đầu tiên thành 0, các `?` còn lại thành 1, giữ số bit 1 đã gặp.
4. Nếu tại vị trí nào số bit 1 vượt tiền tố tương ứng của `s` thì trả `false`, ngược lại `true`.

### Độ phức tạp

- **Thời gian:** O(n·|strs|).
- **Bộ nhớ:** O(n) cho mảng tiền tố.

### Sau bài này bạn nên biết

- Nhiều thao tác "sắp xếp đoạn/dãy con" quy về **di chuyển phần tử theo một chiều**; hãy mô tả trạng thái đạt được bằng điều kiện trên tiền tố.
- Khi có nhiều ràng buộc tiền tố cùng hướng, một lựa chọn tham lam (đặt `1` muộn nhất) có thể tối ưu tất cả cùng lúc.
- Đừng quên kiểm tra bất biến tổng (số bit 1) trước.

### Bài nâng cao gợi ý

- [1585. Check If String Is Transformable With Substring Sort Operations](#p1585): cùng ý tưởng với chữ số 0-9, cần hàng đợi theo từng chữ số.
- [2337. Move Pieces to Obtain a String](#p2337): quân chỉ dịch một chiều, kiểm tra bằng ghép cặp theo thứ tự.
- [777. Swap Adjacent in LR String](#p0777): phiên bản tương tự với hai loại quân di chuyển ngược chiều.

### Bài liên quan (cùng tag)

- [942. DI String Match](#p0942) (Array, Greedy, String, Two Pointers)
- [11. Container With Most Water](#p0011) (Array, Greedy, Two Pointers)
- [179. Largest Number](11-tham-lam.md#p0179) (Array, Greedy, String)
- [321. Create Maximum Number](11-tham-lam.md#p0321) (Array, Greedy, Two Pointers)
- [455. Assign Cookies](#p0455) (Array, Greedy, Two Pointers)
- [522. Longest Uncommon Subsequence II](#p0522) (Array, String, Two Pointers)

---

## <a id="p3999"></a>3999. Minimum Number of String Groups Through Transformations

**Độ khó:** Khó · **Tag:** Hash Table, Two Pointers, String · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/) · [Lời giải 4 ngôn ngữ](../../hard/3999-minimum-number-of-string-groups-through-transformations/) · **[▶ Xem hoạt hình](../../hard/3999-minimum-number-of-string-groups-through-transformations/animation.html)**

### Bài toán hỏi gì

Một phép biến đổi xoay vòng các ký tự ở vị trí chẵn với nhau và, độc lập, các ký tự ở vị trí lẻ với nhau. Hai chuỗi tương đương nếu một phép biến đổi đưa chuỗi này thành chuỗi kia. Chia danh sách từ thành ít nhóm nhất sao cho trong mỗi nhóm mọi cặp đều tương đương.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumGroups(words: string[]) → int`

```text
words = ["ntgwz", "zwntg"]
→ 1

words = ["abc", "cab", "bac", "acb", "bca", "cba"]
→ 3

words = ["leet", "abb", "bab", "deed", "edde", "code", "bba"]
→ 5
```

### Giải thích ví dụ

Trong `ntgwz`, các ký tự ở vị trí chẵn là `n, g, z`, ở vị trí lẻ là `t, w`. Xoay nhóm chẵn một bước thành `z, n, g` và nhóm lẻ thành `w, t`, ghép lại được đúng `zwntg`. Hai từ tương đương nên chỉ cần một nhóm.

### Giới hạn

- `1 ≤ words.length ≤ 10⁵`
- `1 ≤ words[i].length ≤ 5·10⁵`
- Tổng các `words[i].length` không vượt quá `5·10⁵`
- `words[i]` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** so từng cặp từ, mỗi lần thử mọi độ xoay: quá chậm với 10^5 từ.
- **Câu hỏi then chốt:** "tương đương" có phải quan hệ tương đương (phản xạ, đối xứng, bắc cầu) không? Các phép xoay vòng tạo thành một **nhóm**: xoay 0 là giữ nguyên, xoay ngược lại được, và hai lần xoay gộp thành một lần xoay. Vậy có, và số nhóm ít nhất chính là **số lớp tương đương**.
- **Đặt tên cho mỗi lớp:** chuẩn hóa mỗi từ về một khóa duy nhất. Với phần chẵn và phần lẻ, lấy **phép xoay nhỏ nhất theo thứ tự từ điển**. Hai từ tương đương khi và chỉ khi cả hai khóa con trùng nhau. Ghép `chẵn | lẻ` và đếm số khóa khác nhau bằng tập băm.
- Tìm phép xoay nhỏ nhất trong O(n) bằng thuật toán **hai ứng viên**: so hai điểm bắt đầu `i`, `j` từng ký tự; khi khác nhau sau `k` ký tự bằng nhau, ứng viên lớn hơn cùng `k` điểm sau nó bị loại.

### Kiến thức cần có trước

- Gom nhóm bằng khóa chuẩn hóa: [49. Group Anagrams](01-mang-va-bang-bam.md#p0049).
- Xoay chuỗi và kiểm tra một chuỗi là phép xoay của chuỗi khác.
- Tách chỉ số chẵn/lẻ của chuỗi.

### Ý tưởng và sơ đồ

Với `"ntgwz"` và `"zwntg"`:

```mermaid
flowchart LR
    W1["ntgwz"] --> E1["chẵn: ngz → xoay nhỏ nhất gzn"]
    W1 --> O1["lẻ: tw → tw"]
    W2["zwntg"] --> E2["chẵn: zng → gzn"]
    W2 --> O2["lẻ: wt → tw"]
    E1 --> K(["Cùng khóa gzn|tw: một nhóm"])
    O1 --> K
    E2 --> K
    O2 --> K
```

Thuật toán xoay nhỏ nhất (hai ứng viên):

```mermaid
flowchart TD
    S["i = 0, j = 1, k = 0"] --> C{"s[i+k] so với s[j+k]"}
    C -- "bằng" --> INC["k = k + 1"]
    INC --> C
    C -- "s[i+k] lớn hơn" --> MI["i = i + k + 1, k = 0"]
    C -- "s[j+k] lớn hơn" --> MJ["j = j + k + 1, k = 0"]
    MI --> EQ{"i = j?"}
    MJ --> EQ
    EQ -- "Có" --> BUMP["j = j + 1"]
    EQ -- "Không" --> C
    BUMP --> C
```

Dừng khi `i`, `j` hoặc `k` chạm độ dài; điểm bắt đầu tốt nhất là `min(i, j)`.

### Các bước giải

1. Với mỗi từ, tách thành phần ở chỉ số chẵn và phần ở chỉ số lẻ.
2. Đổi mỗi phần thành phép xoay nhỏ nhất của nó.
3. Thêm khóa `chẵn + "|" + lẻ` vào một tập băm.
4. Trả về kích thước tập.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài), mỗi từ xử lý tuyến tính.
- **Bộ nhớ:** O(tổng độ dài) cho các khóa.

### Sau bài này bạn nên biết

- Bài "chia thành ít nhóm nhất mà trong nhóm tương đương đôi một": trước tiên kiểm tra quan hệ có bắc cầu không; nếu có, chỉ cần đếm lớp.
- **Chuẩn hóa về dạng chính tắc** (sắp xếp, xoay nhỏ nhất, đảo nhỏ nhất...) biến so sánh cặp thành tra cứu băm.
- Phép xoay nhỏ nhất tìm được trong O(n), không cần thử mọi phép xoay O(n²).
- Ký tự ngăn cách trong khóa giúp phân biệt độ dài các phần.

### Bài nâng cao gợi ý

- [893. Groups of Special-Equivalent Strings](01-mang-va-bang-bam.md#p0893): rất gần: chẵn/lẻ được hoán vị tùy ý, khóa là hai phần đã sắp xếp.
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049): khuôn gom nhóm bằng khóa chuẩn hóa.
- [796. Rotate String](04-xu-ly-chuoi.md#p0796): kiểm tra hai chuỗi có là phép xoay của nhau.
- [899. Orderly Queue](04-xu-ly-chuoi.md#p0899): khi chỉ được xoay, đáp án là phép xoay nhỏ nhất.

### Bài liên quan (cùng tag)

- [522. Longest Uncommon Subsequence II](#p0522) (Hash Table, String, Two Pointers)
- [567. Permutation in String](03-cua-so-truot.md#p0567) (Hash Table, String, Two Pointers)
- [763. Partition Labels](11-tham-lam.md#p0763) (Hash Table, String, Two Pointers)
- [1048. Longest String Chain](10-quy-hoach-dong.md#p1048) (Hash Table, String, Two Pointers)
- [2014. Longest Subsequence Repeated k Times](04-xu-ly-chuoi.md#p2014) (Hash Table, String, Two Pointers)
- [3316. Find Maximum Removals From Source String](#p3316) (Hash Table, String, Two Pointers)

---

## <a id="p4001"></a>4001. Aggregate Two Time Series

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers · [Đề bài trên LeetCode](https://leetcode.com/problems/aggregate-two-time-series/) · [Lời giải 4 ngôn ngữ](../../medium/4001-aggregate-two-time-series/) · **[▶ Xem hoạt hình](../../medium/4001-aggregate-two-time-series/animation.html)**

### Bài toán hỏi gì

Có hai chuỗi thời gian, mỗi chuỗi là các cặp `[mốc thời gian, giá trị]` đã sắp tăng dần theo mốc. Ở mỗi mốc xuất hiện trong ít nhất một chuỗi, cộng giá trị của hai chuỗi; chuỗi nào không có mốc đó thì "mượn" giá trị của mốc **kế tiếp** của chính nó, hoặc 0 nếu không còn mốc nào sau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `aggregateTimeSeries(series1: int[][], series2: int[][]) → int[][]`

```text
series1 = [[1, 3], [4, 1]], series2 = [[2, 2], [5, 2]]
→ [[1, 5], [2, 3], [4, 3], [5, 2]]

series1 = [[1, 5], [3, 1]], series2 = [[2, 2]]
→ [[1, 7], [2, 3], [3, 1]]

series1 = [[1, 5]], series2 = [[1000000000, 2]]
→ [[1, 7], [1000000000, 2]]
```

### Giải thích ví dụ

Ở mốc 1, chuỗi thứ hai chưa có mốc này nên mượn giá trị 2 của mốc 2: `3 + 2 = 5`. Ở mốc 2, chuỗi thứ nhất mượn giá trị 1 của mốc 4: `1 + 2 = 3`. Ở mốc 4, chuỗi thứ hai mượn mốc 5: `1 + 2 = 3`. Ở mốc 5, chuỗi thứ nhất không còn mốc nào sau nên góp 0, tổng là 2.

### Giới hạn

- `1 ≤ series1.length, series2.length ≤ 10⁵`
- `series1[i].length = series2[i].length = 2`
- `1 ≤ series1[i][0], series2[i][0] ≤ 10⁹`
- `1 ≤ series1[i][1], series2[i][1] ≤ 10⁹`
- Mỗi chuỗi được sắp xếp tăng nghiêm ngặt theo mốc thời gian `timestamp`

### Cách nghĩ

- **Ngây thơ:** gom mọi mốc vào một tập, sắp xếp, rồi với mỗi mốc tìm nhị phân trong từng chuỗi để biết giá trị cần mượn. Đúng, O((n1 + n2) log), nhưng bỏ phí điều đề cho sẵn: hai chuỗi **đã sắp xếp**.
- **Quan sát then chốt:** khi duyệt các mốc theo thứ tự tăng, "mốc kế tiếp của chuỗi 1 tính từ mốc `t`" chỉ có thể **tiến lên**, không bao giờ lùi. Một con trỏ cho mỗi chuỗi là đủ.
- Đây đúng là bước **trộn (merge)** của merge sort: mỗi lần lấy mốc nhỏ hơn ở hai đầu con trỏ, ghi kết quả, rồi đẩy con trỏ nào có mốc bằng mốc vừa xử lý.
- Điểm tinh tế: con trỏ luôn đứng ở phần tử đầu tiên có mốc **≥** mốc hiện tại. Nếu mốc bằng, đó là giá trị thật; nếu lớn hơn, đó chính là giá trị "mượn" theo đề. Một quy tắc phục vụ cả hai trường hợp.

### Kiến thức cần có trước

- Trộn hai mảng/danh sách đã sắp xếp: [88. Merge Sorted Array](#p0088), [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021).
- Kỹ thuật hai con trỏ trên hai dãy.

### Ý tưởng và sơ đồ

Với `series1 = [[1,3],[4,1]]`, `series2 = [[2,2],[5,2]]`:

```mermaid
flowchart LR
    S["i ở (1,3), j ở (2,2)"] --> A["t = 1: 3 + 2 = 5<br/>i tiến"]
    A --> B["t = 2: i ở (4,1), j ở (2,2)<br/>1 + 2 = 3, j tiến"]
    B --> C["t = 4: 1 + 2 = 3<br/>i hết chuỗi"]
    C --> D["t = 5: 0 + 2 = 2"]
    D --> R(["[[1,5],[2,3],[4,3],[5,2]]"])
```

Mỗi vòng lặp làm đúng một việc theo sơ đồ sau:

```mermaid
flowchart TD
    L{"Còn chuỗi nào chưa hết?"} -- "Không" --> F(["Trả kết quả"])
    L -- "Có" --> T["t = mốc nhỏ nhất dưới hai con trỏ"]
    T --> V["v1 = giá trị dưới i (0 nếu hết)<br/>v2 = giá trị dưới j (0 nếu hết)"]
    V --> W["Ghi [t, v1 + v2]"]
    W --> M["Con trỏ nào có mốc = t thì tiến"]
    M --> L
```

### Các bước giải

1. Đặt `i = j = 0`.
2. Trong khi còn ít nhất một chuỗi chưa duyệt hết:
   - `t` là mốc nhỏ hơn giữa hai phần tử đang trỏ (bỏ qua chuỗi đã hết);
   - lấy giá trị dưới mỗi con trỏ (0 nếu chuỗi đã hết), ghi `[t, tổng]`;
   - tiến mọi con trỏ có mốc bằng `t`.
3. Trả về danh sách thu được, vốn đã tăng dần theo mốc.

### Độ phức tạp

- **Thời gian:** O(n1 + n2), mỗi phần tử được đi qua đúng một lần.
- **Bộ nhớ:** O(n1 + n2) cho kết quả.

### Sau bài này bạn nên biết

- Khi hai dãy đã sắp xếp và ta cần "phần tử kế tiếp ≥ x" cho các `x` tăng dần, hãy nghĩ tới hai con trỏ thay vì tìm nhị phân lặp lại.
- Viết điều kiện chọn mốc cẩn thận khi một chuỗi đã hết: so sánh với phần tử không tồn tại là lỗi kinh điển.
- Mốc trùng nhau phải đẩy **cả hai** con trỏ, nếu không sẽ in một mốc hai lần.
- Tổng hai giá trị tối đa `2 · 10^9`, vẫn vừa kiểu `int` 32 bit (giới hạn khoảng `2.147 · 10^9`), nhưng sát nút: luôn ước lượng trước.

### Bài nâng cao gợi ý

- [88. Merge Sorted Array](#p0088): trộn hai mảng đã sắp xếp tại chỗ, cùng khung hai con trỏ.
- [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021): trộn hai danh sách liên kết, cùng tư duy trên cấu trúc khác.
- [1094. Car Pooling](18-mang-cong-don-va-cay-fenwick.md#p1094): xử lý các sự kiện theo thời gian, bước tiếp theo khi các mốc đến từ nhiều nguồn.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](#p0011) (Array, Two Pointers)
- [15. 3Sum](#p0015) (Array, Two Pointers)
- [16. 3Sum Closest](#p0016) (Array, Two Pointers)
- [18. 4Sum](#p0018) (Array, Two Pointers)
- [26. Remove Duplicates from Sorted Array](#p0026) (Array, Two Pointers)
- [27. Remove Element](#p0027) (Array, Two Pointers)

---

## <a id="p4014"></a>4014. Minimum Total Price After Applying Discounts

**Độ khó:** Trung bình · **Tag:** Array, Two Pointers, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-total-price-after-applying-discounts/) · [Lời giải 4 ngôn ngữ](../../medium/4014-minimum-total-price-after-applying-discounts/) · **[▶ Xem hoạt hình](../../medium/4014-minimum-total-price-after-applying-discounts/animation.html)**

### Bài toán hỏi gì

Có các món hàng với giá cho trước và các phiếu giảm giá theo phần trăm. Mỗi phiếu dùng cho tối đa một món, mỗi món nhận tối đa một phiếu. Tìm tổng tiền phải trả nhỏ nhất (không làm tròn).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minPrice(prices: int[], discounts: int[]) → float`

```text
prices = [10, 30, 21], discounts = [50, 60]
→ 32.5

prices = [100, 70], discounts = [10, 40, 50]
→ 92.0

prices = [7, 3, 9], discounts = [100, 100]
→ 3.0
```

- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Dùng phiếu 60% cho món giá 30, còn 12; dùng phiếu 50% cho món giá 21, còn 10.5; món giá 10 trả đủ. Tổng là `12 + 10.5 + 10 = 32.5`.

### Giới hạn

- `1 ≤ prices.length, discounts.length ≤ 10⁵`
- `1 ≤ prices[i] ≤ 10⁵`
- `1 ≤ discounts[j] ≤ 100`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách gán phiếu cho món: số cách gán bùng nổ theo giai thừa. Hoặc mô hình ghép cặp có trọng số (thuật toán Hungary), quá nặng cho `10^5`.
- **Đổi mục tiêu:** tổng phải trả nhỏ nhất ⇔ **tiền tiết kiệm** lớn nhất. Phiếu `d` đặt lên món giá `p` tiết kiệm `p · d / 100`.
- **Hai nhận xét tham lam:**
  - Dùng càng nhiều phiếu càng tốt: `k = min(số món, số phiếu)`, vì mỗi phiếu đều tiết kiệm được một phần dương.
  - Phiếu lớn nhất nên vào món đắt nhất. Đây là **bất đẳng thức sắp xếp lại** (rearrangement inequality): với hai dãy, tổng các tích lớn nhất khi cả hai cùng sắp theo một chiều. Nếu có cặp "chéo" (phiếu lớn trên món rẻ, phiếu nhỏ trên món đắt), đổi chéo lại chỉ làm tăng tiết kiệm.
- Từ đó `k` phiếu lớn nhất ghép với `k` món đắt nhất, theo thứ tự giảm dần.
- **Tránh sai số:** tính mọi thứ bằng số nguyên theo "phần trăm đồng" (`100 · tổng giá - Σ p · d`), chỉ chia 100 một lần cuối.

### Kiến thức cần có trước

- Sắp xếp và tham lam ghép cặp: [455. Assign Cookies](#p0455).
- Lập luận "đổi chỗ" (exchange argument) để chứng minh tham lam đúng.
- Tránh sai số số thực bằng cách tính trên số nguyên.

### Ý tưởng và sơ đồ

Với `prices = [10, 30, 21]`, `discounts = [50, 60]`:

```mermaid
flowchart LR
    P["Giá giảm dần: 30, 21, 10"] --> M["Ghép: 30 với 60%<br/>21 với 50%<br/>10 không phiếu"]
    D["Phiếu giảm dần: 60, 50"] --> M
    M --> S["Tiết kiệm: 1800 + 1050 = 2850 (phần trăm)"]
    S --> R(["(6100 - 2850) / 100 = 32.5"])
```

Vì sao không ghép chéo:

```mermaid
flowchart TD
    A["p1 > p2, d1 > d2"] --> B["Thẳng: p1·d1 + p2·d2"]
    A --> C["Chéo: p1·d2 + p2·d1"]
    B --> E["Hiệu = (p1 - p2)(d1 - d2) > 0"]
    C --> E
    E --> F(["Ghép thẳng luôn tiết kiệm hơn"])
```

### Các bước giải

1. Sắp giá và phiếu giảm dần.
2. `saved = Σ p[i] · d[i]` với `i < min(số món, số phiếu)` (số nguyên 64 bit).
3. Trả về `(100 · Σ prices - saved) / 100`.

### Độ phức tạp

- **Thời gian:** O(n log n + m log m) cho hai lần sắp xếp.
- **Bộ nhớ:** O(n + m) cho bản sao đã sắp.

### Sau bài này bạn nên biết

- Tối thiểu chi phí ⇔ tối đa phần giảm; đổi mục tiêu thường làm lời giải hiện rõ.
- Bất đẳng thức sắp xếp lại: tổng tích lớn nhất khi hai dãy cùng chiều, nhỏ nhất khi ngược chiều.
- Chứng minh tham lam bằng lập luận đổi chỗ hai phần tử.
- Giữ số nguyên càng lâu càng tốt, chỉ chuyển sang số thực ở bước cuối.

### Bài nâng cao gợi ý

- [1877. Minimize Maximum Pair Sum in Array](#p1877): ghép cặp ngược chiều sau khi sắp xếp, mặt kia của cùng bất đẳng thức.
- [870. Advantage Shuffle](11-tham-lam.md#p0870): ghép hai dãy bằng tham lam có sắp xếp, phức tạp hơn một chút.
- [455. Assign Cookies](#p0455): ghép cặp tham lam hai dãy đã sắp, dạng nhập môn.

### Bài liên quan (cùng tag)

- [455. Assign Cookies](#p0455) (Array, Greedy, Sorting, Two Pointers)
- [581. Shortest Unsorted Continuous Subarray](#p0581) (Array, Greedy, Sorting, Two Pointers)
- [611. Valid Triangle Number](#p0611) (Array, Greedy, Sorting, Two Pointers)
- [826. Most Profit Assigning Work](#p0826) (Array, Greedy, Sorting, Two Pointers)
- [870. Advantage Shuffle](11-tham-lam.md#p0870) (Array, Greedy, Sorting, Two Pointers)
- [881. Boats to Save People](#p0881) (Array, Greedy, Sorting, Two Pointers)

---

## <a id="p4026"></a>4026. Maximum Gap Between Stations

**Độ khó:** Trung bình · **Tag:** Two Pointers, String, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-gap-between-stations/) · [Lời giải 4 ngôn ngữ](../../medium/4026-maximum-gap-between-stations/) · **[▶ Xem hoạt hình](../../medium/4026-maximum-gap-between-stations/animation.html)**

### Bài toán hỏi gì

Có chuỗi kỹ năng của công nhân và chuỗi kỹ năng của các trạm. Mỗi công nhân, theo thứ tự, được gán một trạm cùng chữ cái với chỉ số tăng nghiêm ngặt. Hãy làm cho bước nhảy chỉ số lớn nhất giữa hai công nhân liên tiếp là lớn nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumGap(skill: string, station: string) → int`

```text
skill = "aa", station = "aaaa"
→ 3

skill = "xyz", station = "xyzz"
→ 2

skill = "cbc", station = "cbcdbc"
→ 4
```

### Giải thích ví dụ

Gán công nhân thứ nhất vào trạm 0 và công nhân thứ hai vào trạm 3, cả hai trạm đều là `a`. Bước nhảy là `3 - 0 = 3`, tức là từ trạm đầu tới trạm cuối nên không thể lớn hơn.

### Giới hạn

- `skill.length = n`
- `station.length = m`
- `1 ≤ n ≤ m ≤ 10⁵`
- `skill` và `station` chỉ gồm chữ cái tiếng Anh viết thường
- Đảm bảo luôn có một cách gán hợp lệ cho mọi công nhân

### Cách nghĩ

- **Ngây thơ:** DP trên (công nhân, trạm) là O(n·m), quá lớn với 10^5.
- **Đáp án là một bước nhảy duy nhất:** ta chỉ cần làm **một** khoảng `j_i - j_{i-1}` thật lớn. Vậy xét từng cặp công nhân liên tiếp `i-1`, `i` riêng rẽ.
- Để khoảng đó lớn nhất: đặt công nhân `i-1` **sớm nhất có thể**, công nhân `i` **muộn nhất có thể**.
- **Sớm nhất:** khớp tham lam từ trái (như kiểm tra dãy con, bài [392. Is Subsequence](#p0392)) cho mỗi công nhân vị trí sớm nhất mà các công nhân trước vẫn xếp được. **Muộn nhất:** khớp tham lam từ phải cho mỗi công nhân vị trí muộn nhất mà các công nhân sau vẫn xếp được.
- Ghép phần trái (sớm nhất cho `0..i-1`) với phần phải (muộn nhất cho `i..n-1`) luôn hợp lệ vì `earliest[i-1] < latest[i]` khi có ít nhất một cách gán. Vậy đáp án là `max(latest[i] - earliest[i-1])`.

### Kiến thức cần có trước

- Khớp dãy con tham lam: [392. Is Subsequence](#p0392).
- Kỹ thuật tiền tố/hậu tố: tính thông tin từ hai phía rồi ghép tại điểm cắt.

### Ý tưởng và sơ đồ

Ví dụ `skill = "cbc"`, `station = "cbcdbc"`:

```mermaid
flowchart LR
    subgraph L["khớp từ trái (sớm nhất)"]
        E0["c → 0"] --> E1["b → 1"] --> E2["c → 2"]
    end
    subgraph R["khớp từ phải (muộn nhất)"]
        T2["c → 5"] --> T1["b → 4"] --> T0["c → 2"]
    end
```

```mermaid
flowchart TD
    A["i = 1: latest[1] - earliest[0] = 4 - 0 = 4"] --> M(["max = 4"])
    B["i = 2: latest[2] - earliest[1] = 5 - 1 = 4"] --> M
```

### Các bước giải

1. Quét trái sang phải với con trỏ trạm, ghi `earliest[i]` là trạm đầu tiên khớp `skill[i]`.
2. Quét phải sang trái, ghi `latest[i]` là trạm cuối cùng khớp `skill[i]`.
3. Trả về `max(latest[i] - earliest[i-1])` với `i ≥ 1`, hoặc 0 nếu chỉ một công nhân.

### Độ phức tạp

- **Thời gian:** O(n + m).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi mục tiêu là cực đại của **một** đại lượng cục bộ, hãy cố định vị trí đó rồi tối ưu hai phía độc lập.
- Khớp tham lam từ trái cho vị trí sớm nhất, từ phải cho vị trí muộn nhất; hai mảng này là công cụ chuẩn cho bài dãy con.
- Cần lập luận vì sao ghép hai nửa vẫn hợp lệ (`earliest[i-1] < latest[i]`).

### Bài nâng cao gợi ý

- [392. Is Subsequence](#p0392): khớp tham lam cơ bản.
- [2565. Subsequence With the Minimum Score](#p2565): ghép tiền tố khớp từ trái và hậu tố khớp từ phải.
- [1898. Maximum Number of Removable Characters](08-tim-kiem-nhi-phan.md#p1898): kiểm tra dãy con lặp lại kết hợp tìm nhị phân.

### Bài liên quan (cùng tag)

- [680. Valid Palindrome II](#p0680) (Greedy, String, Two Pointers)
- [763. Partition Labels](11-tham-lam.md#p0763) (Greedy, String, Two Pointers)
- [942. DI String Match](#p0942) (Greedy, String, Two Pointers)
- [1147. Longest Chunked Palindrome Decomposition](04-xu-ly-chuoi.md#p1147) (Greedy, String, Two Pointers)
- [1754. Largest Merge Of Two Strings](04-xu-ly-chuoi.md#p1754) (Greedy, String, Two Pointers)
- [1850. Minimum Adjacent Swaps to Reach the Kth Smallest Number](05-toan-va-bit.md#p1850) (Greedy, String, Two Pointers)

---

## <a id="p4030"></a>4030. Check ASCII Palindromic

**Độ khó:** Dễ · **Tag:** Two Pointers, String, Bit Manipulation · [Đề bài trên LeetCode](https://leetcode.com/problems/check-ascii-palindromic/) · [Lời giải 4 ngôn ngữ](../../easy/4030-check-ascii-palindromic/) · **[▶ Xem hoạt hình](../../easy/4030-check-ascii-palindromic/animation.html)**

### Bài toán hỏi gì

Thay mỗi chữ cái trong chuỗi bằng mã ASCII 8 bit của nó (giữ số 0 đầu), nối lại thành một chuỗi nhị phân. Hỏi chuỗi nhị phân đó có phải palindrome không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isPalindromic(s: string) → bool`

```text
s = "ff"
→ true

s = "leet"
→ false

s = "a"
→ false
```

### Giải thích ví dụ

Chữ `f` có mã 102, viết 8 bit là `01100110`, đọc xuôi hay ngược đều giống nhau. Ghép hai lần chuỗi này lại vẫn là chuỗi đối xứng nên trả về `true`. Còn `a` có mã `01100001`, đọc ngược thành `10000110` nên trả về `false`.

### Giới hạn

- `1 ≤ s.length ≤ 100`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** dựng chuỗi `8n` bit rồi kiểm tra palindrome: đúng và đủ nhanh, nhưng có cách nhìn gọn hơn.
- **Câu hỏi then chốt:** lật ngược toàn bộ chuỗi bit làm gì với từng byte? Nó đảo **thứ tự các byte** và đồng thời đảo **thứ tự bit trong mỗi byte**. Vậy chuỗi bit là palindrome khi và chỉ khi với mọi `i`, byte của `s[i]` bằng byte **đảo bit** của `s[n-1-i]`.
- Với chữ ở giữa (độ dài lẻ), byte của nó phải tự đối xứng.
- Dùng hai con trỏ như kiểm tra palindrome thông thường, chỉ thay phép so sánh ký tự bằng so sánh "byte với byte đảo".

### Kiến thức cần có trước

- Palindrome và hai con trỏ: [125. Valid Palindrome](#p0125).
- Đảo bit trong một số nguyên: [190. Reverse Bits](05-toan-va-bit.md#p0190).

### Ý tưởng và sơ đồ

Ví dụ `s = "ff"`: `f` = 102 = `01100110`, đảo bit vẫn là `01100110`, nên khớp.

```mermaid
flowchart LR
    A["s[0] = f<br/>01100110"] -- "so với đảo bit của s[1]" --> B["đảo(01100110) = 01100110"]
    B --> R(["bằng nhau: true"])
```

```mermaid
flowchart TD
    I["i = 0, j = n - 1"] --> C{"i ≤ j?"}
    C -- "Không" --> T(["true"])
    C -- "Có" --> D{"code(s[i]) = reverse8(code(s[j]))?"}
    D -- "Không" --> F(["false"])
    D -- "Có" --> M["i++, j--"]
    M --> C
```

### Các bước giải

1. Hai con trỏ `i` từ đầu, `j` từ cuối.
2. Khi `i ≤ j`: nếu mã của `s[i]` khác mã đảo 8 bit của `s[j]` thì trả về false; ngược lại dịch hai con trỏ.
3. Trả về true.

### Độ phức tạp

- **Thời gian:** O(n) (mỗi lần đảo bit tốn 8 bước).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Đảo một chuỗi được ghép từ các khối = đảo thứ tự khối **và** đảo bên trong mỗi khối.
- Điều kiện `i ≤ j` (không phải `i < j`) để kiểm tra cả phần tử giữa khi nó phải tự đối xứng.
- Đảo bit cố định độ rộng: lặp đúng 8 lần, không dừng khi số về 0.

### Bài nâng cao gợi ý

- [190. Reverse Bits](05-toan-va-bit.md#p0190): đảo bit 32 bit.
- [9. Palindrome Number](05-toan-va-bit.md#p0009) Palindrome Number: palindrome trên chữ số thay vì ký tự.
- [125. Valid Palindrome](#p0125): hai con trỏ trên chuỗi.

### Bài liên quan (cùng tag)

- [3750. Minimum Number of Flips to Reverse Binary String](04-xu-ly-chuoi.md#p3750) (Bit Manipulation, String, Two Pointers)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String, Two Pointers)
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028) (String, Two Pointers)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, String)
- [125. Valid Palindrome](#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](#p0151) (String, Two Pointers)
