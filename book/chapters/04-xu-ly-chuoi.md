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

- [647. Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/): đếm số đoạn palindrome; cùng cách mở rộng từ tâm, mỗi bước mở rộng là một đoạn.
- [516. Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/): dãy con (không liên tiếp) nên phải dùng quy hoạch động.
- [214. Shortest Palindrome](#p0214): thêm ký tự vào đầu chuỗi; giải đẹp bằng bảng LPS của KMP ([28. Find the Index of the First Occurrence in a String](#p0028)).
- [131. Palindrome Partitioning](09-quay-lui.md#p0131): chia chuỗi thành các palindrome, kết hợp quay lui với bảng palindrome.

### Bài liên quan (cùng tag)

- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [28. Find the Index of the First Occurrence in a String](#p0028) (String, Two Pointers)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming, Two Pointers)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, String)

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

- [498. Diagonal Traverse](https://leetcode.com/problems/diagonal-traverse/): duyệt ma trận theo đường chéo, đổi hướng ở biên, cùng tư duy mô phỏng.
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
- [468. Validate IP Address](https://leetcode.com/problems/validate-ip-address/): thêm một bài phân tích định dạng với nhiều trường hợp biên.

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

- [459. Repeated Substring Pattern](https://leetcode.com/problems/repeated-substring-pattern/): dùng `lps[m-1]` để biết chuỗi có lặp từ một khối nhỏ hơn không.
- [1392. Longest Happy Prefix](https://leetcode.com/problems/longest-happy-prefix/): đáp án chính là `lps` của phần tử cuối.
- [214. Shortest Palindrome](#p0214): chạy hàm tiền tố trên `s + '#' + reverse(s)`.
- [686. Repeated String Match](https://leetcode.com/problems/repeated-string-match/): lặp văn bản đủ số lần rồi tìm mẫu, kết hợp với so khớp nhanh.

### Bài liên quan (cùng tag)

- [214. Shortest Palindrome](#p0214) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Boyer–Moore String-Search Algorithm, String, Z Algorithm)
- [5. Longest Palindromic Substring](#p0005) (String, Two Pointers)
- [125. Valid Palindrome](02-hai-con-tro.md#p0125) (String, Two Pointers)
- [151. Reverse Words in a String](02-hai-con-tro.md#p0151) (String, Two Pointers)
- [165. Compare Version Numbers](02-hai-con-tro.md#p0165) (String, Two Pointers)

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

- [443. String Compression](https://leetcode.com/problems/string-compression/): run-length encoding tại chỗ trên mảng ký tự, chỉ dùng O(1) bộ nhớ thêm.
- [1531. String Compression II](https://leetcode.com/problems/string-compression-ii/): được xóa tối đa k ký tự để chuỗi nén ngắn nhất; cần quy hoạch động.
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

- [415. Add Strings](https://leetcode.com/problems/add-strings/): phép cộng số lớn dạng chuỗi, nền tảng trước khi nhân.
- [67. Add Binary](#p0067): cộng nhị phân theo cột, cùng mẫu số nhớ.
- [989. Add to Array-Form of Integer](https://leetcode.com/problems/add-to-array-form-of-integer/): cộng một số vào mảng chữ số, xử lý số nhớ kéo dài.
- [66. Plus One](01-mang-va-bang-bam.md#p0066): cộng 1 vào mảng chữ số, phiên bản đơn giản nhất của số nhớ.

### Bài liên quan (cùng tag)

- [67. Add Binary](#p0067) (Math, Simulation, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [68. Text Justification](#p0068) (Simulation, String)
- [166. Fraction to Recurring Decimal](05-toan-va-bit.md#p0166) (Math, String)
- [168. Excel Sheet Column Title](05-toan-va-bit.md#p0168) (Math, String)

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
- [557. Reverse Words in a String III](https://leetcode.com/problems/reverse-words-in-a-string-iii/): đảo ký tự trong từng từ, dùng cùng kỹ thuật tìm biên của từ.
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
- [468. Validate IP Address](https://leetcode.com/problems/validate-ip-address/): kiểm tra hai định dạng IPv4 và IPv6 với nhiều quy tắc nhỏ.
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

- [415. Add Strings](https://leetcode.com/problems/add-strings/): cùng bài nhưng hệ 10.
- [43. Multiply Strings](#p0043): nhân hai số dạng chuỗi, mở rộng mẫu số nhớ sang phép nhân.
- [371. Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/): cộng hai số không dùng `+`, chỉ dùng XOR (tổng không nhớ) và AND dịch trái (số nhớ).
- [989. Add to Array-Form of Integer](https://leetcode.com/problems/add-to-array-form-of-integer/): cộng một số nguyên vào mảng chữ số.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](#p0043) (Math, Simulation, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [29. Divide Two Integers](05-toan-va-bit.md#p0029) (Bit Manipulation, Math)
- [68. Text Justification](#p0068) (Simulation, String)
- [89. Gray Code](05-toan-va-bit.md#p0089) (Bit Manipulation, Math)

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

- [1592. Rearrange Spaces Between Words](https://leetcode.com/problems/rearrange-spaces-between-words/): phiên bản một dòng của bước chia dấu cách, dư dồn về cuối.
- [6. Zigzag Conversion](#p0006): một bài mô phỏng bố trí chuỗi khác.
- [58. Length of Last Word](#p0058): bài dễ về tách từ và xử lý dấu cách.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [43. Multiply Strings](#p0043) (Simulation, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, String)
- [54. Spiral Matrix](12-ma-tran-khoang-mo-phong.md#p0054) (Array, Simulation)
- [59. Spiral Matrix II](12-ma-tran-khoang-mo-phong.md#p0059) (Array, Simulation)
- [67. Add Binary](#p0067) (Simulation, String)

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

- [1392. Longest Happy Prefix](https://leetcode.com/problems/longest-happy-prefix/): chính là giá trị cuối của hàm thất bại, luyện KMP thuần túy.
- [459. Repeated Substring Pattern](https://leetcode.com/problems/repeated-substring-pattern/): dùng hàm thất bại để phát hiện chu kỳ của chuỗi.
- [336. Palindrome Pairs](https://leetcode.com/problems/palindrome-pairs/): ghép hai từ thành palindrome, phải xét tiền tố và hậu tố đối xứng của từng từ.
- [647. Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/): đếm mọi đoạn đối xứng, cửa ngõ vào thuật toán Manacher.

### Bài liên quan (cùng tag)

- [28. Find the Index of the First Occurrence in a String](#p0028) (Knuth–Morris–Pratt Algorithm, String, String Matching, Z Algorithm)
- [187. Repeated DNA Sequences](01-mang-va-bang-bam.md#p0187) (Hash Function, Rolling Hash, String, Z Algorithm)
- [5. Longest Palindromic Substring](#p0005) (Manacher, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [6. Zigzag Conversion](#p0006) (String)
- [8. String to Integer (atoi)](#p0008) (String)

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
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
