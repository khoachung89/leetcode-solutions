# Chương 10. Quy hoạch động

Quy hoạch động (dynamic programming, DP) là kỹ thuật giải một bài toán lớn bằng cách chia nó thành các **bài toán con chồng lấn nhau**, giải mỗi bài toán con **đúng một lần** rồi ghi lại kết quả. Khác với chia để trị (các nhánh độc lập), ở DP cùng một câu hỏi nhỏ bị hỏi đi hỏi lại rất nhiều lần; ghi nhớ đáp án biến thời gian mũ thành thời gian đa thức.

Phần khó nhất của DP không phải là code mà là **định nghĩa trạng thái**: chọn đúng câu hỏi nhỏ sao cho câu hỏi lớn trả lời được từ vài câu hỏi nhỏ hơn.

## Kiến thức nền

- **Hai điều kiện để dùng DP:**
  - *Bài toán con chồng lấn:* đệ quy ngây thơ gọi lại cùng một tham số nhiều lần (ví dụ Fibonacci).
  - *Cấu trúc con tối ưu:* đáp án tốt nhất của bài lớn ghép được từ đáp án tốt nhất của các bài con.
- **Bốn thành phần của một lời giải DP:**
  1. *Trạng thái:* `dp[...]` nghĩa là gì, bằng lời, thật chính xác.
  2. *Công thức chuyển:* `dp` hiện tại tính từ những `dp` nào.
  3. *Điều kiện biên:* các trạng thái nhỏ nhất (chuỗi rỗng, ô đầu tiên, ...).
  4. *Thứ tự tính:* đảm bảo mọi giá trị cần dùng đã có sẵn.
- **Top-down và bottom-up:**
  - *Top-down (ghi nhớ, memoization):* viết đệ quy tự nhiên rồi lưu kết quả theo tham số. Dễ nghĩ, chỉ tính những trạng thái thật sự cần.
  - *Bottom-up (lập bảng):* điền bảng từ trạng thái nhỏ lên lớn bằng vòng lặp. Không lo tràn ngăn xếp đệ quy, dễ tối ưu bộ nhớ.
- **Cuộn mảng (rolling array):** nếu hàng `i` chỉ cần hàng `i - 1`, giữ một hoặc hai hàng là đủ; bộ nhớ O(m·n) còn O(n).
- **Kỹ thuật "nhìn bước cuối":** hỏi "bước/ký tự/phần tử cuối cùng của lời giải là gì?". Mỗi khả năng của bước cuối là một nhánh trong công thức chuyển.

## Các mẫu tư duy thường gặp

1. **DP tuyến tính (một chiều):** `dp[i]` phụ thuộc vài giá trị ngay trước nó. Ví dụ: leo cầu thang ([70. Climbing Stairs](#p0070)), giải mã chuỗi số ([91. Decode Ways](#p0091)), dãy con liên tiếp có tổng lớn nhất ([53. Maximum Subarray](#p0053)). Thường thu gọn được về O(1) bộ nhớ.
2. **DP trên lưới:** `dp[r][c]` lấy từ ô trên và ô trái. Ví dụ: đếm đường đi ([62. Unique Paths](#p0062), [63. Unique Paths II](#p0063)), đường đi chi phí nhỏ nhất ([64. Minimum Path Sum](#p0064)).
3. **DP trên hai chuỗi (tiền tố/hậu tố):** `dp[i][j]` là đáp án cho `i` ký tự đầu của chuỗi thứ nhất và `j` ký tự đầu của chuỗi thứ hai. Ví dụ: khoảng cách sửa ([72. Edit Distance](#p0072)), chuỗi xen kẽ ([97. Interleaving String](#p0097)), khớp mẫu ([10. Regular Expression Matching](#p0010), [44. Wildcard Matching](#p0044)).
4. **DP trên đoạn / khoảng:** trạng thái là một đoạn con, tính theo độ dài tăng dần, thử mọi điểm cắt. Ví dụ: chuỗi xáo trộn ([87. Scramble String](#p0087)).
5. **DP đếm cấu trúc (tổ hợp):** chọn "gốc" hoặc "phần tử đầu", nhân số cách của các phần độc lập rồi cộng lại. Ví dụ: số cây nhị phân tìm kiếm ([96. Unique Binary Search Trees](#p0096)), số Catalan.

```mermaid
flowchart TD
    P["Bài toán: đếm số cách / tìm min-max /<br/>hỏi có làm được không"] --> Q0{"Đệ quy ngây thơ có<br/>gọi lại cùng tham số?"}
    Q0 -- "Không" --> OT["Có thể là quay lui,<br/>tham lam hoặc chia để trị"]
    Q0 -- "Có" --> Q1{"Dữ liệu vào là gì?"}
    Q1 -- "Một dãy / một số n" --> L["DP tuyến tính dp[i]<br/>nhìn 1-2 bước cuối"]
    Q1 -- "Lưới, chỉ đi phải/xuống" --> G["DP trên lưới dp[r][c]<br/>từ ô trên + ô trái"]
    Q1 -- "Hai chuỗi" --> S["DP tiền tố dp[i][j]<br/>xét ký tự cuối của mỗi chuỗi"]
    Q1 -- "Một đoạn bị cắt đôi đệ quy" --> I["DP trên đoạn<br/>theo độ dài tăng dần, thử mọi điểm cắt"]
    Q1 -- "Đếm cấu trúc (cây, cách chia)" --> C["Chọn gốc / phần đầu,<br/>nhân số cách các phần độc lập"]
    L --> R["Chỉ cần vài giá trị trước?<br/>Thu gọn về biến cuộn"]
    G --> R
    S --> R
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 10 | [Regular Expression Matching](#p0010) | Khó | Bottom-up DP over suffixes of the string and the pattern |
| 44 | [Wildcard Matching](#p0044) | Khó | Greedy two pointers, backtracking only to the most recent '*' |
| 53 | [Maximum Subarray](#p0053) | Trung bình | Kadane's algorithm: best sum of a run ending at each index |
| 62 | [Unique Paths](#p0062) | Trung bình | Grid DP with a single rolling row: paths = from above + from the left |
| 63 | [Unique Paths II](#p0063) | Trung bình | Grid DP over one rolling row; blocked cells reset to zero |
| 64 | [Minimum Path Sum](#p0064) | Trung bình | Grid DP over one rolling row: min of top and left plus the cell |
| 70 | [Climbing Stairs](#p0070) | Dễ | Fibonacci recurrence with two rolling variables |
| 72 | [Edit Distance](#p0072) | Trung bình | Levenshtein DP over prefixes, one rolling row |
| 87 | [Scramble String](#p0087) | Khó | Interval DP over (length, start in s1, start in s2), trying every split kept or swapped |
| 91 | [Decode Ways](#p0091) | Trung bình | Fibonacci-style DP over one- and two-digit endings |
| 96 | [Unique Binary Search Trees](#p0096) | Trung bình | Catalan-number DP: sum over the root of left count times right count |
| 97 | [Interleaving String](#p0097) | Trung bình | 2D prefix DP (rolled into one row): last char of s3 comes from s1 or s2 |

---

## <a id="p0010"></a>10. Regular Expression Matching

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/regular-expression-matching/) · [Lời giải 4 ngôn ngữ](../../hard/0010-regular-expression-matching/)

### Bài toán hỏi gì

Kiểm tra một mẫu có khớp với **toàn bộ** một chuỗi hay không. Trong mẫu, `.` khớp với đúng một ký tự bất kỳ, còn `*` nghĩa là "ký tự đứng ngay trước nó lặp lại 0 lần hoặc nhiều lần".

### Cách nghĩ

- **Cái khó:** `*` không đứng một mình mà gắn với ký tự trước nó. Nên đơn vị của mẫu là **cặp `x*`**, không phải từng ký tự. Một cặp `x*` có thể "ăn" 0, 1, 2, ... ký tự `x` của chuỗi, và ta không biết trước bao nhiêu là đúng.
- **Đệ quy tự nhiên từ đầu hai chuỗi:** gọi `first` là "ký tự đầu của `s` tồn tại và khớp ký tự đầu của `p`" (bằng nhau hoặc `p` là `.`).
  - Nếu ký tự thứ hai của `p` **không** phải `*`: cần `first` và phần còn lại của `s` khớp phần còn lại của `p`.
  - Nếu **là** `*`: hai lựa chọn.
    - Dùng `x*` **0 lần**: bỏ hai ký tự đầu của `p`, giữ nguyên `s`.
    - Dùng **thêm một lần**: nếu `first` đúng, bỏ một ký tự của `s` và **giữ nguyên** `p` (cặp `x*` vẫn dùng tiếp được).
- Mẹo "giữ nguyên `p`" thay cho vòng lặp "ăn k ký tự" là điểm sáng của lời giải: biến một lựa chọn có nhiều nhánh thành hai nhánh đơn giản.
- **Vì sao cần DP:** đệ quy trên chỉ hỏi về một **hậu tố** của `s` và một **hậu tố** của `p`, tức cặp chỉ số `(i, j)`. Có `(m+1)·(n+1)` câu hỏi khác nhau, nhưng đệ quy ngây thơ có thể hỏi lại chúng theo số mũ lần (ví dụ `s = "aaaa…b"`, `p = "a*a*a*…c"`). Lưu đáp án vào bảng `dp[i][j]` là xong.
- Điền bảng **từ cuối lên đầu** vì `dp[i][j]` cần `dp[i+1][…]` và `dp[…][j+1]`, `dp[…][j+2]`.

### Kiến thức cần có trước

- DP trên hai chuỗi ([72. Edit Distance](#p0072)); ở đây dùng hậu tố thay vì tiền tố, ý tưởng như nhau.
- Đệ quy và ghi nhớ (memoization).
- Khớp chuỗi thông thường, khái niệm hậu tố `s[i:]`.

### Ý tưởng và sơ đồ

Quyết định tại trạng thái `(i, j)`:

```mermaid
flowchart TD
    S["dp[i][j]: s[i:] khớp p[j:]?"] --> F["first = i < m và<br/>p[j] là '.' hoặc bằng s[i]"]
    F --> Q{"p[j+1] là '*'?"}
    Q -- "Không" --> A["dp[i][j] = first và dp[i+1][j+1]"]
    Q -- "Có" --> B["Bỏ qua cặp x*:<br/>dp[i][j+2]"]
    Q -- "Có" --> C["Dùng x* thêm một lần:<br/>first và dp[i+1][j]"]
    B --> OR["dp[i][j] = B hoặc C"]
    C --> OR
```

Lần theo `s = "aab"`, `p = "c*a*b"`: cặp `c*` phải dùng 0 lần, cặp `a*` dùng 2 lần.

```mermaid
flowchart LR
    T0["(s='aab', p='c*a*b')<br/>'c' ≠ 'a' → bỏ c*"] --> T1["('aab', 'a*b')<br/>dùng a* một lần"]
    T1 --> T2["('ab', 'a*b')<br/>dùng a* thêm lần nữa"]
    T2 --> T3["('b', 'a*b')<br/>'a' ≠ 'b' → bỏ a*"]
    T3 --> T4["('b', 'b')<br/>khớp ký tự"]
    T4 --> T5(["('', '') → đúng"])
```

Hàng `i = m` (phần còn lại của `s` rỗng) rất quan trọng: mẫu như `"a*b*"` vẫn khớp chuỗi rỗng bằng cách bỏ qua mọi cặp `x*`.

### Các bước giải

1. Tạo bảng `(m+1) x (n+1)` toàn `false`; `dp[m][n] = true` (rỗng khớp rỗng).
2. Với `i` từ `m` về 0, `j` từ `n - 1` về 0: tính `first`, rồi áp dụng một trong hai công thức tùy `p[j+1]` có là `*` hay không.
3. Trả về `dp[0][0]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô O(1).
- **Bộ nhớ:** O(m·n) cho bảng (có thể thu gọn còn hai hàng).

### Sau bài này bạn nên biết

- Khi một ký hiệu cho phép "lặp tùy ý", hãy mô hình hóa nó bằng hai nhánh: **dừng** (bỏ ký hiệu) hoặc **dùng thêm một lần rồi ở lại** trạng thái cũ. Mẹo này xuất hiện lại trong bài túi vô hạn (unbounded knapsack) và [44. Wildcard Matching](#p0044).
- Đơn vị xử lý của mẫu là cặp `x*`; luôn nhìn trước một ký tự (`p[j+1]`).
- Đừng quên các trường hợp chuỗi rỗng: hàng `i = m` của bảng phải được tính, không được bỏ qua.
- Đệ quy có ghi nhớ và bảng từ dưới lên là cùng một thuật toán; chọn cách nào dễ viết đúng hơn với bạn.

### Bài nâng cao gợi ý

- [44. Wildcard Matching](#p0044): khớp mẫu với `?` và `*` độc lập; có thể dùng cùng khung DP, hoặc tham lam với O(1) bộ nhớ.
- [72. Edit Distance](#p0072): DP hai chuỗi kinh điển, giúp quen với việc đọc các ô láng giềng.
- [115. Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/): đếm số cách khớp thay vì chỉ hỏi có khớp không.

### Bài liên quan (cùng tag)

- [44. Wildcard Matching](#p0044) (Dynamic Programming, Recursion, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)
- [87. Scramble String](#p0087) (Dynamic Programming, String)

---

## <a id="p0044"></a>44. Wildcard Matching

**Độ khó:** Khó · **Tag:** String, Dynamic Programming, Greedy, Recursion · [Đề bài trên LeetCode](https://leetcode.com/problems/wildcard-matching/) · [Lời giải 4 ngôn ngữ](../../hard/0044-wildcard-matching/)

### Bài toán hỏi gì

Kiểm tra một mẫu có khớp với **toàn bộ** một chuỗi không. Trong mẫu, `?` khớp đúng một ký tự bất kỳ, còn `*` khớp một dãy ký tự bất kỳ, kể cả dãy rỗng.

### Cách nghĩ

- **Khác [10. Regular Expression Matching](#p0010) ở đâu:** ở đây `*` đứng **độc lập**, tự nó khớp mọi đoạn. Câu hỏi khó vẫn là "`*` nên ăn bao nhiêu ký tự?".
- **Cách 1, DP (an toàn):** `dp[i][j]` = "`s[:i]` khớp `p[:j]`?". Với `*`, hai nhánh giống mẹo của bài 10: `*` khớp rỗng (`dp[i][j-1]`) hoặc ăn thêm một ký tự và ở lại (`dp[i-1][j]`). O(m·n) thời gian và bộ nhớ.
- **Cách 2, tham lam (lời giải trong kho):** đi hai con trỏ trên `s` và `p`. Ký tự thường và `?` khớp một-một. Gặp `*`: tạm cho nó khớp **rỗng**, nhưng ghi nhớ vị trí của nó (`star`) và vị trí trong `s` lúc đó (`mark`). Nếu sau này gặp chỗ không khớp, quay lại cho `*` đó **ăn thêm một ký tự** rồi thử tiếp ngay sau nó.
- **Câu hỏi then chốt: vì sao chỉ cần quay lại dấu `*` gần nhất?** Khi đã tới một `*` mới, phần mẫu trước nó đã khớp được với một tiền tố của `s`. Dấu `*` mới có thể nuốt mọi ký tự thừa mà một dấu `*` cũ hơn lẽ ra sẽ nuốt. Vì vậy thử lại các `*` cũ không bao giờ tìm ra cách khớp mà `*` gần nhất bỏ lỡ. Nhận xét này biến quay lui mũ thành một vòng lặp với O(1) bộ nhớ.
- Khi `s` đã hết, phần còn lại của `p` chỉ được phép toàn là `*`.

### Kiến thức cần có trước

- [10. Regular Expression Matching](#p0010): mô hình "dùng thêm một lần rồi ở lại".
- Kỹ thuật hai con trỏ trên hai chuỗi.
- Ý tưởng quay lui có giới hạn (chỉ quay lại điểm lựa chọn gần nhất).

### Ý tưởng và sơ đồ

Vòng lặp chính của cách tham lam:

```mermaid
flowchart TD
    L{"i < len(s)?"} -- "Không" --> T["Bỏ các '*' còn lại ở cuối p<br/>đúng khi j == len(p)"]
    L -- "Có" --> A{"p[j] là '?' hoặc bằng s[i]?"}
    A -- "Có" --> M["i++, j++"] --> L
    A -- "Không" --> B{"p[j] là '*'?"}
    B -- "Có" --> R["star = j, mark = i<br/>j++ ('*' tạm khớp rỗng)"] --> L
    B -- "Không" --> C{"Đã gặp '*' nào chưa?"}
    C -- "Có" --> K["mark++, i = mark, j = star + 1<br/>('*' ăn thêm một ký tự)"] --> L
    C -- "Không" --> F(["Sai"])
```

Lần theo `s = "abcd"`, `p = "a*d"`:

```mermaid
flowchart LR
    S1["'a' khớp 'a'<br/>i=1, j=1"] --> S2["gặp '*'<br/>star=1, mark=1, j=2"]
    S2 --> S3["'b' ≠ 'd'<br/>'*' ăn 'b': i=2, j=2"]
    S3 --> S4["'c' ≠ 'd'<br/>'*' ăn 'c': i=3, j=2"]
    S4 --> S5["'d' khớp 'd'<br/>i=4, j=3"]
    S5 --> S6(["s hết, p hết: đúng"])
```

### Các bước giải

1. `i = j = 0`, `star = -1`, `mark = 0`.
2. Trong khi `i < len(s)`, xử lý theo bốn trường hợp như sơ đồ trên.
3. Khi `s` đã hết, tăng `j` qua mọi `*` ở cuối mẫu; trả về `j == len(p)`.

### Độ phức tạp

- **Thời gian:** O(m·n) trong trường hợp xấu nhất (nhiều lần ăn thêm trên chuỗi dài), gần O(m + n) với dữ liệu thông thường.
- **Bộ nhớ:** O(1) (so với O(m·n) hoặc O(n) của cách DP).

### Sau bài này bạn nên biết

- Một bài DP đôi khi có lời giải tham lam nhờ một nhận xét về cấu trúc (ở đây: chỉ `*` gần nhất là quan trọng). Hãy chứng minh nhận xét trước khi tin nó.
- Mẫu **"ghi nhớ điểm quay lui gần nhất"** là phiên bản rút gọn của quay lui.
- So sánh với [10. Regular Expression Matching](#p0010): ở bài 10, `*` phụ thuộc ký tự đứng trước nên mẹo tham lam này không áp dụng được.
- Đừng quên các `*` thừa ở cuối mẫu và trường hợp chuỗi rỗng.

### Bài nâng cao gợi ý

- [10. Regular Expression Matching](#p0010): khớp biểu thức chính quy với `.` và `*` gắn với ký tự trước; cần DP thật sự.
- [72. Edit Distance](#p0072): luyện thêm DP trên hai chuỗi.
- [115. Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/): đếm số cách khớp, phải dùng DP chứ không tham lam được.

### Bài liên quan (cùng tag)

- [10. Regular Expression Matching](#p0010) (Dynamic Programming, Recursion, String)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [45. Jump Game II](11-tham-lam.md#p0045) (Dynamic Programming, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Dynamic Programming, Greedy)

---

## <a id="p0053"></a>53. Maximum Subarray

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-subarray/) · [Lời giải 4 ngôn ngữ](../../medium/0053-maximum-subarray/)

### Bài toán hỏi gì

Cho một mảng số nguyên (có thể có số âm), tìm tổng lớn nhất của một đoạn con **liên tiếp, khác rỗng**.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp đầu-cuối `(i, j)` và tính tổng: O(n³), hoặc O(n²) nếu cộng dồn khi mở rộng `j`. Với n tới 10⁵ vẫn quá chậm.
- **Câu hỏi then chốt:** đoạn tốt nhất phải *kết thúc* ở đâu đó. Vậy hãy hỏi một câu nhỏ hơn: *"đoạn tốt nhất **kết thúc đúng tại** chỉ số `i` có tổng bao nhiêu?"* Gọi đó là `cur(i)`.
- Một đoạn kết thúc tại `i` hoặc chỉ gồm `nums[i]`, hoặc là một đoạn kết thúc tại `i - 1` nối thêm `nums[i]`. Đoạn kết thúc tại `i - 1` tốt nhất có tổng `cur(i - 1)`. Vậy `cur(i) = max(nums[i], cur(i - 1) + nums[i])`.
- Diễn giải bằng lời: **nếu phần "mang theo" từ bên trái có tổng âm, nó chỉ làm hại, hãy bỏ nó và bắt đầu lại.** Đáp án là `cur` lớn nhất từng thấy.
- Đây là thuật toán **Kadane**, một DP một chiều chỉ cần giá trị ngay trước nên dùng O(1) bộ nhớ.
- Cách chia để trị (đoạn tốt nhất nằm bên trái, bên phải, hoặc vắt qua giữa) cũng đúng nhưng O(n log n) và dài hơn.

### Kiến thức cần có trước

- Mảng, vòng lặp, `max`.
- Ý tưởng DP "trạng thái kết thúc tại `i`" (xem phần mở đầu chương).
- Biết rằng thêm một số âm vào tổng làm tổng giảm.

### Ý tưởng và sơ đồ

Với `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]`:

```mermaid
flowchart LR
    A["-2<br/>cur=-2, best=-2"] --> B["1<br/>bỏ -2, cur=1<br/>best=1"]
    B --> C["-3<br/>cur=-2<br/>best=1"]
    C --> D["4<br/>bỏ -2, cur=4<br/>best=4"]
    D --> E["-1<br/>cur=3"]
    E --> F["2<br/>cur=5, best=5"]
    F --> G["1<br/>cur=6, best=6"]
    G --> H["-5<br/>cur=1"]
    H --> I["4<br/>cur=5"]
    I --> R(["Đáp án 6:<br/>đoạn [4, -1, 2, 1]"])
```

Quyết định ở mỗi phần tử:

```mermaid
flowchart TD
    X["Phần tử x"] --> Q{"cur trước đó < 0?"}
    Q -- "Có: phần trước chỉ làm hại" --> N["cur = x (bắt đầu đoạn mới)"]
    Q -- "Không" --> K["cur = cur + x (nối dài)"]
    N --> B["best = max(best, cur)"]
    K --> B
```

### Các bước giải

1. Đặt `best = cur = nums[0]`.
2. Với mỗi phần tử `x` từ vị trí 1: `cur = max(x, cur + x)`, rồi `best = max(best, cur)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **"tốt nhất kết thúc tại i"**: khi đề hỏi về đoạn con liên tiếp, cố định điểm kết thúc biến bài toán hai chiều (đầu, cuối) thành một chiều.
- Khởi tạo bằng `nums[0]` chứ không phải 0: nếu mọi số đều âm, đáp án là số lớn nhất (âm), không phải 0.
- Phân biệt hai đại lượng: `cur` (bắt buộc kết thúc tại `i`) và `best` (đáp án toàn cục). Nhiều bài DP cần cả hai.
- Muốn biết luôn vị trí đoạn: ghi lại chỉ số bắt đầu mỗi khi "bắt đầu lại".

### Bài nâng cao gợi ý

- [152. Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/): cùng ý "kết thúc tại i", nhưng vì số âm đổi dấu nên phải giữ cả tích lớn nhất và nhỏ nhất.
- [918. Maximum Sum Circular Subarray](https://leetcode.com/problems/maximum-sum-circular-subarray/): mảng vòng; đáp án là max của Kadane thường và (tổng - đoạn có tổng nhỏ nhất).
- [121. Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/): Kadane trên dãy chênh lệch giá giữa hai ngày liên tiếp.
- [1749. Maximum Absolute Sum of Any Subarray](https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/): chạy Kadane cho cả max và min.

### Bài liên quan (cùng tag)

- [4. Median of Two Sorted Arrays](08-tim-kiem-nhi-phan.md#p0004) (Array, Divide and Conquer)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming)
- [63. Unique Paths II](#p0063) (Array, Dynamic Programming)
- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming)

---

## <a id="p0062"></a>62. Unique Paths

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Combinatorics · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-paths/) · [Lời giải 4 ngôn ngữ](../../medium/0062-unique-paths/)

### Bài toán hỏi gì

Một robot đứng ở ô trên cùng bên trái của lưới `m x n`, mỗi bước chỉ được đi sang phải hoặc xuống dưới. Đếm số đường đi khác nhau tới ô dưới cùng bên phải.

### Cách nghĩ

- **Ngây thơ:** đệ quy thử "phải" rồi "xuống" ở mỗi ô. Số đường đi tăng theo cấp số mũ (với lưới 100 x 100 là một con số khổng lồ), nên liệt kê từng đường là không thể.
- **Nhìn bước cuối:** mọi đường tới ô `(r, c)` đều đến từ ô ngay **trên** hoặc ô ngay **bên trái**; hai nhóm đường này rời nhau. Vậy `paths(r, c) = paths(r - 1, c) + paths(r, c - 1)`.
- Hàng đầu và cột đầu chỉ có một đường (đi thẳng), nên bằng 1.
- Mỗi ô chỉ cần hàng trên và ô bên trái trong cùng hàng, nên **một mảng một chiều** là đủ: trước khi cập nhật, `row[c]` đang giữ giá trị của hàng trên; `row[c - 1]` đã là giá trị mới của hàng hiện tại. Chỉ một phép `row[c] += row[c - 1]`.
- **Góc nhìn tổ hợp:** mỗi đường đi là một dãy gồm `m - 1` bước xuống và `n - 1` bước sang phải theo thứ tự nào đó, nên số đường là `C(m + n - 2, m - 1)`. Công thức đẹp, nhưng DP tổng quát hơn: thêm vật cản ([63. Unique Paths II](#p0063)) hay chi phí ([64. Minimum Path Sum](#p0064)) là công thức tổ hợp hết dùng được.

### Kiến thức cần có trước

- Mảng hai chiều, chỉ số hàng/cột.
- Mẫu "nhìn bước cuối" của [70. Climbing Stairs](#p0070).
- (Tùy chọn) tổ hợp chập `k` của `n`.

### Ý tưởng và sơ đồ

Bảng số đường đi cho lưới 3 x 4; mỗi ô bằng ô trên cộng ô trái:

```mermaid
flowchart LR
    subgraph H0["Hàng 0"]
        A00["1"] --> A01["1"] --> A02["1"] --> A03["1"]
    end
    subgraph H1["Hàng 1"]
        A10["1"] --> A11["2"] --> A12["3"] --> A13["4"]
    end
    subgraph H2["Hàng 2"]
        A20["1"] --> A21["3"] --> A22["6"] --> A23(["10"])
    end
    A01 --> A11
    A02 --> A12
    A03 --> A13
    A11 --> A21
    A12 --> A22
    A13 --> A23
```

Cập nhật tại chỗ trên một hàng: giá trị cũ của `row[c]` chính là "từ trên xuống".

```mermaid
flowchart TD
    O["row trước: [1, 2, 3, 4] (hàng 1)"] --> C1["c=1: row[1] = 2 + 1 = 3"]
    C1 --> C2["c=2: row[2] = 3 + 3 = 6"]
    C2 --> C3["c=3: row[3] = 4 + 6 = 10"]
    C3 --> N["row sau: [1, 3, 6, 10] (hàng 2)"]
```

### Các bước giải

1. `row = [1] * n` (hàng đầu).
2. Lặp `m - 1` lần: với `c` từ 1 tới `n - 1`, `row[c] += row[c - 1]`.
3. Trả về `row[n - 1]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô một phép cộng.
- **Bộ nhớ:** O(n), chỉ một hàng.

### Sau bài này bạn nên biết

- Mẫu **DP trên lưới**: giá trị một ô ghép từ các ô có thể đi tới nó.
- Kỹ thuật **cuộn hàng**: duyệt theo thứ tự sao cho ô cần đọc "cũ" chưa bị ghi đè và ô cần đọc "mới" đã được ghi.
- Khi bài có lời giải đóng (tổ hợp), vẫn nên nắm cách DP vì nó chịu được biến thể.
- Tính `C(m + n - 2, m - 1)` trực tiếp phải cẩn thận tràn số; nhân và chia xen kẽ để giữ số nhỏ.

### Bài nâng cao gợi ý

- [63. Unique Paths II](#p0063): thêm ô cấm; ô cấm có 0 đường.
- [64. Minimum Path Sum](#p0064): thay "đếm" bằng "chi phí nhỏ nhất", phép cộng thành `min`.
- [120. Triangle](https://leetcode.com/problems/triangle/): DP trên tam giác, cùng ý "lấy từ các ô kề phía trên".
- [980. Unique Paths III](https://leetcode.com/problems/unique-paths-iii/): đi được bốn hướng và phải qua mọi ô trống, DP lưới không còn dùng được, phải quay lui.

### Bài liên quan (cùng tag)

- [70. Climbing Stairs](#p0070) (Dynamic Programming, Math)
- [96. Unique Binary Search Trees](#p0096) (Dynamic Programming, Math)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [7. Reverse Integer](05-toan-va-bit.md#p0007) (Math)
- [9. Palindrome Number](05-toan-va-bit.md#p0009) (Math)

---

## <a id="p0063"></a>63. Unique Paths II

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-paths-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0063-unique-paths-ii/)

### Bài toán hỏi gì

Giống bài đếm đường đi trên lưới (chỉ sang phải hoặc xuống), nhưng một số ô là vật cản không được bước vào. Đếm số đường đi từ góc trên trái tới góc dưới phải tránh mọi vật cản.

### Cách nghĩ

- **Xuất phát từ [62. Unique Paths](#p0062):** số đường vào một ô = số đường vào ô trên + số đường vào ô trái.
- **Câu hỏi then chốt:** vật cản thay đổi công thức thế nào? Một ô bị chặn thì *không có đường nào đi vào nó*, nên giá trị của nó bằng 0. Sau đó nó tự động "không đóng góp" gì cho ô bên phải và ô bên dưới. Không cần trường hợp đặc biệt nào khác.
- Công thức tổ hợp của bài 62 hết dùng được (phải trừ đi các đường qua vật cản, rất rối), trong khi DP chỉ cần thêm một dòng `if`.
- Cạm bẫy của bài 62 là "hàng đầu và cột đầu đều bằng 1". Ở đây sai: một vật cản trên hàng đầu chặn mọi ô bên phải nó. Cách gọn nhất là **không khởi tạo riêng hàng/cột đầu**, mà đặt `ways[0] = 1` "trước khi nhìn vào lưới" rồi để công thức chung tự xử lý.

### Kiến thức cần có trước

- [62. Unique Paths](#p0062): DP lưới và cuộn hàng.
- Hiểu vì sao giá trị 0 "tự lan" đúng trong phép cộng.

### Ý tưởng và sơ đồ

Lưới 3 x 3 có vật cản ở giữa (ký hiệu X):

```mermaid
flowchart LR
    subgraph H0["Hàng 0"]
        A00["1"] --> A01["1"] --> A02["1"]
    end
    subgraph H1["Hàng 1"]
        A10["1"] --> A11["X = 0"] --> A12["0 + 1 = 1"]
    end
    subgraph H2["Hàng 2"]
        A20["1"] --> A21["0 + 1 = 1"] --> A22(["1 + 1 = 2"])
    end
    A01 --> A11
    A02 --> A12
    A11 --> A21
    A12 --> A22
```

Quyết định tại mỗi ô khi cuộn một hàng `ways`:

```mermaid
flowchart TD
    C["Ô (i, j)"] --> Q{"Ô là vật cản?"}
    Q -- "Có" --> Z["ways[j] = 0"]
    Q -- "Không" --> Q2{"j > 0?"}
    Q2 -- "Có" --> ADD["ways[j] += ways[j-1]<br/>(trên + trái)"]
    Q2 -- "Không" --> KEEP["giữ ways[0]<br/>(chỉ từ trên xuống)"]
```

Nếu ô xuất phát là vật cản, bước đầu tiên đã đặt `ways[0] = 0`, và cả lưới đúng là 0 đường.

### Các bước giải

1. `ways = [0] * cols`, rồi `ways[0] = 1`.
2. Duyệt từng hàng, từng cột `j`:
   - Nếu ô là vật cản: `ways[j] = 0`.
   - Ngược lại nếu `j > 0`: `ways[j] += ways[j - 1]`.
3. Trả về `ways[cols - 1]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô xét một lần.
- **Bộ nhớ:** O(n) cho hàng cuộn.

### Sau bài này bạn nên biết

- Ràng buộc "không được đi qua" trong DP đếm thường chỉ là **gán giá trị 0** cho trạng thái đó.
- Đừng khởi tạo biên bằng giả định ("hàng đầu toàn 1") khi biên cũng có thể bị chặn; hãy để công thức chung xử lý biên.
- Kiểm tra các trường hợp góc: vật cản ở ô đầu, ở ô đích, lưới chỉ một hàng hoặc một cột.

### Bài nâng cao gợi ý

- [64. Minimum Path Sum](#p0064): cùng khung DP lưới, chuyển từ đếm sang tối ưu chi phí.
- [174. Dungeon Game](https://leetcode.com/problems/dungeon-game/): DP lưới phải tính **ngược** từ đích về đầu vì điều kiện "máu luôn dương".
- [1289. Minimum Falling Path Sum II](https://leetcode.com/problems/minimum-falling-path-sum-ii/): DP theo hàng với ràng buộc giữa hai hàng liên tiếp.

### Bài liên quan (cùng tag)

- [64. Minimum Path Sum](#p0064) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)

---

## <a id="p0064"></a>64. Minimum Path Sum

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-path-sum/) · [Lời giải 4 ngôn ngữ](../../medium/0064-minimum-path-sum/)

### Bài toán hỏi gì

Mỗi ô của lưới có một chi phí không âm. Đi từ ô trên trái tới ô dưới phải, mỗi bước sang phải hoặc xuống, tìm tổng chi phí nhỏ nhất của các ô đi qua (tính cả hai đầu).

### Cách nghĩ

- **Ngây thơ:** thử mọi đường đi, số đường tăng theo cấp số mũ.
- **Tham lam có được không?** "Luôn bước sang ô kề rẻ hơn" là sai: một bước rẻ bây giờ có thể dẫn vào vùng rất đắt phía sau. Với lưới `[[1, 2, 1], [1, 100, 1], [100, 100, 1]]`, tham lam bước xuống ô 1 (rẻ hơn ô 2), rồi buộc phải qua một ô 100, tổng ít nhất 104; trong khi đi hết hàng đầu rồi xuống chỉ tốn 6. Ta cần xét mọi đường, nhưng một cách thông minh.
- **Cấu trúc con tối ưu:** nếu đường rẻ nhất tới `(i, j)` đi qua ô trên, thì đoạn đầu của nó phải là đường rẻ nhất tới ô trên (nếu không, thay bằng đường rẻ hơn sẽ được đường tốt hơn, vô lý). Vậy
  `best(i, j) = grid[i][j] + min(best(i - 1, j), best(i, j - 1))`.
- Đây đúng là khung của [62. Unique Paths](#p0062), chỉ đổi phép **cộng (đếm)** thành **min (tối ưu)**, và cộng thêm chi phí ô.
- Biên: hàng đầu chỉ đến được từ bên trái, cột đầu chỉ từ bên trên.

### Kiến thức cần có trước

- [62. Unique Paths](#p0062), [63. Unique Paths II](#p0063): DP lưới và cuộn hàng.
- Khái niệm cấu trúc con tối ưu.

### Ý tưởng và sơ đồ

Với lưới `[[1, 3, 1], [1, 5, 1], [4, 2, 1]]`, bảng `best`:

```mermaid
flowchart LR
    subgraph H0["Hàng 0"]
        B00["1"] --> B01["1+3 = 4"] --> B02["4+1 = 5"]
    end
    subgraph H1["Hàng 1"]
        B10["1+1 = 2"] --> B11["min(4,2)+5 = 7"] --> B12["min(5,7)+1 = 6"]
    end
    subgraph H2["Hàng 2"]
        B20["2+4 = 6"] --> B21["min(7,6)+2 = 8"] --> B22(["min(6,8)+1 = 7"])
    end
    B01 --> B11
    B02 --> B12
    B10 --> B20
    B11 --> B21
    B12 --> B22
```

Đường tối ưu (tổng 7) là 1 → 3 → 1 → 1 → 1: đi sang phải hết hàng đầu rồi xuống.

Phân loại ô khi duyệt:

```mermaid
flowchart TD
    C["Ô (i, j)"] --> Q1{"i = 0 và j = 0?"}
    Q1 -- "Có" --> S["best[0] = grid[0][0]"]
    Q1 -- "Không" --> Q2{"i = 0?"}
    Q2 -- "Có" --> R["chỉ từ trái:<br/>best[j] = best[j-1] + ô"]
    Q2 -- "Không" --> Q3{"j = 0?"}
    Q3 -- "Có" --> D["chỉ từ trên:<br/>best[0] += ô"]
    Q3 -- "Không" --> M["best[j] = min(best[j], best[j-1]) + ô"]
```

### Các bước giải

1. `best = [0] * cols`.
2. Duyệt các ô theo thứ tự hàng rồi cột, áp dụng bốn trường hợp như sơ đồ trên.
3. Trả về `best[cols - 1]`.

### Độ phức tạp

- **Thời gian:** O(m·n).
- **Bộ nhớ:** O(n) cho hàng cuộn (hoặc O(1) nếu được phép ghi đè lên lưới).

### Sau bài này bạn nên biết

- Cùng một khung DP có thể trả lời nhiều câu hỏi: **đếm** dùng `+`, **tối ưu** dùng `min`/`max`, **khả thi** dùng `or`.
- Phản ví dụ cho tham lam là cách nhanh để quyết định cần DP.
- Muốn in ra đường đi: lưu bảng đầy đủ (hoặc lưu hướng đến), rồi lần ngược từ đích.
- Chi phí âm không làm hỏng bài này vì không đi lùi được (đồ thị không có chu trình), nhưng sẽ làm hỏng nếu cho đi bốn hướng (khi đó cần thuật toán đường đi ngắn nhất như Dijkstra hay Bellman-Ford).

### Bài nâng cao gợi ý

- [120. Triangle](https://leetcode.com/problems/triangle/): DP đường đi nhỏ nhất trên tam giác, có thể tính từ dưới lên.
- [931. Minimum Falling Path Sum](https://leetcode.com/problems/minimum-falling-path-sum/): mỗi ô nhận từ ba ô phía trên.
- [174. Dungeon Game](https://leetcode.com/problems/dungeon-game/): phải DP ngược từ đích vì ràng buộc nằm ở mọi tiền tố đường đi.
- [741. Cherry Pickup](https://leetcode.com/problems/cherry-pickup/): hai đường đi cùng lúc, trạng thái thành ba chiều.

### Bài liên quan (cùng tag)

- [63. Unique Paths II](#p0063) (Array, Dynamic Programming, Matrix)
- [85. Maximal Rectangle](07-ngan-xep.md#p0085) (Array, Dynamic Programming, Matrix)
- [36. Valid Sudoku](01-mang-va-bang-bam.md#p0036) (Array, Matrix)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Matrix)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming)

---

## <a id="p0070"></a>70. Climbing Stairs

**Độ khó:** Dễ · **Tag:** Math, Dynamic Programming, Memoization · [Đề bài trên LeetCode](https://leetcode.com/problems/climbing-stairs/) · [Lời giải 4 ngôn ngữ](../../easy/0070-climbing-stairs/)

### Bài toán hỏi gì

Một cầu thang có `n` bậc, mỗi lần ta bước lên 1 hoặc 2 bậc. Hỏi có bao nhiêu chuỗi bước khác nhau để dừng đúng ở bậc trên cùng.

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi chuỗi bước bằng đệ quy: ở mỗi bậc, thử bước 1 rồi thử bước 2. Cây đệ quy phân nhánh đôi nên số lời gọi tăng theo cấp số mũ (khoảng 1,6ⁿ), với `n = 45` là quá chậm.
- **Nhìn bước cuối:** thay vì nghĩ từ dưới lên "bước tiếp theo là gì", hãy hỏi *"bước cuối cùng để chạm bậc `n` là gì?"*. Chỉ có hai khả năng: bước 1 bậc từ bậc `n - 1`, hoặc bước 2 bậc từ bậc `n - 2`. Hai nhóm này không trùng nhau và phủ hết mọi cách.
- Từ đó `ways(n) = ways(n - 1) + ways(n - 2)`: chính là dãy Fibonacci.
- Đệ quy ngây thơ chậm vì tính `ways(k)` lặp lại rất nhiều lần (bài toán con chồng lấn). Tính từ dưới lên, mỗi giá trị chỉ tính một lần, và vì chỉ cần hai giá trị trước, hai biến là đủ.

### Kiến thức cần có trước

- Đệ quy và khái niệm cây lời gọi đệ quy.
- Dãy Fibonacci.
- Nguyên lý cộng trong đếm: nếu các trường hợp rời nhau và phủ hết, tổng số cách bằng tổng số cách của từng trường hợp.

### Ý tưởng và sơ đồ

Cây đệ quy ngây thơ cho `n = 5` cho thấy `ways(3)` bị tính hai lần, `ways(2)` ba lần. Đó là dấu hiệu của DP:

```mermaid
flowchart TD
    A["ways(5)"] --> B["ways(4)"]
    A --> C["ways(3)"]
    B --> D["ways(3)"]
    B --> E["ways(2)"]
    C --> F["ways(2)"]
    C --> G["ways(1)"]
    D --> H["ways(2)"]
    D --> I["ways(1)"]
```

Tính từ dưới lên, chỉ giữ hai giá trị gần nhất:

```mermaid
flowchart LR
    S0["bậc 0: 1"] --> S1["bậc 1: 1"] --> S2["bậc 2: 1+1 = 2"] --> S3["bậc 3: 1+2 = 3"] --> S4["bậc 4: 2+3 = 5"] --> S5(["bậc 5: 3+5 = 8"])
```

Quy ước `ways(0) = 1` (chuỗi rỗng là một cách "đứng yên ở chân cầu thang") giúp công thức đúng ngay cả với `n = 2`.

### Các bước giải

1. Đặt `prev = 1` (bậc 0) và `cur = 1` (bậc 1).
2. Lặp `n - 1` lần: `prev, cur = cur, prev + cur`.
3. Trả về `cur`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi bậc tính một phép cộng.
- **Bộ nhớ:** O(1), chỉ hai biến.

### Sau bài này bạn nên biết

- Mẫu **"nhìn bước cuối"**: chia mọi lời giải theo bước cuối cùng, mỗi khả năng là một số hạng trong công thức.
- Dấu hiệu nhận ra DP: cây đệ quy có các nút lặp lại.
- Ba mức tối ưu của cùng một ý: đệ quy (mũ) → ghi nhớ hoặc lập bảng (O(n) thời gian, O(n) bộ nhớ) → biến cuộn (O(1) bộ nhớ).
- Chọn điều kiện biên cẩn thận (`ways(0) = 1`) thường làm code gọn hơn so với xử lý riêng `n = 1`, `n = 2`.
- Với `n ≤ 45` kết quả vừa số nguyên 32 bit có dấu; nếu `n` lớn hơn phải dùng số 64 bit hoặc số lớn.

### Bài nâng cao gợi ý

- [746. Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/): cùng cấu trúc bước 1 hoặc 2, nhưng tìm chi phí nhỏ nhất thay vì đếm.
- [198. House Robber](https://leetcode.com/problems/house-robber/): DP tuyến tính "lấy hay bỏ phần tử này", cũng chỉ cần hai giá trị trước.
- [91. Decode Ways](#p0091): Fibonacci "có điều kiện": mỗi nhánh chỉ được cộng khi chữ số hợp lệ.
- [322. Coin Change](https://leetcode.com/problems/coin-change/): tổng quát hóa từ "bước 1 hoặc 2" thành "bước bằng mệnh giá bất kỳ".

### Bài liên quan (cùng tag)

- [62. Unique Paths](#p0062) (Dynamic Programming, Math)
- [96. Unique Binary Search Trees](#p0096) (Dynamic Programming, Math)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Math)
- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming)
- [7. Reverse Integer](05-toan-va-bit.md#p0007) (Math)
- [9. Palindrome Number](05-toan-va-bit.md#p0009) (Math)

---

## <a id="p0072"></a>72. Edit Distance

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/edit-distance/) · [Lời giải 4 ngôn ngữ](../../medium/0072-edit-distance/)

### Bài toán hỏi gì

Cho hai từ, tìm số thao tác ít nhất để biến từ thứ nhất thành từ thứ hai, với ba loại thao tác trên từng ký tự: chèn, xóa, thay thế. Đại lượng này gọi là khoảng cách Levenshtein.

### Cách nghĩ

- **Ngây thơ:** thử mọi dãy thao tác là không thể, số khả năng bùng nổ.
- **Thu hẹp câu hỏi:** bài toán trên hai chuỗi gần như luôn được giải bằng cách xét **tiền tố**. Đặt `dp[i][j]` = số thao tác ít nhất để biến `i` ký tự đầu của `word1` thành `j` ký tự đầu của `word2`.
- **Nhìn ký tự cuối:** gọi `a = word1[i-1]`, `b = word2[j-1]`.
  - Nếu `a == b`: không cần đụng tới chúng, `dp[i][j] = dp[i-1][j-1]`.
  - Nếu khác, thao tác cuối cùng trong một kịch bản tối ưu "xử lý" ký tự cuối theo đúng một trong ba cách:
    - **thay** `a` bằng `b`: `1 + dp[i-1][j-1]`;
    - **xóa** `a`: `1 + dp[i-1][j]`;
    - **chèn** `b` vào cuối: `1 + dp[i][j-1]`.
    Lấy nhỏ nhất.
- Biên: biến chuỗi rỗng thành `j` ký tự cần `j` lần chèn; biến `i` ký tự thành rỗng cần `i` lần xóa.
- Vì sao tin được công thức? Mọi kịch bản sửa đều có thể sắp lại để ký tự cuối được xử lý sau cùng, nên ba nhánh trên phủ hết mọi khả năng.

### Kiến thức cần có trước

- Mảng hai chiều và DP trên lưới ([62. Unique Paths](#p0062), [64. Minimum Path Sum](#p0064)).
- Khái niệm tiền tố của chuỗi.
- Cuộn hàng: giữ một hàng thay cho cả bảng.

### Ý tưởng và sơ đồ

Mỗi ô phụ thuộc ba ô láng giềng:

```mermaid
flowchart LR
    D["dp[i-1][j-1]<br/>(chéo)"] -- "giống nhau: +0<br/>khác: thay +1" --> C["dp[i][j]"]
    U["dp[i-1][j]<br/>(trên)"] -- "xóa a: +1" --> C
    L["dp[i][j-1]<br/>(trái)"] -- "chèn b: +1" --> C
```

Bảng cho `"horse"` → `"ros"` (hàng: tiền tố của horse, cột: tiền tố của ros):

```
        ""  r  o  s
    ""   0  1  2  3
    h    1  1  2  3
    o    2  2  1  2
    r    3  2  2  2
    s    4  3  3  2
    e    5  4  4  3
```

Đáp án 3: thay `h` → `r`, xóa `r`, xóa `e`.

Khi cuộn còn một hàng, ô "chéo" bị ghi đè trước khi dùng, nên phải lưu tạm:

```mermaid
flowchart TD
    S["Đầu hàng i: diag = dp[0], dp[0] = i"] --> J["Với mỗi j"]
    J --> U["up = dp[j] (giá trị hàng i-1)"]
    U --> Q{"word1[i-1] == word2[j-1]?"}
    Q -- "Có" --> E["dp[j] = diag"]
    Q -- "Không" --> N["dp[j] = 1 + min(diag, up, dp[j-1])"]
    E --> M["diag = up (thành ô chéo của j+1)"]
    N --> M
    M --> J
```

### Các bước giải

1. `dp = [0, 1, ..., n]` (hàng của tiền tố rỗng).
2. Với `i` từ 1 tới `m`: `diag = dp[0]`, `dp[0] = i`; rồi với `j` từ 1 tới `n`, làm như sơ đồ trên.
3. Trả về `dp[n]`.

### Độ phức tạp

- **Thời gian:** O(m·n), mỗi ô O(1).
- **Bộ nhớ:** O(n) cho một hàng (có thể chọn chuỗi ngắn hơn làm cột để còn O(min(m, n))).

### Sau bài này bạn nên biết

- Mẫu **DP hai chuỗi trên tiền tố**: `dp[i][j]` và xét ký tự cuối của mỗi chuỗi. Rất nhiều bài chuỗi dùng đúng khung này.
- Mỗi thao tác ứng với một hướng trong bảng: chéo = giữ/thay, trên = xóa, trái = chèn.
- Khi cuộn hàng mà cần ô chéo, phải giữ biến `diag` riêng; đây là lỗi hay gặp nhất.
- Lần ngược bảng đầy đủ từ `dp[m][n]` sẽ cho chính dãy thao tác.

### Bài nâng cao gợi ý

- [1143. Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/): cùng khung bảng, chỉ đổi công thức (giống nhau thì +1 theo đường chéo).
- [583. Delete Operation for Two Strings](https://leetcode.com/problems/delete-operation-for-two-strings/): chỉ được xóa; liên hệ trực tiếp với dãy con chung dài nhất.
- [712. Minimum ASCII Delete Sum for Two Strings](https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/): như 583 nhưng mỗi lần xóa có trọng số.
- [115. Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/): đếm số cách thay vì tối ưu, cũng DP trên hai tiền tố.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [87. Scramble String](#p0087) (Dynamic Programming, String)

---

## <a id="p0087"></a>87. Scramble String

**Độ khó:** Khó · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/scramble-string/) · [Lời giải 4 ngôn ngữ](../../hard/0087-scramble-string/)

### Bài toán hỏi gì

Một chuỗi được "xáo trộn" bằng cách: cắt nó thành hai phần khác rỗng, tùy ý đổi chỗ hai phần, rồi xáo trộn tiếp từng phần theo cùng quy tắc (phần dài 1 giữ nguyên). Cho hai chuỗi cùng độ dài, hỏi chuỗi thứ hai có thể nhận được từ chuỗi thứ nhất bằng cách đó không.

### Cách nghĩ

- **Ngây thơ:** sinh mọi chuỗi xáo trộn của `s1` rồi so. Số khả năng bùng nổ (mỗi tầng có nhiều điểm cắt, mỗi điểm cắt có hai hướng).
- **Nhìn lần cắt đầu tiên:** giả sử `s1` (dài `L`) bị cắt thành phần trái dài `k` và phần phải dài `L - k`. Chỉ có hai khả năng:
  - **Giữ thứ tự:** `k` ký tự đầu của `s2` là bản xáo trộn của phần trái, phần còn lại của `s2` là bản xáo trộn của phần phải.
  - **Đổi chỗ:** `k` ký tự **cuối** của `s2` là bản xáo trộn của phần trái, `L - k` ký tự đầu là bản xáo trộn của phần phải.
- Cả hai đều quy về **cùng câu hỏi trên hai chuỗi con ngắn hơn**. Đây là dấu hiệu của **DP trên đoạn**.
- **Trạng thái:** mọi câu hỏi con đều có dạng "`s1[i : i+L]` có xáo trộn thành `s2[j : j+L]` không?", mô tả bởi ba số `(L, i, j)`. Có O(n³) trạng thái, mỗi trạng thái thử tối đa `L - 1` điểm cắt.
- **Thứ tự tính:** theo `L` tăng dần, vì đoạn dài chỉ cần đoạn ngắn hơn.
- Cách viết top-down (đệ quy + ghi nhớ theo `(i, j, L)`) là cùng thuật toán; thêm bước cắt tỉa "hai đoạn có cùng tập ký tự không?" giúp chạy rất nhanh trong thực tế.

### Kiến thức cần có trước

- DP nói chung và DP trên hai chuỗi ([72. Edit Distance](#p0072)).
- Ý tưởng chia để trị: cắt đôi bài toán.
- Chỉ số chuỗi con `s[i : i+L]`.

### Ý tưởng và sơ đồ

Hai cách khớp một điểm cắt `k`:

```mermaid
flowchart TD
    Q["s1[i..i+L) với s2[j..j+L)?<br/>thử điểm cắt k"] --> K1["Giữ thứ tự"]
    Q --> K2["Đổi chỗ"]
    K1 --> A1["dp[k][i][j]<br/>trái s1 ~ đầu s2"]
    K1 --> B1["dp[L-k][i+k][j+k]<br/>phải s1 ~ cuối s2"]
    K2 --> A2["dp[k][i][j+L-k]<br/>trái s1 ~ k ký tự cuối s2"]
    K2 --> B2["dp[L-k][i+k][j]<br/>phải s1 ~ đầu s2"]
```

Ví dụ `"great"` → `"rgeat"`:

```mermaid
flowchart TD
    R["great ~ rgeat ?"] -- "cắt k=2, giữ thứ tự" --> A["gr ~ rg ?"]
    R -- "cắt k=2, giữ thứ tự" --> B["eat ~ eat ?"]
    A -- "cắt k=1, đổi chỗ" --> A1(["g ~ g, r ~ r: đúng"])
    B --> B1(["giống hệt: đúng"])
```

### Các bước giải

1. Nếu độ dài khác nhau, trả về `false`.
2. Với mọi `i`, `j`: `dp[1][i][j] = (s1[i] == s2[j])`.
3. Với `L` từ 2 tới `n`, mọi `i`, `j` hợp lệ: `dp[L][i][j] = true` nếu tồn tại `k` trong `1..L-1` thỏa một trong hai điều kiện ở sơ đồ trên (dừng sớm khi tìm thấy).
4. Trả về `dp[n][0][0]`.

### Độ phức tạp

- **Thời gian:** O(n⁴): O(n³) trạng thái, mỗi trạng thái thử tới n điểm cắt. Với `n ≤ 30` là dưới một triệu bước.
- **Bộ nhớ:** O(n³) cho bảng.

### Sau bài này bạn nên biết

- Mẫu **DP trên đoạn**: trạng thái là một đoạn (hoặc cặp đoạn cùng độ dài), tính theo độ dài tăng dần, thử mọi điểm cắt.
- Khi hai đoạn luôn có cùng độ dài, chỉ cần `(L, i, j)` thay vì bốn chỉ số.
- Cắt tỉa bằng đếm ký tự là một bất biến cần thiết: nếu hai đoạn không có cùng tập ký tự thì chắc chắn sai.
- Độ phức tạp O(n⁴) chấp nhận được vì `n` nhỏ; luôn đọc giới hạn đề để biết mình được phép tiêu bao nhiêu.

### Bài nâng cao gợi ý

- [312. Burst Balloons](https://leetcode.com/problems/burst-balloons/): DP trên đoạn kinh điển, chọn quả bóng nổ cuối cùng làm điểm chia.
- [516. Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/): DP trên đoạn `[i, j]` đơn giản hơn, tốt để luyện thứ tự tính theo độ dài.
- [1039. Minimum Score Triangulation of Polygon](https://leetcode.com/problems/minimum-score-triangulation-of-polygon/): chọn đỉnh tạo tam giác với cạnh đáy, chia đa giác thành hai đoạn.
- [951. Flip Equivalent Binary Trees](https://leetcode.com/problems/flip-equivalent-binary-trees/): cùng ý "giữ hoặc đổi chỗ hai nửa", nhưng trên cây.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0091"></a>91. Decode Ways

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/decode-ways/) · [Lời giải 4 ngôn ngữ](../../medium/0091-decode-ways/)

### Bài toán hỏi gì

Mỗi chữ cái A..Z được mã hóa thành số 1..26 rồi viết liền nhau thành một chuỗi chữ số. Cho chuỗi chữ số, đếm số cách tách nó trở lại thành dãy chữ cái. Một mảnh không được có số 0 đứng đầu (ví dụ `"06"` không hợp lệ); nếu không tách được thì đáp án là 0.

### Cách nghĩ

- **Ngây thơ:** đệ quy thử cắt 1 chữ số hoặc 2 chữ số ở đầu, đếm mọi cách. Giống [70. Climbing Stairs](#p0070), cây đệ quy phân nhánh đôi, thời gian mũ, và cùng một hậu tố bị xét lại nhiều lần.
- **Nhìn mảnh cuối:** một cách tách hợp lệ của `i + 1` chữ số đầu kết thúc bằng:
  - mảnh **một chữ số** `s[i]`, hợp lệ khi nó là `1..9`; phần trước là một cách tách của `i` chữ số đầu;
  - mảnh **hai chữ số** `s[i-1] s[i]`, hợp lệ khi nó đọc thành `10..26`; phần trước là một cách tách của `i - 1` chữ số đầu.
- Vậy `ways(i + 1) = [s[i] ≠ '0'] · ways(i) + [10 ≤ cặp ≤ 26] · ways(i - 1)`. Đó là **Fibonacci có cổng**: mỗi số hạng chỉ được cộng khi điều kiện đúng.
- Chữ số 0 là nguồn gốc mọi lỗi của bài này. Công thức xử lý nó tự nhiên: `0` không bao giờ đứng một mình được (cổng thứ nhất đóng), và chỉ ghép được nếu đứng sau `1` hoặc `2` (cổng thứ hai). Điều kiện `≥ 10` loại luôn các cặp như `"06"`.
- Chỉ cần hai giá trị trước, nên dùng hai biến.

### Kiến thức cần có trước

- [70. Climbing Stairs](#p0070): công thức Fibonacci và biến cuộn.
- Chuyển hai ký tự chữ số thành số nguyên.

### Ý tưởng và sơ đồ

Với `s = "226"`: các cách là `2|2|6`, `22|6`, `2|26`, tổng 3.

```mermaid
flowchart LR
    E["tiền tố rỗng<br/>ways = 1"] --> A["'2'<br/>một chữ số: +1<br/>ways = 1"]
    A --> B["'22'<br/>'2' hợp lệ: +1<br/>'22' hợp lệ: +1<br/>ways = 2"]
    B --> C(["'226'<br/>'6' hợp lệ: +2<br/>'26' hợp lệ: +1<br/>ways = 3"])
```

Hai cổng tại mỗi vị trí `i`:

```mermaid
flowchart TD
    I["Vị trí i, cur = 0"] --> G1{"s[i] khác '0'?"}
    G1 -- "Có" --> A1["cur += prev1"]
    G1 -- "Không" --> G2
    A1 --> G2{"10 ≤ s[i-1..i] ≤ 26?"}
    G2 -- "Có" --> A2["cur += prev2"]
    G2 -- "Không" --> SH
    A2 --> SH["prev2 = prev1, prev1 = cur"]
```

Ví dụ có số 0: `"100"`. Sau `"10"` có 1 cách; chữ số `0` cuối không đứng một mình được, còn cặp `"00"` không phải `10..26`, nên `cur = 0` và đáp án 0.

### Các bước giải

1. `prev2 = 1` (tiền tố rỗng có một cách), `prev1 = 1` nếu `s[0] ≠ '0'`, ngược lại `0`.
2. Với `i` từ 1 tới `n - 1`: tính `cur` qua hai cổng như sơ đồ, rồi dịch `prev2 = prev1`, `prev1 = cur`.
3. Trả về `prev1`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Mẫu **DP tuyến tính có điều kiện**: công thức giống Fibonacci nhưng từng số hạng có thể bị tắt.
- Quy ước `ways(tiền tố rỗng) = 1` là "phần tử đơn vị" của phép đếm, giúp công thức chạy đúng ở biên.
- Một khi một giá trị bằng 0 xuất hiện liên tiếp hai lần, mọi giá trị sau đều 0: có thể dừng sớm.
- Luôn thử các chuỗi có `0`: `"0"`, `"10"`, `"100"`, `"27"`, `"2101"`.

### Bài nâng cao gợi ý

- [639. Decode Ways II](https://leetcode.com/problems/decode-ways-ii/): thêm ký tự `*` đại diện cho 1..9, số trường hợp ở mỗi cổng nhiều hơn và cần lấy modulo.
- [139. Word Break](https://leetcode.com/problems/word-break/): tổng quát hóa "mảnh cuối có độ dài 1 hoặc 2" thành "mảnh cuối là một từ trong từ điển".
- [1416. Restore The Array](https://leetcode.com/problems/restore-the-array/): mảnh cuối có thể dài nhiều chữ số, giới hạn bởi `k`.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)

---

## <a id="p0096"></a>96. Unique Binary Search Trees

**Độ khó:** Trung bình · **Tag:** Math, Dynamic Programming, Tree, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-binary-search-trees/) · [Lời giải 4 ngôn ngữ](../../medium/0096-unique-binary-search-trees/)

### Bài toán hỏi gì

Đếm số cây nhị phân tìm kiếm (BST) có **hình dạng** khác nhau chứa đúng các giá trị `1..n`, mỗi giá trị một lần. Chỉ cần con số, không cần dựng cây (dựng cây là bài [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095)).

### Cách nghĩ

- **Ngây thơ:** sinh hết mọi cây rồi đếm, như [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095). Số cây tăng gần như `4ⁿ`, quá tốn khi chỉ cần một con số.
- **Chọn gốc:** trong BST chứa `1..n`, nếu gốc là `r` thì cây con trái **bắt buộc** chứa `1..r-1` và cây con phải chứa `r+1..n`. Hai cây con chọn **độc lập** với nhau, nên số cây với gốc `r` = (số cây trái) × (số cây phải) (nguyên lý nhân). Các gốc khác nhau cho cây khác nhau, nên cộng lại (nguyên lý cộng).
- **Quan sát giúp gọn trạng thái:** số BST trên các giá trị `r+1..n` chỉ phụ thuộc **số lượng** giá trị (`n - r`), không phụ thuộc giá trị cụ thể: đổi nhãn `r+1..n` thành `1..n-r` không làm đổi hình dạng. Vậy trạng thái chỉ cần một số `k`.
- Công thức: `count[k] = Σ_{j=0..k-1} count[j] · count[k-1-j]`, với `count[0] = 1` (cây rỗng là một cách). Đây là **số Catalan**.

### Kiến thức cần có trước

- Định nghĩa cây nhị phân tìm kiếm: mọi giá trị bên trái nhỏ hơn gốc, bên phải lớn hơn.
- Nguyên lý cộng và nguyên lý nhân trong tổ hợp.
- DP một chiều với vòng lặp lồng nhau.

### Ý tưởng và sơ đồ

Với `n = 3`, thử từng gốc:

```mermaid
flowchart TD
    N["count[3]"] --> R1["gốc 1<br/>trái: 0 giá trị, phải: 2 giá trị<br/>count[0]·count[2] = 1·2 = 2"]
    N --> R2["gốc 2<br/>trái: 1, phải: 1<br/>count[1]·count[1] = 1·1 = 1"]
    N --> R3["gốc 3<br/>trái: 2, phải: 0<br/>count[2]·count[0] = 2·1 = 2"]
    R1 --> S(["Tổng: 2 + 1 + 2 = 5"])
    R2 --> S
    R3 --> S
```

Bảng phụ thuộc: mỗi `count[k]` cần mọi giá trị nhỏ hơn, nên tính theo `k` tăng dần.

```mermaid
flowchart LR
    C0["count[0] = 1"] --> C1["count[1] = 1"]
    C1 --> C2["count[2] = 2"]
    C2 --> C3["count[3] = 5"]
    C3 --> C4["count[4] = 14"]
    C4 --> C5["count[5] = 42"]
```

### Các bước giải

1. Tạo mảng `count` độ dài `n + 1`, `count[0] = 1`.
2. Với `k` từ 1 tới `n`, với mỗi `j` từ 0 tới `k - 1` (cây trái có `j` nút): `count[k] += count[j] * count[k-1-j]`.
3. Trả về `count[n]`.

### Độ phức tạp

- **Thời gian:** O(n²).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Mẫu **"chọn gốc, nhân hai phía"**: rất nhiều bài đếm cấu trúc đệ quy (cây, cách đặt ngoặc, cách tam giác hóa đa giác) dẫn tới số Catalan.
- Tìm **bất biến** để thu gọn trạng thái: ở đây chỉ số lượng nút quan trọng, không phải giá trị.
- Công thức đóng: `C(2n, n) / (n + 1)`. Số Catalan tăng rất nhanh; với `n = 19` đáp án là 1.767.263.190, vẫn vừa int 32 bit có dấu, nhưng tổng trung gian nên dùng 64 bit cho an toàn.
- Đếm (bài này) rẻ hơn rất nhiều so với liệt kê ([95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095)); đọc kỹ đề hỏi gì trước khi chọn cách.

### Bài nâng cao gợi ý

- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095): cùng ý chọn gốc nhưng phải dựng ra mọi cây.
- [22. Generate Parentheses](09-quay-lui.md#p0022): sinh mọi dãy ngoặc hợp lệ; số dãy cũng là số Catalan.
- [894. All Possible Full Binary Trees](https://leetcode.com/problems/all-possible-full-binary-trees/): chọn kích thước cây trái/phải, ghép mọi tổ hợp.
- [241. Different Ways to Add Parentheses](https://leetcode.com/problems/different-ways-to-add-parentheses/): chọn phép toán "gốc" rồi ghép kết quả hai bên, cùng khung chia đôi.

### Bài liên quan (cùng tag)

- [95. Unique Binary Search Trees II](13-cay-nhi-phan.md#p0095) (Binary Search Tree, Binary Tree, Dynamic Programming, Tree)
- [98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098) (Binary Search Tree, Binary Tree, Tree)
- [99. Recover Binary Search Tree](13-cay-nhi-phan.md#p0099) (Binary Search Tree, Binary Tree, Tree)
- [62. Unique Paths](#p0062) (Dynamic Programming, Math)
- [70. Climbing Stairs](#p0070) (Dynamic Programming, Math)
- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Binary Tree, Tree)

---

## <a id="p0097"></a>97. Interleaving String

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming · [Đề bài trên LeetCode](https://leetcode.com/problems/interleaving-string/) · [Lời giải 4 ngôn ngữ](../../medium/0097-interleaving-string/)

### Bài toán hỏi gì

Cho ba chuỗi `s1`, `s2`, `s3`. Hỏi `s3` có phải là kết quả "trộn" `s1` và `s2` như xào bài không: mỗi ký tự của hai chuỗi được dùng đúng một lần và thứ tự ký tự trong từng chuỗi được giữ nguyên. Câu hỏi mở rộng yêu cầu bộ nhớ phụ O(len(s2)).

### Cách nghĩ

- **Tham lam thất bại:** đi lần lượt qua `s3`, lấy ký tự từ chuỗi nào khớp. Khi ký tự tiếp theo của `s3` khớp với **cả** `s1` và `s2`, ta không biết chọn bên nào; chọn sai có thể kẹt về sau. Ví dụ `s1 = "ac"`, `s2 = "ab"`, `s3 = "abac"`: nếu ưu tiên lấy `a` từ `s1`, phần còn lại là `"c"` và `"ab"`, không khớp được `"bac"`, kẹt. Nhưng lấy `a`, `b` từ `s2` trước rồi `a`, `c` từ `s1` thì được. Đổi vai hai chuỗi sẽ có phản ví dụ cho quy tắc "ưu tiên `s2`", nên không có quy tắc chọn cố định nào đúng.
- **Quay lui:** thử cả hai nhánh khi có xung đột. Đúng nhưng mũ, và rất nhiều nhánh quay về cùng một tình huống "đã dùng `i` ký tự của `s1` và `j` ký tự của `s2`".
- **Quan sát then chốt:** tình huống chỉ phụ thuộc cặp `(i, j)`; vị trí trong `s3` luôn là `i + j`. Vậy chỉ có `(m+1)·(n+1)` trạng thái. Đặt `ok(i, j)` = "`i` ký tự đầu của `s1` và `j` ký tự đầu của `s2` có trộn thành `i + j` ký tự đầu của `s3` không".
- **Nhìn ký tự cuối:** ký tự `s3[i+j-1]` đến từ `s1` (khi đó `s1[i-1]` phải bằng nó và `ok(i-1, j)` đúng) hoặc từ `s2` (tương tự với `ok(i, j-1)`). Đây là DP khả thi: phép kết hợp là `or`.
- Kiểm tra nhanh trước: nếu `len(s1) + len(s2) ≠ len(s3)` thì trả về sai ngay.

### Kiến thức cần có trước

- DP trên lưới ([62. Unique Paths](#p0062)): mỗi ô lấy từ ô trên và ô trái.
- DP trên hai tiền tố ([72. Edit Distance](#p0072)).
- Cuộn hàng.

### Ý tưởng và sơ đồ

Có thể hình dung như một **đường đi trên lưới**: đi xuống nghĩa là lấy một ký tự của `s1`, đi sang phải nghĩa là lấy một ký tự của `s2`. Mỗi bước chỉ hợp lệ khi ký tự lấy ra khớp với ký tự tương ứng của `s3`. Câu hỏi trở thành "có đường từ `(0, 0)` tới `(m, n)` không".

```mermaid
flowchart TD
    A["ok(i-1, j)"] -- "đi xuống: lấy s1[i-1]<br/>cần s1[i-1] == s3[i+j-1]" --> C["ok(i, j)"]
    B["ok(i, j-1)"] -- "sang phải: lấy s2[j-1]<br/>cần s2[j-1] == s3[i+j-1]" --> C
```

Ví dụ nhỏ `s1 = "ab"`, `s2 = "c"`, `s3 = "acb"`; một đường đi hợp lệ:

```mermaid
flowchart LR
    P0["(0,0)<br/>rỗng"] -- "lấy 'a' từ s1" --> P1["(1,0)<br/>'a'"]
    P1 -- "lấy 'c' từ s2" --> P2["(1,1)<br/>'ac'"]
    P2 -- "lấy 'b' từ s1" --> P3(["(2,1)<br/>'acb': đúng"])
```

Khi cuộn còn một mảng `ok` dài `n + 1`: trước khi ghi `ok[j]`, nó vẫn giữ giá trị hàng `i - 1` (đi xuống), còn `ok[j - 1]` đã là hàng `i` (sang phải).

### Các bước giải

1. Nếu độ dài không khớp, trả về `false`.
2. `ok = [false] * (n + 1)`.
3. Với `i` từ 0 tới `m`, `j` từ 0 tới `n`:
   - Ô `(0, 0)`: `ok[0] = true`.
   - Ngược lại, với `c = s3[i+j-1]`: `ok[j] = (i > 0 và ok[j] và s1[i-1] == c) hoặc (j > 0 và ok[j-1] và s2[j-1] == c)`.
4. Trả về `ok[n]`.

### Độ phức tạp

- **Thời gian:** O(m·n).
- **Bộ nhớ:** O(n), đáp ứng câu hỏi mở rộng.

### Sau bài này bạn nên biết

- Khi tham lam gặp "hai lựa chọn đều có vẻ đúng", hãy tìm một trạng thái nhỏ gọn mô tả "đã đi tới đâu" và chuyển sang DP.
- Một biến dư thừa (vị trí trong `s3`) có thể suy ra từ các biến khác (`i + j`) thì không cần đưa vào trạng thái.
- DP "có làm được không" dùng `or`; cùng khung với DP đếm (`+`) và DP tối ưu (`min`).
- Nhìn bảng DP như một đồ thị đường đi giúp tìm công thức nhanh hơn.

### Bài nâng cao gợi ý

- [72. Edit Distance](#p0072): cùng khung hai tiền tố, chuyển từ khả thi sang tối ưu.
- [115. Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/): đếm số cách một chuỗi xuất hiện như dãy con của chuỗi kia.
- [1143. Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/): bài nền tảng của DP trên hai chuỗi.

### Bài liên quan (cùng tag)

- [5. Longest Palindromic Substring](04-xu-ly-chuoi.md#p0005) (Dynamic Programming, String)
- [10. Regular Expression Matching](#p0010) (Dynamic Programming, String)
- [22. Generate Parentheses](09-quay-lui.md#p0022) (Dynamic Programming, String)
- [32. Longest Valid Parentheses](07-ngan-xep.md#p0032) (Dynamic Programming, String)
- [44. Wildcard Matching](#p0044) (Dynamic Programming, String)
- [72. Edit Distance](#p0072) (Dynamic Programming, String)
