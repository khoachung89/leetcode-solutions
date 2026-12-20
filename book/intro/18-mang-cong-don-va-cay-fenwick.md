Rất nhiều câu hỏi trên mảng có dạng "tổng (hoặc số lượng) của đoạn từ `i` đến `j` là bao nhiêu?". Cộng lại từng phần tử mỗi lần hỏi tốn O(n). Chương này trình bày hai công cụ để trả lời nhanh hơn: **mảng cộng dồn** (prefix sum) khi dữ liệu không đổi, và **cây Fenwick** (Binary Indexed Tree) khi dữ liệu vừa bị hỏi vừa bị sửa.

Ý tưởng chung: **tính trước một ít thông tin trung gian** để mỗi câu hỏi chỉ cần ghép vài con số. Mảng cộng dồn ghép đúng hai số. Cây Fenwick ghép O(log n) số, đổi lại cho phép sửa một phần tử cũng trong O(log n).

## Kiến thức nền

- **Mảng cộng dồn:** `P[0] = 0`, `P[i+1] = P[i] + a[i]`. Tổng đoạn `[i, j]` bằng `P[j+1] - P[i]`. Dùng thêm một phần tử đầu bằng 0 giúp không phải xét riêng trường hợp `i = 0` ([[303]]).
- **Cộng dồn hai chiều và bao hàm loại trừ:** tổng hình chữ nhật = toàn khối trừ hai dải rồi cộng lại góc bị trừ hai lần ([[304]]).
- **Bit thấp nhất `i & -i`:** cây Fenwick dùng nó để biết mỗi ô phụ trách bao nhiêu phần tử, nhảy lên khi cập nhật và nhảy xuống khi tính tổng.
- **Nén giá trị:** khi giá trị lớn hoặc âm, sắp xếp các giá trị khác nhau rồi thay mỗi giá trị bằng thứ hạng của nó, để dùng làm chỉ số trong cây Fenwick ([[315]]).
- **Cây phân đoạn (segment tree):** mỗi nút giữ thông tin (tổng, lớn nhất...) của một đoạn, hai con chia đôi đoạn đó. Hỏi và sửa một đoạn đều O(log n). Khi cần gán cả một đoạn, dùng thêm nhãn "lười" (lazy) để chỉ đẩy xuống khi thật sự cần ([[699|Falling Squares]]).
- **Trộn trong merge sort để đếm cặp:** khi hai nửa đã có thứ tự, có thể đếm các cặp (một bên trái, một bên phải) thỏa điều kiện bằng hai con trỏ ([[327]]).

## Các mẫu tư duy thường gặp

1. **Biến tổng đoạn thành hiệu hai tiền tố:** mọi câu hỏi về đoạn quy về câu hỏi về hai điểm ([[303]], [[304]]).
2. **Có sửa thì dùng Fenwick:** cập nhật một điểm và hỏi tổng tiền tố, cả hai O(log n) ([[307]]).
3. **Đếm "bao nhiêu phần tử đứng sau và nhỏ hơn":** duyệt từ phải sang trái, hỏi cây Fenwick số giá trị nhỏ hơn đã thấy, rồi thêm phần tử hiện tại vào cây ([[315]]).
4. **Đếm đoạn có tổng trong khoảng:** đổi sang tiền tố, rồi đếm các cặp `P[j] - P[i]` nằm trong `[lower, upper]` bằng merge sort hoặc Fenwick ([[327]]).
5. **Tiền tố kết hợp bảng băm:** đếm đoạn có tổng đúng bằng k bằng cách ghi số lần mỗi tổng tiền tố đã xuất hiện ([[560|Subarray Sum Equals K]]).
6. **Cần lớn nhất hoặc gán cả đoạn thì dùng cây phân đoạn:** Fenwick chỉ hợp với phép có nghịch đảo như cộng. Với "lớn nhất trên đoạn" kèm "gán đoạn", cây phân đoạn có nhãn lười là công cụ tự nhiên, thường đi cùng nén tọa độ ([[699|Falling Squares]]).

```mermaid
flowchart TD
  A{"Câu hỏi về tổng hoặc<br/>số lượng trên một đoạn"} --> B{"Mảng có bị sửa<br/>giữa các câu hỏi?"}
  B -- "Không" --> C["Mảng cộng dồn,<br/>mỗi câu hỏi O(1)"]
  B -- "Có, sửa từng điểm" --> D["Cây Fenwick,<br/>sửa và hỏi O(log n)"]
  A --> E{"Cần đếm cặp i < j<br/>thỏa điều kiện?"}
  E -- "So sánh giá trị" --> F["Nén giá trị + Fenwick,<br/>duyệt một chiều"]
  E -- "So sánh tổng tiền tố" --> G["Merge sort trên mảng tiền tố,<br/>đếm khi trộn"]
  B -- "Có, sửa cả đoạn<br/>hoặc hỏi lớn nhất" --> H["Cây phân đoạn<br/>có nhãn lười"]
```
