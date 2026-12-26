---
name: leetcode-animation
description: Quy trình làm animation từng bước (song ngữ Việt/Anh) cho các bài LeetCode trong repo này, từ giữ chỗ bằng nhánh animation/NNNN, viết tools/anim/NNNN.js, kiểm tra, tới đưa lên main và xóa nhánh. Use whenever asked to create, continue, fix, check or publish LeetCode problem animations in this repository (tools/anim, animation.html), one or many, or to pick the next problem without one.
---

# Làm animation cho bài LeetCode

Mỗi bài gồm đúng hai file: `tools/anim/NNNN.js` (viết tay) và `<độ khó>/NNNN-*/animation.html` (do công cụ tạo, không sửa tay). **Không** build lại README, `book/`, cũng không đụng file nào khác: nhiều agent cùng đẩy lên `main`, sửa file chung là xung đột.

Trước khi viết hình vẽ, đọc [reference.md](reference.md): API của bút vẽ, bài mẫu theo từng dạng, công thức bố cục.

Mọi lệnh chạy từ thư mục gốc của worktree. Đặt `K=.claude/skills/leetcode-animation/scripts`.

## Chuẩn bị (một lần)

Làm trong worktree riêng, không làm trong checkout chính của người dùng. Bỏ `book/` cho nhẹ; checkout đầy đủ có thể mất hơn 10 phút trên Windows:

```bash
git fetch origin main
git worktree add --detach --no-checkout build/worktrees/<ten> origin/main
cd build/worktrees/<ten>
git sparse-checkout set .claude data tools easy medium hard
git checkout --detach origin/main
```

Cần Node và Chrome (hoặc Edge). Nếu Chrome nằm chỗ lạ thì đặt biến `CHROME`. Không cần Python hay `gh`.

**Máy cloud** (container của agent) đã là bản sao riêng nên không cần worktree, nhưng khác ở hai chỗ:

- Thường không có Chrome chạy được. Cài một lần cách kiểm tra không cần trình duyệt: `npm i --prefix build/anim-tools jsdom @resvg/resvg-js`. `check.js` tự dùng nó khi không thấy Chrome hoặc Chrome không khởi động; `LITE=1` để chọn thẳng. Bề rộng chữ lúc đó là ước lượng, nên có lúc khắt khe hơn Chrome và không thấy được phông chữ thật.
- Có thể không được push thẳng lên `main` hay xóa nhánh (lỗi 403). `ship.sh` tự chuyển sang mỗi bài một PR rồi merge luôn (cần `gh`). Biết trước thì đặt `VIA=pr` cho khỏi mất lần thử đầu.

## Vòng lặp

| Bước | Lệnh |
| --- | --- |
| 1. Tìm bài chưa ai làm | `bash $K/next.sh easy 12` (hoặc `medium`, `hard`, `all`); thêm `desc` để lấy từ số lớn xuống khi người khác làm từ dưới lên |
| 2. Giữ chỗ | `bash $K/claim.sh 1408 1413 …` |
| 3. Đọc lời giải và test | `bash $K/peek.sh 1408 1413 …` |
| 4. Viết | `build/anim-src/NNNN.txt` theo [dạng gọn](short.md), hoặc thẳng `tools/anim/NNNN.js` |
| 5. Tạo trang, kiểm tra | `node $K/check.js 1408 1413 …` |
| 6. Xem ảnh | mở `build/anim-check/NNNN.png` của **từng bài** |
| 7. Đưa lên main | `bash $K/ship.sh 1408 "Lý do cách này đúng" 1413 "…"` |

Xong bước 7 thì quay lại bước 1 cho nhóm tiếp theo. Khi người dùng đã bảo làm hết thì làm liên tục, không dừng giữa chừng để hỏi.

**1–2. Giữ chỗ trước khi viết.** Nhánh `animation/NNNN` trên remote là dấu "đã có người làm". `claim.sh` xem cả nhánh lẫn animation đã có trên `main`, và chỉ in `claimed` khi chính lần push đó tạo ra nhánh. Dòng nào in `TAKEN` thì bỏ qua, không được làm. Chỉ giữ số bài sắp làm (6–12). Nếu phải dừng, làm nốt hoặc báo người dùng những nhánh còn giữ. Không xóa nhánh của người khác.

**3. Đọc kỹ.** `peek.sh` in đề, giới hạn và cách ngây thơ (lấy từ `book/problems/`), lời giải, rồi test. "Cách nghĩ" thường cho sẵn cái bẫy của part 1. Trong `tests.json`: phần `judge`, `types`, `design`, `$check` quyết định cách khai báo (xem bảng trong reference.md).

**5. Kiểm tra.** `check.js` chạy `build_anim.js` (mọi test của bài và 200 dữ liệu ngẫu nhiên), rồi phát mọi ví dụ ở cả hai ngôn ngữ, hai cỡ 360 và 1120 px, để tìm chữ tràn, chồng nhau, và lỗi trong `draw`. Phải ra `OK`. Còn `FAIL` thì sửa rồi chạy lại; sửa xong **luôn** chạy lại.

**6. Xem ảnh là bắt buộc.** Máy không thấy được mũi tên cắt ngang số, màu sai nghĩa, câu chữ sai, bước thừa. Cờ `--phone` cho ảnh cỡ điện thoại, `--sample=ten` cho ví dụ khác. Ảnh cao 1.100 px; câu chuyện dài hơn thì đặt `H=2000`.

**7. Đưa lên main.** `ship.sh` tạo cho mỗi bài một commit và một merge commit, rồi push **một lần, nguyên khối**: `main` nhận bài và các nhánh giữ chỗ bị xóa cùng lúc, hoặc không có gì thay đổi. Bị từ chối 403 thì script đi đường PR (xem Chuẩn bị). Có người push chen ngang thì script tự ghép lại trên `main` mới và thử lại (tối đa 8 lần). Không cần PR. Chỉ tin dòng `landed on main`; đọc nó cho từng bài.

- Tiêu đề commit do script viết từ `meta.json`. Câu trong ngoặc kép là một câu tiếng Anh nói vì sao cách giải đúng.
- Dòng ghi công: đặt `COAUTHOR="Claude Opus 5.6 <noreply@anthropic.com>"` theo đúng model đang chạy.
- Bài đã có trên main mà cần sửa: `bash $K/ship.sh --fix 1313 "What was wrong."` (không cần giữ chỗ).
- Script dùng index riêng, không đổi nhánh, nên chạy nền được trong lúc viết nhóm sau. Mỗi worktree chỉ chạy **một** `ship.sh` tại một thời điểm.

## Câu chuyện của một animation

Trường `part` của các bước phải đi đủ 0, 1, 2, 3, theo thứ tự:

| part | Nội dung | Thường mấy bước |
| --- | --- | --- |
| 0 Bài toán | Đề nói gì; rồi cho xem luôn đáp án của ví dụ | 2 |
| 1 Cái bẫy | Cách ngây thơ và vì sao nó hỏng (có con số thật); rồi ý tưởng then chốt | 2 |
| 2 Lời giải | Chạy thuật toán, mỗi quyết định một bước | 5–15 |
| 3 Kết quả | `["Đáp án", "Answer"]`, `["Chi phí", "Cost"]`, `["Điều nên nhớ", "What to remember"]` | 3 |

Quy ước chung (đo trên 2.130 bài đã có):

- Khoảng 10–18 bước, nên giữ dưới 25. Dài hơn thì gộp các bước giống nhau hoặc chọn ví dụ ngắn.
- 3 ví dụ: `main` luôn đứng đầu, thêm một trường hợp biên, một trường hợp khác tính chất. `random()` luôn cho dữ liệu hợp lệ và vừa màn hình.
- **Ví dụ chính phải làm lộ được cái bẫy.** Nếu cách ngây thơ cũng ra đúng đáp án thì đổi ví dụ. Đây là lỗi nội dung bị sửa nhiều nhất.
- Mỗi bước 1–2 câu ngắn. Tiêu đề nói điều vừa xảy ra ("5 > 3: bỏ bên phải"), không phải "Bước 4".
- Tiếng Việt viết `46.000` và `14,5`; tiếng Anh viết `46,000` và `14.5`. Số âm dùng dấu `−`. Tiếng Anh chú ý số ít, số nhiều.
- Màu giữ một nghĩa từ đầu tới cuối: `g2` là đúng/đáp án, `red` là sai/loại, `g1` là đang xét, `g0` là bình thường.
- `code`: Python rút gọn từ `solution.py`, dưới 10 dòng (trang ghi chú đúng như vậy). `lines` của mỗi bước tô các dòng vừa chạy. Các bài dùng giả mã song ngữ có sẵn thì để yên.
- "Điều nên nhớ": khi nào nhận ra dạng này, kèm số bài họ hàng nếu chắc chắn đúng.
- `record` phải tự kiểm: tính đáp án lần nữa bằng cách độc lập (vét cạn) và `throw` nếu lệch.

## Lỗi thường gặp

| Triệu chứng | Nguyên nhân và cách tránh |
| --- | --- |
| Trạng thái sai ở bước đầu của part 2 | Ảnh cho thấy kết quả lộ sớm (bài 0204 từng gạch hết bội số trước khi bắt đầu). Bước mở đầu phải vẽ đúng lúc chưa làm gì. |
| `parts out of order` | Thiếu part, hoặc đặt trường riêng của bước trùng tên `part`. |
| `needs both languages` | Một ô của cặp `[vi, en]` rỗng. |
| Lỗi có `undefined`, `NaN`, `[object` | Biến trống lọt vào câu chữ, thường ở ví dụ rỗng hoặc bước đầu, bước cuối. |
| `NO REPORT` | `draw` ném lỗi, hoặc máy quá tải nên trang tải không kịp. Script đã tự thử lại; vẫn còn thì là lỗi `draw`. Mọi bài đều bị thì thử `LITE=1`. |
| `out: …` ở 360px | Nhãn rộng hơn chỗ của nó. Kẹp x vào trong mép, rút ngắn chữ, chữ đầu tiên đặt y ≥ 12. |
| `overlap` ở 360px | Nhãn dưới các ô hẹp. Dùng từ ngắn hơn, đặt so le, hoặc co cỡ chữ theo ô. Kẹp nhãn vào mép có thể đẩy nó đè nhãn bên cạnh (đã xảy ra ở bài 1313). |
| `wider than box` | Co cỡ chữ theo độ dài: `Math.min(24, s * .48, (s - 4) / t.length * 1.7)`. |
| Mũi tên, cung cắt qua số | Máy không báo. Nâng cung lên trên ô, cho đường đi cạnh số, đặt đường ở layer 0. |
| Còn tô sáng từ bước trước | Bước kết quả phải bỏ `now`, `i`, `j`. |
| `&`, `<` mất hoặc hỏng câu | Chỉ `text` là HTML: viết `&amp;`, `&lt;`. `title`, `code` và chữ trong hình thì viết thường. |
| Bài nhận nhiều đáp án (`$check`) | Thêm `expected` và `raw`, xem reference.md. |
| Lỡ đưa lên bài còn lỗi | Do xem kết quả kiểm tra sau khi đã đẩy. `ship.sh` giờ từ chối phiên bản chưa qua `check.js`; đừng đi vòng qua nó. |
| Nhiều `animation.html` hiện ` M` trong `git status` | Chỉ khác kiểu xuống dòng (CRLF), `git diff` không thấy gì. Để yên. |
| Chạy `build_anim.js` không kèm số | Tạo lại cả 2.000 trang. Luôn kèm số bài. |
| Lệnh Bash quá dài trên Windows | Mỗi lệnh ghi tối đa ba file, hoặc dùng công cụ Write. |
| Push bị từ chối liên tục | `main` có lúc nhận một merge mỗi 20 giây. Đừng tự ghép tay; `ship.sh` tự làm lại. |
| Script đưa file thừa lên | Không dùng `git add .` hay `git commit -a`. `ship.sh` chỉ lấy hai file của mỗi bài và dừng nếu thấy file khác. |

## Làm nhanh mà không bỏ bước kiểm tra

Chậm nhất không phải là viết mà là chờ lần lượt: mỗi bài một lần push riêng từng mất gần một phút.

1. Làm theo nhóm 6 bài. Viết 3 file trong một lệnh, hai lệnh song song trong cùng một lượt.
2. Trong cùng lượt đó: đẩy nhóm **đã xem ảnh và đã OK** (chạy nền), viết nhóm hiện tại, `peek.sh` nhóm kế tiếp.
3. `check.js` nhận nhiều số một lần và tự chạy ba bài song song. Đừng mở thêm nhiều bản cùng lúc: máy quá tải sinh ra `NO REPORT` giả.
4. Đẩy cả nhóm bằng một lệnh `ship.sh` thay vì từng bài.
5. Phần lâu nhất còn lại là viết. Dùng [dạng gọn](short.md) khi hình là hàng ô, cột, bảng, cây, đồ thị.
6. Bắt đầu từ bài mẫu cùng dạng trong reference.md, chép `draw` rồi sửa. Đừng thiết kế lại từ đầu.
7. Đọc hết kết quả của lệnh chạy nền ở lượt kế tiếp: đủ dòng `landed`, không có `FAIL`.

## Soát lại các bài đã có

`node $K/check.js --audit` kiểm tra bố cục mọi trang (khoảng 25 phút, `JOBS=10` trên máy 16 nhân). Danh sách còn lỗi: [layout-issues.md](layout-issues.md).
