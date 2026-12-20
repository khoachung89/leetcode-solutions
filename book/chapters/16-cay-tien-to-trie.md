# Chương 16. Cây tiền tố (Trie)

Trie (cây tiền tố) là cây lưu một tập các chuỗi, trong đó mỗi cạnh mang một ký tự và mỗi đường đi từ gốc xuống một nút là một **tiền tố**. Các từ có chung phần đầu thì dùng chung một đoạn đường, nên câu hỏi "có từ nào bắt đầu bằng `abc` không?" được trả lời bằng cách đi đúng ba bước từ gốc, bất kể tập có bao nhiêu từ.

So với bảng băm, trie chậm hơn một chút khi chỉ cần tra một từ trọn vẹn, nhưng mạnh hơn hẳn khi câu hỏi xoay quanh **tiền tố**: tìm theo tiền tố, ký tự đại diện, hoặc tìm đồng thời nhiều từ trong một bảng chữ.

## Kiến thức nền

- **Cấu trúc nút:** mỗi nút giữ các con theo ký tự (mảng 26 phần tử cho chữ thường, hoặc bảng băm cho bảng chữ lớn) và một cờ "có từ kết thúc ở đây".
- **Chi phí:** thêm hoặc tìm một từ dài `L` mất O(L). Bộ nhớ tỉ lệ với tổng số ký tự của các từ, trừ phần tiền tố dùng chung.
- **Cờ kết thúc từ là bắt buộc:** nút ứng với `app` tồn tại khi đã thêm `apple`, nhưng `app` chưa chắc là một từ trong tập.
- **Duyệt sâu trên trie:** khi gặp ký tự đại diện, phải thử mọi nhánh con, tức là một phép DFS từ nút hiện tại.
- **Quay lui trên lưới:** cần nắm cách duyệt bốn hướng và đánh dấu ô đang dùng từ chương quay lui ([79. Word Search](09-quay-lui.md#p0079)).

## Các mẫu tư duy thường gặp

1. **Trie cơ bản: thêm, tìm từ, tìm tiền tố.** Ba thao tác cùng một vòng lặp đi xuống theo từng ký tự, chỉ khác điều kiện ở cuối ([208. Implement Trie (Prefix Tree)](#p0208)).
2. **Ký tự đại diện bằng DFS:** ký tự thường thì đi một nhánh, dấu `.` thì thử tất cả các nhánh ([211. Design Add and Search Words Data Structure](#p0211)).
3. **Trie dẫn đường cho quay lui:** gom mọi từ cần tìm vào một trie, rồi khi duyệt lưới chỉ đi tiếp nếu tiền tố hiện tại còn nằm trong trie. Một lần duyệt tìm được nhiều từ cùng lúc ([212. Word Search II](#p0212)).
4. **Cắt tỉa trie khi đã dùng xong:** xóa từ đã tìm thấy và các nhánh rỗng để lần duyệt sau không đi vào nữa ([212. Word Search II](#p0212)).
5. **Trie thay cho tập từ trong quy hoạch động:** khi kiểm tra "đoạn `s[i..j]` có phải một từ không" cho mọi `j`, đi dần trên trie thay vì cắt chuỗi rồi tra bảng băm ([139. Word Break](10-quy-hoach-dong.md#p0139)).

```mermaid
flowchart TD
  A{"Câu hỏi về chuỗi<br/>trong một tập từ"} -- "Chỉ tra từ trọn vẹn" --> B["Bảng băm là đủ"]
  A -- "Có tiền tố hoặc ký tự đại diện" --> C["Trie"]
  C --> D{"Có ký tự đại diện?"}
  D -- "Có" --> E["DFS trên trie<br/>thử mọi nhánh"]
  D -- "Không" --> F["Đi thẳng theo từng ký tự"]
  A -- "Tìm nhiều từ trong lưới" --> G["Trie + quay lui,<br/>cắt nhánh đã xong"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 208 | [Implement Trie (Prefix Tree)](#p0208) | Trung bình | Trie of child links with an end-of-word flag |
| 211 | [Design Add and Search Words Data Structure](#p0211) | Trung bình | Trie with depth-first search branching on wildcards |
| 212 | [Word Search II](#p0212) | Khó | Trie-guided backtracking with branch pruning |
| 386 | [Lexicographical Numbers](#p0386) | Trung bình | Iterative pre-order walk of the implicit digit trie |

---

## <a id="p0208"></a>208. Implement Trie (Prefix Tree)

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Design, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/implement-trie-prefix-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0208-implement-trie-prefix-tree/)

### Bài toán hỏi gì

Cài đặt cây tiền tố (trie) cho các từ chữ thường với ba thao tác: thêm một từ, kiểm tra một từ có được thêm đúng nguyên văn hay chưa, và kiểm tra có từ nào đã thêm bắt đầu bằng một tiền tố cho trước hay không.

### Cách nghĩ

- **Ngây thơ:** lưu các từ trong một tập hợp băm. `search` là O(L), nhưng `startsWith` phải duyệt mọi từ và so tiền tố, mất O(n·L).
- Có thể lưu thêm **mọi tiền tố** của mọi từ vào một tập khác: `startsWith` thành O(L), nhưng mỗi lần thêm từ phải tạo L chuỗi con, tốn O(L²) thời gian và bộ nhớ.
- **Câu hỏi then chốt:** các từ có chung tiền tố đang bị lưu lặp lại phần chung. Nếu **dùng chung** phần đó thì sao? Ta có một cây: mỗi cạnh là một chữ cái, mỗi đường đi từ gốc là một tiền tố. "apple" và "app" đi chung ba cạnh đầu.
- Đi theo một chuỗi từ gốc chỉ có hai kết cục: **gãy giữa đường** (không có từ nào bắt đầu như vậy) hoặc **dừng ở một nút**. Dừng được ở một nút đã đủ trả lời `startsWith`.
- Còn `search` cần thêm một thông tin: tại nút đó có **từ nào kết thúc** không? "app" có thể chỉ là một đoạn trên đường tới "apple" mà chưa từng được thêm. Vì vậy mỗi nút có thêm cờ `isWord`.

### Kiến thức cần có trước

- Cây và duyệt từ gốc xuống.
- Bảng băm hoặc mảng 26 phần tử để lưu con theo chữ cái ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Tiền tố chung của chuỗi ([14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014)).

### Ý tưởng và sơ đồ

Trie sau khi thêm "apple", "app" và "bat" (nút có dấu ★ là nơi một từ kết thúc):

```mermaid
flowchart TD
    R["gốc"] -- "a" --> A["a"]
    A -- "p" --> AP["ap"]
    AP -- "p" --> APP["app ★"]
    APP -- "l" --> APPL["appl"]
    APPL -- "e" --> APPLE["apple ★"]
    R -- "b" --> B["b"]
    B -- "a" --> BA["ba"]
    BA -- "t" --> BAT["bat ★"]
```

Ba thao tác đều dựa trên một bước "đi theo chuỗi":

```mermaid
flowchart LR
    W["walk(s): đi từ gốc theo từng chữ"] --> Q{"Gãy giữa đường?"}
    Q -- "Có" --> N["null"]
    Q -- "Không" --> X["nút cuối"]
    N --> SW1(["startsWith = false<br/>search = false"])
    X --> SW2(["startsWith = true"])
    X --> SE{"nút.isWord?"}
    SE -- "Có" --> T(["search = true"])
    SE -- "Không" --> F(["search = false"])
```

### Các bước giải

1. Mỗi nút gồm `children` (chữ cái → nút con; trong C# là mảng 26 phần tử) và cờ `isWord`.
2. `insert(word)`: đi từ gốc theo từng chữ, tạo nút con nếu chưa có; tới nút cuối thì bật `isWord`.
3. `walk(s)`: đi theo từng chữ của `s`, gặp con thiếu thì trả về null; đi hết thì trả về nút cuối.
4. `search(word)`: `walk(word)` khác null **và** có `isWord`.
5. `startsWith(prefix)`: `walk(prefix)` khác null.

### Độ phức tạp

- **Thời gian:** O(L) cho mỗi thao tác, L là độ dài từ hoặc tiền tố.
- **Bộ nhớ:** O(tổng số chữ cái đã thêm) nút trong trường hợp xấu nhất; các tiền tố chung chỉ tốn một lần.

### Sau bài này bạn nên biết

- Trie là cấu trúc chuẩn khi câu hỏi xoay quanh **tiền tố**: gợi ý tự động, từ điển, tìm nhiều từ trong lưới chữ.
- Luôn tách hai khái niệm "**có đường đi**" (là tiền tố) và "**có từ kết thúc ở đây**" (là từ). Quên cờ `isWord` là lỗi kinh điển.
- Chọn cách lưu con: mảng 26 phần tử nhanh và đơn giản khi bảng chữ cái nhỏ; bảng băm tiết kiệm hơn khi bảng chữ cái lớn hoặc cây thưa.
- Viết một hàm `walk` dùng chung giúp `search` và `startsWith` không lặp code.

### Bài nâng cao gợi ý

- [211. Design Add and Search Words Data Structure](#p0211): thêm ký tự đại diện `.`, biến bước đi theo chuỗi thành tìm kiếm theo chiều sâu.
- [212. Word Search II](#p0212): tìm nhiều từ trong lưới chữ; trie giúp cắt nhánh quay lui ngay khi tiền tố không tồn tại.
- [648. Replace Words](https://leetcode.com/problems/replace-words/): thay mỗi từ bằng gốc từ ngắn nhất, chỉ cần đi trie tới nút `isWord` đầu tiên.
- [1268. Search Suggestions System](https://leetcode.com/problems/search-suggestions-system/): gợi ý sản phẩm theo từng chữ gõ vào, ứng dụng trực tiếp của trie.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Hash Table, String, Trie)
- [211. Design Add and Search Words Data Structure](#p0211) (Design, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Hash Table, String, Trie)
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003) (Hash Table, String)
- [12. Integer to Roman](01-mang-va-bang-bam.md#p0012) (Hash Table, String)

---

## <a id="p0211"></a>211. Design Add and Search Words Data Structure

**Độ khó:** Trung bình · **Tag:** String, Depth-First Search, Design, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/design-add-and-search-words-data-structure/) · [Lời giải 4 ngôn ngữ](../../medium/0211-design-add-and-search-words-data-structure/)

### Bài toán hỏi gì

Thiết kế một cấu trúc lưu các từ chữ thường, có thao tác thêm từ và thao tác tìm theo **mẫu**: mẫu khớp một từ đã lưu nếu cùng độ dài và từng vị trí trùng chữ, trong đó dấu `.` khớp với bất kỳ chữ cái nào.

### Cách nghĩ

- **Ngây thơ:** lưu các từ trong danh sách (hoặc nhóm theo độ dài), mỗi lần tìm thì so mẫu với từng từ: O(n·L) mỗi truy vấn, chậm khi có nhiều từ.
- Nếu mẫu không có dấu chấm, đây chính là `search` của trie ([208. Implement Trie (Prefix Tree)](#p0208)): đi thẳng một đường từ gốc.
- **Câu hỏi then chốt:** dấu `.` thay đổi điều gì? Tại vị trí đó ta không biết đi cạnh nào, nên phải **thử mọi nút con**. "Thử mọi khả năng, khả năng nào thành công thì dừng" chính là **tìm kiếm theo chiều sâu (DFS)** / quay lui trên trie.
- Vì sao trie vẫn hiệu quả? Mỗi nhánh thử bị **cắt ngay** khi gặp một chữ cái không có cạnh tương ứng. Các từ có chung tiền tố được kiểm tra chung một lần, thay vì so từng từ riêng.
- Điều kiện thành công: đi hết mẫu **và** dừng ở một nút có `isWord`. Mẫu "b.." không khớp "ba" vì sai độ dài, và cũng không khớp nếu "bad" chưa từng được thêm dù có từ "badge".

### Kiến thức cần có trước

- Trie và cờ kết thúc từ ([208. Implement Trie (Prefix Tree)](#p0208)).
- Đệ quy và quay lui ([79. Word Search](09-quay-lui.md#p0079)).

### Ý tưởng và sơ đồ

Trie chứa "bad", "dad", "mad"; tìm mẫu `.ad`:

```mermaid
flowchart TD
    R["gốc"] -- "b" --> B["b"] -- "a" --> BA["ba"] -- "d" --> BAD["bad ★"]
    R -- "d" --> D["d"] -- "a" --> DA["da"] -- "d" --> DAD["dad ★"]
    R -- "m" --> M["m"] -- "a" --> MA["ma"] -- "d" --> MAD["mad ★"]
```

Ở vị trí 0 là `.`, nên DFS thử lần lượt các con `b`, `d`, `m`; ngay nhánh `b` đã đi được `a` rồi `d` tới nút ★, trả về true mà không cần xét hai nhánh còn lại.

Quyết định tại mỗi bước `dfs(node, i)`:

```mermaid
flowchart TD
    S["dfs(node, i)"] --> E{"i == độ dài mẫu?"}
    E -- "Có" --> W(["trả về node.isWord"])
    E -- "Không" --> C{"mẫu[i] là '.'?"}
    C -- "Có" --> ALL["thử dfs(con, i + 1) với mọi con<br/>có một nhánh đúng thì trả về true"]
    C -- "Không" --> ONE{"có con ứng với mẫu[i]?"}
    ONE -- "Không" --> F(["trả về false"])
    ONE -- "Có" --> NX["dfs(con đó, i + 1)"]
```

### Các bước giải

1. `addWord(word)`: chèn vào trie giống [208. Implement Trie (Prefix Tree)](#p0208), bật `isWord` ở nút cuối.
2. `search(word)`: gọi `dfs(root, 0)` với:
   - hết mẫu → trả về `node.isWord`;
   - gặp `.` → thử mọi nút con, trả về true nếu một nhánh thành công;
   - gặp chữ cái → đi theo con tương ứng, thiếu thì trả về false.

### Độ phức tạp

- **Thời gian:** `addWord` là O(L). `search` không có dấu chấm là O(L); có d dấu chấm thì xấu nhất O(26^d · L), nhưng luôn bị chặn bởi kích thước trie.
- **Bộ nhớ:** O(tổng số chữ cái đã thêm) cho trie, cộng O(L) độ sâu đệ quy.

### Sau bài này bạn nên biết

- Ký tự đại diện biến "đi một đường" thành "**rẽ nhánh**": trie + DFS là cách kết hợp tự nhiên, trie lo cắt nhánh, DFS lo thử các khả năng.
- Dừng sớm: trả về true ngay khi một nhánh thành công, không duyệt tiếp.
- Đừng quên kiểm tra `isWord` khi hết mẫu; đi hết mẫu chỉ chứng tỏ đó là tiền tố.
- Một cách tăng tốc đơn giản: nhóm theo độ dài hoặc lưu độ dài lớn nhất, loại ngay các mẫu dài hơn mọi từ.

### Bài nâng cao gợi ý

- [212. Word Search II](#p0212): DFS trên lưới chữ kết hợp trie để tìm nhiều từ cùng lúc.
- [676. Implement Magic Dictionary](https://leetcode.com/problems/implement-magic-dictionary/): tìm từ khác đúng một ký tự, cũng là DFS trên trie với một "lần sai" được phép.
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044): khớp mẫu có `?` và `*`; khi `*` khớp chuỗi dài tùy ý thì cần quy hoạch động thay vì trie.

### Bài liên quan (cùng tag)

- [208. Implement Trie (Prefix Tree)](#p0208) (Design, String, Trie)
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Depth-First Search, Design, String)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (String, Trie)
- [79. Word Search](09-quay-lui.md#p0079) (Depth-First Search, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (String, Trie)

---

## <a id="p0212"></a>212. Word Search II

**Độ khó:** Khó · **Tag:** Array, String, Backtracking, Trie, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/word-search-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0212-word-search-ii/)

### Bài toán hỏi gì

Cho một lưới chữ cái và một danh sách từ. Trả về mọi từ có thể đánh vần bằng một đường đi qua các ô kề nhau theo bốn hướng, không dùng lại ô nào trong cùng một từ. Thứ tự kết quả không quan trọng.

### Cách nghĩ

- **Ngây thơ:** chạy lời giải [79. Word Search](09-quay-lui.md#p0079) cho từng từ. Với `W` từ, mỗi lần tìm kiếm quay lui trên toàn lưới, tổng chi phí nhân lên theo `W`. Khi danh sách có hàng nghìn từ dùng chung tiền tố (`oath`, `oat`, `oak`...), ta đi đi lại lại đúng những đường như nhau trên lưới.
- **Câu hỏi mở khóa:** *thay vì hỏi "từ này có trên lưới không" cho từng từ, sao không hỏi "đường đi hiện tại có còn là tiền tố của **bất kỳ** từ nào không"?* Nếu không, cắt ngay. Câu hỏi "đây có phải tiền tố của một từ trong tập không" chính là việc **trie** (cây tiền tố) làm tốt nhất: mỗi bước đi trên lưới tương ứng một bước đi xuống trie, tra cứu O(1).
- Vậy ta đảo vai: **duyệt lưới một lần, dẫn đường bằng trie**. Mọi từ có chung tiền tố chia sẻ cùng một nhánh tìm kiếm.
- **Hai lần tỉa làm bài chạy kịp:**
  - Tìm được từ nào thì **xóa nó khỏi nút** (đặt `word = null`) để không báo trùng và để nút có cơ hội trở nên "trống".
  - Khi quay lui, nếu nút con không còn con và không còn từ, **cắt nó khỏi trie**. Những lần tìm kiếm sau sẽ không bao giờ đi vào nhánh đã khai thác hết. Với các test đối kháng (lưới toàn chữ `a`), lần tỉa này là khác biệt giữa qua và quá thời gian.
- Đánh dấu ô đang dùng bằng cách ghi đè ký tự rồi khôi phục khi quay lui, giống [79. Word Search](09-quay-lui.md#p0079).

### Kiến thức cần có trước

- Quay lui trên lưới: [79. Word Search](09-quay-lui.md#p0079) (đánh dấu và khôi phục ô).
- Trie: [208. Implement Trie (Prefix Tree)](#p0208).
- Đệ quy và khuôn chọn → khám phá → hoàn tác ([17. Letter Combinations of a Phone Number](09-quay-lui.md#p0017)).

### Ý tưởng và sơ đồ

Trie của `["oath", "oat", "eat"]`; mỗi bước trên lưới đi xuống một cạnh của trie:

```mermaid
flowchart TD
    R(("gốc")) --> O["o"]
    R --> E["e"]
    O --> OA["a"]
    OA --> OAT["t: từ 'oat'"]
    OAT --> OATH["h: từ 'oath'"]
    E --> EA["a"]
    EA --> EAT["t: từ 'eat'"]
```

Một lời gọi `dfs(r, c, cha)`:

```mermaid
flowchart TD
    A["nút = cha.con[board[r][c]]"] --> W{"nút có từ?"}
    W -- "Có" --> F["Ghi nhận từ<br/>nút.word = null"]
    W -- "Không" --> M
    F --> M["Đánh dấu ô đang dùng"]
    M --> N["Với mỗi ô kề có chữ<br/>nằm trong nút.con: đệ quy"]
    N --> U["Khôi phục ô"]
    U --> P{"nút không còn con<br/>và không còn từ?"}
    P -- "Có" --> X["Xóa nút khỏi cha (tỉa)"]
    P -- "Không" --> Y(["Quay về"])
    X --> Y
```

Điều kiện "chữ kề nằm trong `nút.con`" vừa là kiểm tra tiền tố vừa tự loại ô đã đánh dấu (ký tự đánh dấu không có trong trie).

### Các bước giải

1. Chèn mọi từ vào trie, lưu nguyên từ tại nút cuối.
2. Với mỗi ô có chữ là con của gốc, gọi DFS với gốc làm nút cha.
3. Trong DFS: đi xuống nút con theo chữ của ô; nếu nút có từ thì ghi nhận rồi xóa từ.
4. Đánh dấu ô, đệ quy sang các ô kề có chữ là con của nút hiện tại, khôi phục ô.
5. Nếu nút con trống (không con, không từ), xóa nó khỏi cha.
6. Trả về danh sách từ đã ghi nhận.

### Độ phức tạp

- **Thời gian:** xấu nhất O(R·C·4·3^(L-1)) với `L` là độ dài từ dài nhất (bước đầu 4 hướng, các bước sau tối đa 3 vì không quay lại ô vừa đi); xây trie mất O(tổng số ký tự). Nhờ tỉa, thực tế nhanh hơn nhiều.
- **Bộ nhớ:** O(tổng số ký tự) cho trie, O(L) cho ngăn xếp đệ quy.

### Sau bài này bạn nên biết

- **Nhiều mẫu, một văn bản:** khi phải tìm nhiều từ cùng lúc, gộp chúng vào trie rồi duyệt văn bản/lưới một lần.
- Lưu **nguyên từ** tại nút cuối giúp khỏi phải dựng lại chuỗi từ đường đi.
- **Tỉa trie động** (xóa từ đã tìm, xóa nút rỗng) là tối ưu then chốt; thiếu nó, lưới lặp chữ sẽ bùng nổ.
- Không trả về sớm khi tìm thấy một từ: từ dài hơn có thể đi tiếp qua cùng nút (`oat` rồi `oath`).

### Bài nâng cao gợi ý

- [211. Design Add and Search Words Data Structure](#p0211): trie kết hợp tìm kiếm với ký tự đại diện, cùng tư duy "đi xuống trie theo từng bước".
- [472. Concatenated Words](https://leetcode.com/problems/concatenated-words/): dùng trie hoặc tập hợp để tách một từ thành các từ khác trong danh sách.
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336): trie trên chuỗi đảo ngược để ghép cặp nhanh.

### Bài liên quan (cùng tag)

- [79. Word Search](09-quay-lui.md#p0079) (Array, Backtracking, Matrix, String)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Backtracking, String, Trie)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String, Trie)
- [37. Sudoku Solver](09-quay-lui.md#p0037) (Array, Backtracking, Matrix)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, String, Trie)

---

## <a id="p0386"></a>386. Lexicographical Numbers

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographical-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/0386-lexicographical-numbers/)

### Bài toán hỏi gì

Liệt kê các số từ 1 đến `n` theo **thứ tự từ điển** của chuỗi chữ số (ví dụ `10` đứng trước `2`). Yêu cầu O(n) thời gian và O(1) bộ nhớ phụ ngoài kết quả.

### Cách nghĩ

- **Ngây thơ:** đổi mọi số thành chuỗi rồi sắp xếp. O(n log n) và tốn bộ nhớ cho các chuỗi, không đạt yêu cầu.
- **Câu hỏi mở khóa:** *"Thứ tự từ điển trông như thế nào nếu vẽ ra?"*. Hãy xếp các số vào một **cây tiền tố (trie) của chữ số**: số `1` có con `10..19`, số `10` có con `100..109`, v.v. Thứ tự từ điển chính là **duyệt tiền thứ tự (pre-order DFS)** cây này, chỉ giữ các nút `<= n`.
- DFS đệ quy dễ viết nhưng tốn ngăn xếp. Để đạt O(1) bộ nhớ, ta tính **nút kế tiếp** trực tiếp từ nút hiện tại:
  - nếu `cur * 10 <= n`: đi xuống con đầu tiên `cur * 10`;
  - nếu không: sang **anh em kế tiếp** `cur + 1`. Nhưng nếu `cur` tận cùng bằng 9 (không còn anh em) hoặc `cur + 1 > n` (anh em vượt phạm vi), phải **leo lên cha** bằng `cur //= 10` cho đến khi có anh em hợp lệ.
- Cây không cần dựng ra: nó **ẩn** trong phép nhân/chia 10.

### Kiến thức cần có trước

- Cây tiền tố (trie) ([208. Implement Trie (Prefix Tree)](#p0208)).
- Duyệt cây tiền thứ tự ([144. Binary Tree Preorder Traversal](13-cay-nhi-phan.md#p0144)).
- Thứ tự từ điển của chuỗi.

### Ý tưởng và sơ đồ

Cây chữ số với `n = 13` (chỉ vẽ các nút `<= 13`):

```mermaid
flowchart TD
    R["gốc"] --> N1["1"]
    R --> N2["2"]
    R --> N3["3 ... 9"]
    N1 --> N10["10"]
    N1 --> N11["11"]
    N1 --> N12["12"]
    N1 --> N13["13"]
```

Duyệt tiền thứ tự cho `1, 10, 11, 12, 13, 2, 3, ..., 9`. Quy tắc tìm nút kế tiếp:

```mermaid
flowchart TD
    A["Ghi cur vào kết quả"] --> Q{"cur * 10 <= n?"}
    Q -- "Có" --> D["cur = cur * 10<br/>(xuống con đầu)"]
    Q -- "Không" --> W{"cur tận cùng 9<br/>hoặc cur + 1 > n?"}
    W -- "Có" --> U["cur = cur / 10<br/>(leo lên cha)"] --> W
    W -- "Không" --> S["cur = cur + 1<br/>(sang anh em)"]
    D --> A
    S --> A
```

Ví dụ tại `cur = 13` với `n = 13`: `130 > 13`, và `14 > 13` nên leo lên `1`; `1` không tận cùng 9 và `2 <= 13`, nên sang `2`.

### Các bước giải

1. Đặt `cur = 1`; lặp đúng `n` lần.
2. Thêm `cur` vào kết quả.
3. Nếu `cur * 10 <= n` thì `cur *= 10`.
4. Ngược lại, khi `cur % 10 == 9` hoặc `cur + 1 > n` thì `cur //= 10`; sau đó `cur += 1`.

### Độ phức tạp

- **Thời gian:** O(n). Mỗi bước leo lên "trả lại" một bước đi xuống trước đó, nên tổng số bước là tuyến tính.
- **Bộ nhớ:** O(1) ngoài danh sách kết quả.

### Sau bài này bạn nên biết

- **Thứ tự từ điển = duyệt tiền thứ tự cây tiền tố.** Nhận ra điều này là chìa khóa cho cả họ bài "số thứ k theo từ điển".
- Cây có quy luật (con của `x` là `10x..10x+9`) không cần dựng; điều hướng bằng số học là đủ.
- Chuyển DFS đệ quy thành vòng lặp bằng cách tính trực tiếp "nút kế tiếp" khi cấu trúc cây cho phép.
- Cẩn thận điều kiện leo lên: phải kiểm tra cả "tận cùng 9" lẫn "vượt n".

### Bài nâng cao gợi ý

- [440. K-th Smallest in Lexicographical Order](https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/): cùng cây nhưng `n` tới 10⁹, phải đếm kích thước cây con để nhảy cóc.
- [208. Implement Trie (Prefix Tree)](#p0208): dựng trie thật, nền tảng cho tư duy cây tiền tố.
- [144. Binary Tree Preorder Traversal](13-cay-nhi-phan.md#p0144): duyệt tiền thứ tự bằng vòng lặp trên cây nhị phân.

### Bài liên quan (cùng tag)

- [211. Design Add and Search Words Data Structure](#p0211) (Depth-First Search, Trie)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Trie)
- [79. Word Search](09-quay-lui.md#p0079) (Depth-First Search)
- [94. Binary Tree Inorder Traversal](13-cay-nhi-phan.md#p0094) (Depth-First Search)
- [98. Validate Binary Search Tree](13-cay-nhi-phan.md#p0098) (Depth-First Search)
- [99. Recover Binary Search Tree](13-cay-nhi-phan.md#p0099) (Depth-First Search)
