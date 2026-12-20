Tìm kiếm nhị phân (binary search) là kỹ thuật **loại bỏ một nửa không gian tìm kiếm sau mỗi lần hỏi**. Với n ứng viên, chỉ cần khoảng log₂ n câu hỏi: một triệu phần tử chỉ tốn khoảng 20 bước. Nhiều người nghĩ binary search chỉ dùng cho "tìm số trong mảng đã sắp xếp", nhưng điều kiện thật sự rộng hơn nhiều: chỉ cần **một câu hỏi có/không mà câu trả lời đổi chiều đúng một lần** khi đi qua các ứng viên.

## Kiến thức nền

- **Tính đơn điệu:** nếu điều kiện `P(x)` sai với mọi x nhỏ và đúng với mọi x lớn (dạng `sai...sai, đúng...đúng`), thì ranh giới giữa hai vùng tìm được bằng binary search. Mảng đã sắp xếp chỉ là trường hợp riêng: `P(i) = nums[i] >= target`.
- **Bất biến của khoảng tìm kiếm:** luôn nói rõ `lo`, `hi` nghĩa là gì. Hai cách phổ biến:
  - Khoảng đóng `[lo, hi]`, lặp `while lo <= hi`, cập nhật `lo = mid + 1` / `hi = mid - 1`. Hợp với "tìm đúng một giá trị".
  - Khoảng nửa mở `[lo, hi)`, lặp `while lo < hi`, cập nhật `lo = mid + 1` / `hi = mid`. Hợp với "tìm ranh giới" (lower bound).
- **Làm tròn `mid`:** khi nhánh cập nhật là `lo = mid`, phải lấy `mid` làm tròn lên (`(lo + hi + 1) // 2`), nếu không khoảng hai phần tử sẽ lặp mãi.
- **Tràn số:** `lo + hi` hoặc `mid * mid` có thể vượt 32 bit trong C#/Java; dùng `lo + (hi - lo) / 2` và kiểu `long` khi cần. Python không tràn, JavaScript chính xác tới 2⁵³.
- **Độ phức tạp:** O(log n) lần lặp, mỗi lần O(1) hoặc O(chi phí kiểm tra điều kiện).

## Các mẫu tư duy thường gặp

1. **Tìm đúng một giá trị** trên dãy đã sắp xếp: so sánh `nums[mid]` với đích, bỏ nửa không thể chứa nó ([[74]]: coi ma trận như một mảng phẳng).
2. **Tìm ranh giới (lower bound / upper bound):** tìm vị trí đầu tiên thỏa `nums[i] >= x`. Một hàm này giải được cả "vị trí chèn" ([[35]]) lẫn "lần xuất hiện đầu và cuối" ([[34]]).
3. **Tìm kiếm trên miền đáp án:** không có mảng nào cả, ta binary search trên chính giá trị đáp án với một điều kiện đơn điệu, ví dụ "r lớn nhất mà r² ≤ x" ([[69]]).
4. **Dãy "gần như" sắp xếp:** mảng bị xoay vẫn cho phép biết ít nhất một nửa là có thứ tự, đủ để quyết định bỏ nửa nào ([[33]], [[81]]).
5. **Tìm điểm cắt:** binary search trên vị trí chia hai mảng thành nửa trái/nửa phải hợp lệ, như bài trung vị của hai mảng ([[4]]).

```mermaid
flowchart TD
    P["Bài toán có dấu hiệu O(log n)<br/>hoặc dữ liệu đã sắp xếp"] --> Q1{"Dữ liệu là mảng/ma trận<br/>đã sắp xếp hoàn toàn?"}
    Q1 -- "Có" --> Q2{"Cần đúng một giá trị<br/>hay một ranh giới?"}
    Q2 -- "Một giá trị" --> A1["Khoảng đóng [lo, hi]<br/>so sánh nums[mid] với đích"]
    Q2 -- "Ranh giới / vị trí chèn" --> A2["Lower bound trên [lo, hi)"]
    Q1 -- "Không" --> Q3{"Mảng sắp xếp nhưng bị xoay?"}
    Q3 -- "Có" --> A3["Xác định nửa đã có thứ tự<br/>rồi quyết định giữ nửa nào"]
    Q3 -- "Không" --> Q4{"Có điều kiện P(x) đơn điệu<br/>trên miền đáp án?"}
    Q4 -- "Có" --> A4["Binary search trên đáp án<br/>(chú ý làm tròn mid, tràn số)"]
    Q4 -- "Không" --> Q5{"Cần chia hai dãy<br/>thành hai nửa cân bằng?"}
    Q5 -- "Có" --> A5["Binary search vị trí cắt"]
    Q5 -- "Không" --> O["Có lẽ không phải binary search:<br/>xem hai con trỏ, bảng băm, ..."]
```
