# Chương 11. Tham lam

Thuật toán tham lam (greedy) xây lời giải từng bước, mỗi bước chọn phương án **tốt nhất ngay lúc đó** và không bao giờ quay lại sửa. Khi đúng, nó thường cho lời giải O(n) hoặc O(n log n) rất ngắn. Cái khó không nằm ở code mà ở chỗ **chứng minh lựa chọn cục bộ không làm hỏng kết quả toàn cục**: nhiều bài trông có vẻ tham lam được nhưng thực ra cần quy hoạch động.

## Kiến thức nền

- **Tính chất lựa chọn tham lam:** tồn tại một lời giải tối ưu bắt đầu bằng đúng lựa chọn tham lam.
- **Cấu trúc con tối ưu:** sau lựa chọn đó, phần còn lại là một bài toán con cùng dạng.
- **Lập luận trao đổi (exchange argument):** lấy một lời giải tối ưu bất kỳ, chỉ ra có thể đổi bước đầu của nó thành bước tham lam mà không làm kết quả tệ hơn.
- **Lập luận "luôn đi trước" (stays ahead):** chứng minh sau mỗi bước, trạng thái của thuật toán tham lam không tệ hơn của bất kỳ lời giải nào khác (ví dụ: luôn với xa hơn).
- **Phản ví dụ:** trước khi tin vào một ý tưởng tham lam, hãy thử vài ví dụ nhỏ tìm cách làm nó sai. Nếu tìm được, chuyển sang quy hoạch động.

## Các mẫu tư duy thường gặp

1. **Theo dõi biên xa nhất (frontier):** khi tập trạng thái đạt được luôn là một đoạn liên tục `0..reach`, một con số `reach` đủ mô tả mọi thứ; không cần mảng đánh dấu.
2. **BFS theo tầng ngầm định:** nếu mỗi "tầng" (các vị trí đạt được với cùng số bước) là một đoạn liên tục, ta thay hàng đợi bằng hai biên `currentEnd` và `farthest`, và đếm số tầng.
3. **Sắp xếp rồi chọn:** với các bài về khoảng (interval), sắp theo điểm kết thúc rồi chọn tham lam thường là chìa khóa.
4. **So sánh với quy hoạch động:** nếu bài có lời giải quy hoạch động O(n²) với `dp[i]` phụ thuộc mọi `dp[j]` trước đó, hãy hỏi liệu chỉ "lựa chọn tốt nhất" có quan trọng không. Nếu có, tham lam rút xuống O(n).

```mermaid
flowchart TD
    P["Bài toán tối ưu / khả thi"] --> Q1{"Có lựa chọn cục bộ<br/>'hiển nhiên tốt nhất'?"}
    Q1 -- "Không" --> DP["Thử quy hoạch động hoặc quay lui"]
    Q1 -- "Có" --> Q2{"Tìm được phản ví dụ nhỏ?"}
    Q2 -- "Có" --> DP
    Q2 -- "Không" --> Q3{"Tập trạng thái đạt được<br/>là một đoạn liên tục?"}
    Q3 -- "Có, hỏi đạt được không" --> F["Theo dõi biên xa nhất"]
    Q3 -- "Có, hỏi số bước ít nhất" --> B["BFS theo tầng bằng hai biên"]
    Q3 -- "Không" --> Q4{"Dữ liệu là các khoảng / công việc?"}
    Q4 -- "Có" --> S["Sắp xếp theo điểm kết thúc rồi chọn"]
    Q4 -- "Không" --> PR["Chứng minh bằng trao đổi<br/>hoặc 'luôn đi trước' rồi mới code"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 45 | [Jump Game II](#p0045) | Trung bình | Greedy level-by-level BFS over reachable index windows |
| 55 | [Jump Game](#p0055) | Trung bình | Greedy scan tracking the farthest reachable index |
| 122 | [Best Time to Buy and Sell Stock II](#p0122) | Trung bình | Greedy: sum every positive day-to-day difference |
| 134 | [Gas Station](#p0134) | Trung bình | Greedy single pass: reset the start when the tank goes negative |
| 135 | [Candy](#p0135) | Khó | Two greedy passes, left-to-right then right-to-left |
| 179 | [Largest Number](#p0179) | Trung bình | Sort by the concatenation comparator a+b vs b+a |

---

## <a id="p0045"></a>45. Jump Game II

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/jump-game-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0045-jump-game-ii/)

### Bài toán hỏi gì

Mỗi phần tử của mảng cho biết từ chỉ số đó được nhảy về phía trước tối đa bao xa (bất kỳ độ dài nào từ 1 tới giá trị đó). Xuất phát ở chỉ số 0, hãy trả về **số lần nhảy ít nhất** để tới chỉ số cuối; đề đảm bảo luôn tới được.

### Cách nghĩ

- **Quy hoạch động:** `dp[i]` = số bước ít nhất để tới `i`; với mỗi `i`, cập nhật mọi `j` trong tầm nhảy. Đúng nhưng O(n · max(nums)), xấu nhất O(n²).
- **BFS tường minh:** coi mỗi chỉ số là một đỉnh, mỗi bước nhảy là một cạnh, và tìm đường ngắn nhất bằng BFS. Đúng, nhưng có thể có O(n²) cạnh.
- **Quan sát then chốt:** như bài [55. Jump Game](#p0055), tập chỉ số tới được luôn liên tục. Hơn nữa, tập chỉ số tới được với **đúng `j` bước** (một "tầng" BFS) cũng là một **đoạn liên tục** nằm ngay sau tầng trước. Tầng `j + 1` kéo dài tới `max(i + nums[i])` với `i` thuộc tầng `j`.
- Vì mỗi tầng là một đoạn, ta không cần hàng đợi: chỉ cần hai biên. `currentEnd` = cuối tầng hiện tại, `farthest` = xa nhất tầng kế tiếp với tới. Khi quét tới `currentEnd`, tầng hiện tại đã xét xong: tăng số bước và chuyển sang tầng mới `currentEnd = farthest`.
- Nhìn theo tham lam: mỗi bước nhảy, ta không quyết định nhảy tới đâu cụ thể; ta chỉ ghi nhận "với thêm một bước, xa nhất tới được đâu". Lựa chọn tốt nhất luôn bao trọn mọi lựa chọn khác.

### Kiến thức cần có trước

- Bài [55. Jump Game](#p0055) và ý tưởng biên xa nhất.
- BFS và khái niệm "tầng" (mọi đỉnh cách nguồn cùng số cạnh).

### Ý tưởng và sơ đồ

Ví dụ `nums = [2, 3, 1, 1, 4]`, các tầng:

```mermaid
flowchart LR
    T0["Tầng 0 (0 bước)<br/>chỉ số 0"] -- "xa nhất 0 + 2 = 2" --> T1["Tầng 1 (1 bước)<br/>chỉ số 1..2"]
    T1 -- "xa nhất max(1 + 3, 2 + 1) = 4" --> T2["Tầng 2 (2 bước)<br/>chỉ số 3..4, có chỉ số cuối"]
    T2 --> R(["Đáp án 2"])
```

Vòng lặp chỉ chạy tới `n - 2`: từ chỉ số cuối không cần nhảy nữa. Nếu chạy tới `n - 1` và chỉ số cuối trùng đúng `currentEnd`, ta sẽ đếm thừa một bước.

```mermaid
flowchart TD
    S["jumps = 0, currentEnd = 0, farthest = 0"] --> L["i từ 0 tới n - 2"]
    L --> U["farthest = max(farthest, i + nums[i])"]
    U --> Q{"i == currentEnd?"}
    Q -- "Có: tầng hiện tại đã xét xong" --> J["jumps += 1<br/>currentEnd = farthest"] --> L
    Q -- "Không" --> L
    L -- "hết vòng" --> OUT(["Trả về jumps"])
```

Lần theo ví dụ: `i=0`: farthest 2, `i == currentEnd = 0` nên jumps = 1, currentEnd = 2. `i=1`: farthest 4. `i=2`: farthest 4, `i == 2` nên jumps = 2, currentEnd = 4. `i=3`: farthest 4. Hết vòng, đáp án 2.

### Các bước giải

1. `jumps = 0`, `currentEnd = 0`, `farthest = 0`.
2. Với `i` từ 0 tới `n - 2`:
   - `farthest = max(farthest, i + nums[i])`.
   - Nếu `i == currentEnd`: `jumps += 1`, `currentEnd = farthest`.
3. Trả về `jumps`.

Mảng một phần tử trả về 0 vì vòng lặp không chạy lần nào.

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **BFS theo tầng không cần hàng đợi** khi mỗi tầng là một đoạn liên tục: hai biên là đủ.
- Đường ngắn nhất (số bước ít nhất) trên đồ thị không trọng số là việc của BFS; tham lam ở đây chỉ là BFS được nén lại.
- Cẩn thận ranh giới vòng lặp: dừng ở `n - 2` để không đếm thừa.
- Nếu đề **không** đảm bảo tới được, cần kiểm tra thêm: khi `i == currentEnd` mà `farthest <= i` thì kẹt, trả về -1.

### Bài nâng cao gợi ý

- [55. Jump Game](#p0055): phiên bản chỉ hỏi có tới được không.
- [1024. Video Stitching](https://leetcode.com/problems/video-stitching/): phủ một đoạn bằng ít đoạn con nhất; cùng mẫu "tầng" sau khi đổi dữ liệu thành tầm với xa nhất.
- [1326. Minimum Number of Taps to Open to Water a Garden](https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/): đổi mỗi vòi thành một khoảng, đưa về đúng bài này.
- [1345. Jump Game IV](https://leetcode.com/problems/jump-game-iv/): các bước nhảy không còn tạo tầng liên tục, phải dùng BFS thật trên đồ thị.

### Bài liên quan (cùng tag)

- [55. Jump Game](#p0055) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Dynamic Programming, Greedy)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy)
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (Array, Dynamic Programming)

---

## <a id="p0055"></a>55. Jump Game

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/jump-game/) · [Lời giải 4 ngôn ngữ](../../medium/0055-jump-game/)

### Bài toán hỏi gì

Bạn đứng ở chỉ số đầu tiên của một mảng. Giá trị tại mỗi chỉ số là độ dài bước nhảy **tối đa** được phép từ đó (nhảy ngắn hơn cũng được). Hỏi có thể tới được chỉ số cuối cùng hay không.

### Cách nghĩ

- **Ngây thơ (quay lui):** từ mỗi vị trí thử mọi độ dài nhảy. Số đường đi tăng theo cấp số mũ.
- **Quy hoạch động:** `good[i]` = từ `i` có tới được cuối không; `good[i]` đúng nếu một `j` trong `i+1..i+nums[i]` là `good`. Đúng nhưng O(n²) trong trường hợp xấu.
- **Câu hỏi mở khóa:** tập các chỉ số **đến được** trông như thế nào? Nếu đến được chỉ số `j` thì đến được mọi chỉ số trước `j` (cứ dừng sớm hơn trên đường đi tới `j`). Vậy tập đó luôn là một **đoạn đầu** `0..reach`. Một con số `reach` mô tả toàn bộ thông tin cần thiết.
- Quét từ trái sang phải: nếu `i <= reach` thì `i` đến được, và nó mở rộng biên lên `i + nums[i]`. Nếu gặp `i > reach`, có một "khoảng trống" không ai nhảy qua được: dừng, trả về sai.
- Đây là tham lam theo kiểu "luôn đi trước": ta không chọn đường cụ thể nào, chỉ giữ **biên xa nhất** có thể; không lời giải nào với xa hơn biên đó.

### Kiến thức cần có trước

- Duyệt mảng, cập nhật giá trị lớn nhất.
- Hiểu ý tưởng quy hoạch động "đến được / không đến được" để thấy vì sao tham lam rút gọn được nó.

### Ý tưởng và sơ đồ

```mermaid
flowchart TD
    S["reach = 0, i = 0"] --> Q1{"i > reach?"}
    Q1 -- "Có" --> F(["Có khoảng trống: trả về false"])
    Q1 -- "Không" --> U["reach = max(reach, i + nums[i])"]
    U --> Q2{"reach >= n - 1?"}
    Q2 -- "Có" --> T(["Trả về true"])
    Q2 -- "Không" --> N["i = i + 1"] --> Q1
```

Hai ví dụ: `[2, 3, 1, 1, 4]` (được) và `[3, 2, 1, 0, 4]` (không được):

```mermaid
flowchart LR
    subgraph YES["[2, 3, 1, 1, 4]"]
        Y0["i=0: reach = 2"] --> Y1["i=1: reach = 4<br/>4 >= 4: true"]
    end
    subgraph NO["[3, 2, 1, 0, 4]"]
        N0["i=0: reach = 3"] --> N1["i=1: reach = 3"] --> N2["i=2: reach = 3"] --> N3["i=3: reach = 3"] --> N4["i=4 > reach: false"]
    end
```

Ở ví dụ thứ hai, mọi đường đều bị "hút" vào ô số 0 tại chỉ số 3; biên `reach` đứng yên ở 3 và chỉ số 4 nằm ngoài.

### Các bước giải

1. `reach = 0`.
2. Với mỗi chỉ số `i`:
   - Nếu `i > reach`, trả về sai.
   - `reach = max(reach, i + nums[i])`.
   - Nếu `reach >= n - 1`, trả về đúng.
3. Trả về đúng (thực tế vòng lặp đã trả về trước đó).

### Độ phức tạp

- **Thời gian:** O(n), một lượt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Khi tập trạng thái đạt được là **đoạn liên tục**, hãy nén nó thành một biên; đây là bước then chốt biến quy hoạch động O(n²) thành tham lam O(n).
- Tham lam ở đây không "chọn đường nhảy", mà giữ **thông tin tốt nhất** về mọi đường cùng lúc.
- Ô có giá trị 0 là nguồn duy nhất tạo ra khoảng trống; nghĩ về chúng giúp tự kiểm tra lời giải.
- Có thể quét ngược: giữ `goal` là chỉ số trái nhất đã biết tới được cuối, nếu `i + nums[i] >= goal` thì `goal = i`; cuối cùng kiểm tra `goal == 0`.

### Bài nâng cao gợi ý

- [45. Jump Game II](#p0045): biết chắc tới được, giờ đếm số bước nhảy ít nhất.
- [1306. Jump Game III](https://leetcode.com/problems/jump-game-iii/): nhảy được cả hai chiều với độ dài cố định; tập đạt được không còn liên tục, cần BFS/DFS.
- [1871. Jump Game VII](https://leetcode.com/problems/jump-game-vii/): có ràng buộc độ dài nhảy tối thiểu và ô cấm; cửa sổ trượt kết hợp tổng tiền tố.
- [134. Gas Station](#p0134): một tham lam một lượt khác với lập luận "khoảng trống" tương tự.

### Bài liên quan (cùng tag)

- [45. Jump Game II](#p0045) (Array, Dynamic Programming, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Dynamic Programming, Greedy)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy)
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (Array, Dynamic Programming)

---

## <a id="p0122"></a>122. Best Time to Buy and Sell Stock II

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0122-best-time-to-buy-and-sell-stock-ii/)

### Bài toán hỏi gì

Vẫn là giá cổ phiếu theo ngày, nhưng giờ được mua bán **bao nhiêu lần cũng được**, miễn là tại mỗi thời điểm chỉ giữ nhiều nhất một cổ phiếu (được bán rồi mua lại trong cùng một ngày). Tìm tổng lãi lớn nhất.

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chia các ngày thành các giao dịch không chồng nhau, số cách tăng theo cấp số mũ.
- **Quan sát then chốt:** một giao dịch mua ngày `a`, bán ngày `b` cho lãi `p[b] - p[a]`, mà con số này **bằng tổng các chênh lệch từng ngày** `(p[a+1]-p[a]) + ... + (p[b]-p[b-1])`. Nói cách khác, mọi giao dịch dài đều là tổng của các "giao dịch một ngày".
- Vậy giao dịch dài không có lợi thế gì hơn các giao dịch một ngày; ngược lại, nếu giữa chừng có ngày giảm giá, giao dịch dài buộc phải "ăn" khoản lỗ đó, còn chuỗi giao dịch một ngày có thể **bỏ qua** nó.
- Kết luận: lấy **mọi** chênh lệch dương, bỏ mọi chênh lệch âm. Đây là lời giải **tham lam** và nó tối ưu vì không có ràng buộc nào ngăn ta lấy từng khoản lời riêng lẻ.
- **Góc nhìn DP (để mở rộng sau này):** mỗi ngày có hai trạng thái, "đang giữ cổ phiếu" và "không giữ". `khong_giu = max(khong_giu, giu + p)`, `giu = max(giu, khong_giu - p)`. Khi thêm phí giao dịch hay ngày nghỉ, tham lam không còn đúng nhưng máy trạng thái này vẫn dùng được.

### Kiến thức cần có trước

- Bài [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121): giao dịch một lần và góc nhìn mảng chênh lệch.
- Ý tưởng cơ bản về tham lam: chứng minh lựa chọn cục bộ không làm mất đáp án tối ưu (xem chương Tham lam, [55. Jump Game](#p0055)).

### Ý tưởng và sơ đồ

Với giá `[7, 1, 5, 3, 6, 4]`, chỉ cộng các bước đi lên:

```mermaid
flowchart LR
    A["7"] -- "-6 bỏ" --> B["1"]
    B -- "+4 lấy" --> C["5"]
    C -- "-2 bỏ" --> D["3"]
    D -- "+3 lấy" --> E["6"]
    E -- "-2 bỏ" --> F["4"]
    F --> R(["tổng = 4 + 3 = 7"])
```

Vì sao tách giao dịch không bao giờ thiệt: với giá `[1, 2, 3, 4, 5]`, một giao dịch dài và bốn giao dịch một ngày cho cùng kết quả.

```mermaid
flowchart TD
    L["Mua 1, bán 5<br/>lãi 4"] --- EQ{"bằng nhau"}
    S["(2-1) + (3-2) + (4-3) + (5-4)<br/>= 1 + 1 + 1 + 1 = 4"] --- EQ
    EQ --> K(["Giao dịch dài = tổng các bước lên<br/>có bước xuống thì tách ra để né"])
```

Máy trạng thái hai trạng thái của góc nhìn DP:

```mermaid
stateDiagram-v2
    KhongGiu --> Giu: mua với giá p
    Giu --> KhongGiu: bán với giá p
    KhongGiu --> KhongGiu: nghỉ
    Giu --> Giu: giữ tiếp
```

### Các bước giải

1. Đặt `profit = 0`.
2. Với mỗi `i` từ 1 tới `n - 1`: nếu `prices[i] > prices[i-1]` thì cộng chênh lệch vào `profit`.
3. Trả về `profit`.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Phân rã tuyến tính:** khi giá trị của một "đoạn" bằng tổng các bước nhỏ bên trong, hãy suy nghĩ ở mức từng bước.
- Tham lam đúng khi các lựa chọn **độc lập**: lấy khoản lời ngày này không cản trở khoản lời ngày khác.
- Lời giải tham lam cho ra đúng tổng lãi, nhưng không nhất thiết khớp với số giao dịch thực tế (nhiều bước lên liên tiếp tương đương một giao dịch dài).
- Máy trạng thái "giữ / không giữ" là khung chung cho cả họ bài mua bán cổ phiếu; tham lam chỉ là trường hợp đặc biệt khi không có ràng buộc thêm.

### Bài nâng cao gợi ý

- [123. Best Time to Buy and Sell Stock III](10-quy-hoach-dong.md#p0123): giới hạn tối đa hai giao dịch, tham lam không còn đúng, phải dùng DP nhiều trạng thái.
- [188. Best Time to Buy and Sell Stock IV](10-quy-hoach-dong.md#p0188): tổng quát lên k giao dịch.
- [714. Best Time to Buy and Sell Stock with Transaction Fee](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/): mỗi giao dịch mất phí, chính máy trạng thái hai trạng thái ở trên giải được.
- [309. Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/): thêm trạng thái "đang nghỉ" sau khi bán.

### Bài liên quan (cùng tag)

- [45. Jump Game II](#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](#p0055) (Array, Dynamic Programming, Greedy)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy)
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (Array, Dynamic Programming)

---

## <a id="p0134"></a>134. Gas Station

**Độ khó:** Trung bình · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/gas-station/) · [Lời giải 4 ngôn ngữ](../../medium/0134-gas-station/)

### Bài toán hỏi gì

Có `n` trạm xăng xếp thành một vòng tròn. Ở trạm `i` ta đổ được `gas[i]` lít, và chạy từ trạm `i` sang trạm kế tiếp tốn `cost[i]` lít. Xe xuất phát với bình rỗng; hãy tìm trạm xuất phát giúp đi hết một vòng, hoặc trả về -1 nếu không có. Nếu có thì đáp án là duy nhất.

### Cách nghĩ

- **Ngây thơ:** thử từng trạm làm điểm xuất phát, mô phỏng cả vòng. Mỗi lần thử O(n), tổng O(n²).
- **Rút gọn dữ liệu:** với mỗi chặng chỉ cần **lượng lãi ròng** `diff[i] = gas[i] - cost[i]`. Bình xăng tại mọi thời điểm là tổng các `diff` đã đi qua; điều kiện "không bao giờ cạn" là mọi tổng tiền tố (tính từ điểm xuất phát) đều không âm.
- **Câu hỏi 1: khi nào chắc chắn không có lời giải?** Khi tổng tất cả `diff` âm: đi hết vòng thì lượng xăng nhận vào ít hơn lượng tiêu hao, xuất phát ở đâu cũng vậy. Ngược lại, khi tổng không âm thì luôn có lời giải (lập luận ở dưới sẽ chỉ ra nó).
- **Câu hỏi 2, chìa khóa: nếu xuất phát ở `s` và lần đầu bị âm khi rời trạm `i`, ta học được gì?** Mọi trạm `k` nằm giữa `s` và `i` cũng **không** thể là điểm xuất phát. Lý do: khi đi từ `s` tới `k`, bình xăng tại `k` không âm (vì chưa bị âm trước `i`). Xuất phát thẳng từ `k` nghĩa là tới `k` với bình rỗng, tức là **ít hơn hoặc bằng** lượng xăng ta đang có. Đã nhiều xăng hơn mà còn cạn ở `i`, thì ít xăng hơn càng cạn.
- Vậy khi bị âm ở `i`, ta nhảy thẳng ứng viên lên `i + 1` và đặt lại bình về 0. Mỗi trạm chỉ được xét một lần: O(n).
- **Vì sao ứng viên cuối cùng đúng khi tổng không âm?** Từ `start` tới cuối mảng bình không âm (theo cách ta chọn) và còn dư `tank`. Phần đầu vòng `0..start-1` ghép từ các đoạn đã thất bại, mỗi đoạn có tổng âm, nên mọi tiền tố của phần này có tổng ít nhất bằng tổng cả phần, tức `total - tank`. Vậy khi đi tiếp qua phần đầu vòng, bình luôn còn ít nhất `tank + (total - tank) = total ≥ 0`.

Đây là một kiểu tham lam rất giống Kadane ở [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): hễ tổng chạy âm thì bỏ hết phần đã đi, bắt đầu lại.

### Kiến thức cần có trước

- Tổng tiền tố và cách nhìn "bình xăng = tổng tiền tố của lãi ròng".
- Lập luận loại trừ trong thuật toán tham lam (xem [55. Jump Game](#p0055)).
- Ý tưởng "reset khi tổng âm" của thuật toán Kadane ([53. Maximum Subarray](10-quy-hoach-dong.md#p0053)).

### Ý tưởng và sơ đồ

Ví dụ `gas = [1, 2, 3, 4, 5]`, `cost = [3, 4, 5, 1, 2]`, nên `diff = [-2, -2, -2, 3, 3]`, tổng = 0 ≥ 0:

```mermaid
flowchart LR
    I0["i = 0, diff = -2<br/>tank = -2 < 0<br/>start = 1, tank = 0"] --> I1["i = 1, diff = -2<br/>tank = -2 < 0<br/>start = 2, tank = 0"]
    I1 --> I2["i = 2, diff = -2<br/>tank = -2 < 0<br/>start = 3, tank = 0"]
    I2 --> I3["i = 3, diff = 3<br/>tank = 3"]
    I3 --> I4["i = 4, diff = 3<br/>tank = 6"]
    I4 --> R(["total = 0 ≥ 0<br/>Trả về 3"])
```

Lập luận loại trừ, nhìn như một quyết định ở mỗi bước:

```mermaid
flowchart TD
    A["Cộng diff[i] vào total và tank"] --> Q{"tank < 0?"}
    Q -- "Không" --> N["Giữ start, sang i + 1"]
    Q -- "Có" --> X["Mọi trạm từ start đến i<br/>đều không thể xuất phát"]
    X --> R["start = i + 1, tank = 0"]
    N --> A
    R --> A
```

### Các bước giải

1. Khởi tạo `total = 0`, `tank = 0`, `start = 0`.
2. Duyệt `i` từ 0 đến `n - 1`: cộng `gas[i] - cost[i]` vào cả `total` lẫn `tank`.
3. Nếu `tank < 0`: đặt `start = i + 1`, `tank = 0`.
4. Kết thúc: trả về `start` nếu `total >= 0`, ngược lại trả về -1.

### Độ phức tạp

- **Thời gian:** O(n), một lượt duyệt.
- **Bộ nhớ:** O(1), chỉ vài biến đếm.

### Sau bài này bạn nên biết

- Biến hai mảng thành **một mảng lãi ròng** thường làm bài toán sáng ra ngay.
- Mẫu lập luận "**nếu ứng viên `s` thất bại ở `i` thì mọi ứng viên giữa `s` và `i` cũng thất bại**" cho phép bỏ qua cả một đoạn, biến O(n²) thành O(n).
- Điều kiện tồn tại (tổng ≥ 0) và việc tìm điểm xuất phát được giải tách rời nhưng trong cùng một lượt.
- Bài vòng tròn không nhất thiết phải nhân đôi mảng: ở đây phần "quay vòng" được lo bằng `total`.

### Bài nâng cao gợi ý

- [135. Candy](#p0135): một bài tham lam khác trên mảng, cần hai lượt quét theo hai chiều.
- [871. Minimum Number of Refueling Stops](https://leetcode.com/problems/minimum-number-of-refueling-stops/): cũng là đổ xăng, nhưng cần đếm số lần dừng ít nhất; tham lam với hàng đợi ưu tiên.
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053): thuật toán Kadane, cùng ý "tổng chạy âm thì bắt đầu lại".
- [45. Jump Game II](#p0045): tham lam theo biên xa nhất, đếm số bước tối thiểu.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [135. Candy](#p0135) (Array, Greedy)
- [179. Largest Number](#p0179) (Array, Greedy)

---

## <a id="p0135"></a>135. Candy

**Độ khó:** Khó · **Tag:** Array, Greedy · [Đề bài trên LeetCode](https://leetcode.com/problems/candy/) · [Lời giải 4 ngôn ngữ](../../hard/0135-candy/)

### Bài toán hỏi gì

Một hàng trẻ em, mỗi em có một điểm đánh giá. Phải chia kẹo sao cho mỗi em có ít nhất một cái, và em nào có điểm cao hơn **bạn đứng sát bên** thì phải được nhiều kẹo hơn bạn đó. Tìm tổng số kẹo ít nhất.

### Cách nghĩ

- **Ngây thơ:** cho mọi em 1 kẹo, rồi lặp: thấy cặp kề nhau nào vi phạm thì tăng kẹo cho em điểm cao hơn, đến khi không còn vi phạm. Đúng nhưng có thể cần O(n) vòng, mỗi vòng O(n): O(n²).
- **Quan sát:** mỗi em chịu **hai ràng buộc độc lập**: một từ bạn bên trái, một từ bạn bên phải. Khó ở chỗ hai ràng buộc kéo theo nhau theo cả hai chiều, ví dụ một dốc giảm dài `5, 4, 3, 2, 1` buộc em đầu tiên phải có 5 kẹo, mà thông tin đó đến từ **bên phải**.
- **Câu hỏi then chốt:** nếu chỉ có ràng buộc "hơn bạn bên trái", lời giải tối thiểu là gì? Rất dễ: quét trái sang phải, gặp dốc lên thì `left[i] = left[i-1] + 1`, còn lại là 1. Tương tự, ràng buộc "hơn bạn bên phải" giải bằng một lượt quét phải sang trái.
- **Ghép lại:** mỗi em lấy `max(left[i], right[i])`. Thỏa cả hai ràng buộc vì lấy giá trị lớn hơn không phá vỡ bất đẳng thức nào (nó chỉ làm em ấy nhiều kẹo hơn). Và tối thiểu, vì mỗi giá trị `left[i]`, `right[i]` là **cận dưới bắt buộc**: độ dài dốc lên kết thúc tại `i` từ mỗi phía. Không thể cho ít hơn cận dưới lớn nhất.
- Lượt thứ hai có thể ghi đè lên chính mảng của lượt thứ nhất, nên chỉ cần một mảng.

### Kiến thức cần có trước

- Duyệt mảng theo hai chiều (giống tiền tố / hậu tố).
- Tư duy "cận dưới": đáp án tối thiểu là giá trị nhỏ nhất thỏa mọi cận dưới.
- Một bài tham lam một lượt quen thuộc: [134. Gas Station](#p0134).

### Ý tưởng và sơ đồ

Ví dụ `ratings = [1, 3, 4, 5, 2]`:

```mermaid
flowchart LR
    R["ratings<br/>1 3 4 5 2"] --> L["Lượt trái → phải<br/>1 2 3 4 1"]
    L --> RR["Lượt phải → trái<br/>chỉ em điểm 5 hơn em bên phải:<br/>max(4, 1 + 1) = 4"]
    RR --> F["Kết quả<br/>1 2 3 4 1"]
    F --> S(["Tổng = 11"])
```

Một ví dụ mà lượt thứ hai thật sự thay đổi kết quả: `ratings = [1, 2, 87, 87, 87, 2, 1]`. Các em điểm bằng nhau không ràng buộc gì nhau.

```mermaid
flowchart TD
    A["Sau lượt trái → phải:<br/>1 2 3 1 1 1 1"] --> B["Lượt phải → trái từ cuối:<br/>i = 5: 2 > 1 nên max(1, 2) = 2<br/>i = 4: 87 > 2 nên max(1, 3) = 3"]
    B --> C["i = 3: 87 = 87, giữ 1<br/>i = 2: 87 = 87, giữ 3"]
    C --> D(["Kết quả: 1 2 3 1 3 2 1<br/>Tổng = 13"])
```

### Các bước giải

1. Tạo mảng `candies` toàn số 1.
2. Quét `i` từ 1 đến `n - 1`: nếu `ratings[i] > ratings[i-1]` thì `candies[i] = candies[i-1] + 1`.
3. Quét `i` từ `n - 2` về 0: nếu `ratings[i] > ratings[i+1]` thì `candies[i] = max(candies[i], candies[i+1] + 1)`.
4. Trả về tổng của `candies`.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt quét.
- **Bộ nhớ:** O(n) cho mảng kẹo. Có cách O(1) bằng cách đếm độ dài các dốc lên và dốc xuống, nhưng dễ sai ở đỉnh.

### Sau bài này bạn nên biết

- Ràng buộc **hai phía** thường tách được thành hai ràng buộc **một phía**, mỗi cái giải bằng một lượt quét, rồi kết hợp bằng `max` (hoặc `min`, tích, tùy bài).
- Đây là cùng tinh thần với mảng tiền tố / hậu tố trong [42. Trapping Rain Water](02-hai-con-tro.md#p0042).
- Cẩn thận với giá trị **bằng nhau**: đề chỉ ràng buộc khi điểm **cao hơn hẳn**, nên hai em bằng điểm có thể nhận số kẹo khác nhau.
- Lượt thứ hai phải dùng `max` chứ không ghi đè thẳng, nếu không sẽ phá kết quả của lượt đầu.

### Bài nâng cao gợi ý

- [42. Trapping Rain Water](02-hai-con-tro.md#p0042): nước đọng ở mỗi cột phụ thuộc vào cột cao nhất bên trái và bên phải; cùng kỹ thuật hai lượt.
- [238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/): tích tiền tố nhân tích hậu tố, hai lượt quét ngược chiều.
- [134. Gas Station](#p0134): một bài tham lam trên mảng giải trong một lượt.

### Bài liên quan (cùng tag)

- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [45. Jump Game II](#p0045) (Array, Greedy)
- [55. Jump Game](#p0055) (Array, Greedy)
- [122. Best Time to Buy and Sell Stock II](#p0122) (Array, Greedy)
- [134. Gas Station](#p0134) (Array, Greedy)
- [179. Largest Number](#p0179) (Array, Greedy)

---

## <a id="p0179"></a>179. Largest Number

**Độ khó:** Trung bình · **Tag:** Array, String, Greedy, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/largest-number/) · [Lời giải 4 ngôn ngữ](../../medium/0179-largest-number/)

### Bài toán hỏi gì

Cho một danh sách số nguyên không âm, hãy xếp chúng nối tiếp nhau theo thứ tự sao cho số tạo thành là **lớn nhất**, và trả về số đó dưới dạng chuỗi.

### Cách nghĩ

- **Ngây thơ:** thử mọi hoán vị rồi chọn chuỗi lớn nhất: O(n!·L). Không khả thi.
- **Thử tham lam đơn giản và thấy sai:**
  - Sắp giảm dần theo giá trị: `[10, 2]` cho `"102"`, nhưng `"210"` lớn hơn.
  - Sắp giảm dần theo chuỗi (thứ tự từ điển): `[3, 30]` cho `"303"`, nhưng `"330"` lớn hơn. Chuỗi ngắn là tiền tố của chuỗi dài khiến so sánh từ điển bị lừa.
- **Câu hỏi mở khóa:** đừng so sánh hai số riêng lẻ, hãy hỏi **"khi hai mảnh `a` và `b` đứng cạnh nhau, thứ tự nào tốt hơn?"**. Chỉ cần so sánh hai chuỗi `a + b` và `b + a`. Hai chuỗi này cùng độ dài, nên so sánh chuỗi chính là so sánh số.
- **Vì sao quy tắc cục bộ cho kết quả toàn cục?** Quy tắc "a trước b nếu a+b > b+a" có tính bắc cầu (có thể chứng minh bằng cách xem mỗi mảnh như một phân số tuần hoàn), nên nó là một thứ tự hợp lệ để sắp xếp. Trong thứ tự đó, đổi chỗ bất kỳ hai mảnh kề nhau đều không làm số lớn hơn, nên không có cách xếp nào tốt hơn. Đây là lập luận **trao đổi (exchange argument)** quen thuộc của thuật toán tham lam.
- **Trường hợp biên:** toàn số 0 thì kết quả nối là `"000"`, phải trả về `"0"`.

### Kiến thức cần có trước

- Sắp xếp với hàm so sánh tùy chỉnh (comparator).
- So sánh chuỗi theo thứ tự từ điển.
- Lập luận trao đổi (exchange argument) để chứng minh một thuật toán tham lam là đúng.

### Ý tưởng và sơ đồ

Hàm so sánh quyết định thứ tự của từng cặp:

```mermaid
flowchart TD
    P["Hai mảnh a, b"] --> C{"a+b so với b+a"}
    C -- "a+b lớn hơn" --> A["a đứng trước b"]
    C -- "b+a lớn hơn" --> B["b đứng trước a"]
    C -- "bằng nhau" --> E["thứ tự nào cũng được"]
```

Áp dụng cho các cặp khó trong `[3, 30, 34, 5, 9]`:

```mermaid
flowchart LR
    X1["3 và 30<br/>'330' > '303'<br/>→ 3 trước 30"] --> X2["3 và 34<br/>'334' < '343'<br/>→ 34 trước 3"]
    X2 --> X3["Thứ tự cuối:<br/>9, 5, 34, 3, 30"]
    X3 --> R(["'9534330'"])
```

Cặp `[121, 12]` cũng đáng chú ý: `'12112'` < `'12121'`, nên 12 đứng trước 121, cho `"12121"`.

### Các bước giải

1. Đổi mọi số thành chuỗi.
2. Sắp xếp với quy tắc: `a` trước `b` khi `a + b > b + a`.
3. Nếu chuỗi đầu tiên là `"0"`, mọi phần tử đều là 0: trả về `"0"`.
4. Ngược lại, nối tất cả các chuỗi.

### Độ phức tạp

- **Thời gian:** O(n log n · L), L là số chữ số của số dài nhất; mỗi phép so sánh tạo chuỗi dài tối đa 2L.
- **Bộ nhớ:** O(n · L) cho các chuỗi.

### Sau bài này bạn nên biết

- Khi thứ tự "tự nhiên" không đúng, hãy định nghĩa thứ tự bằng **câu hỏi về hai phần tử kề nhau**; nếu quy tắc đó bắc cầu, sắp xếp sẽ cho lời giải tối ưu.
- Bẫy tiền tố trong so sánh chuỗi (`"3"` và `"30"`) và bẫy toàn số 0.
- Trong C#, dùng `string.CompareOrdinal` để so sánh chữ số theo mã ký tự, tránh ảnh hưởng của văn hóa (culture).

### Bài nâng cao gợi ý

- [402. Remove K Digits](https://leetcode.com/problems/remove-k-digits/): tham lam trên các chữ số với ngăn xếp đơn điệu để tạo số nhỏ nhất.
- [321. Create Maximum Number](https://leetcode.com/problems/create-maximum-number/): ghép hai mảng chữ số thành số lớn nhất; khó hơn nhiều, dùng lại ý so sánh chuỗi khi trộn.
- [1029. Two City Scheduling](https://leetcode.com/problems/two-city-scheduling/): một bài tham lam khác mà thứ tự sắp xếp đến từ lập luận trao đổi hai phần tử.

### Bài liên quan (cùng tag)

- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Sorting, String)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String)
- [15. 3Sum](02-hai-con-tro.md#p0015) (Array, Sorting)
- [16. 3Sum Closest](02-hai-con-tro.md#p0016) (Array, Sorting)
- [18. 4Sum](02-hai-con-tro.md#p0018) (Array, Sorting)
