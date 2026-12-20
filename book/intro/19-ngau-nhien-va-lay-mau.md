Có một nhóm bài không hỏi "đáp án là gì" mà hỏi "hãy trả về một kết quả **ngẫu nhiên** với xác suất đúng như yêu cầu". Không có một đáp án duy nhất để so sánh, nên điều cần chứng minh là **phân phối**: mỗi kết quả hợp lệ phải có đúng xác suất mà đề bài đòi hỏi. Bộ kiểm thử của repo gọi hàm hàng chục nghìn lần rồi kiểm tra số lần xuất hiện của từng kết quả có đủ đều hay không.

Chương này gom các kỹ thuật lấy mẫu hay gặp: chọn đều từ một luồng dữ liệu chưa biết độ dài, xáo trộn mảng, loại bỏ để đổi nguồn ngẫu nhiên này sang nguồn khác, và chọn theo trọng số bằng mảng cộng dồn.

## Kiến thức nền

- **Phân phối đều:** mỗi kết quả trong n kết quả có xác suất 1/n. Muốn chứng minh một thuật toán đúng, hãy tính xác suất của một kết quả bất kỳ và kiểm tra nó bằng 1/n.
- **Lấy mẫu hồ chứa (reservoir sampling):** khi gặp phần tử thứ i, giữ nó với xác suất 1/i. Nhân các xác suất "không bị thay" lại sẽ thấy mọi phần tử đều được giữ với xác suất 1/n, dù không biết trước n ([[382|Linked List Random Node]], [[398|Random Pick Index]]).
- **Xáo trộn Fisher–Yates:** với i từ cuối về đầu, đổi `a[i]` với `a[j]` cho `j` ngẫu nhiên trong `[0, i]`. Có đúng n! cách chạy, mỗi cách cho một hoán vị khác nhau, nên mọi hoán vị đều đồng xác suất ([[384|Shuffle an Array]]).
- **Lấy mẫu loại bỏ (rejection sampling):** sinh một kết quả trong một miền lớn hơn mà dễ sinh đều, nếu rơi ra ngoài miền cần thì bỏ và sinh lại. Các kết quả được giữ vẫn đều nhau ([[470|Implement Rand10() Using Rand7()]]).
- **Đổi biến khi diện tích không đều:** chọn bán kính đều trong `[0, r]` sẽ làm điểm dồn về tâm, vì vòng ngoài có diện tích lớn hơn. Phải lấy bán kính là `r * sqrt(u)` ([[478|Generate Random Point in a Circle]]).
- **Chọn theo trọng số:** dựng mảng cộng dồn các trọng số, rút một số ngẫu nhiên trong tổng, rồi tìm nhị phân xem nó rơi vào ô nào ([[497|Random Point in Non-overlapping Rectangles]], [[528|Random Pick with Weight]]).

## Các mẫu tư duy thường gặp

1. **Không biết độ dài dữ liệu thì dùng hồ chứa:** chỉ một lượt duyệt, bộ nhớ O(1) ([[382|Linked List Random Node]], [[398|Random Pick Index]]).
2. **Hoán vị đều thì dùng Fisher–Yates:** lỗi hay gặp là chọn `j` trong cả `[0, n)` thay vì `[0, i]`, cho n^n cách chạy không chia hết cho n! nên không đều ([[384|Shuffle an Array]]).
3. **Đổi nguồn ngẫu nhiên bằng cách ghép rồi loại bỏ:** hai lần `rand7` cho 49 kết quả đều, giữ 40 kết quả đầu để chia ra 10 nhóm ([[470|Implement Rand10() Using Rand7()]]).
4. **Kiểm tra mật độ theo diện tích:** khi lấy điểm trong một hình, nghĩ xem mỗi vùng nhỏ có diện tích bao nhiêu, và xác suất phải tỉ lệ với diện tích đó ([[478|Generate Random Point in a Circle]]).
5. **Trọng số + cộng dồn + tìm nhị phân:** với các hình chữ nhật, trọng số là số điểm nguyên, không phải diện tích ([[497|Random Point in Non-overlapping Rectangles]]).

```mermaid
flowchart TD
  A{"Cần trả về một kết quả<br/>ngẫu nhiên"} --> B{"Có biết trước<br/>số phần tử?"}
  B -- "Không, dữ liệu là luồng" --> C["Lấy mẫu hồ chứa,<br/>giữ phần tử i với xác suất 1/i"]
  B -- "Có" --> D{"Các kết quả có<br/>cùng trọng số?"}
  D -- "Có" --> E["Chọn chỉ số đều,<br/>hoặc Fisher–Yates nếu cần hoán vị"]
  D -- "Không" --> F["Mảng cộng dồn trọng số<br/>+ tìm nhị phân"]
  A --> G{"Chỉ có một nguồn<br/>ngẫu nhiên khác?"}
  G -- "Ví dụ rand7" --> H["Ghép thành miền lớn,<br/>loại bỏ phần dư"]
  A --> I{"Lấy điểm trong<br/>một hình?"}
  I -- "Hình tròn" --> J["Bán kính r·sqrt(u),<br/>hoặc loại bỏ trong hình vuông"]
```
