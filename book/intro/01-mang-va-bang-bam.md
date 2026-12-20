Mảng là cấu trúc dữ liệu cơ bản nhất: các phần tử nằm liền nhau trong bộ nhớ, truy cập theo chỉ số mất O(1). Bảng băm (hash table) bổ sung khả năng còn lại mà mảng thiếu: **tra cứu theo giá trị** trong thời gian trung bình O(1).

## Kiến thức nền

- **Mảng:** đọc/ghi theo chỉ số O(1); chèn hoặc xóa ở giữa O(n); duyệt tuần tự O(n).
- **Bảng băm:** hàm băm biến khóa thành vị trí trong bảng. Thêm, xóa, tra cứu trung bình O(1), xấu nhất O(n) khi nhiều khóa đụng nhau.
- **Tập hợp (set)** là bảng băm chỉ có khóa, dùng để hỏi "đã gặp chưa?".
- Trong code: Python `dict`/`set`, JS/TS `Map`/`Set`, C# `Dictionary`/`HashSet`.

## Các mẫu tư duy thường gặp

1. **Ghi nhớ những gì đã thấy:** khi lời giải ngây thơ cần vòng lặp lồng nhau để "tìm lại" một phần tử trước đó, hãy lưu phần tử đó vào bảng băm.
2. **Đếm tần suất:** đếm số lần xuất hiện để so sánh hai tập (anagram), tìm phần tử trùng, phần tử xuất hiện nhiều nhất.
3. **Chuẩn hóa khóa:** biến các đối tượng "tương đương" về cùng một khóa (ví dụ sắp xếp chữ cái của một từ) để gom nhóm.
4. **Dùng chính mảng làm bảng băm:** khi giá trị nằm trong khoảng `1..n`, có thể đánh dấu ngay trên mảng để tiết kiệm bộ nhớ.

```mermaid
flowchart TD
    P["Bài toán trên mảng"] --> Q1{"Cần tìm lại phần tử<br/>đã gặp trước đó?"}
    Q1 -- "Có" --> H["Bảng băm: giá trị → chỉ số / số lần"]
    Q1 -- "Không" --> Q2{"Giá trị nằm trong 1..n?"}
    Q2 -- "Có" --> IN["Đánh dấu ngay trên mảng (O(1) bộ nhớ)"]
    Q2 -- "Không" --> Q3{"Các phần tử 'tương đương'<br/>cần gom nhóm?"}
    Q3 -- "Có" --> K["Chuẩn hóa thành khóa chung"]
    Q3 -- "Không" --> O["Xem các chương khác:<br/>hai con trỏ, sắp xếp, ..."]
```
