# Chương 19. Ngẫu nhiên và lấy mẫu

Có một nhóm bài không hỏi "đáp án là gì" mà hỏi "hãy trả về một kết quả **ngẫu nhiên** với xác suất đúng như yêu cầu". Không có một đáp án duy nhất để so sánh, nên điều cần chứng minh là **phân phối**: mỗi kết quả hợp lệ phải có đúng xác suất mà đề bài đòi hỏi. Bộ kiểm thử của repo gọi hàm hàng chục nghìn lần rồi kiểm tra số lần xuất hiện của từng kết quả có đủ đều hay không.

Chương này gom các kỹ thuật lấy mẫu hay gặp: chọn đều từ một luồng dữ liệu chưa biết độ dài, xáo trộn mảng, loại bỏ để đổi nguồn ngẫu nhiên này sang nguồn khác, và chọn theo trọng số bằng mảng cộng dồn.

## Kiến thức nền

- **Phân phối đều:** mỗi kết quả trong n kết quả có xác suất 1/n. Muốn chứng minh một thuật toán đúng, hãy tính xác suất của một kết quả bất kỳ và kiểm tra nó bằng 1/n.
- **Lấy mẫu hồ chứa (reservoir sampling):** khi gặp phần tử thứ i, giữ nó với xác suất 1/i. Nhân các xác suất "không bị thay" lại sẽ thấy mọi phần tử đều được giữ với xác suất 1/n, dù không biết trước n ([382. Linked List Random Node](#p0382), [398. Random Pick Index](#p0398)).
- **Xáo trộn Fisher–Yates:** với i từ cuối về đầu, đổi `a[i]` với `a[j]` cho `j` ngẫu nhiên trong `[0, i]`. Có đúng n! cách chạy, mỗi cách cho một hoán vị khác nhau, nên mọi hoán vị đều đồng xác suất ([384. Shuffle an Array](#p0384)).
- **Lấy mẫu loại bỏ (rejection sampling):** sinh một kết quả trong một miền lớn hơn mà dễ sinh đều, nếu rơi ra ngoài miền cần thì bỏ và sinh lại. Các kết quả được giữ vẫn đều nhau ([470. Implement Rand10() Using Rand7()](#p0470)).
- **Đổi biến khi diện tích không đều:** chọn bán kính đều trong `[0, r]` sẽ làm điểm dồn về tâm, vì vòng ngoài có diện tích lớn hơn. Phải lấy bán kính là `r * sqrt(u)` ([478. Generate Random Point in a Circle](#p0478)).
- **Chọn theo trọng số:** dựng mảng cộng dồn các trọng số, rút một số ngẫu nhiên trong tổng, rồi tìm nhị phân xem nó rơi vào ô nào ([497. Random Point in Non-overlapping Rectangles](#p0497), [528. Random Pick with Weight](#p0528)).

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
| 382 | [Linked List Random Node](#p0382) · [▶ Hoạt hình](../../medium/0382-linked-list-random-node/animation.html) | Trung bình | Reservoir sampling (keep the k-th item with probability 1/k) |
| 384 | [Shuffle an Array](#p0384) · [▶ Hoạt hình](../../medium/0384-shuffle-an-array/animation.html) | Trung bình | Fisher-Yates shuffle |
| 398 | [Random Pick Index](#p0398) · [▶ Hoạt hình](../../medium/0398-random-pick-index/animation.html) | Trung bình | Value-to-indexes hash map (reservoir sampling as the O(1)-memory variant) |
| 470 | [Implement Rand10() Using Rand7()](#p0470) · [▶ Hoạt hình](../../medium/0470-implement-rand10-using-rand7/animation.html) | Trung bình | Rejection sampling on a 7 x 7 grid, reusing the rejected remainder |
| 478 | [Generate Random Point in a Circle](#p0478) · [▶ Hoạt hình](../../medium/0478-generate-random-point-in-a-circle/animation.html) | Trung bình | Polar sampling with distance r * sqrt(u) (inverse transform) |
| 497 | [Random Point in Non-overlapping Rectangles](#p0497) · [▶ Hoạt hình](../../medium/0497-random-point-in-non-overlapping-rectangles/animation.html) | Trung bình | Prefix sums of point counts plus binary search on one random ticket |
| 519 | [Random Flip Matrix](#p0519) · [▶ Hoạt hình](../../medium/0519-random-flip-matrix/animation.html) | Trung bình | Virtual Fisher-Yates shuffle with a hash map of moved slots |
| 528 | [Random Pick with Weight](#p0528) · [▶ Hoạt hình](../../medium/0528-random-pick-with-weight/animation.html) | Trung bình | Prefix sums plus binary search on one random ticket |
| 710 | [Random Pick with Blacklist](#p0710) · [▶ Hoạt hình](../../hard/0710-random-pick-with-blacklist/animation.html) | Khó | Draw from a shrunk range and remap blacklisted numbers to the tail |

---

## <a id="p0382"></a>382. Linked List Random Node

**Độ khó:** Trung bình · **Tag:** Linked List, Math, Reservoir Sampling, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/linked-list-random-node/) · [Lời giải 4 ngôn ngữ](../../medium/0382-linked-list-random-node/) · **[▶ Xem hoạt hình](../../medium/0382-linked-list-random-node/animation.html)**

### Bài toán hỏi gì

Cho đầu một danh sách liên kết đơn. Xây một đối tượng có `getRandom()` trả về giá trị của một nút được chọn ngẫu nhiên, mọi nút có xác suất như nhau. Câu hỏi mở rộng: nếu danh sách rất dài, không biết trước độ dài, và không được dùng thêm bộ nhớ thì sao?

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Solution(head: ListNode)
getRandom() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Solution([1, 2, 3])
getRandom() → một trong 1, 2, 3
getRandom() → một trong 1, 2, 3
getRandom() → một trong 1, 2, 3
getRandom() → một trong 1, 2, 3
getRandom() → một trong 1, 2, 3
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.

### Giải thích ví dụ

Danh sách có 3 nút nên mỗi lần gọi `getRandom()`, các giá trị `1`, `2`, `3` đều có xác suất `1/3`. Các lần gọi độc lập với nhau, nên cùng một giá trị có thể ra nhiều lần liên tiếp.

### Giới hạn

- Số nút của danh sách nằm trong khoảng `[1, 10⁴]`
- `-10⁴ ≤ Node.val ≤ 10⁴`
- Có tối đa `10⁴` lệnh gọi `getRandom`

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
- [528. Random Pick with Weight](#p0528): chọn theo trọng số bằng tổng tiền tố và tìm kiếm nhị phân.
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380): chọn ngẫu nhiên đều trên một tập thay đổi liên tục.

### Bài liên quan (cùng tag)

- [398. Random Pick Index](#p0398) (Math, Randomized, Reservoir Sampling)
- [497. Random Point in Non-overlapping Rectangles](#p0497) (Math, Randomized, Reservoir Sampling)
- [519. Random Flip Matrix](#p0519) (Math, Randomized, Reservoir Sampling)
- [2. Add Two Numbers](06-danh-sach-lien-ket.md#p0002) (Linked List, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Math, Randomized)

---

## <a id="p0384"></a>384. Shuffle an Array

**Độ khó:** Trung bình · **Tag:** Array, Math, Design, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/shuffle-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/0384-shuffle-an-array/) · **[▶ Xem hoạt hình](../../medium/0384-shuffle-an-array/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp dựng từ một mảng số nguyên với hai thao tác: `shuffle()` trả về một cách sắp xếp ngẫu nhiên của mảng sao cho **mọi hoán vị có xác suất như nhau**, và `reset()` trả về mảng theo thứ tự ban đầu.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Solution(nums: int[])
reset() → int[]
shuffle() → int[]
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Solution([1, 2, 3])
shuffle() → [1, 2, 3] (thứ tự bất kỳ)
reset() → [1, 2, 3]
shuffle() → [1, 2, 3] (thứ tự bất kỳ)
```

### Giải thích ví dụ

Mảng `[1, 2, 3]` có 6 hoán vị, và mỗi lần gọi `shuffle()` phải trả về một trong số đó với xác suất `1/6`. Dù trước đó đã xáo trộn thế nào, `reset()` vẫn trả lại đúng thứ tự gốc `[1, 2, 3]`.

### Giới hạn

- `1 ≤ nums.length ≤ 50`
- `-10⁶ ≤ nums[i] ≤ 10⁶`
- Các phần tử của `nums` đôi một khác nhau
- Có tổng cộng tối đa `10⁴` lệnh gọi `reset` và `shuffle`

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
- [528. Random Pick with Weight](#p0528) (Array, Math, Randomized)
- [710. Random Pick with Blacklist](#p0710) (Array, Math, Randomized)
- [1352. Product of the Last K Numbers](15-thiet-ke-cau-truc-du-lieu.md#p1352) (Array, Design, Math)

---

## <a id="p0398"></a>398. Random Pick Index

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, Reservoir Sampling, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/random-pick-index/) · [Lời giải 4 ngôn ngữ](../../medium/0398-random-pick-index/) · **[▶ Xem hoạt hình](../../medium/0398-random-pick-index/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên có thể có phần tử trùng. Xây một đối tượng có `pick(target)` trả về một chỉ số `i` với `nums[i] == target`, chọn ngẫu nhiên đều trong mọi chỉ số như vậy. Giá trị `target` luôn có trong mảng.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Solution(nums: int[])
pick(target: int) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Solution([1, 2, 3, 3, 3])
pick(3) → một trong 2, 3, 4
pick(1) → 0
pick(3) → một trong 2, 3, 4
```

### Giải thích ví dụ

Số `3` nằm ở các chỉ số 2, 3, 4, nên `pick(3)` trả về một trong ba chỉ số này, mỗi chỉ số có xác suất `1/3`. Số `1` chỉ có ở chỉ số 0, nên `pick(1)` luôn trả về `0`.

### Giới hạn

- `1 ≤ nums.length ≤ 2·10⁴`
- `-2³¹ ≤ nums[i] ≤ 2³¹ - 1`
- `target` là một số có trong `nums`
- Có tối đa `10⁴` lệnh gọi `pick`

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
- [528. Random Pick with Weight](#p0528): chọn theo trọng số bằng tổng tiền tố và tìm kiếm nhị phân.
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380): chọn ngẫu nhiên khi tập phần tử thay đổi.
- [710. Random Pick with Blacklist](#p0710): chọn đều trong một khoảng trừ các giá trị cấm, lại là bài tiền xử lý bằng bảng băm.

### Bài liên quan (cùng tag)

- [519. Random Flip Matrix](#p0519) (Hash Table, Math, Randomized, Reservoir Sampling)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Hash Table, Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Hash Table, Math, Randomized)
- [382. Linked List Random Node](#p0382) (Math, Randomized, Reservoir Sampling)
- [497. Random Point in Non-overlapping Rectangles](#p0497) (Math, Randomized, Reservoir Sampling)
- [710. Random Pick with Blacklist](#p0710) (Hash Table, Math, Randomized)

---

## <a id="p0470"></a>470. Implement Rand10() Using Rand7()

**Độ khó:** Trung bình · **Tag:** Math, Rejection Sampling, Randomized, Probability and Statistics · [Đề bài trên LeetCode](https://leetcode.com/problems/implement-rand10-using-rand7/) · [Lời giải 4 ngôn ngữ](../../medium/0470-implement-rand10-using-rand7/) · **[▶ Xem hoạt hình](../../medium/0470-implement-rand10-using-rand7/animation.html)**

### Bài toán hỏi gì

Chỉ có sẵn hàm `rand7()` trả về số nguyên ngẫu nhiên đều trong 1..7. Hãy viết `rand10()` trả về số nguyên ngẫu nhiên **đều** trong 1..10, chỉ được dùng `rand7()`. Câu hỏi mở rộng: giảm số lần gọi `rand7()` trung bình.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rand10() → int`

```text
rand10()
→ một trong 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 với xác suất bằng nhau
```

- Hàm không nhận tham số nào và chỉ được lấy số ngẫu nhiên từ `rand7()`.

### Giải thích ví dụ

Mỗi lần gọi `rand10()` phải ra một số từ 1 đến 10, mỗi số có xác suất đúng `1/10`. Kết quả từng lần gọi không đoán trước được, nhưng gọi rất nhiều lần thì mười số phải xuất hiện xấp xỉ bằng nhau, dù nguồn ngẫu nhiên `rand7()` chỉ cho số từ 1 đến 7.

### Giới hạn

- Hàm `rand10()` được gọi `n` lần khi kiểm tra, với `1 ≤ n ≤ 10⁵`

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
- [528. Random Pick with Weight](#p0528): chọn theo trọng số bằng tổng tiền tố và tìm kiếm nhị phân.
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

**Độ khó:** Trung bình · **Tag:** Math, Geometry, Rejection Sampling, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/generate-random-point-in-a-circle/) · [Lời giải 4 ngôn ngữ](../../medium/0478-generate-random-point-in-a-circle/) · **[▶ Xem hoạt hình](../../medium/0478-generate-random-point-in-a-circle/animation.html)**

### Bài toán hỏi gì

Cho một hình tròn (bán kính và tọa độ tâm). Xây một đối tượng có `randPoint()` trả về một điểm ngẫu nhiên **phân bố đều** bên trong hình tròn: hai vùng có diện tích bằng nhau thì có xác suất như nhau. Điểm nằm trên đường tròn cũng được tính là bên trong.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Solution(radius: float, x_center: float, y_center: float)
randPoint() → float[]
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Solution(1.0, 0.0, 0.0)
randPoint() → một điểm ngẫu nhiên trong hình tròn
randPoint() → một điểm ngẫu nhiên trong hình tròn
randPoint() → một điểm ngẫu nhiên trong hình tròn
```

### Giải thích ví dụ

Hình tròn có bán kính 1 và tâm ở gốc tọa độ, nên mỗi lần `randPoint()` trả về một điểm `[x, y]` với `x² + y² ≤ 1`. Chẳng hạn `[0.5, -0.3]` hợp lệ, còn `[0.9, 0.9]` thì không vì `0.81 + 0.81 = 1.62`.

### Giới hạn

- `0 < radius ≤ 10⁸`
- `-10⁷ ≤ x_center, y_center ≤ 10⁷`
- Có tối đa `3·10⁴` lệnh gọi `randPoint`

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
- [519. Random Flip Matrix](#p0519): chọn ô ngẫu nhiên không lặp lại trong ma trận lớn, tiết kiệm bộ nhớ.
- [470. Implement Rand10() Using Rand7()](#p0470): lấy mẫu loại bỏ trong bản rời rạc.

### Bài liên quan (cùng tag)

- [470. Implement Rand10() Using Rand7()](#p0470) (Math, Randomized, Rejection Sampling)
- [1515. Best Position for a Service Centre](05-toan-va-bit.md#p1515) (Geometry, Math, Randomized)
- [149. Max Points on a Line](05-toan-va-bit.md#p0149) (Geometry, Math)
- [223. Rectangle Area](05-toan-va-bit.md#p0223) (Geometry, Math)
- [335. Self Crossing](05-toan-va-bit.md#p0335) (Geometry, Math)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Math, Randomized)

---

## <a id="p0497"></a>497. Random Point in Non-overlapping Rectangles

**Độ khó:** Trung bình · **Tag:** Array, Math, Binary Search, Reservoir Sampling, Prefix Sum, Ordered Set, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/random-point-in-non-overlapping-rectangles/) · [Lời giải 4 ngôn ngữ](../../medium/0497-random-point-in-non-overlapping-rectangles/) · **[▶ Xem hoạt hình](../../medium/0497-random-point-in-non-overlapping-rectangles/animation.html)**

### Bài toán hỏi gì

Cho vài hình chữ nhật song song trục tọa độ, không chồng lên nhau, mỗi hình cho bằng góc dưới trái và góc trên phải (tọa độ nguyên). Xây một đối tượng có `pick()` trả về một **điểm nguyên** nằm trong một trong các hình (kể cả trên cạnh), sao cho mọi điểm nguyên như vậy có xác suất như nhau.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Solution(rects: int[][])
pick() → int[]
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Solution([[-2, -2, 1, 1], [2, 2, 4, 6]])
pick() → một điểm nguyên ngẫu nhiên trong các hình chữ nhật
pick() → một điểm nguyên ngẫu nhiên trong các hình chữ nhật
pick() → một điểm nguyên ngẫu nhiên trong các hình chữ nhật
pick() → một điểm nguyên ngẫu nhiên trong các hình chữ nhật
pick() → một điểm nguyên ngẫu nhiên trong các hình chữ nhật
```

### Giải thích ví dụ

Hình đầu có `x` và `y` đều từ -2 đến 1, gồm `4 * 4 = 16` điểm nguyên. Hình thứ hai có `x` từ 2 đến 4, `y` từ 2 đến 6, gồm `3 * 5 = 15` điểm. Mỗi lần `pick()` trả về một trong 31 điểm này, mỗi điểm có xác suất `1/31`.

### Giới hạn

- `1 ≤ rects.length ≤ 100`
- `rects[i].length = 4`
- `-10⁹ ≤ a_i < x_i ≤ 10⁹`
- `-10⁹ ≤ b_i < y_i ≤ 10⁹`
- `x_i - a_i ≤ 2000`
- `y_i - b_i ≤ 2000`
- Các hình chữ nhật không chồng lên nhau
- Có tối đa `10⁴` lệnh gọi `pick`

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
- Chọn theo trọng số ([528. Random Pick with Weight](#p0528)).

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

- [528. Random Pick with Weight](#p0528): chính khuôn tổng tiền tố + tìm kiếm nhị phân, ở dạng tổng quát nhất.
- [478. Generate Random Point in a Circle](#p0478): điểm đều trong miền liên tục, cần biến đổi ngược hoặc loại bỏ.
- [710. Random Pick with Blacklist](#p0710): chọn đều trên một khoảng trừ đi danh sách đen, ánh xạ lại các số bị cấm.
- [519. Random Flip Matrix](#p0519): chọn ô ngẫu nhiên không lặp lại, cũng dùng ý tưởng đánh số phẳng.

### Bài liên quan (cùng tag)

- [528. Random Pick with Weight](#p0528) (Array, Binary Search, Math, Prefix Sum, Randomized)
- [363. Max Sum of Rectangle No Larger Than K](12-ma-tran-khoang-mo-phong.md#p0363) (Array, Binary Search, Ordered Set, Prefix Sum)
- [710. Random Pick with Blacklist](#p0710) (Array, Binary Search, Math, Randomized)
- [731. My Calendar II](12-ma-tran-khoang-mo-phong.md#p0731) (Array, Binary Search, Ordered Set, Prefix Sum)
- [1862. Sum of Floored Pairs](18-mang-cong-don-va-cay-fenwick.md#p1862) (Array, Binary Search, Math, Prefix Sum)
- [2251. Number of Flowers in Full Bloom](18-mang-cong-don-va-cay-fenwick.md#p2251) (Array, Binary Search, Ordered Set, Prefix Sum)

---

## <a id="p0519"></a>519. Random Flip Matrix

**Độ khó:** Trung bình · **Tag:** Hash Table, Math, Reservoir Sampling, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/random-flip-matrix/) · [Lời giải 4 ngôn ngữ](../../medium/0519-random-flip-matrix/) · **[▶ Xem hoạt hình](../../medium/0519-random-flip-matrix/animation.html)**

### Bài toán hỏi gì

Một lưới `m x n` ban đầu toàn số 0. Thiết kế đối tượng có `flip()` chọn **ngẫu nhiên đều** một ô còn là 0, đổi nó thành 1 và trả về `[hàng, cột]`; `reset()` đưa mọi ô về 0. Lưới có thể tới 10^8 ô, còn số lần gọi thì ít, nên lời giải phải tốn bộ nhớ theo **số lần lật**, không theo số ô, và nên gọi hàm sinh số ngẫu nhiên càng ít càng tốt.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Solution(m: int, n: int)
flip() → int[]
reset()
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Solution(1, 1)
flip() → [0, 0]
reset()
flip() → [0, 0]
reset()
flip() → [0, 0]
```

### Giải thích ví dụ

Lưới `1 x 1` chỉ có một ô, nên lần `flip()` nào cũng buộc phải trả về `[0, 0]`. Sau mỗi lần lật, ô đó đã thành 1 và lưới hết ô trống; nhờ `reset()` đưa nó về 0 mà lần `flip()` kế tiếp mới thực hiện được.

### Giới hạn

- `1 ≤ m, n ≤ 10⁴`
- Luôn còn ít nhất một ô bằng 0 mỗi khi gọi `flip`
- Có tối đa `1000` lệnh gọi `flip` và `reset`

### Cách nghĩ

- **Cách ngây thơ 1: thử rồi bỏ.** Rút một ô bất kỳ, nếu đã lật thì rút lại. Kết quả đều, và khi lưới còn gần trống thì rất nhanh. Nhưng càng lật nhiều càng phải thử lại nhiều; ở giới hạn "lật gần hết lưới" thì rất chậm.
- **Cách ngây thơ 2: rút rồi đi tới ô trống kế tiếp.** Luôn kết thúc, nhưng **không đều**: ô nằm ngay sau một dãy ô đã lật "hứng" luôn xác suất của cả dãy đó. Đây là lỗi tinh vi nhất của bài; bộ kiểm thử của repo đo được độ lệch này.
- **Cách ngây thơ 3: giữ danh sách mọi ô trống và xáo trộn.** Đều và đúng, nhưng tốn O(m·n) bộ nhớ và thời gian khởi tạo, không chạy nổi với 10^8 ô.
- **Câu hỏi then chốt:** nếu có mảng `a` các ô còn trống thì làm sao chọn đều và xóa trong O(1)? Đó là **một bước của Fisher-Yates**: đánh số ô `0 … m·n - 1`, rút `k` đều trong `left` ứng viên đầu, lấy `a[k]`, rồi đưa ứng viên cuối `a[left-1]` vào chỗ `k` và giảm `left`. Mỗi ô trống có đúng một vị trí trong `a[0 … left-1]`, nên xác suất như nhau, và mỗi lần chỉ cần **một** số ngẫu nhiên.
- **Mảng ảo:** ta không thể tạo mảng 10^8 phần tử, nhưng gần như toàn bộ mảng vẫn ở trạng thái ban đầu `a[i] = i`. Chỉ cần ghi lại những vị trí **đã bị đổi** trong một bảng băm; vị trí không có trong bảng thì đọc là chính nó. Mỗi lần lật chỉ thay đổi nhiều nhất một vị trí, nên bảng tăng tối đa một mục mỗi lần.

### Kiến thức cần có trước

- Xáo trộn Fisher-Yates ([384. Shuffle an Array](#p0384)).
- Ý tưởng "xóa O(1) bằng cách đổi chỗ với phần tử cuối" ([380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380)).
- Đánh số phẳng ô lưới: ô số `c` là hàng `c // n`, cột `c % n`.
- Bảng băm với giá trị mặc định.

### Ý tưởng và sơ đồ

Lưới 1 x 4 (ô 0..3). Mảng ảo ban đầu `a = [0, 1, 2, 3]`, bảng `moved` rỗng:

```mermaid
flowchart LR
    S["left = 4, moved = {}"] -- "rút k = 1: trả ô 1<br/>a[3] = 3 về chỗ 1" --> A["left = 3, moved = {1: 3}<br/>a ảo = [0, 3, 2]"]
    A -- "rút k = 1: trả ô 3<br/>a[2] = 2 về chỗ 1" --> B["left = 2, moved = {1: 2}<br/>a ảo = [0, 2]"]
    B -- "rút k = 0: trả ô 0<br/>a[1] = 2 về chỗ 0" --> C["left = 1, moved = {0: 2}<br/>a ảo = [2]"]
    C -- "rút k = 0: trả ô 2" --> D(["left = 0, moved = {}"])
```

Một lần `flip()`:

```mermaid
flowchart TD
    F["rút k đều trong 0..left-1<br/>left = left - 1"] --> G["cell = moved.get(k, k)"]
    G --> H["moved[k] = moved.get(left, left)"]
    H --> I["xóa moved[left]<br/>(vị trí left không còn là ứng viên)"]
    I --> J(["trả [cell // n, cell % n]"])
```

Bộ kiểm thử của repo kiểm tra ba điều: trên lưới nhỏ, lật hết lưới thì mỗi ô xuất hiện **đúng một lần**, kể cả sau `reset`; trên lưới 2 x 2, mọi **thứ tự** lật bốn ô (24 thứ tự) có tần suất như nhau qua hàng chục nghìn vòng lật rồi `reset`; và trên lưới 10^4 x 10^4, các ô rơi đều vào bốn phần tư lưới mà không tốn bộ nhớ theo số ô.

### Các bước giải

1. Khởi tạo `left = m·n`, `moved = {}`.
2. `flip()`: rút `k` đều trong `0 … left - 1`, rồi `left -= 1`.
3. `cell = moved.get(k, k)`; đặt `moved[k] = moved.get(left, left)`; xóa `moved[left]`.
4. Trả `[cell // n, cell % n]`.
5. `reset()`: `left = m·n`, xóa sạch `moved`.

### Độ phức tạp

- **Thời gian:** O(1) trung bình mỗi `flip`; `reset` O(1) khi tạo bảng mới (O(f) nếu xóa từng mục).
- **Bộ nhớ:** O(f), với `f` là số lần lật kể từ lần `reset` gần nhất.

### Sau bài này bạn nên biết

- **Fisher-Yates "lười":** chỉ lưu những vị trí đã bị đổi, phần còn lại ngầm hiểu là `a[i] = i`. Kỹ thuật này dùng được bất cứ khi nào cần chọn không lặp lại trên một không gian khổng lồ.
- Chọn ngẫu nhiên rồi "trượt tới chỗ trống gần nhất" là **không đều**; muốn đều, mỗi ứng viên phải có đúng một "vé".
- Nhớ dọn bảng khi `reset`; quên dọn sẽ làm ô bị trả lặp lại.
- Xóa `moved[left]` giữ cho bảng nhỏ; đặc biệt khi `k == left`, mục vừa ghi cũng bị xóa, và điều đó đúng.

### Bài nâng cao gợi ý

- [710. Random Pick with Blacklist](#p0710): cùng tư duy "ánh xạ lại vài vị trí bị cấm" để chọn đều trên một khoảng lớn.
- [384. Shuffle an Array](#p0384): Fisher-Yates đầy đủ, nền tảng của bài này.
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380): đổi chỗ với phần tử cuối để xóa O(1) và chọn đều.
- [528. Random Pick with Weight](#p0528): chọn ngẫu nhiên khi các lựa chọn có trọng số khác nhau.

### Bài liên quan (cùng tag)

- [398. Random Pick Index](#p0398) (Hash Table, Math, Randomized, Reservoir Sampling)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Hash Table, Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Hash Table, Math, Randomized)
- [382. Linked List Random Node](#p0382) (Math, Randomized, Reservoir Sampling)
- [497. Random Point in Non-overlapping Rectangles](#p0497) (Math, Randomized, Reservoir Sampling)
- [710. Random Pick with Blacklist](#p0710) (Hash Table, Math, Randomized)

---

## <a id="p0528"></a>528. Random Pick with Weight

**Độ khó:** Trung bình · **Tag:** Array, Math, Binary Search, Prefix Sum, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/random-pick-with-weight/) · [Lời giải 4 ngôn ngữ](../../medium/0528-random-pick-with-weight/) · **[▶ Xem hoạt hình](../../medium/0528-random-pick-with-weight/animation.html)**

### Bài toán hỏi gì

Cho mảng trọng số dương `w`. Xây một đối tượng có `pickIndex()` trả về một chỉ số ngẫu nhiên `i`, với xác suất tỉ lệ thuận với `w[i]`, tức là `w[i] / tổng(w)`.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Solution(w: int[])
pickIndex() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Solution([1, 3])
pickIndex() → một trong 0, 1
pickIndex() → một trong 0, 1
pickIndex() → một trong 0, 1
pickIndex() → một trong 0, 1
pickIndex() → một trong 0, 1
```

### Giải thích ví dụ

Tổng trọng số là `1 + 3 = 4`, nên mỗi lần gọi `pickIndex()` trả về `0` với xác suất 1/4 và `1` với xác suất 3/4. Kết quả từng lần là ngẫu nhiên, nhưng gọi nhiều lần thì chỉ số `1` xuất hiện nhiều gấp khoảng ba lần chỉ số `0`.

### Giới hạn

- `1 ≤ w.length ≤ 10⁴`
- `1 ≤ w[i] ≤ 10⁵`
- Có tối đa `10⁴` lệnh gọi `pickIndex`

### Cách nghĩ

- **Cách ngây thơ 1:** tạo một mảng trong đó chỉ số `i` lặp lại `w[i]` lần, rồi chọn đều một phần tử. Đúng, nhưng tổng trọng số có thể tới hàng tỉ: không đủ bộ nhớ.
- **Cách ngây thơ 2:** rút một số ngẫu nhiên, rồi đi từ đầu mảng cộng dồn trọng số tới khi vượt qua số đó. Đúng và không tốn bộ nhớ, nhưng mỗi lần chọn mất O(n).
- **Hình dung then chốt:** đặt các trọng số **nối đuôi nhau trên một đoạn thẳng** dài `tổng`. Chỉ số `i` sở hữu một khúc dài đúng `w[i]`. Ném một "vé" đều trên đoạn thẳng: khúc nào hứng vé thì chỉ số đó được chọn, với xác suất bằng độ dài khúc chia tổng. Cách ngây thơ 1 chính là "vẽ đoạn thẳng ra thật"; ta chỉ cần biết **ranh giới** các khúc.
- **Ranh giới là tổng tiền tố.** `prefix[i] = w[0] + … + w[i]`, nên chỉ số `i` giữ các vé `prefix[i-1] … prefix[i] - 1`. Vé `t` thuộc chỉ số nhỏ nhất có `prefix[i] > t`. Mảng tổng tiền tố tăng dần (trọng số dương), nên đây là bài **tìm kiếm nhị phân** "vị trí đầu tiên thỏa điều kiện": O(log n) mỗi lần chọn.
- **Chỗ dễ sai:** lệch một. Nếu rút vé trong `0 … tổng - 1` thì so sánh phải là `>` chặt (tương đương `bisect_right`). Rút trong `1 … tổng` thì phải dùng `>=` (`bisect_left`). Trộn lẫn hai quy ước sẽ cho một chỉ số thêm hoặc bớt một vé, hoặc vượt khỏi mảng.

### Kiến thức cần có trước

- Tổng tiền tố ([303. Range Sum Query - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0303)).
- Tìm kiếm nhị phân "vị trí đầu tiên thỏa điều kiện" ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)).
- Sinh số nguyên ngẫu nhiên đều trong một khoảng.

### Ý tưởng và sơ đồ

Với `w = [1, 3]`: tổng 4, `prefix = [1, 4]`. Chỉ số 0 giữ vé `{0}`, chỉ số 1 giữ vé `{1, 2, 3}`:

```mermaid
flowchart LR
    V0["vé 0<br/>chỉ số 0 (w = 1)"] --> V1["vé 1, 2, 3<br/>chỉ số 1 (w = 3)"]
    V1 --> E(["P(0) = 1/4, P(1) = 3/4"])
```

Một lần `pickIndex()` với `w = [3, 14, 1, 7]` (`prefix = [3, 17, 18, 25]`):

```mermaid
flowchart TD
    T["rút vé t đều trong 0..24"] --> Q{"i nhỏ nhất<br/>có prefix[i] > t?"}
    Q -- "t = 2" --> A(["i = 0"])
    Q -- "t = 17" --> B(["i = 2 (vé duy nhất của nó)"])
    Q -- "t = 20" --> C(["i = 3"])
```

Bộ kiểm thử của repo gọi `pickIndex` hàng chục nghìn lần và so tần suất từng chỉ số với tỉ lệ trọng số; cách rút vé lệch một bị bắt ngay vì tỉ lệ sai rõ rệt.

### Các bước giải

1. Hàm tạo: tính `prefix[i] = w[0] + … + w[i]`.
2. `pickIndex()`: rút `t` đều trong `0 … prefix[-1] - 1`.
3. Tìm nhị phân chỉ số nhỏ nhất `i` với `prefix[i] > t`, trả `i`.

### Độ phức tạp

- **Thời gian:** O(n) khởi tạo, O(log n) mỗi lần chọn.
- **Bộ nhớ:** O(n) cho mảng tổng tiền tố.

### Sau bài này bạn nên biết

- **Chọn theo trọng số = tổng tiền tố + một vé ngẫu nhiên + tìm kiếm nhị phân.** Đây là khuôn tổng quát; nhiều bài "chọn đều trên các tập kích thước khác nhau" chỉ là trường hợp riêng.
- Thống nhất một quy ước khoảng (nửa mở `[a, b)`) cho cả lúc rút vé lẫn lúc so sánh để tránh lệch một.
- Tổng trọng số có thể vượt giới hạn số nguyên 32 bit ở một số đề: dùng kiểu số rộng (repo dùng `long` trong C#).

### Bài nâng cao gợi ý

- [497. Random Point in Non-overlapping Rectangles](#p0497): cùng khuôn, trọng số là số điểm nguyên của mỗi hình chữ nhật, sau đó đổi vé thành tọa độ.
- [710. Random Pick with Blacklist](#p0710): chọn đều trên một khoảng trừ danh sách đen bằng cách ánh xạ lại các số bị cấm.
- [519. Random Flip Matrix](#p0519): chọn ngẫu nhiên không lặp lại trên một không gian rất lớn.
- [384. Shuffle an Array](#p0384): một kỹ thuật ngẫu nhiên nền tảng khác, xáo trộn Fisher-Yates.

### Bài liên quan (cùng tag)

- [497. Random Point in Non-overlapping Rectangles](#p0497) (Array, Binary Search, Math, Prefix Sum, Randomized)
- [710. Random Pick with Blacklist](#p0710) (Array, Binary Search, Math, Randomized)
- [1862. Sum of Floored Pairs](18-mang-cong-don-va-cay-fenwick.md#p1862) (Array, Binary Search, Math, Prefix Sum)
- [3312. Sorted GCD Pair Queries](05-toan-va-bit.md#p3312) (Array, Binary Search, Math, Prefix Sum)
- [209. Minimum Size Subarray Sum](03-cua-so-truot.md#p0209) (Array, Binary Search, Prefix Sum)
- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Math)

---

## <a id="p0710"></a>710. Random Pick with Blacklist

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Binary Search, Sorting, Randomized · [Đề bài trên LeetCode](https://leetcode.com/problems/random-pick-with-blacklist/) · [Lời giải 4 ngôn ngữ](../../hard/0710-random-pick-with-blacklist/) · **[▶ Xem hoạt hình](../../hard/0710-random-pick-with-blacklist/animation.html)**

### Bài toán hỏi gì

Có các số nguyên `0 … n-1`, trong đó một số nằm trong "danh sách đen". Xây một đối tượng có `pick()` trả về một số **không** bị cấm, mọi số được phép có xác suất như nhau. `n` có thể tới cả tỉ, còn danh sách đen thì ngắn, và đề muốn gọi hàm sinh ngẫu nhiên càng ít càng tốt.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Solution(n: int, blacklist: int[])
pick() → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Solution(7, [2, 3, 5])
pick() → một trong 0, 1, 4, 6
pick() → một trong 0, 1, 4, 6
pick() → một trong 0, 1, 4, 6
pick() → một trong 0, 1, 4, 6
pick() → một trong 0, 1, 4, 6
pick() → một trong 0, 1, 4, 6
pick() → một trong 0, 1, 4, 6
```

### Giải thích ví dụ

Trong các số từ 0 đến 6, danh sách đen cấm 2, 3 và 5, nên chỉ còn 0, 1, 4, 6. Mỗi lần `pick()` trả về một trong bốn số này với xác suất 1/4, không phụ thuộc vào các lần trước.

### Giới hạn

- `1 ≤ n ≤ 10⁹`
- `0 ≤ blacklist.length ≤ min(10⁵, n - 1)`
- `0 ≤ blacklist[i] < n`
- Các giá trị trong `blacklist` đôi một khác nhau
- Có tối đa `2·10⁴` lệnh gọi `pick`

### Cách nghĩ

- **Ngây thơ 1:** liệt kê mọi số được phép vào một mảng rồi chọn đều một phần tử. Đúng và O(1) mỗi lần chọn, nhưng với `n = 10^9` thì mảng đó không thể tạo nổi.
- **Ngây thơ 2:** rút đều trong `0 … n-1`, trúng số bị cấm thì rút lại. Phân phối vẫn đều, nhưng khi danh sách đen chiếm gần hết khoảng thì phải rút rất nhiều lần; đề lại yêu cầu ít lần gọi random.
- **Câu hỏi then chốt:** có đúng `bound = n - m` số được phép (`m` là độ dài danh sách đen). Vậy chỉ cần **một** lần rút đều trong `0 … bound-1`, miễn là ta có một **song ánh** từ `bound` ô đó sang `bound` số được phép.
- **Song ánh rẻ nhất:** giữ nguyên các số được phép nằm trong "phần đầu" `0 … bound-1`; còn mỗi số bị cấm trong phần đầu thì "mượn" một số được phép ở "phần đuôi" `bound … n-1`. Đếm thử: phần đuôi có `m` ô; số ô bị cấm ở đuôi cộng số ô bị cấm ở đầu bằng `m`, nên số ô **được phép** ở đuôi đúng bằng số ô bị cấm ở đầu. Ghép cặp vừa khít.
- Bảng ánh xạ chỉ có tối đa `m` mục, nên bộ nhớ không phụ thuộc `n`. Đây là ý tưởng "dồn những phần tử xấu ra cuối" quen thuộc, chỉ khác là ta không di chuyển gì thật cả: một bảng băm đóng vai mảng ảo.

### Kiến thức cần có trước

- Bảng băm và tập hợp (tra cứu O(1)).
- Chọn ngẫu nhiên đều trong một khoảng; hiểu vì sao một song ánh giữ nguyên phân phối đều.
- Ý tưởng "mảng ảo" bằng bảng băm, như ở [519. Random Flip Matrix](#p0519) và [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380).

### Ý tưởng và sơ đồ

Với `n = 7`, danh sách đen `[2, 3, 5]`: `bound = 4`. Phần đầu là `0 1 2 3`, phần đuôi là `4 5 6`. Ở đầu, 2 và 3 bị cấm; ở đuôi, 4 và 6 được phép. Ghép 2 → 6, 3 → 4 (thứ tự ghép không quan trọng, miễn là một-một):

```mermaid
flowchart LR
    subgraph H["Phần đầu: rút đều trong 0..3"]
        H0["0"]
        H1["1"]
        H2["2 (cấm)"]
        H3["3 (cấm)"]
    end
    subgraph T["Phần đuôi 4..6"]
        T4["4"]
        T5["5 (cấm)"]
        T6["6"]
    end
    H2 -- "ánh xạ" --> T6
    H3 -- "ánh xạ" --> T4
```

Mỗi ô ở phần đầu có xác suất 1/4, và bốn ô ấy tương ứng một-một với bốn số được phép `{0, 1, 4, 6}`, nên mỗi số được phép có xác suất đúng 1/4.

Cách dựng bảng: một con trỏ `tail` chạy từ `n - 1` đi xuống, bỏ qua các số bị cấm:

```mermaid
flowchart TD
    S["Duyệt từng b trong danh sách đen"] --> Q{"b < bound?"}
    Q -- "Không (b ở đuôi)" --> S
    Q -- "Có" --> W{"tail bị cấm?"}
    W -- "Có" --> D["tail -= 1"] --> W
    W -- "Không" --> M["remap[b] = tail<br/>tail -= 1"] --> S
```

Bộ kiểm thử của repo gọi `pick` hàng chục nghìn lần và kiểm tra tần suất: với khoảng nhỏ thì mỗi số một ô, với `n = 10^9` thì chia khoảng thành 16 ngăn và so tần suất từng ngăn. Một lời giải ánh xạ mọi số cấm vào **cùng** một số đuôi vẫn trả kết quả hợp lệ nhưng lệch phân phối, và bị bắt ngay.

### Các bước giải

1. `bound = n - len(blacklist)`; đưa danh sách đen vào một tập hợp.
2. `tail = n - 1`. Với mỗi số cấm `b < bound`: lùi `tail` qua các số bị cấm, gán `remap[b] = tail`, rồi lùi `tail` thêm một.
3. `pick()`: rút `x` đều trong `0 … bound-1`; trả `remap[x]` nếu có, ngược lại trả `x`.

### Độ phức tạp

- **Thời gian:** O(m) để dựng (con trỏ `tail` chỉ đi xuống, tổng cộng tối đa `m` bước thừa), O(1) mỗi lần `pick`.
- **Bộ nhớ:** O(m) cho tập hợp và bảng ánh xạ, không phụ thuộc `n`.

### Sau bài này bạn nên biết

- **Chọn đều trên "khoảng trừ đi vài lỗ" = thu nhỏ khoảng + song ánh.** Không cần liệt kê phần còn lại, chỉ cần sửa những chỗ hỏng.
- Một lần rút ngẫu nhiên đi qua một song ánh vẫn cho phân phối đều; lấy mẫu loại bỏ (rút lại) cũng đều nhưng số lần rút không bị chặn.
- Cẩn thận con trỏ `tail` phải bỏ qua cả các số cấm nằm ở đuôi, nếu không sẽ ánh xạ vào một số bị cấm.
- Danh sách đen có thể không sắp xếp và có số nằm ở đuôi; số ở đuôi không cần ánh xạ.

### Bài nâng cao gợi ý

- [528. Random Pick with Weight](#p0528): chọn theo trọng số bằng tổng tiền tố và tìm kiếm nhị phân.
- [519. Random Flip Matrix](#p0519): chọn không lặp lại trên không gian rất lớn, cùng kỹ thuật "mảng ảo" bằng bảng băm và hoán đổi với phần đuôi.
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380): giữ một mảng dày đặc để chọn đều, xóa bằng cách đổi chỗ với phần tử cuối.
- [398. Random Pick Index](#p0398): chọn đều một chỉ số mang giá trị cho trước, bằng lấy mẫu hồ chứa (reservoir sampling).

### Bài liên quan (cùng tag)

- [268. Missing Number](01-mang-va-bang-bam.md#p0268) (Array, Binary Search, Hash Table, Math, Sorting)
- [349. Intersection of Two Arrays](01-mang-va-bang-bam.md#p0349) (Array, Binary Search, Hash Table, Sorting)
- [350. Intersection of Two Arrays II](01-mang-va-bang-bam.md#p0350) (Array, Binary Search, Hash Table, Sorting)
- [380. Insert Delete GetRandom O(1)](15-thiet-ke-cau-truc-du-lieu.md#p0380) (Array, Hash Table, Math, Randomized)
- [381. Insert Delete GetRandom O(1) - Duplicates allowed](15-thiet-ke-cau-truc-du-lieu.md#p0381) (Array, Hash Table, Math, Randomized)
- [497. Random Point in Non-overlapping Rectangles](#p0497) (Array, Binary Search, Math, Randomized)
