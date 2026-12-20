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
- [371. Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/): cộng hai số chỉ bằng phép bit, cũng phải để ý số âm và tràn.

### Bài liên quan (cùng tag)

- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)
- [89. Gray Code](#p0089) (Bit Manipulation, Math)
- [231. Power of Two](#p0231) (Bit Manipulation, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Bit Manipulation, Math)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)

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

- [372. Super Pow](https://leetcode.com/problems/super-pow/): lũy thừa theo modulo với số mũ rất lớn cho dưới dạng mảng chữ số.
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

- [1238. Circular Permutation in Binary Representation](https://leetcode.com/problems/circular-permutation-in-binary-representation/): mã Gray bắt đầu từ một số cho trước; XOR cả dãy với số đó.
- [78. Subsets](09-quay-lui.md#p0078): liệt kê mọi tập con; có thể dùng mặt nạ bit hoặc thứ tự mã Gray.
- [338. Counting Bits](https://leetcode.com/problems/counting-bits/): một bài quy hoạch động nhỏ dựa trên quan hệ giữa `i` và `i >> 1`.
- [191. Number of 1 Bits](#p0191): thao tác bit cơ bản, đếm số bit 1.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)
- [78. Subsets](09-quay-lui.md#p0078) (Backtracking, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Backtracking, Bit Manipulation)
- [231. Power of Two](#p0231) (Bit Manipulation, Math)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Bit Manipulation, Math)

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
- [389. Find the Difference](https://leetcode.com/problems/find-the-difference/): cùng mẹo XOR, áp dụng trên ký tự của hai chuỗi.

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

- [1232. Check If It Is a Straight Line](https://leetcode.com/problems/check-if-it-is-a-straight-line/): phiên bản dễ, kiểm tra mọi điểm có thẳng hàng không bằng tích chéo.
- [447. Number of Boomerangs](https://leetcode.com/problems/number-of-boomerangs/): cùng mẫu "cố định một điểm, đếm bằng bảng băm", nhưng nhóm theo khoảng cách.
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049): một bài khác cần tìm **biểu diễn chuẩn** làm khóa băm cho các phần tử tương đương.

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Hash Table, Math)
- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array, Hash Table)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)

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
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [30. Substring with Concatenation of All Words](03-cua-so-truot.md#p0030) (Hash Table, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)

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
- [405. Convert a Number to Hexadecimal](https://leetcode.com/problems/convert-a-number-to-hexadecimal/): đổi sang cơ số 16, thêm xử lý số âm bằng bù hai.
- [504. Base 7](https://leetcode.com/problems/base-7/): luyện lại mẫu đổi cơ số với số âm và số 0.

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

- [793. Preimage Size of Factorial Zeroes Function](https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/): chiều ngược lại, có bao nhiêu `x` để `x!` có đúng K số 0 cuối; kết hợp hàm của bài này với tìm kiếm nhị phân.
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
- [338. Counting Bits](https://leetcode.com/problems/counting-bits/): đếm bit cho mọi số từ 0 đến n, nối thao tác bit với quy hoạch động.
- [7. Reverse Integer](#p0007): cùng ý "rút ra một đầu, đẩy vào đầu kia" nhưng với chữ số thập phân và có kiểm tra tràn số.

### Bài liên quan (cùng tag)

- [191. Number of 1 Bits](#p0191) (Bit Manipulation, Divide and Conquer)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Divide and Conquer)
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023) (Divide and Conquer)
- [29. Divide Two Integers](#p0029) (Bit Manipulation)
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (Divide and Conquer)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation)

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
- [338. Counting Bits](https://leetcode.com/problems/counting-bits/): đếm bit cho mọi số từ 0 tới n; `bits[i] = bits[i & (i - 1)] + 1` là quy hoạch động dựa đúng trên mẹo này.
- [461. Hamming Distance](https://leetcode.com/problems/hamming-distance/): XOR hai số rồi đếm bit 1.
- [201. Bitwise AND of Numbers Range](#p0201): cũng dùng `n & (n - 1)` để "gọt" bit thấp cho tới khi gặp tiền tố chung.

### Bài liên quan (cùng tag)

- [190. Reverse Bits](#p0190) (Bit Manipulation, Divide and Conquer)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Divide and Conquer)
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023) (Divide and Conquer)
- [29. Divide Two Integers](#p0029) (Bit Manipulation)
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (Divide and Conquer)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation)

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
- [338. Counting Bits](https://leetcode.com/problems/counting-bits/): kết hợp quan sát về bit với quy hoạch động.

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
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math)
- [149. Max Points on a Line](#p0149) (Hash Table, Math)
- [160. Intersection of Two Linked Lists](06-danh-sach-lien-ket.md#p0160) (Hash Table, Two Pointers)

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
- [1175. Prime Arrangements](https://leetcode.com/problems/prime-arrangements/): dùng chính phép đếm số nguyên tố của bài này rồi kết hợp tổ hợp.

### Bài liên quan (cùng tag)

- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](#p0149) (Array, Math)
- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150) (Array, Math)
- [189. Rotate Array](02-hai-con-tro.md#p0189) (Array, Math)
- [258. Add Digits](#p0258) (Math, Number Theory)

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

- [836. Rectangle Overlap](https://leetcode.com/problems/rectangle-overlap/): chỉ hỏi hai hình có giao (với diện tích dương) không, dùng đúng điều kiện `w > 0 và h > 0`.
- [850. Rectangle Area II](https://leetcode.com/problems/rectangle-area-ii/): hợp của nhiều hình chữ nhật; cần nén tọa độ hoặc quét đường.
- [391. Perfect Rectangle](https://leetcode.com/problems/perfect-rectangle/): kiểm tra nhiều hình nhỏ có ghép khít thành một hình lớn không.

### Bài liên quan (cùng tag)

- [149. Max Points on a Line](#p0149) (Geometry, Math)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)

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
- [342. Power of Four](https://leetcode.com/problems/power-of-four/): thêm điều kiện bit 1 duy nhất phải nằm ở vị trí chẵn.
- [326. Power of Three](https://leetcode.com/problems/power-of-three/): không còn mẹo nhị phân, phải nghĩ cách khác (chia liên tục hoặc dùng ước của lũy thừa 3 lớn nhất).
- [338. Counting Bits](https://leetcode.com/problems/counting-bits/): đếm bit 1 cho mọi số từ 0 đến n bằng quy hoạch động trên bit.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [50. Pow(x, n)](#p0050) (Math, Recursion)
- [60. Permutation Sequence](#p0060) (Math, Recursion)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)
- [89. Gray Code](#p0089) (Bit Manipulation, Math)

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
- [357. Count Numbers with Unique Digits](https://leetcode.com/problems/count-numbers-with-unique-digits/): đếm số có các chữ số khác nhau bằng tổ hợp theo từng vị trí.
- [902. Numbers At Most N Given Digit Set](https://leetcode.com/problems/numbers-at-most-n-given-digit-set/): digit DP đầy đủ, bám sát giới hạn `n` theo từng chữ số.
- [600. Non-negative Integers without Consecutive Ones](https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/): cùng tư duy nhưng trên các bit nhị phân.

### Bài liên quan (cùng tag)

- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Math, Recursion)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Dynamic Programming, Recursion)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Recursion)
- [50. Pow(x, n)](#p0050) (Math, Recursion)
- [60. Permutation Sequence](#p0060) (Math, Recursion)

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
- [1945. Sum of Digits of String After Convert](https://leetcode.com/problems/sum-of-digits-of-string-after-convert/): cộng chữ số lặp k lần, luyện phần mô phỏng.
- [263. Ugly Number](#p0263): một bài số học khác về cấu trúc thừa số của số nguyên.

### Bài liên quan (cùng tag)

- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, Simulation)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Math, Simulation)
- [204. Count Primes](#p0204) (Math, Number Theory)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)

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
- [645. Set Mismatch](https://leetcode.com/problems/set-mismatch/): một số bị lặp và một số bị thiếu; có thể giải bằng đúng mẹo tách theo bit của bài này.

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
- [313. Super Ugly Number](https://leetcode.com/problems/super-ugly-number/): tổng quát hóa với danh sách thừa số nguyên tố tùy ý.
- [326. Power of Three](https://leetcode.com/problems/power-of-three/): trường hợp riêng chỉ cho phép một thừa số.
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

- [1025. Divisor Game](https://leetcode.com/problems/divisor-game/): lại một trò chơi có lời giải bằng tính chẵn lẻ, tìm ra qua bảng T/B.
- [877. Stone Game](https://leetcode.com/problems/stone-game/): minimax trên mảng; có lời giải DP và cả lời giải toán học.
- [464. Can I Win](https://leetcode.com/problems/can-i-win/): trò chơi không có công thức đóng, cần minimax với ghi nhớ trên bitmask.
- [1510. Stone Game IV](https://leetcode.com/problems/stone-game-iv/): bốc số chính phương, bảng T/B tính bằng DP.

### Bài liên quan (cùng tag)

- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math)
- [29. Divide Two Integers](#p0029) (Math)
