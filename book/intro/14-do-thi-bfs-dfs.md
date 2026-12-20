Đồ thị là tập các **đỉnh** nối với nhau bằng các **cạnh**. Rất nhiều bài toán không nói chữ "đồ thị" nhưng thực chất là đồ thị: các ô trong một bảng (mỗi ô nối với bốn ô kề), các từ chỉ khác nhau một chữ cái, các trạng thái của một trò chơi. Kỹ năng quan trọng nhất của chương này là **nhìn ra đồ thị ẩn**: đỉnh là gì, hai đỉnh khi nào có cạnh, rồi chọn cách duyệt phù hợp.

Hai cách duyệt nền tảng là **BFS** (theo chiều rộng, lan từng lớp như gợn sóng) và **DFS** (theo chiều sâu, đi đến cùng một nhánh rồi quay lui). Cả hai đều thăm mỗi đỉnh và mỗi cạnh một lần, nên tốn O(V + E).

## Kiến thức nền

- **Biểu diễn đồ thị:** danh sách kề (mỗi đỉnh giữ danh sách hàng xóm) là lựa chọn mặc định. Với lưới, không cần dựng đồ thị: hàng xóm của ô `(r, c)` là bốn ô `(r±1, c)` và `(r, c±1)` còn nằm trong bảng.
- **Tập "đã thăm":** đồ thị có thể có chu trình, nên phải đánh dấu đỉnh đã thăm để không lặp vô hạn. Đánh dấu **lúc đưa vào hàng đợi**, không phải lúc lấy ra, để một đỉnh không bị thêm nhiều lần.
- **BFS và đường đi ngắn nhất:** trên đồ thị không trọng số, BFS thăm các đỉnh theo đúng thứ tự khoảng cách tăng dần. Lần đầu chạm tới đích cũng là lúc có đường ngắn nhất.
- **DFS bằng ngăn xếp:** đệ quy là cách viết tự nhiên, nhưng lưới 200×200 có thể tạo chuỗi gọi sâu 40.000 tầng. Khi đó nên dùng ngăn xếp tường minh.
- **Bảng băm ánh xạ đỉnh cũ sang đỉnh mới:** công cụ chính khi cần sao chép một đồ thị có chu trình.
- Nút đồ thị trong kho là lớp `GraphNode` với `val` và `neighbors` (LeetCode gọi là `Node`).

## Các mẫu tư duy thường gặp

1. **BFS tìm đường ngắn nhất trên đồ thị ẩn:** đỉnh là trạng thái, cạnh là một bước biến đổi. Ví dụ biến đổi từ này sang từ kia mỗi lần một chữ ([[127]]).
2. **BFS hai đầu:** lan đồng thời từ điểm đầu và điểm cuối, luôn mở rộng phía nhỏ hơn. Số đỉnh phải thăm giảm mạnh khi mỗi đỉnh có nhiều hàng xóm ([[127]]).
3. **BFS theo tầng rồi lần ngược để liệt kê mọi đường ngắn nhất:** ghi lại cha của mỗi đỉnh trong cùng tầng, sau đó đi ngược từ đích ([[126]]).
4. **Loang từ biên (đảo ngược câu hỏi):** thay vì hỏi "vùng nào bị bao vây", hãy tìm mọi ô **chạm được tới biên** rồi lấy phần còn lại ([[130]]).
5. **Sao chép đồ thị bằng bảng ánh xạ:** duyệt đồ thị gốc, mỗi đỉnh tạo một bản sao và ghi vào bảng; gặp lại đỉnh cũ thì dùng bản sao đã có ([[133]]).
6. **Nhận ra đồ thị ẩn trong bài về cây và danh sách:** cây là đồ thị không chu trình, danh sách liên kết có chu trình là đồ thị mà mỗi đỉnh có đúng một cạnh ra ([[141]], [[142]]).

```mermaid
flowchart TD
  A{"Bài toán hỏi gì?"} -- "Số bước ít nhất,<br/>đồ thị không trọng số" --> B["BFS từ điểm đầu"]
  B --> B2{"Cả hai đầu đều biết<br/>và mỗi đỉnh nhiều hàng xóm?"}
  B2 -- "Có" --> B3["BFS hai đầu"]
  B2 -- "Không" --> B4["BFS một đầu"]
  A -- "Liệt kê mọi đường ngắn nhất" --> C["BFS theo tầng, ghi cha,<br/>rồi lần ngược từ đích"]
  A -- "Vùng liên thông, loang màu" --> D["DFS hoặc BFS<br/>với tập đã thăm"]
  D --> D2{"Điều kiện dễ kiểm<br/>từ phía ngược lại?"}
  D2 -- "Có" --> D3["Loang từ biên,<br/>lấy phần bù"]
  A -- "Sao chép cấu trúc có chu trình" --> E["Duyệt + bảng<br/>đỉnh cũ → đỉnh mới"]
```
