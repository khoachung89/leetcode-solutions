Cây nhị phân là cấu trúc trong đó mỗi nút có tối đa hai con: con trái và con phải. Cây là cấu trúc **đệ quy tự nhiên**: một cây là "rỗng" hoặc "một nút gốc cùng hai cây con". Vì vậy hầu hết bài về cây đều giải bằng cách hỏi: *nếu đã biết đáp án cho cây con trái và cây con phải, ghép lại thế nào cho cả cây?*

**Cây nhị phân tìm kiếm (BST)** thêm một ràng buộc: mọi giá trị trong cây con trái nhỏ hơn gốc, mọi giá trị trong cây con phải lớn hơn gốc, và điều này đúng tại **mọi** nút. Hệ quả quan trọng nhất: duyệt trung thứ tự (in-order) một BST cho ra dãy **tăng dần**.

## Kiến thức nền

- **Thuật ngữ:** gốc, lá, cha, con, độ sâu (khoảng cách tới gốc), chiều cao `h` (độ sâu lớn nhất). Cây cân bằng có `h ≈ log n`; cây suy biến thành chuỗi có `h = n`.
- **Ba thứ tự duyệt theo chiều sâu (DFS):**
  - Tiền thứ tự (pre-order): gốc, trái, phải.
  - Trung thứ tự (in-order): trái, gốc, phải.
  - Hậu thứ tự (post-order): trái, phải, gốc.
- **Duyệt theo chiều rộng (BFS):** từng tầng một, dùng hàng đợi.
- **Đệ quy và ngăn xếp:** mọi lời giải đệ quy trên cây đều có thể viết lại bằng ngăn xếp tường minh. Làm vậy khi cây có thể rất sâu (chuỗi 10⁴ nút) để tránh tràn ngăn xếp lời gọi.
- **Bộ nhớ:** đệ quy hay ngăn xếp đều tốn O(h). Duyệt Morris đạt O(1) bằng cách tạm "nối chỉ" trong cây rồi gỡ ra.
- Trong kho, nút cây là lớp `TreeNode` với `val`, `left`, `right`.

## Các mẫu tư duy thường gặp

1. **Đệ quy "hỏi hai con rồi ghép":** đáp án của nút tính từ đáp án hai cây con. Ví dụ so sánh hai cây ([[100]]).
2. **Truyền ràng buộc từ trên xuống:** mỗi nút nhận thông tin từ tổ tiên (ví dụ khoảng giá trị hợp lệ). Ví dụ kiểm tra BST ([[98]]).
3. **Khai thác in-order của BST:** biến câu hỏi về cây thành câu hỏi về một dãy tăng dần. Ví dụ [[98]], sửa BST bị đổi chỗ ([[99]]).
4. **Duyệt bằng ngăn xếp tường minh / Morris:** khi cần kiểm soát bộ nhớ hoặc tránh đệ quy. Ví dụ [[94]], [[99]].
5. **Chọn gốc rồi dựng hai phía:** sinh hoặc đếm cây bằng cách thử mọi giá trị làm gốc. Ví dụ [[95]], [[96]] (chương Quy hoạch động).

```mermaid
flowchart TD
    P["Bài toán trên cây nhị phân"] --> Q1{"Đáp án của nút chỉ cần<br/>đáp án của hai cây con?"}
    Q1 -- "Có" --> R1["Đệ quy hậu thứ tự:<br/>hỏi hai con rồi ghép"]
    Q1 -- "Không" --> Q2{"Nút cần thông tin<br/>từ tổ tiên?"}
    Q2 -- "Có" --> R2["Truyền tham số xuống:<br/>(nút, ràng buộc)"]
    Q2 -- "Không" --> Q3{"Là BST và câu hỏi<br/>liên quan thứ tự giá trị?"}
    Q3 -- "Có" --> R3["Duyệt in-order:<br/>coi như dãy tăng dần"]
    Q3 -- "Không" --> Q4{"Cần dựng / đếm<br/>mọi cây?"}
    Q4 -- "Có" --> R4["Chọn gốc, đệ quy hai phía<br/>(có ghi nhớ)"]
    Q4 -- "Không" --> R5["Duyệt theo tầng (BFS)<br/>hoặc kết hợp các mẫu trên"]
    R1 --> M{"Cây có thể rất sâu<br/>hoặc cần O(1) bộ nhớ?"}
    R3 --> M
    M -- "Có" --> S["Ngăn xếp tường minh<br/>hoặc duyệt Morris"]
```
