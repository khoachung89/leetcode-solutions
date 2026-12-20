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
