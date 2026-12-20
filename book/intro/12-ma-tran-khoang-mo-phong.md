Chương này gom ba nhóm bài có chung một tinh thần: **không cần cấu trúc dữ liệu cao siêu, nhưng cần quản lý chỉ số thật cẩn thận**.

- **Ma trận:** xoay, lật, đọc theo đường xoắn ốc. Mấu chốt là tìm công thức biến đổi tọa độ `(i, j)` hoặc tìm biên của vùng đang xử lý.
- **Khoảng (interval):** gộp, chèn, giao các đoạn `[start, end]`. Mấu chốt gần như luôn là **sắp xếp theo điểm đầu**, sau đó một lượt quét là đủ.
- **Mô phỏng:** làm đúng những gì đề mô tả, từng bước một, nhưng tổ chức trạng thái (biên, hướng đi, con trỏ) sao cho ít trường hợp đặc biệt nhất.

## Kiến thức nền

- **Ma trận `m x n`:** ô `(i, j)` là hàng `i`, cột `j`; `matrix[i][j]`. Duyệt theo hàng (row-major) là thứ tự tự nhiên.
- **Biến đổi tọa độ cơ bản trên ma trận vuông `n x n`:**
  - Chuyển vị (lật qua đường chéo chính): `(i, j) → (j, i)`.
  - Lật ngang (đảo mỗi hàng): `(i, j) → (i, n-1-j)`.
  - Lật dọc (đảo thứ tự hàng): `(i, j) → (n-1-i, j)`.
  - Xoay 90° theo chiều kim đồng hồ: `(i, j) → (j, n-1-i)` = chuyển vị rồi lật ngang.
- **Bốn biên co dần:** `top`, `bottom`, `left`, `right` đóng khung phần chưa xử lý; mỗi vòng xử lý viền ngoài rồi co cả bốn biên vào một bước.
- **Khoảng đóng `[a, b]` và `[c, d]` giao nhau** khi và chỉ khi `a ≤ d` và `c ≤ b`. Nếu đã sắp theo điểm đầu (`a ≤ c`), chỉ cần kiểm tra `c ≤ b`.
- **Sắp xếp** tốn O(n log n) và thường là bước đắt nhất của bài khoảng.

## Các mẫu tư duy thường gặp

1. **Phân rã phép biến đổi:** một phép biến đổi khó làm tại chỗ (xoay) có thể viết thành hợp của các phép dễ (chuyển vị + lật), mỗi phép chỉ là hoán đổi từng cặp ô. Ví dụ [[48]].
2. **Bốn biên co dần:** đọc hoặc ghi ma trận theo vòng xoắn ốc, chú ý vòng cuối chỉ còn một hàng hoặc một cột. Ví dụ [[54]], [[59]].
3. **Sắp xếp rồi quét:** với tập khoảng lộn xộn, sắp theo điểm đầu để mọi khoảng có thể gộp với khoảng hiện tại đều đứng liền nhau. Ví dụ [[56]].
4. **Quét ba pha trên dãy đã sắp:** trước / chồng lấn / sau. Khi dữ liệu đã có thứ tự, đừng sắp lại. Ví dụ [[57]].
5. **Đánh dấu tại chỗ:** dùng chính ma trận (hàng đầu, cột đầu) làm bộ nhớ phụ. Ví dụ [[73]] ở chương 1.

```mermaid
flowchart TD
    P["Bài toán"] --> Q1{"Dữ liệu là ma trận<br/>hay danh sách khoảng?"}
    Q1 -- "Ma trận" --> Q2{"Biến đổi toàn bộ<br/>(xoay, lật)?"}
    Q2 -- "Có" --> T["Viết công thức (i, j) → (i', j')<br/>phân rã thành chuyển vị / lật"]
    Q2 -- "Không" --> Q3{"Đi theo đường đặc biệt<br/>(xoắn ốc, chéo)?"}
    Q3 -- "Có" --> B["Bốn biên co dần<br/>hoặc mảng hướng đi"]
    Q3 -- "Không" --> MK["Mô phỏng / đánh dấu tại chỗ"]
    Q1 -- "Khoảng" --> Q4{"Danh sách đã sắp<br/>và không chồng lấn?"}
    Q4 -- "Có" --> TP["Quét ba pha: trước / chồng lấn / sau<br/>O(n)"]
    Q4 -- "Không" --> SS["Sắp theo điểm đầu,<br/>rồi quét gộp O(n log n)"]
```
