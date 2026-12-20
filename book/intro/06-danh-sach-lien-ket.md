Danh sách liên kết (linked list) là chuỗi các nút, mỗi nút giữ một giá trị và một con trỏ `next` tới nút kế tiếp; nút cuối trỏ tới `null`. Khác với mảng, các nút không nằm liền nhau trong bộ nhớ, nên ta **không có chỉ số**: muốn tới nút thứ k phải đi từng bước từ đầu. Bù lại, khi đã đứng ở đúng chỗ, chèn hay xóa một nút chỉ là sửa vài con trỏ, mất O(1).

Gần như mọi bài trong chương này không đòi thuật toán khó, mà đòi **sự cẩn thận khi nối lại con trỏ**: làm sai thứ tự một phép gán là mất cả phần đuôi danh sách, hoặc tạo ra vòng lặp vô hạn.

## Kiến thức nền

- **Cấu trúc nút:** `ListNode(val, next)`. Trong repo, Python dùng `structures.ListNode`, JS/TS/C# có lớp `ListNode` tương ứng.
- **Chi phí:** truy cập phần tử thứ k O(k); chèn/xóa sau một nút đã biết O(1); tìm độ dài O(n).
- **Xóa nút `x`** cần biết **nút đứng trước** `x` (gọi là `prev`), vì ta phải sửa `prev.next = x.next`. Đây là lý do nút đầu thường gây rắc rối: nó không có nút đứng trước.
- **Thứ tự gán con trỏ:** trước khi ghi đè `a.next`, hãy chắc rằng phần đuôi mà `a.next` đang giữ đã được lưu ở một biến khác.
- **Đệ quy trên danh sách:** "xử lý nút đầu, gọi đệ quy cho phần còn lại" thường cho code ngắn, nhưng tốn O(n) bộ nhớ ngăn xếp.

## Các mẫu tư duy thường gặp

1. **Nút giả (dummy head):** đặt một nút giả trước nút đầu. Mọi nút thật khi đó đều có nút đứng trước, nên trường hợp "xóa/đổi nút đầu" không còn đặc biệt; kết quả luôn là `dummy.next`. Cũng dùng làm điểm bắt đầu khi **xây danh sách mới** bằng cách nối vào đuôi.
2. **Hai con trỏ cách nhau một khoảng / nhanh-chậm:** để tìm nút thứ n từ cuối, điểm giữa, hay phát hiện chu trình chỉ trong một lượt đi, cho một con trỏ đi trước.
3. **Đảo chiều tại chỗ:** đảo danh sách bằng ba con trỏ `prev`, `cur`, `next`; đảo một đoạn hoặc từng nhóm k nút là cùng ý tưởng, chỉ thêm bước "nối hai đầu đoạn vào phần còn lại".
4. **Chia ra rồi ghép lại:** đi một lượt và "chia bài" các nút vào vài danh sách mới (mỗi danh sách có nút giả riêng), cuối cùng nối chúng lại. Giữ nguyên thứ tự tương đối mà không cần di chuyển nút phức tạp.
5. **Trộn (merge):** hai danh sách đã sắp xếp trộn được trong O(m + n); k danh sách thì trộn theo cặp kiểu sắp xếp trộn (merge sort) hoặc dùng heap.
6. **Đo độ dài trước:** khi số bước phụ thuộc vào độ dài (xoay danh sách, chia nhóm), đi một lượt để đếm rồi mới làm là cách đơn giản và vẫn O(n).

```mermaid
flowchart TD
    P["Bài toán trên danh sách liên kết"] --> Q1{"Nút đầu có thể bị<br/>xóa, đổi hoặc chưa biết trước?"}
    Q1 -- "Có" --> D["Dùng nút giả (dummy head)"]
    Q1 -- "Không" --> Q2
    D --> Q2{"Cần vị trí tính từ cuối,<br/>điểm giữa hay chu trình?"}
    Q2 -- "Có" --> TP["Hai con trỏ: cách nhau n<br/>hoặc nhanh/chậm"]
    Q2 -- "Không" --> Q3{"Cần đổi chiều một đoạn<br/>hoặc từng nhóm nút?"}
    Q3 -- "Có" --> R["Đảo tại chỗ bằng ba con trỏ,<br/>rồi nối hai đầu đoạn"]
    Q3 -- "Không" --> Q4{"Cần sắp xếp lại theo<br/>điều kiện hoặc gộp nhiều danh sách?"}
    Q4 -- "Phân loại" --> S["Chia vào vài danh sách mới<br/>rồi nối lại"]
    Q4 -- "Gộp danh sách đã sắp xếp" --> M["Trộn hai danh sách;<br/>k danh sách: trộn theo cặp hoặc heap"]
    Q4 -- "Không" --> L["Đi một lượt, có thể đếm độ dài trước"]
```
