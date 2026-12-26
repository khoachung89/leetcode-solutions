# Dạng viết gọn

Viết `build/anim-src/NNNN.txt` rồi chạy `check.js NNNN` như thường: nó tự bung ra `tools/anim/NNNN.js` đầy đủ, độc lập. Ít chữ hơn khoảng 30% so với viết thẳng file `.js`, vì khung, `push`, ba bước kết quả và các hàm vẽ có sẵn. Hơn 1.500 bài trung bình đã làm bằng cách này. Mẫu trọn vẹn: [examples/0209.txt](examples/0209.txt).

Viết gọn hay viết thẳng đều được; dạng lạ, hình riêng thì viết thẳng `.js`. Từ lúc có file `.txt`, sửa ở `.txt`, đừng sửa `.js`. File `.txt` nằm trong `build/` nên không lên git. Muốn sửa một bài đã lên main mà không còn `.txt` thì sửa thẳng `.js`.

## Thứ tự các phần

```
search: One or two English sentences on the idea. ~ random arrays of 3 to 9 numbers
main = [7, [2, 3, 1]]
leet = [4, [1, 4, 4]]
Tên ví dụ|Sample name = [11, [1, 1, 1]]
random: [r(3, 20), arr(r(3, 9), () => r(1, 9))]
code:
dòng tiếng Việt || English line
record [T, A]:
const answer = …;
push(0, ["Tiêu đề", "Title"], ["Câu.", "Words."], { i: 0, lines: [1] });
end(["Đáp án…", "Answer…"], ["Chi phí…", "Cost…"], ["Nên nhớ…", "Remember…"], { i: -1 });
ret: A, T, n
draw { A, T, n, answer }:
cells("a", A, (v, i) => (i === st.i ? "g1#" : "g0"));
if (st.done) ans(String(answer));
```

- Sau các ví dụ có thể thêm `limit = …`, `raw = …`, `input = …`, `expected = …`, `minWidth = …` (nghĩa như trong reference.md).
- `random:` là một biểu thức, hoặc `{ …; return [...]; }`. Luôn trả về **danh sách tham số**. Có sẵn `r(a, b)` và `arr(n, () => …)`.
- `record` có sẵn `push`, `end` (ba bước kết quả, tự đặt `st.done`), `num` (1.234), `numE` (1,234), `es` (đuôi số nhiều). Phải đặt biến `answer`. Đừng khai báo biến trùng các tên này hoặc `steps`.
- `ret:` nêu những gì `draw` cần thêm; `answer` và `steps` có sẵn.
- Tên ví dụ không được chứa ` = `: viết `k bằng 0|k is 0`, không viết `k = 0|k = 0`.
- Các ví dụ và tùy chọn (`raw`, `expected`, …) phải đứng **trước** `random:`.

## Hàm vẽ

Vài khoảng cách hay phải sửa: mũi tên dưới một hàng `cells` có chỉ số bắt đầu từ `R.y + 43`; số ghi trên cột cao nhất cần chừa 26 px phía trên; ô trống để vật khác trượt vào thì đặt `layer: 0`; chip có chữ dài dần thì đặt `min` bằng bề rộng của chữ cuối cùng.

`y` là mép trên của chỗ còn trống; mỗi hàm vẽ xong tự đẩy `y` xuống. Key không được trùng giữa các hàm.

| Hàm | Trả về |
| --- | --- |
| `note(key, words, {size, c, bold})` chữ tự xuống dòng | |
| `cells(key, list, (v, i) => look, {idx, base, max, h, size})` một hàng ô | `X(i)`, `c` (bước), `y` (tâm), `h` |
| `chips(key, list, look, {size, h, min})` ô rộng theo chữ, tự xuống hàng | |
| `table(key, rows, (v, i, j) => look, {top, side, sw, max, h})` | `X(j)`, `Y(i)`, `c`, `h` |
| `bars(key, list, H, look, {top, idx, max})` cột | `X(i)`, `Y(v)`, `base`, `c` |
| `graph(key, [[x, y, tên]], [[a, b, nhãn]], đỉnh, cạnh, {arrow, h, w, r})`, x và y từ 0 đến 1 | `X(i)`, `Y(i)` |
| `tree(key, mảng cha, look, {t, sub, r, dy, gap, e})` | `X(i)`, `Y(i)`, `kids`, `dep` |
| `spans(key, [[a, b, chữ]], look, {lo, hi, h})` đoạn trên trục | `X(v)`, `Y(i)` |
| `ring(key, list, look, {R, r, half})` vòng tròn | `at(i, bán kính)`, `cy` |
| `ans(words)` ô đáp án | |

`look` là một chuỗi: màu (`g0` … `g4`, `red`, `soft`, `ink`, `line`) kèm dấu `#` tô đặc, `!` viền dày, `-` mờ, `~` nét đứt. Ví dụ `"g2#"`, `"red~"`. Vẫn dùng được `g.box`, `g.text`, `g.line` của reference.md. Trong `draw` đừng đặt biến tên `g`, `y`, `W`, `st` hay trùng tên các hàm trên.
