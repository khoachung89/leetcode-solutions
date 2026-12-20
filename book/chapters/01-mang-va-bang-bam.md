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

- [167. Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/): cùng bài nhưng mảng đã sắp xếp, giải bằng hai con trỏ.
- [15. 3Sum](02-hai-con-tro.md#p0015): tìm bộ ba có tổng bằng 0; cố định một phần tử rồi đưa về bài toán hai số.
- [560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/): cùng mẫu "phần bù", nhưng áp dụng trên tổng tiền tố.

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
- [273. Integer to English Words](https://leetcode.com/problems/integer-to-english-words/): cùng tinh thần bảng tra theo từng nhóm chữ số, nhưng nhiều trường hợp hơn.
- [322. Coin Change](https://leetcode.com/problems/coin-change/): khi tham lam theo mệnh giá không còn đúng, cần quy hoạch động.

### Bài liên quan (cùng tag)

- [13. Roman to Integer](#p0013) (Hash Table, Math, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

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
- [273. Integer to English Words](https://leetcode.com/problems/integer-to-english-words/): bài chuyển đổi số sang chữ, phức tạp hơn về trường hợp.

### Bài liên quan (cùng tag)

- [12. Integer to Roman](#p0012) (Hash Table, Math, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
- [49. Group Anagrams](#p0049) (Hash Table, String)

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

- [208. Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/): cấu trúc dữ liệu chuyên cho các câu hỏi về tiền tố.
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028): tìm một chuỗi trong chuỗi khác, cũng so sánh từng ký tự nhưng ở mọi vị trí bắt đầu.
- [720. Longest Word in Dictionary](https://leetcode.com/problems/longest-word-in-dictionary/): kết hợp trie với tìm từ dài nhất dựng được từng chữ một.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String, Trie)
- [49. Group Anagrams](#p0049) (Array, String)
- [68. Text Justification](04-xu-ly-chuoi.md#p0068) (Array, String)
- [79. Word Search](09-quay-lui.md#p0079) (Array, String)
- [1. Two Sum](#p0001) (Array)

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
- [1. Two Sum](#p0001) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Matrix)
- [49. Group Anagrams](#p0049) (Array, Hash Table)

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

- [268. Missing Number](https://leetcode.com/problems/missing-number/): dạng dễ hơn, mảng chứa `0..n` thiếu đúng một số; có thể dùng tổng hoặc XOR.
- [448. Find All Numbers Disappeared in an Array](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/): cùng ý "mảng làm bảng băm", tìm mọi số bị thiếu.
- [442. Find All Duplicates in an Array](https://leetcode.com/problems/find-all-duplicates-in-an-array/): đánh dấu tại chỗ để tìm các số xuất hiện hai lần.
- [287. Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/): không được sửa mảng; nhìn mảng như danh sách liên kết và tìm chu trình.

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

- [242. Valid Anagram](https://leetcode.com/problems/valid-anagram/): bài nền, kiểm tra hai từ có là anagram không bằng đếm tần suất.
- [438. Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/): tìm mọi vị trí anagram bằng cửa sổ trượt và bộ đếm 26 chữ.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String)
- [1. Two Sum](#p0001) (Array, Hash Table)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](#p0012) (Hash Table, String)
- [13. Roman to Integer](#p0013) (Hash Table, String)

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
- [415. Add Strings](https://leetcode.com/problems/add-strings/): cộng hai số thập phân dạng chuỗi tổng quát.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [1. Two Sum](#p0001) (Array)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)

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

- [289. Game of Life](https://leetcode.com/problems/game-of-life/): cập nhật ma trận tại chỗ, mã hóa cả trạng thái cũ và mới trong cùng một ô.
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048): xoay ma trận tại chỗ, một bài khác về thao tác ma trận không dùng bộ nhớ phụ.
- [36. Valid Sudoku](#p0036): dấu hiệu theo hàng, cột và khối, nhưng được phép dùng bộ nhớ riêng.

### Bài liên quan (cùng tag)

- [36. Valid Sudoku](#p0036) (Array, Hash Table, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table, Matrix)
- [1. Two Sum](#p0001) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Matrix)
- [49. Group Anagrams](#p0049) (Array, Hash Table)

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

- Tập băm và tra cứu O(1) trung bình ([1. Two Sum](#p0001), [217. Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)).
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
- [547. Number of Provinces](https://leetcode.com/problems/number-of-provinces/): luyện Union-Find, cách thứ hai để gom các giá trị liên tiếp.
- [674. Longest Continuous Increasing Subsequence](https://leetcode.com/problems/longest-continuous-increasing-subsequence/): dãy tăng liên tiếp theo vị trí trong mảng, phân biệt với bài này.

### Bài liên quan (cùng tag)

- [1. Two Sum](#p0001) (Array, Hash Table)
- [36. Valid Sudoku](#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](#p0041) (Array, Hash Table)
- [49. Group Anagrams](#p0049) (Array, Hash Table)
- [73. Set Matrix Zeroes](#p0073) (Array, Hash Table)
