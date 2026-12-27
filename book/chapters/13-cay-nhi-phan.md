# Chương 13. Cây nhị phân

Cây nhị phân là cấu trúc trong đó mỗi nút có tối đa hai con: con trái và con phải. Cây là cấu trúc **đệ quy tự nhiên**: một cây là "rỗng" hoặc "một nút gốc cùng hai cây con". Vì vậy hầu hết bài về cây đều giải bằng cách hỏi: *nếu đã biết đáp án cho cây con trái và cây con phải, ghép lại thế nào cho cả cây?*

**Cây nhị phân tìm kiếm (BST)** thêm một ràng buộc: mọi giá trị trong cây con trái nhỏ hơn gốc, mọi giá trị trong cây con phải lớn hơn gốc, và điều này đúng tại **mọi** nút. Hệ quả quan trọng nhất: duyệt trung thứ tự (in-order) một BST cho ra dãy **tăng dần**.

## Kiến thức nền

- **Thuật ngữ:** gốc, lá, cha, con, độ sâu (khoảng cách tới gốc), chiều cao `h` (độ sâu lớn nhất). Cây cân bằng có `h ≈ log n`; cây suy biến thành chuỗi có `h = n`.
- **Ba thứ tự duyệt theo chiều sâu (DFS):**
  - Tiền thứ tự (pre-order): gốc, trái, phải.
  - Trung thứ tự (in-order): trái, gốc, phải.
  - Hậu thứ tự (post-order): trái, phải, gốc.
- **Duyệt theo chiều rộng (BFS):** từng tầng một, dùng hàng đợi.
- **Đệ quy và ngăn xếp:** mọi lời giải đệ quy trên cây đều có thể viết lại bằng ngăn xếp tường minh. Làm vậy khi cây có thể rất sâu (chuỗi 10⁴ nút) để tránh tràn ngăn xếp lời gọi.
- **Bộ nhớ:** đệ quy hay ngăn xếp đều tốn O(h). Duyệt Morris đạt O(1) bằng cách tạm "nối chỉ" trong cây rồi gỡ ra.
- Trong kho, nút cây là lớp `TreeNode` với `val`, `left`, `right`.

## Các mẫu tư duy thường gặp

1. **Đệ quy "hỏi hai con rồi ghép":** đáp án của nút tính từ đáp án hai cây con. Ví dụ so sánh hai cây ([100. Same Tree](#p0100)).
2. **Truyền ràng buộc từ trên xuống:** mỗi nút nhận thông tin từ tổ tiên (ví dụ khoảng giá trị hợp lệ). Ví dụ kiểm tra BST ([98. Validate Binary Search Tree](#p0098)).
3. **Khai thác in-order của BST:** biến câu hỏi về cây thành câu hỏi về một dãy tăng dần. Ví dụ [98. Validate Binary Search Tree](#p0098), sửa BST bị đổi chỗ ([99. Recover Binary Search Tree](#p0099)).
4. **Duyệt bằng ngăn xếp tường minh / Morris:** khi cần kiểm soát bộ nhớ hoặc tránh đệ quy. Ví dụ [94. Binary Tree Inorder Traversal](#p0094), [99. Recover Binary Search Tree](#p0099).
5. **Chọn gốc rồi dựng hai phía:** sinh hoặc đếm cây bằng cách thử mọi giá trị làm gốc. Ví dụ [95. Unique Binary Search Trees II](#p0095), [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (chương Quy hoạch động).

```mermaid
flowchart TD
    P["Bài toán trên cây nhị phân"] --> Q1{"Đáp án của nút chỉ cần<br/>đáp án của hai cây con?"}
    Q1 -- "Có" --> R1["Đệ quy hậu thứ tự:<br/>hỏi hai con rồi ghép"]
    Q1 -- "Không" --> Q2{"Nút cần thông tin<br/>từ tổ tiên?"}
    Q2 -- "Có" --> R2["Truyền tham số xuống:<br/>(nút, ràng buộc)"]
    Q2 -- "Không" --> Q3{"Là BST và câu hỏi<br/>liên quan thứ tự giá trị?"}
    Q3 -- "Có" --> R3["Duyệt in-order:<br/>coi như dãy tăng dần"]
    Q3 -- "Không" --> Q4{"Cần dựng / đếm<br/>mọi cây?"}
    Q4 -- "Có" --> R4["Chọn gốc, đệ quy hai phía<br/>(có ghi nhớ)"]
    Q4 -- "Không" --> R5["Duyệt theo tầng (BFS)<br/>hoặc kết hợp các mẫu trên"]
    R1 --> M{"Cây có thể rất sâu<br/>hoặc cần O(1) bộ nhớ?"}
    R3 --> M
    M -- "Có" --> S["Ngăn xếp tường minh<br/>hoặc duyệt Morris"]
```

## Các bài trong chương

| # | Bài | Độ khó | Kỹ thuật |
|---:|---|---|---|
| 94 | [Binary Tree Inorder Traversal](#p0094) · [▶ Hoạt hình](../../easy/0094-binary-tree-inorder-traversal/animation.html) | Dễ | Iterative in-order walk with an explicit stack of left spines |
| 95 | [Unique Binary Search Trees II](#p0095) · [▶ Hoạt hình](../../medium/0095-unique-binary-search-trees-ii/animation.html) | Trung bình | Pick each root, combine all left and right subtrees of each value range (memoized) |
| 98 | [Validate Binary Search Tree](#p0098) · [▶ Hoạt hình](../../medium/0098-validate-binary-search-tree/animation.html) | Trung bình | DFS passing down the open (low, high) interval each node must fit in |
| 99 | [Recover Binary Search Tree](#p0099) · [▶ Hoạt hình](../../medium/0099-recover-binary-search-tree/animation.html) | Trung bình | Morris in-order walk finds the two inversions, then swap the values |
| 100 | [Same Tree](#p0100) · [▶ Hoạt hình](../../easy/0100-same-tree/animation.html) | Dễ | Walk both trees in lockstep, comparing paired nodes |
| 101 | [Symmetric Tree](#p0101) · [▶ Hoạt hình](../../easy/0101-symmetric-tree/animation.html) | Dễ | Walk mirrored pairs of nodes with a stack |
| 102 | [Binary Tree Level Order Traversal](#p0102) · [▶ Hoạt hình](../../medium/0102-binary-tree-level-order-traversal/animation.html) | Trung bình | BFS one level at a time |
| 103 | [Binary Tree Zigzag Level Order Traversal](#p0103) · [▶ Hoạt hình](../../medium/0103-binary-tree-zigzag-level-order-traversal/animation.html) | Trung bình | BFS by levels, reversing every other level's values |
| 104 | [Maximum Depth of Binary Tree](#p0104) · [▶ Hoạt hình](../../easy/0104-maximum-depth-of-binary-tree/animation.html) | Dễ | BFS counting levels |
| 105 | [Construct Binary Tree from Preorder and Inorder Traversal](#p0105) · [▶ Hoạt hình](../../medium/0105-construct-binary-tree-from-preorder-and-inorder-traversal/animation.html) | Trung bình | Divide and conquer on index ranges with a value-to-inorder-index map |
| 106 | [Construct Binary Tree from Inorder and Postorder Traversal](#p0106) · [▶ Hoạt hình](../../medium/0106-construct-binary-tree-from-inorder-and-postorder-traversal/animation.html) | Trung bình | Divide and conquer on index ranges with a value-to-inorder-index map |
| 107 | [Binary Tree Level Order Traversal II](#p0107) · [▶ Hoạt hình](../../medium/0107-binary-tree-level-order-traversal-ii/animation.html) | Trung bình | BFS by levels, then reverse the list of levels |
| 108 | [Convert Sorted Array to Binary Search Tree](#p0108) · [▶ Hoạt hình](../../easy/0108-convert-sorted-array-to-binary-search-tree/animation.html) | Dễ | Divide and conquer: middle element as root |
| 109 | [Convert Sorted List to Binary Search Tree](#p0109) · [▶ Hoạt hình](../../medium/0109-convert-sorted-list-to-binary-search-tree/animation.html) | Trung bình | Inorder simulation: build the tree by position while walking the list once |
| 110 | [Balanced Binary Tree](#p0110) · [▶ Hoạt hình](../../easy/0110-balanced-binary-tree/animation.html) | Dễ | Post-order DFS computing heights bottom-up, stopping at the first imbalance |
| 111 | [Minimum Depth of Binary Tree](#p0111) · [▶ Hoạt hình](../../easy/0111-minimum-depth-of-binary-tree/animation.html) | Dễ | Level-order BFS that stops at the first leaf |
| 112 | [Path Sum](#p0112) · [▶ Hoạt hình](../../easy/0112-path-sum/animation.html) | Dễ | DFS carrying the remaining sum down to each leaf |
| 113 | [Path Sum II](#p0113) · [▶ Hoạt hình](../../medium/0113-path-sum-ii/animation.html) | Trung bình | DFS backtracking with one shared path list |
| 114 | [Flatten Binary Tree to Linked List](#p0114) · [▶ Hoạt hình](../../medium/0114-flatten-binary-tree-to-linked-list/animation.html) | Trung bình | Morris-style rewiring: splice the left subtree in before the right one |
| 116 | [Populating Next Right Pointers in Each Node](#p0116) · [▶ Hoạt hình](../../medium/0116-populating-next-right-pointers-in-each-node/animation.html) | Trung bình | Level walk over next pointers already set, O(1) space |
| 117 | [Populating Next Right Pointers in Each Node II](#p0117) · [▶ Hoạt hình](../../medium/0117-populating-next-right-pointers-in-each-node-ii/animation.html) | Trung bình | Level walk over next pointers, building the next level behind a dummy head |
| 124 | [Binary Tree Maximum Path Sum](#p0124) · [▶ Hoạt hình](../../hard/0124-binary-tree-maximum-path-sum/animation.html) | Khó | Post-order DFS: best downward gain per node, answer bends at some node |
| 129 | [Sum Root to Leaf Numbers](#p0129) · [▶ Hoạt hình](../../medium/0129-sum-root-to-leaf-numbers/animation.html) | Trung bình | DFS carrying the number built so far (value * 10 + digit) |
| 144 | [Binary Tree Preorder Traversal](#p0144) · [▶ Hoạt hình](../../easy/0144-binary-tree-preorder-traversal/animation.html) | Dễ | Iterative DFS with an explicit stack (push right, then left) |
| 145 | [Binary Tree Postorder Traversal](#p0145) · [▶ Hoạt hình](../../easy/0145-binary-tree-postorder-traversal/animation.html) | Dễ | Iterative DFS with a stack and a last-visited pointer |
| 199 | [Binary Tree Right Side View](#p0199) · [▶ Hoạt hình](../../medium/0199-binary-tree-right-side-view/animation.html) | Trung bình | BFS by level, keeping the last node of each level |
| 222 | [Count Complete Tree Nodes](#p0222) · [▶ Hoạt hình](../../medium/0222-count-complete-tree-nodes/animation.html) | Trung bình | Compare subtree heights to skip a perfect half at each level |
| 226 | [Invert Binary Tree](#p0226) · [▶ Hoạt hình](../../easy/0226-invert-binary-tree/animation.html) | Dễ | Swap the children of every node during a traversal |
| 230 | [Kth Smallest Element in a BST](#p0230) · [▶ Hoạt hình](../../medium/0230-kth-smallest-element-in-a-bst/animation.html) | Trung bình | Iterative in-order traversal stopping at the k-th node |
| 235 | [Lowest Common Ancestor of a Binary Search Tree](#p0235) · [▶ Hoạt hình](../../medium/0235-lowest-common-ancestor-of-a-binary-search-tree/animation.html) | Trung bình | Walk down from the root until p and q fall on different sides |
| 236 | [Lowest Common Ancestor of a Binary Tree](#p0236) · [▶ Hoạt hình](../../medium/0236-lowest-common-ancestor-of-a-binary-tree/animation.html) | Trung bình | Parent map from an iterative DFS, then intersect the ancestor chains |
| 257 | [Binary Tree Paths](#p0257) · [▶ Hoạt hình](../../easy/0257-binary-tree-paths/animation.html) | Dễ | DFS carrying the path text, record it at each leaf |
| 337 | [House Robber III](#p0337) · [▶ Hoạt hình](../../medium/0337-house-robber-iii/animation.html) | Trung bình | Post-order tree DP returning (take, skip) per node |
| 404 | [Sum of Left Leaves](#p0404) · [▶ Hoạt hình](../../easy/0404-sum-of-left-leaves/animation.html) | Dễ | DFS carrying an is-left-child flag |
| 427 | [Construct Quad Tree](#p0427) · [▶ Hoạt hình](../../medium/0427-construct-quad-tree/animation.html) | Trung bình | Divide and conquer, merging four equal leaves bottom-up |
| 429 | [N-ary Tree Level Order Traversal](#p0429) · [▶ Hoạt hình](../../medium/0429-n-ary-tree-level-order-traversal/animation.html) | Trung bình | BFS one level at a time |
| 437 | [Path Sum III](#p0437) · [▶ Hoạt hình](../../medium/0437-path-sum-iii/animation.html) | Trung bình | DFS with a hash map of prefix sums on the current path |
| 449 | [Serialize and Deserialize BST](#p0449) · [▶ Hoạt hình](../../medium/0449-serialize-and-deserialize-bst/animation.html) | Trung bình | Preorder encoding rebuilt with value bounds |
| 450 | [Delete Node in a BST](#p0450) · [▶ Hoạt hình](../../medium/0450-delete-node-in-a-bst/animation.html) | Trung bình | Iterative BST search, replace with in-order successor |
| 501 | [Find Mode in Binary Search Tree](#p0501) · [▶ Hoạt hình](../../easy/0501-find-mode-in-binary-search-tree/animation.html) | Dễ | In-order traversal counting runs of equal values |
| 508 | [Most Frequent Subtree Sum](#p0508) · [▶ Hoạt hình](../../medium/0508-most-frequent-subtree-sum/animation.html) | Trung bình | Post-order subtree sums counted in a hash map |
| 513 | [Find Bottom Left Tree Value](#p0513) · [▶ Hoạt hình](../../medium/0513-find-bottom-left-tree-value/animation.html) | Trung bình | Right-to-left BFS, the last node dequeued |
| 515 | [Find Largest Value in Each Tree Row](#p0515) · [▶ Hoạt hình](../../medium/0515-find-largest-value-in-each-tree-row/animation.html) | Trung bình | Level-order BFS keeping each row's maximum |
| 530 | [Minimum Absolute Difference in BST](#p0530) · [▶ Hoạt hình](../../easy/0530-minimum-absolute-difference-in-bst/animation.html) | Dễ | In-order traversal comparing consecutive values |
| 538 | [Convert BST to Greater Tree](#p0538) · [▶ Hoạt hình](../../medium/0538-convert-bst-to-greater-tree/animation.html) | Trung bình | Reverse in-order traversal with a running sum |
| 543 | [Diameter of Binary Tree](#p0543) · [▶ Hoạt hình](../../easy/0543-diameter-of-binary-tree/animation.html) | Dễ | Post-order depths; best left + right depth at any node |
| 558 | [Logical OR of Two Binary Grids Represented as Quad-Trees](#p0558) · [▶ Hoạt hình](../../medium/0558-logical-or-of-two-binary-grids-represented-as-quad-trees/animation.html) | Trung bình | Recursion on both trees, leaf shortcuts, merge four equal leaves |
| 559 | [Maximum Depth of N-ary Tree](#p0559) · [▶ Hoạt hình](../../easy/0559-maximum-depth-of-n-ary-tree/animation.html) | Dễ | BFS counting levels |
| 563 | [Binary Tree Tilt](#p0563) · [▶ Hoạt hình](../../easy/0563-binary-tree-tilt/animation.html) | Dễ | Post-order DFS returning subtree sums |
| 572 | [Subtree of Another Tree](#p0572) · [▶ Hoạt hình](../../easy/0572-subtree-of-another-tree/animation.html) | Dễ | DFS over every node plus a same-tree check |
| 589 | [N-ary Tree Preorder Traversal](#p0589) · [▶ Hoạt hình](../../easy/0589-n-ary-tree-preorder-traversal/animation.html) | Dễ | Iterative DFS with an explicit stack |
| 590 | [N-ary Tree Postorder Traversal](#p0590) · [▶ Hoạt hình](../../easy/0590-n-ary-tree-postorder-traversal/animation.html) | Dễ | Iterative DFS: mirrored preorder, then reverse |
| 617 | [Merge Two Binary Trees](#p0617) · [▶ Hoạt hình](../../easy/0617-merge-two-binary-trees/animation.html) | Dễ | Simultaneous DFS over both trees, reusing a subtree when the other side is empty |
| 623 | [Add One Row to Tree](#p0623) · [▶ Hoạt hình](../../medium/0623-add-one-row-to-tree/animation.html) | Trung bình | Level-order walk to depth - 1, then splice new nodes between parents and children |
| 637 | [Average of Levels in Binary Tree](#p0637) · [▶ Hoạt hình](../../easy/0637-average-of-levels-in-binary-tree/animation.html) | Dễ | Level-order traversal (BFS by levels) |
| 652 | [Find Duplicate Subtrees](#p0652) · [▶ Hoạt hình](../../medium/0652-find-duplicate-subtrees/animation.html) | Trung bình | Post-order hashing: give each subtree shape an id from (left id, value, right id) |
| 653 | [Two Sum IV - Input is a BST](#p0653) · [▶ Hoạt hình](../../easy/0653-two-sum-iv-input-is-a-bst/animation.html) | Dễ | Tree traversal with a hash set of seen values |
| 654 | [Maximum Binary Tree](#p0654) · [▶ Hoạt hình](../../medium/0654-maximum-binary-tree/animation.html) | Trung bình | Monotonic decreasing stack building a Cartesian tree in one pass |
| 655 | [Print Binary Tree](#p0655) · [▶ Hoạt hình](../../medium/0655-print-binary-tree/animation.html) | Trung bình | Compute the height, then place each node at the middle of its column range |
| 662 | [Maximum Width of Binary Tree](#p0662) · [▶ Hoạt hình](../../medium/0662-maximum-width-of-binary-tree/animation.html) | Trung bình | BFS with heap positions re-based on every level |
| 669 | [Trim a Binary Search Tree](#p0669) · [▶ Hoạt hình](../../medium/0669-trim-a-binary-search-tree/animation.html) | Trung bình | Use the BST order to drop whole subtrees that fall outside the range |
| 671 | [Second Minimum Node In a Binary Tree](#p0671) · [▶ Hoạt hình](../../easy/0671-second-minimum-node-in-a-binary-tree/animation.html) | Dễ | DFS that stops at the first value above the root's minimum on each path |
| 687 | [Longest Univalue Path](#p0687) · [▶ Hoạt hình](../../medium/0687-longest-univalue-path/animation.html) | Trung bình | Post-order DFS returning one-sided arm length |
| 700 | [Search in a Binary Search Tree](#p0700) · [▶ Hoạt hình](../../easy/0700-search-in-a-binary-search-tree/animation.html) | Dễ | Walk down the BST, one side per step |
| 701 | [Insert into a Binary Search Tree](#p0701) · [▶ Hoạt hình](../../medium/0701-insert-into-a-binary-search-tree/animation.html) | Trung bình | Walk down the BST and attach a new leaf at the empty spot |
| 783 | [Minimum Distance Between BST Nodes](#p0783) · [▶ Hoạt hình](../../easy/0783-minimum-distance-between-bst-nodes/animation.html) | Dễ | In-order traversal, compare neighbours |
| 814 | [Binary Tree Pruning](#p0814) · [▶ Hoạt hình](../../medium/0814-binary-tree-pruning/animation.html) | Trung bình | Post-order DFS that drops 0-leaves bottom-up |
| 863 | [All Nodes Distance K in Binary Tree](#p0863) · [▶ Hoạt hình](../../medium/0863-all-nodes-distance-k-in-binary-tree/animation.html) | Trung bình | Parent map turns the tree into a graph, then BFS k steps from the target |
| 865 | [Smallest Subtree with all the Deepest Nodes](#p0865) · [▶ Hoạt hình](../../medium/0865-smallest-subtree-with-all-the-deepest-nodes/animation.html) | Trung bình | Post-order DFS returning (depth, answer subtree) for each node |
| 872 | [Leaf-Similar Trees](#p0872) · [▶ Hoạt hình](../../easy/0872-leaf-similar-trees/animation.html) | Dễ | DFS leaf sequence comparison |
| 889 | [Construct Binary Tree from Preorder and Postorder Traversal](#p0889) · [▶ Hoạt hình](../../medium/0889-construct-binary-tree-from-preorder-and-postorder-traversal/animation.html) | Trung bình | Divide and conquer: the left child's postorder index gives the subtree size |
| 894 | [All Possible Full Binary Trees](#p0894) · [▶ Hoạt hình](../../medium/0894-all-possible-full-binary-trees/animation.html) | Trung bình | Memoized recursion over odd left-subtree sizes |
| 897 | [Increasing Order Search Tree](#p0897) · [▶ Hoạt hình](../../easy/0897-increasing-order-search-tree/animation.html) | Dễ | In-order traversal relinking nodes onto a tail pointer |
| 919 | [Complete Binary Tree Inserter](#p0919) · [▶ Hoạt hình](../../medium/0919-complete-binary-tree-inserter/animation.html) | Trung bình | Level-order array of nodes; parent of index i is (i - 1) / 2 |
| 938 | [Range Sum of BST](#p0938) · [▶ Hoạt hình](../../easy/0938-range-sum-of-bst/animation.html) | Dễ | DFS that prunes subtrees outside the range |
| 951 | [Flip Equivalent Binary Trees](#p0951) · [▶ Hoạt hình](../../medium/0951-flip-equivalent-binary-trees/animation.html) | Trung bình | Recursive pairing of subtrees (iterative stack) |
| 958 | [Check Completeness of a Binary Tree](#p0958) · [▶ Hoạt hình](../../medium/0958-check-completeness-of-a-binary-tree/animation.html) | Trung bình | BFS that stops trusting nodes after the first gap |
| 965 | [Univalued Binary Tree](#p0965) · [▶ Hoạt hình](../../easy/0965-univalued-binary-tree/animation.html) | Dễ | Iterative DFS comparing with the root value |
| 968 | [Binary Tree Cameras](#p0968) · [▶ Hoạt hình](../../hard/0968-binary-tree-cameras/animation.html) | Khó | Greedy post-order with three node states |
| 971 | [Flip Binary Tree To Match Preorder Traversal](#p0971) · [▶ Hoạt hình](../../medium/0971-flip-binary-tree-to-match-preorder-traversal/animation.html) | Trung bình | Preorder DFS that flips exactly when the right child is next in voyage |
| 979 | [Distribute Coins in Binary Tree](#p0979) · [▶ Hoạt hình](../../medium/0979-distribute-coins-in-binary-tree/animation.html) | Trung bình | Post-order DFS returning each subtree's coin surplus |
| 987 | [Vertical Order Traversal of a Binary Tree](#p0987) · [▶ Hoạt hình](../../hard/0987-vertical-order-traversal-of-a-binary-tree/animation.html) | Khó | DFS with coordinates, then sort by (column, row, value) |
| 988 | [Smallest String Starting From Leaf](#p0988) · [▶ Hoạt hình](../../medium/0988-smallest-string-starting-from-leaf/animation.html) | Trung bình | DFS carrying the leaf-to-root string, compare full strings at leaves |
| 993 | [Cousins in Binary Tree](#p0993) · [▶ Hoạt hình](../../easy/0993-cousins-in-binary-tree/animation.html) | Dễ | Level-order BFS tracking each node's parent |
| 998 | [Maximum Binary Tree II](#p0998) · [▶ Hoạt hình](../../medium/0998-maximum-binary-tree-ii/animation.html) | Trung bình | Walk the right spine and splice in the new node |
| 1008 | [Construct Binary Search Tree from Preorder Traversal](#p1008) · [▶ Hoạt hình](../../medium/1008-construct-binary-search-tree-from-preorder-traversal/animation.html) | Trung bình | Monotonic stack of nodes awaiting a right child |
| 1022 | [Sum of Root To Leaf Binary Numbers](#p1022) · [▶ Hoạt hình](../../easy/1022-sum-of-root-to-leaf-binary-numbers/animation.html) | Dễ | DFS carrying the path's value (shift left, add bit) |
| 1026 | [Maximum Difference Between Node and Ancestor](#p1026) · [▶ Hoạt hình](../../medium/1026-maximum-difference-between-node-and-ancestor/animation.html) | Trung bình | DFS carrying the path's min and max |
| 1028 | [Recover a Tree From Preorder Traversal](#p1028) · [▶ Hoạt hình](../../hard/1028-recover-a-tree-from-preorder-traversal/animation.html) | Khó | Stack of the current path indexed by depth |
| 1038 | [Binary Search Tree to Greater Sum Tree](#p1038) · [▶ Hoạt hình](../../medium/1038-binary-search-tree-to-greater-sum-tree/animation.html) | Trung bình | Reverse in-order traversal with a running sum |
| 1080 | [Insufficient Nodes in Root to Leaf Paths](#p1080) · [▶ Hoạt hình](../../medium/1080-insufficient-nodes-in-root-to-leaf-paths/animation.html) | Trung bình | Post-order DFS that prunes children with no sufficient path |
| 1110 | [Delete Nodes And Return Forest](#p1110) · [▶ Hoạt hình](../../medium/1110-delete-nodes-and-return-forest/animation.html) | Trung bình | DFS that detaches deleted nodes and collects new roots |
| 1123 | [Lowest Common Ancestor of Deepest Leaves](#p1123) · [▶ Hoạt hình](../../medium/1123-lowest-common-ancestor-of-deepest-leaves/animation.html) | Trung bình | Post-order DFS returning (subtree height, LCA of its deepest leaves) |
| 1145 | [Binary Tree Coloring Game](#p1145) · [▶ Hoạt hình](../../medium/1145-binary-tree-coloring-game/animation.html) | Trung bình | Count the three regions around x and check if one holds a majority |
| 1161 | [Maximum Level Sum of a Binary Tree](#p1161) · [▶ Hoạt hình](../../medium/1161-maximum-level-sum-of-a-binary-tree/animation.html) | Trung bình | Level-order BFS |
| 1261 | [Find Elements in a Contaminated Binary Tree](#p1261) · [▶ Hoạt hình](../../medium/1261-find-elements-in-a-contaminated-binary-tree/animation.html) | Trung bình | DFS recovery of heap-style values into a hash set |
| 1302 | [Deepest Leaves Sum](#p1302) · [▶ Hoạt hình](../../medium/1302-deepest-leaves-sum/animation.html) | Trung bình | BFS level by level, keep the last level's sum |
| 1305 | [All Elements in Two Binary Search Trees](#p1305) · [▶ Hoạt hình](../../medium/1305-all-elements-in-two-binary-search-trees/animation.html) | Trung bình | In-order traversal of each BST, then merge two sorted lists |
| 1315 | [Sum of Nodes with Even-Valued Grandparent](#p1315) · [▶ Hoạt hình](../../medium/1315-sum-of-nodes-with-even-valued-grandparent/animation.html) | Trung bình | DFS carrying parent and grandparent parity |
| 1325 | [Delete Leaves With a Given Value](#p1325) · [▶ Hoạt hình](../../medium/1325-delete-leaves-with-a-given-value/animation.html) | Trung bình | Post-order pruning |
| 1339 | [Maximum Product of Splitted Binary Tree](#p1339) · [▶ Hoạt hình](../../medium/1339-maximum-product-of-splitted-binary-tree/animation.html) | Trung bình | Subtree sums in post-order, best split near half the total |
| 1367 | [Linked List in Binary Tree](#p1367) · [▶ Hoạt hình](../../medium/1367-linked-list-in-binary-tree/animation.html) | Trung bình | KMP automaton carried down a tree DFS |
| 1372 | [Longest ZigZag Path in a Binary Tree](#p1372) · [▶ Hoạt hình](../../medium/1372-longest-zigzag-path-in-a-binary-tree/animation.html) | Trung bình | Top-down DFS carrying the zigzag length for each last direction |
| 1373 | [Maximum Sum BST in Binary Tree](#p1373) · [▶ Hoạt hình](../../hard/1373-maximum-sum-bst-in-binary-tree/animation.html) | Khó | Post-order DP returning (is BST, min, max, sum) per subtree |
| 1379 | [Find a Corresponding Node of a Binary Tree in a Clone of That Tree](#p1379) · [▶ Hoạt hình](../../easy/1379-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/animation.html) | Dễ | Lockstep DFS over both trees, matching target by identity |
| 1382 | [Balance a Binary Search Tree](#p1382) · [▶ Hoạt hình](../../medium/1382-balance-a-binary-search-tree/animation.html) | Trung bình | In-order to a sorted list, then rebuild from the middle out |
| 1448 | [Count Good Nodes in Binary Tree](#p1448) · [▶ Hoạt hình](../../medium/1448-count-good-nodes-in-binary-tree/animation.html) | Trung bình | DFS passing down the path maximum |
| 1457 | [Pseudo-Palindromic Paths in a Binary Tree](#p1457) · [▶ Hoạt hình](../../medium/1457-pseudo-palindromic-paths-in-a-binary-tree/animation.html) | Trung bình | DFS carrying a parity bitmask |
| 1530 | [Number of Good Leaf Nodes Pairs](#p1530) · [▶ Hoạt hình](../../medium/1530-number-of-good-leaf-nodes-pairs/animation.html) | Trung bình | Post-order DFS returning leaf counts per depth |
| 1609 | [Even Odd Tree](#p1609) · [▶ Hoạt hình](../../medium/1609-even-odd-tree/animation.html) | Trung bình | Level-order BFS checking parity and strict order per level |
| 1766 | [Tree of Coprimes](#p1766) · [▶ Hoạt hình](../../hard/1766-tree-of-coprimes/animation.html) | Khó | DFS with a per-value stack of (node, depth) over values 1..50 |
| 1932 | [Merge BSTs to Create Single BST](#p1932) · [▶ Hoạt hình](../../hard/1932-merge-bsts-to-create-single-bst/animation.html) | Khó | Pick the root that is no leaf, graft trees at matching leaves while checking BST bounds |
| 2003 | [Smallest Missing Genetic Value in Each Subtree](#p2003) · [▶ Hoạt hình](../../hard/2003-smallest-missing-genetic-value-in-each-subtree/animation.html) | Khó | Walk up from the node holding 1, DFS new subtrees into a seen set |
| 2096 | [Step-By-Step Directions From a Binary Tree Node to Another](#p2096) · [▶ Hoạt hình](../../medium/2096-step-by-step-directions-from-a-binary-tree-node-to-another/animation.html) | Trung bình | Root-to-node paths, strip the common prefix (LCA) |
| 2196 | [Create Binary Tree From Descriptions](#p2196) · [▶ Hoạt hình](../../medium/2196-create-binary-tree-from-descriptions/animation.html) | Trung bình | Hash map of nodes; root is the parent that is never a child |
| 2236 | [Root Equals Sum of Children](#p2236) · [▶ Hoạt hình](../../easy/2236-root-equals-sum-of-children/animation.html) | Dễ | Direct comparison of the root with its two children |
| 2246 | [Longest Path With Different Adjacent Characters](#p2246) · [▶ Hoạt hình](../../hard/2246-longest-path-with-different-adjacent-characters/animation.html) | Khó | Bottom-up tree DP keeping the two longest valid child chains |
| 2265 | [Count Nodes Equal to Average of Subtree](#p2265) · [▶ Hoạt hình](../../medium/2265-count-nodes-equal-to-average-of-subtree/animation.html) | Trung bình | Post-order DFS returning (sum, size) |
| 2331 | [Evaluate Boolean Binary Tree](#p2331) · [▶ Hoạt hình](../../easy/2331-evaluate-boolean-binary-tree/animation.html) | Dễ | Post-order DFS |
| 2385 | [Amount of Time for Binary Tree to Be Infected](#p2385) · [▶ Hoạt hình](../../medium/2385-amount-of-time-for-binary-tree-to-be-infected/animation.html) | Trung bình | Parent map, then BFS from the start node |
| 2415 | [Reverse Odd Levels of Binary Tree](#p2415) · [▶ Hoạt hình](../../medium/2415-reverse-odd-levels-of-binary-tree/animation.html) | Trung bình | DFS over mirror-image node pairs, swapping values on odd levels |
| 2458 | [Height of Binary Tree After Subtree Removal Queries](#p2458) · [▶ Hoạt hình](../../hard/2458-height-of-binary-tree-after-subtree-removal-queries/animation.html) | Khó | Per-depth top two heights after one DFS/BFS pass |
| 2471 | [Minimum Number of Operations to Sort a Binary Tree by Level](#p2471) · [▶ Hoạt hình](../../medium/2471-minimum-number-of-operations-to-sort-a-binary-tree-by-level/animation.html) | Trung bình | Level-order BFS, then count permutation cycles per level |
| 2476 | [Closest Nodes Queries in a Binary Search Tree](#p2476) · [▶ Hoạt hình](../../medium/2476-closest-nodes-queries-in-a-binary-search-tree/animation.html) | Trung bình | In-order traversal to a sorted array, then binary search per query |
| 2509 | [Cycle Length Queries in a Tree](#p2509) · [▶ Hoạt hình](../../hard/2509-cycle-length-queries-in-a-tree/animation.html) | Khó | LCA in a heap-numbered tree by halving labels |
| 2538 | [Difference Between Maximum and Minimum Price Sum](#p2538) · [▶ Hoạt hình](../../hard/2538-difference-between-maximum-and-minimum-price-sum/animation.html) | Khó | Tree DP on paths with one end left out |
| 2581 | [Count Number of Possible Root Nodes](#p2581) · [▶ Hoạt hình](../../hard/2581-count-number-of-possible-root-nodes/animation.html) | Khó | Rerooting: count for one root, adjust across each edge |
| 2583 | [Kth Largest Sum in a Binary Tree](#p2583) · [▶ Hoạt hình](../../medium/2583-kth-largest-sum-in-a-binary-tree/animation.html) | Trung bình | Level-order BFS, then sort the level sums |
| 2641 | [Cousins in Binary Tree II](#p2641) · [▶ Hoạt hình](../../medium/2641-cousins-in-binary-tree-ii/animation.html) | Trung bình | Level-order BFS: next-level sum minus sibling sum |
| 2673 | [Make Costs of Paths Equal in a Binary Tree](#p2673) · [▶ Hoạt hình](../../medium/2673-make-costs-of-paths-equal-in-a-binary-tree/animation.html) | Trung bình | Bottom-up greedy: level each sibling pair |
| 3425 | [Longest Special Path](#p3425) · [▶ Hoạt hình](../../hard/3425-longest-special-path/animation.html) | Khó | DFS with a sliding window over the root path |
| 3486 | [Longest Special Path II](#p3486) · [▶ Hoạt hình](../../hard/3486-longest-special-path-ii/animation.html) | Khó | DFS with a two-largest-repeat sliding window |
| 3544 | [Subtree Inversion Sum](#p3544) · [▶ Hoạt hình](../../hard/3544-subtree-inversion-sum/animation.html) | Khó | Tree DP on sign and distance to last inversion |
| 3553 | [Minimum Weighted Subgraph With the Required Paths II](#p3553) · [▶ Hoạt hình](../../hard/3553-minimum-weighted-subgraph-with-the-required-paths-ii/animation.html) | Khó | LCA distances, half the sum of the three pairwise paths |
| 3558 | [Number of Ways to Assign Edge Weights I](#p3558) · [▶ Hoạt hình](../../medium/3558-number-of-ways-to-assign-edge-weights-i/animation.html) | Trung bình | BFS depth, answer 2^(depth-1) |
| 3562 | [Maximum Profit from Trading Stocks with Discounts](#p3562) · [▶ Hoạt hình](../../hard/3562-maximum-profit-from-trading-stocks-with-discounts/animation.html) | Khó | Tree knapsack DP with parent-bought state |
| 3575 | [Maximum Good Subtree Score](#p3575) · [▶ Hoạt hình](../../hard/3575-maximum-good-subtree-score/animation.html) | Khó | Tree DP over digit bitmasks with submask merging |
| 3585 | [Find Weighted Median Node in Tree](#p3585) · [▶ Hoạt hình](../../hard/3585-find-weighted-median-node-in-tree/animation.html) | Khó | Binary lifting with LCA and weighted depths |
| 3590 | [Kth Smallest Path XOR Sum](#p3590) · [▶ Hoạt hình](../../hard/3590-kth-smallest-path-xor-sum/animation.html) | Khó | Small-to-large (sack) with a Fenwick tree for k-th order |
| 3593 | [Minimum Increments to Equalize Leaf Paths](#p3593) · [▶ Hoạt hình](../../medium/3593-minimum-increments-to-equalize-leaf-paths/animation.html) | Trung bình | Post-order tree DP on the heaviest root-to-leaf sum |
| 3715 | [Sum of Perfect Square Ancestors](#p3715) · [▶ Hoạt hình](../../hard/3715-sum-of-perfect-square-ancestors/animation.html) | Khó | Square-free kernel counting during DFS |
| 3772 | [Maximum Subgraph Score in a Tree](#p3772) · [▶ Hoạt hình](../../hard/3772-maximum-subgraph-score-in-a-tree/animation.html) | Khó | Tree DP with rerooting |
| 3786 | [Total Sum of Interaction Cost in Tree Groups](#p3786) · [▶ Hoạt hình](../../hard/3786-total-sum-of-interaction-cost-in-tree-groups/animation.html) | Khó | Edge contribution with per-group subtree counts |
| 3812 | [Minimum Edge Toggles on a Tree](#p3812) · [▶ Hoạt hình](../../hard/3812-minimum-edge-toggles-on-a-tree/animation.html) | Khó | Leaves-up parity: a node with odd need takes its parent edge |
| 3820 | [Pythagorean Distance Nodes in a Tree](#p3820) · [▶ Hoạt hình](../../medium/3820-pythagorean-distance-nodes-in-a-tree/animation.html) | Trung bình | Three BFS runs, then check each node |
| 3841 | [Palindromic Path Queries in a Tree](#p3841) · [▶ Hoạt hình](../../hard/3841-palindromic-path-queries-in-a-tree/animation.html) | Khó | Euler tour + XOR Fenwick tree + binary-lifting LCA |
| 3939 | [Count Non Adjacent Subsets in a Rooted Tree](#p3939) · [▶ Hoạt hình](../../hard/3939-count-non-adjacent-subsets-in-a-rooted-tree/animation.html) | Khó | Tree DP (take / skip) over sums modulo k |
| 3965 | [Finish Time of Tasks I](#p3965) · [▶ Hoạt hình](../../medium/3965-finish-time-of-tasks-i/animation.html) | Trung bình | Post-order tree DP |
| 3997 | [Count Dominant Nodes in a Binary Tree](#p3997) · [▶ Hoạt hình](../../medium/3997-count-dominant-nodes-in-a-binary-tree/animation.html) | Trung bình | Post-order DFS returning subtree maximum |
| 4015 | [Weighted Sum of a Tree](#p4015) · [▶ Hoạt hình](../../medium/4015-weighted-sum-of-a-tree/animation.html) | Trung bình | BFS depths from a parent array, then one weighted sum |
| 4085 | [Find Root of a Colored Tree](#p4085) · [▶ Hoạt hình](../../medium/4085-find-root-of-a-colored-tree/animation.html) | Trung bình | Orient every edge by the colour step |
| 4100 | [Minimum Cost Path With Even XOR Parity](#p4100) · [▶ Hoạt hình](../../hard/4100-minimum-cost-path-with-even-xor-parity/animation.html) | Khó | Tree DP on popcount parity of downward paths |
| 4108 | [Minimum Cost to Make Red Nodes Connected](#p4108) · [▶ Hoạt hình](../../medium/4108-minimum-cost-to-make-red-nodes-connected/animation.html) | Trung bình | Tree DP over the topmost red node |
| 4112 | [Maximize Score After Zeroing Subtrees](#p4112) · [▶ Hoạt hình](../../medium/4112-maximize-score-after-zeroing-subtrees/animation.html) | Trung bình | Tree DP: drop the weakest child |

---

## <a id="p0094"></a>94. Binary Tree Inorder Traversal

**Độ khó:** Dễ · **Tag:** Stack, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-inorder-traversal/) · [Lời giải 4 ngôn ngữ](../../easy/0094-binary-tree-inorder-traversal/) · **[▶ Xem hoạt hình](../../easy/0094-binary-tree-inorder-traversal/animation.html)**

### Bài toán hỏi gì

Trả về các giá trị của một cây nhị phân theo **trung thứ tự** (in-order): với mỗi nút, liệt kê toàn bộ cây con trái, rồi chính nút đó, rồi toàn bộ cây con phải. Câu hỏi mở rộng yêu cầu làm **không dùng đệ quy**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `inorderTraversal(root: TreeNode) → int[]`

```text
root = [1, null, 2, 3]
→ [1, 3, 2]

root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]
→ [4, 2, 6, 5, 7, 1, 3, 9, 8]

root = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Gốc 1 không có cây con trái nên đứng đầu kết quả. Cây con phải có gốc 2 với con trái là 3, nên 3 được liệt kê trước 2, cho ra `[1, 3, 2]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 100]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Đệ quy:** ba dòng: duyệt trái, ghi nút, duyệt phải. Đúng ngay, nhưng với cây suy biến thành chuỗi 10⁴ nút có thể tràn ngăn xếp lời gọi ở một số ngôn ngữ, và đề muốn ta hiểu điều gì đang xảy ra bên dưới.
- **Câu hỏi then chốt:** khi đệ quy chạy, ngăn xếp lời gọi đang giữ gì? Nó giữ **các nút đang chờ**: những nút đã đi vào cây con trái của chúng nhưng chưa được ghi. Ta tự quản lý ngăn xếp đó.
- **Quan sát:** từ một nút bất kỳ, giá trị đầu tiên được ghi nằm ở **cuối chuỗi con trái** của nó. Vậy đẩy cả chuỗi trái vào ngăn xếp. Khi lấy một nút ra, cây con trái của nó đã xong: ghi nó, rồi chuyển sang con phải, nơi bắt đầu một chuỗi trái mới.
- Mỗi nút được đẩy và lấy ra đúng một lần, nên O(n).

### Kiến thức cần có trước

- Cấu trúc nút cây nhị phân, đệ quy trên cây.
- Ngăn xếp (LIFO): đẩy, lấy ra.
- Định nghĩa ba thứ tự duyệt (xem phần mở đầu chương).

### Ý tưởng và sơ đồ

Cây mẫu:

```mermaid
flowchart TD
    N4["4"] --> N2["2"]
    N4 --> N6["6"]
    N2 --> N1["1"]
    N2 --> N3["3"]
    N6 --> N5["5"]
    N6 --> N7["7"]
```

Diễn biến ngăn xếp (đáy bên trái):

```mermaid
flowchart TD
    S1["Đẩy chuỗi trái: [4, 2, 1]"] --> S2["Lấy 1, ghi 1; con phải rỗng"]
    S2 --> S3["Lấy 2, ghi 2; sang con phải 3<br/>đẩy chuỗi trái: [4, 3]"]
    S3 --> S4["Lấy 3, ghi 3"]
    S4 --> S5["Lấy 4, ghi 4; sang 6<br/>đẩy chuỗi trái: [6, 5]"]
    S5 --> S6["Lấy 5, ghi 5; lấy 6, ghi 6<br/>sang 7, đẩy [7]"]
    S6 --> S7(["Lấy 7, ghi 7<br/>Kết quả: 1 2 3 4 5 6 7"])
```

Kết quả tăng dần vì cây mẫu là BST: đây là tính chất in-order của BST dùng lại ở [98. Validate Binary Search Tree](#p0098) và [99. Recover Binary Search Tree](#p0099).

### Các bước giải

1. `node = root`, ngăn xếp rỗng.
2. Trong khi `node` khác rỗng hoặc ngăn xếp còn phần tử:
   - Trong khi `node` khác rỗng: đẩy `node`, đi sang `node.left`.
   - Lấy một nút ra, ghi giá trị của nó.
   - Đặt `node` thành con phải của nút đó.
3. Trả về danh sách đã ghi.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy và lấy ra một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, `h` là chiều cao cây (O(n) với chuỗi, O(log n) khi cân bằng).

### Sau bài này bạn nên biết

- Mọi đệ quy đều có thể chuyển thành vòng lặp với ngăn xếp tường minh; hãy hỏi "ngăn xếp lời gọi đang lưu gì?".
- Mẫu **"đẩy cả chuỗi trái"** là xương sống của duyệt in-order lặp và của bộ duyệt BST (iterator).
- In-order của BST là dãy tăng dần: một công cụ cực mạnh cho các bài BST.
- Muốn O(1) bộ nhớ: **duyệt Morris**, tạm nối nút tiền nhiệm in-order về nút hiện tại (xem [99. Recover Binary Search Tree](#p0099)).

### Bài nâng cao gợi ý

- [144. Binary Tree Preorder Traversal](#p0144): duyệt tiền thứ tự bằng ngăn xếp, dễ hơn in-order.
- [145. Binary Tree Postorder Traversal](#p0145): duyệt hậu thứ tự lặp, khó hơn vì phải biết đã xong cây con phải chưa.
- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173): biến vòng lặp của bài này thành bộ duyệt `next()` từng bước.
- [230. Kth Smallest Element in a BST](#p0230): dừng in-order ở phần tử thứ k.

### Bài liên quan (cùng tag)

- [114. Flatten Binary Tree to Linked List](#p0114) (Binary Tree, Depth-First Search, Stack, Tree)
- [144. Binary Tree Preorder Traversal](#p0144) (Binary Tree, Depth-First Search, Stack, Tree)
- [145. Binary Tree Postorder Traversal](#p0145) (Binary Tree, Depth-First Search, Stack, Tree)
- [897. Increasing Order Search Tree](#p0897) (Binary Tree, Depth-First Search, Stack, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0095"></a>95. Unique Binary Search Trees II

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Backtracking, Tree, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/unique-binary-search-trees-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0095-unique-binary-search-trees-ii/) · **[▶ Xem hoạt hình](../../medium/0095-unique-binary-search-trees-ii/animation.html)**

### Bài toán hỏi gì

Dựng **tất cả** các cây nhị phân tìm kiếm có hình dạng khác nhau chứa đúng các giá trị `1..n`, mỗi giá trị một lần, và trả về danh sách gốc của chúng theo thứ tự bất kỳ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `generateTrees(n: int) → TreeNode[]`

```text
n = 3
→ [[1, null, 2, null, 3], [1, null, 3, 2], [2, 1, 3], [3, 1, null, null, 2], [3, 2, null, 1]]

n = 1
→ [[1]]

n = 2
→ [[1, null, 2], [2, 1]]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Gốc 1 thì 2 và 3 nằm hết bên phải, xếp được 2 kiểu. Gốc 2 thì 1 ở bên trái và 3 ở bên phải, chỉ có 1 kiểu. Gốc 3 thì 1 và 2 nằm hết bên trái, lại có 2 kiểu. Tổng cộng 5 cây.

### Giới hạn

- `1 ≤ n ≤ 8`

### Cách nghĩ

- **Liên hệ với [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096):** bài 96 chỉ đếm, bài này phải dựng ra từng cây. Ý tưởng cốt lõi giống nhau: **chọn gốc**.
- **Câu hỏi then chốt:** khi gốc của một BST chứa `lo..hi` là `r`, phần còn lại có tự do không? Không: cây con trái **bắt buộc** chứa đúng `lo..r-1`, cây con phải chứa đúng `r+1..hi`. Hai phần độc lập, mỗi phần lại là cùng bài toán trên đoạn ngắn hơn.
- Vậy `trees(lo, hi)` = với mỗi gốc `r`, với mỗi cây trái `L` trong `trees(lo, r-1)` và mỗi cây phải `R` trong `trees(r+1, hi)`, tạo nút `r` với hai con `L`, `R`. Đây là **tích Descartes** của hai danh sách.
- **Biên:** khi `lo > hi`, trả về danh sách chứa **một cây rỗng** (`[null]`), không phải danh sách rỗng. "Có đúng một cách để dựng không gì cả"; nếu trả về `[]`, tích Descartes sẽ ra rỗng và mất hết các cây có một phía trống.
- **Không trùng, không sót:** gốc khác nhau cho cây khác nhau; cùng gốc nhưng khác cây con cũng khác nhau. Mọi BST đều có một gốc, nên đều được sinh ra đúng một lần.
- **Ghi nhớ:** cùng một đoạn `(lo, hi)` được hỏi nhiều lần, nên lưu kết quả. Các cây con được **dùng chung** giữa nhiều cây kết quả; chấp nhận được vì không ai sửa chúng sau khi dựng (nếu bên gọi muốn sửa thì phải sao chép).

### Kiến thức cần có trước

- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096): đếm số BST bằng cách chọn gốc (số Catalan).
- Đệ quy và ghi nhớ (memoization) theo tham số.
- Quay lui / sinh tổ hợp: duyệt mọi cặp từ hai danh sách.

### Ý tưởng và sơ đồ

Cây đệ quy cho `n = 3` (mỗi nút ghi đoạn và số cây trả về):

```mermaid
flowchart TD
    A["trees(1,3): 5 cây"] --> R1["gốc 1"]
    A --> R2["gốc 2"]
    A --> R3["gốc 3"]
    R1 --> L1["trái trees(1,0) = [rỗng]"]
    R1 --> G1["phải trees(2,3): 2 cây"]
    R2 --> L2["trái trees(1,1): 1 cây"]
    R2 --> G2["phải trees(3,3): 1 cây"]
    R3 --> L3["trái trees(1,2): 2 cây"]
    R3 --> G3["phải trees(4,3) = [rỗng]"]
```

Gốc 1 cho 1·2 = 2 cây, gốc 2 cho 1·1 = 1 cây, gốc 3 cho 2·1 = 2 cây: tổng 5, khớp `count[3]` của [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096).

Dùng chung cây con nhờ ghi nhớ:

```mermaid
flowchart LR
    M["Bộ nhớ đệm (lo, hi)"] --> X["trees(2,3)"]
    X -- "dùng bởi gốc 1<br/>của trees(1,3)" --> U1["cây kết quả A, B"]
    X -- "dùng bởi gốc 4<br/>của trees(2,4) khi n lớn hơn" --> U2["cây kết quả khác"]
```

### Các bước giải

1. Nếu `n == 0`, trả về danh sách rỗng.
2. Hàm `build(lo, hi)` có ghi nhớ:
   - Nếu `lo > hi`, trả về `[null]`.
   - Với mỗi gốc `r` trong `lo..hi`, mỗi `L` trong `build(lo, r-1)`, mỗi `R` trong `build(r+1, hi)`: thêm nút mới `r` với con `L`, `R`.
3. Trả về `build(1, n)`.

### Độ phức tạp

- **Thời gian:** tỉ lệ với kích thước đầu ra: số cây là số Catalan `C(n)` (xấp xỉ `4ⁿ / n^1,5`), cộng các danh sách con đã lưu.
- **Bộ nhớ:** cùng bậc với đầu ra; nhờ dùng chung nút, ít hơn nhiều so với `n · C(n)`.

### Sau bài này bạn nên biết

- Mẫu **"chọn gốc, ghép mọi tổ hợp hai phía"** cho bài sinh cấu trúc đệ quy.
- Trường hợp biên `[null]` (một phần tử rỗng) khác hẳn `[]` (không có phần tử nào): đây là "phần tử đơn vị" của phép tích Descartes.
- Khi đầu ra có kích thước mũ, không thể nhanh hơn kích thước đầu ra; tối ưu là tránh làm lại phần đã làm.
- Dùng chung cấu trúc con tiết kiệm bộ nhớ, nhưng phải chắc không ai sửa chúng.

### Bài nâng cao gợi ý

- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096): chỉ đếm, giải bằng DP O(n²).
- [894. All Possible Full Binary Trees](#p0894): cùng khung, chọn kích thước cây trái/phải thay vì giá trị gốc.
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241): chọn phép toán làm "gốc", ghép mọi kết quả hai phía.
- [22. Generate Parentheses](09-quay-lui.md#p0022): sinh mọi dãy ngoặc hợp lệ, một họ cấu trúc khác cũng đếm bằng số Catalan.

### Bài liên quan (cùng tag)

- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Dynamic Programming, Tree)
- [1373. Maximum Sum BST in Binary Tree](#p1373) (Binary Search Tree, Binary Tree, Dynamic Programming, Tree)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Binary Search Tree, Binary Tree, Dynamic Programming, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Binary Search Tree, Binary Tree, Tree)

---

## <a id="p0098"></a>98. Validate Binary Search Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/validate-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0098-validate-binary-search-tree/) · **[▶ Xem hoạt hình](../../medium/0098-validate-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Kiểm tra một cây nhị phân có phải cây nhị phân tìm kiếm hợp lệ không: tại mọi nút, mọi giá trị trong cây con trái **nhỏ hơn hẳn** giá trị nút, mọi giá trị trong cây con phải **lớn hơn hẳn**. Không cho phép giá trị bằng nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isValidBST(root: TreeNode) → bool`

```text
root = [2, 1, 3]
→ true

root = [5, 1, 4, null, null, 3, 6]
→ false

root = [1]
→ true
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ đầu, `1 < 2 < 3` nên cây hợp lệ. Ở ví dụ thứ hai, gốc là 5 nhưng con phải lại là 4, nhỏ hơn gốc; số 3 trong cây con phải cũng nhỏ hơn 5, nên kết quả là `false`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `-2³¹ ≤ Node.val ≤ 2³¹ - 1`

### Cách nghĩ

- **Ý tưởng sai phổ biến:** chỉ so mỗi nút với **con trực tiếp** của nó (`left.val < node.val < right.val`). Phản ví dụ: cây `[5, 4, 6, null, null, 3, 7]`. Mọi cặp cha-con đều ổn, nhưng `3` nằm trong cây con **phải** của `5` mà lại nhỏ hơn `5`.
- **Câu hỏi then chốt:** ràng buộc của một nút đến từ đâu? Không chỉ từ cha, mà từ **mọi tổ tiên**. Gộp lại, mỗi nút phải nằm trong một **khoảng mở `(lo, hi)`**:
  - gốc: `(-∞, +∞)`;
  - đi sang trái từ nút giá trị `v`: khoảng thu hẹp thành `(lo, v)`;
  - đi sang phải: thành `(v, hi)`.
- Cây hợp lệ khi và chỉ khi mọi nút nằm hẳn bên trong khoảng của mình. Đây là mẫu **truyền ràng buộc từ trên xuống**.
- **Cách tương đương:** dãy in-order của một BST tăng ngặt ([94. Binary Tree Inorder Traversal](#p0094)). Duyệt in-order và kiểm tra mỗi giá trị lớn hơn giá trị trước.
- **Cạm bẫy tràn số:** giá trị nút có thể bằng đúng giới hạn của số nguyên 32 bit. Nếu dùng `int.MinValue` / `int.MaxValue` làm "vô cực", nút có giá trị đó bị loại oan. Dùng vô cực thật (Python, JavaScript) hoặc kiểu `long` (C#).

### Kiến thức cần có trước

- Định nghĩa BST (phần mở đầu chương).
- Duyệt cây bằng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094)).
- Khoảng mở và so sánh ngặt.

### Ý tưởng và sơ đồ

Khoảng hợp lệ của từng nút trong phản ví dụ `[5, 4, 6, null, null, 3, 7]`:

```mermaid
flowchart TD
    N5["5<br/>(-∞, +∞) ✓"] --> N4["4<br/>(-∞, 5) ✓"]
    N5 --> N6["6<br/>(5, +∞) ✓"]
    N6 --> N3["3<br/>(5, 6) ✗"]
    N6 --> N7["7<br/>(6, +∞) ✓"]
```

Nút `3` phải lớn hơn `5` (do nằm bên phải `5`) và nhỏ hơn `6`, nên vi phạm. Kiểm tra cha-con đơn thuần sẽ bỏ sót, vì `3 < 6` là đúng.

Xử lý mỗi phần tử trên ngăn xếp:

```mermaid
flowchart TD
    P["Lấy (node, lo, hi)"] --> Q0{"node rỗng?"}
    Q0 -- "Có" --> SK["Bỏ qua"]
    Q0 -- "Không" --> Q1{"lo < node.val < hi?"}
    Q1 -- "Không" --> F(["Sai"])
    Q1 -- "Có" --> PU["Đẩy (left, lo, node.val)<br/>và (right, node.val, hi)"]
```

### Các bước giải

1. Đẩy `(root, -∞, +∞)`.
2. Lấy `(node, lo, hi)`; bỏ qua nếu nút rỗng.
3. Nếu `node.val ≤ lo` hoặc `node.val ≥ hi`, trả về sai.
4. Đẩy `(node.left, lo, node.val)` và `(node.right, node.val, hi)`.
5. Ngăn xếp rỗng thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút kiểm tra một lần.
- **Bộ nhớ:** O(n) trong trường hợp xấu nhất cho ngăn xếp.

### Sau bài này bạn nên biết

- Một tính chất "toàn cục" (mọi nút trong cây con) thường kiểm tra được cục bộ nếu ta **mang theo ràng buộc** từ tổ tiên.
- Luôn tìm phản ví dụ cho cách kiểm tra "chỉ nhìn hàng xóm" trước khi tin nó.
- Chọn giá trị canh (sentinel) nằm **ngoài** miền dữ liệu, nếu không sẽ có lỗi biên khó thấy.
- Hai góc nhìn về BST: "khoảng giá trị" (từ trên xuống) và "in-order tăng dần" (tuần tự); bài khác nhau hợp với góc nhìn khác nhau.

### Bài nâng cao gợi ý

- [99. Recover Binary Search Tree](#p0099): BST bị đổi chỗ hai giá trị; dùng góc nhìn in-order để tìm và sửa.
- [230. Kth Smallest Element in a BST](#p0230): dùng in-order tăng dần để lấy phần tử thứ k.
- [530. Minimum Absolute Difference in BST](#p0530): hiệu nhỏ nhất chỉ xuất hiện giữa hai giá trị liền nhau trong in-order.
- [450. Delete Node in a BST](#p0450): sửa cây mà vẫn giữ tính chất BST.

### Bài liên quan (cùng tag)

- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [230. Kth Smallest Element in a BST](#p0230) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [501. Find Mode in Binary Search Tree](#p0501) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [530. Minimum Absolute Difference in BST](#p0530) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p0099"></a>99. Recover Binary Search Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/recover-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0099-recover-binary-search-tree/) · **[▶ Xem hoạt hình](../../medium/0099-recover-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Một cây nhị phân tìm kiếm bị sai vì giá trị của **đúng hai nút** đã bị đổi chỗ cho nhau. Hãy sửa lại cây ngay tại chỗ, không thay đổi hình dạng cây. Câu hỏi mở rộng yêu cầu bộ nhớ phụ O(1) thay vì O(n).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `recoverTree(root: TreeNode)`

```text
root = [1, 3, null, null, 2]
→ root = [3, 1, null, null, 2]

root = [3, 1, 4, null, null, 2]
→ root = [2, 1, 4, null, null, 3]

root = [2, 3, 1]
→ root = [2, 1, 3]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Trong cây ban đầu, 3 nằm bên trái gốc 1 nên sai thứ tự. Đổi giá trị 1 và 3 cho nhau thì gốc là 3, con trái là 1, và 2 là con phải của 1. Lúc này cả 1 và 2 đều nhỏ hơn 3 và 2 lớn hơn 1, nên cây hợp lệ.

### Giới hạn

- Số nút của cây nằm trong khoảng `[2, 1000]`
- `-2³¹ ≤ Node.val ≤ 2³¹ - 1`

### Cách nghĩ

- **Ngây thơ:** duyệt in-order lấy dãy giá trị, sắp xếp lại, rồi ghi ngược vào cây theo in-order. Đúng, nhưng O(n log n) thời gian và O(n) bộ nhớ.
- **Câu hỏi then chốt:** đổi chỗ hai phần tử làm **dãy tăng dần** (in-order của BST, [94. Binary Tree Inorder Traversal](#p0094)) hỏng như thế nào? Nó tạo ra các **chỗ tụt**, tức vị trí mà giá trị lớn hơn giá trị ngay sau nó:
  - Hai phần tử bị đổi **đứng cạnh nhau** trong in-order: **một** chỗ tụt. Ví dụ `1 3 2 4`: tụt ở `3 > 2`.
  - Không cạnh nhau: **hai** chỗ tụt. Ví dụ `1 5 3 4 2 6`: tụt ở `5 > 3` và `4 > 2`. Hai giá trị sai chỗ là phần tử **lớn** của chỗ tụt đầu (`5`) và phần tử **nhỏ** của chỗ tụt cuối (`2`).
- Một quy tắc phủ cả hai trường hợp: ở chỗ tụt **đầu tiên**, ghi `first = prev`; ở **mọi** chỗ tụt, ghi `second = current`. Cuối cùng đổi giá trị của `first` và `second`. Không cần lưu cả dãy, chỉ cần `prev`.
- **Để đạt O(1) bộ nhớ:** duyệt in-order bằng ngăn xếp vẫn tốn O(h). **Duyệt Morris** thay ngăn xếp bằng các "sợi chỉ" tạm thời: nút tiền nhiệm in-order của `cur` (nút phải nhất của cây con trái) có con phải rỗng, ta mượn con trỏ đó trỏ ngược về `cur`. Khi quay lại `cur` qua sợi chỉ, nghĩa là cây con trái đã xong: gỡ sợi chỉ, ghé thăm `cur`, đi sang phải.

### Kiến thức cần có trước

- [94. Binary Tree Inorder Traversal](#p0094): duyệt in-order, và tính chất in-order của BST tăng dần.
- [98. Validate Binary Search Tree](#p0098): định nghĩa BST hợp lệ.
- Khái niệm nút tiền nhiệm (predecessor) trong in-order.

### Ý tưởng và sơ đồ

Phát hiện hai nút sai trên dãy in-order `1 5 3 4 2 6`:

```mermaid
flowchart LR
    A["1"] --> B["5"]
    B -- "tụt lần 1:<br/>first = 5, second = 3" --> C["3"]
    C --> D["4"]
    D -- "tụt lần 2:<br/>second = 2" --> E["2"]
    E --> F["6"]
    F --> R(["Đổi 5 và 2:<br/>1 2 3 4 5 6"])
```

Một bước của duyệt Morris:

```mermaid
flowchart TD
    C{"cur.left rỗng?"} -- "Có" --> V["Ghé thăm cur<br/>cur = cur.right"]
    C -- "Không" --> P["pred = nút phải nhất<br/>của cây con trái"]
    P --> Q{"pred.right rỗng?"}
    Q -- "Có (lần đầu tới)" --> T["pred.right = cur (nối chỉ)<br/>cur = cur.left"]
    Q -- "Không, đang trỏ về cur" --> U["pred.right = rỗng (gỡ chỉ)<br/>Ghé thăm cur<br/>cur = cur.right"]
```

"Ghé thăm" ở đây là: nếu `prev.val > cur.val` thì cập nhật `first`, `second`; rồi `prev = cur`. Phải chạy Morris **tới hết** dù đã tìm ra hai nút, vì nếu dừng sớm, các sợi chỉ chưa gỡ sẽ làm hỏng hình dạng cây.

### Các bước giải

1. `first = second = prev = rỗng`, `cur = root`.
2. Trong khi `cur` khác rỗng: thực hiện một bước Morris như sơ đồ; mỗi lần ghé thăm thì kiểm tra chỗ tụt so với `prev`.
3. Đổi `first.val` và `second.val`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi cạnh được đi qua một số lần không đổi.
- **Bộ nhớ:** O(1) với Morris (O(h) nếu dùng ngăn xếp như [94. Binary Tree Inorder Traversal](#p0094), cùng logic tìm chỗ tụt).

### Sau bài này bạn nên biết

- Biến bài trên BST thành bài trên **dãy tăng dần** bằng in-order, rồi suy luận trên dãy.
- Mẫu **"tìm hai phần tử bị đổi chỗ trong dãy gần như đã sắp"**: lớn của chỗ tụt đầu, nhỏ của chỗ tụt cuối. Áp dụng được cho mảng thường.
- **Duyệt Morris**: O(1) bộ nhớ bằng cách tạm sửa cây rồi khôi phục; không được dừng giữa chừng.
- Chỉ đổi **giá trị**, không đổi nút, vì đề yêu cầu giữ nguyên hình dạng.

### Bài nâng cao gợi ý

- [98. Validate Binary Search Tree](#p0098): kiểm tra BST, cùng nền tảng in-order.
- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173): đóng gói duyệt in-order thành bộ duyệt từng bước.
- [501. Find Mode in Binary Search Tree](#p0501): câu hỏi mở rộng cũng yêu cầu O(1) bộ nhớ, hợp với Morris.
- [230. Kth Smallest Element in a BST](#p0230): in-order dừng sớm, có thể viết bằng Morris.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [230. Kth Smallest Element in a BST](#p0230) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [501. Find Mode in Binary Search Tree](#p0501) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [530. Minimum Absolute Difference in BST](#p0530) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p0100"></a>100. Same Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/same-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0100-same-tree/) · **[▶ Xem hoạt hình](../../easy/0100-same-tree/animation.html)**

### Bài toán hỏi gì

Cho gốc của hai cây nhị phân, kiểm tra hai cây có giống hệt nhau không: cùng hình dạng, và giá trị bằng nhau ở mọi vị trí tương ứng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isSameTree(p: TreeNode, q: TreeNode) → bool`

```text
p = [1, 2, 3], q = [1, 2, 3]
→ true

p = [1, 2], q = [1, null, 2]
→ false

p = [1, 2, 1], q = [1, 1, 2]
→ false
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ đầu, hai cây đều có gốc 1, con trái 2, con phải 3 nên giống hệt nhau. Ở ví dụ thứ hai, số 2 là con trái ở cây `p` nhưng là con phải ở cây `q`, khác hình dạng nên kết quả là `false`.

### Giới hạn

- Số nút của mỗi cây nằm trong khoảng `[0, 100]`
- `-10⁴ ≤ Node.val ≤ 10⁴`

### Cách nghĩ

- **Ý tưởng sai thường gặp:** so sánh danh sách duyệt in-order (hoặc pre-order) của hai cây. Hai cây khác hình dạng vẫn có thể cho cùng một dãy, ví dụ cây "1 có con trái 2" và cây "1 có con phải 2" cho cùng dãy pre-order `1, 2`. Một thứ tự duyệt đơn lẻ không mô tả đủ hình dạng.
- **Định nghĩa đệ quy:** hai cây giống nhau khi và chỉ khi
  - cả hai cùng rỗng, hoặc
  - cả hai khác rỗng, giá trị gốc bằng nhau, hai cây con trái giống nhau **và** hai cây con phải giống nhau.
- Định nghĩa này chính là thuật toán: đi **song song** trên hai cây, luôn xét một **cặp nút ở cùng vị trí**. Cặp đầu tiên lệch nhau (một bên thiếu, hoặc giá trị khác) là đủ để kết luận khác.
- Lời giải trong kho dùng ngăn xếp các cặp nút thay cho đệ quy, an toàn với cây sâu; dùng hàng đợi cũng đúng (duyệt theo tầng).

### Kiến thức cần có trước

- Đệ quy trên cây (phần mở đầu chương).
- Ngăn xếp hoặc hàng đợi chứa cặp giá trị.

### Ý tưởng và sơ đồ

Quyết định với mỗi cặp `(a, b)`:

```mermaid
flowchart TD
    P["Lấy cặp (a, b)"] --> Q1{"Cả hai rỗng?"}
    Q1 -- "Có" --> C["Bỏ qua, xét cặp tiếp"]
    Q1 -- "Không" --> Q2{"Một bên rỗng<br/>hoặc a.val ≠ b.val?"}
    Q2 -- "Có" --> F(["Trả về sai"])
    Q2 -- "Không" --> PU["Đẩy (a.left, b.left)<br/>và (a.right, b.right)"]
```

Đi song song trên hai cây `[1, 2, 3]` và `[1, 2, 3]`:

```mermaid
flowchart LR
    subgraph T1["Cây p"]
        A1["1"] --> A2["2"]
        A1 --> A3["3"]
    end
    subgraph T2["Cây q"]
        B1["1"] --> B2["2"]
        B1 --> B3["3"]
    end
    A1 -. "cặp" .- B1
    A2 -. "cặp" .- B2
    A3 -. "cặp" .- B3
```

### Các bước giải

1. Đẩy cặp `(p, q)` vào ngăn xếp.
2. Lấy một cặp `(a, b)` và xử lý như sơ đồ.
3. Nếu ngăn xếp rỗng mà chưa thấy chỗ lệch, trả về đúng.

### Độ phức tạp

- **Thời gian:** O(min(n, m)), dừng ngay ở chỗ khác đầu tiên.
- **Bộ nhớ:** O(min(n, m)) trong trường hợp xấu nhất cho ngăn xếp (O(h) nếu dùng đệ quy).

### Sau bài này bạn nên biết

- Mẫu **duyệt song song hai cây**: xét từng cặp nút ở cùng vị trí. Dùng lại cho kiểm tra đối xứng, gộp hai cây, so cây con.
- Khi biến định nghĩa đệ quy thành code, hãy xử lý trường hợp "rỗng" **trước** khi truy cập `val`.
- Một dãy duyệt đơn lẻ không xác định duy nhất một cây; cần ít nhất hai thứ tự (ví dụ pre-order + in-order, xem [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105)) hoặc đánh dấu cả nút rỗng.

### Bài nâng cao gợi ý

- [101. Symmetric Tree](#p0101): kiểm tra cây đối xứng: duyệt song song nhưng ghép trái với phải.
- [572. Subtree of Another Tree](#p0572): gọi bài này tại mỗi nút của cây lớn.
- [951. Flip Equivalent Binary Trees](#p0951): được phép đổi chỗ hai con, mỗi cặp thử cả hai cách ghép.
- [617. Merge Two Binary Trees](#p0617): duyệt song song để dựng cây mới.

### Bài liên quan (cùng tag)

- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [117. Populating Next Right Pointers in Each Node II](#p0117) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0101"></a>101. Symmetric Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/symmetric-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0101-symmetric-tree/) · **[▶ Xem hoạt hình](../../easy/0101-symmetric-tree/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân, kiểm tra cây có **đối xứng gương** qua trục dọc đi qua gốc hay không: soi nửa trái vào gương thì phải thấy đúng nửa phải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isSymmetric(root: TreeNode) → bool`

```text
root = [1, 2, 2, 3, 4, 4, 3]
→ true

root = [1, 2, 2, null, 3, null, 3]
→ false

root = [1]
→ true
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ đầu, tầng dưới cùng đọc từ trái sang là `3, 4, 4, 3`, soi gương vẫn như cũ nên cây đối xứng. Ở ví dụ thứ hai, cả hai nút 2 đều chỉ có con phải là 3; đúng ra nút bên trái phải có con phải còn nút bên phải phải có con trái, nên kết quả là `false`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 1000]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Cách ngây thơ:** lật (đảo gương) cây con phải rồi so sánh với cây con trái bằng [100. Same Tree](#p0100). Đúng, nhưng phải tạo thêm một bản sao hoặc làm hỏng cây đầu vào.
- **Ý tưởng sai thường gặp:** duyệt in-order rồi kiểm tra dãy có đối xứng (palindrome) không. Hai cây khác hình dạng vẫn cho cùng dãy, ví dụ `[1, 2, 2, null, 2, null, 2]` cho dãy `2, 2, 1, 2, 2` nhưng không đối xứng. Một dãy duyệt đơn lẻ làm mất thông tin hình dạng.
- **Câu hỏi then chốt:** "đối xứng" thực chất là quan hệ giữa **hai** cây: cây con trái và cây con phải là ảnh gương của nhau. Hai cây `a`, `b` là ảnh gương khi:
  - cả hai rỗng, hoặc
  - cả hai khác rỗng, `a.val == b.val`, **cặp ngoài** `(a.left, b.right)` là ảnh gương và **cặp trong** `(a.right, b.left)` là ảnh gương.
- Đây đúng là bài [100. Same Tree](#p0100) với một thay đổi nhỏ: thay vì ghép trái với trái, ta ghép **chéo** trái với phải. Mẫu "duyệt song song hai cây" dùng lại gần như nguyên vẹn.
- Lời giải trong kho dùng ngăn xếp chứa **cặp nút** thay cho đệ quy, nên cây dạng chuỗi dài vẫn an toàn. Dùng hàng đợi (duyệt theo tầng) cũng đúng.

### Kiến thức cần có trước

- Duyệt song song hai cây theo cặp nút ([100. Same Tree](#p0100)).
- Ngăn xếp hoặc hàng đợi chứa cặp giá trị.
- Xử lý nút rỗng trước khi đọc `val`.

### Ý tưởng và sơ đồ

Với cây `[1, 2, 2, 3, 4, 4, 3]`, các nút được ghép theo cặp gương như sau:

```mermaid
flowchart TD
    R["1"] --> L2["2 (trái)"]
    R --> R2["2 (phải)"]
    L2 --> L3["3"]
    L2 --> L4["4"]
    R2 --> R4["4"]
    R2 --> R3["3"]
    L2 -. "cặp gốc" .- R2
    L3 -. "cặp ngoài" .- R3
    L4 -. "cặp trong" .- R4
```

Quyết định với mỗi cặp `(a, b)` lấy ra từ ngăn xếp:

```mermaid
flowchart TD
    P["Lấy cặp (a, b)"] --> Q1{"Cả hai rỗng?"}
    Q1 -- "Có" --> C["Bỏ qua, xét cặp tiếp"]
    Q1 -- "Không" --> Q2{"Một bên rỗng<br/>hoặc a.val ≠ b.val?"}
    Q2 -- "Có" --> F(["Không đối xứng"])
    Q2 -- "Không" --> PU["Đẩy cặp ngoài (a.left, b.right)<br/>và cặp trong (a.right, b.left)"]
```

Với `[1, 2, 2, null, 3, null, 3]`: cặp ngoài là `(null, 3)`, một bên rỗng một bên không, nên kết luận ngay là không đối xứng.

### Các bước giải

1. Cây rỗng thì đối xứng. Ngược lại, đẩy cặp `(root.left, root.right)` vào ngăn xếp.
2. Lấy một cặp `(a, b)`. Nếu cả hai rỗng, sang cặp tiếp.
3. Nếu chỉ một bên rỗng hoặc hai giá trị khác nhau, trả về sai.
4. Đẩy `(a.left, b.right)` và `(a.right, b.left)`.
5. Ngăn xếp rỗng mà chưa thấy chỗ lệch thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút thuộc đúng một cặp và được xét một lần.
- **Bộ nhớ:** O(n) trong trường hợp xấu nhất cho ngăn xếp (O(h) nếu dùng đệ quy).

### Sau bài này bạn nên biết

- Nhiều tính chất của **một** cây thực ra là quan hệ giữa **hai** cây con. Khi thấy chữ "đối xứng", "giống nhau", "ảnh gương", hãy nghĩ ngay đến duyệt song song theo cặp.
- Thứ tự ghép cặp là toàn bộ sự khác biệt giữa [100. Same Tree](#p0100) (trái với trái) và bài này (trái với phải, phải với trái).
- Một dãy duyệt đơn lẻ không mô tả đủ hình dạng cây; đừng kiểm tra đối xứng bằng dãy in-order.
- Luôn kiểm tra "cả hai rỗng" và "một bên rỗng" **trước** khi so sánh giá trị.

### Bài nâng cao gợi ý

- [226. Invert Binary Tree](#p0226): tự tay tạo ảnh gương của cây; sau đó bài này tương đương "cây con trái giống ảnh gương của cây con phải".
- [572. Subtree of Another Tree](#p0572): dùng phép so sánh hai cây tại mỗi nút của cây lớn.
- [951. Flip Equivalent Binary Trees](#p0951): được đổi chỗ hai con, mỗi cặp phải thử cả cách ghép thẳng lẫn ghép chéo.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [117. Populating Next Right Pointers in Each Node II](#p0117) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0102"></a>102. Binary Tree Level Order Traversal

**Độ khó:** Trung bình · **Tag:** Tree, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-level-order-traversal/) · [Lời giải 4 ngôn ngữ](../../medium/0102-binary-tree-level-order-traversal/) · **[▶ Xem hoạt hình](../../medium/0102-binary-tree-level-order-traversal/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân, trả về giá trị các nút **gom theo từng tầng**: tầng của gốc trước, rồi tầng sâu hơn, mỗi tầng đọc từ trái sang phải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `levelOrder(root: TreeNode) → int[][]`

```text
root = [3, 9, 20, null, null, 15, 7]
→ [[3], [9, 20], [15, 7]]

root = [1]
→ [[1]]

root = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng đầu chỉ có gốc 3. Tầng hai là hai con của nó, 9 và 20. Nút 9 không có con, nút 20 có hai con 15 và 7, tạo thành tầng ba.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 2000]`
- `-1000 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Cách vòng vo:** duyệt DFS, mang theo độ sâu `d` của từng nút và thêm giá trị vào danh sách thứ `d`. Cách này đúng (vì DFS thăm con trái trước con phải nên mỗi tầng vẫn ra từ trái sang phải), nhưng thứ tự "theo tầng" không phải là thứ tự tự nhiên của DFS; ta phải tự sắp lại bằng chỉ số.
- **Câu hỏi then chốt:** có cách duyệt nào mà **bản thân thứ tự thăm** đã là theo tầng? Có: **BFS** (duyệt theo chiều rộng). BFS thăm hết mọi nút ở độ sâu `d` trước khi chạm tới nút nào ở độ sâu `d + 1`.
- Vấn đề còn lại chỉ là **biết một tầng kết thúc ở đâu** để cắt kết quả thành từng danh sách con. Lời giải trong kho giữ tầng hiện tại dưới dạng một danh sách, và xây danh sách các con của nó làm tầng kế tiếp. Đọc hết danh sách là hết tầng, không cần đánh dấu gì thêm.
- Biến thể tương đương: dùng một hàng đợi duy nhất, trước mỗi tầng đọc `size = queue.length`; đúng `size` nút được lấy ra tiếp theo chính là tầng hiện tại.
- Vì con trái luôn được thêm trước con phải, và các nút trong tầng được xử lý từ trái sang phải, nên tầng kế tiếp tự động có thứ tự trái sang phải.

### Kiến thức cần có trước

- Hàng đợi và tư tưởng BFS (lần lượt mở rộng các nút gần gốc nhất).
- Duyệt cây cơ bản (phần mở đầu chương, [94. Binary Tree Inorder Traversal](#p0094)).
- Danh sách lồng nhau (`List<List<int>>`).

### Ý tưởng và sơ đồ

Với cây `[3, 9, 20, null, null, 15, 7]`, mỗi vòng lặp biến tầng hiện tại thành tầng kế tiếp:

```mermaid
flowchart LR
    L0["Tầng 0: [3]<br/>ghi [3]"] -- "lấy các con" --> L1["Tầng 1: [9, 20]<br/>ghi [9, 20]"]
    L1 -- "lấy các con" --> L2["Tầng 2: [15, 7]<br/>ghi [15, 7]"]
    L2 -- "không còn con" --> E(["Kết quả: [[3], [9, 20], [15, 7]]"])
```

Một vòng xử lý tầng:

```mermaid
flowchart TD
    S["level = danh sách nút của tầng hiện tại"] --> V["Ghi giá trị các nút trong level<br/>(trái sang phải)"]
    V --> N["next = các con khác rỗng,<br/>con trái trước con phải"]
    N --> Q{"next rỗng?"}
    Q -- "Có" --> R(["Trả về kết quả"])
    Q -- "Không" --> U["level = next"] --> V
```

### Các bước giải

1. Nếu cây rỗng, trả về danh sách rỗng. Ngược lại `level = [root]`.
2. Ghi giá trị của mọi nút trong `level` thành một danh sách và thêm vào kết quả.
3. Xây `next` gồm các con khác rỗng của các nút trong `level`, theo thứ tự trái sang phải.
4. Gán `level = next` và lặp lại cho tới khi `level` rỗng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đưa vào một tầng và được đọc đúng một lần.
- **Bộ nhớ:** O(w) cho hai danh sách tầng, với `w` là độ rộng lớn nhất của cây (tới khoảng n/2 với cây đầy đủ), chưa kể kết quả.

### Sau bài này bạn nên biết

- **BFS theo tầng** là khung xương cho cả một họ bài: chỉ cần thay việc "ghi giá trị tầng" bằng việc khác (đảo chiều, lấy phần tử cuối, tính trung bình, lấy max...).
- Hai cách tách tầng: giữ danh sách tầng riêng, hoặc đọc kích thước hàng đợi trước mỗi tầng. Đừng đọc kích thước **trong** vòng lặp vì hàng đợi đang lớn dần.
- Trong JavaScript, `Array.shift()` tốn O(n); dùng danh sách tầng (như kho) hoặc một chỉ số đầu hàng đợi để giữ tổng thời gian O(n).
- Nhớ trường hợp cây rỗng: kết quả là `[]`, không phải `[[]]`.

### Bài nâng cao gợi ý

- [103. Binary Tree Zigzag Level Order Traversal](#p0103): cùng khung BFS theo tầng, nhưng đảo chiều đọc ở các tầng xen kẽ.
- [107. Binary Tree Level Order Traversal II](#p0107): liệt kê các tầng từ dưới lên.
- [199. Binary Tree Right Side View](#p0199): mỗi tầng chỉ giữ nút cuối cùng.
- [637. Average of Levels in Binary Tree](#p0637): thay "ghi danh sách" bằng tính trung bình mỗi tầng.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Tree)
- [103. Binary Tree Zigzag Level Order Traversal](#p0103) (Binary Tree, Breadth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Tree)
- [107. Binary Tree Level Order Traversal II](#p0107) (Binary Tree, Breadth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Tree)

---

## <a id="p0103"></a>103. Binary Tree Zigzag Level Order Traversal

**Độ khó:** Trung bình · **Tag:** Tree, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/) · [Lời giải 4 ngôn ngữ](../../medium/0103-binary-tree-zigzag-level-order-traversal/) · **[▶ Xem hoạt hình](../../medium/0103-binary-tree-zigzag-level-order-traversal/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân, gom giá trị các nút theo từng tầng như [102. Binary Tree Level Order Traversal](#p0102), nhưng **đổi chiều đọc xen kẽ**: tầng đầu đọc trái sang phải, tầng sau phải sang trái, tầng tiếp theo lại trái sang phải, cứ thế.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `zigzagLevelOrder(root: TreeNode) → int[][]`

```text
root = [3, 9, 20, null, null, 15, 7]
→ [[3], [20, 9], [15, 7]]

root = [1]
→ [[1]]

root = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng đầu là `[3]`. Tầng hai đọc từ phải sang trái nên 20 đứng trước 9. Tầng ba quay lại chiều trái sang phải, được `[15, 7]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 2000]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Bám vào bài đã biết:** đây là [102. Binary Tree Level Order Traversal](#p0102) với một yêu cầu thêm về thứ tự trong từng tầng. Câu hỏi đầu tiên nên đặt ra: *cái gì thay đổi và cái gì giữ nguyên?* **Tập giá trị** của mỗi tầng không đổi; chỉ **thứ tự bên trong** danh sách của tầng đó thay đổi.
- **Cạm bẫy thường gặp:** cố "đổi chiều duyệt", ví dụ ở tầng lẻ thì đẩy con phải trước con trái. Cách này dễ làm rối tầng kế tiếp, vì thứ tự của tầng sau phụ thuộc vào thứ tự xử lý tầng trước. Muốn làm đúng phải dùng hai ngăn xếp luân phiên hoặc hàng đợi hai đầu, và rất dễ sai ở chi tiết.
- **Cách gọn:** tách hai việc ra. Việc **duyệt** luôn làm như [102. Binary Tree Level Order Traversal](#p0102) (trái sang phải, con trái trước). Việc **xuất kết quả** thì đảo danh sách giá trị của tầng nếu tầng đó cần đọc ngược. Một cờ `leftToRight` lật sau mỗi tầng cho biết khi nào cần đảo.
- Đảo một danh sách độ dài `k` tốn O(k); tổng mọi tầng là O(n), nên không ảnh hưởng độ phức tạp.

### Kiến thức cần có trước

- BFS theo tầng ([102. Binary Tree Level Order Traversal](#p0102)).
- Đảo ngược một mảng hoặc danh sách.
- Dùng cờ boolean để luân phiên hai trạng thái.

### Ý tưởng và sơ đồ

Với cây `[1, 2, 3, 4, 5, 6, 7]`, phần duyệt giống hệt [102. Binary Tree Level Order Traversal](#p0102), chỉ phần ghi kết quả khác:

```mermaid
flowchart LR
    T0["Tầng 0: [1]<br/>trái → phải"] --> O0["ghi [1]"]
    T1["Tầng 1: [2, 3]<br/>phải → trái"] --> O1["đảo, ghi [3, 2]"]
    T2["Tầng 2: [4, 5, 6, 7]<br/>trái → phải"] --> O2["ghi [4, 5, 6, 7]"]
    T0 -- "các con" --> T1
    T1 -- "các con" --> T2
```

Một vòng xử lý tầng, với cờ chiều đọc:

```mermaid
flowchart TD
    S["level, leftToRight"] --> V["values = giá trị của level<br/>(luôn trái sang phải)"]
    V --> Q{"leftToRight?"}
    Q -- "Có" --> W["Ghi values"]
    Q -- "Không" --> RV["Đảo values rồi ghi"]
    W --> F["Lật cờ leftToRight"]
    RV --> F
    F --> N["level = các con của level<br/>(con trái trước)"]
    N --> S
```

### Các bước giải

1. Nếu cây rỗng, trả về `[]`. Ngược lại `level = [root]`, `leftToRight = true`.
2. Lấy giá trị các nút trong `level` theo thứ tự trái sang phải.
3. Nếu `leftToRight` sai, đảo danh sách đó. Thêm vào kết quả.
4. Lật `leftToRight`.
5. Xây tầng kế tiếp từ các con (con trái trước con phải), lặp lại tới khi tầng rỗng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần và mỗi giá trị bị đảo tối đa một lần.
- **Bộ nhớ:** O(w) cho danh sách tầng, với `w` là độ rộng lớn nhất, chưa kể kết quả.

### Sau bài này bạn nên biết

- Khi một bài là "bài cũ cộng thêm một yêu cầu", hãy tìm cách đặt yêu cầu mới vào **bước xuất kết quả** thay vì sửa phần duyệt. Code ít thay đổi thì ít lỗi.
- Tách bạch "thứ tự duyệt" và "thứ tự xuất" là một mẫu tư duy dùng lại được ở nhiều bài.
- Cách khác không cần đảo: ghi giá trị vào hàng đợi hai đầu, thêm vào cuối hoặc đầu tùy chiều. Cũng O(n), chọn cách nào dễ đọc hơn.

### Bài nâng cao gợi ý

- [107. Binary Tree Level Order Traversal II](#p0107): thay đổi thứ tự của **các tầng** thay vì thứ tự **trong** tầng.
- [199. Binary Tree Right Side View](#p0199): một biến thể khác của BFS theo tầng, chỉ giữ nút cuối.
- [1609. Even Odd Tree](#p1609): kiểm tra điều kiện khác nhau ở tầng chẵn và tầng lẻ, cùng kiểu luân phiên theo tầng.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Tree)
- [102. Binary Tree Level Order Traversal](#p0102) (Binary Tree, Breadth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Tree)
- [107. Binary Tree Level Order Traversal II](#p0107) (Binary Tree, Breadth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Tree)

---

## <a id="p0104"></a>104. Maximum Depth of Binary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-depth-of-binary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0104-maximum-depth-of-binary-tree/) · **[▶ Xem hoạt hình](../../easy/0104-maximum-depth-of-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân, tìm **độ sâu lớn nhất**: số nút trên đường đi dài nhất từ gốc xuống một lá. Cây rỗng có độ sâu 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxDepth(root: TreeNode) → int`

```text
root = [3, 9, 20, null, null, 15, 7]
→ 3

root = [1, null, 2]
→ 2

root = []
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Đường dài nhất đi từ gốc 3 qua 20 rồi xuống 15 (hoặc 7), gồm 3 nút. Nhánh bên trái `3 → 9` chỉ có 2 nút nên không ảnh hưởng tới kết quả.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- Đây là bài "đo đạc" cơ bản nhất trên cây, và có hai góc nhìn cho cùng một đáp án.
- **Góc nhìn đệ quy (chia để trị):** độ sâu của một cây được định nghĩa qua độ sâu của hai cây con:
  - cây rỗng: `0`;
  - cây khác rỗng: `1 + max(độ sâu trái, độ sâu phải)`.
  Định nghĩa chính là thuật toán. Đây là mẫu "hỏi cây con, gộp kết quả ở nút cha" (duyệt hậu thứ tự) mà ta sẽ gặp lại liên tục, ví dụ ở [110. Balanced Binary Tree](#p0110).
- **Góc nhìn theo tầng:** độ sâu lớn nhất bằng **số tầng khác rỗng** của cây. Mà đếm tầng chính là việc BFS theo tầng ([102. Binary Tree Level Order Traversal](#p0102)) làm rất tự nhiên: mỗi vòng xử lý một tầng, cộng thêm 1.
- Lời giải trong kho chọn cách BFS: không có đệ quy, nên một cây dạng chuỗi hàng nghìn nút không làm tràn ngăn xếp lời gọi; đồng thời dùng lại đúng khung của [102. Binary Tree Level Order Traversal](#p0102). Đệ quy vẫn là cách ngắn gọn nhất để viết, và nên biết cả hai.

### Kiến thức cần có trước

- Đệ quy trên cây (phần mở đầu chương).
- BFS theo tầng ([102. Binary Tree Level Order Traversal](#p0102)).
- Phân biệt độ sâu tính theo **số nút** (bài này) với độ sâu tính theo **số cạnh**.

### Ý tưởng và sơ đồ

Góc nhìn đệ quy trên cây `[3, 9, 20, null, null, 15, 7]`: mỗi nút nhận độ sâu từ hai con rồi cộng 1.

```mermaid
flowchart TD
    N3["3<br/>1 + max(1, 2) = 3"] --> N9["9<br/>1 + max(0, 0) = 1"]
    N3 --> N20["20<br/>1 + max(1, 1) = 2"]
    N20 --> N15["15<br/>= 1"]
    N20 --> N7["7<br/>= 1"]
```

Góc nhìn theo tầng (cách trong kho): mỗi tầng khác rỗng cộng thêm 1.

```mermaid
flowchart LR
    A["level = [3]<br/>depth = 1"] --> B["level = [9, 20]<br/>depth = 2"]
    B --> C["level = [15, 7]<br/>depth = 3"]
    C --> D["level = []"]
    D --> R(["Trả về 3"])
```

### Các bước giải

1. `depth = 0`; `level = [root]` nếu cây khác rỗng, ngược lại `level = []`.
2. Khi `level` còn phần tử: tăng `depth` thêm 1, thay `level` bằng danh sách các con khác rỗng của nó.
3. Trả về `depth`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(w) cho danh sách tầng, với `w` là độ rộng lớn nhất. Bản đệ quy dùng O(h) với `h` là chiều cao.

### Sau bài này bạn nên biết

- Mẫu **hậu thứ tự "hỏi con, gộp ở cha"**: rất nhiều đại lượng trên cây (chiều cao, số nút, tổng, đường kính) tính được theo cách này.
- Độ sâu cũng là **số tầng**; BFS theo tầng cho phép đếm trực tiếp.
- Khi cây có thể rất sâu (dạng chuỗi), hãy cân nhắc phiên bản không đệ quy để tránh tràn ngăn xếp.
- Đọc kỹ đề: tính theo số nút hay số cạnh sẽ lệch nhau đúng 1.

### Bài nâng cao gợi ý

- [111. Minimum Depth of Binary Tree](#p0111): độ sâu **nhỏ nhất**; cẩn thận vì nút chỉ có một con không phải là lá, và BFS cho phép dừng ngay ở lá đầu tiên.
- [110. Balanced Binary Tree](#p0110): dùng lại phép tính chiều cao hậu thứ tự để kiểm tra cây cân bằng.
- [543. Diameter of Binary Tree](#p0543): tại mỗi nút, ghép chiều cao hai cây con để được đường đi dài nhất qua nút đó.
- [559. Maximum Depth of N-ary Tree](#p0559): cùng ý tưởng cho cây có nhiều con.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [117. Populating Next Right Pointers in Each Node II](#p0117) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0105"></a>105. Construct Binary Tree from Preorder and Inorder Traversal

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Divide and Conquer, Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) · [Lời giải 4 ngôn ngữ](../../medium/0105-construct-binary-tree-from-preorder-and-inorder-traversal/) · **[▶ Xem hoạt hình](../../medium/0105-construct-binary-tree-from-preorder-and-inorder-traversal/animation.html)**

### Bài toán hỏi gì

Cho hai dãy là kết quả duyệt **tiền thứ tự (preorder)** và **trung thứ tự (inorder)** của cùng một cây nhị phân, các giá trị đôi một khác nhau. Hãy dựng lại cây đó và trả về gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `buildTree(preorder: int[], inorder: int[]) → TreeNode`

```text
preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]
→ [3, 9, 20, null, null, 15, 7]

preorder = [-1], inorder = [-1]
→ [-1]

preorder = [1, 2], inorder = [2, 1]
→ [1, 2]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tiền thứ tự ghi gốc trước nên gốc là 3. Trong dãy trung thứ tự, bên trái số 3 chỉ có 9, bên phải là `15, 20, 7`, nên 9 là con trái. Nhóm bên phải có 20 đứng trước trong tiền thứ tự nên 20 là con phải của gốc, với hai con 15 và 7.

### Giới hạn

- `1 ≤ preorder.length ≤ 3000`
- `inorder.length = preorder.length`
- `-3000 ≤ preorder[i], inorder[i] ≤ 3000`
- `preorder` và `inorder` gồm các giá trị đôi một khác nhau
- Mỗi giá trị của `inorder` cũng xuất hiện trong `preorder`
- `preorder` đảm bảo là kết quả duyệt tiền thứ tự của cây
- `inorder` đảm bảo là kết quả duyệt trung thứ tự của cây

### Cách nghĩ

- **Vì sao cần cả hai dãy?** Một dãy duyệt đơn lẻ không xác định được hình dạng cây (xem [100. Same Tree](#p0100)). Nhưng mỗi dãy cho một loại thông tin mà dãy kia thiếu:
  - preorder (gốc, trái, phải): phần tử **đầu tiên** của đoạn ứng với một cây con chính là **gốc** của cây con đó;
  - inorder (trái, gốc, phải): biết gốc nằm ở đâu thì biết ngay mọi thứ **bên trái** nó thuộc cây con trái, mọi thứ **bên phải** thuộc cây con phải.
- **Câu hỏi then chốt:** biết gốc rồi, làm sao tách preorder thành phần trái và phần phải? Nhờ inorder ta biết **kích thước** cây con trái: `k = vị trí gốc trong inorder - đầu đoạn inorder`. Trong preorder, sau gốc là đúng `k` phần tử của cây con trái, phần còn lại là cây con phải.
- Hai nửa lại là **cùng bài toán** trên đoạn nhỏ hơn: đây là **chia để trị**.
- **Tối ưu thứ nhất:** tìm vị trí gốc trong inorder bằng cách quét sẽ tốn O(n) mỗi lần, tổng O(n²) với cây dạng chuỗi. Giá trị đôi một khác nhau, nên lập sẵn **bảng băm** giá trị → chỉ số inorder để tra O(1).
- **Tối ưu thứ hai:** đừng cắt mảng con (tốn bộ nhớ và thời gian sao chép); chỉ truyền **chỉ số bắt đầu và kích thước** của đoạn.
- **Về cài đặt:** đệ quy là cách diễn đạt tự nhiên nhất. Lời giải trong kho thay đệ quy bằng một **ngăn xếp các việc cần làm**: mỗi việc là "dựng cây con từ đoạn này rồi gắn vào bên trái/phải của nút cha kia". Một nút giả `dummy` làm cha của gốc để gốc được gắn như mọi nút khác. Nhờ vậy cây dạng chuỗi 3000 nút không làm tràn ngăn xếp lời gọi.

### Kiến thức cần có trước

- Ba thứ tự duyệt cây: preorder, inorder, postorder ([94. Binary Tree Inorder Traversal](#p0094)).
- Bảng băm tra cứu O(1).
- Tư duy chia để trị trên đoạn chỉ số, và cách khử đệ quy bằng ngăn xếp.

### Ý tưởng và sơ đồ

Với `preorder = [3, 9, 20, 15, 7]`, `inorder = [9, 3, 15, 20, 7]`, tách đoạn ở mức đầu tiên:

```mermaid
flowchart TD
    P["preorder: [3 | 9 | 20, 15, 7]<br/>3 đứng đầu → gốc là 3"] --> I["inorder: [9 | 3 | 15, 20, 7]<br/>3 ở chỉ số 1 → k = 1"]
    I --> L["Cây con trái (1 nút)<br/>preorder [9], inorder [9]"]
    I --> R["Cây con phải (3 nút)<br/>preorder [20, 15, 7]<br/>inorder [15, 20, 7]"]
    R --> R2["Gốc 20, k = 1<br/>trái [15], phải [7]"]
```

Mỗi việc trên ngăn xếp được xử lý như sau (`p`, `q` là đầu đoạn preorder và inorder):

```mermaid
flowchart TD
    T["Lấy việc (p, q, size, cha, bên)"] --> Z{"size = 0?"}
    Z -- "Có" --> SK["Bỏ qua"]
    Z -- "Không" --> N["node = preorder[p]<br/>gắn vào cha ở bên đã ghi"]
    N --> K["k = pos[node.val] - q"]
    K --> PL["Đẩy việc trái:<br/>(p + 1, q, k, node, trái)"]
    K --> PR["Đẩy việc phải:<br/>(p + 1 + k, q + k + 1, size - 1 - k, node, phải)"]
```

Kết quả: cây `3` với con trái `9`, con phải `20`; `20` có con trái `15`, con phải `7`.

### Các bước giải

1. Lập bảng `pos`: giá trị → chỉ số trong inorder.
2. Tạo nút giả `dummy`; đẩy việc `(0, 0, n, dummy, trái)`.
3. Lấy một việc; nếu `size = 0` thì bỏ qua.
4. Tạo nút với giá trị `preorder[p]`, gắn vào cha.
5. Tính `k = pos[giá trị] - q`; đẩy việc cho cây con trái và cây con phải như sơ đồ.
6. Ngăn xếp rỗng thì trả về `dummy.left`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi giá trị tạo đúng một nút, mỗi lần tra bảng băm O(1) trung bình.
- **Bộ nhớ:** O(n) cho bảng băm và ngăn xếp việc.

### Sau bài này bạn nên biết

- **Preorder/postorder cho gốc, inorder cho ranh giới trái/phải.** Đây là chìa khóa của cả họ bài dựng cây từ dãy duyệt.
- Kích thước cây con trái `k` là "đơn vị tiền tệ" để chuyển vị trí giữa hai dãy. Viết rõ công thức chỉ số cho cả bốn đoạn trước khi code để tránh lệch một.
- Truyền chỉ số thay vì cắt mảng; dùng bảng băm thay vì quét. Hai thói quen này biến O(n²) thành O(n).
- Điều kiện "giá trị đôi một khác nhau" là bắt buộc: có trùng lặp thì vị trí gốc trong inorder không còn duy nhất.
- Khử đệ quy bằng ngăn xếp "việc cần làm" kèm nút cha và bên cần gắn là kỹ thuật dùng được cho mọi bài dựng cây.

### Bài nâng cao gợi ý

- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106): phiên bản inorder + postorder; gốc nằm ở **cuối** đoạn thay vì đầu.
- [889. Construct Binary Tree from Preorder and Postorder Traversal](#p0889): không có inorder, cây không còn duy nhất; phải dùng phần tử thứ hai của preorder để tách.
- [1008. Construct Binary Search Tree from Preorder Traversal](#p1008): với BST, inorder chính là dãy đã sắp xếp nên chỉ cần preorder.
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297): tự chọn cách mã hóa cây (đánh dấu cả nút rỗng) để chỉ cần một dãy.

### Bài liên quan (cùng tag)

- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106) (Array, Binary Tree, Divide and Conquer, Hash Table, Tree)
- [889. Construct Binary Tree from Preorder and Postorder Traversal](#p0889) (Array, Binary Tree, Divide and Conquer, Hash Table, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Array, Binary Tree, Divide and Conquer, Tree)
- [654. Maximum Binary Tree](#p0654) (Array, Binary Tree, Divide and Conquer, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Binary Tree, Hash Table, Tree)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Binary Tree, Divide and Conquer, Tree)

---

## <a id="p0106"></a>106. Construct Binary Tree from Inorder and Postorder Traversal

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Divide and Conquer, Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/) · [Lời giải 4 ngôn ngữ](../../medium/0106-construct-binary-tree-from-inorder-and-postorder-traversal/) · **[▶ Xem hoạt hình](../../medium/0106-construct-binary-tree-from-inorder-and-postorder-traversal/animation.html)**

### Bài toán hỏi gì

Cho hai dãy là kết quả duyệt **trung thứ tự (inorder)** và **hậu thứ tự (postorder)** của cùng một cây nhị phân, các giá trị đôi một khác nhau. Hãy dựng lại cây và trả về gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `buildTree(inorder: int[], postorder: int[]) → TreeNode`

```text
inorder = [9, 3, 15, 20, 7], postorder = [9, 15, 7, 20, 3]
→ [3, 9, 20, null, null, 15, 7]

inorder = [-1], postorder = [-1]
→ [-1]

inorder = [2, 1], postorder = [2, 1]
→ [1, 2]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Hậu thứ tự ghi gốc sau cùng nên gốc là 3. Trong dãy trung thứ tự, bên trái số 3 là 9, bên phải là `15, 20, 7`. Trong nhóm bên phải, 20 đứng cuối ở hậu thứ tự nên là gốc của nhóm, với con trái 15 và con phải 7.

### Giới hạn

- `1 ≤ inorder.length ≤ 3000`
- `postorder.length = inorder.length`
- `-3000 ≤ inorder[i], postorder[i] ≤ 3000`
- `inorder` và `postorder` gồm các giá trị đôi một khác nhau
- Mỗi giá trị của `postorder` cũng xuất hiện trong `inorder`
- `inorder` đảm bảo là kết quả duyệt trung thứ tự của cây
- `postorder` đảm bảo là kết quả duyệt hậu thứ tự của cây

### Cách nghĩ

- **Bám vào bài đã biết:** đây là "anh em sinh đôi" của [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105). Hãy tự hỏi: *trong [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105), preorder đóng vai trò gì?* Nó chỉ cho ta **gốc** của mỗi đoạn. Vậy ở đây, postorder có chỉ ra gốc không?
- Postorder có thứ tự trái, phải, **gốc**: gốc của mỗi đoạn là phần tử **cuối cùng** của đoạn đó. Inorder vẫn làm đúng việc cũ: vị trí của gốc chia đoạn thành cây con trái và cây con phải.
- Gọi đoạn đang xét có `size` nút, bắt đầu ở chỉ số `q` trong inorder và `p` trong postorder. Gốc là `postorder[p + size - 1]`; nếu gốc nằm ở chỉ số `i` của inorder thì cây con trái có `k = i - q` nút. Khi đó:
  - cây con trái: inorder từ `q`, postorder từ `p`, `k` nút;
  - cây con phải: inorder từ `q + k + 1`, postorder từ `p + k`, `size - 1 - k` nút.
- Điểm dễ nhầm: trong postorder, cây con phải **bắt đầu ngay sau** cây con trái (`p + k`), còn gốc nằm ở cuối, không phải ở đầu như preorder. Không có "+1" ở chỉ số postorder.
- Các tối ưu giống hệt [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105): bảng băm giá trị → chỉ số inorder, truyền chỉ số thay vì cắt mảng, và ngăn xếp việc cần làm thay cho đệ quy (với nút giả `dummy` làm cha của gốc).

### Kiến thức cần có trước

- Lời giải [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (cùng khung, khác công thức chỉ số).
- Thứ tự duyệt postorder: trái, phải, gốc.
- Bảng băm và chia để trị trên đoạn chỉ số.

### Ý tưởng và sơ đồ

Với `inorder = [9, 3, 15, 20, 7]`, `postorder = [9, 15, 7, 20, 3]`:

```mermaid
flowchart TD
    P["postorder: [9 | 15, 7, 20 | 3]<br/>3 đứng cuối → gốc là 3"] --> I["inorder: [9 | 3 | 15, 20, 7]<br/>3 ở chỉ số 1 → k = 1"]
    I --> L["Cây con trái (1 nút)<br/>inorder [9], postorder [9]"]
    I --> R["Cây con phải (3 nút)<br/>inorder [15, 20, 7]<br/>postorder [15, 7, 20]"]
    R --> R2["Gốc 20 (cuối đoạn), k = 1<br/>trái [15], phải [7]"]
```

So sánh vị trí các phần trong ba dãy, với `k` là kích thước cây con trái:

```mermaid
flowchart LR
    subgraph PRE["preorder (bài 105)"]
        A1["gốc"] --> A2["trái: k nút"] --> A3["phải"]
    end
    subgraph IN["inorder"]
        B1["trái: k nút"] --> B2["gốc"] --> B3["phải"]
    end
    subgraph POST["postorder (bài này)"]
        C1["trái: k nút"] --> C2["phải"] --> C3["gốc"]
    end
```

### Các bước giải

1. Lập bảng `pos`: giá trị → chỉ số trong inorder.
2. Tạo nút giả `dummy`; đẩy việc `(q = 0, p = 0, size = n, cha = dummy, bên trái)`.
3. Lấy một việc; nếu `size = 0` thì bỏ qua.
4. Tạo nút với giá trị `postorder[p + size - 1]`, gắn vào cha.
5. Tính `k = pos[giá trị] - q`; đẩy việc trái `(q, p, k)` và việc phải `(q + k + 1, p + k, size - 1 - k)`, cha là nút mới.
6. Ngăn xếp rỗng thì trả về `dummy.left`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi giá trị tạo một nút và một lần tra bảng băm O(1).
- **Bộ nhớ:** O(n) cho bảng băm và ngăn xếp việc.

### Sau bài này bạn nên biết

- Cả họ bài dựng cây đều theo một khuôn: **một dãy cho gốc** (đầu đoạn với preorder, cuối đoạn với postorder), **inorder cho ranh giới**.
- Vẽ ba dãy cạnh nhau như sơ đồ trên trước khi viết công thức chỉ số; phần lớn lỗi ở bài này là lệch một ở chỉ số postorder.
- Nếu làm bản đệ quy duyệt postorder từ cuối về đầu bằng một con trỏ chung, phải dựng **cây con phải trước** rồi mới đến cây con trái, ngược với [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105).

### Bài nâng cao gợi ý

- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105): bản gốc với preorder; làm cả hai để thấy sự đối xứng.
- [889. Construct Binary Tree from Preorder and Postorder Traversal](#p0889): thiếu inorder nên phải tìm ranh giới bằng cách khác, và đáp án có thể không duy nhất.
- [1008. Construct Binary Search Tree from Preorder Traversal](#p1008): tính chất BST thay thế cho dãy inorder.

### Bài liên quan (cùng tag)

- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (Array, Binary Tree, Divide and Conquer, Hash Table, Tree)
- [889. Construct Binary Tree from Preorder and Postorder Traversal](#p0889) (Array, Binary Tree, Divide and Conquer, Hash Table, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Array, Binary Tree, Divide and Conquer, Tree)
- [654. Maximum Binary Tree](#p0654) (Array, Binary Tree, Divide and Conquer, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Binary Tree, Hash Table, Tree)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Binary Tree, Divide and Conquer, Tree)

---

## <a id="p0107"></a>107. Binary Tree Level Order Traversal II

**Độ khó:** Trung bình · **Tag:** Tree, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-level-order-traversal-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0107-binary-tree-level-order-traversal-ii/) · **[▶ Xem hoạt hình](../../medium/0107-binary-tree-level-order-traversal-ii/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân, gom giá trị các nút theo từng tầng (mỗi tầng đọc trái sang phải), nhưng liệt kê các tầng **từ dưới lên**: tầng sâu nhất trước, tầng chứa gốc sau cùng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `levelOrderBottom(root: TreeNode) → int[][]`

```text
root = [3, 9, 20, null, null, 15, 7]
→ [[15, 7], [9, 20], [3]]

root = [1]
→ [[1]]

root = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây có ba tầng, từ trên xuống là `[3]`, `[9, 20]`, `[15, 7]`. Liệt kê ngược từ tầng sâu nhất được `[[15, 7], [9, 20], [3]]`; bên trong mỗi tầng vẫn đọc từ trái sang phải.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 2000]`
- `-1000 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Cái gì thay đổi so với [102. Binary Tree Level Order Traversal](#p0102)?** Nội dung mỗi tầng giữ nguyên; chỉ **thứ tự giữa các tầng** bị đảo. Đây khác với [103. Binary Tree Zigzag Level Order Traversal](#p0103), nơi thứ tự **bên trong** tầng thay đổi.
- **Vướng mắc:** BFS khám phá các tầng từ trên xuống, và ta không biết tầng nào là sâu nhất cho tới khi đi hết cây. Vậy không thể ghi tầng dưới cùng trước.
- **Cách ngây thơ:** mỗi khi có một tầng mới, chèn nó vào **đầu** danh sách kết quả. Đúng thứ tự, nhưng chèn vào đầu một mảng tốn O(số tầng) mỗi lần do phải dịch phần tử; với cây dạng chuỗi có n tầng thì tổng là O(n²).
- **Cách gọn:** cứ chạy [102. Binary Tree Level Order Traversal](#p0102) như bình thường, thu các tầng từ trên xuống, rồi **đảo danh sách các tầng một lần** ở cuối. Một phép đảo O(số tầng) là đủ.
- Bài học ở đây là nhận ra: "thứ tự ngược" thường không cần một thuật toán mới, chỉ cần thu theo thứ tự tự nhiên rồi đảo.

### Kiến thức cần có trước

- BFS theo tầng ([102. Binary Tree Level Order Traversal](#p0102)).
- Chi phí chèn vào đầu mảng (O(n)) so với thêm vào cuối (O(1) khấu hao).

### Ý tưởng và sơ đồ

Với cây `[3, 9, 20, null, null, 15, 7]`:

```mermaid
flowchart LR
    B["BFS như bài 102"] --> T["Thu được từ trên xuống:<br/>[[3], [9, 20], [15, 7]]"]
    T -- "đảo một lần" --> R(["[[15, 7], [9, 20], [3]]"])
```

So sánh hai cách đặt tầng mới vào kết quả:

```mermaid
flowchart TD
    N["Có một tầng mới"] --> Q{"Đặt ở đâu?"}
    Q -- "Chèn vào đầu" --> A["Dịch mọi tầng đã có<br/>O(số tầng) mỗi lần<br/>tổng có thể O(n²)"]
    Q -- "Thêm vào cuối" --> B["O(1) mỗi lần"]
    B --> C["Cuối cùng đảo một lần<br/>O(số tầng)"]
```

### Các bước giải

1. Nếu cây rỗng, trả về `[]`. Ngược lại `level = [root]`.
2. Ghi giá trị các nút trong `level` (trái sang phải) vào cuối `result`.
3. Xây tầng kế tiếp từ các con khác rỗng, con trái trước; lặp tới khi tầng rỗng.
4. Đảo `result` và trả về.

### Độ phức tạp

- **Thời gian:** O(n) cho BFS cộng O(h) cho phép đảo, với `h` là số tầng.
- **Bộ nhớ:** O(w) cho danh sách tầng, với `w` là độ rộng lớn nhất, chưa kể kết quả.

### Sau bài này bạn nên biết

- Phân biệt rõ **thứ tự giữa các nhóm** và **thứ tự trong một nhóm**; mỗi loại có cách xử lý riêng (bài này và [103. Binary Tree Zigzag Level Order Traversal](#p0103)).
- Mẫu "thu xuôi rồi đảo một lần" rẻ hơn "chèn vào đầu liên tục" trên mảng. Nếu thật sự cần chèn đầu, hãy dùng hàng đợi hai đầu (`deque`) hoặc danh sách liên kết.
- Một cách khác: đi DFS để biết độ sâu tối đa trước, rồi ghi tầng `d` vào vị trí `maxDepth - 1 - d`. Đúng nhưng phải duyệt hai lần.

### Bài nâng cao gợi ý

- [102. Binary Tree Level Order Traversal](#p0102): bài gốc, nên làm trước.
- [103. Binary Tree Zigzag Level Order Traversal](#p0103): thay đổi thứ tự trong từng tầng thay vì giữa các tầng.
- [637. Average of Levels in Binary Tree](#p0637): thêm một phép gộp trên mỗi tầng.
- [1161. Maximum Level Sum of a Binary Tree](#p1161): tìm tầng có tổng lớn nhất, cùng khung BFS theo tầng.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Tree)
- [102. Binary Tree Level Order Traversal](#p0102) (Binary Tree, Breadth-First Search, Tree)
- [103. Binary Tree Zigzag Level Order Traversal](#p0103) (Binary Tree, Breadth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Tree)

---

## <a id="p0108"></a>108. Convert Sorted Array to Binary Search Tree

**Độ khó:** Dễ · **Tag:** Array, Divide and Conquer, Tree, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0108-convert-sorted-array-to-binary-search-tree/) · **[▶ Xem hoạt hình](../../easy/0108-convert-sorted-array-to-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Cho một mảng số nguyên **tăng ngặt**, hãy dựng một cây nhị phân tìm kiếm (BST) **cân bằng về chiều cao** chứa đúng các giá trị đó: tại mọi nút, chiều cao hai cây con chênh nhau không quá 1. Có nhiều cây thỏa mãn và cây nào cũng được chấp nhận.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortedArrayToBST(nums: int[]) → TreeNode`

```text
nums = [-10, -3, 0, 5, 9]
→ [-3, -10, 5, null, null, 0, 9]

nums = [1, 3]
→ [1, null, 3]

nums = [5]
→ [5]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Gốc là `-3`, bên trái là `-10`, bên phải là nút 5 có hai con 0 và 9. Mọi giá trị bên trái nhỏ hơn gốc, bên phải lớn hơn gốc, và hai cây con của gốc cao 1 và 2, chỉ chênh nhau 1. Cây lấy 0 làm gốc cũng có thể hợp lệ.

### Giới hạn

- `1 ≤ nums.length ≤ 10⁴`
- `-10⁴ ≤ nums[i] ≤ 10⁴`
- `nums` được sắp xếp tăng nghiêm ngặt

### Cách nghĩ

- **Cách ngây thơ:** chèn lần lượt từng phần tử vào BST. Vì mảng đã tăng dần, mỗi phần tử mới lại lớn nhất nên luôn đi sang phải: kết quả là một **chuỗi** cao n, hoàn toàn không cân bằng.
- **Câu hỏi then chốt:** dãy duyệt **inorder** của một BST chính là dãy giá trị đã sắp xếp. Vậy mảng đầu vào chính là inorder của cây cần dựng. Nếu chọn `nums[i]` làm gốc thì bắt buộc `nums[0..i-1]` thuộc cây con trái và `nums[i+1..]` thuộc cây con phải. Câu hỏi chỉ còn: **chọn gốc nào?**
- Muốn hai bên cân bằng thì hai bên phải có **số phần tử gần bằng nhau**: chọn phần tử **ở giữa**. Hai nửa chênh nhau tối đa 1 phần tử, và áp dụng lại đúng quy tắc đó cho từng nửa thì mọi nút đều cân bằng. Đây là **chia để trị** thuần túy, giống tìm kiếm nhị phân nhưng dựng cây thay vì tìm.
- Khi đoạn có số phần tử chẵn thì có hai phần tử giữa; chọn bên nào cũng được. Lời giải trong kho luôn chọn bên trái, `mid = (lo + hi) // 2`, để kết quả xác định và giống nhau ở cả bốn ngôn ngữ.
- Mỗi lần gọi chia đôi đoạn, nên độ sâu đệ quy chỉ O(log n): ở đây dùng đệ quy là an toàn, không cần khử như các bài cây sâu.

### Kiến thức cần có trước

- Định nghĩa BST và tính chất inorder của BST tăng dần ([94. Binary Tree Inorder Traversal](#p0094), [98. Validate Binary Search Tree](#p0098)).
- Tư duy tìm kiếm nhị phân: điểm giữa, đoạn `[lo, hi]` đóng hai đầu.
- Định nghĩa cây cân bằng về chiều cao ([110. Balanced Binary Tree](#p0110)).

### Ý tưởng và sơ đồ

Với `nums = [-10, -3, 0, 5, 9]` (chỉ số 0 đến 4), cây lời gọi `build(lo, hi)`:

```mermaid
flowchart TD
    A["build(0, 4)<br/>mid = 2 → gốc 0"] --> B["build(0, 1)<br/>mid = 0 → -10"]
    A --> C["build(3, 4)<br/>mid = 3 → 5"]
    B --> B1["build(0, -1)<br/>rỗng"]
    B --> B2["build(1, 1)<br/>-3"]
    C --> C1["build(3, 2)<br/>rỗng"]
    C --> C2["build(4, 4)<br/>9"]
```

Cây kết quả là `[0, -10, 5, null, -3, null, 9]`. Nếu luôn chọn phần tử giữa **bên phải**, ta được một cây khác, ví dụ `[0, -3, 9, -10, null, 5]`, cũng hợp lệ.

Quyết định tại mỗi lời gọi:

```mermaid
flowchart TD
    S["build(lo, hi)"] --> Q{"lo > hi?"}
    Q -- "Có" --> N(["Trả về rỗng"])
    Q -- "Không" --> M["mid = (lo + hi) // 2<br/>node = nums[mid]"]
    M --> L["node.left = build(lo, mid - 1)"]
    M --> R["node.right = build(mid + 1, hi)"]
```

### Các bước giải

1. Định nghĩa `build(lo, hi)`: nếu `lo > hi` trả về rỗng.
2. Lấy `mid = (lo + hi) // 2`, tạo nút với giá trị `nums[mid]`.
3. Con trái là `build(lo, mid - 1)`, con phải là `build(mid + 1, hi)`.
4. Trả về `build(0, n - 1)`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi phần tử tạo đúng một nút.
- **Bộ nhớ:** O(log n) cho ngăn xếp đệ quy (chưa kể cây kết quả O(n)).

### Sau bài này bạn nên biết

- **Mảng đã sắp xếp = inorder của BST.** Chọn gốc là chọn điểm chia; chọn điểm giữa thì được cây cân bằng.
- Bài có nhiều đáp án đúng: khi kiểm thử, đừng so với một cây cố định mà phải chấp nhận mọi cây hợp lệ (bộ test trong kho liệt kê đủ các cây cân bằng cho những mảng nhỏ).
- Viết `mid = lo + (hi - lo) // 2` trong các ngôn ngữ có thể tràn số khi `lo + hi` lớn; ở bài này n nhỏ nên `(lo + hi) // 2` vẫn an toàn.
- Đệ quy có độ sâu O(log n) là an toàn; chỉ cần lo khử đệ quy khi độ sâu có thể tới O(n).

### Bài nâng cao gợi ý

- [109. Convert Sorted List to Binary Search Tree](#p0109): cùng bài nhưng dữ liệu là danh sách liên kết, không truy cập ngẫu nhiên được phần tử giữa.
- [1382. Balance a Binary Search Tree](#p1382): duyệt inorder một BST lệch để lấy mảng đã sắp xếp, rồi dựng lại bằng chính bài này.
- [110. Balanced Binary Tree](#p0110): kiểm tra một cây có cân bằng không, đúng tiêu chí mà bài này phải đảm bảo.

### Bài liên quan (cùng tag)

- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Binary Search Tree, Binary Tree, Divide and Conquer, Tree)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (Array, Binary Tree, Divide and Conquer, Tree)
- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106) (Array, Binary Tree, Divide and Conquer, Tree)
- [109. Convert Sorted List to Binary Search Tree](#p0109) (Binary Search Tree, Binary Tree, Divide and Conquer, Tree)
- [654. Maximum Binary Tree](#p0654) (Array, Binary Tree, Divide and Conquer, Tree)
- [889. Construct Binary Tree from Preorder and Postorder Traversal](#p0889) (Array, Binary Tree, Divide and Conquer, Tree)

---

## <a id="p0109"></a>109. Convert Sorted List to Binary Search Tree

**Độ khó:** Trung bình · **Tag:** Linked List, Divide and Conquer, Tree, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0109-convert-sorted-list-to-binary-search-tree/) · **[▶ Xem hoạt hình](../../medium/0109-convert-sorted-list-to-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Giống [108. Convert Sorted Array to Binary Search Tree](#p0108): dựng một BST cân bằng về chiều cao từ các giá trị đã sắp xếp tăng dần. Khác ở chỗ dữ liệu đến dưới dạng **danh sách liên kết đơn**, không phải mảng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sortedListToBST(head: ListNode) → TreeNode`

```text
head = []
→ []

head = [-10, -3, 0, 5, 9]
→ [-3, -10, 5, null, null, 0, 9]

head = [1, 3]
→ [1, null, 3]
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.
- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Ở ví dụ thứ hai, cây có gốc `-3`, con trái `-10`, con phải 5 với hai con 0 và 9. Đọc cây theo thứ tự tăng dần được đúng danh sách `-10, -3, 0, 5, 9`, và hai cây con của gốc cao 1 và 2 nên cây cân bằng.

### Giới hạn

- Số nút của `head` nằm trong khoảng `[0, 2·10⁴]`
- `-10⁵ ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Vướng mắc:** lời giải [108. Convert Sorted Array to Binary Search Tree](#p0108) cần phần tử **ở giữa** của mỗi đoạn, mà danh sách liên kết không truy cập ngẫu nhiên được.
- **Cách 1, chép ra mảng:** đổ danh sách vào mảng rồi làm đúng [108. Convert Sorted Array to Binary Search Tree](#p0108). O(n) thời gian, nhưng tốn thêm O(n) bộ nhớ. Hoàn toàn chấp nhận được trong phỏng vấn, nhưng hãy thử tìm cách hay hơn.
- **Cách 2, tìm giữa bằng con trỏ nhanh/chậm:** với mỗi đoạn, cho một con trỏ đi 1 bước, một con trỏ đi 2 bước để tìm phần tử giữa. Mỗi tầng đệ quy tốn O(n) tổng cộng, có O(log n) tầng, nên O(n log n).
- **Câu hỏi then chốt:** ta có thực sự cần *tìm* phần tử giữa không? Duyệt **inorder** cây kết quả sẽ gặp các giá trị theo thứ tự tăng dần, tức là **đúng thứ tự của danh sách**. Vậy nếu ta **dựng cây theo thứ tự inorder** (trái, gốc, phải), thì mỗi lần cần tạo một nút gốc, phần tử tiếp theo của danh sách chính là giá trị của nút đó.
- Cụ thể: quyết định **hình dạng** cây bằng chỉ số vị trí (`mid = (lo + hi) // 2` như [108. Convert Sorted Array to Binary Search Tree](#p0108)), còn **giá trị** thì lấy tuần tự từ danh sách:
  1. dựng cây con trái cho vị trí `lo..mid-1`; việc này tiêu thụ đúng `mid - lo` nút danh sách;
  2. lúc này con trỏ đang đứng ở vị trí `mid`: tạo gốc từ nó và tiến con trỏ;
  3. dựng cây con phải cho vị trí `mid+1..hi`.
- Chỉ cần biết độ dài `n` trước (một lượt đếm). Danh sách được đọc đúng một lần từ đầu đến cuối, không bao giờ phải tìm kiếm.

### Kiến thức cần có trước

- Lời giải [108. Convert Sorted Array to Binary Search Tree](#p0108) (chọn phần tử giữa làm gốc).
- Duyệt inorder của BST cho dãy tăng dần ([94. Binary Tree Inorder Traversal](#p0094)).
- Danh sách liên kết và con trỏ duyệt ([21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021)).
- Biến dùng chung giữa các lời gọi đệ quy (`nonlocal` trong Python, closure trong JS/TS, trường của lớp trong C#).

### Ý tưởng và sơ đồ

Với danh sách `-10 → -3 → 0 → 5 → 9` (vị trí 0 đến 4). Thứ tự tạo nút đúng bằng thứ tự đọc danh sách:

```mermaid
sequenceDiagram
    participant B as build(lo, hi)
    participant C as con trỏ cur
    B->>B: build(0, 4), mid = 2: dựng trái trước
    B->>B: build(0, 1), mid = 0: trái rỗng
    C-->>B: đọc -10 (vị trí 0), tạo nút -10
    B->>B: build(1, 1) là con phải của -10
    C-->>B: đọc -3 (vị trí 1), tạo nút -3
    C-->>B: đọc 0 (vị trí 2), tạo gốc 0
    B->>B: build(3, 4), mid = 3: trái rỗng
    C-->>B: đọc 5 (vị trí 3), tạo nút 5
    C-->>B: đọc 9 (vị trí 4), con phải của 5
```

Hình dạng cây được quyết định bởi chỉ số, giá trị được điền theo inorder:

```mermaid
flowchart TD
    R["vị trí 2<br/>giá trị 0 (đọc thứ 3)"] --> L["vị trí 0<br/>-10 (đọc thứ 1)"]
    R --> RR["vị trí 3<br/>5 (đọc thứ 4)"]
    L --> LR["vị trí 1<br/>-3 (đọc thứ 2)"]
    RR --> RRR["vị trí 4<br/>9 (đọc thứ 5)"]
```

Kết quả `[0, -10, 5, null, -3, null, 9]`, giống hệt cây mà [108. Convert Sorted Array to Binary Search Tree](#p0108) dựng từ mảng tương ứng.

### Các bước giải

1. Đếm độ dài `n` của danh sách.
2. Đặt con trỏ chung `cur = head`.
3. `build(lo, hi)`: nếu `lo > hi` trả về rỗng; ngược lại tính `mid`, dựng `left = build(lo, mid - 1)`, tạo `root` từ `cur.val`, tiến `cur = cur.next`, gắn `root.left = left`, rồi `root.right = build(mid + 1, hi)`.
4. Trả về `build(0, n - 1)`.

### Độ phức tạp

- **Thời gian:** O(n): một lượt đếm và một lượt dựng, mỗi nút danh sách được đọc một lần.
- **Bộ nhớ:** O(log n) cho ngăn xếp đệ quy vì cây cân bằng (chưa kể cây kết quả).

### Sau bài này bạn nên biết

- Mẫu **mô phỏng inorder**: khi dữ liệu đến tuần tự theo đúng thứ tự inorder, hãy dựng cây theo inorder và "tiêu thụ" dữ liệu bằng một con trỏ chung, thay vì đi tìm phần tử giữa.
- Tách **hình dạng** (quyết định bằng chỉ số) khỏi **giá trị** (đọc tuần tự) là một cách nghĩ mạnh.
- Thứ tự trong thân hàm là bắt buộc: phải dựng cây con trái **trước** khi đọc giá trị gốc. Đảo thứ tự là sai giá trị toàn bộ.
- Nhớ trường hợp danh sách rỗng: trả về cây rỗng.

### Bài nâng cao gợi ý

- [108. Convert Sorted Array to Binary Search Tree](#p0108): bản mảng, nên làm trước.
- [876. Middle of the Linked List](02-hai-con-tro.md#p0876): kỹ thuật con trỏ nhanh/chậm dùng trong cách 2.
- [114. Flatten Binary Tree to Linked List](#p0114): chiều ngược lại, biến một cây thành dạng danh sách theo thứ tự preorder.
- [1382. Balance a Binary Search Tree](#p1382): lấy dãy inorder của một BST rồi dựng lại cây cân bằng.

### Bài liên quan (cùng tag)

- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Binary Search Tree, Binary Tree, Divide and Conquer, Tree)
- [1382. Balance a Binary Search Tree](#p1382) (Binary Search Tree, Binary Tree, Divide and Conquer, Tree)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Binary Search Tree, Binary Tree, Divide and Conquer, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Binary Search Tree, Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Tree)

---

## <a id="p0110"></a>110. Balanced Binary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/balanced-binary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0110-balanced-binary-tree/) · **[▶ Xem hoạt hình](../../easy/0110-balanced-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân, kiểm tra cây có **cân bằng về chiều cao** không: tại **mọi** nút, chiều cao cây con trái và cây con phải chênh nhau không quá 1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isBalanced(root: TreeNode) → bool`

```text
root = [3, 9, 20, null, null, 15, 7]
→ true

root = [1, 2, 2, 3, 3, null, null, 4, 4]
→ false

root = []
→ true
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, cây con trái của gốc có đường `2 → 3 → 4` nên cao 3, còn cây con phải chỉ có một nút 2 nên cao 1. Hai bên chênh nhau 2, vượt mức cho phép, nên kết quả là `false`. Ở ví dụ đầu, hai bên cao 1 và 2 nên vẫn cân bằng.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 5000]`
- `-10⁴ ≤ Node.val ≤ 10⁴`

### Cách nghĩ

- **Cách ngây thơ (từ trên xuống):** tại mỗi nút, gọi hàm tính chiều cao ([104. Maximum Depth of Binary Tree](#p0104)) cho hai cây con, so sánh, rồi kiểm tra tiếp hai con. Đúng, nhưng chiều cao của một nút sâu bị tính lại ở **mọi tổ tiên** của nó. Với cây dạng chuỗi, tổng chi phí là O(n²).
- **Cạm bẫy:** chỉ kiểm tra ở gốc là không đủ. Cây `[1, 2, 2, 3, null, null, 3, 4, null, null, 4]` có hai cây con của gốc cao bằng nhau, nhưng hai nút `2` bên dưới lại lệch 2 tầng.
- **Câu hỏi then chốt:** để kiểm tra một nút, ta cần gì? Chỉ cần **chiều cao hai cây con**. Và để tính chiều cao của nút, ta cũng chỉ cần đúng hai con số đó. Vậy hãy làm cả hai việc **cùng một lúc, từ dưới lên** (hậu thứ tự): khi xử lý một nút, chiều cao hai con đã có sẵn; kiểm tra điều kiện cân bằng, rồi tính `1 + max(trái, phải)` cho nút cha dùng.
- Ngay khi một nút vi phạm, cả cây không cân bằng: dừng luôn, không cần duyệt tiếp.
- Bản đệ quy thường gặp trả về `-1` như tín hiệu "đã lệch" để lan ngược lên. Lời giải trong kho dùng **ngăn xếp** thay cho đệ quy (cây có thể là chuỗi 5000 nút): mỗi nút được đẩy hai lần, lần đầu để mở các con, lần sau để "hoàn tất" khi các con đã có chiều cao; chiều cao được lưu trong một bảng băm nút → chiều cao.

### Kiến thức cần có trước

- Tính chiều cao cây bằng hậu thứ tự ([104. Maximum Depth of Binary Tree](#p0104)).
- Duyệt hậu thứ tự bằng ngăn xếp có cờ "đã xử lý con".
- Bảng băm với khóa là đối tượng nút.

### Ý tưởng và sơ đồ

Phản ví dụ `[1, 2, 2, 3, null, null, 3, 4, null, null, 4]`, chiều cao tính từ dưới lên:

```mermaid
flowchart TD
    N1["1<br/>trái 3, phải 3: lệch 0"] --> A2["2<br/>trái 2, phải 0: lệch 2 ✗"]
    N1 --> B2["2<br/>trái 0, phải 2: lệch 2 ✗"]
    A2 --> A3["3<br/>cao 2"]
    B2 --> B3["3<br/>cao 2"]
    A3 --> A4["4<br/>cao 1"]
    B3 --> B4["4<br/>cao 1"]
```

Gốc trông cân bằng, nhưng thuật toán hậu thứ tự phát hiện nút `2` bên trái lệch **trước khi** lên tới gốc, và dừng ngay.

Mỗi phần tử trên ngăn xếp được xử lý như sau:

```mermaid
flowchart TD
    P["Lấy (node, đã xong con?)"] --> Z{"node rỗng?"}
    Z -- "Có" --> SK["Bỏ qua (chiều cao 0)"]
    Z -- "Không" --> D{"Đã xong con?"}
    D -- "Chưa" --> PU["Đẩy (node, rồi)<br/>rồi đẩy hai con (chưa)"]
    D -- "Rồi" --> H["l, r = chiều cao hai con"]
    H --> Q{"|l - r| > 1?"}
    Q -- "Có" --> F(["Không cân bằng"])
    Q -- "Không" --> S["height[node] = 1 + max(l, r)"]
```

### Các bước giải

1. Đẩy `(root, chưa)`; quy ước cây rỗng cao 0.
2. Lấy một phần tử; bỏ qua nếu nút rỗng.
3. Nếu chưa xử lý con: đẩy lại `(node, rồi)`, sau đó đẩy hai con với cờ `chưa`.
4. Nếu đã xử lý con: đọc chiều cao `l`, `r` của hai con. Nếu `|l - r| > 1` trả về sai; ngược lại lưu `height[node] = 1 + max(l, r)`.
5. Ngăn xếp rỗng thì trả về đúng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được mở và hoàn tất đúng một lần.
- **Bộ nhớ:** O(n) cho bảng chiều cao và ngăn xếp (bản đệ quy dùng O(h)).

### Sau bài này bạn nên biết

- Mẫu **"tính và kiểm tra trong cùng một lượt hậu thứ tự"**: khi kiểm tra ở một nút cần thông tin tổng hợp từ cây con, hãy để cây con trả thông tin đó lên thay vì tính lại từ trên xuống. O(n²) thành O(n).
- Dùng giá trị đặc biệt (như `-1`) hoặc dừng sớm để báo "đã thất bại" lan ngược lên mà không cần thêm biến.
- "Cân bằng" là điều kiện tại **mọi** nút, không chỉ ở gốc.
- Khi khử đệ quy hậu thứ tự, cờ "đã xử lý con" (mỗi nút vào ngăn xếp hai lần) là cách đơn giản nhất.

### Bài nâng cao gợi ý

- [543. Diameter of Binary Tree](#p0543): cùng một lượt hậu thứ tự, nhưng gộp chiều cao hai con thành đường đi dài nhất qua nút.
- [124. Binary Tree Maximum Path Sum](#p0124): hậu thứ tự trả về "giá trị tốt nhất đi xuống một nhánh", đồng thời cập nhật đáp án toàn cục tại mỗi nút.
- [108. Convert Sorted Array to Binary Search Tree](#p0108): dựng một cây chắc chắn cân bằng bằng cách chọn phần tử giữa.
- [1382. Balance a Binary Search Tree](#p1382): biến một BST lệch thành cây cân bằng.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0111"></a>111. Minimum Depth of Binary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-depth-of-binary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0111-minimum-depth-of-binary-tree/) · **[▶ Xem hoạt hình](../../easy/0111-minimum-depth-of-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân, tìm số nút trên đường đi **ngắn nhất** từ gốc xuống một **lá** (nút không có con nào). Cây rỗng có độ sâu 0.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDepth(root: TreeNode) → int`

```text
root = [3, 9, 20, null, null, 15, 7]
→ 2

root = [2, null, 3, null, 4, null, 5, null, 6]
→ 5

root = []
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Nút 9 là lá và nằm ngay dưới gốc, nên đường `3 → 9` có 2 nút, ngắn nhất. Ở ví dụ thứ hai, cây là một chuỗi thẳng `2 → 3 → 4 → 5 → 6`; lá duy nhất là 6 nên độ sâu là 5, dù các nút phía trên đều thiếu con trái.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁵]`
- `-1000 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Phản xạ đầu tiên:** bài [104. Maximum Depth of Binary Tree](#p0104) tính độ sâu lớn nhất bằng `1 + max(trái, phải)`, vậy đổi `max` thành `min` là xong? **Sai.** Với cây `[1, 2]`, nút gốc có con trái nhưng không có con phải. Công thức `1 + min(1, 0)` cho ra 1, trong khi gốc **không phải lá**, đường đi ngắn nhất phải đi xuống tới nút 2, đáp án là 2.
- Lỗi nằm ở chỗ coi "nhánh rỗng" như "một lá ở độ sâu 0". Nếu dùng DFS, phải xử lý riêng: nút chỉ có một con thì chỉ được đi theo con đó.
- **Đặt câu hỏi đúng:** ta muốn lá *gần gốc nhất*. "Gần nhất" là từ khóa của **BFS**: duyệt theo từng tầng, tầng 1 rồi tầng 2... Lá đầu tiên ta gặp chắc chắn nằm ở tầng nông nhất, nên có thể **dừng ngay**, không cần xem phần còn lại của cây.
- So với DFS phải đi hết mọi nhánh, BFS có lợi rõ khi cây lệch: một nhánh rất sâu bên trái và một lá ngay tầng 2 bên phải, BFS chỉ cần xem vài nút.

### Kiến thức cần có trước

- Cấu trúc cây nhị phân, khái niệm lá, độ sâu.
- Hàng đợi (queue) và duyệt theo tầng (BFS).
- Bài [104. Maximum Depth of Binary Tree](#p0104) (độ sâu lớn nhất) để thấy sự khác biệt giữa `max` và `min`.

### Ý tưởng và sơ đồ

Cái bẫy của công thức `1 + min(...)` trên cây `[1, 2]`:

```mermaid
flowchart TD
    A["1<br/>có con trái, không phải lá"] --> B["2<br/>lá, độ sâu 2"]
    A -.-> N["(rỗng)<br/>không phải lá!"]
    W["Công thức sai: 1 + min(1, 0) = 1"] --- A
    R(["Đúng: chỉ đi theo con tồn tại → 2"])
    B --> R
```

BFS trên cây `[3, 9, 20, null, null, 15, 7]`: xử lý xong tầng 1, sang tầng 2 thì gặp nút 9 là lá, dừng luôn mà không cần đụng tới 15 và 7.

```mermaid
flowchart LR
    L1["Tầng 1: [3]<br/>3 có con → đưa 9, 20 vào hàng đợi"] --> L2["Tầng 2: [9, 20]<br/>9 không có con → là lá"]
    L2 --> R(["Trả về 2<br/>15, 7 không cần xét"])
```

Điểm mấu chốt: xử lý **hết một tầng** rồi mới tăng `depth`, bằng cách ghi nhớ kích thước hàng đợi lúc bắt đầu tầng.

### Các bước giải

1. Nếu cây rỗng, trả về 0.
2. Đưa gốc vào hàng đợi, `depth = 1`.
3. Lặp: lấy ra đúng số nút của tầng hiện tại. Với mỗi nút, nếu không có con nào thì trả về `depth`; ngược lại đưa các con khác rỗng vào hàng đợi.
4. Hết tầng thì tăng `depth` và tiếp tục.

### Độ phức tạp

- **Thời gian:** O(n) trong trường hợp xấu nhất, nhưng thường ít hơn nhiều vì dừng ở lá đầu tiên.
- **Bộ nhớ:** O(w), với w là số nút của tầng rộng nhất nằm trong hàng đợi.

### Sau bài này bạn nên biết

- **BFS tìm cái gần nhất:** khi đề hỏi "ngắn nhất", "gần nhất", "ít bước nhất" trên cấu trúc không có trọng số, hãy nghĩ tới BFS và khả năng dừng sớm.
- Định nghĩa **lá** phải đọc kỹ: nút có một con không phải lá. Đây là lỗi kinh điển khi chép công thức từ bài độ sâu lớn nhất.
- Mẫu duyệt theo tầng: chụp `len(queue)` ở đầu mỗi tầng để biết khi nào tầng kết thúc.
- Nếu muốn dùng DFS: `min` chỉ lấy trên các con tồn tại; nút có một con thì độ sâu là `1 + độ sâu của con đó`.

### Bài nâng cao gợi ý

- [102. Binary Tree Level Order Traversal](#p0102): duyệt theo tầng đầy đủ, nền tảng của kỹ thuật BFS dùng ở bài này.
- [112. Path Sum](#p0112): cũng là đường từ gốc tới lá, nhưng điều kiện là tổng giá trị thay vì độ dài.
- [199. Binary Tree Right Side View](#p0199): BFS theo tầng, lấy nút cuối cùng của mỗi tầng.
- [752. Open the Lock](14-do-thi-bfs-dfs.md#p0752): cùng tư duy "BFS dừng ở lần đầu chạm đích", nhưng trên đồ thị trạng thái.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [117. Populating Next Right Pointers in Each Node II](#p0117) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0112"></a>112. Path Sum

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/path-sum/) · [Lời giải 4 ngôn ngữ](../../easy/0112-path-sum/) · **[▶ Xem hoạt hình](../../easy/0112-path-sum/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân và một số nguyên đích, hỏi có tồn tại đường đi nào **từ gốc xuống một lá** mà tổng các giá trị trên đường bằng đúng số đích hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `hasPathSum(root: TreeNode, targetSum: int) → bool`

```text
root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1]
targetSum = 22
→ true

root = [1, 2, 3], targetSum = 5
→ false

root = [], targetSum = 0
→ false
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Đường `5 → 4 → 11 → 2` đi từ gốc tới một lá và có tổng `5 + 4 + 11 + 2 = 22`, nên kết quả là `true`. Ở ví dụ thứ hai, hai đường từ gốc tới lá có tổng `1 + 2 = 3` và `1 + 3 = 4`, không đường nào bằng 5.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 5000]`
- `-1000 ≤ Node.val ≤ 1000`
- `-1000 ≤ targetSum ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đường từ gốc tới lá, cộng tổng từng đường rồi so sánh. Mỗi đường phải cộng lại từ đầu, tốn thêm công O(h) cho mỗi lá.
- **Quan sát:** đi từ gốc xuống, tổng của đường chỉ thay đổi đúng một chỗ mỗi bước: cộng thêm giá trị nút mới. Vậy thay vì nhớ cả đường, ta chỉ cần mang theo **một con số**: "còn thiếu bao nhiêu nữa". Mỗi nút trừ giá trị của mình rồi chuyển phần còn thiếu xuống cho con.
- Tại lá, câu hỏi trở thành: phần còn thiếu có bằng 0 không?
- **Không được cắt tỉa sớm:** giá trị có thể âm, nên dù tổng tạm thời đã vượt đích, đi xuống tiếp vẫn có thể quay về đúng đích.
- **Phải dừng ở lá:** nếu gốc có giá trị bằng đích nhưng vẫn còn con, gốc một mình **không** phải là đường hợp lệ.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu (DFS), đệ quy hoặc dùng ngăn xếp.
- Khái niệm lá: nút không có con trái lẫn con phải (xem thêm [111. Minimum Depth of Binary Tree](#p0111)).

### Ý tưởng và sơ đồ

Trên cây mẫu với đích 22, mỗi nút nhận "phần còn thiếu" từ cha và trừ đi giá trị của mình:

```mermaid
flowchart TD
    A["5<br/>còn thiếu 22 → 17"] --> B["4<br/>17 → 13"]
    A --> C["8<br/>17 → 9"]
    B --> D["11<br/>13 → 2"]
    D --> E["7 (lá)<br/>2 → -5 ✗"]
    D --> F["2 (lá)<br/>2 → 0 ✓"]
    C --> G["13 (lá)<br/>9 → -4 ✗"]
    C --> H["4<br/>9 → 5"]
    H --> I["1 (lá)<br/>5 → 4 ✗"]
```

Quyết định tại mỗi nút:

```mermaid
flowchart TD
    P["Lấy (nút, còn thiếu) từ ngăn xếp"] --> S["còn thiếu -= nút.val"]
    S --> Q{"Nút là lá?"}
    Q -- "Có" --> Z{"còn thiếu == 0?"}
    Z -- "Có" --> T(["Trả về true"])
    Z -- "Không" --> P
    Q -- "Không" --> C["Đẩy các con với phần còn thiếu mới"] --> P
```

Dùng ngăn xếp tường minh thay cho đệ quy giúp tránh tràn ngăn xếp khi cây bị lệch thành một chuỗi dài.

### Các bước giải

1. Cây rỗng thì trả về `false` (không có đường nào, kể cả khi đích là 0).
2. Đẩy `(gốc, targetSum)` vào ngăn xếp.
3. Lấy ra `(nút, còn thiếu)`, trừ `nút.val`.
4. Nếu nút là lá và phần còn thiếu bằng 0, trả về `true`.
5. Ngược lại, đẩy từng con khác rỗng kèm phần còn thiếu mới.
6. Ngăn xếp rỗng mà chưa tìm thấy thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được xét nhiều nhất một lần.
- **Bộ nhớ:** O(h) tới O(n) cho ngăn xếp, h là chiều cao cây.

### Sau bài này bạn nên biết

- Mẫu **"mang trạng thái xuống"**: thông tin phụ thuộc vào đường đi từ gốc (tổng, khoảng giá trị như [98. Validate Binary Search Tree](#p0098)) được truyền từ cha sang con, không cần nhớ cả đường.
- Đổi "tổng đã đi" thành "phần còn thiếu" giúp điều kiện kết thúc gọn: so với 0.
- Bẫy hay gặp: cây rỗng với đích 0 vẫn là `false`; nút một con không phải lá; giá trị âm làm mất khả năng cắt tỉa.

### Bài nâng cao gợi ý

- [113. Path Sum II](#p0113): cùng bài nhưng phải trả về mọi đường thỏa mãn, cần thêm kỹ thuật quay lui.
- [437. Path Sum III](#p0437): đường không bắt buộc bắt đầu ở gốc và kết thúc ở lá; dùng tổng tiền tố với bảng băm.
- [129. Sum Root to Leaf Numbers](#p0129): cũng mang giá trị từ gốc xuống lá, nhưng ghép chữ số thay vì cộng.
- [124. Binary Tree Maximum Path Sum](#p0124): đường đi bất kỳ trong cây với tổng lớn nhất, phải kết hợp thông tin từ hai con đi lên.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [117. Populating Next Right Pointers in Each Node II](#p0117) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0113"></a>113. Path Sum II

**Độ khó:** Trung bình · **Tag:** Backtracking, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/path-sum-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0113-path-sum-ii/) · **[▶ Xem hoạt hình](../../medium/0113-path-sum-ii/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân và một số đích. **Liệt kê tất cả** các đường đi từ gốc tới một lá (nút không có con) mà tổng giá trị các nút trên đường bằng đích. Mỗi đường ghi lại dãy giá trị từ gốc xuống; thứ tự giữa các đường không quan trọng. (Bài [112. Path Sum](#p0112) chỉ hỏi có đường như vậy hay không.)

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pathSum(root: TreeNode, targetSum: int) → int[][]`

```text
root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1]
targetSum = 22
→ [[5, 4, 11, 2], [5, 8, 4, 5]]

root = [1, 2, 3], targetSum = 5
→ []

root = [1, 2], targetSum = 0
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Có hai đường từ gốc tới lá đạt tổng 22 là `5 + 4 + 11 + 2` và `5 + 8 + 4 + 5`. Các đường còn lại không đạt: `5 + 4 + 11 + 7 = 27`, `5 + 8 + 13 = 26` và `5 + 8 + 4 + 1 = 18`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 5000]`
- `-1000 ≤ Node.val ≤ 1000`
- `-1000 ≤ targetSum ≤ 1000`

### Cách nghĩ

- **Xuất phát từ [112. Path Sum](#p0112):** ta đã biết cách mang "phần còn thiếu" xuống từng nút. Khác biệt duy nhất: bây giờ phải nhớ được **cả đường**, để khi tới một lá hợp lệ thì có cái mà ghi lại.
- **Cách ngây thơ:** mỗi lần đi xuống con, tạo một danh sách mới bằng cách sao chép đường của cha rồi thêm nút con. Đúng, nhưng mỗi nút tốn O(h) để sao chép, kể cả những đường chẳng bao giờ thành đáp án.
- **Quan sát then chốt:** tại một thời điểm, DFS chỉ đứng ở **một** nút, và đường từ gốc tới nút đó chính là "ngăn xếp" các nút đang mở. Vậy chỉ cần **một danh sách dùng chung**: vào nút thì thêm, rời nút thì bỏ ra. Đây chính là mẫu **quay lui** (chọn → khám phá → hoàn tác) quen thuộc ở chương Quay lui, chỉ khác là "không gian lựa chọn" là cây có sẵn.
- **Bẫy:** khi gặp lá hợp lệ phải lưu một **bản sao** của danh sách. Nếu lưu chính danh sách, các bước `pop` sau đó sẽ làm nó rỗng dần và mọi đáp án đều sai.

### Kiến thức cần có trước

- Bài [112. Path Sum](#p0112): mang phần còn thiếu xuống lá.
- Mẫu quay lui với danh sách dùng chung, ví dụ [39. Combination Sum](09-quay-lui.md#p0039) hoặc [46. Permutations](09-quay-lui.md#p0046).
- Sự khác nhau giữa tham chiếu và bản sao của danh sách.

### Ý tưởng và sơ đồ

Trạng thái của danh sách `path` khi DFS đi qua nhánh trái của cây mẫu (đích 22):

```mermaid
flowchart TD
    A["vào 5: path = [5]"] --> B["vào 4: path = [5, 4]"]
    B --> C["vào 11: path = [5, 4, 11]"]
    C --> D["vào 7 (lá): [5, 4, 11, 7]<br/>tổng 27 ✗ → bỏ 7"]
    D --> E["vào 2 (lá): [5, 4, 11, 2]<br/>tổng 22 ✓ → lưu BẢN SAO"]
    E --> F["bỏ 2, bỏ 11, bỏ 4<br/>path = [5]"]
    F --> G["sang nhánh 8 ..."]
```

Vòng đời của một nút trong DFS quay lui:

```mermaid
stateDiagram-v2
    [*] --> Chon: path.append(val), need -= val
    Chon --> KiemTraLa
    KiemTraLa --> LuuDapAn: là lá và need == 0
    KiemTraLa --> KhamPhaCon: không phải lá
    LuuDapAn --> HoanTac
    KhamPhaCon --> HoanTac: đã xong cả hai con
    KiemTraLa --> HoanTac: là lá nhưng need khác 0
    HoanTac --> [*]: path.pop()
```

Vì `need` là một số nguyên truyền theo tham số, nó tự "hoàn tác" khi hàm trả về; chỉ danh sách dùng chung mới cần `pop` thủ công.

### Các bước giải

1. Khởi tạo `result` rỗng và `path` rỗng.
2. `dfs(nút, need)`: nếu nút rỗng thì thoát.
3. Thêm `nút.val` vào `path`, trừ vào `need`.
4. Nếu là lá và `need == 0`, thêm bản sao của `path` vào `result`; nếu không phải lá, gọi `dfs` cho con trái và con phải.
5. Bỏ phần tử cuối của `path` trước khi trả về.
6. Gọi `dfs(gốc, targetSum)` và trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n · h) trong trường hợp xấu nhất: mỗi nút thăm một lần, mỗi đáp án tốn O(h) để sao chép.
- **Bộ nhớ:** O(h) cho đệ quy và `path`, chưa tính kết quả trả về.

### Sau bài này bạn nên biết

- **Quay lui trên cây:** một danh sách dùng chung + "thêm khi vào, bỏ khi ra" luôn phản ánh đúng đường từ gốc tới nút hiện tại.
- **Lưu bản sao, không lưu tham chiếu** khi ghi nhận đáp án từ cấu trúc đang thay đổi.
- Biến kiểu giá trị truyền qua tham số tự hoàn tác; cấu trúc dùng chung thì phải hoàn tác bằng tay.
- Cây có thể là một chuỗi dài vài nghìn nút: Python cần nâng giới hạn đệ quy, hoặc chuyển sang ngăn xếp tường minh.

### Bài nâng cao gợi ý

- [257. Binary Tree Paths](#p0257): liệt kê mọi đường gốc tới lá, cùng khung quay lui nhưng không có điều kiện tổng.
- [437. Path Sum III](#p0437): đường có thể bắt đầu và kết thúc ở bất kỳ đâu theo chiều đi xuống; cần tổng tiền tố.
- [129. Sum Root to Leaf Numbers](#p0129): mang giá trị xuống lá rồi cộng dồn, luyện cùng mẫu "trạng thái theo đường đi".
- [40. Combination Sum II](09-quay-lui.md#p0040): quay lui với tổng đích trên mảng, cùng tinh thần chọn → khám phá → hoàn tác.

### Bài liên quan (cùng tag)

- [257. Binary Tree Paths](#p0257) (Backtracking, Binary Tree, Depth-First Search, Tree)
- [988. Smallest String Starting From Leaf](#p0988) (Backtracking, Binary Tree, Depth-First Search, Tree)
- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Backtracking, Binary Tree, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0114"></a>114. Flatten Binary Tree to Linked List

**Độ khó:** Trung bình · **Tag:** Linked List, Stack, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/) · [Lời giải 4 ngôn ngữ](../../medium/0114-flatten-binary-tree-to-linked-list/) · **[▶ Xem hoạt hình](../../medium/0114-flatten-binary-tree-to-linked-list/animation.html)**

### Bài toán hỏi gì

Biến một cây nhị phân thành một "danh sách liên kết" ngay tại chỗ: các nút xếp theo thứ tự duyệt **tiền thứ tự** (preorder), mỗi nút chỉ còn con phải trỏ tới nút kế tiếp, con trái luôn là `null`. Hàm không trả về gì.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `flatten(root: TreeNode)`

```text
root = [1, 2, 5, 3, 4, null, 6]
→ root = [1, null, 2, null, 3, null, 4, null, 5, null, 6]

root = []
→ root = []

root = [0]
→ root = [0]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Hàm sửa dữ liệu tại chỗ; ví dụ ghi trạng thái sau khi gọi hàm.

### Giải thích ví dụ

Duyệt tiền thứ tự cây này cho dãy `1, 2, 3, 4, 5, 6`: gốc 1, rồi cả nhánh trái 2, 3, 4, rồi nhánh phải 5, 6. Sau khi biến đổi, mỗi nút chỉ còn con phải là nút kế tiếp trong dãy, nên giữa các số trong kết quả đều có `null`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 2000]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Ngây thơ:** duyệt preorder, cất các nút vào một mảng, rồi nối `arr[i].right = arr[i+1]`, `arr[i].left = null`. Đúng, O(n) thời gian nhưng tốn O(n) bộ nhớ, và chưa thật sự "tại chỗ".
- **Đặt câu hỏi đúng:** trong preorder, sau nút `X` là toàn bộ cây con trái của `X`, rồi mới tới cây con phải. Vậy **nút cuối cùng** của cây con trái (theo preorder) là nút nào? Đó là nút **phải nhất** của cây con trái: cứ đi `right` mãi cho tới khi hết.
- Nút phải nhất đó chính là chỗ cây con phải cũ cần được "treo" vào. Chỉ cần ba phép gán là cắt-ghép xong một nút:
  1. `tail.right = X.right` (treo cây con phải vào đuôi cây con trái),
  2. `X.right = X.left` (chuyển cây con trái sang bên phải),
  3. `X.left = null`.
- Sau đó bước sang `X.right` và lặp lại. Không cần ngăn xếp hay đệ quy: đây là cùng ý tưởng với **duyệt Morris**, mượn các con trỏ `right` đang rảnh để khỏi phải nhớ đường về.
- Vì sao đủ nhanh? Mỗi lần tìm `tail` ta đi dọc các cạnh phải của một cây con trái. Sau khi ghép, các cạnh đó đã nằm trên phần chuỗi hoàn chỉnh, nên không bị đi lại bởi lần tìm khác. Tổng cộng O(n).

### Kiến thức cần có trước

- Ba kiểu duyệt cây, đặc biệt là preorder (gốc, trái, phải).
- Duyệt cây bằng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094)) để hiểu bản "ngây thơ" có ngăn xếp.
- Thao tác nối, cắt con trỏ trên danh sách liên kết ([21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021)).

### Ý tưởng và sơ đồ

Cây `[1, 2, 5, 3, 4, null, 6]`. Ở nút `1`, cây con trái là `2 (3, 4)`, nút phải nhất là `4`:

```mermaid
flowchart LR
    subgraph T0["Trước"]
        A1["1"] -- "trái" --> A2["2"]
        A1 -- "phải" --> A5["5"]
        A2 -- "trái" --> A3["3"]
        A2 -- "phải" --> A4["4"]
        A5 -- "phải" --> A6["6"]
    end
    subgraph T1["Sau khi xử lý nút 1"]
        B1["1"] -- "phải" --> B2["2"]
        B2 -- "trái" --> B3["3"]
        B2 -- "phải" --> B4["4"]
        B4 -- "phải" --> B5["5"]
        B5 -- "phải" --> B6["6"]
    end
    T0 --> T1
```

Tiếp theo xử lý nút `2`: nút phải nhất của cây con trái là `3`, treo `4 → 5 → 6` vào `3`. Cuối cùng được chuỗi `1 → 2 → 3 → 4 → 5 → 6`, đúng thứ tự preorder.

Quyết định ở mỗi nút:

```mermaid
flowchart TD
    S["node = root"] --> Q0{"node rỗng?"}
    Q0 -- "Có" --> D(["Xong"])
    Q0 -- "Không" --> Q1{"node.left tồn tại?"}
    Q1 -- "Không" --> NX["node = node.right"]
    Q1 -- "Có" --> F["tail = nút phải nhất<br/>của node.left"]
    F --> G["tail.right = node.right<br/>node.right = node.left<br/>node.left = null"]
    G --> NX
    NX --> Q0
```

### Các bước giải

1. Đặt `node = root`.
2. Khi `node` khác rỗng:
   - Nếu `node.left` tồn tại: đi từ `node.left` theo `right` tới nút cuối `tail`; gán `tail.right = node.right`, `node.right = node.left`, `node.left = null`.
   - Gán `node = node.right`.
3. Kết thúc, cây đã thành chuỗi theo preorder.

### Độ phức tạp

- **Thời gian:** O(n), mỗi cạnh phải được đi qua khi tìm `tail` không quá một lần.
- **Bộ nhớ:** O(1) thêm, chỉ vài con trỏ.

### Sau bài này bạn nên biết

- "Phần tử cuối cùng của cây con trái theo preorder" là **nút phải nhất** của nó. Câu hỏi "ai đứng ngay trước/ngay sau trong thứ tự duyệt?" là chìa khóa của mọi biến thể Morris.
- Sửa cây tại chỗ thường là **cắt-ghép con trỏ** theo đúng thứ tự: lưu con trỏ sẽ bị ghi đè trước (ở đây `node.right` được treo vào `tail` trước khi bị thay).
- Đừng quên `node.left = null`; quên dòng này cây vẫn "trông" đúng khi đi theo `right` nhưng sai đề.
- Có cách đệ quy ngược (duyệt phải, trái, gốc và nối vào nút vừa xử lý), gọn nhưng tốn O(h) ngăn xếp.

### Bài nâng cao gợi ý

- [144. Binary Tree Preorder Traversal](#p0144): duyệt preorder thuần, nên làm trước để nắm thứ tự mà bài này dựng lại.
- [116. Populating Next Right Pointers in Each Node](#p0116): một kiểu "nối thêm con trỏ" khác trên cây, dùng chính các liên kết vừa tạo để đi tiếp.
- [430. Flatten a Multilevel Doubly Linked List](06-danh-sach-lien-ket.md#p0430): làm phẳng cấu trúc nhiều tầng, cùng tinh thần treo phần còn lại vào đuôi nhánh con.
- [897. Increasing Order Search Tree](#p0897): dựng lại cây thành chuỗi chỉ có con phải, nhưng theo thứ tự in-order.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Stack, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Depth-First Search, Linked List, Tree)
- [117. Populating Next Right Pointers in Each Node II](#p0117) (Binary Tree, Depth-First Search, Linked List, Tree)
- [144. Binary Tree Preorder Traversal](#p0144) (Binary Tree, Depth-First Search, Stack, Tree)
- [145. Binary Tree Postorder Traversal](#p0145) (Binary Tree, Depth-First Search, Stack, Tree)
- [897. Increasing Order Search Tree](#p0897) (Binary Tree, Depth-First Search, Stack, Tree)

---

## <a id="p0116"></a>116. Populating Next Right Pointers in Each Node

**Độ khó:** Trung bình · **Tag:** Linked List, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/populating-next-right-pointers-in-each-node/) · [Lời giải 4 ngôn ngữ](../../medium/0116-populating-next-right-pointers-in-each-node/) · **[▶ Xem hoạt hình](../../medium/0116-populating-next-right-pointers-in-each-node/animation.html)**

### Bài toán hỏi gì

Cây nhị phân **hoàn hảo** (mọi tầng đều đầy) có thêm con trỏ `next` ở mỗi nút. Hãy cho `next` của mỗi nút trỏ tới nút ngay bên phải nó trên cùng tầng; nút cuối tầng trỏ tới `null`. Trả về gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `connect(root: TreeLinkNode) → TreeLinkNode`

```text
root = [1, 2, 3, 4, 5, 6, 7]
→ [1, "#", 2, 3, "#", 4, 5, 6, 7, "#"]

root = []
→ []

root = [1]
→ [1, "#"]
```

- Cây được viết theo từng tầng; ở kết quả, `#` đánh dấu cuối mỗi tầng (nơi `next` là `null`).

### Giải thích ví dụ

Ở tầng hai, `next` của 2 trỏ tới 3. Ở tầng ba, `4 → 5 → 6 → 7`, trong đó 5 và 6 khác cha nhưng vẫn kề nhau nên cũng được nối. Các nút 1, 3 và 7 ở cuối tầng trỏ tới `null`, được ghi là `#`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 2¹² - 1]`
- `-1000 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** duyệt theo tầng (BFS) bằng hàng đợi, trong mỗi tầng nối các nút liên tiếp. Đúng, O(n) thời gian, nhưng hàng đợi giữ cả một tầng, tới O(n) bộ nhớ.
- **Quan sát then chốt:** khi một tầng đã được nối xong bằng `next`, tầng đó **chính là một danh sách liên kết**. Ta có thể đi ngang qua nó mà không cần hàng đợi, và từ mỗi nút cha nhìn xuống hai con để nối tầng dưới.
- Vì cây hoàn hảo, mọi nút cha (trừ tầng lá) đều có đủ hai con, nên chỉ có **hai loại** liên kết cần tạo:
  - trong cùng một cha: `cha.left.next = cha.right`;
  - giữa hai cha kề nhau: `cha.right.next = cha.next.left`.
- Loại thứ hai là chỗ BFS "tự nhiên" phải nhờ hàng đợi; ở đây ta có nó miễn phí qua `cha.next`, thứ vừa được tạo ở vòng trước. Tức là **dùng kết quả của tầng trên để xây tầng dưới**.

### Kiến thức cần có trước

- Duyệt cây theo tầng (BFS) và cách đánh số tầng.
- Đi dọc một danh sách liên kết bằng con trỏ `next` ([21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021)).
- Khái niệm cây nhị phân hoàn hảo: tầng `k` có đúng `2^k` nút.

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, 4, 5, 6, 7]`. Đang đứng ở tầng `2 → 3` (đã nối), ta nối tầng dưới:

```mermaid
flowchart LR
    P2["2"] -- "next" --> P3["3"]
    C4["4"] -- "next (cùng cha 2)" --> C5["5"]
    C5 -- "next (2.next.left)" --> C6["6"]
    C6 -- "next (cùng cha 3)" --> C7["7"]
    C7 -- "next" --> NUL["null"]
    P2 -.-> C4
    P2 -.-> C5
    P3 -.-> C6
    P3 -.-> C7
```

Hai vòng lặp lồng nhau: vòng ngoài đi xuống theo `leftmost`, vòng trong đi ngang theo `next`:

```mermaid
flowchart TD
    S["leftmost = root"] --> Q{"leftmost.left tồn tại?"}
    Q -- "Không (đã tới tầng lá)" --> R(["Trả về root"])
    Q -- "Có" --> H["head = leftmost"]
    H --> L1["head.left.next = head.right"]
    L1 --> Q2{"head.next tồn tại?"}
    Q2 -- "Có" --> L2["head.right.next = head.next.left"]
    Q2 -- "Không" --> MV
    L2 --> MV["head = head.next"]
    MV --> Q3{"head rỗng?"}
    Q3 -- "Không" --> L1
    Q3 -- "Có" --> DN["leftmost = leftmost.left"]
    DN --> Q
```

### Các bước giải

1. `leftmost = root`.
2. Khi `leftmost` còn con trái:
   - Đi `head` từ `leftmost` theo `next`; với mỗi `head`: nối `head.left.next = head.right`, và nếu có `head.next` thì nối `head.right.next = head.next.left`.
   - Xuống tầng: `leftmost = leftmost.left`.
3. Trả về `root`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm đúng một lần với vai trò nút cha.
- **Bộ nhớ:** O(1) thêm; các con trỏ `next` thay cho hàng đợi.

### Sau bài này bạn nên biết

- Khi đề bắt bạn **tạo ra** một cấu trúc (ở đây là các danh sách theo tầng), hãy hỏi: phần đã tạo có giúp làm phần tiếp theo không? Rất thường câu trả lời là có.
- Giả thiết "cây hoàn hảo" cho phép công thức cố định `right.next = next.left`. Bỏ giả thiết này thì công thức gãy, xem [117. Populating Next Right Pointers in Each Node II](#p0117).
- Kiểm tra điều kiện dừng `leftmost.left` (không phải `leftmost`) để không truy cập con của nút lá.
- Cách đệ quy (nối hai con rồi gọi xuống) cũng đúng, nhưng tốn O(log n) ngăn xếp.

### Bài nâng cao gợi ý

- [117. Populating Next Right Pointers in Each Node II](#p0117): cùng yêu cầu nhưng cây bất kỳ; cần nút giả để xây danh sách tầng dưới.
- [102. Binary Tree Level Order Traversal](#p0102): duyệt theo tầng bằng hàng đợi, nền tảng của cách ngây thơ.
- [199. Binary Tree Right Side View](#p0199): lấy nút cuối mỗi tầng, đúng các nút có `next` bằng `null`.
- [662. Maximum Width of Binary Tree](#p0662): lại là xử lý theo tầng, nhưng cần đánh chỉ số vị trí như cây hoàn hảo.

### Bài liên quan (cùng tag)

- [117. Populating Next Right Pointers in Each Node II](#p0117) (Binary Tree, Breadth-First Search, Depth-First Search, Linked List, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0117"></a>117. Populating Next Right Pointers in Each Node II

**Độ khó:** Trung bình · **Tag:** Linked List, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0117-populating-next-right-pointers-in-each-node-ii/) · **[▶ Xem hoạt hình](../../medium/0117-populating-next-right-pointers-in-each-node-ii/animation.html)**

### Bài toán hỏi gì

Giống [116. Populating Next Right Pointers in Each Node](#p0116): nối mỗi nút tới nút kề phải cùng tầng qua con trỏ `next` (nút cuối tầng trỏ `null`), nhưng lần này cây có hình dạng **bất kỳ**, con có thể thiếu ở bất cứ đâu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `connect(root: TreeLinkNode) → TreeLinkNode`

```text
root = [1, 2, 3, 4, 5, null, 7]
→ [1, "#", 2, 3, "#", 4, 5, 7, "#"]

root = []
→ []

root = [5]
→ [5, "#"]
```

- Cây được viết theo từng tầng; ở kết quả, `#` đánh dấu cuối mỗi tầng (nơi `next` là `null`).

### Giải thích ví dụ

Ở tầng ba, nút 3 không có con trái nên ngay bên phải 5 là 7, và `next` của 5 trỏ thẳng tới 7. Các nút cuối tầng 1, 3 và 7 trỏ tới `null`, được ghi là `#`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 6000]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Ngây thơ:** BFS bằng hàng đợi vẫn chạy được y như trước, tốn O(n) bộ nhớ.
- **Thử dùng lại công thức của [116. Populating Next Right Pointers in Each Node](#p0116):** `left.next = right` và `right.next = next.left`. Gãy ngay: nếu cha kế bên không có con trái, hoặc không có con nào, thì hàng xóm thật nằm ở một cha xa hơn nữa.
- **Đổi góc nhìn:** đừng nghĩ "nút này nối tới ai", mà nghĩ "tầng dưới là một **danh sách đang được xây**". Đi ngang tầng hiện tại theo `next` (đã nối xong), gặp con nào thì **nối vào đuôi** danh sách tầng dưới, theo thứ tự trái rồi phải. Thứ tự đi ngang tầng trên đảm bảo các con được nối đúng thứ tự từ trái sang phải.
- Danh sách tầng dưới cần một đầu; ta chưa biết nút đầu là ai (có khi là con phải của cha thứ ba). Đây đúng là lúc dùng **nút giả** (dummy): mọi lần nối đều là `tail.next = con; tail = con`, và `dummy.next` cho biết tầng dưới bắt đầu ở đâu. Nếu `dummy.next` rỗng thì tầng trên không có con nào, ta dừng.

### Kiến thức cần có trước

- Lời giải [116. Populating Next Right Pointers in Each Node](#p0116) và ý "dùng tầng đã nối để nối tầng dưới".
- Kỹ thuật nút giả và con trỏ đuôi khi xây danh sách ([21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021)).
- Duyệt cây theo tầng.

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, 4, 5, null, 7]`. Đi ngang tầng `2 → 3`, xây tầng dưới sau nút giả:

```mermaid
flowchart LR
    D["dummy"] -- "nối con trái của 2" --> N4["4"]
    N4 -- "nối con phải của 2" --> N5["5"]
    N5 -- "3 không có con trái<br/>nối con phải của 3" --> N7["7"]
    N7 --> NUL["null"]
```

Nếu dùng công thức của [116. Populating Next Right Pointers in Each Node](#p0116), `5.next` sẽ là `3.left` tức `null`, sai. Cách xây danh sách tự bỏ qua chỗ thiếu.

Một vòng xử lý tầng:

```mermaid
flowchart TD
    S["level = root"] --> Q{"level rỗng?"}
    Q -- "Có" --> R(["Trả về root"])
    Q -- "Không" --> I["dummy mới, tail = dummy<br/>node = level"]
    I --> A{"node rỗng?"}
    A -- "Không" --> B["Nếu có node.left: tail.next = left, tail = left<br/>Nếu có node.right: tail.next = right, tail = right"]
    B --> C["node = node.next"]
    C --> A
    A -- "Có" --> DN["level = dummy.next"]
    DN --> Q
```

### Các bước giải

1. `level = root`.
2. Khi `level` khác rỗng:
   - Tạo nút giả `dummy`, `tail = dummy`.
   - Với mỗi `node` dọc `level → next → ...`: nếu có con trái thì nối vào `tail` và dời `tail`; tương tự với con phải.
   - `level = dummy.next`.
3. Trả về `root`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần làm cha và được nối một lần làm con.
- **Bộ nhớ:** O(1) thêm, chỉ một nút giả cho mỗi tầng đang xử lý.

### Sau bài này bạn nên biết

- Khi công thức "nhìn hàng xóm cố định" gãy vì dữ liệu có lỗ hổng, hãy chuyển sang tư duy **nối vào đuôi một danh sách**: nó tự bỏ qua chỗ trống.
- Nút giả không chỉ để xử lý "đầu danh sách"; nó còn cho biết **danh sách có rỗng không** (`dummy.next == null`), dùng làm điều kiện dừng.
- Lời giải này cũng chạy đúng cho cây hoàn hảo, tức là tổng quát hơn [116. Populating Next Right Pointers in Each Node](#p0116) mà vẫn O(1) bộ nhớ.
- Nhớ dời `tail` sau mỗi lần nối, nếu không các con sẽ ghi đè lên nhau.

### Bài nâng cao gợi ý

- [102. Binary Tree Level Order Traversal](#p0102): duyệt theo tầng chuẩn; so sánh với cách đi tầng bằng `next` ở đây.
- [103. Binary Tree Zigzag Level Order Traversal](#p0103): duyệt theo tầng zigzag, luyện xử lý theo từng tầng một.
- [199. Binary Tree Right Side View](#p0199): nút cuối mỗi tầng, chính là nút có `next` bằng `null` sau bài này.
- [114. Flatten Binary Tree to Linked List](#p0114): một bài khác sửa con trỏ cây tại chỗ với O(1) bộ nhớ.

### Bài liên quan (cùng tag)

- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Linked List, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0124"></a>124. Binary Tree Maximum Path Sum

**Độ khó:** Khó · **Tag:** Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-maximum-path-sum/) · [Lời giải 4 ngôn ngữ](../../hard/0124-binary-tree-maximum-path-sum/) · **[▶ Xem hoạt hình](../../hard/0124-binary-tree-maximum-path-sum/animation.html)**

### Bài toán hỏi gì

Trong một cây nhị phân, "đường đi" là một chuỗi các nút nối với nhau, mỗi nút dùng tối đa một lần, có ít nhất một nút và không bắt buộc đi qua gốc. Tìm tổng giá trị lớn nhất của một đường đi như vậy. Giá trị nút có thể âm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxPathSum(root: TreeNode) → int`

```text
root = [1, 2, 3]
→ 6

root = [-10, 9, 20, null, null, 15, 7]
→ 42

root = [-3]
→ -3
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, đường `15 → 20 → 7` có tổng `15 + 20 + 7 = 42` và không đi qua gốc. Kéo đường đi lên gốc thì phải cộng thêm `-10` và bỏ bớt một nhánh dưới, tốt nhất chỉ được `15 + 20 - 10 + 9 = 34`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 3·10⁴]`
- `-1000 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** thử mọi cặp nút làm hai đầu đường đi rồi tính tổng trên đường nối chúng: O(n²) cặp, mỗi cặp tốn thêm thời gian tìm đường. Quá chậm.
- **Câu hỏi then chốt:** một đường đi bất kỳ trông như thế nào? Nó luôn có **đúng một nút cao nhất**, nơi đường đi "gập lại". Từ nút đó, đường đi đi xuống tối đa một nhánh bên trái và tối đa một nhánh bên phải.
- Vậy nếu với mỗi nút ta biết **"lợi ích đi xuống"** `gain(node)` = tổng lớn nhất của một đường bắt đầu tại nút và chỉ đi xuống, thì đường đi tốt nhất gập tại nút đó là `node.val + max(0, gain(trái)) + max(0, gain(phải))`.
- `gain(node) = node.val + max(0, gain(trái), gain(phải))`: nhánh âm thì bỏ đi (lấy 0). Chỉ được **chọn một nhánh** khi báo lên cha, vì đường đi đã dùng cả hai nhánh thì không thể đi tiếp lên trên.
- Mỗi nút cần kết quả của hai con trước, nên đây là **DP trên cây theo thứ tự hậu tự (post-order)**. Cùng một lần duyệt, ta tính hai đại lượng: giá trị báo lên cha (một nhánh) và ứng viên đáp án (hai nhánh).
- **Cạm bẫy:** khởi tạo đáp án bằng `root.val`, không phải 0, vì cây toàn số âm vẫn phải chọn ít nhất một nút.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu, đặc biệt là hậu tự ([104. Maximum Depth of Binary Tree](#p0104), [94. Binary Tree Inorder Traversal](#p0094)).
- Tư duy "mỗi nút trả về một giá trị cho cha" trong đệ quy trên cây ([110. Balanced Binary Tree](#p0110)).
- Ý tưởng bỏ phần âm giống thuật toán Kadane ([53. Maximum Subarray](10-quy-hoach-dong.md#p0053)).

### Ý tưởng và sơ đồ

Cây `[-10, 9, 20, null, null, 15, 7]`, mỗi nút ghi `gain` và ứng viên đường gập tại nút:

```mermaid
flowchart TD
    A["-10<br/>gain = -10 + 35 = 25<br/>gập: -10 + 9 + 35 = 34"] --> B["9<br/>gain = 9<br/>gập: 9"]
    A --> C["20<br/>gain = 20 + 15 = 35<br/>gập: 15 + 20 + 7 = 42 ★"]
    C --> D["15<br/>gain = 15"]
    C --> E["7<br/>gain = 7"]
```

Đáp án 42 là đường `15 → 20 → 7`, gập tại nút 20 và không đi qua gốc. Nút 20 chỉ báo lên cha `gain = 35` (một nhánh), vì không thể vừa dùng cả 15 lẫn 7 vừa đi tiếp lên -10.

Xử lý tại một nút:

```mermaid
flowchart TD
    N["Nút v, đã có gain của hai con"] --> L["left = max(0, gain trái)<br/>right = max(0, gain phải)"]
    L --> U["best = max(best, v + left + right)"]
    U --> G["gain(v) = v + max(left, right)<br/>báo lên cha"]
```

Để tránh tràn ngăn xếp đệ quy với cây dạng chuỗi dài, lời giải lấy thứ tự tiền tự bằng ngăn xếp rồi duyệt ngược: con luôn được xử lý trước cha.

### Các bước giải

1. Duyệt tiền tự bằng ngăn xếp, ghi lại thứ tự thăm các nút.
2. Duyệt danh sách đó theo chiều ngược; với mỗi nút:
   - `left = max(0, gain(con trái))`, `right = max(0, gain(con phải))` (con rỗng tính 0);
   - `best = max(best, node.val + left + right)`;
   - `gain(node) = node.val + max(left, right)`.
3. Trả về `best` (khởi tạo bằng `root.val`).

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được xử lý một lần.
- **Bộ nhớ:** O(n) cho danh sách thứ tự, ngăn xếp và bảng `gain`.

### Sau bài này bạn nên biết

- Mẫu **"giá trị trả về khác đáp án"**: hàm trên cây trả cho cha một đại lượng hạn chế (một nhánh), còn đáp án toàn cục được cập nhật bằng đại lượng rộng hơn (hai nhánh).
- Mọi đường đi trong cây đều có một đỉnh cao nhất; liệt kê theo đỉnh đó là cách đếm không sót, không trùng.
- Bỏ nhánh âm bằng `max(0, ...)`, nhưng đáp án vẫn phải chứa ít nhất một nút.
- Hậu tự lặp: đảo ngược thứ tự tiền tự là cách đơn giản để có "con trước cha".

### Bài nâng cao gợi ý

- [543. Diameter of Binary Tree](#p0543): cùng mẫu gập tại một nút, nhưng đếm số cạnh thay vì tổng.
- [687. Longest Univalue Path](#p0687): đường gập tại một nút, chỉ nối các nút cùng giá trị.
- [337. House Robber III](#p0337): DP trên cây, mỗi nút trả về hai giá trị (chọn / không chọn).

### Bài liên quan (cùng tag)

- [337. House Robber III](#p0337) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [968. Binary Tree Cameras](#p0968) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1372. Longest ZigZag Path in a Binary Tree](#p1372) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1373. Maximum Sum BST in Binary Tree](#p1373) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](#p0543) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p0129"></a>129. Sum Root to Leaf Numbers

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-root-to-leaf-numbers/) · [Lời giải 4 ngôn ngữ](../../medium/0129-sum-root-to-leaf-numbers/) · **[▶ Xem hoạt hình](../../medium/0129-sum-root-to-leaf-numbers/animation.html)**

### Bài toán hỏi gì

Mỗi nút của cây nhị phân chứa một chữ số. Đọc các chữ số trên đường từ gốc xuống một lá ta được một số; hãy tính tổng các số của mọi đường từ gốc đến lá.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumNumbers(root: TreeNode) → int`

```text
root = [1, 2, 3]
→ 25

root = [4, 9, 0, 5, 1]
→ 1026

root = [0]
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, ba đường từ gốc tới lá là `4 → 9 → 5`, `4 → 9 → 1` và `4 → 0`, đọc thành 495, 491 và 40. Tổng là `495 + 491 + 40 = 1026`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 1000]`
- `0 ≤ Node.val ≤ 9`
- Độ sâu của cây không vượt quá `10`

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi đường gốc-lá dưới dạng danh sách chữ số (hoặc chuỗi), rồi chuyển từng đường thành số và cộng lại. Đúng nhưng mỗi đường phải sao chép và chuyển đổi, tốn thêm bộ nhớ và thời gian.
- **Câu hỏi then chốt:** khi đi xuống thêm một nút, số đang xây thay đổi thế nào? Thêm một chữ số vào cuối nghĩa là **nhân 10 rồi cộng chữ số mới**: `số mới = số cũ × 10 + d`. Giống hệt cách đọc một số từ trái sang phải.
- Vậy chỉ cần **mang theo một số nguyên** khi đi xuống. Thông tin đi từ trên xuống (gốc → lá) nên đây là DFS **truyền tham số xuống**, ngược với bài 124 nơi thông tin đi từ dưới lên.
- Chỉ **lá** mới kết thúc một số. Nút chỉ có một con thì không được cộng.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu bằng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094), [104. Maximum Depth of Binary Tree](#p0104)).
- Bài đường đi gốc-lá với tổng cho trước ([112. Path Sum](#p0112), [113. Path Sum II](#p0113)).
- Cách ghép chữ số thành số: `n = n * 10 + d` (như khi tự cài `atoi`, [8. String to Integer (atoi)](04-xu-ly-chuoi.md#p0008)).

### Ý tưởng và sơ đồ

Cây `[4, 9, 0, 5, 1]`, mỗi nút ghi số đã xây đến nó:

```mermaid
flowchart TD
    A["4<br/>số = 4"] --> B["9<br/>số = 49"]
    A --> C["0<br/>số = 40 (lá)"]
    B --> D["5<br/>số = 495 (lá)"]
    B --> E["1<br/>số = 491 (lá)"]
```

Ba lá cho 495 + 491 + 40 = 1026.

Xử lý mỗi phần tử lấy ra khỏi ngăn xếp:

```mermaid
flowchart TD
    P["Lấy (node, above)"] --> C1["cur = above × 10 + node.val"]
    C1 --> Q{"node là lá?"}
    Q -- "Có" --> ADD["total += cur"]
    Q -- "Không" --> PUSH["Đẩy các con khác rỗng<br/>kèm cur"]
```

### Các bước giải

1. Nếu cây rỗng, trả về 0; nếu không, đẩy `(root, 0)`.
2. Lấy `(node, above)`, tính `cur = above * 10 + node.val`.
3. Nếu nút là lá, cộng `cur` vào tổng.
4. Ngược lại, đẩy từng con khác rỗng cùng với `cur`.
5. Ngăn xếp rỗng thì trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút thăm một lần.
- **Bộ nhớ:** O(h) đến O(n) cho ngăn xếp, với h là chiều cao cây.

### Sau bài này bạn nên biết

- Mẫu **"trạng thái đi xuống"**: mang theo giá trị tích lũy (tổng, số, đường đi) từ gốc đến nút hiện tại.
- Phân biệt **lá** (không có con nào) với nút thiếu một con; đây là lỗi phổ biến nhất của các bài gốc-lá.
- Ghép chữ số bằng `× 10 + d`, không cần chuỗi.
- Đề đảm bảo đáp án vừa số nguyên 32 bit; nếu không, cần kiểu số lớn hơn.

### Bài nâng cao gợi ý

- [257. Binary Tree Paths](#p0257): cùng kiểu duyệt gốc-lá nhưng xuất đường đi dạng chuỗi.
- [1022. Sum of Root To Leaf Binary Numbers](#p1022): giống hệt bài này nhưng ở hệ nhị phân (`× 2` thay cho `× 10`).
- [124. Binary Tree Maximum Path Sum](#p0124): thông tin đi ngược lại, từ lá lên gốc, và đường đi không cần qua gốc.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0144"></a>144. Binary Tree Preorder Traversal

**Độ khó:** Dễ · **Tag:** Stack, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-preorder-traversal/) · [Lời giải 4 ngôn ngữ](../../easy/0144-binary-tree-preorder-traversal/) · **[▶ Xem hoạt hình](../../easy/0144-binary-tree-preorder-traversal/animation.html)**

### Bài toán hỏi gì

Trả về các giá trị của một cây nhị phân theo **tiền thứ tự** (pre-order): ghi nút trước, rồi toàn bộ cây con trái, rồi toàn bộ cây con phải. Câu hỏi mở rộng yêu cầu làm không dùng đệ quy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `preorderTraversal(root: TreeNode) → int[]`

```text
root = [1, null, 2, 3]
→ [1, 2, 3]

root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]
→ [1, 2, 4, 5, 6, 7, 3, 8, 9]

root = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ghi gốc 1 trước; gốc không có cây con trái nên sang cây con phải, ghi 2 rồi mới tới con trái của nó là 3, được `[1, 2, 3]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 100]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Đệ quy:** ghi nút, gọi trái, gọi phải. Ba dòng, nhưng có thể tràn ngăn xếp lời gọi với cây rất sâu.
- **Câu hỏi then chốt:** trong tiền thứ tự, khi nào một nút được ghi? **Ngay khi ta tới nó**. Không cần chờ cây con nào xong. Vậy ngăn xếp chỉ cần lưu "**những việc còn phải làm**": các cây con chưa duyệt.
- Lấy một nút ra: ghi nó, rồi lên lịch cho hai cây con. Ngăn xếp là LIFO (vào sau ra trước), mà ta muốn cây con **trái** được xử lý trước, nên đẩy **phải trước, trái sau**.
- So với [94. Binary Tree Inorder Traversal](#p0094) (in-order), tiền thứ tự dễ hơn hẳn vì không phải giữ một nút "đang chờ" trong lúc duyệt cây con trái.
- Thay ngăn xếp bằng hàng đợi thì được duyệt theo tầng (BFS); thứ tự trái/phải và loại cấu trúc dữ liệu quyết định thứ tự duyệt.

### Kiến thức cần có trước

- Cấu trúc nút cây nhị phân, đệ quy trên cây.
- Ngăn xếp (LIFO).
- Duyệt trung thứ tự lặp ở [94. Binary Tree Inorder Traversal](#p0094) để so sánh.

### Ý tưởng và sơ đồ

Cây mẫu:

```mermaid
flowchart TD
    N4["4"] --> N2["2"]
    N4 --> N6["6"]
    N2 --> N1["1"]
    N2 --> N3["3"]
    N6 --> N5["5"]
    N6 --> N7["7"]
```

Diễn biến ngăn xếp (đỉnh ở bên phải):

```mermaid
flowchart TD
    S0["Ngăn xếp: [4]"] --> S1["Lấy 4, ghi 4<br/>đẩy 6 rồi 2: [6, 2]"]
    S1 --> S2["Lấy 2, ghi 2<br/>đẩy 3 rồi 1: [6, 3, 1]"]
    S2 --> S3["Lấy 1, ghi 1: [6, 3]<br/>Lấy 3, ghi 3: [6]"]
    S3 --> S4["Lấy 6, ghi 6<br/>đẩy 7 rồi 5: [7, 5]"]
    S4 --> S5(["Lấy 5, ghi 5; lấy 7, ghi 7<br/>Kết quả: 4 2 1 3 6 5 7"])
```

Vì 2 được đẩy sau 6, nó nằm trên đỉnh và toàn bộ cây con của 2 được xử lý xong trước khi 6 được lấy ra.

### Các bước giải

1. Nếu cây rỗng, trả về danh sách rỗng; ngược lại đặt gốc vào ngăn xếp.
2. Trong khi ngăn xếp còn phần tử: lấy một nút ra, ghi giá trị; đẩy con phải (nếu có), rồi con trái (nếu có).
3. Trả về danh sách đã ghi.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy và lấy ra đúng một lần.
- **Bộ nhớ:** O(h) trong trường hợp thường gặp, `h` là chiều cao cây; tệ nhất O(n).

### Sau bài này bạn nên biết

- Cách chuyển đệ quy thành vòng lặp: ngăn xếp lưu **công việc còn lại**; thứ tự đẩy là ngược thứ tự muốn xử lý.
- Tiền thứ tự là thứ tự tự nhiên để **sao chép / tuần tự hóa** một cây: biết gốc trước rồi mới tới con (xem [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105), [114. Flatten Binary Tree to Linked List](#p0114)).
- Cùng khung vòng lặp, đổi ngăn xếp thành hàng đợi được BFS ([102. Binary Tree Level Order Traversal](#p0102)).
- Đẩy "trái trước, phải sau" rồi đảo kết quả cho ra hậu thứ tự: một mẹo liên quan tới [145. Binary Tree Postorder Traversal](#p0145).

### Bài nâng cao gợi ý

- [145. Binary Tree Postorder Traversal](#p0145): hậu thứ tự lặp, khó hơn vì phải biết cây con phải đã xong chưa.
- [94. Binary Tree Inorder Traversal](#p0094): trung thứ tự lặp với mẫu "đẩy cả chuỗi trái".
- [114. Flatten Binary Tree to Linked List](#p0114): biến cây thành danh sách liên kết theo đúng tiền thứ tự, tại chỗ.
- [589. N-ary Tree Preorder Traversal](#p0589): cùng ý tưởng cho cây nhiều con, đẩy các con theo thứ tự ngược.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Stack, Tree)
- [114. Flatten Binary Tree to Linked List](#p0114) (Binary Tree, Depth-First Search, Stack, Tree)
- [145. Binary Tree Postorder Traversal](#p0145) (Binary Tree, Depth-First Search, Stack, Tree)
- [897. Increasing Order Search Tree](#p0897) (Binary Tree, Depth-First Search, Stack, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0145"></a>145. Binary Tree Postorder Traversal

**Độ khó:** Dễ · **Tag:** Stack, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-postorder-traversal/) · [Lời giải 4 ngôn ngữ](../../easy/0145-binary-tree-postorder-traversal/) · **[▶ Xem hoạt hình](../../easy/0145-binary-tree-postorder-traversal/animation.html)**

### Bài toán hỏi gì

Trả về các giá trị của một cây nhị phân theo **hậu thứ tự** (post-order): toàn bộ cây con trái, rồi toàn bộ cây con phải, cuối cùng mới tới chính nút đó. Câu hỏi mở rộng yêu cầu làm không dùng đệ quy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `postorderTraversal(root: TreeNode) → int[]`

```text
root = [1, null, 2, 3]
→ [3, 2, 1]

root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]
→ [4, 6, 7, 5, 2, 9, 8, 3, 1]

root = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Gốc 1 không có cây con trái, nên phải xong cây con phải rồi mới ghi 1. Trong cây con phải, nút 3 là con của 2 nên được ghi trước 2. Thứ tự cuối cùng là `[3, 2, 1]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 100]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Đệ quy:** gọi trái, gọi phải, ghi nút. Dễ, nhưng đề muốn ta tự quản lý ngăn xếp.
- **Khó ở đâu?** Trong hậu thứ tự, mỗi nút được "gặp" ba lần: khi đi xuống, khi quay về từ con trái, khi quay về từ con phải. Chỉ được ghi ở lần **thứ ba**. Khi nhìn đỉnh ngăn xếp, ta phải phân biệt được: vừa quay về từ trái (cây con phải còn chưa làm) hay vừa quay về từ phải (đã đến lúc ghi)?
- **Câu hỏi then chốt:** cần nhớ thêm tối thiểu thông tin gì để phân biệt hai trường hợp đó? Chỉ cần **nút vừa được ghi gần nhất** (`lastVisited`). Trong hậu thứ tự, nút được ghi ngay trước một nút cha luôn là con phải của nó (nếu có con phải). Vậy: nếu nút đỉnh không có con phải, hoặc con phải chính là `lastVisited`, thì cả hai cây con đã xong: ghi nút.
- Khung còn lại giống hệt duyệt trung thứ tự [94. Binary Tree Inorder Traversal](#p0094): đẩy cả chuỗi trái, rồi xét đỉnh ngăn xếp.
- **Mẹo thay thế:** duyệt theo thứ tự "nút, phải, trái" (tiền thứ tự với hai con đổi chỗ, như [144. Binary Tree Preorder Traversal](#p0144)) rồi đảo ngược danh sách. Ra đúng dãy giá trị, nhưng không thật sự **thăm** nút theo hậu thứ tự; khi cần xử lý con trước cha ngay trong lúc duyệt (tính chiều cao, giải phóng bộ nhớ...) thì phải dùng cách có `lastVisited`.

### Kiến thức cần có trước

- Duyệt trung thứ tự lặp ở [94. Binary Tree Inorder Traversal](#p0094) (mẫu "đẩy cả chuỗi trái").
- Duyệt tiền thứ tự lặp ở [144. Binary Tree Preorder Traversal](#p0144).
- Ngăn xếp: `push`, `pop`, `peek`.

### Ý tưởng và sơ đồ

Quyết định tại đỉnh ngăn xếp:

```mermaid
flowchart TD
    A["Đẩy node và cả chuỗi con trái của nó"] --> T["top = đỉnh ngăn xếp (chỉ xem, chưa lấy)"]
    T --> Q{"top có con phải<br/>và con phải khác lastVisited?"}
    Q -- "Có: cây con phải chưa làm" --> R["node = top.right"] --> A
    Q -- "Không: hai cây con đã xong" --> V["Ghi top, lấy ra khỏi ngăn xếp<br/>lastVisited = top"] --> T
```

Diễn biến trên cây `4(2(1, 3), 6(5, 7))`:

```mermaid
flowchart TD
    S1["Đẩy 4, 2, 1. Đỉnh 1 không có con phải: ghi 1"] --> S2["Đỉnh 2, con phải 3 chưa thăm: sang 3<br/>đẩy 3, ghi 3, lastVisited = 3"]
    S2 --> S3["Đỉnh 2, con phải là lastVisited: ghi 2"]
    S3 --> S4["Đỉnh 4, con phải 6 chưa thăm: sang 6<br/>đẩy 6, 5; ghi 5; sang 7, ghi 7; ghi 6"]
    S4 --> S5(["Đỉnh 4, con phải 6 là lastVisited: ghi 4<br/>Kết quả: 1 3 2 5 7 6 4"])
```

### Các bước giải

1. `node = root`, ngăn xếp rỗng, `lastVisited = null`.
2. Trong khi `node` khác rỗng hoặc ngăn xếp còn phần tử:
   - Trong khi `node` khác rỗng: đẩy `node`, đi sang `node.left`.
   - Xem đỉnh `top`. Nếu `top.right` tồn tại và khác `lastVisited`, đặt `node = top.right`.
   - Ngược lại: ghi `top.val`, lấy `top` ra, đặt `lastVisited = top`.
3. Trả về danh sách đã ghi.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy và lấy ra một lần; mỗi lần xem đỉnh hoặc dẫn tới một lần đẩy, hoặc một lần lấy ra.
- **Bộ nhớ:** O(h), `h` là chiều cao cây.

### Sau bài này bạn nên biết

- Hậu thứ tự là thứ tự của mọi phép tính "**con trước, cha sau**": chiều cao, tổng cây con, đường đi lớn nhất ([124. Binary Tree Maximum Path Sum](#p0124)), xóa cây.
- Khi một trạng thái có nhiều lần "quay lại", hãy hỏi: **thông tin nhỏ nhất** nào giúp phân biệt các lần quay lại? Ở đây là `lastVisited`.
- Phải dùng `peek` (chỉ xem) chứ không `pop` ngay, vì nút còn phải đợi cây con phải.
- Mẹo "đảo ngược tiền thứ tự phải-trái" cho đúng dãy giá trị nhưng không thay được việc thăm nút theo đúng thứ tự.

### Bài nâng cao gợi ý

- [144. Binary Tree Preorder Traversal](#p0144): tiền thứ tự lặp, nền tảng cho mẹo đảo ngược.
- [94. Binary Tree Inorder Traversal](#p0094): trung thứ tự lặp, cùng khung "đẩy chuỗi trái".
- [124. Binary Tree Maximum Path Sum](#p0124): một bài tính toán theo hậu thứ tự điển hình: mỗi nút cần kết quả của cả hai con.
- [590. N-ary Tree Postorder Traversal](#p0590): hậu thứ tự cho cây nhiều con.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Stack, Tree)
- [114. Flatten Binary Tree to Linked List](#p0114) (Binary Tree, Depth-First Search, Stack, Tree)
- [144. Binary Tree Preorder Traversal](#p0144) (Binary Tree, Depth-First Search, Stack, Tree)
- [897. Increasing Order Search Tree](#p0897) (Binary Tree, Depth-First Search, Stack, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0199"></a>199. Binary Tree Right Side View

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-right-side-view/) · [Lời giải 4 ngôn ngữ](../../medium/0199-binary-tree-right-side-view/) · **[▶ Xem hoạt hình](../../medium/0199-binary-tree-right-side-view/animation.html)**

### Bài toán hỏi gì

Đứng ở bên phải một cây nhị phân và nhìn vào, liệt kê giá trị của nút bạn thấy ở mỗi tầng, từ gốc xuống dưới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rightSideView(root: TreeNode) → int[]`

```text
root = [1, 2, 3, null, 5, null, 4]
→ [1, 3, 4]

root = [1, 2, 3, 4, null, null, null, 5]
→ [1, 3, 4, 5]

root = [1, null, 3]
→ [1, 3]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng hai có 2 và 3, nhìn từ bên phải chỉ thấy 3. Tầng ba có 5 và 4, chỉ thấy 4. Ở ví dụ thứ hai, tầng ba và tầng bốn chỉ có các nút 4 và 5 thuộc nhánh trái, không bị che nên vẫn thấy.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 100]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Hiểu sai thường gặp:** "cứ đi theo con phải từ gốc xuống". Sai khi nhánh phải ngắn hơn nhánh trái: ở những tầng sâu hơn, nút của nhánh trái sẽ "lộ ra". Ví dụ cây `[1, 2, 3, 4]`: tầng thứ ba chỉ có nút 4, là con trái của 2.
- **Câu hỏi then chốt:** ở mỗi tầng, nút nào được nhìn thấy? Chính là **nút phải nhất của tầng đó**, không quan trọng nó thuộc nhánh nào.
- Vậy bài toán thực chất là "duyệt cây theo từng tầng và lấy phần tử cuối mỗi tầng". Duyệt theo tầng là việc của **BFS** ([102. Binary Tree Level Order Traversal](#p0102)): giữ danh sách nút của tầng hiện tại, sắp từ trái sang phải; phần tử cuối danh sách là đáp án cho tầng đó.
- **Cách khác bằng DFS:** đi theo thứ tự gốc → phải → trái, mang theo độ sâu. Lần đầu tiên chạm tới một độ sâu mới, nút đó chắc chắn là nút phải nhất của tầng ấy (vì ta luôn ưu tiên bên phải). Ngắn gọn, nhưng đệ quy có thể sâu tới n với cây lệch.

### Kiến thức cần có trước

- Cấu trúc `TreeNode` và cách biểu diễn cây theo mảng tầng.
- Duyệt theo tầng (BFS) với hàng đợi hoặc danh sách tầng: [102. Binary Tree Level Order Traversal](#p0102).
- DFS mang theo độ sâu: [104. Maximum Depth of Binary Tree](#p0104).

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, null, 5, null, 4]`, mũi tên chấm chỉ hướng nhìn từ bên phải:

```mermaid
flowchart TD
    N1["1"] --> N2["2"]
    N1 --> N3["3"]
    N2 --> N5["5"]
    N3 --> N4["4"]
    E1(["thấy 1"]) -.- N1
    E2(["thấy 3"]) -.- N3
    E3(["thấy 4"]) -.- N4
```

Ở tầng thứ ba có hai nút 5 và 4; nút 4 ở bên phải nên che mất nút 5.

Vòng lặp BFS theo tầng:

```mermaid
flowchart TD
    S["level = [root] (rỗng nếu cây rỗng)"] --> Q{"level rỗng?"}
    Q -- "Không" --> A["Ghi level[cuối].val vào kết quả"]
    A --> B["Tạo tầng mới từ con trái rồi con phải<br/>của từng nút trong level"]
    B --> Q
    Q -- "Có" --> R(["Trả về kết quả"])
```

### Các bước giải

1. Nếu cây rỗng, trả về danh sách rỗng.
2. `level = [root]`.
3. Khi `level` còn nút: thêm giá trị của nút cuối cùng vào kết quả; tạo tầng kế tiếp bằng cách lần lượt thêm con trái, con phải của từng nút.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(w), với w là độ rộng lớn nhất của một tầng (tệ nhất O(n)).

### Sau bài này bạn nên biết

- Nhiều bài về cây thực chất là **"làm gì đó với từng tầng"**: lấy phần tử đầu/cuối, max, trung bình, đảo chiều. Khung BFS theo tầng giải được tất cả.
- "Nhìn từ bên phải" không có nghĩa là "chỉ đi nhánh phải"; hãy luôn thử cây lệch trái làm phản ví dụ.
- Mẹo DFS "lần đầu chạm độ sâu mới" (so sánh `depth == len(result)`) rất hữu ích cho các bài kiểu nhìn từ một phía.

### Bài nâng cao gợi ý

- [102. Binary Tree Level Order Traversal](#p0102): khung duyệt theo tầng mà bài này dựa vào.
- [103. Binary Tree Zigzag Level Order Traversal](#p0103): duyệt theo tầng nhưng đổi chiều xen kẽ.
- [116. Populating Next Right Pointers in Each Node](#p0116): nối các nút cùng tầng bằng con trỏ `next`; nút cuối mỗi tầng cũng chính là nút "nhìn thấy từ bên phải".
- [515. Find Largest Value in Each Tree Row](#p0515): cùng khung, thay "lấy nút cuối" bằng "lấy giá trị lớn nhất".

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0222"></a>222. Count Complete Tree Nodes

**Độ khó:** Trung bình · **Tag:** Binary Search, Bit Manipulation, Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/count-complete-tree-nodes/) · [Lời giải 4 ngôn ngữ](../../medium/0222-count-complete-tree-nodes/) · **[▶ Xem hoạt hình](../../medium/0222-count-complete-tree-nodes/animation.html)**

### Bài toán hỏi gì

Đếm số nút của một cây nhị phân **hoàn chỉnh** (mọi tầng đều đầy, trừ tầng cuối được lấp dần từ trái sang), với yêu cầu nhanh hơn việc đi qua từng nút.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countNodes(root: TreeNode) → int`

```text
root = [1, 2, 3, 4, 5, 6]
→ 6

root = []
→ 0

root = [1]
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng đầu có 1 nút, tầng hai có 2 nút, tầng cuối được lấp từ trái sang ba nút 4, 5, 6 và còn thiếu một chỗ. Tổng cộng `1 + 2 + 3 = 6` nút.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 5·10⁴]`
- `0 ≤ Node.val ≤ 5·10⁴`
- Cây đảm bảo là cây hoàn chỉnh

### Cách nghĩ

- **Ngây thơ:** duyệt cả cây và đếm, O(n). Đúng cho mọi cây, nhưng bỏ phí thông tin "cây hoàn chỉnh".
- **Cây hoàn chỉnh cho ta gì?** Chiều cao của nó đo được bằng cách chỉ đi theo con trái, O(log n). Và một cây **hoàn hảo** (đầy mọi tầng) có `h` tầng thì có đúng `2^h - 1` nút, không cần đếm.
- **Câu hỏi then chốt:** tại một nút, tầng cuối "dừng lại" ở cây con trái hay cây con phải? So chiều cao trái-nhất của hai cây con:
  - **Bằng nhau** → tầng cuối đã lan sang cây con phải, nên cây con trái chắc chắn **hoàn hảo**. Cộng `2^lh` (cây con trái và nút hiện tại) rồi chỉ cần xét tiếp cây con phải.
  - **Khác nhau** (trái cao hơn một tầng) → tầng cuối kết thúc trong cây con trái, nên cây con phải **hoàn hảo** với `rh` tầng. Cộng `2^rh` rồi xét tiếp cây con trái.
- Mỗi bước loại bỏ được một nửa cây, giống tìm kiếm nhị phân trên vị trí của nút cuối cùng. Đó là lý do bài được gắn thẻ Binary Search.

### Kiến thức cần có trước

- Định nghĩa cây nhị phân hoàn chỉnh và cây hoàn hảo; công thức `2^h - 1`.
- Chiều cao cây, như [104. Maximum Depth of Binary Tree](#p0104).
- Tư duy "mỗi bước bỏ đi một nửa" của tìm kiếm nhị phân, như [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).

### Ý tưởng và sơ đồ

Với cây `[1, 2, 3, 4, 5, 6]` (6 nút):

```mermaid
flowchart TD
    N1["1"] --> N2["2"]
    N1 --> N3["3"]
    N2 --> N4["4"]
    N2 --> N5["5"]
    N3 --> N6["6"]
```

Lần chạy của thuật toán:

```mermaid
flowchart TD
    S["Tại nút 1: lh = 2 (2→4), rh = 2 (3→6)"] --> A["Bằng nhau: cây con trái hoàn hảo<br/>count += 2^2 = 4, sang nút 3"]
    A --> B["Tại nút 3: lh = 1 (6), rh = 0"]
    B --> C["Khác nhau: cây con phải hoàn hảo (rỗng)<br/>count += 2^0 = 1, sang nút 6"]
    C --> D["Tại nút 6: lh = 0, rh = 0<br/>count += 1, sang null"]
    D --> R(["count = 6"])
```

Mỗi bước đi xuống một tầng, và mỗi bước tốn O(log n) để đo chiều cao, nên tổng là O(log² n).

### Các bước giải

1. `count = 0`, `node = root`.
2. Khi `node` khác null:
   - `lh` = độ sâu trái-nhất của `node.left`, `rh` = độ sâu trái-nhất của `node.right`;
   - nếu `lh == rh`: `count += 2^lh`, `node = node.right`;
   - ngược lại: `count += 2^rh`, `node = node.left`.
3. Trả về `count`.

### Độ phức tạp

- **Thời gian:** O(log² n): có O(log n) tầng, mỗi tầng đo chiều cao O(log n).
- **Bộ nhớ:** O(1) vì viết bằng vòng lặp.

### Sau bài này bạn nên biết

- Khi đề cho cấu trúc đặc biệt (hoàn chỉnh, đã sắp xếp, hoàn hảo…), hãy hỏi "cấu trúc này cho phép bỏ qua phần nào mà không cần xem?".
- `2^h` viết bằng dịch bit `1 << h`; nhớ phân biệt số **tầng** và số **cạnh** khi đặt chiều cao, sai một đơn vị ở đây cho kết quả lệch gấp đôi.
- Một cách khác cùng độ phức tạp: tìm kiếm nhị phân trên chỉ số của nút ở tầng cuối, dùng các bit của chỉ số để đi trái/phải.

### Bài nâng cao gợi ý

- [958. Check Completeness of a Binary Tree](#p0958): kiểm tra một cây có phải là cây hoàn chỉnh không, bằng BFS.
- [110. Balanced Binary Tree](#p0110): một bài khác so sánh chiều cao hai cây con.
- [919. Complete Binary Tree Inserter](#p0919): chèn nút mà vẫn giữ cây hoàn chỉnh, dùng cùng cách đánh số như heap.

### Bài liên quan (cùng tag)

- [1457. Pseudo-Palindromic Paths in a Binary Tree](#p1457) (Binary Tree, Bit Manipulation, Tree)
- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483) (Binary Search, Bit Manipulation, Tree)
- [2476. Closest Nodes Queries in a Binary Search Tree](#p2476) (Binary Search, Binary Tree, Tree)
- [3585. Find Weighted Median Node in Tree](#p3585) (Binary Search, Bit Manipulation, Tree)
- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Binary Tree, Tree)

---

## <a id="p0226"></a>226. Invert Binary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/invert-binary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0226-invert-binary-tree/) · **[▶ Xem hoạt hình](../../easy/0226-invert-binary-tree/animation.html)**

### Bài toán hỏi gì

Biến một cây nhị phân thành ảnh phản chiếu của nó qua trục dọc (con trái thành con phải và ngược lại ở mọi nút), rồi trả về gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `invertTree(root: TreeNode) → TreeNode`

```text
root = [4, 2, 7, 1, 3, 6, 9]
→ [4, 7, 2, 9, 6, 3, 1]

root = [2, 1, 3]
→ [2, 3, 1]

root = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Hai con `2` và `7` của gốc đổi chỗ, nên tầng thứ hai thành `7, 2`. Bên trong mỗi nhánh, `6, 9` dưới nút `7` thành `9, 6`, còn `1, 3` dưới nút `2` thành `3, 1`. Đọc theo tầng được `[4, 7, 2, 9, 6, 3, 1]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 100]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Đừng nhìn cả cây:** "lật gương cả cây" nghe có vẻ là một phép biến đổi toàn cục phức tạp. Thử với cây ba tầng trên giấy sẽ thấy: kết quả chính là cây mà **ở mỗi nút**, hai con đã được đổi chỗ.
- **Định nghĩa đệ quy:** ảnh gương của cây gốc `r` là: gốc `r`, cây con trái = ảnh gương của cây con phải cũ, cây con phải = ảnh gương của cây con trái cũ. Đó chính là "đổi chỗ hai con, rồi lật tiếp từng con".
- **Quan sát then chốt:** các phép đổi chỗ ở những nút khác nhau **độc lập** với nhau. Vì thế thứ tự thăm không quan trọng: tiền thứ tự, hậu thứ tự, BFS đều cho cùng kết quả, miễn mỗi nút được đổi đúng một lần.
- Dùng ngăn xếp tường minh thay cho đệ quy để không bị tràn ngăn xếp khi cây lệch hẳn một phía.

### Kiến thức cần có trước

- Cấu trúc `TreeNode` và cách duyệt cây: [94. Binary Tree Inorder Traversal](#p0094), [102. Binary Tree Level Order Traversal](#p0102).
- Đổi chỗ hai biến (Python `a, b = b, a`; JS/TS dùng destructuring; C# dùng tuple).

### Ý tưởng và sơ đồ

Cây `[4, 2, 7, 1, 3, 6, 9]` trước và sau khi lật:

```mermaid
flowchart TD
    subgraph Truoc["Trước"]
        A4["4"] --> A2["2"]
        A4 --> A7["7"]
        A2 --> A1["1"]
        A2 --> A3["3"]
        A7 --> A6["6"]
        A7 --> A9["9"]
    end
    subgraph Sau["Sau"]
        B4["4"] --> B7["7"]
        B4 --> B2["2"]
        B7 --> B9["9"]
        B7 --> B6["6"]
        B2 --> B3["3"]
        B2 --> B1["1"]
    end
```

Vòng lặp với ngăn xếp:

```mermaid
flowchart TD
    S["stack = [root]"] --> P{"Ngăn xếp còn phần tử?"}
    P -- "Không" --> R(["Trả về root"])
    P -- "Có" --> N["node = pop()"]
    N --> Q{"node là null?"}
    Q -- "Có" --> P
    Q -- "Không" --> W["Đổi node.left và node.right<br/>đẩy cả hai con vào stack"]
    W --> P
```

### Các bước giải

1. Đẩy `root` vào ngăn xếp.
2. Lặp khi ngăn xếp còn phần tử: lấy ra một nút; bỏ qua nếu null.
3. Đổi `left` và `right` của nút, rồi đẩy cả hai con vào ngăn xếp.
4. Trả về `root` ban đầu (gốc không đổi, chỉ các liên kết thay đổi).

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(h) đến O(n) cho ngăn xếp, với h là chiều cao cây.

### Sau bài này bạn nên biết

- Nhiều bài cây chỉ là "làm một việc nhỏ tại mỗi nút rồi đệ quy". Hãy tự hỏi: việc tại một nút có phụ thuộc vào kết quả của nút khác không? Nếu không, mọi kiểu duyệt đều dùng được.
- Khi đổi chỗ trong đệ quy, cẩn thận lỗi ghi đè: `root.left = invert(root.right); root.right = invert(root.left)` là **sai**, vì dòng thứ hai đọc `root.left` đã bị thay. Phải lưu tạm hoặc đổi chỗ đồng thời.
- Bài này sửa cây **tại chỗ**, không tạo cây mới.

### Bài nâng cao gợi ý

- [101. Symmetric Tree](#p0101): kiểm tra một cây có đối xứng gương với chính nó không.
- [100. Same Tree](#p0100): so sánh hai cây giống hệt; ghép với bài này để kiểm tra hai cây là ảnh gương của nhau.
- [951. Flip Equivalent Binary Trees](#p0951): được phép lật ở một số nút tùy chọn, hỏi hai cây có tương đương không.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0230"></a>230. Kth Smallest Element in a BST

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) · [Lời giải 4 ngôn ngữ](../../medium/0230-kth-smallest-element-in-a-bst/) · **[▶ Xem hoạt hình](../../medium/0230-kth-smallest-element-in-a-bst/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân tìm kiếm (BST) và số `k` (đếm từ 1), trả về giá trị nhỏ thứ `k` trong cây.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kthSmallest(root: TreeNode, k: int) → int`

```text
root = [3, 1, 4, null, 2], k = 1
→ 1

root = [5, 3, 6, 2, 4, null, null, 1], k = 3
→ 3

root = [1], k = 1
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, cây chứa các giá trị `1, 2, 3, 4, 5, 6` khi xếp từ nhỏ đến lớn. Với `k = 3`, giá trị đứng thứ ba là `3`.

### Giới hạn

- Số nút của cây là `n`
- `1 ≤ k ≤ n ≤ 10⁴`
- `0 ≤ Node.val ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** duyệt cả cây, gom mọi giá trị vào mảng, sắp xếp, lấy phần tử `k - 1`. O(n log n) và bỏ phí tính chất BST.
- **Tính chất BST:** duyệt **trung thứ tự** (trái, nút, phải) thăm các giá trị theo **thứ tự tăng dần**. Vậy không cần sắp xếp: phần tử nhỏ thứ `k` chính là nút thứ `k` mà phép duyệt trung thứ tự gặp.
- **Câu hỏi then chốt:** có cần duyệt hết cây không? Không. Nếu duyệt bằng **ngăn xếp tường minh**, ta kiểm soát từng bước và dừng ngay khi đếm đủ `k`. Đệ quy cũng dừng được nhưng phải truyền cờ hoặc biến đếm ra ngoài, rườm rà hơn.
- **Câu hỏi mở rộng:** nếu cây bị chèn/xóa liên tục và truy vấn nhiều lần? Lưu ở mỗi nút **kích thước cây con trái**; khi đó mỗi truy vấn chỉ đi một đường từ gốc xuống, O(h).

### Kiến thức cần có trước

- Định nghĩa BST và kiểm tra BST: [98. Validate Binary Search Tree](#p0098).
- Duyệt trung thứ tự bằng ngăn xếp: [94. Binary Tree Inorder Traversal](#p0094).
- Bộ lặp trên BST, cùng kỹ thuật ngăn xếp: [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173).

### Ý tưởng và sơ đồ

Cây `[5, 3, 6, 2, 4, null, null, 1]` và thứ tự trung thứ tự:

```mermaid
flowchart TD
    N5["5"] --> N3["3"]
    N5 --> N6["6"]
    N3 --> N2["2"]
    N3 --> N4["4"]
    N2 --> N1["1"]
    N1 -.- O["Trung thứ tự: 1, 2, 3, 4, 5, 6"]
```

Với `k = 3`:

```mermaid
sequenceDiagram
    participant T as Duyệt
    participant S as Ngăn xếp
    T->>S: đi trái hết cỡ: đẩy 5, 3, 2, 1
    S->>T: lấy 1, k = 2
    S->>T: lấy 2, k = 1 (2 không có con phải)
    S->>T: lấy 3, k = 0, trả về 3
```

Vòng lặp: đi trái hết cỡ, lấy một nút, giảm `k`, rẽ sang con phải:

```mermaid
flowchart TD
    A["Đẩy node và đi trái<br/>cho tới khi null"] --> B["node = pop()<br/>k -= 1"]
    B --> C{"k == 0?"}
    C -- "Có" --> R(["Trả về node.val"])
    C -- "Không" --> D["node = node.right"] --> A
```

### Các bước giải

1. Ngăn xếp rỗng, `node = root`.
2. Lặp: đẩy `node` vào ngăn xếp và đi sang trái cho tới khi `node` là null.
3. Lấy một nút ra, giảm `k`. Nếu `k == 0`, trả về giá trị nút đó.
4. Ngược lại, đặt `node` là con phải của nút vừa lấy và quay lại bước 2.

### Độ phức tạp

- **Thời gian:** O(h + k): đi xuống nhánh trái mất O(h), sau đó `k` lần lấy ra, mỗi lần chi phí trung bình O(1).
- **Bộ nhớ:** O(h) cho ngăn xếp.

### Sau bài này bạn nên biết

- "BST + thứ tự" gần như luôn gợi ý **duyệt trung thứ tự**.
- Duyệt bằng ngăn xếp tường minh cho phép **dừng sớm** và **tạm dừng / tiếp tục**, điều mà đệ quy làm vụng về.
- Mở rộng thống kê thứ tự: lưu kích thước cây con để trả lời "phần tử thứ k" trong O(h) mà không cần duyệt.
- `k` đếm từ 1, đừng nhầm với chỉ số mảng từ 0.

### Bài nâng cao gợi ý

- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173): thiết kế bộ lặp BST, chính là vòng lặp của bài này tách thành từng lần gọi `next`.
- [99. Recover Binary Search Tree](#p0099): tìm hai nút bị đổi chỗ trong BST, cũng dựa vào dãy trung thứ tự phải tăng dần.
- [530. Minimum Absolute Difference in BST](#p0530): so sánh các phần tử liên tiếp trong dãy trung thứ tự.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [501. Find Mode in Binary Search Tree](#p0501) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [530. Minimum Absolute Difference in BST](#p0530) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p0235"></a>235. Lowest Common Ancestor of a Binary Search Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree, Binary Lifting, Lowest Common Ancestor · [Đề bài trên LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0235-lowest-common-ancestor-of-a-binary-search-tree/) · **[▶ Xem hoạt hình](../../medium/0235-lowest-common-ancestor-of-a-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân tìm kiếm (BST) với các giá trị khác nhau và hai nút `p`, `q` nằm trong cây. Tìm **tổ tiên chung thấp nhất** (LCA) của chúng: nút sâu nhất mà cây con của nó chứa cả `p` lẫn `q`, với quy ước một nút cũng là "hậu duệ" của chính nó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lowestCommonAncestor(root: TreeNode, p: TreeNode, q: TreeNode) → TreeNode`

```text
root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 8
→ 6

root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 4
→ 2

root = [2, 1], p = 2, q = 1
→ 2
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Các nút được ghi bằng giá trị của chúng.

### Giải thích ví dụ

Nút `2` nằm ở nhánh trái của `6`, nút `8` nằm ở nhánh phải, nên chỉ cây con gốc `6` mới chứa cả hai. Ở ví dụ thứ hai, `4` là con phải của `2`, và một nút được tính là hậu duệ của chính nó, nên đáp án là chính nút `2`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[2, 10⁵]`
- `-10⁹ ≤ Node.val ≤ 10⁹`
- Mọi `Node.val` đôi một khác nhau
- `p ≠ q`
- `p` và `q` đều có mặt trong BST

### Cách nghĩ

- **Ngây thơ:** tìm đường đi từ gốc tới `p`, đường đi từ gốc tới `q`, rồi lấy nút chung cuối cùng của hai đường. Cách này đúng cho mọi cây nhị phân, nhưng chưa dùng gì tới tính chất BST.
- **Câu hỏi then chốt:** đứng ở một nút, ta có biết `p` và `q` nằm ở nhánh nào không? Trong BST thì **có**: chỉ cần so giá trị. Giá trị nhỏ hơn nút thì nằm bên trái, lớn hơn thì nằm bên phải.
- Từ đó có ba trường hợp tại nút hiện tại:
  - cả hai nhỏ hơn: cả hai nằm trong cây con trái, nên mọi tổ tiên chung (kể cả LCA) cũng ở đó, đi sang trái;
  - cả hai lớn hơn: đi sang phải;
  - còn lại, chúng **tách nhau** (một trái một phải) hoặc một trong hai **chính là** nút này. Không nút nào sâu hơn chứa được cả hai, còn nút này thì chứa được: đây là đáp án.
- Vậy LCA chính là **điểm rẽ nhánh** của hai đường tìm kiếm. Ta chỉ đi đúng một đường từ gốc xuống, giống tìm kiếm trên BST, không cần đệ quy hay bộ nhớ phụ.

### Kiến thức cần có trước

- Tính chất BST: trái nhỏ hơn, phải lớn hơn; xem [98. Validate Binary Search Tree](#p0098).
- Tìm kiếm trên BST đi từ gốc xuống, chi phí bằng chiều cao cây.
- Khái niệm tổ tiên, hậu duệ trong cây.

### Ý tưởng và sơ đồ

Cây mẫu `[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]`, tìm LCA của `3` và `5`:

```mermaid
flowchart TD
    N6["6: 3 và 5 đều nhỏ hơn<br/>sang trái"] --> N2["2: 3 và 5 đều lớn hơn<br/>sang phải"]
    N6 --> N8["8"]
    N2 --> N0["0"]
    N2 --> N4["4: 3 nhỏ hơn, 5 lớn hơn<br/>tách nhau, đáp án"]
    N4 --> N3["3"]
    N4 --> N5["5"]
    N8 --> N7["7"]
    N8 --> N9["9"]
```

Quyết định tại mỗi nút:

```mermaid
flowchart LR
    S["node = root"] --> Q1{"p, q đều < node?"}
    Q1 -- "Có" --> L["node = node.left"] --> Q1
    Q1 -- "Không" --> Q2{"p, q đều > node?"}
    Q2 -- "Có" --> R["node = node.right"] --> Q1
    Q2 -- "Không" --> A(["trả về node"])
```

Trường hợp `p = 2`, `q = 4`: tại nút `6` cả hai nhỏ hơn nên sang trái; tại nút `2` thì `p` **chính là** nút này, không còn "cả hai nhỏ hơn" hay "cả hai lớn hơn", nên trả về `2`. Quy ước "một nút là hậu duệ của chính nó" được xử lý tự nhiên.

### Các bước giải

1. Bắt đầu với `node = root`.
2. Nếu `p.val` và `q.val` đều nhỏ hơn `node.val`, chuyển `node = node.left`.
3. Ngược lại, nếu cả hai đều lớn hơn, chuyển `node = node.right`.
4. Ngược lại, trả về `node`.

### Độ phức tạp

- **Thời gian:** O(h) với h là chiều cao cây: O(log n) nếu cây cân bằng, O(n) nếu cây suy biến thành chuỗi.
- **Bộ nhớ:** O(1), chỉ một con trỏ.

### Sau bài này bạn nên biết

- Trong BST, so sánh giá trị cho biết **hướng đi**, nên nhiều bài trên BST chỉ cần đi một đường từ gốc xuống.
- LCA là điểm mà hai đường đi từ gốc **tách nhau**; cách nhìn này dùng lại được cho cây thường.
- Dùng phép so sánh chặt (`<`, `>`) để trường hợp một nút là tổ tiên của nút kia rơi vào nhánh "trả về".
- Đáp án phải là **chính nút trong cây**, không phải một nút mới cùng giá trị (bộ kiểm thử kiểm tra theo danh tính).

### Bài nâng cao gợi ý

- [236. Lowest Common Ancestor of a Binary Tree](#p0236): cùng câu hỏi nhưng trên cây thường, không còn giá trị để định hướng.
- [700. Search in a Binary Search Tree](#p0700): nền tảng của việc đi một đường trên BST.
- [450. Delete Node in a BST](#p0450): thao tác khó hơn trên BST, cũng bắt đầu bằng việc tìm đúng đường đi.
- [1644. Lowest Common Ancestor of a Binary Tree II](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/): `p` hoặc `q` có thể không có trong cây, phải kiểm tra thêm.

### Bài liên quan (cùng tag)

- [236. Lowest Common Ancestor of a Binary Tree](#p0236) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [2096. Step-By-Step Directions From a Binary Tree Node to Another](#p2096) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p0236"></a>236. Lowest Common Ancestor of a Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor · [Đề bài trên LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0236-lowest-common-ancestor-of-a-binary-tree/) · **[▶ Xem hoạt hình](../../medium/0236-lowest-common-ancestor-of-a-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân bình thường (không phải BST), các giá trị khác nhau, và hai nút `p`, `q` có trong cây. Tìm tổ tiên chung thấp nhất của chúng: nút sâu nhất có cả `p` và `q` trong cây con của nó (một nút cũng tính là hậu duệ của chính nó).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lowestCommonAncestor(root: TreeNode, p: TreeNode, q: TreeNode) → TreeNode`

```text
root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 1
→ 3

root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 4
→ 5

root = [1, 2], p = 1, q = 2
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Các nút được ghi bằng giá trị của chúng.

### Giải thích ví dụ

`5` và `1` là hai con của gốc `3`, nằm ở hai nhánh khác nhau, nên nút sâu nhất chứa cả hai là `3`. Ở ví dụ thứ hai, `4` nằm dưới `5` theo đường `5 → 2 → 4`, nên tổ tiên chung thấp nhất là chính `5`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[2, 10⁵]`
- `-10⁹ ≤ Node.val ≤ 10⁹`
- Mọi `Node.val` đôi một khác nhau
- `p ≠ q`
- `p` và `q` đều có mặt trong cây

### Cách nghĩ

- Ở [235. Lowest Common Ancestor of a Binary Search Tree](#p0235), giá trị cho biết nên đi trái hay phải. Ở đây giá trị không nói gì về vị trí, nên không thể "lái" việc tìm kiếm; phải dò cây.
- **Ngây thơ:** với mỗi nút, kiểm tra xem cây con của nó có chứa cả `p` và `q` không; chọn nút sâu nhất thỏa mãn. Mỗi lần kiểm tra O(n), tổng O(n²).
- **Câu hỏi then chốt 1:** nếu mỗi nút biết **cha** của nó thì sao? Khi đó tổ tiên của `p` là một chuỗi đi lên tới gốc, tổ tiên của `q` là một chuỗi khác. LCA là nút **đầu tiên** trên chuỗi của `q` cũng thuộc chuỗi của `p`. Đây chính là bài tìm điểm gặp của hai danh sách liên kết ([160. Intersection of Two Linked Lists](06-danh-sach-lien-ket.md#p0160)), với con trỏ `parent` đóng vai `next`.
- Cây không có con trỏ cha, nên ta tự dựng: duyệt cây bằng ngăn xếp, ghi `parent[con] = nút`, dừng ngay khi cả `p` và `q` đã có trong bảng.
- **Câu hỏi then chốt 2 (cách đệ quy kinh điển):** một cây con có thể "báo lên" điều gì? Hàm trả về `p` hoặc `q` nếu cây con chứa một trong hai, ngược lại trả về null. Tại một nút, nếu **cả hai nhánh** đều báo có thì nút đó là LCA; nếu chỉ một nhánh có thì chuyển tiếp kết quả của nhánh đó lên. Cách này gọn nhưng độ sâu đệ quy bằng chiều cao cây; với cây dạng chuỗi 10^5 nút, ngăn xếp lời gọi có thể tràn. Lời giải trong repo vì vậy dùng bảng cha và ngăn xếp tường minh.

### Kiến thức cần có trước

- Duyệt cây bằng ngăn xếp tường minh (DFS lặp); xem [94. Binary Tree Inorder Traversal](#p0094), [144. Binary Tree Preorder Traversal](#p0144).
- Bảng băm với khóa là **đối tượng nút** (theo danh tính).
- Tìm điểm gặp của hai chuỗi con trỏ: [160. Intersection of Two Linked Lists](06-danh-sach-lien-ket.md#p0160).

### Ý tưởng và sơ đồ

Cây `[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]`, tìm LCA của `7` và `4`. Sau khi dựng bảng cha, hai chuỗi tổ tiên là:

```mermaid
flowchart LR
    P7["p = 7"] --> A2["2"] --> A5["5"] --> A3["3 (gốc)"]
    Q4["q = 4"] --> A2
```

Chuỗi của `p`: `{7, 2, 5, 3}`. Từ `q = 4` leo lên: `4` không có trong tập, lên `2`, có, nên LCA là `2`.

Toàn bộ quy trình:

```mermaid
flowchart TD
    S["parent = {root: null}<br/>stack = [root]"] --> C{"p và q đã có<br/>trong parent?"}
    C -- "Chưa" --> D["lấy một nút khỏi stack<br/>ghi parent cho các con, đẩy con vào"] --> C
    C -- "Rồi" --> E["đưa p và mọi tổ tiên của p<br/>vào tập ancestors"]
    E --> F{"q có trong ancestors?"}
    F -- "Chưa" --> G["q = parent[q]"] --> F
    F -- "Có" --> H(["trả về q"])
```

Với cách đệ quy, cây con gốc `2` nhận "có 7" từ trái và "có 4" từ phải, nên trả về chính nó; các nút phía trên chỉ chuyển tiếp kết quả đó lên gốc.

### Các bước giải

1. Khởi tạo `parent = {root: null}`, `stack = [root]`.
2. Trong khi `p` hoặc `q` chưa có trong `parent`: lấy một nút khỏi ngăn xếp; với mỗi con khác null, ghi `parent[con] = nút` và đẩy con vào.
3. Đi từ `p` lên theo `parent`, cho mọi nút gặp được vào tập `ancestors`.
4. Đi từ `q` lên cho tới khi gặp một nút thuộc `ancestors`; trả về nút đó.

### Độ phức tạp

- **Thời gian:** O(n): mỗi nút được duyệt nhiều nhất một lần, mỗi lần leo lên tối đa bằng chiều cao cây.
- **Bộ nhớ:** O(n) cho bảng cha, ngăn xếp và tập tổ tiên (cách đệ quy dùng O(h) cho ngăn xếp lời gọi).

### Sau bài này bạn nên biết

- Có **con trỏ cha** thì bài toán trên cây biến thành bài toán trên danh sách liên kết. Khi đề không cho, hãy tự dựng bảng cha.
- Mẫu đệ quy "mỗi cây con báo lên một kết quả, nút hiện tại tổng hợp" là xương sống của rất nhiều bài cây.
- Với cây có thể rất sâu, cân nhắc lời giải lặp để tránh tràn ngăn xếp lời gọi.
- Khi phải trả lời **nhiều** truy vấn LCA trên cùng một cây, người ta dùng kỹ thuật nhảy nhị phân (binary lifting) để mỗi truy vấn còn O(log n).

### Bài nâng cao gợi ý

- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235): phiên bản BST, có thể đi thẳng một đường.
- [1650. Lowest Common Ancestor of a Binary Tree III](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iii/): nút có sẵn con trỏ cha, đúng là bài hai danh sách gặp nhau.
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123): LCA của cả một nhóm nút, cần kết hợp độ sâu khi đệ quy.
- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483): nhập môn nhảy nhị phân, nền tảng cho LCA nhiều truy vấn.

### Bài liên quan (cùng tag)

- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [2096. Step-By-Step Directions From a Binary Tree Node to Another](#p2096) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [2509. Cycle Length Queries in a Tree](#p2509) (Binary Lifting, Binary Tree, Lowest Common Ancestor, Tree)
- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0257"></a>257. Binary Tree Paths

**Độ khó:** Dễ · **Tag:** String, Backtracking, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-paths/) · [Lời giải 4 ngôn ngữ](../../easy/0257-binary-tree-paths/) · **[▶ Xem hoạt hình](../../easy/0257-binary-tree-paths/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân, liệt kê mọi đường đi từ gốc xuống một **lá**, mỗi đường viết thành chuỗi các giá trị nối bằng `->`. Thứ tự các đường không quan trọng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `binaryTreePaths(root: TreeNode) → string[]`

```text
root = [1, 2, 3, null, 5]
→ ["1->2->5", "1->3"]

root = [1]
→ ["1"]

root = [-1, -2, null, -3]
→ ["-1->-2->-3"]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Cây có hai lá là `5` và `3`. Nút `2` chỉ có con phải là `5`, nên đường xuống lá này là `1->2->5`. Lá `3` nối thẳng với gốc, cho đường `1->3`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 100]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Quan sát:** một đường gốc-lá chính là thứ mà phép **duyệt theo chiều sâu (DFS)** vạch ra khi đi từ gốc xuống. Chỉ cần mang theo "đường đã đi" khi đi xuống, và ghi lại nó khi tới lá.
- **Câu hỏi then chốt:** "đường đã đi" nên lưu thế nào?
  - **Cách 1, chuỗi riêng cho mỗi nhánh:** mỗi nút con nhận một chuỗi mới = chuỗi của cha + `->` + giá trị con. Không có gì phải hoàn tác khi quay lui, vì mỗi nhánh có bản sao của riêng nó.
  - **Cách 2, một danh sách dùng chung (quay lui):** thêm giá trị khi đi xuống, bỏ đi khi quay lên. Tiết kiệm bộ nhớ trung gian hơn, nhưng phải nhớ bước hoàn tác.
- Lời giải dùng cách 1 với **ngăn xếp tường minh** gồm các cặp `(nút, đường)`, tránh tràn ngăn xếp đệ quy với cây dạng chuỗi rất sâu.
- **Cạm bẫy:** chỉ **lá** (không có con nào) mới kết thúc một đường. Một nút chỉ có một con không phải là lá; nếu kiểm tra "thiếu một con" sẽ ghi ra đường dở dang.

### Kiến thức cần có trước

- Cây nhị phân và duyệt theo chiều sâu: [94. Binary Tree Inorder Traversal](#p0094), [144. Binary Tree Preorder Traversal](#p0144).
- Dùng ngăn xếp tường minh thay đệ quy.
- Quay lui (backtracking) cơ bản: [46. Permutations](09-quay-lui.md#p0046).

### Ý tưởng và sơ đồ

Với cây `[1, 2, 3, null, 5]` (nút 2 có con phải là 5):

```mermaid
flowchart TD
    N1["1<br/>đường: '1'"] --> N2["2<br/>đường: '1->2'"]
    N1 --> N3["3 (lá)<br/>ghi '1->3'"]
    N2 --> N5["5 (lá)<br/>ghi '1->2->5'"]
```

Nút 2 chỉ có một con nên không phải lá; nó chỉ truyền đường xuống cho 5. Kết quả: `["1->2->5", "1->3"]`.

Xử lý mỗi phần tử lấy ra khỏi ngăn xếp:

```mermaid
flowchart TD
    P["Lấy (node, path)"] --> Q{"node là lá?"}
    Q -- "Có" --> R["Thêm path vào kết quả"]
    Q -- "Không" --> C["Với mỗi con khác rỗng:<br/>đẩy (con, path + '->' + con.val)"]
    R --> NX{"Ngăn xếp còn phần tử?"}
    C --> NX
    NX -- "Có" --> P
    NX -- "Không" --> E(["Trả về kết quả"])
```

### Các bước giải

1. Nếu cây rỗng, trả về danh sách rỗng.
2. Đẩy `(root, str(root.val))` vào ngăn xếp.
3. Lấy `(node, path)` ra; nếu `node` không có con nào, thêm `path` vào kết quả.
4. Ngược lại, với mỗi con khác rỗng, đẩy `(con, path + "->" + con.val)`.
5. Khi ngăn xếp rỗng, trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n · h) với `h` là chiều cao cây: mỗi nút thăm một lần, nhưng tạo chuỗi tốn thời gian tỉ lệ độ dài đường.
- **Bộ nhớ:** O(n · h) trong trường hợp xấu nhất cho các chuỗi đang lưu, cộng phần đầu ra.

### Sau bài này bạn nên biết

- Mẫu **"mang trạng thái từ gốc xuống, chốt ở lá"**: dùng cho mọi bài về đường gốc-lá (tổng, chuỗi, số ghép từ chữ số).
- Hai cách giữ đường đi: **sao chép theo nhánh** (đơn giản, không cần hoàn tác) và **danh sách dùng chung** (quay lui, phải bỏ phần tử khi quay lên).
- Điều kiện lá là **cả hai con đều rỗng**; đây là lỗi hay gặp nhất ở nhóm bài này.
- Giá trị âm vẫn nối bình thường, ví dụ `-1->-2`; đừng tách chuỗi theo dấu `-`.

### Bài nâng cao gợi ý

- [112. Path Sum](#p0112): có đường gốc-lá nào có tổng bằng đích không; cùng điều kiện lá.
- [113. Path Sum II](#p0113): liệt kê mọi đường gốc-lá có tổng bằng đích, luyện quay lui với danh sách dùng chung.
- [129. Sum Root to Leaf Numbers](#p0129): ghép chữ số dọc đường đi thành số, mang giá trị từ gốc xuống.
- [988. Smallest String Starting From Leaf](#p0988): đường đọc ngược từ lá lên, phải so sánh chuỗi cẩn thận.

### Bài liên quan (cùng tag)

- [988. Smallest String Starting From Leaf](#p0988) (Backtracking, Binary Tree, Depth-First Search, String, Tree)
- [113. Path Sum II](#p0113) (Backtracking, Binary Tree, Depth-First Search, Tree)
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Binary Tree, Depth-First Search, String, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Tree, Depth-First Search, String, Tree)
- [606. Construct String from Binary Tree](04-xu-ly-chuoi.md#p0606) (Binary Tree, Depth-First Search, String, Tree)
- [1028. Recover a Tree From Preorder Traversal](#p1028) (Binary Tree, Depth-First Search, String, Tree)

---

## <a id="p0337"></a>337. House Robber III

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/house-robber-iii/) · [Lời giải 4 ngôn ngữ](../../medium/0337-house-robber-iii/) · **[▶ Xem hoạt hình](../../medium/0337-house-robber-iii/animation.html)**

### Bài toán hỏi gì

Các ngôi nhà được xếp thành một cây nhị phân, mỗi nút giữ một số tiền. Chọn một tập nút có tổng tiền lớn nhất sao cho không có hai nút nào được chọn mà nút này là **cha trực tiếp** của nút kia.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rob(root: TreeNode) → int`

```text
root = [3, 2, 3, null, 3, null, 1]
→ 7

root = [3, 4, 5, 1, 3, null, 1]
→ 9

root = [7]
→ 7
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Chọn gốc `3` cùng hai nút ở tầng dưới cùng là `3` và `1`, được `3 + 3 + 1 = 7`. Không nút nào trong số này là cha của nút khác. Nếu lấy hai nút ở tầng giữa thì chỉ được `2 + 3 = 5`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `0 ≤ Node.val ≤ 10⁴`

### Cách nghĩ

- **Vét cạn:** với mỗi nút thử "lấy" hoặc "bỏ", O(2ⁿ). Một cải tiến tự nhiên là đệ quy `best(node) = max(node.val + best(4 cháu), best(2 con))`, nhưng cùng một cháu bị tính lại từ nhiều nhánh, nên vẫn chậm nếu không ghi nhớ.
- **Câu hỏi mở khóa:** *"Để quyết định ở nút cha, cha cần biết gì về cây con?"* Cha chỉ cần biết hai con số của mỗi con: tổng tốt nhất khi **con được lấy**, và khi **con bị bỏ**. Ràng buộc chỉ đi qua cạnh cha–con, nên ngoài hai số đó, mọi chi tiết bên dưới đều không ảnh hưởng.
- Vậy mỗi nút trả lên một cặp `(take, skip)`:
  - `take = val + left.skip + right.skip` (đã lấy nút này thì hai con phải bỏ);
  - `skip = max(left) + max(right)` (nút này bỏ thì mỗi con tự chọn phương án tốt hơn).
- Đây là **quy hoạch động trên cây**: trạng thái là "nút + trạng thái của chính nút đó", tính theo **hậu thứ tự** (con trước, cha sau). So với House Robber trên mảng ([198. House Robber](10-quy-hoach-dong.md#p0198)), "nhà trước đó" được thay bằng "các con".
- Cây có thể là một chuỗi dài 10⁴ nút, nên lời giải trong repo không đệ quy: thu thập nút theo tiền thứ tự bằng ngăn xếp, rồi duyệt **ngược** danh sách đó. Thứ tự ngược của tiền thứ tự luôn xử lý con trước cha.

### Kiến thức cần có trước

- House Robber trên mảng: [198. House Robber](10-quy-hoach-dong.md#p0198) (trạng thái lấy/bỏ).
- Duyệt cây theo hậu thứ tự, duyệt cây bằng ngăn xếp: [94. Binary Tree Inorder Traversal](#p0094), [144. Binary Tree Preorder Traversal](#p0144), [145. Binary Tree Postorder Traversal](#p0145).
- Ý tưởng "hàm đệ quy trả về nhiều giá trị" như [124. Binary Tree Maximum Path Sum](#p0124).

### Ý tưởng và sơ đồ

Với cây `[3, 4, 5, 1, 3, null, 1]`, mỗi nút ghi `(take, skip)`:

```mermaid
flowchart TD
    R["3<br/>take = 3 + 4 + 1 = 8<br/>skip = max(4,4) + max(5,1) = 9"]
    A["4<br/>take = 4 + 0 + 0 = 4<br/>skip = 1 + 3 = 4"]
    B["5<br/>take = 5 + 0 = 5<br/>skip = 1"]
    C["1<br/>(1, 0)"]
    D["3<br/>(3, 0)"]
    E["1<br/>(1, 0)"]
    R --> A
    R --> B
    A --> C
    A --> D
    B --> E
    R --> ANS(["Đáp án = max(8, 9) = 9"])
```

Phương án 9 là lấy `4` và `5` (hai con của gốc), bỏ gốc và các cháu.

Quy tắc chuyển trạng thái tại một nút:

```mermaid
flowchart LR
    L["Con trái: (lt, ls)"] --> T["take = val + ls + rs"]
    Rr["Con phải: (rt, rs)"] --> T
    L --> S["skip = max(lt, ls) + max(rt, rs)"]
    Rr --> S
    T --> P["Gửi (take, skip) lên cha"]
    S --> P
```

Nút rỗng trả `(0, 0)`, nhờ vậy lá không cần xử lý riêng.

### Các bước giải

1. Cây rỗng thì trả về 0.
2. Duyệt tiền thứ tự bằng ngăn xếp, lưu các nút vào danh sách `order`.
3. Duyệt `order` từ cuối về đầu; với mỗi nút lấy cặp của hai con (con thiếu là `(0, 0)`), tính `take` và `skip`, lưu vào bảng băm.
4. Trả về `max(take, skip)` của gốc.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được tính đúng một lần.
- **Bộ nhớ:** O(n) cho danh sách nút và bảng lưu cặp giá trị.

### Sau bài này bạn nên biết

- **DP trên cây:** trạng thái gắn với nút, có thêm một "cờ" mô tả nút đó (lấy/bỏ, có camera/không...). Kết quả của con được gộp lên cha theo hậu thứ tự.
- Khi đệ quy "nhảy cóc" xuống cháu, hãy nghĩ ngay đến việc **trả về nhiều giá trị** để cha không phải đi xuống hai tầng.
- Nhầm lẫn thường gặp: nghĩ rằng chỉ cần lấy xen kẽ theo tầng (tầng chẵn hoặc tầng lẻ). Phản ví dụ: chuỗi `4 → 1 → 2 → 3`, đáp án là `4 + 3 = 7`, không thuộc cùng một tập tầng chẵn/lẻ.
- Với cây sâu, nên tránh đệ quy hoặc tăng giới hạn ngăn xếp.

### Bài nâng cao gợi ý

- [213. House Robber II](10-quy-hoach-dong.md#p0213): phiên bản mảng vòng, tách thành hai bài mảng thẳng.
- [968. Binary Tree Cameras](#p0968): DP trên cây với ba trạng thái cho mỗi nút.
- [124. Binary Tree Maximum Path Sum](#p0124): hàm trên cây trả về một giá trị cho cha nhưng cập nhật đáp án toàn cục.
- [543. Diameter of Binary Tree](#p0543): cùng mẫu hậu thứ tự, gộp thông tin hai con.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [968. Binary Tree Cameras](#p0968) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1372. Longest ZigZag Path in a Binary Tree](#p1372) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1373. Maximum Sum BST in Binary Tree](#p1373) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](#p0543) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p0404"></a>404. Sum of Left Leaves

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-left-leaves/) · [Lời giải 4 ngôn ngữ](../../easy/0404-sum-of-left-leaves/) · **[▶ Xem hoạt hình](../../easy/0404-sum-of-left-leaves/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân, tính tổng giá trị của mọi **lá** là **con trái** của nút cha nó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumOfLeftLeaves(root: TreeNode) → int`

```text
root = [3, 9, 20, null, null, 15, 7]
→ 24

root = [1]
→ 0

root = []
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây có hai lá là con trái: `9` là con trái của `3`, còn `15` là con trái của `20`. Lá `7` là con phải nên không tính. Tổng là `9 + 15 = 24`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 1000]` (riêng ví dụ thứ ba thử thêm cây rỗng)
- `-1000 ≤ Node.val ≤ 1000`

### Cách nghĩ

- Duyệt cây (DFS hay BFS đều được) là điều hiển nhiên. Cái khó duy nhất: khi đứng tại một lá, ta **không biết** nó là con trái hay con phải, vì nút không có con trỏ ngược lên cha.
- **Quan sát:** thông tin "là con trái" thuộc về **đường đi** tới nút, không thuộc về nút. Vậy hãy để cha **truyền xuống** thông tin này: khi đẩy con trái vào ngăn xếp (hoặc gọi đệ quy), kèm cờ `true`; con phải kèm `false`.
- Cách khác tương đương: đứng ở cha và hỏi "con trái của tôi có phải lá không?". Cả hai đều đúng; cách truyền cờ tổng quát hơn vì nó là mẫu "mang thêm ngữ cảnh khi duyệt cây" dùng ở rất nhiều bài.
- Gốc không phải con của ai, nên cây chỉ có một nút cho tổng 0.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu bằng đệ quy hoặc ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094), [104. Maximum Depth of Binary Tree](#p0104)).
- Định nghĩa lá: nút không có con nào.

### Ý tưởng và sơ đồ

Với cây `[3, 9, 20, null, null, 15, 7]`:

```mermaid
flowchart TD
    N3["3 (gốc)"] -- "trái" --> N9["9: lá, cờ trái<br/>cộng 9"]
    N3 -- "phải" --> N20["20"]
    N20 -- "trái" --> N15["15: lá, cờ trái<br/>cộng 15"]
    N20 -- "phải" --> N7["7: lá, cờ phải<br/>bỏ qua"]
```

Tổng là 9 + 15 = 24. Quyết định tại mỗi nút lấy ra khỏi ngăn xếp:

```mermaid
flowchart TD
    P["Lấy (node, isLeft)"] --> Q{"node là lá?"}
    Q -- "Có" --> L{"isLeft?"}
    L -- "Có" --> ADD["total += node.val"]
    L -- "Không" --> NONE["Không làm gì"]
    Q -- "Không" --> PUSH["Đẩy (left, true)<br/>và (right, false)"]
```

### Các bước giải

1. Nếu cây rỗng, trả 0. Ngược lại đẩy `(root, false)` vào ngăn xếp.
2. Lấy `(node, isLeft)` ra. Nếu `node` là lá và `isLeft` đúng, cộng giá trị vào tổng.
3. Nếu không phải lá, đẩy các con tồn tại kèm cờ tương ứng.
4. Khi ngăn xếp rỗng, trả tổng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, h là chiều cao cây (O(n) khi cây suy biến thành đường thẳng).

### Sau bài này bạn nên biết

- Mẫu **truyền ngữ cảnh xuống khi duyệt**: cờ trái/phải, độ sâu, tổng đường đi, khoảng giá trị hợp lệ... Thông tin phụ thuộc đường đi thì gắn vào phần tử ngăn xếp hoặc tham số đệ quy.
- Phân biệt "con trái" và "lá trái": một con trái có con thì không được tính.
- Viết bằng ngăn xếp tránh tràn ngăn xếp gọi hàm khi cây rất sâu.

### Bài nâng cao gợi ý

- [112. Path Sum](#p0112): truyền tổng còn lại xuống để kiểm tra tại lá.
- [129. Sum Root to Leaf Numbers](#p0129): truyền số đang ghép xuống, cộng ở lá.
- [513. Find Bottom Left Tree Value](#p0513): tìm nút trái nhất ở tầng sâu nhất, lại là bài "biết mình đang ở đâu".
- [257. Binary Tree Paths](#p0257): truyền cả đường đi xuống để in tại lá.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0427"></a>427. Construct Quad Tree

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Tree, Matrix · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-quad-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0427-construct-quad-tree/) · **[▶ Xem hoạt hình](../../medium/0427-construct-quad-tree/animation.html)**

### Bài toán hỏi gì

Cho một lưới vuông chỉ gồm 0 và 1, cạnh là lũy thừa của 2. Hãy biểu diễn nó bằng **cây tứ phân** (quad tree): một ô vuông chỉ chứa một loại giá trị thì thành **lá** mang giá trị đó; ô vuông lẫn lộn thì thành **nút trong** có bốn con ứng với bốn phần tư: trên trái, trên phải, dưới trái, dưới phải. Trả về gốc cây.

LeetCode gọi lớp nút là `Node`; trong repo này nó tên là `QuadNode` (các trường `val`, `isLeaf`, `topLeft`, `topRight`, `bottomLeft`, `bottomRight`).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `construct(grid: int[][]) → QuadNode`

```text
grid = [[0, 1], [1, 0]]
→ [[0, 1], [1, 0], [1, 1], [1, 1], [1, 0]]

grid = [[1]]
→ [[1, 1]]

grid = [[0]]
→ [[1, 0]]
```

- Cây được viết theo từng tầng, mỗi nút là `[isLeaf, val]`; `null` là chỗ không có nút.

### Giải thích ví dụ

Lưới có cả 0 lẫn 1 nên gốc là nút trong, viết `[0, 1]`. Bốn phần tư mỗi phần chỉ có một ô nên đều là lá: trên trái `0` thành `[1, 0]`, trên phải và dưới trái `1` thành `[1, 1]`, dưới phải `0` thành `[1, 0]`. Riêng `val` của nút trong ghi gì cũng được.

### Giới hạn

- `n = grid.length = grid[i].length`
- `n = 2^x` với `0 ≤ x ≤ 6`

### Cách nghĩ

- **Định nghĩa đã là đệ quy:** "một ô vuông là lá, hoặc là bốn ô vuông nhỏ hơn". Gặp định nghĩa như vậy, nghĩ ngay tới **chia để trị**: giải bốn bài toán con cùng dạng rồi ghép lại.
- **Cách làm từ trên xuống ngây thơ:** với mỗi ô vuông, quét toàn bộ để hỏi "có đồng nhất không?"; nếu không thì chia bốn và làm lại. Mỗi tầng đệ quy lại quét cả lưới một lần, có `log n` tầng, nên tốn O(n² log n). Có thể vá bằng tổng tiền tố 2D để hỏi "tổng ô vuông = 0 hoặc = diện tích?" trong O(1), nhưng còn cách gọn hơn.
- **Câu hỏi then chốt:** thông tin "ô vuông này đồng nhất" có suy ra được từ các ô con không? Có: ô vuông đồng nhất **khi và chỉ khi** bốn phần tư của nó đều là lá và cùng giá trị.
- Vậy hãy **đảo thứ tự**: dựng bốn con trước (từ dưới lên), rồi mới quyết định. Nếu bốn con là bốn lá giống nhau, gộp thành một lá; nếu không, tạo nút trong. Mỗi ô của lưới chỉ được đọc đúng một lần, ở đáy đệ quy (ô 1 x 1).
- Bài này dạy một thói quen tốt: khi một tính chất của cha được quyết định hoàn toàn bởi tính chất của con, hãy tính nó **trên đường quay về** của đệ quy thay vì tính lại từ đầu.

### Kiến thức cần có trước

- Đệ quy và chia để trị (xem [108. Convert Sorted Array to Binary Search Tree](#p0108) hay [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) cho cây nhị phân).
- Duyệt cây theo chiều rộng để hiểu cách LeetCode ghi cây thành mảng ([102. Binary Tree Level Order Traversal](#p0102)).
- Chỉ số hàng, cột trong ma trận và cách cắt một ô vuông thành bốn phần tư.

### Ý tưởng và sơ đồ

Hàm `build(row, col, size)` mô tả ô vuông có góc trên trái `(row, col)` và cạnh `size`. Cây đệ quy với lưới 4 x 4 trong đó chỉ một ô bằng 1:

```mermaid
flowchart TD
    R["build(0,0,4)"] --> A["trên trái (0,0,2)<br/>4 lá 0 → gộp: lá 0"]
    R --> B["trên phải (0,2,2)<br/>4 lá 0 → gộp: lá 0"]
    R --> C["dưới trái (2,0,2)<br/>4 lá 0 → gộp: lá 0"]
    R --> D["dưới phải (2,2,2)<br/>lá 1, 0, 0, 0 → khác nhau"]
    D --> D1["nút trong với 4 lá"]
    A & B & C & D1 --> F(["gốc: không gộp được → nút trong"])
```

Quyết định ở mỗi nút sau khi bốn con đã xong:

```mermaid
flowchart LR
    S{"size == 1?"} -- "có" --> L(["lá mang grid[row][col]"])
    S -- "không" --> K["dựng 4 con, mỗi con cạnh size/2"]
    K --> Q{"cả 4 là lá<br/>và cùng giá trị?"}
    Q -- "có" --> M(["gộp thành 1 lá"])
    Q -- "không" --> N(["nút trong, val tùy ý"])
```

Với nút trong, `val` không có ý nghĩa (LeetCode chấp nhận cả hai giá trị), ta đặt `true`. Bộ kiểm thử đọc cây theo thứ tự tầng thành các cặp `[isLeaf, val]`; một lá luôn kéo theo bốn `null` cho bốn con vắng mặt, và nút trong luôn hiện là `[0, 1]`.

### Các bước giải

1. `build(row, col, size)`: nếu `size == 1`, trả lá mang giá trị `grid[row][col] == 1`.
2. Ngược lại, `half = size / 2`; dựng bốn con tại `(row, col)`, `(row, col + half)`, `(row + half, col)`, `(row + half, col + half)`.
3. Nếu cả bốn là lá và cùng `val`, trả một lá mới với `val` đó.
4. Nếu không, trả nút trong có bốn con vừa dựng.
5. Đáp án là `build(0, 0, n)`.

### Độ phức tạp

- **Thời gian:** O(n²): mỗi ô đọc một lần, tổng số ô vuông con các cỡ chỉ khoảng 4/3 số ô.
- **Bộ nhớ:** O(log n) cho ngăn xếp đệ quy, cộng các nút được tạo (tối đa O(n²) khi lưới lẫn lộn hoàn toàn).

### Sau bài này bạn nên biết

- **Chia để trị từ dưới lên:** tính tính chất của cha từ kết quả của con, tránh quét lại dữ liệu ở mỗi tầng.
- Cách **cắt ô vuông thành bốn phần tư** bằng tọa độ góc và nửa cạnh; giữ thứ tự bốn con đúng như đề (trên trái, trên phải, dưới trái, dưới phải).
- Cây tứ phân là cấu trúc nén ảnh và chỉ mục không gian kinh điển: vùng đồng nhất càng lớn thì cây càng nhỏ.
- Lỗi hay gặp: so sánh `val` của các con mà quên kiểm tra chúng có phải lá không (một nút trong có `val = true` không có nghĩa là cả vùng toàn 1).

### Bài nâng cao gợi ý

- [558. Logical OR of Two Binary Grids Represented as Quad-Trees](#p0558): làm phép OR trực tiếp trên hai cây tứ phân, cũng gộp bốn lá giống nhau trên đường quay về.
- [304. Range Sum Query 2D - Immutable](18-mang-cong-don-va-cay-fenwick.md#p0304): tổng tiền tố 2D, công cụ để hỏi "vùng này đồng nhất không" trong O(1) nếu đi từ trên xuống.
- [108. Convert Sorted Array to Binary Search Tree](#p0108): chia để trị trên mảng để dựng cây cân bằng, cùng khuôn "chia đôi, dựng con, ghép cha".

### Bài liên quan (cùng tag)

- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (Array, Divide and Conquer, Tree)
- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106) (Array, Divide and Conquer, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Array, Divide and Conquer, Tree)
- [240. Search a 2D Matrix II](08-tim-kiem-nhi-phan.md#p0240) (Array, Divide and Conquer, Matrix)
- [654. Maximum Binary Tree](#p0654) (Array, Divide and Conquer, Tree)
- [889. Construct Binary Tree from Preorder and Postorder Traversal](#p0889) (Array, Divide and Conquer, Tree)

---

## <a id="p0429"></a>429. N-ary Tree Level Order Traversal

**Độ khó:** Trung bình · **Tag:** Tree, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/n-ary-tree-level-order-traversal/) · [Lời giải 4 ngôn ngữ](../../medium/0429-n-ary-tree-level-order-traversal/) · **[▶ Xem hoạt hình](../../medium/0429-n-ary-tree-level-order-traversal/animation.html)**

### Bài toán hỏi gì

Cho gốc của một **cây N-phân** (mỗi nút có thể có bao nhiêu con cũng được). Trả về giá trị các nút gom theo độ sâu: mỗi tầng một danh sách, từ gốc xuống dưới, trong mỗi tầng đọc từ trái sang phải.

LeetCode gọi lớp nút là `Node`; trong repo này nó tên là `NaryNode` (`val`, `children`).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `levelOrder(root: NaryNode) → int[][]`

```text
root = [1, null, 3, 2, 4, null, 5, 6]
→ [[1], [3, 2, 4], [5, 6]]

root = [1, null, 2, 3, 4, 5, null, null, 6, 7, null, 8, null, 9, 10, null, null, 11, null, 12, null, 13, null, null, 14]
→ [[1], [2, 3, 4, 5], [6, 7, 8, 9, 10], [11, 12, 13], [14]]

root = []
→ []
```

- Cây được viết theo từng tầng; mỗi `null` ngăn cách nhóm con của hai nút cha liên tiếp.

### Giải thích ví dụ

Gốc `1` đứng một mình ở tầng đầu. Ba con của nó là `3, 2, 4` tạo thành tầng thứ hai. Chỉ nút `3` có con, là `5` và `6`, nên tầng cuối là `[5, 6]`.

### Giới hạn

- Chiều cao của cây N-phân không vượt quá `1000`
- Tổng số nút nằm trong khoảng `[0, 10⁴]`

### Cách nghĩ

- **Nhận dạng:** "gom theo tầng" là dấu hiệu của **duyệt theo chiều rộng (BFS)**. Đây chính là [102. Binary Tree Level Order Traversal](#p0102) nhưng thay "con trái, con phải" bằng "mọi con trong `children`".
- **Cách ngây thơ:** DFS kèm độ sâu, thêm giá trị vào `result[depth]`. Cách này cũng đúng (vì DFS thăm con theo thứ tự trái sang phải nên mỗi tầng vẫn đúng thứ tự), nhưng BFS diễn đạt ý "theo tầng" trực tiếp hơn.
- **Câu hỏi then chốt của BFS theo tầng:** làm sao biết một tầng **kết thúc** ở đâu? Có hai cách quen thuộc: giữ hàng đợi và đếm số phần tử của tầng hiện tại trước khi xử lý; hoặc gọn hơn, giữ **cả tầng hiện tại thành một danh sách**, tầng sau là nối tất cả con của các nút trong tầng này.
- Với cách thứ hai, không cần đánh dấu ranh giới gì cả: mỗi vòng lặp là đúng một tầng.

### Kiến thức cần có trước

- Duyệt cây theo tầng với cây nhị phân ([102. Binary Tree Level Order Traversal](#p0102)).
- Hàng đợi, hoặc tư duy "tầng hiện tại → tầng kế tiếp".
- Cách LeetCode ghi cây N-phân thành mảng: gốc, `null`, rồi lần lượt nhóm con của từng nút theo thứ tự tầng, mỗi nhóm kết thúc bằng `null`.

### Ý tưởng và sơ đồ

Với cây `[1, null, 3, 2, 4, null, 5, 6]` (gốc 1 có con 3, 2, 4; nút 3 có con 5, 6):

```mermaid
flowchart TD
    N1["1"] --> N3["3"]
    N1 --> N2["2"]
    N1 --> N4["4"]
    N3 --> N5["5"]
    N3 --> N6["6"]
```

Mỗi vòng lặp biến tầng hiện tại thành một dòng kết quả và sinh ra tầng kế tiếp:

```mermaid
flowchart LR
    L0["tầng = [1]<br/>ghi [1]"] -- "nối các con" --> L1["tầng = [3, 2, 4]<br/>ghi [3, 2, 4]"]
    L1 -- "nối các con" --> L2["tầng = [5, 6]<br/>ghi [5, 6]"]
    L2 -- "không còn con" --> E(["dừng: [[1], [3,2,4], [5,6]]"])
```

Thứ tự trong tầng kế tiếp tự động đúng: ta đi các nút của tầng hiện tại từ trái sang phải, và với mỗi nút lại đi các con từ trái sang phải.

### Các bước giải

1. Nếu `root` rỗng, trả `[]`. Ngược lại `level = [root]`.
2. Khi `level` còn phần tử: thêm danh sách giá trị của `level` vào kết quả.
3. Tạo `next` gồm mọi con của mọi nút trong `level`, theo thứ tự; gán `level = next`.
4. Trả kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đưa vào một tầng và đọc một lần.
- **Bộ nhớ:** O(w) với `w` là độ rộng lớn nhất của một tầng (chưa kể đầu ra).

### Sau bài này bạn nên biết

- Khuôn **BFS theo tầng** dùng chung cho mọi loại cây (nhị phân, N-phân) và cả đồ thị không trọng số.
- Hai cách tách tầng: đếm kích thước hàng đợi, hoặc giữ danh sách tầng hiện tại; cách sau dễ đọc và khó sai.
- Cây N-phân chỉ khác cây nhị phân ở chỗ duyệt `children`; đừng quên trường hợp `children` rỗng (lá) và cây rỗng.
- Đọc hiểu định dạng mảng của LeetCode cho cây N-phân: `null` ngăn cách **nhóm con** chứ không đánh dấu vị trí con trái/phải như cây nhị phân.

### Bài nâng cao gợi ý

- [559. Maximum Depth of N-ary Tree](#p0559): số tầng của cây N-phân, đếm được bằng chính vòng lặp BFS này.
- [589. N-ary Tree Preorder Traversal](#p0589): duyệt theo chiều sâu, nên làm cả bản đệ quy lẫn bản dùng ngăn xếp.
- [590. N-ary Tree Postorder Traversal](#p0590): duyệt hậu thứ tự, mẹo đảo ngược thứ tự tiền thứ tự.
- [103. Binary Tree Zigzag Level Order Traversal](#p0103): BFS theo tầng nhưng đổi chiều đọc ở mỗi tầng.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Breadth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Breadth-First Search, Tree)
- [102. Binary Tree Level Order Traversal](#p0102) (Breadth-First Search, Tree)
- [103. Binary Tree Zigzag Level Order Traversal](#p0103) (Breadth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Breadth-First Search, Tree)
- [107. Binary Tree Level Order Traversal II](#p0107) (Breadth-First Search, Tree)

---

## <a id="p0437"></a>437. Path Sum III

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/path-sum-iii/) · [Lời giải 4 ngôn ngữ](../../medium/0437-path-sum-iii/) · **[▶ Xem hoạt hình](../../medium/0437-path-sum-iii/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân và một giá trị đích, đếm số đường đi **hướng xuống** (từ một nút tới một nút con cháu của nó, không bắt buộc bắt đầu ở gốc hay kết thúc ở lá) có tổng các giá trị bằng đích.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pathSum(root: TreeNode, targetSum: int) → int`

```text
root = [10, 5, -3, 3, 2, null, 11, 3, -2, null, 1], targetSum = 8
→ 3

root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1]
targetSum = 22
→ 3

root = [], targetSum = 0
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ba đường đi xuống có tổng 8 là `5 → 3`, `5 → 2 → 1` và `-3 → 11`. Không đường nào bắt đầu từ gốc `10`, và đường `5 → 3` cũng không kết thúc ở lá.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 1000]`
- `-10⁹ ≤ Node.val ≤ 10⁹`
- `-1000 ≤ targetSum ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** từ mỗi nút, DFS xuống mọi đường và cộng dần. Mỗi nút làm điểm xuất phát tốn O(chiều cao) đến O(n), tổng O(n·h), tệ nhất O(n²) với cây dạng chuỗi.
- **Câu hỏi đúng:** thay vì hỏi "từ nút này đi xuống được bao nhiêu đường?", hãy hỏi "có bao nhiêu đường **kết thúc** tại nút này?". Đường kết thúc tại nút hiện tại là một **đoạn đuôi** của đường từ gốc tới nó.
- Gọi `prefix(x)` là tổng từ gốc tới `x`. Tổng của đoạn từ ngay dưới tổ tiên `a` tới `x` là `prefix(x) − prefix(a)`. Muốn nó bằng `target` thì `prefix(a) = prefix(x) − target`. Vậy chỉ cần **đếm có bao nhiêu tổ tiên có tổng tiền tố bằng `prefix(x) − target`**.
- Đây chính là bài "đếm mảng con có tổng bằng k" ([560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560)), áp dụng trên **đường đi từ gốc**. Điểm khác duy nhất: khi DFS quay lui khỏi một nút, phải **gỡ** tiền tố của nó khỏi bảng, vì nhánh anh em không nằm trên cùng đường.
- Nhớ thêm tiền tố rỗng `0` với số lần 1, để đường bắt đầu ngay từ gốc cũng được đếm.

### Kiến thức cần có trước

- DFS trên cây và quay lui (thêm vào khi đi xuống, gỡ ra khi đi lên).
- Tổng tiền tố cộng bảng băm đếm, mẫu "phần bù" của [1. Two Sum](01-mang-va-bang-bam.md#p0001).
- Các bài tổng đường đi dễ hơn: [112. Path Sum](#p0112), [113. Path Sum II](#p0113).

### Ý tưởng và sơ đồ

Cây ví dụ (đích 8), mỗi nút ghi kèm tổng tiền tố:

```mermaid
flowchart TD
    N10["10 (10)"] --> N5["5 (15)"]
    N10 --> Nm3["−3 (7)"]
    N5 --> N3["3 (18)<br/>cần 18 − 8 = 10: có 1<br/>đường 5 → 3"]
    N5 --> N2["2 (17)"]
    Nm3 --> N11["11 (18)<br/>cần 18 − 8 = 10: có 1<br/>đường −3 → 11"]
    N3 --> N3b["3 (21)"]
    N3 --> Nm2["−2 (16)"]
    N2 --> N1["1 (18)<br/>cần 10: có 1<br/>đường 5 → 2 → 1"]
```

Ba đường: `5 → 3`, `5 → 2 → 1`, `−3 → 11`. Mỗi đường được tìm thấy đúng một lần, tại nút **cuối** của nó.

Vòng đời của bảng `seen` tại mỗi nút:

```mermaid
flowchart LR
    A["Vào nút<br/>total = above + val"] --> B["result += seen[total − target]"]
    B --> C["seen[total] += 1"]
    C --> D["DFS con trái, con phải"]
    D --> E["seen[total] −= 1<br/>(rời khỏi đường)"]
```

### Các bước giải

1. Khởi tạo `seen = {0: 1}`, `result = 0`.
2. DFS từ gốc với `above = 0`; tại mỗi nút tính `total = above + val`.
3. Cộng `seen[total − target]` vào `result`, rồi tăng `seen[total]`.
4. Đệ quy vào hai con với `total`.
5. Giảm `seen[total]` trước khi quay về cha.
6. Trả về `result`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút xử lý một lần với thao tác bảng băm O(1).
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy và bảng băm (tệ nhất O(n) với cây lệch).

### Sau bài này bạn nên biết

- **Tổng tiền tố + bảng băm** không chỉ dùng cho mảng; trên cây, "mảng" là đường đi từ gốc tới nút hiện tại.
- Đếm theo **điểm kết thúc** giúp mỗi đối tượng được đếm đúng một lần.
- Bẫy tràn số: giá trị nút tới 10⁹, tổng có thể vượt 32 bit; C# phải dùng `long`.
- Bẫy quay lui: quên gỡ `seen[total]` sẽ ghép nhầm tiền tố của nhánh khác.

### Bài nâng cao gợi ý

- [560. Subarray Sum Equals K](18-mang-cong-don-va-cay-fenwick.md#p0560): phiên bản trên mảng của cùng kỹ thuật.
- [113. Path Sum II](#p0113): liệt kê các đường gốc tới lá có tổng bằng đích, luyện quay lui trên cây.
- [124. Binary Tree Maximum Path Sum](#p0124): đường đi tùy ý (không cần hướng xuống) có tổng lớn nhất, cần tư duy "đường đi qua nút".

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0449"></a>449. Serialize and Deserialize BST

**Độ khó:** Trung bình · **Tag:** String, Tree, Depth-First Search, Breadth-First Search, Design, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/serialize-and-deserialize-bst/) · [Lời giải 4 ngôn ngữ](../../medium/0449-serialize-and-deserialize-bst/) · **[▶ Xem hoạt hình](../../medium/0449-serialize-and-deserialize-bst/animation.html)**

### Bài toán hỏi gì

Viết cặp hàm mã hóa một **cây nhị phân tìm kiếm** (BST) thành chuỗi và giải mã chuỗi đó thành đúng cây ban đầu. Định dạng tự chọn, nhưng chuỗi càng gọn càng tốt.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
Codec()
serialize(root: TreeNode) → string
deserialize(data: string) → TreeNode
```

Ví dụ, các lệnh được gọi lần lượt:

```text
Codec()
serialize([2, 1, 3])
Codec()
deserialize(kết quả của serialize) → [2, 1, 3]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây có gốc `2`, con trái `1`, con phải `3`, đúng là một BST. `serialize` đổi cây thành một chuỗi theo định dạng tự chọn, rồi một đối tượng `Codec` mới chỉ đọc chuỗi đó mà vẫn dựng lại đúng `[2, 1, 3]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `0 ≤ Node.val ≤ 10⁴`
- Cây đầu vào chắc chắn là một cây nhị phân tìm kiếm

### Cách nghĩ

- **Dùng lại bài cây tổng quát** ([297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297)): ghi phép duyệt kèm ký hiệu `#` cho mọi con rỗng. Đúng, nhưng với `n` nút có tới `n + 1` ký hiệu rỗng, gần gấp đôi chuỗi. Bài này đòi **gọn**, nên phải hỏi: BST cho thêm thông tin gì mà cây thường không có?
- **Quan sát then chốt:** phép duyệt **giữa** (in-order) của BST chính là các khóa **đã sắp xếp**, nên ta "biết sẵn" nó mà không cần ghi. Mà thứ tự giữa + thứ tự trước thì dựng lại được cây ([105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105)). Vậy **chỉ cần ghi thứ tự trước** (preorder), không cần ký hiệu rỗng.
- Cụ thể hơn: phần tử đầu là gốc; các giá trị sau nhỏ hơn gốc thuộc cây con trái, lớn hơn thuộc cây con phải, và quy tắc lặp lại đệ quy. Có thể dựng bằng đệ quy với **khoảng giá trị cho phép** `(lo, hi)`.
- **Tránh đệ quy sâu:** cây dạng chuỗi có thể sâu hàng nghìn tầng. Dùng một **ngăn xếp** chứa các nút "còn có thể nhận con phải", giá trị giảm dần từ đáy lên đỉnh. Với giá trị mới `v`: bật mọi nút trên đỉnh nhỏ hơn `v`; nút bật ra **cuối cùng** là tổ tiên sâu nhất nhỏ hơn `v`, nên `v` là **con phải** của nó. Nếu không bật được nút nào, `v` nhỏ hơn đỉnh và là **con trái** của đỉnh.

### Kiến thức cần có trước

- Tính chất BST và phép duyệt giữa cho dãy tăng ([98. Validate Binary Search Tree](#p0098)).
- Phép duyệt trước bằng ngăn xếp ([144. Binary Tree Preorder Traversal](#p0144)).
- Mã hóa cây tổng quát và vì sao cần ký hiệu rỗng ([297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297)).

### Ý tưởng và sơ đồ

Cây `[5, 3, 8, 1, 4, 7, 9]` mã hóa thành `5,3,1,4,8,7,9`, không có ký hiệu rỗng nào. Giải mã bằng ngăn xếp (viết từ đáy lên đỉnh):

```mermaid
flowchart TD
    S["5: gốc, stack = [5]"] --> A["3 < 5: con trái của 5<br/>stack = [5, 3]"]
    A --> B["1 < 3: con trái của 3<br/>stack = [5, 3, 1]"]
    B --> C["4: bật 1, bật 3 (đều nhỏ hơn 4)<br/>4 là con phải của 3, stack = [5, 4]"]
    C --> D["8: bật 4, bật 5<br/>8 là con phải của 5, stack = [8]"]
    D --> E["7 < 8: con trái của 8, stack = [8, 7]"]
    E --> F(["9: bật 7, bật 8<br/>9 là con phải của 8"])
```

Quy tắc cho mỗi giá trị mới:

```mermaid
flowchart LR
    V["Giá trị mới v"] --> Q{"Đỉnh stack < v?"}
    Q -- "Có" --> P["parent = pop()"] --> Q
    Q -- "Không / stack rỗng" --> R{"Đã bật được nút nào?"}
    R -- "Có" --> RR["parent.right = v"]
    R -- "Không" --> LL["đỉnh.left = v"]
    RR --> PU["push(v)"]
    LL --> PU
```

Bộ kiểm thử là phép **khứ hồi**: một codec mã hóa, một codec **mới** giải mã, và cây nhận được phải bằng cây ban đầu; bản thân chuỗi không bị kiểm tra.

### Các bước giải

1. `serialize`: duyệt trước bằng ngăn xếp (lấy nút, ghi giá trị, đẩy con phải rồi con trái); nối bằng dấu phẩy. Cây rỗng cho chuỗi rỗng.
2. `deserialize`: chuỗi rỗng trả về null. Tách số, tạo gốc, đẩy vào ngăn xếp.
3. Với mỗi giá trị tiếp theo `v`: tạo nút; bật các nút nhỏ hơn `v`, nhớ nút bật cuối; gắn `v` làm con phải của nút đó, hoặc con trái của đỉnh nếu không bật gì; đẩy nút mới.

### Độ phức tạp

- **Thời gian:** O(n) cho mỗi chiều; mỗi nút được đẩy và bật tối đa một lần.
- **Bộ nhớ:** O(n) cho chuỗi và ngăn xếp.

### Sau bài này bạn nên biết

- **Tận dụng cấu trúc đặc biệt** để nén: BST biết sẵn thứ tự giữa, nên chỉ một phép duyệt là đủ.
- Mẫu **ngăn xếp đơn điệu để dựng cây** từ thứ tự trước, chạy O(n) thay vì O(n log n) hay O(n²) của cách chia đoạn ngây thơ.
- Khi giá trị âm hoặc nhiều chữ số, cần dấu phân cách; một chuỗi cực gọn có thể ghi số dưới dạng byte cố định.
- Với cây có thể rất sâu, ưu tiên cài đặt **lặp** để không tràn ngăn xếp gọi hàm.

### Bài nâng cao gợi ý

- [1008. Construct Binary Search Tree from Preorder Traversal](#p1008): chính là nửa giải mã của bài này, luyện cả cách đệ quy với khoảng giá trị lẫn cách ngăn xếp.
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297): cây tổng quát, bắt buộc phải ghi ký hiệu rỗng.
- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105): dựng cây từ hai phép duyệt, nền tảng lý thuyết cho "thứ tự trước + thứ tự giữa đủ để dựng cây".
- [428. Serialize and Deserialize N-ary Tree](https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/): mở rộng sang cây nhiều con, phải ghi thêm số con.

### Bài liên quan (cùng tag)

- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Binary Tree, Breadth-First Search, Depth-First Search, Design, String, Tree)
- [530. Minimum Absolute Difference in BST](#p0530) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [653. Two Sum IV - Input is a BST](#p0653) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [783. Minimum Distance Between BST Nodes](#p0783) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [1261. Find Elements in a Contaminated Binary Tree](#p1261) (Binary Tree, Breadth-First Search, Depth-First Search, Design, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p0450"></a>450. Delete Node in a BST

**Độ khó:** Trung bình · **Tag:** Tree, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-node-in-a-bst/) · [Lời giải 4 ngôn ngữ](../../medium/0450-delete-node-in-a-bst/) · **[▶ Xem hoạt hình](../../medium/0450-delete-node-in-a-bst/animation.html)**

### Bài toán hỏi gì

Xóa nút mang một khóa cho trước khỏi cây nhị phân tìm kiếm (nếu có) và trả về gốc của một cây vẫn còn là BST hợp lệ. Mong muốn: chi phí tỉ lệ với **chiều cao** cây, không phải số nút.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `deleteNode(root: TreeNode, key: int) → TreeNode`

```text
root = [5, 3, 6, 2, 4, null, 7], key = 3
→ [5, 4, 6, 2, null, null, 7]

root = [5, 3, 6, 2, 4, null, 7], key = 0
→ [5, 3, 6, 2, 4, null, 7]

root = [], key = 0
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Nút `3` có hai con là `2` và `4`. Khi xóa `3`, có thể đưa `4` lên thay chỗ và giữ `2` làm con trái của nó, thứ tự BST vẫn đúng vì `2 < 4 < 5`. Đưa `2` lên thay cũng là đáp án hợp lệ. Ở ví dụ thứ hai, cây không có khóa `0` nên giữ nguyên.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `-10⁵ ≤ Node.val ≤ 10⁵`
- Các nút có giá trị đôi một khác nhau
- `root` là một cây nhị phân tìm kiếm hợp lệ
- `-10⁵ ≤ key ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** đọc mọi khóa theo thứ tự giữa, bỏ khóa cần xóa, dựng lại cây. Đúng nhưng O(n) và phá hỏng hình dạng cây.
- Tìm nút thì dễ: đi xuống như tìm kiếm nhị phân. Cái khó là **lấp chỗ trống** sau khi gỡ nút. Hãy chia theo số con của nút cần xóa:
  - **Không có con:** cắt đi là xong.
  - **Một con:** đưa con lên thay. Mọi khóa trong cây con đó vốn đã nằm đúng phía so với nút cha, nên thứ tự vẫn đúng.
  - **Hai con:** không thể chỉ nâng một con lên vì con kia sẽ "mồ côi". Câu hỏi then chốt: *khóa nào có thể ngồi vào chỗ này mà không phá vỡ thứ tự?* Phải là khóa lớn hơn mọi khóa bên trái và nhỏ hơn mọi khóa còn lại bên phải: đó là **phần tử kế tiếp theo thứ tự giữa** (in-order successor), tức nút **trái nhất của cây con phải**.
- Nút kế tiếp **không có con trái** (nếu có thì nó chưa phải trái nhất), nên gỡ nó đi lại rơi về trường hợp "tối đa một con". Bài toán khó được quy về bài toán dễ.
- Dùng phần tử **liền trước** (phải nhất của cây con trái) cũng đúng, nên đáp án **không duy nhất**; bộ kiểm thử chấp nhận cả hai.
- Lời giải giữ con trỏ tới **nút cha** và chạy vòng lặp, nên không tốn ngăn xếp gọi hàm dù cây rất lệch.

### Kiến thức cần có trước

- Tính chất BST và tìm kiếm trên BST ([98. Validate Binary Search Tree](#p0098), [700. Search in a Binary Search Tree](#p0700)).
- Thứ tự giữa và khái niệm phần tử kế tiếp / liền trước.
- Chèn vào BST ([701. Insert into a Binary Search Tree](#p0701)): thao tác ngược, dễ hơn.

### Ý tưởng và sơ đồ

Ba trường hợp sau khi tìm thấy nút:

```mermaid
flowchart TD
    F["Tìm nút có khóa key<br/>(nhớ nút cha)"] --> Q0{"Tìm thấy?"}
    Q0 -- "Không" --> R0(["Trả về gốc như cũ"])
    Q0 -- "Có" --> Q1{"Có đủ hai con?"}
    Q1 -- "Có" --> S["Tìm nút trái nhất của cây con phải (succ)<br/>chép succ.val vào nút<br/>gỡ succ: thay nó bằng succ.right"]
    Q1 -- "Không" --> C["child = con duy nhất hoặc null<br/>gắn child vào chỗ của nút trong cha<br/>(nếu nút là gốc thì child là gốc mới)"]
```

Ví dụ xóa 5 khỏi cây `[5, 3, 10, null, null, 8, 12, 6, 9]`: nút kế tiếp của 5 là 6 (đi phải sang 10, rồi trái mãi: 8, 6).

```mermaid
flowchart LR
    subgraph TRUOC["Trước"]
        A5["5"] --> A3["3"]
        A5 --> A10["10"]
        A10 --> A8["8"]
        A10 --> A12["12"]
        A8 --> A6["6 (succ)"]
        A8 --> A9["9"]
    end
    subgraph SAU["Sau: chép 6 lên gốc, gỡ lá 6"]
        B6["6"] --> B3["3"]
        B6 --> B10["10"]
        B10 --> B8["8"]
        B10 --> B12["12"]
        B8 --> B9["9 (con phải)"]
    end
    TRUOC --> SAU
```

### Các bước giải

1. Đi từ gốc xuống, nhớ `parent`, cho tới nút có khóa `key`; không thấy thì trả về gốc.
2. Nếu nút có hai con: tìm `succ` là nút trái nhất của cây con phải cùng cha của nó; chép `succ.val` vào nút; nối cha của `succ` với `succ.right` (vào nhánh phải nếu cha chính là nút, ngược lại vào nhánh trái).
3. Nếu nút có tối đa một con: `child` là con đó hoặc null; nút là gốc thì trả về `child`, ngược lại thay con trỏ của `parent` (trái hoặc phải) bằng `child`.
4. Trả về gốc.

### Độ phức tạp

- **Thời gian:** O(h), với h là chiều cao cây (tìm nút rồi tìm nút kế tiếp đều đi xuống một đường).
- **Bộ nhớ:** O(1) với cài đặt lặp.

### Sau bài này bạn nên biết

- Kỹ thuật **thay bằng phần tử kế tiếp** là cách chuẩn xóa trong BST, cũng dùng trong cây AVL, đỏ-đen.
- **Quy bài khó về bài dễ:** nút kế tiếp không có con trái nên gỡ nó là trường hợp một con.
- Cẩn thận trường hợp **cha của succ chính là nút cần xóa**: khi đó phải nối vào nhánh phải, không phải nhánh trái.
- Khi đề chấp nhận nhiều đáp án, hiểu rõ **bất biến** cần giữ (ở đây: thứ tự BST) thay vì cố khớp một hình dạng cụ thể.

### Bài nâng cao gợi ý

- [669. Trim a Binary Search Tree](#p0669): xóa cả một dải khóa ngoài đoạn cho trước, dùng cùng lập luận "cây con nào vẫn nằm đúng phía".
- [701. Insert into a Binary Search Tree](#p0701): thao tác ngược, luyện việc đi xuống và gắn nút.
- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173): duyệt theo phần tử kế tiếp bằng ngăn xếp, khái niệm successor xuất hiện lại.
- [285. Inorder Successor in BST](https://leetcode.com/problems/inorder-successor-in-bst/): tìm phần tử kế tiếp của một nút bất kỳ, kể cả khi nó không có cây con phải.

### Bài liên quan (cùng tag)

- [95. Unique Binary Search Trees II](#p0095) (Binary Search Tree, Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Binary Search Tree, Binary Tree, Tree)
- [109. Convert Sorted List to Binary Search Tree](#p0109) (Binary Search Tree, Binary Tree, Tree)

---

## <a id="p0501"></a>501. Find Mode in Binary Search Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/find-mode-in-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0501-find-mode-in-binary-search-tree/) · **[▶ Xem hoạt hình](../../easy/0501-find-mode-in-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân tìm kiếm (BST) **cho phép giá trị trùng** (bên trái nhỏ hơn hoặc bằng, bên phải lớn hơn hoặc bằng). Hãy trả về tất cả các giá trị xuất hiện nhiều lần nhất (các "mode"), thứ tự tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMode(root: TreeNode) → int[]`

```text
root = [1, null, 2, 2]
→ [2]

root = [0]
→ [0]

root = [2, 1, 3]
→ [1, 2, 3]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Cây có gốc `1`, con phải `2`, và nút `2` này lại có con trái cũng là `2`. Giá trị `2` xuất hiện 2 lần, `1` chỉ 1 lần, nên mode là `[2]`. Ở ví dụ thứ ba, cả ba giá trị đều có một lần nên trả về hết.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `-10⁵ ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** duyệt cây bất kỳ thứ tự nào, đếm tần suất bằng bảng băm rồi lấy các giá trị có tần suất lớn nhất. O(n) thời gian nhưng tốn O(n) bộ nhớ, và hoàn toàn **bỏ phí** tính chất BST.
- **Câu hỏi mở khóa:** *tính chất BST cho ta điều gì?* Duyệt **trung thứ tự** (in-order) một BST cho ra dãy giá trị **đã sắp xếp**. Trong dãy đã sắp xếp, các giá trị bằng nhau luôn **đứng liền nhau** thành từng "đoạn".
- Vậy bài toán trở thành: *tìm các đoạn dài nhất trong một dãy đã sắp xếp*, mà dãy đó ta không cần lưu lại, chỉ cần "nghe" từng giá trị đi qua.
- Chỉ cần nhớ ba thứ: giá trị trước `prev`, độ dài đoạn hiện tại `run`, độ dài tốt nhất `best`, cùng danh sách kết quả.

### Kiến thức cần có trước

- Duyệt trung thứ tự cây nhị phân, đặc biệt bản dùng ngăn xếp (xem [94. Binary Tree Inorder Traversal](#p0094)).
- Tính chất "in-order của BST là dãy tăng" (xem [98. Validate Binary Search Tree](#p0098)).

### Ý tưởng và sơ đồ

Cây `[4, 2, 6, 2, 4, 6, 6, 1]` cho dãy in-order `1, 2, 2, 4, 4, 6, 6, 6`. Theo dõi đoạn khi giá trị đi qua:

```mermaid
flowchart LR
    A["1: run=1<br/>best=1, modes=[1]"] --> B["2: run=1<br/>hòa, modes=[1,2]"]
    B --> C["2: run=2<br/>vượt, best=2, modes=[2]"]
    C --> D["4: run=1, 4: run=2<br/>hòa, modes=[2,4]"]
    D --> E["6, 6: run=2<br/>hòa, modes=[2,4,6]"]
    E --> F(["6: run=3<br/>vượt, modes=[6]"])
```

Quy tắc xử lý mỗi giá trị `v`:

```mermaid
flowchart TD
    V["Gặp giá trị v"] --> Q{"v == prev?"}
    Q -- "Có" --> R1["run = run + 1"]
    Q -- "Không" --> R2["run = 1"]
    R1 --> C{"so run với best"}
    R2 --> C
    C -- "run > best" --> N["best = run<br/>modes = [v]"]
    C -- "run == best" --> AP["thêm v vào modes"]
    C -- "run < best" --> SK["bỏ qua"]
```

Điểm tinh tế: một giá trị có thể được **thêm vào** khi đoạn của nó vừa chạm `best`, rồi danh sách bị **xóa làm lại** nếu đoạn còn dài thêm. Cách này luôn đúng vì khi đoạn dài thêm thì nó vượt hẳn mọi giá trị khác.

### Các bước giải

1. Duyệt in-order bằng ngăn xếp: đi hết sang trái, lấy nút ra, rồi chuyển sang con phải.
2. Với mỗi nút: nếu bằng `prev` thì tăng `run`, ngược lại đặt `run = 1`; cập nhật `prev`.
3. Nếu `run > best`: `best = run`, `modes = [val]`. Nếu `run == best`: thêm `val`.
4. Trả về `modes`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm đúng một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp (h là chiều cao cây), không tính kết quả; không cần bảng băm.

### Sau bài này bạn nên biết

- Khi gặp BST, hãy hỏi ngay: *nếu nhìn nó như một dãy đã sắp xếp thì bài toán thành gì?*
- Mẫu **đếm đoạn liên tiếp** trên dãy đã sắp xếp: chỉ cần `prev` và một bộ đếm, không cần bảng băm.
- Duyệt bằng ngăn xếp thay vì đệ quy để tránh tràn ngăn xếp khi cây suy biến thành một chuỗi dài.
- Cẩn thận khởi tạo `prev`: dùng `None`/`null` để giá trị đầu tiên luôn bắt đầu đoạn mới, kể cả khi nó là số âm nhỏ nhất.

### Bài nâng cao gợi ý

- [530. Minimum Absolute Difference in BST](#p0530): cũng chỉ cần so sánh mỗi giá trị in-order với giá trị trước nó.
- [230. Kth Smallest Element in a BST](#p0230): dừng duyệt in-order đúng ở phần tử thứ k.
- [99. Recover Binary Search Tree](#p0099): dùng dãy in-order để phát hiện hai nút bị đổi chỗ.
- [508. Most Frequent Subtree Sum](#p0508): bài "tần suất lớn nhất" trên cây thường, lúc này cần bảng băm.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [230. Kth Smallest Element in a BST](#p0230) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [530. Minimum Absolute Difference in BST](#p0530) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p0508"></a>508. Most Frequent Subtree Sum

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/most-frequent-subtree-sum/) · [Lời giải 4 ngôn ngữ](../../medium/0508-most-frequent-subtree-sum/) · **[▶ Xem hoạt hình](../../medium/0508-most-frequent-subtree-sum/animation.html)**

### Bài toán hỏi gì

"Tổng cây con" của một nút là tổng mọi giá trị trong cây con gốc tại nút đó (tính cả nút). Xét tất cả các nút, hãy trả về giá trị tổng cây con xuất hiện **nhiều lần nhất**; nếu hòa thì trả về tất cả, thứ tự tùy ý.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findFrequentTreeSum(root: TreeNode) → int[]`

```text
root = [5, 2, -3]
→ [2, -3, 4]

root = [5, 2, -5]
→ [2]

root = [7]
→ [7]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Hai lá `2` và `-3` có tổng cây con là chính giá trị của chúng, còn gốc có tổng `5 + 2 + (-3) = 4`. Ba tổng `2`, `-3`, `4` đều xuất hiện đúng một lần nên hòa nhau, vì vậy phải trả về cả ba.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `-10⁵ ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, duyệt lại toàn bộ cây con để tính tổng. Cây suy biến thành chuỗi sẽ tốn O(n²).
- **Câu hỏi mở khóa:** *tổng cây con của một nút có liên hệ gì với tổng cây con của các con?* Rất đơn giản: `sum(nút) = val + sum(trái) + sum(phải)`. Đây là một **DP trên cây**: đáp án của cha được ghép từ đáp án của con.
- Muốn dùng được đáp án của con thì phải tính con **trước** cha, tức là **duyệt hậu thứ tự** (post-order).
- Phần "xuất hiện nhiều nhất" là bài đếm tần suất quen thuộc: bảng băm `tổng → số lần`, kèm biến giữ số lần lớn nhất.
- Để không tràn ngăn xếp với cây sâu 10^4 tầng, dùng mẹo: lấy danh sách **tiền thứ tự** (nút, rồi các con) bằng ngăn xếp, sau đó duyệt **ngược** danh sách. Khi đi ngược, mỗi nút con luôn được gặp trước nút cha của nó.

### Kiến thức cần có trước

- Duyệt cây bằng ngăn xếp (xem [144. Binary Tree Preorder Traversal](#p0144) và [145. Binary Tree Postorder Traversal](#p0145)).
- Bảng băm đếm tần suất (xem [1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Ý tưởng tính giá trị cha từ giá trị con, như tính chiều cao cây (xem [104. Maximum Depth of Binary Tree](#p0104)).

### Ý tưởng và sơ đồ

Cây `[5, 2, -3]`: hai lá cho tổng 2 và -3, gốc cho 5 + 2 + (-3) = 4. Mỗi tổng xuất hiện một lần nên đều là đáp án.

```mermaid
flowchart TD
    R["5<br/>tổng = 5 + 2 + (-3) = 4"] --> L["2<br/>tổng = 2"]
    R --> RR["-3<br/>tổng = -3"]
    L -. "đưa tổng lên" .-> R
    RR -. "đưa tổng lên" .-> R
```

Với `[5, 2, -5]` thì gốc có tổng 5 + 2 - 5 = 2, trùng với lá 2, nên tổng 2 xuất hiện hai lần và là đáp án duy nhất.

Thứ tự xử lý khi duyệt ngược danh sách tiền thứ tự của cây `[1, 2, 3, 4, 5, 6, 7]`:

```mermaid
flowchart LR
    P["tiền thứ tự (ngăn xếp)<br/>1, 3, 7, 6, 2, 5, 4"] --> Q["đi ngược<br/>4, 5, 2, 6, 7, 3, 1"]
    Q --> S["tổng: 4, 5, 11, 6, 7, 16, 28<br/>con luôn tính trước cha"]
    S --> C(["mỗi tổng 1 lần<br/>trả về cả bảy"])
```

### Các bước giải

1. Nếu cây rỗng, trả về danh sách rỗng.
2. Dùng ngăn xếp thu danh sách nút theo tiền thứ tự.
3. Duyệt danh sách từ cuối lên: tính `s = val + tổng(trái) + tổng(phải)`, lưu `s` cho nút, tăng `count[s]`, cập nhật `best`.
4. Trả về mọi `s` có `count[s] == best`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi nút được tính một lần trong O(1).
- **Bộ nhớ:** O(n) cho danh sách nút, bảng tổng của nút và bảng đếm.

### Sau bài này bạn nên biết

- **DP trên cây = hậu thứ tự**: khi giá trị của nút phụ thuộc vào các con, hãy tính con trước. Đây là khuôn chung cho chiều cao, đường kính, tổng đường đi lớn nhất...
- Mẹo "đảo ngược tiền thứ tự (nút, phải, trái)" để có hậu thứ tự mà không cần đệ quy.
- Lưu giá trị theo **nút** cần khóa theo định danh: `Map` trong JS dùng tham chiếu đối tượng; trong C# dùng `ReferenceEqualityComparer` cho rõ ràng.
- Đếm tần suất và lấy tất cả giá trị có tần suất lớn nhất: giữ `best` trong lúc đếm, lọc ở cuối.

### Bài nâng cao gợi ý

- [124. Binary Tree Maximum Path Sum](#p0124): DP trên cây, mỗi nút trả lên một giá trị "nhánh tốt nhất" và cập nhật đáp án toàn cục.
- [543. Diameter of Binary Tree](#p0543): cùng khuôn hậu thứ tự, ghép kết quả hai con tại mỗi nút.
- [652. Find Duplicate Subtrees](#p0652): thay "tổng" bằng "chữ ký" của cây con, đếm bằng bảng băm.
- [501. Find Mode in Binary Search Tree](#p0501): đếm tần suất giá trị nút, tận dụng thứ tự của BST.

### Bài liên quan (cùng tag)

- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, DP on Trees, Depth-First Search, Hash Table, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123) (Binary Tree, DP on Trees, Depth-First Search, Hash Table, Tree)
- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [337. House Robber III](#p0337) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](#p0543) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [563. Binary Tree Tilt](#p0563) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p0513"></a>513. Find Bottom Left Tree Value

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/find-bottom-left-tree-value/) · [Lời giải 4 ngôn ngữ](../../medium/0513-find-bottom-left-tree-value/) · **[▶ Xem hoạt hình](../../medium/0513-find-bottom-left-tree-value/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân khác rỗng, trả về giá trị của nút **ngoài cùng bên trái ở tầng sâu nhất**. Lưu ý nút đó không nhất thiết là con trái của ai; nó chỉ là nút đầu tiên tính từ trái sang ở tầng cuối.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findBottomLeftValue(root: TreeNode) → int`

```text
root = [2, 1, 3]
→ 1

root = [1, 2, 3, 4, null, 5, 6, null, null, 7]
→ 7

root = [9]
→ 9
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, cây có bốn tầng: `1`, rồi `2, 3`, rồi `4, 5, 6`, và tầng cuối chỉ có nút `7` (con trái của `5`). Nút `4` nằm lệch trái hơn nhưng ở tầng trên, nên đáp án là `7`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `-2³¹ ≤ Node.val ≤ 2³¹ - 1`

### Cách nghĩ

- **Hiểu sai dễ gặp:** "cứ đi theo con trái mãi". Sai, vì tầng sâu nhất có thể chỉ nằm ở nhánh phải (ví dụ cây `[1, 2, 3, null, null, null, 4]` có đáp án là 4, một con phải).
- **Hai yêu cầu:** *sâu nhất* và *trái nhất*. Duyệt theo tầng (BFS) tự nhiên đáp ứng yêu cầu thứ nhất: tầng sâu nhất được thăm **sau cùng**.
- Cách thông thường: BFS theo từng tầng, nhớ nút **đầu tiên** của mỗi tầng; nút đầu của tầng cuối là đáp án.
- **Mẹo gọn hơn:** đổi thứ tự đưa con vào hàng đợi: **phải trước, trái sau**. Khi đó mỗi tầng được thăm từ phải sang trái, và nút **cuối cùng** lấy ra khỏi hàng đợi chính là nút trái nhất của tầng sâu nhất. Không cần đếm tầng, không cần biến phụ.
- DFS cũng làm được: đi trái trước, ghi nhận nút đầu tiên chạm tới mỗi độ sâu mới.

### Kiến thức cần có trước

- Duyệt theo tầng bằng hàng đợi (xem [102. Binary Tree Level Order Traversal](#p0102)).
- Hiểu thứ tự vào ra của hàng đợi (FIFO).

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, 4, null, 5, 6, null, null, 7]`:

```mermaid
flowchart TD
    N1["1"] --> N2["2"]
    N1 --> N3["3"]
    N2 --> N4["4"]
    N3 --> N5["5"]
    N3 --> N6["6"]
    N5 --> N7["7<br/>tầng sâu nhất"]
```

Hàng đợi khi đưa con phải trước con trái:

```mermaid
flowchart LR
    Q1["lấy 1<br/>đưa vào 3, 2"] --> Q2["lấy 3<br/>đưa vào 6, 5"]
    Q2 --> Q3["lấy 2<br/>đưa vào 4"]
    Q3 --> Q4["lấy 6, lấy 5<br/>đưa vào 7"]
    Q4 --> Q5["lấy 4"]
    Q5 --> Q6(["lấy 7: nút cuối cùng<br/>đáp án 7"])
```

Thứ tự lấy ra: 1 | 3, 2 | 6, 5, 4 | 7. Mỗi tầng đi từ phải sang trái, nên phần tử cuối của toàn bộ dãy là phần tử trái nhất của tầng cuối.

### Các bước giải

1. Đưa gốc vào hàng đợi.
2. Trong khi hàng đợi chưa rỗng: lấy một nút ra, đưa con phải (nếu có) rồi con trái (nếu có) vào.
3. Trả về giá trị của nút lấy ra sau cùng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút vào và ra hàng đợi một lần.
- **Bộ nhớ:** O(w), với w là độ rộng lớn nhất của một tầng (tối đa khoảng n/2).

### Sau bài này bạn nên biết

- BFS đem lại thứ tự "theo tầng"; **thứ tự đưa con vào** quyết định thứ tự trong mỗi tầng, có thể điều chỉnh để câu trả lời rơi vào đúng vị trí dễ lấy.
- Câu hỏi về "tầng sâu nhất" hay "mỗi tầng" thường hợp với BFS; câu hỏi về "đường đi" thường hợp với DFS.
- Trong JS, `shift()` trên mảng tốn O(n); dùng một chỉ số `head` chạy trên mảng để hàng đợi đạt O(1) mỗi thao tác.
- Đọc kỹ đề: "trái nhất" là theo vị trí trong tầng, không phải "là con trái".

### Bài nâng cao gợi ý

- [199. Binary Tree Right Side View](#p0199): lấy nút cuối của mỗi tầng, cùng kỹ thuật BFS.
- [515. Find Largest Value in Each Tree Row](#p0515): thay vì vị trí, lấy giá trị lớn nhất của mỗi tầng.
- [103. Binary Tree Zigzag Level Order Traversal](#p0103): đổi chiều duyệt xen kẽ giữa các tầng.
- [662. Maximum Width of Binary Tree](#p0662): BFS kèm chỉ số vị trí của từng nút trong tầng.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0515"></a>515. Find Largest Value in Each Tree Row

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/find-largest-value-in-each-tree-row/) · [Lời giải 4 ngôn ngữ](../../medium/0515-find-largest-value-in-each-tree-row/) · **[▶ Xem hoạt hình](../../medium/0515-find-largest-value-in-each-tree-row/animation.html)**

### Bài toán hỏi gì

Với mỗi tầng của cây nhị phân, từ gốc trở xuống, hãy cho biết giá trị **lớn nhất** trên tầng đó. Cây rỗng cho danh sách rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `largestValues(root: TreeNode) → int[]`

```text
root = [1, 3, 2, 5, 3, null, 9]
→ [1, 3, 9]

root = [1, 2, 3]
→ [1, 3]

root = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng đầu chỉ có gốc `1`. Tầng hai gồm `3` và `2`, lớn nhất là `3`. Tầng ba gồm `5`, `3` và `9`, lớn nhất là `9`. Ghép lại được `[1, 3, 9]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `-2³¹ ≤ Node.val ≤ 2³¹ - 1`

### Cách nghĩ

- Từ khóa "**mỗi tầng**" gần như chỉ thẳng tới **duyệt theo tầng** (BFS).
- Cách tổ chức gọn nhất: giữ **cả một tầng** trong một danh sách. Quét danh sách đó để lấy giá trị lớn nhất, đồng thời gom các con thành danh sách của tầng kế tiếp. Lặp đến khi tầng rỗng.
- Cách khác là DFS mang theo độ sâu: lần đầu chạm tới độ sâu `d` thì thêm phần tử mới vào `result`, những lần sau thì cập nhật `result[d] = max(...)`. Cả hai đều O(n); BFS sát với đề hơn.
- **Bẫy:** giá trị nút có thể là số nguyên 32-bit nhỏ nhất, nên giá trị lớn nhất phải khởi tạo bằng âm vô cùng (hoặc `int.MinValue`), **không** phải 0.

### Kiến thức cần có trước

- Duyệt theo tầng (xem [102. Binary Tree Level Order Traversal](#p0102)).
- Tìm giá trị lớn nhất trong một dãy.

### Ý tưởng và sơ đồ

Cây `[1, 3, 2, 5, 3, null, 9]`:

```mermaid
flowchart TD
    A["1"] --> B["3"]
    A --> C["2"]
    B --> D["5"]
    B --> E["3"]
    C --> F["9"]
```

Xử lý từng tầng:

```mermaid
flowchart LR
    T0["tầng 0: [1]<br/>max = 1"] --> T1["tầng 1: [3, 2]<br/>max = 3"]
    T1 --> T2["tầng 2: [5, 3, 9]<br/>max = 9"]
    T2 --> T3["tầng 3: rỗng<br/>dừng"]
    T3 --> R(["[1, 3, 9]"])
```

### Các bước giải

1. Đặt `level = [root]` (hoặc rỗng nếu cây rỗng).
2. Trong khi `level` không rỗng: lấy giá trị lớn nhất của `level`, thêm vào kết quả; tạo `level` mới gồm các con khác rỗng.
3. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được xét một lần.
- **Bộ nhớ:** O(w) cho tầng rộng nhất, không tính kết quả.

### Sau bài này bạn nên biết

- Khuôn **BFS theo từng tầng**: "xử lý cả tầng, rồi dựng tầng tiếp theo". Với khuôn này, mọi câu hỏi kiểu "mỗi tầng: tổng / trung bình / lớn nhất / phần tử cuối" chỉ khác nhau ở phép gộp.
- Khởi tạo giá trị lớn nhất bằng âm vô cùng, không bằng 0, khi dữ liệu có số âm.
- Luôn xử lý cây rỗng ngay từ đầu.

### Bài nâng cao gợi ý

- [637. Average of Levels in Binary Tree](#p0637): cùng khuôn, phép gộp là trung bình (chú ý tràn số khi cộng).
- [199. Binary Tree Right Side View](#p0199): lấy phần tử cuối của mỗi tầng.
- [513. Find Bottom Left Tree Value](#p0513): chỉ quan tâm tầng sâu nhất.
- [1161. Maximum Level Sum of a Binary Tree](#p1161): tìm tầng có tổng lớn nhất.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0530"></a>530. Minimum Absolute Difference in BST

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-absolute-difference-in-bst/) · [Lời giải 4 ngôn ngữ](../../easy/0530-minimum-absolute-difference-in-bst/) · **[▶ Xem hoạt hình](../../easy/0530-minimum-absolute-difference-in-bst/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân tìm kiếm (BST) có ít nhất hai nút. Tìm hiệu nhỏ nhất giữa giá trị của hai nút khác nhau bất kỳ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getMinimumDifference(root: TreeNode) → int`

```text
root = [4, 2, 6, 1, 3]
→ 1

root = [1, 0, 48, null, null, 12, 49]
→ 1

root = [1, null, 5]
→ 4
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây chứa các giá trị 1, 2, 3, 4, 6. Hai nút `1` và `2` chỉ chênh nhau 1, và vì các giá trị đều là số nguyên khác nhau nên không cặp nào có hiệu nhỏ hơn.

### Giới hạn

- Số nút của cây nằm trong khoảng `[2, 10⁴]`
- `0 ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Vét cạn:** thu mọi giá trị rồi so từng cặp: O(n²). Hoặc thu vào mảng, sắp xếp, rồi so các cặp kề nhau: O(n log n).
- Câu hỏi mở khóa: *"Cây đã là BST, vậy có cách nào lấy giá trị ra theo thứ tự tăng dần mà không cần sắp xếp?"* Có: **duyệt trung thứ tự** (in-order: trái, gốc, phải) của BST cho ra dãy giá trị **đã sắp xếp**.
- Trong một dãy đã sắp xếp, cặp gần nhau nhất **luôn là hai phần tử kề nhau**: nếu `a < b < c` thì `c - a` lớn hơn cả `b - a` lẫn `c - b`.
- Vậy chỉ cần so mỗi giá trị với giá trị được thăm **ngay trước nó**. Không cần lưu cả mảng, chỉ cần một biến `prev`.
- Dùng duyệt lặp bằng ngăn xếp để tránh đệ quy sâu khi cây bị lệch thành một đường thẳng.

### Kiến thức cần có trước

- Duyệt trung thứ tự cây nhị phân, bản lặp dùng ngăn xếp: [94. Binary Tree Inorder Traversal](#p0094).
- Tính chất BST và vì sao in-order cho dãy tăng: [98. Validate Binary Search Tree](#p0098).

### Ý tưởng và sơ đồ

Với cây `[4, 2, 6, 1, 3]`, thứ tự in-order và hiệu kề nhau:

```mermaid
flowchart LR
    A["1"] -- "hiệu 1" --> B["2"]
    B -- "hiệu 1" --> C["3"]
    C -- "hiệu 1" --> D["4"]
    D -- "hiệu 2" --> E["6"]
    E --> R(["Nhỏ nhất: 1"])
```

Vòng lặp in-order bằng ngăn xếp:

```mermaid
flowchart TD
    S["node = root"] --> L["Đi trái hết mức,<br/>đẩy từng nút vào ngăn xếp"]
    L --> P["Lấy nút ra khỏi ngăn xếp"]
    P --> U["Có prev: best = min(best, val - prev)<br/>prev = val"]
    U --> RT["node = nút con phải"]
    RT --> Q{"Ngăn xếp rỗng và node rỗng?"}
    Q -- "Chưa" --> L
    Q -- "Rồi" --> R(["Trả về best"])
```

### Các bước giải

1. `best = vô cùng`, `prev = rỗng`, ngăn xếp rỗng, `node = root`.
2. Khi còn nút: đi trái hết mức và đẩy vào ngăn xếp; lấy một nút ra.
3. Nếu đã có `prev`, cập nhật `best = min(best, node.val - prev)`; gán `prev = node.val`.
4. Chuyển sang `node.right` và lặp lại.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, với h là chiều cao cây.

### Sau bài này bạn nên biết

- **BST + in-order = dãy đã sắp xếp**: rất nhiều bài BST trở nên dễ khi nhìn theo cách này.
- Trong dãy đã sắp xếp, mọi câu hỏi "gần nhau nhất" chỉ cần xét **cặp kề nhau**.
- Mẫu "**nhớ phần tử trước**" khi duyệt in-order cũng dùng để kiểm tra BST hợp lệ hay tìm hai nút bị đổi chỗ.
- Đừng khởi tạo `prev` bằng một giá trị cụ thể như 0 hay -1: dùng "rỗng" để không tạo hiệu giả.

### Bài nâng cao gợi ý

- [783. Minimum Distance Between BST Nodes](#p0783): cùng bài, lời giải y hệt.
- [501. Find Mode in Binary Search Tree](#p0501): in-order và đếm các giá trị bằng nhau liên tiếp.
- [230. Kth Smallest Element in a BST](#p0230): in-order và dừng ở phần tử thứ k.
- [99. Recover Binary Search Tree](#p0099): dùng "phần tử trước" trong in-order để tìm hai nút bị đổi chỗ.

### Bài liên quan (cùng tag)

- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [653. Two Sum IV - Input is a BST](#p0653) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [783. Minimum Distance Between BST Nodes](#p0783) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0538"></a>538. Convert BST to Greater Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/convert-bst-to-greater-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0538-convert-bst-to-greater-tree/) · **[▶ Xem hoạt hình](../../medium/0538-convert-bst-to-greater-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân tìm kiếm (BST) với các giá trị đôi một khác nhau. Sửa cây tại chỗ để mỗi nút mang giá trị bằng chính nó cộng tổng mọi giá trị lớn hơn nó trong cây, rồi trả về gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `convertBST(root: TreeNode) → TreeNode`

```text
root = [4, 1, 6, 0, 2, 5, 7, null, null, null, 3, null, null, null, 8]
→ [30, 36, 21, 36, 35, 26, 15, null, null, null, 33, null, null, null, 8]

root = [0, null, 1]
→ [1, null, 1]

root = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Gốc `4` cộng thêm các giá trị lớn hơn nó: `4 + 5 + 6 + 7 + 8 = 30`. Tương tự `6` thành `6 + 7 + 8 = 21`, còn `8` lớn nhất nên giữ nguyên. Nút `0` cộng tất cả các giá trị khác thành `36`, và nút `1` cũng thành `36` vì chỉ thiếu số 0.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `-10⁴ ≤ Node.val ≤ 10⁴`
- Các giá trị trong cây đôi một khác nhau
- `root` được bảo đảm là một cây nhị phân tìm kiếm hợp lệ

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, duyệt cả cây để cộng các giá trị lớn hơn: O(n²). Hoặc gom mọi giá trị ra mảng, sắp xếp, tính tổng hậu tố rồi gán lại: O(n log n) và phải ghép giá trị với nút.
- **Câu hỏi then chốt:** giá trị mới của nút là "tổng mọi giá trị **≥ nó**". Nếu ta thăm các giá trị theo thứ tự **giảm dần**, thì tại mỗi nút, tổng cộng dồn đến lúc đó chính là đáp án. Không cần biết gì thêm.
- BST có sẵn một cách duyệt theo thứ tự tăng dần: **trung tự (in-order)** trái → nút → phải. Đảo lại thành **phải → nút → trái** là có thứ tự giảm dần, miễn phí, không cần sắp xếp.
- Vậy chỉ cần một biến `running`: đến mỗi nút, cộng giá trị gốc của nó vào `running`, rồi ghi đè nút bằng `running`.
- Dùng ngăn xếp tường minh thay cho đệ quy để cây dạng chuỗi dài không làm tràn ngăn xếp gọi hàm.

### Kiến thức cần có trước

- Tính chất BST: duyệt trung tự cho dãy tăng dần ([94. Binary Tree Inorder Traversal](#p0094), [98. Validate Binary Search Tree](#p0098)).
- Duyệt trung tự bằng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094)).
- Ý tưởng tổng tiền tố / hậu tố.

### Ý tưởng và sơ đồ

Cây `[4, 1, 6, 0, 2, 5, 7]` (bỏ bớt nút để gọn). Thứ tự thăm phải → nút → trái là 7, 6, 5, 4, 2, 1, 0:

```mermaid
flowchart LR
    A["7<br/>running = 7"] --> B["6<br/>running = 13"]
    B --> C["5<br/>running = 18"]
    C --> D["4<br/>running = 22"]
    D --> E["2<br/>running = 24"]
    E --> F["1<br/>running = 25"]
    F --> G["0<br/>running = 25"]
```

Mỗi nút nhận đúng giá trị `running` tại thời điểm được thăm. Cây sau khi đổi:

```mermaid
flowchart TD
    R["4 → 22"] --> L["1 → 25"]
    R --> RR["6 → 13"]
    L --> LL["0 → 25"]
    L --> LR["2 → 24"]
    RR --> RL["5 → 18"]
    RR --> RRR["7 → 7"]
```

Vòng lặp với ngăn xếp: đi sang phải hết mức (đẩy các nút vào ngăn xếp), lấy nút trên đỉnh ra xử lý, rồi chuyển sang con trái của nó và lặp lại.

### Các bước giải

1. `running = 0`, ngăn xếp rỗng, `node = root`.
2. Trong khi ngăn xếp còn phần tử hoặc `node` khác rỗng:
   1. Đẩy `node` vào ngăn xếp và đi sang phải cho đến khi hết con phải.
   2. Lấy một nút ra; `running += node.val`; `node.val = running`.
   3. Chuyển sang `node.left`.
3. Trả về `root`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy vào và lấy ra một lần.
- **Bộ nhớ:** O(h), với h là chiều cao cây (O(n) nếu cây suy biến thành chuỗi).

### Sau bài này bạn nên biết

- Trung tự **ngược** (phải → nút → trái) cho thứ tự giảm dần của BST, dùng mỗi khi cần "mọi phần tử lớn hơn".
- Biến cộng dồn đi theo thứ tự duyệt là một dạng **tổng hậu tố** trên cây.
- Cộng giá trị **gốc** của nút vào `running` trước khi ghi đè; làm ngược lại sẽ sai.
- Bài này giống hệt LeetCode 1038.

### Bài nâng cao gợi ý

- [1038. Binary Search Tree to Greater Sum Tree](#p1038): cùng bài, khác tên.
- [230. Kth Smallest Element in a BST](#p0230): duyệt trung tự và dừng sớm ở phần tử thứ k.
- [99. Recover Binary Search Tree](#p0099): dùng thứ tự trung tự để phát hiện hai nút bị đổi chỗ.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [230. Kth Smallest Element in a BST](#p0230) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [501. Find Mode in Binary Search Tree](#p0501) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p0543"></a>543. Diameter of Binary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/diameter-of-binary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0543-diameter-of-binary-tree/) · **[▶ Xem hoạt hình](../../easy/0543-diameter-of-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân, tìm số cạnh trên đường đi dài nhất giữa hai nút bất kỳ (đường kính của cây). Đường đi không bắt buộc qua gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `diameterOfBinaryTree(root: TreeNode) → int`

```text
root = [1, 2, 3, 4, 5]
→ 3

root = [1, 2]
→ 1

root = [1]
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Đường dài nhất nối một lá ở tầng cuối với nút `3`, chẳng hạn `4 → 2 → 1 → 3`, gồm 3 cạnh. Đường giữa hai lá `4` và `5` qua nút `2` chỉ có 2 cạnh.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, tính chiều sâu cây con trái và phải bằng một lần duyệt riêng, rồi lấy tổng. Mỗi lần tính chiều sâu tốn O(n), tổng cộng O(n²) với cây lệch.
- **Câu hỏi then chốt:** một đường đi trong cây trông như thế nào? Nó luôn có **đúng một nút cao nhất**, nơi đường đi "gập lại": từ đó đi xuống nhánh trái một đoạn và xuống nhánh phải một đoạn (mỗi đoạn có thể rỗng).
- Vậy đường dài nhất gập tại nút `v` có độ dài `depth(trái) + depth(phải)`, với `depth` là số nút trên đường đi xuống dài nhất (cây con rỗng tính 0). Đường kính là giá trị lớn nhất của tổng đó trên mọi nút.
- Cả hai đại lượng đều tính từ các con, nên một lần duyệt **hậu tự** là đủ: đến mỗi nút, đọc chiều sâu hai con, cập nhật đáp án, rồi báo lên cha `1 + max(trái, phải)`.
- Mẫu "**giá trị trả về khác đáp án**": nút báo lên cha chỉ một nhánh (chiều sâu), nhưng đáp án dùng cả hai nhánh. Đây cũng là khung của [124. Binary Tree Maximum Path Sum](#p0124).

### Kiến thức cần có trước

- Chiều sâu tối đa của cây ([104. Maximum Depth of Binary Tree](#p0104)).
- Duyệt hậu tự, kể cả bằng ngăn xếp ([145. Binary Tree Postorder Traversal](#p0145)).
- Tư duy "mỗi nút trả về một giá trị cho cha" ([110. Balanced Binary Tree](#p0110)).

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, 4, 5]`. Mỗi nút ghi `depth` báo lên cha và độ dài đường gập tại nút:

```mermaid
flowchart TD
    A["1<br/>depth = 3<br/>gập: 2 + 1 = 3 ★"] --> B["2<br/>depth = 2<br/>gập: 1 + 1 = 2"]
    A --> C["3<br/>depth = 1<br/>gập: 0"]
    B --> D["4<br/>depth = 1<br/>gập: 0"]
    B --> E["5<br/>depth = 1<br/>gập: 0"]
```

Đáp án là 3, ứng với đường `4 → 2 → 1 → 3` (hoặc `5 → 2 → 1 → 3`). Xử lý tại một nút:

```mermaid
flowchart TD
    N["Nút v, hai con đã xử lý"] --> G["left = depth(con trái)<br/>right = depth(con phải)<br/>con rỗng = 0"]
    G --> U["best = max(best, left + right)"]
    U --> R["depth(v) = 1 + max(left, right)<br/>báo lên cha"]
```

Để tránh tràn ngăn xếp gọi hàm với cây dạng chuỗi 10^4 nút, lời giải duyệt hậu tự bằng ngăn xếp tường minh: mỗi nút được đẩy một lần để mở các con và một lần nữa để "hoàn tất".

### Các bước giải

1. Bảng `depth` (con rỗng = 0), `best = 0`.
2. Duyệt hậu tự. Khi hoàn tất một nút:
   - `left = depth[trái]`, `right = depth[phải]`;
   - `best = max(best, left + right)`;
   - `depth[nút] = 1 + max(left, right)`.
3. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được xử lý hai lần.
- **Bộ nhớ:** O(n) cho ngăn xếp và bảng chiều sâu.

### Sau bài này bạn nên biết

- Mọi đường đi trong cây có một đỉnh cao nhất; liệt kê theo đỉnh đó giúp đếm không sót.
- Phân biệt **số cạnh** và **số nút**: `depth` đếm nút, nhưng `left + right` lại đúng bằng số cạnh của đường gập.
- Đây là ví dụ nhập môn của **DP trên cây**: mỗi nút tổng hợp kết quả từ các con.

### Bài nâng cao gợi ý

- [124. Binary Tree Maximum Path Sum](#p0124): cùng khung gập tại một nút, nhưng cộng giá trị và phải bỏ nhánh âm.
- [687. Longest Univalue Path](#p0687): đường gập chỉ được nối các nút cùng giá trị.
- [2246. Longest Path With Different Adjacent Characters](#p2246): đường kính trên cây tổng quát (nhiều con), chọn hai nhánh sâu nhất.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [337. House Robber III](#p0337) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [563. Binary Tree Tilt](#p0563) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [687. Longest Univalue Path](#p0687) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p0558"></a>558. Logical OR of Two Binary Grids Represented as Quad-Trees

**Độ khó:** Trung bình · **Tag:** Divide and Conquer, Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/) · [Lời giải 4 ngôn ngữ](../../medium/0558-logical-or-of-two-binary-grids-represented-as-quad-trees/) · **[▶ Xem hoạt hình](../../medium/0558-logical-or-of-two-binary-grids-represented-as-quad-trees/animation.html)**

### Bài toán hỏi gì

Hai lưới vuông 0/1 cùng kích thước được cho dưới dạng **cây tứ phân** (quad tree). Trả về cây tứ phân của phép **OR** từng ô của hai lưới, ở dạng gọn: không nút trong nào có bốn con là bốn lá cùng giá trị.

LeetCode gọi lớp nút là `Node`; trong repo này nó tên là `QuadNode` (`val`, `isLeaf`, `topLeft`, `topRight`, `bottomLeft`, `bottomRight`).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `intersect(quadTree1: QuadNode, quadTree2: QuadNode) → QuadNode`

```text
quadTree1 = [[0, 1], [1, 1], [1, 1], [1, 0], [1, 0]]
quadTree2 = [[0, 1], [1, 1], [0, 1], [1, 1], [1, 0], null, null, null, null, [1, 0], [1, 0], [1, 1], [1, 1]]
→ [[0, 1], [1, 1], [1, 1], [1, 1], [1, 0]]

quadTree1 = [[1, 0]], quadTree2 = [[1, 0]]
→ [[1, 0]]

quadTree1 = [[1, 0]], quadTree2 = [[1, 1]]
→ [[1, 1]]
```

- Cây được viết theo từng tầng, mỗi nút là `[isLeaf, val]`; `null` là chỗ không có nút.

### Giải thích ví dụ

Lưới thứ nhất có hai phần tư trên toàn 1, hai phần tư dưới toàn 0. Ở lưới thứ hai, phần tư trên trái toàn 1, trên phải lẫn lộn 0 và 1, dưới trái toàn 1, dưới phải toàn 0. Lấy OR: phần trên phải thành toàn 1 nhờ lưới thứ nhất nên gọn lại thành một lá, phần dưới trái thành 1 nhờ lưới thứ hai, chỉ phần dưới phải vẫn là 0.

### Giới hạn

- `quadTree1` và `quadTree2` đều là cây tứ phân hợp lệ, mỗi cây biểu diễn một lưới `n * n`
- `n = 2^x` với `0 ≤ x ≤ 9`

### Cách nghĩ

- **Cách ngây thơ:** bung hai cây ra thành hai lưới, OR từng ô, rồi dựng lại cây như ở [427. Construct Quad Tree](#p0427). Đúng, nhưng tốn O(N²) cho lưới cạnh N, dù hai cây có thể chỉ vài nút. Cây tứ phân sinh ra chính là để **không phải** chạm vào từng ô.
- **Câu hỏi then chốt:** khi một trong hai nút là **lá**, ta đã biết gì về cả ô vuông nó phủ? Một lá mang một hằng số cho cả ô vuông, và OR với hằng số thì rất đơn giản:
  - lá **1**: `1 OR x = 1`, cả ô vuông là 1, không cần nhìn cây kia;
  - lá **0**: `0 OR x = x`, kết quả chính là cây con bên kia, trả nguyên nó.
- Chỉ khi **cả hai** đều là nút trong ta mới phải đi xuống: ghép đệ quy bốn cặp phần tư (trên trái với trên trái, …).
- **Bẫy của bài:** OR có thể làm một ô vuông đang "lẫn lộn" trở nên **đồng nhất**, ví dụ các số 0 của cây này bị các số 1 của cây kia lấp kín. Nếu chỉ ghép bốn kết quả thành nút trong, cây trả về không còn gọn, và LeetCode coi là sai. Vì vậy sau bốn lời gọi đệ quy phải kiểm tra: bốn con là bốn lá cùng giá trị thì gộp thành một lá.
- **Vì sao kiểm tra một tầng là đủ:** mỗi cây con trả về đã gọn (lá 1 mới tạo, cây con của đầu vào vốn gọn, hoặc kết quả đệ quy đã được gộp). Nên một nút chỉ có thể "sụp" nếu bốn con của nó đều đã là lá; không cần nhìn sâu hơn. Đây là cùng thói quen "quyết định trên đường quay về" của [427. Construct Quad Tree](#p0427).

### Kiến thức cần có trước

- Cây tứ phân và cách gộp bốn lá bằng nhau ([427. Construct Quad Tree](#p0427)).
- Đệ quy song song trên hai cây ([100. Same Tree](#p0100), [617. Merge Two Binary Trees](#p0617)).
- Phép OR với hằng số: `1 OR x = 1`, `0 OR x = x`.

### Ý tưởng và sơ đồ

Quyết định tại mỗi cặp nút `(a, b)`:

```mermaid
flowchart TD
    S["intersect(a, b)"] --> L1{"a là lá?"}
    L1 -- "có, a = 1" --> O1(["lá 1"])
    L1 -- "có, a = 0" --> OB(["trả b"])
    L1 -- "không" --> L2{"b là lá?"}
    L2 -- "có, b = 1" --> O2(["lá 1"])
    L2 -- "có, b = 0" --> OA(["trả a"])
    L2 -- "không" --> R["đệ quy 4 cặp phần tư"]
    R --> M{"4 kết quả là lá<br/>cùng giá trị?"}
    M -- "có" --> G(["gộp thành 1 lá"])
    M -- "không" --> I(["nút trong với 4 con"])
```

Ví dụ lưới 2 x 2 hai cây bù nhau: cây A có các ô `1 0 / 0 1`, cây B có `0 1 / 1 0`. Cả hai là nút trong nên phải đi xuống; bốn cặp lá đều cho 1, và bước gộp biến kết quả thành **một lá 1**:

```mermaid
flowchart LR
    A["A: lá 1, lá 0, lá 0, lá 1"] --> P["ghép từng cặp:<br/>1|0, 0|1, 0|1, 1|0"]
    B["B: lá 0, lá 1, lá 1, lá 0"] --> P
    P --> Q["bốn lá 1"]
    Q -- "gộp" --> R(["lá 1"])
```

Bộ kiểm thử của repo so cây trả về với cây **đã gộp** mong đợi, nên lời giải quên bước gộp (trả về một nút trong có bốn lá 1) sẽ trượt, kể cả ở ca gộp liên tiếp hai tầng trên lưới 8 x 8.

### Các bước giải

1. Nếu `a` là lá: trả lá 1 nếu `a.val` là 1, ngược lại trả `b`.
2. Nếu `b` là lá: tương tự, trả lá 1 hoặc `a`.
3. Ngược lại, gọi đệ quy cho bốn cặp phần tư.
4. Nếu bốn kết quả đều là lá và cùng giá trị, trả một lá mang giá trị đó; nếu không, trả nút trong có bốn con.

### Độ phức tạp

- **Thời gian:** O(n1 + n2), với `n1`, `n2` là số nút hai cây: mỗi cặp nút được xét nhiều nhất một lần, và gặp lá thì dừng.
- **Bộ nhớ:** O(chiều cao) cho đệ quy, cộng các nút mới tạo.

### Sau bài này bạn nên biết

- Làm việc **trực tiếp trên cấu trúc nén** (cây tứ phân, mã hóa độ dài chạy, …) thay vì bung ra dữ liệu thô.
- Phần tử trung hòa và phần tử hấp thụ (`0` và `1` với OR) cho phép cắt cả nhánh đệ quy.
- Một phép toán trên dạng "chuẩn" phải trả về dạng chuẩn: luôn chuẩn hóa lại (ở đây là gộp lá) trên đường quay về.
- Trả lại nguyên cây con của đầu vào là hợp lệ ở đây, nhưng kết quả khi đó dùng chung nút với đầu vào; nếu cần sửa sau này thì phải sao chép.

### Bài nâng cao gợi ý

- [427. Construct Quad Tree](#p0427): dựng cây tứ phân từ lưới, nơi bước gộp bốn lá xuất hiện lần đầu.
- [617. Merge Two Binary Trees](#p0617): cùng kiểu đệ quy song song trên hai cây, trả cây con còn lại khi một bên rỗng.
- [100. Same Tree](#p0100): so sánh hai cây bằng đệ quy song song, nền tảng của mẫu này.

### Bài liên quan (cùng tag)

- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (Divide and Conquer, Tree)
- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106) (Divide and Conquer, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Divide and Conquer, Tree)
- [109. Convert Sorted List to Binary Search Tree](#p0109) (Divide and Conquer, Tree)
- [427. Construct Quad Tree](#p0427) (Divide and Conquer, Tree)
- [654. Maximum Binary Tree](#p0654) (Divide and Conquer, Tree)

---

## <a id="p0559"></a>559. Maximum Depth of N-ary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-depth-of-n-ary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0559-maximum-depth-of-n-ary-tree/) · **[▶ Xem hoạt hình](../../easy/0559-maximum-depth-of-n-ary-tree/animation.html)**

### Bài toán hỏi gì

Cho gốc của một **cây N-phân** (mỗi nút có bao nhiêu con cũng được). Hỏi đường đi dài nhất từ gốc xuống một lá chứa bao nhiêu nút. Cây rỗng có độ sâu 0.

LeetCode gọi lớp nút là `Node`; trong repo này nó tên là `NaryNode` (`val`, `children`).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxDepth(root: NaryNode) → int`

```text
root = [1, null, 3, 2, 4, null, 5, 6]
→ 3

root = [1, null, 2, 3, 4, 5, null, null, 6, 7, null, 8, null, 9, 10, null, null, 11, null, 12, null, 13, null, null, 14]
→ 5

root = []
→ 0
```

- Cây được viết theo từng tầng; mỗi `null` ngăn cách nhóm con của hai nút cha liên tiếp.

### Giải thích ví dụ

Gốc `1` có ba con `3`, `2`, `4`, và nút `3` có hai con `5`, `6`. Đường dài nhất từ gốc xuống lá là `1 → 3 → 5` (hoặc `1 → 3 → 6`), chứa `3` nút.

### Giới hạn

- Tổng số nút nằm trong khoảng `[0, 10⁴]`
- Độ sâu của cây N-phân không vượt quá `1000`

### Cách nghĩ

- **Liên hệ bài quen:** đây là [104. Maximum Depth of Binary Tree](#p0104) cho cây nhị phân, chỉ thay "con trái, con phải" bằng "mọi phần tử của `children`".
- **Góc nhìn đệ quy:** độ sâu của cây = 1 + độ sâu lớn nhất trong các cây con; lá có độ sâu 1. Ba dòng là xong, và đúng.
- **Góc nhìn theo tầng:** "độ sâu" chính là **số tầng** của cây. Nếu duyệt theo chiều rộng (BFS) từng tầng một như ở [429. N-ary Tree Level Order Traversal](#p0429), thì chỉ cần đếm số vòng lặp. Không cần nhớ độ sâu của từng nút.
- **Vì sao repo chọn BFS:** cây có thể suy biến thành một chuỗi dài (mỗi nút một con). Đệ quy khi đó sâu bằng số nút, có thể tràn ngăn xếp gọi hàm ở một số ngôn ngữ; vòng lặp BFS thì không. Cả hai đều O(n), nên đây là lựa chọn về độ an toàn, không phải tốc độ.

### Kiến thức cần có trước

- Độ sâu của cây nhị phân ([104. Maximum Depth of Binary Tree](#p0104)).
- Duyệt cây theo tầng ([102. Binary Tree Level Order Traversal](#p0102), [429. N-ary Tree Level Order Traversal](#p0429)).
- Cách LeetCode ghi cây N-phân thành mảng: gốc, `null`, rồi từng nhóm con theo thứ tự tầng, mỗi nhóm kết thúc bằng `null`.

### Ý tưởng và sơ đồ

Với cây `[1, null, 3, 2, 4, null, 5, 6]` (gốc 1 có con 3, 2, 4; nút 3 có con 5, 6), mỗi vòng lặp thay tầng hiện tại bằng mọi con của nó và tăng bộ đếm:

```mermaid
flowchart LR
    S["tầng = [1]<br/>depth = 1"] -- "nối các con" --> A["tầng = [3, 2, 4]<br/>depth = 2"]
    A -- "nối các con" --> B["tầng = [5, 6]<br/>depth = 3"]
    B -- "không còn con" --> R(["trả về 3"])
```

So sánh với cách đệ quy, giá trị được tính trên đường quay về:

```mermaid
flowchart TD
    N1["depth(1) = 1 + max(2, 1, 1) = 3"] --> N3["depth(3) = 1 + max(1, 1) = 2"]
    N1 --> N2["depth(2) = 1 (lá)"]
    N1 --> N4["depth(4) = 1 (lá)"]
    N3 --> N5["depth(5) = 1"]
    N3 --> N6["depth(6) = 1"]
```

### Các bước giải

1. Nếu `root` rỗng, trả 0.
2. Đặt `level = [root]`, `depth = 0`.
3. Khi `level` còn phần tử: tăng `depth`, rồi thay `level` bằng danh sách mọi con của mọi nút trong `level`.
4. Trả `depth`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đưa vào một tầng đúng một lần.
- **Bộ nhớ:** O(w), với `w` là số nút của tầng rộng nhất (cách đệ quy thì O(h), với `h` là chiều cao).

### Sau bài này bạn nên biết

- "Độ sâu", "số tầng", "chiều cao" là cùng một đại lượng nhìn từ hai phía: đếm tầng bằng BFS hoặc lấy max trên đường quay về của DFS.
- Cây N-phân chỉ khác cây nhị phân ở chỗ lặp qua `children`; nhớ xử lý lá (`children` rỗng) và cây rỗng.
- Khi cây có thể rất sâu, ưu tiên vòng lặp thay vì đệ quy để tránh tràn ngăn xếp.

### Bài nâng cao gợi ý

- [111. Minimum Depth of Binary Tree](#p0111): độ sâu **nhỏ nhất**; BFS dừng ngay ở lá đầu tiên nên còn nhanh hơn DFS.
- [543. Diameter of Binary Tree](#p0543): cùng tính độ sâu trên đường quay về, nhưng câu trả lời là tổng hai nhánh sâu nhất qua một nút.
- [589. N-ary Tree Preorder Traversal](#p0589): duyệt cây N-phân theo chiều sâu bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0563"></a>563. Binary Tree Tilt

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-tilt/) · [Lời giải 4 ngôn ngữ](../../easy/0563-binary-tree-tilt/) · **[▶ Xem hoạt hình](../../easy/0563-binary-tree-tilt/animation.html)**

### Bài toán hỏi gì

Độ nghiêng của một nút là giá trị tuyệt đối của hiệu giữa tổng các giá trị trong cây con trái và tổng trong cây con phải (cây con rỗng có tổng 0). Hãy tính tổng độ nghiêng của mọi nút.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findTilt(root: TreeNode) → int`

```text
root = [1, 2, 3]
→ 1

root = [4, 2, 9, 3, 5, null, 7]
→ 15

root = [21, 7, 14, 1, 1, 2, 2, 3, 3]
→ 9
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, nút `4` có tổng bên trái `2 + 3 + 5 = 10` và bên phải `9 + 7 = 16`, nghiêng 6. Nút `2` nghiêng `|3 - 5| = 2`, nút `9` thiếu con trái nên nghiêng `|0 - 7| = 7`, các lá nghiêng 0. Tổng là `6 + 2 + 7 = 15`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `-1000 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, gọi một hàm tính tổng cây con trái và cây con phải. Mỗi lần tính tổng tốn O(kích thước cây con), nên trên cây lệch (như một danh sách) tổng chi phí là O(n²).
- **Câu hỏi then chốt:** tổng cây con của một nút được ghép từ đâu? Từ **tổng cây con của hai con** cộng giá trị nút. Còn độ nghiêng của nút cũng chỉ cần đúng hai tổng đó.
- Vậy một lần duyệt **hậu thứ tự** (con trước, cha sau) làm được cả hai việc: hàm đệ quy **trả về** tổng cây con cho cha dùng, và **tiện thể** cộng độ nghiêng của nút vào biến tổng.
- Đây là mẫu "DP trên cây": mỗi nút tính kết quả từ kết quả của các con, và mỗi nút chỉ được xử lý một lần.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu bằng đệ quy, đặc biệt là hậu thứ tự.
- Mẫu "hàm trả về một giá trị, cập nhật một giá trị khác" (như tính chiều cao trong [104. Maximum Depth of Binary Tree](#p0104)).

### Ý tưởng và sơ đồ

Với cây `[4, 2, 9, 3, 5, null, 7]`, mỗi nút ghi `tổng cây con / độ nghiêng`:

```mermaid
flowchart TD
    N4["4<br/>tổng 30, nghiêng |10 - 16| = 6"] --> N2["2<br/>tổng 10, nghiêng |3 - 5| = 2"]
    N4 --> N9["9<br/>tổng 16, nghiêng |0 - 7| = 7"]
    N2 --> N3["3<br/>tổng 3, nghiêng 0"]
    N2 --> N5["5<br/>tổng 5, nghiêng 0"]
    N9 --> N7["7<br/>tổng 7, nghiêng 0"]
```

Tổng độ nghiêng là `6 + 2 + 7 = 15`. Các giá trị được tính từ lá lên gốc: lá có tổng bằng chính nó, nút cha chỉ cần cộng hai số con trả về.

### Các bước giải

1. Đặt `total = 0`.
2. Viết hàm `subtreeSum(node)`: nếu nút rỗng trả về 0.
3. Gọi đệ quy lấy `left` và `right`, cộng `|left - right|` vào `total`.
4. Trả về `left + right + node.val`.
5. Gọi hàm trên gốc rồi trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy, với h là chiều cao cây.

### Sau bài này bạn nên biết

- Mẫu **hậu thứ tự trả về thông tin cây con**: khi đại lượng của nút cha phụ thuộc vào thông tin tổng hợp của các con.
- Phân biệt rõ giá trị **trả về** (tổng cây con) và giá trị **cần tính** (tổng độ nghiêng); nhầm hai thứ này là lỗi phổ biến.
- Tránh tính lại: nếu một hàm phụ được gọi lặp đi lặp lại trên cùng cây con, hãy gộp vào một lần duyệt.

### Bài nâng cao gợi ý

- [543. Diameter of Binary Tree](#p0543): trả về chiều cao, cập nhật đường kính, cùng một khuôn mẫu.
- [124. Binary Tree Maximum Path Sum](#p0124): trả về đường đi một nhánh tốt nhất, cập nhật đường đi qua nút; phiên bản khó hơn của mẫu này.
- [508. Most Frequent Subtree Sum](#p0508): tính tổng mọi cây con rồi đếm tần suất.
- [110. Balanced Binary Tree](#p0110): kiểm tra cây cân bằng bằng một lần duyệt hậu thứ tự.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [337. House Robber III](#p0337) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](#p0543) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [687. Longest Univalue Path](#p0687) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p0572"></a>572. Subtree of Another Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, String Matching, Binary Tree, Hash Function · [Đề bài trên LeetCode](https://leetcode.com/problems/subtree-of-another-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0572-subtree-of-another-tree/) · **[▶ Xem hoạt hình](../../easy/0572-subtree-of-another-tree/animation.html)**

### Bài toán hỏi gì

Cho hai cây nhị phân `root` và `subRoot`. Hỏi trong `root` có nút nào mà **cả cây con** treo dưới nút đó giống hệt `subRoot` (cùng hình dạng, cùng giá trị, xuống tới tận lá) hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isSubtree(root: TreeNode, subRoot: TreeNode) → bool`

```text
root = [3, 4, 5, 1, 2], subRoot = [4, 1, 2]
→ true

root = [3, 4, 5, 1, 2, null, null, null, null, 0], subRoot = [4, 1, 2]
→ false

root = [1], subRoot = [1]
→ true
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Nút `4` trong `root` có con trái `1` và con phải `2`, bên dưới không còn gì, giống hệt `subRoot`. Ở ví dụ thứ hai, nút `2` lại có thêm con `0`, nên cây con dưới nút `4` không còn khớp và kết quả là `false`.

### Giới hạn

- Số nút của cây `root` nằm trong khoảng `[1, 2000]`
- Số nút của cây `subRoot` nằm trong khoảng `[1, 1000]`
- `-10⁴ ≤ root.val ≤ 10⁴`
- `-10⁴ ≤ subRoot.val ≤ 10⁴`

### Cách nghĩ

- **Tách bài thành hai câu hỏi nhỏ:** (1) cây con khớp phải *bắt đầu* ở đâu? (2) bắt đầu ở đó thì có khớp không? Câu hỏi (2) chính là bài "hai cây giống nhau" ([100. Same Tree](#p0100)) mà ta đã biết giải.
- Câu hỏi (1) không có mẹo gì: điểm bắt đầu có thể là **bất kỳ nút nào** của `root`, nên ta duyệt hết các nút và thử từng nút.
- Chú ý chữ "cả cây con": nút khớp phải khớp tới tận lá. Ví dụ `root` có thêm một nút con dưới chỗ tưởng là khớp thì **không** khớp. Vì vậy không thể chỉ so "`subRoot` có nằm trong `root` như một phần trên cùng" mà phải so đủ hai phía null.
- **Cắt tỉa rẻ:** chỉ gọi phép so sánh đắt khi giá trị nút hiện tại bằng giá trị gốc của `subRoot`.
- Độ phức tạp xấu nhất O(m · n) (mọi nút đều mang cùng giá trị). Với giới hạn của bài thì đủ nhanh. Muốn O(m + n) thì **tuần tự hóa** hai cây thành chuỗi (có đánh dấu null) rồi tìm chuỗi con bằng KMP, hoặc **băm cây**: đây là lý do bài có tag *String Matching* và *Hash Function*.
- Lời giải trong kho dùng **ngăn xếp tường minh** cho cả hai lần duyệt, để cây lệch hẳn một phía (độ sâu 2000) không làm tràn ngăn xếp đệ quy của Python.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu (DFS), bằng đệ quy hoặc ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094), [144. Binary Tree Preorder Traversal](#p0144)).
- So sánh hai cây nút-theo-nút: [100. Same Tree](#p0100).

### Ý tưởng và sơ đồ

Hai tầng duyệt lồng nhau: tầng ngoài chọn điểm bắt đầu, tầng trong so khớp.

```mermaid
flowchart TD
    A["Lấy nút node từ ngăn xếp ngoài"] --> B{"node.val == subRoot.val?"}
    B -- "Không" --> P["Đẩy node.left, node.right"]
    B -- "Có" --> C{"same(node, subRoot)?"}
    C -- "Có" --> T(["Trả về true"])
    C -- "Không" --> P
    P --> E{"Ngăn xếp rỗng?"}
    E -- "Chưa" --> A
    E -- "Rồi" --> F(["Trả về false"])
```

Phép `same` xét từng cặp nút; điều kiện "khớp tới tận lá" nằm ở chỗ hai nút null mới được coi là bằng nhau:

```mermaid
flowchart TD
    S["Lấy cặp (x, y)"] --> N{"x và y đều null?"}
    N -- "Có" --> K["Bỏ qua, xét cặp tiếp"]
    N -- "Không" --> M{"Một bên null<br/>hoặc giá trị khác?"}
    M -- "Có" --> X(["Không khớp"])
    M -- "Không" --> Q["Đẩy (x.left, y.left)<br/>và (x.right, y.right)"]
```

Ví dụ `root = [3,4,5,1,2]`, `subRoot = [4,1,2]`: nút 4 của `root` có con 1 và 2, đều là lá, nên khớp. Nếu nút 2 của `root` có thêm con 0 thì cặp (con trái của 2, null) làm phép so thất bại.

### Các bước giải

1. Đẩy `root` vào ngăn xếp ngoài.
2. Lấy từng nút; bỏ qua null.
3. Nếu giá trị bằng `subRoot.val` và `same(node, subRoot)` đúng thì trả về `true`.
4. Đẩy hai con của nút vào ngăn xếp, lặp lại.
5. Hết nút mà chưa khớp thì trả về `false`.

### Độ phức tạp

- **Thời gian:** O(m · n) trường hợp xấu nhất: mỗi nút trong m nút của `root` có thể kích hoạt một lần so sánh dài n.
- **Bộ nhớ:** O(m + n) cho hai ngăn xếp.

### Sau bài này bạn nên biết

- Mẫu **"chọn điểm neo + kiểm tra khớp"**: giống tìm chuỗi con kiểu ngây thơ, chỉ là trên cây.
- So hai cây phải so cả **vị trí null**, nếu không sẽ nhận nhầm một phần cây là cả cây.
- Tuần tự hóa cây (có ký hiệu null và dấu phân cách giữa các giá trị) biến bài cây thành bài chuỗi; cần dấu phân cách để `12` không bị nhầm với `2`.
- Đệ quy sâu trên cây lệch có thể tràn ngăn xếp: biết cách viết lại bằng ngăn xếp tường minh.

### Bài nâng cao gợi ý

- [100. Same Tree](#p0100): hạt nhân của bài này, so hai cây giống nhau.
- [652. Find Duplicate Subtrees](#p0652): tuần tự hóa hoặc băm mọi cây con để tìm các cây con trùng nhau.
- [1367. Linked List in Binary Tree](#p1367): cùng mẫu "neo ở mọi nút rồi so khớp", nhưng mẫu là một danh sách liên kết đi xuống.
- [28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028): tìm chuỗi con, nền tảng cho cách tuần tự hóa + KMP để đạt O(m + n).

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0589"></a>589. N-ary Tree Preorder Traversal

**Độ khó:** Dễ · **Tag:** Stack, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/n-ary-tree-preorder-traversal/) · [Lời giải 4 ngôn ngữ](../../easy/0589-n-ary-tree-preorder-traversal/) · **[▶ Xem hoạt hình](../../easy/0589-n-ary-tree-preorder-traversal/animation.html)**

### Bài toán hỏi gì

Cho gốc của một **cây N-phân**, trả về giá trị các nút theo **thứ tự trước** (preorder): ghi nút trước, rồi lần lượt duyệt cây con của từng con từ trái sang phải.

LeetCode gọi lớp nút là `Node`; trong repo này nó tên là `NaryNode` (`val`, `children`).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `preorder(root: NaryNode) → int[]`

```text
root = [1, null, 3, 2, 4, null, 5, 6]
→ [1, 3, 5, 6, 2, 4]

root = [1, null, 2, 3, 4, 5, null, null, 6, 7, null, 8, null, 9, 10, null, null, 11, null, 12, null, 13, null, null, 14]
→ [1, 2, 3, 6, 7, 11, 14, 4, 8, 12, 5, 9, 13, 10]

root = []
→ []
```

- Cây được viết theo từng tầng; mỗi `null` ngăn cách nhóm con của hai nút cha liên tiếp.

### Giải thích ví dụ

Ghi gốc `1` trước, rồi sang con đầu tiên là `3` và đi hết các con của nó là `5`, `6`. Sau đó mới đến hai con còn lại của gốc là `2` và `4`, thành `[1, 3, 5, 6, 2, 4]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `0 ≤ Node.val ≤ 10⁴`
- Chiều cao của cây N-phân không vượt quá `1000`

### Cách nghĩ

- **Đệ quy là định nghĩa:** `visit(node)`: ghi `node.val`, rồi gọi `visit` cho từng con. Ba dòng, đúng ngay. Đề bài gợi ý làm thêm bản **không đệ quy**, và đó mới là chỗ đáng học.
- **Câu hỏi then chốt:** đệ quy thực chất dùng gì để "nhớ việc còn dang dở"? Ngăn xếp gọi hàm. Muốn bỏ đệ quy, ta tự giữ một **ngăn xếp tường minh** các nút chờ thăm.
- **Thứ tự đẩy:** ngăn xếp là vào sau ra trước (LIFO). Ta muốn con **trái nhất** được lấy ra trước, nên phải đẩy các con theo thứ tự **từ phải sang trái**. Đây là lỗi hay gặp nhất: đẩy xuôi thì kết quả thành preorder của cây soi gương.
- Vì nút được ghi ngay khi lấy ra (trước khi xử lý con), thứ tự ghi đúng là thứ tự trước. Không cần đánh dấu "đã thăm" vì cây không có chu trình.

### Kiến thức cần có trước

- Duyệt cây nhị phân theo thứ tự trước bằng ngăn xếp ([144. Binary Tree Preorder Traversal](#p0144)).
- Ngăn xếp: đẩy, lấy ra, tính chất LIFO.
- Cách LeetCode ghi cây N-phân thành mảng (xem [429. N-ary Tree Level Order Traversal](#p0429)).

### Ý tưởng và sơ đồ

Cây `[1, null, 3, 2, 4, null, 5, 6]`: gốc 1 có con 3, 2, 4; nút 3 có con 5, 6.

```mermaid
flowchart TD
    N1["1"] --> N3["3"]
    N1 --> N2["2"]
    N1 --> N4["4"]
    N3 --> N5["5"]
    N3 --> N6["6"]
```

Trạng thái ngăn xếp (đỉnh ở bên phải) sau mỗi lần lấy ra một nút:

```mermaid
flowchart LR
    S0["stack [1]"] -- "lấy 1, đẩy 4, 2, 3" --> S1["stack [4, 2, 3]<br/>kết quả 1"]
    S1 -- "lấy 3, đẩy 6, 5" --> S2["stack [4, 2, 6, 5]<br/>kết quả 1, 3"]
    S2 -- "lấy 5, rồi 6" --> S3["stack [4, 2]<br/>kết quả 1, 3, 5, 6"]
    S3 -- "lấy 2, rồi 4" --> R(["1, 3, 5, 6, 2, 4"])
```

### Các bước giải

1. Nếu cây rỗng, trả `[]`; ngược lại ngăn xếp chứa `root`.
2. Lấy nút trên đỉnh, ghi giá trị của nó.
3. Đẩy các con của nút đó theo thứ tự **ngược** (phải trước, trái sau).
4. Lặp lại tới khi ngăn xếp rỗng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy và lấy ra đúng một lần.
- **Bộ nhớ:** O(n) trong trường hợp xấu nhất (một gốc có rất nhiều con nằm cùng lúc trong ngăn xếp).

### Sau bài này bạn nên biết

- Mọi DFS đệ quy đều đổi được sang vòng lặp với ngăn xếp tường minh; thứ tự đẩy quyết định thứ tự thăm.
- Muốn lấy ra theo thứ tự trái → phải thì phải đẩy theo thứ tự phải → trái.
- Preorder của cây N-phân là nền cho việc tuần tự hóa cây và sao chép cây.

### Bài nâng cao gợi ý

- [590. N-ary Tree Postorder Traversal](#p0590): thứ tự sau, làm bằng một mẹo đảo ngược trên cùng khuôn ngăn xếp.
- [145. Binary Tree Postorder Traversal](#p0145): postorder của cây nhị phân không đệ quy, khó hơn hẳn preorder.
- [341. Flatten Nested List Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0341): dùng ngăn xếp để duyệt "lười" một cấu trúc lồng nhau, đúng tinh thần preorder.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Depth-First Search, Stack, Tree)
- [114. Flatten Binary Tree to Linked List](#p0114) (Depth-First Search, Stack, Tree)
- [144. Binary Tree Preorder Traversal](#p0144) (Depth-First Search, Stack, Tree)
- [145. Binary Tree Postorder Traversal](#p0145) (Depth-First Search, Stack, Tree)
- [341. Flatten Nested List Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0341) (Depth-First Search, Stack, Tree)
- [590. N-ary Tree Postorder Traversal](#p0590) (Depth-First Search, Stack, Tree)

---

## <a id="p0590"></a>590. N-ary Tree Postorder Traversal

**Độ khó:** Dễ · **Tag:** Stack, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/n-ary-tree-postorder-traversal/) · [Lời giải 4 ngôn ngữ](../../easy/0590-n-ary-tree-postorder-traversal/) · **[▶ Xem hoạt hình](../../easy/0590-n-ary-tree-postorder-traversal/animation.html)**

### Bài toán hỏi gì

Cho gốc của một **cây N-phân**, trả về giá trị các nút theo **thứ tự sau** (postorder): duyệt cây con của từng con từ trái sang phải trước, ghi nút cha sau cùng.

LeetCode gọi lớp nút là `Node`; trong repo này nó tên là `NaryNode` (`val`, `children`).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `postorder(root: NaryNode) → int[]`

```text
root = [1, null, 3, 2, 4, null, 5, 6]
→ [5, 6, 3, 2, 4, 1]

root = [1, null, 2, 3, 4, 5, null, null, 6, 7, null, 8, null, 9, 10, null, null, 11, null, 12, null, 13, null, null, 14]
→ [2, 6, 14, 11, 7, 3, 12, 8, 4, 13, 9, 10, 5, 1]

root = []
→ []
```

- Cây được viết theo từng tầng; mỗi `null` ngăn cách nhóm con của hai nút cha liên tiếp.

### Giải thích ví dụ

Nút `3` chỉ được ghi sau khi đã ghi hai con `5` và `6`. Tiếp theo là hai lá `2`, `4`, và gốc `1` đứng cuối cùng vì phải chờ cả ba con của nó, thành `[5, 6, 3, 2, 4, 1]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `0 ≤ Node.val ≤ 10⁴`
- Chiều cao của cây N-phân không vượt quá `1000`

### Cách nghĩ

- **Đệ quy:** `visit(node)`: gọi `visit` cho từng con, rồi mới ghi `node.val`. Dễ. Bản không đệ quy mới là thử thách.
- **Khó khăn của bản ngăn xếp trực tiếp:** khi lấy một nút ra, ta chưa được ghi nó, vì các con chưa xong. Phải đẩy lại nó kèm cờ "đã mở rộng", hoặc nhớ con nào đã duyệt. Làm được nhưng rối.
- **Câu hỏi then chốt:** đọc thứ tự sau **từ cuối lên** thì được gì? Thứ tự sau là "con trái → … → con phải → cha". Đảo ngược lại là "cha → con phải → … → con trái": đó chính là **thứ tự trước của cây soi gương**, thứ ta đã biết làm bằng ngăn xếp ở [589. N-ary Tree Preorder Traversal](#p0589).
- Vậy: chạy preorder nhưng đẩy các con theo thứ tự **xuôi** (để con phải ra trước), thu được dãy "cha, phải, …, trái", rồi đảo ngược cả dãy một lần ở cuối.
- Cái giá là phải giữ toàn bộ kết quả trước khi đảo, nhưng đầu ra vốn cũng cần chừng ấy bộ nhớ.

### Kiến thức cần có trước

- Preorder không đệ quy bằng ngăn xếp ([589. N-ary Tree Preorder Traversal](#p0589), [144. Binary Tree Preorder Traversal](#p0144)).
- Postorder của cây nhị phân ([145. Binary Tree Postorder Traversal](#p0145)).
- Tính chất: đảo ngược một dãy biến "nút trước, con sau" thành "con trước, nút sau".

### Ý tưởng và sơ đồ

Cây `[1, null, 3, 2, 4, null, 5, 6]`: gốc 1 có con 3, 2, 4; nút 3 có con 5, 6.

```mermaid
flowchart LR
    A["preorder soi gương<br/>(đẩy con theo thứ tự xuôi)"] --> B["1, 4, 2, 3, 6, 5"]
    B -- "đảo ngược" --> C(["5, 6, 3, 2, 4, 1"])
```

Diễn biến ngăn xếp (đỉnh ở bên phải):

```mermaid
flowchart LR
    S0["stack [1]"] -- "lấy 1, đẩy 3, 2, 4" --> S1["stack [3, 2, 4]<br/>ghi 1"]
    S1 -- "lấy 4, rồi 2" --> S2["stack [3]<br/>ghi 1, 4, 2"]
    S2 -- "lấy 3, đẩy 5, 6" --> S3["stack [5, 6]<br/>ghi 1, 4, 2, 3"]
    S3 -- "lấy 6, rồi 5" --> R(["ghi 1, 4, 2, 3, 6, 5<br/>đảo: 5, 6, 3, 2, 4, 1"])
```

### Các bước giải

1. Nếu cây rỗng, trả `[]`; ngược lại ngăn xếp chứa `root`.
2. Lấy nút trên đỉnh, ghi giá trị.
3. Đẩy các con theo thứ tự xuôi (trái trước, phải sau), để con phải được lấy ra trước.
4. Khi ngăn xếp rỗng, đảo ngược dãy đã ghi và trả về.

### Độ phức tạp

- **Thời gian:** O(n): mỗi nút đẩy và lấy một lần, cộng một lần đảo ngược.
- **Bộ nhớ:** O(n) cho ngăn xếp và kết quả.

### Sau bài này bạn nên biết

- Mẹo **"preorder soi gương rồi đảo ngược"** cho postorder không đệ quy, áp dụng được cho cả cây nhị phân.
- Khi một thứ tự khó sinh trực tiếp, hãy hỏi: thứ tự ngược của nó có dễ sinh hơn không?
- Postorder là thứ tự tự nhiên khi giá trị của cha phụ thuộc vào các con (chiều cao, kích thước cây con, giải phóng bộ nhớ).

### Bài nâng cao gợi ý

- [145. Binary Tree Postorder Traversal](#p0145): cùng mẹo trên cây nhị phân; thử cả cách một ngăn xếp có con trỏ "nút vừa thăm".
- [559. Maximum Depth of N-ary Tree](#p0559): một bài tính trên đường quay về, đúng tinh thần postorder.
- [429. N-ary Tree Level Order Traversal](#p0429): đổi ngăn xếp thành duyệt theo tầng để có BFS.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Depth-First Search, Stack, Tree)
- [114. Flatten Binary Tree to Linked List](#p0114) (Depth-First Search, Stack, Tree)
- [144. Binary Tree Preorder Traversal](#p0144) (Depth-First Search, Stack, Tree)
- [145. Binary Tree Postorder Traversal](#p0145) (Depth-First Search, Stack, Tree)
- [341. Flatten Nested List Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0341) (Depth-First Search, Stack, Tree)
- [589. N-ary Tree Preorder Traversal](#p0589) (Depth-First Search, Stack, Tree)

---

## <a id="p0617"></a>617. Merge Two Binary Trees

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-two-binary-trees/) · [Lời giải 4 ngôn ngữ](../../easy/0617-merge-two-binary-trees/) · **[▶ Xem hoạt hình](../../easy/0617-merge-two-binary-trees/animation.html)**

### Bài toán hỏi gì

Chồng hai cây nhị phân lên nhau. Ở vị trí mà cả hai cây đều có nút, cây kết quả có nút mang tổng hai giá trị; ở vị trí chỉ một cây có nút, cây kết quả lấy luôn nút đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `mergeTrees(root1: TreeNode, root2: TreeNode) → TreeNode`

```text
root1 = [1, 3, 2, 5], root2 = [2, 1, 3, null, 4, null, 7]
→ [3, 4, 5, 5, 4, null, 7]

root1 = [1], root2 = [1, 2]
→ [2, 2]

root1 = [], root2 = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Hai gốc chồng lên nhau thành `1 + 2 = 3`. Tầng dưới cho `3 + 1 = 4` và `2 + 3 = 5`. Ở tầng cuối, mỗi nút `5`, `4`, `7` chỉ có trong một cây nên được giữ nguyên giá trị.

### Giới hạn

- Số nút của cả hai cây nằm trong khoảng `[0, 2000]`
- `-10⁴ ≤ Node.val ≤ 10⁴`

### Cách nghĩ

- **Duyệt song song:** hai cây được so khớp theo **vị trí**, nên ta đi xuống cả hai cùng lúc: gốc với gốc, trái với trái, phải với phải. Đây là khuôn "đệ quy trên hai cây" giống [100. Same Tree](#p0100) và [101. Symmetric Tree](#p0101).
- **Câu hỏi then chốt:** khi một bên rỗng thì sao? Khi đó cây con kết quả **chính là** cây con của bên còn lại, không cần thăm thêm nút nào của nó. Trả về nguyên cây con đó.
- Nhờ vậy ta chỉ làm việc trên phần **giao nhau** của hai cây, không phải trên toàn bộ nút.
- Có nên dùng lại nút cũ hay tạo nút mới? Lời giải của ta tạo nút mới ở phần giao và dùng lại nguyên cây con ở phần không giao. Cách khác là cộng thẳng vào cây thứ nhất; cả hai đều được chấp nhận, nhưng nên nói rõ là có chia sẻ hay sửa đầu vào hay không.

### Kiến thức cần có trước

- Đệ quy trên cây nhị phân và trường hợp cơ sở `null`.
- Duyệt hai cây song song như [100. Same Tree](#p0100).

### Ý tưởng và sơ đồ

Sơ đồ quyết định tại mỗi cặp vị trí:

```mermaid
flowchart TD
    P["Cặp (a, b) ở cùng vị trí"] --> Q1{"a rỗng?"}
    Q1 -- "Có" --> R1(["Trả về b (cả cây con)"])
    Q1 -- "Không" --> Q2{"b rỗng?"}
    Q2 -- "Có" --> R2(["Trả về a (cả cây con)"])
    Q2 -- "Không" --> N["Nút mới: a.val + b.val"]
    N --> L["trái = gộp(a.left, b.left)"]
    N --> R["phải = gộp(a.right, b.right)"]
```

Ví dụ: cây 1 là `[1,3,2,5]`, cây 2 là `[2,1,3,null,4,null,7]`.

```mermaid
flowchart LR
    A["gốc: 1 + 2 = 3"] --> B["trái: 3 + 1 = 4"]
    A --> C["phải: 2 + 3 = 5"]
    B --> D["trái-trái: 5 + rỗng → 5"]
    B --> E["trái-phải: rỗng + 4 → 4"]
    C --> F["phải-phải: rỗng + 7 → 7"]
```

Kết quả `[3,4,5,5,4,null,7]`. Các nút 5, 4, 7 được lấy nguyên từ cây gốc của chúng, không cần đệ quy thêm.

### Các bước giải

1. Nếu `root1` rỗng, trả về `root2`; nếu `root2` rỗng, trả về `root1`.
2. Tạo nút mới với giá trị `root1.val + root2.val`.
3. Con trái của nó là kết quả gộp hai con trái; con phải là kết quả gộp hai con phải.
4. Trả về nút mới.

### Độ phức tạp

- **Thời gian:** O(min(n1, n2)), chỉ thăm các vị trí có ở cả hai cây.
- **Bộ nhớ:** O(min(h1, h2)) cho ngăn xếp đệ quy, cộng các nút mới ở phần giao.

### Sau bài này bạn nên biết

- Khuôn **đệ quy song song trên hai cây**: trường hợp cơ sở xử lý khi một hoặc cả hai bên rỗng.
- Trả về nguyên một cây con là cách cắt tỉa tự nhiên, giúp độ phức tạp chỉ phụ thuộc phần giao.
- Lưu ý về **chia sẻ nút**: cây kết quả dùng chung nút với cây đầu vào; nếu sau đó sửa một trong hai cây, cây kia cũng thay đổi.
- Bài này cũng giải được bằng BFS với hàng đợi chứa các cặp nút.

### Bài nâng cao gợi ý

- [100. Same Tree](#p0100): duyệt song song hai cây để so sánh, khuôn đệ quy giống hệt.
- [226. Invert Binary Tree](#p0226): một phép biến đổi cây khác bằng đệ quy trái/phải.
- [1305. All Elements in Two Binary Search Trees](#p1305): "gộp" hai cây theo nghĩa khác, kết hợp duyệt trung thứ tự với trộn hai dãy đã sắp xếp.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0623"></a>623. Add One Row to Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/add-one-row-to-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0623-add-one-row-to-tree/) · **[▶ Xem hoạt hình](../../medium/0623-add-one-row-to-tree/animation.html)**

### Bài toán hỏi gì

Chèn vào cây nhị phân một hàng nút mới, tất cả cùng một giá trị, tại một độ sâu cho trước (gốc ở độ sâu 1). Các cây con cũ bắt đầu ở độ sâu đó bị đẩy xuống một tầng: cây con trái cũ treo vào bên trái nút mới bên trái, cây con phải cũ treo vào bên phải nút mới bên phải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `addOneRow(root: TreeNode, val: int, depth: int) → TreeNode`

```text
root = [4, 2, 6, 3, 1, 5], val = 1, depth = 2
→ [4, 1, 1, 2, null, null, 6, 3, 1, 5]

root = [4, 2, null, 3, 1], val = 1, depth = 3
→ [4, 2, null, 1, 1, 3, null, null, 1]

root = [1], val = 5, depth = 1
→ [5, 1]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Hai nút mới mang giá trị `1` được chèn ngay dưới gốc `4`. Cây con cũ gốc `2` thành con trái của nút mới bên trái, cây con cũ gốc `6` thành con phải của nút mới bên phải, nên giữa `2` và `6` có hai chỗ trống `null`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- Độ sâu của cây nằm trong khoảng `[1, 10⁴]`
- `-100 ≤ Node.val ≤ 100`
- `-10⁵ ≤ val ≤ 10⁵`
- `1 ≤ depth ≤ d + 1`, với `d` là độ sâu của cây

### Cách nghĩ

- **Xác định chỗ cần sửa:** hàng mới nằm **giữa** các nút ở độ sâu `depth - 1` và con của chúng. Vậy việc duy nhất là tìm đúng tập "cha" đó rồi nối lại con trỏ.
- **Duyệt theo tầng (BFS)** là cách tự nhiên nhất để dừng đúng ở một độ sâu: đi xuống `depth - 2` lần, mỗi lần thay danh sách tầng hiện tại bằng danh sách các con khác rỗng.
- **Thao tác nối:** với mỗi cha `p`, tạo `L = new(val)` với `L.left = p.left`, và `R = new(val)` với `R.right = p.right`; rồi đặt `p.left = L`, `p.right = R`. Con thiếu cũng không sao: nút mới vẫn được thêm, chỉ là treo `null`.
- **Trường hợp đặc biệt:** `depth = 1` không có cha nào. Khi đó tạo gốc mới và treo cả cây cũ làm **con trái**. Quên trường hợp này là lỗi hay gặp nhất.
- DFS mang theo độ sâu hiện tại cũng giải được, nhưng BFS làm lộ rõ khái niệm "tầng".

### Kiến thức cần có trước

- Duyệt cây theo tầng như [102. Binary Tree Level Order Traversal](#p0102).
- Thao tác con trỏ trên cây: lưu lại con cũ trước khi ghi đè.

### Ý tưởng và sơ đồ

Ví dụ cây `[4,2,6,3,1,5]`, chèn hàng giá trị 1 ở độ sâu 2. Tầng cha là `[4]`:

```mermaid
flowchart TD
    subgraph Truoc["Trước"]
      A4["4"] --> A2["2"]
      A4 --> A6["6"]
    end
    subgraph Sau["Sau"]
      B4["4"] --> BL["1 (mới)"]
      B4 --> BR["1 (mới)"]
      BL --> B2["2 (con trái cũ)"]
      BR --> B6["6 (con phải cũ)"]
    end
    Truoc --> Sau
```

Toàn bộ quy trình:

```mermaid
flowchart TD
    S{"depth = 1?"} -- "Có" --> N(["Gốc mới, cây cũ làm con trái"])
    S -- "Không" --> L["level = [root]"]
    L --> D{"Đã ở độ sâu depth - 1?"}
    D -- "Chưa" --> M["level = các con khác rỗng"] --> D
    D -- "Rồi" --> J["Với mỗi cha: chèn hai nút mới<br/>giữa cha và hai con cũ"]
    J --> R(["Trả về root"])
```

### Các bước giải

1. Nếu `depth == 1`, trả về nút mới có con trái là `root`.
2. Đặt `level = [root]`; lặp `depth - 2` lần: `level` = mọi con khác rỗng của các nút trong `level`.
3. Với mỗi nút `p` trong `level`: `p.left = new(val, left=p.left)`, `p.right = new(val, right=p.right)`.
4. Trả về `root`.

### Độ phức tạp

- **Thời gian:** O(n) trong trường hợp xấu nhất (mọi nút phía trên hàng mới được thăm).
- **Bộ nhớ:** O(w), với w là độ rộng tầng lớn nhất được giữ trong danh sách.

### Sau bài này bạn nên biết

- Duyệt theo tầng là công cụ chuẩn khi đề nói về "độ sâu k" hay "hàng thứ k".
- Khi chèn vào giữa cấu trúc liên kết (danh sách hay cây), luôn **giữ lại con trỏ cũ** trước khi ghi đè.
- Kiểm tra riêng trường hợp thao tác trên gốc (`depth = 1`), tương tự nút giả (dummy) ở danh sách liên kết.
- Nếu `depth` lớn hơn chiều cao cây + 1, danh sách tầng sẽ rỗng và cây không đổi; đề bảo đảm điều này không xảy ra.

### Bài nâng cao gợi ý

- [102. Binary Tree Level Order Traversal](#p0102): nền tảng duyệt theo tầng.
- [199. Binary Tree Right Side View](#p0199): lấy phần tử cuối của mỗi tầng.
- [515. Find Largest Value in Each Tree Row](#p0515): xử lý dữ liệu theo từng tầng.
- [1161. Maximum Level Sum of a Binary Tree](#p1161): so sánh các tầng với nhau, cùng khung BFS.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0637"></a>637. Average of Levels in Binary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/average-of-levels-in-binary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0637-average-of-levels-in-binary-tree/) · **[▶ Xem hoạt hình](../../easy/0637-average-of-levels-in-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân, trả về danh sách trung bình cộng giá trị các nút ở từng tầng, từ gốc xuống dưới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `averageOfLevels(root: TreeNode) → float[]`

```text
root = [3, 9, 20, null, null, 15, 7]
→ [3.0, 14.5, 11.0]

root = [3, 9, 20, 15, 7]
→ [3.0, 14.5, 11.0]

root = [1]
→ [1.0]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Kết quả là số thực, được phép sai số rất nhỏ.

### Giải thích ví dụ

Tầng gốc chỉ có `3`. Tầng hai có `9` và `20`, trung bình `29 / 2 = 14.5`. Tầng ba có `15` và `7`, trung bình `22 / 2 = 11`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `-2³¹ ≤ Node.val ≤ 2³¹ - 1`

### Cách nghĩ

- Đề bài hỏi theo **tầng**, nên câu hỏi đầu tiên là: cách duyệt nào cho ta các nút **theo từng tầng**? Đó là **duyệt theo chiều rộng (BFS)**.
- BFS thông thường chỉ cho một dòng nút liên tục; mẹo là xử lý **trọn một tầng mỗi vòng**: danh sách hiện tại là tầng `d`, con của chúng tạo thành tầng `d + 1`. Nhờ vậy ta biết chính xác tầng bắt đầu và kết thúc ở đâu.
- Cách khác là DFS mang theo độ sâu, cộng dồn `tổng[d]` và `số_nút[d]`, cuối cùng chia. Cũng O(n), hữu ích khi đã có sẵn khung DFS.
- **Chi tiết dễ sai:** tổng một tầng có thể vượt giới hạn số nguyên 32 bit (nhiều nút có giá trị gần 2³¹), nên cộng bằng kiểu 64 bit hoặc số thực, và phép chia phải là chia số thực.

### Kiến thức cần có trước

- Cây nhị phân và duyệt theo tầng, như [102. Binary Tree Level Order Traversal](#p0102).
- Hàng đợi hoặc danh sách cho từng tầng.
- Phân biệt chia nguyên và chia số thực trong từng ngôn ngữ.

### Ý tưởng và sơ đồ

Với cây `[3, 9, 20, null, null, 15, 7]`:

```mermaid
flowchart TD
    N3["3"] --> N9["9"]
    N3 --> N20["20"]
    N20 --> N15["15"]
    N20 --> N7["7"]
    L0["Tầng 0: 3 / 1 = 3"] -.-> N3
    L1["Tầng 1: (9 + 20) / 2 = 14.5"] -.-> N9
    L2["Tầng 2: (15 + 7) / 2 = 11"] -.-> N15
```

Vòng lặp xử lý theo tầng:

```mermaid
flowchart LR
    A["level = [gốc]"] --> B{"level rỗng?"}
    B -- "Không" --> C["Cộng giá trị,<br/>ghi tổng / số nút"]
    C --> D["Gom con trái, phải<br/>thành tầng mới"]
    D --> B
    B -- "Có" --> R(["Trả về danh sách"])
```

### Các bước giải

1. Nếu cây rỗng, trả về danh sách rỗng; ngược lại `level = [gốc]`.
2. Trong khi `level` còn nút: tính tổng (64 bit), thêm `tổng / số nút` vào kết quả.
3. Gom các con khác null của mọi nút trong `level` thành tầng kế tiếp.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm đúng một lần.
- **Bộ nhớ:** O(w), với w là số nút của tầng rộng nhất.

### Sau bài này bạn nên biết

- Khung **BFS theo tầng** là khuôn mẫu cho mọi câu hỏi "mỗi tầng một giá trị": trung bình, lớn nhất, nút phải cùng, đi zigzag...
- Có thể thay BFS bằng DFS mang theo độ sâu; chọn cách nào tùy thứ tự kết quả cần.
- Luôn để ý tràn số khi cộng dồn nhiều giá trị lớn, và kiểu trả về là số thực.

### Bài nâng cao gợi ý

- [103. Binary Tree Zigzag Level Order Traversal](#p0103): cùng khung theo tầng nhưng đổi chiều xen kẽ.
- [199. Binary Tree Right Side View](#p0199): lấy nút cuối của mỗi tầng.
- [515. Find Largest Value in Each Tree Row](#p0515): thay trung bình bằng giá trị lớn nhất.
- [429. N-ary Tree Level Order Traversal](#p0429): duyệt theo tầng trên cây nhiều nhánh.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0652"></a>652. Find Duplicate Subtrees

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/find-duplicate-subtrees/) · [Lời giải 4 ngôn ngữ](../../medium/0652-find-duplicate-subtrees/) · **[▶ Xem hoạt hình](../../medium/0652-find-duplicate-subtrees/animation.html)**

### Bài toán hỏi gì

Trong một cây nhị phân, tìm các "hình dạng" cây con (cấu trúc và giá trị giống hệt nhau) xuất hiện từ hai lần trở lên. Với mỗi hình dạng như vậy, trả về gốc của **một** cây con đại diện; thứ tự kết quả không quan trọng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findDuplicateSubtrees(root: TreeNode) → TreeNode[]`

```text
root = [1, 2, 3, 4, null, 2, 4, null, null, 4]
→ [[2, 4], [4]]

root = [2, 1, 1]
→ [[1]]

root = [2, 2, 2, 3, null, 3, null]
→ [[2, 3], [3]]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Cây con gồm nút `2` với con trái `4` xuất hiện hai lần: một lần ngay dưới gốc, một lần dưới nút `3`. Lá `4` xuất hiện ba lần: dưới mỗi nút `2` và là con phải của `3`. Mỗi hình dạng chỉ trả về một đại diện nên kết quả có hai cây.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 5000]`
- `-200 ≤ Node.val ≤ 200`

### Cách nghĩ

- **Ngây thơ:** so từng cặp cây con bằng hàm so sánh hai cây ([100. Same Tree](#p0100)). Có O(n²) cặp, mỗi lần so tốn O(n), quá chậm.
- **Cải tiến đầu tiên:** biến mỗi cây con thành một **chuỗi tuần tự hoá** (kiểu "giá trị, trái, phải" có đánh dấu null), rồi đếm chuỗi bằng bảng băm. Hai cây bằng nhau khi và chỉ khi chuỗi bằng nhau. Nhưng chuỗi của một nút dài bằng cả cây con của nó, nên trên cây dạng chuỗi tổng độ dài vẫn là O(n²).
- **Câu hỏi then chốt:** để mô tả hình dạng một nút, ta có thật sự cần **toàn bộ** chuỗi của cây con trái không? Không: chỉ cần biết cây con trái **là hình dạng nào**. Nếu mỗi hình dạng đã có một **mã số** (id), thì hình dạng của nút được mô tả trọn vẹn bằng bộ ba `(id trái, giá trị, id phải)`.
- Đây là kỹ thuật **đặt tên cho cấu trúc** (giống "hash-consing"): duyệt **hậu thứ tự** để con có id trước cha, tra bộ ba trong bảng băm; bộ ba mới thì cấp id mới. So sánh bộ ba số nguyên là O(1).
- Mỗi id có một bộ đếm. Đúng lúc bộ đếm **chạm 2**, ta thêm nút vào kết quả. Nhờ vậy mỗi hình dạng chỉ được báo một lần dù xuất hiện 3, 4 lần.

### Kiến thức cần có trước

- Duyệt cây hậu thứ tự (con trước, cha sau), dùng ngăn xếp để tránh đệ quy quá sâu.
- Bảng băm với khoá là bộ ba (tuple) hoặc chuỗi ghép.
- So sánh hai cây ([100. Same Tree](#p0100)) và ý tưởng tuần tự hoá cây.

### Ý tưởng và sơ đồ

Cây ví dụ `[1, 2, 3, 4, null, 2, 4, null, null, 4]`. Cây rỗng có id 0. Duyệt từ lá lên:

```mermaid
flowchart TD
    A["Lá 4 (lần 1)<br/>(0, 4, 0) → id 1, đếm 1"] --> B["Nút 2 có con trái 4<br/>(1, 2, 0) → id 2, đếm 1"]
    C["Lá 4 (lần 2)<br/>(0, 4, 0) → id 1, đếm 2 ⇒ thêm [4]"] --> D["Nút 2 bên phải<br/>(1, 2, 0) → id 2, đếm 2 ⇒ thêm [2, 4]"]
    E["Lá 4 (lần 3)<br/>id 1, đếm 3 ⇒ không thêm"] --> F["Nút 3<br/>(2, 3, 1) → id 3"]
    D --> F
    B --> G["Gốc 1<br/>(2, 1, 3) → id 4"]
    F --> G
```

Vì sao bộ ba giữ được **cấu trúc**: nút `1` có con trái `1` cho bộ ba `(id lá 1, 1, 0)`, còn nút `1` có con phải `1` cho `(0, 1, id lá 1)`. Hai bộ ba khác nhau nên không bị nhầm là trùng.

```mermaid
flowchart LR
    N["Nút đang xét<br/>(con đã có id)"] --> K["Khoá = (id trái, val, id phải)"]
    K --> Q{"Khoá đã có id?"}
    Q -- "Chưa" --> NEW["Cấp id mới"]
    Q -- "Rồi" --> OLD["Dùng id cũ"]
    NEW --> CNT["Tăng đếm[id]"]
    OLD --> CNT
    CNT --> T{"đếm == 2?"}
    T -- "Có" --> ADD(["Thêm nút vào kết quả"])
    T -- "Không" --> SKIP(["Bỏ qua"])
```

### Các bước giải

1. Lấy danh sách nút theo thứ tự mà con luôn đứng trước cha (đảo ngược thứ tự gốc-phải-trái).
2. Với mỗi nút, lập khoá `(id(trái), val, id(phải))`, cây rỗng có id 0; cấp id mới nếu khoá chưa có.
3. Ghi id cho nút, tăng bộ đếm của id; khi bộ đếm vừa bằng 2, thêm nút vào kết quả.
4. Trả về kết quả.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút một lần tra bảng băm với khoá kích thước cố định.
- **Bộ nhớ:** O(n) cho các bảng id, bộ đếm và danh sách duyệt.

### Sau bài này bạn nên biết

- **Đặt id cho cấu trúc con** là cách nén một đối tượng lớn (cây con) thành một số nhỏ, giúp so sánh và băm O(1).
- Tuần tự hoá bằng chuỗi vẫn đúng nhưng phải có **dấu phân cách và dấu null**: thiếu dấu phân cách thì `1,11` và `11,1` dễ lẫn; thiếu null thì con trái và con phải bị lẫn.
- Muốn báo mỗi nhóm trùng đúng một lần: thêm khi bộ đếm **bằng đúng 2**, không phải `>= 2`.
- Cây sâu hàng nghìn tầng: nên duyệt bằng ngăn xếp thay vì đệ quy.

### Bài nâng cao gợi ý

- [572. Subtree of Another Tree](#p0572): kiểm tra một cây có là cây con của cây khác; cùng ý tưởng tuần tự hoá hoặc đặt id.
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297): tuần tự hoá cây đầy đủ, hiểu kỹ vì sao cần đánh dấu null.
- [100. Same Tree](#p0100): so sánh hai cây, nền tảng của khái niệm "cây con bằng nhau".

### Bài liên quan (cùng tag)

- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, Depth-First Search, Hash Table, Tree)
- [653. Two Sum IV - Input is a BST](#p0653) (Binary Tree, Depth-First Search, Hash Table, Tree)
- [863. All Nodes Distance K in Binary Tree](#p0863) (Binary Tree, Depth-First Search, Hash Table, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, Depth-First Search, Hash Table, Tree)
- [987. Vertical Order Traversal of a Binary Tree](#p0987) (Binary Tree, Depth-First Search, Hash Table, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Binary Tree, Depth-First Search, Hash Table, Tree)

---

## <a id="p0653"></a>653. Two Sum IV - Input is a BST

**Độ khó:** Dễ · **Tag:** Hash Table, Two Pointers, Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/two-sum-iv-input-is-a-bst/) · [Lời giải 4 ngôn ngữ](../../easy/0653-two-sum-iv-input-is-a-bst/) · **[▶ Xem hoạt hình](../../easy/0653-two-sum-iv-input-is-a-bst/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân tìm kiếm và số `k`, kiểm tra xem có hai nút **khác nhau** mà tổng giá trị bằng `k` hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findTarget(root: TreeNode, k: int) → bool`

```text
root = [5, 3, 6, 2, 4, null, 7], k = 9
→ true

root = [5, 3, 6, 2, 4, null, 7], k = 28
→ false

root = [1], k = 2
→ false
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Hai nút `5` và `4` có tổng đúng bằng 9 (cặp `3` và `6` cũng vậy), nên kết quả là `true`. Ở ví dụ thứ hai, hai giá trị lớn nhất cộng lại chỉ được `6 + 7 = 13`, không thể tới 28.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `-10⁴ ≤ Node.val ≤ 10⁴`
- `root` được bảo đảm là một cây nhị phân tìm kiếm hợp lệ
- `-10⁵ ≤ k ≤ 10⁵`

### Cách nghĩ

- **Nhận diện:** đây chính là Two Sum ([1. Two Sum](01-mang-va-bang-bam.md#p0001)), chỉ khác là các số nằm trong cây thay vì trong mảng. Câu hỏi then chốt vẫn y nguyên: khi đứng ở giá trị `v`, *giá trị `k - v` đã gặp chưa?*
- **Cách 1, bảng băm:** duyệt cây theo thứ tự bất kỳ (DFS hay BFS đều được), giữ một tập các giá trị đã gặp. Tra trước, thêm sau, nên một nút không bao giờ ghép với chính nó. Cách này **không cần** tính chất BST.
- **Cách 2, tận dụng BST:** duyệt in-order cho ra dãy **đã sắp xếp**, rồi dùng hai con trỏ từ hai đầu như [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167). Vẫn O(n) thời gian và O(n) bộ nhớ (cho mảng). Có thể giảm bộ nhớ xuống O(h) bằng hai bộ lặp BST chạy ngược chiều ([173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173)), nhưng code dài hơn.
- Với n nhỏ và yêu cầu chỉ trả lời có/không, cách bảng băm gọn nhất, nên lời giải của repo chọn cách này.

### Kiến thức cần có trước

- Two Sum với bảng băm ([1. Two Sum](01-mang-va-bang-bam.md#p0001)).
- Duyệt cây bằng ngăn xếp (DFS) hoặc hàng đợi (BFS).
- Tuỳ chọn: duyệt in-order của BST cho dãy tăng ([94. Binary Tree Inorder Traversal](#p0094)) và hai con trỏ trên mảng đã sắp xếp ([167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167)).

### Ý tưởng và sơ đồ

Cây `[5, 3, 6, 2, 4, null, 7]`, `k = 9`, duyệt bằng ngăn xếp (lấy nút trên cùng, đẩy con trái rồi con phải):

```mermaid
flowchart LR
    S["seen = {}"] --> A["Nút 5: cần 4, chưa có<br/>seen = {5}"]
    A --> B["Nút 6: cần 3, chưa có<br/>seen = {5, 6}"]
    B --> C["Nút 7: cần 2, chưa có<br/>seen = {5, 6, 7}"]
    C --> D["Nút 3: cần 6, CÓ"]
    D --> R(["Trả về đúng"])
```

So sánh hai hướng tiếp cận:

```mermaid
flowchart TD
    Q{"Có cần dùng tính chất BST?"} -- "Không" --> H["Duyệt bất kỳ + tập đã gặp<br/>O(n) thời gian, O(n) bộ nhớ"]
    Q -- "Có" --> I["In-order → dãy tăng<br/>rồi hai con trỏ từ hai đầu"]
    I --> J["Hai bộ lặp BST ngược chiều<br/>bộ nhớ chỉ O(h)"]
```

### Các bước giải

1. Tạo tập `seen` rỗng và ngăn xếp chứa gốc.
2. Lấy một nút ra; nếu `k - val` có trong `seen`, trả về đúng.
3. Thêm `val` vào `seen`, đẩy các con khác rỗng vào ngăn xếp.
4. Ngăn xếp rỗng thì trả về sai.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút xét một lần, tra tập trung bình O(1).
- **Bộ nhớ:** O(n) cho tập và ngăn xếp.

### Sau bài này bạn nên biết

- Một bài "mới" thường là bài cũ đặt trên cấu trúc dữ liệu khác: tách phần **duyệt** (lấy lần lượt các giá trị) khỏi phần **logic** (Two Sum).
- **Tra trước, thêm sau** để tránh ghép một phần tử với chính nó.
- Biết khi nào dùng tính chất BST: nó cho thứ tự sắp xếp miễn phí, mở đường cho hai con trỏ và tiết kiệm bộ nhớ.
- Trong C#, `k - val` có thể tràn `int` ở biên; dùng `long` cho an toàn.

### Bài nâng cao gợi ý

- [167. Two Sum II - Input Array Is Sorted](02-hai-con-tro.md#p0167): Two Sum trên mảng đã sắp xếp, nền tảng cho cách hai con trỏ.
- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173): bộ lặp BST, dùng để chạy hai con trỏ trên cây với bộ nhớ O(h).
- [15. 3Sum](02-hai-con-tro.md#p0015): 3Sum, mở rộng Two Sum với sắp xếp và hai con trỏ.
- [230. Kth Smallest Element in a BST](#p0230): thêm một bài tận dụng thứ tự in-order của BST.

### Bài liên quan (cùng tag)

- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [530. Minimum Absolute Difference in BST](#p0530) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [783. Minimum Distance Between BST Nodes](#p0783) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [863. All Nodes Distance K in Binary Tree](#p0863) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [987. Vertical Order Traversal of a Binary Tree](#p0987) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p0654"></a>654. Maximum Binary Tree

**Độ khó:** Trung bình · **Tag:** Array, Divide and Conquer, Stack, Tree, Monotonic Stack, Binary Tree, Cartesian Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0654-maximum-binary-tree/) · **[▶ Xem hoạt hình](../../medium/0654-maximum-binary-tree/animation.html)**

### Bài toán hỏi gì

Dựng một cây từ mảng các số đôi một khác nhau: phần tử lớn nhất làm gốc, đoạn bên trái nó dựng thành cây con trái, đoạn bên phải dựng thành cây con phải, theo cùng quy tắc đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `constructMaximumBinaryTree(nums: int[]) → TreeNode`

```text
nums = [3, 2, 1, 6, 0, 5]
→ [6, 3, 5, null, 2, 0, null, null, 1]

nums = [3, 2, 1]
→ [3, null, 2, null, 1]

nums = [7]
→ [7]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Số lớn nhất là `6` nên làm gốc. Đoạn bên trái `[3, 2, 1]` có `3` lớn nhất, bên phải nó là `2`, rồi đến `1`, nên tạo thành một chuỗi các con phải. Đoạn bên phải `[0, 5]` có gốc `5` với con trái `0`.

### Giới hạn

- `1 ≤ nums.length ≤ 1000`
- `0 ≤ nums[i] ≤ 1000`
- Các số nguyên trong `nums` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** làm đúng như định nghĩa, đệ quy: tìm max, chia đôi, gọi tiếp. Trung bình O(n log n), nhưng với mảng đã sắp xếp thì mỗi lần chỉ bóc được một phần tử, thành O(n²).
- **Đổi góc nhìn:** cây này là **cây Descartes** (Cartesian tree): in-order của nó chính là mảng ban đầu, còn mỗi nút lớn hơn mọi nút trong cây con của nó (tính chất heap). Hỏi: cha của một phần tử `x` là ai? Đó là phần tử **nhỏ hơn** trong hai giá trị "lớn hơn gần nhất bên trái" và "lớn hơn gần nhất bên phải".
- "Phần tử lớn hơn gần nhất" là tín hiệu kinh điển của **ngăn xếp đơn điệu**. Ta giữ ngăn xếp các nút giảm dần từ đáy lên đỉnh, đó chính là **sườn phải** của cây đã dựng cho phần mảng đã đọc.
- Khi đọc `x`: mọi nút nhỏ hơn `x` trên đỉnh phải "chui xuống" dưới `x` vì chúng nằm bên trái `x` và nhỏ hơn nó. Nút bị lấy ra **cuối cùng** (lớn nhất trong số đó) thành con trái của `x`. Nút còn lại trên đỉnh (nếu có) lớn hơn `x`, nên `x` thành con phải của nó.

### Kiến thức cần có trước

- Đệ quy chia để trị trên mảng.
- Ngăn xếp đơn điệu để tìm "phần tử lớn hơn gần nhất" (ví dụ [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084)).
- Duyệt in-order cây nhị phân ([94. Binary Tree Inorder Traversal](#p0094)).

### Ý tưởng và sơ đồ

Mảng `[3, 2, 1, 6, 0, 5]`. Trạng thái ngăn xếp (đáy → đỉnh) sau mỗi bước:

```mermaid
flowchart TD
    A["Đọc 3: ngăn xếp [3]"] --> B["Đọc 2: 2 là con phải của 3<br/>[3, 2]"]
    B --> C["Đọc 1: 1 là con phải của 2<br/>[3, 2, 1]"]
    C --> D["Đọc 6: lấy ra 1, 2, 3<br/>3 thành con trái của 6<br/>[6]"]
    D --> E["Đọc 0: 0 là con phải của 6<br/>[6, 0]"]
    E --> F["Đọc 5: lấy ra 0, 0 là con trái của 5<br/>5 là con phải của 6<br/>[6, 5]"]
    F --> G(["Gốc = đáy ngăn xếp = 6"])
```

Cây kết quả:

```mermaid
flowchart TD
    N6["6"] --> N3["3"]
    N6 --> N5["5"]
    N3 --> X1["(trống)"]
    N3 --> N2["2"]
    N2 --> X2["(trống)"]
    N2 --> N1["1"]
    N5 --> N0["0"]
```

Lưu ý: khi `6` lấy `3` làm con trái, cả chuỗi `3 → 2 → 1` đi theo, vì chúng đã được nối với nhau từ trước.

### Các bước giải

1. Duyệt từng `x`, tạo nút mới.
2. Trong khi đỉnh ngăn xếp nhỏ hơn `x`: lấy ra, nhớ nút vừa lấy (`last`).
3. Gán `last` làm con trái của nút mới.
4. Nếu ngăn xếp còn phần tử, gán nút mới làm con phải của đỉnh.
5. Đẩy nút mới vào; cuối cùng trả về đáy ngăn xếp.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy vào và lấy ra tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp (trường hợp mảng giảm dần).

### Sau bài này bạn nên biết

- Định nghĩa đệ quy "lấy max làm gốc" chính là **cây Descartes**; dựng được trong O(n) bằng ngăn xếp đơn điệu.
- Ngăn xếp đơn điệu không chỉ trả lời "phần tử lớn hơn gần nhất" mà còn lưu được **sườn phải** của một cây đang lớn dần.
- Khi một cách chia để trị có thể suy biến thành O(n²), hãy hỏi: quan hệ cha-con có mô tả được bằng "láng giềng gần nhất" không?

### Bài nâng cao gợi ý

- [998. Maximum Binary Tree II](#p0998): chèn thêm một phần tử vào cuối mảng, chính là một bước của thuật toán ngăn xếp.
- [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084): hình chữ nhật lớn nhất trong biểu đồ cột, ví dụ kinh điển của ngăn xếp đơn điệu.
- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105): dựng cây từ hai cách duyệt, một kiểu dựng cây từ mảng khác.
- [1008. Construct Binary Search Tree from Preorder Traversal](#p1008): dựng BST từ preorder, cũng làm được O(n) bằng ngăn xếp.

### Bài liên quan (cùng tag)

- [1008. Construct Binary Search Tree from Preorder Traversal](#p1008) (Array, Binary Tree, Monotonic Stack, Stack, Tree)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (Array, Binary Tree, Divide and Conquer, Tree)
- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106) (Array, Binary Tree, Divide and Conquer, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Array, Binary Tree, Divide and Conquer, Tree)
- [889. Construct Binary Tree from Preorder and Postorder Traversal](#p0889) (Array, Binary Tree, Divide and Conquer, Tree)
- [1130. Minimum Cost Tree From Leaf Values](07-ngan-xep.md#p1130) (Array, Cartesian Tree, Monotonic Stack, Stack)

---

## <a id="p0655"></a>655. Print Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/print-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0655-print-binary-tree/) · **[▶ Xem hoạt hình](../../medium/0655-print-binary-tree/animation.html)**

### Bài toán hỏi gì

"In" một cây nhị phân ra một lưới chuỗi: mỗi tầng là một hàng, số cột cố định, mỗi nút nằm chính giữa dải cột dành cho cây con của nó, ô trống là chuỗi rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `printTree(root: TreeNode) → string[][]`

```text
root = [1, 2]
→ [["", "1", ""], ["2", "", ""]]

root = [1, 2, 3, null, 4]
→ [["", "", "", "1", "", "", ""],
   ["", "2", "", "", "", "3", ""],
   ["", "", "4", "", "", "", ""]]

root = [5]
→ [["5"]]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, cây có 3 tầng nên lưới có 3 hàng và 7 cột. Gốc `1` nằm giữa ở cột 3; `2` nằm giữa nửa trái ở cột 1, `3` nằm giữa nửa phải ở cột 5. Nút `4` là con phải của `2` nên ở cột 2, ngay bên phải cột của cha nó.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 2¹⁰]`
- `-99 ≤ Node.val ≤ 99`
- Độ sâu của cây nằm trong khoảng `[1, 10]`

### Cách nghĩ

- **Đừng nghĩ theo từng nút trước.** Câu hỏi đầu tiên là: lưới to bao nhiêu? Kích thước chỉ phụ thuộc **chiều cao** `h` (tính theo số cạnh): `h + 1` hàng và `2^(h+1) - 1` cột, đúng bằng số nút của một cây **hoàn hảo** cao `h` xếp theo in-order.
- **Quan sát then chốt:** mỗi nút "sở hữu" một dải cột. Gốc sở hữu cả lưới và đứng ở giữa. Dải của nút được chia đôi cho hai con, mỗi con đứng giữa nửa của mình. Ở hàng `r`, khoảng cách từ cha xuống con theo chiều ngang là `2^(h - r - 1)`, giảm một nửa sau mỗi tầng.
- Vậy chỉ cần **hai lượt**: một lượt tính chiều cao (BFS theo tầng hoặc DFS), một lượt đặt từng nút theo công thức. Không cần dựng cây hoàn hảo thật hay tính dải cột phức tạp.
- Đây là kiểu bài "**tính kích thước trước, điền sau**": khi vị trí phụ thuộc vào một đại lượng toàn cục (chiều cao), hãy tính đại lượng đó trước.

### Kiến thức cần có trước

- Chiều cao cây ([104. Maximum Depth of Binary Tree](#p0104)); lưu ý bài này đo bằng **cạnh** nên lệch 1 so với số tầng.
- Duyệt theo tầng ([102. Binary Tree Level Order Traversal](#p0102)) hoặc DFS bằng ngăn xếp.
- Lũy thừa của 2 và phép dịch bit `1 << x`.

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, null, 4]`: chiều cao `h = 2`, lưới 3 hàng × 7 cột. Gốc ở cột 3.

```mermaid
flowchart TD
    R["1 tại (0, 3)<br/>độ lệch cho con: 2^(2-0-1) = 2"] --> L["2 tại (1, 3-2) = (1, 1)<br/>độ lệch: 2^(2-1-1) = 1"]
    R --> RR["3 tại (1, 3+2) = (1, 5)"]
    L --> LR["4 tại (2, 1+1) = (2, 2)"]
```

Mỗi nút đứng giữa dải cột của mình, dải chia đôi sau mỗi tầng:

```mermaid
flowchart LR
    A["Hàng 0: dải [0..6], giữa = 3"] --> B["Hàng 1: dải [0..2] giữa 1<br/>và [4..6] giữa 5"]
    B --> C["Hàng 2: dải [0..0], [2..2],<br/>[4..4], [6..6]"]
```

Lưới kết quả (ô trống để rỗng): hàng 0 có `1` ở cột 3; hàng 1 có `2` ở cột 1 và `3` ở cột 5; hàng 2 có `4` ở cột 2.

### Các bước giải

1. Tính chiều cao `h` bằng cách đi từng tầng.
2. Tạo lưới `h + 1` hàng, mỗi hàng `2^(h+1) - 1` chuỗi rỗng.
3. Đặt gốc tại `(0, (số cột - 1) / 2)`.
4. Với nút ở `(r, c)`, đặt con trái tại `(r + 1, c - 2^(h-r-1))` và con phải tại `(r + 1, c + 2^(h-r-1))`.
5. Trả về lưới.

### Độ phức tạp

- **Thời gian:** O(h · 2^h), chủ yếu để tạo lưới; việc đặt nút chỉ O(n).
- **Bộ nhớ:** O(h · 2^h) cho chính lưới kết quả.

### Sau bài này bạn nên biết

- Khi vị trí từng phần tử phụ thuộc kích thước toàn cục, tính kích thước trước rồi mới điền.
- Cây hoàn hảo cao `h` có `2^(h+1) - 1` nút; in-order của nó cho đúng thứ tự cột.
- Cẩn thận định nghĩa chiều cao: theo cạnh hay theo số tầng, lệch 1 là lỗi thường gặp.
- Đổi giá trị số sang chuỗi khi điền (`str`, `String`, `ToString`).

### Bài nâng cao gợi ý

- [102. Binary Tree Level Order Traversal](#p0102): duyệt theo tầng, kỹ thuật dùng để tính chiều cao ở đây.
- [662. Maximum Width of Binary Tree](#p0662): cùng ý tưởng đánh số vị trí như cây hoàn hảo.
- [987. Vertical Order Traversal of a Binary Tree](#p0987): gán toạ độ (hàng, cột) cho từng nút rồi gom theo cột.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0662"></a>662. Maximum Width of Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-width-of-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0662-maximum-width-of-binary-tree/) · **[▶ Xem hoạt hình](../../medium/0662-maximum-width-of-binary-tree/animation.html)**

### Bài toán hỏi gì

Độ rộng của một tầng là khoảng cách từ nút trái nhất đến nút phải nhất của tầng đó, **tính cả các vị trí trống ở giữa** như thể cây là cây đầy đủ. Tìm độ rộng lớn nhất trên mọi tầng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `widthOfBinaryTree(root: TreeNode) → int`

```text
root = [1, 3, 2, 5, 3, null, 9]
→ 4

root = [1, 3, 2, 5, null, null, 9, 6, null, 7]
→ 7

root = [1, 3, 2, 5]
→ 2
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng cuối có các nút `5`, `3`, một chỗ trống, rồi `9`. Chỗ trống nằm giữa hai đầu nên vẫn được tính, độ rộng là `4`. Hai tầng trên chỉ rộng 1 và 2.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 3000]`
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Sai lầm thường gặp:** đếm số nút của mỗi tầng. Nhưng các vị trí trống ở giữa cũng được tính, nên cần biết **vị trí** của nút, không chỉ số lượng.
- **Câu hỏi then chốt:** làm sao gán vị trí cho mỗi nút như trong cây đầy đủ? Dùng cách đánh số của **heap**: gốc là 0, con của vị trí `p` là `2p` và `2p + 1`. Khi đó độ rộng tầng = `vị trí cuối - vị trí đầu + 1`.
- BFS theo tầng cho ta nút đầu và nút cuối của mỗi tầng một cách tự nhiên.
- **Cạm bẫy tràn số:** vị trí nhân đôi sau mỗi tầng. Cây có thể sâu tới 3000 tầng dù rất "gầy", nên vị trí có thể lên tới `2^3000`, vượt xa 64 bit; trong JavaScript, số vượt `2^53` còn **mất độ chính xác** một cách im lặng.
- **Cách gỡ:** chỉ có **hiệu** giữa các vị trí trong cùng tầng là quan trọng. Vậy ở mỗi tầng, trừ mọi vị trí cho vị trí đầu tầng trước khi tính con. Vị trí sau khi trừ luôn nhỏ hơn độ rộng tầng, mà đề bảo đảm độ rộng vừa số nguyên 32 bit có dấu. Trong C# vẫn dùng `long` vì `2p + 1` có thể vượt `int` ngay trước lần trừ tiếp theo.

### Kiến thức cần có trước

- Duyệt cây theo tầng (BFS) ([102. Binary Tree Level Order Traversal](#p0102)).
- Đánh số nút kiểu heap: con của `p` là `2p` và `2p + 1` (hoặc `2p + 1`, `2p + 2` nếu đánh từ 0 theo kiểu khác).
- Giới hạn của kiểu số: tràn `int`, độ chính xác của số thực 64 bit.

### Ý tưởng và sơ đồ

Cây `[1, 3, 2, 5, null, null, 9, 6, null, 7]`, vị trí đã chuẩn hoá theo từng tầng:

```mermaid
flowchart TD
    A["Tầng 0: 1@0<br/>độ rộng 1"] --> B["Tầng 1: 3@0, 2@1<br/>độ rộng 2"]
    B --> C["Tầng 2: 5@0, 9@3<br/>độ rộng 4"]
    C --> D["Tầng 3: 6@0, 7@6<br/>độ rộng 7"]
```

Vì sao tầng 3 rộng 7: `5` ở vị trí 0 có con trái `6` ở `2·0 = 0`; `9` ở vị trí 3 có con trái `7` ở `2·3 = 6`. Độ rộng = `6 - 0 + 1 = 7`. Đáp án là 7.

Vòng xử lý một tầng:

```mermaid
flowchart LR
    L["Tầng hiện tại<br/>(nút, vị trí)"] --> F["first = vị trí nút đầu"]
    F --> W["best = max(best, cuối - first + 1)"]
    W --> N["Mỗi nút: p = vị trí - first<br/>con trái 2p, con phải 2p+1"]
    N --> NX["Tầng kế tiếp"]
    NX --> L
```

### Các bước giải

1. Khởi tạo tầng đầu là `(gốc, 0)`, `best = 0`.
2. Với mỗi tầng: `first` = vị trí nút đầu; cập nhật `best` với `cuối - first + 1`.
3. Với mỗi nút `(node, pos)`, đặt `p = pos - first`; thêm con trái ở `2p`, con phải ở `2p + 1`.
4. Lặp đến khi tầng rỗng; trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút xét một lần.
- **Bộ nhớ:** O(w), với w là số nút của tầng đông nhất.

### Sau bài này bạn nên biết

- Đánh số kiểu heap biến "vị trí trong cây đầy đủ" thành số học đơn giản.
- Khi chỉ cần **hiệu**, hãy **chuẩn hoá** (trừ mốc) để số không phình to; đây là cách chống tràn số tổng quát.
- JavaScript không báo lỗi khi số vượt `2^53`, nó chỉ làm tròn: lỗi im lặng nguy hiểm hơn lỗi ném ra.
- Test cần có cây "gầy mà sâu" (một chuỗi dài rồi tách hai nhánh) để bắt lỗi tràn số.

### Bài nâng cao gợi ý

- [958. Check Completeness of a Binary Tree](#p0958): cùng cách đánh số heap, kiểm tra cây có đầy đủ không.
- [199. Binary Tree Right Side View](#p0199): một bài BFS theo tầng, lấy nút cuối mỗi tầng.
- [655. Print Binary Tree](#p0655): đặt nút vào lưới theo vị trí của cây hoàn hảo.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0669"></a>669. Trim a Binary Search Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/trim-a-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0669-trim-a-binary-search-tree/) · **[▶ Xem hoạt hình](../../medium/0669-trim-a-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân tìm kiếm (BST) và đoạn `[low, high]`. Hãy bỏ mọi nút có giá trị nằm ngoài đoạn, giữ nguyên quan hệ cha con tương đối của các nút còn lại, và trả về gốc mới.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `trimBST(root: TreeNode, low: int, high: int) → TreeNode`

```text
root = [1, 0, 2], low = 1, high = 2
→ [1, null, 2]

root = [3, 0, 4, null, 2, null, null, 1], low = 1, high = 3
→ [3, 2, null, 1]

root = [1], low = 1, high = 1
→ [1]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, đoạn cho phép là 1 đến 3 nên phải bỏ nút `0` và nút `4`. Nút `2` vốn nằm dưới `0` được nối thẳng lên làm con trái của `3`, còn `1` vẫn là con trái của `2`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `0 ≤ Node.val ≤ 10⁴`
- Giá trị của các nút trong cây đôi một khác nhau
- `root` được bảo đảm là một cây nhị phân tìm kiếm hợp lệ
- `0 ≤ low ≤ high ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** duyệt cây, gom các giá trị hợp lệ rồi dựng lại BST. Tốn thêm bộ nhớ và làm thay đổi hình dạng cây, trong khi đề muốn giữ cấu trúc.
- **Câu hỏi mấu chốt:** nếu một nút nhỏ hơn `low` thì sao? Theo tính chất BST, **toàn bộ cây con trái** của nó còn nhỏ hơn nữa, nên bị loại hết. Chỉ cây con phải có thể còn sót nút hợp lệ, và cây con phải đó (sau khi cắt) **thế chỗ** nút bị loại. Đối xứng với nút lớn hơn `high`.
- Như vậy ta không cần xét từng nút: một phép so sánh loại được cả một nhánh. Đây là sức mạnh của BST.
- Lời giải đệ quy rất gọn: `trim(node)` trả về `trim(node.right)` nếu node quá nhỏ, `trim(node.left)` nếu quá lớn, còn không thì cắt hai con rồi giữ node.
- Bản lặp trong repo tránh đệ quy sâu: sau khi tìm được gốc nằm trong đoạn, nhánh trái của gốc chỉ có thể vi phạm cận **dưới** (mọi nút ở đó đều nhỏ hơn gốc, mà gốc ≤ `high`), nhánh phải chỉ có thể vi phạm cận **trên**. Vì vậy chỉ cần đi dọc hai "sống" trái và phải.

### Kiến thức cần có trước

- Tính chất BST: trái < nút < phải, áp dụng cho cả cây con ([98. Validate Binary Search Tree](#p0098)).
- Duyệt cây đệ quy và cách "nối lại" con trỏ khi xóa nút.
- Tìm kiếm trên BST ([700. Search in a Binary Search Tree](#p0700)).

### Ý tưởng và sơ đồ

Quyết định tại mỗi nút trong bản đệ quy:

```mermaid
flowchart TD
    N["Xét nút node"] --> Q1{"node rỗng?"}
    Q1 -- "Có" --> R0(["Trả về null"])
    Q1 -- "Không" --> Q2{"node.val < low?"}
    Q2 -- "Có" --> RR["Bỏ node và cả cây con trái<br/>trả về trim(node.right)"]
    Q2 -- "Không" --> Q3{"node.val > high?"}
    Q3 -- "Có" --> RL["Bỏ node và cả cây con phải<br/>trả về trim(node.left)"]
    Q3 -- "Không" --> K["node.left = trim(node.left)<br/>node.right = trim(node.right)<br/>giữ node"]
```

Ví dụ cây `3 (0 (_, 2 (1, _)), 4)` với đoạn `[1, 3]`:

```mermaid
flowchart LR
    A["Gốc 3: trong đoạn, giữ"] --> B["Sống trái: 3.left = 0 < 1<br/>thay bằng 0.right = 2"]
    B --> C["2.left = 1: hợp lệ<br/>đi xuống 1, hết"]
    A --> D["Sống phải: 3.right = 4 > 3<br/>thay bằng 4.left = null"]
    C --> R(["Kết quả: 3, 2, 1"])
    D --> R
```

### Các bước giải

1. Trong khi gốc nằm ngoài đoạn: nếu nhỏ hơn `low` thì đi sang con phải, nếu lớn hơn `high` thì đi sang con trái. Hết nút thì trả về null.
2. Đi dọc con trái từ gốc: khi `node.left` nhỏ hơn `low`, thay nó bằng `node.left.right` và kiểm tra lại; sau đó đi xuống `node.left`.
3. Làm đối xứng với con phải: khi `node.right` lớn hơn `high`, thay bằng `node.right.left`.
4. Trả về gốc.

### Độ phức tạp

- **Thời gian:** O(n) trường hợp xấu nhất, mỗi nút được đi qua tối đa một lần.
- **Bộ nhớ:** O(1) cho bản lặp (bản đệ quy là O(h) do ngăn xếp gọi hàm).

### Sau bài này bạn nên biết

- Với BST, **một phép so sánh có thể loại cả một cây con**; hãy luôn hỏi "nút này sai thì nhánh nào chắc chắn sai theo?".
- Mẫu đệ quy "hàm trả về gốc mới của cây con" giúp việc xóa/nối nút rất tự nhiên: `node.left = f(node.left)`.
- Khi chuyển đệ quy sang vòng lặp, hãy tìm bất biến làm bài toán đơn giản hơn (ở đây: mỗi sống chỉ vi phạm một cận).
- Đừng quên trường hợp mọi nút đều bị loại: trả về null.

### Bài nâng cao gợi ý

- [450. Delete Node in a BST](#p0450): xóa một nút cụ thể, phải xử lý trường hợp nút có hai con.
- [701. Insert into a Binary Search Tree](#p0701): thao tác ngược lại, dùng cùng mẫu "trả về gốc mới".
- [538. Convert BST to Greater Tree](#p0538): thêm một bài biến đổi BST dựa trên thứ tự giá trị.
- [108. Convert Sorted Array to Binary Search Tree](#p0108): dựng BST cân bằng từ mảng đã sắp xếp.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [230. Kth Smallest Element in a BST](#p0230) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [501. Find Mode in Binary Search Tree](#p0501) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p0671"></a>671. Second Minimum Node In a Binary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/second-minimum-node-in-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0671-second-minimum-node-in-a-binary-tree/) · **[▶ Xem hoạt hình](../../easy/0671-second-minimum-node-in-a-binary-tree/animation.html)**

### Bài toán hỏi gì

Một cây nhị phân đặc biệt: mỗi nút có 0 hoặc 2 con, và giá trị của nút cha bằng giá trị nhỏ hơn trong hai con. Tìm giá trị **phân biệt nhỏ thứ hai** trong cây, hoặc trả về `-1` nếu mọi giá trị đều bằng nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findSecondMinimumValue(root: TreeNode) → int`

```text
root = [2, 2, 5, null, null, 5, 7]
→ 5

root = [2, 2, 2]
→ -1

root = [1]
→ -1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Các giá trị phân biệt trong cây là 2, 5 và 7. Nhỏ nhất là 2 nên nhỏ thứ hai là `5`. Ở ví dụ thứ hai, mọi nút đều mang giá trị 2 nên không có giá trị thứ hai, trả về `-1`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 25]`
- `1 ≤ Node.val ≤ 2³¹ - 1`
- `root.val = min(root.left.val, root.right.val)` với mỗi nút trong của cây

### Cách nghĩ

- **Ngây thơ:** duyệt cả cây, gom mọi giá trị vào tập hợp, sắp xếp rồi lấy phần tử thứ hai. Đúng, nhưng bỏ phí tính chất đặc biệt của cây.
- **Quan sát:** cha là min của hai con, nên **gốc là giá trị nhỏ nhất của cả cây**, và đi xuống theo bất kỳ đường nào giá trị cũng **không giảm**.
- Vậy giá trị nhỏ thứ hai là giá trị nhỏ nhất **khác gốc**. Trên mỗi đường đi, khi gặp nút đầu tiên lớn hơn gốc, mọi nút bên dưới nó đều ≥ nó, nên nút này là ứng viên duy nhất của nhánh đó: **không cần đi sâu hơn**.
- Chỉ những nút có giá trị bằng gốc mới cần mở rộng tiếp.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu (DFS), bằng đệ quy hoặc ngăn xếp ([104. Maximum Depth of Binary Tree](#p0104)).
- Ý tưởng **cắt tỉa** (pruning): dừng duyệt một nhánh khi biết chắc nó không thể cho kết quả tốt hơn.

### Ý tưởng và sơ đồ

Với cây `2 (2, 5 (5, 7))`: gốc là 2.

```mermaid
flowchart TD
    R["2 (bằng gốc): mở rộng"] --> A["2 (bằng gốc): lá, không có ứng viên"]
    R --> B["5 > 2: ứng viên, best = 5<br/>dừng, không xuống 5 và 7"]
    B -.-> C["5"]
    B -.-> D["7"]
    A --> E(["Kết quả 5"])
    B --> E
```

Quyết định tại mỗi nút khi duyệt:

```mermaid
flowchart LR
    N["Lấy nút từ ngăn xếp"] --> Q{"val > gốc?"}
    Q -- "Có" --> U["best = min(best, val)<br/>không đẩy con"]
    Q -- "Không (bằng gốc)" --> P["Đẩy hai con vào ngăn xếp"]
```

### Các bước giải

1. Nếu cây rỗng trả về `-1`. Đặt `smallest = root.val`, `best = -1`.
2. Duyệt bằng ngăn xếp. Với mỗi nút, nếu `val > smallest`: cập nhật `best` (khi `best == -1` hoặc `val < best`) và không đẩy con.
3. Ngược lại, đẩy hai con vào ngăn xếp.
4. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n) trường hợp xấu nhất.
- **Bộ nhớ:** O(h) cho ngăn xếp, với h là chiều cao cây.

### Sau bài này bạn nên biết

- Hãy đọc kỹ ràng buộc cấu trúc: "cha là min của con" biến cây thành một **min-heap**, gốc là nhỏ nhất.
- Cắt tỉa dựa trên tính đơn điệu theo đường đi giúp bỏ qua cả nhánh lớn.
- Cẩn thận giá trị biên: giá trị nút có thể là `2^31 - 1`, nên đừng dùng `INT_MAX` làm "chưa có đáp án"; dùng cờ riêng hoặc `-1` như ở đây.

### Bài nâng cao gợi ý

- [230. Kth Smallest Element in a BST](#p0230): tìm phần tử nhỏ thứ k, nhưng dựa trên thứ tự của BST.
- [530. Minimum Absolute Difference in BST](#p0530): thêm một bài khai thác thứ tự giá trị trong cây.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): bài toán "phần tử thứ k" tổng quát, dùng heap hoặc quickselect.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0687"></a>687. Longest Univalue Path

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-univalue-path/) · [Lời giải 4 ngôn ngữ](../../medium/0687-longest-univalue-path/) · **[▶ Xem hoạt hình](../../medium/0687-longest-univalue-path/animation.html)**

### Bài toán hỏi gì

Trong một cây nhị phân, tìm đường đi dài nhất (đếm bằng **số cạnh**) mà mọi nút trên đường có **cùng một giá trị**. Đường đi có thể nằm ở bất kỳ đâu trong cây, không nhất thiết qua gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestUnivaluePath(root: TreeNode) → int`

```text
root = [5, 4, 5, 1, 1, null, 5]
→ 2

root = [1, 4, 5, 4, 4, null, 5]
→ 2

root = []
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Từ gốc `5` đi xuống con phải `5` rồi xuống tiếp con phải `5`, cả ba nút cùng giá trị, đường này có 2 cạnh. Hai lá `1` ở bên trái không nối thành đường cùng giá trị được vì nút giữa chúng là `4`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `-1000 ≤ Node.val ≤ 1000`
- Độ sâu của cây không vượt quá `1000`

### Cách nghĩ

- **Ngây thơ:** từ mỗi nút, thử đi xuống mọi hướng tìm đường cùng giá trị dài nhất qua nút đó. Mỗi nút có thể bị duyệt lại nhiều lần, tệ nhất O(n²).
- **Câu hỏi then chốt:** một đường đi trong cây trông như thế nào? Nó luôn có **một nút cao nhất**, nơi đường "gập" lại: một nhánh đi xuống bên trái, một nhánh đi xuống bên phải (mỗi nhánh có thể rỗng).
- Vậy nếu với mỗi nút ta biết "**cánh tay**" dài nhất đi xuống từ nó qua các nút cùng giá trị, thì đường gập tại nút đó dài `trái + phải`. Đáp án là giá trị lớn nhất trên mọi nút.
- Cánh tay của một nút tính được từ cánh tay của con: con cùng giá trị thì cánh tay qua con là `cánh tay của con + 1`, khác giá trị thì là 0. Đây là **DP trên cây**, tính theo thứ tự hậu tố (con trước, cha sau).
- **Điểm tinh tế:** hàm trả về cho cha `max(trái, phải)`, không phải `trái + phải`, vì đường đi lên tới cha chỉ được đi qua **một** nhánh; một đường không thể rẽ hai ngả rồi còn đi lên.

### Kiến thức cần có trước

- Duyệt cây theo thứ tự sau (post-order), đệ quy ([104. Maximum Depth of Binary Tree](#p0104)).
- Mẫu "hàm trả về một giá trị, đồng thời cập nhật biến toàn cục" như trong [124. Binary Tree Maximum Path Sum](#p0124).

### Ý tưởng và sơ đồ

Cây `[5, 4, 5, 1, 1, null, 5]`. Mỗi nút ghi cánh tay trả về cho cha và giá trị `trái + phải` tại nút đó:

```mermaid
flowchart TD
    A["5 (gốc)<br/>trái 0, phải 2<br/>gập: 2, trả về 2"] --> B["4<br/>hai con là 1, khác giá trị<br/>gập: 0, trả về 0"]
    A --> C["5<br/>phải 1<br/>gập: 1, trả về 1"]
    B --> D["1<br/>trả về 0"]
    B --> E["1<br/>trả về 0"]
    C --> F["5 (lá)<br/>trả về 0"]
```

Đường dài nhất là `5 → 5 → 5` đi xuống bên phải gốc, dài 2 cạnh.

Quy tắc tại mỗi nút:

```mermaid
flowchart TD
    N["Tính arm(left), arm(right)"] --> QL{"Con trái tồn tại<br/>và cùng giá trị?"}
    QL -- "Có" --> L1["left = arm(left) + 1"]
    QL -- "Không" --> L0["left = 0"]
    L1 --> QR{"Con phải tồn tại<br/>và cùng giá trị?"}
    L0 --> QR
    QR -- "Có" --> R1["right = arm(right) + 1"]
    QR -- "Không" --> R0["right = 0"]
    R1 --> U["best = max(best, left + right)"]
    R0 --> U
    U --> RET(["Trả về max(left, right)"])
```

### Các bước giải

1. Viết hàm `arm(node)`: nút rỗng trả về 0.
2. Gọi đệ quy cho hai con.
3. Mỗi bên giữ `arm(con) + 1` nếu con cùng giá trị, ngược lại 0.
4. Cập nhật `best = max(best, left + right)`.
5. Trả về `max(left, right)`. Gọi `arm(root)` và trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy, h là chiều cao cây (O(n) nếu cây là một chuỗi; Python cần nâng giới hạn đệ quy).

### Sau bài này bạn nên biết

- Mẫu **"đường gập tại nút cao nhất"**: mọi bài đường đi dài nhất/lớn nhất trong cây đều tách thành "cánh tay trái + cánh tay phải".
- Phân biệt rõ **giá trị trả về cho cha** (một nhánh) và **giá trị dùng cập nhật đáp án** (hai nhánh).
- Đếm theo **cạnh** hay theo **nút** là nguồn lỗi lệch một phổ biến; ở đây cây một nút cho kết quả 0.

### Bài nâng cao gợi ý

- [543. Diameter of Binary Tree](#p0543): cùng mẫu nhưng không có điều kiện giá trị bằng nhau.
- [124. Binary Tree Maximum Path Sum](#p0124): tổng đường đi lớn nhất, cánh tay âm thì bỏ (lấy 0).
- [979. Distribute Coins in Binary Tree](#p0979): DP hậu tố trên cây, mỗi nút trả về một "dòng chảy" cho cha.
- [337. House Robber III](#p0337): DP trên cây, mỗi nút trả về hai trạng thái.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [337. House Robber III](#p0337) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](#p0543) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [563. Binary Tree Tilt](#p0563) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p0700"></a>700. Search in a Binary Search Tree

**Độ khó:** Dễ · **Tag:** Tree, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/search-in-a-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0700-search-in-a-binary-search-tree/) · **[▶ Xem hoạt hình](../../easy/0700-search-in-a-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân tìm kiếm (BST) và một giá trị. Tìm nút có giá trị đó và trả về nút ấy (kèm cả cây con của nó); nếu không có thì trả về rỗng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `searchBST(root: TreeNode, val: int) → TreeNode`

```text
root = [4, 2, 7, 1, 3], val = 2
→ [2, 1, 3]

root = [4, 2, 7, 1, 3], val = 5
→ []

root = [1], val = 1
→ [1]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Nút có giá trị 2 là con trái của gốc, bên dưới có hai con `1` và `3`, nên trả về cả cây con `[2, 1, 3]`. Ở ví dụ thứ hai, trong cây không có số 5 nên kết quả là rỗng.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 5000]`
- `1 ≤ Node.val ≤ 10⁷`
- `root` là một cây nhị phân tìm kiếm
- `1 ≤ val ≤ 10⁷`

### Cách nghĩ

- **Ngây thơ:** duyệt toàn bộ cây (DFS/BFS) để tìm giá trị: O(n). Cách này đúng với mọi cây nhị phân, nhưng bỏ phí tính chất BST.
- **Câu hỏi then chốt:** tính chất BST cho ta biết gì khi đứng ở một nút? Mọi giá trị bên trái **nhỏ hơn**, mọi giá trị bên phải **lớn hơn**. Vậy chỉ một phép so sánh là biết giá trị cần tìm, nếu có, nằm ở **phía nào**; phía kia bị loại hoàn toàn.
- Đây chính là **tìm kiếm nhị phân trên cây**: mỗi bước loại bỏ cả một cây con. Số bước bằng độ sâu của nút tìm được, tối đa là chiều cao cây.
- Vì mỗi bước chỉ đi xuống **một** nhánh, không cần ngăn xếp hay đệ quy: một vòng lặp với một con trỏ là đủ, bộ nhớ O(1).
- Trả về **chính nút** (không phải bản sao) nên cây con đi kèm tự nhiên.

### Kiến thức cần có trước

- Định nghĩa cây nhị phân tìm kiếm ([98. Validate Binary Search Tree](#p0098)).
- Tìm kiếm nhị phân trên mảng đã sắp xếp ([35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035)): cùng tư duy "loại một nửa".

### Ý tưởng và sơ đồ

Cây `[4, 2, 7, 1, 3]`, tìm giá trị 3:

```mermaid
flowchart TD
    N4["4<br/>3 < 4: sang trái"] --> N2["2<br/>3 > 2: sang phải"]
    N4 -.-> N7["7 (bị loại)"]
    N2 -.-> N1["1 (bị loại)"]
    N2 --> N3(["3: tìm thấy"])
```

Mỗi bước của vòng lặp:

```mermaid
flowchart TD
    S["node = root"] --> Q1{"node rỗng<br/>hoặc node.val == val?"}
    Q1 -- "Có" --> R(["Trả về node"])
    Q1 -- "Không" --> Q2{"val < node.val?"}
    Q2 -- "Có" --> L["node = node.left"] --> Q1
    Q2 -- "Không" --> RR["node = node.right"] --> Q1
```

### Các bước giải

1. Đặt `node = root`.
2. Trong khi `node` khác rỗng và `node.val != val`: nếu `val < node.val` đi sang trái, ngược lại sang phải.
3. Trả về `node` (rỗng nếu đã rơi khỏi cây).

### Độ phức tạp

- **Thời gian:** O(h), h là chiều cao cây: O(log n) nếu cây cân bằng, O(n) nếu cây lệch thành một chuỗi.
- **Bộ nhớ:** O(1) với vòng lặp (đệ quy sẽ tốn O(h)).

### Sau bài này bạn nên biết

- Tính chất BST biến việc tìm kiếm thành **đi một đường từ gốc xuống**; đây là nền cho chèn, xóa, tìm cận trên/cận dưới trong BST.
- Hiệu năng của BST phụ thuộc vào **chiều cao**; cây không cân bằng có thể suy biến thành danh sách liên kết.
- Khi đệ quy chỉ đi xuống một nhánh (đệ quy đuôi), luôn có thể viết lại bằng vòng lặp để tiết kiệm bộ nhớ.

### Bài nâng cao gợi ý

- [701. Insert into a Binary Search Tree](#p0701): đi xuống như khi tìm kiếm, gắn nút mới ở chỗ rơi khỏi cây.
- [450. Delete Node in a BST](#p0450): tìm nút rồi xử lý ba trường hợp số con.
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235): đi xuống cho đến khi hai giá trị tách sang hai phía.
- [230. Kth Smallest Element in a BST](#p0230): dùng thứ tự in-order thay vì đường đi gốc-lá.

### Bài liên quan (cùng tag)

- [95. Unique Binary Search Trees II](#p0095) (Binary Search Tree, Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Binary Search Tree, Binary Tree, Tree)
- [109. Convert Sorted List to Binary Search Tree](#p0109) (Binary Search Tree, Binary Tree, Tree)

---

## <a id="p0701"></a>701. Insert into a Binary Search Tree

**Độ khó:** Trung bình · **Tag:** Tree, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/insert-into-a-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0701-insert-into-a-binary-search-tree/) · **[▶ Xem hoạt hình](../../medium/0701-insert-into-a-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân tìm kiếm (BST) và một giá trị chưa có trong cây. Hãy thêm giá trị đó vào sao cho cây vẫn là BST, rồi trả về gốc. Có nhiều hình dạng cây hợp lệ; lời giải của ta dùng cách chuẩn: giá trị mới trở thành một **lá mới**.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `insertIntoBST(root: TreeNode, val: int) → TreeNode`

```text
root = [4, 2, 7, 1, 3], val = 5
→ [4, 2, 7, 1, 3, 5]

root = [4, 2, 7, 1, 3, null, null, null, null, null, null], val = 5
→ [4, 2, 7, 1, 3, 5]

root = [40, 20, 60, 10, 30, 50, 70], val = 25
→ [40, 20, 60, 10, 30, 50, 70, null, null, 25]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Số 5 lớn hơn gốc `4` nên phải nằm bên phải, lại nhỏ hơn `7` nên nằm bên trái của `7`. Chỗ con trái của `7` đang trống, nên `5` trở thành lá mới ở đó.

### Giới hạn

- Số nút của cây nằm trong khoảng `[0, 10⁴]`
- `-10⁸ ≤ Node.val ≤ 10⁸`
- Các giá trị `Node.val` đôi một khác nhau
- `-10⁸ ≤ val ≤ 10⁸`
- `val` được bảo đảm chưa có trong cây BST ban đầu

### Cách nghĩ

- **Ngây thơ:** gom mọi giá trị ra mảng, thêm giá trị mới, sắp xếp rồi dựng lại BST: O(n log n) và phá bỏ cấu trúc cây cũ. Quá đắt cho một thao tác "chèn một phần tử".
- **Câu hỏi then chốt:** nếu ta **tìm** giá trị này trong cây (như [700. Search in a Binary Search Tree](#p0700)), chuyện gì xảy ra? Vì giá trị chưa có, đường tìm kiếm sẽ "rơi" khỏi cây tại một con trỏ rỗng. Chỗ rơi đó chính là nơi giá trị **đáng lẽ phải nằm**.
- Tại sao gắn lá ở đó là đúng? Trên đường đi xuống, ở mỗi tổ tiên ta đã rẽ đúng phía theo phép so sánh. Vậy nút mới nằm đúng phía của **mọi** tổ tiên, nên tính chất BST được giữ mà không nút cũ nào phải di chuyển.
- Mỗi bước chỉ đi xuống một nhánh, nên một vòng lặp với một con trỏ là đủ, không cần đệ quy.
- Còn các cây hợp lệ khác (ví dụ đưa giá trị mới lên làm gốc rồi xếp lại)? Chúng đúng nhưng phải sửa nhiều con trỏ hơn. Chèn vào lá là cách đơn giản và là cách các cấu trúc BST thực tế vẫn làm trước khi cân bằng lại.

### Kiến thức cần có trước

- Định nghĩa BST và kiểm tra BST ([98. Validate Binary Search Tree](#p0098)).
- Tìm kiếm trong BST: đi một đường từ gốc xuống ([700. Search in a Binary Search Tree](#p0700)).

### Ý tưởng và sơ đồ

Cây `[4, 2, 7, 1, 3]`, chèn 5: đi xuống như khi tìm 5, rơi khỏi cây ở con trái của 7.

```mermaid
flowchart TD
    N4["4<br/>5 > 4: sang phải"] --> N7["7<br/>5 < 7: sang trái"]
    N4 -.-> N2["2 (không cần xét)"]
    N7 --> NEW(["con trái của 7 đang rỗng<br/>gắn lá mới 5 tại đây"])
    N7 -.-> R7["con phải của 7"]
```

Vòng lặp ở mỗi nút:

```mermaid
flowchart TD
    S{"root rỗng?"} -- "Có" --> RET0(["Trả về nút mới"])
    S -- "Không" --> C["node = root"] --> Q{"val < node.val?"}
    Q -- "Có" --> QL{"node.left rỗng?"}
    Q -- "Không" --> QR{"node.right rỗng?"}
    QL -- "Có" --> AL(["node.left = nút mới<br/>trả về root"])
    QL -- "Không" --> ML["node = node.left"] --> Q
    QR -- "Có" --> AR(["node.right = nút mới<br/>trả về root"])
    QR -- "Không" --> MR["node = node.right"] --> Q
```

Lưu ý: ta trả về **gốc cũ**, không phải nút mới; chỉ khi cây rỗng thì nút mới mới là gốc.

### Các bước giải

1. Tạo nút mới chứa `val`. Nếu cây rỗng, trả về nút đó.
2. Bắt đầu từ gốc. Nếu `val` nhỏ hơn giá trị nút hiện tại, định sang trái; ngược lại sang phải.
3. Nếu con ở phía định đi đang rỗng, gắn nút mới vào đó và trả về gốc.
4. Nếu không, đi xuống con đó và lặp lại bước 2.

### Độ phức tạp

- **Thời gian:** O(h), h là chiều cao cây: O(log n) khi cây cân bằng, O(n) khi cây lệch thành chuỗi.
- **Bộ nhớ:** O(1) với vòng lặp (bản đệ quy tốn O(h) ngăn xếp).

### Sau bài này bạn nên biết

- **Chèn = tìm kiếm thất bại + gắn lá.** Mẫu "đi xuống đến chỗ rơi khỏi cây" là nền của chèn, tìm cận dưới/cận trên trong BST.
- Khi bài nói "có nhiều đáp án hợp lệ", hãy chọn cách thay đổi ít nhất; ở đây chỉ một con trỏ bị sửa.
- Chèn liên tục các giá trị tăng dần sẽ tạo ra một chuỗi, làm mọi thao tác thành O(n). Đó là lý do cây cân bằng (AVL, đỏ đen) tồn tại.
- Nhớ trường hợp cây rỗng: quên nó là lỗi phổ biến nhất của bài này.

### Bài nâng cao gợi ý

- [450. Delete Node in a BST](#p0450): thao tác ngược lại, khó hơn vì nút bị xóa có thể có hai con.
- [108. Convert Sorted Array to Binary Search Tree](#p0108): dựng BST cân bằng từ mảng đã sắp xếp, tránh trường hợp cây suy biến.
- [1382. Balance a Binary Search Tree](#p1382): cân bằng lại một BST đã lệch bằng duyệt in-order rồi dựng lại.
- [98. Validate Binary Search Tree](#p0098): kiểm tra lại rằng cây sau khi chèn vẫn là BST hợp lệ.

### Bài liên quan (cùng tag)

- [95. Unique Binary Search Trees II](#p0095) (Binary Search Tree, Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Binary Search Tree, Binary Tree, Tree)
- [109. Convert Sorted List to Binary Search Tree](#p0109) (Binary Search Tree, Binary Tree, Tree)

---

## <a id="p0783"></a>783. Minimum Distance Between BST Nodes

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-distance-between-bst-nodes/) · [Lời giải 4 ngôn ngữ](../../easy/0783-minimum-distance-between-bst-nodes/) · **[▶ Xem hoạt hình](../../easy/0783-minimum-distance-between-bst-nodes/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân tìm kiếm có ít nhất hai nút. Tìm hiệu nhỏ nhất giữa giá trị của hai nút khác nhau bất kỳ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minDiffInBST(root: TreeNode) → int`

```text
root = [4, 2, 6, 1, 3]
→ 1

root = [1, 0, 48, null, null, 12, 49]
→ 1

root = [1, null, 3]
→ 2
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây chứa các giá trị 1, 2, 3, 4, 6. Các cặp như `(1, 2)`, `(2, 3)` hay `(3, 4)` đều chênh nhau đúng 1, và không có hai nút nào bằng nhau, nên hiệu nhỏ nhất là `1`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[2, 100]`
- `0 ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** lấy mọi giá trị, so sánh mọi cặp: O(n²). Hoặc gom giá trị rồi sắp xếp: O(n log n). Cả hai đều bỏ phí tính chất BST.
- **Quan sát:** trong một dãy **đã sắp xếp**, cặp có hiệu nhỏ nhất luôn là **hai phần tử kề nhau**. (Nếu `a < b < c` thì `c - a` lớn hơn cả `b - a` và `c - b`.)
- **Câu hỏi then chốt:** làm sao có dãy sắp xếp từ BST mà không cần sắp xếp? **Duyệt trung thứ tự** (trái, gốc, phải) của BST cho ra các giá trị theo thứ tự tăng dần.
- Vậy chỉ cần duyệt trung thứ tự, nhớ giá trị vừa thăm trước đó, và so sánh với giá trị hiện tại. Không cần lưu cả dãy.
- Bài này giống hệt [530. Minimum Absolute Difference in BST](#p0530).

### Kiến thức cần có trước

- Định nghĩa BST ([98. Validate Binary Search Tree](#p0098)).
- Duyệt trung thứ tự, cả đệ quy lẫn dùng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094)).

### Ý tưởng và sơ đồ

Cây `[4, 2, 6, 1, 3]`:

```mermaid
flowchart TD
    N4["4"] --> N2["2"]
    N4 --> N6["6"]
    N2 --> N1["1"]
    N2 --> N3["3"]
```

Thứ tự thăm trung thứ tự và hiệu với giá trị trước đó:

```mermaid
flowchart LR
    V1["1<br/>(chưa có trước)"] --> V2["2<br/>hiệu 1"]
    V2 --> V3["3<br/>hiệu 1"]
    V3 --> V4["4<br/>hiệu 1"]
    V4 --> V6["6<br/>hiệu 2"]
    V6 --> R(["Nhỏ nhất: 1"])
```

Duyệt bằng ngăn xếp: đi xuống trái hết mức và đẩy các nút vào ngăn xếp; lấy nút trên đỉnh ra để "thăm"; rồi chuyển sang cây con phải của nó.

### Các bước giải

1. Khởi tạo `best = vô cùng`, `prev = rỗng`, ngăn xếp rỗng, `node = root`.
2. Khi ngăn xếp còn phần tử hoặc `node` khác rỗng: đẩy `node` và đi sang trái cho tới khi rỗng.
3. Lấy một nút ra; nếu có `prev` thì cập nhật `best = min(best, node.val - prev)`; đặt `prev = node.val`.
4. Chuyển `node` sang con phải và lặp lại.
5. Trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy và lấy ra một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, h là chiều cao cây.

### Sau bài này bạn nên biết

- **BST + duyệt trung thứ tự = dãy đã sắp xếp miễn phí.** Rất nhiều bài BST quy về "xử lý dãy tăng dần".
- "Hiệu nhỏ nhất" trên dãy sắp xếp chỉ cần xét các cặp kề nhau.
- Hiệu luôn không âm vì giá trị sau lớn hơn giá trị trước, không cần lấy trị tuyệt đối.

### Bài nâng cao gợi ý

- [530. Minimum Absolute Difference in BST](#p0530): cùng bài, luyện lại bằng đệ quy.
- [230. Kth Smallest Element in a BST](#p0230): dừng duyệt trung thứ tự ở phần tử thứ k.
- [501. Find Mode in Binary Search Tree](#p0501): đếm các giá trị bằng nhau liên tiếp trong dãy trung thứ tự.

### Bài liên quan (cùng tag)

- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [530. Minimum Absolute Difference in BST](#p0530) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [653. Two Sum IV - Input is a BST](#p0653) (Binary Search Tree, Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0814"></a>814. Binary Tree Pruning

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-pruning/) · [Lời giải 4 ngôn ngữ](../../medium/0814-binary-tree-pruning/) · **[▶ Xem hoạt hình](../../medium/0814-binary-tree-pruning/animation.html)**

### Bài toán hỏi gì

Mỗi nút của cây nhị phân mang giá trị 0 hoặc 1. Hãy cắt bỏ mọi cây con không chứa số 1 nào và trả về cây còn lại (có thể là cây rỗng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pruneTree(root: TreeNode) → TreeNode`

```text
root = [1, null, 0, 0, 1]
→ [1, null, 0, null, 1]

root = [1, 0, 1, 0, 0, 0, 1]
→ [1, null, 1, null, 1]

root = [1, 1, 0, 1, 1, 0, 1, 0]
→ [1, 1, 0, 1, 1, null, 1]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Con phải của gốc mang giá trị 0 và có hai con là 0 và 1. Con trái là lá mang số 0, không chứa số 1 nào nên bị cắt. Nút 0 ở giữa vẫn được giữ vì bên dưới nó còn một nút 1.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 200]`
- `Node.val` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, duyệt cả cây con của nó để hỏi "bên dưới có số 1 không?", rồi mới quyết định giữ hay bỏ. Mỗi lần hỏi tốn O(kích thước cây con), tổng cộng có thể lên O(n²) với cây dạng chuỗi.
- **Câu hỏi then chốt:** số phận của một nút phụ thuộc vào **toàn bộ cây con** của nó. Thông tin nào phụ thuộc vào cây con thì nên tính **từ dưới lên**: xử lý hai con trước, rồi mới xét cha. Đó chính là duyệt **hậu thứ tự** (post-order).
- Sau khi hai con đã được tỉa xong, câu hỏi về nút hiện tại trở nên cục bộ: nếu nó mang 0 và cả hai con đều đã biến mất, thì bên dưới nó chắc chắn không có số 1, nên nó cũng biến mất. Không cần nhìn sâu hơn.
- **Mẹo cài đặt:** cho hàm đệ quy **trả về gốc mới** của cây con (hoặc null). Cha chỉ việc gán `left = prune(left)`, `right = prune(right)`; không cần theo dõi con trỏ cha hay xoá nút thủ công.

### Kiến thức cần có trước

- Cấu trúc cây nhị phân và đệ quy trên cây, như trong [104. Maximum Depth of Binary Tree](#p0104).
- Ba kiểu duyệt DFS (tiền, trung, hậu thứ tự) và khi nào dùng kiểu nào, xem [145. Binary Tree Postorder Traversal](#p0145).

### Ý tưởng và sơ đồ

Ví dụ cây `[1, 0, 1, 0, 0, 0, 1]`: các lá 0 bị cắt trước, sau đó nút 0 ở nhánh trái trở thành lá và bị cắt theo.

```mermaid
flowchart TD
    A["1 (gốc)"] --> B["0"]
    A --> C["1"]
    B --> D["0: lá 0, cắt"]
    B --> E["0: lá 0, cắt"]
    C --> F["0: lá 0, cắt"]
    C --> G["1: giữ"]
    B -.-> X["Sau khi hai con bị cắt,<br/>B thành lá 0, cắt nốt"]
```

Kết quả còn lại là `[1, null, 1, null, 1]`. Quyết định tại mỗi nút, sau khi đã tỉa xong hai con:

```mermaid
flowchart TD
    N["prune(node)"] --> Q0{"node rỗng?"}
    Q0 -- "Có" --> R0(["trả về null"])
    Q0 -- "Không" --> L["left = prune(left)<br/>right = prune(right)"]
    L --> Q{"val = 0 và<br/>hai con đều null?"}
    Q -- "Có" --> R1(["trả về null"])
    Q -- "Không" --> R2(["trả về node"])
```

### Các bước giải

1. Nếu nút rỗng, trả về null.
2. Gán lại con trái bằng kết quả tỉa con trái, con phải bằng kết quả tỉa con phải.
3. Nếu giá trị nút là 0 và cả hai con giờ đều null, trả về null.
4. Ngược lại trả về chính nút đó.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm đúng một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy, với h là chiều cao cây (tệ nhất bằng n).

### Sau bài này bạn nên biết

- Khi quyết định ở một nút cần biết điều gì đó về **cả cây con**, hãy dùng hậu thứ tự: con trước, cha sau.
- Mẫu **"hàm trả về gốc mới"** (`node.left = f(node.left)`) là cách gọn nhất để xoá hoặc thay nút trong cây, dùng lại ở nhiều bài cắt tỉa, chèn, xoá trên BST.
- Thứ tự quan trọng: nếu kiểm tra nút trước khi tỉa con (tiền thứ tự), một nút 0 có con toàn 0 sẽ bị giữ lại sai.

### Bài nâng cao gợi ý

- [1325. Delete Leaves With a Given Value](#p1325): cùng mẫu hậu thứ tự, lá bị xoá có thể làm cha trở thành lá mới.
- [669. Trim a Binary Search Tree](#p0669): tỉa cây theo khoảng giá trị, tận dụng tính chất BST để bỏ cả nhánh.
- [450. Delete Node in a BST](#p0450): luyện mẫu "trả về gốc mới" khi xoá một nút bất kỳ.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0863"></a>863. All Nodes Distance K in Binary Tree

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0863-all-nodes-distance-k-in-binary-tree/) · **[▶ Xem hoạt hình](../../medium/0863-all-nodes-distance-k-in-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân (giá trị các nút khác nhau), một nút `target` trong cây và số `k`. Liệt kê giá trị của mọi nút cách `target` đúng `k` cạnh, theo thứ tự bất kỳ.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `distanceK(root: TreeNode, target: TreeNode, k: int) → int[]`

```text
root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], target = 5, k = 2
→ [7, 4, 1]

root = [1], target = 1, k = 3
→ []

root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], target = 5, k = 0
→ [5]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Các nút được ghi bằng giá trị của chúng.
- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Từ nút 5 đi xuống qua nút 2 thì tới 7 và 4 sau 2 cạnh. Đi ngược lên nút cha 3 rồi sang nhánh kia thì tới nút 1, cũng sau 2 cạnh. Vậy kết quả là `[7, 4, 1]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 500]`
- `0 ≤ Node.val ≤ 500`
- Các giá trị `Node.val` đôi một khác nhau
- `target` là giá trị của một nút trong cây
- `0 ≤ k ≤ 1000`

### Cách nghĩ

- **Khó khăn:** đi xuống từ `target` thì dễ, nhưng các nút ở khoảng cách `k` còn có thể nằm "phía trên": đi lên tổ tiên rồi rẽ xuống một nhánh khác. Mà nút cây chỉ biết con, không biết cha.
- Một cách là đệ quy phức tạp: tính khoảng cách từ mỗi tổ tiên tới `target`, rồi đi xuống nhánh còn lại với `k - khoảng cách`. Đúng nhưng dễ sai chi tiết.
- **Câu hỏi then chốt:** nếu nút biết cả cha của nó thì sao? Khi đó cây chỉ là một **đồ thị vô hướng**, mỗi nút có tối đa ba hàng xóm: trái, phải, cha. Và "mọi đỉnh cách đúng `k` bước" trong đồ thị không trọng số chính là **BFS theo tầng** dừng sau `k` tầng.
- Vậy chia làm hai pha: (1) một lần duyệt để ghi `parent` cho mọi nút; (2) BFS từ `target` với tập `seen` để không đi ngược lại.

### Kiến thức cần có trước

- Duyệt cây bằng ngăn xếp hoặc đệ quy: [94. Binary Tree Inorder Traversal](#p0094), [144. Binary Tree Preorder Traversal](#p0144).
- BFS theo tầng: [102. Binary Tree Level Order Traversal](#p0102).
- Bảng băm với khóa là đối tượng (tham chiếu nút): [236. Lowest Common Ancestor of a Binary Tree](#p0236).

### Ý tưởng và sơ đồ

Biến cây thành đồ thị:

```mermaid
flowchart TD
    A["Duyệt cây, ghi parent[con] = nút"] --> B["Mỗi nút có 3 hàng xóm:<br/>left, right, parent"]
    B --> C["BFS từ target<br/>frontier = [target], seen = {target}"]
    C --> D{"Đã đi đủ k tầng?"}
    D -- "Chưa" --> E["Tầng mới = các hàng xóm<br/>chưa thấy của frontier"] --> D
    D -- "Rồi" --> R(["Trả về giá trị trong frontier"])
```

Dò vết với cây mẫu (gốc 3; 5 và 1 là con của 3; 6, 2 là con của 5; 0, 8 là con của 1; 7, 4 là con của 2), `target = 5`, `k = 2`:

```mermaid
flowchart LR
    T0["Tầng 0: {5}"] --> T1["Tầng 1: {6, 2, 3}<br/>hai con và cha"]
    T1 --> T2["Tầng 2: {7, 4, 1}<br/>con của 2 và con kia của 3"]
    T2 --> R(["Kết quả [7, 4, 1]"])
```

Nút 1 được tìm thấy nhờ cạnh đi lên `5 → 3`; đó chính là phần mà cách đi xuống thuần túy bỏ sót.

### Các bước giải

1. Duyệt cây bằng ngăn xếp, ghi `parent[child] = node` (`parent[root] = null`).
2. Khởi tạo `frontier = [target]`, `seen = {target}`.
3. Lặp `k` lần: tầng mới gồm mọi hàng xóm `left`, `right`, `parent` chưa thấy của các nút trong `frontier`; đánh dấu đã thấy.
4. Trả về giá trị các nút còn lại trong `frontier` (rỗng nếu BFS cạn trước).

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được xét một lần ở mỗi pha.
- **Bộ nhớ:** O(n) cho bảng cha, tập `seen` và hàng đợi.

### Sau bài này bạn nên biết

- Khi cần đi "lên" trong cây, thêm **con trỏ cha** bằng bảng băm là cách đơn giản nhất; cây trở thành đồ thị vô hướng.
- "Đúng khoảng cách `k`" trong đồ thị không trọng số là BFS theo tầng, nhớ dùng `seen` để không quay lui.
- Dùng tham chiếu nút làm khóa (C# cần `ReferenceEqualityComparer` cho chắc chắn), không dùng giá trị nếu đề không đảm bảo khác nhau.

### Bài nâng cao gợi ý

- [2385. Amount of Time for Binary Tree to Be Infected](#p2385): cùng kỹ thuật cha + BFS, hỏi số tầng tối đa.
- [236. Lowest Common Ancestor of a Binary Tree](#p0236): lời giải trong repo cũng dựng bảng cha để đi lên.
- [2096. Step-By-Step Directions From a Binary Tree Node to Another](#p2096): đường đi giữa hai nút phải đi lên tới tổ tiên chung rồi đi xuống.

### Bài liên quan (cùng tag)

- [653. Two Sum IV - Input is a BST](#p0653) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [987. Vertical Order Traversal of a Binary Tree](#p0987) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [1261. Find Elements in a Contaminated Binary Tree](#p1261) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [2385. Amount of Time for Binary Tree to Be Infected](#p2385) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p0865"></a>865. Smallest Subtree with all the Deepest Nodes

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-subtree-with-all-the-deepest-nodes/) · [Lời giải 4 ngôn ngữ](../../medium/0865-smallest-subtree-with-all-the-deepest-nodes/) · **[▶ Xem hoạt hình](../../medium/0865-smallest-subtree-with-all-the-deepest-nodes/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân, trả về gốc của cây con nhỏ nhất chứa **tất cả** các nút ở độ sâu lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subtreeWithAllDeepest(root: TreeNode) → TreeNode`

```text
root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]
→ [2, 7, 4]

root = [1]
→ [1]

root = [0, 1, 3, null, 2]
→ [2]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Hai nút sâu nhất là 7 và 4, cùng ở độ sâu 3. Cả hai là con của nút 2, nên cây con gốc 2 là cây con nhỏ nhất chứa đủ chúng; cây con gốc 5 hay gốc 3 cũng chứa nhưng lớn hơn.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 500]`
- `0 ≤ Node.val ≤ 500`
- Các giá trị của các nút trong cây đôi một khác nhau

### Cách nghĩ

- **Hai bước tách rời:** trước hết BFS tìm mọi nút sâu nhất, sau đó tìm tổ tiên chung thấp nhất (LCA) của cả nhóm đó. Làm được, nhưng phải giữ danh sách, bảng cha, và LCA của nhiều nút.
- **Câu hỏi then chốt:** một nút cần biết gì từ hai con để tự trả lời câu hỏi cho cây con của mình? Chỉ hai thứ: **chiều cao** của mỗi cây con, và **đáp án bên trong** mỗi cây con. Đó là dấu hiệu của **DP trên cây** bằng duyệt hậu thứ tự.
- Tại nút có chiều cao trái `lh`, phải `rh`:
  - `lh > rh`: mọi nút sâu nhất đều ở bên trái, đáp án là đáp án của cây con trái.
  - `rh > lh`: đối xứng.
  - `lh == rh`: nút sâu nhất có ở cả hai phía (hoặc nút là lá), nên chính nút này là cây con nhỏ nhất chứa chúng.
- Chiều cao trả lên là `max(lh, rh) + 1`. Một lần duyệt, không cần danh sách hay bảng cha.

### Kiến thức cần có trước

- Chiều cao cây bằng đệ quy: [104. Maximum Depth of Binary Tree](#p0104).
- Duyệt hậu thứ tự và trả nhiều giá trị từ đệ quy: [110. Balanced Binary Tree](#p0110).
- Tổ tiên chung thấp nhất: [236. Lowest Common Ancestor of a Binary Tree](#p0236).

### Ý tưởng và sơ đồ

Quy tắc gộp tại mỗi nút:

```mermaid
flowchart TD
    N["dfs(node) gọi dfs(trái), dfs(phải)<br/>nhận (lh, lsub), (rh, rsub)"] --> Q{"So sánh lh và rh"}
    Q -- "lh > rh" --> L(["Trả (lh + 1, lsub)"])
    Q -- "rh > lh" --> R(["Trả (rh + 1, rsub)"])
    Q -- "bằng nhau" --> M(["Trả (lh + 1, node)"])
```

Dò vết trên cây mẫu (gốc 3; con 5 và 1; 5 có con 6, 2; 1 có con 0, 8; 2 có con 7, 4). Các nút sâu nhất là 7 và 4:

```mermaid
flowchart TD
    A["7, 4: lá, trả (1, chính nó)"] --> B["Nút 2: 1 = 1<br/>trả (2, nút 2)"]
    C["Nút 6: lá, trả (1, 6)"] --> D["Nút 5: trái 1 < phải 2<br/>trả (3, nút 2)"]
    B --> D
    E["Nút 1: 0 và 8 cao bằng nhau<br/>trả (2, nút 1)"] --> F["Nút 3: trái 3 > phải 2<br/>trả (4, nút 2)"]
    D --> F
    F --> R(["Đáp án: cây con gốc 2"])
```

### Các bước giải

1. Định nghĩa `dfs(node)` trả về `(chiều cao, cây con đáp án)`, với `dfs(null) = (0, null)`.
2. Gọi đệ quy cho hai con.
3. Bên nào cao hơn thì trả đáp án của bên đó, chiều cao cộng 1; bằng nhau thì trả chính nút.
4. Đáp án là cây con mà `dfs(root)` trả về.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy, `h` là chiều cao cây (tối đa 500 nút nên an toàn).

### Sau bài này bạn nên biết

- Mẫu **DP trên cây**: mỗi lời gọi trả về một bộ thông tin đủ để cha tự tính, thay vì nhiều lần duyệt rời rạc.
- "LCA của các nút sâu nhất" không cần tìm các nút đó trước: so sánh chiều cao hai bên là đủ chỉ hướng.
- Trả về tuple/mảng từ đệ quy là bình thường; trong C# có thể dùng tuple có tên `(int height, TreeNode sub)`.

### Bài nâng cao gợi ý

- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123): cùng một bài với cách phát biểu khác.
- [543. Diameter of Binary Tree](#p0543): DP trên cây kết hợp chiều cao hai bên.
- [236. Lowest Common Ancestor of a Binary Tree](#p0236): LCA cho hai nút bất kỳ.

### Bài liên quan (cùng tag)

- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123) (Binary Lifting, Binary Tree, Breadth-First Search, DP on Trees, Depth-First Search, Hash Table, Lowest Common Ancestor, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [236. Lowest Common Ancestor of a Binary Tree](#p0236) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Hash Table, Tree)
- [653. Two Sum IV - Input is a BST](#p0653) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [863. All Nodes Distance K in Binary Tree](#p0863) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p0872"></a>872. Leaf-Similar Trees

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/leaf-similar-trees/) · [Lời giải 4 ngôn ngữ](../../easy/0872-leaf-similar-trees/) · **[▶ Xem hoạt hình](../../easy/0872-leaf-similar-trees/animation.html)**

### Bài toán hỏi gì

Đọc các lá của một cây nhị phân từ trái sang phải ta được một dãy giá trị. Hai cây gọi là "giống lá" nếu hai dãy này bằng nhau. Hãy kiểm tra hai cây cho trước có giống lá không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `leafSimilar(root1: TreeNode, root2: TreeNode) → bool`

```text
root1 = [3, 5, 1, 6, 2, 9, 8, null, null, 7, 4]
root2 = [3, 5, 1, 6, 7, 4, 2, null, null, null, null, null, null, 9, 8]
→ true

root1 = [1, 2, 3], root2 = [1, 3, 2]
→ false

root1 = [1], root2 = [1]
→ true
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Đọc các lá từ trái sang phải, cả hai cây đều cho dãy `6, 7, 4, 9, 8`. Hình dạng bên trong của chúng khác nhau, nhưng đề chỉ so dãy lá nên trả về `true`.

### Giới hạn

- Số nút của mỗi cây nằm trong khoảng `[1, 200]`
- Giá trị các nút của cả hai cây nằm trong khoảng `[0, 200]`

### Cách nghĩ

- Bài không quan tâm hình dạng cây, chỉ quan tâm **thứ tự các lá**. Vậy câu hỏi là: *duyệt kiểu nào thì gặp lá theo đúng thứ tự trái sang phải?*
- Mọi phép duyệt theo chiều sâu (DFS) đi **nhánh trái trước nhánh phải** (tiền thứ tự, trung thứ tự hay hậu thứ tự đều được) sẽ gặp các lá đúng theo thứ tự đó, vì mọi lá của cây con trái nằm bên trái mọi lá của cây con phải.
- Vậy: thu dãy lá của từng cây rồi so sánh hai danh sách. Không cần gì phức tạp hơn.
- Với DFS bằng ngăn xếp, chú ý **đẩy con phải trước, con trái sau**, để con trái được lấy ra trước.

### Kiến thức cần có trước

- Cây nhị phân, định nghĩa lá (nút không có con).
- DFS đệ quy hoặc bằng ngăn xếp, xem [94. Binary Tree Inorder Traversal](#p0094) và [144. Binary Tree Preorder Traversal](#p0144).

### Ý tưởng và sơ đồ

Ví dụ một cây nhỏ: gốc 3, con trái 5 (có hai con 6, 2), con phải 1 (có hai con 9, 8). Dãy lá là `6, 2, 9, 8`.

```mermaid
flowchart TD
    N3["3"] --> N5["5"]
    N3 --> N1["1"]
    N5 --> N6(["lá 6"])
    N5 --> N2(["lá 2"])
    N1 --> N9(["lá 9"])
    N1 --> N8(["lá 8"])
```

Quy trình với ngăn xếp:

```mermaid
flowchart TD
    S["stack = [root]"] --> Q{"stack rỗng?"}
    Q -- "Có" --> R(["Trả về danh sách lá"])
    Q -- "Không" --> P["Lấy node ra"]
    P --> L{"node không có con?"}
    L -- "Có" --> A["Thêm node.val vào danh sách"] --> Q
    L -- "Không" --> PUSH["Đẩy con phải, rồi con trái"] --> Q
```

### Các bước giải

1. Viết hàm `leaves(root)` trả về danh sách giá trị lá theo DFS trái trước.
2. Gọi hàm cho cả hai cây.
3. Trả về hai danh sách có bằng nhau không.

### Độ phức tạp

- **Thời gian:** O(n1 + n2), mỗi nút thăm một lần.
- **Bộ nhớ:** O(n1 + n2) cho danh sách lá và ngăn xếp.

### Sau bài này bạn nên biết

- Mọi DFS "trái trước" đều cho lá theo thứ tự trái sang phải; chọn kiểu duyệt nào tiện nhất.
- Với ngăn xếp, thứ tự đẩy ngược với thứ tự muốn lấy ra.
- Nâng cao: có thể so sánh **từng lá một** bằng hai bộ sinh (generator/iterator) chạy song song, dừng sớm ngay khi khác nhau và không cần lưu cả danh sách.

### Bài nâng cao gợi ý

- [100. Same Tree](#p0100): so sánh hai cây theo cả cấu trúc lẫn giá trị.
- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173): iterator trên cây, nền tảng cho cách so sánh lá "lười" từng phần tử.
- [951. Flip Equivalent Binary Trees](#p0951): so sánh hai cây khi được phép đảo con trái/phải.
- [257. Binary Tree Paths](#p0257): một bài khác chỉ quan tâm tới đường đi xuống các lá.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0889"></a>889. Construct Binary Tree from Preorder and Postorder Traversal

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Divide and Conquer, Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/) · [Lời giải 4 ngôn ngữ](../../medium/0889-construct-binary-tree-from-preorder-and-postorder-traversal/) · **[▶ Xem hoạt hình](../../medium/0889-construct-binary-tree-from-preorder-and-postorder-traversal/animation.html)**

### Bài toán hỏi gì

Cho thứ tự duyệt **trước** (preorder) và duyệt **sau** (postorder) của một cây nhị phân có các giá trị đôi một khác nhau. Hãy dựng lại một cây có đúng hai thứ tự duyệt đó. Nếu có nhiều cây thỏa mãn, trả về cây nào cũng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `constructFromPrePost(preorder: int[], postorder: int[]) → TreeNode`

```text
preorder = [1, 2, 4, 5, 3, 6, 7], postorder = [4, 5, 2, 6, 7, 3, 1]
→ [1, 2, 3, 4, 5, 6, 7]

preorder = [1], postorder = [1]
→ [1]

preorder = [1, 2], postorder = [2, 1]
→ [1, 2]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Cây có gốc 1, bên trái là nút 2 với hai con 4 và 5, bên phải là nút 3 với hai con 6 và 7. Duyệt trước (gốc, trái, phải) cho `1, 2, 4, 5, 3, 6, 7`; duyệt sau (trái, phải, gốc) cho `4, 5, 2, 6, 7, 3, 1`, khớp cả hai dãy đã cho.

### Giới hạn

- `1 ≤ preorder.length ≤ 30`
- `1 ≤ preorder[i] ≤ preorder.length`
- Các giá trị trong `preorder` đôi một khác nhau
- `postorder.length = preorder.length`
- `1 ≤ postorder[i] ≤ postorder.length`
- Các giá trị trong `postorder` đôi một khác nhau
- Đảm bảo `preorder` và `postorder` là thứ tự duyệt trước và duyệt sau của cùng một cây nhị phân

### Cách nghĩ

- **Nhắc lại [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) và [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106):** ở đó ta có thêm thứ tự duyệt giữa (inorder), và vị trí của gốc trong inorder cho biết ngay cây con trái dài bao nhiêu. Ở bài này không có inorder, vậy lấy thông tin kích thước từ đâu?
- **Quan sát:** preorder là `gốc, [cây trái], [cây phải]`, postorder là `[cây trái], [cây phải], gốc`. Nếu gốc có con, phần tử **thứ hai** của preorder chính là gốc của cây con đầu tiên (gọi là cây trái).
- **Câu hỏi then chốt:** *gốc của cây trái nằm ở đâu trong postorder?* Trong postorder, gốc của một cây con luôn đứng **cuối cùng** trong khối của cây con đó. Vậy vị trí của nó cho biết khối cây trái kết thúc ở đâu:
  `leftSize = pos[preorder[preLo + 1]] - postLo + 1`.
- Biết kích thước rồi thì cả hai mảng tách gọn thành ba phần (gốc, khối trái, khối phải) và bài toán lặp lại trên hai khối nhỏ hơn: **chia để trị**.
- **Vì sao có nhiều đáp án?** Một nút chỉ có một con thì preorder và postorder giống hệt nhau dù con đó nằm bên trái hay bên phải. Hai thứ tự duyệt này không đủ để phân biệt. Lời giải luôn đặt con đơn lẻ ở bên trái, đó là một đáp án hợp lệ.
- Dùng bảng băm giá trị → chỉ số trong postorder để mỗi lần tra là O(1), thay vì tìm tuyến tính (sẽ thành O(n²)).

### Kiến thức cần có trước

- Ba cách duyệt cây: preorder, inorder, postorder (xem [144. Binary Tree Preorder Traversal](#p0144), [94. Binary Tree Inorder Traversal](#p0094), [145. Binary Tree Postorder Traversal](#p0145)).
- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105): dựng cây từ preorder và inorder, cùng khuôn chia để trị.
- Bảng băm để tra vị trí trong O(1).

### Ý tưởng và sơ đồ

Ví dụ `preorder = [1, 2, 4, 5, 3, 6, 7]`, `postorder = [4, 5, 2, 6, 7, 3, 1]`:

```mermaid
flowchart TD
    A["pre [1,2,4,5,3,6,7]<br/>post [4,5,2,6,7,3,1]<br/>gốc 1, gốc trái là 2"] --> Q["2 ở vị trí 2 của post<br/>leftSize = 2 - 0 + 1 = 3"]
    Q --> L["Khối trái<br/>pre [2,4,5], post [4,5,2]"]
    Q --> R["Khối phải<br/>pre [3,6,7], post [6,7,3]"]
    L --> L1["gốc 2: trái [4], phải [5]"]
    R --> R1["gốc 3: trái [6], phải [7]"]
```

Vì sao có nhiều cây hợp lệ: hai cây dưới đây có cùng `pre = [1, 2]` và `post = [2, 1]`.

```mermaid
flowchart LR
    subgraph T1["Con bên trái"]
        A1["1"] --> B1["2 (trái)"]
    end
    subgraph T2["Con bên phải"]
        A2["1"] --> B2["2 (phải)"]
    end
```

### Các bước giải

1. Lập bảng `pos`: giá trị → chỉ số trong `postorder`.
2. Hàm `build(preLo, postLo, size)`: nếu `size = 0` trả về rỗng; tạo gốc `preorder[preLo]`; nếu `size = 1` trả về gốc.
3. Tính `leftSize = pos[preorder[preLo + 1]] - postLo + 1`.
4. Cây trái = `build(preLo + 1, postLo, leftSize)`; cây phải = `build(preLo + 1 + leftSize, postLo + leftSize, size - 1 - leftSize)`.
5. Trả về `build(0, 0, n)`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi nút được tạo một lần với công việc O(1).
- **Bộ nhớ:** O(n) cho bảng băm, cộng O(h) ngăn xếp đệ quy (tới O(n) với cây dạng chuỗi).

### Sau bài này bạn nên biết

- Mẫu **dựng cây từ thứ tự duyệt**: xác định gốc, tìm ra **kích thước** cây con trái, rồi chia đôi cả hai mảng theo kích thước đó.
- Truyền **chỉ số đầu và kích thước** thay vì cắt mảng con để tránh sao chép O(n) ở mỗi tầng.
- Preorder + postorder chỉ xác định duy nhất cây khi mọi nút có 0 hoặc 2 con (cây đầy đủ, như ở [894. All Possible Full Binary Trees](#p0894)); còn lại có thể nhiều đáp án.
- Khi kiểm thử bài nhiều đáp án, kiểm tra tính chất (duyệt lại cây ra đúng hai mảng) thay vì so với một cây cố định.

### Bài nâng cao gợi ý

- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106): dựng cây từ inorder và postorder, cùng ý tưởng tách khối theo kích thước.
- [1008. Construct Binary Search Tree from Preorder Traversal](#p1008): chỉ có preorder, nhưng tính chất BST thay cho mảng thứ hai.
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297): tự thiết kế cách duyệt (có đánh dấu nút rỗng) để dựng lại cây duy nhất.

### Bài liên quan (cùng tag)

- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (Array, Binary Tree, Divide and Conquer, Hash Table, Tree)
- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106) (Array, Binary Tree, Divide and Conquer, Hash Table, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Array, Binary Tree, Divide and Conquer, Tree)
- [654. Maximum Binary Tree](#p0654) (Array, Binary Tree, Divide and Conquer, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Binary Tree, Hash Table, Tree)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Binary Tree, Divide and Conquer, Tree)

---

## <a id="p0894"></a>894. All Possible Full Binary Trees

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Tree, Recursion, Memoization, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/all-possible-full-binary-trees/) · [Lời giải 4 ngôn ngữ](../../medium/0894-all-possible-full-binary-trees/) · **[▶ Xem hoạt hình](../../medium/0894-all-possible-full-binary-trees/animation.html)**

### Bài toán hỏi gì

Liệt kê **mọi** cây nhị phân đầy đủ (mỗi nút có 0 hoặc đúng 2 con) có đúng `n` nút, mọi nút mang giá trị 0. Thứ tự các cây trong kết quả không quan trọng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `allPossibleFBT(n: int) → TreeNode[]`

```text
n = 7
→ [[0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, null, null, 0, 0], [0, 0, 0, 0, 0, null, null, null, null, 0, 0], [0, 0, 0, null, null, 0, 0, 0, 0], [0, 0, 0, null, null, 0, 0, null, null, 0, 0]]

n = 3
→ [[0, 0, 0]]

n = 1
→ [[0]]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Với 7 nút, bỏ gốc ra còn 6 nút chia cho hai bên, và mỗi bên phải có số nút lẻ: 1 và 5, 3 và 3, hoặc 5 và 1. Cây đầy đủ 5 nút có 2 hình dạng, cây 1 nút và 3 nút chỉ có 1 hình dạng, nên có `2 + 1 + 2 = 5` cây.

### Giới hạn

- `1 ≤ n ≤ 20`

### Cách nghĩ

- **Ngây thơ:** sinh mọi cây nhị phân có `n` nút rồi lọc ra cây đầy đủ. Số cây nhị phân bùng nổ theo số Catalan, phần lớn bị loại, rất lãng phí.
- **Câu hỏi then chốt:** *bỏ gốc của một cây đầy đủ thì còn lại gì?* Gốc có đúng hai con, và mỗi cây con lại là một cây đầy đủ. Nếu cây trái có `left` nút thì cây phải có `n - 1 - left` nút. Ngược lại, ghép **bất kỳ** cây đầy đủ cỡ `left` với **bất kỳ** cây đầy đủ cỡ `n - 1 - left` dưới một gốc mới đều cho một cây đầy đủ cỡ `n`.
- Vậy `FBT(n)` là **tích Descartes** của `FBT(left)` và `FBT(n - 1 - left)`, lấy hợp trên mọi `left`. Cùng khuôn với [95. Unique Binary Search Trees II](#p0095).
- **Quan sát cắt tỉa:** mỗi nút trong thêm đúng 2 nút con, nên cây đầy đủ luôn có số nút **lẻ**. `n` chẵn thì trả về rỗng ngay, và chỉ thử `left` lẻ.
- **Ghi nhớ:** `FBT(3)`, `FBT(5)`... được hỏi lại nhiều lần, nên lưu theo kích thước. Các cây kết quả **dùng chung** cây con; chấp nhận được vì không ai sửa chúng sau khi dựng.

### Kiến thức cần có trước

- Đệ quy trên cây và định nghĩa cây nhị phân đầy đủ.
- [95. Unique Binary Search Trees II](#p0095): sinh mọi cây bằng tích Descartes các danh sách cây con, có ghi nhớ.
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096): đếm cây theo số Catalan, giúp ước lượng kích thước đầu ra.

### Ý tưởng và sơ đồ

Cây đệ quy cho `n = 7` (chỉ có `left` lẻ):

```mermaid
flowchart TD
    A["FBT(7): 5 cây"] --> L1["left = 1, right = 5<br/>1 × 2 = 2 cây"]
    A --> L3["left = 3, right = 3<br/>1 × 1 = 1 cây"]
    A --> L5["left = 5, right = 1<br/>2 × 1 = 2 cây"]
    L1 --> F5["FBT(5): 2 cây<br/>(dùng lại từ bộ nhớ đệm)"]
    L5 --> F5
    L3 --> F3["FBT(3): 1 cây"]
    F5 --> F3
    F5 --> F1["FBT(1): một lá"]
    F3 --> F1
```

Ghép một cặp cây con thành một cây mới, các cây con được dùng chung:

```mermaid
flowchart LR
    M["Bộ nhớ đệm FBT(k)"] --> P["Chọn left lẻ<br/>l trong FBT(left)<br/>r trong FBT(k - 1 - left)"]
    P --> N["Tạo gốc mới 0<br/>trái = l, phải = r"]
    N --> O["Thêm vào FBT(k)"]
    O -- "k lớn hơn dùng lại" --> M
```

### Các bước giải

1. Nếu `n` chẵn, trả về danh sách rỗng.
2. `FBT(1)` là một lá giá trị 0.
3. Với `k` lẻ: với mỗi `left` lẻ từ 1 đến `k - 2`, ghép mọi cây của `FBT(left)` với mọi cây của `FBT(k - 1 - left)` dưới một gốc mới.
4. Lưu `FBT(k)` vào bộ nhớ đệm; trả về `FBT(n)`.

### Độ phức tạp

- **Thời gian:** tỉ lệ với số cây sinh ra, là số Catalan `C((n - 1) / 2)`; nhờ dùng chung, mỗi cây chỉ tốn một nút gốc mới.
- **Bộ nhớ:** cùng bậc với số cây của mọi kích thước đã lưu.

### Sau bài này bạn nên biết

- Mẫu **"bỏ gốc, chia kích thước"**: cây có cấu trúc đệ quy thì danh sách cây cỡ `n` dựng từ danh sách cây cỡ nhỏ hơn.
- Dùng **bất biến** (số nút lẻ) để cắt tỉa trước khi tính.
- Khi đầu ra lớn theo cấp số mũ, độ phức tạp được đo bằng **kích thước đầu ra**; ghi nhớ và dùng chung nút giúp không tốn thêm.
- Dùng chung cây con là an toàn chỉ khi không ai sửa cây; nếu bên gọi cần sửa thì phải sao chép.

### Bài nâng cao gợi ý

- [95. Unique Binary Search Trees II](#p0095): sinh mọi BST, cùng khuôn tích Descartes theo gốc.
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241): chia biểu thức tại mỗi toán tử, ghép mọi kết quả hai bên, cùng cấu trúc đệ quy.
- [22. Generate Parentheses](09-quay-lui.md#p0022): sinh mọi chuỗi ngoặc hợp lệ, cũng đếm theo số Catalan.

### Bài liên quan (cùng tag)

- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Binary Tree, Dynamic Programming, Memoization, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Binary Tree, Dynamic Programming, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Tree, Dynamic Programming, Tree)
- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, Dynamic Programming, Tree)
- [241. Different Ways to Add Parentheses](10-quy-hoach-dong.md#p0241) (Dynamic Programming, Memoization, Recursion)
- [337. House Robber III](#p0337) (Binary Tree, Dynamic Programming, Tree)

---

## <a id="p0897"></a>897. Increasing Order Search Tree

**Độ khó:** Dễ · **Tag:** Stack, Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/increasing-order-search-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0897-increasing-order-search-tree/) · **[▶ Xem hoạt hình](../../easy/0897-increasing-order-search-tree/animation.html)**

### Bài toán hỏi gì

Sắp xếp lại một cây nhị phân tìm kiếm (BST) thành một "dây xích" chỉ dùng con phải, giá trị tăng dần từ trên xuống, **dùng lại chính các nút** của cây. Trả về nút đầu dây.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `increasingBST(root: TreeNode) → TreeNode`

```text
root = [5, 3, 6, 2, 4, null, 8, 1, null, null, null, 7, 9]
→ [1, null, 2, null, 3, null, 4, null, 5, null, 6, null, 7, null, 8, null, 9]

root = [5, 1, 7]
→ [1, null, 5, null, 7]

root = [1]
→ [1]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, cây có các giá trị 1, 5, 7. Xếp tăng dần rồi nối bằng con phải ta được dây `1 → 5 → 7`; các ô `null` trong kết quả là những chỗ con trái bị bỏ trống.

### Giới hạn

- Số nút của cây đã cho nằm trong khoảng `[1, 100]`
- `0 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** duyệt cây lấy danh sách giá trị, sắp xếp, rồi tạo các nút mới. Chạy được nhưng tạo nút mới (đề muốn dùng lại nút) và tốn thêm bộ nhớ.
- **Quan sát then chốt:** với BST, **duyệt trung thứ tự (in-order)** cho ra các giá trị tăng dần. Thứ tự đó **chính là** thứ tự của dây xích. Không cần sắp xếp.
- Vậy chỉ cần duyệt in-order và "móc" từng nút vào sau nút vừa móc trước đó: `tail.right = node`, `tail = node`, và xóa `node.left`.
- **Có an toàn khi sửa con trỏ trong lúc duyệt không?** Khi một nút được thăm trong in-order, toàn bộ cây con trái của nó đã được thăm xong, nên xóa `left` không làm mất gì. Con phải của nó được đọc ra (để duyệt tiếp) trước khi bị ghi đè ở bước sau. Thứ tự đọc-ghi này là điểm cần kiểm tra kỹ.
- Một **nút giả (dummy)** ở đầu giúp không phải xử lý riêng nút đầu tiên.

### Kiến thức cần có trước

- Duyệt in-order bằng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094)).
- Tính chất in-order của BST tăng dần ([98. Validate Binary Search Tree](#p0098)).
- Kỹ thuật nút giả và con trỏ đuôi, quen thuộc từ danh sách liên kết ([21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021)).

### Ý tưởng và sơ đồ

Cây `[5, 1, 7]`:

```mermaid
flowchart TD
    N5["5"] --> N1["1"]
    N5 --> N7["7"]
```

In-order cho `1, 5, 7`, móc lần lượt vào sau nút giả:

```mermaid
flowchart LR
    D["dummy"] -- "right" --> A["1"] -- "right" --> B["5"] -- "right" --> C["7"]
```

Mỗi lần lấy một nút ra khỏi ngăn xếp:

```mermaid
flowchart TD
    P["Lấy node từ ngăn xếp"] --> L["node.left = null"]
    L --> T["tail.right = node<br/>tail = node"]
    T --> R["Chuyển sang node.right<br/>đẩy cả nhánh trái của nó"]
    R --> P
```

### Các bước giải

1. Tạo `dummy`, đặt `tail = dummy`.
2. Duyệt in-order bằng ngăn xếp: đi hết nhánh trái, lấy nút ra.
3. Với nút lấy ra: `node.left = null`, `tail.right = node`, `tail = node`, rồi tiếp tục với `node.right`.
4. Trả về `dummy.right`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút vào và ra ngăn xếp một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, `h` là chiều cao cây.

### Sau bài này bạn nên biết

- "Đưa BST về thứ tự tăng dần" = **in-order**. Nhận ra điều này sẽ bỏ được bước sắp xếp.
- Sửa cấu trúc trong lúc duyệt được, miễn là đọc xong thông tin cần thiết trước khi ghi đè.
- Mẫu "dummy + tail" dùng được cho mọi bài **xây dựng dần** một danh sách, kể cả khi nút đến từ một cây.

### Bài nâng cao gợi ý

- [114. Flatten Binary Tree to Linked List](#p0114): duỗi cây thành dây theo thứ tự **pre-order**, có lời giải O(1) bộ nhớ.
- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173): bộ lặp in-order trên BST, dùng đúng ngăn xếp của bài này.
- [1382. Balance a Binary Search Tree](#p1382): làm ngược lại, từ dãy in-order dựng lại BST cân bằng.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Stack, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [114. Flatten Binary Tree to Linked List](#p0114) (Binary Tree, Depth-First Search, Stack, Tree)
- [144. Binary Tree Preorder Traversal](#p0144) (Binary Tree, Depth-First Search, Stack, Tree)
- [145. Binary Tree Postorder Traversal](#p0145) (Binary Tree, Depth-First Search, Stack, Tree)

---

## <a id="p0919"></a>919. Complete Binary Tree Inserter

**Độ khó:** Trung bình · **Tag:** Tree, Breadth-First Search, Design, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/complete-binary-tree-inserter/) · [Lời giải 4 ngôn ngữ](../../medium/0919-complete-binary-tree-inserter/) · **[▶ Xem hoạt hình](../../medium/0919-complete-binary-tree-inserter/animation.html)**

### Bài toán hỏi gì

Thiết kế một lớp nhận vào một cây nhị phân **hoàn chỉnh** (complete binary tree) và giữ cho cây luôn hoàn chỉnh khi thêm nút: `insert(val)` gắn một nút mới vào chỗ trống kế tiếp và trả về giá trị của nút cha; `get_root()` trả về gốc cây.

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
CBTInserter(root: TreeNode)
insert(val: int) → int
get_root() → TreeNode
```

Ví dụ, các lệnh được gọi lần lượt:

```text
CBTInserter([1, 2])
insert(3) → 1
insert(4) → 2
get_root() → [1, 2, 3, 4]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây ban đầu có gốc 1 và con trái 2. Chỗ trống kế tiếp là con phải của gốc, nên `insert(3)` trả về nút cha 1. Tầng hai đã đầy, nút mới tiếp theo thành con trái của nút 2, nên `insert(4)` trả về 2.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 1000]`
- `0 ≤ Node.val ≤ 5000`
- `root` là một cây nhị phân hoàn chỉnh
- `0 ≤ val ≤ 5000`
- Có tối đa `10⁴` lệnh gọi `insert` và `get_root`

### Cách nghĩ

- **Ngây thơ:** mỗi lần `insert`, chạy BFS từ gốc để tìm nút đầu tiên còn thiếu con. Đúng nhưng mỗi lần tốn O(n), cả chuỗi thao tác thành O(n²).
- **Câu hỏi đúng:** cây hoàn chỉnh có hình dạng **hoàn toàn xác định** bởi số nút. Vậy chỗ trống kế tiếp có công thức không?
- Có: đánh số các nút theo thứ tự từng tầng (level order) bắt đầu từ 0, giống hệt cách lưu **heap nhị phân** trong mảng. Nút `i` có con ở `2i + 1`, `2i + 2` và cha ở `(i - 1) / 2`.
- Nút mới luôn mang chỉ số `len(nodes)`, nên cha của nó là `nodes[(len - 1) / 2]`, tra trong O(1). Chỉ số lẻ là con trái, chỉ số chẵn là con phải.
- Chỉ cần một lần BFS ở hàm khởi tạo để xếp các nút có sẵn vào mảng; sau đó mọi thao tác đều O(1).

### Kiến thức cần có trước

- Duyệt cây theo tầng bằng hàng đợi (BFS), xem [102. Binary Tree Level Order Traversal](#p0102).
- Cách biểu diễn heap nhị phân bằng mảng: công thức chỉ số cha/con.
- Khái niệm cây nhị phân hoàn chỉnh: mọi tầng đầy trừ tầng cuối, tầng cuối dồn về bên trái.

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, 4, 5, 6]` xếp vào mảng theo tầng; nút mới có chỉ số 6, cha là chỉ số `(6 - 1) / 2 = 2`, tức nút 3:

```mermaid
flowchart TD
    N0["chỉ số 0: 1"] --> N1["chỉ số 1: 2"]
    N0 --> N2["chỉ số 2: 3"]
    N1 --> N3["chỉ số 3: 4"]
    N1 --> N4["chỉ số 4: 5"]
    N2 --> N5["chỉ số 5: 6"]
    N2 -. "insert(7): chỉ số 6, chẵn nên là con phải" .-> N6["chỉ số 6: 7"]
```

Luồng xử lý của `insert`:

```mermaid
flowchart LR
    A["i = len(nodes)"] --> B["parent = nodes[(i - 1) / 2]"]
    B --> C{"i lẻ?"}
    C -- "Có" --> L["parent.left = nút mới"]
    C -- "Không" --> R["parent.right = nút mới"]
    L --> P["nodes.append(nút mới)<br/>trả về parent.val"]
    R --> P
```

### Các bước giải

1. Khởi tạo: BFS từ gốc, lần lượt thêm mọi nút vào mảng `nodes`.
2. `insert(val)`: tạo nút mới; `i = len(nodes)`; cha là `nodes[(i - 1) / 2]`; gắn làm con trái nếu `i` lẻ, con phải nếu `i` chẵn; thêm nút vào `nodes`; trả về giá trị của cha.
3. `get_root()`: trả về `nodes[0]`.

### Độ phức tạp

- **Thời gian:** O(n) cho khởi tạo; O(1) cho mỗi `insert` và `get_root`.
- **Bộ nhớ:** O(n + số lần insert) cho mảng nút.

### Sau bài này bạn nên biết

- **Cây hoàn chỉnh ⇔ mảng không lỗ:** đây là lý do heap được cài bằng mảng. Thấy chữ "complete" hãy nghĩ ngay tới công thức chỉ số.
- Với bài thiết kế, dồn chi phí vào hàm khởi tạo (chạy một lần) để các thao tác lặp lại thật rẻ.
- Biến thể tiết kiệm bộ nhớ: chỉ giữ hàng đợi các nút **còn thiếu con**; khi một nút đủ hai con thì bỏ nó khỏi đầu hàng đợi.
- Phép chia nguyên `(i - 1) / 2` cần cẩn thận với số âm ở một số ngôn ngữ; ở đây `i ≥ 1` nên an toàn.

### Bài nâng cao gợi ý

- [222. Count Complete Tree Nodes](#p0222): tận dụng hình dạng cây hoàn chỉnh để đếm nút nhanh hơn O(n).
- [958. Check Completeness of a Binary Tree](#p0958): kiểm tra một cây có hoàn chỉnh không bằng BFS.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): dùng heap, chính là cây hoàn chỉnh lưu trong mảng.

### Bài liên quan (cùng tag)

- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Binary Tree, Breadth-First Search, Design, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Tree, Breadth-First Search, Design, Tree)
- [1261. Find Elements in a Contaminated Binary Tree](#p1261) (Binary Tree, Breadth-First Search, Design, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Tree)
- [102. Binary Tree Level Order Traversal](#p0102) (Binary Tree, Breadth-First Search, Tree)

---

## <a id="p0938"></a>938. Range Sum of BST

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/range-sum-of-bst/) · [Lời giải 4 ngôn ngữ](../../easy/0938-range-sum-of-bst/) · **[▶ Xem hoạt hình](../../easy/0938-range-sum-of-bst/animation.html)**

### Bài toán hỏi gì

Cho gốc của một cây nhị phân tìm kiếm (BST) và đoạn `[low, high]`, tính tổng giá trị các nút nằm trong đoạn đó (tính cả hai đầu).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rangeSumBST(root: TreeNode, low: int, high: int) → int`

```text
root = [10, 5, 15, 3, 7, null, 18], low = 7, high = 15
→ 32

root = [10, 5, 15, 3, 7, 13, 18, 1, null, 6], low = 6, high = 10
→ 23

root = [5], low = 5, high = 5
→ 5
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Các giá trị trong cây là 3, 5, 7, 10, 15, 18. Những giá trị thuộc đoạn `[7, 15]` là 7, 10 và 15, có tổng `7 + 10 + 15 = 32`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 2·10⁴]`
- `1 ≤ Node.val ≤ 10⁵`
- `1 ≤ low ≤ high ≤ 10⁵`
- Các giá trị `Node.val` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** duyệt toàn bộ cây, nút nào nằm trong đoạn thì cộng. Đúng, O(n), và với cây bất kỳ thì không làm tốt hơn được.
- **Nhưng đây là BST:** mọi nút ở cây con trái nhỏ hơn gốc, mọi nút ở cây con phải lớn hơn gốc. Câu hỏi đáng đặt ra: *có nhánh nào chắc chắn không đóng góp gì không?*
  - Nếu `val < low`: nút này quá nhỏ, và cả cây con trái của nó còn nhỏ hơn nữa ⇒ bỏ hẳn nhánh trái, chỉ đi sang phải.
  - Nếu `val > high`: đối xứng, chỉ đi sang trái.
  - Nếu nằm trong đoạn: cộng vào và phải xét cả hai nhánh.
- Đây chính là tư duy **cắt tỉa (pruning)** dựa trên bất biến của cấu trúc dữ liệu: tính chất BST cho phép loại cả một cây con chỉ bằng một phép so sánh.

### Kiến thức cần có trước

- Định nghĩa và tính chất của BST ([98. Validate Binary Search Tree](#p0098)).
- Duyệt cây theo chiều sâu bằng đệ quy hoặc ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094)).

### Ý tưởng và sơ đồ

Quyết định tại mỗi nút:

```mermaid
flowchart TD
    N["Lấy nút từ ngăn xếp"] --> Z{"Nút rỗng?"}
    Z -- "Có" --> N
    Z -- "Không" --> Q{"So val với đoạn"}
    Q -- "val < low" --> R["Chỉ đẩy con phải"]
    Q -- "val > high" --> L["Chỉ đẩy con trái"]
    Q -- "low ≤ val ≤ high" --> B["total += val<br/>đẩy cả hai con"]
    R --> N
    L --> N
    B --> N
```

Với cây `[10, 5, 15, 3, 7, null, 18]` và đoạn `[7, 15]`: nút 5 nhỏ hơn 7 nên bị loại cùng cả nhánh trái của nó (nút 3 không bao giờ được thăm), chỉ đi sang con phải là 7. Nút 18 lớn hơn 15 nên chỉ xét con trái (rỗng). Tổng = 10 + 7 + 15 = 32.

```mermaid
flowchart TD
    A["10: trong đoạn, +10"] --> B["5: < 7, chỉ sang phải"]
    A --> C["15: trong đoạn, +15"]
    B --> D["7: trong đoạn, +7"]
    C --> E["18: > 15, chỉ sang trái (rỗng)"]
```

### Các bước giải

1. Đưa gốc vào ngăn xếp, `total = 0`.
2. Lấy một nút ra; bỏ qua nếu rỗng.
3. Nếu `val < low`, đẩy con phải; nếu `val > high`, đẩy con trái.
4. Ngược lại cộng `val` vào `total` và đẩy cả hai con.
5. Hết ngăn xếp thì trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n) trường hợp xấu nhất; nhờ cắt tỉa, thực tế khoảng O(h + k) với h là chiều cao và k là số nút trong đoạn.
- **Bộ nhớ:** O(n) xấu nhất cho ngăn xếp (O(h) với cây cân bằng).

### Sau bài này bạn nên biết

- Bất biến của cấu trúc dữ liệu (thứ tự của BST) là công cụ để **loại bỏ cả nhánh** mà không cần thăm.
- Duyệt bằng ngăn xếp tránh tràn ngăn xếp đệ quy khi cây suy biến thành danh sách.
- Đoạn là **bao gồm hai đầu**: nút bằng `low` hoặc `high` vẫn được cộng.

### Bài nâng cao gợi ý

- [700. Search in a Binary Search Tree](#p0700): dùng cùng phép so sánh để chỉ đi một nhánh.
- [669. Trim a Binary Search Tree](#p0669): cùng quy tắc cắt tỉa, nhưng phải dựng lại cây.
- [230. Kth Smallest Element in a BST](#p0230): duyệt trung tự và dừng sớm.
- [98. Validate Binary Search Tree](#p0098): kiểm tra một cây có phải BST, dùng đoạn giá trị hợp lệ cho từng nút.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [230. Kth Smallest Element in a BST](#p0230) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [501. Find Mode in Binary Search Tree](#p0501) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p0951"></a>951. Flip Equivalent Binary Trees

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/flip-equivalent-binary-trees/) · [Lời giải 4 ngôn ngữ](../../medium/0951-flip-equivalent-binary-trees/) · **[▶ Xem hoạt hình](../../medium/0951-flip-equivalent-binary-trees/animation.html)**

### Bài toán hỏi gì

Một phép "lật" đổi chỗ hai cây con trái và phải của một nút. Cho hai cây nhị phân có giá trị các nút đôi một khác nhau, hỏi có thể lật một số nút của cây thứ nhất để nó giống hệt cây thứ hai không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `flipEquiv(root1: TreeNode, root2: TreeNode) → bool`

```text
root1 = [1, 2, 3, 4, 5, 6, null, null, null, 7, 8]
root2 = [1, 3, 2, null, 6, 4, 5, null, null, null, null, 8, 7]
→ true

root1 = [], root2 = []
→ true

root1 = [], root2 = [1]
→ false
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Lật nút 1 để đổi chỗ hai nhánh 2 và 3, lật nút 3 để nút 6 từ con trái sang con phải, rồi lật nút 5 để đổi chỗ 7 và 8. Sau ba lần lật, cây thứ nhất giống hệt cây thứ hai.

### Giới hạn

- Số nút của mỗi cây nằm trong khoảng `[0, 100]`
- Mỗi cây có các giá trị nút đôi một khác nhau, nằm trong khoảng `[0, 99]`

### Cách nghĩ

- **Định nghĩa đệ quy tự nhiên:** hai cây tương đương khi gốc bằng nhau, và hai cặp con khớp nhau **thẳng** (trái-trái, phải-phải) hoặc **chéo** (trái-phải, phải-trái).
- **Ngây thơ:** thử cả hai cách ghép ở mọi nút. Mỗi nút gọi tới 4 lời gọi con, nên trường hợp xấu có thể tốn hơn tuyến tính khá nhiều.
- **Quan sát then chốt:** giá trị các nút **khác nhau**. Nhìn giá trị con trái của hai nút là biết ngay phải ghép kiểu nào:
  - nếu hai con trái có cùng giá trị (hoặc cùng rỗng) thì chỉ có thể ghép thẳng;
  - ngược lại, chỉ còn hy vọng ở cách ghép chéo.
- Như vậy mỗi cặp nút chỉ được xét **một lần**, tổng thời gian tuyến tính.
- Lời giải trong repo dùng **ngăn xếp tường minh** chứa các cặp nút thay cho đệ quy, để cây rất sâu không làm tràn ngăn xếp lời gọi.

### Kiến thức cần có trước

- Duyệt cây nhị phân (DFS), so sánh hai cây cùng lúc như [100. Same Tree](#p0100) và [101. Symmetric Tree](#p0101).
- Chuyển đệ quy sang vòng lặp với ngăn xếp.
- Dùng tính duy nhất của giá trị để loại bỏ nhánh thử.

### Ý tưởng và sơ đồ

Quyết định cho một cặp nút `(a, b)`:

```mermaid
flowchart TD
    P["Lấy cặp (a, b) từ ngăn xếp"] --> N{"Cả hai rỗng?"}
    N -- "Có" --> NEXT["Bỏ qua, xét cặp tiếp"]
    N -- "Không" --> V{"Một bên rỗng<br/>hoặc a.val ≠ b.val?"}
    V -- "Có" --> F(["Trả false"])
    V -- "Không" --> L{"Giá trị con trái<br/>của a và b bằng nhau?"}
    L -- "Có" --> S["Đẩy (a.left, b.left)<br/>và (a.right, b.right)"]
    L -- "Không" --> C["Đẩy (a.left, b.right)<br/>và (a.right, b.left)"]
```

Ví dụ nhỏ: cây 1 có gốc 1, con trái 2, con phải 3; cây 2 có gốc 1, con trái 3, con phải 2:

```mermaid
flowchart LR
    A["(1, 1): gốc khớp<br/>con trái 2 ≠ 3"] --> B["Ghép chéo:<br/>(2, 2) và (3, 3)"]
    B --> C["Cả hai cặp khớp<br/>con đều rỗng"]
    C --> R(["true: lật nút 1"])
```

### Các bước giải

1. Đẩy cặp `(root1, root2)` vào ngăn xếp.
2. Lấy một cặp ra. Cả hai rỗng: tiếp tục. Một bên rỗng hoặc giá trị khác: trả false.
3. So giá trị con trái (rỗng coi như `null`): bằng nhau thì đẩy hai cặp thẳng, khác thì đẩy hai cặp chéo.
4. Ngăn xếp rỗng: trả true.

### Độ phức tạp

- **Thời gian:** O(min(n1, n2)), mỗi cặp nút được xử lý một lần.
- **Bộ nhớ:** O(h) thường gặp cho ngăn xếp, xấu nhất O(n).

### Sau bài này bạn nên biết

- Mẫu **duyệt hai cây song song**: mỗi trạng thái là một cặp nút, giống [100. Same Tree](#p0100), [101. Symmetric Tree](#p0101).
- Khi có nhiều cách ghép, hãy tìm thông tin cục bộ (ở đây là giá trị duy nhất) để **ép buộc** lựa chọn, tránh bùng nổ nhánh.
- Nếu giá trị có thể trùng, phải thử cả hai cách ghép; khi đó chuẩn hóa cây (sắp con theo giá trị/hash) là một hướng khác.

### Bài nâng cao gợi ý

- [101. Symmetric Tree](#p0101): cây đối xứng, ghép chéo bắt buộc ở mọi nút.
- [226. Invert Binary Tree](#p0226): lật mọi nút, phép biến đổi cơ bản của bài này.
- [572. Subtree of Another Tree](#p0572): so sánh hai cây ở mọi vị trí.
- [652. Find Duplicate Subtrees](#p0652): chuẩn hóa cây con thành chuỗi để so sánh, hữu ích khi muốn mở rộng sang phép lật với giá trị trùng.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0958"></a>958. Check Completeness of a Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/check-completeness-of-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0958-check-completeness-of-a-binary-tree/) · **[▶ Xem hoạt hình](../../medium/0958-check-completeness-of-a-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân, kiểm tra xem nó có phải **cây nhị phân đầy đủ** (complete) không: mọi tầng đều kín, trừ tầng cuối, và các nút ở tầng cuối dồn hết về bên trái.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isCompleteTree(root: TreeNode) → bool`

```text
root = [1, 2, 3, 4, 5, 6]
→ true

root = [1, 2, 3, 4, 5, null, 7]
→ false

root = [1]
→ true
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Hai tầng đầu gồm nút 1 và hai nút 2, 3 đều kín. Tầng cuối có 4, 5, 6 dồn hết về bên trái, chỉ thiếu chỗ ngoài cùng bên phải, nên trả về `true`. Ở ví dụ thứ hai, nút 7 đứng sau một chỗ trống nên không đạt.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 100]`
- `1 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Cách ngây thơ:** đếm số nút từng tầng, kiểm tra tầng nào cũng đủ `2^d` nút, rồi riêng tầng cuối kiểm tra "dồn trái". Làm được nhưng rườm rà và dễ sai ở tầng áp chót (một nút ở tầng áp chót có thể thiếu con phải trong khi nút bên phải nó lại có con).
- **Câu hỏi then chốt:** "dồn trái, kín từng tầng" nghĩa là gì nếu ta **đánh số các vị trí** theo thứ tự duyệt theo tầng (gốc là 1, con của vị trí `i` là `2i` và `2i + 1`)? Cây đầy đủ chính là cây mà các nút chiếm **một đoạn đầu liên tục** `1, 2, ..., n` của dãy vị trí đó, không có lỗ hổng.
- Vậy chỉ cần duyệt BFS và đưa **cả các con rỗng** vào hàng đợi. Thứ tự lấy ra khỏi hàng đợi đúng là thứ tự đánh số vị trí. Một khi đã gặp ô rỗng đầu tiên, mọi ô phía sau cũng phải rỗng. Gặp một nút thật sau ô rỗng nghĩa là có lỗ hổng, cây không đầy đủ.
- Một điều kiện "toàn cục" về hình dạng được thu gọn thành một cờ duy nhất `seenGap`. Đây là sức mạnh của việc chọn đúng **thứ tự duyệt**.

### Kiến thức cần có trước

- Duyệt cây theo tầng bằng hàng đợi ([102. Binary Tree Level Order Traversal](#p0102)).
- Cách đánh số nút của cây nhị phân như trong heap: con của `i` là `2i`, `2i + 1`.
- Phân biệt cây đầy đủ (complete) với cây hoàn hảo (perfect) và cây "full".

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, 4, 5, null, 7]`: thứ tự các ô mà BFS lấy ra là `1, 2, 3, 4, 5, rỗng, 7, ...`. Ô rỗng (con trái của `3`) đứng trước nút `7`, nên có lỗ hổng.

```mermaid
flowchart LR
    A["1"] --> B["2"] --> C["3"] --> D["4"] --> E["5"] --> G["rỗng<br/>seenGap = true"] --> H["7<br/>nút thật sau ô rỗng"]
    H --> R(["Không đầy đủ"])
```

Quy tắc xử lý từng ô lấy ra khỏi hàng đợi:

```mermaid
flowchart TD
    P["Lấy một ô khỏi hàng đợi"] --> Q1{"Ô rỗng?"}
    Q1 -- "Có" --> S["seenGap = true"] --> P
    Q1 -- "Không" --> Q2{"seenGap đã bật?"}
    Q2 -- "Có" --> F(["Trả về false"])
    Q2 -- "Không" --> PU["Đưa con trái và con phải<br/>(kể cả rỗng) vào hàng đợi"] --> P
```

Với cây `[1, 2, 3, 4, 5, 6]`, dãy ô là `1..6` rồi toàn ô rỗng: không có nút thật nào sau ô rỗng đầu tiên, nên cây đầy đủ.

### Các bước giải

1. Đưa gốc vào hàng đợi, đặt `seenGap = false`.
2. Lấy một ô. Nếu rỗng, bật `seenGap` và tiếp tục.
3. Nếu là nút thật mà `seenGap` đã bật, trả về `false`.
4. Ngược lại, đưa cả hai con (kể cả rỗng) vào hàng đợi.
5. Hàng đợi cạn thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút và mỗi ô con rỗng được xử lý một lần (số ô rỗng là n + 1).
- **Bộ nhớ:** O(n) cho hàng đợi.

### Sau bài này bạn nên biết

- Đánh số vị trí kiểu heap biến câu hỏi về **hình dạng cây** thành câu hỏi về **dãy số liên tục**.
- Đưa cả con rỗng vào hàng đợi là một kỹ thuật hữu ích khi vị trí của ô trống quan trọng (cũng dùng khi tuần tự hóa cây).
- Thay vì kiểm tra nhiều điều kiện theo tầng, hãy tìm một **bất biến đơn giản** trên thứ tự duyệt: "sau ô rỗng đầu tiên chỉ còn ô rỗng".
- Cách khác: đánh số vị trí rồi kiểm tra chỉ số lớn nhất bằng số nút; nhưng chỉ số có thể tràn số với cây sâu, cách dùng cờ an toàn hơn.

### Bài nâng cao gợi ý

- [222. Count Complete Tree Nodes](#p0222): tận dụng tính chất cây đầy đủ để đếm nút nhanh hơn O(n).
- [919. Complete Binary Tree Inserter](#p0919): chèn nút mà vẫn giữ cây đầy đủ, dùng đúng thứ tự BFS này.
- [662. Maximum Width of Binary Tree](#p0662): dùng cách đánh số vị trí kiểu heap để đo bề rộng từng tầng.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Tree)
- [102. Binary Tree Level Order Traversal](#p0102) (Binary Tree, Breadth-First Search, Tree)
- [103. Binary Tree Zigzag Level Order Traversal](#p0103) (Binary Tree, Breadth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Tree)
- [107. Binary Tree Level Order Traversal II](#p0107) (Binary Tree, Breadth-First Search, Tree)

---

## <a id="p0965"></a>965. Univalued Binary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/univalued-binary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0965-univalued-binary-tree/) · **[▶ Xem hoạt hình](../../easy/0965-univalued-binary-tree/animation.html)**

### Bài toán hỏi gì

Kiểm tra xem mọi nút của một cây nhị phân (khác rỗng) có cùng một giá trị hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isUnivalTree(root: TreeNode) → bool`

```text
root = [1, 1, 1, 1, 1, null, 1]
→ true

root = [2, 2, 2, 5, 2]
→ false

root = [0]
→ true
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cả 6 nút của cây đều mang giá trị 1 nên trả về `true`. Ở ví dụ thứ hai, có một nút mang giá trị 5 giữa các nút giá trị 2 nên trả về `false`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 100]`
- `0 ≤ Node.val < 100`

### Cách nghĩ

- "Mọi giá trị bằng nhau" là một điều kiện so sánh **từng cặp**, nghe như phải so O(n²) cặp. Nhưng bằng nhau có tính **bắc cầu**: chỉ cần mọi nút bằng **một mốc chung**. Mốc tự nhiên nhất là giá trị của gốc.
- Vậy bài toán trở thành duyệt cây và dừng ngay ở nút đầu tiên khác giá trị gốc. Thứ tự duyệt không quan trọng (DFS hay BFS đều được), miễn đi qua mọi nút.
- Có thể viết đệ quy: cây đơn trị khi gốc bằng hai con (nếu có) và hai cây con cũng đơn trị. Lời giải ở đây dùng ngăn xếp để tránh tràn ngăn xếp đệ quy khi cây suy biến thành một đường dài.

### Kiến thức cần có trước

- Duyệt cây bằng ngăn xếp hoặc đệ quy ([94. Binary Tree Inorder Traversal](#p0094), [104. Maximum Depth of Binary Tree](#p0104)).
- Tính bắc cầu của phép bằng.

### Ý tưởng và sơ đồ

Với cây `[2, 2, 2, 5, 2]`, mốc là `2`:

```mermaid
flowchart TD
    R["2 (gốc, mốc = 2) ✓"] --> A["2 ✓"]
    R --> B["2 ✓"]
    A --> C["5 ✗"]
    A --> D["2"]
    C --> X(["Trả về false"])
```

Vòng lặp xử lý ngăn xếp:

```mermaid
flowchart TD
    P["Lấy nút khỏi ngăn xếp"] --> Q0{"Nút rỗng?"}
    Q0 -- "Có" --> P
    Q0 -- "Không" --> Q1{"val == mốc?"}
    Q1 -- "Không" --> F(["false"])
    Q1 -- "Có" --> PU["Đẩy hai con"] --> P
```

### Các bước giải

1. Lấy `target = root.val`, đẩy gốc vào ngăn xếp.
2. Lấy một nút; bỏ qua nếu rỗng.
3. Nếu giá trị khác `target`, trả về `false`; ngược lại đẩy hai con.
4. Ngăn xếp rỗng thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút thăm một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- Điều kiện "tất cả bằng nhau" rút gọn thành "tất cả bằng một mốc", nhờ tính bắc cầu.
- Dừng sớm khi tìm thấy phản ví dụ là thói quen tốt với các câu hỏi dạng "mọi phần tử đều ...".
- Bài này là khung cho các bài kiểm tra tính chất trên toàn cây; bài khó hơn đòi hỏi trả thông tin từ cây con lên (hậu thứ tự).

### Bài nâng cao gợi ý

- [100. Same Tree](#p0100): so sánh hai cây theo từng nút, cùng khung duyệt.
- [687. Longest Univalue Path](#p0687): đường đi dài nhất gồm các nút cùng giá trị, cần trả thông tin từ cây con lên.
- [572. Subtree of Another Tree](#p0572): kiểm tra cây con trùng khớp, kết hợp duyệt và so sánh cây.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0968"></a>968. Binary Tree Cameras

**Độ khó:** Khó · **Tag:** Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-cameras/) · [Lời giải 4 ngôn ngữ](../../hard/0968-binary-tree-cameras/) · **[▶ Xem hoạt hình](../../hard/0968-binary-tree-cameras/animation.html)**

### Bài toán hỏi gì

Đặt camera trên các nút của một cây nhị phân; mỗi camera giám sát chính nút đó, nút cha và các nút con. Tìm số camera ít nhất để mọi nút đều được giám sát.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCameraCover(root: TreeNode) → int`

```text
root = [0, 0, null, 0, 0]
→ 1

root = [0, 0, null, 0, null, 0, null, null, 0]
→ 2

root = [0]
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Gốc có một con trái, và nút này lại có hai con. Đặt một camera ở nút con đó thì nó giám sát chính nó, gốc ở phía trên và hai lá ở phía dưới, đủ cả 4 nút.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 1000]`
- `Node.val = 0`

### Cách nghĩ

- **Ngây thơ:** thử mọi tập nút đặt camera, 2^n khả năng. Không khả thi.
- **Cách DP thuần:** mỗi nút có ba trạng thái (có camera / được con giám sát / chưa được giám sát), tính chi phí nhỏ nhất cho cây con theo từng trạng thái. Đúng và tổng quát, nhưng có thể đơn giản hơn nhờ một quan sát tham lam.
- **Câu hỏi then chốt: lá thì sao?** Một lá chỉ có thể được giám sát bởi chính nó hoặc cha nó. Camera đặt ở **lá** chỉ giám sát lá và cha; camera đặt ở **cha** giám sát lá, cha, anh em của lá và ông. Đặt ở cha **không bao giờ tệ hơn**. Vậy: **không bao giờ đặt camera ở lá; đặt ở cha của nút chưa được giám sát**.
- Áp dụng quy tắc này từ dưới lên, tức **duyệt hậu thứ tự** (con trước cha). Mỗi nút báo lên cha một trong ba trạng thái:
  - `UNCOVERED`: chưa được giám sát, cha **bắt buộc** đặt camera;
  - `CAMERA`: có camera, cha được giám sát;
  - `COVERED`: được con giám sát, không có camera.
- Con rỗng được coi là `COVERED`: nó không đòi camera, cũng không giám sát ai.
- Gốc không có cha; nếu cuối cùng gốc vẫn `UNCOVERED` thì cần thêm một camera ngay tại gốc.

### Kiến thức cần có trước

- Duyệt hậu thứ tự, trả thông tin từ cây con lên ([104. Maximum Depth of Binary Tree](#p0104), [124. Binary Tree Maximum Path Sum](#p0124)).
- Lập luận "đổi chỗ không tệ hơn" (exchange argument) để chứng minh tham lam đúng.
- DP trên cây với nhiều trạng thái, như [337. House Robber III](#p0337).

### Ý tưởng và sơ đồ

Quyết định tại một nút dựa trên trạng thái hai con:

```mermaid
flowchart TD
    S["Trạng thái hai con<br/>(con rỗng = COVERED)"] --> Q1{"Có con UNCOVERED?"}
    Q1 -- "Có" --> C["Đặt camera<br/>trạng thái CAMERA, đếm + 1"]
    Q1 -- "Không" --> Q2{"Có con CAMERA?"}
    Q2 -- "Có" --> V["COVERED"]
    Q2 -- "Không" --> U["UNCOVERED<br/>để cha lo"]
```

Ví dụ cây dạng đường thẳng 5 nút `a - b - c - d - e` (a là gốc, e là lá):

```mermaid
flowchart LR
    E["e: lá<br/>UNCOVERED"] --> D["d: con chưa được giám sát<br/>CAMERA"]
    D --> C["c: con có camera<br/>COVERED"]
    C --> B["b: con COVERED<br/>UNCOVERED"]
    B --> A["a (gốc): con chưa được giám sát<br/>CAMERA"]
    A --> R(["2 camera"])
```

### Các bước giải

1. Lấy thứ tự hậu thứ tự của các nút (dùng ngăn xếp để cây sâu 1000 nút không tràn đệ quy).
2. Với mỗi nút theo thứ tự đó, tính trạng thái từ hai con theo sơ đồ, đếm camera.
3. Nếu gốc `UNCOVERED`, cộng thêm 1. Trả về số camera.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút xử lý một lần.
- **Bộ nhớ:** O(n) cho thứ tự duyệt và bảng trạng thái.

### Sau bài này bạn nên biết

- Bài phủ trên cây thường giải tham lam **từ lá lên**: lá có ít lựa chọn nhất, quyết định cho lá trước.
- Thiết kế trạng thái trả về cho cha là chìa khóa của DP trên cây; ở đây ba trạng thái đủ để cha quyết định.
- Đừng quên **xử lý riêng gốc**, vì gốc không có cha để "lo hộ".
- Quy ước con rỗng là `COVERED` (không phải `UNCOVERED`) để không đặt camera thừa ở lá.

### Bài nâng cao gợi ý

- [337. House Robber III](#p0337): DP trên cây với hai trạng thái chọn hoặc không chọn nút.
- [979. Distribute Coins in Binary Tree](#p0979): hậu thứ tự, mỗi cây con báo lên lượng dư thiếu.
- [124. Binary Tree Maximum Path Sum](#p0124): hậu thứ tự trả giá trị tốt nhất của nhánh lên cha.
- [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834): DP trên cây hai lượt (lên rồi xuống).

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [337. House Robber III](#p0337) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1372. Longest ZigZag Path in a Binary Tree](#p1372) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1373. Maximum Sum BST in Binary Tree](#p1373) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](#p0543) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p0971"></a>971. Flip Binary Tree To Match Preorder Traversal

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/flip-binary-tree-to-match-preorder-traversal/) · [Lời giải 4 ngôn ngữ](../../medium/0971-flip-binary-tree-to-match-preorder-traversal/) · **[▶ Xem hoạt hình](../../medium/0971-flip-binary-tree-to-match-preorder-traversal/animation.html)**

### Bài toán hỏi gì

Cây nhị phân có `n` nút mang các giá trị khác nhau `1..n`, và `voyage` là thứ tự duyệt trước (preorder) mong muốn. Một phép **lật** đổi chỗ hai con của một nút. Hãy trả về giá trị của ít nút nhất cần lật để preorder của cây đúng bằng `voyage` (theo thứ tự nào cũng được), hoặc `[-1]` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `flipMatchVoyage(root: TreeNode, voyage: int[]) → int[]`

```text
root = [1, 2], voyage = [2, 1]
→ [-1]

root = [1, 2, 3], voyage = [1, 3, 2]
→ [1]

root = [1, 2, 3], voyage = [1, 2, 3]
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, duyệt trước cây ban đầu cho `1, 2, 3`. Lật nút 1 để đổi chỗ hai con thì thành `1, 3, 2`, đúng `voyage`. Ở ví dụ đầu, duyệt trước luôn bắt đầu bằng gốc 1 mà `voyage` lại bắt đầu bằng 2, nên không thể.

### Giới hạn

- Số nút của cây là `n`
- `n = voyage.length`
- `1 ≤ n ≤ 100`
- `1 ≤ Node.val, voyage[i] ≤ n`
- Các giá trị trong cây đôi một khác nhau
- Các giá trị trong `voyage` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** thử mọi tập nút để lật, 2ⁿ khả năng, không khả thi.
- **Đổi góc nhìn:** thay vì đoán tập lật, hãy **đi preorder và để `voyage` dẫn đường**. Tại mỗi bước ta biết chính xác nút tiếp theo phải là gì.
- **Quan sát 1:** nút đang thăm phải bằng `voyage[i]`. Nếu không, không phép lật nào cứu được: lật ở dưới hay ở trên đều không đổi việc nút này được thăm ở thời điểm này. Trả về `[-1]` ngay.
- **Quan sát 2:** sau nút hiện tại, giá trị `voyage[i + 1]` phải là con được thăm **đầu tiên**. Nếu nút có đủ hai con mà con phải mới khớp, thì lật là **cách duy nhất**; ngược lại không lật.
- **Vì sao tối thiểu?** Các giá trị khác nhau nên mọi quyết định đều **bị ép**, không có lựa chọn. Lật nút chỉ có một con hay nút lá thì không đổi preorder, nên không bao giờ cần. Tập lật tìm được vừa đúng vừa ít nhất, và là duy nhất.

### Kiến thức cần có trước

- Duyệt trước (preorder) bằng đệ quy hoặc ngăn xếp, xem [144. Binary Tree Preorder Traversal](#p0144).
- Cách dùng ngăn xếp để mô phỏng đệ quy: đẩy con thăm sau trước, con thăm trước sau.
- Lập luận "lựa chọn bị ép" để chứng minh tham lam là tối ưu.

### Ý tưởng và sơ đồ

Cây `[1, 2, 3]` với `voyage = [1, 3, 2]`:

```mermaid
flowchart TD
    N1["1 = voyage[0], đúng"] --> Q{"voyage[1] = 3<br/>là con phải?"}
    Q -- "Có, lật nút 1" --> N3["thăm 3 = voyage[1], đúng"]
    N3 --> N2["thăm 2 = voyage[2], đúng"]
    N2 --> R(["Trả về [1]"])
```

Quyết định tại mỗi nút khi duyệt bằng ngăn xếp:

```mermaid
flowchart TD
    P["Lấy nút khỏi ngăn xếp"] --> E{"nút.val = voyage[i]?"}
    E -- "Không" --> F(["Trả về [-1]"])
    E -- "Có" --> I["i += 1"] --> B{"Có đủ hai con và<br/>con phải = voyage[i]?"}
    B -- "Có" --> FL["Ghi lật nút này<br/>đẩy trái rồi đẩy phải"]
    B -- "Không" --> NF["Đẩy phải rồi đẩy trái<br/>(bỏ con rỗng)"]
    FL --> P
    NF --> P
```

Ngăn xếp lấy ra phần tử đẩy vào **sau cùng**, nên muốn thăm con phải trước thì đẩy nó sau.

### Các bước giải

1. Đẩy gốc vào ngăn xếp, `i = 0`, danh sách lật rỗng.
2. Lấy một nút ra; nếu `node.val != voyage[i]` thì trả về `[-1]`; ngược lại tăng `i`.
3. Nếu nút có đủ hai con và `node.right.val == voyage[i]`: ghi lại nút, đẩy con trái rồi con phải. Ngược lại: đẩy con phải rồi con trái (bỏ qua con rỗng).
4. Khi ngăn xếp rỗng, trả về danh sách lật.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp và kết quả.

### Sau bài này bạn nên biết

- Mẫu **duyệt có dẫn đường**: đi theo cấu trúc (cây) nhưng để một dãy mục tiêu quyết định nhánh nào đi trước.
- Khi mọi lựa chọn đều bị ép (giá trị khác nhau), tham lam tự động tối ưu và lời giải là duy nhất.
- Đọc kỹ đề: "theo thứ tự nào cũng được" nghĩa là kiểm thử nên so như **tập hợp**, hoặc kiểm tra bằng cách lật rồi duyệt lại.
- Ngăn xếp tường minh tránh tràn đệ quy với cây dạng chuỗi dài.

### Bài nâng cao gợi ý

- [951. Flip Equivalent Binary Trees](#p0951): hai cây có thể biến thành nhau bằng các phép lật hay không.
- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105): dựng cây từ preorder và inorder, cũng dựa vào vị trí trong preorder.
- [1028. Recover a Tree From Preorder Traversal](#p1028): dựng lại cây từ preorder có đánh dấu độ sâu.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p0979"></a>979. Distribute Coins in Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/distribute-coins-in-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/0979-distribute-coins-in-binary-tree/) · **[▶ Xem hoạt hình](../../medium/0979-distribute-coins-in-binary-tree/animation.html)**

### Bài toán hỏi gì

Mỗi nút của cây nhị phân có một số đồng xu, tổng số xu bằng số nút. Mỗi lần di chuyển mang **một** đồng xu qua **một** cạnh. Tìm số lần di chuyển ít nhất để nút nào cũng có đúng một xu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `distributeCoins(root: TreeNode) → int`

```text
root = [3, 0, 0]
→ 2

root = [0, 3, 0]
→ 3

root = [1]
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, con trái có 3 xu, gốc và con phải không có xu nào. Chuyển một xu lên gốc tốn 1 lần, chuyển một xu nữa qua gốc rồi sang con phải tốn 2 lần, tổng cộng 3.

### Giới hạn

- Số nút của cây là `n`
- `1 ≤ n ≤ 100`
- `0 ≤ Node.val ≤ n`
- Tổng của mọi `Node.val` là `n`

### Cách nghĩ

- **Ngây thơ:** mô phỏng việc chuyển từng đồng xu, tìm nút thừa gần nút thiếu nhất... rất rối, và khó chứng minh tham lam nào là tối ưu.
- **Đổi góc nhìn: đếm theo cạnh, không theo đồng xu.** Cắt cạnh nối một nút với cha nó. Cây con phía dưới có `số xu - số nút` xu thừa (âm nghĩa là thiếu). Số xu thừa đó **bắt buộc** phải đi lên qua cạnh này, số xu thiếu **bắt buộc** phải đi xuống, và một kế hoạch tối ưu không bao giờ cho xu đi qua cạnh nhiều hơn mức đó.
- Vậy đáp án là **tổng trên mọi cạnh của |phần thừa của cây con bên dưới|**. Bài toán mô phỏng phức tạp biến thành một phép tính cộng.
- Phần thừa của cây con tính được từ dưới lên: `excess(node) = node.val - 1 + excess(left) + excess(right)`. Đây là mẫu **duyệt hậu thứ tự trả về một giá trị tổng hợp**, giống tính chiều cao hay tổng cây con.

### Kiến thức cần có trước

- Duyệt cây hậu thứ tự (con trước, cha sau).
- Hàm đệ quy vừa trả về giá trị cho cha vừa cập nhật một biến toàn cục (như [124. Binary Tree Maximum Path Sum](#p0124)).

### Ý tưởng và sơ đồ

Ví dụ cây `[0, 3, 0]`: gốc 0 xu, con trái 3 xu, con phải 0 xu.

```mermaid
flowchart TD
    R["Gốc: 0 xu<br/>excess = 0 - 1 + 2 + (-1) = 0"]
    L["Trái: 3 xu<br/>excess = +2"]
    Rt["Phải: 0 xu<br/>excess = -1"]
    R -- "|+2| = 2 lần<br/>(2 xu đi lên)" --> L
    R -- "|-1| = 1 lần<br/>(1 xu đi xuống)" --> Rt
```

Tổng là 3 lần di chuyển: hai xu từ trái lên gốc, rồi một trong hai xu đó xuống phải.

Luồng tính toán tại một nút:

```mermaid
flowchart LR
    A["Nút null"] --> Z(["trả 0"])
    B["Nút thật"] --> C["l = excess(trái)<br/>r = excess(phải)"]
    C --> D["moves += |l| + |r|"]
    D --> E(["trả val - 1 + l + r"])
```

Phần thừa của gốc luôn bằng 0 vì tổng xu bằng số nút; gốc không có cạnh lên cha nên không cộng gì thêm.

### Các bước giải

1. Đặt `moves = 0`.
2. Viết `excess(node)`: với null trả 0; tính `l`, `r` từ hai con; cộng `|l| + |r|` vào `moves`; trả `node.val - 1 + l + r`.
3. Gọi `excess(root)` và trả về `moves`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy, `h` là chiều cao cây.

### Sau bài này bạn nên biết

- Khi bài toán hỏi "số lần di chuyển tối thiểu trên cây", thử **đếm lưu lượng qua từng cạnh**: mỗi cạnh tách cây thành hai phần, lưu lượng bắt buộc qua cạnh là độ chênh lệch của một phần.
- Giá trị có dấu (thừa dương, thiếu âm) giúp gộp hai chiều di chuyển vào một công thức, chỉ lấy trị tuyệt đối khi cộng chi phí.
- Mẫu "hậu thứ tự trả giá trị cho cha, cập nhật đáp án toàn cục" xuất hiện rất thường xuyên trong bài cây.

### Bài nâng cao gợi ý

- [124. Binary Tree Maximum Path Sum](#p0124): hậu thứ tự trả về đường đi tốt nhất xuống dưới, cập nhật đáp án toàn cục tại mỗi nút.
- [968. Binary Tree Cameras](#p0968): hậu thứ tự với các trạng thái của nút con, cùng tinh thần quy hoạch động trên cây.
- [337. House Robber III](#p0337): quy hoạch động trên cây với hai trạng thái cho mỗi nút.
- [543. Diameter of Binary Tree](#p0543): trả chiều cao cho cha, cập nhật đường kính toàn cục.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [337. House Robber III](#p0337) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](#p0543) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [563. Binary Tree Tilt](#p0563) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [687. Longest Univalue Path](#p0687) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p0987"></a>987. Vertical Order Traversal of a Binary Tree

**Độ khó:** Khó · **Tag:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Sorting, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../hard/0987-vertical-order-traversal-of-a-binary-tree/) · **[▶ Xem hoạt hình](../../hard/0987-vertical-order-traversal-of-a-binary-tree/animation.html)**

### Bài toán hỏi gì

Gắn cho mỗi nút của cây nhị phân một tọa độ: gốc ở hàng 0, cột 0; con trái xuống một hàng và lùi một cột, con phải xuống một hàng và tiến một cột. Trả về giá trị các nút gom theo từng cột từ trái sang phải; trong một cột xếp theo hàng từ trên xuống, và các nút trùng cả hàng lẫn cột thì xếp theo giá trị tăng dần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `verticalTraversal(root: TreeNode) → int[][]`

```text
root = [3, 9, 20, null, null, 15, 7]
→ [[9], [3, 15], [20], [7]]

root = [1, 2, 3, 4, 5, 6, 7]
→ [[4], [2], [1, 5, 6], [3], [7]]

root = [1, 2, 3, 4, 6, 5, 7]
→ [[4], [2], [1, 5, 6], [3], [7]]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Nút 9 ở cột -1. Gốc 3 ở cột 0; nút 15 là con trái của 20 nên lùi từ cột 1 về cột 0, đứng dưới 3 trong cùng nhóm. Nút 20 ở cột 1, nút 7 ở cột 2. Đọc từ trái sang phải được `[[9], [3, 15], [20], [7]]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 1000]`
- `0 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Phản xạ đầu tiên:** duyệt theo tầng (BFS) rồi gom vào bảng băm `cột → danh sách`. BFS đã cho thứ tự theo hàng, nhưng vẫn vướng quy tắc cuối cùng: hai nút **cùng hàng, cùng cột** phải xếp theo giá trị, mà BFS lại đưa chúng ra theo thứ tự trái phải. Ta sẽ phải sắp xếp lại từng nhóm nhỏ, khá rườm rà.
- **Câu hỏi mở khóa:** quy tắc sắp xếp của đề thực chất là gì? Đọc kỹ: so cột trước, rồi hàng, rồi giá trị. Đó chính là **thứ tự từ điển trên bộ ba `(cột, hàng, giá trị)`**.
- Khi thứ tự đầu ra là một phép so sánh bộ ba, thứ tự duyệt cây **không còn quan trọng**: DFS, BFS hay bất kỳ cách nào cũng được, miễn là ghi lại đủ bộ ba cho mọi nút. Một lần sắp xếp làm hết phần khó.
- Bài "Khó" này thật ra là bài dạy **tách việc thu thập dữ liệu khỏi việc sắp thứ tự**: đừng cố bắt phép duyệt sinh ra đúng thứ tự khi một khóa sắp xếp nói được điều đó gọn hơn.

### Kiến thức cần có trước

- Duyệt cây bằng DFS/BFS, mang thêm thông tin (hàng, cột) theo mỗi nút ([102. Binary Tree Level Order Traversal](#p0102)).
- Sắp xếp theo khóa nhiều thành phần (tuple trong Python/C#, hàm so sánh trong JS/TS).
- Gom nhóm một danh sách đã sắp xếp: cắt khi khóa thay đổi.

### Ý tưởng và sơ đồ

Với cây `[3, 9, 20, null, null, 15, 7]`, tọa độ các nút:

```mermaid
flowchart TD
    N3["3<br/>(hàng 0, cột 0)"] --> N9["9<br/>(hàng 1, cột -1)"]
    N3 --> N20["20<br/>(hàng 1, cột 1)"]
    N20 --> N15["15<br/>(hàng 2, cột 0)"]
    N20 --> N7["7<br/>(hàng 2, cột 2)"]
```

Ghi bộ ba `(cột, hàng, giá trị)`, sắp xếp, rồi cắt nhóm mỗi khi cột đổi:

```mermaid
flowchart LR
    A["Bộ ba chưa sắp:<br/>(0,0,3) (-1,1,9) (1,1,20)<br/>(0,2,15) (2,2,7)"] --> B["Sau khi sắp:<br/>(-1,1,9) (0,0,3) (0,2,15)<br/>(1,1,20) (2,2,7)"]
    B --> C["Cắt theo cột:<br/>[9] [3,15] [20] [7]"]
```

Trường hợp cùng hàng cùng cột (ví dụ cây đầy đủ `[1..7]`, các nút 5 và 6 đều ở hàng 2 cột 0) được xử lý tự động: thành phần thứ ba của bộ ba là giá trị, nên 5 đứng trước 6.

### Các bước giải

1. Duyệt cây (dùng ngăn xếp) với mỗi phần tử là `(nút, hàng, cột)`; con trái nhận `(hàng+1, cột-1)`, con phải nhận `(hàng+1, cột+1)`.
2. Với mỗi nút, ghi bộ ba `(cột, hàng, giá trị)`.
3. Sắp xếp danh sách bộ ba.
4. Duyệt danh sách đã sắp; khi cột khác cột trước đó thì mở nhóm mới; thêm giá trị vào nhóm hiện tại.

### Độ phức tạp

- **Thời gian:** O(n log n), chi phối bởi bước sắp xếp.
- **Bộ nhớ:** O(n) cho danh sách bộ ba và ngăn xếp.

### Sau bài này bạn nên biết

- Khi đề mô tả thứ tự bằng chuỗi "trước hết theo A, nếu bằng thì theo B, rồi theo C", hãy nghĩ ngay tới **khóa sắp xếp nhiều thành phần**.
- Thứ tự thành phần trong khóa phải đúng thứ tự ưu tiên của đề: cột đứng trước hàng.
- Trong JS/TS, hàm so sánh `a[0] - b[0] || a[1] - b[1] || a[2] - b[2]` là cách viết gọn cho so sánh từ điển; đừng dùng `sort()` không tham số vì nó so sánh chuỗi.
- Có thể tối ưu thành O(n log n) nhỏ hơn bằng cách gom theo cột trước (cột liên tục từ min tới max) rồi chỉ sắp từng nhóm, nhưng ý tưởng cốt lõi vẫn là khóa `(hàng, giá trị)`.

### Bài nâng cao gợi ý

- [102. Binary Tree Level Order Traversal](#p0102): duyệt theo tầng, nền tảng để gán hàng cho từng nút.
- [314. Binary Tree Vertical Order Traversal](https://leetcode.com/problems/binary-tree-vertical-order-traversal/): phiên bản dễ hơn, nút cùng hàng cùng cột giữ thứ tự trái sang phải, nên chỉ cần BFS không cần sắp xếp.
- [863. All Nodes Distance K in Binary Tree](#p0863): lại một bài mà ta gắn thêm thông tin (cha, khoảng cách) cho mỗi nút trước khi trả lời.

### Bài liên quan (cùng tag)

- [653. Two Sum IV - Input is a BST](#p0653) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [863. All Nodes Distance K in Binary Tree](#p0863) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [1261. Find Elements in a Contaminated Binary Tree](#p1261) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [2385. Amount of Time for Binary Tree to Be Infected](#p2385) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p0988"></a>988. Smallest String Starting From Leaf

**Độ khó:** Trung bình · **Tag:** String, Backtracking, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-string-starting-from-leaf/) · [Lời giải 4 ngôn ngữ](../../medium/0988-smallest-string-starting-from-leaf/) · **[▶ Xem hoạt hình](../../medium/0988-smallest-string-starting-from-leaf/animation.html)**

### Bài toán hỏi gì

Mỗi nút của cây chứa một chữ cái (0 là `a`, 25 là `z`). Mỗi lá tạo ra một từ bằng cách đọc chữ từ lá **ngược lên** gốc. Tìm từ nhỏ nhất theo thứ tự từ điển.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestFromLeaf(root: TreeNode) → string`

```text
root = [0, 1, 2, 3, 4, 3, 4]
→ "dba"

root = [25, 1, 3, 1, 3, 0, 2]
→ "adz"

root = [2, 2, 1, null, 1, 0, null, 0]
→ "abc"
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Đổi số thành chữ thì gốc là `a`, hai con là `b` và `c`, bốn lá là `d`, `e`, `d`, `e`. Đọc từ lá lên gốc được `"dba"`, `"eba"`, `"dca"`, `"eca"`; nhỏ nhất theo thứ tự từ điển là `"dba"`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 8500]`
- `0 ≤ Node.val ≤ 25`

### Cách nghĩ

- **Ý tưởng tham lam hấp dẫn:** tại mỗi nút, lấy đáp án nhỏ hơn của hai con rồi nối thêm chữ của nút. Nghe hợp lý như kiểu quy hoạch động trên cây, nhưng **sai**.
- **Vì sao sai?** Từ được đọc từ dưới lên, nên phần của con nằm ở **đầu** từ, còn chữ của các tổ tiên được nối vào **cuối**. So sánh hai chuỗi có thể đảo chiều khi nối thêm đuôi giống nhau nếu một chuỗi là tiền tố của chuỗi kia. Ví dụ con trái cho `"ab"`, con phải cho `"abab"`: so riêng thì `"ab"` nhỏ hơn, nhưng nối thêm `"z"` thì `"abz"` lại lớn hơn `"ababz"` (so tới vị trí thứ ba: `z` > `a`).
- **Cách an toàn:** đừng so sánh các mảnh dở dang; hãy dựng **trọn vẹn** từ của mỗi lá rồi mới so sánh. Số lá không quá n, mỗi từ dài không quá chiều cao h, nên chi phí O(n·h) là chấp nhận được.
- **Mẹo dựng chuỗi:** khi đi xuống, ghép chữ của nút con vào **trước** chuỗi của cha. Tới lá, chuỗi đang mang chính là từ đọc từ lá lên gốc, không cần đảo ngược.

### Kiến thức cần có trước

- DFS trên cây, mang trạng thái theo đường đi ([112. Path Sum](#p0112), [129. Sum Root to Leaf Numbers](#p0129)).
- So sánh chuỗi theo thứ tự từ điển, đặc biệt khi một chuỗi là tiền tố của chuỗi kia.

### Ý tưởng và sơ đồ

Phản ví dụ cho cách tham lam: cây `[25, 1, null, 0, 0, 1, null, null, null, 0]` (z, b, a, a, b, a).

```mermaid
flowchart TD
    Z["z (gốc)"] --> B1["b"]
    B1 --> A1["a"]
    B1 --> A2["a (lá)<br/>từ: abz"]
    A1 --> B2["b"]
    B2 --> A3["a (lá)<br/>từ: ababz"]
```

Tại nút `b` dưới gốc: nhánh phải cho `"a"`, nhánh trái cho `"aba"`; tham lam chọn `"a"` vì ngắn hơn và là tiền tố. Nhưng sau khi nối `"bz"`, đáp án đúng là `"ababz"` < `"abz"`.

Luồng xử lý của lời giải:

```mermaid
flowchart TD
    P["Lấy (nút, s) khỏi ngăn xếp<br/>s = từ từ nút này lên gốc"] --> Q{"Nút là lá?"}
    Q -- "Có" --> C{"s nhỏ hơn best?"}
    C -- "Có" --> U["best = s"]
    C -- "Không" --> P
    U --> P
    Q -- "Không" --> PUSH["Đẩy mỗi con với<br/>chữ của con + s"] --> P
```

### Các bước giải

1. Đẩy `(gốc, chữ của gốc)` vào ngăn xếp.
2. Lấy ra `(nút, s)`. Nếu là lá, cập nhật `best` khi `s` nhỏ hơn.
3. Nếu không, với mỗi con khác rỗng, đẩy `(con, chữ của con + s)`.
4. Khi ngăn xếp rỗng, trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n·h): mỗi nút tạo một chuỗi dài tối đa h.
- **Bộ nhớ:** O(n·h) trong trường hợp xấu cho các chuỗi nằm trên ngăn xếp.

### Sau bài này bạn nên biết

- **Tham lam cục bộ trên chuỗi rất dễ sai** khi phần được nối thêm nằm ở cuối: thứ tự giữa `x` và `y` không nhất thiết giữ nguyên giữa `x + t` và `y + t`.
- Muốn kiểm tra một ý tưởng tham lam, hãy thử ngay ca "một chuỗi là tiền tố của chuỗi kia".
- Khi không gian lời giải nhỏ (số lá ≤ n), liệt kê đầy đủ rồi so sánh thường an toàn và đủ nhanh.
- Dùng DFS lặp bằng ngăn xếp để tránh tràn đệ quy với cây lệch sâu.

### Bài nâng cao gợi ý

- [129. Sum Root to Leaf Numbers](#p0129): cũng mang giá trị dọc đường đi từ gốc tới lá, nhưng ghép số thay vì chuỗi.
- [257. Binary Tree Paths](#p0257): liệt kê mọi đường từ gốc tới lá dưới dạng chuỗi.
- [1022. Sum of Root To Leaf Binary Numbers](#p1022): cùng khuôn mẫu, mỗi đường là một số nhị phân.

### Bài liên quan (cùng tag)

- [257. Binary Tree Paths](#p0257) (Backtracking, Binary Tree, Depth-First Search, String, Tree)
- [113. Path Sum II](#p0113) (Backtracking, Binary Tree, Depth-First Search, Tree)
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Binary Tree, Depth-First Search, String, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Tree, Depth-First Search, String, Tree)
- [606. Construct String from Binary Tree](04-xu-ly-chuoi.md#p0606) (Binary Tree, Depth-First Search, String, Tree)
- [1028. Recover a Tree From Preorder Traversal](#p1028) (Binary Tree, Depth-First Search, String, Tree)

---

## <a id="p0993"></a>993. Cousins in Binary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/cousins-in-binary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/0993-cousins-in-binary-tree/) · **[▶ Xem hoạt hình](../../easy/0993-cousins-in-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho cây nhị phân có các giá trị khác nhau và hai giá trị `x`, `y` có trong cây. Hai nút là "anh em họ" nếu chúng ở **cùng độ sâu** nhưng có **cha khác nhau**. Hỏi `x` và `y` có phải anh em họ không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isCousins(root: TreeNode, x: int, y: int) → bool`

```text
root = [1, 2, 3, 4], x = 4, y = 3
→ false

root = [1, 2, 3, null, 4, null, 5], x = 5, y = 4
→ true

root = [1, 2, 3, null, 4], x = 2, y = 3
→ false
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ hai, `4` là con phải của `2`, còn `5` là con phải của `3`. Cả hai cùng nằm ở độ sâu 2 mà cha khác nhau, nên là anh em họ. Ở ví dụ đầu, `4` nằm ở độ sâu 2 còn `3` ở độ sâu 1, nên kết quả là `false`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[2, 100]`
- `1 ≤ Node.val ≤ 100`
- Giá trị của các nút đôi một khác nhau
- `x ≠ y`
- `x` và `y` đều có trong cây

### Cách nghĩ

- Định nghĩa cho biết chính xác ta cần gì về mỗi nút: **độ sâu** và **cha**. Bài toán quy về việc thu thập hai thông tin đó.
- **Cách 1:** DFS mang theo `(độ sâu, cha)`, ghi lại khi gặp `x` hoặc `y`, cuối cùng so sánh. Đúng và gọn.
- **Cách 2 (dùng ở đây):** BFS theo từng tầng. Độ sâu có sẵn vì mỗi vòng lặp là một tầng. Ta còn được **dừng sớm**: ngay khi một tầng chứa `x` hoặc `y`,
  - nếu tầng chứa cả hai: cùng độ sâu, chỉ cần so cha;
  - nếu chỉ chứa một: hai nút khác độ sâu, trả `false` mà không cần duyệt tiếp.
- Lưu ý anh em ruột (cùng cha) **không** phải anh em họ; đó là lý do phải so cha.

### Kiến thức cần có trước

- Duyệt cây theo tầng ([102. Binary Tree Level Order Traversal](#p0102)).
- Mang thêm thông tin (cha) cùng mỗi nút trong hàng đợi.

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, null, 4, null, 5]`, hỏi `x = 5`, `y = 4`:

```mermaid
flowchart TD
    N1["1 (tầng 0)"] --> N2["2 (tầng 1)"]
    N1 --> N3["3 (tầng 1)"]
    N2 --> N4["4 (tầng 2)<br/>cha: 2"]
    N3 --> N5["5 (tầng 2)<br/>cha: 3"]
```

Tầng 2 chứa cả 4 và 5, cha là 2 và 3 khác nhau, nên là anh em họ.

Quyết định sau mỗi tầng:

```mermaid
flowchart TD
    L["Duyệt một tầng, ghi cha của x, y nếu gặp"] --> Q{"Gặp bao nhiêu trong x, y?"}
    Q -- "0" --> N["Sang tầng tiếp"] --> L
    Q -- "1" --> F(["false: khác độ sâu"])
    Q -- "2" --> P{"Cha khác nhau?"}
    P -- "Có" --> T(["true"])
    P -- "Không" --> F2(["false: anh em ruột"])
```

### Các bước giải

1. Tầng đầu gồm `(gốc, không có cha)`.
2. Với mỗi tầng: tạo bảng `cha`; với mỗi nút, nếu giá trị là `x` hoặc `y` thì ghi cha của nó; đưa các con kèm cha là nút hiện tại vào tầng sau.
3. Nếu bảng có 2 mục, trả về cha của `x` khác cha của `y`. Nếu có 1 mục, trả `false`.
4. Chuyển sang tầng sau.

### Độ phức tạp

- **Thời gian:** O(n) trong trường hợp xấu nhất.
- **Bộ nhớ:** O(w), với w là độ rộng tầng lớn nhất.

### Sau bài này bạn nên biết

- Đọc định nghĩa để biết **cần thu thập thông tin gì** cho mỗi nút, rồi chọn cách duyệt cung cấp thông tin đó rẻ nhất.
- BFS theo tầng cho độ sâu miễn phí và cho phép dừng sớm.
- So sánh cha bằng **tham chiếu nút** (hoặc giá trị, vì các giá trị khác nhau), và gốc không có cha.

### Bài nâng cao gợi ý

- [102. Binary Tree Level Order Traversal](#p0102): duyệt theo tầng cơ bản.
- [2641. Cousins in Binary Tree II](#p2641): thay mỗi nút bằng tổng giá trị các anh em họ, cần tổng theo tầng và tổng theo cha.
- [863. All Nodes Distance K in Binary Tree](#p0863): dùng thông tin cha để đi ngược lên cây.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p0998"></a>998. Maximum Binary Tree II

**Độ khó:** Trung bình · **Tag:** Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-binary-tree-ii/) · [Lời giải 4 ngôn ngữ](../../medium/0998-maximum-binary-tree-ii/) · **[▶ Xem hoạt hình](../../medium/0998-maximum-binary-tree-ii/animation.html)**

### Bài toán hỏi gì

"Cây cực đại" được dựng từ một mảng giá trị khác nhau: phần tử lớn nhất làm gốc, phần mảng bên trái nó dựng cây con trái, phần bên phải dựng cây con phải, đệ quy (xem bài 654). Cho một cây cực đại và giá trị mới `val`; trả về cây mà cùng cách dựng sẽ tạo ra nếu `val` được **thêm vào cuối** mảng ban đầu.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `insertIntoMaxTree(root: TreeNode, val: int) → TreeNode`

```text
root = [4, 1, 3, null, null, 2], val = 5
→ [5, 4, null, 1, 3, null, null, 2]

root = [5, 2, 4, null, 1], val = 3
→ [5, 2, 4, null, 1, null, 3]

root = [5, 2, 3, null, 1], val = 4
→ [5, 2, 4, null, 1, 3]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây đã cho được dựng từ mảng `[1, 4, 2, 3]`. Thêm `5` vào cuối được `[1, 4, 2, 3, 5]`: số lớn nhất là `5` nên nó thành gốc mới. Mọi phần tử cũ đều đứng bên trái `5`, nên toàn bộ cây cũ trở thành cây con trái, còn bên phải để trống.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 100]`
- `1 ≤ Node.val ≤ 100`
- Các giá trị trong cây đôi một khác nhau
- `1 ≤ val ≤ 100`

### Cách nghĩ

- **Ngây thơ:** khôi phục mảng gốc (chính là duyệt trung thứ tự của cây), thêm `val` vào cuối, dựng lại cây từ đầu. Đúng nhưng O(n) tới O(n²) và lãng phí: gần như cả cây không đổi.
- **Câu hỏi mở khóa:** thêm vào **cuối** mảng thì ảnh hưởng tới những đâu? Theo dõi cách dựng:
  - Nếu `val` lớn hơn gốc, `val` thành phần tử lớn nhất mới. Mọi thứ đứng trước nó (cả mảng cũ) nằm bên trái, nên cây cũ trở thành con trái của `val`, không có con phải.
  - Nếu không, gốc giữ nguyên, phần bên trái gốc không đổi, còn `val` gia nhập phần bên phải. Lặp lại với con phải.
- Vậy chỉ có **sống phải** (đường đi liên tục sang phải từ gốc) bị ảnh hưởng. Đi xuống sống phải tới nút đầu tiên nhỏ hơn `val` (hoặc tới hết): `val` chiếm chỗ đó, và phần đuôi nhỏ hơn (đoạn mảng nằm ngay trước `val`) trở thành con trái của `val`.
- Sống phải của cây cực đại chính là một **ngăn xếp đơn điệu giảm**: đây cũng là lý do bài 654 giải được trong O(n) bằng ngăn xếp.

### Kiến thức cần có trước

- Cách dựng cây cực đại ([654. Maximum Binary Tree](#p0654)).
- Duyệt trung thứ tự của cây cực đại trả lại mảng gốc.
- Thao tác nối, cắt con trỏ trên cây.

### Ý tưởng và sơ đồ

Cây `[5, 2, 4, null, 1]` (mảng gốc `[2, 1, 5, 4]`), thêm `val = 3` (mảng mới `[2, 1, 5, 4, 3]`):

```mermaid
flowchart TD
    subgraph T1["Trước"]
        A5["5"] --> A2["2"]
        A5 --> A4["4"]
        A2 --> A1["1 (con phải)"]
    end
    subgraph T2["Sau: 4 > 3 nên đi tiếp, hết sống phải"]
        B5["5"] --> B2["2"]
        B5 --> B4["4"]
        B2 --> B1["1 (con phải)"]
        B4 --> B3["3 (con phải mới)"]
    end
```

Quyết định khi đi xuống sống phải:

```mermaid
flowchart TD
    S{"Cây rỗng hoặc val > gốc?"} -- "Có" --> N(["Nút mới val, con trái = gốc cũ"])
    S -- "Không" --> C["cur = gốc"]
    C --> Q{"cur.right tồn tại và lớn hơn val?"}
    Q -- "Có" --> M["cur = cur.right"] --> Q
    Q -- "Không" --> I["cur.right = nút val<br/>con trái = cur.right cũ"]
    I --> R(["Trả gốc"])
```

### Các bước giải

1. Nếu cây rỗng hoặc `val > root.val`: trả nút mới `val` với con trái là `root`.
2. `cur = root`; khi `cur.right` tồn tại và `cur.right.val > val`, đi sang `cur.right`.
3. Tạo nút `val` có con trái là `cur.right` cũ, gán nó làm `cur.right`.
4. Trả `root`.

### Độ phức tạp

- **Thời gian:** O(h), h là độ dài sống phải (tệ nhất O(n)).
- **Bộ nhớ:** O(1) ngoài nút mới.

### Sau bài này bạn nên biết

- Khi đề thay đổi dữ liệu nguồn một chút, hãy hỏi **phần nào của cấu trúc thực sự bị ảnh hưởng** thay vì dựng lại.
- Thêm vào cuối mảng chỉ chạm vào **sống phải**; thêm vào đầu thì chỉ chạm vào sống trái (đối xứng).
- Sống phải của cây cực đại tương ứng với ngăn xếp đơn điệu giảm: một mối liên hệ giữa cây và ngăn xếp đáng nhớ.
- Phần đuôi bị "cắt" phải gắn làm **con trái** của `val`, vì trong mảng nó đứng trước `val`.

### Bài nâng cao gợi ý

- [654. Maximum Binary Tree](#p0654): bài gốc; thử giải O(n) bằng ngăn xếp đơn điệu.
- [1008. Construct Binary Search Tree from Preorder Traversal](#p1008): dựng cây từ một thứ tự duyệt, cũng có lời giải O(n) bằng ngăn xếp.
- [84. Largest Rectangle in Histogram](07-ngan-xep.md#p0084): ngăn xếp đơn điệu kinh điển, cùng cấu trúc "phần tử lớn hơn gần nhất".

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Tree, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Tree)

---

## <a id="p1008"></a>1008. Construct Binary Search Tree from Preorder Traversal

**Độ khó:** Trung bình · **Tag:** Array, Stack, Tree, Binary Search Tree, Monotonic Stack, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/) · [Lời giải 4 ngôn ngữ](../../medium/1008-construct-binary-search-tree-from-preorder-traversal/) · **[▶ Xem hoạt hình](../../medium/1008-construct-binary-search-tree-from-preorder-traversal/animation.html)**

### Bài toán hỏi gì

Cho dãy giá trị (đôi một khác nhau) là kết quả duyệt **tiền thứ tự** (gốc, trái, phải) của một cây nhị phân tìm kiếm. Hãy dựng lại cây đó và trả về gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `bstFromPreorder(preorder: int[]) → TreeNode`

```text
preorder = [8, 5, 1, 7, 10, 12]
→ [8, 5, 10, 1, 7, null, 12]

preorder = [1, 3]
→ [1, null, 3]

preorder = [5]
→ [5]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Phần tử đầu `8` là gốc. Các số nhỏ hơn 8 là `5, 1, 7` tạo thành cây con trái có gốc `5` với hai con `1` và `7`. Các số lớn hơn là `10, 12` tạo thành cây con phải: gốc `10`, con phải `12`, chỗ con trái ghi `null`.

### Giới hạn

- `1 ≤ preorder.length ≤ 100`
- `1 ≤ preorder[i] ≤ 1000`
- Các giá trị trong `preorder` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** chèn lần lượt từng giá trị vào cây BST bắt đầu từ gốc. Chèn theo đúng thứ tự tiền thứ tự cho ra đúng cây ban đầu, nhưng mỗi lần chèn đi từ gốc xuống, tệ nhất O(n²) khi cây lệch.
- **Chia để trị:** phần tử đầu là gốc; các giá trị nhỏ hơn gốc đứng liền sau tạo thành cây con trái, phần còn lại là cây con phải. Đệ quy với **cận trên** (mỗi nút chỉ nhận giá trị nhỏ hơn cận) cho O(n).
- **Góc nhìn ngăn xếp:** đọc tiền thứ tự từ trái sang phải, ta luôn đi xuống. Giá trị mới `v`:
  - Nhỏ hơn nút vừa tạo: là **con trái** của nút đó.
  - Lớn hơn: phải "leo lên" tới tổ tiên sâu nhất còn nhỏ hơn `v`, và `v` là **con phải** của tổ tiên đó.
- Những nút đã bị leo qua sẽ không bao giờ nhận thêm con (mọi giá trị sau đều lớn hơn chúng và nằm bên phải của tổ tiên cao hơn). Vậy giữ một **ngăn xếp đơn điệu giảm** các nút "còn có thể nhận con phải": gặp `v` thì lấy ra mọi nút nhỏ hơn `v`; nút lấy ra cuối cùng là cha.

### Kiến thức cần có trước

- Tính chất cây nhị phân tìm kiếm: trái nhỏ hơn, phải lớn hơn (xem [98. Validate Binary Search Tree](#p0098)).
- Duyệt tiền thứ tự (xem [144. Binary Tree Preorder Traversal](#p0144)).
- Ngăn xếp đơn điệu.

### Ý tưởng và sơ đồ

Cây dựng từ `[8, 5, 1, 7, 10, 12]`:

```mermaid
flowchart TD
    N8["8"] --> N5["5"]
    N8 --> N10["10"]
    N5 --> N1["1"]
    N5 --> N7["7"]
    N10 --> N12["12 (con phải)"]
```

Ngăn xếp qua từng bước (đỉnh ở bên phải):

```mermaid
flowchart TD
    S1["Đọc 8: tạo gốc<br/>ngăn xếp: 8"] --> S2["Đọc 5: 5 < 8, con trái của 8<br/>ngăn xếp: 8, 5"]
    S2 --> S3["Đọc 1: 1 < 5, con trái của 5<br/>ngăn xếp: 8, 5, 1"]
    S3 --> S4["Đọc 7: lấy ra 1, 5 (đều < 7)<br/>cha là 5, 7 là con phải<br/>ngăn xếp: 8, 7"]
    S4 --> S5["Đọc 10: lấy ra 7, 8<br/>cha là 8, 10 là con phải<br/>ngăn xếp: 10"]
    S5 --> S6["Đọc 12: lấy ra 10<br/>cha là 10, 12 là con phải<br/>ngăn xếp: 12"]
```

### Các bước giải

1. Tạo gốc từ phần tử đầu, đẩy vào ngăn xếp.
2. Với mỗi giá trị `v` tiếp theo: tạo nút mới; đặt `parent` là đỉnh ngăn xếp.
3. Trong khi đỉnh ngăn xếp nhỏ hơn `v`: lấy ra và gán cho `parent`.
4. Nếu `parent.val < v` thì gắn nút mới làm con phải, ngược lại làm con trái.
5. Đẩy nút mới vào ngăn xếp. Cuối cùng trả về gốc.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy và lấy ra tối đa một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp khi dãy giảm dần (cây lệch trái).

### Sau bài này bạn nên biết

- Với BST, **một** thứ tự duyệt (tiền thứ tự) đã đủ để dựng lại cây, vì thứ tự trung tố chính là dãy đã sắp xếp. Cây nhị phân thường cần hai thứ tự.
- Ngăn xếp đơn điệu mô phỏng "đường đi từ gốc tới nút hiện tại" trong các bài duyệt tiền thứ tự.
- Cách đệ quy với cận trên cũng O(n) và rất đáng nhớ: mỗi lời gọi chỉ nhận giá trị nhỏ hơn cận của nó.
- Chèn từng phần tử từ gốc là đúng nhưng O(n²) khi cây lệch.

### Bài nâng cao gợi ý

- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105): dựng cây nhị phân thường từ tiền thứ tự và trung tố.
- [449. Serialize and Deserialize BST](#p0449): tận dụng chính bài này để giải mã chỉ từ tiền thứ tự.
- [889. Construct Binary Tree from Preorder and Postorder Traversal](#p0889): dựng cây từ hai thứ tự khác, có nhiều đáp án.
- [98. Validate Binary Search Tree](#p0098): kiểm tra BST bằng khoảng giá trị, cùng tư duy cận trên và cận dưới.

### Bài liên quan (cùng tag)

- [654. Maximum Binary Tree](#p0654) (Array, Binary Tree, Monotonic Stack, Stack, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Array, Binary Search Tree, Binary Tree, Tree)
- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173) (Binary Search Tree, Binary Tree, Stack, Tree)
- [897. Increasing Order Search Tree](#p0897) (Binary Search Tree, Binary Tree, Stack, Tree)
- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Binary Search Tree, Binary Tree, Tree)
- [1932. Merge BSTs to Create Single BST](#p1932) (Array, Binary Search Tree, Binary Tree, Tree)

---

## <a id="p1022"></a>1022. Sum of Root To Leaf Binary Numbers

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-root-to-leaf-binary-numbers/) · [Lời giải 4 ngôn ngữ](../../easy/1022-sum-of-root-to-leaf-binary-numbers/) · **[▶ Xem hoạt hình](../../easy/1022-sum-of-root-to-leaf-binary-numbers/animation.html)**

### Bài toán hỏi gì

Mỗi nút của cây nhị phân chứa một bit 0 hoặc 1. Đọc các bit từ gốc xuống một lá ta được một số nhị phân (gốc là bit cao nhất). Tính tổng các số đó trên mọi lá.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumRootToLeaf(root: TreeNode) → int`

```text
root = [1, 0, 1, 0, 1, 0, 1]
→ 22

root = [0]
→ 0

root = [1]
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Bốn đường từ gốc xuống lá đọc thành `100`, `101`, `110`, `111`, tức là 4, 5, 6, 7. Tổng là `4 + 5 + 6 + 7 = 22`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 1000]`
- `Node.val` là `0` hoặc `1`

### Cách nghĩ

- **Ngây thơ:** ghi lại đường đi thành chuỗi bit, tới lá thì đổi chuỗi sang số. Mỗi lá tốn O(h) để dựng và đổi chuỗi.
- **Câu hỏi then chốt:** khi đi thêm một bước xuống, số của đường đi thay đổi thế nào? Thêm một bit vào **cuối** số nhị phân nghĩa là **nhân đôi rồi cộng bit**: `cur = above * 2 + bit` (tương đương `(above << 1) | bit`).
- Vậy mỗi nút chỉ cần biết **một con số**: giá trị của đường đi phía trên nó. Ta mang con số này đi xuống cùng nút trong một lượt DFS; tới lá thì đó là số hoàn chỉnh.
- Đây là bài [129. Sum Root to Leaf Numbers](#p0129) đổi cơ số 10 thành cơ số 2: cùng mẫu **truyền trạng thái từ trên xuống**.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu bằng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094), [112. Path Sum](#p0112)).
- Biểu diễn nhị phân: thêm một chữ số vào cuối là nhân với cơ số rồi cộng.
- Bài cùng mẫu ở cơ số 10: [129. Sum Root to Leaf Numbers](#p0129).

### Ý tưởng và sơ đồ

Cây `[1, 0, 1, 0, 1, 0, 1]`, mỗi nút ghi giá trị đường đi tính tới nó:

```mermaid
flowchart TD
    R["1<br/>cur = 1"] --> L["0<br/>cur = 1·2+0 = 2"]
    R --> Rt["1<br/>cur = 1·2+1 = 3"]
    L --> LL["0<br/>cur = 4 (lá)"]
    L --> LR["1<br/>cur = 5 (lá)"]
    Rt --> RL["0<br/>cur = 6 (lá)"]
    Rt --> RR["1<br/>cur = 7 (lá)"]
```

Tổng các lá: 4 + 5 + 6 + 7 = 22. Không cần lưu chuỗi `100`, `101`, ... ở đâu cả.

### Các bước giải

1. Nếu cây rỗng, trả về 0; ngược lại đẩy `(root, 0)` vào ngăn xếp.
2. Lấy `(node, above)` ra, tính `cur = above * 2 + node.val`.
3. Nếu `node` là lá, cộng `cur` vào tổng.
4. Nếu không, đẩy từng con (khác rỗng) kèm `cur`.
5. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút xử lý một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, h là chiều cao cây (tệ nhất O(n)).

### Sau bài này bạn nên biết

- "Giá trị của đường đi" thường tính dần được: mang **trạng thái tích lũy** xuống thay vì lưu cả đường đi.
- Thêm chữ số vào cuối: `x * base + digit`. Với cơ số 2 có thể viết bằng phép dịch bit.
- Chỉ cộng tại **lá** (cả hai con rỗng), không phải tại mọi nút có con rỗng; nút chỉ có một con không phải lá.
- Đề đảm bảo kết quả vừa số nguyên 32 bit; nếu không, cần kiểu số lớn hơn.

### Bài nâng cao gợi ý

- [129. Sum Root to Leaf Numbers](#p0129): cùng mẫu với cơ số 10.
- [113. Path Sum II](#p0113): thay vì một con số, mang theo cả đường đi để liệt kê các đường có tổng cho trước.
- [1457. Pseudo-Palindromic Paths in a Binary Tree](#p1457): trạng thái mang xuống là mặt nạ bit chẵn lẻ của các chữ số.
- [257. Binary Tree Paths](#p0257): dựng chuỗi đường đi từ gốc đến lá.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p1026"></a>1026. Maximum Difference Between Node and Ancestor

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/) · [Lời giải 4 ngôn ngữ](../../medium/1026-maximum-difference-between-node-and-ancestor/) · **[▶ Xem hoạt hình](../../medium/1026-maximum-difference-between-node-and-ancestor/animation.html)**

### Bài toán hỏi gì

Trong cây nhị phân, xét mọi cặp nút mà nút này là **tổ tiên** của nút kia. Tìm hiệu tuyệt đối lớn nhất giữa giá trị của hai nút trong một cặp như vậy.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxAncestorDiff(root: TreeNode) → int`

```text
root = [8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13]
→ 7

root = [1, null, 2, null, 0, 3]
→ 3

root = [5, 5]
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Gốc `8` là tổ tiên của nút `1` (đường đi 8, 3, 1), hiệu là `8 - 1 = 7`. Các cặp khác đều kém hơn, chẳng hạn `14 - 8 = 6`. Hiệu giữa `14` và `1` tuy lớn hơn nhưng hai nút này không phải tổ tiên của nhau.

### Giới hạn

- Số nút của cây nằm trong khoảng `[2, 5000]`
- `0 ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, duyệt toàn bộ cây con của nó và so sánh. Cây lệch (dạng đường thẳng) cho O(n²).
- **Câu hỏi then chốt:** cố định một nút `x`, tổ tiên nào cho hiệu lớn nhất với `x`? Chỉ có thể là tổ tiên **nhỏ nhất** hoặc **lớn nhất** trên đường từ gốc tới `x`. Không cần nhớ cả đường đi, chỉ cần hai con số.
- Vậy ta **mang `min` và `max` của đường đi xuống** theo từng nút (mẫu truyền trạng thái từ trên xuống, như [98. Validate Binary Search Tree](#p0098) mang khoảng `(lo, hi)`). Tại mỗi nút, cập nhật `min`, `max` với giá trị của nút; `max - min` là hiệu tốt nhất có đầu dưới là nút này.
- Gộp nút vào `min`/`max` trước khi tính là an toàn: nếu nút đó chính là cực trị thì `max - min` vẫn là hiệu của hai nút trên cùng một đường, nên đúng là một cặp tổ tiên - hậu duệ (hoặc bằng 0).
- **Cách nhìn từ dưới lên** cũng được: mỗi cây con trả về `min`, `max` của nó, và tại mỗi nút so giá trị nút với hai số đó. Cả hai đều O(n).

### Kiến thức cần có trước

- DFS trên cây bằng ngăn xếp tường minh ([94. Binary Tree Inorder Traversal](#p0094)).
- Mẫu mang ràng buộc / trạng thái từ gốc xuống ([98. Validate Binary Search Tree](#p0098), [129. Sum Root to Leaf Numbers](#p0129)).

### Ý tưởng và sơ đồ

Cây `[8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13]`, mỗi nút ghi `(min, max)` của đường đi từ gốc tới nó, sau khi đã gộp chính nút:

```mermaid
flowchart TD
    N8["8<br/>(8, 8): 0"] --> N3["3<br/>(3, 8): 5"]
    N8 --> N10["10<br/>(8, 10): 2"]
    N3 --> N1["1<br/>(1, 8): 7 ✓"]
    N3 --> N6["6<br/>(3, 8): 5"]
    N6 --> N4["4<br/>(3, 8): 5"]
    N6 --> N7["7<br/>(3, 8): 5"]
    N10 --> N14["14<br/>(8, 14): 6"]
    N14 --> N13["13<br/>(8, 14): 6"]
```

Lớn nhất là 7, tại nút `1` với tổ tiên `8`.

Xử lý mỗi phần tử trên ngăn xếp:

```mermaid
flowchart TD
    P["Lấy (node, lo, hi)"] --> U["lo = min(lo, node.val)<br/>hi = max(hi, node.val)"]
    U --> B["best = max(best, hi - lo)"]
    B --> C["Đẩy từng con khác rỗng<br/>kèm (lo, hi)"]
```

### Các bước giải

1. Đẩy `(root, root.val, root.val)` vào ngăn xếp; `best = 0`.
2. Lấy `(node, lo, hi)`, cập nhật `lo`, `hi` với `node.val`.
3. Cập nhật `best = max(best, hi - lo)`.
4. Đẩy các con khác rỗng kèm `lo`, `hi` mới.
5. Ngăn xếp rỗng thì trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút xử lý một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, tệ nhất O(n) với cây lệch.

### Sau bài này bạn nên biết

- Với câu hỏi "tốt nhất trên mọi cặp tổ tiên - hậu duệ", hãy hỏi: **cần nhớ gì về tổ tiên** để trả lời cho nút hiện tại? Thường chỉ là vài con số tóm tắt.
- `min`/`max` là bản tóm tắt đủ cho hiệu tuyệt đối lớn nhất (giống bài mua bán cổ phiếu [121. Best Time to Buy and Sell Stock](10-quy-hoach-dong.md#p0121) trên mảng).
- Có hai hướng cho bài cây: **từ trên xuống** (mang trạng thái theo đường đi) và **từ dưới lên** (cây con trả kết quả lên). Chọn hướng khớp với định nghĩa của bài.
- Mỗi nhánh cần trạng thái riêng: truyền theo tham số / phần tử ngăn xếp, đừng dùng biến chung bị nhánh khác ghi đè.

### Bài nâng cao gợi ý

- [124. Binary Tree Maximum Path Sum](#p0124): tổng đường đi lớn nhất, kết hợp kết quả từ dưới lên của hai cây con.
- [543. Diameter of Binary Tree](#p0543): mẫu từ dưới lên, mỗi nút ghép độ sâu hai con.
- [1372. Longest ZigZag Path in a Binary Tree](#p1372): mang trạng thái (hướng vừa đi, độ dài) xuống theo đường đi.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p1028"></a>1028. Recover a Tree From Preorder Traversal

**Độ khó:** Khó · **Tag:** String, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/) · [Lời giải 4 ngôn ngữ](../../hard/1028-recover-a-tree-from-preorder-traversal/) · **[▶ Xem hoạt hình](../../hard/1028-recover-a-tree-from-preorder-traversal/animation.html)**

### Bài toán hỏi gì

Một cây nhị phân được ghi ra theo thứ tự **preorder** thành một chuỗi: trước mỗi giá trị là số dấu `-` bằng độ sâu của nút. Nút chỉ có một con thì con đó luôn là con trái. Hãy dựng lại cây từ chuỗi này.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `recoverFromPreorder(traversal: string) → TreeNode`

```text
traversal = "1-2--3--4-5--6--7"
→ [1, 2, 5, 3, 4, 6, 7]

traversal = "1-2--3---4-5--6---7"
→ [1, 2, 5, 3, null, 6, null, 4, null, 7]

traversal = "1-401--349---90--88"
→ [1, 401, null, 349, 88, 90]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

`1` không có dấu `-` nên là gốc. `2` và `5` có một dấu `-` nên là hai con của gốc. `3` và `4` đứng sau `2` với hai dấu `-` nên là hai con của `2`; tương tự, `6` và `7` là hai con của `5`.

### Giới hạn

- Số nút của cây ban đầu nằm trong khoảng `[1, 1000]`
- `1 ≤ Node.val ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** viết hàm đệ quy "dựng cây con ở độ sâu `d`", mỗi lần lại quét chuỗi tìm các nút độ sâu `d + 1`. Dễ rối và có thể quét lại nhiều lần, tới O(n²) trên cây lệch.
- **Câu hỏi then chốt:** khi đọc tới một nút mới ở độ sâu `d`, **cha của nó là ai**? Trong preorder, ta luôn đi sâu xuống trước rồi mới quay lên. Vậy cha chính là **nút gần nhất đã gặp ở độ sâu `d − 1`**, và nút đó luôn nằm trên **đường đi hiện tại** từ gốc xuống.
- Đường đi hiện tại là một **ngăn xếp**: phần tử thứ `k` là nút mới nhất ở độ sâu `k`. Gặp nút độ sâu `d`: bỏ (pop) mọi nút sâu hơn hoặc bằng `d` cho tới khi ngăn xếp còn đúng `d` phần tử. Đỉnh ngăn xếp là cha.
- Gắn vào bên nào? Preorder thăm con trái trước, và đề bảo con duy nhất luôn ở bên trái. Nên: nếu ô trái của cha còn trống thì gắn trái, ngược lại gắn phải.
- Mỗi nút vào và ra ngăn xếp đúng một lần, chuỗi được đọc một lượt: O(n). Đây là cùng tư duy "ngăn xếp giữ đường đi" như khi duyệt cây không đệ quy.

### Kiến thức cần có trước

- Duyệt preorder của cây nhị phân ([144. Binary Tree Preorder Traversal](#p0144)).
- Ngăn xếp để mô phỏng đệ quy ([94. Binary Tree Inorder Traversal](#p0094)).
- Đọc số nhiều chữ số từ chuỗi (tích luỹ `val = val * 10 + chữ số`).

### Ý tưởng và sơ đồ

Với chuỗi `1-2--3--4-5--6--7`, ngăn xếp (từ đáy lên đỉnh) thay đổi như sau:

```mermaid
flowchart LR
    A["đọc 1, sâu 0<br/>stack: 1"] --> B["đọc 2, sâu 1<br/>cha 1, gắn trái<br/>stack: 1,2"]
    B --> C["đọc 3, sâu 2<br/>cha 2, gắn trái<br/>stack: 1,2,3"]
    C --> D["đọc 4, sâu 2<br/>pop 3, cha 2, gắn phải<br/>stack: 1,2,4"]
    D --> E["đọc 5, sâu 1<br/>pop 4, 2; cha 1, gắn phải<br/>stack: 1,5"]
    E --> F["6, 7 tương tự<br/>thành con của 5"]
```

Cây thu được:

```mermaid
flowchart TD
    N1["1"] --> N2["2"]
    N1 --> N5["5"]
    N2 --> N3["3"]
    N2 --> N4["4"]
    N5 --> N6["6"]
    N5 --> N7["7"]
```

Quyết định cho mỗi nút mới:

```mermaid
flowchart TD
    S["Nút mới, độ sâu d"] --> P{"Số phần tử stack > d?"}
    P -- "Có" --> POP["pop"] --> P
    P -- "Không" --> T{"Stack rỗng?"}
    T -- "Có" --> ROOT["Đây là gốc"]
    T -- "Không" --> L{"Con trái của đỉnh trống?"}
    L -- "Có" --> GL["Gắn làm con trái"]
    L -- "Không" --> GR["Gắn làm con phải"]
    ROOT --> PUSH["push nút mới"]
    GL --> PUSH
    GR --> PUSH
```

### Các bước giải

1. Duyệt chuỗi với chỉ số `i`. Đếm số dấu `-` liên tiếp được độ sâu `d`.
2. Đọc các chữ số tiếp theo thành giá trị `val`, tạo nút mới.
3. Pop ngăn xếp cho tới khi kích thước bằng `d`.
4. Nếu ngăn xếp không rỗng, gắn nút mới vào đỉnh: trái nếu còn trống, không thì phải.
5. Push nút mới. Lặp tới hết chuỗi.
6. Trả về phần tử đáy ngăn xếp (gốc).

### Độ phức tạp

- **Thời gian:** O(n) với n là độ dài chuỗi: mỗi ký tự đọc một lần, mỗi nút push/pop tối đa một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, h là chiều cao cây (chưa kể bản thân cây).

### Sau bài này bạn nên biết

- Trong preorder, **cha của một nút là nút gần nhất trên đường đi hiện tại có độ sâu nhỏ hơn đúng 1**. "Đường đi hiện tại" luôn là một ngăn xếp.
- Khi dữ liệu cho sẵn độ sâu (số dấu `-`, mức thụt lề, cấp tiêu đề), dùng **kích thước ngăn xếp làm độ sâu** là cách gọn nhất để dựng cây.
- Cạm bẫy: giá trị có nhiều chữ số; đừng đọc từng ký tự như một nút. Và nhớ dừng đọc số khi gặp `-` hoặc hết chuỗi.

### Bài nâng cao gợi ý

- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105): dựng cây từ preorder và inorder, một cách khác để bù thông tin cấu trúc mà preorder thiếu.
- [331. Verify Preorder Serialization of a Binary Tree](04-xu-ly-chuoi.md#p0331): kiểm tra một chuỗi preorder có hợp lệ không, cũng đếm "chỗ trống" theo kiểu ngăn xếp.
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297): tự thiết kế cách ghi cây ra chuỗi và đọc lại.
- [606. Construct String from Binary Tree](04-xu-ly-chuoi.md#p0606): chiều ngược lại, ghi cây thành chuỗi có dấu ngoặc.

### Bài liên quan (cùng tag)

- [257. Binary Tree Paths](#p0257) (Binary Tree, Depth-First Search, String, Tree)
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Binary Tree, Depth-First Search, String, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Tree, Depth-First Search, String, Tree)
- [606. Construct String from Binary Tree](04-xu-ly-chuoi.md#p0606) (Binary Tree, Depth-First Search, String, Tree)
- [988. Smallest String Starting From Leaf](#p0988) (Binary Tree, Depth-First Search, String, Tree)
- [2096. Step-By-Step Directions From a Binary Tree Node to Another](#p2096) (Binary Tree, Depth-First Search, String, Tree)

---

## <a id="p1038"></a>1038. Binary Search Tree to Greater Sum Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-search-tree-to-greater-sum-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1038-binary-search-tree-to-greater-sum-tree/) · **[▶ Xem hoạt hình](../../medium/1038-binary-search-tree-to-greater-sum-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân tìm kiếm (BST) với các giá trị khác nhau. Hãy sửa từng nút để nó chứa tổng của chính giá trị cũ cộng mọi giá trị **lớn hơn** nó trong cây, rồi trả lại chính gốc đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `bstToGst(root: TreeNode) → TreeNode`

```text
root = [4, 1, 6, 0, 2, 5, 7, null, null, null, 3, null, null, null, 8]
→ [30, 36, 21, 36, 35, 26, 15, null, null, null, 33, null, null, null, 8]

root = [0, null, 1]
→ [1, null, 1]

root = [5]
→ [5]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Nút lớn nhất `8` giữ nguyên. Nút `7` thành `7 + 8 = 15`, nút `6` thành `6 + 7 + 8 = 21`, nút `5` thành `26`. Gốc `4` thành `4 + 5 + 6 + 7 + 8 = 30`. Tiếp tục với các giá trị nhỏ hơn được `33`, `35`, `36`, và nút `0` cũng là `36`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 100]`
- `0 ≤ Node.val ≤ 100`
- Các giá trị trong cây đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, duyệt cả cây để cộng các giá trị lớn hơn. O(n²) và còn phải cẩn thận không đọc nhầm giá trị đã bị sửa.
- **Câu hỏi mở khóa:** nếu các giá trị được xếp thành một dãy **giảm dần**, thì "tổng các giá trị lớn hơn hoặc bằng x" chỉ là **tổng chạy** từ đầu dãy tới x. Vậy làm sao đi qua BST theo thứ tự giảm dần?
- Duyệt trung thứ tự (trái, gốc, phải) của BST cho dãy **tăng dần**. Đảo gương lại (phải, gốc, trái) sẽ cho dãy **giảm dần**.
- Kết hợp: duyệt phải-gốc-trái, giữ biến `running`; tới mỗi nút thì cộng giá trị vào `running` rồi ghi đè. Vì nút được ghi đè **sau** khi mọi nút lớn hơn đã được cộng, và các nút nhỏ hơn chỉ được xử lý sau đó, ta không bao giờ đọc nhầm giá trị đã sửa.
- Lời giải của repo dùng ngăn xếp tường minh để tránh đệ quy sâu khi cây lệch.

### Kiến thức cần có trước

- Tính chất BST: mọi nút bên trái nhỏ hơn, bên phải lớn hơn.
- Duyệt trung thứ tự bằng đệ quy và bằng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094)).
- Ý tưởng tổng tiền tố / tổng chạy.

### Ý tưởng và sơ đồ

Với cây `[2, 1, 3]`, thứ tự phải-gốc-trái là 3, 2, 1:

```mermaid
flowchart LR
    S["running = 0"] --> A["Thăm 3<br/>running = 3<br/>nút 3 thành 3"]
    A --> B["Thăm 2<br/>running = 5<br/>nút 2 thành 5"]
    B --> C["Thăm 1<br/>running = 6<br/>nút 1 thành 6"]
    C --> R(["Cây mới [5, 6, 3]"])
```

Vòng lặp với ngăn xếp: đi hết về bên phải, lấy nút ra xử lý, rồi rẽ trái một bước.

```mermaid
flowchart TD
    L{"Còn node hoặc ngăn xếp khác rỗng?"} -- "Không" --> R(["Trả gốc"])
    L -- "Có" --> P["Đẩy node và đi sang phải<br/>cho tới khi node rỗng"]
    P --> O["Lấy node ở đỉnh ngăn xếp<br/>running += node.val<br/>node.val = running"]
    O --> T["node = node.left"] --> L
```

### Các bước giải

1. Đặt `running = 0`, ngăn xếp rỗng, `node = root`.
2. Đẩy `node` vào ngăn xếp và đi sang phải cho đến khi gặp rỗng.
3. Lấy nút ở đỉnh ra, cộng giá trị vào `running`, gán `node.val = running`.
4. Chuyển sang con trái và lặp lại từ bước 2 cho tới khi cả ngăn xếp lẫn `node` đều rỗng.
5. Trả `root`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy và lấy ra đúng một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, h là chiều cao cây.

### Sau bài này bạn nên biết

- Duyệt trung thứ tự **ngược** (phải, gốc, trái) liệt kê BST theo thứ tự giảm dần; rất hữu ích khi cần "mọi thứ lớn hơn".
- Biến trạng thái chung (`running`) đi theo thứ tự duyệt là một mẫu phổ biến: phần tử thứ k, kiểm tra BST hợp lệ, khôi phục BST.
- Khi vừa đọc vừa ghi đè dữ liệu, hãy chắc chắn thứ tự duyệt không đọc lại giá trị đã sửa.
- Đệ quy cũng được, nhưng cây lệch có thể sâu n tầng; ngăn xếp tường minh an toàn hơn.

### Bài nâng cao gợi ý

- [538. Convert BST to Greater Tree](#p0538): cùng bài toán, dùng để luyện lại bằng đệ quy hoặc duyệt Morris với O(1) bộ nhớ.
- [230. Kth Smallest Element in a BST](#p0230): duyệt trung thứ tự và dừng giữa chừng.
- [99. Recover Binary Search Tree](#p0099): khôi phục BST bị đổi chỗ hai nút, cũng dựa vào dãy trung thứ tự.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [230. Kth Smallest Element in a BST](#p0230) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [501. Find Mode in Binary Search Tree](#p0501) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p1080"></a>1080. Insufficient Nodes in Root to Leaf Paths

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/insufficient-nodes-in-root-to-leaf-paths/) · [Lời giải 4 ngôn ngữ](../../medium/1080-insufficient-nodes-in-root-to-leaf-paths/) · **[▶ Xem hoạt hình](../../medium/1080-insufficient-nodes-in-root-to-leaf-paths/animation.html)**

### Bài toán hỏi gì

Cho cây nhị phân và một ngưỡng `limit`. Một nút là "không đủ" nếu **mọi** đường đi từ gốc xuống lá đi qua nó đều có tổng nhỏ hơn `limit`. Xóa đồng thời mọi nút như vậy và trả về cây còn lại (có thể rỗng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sufficientSubset(root: TreeNode, limit: int) → TreeNode`

```text
root = [1, 2, 3, 4, -99, -99, 7, 8, 9, -99, -99, 12, 13, -99, 14]
limit = 1
→ [1, 2, 3, 4, null, null, 7, 8, 9, null, 14]

root = [5, 4, 8, 11, null, 17, 4, 7, 1, null, null, 5, 3], limit = 22
→ [5, 4, 8, 11, null, 17, 4, 7, null, null, null, 5]

root = [1, 2, -3, -5, null, 4, null], limit = -1
→ [1, null, -3, 4]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Ở ví dụ thứ ba, đường `1, 2, -5` có tổng `-2`, nhỏ hơn `limit = -1`. Hai nút `2` và `-5` chỉ nằm trên đường này nên bị xoá. Đường `1, -3, 4` có tổng 2, đủ ngưỡng, nên ba nút `1`, `-3`, `4` được giữ lại.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 5000]`
- `-10⁵ ≤ Node.val ≤ 10⁵`
- `-10⁹ ≤ limit ≤ 10⁹`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, liệt kê mọi đường gốc-lá đi qua nó và kiểm tra. Mỗi nút lại duyệt cả cây con, tốn O(n · h) hoặc tệ hơn, và còn phải cẩn thận "xóa đồng thời".
- **Đổi góc nhìn:** một đường gốc-lá đi qua nút `v` gồm hai phần: đoạn từ gốc tới cha của `v` (tổng đã biết khi đi xuống) và một đường từ `v` xuống một lá trong cây con. Vậy `v` được giữ khi và chỉ khi **có ít nhất một lá trong cây con của `v`** mà tổng cả đường tới lá đó đạt `limit`.
- Câu "có ít nhất một" truyền ngược lên rất tự nhiên: `v` giữ lại ⇔ con trái giữ lại **hoặc** con phải giữ lại. Lá thì kiểm tra trực tiếp. Đây là dạng **duyệt hậu thứ tự** (post-order): thông tin tổng đi xuống, quyết định giữ/xóa đi lên.
- **Bẫy:** nút chỉ có một con. Con bị thiếu không phải là một đường đi, nên nó không thể "cứu" nút cha. Nếu coi con rỗng như một lá có tổng hiện tại, ta sẽ giữ sai những nút lẽ ra phải xóa.
- Vì quyết định của nút cha chỉ phụ thuộc vào kết quả của con, việc cắt con ngay khi quay về không ảnh hưởng tới phán đoán của nút khác: "xóa đồng thời" được đảm bảo.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu, đặc biệt duyệt hậu thứ tự.
- Truyền tổng đường đi từ gốc xuống như trong [112. Path Sum](#p0112).
- Sửa con trỏ con khi quay lui để cắt cây con.

### Ý tưởng và sơ đồ

Quyết định tại một nút:

```mermaid
flowchart TD
    N["Nút v, tổng tới v = total"] --> L{"v là lá?"}
    L -- "Có" --> LEAF(["giữ ⇔ total ≥ limit"])
    L -- "Không" --> C["Đệ quy vào các con đang tồn tại<br/>(con thiếu tính là 'không giữ')"]
    C --> CUT["Con nào trả 'không giữ' thì gán null"]
    CUT --> RES(["giữ v ⇔ còn ít nhất một con"])
```

Ví dụ cây `[1, 2, -3, -5, null, 4]` với `limit = -1`:

```mermaid
flowchart TD
    A["1 (tổng 1)"] --> B["2 (tổng 3)"]
    A --> C["-3 (tổng -2)"]
    B --> D["-5 (tổng -2)<br/>lá: -2 < -1 → xóa"]
    C --> E["4 (tổng 2)<br/>lá: 2 ≥ -1 → giữ"]
    D -. "con duy nhất bị xóa" .-> B2["2 không còn con → xóa"]
```

Kết quả: `[1, null, -3, 4]`. Nút `2` bị xóa dù tổng tới nó là 3, vì đường duy nhất qua nó kết thúc ở lá không đạt ngưỡng.

### Các bước giải

1. Hàm `keep(node, above)`: tính `total = above + node.val`.
2. Nếu `node` là lá, trả `total >= limit`.
3. Với con trái (nếu có) gọi `keep(left, total)`; nếu sai, gán `node.left = null`. Làm tương tự với con phải. Con không tồn tại tính là sai.
4. Trả về `leftOk || rightOk`.
5. Đáp án: `root` nếu `keep(root, 0)` đúng, ngược lại `null`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy, h là chiều cao cây (tới 5000 với cây lệch, nên Python cần nâng giới hạn đệ quy).

### Sau bài này bạn nên biết

- Mẫu **"thông tin xuống, quyết định lên"**: tham số mang dữ liệu từ gốc (tổng tiền tố), giá trị trả về mang kết luận từ lá.
- Cắt cây con ngay lúc quay về là cách gọn nhất để "xóa đồng thời" theo một điều kiện bottom-up.
- Luôn tách riêng trường hợp lá và trường hợp thiếu một con trong bài về đường gốc-lá.

### Bài nâng cao gợi ý

- [112. Path Sum](#p0112): kiểm tra có đường gốc-lá đạt tổng cho trước, nền tảng của bài này.
- [113. Path Sum II](#p0113): liệt kê mọi đường gốc-lá có tổng cho trước.
- [814. Binary Tree Pruning](#p0814): cùng kỹ thuật cắt cây con theo kết quả hậu thứ tự.
- [124. Binary Tree Maximum Path Sum](#p0124): tổng đường đi lớn nhất, kết hợp thông tin hai cây con khó hơn.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p1110"></a>1110. Delete Nodes And Return Forest

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-nodes-and-return-forest/) · [Lời giải 4 ngôn ngữ](../../medium/1110-delete-nodes-and-return-forest/) · **[▶ Xem hoạt hình](../../medium/1110-delete-nodes-and-return-forest/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân có các giá trị khác nhau và một danh sách giá trị cần xoá. Xoá hết các nút đó; phần còn lại vỡ thành nhiều cây nhỏ (một "rừng"). Trả về gốc của từng cây nhỏ, thứ tự nào cũng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `delNodes(root: TreeNode, to_delete: int[]) → TreeNode[]`

```text
root = [1, 2, 3, 4, 5, 6, 7], to_delete = [3, 5]
→ [[1, 2, null, 4], [6], [7]]

root = [1, 2, 4, null, 3], to_delete = [3]
→ [[1, 2, 4]]

root = [1], to_delete = [1]
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Thứ tự các phần tử trong kết quả không quan trọng.

### Giải thích ví dụ

Xoá nút `3` làm hai con của nó là `6` và `7` tách ra thành hai cây riêng. Xoá nút `5` (một lá) làm nút `2` mất con phải. Phần còn lại quanh gốc `1` là cây `[1, 2, null, 4]`, nên rừng có 3 cây.

### Giới hạn

- Số nút của cây đã cho không quá `1000`
- Mỗi nút có một giá trị riêng, nằm trong khoảng từ `1` đến `1000`
- `to_delete.length ≤ 1000`
- `to_delete` chứa các giá trị khác nhau trong khoảng từ `1` đến `1000`

### Cách nghĩ

- **Ngây thơ:** xoá từng giá trị một: tìm nút, tách nó khỏi cha, đưa hai con vào danh sách gốc, rồi lặp lại. Mỗi lần xoá phải tìm nút và tìm cha, lại phải sửa danh sách gốc khi một gốc cũ bị xoá. Dễ sai và có thể tới O(n·d).
- **Đặt câu hỏi đúng:** một nút còn sống trở thành **gốc** của một cây con khi nào? Đúng khi **cha của nó bị xoá** (hoặc nó là gốc ban đầu, coi như "cha đã mất"). Vậy chỉ cần truyền xuống một cờ duy nhất: *cha mình có bị xoá không?*
- Câu hỏi thứ hai: làm sao **cắt cạnh** tới nút bị xoá? Hãy để hàm duyệt con **trả về** thứ cần treo dưới cha: chính nút con nếu nó sống, `null` nếu nó bị xoá. Phép gán `node.left = visit(node.left, ...)` vừa duyệt vừa cắt cạnh, không cần tìm cha riêng.
- Kiểm tra "giá trị này có bị xoá không" lặp lại nhiều lần, nên đưa danh sách cần xoá vào **tập băm** để tra O(1).
- Kết quả: một lượt DFS duy nhất, thông tin đi xuống (cờ cha bị xoá) và đi lên (nút trả về để treo).

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu bằng đệ quy ([104. Maximum Depth of Binary Tree](#p0104), [144. Binary Tree Preorder Traversal](#p0144)).
- Kỹ thuật "hàm đệ quy trả về cây con đã sửa" để thay đổi cấu trúc cây tại chỗ (giống [450. Delete Node in a BST](#p0450)).
- Tập băm (`set`, `Set`, `HashSet`).

### Ý tưởng và sơ đồ

Mỗi lần gọi `visit(node, parentGone)` làm ba việc: quyết định nút có bị xoá (`gone`), ghi nhận nó là gốc mới nếu cha đã mất mà nó còn sống, rồi gọi xuống hai con với cờ `gone` của chính nó.

```mermaid
flowchart TD
    V["visit(node, parentGone)"] --> N{"node rỗng?"}
    N -- "Có" --> R0(["trả về null"])
    N -- "Không" --> G["gone = node.val có trong tập xoá"]
    G --> Q{"parentGone và không gone?"}
    Q -- "Có" --> ADD["thêm node vào rừng<br/>(gốc của cây mới)"]
    Q -- "Không" --> CH
    ADD --> CH["node.left = visit(left, gone)<br/>node.right = visit(right, gone)"]
    CH --> RET{"gone?"}
    RET -- "Có" --> RN(["trả về null: cha cắt cạnh"])
    RET -- "Không" --> RS(["trả về node"])
```

Ví dụ cây `[1, 2, 3, 4, 5, 6, 7]`, xoá `{3, 5}`:

```mermaid
flowchart TD
    A["1: cha giả đã mất, còn sống<br/>→ gốc mới"] --> B["2: còn sống, cha sống"]
    A -. "cắt" .-> C["3: bị xoá"]
    B --> D["4: còn sống"]
    B -. "cắt" .-> E["5: bị xoá"]
    C --> F["6: cha bị xoá<br/>→ gốc mới"]
    C --> G["7: cha bị xoá<br/>→ gốc mới"]
```

Rừng kết quả: `[1, 2, null, 4]`, `[6]`, `[7]`. Nút 5 là lá bị xoá nên không sinh ra cây nào; nút 3 bị xoá làm hai con 6 và 7 thành gốc.

### Các bước giải

1. Đưa các giá trị cần xoá vào tập `doomed`; tạo danh sách `forest` rỗng.
2. Viết `visit(node, parentGone)`: nếu `node` rỗng, trả về `null`.
3. Tính `gone = node.val in doomed`. Nếu `parentGone` và không `gone`, thêm `node` vào `forest`.
4. Gán `node.left = visit(node.left, gone)` và `node.right = visit(node.right, gone)`.
5. Trả về `null` nếu `gone`, ngược lại trả về `node`.
6. Gọi `visit(root, true)` và trả về `forest`.

### Độ phức tạp

- **Thời gian:** O(n + d): mỗi nút được thăm một lần, mỗi giá trị cần xoá được đưa vào tập một lần.
- **Bộ nhớ:** O(h + d): độ sâu đệ quy h và tập băm.

### Sau bài này bạn nên biết

- Mẫu **"cờ từ cha truyền xuống"**: tính chất của một nút (ở đây: có phải gốc mới không) thường chỉ phụ thuộc vào cha, nên truyền nó qua tham số đệ quy thay vì tìm lại cha.
- Mẫu **"trả về cây con đã sửa"**: `node.left = f(node.left)` là cách gọn nhất để xoá hay thay nút trong cây mà không cần con trỏ cha.
- Phải ghi nhận gốc mới **trước** khi cắt cạnh, và phải cắt cạnh tới nút bị xoá; nếu quên cắt, cây trả về vẫn "nhìn thấy" phần đã xoá.
- Cách coi gốc ban đầu như có một "cha đã mất" giúp bỏ được trường hợp đặc biệt cho gốc.

### Bài nâng cao gợi ý

- [450. Delete Node in a BST](#p0450): xoá một nút trong cây tìm kiếm nhị phân, cũng dùng mẫu trả về cây con đã sửa.
- [1325. Delete Leaves With a Given Value](#p1325): xoá lá theo giá trị, lặp lại khi cha trở thành lá; duyệt hậu thứ tự xử lý gọn.
- [979. Distribute Coins in Binary Tree](#p0979): thông tin đi lên từ con về cha trong một lượt DFS.
- [114. Flatten Binary Tree to Linked List](#p0114): thay đổi cấu trúc cây tại chỗ thành danh sách liên kết.

### Bài liên quan (cùng tag)

- [1932. Merge BSTs to Create Single BST](#p1932) (Array, Binary Tree, Depth-First Search, Hash Table, Tree)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (Array, Binary Tree, Hash Table, Tree)
- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106) (Array, Binary Tree, Hash Table, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, Depth-First Search, Hash Table, Tree)
- [652. Find Duplicate Subtrees](#p0652) (Binary Tree, Depth-First Search, Hash Table, Tree)
- [653. Two Sum IV - Input is a BST](#p0653) (Binary Tree, Depth-First Search, Hash Table, Tree)

---

## <a id="p1123"></a>1123. Lowest Common Ancestor of Deepest Leaves

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/) · [Lời giải 4 ngôn ngữ](../../medium/1123-lowest-common-ancestor-of-deepest-leaves/) · **[▶ Xem hoạt hình](../../medium/1123-lowest-common-ancestor-of-deepest-leaves/animation.html)**

### Bài toán hỏi gì

Trong một cây nhị phân, xét các lá nằm ở độ sâu lớn nhất. Hãy trả về nút thấp nhất mà cây con của nó chứa **tất cả** các lá sâu nhất đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `lcaDeepestLeaves(root: TreeNode) → TreeNode`

```text
root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]
→ [2, 7, 4]

root = [1]
→ [1]

root = [0, 1, 3, null, 2]
→ [2]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Các lá sâu nhất là `7` và `4`, cùng ở độ sâu 3 và cùng là con của nút `2`. Nút thấp nhất chứa cả hai trong cây con chính là `2`, nên trả về cây `[2, 7, 4]`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 1000]`
- `0 ≤ Node.val ≤ 1000`
- Giá trị của các nút trong cây đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** chạy BFS để tìm độ sâu lớn nhất và danh sách lá sâu nhất, rồi tìm tổ tiên chung thấp nhất (LCA) của cả nhóm, ví dụ bằng cách áp dụng LCA hai nút ([236. Lowest Common Ancestor of a Binary Tree](#p0236)) lặp lại. Làm được, nhưng phải đi cây nhiều lượt và cài đặt khá dài.
- **Câu hỏi mở khóa:** đứng ở một nút, ta cần biết gì từ hai cây con để trả lời *cho riêng cây con của nút này*? Chỉ cần hai thứ: **chiều cao** của mỗi bên và **đáp án** của mỗi bên.
- **So chiều cao là đủ:** nếu bên trái cao hơn, mọi lá sâu nhất đều nằm bên trái, nên đáp án chính là đáp án của bên trái. Ngược lại với bên phải. Nếu hai bên cao bằng nhau, lá sâu nhất có ở cả hai phía, và nút hiện tại là nơi thấp nhất "gom" được chúng.
- Đây là mẫu **DP trên cây**: mỗi cây con trả lên một cặp `(chiều cao, đáp án)`, cha ghép lại trong O(1). Một lượt duyệt hậu thứ tự (post-order) là xong, không cần tách riêng bước tìm độ sâu và bước tìm LCA.

### Kiến thức cần có trước

- Duyệt cây hậu thứ tự: xử lý hai con trước rồi mới tới cha.
- Chiều cao cây con, như trong [104. Maximum Depth of Binary Tree](#p0104).
- Khái niệm tổ tiên chung thấp nhất (LCA).
- Duyệt bằng ngăn xếp tường minh thay cho đệ quy khi cây có thể rất sâu.

### Ý tưởng và sơ đồ

Ví dụ cây `[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]`: các lá sâu nhất là `7` và `4` (độ sâu 4). Mỗi nút trả lên cặp `(chiều cao, đáp án)`:

```mermaid
flowchart TD
    N3["3: trái h=3, phải h=2<br/>→ (4, nút 2)"] --> N5["5: trái h=1, phải h=2<br/>→ (3, nút 2)"]
    N3 --> N1["1: hai con h=1<br/>→ (2, nút 1)"]
    N5 --> N6["6: lá → (1, nút 6)"]
    N5 --> N2["2: hai con h=1<br/>→ (2, nút 2)"]
    N2 --> N7["7: lá → (1, nút 7)"]
    N2 --> N4["4: lá → (1, nút 4)"]
    N1 --> N0["0: lá → (1, nút 0)"]
    N1 --> N8["8: lá → (1, nút 8)"]
```

Đáp án của gốc là nút `2`, đúng là nơi thấp nhất chứa cả `7` và `4`.

Quy tắc ghép tại mỗi nút:

```mermaid
flowchart TD
    A["Nhận (lh, lnode) và (rh, rnode)<br/>con rỗng = (0, null)"] --> Q{"So sánh lh và rh"}
    Q -- "lh > rh" --> L(["(lh + 1, lnode)"])
    Q -- "rh > lh" --> R(["(rh + 1, rnode)"])
    Q -- "bằng nhau" --> E(["(lh + 1, nút hiện tại)"])
```

Chú ý: một lá có hai con rỗng cao bằng nhau (0 = 0), nên đáp án của lá là chính nó, khớp tự nhiên với quy tắc chung, không cần xử lý riêng.

### Các bước giải

1. Quy ước con rỗng có chiều cao 0, đáp án `null`.
2. Duyệt hậu thứ tự bằng ngăn xếp: mỗi nút được đẩy hai lần, lần đầu để đẩy hai con, lần sau để ghép kết quả.
3. Khi ghép, đọc `(lh, lnode)` và `(rh, rnode)` của hai con rồi áp dụng quy tắc trên, lưu vào bảng băm theo nút.
4. Trả về đáp án đã lưu của gốc.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được ghép đúng một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp và bảng kết quả của từng nút.

### Sau bài này bạn nên biết

- Mẫu **"cây con trả lên một bộ giá trị"**: khi câu trả lời của cha chỉ phụ thuộc vào vài con số của hai con, hãy để hàm duyệt trả về cả bộ đó thay vì tính từng thứ bằng một lượt riêng.
- Nút "gom" một nhóm lá luôn là nơi hai nhánh **cân bằng** về đại lượng đang xét; bên lệch thì đáp án nằm hẳn về một phía.
- Cây có thể suy biến thành một chuỗi dài, nên đệ quy sâu có thể tràn ngăn xếp (Python mặc định khoảng 1000 tầng). Ngăn xếp tường minh tránh được điều này.
- Bài này giống hệt [865. Smallest Subtree with all the Deepest Nodes](#p0865), chỉ khác cách diễn đạt.

### Bài nâng cao gợi ý

- [865. Smallest Subtree with all the Deepest Nodes](#p0865): cùng bài toán, dùng để luyện lại.
- [236. Lowest Common Ancestor of a Binary Tree](#p0236): LCA của hai nút cho trước, nền tảng cho mọi bài LCA.
- [1026. Maximum Difference Between Node and Ancestor](#p1026): lại là kiểu truyền thông tin giữa cha và con, lần này truyền min/max từ trên xuống.
- [1110. Delete Nodes And Return Forest](#p1110): duyệt hậu thứ tự để quyết định tại mỗi nút dựa trên kết quả của hai con.

### Bài liên quan (cùng tag)

- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Lifting, Binary Tree, Breadth-First Search, DP on Trees, Depth-First Search, Hash Table, Lowest Common Ancestor, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [236. Lowest Common Ancestor of a Binary Tree](#p0236) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Hash Table, Tree)
- [653. Two Sum IV - Input is a BST](#p0653) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [863. All Nodes Distance K in Binary Tree](#p0863) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p1145"></a>1145. Binary Tree Coloring Game

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/binary-tree-coloring-game/) · [Lời giải 4 ngôn ngữ](../../medium/1145-binary-tree-coloring-game/) · **[▶ Xem hoạt hình](../../medium/1145-binary-tree-coloring-game/animation.html)**

### Bài toán hỏi gì

Hai người chơi lần lượt tô màu các nút của một cây nhị phân có `n` nút (n lẻ); mỗi nút mới phải kề với một nút mình đã tô. Người thứ nhất đã chọn nút có giá trị `x`. Hỏi người thứ hai có cách chọn nút xuất phát nào để chắc chắn tô được nhiều nút hơn không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `btreeGameWinningMove(root: TreeNode, n: int, x: int) → bool`

```text
root = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], n = 11, x = 3
→ true

root = [1, 2, 3], n = 3, x = 1
→ false

root = [1, 2, 3], n = 3, x = 2
→ true
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Người thứ nhất chọn nút `3`. Người thứ hai chọn nút `2` thì chặn được lối lên gốc và chiếm cả cây con của `2` gồm `2, 4, 5, 8, 9, 10, 11`, tổng cộng 7 nút. Người thứ nhất chỉ còn tô được `3, 6, 7, 1`, tức 4 nút, nên người thứ hai chắc chắn thắng.

### Giới hạn

- Số nút của cây là `n`
- `1 ≤ x ≤ n ≤ 100`
- `n` là số lẻ
- `1 ≤ Node.val ≤ n`
- Các giá trị trong cây đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** thử mọi nút xuất phát cho người thứ hai rồi mô phỏng cả ván chơi với mọi nước đi của hai bên. Đó là bài toán trò chơi trên cây, không gian trạng thái bùng nổ theo cấp số mũ.
- **Nhìn cấu trúc thay vì mô phỏng:** nút `x` có tối đa ba hàng xóm: con trái, con phải, cha. Bỏ `x` đi, cây vỡ thành **tối đa ba vùng** rời nhau, và mỗi vùng chỉ nối với `x` qua đúng một cửa là hàng xóm đó.
- **Câu hỏi then chốt:** người thứ hai nên đứng ở đâu? Nếu đứng ngay tại một cửa, người thứ nhất không bao giờ vào được vùng phía sau cửa đó (mọi đường vào đều phải đi qua nút đã bị chiếm). Người thứ hai cứ thong thả tô hết vùng ấy. Đứng sâu hơn trong vùng chỉ tệ hơn, vì phần giữa cửa và chỗ đứng có thể bị người thứ nhất lấy.
- **Kết luận:** người thứ hai chọn cửa dẫn vào **vùng lớn nhất**; thắng khi vùng đó chiếm quá nửa số nút: `vùng * 2 > n`. Bài toán trò chơi biến thành bài **đếm kích thước cây con**.
- Kích thước ba vùng: `left`, `right` là kích thước hai cây con của `x`; vùng phía cha là `n - left - right - 1`. Một lần DFS hậu thứ tự là đủ.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu, hậu thứ tự (post-order): tính kích thước cây con từ dưới lên, như [104. Maximum Depth of Binary Tree](#p0104).
- Ý niệm "cắt một nút khỏi cây thì cây vỡ thành các thành phần": số thành phần bằng bậc của nút.

### Ý tưởng và sơ đồ

Ba vùng quanh `x`, mỗi vùng có đúng một cửa:

```mermaid
flowchart TD
    P["Vùng phía cha<br/>kích thước n - L - R - 1"] --- X(("x<br/>người 1"))
    X --- A["Cây con trái<br/>kích thước L"]
    X --- B["Cây con phải<br/>kích thước R"]
```

Ví dụ cây đầy đủ 11 nút `[1..11]`, `x = 3`: cây con trái của 3 là {6}, cây con phải là {7}, vùng phía cha có 11 - 1 - 1 - 1 = 8 nút. Người thứ hai đứng ở nút 1 (cha của 3) và giữ trọn 8 nút, 8 · 2 > 11 nên thắng.

Quyết định cuối cùng:

```mermaid
flowchart LR
    D["DFS hậu thứ tự<br/>trả về kích thước cây con"] --> G["Tại nút x: ghi L, R"]
    G --> C["parent = n - L - R - 1"]
    C --> Q{"max(L, R, parent) * 2 > n?"}
    Q -- "Có" --> W(["Người 2 thắng"])
    Q -- "Không" --> F(["Người 2 thua"])
```

Vì `n` lẻ nên không có hòa: vùng lớn nhất hoặc quá nửa, hoặc phần còn lại (gồm `x`) quá nửa.

### Các bước giải

1. Viết hàm DFS trả về kích thước cây con của một nút (0 cho nút rỗng).
2. Khi DFS đang ở nút có giá trị `x`, lưu kích thước cây con trái `L` và phải `R`.
3. Tính `parent = n - L - R - 1`.
4. Trả về `max(L, R, parent) * 2 > n`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy, `h` là chiều cao cây (tối đa n với cây lệch).

### Sau bài này bạn nên biết

- Bài toán trò chơi trên đồ thị đôi khi có lời giải "chặn cửa": nước đi tối ưu là cắt đối thủ khỏi một vùng, rồi chỉ cần so sánh kích thước.
- Mẫu **"bỏ một nút, cây vỡ thành các phần"**: kích thước phần phía cha luôn là `n - (kích thước cây con)`, không cần duyệt lại cây.
- Một lần DFS hậu thứ tự vừa tính kích thước, vừa "bắt" thông tin tại nút cần quan tâm: không cần tìm nút `x` riêng.
- Cẩn thận với cây lệch dài: đệ quy sâu có thể tràn ngăn xếp ở một số ngôn ngữ khi n lớn (ở bài này n ≤ 100 nên an toàn).

### Bài nâng cao gợi ý

- [2049. Count Nodes With the Highest Score](14-do-thi-bfs-dfs.md#p2049): cùng mẫu bỏ một nút tách cây thành trái, phải, phía cha, nhưng làm cho mọi nút.
- [1339. Maximum Product of Splitted Binary Tree](#p1339): cắt một cạnh, dùng kích thước (tổng) cây con và phần bù `tổng - cây con`.
- [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834): dùng kích thước cây con để "đổi gốc" (rerooting), bước tiếp theo của tư duy cây con và phần bù.
- [979. Distribute Coins in Binary Tree](#p0979): DFS hậu thứ tự trả về một đại lượng của cây con để quyết định chi phí qua mỗi cạnh.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p1161"></a>1161. Maximum Level Sum of a Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1161-maximum-level-sum-of-a-binary-tree/) · **[▶ Xem hoạt hình](../../medium/1161-maximum-level-sum-of-a-binary-tree/animation.html)**

### Bài toán hỏi gì

Đánh số các tầng của một cây nhị phân từ 1 (gốc là tầng 1). Hãy tìm tầng có tổng giá trị các nút lớn nhất; nếu nhiều tầng cùng lớn nhất, lấy tầng nhỏ nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxLevelSum(root: TreeNode) → int`

```text
root = [1, 7, 0, 7, -8, null, null]
→ 2

root = [989, null, 10250, 98693, -89388, null, null, null, -32127]
→ 2

root = [5]
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng 1 có tổng 1, tầng 2 có tổng `7 + 0 = 7`, tầng 3 có tổng `7 + (-8) = -1`. Tổng lớn nhất là 7 nên trả về tầng 2.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `-10⁵ ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- Bài hỏi về **tổng theo tầng**, nên câu hỏi đầu tiên là: cách duyệt nào đưa ta qua cây *từng tầng một*? Đó là **duyệt theo chiều rộng (BFS)** với hàng đợi, xử lý trọn một tầng mỗi vòng.
- DFS cũng làm được: truyền độ sâu xuống, cộng vào `sums[depth]`. Nhưng BFS tự nhiên hơn vì mỗi vòng lặp ngoài chính là một tầng, không cần mảng phụ.
- **Hai cái bẫy:**
  - Giá trị nút có thể âm, nên tổng tốt nhất phải khởi tạo là âm vô cùng, không phải 0 (một cây chỉ gồm nút âm vẫn phải trả về tầng 1).
  - Khi hòa, lấy tầng nhỏ nhất: chỉ cập nhật khi tổng **lớn hơn hẳn** (`>`), không phải `>=`.

### Kiến thức cần có trước

- Duyệt cây theo tầng bằng hàng đợi: [102. Binary Tree Level Order Traversal](#p0102).
- Biểu diễn cây nhị phân và nút `TreeNode`.

### Ý tưởng và sơ đồ

Ví dụ cây `[1, 7, 0, 7, -8]`:

```mermaid
flowchart TD
    N1["1"] --> N7["7"]
    N1 --> N0["0"]
    N7 --> N7b["7"]
    N7 --> N8["-8"]
```

Mỗi vòng BFS xử lý trọn một tầng:

```mermaid
flowchart LR
    T1["Tầng 1: [1]<br/>tổng 1 → tốt nhất (1, tầng 1)"] --> T2["Tầng 2: [7, 0]<br/>tổng 7 > 1 → (7, tầng 2)"]
    T2 --> T3["Tầng 3: [7, -8]<br/>tổng -1, không hơn"]
    T3 --> R(["Trả 2"])
```

Mấu chốt vận hành: ở đầu mỗi vòng, hàng đợi chứa **đúng** các nút của một tầng. Ta cộng chúng, đồng thời gom các con vào hàng đợi cho vòng sau.

### Các bước giải

1. Hàng đợi bắt đầu với gốc; `level = 0`, `bestSum = -∞`, `bestLevel = 0`.
2. Khi hàng đợi còn nút: tăng `level`, cộng giá trị mọi nút hiện có, đưa các con vào hàng đợi tầng sau.
3. Nếu tổng `> bestSum`, cập nhật `bestSum` và `bestLevel = level`.
4. Trả về `bestLevel`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút vào và ra hàng đợi một lần.
- **Bộ nhớ:** O(w) với w là độ rộng lớn nhất của một tầng (tối đa khoảng n/2).

### Sau bài này bạn nên biết

- Mẫu **BFS theo tầng**: chốt kích thước hàng đợi (hoặc tạo danh sách mới) ở đầu mỗi vòng để tách tầng.
- Khởi tạo giá trị tốt nhất là âm vô cùng khi dữ liệu có thể âm.
- Quy tắc phá hòa quyết định dùng `>` hay `>=`; đọc kỹ đề.
- Trong C#, tổng một tầng có thể lớn: dùng `long` cho an toàn.

### Bài nâng cao gợi ý

- [102. Binary Tree Level Order Traversal](#p0102): bài gốc của duyệt theo tầng.
- [199. Binary Tree Right Side View](#p0199): lấy nút cuối mỗi tầng thay vì tổng.
- [515. Find Largest Value in Each Tree Row](#p0515): thay tổng bằng giá trị lớn nhất của tầng.
- [637. Average of Levels in Binary Tree](#p0637): trung bình theo tầng, cùng khung BFS.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p1261"></a>1261. Find Elements in a Contaminated Binary Tree

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Design, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/find-elements-in-a-contaminated-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1261-find-elements-in-a-contaminated-binary-tree/) · **[▶ Xem hoạt hình](../../medium/1261-find-elements-in-a-contaminated-binary-tree/animation.html)**

### Bài toán hỏi gì

Một cây nhị phân ban đầu được đánh số theo quy tắc: gốc là `0`, con trái của nút `x` là `2x + 1`, con phải là `2x + 2`. Mọi giá trị đã bị ghi đè thành `-1`. Hãy thiết kế lớp nhận gốc cây khi khởi tạo, rồi trả lời nhiều truy vấn "giá trị `target` có trong cây không?".

### Đầu vào, đầu ra và ví dụ

**Lớp cần viết:**

```text
FindElements(root: TreeNode)
find(target: int) → bool
```

Ví dụ, các lệnh được gọi lần lượt:

```text
FindElements([-1, -1, -1, -1, -1])
find(1) → true
find(3) → true
find(5) → false
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Khôi phục cây được gốc `0`, hai con là `1` và `2`, rồi hai con của `1` là `3` và `4`. Vì vậy `find(1)` và `find(3)` trả về `true`. Giá trị 5 phải là con trái của nút `2`, nhưng nút này không có con nên `find(5)` trả về `false`.

### Giới hạn

- `TreeNode.val = -1`
- Chiều cao của cây nhị phân không quá `20`
- Tổng số nút nằm trong khoảng `[1, 10⁴]`
- Tổng số lệnh gọi `find()` nằm trong khoảng `[1, 10⁴]`
- `0 ≤ target ≤ 10⁶`

### Cách nghĩ

- **Quan sát đầu tiên:** quy tắc đánh số xác định **duy nhất** giá trị của mọi nút từ gốc xuống. Không có gì phải đoán; "khôi phục" chỉ là một lượt duyệt cây, truyền giá trị cha xuống con.
- **Thiết kế truy vấn:** đề cho nhiều lần gọi `find`. Nếu mỗi lần lại duyệt cả cây thì tốn O(n) mỗi truy vấn. Vì cây không đổi sau khi khởi tạo, ta trả một lần chi phí O(n) để lưu mọi giá trị vào **bảng băm**, rồi mỗi `find` chỉ còn O(1). Đây là đánh đổi bộ nhớ lấy thời gian quen thuộc của bài thiết kế.
- **Cách khác không cần bảng băm:** cách đánh số này giống chỉ số mảng của heap. Viết `target + 1` ở dạng nhị phân, bỏ bit 1 đầu tiên, các bit còn lại chính là đường đi từ gốc: bit 0 rẽ trái, bit 1 rẽ phải. Mỗi `find` đi theo đường này trong O(chiều cao) và O(1) bộ nhớ thêm. Lời giải trong repo dùng bảng băm vì gọn và nhanh nhất cho nhiều truy vấn.
- Duyệt bằng ngăn xếp tường minh thay vì đệ quy để tránh chồng gọi sâu trên cây lệch.

### Kiến thức cần có trước

- Duyệt cây nhị phân bằng DFS/BFS: [94. Binary Tree Inorder Traversal](#p0094), [102. Binary Tree Level Order Traversal](#p0102).
- Cách đánh số kiểu heap trong mảng: con của `i` là `2i + 1` và `2i + 2`.
- Bài thiết kế lớp với tiền xử lý trong hàm khởi tạo: [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173).

### Ý tưởng và sơ đồ

Khôi phục giá trị trên cây mẫu `[-1, null, -1, -1, null, -1]` (gốc chỉ có con phải, con phải đó có con trái, con trái này lại có con trái):

```mermaid
flowchart TD
    R["gốc: -1 → 0"] -- "phải: 2·0 + 2" --> A["-1 → 2"]
    A -- "trái: 2·2 + 1" --> B["-1 → 5"]
    B -- "trái: 2·5 + 1" --> C["-1 → 11"]
```

Tập giá trị `{0, 2, 5, 11}`: `find(5)` là đúng, `find(3)` là sai.

Luồng của lớp:

```mermaid
flowchart LR
    I["FindElements(root)"] --> S["ngăn xếp: (root, 0)"]
    S --> P["lấy (nút, v): gán nút.val = v<br/>thêm v vào tập"]
    P --> Q["đẩy (trái, 2v + 1), (phải, 2v + 2)<br/>nếu có"]
    Q --> S
    F["find(target)"] --> H(["target có trong tập?"])
```

Con đường theo bit, minh họa với `target = 5`: `5 + 1 = 6 = 110₂`, bỏ bit đầu còn `10`, tức rẽ phải rồi rẽ trái: 0 → 2 → 5, khớp với cây trên.

Bộ kiểm thử thiết kế dựng cây từ mảng theo thứ tự tầng của LeetCode rồi truyền vào hàm khởi tạo, như các bài thiết kế nhận cây khác.

### Các bước giải

1. Khởi tạo tập rỗng và ngăn xếp chứa `(root, 0)` nếu cây không rỗng.
2. Lặp: lấy `(nút, v)`, gán `nút.val = v`, thêm `v` vào tập; đẩy con trái với `2v + 1` và con phải với `2v + 2` nếu có.
3. `find(target)`: trả `target` có trong tập hay không.

### Độ phức tạp

- **Thời gian:** O(n) cho hàm khởi tạo, O(1) trung bình cho mỗi `find`.
- **Bộ nhớ:** O(n) cho tập giá trị và ngăn xếp.

### Sau bài này bạn nên biết

- Khi dữ liệu tĩnh và truy vấn nhiều, **tiền xử lý một lần** (ở đây là bảng băm) thường là thiết kế đúng.
- Cách đánh số `2x + 1`, `2x + 2` gắn chặt với biểu diễn nhị phân của `x + 1`: bit sau bit đầu là đường đi từ gốc. Mẹo này xuất hiện ở nhiều bài về cây đầy đủ và độ rộng cây.
- Với cây sâu, giá trị kiểu heap tăng theo hàm mũ của chiều cao; ở đây chiều cao bị giới hạn nên số vẫn nằm trong `int`, nhưng ở bài khác cần cẩn thận tràn số.
- Ghi lại giá trị vào chính cây (`node.val = v`) không bắt buộc cho `find`, nhưng làm cho cây đúng với ý "khôi phục".

### Bài nâng cao gợi ý

- [662. Maximum Width of Binary Tree](#p0662): dùng đúng cách đánh số kiểu heap để đo độ rộng từng tầng.
- [222. Count Complete Tree Nodes](#p0222): đếm nút cây đầy đủ, đi theo đường bit để kiểm tra một nút có tồn tại không.
- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173): một bài thiết kế khác nhận cây trong hàm khởi tạo, cân nhắc tiền xử lý hay tính lười.
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297): biến cây thành dữ liệu và dựng lại, mở rộng ý "khôi phục cây".

### Bài liên quan (cùng tag)

- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Binary Tree, Breadth-First Search, Depth-First Search, Design, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Tree, Breadth-First Search, Depth-First Search, Design, Tree)
- [653. Two Sum IV - Input is a BST](#p0653) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [863. All Nodes Distance K in Binary Tree](#p0863) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [987. Vertical Order Traversal of a Binary Tree](#p0987) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p1302"></a>1302. Deepest Leaves Sum

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/deepest-leaves-sum/) · [Lời giải 4 ngôn ngữ](../../medium/1302-deepest-leaves-sum/) · **[▶ Xem hoạt hình](../../medium/1302-deepest-leaves-sum/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân, tính tổng giá trị của các nút nằm ở tầng sâu nhất (tầng xa gốc nhất).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `deepestLeavesSum(root: TreeNode) → int`

```text
root = [1, 2, 3, 4, 5, null, 6, 7, null, null, null, null, 8]
→ 15

root = [6, 7, 8, 2, 7, 1, 3, 9, null, 1, 4, null, null, null, 5]
→ 19

root = [42]
→ 42
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng sâu nhất là tầng thứ tư, chỉ có hai nút `7` (con của `4`) và `8` (con của `6`). Tổng là `7 + 8 = 15`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `1 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Cách hai lượt:** lượt đầu tìm độ sâu lớn nhất của cây (như [104. Maximum Depth of Binary Tree](#p0104)), lượt sau duyệt lại và cộng các nút có độ sâu bằng giá trị đó. Đúng, O(n), nhưng phải duyệt cây hai lần.
- **Câu hỏi đúng:** ta cần "tầng cuối cùng", vậy có cách nào duyệt cây **theo từng tầng** để tầng cuối tự lộ ra không? Có: **BFS theo tầng**. Mỗi vòng ta có trọn một tầng, tính tổng của nó, rồi dựng tầng kế tiếp từ các con. Khi tầng kế tiếp rỗng, tầng vừa tính chính là tầng sâu nhất.
- Mẹo nhỏ nhưng quan trọng: **ghi đè** tổng ở mỗi tầng thay vì cộng dồn. Tổng còn lại sau vòng lặp cuối cùng là đáp án, không cần biết trước độ sâu.
- **Cách DFS một lượt** cũng được: mang theo độ sâu; gặp độ sâu mới lớn hơn thì đặt lại tổng, gặp bằng thì cộng thêm. Cả hai đều O(n); BFS dễ hình dung hơn vì "tầng" là khái niệm của BFS.

### Kiến thức cần có trước

- Duyệt cây theo tầng (BFS) như [102. Binary Tree Level Order Traversal](#p0102).
- Độ sâu của cây, như [104. Maximum Depth of Binary Tree](#p0104).
- Hàng đợi hoặc danh sách "tầng hiện tại / tầng kế tiếp".

### Ý tưởng và sơ đồ

Với cây `[1, 2, 3, 4, 5, null, 6, 7, null, null, null, null, 8]`, các tầng lần lượt là `[1]`, `[2, 3]`, `[4, 5, 6]`, `[7, 8]`:

```mermaid
flowchart TD
    N1["1"] --> N2["2"]
    N1 --> N3["3"]
    N2 --> N4["4"]
    N2 --> N5["5"]
    N3 --> N6["6"]
    N4 --> N7["7"]
    N6 --> N8["8"]
```

Diễn biến của biến `total` qua từng vòng BFS:

```mermaid
flowchart LR
    L0["Tầng [1]<br/>total = 1"] --> L1["Tầng [2, 3]<br/>total = 5"]
    L1 --> L2["Tầng [4, 5, 6]<br/>total = 15"]
    L2 --> L3["Tầng [7, 8]<br/>total = 15"]
    L3 --> L4{"Tầng kế tiếp rỗng?"}
    L4 -- "Rỗng" --> R(["Trả về 15"])
```

Chú ý nút 5 là lá nhưng **không** ở tầng sâu nhất, nên không được cộng. Đề hỏi "lá sâu nhất", và mọi nút ở tầng sâu nhất chắc chắn là lá, nên chỉ cần cộng cả tầng cuối.

### Các bước giải

1. Đặt `level = [root]`, `total = 0`.
2. Khi `level` chưa rỗng: gán `total` bằng tổng giá trị trong `level`; tạo `next` gồm mọi con khác null của các nút trong `level`; gán `level = next`.
3. Trả về `total`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được cộng và mở rộng đúng một lần.
- **Bộ nhớ:** O(w), với `w` là số nút của tầng rộng nhất (tới khoảng n/2 với cây đầy đủ).

### Sau bài này bạn nên biết

- Khi đề nói về "tầng", "độ sâu", "gần nhất", hãy nghĩ tới **BFS theo tầng**: xử lý trọn một tầng mỗi vòng.
- Mẹo **ghi đè kết quả mỗi tầng** cho ta thông tin về tầng cuối mà không cần biết trước độ sâu.
- Phiên bản DFS: so sánh độ sâu hiện tại với độ sâu lớn nhất đã thấy, "đặt lại" khi vượt, "cộng thêm" khi bằng; đây là mẫu cập nhật giá trị tối ưu kèm tổng hợp.
- Cây lệch hẳn một phía (như danh sách liên kết) khiến DFS đệ quy sâu tới n; BFS lặp không gặp vấn đề này.

### Bài nâng cao gợi ý

- [513. Find Bottom Left Tree Value](#p0513): cũng cần tầng cuối, nhưng lấy nút trái nhất thay vì tổng.
- [1161. Maximum Level Sum of a Binary Tree](#p1161): tính tổng mọi tầng rồi chọn tầng có tổng lớn nhất.
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123): từ "các lá sâu nhất" đi tìm tổ tiên chung thấp nhất của chúng.
- [199. Binary Tree Right Side View](#p0199): BFS theo tầng, lấy phần tử cuối của mỗi tầng.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p1305"></a>1305. All Elements in Two Binary Search Trees

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Search Tree, Sorting, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/all-elements-in-two-binary-search-trees/) · [Lời giải 4 ngôn ngữ](../../medium/1305-all-elements-in-two-binary-search-trees/) · **[▶ Xem hoạt hình](../../medium/1305-all-elements-in-two-binary-search-trees/animation.html)**

### Bài toán hỏi gì

Cho hai cây nhị phân tìm kiếm (BST), trả về toàn bộ giá trị của cả hai cây trong một danh sách tăng dần (giữ nguyên các giá trị trùng nhau).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getAllElements(root1: TreeNode, root2: TreeNode) → int[]`

```text
root1 = [2, 1, 4], root2 = [1, 0, 3]
→ [0, 1, 1, 2, 3, 4]

root1 = [1, null, 8], root2 = [8, 1]
→ [1, 1, 8, 8]

root1 = [], root2 = []
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây thứ nhất chứa 1, 2, 4, cây thứ hai chứa 0, 1, 3. Gộp lại và xếp tăng dần được `[0, 1, 1, 2, 3, 4]`; số 1 có ở cả hai cây nên xuất hiện hai lần.

### Giới hạn

- Số nút của mỗi cây nằm trong khoảng `[0, 5000]`
- `-10⁵ ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** duyệt cả hai cây theo thứ tự bất kỳ, gom hết giá trị rồi sắp xếp: O((m + n) log(m + n)). Đúng, nhưng bỏ phí thông tin quý nhất của đề: đây là hai cây **tìm kiếm**.
- **Quan sát 1:** duyệt **trung thứ tự** (trái, gốc, phải) một BST cho ra các giá trị **đã sắp xếp**. Vậy mỗi cây cho ta miễn phí một danh sách tăng dần.
- **Quan sát 2:** gộp hai danh sách đã sắp xếp là bước **trộn (merge)** của merge sort: mỗi lần so sánh hai phần tử đầu, lấy phần tử nhỏ hơn. Tổng chi phí tuyến tính.
- Bài này là sự ghép nối của hai mẫu quen thuộc: "BST + inorder = dãy sắp xếp" và "trộn hai dãy sắp xếp". Nhận ra từng mảnh là bài toán tự giải xong.
- **Hướng tối ưu bộ nhớ:** thay vì tạo hai danh sách trung gian, dùng hai stack, mỗi stack là một "iterator" trung thứ tự (như [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173)) và trộn trực tiếp. Bộ nhớ phụ chỉ còn O(chiều cao) ngoài kết quả.

### Kiến thức cần có trước

- Duyệt trung thứ tự, bản lặp dùng stack: [94. Binary Tree Inorder Traversal](#p0094).
- Tính chất BST: mọi giá trị bên trái nhỏ hơn gốc, bên phải lớn hơn hoặc bằng.
- Trộn hai dãy đã sắp xếp: [88. Merge Sorted Array](02-hai-con-tro.md#p0088), [21. Merge Two Sorted Lists](06-danh-sach-lien-ket.md#p0021).

### Ý tưởng và sơ đồ

Toàn bộ thuật toán gồm hai pha:

```mermaid
flowchart LR
    T1["Cây 1: [2, 1, 4]"] -- "inorder" --> A["a = [1, 2, 4]"]
    T2["Cây 2: [1, 0, 3]"] -- "inorder" --> B["b = [0, 1, 3]"]
    A --> M["Trộn hai dãy<br/>đã sắp xếp"]
    B --> M
    M --> R(["[0, 1, 1, 2, 3, 4]"])
```

Diễn biến bước trộn với hai con trỏ `i` (trên `a`) và `j` (trên `b`):

```mermaid
flowchart TD
    S1["a[0]=1, b[0]=0: lấy 0, j=1"] --> S2["a[0]=1, b[1]=1: bằng nhau, lấy a: 1, i=1"]
    S2 --> S3["a[1]=2, b[1]=1: lấy 1, j=2"]
    S3 --> S4["a[1]=2, b[2]=3: lấy 2, i=2"]
    S4 --> S5["a[2]=4, b[2]=3: lấy 3, j=3"]
    S5 --> S6["b hết: chép phần còn lại của a: 4"]
```

Khi hai phần tử bằng nhau, lấy bên nào trước cũng đúng; dùng `<=` giúp phép trộn **ổn định** (giữ thứ tự tương đối), một thói quen tốt từ merge sort.

### Các bước giải

1. Duyệt trung thứ tự cây thứ nhất bằng stack, được dãy `a`; làm tương tự với cây thứ hai, được `b`.
2. Đặt `i = j = 0`. Khi cả hai còn phần tử: nếu `a[i] <= b[j]` thì thêm `a[i]` và tăng `i`, ngược lại thêm `b[j]` và tăng `j`.
3. Chép nốt phần còn lại của dãy chưa hết.

### Độ phức tạp

- **Thời gian:** O(m + n): mỗi nút được thăm một lần, mỗi phần tử được trộn một lần.
- **Bộ nhớ:** O(m + n) cho hai dãy trung gian và kết quả; stack duyệt cây chỉ tốn O(chiều cao).

### Sau bài này bạn nên biết

- **BST + inorder = dãy tăng dần**: đây là "cửa sau" của rất nhiều bài về BST (kiểm tra hợp lệ, phần tử thứ k, sửa hai nút bị đổi chỗ...).
- Thấy hai nguồn đã sắp xếp cần gộp, hãy nghĩ ngay tới **merge** thay vì sắp xếp lại.
- Cây rỗng là đầu vào hợp lệ: vòng lặp trộn phải xử lý trường hợp một dãy rỗng ngay từ đầu.
- Duyệt bằng stack thay cho đệ quy tránh tràn stack khi cây bị lệch thành chuỗi dài.

### Bài nâng cao gợi ý

- [173. Binary Search Tree Iterator](15-thiet-ke-cau-truc-du-lieu.md#p0173): biến duyệt trung thứ tự thành iterator, nền tảng cho cách trộn không cần dãy trung gian.
- [23. Merge k Sorted Lists](06-danh-sach-lien-ket.md#p0023): trộn k dãy đã sắp xếp, cần thêm heap.
- [230. Kth Smallest Element in a BST](#p0230): dừng duyệt trung thứ tự ở phần tử thứ k.
- [99. Recover Binary Search Tree](#p0099): dùng dãy inorder để phát hiện hai nút bị hoán đổi trong BST.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [230. Kth Smallest Element in a BST](#p0230) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [501. Find Mode in Binary Search Tree](#p0501) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p1315"></a>1315. Sum of Nodes with Even-Valued Grandparent

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-nodes-with-even-valued-grandparent/) · [Lời giải 4 ngôn ngữ](../../medium/1315-sum-of-nodes-with-even-valued-grandparent/) · **[▶ Xem hoạt hình](../../medium/1315-sum-of-nodes-with-even-valued-grandparent/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân. Hãy cộng giá trị của mọi nút mà **ông** của nó (cha của cha) tồn tại và mang giá trị chẵn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumEvenGrandparent(root: TreeNode) → int`

```text
root = [6, 7, 8, 2, 7, 1, 3, 9, null, 1, 4, null, null, null, 5]
→ 18

root = [1]
→ 0

root = [2, 4]
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Nút gốc 6 là số chẵn và có các cháu 2, 7, 1, 3, tổng là 13. Nút 8 cũng chẵn và có một cháu là 5. Nút 7 lẻ nên các cháu 9, 1, 4 không được tính; tổng cuối là `13 + 5 = 18`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `1 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Cách nhìn từ trên xuống hai tầng:** đứng ở mỗi nút chẵn, đi xuống bốn đứa cháu (con trái của con trái, con phải của con trái, ...) và cộng. Cách này đúng, nhưng phải kiểm tra rất nhiều con trỏ null và mã dễ rối.
- **Đảo câu hỏi:** thay vì nút ông "tìm cháu", hãy để mỗi nút **biết sẵn** ông của nó có chẵn không. Muốn vậy, khi đi xuống cây ta mang theo hai mẩu thông tin: "cha chẵn?" và "ông chẵn?".
- Khi bước từ nút `x` xuống con, thông tin dịch đi một tầng: với con, **cha** là `x` (nên "cha chẵn" = `x` chẵn), còn **ông** là cha cũ của `x` (nên "ông chẵn" = "cha chẵn" của `x`).
- Đây là mẫu **truyền trạng thái từ trên xuống** trong DFS: trạng thái nhỏ (hai giá trị boolean), mỗi nút chỉ xét một lần.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu (DFS), đệ quy hoặc dùng ngăn xếp, như [104. Maximum Depth of Binary Tree](#p0104).
- Ý tưởng truyền tham số theo đường đi từ gốc, như trong [112. Path Sum](#p0112).

### Ý tưởng và sơ đồ

Mỗi phần tử trên ngăn xếp là bộ ba `(nút, chaChẵn, ôngChẵn)`. Sơ đồ cho thấy trạng thái "trượt" xuống một tầng:

```mermaid
flowchart TD
    G["Nút 6 (chẵn)<br/>chaChẵn = F, ôngChẵn = F"] --> P["Nút 8<br/>chaChẵn = T, ôngChẵn = F"]
    P --> C1["Nút 1<br/>chaChẵn = T, ôngChẵn = T<br/>cộng 1"]
    P --> C2["Nút 3<br/>chaChẵn = T, ôngChẵn = T<br/>cộng 3"]
```

Quy trình xử lý một phần tử:

```mermaid
flowchart TD
    A["Lấy (nút, chaChẵn, ôngChẵn) khỏi ngăn xếp"] --> B{"nút là null?"}
    B -- "Có" --> A
    B -- "Không" --> C{"ôngChẵn?"}
    C -- "Có" --> D["tổng += nút.val"]
    C -- "Không" --> E["chẵn = nút.val chẵn"]
    D --> E
    E --> F["Đẩy hai con với (chẵn, chaChẵn)"]
    F --> A
```

Trong ví dụ đầu tiên của bài, gốc 6 có bốn cháu 2, 7, 1, 3 (tổng 13). Nút 8 cũng chẵn, và cháu duy nhất của nó là 5 (con của nút 3), nên cộng thêm 5. Nút 2 chẵn nhưng không có cháu. Tổng cuối cùng là 18. Cách truyền trạng thái tự nhận ra các quan hệ này mà không cần lần ngược lên cây.

### Các bước giải

1. Đẩy `(gốc, false, false)` vào ngăn xếp; `tổng = 0`.
2. Lặp khi ngăn xếp còn phần tử: lấy ra, bỏ qua nếu nút là null.
3. Nếu `ôngChẵn` đúng, cộng giá trị nút vào tổng.
4. Tính `chẵn` của nút hiện tại, đẩy hai con với trạng thái `(chẵn, chaChẵn)`.
5. Trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được lấy ra đúng một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp, với `h` là chiều cao cây (O(n) nếu cây lệch hẳn một phía).

### Sau bài này bạn nên biết

- Khi điều kiện phụ thuộc vào **tổ tiên**, hãy mang thông tin tổ tiên xuống thay vì cho tổ tiên đi tìm con cháu.
- Trạng thái "trượt cửa sổ" theo độ sâu: muốn biết `k` đời trước, mang theo `k` giá trị và dịch chúng mỗi lần xuống một tầng.
- Dùng ngăn xếp tự quản lý giúp tránh tràn đệ quy với cây rất sâu.

### Bài nâng cao gợi ý

- [129. Sum Root to Leaf Numbers](#p0129): cũng truyền một giá trị từ gốc xuống (số đang hình thành) và cộng ở lá.
- [1302. Deepest Leaves Sum](#p1302): cộng giá trị có điều kiện theo độ sâu, giải gọn bằng BFS theo tầng.
- [112. Path Sum](#p0112): truyền phần tổng còn lại xuống từng nhánh, mẫu cơ bản của "trạng thái từ trên xuống".

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p1325"></a>1325. Delete Leaves With a Given Value

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/delete-leaves-with-a-given-value/) · [Lời giải 4 ngôn ngữ](../../medium/1325-delete-leaves-with-a-given-value/) · **[▶ Xem hoạt hình](../../medium/1325-delete-leaves-with-a-given-value/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân và một giá trị `target`. Xóa mọi **lá** có giá trị bằng `target`. Sau khi xóa, nút cha có thể trở thành lá mang giá trị `target`, và nó cũng phải bị xóa; cứ thế cho đến khi không còn lá nào như vậy. Trả về cây còn lại (có thể rỗng).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `removeLeafNodes(root: TreeNode, target: int) → TreeNode`

```text
root = [1, 2, 3, 2, null, 2, 4], target = 2
→ [1, null, 3, null, 4]

root = [1, 3, 3, 3, 2], target = 3
→ [1, 3, null, null, 2]

root = [1, 2, null, 2, null, 2], target = 2
→ [1]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Lúc đầu có hai lá mang giá trị 2: một lá dưới nút 2 bên trái, một lá dưới nút 3; cả hai bị xóa. Khi đó nút 2 bên trái mất con duy nhất, trở thành lá có giá trị 2 nên cũng bị xóa. Còn lại `1`, con phải `3` và lá `4`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 3000]`
- `1 ≤ Node.val, target ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** quét cả cây, xóa các lá thỏa điều kiện, rồi quét lại từ đầu cho đến khi một lượt quét không xóa được gì. Với cây dạng chuỗi dài toàn `target`, mỗi lượt chỉ xóa được một nút, tổng O(n²).
- **Câu hỏi đúng:** một nút có bị xóa hay không phụ thuộc vào cái gì? Vào việc **sau khi xử lý xong hai cây con**, nó có thành lá không. Tức là quyết định của nút cha phải đợi quyết định của các con.
- Thứ tự "con trước, cha sau" chính là **duyệt hậu thứ tự (post-order)**. Nếu xử lý theo thứ tự này, mỗi nút chỉ cần xét một lần: lúc đến lượt nó, các cây con đã được tỉa xong, nên ta biết chắc nó có phải là lá hay không.
- **Một nhận xét gọn:** khi đến lượt một nút, đứa con nào bây giờ là lá mang `target` thì chính là đứa con phải bị cắt. Không cần đánh dấu riêng.
- Cây có thể sâu tới vài nghìn tầng, nên lời giải tạo thứ tự hậu tự bằng ngăn xếp thay vì đệ quy: duyệt tiền tự theo kiểu gốc → phải → trái rồi đọc ngược danh sách, ta được một thứ tự trong đó **con luôn đứng trước cha**.

### Kiến thức cần có trước

- Ba cách duyệt cây: tiền tự, trung tự, hậu tự, như [94. Binary Tree Inorder Traversal](#p0094) và [145. Binary Tree Postorder Traversal](#p0145).
- Sửa con trỏ `left`/`right` để cắt một cây con.
- Duyệt cây bằng ngăn xếp thay cho đệ quy.

### Ý tưởng và sơ đồ

Ví dụ cây `[1, 2, 3, 2, null, 2, 4]` với `target = 2`. Trong thứ tự hậu tự, các lá `2` bị cắt trước, sau đó nút `2` ở nhánh trái trở thành lá và bị cắt tiếp:

```mermaid
flowchart TD
    A["Lá 2 (con của 2 bên trái)<br/>cắt"] --> B["Nút 2 bên trái<br/>giờ là lá mang 2: cắt"]
    C["Lá 2 (con trái của 3)<br/>cắt"] --> D["Nút 3 còn con 4<br/>giữ lại"]
    E["Lá 4: giữ"] --> D
    B --> R(["Gốc 1: còn nhánh phải<br/>kết quả [1, null, 3, null, 4]"])
    D --> R
```

Quy trình tại một nút (khi các con đã được xử lý):

```mermaid
flowchart TD
    N["Đến lượt nút x<br/>các cây con đã tỉa xong"] --> L{"x.left là lá và bằng target?"}
    L -- "Có" --> L2["x.left = null"]
    L -- "Không" --> Rq{"x.right là lá và bằng target?"}
    L2 --> Rq
    Rq -- "Có" --> R2["x.right = null"]
    Rq -- "Không" --> Nx(["Sang nút kế trong thứ tự hậu tự"])
    R2 --> Nx
```

Riêng gốc không có cha để cắt nó, nên kiểm tra ở cuối cùng: nếu gốc đã thành lá mang `target`, trả về cây rỗng.

### Các bước giải

1. Nếu cây rỗng, trả về rỗng. Dùng ngăn xếp duyệt theo gốc → phải → trái, ghi các nút vào danh sách `order`.
2. Duyệt `order` từ cuối về đầu (con trước cha). Với mỗi nút, nếu con trái là lá mang `target` thì cắt; tương tự với con phải.
3. Cuối cùng, nếu gốc là lá mang `target` thì trả về rỗng, ngược lại trả về gốc.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy, ghi lại và kiểm tra một lần.
- **Bộ nhớ:** O(n) cho danh sách thứ tự và ngăn xếp.

### Sau bài này bạn nên biết

- Khi quyết định ở một nút phụ thuộc **kết quả của các con**, hãy nghĩ tới hậu tự: một lượt duyệt thay cho nhiều lượt lặp.
- Hiệu ứng dây chuyền ("xóa xong lại lộ ra nút mới cần xóa") thường tự biến mất nếu xử lý từ dưới lên.
- Thủ thuật "tiền tự gốc → phải → trái, đọc ngược" cho hậu tự không cần đệ quy, tránh tràn ngăn xếp với cây sâu.
- Đừng quên trường hợp **cả cây bị xóa**: hàm phải trả về null.

### Bài nâng cao gợi ý

- [814. Binary Tree Pruning](#p0814): cắt các cây con không chứa số 1, cùng mẫu tỉa cây theo hậu tự.
- [1110. Delete Nodes And Return Forest](#p1110): xóa nút bất kỳ và thu lại các cây con rời ra, cần quyết định ở cả cha lẫn con.
- [450. Delete Node in a BST](#p0450): xóa một nút trong cây nhị phân tìm kiếm, phải nối lại cấu trúc cây sau khi xóa.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p1339"></a>1339. Maximum Product of Splitted Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1339-maximum-product-of-splitted-binary-tree/) · **[▶ Xem hoạt hình](../../medium/1339-maximum-product-of-splitted-binary-tree/animation.html)**

### Bài toán hỏi gì

Cắt đúng một cạnh của cây nhị phân để cây tách thành hai cây con, sao cho tích hai tổng giá trị của chúng lớn nhất. Kết quả trả về lấy modulo 1e9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxProduct(root: TreeNode) → int`

```text
root = [1, 2, 3, 4, 5, 6]
→ 110

root = [1, null, 2, 3, 4, null, null, 5, 6]
→ 90

root = [1, 1]
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tổng cả cây là 21. Cắt cạnh giữa 1 và 2, một phần gồm các nút 2, 4, 5 có tổng 11, phần kia gồm 1, 3, 6 có tổng 10. Tích `11 * 10 = 110` là lớn nhất.

### Giới hạn

- Số nút của cây nằm trong khoảng `[2, 5·10⁴]`
- `1 ≤ Node.val ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** với mỗi cạnh, cắt thử rồi duyệt lại cả cây để tính hai tổng. Có n − 1 cạnh, mỗi lần duyệt O(n), tổng cộng O(n²), quá chậm với cây 5·10⁴ nút.
- **Quan sát then chốt:** cắt cạnh nằm ngay trên nút `v` thì một nửa chính là **cây con gốc `v`**, nửa kia là phần còn lại. Nếu biết tổng cây con `s` của `v` và tổng toàn cây `total`, tích là `s · (total − s)`, tính trong O(1).
- Vậy bài toán chỉ còn là: **tính tổng của mọi cây con**. Đây là việc kinh điển của duyệt hậu thứ tự (post-order): tổng của một nút = giá trị của nó + tổng hai con, nên con phải được tính trước cha.
- Hàm `s · (total − s)` là parabol úp, lớn nhất khi `s` gần `total / 2`. Vì thế ta chỉ cần cây con có tổng gần một nửa nhất.
- **Bẫy modulo:** phải so sánh các tích **thật**, rồi mới lấy modulo ở cuối. Nếu lấy modulo trước khi so sánh, một tích lớn có thể "co lại" thành số nhỏ và ta chọn sai.

### Kiến thức cần có trước

- Duyệt cây theo thứ tự trước và sau ([94. Binary Tree Inorder Traversal](#p0094), [145. Binary Tree Postorder Traversal](#p0145)).
- Ý tưởng "giá trị của nút suy từ giá trị của các con" như trong [104. Maximum Depth of Binary Tree](#p0104) hay [124. Binary Tree Maximum Path Sum](#p0124).
- Tràn số: tích có thể tới khoảng 6·10¹⁶, vượt 2³¹ (cần `long` trong C#) và vượt 2⁵³ (JavaScript cần `BigInt`).

### Ý tưởng và sơ đồ

Với cây `[1,2,3,4,5,6]`, tổng toàn cây là 21. Ghi tổng cây con lên từng nút:

```mermaid
flowchart TD
    A["1<br/>tổng 21"] --> B["2<br/>tổng 11"]
    A --> C["3<br/>tổng 9"]
    B --> D["4<br/>tổng 4"]
    B --> E["5<br/>tổng 5"]
    C --> F["6<br/>tổng 6"]
```

Mỗi nút khác gốc cho một ứng viên: 11·10 = 110, 9·12 = 108, 4·17 = 68, 5·16 = 80, 6·15 = 90. Lớn nhất là 110, ứng với cây con có tổng 11, gần 21/2 nhất.

Để tránh đệ quy quá sâu (cây có thể là một đường thẳng dài), lời giải dùng ngăn xếp:

```mermaid
flowchart LR
    P["Duyệt tiền thứ tự<br/>bằng ngăn xếp<br/>→ danh sách order"] --> R["Đi ngược order:<br/>con luôn được xử lý<br/>trước cha"]
    R --> S["sum[v] = v.val<br/>+ sum[trái] + sum[phải]"]
    S --> M["Với mỗi v ≠ gốc:<br/>s · (total − s)"]
    M --> O(["Lấy max rồi<br/>mod 1e9+7"])
```

Đi ngược danh sách tiền thứ tự cho ta một thứ tự mà con đứng trước cha, đúng điều kiện của hậu thứ tự, không cần đệ quy.

### Các bước giải

1. Duyệt tiền thứ tự bằng ngăn xếp, ghi các nút vào `order`.
2. Duyệt `order` từ cuối về đầu, tính `sum[v]` từ tổng của hai con.
3. `total = sum[gốc]`.
4. Với mỗi nút khác gốc, tính `s · (total − s)` và giữ giá trị lớn nhất (trong JS/TS: giữ `s` có `|total − 2s|` nhỏ nhất rồi nhân một lần bằng `BigInt`).
5. Trả về giá trị lớn nhất modulo 1e9 + 7.

### Độ phức tạp

- **Thời gian:** O(n), hai lượt tuyến tính qua các nút.
- **Bộ nhớ:** O(n) cho danh sách nút và bảng tổng.

### Sau bài này bạn nên biết

- Mẫu **"cắt một cạnh = tách một cây con"**: mọi bài cắt cây đều quy về thông tin của cây con và phần bù `total − sub`.
- Tính một đại lượng cho **mọi** cây con chỉ tốn một lượt hậu thứ tự.
- Đi ngược thứ tự tiền thứ tự là cách khử đệ quy gọn cho hậu thứ tự.
- Chỉ lấy modulo **sau khi** đã chọn xong giá trị lớn nhất; và để ý giới hạn số nguyên an toàn của JavaScript.

### Bài nâng cao gợi ý

- [508. Most Frequent Subtree Sum](#p0508): cũng tính tổng mọi cây con, nhưng đếm tần suất.
- [2049. Count Nodes With the Highest Score](14-do-thi-bfs-dfs.md#p2049): xóa một nút tách cây thành nhiều phần, điểm là tích kích thước các phần, cùng mẫu cây con và phần bù.
- [2322. Minimum Score After Removals on a Tree](14-do-thi-bfs-dfs.md#p2322): cắt hai cạnh, cần thêm quan hệ tổ tiên giữa các cây con.
- [124. Binary Tree Maximum Path Sum](#p0124): một bài "giá trị suy từ con" khó hơn trên cây nhị phân.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p1367"></a>1367. Linked List in Binary Tree

**Độ khó:** Trung bình · **Tag:** Linked List, Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/linked-list-in-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1367-linked-list-in-binary-tree/) · **[▶ Xem hoạt hình](../../medium/1367-linked-list-in-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho một danh sách liên kết và một cây nhị phân. Kiểm tra xem dãy giá trị của danh sách có xuất hiện liên tiếp trên một **đường đi xuống** nào đó trong cây không (đường đi bắt đầu ở nút bất kỳ, mỗi bước đi từ cha xuống con).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isSubPath(head: ListNode, root: TreeNode) → bool`

```text
head = [4, 2, 8]
root = [1, 4, 4, null, 2, 2, null, 1, null, 6, 8, null, null, null, null, 1, 3]
→ true

head = [1, 4, 2, 6]
root = [1, 4, 4, null, 2, 2, null, 1, null, 6, 8, null, null, null, null, 1, 3]
→ true

head = [1, 4, 2, 6, 8]
root = [1, 4, 4, null, 2, 2, null, 1, null, 6, 8, null, null, null, null, 1, 3]
→ false
```

- Danh sách liên kết được viết thành mảng các giá trị, từ đầu đến cuối.
- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Con phải của gốc mang giá trị 4, con trái của nó là 2, và nút 2 này có con phải là 8. Đi xuống theo ba nút đó đọc được đúng `4, 2, 8`, nên trả về `true`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 2500]`
- Số nút của danh sách nằm trong khoảng `[1, 100]`
- `1 ≤ Node.val ≤ 100` với mọi nút của danh sách liên kết và của cây nhị phân

### Cách nghĩ

- **Ngây thơ:** từ mỗi nút của cây, thử khớp danh sách bằng DFS đi xuống. Nếu khớp hết thì trả về đúng. Chi phí O(n · m) với `n` nút cây và `m` phần tử danh sách. Với giới hạn đề (n ≤ 2500, m ≤ 100) cách này đủ nhanh, và là lời giải phổ biến.
- **Nhìn lại bản chất:** mỗi đường đi từ gốc xuống một nút là một **chuỗi**. Ta đang hỏi danh sách có phải là **chuỗi con liên tiếp** của một trong các chuỗi đó không. "Tìm chuỗi con" gợi ngay tới **KMP** ([28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028)).
- **KMP trên cây:** xây bảng thất bại (failure table) của danh sách một lần. Khi đi xuống cây, mang theo **trạng thái KMP** `k` = số phần tử danh sách đang khớp ở cuối đường đi hiện tại. Tại nút mới:
  - nếu giá trị khác `pat[k]`, lùi `k = fail[k - 1]` cho tới khi khớp hoặc `k = 0`;
  - nếu khớp thì tăng `k`;
  - `k = m` nghĩa là đã tìm thấy.
- **Điểm tinh tế:** trạng thái là của **từng đường đi**, nên mỗi con nhận lại đúng `k` của cha. Hai nhánh anh em không ảnh hưởng nhau. Đây là lý do ta đẩy cặp `(nút, k)` vào ngăn xếp thay vì giữ một biến toàn cục.
- **Lợi ích:** cách ngây thơ khởi động lại từ đầu ở mỗi nút; KMP tái sử dụng phần đã khớp nên trên dữ liệu thông thường chạy gần O(n + m). Trường hợp xấu nhất vẫn bị chặn bởi O(n · m) do mỗi nút có thể lùi tối đa `m` bước.
- Dùng ngăn xếp tường minh để cây dạng chuỗi dài 2500 nút không làm tràn đệ quy.

### Kiến thức cần có trước

- Duyệt danh sách liên kết và duyệt cây bằng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094)).
- Thuật toán KMP và bảng thất bại ([28. Find the Index of the First Occurrence in a String](04-xu-ly-chuoi.md#p0028)).
- Ý tưởng "truyền trạng thái từ cha xuống con" trong DFS, như [98. Validate Binary Search Tree](#p0098).

### Ý tưởng và sơ đồ

Danh sách `[1, 1, 2]` có bảng thất bại `[0, 1, 0]`. Đi trên cây dạng chuỗi `1 → 1 → 1 → 2`:

```mermaid
flowchart TD
    N1["nút 1<br/>k: 0 → 1"] --> N2["nút 1<br/>k: 1 → 2"]
    N2 --> N3["nút 1<br/>k = 2, khác pat[2] = 2<br/>lùi k = fail[1] = 1<br/>khớp pat[1], k = 2"]
    N3 --> N4["nút 2<br/>k: 2 → 3 = m"]
    N4 --> R(["Tìm thấy"])
```

Cách ngây thơ sẽ thử khớp lại từ nút thứ hai, thứ ba...; KMP chỉ lùi một bước ở nút thứ ba rồi đi tiếp.

Xử lý mỗi phần tử lấy ra từ ngăn xếp:

```mermaid
flowchart TD
    P["Lấy (node, k)"] --> E{"node rỗng?"}
    E -- "Có" --> SK["Bỏ qua"]
    E -- "Không" --> F["Lùi k theo fail<br/>khi node.val ≠ pat[k]"]
    F --> M{"node.val = pat[k]?"}
    M -- "Có" --> I["k = k + 1"]
    M -- "Không" --> C
    I --> C{"k = m?"}
    C -- "Có" --> T(["Đúng"])
    C -- "Không" --> PU["Đẩy (left, k), (right, k)"]
```

### Các bước giải

1. Chép giá trị danh sách vào mảng `pat`, tính bảng thất bại `fail`.
2. Đẩy `(root, 0)` vào ngăn xếp.
3. Lấy `(node, k)`; bỏ qua nút rỗng. Lùi `k` theo `fail` khi chưa khớp; khớp thì tăng `k`.
4. Nếu `k == m`, trả về đúng; nếu không, đẩy hai con kèm `k`.
5. Ngăn xếp rỗng thì trả về sai.

### Độ phức tạp

- **Thời gian:** thường gần O(n + m); xấu nhất O(n · m) vì mỗi nút có thể lùi tối đa `m` bước theo bảng thất bại.
- **Bộ nhớ:** O(n + m) cho ngăn xếp và bảng thất bại.

### Sau bài này bạn nên biết

- Đường đi từ gốc xuống là một "chuỗi"; nhiều thuật toán chuỗi (KMP, băm chuỗi) **chạy được trên cây** nếu trạng thái được truyền theo từng nhánh.
- Khi DFS mang trạng thái, hãy để trạng thái **thuộc về phần tử trên ngăn xếp**, không phải biến dùng chung, để các nhánh không giẫm lên nhau.
- Lời giải "thử từ mọi nút" là một hàm DFS lồng trong DFS; nhận ra cấu trúc này giúp bạn giải nhanh các bài tương tự.

### Bài nâng cao gợi ý

- [572. Subtree of Another Tree](#p0572): so khớp cả một cây con thay vì một đường đi.
- [437. Path Sum III](#p0437): đếm đường đi xuống có tổng bằng k, mang tổng tiền tố theo từng nhánh.
- [1392. Longest Happy Prefix](04-xu-ly-chuoi.md#p1392): luyện bảng thất bại của KMP trên chuỗi.

### Bài liên quan (cùng tag)

- [114. Flatten Binary Tree to Linked List](#p0114) (Binary Tree, Depth-First Search, Linked List, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Depth-First Search, Linked List, Tree)
- [117. Populating Next Right Pointers in Each Node II](#p0117) (Binary Tree, Depth-First Search, Linked List, Tree)
- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p1372"></a>1372. Longest ZigZag Path in a Binary Tree

**Độ khó:** Trung bình · **Tag:** Dynamic Programming, Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1372-longest-zigzag-path-in-a-binary-tree/) · **[▶ Xem hoạt hình](../../medium/1372-longest-zigzag-path-in-a-binary-tree/animation.html)**

### Bài toán hỏi gì

Một đường zigzag đi xuống trong cây nhị phân, luân phiên rẽ sang con trái rồi con phải (hoặc ngược lại) ở mỗi bước. Tìm số **cạnh** lớn nhất của một đường zigzag; đường có thể bắt đầu ở bất kỳ nút nào.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestZigZag(root: TreeNode) → int`

```text
root = [1, null, 1, 1, 1, null, null, 1, 1, null, 1, null, null, null, 1]
→ 3

root = [1, 1, 1, null, 1, null, null, 1, 1, null, 1]
→ 4

root = [1]
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Bắt đầu ở con phải của gốc, rẽ phải, rồi rẽ trái, rồi lại rẽ phải thì đi được 3 cạnh. Nút cuối cùng đó chỉ có con phải, mà bước kế tiếp phải rẽ trái, nên đường zigzag dừng lại ở độ dài 3.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 5·10⁴]`
- `1 ≤ Node.val ≤ 100`

### Cách nghĩ

- **Ngây thơ:** từ mỗi nút, thử hai hướng xuất phát và đi zigzag hết mức. Mỗi lần đi mất tới O(chiều cao), tổng O(n · h), xấu nhất O(n²) với cây lệch.
- **Câu hỏi then chốt:** để biết một đường zigzag có thể đi tiếp xuống con nào, ta chỉ cần biết **bước cuối cùng đi vào nút hiện tại là trái hay phải**, và đường đã dài bao nhiêu. Không cần nhớ cả đường.
- **Trạng thái truyền xuống:** mỗi nút nhận hai số:
  - `a`: độ dài zigzag dài nhất **kết thúc tại nút này** với bước cuối là sang **trái** (nút là con trái);
  - `b`: tương tự với bước cuối sang **phải**.
- **Chuyển trạng thái:**
  - đi xuống con trái: tiếp nối đường có bước cuối là phải, nên con trái nhận `a' = b + 1`; đường có bước cuối "phải" vào con trái là không thể, nên `b' = 0`;
  - đi xuống con phải: `(a', b') = (0, a + 1)`.
- Mọi đường zigzag đều được "đếm" tại **nút dưới cùng** của nó, nên đáp án là giá trị `a` hoặc `b` lớn nhất gặp được. Gốc bắt đầu với `(0, 0)`.
- Đây là **quy hoạch động trên cây theo chiều từ trên xuống**: trạng thái nhỏ, mỗi nút tính O(1). Dùng ngăn xếp để tránh tràn đệ quy với cây sâu 5 · 10⁴ nút.

### Kiến thức cần có trước

- Duyệt cây bằng ngăn xếp ([94. Binary Tree Inorder Traversal](#p0094)).
- Truyền trạng thái từ cha xuống con, như [98. Validate Binary Search Tree](#p0098).
- Tư duy quy hoạch động: chọn trạng thái đủ để quyết định bước tiếp theo.

### Ý tưởng và sơ đồ

Cây `[1, 1, 1, null, 1, null, null, 1, 1, null, 1]`, ghi `(a, b)` tại mỗi nút:

```mermaid
flowchart TD
    R["gốc (0, 0)"] -- "trái" --> L["(1, 0)"]
    R -- "phải" --> RR["(0, 1)"]
    L -- "phải" --> LR["(0, 2)"]
    LR -- "trái" --> LRL["(3, 0)"]
    LR -- "phải" --> LRR["(0, 1)"]
    LRL -- "phải" --> X["(0, 4)"]
```

Đường `gốc → trái → phải → trái → phải` dài 4 cạnh, giá trị lớn nhất trên cây.

Quy tắc truyền trạng thái:

```mermaid
flowchart LR
    N["nút (a, b)"] -- "sang con trái" --> CL["(b + 1, 0)"]
    N -- "sang con phải" --> CR["(0, a + 1)"]
```

### Các bước giải

1. Đẩy `(root, 0, 0)` vào ngăn xếp; `best = 0`.
2. Lấy `(node, a, b)`; cập nhật `best = max(best, a, b)`.
3. Nếu có con trái, đẩy `(left, b + 1, 0)`; nếu có con phải, đẩy `(right, 0, a + 1)`.
4. Ngăn xếp rỗng thì trả về `best`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút xử lý một lần.
- **Bộ nhớ:** O(n) cho ngăn xếp trong trường hợp xấu nhất.

### Sau bài này bạn nên biết

- Bài "đường đi dài nhất có tính chất cục bộ" trên cây thường giải bằng cách hỏi: **cần nhớ gì ở nút hiện tại** để nối dài đường? Ở đây chỉ là hướng của bước cuối.
- Mỗi đường đi được tính đúng một lần tại một **điểm neo** (ở đây là nút dưới cùng), nhờ vậy không bỏ sót hay đếm trùng.
- Đề đếm **cạnh**, không phải nút: một nút đơn lẻ cho 0.
- Quy hoạch động trên cây có thể đi từ trên xuống (bài này) hoặc từ dưới lên (như [124. Binary Tree Maximum Path Sum](#p0124)); chọn hướng nào tự nhiên hơn với trạng thái.

### Bài nâng cao gợi ý

- [124. Binary Tree Maximum Path Sum](#p0124): đường đi có tổng lớn nhất, DP từ dưới lên với một "điểm uốn" tại mỗi nút.
- [543. Diameter of Binary Tree](#p0543): đường dài nhất qua mỗi nút, gộp độ sâu hai bên.
- [687. Longest Univalue Path](#p0687): đường dài nhất mà mọi nút cùng giá trị, cùng kiểu trạng thái theo hướng.
- [337. House Robber III](#p0337): DP trên cây với hai trạng thái mỗi nút.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [337. House Robber III](#p0337) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [968. Binary Tree Cameras](#p0968) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1373. Maximum Sum BST in Binary Tree](#p1373) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](#p0543) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p1373"></a>1373. Maximum Sum BST in Binary Tree

**Độ khó:** Khó · **Tag:** Dynamic Programming, Tree, Depth-First Search, Binary Search Tree, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/) · [Lời giải 4 ngôn ngữ](../../hard/1373-maximum-sum-bst-in-binary-tree/) · **[▶ Xem hoạt hình](../../hard/1373-maximum-sum-bst-in-binary-tree/animation.html)**

### Bài toán hỏi gì

Trong các cây con của một cây nhị phân, xét những cây con là **cây nhị phân tìm kiếm** (BST) hợp lệ. Tìm tổng giá trị lớn nhất của một cây con như vậy. Cây rỗng cũng được tính, nên đáp án không bao giờ âm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSumBST(root: TreeNode) → int`

```text
root = [1, 4, 3, 2, 4, 2, 5, null, null, null, null, null, null, 4, 6]
→ 20

root = [4, 3, null, 1, 2]
→ 2

root = [-4, -2, -5]
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây con có gốc 3 gồm con trái 2, con phải 5, và nút 5 có hai con 4, 6. Đây là một BST hợp lệ với tổng `3 + 2 + 5 + 4 + 6 = 20`. Cả cây thì không phải BST, vì con trái của gốc 1 lại là 4.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 4·10⁴]`
- `-4·10⁴ ≤ Node.val ≤ 4·10⁴`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, kiểm tra cây con của nó có phải BST không ([98. Validate Binary Search Tree](#p0098)) rồi tính tổng. Mỗi lần kiểm tra O(kích thước cây con), tổng O(n²) với cây lệch.
- **Câu hỏi then chốt:** để biết cây con tại một nút có phải BST không, cần gì từ hai con? Theo định nghĩa: cả hai cây con đều là BST, và `max(cây trái) < node.val < min(cây phải)`. Vậy mỗi cây con chỉ cần báo lên cho cha **bốn thông tin**:
  1. có phải BST không;
  2. giá trị nhỏ nhất;
  3. giá trị lớn nhất;
  4. tổng.
- **Gộp từ dưới lên (post-order):** khi đã có thông tin của hai con, thông tin của nút tính trong O(1):
  - min mới = `min(min trái, val)`, max mới = `max(max phải, val)`;
  - tổng mới = tổng trái + `val` + tổng phải.
- **Cây con rỗng:** coi là BST với `min = +∞`, `max = -∞` và tổng 0. Nhờ vậy điều kiện `max trái < val < min phải` luôn đúng khi một bên rỗng, không cần xét riêng trường hợp.
- **Giá trị âm:** một BST có thể có tổng âm; vì cây rỗng được tính, khởi tạo `best = 0`.
- Khác với [98. Validate Binary Search Tree](#p0098) (truyền khoảng từ trên xuống), ở đây ta **gom thông tin từ dưới lên**, vì cần đánh giá **mọi** cây con chứ không chỉ cây gốc.
- Cây có thể là một chuỗi 4 · 10⁴ nút, nên dùng ngăn xếp cho duyệt hậu thứ tự: đẩy nút hai lần, lần thứ hai (cờ "con đã xong") mới tính.

### Kiến thức cần có trước

- Định nghĩa BST và cách kiểm tra ([98. Validate Binary Search Tree](#p0098)).
- Duyệt hậu thứ tự (post-order) không đệ quy.
- Quy hoạch động trên cây: mỗi nút trả về một "bản tóm tắt" của cây con.

### Ý tưởng và sơ đồ

Mỗi nút nhận tóm tắt từ hai con và quyết định:

```mermaid
flowchart TD
    L["Tóm tắt trái<br/>(isBST, min, max, sum)"] --> N{"Cả hai là BST và<br/>max trái < val < min phải?"}
    R["Tóm tắt phải<br/>(isBST, min, max, sum)"] --> N
    N -- "Có" --> Y["BST: min(minL, val), max(maxR, val)<br/>sum = sumL + val + sumR<br/>cập nhật best"]
    N -- "Không" --> F["Không phải BST<br/>(cha cũng không thể là BST)"]
```

Ví dụ cây `[4, 3, null, 1, 2]`: nút 3 có hai con 1 và 2, nhưng `2` nằm bên phải mà nhỏ hơn `3`:

```mermaid
flowchart TD
    N4["4: không BST<br/>(con trái hỏng)"] --> N3["3: không BST<br/>vì min phải = 2 < 3"]
    N3 --> N1["1: BST, sum 1"]
    N3 --> N2["2: BST, sum 2"]
```

Các lá đều là BST; tổng lớn nhất là `2`.

### Các bước giải

1. Duyệt hậu thứ tự bằng ngăn xếp các cặp `(node, conĐãXong)`.
2. Khi lấy ra một nút lần đầu: đẩy lại nó với cờ `true`, rồi đẩy con phải và con trái.
3. Khi lấy ra lần hai: đọc tóm tắt hai con (con rỗng là `(true, +∞, -∞, 0)`).
4. Nếu hợp lệ, lưu tóm tắt BST mới và cập nhật `best` bằng tổng; nếu không, lưu "không phải BST".
5. Trả về `best` (khởi tạo bằng 0).

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút tính tóm tắt một lần trong O(1).
- **Bộ nhớ:** O(n) cho ngăn xếp và bảng tóm tắt.

### Sau bài này bạn nên biết

- Khi cần đánh giá **mọi cây con**, hãy để mỗi cây con trả về một **bản tóm tắt nhỏ** đủ để cha tự quyết định, thay vì kiểm tra lại từ đầu.
- Chọn giá trị cho **cây rỗng** khéo léo (min = +∞, max = -∞) giúp xóa bỏ các nhánh `if` đặc biệt.
- Một cây con không phải BST thì mọi tổ tiên của nó cũng không phải BST; cờ `isBST` lan truyền điều đó tự nhiên.
- Trong C#, dùng `long` cho min/max của cây rỗng để không trùng với giá trị nút ở biên `int`.

### Bài nâng cao gợi ý

- [98. Validate Binary Search Tree](#p0098): kiểm tra một cây có phải BST, cách truyền khoảng từ trên xuống.
- [124. Binary Tree Maximum Path Sum](#p0124): một bài DP trên cây khác, mỗi nút trả về một giá trị và cập nhật đáp án toàn cục.
- [968. Binary Tree Cameras](#p0968): DP trên cây với nhiều trạng thái báo lên cho cha.
- [337. House Robber III](#p0337): mỗi nút trả về hai giá trị (lấy hoặc không lấy nút).

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [337. House Robber III](#p0337) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [968. Binary Tree Cameras](#p0968) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [1372. Longest ZigZag Path in a Binary Tree](#p1372) (Binary Tree, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Binary Search Tree, Binary Tree, Dynamic Programming, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Search Tree, Binary Tree, Dynamic Programming, Tree)

---

## <a id="p1379"></a>1379. Find a Corresponding Node of a Binary Tree in a Clone of That Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/) · [Lời giải 4 ngôn ngữ](../../easy/1379-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/) · **[▶ Xem hoạt hình](../../easy/1379-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/animation.html)**

### Bài toán hỏi gì

Có một cây nhị phân `original`, một bản sao y hệt của nó là `cloned` (cùng hình dạng, cùng giá trị, nhưng là các nút **khác** trong bộ nhớ), và một nút `target` thuộc cây gốc. Hãy trả về nút của cây bản sao nằm ở **đúng vị trí** của `target`. Phải trả về chính nút đó trong `cloned`, không phải nút gốc, cũng không phải một nút mới tạo.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getTargetCopy(original: TreeNode, cloned: TreeNode, target: TreeNode) → TreeNode`

```text
tree = [7, 4, 3, null, null, 6, 19], target = 3
→ 3

tree = [7], target = 7
→ 7

tree = [8, null, 6, null, 5, null, 4, null, 3, null, 2, null, 1]
target = 4
→ 4
```

- Hàm nhận cây gốc, bản sao của nó và nút `target` trong cây gốc; nút được ghi bằng giá trị của nó.

### Giải thích ví dụ

`target` là nút 3, nằm ở vị trí con phải của gốc trong cây gốc. Vì vậy kết quả là nút con phải của gốc trong cây bản sao, cũng mang giá trị 3 nhưng là một nút khác trong bộ nhớ.

### Giới hạn

- Số nút của cây `tree` nằm trong khoảng `[1, 10⁴]`
- Giá trị các nút của `tree` đôi một khác nhau
- Nút `target` là một nút của cây `original` và không phải `null`

### Cách nghĩ

- **Cách ngây thơ:** tìm trong `cloned` một nút có `val == target.val`. Nếu mọi giá trị đều khác nhau thì cách này đúng. Nhưng câu hỏi mở rộng của đề hỏi: *nếu giá trị được phép lặp lại thì sao?* Khi đó tìm theo giá trị có thể dừng ở một nút khác cùng giá trị, sai vị trí.
- **Đổi câu hỏi:** điều gì xác định "cùng vị trí" giữa hai cây? Không phải giá trị, mà là **đường đi từ gốc**: trái, phải, trái... Hai cây có cùng hình dạng, nên cùng một đường đi dẫn tới hai nút tương ứng.
- **Ý tưởng:** duyệt **song song** hai cây. Mỗi bước ta giữ một cặp `(a, b)`: `a` thuộc cây gốc, `b` là nút ở cùng chỗ trong bản sao. Đi trái thì cả hai cùng đi trái, đi phải thì cả hai cùng đi phải.
- **So sánh bằng danh tính (identity), không bằng giá trị:** dừng khi `a` **chính là** `target` (`a is target` trong Python, `===` trong JS/TS, `ReferenceEquals` trong C#). Khi đó `b` là đáp án, kể cả khi cây có nhiều nút cùng giá trị.
- Duyệt bằng ngăn xếp tường minh để không tràn stack trên cây dạng chuỗi.

### Kiến thức cần có trước

- Duyệt cây nhị phân bằng DFS (đệ quy hoặc ngăn xếp): [94. Binary Tree Inorder Traversal](#p0094), [144. Binary Tree Preorder Traversal](#p0144).
- Duyệt hai cây cùng lúc: [100. Same Tree](#p0100), [101. Symmetric Tree](#p0101).
- Khác biệt giữa "bằng nhau về giá trị" và "cùng một đối tượng" (tham chiếu).

### Ý tưởng và sơ đồ

Cây `[2, 3, 1, 1]`: gốc 2, con trái 3, con phải 1; nút 3 có con trái cũng là 1. Giả sử `target` là nút `1` **con phải của gốc**.

```mermaid
flowchart TD
    subgraph O["original"]
        O2["2"] --> O3["3"]
        O2 --> O1R["1 (target)"]
        O3 --> O1L["1"]
    end
    subgraph C["cloned"]
        C2["2"] --> C3["3"]
        C2 --> C1R["1 (đáp án)"]
        C3 --> C1L["1 (bẫy)"]
    end
```

Tìm theo giá trị bằng DFS trước-thứ-tự trên `cloned` sẽ gặp nút `1` dưới `3` trước, sai vị trí. Duyệt song song thì luôn đúng:

```mermaid
flowchart LR
    S["push (2, 2')"] --> P1["pop (2, 2')<br/>2 không phải target<br/>push (1, 1'), (3, 3')"]
    P1 --> P2["pop (3, 3')<br/>không phải target<br/>push (1 dưới 3, 1' dưới 3')"]
    P2 --> P3["pop (1 dưới 3, ...)<br/>cùng giá trị nhưng<br/>không phải target"]
    P3 --> P4["pop (1, 1')<br/>a chính là target"]
    P4 --> R(["Trả về 1' (con phải của gốc bản sao)"])
```

### Các bước giải

1. Đẩy cặp `(original, cloned)` vào ngăn xếp.
2. Lấy cặp `(a, b)` ra; bỏ qua nếu `a` rỗng.
3. Nếu `a` là chính `target` (so sánh tham chiếu), trả về `b`.
4. Đẩy `(a.right, b.right)` và `(a.left, b.left)`.
5. Lặp lại cho đến khi tìm thấy.

### Độ phức tạp

- **Thời gian:** O(n), mỗi cặp nút được xét tối đa một lần.
- **Bộ nhớ:** O(n) trong trường hợp xấu nhất cho ngăn xếp (O(h) với h là chiều cao của cây cân bằng).

### Sau bài này bạn nên biết

- **Duyệt song song hai cấu trúc cùng hình dạng** là một mẫu chung: so sánh hai cây, gộp hai cây, sao chép cây.
- Khi đề trả về hoặc nhận vào một **nút**, hãy nghĩ đến danh tính của đối tượng, không chỉ giá trị; giá trị trùng lặp là cái bẫy phổ biến.
- Một cách khác: ghi lại đường đi (trái/phải) từ gốc tới `target` rồi đi theo đường đó trong `cloned`; cũng O(n), nhưng duyệt song song gọn hơn.
- Bộ kiểm thử của repo cố ý có cây chứa giá trị trùng lặp để bắt lời giải tìm theo giá trị.

### Bài nâng cao gợi ý

- [100. Same Tree](#p0100): so sánh hai cây bằng duyệt song song.
- [617. Merge Two Binary Trees](#p0617): duyệt song song hai cây có thể khác hình dạng và tạo cây mới.
- [138. Copy List with Random Pointer](06-danh-sach-lien-ket.md#p0138): sao chép danh sách có con trỏ ngẫu nhiên, cần ánh xạ nút gốc sang nút bản sao.
- [236. Lowest Common Ancestor of a Binary Tree](#p0236): tham số và kết quả là nút, so sánh bằng tham chiếu.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p1382"></a>1382. Balance a Binary Search Tree

**Độ khó:** Trung bình · **Tag:** Divide and Conquer, Greedy, Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/balance-a-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1382-balance-a-binary-search-tree/) · **[▶ Xem hoạt hình](../../medium/1382-balance-a-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân tìm kiếm (BST), có thể rất lệch. Hãy trả về một BST **cân bằng chiều cao** chứa đúng các giá trị đó: tại mọi nút, chiều cao cây con trái và cây con phải chênh nhau không quá 1. Có nhiều cây cân bằng hợp lệ; trả về cây nào cũng được.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `balanceBST(root: TreeNode) → TreeNode`

```text
root = [1, null, 2, null, 3, null, 4, null, null]
→ [2, 1, 3, null, null, null, 4]

root = [2, 1, 3]
→ [2, 1, 3]

root = [1]
→ [1]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.
- Có thể có nhiều đáp án đúng; ví dụ ghi một trong số đó.

### Giải thích ví dụ

Cây ban đầu là một chuỗi `1, 2, 3, 4` chỉ nghiêng sang phải. Đưa 2 lên làm gốc, con trái là 1, con phải là 3, và 4 nằm dưới 3: vẫn đúng thứ tự BST, còn hai bên của gốc cao 1 và 2 nên chỉ chênh nhau 1.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁴]`
- `1 ≤ Node.val ≤ 10⁵`

### Cách nghĩ

- **Cách nghĩ phức tạp:** dùng các phép xoay như cây AVL hay cây đỏ đen để sửa từng chỗ lệch. Làm được, nhưng nhiều trường hợp, dễ sai, và đây là việc của cấu trúc dữ liệu tự cân bằng chứ không phải của một bài phỏng vấn.
- **Câu hỏi mở khóa:** ta có cần giữ lại *cấu trúc* cũ không? Không. Ta chỉ cần giữ lại *tập giá trị*. Vậy hãy tách bài toán làm hai: **lấy giá trị ra**, rồi **xây cây mới**.
- **Lấy giá trị ra theo thứ tự:** duyệt trung thứ tự (in-order) của BST cho dãy giá trị **tăng dần**. Một lần duyệt là có mảng đã sắp xếp, không cần sắp lại.
- **Xây cây cân bằng từ mảng đã sắp xếp:** chọn phần tử **ở giữa** làm gốc. Mọi phần tử bên trái nhỏ hơn (thành cây con trái), bên phải lớn hơn (cây con phải), và hai nửa chênh nhau tối đa một phần tử. Lặp lại trên từng nửa; đây chính là bài [108. Convert Sorted Array to Binary Search Tree](#p0108).
- Vì sao chiều cao lệch không quá 1? Cây dựng theo cách này trên `k` giá trị có chiều cao `floor(log2 k) + 1`; hai nửa có kích thước chênh nhau tối đa 1 nên chiều cao chênh nhau tối đa 1.
- **Chú ý độ sâu:** cây đầu vào có thể là một chuỗi 10^4 nút, nên phần duyệt nên dùng ngăn xếp tường minh. Phần dựng lại chỉ sâu O(log n), đệ quy thoải mái.

### Kiến thức cần có trước

- Tính chất BST và duyệt trung thứ tự cho dãy tăng dần: [94. Binary Tree Inorder Traversal](#p0094), [98. Validate Binary Search Tree](#p0098).
- Dựng BST cân bằng từ mảng đã sắp xếp: [108. Convert Sorted Array to Binary Search Tree](#p0108).
- Định nghĩa cây cân bằng chiều cao: [110. Balanced Binary Tree](#p0110).
- Chia để trị: chia mảng tại điểm giữa.

### Ý tưởng và sơ đồ

Đầu vào là chuỗi lệch phải `1 → 2 → 3 → 4`. Bước 1 duyệt trung thứ tự, bước 2 dựng lại từ giữa:

```mermaid
flowchart LR
    T["Cây lệch<br/>1 - 2 - 3 - 4<br/>chiều cao 4"] -- "in-order" --> A["vals = [1, 2, 3, 4]"]
    A -- "chọn giữa" --> B["mid = 1 → gốc 2<br/>trái: [1], phải: [3, 4]"]
    B --> C["[3, 4]: mid → 3<br/>con phải 4"]
    C --> R(["Cây mới: 2 (1, 3 (-, 4))<br/>chiều cao 3"])
```

Cây đệ quy của hàm `build(lo, hi)` trên `vals = [1, 2, 3, 4]` (chỉ số 0..3):

```mermaid
flowchart TD
    R["build(0, 3)<br/>mid = 1 → nút 2"] --> L["build(0, 0)<br/>mid = 0 → nút 1"]
    R --> RR["build(2, 3)<br/>mid = 2 → nút 3"]
    L --> L1["build(0, -1) → null"]
    L --> L2["build(1, 0) → null"]
    RR --> R1["build(2, 1) → null"]
    RR --> R2["build(3, 3)<br/>mid = 3 → nút 4"]
```

Tại nút 2: cây con trái cao 1, cây con phải cao 2, chênh 1, hợp lệ. Tương tự với mọi nút khác.

### Các bước giải

1. Duyệt trung thứ tự bằng ngăn xếp: đẩy cả nhánh trái, lấy một nút ra, ghi giá trị, chuyển sang con phải. Kết quả là `vals` tăng dần.
2. Định nghĩa `build(lo, hi)`: nếu `lo > hi` trả về null; ngược lại lấy `mid = (lo + hi) / 2`, tạo nút `vals[mid]` với con trái `build(lo, mid - 1)` và con phải `build(mid + 1, hi)`.
3. Trả về `build(0, n - 1)`.

### Độ phức tạp

- **Thời gian:** O(n): một lần duyệt, mỗi giá trị tạo đúng một nút.
- **Bộ nhớ:** O(n) cho mảng giá trị và cây mới, cộng O(h) cho ngăn xếp duyệt và O(log n) cho đệ quy dựng cây.

### Sau bài này bạn nên biết

- **Tách "lấy dữ liệu" và "dựng lại"**: khi cấu trúc cũ khó sửa tại chỗ, thường dễ hơn nhiều nếu đổ dữ liệu ra một dạng đơn giản (mảng đã sắp xếp) rồi dựng lại từ đầu.
- In-order của BST = dãy tăng dần; chọn phần tử giữa = cây cân bằng. Hai sự thật này kết hợp giải nhiều bài về BST.
- Cẩn thận đệ quy trên cây đầu vào có thể rất sâu; cây đầu ra cân bằng nên đệ quy an toàn.
- Một BST có nhiều dạng cân bằng hợp lệ (ví dụ chọn phần tử giữa lệch trái hay lệch phải), nên bộ kiểm thử dùng bộ kiểm tra tính chất thay vì so khớp một cây cố định.

### Bài nâng cao gợi ý

- [108. Convert Sorted Array to Binary Search Tree](#p0108): dựng BST cân bằng từ mảng đã sắp xếp, nửa sau của bài này.
- [109. Convert Sorted List to Binary Search Tree](#p0109): như trên nhưng từ danh sách liên kết; có cách mô phỏng in-order để đạt O(n) không cần mảng phụ.
- [110. Balanced Binary Tree](#p0110): kiểm tra một cây có cân bằng chiều cao không, tính chiều cao từ dưới lên.
- [1038. Binary Search Tree to Greater Sum Tree](#p1038): một bài khác khai thác thứ tự in-order (ngược) của BST.

### Bài liên quan (cùng tag)

- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Binary Search Tree, Binary Tree, Divide and Conquer, Tree)
- [109. Convert Sorted List to Binary Search Tree](#p0109) (Binary Search Tree, Binary Tree, Divide and Conquer, Tree)
- [230. Kth Smallest Element in a BST](#p0230) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p1448"></a>1448. Count Good Nodes in Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/count-good-nodes-in-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1448-count-good-nodes-in-binary-tree/) · **[▶ Xem hoạt hình](../../medium/1448-count-good-nodes-in-binary-tree/animation.html)**

### Bài toán hỏi gì

Một nút của cây nhị phân gọi là "tốt" nếu trên đường đi từ gốc xuống nó không có nút nào mang giá trị lớn hơn nó. Đếm số nút tốt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `goodNodes(root: TreeNode) → int`

```text
root = [3, 1, 4, 3, null, 1, 5]
→ 4

root = [3, 3, null, 4, 2]
→ 3

root = [1]
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Gốc 3 luôn tốt. Nút 4 và nút 5 bên phải lần lượt lớn hơn mọi nút phía trên, còn nút 3 ở dưới cùng bên trái có đường đi `3, 1, 3` không chứa số nào lớn hơn 3. Hai nút mang giá trị 1 không tốt vì phía trên có 3, nên có 4 nút tốt.

### Giới hạn

- Số nút của cây nhị phân nằm trong khoảng `[1, 10⁵]`
- Giá trị mỗi nút nằm trong khoảng `[-10⁴, 10⁴]`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, đi lại từ gốc xuống để tìm giá trị lớn nhất trên đường: O(n · h), tệ tới O(n²) với cây dạng chuỗi.
- **Câu hỏi đúng:** để biết một nút có tốt không, ta cần **toàn bộ** đường đi hay chỉ cần **một con số**? Chỉ cần giá trị lớn nhất của các tổ tiên.
- Con số đó dễ truyền xuống: con của nút `v` nhận `max(max của tổ tiên v, v.val)`. Đây là mẫu **truyền thông tin từ trên xuống** trong DFS, giống như truyền khoảng `(lo, hi)` khi kiểm tra cây BST.
- Gốc luôn tốt vì không có tổ tiên (max ban đầu là âm vô cùng). Dấu so sánh là `>=`: giá trị **bằng** max vẫn là nút tốt.
- Dùng ngăn xếp tường minh chứa cặp `(nút, max tổ tiên)` để tránh tràn ngăn xếp đệ quy trên cây rất sâu.

### Kiến thức cần có trước

- Duyệt cây nhị phân bằng DFS (đệ quy hoặc ngăn xếp).
- Mẫu truyền tham số xuống cây như trong [98. Validate Binary Search Tree](#p0098) hoặc [112. Path Sum](#p0112).

### Ý tưởng và sơ đồ

Cây `[3, 1, 4, 3, null, 1, 5]`, mỗi nút ghi kèm max của tổ tiên:

```mermaid
flowchart TD
    R["3 (max -∞): tốt"] --> L["1 (max 3): không"]
    R --> Ri["4 (max 3): tốt"]
    L --> LL["3 (max 3): tốt"]
    Ri --> RL["1 (max 4): không"]
    Ri --> RR["5 (max 4): tốt"]
```

Có 4 nút tốt. Chú ý nút `3` ở tầng dưới cùng vẫn tốt vì bằng max chứ không nhỏ hơn.

Xử lý một phần tử lấy ra khỏi ngăn xếp:

```mermaid
flowchart TD
    P["Lấy (node, best)"] --> Q{"node.val >= best?"}
    Q -- "Có" --> G["Đếm thêm 1<br/>best = node.val"]
    Q -- "Không" --> N["Giữ nguyên best"]
    G --> C["Đẩy các con với best"]
    N --> C
```

### Các bước giải

1. Đẩy `(root, -∞)` vào ngăn xếp.
2. Lấy ra `(node, best)`; nếu `node.val >= best` thì tăng bộ đếm và đặt `best = node.val`.
3. Đẩy các con khác rỗng kèm `best`.
4. Lặp đến khi ngăn xếp rỗng; trả về bộ đếm.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút xét một lần.
- **Bộ nhớ:** O(h) đến O(n) cho ngăn xếp, với `h` là chiều cao cây.

### Sau bài này bạn nên biết

- Khi điều kiện của một nút phụ thuộc vào **đường đi từ gốc**, hãy nén đường đi thành một (vài) con số và truyền xuống.
- Phân biệt thông tin **từ trên xuống** (tham số truyền cho con) và **từ dưới lên** (giá trị trả về từ con).
- Cẩn thận với dấu bằng: đề tính nút bằng max là tốt.

### Bài nâng cao gợi ý

- [98. Validate Binary Search Tree](#p0098): truyền khoảng giá trị hợp lệ xuống cây.
- [129. Sum Root to Leaf Numbers](#p0129): truyền giá trị số đang ghép xuống từng nhánh.
- [1026. Maximum Difference Between Node and Ancestor](#p1026): truyền cả min và max của tổ tiên.
- [112. Path Sum](#p0112): truyền tổng còn thiếu xuống tới lá.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p1457"></a>1457. Pseudo-Palindromic Paths in a Binary Tree

**Độ khó:** Trung bình · **Tag:** Bit Manipulation, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1457-pseudo-palindromic-paths-in-a-binary-tree/) · **[▶ Xem hoạt hình](../../medium/1457-pseudo-palindromic-paths-in-a-binary-tree/animation.html)**

### Bài toán hỏi gì

Mỗi nút của một cây nhị phân chứa một chữ số từ 1 đến 9. Đếm số đường đi từ gốc tới lá mà các chữ số trên đường đi đó **có thể sắp xếp lại** thành một dãy đối xứng (palindrome).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `pseudoPalindromicPaths(root: TreeNode) → int`

```text
root = [2, 3, 1, 3, 1, null, 1]
→ 2

root = [2, 1, 1, 1, 3, null, null, null, null, null, 1]
→ 1

root = [9]
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây có ba đường từ gốc tới lá. Đường `2, 3, 3` xếp lại được thành `3, 2, 3`, đường `2, 1, 1` xếp lại được thành `1, 2, 1`. Đường `2, 3, 1` có ba chữ số khác nhau nên không thể đối xứng, vậy có 2 đường.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁵]`
- `1 ≤ Node.val ≤ 9`

### Cách nghĩ

- **Ngây thơ:** với mỗi đường đi gốc-lá, thu thập danh sách chữ số, thử mọi hoán vị xem có đối xứng không. Số hoán vị bùng nổ theo giai thừa, hoàn toàn không khả thi.
- **Câu hỏi đúng:** khi nào một tập ký tự sắp xếp được thành palindrome? Khi **nhiều nhất một ký tự xuất hiện số lẻ lần** (ký tự đó đứng giữa, các ký tự còn lại chia đều hai bên). Thứ tự không quan trọng, ta chỉ cần **số lần xuất hiện**, mà thật ra chỉ cần **tính chẵn lẻ** của số lần đó.
- Có 9 chữ số, nên tính chẵn lẻ của cả đường đi gói gọn trong **9 bit** của một số nguyên `mask`. Bước qua chữ số `d` thì đảo bit `d`: `mask ^= 1 << d`. Phép XOR tự xử lý chẵn lẻ: gặp lần hai thì bit về 0.
- Tại lá, "nhiều nhất một bit bằng 1" kiểm tra bằng mẹo kinh điển `mask & (mask − 1) == 0` (phép này xóa bit 1 thấp nhất; nếu kết quả bằng 0 thì ban đầu có không quá một bit).
- **DFS mang theo trạng thái:** mỗi nút con nhận một bản sao của `mask` (số nguyên được truyền theo giá trị), nên không cần bước "hoàn tác" khi quay lui.
- **Cây có thể rất sâu** (tới 10⁵ nút thành một chuỗi): đệ quy dễ tràn ngăn xếp trong Python hoặc JS, nên dùng DFS lặp với ngăn xếp tự quản lý.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu từ gốc tới lá, như [112. Path Sum](#p0112) và [129. Sum Root to Leaf Numbers](#p0129).
- Phép XOR và dịch bit; mẹo `x & (x − 1)`.
- Điều kiện để hoán vị của một chuỗi là palindrome.

### Ý tưởng và sơ đồ

Cây `[2, 3, 1, 3, 1, null, 1]`, theo dõi `mask` (viết các chữ số có số lần lẻ):

```mermaid
flowchart TD
    R["2<br/>lẻ: {2}"] --> A["3<br/>lẻ: {2, 3}"]
    R --> B["1<br/>lẻ: {1, 2}"]
    A --> C["3<br/>lẻ: {2}"]
    A --> D["1<br/>lẻ: {1, 2, 3}"]
    B --> E["1<br/>lẻ: {2}"]
    C --> C1(["Lá: 1 lẻ → tính"])
    D --> D1(["Lá: 3 lẻ → bỏ"])
    E --> E1(["Lá: 1 lẻ → tính"])
```

Kết quả là 2. Quyết định tại mỗi nút:

```mermaid
flowchart TD
    P["Lấy (node, mask) từ ngăn xếp"] --> X["mask = mask XOR (1 << node.val)"]
    X --> L{"node là lá?"}
    L -- "Có" --> Q{"mask & (mask − 1) == 0?"}
    Q -- "Có" --> CNT["count += 1"]
    Q -- "Không" --> SKIP["Bỏ qua"]
    L -- "Không" --> PUSH["Đẩy các con (nếu có)<br/>cùng mask mới"]
```

### Các bước giải

1. Nếu cây rỗng, trả về 0. Đẩy `(root, 0)` vào ngăn xếp.
2. Lấy `(node, mask)` ra, cập nhật `mask ^= 1 << node.val`.
3. Nếu `node` là lá: tăng `count` khi `mask & (mask − 1) == 0`.
4. Nếu không: đẩy con trái và con phải (nếu tồn tại) cùng `mask` mới.
5. Khi ngăn xếp rỗng, trả về `count`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần với O(1) công việc.
- **Bộ nhớ:** O(h) cho ngăn xếp, `h` là chiều cao cây (tệ nhất O(n)).

### Sau bài này bạn nên biết

- Mẫu **"mặt nạ chẵn lẻ"**: khi chỉ cần biết mỗi loại xuất hiện chẵn hay lẻ lần, gói tất cả vào các bit và cập nhật bằng XOR.
- Mẹo `x & (x − 1) == 0` kiểm tra "không quá một bit bằng 1" (cũng là cách kiểm tra lũy thừa của 2 khi `x > 0`).
- Trạng thái kiểu số nguyên truyền theo giá trị nên DFS không cần hoàn tác; với trạng thái kiểu mảng thì phải hoàn tác khi quay lui.
- Chỉ kiểm tra điều kiện tại **lá** (nút không có con nào), không phải tại nút chỉ thiếu một con.

### Bài nâng cao gợi ý

- [112. Path Sum](#p0112): đường đi gốc-lá với trạng thái là tổng, nền tảng của bài này.
- [129. Sum Root to Leaf Numbers](#p0129): DFS mang theo một giá trị tích lũy dọc đường đi.
- [1371. Find the Longest Substring Containing Vowels in Even Counts](18-mang-cong-don-va-cay-fenwick.md#p1371): mặt nạ chẵn lẻ trên chuỗi, kết hợp bảng băm lưu vị trí đầu tiên của mỗi mặt nạ.
- [1915. Number of Wonderful Substrings](05-toan-va-bit.md#p1915): đếm chuỗi con có nhiều nhất một ký tự lẻ lần, đúng điều kiện của bài này nhưng trên chuỗi.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p1530"></a>1530. Number of Good Leaf Nodes Pairs

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-good-leaf-nodes-pairs/) · [Lời giải 4 ngôn ngữ](../../medium/1530-number-of-good-leaf-nodes-pairs/) · **[▶ Xem hoạt hình](../../medium/1530-number-of-good-leaf-nodes-pairs/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân và số `distance`. Đếm số cặp lá khác nhau mà đường đi ngắn nhất giữa chúng (tính theo số cạnh) không vượt quá `distance`.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countPairs(root: TreeNode, distance: int) → int`

```text
root = [1, 2, 3, null, 4], distance = 3
→ 1

root = [1, 2, 3, 4, 5, 6, 7], distance = 3
→ 2

root = [7, 1, 4, 6, null, 5, 3, null, null, null, null, null, 2]
distance = 3
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây chỉ có hai lá là 3 và 4. Đường đi giữa chúng là `4 → 2 → 1 → 3`, dài 3 cạnh, không vượt quá `distance = 3`, nên có 1 cặp.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 2¹⁰]`
- `1 ≤ Node.val ≤ 100`
- `1 ≤ distance ≤ 10`

### Cách nghĩ

- **Ngây thơ:** liệt kê mọi cặp lá, với mỗi cặp tìm tổ tiên chung thấp nhất rồi tính khoảng cách. Có thể tới O(L²) cặp, mỗi cặp lại tốn thêm thời gian tìm tổ tiên chung, quá chậm khi cây có hàng nghìn lá.
- **Quan sát then chốt:** đường đi giữa hai lá luôn "rẽ" đúng một lần, tại **tổ tiên chung thấp nhất** của chúng. Vậy mỗi cặp lá có thể được đếm đúng một lần tại nút rẽ đó: một lá nằm ở cây con trái, lá kia ở cây con phải.
- **Tại nút rẽ cần biết gì?** Không cần danh tính lá, chỉ cần biết **mỗi độ sâu có bao nhiêu lá**. Một lá sâu `i` bên trái và một lá sâu `j` bên phải (tính từ con của nút) cách nhau `i + j + 2` cạnh.
- **Cắt tỉa tự nhiên:** lá sâu hơn `distance` không bao giờ tạo được cặp tốt, nên mỗi nút chỉ cần trả về một mảng đếm nhỏ độ dài `distance + 1` (đề cho `distance ≤ 10`).
- Đây là mẫu **DP trên cây duyệt hậu thứ tự**: con tính xong "bản tóm tắt" rồi giao cho cha; cha ghép hai bản tóm tắt để đếm, rồi dịch xuống một tầng để giao tiếp lên trên.

### Kiến thức cần có trước

- Duyệt cây theo hậu thứ tự (con trước, cha sau) bằng đệ quy.
- Ý tưởng "đếm tại tổ tiên chung thấp nhất", như khi tính đường kính cây ở [543. Diameter of Binary Tree](#p0543).
- Kỹ thuật ghép hai bảng đếm: số cặp = tổng tích `left[i] * right[j]` trên các ô hợp lệ.

### Ý tưởng và sơ đồ

Với cây `[1, 2, 3, 4, 5, 6, 7]` và `distance = 3`: các lá là 4, 5, 6, 7. Mảng `cnt[d]` của mỗi nút đếm số lá cách nó `d` cạnh.

```mermaid
flowchart TD
    N1["Nút 1<br/>trái: cnt = [0, 2]<br/>phải: cnt = [0, 2]<br/>cặp qua nút 1 cần 1 + 1 + 2 = 4 > 3, không đếm"]
    N2["Nút 2<br/>lá 4 và lá 5: 0 + 0 + 2 = 2 ≤ 3<br/>đếm 1 cặp, trả về [0, 2, 0, 0]"]
    N3["Nút 3<br/>lá 6 và lá 7: đếm 1 cặp<br/>trả về [0, 2, 0, 0]"]
    L4["Lá 4: [1, 0, 0, 0]"]
    L5["Lá 5: [1, 0, 0, 0]"]
    L6["Lá 6: [1, 0, 0, 0]"]
    L7["Lá 7: [1, 0, 0, 0]"]
    N1 --> N2
    N1 --> N3
    N2 --> L4
    N2 --> L5
    N3 --> L6
    N3 --> L7
```

Kết quả là 2. Nếu `distance = 4` thì tại nút 1 còn đếm thêm 2 × 2 = 4 cặp, tổng 6.

Công việc tại một nút trong:

```mermaid
flowchart LR
    A["Nhận left, right<br/>từ hai con"] --> B["Với mọi i, j mà<br/>i + j + 2 ≤ distance:<br/>pairs += left[i] * right[j]"]
    B --> C["cnt[d + 1] = left[d] + right[d]<br/>bỏ phần vượt distance"]
    C --> D(["Trả cnt cho cha"])
```

### Các bước giải

1. Viết `dfs(node)` trả về mảng `cnt` độ dài `distance + 1`.
2. Nút rỗng trả về toàn 0; lá trả về `cnt[0] = 1`.
3. Nút trong: gọi đệ quy hai con, cộng vào biến tổng mọi `left[i] * right[j]` với `i + j + 2 ≤ distance`.
4. Dịch hai mảng xuống một tầng, cộng lại thành `cnt` và trả về.
5. Gọi `dfs(root)`, đáp án là biến tổng.

### Độ phức tạp

- **Thời gian:** O(n · distance²), với `distance ≤ 10` gần như tuyến tính theo số nút.
- **Bộ nhớ:** O(h · distance) cho ngăn xếp đệ quy và các mảng đếm, `h` là chiều cao cây.

### Sau bài này bạn nên biết

- Bài đếm cặp đỉnh theo khoảng cách trên cây thường giải bằng cách **đếm tại tổ tiên chung thấp nhất**, mỗi cặp được đếm đúng một lần.
- Hàm đệ quy có thể trả về một **bản tóm tắt nhỏ** (mảng đếm theo độ sâu) thay vì một con số; ràng buộc nhỏ của đề (ở đây `distance ≤ 10`) là gợi ý cho kích thước bản tóm tắt.
- Cẩn thận lệch một: lá sâu `i` tính từ **con** của nút cách nút `i + 1` cạnh, nên điều kiện là `i + j + 2 ≤ distance`.
- Không ghép hai lá cùng phía tại một nút: cặp đó đã được đếm ở nút thấp hơn.

### Bài nâng cao gợi ý

- [543. Diameter of Binary Tree](#p0543): cũng xét đường đi rẽ tại một nút, nhưng chỉ cần độ sâu lớn nhất.
- [863. All Nodes Distance K in Binary Tree](#p0863): tìm mọi nút cách một nút cho trước đúng `k` cạnh.
- [124. Binary Tree Maximum Path Sum](#p0124): DP trên cây hậu thứ tự, ghép kết quả hai nhánh tại nút rẽ.
- [1617. Count Subtrees With Max Distance Between Cities](14-do-thi-bfs-dfs.md#p1617): đếm theo khoảng cách trên cây, khó hơn nhiều.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](#p0124) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [337. House Robber III](#p0337) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [508. Most Frequent Subtree Sum](#p0508) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [543. Diameter of Binary Tree](#p0543) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [563. Binary Tree Tilt](#p0563) (Binary Tree, DP on Trees, Depth-First Search, Tree)
- [687. Longest Univalue Path](#p0687) (Binary Tree, DP on Trees, Depth-First Search, Tree)

---

## <a id="p1609"></a>1609. Even Odd Tree

**Độ khó:** Trung bình · **Tag:** Tree, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/even-odd-tree/) · [Lời giải 4 ngôn ngữ](../../medium/1609-even-odd-tree/) · **[▶ Xem hoạt hình](../../medium/1609-even-odd-tree/animation.html)**

### Bài toán hỏi gì

Kiểm tra một cây nhị phân có thỏa luật "chẵn lẻ theo tầng" hay không: ở các tầng có chỉ số chẵn (0, 2, 4, ...) mọi giá trị đều lẻ và tăng ngặt từ trái sang phải; ở các tầng có chỉ số lẻ mọi giá trị đều chẵn và giảm ngặt từ trái sang phải.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `isEvenOddTree(root: TreeNode) → bool`

```text
root = [1, 10, 4, 3, null, 7, 9, 12, 8, 6, null, null, 2]
→ true

root = [5, 4, 2, 3, 3, 7]
→ false

root = [5, 9, 1, 3, 5, 7]
→ false
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng 0 là `1`, số lẻ. Tầng 1 là `10, 4`, đều chẵn và giảm. Tầng 2 là `3, 7, 9`, đều lẻ và tăng. Tầng 3 là `12, 8, 6, 2`, đều chẵn và giảm. Mọi tầng đều đúng luật nên kết quả là `true`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁵]`
- `1 ≤ Node.val ≤ 10⁶`

### Cách nghĩ

- Luật được phát biểu **theo từng tầng, đọc từ trái sang phải**. Đó chính xác là thứ tự mà **duyệt theo chiều rộng (BFS)** cho ra, nên không cần nghĩ tới cách nào khác.
- Với mỗi tầng, ta chỉ cần nhớ **giá trị đứng ngay trước** trên cùng tầng để so sánh tăng/giảm, cùng với **chỉ số tầng** để biết đang áp luật nào.
- Duyệt từng tầng một (lấy hết các nút của tầng hiện tại rồi mới xây tầng kế) giúp việc "reset" giá trị trước đó ở đầu mỗi tầng trở nên tự nhiên.
- Có thể dừng ngay khi gặp vi phạm đầu tiên: không cần duyệt hết cây.
- DFS cũng làm được (lưu giá trị cuối cùng gặp ở mỗi tầng, duyệt trái trước phải), nhưng BFS bám sát đề bài hơn và dễ đọc hơn.

### Kiến thức cần có trước

- Cây nhị phân và duyệt theo tầng ([102. Binary Tree Level Order Traversal](#p0102)).
- Hàng đợi hoặc danh sách tầng hiện tại / tầng kế tiếp.
- Kiểm tra chẵn lẻ bằng `% 2`.

### Ý tưởng và sơ đồ

Với cây mẫu `[1, 10, 4, 3, null, 7, 9, 12, 8, 6, null, null, 2]`, các tầng là:

```mermaid
flowchart TD
    L0["Tầng 0 (chẵn): 1<br/>lẻ, tăng ngặt ✓"] --> L1["Tầng 1 (lẻ): 10, 4<br/>chẵn, giảm ngặt ✓"]
    L1 --> L2["Tầng 2 (chẵn): 3, 7, 9<br/>lẻ, tăng ngặt ✓"]
    L2 --> L3["Tầng 3 (lẻ): 12, 8, 6, 2<br/>chẵn, giảm ngặt ✓"]
    L3 --> R(["Trả về true"])
```

Quyết định cho mỗi nút:

```mermaid
flowchart TD
    N["Nút có giá trị v ở tầng d<br/>prev = giá trị trước trên cùng tầng"] --> Q{"d chẵn?"}
    Q -- "Có" --> E{"v lẻ và<br/>(chưa có prev hoặc v > prev)?"}
    Q -- "Không" --> O{"v chẵn và<br/>(chưa có prev hoặc v < prev)?"}
    E -- "Không" --> F(["Trả về false"])
    O -- "Không" --> F
    E -- "Có" --> U["prev = v<br/>đưa con trái, con phải vào tầng kế"]
    O -- "Có" --> U
```

### Các bước giải

1. Bắt đầu với tầng `[root]`, `depth = 0`.
2. Với mỗi tầng: đặt `prev` rỗng; duyệt các nút từ trái sang phải và kiểm tra chẵn lẻ cùng thứ tự theo `depth`.
3. Gặp vi phạm thì trả về `false` ngay.
4. Gom các con (trái rồi phải) thành tầng kế, tăng `depth`.
5. Duyệt hết mà không vi phạm thì trả về `true`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được xét một lần.
- **Bộ nhớ:** O(w), với w là số nút của tầng rộng nhất.

### Sau bài này bạn nên biết

- Mẫu **BFS theo tầng** là khung chung cho mọi bài hỏi về "mỗi tầng": tổng, trung bình, lớn nhất, so sánh trong tầng.
- Luôn **reset trạng thái** (ở đây là `prev`) ở đầu mỗi tầng.
- Chú ý chữ **"ngặt"**: hai giá trị bằng nhau trên cùng tầng là vi phạm. Với số âm, `%` trong một số ngôn ngữ cho kết quả âm; ở bài này giá trị đều dương nên an toàn, nhưng nên nhớ điều đó.

### Bài nâng cao gợi ý

- [103. Binary Tree Zigzag Level Order Traversal](#p0103): duyệt theo tầng nhưng đổi chiều mỗi tầng, cùng ý tưởng "tầng chẵn/lẻ khác luật".
- [515. Find Largest Value in Each Tree Row](#p0515): thống kê một đại lượng trên từng tầng.
- [1161. Maximum Level Sum of a Binary Tree](#p1161): tính tổng từng tầng rồi chọn tầng tốt nhất.
- [958. Check Completeness of a Binary Tree](#p0958): dùng BFS để kiểm tra một tính chất cấu trúc của cây.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Tree)
- [102. Binary Tree Level Order Traversal](#p0102) (Binary Tree, Breadth-First Search, Tree)
- [103. Binary Tree Zigzag Level Order Traversal](#p0103) (Binary Tree, Breadth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Tree)
- [107. Binary Tree Level Order Traversal II](#p0107) (Binary Tree, Breadth-First Search, Tree)

---

## <a id="p1766"></a>1766. Tree of Coprimes

**Độ khó:** Khó · **Tag:** Array, Math, Tree, Depth-First Search, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/tree-of-coprimes/) · [Lời giải 4 ngôn ngữ](../../hard/1766-tree-of-coprimes/) · **[▶ Xem hoạt hình](../../hard/1766-tree-of-coprimes/animation.html)**

### Bài toán hỏi gì

Cho một cây gốc tại đỉnh 0, mỗi đỉnh mang một giá trị từ 1 đến 50. Với mỗi đỉnh, tìm **tổ tiên gần nhất** có giá trị nguyên tố cùng nhau với giá trị của đỉnh đó (ước chung lớn nhất bằng 1); không có thì ghi -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getCoprimes(nums: int[], edges: int[][]) → int[]`

```text
nums = [2, 3, 3, 2], edges = [[0, 1], [1, 2], [1, 3]]
→ [-1, 0, 0, 1]

nums = [5, 6, 10, 2, 3, 6, 15]
edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]
→ [-1, 0, -1, 0, 0, 0, -1]

nums = [7], edges = []
→ [-1]
```

### Giải thích ví dụ

Đỉnh 0 không có tổ tiên nên là -1. Đỉnh 1 (giá trị 3) có cha là đỉnh 0 (giá trị 2), nguyên tố cùng nhau, nên là 0. Đỉnh 2 (giá trị 3) có cha cũng mang giá trị 3 nên phải lên tới đỉnh 0. Đỉnh 3 (giá trị 2) nguyên tố cùng nhau ngay với cha là đỉnh 1.

### Giới hạn

- `nums.length = n`
- `1 ≤ nums[i] ≤ 50`
- `1 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[j].length = 2`
- `0 ≤ u_j, v_j < n`
- `u_j ≠ v_j`

### Cách nghĩ

- **Ngây thơ:** với mỗi đỉnh, đi ngược lên từng tổ tiên và tính gcd. Trên cây dạng đường thẳng, mỗi đỉnh có tới O(n) tổ tiên, tổng O(n²) với n = 10^5: quá chậm.
- **Nhìn vào ràng buộc lạ:** giá trị chỉ từ 1 đến 50. Khi một chiều dữ liệu nhỏ bất thường, hãy thử **đổi chiều duyệt**: thay vì duyệt tổ tiên (nhiều), duyệt **giá trị** (ít).
- **Câu hỏi then chốt:** với mỗi giá trị `w` nguyên tố cùng nhau với `nums[u]`, tổ tiên **sâu nhất** mang giá trị `w` là ai? Đáp án của `u` là tổ tiên sâu nhất trong các ứng viên đó.
- Để trả lời "tổ tiên sâu nhất mang giá trị `w`" trong O(1), trong lúc DFS ta giữ cho mỗi giá trị một **ngăn xếp** các đỉnh trên đường đi hiện tại từ gốc. Vào đỉnh thì đẩy, ra đỉnh thì lấy ra; đỉnh trên cùng luôn là tổ tiên sâu nhất mang giá trị đó.
- Đây là mẫu **"trạng thái của đường đi gốc → đỉnh hiện tại"** trong DFS: cấu trúc dữ liệu được cập nhật khi vào và hoàn tác khi ra (backtracking).

### Kiến thức cần có trước

- DFS trên cây cho bởi danh sách cạnh (xây danh sách kề, nhớ đỉnh cha để không đi ngược).
- Thuật toán Euclid tính gcd.
- Ý tưởng "làm rồi hoàn tác" của quay lui.
- DFS bằng ngăn xếp tự quản lý, tránh tràn đệ quy khi cây sâu 10^5 tầng.

### Ý tưởng và sơ đồ

Ví dụ: đường `0 - 1 - 2 - 3` với giá trị `[3, 2, 6, 5]`. Trạng thái các ngăn xếp khi đi xuống:

```mermaid
flowchart TD
    A["Vào 0 (giá trị 3)<br/>không có tổ tiên → -1<br/>stack[3] = [0]"] --> B["Vào 1 (giá trị 2)<br/>xem stack[3] có 0 → đáp án 0<br/>stack[2] = [1]"]
    B --> C["Vào 2 (giá trị 6)<br/>các giá trị nguyên tố cùng nhau với 6<br/>không có ai trên đường → -1<br/>stack[6] = [2]"]
    C --> D["Vào 3 (giá trị 5)<br/>stack[6] đỉnh 2 sâu 2, stack[2] đỉnh 1, stack[3] đỉnh 0<br/>sâu nhất là 2 → đáp án 2"]
```

Đáp án `[-1, 0, -1, 2]`. Khi DFS rời một đỉnh, nó được lấy ra khỏi ngăn xếp của giá trị mình, nên nhánh anh em không bao giờ thấy nó.

Vòng đời của một đỉnh trong DFS lặp:

```mermaid
stateDiagram-v2
    [*] --> Vao: lấy (u, vào) khỏi ngăn xếp DFS
    Vao --> TimDapAn: xét đỉnh của stacks[w]<br/>với mọi w nguyên tố cùng nhau
    TimDapAn --> Day: đẩy (u, độ sâu) vào stacks[nums[u]]
    Day --> LenLich: đẩy (u, ra) rồi đẩy các con
    LenLich --> Ra: các con đã xong
    Ra --> [*]: lấy u khỏi stacks[nums[u]]
```

### Các bước giải

1. Xây danh sách kề; tính trước, với mỗi `v` từ 1 đến 50, danh sách các `w` từ 1 đến 50 có `gcd(v, w) = 1`.
2. Tạo 51 ngăn xếp rỗng `stacks[w]` chứa cặp `(đỉnh, độ sâu)`.
3. DFS lặp từ đỉnh 0. Khi **vào** đỉnh `u`: duyệt các `w` nguyên tố cùng nhau với `nums[u]`, lấy phần tử đầu của `stacks[w]` có độ sâu lớn nhất làm đáp án; rồi đẩy `(u, depth[u])` vào `stacks[nums[u]]`, lên lịch "ra khỏi `u`", và đẩy các con với độ sâu `depth[u] + 1`.
4. Khi **ra** khỏi `u`: lấy phần tử đầu khỏi `stacks[nums[u]]`.
5. Trả về mảng đáp án.

### Độ phức tạp

- **Thời gian:** O(50 · n): mỗi đỉnh xét tối đa 50 đỉnh ngăn xếp.
- **Bộ nhớ:** O(n) cho cây, các ngăn xếp giá trị và ngăn xếp DFS.

### Sau bài này bạn nên biết

- Khi miền giá trị nhỏ (≤ 50, ≤ 26, ≤ 1000), hãy nghĩ tới việc **lặp theo giá trị** thay vì theo phần tử.
- Mẫu **ngăn xếp theo khóa trên đường đi DFS**: đẩy khi vào, lấy ra khi rời, giúp hỏi "tổ tiên gần nhất có tính chất X" trong O(1).
- Trên cây có thể sâu 10^5 tầng, hãy viết DFS lặp (đặc biệt trong Python) để tránh tràn ngăn xếp đệ quy.
- So sánh theo **độ sâu**, không theo chỉ số đỉnh: chỉ số đỉnh không phản ánh vị trí trên đường đi.

### Bài nâng cao gợi ý

- [1519. Number of Nodes in the Sub-Tree With the Same Label](14-do-thi-bfs-dfs.md#p1519): DFS giữ bộ đếm theo nhãn, cũng dựa vào miền giá trị nhỏ.
- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483): một cách khác để hỏi về tổ tiên, bằng nhảy nhị phân (binary lifting).
- [236. Lowest Common Ancestor of a Binary Tree](#p0236): bài kinh điển về quan hệ tổ tiên trên cây.

### Bài liên quan (cùng tag)

- [3715. Sum of Perfect Square Ancestors](#p3715) (Array, Depth-First Search, Math, Number Theory, Tree)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Math, Tree)
- [2440. Create Components With Same Value](14-do-thi-bfs-dfs.md#p2440) (Array, Depth-First Search, Math, Tree)
- [2867. Count Valid Paths in a Tree](14-do-thi-bfs-dfs.md#p2867) (Depth-First Search, Math, Number Theory, Tree)
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559) (Array, Depth-First Search, Math, Tree)
- [204. Count Primes](05-toan-va-bit.md#p0204) (Array, Math, Number Theory)

---

## <a id="p1932"></a>1932. Merge BSTs to Create Single BST

**Độ khó:** Khó · **Tag:** Array, Hash Table, Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/merge-bsts-to-create-single-bst/) · [Lời giải 4 ngôn ngữ](../../hard/1932-merge-bsts-to-create-single-bst/) · **[▶ Xem hoạt hình](../../hard/1932-merge-bsts-to-create-single-bst/animation.html)**

### Bài toán hỏi gì

Cho nhiều cây nhị phân tìm kiếm (BST) nhỏ, mỗi cây tối đa 3 nút và các gốc có giá trị khác nhau. Mỗi bước ghép thay một lá của cây này bằng một cây khác có gốc cùng giá trị (cây đó bị bỏ khỏi danh sách). Hỏi có cách ghép để còn đúng một cây và cây đó là BST hợp lệ không; nếu có trả về gốc, nếu không trả về null.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `canMerge(trees: TreeNode[]) → TreeNode`

```text
trees = [[2, 1], [3, 2, 5], [5, 4]]
→ [3, 2, 5, 1, null, 4]

trees = [[5, 3, 8], [3, 2, 6]]
→ []

trees = [[5, 4], [3]]
→ []
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây gốc 3 có hai lá là 2 và 5. Thay lá 2 bằng cây `[2, 1]` và lá 5 bằng cây `[5, 4]`, ta còn một cây duy nhất. Đọc cây theo thứ tự trái, gốc, phải được `1, 2, 3, 4, 5`, tăng dần, nên đó là BST hợp lệ.

### Giới hạn

- `n = trees.length`
- `1 ≤ n ≤ 5·10⁴`
- Số nút của mỗi cây nằm trong khoảng `[1, 3]`
- Mỗi nút trong đầu vào có thể có con nhưng không có cháu
- Không có hai gốc nào của `trees` cùng giá trị
- Mọi cây trong đầu vào đều là BST hợp lệ
- `1 ≤ TreeNode.val ≤ 5·10⁴`

### Cách nghĩ

- **Ngây thơ:** thử mọi thứ tự ghép rồi kiểm tra: số thứ tự là giai thừa, không khả thi. Cần nhận ra rằng **cấu trúc kết quả gần như bị ép buộc**.
- **Gốc cuối cùng là ai?** Mọi cây trừ gốc cuối cùng đều phải được gắn vào một lá nào đó, nên giá trị gốc của nó xuất hiện như một lá. Vậy gốc cuối cùng là cây có giá trị gốc **không phải lá của cây nào**. Không có cây như vậy (ví dụ hai cây trỏ vòng vào nhau) thì vô vọng.
- **Mỗi cây gắn vào đâu?** Các gốc có giá trị khác nhau, nên lá giá trị `v` chỉ có thể nhận đúng cây gốc `v`. Trong BST hợp lệ mỗi giá trị chỉ xuất hiện một lần, nên mỗi cây được gắn tối đa một lần. Không còn lựa chọn nào: chỉ cần **thực hiện và kiểm tra**.
- **Ghép và kiểm tra trong một lần duyệt:** đi từ gốc xuống, mang theo khoảng mở `(lo, hi)` mà nút phải nằm trong (giống [98. Validate Binary Search Tree](#p0098)). Gặp một lá có giá trị đang chờ trong bảng gốc thì gắn con của cây đó vào lá rồi đi tiếp vào các con mới. Nút nào ra ngoài khoảng thì thất bại; khoảng **chặt** cũng loại luôn giá trị trùng lặp.
- **Kiểm tra cuối:** bảng gốc phải rỗng, nếu không thì còn cây chưa được ghép (ví dụ có hai ứng viên gốc).

### Kiến thức cần có trước

- Tính chất BST và kiểm tra bằng khoảng giới hạn: [98. Validate Binary Search Tree](#p0098).
- Bảng băm ánh xạ giá trị gốc → cây, tập các giá trị lá.
- Duyệt cây bằng ngăn xếp tường minh để tránh tràn đệ quy khi cây ghép thành một chuỗi dài.

### Ý tưởng và sơ đồ

Ví dụ ba cây: `[2, 1]`, `[3, 2, 5]`, `[5, 4]`. Các lá là {1, 2, 5, 4}; chỉ gốc 3 không phải lá, nên 3 là gốc cuối cùng:

```mermaid
flowchart TD
    R["3, khoảng (−∞, +∞)"] --> L["2 là lá, cây gốc 2 đang chờ<br/>gắn con 1, khoảng (−∞, 3)"]
    R --> RR["5 là lá, cây gốc 5 đang chờ<br/>gắn con 4, khoảng (3, +∞)"]
    L --> L1["1 trong (−∞, 2): hợp lệ"]
    RR --> R1["4 trong (3, 5): hợp lệ"]
    L1 --> OK(["Bảng gốc rỗng: trả về [3, 2, 5, 1, null, 4]"])
    R1 --> OK
```

Thuật toán cho từng nút lấy ra khỏi ngăn xếp:

```mermaid
flowchart TD
    P["Lấy (node, lo, hi)"] --> Q{"lo < node.val < hi?"}
    Q -- "Không" --> F(["Trả về null"])
    Q -- "Có" --> G{"node là lá và giá trị<br/>có trong bảng gốc?"}
    G -- "Có" --> H["Gắn con của cây đó vào node<br/>xóa cây khỏi bảng"]
    G -- "Không" --> I["Giữ nguyên"]
    H --> J["Đẩy con trái với (lo, val)<br/>con phải với (val, hi)"]
    I --> J
```

### Các bước giải

1. Lập bảng `giá trị gốc → cây` và tập mọi giá trị lá.
2. Tìm cây có gốc không nằm trong tập lá; không có thì trả về null. Xóa cây đó khỏi bảng.
3. Đẩy `(gốc, −∞, +∞)` vào ngăn xếp. Lấy từng phần tử:
   - giá trị ngoài khoảng thì trả về null;
   - nếu là lá và giá trị có trong bảng thì gắn con của cây tương ứng và xóa nó khỏi bảng;
   - đẩy các con với khoảng thu hẹp.
4. Trả về gốc nếu bảng rỗng, ngược lại null.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đẩy vào ngăn xếp một lần (mỗi cây tối đa 3 nút).
- **Bộ nhớ:** O(n) cho bảng, tập lá và ngăn xếp.

### Sau bài này bạn nên biết

- Khi các lựa chọn **bị ép buộc** (gốc duy nhất, chỗ gắn duy nhất), đừng tìm kiếm: hãy xây dựng thẳng rồi kiểm tra.
- Tìm "gốc" bằng cách loại những phần tử có cạnh đi vào: cùng ý với tìm gốc của rừng hay đỉnh có bậc vào 0.
- Kiểm tra BST bằng khoảng chặt `(lo, hi)` đồng thời phát hiện giá trị trùng.
- Đừng quên kiểm tra **mọi cây đã được dùng**: một BST hợp lệ chưa chắc chứa hết các cây.
- Trong repo này bản C# nhận `TreeNode[]` (LeetCode dùng `IList<TreeNode>`), vì bộ chạy thử tạo mảng.

### Bài nâng cao gợi ý

- [98. Validate Binary Search Tree](#p0098): kiểm tra BST bằng khoảng giới hạn, nền tảng trực tiếp của bài này.
- [99. Recover Binary Search Tree](#p0099): sửa BST có hai nút bị tráo, luyện thêm tính chất thứ tự giữa của BST.
- [1361. Validate Binary Tree Nodes](14-do-thi-bfs-dfs.md#p1361): tìm gốc duy nhất và kiểm tra các nút tạo thành đúng một cây.
- [1110. Delete Nodes And Return Forest](#p1110): thao tác cắt/ghép cấu trúc cây trong một lần duyệt.

### Bài liên quan (cùng tag)

- [653. Two Sum IV - Input is a BST](#p0653) (Binary Search Tree, Binary Tree, Depth-First Search, Hash Table, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Binary Tree, Depth-First Search, Hash Table, Tree)
- [2476. Closest Nodes Queries in a Binary Search Tree](#p2476) (Array, Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (Array, Binary Tree, Hash Table, Tree)

---

## <a id="p2003"></a>2003. Smallest Missing Genetic Value in Each Subtree

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Tree, Depth-First Search, Union-Find · [Đề bài trên LeetCode](https://leetcode.com/problems/smallest-missing-genetic-value-in-each-subtree/) · [Lời giải 4 ngôn ngữ](../../hard/2003-smallest-missing-genetic-value-in-each-subtree/) · **[▶ Xem hoạt hình](../../hard/2003-smallest-missing-genetic-value-in-each-subtree/animation.html)**

### Bài toán hỏi gì

Cho một cây có gốc (dưới dạng mảng cha), mỗi nút mang một giá trị gen dương **khác nhau**. Với từng nút, tìm số nguyên dương nhỏ nhất **không** xuất hiện trong cây con của nút đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `smallestMissingValueSubtree(parents: int[], nums: int[]) → int[]`

```text
parents = [-1, 0, 0, 2], nums = [1, 2, 3, 4]
→ [5, 1, 1, 1]

parents = [-1, 0, 1, 0, 3, 3], nums = [5, 4, 6, 2, 1, 3]
→ [7, 1, 1, 4, 2, 1]

parents = [-1, 2, 3, 0, 2, 4, 1], nums = [2, 3, 4, 5, 6, 7, 8]
→ [1, 1, 1, 1, 1, 1, 1]
```

### Giải thích ví dụ

Cây con của gốc chứa đủ các giá trị 1, 2, 3, 4 nên số nhỏ nhất còn thiếu là 5. Giá trị 1 chỉ có ở gốc, nên cây con của các nút 1 (gồm 2), 2 (gồm 3 và 4) và 3 (gồm 4) đều thiếu ngay số 1.

### Giới hạn

- `n = parents.length = nums.length`
- `2 ≤ n ≤ 10⁵`
- `0 ≤ parents[i] ≤ n - 1` với `i ≠ 0`
- `parents[0] = -1`
- `parents` tạo thành một cây hợp lệ
- `1 ≤ nums[i] ≤ 10⁵`
- Các giá trị `nums[i]` đôi một khác nhau

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, thu thập mọi giá trị trong cây con rồi tìm số thiếu nhỏ nhất. Cây dạng chuỗi làm tổng kích thước các cây con lên tới O(n²).
- **Hỏi: khi nào đáp án khác 1?** Chỉ khi cây con chứa giá trị 1. Vì giá trị đôi một khác nhau, số 1 nằm ở **đúng một** nút `p`. Mọi cây con không chứa `p` đều thiếu số 1, đáp án là 1, xong.
- **Những cây con chứa `p`** là cây con của `p` và của các **tổ tiên** của `p`: chúng nằm trên một đường đi duy nhất từ `p` lên gốc. Bài toán co lại còn một đường đi.
- **Tính đơn điệu:** đi lên từ `p`, mỗi cây con **chứa** cây con trước đó. Tập giá trị chỉ lớn thêm, nên số thiếu nhỏ nhất chỉ **tăng** chứ không giảm. Vậy dùng một tập `seen` chung và một con trỏ `missing` chỉ tiến về phía trước.
- **Không thăm lại:** ở mỗi tổ tiên, chỉ cần thêm những nút chưa từng thêm (các nhánh "anh em" mới). Đánh dấu `visited` khiến cả hành trình thăm mỗi nút đúng một lần, tổng O(n).
- Lời giải này gộp hai kỹ thuật: **thu hẹp phạm vi** (chỉ một đường đi đáng xét) và **tích lũy đơn điệu** (tập lớn dần, con trỏ chỉ tăng), giống tinh thần của [41. First Missing Positive](01-mang-va-bang-bam.md#p0041).

### Kiến thức cần có trước

- Dựng danh sách con từ mảng cha; DFS bằng ngăn xếp để tránh tràn đệ quy.
- Tìm số dương nhỏ nhất bị thiếu, như [41. First Missing Positive](01-mang-va-bang-bam.md#p0041).
- Khái niệm tổ tiên và cây con.

### Ý tưởng và sơ đồ

Ví dụ: `parents = [-1, 0, 1, 0, 3, 3]`, `nums = [5, 4, 6, 2, 1, 3]`. Số 1 ở nút 4; đường đi lên là 4 → 3 → 0.

```mermaid
flowchart TD
    N0["nút 0 (5)"] --> N1["nút 1 (4)"]
    N0 --> N3["nút 3 (2)"]
    N1 --> N2["nút 2 (6)"]
    N3 --> N4["nút 4 (1) ← chứa số 1"]
    N3 --> N5["nút 5 (3)"]
```

Đi lên dọc đường đó, mỗi bước chỉ thêm phần mới:

```mermaid
flowchart LR
    A["Nút 4<br/>thêm {1}<br/>missing = 2"] --> B["Nút 3<br/>thêm {2, 3}<br/>missing = 4"]
    B --> C["Nút 0<br/>thêm {5, 4, 6}<br/>missing = 7"]
    C --> R(["Các nút khác: 1<br/>đáp án [7,1,1,4,2,1]"])
```

Ở nút 3, nút 4 đã thăm nên DFS bỏ qua; chỉ nút 3 và nút 5 được thêm. Ở nút 0, nhánh 1–2 là phần mới.

### Các bước giải

1. Đặt mọi đáp án bằng 1. Tìm nút `p` có giá trị 1; nếu không có, trả về luôn.
2. Dựng `children` từ mảng cha.
3. Lặp với `node = p` cho tới khi vượt quá gốc:
   - DFS từ `node`, bỏ qua nút đã thăm, đánh dấu `seen[nums[x]]`.
   - Tăng `missing` khi `seen[missing]` còn đúng; gán `ans[node] = missing`.
   - `node = parents[node]`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n + V) với V là giá trị lớn nhất: mỗi nút được thêm một lần, `missing` chỉ tăng.
- **Bộ nhớ:** O(n + V) cho danh sách con, cờ đã thăm và mảng `seen`.

### Sau bài này bạn nên biết

- Khi đáp án "tầm thường" cho phần lớn đối tượng, hãy tìm **tập nhỏ** những đối tượng có đáp án không tầm thường (ở đây: một đường đi lên gốc).
- **Tập lồng nhau → con trỏ đơn điệu:** tập lớn dần thì số thiếu nhỏ nhất không bao giờ giảm, tổng chi phí khấu hao O(V).
- Dùng `visited` chung giữa các lần DFS để tổng công việc tuyến tính.
- Cây sâu tới 10^5: dùng ngăn xếp tường minh thay vì đệ quy (nhất là trong Python).

### Bài nâng cao gợi ý

- [41. First Missing Positive](01-mang-va-bang-bam.md#p0041): số dương nhỏ nhất bị thiếu trong mảng, phiên bản không có cây.
- [1519. Number of Nodes in the Sub-Tree With the Same Label](14-do-thi-bfs-dfs.md#p1519): thống kê giá trị theo cây con bằng DFS gộp kết quả từ con lên cha.
- [2049. Count Nodes With the Highest Score](14-do-thi-bfs-dfs.md#p2049): cũng cho cây bằng mảng cha, tính đại lượng theo kích thước cây con.

### Bài liên quan (cùng tag)

- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Dynamic Programming, Tree, Union-Find)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2368. Reachable Nodes With Restrictions](14-do-thi-bfs-dfs.md#p2368) (Array, Depth-First Search, Tree, Union-Find)
- [2538. Difference Between Maximum and Minimum Price Sum](#p2538) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2581. Count Number of Possible Root Nodes](#p2581) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2646. Minimize the Total Price of the Trips](14-do-thi-bfs-dfs.md#p2646) (Array, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p2096"></a>2096. Step-By-Step Directions From a Binary Tree Node to Another

**Độ khó:** Trung bình · **Tag:** String, Tree, Depth-First Search, Binary Tree, Binary Lifting, Lowest Common Ancestor · [Đề bài trên LeetCode](https://leetcode.com/problems/step-by-step-directions-from-a-binary-tree-node-to-another/) · [Lời giải 4 ngôn ngữ](../../medium/2096-step-by-step-directions-from-a-binary-tree-node-to-another/) · **[▶ Xem hoạt hình](../../medium/2096-step-by-step-directions-from-a-binary-tree-node-to-another/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân có các giá trị khác nhau, cùng hai giá trị `startValue` và `destValue`. Mô tả đường đi ngắn nhất từ nút xuất phát tới nút đích bằng một chuỗi các bước: `L` (xuống con trái), `R` (xuống con phải), `U` (lên cha).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `getDirections(root: TreeNode, startValue: int, destValue: int) → string`

```text
root = [5, 1, 2, 3, null, 6, 4], startValue = 3, destValue = 6
→ "UURL"

root = [2, 1], startValue = 2, destValue = 1
→ "L"

root = [2, 1], startValue = 1, destValue = 2
→ "U"
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Nút `3` là con trái của `1`, còn `6` là con trái của `2`; `1` và `2` là hai con của gốc `5`. Đường đi là `3 → 1 → 5 → 2 → 6`: lên cha hai lần (`UU`), xuống phải (`R`), rồi xuống trái (`L`).

### Giới hạn

- Số nút của cây là `n`
- `2 ≤ n ≤ 10⁵`
- `1 ≤ Node.val ≤ n`
- Các giá trị trong cây đôi một khác nhau
- `1 ≤ startValue, destValue ≤ n`
- `startValue ≠ destValue`

### Cách nghĩ

- **Ngây thơ:** coi cây là đồ thị vô hướng (thêm cạnh lên cha) rồi BFS từ nút xuất phát, ghi lại bước đi. Đúng, O(n), nhưng phải dựng danh sách kề và truy vết đường đi.
- **Quan sát về cấu trúc cây:** giữa hai nút trong cây chỉ có **một** đường đơn, và nó luôn đi **lên** tới tổ tiên chung thấp nhất (LCA) rồi **xuống**. Phần đi lên chỉ toàn `U`; phần đi xuống là chuỗi `L`/`R`.
- **Câu hỏi then chốt:** làm sao tìm LCA mà không cần thuật toán LCA riêng? Viết đường đi từ gốc tới mỗi nút dưới dạng chuỗi `L`/`R`. Hai chuỗi này **cùng bắt đầu bằng đường từ gốc tới LCA**, nên **tiền tố chung dài nhất** chính là đường tới LCA.
- Bỏ tiền tố chung đi: phần còn lại của chuỗi xuất phát cho biết phải đi lên bao nhiêu bước (mỗi ký tự thành một `U`), phần còn lại của chuỗi đích là đường đi xuống, dùng nguyên.
- **Bẫy:** cây có thể sâu tới 10^5 (giống danh sách), đệ quy dễ tràn ngăn xếp. Dùng DFS lặp, ghi cha và bước đi của từng nút, rồi dựng đường bằng cách đi ngược lên gốc và đảo chuỗi.

### Kiến thức cần có trước

- Duyệt cây bằng ngăn xếp (DFS lặp).
- Tổ tiên chung thấp nhất, xem [236. Lowest Common Ancestor of a Binary Tree](#p0236).
- Ghi đường đi từ gốc tới nút như [257. Binary Tree Paths](#p0257).
- Tiền tố chung của hai chuỗi.

### Ý tưởng và sơ đồ

Ví dụ cây `[5, 1, 2, 3, null, 6, 4]`, đi từ 3 tới 6:

```mermaid
flowchart TD
    N5["5 (gốc, LCA)"] -- "L" --> N1["1"]
    N5 -- "R" --> N2["2"]
    N1 -- "L" --> N3["3 (xuất phát)"]
    N2 -- "L" --> N6["6 (đích)"]
    N2 -- "R" --> N4["4"]
```

```mermaid
flowchart LR
    P["đường tới 3: 'LL'<br/>đường tới 6: 'RL'"] --> C["tiền tố chung: '' (LCA là gốc)"]
    C --> U["còn lại của 3: 'LL' → 'UU'"]
    C --> D["còn lại của 6: 'RL'"]
    U --> R(["'UU' + 'RL' = 'UURL'"])
    D --> R
```

Nếu đích nằm trong cây con của nút xuất phát, phần còn lại của chuỗi xuất phát rỗng, nên không có `U` nào: công thức vẫn đúng.

### Các bước giải

1. DFS lặp từ gốc, với mỗi con ghi `parent[con]` và `step[con]` (`L` hoặc `R`).
2. Dựng `s` = đường từ gốc tới `startValue` và `d` = đường tới `destValue`: đi ngược theo `parent`, gom các bước, rồi đảo lại.
3. Tính `c` = độ dài tiền tố chung của `s` và `d`.
4. Trả về `'U'` lặp `len(s) - c` lần, nối với `d[c:]`.

### Độ phức tạp

- **Thời gian:** O(n) cho DFS và dựng hai đường đi.
- **Bộ nhớ:** O(n) cho bảng cha, ngăn xếp và hai chuỗi.

### Sau bài này bạn nên biết

- **LCA = tiền tố chung của hai đường đi từ gốc**: một cách tìm LCA rất gọn khi đằng nào cũng cần đường đi.
- Mọi đường đi trong cây có dạng "lên tới LCA rồi xuống"; khoảng cách = độ sâu(a) + độ sâu(b) - 2 · độ sâu(LCA).
- Cây sâu → tránh đệ quy, dùng ngăn xếp và bảng cha.
- Ghép chuỗi bằng danh sách rồi `join` (hoặc `StringBuilder`) để tránh O(n²) khi nối từng ký tự.

### Bài nâng cao gợi ý

- [236. Lowest Common Ancestor of a Binary Tree](#p0236): tìm LCA trực tiếp bằng đệ quy.
- [257. Binary Tree Paths](#p0257): liệt kê mọi đường từ gốc tới lá.
- [863. All Nodes Distance K in Binary Tree](#p0863): thêm cạnh lên cha rồi BFS, cách tiếp cận "cây thành đồ thị".

### Bài liên quan (cùng tag)

- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [236. Lowest Common Ancestor of a Binary Tree](#p0236) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123) (Binary Lifting, Binary Tree, Depth-First Search, Lowest Common Ancestor, Tree)
- [257. Binary Tree Paths](#p0257) (Binary Tree, Depth-First Search, String, Tree)
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Binary Tree, Depth-First Search, String, Tree)

---

## <a id="p2196"></a>2196. Create Binary Tree From Descriptions

**Độ khó:** Trung bình · **Tag:** Array, Hash Table, Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/create-binary-tree-from-descriptions/) · [Lời giải 4 ngôn ngữ](../../medium/2196-create-binary-tree-from-descriptions/) · **[▶ Xem hoạt hình](../../medium/2196-create-binary-tree-from-descriptions/animation.html)**

### Bài toán hỏi gì

Một cây nhị phân có các giá trị đôi một khác nhau được mô tả bằng danh sách các liên kết cha-con, mỗi liên kết cho biết con nằm bên trái hay bên phải. Hãy dựng lại cây và trả về gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `createBinaryTree(descriptions: int[][]) → TreeNode`

```text
descriptions = [[20, 15, 1], [20, 17, 0], [50, 20, 1], [50, 80, 0], [80, 19, 1]]
→ [50, 20, 80, 15, 17, 19]

descriptions = [[1, 2, 1], [2, 3, 0], [3, 4, 1]]
→ [1, 2, null, null, 3, 4]

descriptions = [[7, 3, 0]]
→ [7, null, 3]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Số `50` không là con của ai nên là gốc, với con trái `20` và con phải `80`. Nút `20` có con trái `15` và con phải `17`, nút `80` có con trái `19`. Viết theo tầng được `[50, 20, 80, 15, 17, 19]`.

### Giới hạn

- `1 ≤ descriptions.length ≤ 10⁴`
- `descriptions[i].length = 3`
- `1 ≤ parent_i, child_i ≤ 10⁵`
- `0 ≤ isLeft_i ≤ 1`
- Cây nhị phân được mô tả bởi `descriptions` là hợp lệ

### Cách nghĩ

- **Khó khăn:** các liên kết đến theo thứ tự bất kỳ. Một nút có thể được nhắc tới như con trước khi xuất hiện như cha, và ngược lại. Không thể "dựng từ gốc xuống" vì chưa biết gốc là ai.
- **Câu hỏi then chốt:** làm sao để mọi lần nhắc tới cùng một giá trị đều trỏ về **cùng một đối tượng nút**? Trả lời: bảng băm `giá trị → nút`, tạo nút ở lần gặp đầu tiên (mẫu "get or create").
- Khi đã có bảng băm, mỗi mô tả chỉ là một phép gán `cha.left = con` hoặc `cha.right = con`, thứ tự xử lý không còn quan trọng.
- **Tìm gốc:** gốc là nút duy nhất không có cha. Ghi lại mọi giá trị từng xuất hiện ở vai trò con; giá trị cha nào không nằm trong tập đó chính là gốc.

### Kiến thức cần có trước

- Cấu trúc `TreeNode` và cách gắn con trái/phải.
- Bảng băm và tập hợp.
- Ý niệm "nút không có cạnh vào là gốc" (bậc vào bằng 0), như khi kiểm tra cây ở [1361. Validate Binary Tree Nodes](14-do-thi-bfs-dfs.md#p1361).

### Ý tưởng và sơ đồ

Ví dụ mô tả `[[20,15,1], [20,17,0], [50,20,1], [50,80,0], [80,19,1]]`:

```mermaid
flowchart TD
    N50(("50")) -- "trái" --> N20(("20"))
    N50 -- "phải" --> N80(("80"))
    N20 -- "trái" --> N15(("15"))
    N20 -- "phải" --> N17(("17"))
    N80 -- "trái" --> N19(("19"))
```

Tập con là `{15, 17, 20, 80, 19}`. Các giá trị cha là 20, 50, 80; chỉ 50 không nằm trong tập con, nên 50 là gốc.

Xử lý từng mô tả:

```mermaid
flowchart LR
    D["[cha, con, isLeft]"] --> G["Lấy hoặc tạo nút cha và nút con"]
    G --> Q{"isLeft == 1?"}
    Q -- "Có" --> L["cha.left = con"]
    Q -- "Không" --> R["cha.right = con"]
    L --> C["Thêm con vào tập con"]
    R --> C
```

### Các bước giải

1. Với mỗi mô tả: lấy hoặc tạo hai nút, nối con vào đúng phía của cha, thêm giá trị con vào tập `children`.
2. Duyệt lại các giá trị cha; trả về nút của giá trị đầu tiên không có trong `children`.

### Độ phức tạp

- **Thời gian:** O(m) với m là số mô tả; mỗi mô tả tốn O(1) trung bình.
- **Bộ nhớ:** O(m) cho bảng băm và tập con.

### Sau bài này bạn nên biết

- Mẫu **"lấy hoặc tạo" bằng bảng băm** để dựng cấu trúc liên kết từ dữ liệu không theo thứ tự (cây, đồ thị, danh sách).
- Gốc của cây = nút có **bậc vào bằng 0**; cùng ý tưởng dùng cho sắp xếp tô-pô.
- Đề đảm bảo giá trị khác nhau nên có thể dùng giá trị làm khoá; nếu không, cần một định danh khác.
- Nút lá không bao giờ xuất hiện ở vị trí cha, nên chỉ cần tìm gốc trong các giá trị cha.

### Bài nâng cao gợi ý

- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105): dựng cây từ duyệt tiền thứ tự và trung thứ tự.
- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106): dựng cây từ duyệt trung thứ tự và hậu thứ tự.
- [1361. Validate Binary Tree Nodes](14-do-thi-bfs-dfs.md#p1361): kiểm tra một tập liên kết có tạo thành đúng một cây không.
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297): chuyển cây thành chuỗi và dựng lại.

### Bài liên quan (cùng tag)

- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (Array, Binary Tree, Hash Table, Tree)
- [106. Construct Binary Tree from Inorder and Postorder Traversal](#p0106) (Array, Binary Tree, Hash Table, Tree)
- [889. Construct Binary Tree from Preorder and Postorder Traversal](#p0889) (Array, Binary Tree, Hash Table, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Binary Tree, Hash Table, Tree)
- [1932. Merge BSTs to Create Single BST](#p1932) (Array, Binary Tree, Hash Table, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Array, Binary Tree, Tree)

---

## <a id="p2236"></a>2236. Root Equals Sum of Children

**Độ khó:** Dễ · **Tag:** Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/root-equals-sum-of-children/) · [Lời giải 4 ngôn ngữ](../../easy/2236-root-equals-sum-of-children/) · **[▶ Xem hoạt hình](../../easy/2236-root-equals-sum-of-children/animation.html)**

### Bài toán hỏi gì

Một cây nhị phân có đúng ba nút: gốc và hai con. Kiểm tra giá trị của gốc có bằng tổng giá trị hai con hay không.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `checkTree(root: TreeNode) → bool`

```text
root = [10, 4, 6]
→ true

root = [5, 3, 1]
→ false

root = [0, 0, 0]
→ true
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Gốc là `10`, hai con là `4` và `6`; `4 + 6 = 10` đúng bằng gốc nên trả về `true`. Ở ví dụ thứ hai, `3 + 1 = 4` khác `5` nên là `false`.

### Giới hạn

- Cây chỉ gồm nút gốc, con trái và con phải của nó
- `-100 ≤ Node.val ≤ 100`

### Cách nghĩ

- Bình thường, bài về cây sẽ cần duyệt (DFS, BFS). Nhưng ở đây **hình dạng cây đã cố định**: luôn có gốc, con trái và con phải, không hơn không kém.
- Vì vậy không có gì để duyệt: chỉ cần đọc ba giá trị qua con trỏ `left`, `right` và so sánh.
- Bài này là bước làm quen với cấu trúc `TreeNode`: cách truy cập con trái, con phải và giá trị của một nút. Đó là thao tác nền cho mọi bài cây sau này.

### Kiến thức cần có trước

- Cấu trúc nút cây nhị phân: `val`, `left`, `right`.
- Cách bộ test biểu diễn cây theo thứ tự từng mức, ví dụ `[10, 4, 6]` là gốc 10, con trái 4, con phải 6.

### Ý tưởng và sơ đồ

Với cây `[10, 4, 6]`:

```mermaid
flowchart TD
    R["Gốc: 10"] --> L["Con trái: 4"]
    R --> P["Con phải: 6"]
```

Phép kiểm tra duy nhất:

```mermaid
flowchart LR
    A["Đọc root.val, root.left.val, root.right.val"] --> Q{"root.val == left + right?"}
    Q -- "Có (10 = 4 + 6)" --> T(["true"])
    Q -- "Không" --> F(["false"])
```

### Các bước giải

1. Trả về `root.val == root.left.val + root.right.val`.

### Độ phức tạp

- **Thời gian:** O(1).
- **Bộ nhớ:** O(1).

### Sau bài này bạn nên biết

- Truy cập nút con qua `left`/`right` là thao tác cơ bản nhất trên cây.
- Khi đề đảm bảo hình dạng cố định, không cần kiểm tra `null`. Ở bài tổng quát, quên kiểm tra `null` là lỗi phổ biến nhất.
- Mẫu "so sánh nút với con của nó" mở rộng thành các bài kiểm tra tính chất trên **mọi** nút, cần duyệt cả cây.

### Bài nâng cao gợi ý

- [104. Maximum Depth of Binary Tree](#p0104): bài duyệt cây đầu tiên nên làm, tính độ sâu bằng đệ quy.
- [112. Path Sum](#p0112): kiểm tra một tổng dọc theo đường đi từ gốc tới lá.
- [563. Binary Tree Tilt](#p0563): với mỗi nút, so sánh tổng cây con trái và phải, cần DFS hậu thứ tự.
- [1315. Sum of Nodes with Even-Valued Grandparent](#p1315): xét quan hệ giữa nút với cháu của nó trên cây bất kỳ.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Tree)
- [95. Unique Binary Search Trees II](#p0095) (Binary Tree, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Tree, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Tree)

---

## <a id="p2246"></a>2246. Longest Path With Different Adjacent Characters

**Độ khó:** Khó · **Tag:** Array, String, Tree, Depth-First Search, Graph Theory, Topological Sort · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-path-with-different-adjacent-characters/) · [Lời giải 4 ngôn ngữ](../../hard/2246-longest-path-with-different-adjacent-characters/) · **[▶ Xem hoạt hình](../../hard/2246-longest-path-with-different-adjacent-characters/animation.html)**

### Bài toán hỏi gì

Cho một cây có gốc 0, mô tả bằng mảng cha, mỗi nút mang một chữ cái. Tìm số nút của đường đi dài nhất trên cây mà hai nút kề nhau trên đường luôn mang chữ cái khác nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestPath(parent: int[], s: string) → int`

```text
parent = [-1, 0, 0, 1, 1, 2], s = "abacbe"
→ 3

parent = [-1, 0, 0, 0], s = "aabc"
→ 3

parent = [-1], s = "z"
→ 1
```

### Giải thích ví dụ

Đường đi `3 → 1 → 0` mang các chữ `c, b, a`, hai chữ kề nhau luôn khác nhau, dài 3 nút. Không kéo dài được qua gốc sang nút 2 vì nút 0 và nút 2 cùng mang chữ `a`; nút 1 và nút 4 cũng cùng là `b`.

### Giới hạn

- `n = parent.length = s.length`
- `1 ≤ n ≤ 10⁵`
- `0 ≤ parent[i] ≤ n - 1` với mọi `i ≥ 1`
- `parent[0] = -1`
- `parent` tạo thành một cây hợp lệ
- `s` chỉ gồm chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Nhận dạng:** "đường đi dài nhất trên cây" là bài **đường kính cây**, chỉ thêm một điều kiện: cạnh nối hai nút cùng chữ cái coi như **không dùng được**.
- **Ngây thơ:** thử DFS từ mọi nút là O(n²), quá chậm với n = 10^5.
- **Câu hỏi then chốt:** mọi đường đi đều có một **nút cao nhất** `u`. Từ `u`, đường đi xuống tối đa hai cây con khác nhau. Vậy nếu biết, với mỗi con `v`, độ dài chuỗi dài nhất đi xuống từ `v`, thì đường tốt nhất có đỉnh `u` = `1 + top1 + top2` (hai chuỗi con dài nhất hợp lệ).
- **Định nghĩa DP trên cây:** `chain(u)` = số nút nhiều nhất của đường hợp lệ bắt đầu tại `u` và chỉ đi xuống. `chain(u) = 1 + max chain(v)` với các con `v` có chữ cái khác `u`. Con cùng chữ cái bị bỏ qua (nó vẫn tự tính đáp án riêng trong cây con của nó).
- **Đệ quy sâu:** cây có thể là một đường thẳng 10^5 nút, đệ quy dễ tràn ngăn xếp. Mẹo: lấy thứ tự BFS từ gốc (cha luôn đứng trước con) rồi **duyệt ngược**, khi đó mọi con được xử lý trước cha. Mỗi nút xong việc thì "đẩy" `chain` của mình lên hai ô `top1`, `top2` của cha.

### Kiến thức cần có trước

- Biểu diễn cây bằng mảng cha và dựng danh sách con.
- BFS và thứ tự duyệt; xử lý cây từ lá lên gốc.
- Đường kính cây nhị phân: [543. Diameter of Binary Tree](#p0543), và mẫu "đường qua đỉnh" như [124. Binary Tree Maximum Path Sum](#p0124).

### Ý tưởng và sơ đồ

Ví dụ `parent = [-1,0,0,1,1,2]`, `s = "abacbe"`:

```mermaid
flowchart TD
    N0(("0: a")) --> N1(("1: b"))
    N0 --> N2(("2: a"))
    N1 --> N3(("3: c"))
    N1 --> N4(("4: b"))
    N2 --> N5(("5: e"))
```

- Cạnh 0–2 (a–a) và 1–4 (b–b) bị loại.
- `chain(3) = 1`, `chain(4) = 1`, `chain(5) = 1`.
- Nút 1: con hợp lệ chỉ có 3, nên `chain(1) = 2`, đường qua đỉnh 1 có 2 nút.
- Nút 2: con 5 hợp lệ, `chain(2) = 2`.
- Nút 0: con hợp lệ chỉ có 1 (`chain = 2`), đường qua đỉnh 0 = 1 + 2 + 0 = 3, tức `3 → 1 → 0`. Đáp án 3.

Thứ tự xử lý không đệ quy:

```mermaid
flowchart LR
    A["BFS từ gốc:<br/>0, 1, 2, 3, 4, 5"] --> B["duyệt ngược:<br/>5, 4, 3, 2, 1, 0"]
    B --> C["tại u: chain = 1 + top1[u]<br/>đáp án = max(1 + top1 + top2)"]
    C --> D{"s[cha] khác s[u]?"}
    D -- "Có" --> E["chèn chain vào top1/top2 của cha"]
    D -- "Không" --> F["bỏ qua cạnh này"]
```

### Các bước giải

1. Dựng danh sách con từ mảng `parent`.
2. Lấy thứ tự BFS bắt đầu từ nút 0.
3. Duyệt thứ tự đó từ cuối về đầu. Với nút `u`:
   - `chain = 1 + top1[u]`; cập nhật đáp án bằng `1 + top1[u] + top2[u]`.
   - Nếu có cha `p` và `s[p] != s[u]`, chèn `chain` vào cặp `top1[p] ≥ top2[p]`.
4. Trả về đáp án (ít nhất là 1).

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút và mỗi cạnh được xử lý hằng số lần.
- **Bộ nhớ:** O(n) cho danh sách con, thứ tự BFS và hai mảng `top`.

### Sau bài này bạn nên biết

- Mẫu **đường dài nhất qua nút cao nhất**: giữ hai giá trị lớn nhất của các con, dùng cho mọi biến thể đường kính cây.
- Điều kiện trên cạnh (khác chữ, khác màu, trọng số...) chỉ là bộ lọc khi gộp kết quả con lên cha.
- Thay đệ quy bằng **thứ tự BFS duyệt ngược** để tránh tràn ngăn xếp trên cây sâu.
- Cẩn thận: đáp án tính theo **số nút**, không phải số cạnh.

### Bài nâng cao gợi ý

- [543. Diameter of Binary Tree](#p0543): đường kính cây nhị phân, nền tảng của bài này.
- [124. Binary Tree Maximum Path Sum](#p0124): đường có tổng lớn nhất, cùng mẫu "hai nhánh tốt nhất qua một đỉnh".
- [687. Longest Univalue Path](#p0687): điều kiện ngược lại, hai nút kề phải cùng giá trị.
- [2049. Count Nodes With the Highest Score](14-do-thi-bfs-dfs.md#p2049): thêm một bài DP trên cây cho bởi mảng cha.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Graph Theory, Topological Sort, Tree)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Array, Depth-First Search, Graph Theory, Topological Sort)
- [332. Reconstruct Itinerary](14-do-thi-bfs-dfs.md#p0332) (Array, Depth-First Search, Graph Theory, String)
- [399. Evaluate Division](14-do-thi-bfs-dfs.md#p0399) (Array, Depth-First Search, Graph Theory, String)
- [851. Loud and Rich](14-do-thi-bfs-dfs.md#p0851) (Array, Depth-First Search, Graph Theory, Topological Sort)
- [2115. Find All Possible Recipes from Given Supplies](14-do-thi-bfs-dfs.md#p2115) (Array, Graph Theory, String, Topological Sort)

---

## <a id="p2265"></a>2265. Count Nodes Equal to Average of Subtree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/count-nodes-equal-to-average-of-subtree/) · [Lời giải 4 ngôn ngữ](../../medium/2265-count-nodes-equal-to-average-of-subtree/) · **[▶ Xem hoạt hình](../../medium/2265-count-nodes-equal-to-average-of-subtree/animation.html)**

### Bài toán hỏi gì

Với mỗi nút của cây nhị phân, lấy trung bình (làm tròn xuống) của mọi giá trị trong cây con của nó, kể cả chính nút đó. Đếm số nút có giá trị bằng đúng trung bình này.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `averageOfSubtree(root: TreeNode) → int`

```text
root = [4, 8, 5, 0, 1, null, 6]
→ 5

root = [1]
→ 1

root = [0, 0, 0]
→ 3
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Gốc `4` có tổng cả cây là 24 trên 6 nút, trung bình 4, khớp. Nút `5` có `(5 + 6) / 2` làm tròn xuống là 5, khớp. Ba lá `0`, `1`, `6` đều tự khớp. Riêng nút `8` có trung bình `(8 + 0 + 1) / 3 = 3` nên không tính, còn 5 nút.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 1000]`
- `0 ≤ Node.val ≤ 1000`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, duyệt lại toàn bộ cây con để tính tổng và số nút. Trên cây dạng chuỗi (mỗi nút một con), tổng công việc là 1 + 2 + ... + n = O(n²).
- **Câu hỏi then chốt:** trung bình cần gì? Chỉ cần **tổng** và **kích thước** cây con. Hai đại lượng này **ghép được từ hai con**: `tổng = tổng trái + tổng phải + val`, `kích thước = trái + phải + 1`.
- Thông tin "đi lên" từ con về cha là dấu hiệu của **duyệt hậu thứ tự (post-order)**: xử lý xong hai con mới xử lý cha. Hàm DFS trả về cặp `(tổng, kích thước)`, và ngay lúc có cặp này ta kiểm tra điều kiện của nút hiện tại.
- Giá trị không âm nên phép chia nguyên trong mọi ngôn ngữ đều là làm tròn xuống, không lo lệch với số âm.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu và đệ quy, xem [104. Maximum Depth of Binary Tree](#p0104).
- Mẫu "DFS trả về nhiều giá trị" như khi tính đường kính cây hay kiểm tra cây cân bằng, xem [110. Balanced Binary Tree](#p0110).

### Ý tưởng và sơ đồ

Cây `[4, 8, 5, 0, 1, null, 6]`; mỗi nút ghi `(tổng, kích thước)` trả lên cho cha:

```mermaid
flowchart TD
    N4["4: (24, 6)<br/>24/6 = 4 ✓"] --> N8["8: (9, 3)<br/>9/3 = 3 ✗"]
    N4 --> N5["5: (11, 2)<br/>11/2 = 5 ✓"]
    N8 --> N0["0: (0, 1) ✓"]
    N8 --> N1["1: (1, 1) ✓"]
    N5 --> N6["6: (6, 1) ✓"]
```

Đáp án là 5 nút. Thứ tự tính là từ lá lên gốc:

```mermaid
sequenceDiagram
    participant G as Nút 4
    participant T as Nút 8
    participant L as Lá 0 và 1
    G->>T: dfs(8)
    T->>L: dfs(0), dfs(1)
    L-->>T: (0, 1) và (1, 1)
    T-->>G: (9, 3), kiểm tra 9/3 = 3 khác 8
    Note over G: tương tự với nhánh 5, rồi ghép (24, 6)
```

### Các bước giải

1. Viết `dfs(node)`: nút rỗng trả về `(0, 0)`.
2. Gọi `dfs` cho con trái và con phải, cộng lại cùng `node.val` để có `(tổng, kích thước)`.
3. Nếu `tổng // kích thước == node.val`, tăng bộ đếm.
4. Trả cặp lên cho cha; đáp án là bộ đếm sau khi gọi `dfs(root)`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được thăm một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy, h là chiều cao cây (tới 1000 với cây dạng chuỗi; Python cần nâng giới hạn đệ quy).

### Sau bài này bạn nên biết

- Đại lượng nào **ghép được từ các con** (tổng, kích thước, max, chiều cao...) thì tính bằng post-order trong O(n), không tính lại cho từng nút.
- Trung bình không ghép trực tiếp được, nhưng **tổng và kích thước** thì được: hãy trả về những thành phần ghép được.
- Để ý độ sâu đệ quy trên cây suy biến; có thể chuyển sang duyệt bằng ngăn xếp nếu cần.

### Bài nâng cao gợi ý

- [508. Most Frequent Subtree Sum](#p0508): cũng tính tổng cây con bằng post-order, rồi đếm tần suất.
- [563. Binary Tree Tilt](#p0563): dùng tổng cây con trái và phải ở mỗi nút.
- [2049. Count Nodes With the Highest Score](14-do-thi-bfs-dfs.md#p2049): dùng kích thước cây con để tính điểm khi xoá từng nút.
- [124. Binary Tree Maximum Path Sum](#p0124): post-order trả về một giá trị lên cha nhưng cập nhật đáp án toàn cục bằng giá trị khác.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p2331"></a>2331. Evaluate Boolean Binary Tree

**Độ khó:** Dễ · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/evaluate-boolean-binary-tree/) · [Lời giải 4 ngôn ngữ](../../easy/2331-evaluate-boolean-binary-tree/) · **[▶ Xem hoạt hình](../../easy/2331-evaluate-boolean-binary-tree/animation.html)**

### Bài toán hỏi gì

Một cây nhị phân đầy đủ biểu diễn biểu thức logic: lá mang `0` (sai) hoặc `1` (đúng), nút trong mang `2` (OR) hoặc `3` (AND) áp lên hai con. Tính giá trị của cả cây.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `evaluateTree(root: TreeNode) → bool`

```text
root = [2, 1, 3, null, null, 0, 1]
→ true

root = [0]
→ false

root = [1]
→ true
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Gốc `2` là phép OR, con trái là lá `1` (đúng). Con phải `3` là phép AND trên hai lá `0` và `1`, cho kết quả sai. Đúng OR sai là đúng, nên trả về `true`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 1000]`
- `0 ≤ Node.val ≤ 3`
- Mỗi nút có `0` hoặc `2` con
- Các nút lá có giá trị `0` hoặc `1`
- Các nút không phải lá có giá trị `2` hoặc `3`

### Cách nghĩ

- Đây là bài **đánh giá cây biểu thức**: muốn biết giá trị một nút toán tử, phải biết giá trị **cả hai con** trước. Thứ tự "con trước, cha sau" chính là **duyệt hậu thứ tự** (post-order).
- Đệ quy diễn đạt điều đó tự nhiên: giá trị của cây = toán tử ở gốc áp lên giá trị của hai cây con.
- **Nhận biết lá:** cây **đầy đủ** nên mỗi nút có 0 hoặc 2 con. Chỉ cần kiểm tra con trái là đủ biết nút có phải lá không.
- Có thể **đoản mạch**: với OR, nếu con trái đã đúng thì không cần tính con phải (và ngược lại với AND, nếu trái đã sai). Không đổi độ phức tạp tệ nhất, nhưng là thói quen tốt.

### Kiến thức cần có trước

- Đệ quy trên cây nhị phân, như [104. Maximum Depth of Binary Tree](#p0104).
- Các thứ tự duyệt cây; ở đây là hậu thứ tự, xem [145. Binary Tree Postorder Traversal](#p0145).
- Phép logic AND, OR và đoản mạch.

### Ý tưởng và sơ đồ

Cây `[2, 1, 3, null, null, 0, 1]` biểu diễn `True OR (False AND True)`:

```mermaid
flowchart TD
    R["2: OR"] --> L1["1: True"]
    R --> A["3: AND"]
    A --> L2["0: False"]
    A --> L3["1: True"]
```

Giá trị được tính từ dưới lên:

```mermaid
flowchart LR
    S1["AND(False, True) = False"] --> S2["OR(True, False) = True"] --> S3(["Kết quả: True"])
```

Quy tắc tại mỗi nút:

```mermaid
flowchart TD
    N["Nút hiện tại"] --> Q{"Có con trái?"}
    Q -- "Không (lá)" --> LEAF(["Trả về val == 1"])
    Q -- "Có" --> REC["Tính left, right đệ quy"]
    REC --> OP{"val == 2?"}
    OP -- "Có" --> OR(["left OR right"])
    OP -- "Không" --> AND(["left AND right"])
```

### Các bước giải

1. Nếu nút không có con trái, trả về `val == 1`.
2. Tính đệ quy giá trị cây con trái và phải.
3. Trả về `left OR right` nếu `val == 2`, ngược lại `left AND right`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi nút được tính một lần.
- **Bộ nhớ:** O(h) cho ngăn xếp đệ quy, `h` là chiều cao cây.

### Sau bài này bạn nên biết

- Cây biểu thức được đánh giá bằng **hậu thứ tự**: con trước, toán tử sau.
- Tính chất cấu trúc của cây (đầy đủ) cho phép kiểm tra lá đơn giản hơn.
- Cẩn thận khi viết đoản mạch: nếu vẫn muốn duyệt hết (ví dụ để đếm), đừng dùng `or/and` lồng trực tiếp lời gọi đệ quy.
- Mẫu này mở rộng sang mọi bài "tính giá trị biểu thức có cấu trúc cây", kể cả khi cây được cho dưới dạng chuỗi.

### Bài nâng cao gợi ý

- [150. Evaluate Reverse Polish Notation](07-ngan-xep.md#p0150): đánh giá biểu thức hậu tố bằng ngăn xếp, chính là duyệt hậu thứ tự không cần cây.
- [1106. Parsing A Boolean Expression](07-ngan-xep.md#p1106): cùng phép logic nhưng biểu thức cho dưới dạng chuỗi lồng nhau.
- [2236. Root Equals Sum of Children](#p2236): bài khởi động so sánh gốc với hai con.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p2385"></a>2385. Amount of Time for Binary Tree to Be Infected

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/) · [Lời giải 4 ngôn ngữ](../../medium/2385-amount-of-time-for-binary-tree-to-be-infected/) · **[▶ Xem hoạt hình](../../medium/2385-amount-of-time-for-binary-tree-to-be-infected/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân có các giá trị khác nhau. Lúc đầu chỉ nút mang giá trị `start` bị nhiễm; mỗi phút, bệnh lây sang mọi nút **kề** với nút đã nhiễm (con trái, con phải và cả **nút cha**). Hỏi sau bao nhiêu phút thì toàn bộ cây bị nhiễm.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `amountOfTime(root: TreeNode, start: int) → int`

```text
root = [1, 5, 3, null, 4, 10, 6, 9, 2], start = 3
→ 4

root = [1], start = 1
→ 0

root = [1, 2, null, 3, null, 4, null, 5], start = 5
→ 4
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Phút 1 bệnh lây từ nút 3 sang 1, 10 và 6. Phút 2 tới nút 5, phút 3 tới nút 4, phút 4 tới hai nút 9 và 2. Lúc này cả cây đã nhiễm nên đáp án là 4.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁵]`
- `1 ≤ Node.val ≤ 10⁵`
- Mỗi nút có một giá trị riêng, không trùng nhau
- Trong cây có một nút mang giá trị `start`

### Cách nghĩ

- **Nhận diện:** "mỗi phút lây sang hàng xóm" chính là **BFS theo tầng**: phút thứ `t` nhiễm đúng các nút có khoảng cách `t` tới nút bắt đầu. Đáp án là **khoảng cách xa nhất** từ nút `start` tới một nút bất kỳ.
- **Vướng mắc:** trong cây nhị phân, mỗi nút chỉ biết con của nó, không biết cha. Nhưng bệnh lây **cả lên trên**, nên ta cần đi được theo cả hai chiều.
- **Câu hỏi then chốt:** làm sao để đi lên cha? Chỉ cần **một lần duyệt** ghi lại `parent[con] = nút`. Khi đó cây trở thành một **đồ thị vô hướng**, mỗi nút có tối đa ba hàng xóm, và BFS bình thường giải quyết được.
- **Cách khác (một lần DFS):** tính độ sâu cây con, và với nút tổ tiên của `start` thì kết hợp "khoảng cách từ start lên tổ tiên" với "độ sâu nhánh còn lại". Tiết kiệm bộ nhớ hơn nhưng khó viết đúng hơn; cách bản đồ cha + BFS rõ ràng và an toàn.

### Kiến thức cần có trước

- Duyệt cây bằng DFS lặp hoặc đệ quy, như ở [104. Maximum Depth of Binary Tree](#p0104).
- BFS theo tầng, như ở [102. Binary Tree Level Order Traversal](#p0102).
- Bảng băm để lưu cha và tập đã thăm.

### Ý tưởng và sơ đồ

Ví dụ cây `[1, 5, 3, null, 4, 10, 6, 9, 2]`, `start = 3`. Sau khi có bản đồ cha, cây thành đồ thị vô hướng:

```mermaid
flowchart TD
    N1["1"] --- N5["5"]
    N1 --- N3["3 (start)"]
    N5 --- N4["4"]
    N3 --- N10["10"]
    N3 --- N6["6"]
    N4 --- N9["9"]
    N4 --- N2["2"]
```

BFS từ nút 3, mỗi tầng là một phút:

```mermaid
flowchart LR
    T0["Phút 0: {3}"] --> T1["Phút 1: {1, 10, 6}<br/>(lên cha và xuống con)"]
    T1 --> T2["Phút 2: {5}"]
    T2 --> T3["Phút 3: {4}"]
    T3 --> T4["Phút 4: {9, 2}"]
    T4 --> R(["Đáp án 4"])
```

Lưu ý phút 1 có nút 1: đó là bước **đi lên cha**, thứ mà duyệt cây thông thường không làm được.

### Các bước giải

1. Duyệt cây (DFS lặp bằng ngăn xếp), ghi `parent[con] = nút` và tìm nút có giá trị `start`.
2. BFS từ nút đó, đánh dấu đã thăm; hàng xóm của một nút là con trái, con phải và cha.
3. Đếm số tầng BFS sau tầng đầu tiên (khởi tạo `minutes = −1`, tăng 1 mỗi tầng).
4. Trả về `minutes`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi nút được duyệt một lần khi lập bản đồ cha và một lần trong BFS.
- **Bộ nhớ:** O(n) cho bản đồ cha, tập đã thăm và hàng đợi.

### Sau bài này bạn nên biết

- **Cây + cần đi lên** ⇒ thêm bản đồ cha để biến cây thành đồ thị vô hướng.
- "Lan truyền mỗi bước một ô" ⇔ BFS theo tầng; đáp án thường là số tầng hoặc khoảng cách xa nhất.
- Với đồ thị vô hướng phải có **tập đã thăm**, nếu không BFS sẽ đi qua lại giữa cha và con mãi.
- Bẫy đếm tầng: phút 0 là tầng chứa nút bắt đầu, nên khởi tạo `−1` hoặc trừ 1 ở cuối.

### Bài nâng cao gợi ý

- [863. All Nodes Distance K in Binary Tree](#p0863): cùng kỹ thuật bản đồ cha + BFS, nhưng dừng ở khoảng cách K.
- [543. Diameter of Binary Tree](#p0543): khoảng cách xa nhất trong cây, gợi ý cho cách giải một lần DFS.
- [994. Rotting Oranges](14-do-thi-bfs-dfs.md#p0994): lan truyền nhiều nguồn trên lưới, BFS theo tầng đếm phút.

### Bài liên quan (cùng tag)

- [653. Two Sum IV - Input is a BST](#p0653) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [863. All Nodes Distance K in Binary Tree](#p0863) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [987. Vertical Order Traversal of a Binary Tree](#p0987) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [1261. Find Elements in a Contaminated Binary Tree](#p1261) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p2415"></a>2415. Reverse Odd Levels of Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/reverse-odd-levels-of-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/2415-reverse-odd-levels-of-binary-tree/) · **[▶ Xem hoạt hình](../../medium/2415-reverse-odd-levels-of-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân hoàn hảo (mọi tầng đều đầy), đảo ngược thứ tự các **giá trị** trên mỗi tầng lẻ (gốc là tầng 0) rồi trả về gốc. Hình dạng cây giữ nguyên, chỉ giá trị di chuyển.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `reverseOddLevels(root: TreeNode) → TreeNode`

```text
root = [2, 3, 5, 8, 13, 21, 34]
→ [2, 5, 3, 8, 13, 21, 34]

root = [7, 13, 11]
→ [7, 11, 13]

root = [0, 1, 2, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2]
→ [0, 2, 1, 0, 0, 0, 0, 2, 2, 2, 2, 1, 1, 1, 1]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng 1 là tầng lẻ, có hai giá trị `3, 5` nên đảo thành `5, 3`. Tầng 0 (số 2) và tầng 2 (`8, 13, 21, 34`) là tầng chẵn nên giữ nguyên.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 2¹⁴]`
- `0 ≤ Node.val ≤ 10⁵`
- `root` là một cây nhị phân hoàn hảo

### Cách nghĩ

- **Cách trực tiếp:** duyệt BFS theo tầng, gom các nút của tầng lẻ vào một danh sách, đảo ngược giá trị trong danh sách đó. Chạy được, O(n), nhưng cần danh sách cho cả tầng (tầng cuối chiếm một nửa số nút).
- **Câu hỏi then chốt:** "đảo ngược một tầng" thực chất làm gì với từng nút? Nút thứ k từ trái **đổi giá trị** với nút thứ k từ phải. Hai nút đó là **ảnh gương** của nhau qua trục giữa của cây.
- Ảnh gương có cấu trúc đệ quy rất gọn, giống bài kiểm tra cây đối xứng ([101. Symmetric Tree](#p0101)): nếu `a` và `b` là cặp gương thì các con của chúng ghép cặp thành `(a.left, b.right)` và `(a.right, b.left)`.
- Vậy chỉ cần đi song song theo từng **cặp gương**, bắt đầu từ `(root.left, root.right)` ở tầng 1, và hoán đổi giá trị khi tầng là số lẻ. Mỗi nút (trừ gốc) thuộc đúng một cặp, nên không có hoán đổi nào bị làm hai lần.
- Cây hoàn hảo đảm bảo `a` rỗng thì `b` cũng rỗng, nên điều kiện dừng đơn giản.

### Kiến thức cần có trước

- Duyệt cây bằng ngăn xếp hoặc đệ quy ([94. Binary Tree Inorder Traversal](#p0094), [104. Maximum Depth of Binary Tree](#p0104)).
- Ý tưởng duyệt hai cây "gương" song song ([101. Symmetric Tree](#p0101)).
- Duyệt theo tầng bằng hàng đợi ([102. Binary Tree Level Order Traversal](#p0102)) cho cách làm thay thế.

### Ý tưởng và sơ đồ

Cây `[1, 2, 3, 4, 5, 6, 7, 8, ..., 15]`. Ở tầng 1, cặp gương `(2, 3)` đổi giá trị. Ở tầng 3, các cặp gương là `(8, 15)`, `(9, 14)`, `(10, 13)`, `(11, 12)`: hoán đổi hết các cặp này chính là đảo ngược cả tầng.

```mermaid
flowchart TD
    P1["Cặp (2, 3), tầng 1<br/>lẻ: đổi giá trị"] --> P2["Cặp (4, 7), tầng 2<br/>chẵn: giữ"]
    P1 --> P3["Cặp (5, 6), tầng 2<br/>chẵn: giữ"]
    P2 --> P4["(8, 15) đổi"]
    P2 --> P5["(9, 14) đổi"]
    P3 --> P6["(10, 13) đổi"]
    P3 --> P7["(11, 12) đổi"]
```

Chú ý: cặp `(4, 7)` sinh ra `(4.left, 7.right) = (8, 15)` và `(4.right, 7.left) = (9, 14)`. Ghép chéo trái với phải là điều giữ cho hai nút luôn đối xứng.

Xử lý một cặp lấy ra từ ngăn xếp:

```mermaid
flowchart TD
    S["Lấy (a, b, tầng)"] --> Q0{"a rỗng?"}
    Q0 -- "Có" --> K["Bỏ qua"]
    Q0 -- "Không" --> Q1{"tầng lẻ?"}
    Q1 -- "Có" --> W["Đổi a.val và b.val"]
    Q1 -- "Không" --> PU
    W --> PU["Đẩy (a.left, b.right) và<br/>(a.right, b.left), tầng + 1"]
```

### Các bước giải

1. Đẩy `(root.left, root.right, 1)` vào ngăn xếp.
2. Lấy `(a, b, tầng)`; nếu `a` rỗng thì bỏ qua.
3. Nếu tầng lẻ, hoán đổi `a.val` và `b.val`.
4. Đẩy `(a.left, b.right, tầng + 1)` và `(a.right, b.left, tầng + 1)`.
5. Ngăn xếp rỗng thì trả về `root`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút thuộc đúng một cặp.
- **Bộ nhớ:** O(n) cho ngăn xếp trong trường hợp xấu nhất; với đệ quy chỉ O(log n) vì cây hoàn hảo có chiều cao log n.

### Sau bài này bạn nên biết

- "Đảo ngược một dãy" tương đương "hoán đổi từng cặp đối xứng". Trên cây, cặp đối xứng là **cặp gương**, và có công thức con rõ ràng.
- Duyệt **hai nút song song** là kỹ thuật mạnh: so sánh cây đối xứng, gộp hai cây, kiểm tra hai cây giống nhau.
- Đổi giá trị thay vì đổi con trỏ giúp giữ nguyên hình dạng cây, đúng như đề yêu cầu.
- Tầng được đánh số từ 0; nhầm chẵn/lẻ là lỗi phổ biến.

### Bài nâng cao gợi ý

- [101. Symmetric Tree](#p0101): kiểm tra cây đối xứng, cùng kiểu duyệt cặp gương.
- [226. Invert Binary Tree](#p0226): lật cả cây bằng cách đổi con trỏ thay vì đổi giá trị.
- [116. Populating Next Right Pointers in Each Node](#p0116): cây hoàn hảo, nối các nút cùng tầng; luyện thêm thao tác theo tầng.
- [617. Merge Two Binary Trees](#p0617): duyệt song song hai cây khác nhau.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p2458"></a>2458. Height of Binary Tree After Subtree Removal Queries

**Độ khó:** Khó · **Tag:** Array, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/height-of-binary-tree-after-subtree-removal-queries/) · [Lời giải 4 ngôn ngữ](../../hard/2458-height-of-binary-tree-after-subtree-removal-queries/) · **[▶ Xem hoạt hình](../../hard/2458-height-of-binary-tree-after-subtree-removal-queries/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân có các giá trị khác nhau từ 1 đến n và một danh sách truy vấn. Mỗi truy vấn chỉ vào một nút (không phải gốc): hãy tưởng tượng cắt bỏ toàn bộ cây con gốc tại nút đó và cho biết chiều cao của phần cây còn lại (số cạnh trên đường dài nhất từ gốc). Các truy vấn độc lập: sau mỗi truy vấn cây trở lại nguyên vẹn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `treeQueries(root: TreeNode, queries: int[]) → int[]`

```text
root = [1, 3, 4, 2, null, 6, 5, null, null, null, null, null, 7]
queries = [4]
→ [2]

root = [5, 8, 9, 2, 1, 3, 7, 4, 6], queries = [3, 2, 4, 8]
→ [3, 2, 3, 2]

root = [1, 2], queries = [2]
→ [0]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Đường dài nhất của cây ban đầu là `1 → 4 → 5 → 7`, gồm 3 cạnh. Cắt cây con gốc 4 thì các nút 4, 6, 5, 7 mất hết, chỉ còn `1 → 3 → 2` với 2 cạnh, nên chiều cao là 2.

### Giới hạn

- Số nút của cây là `n`
- `2 ≤ n ≤ 10⁵`
- `1 ≤ Node.val ≤ n`
- Các giá trị trong cây đôi một khác nhau
- `m = queries.length`
- `1 ≤ m ≤ min(n, 10⁴)`
- `1 ≤ queries[i] ≤ n`
- `queries[i] ≠ root.val`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, duyệt lại cả cây và bỏ qua nút bị cắt: O(n·q), tới 10¹⁰ phép toán khi n, q cỡ 10⁵. Quá chậm.
- **Đổi góc nhìn: nhìn theo từng tầng.** Một đường đi từ gốc xuống mà chạm tới độ sâu `d` thì đi qua **đúng một** nút ở độ sâu `d`. Đường dài nhất đi qua nút `u` có độ dài `depth(u) + height(u)` (đi xuống tới `u`, rồi xuống tiếp đến lá sâu nhất trong cây con của `u`).
- **Khi cắt nút `v` ở độ sâu `d`**, chỉ các đường đi qua `v` biến mất. Còn lại:
  - các đường qua **nút khác cùng tầng `d`**: không bị ảnh hưởng, đóng góp `d + height(u)`;
  - các đường **không chạm tới tầng `d`**: dài tối đa `d − 1`, và giá trị này luôn đạt được vì cha của `v` (ở tầng `d − 1`) vẫn còn.
- Vậy đáp án = `max(giá trị lớn nhất của tầng d khi bỏ v, d − 1)`.
- **"Lớn nhất khi bỏ đi một phần tử"** là mẫu quen thuộc: chỉ cần lưu **hai giá trị lớn nhất** của mỗi tầng và nút giữ giá trị lớn nhất. Nếu `v` chính là nút giữ giá trị lớn nhất thì dùng giá trị lớn thứ hai, ngược lại dùng giá trị lớn nhất.
- Một lần duyệt cây để tính độ sâu và chiều cao, sau đó mỗi truy vấn trả lời trong O(1).

### Kiến thức cần có trước

- Độ sâu và chiều cao của nút, như [104. Maximum Depth of Binary Tree](#p0104).
- Duyệt theo tầng (BFS) như [102. Binary Tree Level Order Traversal](#p0102), và tính chiều cao từ dưới lên.
- Mẫu "giữ hai giá trị lớn nhất" để trả lời câu hỏi "lớn nhất trừ một phần tử".

### Ý tưởng và sơ đồ

Ví dụ cây `[5, 8, 9, 2, 1, 3, 7, 4, 6]`. Ghi `depth + height` cho từng nút theo tầng:

```mermaid
flowchart TD
    N5["5<br/>tầng 0: 0 + 3 = 3"] --> N8["8<br/>tầng 1: 1 + 2 = 3"]
    N5 --> N9["9<br/>tầng 1: 1 + 1 = 2"]
    N8 --> N2["2<br/>tầng 2: 2 + 1 = 3"]
    N8 --> N1["1<br/>tầng 2: 2 + 0 = 2"]
    N9 --> N3["3<br/>tầng 2: 2 + 0 = 2"]
    N9 --> N7["7<br/>tầng 2: 2 + 0 = 2"]
    N2 --> N4["4<br/>tầng 3: 3 + 0 = 3"]
    N2 --> N6["6<br/>tầng 3: 3 + 0 = 3"]
```

Tầng 1 có lớn nhất 3 (nút 8), lớn thứ hai 2. Cắt nút 8: đáp án `max(2, 0) = 2`. Cắt nút 2 ở tầng 2: lớn nhất của tầng là 3 do chính nút 2 giữ, nên dùng lớn thứ hai là 2, đáp án `max(2, 1) = 2`. Cắt nút 4 ở tầng 3: nút 6 vẫn cho 3, đáp án 3.

Quy trình trả lời một truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn v, d = depth(v)"] --> C{"v là nút giữ best1[d]?"}
    C -- "Có" --> B2["other = best2[d]"]
    C -- "Không" --> B1["other = best1[d]"]
    B2 --> M(["Trả về max(other, d − 1)"])
    B1 --> M
```

### Các bước giải

1. BFS từ gốc: ghi độ sâu mỗi nút và thứ tự duyệt (cha luôn đứng trước con).
2. Duyệt thứ tự đó **ngược lại** để tính chiều cao (tính theo cạnh, lá có chiều cao 0) mà không cần đệ quy.
3. Với mỗi tầng `d`, lưu `best1[d]`, nút đạt `best1[d]`, và `best2[d]` của đại lượng `d + height`.
4. Mỗi truy vấn: chọn `best2[d]` nếu `v` là nút đạt `best1[d]`, ngược lại `best1[d]`; trả về max với `d − 1`.

### Độ phức tạp

- **Thời gian:** O(n + q): một lần duyệt cây, mỗi truy vấn O(1).
- **Bộ nhớ:** O(n) cho độ sâu, chiều cao và hàng đợi.

### Sau bài này bạn nên biết

- **Tiền xử lý rồi trả lời truy vấn O(1)** là cách thoát khỏi O(n·q) khi các truy vấn độc lập.
- Mẫu **"top 2"**: muốn biết giá trị lớn nhất sau khi loại một phần tử bất kỳ, chỉ cần lưu hai giá trị lớn nhất và ai giữ giá trị lớn nhất.
- Trong cây, mọi đường từ gốc chạm tới tầng `d` đi qua đúng một nút của tầng đó: đây là cách chia bài toán theo tầng rất mạnh.
- Cây có thể suy biến thành đường thẳng dài 10⁵ nút: tránh đệ quy sâu (đặc biệt trong Python), dùng BFS và duyệt ngược như trên.
- Đừng quên trường hợp tầng chỉ có một nút: đáp án lúc đó là `d − 1`.

### Bài nâng cao gợi ý

- [543. Diameter of Binary Tree](#p0543): kết hợp chiều cao hai nhánh tại mỗi nút.
- [310. Minimum Height Trees](14-do-thi-bfs-dfs.md#p0310): chiều cao của cây khi đổi gốc.
- [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834): kỹ thuật đổi gốc (rerooting) để trả lời cho mọi nút trong O(n).

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [111. Minimum Depth of Binary Tree](#p0111) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [112. Path Sum](#p0112) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)
- [116. Populating Next Right Pointers in Each Node](#p0116) (Binary Tree, Breadth-First Search, Depth-First Search, Tree)

---

## <a id="p2471"></a>2471. Minimum Number of Operations to Sort a Binary Tree by Level

**Độ khó:** Trung bình · **Tag:** Tree, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-sort-a-binary-tree-by-level/) · [Lời giải 4 ngôn ngữ](../../medium/2471-minimum-number-of-operations-to-sort-a-binary-tree-by-level/) · **[▶ Xem hoạt hình](../../medium/2471-minimum-number-of-operations-to-sort-a-binary-tree-by-level/animation.html)**

### Bài toán hỏi gì

Một thao tác là đổi chỗ giá trị của hai nút **cùng tầng** trong cây nhị phân (mọi giá trị đều khác nhau). Tìm số thao tác ít nhất để mỗi tầng, đọc từ trái sang phải, tăng dần.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumOperations(root: TreeNode) → int`

```text
root = [1, 4, 3, 7, 6, 8, 5, null, null, null, null, 9, null, 10]
→ 3

root = [1, 3, 2, 7, 6, 5, 4]
→ 3

root = [1, 2, 3, 4, 5, 6]
→ 0
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tầng thứ hai `[4, 3]` cần 1 lần đổi. Tầng thứ ba `[7, 6, 8, 5]` cần 2 lần: đổi 7 với 5 được `[5, 6, 8, 7]`, rồi đổi 8 với 7 được `[5, 6, 7, 8]`. Tầng cuối `[9, 10]` đã tăng dần, nên tổng cộng là 3 thao tác.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁵]`
- `1 ≤ Node.val ≤ 10⁵`
- Các giá trị trong cây đôi một khác nhau

### Cách nghĩ

- **Tách bài toán:** một phép đổi chỗ không bao giờ trộn hai tầng, nên các tầng **độc lập** với nhau. Đáp án là tổng của từng tầng. Lấy từng tầng bằng BFS theo tầng.
- **Bài con:** ít phép đổi chỗ nhất để sắp xếp một dãy các số khác nhau. Thử tham lam "đưa phần tử nhỏ nhất về đúng chỗ" thì đúng nhưng cần lập luận; cách nhìn rõ ràng hơn là qua **hoán vị**.
- **Câu hỏi mở khóa:** mỗi phần tử cần đi về vị trí nào? Gọi `target[i]` là chỉ số của `vals[i]` sau khi sắp xếp. `target` là một hoán vị, và mọi hoán vị tách thành các **chu trình** rời nhau.
- Một chu trình độ dài `L` cần **đúng `L − 1`** phép đổi: mỗi lần đổi đưa một phần tử về nhà, lần cuối đưa cùng lúc hai phần tử. Không thể ít hơn, vì mỗi phép đổi chỉ tăng số chu trình lên tối đa 1, mà dãy đã sắp xếp có `n` chu trình (mỗi phần tử tự là một chu trình).
- Vậy số phép đổi của một tầng = `kích thước tầng − số chu trình`.

### Kiến thức cần có trước

- Duyệt cây theo tầng bằng BFS: [102. Binary Tree Level Order Traversal](#p0102).
- Sắp xếp chỉ số theo giá trị (argsort).
- Khái niệm hoán vị và chu trình của hoán vị.

### Ý tưởng và sơ đồ

Một tầng có giá trị `[7, 6, 8, 5]`. Sắp xếp được `[5, 6, 7, 8]`, nên `target = [2, 1, 3, 0]`:

```mermaid
flowchart LR
    P0["vị trí 0 (7)"] --> P2["vị trí 2 (8)"]
    P2 --> P3["vị trí 3 (5)"]
    P3 --> P0
    P1["vị trí 1 (6)"] --> P1
```

Chu trình `0 → 2 → 3 → 0` dài 3 cần 2 phép đổi; chu trình `1 → 1` dài 1 cần 0. Tầng này tốn 2 phép đổi.

Quy trình cho cả cây:

```mermaid
flowchart TD
    S["level = [root]"] --> Q{"level rỗng?"}
    Q -- "Không" --> V["Lấy giá trị các nút trong tầng"]
    V --> T["Tính target bằng sắp xếp chỉ số"]
    T --> C["Đi các chu trình, cộng L − 1 cho mỗi chu trình"]
    C --> N["level = các con của tầng hiện tại"] --> Q
    Q -- "Có" --> R(["Trả về tổng"])
```

### Các bước giải

1. BFS: giữ danh sách các nút của tầng hiện tại.
2. Với mỗi tầng, sắp xếp chỉ số theo giá trị để có `target[i]`.
3. Dùng mảng đánh dấu, đi theo `target` để tìm từng chu trình, cộng `độ dài − 1`.
4. Chuyển sang tầng con, lặp lại; trả về tổng.

### Độ phức tạp

- **Thời gian:** O(n log n), mỗi tầng được sắp xếp một lần.
- **Bộ nhớ:** O(w) với `w` là độ rộng tầng lớn nhất.

### Sau bài này bạn nên biết

- **Số phép đổi chỗ tối thiểu để sắp xếp dãy phân biệt = n − số chu trình** của hoán vị. Đây là kết quả dùng lại rất nhiều.
- Nếu đề hỏi phép đổi chỗ **kề nhau** thì đáp án khác hẳn: đó là số **nghịch thế**.
- Khi các phần của bài toán độc lập (ở đây là các tầng), giải riêng rồi cộng lại.
- Cẩn thận khi giá trị có thể trùng nhau: khi đó hoán vị đích không duy nhất và công thức chu trình cần thêm lập luận.

### Bài nâng cao gợi ý

- [765. Couples Holding Hands](11-tham-lam.md#p0765): số phép đổi chỗ tối thiểu, cũng đếm bằng chu trình (hoặc union-find).
- [1609. Even Odd Tree](#p1609): kiểm tra tính chất tăng/giảm trên từng tầng của cây.
- [103. Binary Tree Zigzag Level Order Traversal](#p0103): duyệt tầng zigzag, luyện thêm BFS theo tầng.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Tree)
- [102. Binary Tree Level Order Traversal](#p0102) (Binary Tree, Breadth-First Search, Tree)
- [103. Binary Tree Zigzag Level Order Traversal](#p0103) (Binary Tree, Breadth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Tree)
- [107. Binary Tree Level Order Traversal II](#p0107) (Binary Tree, Breadth-First Search, Tree)

---

## <a id="p2476"></a>2476. Closest Nodes Queries in a Binary Search Tree

**Độ khó:** Trung bình · **Tag:** Array, Binary Search, Tree, Depth-First Search, Binary Search Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/) · [Lời giải 4 ngôn ngữ](../../medium/2476-closest-nodes-queries-in-a-binary-search-tree/) · **[▶ Xem hoạt hình](../../medium/2476-closest-nodes-queries-in-a-binary-search-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân tìm kiếm (BST) và danh sách truy vấn. Với mỗi giá trị truy vấn `q`, trả về cặp gồm giá trị lớn nhất trong cây không vượt quá `q` và giá trị nhỏ nhất trong cây không nhỏ hơn `q`; thiếu bên nào thì ghi `-1` cho bên đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `closestNodes(root: TreeNode, queries: int[]) → int[][]`

```text
root = [6, 2, 13, 1, 4, 9, 15, null, null, null, null, null, null, 14]
queries = [2, 5, 16]
→ [[2, 2], [4, 6], [15, -1]]

root = [4, null, 9], queries = [3]
→ [[-1, 4]]

root = [5], queries = [5, 1, 9]
→ [[5, 5], [-1, 5], [5, -1]]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Cây có các giá trị 1, 2, 4, 6, 9, 13, 14, 15. Với 2, số này có sẵn trong cây nên được `[2, 2]`. Với 5, số gần nhất phía dưới là 4 và phía trên là 6. Với 16, số lớn nhất không vượt quá là 15, còn phía trên không có số nào nên ghi `-1`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁵]`
- `1 ≤ Node.val ≤ 10⁶`
- `n = queries.length`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ queries[i] ≤ 10⁶`

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, đi từ gốc xuống như tìm kiếm trong BST, vừa đi vừa ghi nhận ứng viên "sàn" và "trần". Mỗi truy vấn tốn O(chiều cao). Nghe có vẻ là O(log n), nhưng đề **không hứa cây cân bằng**: một cây lệch hẳn về một phía có chiều cao n, và với 10⁵ truy vấn ta rơi vào O(n · m), quá chậm.
- **Câu hỏi mở khóa:** điều gì của BST thật sự có ích ở đây? Không phải hình dạng cây, mà là **thứ tự**. Duyệt trung thứ tự (in-order) một BST cho ra dãy giá trị **đã sắp xếp tăng dần**.
- Khi đã có mảng sắp xếp, "giá trị lớn nhất ≤ q" và "giá trị nhỏ nhất ≥ q" chính là hai hàng xóm của vị trí chèn `q`, tìm bằng **tìm kiếm nhị phân** trong O(log n), bất kể cây ban đầu méo mó ra sao.
- Đây là một kiểu "đổi cấu trúc dữ liệu": trả giá O(n) một lần để chuyển sang dạng dễ truy vấn hơn, rồi mỗi truy vấn chỉ còn O(log n).

### Kiến thức cần có trước

- Tính chất BST và duyệt trung thứ tự, xem [94. Binary Tree Inorder Traversal](#p0094) và [98. Validate Binary Search Tree](#p0098).
- Tìm kiếm nhị phân tìm vị trí chèn (cận dưới, `lower_bound`), xem [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035).
- Duyệt cây bằng ngăn xếp thay cho đệ quy, để không tràn ngăn xếp khi cây sâu tới 10⁵ tầng.

### Ý tưởng và sơ đồ

Hai pha: làm phẳng cây thành mảng, rồi trả lời từng truy vấn bằng tìm kiếm nhị phân.

```mermaid
flowchart LR
    T["BST bất kỳ<br/>(có thể lệch)"] -- "duyệt in-order<br/>O(n)" --> A["Mảng tăng dần<br/>vals"]
    A --> Q["Mỗi truy vấn q:<br/>tìm i đầu tiên với vals[i] ≥ q<br/>O(log n)"]
    Q --> R(["[sàn, trần]"])
```

Ví dụ `vals = [1, 2, 4, 6, 9, 13, 14, 15]`, truy vấn `q = 5`: vị trí chèn là `i = 3` (giá trị 6). Vì `vals[3] ≠ 5`, sàn là phần tử đứng trước, `vals[2] = 4`; trần là `vals[3] = 6`. Kết quả `[4, 6]`.

```mermaid
flowchart TD
    S["i = vị trí đầu tiên có vals[i] ≥ q"] --> E{"i < n và vals[i] = q?"}
    E -- "Có" --> X(["[q, q]"])
    E -- "Không" --> L{"i > 0?"}
    L -- "Có" --> L1["sàn = vals[i − 1]"]
    L -- "Không" --> L2["sàn = −1"]
    L1 --> H{"i < n?"}
    L2 --> H
    H -- "Có" --> H1(["trần = vals[i]"])
    H -- "Không" --> H2(["trần = −1"])
```

Chỉ cần **một** lần tìm kiếm nhị phân cho cả hai đầu: trần là `vals[i]`, sàn là `vals[i]` nếu trùng `q`, ngược lại là phần tử ngay trước.

### Các bước giải

1. Duyệt in-order bằng ngăn xếp, thu các giá trị vào mảng `vals` (tự động tăng dần).
2. Với mỗi truy vấn `q`, tìm nhị phân chỉ số `i` nhỏ nhất có `vals[i] ≥ q`.
3. Nếu `i < n` và `vals[i] = q`, ghi `[q, q]`.
4. Ngược lại, sàn = `vals[i − 1]` (hoặc `−1` nếu `i = 0`), trần = `vals[i]` (hoặc `−1` nếu `i = n`).

### Độ phức tạp

- **Thời gian:** O(n + m log n): duyệt cây một lần, mỗi truy vấn một lần tìm nhị phân.
- **Bộ nhớ:** O(n) cho mảng giá trị và ngăn xếp duyệt.

### Sau bài này bạn nên biết

- Độ phức tạp "O(log n) trên BST" chỉ đúng khi cây **cân bằng**. Đọc kỹ đề: nếu không có lời hứa đó, hãy làm phẳng cây.
- In-order của BST = mảng đã sắp xếp. Rất nhiều bài BST trở thành bài mảng sau bước này.
- Một lần `lower_bound` cho ra cả sàn lẫn trần; cẩn thận hai biên `i = 0` và `i = n`.
- Với cây sâu, ưu tiên duyệt lặp bằng ngăn xếp để tránh tràn ngăn xếp đệ quy (đặc biệt trong Python).

### Bài nâng cao gợi ý

- [700. Search in a Binary Search Tree](#p0700): thao tác tìm kiếm cơ bản trên BST, nền tảng cho cách đi theo nhánh.
- [530. Minimum Absolute Difference in BST](#p0530): cũng khai thác in-order để biến cây thành dãy tăng.
- [35. Search Insert Position](08-tim-kiem-nhi-phan.md#p0035): tìm vị trí chèn, đúng phép tìm nhị phân dùng cho mỗi truy vấn.
- [230. Kth Smallest Element in a BST](#p0230): duyệt in-order lặp và dừng sớm ở phần tử thứ k.

### Bài liên quan (cùng tag)

- [1932. Merge BSTs to Create Single BST](#p1932) (Array, Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [108. Convert Sorted Array to Binary Search Tree](#p0108) (Array, Binary Search Tree, Binary Tree, Tree)
- [230. Kth Smallest Element in a BST](#p0230) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)
- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Search Tree, Binary Tree, Depth-First Search, Tree)

---

## <a id="p2509"></a>2509. Cycle Length Queries in a Tree

**Độ khó:** Khó · **Tag:** Array, Tree, Binary Tree, Binary Lifting, Lowest Common Ancestor · [Đề bài trên LeetCode](https://leetcode.com/problems/cycle-length-queries-in-a-tree/) · [Lời giải 4 ngôn ngữ](../../hard/2509-cycle-length-queries-in-a-tree/) · **[▶ Xem hoạt hình](../../hard/2509-cycle-length-queries-in-a-tree/animation.html)**

### Bài toán hỏi gì

Các đỉnh của một cây nhị phân đầy đủ được đánh số kiểu heap: gốc là 1, đỉnh `v` có hai con `2v` và `2v + 1`. Với mỗi truy vấn, tạm nối thêm một cạnh giữa hai đỉnh và cho biết **độ dài chu trình** vừa tạo ra (cạnh đó bị gỡ trước truy vấn sau).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `cycleLengthQueries(n: int, queries: int[][]) → int[]`

```text
n = 3, queries = [[5, 3], [4, 7], [2, 3]]
→ [4, 5, 3]

n = 2, queries = [[1, 2]]
→ [2]

n = 4, queries = [[8, 9], [8, 15], [1, 15], [4, 8]]
→ [3, 7, 4, 2]
```

### Giải thích ví dụ

Từ 5 tới 3 đi `5 → 2 → 1 → 3` qua 3 cạnh, thêm cạnh mới thành chu trình dài 4. Từ 4 tới 7 đi `4 → 2 → 1 → 3 → 7` qua 4 cạnh, được 5. Từ 2 tới 3 đi `2 → 1 → 3` qua 2 cạnh, được 3.

### Giới hạn

- `2 ≤ n ≤ 30`
- `m = queries.length`
- `1 ≤ m ≤ 10⁵`
- `queries[i].length = 2`
- `1 ≤ a_i, b_i ≤ 2^n - 1`
- `a_i ≠ b_i`

### Cách nghĩ

- **Chu trình gồm gì?** Trong cây, giữa hai đỉnh có đúng một đường đi. Thêm cạnh nối hai đầu đường đi đó tạo thành chu trình, nên độ dài = **khoảng cách trên cây + 1**.
- **Khoảng cách trên cây** = số cạnh từ `a` lên tổ tiên chung thấp nhất (LCA) cộng số cạnh từ `b` lên LCA. Bài toán trở thành tìm LCA.
- **Ngây thơ:** dựng cây thật (tới 2^30 đỉnh) rồi chạy LCA: không thể, cây quá lớn.
- **Quan sát then chốt:** với cách đánh số heap, cha của `v` là `v / 2` (chia nguyên), và nhãn lớn hơn **không bao giờ ở tầng nông hơn** nhãn nhỏ hơn. Vậy cứ đưa nhãn lớn hơn lên cha của nó: mỗi bước đi đúng một cạnh, và hai nhãn sẽ gặp nhau đúng tại LCA.
- Chiều cao cây là `n ≤ 30`, nên mỗi truy vấn tốn tối đa khoảng `2n` bước, không cần binary lifting hay tiền xử lý nào.

### Kiến thức cần có trước

- Đánh số cây nhị phân kiểu heap: con `2v`, `2v + 1`, cha `v / 2`.
- Khái niệm tổ tiên chung thấp nhất (LCA), như [236. Lowest Common Ancestor of a Binary Tree](#p0236).
- Trong cây, chu trình tạo bởi một cạnh thêm vào = đường đi duy nhất + cạnh đó.

### Ý tưởng và sơ đồ

Cây với `n = 3` (nhãn 1..7), truy vấn `a = 4`, `b = 7`:

```mermaid
flowchart TD
    N1["1"] --> N2["2"]
    N1 --> N3["3"]
    N2 --> N4["4"]
    N2 --> N5["5"]
    N3 --> N6["6"]
    N3 --> N7["7"]
```

Quá trình nâng nhãn lớn hơn:

```mermaid
flowchart LR
    S["a = 4, b = 7"] -- "b lớn hơn: b = 3" --> T1["a = 4, b = 3<br/>bước = 1"]
    T1 -- "a lớn hơn: a = 2" --> T2["a = 2, b = 3<br/>bước = 2"]
    T2 -- "b lớn hơn: b = 1" --> T3["a = 2, b = 1<br/>bước = 3"]
    T3 -- "a lớn hơn: a = 1" --> T4["a = 1, b = 1<br/>bước = 4"]
    T4 --> R(["Chu trình = 4 + 1 = 5"])
```

### Các bước giải

1. Với mỗi truy vấn `(a, b)`, đặt `edges = 0`.
2. Khi `a != b`: chia đôi nhãn lớn hơn (lên cha), tăng `edges`.
3. Ghi `edges + 1` vào kết quả.

### Độ phức tạp

- **Thời gian:** O(n) mỗi truy vấn vì mỗi nhãn có tối đa `n` tổ tiên; tổng O(q · n).
- **Bộ nhớ:** O(1) ngoài mảng kết quả.

### Sau bài này bạn nên biết

- Cây được đánh số kiểu heap **không cần dựng**: quan hệ cha con là phép toán số học.
- Tìm LCA bằng cách "nâng đỉnh sâu hơn lên" là mẫu cơ bản; ở đây độ sâu so sánh được ngay qua độ lớn nhãn.
- Nếu chỉ dùng so sánh nhãn thì phải đúng là nhãn kiểu heap; với cây tổng quát cần biết độ sâu, và với nhiều truy vấn trên cây sâu thì dùng binary lifting.
- Đừng quên **+1** cho cạnh vừa thêm.
- Có thể làm nhanh hơn bằng bit: độ sâu = số bit - 1, LCA là tiền tố bit chung; nhưng vòng lặp đơn giản đã đủ.

### Bài nâng cao gợi ý

- [236. Lowest Common Ancestor of a Binary Tree](#p0236): LCA trên cây nhị phân tổng quát bằng đệ quy.
- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483): binary lifting, công cụ khi cây sâu và nhiều truy vấn.
- [1104. Path In Zigzag Labelled Binary Tree](05-toan-va-bit.md#p1104): cũng dựa trên cách đánh số heap, có thêm đảo chiều theo tầng.
- [662. Maximum Width of Binary Tree](#p0662): dùng chỉ số kiểu heap để đo độ rộng từng tầng.

### Bài liên quan (cùng tag)

- [235. Lowest Common Ancestor of a Binary Search Tree](#p0235) (Binary Lifting, Binary Tree, Lowest Common Ancestor, Tree)
- [236. Lowest Common Ancestor of a Binary Tree](#p0236) (Binary Lifting, Binary Tree, Lowest Common Ancestor, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Lifting, Binary Tree, Lowest Common Ancestor, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123) (Binary Lifting, Binary Tree, Lowest Common Ancestor, Tree)
- [2096. Step-By-Step Directions From a Binary Tree Node to Another](#p2096) (Binary Lifting, Binary Tree, Lowest Common Ancestor, Tree)
- [105. Construct Binary Tree from Preorder and Inorder Traversal](#p0105) (Array, Binary Tree, Tree)

---

## <a id="p2538"></a>2538. Difference Between Maximum and Minimum Price Sum

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Tree, Depth-First Search, DP on Trees · [Đề bài trên LeetCode](https://leetcode.com/problems/difference-between-maximum-and-minimum-price-sum/) · [Lời giải 4 ngôn ngữ](../../hard/2538-difference-between-maximum-and-minimum-price-sum/) · **[▶ Xem hoạt hình](../../hard/2538-difference-between-maximum-and-minimum-price-sum/animation.html)**

### Bài toán hỏi gì

Có một cây không gốc, mỗi đỉnh mang một giá dương. Nếu chọn một đỉnh làm gốc, "chi phí" của lựa chọn đó là tổng giá của đường đi đắt nhất xuất phát từ gốc trừ đi tổng giá của đường đi rẻ nhất xuất phát từ gốc. Tìm chi phí lớn nhất trên mọi cách chọn gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxOutput(n: int, edges: int[][], price: int[]) → int`

```text
n = 6
edges = [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5]]
price = [9, 8, 7, 6, 10, 5]
→ 24

n = 3, edges = [[0, 1], [1, 2]], price = [1, 1, 1]
→ 2

n = 1, edges = [], price = [5]
→ 0
```

### Giải thích ví dụ

Chọn đỉnh 2 làm gốc. Đường đắt nhất là `2 → 1 → 3 → 4` với tổng `7 + 8 + 6 + 10 = 31`, đường rẻ nhất chỉ gồm chính đỉnh 2 với giá 7. Chi phí là `31 - 7 = 24`, lớn nhất trong mọi cách chọn gốc.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `0 ≤ a_i, b_i ≤ n - 1`
- `edges` tạo thành một cây hợp lệ
- `price.length = n`
- `1 ≤ price[i] ≤ 10⁵`

### Cách nghĩ

- **Ngây thơ:** thử từng gốc, DFS tìm đường đắt nhất: O(n) mỗi gốc, tổng O(n²). Với `n = 10^5` không chạy nổi.
- **Rút gọn đề:** giá đều dương nên đường rẻ nhất từ gốc là **chỉ riêng gốc**. Chi phí của gốc `r` là: (đường nặng nhất bắt đầu tại `r`) trừ `price[r]`.
- **Đổi góc nhìn từ gốc sang đường đi:** đường nặng nhất từ `r` là một đường trong cây có một đầu là `r`. Trừ `price[r]` nghĩa là **bỏ đi một đầu mút**. Vậy đáp án là: trên mọi đường đi trong cây, lấy tổng giá trừ giá của một trong hai đầu, tìm giá trị lớn nhất. Không còn "chọn gốc" nữa.
- Đây là biến thể của bài **đường kính cây có trọng số**: mọi đường đi có một đỉnh cao nhất `u`, tại đó tối đa hai nhánh đi xuống gặp nhau. Ta chỉ cần cho mỗi đỉnh hai giá trị:
  - `full[u]`: đường đi xuống nặng nhất bắt đầu tại `u`, **tính** đầu xa;
  - `cut[u]`: đường đi xuống nặng nhất bắt đầu tại `u`, **bỏ** đầu xa (lá thì `cut = 0`: đường chỉ có `u` và `u` bị bỏ).
- Khi ghép hai nhánh tại `u`, đầu bị bỏ nằm ở **đúng một** nhánh: hoặc nhánh cũ đủ + nhánh mới bị cắt, hoặc nhánh cũ bị cắt + nhánh mới đủ. Giữ `f`, `c` là nhánh tốt nhất đã thấy (đã gồm `u`, khởi tạo `f = price[u]`, `c = 0`) là đủ, không cần thử mọi cặp con.

### Kiến thức cần có trước

- DFS trên cây, xử lý con trước cha (thứ tự hậu tự).
- Bài đường kính cây: [543. Diameter of Binary Tree](#p0543) và [124. Binary Tree Maximum Path Sum](#p0124).
- Khử đệ quy: dựng thứ tự DFS bằng ngăn xếp rồi duyệt ngược, tránh tràn ngăn xếp trên cây dạng đường thẳng.

### Ý tưởng và sơ đồ

Biến đổi bài toán:

```mermaid
flowchart LR
    A["Chọn gốc r<br/>cost = maxPath(r) - minPath(r)"] --> B["Giá dương<br/>minPath(r) = price[r]"]
    B --> C["cost = đường nặng nhất từ r<br/>trừ đầu mút r"]
    C --> D(["Đáp án = đường nặng nhất trong cây<br/>bỏ đi một đầu mút"])
```

Gộp các con tại đỉnh `u`:

```mermaid
flowchart TD
    I["f = price[u], c = 0"] --> V["Xét con v (đã có full[v], cut[v])"]
    V --> U["ans = max(ans, f + cut[v], c + full[v])<br/>bỏ đầu ở nhánh v hoặc ở nhánh cũ"]
    U --> X["f = max(f, full[v] + price[u])<br/>c = max(c, cut[v] + price[u])"]
    X --> M{"Còn con?"}
    M -- "Có" --> V
    M -- "Không" --> S(["full[u] = f, cut[u] = c"])
```

Ví dụ đường thẳng `0 - 1 - 2` với giá `[1, 1, 1]`: đường dài nhất có tổng 3, bỏ một đầu còn 2, đúng bằng đáp án (gốc ở một đầu, đường đắt nhất 3, rẻ nhất 1).

### Các bước giải

1. Dựng danh sách kề; DFS lặp từ đỉnh 0 để lấy thứ tự và cha của từng đỉnh.
2. Duyệt các đỉnh theo thứ tự ngược (con trước cha). Với đỉnh `u`: `f = price[u]`, `c = 0`.
3. Với mỗi con `v`: cập nhật `ans` bằng `f + cut[v]` và `c + full[v]`, rồi mở rộng `f`, `c` bằng nhánh `v`.
4. Lưu `full[u] = f`, `cut[u] = c`. Cuối cùng trả về `ans` (kiểu 64 bit).

### Độ phức tạp

- **Thời gian:** O(n): mỗi cạnh được xét hai lần.
- **Bộ nhớ:** O(n) cho danh sách kề, thứ tự và hai mảng DP.

### Sau bài này bạn nên biết

- Khi đề "thử mọi gốc", hãy tìm cách diễn đạt lại thành một đại lượng **trên đường đi**, thường tránh được rerooting.
- Mẫu **DP trên cây với trạng thái kèm cờ** ("đã bỏ đầu mút hay chưa"): mỗi đỉnh trả về vài giá trị, ghép hai nhánh tại đỉnh cao nhất.
- Ghép nhánh theo kiểu "nhánh tốt nhất đã thấy + nhánh mới" tránh O(số con²).
- Giá dương là giả thiết quan trọng: nhờ nó đường rẻ nhất là một đỉnh và đường nặng nhất luôn kéo tới lá.
- Cây có thể sâu 10^5 tầng: dùng DFS lặp.

### Bài nâng cao gợi ý

- [124. Binary Tree Maximum Path Sum](#p0124): đường đi tổng lớn nhất trên cây nhị phân, cùng kỹ thuật ghép hai nhánh tại đỉnh cao nhất.
- [2246. Longest Path With Different Adjacent Characters](#p2246): đường dài nhất trên cây tổng quát với điều kiện trên cạnh.
- [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834): bài kinh điển của kỹ thuật đổi gốc (rerooting), cách giải khác cho bài này.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [2920. Maximum Points After Collecting Coins From All Nodes](14-do-thi-bfs-dfs.md#p2920) (Array, DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [124. Binary Tree Maximum Path Sum](#p0124) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [337. House Robber III](#p0337) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)
- [968. Binary Tree Cameras](#p0968) (DP on Trees, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p2581"></a>2581. Count Number of Possible Root Nodes

**Độ khó:** Khó · **Tag:** Array, Hash Table, Dynamic Programming, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/count-number-of-possible-root-nodes/) · [Lời giải 4 ngôn ngữ](../../hard/2581-count-number-of-possible-root-nodes/) · **[▶ Xem hoạt hình](../../hard/2581-count-number-of-possible-root-nodes/animation.html)**

### Bài toán hỏi gì

Cho một cây vô hướng `n` đỉnh và một danh sách dự đoán, mỗi dự đoán nói "`u` là cha của `v`" (hai đỉnh này kề nhau). Với mỗi cách chọn gốc, một số dự đoán sẽ đúng. Đếm xem có bao nhiêu đỉnh mà khi chọn làm gốc thì có ít nhất `k` dự đoán đúng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `rootCount(edges: int[][], guesses: int[][], k: int) → int`

```text
edges = [[0, 1], [1, 2], [1, 3], [4, 2]]
guesses = [[1, 3], [0, 1], [1, 0], [2, 4]]
k = 3
→ 3

edges = [[0, 1], [1, 2], [2, 3], [3, 4]]
guesses = [[1, 0], [3, 4], [2, 1], [3, 2]]
k = 1
→ 5

edges = [[0, 1]], guesses = [[0, 1]], k = 1
→ 1
```

### Giải thích ví dụ

Chọn gốc 0 thì các dự đoán `[1, 3]`, `[0, 1]`, `[2, 4]` đúng. Chọn gốc 1 hoặc gốc 2 thì `[1, 3]`, `[1, 0]`, `[2, 4]` đúng. Gốc 3 và gốc 4 chỉ có 2 dự đoán đúng, nên có 3 đỉnh đạt yêu cầu là 0, 1, 2.

### Giới hạn

- `edges.length = n - 1`
- `2 ≤ n ≤ 10⁵`
- `1 ≤ guesses.length ≤ 10⁵`
- `0 ≤ a_i, b_i, u_j, v_j ≤ n - 1`
- `a_i ≠ b_i`
- `u_j ≠ v_j`
- `edges` tạo thành một cây hợp lệ
- `guesses[j]` là một cạnh của cây
- Các dự đoán trong `guesses` đôi một khác nhau
- `0 ≤ k ≤ guesses.length`

### Cách nghĩ

- **Ngây thơ:** thử từng đỉnh làm gốc, duyệt cả cây để xác định cha của từng đỉnh rồi đếm dự đoán đúng. Mỗi lần O(n), tổng O(n²): với `n = 10^5` là quá chậm.
- **Đặt câu hỏi đúng:** khi đổi gốc từ `u` sang một đỉnh kề `v`, **cái gì thay đổi**? Chọn gốc tương đương với định hướng mọi cạnh "từ phía gần gốc ra xa gốc". Dời gốc qua cạnh `u–v` chỉ làm **đảo chiều đúng cạnh đó**; mọi cạnh khác vẫn giữ hướng, vì phía bên nào của cạnh chứa gốc không đổi.
- Hệ quả: chỉ có hai dự đoán có thể đổi trạng thái: `(u, v)` (đang đúng, sẽ sai) và `(v, u)` (đang sai, sẽ đúng). Vậy

  `correct(v) = correct(u) - [có dự đoán (u, v)] + [có dự đoán (v, u)]`.

- Đây là kỹ thuật **đổi gốc (rerooting)**: tính đáp án cho một gốc bằng một lần duyệt, rồi "lan" đáp án sang mọi đỉnh khác theo thứ tự từ trên xuống, mỗi bước O(1). Tổng chi phí chỉ O(n).
- Tra cứu dự đoán cần O(1), nên đưa các cặp `(cha, con)` vào **bảng băm** (mã hóa cặp thành một số `u · n + v`, trong C# dùng `long`).

### Kiến thức cần có trước

- Duyệt cây BFS/DFS, mảng cha, thứ tự từ trên xuống.
- Bảng băm cho cặp số.
- Kỹ thuật đổi gốc; bài mẫu kinh điển là [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834).

### Ý tưởng và sơ đồ

Ví dụ cây với các cạnh `0–1, 1–2, 1–3, 4–2` và dự đoán `(1,3), (0,1), (1,0), (2,4)`, `k = 3`.

Gốc 0: các cạnh hướng `0→1, 1→2, 1→3, 2→4`. Dự đoán đúng: `(0,1), (1,3), (2,4)`, nên `correct(0) = 3`.

```mermaid
flowchart TD
    R0["Gốc 0: correct = 3"] -- "dời qua cạnh 0–1<br/>mất (0,1), được (1,0)" --> R1["Gốc 1: 3 - 1 + 1 = 3"]
    R1 -- "dời qua 1–2<br/>không có (1,2), không có (2,1)" --> R2["Gốc 2: 3"]
    R1 -- "dời qua 1–3<br/>mất (1,3)" --> R3["Gốc 3: 2"]
    R2 -- "dời qua 2–4<br/>mất (2,4)" --> R4["Gốc 4: 2"]
```

Các gốc 0, 1, 2 có ít nhất 3 dự đoán đúng, đáp án là 3.

Vì sao chỉ một cạnh đổi chiều:

```mermaid
flowchart LR
    subgraph G1["Gốc ở u"]
        A1["phần cây phía u"] --- U1["u"] -- "u → v" --> V1["v"] --- B1["phần cây phía v"]
    end
    subgraph G2["Gốc ở v"]
        A2["phần cây phía u"] --- U2["u"] -- "v → u" --> V2["v"] --- B2["phần cây phía v"]
    end
    G1 -- "chỉ cạnh u–v đảo chiều" --> G2
```

### Các bước giải

1. Dựng danh sách kề và bảng băm các cặp dự đoán `(u, v)`.
2. BFS từ đỉnh 0, ghi `parent[]` và thứ tự duyệt `order`. Đếm các đỉnh `v ≠ 0` có `(parent[v], v)` nằm trong bảng: đó là `correct[0]`.
3. Duyệt `order` từ đầu; với `v ≠ 0`, `u = parent[v]`: `correct[v] = correct[u] - [(u,v)] + [(v,u)]`.
4. Đếm số đỉnh có `correct[v] ≥ k`.

### Độ phức tạp

- **Thời gian:** O(n + g), với `g` là số dự đoán.
- **Bộ nhớ:** O(n + g) cho danh sách kề, bảng băm và các mảng.

### Sau bài này bạn nên biết

- Khi bài hỏi "với **mọi** gốc", hãy nghĩ tới **đổi gốc**: tính cho một gốc, rồi tìm công thức chuyển từ cha sang con.
- Chìa khóa của đổi gốc là trả lời câu hỏi "dời gốc qua một cạnh thì thay đổi những gì?". Thay đổi càng cục bộ, công thức càng đơn giản.
- Dùng BFS hoặc ngăn xếp tường minh thay cho đệ quy để tránh tràn ngăn xếp khi cây là một đường dài.
- Mã hóa cặp `(u, v)` thành `u · n + v` cần 64 bit khi `n` tới 10^5.

### Bài nâng cao gợi ý

- [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834): bài đổi gốc kinh điển, công thức chuyển phụ thuộc kích thước cây con.
- [2858. Minimum Edge Reversals So Every Node Is Reachable](14-do-thi-bfs-dfs.md#p2858): gần như cùng mô hình: đếm cạnh ngược chiều cho mọi gốc bằng đổi gốc.
- [310. Minimum Height Trees](14-do-thi-bfs-dfs.md#p0310): chọn gốc tối ưu cho cả cây, có thể giải bằng đổi gốc hoặc bóc lá.
- [2246. Longest Path With Different Adjacent Characters](#p2246): luyện DP trên cây, nền tảng trước khi học đổi gốc nâng cao.

### Bài liên quan (cùng tag)

- [690. Employee Importance](14-do-thi-bfs-dfs.md#p0690) (Array, Depth-First Search, Hash Table, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Depth-First Search, Hash Table, Tree)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Tree)
- [1932. Merge BSTs to Create Single BST](#p1932) (Array, Depth-First Search, Hash Table, Tree)
- [1993. Operations on Tree](15-thiet-ke-cau-truc-du-lieu.md#p1993) (Array, Depth-First Search, Hash Table, Tree)
- [2003. Smallest Missing Genetic Value in Each Subtree](#p2003) (Array, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p2583"></a>2583. Kth Largest Sum in a Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Breadth-First Search, Sorting, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-largest-sum-in-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/2583-kth-largest-sum-in-a-binary-tree/) · **[▶ Xem hoạt hình](../../medium/2583-kth-largest-sum-in-a-binary-tree/animation.html)**

### Bài toán hỏi gì

Cộng giá trị các nút trên từng tầng (cùng độ sâu) của một cây nhị phân. Trả về tổng tầng lớn thứ `k` (các tổng bằng nhau vẫn tính riêng), hoặc `-1` nếu cây có ít hơn `k` tầng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kthLargestLevelSum(root: TreeNode, k: int) → int`

```text
root = [5, 8, 9, 2, 1, 3, 7, 4, 6], k = 2
→ 13

root = [1, 2, null, 3], k = 1
→ 3

root = [7], k = 1
→ 7
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Tổng các tầng lần lượt là 5, `8 + 9 = 17`, `2 + 1 + 3 + 7 = 13` và `4 + 6 = 10`. Xếp giảm dần là 17, 13, 10, 5, nên tổng lớn thứ hai là 13.

### Giới hạn

- Số nút của cây là `n`
- `1 ≤ n ≤ 10⁵`
- `1 ≤ Node.val ≤ 10⁶`
- `1 ≤ k ≤ n`

### Cách nghĩ

- Bài gồm hai việc tách bạch: **(1)** tính tổng của mỗi tầng, **(2)** chọn phần tử lớn thứ `k` trong một danh sách số.
- Việc (1): "theo từng tầng" là tín hiệu rõ ràng của **BFS theo tầng** như [102. Binary Tree Level Order Traversal](#p0102). Mỗi vòng xử lý đúng các nút đang có trong hàng đợi (một tầng), cộng giá trị của chúng, đồng thời đưa con của chúng vào cho tầng sau.
- DFS cũng làm được (truyền độ sâu, cộng vào `sums[depth]`), nhưng cây có thể là một đường thẳng dài 10^5 nút, đệ quy dễ tràn ngăn xếp; BFS lặp thì an toàn.
- Việc (2): số tầng `L` không quá `n`. Sắp xếp giảm dần rồi lấy chỉ số `k - 1` là đơn giản nhất. Nếu muốn tối ưu, dùng **heap nhỏ nhất kích thước `k`** như [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215), nhưng ở đây không cần.
- Đừng quên trường hợp `k` lớn hơn số tầng: trả về `-1`.

### Kiến thức cần có trước

- Duyệt cây theo tầng bằng hàng đợi: [102. Binary Tree Level Order Traversal](#p0102).
- Sắp xếp, hoặc heap để chọn phần tử lớn thứ `k`.
- Tràn số khi cộng nhiều giá trị lớn.

### Ý tưởng và sơ đồ

Cây `[5, 8, 9, 2, 1, 3, 7, 4, 6]`, `k = 2`:

```mermaid
flowchart TD
    N5["5"] --> N8["8"]
    N5 --> N9["9"]
    N8 --> N2["2"]
    N8 --> N1["1"]
    N9 --> N3["3"]
    N9 --> N7["7"]
    N2 --> N4["4"]
    N2 --> N6["6"]
```

Tổng các tầng lần lượt là 5, 17, 13, 10. Sắp giảm dần: 17, 13, 10, 5; phần tử thứ 2 là **13**.

Vòng lặp BFS xử lý trọn một tầng mỗi lần:

```mermaid
flowchart TD
    Q["Hàng đợi chứa đúng các nút của một tầng"] --> S["Lấy hết size nút hiện có:<br/>cộng giá trị, đưa con vào hàng đợi"]
    S --> A["Thêm tổng vào danh sách sums"]
    A --> E{"Hàng đợi rỗng?"}
    E -- "Chưa" --> Q
    E -- "Rồi" --> K{"Số tầng ≥ k?"}
    K -- "Không" --> M(["Trả về -1"])
    K -- "Có" --> R(["Sắp giảm dần, trả về sums[k-1]"])
```

### Các bước giải

1. Đưa gốc vào hàng đợi.
2. Lặp khi hàng đợi chưa rỗng: lấy `size` nút hiện có, cộng giá trị thành tổng tầng, đưa con trái/phải vào hàng đợi; lưu tổng.
3. Nếu số tổng ít hơn `k`, trả về `-1`.
4. Sắp xếp giảm dần và trả về phần tử ở chỉ số `k - 1`.

### Độ phức tạp

- **Thời gian:** O(n + L log L), với `L` là số tầng.
- **Bộ nhớ:** O(n) cho hàng đợi và danh sách tổng.

### Sau bài này bạn nên biết

- Mẫu "chụp kích thước hàng đợi đầu mỗi vòng" để tách BFS thành từng tầng.
- Tách bài toán thành các bài con quen thuộc (duyệt tầng + chọn phần tử thứ `k`).
- Một tầng có thể chứa tới 5·10^4 nút giá trị 10^6, tổng cỡ 5·10^10: trong C# phải dùng `long`, và kiểu trả về cũng là `long`.
- "Lớn thứ `k`" không loại trùng: các tổng bằng nhau vẫn chiếm các vị trí khác nhau.

### Bài nâng cao gợi ý

- [1161. Maximum Level Sum of a Binary Tree](#p1161): cũng tính tổng từng tầng nhưng tìm tầng có tổng lớn nhất.
- [637. Average of Levels in Binary Tree](#p0637): biến thể tính trung bình mỗi tầng.
- [2641. Cousins in Binary Tree II](#p2641): dùng tổng tầng để tính tổng các nút "anh em họ", khó hơn một bậc.
- [215. Kth Largest Element in an Array](17-sap-xep-heap-chia-de-tri.md#p0215): kỹ thuật chọn phần tử lớn thứ `k` bằng heap hoặc quickselect.

### Bài liên quan (cùng tag)

- [987. Vertical Order Traversal of a Binary Tree](#p0987) (Binary Tree, Breadth-First Search, Sorting, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Breadth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Breadth-First Search, Tree)
- [102. Binary Tree Level Order Traversal](#p0102) (Binary Tree, Breadth-First Search, Tree)
- [103. Binary Tree Zigzag Level Order Traversal](#p0103) (Binary Tree, Breadth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Breadth-First Search, Tree)

---

## <a id="p2641"></a>2641. Cousins in Binary Tree II

**Độ khó:** Trung bình · **Tag:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/cousins-in-binary-tree-ii/) · [Lời giải 4 ngôn ngữ](../../medium/2641-cousins-in-binary-tree-ii/) · **[▶ Xem hoạt hình](../../medium/2641-cousins-in-binary-tree-ii/animation.html)**

### Bài toán hỏi gì

Thay giá trị của mỗi nút trong cây nhị phân bằng **tổng giá trị ban đầu của các "anh em họ"** của nó: những nút cùng độ sâu nhưng có cha khác. Trả về cây sau khi sửa.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `replaceValueInTree(root: TreeNode) → TreeNode`

```text
root = [5, 4, 9, 1, 10, null, 7]
→ [0, 0, 0, 7, 7, null, 11]

root = [3, 1, 2]
→ [0, 0, 0]

root = [1]
→ [0]
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Gốc `5` không có anh em họ, còn `4` và `9` cùng cha nên cả ba thành 0. Ở tầng cuối, `1` và `10` là con của `4`, `7` là con của `9`: hai nút đầu đều nhận `7`, nút cuối nhận `1 + 10 = 11`.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁵]`
- `1 ≤ Node.val ≤ 10⁴`

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, duyệt cả tầng của nó và cộng các nút khác cha: O(w²) mỗi tầng, tệ nhất O(n²).
- **Đổi góc nhìn bằng phần bù:** "anh em họ" = "cả tầng" trừ đi "chính nó và anh em ruột". Vậy với nút `c` có cha `p`:
  giá trị mới của `c` = (tổng cả tầng của `c`) - (tổng các con của `p`).
- Cả hai đại lượng đều tính được khi **đứng ở tầng cha**: tổng tầng con là tổng các con của mọi nút trong tầng hiện tại, còn tổng các con của `p` thì `p` tự biết.
- Vì vậy duyệt theo tầng (BFS) là tự nhiên: ở mỗi tầng, tính `nextSum` trước, rồi mới ghi đè giá trị các con. Ghi đè sau khi đã đọc xong nên không làm hỏng phép tính.
- Gốc không có anh em họ nên bằng 0; tương tự, hai con duy nhất của một tầng cùng cha cũng thành 0.

### Kiến thức cần có trước

- Duyệt cây theo tầng [102. Binary Tree Level Order Traversal](#p0102) (Binary Tree Level Order Traversal).
- Mẫu "phần bù": tổng của nhóm còn lại = tổng toàn bộ - tổng nhóm của mình.
- Bài gốc [993. Cousins in Binary Tree](#p0993) để hiểu định nghĩa anh em họ.

### Ý tưởng và sơ đồ

Cây `[5, 4, 9, 1, 10, null, 7]`: tầng 2 gồm `1, 10` (cha 4) và `7` (cha 9), tổng tầng là 18.

```mermaid
flowchart TD
    R["5 → 0"] --> A["4 → 0"]
    R --> B["9 → 0"]
    A --> C["1 → 18 - 11 = 7"]
    A --> D["10 → 18 - 11 = 7"]
    B --> E["7 → 18 - 7 = 11"]
```

Mỗi tầng được xử lý theo hai pha để không đọc nhầm giá trị đã sửa:

```mermaid
flowchart LR
    L["Tầng hiện tại"] --> P1["Pha 1: nextSum = tổng<br/>các con của cả tầng"]
    P1 --> P2["Pha 2: với mỗi nút,<br/>siblings = tổng con của nó<br/>con.val = nextSum - siblings"]
    P2 --> N["Các con thành tầng mới"]
    N --> L
```

### Các bước giải

1. Gán `root.val = 0`, đặt `level = [root]`.
2. Tính `nextSum` là tổng giá trị (ban đầu) của mọi con của các nút trong `level`.
3. Với mỗi nút trong `level`: tính `siblings` = tổng giá trị các con của nó; gán mỗi con bằng `nextSum - siblings` và đưa con vào tầng mới.
4. Chuyển sang tầng mới, lặp cho tới khi rỗng; trả về `root`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút được đọc và ghi số lần hằng số.
- **Bộ nhớ:** O(w), w là độ rộng tầng lớn nhất.

### Sau bài này bạn nên biết

- Bài toán "tổng của mọi phần tử khác nhóm mình" nên giải bằng **tổng toàn bộ trừ tổng nhóm**, không đi cộng từng nhóm khác.
- Khi sửa dữ liệu tại chỗ, tách **pha đọc** và **pha ghi** để không dùng nhầm giá trị đã sửa.
- BFS theo tầng cho phép xử lý thông tin "cùng độ sâu" một cách tự nhiên; DFS hai lượt (lượt một tính tổng mỗi độ sâu) cũng làm được.

### Bài nâng cao gợi ý

- [993. Cousins in Binary Tree](#p0993): kiểm tra hai nút có phải anh em họ, nền tảng của bài này.
- [1161. Maximum Level Sum of a Binary Tree](#p1161): tính tổng theo từng tầng.
- [1302. Deepest Leaves Sum](#p1302): cũng gom thông tin theo độ sâu bằng BFS.
- [116. Populating Next Right Pointers in Each Node](#p0116): duyệt theo tầng và nối các nút cùng tầng.

### Bài liên quan (cùng tag)

- [653. Two Sum IV - Input is a BST](#p0653) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [863. All Nodes Distance K in Binary Tree](#p0863) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [865. Smallest Subtree with all the Deepest Nodes](#p0865) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [987. Vertical Order Traversal of a Binary Tree](#p0987) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [1123. Lowest Common Ancestor of Deepest Leaves](#p1123) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)
- [1261. Find Elements in a Contaminated Binary Tree](#p1261) (Binary Tree, Breadth-First Search, Depth-First Search, Hash Table, Tree)

---

## <a id="p2673"></a>2673. Make Costs of Paths Equal in a Binary Tree

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Greedy, Tree, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/2673-make-costs-of-paths-equal-in-a-binary-tree/) · **[▶ Xem hoạt hình](../../medium/2673-make-costs-of-paths-equal-in-a-binary-tree/animation.html)**

### Bài toán hỏi gì

Một cây nhị phân hoàn hảo `n` nút được lưu trong mảng (nút `i` có con `2i` và `2i + 1`, đánh số từ 1), mỗi nút có một chi phí. Mỗi thao tác tăng chi phí một nút thêm 1. Tìm số thao tác ít nhất để mọi đường từ gốc tới lá có tổng chi phí bằng nhau.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minIncrements(n: int, cost: int[]) → int`

```text
n = 7, cost = [1, 5, 2, 2, 3, 3, 1]
→ 6

n = 3, cost = [5, 3, 3]
→ 0

n = 3, cost = [1, 10, 1]
→ 9
```

### Giải thích ví dụ

Bốn đường từ gốc tới lá có tổng `8, 9, 6, 4`. Đưa tất cả về 9: tăng nút 4 thêm 1, tăng nút 7 thêm 2 để hai đường bên phải cùng bằng 6, rồi tăng nút 3 (cha chung của chúng) thêm 3. Tổng cộng `1 + 2 + 3 = 6` thao tác.

### Giới hạn

- `3 ≤ n ≤ 10⁵`
- `n + 1` là lũy thừa của `2`
- `cost.length = n`
- `1 ≤ cost[i] ≤ 10⁴`

### Cách nghĩ

- **Chỉ được tăng, không được giảm:** vì vậy đích đến tự nhiên là đưa mọi đường lên bằng đường **đắt nhất**, nhưng tăng ở đâu cho rẻ?
- **Nhìn từ hai lá anh em:** hai lá cùng cha có chung toàn bộ phần đường phía trên, nên chính hai lá phải bằng nhau. Cách rẻ nhất là nâng lá nhỏ lên bằng lá lớn: `|trái - phải|` thao tác.
- **Vì sao không nâng thêm ở dưới:** nếu cả hai lá cần tăng thêm, tăng một lần ở **nút cha** có tác dụng bằng hai lần tăng ở hai lá. Tăng càng cao càng lợi, nên ở mỗi cặp anh em chỉ bù đúng phần chênh lệch.
- **Gộp và lặp lên:** sau khi cân bằng, cặp anh em hành xử như một lá duy nhất có chi phí đường `cost[cha] + max(trái, phải)`. Lặp lại từ dưới lên tới gốc. Đây là tham lam trên cây theo thứ tự hậu tố (bottom-up).
- Nhờ cây hoàn hảo lưu dạng mảng, duyệt `i` từ `n/2` về 1 chính là duyệt các nút trong theo thứ tự con trước cha, không cần đệ quy.

### Kiến thức cần có trước

- Biểu diễn cây nhị phân bằng mảng (như heap): con của `i` là `2i`, `2i + 1`.
- Duyệt hậu tố / quy hoạch động trên cây: tính giá trị nút từ giá trị các con.
- [112. Path Sum](#p0112): tổng đường đi từ gốc tới lá.

### Ý tưởng và sơ đồ

Ví dụ `n = 7`, `cost = [1, 5, 2, 2, 3, 3, 1]` (nút 1..7).

```mermaid
flowchart TD
    N1["Nút 1: 1"] --> N2["Nút 2: 5"]
    N1 --> N3["Nút 3: 2"]
    N2 --> N4["Lá 4: 2"]
    N2 --> N5["Lá 5: 3"]
    N3 --> N6["Lá 6: 3"]
    N3 --> N7["Lá 7: 1"]
```

Xử lý từ dưới lên:

```mermaid
flowchart LR
    A["Nút 3: lá 3 và 1<br/>+2 thao tác<br/>c[3] = 2 + 3 = 5"] --> B["Nút 2: lá 2 và 3<br/>+1 thao tác<br/>c[2] = 5 + 3 = 8"]
    B --> C["Nút 1: con 8 và 5<br/>+3 thao tác<br/>c[1] = 1 + 8 = 9"]
    C --> R(["Tổng 2 + 1 + 3 = 6"])
```

Mọi đường sau khi chỉnh đều có tổng 9.

### Các bước giải

1. Chép chi phí vào mảng `c` đánh số từ 1.
2. Với `i` từ `n / 2` về 1: `left = c[2i]`, `right = c[2i + 1]`.
3. Cộng `|left - right|` vào đáp án; gán `c[i] += max(left, right)`.
4. Trả về tổng số thao tác.

### Độ phức tạp

- **Thời gian:** O(n): mỗi nút trong xử lý một lần.
- **Bộ nhớ:** O(n) cho bản sao (O(1) nếu được sửa trực tiếp đầu vào).

### Sau bài này bạn nên biết

- Trên cây, các thao tác "tăng ở tổ tiên" có tác dụng lên nhiều lá cùng lúc, nên tham lam đẩy chi phí **lên cao** nhất có thể.
- Mẫu bottom-up: tóm tắt mỗi cây con bằng một con số (ở đây là chi phí đường lớn nhất), rồi ghép ở nút cha.
- Cây hoàn hảo dạng mảng cho phép duyệt hậu tố bằng một vòng lặp ngược.

### Bài nâng cao gợi ý

- [124. Binary Tree Maximum Path Sum](#p0124): tóm tắt cây con bằng một giá trị rồi ghép ở cha, có thêm biến toàn cục.
- [979. Distribute Coins in Binary Tree](#p0979): tham lam bottom-up, mỗi cạnh tốn đúng phần chênh lệch phải chuyển qua.
- [2477. Minimum Fuel Cost to Report to the Capital](14-do-thi-bfs-dfs.md#p2477): đếm chi phí trên cạnh theo kích thước cây con.

### Bài liên quan (cùng tag)

- [1569. Number of Ways to Reorder Array to Get Same BST](17-sap-xep-heap-chia-de-tri.md#p1569) (Array, Binary Tree, Dynamic Programming, Tree)
- [3068. Find the Maximum Sum of Node Values](11-tham-lam.md#p3068) (Array, Dynamic Programming, Greedy, Tree)
- [45. Jump Game II](11-tham-lam.md#p0045) (Array, Dynamic Programming, Greedy)
- [55. Jump Game](11-tham-lam.md#p0055) (Array, Dynamic Programming, Greedy)
- [95. Unique Binary Search Trees II](#p0095) (Binary Tree, Dynamic Programming, Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Binary Tree, Dynamic Programming, Tree)

---

## <a id="p3425"></a>3425. Longest Special Path

**Độ khó:** Khó · **Tag:** Array, Hash Table, Tree, Depth-First Search, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-special-path/) · [Lời giải 4 ngôn ngữ](../../hard/3425-longest-special-path/) · **[▶ Xem hoạt hình](../../hard/3425-longest-special-path/animation.html)**

### Bài toán hỏi gì

Cho một cây có trọng số trên cạnh, gốc là đỉnh 0, mỗi đỉnh mang một giá trị. Xét các đường đi đi xuống (từ tổ tiên tới hậu duệ) mà mọi giá trị trên đường đều khác nhau. Tìm tổng độ dài lớn nhất của một đường như vậy, và trong các đường dài nhất, số đỉnh ít nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestSpecialPath(edges: int[][], nums: int[]) → int[]`

```text
edges = [[0, 1, 2], [1, 2, 3], [1, 3, 5], [1, 4, 4], [2, 5, 6]]
nums = [2, 1, 2, 1, 3, 1]
→ [6, 2]

edges = [[1, 0, 8]], nums = [2, 2]
→ [0, 1]

edges = [[0, 1, 3], [1, 2, 3], [2, 3, 3]], nums = [1, 2, 3, 4]
→ [9, 4]
```

### Giải thích ví dụ

Đường 2 → 5 dài 6, hai đỉnh mang giá trị 2 và 1 khác nhau. Đường 0 → 1 → 4 cũng dài `2 + 4 = 6` nhưng có 3 đỉnh. Các đường dài hơn đều lặp giá trị, chẳng hạn 1 → 2 → 5 có hai số 1. Vì vậy kết quả là `[6, 2]`.

### Giới hạn

- `2 ≤ n ≤ 5·10⁴`
- `edges.length = n - 1`
- `edges[i].length = 3`
- `0 ≤ u_i, v_i < n`
- `1 ≤ length_i ≤ 10³`
- `nums.length = n`
- `0 ≤ nums[i] ≤ 5·10⁴`
- Dữ liệu vào được sinh sao cho `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** từ mỗi đỉnh đi ngược lên tổ tiên cho tới khi gặp giá trị trùng: O(n²) trên cây dạng chuỗi.
- **Quan sát then chốt:** khi DFS đang đứng ở đỉnh `v`, các đỉnh trên ngăn xếp tạo thành **đường từ gốc tới `v`**, giống một mảng. Mọi đường đi xuống kết thúc ở `v` là một **hậu tố** của mảng đó. Đường hợp lệ dài nhất kết thúc ở `v` là hậu tố dài nhất không có giá trị lặp.
- Đây chính là bài "chuỗi con dài nhất không lặp ký tự" ([3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003)), chỉ khác là "mảng" thay đổi theo DFS. Ta giữ:
  - `last[giá trị]`: độ sâu lần xuất hiện gần nhất của giá trị trên đường gốc hiện tại;
  - `top`: độ sâu bắt đầu cửa sổ, `top(v) = max(top(cha), last[nums[v]] + 1)`;
  - `dist[độ sâu]`: khoảng cách từ gốc, để độ dài đường = `dist[d] - dist[top]` (tổng tiền tố).
- **Quay lui:** khi DFS rời `v`, phải trả `last[nums[v]]` về giá trị cũ, vì nhánh anh em không chứa `v`. `top` thì không cần khôi phục vì nó được truyền theo từng đỉnh.
- Cây có thể là chuỗi 5·10^4 đỉnh, nên đệ quy dễ tràn ngăn xếp (Python, JavaScript): dùng DFS với ngăn xếp tường minh.
- **Tie-break:** cùng độ dài thì chọn ít đỉnh hơn. Đường một đỉnh luôn hợp lệ, nên khởi tạo đáp án `[0, 1]`.

### Kiến thức cần có trước

- Cửa sổ trượt không lặp phần tử: [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003).
- DFS trên cây với quay lui trạng thái.
- Tổng tiền tố trên đường từ gốc.

### Ý tưởng và sơ đồ

Ví dụ: cạnh `0-1 (2)`, `1-2 (3)`, `1-3 (5)`, `1-4 (4)`, `2-5 (6)`, giá trị `[2, 1, 2, 1, 3, 1]`.

```mermaid
flowchart TD
    N0["0 (giá trị 2)"] -- "2" --> N1["1 (giá trị 1)"]
    N1 -- "3" --> N2["2 (giá trị 2)"]
    N1 -- "5" --> N3["3 (giá trị 1)"]
    N1 -- "4" --> N4["4 (giá trị 3)"]
    N2 -- "6" --> N5["5 (giá trị 1)"]
```

- Ở đỉnh 2: giá trị 2 đã có ở độ sâu 0, cửa sổ bắt đầu ở đỉnh 1, đường `1→2` dài 3.
- Ở đỉnh 5: giá trị 1 đã có ở đỉnh 1 (độ sâu 1), cửa sổ bắt đầu ở đỉnh 2, đường `2→5` dài 6 với 2 đỉnh.
- Ở đỉnh 4: đường `0→1→4` dài 6 nhưng có 3 đỉnh. Đáp án `[6, 2]`.

Việc cập nhật khi vào và ra một đỉnh:

```mermaid
flowchart TD
    E["Vào đỉnh con v ở độ sâu d"] --> D["dist[d] = dist[d-1] + w"]
    D --> T["prev = last[nums[v]]<br/>top = max(top cha, prev + 1)<br/>last[nums[v]] = d"]
    T --> U["Ứng viên: dài dist[d] - dist[top],<br/>số đỉnh d - top + 1"]
    U --> C["Duyệt các con của v"]
    C --> X["Rời v: last[nums[v]] = prev"]
```

### Các bước giải

1. Dựng danh sách kề vô hướng.
2. DFS từ 0 bằng ngăn xếp tường minh; mỗi khung lưu đỉnh, cha, độ sâu, `top`, giá trị `last` cũ và chỉ số cạnh kế tiếp.
3. Khi vào con ở độ sâu `d`: cập nhật `dist[d]`, tính `top`, ghi `last`, so sánh ứng viên (dài hơn, hoặc bằng nhưng ít đỉnh hơn).
4. Khi rời đỉnh: khôi phục `last` cũ.
5. Trả về `[độ dài tốt nhất, số đỉnh ít nhất]`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi đỉnh vào và ra một lần.
- **Bộ nhớ:** O(n + giá trị lớn nhất) cho ngăn xếp, `dist` và `last`.

### Sau bài này bạn nên biết

- Trong DFS, đường từ gốc tới đỉnh hiện tại là một "mảng động": mọi kỹ thuật mảng (cửa sổ trượt, tổng tiền tố) đều dùng được nếu biết quay lui.
- Chỉ khôi phục những gì dùng chung giữa các nhánh (`last`); những gì truyền theo từng khung (`top`) thì không cần.
- Cây sâu: dùng ngăn xếp tường minh thay vì đệ quy.

### Bài nâng cao gợi ý

- [3486. Longest Special Path II](#p3486): cho phép đúng một giá trị lặp lại, cửa sổ phải theo dõi thêm một vị trí.
- [437. Path Sum III](#p0437): tổng tiền tố trên đường từ gốc kết hợp quay lui bảng băm.
- [2246. Longest Path With Different Adjacent Characters](#p2246): đường dài nhất trên cây với ràng buộc về giá trị, nhưng đường có thể đi qua đỉnh "đỉnh chóp".

### Bài liên quan (cùng tag)

- [3486. Longest Special Path II](#p3486) (Array, Depth-First Search, Hash Table, Prefix Sum, Tree)
- [690. Employee Importance](14-do-thi-bfs-dfs.md#p0690) (Array, Depth-First Search, Hash Table, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Depth-First Search, Hash Table, Tree)
- [1932. Merge BSTs to Create Single BST](#p1932) (Array, Depth-First Search, Hash Table, Tree)
- [1993. Operations on Tree](15-thiet-ke-cau-truc-du-lieu.md#p1993) (Array, Depth-First Search, Hash Table, Tree)
- [2368. Reachable Nodes With Restrictions](14-do-thi-bfs-dfs.md#p2368) (Array, Depth-First Search, Hash Table, Tree)

---

## <a id="p3486"></a>3486. Longest Special Path II

**Độ khó:** Khó · **Tag:** Array, Hash Table, Tree, Depth-First Search, Prefix Sum · [Đề bài trên LeetCode](https://leetcode.com/problems/longest-special-path-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3486-longest-special-path-ii/) · **[▶ Xem hoạt hình](../../hard/3486-longest-special-path-ii/animation.html)**

### Bài toán hỏi gì

Cho một cây có trọng số trên cạnh, gốc là đỉnh 0, mỗi đỉnh mang một giá trị. Xét các đường đi **đi xuống** (từ một tổ tiên tới một hậu duệ) mà các giá trị trên đó đều khác nhau, ngoại trừ **tối đa một giá trị được xuất hiện hai lần**. Trả về độ dài lớn nhất (tổng trọng số) và, trong các đường dài nhất, số đỉnh ít nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `longestSpecialPath(edges: int[][], nums: int[]) → int[]`

```text
edges = [[0, 1, 1], [1, 2, 3], [1, 3, 1], [2, 4, 6], [4, 7, 2], [3, 5, 2], [3, 6, 5], [6, 8, 3]]
nums = [1, 1, 0, 3, 1, 2, 1, 1, 0]
→ [9, 3]

edges = [[1, 0, 3], [0, 2, 4], [0, 3, 5]], nums = [1, 1, 0, 2]
→ [5, 2]

edges = [[0, 1, 4]], nums = [2, 2]
→ [4, 2]
```

### Giải thích ví dụ

Đường `1 → 2 → 4` có giá trị `1, 0, 1` (chỉ số 1 lặp hai lần) và độ dài `3 + 6 = 9`. Đường `1 → 3 → 6 → 8` cũng dài `1 + 5 + 3 = 9` nhưng có 4 đỉnh, nên số đỉnh ít nhất là 3. Không thể kéo dài đường đầu lên gốc 0 vì khi đó giá trị 1 xuất hiện ba lần.

### Giới hạn

- `2 ≤ n ≤ 5·10⁴`
- `edges.length = n - 1`
- `edges[i].length = 3`
- `0 ≤ u_i, v_i < n`
- `1 ≤ length_i ≤ 10³`
- `nums.length = n`
- `0 ≤ nums[i] ≤ 5·10⁴`
- Dữ liệu đảm bảo `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** từ mỗi đỉnh đi ngược lên gốc, kiểm tra điều kiện bằng bảng đếm: O(n²) trên cây suy biến thành đường thẳng.
- **Đổi góc nhìn:** khi DFS đang ở một đỉnh, đường từ gốc tới đỉnh đó là **một mảng**. Đường đặc biệt kết thúc tại đỉnh hiện tại chính là **một cửa sổ trượt** kết thúc ở cuối mảng. Bài trở thành bài cửa sổ trượt trên mảng, chỉ có điều mảng "co giãn" theo DFS.
- **Điều kiện cửa sổ:** với mỗi vị trí `p`, gọi `prev[p]` là độ sâu lần xuất hiện trước của cùng giá trị (hoặc `-1`). Cửa sổ bắt đầu ở `s` hợp lệ khi **tối đa một** vị trí trong nó có `prev[p] ≥ s`. Điều này gói gọn cả hai ràng buộc: không giá trị nào xuất hiện ba lần (sẽ tạo hai vị trí như vậy), và không có hai giá trị cùng lặp.
- **Hệ quả:** điểm bắt đầu nhỏ nhất là **giá trị `prev` lớn thứ hai cộng 1**. Phiên bản I ([3425. Longest Special Path](#p3425)) không cho lặp nên dùng `prev` lớn nhất; ở đây "được tha một lần" nên dùng lớn thứ hai.
- **Vì sao không cần hai con trỏ kiểu thường?** Hai giá trị lớn nhất `(m1, m2)` được **truyền xuống** theo DFS như tham số. Khi quay lui, các đỉnh con không làm hỏng trạng thái của cha, nên không cần "lùi con trỏ".
- Độ dài cửa sổ tính bằng khoảng cách tiền tố từ gốc: `dist[d] - dist[s]`.

### Kiến thức cần có trước

- Cửa sổ trượt không lặp ký tự: [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003).
- DFS trên cây với trạng thái quay lui (đặt, đi xuống, khôi phục).
- Tổng tiền tố dọc đường đi từ gốc.
- Bài gốc [3425. Longest Special Path](#p3425).

### Ý tưởng và sơ đồ

Ví dụ đường từ gốc có giá trị `[1, 2, 1, 3, 2]` (độ sâu 0..4). Tại độ sâu 4 (giá trị 2): các `prev` là `-1, -1, 0, -1, 1`, nên `m1 = 1`, `m2 = 0`. Điểm bắt đầu là `m2 + 1 = 1`, cửa sổ `[2, 1, 3, 2]` chỉ có giá trị 2 lặp lại: hợp lệ.

```mermaid
flowchart LR
    D0["d0: 1<br/>prev -1"] --> D1["d1: 2<br/>prev -1"] --> D2["d2: 1<br/>prev 0"] --> D3["d3: 3<br/>prev -1"] --> D4["d4: 2<br/>prev 1"]
    D4 --> W(["m1 = 1, m2 = 0<br/>cửa sổ bắt đầu tại d1"])
```

Xử lý khi vào một đỉnh ở độ sâu `d`:

```mermaid
flowchart TD
    E["Vào đỉnh, giá trị x, độ sâu d"] --> P["prev = last[x] hoặc -1"]
    P --> Q1{"prev > m1?"}
    Q1 -- "Có" --> U1["m2 = m1, m1 = prev"]
    Q1 -- "Không" --> Q2{"prev > m2?"}
    Q2 -- "Có" --> U2["m2 = prev"]
    Q2 -- "Không" --> K["Giữ nguyên"]
    U1 --> S["s = m2 + 1<br/>dài = dist[d] - dist[s], số đỉnh = d - s + 1"]
    U2 --> S
    K --> S
    S --> B["Cập nhật đáp án, last[x] = d"]
    B --> C["Đi xuống các con với (m1, m2)"]
    C --> R["Quay lui: khôi phục last[x], bỏ dist[d]"]
```

### Các bước giải

1. Dựng danh sách kề từ các cạnh.
2. DFS từ đỉnh 0 (dùng ngăn xếp tường minh để tránh tràn đệ quy), giữ `dist` theo độ sâu và `last[giá trị]`.
3. Khi vào một đỉnh: cập nhật `(m1, m2)` bằng `prev`, tính cửa sổ bắt đầu từ `m2 + 1`, cập nhật đáp án (dài hơn, hoặc bằng nhưng ít đỉnh hơn).
4. Ghi `last[x] = d`, đẩy các con kèm `(m1, m2)` mới; khi rời đỉnh thì khôi phục `last[x]` cũ và bỏ `dist[d]`.
5. Trả về `[độ dài lớn nhất, số đỉnh ít nhất]`; một đỉnh đơn cho `[0, 1]`.

### Độ phức tạp

- **Thời gian:** O(n): mỗi đỉnh vào và ra một lần, các thao tác bên trong O(1).
- **Bộ nhớ:** O(n) cho danh sách kề, ngăn xếp, `dist` và `last`.

### Sau bài này bạn nên biết

- Đường đi xuống trên cây = cửa sổ trượt trên mảng gốc-tới-đỉnh hiện tại.
- "Được phép một ngoại lệ" thường biến "max" thành "max thứ hai".
- Truyền trạng thái bất biến xuống theo DFS giúp quay lui miễn phí; chỉ phần dùng chung (như `last`, `dist`) mới phải khôi phục.
- Đáp án phụ (số đỉnh ít nhất) phải so sánh theo cặp: dài hơn thắng, bằng nhau thì ít đỉnh hơn thắng.

### Bài nâng cao gợi ý

- [3425. Longest Special Path](#p3425): phiên bản không cho giá trị nào lặp lại.
- [3. Longest Substring Without Repeating Characters](03-cua-so-truot.md#p0003): cửa sổ trượt không lặp trên chuỗi, nền tảng của cả hai bài.
- [1004. Max Consecutive Ones III](03-cua-so-truot.md#p1004): cửa sổ trượt với "tối đa k ngoại lệ".
- [1695. Maximum Erasure Value](03-cua-so-truot.md#p1695): cửa sổ trượt giá trị khác nhau với tổng lớn nhất.

### Bài liên quan (cùng tag)

- [3425. Longest Special Path](#p3425) (Array, Depth-First Search, Hash Table, Prefix Sum, Tree)
- [690. Employee Importance](14-do-thi-bfs-dfs.md#p0690) (Array, Depth-First Search, Hash Table, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Depth-First Search, Hash Table, Tree)
- [1932. Merge BSTs to Create Single BST](#p1932) (Array, Depth-First Search, Hash Table, Tree)
- [1993. Operations on Tree](15-thiet-ke-cau-truc-du-lieu.md#p1993) (Array, Depth-First Search, Hash Table, Tree)
- [2368. Reachable Nodes With Restrictions](14-do-thi-bfs-dfs.md#p2368) (Array, Depth-First Search, Hash Table, Tree)

---

## <a id="p3544"></a>3544. Subtree Inversion Sum

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/subtree-inversion-sum/) · [Lời giải 4 ngôn ngữ](../../hard/3544-subtree-inversion-sum/) · **[▶ Xem hoạt hình](../../hard/3544-subtree-inversion-sum/animation.html)**

### Bài toán hỏi gì

Cây gốc 0, mỗi đỉnh có một giá trị. "Đảo" một đỉnh là nhân mọi giá trị trong cây con của nó với -1. Có thể đảo một tập đỉnh tùy ý, miễn là hai đỉnh được đảo mà một đỉnh là tổ tiên của đỉnh kia thì phải cách nhau ít nhất `k` cạnh. Tìm tổng lớn nhất của cả cây.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `subtreeInversionSum(edges: int[][], nums: int[], k: int) → int`

```text
edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]
nums = [4, -8, -6, 3, 7, -2, 5]
k = 2
→ 27

edges = [[0, 1], [1, 2], [2, 3], [3, 4]]
nums = [-1, 3, -2, 4, -5]
k = 2
→ 9

edges = [[0, 1], [0, 2]], nums = [0, -1, -2], k = 3
→ 3
```

### Giải thích ví dụ

Đảo đỉnh 0 và ba đỉnh lá 3, 4, 6 (mỗi lá cách gốc đúng 2 cạnh nên hợp lệ). Giá trị các đỉnh 0, 1, 2, 5 đổi dấu thành `-4, 8, 6, 2`; ba lá 3, 4, 6 bị đảo hai lần nên giữ nguyên `3, 7, 5`. Tổng là `-4 + 8 + 6 + 2 + 3 + 7 + 5 = 27`.

### Giới hạn

- `2 ≤ n ≤ 5·10⁴`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i < n`
- `nums.length = n`
- `-5·10⁴ ≤ nums[i] ≤ 5·10⁴`
- `1 ≤ k ≤ 50`
- Dữ liệu đảm bảo `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** thử mọi tập đỉnh để đảo: 2^n, không khả thi.
- **Dấu cuối cùng của một đỉnh** là `(-1)^(số đỉnh được đảo trên đường từ gốc tới nó)`. Vậy với một đỉnh, chỉ **tính chẵn lẻ** của số lần đảo phía trên là quan trọng.
- **Có được đảo hay không** chỉ phụ thuộc vào khoảng cách tới **tổ tiên được đảo gần nhất**. Khoảng cách ≥ `k` thì coi như "đủ xa" (kể cả không có tổ tiên nào được đảo), nên ta chặn trên ở `k`.
- Hai con số nhỏ `(s, d)` tóm tắt toàn bộ ảnh hưởng từ phía trên. Khi đã cố định chúng, các cây con **độc lập** với nhau: đây là dấu hiệu của **DP trên cây**.
- `dp[u][s][d]` = tổng lớn nhất của cây con `u`. Hai lựa chọn: không đảo `u` (con nhận `(s, min(d+1, k))`), hoặc đảo `u` khi `d == k` (giá trị đổi dấu, con nhận `(1 - s, 1)`).
- Cây có thể là chuỗi dài 5·10^4 đỉnh, nên duyệt theo thứ tự BFS ngược thay vì đệ quy.

### Kiến thức cần có trước

- DP trên cây với trạng thái truyền từ cha xuống, ví dụ [337. House Robber III](#p0337).
- Duyệt cây không đệ quy: lấy thứ tự BFS rồi xử lý ngược để con xong trước cha.

### Ý tưởng và sơ đồ

Quyết định tại một đỉnh `u` với trạng thái `(s, d)`:

```mermaid
flowchart TD
    A["Đỉnh u, dấu từ trên s,<br/>cách tổ tiên được đảo d cạnh"] --> B["Không đảo u:<br/>giá trị theo dấu s<br/>mỗi con nhận (s, min(d+1, k))"]
    A --> Q{"d == k ?"}
    Q -- "Có" --> C["Đảo u:<br/>giá trị đổi dấu<br/>mỗi con nhận (1-s, 1)"]
    Q -- "Không" --> X["Không được đảo"]
    B --> M(["dp[u][s][d] = max hai lựa chọn"])
    C --> M
```

Ví dụ chuỗi `0 - 1 - 2 - 3 - 4` với giá trị `[-1, 3, -2, 4, -5]`, `k = 2`. Đảo một đỉnh làm đổi dấu **cả phần phía dưới**, nên "thấy âm thì đảo" không ổn:

```mermaid
flowchart TD
    S["Giá trị ban đầu: -1, 3, -2, 4, -5<br/>tổng -1"] --> A["Đảo đỉnh 0 rồi đỉnh 2<br/>(cách 2 cạnh, hợp lệ)"]
    A --> A1["1, -3, -2, 4, -5<br/>tổng -5: tệ hơn"]
    S --> B["Chỉ đảo đỉnh 4"]
    B --> B1["-1, 3, -2, 4, 5<br/>tổng 9: tốt nhất"]
```

Đảo đỉnh 0 làm số 3 thành âm, còn lần đảo ở đỉnh 2 lật ngược lại cả phần dưới nên -2 và -5 vẫn âm. DP so sánh mọi khả năng một cách có hệ thống thay vì đoán tay, và tìm ra 9.

### Các bước giải

1. Dựng danh sách kề, thứ tự BFS từ 0 và cha của mỗi đỉnh.
2. Duyệt đỉnh theo BFS ngược. Với `cs[s][d]` là tổng `dp` của các con (bằng 0 với lá), tính cho `d` từ 1 đến `k`: `dp[u][s][d] = val_s + cs[s][min(d+1, k)]`; nếu `d == k` thì so thêm với `-val_s + cs[1-s][1]`.
3. Cộng `dp[u]` vào tổng con của cha.
4. Trả về `dp[0][0][k]`.

### Độ phức tạp

- **Thời gian:** O(n · k).
- **Bộ nhớ:** O(n · k) trong trường hợp xấu nhất cho các mảng tổng con đang chờ.

### Sau bài này bạn nên biết

- Khi ảnh hưởng của tổ tiên lên một đỉnh tóm gọn được thành vài con số nhỏ (chẵn lẻ, khoảng cách bị chặn), hãy đưa chúng vào trạng thái DP.
- **Chặn trên khoảng cách ở k**: mọi khoảng cách ≥ k đều tương đương, giảm trạng thái từ độ sâu cây xuống k.
- Tổng có thể tới 2,5·10^9: cần số nguyên 64 bit trong C#.
- Cây lớn dạng chuỗi làm tràn ngăn xếp đệ quy; thứ tự BFS ngược là cách an toàn.

### Bài nâng cao gợi ý

- [337. House Robber III](#p0337): DP trên cây với ràng buộc giữa cha và con.
- [968. Binary Tree Cameras](#p0968): DP trên cây với trạng thái mô tả ảnh hưởng từ hàng xóm.
- [2920. Maximum Points After Collecting Coins From All Nodes](14-do-thi-bfs-dfs.md#p2920): trạng thái là số lần "giảm nửa" từ tổ tiên, bị chặn trên, rất giống bài này.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2003. Smallest Missing Genetic Value in Each Subtree](#p2003) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2538. Difference Between Maximum and Minimum Price Sum](#p2538) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2581. Count Number of Possible Root Nodes](#p2581) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2646. Minimize the Total Price of the Trips](14-do-thi-bfs-dfs.md#p2646) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846) (Array, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3553"></a>3553. Minimum Weighted Subgraph With the Required Paths II

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/) · [Lời giải 4 ngôn ngữ](../../hard/3553-minimum-weighted-subgraph-with-the-required-paths-ii/) · **[▶ Xem hoạt hình](../../hard/3553-minimum-weighted-subgraph-with-the-required-paths-ii/animation.html)**

### Bài toán hỏi gì

Cho một cây có trọng số trên cạnh và nhiều truy vấn, mỗi truy vấn gồm hai nguồn và một đích. Với mỗi truy vấn, tìm tổng trọng số nhỏ nhất của một phần cây liên thông nối được cả hai nguồn tới đích.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumWeight(edges: int[][], queries: int[][]) → int[]`

```text
edges = [[0, 1, 2], [1, 2, 3], [1, 3, 5], [1, 4, 4], [2, 5, 6]]
queries = [[2, 3, 4], [0, 2, 5]]
→ [12, 11]

edges = [[1, 0, 8], [0, 2, 7]], queries = [[0, 1, 2]]
→ [15]

edges = [[0, 1, 10000], [1, 2, 10000], [2, 3, 10000]]
queries = [[0, 3, 1], [3, 0, 2], [1, 2, 0]]
→ [30000, 30000, 20000]
```

### Giải thích ví dụ

Truy vấn `[2, 3, 4]`: cả ba đỉnh đều nối với đỉnh 1, nên cần các cạnh `1 - 2`, `1 - 3`, `1 - 4` với tổng `3 + 5 + 4 = 12`. Truy vấn `[0, 2, 5]`: đường từ 0 tới 5 đã đi qua đỉnh 2, nên chỉ cần đường này, tốn `2 + 3 + 6 = 11`.

### Giới hạn

- `3 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i].length = 3`
- `0 ≤ u_i, v_i < n`
- `1 ≤ w_i ≤ 10⁴`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[j].length = 3`
- `0 ≤ src1_j, src2_j, dest_j < n`
- `src1_j`, `src2_j` và `dest_j` đôi một khác nhau
- Dữ liệu đảm bảo `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** mỗi truy vấn DFS tìm đường đi rồi hợp các cạnh: O(n) mỗi truy vấn, O(n·q) tổng, quá chậm với 10^5 truy vấn.
- **Quan sát về cây:** giữa hai đỉnh của cây chỉ có **một** đường đi. Phần cây nhỏ nhất chứa ba đỉnh `a, b, c` là hợp các đường đi giữa chúng, có dạng chữ **Y** gặp nhau tại một điểm.
- **Câu hỏi mở khóa:** làm sao đo chữ Y mà không dựng nó? Cộng ba khoảng cách đôi một `d(a,b) + d(a,c) + d(b,c)`: mỗi nhánh của chữ Y xuất hiện trong đúng hai đường đi. Vậy tổng trọng số chữ Y bằng **nửa tổng ba khoảng cách**.
- Khoảng cách trong cây tính qua tổ tiên chung thấp nhất (LCA): `d(u,v) = dist[u] + dist[v] - 2·dist[lca(u,v)]`, với `dist` là khoảng cách có trọng số tới gốc.
- LCA bằng **nâng nhị phân** (binary lifting) trả lời mỗi truy vấn trong O(log n).

### Kiến thức cần có trước

- DFS/BFS trên cây, tính độ sâu và khoảng cách tới gốc.
- LCA bằng nâng nhị phân: bảng `up[k][v]` là tổ tiên thứ `2^k`.
- Bài LCA cơ bản: [236. Lowest Common Ancestor of a Binary Tree](#p0236).

### Ý tưởng và sơ đồ

Chữ Y với điểm gặp `m`: các nhánh `a–m`, `b–m`, `c–m`. Mỗi đường đi đôi một dùng hai nhánh:

```mermaid
flowchart TD
    A["a"] --- M(("m"))
    B["b"] --- M
    C["c (đích)"] --- M
    M -.- N["d(a,b) = am + bm<br/>d(a,c) = am + cm<br/>d(b,c) = bm + cm<br/>tổng = 2 × (am + bm + cm)"]
```

Ví dụ cạnh `[[0,1,2],[1,2,3],[1,3,5],[1,4,4],[2,5,6]]`, truy vấn `(2, 3, 4)`: `d(2,3) = 8`, `d(2,4) = 7`, `d(3,4) = 9`, tổng 24, đáp án 12.

Quy trình tính khoảng cách bằng LCA:

```mermaid
flowchart LR
    Q["Truy vấn (a, b, c)"] --> L["Tìm lca cho 3 cặp<br/>bằng nâng nhị phân"]
    L --> D["d(u,v) = dist[u] + dist[v] - 2·dist[lca]"]
    D --> R(["(d_ab + d_ac + d_bc) / 2"])
```

### Các bước giải

1. Dựng danh sách kề; DFS lặp từ gốc 0 để có cha, độ sâu, `dist`.
2. Dựng bảng nâng nhị phân `up[k][v] = up[k-1][up[k-1][v]]`.
3. Hàm `lca(a, b)`: nâng đỉnh sâu hơn lên cùng độ sâu, rồi cùng nâng hai đỉnh từ bước lớn xuống bước nhỏ.
4. Mỗi truy vấn: tính ba khoảng cách đôi một, trả về nửa tổng.

### Độ phức tạp

- **Thời gian:** O((n + q) log n): dựng bảng O(n log n), mỗi truy vấn ba lần LCA.
- **Bộ nhớ:** O(n log n) cho bảng nâng nhị phân.

### Sau bài này bạn nên biết

- Cây Steiner của ba đỉnh trong cây = nửa tổng ba khoảng cách đôi một.
- Công thức khoảng cách trên cây qua LCA là công cụ chuẩn cho truy vấn đường đi.
- Tổng ba khoảng cách có thể vượt 2^31 (tới khoảng 3·10^9): dùng `long` trong C#.
- DFS đệ quy trên cây 10^5 đỉnh dễ tràn ngăn xếp, nên dùng ngăn xếp tự quản lý.

### Bài nâng cao gợi ý

- [2203. Minimum Weighted Subgraph With the Required Paths](14-do-thi-bfs-dfs.md#p2203): phiên bản I trên đồ thị có hướng tổng quát, giải bằng ba lần Dijkstra.
- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483): luyện riêng kỹ thuật nâng nhị phân.
- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846): truy vấn đường đi trên cây kết hợp LCA và đếm theo tiền tố.
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559): cùng khung LCA, đếm tổ hợp trên đường đi.

### Bài liên quan (cùng tag)

- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [2920. Maximum Points After Collecting Coins From All Nodes](14-do-thi-bfs-dfs.md#p2920) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3575. Maximum Good Subtree Score](#p3575) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3585. Find Weighted Median Node in Tree](#p3585) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [4100. Minimum Cost Path With Even XOR Parity](#p4100) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3558"></a>3558. Number of Ways to Assign Edge Weights I

**Độ khó:** Trung bình · **Tag:** Math, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/number-of-ways-to-assign-edge-weights-i/) · [Lời giải 4 ngôn ngữ](../../medium/3558-number-of-ways-to-assign-edge-weights-i/) · **[▶ Xem hoạt hình](../../medium/3558-number-of-ways-to-assign-edge-weights-i/animation.html)**

### Bài toán hỏi gì

Một cây gốc tại đỉnh 1. Chọn một đỉnh sâu nhất; mỗi cạnh trên đường từ gốc tới đỉnh đó được gán trọng số 1 hoặc 2. Đếm số cách gán để tổng trọng số là **lẻ**, lấy modulo 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `assignEdgeWeights(edges: int[][]) → int`

```text
edges = [[1, 2]]
→ 1

edges = [[1, 2], [1, 3], [3, 4], [3, 5]]
→ 2

edges = [[2, 1], [3, 2], [4, 3], [5, 4], [6, 5]]
→ 16
```

### Giải thích ví dụ

Ở ví dụ thứ hai, đỉnh sâu nhất là 4 (hoặc 5), đường đi từ gốc gồm hai cạnh `1 - 3` và `3 - 4`. Tổng lẻ khi một cạnh nặng 1 và cạnh kia nặng 2, tức là `(1, 2)` hoặc `(2, 1)`, có `2` cách.

### Giới hạn

- `2 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i]`
- `1 ≤ u_i, v_i ≤ n`
- `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** thử mọi 2^d cách gán: vô vọng khi d lớn.
- **Rút gọn bài toán:** trọng số 2 không đổi tính chẵn lẻ, trọng số 1 thì đổi. Tổng lẻ khi và chỉ khi **số cạnh mang trọng số 1 là lẻ**.
- **Câu hỏi mở khóa:** có bao nhiêu xâu nhị phân độ dài `d` có số bit 1 lẻ? Gán tự do `d - 1` cạnh đầu, cạnh cuối cùng bị **ép** để chỉnh tính chẵn lẻ cho đúng. Vậy có đúng `2^(d-1)` cách (một nửa tổng số).
- Đáp án chỉ phụ thuộc độ sâu lớn nhất `d`, không phụ thuộc chọn đỉnh sâu nhất nào. Việc còn lại là BFS tìm `d` và lũy thừa nhanh.

### Kiến thức cần có trước

- BFS trên cây để tính độ sâu.
- Lũy thừa nhanh modulo (bình phương liên tiếp).
- Lập luận chẵn lẻ: một nửa số xâu nhị phân có tổng lẻ.

### Ý tưởng và sơ đồ

Lập luận "cạnh cuối bị ép":

```mermaid
flowchart LR
    F["d - 1 cạnh đầu<br/>gán tự do: 2^(d-1) cách"] --> P{"tổng hiện tại<br/>chẵn hay lẻ?"}
    P -- "chẵn" --> O["cạnh cuối = 1"]
    P -- "lẻ" --> T["cạnh cuối = 2"]
    O --> R(["tổng lẻ, đúng 1 lựa chọn"])
    T --> R
```

Ví dụ cạnh `[[1,2],[1,3],[3,4],[3,5]]`: độ sâu lớn nhất là 2 (đỉnh 4 hoặc 5), đáp án `2^1 = 2`: các cách (1,2) và (2,1).

```mermaid
flowchart TD
    N1(("1")) --> N2(("2"))
    N1 --> N3(("3"))
    N3 --> N4(("4"))
    N3 --> N5(("5"))
    N4 -.- D["độ sâu 2 → 2^(2-1) = 2"]
```

### Các bước giải

1. Dựng danh sách kề, BFS từ đỉnh 1 để lấy độ sâu lớn nhất `d`.
2. Tính `2^(d-1) mod 10^9 + 7` bằng lũy thừa nhanh và trả về.

### Độ phức tạp

- **Thời gian:** O(n) cho BFS, O(log n) cho lũy thừa.
- **Bộ nhớ:** O(n) cho danh sách kề và hàng đợi.

### Sau bài này bạn nên biết

- Khi chỉ quan tâm tính chẵn lẻ, hãy quy mọi thứ về modulo 2: trọng số 2 "vô hình".
- Mẹo "gán tự do tất cả trừ một, phần tử cuối bị ép" cho ngay công thức đếm đẹp.
- Trong JS, tích hai số gần 10^9 vượt 2^53; dùng `BigInt` (hoặc bảng lũy thừa dựng bằng nhân 2) để tránh sai số.

### Bài nâng cao gợi ý

- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559): cùng công thức nhưng cho đường đi giữa hai đỉnh bất kỳ, cần LCA.
- [1922. Count Good Numbers](05-toan-va-bit.md#p1922): đếm tổ hợp và lũy thừa nhanh modulo.
- [104. Maximum Depth of Binary Tree](#p0104): luyện tính độ sâu lớn nhất của cây.

### Bài liên quan (cùng tag)

- [1766. Tree of Coprimes](#p1766) (Depth-First Search, Math, Tree)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Depth-First Search, Math, Tree)
- [2440. Create Components With Same Value](14-do-thi-bfs-dfs.md#p2440) (Depth-First Search, Math, Tree)
- [2867. Count Valid Paths in a Tree](14-do-thi-bfs-dfs.md#p2867) (Depth-First Search, Math, Tree)
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559) (Depth-First Search, Math, Tree)
- [3715. Sum of Perfect Square Ancestors](#p3715) (Depth-First Search, Math, Tree)

---

## <a id="p3562"></a>3562. Maximum Profit from Trading Stocks with Discounts

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/) · [Lời giải 4 ngôn ngữ](../../hard/3562-maximum-profit-from-trading-stocks-with-discounts/) · **[▶ Xem hoạt hình](../../hard/3562-maximum-profit-from-trading-stocks-with-discounts/animation.html)**

### Bài toán hỏi gì

Nhân viên tạo thành một cây với CEO là gốc. Mỗi người có thể mua một cổ phiếu với giá hôm nay và bán với giá ngày mai; nếu **sếp trực tiếp** đã mua thì người đó được mua nửa giá (làm tròn xuống). Với tổng chi tiêu không quá `budget`, tìm lợi nhuận lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxProfit(n: int, present: int[], future: int[], hierarchy: int[][], budget: int) → int`

```text
n = 2
present = [1, 2]
future = [4, 3]
hierarchy = [[1, 2]]
budget = 3
→ 5

n = 2
present = [3, 4]
future = [5, 8]
hierarchy = [[1, 2]]
budget = 4
→ 4

n = 3
present = [4, 6, 8]
future = [7, 9, 11]
hierarchy = [[1, 2], [1, 3]]
budget = 10
→ 10
```

### Giải thích ví dụ

Nhân viên 1 mua giá `1`, bán giá `4`, lãi `3`. Vì sếp đã mua nên nhân viên 2 được mua nửa giá `2 / 2 = 1`, bán giá `3`, lãi `2`. Tổng chi `1 + 1 = 2` không vượt ngân sách 3, tổng lãi là `5`.

### Giới hạn

- `1 ≤ n ≤ 160`
- `present.length, future.length = n`
- `1 ≤ present[i], future[i] ≤ 50`
- `hierarchy.length = n - 1`
- `hierarchy[i] = [u_i, v_i]`
- `1 ≤ u_i, v_i ≤ n`
- `u_i ≠ v_i`
- `1 ≤ budget ≤ 160`
- Không có cạnh lặp lại
- Nhân viên 1 là sếp trực tiếp hoặc gián tiếp của mọi nhân viên
- Đồ thị đầu vào `hierarchy` được đảm bảo không có chu trình

### Cách nghĩ

- **Ngây thơ:** thử mọi tập người mua, 2^n với n tới 160: không thể.
- **Nhận dạng hai lớp:** (1) giới hạn ngân sách và chọn món → **cái túi** (knapsack); (2) cấu trúc cây và quan hệ cha con → **DP trên cây**. Ghép lại thành "knapsack trên cây".
- **Câu hỏi mở khóa:** quyết định của một nút ảnh hưởng tới ai? Chỉ tới **giá của các con trực tiếp**. Vậy trạng thái của một cây con chỉ cần thêm **một bit**: cha đã mua hay chưa. Với mỗi nút `u` và mỗi bit `p`, giữ bảng `dp[u][p][c]` = lợi nhuận lớn nhất trong cây con khi chi tiêu tối đa `c`.
- **Ghép các con:** các cây con độc lập, chỉ chia nhau ngân sách. Ghép hai bảng bằng phép "gộp cái túi": `res[c] = max(a[x] + b[c - x])`. Làm hai lần: một lần với bảng `p = 0` của các con (nếu `u` không mua), một lần với bảng `p = 1` (nếu `u` mua).
- Cuối cùng tại `u`: hoặc không mua (lấy bảng `ifSkip`), hoặc mua với giá đầy đủ hay nửa giá tùy `p`, cộng bảng `ifBuy` với ngân sách còn lại.
- Dùng nghĩa "chi tiêu **tối đa** c" và khởi tạo 0 (không mua ai) giúp bỏ được giá trị âm vô cực.

### Kiến thức cần có trước

- Cái túi 0/1 và phép gộp hai bảng cái túi.
- DP trên cây với trạng thái phụ thuộc cha: [337. House Robber III](#p0337).
- Duyệt hậu thứ tự (post-order) không đệ quy.

### Ý tưởng và sơ đồ

Trạng thái và luồng thông tin ở một nút:

```mermaid
flowchart TD
    C1["con v1: dp[v1][0], dp[v1][1]"] --> M0["ifSkip = gộp dp[v][0]<br/>(u không mua)"]
    C2["con v2: dp[v2][0], dp[v2][1]"] --> M0
    C1 --> M1["ifBuy = gộp dp[v][1]<br/>(u mua)"]
    C2 --> M1
    M0 --> U["dp[u][p][c] = max(<br/>ifSkip[c],<br/>ifBuy[c - cost_p] + future - cost_p)"]
    M1 --> U
```

Ví dụ `present = [5, 2, 3]`, `future = [8, 5, 6]`, chuỗi 1 → 2 → 3, ngân sách 7: mua cả ba với giá 5, 1, 1 (hai người sau được nửa giá), tổng 7, lợi nhuận 3 + 4 + 5 = 12.

```mermaid
flowchart LR
    A["NV1 mua giá 5<br/>lời 3"] --> B["NV2 nửa giá 1<br/>lời 4"] --> C["NV3 nửa giá 1<br/>lời 5"]
    C --> R(["chi 7, lời 12"])
```

### Các bước giải

1. Dựng danh sách con; lấy thứ tự hậu thứ tự bằng ngăn xếp.
2. Với mỗi nút `u` (từ lá lên): gộp bảng các con thành `ifSkip` (dùng `dp[v][0]`) và `ifBuy` (dùng `dp[v][1]`).
3. Với `p = 0, 1`: `cost` là giá đầy đủ hoặc nửa giá; `dp[u][p][c] = max(ifSkip[c], ifBuy[c - cost] + future[u] - cost)`.
4. Trả về `dp[gốc][0][budget]`.

### Độ phức tạp

- **Thời gian:** O(n · B²) với B là ngân sách: mỗi cạnh cha con gây hai lần gộp O(B²). Với n, B ≤ 160 là khoảng 8 triệu phép tính.
- **Bộ nhớ:** O(n · B).

### Sau bài này bạn nên biết

- Quyết định ở nút chỉ ảnh hưởng tới con trực tiếp → thêm một bit "cha đã chọn" vào trạng thái.
- Knapsack trên cây = gộp bảng các con bằng phép tích chập max-plus.
- Ngữ nghĩa "tối đa c" với khởi tạo 0 đơn giản hơn "đúng bằng c" với âm vô cực, khi không mua gì là hợp lệ.
- Đừng quên trường hợp mua có lời âm: DP tự bỏ qua vì so với nhánh không mua.

### Bài nâng cao gợi ý

- [337. House Robber III](#p0337): DP trên cây hai trạng thái cơ bản nhất.
- [2646. Minimize the Total Price of the Trips](14-do-thi-bfs-dfs.md#p2646): giảm nửa giá các nút không kề nhau trên cây, cùng ý tưởng trạng thái cha con.
- [968. Binary Tree Cameras](#p0968): trạng thái nút phụ thuộc lựa chọn của cha và con.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2003. Smallest Missing Genetic Value in Each Subtree](#p2003) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2538. Difference Between Maximum and Minimum Price Sum](#p2538) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2581. Count Number of Possible Root Nodes](#p2581) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2646. Minimize the Total Price of the Trips](14-do-thi-bfs-dfs.md#p2646) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846) (Array, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3575"></a>3575. Maximum Good Subtree Score

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search, Bitmask · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-good-subtree-score/) · [Lời giải 4 ngôn ngữ](../../hard/3575-maximum-good-subtree-score/) · **[▶ Xem hoạt hình](../../hard/3575-maximum-good-subtree-score/animation.html)**

### Bài toán hỏi gì

Cây có gốc, mỗi nút mang một giá trị. Với mỗi nút, chọn một tập nút trong cây con của nó sao cho khi viết các giá trị được chọn ra dạng thập phân thì **không chữ số nào xuất hiện hai lần** (tính gộp tất cả). Điểm của nút là tổng lớn nhất có thể. Trả về tổng điểm của mọi nút, lấy dư 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `goodSubtreeSum(vals: int[], par: int[]) → int`

```text
vals = [2, 3], par = [-1, 0]
→ 8

vals = [1, 5, 2], par = [-1, 0, 0]
→ 15

vals = [34, 1, 2], par = [-1, 0, 1]
→ 42
```

### Giải thích ví dụ

Nút 1 là lá nên điểm là `3`. Cây con của nút 0 gồm hai giá trị `2` và `3`, không trùng chữ số nên chọn được cả hai, điểm `5`. Tổng là `5 + 3 = 8`.

### Giới hạn

- `1 ≤ n = vals.length ≤ 500`
- `1 ≤ vals[i] ≤ 10⁹`
- `par.length = n`
- `par[0] = -1`
- `0 ≤ par[i] < n` với mọi `i` trong `[1, n - 1]`
- Dữ liệu đảm bảo mảng cha `par` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, thử mọi tập con của cây con: hàm mũ.
- **Quan sát 1:** một giá trị được mô tả hoàn toàn (về mặt ràng buộc) bởi **tập chữ số** của nó — một mask 10 bit. Giá trị có chữ số lặp trong chính nó thì không bao giờ chọn được. Hai giá trị dùng chung được khi và chỉ khi hai mask **rời nhau**.
- **Quan sát 2:** tổng số chữ số dùng được tối đa 10, nên không gian "đã dùng những chữ số nào" chỉ có 1024 khả năng — nhỏ, dù cây có 500 nút. Đây là gợi ý của **DP trên bitmask**.
- **Trạng thái:** với mỗi cây con, `best[mask]` = tổng lớn nhất của một lựa chọn hợp lệ dùng **đúng** tập chữ số `mask` (hoặc -1 nếu không đạt được).
- **Gộp hai phần rời nhau của cây** (nút và các cây con của nó): `res[a | b] = max(A[a] + B[b])` với `a & b = 0`. Liệt kê, với mỗi `a` đạt được, mọi tập con `b` của phần bù `~a`: tổng chi phí tối đa 3^10 ≈ 59 nghìn mỗi lần gộp, và nhỏ hơn nhiều khi một bên thưa (ta lặp trên bên thưa hơn).
- Điểm của nút = phần tử lớn nhất của bảng sau khi gộp. Mỗi nút đã có bảng, nên một lượt hậu thứ tự trả lời cho mọi nút cùng lúc.

### Kiến thức cần có trước

- Bitmask và liệt kê tập con: `s = (s - 1) & comp`.
- DP trên cây theo thứ tự hậu tố (con trước cha): [337. House Robber III](#p0337).
- Ý tưởng "các phần tử không được trùng ký tự": [1239. Maximum Length of a Concatenated String with Unique Characters](09-quay-lui.md#p1239).

### Ý tưởng và sơ đồ

Ví dụ `vals = [34, 1, 2]`, cây là đường `0 → 1 → 2`:

```mermaid
flowchart TD
    N2["Nút 2 (giá trị 2)<br/>bảng: {∅: 0, {2}: 2}<br/>điểm 2"] --> N1["Nút 1 (giá trị 1)<br/>gộp {∅:0, {1}:1} với con<br/>{∅:0, {1}:1, {2}:2, {1,2}:3}<br/>điểm 3"]
    N1 --> N0["Nút 0 (giá trị 34)<br/>mask {3,4} rời {1,2}<br/>có {1,2,3,4}: 37<br/>điểm 37"]
    N0 --> T(["Tổng = 37 + 3 + 2 = 42"])
```

Phép gộp hai bảng:

```mermaid
flowchart LR
    A["Bảng A (bên thưa hơn)"] --> L["Với mỗi a có A[a] ≥ 0"]
    L --> C["comp = 1023 xor a"]
    C --> S["Duyệt mọi tập con s của comp"]
    S --> Q{"B[s] ≥ 0 ?"}
    Q -- "Có" --> U["res[a or s] = max(res[a or s], A[a] + B[s])"]
    Q -- "Không" --> S
    U --> S
```

Vì `B[0] = 0` luôn đúng, lựa chọn "chỉ dùng phần của A" cũng được xét tự nhiên.

### Các bước giải

1. Lập danh sách con và thứ tự BFS từ gốc; xử lý ngược thứ tự đó để con luôn xong trước cha.
2. Với nút `u`: khởi tạo bảng `cur` với `cur[0] = 0`, và `cur[mask(vals[u])] = vals[u]` nếu giá trị không có chữ số lặp.
3. Gộp lần lượt bảng của từng con vào `cur`.
4. Cộng `max(cur)` vào tổng; giữ `cur` cho cha, giải phóng bảng của con.
5. Trả về tổng mod 10^9 + 7 (cộng bằng số 64 bit trước khi lấy dư).

### Độ phức tạp

- **Thời gian:** O(n · 3^10) trong trường hợp xấu nhất.
- **Bộ nhớ:** O(n · 2^10) nếu giữ mọi bảng; giải phóng bảng con sau khi gộp thì ít hơn nhiều.

### Sau bài này bạn nên biết

- Khi ràng buộc là "không dùng trùng tài nguyên" và tài nguyên ít (10 chữ số), mã hóa tài nguyên đã dùng bằng bitmask.
- Gộp hai tập lựa chọn độc lập với ràng buộc rời nhau là **tích chập tập con** kiểu max-cộng; liệt kê tập con của phần bù cho tổng 3^k.
- DP trên cây cho **mọi** nút cùng lúc: kết quả của nút cha xây từ kết quả của các con, không tính lại.
- Cẩn thận tràn số: tổng điểm vượt 2^31, và trong JS vượt 2^53 khi cộng dồn nhiều nút nên dùng BigInt cho tổng.

### Bài nâng cao gợi ý

- [1239. Maximum Length of a Concatenated String with Unique Characters](09-quay-lui.md#p1239): chọn các chuỗi có ký tự rời nhau, bitmask 26 bit.
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994): DP trên mask các thừa số nguyên tố, cũng là ràng buộc "rời nhau".
- [337. House Robber III](#p0337): khuôn mẫu DP trên cây cơ bản.

### Bài liên quan (cùng tag)

- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [2920. Maximum Points After Collecting Coins From All Nodes](14-do-thi-bfs-dfs.md#p2920) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3553. Minimum Weighted Subgraph With the Required Paths II](#p3553) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3585. Find Weighted Median Node in Tree](#p3585) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [4100. Minimum Cost Path With Even XOR Parity](#p4100) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3585"></a>3585. Find Weighted Median Node in Tree

**Độ khó:** Khó · **Tag:** Array, Binary Search, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/find-weighted-median-node-in-tree/) · [Lời giải 4 ngôn ngữ](../../hard/3585-find-weighted-median-node-in-tree/) · **[▶ Xem hoạt hình](../../hard/3585-find-weighted-median-node-in-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây có trọng số trên cạnh và nhiều truy vấn `(u, v)`. Với mỗi truy vấn, đi trên đường từ `u` đến `v` và tìm nút **đầu tiên** mà tổng trọng số đã đi từ `u` đạt ít nhất một nửa tổng trọng số của cả đường. Trả về nút đó cho từng truy vấn.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findMedian(n: int, edges: int[][], queries: int[][]) → int[]`

```text
n = 2, edges = [[0, 1, 7]], queries = [[1, 0], [0, 1]]
→ [0, 1]

n = 3
edges = [[0, 1, 2], [2, 0, 4]]
queries = [[0, 1], [2, 0], [1, 2]]
→ [1, 0, 2]

n = 5
edges = [[0, 1, 2], [0, 2, 5], [1, 3, 1], [2, 4, 3]]
queries = [[3, 4], [1, 2]]
→ [2, 2]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, xét truy vấn `[1, 2]`: đường đi `1 → 0 → 2` có tổng `2 + 4 = 6`, một nửa là 3. Tới nút 0 mới đi được 2, chưa đủ; tới nút 2 được 6 nên đáp án là `2`. Hai truy vấn còn lại chỉ có một cạnh nên đáp án là nút cuối.

### Giới hạn

- `2 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i, w_i]`
- `0 ≤ u_i, v_i < n`
- `1 ≤ w_i ≤ 10⁹`
- `1 ≤ queries.length ≤ 10⁵`
- `queries[j] = [u_j, v_j]`
- `0 ≤ u_j, v_j < n`
- Dữ liệu đảm bảo `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** với mỗi truy vấn, tìm đường đi bằng BFS/DFS rồi cộng dồn trọng số: O(n) mỗi truy vấn, O(n·q) tổng, quá chậm khi cả `n` và `q` tới 10^5.
- **Câu hỏi then chốt:** có cách nào biết "khoảng cách từ `u` tới một nút `x` trên đường" mà không phải đi bộ? Có: gốc hóa cây tại 0, lưu `dist[x]` là tổng trọng số từ gốc. Khi đó tổng trọng số đường `u → v` là `dist[u] + dist[v] - 2·dist[lca]`, và khoảng cách từ `u` tới bất kỳ nút nào trên đường cũng là hiệu các `dist`.
- **Tính đơn điệu:** đi dọc đường từ `u`, khoảng cách đã đi chỉ tăng. "Nút đầu tiên đạt một nửa" là một bài **tìm kiếm nhị phân trên đường đi**. Trên cây, công cụ tìm kiếm nhị phân theo tổ tiên chính là **binary lifting** (bảng `up[j][v]` = tổ tiên thứ `2^j`).
- **Chia hai nửa đường:** đường `u → v` gồm đoạn đi lên `u → lca` và đoạn đi xuống `lca → v`.
  - Nếu riêng đoạn đi lên đã đủ một nửa, đáp án nằm trên đoạn này. Từ `u` nhảy lên chừng nào tổ tiên vẫn **chưa đủ** một nửa; nút cuối cùng chưa đủ, đi thêm một bước lên cha, là đáp án.
  - Ngược lại, đáp án nằm trên đoạn đi xuống. Nhìn ngược từ `v`: càng lên gần `lca` thì khoảng cách từ `u` càng nhỏ. Từ `v` nhảy lên chừng nào tổ tiên (vẫn nằm dưới `lca`) còn **đủ** một nửa; điểm dừng là đáp án.
- Để tránh số lẻ `0.5`, so sánh `2·đã_đi >= tổng` thay vì `đã_đi >= tổng/2`.

### Kiến thức cần có trước

- Tổ tiên chung thấp nhất: [236. Lowest Common Ancestor of a Binary Tree](#p0236).
- Binary lifting: [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483).
- Khoảng cách trên cây qua độ sâu có trọng số: `dist(u, v) = dist[u] + dist[v] - 2·dist[lca]`.
- Tìm kiếm nhị phân "nút đầu tiên thỏa điều kiện đơn điệu".

### Ý tưởng và sơ đồ

Ví dụ cây 0–1 (2), 0–2 (5), 1–3 (1), 2–4 (3), truy vấn `(3, 4)`. Đường là `3 → 1 → 0 → 2 → 4`, tổng 11, một nửa là 5.5:

```mermaid
flowchart LR
    A["3<br/>đã đi 0"] -- "1" --> B["1<br/>đã đi 1"]
    B -- "2" --> C["0 = lca<br/>đã đi 3"]
    C -- "5" --> D["2<br/>đã đi 8 ≥ 5.5"]
    D -- "3" --> E["4<br/>đã đi 11"]
    D --> R(["Đáp án: 2"])
```

Đoạn đi lên `3 → 0` chỉ được 3 < 5.5, nên đáp án nằm trên đoạn đi xuống. Từ `v = 4` nhảy lên: nút 2 có "đã đi" 8, vẫn ≥ 5.5, nhảy được; tổ tiên tiếp theo là `lca` nên dừng. Đáp án 2.

Quyết định cho mỗi truy vấn:

```mermaid
flowchart TD
    Q["Truy vấn (u, v)"] --> S{"u == v ?"}
    S -- "Có" --> U(["Trả về u"])
    S -- "Không" --> L["c = lca(u, v)<br/>tổng = dist[u] + dist[v] - 2·dist[c]"]
    L --> H{"2·(dist[u] - dist[c]) ≥ tổng ?"}
    H -- "Có: đáp án trên đoạn u → c" --> A["Từ u nhảy lên khi tổ tiên<br/>vẫn chưa đủ một nửa"]
    A --> A2(["Trả về cha của điểm dừng"])
    H -- "Không: đáp án trên đoạn c → v" --> B["Từ v nhảy lên khi tổ tiên<br/>(sâu hơn c) vẫn đủ một nửa"]
    B --> B2(["Trả về điểm dừng"])
```

### Các bước giải

1. Dựng danh sách kề, DFS lặp từ gốc 0 để có `parent`, `depth` (số cạnh) và `dist` (tổng trọng số).
2. Dựng bảng `up[j][v]`, gốc trỏ về chính nó.
3. Với mỗi truy vấn: nếu `u == v` trả về `u`; ngược lại tìm `lca` và `tổng`.
4. Chọn nửa đường theo điều kiện trên rồi nhảy theo các lũy thừa 2 từ lớn đến nhỏ.

### Độ phức tạp

- **Thời gian:** O((n + q) log n): dựng bảng O(n log n), mỗi truy vấn vài lượt nhảy O(log n).
- **Bộ nhớ:** O(n log n) cho bảng nhảy.

### Sau bài này bạn nên biết

- Mọi đại lượng cộng dồn trên đường đi của cây đều quy về hiệu của "giá trị từ gốc" cộng với `lca`.
- Binary lifting không chỉ để tìm tổ tiên thứ k mà còn để **tìm kiếm nhị phân trên đường đi** với điều kiện đơn điệu.
- Khi đường đi gồm hai đoạn ngược chiều, hãy xử lý mỗi đoạn theo chiều mà điều kiện đơn điệu thuận tiện nhất.
- Trọng số tới 10^9 nhân với 10^5 cạnh vượt 32 bit: dùng `long` trong C#.

### Bài nâng cao gợi ý

- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846): truy vấn trên đường đi của cây, kết hợp LCA với đếm theo trọng số.
- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483): luyện nền tảng binary lifting.
- [2836. Maximize Value of Function in a Ball Passing Game](10-quy-hoach-dong.md#p2836): binary lifting trên đồ thị hàm, cộng dồn tổng theo bước nhảy.

### Bài liên quan (cùng tag)

- [1483. Kth Ancestor of a Tree Node](15-thiet-ke-cau-truc-du-lieu.md#p1483) (Binary Search, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [2920. Maximum Points After Collecting Coins From All Nodes](14-do-thi-bfs-dfs.md#p2920) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3553. Minimum Weighted Subgraph With the Required Paths II](#p3553) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3575. Maximum Good Subtree Score](#p3575) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3590"></a>3590. Kth Smallest Path XOR Sum

**Độ khó:** Khó · **Tag:** Array, Tree, Depth-First Search, Ordered Set · [Đề bài trên LeetCode](https://leetcode.com/problems/kth-smallest-path-xor-sum/) · [Lời giải 4 ngôn ngữ](../../hard/3590-kth-smallest-path-xor-sum/) · **[▶ Xem hoạt hình](../../hard/3590-kth-smallest-path-xor-sum/animation.html)**

### Bài toán hỏi gì

Cây có gốc 0, mỗi nút mang một giá trị; "XOR đường đi" của một nút là XOR các giá trị từ gốc xuống nút đó. Với mỗi truy vấn `(u, k)`, xét các XOR đường đi **khác nhau** của các nút trong cây con gốc `u` và trả về giá trị nhỏ thứ `k`, hoặc `-1` nếu không đủ `k` giá trị.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `kthSmallest(par: int[], vals: int[], queries: int[][]) → int[]`

```text
par = [-1, 0, 0], vals = [1, 1, 1], queries = [[0, 1], [0, 2], [0, 3]]
→ [0, 1, -1]

par = [-1, 0, 1]
vals = [5, 2, 7]
queries = [[0, 1], [1, 2], [1, 3], [2, 1]]
→ [0, 7, -1, 0]

par = [-1], vals = [9], queries = [[0, 1], [0, 2]]
→ [9, -1]
```

### Giải thích ví dụ

XOR đường đi của nút 0 là `1`, của nút 1 và nút 2 đều là `1 ^ 1 = 0`. Trong cây con gốc 0 chỉ có hai giá trị khác nhau là `0` và `1`, nên nhỏ thứ nhất là `0`, nhỏ thứ hai là `1`, còn thứ ba không có nên trả về `-1`.

### Giới hạn

- `1 ≤ n = vals.length ≤ 5·10⁴`
- `0 ≤ vals[i] ≤ 10⁵`
- `par.length = n`
- `par[0] = -1`
- `0 ≤ par[i] < n` với mọi `i` trong `[1, n - 1]`
- `1 ≤ queries.length ≤ 5·10⁴`
- `queries[j] = [u_j, k_j]`
- `0 ≤ u_j < n`
- `1 ≤ k_j ≤ n`
- Dữ liệu đảm bảo mảng cha `par` tạo thành một cây hợp lệ

### Cách nghĩ

- **XOR đường đi** tính một lượt từ trên xuống: `xr[con] = xr[cha] ^ vals[con]`. Phần này dễ.
- **Ngây thơ cho truy vấn:** với mỗi nút gom tập giá trị của cây con, sắp xếp, lấy phần tử thứ k: tổng O(n²) khi cây là một chuỗi dài.
- **Câu hỏi then chốt:** tập của nút cha gần như là hợp các tập của con. Có cách nào **tái sử dụng** tập của một con thay vì xây lại? Kỹ thuật **small-to-large (sack, DSU on tree)** trả lời: giữ lại tập của con **nặng** (cây con lớn nhất), chỉ thêm lại các con nhẹ. Mỗi nút chỉ bị thêm lại khi nó nằm trong một cây con nhẹ, mà mỗi lần như vậy kích thước cây chứa nó ít nhất gấp đôi, nên tổng số lần thêm là O(n log n).
- **Cấu trúc tập có thứ tự:** cần thêm, xóa và tìm phần tử nhỏ thứ k trong các giá trị **phân biệt**. Nén giá trị, giữ `cnt[giá trị]`, và cây Fenwick đánh dấu 1 cho giá trị có `cnt > 0`. Phần tử thứ k tìm bằng cách đi xuống cây Fenwick theo lũy thừa 2.
- **Chi tiết cài đặt:** thứ tự tiền thứ tự (preorder) làm mỗi cây con thành một đoạn liên tục, nên "thêm cả cây con" chỉ là một vòng lặp. Dùng ngăn xếp tường minh thay đệ quy để tránh tràn ngăn xếp với cây sâu.

### Kiến thức cần có trước

- Duyệt cây, kích thước cây con, preorder: [144. Binary Tree Preorder Traversal](#p0144).
- Cây Fenwick (BIT) và tìm phần tử thứ k: [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315).
- Ý tưởng gộp nhỏ vào lớn (union by size).

### Ý tưởng và sơ đồ

Thứ tự xử lý tại một nút `u` (con nhẹ trước, con nặng sau và được giữ lại):

```mermaid
flowchart TD
    A["Xử lý từng con nhẹ c<br/>(keep = false, xong thì xóa sạch)"] --> B["Xử lý con nặng h<br/>(keep = true, giữ tập)"]
    B --> C["Thêm lại mọi nút trong cây con nhẹ<br/>và chính u"]
    C --> D["Trả lời truy vấn (u, k)<br/>bằng tìm thứ k trên Fenwick"]
    D --> E{"u được gọi với keep?"}
    E -- "Có" --> F(["Giữ nguyên tập cho cha"])
    E -- "Không" --> G(["Xóa toàn bộ cây con u"])
```

Ví dụ `par = [-1, 0, 1]`, `vals = [5, 2, 7]`: XOR đường đi là nút 0: 5, nút 1: 5^2 = 7, nút 2: 7^7 = 0.

```mermaid
flowchart LR
    N0["Nút 0<br/>xr = 5"] --> N1["Nút 1<br/>xr = 7"] --> N2["Nút 2<br/>xr = 0"]
    N2 -. "cây con 2: {0}" .-> Q1(["(2, 1) → 0"])
    N1 -. "cây con 1: {0, 7}" .-> Q2(["(1, 2) → 7, (1, 3) → -1"])
    N0 -. "cây con 0: {0, 5, 7}" .-> Q3(["(0, 1) → 0"])
```

### Các bước giải

1. Dựng danh sách con; tính `xr`, preorder `order`, `tin`, kích thước và con nặng.
2. Nén các giá trị `xr`; chuẩn bị `cnt` và cây Fenwick.
3. Mô phỏng sack bằng ngăn xếp: mỗi nút có pha "đẩy các con" và pha "gộp + trả lời".
4. Truy vấn tại `u`: nếu số giá trị phân biệt < k trả `-1`, ngược lại đi xuống Fenwick tìm vị trí thứ k.

### Độ phức tạp

- **Thời gian:** O(n log² n + q log n): O(n log n) lần thêm/xóa, mỗi lần O(log n) trên Fenwick.
- **Bộ nhớ:** O(n + q).

### Sau bài này bạn nên biết

- **Small-to-large** là công cụ chuẩn cho "thống kê trên mọi cây con" khi gộp tập con tốn kém.
- Fenwick trên giá trị đã nén thay được cây cân bằng có thứ tự (order statistics) trong mọi ngôn ngữ.
- Đếm "phân biệt" bằng cách chỉ bật bit khi `cnt` từ 0 lên 1 và tắt khi về 0.
- Cây sâu 10^5 tầng: tránh đệ quy trong Python/JS.

### Bài nâng cao gợi ý

- [1519. Number of Nodes in the Sub-Tree With the Same Label](14-do-thi-bfs-dfs.md#p1519): thống kê trên cây con, bản dễ để làm quen.
- [2003. Smallest Missing Genetic Value in Each Subtree](#p2003): truy vấn trên tập giá trị của mọi cây con.
- [1938. Maximum Genetic Difference Query](16-cay-tien-to-trie.md#p1938): XOR trên đường đi gốc–nút kết hợp cấu trúc dữ liệu thêm/xóa khi duyệt cây.

### Bài liên quan (cùng tag)

- [690. Employee Importance](14-do-thi-bfs-dfs.md#p0690) (Array, Depth-First Search, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Depth-First Search, Tree)
- [1766. Tree of Coprimes](#p1766) (Array, Depth-First Search, Tree)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Tree)
- [1932. Merge BSTs to Create Single BST](#p1932) (Array, Depth-First Search, Tree)
- [1993. Operations on Tree](15-thiet-ke-cau-truc-du-lieu.md#p1993) (Array, Depth-First Search, Tree)

---

## <a id="p3593"></a>3593. Minimum Increments to Equalize Leaf Paths

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/) · [Lời giải 4 ngôn ngữ](../../medium/3593-minimum-increments-to-equalize-leaf-paths/) · **[▶ Xem hoạt hình](../../medium/3593-minimum-increments-to-equalize-leaf-paths/animation.html)**

### Bài toán hỏi gì

Cây gốc 0, mỗi nút có chi phí. Được tăng chi phí của một số nút (mỗi nút tăng bao nhiêu tùy ý) để mọi đường từ gốc tới lá có cùng tổng. Tìm số nút ít nhất phải thay đổi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minIncrease(n: int, edges: int[][], cost: int[]) → int`

```text
n = 3, edges = [[0, 1], [0, 2]], cost = [2, 1, 3]
→ 1

n = 3, edges = [[0, 1], [1, 2]], cost = [5, 1, 4]
→ 0

n = 5
edges = [[0, 4], [0, 1], [1, 2], [1, 3]]
cost = [3, 4, 1, 1, 7]
→ 1
```

### Giải thích ví dụ

Đường `0 → 1` có tổng `2 + 1 = 3`, đường `0 → 2` có tổng `2 + 3 = 5`. Tăng chi phí nút 1 thêm 2 thì cả hai đều bằng 5, nên chỉ cần thay đổi `1` nút.

### Giới hạn

- `2 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i < n`
- `cost.length = n`
- `1 ≤ cost[i] ≤ 10⁹`
- Dữ liệu đảm bảo `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Chỉ được tăng**, nên tổng chung không thể nhỏ hơn đường nặng nhất. Nhắm đúng giá trị nặng nhất là hợp lý nhất: nhắm cao hơn chỉ bắt thêm đường phải tăng.
- **Nhìn cục bộ tại một nút `v`:** gọi `best[x]` là tổng lớn nhất từ `x` xuống một lá. Mọi đường đi qua `v` chung phần từ gốc tới `v`, nên các cây con của `v` phải cân bằng với nhau ở mức `max best[con]`.
- **Một con nhẹ hơn cần bao nhiêu thay đổi?** Chỉ **một**: tăng chính chi phí của con đó thêm phần chênh, mọi đường bên dưới nó cùng được nâng. Bên trong cây con đó đã tự cân bằng (bài toán con), nên không cần sửa sâu hơn. Tăng ở các nút sâu hơn chỉ tốn nhiều lần thay đổi hơn.
- **Con đã nặng nhất** thì không cần đổi gì.
- Vậy đáp án là số nút (khác gốc) có `best` nhỏ hơn `best` lớn nhất giữa các anh em của nó. Đây là một bài **quy hoạch động trên cây theo hậu thứ tự**.

### Kiến thức cần có trước

- Duyệt cây từ danh sách cạnh, xác định cha bằng DFS/BFS lặp.
- Quy hoạch động trên cây: tính giá trị nút từ các con.
- Bài anh em trên cây nhị phân hoàn chỉnh: [2673. Make Costs of Paths Equal in a Binary Tree](#p2673).

### Ý tưởng và sơ đồ

Ví dụ cạnh `0–4, 0–1, 1–2, 1–3`, chi phí `[3, 4, 1, 1, 7]`:

```mermaid
flowchart TD
    N0["0: cost 3<br/>best = 3 + 7 = 10"] --> N1["1: cost 4<br/>best = 4 + 1 = 5"]
    N0 --> N4["4: cost 7, lá<br/>best = 7"]
    N1 --> N2["2: cost 1, lá<br/>best = 1"]
    N1 --> N3["3: cost 1, lá<br/>best = 1"]
    N1 -. "5 < 7: tăng nút 1 thêm 2" .-> C(["1 thay đổi"])
```

Nút 2 và 3 bằng nhau nên không đổi; nút 1 (5) nhẹ hơn anh em 4 (7) nên cần một lần tăng.

Quy tắc đếm tại mỗi nút:

```mermaid
flowchart LR
    A["Tính best của mọi con"] --> B["top = max best các con"]
    B --> C{"best[con] < top ?"}
    C -- "Có" --> D["Đếm +1<br/>(tăng chi phí của con)"]
    C -- "Không" --> E["Không đổi"]
```

### Các bước giải

1. Dựng danh sách kề, DFS lặp từ 0 để có thứ tự duyệt và cha.
2. Duyệt ngược thứ tự (con trước cha): `best[v] = cost[v] + top[v]`, cập nhật `top[cha]`.
3. Đếm các nút `v ≠ 0` có `best[v] < top[cha[v]]`.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Bài "cân bằng các đường gốc–lá" quy về so sánh giữa các anh em: mỗi con lệch chỉ cần sửa ở chính nó.
- Đặt thay đổi càng gần gốc càng ảnh hưởng nhiều đường, nên càng tiết kiệm số lần thay đổi.
- Tổng chi phí có thể tới 10^14: dùng `long` trong C#.
- Duyệt ngược thứ tự DFS thay cho đệ quy hậu thứ tự để tránh tràn ngăn xếp.

### Bài nâng cao gợi ý

- [2673. Make Costs of Paths Equal in a Binary Tree](#p2673): tối thiểu **tổng lượng tăng** thay vì số nút, cùng phép so sánh anh em.
- [124. Binary Tree Maximum Path Sum](#p0124): quy hoạch động trên cây với "đường xuống tốt nhất" từ mỗi nút.
- [1376. Time Needed to Inform All Employees](14-do-thi-bfs-dfs.md#p1376): tổng lớn nhất trên các đường gốc–lá.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2003. Smallest Missing Genetic Value in Each Subtree](#p2003) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2538. Difference Between Maximum and Minimum Price Sum](#p2538) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2581. Count Number of Possible Root Nodes](#p2581) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2646. Minimize the Total Price of the Trips](14-do-thi-bfs-dfs.md#p2646) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846) (Array, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3715"></a>3715. Sum of Perfect Square Ancestors

**Độ khó:** Khó · **Tag:** Array, Hash Table, Math, Tree, Depth-First Search, Counting, Number Theory · [Đề bài trên LeetCode](https://leetcode.com/problems/sum-of-perfect-square-ancestors/) · [Lời giải 4 ngôn ngữ](../../hard/3715-sum-of-perfect-square-ancestors/) · **[▶ Xem hoạt hình](../../hard/3715-sum-of-perfect-square-ancestors/animation.html)**

### Bài toán hỏi gì

Cho cây gốc 0, mỗi nút mang một giá trị. Với mỗi nút, đếm số tổ tiên của nó mà tích giá trị của tổ tiên và giá trị của nút là số chính phương; trả về tổng các số đếm đó trên mọi nút.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `sumOfAncestors(n: int, edges: int[][], nums: int[]) → int`

```text
n = 3, edges = [[0, 1], [1, 2]], nums = [2, 8, 2]
→ 3

n = 3, edges = [[0, 1], [0, 2]], nums = [1, 2, 4]
→ 1

n = 4, edges = [[0, 1], [0, 2], [1, 3]], nums = [1, 2, 9, 4]
→ 2
```

### Giải thích ví dụ

Cây là một đường thẳng 0, 1, 2 với giá trị 2, 8, 2. Nút 1 có tổ tiên 0 với `2 * 8 = 16`, là số chính phương, nên góp 1. Nút 2 có tổ tiên 1 với `8 * 2 = 16` và tổ tiên 0 với `2 * 2 = 4`, góp 2. Tổng là `0 + 1 + 2 = 3`.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i ≤ n - 1`
- `nums.length = n`
- `1 ≤ nums[i] ≤ 10⁵`
- Dữ liệu vào được tạo sao cho `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, đi ngược lên gốc và kiểm tra từng tích: O(n · độ sâu), tới O(n²) với cây dạng đường thẳng.
- **Câu hỏi số học:** khi nào `a · b` là số chính phương? Khi mọi số nguyên tố có số mũ chẵn trong tích. Viết mỗi số thành (số chính phương) × (**phần không chính phương**, ta gọi là **nhân lõi**): nhân lõi là tích các số nguyên tố có số mũ lẻ. Khi đó `a · b` chính phương **khi và chỉ khi `a` và `b` có cùng nhân lõi**.
- Bài toán biến thành: *mỗi nút có bao nhiêu tổ tiên cùng nhân lõi với nó?* Đây là bài đếm trên đường từ gốc.
- **DFS với bộ đếm đường đi:** trong lúc DFS, các tổ tiên của nút hiện tại chính là các nút đang "mở" trên ngăn xếp. Giữ `count[nhân lõi]` cho đường từ gốc tới nút hiện tại: khi vào nút, cộng `count[k]` vào đáp án rồi tăng `count[k]`; khi rời nút, giảm lại.
- **Tính nhân lõi nhanh:** sàng ước nguyên tố nhỏ nhất (SPF) tới `max(nums)`, rồi phân tích từng số trong O(log).
- **DFS lặp** vì cây có thể là đường thẳng dài 10^5, đệ quy dễ tràn ngăn xếp.

### Kiến thức cần có trước

- Phân tích thừa số nguyên tố bằng sàng ước nhỏ nhất; sàng Eratosthenes: [204. Count Primes](05-toan-va-bit.md#p0204).
- DFS trên cây với thao tác "vào/ra" để duy trì thông tin đường đi từ gốc.
- Bảng đếm và kỹ thuật cộng dồn khi duyệt.

### Ý tưởng và sơ đồ

Ví dụ cây `0 — 1 — 2` (đường thẳng), `nums = [2, 8, 2]`. Nhân lõi: `2 → 2`, `8 = 4·2 → 2`, `2 → 2`.

```mermaid
flowchart TD
    N0["Vào nút 0 (lõi 2)<br/>count[2] = 0, cộng 0<br/>count[2] → 1"] --> N1["Vào nút 1 (lõi 2)<br/>cộng 1<br/>count[2] → 2"]
    N1 --> N2["Vào nút 2 (lõi 2)<br/>cộng 2<br/>count[2] → 3"]
    N2 --> R(["Tổng 0 + 1 + 2 = 3"])
```

Chuyển bài toán từ số chính phương sang nhân lõi:

```mermaid
flowchart LR
    A["a = 12 = 4 · 3"] --> KA["lõi 3"]
    B["b = 75 = 25 · 3"] --> KB["lõi 3"]
    KA --> Q{"Cùng lõi ?"}
    KB --> Q
    Q -- "Có" --> S(["12 · 75 = 900 = 30²"])
```

Thao tác "ra" (giảm `count`) bảo đảm các nút ở nhánh anh em không bị tính như tổ tiên.

### Các bước giải

1. Sàng SPF tới `max(nums)`, tính nhân lõi của mỗi giá trị (nhân các số nguyên tố có số mũ lẻ).
2. Dựng danh sách kề từ các cạnh.
3. DFS lặp từ gốc với hai loại sự kiện: **vào** nút `u` thì `total += count[k]`, `count[k] += 1`, đẩy sự kiện **ra** và các con; **ra** thì `count[k] −= 1`.
4. Trả về `total` (kiểu 64 bit vì có thể vượt 2^31).

### Độ phức tạp

- **Thời gian:** O(M log log M + n log M), với M là giá trị lớn nhất.
- **Bộ nhớ:** O(M + n).

### Sau bài này bạn nên biết

- "Tích là số chính phương" ⇔ "cùng phần không chính phương": một phép biến đổi đưa bài số học về bài đếm bằng nhau.
- Đếm theo tổ tiên: DFS với bộ đếm cộng khi vào, trừ khi ra.
- Cây sâu 10^5: dùng DFS lặp với sự kiện vào/ra thay cho đệ quy.

### Bài nâng cao gợi ý

- [2862. Maximum Element-Sum of a Complete Subset of Indices](05-toan-va-bit.md#p2862): cũng nhóm các chỉ số theo phần không chính phương.
- [1519. Number of Nodes in the Sub-Tree With the Same Label](14-do-thi-bfs-dfs.md#p1519): đếm theo nhãn trên cây bằng DFS.
- [1026. Maximum Difference Between Node and Ancestor](#p1026): duy trì thông tin đường từ gốc trong DFS.

### Bài liên quan (cùng tag)

- [914. X of a Kind in a Deck of Cards](01-mang-va-bang-bam.md#p0914) (Array, Counting, Hash Table, Math, Number Theory)
- [1766. Tree of Coprimes](#p1766) (Array, Depth-First Search, Math, Number Theory, Tree)
- [1994. The Number of Good Subsets](05-toan-va-bit.md#p1994) (Array, Counting, Hash Table, Math, Number Theory)
- [2001. Number of Pairs of Interchangeable Rectangles](01-mang-va-bang-bam.md#p2001) (Array, Counting, Hash Table, Math, Number Theory)
- [2183. Count Array Pairs Divisible by K](05-toan-va-bit.md#p2183) (Array, Counting, Hash Table, Math, Number Theory)
- [2748. Number of Beautiful Pairs](01-mang-va-bang-bam.md#p2748) (Array, Counting, Hash Table, Math, Number Theory)

---

## <a id="p3772"></a>3772. Maximum Subgraph Score in a Tree

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/) · [Lời giải 4 ngôn ngữ](../../hard/3772-maximum-subgraph-score-in-a-tree/) · **[▶ Xem hoạt hình](../../hard/3772-maximum-subgraph-score-in-a-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây, mỗi đỉnh là "tốt" hoặc "xấu". Điểm của một tập đỉnh liên thông bằng số đỉnh tốt trừ số đỉnh xấu. Với **mỗi** đỉnh, tìm điểm lớn nhất của một tập liên thông có chứa đỉnh đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxSubgraphScore(n: int, edges: int[][], good: int[]) → int[]`

```text
n = 3, edges = [[0, 1], [1, 2]], good = [1, 0, 1]
→ [1, 1, 1]

n = 5
edges = [[1, 0], [1, 2], [1, 3], [3, 4]]
good = [0, 1, 0, 1, 1]
→ [2, 3, 2, 3, 3]

n = 2, edges = [[0, 1]], good = [0, 0]
→ [-1, -1]
```

### Giải thích ví dụ

Ở ví dụ thứ hai, tập `{1, 3, 4}` gồm ba đỉnh tốt nối liền nhau, được 3 điểm, và là tập tốt nhất cho cả ba đỉnh đó. Đỉnh 0 và đỉnh 2 đều xấu và kề đỉnh 1, nên khi ghép thêm vào tập này thì chỉ còn `3 - 1 = 2` điểm.

### Giới hạn

- `2 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [a_i, b_i]`
- `0 ≤ a_i, b_i < n`
- `good.length = n`
- `0 ≤ good[i] ≤ 1`
- Dữ liệu vào được tạo sao cho `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- Gán mỗi đỉnh giá trị `+1` (tốt) hoặc `-1` (xấu); điểm là tổng giá trị của tập.
- **Một đỉnh cố định làm gốc:** tập liên thông chứa gốc tốt nhất được dựng tham lam: gốc + với mỗi con, gắn thêm cây con của nó **nếu và chỉ nếu** phần tốt nhất trong đó dương. Đây là DP cây `down[u] = val[u] + Σ max(0, down[con])`.
- **Ngây thơ cho mọi đỉnh:** chạy lại DP với từng đỉnh làm gốc, O(n²). Quá chậm.
- **Câu hỏi mở khóa:** khi chuyển gốc từ `p` xuống con `c`, thứ gì thay đổi? Chỉ có một nhánh mới: "phần cây phía trên `c`", tức toàn bộ cây trừ cây con của `c`. Giá trị tốt nhất của nhánh đó (khi gắn vào `c` qua `p`) bằng `ans[p]` trừ đi phần `c` đã đóng góp cho `p`, tức `ans[p] - max(0, down[c])`.
- Vậy `ans[c] = down[c] + max(0, ans[p] - max(0, down[c]))`. Đây là kỹ thuật **đổi gốc (rerooting)**: một lượt từ dưới lên, một lượt từ trên xuống.

### Kiến thức cần có trước

- DFS trên cây, thứ tự cha trước con; làm bằng ngăn xếp tường minh để tránh tràn đệ quy.
- DP trên cây con (giống tổng đường đi lớn nhất): [124. Binary Tree Maximum Path Sum](#p0124).
- Ý tưởng "chỉ cộng phần dương" của Kadane: [53. Maximum Subarray](10-quy-hoach-dong.md#p0053).

### Ý tưởng và sơ đồ

Ví dụ: cạnh `0–1, 0–2, 2–3, 2–4, 4–5`, tốt = `[1, 0, 0, 1, 0, 1]` (giá trị `+1, -1, -1, +1, -1, +1`).

Lượt từ dưới lên (`down`):

```mermaid
flowchart TD
    N0["0: val +1<br/>down = 1 + 0 + 0 = 1"]
    N1["1: val -1<br/>down = -1"]
    N2["2: val -1<br/>down = -1 + 1 + 0 = 0"]
    N3["3: val +1<br/>down = 1"]
    N4["4: val -1<br/>down = -1 + 1 = 0"]
    N5["5: val +1<br/>down = 1"]
    N0 --> N1
    N0 --> N2
    N2 --> N3
    N2 --> N4
    N4 --> N5
```

Lượt từ trên xuống (`ans`), ví dụ với đỉnh 2 và 1:

```mermaid
flowchart LR
    A["ans[0] = down[0] = 1"] --> B["Đỉnh 2: phần ngoài = ans[0] - max(0, down[2]) = 1<br/>ans[2] = 0 + 1 = 1"]
    A --> C["Đỉnh 1: phần ngoài = 1 - 0 = 1<br/>ans[1] = -1 + 1 = 0"]
    B --> D["Đỉnh 4: phần ngoài = ans[2] - 0 = 1<br/>ans[4] = 0 + 1 = 1"]
```

Đỉnh 1 là đỉnh xấu nằm ở lá: tốt nhất là lấy nó cùng đỉnh 0 (tổng 0), tốt hơn lấy riêng nó (-1).

### Các bước giải

1. Dựng danh sách kề, chạy DFS bằng ngăn xếp từ đỉnh 0 để có thứ tự duyệt và mảng cha.
2. Duyệt ngược thứ tự: `down[u] = val[u]` cộng các `down[con]` dương.
3. `ans[0] = down[0]`; duyệt xuôi thứ tự: với mỗi `c` có cha `p`, `ans[c] = down[c] + max(0, ans[p] - max(0, down[c]))`.
4. Trả về `ans`.

### Độ phức tạp

- **Thời gian:** O(n): hai lượt qua cây.
- **Bộ nhớ:** O(n) cho danh sách kề và các mảng.

### Sau bài này bạn nên biết

- **Mẫu đổi gốc:** khi cần một đáp án DP cây "cho mọi gốc", tính `down` một lần rồi truyền phần "phía trên" từ cha xuống con, nhớ **trừ phần con đã đóng góp** để không đếm hai lần.
- "Chỉ gắn nhánh khi nó dương" là phiên bản cây của Kadane.
- Với `n` lớn, dùng thứ tự duyệt từ ngăn xếp thay vì đệ quy (đặc biệt trong JS và C#).

### Bài nâng cao gợi ý

- [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834): bài đổi gốc kinh điển, truyền tổng khoảng cách từ cha xuống con.
- [2581. Count Number of Possible Root Nodes](#p2581): đổi gốc để đếm số dự đoán đúng với mỗi gốc.
- [2858. Minimum Edge Reversals So Every Node Is Reachable](14-do-thi-bfs-dfs.md#p2858): đổi gốc trên cạnh có hướng.
- [124. Binary Tree Maximum Path Sum](#p0124): DP cây với "chỉ lấy nhánh dương", nền tảng của lượt từ dưới lên.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2003. Smallest Missing Genetic Value in Each Subtree](#p2003) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2538. Difference Between Maximum and Minimum Price Sum](#p2538) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2581. Count Number of Possible Root Nodes](#p2581) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2646. Minimize the Total Price of the Trips](14-do-thi-bfs-dfs.md#p2646) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846) (Array, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3786"></a>3786. Total Sum of Interaction Cost in Tree Groups

**Độ khó:** Khó · **Tag:** Array, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups/) · [Lời giải 4 ngôn ngữ](../../hard/3786-total-sum-of-interaction-cost-in-tree-groups/) · **[▶ Xem hoạt hình](../../hard/3786-total-sum-of-interaction-cost-in-tree-groups/animation.html)**

### Bài toán hỏi gì

Mỗi đỉnh của một cây được gán một nhãn nhóm. Với mọi cặp đỉnh khác nhau có cùng nhãn, lấy số cạnh trên đường đi giữa chúng; trả về tổng của tất cả các khoảng cách đó.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `interactionCosts(n: int, edges: int[][], group: int[]) → int`

```text
n = 3, edges = [[0, 1], [1, 2]], group = [1, 1, 1]
→ 4

n = 3, edges = [[0, 1], [1, 2]], group = [3, 2, 3]
→ 2

n = 4, edges = [[0, 1], [0, 2], [0, 3]], group = [1, 1, 4, 4]
→ 3
```

### Giải thích ví dụ

Cả ba đỉnh cùng nhóm 1 và nằm trên một đường thẳng. Khoảng cách các cặp là: 0 với 1 là 1, 1 với 2 là 1, 0 với 2 là 2, tổng bằng 4.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i ≤ n - 1`
- `group.length = n`
- `1 ≤ group[i] ≤ 20`
- Dữ liệu vào được tạo sao cho `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** BFS từ mỗi đỉnh để có khoảng cách tới mọi đỉnh khác, rồi cộng các cặp cùng nhóm: O(n²), quá chậm với n cỡ 10^5.
- **Đổi thứ tự cộng: thay vì cộng theo cặp, cộng theo cạnh.** Khoảng cách giữa `u` và `v` chính là số cạnh nằm trên đường đi của chúng. Vậy tổng mọi khoảng cách = tổng, trên mọi cạnh, của *số cặp có đường đi đi qua cạnh đó*.
- Một cạnh của cây chia cây thành hai phần. Cặp `(u, v)` đi qua cạnh khi và chỉ khi `u`, `v` nằm ở hai phía. Nếu cây con phía dưới chứa `c` đỉnh của nhóm `x` và cả cây có `total[x]` đỉnh nhóm `x`, thì số cặp nhóm `x` đi qua cạnh là `c · (total[x] - c)`.
- Vậy ta chỉ cần biết **mỗi cây con chứa bao nhiêu đỉnh của từng nhóm**. Đó là phép cộng dồn từ dưới lên (post-order DFS).
- Số nhóm khác nhau nhỏ (đề giới hạn nhãn trong một khoảng nhỏ), nên mỗi đỉnh giữ một mảng đếm cỡ `g` là chấp nhận được. Ta nén nhãn về `0..g-1` để mảng gọn.

### Kiến thức cần có trước

- Duyệt cây bằng DFS, thứ tự hậu tự (con trước cha), và cách viết DFS bằng ngăn xếp để tránh tràn đệ quy.
- Kỹ thuật "đóng góp của cạnh": [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834).
- Đếm cặp `c · (total - c)` khi chia tập thành hai phần.

### Ý tưởng và sơ đồ

Cây đường thẳng `0 - 1 - 2`, nhãn `[1, 1, 1]`, `total[1] = 3`:

```mermaid
flowchart TD
    E1["Cạnh 1-2: cây con của 2 có c = 1<br/>đóng góp 1 · (3 - 1) = 2"] --> SUM["Tổng = 2 + 2 = 4"]
    E0["Cạnh 0-1: cây con của 1 có c = 2<br/>đóng góp 2 · (3 - 2) = 2"] --> SUM
    SUM --> CHK(["Kiểm tra: d(0,1) + d(1,2) + d(0,2) = 1 + 1 + 2 = 4"])
```

Luồng xử lý một đỉnh `v` khi đi ngược thứ tự DFS:

```mermaid
flowchart LR
    A["Đỉnh v đã gom đủ đếm của các con"] --> B["Với mỗi nhóm x có c = cnt[v][x] > 0"]
    B --> C["answer += c · (total[x] - c)"]
    C --> D["cnt[cha của v][x] += c"]
    D --> E(["Sang đỉnh trước đó trong thứ tự DFS"])
```

Vì ta đi thứ tự DFS từ cuối lên đầu, mọi con đều được xử lý trước cha, nên khi tới `v` thì `cnt[v]` đã đầy đủ.

### Các bước giải

1. Nén nhãn nhóm, đếm `total[x]`.
2. Lập danh sách kề, chạy DFS lặp từ đỉnh 0 để có thứ tự duyệt và mảng cha.
3. Khởi tạo `cnt[u][nhãn của u] = 1`.
4. Duyệt thứ tự DFS từ cuối về (bỏ gốc): với đỉnh `v` và cha `p`, cộng `c · (total[x] - c)` cho từng nhóm rồi dồn `cnt[v]` vào `cnt[p]`.
5. Trả về tổng (64-bit).

### Độ phức tạp

- **Thời gian:** O(n · g) với `g` là số nhóm khác nhau.
- **Bộ nhớ:** O(n · g) cho các mảng đếm theo cây con.

### Sau bài này bạn nên biết

- "Tổng khoảng cách trên cây" gần như luôn được giải bằng **đóng góp của từng cạnh**: `(số đỉnh một phía) × (số đỉnh phía kia)`.
- Khi có thêm điều kiện "cùng nhóm", chỉ cần tách phép đếm theo nhóm; số nhóm nhỏ thì mảng đếm theo nhóm là đủ.
- Cây có thể là một đường thẳng dài 10^5: tránh đệ quy sâu, dùng ngăn xếp hoặc thứ tự BFS.
- Kết quả có thể vượt 2^31, cần kiểu 64-bit.

### Bài nâng cao gợi ý

- [834. Sum of Distances in Tree](14-do-thi-bfs-dfs.md#p0834): tổng khoảng cách từ mỗi đỉnh tới mọi đỉnh, dùng đóng góp cạnh và đổi gốc (rerooting).
- [2477. Minimum Fuel Cost to Report to the Capital](14-do-thi-bfs-dfs.md#p2477): số lượt đi qua mỗi cạnh phụ thuộc kích thước cây con.
- [979. Distribute Coins in Binary Tree](#p0979): lượng xu chảy qua mỗi cạnh tính từ cây con, cùng tư duy cộng theo cạnh.

### Bài liên quan (cùng tag)

- [690. Employee Importance](14-do-thi-bfs-dfs.md#p0690) (Array, Depth-First Search, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Depth-First Search, Tree)
- [1766. Tree of Coprimes](#p1766) (Array, Depth-First Search, Tree)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Tree)
- [1932. Merge BSTs to Create Single BST](#p1932) (Array, Depth-First Search, Tree)
- [1993. Operations on Tree](15-thiet-ke-cau-truc-du-lieu.md#p1993) (Array, Depth-First Search, Tree)

---

## <a id="p3812"></a>3812. Minimum Edge Toggles on a Tree

**Độ khó:** Khó · **Tag:** Tree, Depth-First Search, Graph Theory, Topological Sort, Sorting · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-edge-toggles-on-a-tree/) · [Lời giải 4 ngôn ngữ](../../hard/3812-minimum-edge-toggles-on-a-tree/) · **[▶ Xem hoạt hình](../../hard/3812-minimum-edge-toggles-on-a-tree/animation.html)**

### Bài toán hỏi gì

Mỗi nút của một cây có màu 0 hoặc 1. Bật một cạnh sẽ lật màu cả hai đầu của cạnh đó. Tìm danh sách ngắn nhất các chỉ số cạnh (xếp tăng dần) biến màu ban đầu thành màu đích, hoặc trả về `[-1]` nếu không thể.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minimumFlips(n: int, edges: int[][], start: string, target: string) → int[]`

```text
n = 3, edges = [[0, 1], [1, 2]], start = "010", target = "100"
→ [0]

n = 7
edges = [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [1, 6]]
start = "0011000"
target = "0010001"
→ [1, 2, 5]

n = 2, edges = [[0, 1]], start = "00", target = "01"
→ [-1]
```

### Giải thích ví dụ

Màu ban đầu là `010`, màu đích là `100`, khác nhau ở nút 0 và nút 1. Cạnh 0 nối đúng hai nút này, bật nó là lật cả hai, nên đáp án là `[0]`.

### Giới hạn

- `2 ≤ n = start.length = target.length ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [a_i, b_i]`
- `0 ≤ a_i, b_i < n`
- `start[i]` là `'0'` hoặc `'1'`
- `target[i]` là `'0'` hoặc `'1'`
- Dữ liệu vào được tạo sao cho `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** BFS trên 2ⁿ trạng thái màu, hoặc thử mọi tập cạnh: chỉ khả thi với cây vài nút.
- **Thứ tự và lặp lại không quan trọng:** các lần lật giao hoán, và bật một cạnh hai lần thì triệt tiêu. Vậy lời giải ngắn nhất dùng mỗi cạnh tối đa một lần: ta đi tìm một **tập** cạnh. Nút `v` có màu đúng khi số cạnh được chọn chạm vào nó có tính chẵn lẻ bằng `need[v] = start[v] xor target[v]`.
- **Khi nào không thể?** Mỗi lần bật đổi màu đúng hai nút, nên số nút đang sai màu thay đổi một lượng chẵn. Nếu số nút có `need = 1` là lẻ thì không bao giờ về 0: trả `[-1]`.
- **Câu hỏi then chốt:** trên cây, có bao nhiêu tập cạnh thỏa? Xét một **lá**: nó chỉ có một cạnh, nên cạnh đó *bắt buộc* được chọn khi và chỉ khi lá cần lật. Quyết định xong, ta "gỡ" lá ra và cập nhật nhu cầu của nút cha; cây nhỏ đi và lặp lại. Mọi lựa chọn đều bị ép, nên tập cạnh là **duy nhất**, và vì thế cũng là nhỏ nhất. Không cần tối ưu gì cả, chỉ cần tìm đúng tập đó.
- Cài đặt "gỡ lá dần" chính là duyệt các nút theo thứ tự **con trước cha** (hậu thứ tự, hoặc tiền thứ tự đảo ngược) từ gốc 0.

### Kiến thức cần có trước

- Biểu diễn cây bằng danh sách kề, DFS lặp (không đệ quy để tránh tràn ngăn xếp với n = 10⁵).
- Tính chẵn lẻ và XOR.
- Mẫu "xử lý từ lá lên gốc, đẩy phần dư lên cha": [979. Distribute Coins in Binary Tree](#p0979).

### Ý tưởng và sơ đồ

Ví dụ 2 của đề: cạnh 0..5 là `0-1, 1-2, 2-3, 3-4, 3-5, 1-6`, nút cần lật là 3 và 6 (`need` = 0001001). Gốc 0, xử lý con trước cha:

```mermaid
flowchart TD
    N4["Nút 4: need 0, bỏ qua"] --> N5["Nút 5: need 0, bỏ qua"]
    N5 --> N3["Nút 3: need 1<br/>chọn cạnh 2 (3-2), need[2] = 1"]
    N3 --> N2["Nút 2: need 1<br/>chọn cạnh 1 (2-1), need[1] = 1"]
    N2 --> N6["Nút 6: need 1<br/>chọn cạnh 5 (6-1), need[1] = 0"]
    N6 --> N1["Nút 1: need 0, bỏ qua"]
    N1 --> R(["Gốc 0: need 0, xong<br/>kết quả [1, 2, 5]"])
```

Quy tắc tại mỗi nút không phải gốc:

```mermaid
flowchart LR
    U["Nút u (mọi con đã xử lý)"] --> Q{"need[u] = 1?"}
    Q -- "Có" --> P["Chọn cạnh (u, cha)<br/>need[cha] ^= 1"]
    Q -- "Không" --> S["Không chọn cạnh lên cha"]
```

Tại gốc, phần nhu cầu còn lại bằng tính chẵn lẻ của tổng ban đầu, đã kiểm tra là chẵn, nên gốc luôn đúng màu.

### Các bước giải

1. Tính `need[v]`; nếu tổng lẻ, trả `[-1]`.
2. Dựng danh sách kề kèm chỉ số cạnh; DFS lặp từ nút 0 để ghi cha, cạnh lên cha và thứ tự thăm.
3. Duyệt thứ tự thăm từ cuối về đầu (con trước cha). Với nút `u` khác gốc có `need[u] = 1`: chọn cạnh lên cha, lật `need[cha]`.
4. Sắp xếp các chỉ số cạnh đã chọn và trả về (danh sách rỗng nếu không cần bật gì).

### Độ phức tạp

- **Thời gian:** O(n log n) do sắp xếp kết quả; phần duyệt cây là O(n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Bài "lật/bật" thường quy về đại số chẵn lẻ: thứ tự không quan trọng, mỗi thao tác dùng tối đa một lần.
- Trên cây, ràng buộc tại lá ép quyết định cho cạnh duy nhất của nó; gỡ lá dần cho lời giải tham lam đúng và thường là duy nhất.
- Kiểm tra bất biến (tổng chẵn lẻ) trước để phát hiện trường hợp vô nghiệm.
- Với cây sâu tới 10⁵ nút, dùng ngăn xếp tường minh thay cho đệ quy.

### Bài nâng cao gợi ý

- [979. Distribute Coins in Binary Tree](#p0979): đẩy phần thừa/thiếu từ lá lên gốc, đếm số lần qua mỗi cạnh.
- [968. Binary Tree Cameras](#p0968): tham lam từ lá lên với trạng thái tại mỗi nút.
- [2440. Create Components With Same Value](14-do-thi-bfs-dfs.md#p2440): cắt cạnh dựa trên tổng cây con tính từ lá lên.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Depth-First Search, Graph Theory, Topological Sort, Tree)
- [2246. Longest Path With Different Adjacent Characters](#p2246) (Depth-First Search, Graph Theory, Topological Sort, Tree)
- [207. Course Schedule](14-do-thi-bfs-dfs.md#p0207) (Depth-First Search, Graph Theory, Topological Sort)
- [210. Course Schedule II](14-do-thi-bfs-dfs.md#p0210) (Depth-First Search, Graph Theory, Topological Sort)
- [310. Minimum Height Trees](14-do-thi-bfs-dfs.md#p0310) (Depth-First Search, Graph Theory, Topological Sort)
- [329. Longest Increasing Path in a Matrix](14-do-thi-bfs-dfs.md#p0329) (Depth-First Search, Graph Theory, Topological Sort)

---

## <a id="p3820"></a>3820. Pythagorean Distance Nodes in a Tree

**Độ khó:** Trung bình · **Tag:** Tree, Breadth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/pythagorean-distance-nodes-in-a-tree/) · [Lời giải 4 ngôn ngữ](../../medium/3820-pythagorean-distance-nodes-in-a-tree/) · **[▶ Xem hoạt hình](../../medium/3820-pythagorean-distance-nodes-in-a-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây và ba đỉnh đánh dấu phân biệt `x`, `y`, `z`. Một đỉnh được gọi là đặc biệt nếu ba khoảng cách từ nó tới ba đỉnh đánh dấu, sau khi sắp xếp tăng dần thành `a ≤ b ≤ c`, thỏa `a² + b² = c²`. Đếm số đỉnh đặc biệt.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `specialNodes(n: int, edges: int[][], x: int, y: int, z: int) → int`

```text
n = 4, edges = [[0, 1], [0, 2], [0, 3]], x = 1, y = 2, z = 3
→ 3

n = 4, edges = [[0, 1], [1, 2], [2, 3]], x = 0, y = 3, z = 2
→ 0

n = 4, edges = [[0, 1], [1, 2], [1, 3]], x = 1, y = 3, z = 0
→ 1
```

### Giải thích ví dụ

Ba đỉnh đánh dấu 1, 2, 3 đều nối với đỉnh 0. Từ đỉnh 1, các khoảng cách là 0, 2, 2 và `0 + 4 = 4` nên đỉnh 1 đặc biệt; đỉnh 2 và 3 cũng vậy. Đỉnh 0 có khoảng cách 1, 1, 1 mà `1 + 1` khác 1 nên không tính. Đáp án là 3.

### Giới hạn

- `4 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i, x, y, z ≤ n - 1`
- `x`, `y` và `z` đôi một khác nhau
- Dữ liệu vào được tạo sao cho `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** với mỗi đỉnh `u`, chạy BFS để tính ba khoảng cách. Đó là n lần BFS, O(n²), quá chậm với n = 10^5.
- **Đảo chiều câu hỏi:** thay vì "từ mỗi `u` đi tìm `x`", hãy hỏi "từ `x` đi tới mọi `u`". Khoảng cách là đối xứng, nên **một** BFS từ `x` cho ngay `dist(u, x)` của mọi `u`. Ba nguồn, ba lần BFS, là đủ dữ liệu cho mọi đỉnh.
- Phần còn lại chỉ là kiểm tra điều kiện Pythagore cho từng đỉnh: sắp xếp ba số rồi so sánh bình phương.
- Lưu ý: khoảng cách có thể bằng 0 (chính `u` là một đỉnh đánh dấu). Khi đó điều kiện thành `b = c`, nên đỉnh đánh dấu đặc biệt khi nó cách đều hai đỉnh còn lại.
- Bình phương tới 10^10, vượt `int` 32-bit: dùng số 64-bit trong C#.

### Kiến thức cần có trước

- BFS trên đồ thị không trọng số cho khoảng cách ngắn nhất từ một nguồn.
- Biểu diễn cây bằng danh sách kề từ danh sách cạnh.
- Tính đối xứng của khoảng cách trong đồ thị vô hướng.

### Ý tưởng và sơ đồ

Sơ đồ tổng thể: ba BFS độc lập rồi một lượt kiểm tra.

```mermaid
flowchart LR
    E["Danh sách cạnh"] --> G["Danh sách kề"]
    G --> BX["BFS từ x → dx[]"]
    G --> BY["BFS từ y → dy[]"]
    G --> BZ["BFS từ z → dz[]"]
    BX --> C["Với mỗi u:<br/>sắp xếp (dx, dy, dz)<br/>kiểm tra a² + b² = c²"]
    BY --> C
    BZ --> C
    C --> R(["Số đỉnh đặc biệt"])
```

Ví dụ cây hình sao tâm 0 với ba lá 1, 2, 3 và `x, y, z = 1, 2, 3`:

```mermaid
flowchart TD
    N0["Đỉnh 0: (1, 1, 1)<br/>1 + 1 ≠ 1 → không"]
    N1["Đỉnh 1: (0, 2, 2)<br/>0 + 4 = 4 → có"]
    N2["Đỉnh 2: (2, 0, 2) → (0, 2, 2) → có"]
    N3["Đỉnh 3: (2, 2, 0) → (0, 2, 2) → có"]
    N0 --> T(["Tổng: 3"])
    N1 --> T
    N2 --> T
    N3 --> T
```

### Các bước giải

1. Dựng danh sách kề từ `edges`.
2. Viết hàm BFS trả về mảng khoảng cách từ một nguồn.
3. Gọi BFS từ `x`, `y`, `z`.
4. Với mỗi đỉnh, sắp xếp ba khoảng cách và đếm nếu `a·a + b·b == c·c`.

### Độ phức tạp

- **Thời gian:** O(n), ba BFS và kiểm tra hằng số cho mỗi đỉnh.
- **Bộ nhớ:** O(n) cho danh sách kề và ba mảng khoảng cách.

### Sau bài này bạn nên biết

- "Khoảng cách từ mọi đỉnh tới một vài đỉnh cố định" = **BFS ngược từ các đỉnh cố định**. Số BFS bằng số đỉnh cố định, không phải số đỉnh truy vấn.
- Sắp xếp ba giá trị trước khi so sánh giúp không phải xét 3! hoán vị.
- Cảnh giác tràn số khi bình phương khoảng cách.

### Bài nâng cao gợi ý

- [2203. Minimum Weighted Subgraph With the Required Paths](14-do-thi-bfs-dfs.md#p2203): chạy Dijkstra từ ba nguồn (một lần trên đồ thị đảo chiều) rồi kết hợp tại mỗi đỉnh.
- [863. All Nodes Distance K in Binary Tree](#p0863): BFS từ một đỉnh trong cây để lấy các đỉnh ở khoảng cách cho trước.
- [310. Minimum Height Trees](14-do-thi-bfs-dfs.md#p0310): suy luận về khoảng cách trong cây để tìm tâm.

### Bài liên quan (cùng tag)

- [100. Same Tree](#p0100) (Breadth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Breadth-First Search, Tree)
- [102. Binary Tree Level Order Traversal](#p0102) (Breadth-First Search, Tree)
- [103. Binary Tree Zigzag Level Order Traversal](#p0103) (Breadth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Breadth-First Search, Tree)
- [107. Binary Tree Level Order Traversal II](#p0107) (Breadth-First Search, Tree)

---

## <a id="p3841"></a>3841. Palindromic Path Queries in a Tree

**Độ khó:** Khó · **Tag:** Array, String, Divide and Conquer, Bit Manipulation, Tree, Depth-First Search, Binary Indexed Tree, Segment Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/palindromic-path-queries-in-a-tree/) · [Lời giải 4 ngôn ngữ](../../hard/3841-palindromic-path-queries-in-a-tree/) · **[▶ Xem hoạt hình](../../hard/3841-palindromic-path-queries-in-a-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây, mỗi đỉnh mang một chữ cái thường. Lần lượt xử lý các lệnh: hoặc đổi chữ của một đỉnh, hoặc hỏi các chữ trên đường đi duy nhất giữa hai đỉnh có thể sắp xếp lại thành một xâu đối xứng hay không. Trả về danh sách câu trả lời cho các câu hỏi.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `palindromePath(n: int, edges: int[][], s: string, queries: string[]) → bool[]`

```text
n = 3
edges = [[0, 1], [1, 2]]
s = "aac"
queries = ["query 0 2", "update 1 b", "query 0 2"]
→ [true, false]

n = 4
edges = [[0, 1], [0, 2], [0, 3]]
s = "abca"
queries = ["query 1 2", "update 0 b", "query 2 3", "update 3 a", "query 1 3"]
→ [false, false, true]

n = 1
edges = []
s = "z"
queries = ["query 0 0", "update 0 a", "query 0 0"]
→ [true, true]
```

### Giải thích ví dụ

Đường từ 0 đến 2 đi qua các chữ `a, a, c`, xếp lại được thành `"aca"` nên trả về `true`. Sau khi đổi chữ của đỉnh 1 thành `b`, các chữ là `a, b, c` đều khác nhau, không thể tạo chuỗi đối xứng, nên trả về `false`.

### Giới hạn

- `1 ≤ n = s.length ≤ 5·10⁴`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i ≤ n - 1`
- `s` chỉ gồm chữ cái tiếng Anh viết thường
- Dữ liệu vào được tạo sao cho `edges` tạo thành một cây hợp lệ
- `1 ≤ queries.length ≤ 5·10⁴`
- `queries[i] = "update u_i c"` hoặc
- `queries[i] = "query u_i v_i"`
- `0 ≤ u_i, v_i ≤ n - 1`
- `c` là một chữ cái tiếng Anh viết thường

### Cách nghĩ

- **Ngây thơ:** với mỗi câu hỏi, đi dọc đường đi và đếm chữ: O(n) mỗi câu, tổng 5·10^4 · 5·10^4 = 2,5·10^9, quá chậm.
- **Bước 1, rút gọn thông tin:** một tập chữ xếp được thành xâu đối xứng khi và chỉ khi **có tối đa một chữ xuất hiện lẻ lần**. Vậy chỉ cần biết **tính chẵn lẻ** của 26 chữ, gói trong một mặt nạ 26 bit. Mặt nạ của hai đoạn ghép lại là **XOR**.
- **Bước 2, đường đi qua gốc:** gọi `X(v)` là XOR các mặt nạ trên đường từ gốc tới `v`. Với `w = LCA(u, v)`, phần từ gốc tới cha của `w` xuất hiện hai lần nên triệt tiêu; riêng chữ của `w` cũng bị triệt tiêu nên phải thêm lại: `mask = X(u) ^ X(v) ^ bit(w)`.
- **Bước 3, cập nhật:** đổi chữ ở đỉnh `u` làm thay đổi `X` của **mọi đỉnh trong cây con của `u`**. Với thứ tự Euler (thời điểm vào `tin`, ra `tout`), cây con là một đoạn liên tiếp. Đây là bài "cập nhật đoạn, truy vấn điểm", giải bằng **cây Fenwick trên mảng hiệu**, chỉ cần thay phép cộng bằng XOR (XOR là phép tự nghịch đảo nên mọi thứ vẫn đúng).
- LCA lấy bằng **binary lifting**. Tất cả thao tác còn O(log n).

### Kiến thức cần có trước

- Mặt nạ chẵn lẻ cho bài xâu đối xứng: [1457. Pseudo-Palindromic Paths in a Binary Tree](#p1457).
- Tổ tiên chung gần nhất: [236. Lowest Common Ancestor of a Binary Tree](#p0236) và kỹ thuật binary lifting.
- Cây Fenwick: [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307); mẹo mảng hiệu để cập nhật đoạn.
- Duyệt Euler (DFS ghi thời điểm vào/ra), viết DFS bằng ngăn xếp để tránh tràn đệ quy.

### Ý tưởng và sơ đồ

Công thức mặt nạ đường đi trên cây `0 - 1 - 2` với chữ `a a c`:

```mermaid
flowchart TD
    R["X(0) = {a}"] --> A["X(1) = {a} ^ {a} = {}"]
    A --> B["X(2) = {} ^ {c} = {c}"]
    B --> Q["Hỏi (0, 2): LCA = 0<br/>mask = X(0) ^ X(2) ^ bit(a)<br/>= {a} ^ {c} ^ {a} = {c}"]
    Q --> OK(["Một bit lẻ: đối xứng được"])
```

Luồng xử lý một lệnh:

```mermaid
flowchart TD
    C["Lệnh"] --> T{"update hay query?"}
    T -- "update u c" --> U["delta = bit(cũ) ^ bit(c)<br/>Fenwick: XOR delta tại tin[u] và tout[u]+1"]
    T -- "query u v" --> L["w = LCA(u, v)"]
    L --> M["mask = prefix(tin[u]) ^ prefix(tin[v]) ^ bit(s[w])"]
    M --> K{"mask & (mask-1) = 0?"}
    K -- "Có" --> Y(["true"])
    K -- "Không" --> N(["false"])
```

### Các bước giải

1. Dựng danh sách kề; DFS lặp từ đỉnh 0 để có cha, độ sâu, `tin`, `tout`.
2. Xây bảng nhảy `up[j][v]` cho binary lifting.
3. Với mỗi đỉnh `u`, XOR `bit(s[u])` lên đoạn `[tin[u], tout[u]]` của Fenwick.
4. Lệnh `update`: nếu chữ thay đổi, XOR `bit(cũ) ^ bit(mới)` lên đoạn cây con và lưu chữ mới.
5. Lệnh `query`: tính `mask` theo công thức, trả lời `mask & (mask - 1) == 0`.

### Độ phức tạp

- **Thời gian:** O((n + q) log n).
- **Bộ nhớ:** O(n log n) cho bảng binary lifting.

### Sau bài này bạn nên biết

- "Có thể hoán vị thành đối xứng" = "tối đa một bit lẻ trong mặt nạ chẵn lẻ".
- Truy vấn đường đi trên cây thường quy về "gốc tới đỉnh" cộng với LCA; với XOR, phần chung tự triệt tiêu.
- Cập nhật một đỉnh ảnh hưởng cả cây con, và thứ tự Euler biến cây con thành đoạn liên tiếp.
- Fenwick không chỉ dùng cho tổng: mọi phép toán có tính kết hợp và có nghịch đảo (như XOR) đều được.
- Đừng quên cộng lại chữ của LCA, lỗi hay gặp nhất của công thức.

### Bài nâng cao gợi ý

- [2791. Count Paths That Can Form a Palindrome in a Tree](14-do-thi-bfs-dfs.md#p2791): cùng ý mặt nạ gốc-tới-đỉnh nhưng đếm số cặp, dùng bảng băm.
- [1177. Can Make Palindrome from Substring](05-toan-va-bit.md#p1177): bản trên mảng, mặt nạ tiền tố và truy vấn đoạn.
- [1457. Pseudo-Palindromic Paths in a Binary Tree](#p1457): bản dễ, chỉ xét đường từ gốc tới lá.

### Bài liên quan (cùng tag)

- [3515. Shortest Path in a Weighted Tree](18-mang-cong-don-va-cay-fenwick.md#p3515) (Array, Binary Indexed Tree, Depth-First Search, Segment Tree, Tree)
- [218. The Skyline Problem](17-sap-xep-heap-chia-de-tri.md#p0218) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [307. Range Sum Query - Mutable](18-mang-cong-don-va-cay-fenwick.md#p0307) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [315. Count of Smaller Numbers After Self](18-mang-cong-don-va-cay-fenwick.md#p0315) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [327. Count of Range Sum](18-mang-cong-don-va-cay-fenwick.md#p0327) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)
- [493. Reverse Pairs](17-sap-xep-heap-chia-de-tri.md#p0493) (Array, Binary Indexed Tree, Divide and Conquer, Segment Tree)

---

## <a id="p3939"></a>3939. Count Non Adjacent Subsets in a Rooted Tree

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/count-non-adjacent-subsets-in-a-rooted-tree/) · [Lời giải 4 ngôn ngữ](../../hard/3939-count-non-adjacent-subsets-in-a-rooted-tree/) · **[▶ Xem hoạt hình](../../hard/3939-count-non-adjacent-subsets-in-a-rooted-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây có gốc, mỗi nút có một giá trị. Đếm số tập nút **khác rỗng** sao cho không có cặp cha - con nào cùng được chọn và tổng giá trị chia hết cho `k`. Trả về kết quả modulo 10^9 + 7.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countValidSubsets(parent: int[], nums: int[], k: int) → int`

```text
parent = [-1, 0, 1], nums = [1, 2, 3], k = 3
→ 1

parent = [-1, 0, 0, 0], nums = [2, 1, 2, 1], k = 3
→ 2

parent = [-1], nums = [5], k = 5
→ 1
```

### Giải thích ví dụ

Cây là chuỗi `0 → 1 → 2` với giá trị `1, 2, 3`. Các tập không chứa cặp cha - con là `{0}`, `{1}`, `{2}`, `{0, 2}` với tổng `1, 2, 3, 4`; chỉ tổng 3 chia hết cho 3. Tập `{0, 1}` cũng có tổng 3 nhưng bị loại vì nút 0 là cha của nút 1.

### Giới hạn

- `n = parent.length = nums.length`
- `1 ≤ n ≤ 1000`
- `parent[0] = -1`
- Với mọi `1 ≤ i < n`: `0 ≤ parent[i] < i`; `1 ≤ nums[i] ≤ 10⁹`
- `1 ≤ k ≤ 100`
- `parent` mô tả một cây có gốc hợp lệ

### Cách nghĩ

- **Ngây thơ:** duyệt mọi tập con, 2^n với `n` tới 1000: bất khả thi.
- **Phần "không kề nhau"** là bài tập độc lập trên cây quen thuộc (như "ăn trộm nhà" trên cây): mỗi nút có hai trạng thái, **chọn** hoặc **không chọn**; nếu chọn nút thì mọi con phải không được chọn.
- **Phần "tổng chia hết cho k"**: ta không cần biết tổng chính xác, chỉ cần **số dư modulo `k`**. Vậy thay vì lưu một con số cho mỗi trạng thái, ta lưu cả một **phân bố số dư**: mảng độ dài `k`, ô `r` đếm số tập có tổng đồng dư `r`.
- **Ghép con vào cha:** hai phần độc lập có tổng cộng lại, nên phân bố số dư được ghép bằng **tích chập vòng** modulo `k`: `(a ⊛ b)[(r + s) % k] += a[r] · b[s]`. Mỗi cạnh tốn O(k²), tổng O(n·k²) = 10^7.
- **Thứ tự xử lý:** đề cho `parent[i] < i`, nên duyệt `i` từ `n - 1` về 1 thì mọi con luôn được xử lý xong trước khi gộp vào cha. Không cần DFS đệ quy (tránh tràn ngăn xếp với cây dạng đường thẳng).

### Kiến thức cần có trước

- Quy hoạch động trên cây với hai trạng thái chọn / không chọn: [337. House Robber III](#p0337).
- Đếm theo số dư: cộng hai số thì số dư cộng lại modulo `k`.
- Phép toán modulo 10^9 + 7 và tràn số khi nhân.

### Ý tưởng và sơ đồ

Trạng thái và cách ghép một con `c` vào cha `v`:

```mermaid
flowchart TD
    C["Con c đã xong:<br/>out[c], in[c]"] --> E["either = out[c] + in[c]"]
    C --> O2["out[c]"]
    E --> V0["out[v] = out[v] ⊛ either<br/>v không chọn: con tùy ý"]
    O2 --> V1["in[v] = in[v] ⊛ out[c]<br/>v được chọn: con phải bỏ"]
```

Ví dụ 2: gốc 0 (giá trị 2) có ba con với giá trị 1, 2, 1, `k = 3`. Mỗi lá: `out = [1, 0, 0]`, `in` có số 1 ở ô `giá trị % 3`.

```mermaid
flowchart LR
    L["Ba lá: in = [0,1,0], [0,0,1], [0,1,0]"] --> G["out[0] = tích chập các (out + in)<br/>= các tập con bất kỳ của ba lá"]
    L --> H["in[0] = [0,0,1] ⊛ out của ba lá<br/>= chỉ tập {0}, tổng 2"]
    G --> R["out[0][0] = 3: rỗng, {1,2}, {2,3}"]
    H --> R2["in[0][0] = 0"]
    R --> A(["3 + 0 - 1 = 2"])
    R2 --> A
```

Trừ 1 ở cuối vì tập rỗng được tính trong `out[gốc][0]`.

### Các bước giải

1. Khởi tạo cho mỗi nút: `out[v] = [1, 0, ..., 0]`, `in[v]` có 1 ở ô `nums[v] % k`.
2. Với `c` từ `n - 1` về 1, gọi `p = parent[c]`: `out[p] = out[p] ⊛ (out[c] + in[c])`, `in[p] = in[p] ⊛ out[c]`, mọi phép tính modulo 10^9 + 7.
3. Trả về `(out[0][0] + in[0][0] - 1) mod 10^9 + 7`.

### Độ phức tạp

- **Thời gian:** O(n·k²): mỗi cạnh hai phép tích chập kích thước `k`.
- **Bộ nhớ:** O(n·k) cho các mảng phân bố (có thể giải phóng mảng của con sau khi gộp).

### Sau bài này bạn nên biết

- Mẫu **"quy hoạch động + phân bố số dư"**: khi điều kiện là "tổng chia hết cho k", hãy thêm chiều số dư vào trạng thái.
- Ghép hai phần độc lập theo tổng là **tích chập**; theo modulo `k` thì là tích chập vòng.
- Khi `parent[i] < i`, thứ tự chỉ số đã là một thứ tự tô-pô ngược: duyệt từ cuối lên thay cho DFS.
- Tích hai số dưới 10^9 + 7 vượt 2^53, nên trong JavaScript phải dùng BigInt (hoặc nhân tách đôi); trong C# dùng `long`.
- Nhớ loại tập rỗng nếu đề yêu cầu khác rỗng.

### Bài nâng cao gợi ý

- [337. House Robber III](#p0337): bài gốc về tập độc lập trọng số lớn nhất trên cây.
- [2435. Paths in Matrix Whose Sum Is Divisible by K](10-quy-hoach-dong.md#p2435): cùng mẹo thêm chiều số dư vào quy hoạch động, trên lưới.
- [1010. Pairs of Songs With Total Durations Divisible by 60](01-mang-va-bang-bam.md#p1010): đếm theo số dư ở dạng đơn giản nhất.
- [968. Binary Tree Cameras](#p0968): quy hoạch động trên cây với nhiều trạng thái hơn cho mỗi nút.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2003. Smallest Missing Genetic Value in Each Subtree](#p2003) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2538. Difference Between Maximum and Minimum Price Sum](#p2538) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2581. Count Number of Possible Root Nodes](#p2581) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2646. Minimize the Total Price of the Trips](14-do-thi-bfs-dfs.md#p2646) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846) (Array, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3965"></a>3965. Finish Time of Tasks I

**Độ khó:** Trung bình · **Tag:** Array, Dynamic Programming, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/finish-time-of-tasks-i/) · [Lời giải 4 ngôn ngữ](../../medium/3965-finish-time-of-tasks-i/) · **[▶ Xem hoạt hình](../../medium/3965-finish-time-of-tasks-i/animation.html)**

### Bài toán hỏi gì

Các công việc tạo thành cây gốc 0. Công việc lá xong ở thời điểm bằng thời gian cơ sở của nó. Công việc khác xong ở `latest + (latest - earliest) + baseTime`, với `earliest`, `latest` là thời điểm xong nhỏ nhất và lớn nhất của các con. Tính thời điểm xong của gốc.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `finishTime(n: int, edges: int[][], baseTime: int[]) → int`

```text
n = 3, edges = [[0, 1], [1, 2]], baseTime = [9, 5, 3]
→ 17

n = 3, edges = [[0, 1], [0, 2]], baseTime = [4, 7, 6]
→ 12

n = 4, edges = [[0, 1], [0, 2], [2, 3]], baseTime = [5, 8, 2, 1]
→ 18
```

### Giải thích ví dụ

Cây là chuỗi `0 → 1 → 2`. Công việc 2 là lá, xong lúc 3. Công việc 1 chỉ có một con nên `latest - earliest = 0`, xong lúc `3 + 0 + 5 = 8`. Tương tự, gốc xong lúc `8 + 0 + 9 = 17`.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i ≤ n - 1`
- `u_i ≠ v_i`
- Đầu vào được tạo sao cho `edges` tạo thành một cây hợp lệ
- `baseTime.length = n`
- `1 ≤ baseTime[i] ≤ 10⁵`
- Thời điểm xong của mọi công việc được đảm bảo nhỏ hơn `2⁵³`

### Cách nghĩ

- Giá trị của một nút chỉ phụ thuộc vào các con: đây đúng là **DP trên cây theo thứ tự hậu tố** (con trước, cha sau).
- Công thức gọn lại thành `2 · latest - earliest + baseTime`; chỉ cần min và max của các con.
- **Cạm bẫy:** cây có thể là một đường thẳng `10^5` nút; đệ quy sâu như vậy dễ tràn ngăn xếp (nhất là Python). Thay bằng cách lặp: duyệt BFS từ gốc để có thứ tự "cha trước con", rồi xử lý danh sách **theo chiều ngược lại** là được "con trước cha".
- Đề cho cạnh có hướng cha → con, nên không cần đánh dấu đã thăm.

### Kiến thức cần có trước

- Biểu diễn cây bằng danh sách con.
- BFS và ý tưởng xử lý ngược thứ tự BFS để mô phỏng hậu tố.
- Kết quả có thể vượt 32 bit (đề bảo đảm dưới 2^53): dùng `long`.

### Ý tưởng và sơ đồ

Ví dụ 3: cạnh `0→1, 0→2, 2→3`, `baseTime = [5, 8, 2, 1]`.

```mermaid
flowchart TD
    N0["Nút 0, base 5<br/>con xong ở 8 và 3<br/>8 + (8 - 3) + 5 = 18"] --> N1["Nút 1 là lá: 8"]
    N0 --> N2["Nút 2, base 2<br/>con xong ở 1<br/>1 + 0 + 2 = 3"]
    N2 --> N3["Nút 3 là lá: 1"]
```

Thứ tự xử lý lặp:

```mermaid
flowchart LR
    A["BFS: 0, 1, 2, 3"] --> B["Đảo: 3, 2, 1, 0"]
    B --> C["3 lá = 1"] --> D["2 = 3"] --> E["1 lá = 8"] --> F(["0 = 18"])
```

### Các bước giải

1. Lập danh sách con từ các cạnh.
2. BFS từ 0 để có thứ tự `order`.
3. Duyệt `order` ngược: lá nhận `baseTime`; nút trong nhận `2 · max - min + baseTime` từ các con.
4. Trả về giá trị của nút 0.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- DP cây hậu tố không cần đệ quy: đảo ngược thứ tự BFS là đủ.
- Với công thức gộp từ các con, chỉ giữ đại lượng cần thiết (ở đây là min và max) thay vì cả danh sách.

### Bài nâng cao gợi ý

- [104. Maximum Depth of Binary Tree](#p0104): DP cây hậu tố cơ bản nhất (chiều sâu lớn nhất).
- [1376. Time Needed to Inform All Employees](14-do-thi-bfs-dfs.md#p1376): lan truyền thời gian trên cây công ty.
- [543. Diameter of Binary Tree](#p0543): gộp thông tin từ các con để tính đại lượng toàn cục.
- [2246. Longest Path With Different Adjacent Characters](#p2246): DP cây tổng quát với nhiều con, giữ hai giá trị tốt nhất.

### Bài liên quan (cùng tag)

- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2003. Smallest Missing Genetic Value in Each Subtree](#p2003) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2538. Difference Between Maximum and Minimum Price Sum](#p2538) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2581. Count Number of Possible Root Nodes](#p2581) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2646. Minimize the Total Price of the Trips](14-do-thi-bfs-dfs.md#p2646) (Array, Depth-First Search, Dynamic Programming, Tree)
- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846) (Array, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p3997"></a>3997. Count Dominant Nodes in a Binary Tree

**Độ khó:** Trung bình · **Tag:** Tree, Depth-First Search, Binary Tree · [Đề bài trên LeetCode](https://leetcode.com/problems/count-dominant-nodes-in-a-binary-tree/) · [Lời giải 4 ngôn ngữ](../../medium/3997-count-dominant-nodes-in-a-binary-tree/) · **[▶ Xem hoạt hình](../../medium/3997-count-dominant-nodes-in-a-binary-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây nhị phân hoàn chỉnh, đếm số nút có giá trị bằng giá trị lớn nhất trong cây con của chính nó (bằng nhau vẫn tính).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `countDominantNodes(root: TreeNode) → int`

```text
root = [5, 3, 8, 2, 4, 7, 1]
→ 5

root = [1, 2, 3, 1, 2]
→ 4

root = [1]
→ 1
```

- Cây được viết theo từng tầng, từ trái sang phải; `null` là chỗ không có nút.

### Giải thích ví dụ

Bốn lá `2, 4, 7, 1` luôn được tính. Nút `8` lớn hơn hai con `7` và `1` nên cũng được tính. Nút `3` có con là `4` lớn hơn, còn gốc `5` có con là `8` lớn hơn, nên hai nút này bị loại. Tổng cộng 5 nút.

### Giới hạn

- Số nút của cây nằm trong khoảng `[1, 10⁵]`
- `1 ≤ Node.val ≤ 10⁹`
- Cây được đảm bảo là cây nhị phân hoàn chỉnh

### Cách nghĩ

- **Ngây thơ:** với mỗi nút, duyệt cả cây con để tìm giá trị lớn nhất: O(n²) trên cây suy biến, O(n log n) trên cây hoàn chỉnh. Vẫn làm lặp lại nhiều việc.
- **Câu hỏi then chốt:** để biết một nút có "thống trị" không, ta cần gì? Chỉ cần **giá trị lớn nhất của hai cây con**. Và giá trị lớn nhất của cây con của cha lại suy ra được từ giá trị của nút và hai con.
- Thông tin chảy **từ dưới lên**: duyệt hậu thứ tự, mỗi lời gọi trả về giá trị lớn nhất của cây con, đồng thời đếm nút thỏa điều kiện.
- Cây hoàn chỉnh có chiều cao khoảng log₂ n, nên đệ quy an toàn kể cả với 10^5 nút.

### Kiến thức cần có trước

- Duyệt cây theo chiều sâu, đặc biệt là hậu thứ tự.
- Mẫu "hàm đệ quy trả về một tóm tắt của cây con".

### Ý tưởng và sơ đồ

Với cây `[5, 3, 8, 2, 4, 7, 1]`:

```mermaid
flowchart TD
    N5["5: max con = 8<br/>không thống trị"] --> N3["3: max con = 4<br/>không thống trị"]
    N5 --> N8["8: max con = 7<br/>thống trị"]
    N3 --> N2["2: lá, thống trị"]
    N3 --> N4["4: lá, thống trị"]
    N8 --> N7["7: lá, thống trị"]
    N8 --> N1["1: lá, thống trị"]
```

Tổng cộng 5 nút. Mỗi lời gọi đệ quy làm đúng ba việc:

```mermaid
flowchart LR
    A["Gọi cho con trái và con phải"] --> B["below = max hai kết quả<br/>(0 nếu không có con)"]
    B --> C{"val ≥ below?"}
    C -- "Có" --> D["Đếm nút này"]
    C -- "Không" --> E["Không đếm"]
    D --> F(["Trả về max(val, below)"])
    E --> F
```

### Các bước giải

1. Viết `subtreeMax(node)`: nút rỗng trả về 0 (giá trị luôn ít nhất 1).
2. Tính `below` là max của hai con; nếu `node.val ≥ below` thì tăng biến đếm.
3. Trả về `max(node.val, below)`.
4. Gọi hàm từ gốc, trả về biến đếm.

### Độ phức tạp

- **Thời gian:** O(n), mỗi nút thăm một lần.
- **Bộ nhớ:** O(log n) cho ngăn xếp đệ quy của cây hoàn chỉnh.

### Sau bài này bạn nên biết

- Bài hỏi về "cây con của mỗi nút" gần như luôn giải bằng **hậu thứ tự trả về tóm tắt** (max, tổng, số nút...).
- Một lần duyệt có thể vừa tính giá trị trả về cho cha vừa cập nhật đáp án toàn cục.
- Dùng giá trị canh (0) cho nút rỗng khi biết miền giá trị, đỡ phải xử lý `null` riêng.

### Bài nâng cao gợi ý

- [1448. Count Good Nodes in Binary Tree](#p1448): đối xứng với bài này: so với max trên đường từ gốc xuống, thông tin chảy từ trên xuống.
- [2265. Count Nodes Equal to Average of Subtree](#p2265): cùng mẫu hậu thứ tự, trả về tổng và số nút.
- [222. Count Complete Tree Nodes](#p0222): khai thác tính hoàn chỉnh của cây để đếm nhanh hơn O(n).

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Binary Tree, Depth-First Search, Tree)
- [98. Validate Binary Search Tree](#p0098) (Binary Tree, Depth-First Search, Tree)
- [99. Recover Binary Search Tree](#p0099) (Binary Tree, Depth-First Search, Tree)
- [100. Same Tree](#p0100) (Binary Tree, Depth-First Search, Tree)
- [101. Symmetric Tree](#p0101) (Binary Tree, Depth-First Search, Tree)
- [104. Maximum Depth of Binary Tree](#p0104) (Binary Tree, Depth-First Search, Tree)

---

## <a id="p4015"></a>4015. Weighted Sum of a Tree

**Độ khó:** Trung bình · **Tag:** Array, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/weighted-sum-of-a-tree/) · [Lời giải 4 ngôn ngữ](../../medium/4015-weighted-sum-of-a-tree/) · **[▶ Xem hoạt hình](../../medium/4015-weighted-sum-of-a-tree/animation.html)**

### Bài toán hỏi gì

Cây có gốc 0 được cho bằng mảng cha, mỗi nút có một giá trị. Gốc có độ sâu 1, chiều cao `h` là độ sâu lớn nhất. Nút ở độ sâu `d` đóng góp `giá trị · (h - d + 1)`, tức là càng gần gốc càng được nhân nhiều. Tính tổng.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `weightedSum(parent: int[], nums: int[]) → int`

```text
parent = [-1, 0, 0, 0, 2, 2], nums = [5, 2, 3, 1, 4, 6]
→ 37

parent = [-1, 0, 1, 2], nums = [1, 2, 3, 4]
→ 20

parent = [-1], nums = [7]
→ 7
```

### Giải thích ví dụ

Cây cao 3. Gốc có giá trị 5 được nhân 3, ba nút ở độ sâu 2 có giá trị `2, 3, 1` được nhân 2, hai nút ở độ sâu 3 có giá trị `4, 6` được nhân 1. Tổng là `15 + 12 + 10 = 37`.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `n = parent.length = nums.length`
- `parent[0] = -1`
- `0 ≤ parent[i] ≤ n - 1` với mọi `i` trong `[1, n - 1]`
- `1 ≤ nums[i] ≤ 10⁶`
- Đầu vào được tạo sao cho mảng `parent` tạo thành một cây hợp lệ có gốc là nút 0

### Cách nghĩ

- **Vướng mắc:** trọng số của một nút phụ thuộc chiều cao của **cả cây**, mà ta chỉ biết `h` sau khi đã thấy mọi nút. Không thể tính dồn trong một lượt duyệt đơn giản (trừ khi tách công thức).
- **Hai lượt là đủ:** lượt 1 tính độ sâu mọi nút (và từ đó `h`); lượt 2 cộng `nums[i] · (h - depth[i] + 1)`.
- **Bẫy thứ tự chỉ số:** đề chỉ bảo đảm `parent` tạo thành cây, không bảo đảm `parent[i] < i`. Tính `depth[i] = depth[parent[i]] + 1` theo thứ tự chỉ số có thể đọc độ sâu của cha khi chưa tính. Vì vậy dựng danh sách con rồi duyệt BFS từ gốc.
- **Tránh đệ quy sâu:** cây có thể là một chuỗi dài `10^5` nút; DFS đệ quy dễ tràn ngăn xếp. BFS lặp an toàn.
- **Cách nhìn khác (tùy chọn):** `Σ nums · (h + 1) - Σ nums · depth`, chỉ cần tổng giá trị, tổng `giá trị · độ sâu` và `h`, nhưng vẫn phải biết `h` sau cùng.

### Kiến thức cần có trước

- Biểu diễn cây bằng mảng cha và dựng danh sách con.
- Duyệt theo tầng (BFS): [102. Binary Tree Level Order Traversal](#p0102).
- Độ sâu và chiều cao cây: [104. Maximum Depth of Binary Tree](#p0104).

### Ý tưởng và sơ đồ

Ví dụ `parent = [-1,0,0,0,2,2]`, `nums = [5,2,3,1,4,6]`, chiều cao 3:

```mermaid
flowchart TD
    N0["0: giá trị 5, độ sâu 1<br/>5 · 3 = 15"] --> N1["1: giá trị 2, độ sâu 2<br/>2 · 2 = 4"]
    N0 --> N2["2: giá trị 3, độ sâu 2<br/>3 · 2 = 6"]
    N0 --> N3["3: giá trị 1, độ sâu 2<br/>1 · 2 = 2"]
    N2 --> N4["4: giá trị 4, độ sâu 3<br/>4 · 1 = 4"]
    N2 --> N5["5: giá trị 6, độ sâu 3<br/>6 · 1 = 6"]
```

Tổng `15 + 4 + 6 + 2 + 4 + 6 = 37`. Quy trình hai lượt:

```mermaid
flowchart LR
    A["Dựng danh sách con<br/>từ parent"] --> B["BFS từ gốc<br/>depth[con] = depth[cha] + 1"]
    B --> C["h = max(depth)"]
    C --> D(["Σ nums[i] · (h - depth[i] + 1)"])
```

### Các bước giải

1. Dựng `children` từ mảng `parent`.
2. BFS từ nút 0 với `depth[0] = 1`.
3. `h = max(depth)`.
4. Trả về tổng `nums[i] · (h - depth[i] + 1)` bằng số 64 bit.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n) cho danh sách con, độ sâu và hàng đợi.

### Sau bài này bạn nên biết

- Khi đại lượng của từng phần tử phụ thuộc một giá trị toàn cục (ở đây là `h`), làm hai lượt: tính giá trị toàn cục trước, rồi tổng hợp.
- Mảng cha không bảo đảm thứ tự; đừng giả định `parent[i] < i`.
- Với cây có thể rất sâu, ưu tiên duyệt lặp (BFS hoặc ngăn xếp tự quản) thay cho đệ quy.
- Tổng có thể tới khoảng `5 · 10^15`: cần kiểu 64 bit (vẫn dưới `2^53` nên số thực JS còn chính xác).

### Bài nâng cao gợi ý

- [1302. Deepest Leaves Sum](#p1302): cũng cần biết tầng sâu nhất, gộp được vào một lượt BFS.
- [104. Maximum Depth of Binary Tree](#p0104): tính chiều cao cây, bước đầu tiên của bài này.
- [102. Binary Tree Level Order Traversal](#p0102): duyệt theo tầng, cách tự nhiên để gán độ sâu cho mọi nút.

### Bài liên quan (cùng tag)

- [690. Employee Importance](14-do-thi-bfs-dfs.md#p0690) (Array, Depth-First Search, Tree)
- [1110. Delete Nodes And Return Forest](#p1110) (Array, Depth-First Search, Tree)
- [1766. Tree of Coprimes](#p1766) (Array, Depth-First Search, Tree)
- [1916. Count Ways to Build Rooms in an Ant Colony](05-toan-va-bit.md#p1916) (Array, Depth-First Search, Tree)
- [1932. Merge BSTs to Create Single BST](#p1932) (Array, Depth-First Search, Tree)
- [1993. Operations on Tree](15-thiet-ke-cau-truc-du-lieu.md#p1993) (Array, Depth-First Search, Tree)

---

## <a id="p4085"></a>4085. Find Root of a Colored Tree

**Độ khó:** Trung bình · **Tag:** Tree, Graph · [Đề bài trên LeetCode](https://leetcode.com/problems/find-root-of-a-colored-tree/) · [Lời giải 4 ngôn ngữ](../../medium/4085-find-root-of-a-colored-tree/) · **[▶ Xem hoạt hình](../../medium/4085-find-root-of-a-colored-tree/animation.html)**

### Bài toán hỏi gì

Cho một cây, mỗi đỉnh tô một trong ba màu R, B, W. Tìm một đỉnh làm gốc sao cho mỗi đỉnh có tối đa hai con và các tầng (theo độ sâu) có màu đồng nhất, đi theo vòng R → B → W → R. Trả về đỉnh đó hoặc -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `findColoredRoot(edges: int[][], colors: string) → int`

```text
edges = [[3, 1], [3, 2], [1, 4], [2, 0]], colors = "BRRWB"
→ 3

edges = [[0, 1], [1, 2], [2, 3]], colors = "RBRB"
→ -1

edges = [[0, 1]], colors = "RB"
→ 0
```

### Giải thích ví dụ

Lấy đỉnh 3 (màu W) làm gốc. Hai con của nó là đỉnh 1 và 2, cùng màu R; tầng dưới là đỉnh 4 và 0, cùng màu B. Các tầng có màu `W, R, B`, đúng vòng W → R → B, và không đỉnh nào có quá hai con.

### Giới hạn

- `2 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i < n`
- `colors.length = n`
- `colors[i]` là một trong `'R'`, `'B'`, `'W'`
- Đồ thị đầu vào là một cây và mỗi đỉnh có bậc tối đa là ba

### Cách nghĩ

- **Ngây thơ:** thử từng đỉnh làm gốc rồi BFS kiểm tra: O(n²), quá chậm với n = 10^5.
- **Dịch điều kiện về từng cạnh.** "Mọi đỉnh ở độ sâu `d` có màu thứ `d` trong vòng" tương đương với: mỗi cạnh cha → con đi từ màu `c` sang **màu kế tiếp** của `c`. (Màu của gốc cố định điểm bắt đầu của vòng, ba chuỗi trong đề chỉ là ba điểm xuất phát.)
- **Quan sát then chốt:** vòng có độ dài 3, nên với hai màu khác nhau, đúng **một** chiều là "màu kế tiếp". Vì thế mỗi cạnh có **hướng bị ép buộc**: biết ngay đầu nào là cha. Cạnh có hai đầu cùng màu thì không thể nào thỏa.
- Khi mọi cạnh đã có hướng, một cách chọn gốc hợp lệ phải biến các hướng này thành cây có gốc: gốc có bậc vào 0, mọi đỉnh khác có bậc vào đúng 1. Do đó **nhiều nhất một** đỉnh có thể là gốc, và ta tìm nó bằng cách đếm bậc vào.
- Điều kiện "tối đa hai con": con của gốc là mọi đỉnh kề, nên cần bậc của gốc ≤ 2. Các đỉnh khác mất một đỉnh kề cho cha và đề đảm bảo bậc ≤ 3, nên tự động có ≤ 2 con.

### Kiến thức cần có trước

- Cây, bậc của đỉnh, định hướng cạnh và bậc vào.
- Số học modulo 3 để mô tả vòng màu.

### Ý tưởng và sơ đồ

Ví dụ 1: màu `B R R W B` cho các đỉnh 0..4, cạnh `3-1, 3-2, 1-4, 2-0`.

```mermaid
flowchart TD
    N3["3: W<br/>bậc vào 0"] -- "W → R" --> N1["1: R"]
    N3 -- "W → R" --> N2["2: R"]
    N1 -- "R → B" --> N4["4: B"]
    N2 -- "R → B" --> N0["0: B"]
```

Đỉnh 3 là đỉnh duy nhất có bậc vào 0 và có bậc 2, nên đáp án là 3.

Ví dụ 2 thất bại vì một đỉnh nhận hai cạnh vào:

```mermaid
flowchart LR
    A["0: R"] -- "R → B" --> B["1: B"]
    C["2: R"] -- "R → B" --> B
    C -- "R → B" --> D["3: B"]
    B --> X(["đỉnh 1 có bậc vào 2: -1"])
```

### Các bước giải

1. Đổi màu thành số R = 0, B = 1, W = 2.
2. Với mỗi cạnh `(u, v)`: nếu cùng màu, trả về -1; nếu `màu[v] = màu[u] + 1 (mod 3)` thì tăng bậc vào của `v`, ngược lại tăng bậc vào của `u`. Đồng thời đếm bậc.
3. Nếu có đỉnh bậc vào ≥ 2, hoặc số đỉnh bậc vào 0 khác 1, trả về -1.
4. Trả về đỉnh có bậc vào 0 nếu bậc của nó ≤ 2, ngược lại -1.

### Độ phức tạp

- **Thời gian:** O(n).
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Điều kiện "theo tầng" thường dịch được thành điều kiện trên từng cạnh cha → con.
- Khi mỗi cạnh có hướng bị ép buộc, bài "chọn gốc" biến thành đếm bậc vào: cây có gốc ⇔ đúng một đỉnh bậc vào 0, còn lại bậc vào 1.
- Đề nói "trả về bất kỳ", nhưng phân tích cho thấy nghiệm là duy nhất nếu tồn tại.

### Bài nâng cao gợi ý

- [310. Minimum Height Trees](14-do-thi-bfs-dfs.md#p0310): chọn gốc tối ưu cho cây, cần nhìn cấu trúc toàn cục.
- [1361. Validate Binary Tree Nodes](14-do-thi-bfs-dfs.md#p1361): kiểm tra một tập cạnh có hướng có tạo thành cây nhị phân bằng bậc vào.
- [997. Find the Town Judge](01-mang-va-bang-bam.md#p0997): tìm đỉnh đặc biệt chỉ bằng đếm bậc vào và bậc ra.
- [785. Is Graph Bipartite?](14-do-thi-bfs-dfs.md#p0785): tô màu đồ thị theo quy luật giữa hai đầu mỗi cạnh.

### Bài liên quan (cùng tag)

- [94. Binary Tree Inorder Traversal](#p0094) (Tree)
- [95. Unique Binary Search Trees II](#p0095) (Tree)
- [96. Unique Binary Search Trees](10-quy-hoach-dong.md#p0096) (Tree)
- [98. Validate Binary Search Tree](#p0098) (Tree)
- [99. Recover Binary Search Tree](#p0099) (Tree)
- [100. Same Tree](#p0100) (Tree)

---

## <a id="p4100"></a>4100. Minimum Cost Path With Even XOR Parity

**Độ khó:** Khó · **Tag:** Array, Dynamic Programming, Bit Manipulation, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/) · [Lời giải 4 ngôn ngữ](../../hard/4100-minimum-cost-path-with-even-xor-parity/) · **[▶ Xem hoạt hình](../../hard/4100-minimum-cost-path-with-even-xor-parity/animation.html)**

### Bài toán hỏi gì

Cho một cây có trọng số trên cạnh, mỗi đỉnh mang một giá trị. Tìm đường đi giữa hai đỉnh khác nhau có tổng trọng số nhỏ nhất sao cho XOR các giá trị của mọi đỉnh trên đường có **số bit 1 chẵn**; nếu không có, trả về -1.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minActivationCost(edges: int[][], values: int[]) → int`

```text
edges = [[0, 1, 4], [0, 2, 6], [0, 3, 3], [3, 4, 5]]
values = [3, 1, 7, 1, 3]
→ 7

edges = [[0, 1, 5], [1, 2, 10]], values = [1, 7, 3]
→ 5

edges = [[0, 1, 5], [0, 2, 7], [0, 3, 9]], values = [1, 3, 5, 9]
→ -1
```

### Giải thích ví dụ

Đường `1 → 0 → 3` có trọng số `4 + 3 = 7`, XOR các giá trị trên đường là `1 ^ 3 ^ 1 = 3`, tức `11`, có 2 bit 1 nên hợp lệ. Các đường rẻ hơn đều là một cạnh: `0 - 3`, `0 - 1`, `3 - 4`, `0 - 2`, với XOR lần lượt là `2, 2, 2, 4`, đều chỉ có 1 bit 1 nên bị loại.

### Giới hạn

- `2 ≤ n ≤ 10⁵`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i, c_i]`
- `0 ≤ u_i, v_i ≤ n - 1`
- `1 ≤ c_i ≤ 10⁹`
- `values.length = n`
- `1 ≤ values[i] ≤ 10⁹`
- `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** xét mọi cặp đỉnh, đi đường nối và tính XOR là O(n²) trở lên, quá chậm với n = 10⁵.
- **Quan sát then chốt:** số bit 1 của `x XOR y` có **cùng tính chẵn lẻ** với (số bit 1 của x + số bit 1 của y), vì các bit trùng nhau bị triệt tiêu theo cặp. Vậy chỉ cần gắn cho mỗi đỉnh một bit `b = popcount(value) mod 2`, và đường đi hợp lệ khi XOR các bit `b` trên đường bằng 0.
- Bài toán trở thành: **đường đi rẻ nhất trên cây với nhãn chẵn lẻ**, một dạng quy hoạch động trên cây kinh điển (như bài đường đi có tổng lớn nhất).
- Với mỗi đỉnh `u`, giữ `down[u][p]` = chi phí nhỏ nhất của đường đi xuống bắt đầu tại `u` (riêng `u` cũng tính, chi phí 0) có tính chẵn lẻ `p`. Khi ghép thêm một con `v` qua cạnh chi phí `c`, mọi đường đi có đỉnh cao nhất là `u` tạo bởi một nhánh đã có trong `down[u][p]` và nhánh mới `down[v][p] + c`: hai nửa cùng tính chẵn lẻ thì XOR bằng 0.

### Kiến thức cần có trước

- Quy hoạch động trên cây, ghép từng con vào cha: [124. Binary Tree Maximum Path Sum](#p0124).
- Tính chất XOR và popcount.
- Duyệt cây không đệ quy (để tránh tràn ngăn xếp khi cây là một đường dài).

### Ý tưởng và sơ đồ

Ví dụ 1: giá trị `[3, 1, 7, 1, 3]` có popcount `2, 1, 3, 1, 2`, tức bit chẵn lẻ `[0, 1, 1, 1, 0]`. Cạnh `0-1` (4), `0-2` (6), `0-3` (3), `3-4` (5):

```mermaid
flowchart TD
    N0["0 (b = 0)"] -- "4" --> N1["1 (b = 1)"]
    N0 -- "6" --> N2["2 (b = 1)"]
    N0 -- "3" --> N3["3 (b = 1)"]
    N3 -- "5" --> N4["4 (b = 0)"]
    N1 -.-> X["Đường 1 - 0 - 3: 1 ⊕ 0 ⊕ 1 = 0<br/>chi phí 4 + 3 = 7 (tốt nhất)"]
```

Bước ghép một con `v` vào cha `u`:

```mermaid
flowchart TD
    A["down[u] = các đường từ u đi xuống các con đã xét<br/>down[v] = các đường từ v đi xuống"] --> B["Ứng viên: down[u][p] + c + down[v][p]<br/>với p = 0 và p = 1"]
    B --> C["Cập nhật đáp án"]
    C --> D["down[u][b(u) ⊕ q] = min(..., down[v][q] + c)"]
    D --> E(["Sang con tiếp theo"])
```

Thứ tự quan trọng: **cập nhật đáp án trước, ghép con sau**, để một đường không đi xuống cùng một nhánh hai lần.

### Các bước giải

1. Tính bit chẵn lẻ của popcount cho mỗi đỉnh.
2. Duyệt DFS bằng ngăn xếp từ đỉnh 0 để có thứ tự cha trước con, lưu cha và chi phí cạnh lên cha.
3. Khởi tạo `down[u][b(u)] = 0`, tính chẵn lẻ còn lại là vô cùng.
4. Xử lý các đỉnh theo thứ tự ngược: với mỗi con `v` của `u`, cập nhật đáp án với `down[u][p] + c + down[v][p]`, rồi ghép `down[v]` vào `down[u]`.
5. Trả về đáp án hoặc -1; cộng chi phí bằng số 64-bit.

### Độ phức tạp

- **Thời gian:** O(n): mỗi cạnh được ghép một lần với hằng số phép tính.
- **Bộ nhớ:** O(n) cho danh sách kề và bảng `down`.

### Sau bài này bạn nên biết

- Điều kiện "số bit 1 chẵn của XOR" chỉ phụ thuộc vào **tính chẵn lẻ của popcount** từng phần tử: rút gọn giá trị lớn về một bit.
- Khuôn mẫu "đường đi tốt nhất trên cây": mỗi đỉnh lưu nhánh xuống tốt nhất theo trạng thái, ghép hai nhánh tại đỉnh cao nhất.
- Lưu ý: LeetCode khai báo kiểu trả về `int`, nhưng tổng chi phí có thể vượt 2³¹ về lý thuyết; hãy tính bằng 64-bit bên trong.

### Bài nâng cao gợi ý

- [124. Binary Tree Maximum Path Sum](#p0124): khuôn mẫu ghép hai nhánh tại đỉnh cao nhất.
- [543. Diameter of Binary Tree](#p0543): đường dài nhất trên cây, cùng cấu trúc quy hoạch động.
- [2246. Longest Path With Different Adjacent Characters](#p2246): đường đi trên cây có ràng buộc giữa các đỉnh.
- [1442. Count Triplets That Can Form Two Arrays of Equal XOR](05-toan-va-bit.md#p1442): khai thác tính chất XOR để rút gọn điều kiện.

### Bài liên quan (cùng tag)

- [2846. Minimum Edge Weight Equilibrium Queries in a Tree](14-do-thi-bfs-dfs.md#p2846) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [2920. Maximum Points After Collecting Coins From All Nodes](14-do-thi-bfs-dfs.md#p2920) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3553. Minimum Weighted Subgraph With the Required Paths II](#p3553) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3559. Number of Ways to Assign Edge Weights II](10-quy-hoach-dong.md#p3559) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3575. Maximum Good Subtree Score](#p3575) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)
- [3585. Find Weighted Median Node in Tree](#p3585) (Array, Bit Manipulation, Depth-First Search, Dynamic Programming, Tree)

---

## <a id="p4108"></a>4108. Minimum Cost to Make Red Nodes Connected

**Độ khó:** Trung bình · **Tag:** String, Dynamic Programming, Tree, Depth-First Search · [Đề bài trên LeetCode](https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/) · [Lời giải 4 ngôn ngữ](../../medium/4108-minimum-cost-to-make-red-nodes-connected/) · **[▶ Xem hoạt hình](../../medium/4108-minimum-cost-to-make-red-nodes-connected/animation.html)**

### Bài toán hỏi gì

Mỗi đỉnh của một cây có gốc được tô đỏ hoặc xanh. Đổi màu một đỉnh tốn chi phí bằng kích thước cây con của nó. Tìm tổng chi phí nhỏ nhất để mọi đỉnh đỏ tạo thành **một** thành phần liên thông (không còn đỉnh đỏ nào cũng được chấp nhận).

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `minCost(n: int, colors: string, edges: int[][]) → int`

```text
n = 3, colors = "RBR", edges = [[0, 1], [1, 2]]
→ 1

n = 3, colors = "RBR", edges = [[0, 1], [0, 2]]
→ 0

n = 4, colors = "BRRR", edges = [[0, 1], [0, 2], [0, 3]]
→ 2
```

### Giải thích ví dụ

Cây là chuỗi `0 - 1 - 2`, hai đỉnh đỏ 0 và 2 bị đỉnh xanh 1 ngăn cách. Đổi đỉnh lá 2 thành xanh chỉ tốn 1 vì cây con của nó có một đỉnh, và còn lại một đỉnh đỏ duy nhất. Nếu tô đỏ đỉnh 1 để nối hai đầu thì tốn 2.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `n = colors.length`
- `colors[i]` là `'R'` hoặc `'B'`
- `edges.length = n - 1`
- `edges[i] = [u_i, v_i]`
- `0 ≤ u_i, v_i ≤ n - 1`
- Đầu vào được tạo sao cho `edges` tạo thành một cây hợp lệ

### Cách nghĩ

- **Ngây thơ:** thử mọi tập đỉnh để đổi màu: 2^n trường hợp. Không khả thi.
- **Đổi góc nhìn từ "thao tác" sang "kết quả cuối":** thứ tự đổi màu không quan trọng, chi phí chỉ phụ thuộc vào **tập đỏ cuối cùng** `S`. Chi phí = tổng `size[u]` của các đỉnh có màu cuối khác màu ban đầu, tức các đỉnh xanh nằm trong `S` và các đỉnh đỏ nằm ngoài `S`.
- **Cấu trúc của `S`:** một tập liên thông trong cây có gốc luôn có **đúng một đỉnh cao nhất** `t`. Từ `t` đi xuống, mỗi đỉnh con hoặc thuộc `S` (và tiếp tục quyết định cho con của nó), hoặc bị cắt khỏi `S` (khi đó cả cây con của nó phải xanh hết).
- Đây chính là dạng **DP trên cây hai trạng thái**: với mỗi đỉnh `u` cần biết
  - `out[u]`: chi phí để cả cây con của `u` xanh hết = tổng `size` của các đỉnh đỏ trong đó;
  - `in[u]`: chi phí nhỏ nhất trong cây con của `u` khi `u` đỏ và phần đỏ trong cây con là một khối chứa `u`.
- Với đỉnh cao nhất `t`, mọi đỉnh ngoài cây con của `t` phải xanh: chi phí `out[gốc] - out[t]`. Lấy min trên mọi `t`, cùng phương án "không đỏ nào" là `out[gốc]`.

### Kiến thức cần có trước

- Duyệt cây (BFS/DFS) từ gốc, tính kích thước cây con.
- DP trên cây: tính giá trị của cha từ giá trị của các con, xử lý theo thứ tự ngược BFS để tránh đệ quy sâu.
- Ý tưởng "đỉnh cao nhất của một thành phần liên thông" như trong [124. Binary Tree Maximum Path Sum](#p0124).

### Ý tưởng và sơ đồ

Công thức chuyển trạng thái tại một đỉnh `u`:

```mermaid
flowchart TD
    U["Đỉnh u, giả sử u đỏ"] --> C0{"u ban đầu xanh?"}
    C0 -- "Có" --> P1["cộng size[u] (đổi xanh → đỏ)"]
    C0 -- "Không" --> P0["cộng 0"]
    P1 --> CH["Với mỗi con v: cộng min(in[v], out[v])"]
    P0 --> CH
    CH --> R(["in[u]"])
```

Ví dụ chuỗi `0 - 1 - 2` với màu `R B R`, kích thước `3, 2, 1`. Tổng `out[0] = 3 + 1 = 4`:

```mermaid
flowchart LR
    T2["t = 2<br/>in = 0<br/>ngoài: 4 - 1 = 3<br/>tổng 3"] --> T1["t = 1<br/>in = 2 + min(0, 1) = 2<br/>ngoài: 4 - 1 = 3<br/>tổng 5"]
    T1 --> T0["t = 0<br/>in = 0 + min(2, 1) = 1<br/>ngoài: 0<br/>tổng 1"]
    T0 --> A(["min(4, 3, 5, 1) = 1"])
```

Kết quả 1: giữ đỉnh 0 đỏ, cắt cây con của đỉnh 1 (đổi đỉnh 2 thành xanh với chi phí 1).

### Các bước giải

1. Dựng danh sách kề, chạy BFS từ đỉnh 0 để có thứ tự và cha của từng đỉnh.
2. Duyệt ngược BFS để tính `size`.
3. Khởi tạo `out[u] = size[u]` nếu `u` đỏ, `in[u] = size[u]` nếu `u` xanh.
4. Duyệt ngược BFS: `out[cha] += out[u]`, `in[cha] += min(in[u], out[u])`.
5. Trả về `min(out[0], min_t (in[t] + out[0] - out[t]))`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi đỉnh và cạnh được xét hằng số lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi chi phí của mỗi thao tác độc lập và thứ tự không quan trọng, hãy **tối ưu trên trạng thái cuối** thay vì trên chuỗi thao tác.
- Mẫu **"đỉnh cao nhất"** để liệt kê các tập liên thông trong cây: DP `in/out` rồi ghép với phần bên ngoài.
- Chi phí có thể lên tới cỡ `n²/4` (khoảng 2,5 · 10^9 với n = 10^5): phải dùng số nguyên 64 bit.
- Dùng BFS thay cho đệ quy để không tràn ngăn xếp với cây dạng chuỗi.

### Bài nâng cao gợi ý

- [337. House Robber III](#p0337): DP trên cây hai trạng thái (chọn/không chọn đỉnh).
- [968. Binary Tree Cameras](#p0968): DP trên cây với nhiều trạng thái hơn cho mỗi đỉnh.
- [124. Binary Tree Maximum Path Sum](#p0124): kỹ thuật xét mỗi đỉnh làm "đỉnh cao nhất" của một đường đi.

### Bài liên quan (cùng tag)

- [124. Binary Tree Maximum Path Sum](#p0124) (Depth-First Search, Dynamic Programming, Tree)
- [257. Binary Tree Paths](#p0257) (Depth-First Search, String, Tree)
- [297. Serialize and Deserialize Binary Tree](15-thiet-ke-cau-truc-du-lieu.md#p0297) (Depth-First Search, String, Tree)
- [337. House Robber III](#p0337) (Depth-First Search, Dynamic Programming, Tree)
- [449. Serialize and Deserialize BST](#p0449) (Depth-First Search, String, Tree)
- [472. Concatenated Words](16-cay-tien-to-trie.md#p0472) (Depth-First Search, Dynamic Programming, String)

---

## <a id="p4112"></a>4112. Maximize Score After Zeroing Subtrees

**Độ khó:** Trung bình · **Tag:**  · [Đề bài trên LeetCode](https://leetcode.com/problems/maximize-score-after-zeroing-subtrees/) · [Lời giải 4 ngôn ngữ](../../medium/4112-maximize-score-after-zeroing-subtrees/) · **[▶ Xem hoạt hình](../../medium/4112-maximize-score-after-zeroing-subtrees/animation.html)**

### Bài toán hỏi gì

Trong một cây có gốc, mỗi đỉnh trong (không phải lá) phải chọn một con và xóa về 0 điểm của **toàn bộ cây con** của đứa con đó: có thể bỏ qua nếu `op = 0`, bắt buộc nếu `op = 1`. Hãy chọn sao cho tổng điểm còn lại lớn nhất.

### Đầu vào, đầu ra và ví dụ

**Hàm cần viết:** `maxScore(parent: int[], op: int[], score: int[]) → int`

```text
parent = [-1, 0, 0, 0, 1, 2, 3, 3]
op = [1, 1, 0, 0, 1, 1, 0, 1]
score = [5, 6, 1, 2, 3, 2, 3, -3]
→ 16

parent = [-1, 0, 0], op = [0, 0, 0], score = [1, 2, 3]
→ 6

parent = [-1], op = [1], score = [-10]
→ -10
```

### Giải thích ví dụ

Đỉnh 1 bắt buộc xóa con duy nhất là đỉnh 4, nhánh này còn 6. Nhánh đỉnh 2 không xóa gì, được `1 + 2 = 3`. Đỉnh 3 tự nguyện xóa đỉnh 7 có điểm `-3`, nhánh còn `2 + 3 = 5`. Gốc bắt buộc xóa một nhánh, nên bỏ nhánh đỉnh 2 có điểm thấp nhất. Tổng còn lại là `5 + 6 + 5 = 16`.

### Giới hạn

- `1 ≤ n ≤ 10⁵`
- `n = parent.length = op.length = score.length`
- `parent[0] = -1`
- `0 ≤ parent[i] ≤ n - 1` với mọi `i` trong `[1, n - 1]`
- `0 ≤ op[i] ≤ 1`
- `-10⁴ ≤ score[i] ≤ 10⁴`
- Đầu vào được tạo sao cho mảng `parent` tạo thành một cây hợp lệ có gốc là nút 0

### Cách nghĩ

- **Ngây thơ:** thử mọi cách chọn con cho mọi đỉnh trong: tích số con của các đỉnh, bùng nổ theo cấp số nhân.
- **Bỏ qua yếu tố gây nhiễu "thứ tự xử lý":** xóa về 0 là thao tác lũy đẳng, nên kết quả cuối chỉ là **hợp** các cây con bị chọn. Thứ tự không quan trọng.
- **Câu hỏi then chốt:** một khi cây con của `v` bị xóa, mọi lựa chọn bên trong nó không còn ảnh hưởng gì. Vậy với mỗi đỉnh `u` chỉ cần biết: "nếu `u` không bị tổ tiên xóa, cây con của `u` giữ được tối đa bao nhiêu điểm?" Gọi đó là `best[u]`.
- Tại `u`: mỗi con `v` đóng góp `best[v]` nếu giữ, 0 nếu bị xóa. `u` được xóa tối đa / đúng một con, nên con nên hy sinh là con có `best[v]` **nhỏ nhất**:
  - `op = 1`: bắt buộc trừ đi `min best[v]` (kể cả khi nó dương);
  - `op = 0`: chỉ trừ khi `min best[v] < 0` (xóa một cây con âm thì có lợi).
- Đây là DP trên cây một trạng thái, tham lam tại mỗi nút.

### Kiến thức cần có trước

- Dựng cây từ mảng `parent`, duyệt BFS và xử lý ngược thứ tự để tính từ lá lên gốc.
- DP trên cây: giá trị của cha được ghép từ giá trị của các con.

### Ý tưởng và sơ đồ

Quyết định tại một đỉnh trong:

```mermaid
flowchart TD
    U["Đỉnh u có các con v"] --> S["tổng = score[u] + Σ best[v]"]
    S --> M["low = min best[v]"]
    M --> Q{"op[u] = 1?"}
    Q -- "Có" --> A["best[u] = tổng - low"]
    Q -- "Không" --> Q2{"low < 0?"}
    Q2 -- "Có" --> A
    Q2 -- "Không" --> B["best[u] = tổng"]
```

Ví dụ mẫu thứ nhất, tính từ dưới lên (lá giữ nguyên điểm: 4→3, 5→2, 6→3, 7→-3):

```mermaid
flowchart LR
    N1["đỉnh 1 (op 1)<br/>6 + 3 - 3 = 6"] --> N0
    N2["đỉnh 2 (op 0)<br/>1 + 2 = 3"] --> N0
    N3["đỉnh 3 (op 0)<br/>2 + 3 - 3 - (-3) = 5"] --> N0
    N0["đỉnh 0 (op 1)<br/>5 + 6 + 3 + 5 - 3 = 16"]
```

### Các bước giải

1. Dựng danh sách con từ `parent`, lấy thứ tự BFS từ gốc.
2. Duyệt ngược BFS: lá có `best = score`; đỉnh trong tính tổng và min của `best` các con rồi áp quy tắc trên.
3. Trả về `best[0]`.

### Độ phức tạp

- **Thời gian:** O(n), mỗi cạnh xét một lần.
- **Bộ nhớ:** O(n).

### Sau bài này bạn nên biết

- Khi thao tác "xóa cả cây con", hãy định nghĩa trạng thái là "đỉnh này **còn sống**"; phần bị xóa đóng góp 0 và không cần đệ quy vào.
- "Bắt buộc chọn đúng một" khác "chọn tối đa một" ở chỗ phải trừ cả khi giá trị dương: đừng quên trường hợp này.
- Điểm có thể âm, nên lựa chọn "không xóa gì" không phải lúc nào cũng tốt nhất.

### Bài nâng cao gợi ý

- [2925. Maximum Score After Applying Operations on a Tree](14-do-thi-bfs-dfs.md#p2925): chọn đỉnh để lấy điểm với ràng buộc trên mọi đường gốc-lá, cùng tư duy "giữ / hy sinh" trên cây.
- [337. House Robber III](#p0337): DP trên cây hai trạng thái.
- [1339. Maximum Product of Splitted Binary Tree](#p1339): tính tổng cây con rồi thử cắt từng cạnh.
