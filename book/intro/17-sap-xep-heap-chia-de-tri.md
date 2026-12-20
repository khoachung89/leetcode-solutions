Chương này gom ba công cụ hay đi cùng nhau. **Sắp xếp** đưa dữ liệu về một thứ tự để các bước sau đơn giản hơn. **Heap** (hàng đợi ưu tiên) luôn cho lấy ra phần tử nhỏ nhất hoặc lớn nhất trong O(log n) mà không cần sắp xếp toàn bộ. **Chia để trị** tách bài toán thành hai nửa, giải từng nửa rồi ghép kết quả, như cách merge sort hoạt động.

Điểm chung của cả ba là câu hỏi: *mình có thật sự cần sắp xếp hết không?* Nhiều bài chỉ cần phần tử thứ k, chỉ cần khoảng cách giữa các phần tử kề nhau, hoặc chỉ cần ghép hai kết quả đã có thứ tự. Khi đó có cách nhanh hơn O(n log n).

## Kiến thức nền

- **Sắp xếp so sánh tốn ít nhất O(n log n).** Muốn nhanh hơn phải dựa vào đặc điểm của dữ liệu: đếm, xô (bucket), cơ số (radix).
- **Phân hoạch (partition) của quicksort:** chia mảng quanh một chốt thành phần nhỏ hơn, bằng và lớn hơn. Quickselect chỉ đi tiếp vào một phía nên trung bình O(n).
- **Heap:** cây nhị phân gần đầy lưu trong mảng, cha luôn nhỏ hơn (hoặc lớn hơn) con. Thêm và lấy đỉnh đều O(log n). Python có `heapq`, C# có `PriorityQueue`, còn JavaScript phải tự viết.
- **Trộn hai dãy đã sắp xếp** bằng hai con trỏ trong O(n + m), là bước ghép của merge sort ([[88]], [[21]]).
- **Nguyên lý chuồng bồ câu:** đặt n phần tử vào n + 1 ô thì chắc chắn có ô trống, nên khoảng cách lớn nhất phải nằm giữa hai ô khác nhau ([[164]]).

## Các mẫu tư duy thường gặp

1. **Chọn phần tử thứ k bằng quickselect hoặc heap cỡ k:** không cần sắp xếp toàn bộ mảng ([[215]]).
2. **Chia xô để tránh sắp xếp:** chia miền giá trị thành các xô đều nhau, chỉ giữ nhỏ nhất và lớn nhất của mỗi xô ([[164]], [[220]]).
3. **Chia để trị rồi trộn:** giải hai nửa độc lập, phần khó nằm ở bước ghép hai kết quả ([[218]], [[148]], [[23]]).
4. **Heap để luôn biết phần tử lớn nhất đang "còn hiệu lực":** quét các sự kiện theo thứ tự, thêm và bỏ phần tử khỏi heap ([[218]]).
5. **Sắp xếp theo một phép so sánh tự định nghĩa:** khi thứ tự đúng không phải thứ tự số thông thường ([[179]], [[56]]).

```mermaid
flowchart TD
  A{"Cần thứ tự đến mức nào?"} -- "Toàn bộ dãy" --> B["Sắp xếp O(n log n)<br/>hoặc đếm/xô nếu miền giá trị nhỏ"]
  A -- "Chỉ phần tử thứ k" --> C{"Dữ liệu tĩnh hay đến dần?"}
  C -- "Tĩnh" --> C1["Quickselect, trung bình O(n)"]
  C -- "Đến dần" --> C2["Heap cỡ k"]
  A -- "Chỉ khoảng cách giữa các phần tử kề nhau" --> D["Chia xô theo<br/>nguyên lý chuồng bồ câu"]
  A -- "Ghép kết quả của hai nửa" --> E["Chia để trị,<br/>bước trộn hai con trỏ"]
```
