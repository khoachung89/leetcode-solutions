Cửa sổ trượt (sliding window) là kỹ thuật cho các bài hỏi về **đoạn con liên tiếp** của một mảng hoặc chuỗi: đoạn dài nhất, ngắn nhất, hay mọi đoạn thỏa một điều kiện. Thay vì xét lại từ đầu mọi cặp `(trái, phải)`, ta giữ một "cửa sổ" `[left, right]` và chỉ **trượt hai mép về một hướng**. Mỗi phần tử vào cửa sổ một lần và ra khỏi cửa sổ nhiều nhất một lần, nên tổng công việc là O(n) thay vì O(n²).

## Kiến thức nền

- **Đoạn con liên tiếp:** một chuỗi độ dài n có khoảng n²/2 đoạn con. Duyệt hết là O(n²) hoặc tệ hơn nếu kiểm tra mỗi đoạn mất thêm thời gian.
- **Tính đơn điệu của điều kiện:** cửa sổ trượt chỉ đúng khi điều kiện có dạng "nếu đoạn `[l, r]` hỏng thì mọi đoạn rộng hơn chứa nó cũng hỏng" (hoặc ngược lại "nếu đoạn đã đủ thì mở rộng vẫn đủ"). Nhờ vậy, mép trái không bao giờ phải lùi lại.
- **Trạng thái cửa sổ:** thứ cần cập nhật O(1) khi thêm hoặc bớt một phần tử, thường là bảng đếm tần suất (`dict`/`Map`/`Dictionary`, hoặc mảng 128 ô cho ký tự ASCII) và vài biến đếm tổng hợp.
- **Phân tích khấu hao (amortized):** vòng `while` thu mép trái nằm trong vòng `for` mở mép phải, nhưng tổng số lần chạy của nó vẫn không quá n, vì `left` chỉ tăng.

## Các mẫu tư duy thường gặp

1. **Cửa sổ dài nhất hợp lệ:** mở rộng mép phải; khi cửa sổ vi phạm điều kiện, thu mép trái tới khi hợp lệ lại; cập nhật đáp án sau mỗi bước. Ví dụ: chuỗi con dài nhất không lặp ký tự [[3]].
2. **Cửa sổ ngắn nhất đủ điều kiện:** mở rộng mép phải tới khi cửa sổ "đủ"; rồi thu mép trái **chừng nào vẫn còn đủ**, ghi nhận đáp án ở mỗi trạng thái đủ. Ví dụ: cửa sổ nhỏ nhất chứa mọi ký tự của chuỗi khác [[76]].
3. **Nhảy mép trái thay vì bước từng ô:** nếu biết chính xác vị trí gây lỗi (như lần xuất hiện trước của ký tự trùng), đặt `left` thẳng tới sau vị trí đó.
4. **Bộ đếm "còn thiếu":** thay vì so sánh cả bảng đếm (O(kích thước bảng chữ cái)), giữ một số nguyên `missing` cho biết còn thiếu bao nhiêu; cửa sổ hợp lệ khi `missing == 0`.
5. **Cửa sổ trên "token":** khi đơn vị không phải một ký tự mà là một khối độ dài cố định (một từ), hãy cắt chuỗi thành các "làn" theo độ lệch `offset` và chạy cửa sổ trượt trên từng làn [[30]].

```mermaid
flowchart TD
    P["Bài hỏi về đoạn con liên tiếp"] --> Q0{"Điều kiện có đơn điệu?<br/>(mở rộng thì chỉ tệ hơn,<br/>hoặc chỉ tốt hơn)"}
    Q0 -- "Không" --> O["Xem tổng tiền tố + bảng băm,<br/>hoặc quy hoạch động"]
    Q0 -- "Có" --> Q1{"Độ dài cửa sổ cố định?"}
    Q1 -- "Có" --> F["Cửa sổ cố định:<br/>thêm phần tử mới, bỏ phần tử cũ"]
    Q1 -- "Không" --> Q2{"Tìm dài nhất hay ngắn nhất?"}
    Q2 -- "Dài nhất hợp lệ" --> L["Mở phải; vi phạm thì thu trái<br/>(hoặc nhảy trái tới vị trí lỗi)"]
    Q2 -- "Ngắn nhất đủ" --> S["Mở phải tới khi đủ;<br/>thu trái chừng nào còn đủ"]
    L --> T{"Đơn vị là khối độ dài L?"}
    S --> T
    T -- "Có" --> K["Chạy L lần, mỗi offset một làn,<br/>mỗi khối là một token"]
    T -- "Không" --> C["Một lượt duy nhất trên chuỗi"]
```
