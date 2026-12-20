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
- [190. Reverse Bits](https://leetcode.com/problems/reverse-bits/): đảo theo bit thay vì theo chữ số thập phân.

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
- [234. Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/): cùng ý tưởng "đảo nửa sau rồi so", nhưng trên danh sách liên kết.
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
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)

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
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)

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
- [7. Reverse Integer](#p0007) (Math)
- [9. Palindrome Number](#p0009) (Math)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math)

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
- [191. Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/): thao tác bit cơ bản, đếm số bit 1.

### Bài liên quan (cùng tag)

- [29. Divide Two Integers](#p0029) (Bit Manipulation, Math)
- [67. Add Binary](04-xu-ly-chuoi.md#p0067) (Bit Manipulation, Math)
- [78. Subsets](09-quay-lui.md#p0078) (Backtracking, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Backtracking, Bit Manipulation)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [7. Reverse Integer](#p0007) (Math)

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
- XOR cả mảng còn cho biết **XOR của hai số lẻ loi** khi có hai số như vậy; từ đó tách chúng ra bằng một bit khác nhau ([260. Single Number III](https://leetcode.com/problems/single-number-iii/)).

### Bài nâng cao gợi ý

- [137. Single Number II](#p0137): mọi số xuất hiện ba lần trừ một; XOR không còn đủ, cần đếm bit modulo 3.
- [260. Single Number III](https://leetcode.com/problems/single-number-iii/): có hai số lẻ loi; XOR toàn mảng rồi chia nhóm theo một bit khác nhau.
- [268. Missing Number](https://leetcode.com/problems/missing-number/): XOR các chỉ số với các giá trị để tìm số bị thiếu.
- [389. Find the Difference](https://leetcode.com/problems/find-the-difference/): cùng mẹo XOR, áp dụng trên ký tự của hai chuỗi.

### Bài liên quan (cùng tag)

- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Array, Bit Manipulation)
- [137. Single Number II](#p0137) (Array, Bit Manipulation)
- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)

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
- [260. Single Number III](https://leetcode.com/problems/single-number-iii/): hai số lẻ loi, mỗi số khác xuất hiện hai lần.
- [191. Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/): luyện thao tác đếm bit cơ bản.
- [29. Divide Two Integers](#p0029): một bài khác cần tư duy theo từng bit và cẩn thận với bit dấu.

### Bài liên quan (cùng tag)

- [78. Subsets](09-quay-lui.md#p0078) (Array, Bit Manipulation)
- [90. Subsets II](09-quay-lui.md#p0090) (Array, Bit Manipulation)
- [136. Single Number](#p0136) (Array, Bit Manipulation)
- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array)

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

- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array, Hash Table)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Hash Table)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Hash Table)
- [41. First Missing Positive](01-mang-va-bang-bam.md#p0041) (Array, Hash Table)
