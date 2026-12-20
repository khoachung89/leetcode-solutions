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
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy)
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (Array, Dynamic Programming)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Dynamic Programming)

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
- [134. Gas Station](https://leetcode.com/problems/gas-station/): một tham lam một lượt khác với lập luận "khoảng trống" tương tự.

### Bài liên quan (cùng tag)

- [45. Jump Game II](#p0045) (Array, Dynamic Programming, Greedy)
- [11. Container With Most Water](02-hai-con-tro.md#p0011) (Array, Greedy)
- [42. Trapping Rain Water](02-hai-con-tro.md#p0042) (Array, Dynamic Programming)
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044) (Dynamic Programming, Greedy)
- [53. Maximum Subarray](10-quy-hoach-dong.md#p0053) (Array, Dynamic Programming)
- [63. Unique Paths II](10-quy-hoach-dong.md#p0063) (Array, Dynamic Programming)
