Chuỗi là mảng ký tự, nhưng bài toán chuỗi có "khẩu vị" riêng: phân tích cú pháp (đọc số, kiểm tra định dạng), so khớp mẫu, đối xứng (palindrome), làm toán trên số viết dưới dạng chuỗi, và mô phỏng việc trình bày văn bản. Phần lớn không cần thuật toán cao siêu; cái khó nằm ở việc **mô hình hóa đúng** và **không bỏ sót trường hợp biên**.

## Kiến thức nền

- **Chuỗi bất biến:** trong Python, JavaScript/TypeScript và C#, chuỗi không sửa tại chỗ được. Cộng chuỗi trong vòng lặp có thể tốn O(n²); hãy gom vào `list` rồi `"".join(...)` (Python), mảng rồi `join("")` (JS/TS), hoặc `StringBuilder` (C#).
- **Ký tự và mã số:** `ord(c) - ord('0')` (Python), `c.charCodeAt(0) - 48` (JS/TS), `c - '0'` (C#) đổi chữ số thành giá trị.
- **Hai con trỏ trên chuỗi:** đọc từ hai đầu vào giữa, hoặc từ giữa ra hai đầu (palindrome).
- **Giới hạn số nguyên 32 bit:** `[-2^31, 2^31 - 1]`. Nhiều bài "đọc số" yêu cầu phát hiện tràn **trước khi** nó xảy ra.
- **So khớp chuỗi:** cách thử mọi vị trí tốn O(n·m); các thuật toán như KMP đạt O(n + m) nhờ không đọc lại văn bản.

## Các mẫu tư duy thường gặp

1. **Máy trạng thái / quét một lượt:** khi đầu vào theo một "ngữ pháp" nhỏ (khoảng trắng, dấu, chữ số, dấu chấm, số mũ), đọc trái sang phải một lần và giữ vài cờ trạng thái [[8]], [[65]].
2. **Mở rộng từ tâm:** mọi palindrome đối xứng quanh một tâm; thử từng tâm và mở rộng ra hai phía [[5]].
3. **Làm toán theo cột:** cộng, nhân số lớn dưới dạng chuỗi như làm trên giấy, giữ số nhớ [[43]], [[67]].
4. **Mã hóa độ dài loạt (run-length):** gom các ký tự giống nhau liên tiếp thành cặp (số lần, ký tự) [[38]].
5. **Mô phỏng có quy tắc:** khi đề mô tả chính xác cách bố trí (zigzag, căn lề), đừng vẽ cả lưới; chỉ tính mỗi ký tự rơi vào đâu [[6]], [[68]].
6. **Đọc từ cuối:** khi chỉ phần cuối quan trọng, duyệt ngược để khỏi xử lý phần đầu [[58]].
7. **Tiền tố trùng hậu tố (KMP):** khi so khớp thất bại, dùng thông tin đã khớp để nhảy, không lùi con trỏ văn bản [[28]].

```mermaid
flowchart TD
    P["Bài toán trên chuỗi"] --> Q1{"Kiểm tra / đọc theo<br/>một định dạng?"}
    Q1 -- "Có" --> SM["Quét một lượt với cờ trạng thái<br/>(máy trạng thái hữu hạn)"]
    Q1 -- "Không" --> Q2{"Tìm một mẫu trong văn bản?"}
    Q2 -- "Có" --> KMP["KMP / bảng LPS: O(n + m)"]
    Q2 -- "Không" --> Q3{"Liên quan đối xứng?"}
    Q3 -- "Có" --> PAL["Mở rộng từ tâm, hoặc DP,<br/>hoặc Manacher"]
    Q3 -- "Không" --> Q4{"Số quá lớn, cho dạng chuỗi?"}
    Q4 -- "Có" --> COL["Tính theo cột từ phải sang,<br/>giữ số nhớ"]
    Q4 -- "Không" --> Q5{"Đề mô tả cách bố trí<br/>hoặc biến đổi từng bước?"}
    Q5 -- "Có" --> SIM["Mô phỏng: tính vị trí của từng ký tự,<br/>gom bằng builder"]
    Q5 -- "Không" --> O["Xem chương Cửa sổ trượt,<br/>Hai con trỏ, Bảng băm"]
```
