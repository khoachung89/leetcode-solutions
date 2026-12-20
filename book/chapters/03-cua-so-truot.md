# Chương 3. Cửa sổ trượt

Cửa sổ trượt (sliding window) là kỹ thuật cho các bài hỏi về **đoạn con liên tiếp** của một mảng hoặc chuỗi: đoạn dài nhất, ngắn nhất, hay mọi đoạn thỏa một điều kiện. Thay vì xét lại từ đầu mọi cặp `(trái, phải)`, ta giữ một "cửa sổ" `[left, right]` và chỉ **trượt hai mép về một hướng**. Mỗi phần tử vào cửa sổ một lần và ra khỏi cửa sổ nhiều nhất một lần, nên tổng công việc là O(n) thay vì O(n²).

## Kiến thức nền

- **Đoạn con liên tiếp:** một chuỗi độ dài n có khoảng n²/2 đoạn con. Duyệt hết là O(n²) hoặc tệ hơn nếu kiểm tra mỗi đoạn mất thêm thời gian.
- **Tính đơn điệu của điều kiện:** cửa sổ trượt chỉ đúng khi điều kiện có dạng "nếu đoạn `[l, r]` hỏng thì mọi đoạn rộng hơn chứa nó cũng hỏng" (hoặc ngược lại "nếu đoạn đã đủ thì mở rộng vẫn đủ"). Nhờ vậy, mép trái không bao giờ phải lùi lại.
- **Trạng thái cửa sổ:** thứ cần cập nhật O(1) khi thêm hoặc bớt một phần tử, thường là bảng đếm tần suất (`dict`/`Map`/`Dictionary`, hoặc mảng 128 ô cho ký tự ASCII) và vài biến đếm tổng hợp.
- **Phân tích khấu hao (amortized):** vòng `while` thu mép trái nằm trong vòng `for` mở mép phải, nhưng tổng số lần chạy của nó vẫn không quá n, vì `left` chỉ tăng.

## Các mẫu tư duy thường gặp

1. **Cửa sổ dài nhất hợp lệ:** mở rộng mép phải; khi cửa sổ vi phạm điều kiện, thu mép trái tới khi hợp lệ lại; cập nhật đáp án sau mỗi bước. Ví dụ: chuỗi con dài nhất không lặp ký tự [3. Longest Substring Without Repeating Characters](#p0003).
2. **Cửa sổ ngắn nhất đủ điều kiện:** mở rộng mép phải tới khi cửa sổ "đủ"; rồi thu mép trái **chừng nào vẫn còn đủ**, ghi nhận đáp án ở mỗi trạng thái đủ. Ví dụ: cửa sổ nhỏ nhất chứa mọi ký tự của chuỗi khác [76. Minimum Window Substring](#p0076).
3. **Nhảy mép trái thay vì bước từng ô:** nếu biết chính xác vị trí gây lỗi (như lần xuất hiện trước của ký tự trùng), đặt `left` thẳng tới sau vị trí đó.
4. **Bộ đếm "còn thiếu":** thay vì so sánh cả bảng đếm (O(kích thước bảng chữ cái)), giữ một số nguyên `missing` cho biết còn thiếu bao nhiêu; cửa sổ hợp lệ khi `missing == 0`.
5. **Cửa sổ trên "token":** khi đơn vị không phải một ký tự mà là một khối độ dài cố định (một từ), hãy cắt chuỗi thành các "làn" theo độ lệch `offset` và chạy cửa sổ trượt trên từng làn [30. Substring with Concatenation of All Words](#p0030).

```mermaid
flowchart TD
    P["Bài hỏi về đoạn con liên tiếp"] --> Q0{"Điều kiện có đơn điệu?<br/>(mở rộng thì chỉ tệ hơn,<br/>hoặc chỉ tốt hơn)"}
    Q0 -- "Không" --> O["Xem tổng tiền tố + bảng băm,<br/>hoặc quy hoạch động"]
    Q0 -- "Có" --> Q1{"Độ dài cửa sổ cố định?"}
    Q1 -- "Có" --> F["Cửa sổ cố định:<br/>thêm phần tử mới, bỏ phần tử cũ"]
    Q1 -- "Không" --> Q2{"Tìm dài nhất hay ngắn nhất?"}
    Q2 -- "Dài nhất hợp lệ" --> L["Mở phải; vi phạm thì thu trái<br/>(hoặc nhảy trái tới vị trí lỗi)"]
    Q2 -- "Ngắn nhất đủ" --> S["Mở phải tới khi đủ;<br/>thu trái chừng nào còn đủ"]
    L --> T{"Đơn vị là khối độ dài L?"}
    S --> T
    T -- "Có" --> K["Chạy L lần, mỗi offset một làn,<br/>mỗi khối là một token"]
    T -- "Không" --> C["Một lượt duy nhất trên chuỗi"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 3 | [Longest Substring Without Repeating Characters](#p0003) | Trung bình | Sliding window with a last-seen index map |
| 30 | [Substring with Concatenation of All Words](#p0030) | Khó | Word-sized sliding window with count maps, one pass per offset |
| 76 | [Minimum Window Substring](#p0076) | Khó | Sliding window with a need-count table and a missing counter |

---

## <a id="p0003"></a>3. Longest Substring Without Repeating Characters

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-substring-without-repeating-characters/) · [Lời giải 4 ngôn ngữ](../../medium/0003-longest-substring-without-repeating-characters/)

### Bài toán hỏi gì

Cho một chuỗi, tìm độ dài của đoạn con liên tiếp dài nhất mà trong đó không có ký tự nào xuất hiện hai lần.

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn `s[i..j]` và kiểm tra có ký tự trùng không. Có O(n²) đoạn, mỗi đoạn kiểm tra mất O(n) (hoặc O(1) nếu mở rộng dần với một tập hợp), tổng O(n²) đến O(n³).
- **Quan sát then chốt:** nếu `s[i..j]` đã có ký tự trùng, thì mọi đoạn `s[i..j']` với `j' > j` cũng trùng. Ngược lại, nếu `s[i..j]` không trùng thì mọi đoạn con của nó cũng không trùng. Điều kiện "không trùng" là **đơn điệu**, đúng dấu hiệu của cửa sổ trượt.
- Vậy với mỗi mép phải `right`, ta chỉ cần biết mép trái **nhỏ nhất** còn hợp lệ. Khi `right` tăng, mép trái đó chỉ có thể đứng yên hoặc tiến lên, không bao giờ lùi.
- **Câu hỏi đúng tiếp theo:** khi ký tự mới `ch` bị trùng, mép trái phải đi tới đâu? Tới ngay sau lần xuất hiện trước của `ch`. Nếu ta nhớ **chỉ số cuối cùng** của mỗi ký tự trong một bảng băm, ta nhảy thẳng tới đó trong O(1) thay vì bước từng ô.
- Bẫy nhỏ nhưng quan trọng: lần xuất hiện trước có thể đã nằm **bên trái cửa sổ** (đã bị loại từ trước). Khi đó không được kéo `left` lùi lại. Chuỗi `"abba"` là ví dụ kinh điển.

### Kiến thức cần có trước

- Bảng băm ánh xạ ký tự → chỉ số, như mẫu "ghi nhớ những gì đã thấy" ở [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Khái niệm đoạn con liên tiếp và chỉ số hai mép `left`, `right`.

### Ý tưởng và sơ đồ

Cửa sổ `[left, right]` luôn không có ký tự trùng. Với `s = "abba"`:

```mermaid
flowchart LR
    A["right=0, 'a'<br/>last: a→0<br/>cửa sổ 'a', dài 1"] --> B["right=1, 'b'<br/>last: b→1<br/>cửa sổ 'ab', dài 2"]
    B --> C["right=2, 'b' trùng<br/>last[b]=1 ≥ left=0<br/>left = 2, cửa sổ 'b'"]
    C --> D["right=3, 'a'<br/>last[a]=0 nhỏ hơn left=2<br/>KHÔNG lùi left<br/>cửa sổ 'ba', dài 2"]
    D --> R(["Đáp án 2"])
```

Nếu ở bước cuối ta quên điều kiện `last[ch] >= left` và đặt `left = 0 + 1 = 1`, cửa sổ thành `"bba"`, chứa ký tự trùng và cho đáp án sai là 3.

```mermaid
flowchart TD
    X["Đọc ký tự ch tại right"] --> Q{"ch đã gặp và<br/>last[ch] ≥ left?"}
    Q -- "Có (trùng trong cửa sổ)" --> J["left = last[ch] + 1"]
    Q -- "Không" --> U["Giữ nguyên left"]
    J --> W["last[ch] = right"]
    U --> W
    W --> B["best = max(best, right - left + 1)"]
    B --> X
```

### Các bước giải

1. Tạo bảng `last` rỗng (ký tự → chỉ số gần nhất), `left = 0`, `best = 0`.
2. Duyệt `right` từ 0 tới cuối chuỗi, ký tự `ch = s[right]`.
3. Nếu `ch` có trong `last` và `last[ch] >= left`, đặt `left = last[ch] + 1`.
4. Ghi `last[ch] = right`.
5. Cập nhật `best = max(best, right - left + 1)`.
6. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi ký tự được xử lý đúng một lần, mép trái chỉ nhảy tới, không lặp lại.
- **Bộ nhớ:** O(k) với k là số ký tự khác nhau (tối đa cỡ bảng chữ cái).

### Sau bài này bạn nên biết

- Mẫu **cửa sổ dài nhất hợp lệ**: mở phải, vi phạm thì thu trái, cập nhật đáp án sau mỗi bước.
- Khi biết chính xác vị trí gây lỗi, hãy **nhảy** mép trái thay vì thu từng bước bằng vòng `while`. Cả hai đều O(n), nhưng bản nhảy gọn hơn.
- Luôn kiểm tra thông tin cũ trong bảng băm còn "nằm trong cửa sổ" không. Dữ liệu cũ không bị xóa khỏi bảng, nên phải so với `left`.
- Có thể thay bảng băm bằng mảng 128 hoặc 256 ô khi biết bảng chữ cái là ASCII, nhanh hơn trong thực tế.

### Bài nâng cao gợi ý

- [424. Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/): cửa sổ dài nhất nhưng điều kiện hợp lệ phức tạp hơn (được đổi tối đa k ký tự).
- [904. Fruit Into Baskets](https://leetcode.com/problems/fruit-into-baskets/): cửa sổ dài nhất chứa tối đa hai loại phần tử, cần bảng đếm thay vì chỉ số cuối.
- [992. Subarrays with K Different Integers](https://leetcode.com/problems/subarrays-with-k-different-integers/): đếm số đoạn có đúng K giá trị khác nhau bằng mẹo "tối đa K trừ tối đa K-1".
- [76. Minimum Window Substring](#p0076): chiều ngược lại, tìm cửa sổ **ngắn nhất** thỏa điều kiện.

### Bài liên quan (cùng tag)

- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)

---

## <a id="p0030"></a>30. Substring with Concatenation of All Words

**Độ khó:** Khó · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/substring-with-concatenation-of-all-words/) · [Lời giải 4 ngôn ngữ](../../hard/0030-substring-with-concatenation-of-all-words/)

### Bài toán hỏi gì

Cho một chuỗi `s` và một danh sách từ có cùng độ dài. Tìm mọi vị trí bắt đầu trong `s` mà từ đó đọc ra được một khối gồm tất cả các từ nối liền nhau, mỗi từ dùng đúng số lần nó có trong danh sách, theo thứ tự bất kỳ.

### Cách nghĩ

- **Ngây thơ:** với mỗi vị trí bắt đầu `i`, cắt `n` khối độ dài `L` liên tiếp và so bảng đếm với danh sách từ. Có khoảng `|s|` vị trí, mỗi vị trí tốn O(n · L), tổng O(|s| · n · L). Nhiều phần việc bị lặp: hai vị trí cách nhau đúng `L` chia sẻ gần như toàn bộ các khối.
- **Quan sát 1:** vì mọi từ dài đúng `L`, một kết quả hợp lệ luôn được tạo bởi các khối bắt đầu tại `start, start + L, start + 2L, ...`. Các vị trí có cùng `start % L` nằm trên cùng một **làn** (track). Chỉ có `L` làn khác nhau.
- **Quan sát 2:** trên một làn, nếu coi mỗi khối dài `L` là một **token**, bài toán trở thành: tìm mọi cửa sổ gồm đúng `n` token liên tiếp có bảng đếm bằng bảng đếm của danh sách từ. Đó là cửa sổ trượt quen thuộc, chỉ khác là mỗi bước trượt `L` ký tự.
- **Điều kiện đơn điệu:** nếu cửa sổ có một từ xuất hiện **nhiều hơn** mức cần, mở rộng thêm không bao giờ sửa được, chỉ thu mép trái mới sửa được. Nếu gặp một khối **không phải từ nào**, mọi cửa sổ chứa nó đều hỏng, nên xóa sạch cửa sổ và bắt đầu lại ngay sau nó.
- Kết hợp lại: chạy `L` lượt (mỗi offset một lượt), mỗi lượt là một cửa sổ trượt tuyến tính trên các token.

### Kiến thức cần có trước

- Cửa sổ trượt với bảng đếm, như ở [3. Longest Substring Without Repeating Characters](#p0003).
- Đếm tần suất bằng bảng băm và so sánh hai "túi" phần tử (mẫu đếm tần suất ở [49. Group Anagrams](01-mang-va-bang-bam.md#p0049)).
- Cắt chuỗi con và chi phí của nó (cắt một khối dài `L` tốn O(L)).

### Ý tưởng và sơ đồ

Ví dụ `s = "barfoothefoobarman"`, từ `["foo", "bar"]`, `L = 3`. Có 3 làn: offset 0, 1, 2. Làn offset 0 cắt thành các token:

```mermaid
flowchart LR
    T0["0: bar"] --> T1["3: foo"] --> T2["6: the"] --> T3["9: foo"] --> T4["12: bar"] --> T5["15: man"]
```

Cửa sổ trượt trên làn này:

```mermaid
flowchart TD
    A["right=0 'bar': window {bar:1}, count 1"] --> B["right=3 'foo': window {bar:1, foo:1}<br/>count 2 = n → ghi nhận left = 0<br/>bỏ token trái, left = 3"]
    B --> C["right=6 'the': không phải từ<br/>xóa cửa sổ, left = 9"]
    C --> D["right=9 'foo': count 1"]
    D --> E["right=12 'bar': count 2 = n<br/>ghi nhận left = 9"]
    E --> F["right=15 'man': không phải từ, xóa"]
    F --> R(["Kết quả trên làn 0: [0, 9]"])
```

Các làn offset 1 và 2 không tìm thấy gì. Đáp án `[0, 9]`.

Xử lý khi một từ bị thừa: giả sử cần `{foo:1, bar:1}` mà cửa sổ đang là `foo bar foo`. Token `foo` thứ hai làm `window[foo] = 2 > 1`, ta thu trái từng token cho tới khi `foo` cũ bị loại; cửa sổ còn `bar foo` và vẫn tiếp tục được.

### Các bước giải

1. Tạo bảng `need` đếm số lần mỗi từ; `L` là độ dài một từ, `n` là số từ.
2. Với mỗi `offset` từ 0 tới `L - 1`: đặt `left = offset`, `count = 0`, `window` rỗng.
3. Cho `right` chạy `offset, offset + L, ...` khi còn đủ một khối; lấy `w = s[right : right + L]`.
4. Nếu `w` không có trong `need`: xóa `window`, `count = 0`, `left = right + L`, sang khối tiếp.
5. Ngược lại tăng `window[w]` và `count`; chừng nào `window[w] > need[w]`, bỏ khối tại `left`, `left += L`, giảm `count`.
6. Nếu `count == n`: ghi nhận `left`, rồi bỏ khối tại `left` để cửa sổ trượt tiếp.
7. Trả về danh sách vị trí đã ghi nhận.

### Độ phức tạp

- **Thời gian:** O(|s| · L). Có `L` làn, mỗi làn khoảng `|s| / L` token, mỗi token vào và ra cửa sổ tối đa một lần, mỗi lần cắt/băm tốn O(L).
- **Bộ nhớ:** O(n · L) cho hai bảng đếm.

### Sau bài này bạn nên biết

- Khi đơn vị dữ liệu là **khối độ dài cố định**, hãy tách thành `L` làn theo `index % L`, rồi áp dụng kỹ thuật quen thuộc trên từng làn.
- Một phần tử "không thể nằm trong đáp án" là **điểm cắt**: xóa sạch trạng thái và khởi động lại ngay sau nó.
- Biến `count` (số token trong cửa sổ) giúp kiểm tra "đủ chưa" trong O(1), không phải so cả hai bảng đếm.
- Danh sách từ có thể có từ **trùng nhau**, nên phải dùng bảng đếm chứ không phải tập hợp.
- Cẩn thận điều kiện dừng: chỉ xử lý khi còn đủ `L` ký tự (`right + L <= |s|`).

### Bài nâng cao gợi ý

- [438. Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/): cùng ý tưởng nhưng token là một ký tự và cửa sổ có độ dài cố định.
- [567. Permutation in String](https://leetcode.com/problems/permutation-in-string/): phiên bản "có tồn tại không" của bài trên.
- [76. Minimum Window Substring](#p0076): cửa sổ ngắn nhất chứa đủ các ký tự cần, dùng bộ đếm "còn thiếu".

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [76. Minimum Window Substring](#p0076) (Hash Table, Sliding Window, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)

---

## <a id="p0076"></a>76. Minimum Window Substring

**Độ khó:** Khó · **Tag:** Hash Table, String, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-window-substring/) · [Lời giải 4 ngôn ngữ](../../hard/0076-minimum-window-substring/)

### Bài toán hỏi gì

Cho hai chuỗi `s` và `t`, tìm đoạn con liên tiếp ngắn nhất của `s` chứa đủ mọi ký tự của `t`, tính cả số lần lặp (nếu `t` có hai chữ `a` thì đoạn đó cần ít nhất hai chữ `a`). Nếu không có đoạn nào như vậy, trả về chuỗi rỗng.

### Cách nghĩ

- **Ngây thơ:** xét mọi đoạn `s[i..j]`, đếm ký tự và so với `t`. O(|s|²) đoạn, mỗi lần so mất thêm thời gian; quá chậm với `|s|` cỡ 10⁵.
- **Quan sát đơn điệu:** nếu `s[i..j]` đã chứa đủ `t`, thì mọi đoạn rộng hơn cũng chứa đủ. Nếu `s[i..j]` chưa đủ, mọi đoạn con của nó cũng chưa đủ. Vậy với mỗi mép phải, ta chỉ quan tâm mép trái **xa nhất** mà cửa sổ vẫn đủ, và mép trái đó chỉ tiến lên khi mép phải tiến lên.
- Đây là mẫu **cửa sổ ngắn nhất đủ điều kiện**: mở rộng phải tới khi đủ, rồi thu trái chừng nào còn đủ, ghi nhận mỗi trạng thái đủ.
- **Câu hỏi khó hơn:** làm sao biết "cửa sổ đã đủ chưa" trong O(1)? So hai bảng đếm mỗi bước tốn O(cỡ bảng chữ cái). Mẹo: giữ `need[c]` là **số bản `c` cửa sổ còn thiếu** (âm nghĩa là thừa) và một số nguyên `missing` là tổng số ký tự còn thiếu. `missing` chỉ giảm khi cửa sổ nhận một ký tự mà `need` của nó còn dương, tức là ký tự đó thực sự có ích. Cửa sổ đủ khi và chỉ khi `missing == 0`.
- Khi thu trái: ký tự có `need < 0` là **thừa**, bỏ đi không ảnh hưởng. Gặp ký tự đầu tiên có `need == 0` thì dừng: bỏ nó là thiếu.

### Kiến thức cần có trước

- Cửa sổ trượt cơ bản ở [3. Longest Substring Without Repeating Characters](#p0003).
- Đếm tần suất bằng mảng 128 ô (ký tự ASCII) hoặc bảng băm.
- Ý tưởng "giữ một tổng hợp thay vì so cả cấu trúc" để kiểm tra điều kiện trong O(1).

### Ý tưởng và sơ đồ

Vòng đời của cửa sổ là luân phiên giữa hai trạng thái:

```mermaid
stateDiagram-v2
    [*] --> ChuaDu
    ChuaDu: Chưa đủ (missing lớn hơn 0)
    Du: Đủ (missing = 0)
    ChuaDu --> ChuaDu: mở phải, ký tự không giúp
    ChuaDu --> Du: mở phải, missing về 0
    Du --> Du: thu trái, bỏ ký tự thừa (need âm)
    Du --> ChuaDu: ghi nhận đáp án, bỏ thêm một ký tự cần
```

Ví dụ `s = "ADOBECODEBANC"`, `t = "ABC"`:

```mermaid
flowchart TD
    A["Mở phải tới right=5 'C'<br/>cửa sổ ADOBEC, missing = 0"] --> B["Không có ký tự thừa ở trái<br/>ghi nhận ADOBEC, dài 6"]
    B --> C["Bỏ 'A', missing = 1, left = 1"]
    C --> D["Mở phải tới right=10 'A'<br/>cửa sổ DOBECODEBA, missing = 0"]
    D --> E["Thu trái bỏ D, O, B, E (đều thừa)<br/>dừng ở 'C' vì need[C] = 0<br/>cửa sổ CODEBA, dài 6"]
    E --> F["Bỏ 'C', missing = 1"]
    F --> G["Mở phải tới right=12 'C', missing = 0<br/>thu trái tới 'B': cửa sổ BANC, dài 4"]
    G --> R(["Đáp án BANC"])
```

(Ở bước thu trái thứ hai, `B` đầu tiên là thừa vì cửa sổ có hai chữ `B`, nên bị bỏ; vòng thu dừng ở ký tự đầu tiên mà `need` bằng 0.)

### Các bước giải

1. Đếm `need[c]` cho mọi ký tự của `t`; `missing = len(t)`; `left = 0`; đáp án tốt nhất chưa có.
2. Duyệt `right` qua `s`, ký tự `c = s[right]`:
   - nếu `need[c] > 0` thì giảm `missing`; sau đó giảm `need[c]` (có thể xuống âm).
3. Khi `missing == 0`:
   - chừng nào `need[s[left]] < 0`: tăng `need[s[left]]`, tăng `left` (bỏ ký tự thừa);
   - so `right - left + 1` với đáp án tốt nhất, ghi nhận nếu ngắn hơn;
   - tăng `need[s[left]]`, tăng `missing`, tăng `left` (cố ý phá cửa sổ để tìm cửa sổ tiếp theo).
4. Trả về đoạn tốt nhất, hoặc `""` nếu chưa ghi nhận lần nào.

### Độ phức tạp

- **Thời gian:** O(|s| + |t|), mỗi chỉ số vào và ra khỏi cửa sổ tối đa một lần.
- **Bộ nhớ:** O(1), một mảng cố định 128 bộ đếm.

### Sau bài này bạn nên biết

- Mẫu **cửa sổ ngắn nhất**: điều kiện "đủ" được ghi nhận **bên trong** vòng thu trái, khác với mẫu dài nhất ghi nhận sau khi đã sửa cho hợp lệ.
- Kỹ thuật **bộ đếm còn thiếu** (`missing`) biến phép so hai bảng đếm thành phép so một số nguyên.
- Cho phép `need` âm để biểu diễn "thừa" giúp gộp hai bảng (cần và đang có) thành một.
- Lưu vị trí và độ dài đáp án, chỉ cắt chuỗi một lần ở cuối, tránh tạo chuỗi con ở mỗi bước.
- Bẫy: ký tự lặp trong `t` (phải đếm, không dùng tập hợp), và trường hợp `t` dài hơn `s`.

### Bài nâng cao gợi ý

- [209. Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/): cùng mẫu cửa sổ ngắn nhất, điều kiện "đủ" là tổng không nhỏ hơn đích.
- [567. Permutation in String](https://leetcode.com/problems/permutation-in-string/): cửa sổ độ dài cố định với bảng đếm, kiểm tra hoán vị.
- [632. Smallest Range Covering Elements from K Lists](https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/): cửa sổ ngắn nhất phủ đủ K nhóm, sau khi trộn và sắp xếp.
- [239. Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/): cửa sổ cố định nhưng trạng thái là giá trị lớn nhất, cần hàng đợi đơn điệu.

### Bài liên quan (cùng tag)

- [3. Longest Substring Without Repeating Characters](#p0003) (Hash Table, Sliding Window, String)
- [30. Substring with Concatenation of All Words](#p0030) (Hash Table, Sliding Window, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, String)
- [17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017) (Hash Table, String)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Hash Table, String)
