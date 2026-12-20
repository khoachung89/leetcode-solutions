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
