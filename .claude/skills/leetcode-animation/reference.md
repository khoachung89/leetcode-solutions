# Tham khảo: viết `tools/anim/NNNN.js`

## Khung file

```js
const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode N, Title. One sentence on the idea. Viewers play, pause, step or scrub, switch language, change speed and try random …",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 7, 11], 9] },   // input = danh sách tham số
    none: { name: ["Không có", "None"], input: [[1, 2], 9] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 + f(4) }, () => f(20)), f(30)]; },
  code: ["dòng Python", "    dòng nữa"],

  record([A, target]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    // Reference answer: một cách tính độc lập, thường là vét cạn.
    push(0, ["Tiêu đề", "Title"], ["Câu có <b>chữ đậm</b>.", "Words with <b>bold</b>."]);
    // … push(1 …), push(2 …, { i, j, lines: [1, 2], calc: [{ c: "g2", t: ["tổng <strong>5</strong>", "sum <strong>5</strong>"] }] }), push(3 …)
    if (answer !== plain) throw new Error("recorded run differs from …");
    return { A, answer, steps };                                              // draw nhận cả object này
  },

  draw(st, g, { A }) {                                                        // vẽ một bước, không giữ trạng thái
    const { W } = g;                                                          // bề rộng khung, khoảng 320 trở lên
    // …
    g.text("floor", 0, yCuoi, "");                                            // giữ chỗ cho chiều cao
  },
};
```

- `steps[]`: `part`, `title`, `text` là bắt buộc; `calc` là các ô số nổi trên hình; `lines` là chỉ số dòng trong `code`; còn lại tùy bạn, trừ tên `part`.
- Chữ là cặp `[Việt, Anh]`, hoặc một chuỗi nếu hai ngôn ngữ giống nhau.
- Ảnh chụp trạng thái: sao chép mảng khi đưa vào bước (`[...seen]`), nếu không mọi bước đều hiện trạng thái cuối.
- Test dài thì vẫn chạy qua `record`, nên `record` không được chậm hay sinh hàng nghìn bước. Gộp bước khi dữ liệu lớn.

## Các kiểu test đặc biệt

| `tests.json` có | Cần làm |
| --- | --- |
| Chỉ `function` | Không cần gì; dữ liệu ngẫu nhiên được so với `solution.js`. |
| `judge.mode` là `unordered` | Vẫn được so, bỏ qua thứ tự. |
| `output: {"$check": …}` | `expected: (c) => (c.output.$check ? undefined : c.output), raw: (x) => x,`. Tự kiểm đáp án hợp lệ trong `record`. |
| `judge: {mode: "float"}` | `build_anim.js` so chính xác từng số và không so ngẫu nhiên với `solution.js`. Test đã làm tròn (4.777778) thì cho `expected` tính lại từ `c.input` và trả về số chính xác nếu lệch dưới 1e-5 (bài 1619). |
| `judge: {mode: "inplace"}` | `answer` là mảng sau khi sửa. |
| `types` (cây, danh sách, bản sao) | Đầu vào là mảng thô; `record` tự dựng nút. Không được so với `solution.js`, nên phải có cách tính độc lập. |
| `design: true` | Đầu vào là `[ops, args]`; `answer` là mảng kết quả, `null` cho hàm dựng và hàm không trả gì. |
| Đầu vào dài hơn 400 ký tự | Mặc định bị bỏ qua; đặt `limit` để nâng. |

## Bút vẽ `g`

| Lệnh | Tùy chọn |
| --- | --- |
| `g.box(key, x, y, w, h, o)`, tâm tại x, y | `t` chữ, `c` màu, `on` viền dày, `fill` pane/tint/solid/none, `size`, `bold`, `dim` (true hoặc 0–1), `pop`, `r` bo góc, `dash`, `ink` màu chữ, `layer`, `from: [x, y]` |
| `g.text(key, x, y, words, o)` | `size`, `c`, `bold`, `a` (start/middle/end), `dim`, `layer` |
| `g.line(key, x1, y1, x2, y2, o)` | `bend`, `arrow`, `c`, `w`, `dash`, `dim`, `layer` |
| `g.tag(key, x, từY, tớiY, words, c)` | tên treo dưới ô, tự kẹp vào mép |

- Màu: `g0` xanh dương, `g1` cam, `g2` xanh ngọc, `g3` tím, `g4` ô liu, `red`, `line`, `soft`, `ink`.
- **Cùng `key` giữa hai bước thì hình trượt tới chỗ mới.** Gắn key theo phần tử (`"a" + chỉ số gốc`), không theo vị trí. Phần tử mới dùng `from` để bay ra từ chỗ cũ.
- Layer chỉ có 0, 1, 2. Đường mặc định ở 0, ô ở 1, chữ ở 2.
- `bend` dương thì cung vồng lên khi vẽ từ trái sang phải, và võng xuống khi vẽ từ phải sang trái. Nhãn trên cung đặt ở `y − bend − 16`.

## Công thức bố cục

```js
const p = Math.min(62, (W - 12) / Math.max(n, 5));          // bước giữa hai ô, tự co theo màn hình
const s = p - Math.min(8, p * .16);                         // cạnh ô
const X = (i) => W / 2 + (i - (n - 1) / 2) * p;             // canh giữa
const fit = (t) => Math.min(24, s * .48, (s - 4) / t.length * 1.7);   // cỡ chữ vừa ô
```

- Hàng đầu: `y = 14 + s / 2`. Chữ đầu tiên y ≥ 12. Chừa 6 px ở mép cho ô có `on`.
- Hai `g.tag` cách nhau dưới khoảng 36 px thì đặt ở hai độ cao khác nhau.
- Nhãn cạnh ô thứ i không được rộng hơn p; tiếng Anh thường dài hơn tiếng Việt, và ngược lại.
- Cây: x theo thứ tự giữa (in-order), y theo độ sâu. Cột cao: co chiều cao ô theo cột cao nhất.

## Bài mẫu theo dạng

Mở file cùng dạng trong `tools/anim/`, chép phần `draw` rồi sửa.

| Dạng | Bài mẫu |
| --- | --- |
| Cây nhị phân | 0700, 0543, 0637, 0938, 0993, 1022; hai cây 0572, 0617, 0872, 1379; cây nhiều nhánh 0559, 0589 |
| Danh sách liên kết | 0203, 0234, 0876, 1290; tách, đảo, đan hai nửa 0143 |
| Hai con trỏ, phân hoạch | 0344, 0680, 0844, 0905, 0922, 0977, 1332 |
| Tìm nhị phân | 0704, 0744, 1385; theo hàng 1337 |
| Cửa sổ trượt, đoạn liên tiếp | 0643, 1078, 0830, 0696, 1313 |
| Cột, biểu đồ | cột kèm ngăn xếp 1475; cột sắp xếp lại 1619; mức ngang cắt qua cột 1608; 0674, 0747, 0941, 1051, 1221, 1599, 2414 |
| Bảng, ma trận | tổng hàng và cột 1582, 1672; loang từ mép 0130; 0733, 0766, 0867, 0999, 1030, 1260, 1275, 1351, 1380 |
| Hình học | đường đi trên lưới 1496; dải trống giữa các điểm 1637; 0812, 0836, 1037, 1232, 1266 |
| Ngăn xếp, heap | 1021, 1047, 1541; 0703, 1046 |
| Bảng băm, tập hợp, đếm | 0705, 0771, 0888, 0961, 1189, 1207, 1346, 1370, 1394, 1399 |
| Tổng dồn, lớn nhất phía sau | 1365; 1299, 3904 |
| Sắp xếp, thứ hạng, tham lam | 1122, 1331, 1356, 1389, 1403 |
| Bit | hàng bit thẳng cột 1486; 0693, 0762, 0868, 1009, 1342 |
| Lưới số, sàng | 0204 |
| Chữ số, cộng cột, ngày tháng | 0989, 1281, 1295, 1317; 1154, 1185, 1360 |
| Quy hoạch động | 0746, 1137; bảng chạy theo cột, có ứng viên 0152 |
| Quay lui, cây lựa chọn | 0131 |
| Chuỗi, từ | tách mảnh, nhảy qua cả mảnh 1678; dấu cách, chia nhóm 1592, 1694; hai con trỏ (từ, chữ) 1662; 0819, 0824, 0929, 1108, 1160, 1309 |
| Vòng tròn | 1560, 1652 |
| Ghép mảnh, trượt vào chỗ | 1470, 1528, 1640 |
| Vòng đấu, loại dần | 1688 |
| Đồ thị, trò chơi | 0997; 1025 |
| Thiết kế lớp | con trỏ chỉ đi tới 1656; đếm chỗ 1603; ngăn xếp có min 0155; bảng băm + danh sách đôi 0146; 0225, 0232, 0303, 0703, 0706, 0933 |
