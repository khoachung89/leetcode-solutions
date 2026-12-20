Quay lui (backtracking) là cách **liệt kê có hệ thống** mọi lời giải bằng cách xây dựng chúng từng bước: chọn một phương án cho bước hiện tại, đi sâu xuống bước tiếp theo, và khi quay về thì **hoàn tác** lựa chọn đó để thử phương án khác. Nó chính là tìm kiếm theo chiều sâu (DFS) trên một **cây quyết định** mà ta không bao giờ dựng ra thật sự: cây chỉ tồn tại qua các lời gọi đệ quy.

## Kiến thức nền

- **Đệ quy và ngăn xếp lời gọi:** mỗi lời gọi là một nút của cây; độ sâu đệ quy bằng độ cao của cây.
- **Khuôn mẫu ba bước:** *chọn* (thêm vào `path`, đánh dấu đã dùng) → *khám phá* (gọi đệ quy) → *hoàn tác* (bỏ khỏi `path`, bỏ đánh dấu). Quên hoàn tác là lỗi số một.
- **Sao chép khi ghi kết quả:** `path` được dùng chung, nên khi lưu đáp án phải lưu một bản sao (`path[:]`, `[...path]`, `new List<int>(path)`).
- **Kích thước cây:** tập con 2ⁿ, hoán vị n!, tổ hợp C(n, k). Độ phức tạp thường được tính bằng *số đáp án × chi phí sao chép mỗi đáp án*.
- **Cắt tỉa (pruning):** loại bỏ sớm một nhánh khi biết chắc nó không dẫn tới đáp án. Cắt tỉa tốt có thể biến bài "không chạy nổi" thành chạy tức thì.

## Các mẫu tư duy thường gặp

1. **Mỗi vị trí chọn một trong vài phương án:** chữ cái cho từng chữ số ([[17]]), độ dài từng phần địa chỉ IP ([[93]]), cột cho quân hậu ở từng hàng ([[51]], [[52]]), chữ số cho từng ô Sudoku ([[37]]).
2. **Tổ hợp / tập con, tránh lặp thứ tự bằng chỉ số `start`:** chỉ chọn phần tử ở sau phần tử vừa chọn ([[77]], [[78]], [[39]]). Được dùng lại thì đệ quy từ `i`, không được dùng lại thì từ `i + 1`.
3. **Hoán vị với mảng `used`:** mỗi vị trí thử mọi phần tử chưa dùng ([[46]]).
4. **Input có phần tử trùng:** sắp xếp, rồi ở **cùng một tầng** chỉ thử mỗi giá trị một lần ([[40]], [[90]], [[47]]).
5. **Chỉ sinh tiền tố hợp lệ:** đặt luật sao cho mỗi bước đều giữ trạng thái hợp lệ, không cần lọc ở cuối ([[22]]).
6. **Tìm đường trên lưới:** DFS từ mỗi ô, đánh dấu ô trên đường đi và khôi phục khi quay lui ([[79]]).
7. **Ràng buộc chặt, chỉ cần một lời giải:** dùng bitmask để kiểm tra nhanh và chọn ô ít lựa chọn nhất trước ([[37]]).

```mermaid
flowchart TD
    P["Bài toán: liệt kê / đếm / tìm<br/>mọi cấu hình thỏa ràng buộc"] --> G{"Mỗi vị trí chọn từ<br/>một tập phương án cố định?"}
    G -- "Có" --> A4["Đệ quy theo vị trí:<br/>chữ số, hàng, ô, phần IP"]
    G -- "Không, chọn phần tử từ input" --> Q1{"Thứ tự các phần tử<br/>có quan trọng?"}
    Q1 -- "Có: hoán vị" --> A1["Mảng used,<br/>mỗi tầng thử mọi phần tử chưa dùng"]
    Q1 -- "Không: tổ hợp / tập con" --> Q2{"Một phần tử được<br/>dùng nhiều lần?"}
    Q2 -- "Có" --> A2["Vòng lặp từ start,<br/>đệ quy với i"]
    Q2 -- "Không" --> A3["Vòng lặp từ start,<br/>đệ quy với i + 1"]
    A1 --> Q3{"Input có giá trị trùng?"}
    A2 --> Q3
    A3 --> Q3
    Q3 -- "Có" --> D["Sắp xếp, bỏ qua giá trị trùng<br/>ở cùng một tầng"]
    Q3 -- "Không" --> Q4{"Có ràng buộc để<br/>loại nhánh sớm?"}
    D --> Q4
    A4 --> Q4
    Q4 -- "Có" --> PR["Cắt tỉa: tổng vượt đích,<br/>không đủ phần tử, ô bị tấn công, ..."]
    Q4 -- "Không" --> F["Quay lui thuần túy"]
```
