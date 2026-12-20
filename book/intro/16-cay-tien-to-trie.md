Trie (cây tiền tố) là cây lưu một tập các chuỗi, trong đó mỗi cạnh mang một ký tự và mỗi đường đi từ gốc xuống một nút là một **tiền tố**. Các từ có chung phần đầu thì dùng chung một đoạn đường, nên câu hỏi "có từ nào bắt đầu bằng `abc` không?" được trả lời bằng cách đi đúng ba bước từ gốc, bất kể tập có bao nhiêu từ.

So với bảng băm, trie chậm hơn một chút khi chỉ cần tra một từ trọn vẹn, nhưng mạnh hơn hẳn khi câu hỏi xoay quanh **tiền tố**: tìm theo tiền tố, ký tự đại diện, hoặc tìm đồng thời nhiều từ trong một bảng chữ.

## Kiến thức nền

- **Cấu trúc nút:** mỗi nút giữ các con theo ký tự (mảng 26 phần tử cho chữ thường, hoặc bảng băm cho bảng chữ lớn) và một cờ "có từ kết thúc ở đây".
- **Chi phí:** thêm hoặc tìm một từ dài `L` mất O(L). Bộ nhớ tỉ lệ với tổng số ký tự của các từ, trừ phần tiền tố dùng chung.
- **Cờ kết thúc từ là bắt buộc:** nút ứng với `app` tồn tại khi đã thêm `apple`, nhưng `app` chưa chắc là một từ trong tập.
- **Duyệt sâu trên trie:** khi gặp ký tự đại diện, phải thử mọi nhánh con, tức là một phép DFS từ nút hiện tại.
- **Quay lui trên lưới:** cần nắm cách duyệt bốn hướng và đánh dấu ô đang dùng từ chương quay lui ([[79]]).

## Các mẫu tư duy thường gặp

1. **Trie cơ bản: thêm, tìm từ, tìm tiền tố.** Ba thao tác cùng một vòng lặp đi xuống theo từng ký tự, chỉ khác điều kiện ở cuối ([[208]]).
2. **Ký tự đại diện bằng DFS:** ký tự thường thì đi một nhánh, dấu `.` thì thử tất cả các nhánh ([[211]]).
3. **Trie dẫn đường cho quay lui:** gom mọi từ cần tìm vào một trie, rồi khi duyệt lưới chỉ đi tiếp nếu tiền tố hiện tại còn nằm trong trie. Một lần duyệt tìm được nhiều từ cùng lúc ([[212]]).
4. **Cắt tỉa trie khi đã dùng xong:** xóa từ đã tìm thấy và các nhánh rỗng để lần duyệt sau không đi vào nữa ([[212]]).
5. **Trie thay cho tập từ trong quy hoạch động:** khi kiểm tra "đoạn `s[i..j]` có phải một từ không" cho mọi `j`, đi dần trên trie thay vì cắt chuỗi rồi tra bảng băm ([[139]]).

```mermaid
flowchart TD
  A{"Câu hỏi về chuỗi<br/>trong một tập từ"} -- "Chỉ tra từ trọn vẹn" --> B["Bảng băm là đủ"]
  A -- "Có tiền tố hoặc ký tự đại diện" --> C["Trie"]
  C --> D{"Có ký tự đại diện?"}
  D -- "Có" --> E["DFS trên trie<br/>thử mọi nhánh"]
  D -- "Không" --> F["Đi thẳng theo từng ký tự"]
  A -- "Tìm nhiều từ trong lưới" --> G["Trie + quay lui,<br/>cắt nhánh đã xong"]
```
