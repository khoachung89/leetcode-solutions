# Chương 1. Mảng và bảng băm

Mảng là cấu trúc dữ liệu cơ bản nhất: các phần tử nằm liền nhau trong bộ nhớ, truy cập theo chỉ số mất O(1). Bảng băm (hash table) bổ sung khả năng còn lại mà mảng thiếu: **tra cứu theo giá trị** trong thời gian trung bình O(1).

## Kiến thức nền

- **Mảng:** đọc/ghi theo chỉ số O(1); chèn hoặc xóa ở giữa O(n); duyệt tuần tự O(n).
- **Bảng băm:** hàm băm biến khóa thành vị trí trong bảng. Thêm, xóa, tra cứu trung bình O(1), xấu nhất O(n) khi nhiều khóa đụng nhau.
- **Tập hợp (set)** là bảng băm chỉ có khóa, dùng để hỏi "đã gặp chưa?".
- Trong code: Python `dict`/`set`, JS/TS `Map`/`Set`, C# `Dictionary`/`HashSet`.

## Các mẫu tư duy thường gặp

1. **Ghi nhớ những gì đã thấy:** khi lời giải ngây thơ cần vòng lặp lồng nhau để "tìm lại" một phần tử trước đó, hãy lưu phần tử đó vào bảng băm.
2. **Đếm tần suất:** đếm số lần xuất hiện để so sánh hai tập (anagram), tìm phần tử trùng, phần tử xuất hiện nhiều nhất.
3. **Chuẩn hóa khóa:** biến các đối tượng "tương đương" về cùng một khóa (ví dụ sắp xếp chữ cái của một từ) để gom nhóm.
4. **Dùng chính mảng làm bảng băm:** khi giá trị nằm trong khoảng `1..n`, có thể đánh dấu ngay trên mảng để tiết kiệm bộ nhớ.

```mermaid
flowchart TD
    P["Bài toán trên mảng"] --> Q1{"Cần tìm lại phần tử<br/>đã gặp trước đó?"}
    Q1 -- "Có" --> H["Bảng băm: giá trị → chỉ số / số lần"]
    Q1 -- "Không" --> Q2{"Giá trị nằm trong 1..n?"}
    Q2 -- "Có" --> IN["Đánh dấu ngay trên mảng (O(1) bộ nhớ)"]
    Q2 -- "Không" --> Q3{"Các phần tử 'tương đương'<br/>cần gom nhóm?"}
    Q3 -- "Có" --> K["Chuẩn hóa thành khóa chung"]
    Q3 -- "Không" --> O["Xem các chương khác:<br/>hai con trỏ, sắp xếp, ..."]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 1 | [Two Sum](#p0001) | Dễ | One pass with a hash map from value to index |

---

## <a id="p0001"></a>1. Two Sum

**Độ khó:** Dễ · **Tag:** Array, Hash Table · [Đề bài trên LeetCode](https://leetcode.com/problems/two-sum/) · [Lời giải 4 ngôn ngữ](../../easy/0001-two-sum/)

### Bài toán hỏi gì

Cho một mảng số nguyên và một giá trị đích, tìm **chỉ số** của hai phần tử có tổng bằng giá trị đích. Đề đảm bảo có đúng một cặp như vậy.

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp `(i, j)`, hai vòng lặp lồng nhau, mất O(n²). Đúng nhưng chậm khi n lớn.
- **Đặt câu hỏi đúng:** khi đứng ở phần tử `x`, ta không cần "mọi cặp", ta chỉ cần biết: *giá trị `target - x` đã xuất hiện trước đó chưa, và ở đâu?*
- Câu hỏi "đã gặp giá trị này chưa?" là dấu hiệu kinh điển của **bảng băm**: tra cứu trung bình O(1).
- Vậy chỉ cần đi một lượt, vừa đi vừa ghi nhớ các giá trị đã gặp.

### Kiến thức cần có trước

- Mảng và chỉ số.
- Bảng băm (`dict` trong Python, `Map` trong JS/TS, `Dictionary` trong C#): thêm và tra cứu trung bình O(1).

### Ý tưởng và sơ đồ

Với `nums = [2, 7, 11, 15]`, `target = 9`:

```mermaid
flowchart LR
    S["Bắt đầu: seen = {}"] --> A["i = 0, x = 2<br/>cần 7: chưa có<br/>lưu 2 → 0"]
    A --> B["i = 1, x = 7<br/>cần 2: có ở chỉ số 0"]
    B --> R(["Trả về [0, 1]"])
```

Điểm mấu chốt: ta **tra cứu trước, lưu sau**. Nhờ vậy một phần tử không bao giờ ghép với chính nó, nhưng hai phần tử bằng nhau (ví dụ `[3, 3]`, đích 6) vẫn ghép được với nhau.

```mermaid
flowchart TD
    X["Lấy phần tử x tại chỉ số i"] --> Q{"target - x có trong seen?"}
    Q -- "Có, tại j" --> OK(["Trả về [j, i]"])
    Q -- "Không" --> SAVE["seen[x] = i"] --> NEXT["Sang phần tử tiếp theo"] --> X
```

### Các bước giải

1. Tạo bảng băm rỗng `seen` (giá trị → chỉ số).
2. Duyệt mảng; với phần tử `x` tại `i`, tra `target - x` trong `seen`.
3. Nếu có (tại `j`), trả về `[j, i]`.
4. Nếu không, lưu `seen[x] = i` rồi đi tiếp.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử được xét một lần.
- **Bộ nhớ:** O(n) cho bảng băm.

### Sau bài này bạn nên biết

- Mẫu **"phần bù" (complement)**: thay vì tìm cặp, hãy hỏi "phần còn thiếu là gì và nó đã xuất hiện chưa".
- Đánh đổi bộ nhớ lấy thời gian: thêm O(n) bộ nhớ để giảm từ O(n²) xuống O(n).
- Nếu mảng **đã sắp xếp**, có thể dùng hai con trỏ với O(1) bộ nhớ (xem chương Hai con trỏ).

### Bài nâng cao gợi ý

- [167. Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/): cùng bài nhưng mảng đã sắp xếp, giải bằng hai con trỏ.
- [15. 3Sum](https://leetcode.com/problems/3sum/): tìm bộ ba có tổng bằng 0; cố định một phần tử rồi đưa về bài toán hai số.
- [560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/): cùng mẫu "phần bù", nhưng áp dụng trên tổng tiền tố.
