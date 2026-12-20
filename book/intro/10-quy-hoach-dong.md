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

1. **DP tuyến tính (một chiều):** `dp[i]` phụ thuộc vài giá trị ngay trước nó. Ví dụ: leo cầu thang ([[70]]), giải mã chuỗi số ([[91]]), dãy con liên tiếp có tổng lớn nhất ([[53]]). Thường thu gọn được về O(1) bộ nhớ.
2. **DP trên lưới:** `dp[r][c]` lấy từ ô trên và ô trái. Ví dụ: đếm đường đi ([[62]], [[63]]), đường đi chi phí nhỏ nhất ([[64]]).
3. **DP trên hai chuỗi (tiền tố/hậu tố):** `dp[i][j]` là đáp án cho `i` ký tự đầu của chuỗi thứ nhất và `j` ký tự đầu của chuỗi thứ hai. Ví dụ: khoảng cách sửa ([[72]]), chuỗi xen kẽ ([[97]]), khớp mẫu ([[10]], [[44]]).
4. **DP trên đoạn / khoảng:** trạng thái là một đoạn con, tính theo độ dài tăng dần, thử mọi điểm cắt. Ví dụ: chuỗi xáo trộn ([[87]]).
5. **DP đếm cấu trúc (tổ hợp):** chọn "gốc" hoặc "phần tử đầu", nhân số cách của các phần độc lập rồi cộng lại. Ví dụ: số cây nhị phân tìm kiếm ([[96]]), số Catalan.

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
