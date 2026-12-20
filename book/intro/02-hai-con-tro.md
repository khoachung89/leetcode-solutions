Hai con trỏ (two pointers) là kỹ thuật dùng **hai chỉ số cùng di chuyển trên một mảng** (hoặc trên hai mảng) theo một quy tắc, sao cho mỗi bước loại bỏ được một phần không gian tìm kiếm. Nhờ đó, những bài mà lời giải ngây thơ phải xét mọi cặp O(n²) thường chỉ còn một lượt O(n), và hầu như không tốn bộ nhớ phụ.

Sức mạnh của kỹ thuật này không nằm ở "có hai biến chỉ số", mà ở **lý lẽ loại trừ**: tại mỗi bước, ta chứng minh được rằng một trong hai đầu không thể nằm trong đáp án tốt hơn, nên bỏ nó đi mà không cần thử.

## Kiến thức nền

- **Mảng đã sắp xếp** là môi trường quen thuộc nhất: tổng của hai đầu quá nhỏ thì chỉ có thể tăng bằng cách dời đầu trái, quá lớn thì dời đầu phải. Nhiều bài phải **sắp xếp trước** (O(n log n)) để có tính chất này.
- **Bất biến (invariant):** mỗi con trỏ chia mảng thành các vùng có ý nghĩa rõ ràng ("mọi thứ bên trái `k` là phần đã giữ lại", "mọi thứ bên phải `high` là số 2"). Viết bất biến ra giấy là cách chắc nhất để code đúng.
- **Sửa tại chỗ (in-place):** con trỏ ghi không bao giờ vượt con trỏ đọc, nên không ghi đè lên dữ liệu chưa đọc.
- **Chống trùng lặp:** sau khi sắp xếp, các giá trị bằng nhau đứng cạnh nhau; bỏ qua trùng chỉ là "giá trị này bằng giá trị trước thì bỏ".

## Các mẫu tư duy thường gặp

1. **Hai đầu tiến vào giữa (ngược chiều):** `left = 0`, `right = n - 1`. Mỗi bước dời một đầu dựa trên một lý lẽ loại trừ. Dùng cho tìm cặp trên mảng sắp xếp, bài chứa nước, bài bẫy nước mưa, đảo ngược.
2. **Đọc và ghi (cùng chiều):** con trỏ đọc đi qua mọi phần tử, con trỏ ghi đánh dấu cuối phần "giữ lại". Dùng để lọc, nén, xóa trùng tại chỗ.
3. **Neo một phần tử + hai con trỏ:** cố định một (hoặc vài) phần tử bằng vòng lặp ngoài, phần còn lại là bài tìm cặp. Đây là cách giải họ bài k-Sum: 3Sum, 4Sum, 3Sum gần nhất.
4. **Phân hoạch bằng nhiều con trỏ:** chia mảng thành các vùng theo giá trị (bài lá cờ Hà Lan, bước phân hoạch của quicksort).
5. **Trộn từ cuối:** khi trộn hai mảng đã sắp xếp vào chỗ trống ở cuối một mảng, đi từ cuối để không ghi đè dữ liệu chưa đọc.
6. **Quét từ phải tìm "điểm gãy":** tìm vị trí cuối cùng mà một tính chất (ví dụ tăng dần) bị phá vỡ, rồi xử lý phần đuôi, như trong bài hoán vị kế tiếp.

```mermaid
flowchart TD
    P["Bài toán trên mảng/chuỗi"] --> Q1{"Tìm cặp/bộ có tổng,<br/>hiệu, diện tích tối ưu?"}
    Q1 -- "Có" --> Q2{"Mảng đã sắp xếp<br/>hoặc sắp xếp được?"}
    Q2 -- "Có, cần cặp" --> T1["Hai đầu tiến vào giữa"]
    Q2 -- "Có, cần bộ 3, 4" --> T3["Neo phần tử + hai con trỏ"]
    Q2 -- "Không được sắp xếp<br/>(cần giữ chỉ số)" --> H["Bảng băm (chương 1)"]
    Q1 -- "Không" --> Q3{"Lọc / xóa / nén<br/>tại chỗ?"}
    Q3 -- "Có" --> T2["Đọc và ghi cùng chiều"]
    Q3 -- "Không" --> Q4{"Chia mảng thành<br/>vài nhóm giá trị?"}
    Q4 -- "Có" --> T4["Phân hoạch nhiều con trỏ"]
    Q4 -- "Không" --> Q5{"Trộn hai dãy đã sắp xếp,<br/>chỗ trống ở cuối?"}
    Q5 -- "Có" --> T5["Trộn từ cuối"]
    Q5 -- "Không" --> O["Xem cửa sổ trượt,<br/>ngăn xếp đơn điệu, ..."]
```
