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
| 208 | [Implement Trie (Prefix Tree)](#p0208) · [▶ Hoạt hình](../../medium/0208-implement-trie-prefix-tree/animation.html) | Trung bình | Trie of child links with an end-of-word flag |
| 211 | [Design Add and Search Words Data Structure](#p0211) · [▶ Hoạt hình](../../medium/0211-design-add-and-search-words-data-structure/animation.html) | Trung bình | Trie with depth-first search branching on wildcards |
| 212 | [Word Search II](#p0212) · [▶ Hoạt hình](../../hard/0212-word-search-ii/animation.html) | Khó | Trie-guided backtracking with branch pruning |
| 386 | [Lexicographical Numbers](#p0386) · [▶ Hoạt hình](../../medium/0386-lexicographical-numbers/animation.html) | Trung bình | Iterative pre-order walk of the implicit digit trie |
| 421 | [Maximum XOR of Two Numbers in an Array](#p0421) · [▶ Hoạt hình](../../medium/0421-maximum-xor-of-two-numbers-in-an-array/animation.html) | Trung bình | Greedy bit by bit with a hash set of prefixes |
| 440 | [K-th Smallest in Lexicographical Order](#p0440) · [▶ Hoạt hình](../../hard/0440-k-th-smallest-in-lexicographical-order/animation.html) | Khó | Walk an implicit denary trie, skipping whole subtrees by size |
| 472 | [Concatenated Words](#p0472) · [▶ Hoạt hình](../../hard/0472-concatenated-words/animation.html) | Khó | Sort by length, then word-break DP against shorter words |
| 648 | [Replace Words](#p0648) · [▶ Hoạt hình](../../medium/0648-replace-words/animation.html) | Trung bình | Trie lookup of the shortest prefix |
| 676 | [Implement Magic Dictionary](#p0676) · [▶ Hoạt hình](../../medium/0676-implement-magic-dictionary/animation.html) | Trung bình | Wildcard pattern counts in a hash map |
| 677 | [Map Sum Pairs](#p0677) · [▶ Hoạt hình](../../medium/0677-map-sum-pairs/animation.html) | Trung bình | Trie with prefix sums updated by the change in value |
| 720 | [Longest Word in Dictionary](#p0720) · [▶ Hoạt hình](../../medium/0720-longest-word-in-dictionary/animation.html) | Trung bình | Sorting with a set of buildable prefixes |
| 745 | [Prefix and Suffix Search](#p0745) · [▶ Hoạt hình](../../hard/0745-prefix-and-suffix-search/animation.html) | Khó | Hash map of every prefix#suffix pair |
| 820 | [Short Encoding of Words](#p0820) · [▶ Hoạt hình](../../medium/0820-short-encoding-of-words/animation.html) | Trung bình | Hash set: drop every word that is a proper suffix of another |
| 1032 | [Stream of Characters](#p1032) · [▶ Hoạt hình](../../hard/1032-stream-of-characters/animation.html) | Khó | Trie of reversed words, walked from the newest letter |
| 1268 | [Search Suggestions System](#p1268) · [▶ Hoạt hình](../../medium/1268-search-suggestions-system/animation.html) | Trung bình | Sort, then lower-bound binary search per prefix |
| 1707 | [Maximum XOR With an Element From Array](#p1707) · [▶ Hoạt hình](../../hard/1707-maximum-xor-with-an-element-from-array/animation.html) | Khó | Offline queries sorted by limit + binary trie, greedy from the top bit |
| 1803 | [Count Pairs With XOR in a Range](#p1803) · [▶ Hoạt hình](../../hard/1803-count-pairs-with-xor-in-a-range/animation.html) | Khó | Binary trie counting pairs with XOR below a limit |
| 1938 | [Maximum Genetic Difference Query](#p1938) · [▶ Hoạt hình](../../hard/1938-maximum-genetic-difference-query/animation.html) | Khó | Offline DFS with a binary trie that holds the root-to-node path |
| 1948 | [Delete Duplicate Folders in System](#p1948) · [▶ Hoạt hình](../../hard/1948-delete-duplicate-folders-in-system/animation.html) | Khó | Trie plus canonical subtree ids (sorted child signatures) counted in a hash map |
| 2227 | [Encrypt and Decrypt Strings](#p2227) · [▶ Hoạt hình](../../hard/2227-encrypt-and-decrypt-strings/animation.html) | Khó | Encrypt the dictionary up front and count the results |
| 2261 | [K Divisible Elements Subarrays](#p2261) · [▶ Hoạt hình](../../medium/2261-k-divisible-elements-subarrays/animation.html) | Trung bình | Trie of subarrays: count new nodes while extending each start |
| 2416 | [Sum of Prefix Scores of Strings](#p2416) · [▶ Hoạt hình](../../hard/2416-sum-of-prefix-scores-of-strings/animation.html) | Khó | Trie with a pass-through counter on every node |
| 2935 | [Maximum Strong Pair XOR II](#p2935) · [▶ Hoạt hình](../../hard/2935-maximum-strong-pair-xor-ii/animation.html) | Khó | Sorted sliding window with a binary trie that supports deletion |
| 3042 | [Count Prefix and Suffix Pairs I](#p3042) · [▶ Hoạt hình](../../easy/3042-count-prefix-and-suffix-pairs-i/animation.html) | Dễ | Check every pair |
| 3045 | [Count Prefix and Suffix Pairs II](#p3045) · [▶ Hoạt hình](../../hard/3045-count-prefix-and-suffix-pairs-ii/animation.html) | Khó | Trie over (prefix char, suffix char) pairs |
| 3093 | [Longest Common Suffix Queries](#p3093) · [▶ Hoạt hình](../../hard/3093-longest-common-suffix-queries/animation.html) | Khó | Trie of reversed words storing the best index per node |
| 3485 | [Longest Common Prefix of K Strings After Removal](#p3485) · [▶ Hoạt hình](../../hard/3485-longest-common-prefix-of-k-strings-after-removal/animation.html) | Khó | Trie with prefix counts per depth |
| 3597 | [Partition String](#p3597) · [▶ Hoạt hình](../../medium/3597-partition-string/animation.html) | Trung bình | Trie walk, cut when a new node is created |
| 3845 | [Maximum Subarray XOR with Bounded Range](#p3845) · [▶ Hoạt hình](../../hard/3845-maximum-subarray-xor-with-bounded-range/animation.html) | Khó | Sliding window with monotonic deques and a counted binary trie |
| 4077 | [Minimize Inversions in a Prefix Tree](#p4077) · [▶ Hoạt hình](../../hard/4077-minimize-inversions-in-a-prefix-tree/animation.html) | Khó | Trie + bitmask DP over child orders |

---

## <a id="p0208"></a>208. Implement Trie (Prefix Tree)

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Design, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/implement-trie-prefix-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0208-implement-trie-prefix-tree/) · **[▶ Xem hoạt hình](../../medium/0208-implement-trie-prefix-tree/animation.html)**

### Bài toán hỏi gì

Cài đặt cây tiền tố (trie) cho các từ chữ thường với ba thao tác: thêm một từ, kiểm tra một từ có được thêm đúng nguyên văn hay chưa, và kiểm tra có từ nào đã thêm bắt đầu bằng một tiền tố cho trước hay không.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Trie()
insert(word: string)
search(word: string) → bool
startsWith(prefix: string) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Trie()
insert("apple")
search("apple") → true
search("app") → false
startsWith("app") → true
insert("app")
search("app") → true
```

### Giải thích ví dụ

Sau khi thêm `"apple"`, `search("app")` là `false` vì `"app"` chưa được thêm nguyên văn, nhưng `startsWith("app")` là `true` vì `"apple"` bắt đầu bằng nó. Sau `insert("app")` thì `search("app")` mới trả về `true`.

### Giới hạn

- `1 ≤ word.length, prefix.length ≤ 2000`
- `word` và `prefix` chỉ gồm chữ cái tiếng Anh viết thường
- Có tổng cộng tối đa `3·10⁴` lệnh gọi `insert`, `search` và `startsWith`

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
- [648. Replace Words](#p0648): thay mỗi từ bằng gốc từ ngắn nhất, chỉ cần đi trie tới nút `isWord` đầu tiên.
- [1268. Search Suggestions System](#p1268): gợi ý sản phẩm theo từng chữ gõ vào, ứng dụng trực tiếp của trie.

### Bài liên quan (cùng tag)

- [676. Implement Magic Dictionary](#p0676) (Design, Hash Table, String, Trie)
- [677. Map Sum Pairs](#p0677) (Design, Hash Table, String, Trie)
- [745. Prefix and Suffix Search](#p0745) (Design, Hash Table, String, Trie)
- [2227. Encrypt and Decrypt Strings](#p2227) (Design, Hash Table, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Hash Table, String, Trie)

---

## <a id="p0211"></a>211. Design Add and Search Words Data Structure

**Độ khó:** Trung bình · **Tag:** String, Depth-First Search, Design, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/design-add-and-search-words-data-structure/) · [Lời giải 4 ngôn ngữ](../../medium/0211-design-add-and-search-words-data-structure/) · **[▶ Xem hoạt hình](../../medium/0211-design-add-and-search-words-data-structure/animation.html)**

### Bài toán hỏi gì

Thiết kế một cấu trúc lưu các từ chữ thường, có thao tác thêm từ và thao tác tìm theo **mẫu**: mẫu khớp một từ đã lưu nếu cùng độ dài và từng vị trí trùng chữ, trong đó dấu `.` khớp với bất kỳ chữ cái nào.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
WordDictionary()
addWord(word: string)
search(word: string) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
WordDictionary()
addWord("bad")
addWord("dad")
addWord("mad")
search("pad") → false
search("bad") → true
search(".ad") → true
search("b..") → true
```

### Giải thích ví dụ

Đã lưu `"bad"`, `"dad"`, `"mad"`. `search("pad")` là `false` vì chưa có từ này. Mẫu `".ad"` khớp cả ba từ, còn `"b.."` khớp `"bad"` vì chỉ đòi chữ đầu là `b` và đủ ba chữ.

### Giới hạn

- `1 ≤ word.length ≤ 25`
- `word` trong `addWord` gồm chữ cái tiếng Anh viết thường
- `word` trong `search` gồm `'.'` hoặc chữ cái tiếng Anh viết thường
- `word` trong các truy vấn `search` có tối đa `2` dấu chấm
- Có tối đa `10⁴` lệnh gọi `addWord` và `search`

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
- [676. Implement Magic Dictionary](#p0676): tìm từ khác đúng một ký tự, cũng là DFS trên trie với một "lần sai" được phép.
- [44. Wildcard Matching](10-quy-hoach-dong.md#p0044): khớp mẫu có `?` và `*`; khi `*` khớp chuỗi dài tùy ý thì cần quy hoạch động thay vì trie.

### Bài liên quan (cùng tag)

- [676. Implement Magic Dictionary](#p0676) (Depth-First Search, Design, String, Trie)
- [208. Implement Trie (Prefix Tree)](#p0208) (Design, String, Trie)
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Depth-First Search, Design, String)
- [449. Serialize and Deserialize BST](13-cay-nhi-phan.md#p0449) (Depth-First Search, Design, String)
- [472. Concatenated Words](#p0472) (Depth-First Search, String, Trie)
- [677. Map Sum Pairs](#p0677) (Design, String, Trie)

---

## <a id="p0212"></a>212. Word Search II

**Độ khó:** Khó · **Tag:** Array, String, Backtracking, Trie, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/word-search-ii/) · [Lời giải 4 ngôn ngữ](../../hard/0212-word-search-ii/) · **[▶ Xem hoạt hình](../../hard/0212-word-search-ii/animation.html)**

### Bài toán hỏi gì

Cho một lưới chữ cái và một danh sách từ. Trả về mọi từ có thể đánh vần bằng một đường đi qua các ô kề nhau theo bốn hướng, không dùng lại ô nào trong cùng một từ. Thứ tự kết quả không quan trọng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findWords(board: string[][], words: string[]) → string[]`

```text
board = [["o", "a", "a", "n"],
         ["e", "t", "a", "e"],
         ["i", "h", "k", "r"],
         ["i", "f", "l", "v"]]
words = ["oath", "pea", "eat", "rain"]
→ ["eat", "oath"]

board = [["a", "b"], ["c", "d"]], words = ["abcb"]
→ []

board = [["a"]], words = ["a"]
→ ["a"]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

`"oath"` đi từ `o` góc trên trái sang phải tới `a`, xuống `t`, xuống `h`. `"eat"` đi từ `e` ở cuối hàng hai sang trái qua `a` tới `t`. Lưới không có chữ `p` nên loại `"pea"`, còn ô `r` duy nhất không kề ô `a` nào nên loại `"rain"`.

### Giới hạn

- `m = board.length`
- `n = board[i].length`
- `1 ≤ m, n ≤ 12`
- `board[i][j]` là một chữ cái tiếng Anh viết thường
- `1 ≤ words.length ≤ 3·10⁴`
- `1 ≤ words[i].length ≤ 10`
- `words[i]` gồm chữ cái tiếng Anh viết thường
- Các chuỗi trong `words` đôi một khác nhau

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
- [472. Concatenated Words](#p0472): dùng trie hoặc tập hợp để tách một từ thành các từ khác trong danh sách.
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

**Độ khó:** Trung bình · **Tag:** Depth-First Search, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/lexicographical-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/0386-lexicographical-numbers/) · **[▶ Xem hoạt hình](../../medium/0386-lexicographical-numbers/animation.html)**

### Bài toán hỏi gì

Liệt kê các số từ 1 đến `n` theo **thứ tự từ điển** của chuỗi chữ số (ví dụ `10` đứng trước `2`). Yêu cầu O(n) thời gian và O(1) bộ nhớ phụ ngoài kết quả.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lexicalOrder(n: int) → int[]`

```text
n = 13
→ [1, 10, 11, 12, 13, 2, 3, 4, 5, 6, 7, 8, 9]

n = 2
→ [1, 2]

n = 1
→ [1]
```

### Giải thích ví dụ

So theo chuỗi chữ số, mọi số bắt đầu bằng `1` đứng trước các số bắt đầu bằng `2`. Vì vậy `1, 10, 11, 12, 13` đi trước, rồi mới đến `2, 3, ..., 9`.

### Giới hạn

- `1 ≤ n ≤ 5·10⁴`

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

- [440. K-th Smallest in Lexicographical Order](#p0440): cùng cây nhưng `n` tới 10⁹, phải đếm kích thước cây con để nhảy cóc.
- [208. Implement Trie (Prefix Tree)](#p0208): dựng trie thật, nền tảng cho tư duy cây tiền tố.
- [144. Binary Tree Preorder Traversal](13-cay-nhi-phan.md#p0144): duyệt tiền thứ tự bằng vòng lặp trên cây nhị phân.

### Bài liên quan (cùng tag)

- [211. Design Add and Search Words Data Structure](#p0211) (Depth-First Search, Trie)
- [472. Concatenated Words](#p0472) (Depth-First Search, Trie)
- [676. Implement Magic Dictionary](#p0676) (Depth-First Search, Trie)
- [1233. Remove Sub-Folders from the Filesystem](04-xu-ly-chuoi.md#p1233) (Depth-First Search, Trie)
- [1938. Maximum Genetic Difference Query](#p1938) (Depth-First Search, Trie)
- [1948. Delete Duplicate Folders in System](#p1948) (Depth-First Search, Trie)

---

## <a id="p0421"></a>421. Maximum XOR of Two Numbers in an Array

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Bit Manipulation, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/) · [Lời giải 4 ngôn ngữ](../../medium/0421-maximum-xor-of-two-numbers-in-an-array/) · **[▶ Xem hoạt hình](../../medium/0421-maximum-xor-of-two-numbers-in-an-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên không âm, chọn hai phần tử (có thể trùng nhau) sao cho phép XOR của chúng lớn nhất, và trả về giá trị XOR đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMaximumXOR(nums: int[]) → int`

```text
nums = [3, 10, 5, 25, 2, 8]
→ 28

nums = [14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70]
→ 127

nums = [0]
→ 0
```

### Giải thích ví dụ

Chọn `5` và `25`: viết nhị phân là `00101` và `11001`, XOR được `11100`, tức là `28`. Các cặp khác đều cho giá trị nhỏ hơn, ví dụ `25 XOR 2 = 27`.

### Giới hạn

- `1 ≤ nums.length ≤ 2·10⁵`
- `0 ≤ nums[i] ≤ 2³¹ - 1`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp, O(n²). Với n lên tới 2·10⁵ thì quá chậm.
- **Quan sát then chốt:** bit cao giá trị hơn tất cả các bit thấp cộng lại (`2^k > 2^(k-1) + ... + 1`). Vậy ta có thể **quyết định đáp án từng bit, từ cao xuống thấp**: ở mỗi bit, nếu có cách đặt bit đó bằng 1 (giữ nguyên các bit cao đã chọn) thì chắc chắn nên đặt.
- **Câu hỏi đúng ở mỗi bước:** đã biết tiền tố đáp án `best`, liệu có hai số mà phần bit cao của chúng XOR ra `candidate = best | (1 << bit)`? Ta chỉ cần nhìn **tiền tố** của các số (che bằng `mask`).
- Tính chất của XOR: `a ^ b = c` tương đương `b = a ^ c`. Đây chính là mẫu "phần bù" của [1. Two Sum](01-mang-va-bang-bam.md#p0001), chỉ khác là phép cộng được thay bằng XOR. Bỏ hết tiền tố vào một tập hợp băm, rồi với mỗi tiền tố `p` hỏi `p ^ candidate` có trong tập không.
- Cách khác cùng độ phức tạp: dựng **trie nhị phân** 31 tầng; với mỗi số, đi xuống trie và ưu tiên nhánh có bit ngược lại. Hai cách là hai mặt của cùng một ý: tham lam theo bit.

### Kiến thức cần có trước

- Phép XOR và các tính chất: `a ^ a = 0`, `a ^ b = c ⇔ b = a ^ c`; xem [136. Single Number](05-toan-va-bit.md#p0136).
- Mẫu tra phần bù bằng bảng băm ở [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Trie (cây tiền tố) nếu muốn làm theo cách thứ hai.

### Ý tưởng và sơ đồ

Với `nums = [3, 10, 5, 25, 2, 8]`, đáp án 28 = `11100`. Theo dõi 5 bit thấp (các bit cao hơn đều 0 nên không đặt được):

```mermaid
flowchart TD
    B4["bit 4: thử best = 10000<br/>tiền tố 5 bit đầu có 25 = 1xxxx và 3 = 0xxxx<br/>được → best = 10000"] --> B3["bit 3: thử 11000<br/>tiền tố 11xxx và 00xxx: 25 và 5<br/>được → best = 11000"]
    B3 --> B2["bit 2: thử 11100<br/>110xx (25) và 001xx (5)<br/>được → best = 11100"]
    B2 --> B1["bit 1: thử 11110<br/>không có cặp nào<br/>giữ 11100"]
    B1 --> B0["bit 0: thử 11101<br/>không có cặp nào<br/>giữ 11100"]
    B0 --> R(["Đáp án 28"])
```

Tại mỗi bit, kiểm tra chỉ là một lượt tra bảng băm:

```mermaid
flowchart LR
    M["mask thêm bit hiện tại"] --> P["prefixes = tập các x AND mask"]
    P --> C["candidate = best OR bit"]
    C --> Q{"Có p mà<br/>p XOR candidate<br/>thuộc prefixes?"}
    Q -- "Có" --> Y["best = candidate"]
    Q -- "Không" --> N["giữ best"]
```

### Các bước giải

1. `best = 0`, `mask = 0`.
2. Với `bit` từ 30 về 0: thêm bit vào `mask`; gom `x & mask` của mọi `x` vào tập `prefixes`.
3. `candidate = best | (1 << bit)`; nếu tồn tại `p` trong tập mà `p ^ candidate` cũng trong tập, gán `best = candidate`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(31 · n), mỗi bit một lượt qua mảng.
- **Bộ nhớ:** O(n) cho tập tiền tố.

### Sau bài này bạn nên biết

- **Tham lam theo bit từ cao xuống thấp** là vũ khí chuẩn cho mọi bài "tối đa hóa XOR / AND / OR".
- `a ^ b = c ⇔ b = a ^ c`: XOR tự nghịch đảo nên mẫu "phần bù" dùng được nguyên xi.
- Trie nhị phân là cách tổng quát hơn khi có thêm ràng buộc (giới hạn giá trị, truy vấn trực tuyến).
- Bẫy: trong JavaScript, toán tử bit làm việc trên số 32 bit có dấu; ở đây giá trị dưới 2³¹ nên an toàn, nhưng `1 << 31` sẽ ra số âm.

### Bài nâng cao gợi ý

- [1707. Maximum XOR With an Element From Array](#p1707): thêm giới hạn cho phần tử được chọn, cần trie kết hợp sắp xếp truy vấn ngoại tuyến.
- [1803. Count Pairs With XOR in a Range](#p1803): đếm cặp có XOR trong một khoảng, đếm trên trie nhị phân.
- [208. Implement Trie (Prefix Tree)](#p0208): nền tảng cài đặt trie trước khi làm trie nhị phân.

### Bài liên quan (cùng tag)

- [1178. Number of Valid Words for Each Puzzle](05-toan-va-bit.md#p1178) (Array, Bit Manipulation, Hash Table, Trie)
- [1938. Maximum Genetic Difference Query](#p1938) (Array, Bit Manipulation, Hash Table, Trie)
- [2932. Maximum Strong Pair XOR I](05-toan-va-bit.md#p2932) (Array, Bit Manipulation, Hash Table, Trie)
- [2935. Maximum Strong Pair XOR II](#p2935) (Array, Bit Manipulation, Hash Table, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, Trie)

---

## <a id="p0440"></a>440. K-th Smallest in Lexicographical Order

**Độ khó:** Khó · **Tag:** Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/) · [Lời giải 4 ngôn ngữ](../../hard/0440-k-th-smallest-in-lexicographical-order/) · **[▶ Xem hoạt hình](../../hard/0440-k-th-smallest-in-lexicographical-order/animation.html)**

### Bài toán hỏi gì

Viết các số từ 1 đến `n` dưới dạng chuỗi, sắp theo thứ tự từ điển, rồi trả về số đứng ở vị trí thứ `k`. `n` có thể lên tới 10⁹ nên không thể liệt kê ra.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findKthNumber(n: int, k: int) → int`

```text
n = 13, k = 2
→ 10

n = 1, k = 1
→ 1

n = 13, k = 6
→ 2
```

### Giải thích ví dụ

Các số từ 1 đến 13 xếp theo từ điển là `1, 10, 11, 12, 13, 2, 3, ..., 9`. Số thứ 2 là `10`; ở ví dụ thứ ba, số thứ 6 trong cùng dãy là `2`.

### Giới hạn

- `1 ≤ k ≤ n ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** sinh toàn bộ dãy theo thứ tự từ điển (như [386. Lexicographical Numbers](#p0386)) rồi lấy phần tử thứ `k`. O(n) thời gian, với n = 10⁹ là quá chậm.
- **Mô hình hóa:** thứ tự từ điển chính là **duyệt tiền thứ tự** (preorder) một cây 10 nhánh ngầm: gốc có các con 1..9, mỗi số `x` có các con `10x .. 10x + 9` (chỉ những số ≤ n). Ta cần nút thứ `k` trong phép duyệt đó.
- **Câu hỏi đúng:** ta không cần đi qua từng nút nếu biết **cây con dưới `x` có bao nhiêu nút**. Nếu cả cây con ấy nằm trọn trước vị trí `k`, ta **nhảy qua** nó sang anh em kế tiếp `x + 1`; nếu không, đáp án nằm bên trong, ta **đi xuống** con đầu tiên `10x`.
- **Đếm kích thước cây con mà không dựng cây:** các số có tiền tố `x` nằm theo từng tầng trong các khoảng `[x, x]`, `[10x, 10x + 9]`, `[100x, 100x + 99]`, ... mỗi khoảng bị cắt bởi `n`. Cộng độ dài các khoảng, tối đa khoảng 10 tầng.
- Đây là ý tưởng "đếm để nhảy" giống [60. Permutation Sequence](05-toan-va-bit.md#p0060): biết mỗi nhánh có bao nhiêu phần tử thì chọn nhánh đúng mà không liệt kê.

### Kiến thức cần có trước

- Trie và thứ tự duyệt tiền thứ tự.
- Thứ tự từ điển trên số: [386. Lexicographical Numbers](#p0386).
- Ý tưởng tìm phần tử thứ k bằng cách đếm kích thước nhánh, như ở [60. Permutation Sequence](05-toan-va-bit.md#p0060).

### Ý tưởng và sơ đồ

Một phần cây ngầm với `n = 13`; duyệt tiền thứ tự cho `1, 10, 11, 12, 13, 2, 3, ..., 9`:

```mermaid
flowchart TD
    R(["gốc"]) --> A1["1"]
    R --> A2["2"]
    R --> A3["3 ... 9"]
    A1 --> B10["10"]
    A1 --> B11["11"]
    A1 --> B12["12"]
    A1 --> B13["13"]
```

Tìm `k = 6` với `n = 13`:

```mermaid
flowchart LR
    S["cur = 1, k = 5 còn lại"] --> A["cây con của 1 có 5 nút<br/>5 ≤ 5: nhảy qua<br/>k = 0, cur = 2"]
    A --> R(["k = 0: đáp án 2"])
```

Tìm `k = 2` với `n = 13`: cây con của 1 có 5 nút, lớn hơn `k = 1` còn lại, nên đi xuống `cur = 10`, `k = 0`, đáp án 10.

Cách đếm kích thước cây con của `prefix`:

```mermaid
flowchart TD
    I["first = last = prefix, count = 0"] --> Q{"first ≤ n?"}
    Q -- "Có" --> A["count += min(n, last) − first + 1"]
    A --> B["first = first·10<br/>last = last·10 + 9"]
    B --> Q
    Q -- "Không" --> R(["trả về count"])
```

### Các bước giải

1. `cur = 1`, `k = k − 1` (đang đứng ở số đầu tiên).
2. Khi `k > 0`: tính `size` = số nút trong cây con của `cur`.
3. Nếu `size ≤ k`: `k −= size`, `cur += 1` (sang anh em).
4. Ngược lại: `k −= 1`, `cur *= 10` (xuống con đầu).
5. Trả về `cur`.

### Độ phức tạp

- **Thời gian:** O(log² n): mỗi tầng ta đi ngang tối đa khoảng 10 bước, có khoảng log n tầng, mỗi lần đếm mất O(log n).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Thứ tự từ điển = duyệt tiền thứ tự trên **trie ngầm**; không phải lúc nào cũng cần dựng trie thật.
- Mẫu **"đếm kích thước nhánh để nhảy"** giải các bài "phần tử thứ k" trong không gian khổng lồ.
- Bẫy tràn số: `last·10 + 9` có thể vượt 32 bit khi gần 10⁹; C# dùng `long`.
- Bẫy lệch một: nhớ trừ `k` đi 1 ngay từ đầu và khi bước xuống một tầng.

### Bài nâng cao gợi ý

- [386. Lexicographical Numbers](#p0386): liệt kê toàn bộ dãy, nền tảng để hiểu cây ngầm.
- [60. Permutation Sequence](05-toan-va-bit.md#p0060): tìm hoán vị thứ k bằng cách đếm số hoán vị trong mỗi nhánh.
- [208. Implement Trie (Prefix Tree)](#p0208): cài đặt trie tường minh.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Trie)
- [208. Implement Trie (Prefix Tree)](#p0208) (Trie)
- [211. Design Add and Search Words Data Structure](#p0211) (Trie)
- [212. Word Search II](#p0212) (Trie)

---

## <a id="p0472"></a>472. Concatenated Words

**Độ khó:** Khó · **Tag:** Array, String, Dynamic Programming, Depth-First Search, Trie, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/concatenated-words/) · [Lời giải 4 ngôn ngữ](../../hard/0472-concatenated-words/) · **[▶ Xem hoạt hình](../../hard/0472-concatenated-words/animation.html)**

### Bài toán hỏi gì

Cho một danh sách từ khác nhau, trả về (theo thứ tự bất kỳ) mọi từ có thể viết thành **hai từ khác trở lên** trong danh sách ghép liền nhau; một từ được phép dùng nhiều lần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findAllConcatenatedWordsInADict(words: string[]) → string[]`

```text
words = ["cat", "cats", "catsdogcats", "dog", "dogcatsdog", "hippopotamuses", "rat", "ratcatdogcat"]
→ ["catsdogcats", "dogcatsdog", "ratcatdogcat"]

words = ["cat", "dog", "catdog"]
→ ["catdog"]

words = ["a"]
→ []
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Ba từ ghép được là `"catsdogcats"` (`cats` + `dog` + `cats`), `"dogcatsdog"` (`dog` + `cats` + `dog`) và `"ratcatdogcat"` (`rat` + `cat` + `dog` + `cat`). Từ `"cats"` không tính vì phần `s` còn lại sau `cat` không có trong danh sách.

### Giới hạn

- `1 ≤ words.length ≤ 10⁴`
- `1 ≤ words[i].length ≤ 30`
- `words[i]` chỉ gồm chữ cái tiếng Anh viết thường
- Các chuỗi trong `words` đôi một khác nhau
- `1 ≤ sum(words[i].length) ≤ 10⁵`

### Cách nghĩ

- **Với một từ**, câu hỏi "có cắt được thành các từ trong từ điển không?" chính là bài [139. Word Break](10-quy-hoach-dong.md#p0139) (Word Break): DP trên tiền tố, `ok[i]` đúng nếu `i` ký tự đầu cắt được.
- **Ngây thơ:** với mỗi từ, chạy Word Break với từ điển là **mọi từ khác**. Phải loại chính nó khỏi từ điển và còn phải bảo đảm phép cắt dùng ít nhất hai mảnh, khá rườm rà.
- **Nhận xét mấu chốt:** mỗi mảnh của một từ ghép đều **ngắn hơn hẳn** chính từ đó (vì mảnh không rỗng và có ít nhất hai mảnh). Vậy nếu xử lý các từ **từ ngắn tới dài** và chỉ dùng các từ đã gặp làm từ điển, thì:
  - từ điển không chứa chính từ đang xét,
  - mọi phép cắt thành công tự động dùng từ hai mảnh trở lên,
  - và từ điển đã có đủ mọi mảnh có thể dùng.
- Sắp xếp theo độ dài là một bước nhỏ nhưng nó biến bài "khó" thành Word Break thuần túy. Đây là mẫu **chọn thứ tự xử lý để các phụ thuộc đã sẵn sàng**.

### Kiến thức cần có trước

- DP Word Break: [139. Word Break](10-quy-hoach-dong.md#p0139).
- Tập hợp băm để tra chuỗi con nhanh.
- Sắp xếp theo khóa (độ dài).

### Ý tưởng và sơ đồ

Thứ tự xử lý với `["cat", "dog", "cats", "catsdogcats"]`:

```mermaid
flowchart LR
    A["cat<br/>từ điển rỗng: không"] --> B["dog<br/>từ điển {cat}: không"]
    B --> C["cats<br/>từ điển {cat, dog}: không"]
    C --> D["catsdogcats<br/>từ điển {cat, dog, cats}: có"]
```

Bảng `ok` cho từ `"catsdogcats"` với từ điển `{cat, dog, cats}`:

```mermaid
flowchart LR
    O0["ok[0] = đúng"] -- "'cat'" --> O3["ok[3] = đúng"]
    O0 -- "'cats'" --> O4["ok[4] = đúng"]
    O4 -- "'dog'" --> O7["ok[7] = đúng"]
    O7 -- "'cat'" --> O10["ok[10] = đúng"]
    O7 -- "'cats'" --> O11(["ok[11] = đúng: từ ghép"])
```

Mỗi mũi tên là một bước "từ điểm cắt `j` hợp lệ, đoạn `word[j..i)` nằm trong từ điển, nên `ok[i]` đúng". Nhánh từ `ok[3]` không đi tiếp được vì `"sdog..."` không bắt đầu bằng từ nào.

### Các bước giải

1. Sắp xếp các từ theo độ dài tăng dần.
2. `known` là tập rỗng. Với mỗi từ theo thứ tự:
   - `ok[0] = true`; với mỗi `i` từ 1 tới độ dài, `ok[i]` đúng nếu có `j < i` mà `ok[j]` đúng và `word[j..i)` thuộc `known`.
   - Nếu `ok[len]` đúng thì thêm từ vào kết quả.
   - Thêm từ vào `known`.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n) để sắp xếp, cộng O(L³) cho mỗi từ độ dài L (L² cặp `(j, i)`, mỗi lần tạo và băm chuỗi con dài tới L). Với L ≤ 30 thì rất nhỏ.
- **Bộ nhớ:** O(tổng độ dài) cho tập từ, O(L) cho mảng `ok`.

### Sau bài này bạn nên biết

- **Chọn thứ tự xử lý khéo** (ngắn trước, dài sau) có thể xóa bỏ các điều kiện phụ như "không dùng chính nó" và "ít nhất hai mảnh".
- Word Break là khuôn DP trên tiền tố dùng lại được cho nhiều bài cắt chuỗi.
- Có thể tối ưu bằng **trie** để duyệt các mảnh bắt đầu tại `j` mà không phải tạo chuỗi con, hữu ích khi từ dài.
- Đề cũ có thể chứa từ rỗng: luôn bỏ qua từ rỗng, nếu không mọi thứ đều "ghép" được từ nó.

### Bài nâng cao gợi ý

- [139. Word Break](10-quy-hoach-dong.md#p0139): Word Break gốc, nền tảng của bài này.
- [140. Word Break II](10-quy-hoach-dong.md#p0140): liệt kê mọi cách cắt, cần quay lui kèm ghi nhớ.
- [208. Implement Trie (Prefix Tree)](#p0208): cấu trúc dùng để tăng tốc việc tìm các mảnh khả dĩ.
- [212. Word Search II](#p0212): dùng trie để tìm nhiều từ cùng lúc trên lưới.

### Bài liên quan (cùng tag)

- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Sorting, String, Trie)
- [1948. Delete Duplicate Folders in System](#p1948) (Array, Depth-First Search, Sorting, String, Trie)
- [4077. Minimize Inversions in a Prefix Tree](#p4077) (Array, Dynamic Programming, Sorting, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Dynamic Programming, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Dynamic Programming, String, Trie)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Depth-First Search, Sorting, String)

---

## <a id="p0648"></a>648. Replace Words

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/replace-words/) · [Lời giải 4 ngôn ngữ](../../medium/0648-replace-words/) · **[▶ Xem hoạt hình](../../medium/0648-replace-words/animation.html)**

### Bài toán hỏi gì

Cho một danh sách "từ gốc" và một câu gồm các từ viết thường cách nhau bởi một dấu cách. Thay mỗi từ trong câu có tiền tố là một từ gốc bằng từ gốc **ngắn nhất** như vậy, rồi trả về câu mới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `replaceWords(dictionary: string[], sentence: string) → string`

```text
dictionary = ["cat", "bat", "rat"]
sentence = "the cattle was rattled by the battery"
→ "the cat was rat by the bat"

dictionary = ["a", "b", "c"]
sentence = "aadsfasf absbs bbab cadsfafs"
→ "a a b c"

dictionary = ["a", "aa", "aaa"], sentence = "aaaa aaa aa a"
→ "a a a a"
```

### Giải thích ví dụ

`cattle` bắt đầu bằng `cat`, `rattled` bắt đầu bằng `rat`, `battery` bắt đầu bằng `bat`, nên ba từ này được thay bằng từ gốc tương ứng. Các từ `the`, `was`, `by` không có tiền tố nào trong danh sách nên giữ nguyên.

### Giới hạn

- `1 ≤ dictionary.length ≤ 1000`
- `1 ≤ dictionary[i].length ≤ 100`
- `dictionary[i]` chỉ gồm chữ cái viết thường
- `1 ≤ sentence.length ≤ 10⁶`
- `sentence` chỉ gồm chữ cái viết thường và dấu cách
- Số từ trong `sentence` nằm trong khoảng `[1, 1000]`
- Độ dài mỗi từ trong `sentence` nằm trong khoảng `[1, 1000]`
- Hai từ liên tiếp bất kỳ trong `sentence` cách nhau đúng một dấu cách
- `sentence` không có dấu cách ở đầu hoặc cuối

### Cách nghĩ

- **Ngây thơ:** với mỗi từ, so với từng từ gốc xem có phải tiền tố không: O(số từ · số gốc · độ dài), chậm khi cả hai danh sách đều lớn.
- **Cải tiến bằng tập băm:** đưa các gốc vào một tập; với mỗi từ, thử các tiền tố độ dài 1, 2, 3... theo thứ tự và dừng ở tiền tố đầu tiên có trong tập. Tiền tố đầu tiên tìm thấy tự động là ngắn nhất. Nhưng mỗi lần cắt chuỗi và băm tốn O(L), nên một từ dài L tốn O(L²).
- **Câu hỏi mở khóa:** các tiền tố `w[0..1], w[0..2], ...` lồng vào nhau, mỗi cái chỉ dài hơn cái trước một ký tự. Cấu trúc nào cho phép đi từ tiền tố này sang tiền tố kế tiếp trong O(1)? Đó là **cây tiền tố (trie)**: mỗi bước đi xuống một cạnh ứng với một ký tự.
- Đi dọc trie theo các ký tự của từ: nút đầu tiên đánh dấu "kết thúc một gốc" cho ta gốc ngắn nhất; nếu rơi khỏi trie trước, không gốc nào khớp và giữ nguyên từ.

### Kiến thức cần có trước

- Cấu trúc trie: chèn và tìm tiền tố, như [208. Implement Trie (Prefix Tree)](#p0208).
- Tách và nối chuỗi theo dấu cách.

### Ý tưởng và sơ đồ

Trie của các gốc `cat`, `bat`, `rat` (nút có dấu ✓ là kết thúc một gốc):

```mermaid
flowchart TD
    R["gốc trie"] --> C["c"] --> CA["a"] --> CAT["t ✓"]
    R --> B["b"] --> BA["a"] --> BAT["t ✓"]
    R --> RR["r"] --> RA["a"] --> RAT["t ✓"]
```

Xử lý từ `cattle`: đi `c → a → t`, gặp ✓ ở ký tự thứ 3, thay bằng `cat`. Từ `the`: không có cạnh `t` từ gốc, giữ nguyên.

```mermaid
flowchart LR
    W["Ký tự tiếp theo của từ"] --> Q{"Có cạnh trong trie?"}
    Q -- "Không" --> K(["Giữ nguyên từ"])
    Q -- "Có" --> M{"Nút mới là kết thúc gốc?"}
    M -- "Có" --> P(["Thay bằng tiền tố đã đọc"])
    M -- "Không" --> W
```

### Các bước giải

1. Chèn mọi từ gốc vào trie, đánh dấu nút cuối của mỗi gốc.
2. Tách câu thành các từ.
3. Với mỗi từ, đi xuống trie theo từng ký tự; gặp nút kết thúc thì thay từ bằng tiền tố đã đọc; thiếu cạnh thì giữ nguyên.
4. Nối các từ bằng một dấu cách.

### Độ phức tạp

- **Thời gian:** O(D + S), với D là tổng độ dài các gốc (xây trie) và S là độ dài câu (mỗi ký tự được xét nhiều nhất một lần).
- **Bộ nhớ:** O(D) cho trie, cộng O(S) cho câu kết quả.

### Sau bài này bạn nên biết

- **Trie là công cụ cho câu hỏi về tiền tố**: "từ này có tiền tố nào trong từ điển?", "những từ nào bắt đầu bằng...?".
- Dừng ở nút kết thúc **đầu tiên** cho kết quả ngắn nhất; muốn dài nhất thì đi tiếp và nhớ nút kết thúc cuối cùng.
- Với tập băm, thử tiền tố theo độ dài tăng dần cũng cho kết quả đúng, chỉ tốn hơn với từ dài; trong phỏng vấn nên nêu cả hai.
- Khi chữ cái chỉ là `a` đến `z`, mảng 26 con nhanh và gọn hơn bảng băm ở mỗi nút.

### Bài nâng cao gợi ý

- [211. Design Add and Search Words Data Structure](#p0211): trie kết hợp ký tự đại diện, cần DFS.
- [212. Word Search II](#p0212): trie dẫn đường cho quay lui trên lưới.
- [720. Longest Word in Dictionary](#p0720): duyệt trie để tìm từ dài nhất xây dần từng ký tự.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String, Trie)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, String, Trie)
- [720. Longest Word in Dictionary](#p0720) (Array, Hash Table, String, Trie)
- [745. Prefix and Suffix Search](#p0745) (Array, Hash Table, String, Trie)

---

## <a id="p0676"></a>676. Implement Magic Dictionary

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Depth-First Search, Design, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/implement-magic-dictionary/) · [Lời giải 4 ngôn ngữ](../../medium/0676-implement-magic-dictionary/) · **[▶ Xem hoạt hình](../../medium/0676-implement-magic-dictionary/animation.html)**

### Bài toán hỏi gì

Nạp một danh sách từ khác nhau vào "từ điển", sau đó trả lời các truy vấn: từ được hỏi có thể biến thành một từ trong từ điển bằng cách đổi **đúng một** chữ cái (sang chữ khác) hay không.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MagicDictionary()
buildDict(dictionary: string[])
search(searchWord: string) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MagicDictionary()
buildDict(["hello", "leetcode"])
search("hello") → false
search("hhllo") → true
search("hell") → false
search("leetcoded") → false
```

### Giải thích ví dụ

`search("hello")` cho `false` vì phải đổi đúng một chữ, mà đổi rồi thì không còn là `"hello"`, cũng không thành `"leetcode"`. `"hhllo"` đổi chữ `h` thứ hai thành `e` sẽ được `"hello"` nên cho `true`. `"hell"` và `"leetcoded"` khác độ dài với mọi từ nên cho `false`.

### Giới hạn

- `1 ≤ dictionary.length ≤ 100`
- `1 ≤ dictionary[i].length ≤ 100`
- `dictionary[i]` chỉ gồm chữ cái tiếng Anh viết thường
- Các chuỗi trong `dictionary` đôi một khác nhau
- `1 ≤ searchWord.length ≤ 100`
- `searchWord` chỉ gồm chữ cái tiếng Anh viết thường
- `buildDict` chỉ được gọi đúng một lần, trước khi gọi `search`
- Có tối đa `100` lệnh gọi `search`

### Cách nghĩ

- **Ngây thơ 1:** so từ truy vấn với từng từ cùng độ dài trong từ điển, đếm số vị trí khác nhau, dừng khi thấy đúng 1. Mỗi truy vấn tốn O(n · L) với n từ.
- **Ngây thơ 2:** với mỗi vị trí, thử thay bằng 25 chữ khác rồi tra trong tập hợp. Mỗi truy vấn sinh 25 · L chuỗi, mỗi chuỗi dài L.
- **Câu hỏi mở khóa:** *hai từ "khác nhau đúng ở vị trí i" nghĩa là gì nếu ta che vị trí i đi?* Nghĩa là sau khi thay ô `i` bằng ký tự đại diện `*`, hai từ trở nên **giống hệt nhau**. Ví dụ `hello` và `hallo` đều thành `h*llo`.
- Vậy ta tiền xử lý: với mỗi từ và mỗi vị trí, sinh **mẫu che** và đếm xem bao nhiêu từ cho ra mẫu đó. Truy vấn chỉ cần sinh L mẫu của nó rồi tra bảng băm.
- **Cái bẫy:** "đổi đúng một chữ" cấm biến thành chính nó. Nếu từ truy vấn có sẵn trong từ điển, nó tự khớp mọi mẫu của chính nó với số đếm 1. Vì vậy ngưỡng là: số đếm phải **lớn hơn 1** khi từ truy vấn có trong từ điển, và **ít nhất 1** khi không có. Gọn lại: `count[mẫu] > own`, với `own` là 1 hoặc 0.
- Tag Trie gợi ý một cách khác: DFS trên trie, cho phép "lệch" đúng một lần. Cách mẫu che ngắn gọn hơn và cũng nhanh với chuỗi ngắn.

### Kiến thức cần có trước

- Bảng băm đếm tần suất, như trong [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (gom nhóm từ theo một "khóa chuẩn hóa").
- Thao tác cắt chuỗi `w[:i] + "*" + w[i+1:]`.
- Ý tưởng ký tự đại diện trong [127. Word Ladder](14-do-thi-bfs-dfs.md#p0127) (Word Ladder), nơi mẫu che giúp tìm nhanh các từ kề nhau.

### Ý tưởng và sơ đồ

Từ điển `["hello", "hallo", "leetcode"]`. Hai từ `hello` và `hallo` cùng sinh mẫu `h*llo`, nên mẫu này có số đếm 2:

```mermaid
flowchart LR
    W1["hello"] --> P1["*ello: 1"]
    W1 --> P2["h*llo: 2"]
    W1 --> P3["he*lo: 1"]
    W2["hallo"] --> P2
    W2 --> P4["*allo: 1"]
    W2 --> P5["ha*lo: 1"]
```

(Mỗi từ còn sinh thêm các mẫu khác, sơ đồ chỉ vẽ vài mẫu.) Khi tra một từ, quyết định cho mỗi mẫu như sau:

```mermaid
flowchart TD
    Q["Từ truy vấn q"] --> O{"q có trong từ điển?"}
    O -- "Có" --> O1["own = 1"]
    O -- "Không" --> O0["own = 0"]
    O1 --> L["Với mỗi vị trí i: mẫu p = q che ô i"]
    O0 --> L
    L --> C{"count[p] > own?"}
    C -- "Có" --> T(["true: có từ khác khớp ở mọi ô trừ ô i"])
    C -- "Không, hết vị trí" --> F(["false"])
```

- Tra `hello` (có trong từ điển, `own = 1`): mẫu `h*llo` có số đếm 2 > 1, nên `true` (đổi thành `hallo`).
- Nếu từ điển chỉ có `hello` thì mọi mẫu của `hello` có số đếm 1, không mẫu nào > 1, nên `false`.

### Các bước giải

1. `buildDict`: với mỗi từ `w` chưa gặp, thêm vào tập `words`; với mỗi `i`, tăng `count[w[:i] + "*" + w[i+1:]]`.
2. `search(q)`: đặt `own = 1` nếu `q` thuộc `words`, ngược lại `0`.
3. Với mỗi vị trí `i`, sinh mẫu của `q`; nếu `count[mẫu] > own` thì trả `true`.
4. Hết vòng lặp, trả `false`.

### Độ phức tạp

- **Thời gian:** O(tổng L²) để dựng (mỗi từ có L mẫu, mỗi mẫu dài L); O(L²) cho mỗi truy vấn.
- **Bộ nhớ:** O(tổng L²) cho các mẫu trong bảng băm.

### Sau bài này bạn nên biết

- **Mẫu che (wildcard bucket)**: "khác đúng một ký tự" tương đương "trùng nhau sau khi che một ô". Kỹ thuật này dùng lại ở Word Ladder và các bài đồ thị trên từ.
- Khi đếm theo nhóm, luôn tự hỏi **phần tử có tự đếm chính nó không**. Ở đây so `count > own` xử lý gọn trường hợp đó, với điều kiện các từ trong từ điển khác nhau (ta loại trùng khi dựng).
- Trie với DFS "cho phép sai một lần" là lời giải thay thế, hữu ích khi từ điển lớn và cần tiết kiệm bộ nhớ.

### Bài nâng cao gợi ý

- [127. Word Ladder](14-do-thi-bfs-dfs.md#p0127): Word Ladder, dùng chính mẫu che để nối các từ kề nhau rồi BFS.
- [208. Implement Trie (Prefix Tree)](#p0208): nền tảng cho lời giải bằng trie.
- [211. Design Add and Search Words Data Structure](#p0211): tìm kiếm với ký tự đại diện trên trie, cùng tinh thần DFS.
- [648. Replace Words](#p0648): một bài thiết kế từ điển khác dùng trie.

### Bài liên quan (cùng tag)

- [208. Implement Trie (Prefix Tree)](#p0208) (Design, Hash Table, String, Trie)
- [211. Design Add and Search Words Data Structure](#p0211) (Depth-First Search, Design, String, Trie)
- [677. Map Sum Pairs](#p0677) (Design, Hash Table, String, Trie)
- [745. Prefix and Suffix Search](#p0745) (Design, Hash Table, String, Trie)
- [1948. Delete Duplicate Folders in System](#p1948) (Depth-First Search, Hash Table, String, Trie)
- [2227. Encrypt and Decrypt Strings](#p2227) (Design, Hash Table, String, Trie)

---

## <a id="p0677"></a>677. Map Sum Pairs

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Design, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/map-sum-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/0677-map-sum-pairs/) · **[▶ Xem hoạt hình](../../medium/0677-map-sum-pairs/animation.html)**

### Bài toán hỏi gì

Duy trì một bảng ánh xạ từ khóa chuỗi sang giá trị nguyên (chèn lại khóa cũ thì giá trị mới thay giá trị cũ), và trả lời truy vấn: tổng giá trị của mọi khóa bắt đầu bằng một tiền tố cho trước.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
MapSum()
insert(key: string, val: int)
sum(prefix: string) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
MapSum()
insert("apple", 3)
sum("ap") → 3
insert("app", 2)
sum("ap") → 5
```

### Giải thích ví dụ

Lần hỏi đầu, chỉ có `"apple"` bắt đầu bằng `"ap"` nên tổng là 3. Sau khi chèn `"app"` với giá trị 2, cả hai khóa đều có tiền tố `"ap"`, tổng thành `3 + 2 = 5`.

### Giới hạn

- `1 ≤ key.length, prefix.length ≤ 50`
- `key` và `prefix` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ val ≤ 1000`
- Có tối đa `50` lệnh gọi `insert` và `sum`

### Cách nghĩ

- **Ngây thơ:** lưu một bảng băm, khi hỏi tổng thì duyệt mọi khóa và cộng những khóa có tiền tố phù hợp. Mỗi truy vấn tốn O(n · L).
- **Câu hỏi mở khóa:** *trong cấu trúc nào, "các khóa có cùng tiền tố" nằm gọn một chỗ?* Trong **trie**: mọi khóa bắt đầu bằng `ap` đều nằm trong cây con dưới nút `a → p`.
- Thay vì duyệt cây con lúc truy vấn, ta **tính sẵn**: mỗi nút lưu `total` là tổng giá trị của mọi khóa đi qua nút đó. Truy vấn chỉ cần đi theo tiền tố rồi đọc một con số.
- **Cái bẫy:** chèn lại một khóa đã có. Nếu cộng thẳng giá trị mới vào các nút, giá trị cũ vẫn còn nằm trong `total`. Cách đúng là cộng **độ chênh** `delta = mới - cũ`. Để biết giá trị cũ, giữ thêm một bảng băm `values`; với khóa mới thì giá trị cũ là 0.
- Đây là một ý rất phổ biến: khi một phần tử thay đổi, ta cập nhật các "tổng gộp" chứa nó bằng độ chênh, giống như cập nhật cây Fenwick hay cây phân đoạn.

### Kiến thức cần có trước

- Trie: nút con theo từng ký tự, như [208. Implement Trie (Prefix Tree)](#p0208).
- Bảng băm để nhớ giá trị hiện tại của từng khóa.
- Ý tưởng "lưu tổng gộp ở nút cha" (tổng tiền tố, cây phân đoạn).

### Ý tưởng và sơ đồ

Sau `insert("apple", 3)` rồi `insert("app", 2)`, mỗi nút trên đường đi chứa tổng của các khóa đi qua nó:

```mermaid
flowchart TD
    R["gốc"] --> A["a: 5"]
    A --> P1["p: 5"]
    P1 --> P2["p: 5<br/>(hết khóa app)"]
    P2 --> L["l: 3"]
    L --> E["e: 3<br/>(hết khóa apple)"]
```

`sum("ap")` đi `a → p` và đọc `5`. Bây giờ chèn lại `apple` với giá trị 10:

```mermaid
flowchart LR
    S["insert apple, 10"] --> D["giá trị cũ = 3<br/>delta = 10 - 3 = 7"]
    D --> U["cộng 7 vào a, p, p, l, e<br/>a: 12, p: 12, p: 12, l: 10, e: 10"]
    U --> Q(["sum ap = 12 = 10 + 2"])
```

Nếu lỡ cộng 10 thay vì 7, `sum("ap")` sẽ ra 15, tính giá trị cũ của `apple` hai lần.

### Các bước giải

1. Giữ `values` (khóa → giá trị hiện tại) và trie với trường `total` ở mỗi nút.
2. `insert(key, val)`: `delta = val - values.get(key, 0)`; gán `values[key] = val`; đi theo `key` trong trie, tạo nút nếu thiếu, cộng `delta` vào `total` của từng nút trên đường.
3. `sum(prefix)`: đi theo `prefix`; thiếu ký tự nào thì trả 0; đi hết thì trả `total` của nút cuối.

### Độ phức tạp

- **Thời gian:** O(L) cho mỗi `insert` và mỗi `sum`, với L là độ dài khóa hoặc tiền tố.
- **Bộ nhớ:** O(tổng độ dài các khóa) cho trie và bảng băm.

### Sau bài này bạn nên biết

- Trie không chỉ để tra "có hay không": gắn thêm **thông tin gộp** vào nút (tổng, số đếm, giá trị lớn nhất) để trả lời truy vấn theo tiền tố trong O(L).
- **Cập nhật bằng độ chênh** là cách đúng khi một giá trị bị ghi đè và nó đã góp vào nhiều tổng gộp.
- Đánh đổi kinh điển: dồn công sức vào lúc ghi để lúc đọc thật nhanh. Nếu truy vấn hiếm và chèn nhiều, duyệt cây con lúc hỏi có thể hợp lý hơn.

### Bài nâng cao gợi ý

- [208. Implement Trie (Prefix Tree)](#p0208): trie cơ bản, nền tảng của bài này.
- [1268. Search Suggestions System](#p1268): truy vấn theo tiền tố, trả về các gợi ý thay vì một tổng.
- [745. Prefix and Suffix Search](#p0745): tiền tố và hậu tố cùng lúc, cần mẹo dựng trie khéo hơn.
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307): cùng ý cập nhật tổng gộp bằng độ chênh, trên mảng thay vì chuỗi.

### Bài liên quan (cùng tag)

- [208. Implement Trie (Prefix Tree)](#p0208) (Design, Hash Table, String, Trie)
- [676. Implement Magic Dictionary](#p0676) (Design, Hash Table, String, Trie)
- [745. Prefix and Suffix Search](#p0745) (Design, Hash Table, String, Trie)
- [2227. Encrypt and Decrypt Strings](#p2227) (Design, Hash Table, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Hash Table, String, Trie)

---

## <a id="p0720"></a>720. Longest Word in Dictionary

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Trie, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-word-in-dictionary/) · [Lời giải 4 ngôn ngữ](../../medium/0720-longest-word-in-dictionary/) · **[▶ Xem hoạt hình](../../medium/0720-longest-word-in-dictionary/animation.html)**

### Bài toán hỏi gì

Cho một danh sách từ. Tìm từ dài nhất có thể "xây" dần từng chữ cái, nghĩa là mọi tiền tố của nó (bỏ dần chữ cuối) cũng đều có trong danh sách. Nếu nhiều từ cùng dài, chọn từ nhỏ nhất theo thứ tự từ điển; không có từ nào thì trả về chuỗi rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestWord(words: string[]) → string`

```text
words = ["w", "wo", "wor", "worl", "world"]
→ "world"

words = ["a", "banana", "app", "appl", "ap", "apply", "apple"]
→ "apple"

words = ["b", "ba", "a", "ab"]
→ "ab"
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `"apple"` xây dần được qua `a`, `ap`, `app`, `appl`, tất cả đều có trong danh sách. `"apply"` cũng vậy và cùng dài 5, nhưng `"apple"` nhỏ hơn theo thứ tự từ điển. `"banana"` dài hơn nhưng thiếu ngay tiền tố `b`.

### Giới hạn

- `1 ≤ words.length ≤ 1000`
- `1 ≤ words[i].length ≤ 30`
- `words[i]` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** với mỗi từ, kiểm tra từng tiền tố có trong một tập hợp không. Với tổng độ dài S, mỗi từ dài L tốn O(L²) để cắt chuỗi, vẫn chấp nhận được nhưng lặp lại nhiều việc.
- **Quan sát then chốt:** một từ xây được **khi và chỉ khi** từ đó bỏ đi chữ cuối cũng xây được (chuỗi rỗng coi như xây được). Đây là định nghĩa **đệ quy**: thông tin của từ dài phụ thuộc vào đúng một từ ngắn hơn một chữ.
- Vậy nếu xét các từ theo **độ dài tăng dần**, khi tới một từ thì tiền tố của nó đã được quyết định xong. Chỉ cần một tập `built` chứa các từ đã xây được và một phép tra.
- Còn chuyện hòa: nếu trong cùng độ dài ta cũng sắp xếp **theo bảng chữ cái**, thì từ xây được **đầu tiên** của mỗi độ dài mới chính là từ nhỏ nhất. Chỉ cập nhật đáp án khi độ dài **tăng ngặt**.
- Cách khác là dựng **Trie** rồi DFS chỉ đi qua các nút đánh dấu "kết thúc từ"; ý tưởng giống hệt, chỉ là cấu trúc khác.

### Kiến thức cần có trước

- Tập hợp băm và sắp xếp với khóa ghép (độ dài, chuỗi).
- Khái niệm tiền tố; biết Trie là một điểm cộng ([208. Implement Trie (Prefix Tree)](#p0208)).

### Ý tưởng và sơ đồ

Với các từ `["b", "ba", "a", "ab"]`, sau khi sắp xếp: `a, b, ab, ba`.

```mermaid
flowchart LR
    S["built = {''}<br/>best = ''"] --> A["'a': '' có<br/>best = 'a'"]
    A --> B["'b': '' có<br/>cùng độ dài, giữ 'a'"]
    B --> C["'ab': 'a' có<br/>best = 'ab'"]
    C --> D["'ba': 'b' có<br/>cùng độ dài, giữ 'ab'"]
    D --> R(["Kết quả 'ab'"])
```

Quan hệ "xây từ" tạo thành một cây (chính là Trie), từ cần tìm là đường đi sâu nhất mà mọi nút đều là từ:

```mermaid
flowchart TD
    E["(rỗng)"] --> W1["w"] --> W2["wo"] --> W3["wor"] --> W4["worl"] --> W5(["world"])
```

### Các bước giải

1. Sắp xếp các từ theo (độ dài, chuỗi).
2. `built = {""}`, `best = ""`.
3. Với mỗi từ: nếu `word[:-1]` thuộc `built` thì thêm từ vào `built`; nếu nó dài hơn `best` thì cập nhật `best`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(S log n) cho việc sắp xếp (so sánh chuỗi) cộng O(S) cho cắt và tra cứu, S là tổng độ dài các từ.
- **Bộ nhớ:** O(S) cho tập `built`.

### Sau bài này bạn nên biết

- Khi một thuộc tính được định nghĩa qua "phiên bản nhỏ hơn một bước", hãy **xử lý theo thứ tự kích thước** để phụ thuộc luôn có sẵn, giống DP.
- Chọn khóa sắp xếp khéo có thể giải quyết luôn quy tắc phá hòa, khỏi viết so sánh riêng.
- Cẩn thận thứ tự so sánh chuỗi trong C#: dùng `StringComparer.Ordinal` để khớp với thứ tự mã ký tự.

### Bài nâng cao gợi ý

- [208. Implement Trie (Prefix Tree)](#p0208): cài đặt cấu trúc mà bài này có thể dùng thay cho tập băm.
- [648. Replace Words](#p0648): dùng Trie để tìm tiền tố ngắn nhất có trong từ điển.
- [211. Design Add and Search Words Data Structure](#p0211): Trie kết hợp tìm kiếm với ký tự đại diện.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, Sorting, String, Trie)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Hash Table, Sorting, String, Trie)
- [1948. Delete Duplicate Folders in System](#p1948) (Array, Hash Table, Sorting, String, Trie)
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Array, Hash Table, Sorting, String)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String, Trie)

---

## <a id="p0745"></a>745. Prefix and Suffix Search

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Design, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/prefix-and-suffix-search/) · [Lời giải 4 ngôn ngữ](../../hard/0745-prefix-and-suffix-search/) · **[▶ Xem hoạt hình](../../hard/0745-prefix-and-suffix-search/animation.html)**

### Bài toán hỏi gì

Thiết kế lớp `WordFilter` nhận một danh sách từ. Truy vấn `f(pref, suff)` trả về **chỉ số lớn nhất** của một từ vừa bắt đầu bằng `pref` vừa kết thúc bằng `suff`, hoặc -1 nếu không có từ nào như vậy.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
WordFilter(words: string[])
f(pref: string, suff: string) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
WordFilter(["apple", "apply", "ape", "apex"])
f("ap", "e") → 2
f("app", "y") → 1
f("a", "x") → 3
f("b", "e") → -1
f("apple", "apple") → 0
f("a", "p") → -1
```

### Giải thích ví dụ

`f("ap", "e")` khớp với `"apple"` (chỉ số 0) và `"ape"` (chỉ số 2), lấy chỉ số lớn hơn là `2`. `f("apple", "apple")` cho `0` vì cả từ được phép vừa là phần đầu vừa là phần cuối. `f("a", "p")` cho `-1` vì không từ nào kết thúc bằng `p`.

### Giới hạn

- `1 ≤ words.length ≤ 10⁴`
- `1 ≤ words[i].length ≤ 7`
- `1 ≤ pref.length, suff.length ≤ 7`
- `words[i]`, `pref` và `suff` chỉ gồm chữ cái tiếng Anh viết thường
- Có tối đa `10⁴` lệnh gọi hàm `f`

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn duyệt mọi từ từ cuối lên, kiểm tra tiền tố và hậu tố. Với 10⁴ từ và 10⁴ truy vấn là khoảng 10⁸ phép so sánh chuỗi: quá chậm.
- **Câu hỏi then chốt:** dữ liệu cố định, truy vấn nhiều. Vậy hãy **trả giá lúc dựng** để truy vấn rẻ. Câu hỏi là: có bao nhiêu cặp `(tiền tố, hậu tố)` khác nhau mà một từ thỏa mãn?
- **Quan sát:** mỗi từ dài tối đa 7 ký tự, nên có tối đa 8 tiền tố và 8 hậu tố (kể cả chuỗi rỗng), tức chỉ **64 cặp**. Với 10⁴ từ, tổng cộng khoảng 640 nghìn cặp: hoàn toàn lưu được.
- Ghép mỗi cặp thành một khóa `tiền_tố + "#" + hậu_tố` và lưu vào bảng băm, giá trị là chỉ số từ. Thêm các từ **theo thứ tự**, từ sau ghi đè từ trước, nên mỗi khóa tự động giữ chỉ số lớn nhất.
- Ký tự `#` (không phải chữ thường) ngăn hai cách tách khác nhau trùng khóa: `"ab" + "c"` khác `"a" + "bc"`.
- **Cách khác, cùng tinh thần:** trie chứa các chuỗi `hậu_tố + "#" + từ`; truy vấn đi theo `suff + "#" + pref`. Mỗi nút trie lưu chỉ số lớn nhất đi qua nó. Hai cách cùng ý tưởng "liệt kê mọi hậu tố lúc dựng"; bảng băm ngắn gọn hơn khi từ ngắn.

### Kiến thức cần có trước

- Bảng băm với khóa là chuỗi.
- Trie và truy vấn theo tiền tố: [208. Implement Trie (Prefix Tree)](#p0208).
- Đánh đổi chi phí dựng và chi phí truy vấn trong bài thiết kế.

### Ý tưởng và sơ đồ

Các khóa sinh ra từ từ `"ape"` ở chỉ số 2 (chỉ liệt kê một phần):

```mermaid
flowchart LR
    W["ape (chỉ số 2)"] --> P0["tiền tố ''"]
    W --> P1["tiền tố 'a'"]
    W --> P3["tiền tố 'ape'"]
    P1 --> K1["'a#e' → 2"]
    P1 --> K2["'a#pe' → 2"]
    P1 --> K3["'a#' → 2"]
    P0 --> K4["'#ape' → 2"]
    P3 --> K5["'ape#ape' → 2"]
```

Toàn bộ vòng đời của cấu trúc:

```mermaid
flowchart TD
    C["Dựng: với từ w ở chỉ số i<br/>mọi tiền tố p, mọi hậu tố s"] --> S["index[p + '#' + s] = i<br/>(từ sau ghi đè từ trước)"]
    S --> Q["Truy vấn f(pref, suff)"]
    Q --> L{"pref + '#' + suff có trong index?"}
    L -- "Có" --> R1(["Trả về chỉ số đã lưu"])
    L -- "Không" --> R2(["Trả về -1"])
```

### Các bước giải

1. Hàm dựng: với mỗi từ `w` tại chỉ số `i`, với mỗi độ dài tiền tố `p` từ 0 đến `len(w)` và mỗi vị trí bắt đầu hậu tố `s` từ 0 đến `len(w)`, gán `index[w[:p] + "#" + w[s:]] = i`.
2. `f(pref, suff)`: tra khóa `pref + "#" + suff`, trả về giá trị hoặc -1.

### Độ phức tạp

- **Thời gian:** dựng O(N · L³) (L² khóa mỗi từ, mỗi khóa dài tối đa 2L, với L ≤ 7); mỗi truy vấn O(L) để tạo và băm khóa.
- **Bộ nhớ:** O(N · L³) cho các khóa.

### Sau bài này bạn nên biết

- Trong bài thiết kế, hãy hỏi: **tập truy vấn có thể có là bao lớn?** Nếu nhỏ, tính trước tất cả.
- Mẹo **ghép khóa với ký tự phân cách** để biến truy vấn hai điều kiện thành một lần tra bảng.
- Ghi đè theo thứ tự chèn là cách rẻ để giữ "chỉ số lớn nhất" mà không cần so sánh.
- Ràng buộc nhỏ (độ dài ≤ 7) thường là gợi ý về lời giải liệt kê.

### Bài nâng cao gợi ý

- [208. Implement Trie (Prefix Tree)](#p0208): cấu trúc trie nền tảng cho các truy vấn tiền tố.
- [211. Design Add and Search Words Data Structure](#p0211): trie với ký tự đại diện, kết hợp DFS.
- [1032. Stream of Characters](#p1032): trie trên các từ đảo ngược để khớp hậu tố của luồng ký tự.

### Bài liên quan (cùng tag)

- [2227. Encrypt and Decrypt Strings](#p2227) (Array, Design, Hash Table, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String, Trie)
- [208. Implement Trie (Prefix Tree)](#p0208) (Design, Hash Table, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String, Trie)
- [648. Replace Words](#p0648) (Array, Hash Table, String, Trie)

---

## <a id="p0820"></a>820. Short Encoding of Words

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, String, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/short-encoding-of-words/) · [Lời giải 4 ngôn ngữ](../../medium/0820-short-encoding-of-words/) · **[▶ Xem hoạt hình](../../medium/0820-short-encoding-of-words/animation.html)**

### Bài toán hỏi gì

Cần ghép mọi từ vào một chuỗi tham chiếu sao cho mỗi từ đọc được bằng cách bắt đầu ở một chỉ số nào đó và dừng ngay trước ký tự `#` kế tiếp. Tìm độ dài ngắn nhất của chuỗi đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumLengthEncoding(words: string[]) → int`

```text
words = ["time", "me", "bell"]
→ 10

words = ["t"]
→ 2

words = ["time", "time", "time"]
→ 5
```

### Giải thích ví dụ

Chuỗi `"time#bell#"` dài 10 là đủ cho cả ba từ: `time` đọc từ chỉ số 0, `bell` đọc từ chỉ số 5, còn `me` đọc từ chỉ số 2, nằm sẵn trong đuôi của `time` nên không cần viết thêm.

### Giới hạn

- `1 ≤ words.length ≤ 2000`
- `1 ≤ words[i].length ≤ 7`
- `words[i]` chỉ gồm chữ cái viết thường

### Cách nghĩ

- **Ngây thơ:** nối từng từ với `#`: tổng `len + 1` của mọi từ. Câu hỏi là khi nào hai từ **dùng chung chỗ** được.
- **Quan sát then chốt:** mỗi từ phải kết thúc ngay trước một `#`. Vậy từ `w` nằm gọn trong đoạn `u#` chỉ khi `w` là **hậu tố** của `u`: `me` đọc được từ bên trong `time#`. Tiền tố thì không dùng chung được, vì sau tiền tố không có `#`.
- Từ nào là hậu tố thật sự của một từ khác thì "miễn phí"; mọi từ còn lại (kể cả trùng lặp chỉ tính một lần) cần một đoạn `từ#` riêng, và các đoạn này đủ chứa hết các từ kia. Đáp án = tổng `len + 1` của các từ **không phải hậu tố** của từ nào khác.
- **Cài đặt:** bỏ tất cả từ vào tập băm, rồi với mỗi từ xoá mọi hậu tố thật sự của nó khỏi tập. Từ ngắn nên số hậu tố ít. Cách thay thế là **trie của từ đảo ngược**: hậu tố trở thành tiền tố, các từ cần giữ là những lá của trie.

### Kiến thức cần có trước

- Tiền tố và hậu tố của chuỗi, cắt chuỗi con.
- Tập băm và việc loại trùng.
- Trie, như trong [208. Implement Trie (Prefix Tree)](#p0208), cho cách giải thứ hai.

### Ý tưởng và sơ đồ

Với `["time", "me", "bell"]`, `me` là hậu tố của `time` nên được hấp thụ:

```mermaid
flowchart LR
    W1["time"] --> K1["giữ: time#"]
    W2["me"] -- "hậu tố của time" --> K1
    W3["bell"] --> K2["giữ: bell#"]
    K1 --> R(["time#bell#<br/>độ dài 5 + 5 = 10"])
    K2 --> R
```

Nhìn theo trie của từ đảo ngược, các từ cần giữ là các nhánh tận cùng:

```mermaid
flowchart TD
    ROOT["gốc"] --> E["e"]
    ROOT --> L1["l"]
    E --> M["m: từ 'me' (không phải lá)"]
    M --> I["i"]
    I --> T["t: từ 'time' (lá, độ sâu 4)"]
    L1 --> L2["l"]
    L2 --> E2["e"]
    E2 --> B["b: từ 'bell' (lá, độ sâu 4)"]
```

Tổng (độ sâu lá + 1) = 5 + 5 = 10.

### Các bước giải

1. Đưa mọi từ vào tập băm (tự loại trùng).
2. Với mỗi từ, xoá mọi hậu tố `word[k:]` với `k >= 1` khỏi tập.
3. Cộng `len(word) + 1` cho các từ còn lại và trả về.

### Độ phức tạp

- **Thời gian:** O(tổng len(w)²): mỗi từ sinh O(len) hậu tố, mỗi hậu tố băm mất O(len). Với từ ngắn, gần như tuyến tính.
- **Bộ nhớ:** O(tổng len(w)) cho tập băm.

### Sau bài này bạn nên biết

- Xác định **ràng buộc vị trí** (từ phải kết thúc trước `#`) sẽ cho biết chia sẻ theo tiền tố hay hậu tố.
- Bài về hậu tố thường đổi thành bài về tiền tố bằng cách **đảo ngược chuỗi**, rồi dùng trie.
- Nhớ xử lý từ trùng lặp: tập băm tự gộp chúng.

### Bài nâng cao gợi ý

- [208. Implement Trie (Prefix Tree)](#p0208): nền tảng của cách giải bằng trie.
- [648. Replace Words](#p0648): thay từ bằng gốc ngắn nhất, dùng trie tiền tố.
- [1032. Stream of Characters](#p1032): kiểm tra hậu tố của luồng ký tự bằng trie của từ đảo ngược.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String, Trie)
- [648. Replace Words](#p0648) (Array, Hash Table, String, Trie)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, String, Trie)
- [720. Longest Word in Dictionary](#p0720) (Array, Hash Table, String, Trie)

---

## <a id="p1032"></a>1032. Stream of Characters

**Độ khó:** Khó · **Tag:** Array, String, Design, Trie, Data Stream, Aho–Corasick Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/stream-of-characters/) · [Lời giải 4 ngôn ngữ](../../hard/1032-stream-of-characters/) · **[▶ Xem hoạt hình](../../hard/1032-stream-of-characters/animation.html)**

### Bài toán hỏi gì

Thiết kế lớp `StreamChecker` nhận một danh sách từ. Sau đó các chữ cái tới lần lượt từng chữ một; sau mỗi chữ, cho biết có từ nào trong danh sách là **hậu tố** của toàn bộ chuỗi đã nhận hay không.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
StreamChecker(words: string[])
query(letter: string) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
StreamChecker(["cd", "f", "kl"])
query("a") → false
query("b") → false
query("c") → false
query("d") → true
query("e") → false
query("f") → true
query("g") → false
query("h") → false
query("i") → false
query("j") → false
query("k") → false
query("l") → true
```

### Giải thích ví dụ

Sau khi nhận `d`, chuỗi là `"abcd"`, kết thúc bằng `"cd"` nên trả về `true`. Chữ `f` tự nó là một từ trong danh sách. Tới chữ `l`, chuỗi kết thúc bằng `"kl"`. Các lần gọi khác không có từ nào trùng với phần đuôi, ví dụ `k` mới chỉ là nửa đầu của `"kl"`.

### Giới hạn

- `1 ≤ words.length ≤ 2000`
- `1 ≤ words[i].length ≤ 200`
- `words[i]` chỉ gồm chữ cái tiếng Anh viết thường
- `letter` là một chữ cái tiếng Anh viết thường
- Có tối đa `4·10⁴` lệnh gọi `query`

### Cách nghĩ

- **Ngây thơ:** sau mỗi chữ, với mỗi từ, so sánh từ đó với phần cuối của luồng. Chi phí mỗi truy vấn là tổng độ dài các từ, quá chậm khi có hàng nghìn từ và hàng chục nghìn truy vấn.
- **Trie xuôi thì sao?** Trie trả lời nhanh câu hỏi "có từ nào **bắt đầu** bằng ...". Nhưng ở đây từ phải **kết thúc** đúng tại chữ mới nhất, còn điểm bắt đầu thì chưa biết. Nếu dùng trie xuôi, ta phải giữ nhiều con trỏ đang "dở dang" cùng lúc.
- **Câu hỏi then chốt:** điểm nào của khớp là **cố định**? Chính là chữ mới nhất. Vậy hãy đọc luồng **ngược** từ chữ mới nhất về quá khứ, và lưu các từ **viết ngược** vào trie. Hậu tố của luồng trở thành **tiền tố** của luồng đảo ngược, đúng thứ trie làm tốt.
- Mỗi truy vấn đi xuống trie theo chữ mới nhất, rồi chữ trước đó, ... Gặp nút đánh dấu kết thúc từ thì trả `true`; đứt đường thì trả `false`. Không bao giờ cần đọc lùi quá độ dài từ dài nhất `W`, nên chỉ cần giữ `W` chữ gần nhất.
- Hướng khác là thuật toán **Aho–Corasick** (trie xuôi + liên kết thất bại) cho O(1) khấu hao mỗi chữ, nhưng cài đặt phức tạp hơn nhiều; trie ngược là đủ với giới hạn của bài.

### Kiến thức cần có trước

- Cây tiền tố (trie): chèn và đi theo từng ký tự ([208. Implement Trie (Prefix Tree)](#p0208)).
- Hàng đợi hai đầu / bộ đệm vòng có kích thước giới hạn.
- Thiết kế lớp có trạng thái giữa các lần gọi.

### Ý tưởng và sơ đồ

Với `words = ["cd", "f", "kl"]`, trie chứa các từ viết ngược `"dc"`, `"f"`, `"lk"`:

```mermaid
flowchart TD
    R["gốc"] -- "d" --> D["d"]
    D -- "c" --> DC(["dc: hết từ 'cd'"])
    R -- "f" --> F(["f: hết từ 'f'"])
    R -- "l" --> L["l"]
    L -- "k" --> LK(["lk: hết từ 'kl'"])
```

Luồng `a b c d`: khi chữ `d` tới, đọc ngược `d, c, b, a`:

```mermaid
flowchart LR
    Q["query('d')<br/>luồng: a b c d"] --> S1["đọc d: có nhánh d"]
    S1 --> S2["đọc c: tới nút 'dc'<br/>đánh dấu hết từ"]
    S2 --> T(["true"])
    Q2["query('e')<br/>luồng: a b c d e"] --> X["đọc e: gốc không có nhánh e"]
    X --> FA(["false"])
```

### Các bước giải

1. Hàm dựng: chèn từng từ **theo thứ tự ngược** vào trie, đánh dấu nút cuối. Ghi lại độ dài lớn nhất `W`.
2. `query(letter)`: thêm chữ vào luồng (giữ tối đa `W` chữ gần nhất).
3. Từ gốc trie, duyệt luồng từ chữ mới nhất về cũ:
   - không có nhánh tương ứng: trả `false`;
   - nút hiện tại là kết thúc một từ: trả `true`.
4. Hết chữ mà chưa gặp kết thúc: trả `false`.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ) để dựng; O(W) mỗi truy vấn.
- **Bộ nhớ:** O(tổng độ dài các từ) cho trie, cộng bộ đệm luồng (O(W) nếu giới hạn kích thước).

### Sau bài này bạn nên biết

- **Khớp hậu tố = khớp tiền tố trên chuỗi đảo ngược.** Đảo chiều dữ liệu để đưa bài toán về công cụ quen thuộc.
- Tìm phần **cố định** của bài toán (ở đây là chữ cuối) và bắt đầu duyệt từ đó.
- Với luồng dữ liệu, xác định **lượng lịch sử tối thiểu** cần giữ (ở đây `W` chữ), tránh để bộ nhớ tăng vô hạn.
- Dừng sớm khi gặp từ ngắn nhất khớp: chỉ cần biết "có hay không", không cần liệt kê.

### Bài nâng cao gợi ý

- [211. Design Add and Search Words Data Structure](#p0211): trie kết hợp ký tự đại diện, luyện thiết kế lớp quanh trie.
- [212. Word Search II](#p0212): dùng trie để tìm nhiều từ cùng lúc trên lưới.
- [745. Prefix and Suffix Search](#p0745): tìm theo cả tiền tố lẫn hậu tố, mở rộng ý tưởng trie ngược.

### Bài liên quan (cùng tag)

- [745. Prefix and Suffix Search](#p0745) (Array, Design, String, Trie)
- [2227. Encrypt and Decrypt Strings](#p2227) (Array, Design, String, Trie)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String, Trie)
- [208. Implement Trie (Prefix Tree)](#p0208) (Design, String, Trie)

---

## <a id="p1268"></a>1268. Search Suggestions System

**Độ khó:** Trung bình · **Tag:** Array, String, Binary Search, Trie, Sorting, Heap (Priority Queue) · [Đề bài trên LeetCode](https://leetcode.com/problems/search-suggestions-system/) · [Lời giải 4 ngôn ngữ](../../medium/1268-search-suggestions-system/) · **[▶ Xem hoạt hình](../../medium/1268-search-suggestions-system/animation.html)**

### Bài toán hỏi gì

Có một danh sách tên sản phẩm và một từ khóa được gõ dần từng chữ. Sau mỗi chữ cái, cần gợi ý tối đa ba sản phẩm bắt đầu bằng phần đã gõ, chọn ba tên nhỏ nhất theo thứ tự từ điển. Trả về một danh sách gợi ý cho mỗi chữ cái.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `suggestedProducts(products: string[], searchWord: string) → string[][]`

```text
products = ["mobile", "mouse", "moneypot", "monitor", "mousepad"]
searchWord = "mouse"
→ [["mobile", "moneypot", "monitor"], ["mobile", "moneypot", "monitor"], ["mouse", "mousepad"], ["mouse", "mousepad"], ["mouse", "mousepad"]]

products = ["havana"], searchWord = "havana"
→ [["havana"], ["havana"], ["havana"], ["havana"], ["havana"], ["havana"]]

products = ["apple"], searchWord = "b"
→ [[]]
```

### Giải thích ví dụ

Sau khi gõ `m` rồi `mo`, cả năm sản phẩm đều khớp, và ba tên nhỏ nhất là `mobile`, `moneypot`, `monitor`. Từ lúc gõ `mou` trở đi, chỉ còn `mouse` và `mousepad` bắt đầu bằng phần đã gõ.

### Giới hạn

- `1 ≤ products.length ≤ 1000`
- `1 ≤ products[i].length ≤ 3000`
- `1 ≤ sum(products[i].length) ≤ 2·10⁴`
- Các chuỗi trong `products` đôi một khác nhau
- `products[i]` chỉ gồm chữ cái tiếng Anh viết thường
- `1 ≤ searchWord.length ≤ 1000`
- `searchWord` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** với mỗi tiền tố, lọc toàn bộ danh sách lấy các tên khớp, sắp xếp, lấy ba tên đầu. Với `m` chữ cái và `n` sản phẩm, đó là `m` lần lọc và sắp xếp, quá chậm khi cả hai lớn.
- **Câu hỏi then chốt:** trong danh sách **đã sắp xếp**, các từ có chung một tiền tố nằm ở đâu? Chúng tạo thành **một khối liền nhau**, và khối đó bắt đầu đúng tại từ đầu tiên `>= tiền tố` (vị trí lower bound).
- Ba tên nhỏ nhất có tiền tố đó chính là ba từ đầu tiên của khối. Vậy mỗi chữ cái chỉ cần **một lần tìm kiếm nhị phân** và xem tối đa ba từ.
- **Tối ưu nhỏ:** tiền tố mới kéo dài tiền tố cũ nên đứng sau hoặc bằng nó trong thứ tự từ điển; điểm bắt đầu của khối chỉ dịch sang phải. Có thể bắt đầu tìm kiếm từ vị trí cũ.
- **Cách khác:** dựng Trie, mỗi nút giữ sẵn ba từ nhỏ nhất đi qua nó. Đúng và nhanh, nhưng tốn bộ nhớ và code dài hơn. Sắp xếp + tìm kiếm nhị phân gọn hơn nhiều.

### Kiến thức cần có trước

- Sắp xếp chuỗi theo thứ tự từ điển (so sánh theo mã ký tự, không theo locale).
- Tìm kiếm nhị phân dạng lower bound, như [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Khái niệm Trie, để so sánh với cách giải thay thế.

### Ý tưởng và sơ đồ

Sau khi sắp xếp: `mobile, moneypot, monitor, mouse, mousepad`, từ khóa `mouse`.

```mermaid
flowchart TD
    S["Danh sách đã sắp xếp<br/>0 mobile, 1 moneypot, 2 monitor, 3 mouse, 4 mousepad"] --> P1["'m': lower bound = 0<br/>mobile, moneypot, monitor"]
    P1 --> P2["'mo': lower bound = 0<br/>mobile, moneypot, monitor"]
    P2 --> P3["'mou': lower bound = 3<br/>mouse, mousepad"]
    P3 --> P4["'mous': lower bound = 3<br/>mouse, mousepad"]
    P4 --> P5["'mouse': lower bound = 3<br/>mouse, mousepad"]
```

Điểm bắt đầu chỉ đi tới (0, 0, 3, 3, 3), không bao giờ lùi. Với mỗi tiền tố, quy trình lấy gợi ý:

```mermaid
flowchart TD
    A["prefix += chữ mới"] --> B["start = lower_bound(prefix), tìm từ start cũ"]
    B --> C["Xét sorted[start], sorted[start+1], sorted[start+2]"]
    C --> Q{"Từ đó tồn tại và<br/>bắt đầu bằng prefix?"}
    Q -- "Có" --> D["Thêm vào nhóm gợi ý"]
    Q -- "Không" --> E["Dừng: đã ra khỏi khối"]
    D --> C
    E --> F(["Nộp nhóm (có thể rỗng)"])
```

Lưu ý: khi một tiền tố không còn khớp từ nào, mọi tiền tố dài hơn cũng không khớp; nhóm rỗng `[]` vẫn phải được trả về cho từng chữ cái.

### Các bước giải

1. Sắp xếp `products` theo thứ tự mã ký tự.
2. Với mỗi chữ cái của `searchWord`, nối vào `prefix`.
3. Tìm `start` là lower bound của `prefix`, bắt đầu từ `start` trước đó.
4. Lấy tối đa ba từ từ `start` trở đi, dừng ở từ đầu tiên không có tiền tố `prefix`.
5. Thêm nhóm vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n log n · L) để sắp xếp, cộng O(m · log n · L) cho các lần tìm kiếm (L là độ dài so sánh chuỗi).
- **Bộ nhớ:** O(n) cho bản sao đã sắp xếp (không tính đầu ra).

### Sau bài này bạn nên biết

- Trong danh sách chuỗi đã sắp xếp, **các từ cùng tiền tố tạo thành một đoạn liền**, tìm được bằng lower bound. Đây là "Trie của người nghèo".
- Khi các truy vấn tăng dần (tiền tố dài dần), có thể giữ con trỏ tìm kiếm đơn điệu.
- Bẫy C#: `Array.Sort` cho chuỗi mặc định so sánh theo văn hóa (culture); dùng `StringComparer.Ordinal` để khớp thứ tự từ điển của LeetCode.
- Bẫy: nhóm rỗng vẫn là một phần tử của kết quả, không được bỏ qua.

### Bài nâng cao gợi ý

- [208. Implement Trie (Prefix Tree)](#p0208): xây cấu trúc Trie mà cách giải thay thế dùng tới.
- [211. Design Add and Search Words Data Structure](#p0211): Trie kết hợp tìm kiếm có ký tự đại diện.
- [720. Longest Word in Dictionary](#p0720): lại là tiền tố, giải được bằng sắp xếp hoặc Trie.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Heap (Priority Queue), Sorting, String, Trie)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Binary Search, Sorting, String, Trie)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Heap (Priority Queue), Sorting, String)
- [378. Kth Smallest Element in a Sorted Matrix](08-tim-kiem-nhi-phan.md#p0378) (Array, Binary Search, Heap (Priority Queue), Sorting)
- [472. Concatenated Words](#p0472) (Array, Sorting, String, Trie)
- [658. Find K Closest Elements](02-hai-con-tro.md#p0658) (Array, Binary Search, Heap (Priority Queue), Sorting)

---

## <a id="p1707"></a>1707. Maximum XOR With an Element From Array

**Độ khó:** Khó · **Tag:** Array, Bit Manipulation, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-xor-with-an-element-from-array/) · [Lời giải 4 ngôn ngữ](../../hard/1707-maximum-xor-with-an-element-from-array/) · **[▶ Xem hoạt hình](../../hard/1707-maximum-xor-with-an-element-from-array/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên không âm và nhiều truy vấn `[x, m]`. Với mỗi truy vấn, tìm giá trị lớn nhất của `x XOR v` trong số các phần tử `v` của mảng thỏa `v <= m`; nếu không có phần tử nào như vậy thì trả về `-1`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximizeXor(nums: int[], queries: int[][]) → int[]`

```text
nums = [0, 1, 2, 3, 4], queries = [[3, 1], [1, 3], [5, 6]]
→ [3, 3, 7]

nums = [5, 2, 4, 6, 6, 3], queries = [[12, 4], [8, 1], [6, 3]]
→ [15, -1, 5]

nums = [7], queries = [[0, 6], [0, 7]]
→ [-1, 7]
```

### Giải thích ví dụ

Truy vấn `[3, 1]` chỉ dùng được 0 và 1: `3 XOR 0 = 3` lớn hơn `3 XOR 1 = 2`. Truy vấn `[1, 3]` dùng được 0 tới 3, tốt nhất là `1 XOR 2 = 3`. Truy vấn `[5, 6]` dùng được cả mảng, tốt nhất là `5 XOR 2 = 7`.

### Giới hạn

- `1 ≤ nums.length, queries.length ≤ 10⁵`
- `queries[i].length = 2`
- `0 ≤ nums[j], x_i, m_i ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, duyệt cả mảng: O(n·q), tới `10^10` phép tính.
- **Bỏ ràng buộc `m` trước:** "XOR lớn nhất của `x` với một phần tử trong tập" là bài quen thuộc. Lưu các số vào **trie nhị phân** (bit cao trước). Đi từ bit cao xuống, mỗi bước ưu tiên nhánh có bit **ngược** với bit của `x`, vì một bit 1 ở vị trí cao đáng giá hơn mọi tổ hợp bit thấp hơn cộng lại. Đây là tham lam đúng trên các bit.
- **Thêm ràng buộc `m`:** mỗi truy vấn được phép dùng một tập con khác nhau. Xây trie riêng cho từng truy vấn thì quá đắt.
- **Câu hỏi then chốt:** có bắt buộc trả lời truy vấn theo thứ tự đề cho không? Không! Ta biết hết truy vấn từ đầu, nên có thể **xử lý ngoại tuyến (offline)**: sắp xếp truy vấn theo `m` tăng dần, sắp xếp mảng. Trước mỗi truy vấn, chèn vào trie mọi số `<= m` chưa được chèn. Tập số được phép chỉ **lớn dần**, nên trie chỉ cần thêm, không bao giờ xóa, và mỗi số được chèn đúng một lần.
- Cuối cùng ghi đáp án vào đúng vị trí gốc của truy vấn.

### Kiến thức cần có trước

- Phép XOR và thao tác bit: lấy bit thứ `b` bằng `(v >> b) & 1`.
- Cây tiền tố (trie): [208. Implement Trie (Prefix Tree)](#p0208).
- XOR lớn nhất bằng trie nhị phân: [421. Maximum XOR of Two Numbers in an Array](#p0421).
- Sắp xếp chỉ số theo một khóa để xử lý truy vấn ngoại tuyến.

### Ý tưởng và sơ đồ

Luồng xử lý ngoại tuyến:

```mermaid
flowchart TD
    A["Sắp xếp nums tăng dần"] --> B["Sắp xếp truy vấn theo m tăng dần"]
    B --> C["Lấy truy vấn (x, m) tiếp theo"]
    C --> D["Chèn vào trie mọi nums[j] <= m chưa chèn"]
    D --> E{"Trie rỗng?"}
    E -- "Có" --> F["Đáp án -1"]
    E -- "Không" --> G["Đi trie từ bit cao:<br/>ưu tiên bit ngược với x"]
    F --> H["Ghi vào vị trí gốc"]
    G --> H
    H --> C
```

Đi trie với `x = 5` (`101`) khi trie chứa `{0, 1, 2, 3, 4}` (xét 3 bit cho gọn):

```mermaid
flowchart LR
    S["Bit 2: x có 1<br/>muốn 0: có<br/>kết quả 1xx"] --> T["Bit 1: x có 0<br/>muốn 1: có<br/>kết quả 11x"]
    T --> U["Bit 0: x có 1<br/>muốn 0: có<br/>kết quả 111"]
    U --> R(["XOR = 7, với v = 2"])
```

### Các bước giải

1. Sắp xếp `nums`; sắp xếp chỉ số truy vấn theo `m`.
2. Với mỗi truy vấn theo thứ tự đó, chèn các số `<= m` còn lại vào trie (30 bit, từ bit 29 xuống bit 0).
3. Nếu chưa chèn số nào, đáp án là `-1`.
4. Ngược lại, đi từ gốc: nếu có con với bit ngược bit của `x`, đi vào đó và bật bit tương ứng trong kết quả; nếu không, đi vào con còn lại.
5. Ghi kết quả vào vị trí gốc của truy vấn.

### Độ phức tạp

- **Thời gian:** O(n log n + q log q + 30·(n + q)): sắp xếp, rồi mỗi lần chèn hoặc truy vấn đi qua 30 bit.
- **Bộ nhớ:** O(30·n) cho trie (lưu bằng mảng phẳng cho nhanh).

### Sau bài này bạn nên biết

- **Truy vấn ngoại tuyến:** khi ràng buộc của truy vấn là một ngưỡng, sắp xếp truy vấn theo ngưỡng để cấu trúc dữ liệu chỉ phải **thêm dần**.
- **Trie nhị phân + tham lam bit cao** là công cụ chuẩn cho mọi bài "XOR lớn nhất".
- Lưu trie bằng mảng chỉ số (thay vì đối tượng) giúp nhanh và tiết kiệm bộ nhớ khi có tới `3·10^6` nút.
- Đừng quên trường hợp không có phần tử hợp lệ: trả `-1`.

### Bài nâng cao gợi ý

- [421. Maximum XOR of Two Numbers in an Array](#p0421): bài gốc về trie nhị phân và XOR lớn nhất.
- [1697. Checking Existence of Edge Length Limited Paths](14-do-thi-bfs-dfs.md#p1697): cùng kỹ thuật sắp xếp truy vấn theo ngưỡng, nhưng kết hợp với DSU.
- [1938. Maximum Genetic Difference Query](#p1938): trie nhị phân có cả thêm và xóa, duyệt DFS trên cây.
- [2935. Maximum Strong Pair XOR II](#p2935): trie nhị phân kết hợp cửa sổ trượt, cần xóa số khỏi trie.

### Bài liên quan (cùng tag)

- [421. Maximum XOR of Two Numbers in an Array](#p0421) (Array, Bit Manipulation, Trie)
- [1178. Number of Valid Words for Each Puzzle](05-toan-va-bit.md#p1178) (Array, Bit Manipulation, Trie)
- [1803. Count Pairs With XOR in a Range](#p1803) (Array, Bit Manipulation, Trie)
- [1938. Maximum Genetic Difference Query](#p1938) (Array, Bit Manipulation, Trie)
- [2932. Maximum Strong Pair XOR I](05-toan-va-bit.md#p2932) (Array, Bit Manipulation, Trie)
- [2935. Maximum Strong Pair XOR II](#p2935) (Array, Bit Manipulation, Trie)

---

## <a id="p1803"></a>1803. Count Pairs With XOR in a Range

**Độ khó:** Khó · **Tag:** Array, Bit Manipulation, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/count-pairs-with-xor-in-a-range/) · [Lời giải 4 ngôn ngữ](../../hard/1803-count-pairs-with-xor-in-a-range/) · **[▶ Xem hoạt hình](../../hard/1803-count-pairs-with-xor-in-a-range/animation.html)**

### Bài toán hỏi gì

Đếm số cặp chỉ số `i < j` mà `nums[i] XOR nums[j]` nằm trong đoạn `[low, high]`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countPairs(nums: int[], low: int, high: int) → int`

```text
nums = [1, 4, 2, 7], low = 2, high = 6
→ 6

nums = [9, 8, 4, 2, 1], low = 5, high = 14
→ 8

nums = [5], low = 1, high = 20000
→ 0
```

### Giải thích ví dụ

XOR của sáu cặp là: `1` và `4` cho 5, `1` và `2` cho 3, `1` và `7` cho 6, `4` và `2` cho 6, `4` và `7` cho 3, `2` và `7` cho 5. Tất cả đều nằm trong `[2, 6]` nên có 6 cặp.

### Giới hạn

- `1 ≤ nums.length ≤ 2·10⁴`
- `1 ≤ nums[i] ≤ 2·10⁴`
- `1 ≤ low ≤ high ≤ 2·10⁴`

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp, O(n²). Với `n` cỡ 2·10^4 là khoảng 2·10^8 phép XOR, quá sát giới hạn.
- **Bước 1, đổi "đoạn" thành "dưới ngưỡng":** số cặp có XOR trong `[low, high]` bằng số cặp có XOR `< high + 1` trừ số cặp có XOR `< low`. Giờ ta chỉ cần một câu hỏi: với `x` cho trước, có bao nhiêu `y` đã gặp mà `x ^ y < limit`?
- **Bước 2, so sánh từng bit từ cao xuống:** hai số so sánh theo bit cao nhất khác nhau. Khi duyệt bit `b` từ cao xuống thấp, giả sử các bit cao hơn của `x ^ y` đang **bằng** các bit của `limit`:
  - Nếu bit `b` của `limit` là 1: những `y` có bit `b` **giống** `x` làm bit XOR bằng 0 < 1, nên **cả nhóm** đó chắc chắn nhỏ hơn `limit`, cộng hết vào. Nhóm còn lại (bit khác `x`) có XOR bit bằng 1, vẫn đang bằng `limit`, đi tiếp vào nhóm đó.
  - Nếu bit `b` của `limit` là 0: bit XOR buộc phải là 0, chỉ đi tiếp vào nhóm `y` có bit giống `x`.
- "Nhóm các số có chung tiền tố bit" chính là một nút của **trie nhị phân**. Lưu ở mỗi nút số lượng số đi qua nó thì "cộng cả nhóm" là O(1).
- Duyệt mảng, **hỏi trước rồi mới chèn** `x`, để mỗi cặp được đếm đúng một lần.

### Kiến thức cần có trước

- Phép XOR và cách đọc bit thứ `b`: `(x >> b) & 1`.
- Trie nhị phân cho số nguyên, như trong [421. Maximum XOR of Two Numbers in an Array](#p0421).
- Mẹo đếm trong đoạn bằng hiệu hai lần đếm "dưới ngưỡng" (giống tổng tiền tố).

### Ý tưởng và sơ đồ

Quyết định tại mỗi bit khi đếm `y` với `x ^ y < limit`:

```mermaid
flowchart TD
    S["Ở nút hiện tại, xét bit b"] --> Q{"Bit b của limit?"}
    Q -- "1" --> A["Cộng cnt của nhánh có bit = bit của x<br/>(XOR bit 0, chắc chắn nhỏ hơn)"]
    A --> B["Đi sang nhánh bit khác x<br/>(XOR bit 1, vẫn bằng limit)"]
    Q -- "0" --> C["Chỉ đi vào nhánh bit = bit của x"]
    B --> N{"Nhánh tồn tại?"}
    C --> N
    N -- "Có" --> S
    N -- "Không" --> R(["Dừng, trả về tổng đã cộng"])
```

Ví dụ nhỏ với 3 bit: trie chứa `y = 1 (001)` và `y = 4 (100)`, hỏi `x = 2 (010)`, `limit = 4 (100)`:

```mermaid
flowchart LR
    R0["Gốc"] --> B2["Bit 2: limit có 1, x có 0<br/>nhánh 0 chứa {1}: cộng 1<br/>đi sang nhánh 1 chứa {4}"]
    B2 --> B1["Bit 1: limit có 0, x có 1<br/>cần nhánh 1, nhưng 4 có bit 1 = 0"]
    B1 --> K(["Không có nhánh, kết quả 1"])
```

Kiểm tra lại: `2 ^ 1 = 3 < 4` được đếm, `2 ^ 4 = 6` không. Đúng.

### Các bước giải

1. Dựng trie 15 bit (giá trị nhỏ hơn 2^15); mỗi nút có hai con và một biến đếm.
2. Với mỗi `x` theo thứ tự: `ans += less(x, high + 1) - less(x, low)`, sau đó chèn `x`.
3. `less(x, limit)` đi từ bit 14 xuống bit 0 theo sơ đồ trên.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n · B) với B = 15 số bit.
- **Bộ nhớ:** O(n · B) nút trie.

### Sau bài này bạn nên biết

- **Đếm trong đoạn = hiệu hai lần đếm dưới ngưỡng**: biến điều kiện hai phía thành một phía, dễ xử lý hơn nhiều.
- Trie nhị phân không chỉ để tìm XOR lớn nhất mà còn để **đếm** theo so sánh với một ngưỡng, nhờ biến đếm ở mỗi nút.
- So sánh số theo bit: bit cao nhất khác nhau quyết định thứ tự; "đang bằng" thì phải đi tiếp.
- Bẫy: dùng `high + 1` (không phải `high`) để đếm XOR `<= high`; hỏi trước khi chèn để không ghép phần tử với chính nó.

### Bài nâng cao gợi ý

- [421. Maximum XOR of Two Numbers in an Array](#p0421): bài trie nhị phân nền tảng, tham lam chọn nhánh ngược bit.
- [1707. Maximum XOR With an Element From Array](#p1707): trie kết hợp xử lý truy vấn ngoại tuyến theo thứ tự.
- [795. Number of Subarrays with Bounded Maximum](02-hai-con-tro.md#p0795): cùng mẹo "đếm trong đoạn bằng hiệu hai ngưỡng".

### Bài liên quan (cùng tag)

- [421. Maximum XOR of Two Numbers in an Array](#p0421) (Array, Bit Manipulation, Trie)
- [1178. Number of Valid Words for Each Puzzle](05-toan-va-bit.md#p1178) (Array, Bit Manipulation, Trie)
- [1707. Maximum XOR With an Element From Array](#p1707) (Array, Bit Manipulation, Trie)
- [1938. Maximum Genetic Difference Query](#p1938) (Array, Bit Manipulation, Trie)
- [2932. Maximum Strong Pair XOR I](05-toan-va-bit.md#p2932) (Array, Bit Manipulation, Trie)
- [2935. Maximum Strong Pair XOR II](#p2935) (Array, Bit Manipulation, Trie)

---

## <a id="p1938"></a>1938. Maximum Genetic Difference Query

**Độ khó:** Khó · **Tag:** Array, Hash Table, Bit Manipulation, Depth-First Search, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-genetic-difference-query/) · [Lời giải 4 ngôn ngữ](../../hard/1938-maximum-genetic-difference-query/) · **[▶ Xem hoạt hình](../../hard/1938-maximum-genetic-difference-query/animation.html)**

### Bài toán hỏi gì

Cho một cây có gốc, mỗi nút mang nhãn chính là chỉ số của nó. Mỗi truy vấn gồm một nút và một giá trị `val`; hãy tìm giá trị XOR lớn nhất giữa `val` và nhãn của một nút bất kỳ trên đường đi từ nút đó lên tới gốc (tính cả chính nút đó).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxGeneticDifference(parents: int[], queries: int[][]) → int[]`

```text
parents = [-1, 0, 1, 1], queries = [[0, 2], [3, 2], [2, 5]]
→ [2, 3, 7]

parents = [3, 7, -1, 2, 0, 7, 0, 2]
queries = [[4, 6], [1, 15], [0, 5]]
→ [6, 14, 7]

parents = [1, 2, 3, -1], queries = [[0, 7], [0, 0], [3, 3], [1, 1]]
→ [7, 3, 0, 3]
```

### Giải thích ví dụ

Cây là gốc 0, con 1, và hai nút 2, 3 là con của 1. Truy vấn `[0, 2]` chỉ có nút 0, được `2 XOR 0 = 2`. Truy vấn `[3, 2]` xét các nút 3, 1, 0, tốt nhất là `2 XOR 1 = 3`. Truy vấn `[2, 5]` xét các nút 2, 1, 0, tốt nhất là `5 XOR 2 = 7`.

### Giới hạn

- `2 ≤ parents.length ≤ 10⁵`
- `0 ≤ parents[i] ≤ parents.length - 1` với mọi nút `i` không phải gốc
- `parents[root] = -1`
- `1 ≤ queries.length ≤ 3·10⁴`
- `0 ≤ node_i ≤ parents.length - 1`
- `0 ≤ val_i ≤ 2·10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, leo từ nút lên gốc và thử XOR từng tổ tiên. Cây có thể là một chuỗi dài 10^5, nên mỗi truy vấn tốn O(n), tổng cộng O(n·q), quá chậm.
- **Nhận ra bài con quen thuộc:** "XOR lớn nhất của `val` với một phần tử trong một tập" là bài kinh điển của **trie nhị phân**: đi từ bit cao xuống bit thấp, ở mỗi tầng cố chọn nhánh có bit **ngược** với bit của `val`, vì một bit 1 ở vị trí cao đáng giá hơn mọi bit thấp cộng lại.
- **Khó khăn thật sự:** mỗi truy vấn cần một tập khác nhau (tập tổ tiên của nút đó). Dựng một trie riêng cho từng nút thì tốn bộ nhớ và thời gian khủng khiếp.
- **Câu hỏi mở khóa:** có lúc nào tập các nút "đang sống" trùng đúng với tập tổ tiên không? Có: khi **duyệt DFS**, các nút nằm trên ngăn xếp đệ quy chính là đường đi từ gốc tới nút hiện tại.
- Vậy ta xử lý **ngoại tuyến (offline)**: gom truy vấn theo nút, duyệt DFS, vào nút thì **thêm** nhãn vào trie, rời nút thì **xóa** nhãn khỏi trie. Đứng tại nút nào thì trie chứa đúng tập cần cho các truy vấn của nút đó.
- Để xóa được, mỗi nút trie giữ một **bộ đếm** số nhãn đi qua; khi tìm nhánh ngược bit chỉ đi vào nhánh có bộ đếm dương.

### Kiến thức cần có trước

- Phép XOR và cách tách bit bằng `(x >> b) & 1`.
- Trie nhị phân cho bài XOR lớn nhất ([1707. Maximum XOR With an Element From Array](#p1707) dùng cùng kỹ thuật).
- DFS trên cây và ý tưởng "vào nút / rời nút" (backtracking).
- Xử lý truy vấn ngoại tuyến: gom truy vấn theo khóa rồi trả lời theo thứ tự thuận tiện, cuối cùng đặt kết quả về đúng chỉ số ban đầu.

### Ý tưởng và sơ đồ

Vòng đời của trie trong lúc DFS: mỗi nút được thêm đúng một lần và xóa đúng một lần.

```mermaid
flowchart TD
    V["Vào nút u"] --> I["Thêm nhãn u vào trie<br/>(bộ đếm +1 dọc đường)"]
    I --> Q["Trả lời mọi truy vấn của u<br/>bằng trie hiện tại"]
    Q --> C["Lần lượt duyệt các con của u"]
    C --> R["Rời nút u"]
    R --> D["Xóa nhãn u khỏi trie<br/>(bộ đếm -1 dọc đường)"]
```

Với ví dụ cây chuỗi `0 → 1 → 3` (và `2` cũng là con của `1`), khi DFS đứng ở nút `3`, trie chứa `{0, 1, 3}`. Truy vấn `(3, val = 2)`: dạng nhị phân `val = 010`, ta muốn bit ngược ở từng tầng.

```mermaid
flowchart LR
    A["Bit 2: val có 0<br/>muốn 1: không có"] --> B["Bit 1: val có 1<br/>muốn 0: có (000, 001)"]
    B --> C["Bit 0: val có 0<br/>muốn 1: có (001)"]
    C --> R(["Chọn nhãn 1<br/>2 XOR 1 = 3"])
```

Nhãn và giá trị đều nhỏ hơn 2^18, nên trie chỉ có 18 tầng. Để tránh tràn ngăn xếp với cây dạng chuỗi 10^5 nút, lời giải dùng ngăn xếp tường minh chứa cặp `(nút, đang_rời)`: khi lấy ra một mục "vào" ta thêm nhãn, trả lời truy vấn, đẩy mục "rời" rồi đẩy các con.

### Các bước giải

1. Dựng danh sách con từ `parents`, tìm gốc (nút có cha là `-1`).
2. Gom truy vấn theo nút, giữ chỉ số gốc của truy vấn.
3. Tạo trie nhị phân 18 tầng dạng mảng phẳng, mỗi nút trie có bộ đếm.
4. DFS bằng ngăn xếp: vào nút thì thêm nhãn và trả lời truy vấn bằng cách đi tham lam theo bit ngược (chỉ vào nhánh có bộ đếm > 0); rời nút thì xóa nhãn.
5. Trả về mảng kết quả theo thứ tự truy vấn ban đầu.

### Độ phức tạp

- **Thời gian:** O((n + q) · 18): mỗi nút thêm và xóa một lần, mỗi truy vấn đi 18 tầng.
- **Bộ nhớ:** O(n · 18) cho trie, cộng O(n + q) cho cây và truy vấn đã gom.

### Sau bài này bạn nên biết

- **DFS + cấu trúc dữ liệu có thể hoàn tác** là cách chuẩn để trả lời truy vấn "trên đường từ gốc tới nút": thêm khi vào, gỡ khi ra.
- Trie nhị phân hỗ trợ **xóa** dễ dàng nhờ bộ đếm, không cần cắt nút.
- Truy vấn ngoại tuyến: đổi thứ tự trả lời để tận dụng cấu trúc, rồi ghi kết quả về đúng chỗ.
- Cây sâu 10^5 tầng: dùng ngăn xếp tường minh thay vì đệ quy trong Python/JS.
- Khi tìm bit ngược, luôn có nhánh cùng bit để đi, vì chính nút đang đứng đã nằm trong trie.

### Bài nâng cao gợi ý

- [421. Maximum XOR of Two Numbers in an Array](#p0421): bài nền của trie nhị phân và chiến lược chọn bit ngược.
- [1707. Maximum XOR With an Element From Array](#p1707): cũng trả lời truy vấn ngoại tuyến, nhưng sắp xếp theo ngưỡng thay vì DFS.
- [1803. Count Pairs With XOR in a Range](#p1803): trie với bộ đếm để **đếm** thay vì tìm cực đại.

### Bài liên quan (cùng tag)

- [421. Maximum XOR of Two Numbers in an Array](#p0421) (Array, Bit Manipulation, Hash Table, Trie)
- [1178. Number of Valid Words for Each Puzzle](05-toan-va-bit.md#p1178) (Array, Bit Manipulation, Hash Table, Trie)
- [1948. Delete Duplicate Folders in System](#p1948) (Array, Depth-First Search, Hash Table, Trie)
- [2932. Maximum Strong Pair XOR I](05-toan-va-bit.md#p2932) (Array, Bit Manipulation, Hash Table, Trie)
- [2935. Maximum Strong Pair XOR II](#p2935) (Array, Bit Manipulation, Hash Table, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, Trie)

---

## <a id="p1948"></a>1948. Delete Duplicate Folders in System

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Depth-First Search, Trie, Sorting, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-duplicate-folders-in-system/) · [Lời giải 4 ngôn ngữ](../../hard/1948-delete-duplicate-folders-in-system/) · **[▶ Xem hoạt hình](../../hard/1948-delete-duplicate-folders-in-system/animation.html)**

### Bài toán hỏi gì

Một hệ thống thư mục được cho dưới dạng danh sách đường dẫn. Hai thư mục là trùng lặp nếu chúng chứa cùng một cấu trúc thư mục con **khác rỗng** (cùng tên, đệ quy xuống dưới), bất kể chúng nằm ở đâu hay tên của chính chúng là gì. Mọi thư mục có bản trùng đều bị xóa cùng toàn bộ phần bên dưới, chỉ trong **một lượt**; trả về các đường dẫn còn lại theo thứ tự tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `deleteDuplicateFolder(paths: string[][]) → string[][]`

```text
paths = [["a"], ["c"], ["d"], ["a", "b"], ["c", "b"], ["d", "a"]]
→ [["d"], ["d", "a"]]

paths = [["a"], ["c"], ["a", "b"], ["c", "b"], ["a", "b", "x"], ["a", "b", "x", "y"], ["w"], ["w", "y"]]
→ [["a"], ["a", "b"], ["c"], ["c", "b"]]

paths = [["a", "b"], ["c", "d"], ["c"], ["a"]]
→ [["a"], ["a", "b"], ["c"], ["c", "d"]]
```

- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Thư mục `/a` và `/c` đều chỉ chứa một thư mục con rỗng tên `b`, tức cùng cấu trúc, nên cả hai bị xóa kèm `/a/b` và `/c/b`. Thư mục `/d` chứa thư mục con tên `a`, khác hai thư mục kia, nên `/d` và `/d/a` được giữ lại.

### Giới hạn

- `1 ≤ paths.length ≤ 2·10⁴`
- `1 ≤ paths[i].length ≤ 500`
- `1 ≤ paths[i][j].length ≤ 10`
- `1 ≤ sum(paths[i][j].length) ≤ 2·10⁵`
- `paths[i][j]` chỉ gồm chữ cái tiếng Anh viết thường
- Không có hai đường dẫn nào dẫn tới cùng một thư mục
- Với mọi thư mục không ở cấp gốc, thư mục cha của nó cũng có trong đầu vào

### Cách nghĩ

- **Ngây thơ:** so sánh từng cặp thư mục bằng cách duyệt song song hai cây con. Với 2·10^4 thư mục, số cặp đã quá lớn, mỗi lần so lại tốn thêm thời gian.
- **Câu hỏi đúng:** thay vì so từng cặp, có cách nào gán cho mỗi cây con một **"chữ ký"** sao cho hai cây giống nhau khi và chỉ khi chữ ký giống nhau? Khi đó chỉ cần đếm chữ ký bằng bảng băm.
- **Chữ ký chuẩn hóa:** một cây con được xác định bởi tập các cặp `(tên con, cấu trúc của con)`. Thứ tự các con không quan trọng, nên phải **sắp xếp** các cặp để hai cây giống nhau cho cùng một chữ ký.
- **Tránh chuỗi lồng nhau khổng lồ:** nếu chữ ký là cả chuỗi lồng của cây con, độ dài có thể tăng theo độ sâu và tổng chi phí thành bậc hai. Thay vào đó ta **đánh số** mỗi cấu trúc khác nhau bằng một số nguyên nhỏ (interning), và chữ ký của cha chỉ dùng số hiệu của con: `sorted((tên, id_con))`.
- **Hai chi tiết theo đúng luật:** thư mục lá (cấu trúc rỗng) không bao giờ bị coi là trùng; mọi đánh dấu được tính trên cây **gốc** trước khi xóa bất cứ thứ gì, nên xóa một thư mục không làm thư mục khác "hết trùng" hay "mới trùng".

### Kiến thức cần có trước

- Trie (cây tiền tố) với khóa là tên thư mục.
- Băm/chuẩn hóa cây con như trong [652. Find Duplicate Subtrees](13-cay-nhi-phan.md#p0652).
- Duyệt hậu thứ tự (con trước cha) và tiền thứ tự (cha trước con).
- Bài về đường dẫn thư mục: [1233. Remove Sub-Folders from the Filesystem](04-xu-ly-chuoi.md#p1233).

### Ý tưởng và sơ đồ

Với ví dụ `[["a"],["c"],["d"],["a","b"],["c","b"],["d","a"]]`, cây thư mục và số hiệu cấu trúc:

```mermaid
flowchart TD
    R["/ (gốc)"] --> A["a<br/>cấu trúc {b: rỗng} → id 1"]
    R --> C["c<br/>cấu trúc {b: rỗng} → id 1"]
    R --> D["d<br/>cấu trúc {a: rỗng} → id 2"]
    A --> AB["b<br/>rỗng → id 0"]
    C --> CB["b<br/>rỗng → id 0"]
    D --> DA["a<br/>rỗng → id 0"]
```

Id 1 xuất hiện hai lần và không rỗng, nên `/a` và `/c` bị xóa cùng con của chúng. Id 0 (lá) không bao giờ bị xóa, nên `/d/a` vẫn còn. Kết quả: `["d"]`, `["d","a"]`.

Toàn bộ quy trình gồm bốn pha:

```mermaid
flowchart LR
    P1["1. Dựng trie<br/>từ các đường dẫn"] --> P2["2. Từ dưới lên:<br/>khóa = sorted (tên, id con)<br/>→ id cấu trúc"]
    P2 --> P3["3. Đếm số thư mục<br/>mỗi id"]
    P3 --> P4["4. Từ trên xuống:<br/>bỏ nút có id không rỗng<br/>và đếm > 1"]
```

**Mẹo cài đặt không đệ quy:** khi chèn vào trie, một nút con luôn được tạo **sau** cha nên có chỉ số lớn hơn. Duyệt chỉ số giảm dần là thứ tự "con trước cha" (cho pha 2), duyệt tăng dần là "cha trước con" (cho pha 4). Nhờ vậy không cần đệ quy, tránh tràn ngăn xếp với đường dẫn sâu 500 tầng trong Python.

### Các bước giải

1. Chèn mọi đường dẫn vào trie, lưu cha và tên của từng nút.
2. Duyệt nút theo chỉ số giảm dần: tạo khóa là danh sách `(tên con, id con)` đã sắp xếp, tra bảng băm để lấy (hoặc cấp mới) id, tăng bộ đếm của id.
3. Ghi nhận id của khóa rỗng (lá).
4. Duyệt nút theo chỉ số tăng dần: nút được giữ khi cha được giữ và (id là rỗng hoặc đếm bằng 1); đường dẫn của nút là đường dẫn của cha cộng tên nó. Thu mọi đường dẫn được giữ.

### Độ phức tạp

- **Thời gian:** O(N log N) trên `N` nút trie (sắp xếp con của mỗi nút), cộng chi phí đọc tên trong đầu vào.
- **Bộ nhớ:** O(N) cho trie, bảng id và kết quả.

### Sau bài này bạn nên biết

- **Chuẩn hóa cây con** (canonical form) + bảng băm là cách tìm cấu trúc trùng nhanh nhất.
- **Interning**: thay chuỗi mô tả lồng nhau bằng số hiệu nhỏ để chữ ký luôn ngắn.
- Khi thứ tự con không quan trọng, phải sắp xếp trước khi tạo chữ ký.
- Đọc kỹ luật xóa: "một lượt" nghĩa là đánh dấu toàn bộ trước, xóa sau.
- Chỉ số tạo nút trong trie là một thứ tự tô-pô có sẵn, dùng được thay cho đệ quy.

### Bài nâng cao gợi ý

- [652. Find Duplicate Subtrees](13-cay-nhi-phan.md#p0652): phiên bản cây nhị phân của cùng ý tưởng băm cây con.
- [609. Find Duplicate File in System](01-mang-va-bang-bam.md#p0609): gom nhóm theo nội dung bằng bảng băm trên hệ thống tệp.
- [1233. Remove Sub-Folders from the Filesystem](04-xu-ly-chuoi.md#p1233): xử lý đường dẫn thư mục bằng trie hoặc sắp xếp.

### Bài liên quan (cùng tag)

- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Function, Hash Table, String, Trie)
- [472. Concatenated Words](#p0472) (Array, Depth-First Search, Sorting, String, Trie)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Hash Table, Sorting, String, Trie)
- [720. Longest Word in Dictionary](#p0720) (Array, Hash Table, Sorting, String, Trie)
- [721. Accounts Merge](14-do-thi-bfs-dfs.md#p0721) (Array, Depth-First Search, Hash Table, Sorting, String)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Hash Table, Sorting, String, Trie)

---

## <a id="p2227"></a>2227. Encrypt and Decrypt Strings

**Độ khó:** Khó · **Tag:** Array, Hash Table, String, Design, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/encrypt-and-decrypt-strings/) · [Lời giải 4 ngôn ngữ](../../hard/2227-encrypt-and-decrypt-strings/) · **[▶ Xem hoạt hình](../../hard/2227-encrypt-and-decrypt-strings/animation.html)**

### Bài toán hỏi gì

Thiết kế lớp `Encrypter` nhận một danh sách ký tự, một danh sách mã hai chữ cái (mỗi ký tự một mã) và một từ điển. `encrypt` thay từng ký tự của một từ bằng mã của nó (trả về chuỗi rỗng nếu có ký tự không có mã). `decrypt` nhận một chuỗi đã mã hóa và đếm xem có bao nhiêu từ trong từ điển có thể sinh ra chuỗi đó.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Encrypter(keys: string[], values: string[], dictionary: string[])
encrypt(word1: string) → string
decrypt(word2: string) → int
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Encrypter(["a", "b"], ["xy", "zw"], ["ab", "ba", "abc", "aa"])
encrypt("abz") → ""
encrypt("ba") → "zwxy"
decrypt("zwxy") → 1
decrypt("xyzwxy") → 0
decrypt("xyx") → 0
```

### Giải thích ví dụ

`encrypt("abz")` trả về chuỗi rỗng vì `z` không có mã. `encrypt("ba")` ghép mã của `b` là `zw` với mã của `a` là `xy`, được `"zwxy"`; trong từ điển chỉ `"ba"` sinh ra chuỗi này nên `decrypt("zwxy")` là 1. Chuỗi `"xyzwxy"` ứng với `"aba"`, từ không có trong từ điển, còn `"xyx"` có độ dài lẻ nên không từ nào sinh ra được; cả hai cho 0.

### Giới hạn

- `1 ≤ keys.length = values.length ≤ 26`
- `values[i].length = 2`
- `1 ≤ dictionary.length ≤ 100`
- `1 ≤ dictionary[i].length ≤ 100`
- Các giá trị `keys[i]` đôi một khác nhau, các từ `dictionary[i]` cũng vậy
- `1 ≤ word1.length ≤ 2000`
- `2 ≤ word2.length ≤ 200`
- Mọi ký tự `word1[i]` đều có trong `keys` (ví dụ trên cố ý thử thêm trường hợp thiếu mã)
- `word2.length` là số chẵn (ví dụ trên cố ý thử thêm một chuỗi có độ dài lẻ)
- `keys`, `values[i]`, `dictionary[i]`, `word1` và `word2` chỉ chứa chữ cái tiếng Anh viết thường
- Có tối đa `200` lệnh gọi tính chung cho `encrypt` và `decrypt`

### Cách nghĩ

- **Mã hóa** là tra bảng trực tiếp, không có gì khó.
- **Giải mã theo chiều xuôi** mới là cái bẫy: nhiều ký tự có thể dùng **chung một mã**, nên mỗi cặp chữ trong chuỗi mã có thể ứng với vài ký tự. Một chuỗi dài `2L` có thể ứng với tới `k^L` từ gốc; liệt kê tất cả rồi tra từ điển sẽ bùng nổ. Cách "chính quy" là dùng **trie** của từ điển và đi song song, cắt nhánh sớm, nhưng vẫn phức tạp.
- **Câu hỏi then chốt:** `decrypt` chỉ hỏi *đếm bao nhiêu từ trong từ điển*, không cần biết từ nào. Một từ `w` được đếm **khi và chỉ khi** `encrypt(w) == word2`. Và mã hóa là hàm xác định, một từ cho đúng một chuỗi mã.
- Vậy **đảo chiều bài toán**: thay vì giải mã chuỗi được hỏi, hãy **mã hóa trước toàn bộ từ điển** trong hàm khởi tạo và đếm số lần mỗi chuỗi mã xuất hiện. Khi đó `decrypt` chỉ còn là một lần tra bảng băm.
- Đây là mẫu **tiền xử lý một lần, truy vấn nhiều lần**: từ điển cố định, còn số lần gọi có thể lớn.
- Từ điển có thể chứa từ có ký tự không có mã; từ đó mã hóa ra rỗng và không bao giờ khớp, nên bỏ qua.

### Kiến thức cần có trước

- Bảng băm đếm tần suất, như [49. Group Anagrams](01-mang-va-bang-bam.md#p0049) (Group Anagrams), nơi mỗi từ cũng được biến thành một "khóa" chuẩn rồi gom nhóm.
- Bài thiết kế lớp có tiền xử lý trong hàm khởi tạo.
- Biết trie để hiểu lời giải thay thế: [208. Implement Trie (Prefix Tree)](#p0208).

### Ý tưởng và sơ đồ

So sánh hai hướng cho `decrypt`:

```mermaid
flowchart TD
    Q["decrypt(word2)"] --> A{"Hướng nào?"}
    A -- "Xuôi" --> X["tách word2 thành từng cặp<br/>mỗi cặp có thể ứng với nhiều ký tự"]
    X --> X2["số từ gốc có thể tăng theo cấp số nhân"]
    A -- "Ngược" --> Y["đã mã hóa sẵn mọi từ trong từ điển"]
    Y --> Y2(["trả về counts[word2]: một lần tra bảng"])
```

Ví dụ: `a -> ei`, `b -> zf`, `c -> ei`, `d -> am`. Vì `a` và `c` cùng mã `ei`, hai từ khác nhau có thể cho cùng một chuỗi mã:

```mermaid
flowchart LR
    W1["abcd"] --> E1["ei zf ei am"]
    W2["acbd"] --> E2["ei ei zf am"]
    W3["cbad"] --> E1
    E1 --> C1["counts[eizfeiam] = 2"]
    E2 --> C2["counts[eieizfam] = 1"]
```

### Các bước giải

1. Hàm khởi tạo: lập bảng `ký tự -> mã`. Mã hóa từng từ trong từ điển; nếu kết quả khác rỗng thì tăng `counts[kết quả]`.
2. `encrypt(word1)`: nối mã của từng ký tự; gặp ký tự không có mã thì trả về `""` ngay.
3. `decrypt(word2)`: trả về `counts[word2]`, hoặc 0 nếu không có.

### Độ phức tạp

- **Thời gian:** khởi tạo O(tổng độ dài từ điển); `encrypt` O(độ dài từ); `decrypt` O(độ dài chuỗi) cho việc băm.
- **Bộ nhớ:** O(tổng độ dài từ điển) cho bảng đếm.

### Sau bài này bạn nên biết

- **Đảo chiều câu hỏi:** khi hàm ngược khó (một-nhiều) còn hàm xuôi dễ (xác định), hãy áp hàm xuôi lên tập ứng viên hữu hạn thay vì áp hàm ngược.
- **Tiền xử lý để truy vấn O(1):** dữ liệu cố định thì tính sẵn càng nhiều càng tốt trong hàm khởi tạo.
- Đề chỉ cần **đếm** thì đừng liệt kê; câu hỏi "bao nhiêu" thường có lối tắt mà câu hỏi "những cái nào" không có.
- Nhãn "Trie" của đề là một hướng hợp lệ nhưng không bắt buộc; luôn tìm hướng đơn giản hơn trước.
- Cẩn thận trường hợp ký tự không có mã: phải trả về rỗng, không được bỏ qua ký tự đó.

### Bài nâng cao gợi ý

- [211. Design Add and Search Words Data Structure](#p0211): tìm kiếm có ký tự đại diện trên trie, đúng kiểu "một-nhiều" mà bài này né được.
- [290. Word Pattern](01-mang-va-bang-bam.md#p0290): kiểm tra ánh xạ giữa ký tự và từ bằng hai bảng băm.
- [49. Group Anagrams](01-mang-va-bang-bam.md#p0049): biến mỗi từ thành một khóa chuẩn rồi gom nhóm bằng bảng băm, cùng tinh thần với việc mã hóa sẵn từ điển.

### Bài liên quan (cùng tag)

- [745. Prefix and Suffix Search](#p0745) (Array, Design, Hash Table, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Hash Table, String, Trie)
- [208. Implement Trie (Prefix Tree)](#p0208) (Design, Hash Table, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Table, String, Trie)
- [648. Replace Words](#p0648) (Array, Hash Table, String, Trie)

---

## <a id="p2261"></a>2261. K Divisible Elements Subarrays

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Trie, Rolling Hash, Hash Function, Enumeration · [Đề bài trên LeetCode](https://leetcode.com/problems/k-divisible-elements-subarrays/) · [Lời giải 4 ngôn ngữ](../../medium/2261-k-divisible-elements-subarrays/) · **[▶ Xem hoạt hình](../../medium/2261-k-divisible-elements-subarrays/animation.html)**

### Bài toán hỏi gì

Đếm số mảng con **khác nhau** (hai mảng con coi là giống nhau nếu nội dung giống hệt) mà trong đó có không quá `k` phần tử chia hết cho `p`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countDistinct(nums: int[], k: int, p: int) → int`

```text
nums = [2, 3, 3, 2, 2], k = 2, p = 2
→ 11

nums = [1, 2, 3, 4], k = 4, p = 1
→ 10

nums = [5], k = 1, p = 5
→ 1
```

### Giải thích ví dụ

Số chia hết cho 2 ở đây là các số `2`. Các mảng con khác nhau thoả mãn gồm: dài 1 có `[2]`, `[3]`; dài 2 có `[2, 3]`, `[3, 3]`, `[3, 2]`, `[2, 2]`; dài 3 có `[2, 3, 3]`, `[3, 3, 2]`, `[3, 2, 2]`; dài 4 có `[2, 3, 3, 2]`, `[3, 3, 2, 2]`. Cả mảng có ba số `2` nên bị loại. Tổng là `2 + 4 + 3 + 2 = 11`.

### Giới hạn

- `1 ≤ nums.length ≤ 200`
- `1 ≤ nums[i], p ≤ 200`
- `1 ≤ k ≤ nums.length`

### Cách nghĩ

- **Liệt kê là được:** n chỉ tới 200, nên có khoảng 20 nghìn mảng con, duyệt hết thoải mái. Cái khó là **loại trùng**.
- **Cách thẳng:** bỏ từng mảng con (dạng tuple hoặc chuỗi) vào một tập hợp. Nhưng tạo và băm mỗi mảng con tốn O(n), tổng O(n³), và tốn nhiều bộ nhớ.
- **Câu hỏi then chốt:** khi cố định điểm đầu `i` và kéo dài điểm cuối `j` từng bước, mảng con mới chỉ là mảng con cũ **thêm một phần tử**. Có cấu trúc nào cho phép "thêm một phần tử" trong O(1) mà vẫn nhận ra trùng lặp? Đó là **cây tiền tố (trie)** với cạnh mang giá trị số.
- Đường đi từ gốc trie đọc ra đúng nội dung `nums[i..j]`. Hai mảng con giống nhau đi cùng một đường, nên một mảng con là **mới** đúng khi bước cuối **tạo ra nút mới**. Đếm số nút được tạo là đếm số mảng con khác nhau.
- Điều kiện "không quá k phần tử chia hết cho p" chỉ có thể xấu đi khi kéo dài, nên vượt quá `k` thì dừng kéo dài điểm đầu đó.
- Thay thế: băm lăn (rolling hash) cho mỗi mảng con một mã O(1) để bỏ vào tập; nhanh nhưng phải lo đụng độ.

### Kiến thức cần có trước

- Cây tiền tố (trie) cơ bản, ví dụ [208. Implement Trie (Prefix Tree)](#p0208).
- Liệt kê mảng con bằng hai vòng lặp với điểm đầu cố định.
- (Tuỳ chọn) băm lăn cho mảng hoặc chuỗi.

### Ý tưởng và sơ đồ

Với `nums = [2, 3, 3, 2, 2]`, `k = 2`, `p = 2`, một phần của trie sau khi xử lý các điểm đầu 0, 1, 2:

```mermaid
flowchart TD
    R(("gốc")) --> A["2"]
    A --> AB["3"]
    AB --> ABC["3"]
    ABC --> ABCD["2"]
    R --> B["3"]
    B --> BC["3"]
    BC --> BCD["2"]
    BCD --> BCDE["2"]
    B --> BD["2"]
    BD --> BDE["2"]
```

Điểm đầu 0 dừng trước phần tử thứ năm vì `[2, 3, 3, 2, 2]` có ba số chẵn. Điểm đầu 2 đi theo `3` (đã có), rồi `2` và `2` là hai nút mới dưới nhánh `3`. Mỗi nút trong hình là một mảng con khác nhau.

Luồng xử lý cho một điểm đầu:

```mermaid
flowchart TD
    S["node = gốc, divisible = 0, j = i"] --> Q{"nums[j] chia hết cho p?"}
    Q -- "Có" --> I["divisible += 1"]
    I --> K{"divisible > k?"}
    K -- "Có" --> STOP(["Sang điểm đầu kế tiếp"])
    K -- "Không" --> M
    Q -- "Không" --> M{"node có con nums[j]?"}
    M -- "Có" --> GO["Đi xuống con đó"]
    M -- "Không" --> NEW["Tạo con mới, count += 1"] --> GO
    GO --> NX["j += 1"] --> Q
```

### Các bước giải

1. Tạo trie rỗng, `count = 0`.
2. Với mỗi điểm đầu `i`: bắt đầu từ gốc, `divisible = 0`.
3. Với `j` từ `i` trở đi: tăng `divisible` nếu `nums[j] % p == 0`, vượt `k` thì dừng.
4. Đi xuống con mang giá trị `nums[j]`, tạo mới nếu chưa có và tăng `count`.
5. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n²) bước trên trie, mỗi bước tra cứu bảng băm O(1).
- **Bộ nhớ:** O(n²) nút trie trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- **Đếm chuỗi/mảng con khác nhau** = đếm nút của trie dựng từ mọi hậu tố (đây cũng là ý tưởng của cây hậu tố).
- Kéo dài mảng con một phần tử tương ứng với **đi xuống một bước** trong trie, rẻ hơn nhiều so với tạo lại cả mảng.
- Điều kiện đơn điệu theo độ dài cho phép **dừng sớm** khi kéo dài.

### Bài nâng cao gợi ý

- [1316. Distinct Echo Substrings](04-xu-ly-chuoi.md#p1316): đếm chuỗi con khác nhau có dạng lặp đôi, dùng băm lăn.
- [1044. Longest Duplicate Substring](04-xu-ly-chuoi.md#p1044): băm lăn kết hợp tìm kiếm nhị phân để tìm chuỗi con lặp dài nhất.
- [718. Maximum Length of Repeated Subarray](03-cua-so-truot.md#p0718): so khớp mảng con giữa hai mảng, giải bằng quy hoạch động hoặc băm lăn.

### Bài liên quan (cùng tag)

- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Function, Hash Table, Trie)
- [1948. Delete Duplicate Folders in System](#p1948) (Array, Hash Function, Hash Table, Trie)
- [3042. Count Prefix and Suffix Pairs I](#p3042) (Array, Hash Function, Rolling Hash, Trie)
- [3045. Count Prefix and Suffix Pairs II](#p3045) (Array, Hash Function, Rolling Hash, Trie)
- [3291. Minimum Number of Valid Strings to Form Target I](04-xu-ly-chuoi.md#p3291) (Array, Hash Function, Rolling Hash, Trie)
- [3934. Smallest Unique Subarray](04-xu-ly-chuoi.md#p3934) (Array, Hash Function, Hash Table, Rolling Hash)

---

## <a id="p2416"></a>2416. Sum of Prefix Scores of Strings

**Độ khó:** Khó · **Tag:** Array, String, Trie, Counting · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-prefix-scores-of-strings/) · [Lời giải 4 ngôn ngữ](../../hard/2416-sum-of-prefix-scores-of-strings/) · **[▶ Xem hoạt hình](../../hard/2416-sum-of-prefix-scores-of-strings/animation.html)**

### Bài toán hỏi gì

Với mỗi từ trong danh sách, xét mọi tiền tố khác rỗng của nó; điểm của một tiền tố là số từ trong danh sách bắt đầu bằng tiền tố đó. Trả về tổng điểm các tiền tố của từng từ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumPrefixScores(words: string[]) → int[]`

```text
words = ["abc", "ab", "bc", "b"]
→ [5, 4, 3, 2]

words = ["abcd"]
→ [4]

words = ["a", "a", "a"]
→ [3, 3, 3]
```

### Giải thích ví dụ

Với `"abc"`: tiền tố `"a"` có 2 từ bắt đầu bằng nó, `"ab"` có 2, `"abc"` có 1, tổng là 5. Từ `"ab"` được `2 + 2 = 4`. Từ `"bc"` có `"b"` được 2 và `"bc"` được 1, tổng 3; từ `"b"` được 2.

### Giới hạn

- `1 ≤ words.length ≤ 1000`
- `1 ≤ words[i].length ≤ 1000`
- `words[i]` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** với mỗi từ và mỗi tiền tố, quét cả danh sách để đếm. Với n từ, độ dài tới L, chi phí cỡ O(n² · L²): không thể chạy.
- **Cải tiến bằng bảng băm:** sinh mọi tiền tố của mọi từ, đếm vào một `dict`, rồi cộng lại. Đúng, nhưng tạo chuỗi tiền tố tốn O(L²) cho mỗi từ (mỗi tiền tố là một chuỗi mới cần sao chép và băm).
- **Câu hỏi then chốt:** có cấu trúc nào mà "các tiền tố của một từ" là **một đường đi**, và các từ có chung tiền tố thì **đi chung đường**? Đó chính là **trie** (cây tiền tố, [208. Implement Trie (Prefix Tree)](#p0208)).
- Trong trie, mỗi nút ứng với đúng một tiền tố. Nếu mỗi nút giữ một **bộ đếm "số từ đi qua"**, thì bộ đếm đó chính là điểm của tiền tố tương ứng.
- Vậy làm hai lượt: lượt 1 chèn mọi từ và tăng bộ đếm dọc đường; lượt 2 đi lại đường của từng từ và cộng các bộ đếm. Mỗi ký tự được xử lý đúng hai lần.

### Kiến thức cần có trước

- Cấu trúc trie: nút con theo từng chữ cái, chèn và tìm theo đường đi ([208. Implement Trie (Prefix Tree)](#p0208)).
- Bảng băm và đếm tần suất.
- (Tối ưu) lưu trie trong mảng phẳng: `next[node * 26 + chữ]` thay vì đối tượng.

### Ý tưởng và sơ đồ

Danh sách `["abc", "ab", "bc", "b"]`. Mỗi nút ghi số từ đi qua nó:

```mermaid
flowchart TD
    R["gốc"] --> A["a : 2"]
    A --> AB["ab : 2"]
    AB --> ABC["abc : 1"]
    R --> B["b : 2"]
    B --> BC["bc : 1"]
```

Điểm của `"abc"` = 2 (`a`) + 2 (`ab`) + 1 (`abc`) = 5. Điểm của `"b"` = 2. Không cần biết **những từ nào** đi qua, chỉ cần biết **bao nhiêu**.

Hai lượt của thuật toán:

```mermaid
flowchart LR
    W["Danh sách từ"] --> I["Lượt 1: chèn từng từ<br/>count[nút] += 1 dọc đường"]
    I --> T["Trie có bộ đếm"]
    T --> Q["Lượt 2: đi lại đường của từ<br/>cộng các count"]
    Q --> O(["Kết quả từng từ"])
```

### Các bước giải

1. Tạo trie chỉ có gốc.
2. Với mỗi từ: đi từ gốc theo từng ký tự, tạo nút con nếu chưa có, tăng `count` của mỗi nút đi qua (không tính gốc).
3. Với mỗi từ: đi lại đường của nó, cộng dồn `count` các nút, ghi vào kết quả.
4. Trả về mảng kết quả theo thứ tự ban đầu.

### Độ phức tạp

- **Thời gian:** O(S), với S là tổng độ dài các từ; mỗi ký tự được duyệt hai lần.
- **Bộ nhớ:** O(S · 26) với bảng con dạng mảng (O(S) nếu dùng bảng băm cho con).

### Sau bài này bạn nên biết

- Mọi câu hỏi "bao nhiêu chuỗi có tiền tố này" đều gợi ý **trie có bộ đếm đi qua**.
- Trie chia sẻ phần chung giữa các chuỗi, nên tránh được chi phí O(L²) của việc tạo từng chuỗi tiền tố.
- Gắn thông tin tổng hợp (đếm, tổng, giá trị lớn nhất) vào nút trie là kỹ thuật dùng lại rất nhiều.
- Mảng phẳng `next` và `count` nhanh và ít bộ nhớ hơn đối tượng lồng nhau khi dữ liệu lớn.

### Bài nâng cao gợi ý

- [208. Implement Trie (Prefix Tree)](#p0208): nền tảng, cài đặt chèn và tìm.
- [677. Map Sum Pairs](#p0677): trie gắn tổng giá trị trên mỗi nút, cùng ý tưởng "thông tin tổng hợp theo tiền tố".
- [1268. Search Suggestions System](#p1268): dùng tiền tố để gợi ý từ.
- [421. Maximum XOR of Two Numbers in an Array](#p0421): trie trên các bit thay vì chữ cái.

### Bài liên quan (cùng tag)

- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Counting, String, Trie)
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String, Trie)
- [212. Word Search II](#p0212) (Array, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, String, Trie)

---

## <a id="p2935"></a>2935. Maximum Strong Pair XOR II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Bit Manipulation, Trie, Sliding Window · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-strong-pair-xor-ii/) · [Lời giải 4 ngôn ngữ](../../hard/2935-maximum-strong-pair-xor-ii/) · **[▶ Xem hoạt hình](../../hard/2935-maximum-strong-pair-xor-ii/animation.html)**

### Bài toán hỏi gì

Giống [2932. Maximum Strong Pair XOR I](05-toan-va-bit.md#p2932): hai giá trị là **cặp mạnh** khi khoảng cách giữa chúng không vượt quá số nhỏ hơn, và ta cần XOR lớn nhất trong các cặp mạnh. Khác biệt: mảng có tới hàng chục nghìn phần tử, nên duyệt mọi cặp là quá chậm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maximumStrongPairXor(nums: int[]) → int`

```text
nums = [1, 2, 3, 4, 5]
→ 7

nums = [10, 100]
→ 0

nums = [500, 520, 2500, 3000]
→ 1020
```

### Giải thích ví dụ

Ở ví dụ thứ ba, `500` và `520` là cặp mạnh vì chỉ cách nhau `20 ≤ 500`, cho `500 XOR 520 = 1020`. Cặp `2500, 3000` cũng mạnh nhưng XOR chỉ là 636. Ghép một số nhóm nhỏ với một số nhóm lớn thì khoảng cách ít nhất là 1980, vượt quá số nhỏ hơn, nên không hợp lệ.

### Giới hạn

- `1 ≤ nums.length ≤ 5·10⁴`
- `1 ≤ nums[i] ≤ 2²⁰ - 1`

### Cách nghĩ

- **Ngây thơ:** O(n²) cặp, khoảng 10⁹ phép tính. Không được.
- **Tách hai yêu cầu:** bài có hai thành phần độc lập: (1) tập "bạn hợp lệ" của mỗi số là gì, (2) trong một tập số, ai cho XOR lớn nhất với `y`. Giải riêng từng phần rồi ghép lại.
- **Phần 1, điều kiện thành cửa sổ:** với `x ≤ y`, điều kiện `y - x ≤ x` chính là `y ≤ 2x`, tức `x ≥ y/2`. Sau khi sắp xếp, các bạn của `y` (không lớn hơn `y`) là một **đoạn liên tiếp** kết thúc ở `y`. Khi `y` tăng, ngưỡng `y/2` tăng, nên đầu trái của đoạn chỉ tiến sang phải: đó là **cửa sổ trượt**.
- **Phần 2, XOR lớn nhất bằng trie:** chèn các số vào trie nhị phân theo bit từ cao xuống thấp. Để tối đa XOR với `y`, tại mỗi bit ta ưu tiên đi nhánh có bit **ngược** với bit của `y`, vì một bit 1 ở vị trí cao đáng giá hơn mọi bit thấp cộng lại. Đây là kỹ thuật của [421. Maximum XOR of Two Numbers in an Array](#p0421).
- **Ghép lại cần xóa khỏi trie:** cửa sổ trượt đẩy số cũ ra, nên mỗi nút trie giữ một **bộ đếm** số phần tử đi qua. Xóa là giảm bộ đếm; nhánh có bộ đếm 0 coi như không tồn tại.

### Kiến thức cần có trước

- Trie nhị phân và truy vấn XOR lớn nhất ([421. Maximum XOR of Two Numbers in an Array](#p0421)).
- Cửa sổ trượt hai con trỏ trên mảng đã sắp xếp.
- Phép dịch bit và lấy bit thứ `b`: `(v >> b) & 1`.

### Ý tưởng và sơ đồ

Một bước của vòng lặp chính:

```mermaid
flowchart TD
    A["Lấy y kế tiếp (mảng đã sắp)"] --> B["Chèn y vào trie<br/>(tăng bộ đếm)"]
    B --> Q{"2 * nums[left] < y ?"}
    Q -- "Có" --> D["Xóa nums[left] khỏi trie<br/>left = left + 1"]
    D --> Q
    Q -- "Không" --> E["Truy vấn trie: XOR lớn nhất với y"]
    E --> F["Cập nhật best"]
```

Truy vấn đi từ bit cao xuống, minh họa với `y = 5 = 101` trong trie chứa `{3, 4}` (`011`, `100`):

```mermaid
flowchart LR
    R["Gốc"] -- "bit 2 của y là 1<br/>muốn 0: có (3)" --> A["res = 100"]
    A -- "bit 1 của y là 0<br/>muốn 1: có" --> B["res = 110"]
    B -- "bit 0 của y là 1<br/>muốn 0: không có<br/>đi nhánh 1" --> C(["res = 110 = 6 = 5 XOR 3"])
```

Mảng `[1, 2, 3, 4, 5]`: khi `y = 4`, cửa sổ là `{2, 3, 4}` (vì `1 < 4/2` bị loại), trie cho `4 XOR 3 = 7`, cũng là đáp án.

### Các bước giải

1. Sắp xếp mảng; `left = 0`, `best = 0`.
2. Với mỗi `y` theo thứ tự: chèn `y`; trong khi `2·nums[left] < y` thì xóa `nums[left]` và tăng `left`.
3. Truy vấn XOR lớn nhất của `y` với các số trong trie, cập nhật `best`.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n log n + n·B) với B = 20 bit (giá trị nhỏ hơn 2²⁰).
- **Bộ nhớ:** O(n·B) nút trie.

### Sau bài này bạn nên biết

- Mẫu **"sắp xếp + cửa sổ trượt + cấu trúc dữ liệu hỗ trợ xóa"**: cửa sổ quyết định tập ứng viên, cấu trúc trả lời truy vấn tối ưu trên tập đó.
- Trie có **bộ đếm** cho phép xóa mềm, không cần xóa nút thật.
- Biến đổi đại số điều kiện (`|x - y| ≤ min` thành `y ≤ 2x`) thường mở ra tính đơn điệu.
- Cài trie bằng mảng phẳng (mảng con 0, mảng con 1) nhanh và ít cấp phát hơn dùng đối tượng.

### Bài nâng cao gợi ý

- [421. Maximum XOR of Two Numbers in an Array](#p0421): nền tảng trie XOR, không có ràng buộc cặp.
- [1707. Maximize XOR With an Element From Array](#p1707): truy vấn XOR có giới hạn giá trị, sắp xếp truy vấn và chèn dần vào trie.
- [1803. Count Pairs With XOR in a Range](#p1803): dùng trie có bộ đếm để **đếm** cặp thay vì tìm cực đại.

### Bài liên quan (cùng tag)

- [2932. Maximum Strong Pair XOR I](05-toan-va-bit.md#p2932) (Array, Bit Manipulation, Hash Table, Sliding Window, Trie)
- [421. Maximum XOR of Two Numbers in an Array](#p0421) (Array, Bit Manipulation, Hash Table, Trie)
- [1178. Number of Valid Words for Each Puzzle](05-toan-va-bit.md#p1178) (Array, Bit Manipulation, Hash Table, Trie)
- [1938. Maximum Genetic Difference Query](#p1938) (Array, Bit Manipulation, Hash Table, Trie)
- [3845. Maximum Subarray XOR with Bounded Range](#p3845) (Array, Bit Manipulation, Sliding Window, Trie)
- [4033. Valid K-Unique Subarrays I](18-mang-cong-don-va-cay-fenwick.md#p4033) (Array, Bit Manipulation, Hash Table, Sliding Window)

---

## <a id="p3042"></a>3042. Count Prefix and Suffix Pairs I

**Độ khó:** Dễ · **Tag:** Array, String, Trie, Rolling Hash, String Matching, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/count-prefix-and-suffix-pairs-i/) · [Lời giải 4 ngôn ngữ](../../easy/3042-count-prefix-and-suffix-pairs-i/) · **[▶ Xem hoạt hình](../../easy/3042-count-prefix-and-suffix-pairs-i/animation.html)**

### Bài toán hỏi gì

Cho một danh sách từ, đếm số cặp chỉ số `i < j` mà `words[i]` vừa là **tiền tố** vừa là **hậu tố** của `words[j]`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countPrefixSuffixPairs(words: string[]) → int`

```text
words = ["a", "aba", "ababa", "aa"]
→ 4

words = ["pa", "papa", "ma", "mama"]
→ 2

words = ["abab", "ab"]
→ 0
```

### Giải thích ví dụ

Các cặp chỉ số thỏa mãn là `(0, 1)`, `(0, 2)`, `(0, 3)` vì `"a"` vừa mở đầu vừa kết thúc `"aba"`, `"ababa"` và `"aa"`; thêm cặp `(1, 2)` vì `"ababa"` bắt đầu và kết thúc bằng `"aba"`. Tổng cộng 4 cặp.

### Giới hạn

- `1 ≤ words.length ≤ 50`
- `1 ≤ words[i].length ≤ 10`
- `words[i]` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- Ràng buộc rất nhỏ (tối đa 50 từ, mỗi từ tối đa 10 ký tự), nên cách thẳng thắn nhất là thử mọi cặp và kiểm tra bằng hàm có sẵn `startsWith` / `endsWith`.
- Tổng cộng khoảng 50 · 49 / 2 ≈ 1200 cặp, mỗi cặp tối đa 20 phép so ký tự: tức thì.
- Điều đáng để ý: chỉ đếm cặp **có thứ tự** `i < j`. Từ ngắn đứng sau từ dài không được tính, và từ dài hơn không thể là tiền tố của từ ngắn hơn.
- Khi danh sách lên tới 10^5 từ ([3045. Count Prefix and Suffix Pairs II](#p3045)), thử mọi cặp là O(n²), phải đổi sang trie. Học bài này trước để nắm rõ điều kiện.

### Kiến thức cần có trước

- Khái niệm tiền tố và hậu tố của chuỗi.
- Hai vòng lặp lồng nhau trên các cặp `i < j`.

### Ý tưởng và sơ đồ

Ví dụ `words = ["a", "aba", "ababa", "aa"]`:

```mermaid
flowchart LR
    P1["('a', 'aba'): có"] --> P2["('a', 'ababa'): có"] --> P3["('a', 'aa'): có"]
    P3 --> P4["('aba', 'ababa'): có"] --> P5["('aba', 'aa'): không"] --> P6["('ababa', 'aa'): không"]
    P6 --> R(["Tổng: 4"])
```

Kiểm tra một cặp:

```mermaid
flowchart TD
    A["Cặp i nhỏ hơn j"] --> Q1{"words[j] bắt đầu bằng words[i]?"}
    Q1 -- "Không" --> N(["bỏ qua"])
    Q1 -- "Có" --> Q2{"words[j] kết thúc bằng words[i]?"}
    Q2 -- "Không" --> N
    Q2 -- "Có" --> Y(["count++"])
```

### Các bước giải

1. Với mỗi `j` và mỗi `i < j`:
2. Kiểm tra `words[j]` bắt đầu và kết thúc bằng `words[i]`.
3. Nếu cả hai đều đúng, tăng bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n² · L), với `L` là độ dài từ.
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Với ràng buộc nhỏ, brute force rõ ràng là lựa chọn đúng: ít lỗi, dễ kiểm chứng.
- Trong C#, nên gọi `StartsWith` / `EndsWith` với `StringComparison.Ordinal` để so từng ký tự, tránh so theo văn hóa ngôn ngữ.
- Một từ có thể vừa là tiền tố vừa là hậu tố mà hai lần xuất hiện **chồng lên nhau** (như `"aba"` trong `"ababa"`): không cần xử lý gì đặc biệt.

### Bài nâng cao gợi ý

- [3045. Count Prefix and Suffix Pairs II](#p3045): cùng đề với 10^5 từ, cần trie trên cặp ký tự.
- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014): tiền tố chung dài nhất, bài nhập môn về tiền tố.
- [1392. Longest Happy Prefix](04-xu-ly-chuoi.md#p1392): tiền tố đồng thời là hậu tố trong cùng một chuỗi.

### Bài liên quan (cùng tag)

- [3045. Count Prefix and Suffix Pairs II](#p3045) (Array, Hash Function, Rolling Hash, String, String Matching, Trie)
- [3291. Minimum Number of Valid Strings to Form Target I](04-xu-ly-chuoi.md#p3291) (Array, Hash Function, Rolling Hash, String, String Matching, Trie)
- [3292. Minimum Number of Valid Strings to Form Target II](04-xu-ly-chuoi.md#p3292) (Array, Hash Function, Rolling Hash, String, String Matching)
- [3529. Count Cells in Overlapping Horizontal and Vertical Substrings](04-xu-ly-chuoi.md#p3529) (Array, Hash Function, Rolling Hash, String, String Matching)
- [214. Shortest Palindrome](04-xu-ly-chuoi.md#p0214) (Hash Function, Rolling Hash, String, String Matching)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, Hash Function, String, Trie)

---

## <a id="p3045"></a>3045. Count Prefix and Suffix Pairs II

**Độ khó:** Khó · **Tag:** Array, String, Trie, Rolling Hash, String Matching, Hash Function, Z Algorithm · [Đề bài trên LeetCode](https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3045-count-prefix-and-suffix-pairs-ii/) · **[▶ Xem hoạt hình](../../hard/3045-count-prefix-and-suffix-pairs-ii/animation.html)**

### Bài toán hỏi gì

Giống [3042. Count Prefix and Suffix Pairs I](#p3042): đếm số cặp `i < j` mà `words[i]` vừa là tiền tố vừa là hậu tố của `words[j]`. Nhưng có tới 10^5 từ, tổng độ dài tới 5·10^5, nên không thể thử mọi cặp.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countPrefixSuffixPairs(words: string[]) → int`

```text
words = ["a", "aba", "ababa", "aa"]
→ 4

words = ["pa", "papa", "ma", "mama"]
→ 2

words = ["abab", "ab"]
→ 0
```

### Giải thích ví dụ

Ở ví dụ thứ hai, `"papa"` bắt đầu và kết thúc bằng `"pa"`, `"mama"` bắt đầu và kết thúc bằng `"ma"`, nên có 2 cặp. Ở ví dụ thứ ba, `"ab"` cũng mở đầu và kết thúc `"abab"`, nhưng từ ngắn lại đứng sau trong danh sách nên không thỏa `i < j`, kết quả là 0.

### Giới hạn

- `1 ≤ words.length ≤ 10⁵`
- `1 ≤ words[i].length ≤ 10⁵`
- `words[i]` chỉ gồm chữ cái tiếng Anh viết thường
- Tổng độ dài của mọi `words[i]` không vượt quá `5·10⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp, O(n² · L), quá chậm.
- **Chỉ tiền tố thì dễ:** đếm các từ trước đó là tiền tố của `w` là bài trie kinh điển: chèn các từ vào trie, khi đi theo đường của `w` thì cộng số từ kết thúc ở mỗi nút đi qua.
- **Thêm điều kiện hậu tố thì sao?** Từ `p` dài `m` vừa là tiền tố vừa là hậu tố của `w` khi và chỉ khi với mọi `k < m`: `p[k] == w[k]` **và** `p[m-1-k] == w[len(w)-1-k]`.
- **Ý tưởng then chốt: ghép cặp ký tự.** Mô tả mỗi từ bằng dãy cặp `(w[k], w[len-1-k])`, tức ký tự thứ `k` tính từ đầu đi kèm ký tự thứ `k` tính từ cuối. Khi đó `p` là tiền tố-hậu tố của `w` ⇔ dãy cặp của `p` là **tiền tố** của dãy cặp của `w`. Hai điều kiện gộp thành một điều kiện tiền tố duy nhất, và trie lại làm được.
- Vì sao chiều "⇐" đúng? Nếu `m` cặp đầu trùng nhau thì thành phần thứ nhất cho `p` là tiền tố của `w`; thành phần thứ hai cho `p[m-1-k] == w[len-1-k]` với mọi `k`, tức `p` là hậu tố của `w`.
- Các hướng khác cũng chạy được: Z-function để liệt kê độ dài là tiền tố-hậu tố của `w` rồi tra băm, hoặc rolling hash. Trie cặp ký tự gọn nhất và không có rủi ro va chạm băm.

### Kiến thức cần có trước

- Cấu trúc trie: chèn, đi theo đường, đếm số từ kết thúc ở nút.
- Bài brute force [3042. Count Prefix and Suffix Pairs I](#p3042) để nắm điều kiện.
- Mã hóa một cặp ký tự thành một khóa số (ví dụ `a · 26 + b`).

### Ý tưởng và sơ đồ

Ví dụ `words = ["a", "aba", "ababa", "aa"]`. Dãy cặp: `"a"` → `(a,a)`; `"aba"` → `(a,a)(b,b)(a,a)`; `"ababa"` → `(a,a)(b,b)(a,a)(b,b)(a,a)`; `"aa"` → `(a,a)(a,a)`.

```mermaid
flowchart TD
    R["gốc"] -- "(a,a)" --> N1["nút 1<br/>kết thúc: 'a'"]
    N1 -- "(b,b)" --> N2["nút 2"]
    N2 -- "(a,a)" --> N3["nút 3<br/>kết thúc: 'aba'"]
    N3 -- "(b,b)" --> N4["nút 4"]
    N4 -- "(a,a)" --> N5["nút 5<br/>kết thúc: 'ababa'"]
    N1 -- "(a,a)" --> N6["nút 6<br/>kết thúc: 'aa'"]
```

Khi chèn `"ababa"`, đường đi qua nút 1 (có `"a"`) và nút 3 (có `"aba"`): cộng 2. Khi chèn `"aa"`, đi qua nút 1: cộng 1. Trước đó `"aba"` đi qua nút 1: cộng 1. Tổng 4.

Xử lý một từ:

```mermaid
flowchart TD
    A["node = gốc, k = 0"] --> Q{"k nhỏ hơn len(w)?"}
    Q -- "Có" --> K["key = (w[k], w[len-1-k])"]
    K --> M["đi/tạo con theo key"]
    M --> C["total += ends[node]"] --> I["k++"] --> Q
    Q -- "Không" --> E(["ends[node]++"])
```

Cộng `ends` trong lúc đi và chỉ tăng `ends` sau khi đi xong đảm bảo chỉ đếm các từ **đứng trước** (`i < j`), và một từ không tự ghép với chính nó.

### Các bước giải

1. Khởi tạo trie với nút gốc; mỗi nút có bảng con và bộ đếm `ends`.
2. Với mỗi từ `w` theo thứ tự: đi theo các khóa `(w[k], w[len-1-k])`, tạo nút khi cần, cộng `ends` của từng nút đi qua vào `total`.
3. Kết thúc từ: tăng `ends` ở nút cuối.
4. Trả về `total` (kiểu 64 bit, vì có thể tới khoảng n²/2).

### Độ phức tạp

- **Thời gian:** O(tổng độ dài các từ).
- **Bộ nhớ:** O(tổng độ dài) cho các nút trie.

### Sau bài này bạn nên biết

- Hai điều kiện "tiền tố" và "hậu tố" có thể **gộp** thành một điều kiện tiền tố trên dãy cặp: một mẹo đẹp đáng nhớ.
- Trie đếm "bao nhiêu từ trước là tiền tố của từ này" bằng cách cộng bộ đếm kết thúc dọc đường đi.
- Thứ tự "đếm khi đi, cộng dồn sau khi xong" là cách xử lý ràng buộc `i < j` tự nhiên.
- Kết quả có thể vượt 2^31 (ví dụ 10^5 từ giống nhau): dùng `long` trong C#.

### Bài nâng cao gợi ý

- [208. Implement Trie (Prefix Tree)](#p0208): nền tảng cài đặt trie.
- [2416. Sum of Prefix Scores of Strings](#p2416): trie với bộ đếm ở mỗi nút, cộng dọc đường đi.
- [1392. Longest Happy Prefix](04-xu-ly-chuoi.md#p1392): tiền tố-hậu tố trong một chuỗi, dùng KMP hoặc Z.
- [3031. Minimum Time to Revert Word to Initial State II](04-xu-ly-chuoi.md#p3031): kiểm tra hậu tố là tiền tố bằng Z-function.

### Bài liên quan (cùng tag)

- [3042. Count Prefix and Suffix Pairs I](#p3042) (Array, Hash Function, Rolling Hash, String, String Matching, Trie)
- [3291. Minimum Number of Valid Strings to Form Target I](04-xu-ly-chuoi.md#p3291) (Array, Hash Function, Rolling Hash, String, String Matching, Trie)
- [214. Shortest Palindrome](04-xu-ly-chuoi.md#p0214) (Hash Function, Rolling Hash, String, String Matching, Z Algorithm)
- [1392. Longest Happy Prefix](04-xu-ly-chuoi.md#p1392) (Hash Function, Rolling Hash, String, String Matching, Z Algorithm)
- [2223. Sum of Scores of Built Strings](04-xu-ly-chuoi.md#p2223) (Hash Function, Rolling Hash, String, String Matching, Z Algorithm)
- [3006. Find Beautiful Indices in the Given Array I](04-xu-ly-chuoi.md#p3006) (Hash Function, Rolling Hash, String, String Matching, Z Algorithm)

---

## <a id="p3093"></a>3093. Longest Common Suffix Queries

**Độ khó:** Khó · **Tag:** Array, String, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-common-suffix-queries/) · [Lời giải 4 ngôn ngữ](../../hard/3093-longest-common-suffix-queries/) · **[▶ Xem hoạt hình](../../hard/3093-longest-common-suffix-queries/animation.html)**

### Bài toán hỏi gì

Với mỗi từ truy vấn, chọn từ trong danh sách gốc có **hậu tố chung dài nhất** với nó. Nếu hòa, ưu tiên từ gốc ngắn nhất, rồi đến chỉ số nhỏ nhất. Trả về các chỉ số được chọn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `stringIndices(wordsContainer: string[], wordsQuery: string[]) → int[]`

```text
wordsContainer = ["abcd", "bcd", "xbcd"]
wordsQuery = ["cd", "bcd", "xyz"]
→ [1, 1, 1]

wordsContainer = ["abcdefgh", "poiuygh", "ghghgh"]
wordsQuery = ["gh", "acbfgh", "acbfegh"]
→ [2, 0, 2]

wordsContainer = ["a"], wordsQuery = ["b"]
→ [0]
```

### Giải thích ví dụ

Cả ba từ gốc đều kết thúc bằng `"cd"` và cả bằng `"bcd"`, nên hai truy vấn đầu hòa nhau và chọn từ ngắn nhất là `"bcd"` ở chỉ số 1. Truy vấn `"xyz"` không có hậu tố chung với từ nào (độ dài 0), cũng là hòa, nên lại chọn chỉ số 1.

### Giới hạn

- `1 ≤ wordsContainer.length, wordsQuery.length ≤ 10⁴`
- `1 ≤ wordsContainer[i].length ≤ 5·10³`
- `1 ≤ wordsQuery[i].length ≤ 5·10³`
- `wordsContainer[i]` chỉ gồm chữ cái tiếng Anh viết thường
- `wordsQuery[i]` chỉ gồm chữ cái tiếng Anh viết thường
- Tổng các `wordsContainer[i].length` không vượt quá `5·10⁵`
- Tổng các `wordsQuery[i].length` không vượt quá `5·10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, so hậu tố với mọi từ gốc. Tổng độ dài lên tới 5·10^5 mỗi bên, nên O(Q·N·L) là quá chậm.
- **Đổi góc nhìn:** hậu tố chung của hai xâu chính là **tiền tố chung** của hai xâu đảo ngược. Bài toán tiền tố chung là sân nhà của **trie**.
- Dựng trie trên các từ gốc đã đảo. Mỗi nút của trie ứng với một hậu tố mà một nhóm từ gốc cùng kết thúc. Truy vấn đi xuống trie theo các ký tự đảo của nó; nút sâu nhất đến được chính là hậu tố chung dài nhất.
- **Luật phá hòa:** thay vì lưu danh sách từ ở mỗi nút rồi chọn lúc truy vấn, hãy **lưu sẵn đáp án tốt nhất** tại mỗi nút ngay khi chèn: từ ngắn nhất, rồi chỉ số nhỏ nhất. Chèn theo thứ tự chỉ số và chỉ thay khi **ngắn hơn hẳn** thì tự động giữ chỉ số nhỏ khi hòa.
- Gốc trie là hậu tố rỗng, nên nó giữ đáp án cho truy vấn không khớp ký tự nào: từ ngắn nhất toàn danh sách.

### Kiến thức cần có trước

- Trie (cây tiền tố): xem [208. Implement Trie (Prefix Tree)](#p0208).
- Mẹo đảo xâu để biến hậu tố thành tiền tố.
- Lưu thông tin tổng hợp (aggregate) tại mỗi nút cây.

### Ý tưởng và sơ đồ

Từ gốc `["abcd", "bcd", "xbcd"]` (chỉ số 0, 1, 2), đảo thành `dcba`, `dcb`, `dcbx`. Trie với chỉ số tốt nhất ở mỗi nút:

```mermaid
flowchart TD
    R["gốc<br/>tốt nhất: 1 (dài 3)"] --> D["d<br/>tốt nhất: 1"]
    D --> C["dc<br/>tốt nhất: 1"]
    C --> B["dcb<br/>tốt nhất: 1"]
    B --> A["dcba<br/>tốt nhất: 0"]
    B --> X["dcbx<br/>tốt nhất: 2"]
```

Truy vấn `"xyz"` đảo thành `zyx`: không có nhánh `z` ở gốc, nên dừng ở gốc và trả về 1. Truy vấn `"cd"` đảo thành `dc`: dừng ở nút `dc`, trả về 1.

```mermaid
flowchart TD
    Q["Truy vấn q, nút = gốc"] --> N{"Còn ký tự đảo tiếp theo<br/>và có nhánh con khớp?"}
    N -- "Có" --> M["Đi xuống nút con"] --> N
    N -- "Không" --> A(["Trả về best tại nút hiện tại"])
```

### Các bước giải

1. Tạo gốc với `best = 0`.
2. Với từng từ gốc `i` (theo thứ tự), duyệt các ký tự từ cuối về đầu; ở gốc và ở mỗi nút đi qua, thay `best` bằng `i` nếu từ `i` ngắn hơn hẳn từ đang lưu; nút mới tạo nhận ngay `best = i`.
3. Với mỗi truy vấn, đi xuống theo ký tự từ cuối về đầu cho đến khi thiếu nhánh; trả về `best` của nút cuối cùng.

### Độ phức tạp

- **Thời gian:** O(tổng độ dài tất cả các từ), mỗi ký tự xử lý một lần.
- **Bộ nhớ:** O(tổng độ dài từ gốc) cho các nút trie.

### Sau bài này bạn nên biết

- **Hậu tố = tiền tố của xâu đảo**: một phép đổi góc nhìn rất hay dùng.
- Khi truy vấn cần "phần tử tốt nhất trong nhánh", hãy **tính sẵn khi chèn** thay vì tìm lúc hỏi.
- Đừng quên nút gốc: nó đại diện cho trường hợp không khớp gì, một lỗi biên rất dễ bỏ sót.

### Bài nâng cao gợi ý

- [1032. Stream of Characters](#p1032): trie trên từ đảo để khớp hậu tố của luồng ký tự.
- [820. Short Encoding of Words](#p0820): trie hậu tố để gộp những từ là hậu tố của từ khác.
- [745. Prefix and Suffix Search](#p0745): kết hợp cả tiền tố và hậu tố, lưu chỉ số tốt nhất tại nút.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String, Trie)
- [212. Word Search II](#p0212) (Array, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, String, Trie)
- [472. Concatenated Words](#p0472) (Array, String, Trie)

---

## <a id="p3485"></a>3485. Longest Common Prefix of K Strings After Removal

**Độ khó:** Khó · **Tag:** Array, String, Trie · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-common-prefix-of-k-strings-after-removal/) · [Lời giải 4 ngôn ngữ](../../hard/3485-longest-common-prefix-of-k-strings-after-removal/) · **[▶ Xem hoạt hình](../../hard/3485-longest-common-prefix-of-k-strings-after-removal/animation.html)**

### Bài toán hỏi gì

Cho danh sách từ và số `k`. Với mỗi từ, hãy tạm bỏ nó ra khỏi danh sách rồi tìm độ dài tiền tố chung dài nhất mà **ít nhất `k` từ còn lại** cùng có (bằng 0 nếu còn ít hơn `k` từ hoặc không có tiền tố chung). Trả về kết quả cho từng từ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestCommonPrefix(words: string[], k: int) → int[]`

```text
words = ["jump", "run", "run", "jump", "run"], k = 2
→ [3, 4, 4, 3, 4]

words = ["dog", "racer", "car"], k = 2
→ [0, 0, 0]

words = ["a"], k = 1
→ [0]
```

### Giải thích ví dụ

Khi bỏ một từ `"jump"`, chỉ còn một `"jump"` nhưng vẫn có ba `"run"`, nên 2 từ cùng có tiền tố `"run"` dài 3. Khi bỏ một từ `"run"`, hai từ `"jump"` còn nguyên, cho tiền tố chung dài 4.

### Giới hạn

- `1 ≤ k ≤ words.length ≤ 10⁵`
- `1 ≤ words[i].length ≤ 10⁴`
- `words[i]` chỉ gồm chữ cái tiếng Anh viết thường
- Tổng các `words[i].length` không vượt quá `10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi từ bị bỏ, dựng lại cấu trúc cho `n-1` từ còn lại và tìm đáp án: O(n·S) với `S` là tổng độ dài, quá chậm.
- **Bước 1, bài không bỏ từ:** "tiền tố độ dài `L` được ít nhất `k` từ chia sẻ" tương đương "trong trie có một nút ở độ sâu `L` với bộ đếm `≥ k`" (bộ đếm = số từ đi qua nút). Gọi `strong[L]` là số nút như vậy ở độ sâu `L`.
- **Bước 2, bỏ một từ `w` thay đổi gì?** Chỉ các nút **trên đường đi của `w`** bị giảm bộ đếm đi 1; mọi nút khác giữ nguyên. Ở độ sâu `L`, nút trên đường đi của `w` chỉ "mất tư cách" nếu bộ đếm của nó đúng bằng `k`. Vậy độ sâu `L` còn dùng được khi `strong[L] - [count == k] > 0`.
- **Bước 3, tránh duyệt mọi độ sâu cho mọi từ:** gọi `best` là độ sâu lớn nhất có nút mạnh. Nếu `best` sâu hơn độ dài của `w`, đường đi của `w` không chạm tới tầng đó, đáp án là `best` ngay. Ngược lại chỉ cần đi dọc đường của `w`, tốn `len(w)`.
- **Tính đơn điệu:** tổ tiên của một nút mạnh cũng mạnh, nên các độ sâu dùng được tạo thành một tiền tố liên tục; gặp độ sâu đầu tiên không dùng được là dừng.

### Kiến thức cần có trước

- Trie (cây tiền tố) và bộ đếm số từ đi qua mỗi nút (xem [208. Implement Trie (Prefix Tree)](#p0208)).
- Tiền tố chung dài nhất cơ bản: [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014).
- Tư duy "bỏ một phần tử chỉ ảnh hưởng cục bộ".

### Ý tưởng và sơ đồ

Ví dụ `words = ["jump", "run", "run", "jump", "run"]`, `k = 2`. Trie với bộ đếm:

```mermaid
flowchart TD
    R["gốc"] --> J["j: 2"] --> U["ju: 2"] --> M["jum: 2"] --> P["jump: 2"]
    R --> RR["r: 3"] --> RU["ru: 3"] --> RN["run: 3"]
```

`strong[1] = 2`, `strong[2] = 2`, `strong[3] = 2`, `strong[4] = 1` (chỉ `jump`), nên `best = 4`.

- Bỏ một từ `run` (độ dài 3 < `best`): nhánh `jump` không bị chạm, đáp án 4.
- Bỏ một từ `jump`: ở độ sâu 4 nút `jump` có bộ đếm đúng bằng `k` nên mất tư cách, `strong[4] - 1 = 0`; độ sâu 3 vẫn còn nút `run` mạnh, đáp án 3.

```mermaid
flowchart TD
    W["Từ w bị bỏ"] --> Q{"best > len(w)?"}
    Q -- "Có" --> A(["Đáp án = best"])
    Q -- "Không" --> L["Đi dọc w, L = 1, 2, ..."]
    L --> C{"strong[L] - [count(nút) == k] > 0?"}
    C -- "Có" --> K["res = L, đi tiếp"] --> L
    C -- "Không" --> S(["Dừng, đáp án = res"])
```

### Các bước giải

1. Chèn mọi từ vào trie, tăng bộ đếm ở mỗi nút đi qua, ghi lại độ sâu của nút.
2. Tính `strong[L]` = số nút ở độ sâu `L` có bộ đếm `≥ k`; tìm `best`.
3. Với mỗi từ `w`: nếu `best > len(w)` thì đáp án là `best`.
4. Ngược lại đi dọc đường của `w`, giữ độ sâu cuối cùng thỏa `strong[L] - [count == k] > 0`, dừng ở độ sâu đầu tiên không thỏa.

### Độ phức tạp

- **Thời gian:** O(S): dựng trie và mỗi từ đi lại đường của chính nó một lần.
- **Bộ nhớ:** O(S) cho trie.

### Sau bài này bạn nên biết

- Câu hỏi "bỏ từng phần tử rồi trả lời" thường giải được bằng cách tính đáp án toàn cục rồi **hiệu chỉnh cục bộ** cho phần bị ảnh hưởng.
- Trie với bộ đếm biến "bao nhiêu từ có chung tiền tố này" thành một phép tra cứu.
- Tính đơn điệu theo độ sâu (tổ tiên của nút mạnh cũng mạnh) cho phép dừng sớm.
- Trường hợp `k = n`: sau khi bỏ chỉ còn `n-1` từ, công thức tự cho 0, không cần xử lý riêng.

### Bài nâng cao gợi ý

- [2416. Sum of Prefix Scores of Strings](#p2416): trie với bộ đếm, cộng dồn trên đường đi của mỗi từ.
- [3043. Find the Length of the Longest Common Prefix](01-mang-va-bang-bam.md#p3043): tiền tố chung dài nhất giữa hai tập số, dùng trie.
- [3093. Longest Common Suffix Queries](#p3093): trie trên chuỗi đảo ngược với thông tin phụ ở mỗi nút.

### Bài liên quan (cùng tag)

- [14. Longest Common Prefix](01-mang-va-bang-bam.md#p0014) (Array, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, String, Trie)
- [212. Word Search II](#p0212) (Array, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Array, String, Trie)
- [472. Concatenated Words](#p0472) (Array, String, Trie)

---

## <a id="p3597"></a>3597. Partition String

**Độ khó:** Trung bình · **Tag:** Hash Table, String, Trie, Simulation · [Đề bài trên LeetCode](https://leetcode.com/problems/partition-string/) · [Lời giải 4 ngôn ngữ](../../medium/3597-partition-string/) · **[▶ Xem hoạt hình](../../medium/3597-partition-string/animation.html)**

### Bài toán hỏi gì

Cắt một chuỗi từ trái sang phải: mỗi đoạn được kéo dài từng ký tự cho tới khi nó **khác** mọi đoạn đã cắt trước đó thì đóng đoạn lại. Phần dư cuối chuỗi nếu trùng một đoạn cũ thì bỏ. Trả về các đoạn theo thứ tự.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `partitionString(s: string) → string[]`

```text
s = "abbccccd"
→ ["a", "b", "bc", "c", "cc", "d"]

s = "aaaa"
→ ["a", "aa"]

s = "z"
→ ["z"]
```

### Giải thích ví dụ

Cắt được `"a"`, rồi `"b"`. Chữ `b` tiếp theo trùng đoạn cũ nên kéo dài thành `"bc"`. Sau đó là `"c"`, chữ `c` kế tiếp lại trùng nên kéo thành `"cc"`, cuối cùng là `"d"`.

### Giới hạn

- `1 ≤ s.length ≤ 10⁵`
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Mô phỏng thẳng:** giữ một tập băm các chuỗi đã gặp; kéo dài đoạn hiện tại và kiểm tra trong tập. Đúng, nhưng mỗi lần kiểm tra phải băm lại cả đoạn đang lớn dần.
- **Quan sát:** đoạn hiện tại chỉ thay đổi bằng cách **thêm một ký tự vào cuối**. Câu hỏi "đoạn này đã gặp chưa?" khi đoạn lớn dần từng ký tự chính là đi xuống từng bước trong một **trie** chứa các đoạn đã cắt.
- Đi xuống trie theo ký tự: nếu nút con tồn tại, đoạn hiện tại là đoạn cũ (hoặc tiền tố của một đoạn cũ, mà tiền tố của đoạn cũ thì cũng là đoạn cũ vì mọi đoạn được tạo ra đúng khi nó vừa mới). Nếu nút con **không** tồn tại, đoạn mới: tạo đúng một nút (ghi nhận đoạn), xuất đoạn và quay về gốc.
- Mỗi ký tự chỉ tốn O(1), tổng O(n).

### Kiến thức cần có trước

- Cấu trúc trie: [208. Implement Trie (Prefix Tree)](#p0208).
- Tập băm và chi phí băm chuỗi.

### Ý tưởng và sơ đồ

Ví dụ `s = "abbccccd"`:

```mermaid
flowchart LR
    S1["a: mới"] --> S2["b: mới"] --> S3["b: cũ, bc: mới"] --> S4["c: mới"] --> S5["c: cũ, cc: mới"] --> S6["d: mới"]
    S6 --> R(["a, b, bc, c, cc, d"])
```

Trie sau khi xử lý xong (mỗi nút ứng với một đoạn đã cắt):

```mermaid
flowchart TD
    Root(["gốc"]) --> A["a"]
    Root --> B["b"]
    B --> BC["bc"]
    Root --> C["c"]
    C --> CC["cc"]
    Root --> D["d"]
```

### Các bước giải

1. Bắt đầu ở gốc trie, `start = 0`.
2. Với ký tự thứ `i`: nếu có con tương ứng thì đi xuống; nếu không thì tạo con, xuất `s[start..i]`, đặt `start = i + 1`, quay về gốc.
3. Trả về danh sách các đoạn (phần dư cuối, nếu có, đã là đoạn cũ nên bị bỏ).

### Độ phức tạp

- **Thời gian:** O(n) bước trên trie, cộng thời gian tạo các chuỗi kết quả.
- **Bộ nhớ:** O(n) nút trie.

### Sau bài này bạn nên biết

- Khi một chuỗi lớn dần từng ký tự và cần hỏi "đã gặp chưa", trie thay cho tập băm, tránh băm lại.
- Trong bài này, tiền tố của mọi đoạn cũ cũng là một đoạn cũ, nên "có nút trong trie" đồng nghĩa với "đã gặp".
- Đọc kỹ quy tắc phần dư cuối chuỗi: nó bị bỏ, không thêm vào kết quả.

### Bài nâng cao gợi ý

- [2405. Optimal Partition of String](11-tham-lam.md#p2405): chia chuỗi tham lam với điều kiện khác (không lặp ký tự).
- [208. Implement Trie (Prefix Tree)](#p0208): luyện chắc cấu trúc trie.
- [763. Partition Labels](11-tham-lam.md#p0763): một kiểu chia chuỗi tham lam theo vị trí xuất hiện cuối.

### Bài liên quan (cùng tag)

- [139. Word Break](10-quy-hoach-dong.md#p0139) (Hash Table, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Hash Table, String, Trie)
- [208. Implement Trie (Prefix Tree)](#p0208) (Hash Table, String, Trie)
- [336. Palindrome Pairs](04-xu-ly-chuoi.md#p0336) (Hash Table, String, Trie)
- [648. Replace Words](#p0648) (Hash Table, String, Trie)
- [676. Implement Magic Dictionary](#p0676) (Hash Table, String, Trie)

---

## <a id="p3845"></a>3845. Maximum Subarray XOR with Bounded Range

**Độ khó:** Khó · **Tag:** Array, Bit Manipulation, Trie, Queue, Sliding Window, Prefix Sum, Monotonic Queue · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/) · [Lời giải 4 ngôn ngữ](../../hard/3845-maximum-subarray-xor-with-bounded-range/) · **[▶ Xem hoạt hình](../../hard/3845-maximum-subarray-xor-with-bounded-range/animation.html)**

### Bài toán hỏi gì

Cho mảng số nguyên không âm và số `k`. Chỉ xét các mảng con mà chênh lệch giữa phần tử lớn nhất và nhỏ nhất không vượt quá `k`; giá trị của mảng con là XOR của mọi phần tử. Tìm giá trị lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxXor(nums: int[], k: int) → int`

```text
nums = [5, 4, 5, 6], k = 2
→ 7

nums = [5, 4, 5, 6], k = 1
→ 6

nums = [0], k = 0
→ 0
```

### Giải thích ví dụ

Đoạn `[4, 5, 6]` có chênh lệch `6 - 4 = 2`, không vượt `k`, và `4 XOR 5 XOR 6 = 7`. Mọi số trong mảng đều nhỏ hơn 8 nên XOR không thể vượt quá 7.

### Giới hạn

- `1 ≤ nums.length ≤ 4·10⁴`
- `0 ≤ nums[i] < 2¹⁵`
- `0 ≤ k < 2¹⁵`

### Cách nghĩ

- **Ngây thơ:** thử mọi mảng con, cập nhật max, min và XOR khi kéo dài: O(n²) = 1,6·10^9 với n = 4·10^4, quá chậm.
- **Tách bài thành hai phần quen thuộc:**
  1. *Mảng con hợp lệ:* nếu một mảng con hợp lệ thì mọi mảng con nằm trong nó cũng hợp lệ (max giảm, min tăng). Vì thế với mỗi đầu phải `r` có một đầu trái nhỏ nhất `L(r)`, và `L(r)` không bao giờ lùi. Đây là **cửa sổ trượt** với hai **hàng đợi đơn điệu** giữ max và min, như bài 1438.
  2. *XOR lớn nhất:* dùng XOR tiền tố `P`, mảng con `[l..r]` có XOR `P[r+1] ^ P[l]`. Với `r` cố định cần `P[l]` tốt nhất trong các `l` thuộc `[L(r), r]`: đúng bài "cặp có XOR lớn nhất" giải bằng **trie nhị phân**, như bài 421.
- **Ghép hai phần:** tập các `l` được phép là một cửa sổ trượt, nên trie phải hỗ trợ cả **xóa**. Mỗi nút trie lưu một bộ đếm số giá trị đi qua; khi tìm đường, chỉ đi vào nút có bộ đếm dương.
- Giá trị < 2^15 nên trie chỉ sâu 15 tầng.

### Kiến thức cần có trước

- XOR tiền tố: [1310. XOR Queries of a Subarray](18-mang-cong-don-va-cay-fenwick.md#p1310).
- Trie nhị phân cho XOR lớn nhất: [421. Maximum XOR of Two Numbers in an Array](#p0421).
- Cửa sổ trượt với hàng đợi đơn điệu: [239. Sliding Window Maximum](03-cua-so-truot.md#p0239), [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](03-cua-so-truot.md#p1438).

### Ý tưởng và sơ đồ

Vòng lặp chính cho mỗi đầu phải `r`:

```mermaid
flowchart TD
    A["Đưa r vào hai hàng đợi max/min"] --> B["Chèn P[r] vào trie<br/>(đầu trái r trở nên khả dụng)"]
    B --> Q{"max - min > k?"}
    Q -- "Có" --> D["Xóa P[left] khỏi trie<br/>left += 1<br/>bỏ đầu hàng đợi đã cũ"]
    D --> Q
    Q -- "Không" --> E["Tìm trong trie giá trị<br/>cho XOR lớn nhất với P[r+1]"]
    E --> F["Cập nhật đáp án"]
```

Đi trong trie: ở mỗi bit, ưu tiên nhánh có bit **ngược** với bit của `x`, nếu nhánh đó còn giá trị (bộ đếm > 0):

```mermaid
flowchart LR
    X["x = P[r+1], bit b"] --> Q{"Nhánh bit ngược<br/>có cnt > 0?"}
    Q -- "Có" --> G["Đi nhánh ngược<br/>bit b của kết quả = 1"]
    Q -- "Không" --> H["Đi nhánh cùng bit<br/>bit b của kết quả = 0"]
```

Ví dụ `nums = [5, 4, 5, 6]`, `k = 2`: cả mảng hợp lệ (6 - 4 = 2), và mảng con `[4, 5, 6]` cho `4 ^ 5 ^ 6 = 7`, là đáp án.

### Các bước giải

1. Tính `P[0..n]` với `P[i+1] = P[i] ^ nums[i]`.
2. Với `r = 0..n-1`: cập nhật hai hàng đợi đơn điệu, chèn `P[r]` vào trie.
3. Khi `max - min > k`: xóa `P[left]` (giảm bộ đếm dọc đường), tăng `left`, bỏ đầu hàng đợi có chỉ số < `left`.
4. Truy vấn trie với `P[r+1]` và cập nhật đáp án.

### Độ phức tạp

- **Thời gian:** O(n · 15): mỗi chỉ số được chèn và xóa khỏi trie đúng một lần, các hàng đợi khấu hao O(1).
- **Bộ nhớ:** O(n · 15) nút trie.

### Sau bài này bạn nên biết

- Bài khó thường là hai mẫu quen ghép lại; hãy tách điều kiện (cửa sổ hợp lệ) khỏi mục tiêu (XOR lớn nhất).
- Tính "đơn điệu khi thu hẹp" là điều kiện để dùng cửa sổ trượt.
- Trie có bộ đếm ở mỗi nút cho phép xóa, biến nó thành cấu trúc cho cửa sổ trượt.
- Chú ý chỉ số: mảng con `[l..r]` dùng `P[l]` và `P[r+1]`; chèn `P[r]` trước khi truy vấn để có cả mảng con một phần tử.

### Bài nâng cao gợi ý

- [421. Maximum XOR of Two Numbers in an Array](#p0421): nền tảng trie nhị phân.
- [1707. Maximum XOR With an Element From Array](#p1707): trie với ràng buộc giới hạn giá trị, xử lý truy vấn ngoại tuyến.
- [1438. Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit](03-cua-so-truot.md#p1438): đúng phần cửa sổ max - min ≤ giới hạn.

### Bài liên quan (cùng tag)

- [862. Shortest Subarray with Sum at Least K](03-cua-so-truot.md#p0862) (Array, Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [995. Minimum Number of K Consecutive Bit Flips](03-cua-so-truot.md#p0995) (Array, Bit Manipulation, Prefix Sum, Queue, Sliding Window)
- [2398. Maximum Number of Robots Within Budget](03-cua-so-truot.md#p2398) (Array, Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [3191. Minimum Operations to Make Binary Array Elements Equal to One I](10-quy-hoach-dong.md#p3191) (Array, Bit Manipulation, Prefix Sum, Queue, Sliding Window)
- [3578. Count Partitions With Max-Min Difference at Most K](03-cua-so-truot.md#p3578) (Array, Monotonic Queue, Prefix Sum, Queue, Sliding Window)
- [3956. Maximum Sum of M Non-Overlapping Subarrays I](10-quy-hoach-dong.md#p3956) (Array, Monotonic Queue, Prefix Sum, Queue, Sliding Window)

---

## <a id="p4077"></a>4077. Minimize Inversions in a Prefix Tree

**Độ khó:** Khó · **Tag:** Array, String, Trie, Dynamic Programming, Bitmask, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/) · [Lời giải 4 ngôn ngữ](../../hard/4077-minimize-inversions-in-a-prefix-tree/) · **[▶ Xem hoạt hình](../../hard/4077-minimize-inversions-in-a-prefix-tree/animation.html)**

### Bài toán hỏi gì

Dựng cây tiền tố (trie) từ các từ; tại mỗi nút được tự chọn thứ tự thăm các con. Duyệt tiền thứ tự cho ra một dãy chỉ số từ, và ta muốn dãy này lệch khỏi thứ tự đích `target` ít nhất: trả về số cặp nghịch thế nhỏ nhất có thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minInversions(words: string[], target: int[]) → int`

```text
words = ["bad", "bag", "fig", "fed"], target = [3, 1, 0, 2]
→ 2

words = ["ab", "ac", "ba", "bc"], target = [0, 3, 1, 2]
→ 1

words = ["a"], target = [0]
→ 0
```

### Giải thích ví dụ

Trong trie, `bad` và `bag` (từ 0, 1) nằm chung nhánh `b`, còn `fig` và `fed` (từ 2, 3) nằm chung nhánh `f`, nên các từ cùng nhánh phải được thăm liền nhau. Thứ tự tốt nhất là `[3, 2, 1, 0]` hoặc `[1, 0, 3, 2]`. So với đích `[3, 1, 0, 2]`, dãy đầu sai ở hai cặp: từ 2 đứng trước từ 1 và từ 0.

### Giới hạn

- `1 ≤ n = words.length ≤ 10⁴`
- `1 ≤ words[i].length ≤ 20`
- `words[i]` chỉ chứa chữ cái tiếng Anh viết thường từ `'a'` đến `'j'`
- Các `words[i]` đôi một khác nhau
- `0 ≤ target[i] ≤ n - 1`
- `target` là một hoán vị của các số nguyên từ 0 đến `n - 1`

### Cách nghĩ

- **Ngây thơ:** thử mọi cách sắp con ở mọi nút: số khả năng là tích các giai thừa, bùng nổ ngay.
- **Đổi mỗi từ thành vị trí của nó trong `target`.** Khi đó ta đếm số cặp trong dãy duyệt mà số đứng trước lớn hơn số đứng sau.
- **Quan sát then chốt:** trong duyệt tiền thứ tự, mỗi cây con là **một khối liên tiếp**. Vậy các cặp nghịch thế chia thành ba loại hoàn toàn tách biệt:
  1. cặp nằm trong cùng một cây con của một con: giải đệ quy, độc lập;
  2. cặp giữa từ ở chính nút (luôn đứng đầu khối) và các từ bên dưới: số này cố định, không phụ thuộc lựa chọn;
  3. cặp giữa hai khối con khác nhau: chỉ phụ thuộc **khối nào đứng trước**.
- Loại 3 cho ta trọng số cặp: đặt khối `A` trước `B` tốn `w[A][B]` = số cặp `a > b`; đặt ngược lại tốn `|A|·|B| - w[A][B]`. Bài toán tại mỗi nút trở thành: sắp xếp tối đa 10 khối (chữ `a`–`j`) để tổng chi phí theo cặp nhỏ nhất.
- Bài toán sắp thứ tự theo chi phí cặp nói chung là khó, nhưng với ≤ 10 phần tử thì **quy hoạch động bitmask** trên tập các khối đã đặt là chính xác: thêm khối `j` vào sau tập `mask` tốn đúng `Σ_{i∈mask} w[i][j]`, không phụ thuộc thứ tự bên trong `mask`.
- Để đếm `w` nhanh, mỗi nút trả về danh sách vị trí đã sắp xếp của cây con; đếm cặp `a > b` giữa hai danh sách đã sắp chỉ cần hai con trỏ.

### Kiến thức cần có trước

- Cây tiền tố (trie) và duyệt tiền thứ tự (xem [208. Implement Trie (Prefix Tree)](#p0208)).
- Đếm nghịch thế giữa hai dãy đã sắp xếp bằng hai con trỏ (giống bước trộn của merge sort).
- Quy hoạch động trên bitmask.

### Ý tưởng và sơ đồ

Ví dụ 1: từ `bad, bag, fig, fed` có vị trí đích `2, 1, 3, 0`.

```mermaid
flowchart TD
    R["gốc"] --> B["b: khối {1, 2}"]
    R --> F["f: khối {0, 3}"]
    B --> BA["ba"] --> D["bad: 2"]
    BA --> G["bag: 1"]
    F --> FE["fe → fed: 0"]
    F --> FI["fi → fig: 3"]
```

- Ở `ba`: đặt `bag (1)` trước `bad (2)`: 0 nghịch thế.
- Ở `f`: đặt `fed (0)` trước `fig (3)`: 0 nghịch thế.
- Ở gốc: `b` trước `f` tốn số cặp `a > b` giữa `{1, 2}` và `{0, 3}` là 2; `f` trước `b` tốn `2·2 - 2 = 2`. Chọn được 2, đó là đáp án.

Quy hoạch động bitmask tại một nút có 3 con `X, Y, Z`:

```mermaid
flowchart LR
    E["dp[∅] = 0"] --> X1["dp[{X}]"]
    E --> Y1["dp[{Y}]"]
    X1 -- "+ w[X][Y]" --> XY["dp[{X, Y}]"]
    Y1 -- "+ w[Y][X]" --> XY
    XY -- "+ w[X][Z] + w[Y][Z]" --> ALL(["dp[{X, Y, Z}]"])
```

Tổng `Σ_{i∈mask} w[i][j]` được tính trước cho mọi `mask` bằng cách bóc bit thấp nhất: `add[j][mask] = add[j][mask bỏ bit thấp] + w[bit thấp][j]`.

### Các bước giải

1. Ánh xạ mỗi chỉ số từ sang vị trí của nó trong `target`; dựng trie, đánh dấu nút cuối mỗi từ bằng vị trí đó.
2. DFS hậu thứ tự. Tại nút có các danh sách con đã sắp `L_1..L_c`:
   - nếu `c ≥ 2`: tính `w[i][j]` bằng hai con trỏ, `w[j][i] = |L_i|·|L_j| - w[i][j]`; tính `add`, chạy DP bitmask và cộng `dp[full]` vào đáp án;
   - trộn các danh sách con; nếu nút mang một từ ở vị trí `p`, cộng số vị trí nhỏ hơn `p` (tìm nhị phân) rồi chèn `p`.
3. Trả về tổng đã cộng dồn.

### Độ phức tạp

- **Thời gian:** O(T + Σ c·kích thước cây con + Σ 2^c·c), với T ≤ 20n là số nút trie. Nút nhiều con thì cần nhiều từ bên dưới, nên phần bitmask bị chặn (cỡ 10^7 phép tính trong trường hợp xấu nhất).
- **Bộ nhớ:** O(T + 2^10·10).

### Sau bài này bạn nên biết

- Duyệt tiền thứ tự biến mỗi cây con thành một khối liên tiếp; nhờ vậy chi phí "giữa các khối" tách khỏi chi phí "trong khối".
- Nghịch thế giữa hai khối chỉ phụ thuộc thứ tự hai khối, và hai thứ tự có tổng chi phí `|A|·|B|` khi các giá trị phân biệt.
- Bitmask DP là công cụ chuẩn cho bài "sắp xếp tối ưu một tập nhỏ" khi chi phí thêm một phần tử chỉ phụ thuộc tập đã đặt.
- Cẩn thận tràn số: số nghịch thế tới cỡ n²/2.

### Bài nâng cao gợi ý

- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315): đếm nghịch thế theo từng phần tử bằng trộn hoặc cây Fenwick.
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493): biến thể đếm cặp trong lúc trộn hai nửa đã sắp.
- [943. Find the Shortest Superstring](10-quy-hoach-dong.md#p0943): bitmask DP sắp thứ tự các phần tử với chi phí theo cặp.
- [1986. Minimum Number of Work Sessions to Finish the Tasks](09-quay-lui.md#p1986): thêm một bài bitmask DP trên tập nhỏ.

### Bài liên quan (cùng tag)

- [472. Concatenated Words](#p0472) (Array, Dynamic Programming, Sorting, String, Trie)
- [792. Number of Matching Subsequences](01-mang-va-bang-bam.md#p0792) (Array, Dynamic Programming, Sorting, String, Trie)
- [139. Word Break](10-quy-hoach-dong.md#p0139) (Array, Dynamic Programming, String, Trie)
- [140. Word Break II](10-quy-hoach-dong.md#p0140) (Array, Dynamic Programming, String, Trie)
- [691. Stickers to Spell Word](10-quy-hoach-dong.md#p0691) (Array, Bitmask, Dynamic Programming, String)
- [692. Top K Frequent Words](01-mang-va-bang-bam.md#p0692) (Array, Sorting, String, Trie)
