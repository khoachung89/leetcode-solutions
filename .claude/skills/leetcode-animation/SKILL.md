---
name: leetcode-animation
description: Quy trình làm animation từng bước (song ngữ Việt/Anh) cho các bài LeetCode trong repo này, từ giữ chỗ bằng nhánh animation/NNNN, viết tools/anim/NNNN.js, kiểm tra, tới đưa lên main và xóa nhánh. Use whenever asked to create, continue, fix, check or publish LeetCode problem animations in this repository (tools/anim, animation.html), one or many, or to pick the next problem without one.
---

# Làm animation cho bài LeetCode

Mỗi bài gồm đúng hai file: `tools/anim/NNNN.js` (viết tay) và `<độ khó>/NNNN-*/animation.html` (do công cụ tạo, không sửa tay). **Không** build lại README, `book/`, cũng không đụng file nào khác: nhiều agent cùng đẩy lên `main`, sửa file chung là xung đột.

Trước khi viết hình vẽ, đọc [reference.md](reference.md): API của bút vẽ, bài mẫu theo từng dạng, công thức bố cục.

Mọi lệnh chạy bằng Bash (Git Bash trên Windows) từ thư mục gốc của chỗ làm. Đặt `K=.claude/skills/leetcode-animation/scripts`.

## Chuẩn bị: một lệnh cho mọi máy

```bash
bash .claude/skills/leetcode-animation/scripts/setup.sh
```

Chạy đầu mỗi phiên; chạy lại lúc nào cũng được. Nó nhận ra máy, chuẩn bị phần còn thiếu (chỉ trong `build/`), cập nhật theo `main`, rồi in ra cách làm việc. Có dòng `STOP` thì xử lý dòng đó trước. Lần đầu trên Windows mất khoảng 1,5 phút vì phải chép hơn 3.000 thư mục bài, nên đặt timeout ít nhất 3 phút. Sau đó `cd` tới chỗ ghi ở dòng cuối `go on in:` và chạy **mọi** lệnh từ đó.

Các script tự chọn theo bảng này, dòng nào khớp trước thì theo dòng đó. Không cần đặt biến hay sửa lệnh theo máy:

| Việc | Nếu | Thì |
| --- | --- | --- |
| Chỗ làm | Máy cloud (`CLAUDE_CODE_REMOTE=true`, như Duet hay Claude Code trên web) | Làm ngay trong bản sao đó |
| | Đang ở trong một worktree phụ | Làm ngay ở đó |
| | Máy của người dùng (Windows, Mac, Linux), đang ở checkout chính | Tạo và dùng `build/worktrees/animation`, không đụng checkout chính. Nhiều agent cùng máy: `setup.sh <tên>` cho mỗi agent một chỗ |
| Kiểm tra trang | `LITE=1` hoặc `LITE=0` | Không dùng trình duyệt, hoặc dùng Chrome |
| | Không tìm thấy Chrome hay Edge | Không dùng trình duyệt (`lite.js`) |
| | Có Chrome nhưng không khởi động được | Như trên, và nhớ trong 6 giờ |
| | Còn lại (thường là Windows) | Chrome. Nằm chỗ lạ thì đặt `CHROME` |
| Đưa lên `main` | `VIA=pr` hoặc `VIA=direct` | Theo đúng cách đó |
| | Máy cloud | Mỗi bài một PR rồi merge luôn (cần `gh`) |
| | Lần trước push bị từ chối 403 | Như trên |
| | Còn lại (thường là Windows) | Push thẳng một lần; bị 403 thì chuyển sang PR và nhớ lại |

Cần Node và Git Bash (có sẵn cùng Git trên Windows). Không cần Python; `gh` chỉ cần khi đi đường PR. Kiểm tra không dùng trình duyệt thì bề rộng chữ là ước lượng: có lúc khắt khe hơn Chrome, và không thấy phông chữ thật.

## Vòng lặp

| Bước | Lệnh |
| --- | --- |
| 1. Tìm bài chưa ai làm | `bash $K/next.sh easy 12` (hoặc `medium`, `hard`, `all`); thêm `desc` để lấy từ số lớn xuống khi người khác làm từ dưới lên |
| 2. Giữ chỗ | `bash $K/claim.sh 1408 1413 …` |
| 3. Đọc lời giải và test | `bash $K/peek.sh 1408 1413 …` |
| 4. Viết | `build/anim-src/NNNN.txt` theo [dạng gọn](short.md), hoặc thẳng `tools/anim/NNNN.js` |
| 5. Tạo trang, kiểm tra | `node $K/check.js 1408 1413 …` |
| 6. Xem ảnh | mở `build/anim-check/NNNN.png`, `NNNN-2.png`… của **từng bài** |
| 7. Đưa lên main | `bash $K/ship.sh 1408 "Lý do cách này đúng" 1413 "…"` |

Xong bước 7 thì quay lại bước 1 cho nhóm tiếp theo. Khi người dùng đã bảo làm hết thì làm liên tục, không dừng giữa chừng để hỏi.

**1–2. Giữ chỗ trước khi viết.** Nhánh `animation/NNNN` trên remote là dấu "đã có người làm". `claim.sh` xem cả nhánh lẫn animation đã có trên `main`, và chỉ in `claimed` khi chính lần push đó tạo ra nhánh. Dòng nào in `TAKEN` thì bỏ qua, không được làm. Chỉ giữ số bài sắp làm (6–12). Nếu phải dừng, làm nốt hoặc báo người dùng những nhánh còn giữ. Không xóa nhánh của người khác.

**3. Đọc kỹ.** `peek.sh` in đề, giới hạn và cách ngây thơ (lấy từ `book/problems/`), lời giải, rồi test. "Cách nghĩ" thường cho sẵn cái bẫy của part 1. Trong `tests.json`: phần `judge`, `types`, `design`, `$check` quyết định cách khai báo (xem bảng trong reference.md).

**5. Kiểm tra.** `check.js` chạy `build_anim.js` (mọi test của bài và 200 dữ liệu ngẫu nhiên), rồi phát mọi ví dụ ở cả hai ngôn ngữ, hai cỡ 360 và 1120 px, để tìm chữ tràn, chồng nhau, và lỗi trong `draw`. Phải ra `OK`. Còn `FAIL` thì sửa rồi chạy lại; sửa xong **luôn** chạy lại.

**6. Xem ảnh là bắt buộc.** Máy không thấy được mũi tên cắt ngang số, màu sai nghĩa, câu chữ sai, bước thừa. Ảnh vẽ cỡ điện thoại, đúng kích thước thật; với Chrome mỗi ảnh có 9 bước, bước 10 trở đi nằm ở `NNNN-2.png`, nên phải mở **hết** các ảnh mà dòng `OK` nêu. `--desk` cho bản màn hình rộng (bị thu còn một phần ba, chỉ để xem bố cục chung), `--sample=ten` cho ví dụ khác. Hình quá cao bị cắt thì đặt `H=2400`. Kiểm tra không dùng trình duyệt thì một ảnh có đủ mọi bước.

Soát từng ảnh theo danh sách này (cả năm lỗi đều từng lọt qua máy trong một nhóm 6 bài đã `OK`): đường kẻ có cắt chữ hay chui sau ô khác không; bước 1–3 có lộ hình chưa được giải thích không; bước kết quả có còn đủ số liệu không; chú thích màu có tả đúng thứ đang vẽ không; con số có đọc nhầm được không.

**7. Đưa lên main.** `ship.sh` tạo cho mỗi bài một commit và một merge commit, rồi push **một lần, nguyên khối**: `main` nhận bài và các nhánh giữ chỗ bị xóa cùng lúc, hoặc không có gì thay đổi. Có người push chen ngang thì script tự ghép lại trên `main` mới và thử lại (tối đa 8 lần). Trên máy đi đường PR (xem Chuẩn bị) thì mỗi bài là một PR được merge ngay. Chỉ tin dòng `landed on main`; đọc nó cho từng bài.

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
| `NO REPORT` | `draw` ném lỗi, hoặc máy quá tải nên trang tải không kịp. Script đã tự thử lại; vẫn còn thì là lỗi `draw`. Mọi bài đều bị thì Chrome có vấn đề: chạy `setup.sh` rồi thử `LITE=1`. |
| `out: …` ở 360px | Nhãn rộng hơn chỗ của nó. Kẹp x vào trong mép, rút ngắn chữ, chữ đầu tiên đặt y ≥ 12. |
| `overlap` ở 360px | Nhãn dưới các ô hẹp. Dùng từ ngắn hơn, đặt so le, hoặc co cỡ chữ theo ô. Kẹp nhãn vào mép có thể đẩy nó đè nhãn bên cạnh (đã xảy ra ở bài 1313). |
| `wider than box` | Co cỡ chữ theo độ dài: `Math.min(24, s * .48, (s - 4) / t.length * 1.7)`. |
| Mũi tên, cung cắt qua số | Máy không báo. Nâng cung lên trên ô, cho đường đi cạnh số, đặt đường ở layer 0. |
| Mũi tên dọc chui sau một nút ở giữa | Hai đầu cùng cột thì thêm `bend` lớn hơn bán kính nút (bài 0143 dùng 36). |
| Hai con trỏ cùng một ô (slow và fast lúc đầu) | Đường của nhãn dưới cắt qua nhãn trên. Đặt một nhãn **trên** ô, một nhãn **dưới** ô, thay vì chồng hai `g.tag`. |
| Bảng hay lưới trống trơn ở ba bước kết quả | `end` nhận trạng thái ban đầu. Truyền cho nó trạng thái **cuối cùng** của lời giải. |
| `put 1,10` bị đọc thành số thập phân | Lời gọi hàm viết đủ ngoặc và dấu cách: `put(1, 10)`. |
| `NOTE: the font Literata did not load` | Mạng chậm nên chữ được đo bằng Georgia, dấu tiếng Việt trong ảnh bị tách rời. Trang không sai; chạy lại khi có mạng. |
| `NO REPORT` ở mọi ví dụ của một bài, dù máy rảnh | Thường do `draw` gọi `num`, `numE` (chỉ có trong `record`). Tính sẵn chuỗi rồi đưa qua `ret`, ví dụ `big: [num(x), numE(x)]`. |
| Tô màu sai ô mà máy vẫn `OK` | Hàm tô của `cells`, `chips` nhận `(v, i)`: giá trị trước, chỉ số sau. Truyền thẳng một hàm `(i) => …` là lấy nhầm giá trị làm chỉ số (bài 1566). |
| `overlap: 2 / 2`, mọi ô đều bị | Ô gốc và bản sao di chuyển còn nằm chồng nhau. Chỉ vẽ ô gốc sau khi bản sao đã rời đi (bài 1636). |
| Nhãn trơ trọi, bên dưới không có gì | Chỉ vẽ nhãn khi phần nó gọi tên đang hiện (bài 1629, 1640). |
| `ship.sh` bị ngắt vì quá thời gian | Nhóm trên 12 bài có thể lâu hơn 2 phút: chạy nền, ghi ra log. Bị ngắt thì xem `origin/main` và các nhánh giữ chỗ trước, chưa lên thì chạy lại đúng lệnh đó. |
| Còn tô sáng từ bước trước | Bước kết quả phải bỏ `now`, `i`, `j`. |
| `&`, `<` mất hoặc hỏng câu | Chỉ `text` là HTML: viết `&amp;`, `&lt;`. `title`, `code` và chữ trong hình thì viết thường. |
| Bài nhận nhiều đáp án (`$check`) | Thêm `expected` và `raw`, xem reference.md. |
| Lỡ đưa lên bài còn lỗi | Do xem kết quả kiểm tra sau khi đã đẩy. `ship.sh` giờ từ chối phiên bản chưa qua `check.js`; đừng đi vòng qua nó. |
| Nhiều `animation.html` hiện ` M` trong `git status` | Chỉ khác kiểu xuống dòng (CRLF), `git diff` không thấy gì. Để yên. |
| Chạy `build_anim.js` không kèm số | Tạo lại cả 2.000 trang. Luôn kèm số bài. |
| Lệnh Bash quá dài trên Windows | Mỗi lệnh ghi tối đa ba file, hoặc dùng công cụ Write. |
| `git checkout` hay `merge` báo file chưa theo dõi bị ghi đè | Bản nháp của bài đã lên main còn nằm lại. Chạy `setup.sh`: nó chỉ xóa bản nào giống hệt trên main. |
| Push bị từ chối liên tục | `main` có lúc nhận một merge mỗi 20 giây. Đừng tự ghép tay; `ship.sh` tự làm lại. |
| Script đưa file thừa lên | Không dùng `git add .` hay `git commit -a`. `ship.sh` chỉ lấy hai file của mỗi bài và dừng nếu thấy file khác. |

## Làm nhanh mà không bỏ bước kiểm tra

Đo trên máy cloud với nhóm 6 bài (0187–0201): 217 giây, tức 36 giây một bài; viết 160 giây, kiểm tra 5 giây, đưa lên 31 giây. Làm lẻ từng bài thì khoảng một phút.

1. Làm theo nhóm 6 bài. Viết 3 file trong một lệnh, hai lệnh song song trong cùng một lượt.
2. Trong cùng lượt đó: đẩy nhóm **đã xem ảnh và đã OK** (chạy nền), viết nhóm hiện tại, `peek.sh` nhóm kế tiếp.
3. `check.js` nhận nhiều số một lần và tự chạy ba bài song song. Đừng mở thêm nhiều bản cùng lúc: máy quá tải sinh ra `NO REPORT` giả.
4. Đẩy cả nhóm bằng một lệnh `ship.sh` thay vì từng bài.
5. Phần lâu nhất còn lại là viết. Dùng [dạng gọn](short.md) khi hình là hàng ô, cột, bảng, cây, đồ thị.
6. Bắt đầu từ bài mẫu cùng dạng trong reference.md, chép `draw` rồi sửa. Đừng thiết kế lại từ đầu.
7. Sau khi `ship.sh` xong, `git status` vẫn hiện `??` các file vừa đưa lên. Bình thường: chạy lại `setup.sh` là sạch.
8. Đọc hết kết quả của lệnh chạy nền ở lượt kế tiếp: đủ dòng `landed`, không có `FAIL`.

## Soát lại các bài đã có

`node $K/check.js --audit` kiểm tra bố cục mọi trang (khoảng 25 phút, `JOBS=10` trên máy 16 nhân). Danh sách còn lỗi: [layout-issues.md](layout-issues.md).
