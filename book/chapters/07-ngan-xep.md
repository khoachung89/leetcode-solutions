# Chương 7. Ngăn xếp và ngăn xếp đơn điệu

Ngăn xếp (stack) là cấu trúc "vào sau, ra trước" (LIFO): chỉ thao tác ở **đỉnh**, gồm đẩy vào (push), lấy ra (pop) và xem đỉnh (peek), mỗi thao tác O(1). Nghe đơn giản, nhưng ngăn xếp là câu trả lời tự nhiên cho mọi bài toán mà **thứ việc mở ra gần nhất phải được đóng lại trước**: dấu ngoặc lồng nhau, thư mục cha/con, lời gọi hàm, biểu thức.

Biến thể quan trọng thứ hai là **ngăn xếp đơn điệu** (monotonic stack): ngăn xếp mà các phần tử luôn tăng (hoặc luôn giảm) từ đáy lên đỉnh. Nó trả lời câu hỏi "phần tử gần nhất bên trái/phải lớn hơn hoặc nhỏ hơn tôi là ai?" cho **mọi** phần tử chỉ trong một lượt.

## Kiến thức nền

- **Trong code:** Python dùng `list` với `append`/`pop`/`[-1]`; JS/TS dùng mảng với `push`/`pop`/`at(-1)`; C# dùng `Stack<T>` với `Push`/`Pop`/`Peek`.
- **Lưu giá trị hay lưu chỉ số?** Lưu **chỉ số** khi cần tính độ dài, khoảng cách hay chiều rộng; giá trị luôn lấy lại được từ chỉ số.
- **Phân tích khấu hao:** dù có vòng `while` lồng trong vòng `for`, mỗi phần tử được đẩy vào và lấy ra tối đa một lần, nên tổng chi phí vẫn là O(n).
- **Lính canh (sentinel):** đặt sẵn một phần tử giả ở đáy ngăn xếp (như chỉ số `-1`) hoặc thêm một phần tử giả ở cuối dãy (như cột cao 0) để không phải xử lý riêng ngăn xếp rỗng hay phần dư cuối cùng.

## Các mẫu tư duy thường gặp

1. **Ghép cặp mở/đóng:** gặp ký hiệu mở thì đẩy vào, gặp ký hiệu đóng thì đỉnh phải là đối tác của nó. Dùng cho dấu ngoặc, thẻ HTML, khối lệnh.
2. **Ngăn xếp chỉ số để đo độ dài:** đỉnh ngăn xếp cho biết "điểm bắt đầu" của đoạn hợp lệ đang xét, nên độ dài là `i - đỉnh`.
3. **Mô phỏng đi vào / đi ra:** đường dẫn thư mục, lịch sử duyệt web, thao tác hoàn tác: tiến một cấp là push, lùi một cấp là pop. Nội dung ngăn xếp chính là trạng thái hiện tại.
4. **Ngăn xếp đơn điệu:** giữ ngăn xếp tăng (hoặc giảm); khi phần tử mới phá vỡ thứ tự, các phần tử bị lấy ra vừa **tìm thấy biên phải** của chúng, và phần tử nằm ngay dưới là **biên trái**.
5. **Đưa bài 2D về nhiều bài 1D:** cố định một hàng làm "đáy", tích lũy chiều cao theo cột, rồi giải bài 1D bằng ngăn xếp đơn điệu cho từng hàng.

```mermaid
flowchart TD
    P["Bài toán có cấu trúc lồng nhau<br/>hoặc hỏi về phần tử gần nhất?"] --> Q1{"Có cặp mở/đóng<br/>phải khớp nhau?"}
    Q1 -- "Có, chỉ cần đúng/sai" --> M1["Ngăn xếp ký hiệu mở"]
    Q1 -- "Có, cần độ dài đoạn hợp lệ" --> M2["Ngăn xếp chỉ số + lính canh"]
    Q1 -- "Không" --> Q2{"Có thao tác tiến/lùi một cấp<br/>trên một trạng thái?"}
    Q2 -- "Có" --> M3["Mô phỏng bằng ngăn xếp:<br/>tiến = push, lùi = pop"]
    Q2 -- "Không" --> Q3{"Với mỗi phần tử, cần phần tử<br/>gần nhất lớn hơn / nhỏ hơn?"}
    Q3 -- "Có" --> M4["Ngăn xếp đơn điệu"]
    Q3 -- "Không" --> Q4{"Lưới 2D, tìm hình chữ nhật?"}
    Q4 -- "Có" --> M5["Mỗi hàng thành một histogram,<br/>rồi dùng ngăn xếp đơn điệu"]
    Q4 -- "Không" --> O["Xem các chương khác"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 20 | [Valid Parentheses](#p0020) | Dễ | Stack of open brackets, matched against each closer |
| 32 | [Longest Valid Parentheses](#p0032) | Khó | Stack of indices with a sentinel marking the last unmatched position |
| 71 | [Simplify Path](#p0071) | Trung bình | Split on slashes and keep a stack of directory names |
| 84 | [Largest Rectangle in Histogram](#p0084) | Khó | Increasing monotonic stack; each popped bar's width runs between its smaller neighbours |
| 85 | [Maximal Rectangle](#p0085) | Khó | Row-by-row column heights, then largest rectangle in a histogram per row |
| 150 | [Evaluate Reverse Polish Notation](#p0150) | Trung bình | Operand stack: pop two on each operator |
| 224 | [Basic Calculator](#p0224) | Khó | Running sum with a stack saving (result, sign) at each parenthesis |
| 227 | [Basic Calculator II](#p0227) | Trung bình | One pass keeping the pending term instead of a stack |

---

## <a id="p0020"></a>20. Valid Parentheses

**Độ khó:** Dễ · **Tag:** String, Stack, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/valid-parentheses/) · [Lời giải 4 ngôn ngữ](../../easy/0020-valid-parentheses/)

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm sáu ký tự `()[]{}`, kiểm tra xem các dấu ngoặc có cân bằng đúng cách không: mỗi dấu mở được đóng bởi dấu đóng **cùng loại**, và các cặp lồng vào nhau chứ không đan chéo nhau.

### Cách nghĩ

- **Ngây thơ 1:** đếm số dấu mở và đóng của từng loại. Sai: `([)]` có số lượng cân bằng nhưng các cặp đan chéo nhau.
- **Ngây thơ 2:** lặp đi lặp lại việc xóa các cặp liền nhau `()`, `[]`, `{}` cho tới khi không xóa được nữa; chuỗi hợp lệ nếu cuối cùng rỗng. Đúng, nhưng có thể mất O(n²).
- **Câu hỏi mở khóa:** khi gặp một dấu đóng, nó **phải** khớp với dấu mở nào? Với dấu mở **gần nhất mà chưa được đóng**. Đó là "vào sau, ra trước": đúng định nghĩa của ngăn xếp.
- Vậy chỉ cần đẩy dấu mở vào ngăn xếp; gặp dấu đóng thì lấy đỉnh ra và kiểm tra có cùng loại không. Thực chất đây là cách ngây thơ 2 nhưng làm thông minh: ngăn xếp luôn giữ phần "chưa xóa được" của chuỗi.

### Kiến thức cần có trước

- Ngăn xếp và ba thao tác push, pop, peek.
- Bảng tra (dictionary) để ánh xạ dấu đóng về dấu mở tương ứng.

### Ý tưởng và sơ đồ

Ví dụ `{[()]}` (hợp lệ) và `([)]` (không hợp lệ):

```mermaid
flowchart LR
    subgraph OK["Chuỗi {[()]}"]
        A1["{ : đẩy<br/>[{]"] --> A2["[ : đẩy<br/>[{, []"] --> A3["( : đẩy<br/>[{, [, (]"] --> A4[") : lấy ( khớp"] --> A5["] : lấy [ khớp"] --> A6["} : lấy { khớp<br/>ngăn xếp rỗng: hợp lệ"]
    end
    subgraph BAD["Chuỗi ([)]"]
        B1["( : đẩy"] --> B2["[ : đẩy"] --> B3[") : lấy [ không khớp<br/>không hợp lệ"]
    end
```

Có ba cách một chuỗi trở nên không hợp lệ, và lời giải phải bắt cả ba:

```mermaid
flowchart TD
    C["Đọc ký tự ch"] --> Q1{"ch là dấu mở?"}
    Q1 -- "Có" --> PUSH["Đẩy ch vào ngăn xếp"] --> C
    Q1 -- "Không" --> Q2{"Ngăn xếp rỗng?"}
    Q2 -- "Có" --> F1(["Sai: dấu đóng thừa"])
    Q2 -- "Không" --> Q3{"Đỉnh lấy ra là đối tác của ch?"}
    Q3 -- "Không" --> F2(["Sai: đóng nhầm loại / đan chéo"])
    Q3 -- "Có" --> C
    C -- "hết chuỗi" --> Q4{"Ngăn xếp rỗng?"}
    Q4 -- "Không" --> F3(["Sai: còn dấu mở chưa đóng"])
    Q4 -- "Có" --> T(["Hợp lệ"])
```

### Các bước giải

1. Tạo bảng ánh xạ dấu đóng → dấu mở, và một ngăn xếp rỗng.
2. Duyệt từng ký tự:
   - Dấu mở: đẩy vào.
   - Dấu đóng: nếu ngăn xếp rỗng, hoặc phần tử lấy ra không phải đối tác, trả về sai.
3. Kết thúc: hợp lệ khi và chỉ khi ngăn xếp rỗng.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(n) trong trường hợp xấu nhất (chuỗi toàn dấu mở).

### Sau bài này bạn nên biết

- **Cấu trúc lồng nhau ⇒ ngăn xếp.** Đây là dấu hiệu nhận biết quan trọng nhất của chương.
- Ba kiểu lỗi: đóng thừa (ngăn xếp rỗng), đóng nhầm loại, mở thừa (còn lại cuối cùng). Quên kiểm tra ngăn xếp rỗng lúc cuối là lỗi phổ biến.
- Mẹo nhỏ: nếu độ dài chuỗi lẻ thì chắc chắn sai, có thể trả về sớm.
- Khi chỉ có **một loại** ngoặc, một bộ đếm số nguyên là đủ thay cho ngăn xếp.

### Bài nâng cao gợi ý

- [22. Generate Parentheses](09-quay-lui.md#p0022): sinh mọi chuỗi ngoặc hợp lệ bằng quay lui, dùng bộ đếm thay cho ngăn xếp.
- [32. Longest Valid Parentheses](#p0032): độ dài đoạn ngoặc hợp lệ dài nhất; ngăn xếp lưu chỉ số.
- [1249. Minimum Remove to Make Valid Parentheses](https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/): tìm và xóa các dấu ngoặc thừa bằng ngăn xếp chỉ số.
- [921. Minimum Add to Make Parentheses Valid](https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/): đếm số dấu cần thêm, chỉ cần bộ đếm.

### Bài liên quan (cùng tag)

- [32. Longest Valid Parentheses](#p0032) (Bracket Sequences, Stack, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Bracket Sequences, String)
- [71. Simplify Path](#p0071) (Stack, String)
- [224. Basic Calculator](#p0224) (Stack, String)
- [227. Basic Calculator II](#p0227) (Stack, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Bracket Sequences, String)

---

## <a id="p0032"></a>32. Longest Valid Parentheses

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Stack, Bracket Sequences · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-valid-parentheses/) · [Lời giải 4 ngôn ngữ](../../hard/0032-longest-valid-parentheses/)

### Bài toán hỏi gì

Cho một chuỗi chỉ gồm `(` và `)`, tìm độ dài của **đoạn con liên tiếp** dài nhất là một dãy ngoặc cân bằng đúng cách.

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn con `[i, j]`, kiểm tra hợp lệ bằng bộ đếm. O(n²) đoạn, mỗi đoạn kiểm tra O(n): O(n³), hoặc O(n²) nếu mở rộng dần từ mỗi `i`.
- **Từ bài [20. Valid Parentheses](#p0020):** ngăn xếp đã cho biết dấu `)` nào khớp với dấu `(` nào. Nhưng giờ ta cần **độ dài**, nên ngăn xếp phải lưu **chỉ số** chứ không lưu ký tự.
- **Câu hỏi mở khóa:** khi một dấu `)` tại `i` được khớp, đoạn hợp lệ kết thúc tại `i` bắt đầu từ đâu? Nó kéo dài về trái cho tới ngay sau **vị trí "chưa giải quyết" gần nhất**, tức là phần tử nằm trên đỉnh ngăn xếp sau khi pop. Độ dài là `i - đỉnh`.
- Để công thức này luôn đúng, đáy ngăn xếp phải là một **"rào chắn"**: chỉ số của vị trí cuối cùng không thể thuộc đoạn hợp lệ nào. Ban đầu rào chắn là `-1` (ngay trước chuỗi). Mỗi khi gặp `)` không có đối tác, chính nó trở thành rào chắn mới.
- **Hai cách khác cũng O(n):** quy hoạch động với `dp[i]` = độ dài đoạn hợp lệ dài nhất kết thúc tại `i`; hoặc hai lượt quét trái-phải và phải-trái với hai bộ đếm (O(1) bộ nhớ). Cách ngăn xếp dễ lập luận nhất.

### Kiến thức cần có trước

- Kiểm tra dấu ngoặc bằng ngăn xếp: [20. Valid Parentheses](#p0020).
- Kỹ thuật lính canh (sentinel) ở đáy ngăn xếp.

### Ý tưởng và sơ đồ

Bất biến: ngăn xếp = [rào chắn, các chỉ số `(` đang chờ đóng].

```mermaid
flowchart TD
    S["stack = [-1], best = 0"] --> R["Đọc s[i]"]
    R --> Q1{"s[i] == '('?"}
    Q1 -- "Có" --> PU["push i"] --> R
    Q1 -- "Không" --> PO["pop"]
    PO --> Q2{"Ngăn xếp rỗng?"}
    Q2 -- "Có: ')' không có đối tác" --> BAR["push i (rào chắn mới)"] --> R
    Q2 -- "Không" --> LEN["best = max(best, i - đỉnh)"] --> R
```

Ví dụ `)()())`, chỉ số 0..5:

```mermaid
flowchart LR
    I0["i=0 ')'<br/>pop -1, rỗng<br/>stack [0]"] --> I1["i=1 '('<br/>stack [0, 1]"]
    I1 --> I2["i=2 ')'<br/>pop 1, stack [0]<br/>len 2 - 0 = 2"]
    I2 --> I3["i=3 '('<br/>stack [0, 3]"]
    I3 --> I4["i=4 ')'<br/>pop 3, stack [0]<br/>len 4 - 0 = 4"]
    I4 --> I5["i=5 ')'<br/>pop 0, rỗng<br/>stack [5]"]
    I5 --> A(["Đáp án 4"])
```

Chú ý bước `i=4`: đoạn `()()` được đo trọn vẹn vì rào chắn 0 vẫn nằm ở đáy; hai cặp liền nhau tự động "nối" lại mà không cần xử lý gì thêm.

### Các bước giải

1. `stack = [-1]`, `best = 0`.
2. Với mỗi chỉ số `i`:
   - Nếu `s[i] == '('`: đẩy `i`.
   - Ngược lại: pop. Nếu ngăn xếp rỗng, đẩy `i` làm rào chắn mới; nếu không, `best = max(best, i - stack.top)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi chỉ số được đẩy và lấy ra tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- **Lưu chỉ số thay vì giá trị** khi cần đo độ dài: đỉnh ngăn xếp cho biết biên trái của đoạn.
- Lính canh `-1` biến "đoạn bắt đầu từ đầu chuỗi" thành trường hợp thường.
- Ngăn xếp có thể mang **hai vai trò** (rào chắn ở đáy, phần tử chờ ở trên) miễn là ta giữ được bất biến rõ ràng.
- Cùng một bài có thể giải bằng ngăn xếp, quy hoạch động hoặc đếm hai chiều; luyện cả ba giúp hiểu sâu cấu trúc của dãy ngoặc.

### Bài nâng cao gợi ý

- [20. Valid Parentheses](#p0020): bài nền kiểm tra ngoặc hợp lệ.
- [22. Generate Parentheses](09-quay-lui.md#p0022): sinh mọi dãy ngoặc hợp lệ.
- [301. Remove Invalid Parentheses](https://leetcode.com/problems/remove-invalid-parentheses/): xóa ít nhất dấu ngoặc để hợp lệ, liệt kê mọi kết quả bằng BFS/quay lui.
- [678. Valid Parenthesis String](https://leetcode.com/problems/valid-parenthesis-string/): thêm ký tự `*` đại diện cho nhiều khả năng; tham lam với khoảng số dấu mở.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Bracket Sequences, Stack, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Bracket Sequences, Dynamic Programming, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Bracket Sequences, Dynamic Programming, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Dynamic Programming, String)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Dynamic Programming, Stack)

---

## <a id="p0071"></a>71. Simplify Path

**Độ khó:** Trung bình · **Tag:** String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/simplify-path/) · [Lời giải 4 ngôn ngữ](../../medium/0071-simplify-path/)

### Bài toán hỏi gì

Chuẩn hóa một đường dẫn tuyệt đối kiểu Unix: giữa các tên chỉ có một dấu `/`, không có `/` thừa ở cuối, bỏ `.` (thư mục hiện tại), và xử lý `..` bằng cách lùi về thư mục cha. `..` ở gốc thì vẫn ở gốc; các tên khác chỉ gồm dấu chấm như `...` là tên thư mục bình thường.

### Cách nghĩ

- **Ngây thơ:** dùng thay thế chuỗi: đổi `//` thành `/`, xóa `/./`, rồi tìm `/tên/..` để xóa... Rất dễ sai với các ca như `/../`, `/a/../../b`, hay tên `...`, và phải lặp nhiều lần.
- **Đổi góc nhìn:** đừng xem đường dẫn là chuỗi ký tự, hãy xem nó là **dãy bước đi** trong cây thư mục. Cắt theo `/` ta được các mảnh:
  - mảnh rỗng (do `//` hoặc `/` ở đầu/cuối) và `.`: đứng yên;
  - `..`: lùi lên một cấp;
  - tên khác: đi xuống một cấp.
- "Đi xuống" rồi "lùi lên" theo kiểu vào sau ra trước: thư mục vừa vào gần nhất là thư mục bị bỏ đầu tiên. Đó là ngăn xếp. Nội dung ngăn xếp từ đáy lên đỉnh **chính là** đường dẫn chuẩn.

### Kiến thức cần có trước

- Tách chuỗi theo ký tự phân cách (`split`) và nối lại (`join`).
- Ngăn xếp; ý tưởng "trạng thái hiện tại = nội dung ngăn xếp".

### Ý tưởng và sơ đồ

Quy tắc xử lý từng mảnh:

```mermaid
flowchart TD
    P["Mảnh tiếp theo"] --> Q1{"Rỗng hoặc '.'?"}
    Q1 -- "Có" --> SKIP["Bỏ qua"]
    Q1 -- "Không" --> Q2{"Là '..'?"}
    Q2 -- "Có" --> Q3{"Ngăn xếp có phần tử?"}
    Q3 -- "Có" --> POP["pop (lên thư mục cha)"]
    Q3 -- "Không" --> ROOT["Đang ở gốc: đứng yên"]
    Q2 -- "Không" --> PUSH["push tên (kể cả '...')"]
```

Ví dụ `/a/./b/../../c/` tách thành `["", "a", ".", "b", "..", "..", "c", ""]`:

```mermaid
flowchart LR
    S0["'' : bỏ<br/>[]"] --> S1["a : push<br/>[a]"] --> S2[". : bỏ<br/>[a]"] --> S3["b : push<br/>[a, b]"] --> S4[".. : pop<br/>[a]"] --> S5[".. : pop<br/>[]"] --> S6["c : push<br/>[c]"] --> S7["'' : bỏ<br/>[c]"] --> R(["Kết quả /c"])
```

Kết quả là `"/"` nối với các phần tử ngăn xếp bằng `"/"`; ngăn xếp rỗng cho ra đúng `"/"`.

### Các bước giải

1. Tách `path` theo `/`.
2. Với mỗi mảnh:
   - `""` hoặc `"."`: bỏ qua.
   - `".."`: pop nếu ngăn xếp không rỗng.
   - Còn lại: push.
3. Trả về `"/" + "/".join(stack)`.

### Độ phức tạp

- **Thời gian:** O(n) với n là độ dài đường dẫn.
- **Bộ nhớ:** O(n) cho các mảnh và ngăn xếp.

### Sau bài này bạn nên biết

- Trước khi xử lý chuỗi, hãy **tách thành đơn vị có nghĩa** (token). Rất nhiều bài chuỗi trở nên dễ khi làm việc với token thay vì ký tự.
- Ngăn xếp mô phỏng mọi thao tác "vào một cấp / ra một cấp": thư mục, lịch sử trình duyệt, hoàn tác.
- Các ca biên của đề (`..` ở gốc, `...` là tên hợp lệ, nhiều dấu `/` liên tiếp) đều được giải quyết bởi đúng một quy tắc, không cần `if` đặc biệt.

### Bài nâng cao gợi ý

- [1598. Crawler Log Folder](https://leetcode.com/problems/crawler-log-folder/): cùng mô hình vào/ra thư mục, chỉ cần đếm độ sâu.
- [388. Longest Absolute File Path](https://leetcode.com/problems/longest-absolute-file-path/): dựng lại đường dẫn từ cấu trúc thụt lề, dùng ngăn xếp độ dài theo cấp.
- [394. Decode String](https://leetcode.com/problems/decode-string/): ngăn xếp cho cấu trúc lồng nhau kiểu `k[...]`.
- [150. Evaluate Reverse Polish Notation](#p0150): token hóa rồi xử lý bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [20. Valid Parentheses](#p0020) (Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Stack, String)
- [224. Basic Calculator](#p0224) (Stack, String)
- [227. Basic Calculator II](#p0227) (Stack, String)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (String)

---

## <a id="p0084"></a>84. Largest Rectangle in Histogram

**Độ khó:** Khó · **Tag:** Array, Stack, Monotonic Stack, Range Minimum/Maximum Query · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-rectangle-in-histogram/) · [Lời giải 4 ngôn ngữ](../../hard/0084-largest-rectangle-in-histogram/)

### Bài toán hỏi gì

Một mảng cho chiều cao của các cột đứng sát nhau, mỗi cột rộng 1. Tìm diện tích lớn nhất của một hình chữ nhật (cạnh song song trục) nằm trọn bên trong các cột.

### Cách nghĩ

- **Ngây thơ 1:** xét mọi cặp biên `(l, r)`, chiều cao là cột thấp nhất trong đoạn: O(n²) nếu cập nhật min khi mở rộng `r`. Với n = 10⁵ thì quá chậm.
- **Đổi câu hỏi:** thay vì liệt kê đoạn, hãy liệt kê **chiều cao**. Hình chữ nhật tối ưu luôn cao bằng một cột nào đó (cột thấp nhất của nó, nếu không ta kéo cao lên được). Vậy với mỗi cột `i`, hỏi: *hình chữ nhật rộng nhất có chiều cao đúng bằng `heights[i]` là bao nhiêu?* Nó lan sang trái và phải cho tới khi gặp cột **thấp hơn**. Diện tích = `heights[i] * (right - left - 1)` với `left`, `right` là chỉ số cột thấp hơn gần nhất hai bên.
- Bài toán quy về: **với mỗi phần tử, tìm phần tử nhỏ hơn gần nhất bên trái và bên phải**. Quét từng cột thì vẫn O(n²); đây đúng là việc của **ngăn xếp đơn điệu**.
- **Cơ chế:** giữ ngăn xếp chỉ số với chiều cao tăng dần. Khi cột `i` không cao hơn đỉnh, đỉnh đã tìm được biên phải là `i`. Biên trái của nó là phần tử ngay dưới nó trong ngăn xếp, vì mọi cột ở giữa đã bị lấy ra trước đó do cao hơn. Lấy ra và tính diện tích ngay.
- Một cột giả cao 0 ở vị trí `n` buộc mọi cột còn lại phải được lấy ra ở cuối.

### Kiến thức cần có trước

- Ngăn xếp lưu chỉ số: [32. Longest Valid Parentheses](#p0032).
- Bài toán "phần tử lớn hơn/nhỏ hơn kế tiếp" (next greater/smaller element).
- Phân tích khấu hao: mỗi phần tử vào và ra ngăn xếp một lần.

### Ý tưởng và sơ đồ

Mỗi bước của vòng lặp:

```mermaid
flowchart TD
    S["i = 0..n, h = heights[i] (h = 0 khi i = n)"] --> Q{"Ngăn xếp không rỗng và<br/>heights[đỉnh] >= h?"}
    Q -- "Có" --> POP["top = pop()<br/>left = đỉnh mới (hoặc -1)<br/>rộng = i - left - 1"]
    POP --> AREA["best = max(best, heights[top] * rộng)"] --> Q
    Q -- "Không" --> PUSH["push i"] --> S
```

Ví dụ `heights = [2, 1, 5, 6, 2, 3]`:

```mermaid
flowchart LR
    A["i=0 h=2<br/>stack [0]"] --> B["i=1 h=1<br/>pop 0: cao 2, rộng 1, S=2<br/>stack [1]"]
    B --> C["i=2 h=5, i=3 h=6<br/>stack [1, 2, 3]"]
    C --> D["i=4 h=2<br/>pop 3: cao 6, rộng 1, S=6<br/>pop 2: cao 5, rộng 2, S=10<br/>stack [1, 4]"]
    D --> E["i=5 h=3<br/>stack [1, 4, 5]"]
    E --> F["i=6 h=0 (giả)<br/>pop 5: S=3; pop 4: cao 2, rộng 4, S=8<br/>pop 1: cao 1, rộng 6, S=6"]
    F --> R(["Đáp án 10"])
```

Khi cột 2 (cao 5) bị lấy ra tại `i = 4`, phần tử dưới nó là chỉ số 1 (cao 1): đó là cột thấp hơn gần nhất bên trái. Hình chữ nhật cao 5 trải từ chỉ số 2 tới 3, rộng `4 - 1 - 1 = 2`.

Với các cột cao bằng nhau, lấy ra khi `>=` vẫn đúng: cột bị lấy sớm có chiều rộng bị tính thiếu, nhưng cột cuối cùng cùng chiều cao sẽ được tính đủ rộng.

### Các bước giải

1. `stack = []`, `best = 0`.
2. Với `i` từ 0 tới `n` (`h = 0` khi `i = n`):
   - Khi ngăn xếp không rỗng và `heights[top] >= h`: lấy `top` ra, `left` là đỉnh mới (hoặc `-1`), cập nhật `best` với `heights[top] * (i - left - 1)`.
   - Đẩy `i`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi chỉ số được đẩy vào và lấy ra đúng một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp.

### Sau bài này bạn nên biết

- Kỹ thuật **"cố định phần tử là giá trị nhỏ nhất (hoặc lớn nhất)"** rồi hỏi nó lan được bao xa: biến bài liệt kê đoạn O(n²) thành bài tìm biên.
- Ngăn xếp đơn điệu cho **cả hai biên** cùng lúc: biên phải là phần tử làm nó bị lấy ra, biên trái là phần tử nằm ngay dưới nó.
- Cột giả cao 0 ở cuối (lính canh) giúp khỏi viết vòng lặp dọn dẹp riêng.
- Cẩn thận với phần tử bằng nhau: chọn `>=` hay `>` phải nhất quán với cách tính chiều rộng.

### Bài nâng cao gợi ý

- [85. Maximal Rectangle](#p0085): áp dụng bài này cho từng hàng của ma trận nhị phân.
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): nước đọng giữa các cột; có lời giải bằng ngăn xếp đơn điệu (hoặc hai con trỏ).
- [739. Daily Temperatures](https://leetcode.com/problems/daily-temperatures/): bài nhập môn "phần tử lớn hơn kế tiếp" bằng ngăn xếp đơn điệu.
- [907. Sum of Subarray Minimums](https://leetcode.com/problems/sum-of-subarray-minimums/): cùng kỹ thuật tìm biên nhỏ hơn hai phía, nhưng đếm số đoạn nhận mỗi phần tử làm min.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Monotonic Stack, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Monotonic Stack, Stack)
- [150. Evaluate Reverse Polish Notation](#p0150) (Array, Stack)
- [239. Sliding Window Maximum](03-cua-so-truot.md#p0239) (Array, Range Minimum/Maximum Query)
- [1. Two Sum](01-mang-va-bang-bam.md#p0001) (Array)
- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array)

---

## <a id="p0085"></a>85. Maximal Rectangle

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Stack, Matrix, Monotonic Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/maximal-rectangle/) · [Lời giải 4 ngôn ngữ](../../hard/0085-maximal-rectangle/)

### Bài toán hỏi gì

Cho một lưới gồm các ký tự `"0"` và `"1"`, tìm diện tích của hình chữ nhật lớn nhất (cạnh song song với lưới) chỉ chứa toàn ô `"1"`.

### Cách nghĩ

- **Ngây thơ:** chọn hai góc đối diện, kiểm tra toàn bộ hình. Có O(R²C²) hình, mỗi hình kiểm tra tốn thêm: quá chậm ngay cả với lưới 200 × 200. Dùng tổng tiền tố 2D để kiểm tra O(1) vẫn còn O(R²C²).
- **Câu hỏi mở khóa:** bài 2D khó, nhưng ta vừa có một bài 1D rất mạnh: [84. Largest Rectangle in Histogram](#p0084) (hình chữ nhật lớn nhất trong histogram, O(n)). Có cách nào nhìn ma trận như một histogram không?
- **Cố định cạnh đáy.** Giả sử hình chữ nhật có cạnh dưới nằm trên hàng `r`. Với mỗi cột `c`, đếm số ô `"1"` liên tiếp **kết thúc tại hàng `r`** khi đi ngược lên trên: đó là "chiều cao cột" `heights[c]`. Mọi hình chữ nhật toàn `1` có đáy ở hàng `r` chính là một hình chữ nhật nằm trong histogram `heights`. Vậy đáp án cho hàng `r` = lời giải bài 84 trên `heights`.
- **Cập nhật chiều cao rất rẻ** (một bước quy hoạch động nhỏ): sang hàng mới, ô `"1"` thì `heights[c] += 1`, ô `"0"` thì `heights[c] = 0`. Không cần tính lại từ đầu.
- Tổng cộng: R lần giải bài 84, mỗi lần O(C).

### Kiến thức cần có trước

- Hình chữ nhật lớn nhất trong histogram bằng ngăn xếp đơn điệu: [84. Largest Rectangle in Histogram](#p0084).
- Tư duy "cố định một chiều để giảm số chiều" của bài toán.
- Quy hoạch động đơn giản theo hàng.

### Ý tưởng và sơ đồ

Chuỗi biến đổi: ma trận → histogram theo từng hàng → bài 84:

```mermaid
flowchart LR
    G["Lưới R × C"] --> H["Hàng r: cập nhật heights<br/>'1' thì +1, '0' thì về 0"]
    H --> L["Bài 84 trên heights<br/>(ngăn xếp đơn điệu, O(C))"]
    L --> B["best = max(best, kết quả)"]
    B -- "hàng tiếp theo" --> H
    B -- "hết hàng" --> R(["Trả về best"])
```

Ví dụ lưới 4 × 5:

```mermaid
flowchart TD
    R0["Hàng 0: 1 0 1 0 0<br/>heights = 1 0 1 0 0<br/>lớn nhất: 1"] --> R1["Hàng 1: 1 0 1 1 1<br/>heights = 2 0 2 1 1<br/>lớn nhất: 3"]
    R1 --> R2["Hàng 2: 1 1 1 1 1<br/>heights = 3 1 3 2 2<br/>lớn nhất: 6 (cao 2, rộng 3 ở cột 2..4)"]
    R2 --> R3["Hàng 3: 1 0 0 1 0<br/>heights = 4 0 0 3 0<br/>lớn nhất: 4"]
    R3 --> A(["Đáp án 6"])
```

Lưu ý hàng 3: ô `"0"` ở cột 1, 2, 4 làm chiều cao về 0 ngay, vì một hình chữ nhật có đáy ở hàng 3 không thể đi qua các ô đó.

### Các bước giải

1. Nếu lưới rỗng, trả về 0. Khởi tạo `heights = [0] * cols`, `best = 0`.
2. Với mỗi hàng:
   - Cập nhật `heights[c]` = `heights[c] + 1` nếu ô là `"1"`, ngược lại 0.
   - `best = max(best, largestRectangleArea(heights))` với hàm của bài 84.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(R · C): mỗi hàng tốn O(C) để cập nhật và O(C) cho ngăn xếp.
- **Bộ nhớ:** O(C) cho `heights` và ngăn xếp.

### Sau bài này bạn nên biết

- **Giảm chiều:** cố định một biên (ở đây là cạnh đáy) để biến bài 2D thành R bài 1D đã biết cách giải.
- Hãy nhận ra "bài con quen thuộc" bên trong bài khó; nhiều bài Hard là ghép hai bài Medium.
- Trạng thái tích lũy theo hàng (`heights`) là một dạng quy hoạch động: hàng sau chỉ phụ thuộc hàng trước.
- Khi lưới là ký tự `"1"`/`"0"`, nhớ so sánh với ký tự chứ không phải số.

### Bài nâng cao gợi ý

- [84. Largest Rectangle in Histogram](#p0084): bài con cốt lõi, nên làm trước.
- [221. Maximal Square](10-quy-hoach-dong.md#p0221): chỉ tìm hình vuông, có lời giải quy hoạch động O(R · C) gọn hơn.
- [1504. Count Submatrices With All Ones](https://leetcode.com/problems/count-submatrices-with-all-ones/): đếm (thay vì tìm lớn nhất) các hình chữ nhật toàn 1, cũng dùng chiều cao theo cột và ngăn xếp đơn điệu.
- [363. Max Sum of Rectangle No Larger Than K](https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/): cùng kỹ thuật cố định biên để giảm chiều, kết hợp tìm kiếm có thứ tự.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming, Monotonic Stack, Stack)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Dynamic Programming, Matrix)
- [64. Minimum Path Sum](10-quy-hoach-dong.md#p0064) (Array, Dynamic Programming, Matrix)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Monotonic Stack, Stack)
- [174. Dungeon Game](10-quy-hoach-dong.md#p0174) (Array, Dynamic Programming, Matrix)
- [221. Maximal Square](10-quy-hoach-dong.md#p0221) (Array, Dynamic Programming, Matrix)

---

## <a id="p0150"></a>150. Evaluate Reverse Polish Notation

**Độ khó:** Trung bình · **Tag:** Array, Math, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/evaluate-reverse-polish-notation/) · [Lời giải 4 ngôn ngữ](../../medium/0150-evaluate-reverse-polish-notation/)

### Bài toán hỏi gì

Tính giá trị của một biểu thức số học viết theo **ký pháp Ba Lan ngược** (hậu tố), tức là mỗi toán tử đứng **sau** hai toán hạng của nó. Có bốn phép `+ - * /`, và phép chia số nguyên làm tròn về phía 0.

### Cách nghĩ

- **Cách quen thuộc với trung tố** (`(2 + 1) * 3`) cần xử lý ngoặc và độ ưu tiên. Ký pháp hậu tố (`2 1 + 3 *`) được thiết kế để **không cần** cả hai thứ đó.
- **Câu hỏi then chốt:** khi gặp một toán tử, nó áp dụng cho những giá trị nào? Cho **hai giá trị gần nhất chưa được dùng**. "Gần nhất chưa dùng" chính là đỉnh của một **ngăn xếp**.
- Vậy: gặp số thì đẩy vào; gặp toán tử thì lấy ra hai số, tính, đẩy kết quả trở lại. Kết quả trung gian lại trở thành một "toán hạng gần nhất chưa dùng" cho toán tử sau. Cuối cùng ngăn xếp còn đúng một số.
- **Hai cái bẫy:**
  - **Thứ tự toán hạng:** số lấy ra **đầu tiên** là toán hạng **bên phải**. Với `a b -` ta lấy `b` trước, rồi `a`, tính `a - b`. Sai thứ tự chỉ lộ ra với `-` và `/`.
  - **Làm tròn khi chia:** đề yêu cầu cắt về phía 0. `//` của Python làm tròn **xuống** (`-7 // 2 = -4`), nên phải tự tính trên trị tuyệt đối rồi gắn dấu; JS/TS dùng `Math.trunc`; C# chia số nguyên vốn đã cắt về 0.

### Kiến thức cần có trước

- Ngăn xếp (xem chương Ngăn xếp, [20. Valid Parentheses](#p0020)).
- Ba kiểu ký pháp: tiền tố, trung tố, hậu tố.
- Quy tắc làm tròn của phép chia số nguyên trong từng ngôn ngữ.

### Ý tưởng và sơ đồ

Biểu thức `4 13 5 / +` (tức `4 + 13 / 5`). Ngăn xếp ghi với đỉnh bên phải:

```mermaid
flowchart LR
    T1["'4'<br/>[4]"] --> T2["'13'<br/>[4, 13]"]
    T2 --> T3["'5'<br/>[4, 13, 5]"]
    T3 --> T4["'/': b = 5, a = 13<br/>13 / 5 = 2<br/>[4, 2]"]
    T4 --> T5["'+': b = 2, a = 4<br/>4 + 2 = 6<br/>[6]"]
    T5 --> R(["Trả về 6"])
```

Biểu thức hậu tố thực chất là cách đọc **hậu thứ tự** của cây biểu thức; ngăn xếp làm đúng việc tính cây từ lá lên gốc:

```mermaid
flowchart TD
    P["+"] --> L["4"]
    P --> D["/"]
    D --> A["13"]
    D --> B["5"]
```

Duyệt hậu thứ tự cây trên (con trái, con phải, rồi nút) cho đúng dãy `4 13 5 / +`.

### Các bước giải

1. Tạo ngăn xếp rỗng.
2. Với mỗi ký hiệu:
   - Nếu là toán tử: lấy `b` ra, rồi lấy `a` ra, đẩy `a op b` (chia thì cắt về 0).
   - Nếu là số: chuyển thành số nguyên và đẩy vào.
3. Trả về phần tử duy nhất còn lại trên ngăn xếp.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký hiệu được xử lý một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp trong trường hợp xấu nhất (nhiều số liên tiếp).

### Sau bài này bạn nên biết

- Ngăn xếp là công cụ tự nhiên cho mọi cấu trúc "**cái gần nhất chưa xử lý**": ngoặc ([20. Valid Parentheses](#p0020)), biểu thức, đường dẫn ([71. Simplify Path](#p0071)).
- Ký pháp hậu tố = hậu thứ tự của cây biểu thức ([145. Binary Tree Postorder Traversal](13-cay-nhi-phan.md#p0145)); trung tố = trung thứ tự. Bộ máy tính trung tố thường chuyển về hậu tố (thuật toán shunting-yard) rồi dùng đúng lời giải này.
- Luôn kiểm tra **thứ tự toán hạng** với phép không giao hoán và **quy tắc làm tròn** của ngôn ngữ đang dùng; đây là hai lỗi kinh điển.
- Nhận biết số âm như `-11`: so khớp cả chuỗi với bốn toán tử, đừng chỉ nhìn ký tự đầu.

### Bài nâng cao gợi ý

- [224. Basic Calculator](#p0224): biểu thức trung tố với ngoặc và dấu cộng trừ; ngăn xếp lưu dấu và kết quả tạm.
- [227. Basic Calculator II](#p0227): trung tố không ngoặc nhưng có độ ưu tiên `* /` cao hơn `+ -`.
- [20. Valid Parentheses](#p0020): bài ngăn xếp nền tảng về khớp ngoặc.
- [145. Binary Tree Postorder Traversal](13-cay-nhi-phan.md#p0145): hậu thứ tự trên cây, góc nhìn cây của ký pháp hậu tố.

### Bài liên quan (cùng tag)

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Stack)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [84. Largest Rectangle in Histogram](#p0084) (Array, Stack)
- [85. Maximal Rectangle](#p0085) (Array, Stack)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Math)

---

## <a id="p0224"></a>224. Basic Calculator

**Độ khó:** Khó · **Tag:** Math, String, Stack, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/basic-calculator/) · [Lời giải 4 ngôn ngữ](../../hard/0224-basic-calculator/)

### Bài toán hỏi gì

Tính giá trị của một chuỗi biểu thức hợp lệ gồm số nguyên không âm, dấu `+`, `-`, ngoặc tròn và khoảng trắng. Dấu `-` có thể đứng một mình như dấu âm. Không được dùng hàm `eval` có sẵn.

### Cách nghĩ

- **Hướng tổng quát:** chuyển sang ký pháp Ba Lan ngược (thuật toán shunting-yard) rồi tính, hoặc viết bộ phân tích đệ quy. Cả hai đều đúng, nhưng nặng nề so với một bài chỉ có `+` và `-`.
- **Quan sát 1:** khi chỉ có cộng và trừ, biểu thức là một **tổng có dấu**: mỗi số được cộng với dấu đứng ngay trước nó. Ta chỉ cần một biến `result` và một biến `sign`.
- **Quan sát 2:** ngoặc chỉ tạo ra một **tổng con**, rồi tổng con đó được nhân với dấu đứng trước `(`. Ví dụ `5 - (2 - 3)` = `5 + (-1)·(2 - 3)`.
- **Câu hỏi then chốt:** khi gặp `(`, ta phải "tạm gác" những gì? Câu trả lời: giá trị đã tính được ở tầng ngoài và dấu trước ngoặc. Gác lại rồi lấy ra theo thứ tự ngược là đúng hình dạng của **ngăn xếp**.
- Dấu âm đơn (`-(2+3)` hay `1-( -2)`) không cần xử lý riêng: nó giống như một phép trừ đứng sau số 0 ngầm định.

### Kiến thức cần có trước

- Ngăn xếp và bài kiểm tra ngoặc: [20. Valid Parentheses](#p0020).
- Đọc số nhiều chữ số từ chuỗi: `num = num * 10 + chữ số`, như trong [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008).
- Tính biểu thức hậu tố bằng ngăn xếp: [150. Evaluate Reverse Polish Notation](#p0150).

### Ý tưởng và sơ đồ

Máy trạng thái theo từng ký tự:

```mermaid
flowchart TD
    C{"Ký tự hiện tại?"}
    C -- "chữ số" --> D["num = num·10 + d"]
    C -- "+ hoặc -" --> P["result += sign·num<br/>num = 0, sign = ±1"]
    C -- "(" --> O["push result, push sign<br/>result = 0, sign = 1"]
    C -- ")" --> Q["result += sign·num, num = 0<br/>result = result·pop() + pop()"]
    C -- "khoảng trắng" --> SK["bỏ qua"]
```

Lần theo `10 - (2 - (3 - 4))`:

```mermaid
sequenceDiagram
    participant E as Biểu thức
    participant R as result, sign
    participant S as Ngăn xếp
    E->>R: đọc 10, gặp '-': result = 10, sign = -1
    E->>S: '(' : push 10, push -1
    E->>R: đọc 2, gặp '-': result = 2, sign = -1
    E->>S: '(' : push 2, push -1
    E->>R: 3 - 4: result = -1
    S->>R: ')' : result = -1·(-1) + 2 = 3
    S->>R: ')' : result = 3·(-1) + 10 = 7
```

### Các bước giải

1. `result = 0`, `sign = 1`, `num = 0`, ngăn xếp rỗng.
2. Duyệt từng ký tự:
   - chữ số: cập nhật `num`;
   - `+`/`-`: cộng `sign * num` vào `result`, đặt lại `num`, đổi `sign`;
   - `(`: đẩy `result` rồi `sign`, bắt đầu tầng mới với `result = 0`, `sign = 1`;
   - `)`: chốt số đang đọc, rồi `result = result * pop() + pop()`;
   - khoảng trắng: bỏ qua.
3. Trả về `result + sign * num`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự xử lý một lần.
- **Bộ nhớ:** O(n) trong trường hợp ngoặc lồng nhau rất sâu.

### Sau bài này bạn nên biết

- Ngăn xếp dùng để **lưu ngữ cảnh** khi đi vào một tầng lồng nhau, rồi khôi phục khi đi ra. Mẫu này lặp lại ở rất nhiều bài phân tích chuỗi.
- Thứ tự đẩy và lấy ra phải khớp: đẩy `result` trước `sign` thì lấy `sign` ra trước.
- Đừng quên "chốt" số cuối cùng sau vòng lặp (`result + sign * num`); đây là lỗi off-by-one kinh điển của bài đọc số.
- Cách viết đệ quy (gặp `(` thì gọi hàm tính tầng trong) tương đương, vì ngăn xếp gọi hàm thay cho ngăn xếp tường minh.

### Bài nâng cao gợi ý

- [227. Basic Calculator II](#p0227): thêm `*` và `/` với độ ưu tiên, bỏ ngoặc.
- [772. Basic Calculator III](https://leetcode.com/problems/basic-calculator-iii/): kết hợp cả ngoặc lẫn bốn phép tính.
- [394. Decode String](https://leetcode.com/problems/decode-string/): cùng mẫu "đẩy ngữ cảnh khi gặp ngoặc mở".
- [282. Expression Add Operators](09-quay-lui.md#p0282): sinh biểu thức và theo dõi "số hạng cuối" để xử lý phép nhân.

### Bài liên quan (cùng tag)

- [227. Basic Calculator II](#p0227) (Math, Stack, String)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Math, Recursion, String)
- [273. Integer to English Words](04-xu-ly-chuoi.md#p0273) (Math, Recursion, String)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math, Recursion)
- [10. Regular Expression Matching](10-quy-hoach-dong.md#p0010) (Recursion, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)

---

## <a id="p0227"></a>227. Basic Calculator II

**Độ khó:** Trung bình · **Tag:** Math, String, Stack · [Đề bài trên LeetCode](https://leetcode.com/problems/basic-calculator-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0227-basic-calculator-ii/)

### Bài toán hỏi gì

Tính giá trị một chuỗi biểu thức hợp lệ gồm số nguyên không âm, bốn phép `+ - * /` và khoảng trắng, không có ngoặc. Phép chia chỉ giữ phần nguyên, làm tròn về phía 0.

### Cách nghĩ

- **Khó khăn:** `*` và `/` ưu tiên hơn `+` và `-`, nên không thể tính trái sang phải một cách ngây thơ: `3 + 2 * 2` phải ra 7 chứ không phải 10.
- **Quan sát 1:** biểu thức là **tổng của các số hạng**, mỗi số hạng là một chuỗi nhân/chia liên tiếp. Ví dụ `1 - 2*3 + 4/2` = `(1) + (-2·3) + (4/2)`.
- **Cách kinh điển:** đẩy các số có dấu vào ngăn xếp; gặp `*` hoặc `/` thì lấy đỉnh ra, tính với số mới rồi đẩy lại; cuối cùng cộng tất cả.
- **Câu hỏi then chốt:** ta có thực sự cần cả ngăn xếp? Chỉ **đỉnh** ngăn xếp bao giờ bị động tới; mọi phần tử bên dưới chỉ chờ để được cộng. Vậy thay bằng hai biến: `total` (tổng các số hạng đã xong) và `last` (số hạng đang dựng).
- **Thời điểm xử lý:** một số chỉ được "chốt" khi ta gặp **toán tử phía sau** nó (hoặc hết chuỗi), và áp dụng **toán tử phía trước** nó (biến `op`). Đây là mẹo giúp tránh phải nhìn trước.

### Kiến thức cần có trước

- Bài chỉ có cộng trừ và ngoặc: [224. Basic Calculator](#p0224).
- Đọc số nhiều chữ số từ chuỗi, như [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008).
- Chia nguyên làm tròn về 0 khác chia làm tròn xuống với số âm (Python `//` làm tròn xuống!).

### Ý tưởng và sơ đồ

Mỗi khi chốt một số `num` với toán tử trước nó là `op`:

```mermaid
flowchart TD
    Q{"op là gì?"}
    Q -- "+" --> A["total += last<br/>last = num"]
    Q -- "-" --> B["total += last<br/>last = -num"]
    Q -- "*" --> C["last = last · num"]
    Q -- "/" --> D["last = last / num<br/>(làm tròn về 0)"]
```

Lần theo `14-3/2`:

```mermaid
flowchart LR
    S["total 0, last 0, op +"] --> A["chốt 14 với +<br/>total 0, last 14"]
    A --> B["chốt 3 với -<br/>total 14, last -3"]
    B --> C["chốt 2 với /<br/>last = trunc(-3/2) = -1"]
    C --> R(["total + last = 13"])
```

Ví dụ này cho thấy vì sao phải làm tròn về 0: `-3 // 2` trong Python ra `-2`, dẫn tới kết quả sai 12.

### Các bước giải

1. `total = 0`, `last = 0`, `num = 0`, `op = '+'`.
2. Duyệt từng ký tự: nếu là chữ số thì cập nhật `num`.
3. Nếu là toán tử, hoặc là ký tự cuối chuỗi: áp dụng `op` cho `num` theo sơ đồ trên, rồi `op = ký tự hiện tại`, `num = 0`.
4. Trả về `total + last`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ vài biến thay cho ngăn xếp.

### Sau bài này bạn nên biết

- Độ ưu tiên toán tử = cấu trúc hai tầng "tổng của các tích". Nhận ra cấu trúc này là đủ, không cần thuật toán tổng quát.
- Mẹo "xử lý số khi gặp toán tử **sau** nó, dùng toán tử **trước** nó" và nhớ chốt ở ký tự cuối cùng.
- Khi ngăn xếp chỉ bị đụng ở đỉnh và cuối cùng chỉ để cộng dồn, thường có thể rút gọn thành biến.
- Mỗi ngôn ngữ chia số âm khác nhau: C# và JS (`Math.trunc`) làm tròn về 0, Python `//` làm tròn xuống.

### Bài nâng cao gợi ý

- [224. Basic Calculator](#p0224): thêm ngoặc và dấu âm đơn, cần ngăn xếp lưu ngữ cảnh.
- [772. Basic Calculator III](https://leetcode.com/problems/basic-calculator-iii/): vừa có ngoặc vừa có bốn phép tính; ghép hai kỹ thuật.
- [150. Evaluate Reverse Polish Notation](#p0150): tính biểu thức ký pháp Ba Lan ngược bằng ngăn xếp.
- [282. Expression Add Operators](09-quay-lui.md#p0282): cũng giữ "số hạng cuối" để có thể hoàn tác khi gặp phép nhân.

### Bài liên quan (cùng tag)

- [224. Basic Calculator](#p0224) (Math, Stack, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Math, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Math, String)
- [20. Valid Parentheses](#p0020) (Stack, String)
- [32. Longest Valid Parentheses](#p0032) (Stack, String)
- [43. Multiply Strings](04-xu-ly-chuoi.md#p0043) (Math, String)
