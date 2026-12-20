# Chương 19. Ngẫu nhiên và lấy mẫu

Có một nhóm bài không hỏi "đáp án là gì" mà hỏi "hãy trả về một kết quả **ngẫu nhiên** với xác suất đúng như yêu cầu". Không có một đáp án duy nhất để so sánh, nên điều cần chứng minh là **phân phối**: mỗi kết quả hợp lệ phải có đúng xác suất mà đề bài đòi hỏi. Bộ kiểm thử của repo gọi hàm hàng chục nghìn lần rồi kiểm tra số lần xuất hiện của từng kết quả có đủ đều hay không.

Chương này gom các kỹ thuật lấy mẫu hay gặp: chọn đều từ một luồng dữ liệu chưa biết độ dài, xáo trộn mảng, loại bỏ để đổi nguồn ngẫu nhiên này sang nguồn khác, và chọn theo trọng số bằng mảng cộng dồn.

## Kiến thức nền

- **Phân phối đều:** mỗi kết quả trong n kết quả có xác suất 1/n. Muốn chứng minh một thuật toán đúng, hãy tính xác suất của một kết quả bất kỳ và kiểm tra nó bằng 1/n.
- **Lấy mẫu hồ chứa (reservoir sampling):** khi gặp phần tử thứ i, giữ nó với xác suất 1/i. Nhân các xác suất "không bị thay" lại sẽ thấy mọi phần tử đều được giữ với xác suất 1/n, dù không biết trước n ([382. Linked List Random Node](#p0382), [398. Random Pick Index](#p0398)).
- **Xáo trộn Fisher–Yates:** với i từ cuối về đầu, đổi `a[i]` với `a[j]` cho `j` ngẫu nhiên trong `[0, i]`. Có đúng n! cách chạy, mỗi cách cho một hoán vị khác nhau, nên mọi hoán vị đều đồng xác suất ([384. Shuffle an Array](#p0384)).
- **Lấy mẫu loại bỏ (rejection sampling):** sinh một kết quả trong một miền lớn hơn mà dễ sinh đều, nếu rơi ra ngoài miền cần thì bỏ và sinh lại. Các kết quả được giữ vẫn đều nhau ([470. Implement Rand10() Using Rand7()](#p0470)).
- **Đổi biến khi diện tích không đều:** chọn bán kính đều trong `[0, r]` sẽ làm điểm dồn về tâm, vì vòng ngoài có diện tích lớn hơn. Phải lấy bán kính là `r * sqrt(u)` ([478. Generate Random Point in a Circle](#p0478)).
- **Chọn theo trọng số:** dựng mảng cộng dồn các trọng số, rút một số ngẫu nhiên trong tổng, rồi tìm nhị phân xem nó rơi vào ô nào ([497. Random Point in Non-overlapping Rectangles](#p0497), [528. Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/)).

## Các mẫu tư duy thường gặp

1. **Không biết độ dài dữ liệu thì dùng hồ chứa:** chỉ một lượt duyệt, bộ nhớ O(1) ([382. Linked List Random Node](#p0382), [398. Random Pick Index](#p0398)).
2. **Hoán vị đều thì dùng Fisher–Yates:** lỗi hay gặp là chọn `j` trong cả `[0, n)` thay vì `[0, i]`, cho n^n cách chạy không chia hết cho n! nên không đều ([384. Shuffle an Array](#p0384)).
3. **Đổi nguồn ngẫu nhiên bằng cách ghép rồi loại bỏ:** hai lần `rand7` cho 49 kết quả đều, giữ 40 kết quả đầu để chia ra 10 nhóm ([470. Implement Rand10() Using Rand7()](#p0470)).
4. **Kiểm tra mật độ theo diện tích:** khi lấy điểm trong một hình, nghĩ xem mỗi vùng nhỏ có diện tích bao nhiêu, và xác suất phải tỉ lệ với diện tích đó ([478. Generate Random Point in a Circle](#p0478)).
5. **Trọng số + cộng dồn + tìm nhị phân:** với các hình chữ nhật, trọng số là số điểm nguyên, không phải diện tích ([497. Random Point in Non-overlapping Rectangles](#p0497)).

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

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 382 | [Linked List Random Node](#p0382) | Trung bình | Reservoir sampling (keep the k-th item with probability 1/k) |
| 384 | [Shuffle an Array](#p0384) | Trung bình | Fisher-Yates shuffle |
| 398 | [Random Pick Index](#p0398) | Trung bình | Value-to-indexes hash map (reservoir sampling as the O(1)-memory variant) |
| 470 | [Implement Rand10() Using Rand7()](#p0470) | Trung bình | Rejection sampling on a 7 x 7 grid, reusing the rejected remainder |
| 478 | [Generate Random Point in a Circle](#p0478) | Trung bình | Polar sampling with distance r * sqrt(u) (inverse transform) |
| 497 | [Random Point in Non-overlapping Rectangles](#p0497) | Trung bình | Prefix sums of point counts plus binary search on one random ticket |

---

## <a id="p0382"></a>382. Linked List Random Node

**Độ khó:** Trung bình · **Tag:** Linked List, Math, Reservoir Sampling, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/linked-list-random-node/) · [Lời giải 4 ngôn ngữ](../../medium/0382-linked-list-random-node/)

### Bài toán hỏi gì

Cho đầu một danh sách liên kết đơn. Xây một đối tượng có `getRandom()` trả về giá trị của một nút được chọn ngẫu nhiên, mọi nút có xác suất như nhau. Câu hỏi mở rộng: nếu danh sách rất dài, không biết trước độ dài, và không được dùng thêm bộ nhớ thì sao?

### Cách nghĩ

- **Cách dễ nhất:** chép các giá trị vào một mảng trong hàm khởi tạo; `getRandom` lấy một chỉ số ngẫu nhiên, O(1). Tốn O(n) bộ nhớ.
- **Cách thứ hai:** đếm độ dài `n`, chọn ngẫu nhiên `k`, đi tới nút thứ `k`. Không tốn bộ nhớ nhưng cần **biết `n`**, tức phải đi hết danh sách một lượt trước.
- **Câu hỏi then chốt:** có chọn đều được trong **một lượt**, khi đang đi mà chưa biết còn bao nhiêu nút phía sau? Hãy nghĩ như người xem một dòng dữ liệu chảy qua: sau khi đã thấy `k` phần tử, ta muốn "lựa chọn hiện tại" là mỗi phần tử trong `k` phần tử đó với xác suất `1/k`.
- **Quy nạp:** giả sử sau `k - 1` phần tử điều đó đúng. Phần tử thứ `k` đến: lấy nó với xác suất `1/k`, ngược lại giữ lựa chọn cũ. Mỗi phần tử cũ được giữ với xác suất `(1/(k-1)) * ((k-1)/k) = 1/k`. Bất biến được duy trì: đây là **lấy mẫu hồ chứa** (reservoir sampling) với hồ chứa cỡ 1.
- Đánh đổi: mỗi lần gọi phải đi hết danh sách, O(n) thời gian, để đổi lấy O(1) bộ nhớ và không cần biết độ dài.

### Kiến thức cần có trước

- Duyệt danh sách liên kết ([206. Reverse Linked List](06-danh-sach-lien-ket.md#p0206)).
- Xác suất cơ bản: biến cố độc lập, nhân xác suất.
- Quy nạp toán học để chứng minh một bất biến.

### Ý tưởng và sơ đồ

Xác suất cuối cùng để nút thứ `k` được chọn: nó phải được lấy ở lượt của mình, rồi **sống sót** qua mọi nút sau:

```mermaid
flowchart LR
    A["lượt k: lấy<br/>1/k"] --> B["lượt k+1: không bị thay<br/>k/(k+1)"]
    B --> C["lượt k+2: không bị thay<br/>(k+1)/(k+2)"]
    C --> D["..."]
    D --> E["lượt n: không bị thay<br/>(n-1)/n"]
    E --> F(["tích rút gọn = 1/n"])
```

Một lần chạy trên danh sách `1 -> 2 -> 3`:

```mermaid
flowchart TD
    A["nút 1, k = 1<br/>xác suất lấy 1/1: chosen = 1"] --> B["nút 2, k = 2<br/>xác suất lấy 1/2: giả sử không lấy"]
    B --> C["nút 3, k = 3<br/>xác suất lấy 1/3: giả sử lấy, chosen = 3"]
    C --> D(["trả 3"])
```

"Lấy với xác suất `1/k`" được viết là: sinh số nguyên ngẫu nhiên trong `0..k-1` và kiểm tra bằng `0`. Nút đầu tiên luôn được lấy (`1/1`), nên kết quả không bao giờ rỗng.

Bộ kiểm thử chấp nhận một lần gọi nếu kết quả là giá trị của một nút, và có các ca gọi hàng chục nghìn lần để kiểm tra mỗi nút ra xấp xỉ như nhau (giá trị lặp ở nhiều nút thì ra nhiều hơn tương ứng).

### Các bước giải

1. Khởi tạo: chỉ lưu `head`.
2. `getRandom()`: `chosen = 0`, `k = 0`; với mỗi nút: `k += 1`; nếu `random(0..k-1) == 0` thì `chosen = node.val`.
3. Trả `chosen`.

### Độ phức tạp

- **Thời gian:** O(1) khởi tạo, O(n) mỗi lần `getRandom`.
- **Bộ nhớ:** O(1) thêm.

### Sau bài này bạn nên biết

- **Lấy mẫu hồ chứa:** chọn đều một (hoặc `m`) phần tử từ một dòng dữ liệu độ dài không biết trước, trong một lượt, bộ nhớ O(m). Với hồ cỡ `m`: phần tử thứ `k > m` vào hồ với xác suất `m/k` và thay một ô ngẫu nhiên.
- Chứng minh thuật toán ngẫu nhiên bằng **bất biến + quy nạp**, hoặc bằng **tích rút gọn**.
- Biết cân nhắc: nhiều truy vấn trên dữ liệu cố định thì chép ra mảng (O(1) mỗi truy vấn); dữ liệu dạng dòng hoặc bộ nhớ hạn hẹp thì dùng hồ chứa.
- Lỗi lệch một: `k` đếm từ 1, xác suất là `1/k` chứ không phải `1/(k+1)`.

### Bài nâng cao gợi ý

- [398. Random Pick Index](#p0398): chọn đều một chỉ số mang giá trị cho trước; hồ chứa chỉ đếm các phần tử khớp.
- [384. Shuffle an Array](#p0384): hoán vị ngẫu nhiên đều, cùng kiểu lập luận "mỗi bước chọn đều trong phần còn lại".
- [528. Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/): chọn theo trọng số bằng tổng tiền tố và tìm kiếm nhị phân.
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380): chọn ngẫu nhiên đều trên một tập thay đổi liên tục.

### Bài liên quan (cùng tag)

- [398. Random Pick Index](#p0398) (Math, Randomized, Reservoir Sampling)
- [497. Random Point in Non-overlapping Rectangles](#p0497) (Math, Randomized, Reservoir Sampling)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Linked List, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Math, Randomized)
- [384. Shuffle an Array](#p0384) (Math, Randomized)

---

## <a id="p0384"></a>384. Shuffle an Array

**Độ khó:** Trung bình · **Tag:** Array, Math, Design, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/shuffle-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/0384-shuffle-an-array/)

### Bài toán hỏi gì

Thiết kế một lớp dựng từ một mảng số nguyên với hai thao tác: `shuffle()` trả về một cách sắp xếp ngẫu nhiên của mảng sao cho **mọi hoán vị có xác suất như nhau**, và `reset()` trả về mảng theo thứ tự ban đầu.

### Cách nghĩ

- **Ý tưởng tự nhiên:** rút ngẫu nhiên từng phần tử ra khỏi một "túi" và xếp lần lượt. Đúng và đều, nhưng xóa khỏi giữa mảng tốn O(n) mỗi lần, tổng O(n²).
- **Làm "túi" rẻ hơn:** giữ phần đầu mảng `a[0..i]` là túi các phần tử chưa xếp. Rút một phần tử ngẫu nhiên `a[j]` với `j` trong `0..i`, **đổi chỗ** nó với `a[i]`: ô `i` đã xếp xong, túi co lại còn `a[0..i-1]`. Mỗi lần rút O(1). Đây là **Fisher-Yates**.
- **Vì sao đều?** Các lựa chọn độc lập, có `n * (n-1) * ... * 1 = n!` dãy lựa chọn đồng khả năng, mỗi dãy cho một hoán vị khác nhau. Vậy mỗi hoán vị có xác suất đúng `1/n!`.
- **Hai lỗi kinh điển, đều cho kết quả lệch:**
  - với **mỗi** vị trí `i` (đủ `n` vị trí), đổi với một `j` chọn trong **toàn mảng** `0..n-1`: có `n^n` kết quả đồng khả năng, mà `n^n` không chia hết cho `n!` khi `n >= 3`, nên chắc chắn có hoán vị được ưu ái;
  - chọn `j` trong `0..i-1` (bỏ `i`): phần tử không bao giờ được "đứng yên", chỉ sinh ra các hoán vị vòng (thuật toán Sattolo).
- **`reset`:** giữ một bản sao của mảng gốc và không bao giờ sửa nó; mỗi lần `shuffle` làm trên một bản sao mới.

### Kiến thức cần có trước

- Hoán vị và số hoán vị `n!` ([46. Permutations](09-quay-lui.md#p0046)).
- Sinh số nguyên ngẫu nhiên đều trong một đoạn, chú ý biên có bao gồm hay không.
- Đổi chỗ hai phần tử trong mảng.

### Ý tưởng và sơ đồ

Một lần chạy trên `[1, 2, 3]` (phần đã xếp xong nằm bên phải dấu `|`):

```mermaid
flowchart TD
    A["a = [1, 2, 3]<br/>i = 2: chọn j trong 0..2, giả sử j = 0"] --> B["đổi a[2], a[0]<br/>a = [3, 2 | 1]"]
    B --> C["i = 1: chọn j trong 0..1, giả sử j = 1<br/>đứng yên: a = [3 | 2, 1]"]
    C --> D(["kết quả [3, 2, 1]"])
```

So sánh số kết quả đồng khả năng của cách đúng và cách sai với `n = 3`:

```mermaid
flowchart LR
    F["Fisher-Yates<br/>3 x 2 = 6 dãy lựa chọn"] --> G(["6 hoán vị, mỗi cái 1/6"])
    N["Chọn j trong toàn mảng<br/>3 x 3 x 3 = 27 dãy"] --> H(["27 không chia hết cho 6<br/>một số hoán vị ra 5/27, số khác 4/27"])
```

Bộ kiểm thử không thể đòi một thứ tự cố định. Một lần `shuffle` được chấp nhận nếu là **một hoán vị** của mảng gốc; các ca lấy mẫu gọi `shuffle` hàng chục nghìn lần và kiểm tra **mọi hoán vị xuất hiện xấp xỉ như nhau**. Ngưỡng đủ rộng để lời giải đúng không bao giờ trượt, nhưng đủ chặt để bắt cả hai lỗi ở trên.

### Các bước giải

1. Khởi tạo: lưu bản sao `original`.
2. `reset()`: trả một bản sao của `original`.
3. `shuffle()`: `a = bản sao original`; với `i` từ `n - 1` xuống `1`: chọn `j` ngẫu nhiên đều trong `0..i`, đổi `a[i]` và `a[j]`; trả `a`.

### Độ phức tạp

- **Thời gian:** O(n) cho mỗi `shuffle` và `reset`.
- **Bộ nhớ:** O(n) cho bản gốc và bản sao trả về.

### Sau bài này bạn nên biết

- **Fisher-Yates** là cách chuẩn để xáo trộn đều trong O(n); thuộc lòng biên `0..i` **có bao gồm `i`**.
- Kiểm tra một thuật toán ngẫu nhiên có đều không bằng cách **đếm số kết quả đồng khả năng** và so với số kết quả mong muốn.
- Xáo trộn bằng cách sắp xếp theo khóa ngẫu nhiên cũng đều nhưng tốn O(n log n); sắp xếp với hàm so sánh ngẫu nhiên thì **sai**.
- Tách dữ liệu gốc khỏi dữ liệu làm việc để `reset` luôn đúng.

### Bài nâng cao gợi ý

- [382. Linked List Random Node](#p0382): chọn đều một phần tử trong một lượt, lập luận xác suất tương tự.
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380): chọn ngẫu nhiên đều trên tập thay đổi.
- [470. Implement Rand10() Using Rand7()](#p0470): tạo phân phối đều mới từ một nguồn ngẫu nhiên khác, bằng phương pháp loại bỏ.
- [46. Permutations](09-quay-lui.md#p0046): liệt kê mọi hoán vị, để thấy `n!` kết quả mà Fisher-Yates phải phủ đều.

### Bài liên quan (cùng tag)

- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Array, Design, Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Array, Design, Math, Randomized)
- [497. Random Point in Non-overlapping Rectangles](#p0497) (Array, Math, Randomized)
- [48. Rotate Image](12-ma-tran-khoang-mo-phong.md#p0048) (Array, Math)
- [66. Plus One](01-mang-va-bang-bam.md#p0066) (Array, Math)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Array, Math)

---

## <a id="p0398"></a>398. Random Pick Index

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, Reservoir Sampling, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/random-pick-index/) · [Lời giải 4 ngôn ngữ](../../medium/0398-random-pick-index/)

### Bài toán hỏi gì

Cho một mảng số nguyên có thể có phần tử trùng. Xây một đối tượng có `pick(target)` trả về một chỉ số `i` với `nums[i] == target`, chọn ngẫu nhiên đều trong mọi chỉ số như vậy. Giá trị `target` luôn có trong mảng.

### Cách nghĩ

- **Ngây thơ:** mỗi lần `pick`, quét mảng gom các chỉ số khớp vào một danh sách tạm rồi chọn ngẫu nhiên. Đúng, nhưng tốn O(n) thời gian **và** O(n) bộ nhớ tạm cho mỗi lần gọi.
- **Câu hỏi then chốt 1: dữ liệu có đổi không?** Không. Mảng cố định, chỉ có truy vấn lặp lại. Vậy những gì lần nào cũng tính lại thì nên **tính một lần trong hàm khởi tạo**: bảng băm `giá trị -> danh sách chỉ số`. Sau đó mỗi `pick` chỉ là một lần chọn ngẫu nhiên trong danh sách, O(1). Mỗi chỉ số khớp chiếm đúng một ô nên xác suất bằng nhau. Đây là lời giải của chúng ta.
- **Câu hỏi then chốt 2: nếu bộ nhớ là ràng buộc?** Mảng rất lớn, hoặc dữ liệu là một dòng chảy không lưu được. Khi đó dùng **lấy mẫu hồ chứa** như [382. Linked List Random Node](#p0382): quét mảng, đếm số phần tử khớp đã gặp; ở phần tử khớp thứ `k`, lấy chỉ số của nó với xác suất `1/k`. Kết quả đều, bộ nhớ O(1), nhưng mỗi lần gọi O(n).
- Bài này dạy cách **chọn giữa tiền xử lý và xử lý tại chỗ** dựa trên số truy vấn và giới hạn bộ nhớ; đó mới là điều người phỏng vấn muốn nghe.

### Kiến thức cần có trước

- Bảng băm ánh xạ giá trị tới danh sách ([1. Two Sum](01-mang-va-bang-bam.md#p0001), [49. Group Anagrams](01-mang-va-bang-bam.md#p0049)).
- Lấy mẫu hồ chứa cỡ 1 ([382. Linked List Random Node](#p0382)).
- Sinh chỉ số ngẫu nhiên đều.

### Ý tưởng và sơ đồ

Tiền xử lý `nums = [1, 2, 3, 3, 3]` rồi trả lời `pick(3)`:

```mermaid
flowchart LR
    A["nums = [1, 2, 3, 3, 3]"] --> B["where:<br/>1 → [0]<br/>2 → [1]<br/>3 → [2, 3, 4]"]
    B --> C["pick(3): danh sách [2, 3, 4]<br/>chọn ô ngẫu nhiên"]
    C --> D(["2, 3 hoặc 4<br/>mỗi chỉ số 1/3"])
```

Chọn cách nào:

```mermaid
flowchart TD
    Q{"Nhiều lần pick<br/>trên cùng một mảng?"} -- "Có, đủ bộ nhớ" --> H["bảng băm giá trị → chỉ số<br/>O(n) dựng, O(1) mỗi pick"]
    Q -- "Bộ nhớ hạn hẹp<br/>hoặc dữ liệu dạng dòng" --> R["lấy mẫu hồ chứa<br/>O(1) bộ nhớ, O(n) mỗi pick"]
```

Bộ kiểm thử chấp nhận một lần `pick` nếu kết quả là một trong các chỉ số đúng, và có các ca gọi `pick` hàng chục nghìn lần để kiểm tra mỗi chỉ số khớp xuất hiện xấp xỉ như nhau, với ngưỡng rộng để lời giải đúng không bao giờ trượt.

### Các bước giải

1. Khởi tạo: với mỗi `i`, thêm `i` vào `where[nums[i]]`.
2. `pick(target)`: `idxs = where[target]`; trả `idxs[chỉ số ngẫu nhiên trong 0..len-1]`.

### Độ phức tạp

- **Thời gian:** O(n) để dựng, O(1) mỗi lần `pick`.
- **Bộ nhớ:** O(n) cho bảng băm (biến thể hồ chứa: O(1) bộ nhớ nhưng O(n) mỗi lần `pick`).

### Sau bài này bạn nên biết

- Dữ liệu cố định + nhiều truy vấn: **tiền xử lý** một lần để mỗi truy vấn rẻ.
- Dữ liệu không lưu được hoặc chỉ đọc một lượt: **lấy mẫu hồ chứa**, chỉ đếm những phần tử thỏa điều kiện.
- "Mỗi ứng viên chiếm đúng một ô rồi chọn ô đều" là cách đơn giản nhất để có phân phối đều (hoặc tỉ lệ với tần suất).
- Nêu được ưu nhược của cả hai cách thường quan trọng hơn chọn đúng một cách.

### Bài nâng cao gợi ý

- [382. Linked List Random Node](#p0382): lấy mẫu hồ chứa trên danh sách liên kết.
- [528. Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/): chọn theo trọng số bằng tổng tiền tố và tìm kiếm nhị phân.
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380): chọn ngẫu nhiên khi tập phần tử thay đổi.
- [710. Random Pick with Blacklist](https://leetcode.com/problems/random-pick-with-blacklist/): chọn đều trong một khoảng trừ các giá trị cấm, lại là bài tiền xử lý bằng bảng băm.

### Bài liên quan (cùng tag)

- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Hash Table, Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Hash Table, Math, Randomized)
- [382. Linked List Random Node](#p0382) (Math, Randomized, Reservoir Sampling)
- [497. Random Point in Non-overlapping Rectangles](#p0497) (Math, Randomized, Reservoir Sampling)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, Math)
- [13. Roman to Integer](01-mang-va-bang-bam.md#p0013) (Hash Table, Math)

---

## <a id="p0470"></a>470. Implement Rand10() Using Rand7()

**Độ khó:** Trung bình · **Tag:** Math, Rejection Sampling, Randomized, Probability and Statistics · [Đề bài trên LeetCode](https://leetcode.com/problems/implement-rand10-using-rand7/) · [Lời giải 4 ngôn ngữ](../../medium/0470-implement-rand10-using-rand7/)

### Bài toán hỏi gì

Chỉ có sẵn hàm `rand7()` trả về số nguyên ngẫu nhiên đều trong 1..7. Hãy viết `rand10()` trả về số nguyên ngẫu nhiên **đều** trong 1..10, chỉ được dùng `rand7()`. Câu hỏi mở rộng: giảm số lần gọi `rand7()` trung bình.

### Cách nghĩ

- **Các ý tưởng sai thường gặp:** `rand7() + rand7()` cho tổng 2..14 nhưng không đều (tổng 8 có nhiều cách ra hơn tổng 2). `rand7() % 10` không bao giờ ra 8, 9, 10. Cộng, nhân, lấy dư trên vài lần tung nói chung làm lệch phân phối.
- **Câu hỏi then chốt:** từ `rand7()` có tạo được một khoảng **lớn hơn 10 mà vẫn đều** không? Có: hai lần tung độc lập là một ô trong **bảng 7 x 7**, và chỉ số ô `(r1 - 1) * 7 + r2` đều trên 1..49. Giống như đọc hai chữ số của một số hệ cơ số 7.
- 49 không chia hết cho 10. Ta giữ 1..40 (chia đều thành 10 nhóm, mỗi nhóm 4 giá trị) và **loại bỏ** 41..49 rồi tung lại. Đây là **lấy mẫu loại bỏ** (rejection sampling): với điều kiện đã được chấp nhận, mỗi giá trị trong 1..40 vẫn có xác suất như nhau, nên kết quả đều.
- Chi phí: xác suất chấp nhận 40/49, số lần thử trung bình 49/40, mỗi lần 2 lần gọi, tổng kỳ vọng 2,45 lần gọi.
- **Tận dụng phần bị loại (mở rộng):** khi rơi vào 41..49, giá trị `a - 40` đều trên 1..9, đó là "tiền ngẫu nhiên" còn dùng được. Ghép với một lần tung nữa ta được 1..63 đều; giữ 1..60. Nếu lại bị loại, `a - 60` đều trên 1..3, ghép thêm một lần tung được 1..21; giữ 1..20. Kỳ vọng giảm còn khoảng 2,19 lần gọi.

### Kiến thức cần có trước

- Xác suất cơ bản: biến cố độc lập, phân phối đều, xác suất có điều kiện.
- Biểu diễn số theo cơ số (ghép hai chữ số cơ số 7 thành một số).
- Kỳ vọng của phân phối hình học: nếu mỗi lần thử thành công với xác suất `p`, số lần thử trung bình là `1/p`.

### Ý tưởng và sơ đồ

Bảng 7 x 7 và cách ánh xạ: giá trị `a` trong 1..40 cho kết quả `1 + (a - 1) % 10`, mỗi kết quả ứng với đúng 4 ô.

```mermaid
flowchart LR
    R1["r1 = rand7()"] --> A["a = (r1 - 1) * 7 + r2<br/>đều trên 1..49"]
    R2["r2 = rand7()"] --> A
    A --> Q{"a <= 40?"}
    Q -- "có (40/49)" --> OK(["trả 1 + (a - 1) % 10"])
    Q -- "không: a - 40 đều trên 1..9" --> B["a = (a - 41) * 7 + rand7()<br/>đều trên 1..63"]
    B --> Q2{"a <= 60?"}
    Q2 -- "có" --> OK2(["trả 1 + (a - 1) % 10"])
    Q2 -- "không: a - 60 đều trên 1..3" --> C["a = (a - 61) * 7 + rand7()<br/>đều trên 1..21"]
    C --> Q3{"a <= 20?"}
    Q3 -- "có" --> OK3(["trả 1 + (a - 1) % 10"])
    Q3 -- "không" --> R1
```

Vì sao loại bỏ không làm lệch: mọi lần thử độc lập và giống nhau, nên kết quả cuối cùng có phân phối của **một lần thử, với điều kiện được chấp nhận**, tức đều trên các giá trị được giữ.

Bộ kiểm thử của repo gọi `rand10()` tới 200000 lần và kiểm tra mỗi số 1..10 xuất hiện xấp xỉ như nhau, đồng thời bắt lỗi nếu `rand10()` không thật sự dùng `rand7()` (ít lần gọi `rand7()` hơn số lần gọi `rand10()`).

### Các bước giải

1. Lặp vô hạn:
2. `a = (rand7() - 1) * 7 + rand7()`; nếu `a <= 40` trả `1 + (a - 1) % 10`.
3. `a = (a - 41) * 7 + rand7()`; nếu `a <= 60` trả `1 + (a - 1) % 10`.
4. `a = (a - 61) * 7 + rand7()`; nếu `a <= 20` trả `1 + (a - 1) % 10`.
5. Còn lại (chỉ giá trị 21) thì quay về bước 2.

### Độ phức tạp

- **Thời gian:** O(1) kỳ vọng, khoảng 2,19 lần gọi `rand7()` mỗi kết quả; vòng lặp dừng với xác suất 1.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- **Lấy mẫu loại bỏ:** muốn phân phối đều trên tập nhỏ, hãy sinh đều trên một tập lớn hơn rồi bỏ phần thừa; chi phí là `1/p` lần thử.
- **Ghép nguồn ngẫu nhiên theo cơ số** để mở rộng khoảng mà vẫn giữ tính đều; cộng hoặc nhân trực tiếp thì không.
- Phần bị loại vẫn mang thông tin ngẫu nhiên; tận dụng nó giúp giảm số lần gọi.
- Kiểm tra một hàm ngẫu nhiên bằng thống kê: đếm tần suất trên nhiều lần chạy và cho phép sai lệch vài độ lệch chuẩn.

### Bài nâng cao gợi ý

- [478. Generate Random Point in a Circle](#p0478): lấy mẫu loại bỏ trong hình học (điểm trong hình vuông, bỏ nếu ngoài hình tròn).
- [528. Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/): chọn theo trọng số bằng tổng tiền tố và tìm kiếm nhị phân.
- [384. Shuffle an Array](#p0384): sinh hoán vị đều, cũng phải lập luận cẩn thận để không lệch phân phối.

### Bài liên quan (cùng tag)

- [478. Generate Random Point in a Circle](#p0478) (Math, Randomized, Rejection Sampling)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Math, Randomized)
- [382. Linked List Random Node](#p0382) (Math, Randomized)
- [384. Shuffle an Array](#p0384) (Math, Randomized)
- [398. Random Pick Index](#p0398) (Math, Randomized)

---

## <a id="p0478"></a>478. Generate Random Point in a Circle

**Độ khó:** Trung bình · **Tag:** Math, Geometry, Rejection Sampling, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/generate-random-point-in-a-circle/) · [Lời giải 4 ngôn ngữ](../../medium/0478-generate-random-point-in-a-circle/)

### Bài toán hỏi gì

Cho một hình tròn (bán kính và tọa độ tâm). Xây một đối tượng có `randPoint()` trả về một điểm ngẫu nhiên **phân bố đều** bên trong hình tròn: hai vùng có diện tích bằng nhau thì có xác suất như nhau. Điểm nằm trên đường tròn cũng được tính là bên trong.

### Cách nghĩ

- **Cách 1, lấy mẫu loại bỏ:** chọn điểm đều trong hình vuông bao quanh, nếu rơi ra ngoài hình tròn thì chọn lại. Đúng, vì điểm đều trong hình vuông, với điều kiện nằm trong hình tròn, là điểm đều trong hình tròn. Xác suất chấp nhận π/4 ≈ 0,785, trung bình khoảng 1,27 lần thử.
- **Cách 2, tọa độ cực, không cần vòng lặp:** chọn góc đều trong `[0, 2π)` và khoảng cách `d` tới tâm. Bẫy nằm ở `d`: nếu chọn `d` đều trong `[0, r]`, các điểm sẽ **dồn về tâm**.
- **Câu hỏi then chốt:** vì sao dồn về tâm? Vì một vành mỏng ở khoảng cách `d` có chu vi `2πd`, tỉ lệ với `d`: vành ngoài rộng hơn vành trong nhưng lại được chia số điểm như nhau. Tỉ lệ diện tích nằm trong bán kính `d` là `(d / r)²`, nên ta cần `P(khoảng cách <= d) = (d / r)²`.
- **Lấy mẫu biến đổi ngược** (inverse transform): muốn `P(D <= d) = F(d)`, lấy `u` đều trong `[0, 1)` rồi đặt `D = F⁻¹(u)`. Ở đây `F(d) = (d / r)²` nên `D = r * sqrt(u)`. Căn bậc hai đẩy điểm ra xa tâm đúng mức cần thiết.

### Kiến thức cần có trước

- Tọa độ cực: `x = d cos θ`, `y = d sin θ`.
- Hàm phân phối tích lũy và ý tưởng biến đổi ngược.
- Lấy mẫu loại bỏ ([470. Implement Rand10() Using Rand7()](#p0470) là ví dụ rời rạc).

### Ý tưởng và sơ đồ

So sánh hai cách chọn khoảng cách với hình tròn chia thành 4 vành **cùng diện tích** (bán kính `r/2`, `r·√0,5`, `r·√0,75`, `r`):

```mermaid
flowchart TD
    U["u đều trong [0, 1)"] --> W{"chọn khoảng cách"}
    W -- "d = r * u (sai)" --> B["vành trong cùng (bán kính r/2)<br/>nhận 50% số điểm"]
    W -- "d = r * sqrt(u) (đúng)" --> G["vành trong cùng<br/>nhận 25% số điểm, đúng bằng tỉ lệ diện tích"]
```

Các bước sinh một điểm:

```mermaid
flowchart LR
    A["u1, u2 đều trong [0, 1)"] --> B["d = r * sqrt(u1)<br/>θ = 2π * u2"]
    B --> C(["điểm (x + d cos θ, y + d sin θ)"])
```

Bộ kiểm thử của repo kiểm tra mỗi điểm nằm trong hình tròn, và sau hàng chục nghìn lần gọi thì đếm số điểm trong 16 ô cùng diện tích (4 vành cùng diện tích nhân 4 góc phần tư). Cách chọn `d = r * u` làm vành trong cùng nhận gấp đôi số điểm nên bị phát hiện ngay.

### Các bước giải

1. Khởi tạo: lưu bán kính và tâm.
2. `randPoint()`: `d = radius * sqrt(random())`, `θ = random() * 2π`.
3. Trả `[x_center + d cos θ, y_center + d sin θ]`.

### Độ phức tạp

- **Thời gian:** O(1) mỗi lần gọi (cách loại bỏ là O(1) kỳ vọng).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- "Đều" trong hình học nghĩa là **đều theo diện tích**, không phải đều theo từng tọa độ cực.
- **Biến đổi ngược:** muốn phân phối có hàm tích lũy `F`, lấy `F⁻¹(u)` với `u` đều. Với hình tròn, `F(d) = (d/r)²` cho ra `r * sqrt(u)`.
- Lấy mẫu loại bỏ là phương án dự phòng đơn giản, đúng cho mọi hình nằm gọn trong một hình dễ lấy mẫu; giá phải trả là số lần thử.
- Kiểm thử hàm ngẫu nhiên liên tục: chia miền thành các ô cùng xác suất rồi đếm, thay vì so từng giá trị.

### Bài nâng cao gợi ý

- [497. Random Point in Non-overlapping Rectangles](#p0497): điểm đều trên nhiều hình chữ nhật, chọn hình theo trọng số.
- [519. Random Flip Matrix](https://leetcode.com/problems/random-flip-matrix/): chọn ô ngẫu nhiên không lặp lại trong ma trận lớn, tiết kiệm bộ nhớ.
- [470. Implement Rand10() Using Rand7()](#p0470): lấy mẫu loại bỏ trong bản rời rạc.

### Bài liên quan (cùng tag)

- [470. Implement Rand10() Using Rand7()](#p0470) (Math, Randomized, Rejection Sampling)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Geometry, Math)
- [223. Rectangle Area](05-toan-va-bit.md#p0223) (Geometry, Math)
- [335. Self Crossing](05-toan-va-bit.md#p0335) (Geometry, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Math, Randomized)

---

## <a id="p0497"></a>497. Random Point in Non-overlapping Rectangles

**Độ khó:** Trung bình · **Tag:** Array, Math, Binary Search, Reservoir Sampling, Prefix Sum, Ordered Set, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/) · [Lời giải 4 ngôn ngữ](../../medium/0497-random-point-in-non-overlapping-rectangles/)

### Bài toán hỏi gì

Cho vài hình chữ nhật song song trục tọa độ, không chồng lên nhau, mỗi hình cho bằng góc dưới trái và góc trên phải (tọa độ nguyên). Xây một đối tượng có `pick()` trả về một **điểm nguyên** nằm trong một trong các hình (kể cả trên cạnh), sao cho mọi điểm nguyên như vậy có xác suất như nhau.

### Cách nghĩ

- **Cách sai phổ biến 1:** chọn đều một hình, rồi chọn đều một điểm trong hình đó. Hình nhỏ khi ấy được chọn nhiều như hình lớn, nên mỗi điểm của hình nhỏ có xác suất cao hơn.
- **Cách sai phổ biến 2:** chọn hình theo **diện tích** `(x - a) * (y - b)`. Nhưng ta đếm **điểm nguyên**, không đo diện tích: hình rộng `w` đơn vị có `w + 1` cột điểm. Một hình suy biến thành đoạn thẳng hay một điểm có diện tích 0 nhưng vẫn chứa điểm. Trọng số đúng là `(x - a + 1) * (y - b + 1)`.
- **Câu hỏi then chốt:** làm sao chọn đều trên hợp của nhiều tập rời nhau với kích thước khác nhau? Hãy **đánh số liên tục** mọi điểm: hình 0 giữ vé số `0..c0-1`, hình 1 giữ `c1` vé tiếp theo, v.v. Rút đều một vé `k` trong `0..tổng-1` là chọn đều một điểm.
- Tìm hình chứa vé `k`: **tổng tiền tố** của số điểm cho ranh giới, và **tìm kiếm nhị phân** tìm vị trí đầu tiên có tổng tiền tố lớn hơn `k`. Sau đó đổi thứ hạng của vé bên trong hình thành tọa độ như đổi chỉ số phẳng của mảng 2 chiều: cột = `offset % w`, hàng = `offset // w`.
- Chỉ cần **một** số ngẫu nhiên cho mỗi lần chọn, và mỗi điểm ứng với đúng một vé, nên tính đều là hiển nhiên.

### Kiến thức cần có trước

- Tổng tiền tố ([303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303)).
- Tìm kiếm nhị phân "vị trí đầu tiên thỏa điều kiện" ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)).
- Đổi chỉ số phẳng sang hàng, cột của lưới (`i // w`, `i % w`).
- Chọn theo trọng số ([528. Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/)).

### Ý tưởng và sơ đồ

Với hai hình `[-2, -2, 1, 1]` (4 x 4 = 16 điểm) và `[2, 2, 4, 6]` (3 x 5 = 15 điểm), tổng tiền tố là `[16, 31]`:

```mermaid
flowchart LR
    T["rút vé k đều trong 0..30"] --> Q{"tìm i đầu tiên<br/>prefix[i] > k"}
    Q -- "k = 5 → i = 0" --> A["offset = 5, w = 4<br/>điểm (-2 + 1, -2 + 1) = (-1, -1)"]
    Q -- "k = 20 → i = 1" --> B["offset = 20 - 16 = 4, w = 3<br/>điểm (2 + 1, 2 + 1) = (3, 3)"]
```

Dải vé được chia cho các hình theo số điểm nguyên của chúng:

```mermaid
flowchart LR
    V0["vé 0..15<br/>hình 0 (16 điểm)"] --> V1["vé 16..30<br/>hình 1 (15 điểm)"]
    V1 --> E(["tổng 31 vé, mỗi điểm đúng một vé"])
```

Bộ kiểm thử của repo kiểm tra mỗi điểm là điểm nguyên nằm trong một hình, và sau hàng chục nghìn lần gọi thì so tần suất từng điểm (với ít điểm) hoặc từng phần tư của mỗi hình (với hình lớn) với tỉ lệ số điểm nguyên. Cách chọn theo diện tích hoặc bỏ sót cạnh xa đều bị bắt.

### Các bước giải

1. Khởi tạo: `prefix[i]` = tổng số điểm nguyên của các hình `0..i`.
2. `pick()`: rút `k` đều trong `0..prefix[-1] - 1`.
3. Tìm kiếm nhị phân `i` nhỏ nhất với `prefix[i] > k`; `offset = k - prefix[i-1]` (bằng `k` khi `i = 0`).
4. Với `w = x_i - a_i + 1`, trả `[a_i + offset % w, b_i + offset // w]`.

### Độ phức tạp

- **Thời gian:** O(n) khởi tạo, O(log n) mỗi lần `pick`, với `n` hình.
- **Bộ nhớ:** O(n) cho mảng tổng tiền tố.

### Sau bài này bạn nên biết

- **Chọn đều trên hợp các tập rời nhau:** đánh số liên tục, rút một vé, dùng tổng tiền tố + tìm kiếm nhị phân để biết vé thuộc tập nào.
- Phân biệt **số điểm nguyên** `(w + 1) * (h + 1)` với **diện tích** `w * h`; lỗi lệch một này làm sai phân phối và hỏng hẳn với hình suy biến.
- Đổi chỉ số phẳng sang tọa độ 2 chiều bằng chia lấy dư.
- Tổng số điểm có thể lớn (tới hàng trăm triệu): dùng kiểu số đủ rộng khi cộng dồn.

### Bài nâng cao gợi ý

- [528. Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/): chính khuôn tổng tiền tố + tìm kiếm nhị phân, ở dạng tổng quát nhất.
- [478. Generate Random Point in a Circle](#p0478): điểm đều trong miền liên tục, cần biến đổi ngược hoặc loại bỏ.
- [710. Random Pick with Blacklist](https://leetcode.com/problems/random-pick-with-blacklist/): chọn đều trên một khoảng trừ đi danh sách đen, ánh xạ lại các số bị cấm.
- [519. Random Flip Matrix](https://leetcode.com/problems/random-flip-matrix/): chọn ô ngẫu nhiên không lặp lại, cũng dùng ý tưởng đánh số phẳng.

### Bài liên quan (cùng tag)

- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Ordered Set, Prefix Sum)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Math)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Search, Ordered Set)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Search, Ordered Set)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Array, Math, Randomized)
